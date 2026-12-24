#!/usr/bin/env node
/* Static QA for yesnowheel.xyz. No browser, no dependencies:
 *
 *   node tools/qa/check-site.mjs
 *
 * Checks every page for the mistakes that break a review or a crawl before any
 * JavaScript runs: a missing or wrong canonical, incomplete social tags, a
 * second <h1>, a page that counts no pageviews, a page the ad tag never
 * reaches, a link or anchor that lands on nothing, an unbalanced tag, and a
 * sitemap that lists a file that is not there or misses one that is.
 *
 * Exits 1 when a check fails, so it can gate a commit or a deploy.
 */

import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const ORIGIN = 'https://yesnowheel.xyz/';
const GOATCOUNTER_ENDPOINT = 'https://yesno.goatcounter.com/count';
const GOATCOUNTER_SRC = '//gc.zgo.at/count.js';
const ADSENSE_HOST = 'pagead2.googlesyndication.com';
const ADSENSE_CLIENT = 'ca-pub-5783852883880667';

/* Pages that carry no publisher content. AdSense does not allow ads on these,
   so they keep the account meta, load no loader and hold no ad slot. */
const NO_ADS_PAGES = new Set(['about.html', 'contact.html', 'cookies.html', 'privacy.html', 'terms.html']);

/* Pages that legitimately break one of the rules below. Each one is named with
   its reason so the exception stays visible instead of becoming a silent skip. */
const EXEMPT = {
  '404.html': 'noindex error page: no ad tag and no ad slot, on purpose',
  'googled689e5fb78af45db.html': 'Google Search Console verification file, not a page'
};

/* Fragments the wheel reads from the address bar rather than an element id:
   index.html and the preset pages open a named wheel from "#numbers" and
   friends. They are real targets, but there is no id to find. */
const PRESET_HASHES = new Set([
  'yesno', 'truth-or-dare', 'nfl', 'nba', 'mlb', 'states', 'countries',
  'colors', 'letters', 'numbers', 'dates', 'image'
]);

const problems = [];
const notes = [];
const fail = (file, message) => problems.push(`${file}: ${message}`);

async function walk(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, out);
    else out.push(full);
  }
  return out;
}

const rel = (file) => relative(ROOT, file).split('\\').join('/');

async function read(file) {
  return readFile(file, 'utf8');
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, 'i'));
  return m ? m[1] : '';
}

/* Text a tag checker must not see: comments and the bodies of script and style,
   which are not markup and contain "<" of their own. */
function stripRaw(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '<script></script>')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '<style></style>');
}

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
/* Elements a browser closes for you, so a missing end tag is not an error. */
const OPTIONAL = new Set(['p', 'li', 'td', 'th', 'tr', 'option', 'dt', 'dd', 'thead', 'tbody', 'tfoot', 'colgroup']);

function checkBalance(file, html) {
  const body = stripRaw(html);
  const stack = [];
  const tagRe = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/g;
  let m;
  while ((m = tagRe.exec(body))) {
    const [, slash, rawName, , selfClose] = m;
    const name = rawName.toLowerCase();
    if (name === '!doctype' || name === 'html' || name === 'head' || name === 'body') {
      if (slash && stack.length && stack[stack.length - 1] === name) stack.pop();
      else if (!slash) stack.push(name);
      continue;
    }
    if (slash) {
      if (VOID.has(name)) continue;
      if (stack[stack.length - 1] === name) {
        stack.pop();
        continue;
      }
      const at = stack.lastIndexOf(name);
      if (at === -1) {
        fail(file, `closing </${name}> has no opening tag`);
        continue;
      }
      while (stack.length - 1 > at) {
        const open = stack.pop();
        if (!OPTIONAL.has(open)) fail(file, `<${open}> is never closed`);
      }
      stack.pop();
      continue;
    }
    if (VOID.has(name) || selfClose) continue;
    stack.push(name);
  }
  for (const open of stack) {
    if (!OPTIONAL.has(open)) fail(file, `<${open}> is never closed`);
  }
}

const allFiles = await walk(ROOT);
const fileSet = new Set(allFiles.map(rel));
const htmlFiles = allFiles.filter((f) => extname(f) === '.html');

const pages = new Map(); // rel path -> { html, ids }
for (const file of htmlFiles) {
  const name = rel(file);
  const html = await read(file);
  if (!/<html[\s>]/i.test(html)) continue; // a verification token, not a page
  const ids = new Set();
  for (const tag of stripRaw(html).match(/<[a-zA-Z][^>]*>/g) || []) {
    const id = attr(tag, 'id');
    if (id) ids.add(id);
  }
  pages.set(name, { html, ids });
}

/* ── Every page: canonical, social tags, headings, analytics, ads ───────── */
const SOCIAL = [
  ['property="og:title"', 'og:title'],
  ['property="og:description"', 'og:description'],
  ['property="og:image"', 'og:image'],
  ['property="og:url"', 'og:url'],
  ['name="twitter:card"', 'twitter:card'],
  ['name="twitter:title"', 'twitter:title'],
  ['name="twitter:description"', 'twitter:description'],
  ['name="twitter:image"', 'twitter:image']
];

for (const [name, { html }] of pages) {
  const exempt = EXEMPT[name] || '';

  /* Exactly one canonical, absolute, and pointing at this page's own address:
     a relative canonical or two of them leaves the crawler to guess. */
  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
  const expected = name === 'index.html' ? ORIGIN : `${ORIGIN}${name}`;
  if (!canonicals.length) fail(name, 'no canonical link');
  else if (canonicals.length > 1) fail(name, `${canonicals.length} canonical links; one page has one address`);
  else if (canonicals[0] !== expected) fail(name, `canonical is "${canonicals[0]}", expected "${expected}"`);

  for (const [needle, label] of SOCIAL) {
    if (!html.includes(needle)) fail(name, `missing ${label}`);
  }
  const ogUrl = (html.match(/<meta property="og:url" content="([^"]*)"/) || [])[1];
  if (ogUrl && canonicals[0] && ogUrl !== canonicals[0]) fail(name, 'og:url does not match the canonical');
  const ogImage = (html.match(/<meta property="og:image" content="([^"]*)"/) || [])[1];
  const twitterImage = (html.match(/<meta name="twitter:image" content="([^"]*)"/) || [])[1];
  if (ogImage) {
    if (!ogImage.startsWith(ORIGIN)) fail(name, `og:image is not absolute: ${ogImage}`);
    else if (!existsSync(join(ROOT, ogImage.slice(ORIGIN.length)))) fail(name, `og:image points at a missing file: ${ogImage}`);
  }
  if (ogImage && twitterImage && twitterImage !== ogImage) fail(name, 'twitter:image differs from og:image');

  /* One h1: the page's single subject. */
  const h1s = (stripRaw(html).match(/<h1[\s>]/gi) || []).length;
  if (h1s !== 1) fail(name, `${h1s} <h1> elements; one page has one subject`);

  /* Pageviews: one tag, the right endpoint, in the head, loaded async. */
  const gcTags = (html.match(/<script\b[^>]*data-goatcounter[^>]*>/gi) || []);
  if (!gcTags.length) fail(name, 'no GoatCounter tag, so this page counts nothing');
  else if (gcTags.length > 1) fail(name, `${gcTags.length} GoatCounter tags; one page sends one pageview`);
  else {
    if (attr(gcTags[0], 'data-goatcounter') !== GOATCOUNTER_ENDPOINT) fail(name, `GoatCounter endpoint is "${attr(gcTags[0], 'data-goatcounter')}"`);
    if (attr(gcTags[0], 'src') !== GOATCOUNTER_SRC) fail(name, `GoatCounter loads "${attr(gcTags[0], 'src')}"`);
    if (!/\basync\b/i.test(gcTags[0])) fail(name, 'the GoatCounter tag is not async');
    const head = html.slice(0, html.indexOf('</head>'));
    if (!head.includes(gcTags[0])) fail(name, 'the GoatCounter tag is outside <head>');
  }

  /* AdSense: the account meta on every page. Pages with no publisher content
     (about, contact, cookie and legal pages) keep the meta so the account stays
     verified, but must not load the loader or reserve an ad slot, because
     AdSense does not allow ads there. The owner's error page carries none of
     this, which is why it is exempt. */
  if (!exempt.includes('no ad tag')) {
    if (!html.includes(`name="google-adsense-account" content="${ADSENSE_CLIENT}"`)) fail(name, 'no AdSense account meta tag');
    if (NO_ADS_PAGES.has(name)) {
      if (html.includes(ADSENSE_HOST)) fail(name, 'loads the AdSense loader, but this page has no publisher content for ads');
      if (/class="[^"]*\bad-slot\b/.test(html)) fail(name, 'has an ad slot, but this page has no publisher content to put an ad beside');
    } else if (!html.includes(ADSENSE_HOST)) {
      fail(name, 'the AdSense loader is missing, so no ad can ever fill');
    }
  }

  /* Consent and shared scripts: gfc-consent.js sets the Google Consent Mode v2
     defaults before any ad or analytics tag. No page may set inline defaults
     or an inline third-party ad script. Every page must load
     gfc-consent.js first and nav.js. Comments are ignored. */
  const noComments = html.replace(/<!--[\s\S]*?-->/g, '');
  if (/gtag\s*\(\s*['"]consent['"]\s*,\s*['"]default['"]/.test(noComments)) {
    fail(name, 'sets inline consent defaults; gfc-consent.js sets them');
  }
  for (const script of noComments.match(/<script\b[^>]*>[\s\S]*?<\/script>/gi) || []) {
    if (/atOptions/.test(script)) fail(name, 'has an inline atOptions script');
  }
  const firstScript = (noComments.match(/<script\b[^>]*>/i) || [''])[0];
  if (!/<script\b[^>]*\bsrc\s*=\s*["'](?:[^"']*\/)?gfc-consent\.js(?:\?[^"']*)?["']/i.test(firstScript)) {
    fail(name, 'does not load gfc-consent.js first');
  }
  const navRe = /<script\b[^>]*\bsrc\s*=\s*["'](?:[^"']*\/)?nav\.js(?:\?[^"']*)?["']/i;
  if (!navRe.test(noComments)) fail(name, 'does not load nav.js');

  checkBalance(name, html);
}

/* ── Internal links and anchors ─────────────────────────────────────────── */
let linkCount = 0;
for (const [name, { html, ids }] of pages) {
  const body = stripRaw(html);
  for (const m of body.matchAll(/(?:href|src)\s*=\s*"([^"]+)"/gi)) {
    const ref = m[1];
    if (/^(https?:|mailto:|tel:|data:|javascript:|\/\/)/i.test(ref)) continue;
    const [rawPath, fragment] = ref.split('#');
    const clean = rawPath.split('?')[0];
    let target;
    if (!clean) target = name;
    else if (clean.startsWith('/')) target = clean.slice(1) || 'index.html';
    else target = relative(ROOT, resolve(ROOT, dirname(name), clean)).split('\\').join('/');
    /* "./" and "/" mean this folder's page, and a folder ends in its index. */
    if (target === '' || target === '.') target = 'index.html';
    else if (target.endsWith('/')) target += 'index.html';
    linkCount++;
    if (!fileSet.has(target)) {
      fail(name, `link "${ref}" points at a missing file`);
      continue;
    }
    if (!fragment) continue;
    const targetPage = pages.get(target);
    if (!targetPage) continue;
    if (!targetPage.ids.has(fragment) && !PRESET_HASHES.has(fragment)) {
      fail(name, `anchor "${ref}" has no id "${fragment}" on ${target}`);
    }
  }
}

/* ── Sitemap ────────────────────────────────────────────────────────────── */
const sitemap = await read(join(ROOT, 'sitemap.xml'));
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
const seenLocs = new Set();
for (const loc of locs) {
  if (seenLocs.has(loc)) fail('sitemap.xml', `duplicate entry ${loc}`);
  seenLocs.add(loc);
  if (/[?#]/.test(loc)) fail('sitemap.xml', `entry carries a query or fragment: ${loc}`);
  if (!loc.startsWith(ORIGIN)) fail('sitemap.xml', `entry is not on ${ORIGIN}: ${loc}`);
  const path = loc.slice(ORIGIN.length) || 'index.html';
  if (!fileSet.has(path)) fail('sitemap.xml', `entry points at a missing file: ${loc}`);
}

/* Every indexable page has to be listed: a page nobody submits is a page the
   crawl finds only by luck. The error page is noindex, so it stays out. */
let indexable = 0;
for (const [name, { html }] of pages) {
  if (/<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
  indexable++;
  const url = name === 'index.html' ? ORIGIN : `${ORIGIN}${name}`;
  if (!seenLocs.has(url)) fail(name, 'is indexable but missing from sitemap.xml');
}

/* ── robots.txt ────────────────────────────────────────────────────────── */
const robots = await read(join(ROOT, 'robots.txt'));
if (!/^User-agent:\s*\*/m.test(robots)) fail('robots.txt', 'has no "User-agent: *" block');
if (/^Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt', 'disallows the whole site');
if (!new RegExp(`^Sitemap:\\s*${ORIGIN}sitemap\\.xml\\s*$`, 'm').test(robots)) {
  fail('robots.txt', `no absolute "Sitemap: ${ORIGIN}sitemap.xml" line`);
}

/* ── Report ─────────────────────────────────────────────────────────────── */
notes.push(`${pages.size} pages (${Object.keys(EXEMPT).length} exempt: ${Object.values(EXEMPT).join('; ')})`);
notes.push(`${linkCount} internal link(s) and anchor(s) resolved`);
notes.push(`${locs.length} sitemap entries, ${indexable} indexable pages`);

for (const note of notes) console.log(`note: ${note}`);
for (const problem of problems) console.log(`FAIL: ${problem}`);
console.log(`\n${pages.size} pages · ${linkCount} links · ${locs.length} sitemap URLs`);
console.log(`problems: ${problems.length}`);
process.exit(problems.length ? 1 : 0);
