 
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'shroomboost', name: '\u8611\u83c7\u79d8\u5883\u52a0\u5f37', group: '\u904a\u6232\u5167\u5bb9', desc: '\u8611\u83c7\u79d8\u5883\uff1a\u9f8d\u947d\u3001\u8840\u9f8d\u947d\u3001\u7570\u754c\u9f8d\u947d\u3001\u6b21\u5143\u907a\u7269\u3001\u6607\u83ef\u652f\u914d\u907a\u7269\u63db\u7576\u5929\u7684\u7d93\u9a57\u500d\u7387\uff0c\u53ef\u4ee5\u758a\u52a0' });
  if (T && !T.enabled('shroomboost')) return;
  var MOB = 'growth_mushroom_1000', COST = 50000;
  var KINDS = {
    dia: { n: '\u52a0\u5f37', cur: '\u9f8d\u947d', mult: 5 },
    blood: { n: '\u53f2\u8a69\u52a0\u5f37', cur: '\u8840\u9f8d\u947d', mult: 2 },
    myth: { n: '\u795e\u8a71\u52a0\u5f37', cur: '\u7570\u754c\u9f8d\u947d', cost: 10000, mult: 2 },
    dim: { n: '\u6b21\u5143\u52a0\u5f37', pay: '\u6b21\u5143\u907a\u7269\uff08\u6b21\u5143\u5f37\u5316 +0\uff091 \u4ef6', mult: 2 },
    sherine: { n: '\u5e2d\u7433\u795d\u798f', pay: '\u81f3\u9ad8\u7684\u652f\u914d\u907a\u7269 1 \u4ef6', mult: 3 }
  };
  var ORDER = ['dia', 'blood', 'myth', 'dim', 'sherine'];
  var costText = function (K) { return K.pay || ((K.cost || COST).toLocaleString() + ' ' + K.cur); };
  var raOn = function () { try { return !!(W.__afkSunRa && W.__afkSunRa.lv() >= 1000); } catch (e) { return false; } };
  
  var relicP = function (it) { try { var R = W.__afkRelicData; return R && it ? R.parseId(it.id) : null; } catch (e) { return null; } };
  var isDim0 = function (it) { try { var D = W.__afkDimRelic; return !!(D && D.rowOf(it)) && !(Number(it.dimEn) > 0); } catch (e) { return false; } };
  var isSup = function (it) { var q = relicP(it); if (!q || q.evo == null || it.dimV) return false; try { var D = W.__afkDimRelic; if (D && D.rowOf(it)) return false; } catch (e) {} return true; };   
  var pick = function (p, k) { var f = k === 'dim' ? isDim0 : isSup; return (p.inv || []).filter(function (x) { return x && !x.lock && f(x); })[0] || null; };
  var takeOne = function (p, x) { var c = Math.max(1, Number(x.cnt) || 1); if (c > 1) x.cnt = c - 1; else p.inv.splice(p.inv.indexOf(x), 1); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  var dayKey = function () { try { return W.LineageGrowthCore.dayKey(Date.now()); } catch (e) { return new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10); } };
  var rec = function (p) { p = p || P(); if (!p) return {}; var r = p.afkShroomBoost; if (!r || r.day !== dayKey()) r = p.afkShroomBoost = { day: dayKey() }; return r; };
  var mult = function (p) { p = p || P(); if (!p || p.classicMode) return 1; var r = rec(p), m = 1; ORDER.forEach(function (k) { if (r[k]) m *= KINDS[k].mult; }); if (raOn()) m *= 2; return m; };
  var log = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };

  
  var hookExp = function () {
    var d = typeof DB !== 'undefined' && DB.mobs && DB.mobs[MOB]; if (!d || hookExp.done) return false;
    var desc = Object.getOwnPropertyDescriptor(d, 'exp'), get = desc && desc.get, plain = desc && !desc.get ? desc.value : null;
    Object.defineProperty(d, 'exp', { enumerable: true, configurable: true, get: function () { var b = get ? N(get.call(d)) : N(plain); return Math.round(b * mult()); }, set: function () {} });
    hookExp.done = true; return true;
  };
  if (!hookExp()) W.addEventListener('load', hookExp);

  
  var buy = function (k) {
    var p = P(), K = KINDS[k]; if (!p || !K) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002' };
    if (p.classicMode) return { ok: false, msg: '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u9019\u500b\u529f\u80fd\u3002' };
    var r = rec(p); if (r[k]) return { ok: false, msg: '\u4eca\u5929\u5df2\u7d93\u8cb7\u904e' + K.n + '\u4e86\u3002' };
    if (k === 'dia') {
      var have = 0; try { have = N(W.pandoraGetSharedDiamonds()); } catch (e) {}
      if (have < COST) return { ok: false, msg: '\u9f8d\u947d\u4e0d\u8db3\uff0c\u9700\u8981 ' + COST.toLocaleString() + '\u3002' };
      var res = {}; try { res = W.pandoraAdjustSharedDiamonds(-COST) || {}; } catch (e) { res = { ok: false }; }
      if (!res.ok) return { ok: false, msg: res.error || '\u9f8d\u947d\u6263\u6b3e\u5931\u6557\u3002' };
      r.dia = true;
    } else if (k === 'myth') {
      var X = W.__afkWbMonth; if (!X || !X.xdia) return { ok: false, msg: '\u7570\u754c\u9f8d\u947d\u672a\u5c31\u7dd2\u3002' };
      if (N(X.xdia.get()) < K.cost) return { ok: false, msg: '\u7570\u754c\u9f8d\u947d\u4e0d\u8db3\uff0c\u9700\u8981 ' + K.cost.toLocaleString() + '\u3002' };
      X.xdia.adjust(-K.cost); r.myth = true;
    } else if (k === 'dim' || k === 'sherine') {
      var it = pick(p, k); if (!it) return { ok: false, msg: '\u80cc\u5305\u88e1\u6c92\u6709\u53ef\u4ee5\u7528\u7684' + K.pay + '\uff08\u8981\u6c92\u4e0a\u9396\u3001\u6c92\u88dd\u5099\uff09\u3002' };
      var nm = (DB.items[it.id] && DB.items[it.id].n) || it.id;
      takeOne(p, it); r[k] = true; K._last = nm;
    } else {
      var G = W.LineageGrowth; if (!G) return { ok: false, msg: '\u6210\u9577\u7cfb\u7d71\u672a\u5c31\u7dd2\u3002' };
      if (G.blood() < COST) return { ok: false, msg: '\u8840\u9f8d\u947d\u4e0d\u8db3\uff0c\u9700\u8981 ' + COST.toLocaleString() + '\u3002' };
      try { G.transaction('\u8611\u83c7\u79d8\u5883\u30fb\u53f2\u8a69\u52a0\u5f37', function () { G.spendBlood(COST); rec(p).blood = true; }); } catch (e) { return { ok: false, msg: e.message || '\u8840\u9f8d\u947d\u6263\u6b3e\u5931\u6557\u3002' }; }
    }
    try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
    log('<span class="text-amber-300 font-bold">\u8611\u83c7\u79d8\u5883\u30fb' + K.n + (K._last ? '\uff08\u7528\u6389 ' + K._last + '\uff09' : '') + '\uff1a\u4eca\u5929\u79d8\u5883\u88e1\u7684\u7d93\u9a57 ×' + K.mult + '\uff08\u76ee\u524d\u5408\u8a08 ×' + mult(p) + '\uff0c\u5348\u591c\u91cd\u7f6e\uff09\u3002</span>'); K._last = null;
    return { ok: true };
  };

  
  var arm = null;
  var block = function () {
    var p = P(), r = rec(p), m = mult(p);
    var btn = function (k) {
      var K = KINDS[k], done = !!r[k], armed = arm && arm.k === k && Date.now() - arm.t < 4000;
      return '<button type="button" class="btn" data-shroom-buy="' + k + '"' + (done ? ' disabled' : '') + ' style="padding:6px 10px;margin:4px 6px 0 0">'
        + (done ? K.n + '\uff08\u4eca\u5929\u5df2\u555f\u7528 ×' + K.mult + '\uff09' : armed ? '\u518d\u6309\u4e00\u6b21\uff1a\u7528 ' + costText(K) : K.n + '\uff1a\u7528 ' + costText(K) + '\uff0c\u7d93\u9a57 ×' + K.mult) + '</button>';
    };
    return '<div id="afk-shroom-boost" style="margin:6px 0 10px;padding:8px 10px;border:1px solid #6b5a35;border-radius:6px;background:#1a1712">'
      + '<div style="color:#fde68a;font-weight:700">\u79d8\u5883\u52a0\u5f37\uff08\u4eca\u5929\u6709\u6548\uff0c\u53f0\u7063\u6642\u9593 00:00 \u91cd\u7f6e\uff09</div>'
      + '<div style="font-size:13px;color:#e2e8f0;margin-top:2px">\u5168\u90e8\u53ef\u4ee5\u4e00\u8d77\u7528\uff0c\u7d93\u9a57\u76f8\u4e58\u3002\u4eca\u5929\u76ee\u524d\uff1a<b style="color:#86efac">×' + m + '</b>' + (raOn() ? '\uff08\u542b\u592a\u967d\u795e\u62c9 ×2\uff09' : '') + '</div>'
      + '<div style="font-size:12px;color:#fde68a;margin-top:2px">\u88dd\u8457\u592a\u967d\u795e\u62c9\uff1a\u79d8\u5883\u88e1\u6bcf\u6253\u5012\u4e00\u96bb\uff0c\u62c9\u7684\u6210\u9577\u7d93\u9a57\uff1d\u9019\u96bb\u7d66\u7684\u7d93\u9a57 ×0.35%\uff08\u62c9 Lv10,000 \u8d77 0.175%\u3001Lv20,000 \u8d77 0.07%\uff1b\u795d\u798f\u500d\u7387\u4e5f\u7b97\uff09\u3002</div>'
      + ORDER.map(btn).join('')
      + (ORDER.every(function (k) { return r[k]; }) ? '' : '<button type="button" class="btn" data-shroom-buy="all" style="padding:6px 10px;margin:4px 6px 0 0;border-color:#fbbf24;color:#fde68a">' + (arm && arm.k === 'all' && Date.now() - arm.t < 4000 ? '\u518d\u6309\u4e00\u6b21\uff1a\u4eca\u5929\u9084\u6c92\u7528\u7684\u795d\u798f\u5168\u90e8\u7528\u6389' : '\u5168\u90e8\u795d\u798f\u90fd\u7528') + '</button>')
      + '</div>';
  };
  var paint = function () {
    var ban = document.querySelector('.growth-banner--mushroom'); if (!ban) return;
    var old = document.getElementById('afk-shroom-boost'), h = block();
    if (old) { if (old.__h !== h) { old.outerHTML = h; var n = document.getElementById('afk-shroom-boost'); if (n) n.__h = h; } return; }
    ban.insertAdjacentHTML('afterend', h); var n2 = document.getElementById('afk-shroom-boost'); if (n2) n2.__h = h;
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-shroom-buy]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var k = b.getAttribute('data-shroom-buy');
    if (!(arm && arm.k === k && Date.now() - arm.t < 4000)) { arm = { k: k, t: Date.now() }; paint(); setTimeout(paint, 4100); return; }
    arm = null;
    if (k === 'all') { var r0 = rec(), miss = []; ORDER.forEach(function (kk) { if (r0[kk]) return; var rr = buy(kk); if (!rr.ok) miss.push(KINDS[kk].n + '\uff1a' + rr.msg); }); if (miss.length) log('<span class="text-red-400">\u6c92\u7528\u5230\u7684\uff1a' + miss.join('\uff1b') + '</span>'); paint(); return; }
    var res = buy(k); if (!res.ok) log('<span class="text-red-400">' + res.msg + '</span>'); paint();
  }, true);
  
  var watched = null;
  var watch = function () {
    var ov = document.getElementById('growth-overlay'); if (!ov || ov === watched) return; watched = ov;
    try { new MutationObserver(function () { if (ov.querySelector('.growth-banner--mushroom') && !document.getElementById('afk-shroom-boost')) paint(); }).observe(ov, { childList: true, subtree: true }); } catch (e) {}
    paint();
  };
  try { new MutationObserver(watch).observe(document.body, { childList: true }); } catch (e) {}
  watch();

  W.__afkShroomBoost = { KINDS: KINDS, COST: COST, mult: mult, buy: buy, rec: rec, paint: paint };
})();

}catch(e){try{console.error("[pack] afk-shroomboost.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'mercparagon', name: '\u50ad\u5175\u7d2f\u7a4d\u5dd4\u5cf0\u7d93\u9a57', group: '\u904a\u6232\u73a9\u6cd5', desc: '\u968a\u4f0d\u50ad\u5175\u64ca\u6bba\u6642\u4e5f\u7d2f\u7a4d\u5dd4\u5cf0\u7d93\u9a57\uff0c\u7d50\u7b97\u6642\u8a18\u7d66\u8a72\u89d2\u8272' });
  if (T && !T.enabled('mercparagon')) return;
  var N = function (x) { return Number(x) || 0; };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var KEY = 'afk_merc_paragon_v1';
  var readQ = function () { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
  var writeQ = function (q) { try { localStorage.setItem(KEY, JSON.stringify(q)); } catch (e) {} };
  var idOf = function (slot, seed) { return String(slot) + '|' + String(seed || ''); };

  
  var gainFor = function (a, mob) {
    if (!a || a._downed || N(a.rebirth) < 1 || N(a.lv) < 100 || a.classicMode) return 0;
    var v = N(mob.exp);
    try { v *= 1 + N(partyExpBonusPct()) / 100; } catch (e) {}
    try { v *= 1 + N(dollFieldVal('expBonus')) / 100; } catch (e) {}
    try { if (typeof W.__afkTtmiExpMult === 'function') v *= N(W.__afkTtmiExpMult(a)) || 1; } catch (e) {}
    try { if (typeof W.__afkExpShare === 'function') v *= N(W.__afkExpShare(a)) || 1; } catch (e) {}
    return Math.floor(v);
  };
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = typeof mapState !== 'undefined' && mapState.mobs ? mapState.mobs[idx] : null, was = !!(m && m._dead);
      var r = oKill.apply(this, arguments);
      try {
        var p = P();
        if (m && !was && m._dead && p && !p.classicMode && N(m.exp) > 0) (p.allies || []).forEach(function (a) { var g = gainFor(a, m); if (g > 0) a._pgGained = N(a._pgGained) + g; });
      } catch (e) {}
      return r;
    };
  }

  
  var bank = function (a) {
    if (!a || !(N(a._pgGained) > 0)) return;
    var q = readQ(), k = idOf(a._slot, a.enSeed); q[k] = N(q[k]) + Math.floor(N(a._pgGained)); writeQ(q); a._pgGained = 0;
  };
  ['_settleAllyExp', '_settleAllyExpDirect'].forEach(function (fn) {
    if (typeof W[fn] !== 'function') return;
    var o = W[fn];
    W[fn] = function (ally) { try { bank(ally); } catch (e) {} return o.apply(this, arguments); };
    try { (0, eval)(fn + ' = window.' + fn); } catch (e) {}
  });

  
  var claim = function () {
    var p = P(); if (!p || p.classicMode || typeof currentSlot === 'undefined' || currentSlot == null) return;
    var q = readQ(), k = idOf(currentSlot, p.enSeed), v = Math.floor(N(q[k])); if (!(v > 0)) return;
    var G = W.LineageGrowth; if (!G || typeof G.gainXP !== 'function') return;
    delete q[k]; writeQ(q);
    try { G.gainXP(v); if (typeof logSys === 'function') logSys('<span class="text-emerald-300">\u7576\u50ad\u5175\u671f\u9593\u7d2f\u7a4d\u7684\u5dd4\u5cf0\u7d93\u9a57 ' + v.toLocaleString() + ' \u5df2\u9818\u53d6\u3002</span>'); } catch (e) { q = readQ(); q[k] = N(q[k]) + v; writeQ(q); }
  };
  if (typeof W.loadGame === 'function') { var oLoad = W.loadGame; W.loadGame = function () { var r = oLoad.apply(this, arguments); setTimeout(claim, 500); return r; }; }
  if (typeof W.mercExpClaimPending === 'function') { var oClaim = W.mercExpClaimPending; W.mercExpClaimPending = function () { var r = oClaim.apply(this, arguments); try { claim(); } catch (e) {} return r; }; try { (0, eval)('mercExpClaimPending = window.mercExpClaimPending'); } catch (e) {} }

  W.__afkMercParagon = { claim: claim, bank: bank, gainFor: gainFor, KEY: KEY };
})();

}catch(e){try{console.error("[pack] afk-mercparagon.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  
  var extCC = function (cc) { try { var c0 = cc && cc.CLS; if (c0 && !Object.isFrozen(c0)) [['berserker', '\u72c2\u6230\u58eb'], ['thunder', '\u96f7\u795e'], ['paladin', '\u795e\u8056\u528d\u58eb'], ['darkknight', '\u6697\u9ed1\u9a0e\u58eb'], ['runeblade', '\u9b54\u528d\u58eb']].forEach(function (x) { if (!c0[x[0]]) c0[x[0]] = x[1]; }); } catch (e) {} };
  if (W.LineageClassCore) extCC(W.LineageClassCore);
  else try { var ccHold; Object.defineProperty(W, 'LineageClassCore', { configurable: true, enumerable: true, get: function () { return ccHold; }, set: function (v) { ccHold = v; extCC(v); } }); } catch (e) {}   
  if (W.AFK_TOGGLES && W.AFK_TOGGLES.register) W.AFK_TOGGLES.register({ id: 'awaken', name: '\u89ba\u9192\u8077\u696d', group: '\u904a\u6232\u5167\u5bb9', def: true, desc: '\u72c2\u6230\u58eb\uff0f\u96f7\u795e\uff0f\u795e\u8056\u528d\u58eb\uff0f\u6697\u9ed1\u9a0e\u58eb\uff0f\u9b54\u528d\u58eb\u3002\u5275\u89d2\u6642\u53ef\u4ee5\u76f4\u63a5\u9078\uff0c\u4e5f\u53ef\u4ee5\u627e\u5e2d\u7433\u795e\u6bbf\u7684\u89ba\u9192\u5c0e\u5e2b\uff0c\u4ea4\u51fa\u672c\u8077 0 \u8f49 Lv100 \u9b42\u9b44\u4e94\u9846\u89ba\u9192' });
  if (W.AFK_TOGGLES && !W.AFK_TOGGLES.enabled('awaken')) return;
  if (typeof DB === 'undefined') return;

  var N = function (x) { return Number(x) || 0; };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var now = function () { return N(typeof state !== 'undefined' && state.ticks) / 10; };

  
  
  
  var CLS = {
    berserker: { n: '\u72c2\u6230\u58eb', create: "\u72c2\u6230\u58eb\u628a\u75db\u82e6\u5316\u6210\u6012\u706b\uff0c\n\u6d41\u7684\u8840\u8d8a\u591a\uff0c\u63ee\u4e0b\u7684\u65a7\u8d8a\u91cd\u3002\n\n\u4e3b\u8981\u80fd\u529b\uff1a\u529b\u91cf\n\u6b66\u5668\uff1a\u920d\u5668\u3001\u77db\u3001\u96d9\u65a7\n\n\u6280\u80fd\u66f8\u5728\u5e2d\u7433\u795e\u6bbf\uff0c\u627e\u89ba\u9192\u5c0e\u5e2b \u4f0a\u745f\u62c9\u8cfc\u8cb7\u3002", base: 'warrior', av: ['\u7537\u6230\u58eb', '\u5973\u6230\u58eb'], main: '\u529b\u91cf', icon: '\u72c2\u6230\u58eb',
      g: { hp0: 17, hpI: 10, mp0: 1, mpI: 0.6, mr0: 0, mr: 10, ac: 8, er: 4, xd: 3, xh: 3 },
      start: { str: 17, dex: 12, con: 16, int: 8, wis: 8, cha: 8, pts: 6, put: 'str' } },
    thunder: { n: '\u96f7\u795e', create: "\u96f7\u795e\u8b93\u96f7\u96fb\u7e8f\u4e0a\u528d\u8207\u77db\uff0c\n\u4ee5\u8fd1\u8eab\u7684\u8ddd\u96e2\u65bd\u653e\u843d\u96f7\u3002\n\n\u4e3b\u8981\u80fd\u529b\uff1a\u667a\u529b\n\u6b66\u5668\uff1a\u55ae\u624b\u528d\u3001\u77db\n\n\u6280\u80fd\u66f8\u5728\u5e2d\u7433\u795e\u6bbf\uff0c\u627e\u89ba\u9192\u5c0e\u5e2b \u4f0a\u745f\u62c9\u8cfc\u8cb7\u3002", base: 'mage', av: ['\u7537\u9a0e\u58eb', '\u5973\u9a0e\u58eb'], main: '\u667a\u529b', icon: '\u96f7\u795e',
      g: { hp0: 14, hpI: 7.5, mp0: 4, mpI: 3, mr0: 15, mr: 3, ac: 7, er: 5, xd: 4, xh: 3 },
      start: { str: 10, dex: 10, con: 13, int: 14, wis: 11, cha: 8, pts: 9, put: 'int' } },
    paladin: { n: '\u795e\u8056\u528d\u58eb', create: "\u795e\u8056\u528d\u58eb\u7acb\u4e0b\u5b88\u8b77\u7684\u8a93\u8a00\uff0c\n\u7528\u8056\u5149\u8207\u528d\u64cb\u5728\u540c\u4f34\u524d\u9762\u3002\n\n\u4e3b\u8981\u80fd\u529b\uff1a\u529b\u91cf\u3001\u667a\u529b\u3001\u7cbe\u795e\n\u6b66\u5668\uff1a\u55ae\u624b\u528d\u3001\u96d9\u624b\u528d\n\n\u6280\u80fd\u66f8\u5728\u5e2d\u7433\u795e\u6bbf\uff0c\u627e\u89ba\u9192\u5c0e\u5e2b \u4f0a\u745f\u62c9\u8cfc\u8cb7\u3002", base: 'knight', av: ['\u7537\u9a0e\u58eb', '\u5973\u9a0e\u58eb'], main: '\u529b\u91cf\u3001\u667a\u529b\u3001\u7cbe\u795e', icon: '\u795e\u8056\u528d\u58eb',
      g: { hp0: 16, hpI: 8.5, mp0: 3, mpI: 2.5, mr0: 10, mr: 3, ac: 6, er: 5, xd: 4, xh: 3 },
      start: { str: 14, dex: 10, con: 14, int: 11, wis: 11, cha: 8, pts: 7, put: 'str' } },
    darkknight: { n: '\u6697\u9ed1\u9a0e\u58eb', create: "\u6697\u9ed1\u9a0e\u58eb\u8207\u9ed1\u6697\u8a02\u4e0b\u5951\u7d04\uff0c\n\u596a\u8d70\u6575\u4eba\u7684\u9748\u9b42\u5316\u70ba\u5df1\u7528\u3002\n\n\u4e3b\u8981\u80fd\u529b\uff1a\u529b\u91cf\u3001\u654f\u6377\n\u6b66\u5668\uff1a\u55ae\u624b\u528d\u3001\u96d9\u624b\u528d\n\n\u6280\u80fd\u66f8\u5728\u5e2d\u7433\u795e\u6bbf\uff0c\u627e\u89ba\u9192\u5c0e\u5e2b \u4f0a\u745f\u62c9\u8cfc\u8cb7\u3002", base: 'dark', av: ['\u7537\u9a0e\u58eb', '\u5973\u9a0e\u58eb'], main: '\u529b\u91cf\u3001\u654f\u6377', icon: '\u6697\u9ed1\u9a0e\u58eb',
      g: { hp0: 15, hpI: 9.5, mp0: 2, mpI: 1.5, mr0: 10, mr: 3, ac: 6, er: 4, xd: 4, xh: 3 },
      start: { str: 14, dex: 13, con: 12, int: 9, wis: 9, cha: 8, pts: 10, put: 'str' } },
    runeblade: { n: '\u9b54\u528d\u58eb', create: "\u9b54\u528d\u58eb\u5728\u528d\u4e0a\u523b\u4e0b\u7b26\u6587\uff0c\n\u528d\u8207\u9b54\u6cd5\u540c\u6642\u843d\u5728\u6575\u4eba\u8eab\u4e0a\u3002\n\n\u4e3b\u8981\u80fd\u529b\uff1a\u529b\u91cf\u3001\u654f\u6377\u3001\u667a\u529b\n\u6b66\u5668\uff1a\u55ae\u624b\u528d\n\n\u6280\u80fd\u66f8\u5728\u5e2d\u7433\u795e\u6bbf\uff0c\u627e\u89ba\u9192\u5c0e\u5e2b \u4f0a\u745f\u62c9\u8cfc\u8cb7\u3002", base: 'dragon', av: ['\u7537\u9ed1\u6697\u5996\u7cbe', '\u5973\u9ed1\u6697\u5996\u7cbe'], main: '\u529b\u91cf\u3001\u654f\u6377\u3001\u667a\u529b', icon: '\u9b54\u528d\u58eb',
      g: { hp0: 15, hpI: 8, mp0: 3, mpI: 2.5, mr0: 15, mr: 3, ac: 7, er: 4, xd: 4, xh: 3 },
      start: { str: 13, dex: 12, con: 13, int: 11, wis: 10, cha: 8, pts: 8, put: 'str' } }
  };
  W.AfkAwakenAllows = function (id, cls, base) {   
    var c = CLS[cls], d = DB.items[id]; if (!c) return base(d, cls); if (!d) return false; var f = d.type === 'wpn' && !d.isArrow ? fam(id) : null;
    if (cls === 'darkknight' && f && /\u96d9\u5200|\u92fc\u722a/.test(f)) return false;
    return base(d, c.base) || (f ? WEAPONS[cls].indexOf(f) >= 0 : !!(d.armguard || d.slot === 'shield'));
  };
  var BY_BASE = {}; Object.keys(CLS).forEach(function (k) { BY_BASE[CLS[k].base] = k; });
  var isAw = function (p) { return !!(p && CLS[p.cls]); };
  var BASE_N = { knight: '\u9a0e\u58eb', mage: '\u6cd5\u5e2b', elf: '\u5996\u7cbe', dark: '\u9ed1\u6697\u5996\u7cbe', illusion: '\u5e7b\u8853\u58eb', dragon: '\u9f8d\u9a0e\u58eb', warrior: '\u6230\u58eb', royal: '\u738b\u65cf' };
  W.__awkName = function (c) { return CLS[c] ? CLS[c].n : null; };
  if (typeof W._summaryFromRaw === 'function') { var oSum = W._summaryFromRaw; W._summaryFromRaw = function () { var r = oSum.apply(this, arguments); if (r && CLS[r.cls]) r.cls = CLS[r.cls].n; return r; }; }

  
  var fam = function (id) { try { return typeof atkSpdFamily === 'function' ? atkSpdFamily(id) : null; } catch (e) { return null; } };
  var wpnFam = function (p) { return p && p.eq && p.eq.wpn ? fam(p.eq.wpn.id) : null; };
  var isSpear = function (f) { return f === '\u55ae\u624b\u77db' || f === '\u96d9\u624b\u77db'; };
  var offEn = function (p) {   
    var s = p && p.eq && p.eq.shield; return s ? Math.max(0, N(s.en)) : -1;
  };
  var hasOff = function (p) { return !!(p && p.eq && p.eq.shield); };
  var wpnEn = function (p) { return p && p.eq && p.eq.wpn ? Math.max(0, N(p.eq.wpn.en)) : 0; };
  var WEAPONS = {   
    berserker: ['\u96d9\u624b\u920d\u5668', '\u96d9\u624b\u77db', '\u55ae\u624b\u920d\u5668', '\u96d9\u65a7'],
    thunder: ['\u55ae\u624b\u528d', '\u55ae\u624b\u77db', '\u96d9\u624b\u77db'],
    paladin: ['\u55ae\u624b\u528d', '\u96d9\u624b\u528d'],
    darkknight: ['\u55ae\u624b\u528d', '\u96d9\u624b\u528d'],
    runeblade: ['\u55ae\u624b\u528d']
  };

  
  
  
  
  var SK = {};
  var ICON = function (cls, name) { return 'assets/icons/awaken/' + CLS[cls].icon + '_' + String(name).replace(/\uff1a/g, '_').replace(/\uff08/g, '(').replace(/\uff09/g, ')').replace(/\s/g, '') + '.webp'; };
  var add = function (cls, key, def) {
    def.cls = cls; def.key = key; def.id = 'sk_aw_' + cls + '_' + key;
    if (def.icon !== false) def.img = ICON(cls, def.iconName || def.n);
    SK[def.id] = def; return def;
  };

  
  var R = function () { return W.AFK_RELIC_RUNTIME && W.AFK_RELIC_RUNTIME.api; };
  var STATE = new WeakMap(), MOB = new WeakMap();
  var st = function (p) { var s = STATE.get(p); if (!s) { s = { cd: {}, buf: {}, cnt: {}, lastCast: -9 }; STATE.set(p, s); } return s; };
  var ms = function (m) { var s = MOB.get(m); if (!s) { s = { mark: 0, markAt: 0, deb: {} }; MOB.set(m, s); } return s; };
  var alive = function (m) { return !!(m && !m._dead && N(m.curHp) > 0); };
  var foes = function () { return ((typeof mapState !== 'undefined' && mapState.mobs) || []).filter(alive); };
  var target = function () { var t = null; try { t = typeof getTarget === 'function' ? getTarget() : null; } catch (e) {} return alive(t) ? t : foes()[0] || null; };
  var near = function (t, n) { var xs = foes(); if (t) xs = [t].concat(xs.filter(function (x) { return x !== t; })); return xs.slice(0, n); };
  var mine = function (a) { var p = P(); return !!(a && p && (a === p || (p.allies || []).indexOf(a) >= 0)); };   
  var learned = function (p, id) { return !!(p && p.skills && p.skills.indexOf(id) >= 0); };
  var buffOn = function (p, k) { return N(st(p).buf[k]) > now(); };
  var has = function (p, cls, key) { return p.cls === cls && learned(p, 'sk_aw_' + cls + '_' + key); };
  
  var base = function (p) {
    var d = p.d || {}, w = p.eq && p.eq.wpn ? DB.items[p.eq.wpn.id] : null, en = wpnEn(p);
    var avg = w ? (N(w.dmgS) + 1) / 2 : 2;
    var v = avg + en + N(d.meleeDmg) + N(d.extraDmg);
    var pv = N(st(p).panel);   
    return Math.max(1, Math.min(Math.max(v, pv), v * 4));
  };
  var SKM = { thunder: 6.5, darkknight: 1.5, paladin: 2.5, runeblade: 2.5, berserker: 5.5 };   
  var skillPct = function (p, src) { return (SKM[p.cls] || 1) * (1 + N(st(p).skillPct)) * modsMul('skillMult', p, src); };
  
  var deal = function (p, t, scale, o) {
    o = o || {}; var api = R(); if (!api || !alive(t)) return 0;
    var magic = o.magic, amt = base(p) * scale * skillPct(p, o.src) * (o.mult || 1);
    if (magic) {
      amt *= 1 + N(p.d && p.d.magicDmg) * 0.02;
      if (typeof mrMult === 'function') amt *= mrMult(N(t.mr) * (1 - N(o.pierceMr)));
      if (o.ele && typeof elementCounterMult === 'function') amt *= elementCounterMult(o.ele, t.e);
    } else amt = Math.max(1, amt - N(t.dr) * (1 - N(o.ignoreDr)));
    if (o.crit && Math.random() < o.crit) amt *= 1.5;
    var v = api.damage(t, Math.floor(amt), { actor: p, source: 'awk:' + (o.src || 'skill'), type: magic ? 'magic' : 'physical', element: o.ele || 'none', origin: 'class', generated: true, direct: true, settle: true });
    if (v > 0 && !state.ff && typeof vfxText === 'function' && o.show !== false) try { vfxText(t, String(Math.floor(v)), o.color || (magic ? '#93c5fd' : '#fde68a')); } catch (e) {}
    return v || 0;
  };
  var heal = function (p, n) { if (!(n > 0)) return 0; var api = R(); if (api) return api.heal(p, Math.floor(n), { owner: p, source: 'awk:heal', prepaid: true }) || 0; var b = p.hp; p.hp = Math.min(p.mhp, p.hp + n); return p.hp - b; };
  
  var VULN = 1.5 * 1.1, VULN_SEC = 3, VULN_CD = 12;   
  var stun = function (p, t, sec) {
    if (!alive(t)) return false;
    if (t.boss) { var s = ms(t); if (N(s.vulnCd) > now()) return true; s.vuln = now() + VULN_SEC + (p && p.cls === 'paladin' && mast(p, 'awp_stun') ? 2 : 0); s.vulnCd = now() + VULN_CD; pop(p, 'vuln', '\u738b\u6613\u50b7 ×1.65', '#fca5a5'); return true; }
    var api = R(); if (!api) return false;
    return api.status(t, 'stun', sec, 1) !== false;
  };
  var silence = function (t, sec) { var api = R(); if (api && alive(t) && !t.boss) api.status(t, 'silence', sec, 1); };
  var deb = function (t, key, val, sec) { if (!alive(t)) return; ms(t).deb[key] = { v: val, until: now() + sec }; };
  var debV = function (t, key) { var d = t && MOB.has(t) && ms(t).deb[key]; return d && d.until > now() ? d.v : 0; };
  var pop = function (p, key, text, color) { try { if (p === P() && W.__afkProc && W.__afkProc.pop) W.__afkProc.pop('awk:' + key, null, text, color); } catch (e) {} };
  var note = function (key, html) { try { if (W.__afkProc && W.__afkProc.note) W.__afkProc.note('awk:' + key, html); } catch (e) {} };
  var chance = function (x) { return Math.random() < x; };
  var mast = function (p, id) { try { return typeof _afkM === 'function' ? !!_afkM(p, id) : p.mastery === id; } catch (e) { return p && p.mastery === id; } };
  var MODS = [], H_TITAN = null;   
  var modsRun = function (k, a, b, c, d, e) { var v; for (var i = 0; i < MODS.length; i++) { var f = MODS[i][k]; if (f) try { var r = f(a, b, c, d, e); if (r !== undefined) v = r; } catch (er) { console.warn('[AFK-awaken] mod', k, er); } } return v; };
  
  
  var modsSum = function (k, a, b, c, d) { var v = 0; for (var i = 0; i < MODS.length; i++) { var f = MODS[i][k]; if (f) try { var r = f(a, b, c, d); if (r > 0) v += r; } catch (er) { console.warn('[AFK-awaken] mod', k, er); } } return v; };
  var modsChain = function (k, a, x, c, d) { for (var i = 0; i < MODS.length; i++) { var f = MODS[i][k]; if (f) try { var r = f(a, x, c, d); if (typeof r === 'number' && r >= 0 && isFinite(r)) x = r; } catch (er) { console.warn('[AFK-awaken] mod', k, er); } } return x; };
  var modsChainCd = function (p, sk, cd) { for (var i = 0; i < MODS.length; i++) { var f = MODS[i].cd; if (f) try { var r = f(p, sk, cd); if (typeof r === 'number' && r > 0 && isFinite(r)) cd = r; } catch (er) { console.warn('[AFK-awaken] mod cd', er); } } return cd; };
  var modsMul = function (k, a, b, c, d) { var m = 1; for (var i = 0; i < MODS.length; i++) { var f = MODS[i][k]; if (f) try { var r = f(a, b, c, d); if (r > 0) m *= r; } catch (er) {} } return m; };
  var LV = function (p) { return N(p.lv) || 1; };

  
  
  var mark = function (p, t, n) {
    if (!alive(t)) return; var s = ms(t), S = st(p);
    if (now() - s.markAt > 12) s.mark = 0;
    s.mark += n || 1; s.markAt = now();
    S.cnt.marks = N(S.cnt.marks) + (n || 1);
    if (s.mark >= (mast(p, 'awt_mark') ? 2 : 3)) {
      s.mark = 0;
      deal(p, t, 1.0, { magic: true, ele: 'wind', src: 'shock' });
      var shk = (has(p, 'thunder', 'mark2') ? 2 : 1.5) + (mast(p, 'awt_mark') ? 1 : 0) + N(W.__awkShockAdd && W.__awkShockAdd(p)); s.shockUntil = now() + shk;   
      stun(p, t, shk);
      pop(p, 'shock', '\u89f8\u96fb', '#93c5fd');
    }
    if (has(p, 'thunder', 'overload') && S.cnt.marks >= 5 && N(S.cd.overload) <= now()) {
      S.cnt.marks = 0; S.cd.overload = now() + 30;
      heal(p, N(p.mhp) * 0.10); S.buf.overload = now() + (has(p, 'thunder', 'overload2') ? 15 : 10); if (has(p, 'thunder', 'overload2')) S.cd['sk_aw_thunder_stun'] = 0;
      if (typeof recomputeStats === 'function') try { recomputeStats(); } catch (e) {}
      pop(p, 'overload', '\u8d85\u8f09\u5145\u80fd', '#60a5fa');
    }
  };
  var chainCount = function (p) {
    var e = offEn(p), n = e < 0 ? 2 : e >= 9 ? 6 : e >= 7 ? 5 : e >= 5 ? 4 : 3;
    if (mast(p, 'awt_chain')) n += 2;
    if (has(p, 'thunder', 'valkyrie') && isSpear(wpnFam(p))) n += 1;
    if (isSpear(wpnFam(p))) n += 1;   
    try { if (W.__awkChainAdd) n += N(W.__awkChainAdd(p)); } catch (e) {}   
    return n;
  };
  add('thunder', 'mark', { n: '\u9583\u96f7\u6a19\u8a18', tier: '\u4e00\u822c', lv: 1, k: 'pas', desc: '\u4e00\u822c\u653b\u64ca\u6709 25% \u6a5f\u7387\u758a 1 \u5c64\u9583\u96fb\u6a19\u8a8c\uff08\u6bcf\u5c64\u9632\u79a6 -2\uff09\u3002\u758a\u5230 3 \u5c64\u89f8\u96fb\uff1a\u9020\u6210 100% \u96f7\u64ca\u4e26\u660f\u8ff7 1.5 \u79d2\uff08\u738b\u6539\u6210 3 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 ×1.65\uff09\u3002',
    hit: function (p, t) { var c = has(p, 'thunder', 'mark2') ? 0.35 : 0.25; if (chance(c)) mark(p, t, 1); } });
  add('thunder', 'mastery', { n: '\u6b66\u5668\u7cbe\u901a', tier: '\u4e00\u822c', lv: 5, k: 'pas', desc: '\u77db\u548c\u55ae\u624b\u528d\u7684\u50b7\u5bb3 +2\uff08Lv50 \u8d77 +4\uff09\uff1b\u62ff\u77db\u6642\u653b\u901f +5%\u3002',
    stat: function (p, d) { var f = wpnFam(p); if (f === '\u55ae\u624b\u528d' || isSpear(f)) d.meleeDmg += LV(p) >= 50 ? 4 : 2; if (isSpear(f)) d.atkSpdPct += 5 + (mast(p, 'awt_valk') ? 30 : 0); } });
  add('thunder', 'potential', { n: '\u96fb\u4f4d', tier: '\u4e00\u822c', lv: 10, k: 'pas', desc: '\u6b66\u5668\u81ea\u5df1\u6703\u6253\u51fa\u7684\u96f7\u64ca\uff08\u4f8b\u5982\u96f7\u96e8\u4e4b\u528d\uff09\u8b8a\u6210\u6253\u5468\u570d 3 \u96bb\uff0c\u50b7\u5bb3 +30%\u3002' });
  add('thunder', 'bolt', { n: '\u843d\u96f7', tier: '\u4e00\u822c', lv: 15, k: 'pas', desc: '\u653b\u64ca\u6642\u6709 10% \u6a5f\u7387\u843d\u96f7\uff0c\u9020\u6210 150% \u96f7\u64ca\u3002',
    hit: function (p, t) { var up = has(p, 'thunder', 'bolt2'); if (chance(up ? 0.15 : 0.10)) deal(p, t, up ? 2.0 : 1.5, { magic: true, ele: 'wind', src: 'bolt' }); } });
  add('thunder', 'arrow', { n: '\u96f7\u96fb\u7bad', tier: '\u4e00\u822c', lv: 20, k: 'act', mp: 10, cd: 4, desc: '\u9020\u6210 120% \u96f7\u64ca\u4e26\u758a 1 \u5c64\u6a19\u8a8c\uff0c20% \u6a5f\u7387\u8b93\u76ee\u6a19\u50f5\u76f4 1 \u79d2\u3002',
    run: function (p, t) { deal(p, t, 1.2, { magic: true, ele: 'wind', src: 'arrow' }); mark(p, t, 1); if (chance(0.2)) stun(p, t, 1); if (has(p, 'thunder', 'chain2')) chainHit(p, t); return true; } });
  add('thunder', 'plasma', { n: '\u7b49\u96e2\u5b50\u9ad4\u63a8\u9032\u5668', tier: '\u4e00\u822c', lv: 25, k: 'pas', desc: '\u4e8c\u6bb5\u52a0\u901f\uff1a\u653b\u901f +30%\u3002', stat: function (p, d) { d.atkSpdPct += 30; } });
  add('thunder', 'stun', { n: '\u96f7\u96fb\u660f\u8ff7', tier: '\u4e00\u822c', lv: 30, k: 'act', mp: 20, cd: 12, desc: '\u76ee\u6a19\u660f\u8ff7 2 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\uff0c\u50b7\u5bb3\u6e1b\u514d -10%\uff0c\u6301\u7e8c 6 \u79d2\u3002',
    run: function (p, t) { stun(p, t, 2); deb(t, 'drDown', 0.10, 6); return true; } });
  add('thunder', 'static', { n: '\u975c\u614b\u5834', tier: '\u4e00\u822c', lv: 35, k: 'act', mp: 15, cd: 6, desc: '\u5468\u570d\u7bc4\u570d 100% \u96f7\u64ca\uff1b\u9023\u7e8c\u65bd\u653e\u758a\u52a0\uff0c\u6700\u591a 3 \u5c64\uff08\u7b2c 3 \u5c64 ×1.5\uff09\u3002',
    run: function (p, t) { var S = st(p); S.cnt.static = now() - N(S.cnt.staticAt) < 15 ? Math.min(3, N(S.cnt.static) + 1) : 1; S.cnt.staticAt = now(); var m = S.cnt.static >= 3 ? 1.5 : 1; near(t, 6).forEach(function (x) { deal(p, x, 1.0 * m, { magic: true, ele: 'wind', src: 'static' }); }); return true; } });
  add('thunder', 'strike', { n: '\u9583\u96fb\u653b\u64ca', tier: '\u4e00\u822c', lv: 38, k: 'pas', desc: '\u8fd1\u8ddd\u96e2\u547d\u4e2d +3\u3001\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +3\uff08Lv60 \u8d77\u5404 +6\uff09\u3002', stat: function (p, d) { var v = LV(p) >= 60 ? 6 : 3; d.meleeHit += v; d.meleeDmg += v; } });
  add('thunder', 'crit', { n: '\u9583\u96fb\u7206\u64ca', tier: '\u4e00\u822c', lv: 40, k: 'pas', desc: '\u6b66\u5668\u6bcf\u5f37\u5316 +1\uff0c\u8fd1\u8ddd\u96e2\u7206\u64ca +0.5%\uff0c\u6700\u591a +7.5%\u3002', stat: function (p, d) { d.meleeCrit += Math.min(7.5, wpnEn(p) * 0.5); } });
  add('thunder', 'armorhp', { n: '\u96f7\u9706\u76d4\u7532', tier: '\u4e00\u822c', lv: 42, k: 'pas', desc: '\u6700\u5927 HP + \u7b49\u7d1a×3\u3002', hp: function (p) { return LV(p) * 3; } });
  var chainHit = function (p, t) { var cm = has(p, 'thunder', 'valkyrie') ? 1.2 : 1; var cx = mast(p, 'awt_chain'); near(t, chainCount(p)).forEach(function (x, i) { deal(p, x, 0.6 * cm * (cx && N(ms(x).shockUntil) > now() ? 1.5 : 1), { ignoreDr: 0.5, magic: true, ele: 'wind', src: 'chain', show: i < 3 }); }); };
  add('thunder', 'chain', { n: '\u9396\u93c8\u9583\u5149', tier: '\u4e00\u822c', lv: 45, k: 'pas', desc: '\u653b\u64ca\u6709 15% \u6a5f\u7387\u6253\u51fa\u9023\u9396\u9583\u96fb\uff0c\u6bcf\u96bb 60% \u96f7\u64ca\u3002\u96bb\u6578\u770b\u526f\u624b\u5f37\u5316\u503c\uff1a\u6c92\u526f\u624b 2\u3001+0\uff5e4 \u662f 3\u3001+5\uff5e6 \u662f 4\u3001+7\uff5e8 \u662f 5\u3001+9 \u4ee5\u4e0a 6\uff1b\u62ff\u77db\u591a 1 \u96bb\u3002',
    hit: function (p, t) { if (chance((has(p, 'thunder', 'chain2') ? 0.20 : 0.15) * (mast(p, 'awt_chain') ? 1.5 : 1))) chainHit(p, t); } });
  add('thunder', 'armor', { n: '\u96f7\u96fb\u93a7\u7532', tier: '\u4e00\u822c', lv: 48, k: 'buf', mp: 20, cd: 1200, dur: 1200, desc: '\u6301\u7e8c 20 \u5206\u9418\uff1a\u8ff4\u907f +5\uff0c\u8ff4\u907f\u6210\u529f\u6642\u6709 30% \u6a5f\u7387\u5c0d\u653b\u64ca\u8005\u9020\u6210 80% \u96fb\u64ca\u3002',
    run: function (p) { st(p).buf.tarmor = now() + 1200; return true; }, stat: function (p, d) { if (buffOn(p, 'tarmor')) d.er += 5; },
    evade: function (p, m) { if (buffOn(p, 'tarmor') && chance(0.3)) deal(p, m, 0.8, { magic: true, ele: 'wind', src: 'tarmor' }); } });
  add('thunder', 'flash', { n: '\u96f7\u96fb\u4e00\u9583', tier: '\u82f1\u96c4', lv: 55, k: 'act', mp: 25, cd: 15, desc: '\u885d\u5230\u76ee\u6a19\u9762\u524d\uff0c\u9020\u6210 250% \u50b7\u5bb3\u4e26\u758a 1 \u5c64\u6a19\u8a8c\uff0c30% \u6a5f\u7387\u6c89\u9ed8 3 \u79d2\u3002',
    run: function (p, t) { var lost = has(p, 'thunder', 'flash2') ? Math.max(0, 1 - N(t.curHp) / Math.max(1, N(t.mhp || t.hp))) * 2 : 0; deal(p, t, 2.5 + lost, { magic: true, ele: 'wind', src: 'flash' }); if (has(p, 'thunder', 'flash2') && !alive(t)) st(p).cd['sk_aw_thunder_flash'] = 0; mark(p, t, 1); if (chance(0.3)) silence(t, 3); return true; } });
  add('thunder', 'overload', { n: '\u8d85\u8f09\u5145\u80fd', tier: '\u82f1\u96c4', lv: 60, k: 'pas', desc: '\u7d2f\u7a4d\u758a\u6eff 5 \u500b\u6a19\u8a8c\u6642\u81ea\u52d5\u767c\u52d5\uff1a\u56de 10% HP\uff0c\u653b\u901f +15%\u3001\u8fd1\u8ddd\u96e2\u7206\u64ca +5%\uff0c\u6301\u7e8c 10 \u79d2\uff08\u51b7\u537b 30 \u79d2\uff09\u3002',
    stat: function (p, d) { if (buffOn(p, 'overload')) { d.atkSpdPct += 15; d.meleeCrit += has(p, 'thunder', 'overload2') ? 10 : 5; } } });
  add('thunder', 'guard', { n: '\u96f7\u9706\u9632\u8b77', tier: '\u82f1\u96c4', lv: 65, k: 'pas', desc: '\u50b7\u5bb3\u6e1b\u514d + \u7b49\u7d1a÷15\u3002', stat: function (p, d) { d.dr += Math.floor(LV(p) / 15); } });
  add('thunder', 'mark2', { n: '\u96f7\u9706\u6a19\u8a18\uff08\u795e\u79d8\uff09', tier: '\u82f1\u96c4', lv: 70, k: 'pas', desc: '\u9583\u96fb\u6a19\u8a8c\u89f8\u767c\u7387 25% \u2192 35%\uff1b\u89f8\u96fb\u660f\u8ff7 1.5 \u2192 2 \u79d2\u3002' });
  add('thunder', 'bolt2', { n: '\u843d\u96f7\uff08\u795e\u79d8\uff09', tier: '\u82f1\u96c4', lv: 75, k: 'pas', desc: '\u843d\u96f7\u6a5f\u7387 10% \u2192 15%\uff0c\u50b7\u5bb3 150% \u2192 200%\u3002' });
  add('thunder', 'chain2', { n: '\u9396\u93c8\u9583\u5149\uff08\u795e\u79d8\uff09', tier: '\u82f1\u96c4', lv: 78, k: 'pas', desc: '\u9396\u93c8\u9583\u5149\u6a5f\u7387 15% \u2192 20%\uff0c\u96f7\u96fb\u7bad\u4e5f\u6703\u6253\u51fa\u9396\u93c8\u9583\u5149\u3002' });

  
  add('darkknight', 'dk', { n: '\u9ed1\u6697\u9a0e\u58eb', tier: '\u4e00\u822c', lv: 1, k: 'pas', desc: '\u6bcf\u6b21\u653b\u64ca\u8ffd\u52a0\u300c\u8fd1\u8ddd\u96e2\u547d\u4e2d ×0.5\u300d\u9ede\u6697\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\uff08\u7269\u7406\u8f49\u9b54\u6cd5\uff09\u3002',
    hit: function (p, t) { var v = Math.max(1, Math.floor(N(p.d && p.d.meleeHit) * 0.5 * (mast(p, 'awk_dark') ? 2 : 1) * (has(p, 'darkknight', 'dk2') ? 2 : 1))); var api = R(); if (api && alive(t)) api.damage(t, Math.floor(v * (typeof mrMult === 'function' ? mrMult(N(t.mr) * (mast(p, 'awk_dark') ? 0.5 : 1)) : 1)), { actor: p, source: 'awk:dk', type: 'magic', element: 'none', origin: 'class', generated: true, direct: true, settle: true }); } });
  add('darkknight', 'body', { n: '\u6697\u9ed1\u9632\u8b77', tier: '\u4e00\u822c', lv: 5, k: 'pas', desc: '\u9ad4\u8cea +1\uff08Lv50 \u8d77 +2\uff09\u3002', attr: function (p, d) { d.con += LV(p) >= 50 ? 2 : 1; } });
  add('darkknight', 'sword', { n: '\u6697\u9ed1\u4e4b\u528d', tier: '\u4e00\u822c', lv: 10, k: 'pas', desc: '\u6bcf\u6b21\u653b\u64ca\u591a\u4e00\u9053\u528d\u6c23\uff0c\u9020\u6210 45% \u50b7\u5bb3\u3002',
    hit: function (p, t) { var n = mast(p, 'awk_wave') ? 3 : 1; near(t, n).forEach(function (x) { deal(p, x, 0.45 * (mast(p, 'awk_wave') ? 1.3 : 1), { src: 'swordwave', show: false }); });     } });
  add('darkknight', 'impact', { n: '\u6697\u9ed1\u885d\u64ca', tier: '\u4e00\u822c', lv: 15, k: 'pas', desc: '\u653b\u64ca\u6642\u6709 15% \u6a5f\u7387\u8ffd\u52a0 50% \u50b7\u5bb3\u3002', hit: function (p, t) { if (chance(0.15)) deal(p, t, 0.5, { src: 'impact' }); } });
  add('darkknight', 'fatal', { n: '\u6697\u9ed1\u81f4\u547d', tier: '\u4e00\u822c', lv: 20, k: 'pas', desc: '\u8fd1\u8ddd\u96e2\u7206\u64ca + \u7b49\u7d1a÷10 %\u3002', stat: function (p, d) { d.meleeCrit += Math.floor(LV(p) / 10); } });
  add('darkknight', 'stun', { n: '\u6697\u9ed1\u4e4b\u6688', tier: '\u4e00\u822c', lv: 30, k: 'act', mp: 20, cd: 12, desc: '\u8981\u62ff\u55ae\u624b\u528d\u548c\u76fe\u6216\u81c2\u7532\u3002\u660f\u8ff7 2 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\uff0c\u76ee\u6a19\u50b7\u5bb3\u6e1b\u514d -10%\u3001\u9b54\u9632 -10\uff0c\u6301\u7e8c 6 \u79d2\u3002',
    can: function (p) { return wpnFam(p) === '\u55ae\u624b\u528d' && hasOff(p); },
    run: function (p, t) { var up = has(p, 'darkknight', 'stun2'); stun(p, t, 2); deb(t, 'drDown', up ? 0.2 : 0.10, up ? 8 : 6); deb(t, 'mrDown', 10, up ? 8 : 6); return true; } });
  add('darkknight', 'guard', { n: '\u9ed1\u6697\u5b88\u8b77', tier: '\u4e00\u822c', lv: 35, k: 'pas', desc: 'AC -5\u3001\u9b54\u9632 +5\u3002', stat: function (p, d) { d.ac -= 5; d.mr += 5; } });
  add('darkknight', 'soul', { n: '\u6697\u9ed1\u4e4b\u9b42', tier: '\u4e00\u822c', lv: 40, k: 'pas', desc: '\u64ca\u6bba\u6642\u56de 3% HP\u30013% MP\uff1b20% \u6a5f\u7387\u5f97\u5230 1 \u96bb\u865b\u7a7a\u7684\u4f7f\u9b54\uff08\u6700\u591a\u5b58 2 \u96bb\uff09\uff0c\u5b58\u6eff\u81ea\u52d5\u653e\u51fa\uff0c\u6253\u5468\u570d 200%\u3002',
    kill: function (p, m) { heal(p, N(p.mhp) * 0.03); p.mp = Math.min(N(p.mmp), N(p.mp) + N(p.mmp) * 0.03); var S = st(p), cap = has(p, 'darkknight', 'soul2') ? 3 : 2; if (chance(mast(p, 'awk_imp') ? 0.4 : 0.2)) { S.cnt.imp = N(S.cnt.imp) + 1; if (mast(p, 'awk_imp')) p.mp = Math.min(N(p.mmp), N(p.mp) + N(p.mmp) * 0.05); if (S.cnt.imp >= cap) { S.cnt.imp = 0; var t = target(); near(t, 6).forEach(function (x) { deal(p, x, mast(p, 'awk_imp') ? 3.0 : 2.0, { magic: true, src: 'imp' }); }); pop(p, 'imp', '\u865b\u7a7a\u7684\u4f7f\u9b54', '#c084fc'); } } } });
  add('darkknight', 'mirror', { n: '\u9ed1\u6697\u4e4b\u93e1', tier: '\u4e00\u822c', lv: 42, k: 'pas', desc: '5% \u6a5f\u7387\u628a\u660f\u8ff7\u3001\u6050\u6016\u53cd\u5c04\u56de\u53bb\uff08\u526f\u624b\u6bcf +1 \u518d\u52a0 1%\uff0c\u6700\u591a 15%\uff09\u3002' });
  add('darkknight', 'revenge', { n: '\u6697\u9ed1\u5fa9\u4ec7', tier: '\u4e00\u822c', lv: 45, k: 'pas', desc: '\u8fd1\u8ddd\u96e2\u50b7\u5bb3 + \u7b49\u7d1a÷10\uff1b\u8fd1\u8ddd\u96e2\u547d\u4e2d + \u7b49\u7d1a÷10\u3002', stat: function (p, d) { d.meleeDmg += Math.floor(LV(p) / 10); d.meleeHit += Math.floor(LV(p) / 10); } });
  add('darkknight', 'barrier', { n: '\u5fa9\u4ec7\u5c4f\u969c', tier: '\u82f1\u96c4', lv: 55, k: 'buf', mp: 30, cd: 600, desc: '\u6301\u7e8c 10 \u5206\u9418\uff1a\u53d7\u5230\u653b\u64ca\u6642 8% \u6a5f\u7387\u5b8c\u5168\u8ff4\u907f\uff1b\u6bcf\u8ff4\u907f 5 \u6b21\u653e\u4e00\u6b21\u300c\u5fa9\u4ec7\u4e4b\u528d\u300d\uff0c\u9020\u6210 300% \u50b7\u5bb3\u3002',
    run: function (p) { st(p).buf.barrier = now() + 600; return true; },
    taken: function (p, dmg, mob) { if (buffOn(p, 'barrier') && dmg > 0 && chance(0.08 + (mast(p, 'awk_rev') ? 0.04 : 0) + (has(p, 'darkknight', 'myth_barrier') ? 0.04 : 0))) { var S = st(p); S.cnt.ev = N(S.cnt.ev) + 1; pop(p, 'barrier', '\u5fa9\u4ec7\u5c4f\u969c', '#c084fc'); if (S.cnt.ev >= (mast(p, 'awk_rev') ? 3 : 5)) { S.cnt.ev = 0; var t = alive(mob) ? mob : target(); if (t) deal(p, t, 3.0 * (has(p, 'darkknight', 'myth_barrier') ? 2 : 1), { src: 'revsword' }); } return 0; } return dmg; } });
  add('darkknight', 'eye', { n: '\u6697\u9ed1\u4e4b\u773c', tier: '\u82f1\u96c4', lv: 60, k: 'pas', desc: '\u76ee\u6a19 HP \u4f4e\u65bc 30% \u6642\uff0c\u8fd1\u8ddd\u96e2\u7206\u64ca +15%\uff1b\u653b\u64ca\u7121\u8996\u76ee\u6a19 10% \u50b7\u5bb3\u6e1b\u514d\u3002' });
  add('darkknight', 'hand', { n: '\u9ed1\u624b', tier: '\u82f1\u96c4', lv: 65, k: 'act', mp: 25, cd: 20, desc: '\u76ee\u6a19\u53d7\u5230\u7684\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +10%\uff0c\u6301\u7e8c 10 \u79d2\u3002', run: function (p, t) { deb(t, 'meleeVuln', 0.10, 10); return true; } });
  add('darkknight', 'nether', { n: '\u5e7d\u51a5\u9632\u8b77', tier: '\u82f1\u96c4', lv: 70, k: 'pas', desc: '\u50b7\u5bb3\u6e1b\u514d +3\uff1b\u526f\u624b\u6bcf +1 \u518d\u52a0 0.5\uff0c\u6700\u591a +8\u3002', stat: function (p, d) { d.dr += Math.min(8, 3 + Math.max(0, offEn(p)) * 0.5); } });
  add('darkknight', 'soul2', { n: '\u6697\u9ed1\u4e4b\u9b42\uff08\u5fa9\u4ec7\u8005\uff09', tier: '\u82f1\u96c4', lv: 75, k: 'pas', desc: '\u7206\u64ca\u6642\u5438\u8840\uff0c\u56de\u5fa9 15% \u7206\u64ca\u50b7\u5bb3\uff1b\u865b\u7a7a\u7684\u4f7f\u9b54\u6700\u591a\u5b58 3 \u96bb\u3002' });

  
  add('paladin', 'raid', { n: '\u795e\u8056\u72c2\u8972', tier: '\u4e00\u822c', lv: 1, k: 'pas', desc: '\u6bcf\u653b\u64ca 7 \u6b21\uff0c\u6709 80% \u6a5f\u7387\u8ffd\u52a0\u4e00\u6b21 150% \u7684\u7206\u64ca\u3002',
    hit: function (p, t) { var S = st(p), n = has(p, 'paladin', 'raid2') ? 2 : mast(p, 'awp_raid') ? 5 : 7, c = has(p, 'paladin', 'raid2') ? 0.5 : 0.8; S.cnt.raid = N(S.cnt.raid) + 1; if (S.cnt.raid >= n) { S.cnt.raid = 0; if (chance(c)) deal(p, t, 1.5 * (mast(p, 'awp_raid') ? 1.5 : 1), { src: 'raid', color: '#fef08a' }); } } });
  add('paladin', 'recover', { n: '\u795e\u8056\u56de\u5fa9', tier: '\u4e00\u822c', lv: 5, k: 'pas', desc: '\u8ff4\u907f\u6210\u529f\u6642\u56de\u5fa9 HP\uff0c\u91cf\u662f\u300c\u667a\u529b ×2 + \u7b49\u7d1a\u300d\uff0c\u51b7\u537b 3 \u79d2\u3002',
    evade: function (p) { var S = st(p); if (N(S.cd.recover) > now()) return; S.cd.recover = now() + (has(p, 'paladin', 'recover2') ? 1.5 : 3); heal(p, (N(p.d && p.d.int) * 2 + LV(p)) * (mast(p, 'awp_bless') ? 1.5 : 1)); } });
  add('paladin', 'ench1', { n: '\u9644\u9b54\u6b66\u5668\uff1a\u72c2\u8972 Lv1', tier: '\u4e00\u822c', lv: 10, k: 'pas', desc: '\u8fd1\u8ddd\u96e2\u653b\u64ca\u6709 8% \u6a5f\u7387\u8ffd\u52a0 120% \u5149\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\u3002',
    hit: function (p, t) { var up = has(p, 'paladin', 'ench3'); if (chance(up ? 0.15 : 0.08)) deal(p, t, 1.2 * (up ? 2 : 1), { magic: true, src: 'ench', color: '#fef9c3', pierceMr: up ? 1 : 0 }); } });
  add('paladin', 'chaos1', { n: '\u9644\u9b54\u6b66\u5668\uff1a\u6df7\u4e82 Lv1', tier: '\u4e00\u822c', lv: 12, k: 'pas', desc: '\u8fd1\u8ddd\u96e2\u653b\u64ca\u6709 8% \u6a5f\u7387\u8b93\u76ee\u6a19\u7684\u50b7\u5bb3 -5%\uff0c\u6301\u7e8c 5 \u79d2\u3002',
    hit: function (p, t) { if (chance(0.08)) deb(t, 'weak', 0.05, 5); } });
  add('paladin', 'brave', { n: '\u795e\u8056\u52c7\u731b', tier: '\u4e00\u822c', lv: 15, k: 'pas', desc: '\u4e8c\u6bb5\u52a0\u901f\uff1a\u653b\u901f +25%\u3002', stat: function (p, d) { d.atkSpdPct += 25; } });
  add('paladin', 'master', { n: '\u795e\u8056\u528d\u4e4b\u7cbe\u901a', tier: '\u4e00\u822c', lv: 20, k: 'pas', desc: '\u62ff\u55ae\u624b\u528d\u6642\uff0c\u6709 10% \u6a5f\u7387\u8ffd\u52a0 50% \u50b7\u5bb3\uff08Lv60 \u8d77 15%\uff09\uff1b\u8fd1\u8ddd\u96e2\u547d\u4e2d + \u7b49\u7d1a÷10\u3002',
    stat: function (p, d) { d.meleeHit += Math.floor(LV(p) / 10); },
    hit: function (p, t) { if (wpnFam(p) === '\u55ae\u624b\u528d' && chance(LV(p) >= 60 ? 0.15 : 0.10)) deal(p, t, 0.5, { src: 'master', show: false }); } });
  add('paladin', 'storm', { n: '\u795e\u8056\u98a8\u66b4', tier: '\u4e00\u822c', lv: 25, k: 'act', mp: 18, cd: 6, desc: '\u5468\u570d\u7bc4\u570d 140% \u5149\u5c6c\u6027\u50b7\u5bb3\u3002',
    run: function (p, t) { near(t, 6).forEach(function (x) { deal(p, x, 1.4, { magic: true, src: 'storm', color: '#fef9c3' }); }); return true; } });
  add('paladin', 'stun', { n: '\u795e\u8056\u885d\u6688', tier: '\u4e00\u822c', lv: 30, k: 'act', mp: 20, cd: 12, desc: '\u8981\u62ff\u55ae\u624b\u528d\u3002\u660f\u8ff7 2 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\uff0c\u671f\u9593\u76ee\u6a19\u4e0d\u80fd\u56de\u8840\u3002',
    can: function (p) { return wpnFam(p) === '\u55ae\u624b\u528d'; },
    run: function (p, t) { var sec = (has(p, 'paladin', 'stun2') ? 2.5 : 2) + (has(p, 'paladin', 'stun3') ? 1 : 0) + (mast(p, 'awp_stun') ? 1 : 0); stun(p, t, sec); deb(t, 'noHeal', 1, sec); if (has(p, 'paladin', 'stun3')) deb(t, 'meleeVuln', 0.15, sec); return true; } });
  add('paladin', 'judge', { n: '\u5be9\u5224', tier: '\u4e00\u822c', lv: 33, k: 'act', mp: 15, cd: 10, desc: '\u8981\u6709\u76fe\u3002\u9020\u6210 130% \u50b7\u5bb3\uff0c\u76ee\u6a19\u53d7\u5230\u7684\u50b7\u5bb3 +8%\uff08\u76fe\u6bcf +1 \u518d\u52a0 0.5%\uff09\uff0c\u6301\u7e8c 8 \u79d2\uff1b\u64ca\u6bba\u6642\u51b7\u537b\u91cd\u7f6e\u3002',
    can: function (p) { return hasOff(p); },
    run: function (p, t) { deal(p, t, 1.3, { magic: true, src: 'judge', color: '#fef9c3' }); deb(t, 'vuln', 0.08 + Math.max(0, offEn(p)) * 0.005 + N(W.__awkJudgeVuln && W.__awkJudgeVuln(p)), 8); if (!alive(t)) st(p).cd[SK['sk_aw_paladin_judge'].id] = 0; return true; } });
  add('paladin', 'pray', { n: '\u795e\u8056\u795d\u79b1', tier: '\u4e00\u822c', lv: 36, k: 'pas', desc: '\u5c0d\u4e0d\u6b7b\u7cfb\u3001\u9ed1\u6697\u7cfb\u602a\u7269\u7684\u50b7\u5bb3 +15%\uff1b\u6253\u4e0d\u6b7b\u7cfb\u6642 3% \u6a5f\u7387\u76f4\u63a5\u6d88\u6ec5\uff08\u738b\u7121\u6548\uff09\u3002' });
  add('paladin', 'defense', { n: '\u795e\u8056\u9632\u79a6', tier: '\u4e00\u822c', lv: 40, k: 'pas', desc: '\u982d\u76d4\u3001\u76d4\u7532\u3001\u624b\u5957\u3001\u6597\u7bf7\u3001T \u6064\u3001\u9577\u9774\uff0c\u6bcf\u4ef6\u7684\u5f37\u5316\u503c\u63db\u6210\u6700\u5927 HP + \u5f37\u5316\u503c ×10\u3002',
    hp: function (p) { var n = 0; ['helm', 'armor', 'gloves', 'cloak', 'tshirt', 'boots'].forEach(function (k) { var e = p.eq && p.eq[k]; if (e) n += Math.max(0, N(e.en)) * 10; }); return n; } });
  add('paladin', 'bless', { n: '\u795e\u8056\u795d\u798f', tier: '\u4e00\u822c', lv: 43, k: 'pas', desc: '\u9632\u5177\u5f37\u5316\u503c\u63db\u6210\u7684 AC \u518d -20%\uff08\u9632\u5177\u8d8a\u5f37\u8d8a\u786c\uff09\u3002',
    stat: function (p, d) { var n = 0; ['helm', 'armor', 'gloves', 'cloak', 'tshirt', 'boots', 'shield'].forEach(function (k) { var e = p.eq && p.eq[k]; if (e) n += Math.max(0, N(e.en)); }); d.ac -= Math.floor(n * 0.2); } });
  add('paladin', 'time', { n: '\u6642\u9593\u6d88\u9664', tier: '\u4e00\u822c', lv: 45, k: 'act', mp: 40, cd: 120, desc: '\u628a\u4e00\u822c\u6280\u80fd\u7684\u51b7\u537b\u5168\u90e8\u91cd\u7f6e\u3002',
    can: function (p) { var S = st(p), busy = 0; Object.keys(S.cd).forEach(function (k) { var d = SK[k]; if (d && d.tier === '\u4e00\u822c' && N(S.cd[k]) - now() > 4) busy++; }); return busy >= 2; },
    run: function (p) { var S = st(p); Object.keys(S.cd).forEach(function (k) { var d = SK[k]; if (d && d.tier === '\u4e00\u822c' && d.key !== 'time') S.cd[k] = 0; }); pop(p, 'time', '\u6642\u9593\u6d88\u9664', '#a5f3fc'); return true; } });
  add('paladin', 'unity', { n: '\u5718\u7d50', tier: '\u82f1\u96c4', lv: 50, k: 'pas', desc: '\u81ea\u5df1\u548c\u968a\u4f0d\uff08\u542b\u50ad\u5175\uff09\u7d93\u9a57 +5%\uff1b\u6bcf\u591a 1 \u500b\u968a\u54e1\u518d +1.75%\uff0c\u6700\u591a +12%\u3002' });
  add('paladin', 'protect', { n: '\u795e\u8056\u4fdd\u8b77', tier: '\u82f1\u96c4', lv: 55, k: 'pas', desc: '\u53d7\u5230\u7684\u50b7\u5bb3 - \u7b49\u7d1a÷8\u3002', taken: function (p, dmg) { return Math.max(0, dmg - Math.floor(LV(p) / 8) * (mast(p, 'awp_guard') ? 2 : 1)); } });
  add('paladin', 'grace', { n: '\u795e\u8056\u6069\u5178', tier: '\u82f1\u96c4', lv: 60, k: 'act', heal: 1, mp: 30, cd: 30, ctrl: true, desc: '\u70ba\u968a\u4f0d\u4e2d HP \u6bd4\u4f8b\u6700\u4f4e\u7684\u6210\u54e1\uff08\u81ea\u5df1\u3001\u968a\u9577\u3001\u50ad\u5175\u3001\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u5b88\u885b\uff09\u7acb\u5373\u56de\u5fa9\u6700\u5927 HP 20%\uff0c\u4e4b\u5f8c 8 \u79d2\u5167\u81ea\u5df1\u7684\u85e5\u6c34\u56de\u5fa9\u91cf +30%\uff1b\u660f\u8ff7\u4e2d\u4e5f\u80fd\u7528\u3002',
    can: function (p) { var t = healPick(p); return !!t && t.pct < 0.6; }, run: function (p) { var t = healPick(p); healAny(p, t ? t.m : p, mast(p, 'awp_bless') ? 0.3 : 0.2); st(p).buf.grace = now() + 8; return true; } });
  add('paladin', 'cross', { n: '\u795e\u8056\u5341\u5b57\u67b6', tier: '\u82f1\u96c4', lv: 65, k: 'pas', desc: '\u6bcf 6 \u79d2\u843d\u4e0b\u5149\u4e4b\u5341\u5b57\u67b6\uff0c\u7bc4\u570d 120%\u3002\u76fe +0\uff5e4 \u843d 1 \u500b\u3001+5\uff5e8 \u843d 2 \u500b\u3001+9 \u4ee5\u4e0a\u843d 3 \u500b\u3002',
    tick: function (p) { var S = st(p); if (N(S.cd.cross) > now()) return; var t = target(); if (!t) return; S.cd.cross = now() + 6 * (W.__afkAwakenExt && W.__afkAwakenExt.suStage && W.__afkAwakenExt.suStage(p) >= 3 ? 0.8 : 1); var e = Math.max(0, offEn(p)), n = !hasOff(p) ? 1 : e >= 9 ? 3 : e >= 5 ? 2 : 1; for (var i = 0; i < n; i++) near(t, 4).forEach(function (x) { deal(p, x, 1.2, { magic: true, src: 'cross', color: '#fef9c3', show: i === 0 }); }); } });
  add('paladin', 'stun2', { n: '\u7d55\u4e16\u885d\u6688', tier: '\u82f1\u96c4', lv: 70, k: 'pas', desc: '\u660f\u8ff7\u547d\u4e2d +8\uff1b\u795e\u8056\u885d\u6688\u660f\u8ff7 2 \u2192 2.5 \u79d2\u3002' });
  add('paladin', 'raid2', { n: '\u795e\u8056\u72c2\u8972\uff08\u9810\u8a00\uff09', tier: '\u82f1\u96c4', lv: 75, k: 'pas', desc: '\u795e\u8056\u72c2\u8972\u6539\u6210\u6bcf 2 \u6b21\u653b\u64ca\u5224\u5b9a\u4e00\u6b21\uff0c\u6a5f\u7387 50%\u3002' });

  
  
  var LFE = function (p) { return Math.floor((N(p.d && p.d.con) + Math.floor(LV(p) / 5)) * (mast(p, 'awr_life') ? 1.3 : 1) * modsMul('lfeMult', p)); };
  var adaptMax = function (p) { var l = LV(p); return l >= 70 ? 7 : l >= 45 ? 5 : 3; };
  var atkAdaptMax = function (p) { return adaptMax(p) + N(W.__awkAdaptAdd && W.__awkAdaptAdd(p)); };   
  add('runeblade', 'master', { n: '\u7b26\u77f3\u7cbe\u901a', tier: '\u4e00\u822c', lv: 1, k: 'pas', desc: '\u62ff\u55ae\u624b\u528d\uff08\u90fd\u7b97\u7b26\u77f3\u528d\uff09\u6642\uff0c\u8fd1\u8ddd\u96e2\u50b7\u5bb3 + LFE÷10\u3002LFE\uff1d\u9ad4\u8cea\uff0b\u7b49\u7d1a÷5\u3002',
    stat: function (p, d) { if (wpnFam(p) === '\u55ae\u624b\u528d') d.meleeDmg += Math.floor(LFE(p) / 10); } });
  add('runeblade', 'speed', { n: '\u4ee5\u592a\u63a8\u9032', tier: '\u4e00\u822c', lv: 5, k: 'pas', desc: '\u4e8c\u6bb5\u52a0\u901f\uff1a\u653b\u901f +25%\u3002', stat: function (p, d) { d.atkSpdPct += 25; } });
  add('runeblade', 'life', { n: '\u4ee5\u592a\u9632\u79a6', tier: '\u4e00\u822c', lv: 10, k: 'pas', desc: '\u6700\u5927 HP + \u7b49\u7d1a×3\u3002', hp: function (p) { return LV(p) * 3; } });
  add('runeblade', 'weapon', { n: '\u4ee5\u592a\u6b66\u5668', tier: '\u4e00\u822c', lv: 15, k: 'pas', desc: '\u653b\u64ca\u9069\u61c9\uff1a\u9023\u7e8c\u653b\u64ca\u540c\u4e00\u76ee\u6a19\uff0c\u6bcf 3 \u4e0b\u5347 1 \u968e\uff08\u6bcf\u968e\u8fd1\u8ddd\u96e2\u547d\u4e2d +1\u3001\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +1\uff09\u3002\u4e0a\u9650 Lv15 \u662f 3 \u968e\u3001Lv45 \u662f 5 \u968e\u3001Lv70 \u662f 7 \u968e\uff1b\u63db\u76ee\u6a19\u6b78\u96f6\u3002',
    hit: function (p, t) { var S = st(p); if (S.cnt.adT !== t) { S.cnt.adT = t; var keep = mast(p, 'awr_adapt') ? Math.floor(N(S.cnt.adapt) / 2) : 0; S.cnt.adHits = keep * (mast(p, 'awr_adapt') ? 2 : 3); S.cnt.adapt = keep; S.dirty = true; } S.cnt.adHits = N(S.cnt.adHits) + 1; var lv = Math.min(atkAdaptMax(p), Math.floor(S.cnt.adHits / (mast(p, 'awr_adapt') ? 2 : 3))); if (lv !== S.cnt.adapt) { S.cnt.adapt = lv; S.dirty = true; } },
    stat: function (p, d) { var a = N(st(p).cnt.adapt); d.meleeHit += a; d.meleeDmg += a; } });
  add('runeblade', 'phalanx', { n: '\u65b9\u9663', tier: '\u4e00\u822c', lv: 20, k: 'pas', desc: '\u9632\u79a6\u9069\u61c9\uff1a\u6bcf\u6b21\u88ab\u6253\u5347 1 \u968e\uff08\u6bcf\u968e\u50b7\u5bb3\u6e1b\u514d +1\uff09\uff0c\u4e0a\u9650\u540c\u4ee5\u592a\u6b66\u5668\uff1b5 \u79d2\u6c92\u88ab\u6253\u5c31\u6b78\u96f6\u3002',
    taken: function (p, dmg) { var S = st(p); S.cnt.defAt = now(); var v = Math.min(adaptMax(p), N(S.cnt.def) + 1); if (v !== S.cnt.def) { S.cnt.def = v; S.dirty = true; } return dmg; },
    tick: function (p) { var S = st(p); if (N(S.cnt.def) > 0 && now() - N(S.cnt.defAt) > 5) { S.cnt.def = 0; S.dirty = true; } },
    stat: function (p, d) { var a = N(st(p).cnt.def); d.dr += a; if (has(p, 'runeblade', 'phalanx2')) { d.er += a; d.mr += a; } } });
  add('runeblade', 'strike', { n: '\u7b26\u77f3\u6253\u64ca', tier: '\u4e00\u822c', lv: 25, k: 'pas', desc: '\u653b\u64ca\u6642\u6709 12% \u6a5f\u7387\u8ffd\u52a0 60% \u50b7\u5bb3\u3002', hit: function (p, t) { if (chance(0.12)) deal(p, t, 0.6, { src: 'rstrike' }); } });
  add('runeblade', 'burst', { n: '\u7b26\u77f3\u7206\u88c2', tier: '\u4e00\u822c', lv: 28, k: 'act', mp: 20, cd: 5, desc: '\u9020\u6210 100% + LFE×3 \u7684\u9b54\u6cd5\u50b7\u5bb3\u3002',
    run: function (p, t) { var api = R(); deal(p, t, (1.0 + LFE(p) * 3 / Math.max(1, base(p))) * (has(p, 'runeblade', 'burst2') ? 1.6 : 1), { magic: true, src: 'rburst', color: '#86efac' }); if (mast(p, 'awr_rune')) deal(p, t, 1.0 + LFE(p) * 3 / Math.max(1, base(p)), { magic: true, src: 'rburst', show: false }); if (has(p, 'runeblade', 'cycle')) heal(p, LFE(p) * 2); if (mast(p, 'awr_rune')) heal(p, LFE(p)); return true; } });
  add('runeblade', 'cycle', { n: '\u751f\u547d\u671f', tier: '\u4e00\u822c', lv: 30, k: 'pas', desc: '\u7528\u7b26\u77f3\u7206\u88c2\u6216\u6c99\u5b50\u98a8\u66b4\u6642\uff0c\u56de\u5fa9 LFE×2 \u7684 HP\u3002' });
  add('runeblade', 'stun', { n: '\u7b26\u77f3\u660f\u8ff7', tier: '\u4e00\u822c', lv: 33, k: 'act', mp: 20, cd: 12, desc: '\u660f\u8ff7 2 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\u3002', run: function (p, t) { stun(p, t, 2); return true; } });
  add('runeblade', 'armor', { n: '\u4ee5\u592a\u76d4\u7532', tier: '\u4e00\u822c', lv: 36, k: 'pas', desc: 'AC -3\uff1b\u526f\u624b\u6bcf +1\uff0c\u50b7\u5bb3\u6e1b\u514d +0.5\uff0c\u6700\u591a +5\u3002', stat: function (p, d) { d.ac -= 3; if (hasOff(p)) d.dr += Math.min(5, Math.max(0, offEn(p)) * 0.5); } });
  add('runeblade', 'illusion', { n: '\u5e7b\u89ba\u53cd\u64ca', tier: '\u4e00\u822c', lv: 40, k: 'pas', desc: '\u9023\u7e8c\u8ff4\u907f 2 \u6b21\u6642\uff0c\u5e7b\u5f71\u53cd\u64ca\u4e00\u6b21\uff0c\u9020\u6210 200% \u50b7\u5bb3\u3002',
    evade: function (p, m) { var S = st(p); S.cnt.ev = N(S.cnt.ev) + 1; if (S.cnt.ev >= Math.max(1, (mast(p, 'awr_ill') ? 1 : 2) - N(W.__awkIllMinus && W.__awkIllMinus(p)))) { S.cnt.ev = 0; var t = alive(m) ? m : target(); if (t) deal(p, t, 2.0 * (has(p, 'runeblade', 'illusion2') ? 1.75 : 1) * (mast(p, 'awr_ill') ? 1.5 : 1), { src: 'illusion' }); } },
    taken: function (p, dmg) { if (dmg > 0) st(p).cnt.ev = 0; return dmg; } });
  add('runeblade', 'sand', { n: '\u6c99\u5b50\u98a8\u66b4', tier: '\u4e00\u822c', lv: 43, k: 'pas', desc: '\u653b\u64ca\u6642\u6709 10% \u6a5f\u7387\u6372\u8d77\u6c99\u5875\u66b4\uff0c\u6253\u5468\u570d\u7bc4\u570d 120%\u3002',
    hit: function (p, t) { if (chance(0.10)) { near(t, 5).forEach(function (x) { deal(p, x, 1.2, { src: 'sand', show: false }); }); if (has(p, 'runeblade', 'cycle')) heal(p, LFE(p) * 2); } } });
  add('runeblade', 'sonic', { n: '\u8072\u6ce2\u5200\u5203', tier: '\u4e00\u822c', lv: 45, k: 'act', mp: 15, cd: 8, desc: '\u9020\u6210 150% \u50b7\u5bb3\uff1b30% \u6a5f\u7387\u518d\u6253 1 \u6b21\u3002',
    run: function (p, t) { var n = has(p, 'runeblade', 'super') ? Math.min(4, 1 + Math.floor(LFE(p) / 100)) : 1; for (var i = 0; i < n; i++) deal(p, t, 1.5, { src: 'sonic' }); if (chance(0.3)) deal(p, t, 1.5, { src: 'sonic' }); return true; } });
  add('runeblade', 'super', { n: '\u8d85\u7d1a\u8072\u6ce2', tier: '\u82f1\u96c4', lv: 55, k: 'pas', desc: '\u8072\u6ce2\u5200\u5203\u9023\u6253\u6b21\u6578 = 1 + LFE÷100\uff0c\u6700\u591a 4 \u6b21\u3002' });
  add('runeblade', 'trinity', { n: '\u4e09\u4f4d\u4e00\u9ad4', tier: '\u82f1\u96c4', lv: 60, k: 'act', mp: 30, cd: 20, desc: '\u9020\u6210 250% \u50b7\u5bb3\uff0c\u63a5\u8457 8 \u79d2\u9023\u64ca\uff1a\u6bcf\u6b21\u653b\u64ca +1 \u6bb5\uff0c\u6700\u591a 10 \u6bb5\uff0c\u6bcf\u6bb5\u50b7\u5bb3 +3%\uff1b\u6253\u6eff 10 \u6bb5\u6642\u76ee\u6a19\u660f\u8ff7 1.5 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\u3002',
    run: function (p, t) { deal(p, t, 2.5, { src: 'trinity' }); var S = st(p); S.buf.combo = now() + 8; S.cnt.combo = 0; S.cnt.comboT = t; return true; },
    hit: function (p, t) { var S = st(p); if (!buffOn(p, 'combo')) return; S.cnt.combo = Math.min(10, N(S.cnt.combo) + 1); if (S.cnt.combo === 10) { S.buf.combo = 0; stun(p, t, 1.5); pop(p, 'combo', '\u5341\u9023\u64ca', '#86efac'); } } });
  add('runeblade', 'phalanx2', { n: '\u65b9\u9663\uff08\u738b\u724c\uff09', tier: '\u82f1\u96c4', lv: 65, k: 'pas', desc: '\u9632\u79a6\u9069\u61c9\u6bcf\u968e\u518d\u52a0 \u8ff4\u907f +1\u3001\u9b54\u9632 +1\u3002' });
  add('runeblade', 'weapon2', { n: '\u4ee5\u592a\u6b66\u5668\uff08\u738b\u724c\uff09', tier: '\u82f1\u96c4', lv: 70, k: 'pas', desc: '\u653b\u64ca\u9069\u61c9\u6bcf\u968e\u518d\u52a0 \u7121\u8996\u50b7\u5bb3\u6e1b\u514d +0.5\u3002' });
  add('runeblade', 'fly', { n: '\u98db\u528d', tier: '\u82f1\u96c4', lv: 75, k: 'pas', desc: '\u653b\u901f +10%\u3001\u660f\u8ff7\u6280\u80fd\u51b7\u537b -2 \u79d2\u3002', stat: function (p, d) { d.atkSpdPct += 10; } });

  
  add('berserker', 'crush', { n: '\u7c89\u788e', tier: '\u4e00\u822c', lv: 5, k: 'pas', desc: '\u653b\u64ca\u6642\u6709 10% \u6a5f\u7387\u8ffd\u52a0 200% \u50b7\u5bb3\u3002', hit: function (p, t) { if (chance(0.10)) deal(p, t, 2.0, { src: 'bcrush' }); } });    
  add('berserker', 'roar', { n: '\u5486\u54ee', tier: '\u4e00\u822c', lv: 15, k: 'act', mp: 15, cd: 8, desc: '\u5468\u570d\u7bc4\u570d 120%\u3002', run: function (p, t) { near(t, 6).forEach(function (x) { deal(p, x, 1.2, { src: 'roar' }); }); return true; } });
  add('berserker', 'body', { n: '\u9ad4\u80fd\u5f37\u5316', tier: '\u4e00\u822c', lv: 20, k: 'pas', desc: '\u6700\u5927 HP + \u7b49\u7d1a×2\u3002', hp: function (p) { return LV(p) * 2 * (has(p, 'berserker', 'body2') ? 1 : 1); } });
  add('berserker', 'speed', { n: '\u901f\u5ea6\u63d0\u5347', tier: '\u4e00\u822c', lv: 25, k: 'pas', desc: '\u4e8c\u6bb5\u52a0\u901f\uff1a\u653b\u901f +30%\u3002', stat: function (p, d) { d.atkSpdPct += 30; } });
  add('berserker', 'slayer', { n: '\u5c60\u622e\u8005', tier: '\u4e00\u822c', lv: 30, k: 'pas', desc: '\u62ff\u96d9\u624b\u65a7\u6216\u96d9\u624b\u77db\u4e5f\u80fd\u5e36\u76fe\uff0c\u653b\u901f +10%\u3002\u62ff\u65a7\uff1a12% \u6a5f\u7387\u300c\u93a7\u7532\u7a81\u8972\u300d\u9020\u6210 350% \u50b7\u5bb3\u4e26\u8b93\u76ee\u6a19\u9632\u79a6 -5\uff085 \u79d2\uff09\uff1b\u62ff\u77db\uff1a8% \u6a5f\u7387\u300c\u96d9\u91cd\u9748\u9b42\u300d\u9023\u6253 2 \u4e0b\u3002\u6b66\u5668\u6bcf +1\uff0c\u6a5f\u7387\u518d +0.5%\u3002',
    stat: function (p, d) { var f = wpnFam(p); if (f === '\u96d9\u624b\u920d\u5668' || f === '\u96d9\u624b\u77db') d.atkSpdPct += 10; },
    hit: function (p, t) { var f = wpnFam(p), c = 0.08 + wpnEn(p) * 0.005; if (f === '\u96d9\u624b\u920d\u5668' && chance((c + 0.04) * (mast(p, 'awb_axe') ? 2 : 1))) { deal(p, t, 3.5, { src: 'raid' }); deb(t, 'acDown', mast(p, 'awb_axe') ? 10 : 5, 5); if (mast(p, 'awb_axe')) { var cv = typeof W.__awkCleave === 'function' ? W.__awkCleave(t) : near(t, 2)[1]; if (cv && cv !== t && alive(cv)) deal(p, cv, 1.0, { src: 'raid', show: false }); } }     else if (isSpear(f) && chance(c)) { for (var k = 0; k < (mast(p, 'awb_spear') ? 3 : 2); k++) { var sv = deal(p, t, 1.0, { src: 'soul2', show: k === 0 }); if (mast(p, 'awb_spear')) heal(p, N(sv) * 0.02); } } } });
  add('berserker', 'warrior', { n: '\u6230\u58eb', tier: '\u4e00\u822c', lv: 32, k: 'pas', desc: '\u8fd1\u8ddd\u96e2\u547d\u4e2d\u548c\u8fd1\u8ddd\u96e2\u50b7\u5bb3\u5404 + \u529b\u91cf÷10\u3002', stat: function (p, d) { var v = Math.floor(N(d.str) / 10); d.meleeHit += v; d.meleeDmg += v; } });
  add('berserker', 'blood', { n: '\u529b\u91cf\u4e4b\u8840', tier: '\u4e00\u822c', lv: 35, k: 'buf', mp: 25, cd: 60, desc: '\u6301\u7e8c 60 \u79d2\uff1a\u653b\u64ca\u5438\u8840\uff0c\u56de\u5fa9 3% \u50b7\u5bb3\uff08\u6b66\u5668\u6bcf +1 \u518d +0.3%\uff09\u3002', run: function (p) { st(p).buf.blood = now() + 60; return true; } });
  add('berserker', 'potion', { n: '\u96d9\u91cd\u85e5\u6c34', tier: '\u4e00\u822c', lv: 38, k: 'pas', desc: '\u559d\u6cbb\u7652\u85e5\u6c34\u6642\u6709 20% \u6a5f\u7387\u6548\u679c ×2\u3002' });
  add('berserker', 'guard', { n: '\u93a7\u7532\u5b88\u885b', tier: '\u4e00\u822c', lv: 40, k: 'pas', desc: '\u50b7\u5bb3\u6e1b\u514d + \u76fe\u5f37\u5316\u503c÷2\u3002', stat: function (p, d) { if (hasOff(p)) d.dr += Math.floor(Math.max(0, offEn(p)) / 2); } });
  add('berserker', 'pressure', { n: '\u58d3\u529b', tier: '\u4e00\u822c', lv: 43, k: 'pas', desc: '\u7d2f\u7a4d\u53d7\u5230\u6700\u5927 HP 30% \u7684\u50b7\u5bb3\u6642\u53cd\u64ca\u4e00\u6b21\uff0c\u50b7\u5bb3\u7b49\u65bc\u7d2f\u7a4d\u91cf\u3002',
    taken: function (p, dmg, mob) { var S = st(p); S.cnt.press = N(S.cnt.press) + dmg; if (S.cnt.press >= N(p.mhp) * (mast(p, 'awb_titan') ? 0.2 : 0.3)) { var v = S.cnt.press; S.cnt.press = 0; var t = alive(mob) ? mob : target(); var api = R(); if (t && api) { api.damage(t, Math.floor(v), { actor: p, source: 'awk:press', type: 'physical', origin: 'class', generated: true, direct: true, settle: true }); pop(p, 'press', '\u58d3\u529b\u53cd\u64ca', '#fca5a5'); } } return dmg; } });
  add('berserker', 'arrow', { n: '\u7bad\u77e2\u9632\u8b77', tier: '\u4e00\u822c', lv: 45, k: 'pas', desc: '\u8ff4\u907f +5\uff1b\u53d7\u5230\u7684\u9060\u8ddd\u96e2\u50b7\u5bb3 - \u7b49\u7d1a÷10\u3002', stat: function (p, d) { d.er += 5; },
    taken: function (p, dmg, mob, kind) { return kind === 'ranged' ? Math.max(0, dmg - Math.floor(LV(p) / 10)) : dmg; } });
  add('berserker', 'heavy', { n: '\u6cf0\u5766\uff1a\u91cd\u64ca', tier: '\u82f1\u96c4', lv: 55, k: 'pas', desc: '\u653b\u64ca\u7121\u8996\u76ee\u6a19\u50b7\u5bb3\u6e1b\u514d +5\u3002' });
  add('berserker', 'limit', { n: '\u529b\u91cf\u7a81\u7834', tier: '\u82f1\u96c4', lv: 60, k: 'pas', desc: '\u529b\u91cf +3\u3002', attr: function (p, d) { d.str += 3; } });
  add('berserker', 'bind', { n: '\u62d8\u675f\u79fb\u52d5', tier: '\u82f1\u96c4', lv: 62, k: 'act', mp: 20, cd: 15, desc: '\u76ee\u6a19\u88ab\u5b9a\u8eab 3 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\uff0c\u671f\u9593\u53d7\u5230\u7684\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +10%\u3002',
    run: function (p, t) { stun(p, t, 3); deb(t, 'meleeVuln', 0.10, 3); return true; } });
  add('berserker', 'axes', { n: '\u5370\u5730\u5b89\u6230\u65a7', tier: '\u82f1\u96c4', lv: 65, k: 'act', mp: 30, cd: 10, desc: '\u8981\u62ff\u65a7\u3002\u4e00\u6b21\u4e1f\u51fa\u591a\u628a\u65a7\u982d\uff0c\u6253 4 \u96bb\uff0c\u5404 140%\u3002', can: function (p) { var f = wpnFam(p); return f === '\u96d9\u624b\u920d\u5668' || f === '\u55ae\u624b\u920d\u5668' || f === '\u96d9\u65a7'; },
    run: function (p, t) { near(t, 4).forEach(function (x) { deal(p, x, 1.4, { src: 'axes' }); }); return true; } });
  add('berserker', 'body2', { n: '\u9ad4\u80fd\u5f37\u5316\uff08\u4e0a\u5347\uff09', tier: '\u82f1\u96c4', lv: 70, k: 'pas', desc: '\u6700\u5927 HP +10%\u3002' });

  
  
  var healPool = function (p) { try { if (typeof W.healBeneficiaries === 'function') { var a = W.healBeneficiaries(); if (a && a.length) return a; } } catch (e) {} return [p]; };
  var hpOf = function (m) { return typeof W._supHp === 'function' ? W._supHp(m) : N(m.curHp != null ? m.curHp : m.hp); };
  var mhpOf = function (m) { return typeof W._supMhp === 'function' ? W._supMhp(m) : N(m.mhp) || 1; };
  var healPick = function (p) { var best = null; healPool(p).forEach(function (m) { var mx = mhpOf(m); if (!(mx > 0)) return; var pc = hpOf(m) / mx; if (!best || pc < best.pct) best = { m: m, pct: pc }; }); return best; };
  var healAny = function (p, m, frac) {
    var amt = mhpOf(m) * frac, P0 = P();
    if (m === p || m === P0 || (P0 && (P0.allies || []).indexOf(m) >= 0)) return heal(m, amt);
    var b = hpOf(m); if (typeof W._supHeal === 'function') W._supHeal(m, Math.floor(amt)); else m.hp = Math.min(mhpOf(m), N(m.hp) + Math.floor(amt)); return hpOf(m) - b;
  };
  var areaHeal = function (p, frac) { [p].concat((p === P() ? (GiranPartyView.combatAllies(p)) : [])).forEach(function (a) { if (a && !a._downed && !a.dead) heal(a, N(a.mhp) * frac); }); };
  
  add('thunder', 'plasma2', { n: '\u7b49\u96e2\u5b50\u96fb\u5834', tier: '\u50b3\u8aaa', lv: 80, k: 'act', heal: 1, mp: 30, cd: 60, ctrl: true, desc: '\u89e3\u9664\u81ea\u5df1\u7684\u660f\u8ff7\u3001\u51cd\u7d50\u7b49\u63a7\u5236\uff0c\u56de\u5fa9 20% HP\uff0c5 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 -50%\uff1b\u660f\u8ff7\u4e2d\u4e5f\u80fd\u653e\u3002',
    can: function (p) { return controlled(p) || N(p.hp) < N(p.mhp) * 0.5; },
    run: function (p) { var z = p.statuses || {}; ['stun', 'freeze', 'stone', 'sleep', 'paralyze'].forEach(function (k) { if (z[k]) z[k] = 0; }); heal(p, N(p.mhp) * 0.2); st(p).buf.plasma = now() + 5; return true; },
    taken: function (p, dmg) { return buffOn(p, 'plasma') ? dmg * 0.5 : dmg; } });
  add('thunder', 'valkyrie', { n: '\u5973\u6b66\u795e', tier: '\u50b3\u8aaa', lv: 80, k: 'pas', desc: '\u62ff\u77db\u6642\u9396\u93c8\u9583\u5149\u518d\u591a\u6253 1 \u96bb\uff1b\u96f7\u96fb\u660f\u8ff7\u3001\u9396\u93c8\u9583\u5149\u7684\u50b7\u5bb3 +20%\uff0c\u653b\u64ca\u7121\u8996\u50b7\u5bb3\u6e1b\u514d 5\u3002',
    stat: function (p, d) { d.meleeHit += 5; } });
  add('thunder', 'flash2', { n: '\u96f7\u96fb\u4e00\u9583\uff08\u795e\u79d8\uff09', tier: '\u50b3\u8aaa', lv: 80, k: 'pas', desc: '\u96f7\u96fb\u4e00\u9583\u4f9d\u76ee\u6a19\u5931\u53bb\u7684 HP \u6bd4\u4f8b\u8ffd\u52a0\u6700\u591a 200% \u50b7\u5bb3\uff1b\u64ca\u6bba\u76ee\u6a19\u6642\u96f7\u96fb\u4e00\u9583\u51b7\u537b\u91cd\u7f6e\u3002' });
  add('thunder', 'overload2', { n: '\u8d85\u8f09\u5145\u80fd\uff08\u795e\u79d8\uff09', tier: '\u50b3\u8aaa', lv: 80, k: 'pas', desc: '\u8d85\u8f09\u5145\u80fd\u6301\u7e8c 10 \u2192 15 \u79d2\u3001\u7206\u64ca\u518d +5%\uff1b\u767c\u52d5\u6642\u96f7\u96fb\u660f\u8ff7\u51b7\u537b\u91cd\u7f6e\u3002' });
  add('thunder', 'tempest', { n: '\u66b4\u98a8\u96e8', tier: '\u795e\u8a71', lv: 90, k: 'act', mp: 50, cd: 30, desc: '\u5728\u5168\u5834\u6bcf\u96bb\u6575\u4eba\u8eab\u4e0a\u758a 1 \u5c64\u9583\u96fb\u6a19\u8a8c\uff0c\u4e26\u843d\u4e0b 3 \u9053\u96f7\uff0c\u5404\u9020\u6210 150% \u96f7\u64ca\u3002',
    run: function (p, t) { near(t, 8).forEach(function (x) { mark(p, x, 1); for (var i = 0; i < 3; i++) deal(p, x, 1.5, { magic: true, ele: 'wind', src: 'tempest', show: i === 0 }); }); return true; } });
  add('thunder', 'ragnarok', { n: '\u8af8\u795e\u9ec3\u660f', tier: '\u795e\u8a71', lv: 90, k: 'act', mp: 60, cd: 45, desc: '\u5c0d\u76ee\u6a19\u9020\u6210 600% \u96f7\u64ca\u4e26\u660f\u8ff7 3 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\uff1b\u5468\u570d 3 \u96bb\u6575\u4eba\u9677\u5165\u6050\u61fc\uff0c\u9020\u6210\u7684\u50b7\u5bb3 -20%\uff0c\u6301\u7e8c 8 \u79d2\u3002',
    run: function (p, t) { deal(p, t, 6.0, { magic: true, ele: 'wind', src: 'ragnarok' }); stun(p, t, 3); near(t, 4).slice(1).forEach(function (x) { deb(x, 'weak', 0.2, 8); }); return true; } });
  
  add('darkknight', 'mimic', { n: '\u8b8a\u5f62\u602a\u738b', tier: '\u50b3\u8aaa', lv: 80, k: 'buf', mp: 40, cd: 120, desc: '30 \u79d2\u5167\u653b\u901f +20%\uff1b\u653b\u64ca\u6709 12% \u6a5f\u7387\u767c\u51fa\u885d\u64ca\u6ce2\u6d6a\uff0c\u6253\u76ee\u6a19\u8207\u5468\u570d 2 \u96bb\u5404 200%\uff0c\u4e26\u56de\u5fa9\u9020\u6210\u50b7\u5bb3\u7684 10%\u3002',
    run: function (p) { st(p).buf.mimic = now() + 30; return true; }, stat: function (p, d) { if (buffOn(p, 'mimic')) d.atkSpdPct += 20; },
    hit: function (p, t) { if (buffOn(p, 'mimic') && chance(0.12)) { var sum = 0; near(t, 3).forEach(function (x) { sum += deal(p, x, 2.0, { magic: true, src: 'wave' }); }); heal(p, sum * 0.1); } } });
  add('darkknight', 'stun2', { n: '\u6697\u9ed1\u4e4b\u6688\uff08\u5fa9\u4ec7\u8005\uff09', tier: '\u50b3\u8aaa', lv: 80, k: 'pas', desc: '\u6697\u9ed1\u4e4b\u6688\u7684\u50b7\u5bb3\u6e1b\u514d\u4e0b\u964d 10% \u2192 20%\uff0c\u6301\u7e8c 6 \u2192 8 \u79d2\u3002' });
  add('darkknight', 'illusion', { n: '\u5e7b\u89ba', tier: '\u50b3\u8aaa', lv: 80, k: 'act', heal: 1, mp: 30, cd: 90, ctrl: true, desc: 'HP \u4f4e\u65bc 40% \u6642\u53ec\u559a\u5e7b\u5f71\u5206\u8eab\uff1a\u56de\u5fa9 25% HP\uff0c5 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 -60%\uff1b\u660f\u8ff7\u4e2d\u4e5f\u80fd\u653e\u3002',
    can: function (p) { return N(p.hp) < N(p.mhp) * 0.4; }, run: function (p) { heal(p, N(p.mhp) * 0.25); st(p).buf.phantom = now() + 5; return true; },
    taken: function (p, dmg) { return buffOn(p, 'phantom') ? dmg * 0.4 : dmg; } });
  add('darkknight', 'dk2', { n: '\u9ed1\u6697\u9a0e\u58eb\uff08\u5fa9\u4ec7\u8005\uff09', tier: '\u50b3\u8aaa', lv: 80, k: 'pas', desc: '\u9ed1\u6697\u9a0e\u58eb\u7684\u9b54\u6cd5\u8ffd\u52a0 ×2\uff1b\u653b\u901f +5%\u3002', stat: function (p, d) { d.atkSpdPct += 5; } });
  add('darkknight', 'calypso', { n: '\u5361\u5442\u666e\u7d22', tier: '\u795e\u8a71', lv: 90, k: 'act', mp: 60, cd: 40, desc: '\u53ec\u559a\u9695\u77f3\uff0c\u5c0d\u5168\u5834\u9020\u6210 500% \u6697\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\uff0c\u6575\u4eba 8 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 -15%\u3002',
    run: function (p, t) { near(t, 8).forEach(function (x) { deal(p, x, 5.0, { magic: true, src: 'calypso' }); deb(x, 'weak', 0.15, 8); }); return true; } });
  add('darkknight', 'myth_barrier', { n: '\u5fa9\u4ec7\u5c4f\u969c\uff08\u9ed1\u9b54\u738b\uff09', tier: '\u795e\u8a71', lv: 90, k: 'pas', desc: '\u5fa9\u4ec7\u5c4f\u969c\u8ff4\u907f\u7387\u518d +4%\uff0c\u5fa9\u4ec7\u4e4b\u528d\u50b7\u5bb3 ×2\uff1b\u8ff4\u907f\u6642 15% \u6a5f\u7387\u5c0d\u5468\u570d 2 \u96bb\u9020\u6210 150%\u3002',
    evade: function (p, m) { if (chance(0.15)) near(alive(m) ? m : target(), 2).forEach(function (x) { deal(p, x, 1.5, { magic: true, src: 'undead' }); }); } });
  
  add('paladin', 'stun3', { n: '\u795e\u8056\u885d\u6688\uff08\u9810\u8a00\uff09', tier: '\u50b3\u8aaa', lv: 80, k: 'pas', desc: '\u795e\u8056\u885d\u6688\u591a 1 \u79d2\uff1b\u6688\u4f4f\u7684\u76ee\u6a19\u53d7\u5230\u7684\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +15%\u3002' });
  add('paladin', 'chaser', { n: '\u795e\u8056\u8ffd\u8d95\u8005', tier: '\u50b3\u8aaa', lv: 80, k: 'act', mp: 25, cd: 20, desc: '\u77ac\u9593\u885d\u5411\u76ee\u6a19\uff0c\u9020\u6210 300% \u5149\u5c6c\u6027\u50b7\u5bb3\u4e26\u660f\u8ff7 1 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\u3002',
    run: function (p, t) { deal(p, t, 3.0, { magic: true, src: 'chaser', color: '#fef9c3' }); stun(p, t, 1); return true; } });
  add('paladin', 'recover2', { n: '\u795e\u8056\u56de\u5fa9\uff08\u9810\u8a00\uff09', tier: '\u50b3\u8aaa', lv: 80, k: 'pas', desc: '\u8ff4\u907f +5\uff1b\u795e\u8056\u56de\u5fa9\u51b7\u537b 3 \u2192 1.5 \u79d2\u3002', stat: function (p, d) { d.er += 5; } });
  add('paladin', 'ench3', { n: '\u9644\u9b54\u6b66\u5668\uff1a\u72c2\u8972 Lv3', tier: '\u50b3\u8aaa', lv: 80, iconName: '\u9644\u9b54\u6b66\u5668\uff1a\u72c2\u8972 Lv3', k: 'pas', desc: '\u9644\u9b54\u6b66\u5668\uff1a\u72c2\u8972 Lv1 \u7684\u6a5f\u7387 8% \u2192 15%\uff0c\u50b7\u5bb3 ×2\uff0c\u7121\u8996\u9b54\u9632\u3002' });
  add('paladin', 'sanction', { n: '\u795e\u8056\u5236\u88c1', tier: '\u795e\u8a71', lv: 90, k: 'act', mp: 60, cd: 40, desc: '\u53ec\u559a\u9b54\u6cd5\u9663\uff1a\u5168\u968a\u56de\u5fa9 20% HP\uff1b\u76ee\u6a19\u53d7\u5230 400% \u5149\u5c6c\u6027\u50b7\u5bb3\u4e26\u660f\u8ff7 2 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\u3002',
    run: function (p, t) { areaHeal(p, 0.2); deal(p, t, 4.0, { magic: true, src: 'sanction', color: '#fef9c3' }); stun(p, t, 2); return true; } });
  add('paladin', 'avatar', { n: '\u5316\u8eab', tier: '\u795e\u8a71', lv: 90, k: 'buf', mp: 50, cd: 120, desc: '30 \u79d2\u5167\u653b\u901f +15%\uff1b\u4e00\u822c\u653b\u64ca\u524a\u6e1b\u76ee\u6a19 MP\uff0c5% \u6a5f\u7387\u300c\u61f2\u7f70\u300d\u8b93\u76ee\u6a19\u660f\u8ff7 2 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\u3002',
    run: function (p) { st(p).buf.avatar = now() + 30; return true; }, stat: function (p, d) { if (buffOn(p, 'avatar')) d.atkSpdPct += 15; },
    hit: function (p, t) { if (!buffOn(p, 'avatar')) return; if (N(t.mp) > 0) t.mp = Math.max(0, N(t.mp) - 20); if (chance(0.05)) stun(p, t, 2); } });
  
  add('runeblade', 'flow', { n: '\u751f\u547d\u6d41', tier: '\u50b3\u8aaa', lv: 80, k: 'act', heal: 1, mp: 40, cd: 45, desc: '\u56de\u5fa9\u5168\u968a LFE×20 \u7684 HP\u3002', can: function (p) { return N(p.hp) < N(p.mhp) * 0.8; },
    run: function (p) { [p].concat(p === P() ? (GiranPartyView.combatAllies(p)) : []).forEach(function (a) { if (a && !a._downed) heal(a, LFE(p) * 20); }); return true; } });
  add('runeblade', 'illusion2', { n: '\u5e7b\u89ba\u53cd\u64ca\uff08\u50b3\u8aaa\uff09', tier: '\u50b3\u8aaa', lv: 80, k: 'pas', desc: '\u5e7b\u89ba\u53cd\u64ca\u7684\u50b7\u5bb3 200% \u2192 350%\u3002' });
  add('runeblade', 'burst2', { n: '\u7b26\u77f3\u7206\u88c2\uff08\u738b\u724c\uff09', tier: '\u50b3\u8aaa', lv: 80, k: 'pas', desc: '\u7b26\u77f3\u7206\u88c2\u7684\u50b7\u5bb3 ×1.6\u3002' });
  add('runeblade', 'master2', { n: '\u7b26\u77f3\u7cbe\u901a\uff08\u50b3\u8aaa\uff09', tier: '\u50b3\u8aaa', lv: 80, k: 'pas', desc: '\u7b26\u77f3\u7cbe\u901a\u7684\u8fd1\u8ddd\u96e2\u50b7\u5bb3\u6539\u6210 LFE÷6\uff1b\u653b\u64ca\u7121\u8996\u50b7\u5bb3\u6e1b\u514d 5\u3002',
    stat: function (p, d) { if (wpnFam(p) === '\u55ae\u624b\u528d') d.meleeDmg += Math.floor(LFE(p) / 6) - Math.floor(LFE(p) / 10); } });
  add('runeblade', 'dance', { n: '\u5200\u528d\u98db\u821e', tier: '\u795e\u8a71', lv: 90, k: 'act', mp: 50, cd: 35, desc: '\u9023\u65ac 6 \u4e0b\uff0c\u6bcf\u4e0b 100% + LFE×2\uff0c\u76ee\u6a19\u5b9a\u8eab 3 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\u3002',
    run: function (p, t) { for (var i = 0; i < 6; i++) deal(p, t, 1.0 + LFE(p) * 2 / Math.max(1, base(p)), { src: 'dance', show: i === 0 }); stun(p, t, 3); return true; } });
  add('runeblade', 'myth_strike', { n: '\u7b26\u77f3\u6253\u64ca\uff08\u795e\u8a71\uff09', tier: '\u795e\u8a71', lv: 90, k: 'pas', desc: '\u653b\u64ca\u6642 5% \u6a5f\u7387\u53ec\u559a\u7b26\u77f3\u9b54\u6cd5\u9663\uff0c\u5c0d\u5468\u570d 3 \u96bb\u9020\u6210 250% \u4e26\u660f\u8ff7 1 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\u3002',
    hit: function (p, t) { if (chance(0.05)) near(t, 3).forEach(function (x) { deal(p, x, 2.5, { magic: true, src: 'runecircle' }); stun(p, x, 1); }); } });
  
  add('berserker', 'outlaw', { n: '\u4ea1\u547d\u4e4b\u5f92', tier: '\u50b3\u8aaa', lv: 80, k: 'act', mp: 25, cd: 20, desc: '\u64f2\u51fa\u65a7\u982d\u628a\u76ee\u6a19\u62c9\u904e\u4f86\uff0c\u9020\u6210 300% \u50b7\u5bb3\uff1b\u76ee\u6a19 10 \u79d2\u5167\u53d7\u5230\u7684\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +15%\u3002',
    run: function (p, t) { deal(p, t, 3.0, { src: 'outlaw' }); deb(t, 'meleeVuln', 0.15, 10); return true; } });
  add('berserker', 'crisis', { n: '\u6cf0\u5766\uff1a\u5371\u6025', tier: '\u50b3\u8aaa', lv: 80, iconName: '\u6cf0\u5766\uff1a\u5371\u6025', k: 'pas', desc: '\u8fd1\u8ddd\u96e2\u7206\u64ca +5%\uff1b\u653b\u64ca\u6642 3% \u6a5f\u7387\u7c89\u788e\u8b77\u76fe\uff0c\u8ffd\u52a0 100% \u50b7\u5bb3\u3002',
    stat: function (p, d) { d.meleeCrit += 5; }, hit: function (p, t) { if (chance(0.03)) deal(p, t, 1.0, { src: 'shatter' }); } });
  add('berserker', 'gaia', { n: '\u84cb\u4e9e', tier: '\u50b3\u8aaa', lv: 80, k: 'act', heal: 1, mp: 30, cd: 60, ctrl: true, desc: 'HP \u4f4e\u65bc 50% \u6642\uff1a\u7acb\u5373\u56de\u5fa9 20% HP\uff0c\u4e4b\u5f8c 10 \u79d2\u6bcf\u79d2\u518d\u56de 2%\uff1b\u660f\u8ff7\u4e2d\u4e5f\u80fd\u653e\u3002',
    can: function (p) { return N(p.hp) < N(p.mhp) * 0.5; }, run: function (p) { heal(p, N(p.mhp) * 0.2); st(p).buf.gaia = now() + 10; return true; },
    tick: function (p) { var S = st(p); if (buffOn(p, 'gaia') && now() - N(S.cnt.gaiaAt) >= 1) { S.cnt.gaiaAt = now(); heal(p, N(p.mhp) * 0.02); } } });
  add('berserker', 'heart', { n: '\u71c3\u71d2\u4e4b\u5fc3', tier: '\u50b3\u8aaa', lv: 80, k: 'pas', desc: '\u53d7\u5230\u81f4\u547d\u50b7\u5bb3\u6642\u4fdd\u7559 1 HP\uff0c5 \u79d2\u5167\u4e0d\u6703\u5012\u4e0b\uff0c\u671f\u9593\u8fd1\u8ddd\u96e2\u50b7\u5bb3 + \u6700\u5927 HP \u7684 1%\uff08\u6bcf 120 \u79d2\u4e00\u6b21\uff09\u3002',
    taken: function (p, dmg) { var S = st(p); if (buffOn(p, 'heart')) return Math.min(dmg, Math.max(0, N(p.hp) - 1)); if (dmg >= N(p.hp) && N(S.cd.heart) <= now()) { S.cd.heart = now() + 120; S.buf.heart = now() + 5; pop(p, 'heart', '\u71c3\u71d2\u4e4b\u5fc3', '#f87171'); try { recomputeStats(); } catch (e) {} return Math.max(0, N(p.hp) - 1); } return dmg; },
    stat: function (p, d) { if (buffOn(p, 'heart')) d.meleeDmg += Math.floor(N(p.mhp) * 0.01); } });
  add('berserker', 'titanstun', { n: '\u6cf0\u5766\u4e4b\u6688', tier: '\u795e\u8a71', lv: 90, k: 'act', mp: 40, cd: 30, desc: '\u9020\u6210 400% \u50b7\u5bb3\u4e26\u660f\u8ff7 3 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\uff0c\u56de\u5fa9 10% HP\u3002',
    run: function (p, t) { deal(p, t, 4.0, { src: 'titanstun' }); stun(p, t, 3); heal(p, N(p.mhp) * 0.1); return true; } });
  add('berserker', 'golden', { n: '\u9ec3\u91d1\u76d4\u7532', tier: '\u795e\u8a71', lv: 90, k: 'buf', mp: 50, cd: 90, desc: '15 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 -40%\uff0c\u88ab\u6253\u6642\u53cd\u64ca 50% \u50b7\u5bb3\u3002',
    run: function (p) { st(p).buf.golden = now() + 15; return true; },
    taken: function (p, dmg, mob) { if (!buffOn(p, 'golden')) return dmg; if (alive(mob)) { var api = R(); if (api) api.damage(mob, Math.floor(dmg * 0.5), { actor: p, source: 'awk:golden', type: 'physical', origin: 'class', generated: true, direct: true, settle: true }); } return dmg * 0.6; } });

  
  var LABEL = { act: '\u4e3b\u52d5', pas: '\u88ab\u52d5', buf: '\u589e\u76ca' };
  var LEG_COST = ['afk_ts_contempt_earth', 'afk_ts_contempt_water', 'afk_ts_contempt_wind', 'afk_ts_contempt_fire', 'afk_ts_dark_stardust', 'afk_ts_dream_dust'].map(function (id) { return [id, 300]; });
  var MYTH_COST = [['afk_dim_xcrystal', 500], ['afk_rift_shard', 1000]];   
  var BOOK_P = function (lv) { return Math.round((5000 + lv * lv * 120) / 1000) * 1000; };
  Object.keys(SK).forEach(function (id) {
    var s = SK[id], c = CLS[s.cls];
    DB.skills[id] = { n: s.n, type: s.k === 'act' ? 'atk' : s.k === 'buf' ? 'buff' : 'passive', healSlot: !!s.heal, dmgType: 'physical',    
      label: LABEL[s.k], tier: 1, awAct: s.k !== 'pas', awCls: s.cls, awLv: s.lv, awTier: s.tier, mp: s.mp || 0, img: s.img,
      desc: s.desc + (s.k === 'act' ? '\uff08MP ' + s.mp + '\uff0c\u51b7\u537b ' + s.cd + ' \u79d2\uff0c\u81ea\u52d5\u65bd\u653e\uff09' : s.k === 'buf' ? '\uff08MP ' + s.mp + '\uff0c\u81ea\u52d5\u7dad\u6301\uff09' : '') };
    var bk = 'bk_aw_' + s.cls + '_' + s.key;
    DB.items[bk] = { type: 'skillbk', n: c.n + '\u6280\u80fd\u66f8(' + s.n + ')', p: s.tier === '\u4e00\u822c' ? BOOK_P(s.lv) : 0, sk: id, gachaWeight: 0, img: s.img, noShop: true,
      d: '\u89ba\u9192\u8077\u696d\u300c' + c.n + '\u300d\u7684' + s.tier + '\u6280\u80fd\u66f8\u3002' + ({ \u4e00\u822c: '\u5e2d\u7433\u795e\u6bbf\u7684\u89ba\u9192\u5c0e\u5e2b\u6709\u8ce3\u3002', \u82f1\u96c4: '\u7531\u738b\u6389\u843d\u3002', \u50b3\u8aaa: '\u7531\u738b\u6389\u843d\uff1b\u5b78\u7fd2\u6642\u53e6\u5916\u6d88\u8017\u8f49\u751f\u7528\u6642\u7a7a\u6750\u6599\u516d\u7a2e\u5404 300\u3002', \u795e\u8a71: '\u53ea\u6709\u6b21\u5143\u88c2\u7e2b\u96e3\u5ea6\u7684\u526f\u672c\u6703\u6389\u843d\uff1b\u5b78\u7fd2\u6642\u53e6\u5916\u6d88\u8017\u7570\u5316\u6b21\u5143\u7d50\u6676 500\u3001\u88c2\u7e2b\u788e\u5149 1,000\u3002' }[s.tier] || '') };
    if (s.tier === '\u50b3\u8aaa') DB.items[bk].awCost = LEG_COST; else if (s.tier === '\u795e\u8a71') DB.items[bk].awCost = MYTH_COST;
    s.book = bk;
  });
  try { if (typeof createBase !== 'undefined') Object.keys(CLS).forEach(function (k) { var a = CLS[k].start; createBase[k] = { str: a.str, dex: a.dex, con: a.con, int: a.int, wis: a.wis, cha: a.cha, pts: a.pts }; }); } catch (e) {}
  try { if (typeof ATK_AV_BY_CLS !== 'undefined') Object.keys(CLS).forEach(function (k) { ATK_AV_BY_CLS[k] = CLS[k].av[0]; }); } catch (e) {}
  try { if (typeof CLAN_CLASS_NAMES !== 'undefined') Object.keys(CLS).forEach(function (k) { if (!CLAN_CLASS_NAMES[k]) CLAN_CLASS_NAMES[k] = CLS[k].n; }); } catch (e) {}

  
  var HERO_DROP = {
    thunder: { flash: '\u51a5\u6cd5\u8ecd\u738b\u6d77\u9732\u62dc', overload: '\u5df4\u5217\u65af', guard: '\u51b0\u9b54', mark2: '\u51b0\u4e4b\u5973\u738b', bolt2: '\u4e0d\u6ec5\u7684\u5deb\u5996', chain2: '\u4e0d\u6b7b\u9ce5' },
    darkknight: { barrier: '\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b', eye: '\u5730\u7344\u7684\u9ed1\u8c79', hand: '\u6050\u6016\u7684\u5438\u8840\u9b3c', nether: '\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7', soul2: '\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e' },
    paladin: { unity: '\u5df4\u98a8\u7279', protect: '\u6b7b\u4ea1\u9a0e\u58eb', grace: '\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b', cross: '\u5e95\u6bd4\u65af \u963f\u52aa\u6bd4\u65af', stun2: '\u5e95\u6bd4\u65af \u8cc0\u6d1b\u65af', raid2: '\u6cd5\u4ee4\u8ecd\u738b\u857e\u96c5' },
    runeblade: { super: '\u8b8a\u5f62\u602a\u9996\u9818', trinity: '\u53e4\u4ee3\u5de8\u4eba', phalanx2: '\u51b7\u9177\u7684\u827e\u8389\u7d72', weapon2: '\u9577\u8001\uff0e\u742a\u5a1c', fly: '\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54' },
    berserker: { heavy: '\u9b54\u7378\u8ecd\u738b\u5df4\u862d\u5361', limit: '\u5580\u746a\u738b', bind: '\u5de8\u87fb\u5973\u7687', axes: '\u514b\u7279', body2: '\u58ae\u843d' }
  };
  var HERO_RATE = 2;   
  try {
    if (typeof MOB_DROPS !== 'undefined') Object.keys(HERO_DROP).forEach(function (c) { Object.keys(HERO_DROP[c]).forEach(function (k) { var boss = HERO_DROP[c][k], bk = 'bk_aw_' + c + '_' + k; if (!DB.items[bk]) return; var row = MOB_DROPS[boss] || (MOB_DROPS[boss] = []); if (!row.some(function (e) { return e[0] === bk; })) row.push([bk, HERO_RATE]); }); });
  } catch (e) { console.warn('[AFK-awaken] drops', e); }

  
  var LEG_DROP = {
    thunder: { plasma2: '\u6797\u5fb7\u62dc\u723e', valkyrie: '\u9577\u8001\uff0e\u6cf0\u746a\u65af', flash2: '\u9577\u8001\uff0e\u5b89\u8fea\u65af', overload2: '\u6797\u5fb7\u62dc\u723e' },
    darkknight: { mimic: '\u5409\u723e\u5854\u65af', stun2: '\u88ab\u4fb5\u8755\u7684\u72c2\u6012\u5b89\u5854\u745e\u65af', illusion: '\u9577\u8001\uff0e\u5df4\u5854\u65af', dk2: '\u5de8\u5927\u9ab7\u9acf' },
    paladin: { stun3: '\u6cd5\u5229\u6602', chaser: '\u9577\u8001\uff0e\u62c9\u66fc\u65af', recover2: '\u9577\u8001\uff0e\u5df4\u6d1b\u65af', ench3: '\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af' },
    runeblade: { flow: '\u9577\u8001\uff0e\u5df4\u9678\u5fb7', illusion2: '\u725b\u9b3c', burst2: '\u88ab\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af', master2: '\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u6bba\u751f\u77f3' },
    berserker: { outlaw: '\u5b89\u5854\u745e\u65af', crisis: '\u5df4\u62c9\u5361\u65af', gaia: '\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af', heart: '\u5df4\u62c9\u5361\u65af' }
  };
  try {
    if (typeof MOB_DROPS !== 'undefined') Object.keys(LEG_DROP).forEach(function (c) { Object.keys(LEG_DROP[c]).forEach(function (k) { var boss = LEG_DROP[c][k], bk = 'bk_aw_' + c + '_' + k; if (!DB.items[bk]) return; var row = MOB_DROPS[boss] || (MOB_DROPS[boss] = []); if (!row.some(function (e) { return e[0] === bk; })) row.push([bk, 1]); }); });
  } catch (e) {}
  
  var dexReg = function () {
    var X = W.AFK_DEX_EXTRA; if (!X || !X.acq) return;
    Object.keys(SK).forEach(function (id) {
      var sk = SK[id], bk = sk.book; if (!bk || !DB.items[bk] || X.acquire[bk]) return;
      if (sk.tier === '\u4e00\u822c') X.acq(bk, '\u5e2d\u7433\u795e\u6bbf\u300c\u89ba\u9192\u5c0e\u5e2b \u4f0a\u745f\u62c9\u300d\u8ca9\u552e\uff08' + (DB.items[bk].p || 0).toLocaleString() + ' \u91d1\u5e63\uff09\u3002');
      else if (sk.tier === '\u795e\u8a71') X.acq(bk, '\u6b21\u5143\u88c2\u7e2b\u96e3\u5ea6\u7684\u526f\u672c\uff08\u6b21\u5143\u88c2\u7e2b\u7684\u591a\u4eba\u526f\u672c\u3001\u55ae\u4eba\u526f\u672c\u7684\u6b21\u5143\u88c2\u7e2b\u96e3\u5ea6\uff09\uff1a\u738b\u5076\u723e\u6389\u3001\u4e00\u822c\u602a\u6975\u5c11\u6389\uff08\u89ba\u9192\u8077\u696d\u6389\u81ea\u5df1\u8077\u696d\u7684\u66f8\uff09\uff1b\u4e5f\u53ef\u4ee5\u5728\u89ba\u9192\u5c0e\u5e2b\u7528\u5931\u53bb\u5149\u8292\u7684\u89ba\u9192\u8077\u696d \u795e\u8a71\u6cd5\u8853\u66f8 10 \u672c\uff0b\u795e\u8a71\u6280\u80fd\u79d8\u7b08 1 \u672c\u514c\u63db\u3002\u5b78\u7fd2\u6642\u53e6\u5916\u6d88\u8017\u7570\u5316\u6b21\u5143\u7d50\u6676 500\u3001\u88c2\u7e2b\u788e\u5149 1,000\u3002');
      else if (sk.tier === '\u50b3\u8aaa') X.acq(bk, '\u7531\u738b\u6389\u843d\uff08\u898b\u6389\u843d\u67e5\u8a62\uff09\uff1b\u4e5f\u53ef\u4ee5\u5728\u89ba\u9192\u5c0e\u5e2b\u7528\u5931\u53bb\u5149\u8292\u7684\u89ba\u9192\u8077\u696d \u795e\u8a71\u6cd5\u8853\u66f8 10 \u672c\uff0b\u50b3\u8aaa\u6280\u80fd\u79d8\u7b08 1 \u672c\u514c\u63db\u3002\u5b78\u7fd2\u6642\u53e6\u5916\u6d88\u8017\u6642\u7a7a\u6750\u6599\u516d\u7a2e\u5404 300\u3002');
    });
  };
  if (document.readyState === 'complete') setTimeout(dexReg, 0); else W.addEventListener('load', dexReg);
  
  var MYTH_BOOKS = Object.keys(SK).filter(function (id) { return SK[id].tier === '\u795e\u8a71'; }).map(function (id) { return SK[id].book; });
  if (typeof W.killMob === 'function') {
    var oKillM = W.killMob;
    W.killMob = function (idx) {
      var m = typeof mapState !== 'undefined' && mapState.mobs ? mapState.mobs[idx] : null, was = !!(m && m._dead);
      var r = oKillM.apply(this, arguments);
      try {
        if (m && !was && m._dead && (m._rd || (m._solo && typeof W.__afkDimRiftOn === 'function' && W.__afkDimRiftOn())) && Math.random() < ((m.boss || m._rdBoss || m._nzBoss) ? 0.01 : 0.0001)) {
          var p = P(), pool = MYTH_BOOKS.filter(function (b) { return !isAw(p) || b.indexOf('bk_aw_' + p.cls + '_') === 0; });
          var bk = pool[Math.floor(Math.random() * pool.length)]; if (bk) { gainItem(bk, 1, true, true); sys('<span class="text-fuchsia-300 font-bold">\ud83c\udf00 \u526f\u672c\u6389\u843d\uff1a' + esc(DB.items[bk].n) + '</span>'); }
        }
      } catch (e) {}
      return r;
    };
  }
  
  var invCount = function (p, id) { return (p.inv || []).reduce(function (a, it) { return a + (it && it.id === id && !it.lock ? Math.max(1, N(it.cnt)) : 0); }, 0); };
  var invTake = function (p, id, n) { for (var j = p.inv.length - 1; j >= 0 && n > 0; j--) { var it = p.inv[j]; if (!it || it.id !== id || it.lock) continue; var q = Math.min(n, it.cnt || 1); it.cnt = (it.cnt || 1) - q; n -= q; if (it.cnt <= 0) p.inv.splice(j, 1); } };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uid) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid; }), d = it && DB.items[it.id];
      if (d && d.awCost && p) {
        if (p.skills && p.skills.indexOf(d.sk) >= 0) return oUse.apply(this, arguments);
        if (skillReqLv(DB.skills[d.sk], d.sk) == null || LV(p) < skillReqLv(DB.skills[d.sk], d.sk)) return oUse.apply(this, arguments);   
        try { var MW = W.__afkMatWh; if (MW && MW.on && MW.on()) d.awCost.forEach(function (x) { var lack = x[1] - invCount(p, x[0]); if (lack > 0) try { MW.pull(x[0], lack); } catch (e) {} }); } catch (e) {}
        var miss = d.awCost.filter(function (x) { return invCount(p, x[0]) < x[1]; }).map(function (x) { return ((DB.items[x[0]] || {}).n || x[0]) + ' ' + invCount(p, x[0]).toLocaleString() + '/' + x[1].toLocaleString(); });
        if (miss.length) { sys('<span class="text-amber-300">\u5b78\u7fd2\u300c' + esc(DB.skills[d.sk].n) + '\u300d\u9084\u7f3a\uff1a' + esc(miss.join('\u3001')) + '</span>'); return; }
        var before = (p.skills || []).length, r = oUse.apply(this, arguments);
        if ((p.skills || []).length > before) d.awCost.forEach(function (x) { invTake(p, x[0], x[1]); });
        return r;
      }
      return oUse.apply(this, arguments);
    };
  }

  
  var MAST = {
    thunder: {
      awt_mark: ['\u96f7\u96fb\u7cbe\u901a', 'top', '\u6a19\u8a8c 2 \u5c64\u89f8\u96fb\u3001\u89f8\u96fb\u66f4\u4e45\u3001\u89f8\u96fb\u7684\u6575\u4eba\u66f4\u75db', '\u9583\u96fb\u6a19\u8a8c\u758a 2 \u5c64\u5c31\u89f8\u96fb\uff08\u539f\u672c 3 \u5c64\uff09\uff1b\u89f8\u96fb\u6642\u9593 +1 \u79d2\uff1b\u89f8\u96fb\u4e2d\u7684\u6575\u4eba\u53d7\u5230\u4f60\u7684\u50b7\u5bb3 +15%\u3002'],
      awt_chain: ['\u9396\u93c8\u7cbe\u901a', 'left', '\u9396\u93c8\u9583\u5149\u66f4\u5e38\u767c\u52d5\u3001\u6253\u66f4\u591a\u96bb\uff0c\u6253\u89f8\u96fb\u7684\u66f4\u75db', '\u9396\u93c8\u9583\u5149\u591a\u6253 2 \u96bb\uff1b\u767c\u52d5\u6a5f\u7387 ×1.5\uff1b\u6253\u5230\u89f8\u96fb\u4e2d\u7684\u76ee\u6a19\u6642\u50b7\u5bb3 ×1.5\u3002'],
      awt_valk: ['\u5973\u6b66\u795e\u7cbe\u901a', 'right', '\u62ff\u77db\u653b\u901f +30%\u3001\u547d\u4e2d +10\uff0c\u96f7\u96fb\u4e00\u9583\u66f4\u5feb', '\u62ff\u77db\u6642\u653b\u901f\u518d +30%\uff08\u539f\u672c +15%\uff09\u3001\u8fd1\u8ddd\u96e2\u547d\u4e2d +10\uff1b\u96f7\u96fb\u4e00\u9583\u51b7\u537b -3 \u79d2\u3002'],
      awt_mag: ['\u96fb\u78c1\u7cbe\u901a', 'bottom', '\u6280\u80fd\u7701 30% MP\uff0c15% \u6a5f\u7387\u4e0d\u9032\u51b7\u537b', '\u96f7\u795e\u6280\u80fd\u7684 MP \u6d88\u8017 -30%\uff1b\u653e\u96f7\u795e\u4e3b\u52d5\u653b\u64ca\u6280\u80fd\u6642\u6709 15% \u6a5f\u7387\u4e0d\u9032\u51b7\u537b\u3002'] },
    berserker: {
      awb_axe: ['\u65a7\u7cbe\u901a', 'top', '\u93a7\u7532\u7a81\u8972 ×2 \u6a5f\u7387\u3001\u964d\u9632 10\u3001\u9806\u5288 1 \u96bb', '\u93a7\u7532\u7a81\u8972\u7684\u6a5f\u7387 ×2\uff1b\u964d\u9632 5 \u2192 10\uff1b\u7a81\u8972\u6642\u9806\u4fbf\u5288\u4e2d\u65c1\u908a 1 \u96bb\u9020\u6210 100% \u50b7\u5bb3\uff08\u5834\u4e0a\u53e6\u5916 1 \u96bb\uff09\u3002'],
      awb_spear: ['\u77db\u7cbe\u901a', 'left', '\u96d9\u91cd\u9748\u9b42\u9023\u6253 3 \u4e0b\u4e26\u5438\u8840\uff0c\u62ff\u77db\u653b\u901f +20%', '\u96d9\u91cd\u9748\u9b42\u6539\u6210\u9023\u6253 3 \u4e0b\uff0c\u6bcf\u4e0b\u56de\u5fa9\u50b7\u5bb3 2% \u7684 HP\uff1b\u62ff\u77db\u6642\u653b\u901f +20%\u3002'],
      awb_titan: ['\u6cf0\u5766\u7cbe\u901a', 'right', 'HP \u4f4e\u65bc 60% \u53d7\u50b7 -20\uff0c\u58d3\u529b\u66f4\u5feb\u53cd\u64ca', 'HP \u4f4e\u65bc 60% \u6642\u53d7\u5230\u7684\u50b7\u5bb3 -20\uff08\u539f\u672c\u4f4e\u65bc 40% \u6642 -10\uff09\uff1b\u58d3\u529b\u53cd\u64ca\u7684\u9580\u6abb\u5f9e\u6700\u5927 HP 30% \u964d\u5230 20%\u3002'],
      awb_blood: ['\u8840\u4e4b\u7cbe\u901a', 'bottom', '\u529b\u91cf\u4e4b\u8840\u5438\u8840 ×2\u3001\u653b\u901f +10%\u3001\u51b7\u537b 40 \u79d2', '\u529b\u91cf\u4e4b\u8840\u7684\u5438\u8840 ×2\uff1b\u529b\u91cf\u4e4b\u8840\u671f\u9593\u653b\u901f +10%\uff1b\u51b7\u537b 60 \u2192 40 \u79d2\u3002'] },
    paladin: {
      awp_stun: ['\u885d\u6688\u7cbe\u901a', 'top', '\u795e\u8056\u885d\u6688\u51b7\u537b -4 \u79d2\u3001\u660f\u8ff7 +1 \u79d2\u3001\u738b\u6613\u50b7 5 \u79d2', '\u795e\u8056\u885d\u6688\u51b7\u537b -4 \u79d2\uff1b\u660f\u8ff7\u6642\u9593 +1 \u79d2\uff1b\u6253\u738b\u6642\u7684\u6613\u50b7 3 \u2192 5 \u79d2\u3002'],
      awp_guard: ['\u5b88\u8b77\u7cbe\u901a', 'left', '\u795e\u8056\u4fdd\u8b77\u6e1b\u50b7 ×2\uff0c\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 -5%', '\u795e\u8056\u4fdd\u8b77\u7684\u6e1b\u50b7 ×2\uff1b\u81ea\u5df1\u548c\u5168\u968a\uff08\u542b\u50ad\u5175\uff09\u53d7\u5230\u7684\u50b7\u5bb3 -5%\u3002'],
      awp_raid: ['\u72c2\u8972\u7cbe\u901a', 'right', '\u795e\u8056\u72c2\u8972\u50b7\u5bb3 ×1.5\u3001\u6bcf 5 \u4e0b\u5224\u5b9a', '\u795e\u8056\u72c2\u8972\u7684\u50b7\u5bb3 ×1.5\uff1b\u6bcf\u653b\u64ca 5 \u6b21\u5c31\u5224\u5b9a\u4e00\u6b21\uff08\u539f\u672c 7 \u6b21\uff09\u3002'],
      awp_bless: ['\u795d\u798f\u7cbe\u901a', 'bottom', '\u5718\u7d50\u7d93\u9a57\u4e0a\u9650 18%\uff0c\u6069\u5178\u3001\u56de\u5fa9 +50%', '\u5718\u7d50\u7684\u7d93\u9a57\u52a0\u6210\u4e0a\u9650 12% \u2192 18%\uff1b\u795e\u8056\u6069\u5178\u3001\u795e\u8056\u56de\u5fa9\u7684\u56de\u5fa9\u91cf +50%\u3002'] },
    darkknight: {
      awk_rev: ['\u5fa9\u4ec7\u7cbe\u901a', 'top', '\u5c4f\u969c\u8ff4\u907f +4%\uff0c\u8ff4\u907f 3 \u6b21\u5c31\u653e\u5fa9\u4ec7\u4e4b\u528d', '\u5fa9\u4ec7\u5c4f\u969c\u7684\u8ff4\u907f\u7387 +4%\uff1b\u8ff4\u907f 3 \u6b21\u5c31\u653e\u51fa\u5fa9\u4ec7\u4e4b\u528d\uff08\u539f\u672c 5 \u6b21\uff09\u3002'],
      awk_wave: ['\u528d\u6c23\u7cbe\u901a', 'left', '\u528d\u6c23\u6253 3 \u96bb\u3001\u50b7\u5bb3 +30%', '\u6697\u9ed1\u4e4b\u528d\u7684\u528d\u6c23\u6253 3 \u96bb\uff08\u539f\u672c 1 \u96bb\uff09\uff1b\u528d\u6c23\u50b7\u5bb3 +30%\uff08\u5927\u7d55\u88e1\u7684\u528d\u6c23\u4e5f\u7b97\uff09\u3002'],
      awk_imp: ['\u4f7f\u9b54\u7cbe\u901a', 'right', '\u4f7f\u9b54\u6a5f\u7387 ×2\u3001\u50b7\u5bb3 300%\u3001\u5f97\u5230\u6642\u56de MP', '\u865b\u7a7a\u7684\u4f7f\u9b54\u51fa\u73fe\u6a5f\u7387 ×2\uff1b\u4f7f\u9b54\u50b7\u5bb3 200% \u2192 300%\uff1b\u6bcf\u5f97\u5230 1 \u96bb\u4f7f\u9b54\u56de\u5fa9 5% MP\u3002'],
      awk_dark: ['\u9ed1\u6697\u7cbe\u901a', 'bottom', '\u9ed1\u6697\u9a0e\u58eb\u9b54\u6cd5\u8ffd\u52a0 ×2\u3001\u7121\u8996\u4e00\u534a\u9b54\u9632', '\u9ed1\u6697\u9a0e\u58eb\u7684\u9b54\u6cd5\u8ffd\u52a0 ×2\uff1b\u9019\u500b\u8ffd\u52a0\u7121\u8996\u76ee\u6a19 50% \u9b54\u9632\u3002'] },
    runeblade: {
      awr_adapt: ['\u9069\u61c9\u7cbe\u901a', 'top', '\u653b\u64ca\u9069\u61c9\u6bcf 2 \u4e0b\u5347\u968e\uff0c\u63db\u76ee\u6a19\u7559\u4e00\u534a', '\u653b\u64ca\u9069\u61c9\u6bcf 2 \u4e0b\u5347\u4e00\u968e\uff08\u539f\u672c 3 \u4e0b\uff09\uff1b\u63db\u76ee\u6a19\u6642\u4fdd\u7559\u4e00\u534a\u7684\u968e\u6578\uff08\u539f\u672c\u6b78\u96f6\uff09\u3002'],
      awr_rune: ['\u7b26\u77f3\u7cbe\u901a', 'left', '\u7b26\u77f3\u7206\u88c2\u591a\u6253 1 \u6b21\u3001\u51b7\u537b 4 \u79d2\u3001\u56de\u8840', '\u7b26\u77f3\u7206\u88c2\u591a\u6253 1 \u6b21\uff1b\u51b7\u537b 5 \u2192 4 \u79d2\uff1b\u6bcf\u6b21\u7206\u88c2\u56de\u5fa9 LFE×1 \u7684 HP\u3002'],
      awr_ill: ['\u5e7b\u5f71\u7cbe\u901a', 'right', '\u8ff4\u907f 1 \u6b21\u5c31\u53cd\u64ca\u3001\u8ff4\u907f +5\u3001\u53cd\u64ca ×1.5', '\u8ff4\u907f 1 \u6b21\u5c31\u767c\u52d5\u5e7b\u89ba\u53cd\u64ca\uff08\u539f\u672c 2 \u6b21\uff09\uff1b\u8ff4\u907f +5\uff1b\u5e7b\u89ba\u53cd\u64ca\u50b7\u5bb3 ×1.5\u3002'],
      awr_life: ['\u751f\u547d\u7cbe\u901a', 'bottom', 'LFE +30%\u3001\u6700\u5927 HP + LFE×5', 'LFE +30%\uff08\u539f\u672c +20%\uff09\uff1b\u6700\u5927 HP \u589e\u52a0 LFE×5\u3002'] }
  };
  try {
    if (typeof MASTERY_DATA !== 'undefined') Object.keys(MAST).forEach(function (c) {
      var list = {}; Object.keys(MAST[c]).forEach(function (id) { var m = MAST[c][id]; list[id] = { n: m[0], pos: m[1], msg: m[2], d: m[3] }; });
      var first = Object.keys(SK).find(function (id) { return SK[id].cls === c; });
      MASTERY_DATA[c] = { logo: SK[first].img, boss: '\u98db\u9f8d', list: list };
    });
  } catch (e) { console.warn('[AFK-awaken] mastery', e); }
  H_TITAN = function (p, dmg) {   
    if (p.cls === 'berserker' && mast(p, 'awb_titan') && N(p.hp) < N(p.mhp) * 0.6) dmg = Math.max(0, dmg - 20);
    if (p.cls === 'paladin' && mast(p, 'awp_guard')) dmg *= 0.95;
    return dmg;
  };

  
  if (typeof W.skillReqLv === 'function') {
    var oReq = W.skillReqLv;
    W.skillReqLv = function (sk, id) {
      var p = P(); if (sk && sk.awCls) return p && p.cls === sk.awCls ? sk.awLv : undefined;
      if (isAw(p)) return KEEP[id] != null ? KEEP[id] : undefined;   
      return oReq.apply(this, arguments);
    };
  }
  
  if (typeof W.castSkillInner === 'function') {
    var oCast = W.castSkillInner;
    W.castSkillInner = function (id) {
      var sk = DB.skills[id]; if (!(sk && sk.awCls)) return oCast.apply(this, arguments);
      var p = P(); if (!p) return false;
      var r = castNow(p, id, null, true);
      if (r !== true && !AUTO_DEPTH && !(typeof _autoCastNow !== 'undefined' && _autoCastNow)) sys('<span class="text-slate-400">' + esc(sk.n) + '\uff1a' + esc(r) + '</span>');
      return r === true;
    };
  }
  
  
  var AUTO_DEPTH = 0;
  var hookAutoQuiet = function () {
    ['autoCastSpells', 'autoActions'].forEach(function (fn) {
      if (typeof W[fn] !== 'function' || W[fn]._awkQuiet) return;
      var o = W[fn];
      var f = function () { AUTO_DEPTH++; try { return o.apply(this, arguments); } finally { AUTO_DEPTH--; } };
      f._awkQuiet = true; W[fn] = f; try { (0, eval)(fn + ' = window.' + fn); } catch (e) {}
    });
  };
  hookAutoQuiet(); W.addEventListener('load', function () { setTimeout(hookAutoQuiet, 0); });
  var KEEP = { sk_sunlight: 1, sk_charm: 20 };   
  if (typeof W.classicSkillClassLabel === 'function') { var oLab = W.classicSkillClassLabel; W.classicSkillClassLabel = function () { var p = P(); return isAw(p) ? CLS[p.cls].n + '\u6280\u80fd' : oLab.apply(this, arguments); }; }
  if (typeof W.classicSkillIsClassSkill === 'function') { var oIs = W.classicSkillIsClassSkill; W.classicSkillIsClassSkill = function (sk) { var p = P(); if (isAw(p)) return !!(sk && sk.awCls === p.cls); return oIs.apply(this, arguments); }; }

  
  var asBase = function (p, fn) {   
    var c = p.cls, av = p.avatar; p.cls = CLS[c].base; if (p.awkAvatar) p.avatar = p.awkAvatar;
    try { return fn(); } finally { p.cls = c; p.avatar = av; }
  };
  if (typeof W.checkCanEquip === 'function') {
    var oCan = W.checkCanEquip;
    W.checkCanEquip = function (item) {
      var p = P(); if (!isAw(p) || !item) return oCan.apply(this, arguments);
      var self = this, args = arguments;
      var d0 = DB.items[item.id];
      if (p.cls === 'darkknight' && d0 && d0.type === 'wpn' && !d0.isArrow && /\u96d9\u5200|\u92fc\u722a/.test(fam(item.id))) return false;   
      if (asBase(p, function () { return oCan.apply(self, args); })) return true;
      var d = DB.items[item.id]; if (!d) return false;
      if (d.reqAvatar && d.reqAvatar !== p.awkAvatar) return false;
      if (d.type === 'wpn' && !d.isArrow) return WEAPONS[p.cls].indexOf(fam(item.id)) >= 0;
      if (d.armguard || d.slot === 'shield') return true;   
      return false;
    };
  }
  
  setInterval(function () {
    try {
      var p = P(); if (!p || p.cls !== 'darkknight' || !p.eq || !p.eq.wpn) return;
      if (!/\u96d9\u5200|\u92fc\u722a/.test(fam(p.eq.wpn.id) || '')) return;
      var n = (DB.items[p.eq.wpn.id] || {}).n || '';
      if (typeof unequipItem === 'function') unequipItem('wpn');
      if (typeof logSys === 'function') logSys('<span class="text-amber-300">\u6697\u9ed1\u9a0e\u58eb\u4e0d\u80fd\u4f7f\u7528\u96d9\u5200\u3001\u92fc\u722a\uff0c' + n + ' \u5df2\u5378\u4e0b\u653e\u56de\u80cc\u5305\u3002</span>');
    } catch (e) {}
  }, 5000);
  if (typeof W.effTwoHanded === 'function') {
    var oTwo = W.effTwoHanded;
    W.effTwoHanded = function (d, id) {
      var p = P(); if (p && p.cls === 'berserker' && learned(p, 'sk_aw_berserker_slayer') && d && d.type === 'wpn') { var f = fam(id || ''); if (f === '\u96d9\u624b\u920d\u5668' || f === '\u96d9\u624b\u77db') return false; }
      return oTwo.apply(this, arguments);
    };
  }

  
  
  var growth = function (p, d) {
    var c = CLS[p.cls], g = c.g, lv = LV(p);
    d.mr += (g.mr0 + Math.floor(lv / g.mr)) - (15 + Math.floor(lv / 8));
    d.ac += -Math.floor(lv / g.ac) + Math.floor(lv / 8);
    d.er += Math.floor(lv / g.er) - Math.floor(lv / 10);
    d.extraDmg += Math.floor(lv / g.xd); d.extraHit += Math.floor(lv / g.xh);
    try {
      var conInc = typeof getConGrowth === 'function' ? getConGrowth(d.con, p.cls) : 0, wisInc = typeof getWisGrowth === 'function' ? getWisGrowth(d.wis) : 0;
      var conMage = typeof getConGrowth === 'function' ? getConGrowth(d.con, 'mage') : 0;
      p.mhp += (g.hp0 - 12) + (lv - 1) * ((g.hpI + conInc) - (4.3 + conMage));
      p.mmp += (g.mp0 - 6) + (lv - 1) * (g.mpI - 4.5);
    } catch (e) {}
    if (p.cls === 'thunder' && typeof getStrMeleeDmg === 'function') {   
      d.meleeDmg += getStrMeleeDmg(d.int) - getStrMeleeDmg(d.str);
      if (typeof getStrMeleeHit === 'function') d.meleeHit += getStrMeleeHit(d.int) - getStrMeleeHit(d.str);
    }
    if (p.cls === 'darkknight' && typeof getStrMeleeHit === 'function') d.meleeCrit += Math.floor(Math.max(0, N(d.dex) - 12) / 6);   
    if (p.cls === 'paladin') { d.mpR += Math.floor(Math.max(0, N(d.wis) - 10) / 4); }
  };
  
  var mastStat = function (p, d) {
    var f = wpnFam(p), hp = 0;
    if (p.cls === 'thunder' && mast(p, 'awt_valk') && isSpear(f)) d.meleeHit += 10;
    if (p.cls === 'berserker' && mast(p, 'awb_spear') && isSpear(f)) d.atkSpdPct += 20;
    if (p.cls === 'berserker' && mast(p, 'awb_blood') && buffOn(p, 'blood')) d.atkSpdPct += 10;
    if (p.cls === 'runeblade' && mast(p, 'awr_ill')) d.er += 5;
    if (p.cls === 'runeblade' && mast(p, 'awr_life')) hp += Math.floor((N(d.con) + Math.floor(LV(p) / 5)) * 1.3 * modsMul('lfeMult', p)) * 5;
    return hp;
  };
  var passives = function (p, d) {
    var hp = 0;
    (p.skills || []).forEach(function (id) { var s = SK[id]; if (!s || s.cls !== p.cls) return; try { if (s.stat) s.stat(p, d, st(p)); if (s.hp) hp += s.hp(p); } catch (e) {} });
    if (has(p, 'berserker', 'body2')) hp += N(p.mhp) * 0.10;
    try { hp += mastStat(p, d); } catch (e) {}
    p.mhp += hp; hp = 0;
    var xhp = modsSum('stat', p, d); if (xhp > 0) p.mhp += xhp;   
  };
  if (typeof W.__afkOwnStats === 'function' || true) {
    var oOwn = W.__afkOwnStats;
    W.__afkOwnStats = function (p, d) {
      if (typeof oOwn === 'function') try { oOwn.apply(this, arguments); } catch (e) {}
      if (!isAw(p)) return;
      (p.skills || []).forEach(function (id) { var s = SK[id]; if (s && s.attr && s.cls === p.cls) try { s.attr(p, d); } catch (e) {} });
      if (p.cls === 'runeblade') d.int += Math.floor(LV(p) / 3);   
    };
  }
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var p0 = P(), hp0 = p0 ? N(p0.hp) : 0, mp0 = p0 ? N(p0.mp) : 0;   
      var r = oRe.apply(this, arguments), p = P();
      if (isAw(p) && !p.classicMode) {
        try { if (p === p0 && !p.dead) { p.hp = Math.max(N(p.hp), hp0); p.mp = Math.max(N(p.mp), mp0); } growth(p, p.d); passives(p, p.d); p.mhp = Math.max(1, p.mhp); p.mmp = Math.max(0, p.mmp); if (p.hp > p.mhp) p.hp = Math.floor(p.mhp); if (p.mp > p.mmp) p.mp = Math.floor(p.mmp); } catch (e) { console.warn('[AFK-awaken] stats', e); }
      }
      return r;
    };
  }
  
  var hookWeight = function () { var G = W.LineageGrowth; if (!G || typeof G.weight !== 'function' || hookWeight.done) return; hookWeight.done = true; var oW = G.weight; G.weight = function (p, v) { var r = oW.apply(this, arguments); return p && p.cls === 'runeblade' ? Math.floor(r * (1 + LV(p) / 1000)) : r; }; };
  hookWeight(); W.addEventListener('load', hookWeight);

  
  var isCrit = function (o) { return !!(o && (o.crit === true || (o.packet && o.packet.crit))); };
  var ownHit = function (o) { var src = String((o && o.source) || ''); return !/^awk:/.test(src) && (!o || !o.origin || o.origin === 'normal' || o.origin === 'main'); };
  var hookProc = function () {
    var H = W.__afkProc; if (!H || hookProc.done) return false; hookProc.done = true;
    H.on('dealt', function (actor, t, v, o) {
      if (!t || !(v > 0)) return v;
      var s = MOB.has(t) ? ms(t) : null, m = 1;
      if (s && s.vuln > now()) m *= VULN;                          
      if (s) { var vv = debV(t, 'vuln'); if (vv) m *= 1 + vv; var shk = debV(t, 'shockAll'); if (shk) m *= 1 + shk;     if ((o.kind === 'melee') && debV(t, 'meleeVuln')) m *= 1 + debV(t, 'meleeVuln'); if (debV(t, 'drDown') && o.kind !== 'magic') m *= 1 + debV(t, 'drDown'); }
      var p = actor;
      if (isAw(p) && mine(p)) {
        m *= modsMul('dealt', p, t, v, o);
        if (p.cls === 'paladin' && has(p, 'paladin', 'pray') && t.race && /\u4e0d\u6b7b|\u60e1\u9b54|\u9ed1\u6697/.test(String(t.race))) m *= 1.15;
        if (p.cls === 'darkknight' && has(p, 'darkknight', 'eye') && N(t.curHp) < N(t.mhp || t.hp) * 0.3 && o.kind === 'melee' && chance(0.15)) m *= 1.5;
        if (p.cls === 'runeblade' && has(p, 'runeblade', 'weapon2')) m *= 1 + N(st(p).cnt.adapt) * 0.01;
        if (p.cls === 'berserker' && has(p, 'berserker', 'heavy') && o.kind !== 'magic') m *= 1.04;
        if (buffOn(p, 'combo')) m *= 1 + N(st(p).cnt.combo) * 0.03;
        if (p.cls === 'thunder' && mast(p, 'awt_mark') && N(ms(t).shockUntil) > now()) m *= 1.15;   
        var out = v * m;
        if (o.kind === 'melee' && ownHit(o)) {
          var S0 = st(p); S0.panel = S0.panel ? S0.panel * 0.9 + v * 0.1 : v;
          if (p.cls === 'berserker' && buffOn(p, 'blood')) heal(p, out * (0.03 + wpnEn(p) * 0.003) * (mast(p, 'awb_blood') ? 2 : 1));
          if (p.cls === 'darkknight' && has(p, 'darkknight', 'soul2') && isCrit(o)) heal(p, out * 0.15);    
          modsRun('hit', p, t, out, o);
          (p.skills || []).forEach(function (id) { var s2 = SK[id]; if (s2 && s2.hit && s2.cls === p.cls) try { s2.hit(p, t, out, o, st(p)); } catch (e) { console.warn('[AFK-awaken] hit', id, e); } });
        }
        return out;
      }
      return v * m;
    });
    H.on('taken', function (ent, dmg, mob, kind) {
      if (mob && MOB.has(mob) && dmg > 0) { var wk = debV(mob, 'weak'); if (wk) dmg *= 1 - Math.min(0.6, wk); }
      try { var L = P(); if (L && ent && ent !== L && mine(ent) && dmg > 0 && isAw(L)) { if (typeof W.__awkTeamTaken === 'function') dmg *= W.__awkTeamTaken(L); if (L.cls === 'paladin' && mast(L, 'awp_guard')) dmg *= 0.95; } } catch (e) {}   
      var p = ent; if (!isAw(p) || !mine(p) || !(dmg > 0)) return dmg;
      dmg = modsChain('taken', p, dmg, mob, kind);
      if (H_TITAN) dmg = H_TITAN(p, dmg);
      (p.skills || []).forEach(function (id) { var s = SK[id]; if (s && s.taken && s.cls === p.cls) try { dmg = s.taken(p, dmg, mob, kind, st(p)); } catch (e) {} });
      return dmg;
    });
    H.on('evade', function (mob) { var p = P(); if (!isAw(p)) return; (p.skills || []).forEach(function (id) { var s = SK[id]; if (s && s.evade && s.cls === p.cls) try { s.evade(p, mob, st(p)); } catch (e) {} }); });
    H.on('kill', function (mob) { var p = P(); if (!isAw(p)) return; (p.skills || []).forEach(function (id) { var s = SK[id]; if (s && s.kill && s.cls === p.cls) try { s.kill(p, mob, st(p)); } catch (e) {} }); });
    H.on('potion', function (def, est) { var p = P(); if (p && p.cls === 'berserker' && has(p, 'berserker', 'potion') && chance(0.2)) { heal(p, N(est)); pop(p, 'dpot', '\u96d9\u91cd\u85e5\u6c34', '#86efac'); } if (p && p.cls === 'paladin' && buffOn(p, 'grace')) heal(p, N(est) * 0.3); });
    H.on('tick', tick);
    return true;
  };
  var controlled = function (p) { var z = p.st || p.statuses || {}; return ['stun', 'freeze', 'stone', 'sleep', 'paralyze', 'paralysis'].some(function (k) { return N(z[k]) > 0; }); };
  var silenced = function (p) { var z = p.st || p.statuses || {}; return N(z.magicseal) > 0 || N(z.silence) > 0; };
  var ACT_ORDER = null;
  var tick = function () {
    var me = P(); if (!me || me.classicMode) return;
    var M = W.__afkAwkMerc;
    [me].concat(me.allies || []).forEach(function (p) {
      
      
      var sw = !!(p && p !== me && p._awkSw && M && M.back && M.swap);
      if (sw) M.back(p);
      try {
        if (!isAw(p) || p.dead || p._downed) return;
        tickOne(p, p === me);
      } catch (e) { console.warn('[AFK-awaken] tick', e); } finally { if (sw) M.swap(p); }
    });
  };
  var tickOne = function (p, isMe) {
    var S = st(p);
    
    
    var pick = (!isMe && p._atkSkill && SK[p._atkSkill] && SK[p._atkSkill].cls === p.cls && SK[p._atkSkill].run) ? p._atkSkill : '';
    (p.skills || []).forEach(function (id) { var s = SK[id]; if (s && s.tick && s.cls === p.cls) try { s.tick(p, S); } catch (e) {} });
    modsRun('tick', p, S, isMe);
    if (S.dirty && isMe) { S.dirty = false; try { recomputeStats(); } catch (e) {} }
    var inFight = W.__afkProc && W.__afkProc.inCombat ? W.__afkProc.inCombat() : true;
    if (!inFight || now() - S.lastCast < 1.2) return;
    var t = target(); if (!t) return;
    if (!ACT_ORDER) ACT_ORDER = Object.keys(SK).filter(function (id) { return SK[id].run; }).sort(function (a, b) { return SK[b].lv - SK[a].lv; });
    if (pick && castNow(p, pick, t, false) === true) return;
    var auto = p.awkAuto || {};
    for (var i = 0; i < ACT_ORDER.length; i++) {
      var id = ACT_ORDER[i]; if (SK[id].cls !== p.cls) continue;
      var ov = (!isMe && p._autoBuff && Object.prototype.hasOwnProperty.call(p._autoBuff, id)) ? !!p._autoBuff[id] : null;   
      if (ov === null && !isMe && SK[id].k === 'buf' && typeof _mercAutoOn === 'function') { try { ov = !!_mercAutoOn(p, id); } catch (e) {} }   
      if (ov === false || (ov === null && auto[id] === false)) continue;
      if (castNow(p, id, t, false) === true) break;
    }
  };
  var BUFKEY = { armor: 'tarmor', barrier: 'barrier', blood: 'blood' };
  
  var castNow = function (p, id, t, manual) {
    var s = SK[id], S = st(p); if (!s || !s.run || s.cls !== p.cls) return '\u4e0d\u662f\u4f60\u7684\u6280\u80fd';
    if (!learned(p, id)) return '\u9084\u6c92\u5b78\u6703';
    if (N(S.cd[id]) > now()) return '\u51b7\u537b\u4e2d\uff08' + Math.ceil(N(S.cd[id]) - now()) + ' \u79d2\uff09';
    if ((controlled(p) || silenced(p)) && !s.ctrl) return '\u76ee\u524d\u7121\u6cd5\u65bd\u653e';
    if (s.k === 'buf' && s.key && S.buf[BUFKEY[s.key]] > now() && !manual) return '\u6548\u679c\u9084\u5728';
    if (s.can && !s.can(p)) return '\u689d\u4ef6\u4e0d\u7b26\uff08\u6b66\u5668\u6216\u526f\u624b\uff09';
    t = t || target(); if (!t && s.k === 'act' && !s.ctrl) return '\u6c92\u6709\u76ee\u6a19';
    var cost = Math.ceil(N(s.mp) * (p.cls === 'thunder' && mast(p, 'awt_mag') ? 0.7 : 1)); if (N(p.mp) < cost) return 'MP \u4e0d\u8db3';
    var ok = false; try { ok = s.run(p, t, S); } catch (e) { console.warn('[AFK-awaken] cast', id, e); }
    if (!ok) return '\u689d\u4ef6\u4e0d\u7b26';
    p.mp = Math.max(0, N(p.mp) - cost);
    var cd = N(s.cd); if (p.cls === 'runeblade' && has(p, 'runeblade', 'fly') && /stun/.test(s.key)) cd = Math.max(1, cd - 2);
    if (p.cls === 'paladin' && s.key === 'stun' && mast(p, 'awp_stun')) cd = Math.max(1, cd - 4);
    if (p.cls === 'thunder' && s.key === 'flash' && mast(p, 'awt_valk')) cd = Math.max(1, cd - 3);
    if (p.cls === 'berserker' && s.key === 'blood' && mast(p, 'awb_blood')) cd = Math.max(1, cd - 20);
    if (p.cls === 'runeblade' && s.key === 'burst' && mast(p, 'awr_rune')) cd = Math.max(1, cd - 1);
    var cdm = modsChainCd(p, s, cd); if (cdm > 0) cd = cdm;
    if (p.cls === 'thunder' && s.k === 'act' && mast(p, 'awt_mag') && chance(0.15)) { cd = 0; pop(p, 'mag', '\u96fb\u78c1\u7cbe\u901a\uff1a\u4e0d\u9032\u51b7\u537b', '#93c5fd'); }
    S.cd[id] = now() + cd; S.lastCast = now();
    if (s.k === 'buf') { try { p.buffs = p.buffs || {}; p.buffs[id] = Math.round(N(s.cd) * 10); if (p === P()) recomputeStats(); } catch (e) {} }
    pop(p, 'cast', s.n, '#fde68a');
    return true;
  };
  if (!hookProc()) W.addEventListener('load', hookProc);

  
  if (typeof W.procWeaponSpell === 'function') {
    var oPWS = W.procWeaponSpell;
    W.procWeaponSpell = function (t, sp, en) {
      var r = oPWS.apply(this, arguments), p = P();
      try { if (p && p.cls === 'thunder' && has(p, 'thunder', 'potential') && sp && sp.ele === 'wind' && !procWeaponSpell.inside) { procWeaponSpell.inside = true; near(t, 3).slice(1).forEach(function (x) { deal(p, x, 0.8, { magic: true, ele: 'wind', src: 'potential', show: false }); }); } } catch (e) {} finally { procWeaponSpell.inside = false; }
      return r;
    };
  }
  
  W.__awkExpMult = function () { var p = P(); if (!p || p.cls !== 'paladin' || !has(p, 'paladin', 'unity')) return 1; var n = (p.allies || []).filter(function (a) { return a && !a._downed; }).length; return 1 + Math.min((mast(p, 'awp_bless') ? 0.18 : 0.12) + N(modsSum('unityAdd', p)), 0.05 + n * 0.0175);     };
  if (typeof W.partyExpBonusPct === 'function') { var oPE = W.partyExpBonusPct; W.partyExpBonusPct = function () { var r = oPE.apply(this, arguments); return r + Math.round((W.__awkExpMult() - 1) * 1000) / 10; }; }

  
  var ANIM = { berserker: 'berserker', paladin: 'holy', darkknight: 'dark', runeblade: 'spell', thunder: 'thunder' };
  var animVar = function (p) {
    var g = /\u5973|\u516c\u4e3b/.test(String(p.awkAvatar || p.avatar || '')) ? 'f' : 'm', v = ANIM[p.cls] + '_' + g;
    if (p.cls === 'thunder') v += isSpear(wpnFam(p)) ? '_spear' : '_swordshield';
    return v;
  };
  var hookAnim = function () {
    if (typeof W._classForm !== 'function' || W._classForm._awk || (W.LineageArtRevert && !W.LineageArtRevert.keepAwaken)) return;    
    var o = W._classForm;
    var f = function (p, allyGrp, morphPfx) {
      if (!morphPfx && isAw(p)) {
        var v = 'awk_' + animVar(p), dir = (p._faceD != null ? p._faceD : 2);
        var sfx = typeof _animDirSfx === 'function' ? _animDirSfx(dir, true) : '', folder = v + sfx;
        return { key: 'class:' + folder + ':main', domKey: 'class:' + v + ':main', base: 'assets/classanim/' + encodeURIComponent(folder) + '/', wpn: 'main' };
      }
      return o.apply(this, arguments);
    };
    f._awk = true; W._classForm = f; try { (0, eval)('_classForm = window._classForm'); } catch (e) {}
  };
  hookAnim(); W.addEventListener('load', hookAnim);
  
  
  var morphed = function (a) { try { if (a && (a._setPoly || (a.buffs && a.buffs.poly > 0 && a.poly))) return true; return typeof W._actorMorphName === 'function' && !!W._actorMorphName(a); } catch (e) { return false; } };
  var hookForm = function () {
    if (typeof W._actorBattleForm !== 'function' || W._actorBattleForm._awk) return;
    var o = W._actorBattleForm;
    var f = function (actor, allyGrp) { if (isAw(actor) && !morphed(actor) && typeof W._classForm === 'function') { try { var cf = W._classForm(actor, !!allyGrp); if (cf) return cf; } catch (e) {} } return o.apply(this, arguments); };
    f._awk = true; W._actorBattleForm = f; try { (0, eval)('_actorBattleForm = window._actorBattleForm'); } catch (e) {}
  };
  hookForm(); W.addEventListener('load', function () { setTimeout(hookForm, 0); });
  
  var AWK_SC = W.LineageArtRevert && !W.LineageArtRevert.keepAwaken ? 1 : 0.53, AWK_FOOT = 26;    
  var fitAwk = function (el, actor) {
    if (!el) return;
    var on = false;
    try { var f = W._actorBattleForm(actor, false); on = !!(f && /^class:awk_/.test(String(f.domKey || f.key || ''))); } catch (e) {}
    var v = on ? 'calc(var(--afk-bvs, 1) * ' + AWK_SC + ')' : '';
    if (el.style.scale !== v) { el.style.scale = v; el.style.transformOrigin = on ? ('50% ' + (1 - AWK_FOOT) + 'px') : ''; }
  };
  var hookFit = function () {
    ['_playerMorphApply', '_allySpritesApply'].forEach(function (fn) {
      if (typeof W[fn] !== 'function' || W[fn]._awkFit) return;
      var o = W[fn];
      var f = function () {
        var r = o.apply(this, arguments);
        try {
          if (fn === '_playerMorphApply') { var ps = (0, eval)('typeof _pmState!=="undefined"?_pmState:null'); if (ps && ps.el) fitAwk(ps.el, P()); }
          else {
            var ss = (0, eval)('typeof _allySpriteStates!=="undefined"?_allySpriteStates:null'), pl = P(), al = (pl && pl.allies) || null;
            if (ss) for (var k in ss) { var st = ss[k]; if (!st || !st.el) continue; var who = null; if (al) for (var i = 0; i < al.length; i++) if (al[i] && String(al[i]._slot) === k) { who = al[i]; break; } if (who) fitAwk(st.el, who); }
          }
        } catch (e) {}
        return r;
      };
      f._awkFit = true; W[fn] = f; try { (0, eval)(fn + ' = window.' + fn); } catch (e) {}
    });
  };
  hookFit(); W.addEventListener('load', function () { setTimeout(hookFit, 0); });

  
  var PORT = {};
  var portrait = function (p) {
    var name = (/\u5973|\u516c\u4e3b/.test(String(p.awkAvatar || p.avatar || '')) ? '\u5973' : '\u7537') + CLS[p.cls].n, url = 'assets/character/' + name + '.webp';
    if (PORT[url] === undefined) { PORT[url] = null; var im = new Image(); im.onload = function () { PORT[url] = true; applyPort(); }; im.onerror = function () { PORT[url] = false; }; im.src = url; }
    return PORT[url] ? url : null;
  };
  
  var applyPort = function () {
    var p = P();
    try { if (isAw(p) && !p.afkFace) { var u = portrait(p); if (u) { var sp = document.getElementById('status-panel'), v = "url(\"" + u + "\")"; if (sp && sp.style.backgroundImage !== v) sp.style.backgroundImage = v; var lm = document.getElementById('lm-portrait'); if (lm && lm.getAttribute('src') !== u) lm.setAttribute('src', u); } } } catch (e) {}
  };
  ['_updateUIImpl', 'updateUI'].forEach(function (fn) {
    if (typeof W[fn] !== 'function') return;
    var o = W[fn];
    W[fn] = function () { var r = o.apply(this, arguments); applyPort(); return r; };
    try { (0, eval)(fn + ' = window.' + fn); } catch (e) {}
  });

  
  try {
    if (typeof CREATION_CLASS_ANIM_FRAMES !== 'undefined') Object.keys(CLS).forEach(function (c) { ['m', 'f'].forEach(function (g) { CREATION_CLASS_ANIM_FRAMES['aw_' + c + '_' + g] = [0, 71]; }); });
    if (typeof W.loadStartKeyFromSummary === 'function') {
      var oKey = W.loadStartKeyFromSummary;
      W.loadStartKeyFromSummary = function (sum) { if (sum && CLS[sum.rawCls]) return 'aw_' + sum.rawCls + '_' + (/\u5973|\u516c\u4e3b/.test(String(sum.avatar || '')) ? 'f' : 'm'); return oKey.apply(this, arguments); };
      (0, eval)('loadStartKeyFromSummary = window.loadStartKeyFromSummary');
    }
    
    if (typeof W.loadFrameSrc === 'function') {
      var oSrc = W.loadFrameSrc;
      W.loadFrameSrc = function (key) { var u = oSrc.apply(this, arguments); return /^aw_/.test(String(key)) ? u + '?v=vid1114d' : u; };
      (0, eval)('loadFrameSrc = window.loadFrameSrc');
    }
  } catch (e) {}

  
  var NPC_ID = 'npc_afk_awaken', TOWN = 'town_sherine', SPR_KEY = 'awaken';   
  try {
    var npc = { id: NPC_ID, n: '\u89ba\u9192\u5c0e\u5e2b \u4f0a\u745f\u62c9', title: '\u8077\u696d\u89ba\u9192', type: 'quest', classicHide: true,
      d: '\u5b88\u8457\u5e2d\u7433\u795e\u6bbf\u6df1\u8655\u7684\u53e4\u8001\u796d\u58c7\u3002\u5979\u8aaa\uff0c\u4e09\u6bb5\u8f2a\u8ff4\u7684\u9b42\u9b44\u758a\u5728\u4e00\u8d77\uff0c\u5c31\u80fd\u8b93\u4e00\u500b\u8077\u696d\u9192\u4f86\uff0c\u6210\u70ba\u53e6\u4e00\u7a2e\u5b58\u5728\u3002' };
    var L = W.__afkLore; if (L && L.addNpc) L.addNpc(TOWN, npc, SPR_KEY, null); else if (DB.towns && DB.towns[TOWN]) DB.towns[TOWN].npcs.push(npc);
    if (typeof NPC_SPR !== 'undefined') NPC_SPR.awaken = Object.assign({ g: 'awaken', f: 1 }, NPC_SPR.awaken, { shadow: false });
    if (typeof NPC_SPR_FIXED !== 'undefined') NPC_SPR_FIXED[NPC_ID] = SPR_KEY;
  } catch (e) {}

  var need = function (p) { var b = p.cls; return [0, 0, 0, 0, 0].map(function (r) { return { cls: b, rebirth: r, level: 100 }; }); };   
  var pickSouls = function (p, v) {
    var used = {}, out = [];
    need(p).forEach(function (q) {
      var s = (v.souls || []).find(function (x) { return !used[x.id] && x.cls === q.cls && N(x.rebirth) === q.rebirth && N(x.level) >= q.level && !!x.classic === !!p.classicMode; });
      if (s) used[s.id] = true; out.push(s || null);
    });
    return out;
  };
  var gate = function (p) {
    if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
    if (p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u8077\u696d\u89ba\u9192\u3002';
    if (isAw(p)) return '\u5df2\u7d93\u89ba\u9192\u4e86\u3002';
    if (!BY_BASE[p.cls]) return BASE_N[p.cls] + '\u76ee\u524d\u6c92\u6709\u89ba\u9192\u8077\u696d\u3002';
    if (p.dead) return '\u6b7b\u4ea1\u6642\u4e0d\u80fd\u89ba\u9192\u3002';
    if ((p.allies || []).length) return '\u8acb\u5148\u89e3\u9664\u6240\u6709\u50ad\u5175\u50f1\u7528\u3002';

    return '';
  };
  var awaken = function () {
    var p = P(), g = gate(p); if (g) return Promise.reject(Error(g));
    var LC = W.LineageClasses; if (!LC || !LC.commit) return Promise.reject(Error('\u9b42\u9b44\u7c3f\u9084\u6c92\u6e96\u5099\u597d\uff0c\u8acb\u91cd\u65b0\u6574\u7406\u3002'));
    var to = BY_BASE[p.cls], C = CLS[to];
    return LC.commit('\u8077\u696d\u89ba\u9192\uff1a' + C.n, function (q, v) {
      var souls = pickSouls(q, v); if (souls.some(function (s) { return !s; })) throw Error('\u9b42\u9b44\u4e0d\u8db3\uff1a\u9700\u8981' + BASE_N[q.cls] + ' 0 \u8f49 Lv100 \u9b42\u9b44 5 \u9846\u3002');
      var ids = souls.map(function (s) { return s.id; });
      v.souls = v.souls.filter(function (s) { return ids.indexOf(s.id) < 0; }); ids.forEach(function (id) { v.spent[id] = Date.now(); }); v.revision = N(v.revision) + 1;
      var female = /\u5973|\u516c\u4e3b/.test(String(q.avatar || ''));
      q.awkFrom = q.cls; q.awkAvatar = q.avatar; q.awkAt = Date.now();
      q.cls = to; q.avatar = C.av[female ? 1 : 0];
      var a = C.start; q.base = { str: a.str, dex: a.dex, con: a.con, int: a.int, wis: a.wis, cha: a.cha }; q.base[a.put] += a.pts;
      q.alloc = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
      q.lv = 1; q.exp = 0; q.rebirth = 0; q.rebirthHpKeep = 0; q.rebirthMpKeep = 0;
      if (q.afkFinal) { q.afkFinalPreAwk = q.afkFinal; q.afkFinal = null; }   
      q.skills = (q.skills || []).filter(function (x) { return KEEP[x] != null; }); q.mastery = null; q.classPath = null; q.afkEvo = null; q.afkSkillUp = null; q.md = null; q.masteries = null;
      if (q.config) { q.config.selAtkSkill = ''; q.config.selHealSkill = ''; } q.elfEle = null; q.summon = null; q.buffs = q.buffs || {}; q.growth = null;   
      return { player: q, vault: v };
    }).then(function (rec) {
      
      var doc = null; try { doc = JSON.parse(saveStateJson()); } catch (e) {}
      try { if (typeof loadGame === 'function' && typeof currentSlot !== 'undefined') loadGame(currentSlot); } catch (e) { console.warn('[AFK-awaken] reload', e); }
      sys('<span class="text-amber-300 font-bold">\u2728 \u89ba\u9192\u6210\u529f\uff01\u4f60\u6210\u70ba\u4e86\u300c' + C.n + '\u300d\u3002\u7b49\u7d1a\u56de\u5230 1\uff0c\u91cd\u65b0\u958b\u59cb\u5427\u3002</span>');
      return rec;
    });
  };
  
  var fixFinal = function () {
    try {
      var p = P(); if (!p || !isAw(p) || p.classicMode || N(p.rebirth) > 0) return;
      var r = p.afkFinal; if (!r || typeof r !== 'object' || r.pending) return;
      if (N(r.at) && N(p.awkAt) && N(r.at) > N(p.awkAt)) return;   
      p.afkFinalPreAwk = r; p.afkFinal = null;
      sys('<span class="text-amber-300">\u89ba\u9192\u5f8c\u91cd\u65b0\u958b\u59cb\uff1a\u6b7b\u4ea1\u5973\u795e\u7684\u4e00\u8f49\u6311\u6230\u8981\u518d\u6253\u4e00\u6b21\uff08\u89ba\u9192\u524d\u7684\u7d00\u9304\u5df2\u6e05\u9664\uff09\u3002</span>');
      try { calcStats(); updateUI(); saveGame(); } catch (e) {}
    } catch (e) {}
  };
  setInterval(fixFinal, 3000);
  
  var hookCaps = function () {
    ['__afkAllocCap', '__afkAttrCap'].forEach(function (k) {
      var o = W[k]; if (typeof o !== 'function' || o.__afkAwk) return;
      var f = function () { var p = P(); if (p && isAw(p) && !p.classicMode) return Math.max(200, N(o.apply(this, arguments))); return o.apply(this, arguments); };
      f.__afkAwk = true; W[k] = f;
    });
  };
  hookCaps(); W.addEventListener('load', function () { hookCaps(); setTimeout(hookCaps, 2000); });
  W.__afkAwaken = { CLS: CLS, SK: SK, HERO_DROP: HERO_DROP, LEG_DROP: LEG_DROP, MAST: MAST, awaken: awaken, gate: gate, pickSouls: pickSouls, st: st, ms: ms, isAw: isAw, VULN: VULN,
    MODS: MODS, api: { cast: castNow, isCrit: isCrit, deal: deal, stun: stun, heal: heal, near: near, target: target, has: has, learned: learned, base: base, buffOn: buffOn, deb: deb, debV: debV, now: now, pop: pop, LV: LV, LFE: LFE, mast: mast, alive: alive, wpnFam: wpnFam, offEn: offEn, hasOff: hasOff, mine: mine, areaHeal: areaHeal, invCount: invCount, invTake: invTake, need: need, BASE_N: BASE_N, P: P, esc: esc, sys: sys, render: function () { if (ui.box) render(ui.box); } },
    tabs: [] };

  
  var ui = { tab: 'awaken', msg: '', err: '' };
  var XT = function () { return (W.__afkAwaken && W.__afkAwaken.tabs) || []; };
  var TEST = W.__FB5_TEST_BUILD === true;   
  var gm = function (act, arg) {
    var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
    if (act === 'souls') {
      var v = W.LineageClasses.vault(), base = isAw(p) ? CLS[p.cls].base : p.cls, n = 0;
      (isAw(p) ? [0, 1, 2] : [0, 0, 0, 0, 0]).forEach(function (r, ix) {
        if (!isAw(p) && pickSouls({ cls: base, classicMode: p.classicMode }, v)[ix]) return;
        if (isAw(p) && (v.souls || []).some(function (x) { return x.cls === base && N(x.rebirth) === r; })) return;
        if (v.souls.length >= 8) return;
        var id = 'gm-' + Date.now() + '-' + ix, idt = 'gm|' + id;
        v.sealed[idt] = id; v.souls.push({ id: id, identity: idt, name: '\u6e2c\u8a66\u9b42\u9b44' + r + '\u8f49', cls: base, level: 100, rebirth: r, classic: !!p.classicMode, sealedAt: Date.now(), sourceSlot: 0 }); n++;
      });
      v.revision = N(v.revision) + 1; localStorage.setItem(W.LineageClasses.KEY, JSON.stringify(v));
      return '\u88dc\u4e86 ' + n + ' \u9846\u6e2c\u8a66\u9b42\u9b44\uff08' + BASE_N[base] + '\uff09\u3002' + (v.souls.length >= 8 ? '\u9b42\u9b44\u7c3f\u6eff\u4e86\u7684\u8a71\u5148\u89e3\u9664\u4e00\u4e9b\u3002' : '');
    }
    if (act === 'lv' || act === 'gold') {   
      var lv = N(arg);
      return W.LineageClasses.commit('\u6e2c\u8a66\u5de5\u5177\uff1a' + (act === 'lv' ? '\u7b49\u7d1a ' + lv : '\u91d1\u5e63'), function (q) {
        if (act === 'gold') q.gold = N(q.gold) + 100000000;
        else { q.lv = lv; q.exp = 0; var spent = 0; Object.keys(q.alloc || {}).forEach(function (k) { spent += N(q.alloc[k]); }); q.bonus = Math.max(0, Math.max(0, lv - 49) - spent); }
        return { player: q };
      }).then(function () { try { loadGame(currentSlot); } catch (e) {} var r = P(); try { calcStats(); r.hp = r.mhp; r.mp = r.mmp; } catch (e) {} return act === 'lv' ? '\u7b49\u7d1a\u8a2d\u70ba ' + lv + '\uff08\u53ef\u5206\u914d\u9ede\u6578 ' + r.bonus + '\uff09\u3002' : '\u91d1\u5e63 +1 \u5104\u3002'; });
    }
    if (act === 'learn') { if (!isAw(p)) return '\u8981\u5148\u89ba\u9192\u3002'; var c = 0; Object.keys(SK).forEach(function (id) { if (SK[id].cls === p.cls && p.skills.indexOf(id) < 0) { p.skills.push(id); c++; } }); calcStats(); try { renderTabs(); renderSkillSelects(); } catch (e) {} return '\u5b78\u6703 ' + c + ' \u500b\u6280\u80fd\u3002'; }
    if (act === 'books') { var cls = isAw(p) ? p.cls : BY_BASE[p.cls]; if (!cls) return '\u9019\u500b\u8077\u696d\u6c92\u6709\u89ba\u9192\u3002'; Object.keys(SK).forEach(function (id) { if (SK[id].cls === cls) gainItem(SK[id].book, 1); }); return '\u7d66\u4e86' + CLS[cls].n + '\u7684\u5168\u90e8\u6280\u80fd\u66f8\u3002'; }
    if (act === 'full') { calcStats(); p.hp = p.mhp; p.mp = p.mmp; return 'HP\u3001MP \u56de\u6eff\u3002'; }
    if (act === 'unaw') { return '\u8981\u53d6\u6d88\u89ba\u9192\uff0c\u8acb\u5728\u6e2c\u8a66\u7248\u91cd\u65b0\u532f\u5165\u5099\u4efd\u3002'; }
    return '';
  };
  var render = function (box) {
    if (!box) return; var K = W.__afkNpcKit; if (K && K.css) K.css();
    if (!document.getElementById('afk-awk-css')) { var cs = document.createElement('style'); cs.id = 'afk-awk-css'; cs.textContent = '#afk-awk .ax-filter button{cursor:pointer}#afk-awk .ax-filter button.on{background:#854d0e!important;border-color:#f59e0b!important;color:#fef3c7!important;font-weight:700}#afk-awk .ax-filter button:not(.on):hover{background:#334155}'; document.head.appendChild(cs); }
    
    var p = P();
    if (!isAw(p) && (ui.tab === 'books' || ui.tab === 'auto')) ui.tab = 'awaken';   
    var h = '<div class="afk-ax" id="afk-awk"><p class="ax-lore">\u300c\u4e09\u6bb5\u8f2a\u8ff4\u7684\u9b42\u9b44\u758a\u5728\u4e00\u8d77\uff0c\u5c31\u80fd\u8b93\u4e00\u500b\u8077\u696d\u9192\u4f86\u3002\u300d</p>';
    h += '<div class="ax-filter">' + [['awaken', '\u8077\u696d\u89ba\u9192']].concat(isAw(p) ? [['books', '\u6280\u80fd\u66f8'], ['auto', '\u81ea\u52d5\u65bd\u653e']] : []).concat(XT().filter(function (x) { return !x.show || x.show(p); }).map(function (x) { return [x.id, x.label]; })).concat(TEST ? [['gm', '\u6e2c\u8a66\u5de5\u5177']] : []).map(function (x) { return '<button type="button" data-aw-tab="' + x[0] + '"' + (ui.tab === x[0] ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>';
    if (ui.tab === 'awaken') {
      h += '<div class="ax-h">\u53ef\u4ee5\u89ba\u9192\u7684\u8077\u696d</div>';
      Object.keys(CLS).forEach(function (k) { var c = CLS[k]; h += '<div class="ax-row' + (p && p.cls === c.base ? '' : ' off') + '"><div class="ax-main"><div><div class="ax-name">' + esc(BASE_N[c.base]) + ' \u2192 ' + esc(c.n) + '</div><div class="ax-desc">\u4e3b\u8981\u5c6c\u6027\uff1a' + esc(c.main) + '\uff1b\u80fd\u62ff\uff1a' + esc(WEAPONS[k].join('\u3001')) + '\u3001\u76fe\u3001\u81c2\u7532\uff08\u672c\u8077\u88dd\u5099\u4e5f\u80fd\u7a7f\uff09</div></div></div></div>'; });
      var g = gate(p);
      if (!g) {
        var v = null, souls = []; try { v = W.LineageClasses.vault(); souls = pickSouls(p, v); } catch (e) { g = e.message; }
        h += '<div class="ax-h">\u9700\u8981\u7684\u9b42\u9b44\uff08\u9b42\u9b44\u7c3f\uff09</div>';
        need(p).forEach(function (q, i) { var s = souls[i]; h += '<div class="ax-desc">' + esc(BASE_N[q.cls]) + ' ' + q.rebirth + ' \u8f49 Lv100\uff1a' + (s ? '<span class="ok">\u2714 ' + esc(s.name) + '\uff08Lv' + s.level + '\uff09</span>' : '<span class="no">\u2718 \u6c92\u6709</span>') + '</div>'; });
        h += '<div class="ax-note">\u89ba\u9192\u5f8c\uff1a\u7b49\u7d1a\u56de\u5230 1\u30010 \u8f49\uff0c\u672c\u8077\u6280\u80fd\u3001\u9b54\u6cd5\uff08\u65e5\u5149\u8853\u3001\u8ff7\u9b45\u8853\u4fdd\u7559\uff09\u3001\u7cbe\u901a\u3001\u8077\u696d\u9032\u5316\u3001\u6280\u80fd\u5f37\u5316\uff08\u8587\u723e\u5a1c\u7684\u4e09\u500b\u968e\u6bb5\uff09\u3001\u5929\u8ce6\u8207\u5dd4\u5cf0\u5168\u90e8\u79fb\u9664\uff1b\u80cc\u5305\u8207\u88dd\u5099\u4fdd\u7559\u3002\u4e94\u9846\u9b42\u9b44\u6703\u7528\u6389\u3002\u9019\u500b\u89d2\u8272\u5982\u679c\u6b63\u88ab\u5225\u4eba\u50f1\u7528\u70ba\u50ad\u5175\uff0c\u6703\u4ee5\u89ba\u9192\u5f8c\u7684\u6a23\u5b50\u51fa\u6230\uff08\u7b2c\u4e00\u671f\u50ad\u5175\u9084\u6c92\u6709\u89ba\u9192\u6280\u80fd\uff09\u3002</div>';
        var ready = souls.length === 5 && souls.every(Boolean);
        h += '<div class="ax-act" style="margin-top:8px"><button type="button" data-aw-go="1"' + (ready ? '' : ' disabled') + '>' + (ui.arm ? '\u518d\u6309\u4e00\u6b21\u78ba\u8a8d\u89ba\u9192\u6210\u300c' + esc(CLS[BY_BASE[p.cls]].n) + '\u300d' : '\u89ba\u9192\u6210\u300c' + esc(CLS[BY_BASE[p.cls]].n) + '\u300d') + '</button></div>';
      }
      if (g) h += '<div class="ax-err">' + esc(g) + '</div>';
    } else if (XT().some(function (x) { return x.id === ui.tab; })) {
      try { h += XT().find(function (x) { return x.id === ui.tab; }).render(p); } catch (er) { h += '<div class="ax-err">' + esc(er.message) + '</div>'; }
    } else if (ui.tab === 'auto') {
      var au = p.awkAuto || {};
      h += '<div class="ax-h">\u81ea\u52d5\u65bd\u653e\uff08\u6253\u52fe\u7684\u4e3b\u52d5\u3001\u589e\u76ca\u6280\u80fd\u5728\u6230\u9b25\u4e2d\u81ea\u52d5\u653e\uff09</div><div class="ax-note">\u4e5f\u53ef\u4ee5\u653e\u9032 F5\uff5eF12 \u71b1\u9375\u624b\u52d5\u6309\uff0c\u6216\u5728\u6280\u80fd\u8a2d\u5b9a\u9078\u6210\u300c\u653b\u64ca\u6280\u80fd\u300d\u3002</div>';
      Object.keys(SK).filter(function (id) { return SK[id].cls === p.cls && SK[id].run && learned(p, id); }).sort(function (a, b) { return SK[a].lv - SK[b].lv; }).forEach(function (id) {
        var s = SK[id]; h += '<label class="ax-row" style="cursor:pointer"><div class="ax-main"><div class="ax-ico sm"><img src="' + esc(s.img) + '"></div><div><div class="ax-name">' + esc(s.n) + '</div><div class="ax-note">MP ' + s.mp + '\uff0c\u51b7\u537b ' + s.cd + ' \u79d2</div></div></div><input type="checkbox" data-aw-auto="' + esc(id) + '"' + (au[id] === false ? '' : ' checked') + ' style="width:20px;height:20px"></label>';
      });
    } else if (ui.tab === 'gm') {
      h += '<div class="ax-h">\u6e2c\u8a66\u5de5\u5177\uff08\u53ea\u6709\u672c\u6a5f\u6e2c\u8a66\u7248\u6709\uff09</div><div class="ax-act" style="flex-wrap:wrap;gap:6px">'
        + '<button type="button" data-aw-gm="souls">\u88dc\u9b42\u9b44</button><button type="button" data-aw-gm="books">\u7d66\u5168\u90e8\u6280\u80fd\u66f8</button><button type="button" data-aw-gm="learn">\u5b78\u6703\u5168\u90e8\u6280\u80fd</button>'
        + [1, 30, 50, 60, 70, 80, 100].map(function (l) { return '<button type="button" data-aw-gm="lv" data-aw-arg="' + l + '">\u7b49\u7d1a ' + l + '</button>'; }).join('')
        + '<button type="button" data-aw-gm="gold">\u91d1\u5e63 +1 \u5104</button><button type="button" data-aw-gm="full">HP\uff0fMP \u56de\u6eff</button></div>'
        + '<div class="ax-note">\u88dc\u9b42\u9b44\u5f8c\u56de\u300c\u8077\u696d\u89ba\u9192\u300d\u5206\u9801\u5c31\u80fd\u89ba\u9192\u3002\u8a2d\u7b49\u7d1a\u6703\u628a\u7d93\u9a57\u6b78\u96f6\uff0cLv50 \u4ee5\u4e0a\u7d66\u5c0d\u61c9\u7684\u53ef\u5206\u914d\u9ede\u6578\u3002</div>';
    } else {
      var cls = isAw(p) ? p.cls : BY_BASE[p && p.cls] || 'thunder';
      h += '<div class="ax-h">' + esc(CLS[cls].n) + '\u7684\u4e00\u822c\u6280\u80fd\u66f8</div>';
      Object.keys(SK).filter(function (id) { return SK[id].cls === cls && SK[id].tier === '\u4e00\u822c'; }).sort(function (a, b) { return SK[a].lv - SK[b].lv; }).forEach(function (id) {
        var s = SK[id], it = DB.items[s.book], got = learned(p, id);
        h += '<div class="ax-row"><div class="ax-main"><div class="ax-ico"><img src="' + esc(s.img) + '"></div><div><div class="ax-name">' + esc(s.n) + ' <span class="ax-note">Lv' + s.lv + '\u30fb' + esc({ act: '\u4e3b\u52d5', pas: '\u88ab\u52d5', buf: '\u589e\u76ca' }[s.k]) + '</span></div><div class="ax-desc">' + esc(s.desc) + '</div></div></div><div class="ax-act">' + (got ? '<span class="ok">\u5df2\u5b78\u6703</span>' : '<button type="button" data-aw-buy="' + esc(s.book) + '">' + it.p.toLocaleString() + ' \u91d1\u5e63</button>') + '</div></div>';
      });
      h += '<div class="ax-h">\u82f1\u96c4\u6280\u80fd\u66f8\uff08\u738b\u6389\u843d\uff09</div>';
      Object.keys(HERO_DROP[cls]).forEach(function (k) { var s = SK['sk_aw_' + cls + '_' + k]; if (s) h += '<div class="ax-desc">' + esc(s.n) + '\uff08Lv' + s.lv + '\uff09\uff1a' + esc(HERO_DROP[cls][k]) + '</div>'; });
      h += '<div class="ax-h">\u50b3\u8aaa\u6280\u80fd\u66f8\uff08Lv80 \u4ee5\u4e0a\u7684\u738b\u6389\u843d\uff1b\u5b78\u7fd2\u53e6\u5916\u6d88\u8017\u6642\u7a7a\u6750\u6599\u516d\u7a2e\u5404 300\uff09</div>';
      Object.keys(LEG_DROP[cls]).forEach(function (k) { var s = SK['sk_aw_' + cls + '_' + k]; if (s) h += '<div class="ax-desc">' + esc(s.n) + '\uff08Lv' + s.lv + '\uff09\uff1a' + esc(LEG_DROP[cls][k]) + (learned(p, s.id) ? ' <span class="ok">\u5df2\u5b78\u6703</span>' : '') + '</div>'; });
      h += '<div class="ax-h">\u795e\u8a71\u6280\u80fd\u66f8\uff08\u53ea\u6709\u6b21\u5143\u88c2\u7e2b\u96e3\u5ea6\u7684\u526f\u672c\u6703\u6389\uff1b\u5b78\u7fd2\u53e6\u5916\u6d88\u8017\u7570\u5316\u6b21\u5143\u7d50\u6676 500\u3001\u88c2\u7e2b\u788e\u5149 1,000\uff09</div>';
      Object.keys(SK).filter(function (id) { return SK[id].cls === cls && SK[id].tier === '\u795e\u8a71'; }).forEach(function (id) { var s = SK[id]; h += '<div class="ax-desc">' + esc(s.n) + '\uff08Lv' + s.lv + '\uff09\uff1a' + esc(s.desc) + (learned(p, id) ? ' <span class="ok">\u5df2\u5b78\u6703</span>' : '') + '</div>'; });
    }
    h += '<div class="ax-err">' + esc(ui.err) + '</div><div class="ax-msg">' + esc(ui.msg) + '</div></div>';
    box.innerHTML = (W.__afkDmgLabel && W.__afkDmgLabel.html ? W.__afkDmgLabel.html(h) : h); ui.box = box;   
  };
  var hook = function () {
    var K = W.__afkNpcKit;
    if (K && K.hookNpc) K.hookNpc(NPC_ID, '\u89ba\u9192\u5c0e\u5e2b \u4f0a\u745f\u62c9', '\u8077\u696d\u89ba\u9192', render);
  };
  if (W.__afkNpcKit) hook(); else W.addEventListener('load', hook);
  document.addEventListener('click', function (e) {
    var cb = e.target.closest && e.target.closest('[data-aw-auto]');
    if (cb && ui.box && ui.box.contains(cb)) { var pp = P(); if (pp) { pp.awkAuto = pp.awkAuto || {}; var aid = cb.getAttribute('data-aw-auto'); setTimeout(function () { if (cb.checked) delete pp.awkAuto[aid]; else pp.awkAuto[aid] = false; try { saveGame(); } catch (er) {} }, 0); } return; }
    var xb = e.target.closest && e.target.closest('[data-aw-x]');
    if (xb && ui.box && ui.box.contains(xb)) {
      e.preventDefault(); ui.err = ''; ui.msg = '';
      var tb = XT().find(function (x) { return x.id === ui.tab; });
      var done2 = function (m) { if (m && m.err) ui.err = m.err; else ui.msg = m || ''; try { updateUI(); saveGame(); } catch (er) {} render(ui.box); };
      try { var rr = tb && tb.click(xb.getAttribute('data-aw-x'), xb.getAttribute('data-aw-arg'), xb); if (rr && rr.then) rr.then(done2, function (er) { ui.err = er.message || String(er); render(ui.box); }); else done2(rr); } catch (er) { ui.err = er.message; render(ui.box); }
      return;
    }
    var b = e.target.closest && e.target.closest('[data-aw-tab],[data-aw-go],[data-aw-buy],[data-aw-gm]'); if (!b || !ui.box || !ui.box.contains(b)) return;
    e.preventDefault(); ui.err = ''; ui.msg = '';
    if (b.hasAttribute('data-aw-tab')) { ui.tab = b.getAttribute('data-aw-tab'); ui.arm = false; render(ui.box); return; }
    if (b.hasAttribute('data-aw-gm') && TEST) {
      var done = function (m) { ui.msg = m; try { updateUI(); saveGame(); } catch (er) {} render(ui.box); };
      try { var r = gm(b.getAttribute('data-aw-gm'), b.getAttribute('data-aw-arg')); if (r && r.then) { ui.msg = '\u8655\u7406\u4e2d\u2026'; render(ui.box); r.then(done, function (er) { ui.err = er.message || String(er); render(ui.box); }); } else done(r); } catch (er) { ui.err = er.message; render(ui.box); }
      return;
    }
    if (b.hasAttribute('data-aw-buy')) {
      var id = b.getAttribute('data-aw-buy'), it = DB.items[id], p = P();
      if (!p || !it) return;
      
      var bsk = it.sk && SK[it.sk];
      if (!isAw(p) || !bsk || bsk.book !== id || bsk.cls !== p.cls || bsk.tier !== '\u4e00\u822c' || !(N(it.p) > 0)) { ui.err = '\u9019\u88e1\u53ea\u8ce3\u4f60\u89ba\u9192\u8077\u696d\u7684\u4e00\u822c\u6280\u80fd\u66f8\u3002'; render(ui.box); return; }
      if (N(p.gold) < N(it.p)) { ui.err = '\u91d1\u5e63\u4e0d\u8db3\u3002'; render(ui.box); return; }
      p.gold -= it.p; try { gainItem(id, 1); } catch (er) {}
      ui.msg = '\u8cb7\u4e86\u300c' + it.n + '\u300d\uff0c\u5728\u80cc\u5305\u88e1\u4f7f\u7528\u5c31\u80fd\u5b78\u6703\u3002'; try { updateUI(); } catch (er) {} render(ui.box); return;
    }
    if (b.hasAttribute('data-aw-go')) {
      if (!ui.arm) { ui.arm = true; render(ui.box); setTimeout(function () { ui.arm = false; }, 5000); return; }
      ui.arm = false; b.disabled = true;
      awaken().then(function () { ui.msg = '\u89ba\u9192\u5b8c\u6210\u3002'; render(ui.box); }, function (er) { ui.err = er.message || String(er); render(ui.box); });
    }
  }, true);
})();

}catch(e){try{console.error("[pack] afk-awaken.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
