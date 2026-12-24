

(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('pwa')) return;   

  var ICON = 'pwa-icon-192.png';
  var reg = null;            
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
    if (!document.querySelector('meta[name="apple-mobile-web-app-title"]')) add('meta', { name: 'apple-mobile-web-app-title', content: '次元奇岩城' });
  }

  
  
  function onInstallClick() {
    installNoticeBox(doInstall);
  }
  function installNoticeBox(onOk) {
    var m = document.createElement('div');
    m.id = 'afk-pwa-notice';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.setAttribute('aria-label', '安裝成 APP');
    m.setAttribute('style', 'position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:99999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:24px;');
    m.innerHTML =
      '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;max-width:380px;width:100%;padding:20px;color:#e2e8f0;text-align:left;">' +
      '<div style="font-weight:bold;font-size:15px;margin-bottom:12px;text-align:center;">📥 安裝成 APP</div>' +
      '<div class="lm-install-body" style="line-height:1.8;font-size:13px;color:#cbd5e1;margin-bottom:16px;">' +
      '安裝後可從桌面／主畫面像 App 一樣開啟，存檔保存在這個瀏覽器／裝置上。圖片會在你玩到時自動下載並快取，玩過的內容離線也能看。<br><br>' +
      '<b style="color:#fbbf24;">提醒：</b>日後若要「移除安裝」，<b>部分瀏覽器或系統會連同存檔一起清掉，部分則會保留</b>——各家行為不一定相同。為了保險，移除前建議先到遊戲內<b>匯出存檔</b>備份，日後重裝或換裝置都能再匯入回來。' +
      '</div>' +
      '<div style="display:flex;gap:10px;">' +
      '<button type="button" id="afk-pwa-ni-cancel" style="flex:1;padding:10px;border-radius:8px;border:1px solid #475569;background:#334155;color:#e2e8f0;cursor:pointer;">取消</button>' +
      '<button type="button" id="afk-pwa-ni-ok" style="flex:1;padding:10px;border-radius:8px;border:1px solid #16a34a;background:#15803d;color:#fff;cursor:pointer;">知道了，開始安裝</button>' +
      '</div></div>';
    document.body.appendChild(m);
    function remove() { if (m.parentNode) m.parentNode.removeChild(m); }
    var layer = window.AFK_UI ? AFK_UI.openLayer(remove) : null;   
    function close() { if (layer && window.AFK_UI) AFK_UI.closeLayer(layer); else remove(); }
    m.addEventListener('click', function (e) { if (e.target === m) close(); });
    m.querySelector('#afk-pwa-ni-cancel').addEventListener('click', close);
    m.querySelector('#afk-pwa-ni-ok').addEventListener('click', function () { close(); onOk(); });
  }
  function doInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      var dp = deferredPrompt;
      (dp.userChoice || Promise.resolve()).then(function () { deferredPrompt = null; });
      return;
    }
    
    var guide = isIOS()
      ? 'iPhone / iPad 安裝方式：\n在 Safari 點下方的「分享」鈕 → 往下找「加入主畫面」→ 加入。\n之後從桌面圖示開啟，即可像 App 一樣遊玩。'
      : '安裝方式：\n點瀏覽器右上角「⋮」選單 → 選「安裝應用程式」或「加到主畫面」。\n之後從桌面圖示開啟，即可像 App 一樣遊玩。';
    alert(guide);   
  }
  
  
  function registerInstallSetting() {
    window.AFK_SETTINGS = window.AFK_SETTINGS || { _items: [], add: function (it) { this._items.push(it); } };
    AFK_SETTINGS.add({
      label: '📥 安裝成 APP',
      visible: function () { return pwaCapable() && !isStandalone(); },
      onClick: onInstallClick
    });
  }
  function bindInstallEvents() {
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredPrompt = e;
    });
    window.addEventListener('appinstalled', function () {
      deferredPrompt = null;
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
    whenController(function (ctrl) {
      var keep = [];
      var scripts = document.querySelectorAll('script[src]');
      for (var i = 0; i < scripts.length; i++) keep.push(scripts[i].src);
      var links = document.querySelectorAll('link[rel="stylesheet"][href]');
      for (var j = 0; j < links.length; j++) keep.push(links[j].href);
      if (keep.length) ctrl.postMessage({ type: 'reconcile-code', keep: keep });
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
