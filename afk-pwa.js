

(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('pwa')) return;   

  var ICON = 'pwa-icon-192.png';
  var reg = null;            
  var firstVisit = !!(navigator.serviceWorker && !navigator.serviceWorker.controller);   
  var deferredPrompt = null; 

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function isStandalone() {
    return (window.matchMedia && (window.matchMedia('(display-mode: standalone)').matches ||
            window.matchMedia('(display-mode: fullscreen)').matches)) ||
           window.navigator.standalone === true;
  }
  function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent || '') && !window.MSStream;
  }
  
  function pwaCapable() {
    return ('serviceWorker' in navigator) && window.isSecureContext && /^https?:$/.test(location.protocol);
  }

  
  function injectHead() {
    function add(tag, attrs) {
      var el = document.createElement(tag);
      for (var k in attrs) el.setAttribute(k, attrs[k]);
      document.head.appendChild(el);
    }
    
    if (/^https?:$/.test(location.protocol) && !document.querySelector('link[rel="manifest"]')) add('link', { rel: 'manifest', href: 'manifest.webmanifest' });
    if (!document.querySelector('link[rel="apple-touch-icon"]')) add('link', { rel: 'apple-touch-icon', href: ICON });
    if (!document.querySelector('meta[name="theme-color"]')) add('meta', { name: 'theme-color', content: '#1b211b' });
    if (!document.querySelector('meta[name="apple-mobile-web-app-capable"]')) add('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
    if (!document.querySelector('meta[name="mobile-web-app-capable"]')) add('meta', { name: 'mobile-web-app-capable', content: 'yes' });
    if (!document.querySelector('meta[name="apple-mobile-web-app-title"]')) add('meta', { name: 'apple-mobile-web-app-title', content: '次元時空RE' });
  }

  
  
  var FLAG = 'afk_pwa_installed';
  function plat() {
    var u = navigator.userAgent || '', touch = (navigator.maxTouchPoints || 0) > 1;
    var ios = isIOS() || (/Macintosh/.test(u) && touch);          
    if (/\b(?:Line|FBAN|FBAV|FB_IAB|Instagram|MicroMessenger)\b/i.test(u)) return ios ? 'inapp-ios' : 'inapp';
    if (ios) return 'ios';
    if (/Macintosh/.test(u) && /Version\/[\d.]+ Safari/.test(u)) return 'mac';
    if (/Firefox\//.test(u) && !/Android/.test(u)) return 'none';
    if (/Edg\//.test(u)) return 'edge';
    return 'menu';
  }
  var KEEP = '移除 APP 時存檔可能一起被清掉，移除前請先匯出存檔。';
  var SPLIT = 'APP 讀不到這裡的存檔：請先匯出存檔，再到 APP 裡匯入。';
  var GUIDE = {
    ios: ['點「分享」鈕，選「加入主畫面」。', SPLIT],
    'inapp-ios': ['這裡不能安裝。請先用 Safari 開啟這個網址，再點「分享」鈕選「加入主畫面」。', SPLIT],
    inapp: ['這裡不能安裝。請先點右上角選單，用 Chrome 開啟這個網址，再按一次「安裝成 APP」。', '這裡的存檔不會跟過去：請先匯出存檔，再到 Chrome 匯入。'],
    mac: ['點上方選單「檔案」，選「加入 Dock」。', SPLIT],
    none: ['這個瀏覽器不能安裝，請改用 Chrome 或 Edge 開啟這個網址。', '這裡的存檔不會跟過去：請先匯出存檔，再到那邊匯入。'],
    edge: ['點右上角「⋯」選單，選「應用程式」，再選「安裝」這個網站。', KEEP],
    menu: ['點右上角「⋮」選單，選「安裝應用程式」或「加到主畫面」。', KEEP]
  };
  function onInstallClick() {
    if (document.getElementById('afk-pwa-notice')) return;
    var ev = deferredPrompt, g = ev ? ['安裝後從桌面圖示開啟，存檔跟現在共用。', KEEP] : GUIDE[plat()];
    var m = document.createElement('div');
    m.id = 'afk-pwa-notice';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.setAttribute('aria-label', '安裝成 APP');
    m.setAttribute('style', 'position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:99999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:24px;');
    var B = 'type="button" style="flex:1;min-height:44px;padding:10px;border-radius:8px;cursor:pointer;';
    m.innerHTML =
      '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;max-width:380px;width:100%;max-height:100%;overflow:auto;padding:20px;color:#e2e8f0;text-align:left;">' +
      '<div style="font-weight:bold;font-size:16px;margin-bottom:12px;text-align:center;">📥 安裝成 APP</div>' +
      '<div class="lm-install-body" style="line-height:1.8;font-size:14px;margin-bottom:16px;">' + g[0] +
      '<div style="color:#fbbf24;margin-top:10px;">' + g[1] + '</div></div>' +
      '<div style="display:flex;gap:10px;">' +
      (ev ? '<button id="afk-pwa-ni-cancel" ' + B + 'border:1px solid #475569;background:#334155;color:#e2e8f0;">取消</button>' : '') +
      '<button id="afk-pwa-ni-ok" ' + B + 'border:1px solid #16a34a;background:#15803d;color:#fff;">' + (ev ? '安裝' : '知道了') + '</button></div></div>';
    document.body.appendChild(m);
    function remove() { if (m.parentNode) m.parentNode.removeChild(m); }
    var layer = window.AFK_UI ? AFK_UI.openLayer(remove) : null, done = false;   
    function close() { if (done) return; done = true; if (layer && window.AFK_UI) AFK_UI.closeLayer(layer); else remove(); }
    m.addEventListener('click', function (e) { if (e.target === m) close(); });
    if (ev) m.querySelector('#afk-pwa-ni-cancel').addEventListener('click', close);
    m.querySelector('#afk-pwa-ni-ok').addEventListener('click', function () {
      if (done) return;                                    
      close();
      if (!ev || deferredPrompt !== ev) return;
      deferredPrompt = null;                               
      try { Promise.resolve(ev.prompt()).catch(function (e) { console.warn('[AFK-pwa] 安裝視窗沒開成功：', e && e.message); }); } catch (e) { console.warn('[AFK-pwa] 安裝視窗沒開成功：', e && e.message); }
    });
  }
  
  
  function registerInstallSetting() {
    window.AFK_SETTINGS = window.AFK_SETTINGS || { _items: [], add: function (it) { this._items.push(it); } };
    AFK_SETTINGS.add({
      label: '📥 安裝成 APP',
      visible: function () { return pwaCapable() && !isStandalone() && lsGet(FLAG) !== '1'; },
      onClick: onInstallClick
    });
  }
  function bindInstallEvents() {
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredPrompt = e;
      try { localStorage.removeItem(FLAG); } catch (x) {}   
    });
    window.addEventListener('appinstalled', function () {
      deferredPrompt = null; lsSet(FLAG, '1');
      try { navigator.storage.persist().catch(function () {}); } catch (x) {}   
    });
  }

  
  
  
  
  
  var SIG_KEY = { 'assets-manifest.json': 'afk_recon_sig_img', 'anim-manifest.json': 'afk_recon_sig_anim' };
  var DONE_TYPE = { 'reconcile-done': 'assets-manifest.json', 'reconcile-anim-done': 'anim-manifest.json' };
  var pendingSig = {};
  function textSig(t) { var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return t.length + ':' + (h >>> 0).toString(36); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  
  
  
  var TAG_KEY = { 'assets-manifest.json': 'afk_recon_tag_img', 'anim-manifest.json': 'afk_recon_tag_anim' };
  var pendingTag = {};
  
  function tagHas(k, t) { var v = lsGet(k); return !!(v && t && ('\n' + v + '\n').indexOf('\n' + t + '\n') >= 0); }
  function tagAdd(k, t) { if (!t) return; var v = (lsGet(k) || '').split('\n').filter(function (x) { return x && x !== t; }); v.unshift(t); lsSet(k, v.slice(0, 4).join('\n')); }
  function headTag(r) { try { var e = r.headers.get('etag') || '', m = r.headers.get('last-modified') || '', l = r.headers.get('content-length') || ''; return (e || m) ? e + '|' + m + '|' + l : ''; } catch (x) { return ''; } }
  function withJson(url, cb) {
    var tkey = TAG_KEY[url], tag = '';
    var full = function () {
      return fetch(url, { cache: 'no-cache' })
        .then(function (r) { if (r.ok && !tag) tag = headTag(r); return r.ok ? r.text() : null; })
        .then(function (text) {
          if (!text) return;
          var sig = textSig(text), key = SIG_KEY[url];
          if (key && lsGet(key) === sig) { if (tkey) tagAdd(tkey, tag); return; }   
          var data = JSON.parse(text);
          if (data && data.length) { pendingSig[url] = sig; pendingTag[url] = tag; cb(data); }
        });
    };
    var p = (tkey && SIG_KEY[url] && lsGet(SIG_KEY[url]) && lsGet(tkey))
      ? fetch(url, { method: 'HEAD', cache: 'no-cache' }).then(function (r) {
          tag = r.ok ? headTag(r) : '';
          if (tagHas(tkey, tag)) return;        
          return full();
        }, function () { return full(); })
      : full();
    p.catch(function () {});
  }
  function listenReconcileDone() {
    try {
      navigator.serviceWorker.addEventListener('message', function (e) {
        var d = e.data || {}, url = DONE_TYPE[d.type];
        if (!url || d.skipped || !pendingSig[url]) return;   
        lsSet(SIG_KEY[url], pendingSig[url]); delete pendingSig[url];
        if (TAG_KEY[url]) { if (pendingTag[url]) lsSet(TAG_KEY[url], pendingTag[url]); else try { localStorage.removeItem(TAG_KEY[url]); } catch (x) {} } delete pendingTag[url];
      });
    } catch (e) {}
  }
  
  function whenController(fn) {
    var ctrl = navigator.serviceWorker.controller;
    if (ctrl) { fn(ctrl); return; }
    navigator.serviceWorker.addEventListener('controllerchange', function once() {
      navigator.serviceWorker.removeEventListener('controllerchange', once);
      whenController(fn);
    });
  }
  
  
  function reconcileImages() {
    whenController(function (ctrl) {
      withJson('assets-manifest.json', function (manifest) {
        ctrl.postMessage({ type: 'reconcile-images', manifest: manifest });
      });
    });
  }
  
  
  function reconcileAnim() {
    whenController(function (ctrl) {
      withJson('anim-manifest.json', function (folders) {
        ctrl.postMessage({ type: 'reconcile-anim', folders: folders });
      });
    });
  }
  
  
  
  function reconcileCode() {
    var first = !navigator.serviceWorker.controller || firstVisit;
    whenController(function (ctrl) {
      var keep = [];
      var scripts = document.querySelectorAll('script[src]');
      for (var i = 0; i < scripts.length; i++) keep.push(scripts[i].src);
      var links = document.querySelectorAll('link[rel="stylesheet"][href]');
      for (var j = 0; j < links.length; j++) keep.push(links[j].href);
      
      var lazy = window.__AFK_LAZY_SRC || {};
      for (var k in lazy) lazy[k].forEach(function (u) { u = new URL(u, document.baseURI).href; if (keep.indexOf(u) < 0) keep.push(u); });
      if (!keep.length) return;
      
      var imgs = first ? performance.getEntriesByType('resource').map(function (r) { return r.name; }).filter(function (u) { return u.indexOf(location.origin + '/') === 0 && /\.(?:png|webp|jpe?g|gif|woff2)(?:\?|$)/i.test(u); }) : [];
      ctrl.postMessage({ type: 'reconcile-code', keep: keep, fill: true, imgs: imgs });
    });
  }

  
  function watchUpdates() {
    navigator.serviceWorker.ready.then(function (r) {
      reg = r;
      listenReconcileDone();
      
      
      reg.update().catch(function () {});
      reconcileImages();   
      reconcileAnim();     
      reconcileCode();     
    }).catch(function () {});
  }

  function init() {
    injectHead();
    registerInstallSetting();
    bindInstallEvents();
    if (pwaCapable()) {
      watchUpdates();
    }
    console.log('[AFK-pwa] hooks OK — PWA 安裝/圖桶對帳已就緒(不預抓,圖片用到才抓)。');
  }

  ready(init);
})();
