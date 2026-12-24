

(function () {
  'use strict';
  if (!('serviceWorker' in navigator) || !window.isSecureContext || !/^https?:$/.test(location.protocol)) {
    console.log('[AFK-sw] 非 PWA 環境(file:// 或瀏覽器不支援),略過 Service Worker 註冊,遊戲不受影響。');
    return;
  }
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function () {
      console.log('[AFK-sw] hooks OK — 背景大圖 Service Worker 已註冊(回訪 / 重整秒出)。');
    }).catch(function (err) {
      console.warn('[AFK-sw] Service Worker 註冊失敗(不影響遊戲):', err && err.message);
    });
  });
})();
