 
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items) return;
  var ID = 'relic_cj_charm', MAP = 'growth_mushroom', RATE = 0.0001;
  if (!DB.items[ID]) DB.items[ID] = {
    n: 'CJ的幸運符', type: 'acc', slot: 'ear', relic: true, noEnhance: true, ac: 0,
    relicDropX2: true, relicNoStack: true, req: 'all', p: 10000, gachaWeight: 0,
    img: 'assets/icons/gpt/cj_charm.webp',
    d: '【遺物】蘑菇秘境深處撿到的幸運符，背面歪歪扭扭刻著「CJ」。遺物掉落判定 ×4。效果只算一個：戴兩個不會加倍，也不跟幸運暴走兔腳疊加（取比較高的）。'
  };
  
  var wrap = function () {
    var oF = W.__afkDropListFilter; if (oF && oF.__afkCj) return;
    var f = function (mob, list) {
      var r = typeof oF === 'function' ? (oF.apply(this, arguments) || list) : list;
      try { if (typeof mapState !== 'undefined' && mapState && mapState.current === MAP) return [[ID, RATE]]; } catch (e) {}
      return r;
    };
    f.__afkCj = true; if (oF && oF.__afkDimOnly) f.__afkDimOnly = true; W.__afkDropListFilter = f;
  };
  wrap(); W.addEventListener('load', function () { setTimeout(function () { var o = W.__afkDropListFilter; if (o && !o.__afkCj) wrap(); }, 50); });
  
  if (typeof W.relicPurposeLabels === 'function') {
    var oRL = W.relicPurposeLabels;
    W.relicPurposeLabels = function (d) { var r = oRL.apply(this, arguments); try { if (d && d.relicNoStack && Array.isArray(r)) r = r.map(function (x) { return /^遺物尋寶/.test(x) ? '遺物尋寶（遺物掉落判定次數×4；戴兩個不會加倍，不跟幸運暴走兔腳疊加）' : x; }); } catch (e) {} return r; };
    try { (0, eval)('relicPurposeLabels = window.relicPurposeLabels'); } catch (e) {}
  }
  
  var inKill = 0, onMap = function () { try { return typeof mapState !== 'undefined' && mapState && mapState.current === MAP; } catch (e) { return false; } };
  var wrapKill = function () {
    var o = W.killMob; if (typeof o !== 'function' || o.__afkCj) return;
    var f = function () { if (!onMap()) return o.apply(this, arguments); inKill++; try { return o.apply(this, arguments); } finally { inKill--; } };
    f.__afkCj = true; W.killMob = f; try { (0, eval)('killMob = window.killMob'); } catch (e) {}
  };
  var wrapGain = function () {
    var o = W.gainItem; if (typeof o !== 'function' || o.__afkCj) return;
    var f = function (id) { if (inKill > 0 && id !== ID && onMap()) return null; return o.apply(this, arguments); };
    f.__afkCj = true; W.gainItem = f; try { (0, eval)('gainItem = window.gainItem'); } catch (e) {}
    var oL = W.logSys;
    if (typeof oL === 'function' && !oL.__afkCj) { var g = function (h) { if (inKill > 0 && onMap() && /留下了|掉了/.test(String(h)) && String(h).indexOf(DB.items[ID].n) < 0) return; return oL.apply(this, arguments); }; g.__afkCj = true; W.logSys = g; try { (0, eval)('logSys = window.logSys'); } catch (e) {} }
  };
  W.addEventListener('load', function () { setTimeout(function () { wrapKill(); wrapGain(); }, 80); });
  
  W.__afkCjMap = onMap;
  
  if (typeof W.allRelicIds === 'function') {
    var oAll = W.allRelicIds;
    W.allRelicIds = function () { return (oAll.apply(this, arguments) || []).filter(function (id) { var d = DB.items[id]; return !(d && d.relicNoStack); }); };
  }
})();

}catch(e){try{console.error("[pack] afk-cjcharm.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || typeof W.killMob !== 'function') return;
  var PROOF = 'dimensional_hunt_proof';
  var W0 = Date.UTC(2026, 10, 29, 18, 53), W1 = Date.UTC(2026, 11, 2, 5, 13);   
  var RATIO = 0.4, CAP = 12000, MEASURE_MS = 10 * 60 * 1000, RATE = 0.01;
  var KEY = 'afk_proofcomp_';
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var here = function () { try { return mapState.current === 'time_room' && document.documentElement.dataset.playMode === 'dimension'; } catch (e) { return false; } };
  var offline = function () { try { return (typeof W.__afkOfflineNow === 'function' && W.__afkOfflineNow()) || (typeof state !== 'undefined' && state && state.ff); } catch (e) { return false; } };
  var read = function () { try { return JSON.parse(localStorage.getItem(KEY + currentSlot) || 'null'); } catch (e) { return null; } };
  var write = function (o) { try { localStorage.setItem(KEY + currentSlot, JSON.stringify(o)); } catch (e) {} };

  
  function hoursOf(p) {
    var on = 0, off = 0;
    try { Object.keys((p.afkCurLog && p.afkCurLog.h) || {}).forEach(function (k) { var t = Number(k) * 3600000; if (t >= W0 - 3600000 && t <= W1) on++; }); } catch (e) {}
    try {
      JSON.parse(localStorage.getItem('afk_hist_' + currentSlot) || '[]').forEach(function (h) {
        if (!h || h.checkpoint || h.map !== '時光屋' || h.source === 'background') return;
        var a = Math.max(W0, Number(h.closeTs) || 0), b = Math.min(W1, Number(h.loginTs) || 0);
        if (b > a) off += Math.min(b - a, Number(h.settledMs) || 0) / 3600000;
      });
    } catch (e) {}
    return { on: on, off: Math.round(off * 10) / 10 };
  }
  W.__afkProofComp = {
    
    estimate: function (killsPerHour) { var p = P(); if (!p) return null; var h = hoursOf(p), n = Math.floor((h.on + h.off) * killsPerHour * RATE * RATIO); return { online: h.on, offline: h.off, killsPerHour: killsPerHour, ratio: RATIO, cap: CAP, grant: Math.min(CAP, n) }; },
    state: function () { return read(); }
  };

  var oKill = W.killMob;
  W.killMob = function (idx) {
    var m = null; try { m = mapState.mobs[idx]; } catch (e) {}
    var live = !!(m && !m._dead);
    var r = oKill.apply(this, arguments);
    try { if (live && m._dead) count(); } catch (e) {}
    return r;
  };
  try { (0, eval)('killMob = window.killMob'); } catch (e) {}

  var lastAt = 0, mem = null, memSlot = null;
  function count() {
    var p = P(); if (!p || p.classicMode || p.afkProofComp || !here()) return;
    var h = hoursOf(p); if (h.on + h.off <= 0) { p.afkProofComp = { n: 0, at: Date.now() }; return; }
    if (!mem || memSlot !== currentSlot) { mem = read() || { k: 0, ms: 0 }; memSlot = currentSlot; lastAt = 0; }   
    var s = mem, now = (typeof state !== 'undefined' && state && Number(state.ticks) || 0) * 100;   
    if (lastAt && now > lastAt && now - lastAt < 5000) s.ms += now - lastAt;   
    lastAt = now; s.k++;
    if (s.ms < MEASURE_MS || offline()) { if (s.k % 50 === 0) write(s); return; }   
    var perHour = s.k / (s.ms / 3600000);
    var n = Math.min(CAP, Math.floor((h.on + h.off) * perHour * RATE * RATIO));
    p.afkProofComp = { n: n, at: Date.now(), on: h.on, off: h.off, kph: Math.round(perHour) };
    mem = null;
    try { localStorage.removeItem(KEY + currentSlot); } catch (e) {}
    if (n > 0) {
      try { gainItem(PROOF, n, true, true); } catch (e) {}
      try { logSys('<span class="text-cyan-300 font-bold">補發次元獵殺證明 ' + n.toLocaleString() + ' 張。</span><span class="text-slate-300">11-30 到 12-02 中午時光屋沒有正常掉落，依你這段期間的掛機時數（' + (h.on + h.off) + ' 小時）與目前的擊殺速度補上。</span>'); } catch (e) {}
    }
    try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
  }
})();

}catch(e){try{console.error("[pack] afk-proofcomp.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function (W) {
  'use strict';
  var strip = function (it) { if (it && typeof it === 'object' && it._tq) delete it._tq; };
  var clean = function () {
    try {
      var p = (typeof player !== 'undefined' && player) ? player : null; if (!p) return;
      var had = !!p.afkTp; if (p.afkTp) delete p.afkTp;
      var eq = p.eq || {}; Object.keys(eq).forEach(function (k) { strip(eq[k]); });
      (p.inv || []).forEach(strip);
      if (had) { try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {} try { if (W.__afkMioRefresh) W.__afkMioRefresh(); } catch (e) {} }
    } catch (e) {}
  };
  var wrapLoad = function () {
    var o = W.loadGame; if (typeof o !== 'function' || o.__afkTpClean) return;
    var f = function () { var r = o.apply(this, arguments); clean(); return r; };
    f.__afkTpClean = true; W.loadGame = f;
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  };
  W.addEventListener('load', function () { wrapLoad(); clean(); setTimeout(function () { wrapLoad(); clean(); }, 3000); });
  wrapLoad();
})(window);

}catch(e){try{console.error("[pack] afk-tamper.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
