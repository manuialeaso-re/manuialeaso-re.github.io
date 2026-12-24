 
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items) return;
  var ID = 'relic_cj_charm', MAP = 'growth_mushroom', RATE = 0.0001;
  if (!DB.items[ID]) DB.items[ID] = {
    n: 'CJ\u7684\u5e78\u904b\u7b26', type: 'acc', slot: 'ear', relic: true, noEnhance: true, ac: 0,
    relicDropX2: true, relicNoStack: true, req: 'all', p: 10000, gachaWeight: 0,
    img: 'assets/icons/gpt/cj_charm.webp',
    d: '\u3010\u907a\u7269\u3011\u8611\u83c7\u79d8\u5883\u6df1\u8655\u64bf\u5230\u7684\u5e78\u904b\u7b26\uff0c\u80cc\u9762\u6b6a\u6b6a\u626d\u626d\u523b\u8457\u300cCJ\u300d\u3002\u907a\u7269\u6389\u843d\u5224\u5b9a ×4\u3002\u6548\u679c\u53ea\u7b97\u4e00\u500b\uff1a\u6234\u5169\u500b\u4e0d\u6703\u52a0\u500d\uff0c\u4e5f\u4e0d\u8ddf\u5e78\u904b\u66b4\u8d70\u5154\u8173\u758a\u52a0\uff08\u53d6\u6bd4\u8f03\u9ad8\u7684\uff09\u3002'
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
    W.relicPurposeLabels = function (d) { var r = oRL.apply(this, arguments); try { if (d && d.relicNoStack && Array.isArray(r)) r = r.map(function (x) { return /^\u907a\u7269\u5c0b\u5bf6/.test(x) ? '\u907a\u7269\u5c0b\u5bf6\uff08\u907a\u7269\u6389\u843d\u5224\u5b9a\u6b21\u6578×4\uff1b\u6234\u5169\u500b\u4e0d\u6703\u52a0\u500d\uff0c\u4e0d\u8ddf\u5e78\u904b\u66b4\u8d70\u5154\u8173\u758a\u52a0\uff09' : x; }); } catch (e) {} return r; };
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
    if (typeof oL === 'function' && !oL.__afkCj) { var g = function (h) { if (inKill > 0 && onMap() && /\u7559\u4e0b\u4e86|\u6389\u4e86/.test(String(h)) && String(h).indexOf(DB.items[ID].n) < 0) return; return oL.apply(this, arguments); }; g.__afkCj = true; W.logSys = g; try { (0, eval)('logSys = window.logSys'); } catch (e) {} }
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
        if (!h || h.checkpoint || h.map !== '\u6642\u5149\u5c4b' || h.source === 'background') return;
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
      try { logSys('<span class="text-cyan-300 font-bold">\u88dc\u767c\u6b21\u5143\u7375\u6bba\u8b49\u660e ' + n.toLocaleString() + ' \u5f35\u3002</span><span class="text-slate-300">11-30 \u5230 12-02 \u4e2d\u5348\u6642\u5149\u5c4b\u6c92\u6709\u6b63\u5e38\u6389\u843d\uff0c\u4f9d\u4f60\u9019\u6bb5\u671f\u9593\u7684\u639b\u6a5f\u6642\u6578\uff08' + (h.on + h.off) + ' \u5c0f\u6642\uff09\u8207\u76ee\u524d\u7684\u64ca\u6bba\u901f\u5ea6\u88dc\u4e0a\u3002</span>'); } catch (e) {}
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
