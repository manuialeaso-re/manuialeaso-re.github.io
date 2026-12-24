

(function () {
  'use strict';
  if (!('serviceWorker' in navigator) || !window.isSecureContext || !/^https?:$/.test(location.protocol)) {
    console.log('[AFK-sw] \u975e PWA \u74b0\u5883(file:// \u6216\u700f\u89bd\u5668\u4e0d\u652f\u63f4),\u7565\u904e Service Worker \u8a3b\u518a,\u904a\u6232\u4e0d\u53d7\u5f71\u97ff\u3002');
    return;
  }
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function () {
      console.log('[AFK-sw] hooks OK \u2014 \u80cc\u666f\u5927\u5716 Service Worker \u5df2\u8a3b\u518a(\u56de\u8a2a / \u91cd\u6574\u79d2\u51fa)\u3002');
    }).catch(function (err) {
      console.warn('[AFK-sw] Service Worker \u8a3b\u518a\u5931\u6557(\u4e0d\u5f71\u97ff\u904a\u6232):', err && err.message);
    });
  });
})();
