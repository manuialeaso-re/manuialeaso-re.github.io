

(function (W) {
  'use strict';
  var C = W.LineageSherineCore, SD = W.__afkSherineDream;
  if (!C || !SD) return;
  var N = function (x) { return Number(x) || 0; };
  var MIRROR = 'afk_rd_mirror', CRYSTAL = 'afk_dim_crystal';
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var OLD = C.D.legacy.map(function (x) { return x.name; });
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  
  var HALF = {
    '\u7d05\u7345': { t: '\u984d\u5916\u50b7\u5bb3 +25\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +15\u3001\u50b7\u5bb3\u6e1b\u514d +25\u3001\u6700\u7d42\u50b7\u5bb3 +15%', s: { extraDmg: 25, extraMp: 15, dr: 25 }, out: { all: 1.15 } },
    '\u767d\u9ce5': { t: '\u984d\u5916\u547d\u4e2d +25\u3001\u9b45\u529b +15\u3001\u9020\u6210\u7684\u50b7\u5bb3 +9%', s: { extraHit: 25, cha: 15 }, out: { all: 1.09 } },
    '\u9435\u885b': { t: 'AC \u221215\u3001\u50b7\u5bb3\u6e1b\u514d +15\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u221222%', s: { ac: -15, dr: 15 }, taken: 0.78 },
    '\u9e97\u4eba': { t: '\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +15\u3001\u8fd1\u8ddd\u96e2\u547d\u4e2d +15\u3001\u8fd1\u8ddd\u96e2\u7206\u64ca\u7387 +7%\u3001\u8fd1\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3 +15%\u3001\u8fd1\u8ddd\u96e2\u50b7\u5bb3 ×1.125', s: { meleeDmg: 15, meleeHit: 15, meleeCrit: 7, meleeCritDmg: 15 }, out: { melee: 1.125 } },
    '\u75be\u98a8': { t: '\u9060\u8ddd\u96e2\u50b7\u5bb3 +15\u3001\u9060\u8ddd\u96e2\u547d\u4e2d +15\u3001\u9060\u8ddd\u96e2\u7206\u64ca\u7387 +7%\u3001\u9060\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3 +15%\u3001\u9060\u8ddd\u96e2\u50b7\u5bb3 ×1.15', s: { rangedDmg: 15, rangedHit: 15, rangedCrit: 7, rangedCritDmg: 15 }, out: { ranged: 1.15 } },
    '\u6708\u5149': { t: '\u984d\u5916\u50b7\u5bb3 +10\u3001\u984d\u5916\u547d\u4e2d +15\u3001\u8ff4\u907f +10\u3001\u9b54\u9632 +50\u3001\u9020\u6210\u7684\u50b7\u5bb3 +7.5%', s: { extraDmg: 10, extraHit: 15, er: 10, mr: 50 }, out: { all: 1.075 } },
    '\u5b78\u5f92': { t: 'MP \u81ea\u7136\u6062\u5fa9 +25\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +30\u3001\u9b54\u6cd5\u7206\u64ca\u7387 +7%\u3001\u9b54\u6cd5\u50b7\u5bb3 ×1.1', s: { mpR: 25, extraMp: 30, magicCrit: 7 }, out: { magic: 1.1 } },
    '\u9b54\u5973': { t: '\u9b54\u6cd5\u50b7\u5bb3 +15\u3001\u56db\u5c6c\u6027\u6297\u6027 +50\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +25\u3001\u9b54\u6cd5\u50b7\u5bb3 ×1.15', s: { magicDmg: 15, resFire: 50, resWater: 50, resWind: 50, resEarth: 50, extraMp: 25 }, out: { magic: 1.15 } },
    '\u6697\u5f71': { t: '\u984d\u5916\u50b7\u5bb3 +35\u3001\u8fd1\u8ddd\u96e2\u7206\u64ca\u7387 +5%\u3001\u8fd1\u8ddd\u96e2\u50b7\u5bb3 ×1.15', s: { extraDmg: 35, meleeCrit: 5 }, out: { melee: 1.15 } },
    '\u5e7b\u89ba': { t: '\u9b54\u6cd5\u50b7\u5bb3 +10\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +25\u3001\u9b54\u6cd5\u50b7\u5bb3 ×1.15', s: { magicDmg: 10, extraMp: 25 }, out: { magic: 1.15 } },
    '\u9f8d\u8840': { t: '\u7269\u7406\u50b7\u5bb3\u7684 2.5% \u8f49\u6210 HP\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u221210%\u3001\u9020\u6210\u7684\u50b7\u5bb3 +12.5%', leech: 0.025, taken: 0.9, out: { all: 1.125 } },
    '\u72c2\u6012': { t: '\u6700\u5927 HP +2500 \u518d +25%\u3001\u9020\u6210\u7684\u50b7\u5bb3 +7.5%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22126%', hp: 2500, hpPct: 1.25, out: { all: 1.075 }, taken: 0.94 }
  };
  var fullText = function (g) { var D = SD.DREAM && SD.DREAM[g]; return D ? [2, 3, 5].map(function (n) { return n + ' \u4ef6\uff1a' + D[n].t; }).join('\uff1b') : ''; };

  
  var tree = function (p) { try { return W.LineageClassCore && W.LineageClassCore.tree(p); } catch (e) { return null; } };
  var isAw = function (p) { try { return !!(W.__afkAwaken && W.__afkAwaken.isAw(p)); } catch (e) { return false; } };
  var KIND = {
    half: { n: '\u820a\u7cfb\u534a\u5957', need: '\u6240\u6709\u89d2\u8272' },
    full: { n: '\u820a\u7cfb\u5168\u5957', need: '\u6240\u6709\u89d2\u8272' },
    school: { n: '\u6d41\u6d3e\u52a0\u5f37', need: '\u8d70\u300c\u8077\u696d\u9032\u5316\u300d\u7684\u672c\u8077\u89d2\u8272', fit: function (p) { var t = tree(p); return !isAw(p) && !!t && !t.requiresFusionTransfer; } },
    transfer: { n: '\u8f49\u8077\u7cfb\u52a0\u5f37', need: '\u8d70\u300c\u8077\u696d\u8f49\u8077\u300d\uff08\u878d\u5408\uff09\u7684\u89d2\u8272', fit: function (p) { var t = tree(p); return !isAw(p) && !!(t && t.requiresFusionTransfer); } },
    awaken: { n: '\u89ba\u9192\u8077\u696d\u52a0\u5f37', need: '\u89ba\u9192\u8077\u696d', fit: function (p) { return isAw(p); } }
  };
  var EFFECT = {
    school: '\u6d41\u6d3e\u7684\u5169\u500b\u5149\u74b0\u6578\u5b57 ×1.25\uff1b\u5927\u7d55\u51b7\u537b \u221215%',
    transfer: '\u8077\u696d\u5e95\u52a0\u5f37\uff08\u9a0e\u58eb\u528d\u8a93\u4e0a\u9650 4\u3001\u8a93\u7d04\u65ac +80%\uff1b\u738b\u65cf\u738b\u65d7\u6bcf 12 \u79d2\u3001\u6301\u7e8c 8 \u79d2\uff1b\u5996\u7cbe\u6bcf 7 \u7bad\u4e00\u767c\u7cbe\u9748\u7bad\uff1b\u6cd5\u5e2b\u5143\u7d20\u7206\u767c 325%\uff1b\u9ed1\u6697\u5996\u7cbe\u80cc\u523a +55%\u3001\u5f71\u6b65\u6bcf 6 \u79d2\uff1b\u6230\u58eb\u72c2\u6012 10 \u79d2\u3001\u9023\u6253 40%\uff1b\u9f8d\u9a0e\u58eb\u6536\u5272 +80%\uff1b\u5e7b\u8853\u58eb\u5206\u8eab\u6700\u591a 3 \u500b\u3001\u5404\u591a\u64cb 1 \u4e0b\uff09\uff1b\u501f\u4f86\u7684\u5916\u8077\u5f37\u9805 ×1.2\uff1b\u96d9\u6838\u5171\u632f\u51b7\u537b \u22124 \u79d2\uff1b\u9f8d\u9b54\u6cd5\u51b7\u537b \u221215%',
    awaken: '\u89ba\u9192\u9032\u5316\u3001\u89ba\u9192\u8f49\u8077\u7684\u88ab\u52d5\u589e\u50b7 ×1.3\uff1b\u5927\u7d55\u51b7\u537b 60 \u79d2 \u2192 45 \u79d2\uff1b\u6280\u85dd\u500d\u7387 +0.5'
  };

  var rng = function () { try { if (typeof lootRng === 'function') return lootRng('shrDraw'); } catch (e) {} return Math.random(); };
  var remainsOf = function (p, groups) {
    var out = [];
    if (typeof SHERINE_REMAINS === 'undefined' || !p || !p.eq) return out;
    SHERINE_REMAINS.forEach(function (r) { if (r.id === SD.SOUL) return; var e = p.eq[r.id]; if (e && e.seteff && groups.indexOf(String(e.seteff).slice(0, 2)) >= 0) out.push(e); });
    return out;
  };

  
  function evaluate(p, c) {
    var worn = Object.keys(c).filter(function (g) { return c[g] > 0; });
    var news = worn.filter(function (g) { return C.fresh.has(g) && c[g] >= 5; });
    var olds = worn.filter(function (g) { return C.old.has(g) && c[g] >= 5; });
    var r = { news: news, olds: olds, kind: null, ok: false, draw: null };
    if (p.classicMode) return r;
    var nN = Math.min(4, news.length), nO = Math.min(4, olds.length);
    if (nN >= 2 && nO >= 2) r.kind = 'transfer';
    else if (nN >= 4) r.kind = 'awaken';
    else if (nN >= 2) r.kind = 'school';
    else if (nO >= 4) r.kind = 'full';
    else if (nO >= 2) r.kind = 'half';
    if (!r.kind) return r;
    r.ok = KIND[r.kind].fit ? KIND[r.kind].fit(p) : true;
    if (r.kind === 'half' || r.kind === 'full') {
      var pieces = remainsOf(p, olds), pool = OLD.filter(function (g) { return worn.indexOf(g) < 0; });
      var tally = {}; pieces.forEach(function (e) { if (e.shrDraw && pool.indexOf(e.shrDraw) >= 0) tally[e.shrDraw] = (tally[e.shrDraw] || 0) + 1; });
      var best = Object.keys(tally).sort(function (a, b) { return tally[b] - tally[a]; })[0];
      if (!best && pool.length && p === P()) best = pool[Math.floor(rng() * pool.length) % pool.length];
      if (best && p === P()) pieces.forEach(function (e) { if (e.shrDraw !== best) e.shrDraw = best; });
      r.draw = best || null;
    }
    return r;
  }

  
  if (W.AFK_RELIC_GM && typeof W.AFK_RELIC_GM.sherine === 'function') {
    var oSh = W.AFK_RELIC_GM.sherine;
    W.AFK_RELIC_GM.sherine = function (p, c) {
      var ret = oSh.apply(this, arguments);
      try {
        if (p && p === P()) {
          var r = evaluate(p, c); p._shrReso = r;
          if (r.kind === 'full' && r.ok && r.draw) c[r.draw] = Math.max(N(c[r.draw]), 5);
        }
      } catch (e) { console.warn('[sherine-reso]', e); }
      return ret;
    };
  }
  var get = function (p) { p = p || P(); return p && p._shrReso && p._shrReso.ok ? p._shrReso : null; };
  var on = function (k, p) { var r = get(p); return !!(r && r.kind === k); };

  
  var apply = function (p, e, k) {
    var d = p.d, fx = p._sdreamFx || { out: { all: 1, melee: 1, ranged: 1, magic: 1 }, taken: 1, leech: 0 };
    if (e.s) Object.keys(e.s).forEach(function (key) { d[key] = N(d[key]) + Math.round(e.s[key] * k); });
    if (e.out) Object.keys(e.out).forEach(function (key) { fx.out[key] = N(fx.out[key] || 1) * (1 + (e.out[key] - 1) * k); });
    if (e.taken) fx.taken *= 1 - (1 - e.taken) * k;
    if (e.leech) fx.leech += e.leech * k;
    p._sdreamFx = fx;
  };
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var ret = oRe.apply(this, arguments);
      try {
        var p = P(), r = get(p); if (!p || !p.d || !r || !r.draw) return ret;
        if (r.kind === 'half' && HALF[r.draw]) apply(p, HALF[r.draw], 1);
        if (r.kind === 'full' && SD.DREAM[r.draw]) [2, 3, 5].forEach(function (n) { apply(p, SD.DREAM[r.draw][n], 1); });
      } catch (e) { console.warn('[sherine-reso] recompute', e); }
      return ret;
    };
  }
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) {
    try {
      var r = get(p); if (!r || !r.draw || p !== P()) return;
      var list = r.kind === 'half' ? [HALF[r.draw]] : r.kind === 'full' ? [2, 3, 5].map(function (n) { return SD.DREAM[r.draw][n]; }) : [];
      list.forEach(function (e) { if (!e) return; if (e.hp) p.mhp = N(p.mhp) + e.hp; if (e.hpPct) p.mhp = Math.floor(N(p.mhp) * e.hpPct); });
    } catch (e) {}
  });

  
  var wrapCdr = function () {
    var cdr = W.__afkCdrMult; if (cdr && cdr.__shr) return;
    var f = function (p, s) { var m = typeof cdr === 'function' ? cdr.apply(this, arguments) : 1; try { if (s && s.type === '\u9f8d\u9b54\u6cd5' && on('transfer', p)) m *= 0.85; } catch (e) {} return m; };
    f.__shr = 1; W.__afkCdrMult = f;
  };
  var coreCls = function () { try { return W.LineageClassCombat.__cores.cls(); } catch (e) { return ''; } };
  var T_ = function (c) { return on('transfer') && coreCls() === c; };
  var ADD = {
    oathCap: function (v) { return T_('knight') ? N(v) + 1 : v; },          
    oathAdd: function (v) { return T_('knight') ? N(v) + 0.2 : v; },        
    flagCd: function (v) { return T_('royal') ? N(v) - 3 : v; },            
    flagDur: function (v) { return T_('royal') ? N(v) + 2 : v; },           
    spiritPer: function (v) { return T_('elf') ? Math.max(4, N(v) - 3) : v; },   
    burstMult: function (v) { return T_('mage') ? N(v) * 1.3 : v; },        
    backAdd: function (v) { return T_('dark') ? N(v) + 0.15 : v; },         
    stepCd: function (v) { return T_('dark') ? Math.max(2, N(v) - 2) : v; },     
    rageAdd: function (v) { return T_('warrior') ? N(v) + 2 : v; },         
    rageChain: function (v) { return T_('warrior') ? N(v) + 0.1 : v; },     
    harvestAdd: function (v) { return T_('dragon') ? N(v) + 0.2 : v; },     
    cloneCap: function (v) { return T_('illusion') ? N(v) + 1 : v; },       
    cloneHits: function (v) { return T_('illusion') ? N(v) + 1 : v; },      
    comboCdr: function (v) { return on('transfer') ? N(v) + 4 : v; }        
  };
  var DEF = { oathCap: 3, oathAdd: 0, flagCd: 15, flagDur: 6, spiritPer: 10, burstMult: 1, backAdd: 0, stepCd: 8, rageAdd: 0, rageChain: 0, harvestAdd: 0, cloneCap: 2, cloneHits: 0, comboCdr: 0 };
  var wrapHooks = function () {
    wrapCdr();
    var H = W.__afkCoreHooks || (W.__afkCoreHooks = {});
    Object.keys(ADD).forEach(function (k) {
      var o = H[k]; if (o && o.__shr) return;
      var f = function () { var v = typeof o === 'function' ? o.apply(this, arguments) : (o == null ? DEF[k] : o); if (v == null) v = DEF[k]; try { return ADD[k](v); } catch (e) { return v; } };
      f.__shr = 1; H[k] = f;
    });
  };
  W.__afkShrReso = {
    HALF: HALF, KIND: KIND, EFFECT: EFFECT, get: get, on: on,
    auraMul: function () { return on('school') ? 1.25 : 1; },
    borrowMul: function () { return on('transfer') ? 1.2 : 1; },
    ultMul: function (p) { return on('school', p) ? 0.85 : 1; },
    awkUlt: function (p) { return on('awaken', p) ? 45 : 60; },
    awkArt: function (p) { return on('awaken', p) ? 0.5 : 0; },
    awkPassive: function (p) { return on('awaken', p) ? 1.3 : 1; }
  };

  
  C.active = function () { return null; };
  var refund = function () {
    var p = P(); if (!p || p.classicMode || p.shrMixRefunded != null) return;
    var s = p.sherineMixed, n = s && s.unlocked ? Object.keys(s.unlocked).filter(function (k) { return s.unlocked[k] === true; }).length : 0;
    if (n > 0 && typeof gainItem === 'function') {
      gainItem(CRYSTAL, 200 * n, true);
      try { if (typeof addLog === 'function') addLog('<span style="color:#f0abfc">\u65b0\u820a\u754c\u7d04\u6539\u6210\u5e2d\u7433\u5171\u9cf4\uff0c\u9000\u9084\u6b21\u5143\u7d50\u6676 ' + (200 * n) + ' \u500b\u3002</span>'); } catch (e) {}
    }
    p.sherineMixed = { schema: 1, unlocked: {}, active: '' };
    p.shrMixRefunded = n;
  };

  
  var cnt = function (id) { var p = P(); return p ? (p.inv || []).filter(function (e) { return e.id === id && !e.lock; }).reduce(function (s, e) { return s + (e.cnt == null ? 1 : N(e.cnt)); }, 0) : 0; };
  var take = function (id, n) { var p = P(); for (var i = 0; i < p.inv.length && n > 0; i++) { var e = p.inv[i]; if (e.id !== id || e.lock) continue; var have = e.cnt == null ? 1 : N(e.cnt), x = Math.min(n, have); e.cnt = have - x; n -= x; } p.inv = p.inv.filter(function (e) { return e.id !== id || e.cnt !== 0; }); };
  function reroll() {
    var p = P(); if (!p || p.dead || p.classicMode) throw Error('\u8acb\u5728\u975e\u7d93\u5178\u6a21\u5f0f\u64cd\u4f5c');
    if (!/^town_/.test(String(mapState.current))) throw Error('\u8acb\u5728\u6751\u838a\u64cd\u4f5c');
    if (W.__afkCraftLock && W.__afkCraftLock.on && W.__afkCraftLock.on()) throw Error(W.__afkCraftLock.MSG);
    var r = p._shrReso; if (!r || !(r.kind === 'half' || r.kind === 'full') || !r.draw) throw Error('\u8eab\u4e0a\u8981\u5148\u7a7f 2 \u5957\u4ee5\u4e0a\u7684\u820a\u7cfb\u5957\u88dd\uff085 \u4ef6\u6548\u679c\uff09');
    if (cnt(MIRROR) < 1) throw Error('\u5012\u5f71\u4e4b\u93e1\u4e0d\u5920');
    var worn = Object.keys(p._sherineSetCnt || {}).filter(function (g) { return g !== r.draw; });
    var pool = OLD.filter(function (g) { return g !== r.draw && worn.indexOf(g) < 0; });
    if (!pool.length) throw Error('\u6c92\u6709\u5176\u4ed6\u820a\u7cfb\u5957\u88dd\u53ef\u4ee5\u62bd');
    take(MIRROR, 1);
    var g = pool[Math.floor(rng() * pool.length) % pool.length];
    remainsOf(p, r.olds).forEach(function (e) { e.shrDraw = g; });
    if (typeof recomputeStats === 'function') recomputeStats();
    try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
    return g;
  }
  W.__afkShrReso.reroll = reroll;

  function describe() {
    return '<p>\u540c\u6642\u7a7f\u5169\u5957\u4ee5\u4e0a\u5e2d\u7433\u5957\u88dd\uff08\u6bcf\u4e00\u5957\u90fd\u958b\u5230 5 \u4ef6\u6548\u679c\uff0c\u4ef6\u6578\u6e1b\u514d\u7b97\u9032\u53bb\uff09\uff0c\u6703\u4f9d\u65b0\u7cfb\u3001\u820a\u7cfb\u7684\u5957\u6578\u7d50\u6210\u300c\u5e2d\u7433\u5171\u9cf4\u300d\uff1a</p>' +
      '<ul style="margin:4px 0 4px 18px;padding:0">' +
      '<li><b>2 \u5957\u820a\u7cfb</b>\uff1a\u5f9e\u6c92\u7a7f\u7684\u820a\u7cfb\u5957\u88dd\u88e1\u96a8\u6a5f\u62bd\u4e00\u5957\uff0c\u5f97\u5230\u5b83<b>\u4e00\u534a</b>\u7684\u80fd\u529b\u3002</li>' +
      '<li><b>4 \u5957\u820a\u7cfb</b>\uff1a\u62bd\u5230\u7684\u90a3\u5957\u5f97\u5230<b>\u5b8c\u6574</b>\u7684\u80fd\u529b\uff082\u30013\u30015 \u4ef6\u6548\u679c\u5168\u90e8\uff0c\u5922\u57df\u7248\u7684\u6578\u5b57\uff09\u3002</li>' +
      '<li><b>2 \u5957\u65b0\u7cfb</b>\uff1a' + KIND.school.n + '\uff08\u9650' + KIND.school.need + '\uff09\u2014\u2014' + EFFECT.school + '\u3002</li>' +
      '<li><b>2 \u5957\u65b0\u7cfb\uff0b2 \u5957\u820a\u7cfb</b>\uff1a' + KIND.transfer.n + '\uff08\u9650' + KIND.transfer.need + '\uff09\u2014\u2014' + EFFECT.transfer + '\u3002\u9019\u500b\u7d44\u5408\u4e0d\u62bd\u820a\u7cfb\u5957\u88dd\u3002</li>' +
      '<li><b>4 \u5957\u65b0\u7cfb</b>\uff1a' + KIND.awaken.n + '\uff08\u9650' + KIND.awaken.need + '\uff09\u2014\u2014' + EFFECT.awaken + '\u3002</li></ul>' +
      '<p>3 \u5957\u7b97 2 \u5957\u3002\u7a7f\u6cd5\u8ddf\u89d2\u8272\u5c0d\u4e0d\u4e0a\u5c31\u6c92\u6709\u6548\u679c\u3002\u62bd\u5230\u7684\u5957\u88dd\u8a18\u5728\u90a3\u5e7e\u4ef6\u820a\u7cfb\u907a\u9ab8\u4e0a\uff0c\u7a7f\u4e0a\u5c31\u9396\u5b9a\uff1b\u60f3\u63db\u53ea\u80fd\u7528\u5012\u5f71\u4e4b\u93e1 1 \u500b\u91cd\u62bd\uff08\u4e0d\u6703\u62bd\u5230\u539f\u672c\u90a3\u5957\u548c\u8eab\u4e0a\u7a7f\u7684\uff09\uff0c\u6216\u628a\u907a\u9ab8\u8ce3\u6389\u91cd\u65b0\u5f04\u3002</p>';
  }
  W.__afkShrReso.describe = describe;
  function halfRows() { return OLD.map(function (g) { return [esc(g), esc(HALF[g].t), esc(fullText(g))]; }); }
  W.__afkShrReso.halfRows = halfRows;

  function panel() {
    var p = P(), r = p && p._shrReso, h = '<div class="ax-h" style="margin-top:0">\u5e2d\u7433\u5171\u9cf4</div>';
    if (!r) return h + '<div class="ax-note">\u7a7f\u4e0a\u5e2d\u7433\u5957\u88dd\u5f8c\u9019\u88e1\u6703\u986f\u793a\u5171\u9cf4\u3002</div>';
    h += '<div class="ax-note">\u65b0\u7cfb 5 \u4ef6\u6548\u679c\uff1a' + (r.news.length ? r.news.map(esc).join('\u3001') : '\u7121') + '\u3000\u820a\u7cfb 5 \u4ef6\u6548\u679c\uff1a' + (r.olds.length ? r.olds.map(esc).join('\u3001') : '\u7121') + '</div>';
    if (!r.kind) h += '<div class="ax-note">\u76ee\u524d\u6c92\u6709\u5171\u9cf4\uff08\u8981\u5169\u5957\u4ee5\u4e0a\u90fd\u958b\u5230 5 \u4ef6\u6548\u679c\uff09\u3002</div>';
    else {
      var k = KIND[r.kind];
      h += '<div class="ax-desc" style="margin:6px 0"><b style="color:#fde68a">' + esc(k.n) + '</b>' + (r.ok ? '\u3000<span style="color:#86efac">\u751f\u6548\u4e2d</span>' : '\u3000<span style="color:#fca5a5">\u6c92\u6709\u6548\u679c\uff08\u9650' + esc(k.need) + '\uff09</span>') + '</div>';
      if (EFFECT[r.kind]) h += '<div class="ax-note">' + esc(EFFECT[r.kind]) + '</div>';
      if (r.draw) {
        h += '<div class="ax-note">\u62bd\u5230\uff1a<b style="color:#f0abfc">' + esc(r.draw) + '</b>\uff08' + (r.kind === 'full' ? '\u5b8c\u6574' : '\u4e00\u534a') + '\uff09\u2014\u2014' + esc(r.kind === 'full' ? fullText(r.draw) : HALF[r.draw].t) + '</div>';
        h += '<div style="margin-top:6px"><button type="button" class="btn py-1 px-3" data-shr-reroll="1"' + (cnt(MIRROR) < 1 ? ' disabled' : '') + '>\u91cd\u62bd\uff08\u5012\u5f71\u4e4b\u93e1 1\uff0c\u4f60\u6709 ' + cnt(MIRROR) + '\uff09</button></div>';
      }
    }
    h += '<details class="sf-rule"><summary>\u5171\u9cf4\u898f\u5247</summary><div class="ax-note">' + describe() + '</div></details>';
    return h;
  }
  W.__afkShrReso.panel = panel;

  
  var F = W.LineageSherineForge;
  if (F && F.mount) {
    var oMount = F.mount;
    F.mount = function (div) {
      var r = oMount.apply(this, arguments);
      try {
        var box = div.querySelector('#sherine-forge'); if (!box) return r;
        var fix = function () {
          
          var bs = box.querySelectorAll('[data-sherine^="refine|"]');
          for (var j = 0; j < bs.length; j++) {
            var id = bs[j].getAttribute('data-sherine').split('|')[1], p0 = P();
            var it = p0 && Object.values(p0.eq || {}).concat(p0.inv || []).filter(function (e) { return e && e.uid === id; })[0];
            if (it && C.fresh.has(C.group(it))) bs[j].remove();
          }
          if (box.querySelector('#shr-reso')) return;
          var hs = box.querySelectorAll('.ax-h'), cut = null;
          for (var i = 0; i < hs.length; i++) if (/\u907a\u9ab8\u6dec\u934a/.test(hs[i].textContent)) { cut = hs[i]; break; }
          var keepSel = box.querySelector('select[name="sherineNew"]');
          if (cut) cut.textContent = cut.textContent.replace(/^\u2462\s*/, '');
          var sec = document.createElement('div'); sec.id = 'shr-reso'; sec.innerHTML = panel();
          while (box.firstChild && box.firstChild !== cut) box.removeChild(box.firstChild);
          box.insertBefore(sec, cut);
          if (keepSel) keepSel.remove();   
          if (false && keepSel && cut) { var lab = document.createElement('div'); lab.className = 'ax-note'; lab.style.margin = '4px 0'; lab.appendChild(document.createTextNode('\u6dec\u934a\u6210\u65b0\u7cfb\uff1a')); lab.appendChild(keepSel); box.insertBefore(lab, cut.nextSibling); }
        };
        fix();
        if (!box.__shrObs) { box.__shrObs = new MutationObserver(function () { fix(); }); box.__shrObs.observe(box, { childList: true }); }
        if (!box.__shrClick) {
          box.__shrClick = 1;
          box.addEventListener('click', async function (e) {
            var b = e.target.closest('[data-shr-reroll]'); if (!b || b.disabled) return;
            b.disabled = true;
            try { if (!await W.confirm('\u7528\u5012\u5f71\u4e4b\u93e1 1 \u500b\u91cd\u62bd\u820a\u7cfb\u5957\u88dd\uff1f')) return; var g = reroll(); await W.alert('\u62bd\u5230\uff1a' + g); } catch (err) { await W.alert(err.message); }
            finally { var s = box.querySelector('#shr-reso'); if (s) s.innerHTML = panel(); }
          });
        }
      } catch (e) { console.warn('[sherine-reso] panel', e); }
      return r;
    };
    F.description = describe;
  }
  
  var oDesc = W.buildItemDescHTML;
  if (typeof oDesc === 'function') W.buildItemDescHTML = function (e) {
    var h = oDesc.apply(this, arguments);
    try {
      if (typeof h === 'string') h = h.replace('\u5df2\u88c2\u7e2b\u6dec\u934a\uff0c\u53ef\u8a08\u5165\u65b0\u820a\u754c\u7d04\u3002', '\u5df2\u88c2\u7e2b\u6dec\u934a\u3002');
      if (typeof h === 'string' && e && e.shrDraw && DB.items[e.id] && DB.items[e.id].remains) h += '<br><span style="color:#f0abfc">\u5e2d\u7433\u5171\u9cf4\u62bd\u5230\uff1a' + esc(e.shrDraw) + '</span>';
    } catch (x) {}
    return h;
  };

  setInterval(function () { try { wrapHooks(); refund(); } catch (e) {} }, 2000);
  try { wrapHooks(); } catch (e) {}
})(window);
