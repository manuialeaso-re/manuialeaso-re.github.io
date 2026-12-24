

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
    if (LAST_RUN && LAST_RUN.lastClick && LAST_RUN.hb - LAST_RUN.lastClick < 15000) lines.push('⚠️ 上一次執行：最後一次點擊 ' + hhmmss(LAST_RUN.lastClick) + '，心跳停在 ' + hhmmss(LAST_RUN.hb) + '（點完 ' + Math.round((LAST_RUN.hb - LAST_RUN.lastClick) / 1000) + ' 秒內就沒有心跳了——可能是卡住或被關掉）');
    else if (LAST_RUN) lines.push('上一次執行的心跳停在 ' + hhmmss(LAST_RUN.hb));
    CLICKS.slice(-15).forEach(function (c) { lines.push('· [' + hhmmss(c.at) + '] ' + c.t + (c.m ? '  @' + c.m : '')); });
    return lines.length ? '\n          ' + lines.join('\n          ') : '(沒有)';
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
    if (!ENDS.length) return '(沒有)';
    var mapName = function (k) { try { var o = document.querySelector('#map-select option[value="' + k + '"]'); return o ? o.textContent.trim() : k; } catch (e) { return k; } };
    return '\n          ' + ENDS.slice().reverse().map(function (s) {
      var up = Math.max(0, Math.round((s.at - s.start) / 60000));
      return '· ' + new Date(s.at).toLocaleString('zh-TW', { hour12: false }) + '：' + (s.inGame ? '在「' + mapName(s.map || '') + '」' : '不在遊戲中') + '，已開 ' + up + ' 分鐘'
        + '，' + (s.hidden ? '當時在背景' : '當時畫面開著') + (s.busy ? '，正在離線結算' : '') + '，隊伍 ' + (s.allies || 0) + ' 人，元件 ' + (s.dom || 0) + '、圖片 ' + (s.img || 0)
        + (s.heap ? '，記憶體 ' + s.heap + ' MB' : '') + (s.fps ? '，幀率上限 ' + s.fps : '') + (s.mode ? '，' + s.mode : '') + (s.errs ? '，錯誤 ' + s.errs + ' 筆' : '');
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
      var kind = el.tagName === 'IMG' ? '圖載入失敗' : el.tagName.toLowerCase() + ' 載入失敗';
      return pushErr(kind, url || '(沒有網址)', '');
    }
    pushErr('錯誤', e.message || '(沒有訊息)', e.filename);
  }, true);

  
  
  
  var ANIM_RECON = null;
  if (navigator.serviceWorker) {
    navigator.serviceWorker.addEventListener('message', function (e) {
      var d = e.data || {};
      if (d.type === 'reconcile-anim-done') ANIM_RECON = d;
    });
  }
  window.addEventListener('unhandledrejection', function (e) { pushErr('未處理的拒絕', e.reason && (e.reason.message || e.reason), ''); });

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
    }).catch(function (e) { return [{ name: '(列舉快取桶失敗)', err: String(e.message || e) }]; });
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
    if (!arr.length) return '(還沒有紀錄：重新整理一次再看)';
    var sec = function (ms) { return ms == null ? '?' : (ms / 1000).toFixed(1) + ' 秒'; };
    var NM = { js: '程式', css: '樣式', img: '圖片', audio: '音效音樂', other: '其他' };
    return '\n          ' + arr.map(function (r, i) {
      var m = r.mark || {}, ag = r.agg || {};
      var parts = Object.keys(NM).filter(function (k) { return ag[k] && ag[k][0]; }).map(function (k) { var a = ag[k]; return NM[k] + ' ' + a[0] + ' 個（' + kb(a[1]) + '，快取 ' + a[2] + '，最後完成 ' + sec(a[3]) + '）'; });
      return '第 ' + (i + 1) + ' 次（' + hhmmss(r.at) + '）：主選單 ' + sec(m.menu) + '｜頁面骨架 ' + sec(m.dom) + '｜全部載完 ' + sec(m.load) + '｜首頁回應 ' + sec(r.nav && r.nav.ttfb) + '｜程式最後一個下載完 ' + sec(r.lastJs) + '｜卡住 ' + ((r.long || {}).n || 0) + ' 次共 ' + sec((r.long || {}).ms) + '｜離線快取 ' + (r.sw ? '有' : '沒有') + (r.mem ? '｜記憶體 ' + r.mem + 'GB' : '') + (r.cpu ? '｜核心 ' + r.cpu : '')
        + '\n            ' + parts.join('；')
        + '\n            最慢：' + (r.slow || []).map(function (x) { return x[1] + ' ' + sec(x[0]); }).join('、');
    }).join('\n          ');
  }
  function uaSummary() {
    var ua = navigator.userAgent, m;
    var browser = (m = ua.match(/(Edg|OPR|SamsungBrowser|Firefox|Chrome)\/([\d.]+)/)) ?
      ({ Edg: 'Edge', OPR: 'Opera', SamsungBrowser: 'Samsung 瀏覽器' }[m[1]] || m[1]) + ' ' + m[2].split('.')[0] :
      (/Safari/.test(ua) ? 'Safari' : '未知瀏覽器');
    var os = (m = ua.match(/Android ([\d.]+)/)) ? 'Android ' + m[1] :
      (m = ua.match(/(?:iPhone )?OS ([\d_]+)/)) ? 'iOS ' + m[1].replace(/_/g, '.') :
      /Windows NT 10/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'macOS' : '未知系統';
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
        out.push('第' + s + '格: ' + (sum.name || '(未命名)') + ' / ' + sum.cls + ' Lv' + sum.lv +
          ' / 背包 ' + inv + ' 件 / 傭兵 ' + allies + (chase ? ' / 被追殺 ' + chase + ' 人' : '') +
          (sum.classic ? ' / 經典' : '') + (sum.traditional ? ' / 傳統' : ''));
      } catch (e) { out.push('第' + s + '格: ⚠️ 讀取失敗(' + String(e.message).slice(0, 40) + ')'); }
    }
    return out.length ? '\n          ' + out.join('\n          ') : '(沒有任何存檔)';
  }

  
  
  var WH_BUCKETS = [['', '一般'], ['_classic', '經典'], ['_tradonly', '傳統'], ['_trad', '經典+傳統']];
  function warehouseSummary() {
    var out = [];
    WH_BUCKETS.forEach(function (b) {
      try {
        var raw = _lzGet('lineage_idle_warehouse' + b[0]);
        if (!raw) return;
        out.push(b[1] + ': ' + (JSON.parse(raw).items || []).length + ' 件');
      } catch (e) { out.push(b[1] + ': 讀取失敗'); }
    });
    return out.length ? out.join(' / ') : '(無)';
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
      out.push('第' + s + '格: ' + name + '(' + (mins >= 60 ? Math.floor(mins / 60) + ' 小時前' : mins + ' 分鐘前') + ')');
    }
    return out.length ? out.join('\n          ') : '(無)';
  }

  
  
  
  
  
  function fmtDur(ms) {
    var m = Math.floor(ms / 60000);
    if (m < 1) return Math.max(0, Math.round(ms / 1000)) + ' 秒';
    if (m < 60) return m + ' 分';
    return Math.floor(m / 60) + ' 時' + (m % 60 ? ' ' + (m % 60) + ' 分' : '');
  }
  
  function offStatsNote(s) {
    var p = savePlayer(s), c = p && p._offStats;
    if (!c || !c.savedAt) return '統計快取 無';
    return '統計快取 有(' + fmtDur(Math.max(0, Date.now() - c.savedAt)) + '前 · BOSS ' + Object.keys(c.boss || {}).length + ' 種)';
  }
  function clock(ms) {
    var d = new Date(ms);
    if (isNaN(d.getTime())) return '?';
    return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
  }
  
  function settleRec(r) {
    var L = [];
    var head = clock(r.loginTs) + ' ' + (r.map || '?') + ' 掛' + fmtDur(r.realMs || 0);
    if (r.settleMs != null) head += ' → 結算 ' + (r.settleMs / 1000).toFixed(1) + ' 秒';
    if (r.died) head += ' ⚠️陣亡';
    if (r.capped) head += ' ·' + (r.capH || 24) + 'h上限';   
    if (r.settleSeq) head += ' [本次開啟第 ' + r.settleSeq + ' 次結算]';
    L.push(head);

    var why = '';
    try { if (r.fastWhy && window.__afk && __afk.fastWhyText) why = __afk.fastWhyText(r.fastWhy); } catch (e) {}
    var a = [];
    if (why) a.push(why);
    
    
    var killN = 0;
    try { (r.kills || []).forEach(function (k) { killN += (k && k.cnt) || 0; }); } catch (e) {}
    if (r.fastEvents) {
      a.push('事件 ' + r.fastEvents + ' 個·平均 ' + (r.settleMs / r.fastEvents).toFixed(2) + ' ms'
        + (r.batchE != null ? '(每事件殺 ' + r.batchE + ' 隻)' : ''));
    }
    if (killN) a.push('共殺 ' + killN + ' 隻·' + Math.round(r.settleMs * 1000 / killN) + ' µs/隻');
    if (r.simTicks != null) a.push('真模擬 ' + fmtDur(r.simTicks * 100));
    if (r.ckptN) a.push('存檔 ' + r.ckptN + ' 次 ' + (r.ckptMs / 1000).toFixed(1) + ' 秒(' + Math.round(r.ckptMs / Math.max(1, r.settleMs) * 100) + '%)');
    if (a.length) L.push('· ' + a.join(' · '));

    
    
    var b = [];
    if (r.hiddenMs != null) b.push('背景 ' + (r.hiddenMs / 1000).toFixed(1) + ' 秒');
    if (r.paceMs != null) b.push('等畫面 ' + (r.paceMs / 1000).toFixed(1) + ' 秒');
    if (r.sliceN) {
      var slow = 0, h = r.sliceHist || [];
      for (var i = 3; i < h.length; i++) slow += h[i] || 0;   
      b.push('切片 ' + r.sliceN + ' 個·最久 ' + r.sliceMax + ' ms' + (slow ? '·≥256ms 有 ' + slow + ' 個' : ''));
    }
    if (r.invMax) b.push('背包峰值 ' + r.invMax);
    if (r.allies >= 0) b.push('傭兵 ' + r.allies);
    if (r.petsOut >= 0) b.push('出戰寵物 ' + r.petsOut);
    if (r.pvpOn != null) b.push('野外PVP ' + (r.pvpOn ? '開' : '關'));
    if (r.trollN > 0) b.push('被追殺 ' + r.trollN + ' 人');
    if (b.length) L.push('· ' + b.join(' · '));

    
    
    
    var p = r.perf;
    if (p) {
      var pct = function (ms) { return Math.round(ms / Math.max(1, r.settleMs) * 100) + '%'; };
      var c = [];
      if (p.kill != null) c.push('擊殺 ' + (p.kill / 1000).toFixed(1) + 's(' + pct(p.kill) + ')');
      if (p.spawn != null) c.push('出怪 ' + (p.spawn / 1000).toFixed(1) + 's(' + pct(p.spawn) + ')');
      if (p.clan) c.push('血盟讀取 ' + (p.clan / 1000).toFixed(1) + 's(' + pct(p.clan) + ')');
      if (p.save) c.push('存檔 ' + (p.save / 1000).toFixed(1) + 's(' + pct(p.save) + ')');
      if (p.lsGet) c.push('localStorage 讀 ' + p.lsGet + ' 次/' + p.lsGetMB + ' MB·寫 ' + p.lsSet + ' 次');
      if (c.length) L.push('· 分段 ' + c.join(' · '));
    }
    return L;
  }
  
  
  
  
  
  
  function clanWarState() {
    if (typeof _clanReadState !== 'function' || typeof clanModeKey !== 'function') return '(這版核心沒有血盟系統)';
    var st = null;
    try { st = _clanReadState(); } catch (e) {}
    if (!st) return '⚠️ 血盟資料讀取失敗';
    var out = [];
    try {
      var mine = (typeof clanGetModeInfo === 'function') ? clanGetModeInfo(player) : null;
      out.push('目前角色的血盟: ' + (mine && mine.name ? mine.name : '(未加入或未載入角色)'));
    } catch (e) { out.push('目前角色的血盟: (讀取失敗)'); }
    ['normal', 'classic'].forEach(function (mode) {
      var w = st.npcWorlds && st.npcWorlds[mode];
      if (!w || !Array.isArray(w.clans)) return;
      var war = w.clans.filter(function (c) { return c && c.war; });
      var hot = war.filter(function (c) { return c.hatred > 80; });
      var hostile = w.clans.filter(function (c) { return c && c.hostile; });
      out.push((mode === 'normal' ? '一般' : '經典') + '世界: NPC 血盟 ' + w.clans.length
        + ' 個 / 宣戰中 ' + war.length + ' / 其中仇恨>80(會開團戰) ' + hot.length + ' / 敵對 ' + hostile.length
        + (hot.length ? '  ⚠️ 離線會被開團戰(除非關掉「掛機期間遭遇玩家對戰」)' : ''));
      if (war.length) out.push('  宣戰中: ' + war.map(function (c) { return (c.name || '?') + '(仇恨' + Math.round(c.hatred || 0) + ')'; }).join('、'));
    });
    return out.length ? '\n          ' + out.join('\n          ') : '(無資料)';
  }
  function offlineSettle() {
    var out = [];
    for (var s = 1; s <= slotMax(); s++) {
      var arr = null;
      try { arr = JSON.parse(localStorage.getItem('afk_hist_' + s) || 'null'); } catch (e) {}
      if (!Array.isArray(arr) || !arr.length) continue;
      var sum = null;
      try { sum = (typeof slotSummary === 'function') ? slotSummary(s) : null; } catch (e) {}
      out.push('第' + s + '格' + (sum ? ' ' + sum.cls + ' Lv' + sum.lv : '') + '（' + arr.length + ' 筆）/ ' + offStatsNote(s));
      arr.forEach(function (r) {
        if (!r) return;
        settleRec(r).forEach(function (ln, i) { out.push((i === 0 ? '  ' : '    ') + ln); });
      });
    }
    return out.length ? '\n          ' + out.join('\n          ') : '(還沒有任何離線結算紀錄)';
  }

  
  
  
  
  var GUARD_KEY = (typeof ROLE_DELETED_GUARD_KEY !== 'undefined') ? ROLE_DELETED_GUARD_KEY : 'fb5_deleted_role_guards_v1';
  function saveHealth() {
    if (typeof player === 'undefined' || !player || !player.cls) return '(未載入角色,無法判斷)';
    if (typeof _roleFingerprint !== 'function' || typeof _roleSaveAllowed !== 'function') return '(這版核心沒有存檔世代機制)';
    var fp = _roleFingerprint(player);
    var stored = (typeof _roleReadSavePlayer === 'function') ? _roleReadSavePlayer(currentSlot) : null;
    var storedFp = stored ? _roleFingerprint(stored) : null;
    var guards = {};
    try { guards = _roleReadObject(GUARD_KEY) || {}; } catch (e) {}
    var allowed = _roleSaveAllowed();
    if (allowed) return '✅ 正常(第' + currentSlot + '格)';
    var why = guards[fp]
      ? '此角色在「已刪除名單」內(曾被刪除;名單保留 30 天)'
      : (storedFp && storedFp !== fp)
        ? '本分頁的角色世代跟存檔裡的對不上——通常是「同時開了兩個分頁 / PWA 與瀏覽器各一個」,另一邊動過之後這邊就過期了'
        : '不明(指紋:' + fp + ' / 磁碟:' + (storedFp || '空') + ')';
    return '❌ 已停止寫入,這個分頁的進度不會被保存!' +
      '\n          原因: ' + why +
      '\n          影響: 創血盟會失敗、寵物不給放生、經驗金幣掉落全部不會存下來' +
      '\n          先做: 關掉這個分頁重開一個(若仍相同,把這份診斷回報)';
  }

  
  
  
  function identitySeeds() {
    if (typeof _seedHash !== 'function') return '(這版核心沒有身分碼機制)';
    var rows = [], seen = {}, dup = {};
    for (var s = 1; s <= slotMax(); s++) {
      var p = (typeof _roleReadSavePlayer === 'function') ? _roleReadSavePlayer(s) : null;
      if (!p || !p.cls) continue;
      var derived = 'es' + _seedHash((p.name || '') + '|' + (p.cls || '') + '|lz').toString(36);
      var seed = p.enSeed || derived;
      var isDerived = (seed === derived);
      if (seen[seed]) dup[seed] = true;
      seen[seed] = (seen[seed] || 0) + 1;
      rows.push({ s: s, seed: seed, isDerived: isDerived, name: p.name || '(未命名)', cls: p.cls });
    }
    if (!rows.length) return '(沒有任何存檔)';
    var out = rows.map(function (r) {
      return '第' + r.s + '格: ' + r.seed + (r.isDerived ? ' (舊檔推導)' : ' (隨機)') +
        (dup[r.seed] ? '  ⚠️ 與其他格撞號' : '');
    });
    var dupSeeds = Object.keys(dup);
    if (dupSeeds.length) {
      var allDerived = rows.filter(function (r) { return dup[r.seed]; }).every(function (r) { return r.isDerived; });
      out.push(allDerived
        ? '→ 撞號的都是「舊檔推導」碼 = 很可能是不同角色被誤判成同一個(匯入會被擋)'
        : '→ 撞號的含「隨機」碼 = 很可能真的是同一個角色的複本');
    }
    return '\n          ' + out.join('\n          ');
  }

  
  
  function petOwnership() {
    if (typeof _petRosterRead !== 'function' || typeof _petBucketKey !== 'function') return '(這版核心沒有寵物名冊)';
    var roster = _petRosterRead(_petBucketKey());   
    if (roster === null) return '⚠️ 寵物名冊讀取失敗(簽章不符)';
    if (!roster.length) return '(沒有寵物)';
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
      if (!owners[k]) orphan.push((typeof petDisplayName === 'function' ? petDisplayName(p) : p.form) + ' → ' + k);
    });
    var s1 = '共 ' + roster.length + ' 隻 / 出戰中 ' + out + ' / 鎖定 ' + locked + '(鎖定的不顯示放生鈕,這是正常的)';
    if (!orphan.length) return s1;
    return s1 + '\n          ❌ 下列寵物的主人碼沒有對應到任何角色 → 誰都不能操作/放生:' +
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
        if (r.bottom < 20 || r.right < 20 || r.top > innerHeight - 20 || r.left > innerWidth - 20) bad.push(id + '離屏');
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

    function put(k, fn) { try { out[k] = fn(); } catch (e) { out[k] = '⚠️ 讀取失敗: ' + String(e.message || e).slice(0, 80); } }

    put('診斷版本', function () { return DIAG_VER; });   
    put('時間', function () { return new Date().toLocaleString('zh-TW'); });
    put('上次異常結束（最近 5 次）', endsText);
    put('開啟方式', function () {
      return ((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone)
        ? 'PWA(已安裝的 App)' : '瀏覽器分頁';
    });
    put('網址', function () { return location.origin + location.pathname; });
    put('瀏覽器', uaSummary);
    put('螢幕', function () {
      return innerWidth + '×' + innerHeight + ' / 像素密度 ' + (devicePixelRatio || 1) +
        (document.body.classList.contains('m-mobile') ? ' / 手機版面' : ' / 桌機版面') +
        ' / 上方橫幅 ' + (getComputedStyle(document.documentElement).getPropertyValue('--orig-bar-h').trim() || '0');
    });
    if (navigator.connection) put('網路', function () {
      return (navigator.connection.effectiveType || '?') +
        (navigator.connection.saveData ? ' / ⚠️ 省流量模式(圖可能抓不下來)' : '');
    });
    
    put('目前狀態', function () {
      var n = liveStats();
      var mem = (n.mu != null && n.ml) ? n.mu + '/' + n.ml + ' MB(' + Math.round(n.mu / n.ml * 100) + '%)'
        : '此瀏覽器不提供(iPhone 都是這樣→改看下面的圖片量)';
      return '記憶體 ' + mem + '(只算JS·不含圖片)' +
        '\n          圖片 ' + (n.img != null ? n.img + ' 張·解碼約 ' + n.imgmb + ' MB' : '?') +
        ' / DOM ' + n.dom + ' 節點 / 特效 ' + n.vfx + ' / 怪卡 ' + n.mob + ' / 日誌 ' + n.log +
        '\n          畫面 ' + n.view + ' / 地圖 ' + (n.map || '?') + ' / tick ' + (n.tk != null ? n.tk : '?') +
        (n.run ? ' / 戰鬥中' : '') + ' / 背包 ' + (n.inv != null ? n.inv + ' 件' : '?');
    });
    put('開機耗時', bootTimes);   
    put('存檔健康', saveHealth);   
    put('角色', charSummary);
    put('角色身分碼', identitySeeds);
    put('寵物歸屬', petOwnership);
    put('倉庫', warehouseSummary);
    put('離線錨點', offlineAnchors);
    put('血盟戰況', clanWarState);
    put('離線結算', offlineSettle);

    var ls = localStorageStats();
    if (!ls) out.localStorage = '❌ 讀取失敗(可能被瀏覽器擋掉)';
    else {
      var pct = (ls.total / LS_LIMIT * 100).toFixed(1);
      out.localStorage = kb(ls.total) + ' / 上限約 ' + mb(LS_LIMIT) + '(用了 ' + pct + '%)' +
        (ls.total > LS_LIMIT * 0.9 ? '  ⚠️ 快滿了,存檔可能寫不進去!' : '') +
        '\n          存檔 ' + ls.saves + ' 格。吃最多的:\n          ' +
        ls.top.map(function (t) { return '· ' + t[0] + '  ' + kb(t[1]); }).join('\n          ');
    }

    
    if (navigator.serviceWorker) {
      out.SW控制中 = navigator.serviceWorker.controller ? '是' : '❌ 否(圖不會走快取!)';
      jobs.push(navigator.serviceWorker.getRegistration().then(function (r) {
        if (!r) { out.SW註冊 = '❌ 無'; return; }
        out.SW註冊 = '有' + (r.waiting ? ' ⚠️ 有新版在等待接手' : '') + (r.installing ? ' ⏳ 安裝中' : '');
      }).catch(function () { out.SW註冊 = '讀取失敗'; }));
    } else out.SW控制中 = '瀏覽器不支援';

    
    jobs.push(fetch('version.json', { cache: 'no-store' }).then(function (r) { return r.json(); })
      .then(function (v) { out.版本 = '加掛版 ' + v.app + ' / ' + v.code + ' / ' + v.build; })
      .catch(function () { out.版本 = '讀不到 version.json'; }));

    
    if (navigator.storage && navigator.storage.estimate) {
      jobs.push(navigator.storage.estimate().then(function (e) {
        var pct = e.quota ? (e.usage / e.quota * 100).toFixed(1) : '?';
        out.儲存用量 = mb(e.usage) + ' / 配額 ' + mb(e.quota) + '(用了 ' + pct + '%)';
      }).catch(function () { out.儲存用量 = '讀取失敗'; }));
    }
    if (navigator.storage && navigator.storage.persisted) {
      jobs.push(navigator.storage.persisted().then(function (p) {
        out.持久化儲存 = p ? '是(不會被系統回收)' : '否(空間不足時可能被回收)';
      }).catch(function () {}));
    }

    jobs.push(bucketStats().then(function (bs) {
      if (!bs) { out.快取桶 = '瀏覽器不支援 Cache'; return; }
      if (!bs.length) { out.快取桶 = '❌ 一個都沒有(完全沒快取)'; return; }
      out.快取桶 = '\n          ' + bs.map(function (b) {
        if (b.err) return b.name + ': ⚠️ 數不出來 —— ' + b.err +
          (/too large/i.test(b.err) ? '\n            ↑ 這桶大到瀏覽器列舉不動。sw.js 的逐怪對帳用的是同一個呼叫,代表它在這台機器上每次載入都會拋錯掛掉。' : '');
        var extra = [];
        if (b.anim) extra.push('怪物幀 ' + b.anim);
        if (b.img) extra.push('圖 ' + b.img);
        return b.name + ': ' + b.total + ' 筆' + (extra.length ? '(' + extra.join(' / ') + ')' : '');
      }).join('\n          ');
    }));

    
    
    
    
    
    
    var HASH = null;
    out.對帳記錄 = '(計算中)';
    jobs.push(hashRecords().then(function (h) { HASH = h; }));

    return Promise.all(_jobs).then(function () {
      out.對帳記錄 = !HASH ? '❌ 讀取失敗' :
        ('怪物 ' + (HASH.anim !== null ? HASH.anim + ' 隻'
          : (ANIM_RECON && ANIM_RECON.skipped)
            ? '⏭️ 尚未建立(逐怪對帳被跳過,見下方;沒清任何圖、不會重抓)'
            : '❌ 無記錄(下次載入會整包重抓!)') +
         ' / 圖片 ' + (HASH.img === null ? '❌ 無記錄' : HASH.img + ' 張'));
      put('逐怪對帳', function () {
        if (!ANIM_RECON) return '(這次載入沒收到回報)';
        if (ANIM_RECON.skipped) return '⏭️ 跳過 —— ' + ANIM_RECON.skipped + '(✅ 修正版 SW 生效中:沒清任何圖)';
        return '清掉 ' + ANIM_RECON.evicted + ' 張';
      });
      put('最近操作', clicksText);
      out.最近錯誤 = ERRS.length ?
        '\n          ' + ERRS.map(function (e) { return '· [' + e.t + '] ' + e.kind + ': ' + e.msg + (e.src ? '  (' + e.src + ')' : ''); }).join('\n          ') :
        '(這次開啟後沒抓到;更早的或被 try/catch 吞掉的抓不到)';
      out.UA原始 = navigator.userAgent;
      return out;
    });
  }

  function fmt(o) {
    return Object.keys(o).map(function (k) {
      return k.padEnd ? (k + ':').padEnd(10, '　') + ' ' + o[k] : k + ': ' + o[k];
    }).join('\n');
  }

  function openModal() {
    if (_layer) return;   
    buildModal();
    var body = document.getElementById('m-diag-body');
    body.textContent = '讀取中…';
    var modal = document.getElementById('m-diag-modal');
    modal.classList.add('open');
    if (window.AFK_UI && AFK_UI.openLayer) _layer = AFK_UI.openLayer(hideModal);
    collect().then(function (o) {
      var txt = fmt(o);
      body.textContent = txt;
      var btn = document.getElementById('m-diag-copy');
      btn.onclick = function () {
        var done = function () { btn.textContent = '✅ 已複製'; setTimeout(function () { btn.textContent = '📋 複製全部'; }, 1500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback);
        else fallback();
        function fallback() {   
          var r = document.createRange(); r.selectNodeContents(body);
          var s = getSelection(); s.removeAllRanges(); s.addRange(r);
          btn.textContent = '請長按選取複製';
        }
      };
      var sbtn = document.getElementById('m-diag-save');
      sbtn.onclick = function () {
        try {
          var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
          var name = 'afk-diag-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) +
            '-' + p(d.getHours()) + p(d.getMinutes()) + '.txt';   
          var blob = new Blob(['﻿' + txt], { type: 'text/plain;charset=utf-8' });   
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url; a.download = name; a.style.display = 'none';
          document.body.appendChild(a); a.click();
          setTimeout(function () { try { URL.revokeObjectURL(url); a.remove(); } catch (e) {} }, 2000);
          sbtn.textContent = '✅ 已下載';
          setTimeout(function () { sbtn.textContent = '💾 下載檔案'; }, 1500);
        } catch (e) {
          sbtn.textContent = '下載失敗,請用複製';
        }
      };
    }).catch(function (e) { body.textContent = '診斷失敗:' + e.message; });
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
          '<span id="m-diag-title">🩺 快取診斷 <span id="m-diag-ver">' + DIAG_VER + '</span></span>' +
          '<button id="m-diag-close" title="關閉">✕</button>' +
        '</div>' +
        '<pre id="m-diag-body"></pre>' +
        '<div id="m-diag-foot">' +
          '<button id="m-diag-copy">📋 複製全部</button>' +
          '<button id="m-diag-save">💾 下載檔案</button>' +
          '<span id="m-diag-note">回報問題時,把這份貼給維護者</span>' +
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
    if (!document.getElementById('main-menu')) { console.warn('[AFK-diag] 找不到 #main-menu,診斷停用。'); return; }
    injectCSS();
    window.AFK_SETTINGS = window.AFK_SETTINGS || { _items: [], add: function (it) { this._items.push(it); } };
    AFK_SETTINGS.add({ label: '🩺 快取診斷', onClick: openModal });
    console.log('[AFK-diag] hooks OK');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
