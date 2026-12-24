/* YesNoWheel — nav.js
   Shared page script. It removes the old third-party service worker, but
   only one whose script URL ends in /sw.js. Other service workers on the
   origin stay registered. */
(function () {
  'use strict';

  if (!('serviceWorker' in navigator)) return;
  if (!navigator.serviceWorker.getRegistrations) return;

  navigator.serviceWorker.getRegistrations().then(function (regs) {
    regs.forEach(function (reg) {
      var w = reg.active || reg.waiting || reg.installing;
      if (w && /\/sw\.js(?:[?#].*)?$/.test(w.scriptURL)) reg.unregister();
    });
  }).catch(function () {});
})();
