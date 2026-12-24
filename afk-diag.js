

(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('diag')) return;   

  
  
  
  
  var DIAG_VER = (function () {
    try {
      var s = document.querySelector('script[src*="afk-diag.js"]');
      var m = s && s.getAttribute('src').match(/[?&]v=([^&]+)/);
      return m ? m[1] : '?';
    } catch (e) { return '?'; }
  })();

  var IMG_CACHE = 'img-v3';           
  var CODE_CACHE = 'code-v1';
  var ANIM_HASH_KEY = '/__afk-anim-hashes__';   
  var IMG_HASH_KEY = '/__afk-img-hashes__';

  
  
  
  var ERRS = [];
  
  
  var CLICK_KEY = 'afk_diag_clicks', HB_KEY = 'afk_diag_hb', CLICKS = [], LAST_RUN = null;
  try { CLICKS = JSON.parse(localStorage.getItem(CLICK_KEY) || '[]') || []; if (!Array.isArray(CLICKS)) CLICKS = []; } catch (e) { CLICKS = []; }
  try { var hb0 = Number(localStorage.getItem(HB_KEY)) || 0; if (hb0 && CLICKS.length) { var lc = CLICKS[CLICKS.length - 1]; LAST_RUN = { hb: hb0, lastClick: lc.at || 0 }; } } catch (e) {}
  var hhmmss = function (t) { try { return new Date(t).toLocaleTimeString('zh-TW', { hour12: false }); } catch (e) { return String(t); } };
  function noteClick(e) {
    try {
      var el = e.target && e.target.closest ? e.target.closest('button, a, [onclick], select, input[type=checkbox], summary') : null; if (!el) return;
      var txt = (el.id ? '#' + el.id + ' ' : '') + String(el.textContent || el.value || '').replace(/\s+/g, ' ').trim().slice(0, 24);
      var oc = el.getAttribute && el.getAttribute('onclick'); if (oc) txt += ' {' + oc.slice(0, 40) + '}';
      var map = (typeof mapState !== 'undefined' && mapState) ? (mapState.current || '') : '';
      CLICKS.push({ at: Date.now(), t: txt, m: map }); if (CLICKS.length > 30) CLICKS.splice(0, CLICKS.length - 30);
      localStorage.setItem(CLICK_KEY, JSON.stringify(CLICKS));
    } catch (x) {}
  }
  try { document.addEventListener('click', noteClick, true); } catch (e) {}
  setInterval(function () { try { localStorage.setItem(HB_KEY, String(Date.now())); } catch (e) {} }, 2000);
  function clicksText() {
    var lines = [];
    if (LAST_RUN && LAST_RUN.lastClick && LAST_RUN.hb - LAST_RUN.lastClick < 15000) lines.push('\u26a0\ufe0f \u4e0a\u4e00\u6b21\u57f7\u884c\uff1a\u6700\u5f8c\u4e00\u6b21\u9ede\u64ca ' + hhmmss(LAST_RUN.lastClick) + '\uff0c\u5fc3\u8df3\u505c\u5728 ' + hhmmss(LAST_RUN.hb) + '\uff08\u9ede\u5b8c ' + Math.round((LAST_RUN.hb - LAST_RUN.lastClick) / 1000) + ' \u79d2\u5167\u5c31\u6c92\u6709\u5fc3\u8df3\u4e86\u2014\u2014\u53ef\u80fd\u662f\u5361\u4f4f\u6216\u88ab\u95dc\u6389\uff09');
    else if (LAST_RUN) lines.push('\u4e0a\u4e00\u6b21\u57f7\u884c\u7684\u5fc3\u8df3\u505c\u5728 ' + hhmmss(LAST_RUN.hb));
    CLICKS.slice(-15).forEach(function (c) { lines.push('· [' + hhmmss(c.at) + '] ' + c.t + (c.m ? '  @' + c.m : '')); });
    return lines.length ? '\n          ' + lines.join('\n          ') : '(\u6c92\u6709)';
  }
  window.__afkDiagClicks = function () { return CLICKS.slice(); };
  
  
  
  var ST_KEY = 'afk_diag_state', END_KEY = 'afk_diag_ends', ENDS = [], ST_START = Date.now();
  try { ENDS = JSON.parse(localStorage.getItem(END_KEY) || '[]') || []; if (!Array.isArray(ENDS)) ENDS = []; } catch (e) { ENDS = []; }
  try {
    var st0 = JSON.parse(localStorage.getItem(ST_KEY) || 'null');
    if (st0 && st0.at && !st0.clean) { ENDS.push(st0); if (ENDS.length > 5) ENDS.splice(0, ENDS.length - 5); localStorage.setItem(END_KEY, JSON.stringify(ENDS)); }
    localStorage.removeItem(ST_KEY);
  } catch (e) {}
  function stNow(clean) {
    var o = { start: ST_START, at: Date.now(), clean: clean ? 1 : 0 };
    try { o.inGame = (typeof player !== 'undefined' && player && player.cls) ? 1 : 0; } catch (e) {}
    try { o.map = (typeof mapState !== 'undefined' && mapState && mapState.current) || ''; } catch (e) {}
    try { o.mode = document.documentElement.dataset.playMode || ''; } catch (e) {}
    try { o.allies = (player && player.allies || []).length; } catch (e) {}
    try { o.hidden = document.hidden ? 1 : 0; } catch (e) {}
    try { o.busy = (window.__afk && __afk.busy && __afk.busy()) ? 1 : 0; } catch (e) {}
    try { o.dom = document.getElementsByTagName('*').length; o.img = document.images.length; } catch (e) {}
    try { if (performance.memory) o.heap = Math.round(performance.memory.usedJSHeapSize / 1048576); } catch (e) {}
    try { o.fps = window.AFK_FPS ? AFK_FPS.get() : 0; } catch (e) {}
    try { o.errs = ERRS.length; } catch (e) {}
    return o;
  }
  function stSave(clean) { try { localStorage.setItem(ST_KEY, JSON.stringify(stNow(clean))); } catch (e) {} }
  setTimeout(function () { stSave(false); }, 5000);
  setInterval(function () { stSave(false); }, 60000);
  try { document.addEventListener('visibilitychange', function () { stSave(false); }); } catch (e) {}
  try { window.addEventListener('pagehide', function () { stSave(true); }); } catch (e) {}
  function endsText() {
    if (!ENDS.length) return '(\u6c92\u6709)';
    var mapName = function (k) { try { var o = document.querySelector('#map-select option[value="' + k + '"]'); return o ? o.textContent.trim() : k; } catch (e) { return k; } };
    return '\n          ' + ENDS.slice().reverse().map(function (s) {
      var up = Math.max(0, Math.round((s.at - s.start) / 60000));
      return '· ' + new Date(s.at).toLocaleString('zh-TW', { hour12: false }) + '\uff1a' + (s.inGame ? '\u5728\u300c' + mapName(s.map || '') + '\u300d' : '\u4e0d\u5728\u904a\u6232\u4e2d') + '\uff0c\u5df2\u958b ' + up + ' \u5206\u9418'
        + '\uff0c' + (s.hidden ? '\u7576\u6642\u5728\u80cc\u666f' : '\u7576\u6642\u756b\u9762\u958b\u8457') + (s.busy ? '\uff0c\u6b63\u5728\u96e2\u7dda\u7d50\u7b97' : '') + '\uff0c\u968a\u4f0d ' + (s.allies || 0) + ' \u4eba\uff0c\u5143\u4ef6 ' + (s.dom || 0) + '\u3001\u5716\u7247 ' + (s.img || 0)
        + (s.heap ? '\uff0c\u8a18\u61b6\u9ad4 ' + s.heap + ' MB' : '') + (s.fps ? '\uff0c\u5e40\u7387\u4e0a\u9650 ' + s.fps : '') + (s.mode ? '\uff0c' + s.mode : '') + (s.errs ? '\uff0c\u932f\u8aa4 ' + s.errs + ' \u7b46' : '');
    }).join('\n          ');
  }
  window.__afkDiagEnds = function () { return ENDS.slice(); };
  function pushErr(kind, msg, src) {
    if (ERRS.length >= 12) ERRS.shift();
    ERRS.push({ t: new Date().toLocaleTimeString('zh-TW'), kind: kind, msg: String(msg || '').slice(0, 200), src: String(src || '').split('/').pop().slice(0, 40) });
  }
  window.addEventListener('error', function (e) {
    
    
    var el = e.target;
    if (el && el !== window && el.tagName) {
      var url = el.src || el.href || '';
      var kind = el.tagName === 'IMG' ? '\u5716\u8f09\u5165\u5931\u6557' : el.tagName.toLowerCase() + ' \u8f09\u5165\u5931\u6557';
      return pushErr(kind, url || '(\u6c92\u6709\u7db2\u5740)', '');
    }
    pushErr('\u932f\u8aa4', e.message || '(\u6c92\u6709\u8a0a\u606f)', e.filename);
  }, true);

  
  
  
  var ANIM_RECON = null;
  if (navigator.serviceWorker) {
    navigator.serviceWorker.addEventListener('message', function (e) {
      var d = e.data || {};
      if (d.type === 'reconcile-anim-done') ANIM_RECON = d;
    });
  }
  window.addEventListener('unhandledrejection', function (e) { pushErr('\u672a\u8655\u7406\u7684\u62d2\u7d55', e.reason && (e.reason.message || e.reason), ''); });

  function mb(n) { return (n / 1048576).toFixed(1) + ' MB'; }
  function kb(n) { return n < 1048576 ? (n / 1024).toFixed(0) + ' KB' : mb(n); }   

  
  
  
  function bucketStats() {
    if (!window.caches) return Promise.resolve(null);
    return caches.keys().then(function (names) {
      return Promise.all(names.map(function (n) {
        return caches.open(n).then(function (c) { return c.keys(); }).then(function (ks) {
          var anim = 0, img = 0;
          ks.forEach(function (k) {
            if (/\/assets\/(anim|classanim)\//.test(k.url)) anim++;
            else if (/\/assets\/.*\.(png|jpg|jpeg|webp|gif)$/i.test(k.url)) img++;
          });
          return { name: n, total: ks.length, anim: anim, img: img };
        }).catch(function (e) { return { name: n, err: String(e.message || e) }; });
      }));
    }).catch(function (e) { return [{ name: '(\u5217\u8209\u5feb\u53d6\u6876\u5931\u6557)', err: String(e.message || e) }]; });
  }

  
  function hashRecords() {
    if (!window.caches) return Promise.resolve({});
    return caches.open(IMG_CACHE).then(function (c) {
      return Promise.all([c.match(ANIM_HASH_KEY), c.match(IMG_HASH_KEY)]);
    }).then(function (rs) {
      return Promise.all(rs.map(function (r) { return r ? r.json().catch(function () { return null; }) : null; }));
    }).then(function (js) {
      return {
        anim: js[0] ? Object.keys(js[0]).length : null,
        img: js[1] ? Object.keys(js[1]).length : null
      };
    }).catch(function () { return { anim: null, img: null }; });
  }

  
  
  var LS_LIMIT = 5 * 1024 * 1024;
  function localStorageStats() {
    var total = 0, saves = 0, items = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        var b = (k.length + (localStorage.getItem(k) || '').length) * 2;   
        total += b;
        items.push([k, b]);
        if (/^lineage_idle_save_/.test(k)) saves++;
      }
    } catch (e) { return null; }
    items.sort(function (a, b) { return b[1] - a[1]; });
    return { total: total, saves: saves, top: items.slice(0, 5) };
  }

  
  
  function bootTimes() {
    var arr = []; try { arr = JSON.parse(localStorage.getItem('afk_diag_boot') || '[]') || []; } catch (e) {}
    if (!arr.length) return '(\u9084\u6c92\u6709\u7d00\u9304\uff1a\u91cd\u65b0\u6574\u7406\u4e00\u6b21\u518d\u770b)';
    var sec = function (ms) { return ms == null ? '?' : (ms / 1000).toFixed(1) + ' \u79d2'; };
    var NM = { js: '\u7a0b\u5f0f', css: '\u6a23\u5f0f', img: '\u5716\u7247', audio: '\u97f3\u6548\u97f3\u6a02', other: '\u5176\u4ed6' };
    return '\n          ' + arr.map(function (r, i) {
      var m = r.mark || {}, ag = r.agg || {};
      var parts = Object.keys(NM).filter(function (k) { return ag[k] && ag[k][0]; }).map(function (k) { var a = ag[k]; return NM[k] + ' ' + a[0] + ' \u500b\uff08' + kb(a[1]) + '\uff0c\u5feb\u53d6 ' + a[2] + '\uff0c\u6700\u5f8c\u5b8c\u6210 ' + sec(a[3]) + '\uff09'; });
      return '\u7b2c ' + (i + 1) + ' \u6b21\uff08' + hhmmss(r.at) + '\uff09\uff1a\u4e3b\u9078\u55ae ' + sec(m.menu) + '\uff5c\u9801\u9762\u9aa8\u67b6 ' + sec(m.dom) + '\uff5c\u5168\u90e8\u8f09\u5b8c ' + sec(m.load) + '\uff5c\u9996\u9801\u56de\u61c9 ' + sec(r.nav && r.nav.ttfb) + '\uff5c\u7a0b\u5f0f\u6700\u5f8c\u4e00\u500b\u4e0b\u8f09\u5b8c ' + sec(r.lastJs) + '\uff5c\u5361\u4f4f ' + ((r.long || {}).n || 0) + ' \u6b21\u5171 ' + sec((r.long || {}).ms) + '\uff5c\u96e2\u7dda\u5feb\u53d6 ' + (r.sw ? '\u6709' : '\u6c92\u6709') + (r.mem ? '\uff5c\u8a18\u61b6\u9ad4 ' + r.mem + 'GB' : '') + (r.cpu ? '\uff5c\u6838\u5fc3 ' + r.cpu : '')
        + '\n            ' + parts.join('\uff1b')
        + '\n            \u6700\u6162\uff1a' + (r.slow || []).map(function (x) { return x[1] + ' ' + sec(x[0]); }).join('\u3001');
    }).join('\n          ');
  }
  function uaSummary() {
    var ua = navigator.userAgent, m;
    var browser = (m = ua.match(/(Edg|OPR|SamsungBrowser|Firefox|Chrome)\/([\d.]+)/)) ?
      ({ Edg: 'Edge', OPR: 'Opera', SamsungBrowser: 'Samsung \u700f\u89bd\u5668' }[m[1]] || m[1]) + ' ' + m[2].split('.')[0] :
      (/Safari/.test(ua) ? 'Safari' : '\u672a\u77e5\u700f\u89bd\u5668');
    var os = (m = ua.match(/Android ([\d.]+)/)) ? 'Android ' + m[1] :
      (m = ua.match(/(?:iPhone )?OS ([\d_]+)/)) ? 'iOS ' + m[1].replace(/_/g, '.') :
      /Windows NT 10/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'macOS' : '\u672a\u77e5\u7cfb\u7d71';
    var dev = (m = ua.match(/Android [\d.]+; ([^;)]+)/)) ? ' / ' + m[1].trim() : '';
    return browser + ' / ' + os + dev;
  }

  
  
  
  
  
  function slotMax() { return (typeof SAVE_SLOT_MAX !== 'undefined') ? SAVE_SLOT_MAX : 16; }
  
  
  var _saveCache = {};
  function savePlayer(s) {
    if (!(s in _saveCache)) {
      try { _saveCache[s] = JSON.parse(_saveUnwrap(_lzGet('lineage_idle_save_' + s)).payload).p; }   
      catch (e) { _saveCache[s] = null; }
    }
    return _saveCache[s];
  }
  function charSummary() {
    var out = [];
    for (var s = 1; s <= slotMax(); s++) {
      try {
        var sum = (typeof slotSummary === 'function') ? slotSummary(s) : null;
        if (!sum) continue;
        var inv = '?', allies = '?', chase = 0;
        var d = savePlayer(s);
        
        
        if (d) { inv = (d.inv || []).length; allies = (d.allies || []).length; chase = (d.trollPlayers || []).length; }
        out.push('\u7b2c' + s + '\u683c: ' + (sum.name || '(\u672a\u547d\u540d)') + ' / ' + sum.cls + ' Lv' + sum.lv +
          ' / \u80cc\u5305 ' + inv + ' \u4ef6 / \u50ad\u5175 ' + allies + (chase ? ' / \u88ab\u8ffd\u6bba ' + chase + ' \u4eba' : '') +
          (sum.classic ? ' / \u7d93\u5178' : '') + (sum.traditional ? ' / \u50b3\u7d71' : ''));
      } catch (e) { out.push('\u7b2c' + s + '\u683c: \u26a0\ufe0f \u8b80\u53d6\u5931\u6557(' + String(e.message).slice(0, 40) + ')'); }
    }
    return out.length ? '\n          ' + out.join('\n          ') : '(\u6c92\u6709\u4efb\u4f55\u5b58\u6a94)';
  }

  
  
  var WH_BUCKETS = [['', '\u4e00\u822c'], ['_classic', '\u7d93\u5178'], ['_tradonly', '\u50b3\u7d71'], ['_trad', '\u7d93\u5178+\u50b3\u7d71']];
  function warehouseSummary() {
    var out = [];
    WH_BUCKETS.forEach(function (b) {
      try {
        var raw = _lzGet('lineage_idle_warehouse' + b[0]);
        if (!raw) return;
        out.push(b[1] + ': ' + (JSON.parse(raw).items || []).length + ' \u4ef6');
      } catch (e) { out.push(b[1] + ': \u8b80\u53d6\u5931\u6557'); }
    });
    return out.length ? out.join(' / ') : '(\u7121)';
  }

  
  function offlineAnchors() {
    var out = [];
    for (var s = 1; s <= slotMax(); s++) {
      var ts = localStorage.getItem('afk_ts_' + s);
      if (!ts) continue;
      var mapId = localStorage.getItem('afk_map_' + s) || '?';
      var mins = Math.round((Date.now() - (+ts)) / 60000);
      var name = mapId;
      try { if (window.AFK_EXTRA && AFK_EXTRA.mapName) name = AFK_EXTRA.mapName(mapId) || mapId; } catch (e) {}
      out.push('\u7b2c' + s + '\u683c: ' + name + '(' + (mins >= 60 ? Math.floor(mins / 60) + ' \u5c0f\u6642\u524d' : mins + ' \u5206\u9418\u524d') + ')');
    }
    return out.length ? out.join('\n          ') : '(\u7121)';
  }

  
  
  
  
  
  function fmtDur(ms) {
    var m = Math.floor(ms / 60000);
    if (m < 1) return Math.max(0, Math.round(ms / 1000)) + ' \u79d2';
    if (m < 60) return m + ' \u5206';
    return Math.floor(m / 60) + ' \u6642' + (m % 60 ? ' ' + (m % 60) + ' \u5206' : '');
  }
  
  function offStatsNote(s) {
    var p = savePlayer(s), c = p && p._offStats;
    if (!c || !c.savedAt) return '\u7d71\u8a08\u5feb\u53d6 \u7121';
    return '\u7d71\u8a08\u5feb\u53d6 \u6709(' + fmtDur(Math.max(0, Date.now() - c.savedAt)) + '\u524d · BOSS ' + Object.keys(c.boss || {}).length + ' \u7a2e)';
  }
  function clock(ms) {
    var d = new Date(ms);
    if (isNaN(d.getTime())) return '?';
    return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
  }
  
  function settleRec(r) {
    var L = [];
    var head = clock(r.loginTs) + ' ' + (r.map || '?') + ' \u639b' + fmtDur(r.realMs || 0);
    if (r.settleMs != null) head += ' \u2192 \u7d50\u7b97 ' + (r.settleMs / 1000).toFixed(1) + ' \u79d2';
    if (r.died) head += ' \u26a0\ufe0f\u9663\u4ea1';
    if (r.capped) head += ' ·' + (r.capH || 24) + 'h\u4e0a\u9650';   
    if (r.settleSeq) head += ' [\u672c\u6b21\u958b\u555f\u7b2c ' + r.settleSeq + ' \u6b21\u7d50\u7b97]';
    L.push(head);

    var why = '';
    try { if (r.fastWhy && window.__afk && __afk.fastWhyText) why = __afk.fastWhyText(r.fastWhy); } catch (e) {}
    var a = [];
    if (why) a.push(why);
    
    
    var killN = 0;
    try { (r.kills || []).forEach(function (k) { killN += (k && k.cnt) || 0; }); } catch (e) {}
    if (r.fastEvents) {
      a.push('\u4e8b\u4ef6 ' + r.fastEvents + ' \u500b·\u5e73\u5747 ' + (r.settleMs / r.fastEvents).toFixed(2) + ' ms'
        + (r.batchE != null ? '(\u6bcf\u4e8b\u4ef6\u6bba ' + r.batchE + ' \u96bb)' : ''));
    }
    if (killN) a.push('\u5171\u6bba ' + killN + ' \u96bb·' + Math.round(r.settleMs * 1000 / killN) + ' µs/\u96bb');
    if (r.simTicks != null) a.push('\u771f\u6a21\u64ec ' + fmtDur(r.simTicks * 100));
    if (r.ckptN) a.push('\u5b58\u6a94 ' + r.ckptN + ' \u6b21 ' + (r.ckptMs / 1000).toFixed(1) + ' \u79d2(' + Math.round(r.ckptMs / Math.max(1, r.settleMs) * 100) + '%)');
    if (a.length) L.push('· ' + a.join(' · '));

    
    
    var b = [];
    if (r.hiddenMs != null) b.push('\u80cc\u666f ' + (r.hiddenMs / 1000).toFixed(1) + ' \u79d2');
    if (r.paceMs != null) b.push('\u7b49\u756b\u9762 ' + (r.paceMs / 1000).toFixed(1) + ' \u79d2');
    if (r.sliceN) {
      var slow = 0, h = r.sliceHist || [];
      for (var i = 3; i < h.length; i++) slow += h[i] || 0;   
      b.push('\u5207\u7247 ' + r.sliceN + ' \u500b·\u6700\u4e45 ' + r.sliceMax + ' ms' + (slow ? '·\u2265256ms \u6709 ' + slow + ' \u500b' : ''));
    }
    if (r.invMax) b.push('\u80cc\u5305\u5cf0\u503c ' + r.invMax);
    if (r.allies >= 0) b.push('\u50ad\u5175 ' + r.allies);
    if (r.petsOut >= 0) b.push('\u51fa\u6230\u5bf5\u7269 ' + r.petsOut);
    if (r.pvpOn != null) b.push('\u91ce\u5916PVP ' + (r.pvpOn ? '\u958b' : '\u95dc'));
    if (r.trollN > 0) b.push('\u88ab\u8ffd\u6bba ' + r.trollN + ' \u4eba');
    if (b.length) L.push('· ' + b.join(' · '));

    
    
    
    var p = r.perf;
    if (p) {
      var pct = function (ms) { return Math.round(ms / Math.max(1, r.settleMs) * 100) + '%'; };
      var c = [];
      if (p.kill != null) c.push('\u64ca\u6bba ' + (p.kill / 1000).toFixed(1) + 's(' + pct(p.kill) + ')');
      if (p.spawn != null) c.push('\u51fa\u602a ' + (p.spawn / 1000).toFixed(1) + 's(' + pct(p.spawn) + ')');
      if (p.clan) c.push('\u8840\u76df\u8b80\u53d6 ' + (p.clan / 1000).toFixed(1) + 's(' + pct(p.clan) + ')');
      if (p.save) c.push('\u5b58\u6a94 ' + (p.save / 1000).toFixed(1) + 's(' + pct(p.save) + ')');
      if (p.lsGet) c.push('localStorage \u8b80 ' + p.lsGet + ' \u6b21/' + p.lsGetMB + ' MB·\u5beb ' + p.lsSet + ' \u6b21');
      if (c.length) L.push('· \u5206\u6bb5 ' + c.join(' · '));
    }
    return L;
  }
  
  
  
  
  
  
  function clanWarState() {
    if (typeof _clanReadState !== 'function' || typeof clanModeKey !== 'function') return '(\u9019\u7248\u6838\u5fc3\u6c92\u6709\u8840\u76df\u7cfb\u7d71)';
    var st = null;
    try { st = _clanReadState(); } catch (e) {}
    if (!st) return '\u26a0\ufe0f \u8840\u76df\u8cc7\u6599\u8b80\u53d6\u5931\u6557';
    var out = [];
    try {
      var mine = (typeof clanGetModeInfo === 'function') ? clanGetModeInfo(player) : null;
      out.push('\u76ee\u524d\u89d2\u8272\u7684\u8840\u76df: ' + (mine && mine.name ? mine.name : '(\u672a\u52a0\u5165\u6216\u672a\u8f09\u5165\u89d2\u8272)'));
    } catch (e) { out.push('\u76ee\u524d\u89d2\u8272\u7684\u8840\u76df: (\u8b80\u53d6\u5931\u6557)'); }
    ['normal', 'classic'].forEach(function (mode) {
      var w = st.npcWorlds && st.npcWorlds[mode];
      if (!w || !Array.isArray(w.clans)) return;
      var war = w.clans.filter(function (c) { return c && c.war; });
      var hot = war.filter(function (c) { return c.hatred > 80; });
      var hostile = w.clans.filter(function (c) { return c && c.hostile; });
      out.push((mode === 'normal' ? '\u4e00\u822c' : '\u7d93\u5178') + '\u4e16\u754c: NPC \u8840\u76df ' + w.clans.length
        + ' \u500b / \u5ba3\u6230\u4e2d ' + war.length + ' / \u5176\u4e2d\u4ec7\u6068>80(\u6703\u958b\u5718\u6230) ' + hot.length + ' / \u6575\u5c0d ' + hostile.length
        + (hot.length ? '  \u26a0\ufe0f \u96e2\u7dda\u6703\u88ab\u958b\u5718\u6230(\u9664\u975e\u95dc\u6389\u300c\u639b\u6a5f\u671f\u9593\u906d\u9047\u73a9\u5bb6\u5c0d\u6230\u300d)' : ''));
      if (war.length) out.push('  \u5ba3\u6230\u4e2d: ' + war.map(function (c) { return (c.name || '?') + '(\u4ec7\u6068' + Math.round(c.hatred || 0) + ')'; }).join('\u3001'));
    });
    return out.length ? '\n          ' + out.join('\n          ') : '(\u7121\u8cc7\u6599)';
  }
  function offlineSettle() {
    var out = [];
    for (var s = 1; s <= slotMax(); s++) {
      var arr = null;
      try { arr = JSON.parse(localStorage.getItem('afk_hist_' + s) || 'null'); } catch (e) {}
      if (!Array.isArray(arr) || !arr.length) continue;
      var sum = null;
      try { sum = (typeof slotSummary === 'function') ? slotSummary(s) : null; } catch (e) {}
      out.push('\u7b2c' + s + '\u683c' + (sum ? ' ' + sum.cls + ' Lv' + sum.lv : '') + '\uff08' + arr.length + ' \u7b46\uff09/ ' + offStatsNote(s));
      arr.forEach(function (r) {
        if (!r) return;
        settleRec(r).forEach(function (ln, i) { out.push((i === 0 ? '  ' : '    ') + ln); });
      });
    }
    return out.length ? '\n          ' + out.join('\n          ') : '(\u9084\u6c92\u6709\u4efb\u4f55\u96e2\u7dda\u7d50\u7b97\u7d00\u9304)';
  }

  
  
  
  
  var GUARD_KEY = (typeof ROLE_DELETED_GUARD_KEY !== 'undefined') ? ROLE_DELETED_GUARD_KEY : 'fb5_deleted_role_guards_v1';
  function saveHealth() {
    if (typeof player === 'undefined' || !player || !player.cls) return '(\u672a\u8f09\u5165\u89d2\u8272,\u7121\u6cd5\u5224\u65b7)';
    if (typeof _roleFingerprint !== 'function' || typeof _roleSaveAllowed !== 'function') return '(\u9019\u7248\u6838\u5fc3\u6c92\u6709\u5b58\u6a94\u4e16\u4ee3\u6a5f\u5236)';
    var fp = _roleFingerprint(player);
    var stored = (typeof _roleReadSavePlayer === 'function') ? _roleReadSavePlayer(currentSlot) : null;
    var storedFp = stored ? _roleFingerprint(stored) : null;
    var guards = {};
    try { guards = _roleReadObject(GUARD_KEY) || {}; } catch (e) {}
    var allowed = _roleSaveAllowed();
    if (allowed) return '\u2705 \u6b63\u5e38(\u7b2c' + currentSlot + '\u683c)';
    var why = guards[fp]
      ? '\u6b64\u89d2\u8272\u5728\u300c\u5df2\u522a\u9664\u540d\u55ae\u300d\u5167(\u66fe\u88ab\u522a\u9664;\u540d\u55ae\u4fdd\u7559 30 \u5929)'
      : (storedFp && storedFp !== fp)
        ? '\u672c\u5206\u9801\u7684\u89d2\u8272\u4e16\u4ee3\u8ddf\u5b58\u6a94\u88e1\u7684\u5c0d\u4e0d\u4e0a\u2014\u2014\u901a\u5e38\u662f\u300c\u540c\u6642\u958b\u4e86\u5169\u500b\u5206\u9801 / PWA \u8207\u700f\u89bd\u5668\u5404\u4e00\u500b\u300d,\u53e6\u4e00\u908a\u52d5\u904e\u4e4b\u5f8c\u9019\u908a\u5c31\u904e\u671f\u4e86'
        : '\u4e0d\u660e(\u6307\u7d0b:' + fp + ' / \u78c1\u789f:' + (storedFp || '\u7a7a') + ')';
    return '\u274c \u5df2\u505c\u6b62\u5beb\u5165,\u9019\u500b\u5206\u9801\u7684\u9032\u5ea6\u4e0d\u6703\u88ab\u4fdd\u5b58!' +
      '\n          \u539f\u56e0: ' + why +
      '\n          \u5f71\u97ff: \u5275\u8840\u76df\u6703\u5931\u6557\u3001\u5bf5\u7269\u4e0d\u7d66\u653e\u751f\u3001\u7d93\u9a57\u91d1\u5e63\u6389\u843d\u5168\u90e8\u4e0d\u6703\u5b58\u4e0b\u4f86' +
      '\n          \u5148\u505a: \u95dc\u6389\u9019\u500b\u5206\u9801\u91cd\u958b\u4e00\u500b(\u82e5\u4ecd\u76f8\u540c,\u628a\u9019\u4efd\u8a3a\u65b7\u56de\u5831)';
  }

  
  
  
  function identitySeeds() {
    if (typeof _seedHash !== 'function') return '(\u9019\u7248\u6838\u5fc3\u6c92\u6709\u8eab\u5206\u78bc\u6a5f\u5236)';
    var rows = [], seen = {}, dup = {};
    for (var s = 1; s <= slotMax(); s++) {
      var p = (typeof _roleReadSavePlayer === 'function') ? _roleReadSavePlayer(s) : null;
      if (!p || !p.cls) continue;
      var derived = 'es' + _seedHash((p.name || '') + '|' + (p.cls || '') + '|lz').toString(36);
      var seed = p.enSeed || derived;
      var isDerived = (seed === derived);
      if (seen[seed]) dup[seed] = true;
      seen[seed] = (seen[seed] || 0) + 1;
      rows.push({ s: s, seed: seed, isDerived: isDerived, name: p.name || '(\u672a\u547d\u540d)', cls: p.cls });
    }
    if (!rows.length) return '(\u6c92\u6709\u4efb\u4f55\u5b58\u6a94)';
    var out = rows.map(function (r) {
      return '\u7b2c' + r.s + '\u683c: ' + r.seed + (r.isDerived ? ' (\u820a\u6a94\u63a8\u5c0e)' : ' (\u96a8\u6a5f)') +
        (dup[r.seed] ? '  \u26a0\ufe0f \u8207\u5176\u4ed6\u683c\u649e\u865f' : '');
    });
    var dupSeeds = Object.keys(dup);
    if (dupSeeds.length) {
      var allDerived = rows.filter(function (r) { return dup[r.seed]; }).every(function (r) { return r.isDerived; });
      out.push(allDerived
        ? '\u2192 \u649e\u865f\u7684\u90fd\u662f\u300c\u820a\u6a94\u63a8\u5c0e\u300d\u78bc = \u5f88\u53ef\u80fd\u662f\u4e0d\u540c\u89d2\u8272\u88ab\u8aa4\u5224\u6210\u540c\u4e00\u500b(\u532f\u5165\u6703\u88ab\u64cb)'
        : '\u2192 \u649e\u865f\u7684\u542b\u300c\u96a8\u6a5f\u300d\u78bc = \u5f88\u53ef\u80fd\u771f\u7684\u662f\u540c\u4e00\u500b\u89d2\u8272\u7684\u8907\u672c');
    }
    return '\n          ' + out.join('\n          ');
  }

  
  
  function petOwnership() {
    if (typeof _petRosterRead !== 'function' || typeof _petBucketKey !== 'function') return '(\u9019\u7248\u6838\u5fc3\u6c92\u6709\u5bf5\u7269\u540d\u518a)';
    var roster = _petRosterRead(_petBucketKey());   
    if (roster === null) return '\u26a0\ufe0f \u5bf5\u7269\u540d\u518a\u8b80\u53d6\u5931\u6557(\u7c3d\u7ae0\u4e0d\u7b26)';
    if (!roster.length) return '(\u6c92\u6709\u5bf5\u7269)';
    var owners = {};
    for (var s = 1; s <= slotMax(); s++) {
      var p = (typeof _roleReadSavePlayer === 'function') ? _roleReadSavePlayer(s) : null;
      if (p && p.enSeed) owners['char:' + p.enSeed] = s;
    }
    var orphan = [], locked = 0, out = 0;
    roster.forEach(function (p) {
      if (p.locked) locked++;
      var k = p.outOwner ? String(p.outOwner) : '';
      if (!k) return;
      out++;
      if (!owners[k]) orphan.push((typeof petDisplayName === 'function' ? petDisplayName(p) : p.form) + ' \u2192 ' + k);
    });
    var s1 = '\u5171 ' + roster.length + ' \u96bb / \u51fa\u6230\u4e2d ' + out + ' / \u9396\u5b9a ' + locked + '(\u9396\u5b9a\u7684\u4e0d\u986f\u793a\u653e\u751f\u9215,\u9019\u662f\u6b63\u5e38\u7684)';
    if (!orphan.length) return s1;
    return s1 + '\n          \u274c \u4e0b\u5217\u5bf5\u7269\u7684\u4e3b\u4eba\u78bc\u6c92\u6709\u5c0d\u61c9\u5230\u4efb\u4f55\u89d2\u8272 \u2192 \u8ab0\u90fd\u4e0d\u80fd\u64cd\u4f5c/\u653e\u751f:' +
      '\n          ' + orphan.join('\n          ');
  }

  
  
  
  
  function liveStats() {
    var o = {};
    try {
      var m = performance.memory;
      if (m) { o.mu = Math.round(m.usedJSHeapSize / 1048576); o.ml = Math.round(m.jsHeapSizeLimit / 1048576); }
    } catch (e) {}
    try { o.dom = document.getElementsByTagName('*').length; } catch (e) {}
    try {
      var px = 0, ims = document.images, n = ims.length;
      for (var i = 0; i < n; i++) px += (ims[i].naturalWidth || 0) * (ims[i].naturalHeight || 0);
      o.img = n; o.imgmb = Math.round(px * 4 / 1048576);   
    } catch (e) {}
    try {
      var el = function (id) { var e2 = document.getElementById(id); return e2 ? e2.childElementCount : -1; };
      o.vfx = el('vfx-layer'); o.mob = el('mob-list'); o.log = el('combat-log') + el('sys-log');
    } catch (e) {}
    try { if (typeof state !== 'undefined' && state) { o.tk = state.ticks; o.run = state.running ? 1 : 0; } } catch (e) {}
    try { if (typeof mapState !== 'undefined' && mapState) o.map = String(mapState.current || ''); } catch (e) {}
    try { if (typeof player !== 'undefined' && player) { o.inv = (player.inv || []).length; o.ally = (player.allies || []).length; } } catch (e) {}
    
    try {
      var bad = [];
      ['app-stage', 'game-screen'].forEach(function (id) {
        var e3 = document.getElementById(id);
        if (!e3 || e3.classList.contains('hidden')) return;
        if (e3.clientWidth < 50 || e3.clientHeight < 50) { bad.push(id + '=' + e3.clientWidth + 'x' + e3.clientHeight); return; }
        var r = e3.getBoundingClientRect();
        if (r.bottom < 20 || r.right < 20 || r.top > innerHeight - 20 || r.left > innerWidth - 20) bad.push(id + '\u96e2\u5c4f');
      });
      o.view = bad.length ? bad.join(' ') : 'ok';
    } catch (e) { o.view = '?'; }
    return o;
  }

  function collect() {
    var out = {};
    _saveCache = {};   
    var _jobs = [];
    
    
    var jobs = { push: function (p) { _jobs.push(Promise.resolve(p).catch(function () {})); } };

    function put(k, fn) { try { out[k] = fn(); } catch (e) { out[k] = '\u26a0\ufe0f \u8b80\u53d6\u5931\u6557: ' + String(e.message || e).slice(0, 80); } }

    put('\u8a3a\u65b7\u7248\u672c', function () { return DIAG_VER; });   
    put('\u6642\u9593', function () { return new Date().toLocaleString('zh-TW'); });
    put('\u4e0a\u6b21\u7570\u5e38\u7d50\u675f\uff08\u6700\u8fd1 5 \u6b21\uff09', endsText);
    put('\u958b\u555f\u65b9\u5f0f', function () {
      return ((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone)
        ? 'PWA(\u5df2\u5b89\u88dd\u7684 App)' : '\u700f\u89bd\u5668\u5206\u9801';
    });
    put('\u7db2\u5740', function () { return location.origin + location.pathname; });
    put('\u700f\u89bd\u5668', uaSummary);
    put('\u87a2\u5e55', function () {
      return innerWidth + '×' + innerHeight + ' / \u50cf\u7d20\u5bc6\u5ea6 ' + (devicePixelRatio || 1) +
        (document.body.classList.contains('m-mobile') ? ' / \u624b\u6a5f\u7248\u9762' : ' / \u684c\u6a5f\u7248\u9762') +
        ' / \u4e0a\u65b9\u6a6b\u5e45 ' + (getComputedStyle(document.documentElement).getPropertyValue('--orig-bar-h').trim() || '0');
    });
    if (navigator.connection) put('\u7db2\u8def', function () {
      return (navigator.connection.effectiveType || '?') +
        (navigator.connection.saveData ? ' / \u26a0\ufe0f \u7701\u6d41\u91cf\u6a21\u5f0f(\u5716\u53ef\u80fd\u6293\u4e0d\u4e0b\u4f86)' : '');
    });
    
    put('\u76ee\u524d\u72c0\u614b', function () {
      var n = liveStats();
      var mem = (n.mu != null && n.ml) ? n.mu + '/' + n.ml + ' MB(' + Math.round(n.mu / n.ml * 100) + '%)'
        : '\u6b64\u700f\u89bd\u5668\u4e0d\u63d0\u4f9b(iPhone \u90fd\u662f\u9019\u6a23\u2192\u6539\u770b\u4e0b\u9762\u7684\u5716\u7247\u91cf)';
      return '\u8a18\u61b6\u9ad4 ' + mem + '(\u53ea\u7b97JS·\u4e0d\u542b\u5716\u7247)' +
        '\n          \u5716\u7247 ' + (n.img != null ? n.img + ' \u5f35·\u89e3\u78bc\u7d04 ' + n.imgmb + ' MB' : '?') +
        ' / DOM ' + n.dom + ' \u7bc0\u9ede / \u7279\u6548 ' + n.vfx + ' / \u602a\u5361 ' + n.mob + ' / \u65e5\u8a8c ' + n.log +
        '\n          \u756b\u9762 ' + n.view + ' / \u5730\u5716 ' + (n.map || '?') + ' / tick ' + (n.tk != null ? n.tk : '?') +
        (n.run ? ' / \u6230\u9b25\u4e2d' : '') + ' / \u80cc\u5305 ' + (n.inv != null ? n.inv + ' \u4ef6' : '?');
    });
    put('\u958b\u6a5f\u8017\u6642', bootTimes);   
    put('\u5b58\u6a94\u5065\u5eb7', saveHealth);   
    put('\u89d2\u8272', charSummary);
    put('\u89d2\u8272\u8eab\u5206\u78bc', identitySeeds);
    put('\u5bf5\u7269\u6b78\u5c6c', petOwnership);
    put('\u5009\u5eab', warehouseSummary);
    put('\u96e2\u7dda\u9328\u9ede', offlineAnchors);
    put('\u8840\u76df\u6230\u6cc1', clanWarState);
    put('\u96e2\u7dda\u7d50\u7b97', offlineSettle);

    var ls = localStorageStats();
    if (!ls) out.localStorage = '\u274c \u8b80\u53d6\u5931\u6557(\u53ef\u80fd\u88ab\u700f\u89bd\u5668\u64cb\u6389)';
    else {
      var pct = (ls.total / LS_LIMIT * 100).toFixed(1);
      out.localStorage = kb(ls.total) + ' / \u4e0a\u9650\u7d04 ' + mb(LS_LIMIT) + '(\u7528\u4e86 ' + pct + '%)' +
        (ls.total > LS_LIMIT * 0.9 ? '  \u26a0\ufe0f \u5feb\u6eff\u4e86,\u5b58\u6a94\u53ef\u80fd\u5beb\u4e0d\u9032\u53bb!' : '') +
        '\n          \u5b58\u6a94 ' + ls.saves + ' \u683c\u3002\u5403\u6700\u591a\u7684:\n          ' +
        ls.top.map(function (t) { return '· ' + t[0] + '  ' + kb(t[1]); }).join('\n          ');
    }

    
    if (navigator.serviceWorker) {
      out.SW\u63a7\u5236\u4e2d = navigator.serviceWorker.controller ? '\u662f' : '\u274c \u5426(\u5716\u4e0d\u6703\u8d70\u5feb\u53d6!)';
      jobs.push(navigator.serviceWorker.getRegistration().then(function (r) {
        if (!r) { out.SW\u8a3b\u518a = '\u274c \u7121'; return; }
        out.SW\u8a3b\u518a = '\u6709' + (r.waiting ? ' \u26a0\ufe0f \u6709\u65b0\u7248\u5728\u7b49\u5f85\u63a5\u624b' : '') + (r.installing ? ' \u23f3 \u5b89\u88dd\u4e2d' : '');
      }).catch(function () { out.SW\u8a3b\u518a = '\u8b80\u53d6\u5931\u6557'; }));
    } else out.SW\u63a7\u5236\u4e2d = '\u700f\u89bd\u5668\u4e0d\u652f\u63f4';

    
    jobs.push(fetch('version.json', { cache: 'no-store' }).then(function (r) { return r.json(); })
      .then(function (v) { out.\u7248\u672c = '\u52a0\u639b\u7248 ' + v.app + ' / ' + v.code + ' / ' + v.build; })
      .catch(function () { out.\u7248\u672c = '\u8b80\u4e0d\u5230 version.json'; }));

    
    if (navigator.storage && navigator.storage.estimate) {
      jobs.push(navigator.storage.estimate().then(function (e) {
        var pct = e.quota ? (e.usage / e.quota * 100).toFixed(1) : '?';
        out.\u5132\u5b58\u7528\u91cf = mb(e.usage) + ' / \u914d\u984d ' + mb(e.quota) + '(\u7528\u4e86 ' + pct + '%)';
      }).catch(function () { out.\u5132\u5b58\u7528\u91cf = '\u8b80\u53d6\u5931\u6557'; }));
    }
    if (navigator.storage && navigator.storage.persisted) {
      jobs.push(navigator.storage.persisted().then(function (p) {
        out.\u6301\u4e45\u5316\u5132\u5b58 = p ? '\u662f(\u4e0d\u6703\u88ab\u7cfb\u7d71\u56de\u6536)' : '\u5426(\u7a7a\u9593\u4e0d\u8db3\u6642\u53ef\u80fd\u88ab\u56de\u6536)';
      }).catch(function () {}));
    }

    jobs.push(bucketStats().then(function (bs) {
      if (!bs) { out.\u5feb\u53d6\u6876 = '\u700f\u89bd\u5668\u4e0d\u652f\u63f4 Cache'; return; }
      if (!bs.length) { out.\u5feb\u53d6\u6876 = '\u274c \u4e00\u500b\u90fd\u6c92\u6709(\u5b8c\u5168\u6c92\u5feb\u53d6)'; return; }
      out.\u5feb\u53d6\u6876 = '\n          ' + bs.map(function (b) {
        if (b.err) return b.name + ': \u26a0\ufe0f \u6578\u4e0d\u51fa\u4f86 \u2014\u2014 ' + b.err +
          (/too large/i.test(b.err) ? '\n            \u2191 \u9019\u6876\u5927\u5230\u700f\u89bd\u5668\u5217\u8209\u4e0d\u52d5\u3002sw.js \u7684\u9010\u602a\u5c0d\u5e33\u7528\u7684\u662f\u540c\u4e00\u500b\u547c\u53eb,\u4ee3\u8868\u5b83\u5728\u9019\u53f0\u6a5f\u5668\u4e0a\u6bcf\u6b21\u8f09\u5165\u90fd\u6703\u62cb\u932f\u639b\u6389\u3002' : '');
        var extra = [];
        if (b.anim) extra.push('\u602a\u7269\u5e40 ' + b.anim);
        if (b.img) extra.push('\u5716 ' + b.img);
        return b.name + ': ' + b.total + ' \u7b46' + (extra.length ? '(' + extra.join(' / ') + ')' : '');
      }).join('\n          ');
    }));

    
    
    
    
    
    
    var HASH = null;
    out.\u5c0d\u5e33\u8a18\u9304 = '(\u8a08\u7b97\u4e2d)';
    jobs.push(hashRecords().then(function (h) { HASH = h; }));

    return Promise.all(_jobs).then(function () {
      out.\u5c0d\u5e33\u8a18\u9304 = !HASH ? '\u274c \u8b80\u53d6\u5931\u6557' :
        ('\u602a\u7269 ' + (HASH.anim !== null ? HASH.anim + ' \u96bb'
          : (ANIM_RECON && ANIM_RECON.skipped)
            ? '\u23ed\ufe0f \u5c1a\u672a\u5efa\u7acb(\u9010\u602a\u5c0d\u5e33\u88ab\u8df3\u904e,\u898b\u4e0b\u65b9;\u6c92\u6e05\u4efb\u4f55\u5716\u3001\u4e0d\u6703\u91cd\u6293)'
            : '\u274c \u7121\u8a18\u9304(\u4e0b\u6b21\u8f09\u5165\u6703\u6574\u5305\u91cd\u6293!)') +
         ' / \u5716\u7247 ' + (HASH.img === null ? '\u274c \u7121\u8a18\u9304' : HASH.img + ' \u5f35'));
      put('\u9010\u602a\u5c0d\u5e33', function () {
        if (!ANIM_RECON) return '(\u9019\u6b21\u8f09\u5165\u6c92\u6536\u5230\u56de\u5831)';
        if (ANIM_RECON.skipped) return '\u23ed\ufe0f \u8df3\u904e \u2014\u2014 ' + ANIM_RECON.skipped + '(\u2705 \u4fee\u6b63\u7248 SW \u751f\u6548\u4e2d:\u6c92\u6e05\u4efb\u4f55\u5716)';
        return '\u6e05\u6389 ' + ANIM_RECON.evicted + ' \u5f35';
      });
      put('\u6700\u8fd1\u64cd\u4f5c', clicksText);
      out.\u6700\u8fd1\u932f\u8aa4 = ERRS.length ?
        '\n          ' + ERRS.map(function (e) { return '· [' + e.t + '] ' + e.kind + ': ' + e.msg + (e.src ? '  (' + e.src + ')' : ''); }).join('\n          ') :
        '(\u9019\u6b21\u958b\u555f\u5f8c\u6c92\u6293\u5230;\u66f4\u65e9\u7684\u6216\u88ab try/catch \u541e\u6389\u7684\u6293\u4e0d\u5230)';
      out.UA\u539f\u59cb = navigator.userAgent;
      return out;
    });
  }

  function fmt(o) {
    return Object.keys(o).map(function (k) {
      return k.padEnd ? (k + ':').padEnd(10, '\u3000') + ' ' + o[k] : k + ': ' + o[k];
    }).join('\n');
  }

  function openModal() {
    if (_layer) return;   
    buildModal();
    var body = document.getElementById('m-diag-body');
    body.textContent = '\u8b80\u53d6\u4e2d\u2026';
    var modal = document.getElementById('m-diag-modal');
    modal.classList.add('open');
    if (window.AFK_UI && AFK_UI.openLayer) _layer = AFK_UI.openLayer(hideModal);
    collect().then(function (o) {
      var txt = fmt(o);
      body.textContent = txt;
      var btn = document.getElementById('m-diag-copy');
      btn.onclick = function () {
        var done = function () { btn.textContent = '\u2705 \u5df2\u8907\u88fd'; setTimeout(function () { btn.textContent = '\ud83d\udccb \u8907\u88fd\u5168\u90e8'; }, 1500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback);
        else fallback();
        function fallback() {   
          var r = document.createRange(); r.selectNodeContents(body);
          var s = getSelection(); s.removeAllRanges(); s.addRange(r);
          btn.textContent = '\u8acb\u9577\u6309\u9078\u53d6\u8907\u88fd';
        }
      };
      var sbtn = document.getElementById('m-diag-save');
      sbtn.onclick = function () {
        try {
          var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
          var name = 'afk-diag-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) +
            '-' + p(d.getHours()) + p(d.getMinutes()) + '.txt';   
          var blob = new Blob(['\ufeff' + txt], { type: 'text/plain;charset=utf-8' });   
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url; a.download = name; a.style.display = 'none';
          document.body.appendChild(a); a.click();
          setTimeout(function () { try { URL.revokeObjectURL(url); a.remove(); } catch (e) {} }, 2000);
          sbtn.textContent = '\u2705 \u5df2\u4e0b\u8f09';
          setTimeout(function () { sbtn.textContent = '\ud83d\udcbe \u4e0b\u8f09\u6a94\u6848'; }, 1500);
        } catch (e) {
          sbtn.textContent = '\u4e0b\u8f09\u5931\u6557,\u8acb\u7528\u8907\u88fd';
        }
      };
    }).catch(function (e) { body.textContent = '\u8a3a\u65b7\u5931\u6557:' + e.message; });
  }

  var _layer = null;
  function hideModal() { var m = document.getElementById('m-diag-modal'); if (m) m.classList.remove('open'); _layer = null; }
  function closeModal() { if (_layer && window.AFK_UI) AFK_UI.closeLayer(_layer); else hideModal(); }

  function buildModal() {
    if (document.getElementById('m-diag-modal')) return;
    var m = document.createElement('div');
    m.id = 'm-diag-modal';
    m.innerHTML =
      '<div id="m-diag-card">' +
        '<div id="m-diag-head">' +
          '<span id="m-diag-title">\ud83e\ude7a \u5feb\u53d6\u8a3a\u65b7 <span id="m-diag-ver">' + DIAG_VER + '</span></span>' +
          '<button id="m-diag-close" title="\u95dc\u9589">\u2715</button>' +
        '</div>' +
        '<pre id="m-diag-body"></pre>' +
        '<div id="m-diag-foot">' +
          '<button id="m-diag-copy">\ud83d\udccb \u8907\u88fd\u5168\u90e8</button>' +
          '<button id="m-diag-save">\ud83d\udcbe \u4e0b\u8f09\u6a94\u6848</button>' +
          '<span id="m-diag-note">\u56de\u5831\u554f\u984c\u6642,\u628a\u9019\u4efd\u8cbc\u7d66\u7dad\u8b77\u8005</span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);
    document.getElementById('m-diag-close').addEventListener('click', closeModal);
    m.addEventListener('click', function (e) { if (e.target === m) closeModal(); });
  }

  function injectCSS() {
    if (document.getElementById('m-diag-style')) return;
    var s = document.createElement('style');
    s.id = 'm-diag-style';
    s.textContent =
      '#m-diag-modal{position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:100000;display:none;align-items:center;justify-content:center;padding:12px}' +
      '#m-diag-modal.open{display:flex}' +
      '#m-diag-card{background:#111827;border:1px solid #374151;border-radius:12px;max-width:640px;width:100%;max-height:86vh;display:flex;flex-direction:column;box-shadow:0 12px 40px rgba(0,0,0,.6)}' +
      '#m-diag-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid #374151}' +
      '#m-diag-title{color:#fbbf24;font-weight:700}' +
      '#m-diag-ver{color:#6b7280;font-weight:400;font-size:11px;font-family:monospace}' +
      '#m-diag-close{color:#9ca3af;background:none;border:0;font-size:18px;cursor:pointer;padding:2px 6px}' +
      '#m-diag-body{margin:0;padding:12px 14px;overflow:auto;color:#e5e7eb;font-size:12px;line-height:1.65;white-space:pre-wrap;word-break:break-all;flex:1}' +
      '#m-diag-foot{display:flex;align-items:center;gap:10px;padding:10px 14px;border-top:1px solid #374151}' +
      '#m-diag-copy,#m-diag-save{background:#1d4ed8;color:#fff;border:0;border-radius:6px;padding:6px 12px;font-size:13px;cursor:pointer;flex:none}' +
      '#m-diag-save{background:#047857}' +
      '#m-diag-note{color:#6b7280;font-size:11px}' +
      '@media(max-width:420px){#m-diag-foot{flex-wrap:wrap}#m-diag-note{width:100%;order:3}}';
    document.head.appendChild(s);
  }

  function init() {
    if (!document.getElementById('main-menu')) { console.warn('[AFK-diag] \u627e\u4e0d\u5230 #main-menu,\u8a3a\u65b7\u505c\u7528\u3002'); return; }
    injectCSS();
    window.AFK_SETTINGS = window.AFK_SETTINGS || { _items: [], add: function (it) { this._items.push(it); } };
    AFK_SETTINGS.add({ label: '\ud83e\ude7a \u5feb\u53d6\u8a3a\u65b7', onClick: openModal });
    console.log('[AFK-diag] hooks OK');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
