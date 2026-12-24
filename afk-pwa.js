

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
    if (!document.querySelector('meta[name="apple-mobile-web-app-title"]')) add('meta', { name: 'apple-mobile-web-app-title', content: '\u6b21\u5143\u6642\u7a7aRE' });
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
  var KEEP = '\u79fb\u9664 APP \u6642\u5b58\u6a94\u53ef\u80fd\u4e00\u8d77\u88ab\u6e05\u6389\uff0c\u79fb\u9664\u524d\u8acb\u5148\u532f\u51fa\u5b58\u6a94\u3002';
  var SPLIT = 'APP \u8b80\u4e0d\u5230\u9019\u88e1\u7684\u5b58\u6a94\uff1a\u8acb\u5148\u532f\u51fa\u5b58\u6a94\uff0c\u518d\u5230 APP \u88e1\u532f\u5165\u3002';
  var GUIDE = {
    ios: ['\u5728\u5206\u4eab\u9078\u55ae\u9078\u300c\u52a0\u5165\u4e3b\u756b\u9762\u300d\u3002', '\u9078\u55ae\u88e1\u6c92\u6709\u7684\u8a71\uff0c\u6309\u700f\u89bd\u5668\u7684\u300c\u5206\u4eab\u300d\u9215\uff08\u53ef\u80fd\u6536\u5728\u300c\u22ef\u300d\u88e1\uff09\u518d\u9078\u3002' + SPLIT],
    'inapp-ios': ['\u9019\u88e1\u4e0d\u80fd\u5b89\u88dd\u3002\u8acb\u5148\u7528 Safari \u958b\u555f\u9019\u500b\u7db2\u5740\uff0c\u518d\u9ede\u300c\u5206\u4eab\u300d\u9215\u9078\u300c\u52a0\u5165\u4e3b\u756b\u9762\u300d\u3002', SPLIT],
    inapp: ['\u9019\u88e1\u4e0d\u80fd\u5b89\u88dd\u3002\u8acb\u5148\u9ede\u53f3\u4e0a\u89d2\u9078\u55ae\uff0c\u7528 Chrome \u958b\u555f\u9019\u500b\u7db2\u5740\uff0c\u518d\u6309\u4e00\u6b21\u300c\u5b89\u88dd\u6210 APP\u300d\u3002', '\u9019\u88e1\u7684\u5b58\u6a94\u4e0d\u6703\u8ddf\u904e\u53bb\uff1a\u8acb\u5148\u532f\u51fa\u5b58\u6a94\uff0c\u518d\u5230 Chrome \u532f\u5165\u3002'],
    mac: ['\u9ede\u4e0a\u65b9\u9078\u55ae\u300c\u6a94\u6848\u300d\uff0c\u9078\u300c\u52a0\u5165 Dock\u300d\u3002', SPLIT],
    none: ['\u9019\u500b\u700f\u89bd\u5668\u4e0d\u80fd\u5b89\u88dd\uff0c\u8acb\u6539\u7528 Chrome \u6216 Edge \u958b\u555f\u9019\u500b\u7db2\u5740\u3002', '\u9019\u88e1\u7684\u5b58\u6a94\u4e0d\u6703\u8ddf\u904e\u53bb\uff1a\u8acb\u5148\u532f\u51fa\u5b58\u6a94\uff0c\u518d\u5230\u90a3\u908a\u532f\u5165\u3002'],
    edge: ['\u9ede\u53f3\u4e0a\u89d2\u300c\u22ef\u300d\u9078\u55ae\uff0c\u9078\u300c\u61c9\u7528\u7a0b\u5f0f\u300d\uff0c\u518d\u9078\u300c\u5b89\u88dd\u300d\u9019\u500b\u7db2\u7ad9\u3002', KEEP],
    menu: ['\u9ede\u53f3\u4e0a\u89d2\u300c\u22ee\u300d\u9078\u55ae\uff0c\u9078\u300c\u5b89\u88dd\u61c9\u7528\u7a0b\u5f0f\u300d\u6216\u300c\u52a0\u5230\u4e3b\u756b\u9762\u300d\u3002', KEEP]
  };
  function onInstallClick() {
    if (document.getElementById('afk-pwa-notice')) return;
    var ev = deferredPrompt, g = ev ? ['\u5b89\u88dd\u5f8c\u5f9e\u684c\u9762\u5716\u793a\u958b\u555f\uff0c\u5b58\u6a94\u8ddf\u73fe\u5728\u5171\u7528\u3002', KEEP] : GUIDE[plat()];
    var share = !ev && plat() === 'ios' && typeof navigator.share === 'function';
    
    function openShare() { try { navigator.share({ title: document.title, url: new URL('./', location.href).href }).catch(function (e) { if (e && e.name !== 'AbortError') console.warn('[AFK-pwa] \u5206\u4eab\u9078\u55ae\u6c92\u958b\u6210\u529f\uff1a', e.message); }); } catch (e) {} }
    var m = document.createElement('div');
    m.id = 'afk-pwa-notice';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.setAttribute('aria-label', '\u5b89\u88dd\u6210 APP');
    m.setAttribute('style', 'position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:99999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:24px;');
    var B = 'type="button" style="flex:1;min-height:44px;padding:10px;border-radius:8px;cursor:pointer;';
    m.innerHTML =
      '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;max-width:380px;width:100%;max-height:100%;overflow:auto;padding:20px;color:#e2e8f0;text-align:left;">' +
      '<div style="font-weight:bold;font-size:16px;margin-bottom:12px;text-align:center;">\ud83d\udce5 \u5b89\u88dd\u6210 APP</div>' +
      '<div class="lm-install-body" style="line-height:1.8;font-size:14px;margin-bottom:16px;">' + g[0] +
      '<div style="color:#fbbf24;margin-top:10px;">' + g[1] + '</div></div>' +
      '<div style="display:flex;gap:10px;">' +
      (ev || share ? '<button id="afk-pwa-ni-cancel" ' + B + 'border:1px solid #475569;background:#334155;color:#e2e8f0;">' + (ev ? '\u53d6\u6d88' : '\u95dc\u9589') + '</button>' : '') +
      '<button id="afk-pwa-ni-ok" ' + B + 'border:1px solid #16a34a;background:#15803d;color:#fff;">' + (ev ? '\u5b89\u88dd' : share ? '\u518d\u958b\u5206\u4eab\u9078\u55ae' : '\u77e5\u9053\u4e86') + '</button></div></div>';
    document.body.appendChild(m);
    function remove() { if (m.parentNode) m.parentNode.removeChild(m); }
    var layer = window.AFK_UI ? AFK_UI.openLayer(remove) : null, done = false;   
    function close() { if (done) return; done = true; if (layer && window.AFK_UI) AFK_UI.closeLayer(layer); else remove(); }
    m.addEventListener('click', function (e) { if (e.target === m) close(); });
    if (ev || share) m.querySelector('#afk-pwa-ni-cancel').addEventListener('click', close);
    m.querySelector('#afk-pwa-ni-ok').addEventListener('click', function () {
      if (done) return;                                    
      if (share) { openShare(); return; }
      close();
      if (!ev || deferredPrompt !== ev) return;
      deferredPrompt = null;                               
      try { Promise.resolve(ev.prompt()).catch(function (e) { console.warn('[AFK-pwa] \u5b89\u88dd\u8996\u7a97\u6c92\u958b\u6210\u529f\uff1a', e && e.message); }); } catch (e) { console.warn('[AFK-pwa] \u5b89\u88dd\u8996\u7a97\u6c92\u958b\u6210\u529f\uff1a', e && e.message); }
    });
    if (share) openShare();                                
  }
  
  
  function registerInstallSetting() {
    window.AFK_SETTINGS = window.AFK_SETTINGS || { _items: [], add: function (it) { this._items.push(it); } };
    AFK_SETTINGS.add({
      label: '\ud83d\udce5 \u5b89\u88dd\u6210 APP',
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
    console.log('[AFK-pwa] hooks OK \u2014 PWA \u5b89\u88dd/\u5716\u6876\u5c0d\u5e33\u5df2\u5c31\u7dd2(\u4e0d\u9810\u6293,\u5716\u7247\u7528\u5230\u624d\u6293)\u3002');
  }

  ready(init);
})();
