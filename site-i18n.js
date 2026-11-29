/* Static-page language switcher.
   The English markup is the source and stays in the HTML. Only the pack for
   the current page and language is fetched, and only when that language is
   actually selected. No page pack is loaded for English. */
(function () {
  'use strict';
  var KEY = 'yesnowheel:lang';
  var fallback = [
    { code: 'en', name: 'English' }, { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' }, { code: 'de', name: 'Deutsch' },
    { code: 'pt', name: 'Português' }, { code: 'it', name: 'Italiano' },
    { code: 'ja', name: '日本語' }, { code: 'ko', name: '한국어' },
    { code: 'zh', name: '中文（简体）' }, { code: 'ar', name: 'العربية', rtl: true }
  ];
  var langs = (window.I18NC && I18NC.LANGS) || fallback;
  var chrome = (window.I18NC && I18NC.chrome) || {};

  function has(code) {
    for (var i = 0; i < langs.length; i++) if (langs[i].code === code) return true;
    return false;
  }
  function isRtl(code) { return code === 'ar'; }

  function trackEvent(path, title) {
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      window.goatcounter.count({ path: path, title: title, event: true });
    }
  }

  function pickLang() {
    var q = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) { /* old browser */ }
    if (q && has(q)) return q;
    try {
      var stored = localStorage.getItem(KEY);
      if (stored && has(stored)) return stored;
    } catch (e) { /* private mode */ }
    var nav = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < nav.length; i++) {
      var code = String(nav[i]).toLowerCase().split('-')[0];
      if (has(code)) return code;
    }
    return 'en';
  }

  var lang = pickLang();
  var slug = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
  var main = document.querySelector('main');
  var source = main ? main.innerHTML : null;
  var packs = {};
  var seq = 0;
  var select = null;
  var metaEN = {
    title: document.title,
    description: (document.querySelector('meta[name="description"]') || {}).content || '',
    ogTitle: (document.querySelector('meta[property="og:title"]') || {}).content || '',
    ogDescription: (document.querySelector('meta[property="og:description"]') || {}).content || '',
    twitterTitle: (document.querySelector('meta[name="twitter:title"]') || {}).content || '',
    twitterDescription: (document.querySelector('meta[name="twitter:description"]') || {}).content || ''
  };

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el && value != null) el.setAttribute('content', value);
  }

  function applyMeta(meta) {
    meta = meta || {};
    document.title = meta.title || metaEN.title;
    setMeta('meta[name="description"]', meta.description || metaEN.description);
    setMeta('meta[property="og:title"]', meta.title || metaEN.ogTitle);
    setMeta('meta[property="og:description"]', meta.description || metaEN.ogDescription);
    setMeta('meta[name="twitter:title"]', meta.title || metaEN.twitterTitle);
    setMeta('meta[name="twitter:description"]', meta.description || metaEN.twitterDescription);
  }

  function setDirection() {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl(lang) ? 'rtl' : 'ltr';
  }

  function applyChrome() {
    var dict = chrome[lang] || {};
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = dict[el.getAttribute('data-i18n')];
      if (value != null && el.textContent !== value) el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var value = dict[el.getAttribute('data-i18n-ph')];
      if (value != null) el.placeholder = value;
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var value = dict[el.getAttribute('data-i18n-title')];
      if (value != null) {
        el.title = value;
        el.setAttribute('aria-label', value);
      }
    });
  }

  function show(html) {
    if (main && html != null && main.innerHTML !== html) main.innerHTML = html;
  }

  function applyContent() {
    if (!main) return;
    if (lang === 'en') {
      applyMeta(null);
      show(source);
      return;
    }
    if (packs[lang] != null) {
      applyMeta(packs[lang].meta);
      show(packs[lang].main);
      return;
    }
    var wanted = lang;
    var ticket = ++seq;
    fetch('i18n/pages/' + slug + '.' + wanted + '.json?v=20261130b', { credentials: 'same-origin' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || typeof data.main !== 'string') {
          if (lang === wanted && ticket === seq) {
            applyMeta(null);
            show(source);
          }
          return;
        }
        packs[wanted] = data;
        if (lang === wanted && ticket === seq) {
          applyMeta(data.meta);
          show(data.main);
        }
      })
      .catch(function () {
        if (lang === wanted && ticket === seq) {
          applyMeta(null);
          show(source);
        }
      });
  }

  function apply() {
    setDirection();
    applyChrome();
    if (select) select.value = lang;
    try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode */ }
    applyContent();
  }

  function addSelect() {
    var bar = document.querySelector('.topbar');
    if (!bar || document.getElementById('siteLang')) return;
    var wrap = document.createElement('div');
    wrap.className = 'topbar-tools';
    select = document.createElement('select');
    select.id = 'siteLang';
    select.className = 'select';
    select.setAttribute('aria-label', 'Language');
    langs.forEach(function (item) {
      var option = document.createElement('option');
      option.value = item.code;
      option.textContent = item.name;
      select.appendChild(option);
    });
    select.value = lang;
    select.addEventListener('change', function () {
      lang = select.value;
      try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode */ }
      try {
        var url = new URL(location.href);
        url.searchParams.set('lang', lang);
        history.replaceState(null, '', url.toString());
      } catch (e) { /* file:// */ }
      apply();
      trackEvent('language_change', 'Language: ' + lang);
    });
    wrap.appendChild(select);
    bar.appendChild(wrap);
  }

  addSelect();
  apply();
})();
