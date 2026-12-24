 
;try{ 


(function () {
  'use strict';
  var W = window;
  var CLS = function () { var A = W.__afkAwaken; return (A && A.CLS) || null; };
  var baseOf = function (c) { var M = CLS(); return M && M[c] && M[c].base ? M[c].base : null; };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var isAlly = function (a) { var p = W.__afkAwkLeader || P(); return !!(a && p && a !== p && (p.allies || []).indexOf(a) >= 0); };
  var swap = function (a) { if (!a || a._awkSw) return false; var b = baseOf(a.cls); if (!b) return false; a._awkSw = a.cls; a.cls = b; return true; };
  var back = function (a) { if (a && a._awkSw) { a.cls = a._awkSw; delete a._awkSw; } };
  var leader = function () { var p = P(); return p && !p._awkSw ? p : null; };
  
  var wrapAlly = function (n, idx) {
    var o = W[n]; if (typeof o !== 'function' || o.__afkAwkM) return;
    var f = function () {
      var a = arguments[idx], did = false;
      try { did = isAlly(a) && swap(a); } catch (e) {}
      try { return o.apply(this, arguments); } finally { if (did) back(a); }
    };
    f.__afkAwkM = true; W[n] = f; try { (0, eval)(n + ' = window.' + n); } catch (e) {}
  };
  
  var wrapTick = function () {
    var o = W.alliesTick; if (typeof o !== 'function' || o.__afkAwkM) return;
    var f = function () {
      var p = leader(), list = [];
      try { if (p) GiranPartyView.combatAllies(p).forEach(function (a) { if (a && swap(a)) list.push(a); }); } catch (e) {}
      try { return o.apply(this, arguments); } finally { list.forEach(back); }
    };
    f.__afkAwkM = true; W.alliesTick = f; try { (0, eval)('alliesTick = window.alliesTick'); } catch (e) {}
  };
  
  var wrapRe = function () {
    var o = W.recomputeStats; if (typeof o !== 'function' || o.__afkAwkM) return;
    var f = function () {
      var did = false, p = null;
      try { if (typeof _recomputingAlly !== 'undefined' && _recomputingAlly) { p = P(); did = swap(p); } } catch (e) {}
      try { return o.apply(this, arguments); } finally { if (did) back(p); }
    };
    f.__afkAwkM = true; W.recomputeStats = f; try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  };
  
  var wrapGameTick = function () {
    var o = W.tick; if (typeof o !== 'function' || o.__afkAwkM) return;
    var f = function () {
      var p = leader(), list = [];
      try { if (p) GiranPartyView.combatAllies(p).forEach(function (a) { if (a && swap(a)) list.push(a); }); } catch (e) {}
      try { return o.apply(this, arguments); } finally { list.forEach(back); }
    };
    f.__afkAwkM = true; W.tick = f; try { (0, eval)('tick = window.tick'); } catch (e) {}
  };
  
  var wrapSettle = function () {
    var o = W._settleAllyExp; if (typeof o !== 'function' || o.__afkAwkM) return;
    var f = function (a) { var sw = a && a._awkSw ? a.cls : null; if (sw) back(a); try { return o.apply(this, arguments); } finally { if (sw) swap(a); } };
    f.__afkAwkM = true; W._settleAllyExp = f; try { (0, eval)('_settleAllyExp = window._settleAllyExp'); } catch (e) {}
  };
  var hook = function () {
    if (!CLS()) return;
    wrapTick(); wrapRe(); wrapSettle();
    ['allyAttackOnce', 'allyCastMagic', 'allyCastNonDamage', 'allyCastPhysicalSkill', 'allyMaintainBuffs'].forEach(function (n) { wrapAlly(n, 0); });
    wrapAlly('enemyAttackAlly', 1);
    wrapAlly('applyMobMagicToAlly', 2);
  };
  hook(); W.addEventListener('load', function () { hook(); setTimeout(function () { hook(); wrapGameTick(); }, 2500); });
  setInterval(function () { try { var o = W.tick; if (typeof o === 'function' && !o.__afkAwkM && CLS()) wrapGameTick(); } catch (e) {} }, 5000);   
  W.__afkAwkMerc = { swap: swap, back: back, baseOf: baseOf };
})();

}catch(e){try{console.error("[pack] afk-awkmerc.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, A = W.__afkAwaken; if (!A || !A.api) return;
  var X = A.api, SK = A.SK, CLS = A.CLS, N = function (x) { return Number(x) || 0; };
  var esc = X.esc, P = X.P;
  var awk = function (p) { return !!(p && CLS[p.cls]); };

  
  var ARTS = {
    aw_t_storm: { cls: 'thunder', n: '\u98a8\u66b4\u4e4b\u795e', mult: 4, d: '\u9020\u6210\u7684\u50b7\u5bb3 ×4\u3002\u6bcf 6 \u79d2\u5728\u5168\u5834\u843d\u96f7\uff0c\u6bcf\u96bb\u6575\u4eba\u53d7\u5230 300% \u96f7\u64ca\u4e26\u758a 1 \u5c64\u9583\u96fb\u6a19\u8a8c\uff1b\u89f8\u96fb\u7684\u6575\u4eba 3 \u79d2\u5167\u53d7\u5230\u5168\u968a\u7684\u50b7\u5bb3 +10%\u3002', lore: '\u7ad9\u5728\u66b4\u98a8\u4e2d\u5fc3\u7684\u4eba\uff0c\u807d\u4e0d\u898b\u96f7\u8072\uff0c\u56e0\u70ba\u96f7\u5c31\u662f\u4ed6\u7684\u5fc3\u8df3\u3002' },
    aw_t_drive: { cls: 'thunder', n: '\u6975\u9650\u9a45\u52d5', mult: 3.5, d: '\u9020\u6210\u7684\u50b7\u5bb3 ×3.5\u3002\u96f7\u795e\u6280\u80fd\uff08\u96f7\u64ca\u3001\u843d\u96f7\u3001\u9396\u93c8\u9583\u5149\uff09\u7684\u50b7\u5bb3\u518d ×2\uff1b\u9396\u93c8\u9583\u5149\u7684\u6a5f\u7387 ×2\u3002', lore: '\u628a\u5168\u8eab\u7684\u96fb\u6d41\u63a8\u904e\u6975\u9650\uff0c\u9023\u5f71\u5b50\u90fd\u8ffd\u4e0d\u4e0a\u81ea\u5df1\u3002' },
    aw_b_heart: { cls: 'berserker', n: '\u71c3\u71d2\u4e4b\u5fc3', mult: 3.5, d: '\u9020\u6210\u7684\u50b7\u5bb3 ×3.5\u3002HP \u4f4e\u65bc 30% \u6642\u4e0d\u6b7b 5 \u79d2\uff08\u6bcf 60 \u79d2\u4e00\u6b21\uff09\uff0c\u671f\u9593\u8fd1\u8ddd\u96e2\u50b7\u5bb3 + \u6700\u5927 HP \u7684 2%\u3002\u4e00\u822c\u653b\u64ca\u9020\u6210\u50b7\u5bb3\u7684 3% \u8f49\u70ba HP\u3002', lore: '\u5fc3\u81df\u71d2\u8d77\u4f86\u7684\u90a3\u4e00\u523b\uff0c\u6b7b\u4ea1\u5c31\u5f97\u6392\u968a\u7b49\u5019\u3002' },
    aw_b_hercules: { cls: 'berserker', n: '\u6d77\u514b\u529b\u65af', mult: 4, d: '\u9020\u6210\u7684\u50b7\u5bb3 ×4\u3002\u529b\u91cf +30\uff1b\u5486\u54ee\u3001\u5370\u5730\u5b89\u6230\u65a7\u7684\u50b7\u5bb3\u518d ×2\uff1b\u53d7\u5230\u7684\u50b7\u5bb3 -15%\u3002', lore: '\u5341\u4e8c\u9053\u8a66\u7149\u4e4b\u5f8c\uff0c\u4e16\u4e0a\u5df2\u6c92\u6709\u80fd\u8b93\u4ed6\u4f4e\u982d\u7684\u91cd\u91cf\u3002' },
    aw_p_seraph: { cls: 'paladin', n: '\u71be\u5929\u4f7f', mult: 3.5, d: '\u9020\u6210\u7684\u50b7\u5bb3 ×3.5\u3002\u53d7\u5230\u7684\u50b7\u5bb3 -25%\uff1b\u6bcf 10 \u79d2\u6de8\u5316\u81ea\u5df1\u7684\u4e00\u7a2e\u7570\u5e38\u72c0\u614b\uff1b\u653b\u64ca\u6642 10% \u6a5f\u7387\u8ffd\u52a0\u7ffc\u64ca\uff08200%\uff09\u3002\u5012\u4e0b\u524d\u4fdd\u7559 1 HP \u4e00\u6b21\uff08\u6bcf 90 \u79d2\uff09\u3002', lore: '\u516d\u7ffc\u5c55\u958b\u6642\uff0c\u9023\u6b7b\u795e\u4e5f\u53ea\u80fd\u5728\u9580\u5916\u7b49\u5f85\u3002' },
    aw_p_avatar: { cls: 'paladin', n: '\u5316\u8eab\u4e4b\u8a93', mult: 4, d: '\u9020\u6210\u7684\u50b7\u5bb3 ×4\u3002\u795e\u8056\u885d\u6688\u3001\u5be9\u5224\u3001\u795e\u8056\u98a8\u66b4\u7684\u51b7\u537b -30%\uff1b\u6688\u4f4f\u7684\u6575\u4eba\u53d7\u5230\u7684\u50b7\u5bb3\u518d +10%\u3002', lore: '\u6bb7\u6d77\u85a9\u501f\u51fa\u7942\u7684\u96d9\u624b\uff0c\u4ed6\u7684\u6bcf\u4e00\u528d\u90fd\u662f\u5be9\u5224\u3002' },
    aw_k_wave: { cls: 'darkknight', n: '\u9ed1\u6697\u6d6a\u6f6e', mult: 4, d: '\u9020\u6210\u7684\u50b7\u5bb3 ×4\u3002\u653b\u64ca\u6642 12% \u6a5f\u7387\u767c\u51fa\u9ed1\u6697\u6d6a\u6f6e\uff0c\u6253\u76ee\u6a19\u8207\u5468\u570d 3 \u96bb\u5404 300%\u3002', lore: '\u6d6a\u982d\u904e\u5f8c\uff0c\u6c99\u7058\u4e0a\u53ea\u7559\u4e0b\u5f71\u5b50\u3002' },
    aw_k_dim: { cls: 'darkknight', n: '\u6b21\u5143\u4e4b\u528d', mult: 3.5, d: '\u9020\u6210\u7684\u50b7\u5bb3 ×3.5\u3002\u6697\u9ed1\u4e4b\u528d\u7684\u528d\u6c23\u6253\u5168\u5834\u3001\u528d\u6c23\u50b7\u5bb3 ×2.5\uff1b\u653b\u64ca\u7121\u8996\u76ee\u6a19 20% \u7684\u50b7\u5bb3\u6e1b\u514d\uff1b\u7206\u64ca\u6642\u56de\u5fa9 5% \u50b7\u5bb3\u3002', lore: '\u528d\u5f9e\u53e6\u4e00\u500b\u6b21\u5143\u523a\u4f86\uff0c\u6c92\u6709\u4efb\u4f55\u76fe\u724c\u4f86\u5f97\u53ca\u8f49\u8eab\u3002' },
    aw_r_dance: { cls: 'runeblade', n: '\u5200\u528d\u98db\u821e', mult: 4, d: '\u9020\u6210\u7684\u50b7\u5bb3 ×4\u3002\u6bcf 8 \u79d2\u81ea\u52d5\u5200\u528d\u98db\u821e\uff1a\u9023\u65ac 4 \u4e0b\uff0c\u6bcf\u4e0b 200% + LFE×5\uff0c\u76ee\u6a19\u5b9a\u8eab 2 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\u3002', lore: '\u528d\u821e\u5230\u6700\u5feb\u6642\uff0c\u6642\u9593\u6703\u5fd8\u8a18\u6d41\u52d5\u3002' },
    aw_r_flow: { cls: 'runeblade', n: '\u751f\u547d\u4e4b\u6d41', mult: 3.5, d: '\u9020\u6210\u7684\u50b7\u5bb3 ×3.5\u3002\u6bcf 10 \u79d2\u56de\u5fa9\u5168\u968a 10% HP\uff1bHP \u4f4e\u65bc 40% \u6642\u50b7\u5bb3\u6e1b\u514d +20\u3002LFE +30%\u3002', lore: '\u4e16\u754c\u6a39\u7684\u6839\u7a7f\u904e\u4ed6\u7684\u8840\u7ba1\uff0c\u751f\u547d\u5728\u4ed6\u8eab\u4e0a\u6c38\u4e0d\u4e7e\u6db8\u3002' }
  };
  var artOf = function (p) { try { return W.__afkArts && W.__afkArts.art ? W.__afkArts.art(p) : null; } catch (e) { return null; } };
  try {
    var AR = W.__afkArts;
    if (AR && AR.ARTS) Object.keys(ARTS).forEach(function (id) { AR.ARTS[id] = { cls: ARTS[id].cls, n: ARTS[id].n, d: ARTS[id].d }; if (AR.LORE) AR.LORE[id] = ARTS[id].lore; });
  } catch (e) { console.warn('[AFK-awaken-ext] arts', e); }

  
  var SIGS = {
    thunder: ['chain', 'flash', 'static', '\u9396\u93c8\u9583\u5149', '\u96f7\u96fb\u4e00\u9583', '\u975c\u614b\u5834'],
    berserker: ['roar', 'axes', 'raid', '\u5486\u54ee', '\u5370\u5730\u5b89\u6230\u65a7', '\u5c60\u622e\u8005\uff08\u93a7\u7532\u7a81\u8972\uff09'],
    paladin: ['storm', 'judge', 'cross', '\u795e\u8056\u98a8\u66b4', '\u5be9\u5224', '\u795e\u8056\u5341\u5b57\u67b6'],
    darkknight: ['swordwave', 'revsword', 'imp', '\u6697\u9ed1\u4e4b\u528d', '\u5fa9\u4ec7\u4e4b\u528d', '\u865b\u7a7a\u7684\u4f7f\u9b54'],
    runeblade: ['rburst', 'trinity', 'sonic', '\u7b26\u77f3\u7206\u88c2', '\u4e09\u4f4d\u4e00\u9ad4', '\u8072\u6ce2\u5200\u5203']
  };
  
  var SIG_KEY = { rburst: 'burst' };
  var cdKey = function (c, src) { var k = SIG_KEY[src] || src, s = SK['sk_aw_' + c + '_' + k]; return (s && s.cd > 0) || (c === 'paladin' && src === 'cross') ? k : null; };
  try {
    var SU = W.__afkSkillUp;
    if (SU && SU.CLS_TXT) Object.keys(SIGS).forEach(function (c) {
      var g = SIGS[c], t = function (k, k3) { return [0, 1, 2].map(function (i) { return g[3 + i] + (k3 && cdKey(c, g[i]) ? k3 : k); }); };
      SU.CLS_TXT[c] = [null, t('\uff1a\u50b7\u5bb3 +15%'), t('\uff1a\u50b7\u5bb3 +30%'), t('\uff1a\u50b7\u5bb3 +50%', '\uff1a\u50b7\u5bb3 +50%\u3001\u51b7\u537b -20%')];    
    });
  } catch (e) {}
  var suStage = function (p) { try { return W.__afkSkillUp ? W.__afkSkillUp.stageOf(p) : 0; } catch (e) { return 0; } };
  var suPct = function (p) { try { return W.__afkSkillUp ? W.__afkSkillUp.pctOf(p) : 0; } catch (e) { return 0; } };

  
  
  var ROUTES = {
    berserker: {
      titan: { n: '\u6cf0\u5766', d: '\u5766', s: [
        { p: '\u50b7\u5bb3\u6e1b\u514d +5\u3001\u6700\u5927 HP +10%', stat: function (p, d) { d.dr += 5; return N(p.mhp) * 0.1; }, u: '\u6cf0\u5766\u4e4b\u6012\uff1a400% \u4e26\u660f\u8ff7 3 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09', ult: function (p, t) { X.deal(p, t, 4, { src: 'evo' }); X.stun(p, t, 3); } },
        { p: '\u53d7\u5230\u653b\u64ca\u6642 10% \u6a5f\u7387\u53cd\u5c04 100% \u50b7\u5bb3', taken: function (p, dmg, mob) { if (X.alive(mob) && Math.random() < 0.1) reflect(p, mob, dmg); return dmg; }, u: '\u9ec3\u91d1\u58c1\u58d8\uff1a10 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 -50%', ult: function (p) { st(p).evoBuf = X.now() + 10; } },
        { p: 'HP \u4f4e\u65bc 30% \u6642\u53d7\u5230\u7684\u50b7\u5bb3\u518d -20%', taken: function (p, dmg) { return N(p.hp) < N(p.mhp) * 0.3 ? dmg * 0.8 : dmg; }, u: '\u6cf0\u5766\u89ba\u9192\uff1a15 \u79d2\u5167\u53cd\u5c04 50% \u8fd1\u8ddd\u96e2\u50b7\u5bb3\u3001\u53d7\u5230\u7684\u50b7\u5bb3 -30%', ult: function (p) { st(p).evoBuf = X.now() + 15; st(p).evoReflect = X.now() + 15; } }] },
      rage: { n: '\u72c2\u8972', d: '\u8f38\u51fa', s: [
        { p: '\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +10', stat: function (p, d) { d.meleeDmg += 10; }, u: '\u4ea1\u547d\u4e00\u64ca\uff1a\u55ae\u9ad4 500%', ult: function (p, t) { X.deal(p, t, 5, { src: 'evo' }); } },
        { p: '\u653b\u901f +10%', stat: function (p, d) { d.atkSpdPct += 10; }, u: '\u72c2\u66b4\u65cb\u98a8\uff1a\u5168\u5834 400%', ult: function (p, t) { X.near(t, 8).forEach(function (x) { X.deal(p, x, 4, { src: 'evo' }); }); } },
        { p: '\u8fd1\u8ddd\u96e2\u7206\u64ca +10%', stat: function (p, d) { d.meleeCrit += 10; }, u: '\u6d77\u514b\u529b\u65af\u4e4b\u6012\uff1a10 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 ×1.5', ult: function (p) { st(p).evoRage = X.now() + 10; } }] }
    },
    thunder: {
      storm: { n: '\u96f7\u9706', d: '\u7fa4\u653b', s: [
        { p: '\u9396\u93c8\u9583\u5149\u7684\u50b7\u5bb3 +30%', skill: { chain: 1.3 }, u: '\u66b4\u96f7\uff1a\u5168\u5834 300% \u96f7\u64ca 3 \u6b21', ult: function (p, t) { X.near(t, 8).forEach(function (x) { for (var i = 0; i < 3; i++) X.deal(p, x, 3, { magic: true, ele: 'wind', src: 'evo', show: i === 0 }); }); } },
        { p: '\u843d\u96f7\u3001\u975c\u614b\u5834\u7684\u50b7\u5bb3 +30%', skill: { bolt: 1.3, static: 1.3 }, u: '\u96f7\u9706\u9818\u57df\uff1a10 \u79d2\u5167\u6bcf\u79d2\u5168\u5834 100% \u96f7\u64ca', ult: function (p) { st(p).evoField = X.now() + 10; } },
        { p: '\u975c\u614b\u5834\u51b7\u537b -3 \u79d2', cd: { static: 3 }, u: '\u8af8\u795e\u9ec3\u660f\u30fb\u6975\uff1a\u5168\u5834 800% \u96f7\u64ca\u4e26\u660f\u8ff7\uff08\u738b\u6539\u6210\u6613\u50b7\uff09', ult: function (p, t) { X.near(t, 8).forEach(function (x) { X.deal(p, x, 8, { magic: true, ele: 'wind', src: 'evo' }); X.stun(p, x, 2); }); } }] },
      valk: { n: '\u5973\u6b66\u795e', d: '\u55ae\u9ad4', s: [
        { p: '\u96f7\u96fb\u4e00\u9583\u51b7\u537b -5 \u79d2', cd: { flash: 5 }, u: '\u96f7\u795e\u4e4b\u69cd\uff1a\u55ae\u9ad4 600% \u96f7\u64ca', ult: function (p, t) { X.deal(p, t, 6, { magic: true, ele: 'wind', src: 'evo' }); } },
        { p: '\u5c0d\u738b\u7684\u50b7\u5bb3 +10%', dealt: function (p, t) { return t.boss ? 1.1 : 1; }, u: '\u7b49\u96e2\u5b50\u8b77\u8eab\uff1a\u56de\u5fa9 30% HP\u3001\u89e3\u9664\u63a7\u5236', ult: function (p) { X.heal(p, N(p.mhp) * 0.3); var z = p.statuses || {}; ['stun', 'freeze', 'stone', 'sleep'].forEach(function (k) { if (z[k]) z[k] = 0; }); } },
        { p: '\u8fd1\u8ddd\u96e2\u7206\u64ca +10%', stat: function (p, d) { d.meleeCrit += 10; }, u: '\u5973\u6b66\u795e\u5be9\u5224\uff1a\u55ae\u9ad4 1500% \u96f7\u64ca', ult: function (p, t) { X.deal(p, t, 15, { magic: true, ele: 'wind', src: 'evo' }); } }] }
    },
    paladin: {
      judge: { n: '\u5be9\u5224', d: '\u63a7\u5834', s: [
        { p: '\u9020\u6210\u7684\u50b7\u5bb3 +5%', dealt: function () { return 1.05; }, u: '\u795e\u8056\u5236\u88c1\u30fb\u9663\uff1a\u5168\u5834 300%\uff0c\u5168\u968a\u56de\u5fa9 10% HP', ult: function (p, t) { X.near(t, 8).forEach(function (x) { X.deal(p, x, 3, { magic: true, src: 'evo' }); }); X.areaHeal(p, 0.1); } },
        { p: '\u5be9\u5224\u7684\u6613\u50b7\u518d +4%', judgeVuln: 0.04, u: '\u61f2\u7f70\uff1a400% \u4e26\u660f\u8ff7 3 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09', ult: function (p, t) { X.deal(p, t, 4, { magic: true, src: 'evo' }); X.stun(p, t, 3); } },
        { p: '\u9020\u6210\u7684\u50b7\u5bb3 +10%', dealt: function () { return 1.1; }, u: '\u5be9\u5224\u4e4b\u5149\uff1a\u5168\u5834 800%', ult: function (p, t) { X.near(t, 8).forEach(function (x) { X.deal(p, x, 8, { magic: true, src: 'evo' }); }); } }] },
      guard: { n: '\u5b88\u8b77', d: '\u968a\u4f0d', s: [
        { p: '\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 -5%', team: 0.95, taken: function (p, dmg) { return dmg * 0.95; }, u: '\u795e\u8056\u6069\u5178\u30fb\u7fa4\uff1a\u5168\u968a\u56de\u5fa9 25% HP', ult: function (p) { X.areaHeal(p, 0.25); } },
        { p: '\u795e\u8056\u5341\u5b57\u67b6\u591a\u843d 1 \u500b\uff08\u50b7\u5bb3 +50%\uff09', skill: { cross: 1.5 }, u: '\u795e\u8056\u5c4f\u969c\uff1a8 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 -40%', ult: function (p) { st(p).evoBuf = X.now() + 8; } },
        { p: '\u5718\u7d50\u7684\u7d93\u9a57\u4e0a\u9650 +5%', unity: 0.05, u: '\u5316\u8eab\u964d\u81e8\uff1a15 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 ×1.5\u3001\u6bcf\u79d2\u56de 3% HP', ult: function (p) { st(p).evoRage = X.now() + 15; st(p).evoRegen = X.now() + 15; } }] }
    },
    darkknight: {
      avenger: { n: '\u5fa9\u4ec7\u8005', d: '\u53cd\u64ca', s: [
        { p: '\u53d7\u5230\u653b\u64ca\u6642 5% \u6a5f\u7387\u5b8c\u5168\u8ff4\u907f', taken: function (p, dmg) { return Math.random() < 0.05 ? 0 : dmg; }, u: '\u5fa9\u4ec7\u660f\u8ff7\uff1a300% \u4e26\u660f\u8ff7 2 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09', ult: function (p, t) { X.deal(p, t, 3, { src: 'evo' }); X.stun(p, t, 2); } },
        { p: '\u5fa9\u4ec7\u4e4b\u528d\u7684\u50b7\u5bb3 +50%', skill: { revsword: 1.5 }, u: '\u5e7b\u5f71\u8ff4\u907f\uff1a10 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 -50%', ult: function (p) { st(p).evoBuf = X.now() + 10; } },
        { p: '\u9020\u6210\u7684\u50b7\u5bb3 +10%', dealt: function () { return 1.1; }, u: '\u5361\u5442\u666e\u7d22\u30fb\u589c\uff1a\u5168\u5834 900%', ult: function (p, t) { X.near(t, 8).forEach(function (x) { X.deal(p, x, 9, { magic: true, src: 'evo' }); }); } }] },
      demon: { n: '\u9ed1\u9b54\u738b', d: '\u5438\u8840', s: [
        { p: '\u4e00\u822c\u653b\u64ca\u5438\u53d6 2% \u50b7\u5bb3', hit: function (p, t, v) { X.heal(p, v * 0.02); }, u: '\u6df1\u6df5\u9ed1\u624b\uff1a\u76ee\u6a19 15 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +20%', ult: function (p, t) { X.deb(t, 'vuln', 0.2, 15); } },
        { p: '\u64ca\u6bba\u6642\u56de\u5fa9 5% HP', kill: 0.05, u: '\u8b8a\u5f62\u602a\u738b\u30fb\u9192\uff1a15 \u79d2\u5167\u653b\u901f +20%\u3001\u5438\u8840 5%', ult: function (p) { st(p).evoLeech = X.now() + 15; } },
        { p: '\u7206\u64ca\u6642\u518d\u5438\u53d6 10% \u50b7\u5bb3', hit: function (p, t, v, o) { if (X.isCrit(o)) X.heal(p, v * 0.1); }, u: '\u865b\u7a7a\u541e\u566c\uff1a\u55ae\u9ad4 1200%\uff0c\u56de\u5fa9\u9020\u6210\u50b7\u5bb3\u7684 30%', ult: function (p, t) { var v = X.deal(p, t, 12, { magic: true, src: 'evo' }); X.heal(p, v * 0.3); } }] }
    },
    runeblade: {
      ace: { n: '\u738b\u724c', d: '\u9023\u64ca', s: [
        { p: '\u653b\u64ca\u9069\u61c9\u4e0a\u9650 +2 \u968e\uff08\u50b7\u5bb3 +4%\uff09', adapt: 2, dealt: function () { return 1.04; }, u: '\u7b26\u77f3\u9663\uff1a\u5168\u5834 300% \u4e26\u660f\u8ff7 1 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09', ult: function (p, t) { X.near(t, 8).forEach(function (x) { X.deal(p, x, 3, { magic: true, src: 'evo' }); X.stun(p, x, 1); }); } },
        { p: '\u4e09\u4f4d\u4e00\u9ad4\u51b7\u537b -5 \u79d2', cd: { trinity: 5 }, u: '\u5200\u528d\u4e82\u821e\uff1a\u55ae\u9ad4\u9023\u65ac 8 \u4e0b\u5404 120%', ult: function (p, t) { for (var i = 0; i < 8; i++) X.deal(p, t, 1.2, { src: 'evo', show: i === 0 }); } },
        { p: '\u9020\u6210\u7684\u50b7\u5bb3 +10%', dealt: function () { return 1.1; }, u: '\u4e09\u4f4d\u4e00\u9ad4\u30fb\u6975\uff1a\u55ae\u9ad4 1000%', ult: function (p, t) { X.deal(p, t, 10, { src: 'evo' }); } }] },
      life: { n: '\u751f\u547d', d: '\u56de\u5fa9', s: [
        { p: 'LFE +15%', lfe: 1.15, u: '\u751f\u547d\u6d41\u30fb\u6e67\uff1a\u5168\u968a\u56de\u5fa9 20% HP', ult: function (p) { X.areaHeal(p, 0.2); } },
        { p: '\u6700\u5927 HP +10%', stat: function (p) { return N(p.mhp) * 0.1; }, u: '\u751f\u547d\u8b77\u76fe\uff1a10 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 -40%', ult: function (p) { st(p).evoBuf = X.now() + 10; } },
        { p: 'HP \u4f4e\u65bc 40% \u6642\u53d7\u5230\u7684\u50b7\u5bb3 -15', taken: function (p, dmg) { return N(p.hp) < N(p.mhp) * 0.4 ? Math.max(0, dmg - 15) : dmg; }, u: '\u4e16\u754c\u6a39\u4e4b\u606f\uff1a\u5168\u968a\u56de\u6eff HP\uff0c10 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 -30%', ult: function (p) { X.areaHeal(p, 1); st(p).evoBuf = X.now() + 10; } }] }
    }
  };
  var ST = new WeakMap(); var st = function (p) { var s = ST.get(p); if (!s) { s = {}; ST.set(p, s); } return s; };
  var reflect = function (p, mob, dmg) { try { var api = W.AFK_RELIC_RUNTIME && W.AFK_RELIC_RUNTIME.api; if (api && X.alive(mob)) api.damage(mob, Math.floor(dmg), { actor: p, source: 'awk:reflect', type: 'physical', origin: 'class', generated: true, direct: true, settle: true }); } catch (e) {} };
  
  var TROUTES = {};
  var evo = function (p) {
    if (!awk(p)) return null;
    var own = function (o, k) { return !!o && typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k); };   
    var tr = p.awkTransfer; if (tr && N(tr.stage) > 0) { var tq = own(TROUTES[p.cls], tr.route) ? TROUTES[p.cls][tr.route] : null; return tq ? { route: tq, stage: Math.max(0, Math.min(3, N(tr.stage))), transfer: true } : null; }
    var e = p.awkEvo; if (!e || !own(ROUTES[p.cls], e.route)) return null; return { route: ROUTES[p.cls][e.route], stage: Math.max(0, Math.min(3, N(e.stage))) };
  };
  var stages = function (p) { var e = evo(p); return e ? e.route.s.slice(0, e.stage) : []; };

  
  A.MODS.push({
    skillMult: function (p, src) {
      var m = 1;
      var g = SIGS[p.cls], s = suStage(p); m *= 1 + suPct(p);
      if (g && s && g.slice(0, 3).indexOf(src) >= 0) m *= 1 + [0, 0.15, 0.30, 0.50][s];
      var a = artOf(p); if (a === 'aw_t_drive' && /^(chain|bolt|shock|arrow|static|flash|tempest|ragnarok|potential)$/.test(src)) m *= 2;
      if (a === 'aw_b_hercules' && /^(roar|axes)$/.test(src)) m *= 2;
      if (a === 'aw_k_dim' && src === 'swordwave') m *= 2.5;   
      stages(p).forEach(function (x) { if (x.skill && x.skill[src]) m *= x.skill[src]; });
      return m;
    },
    lfeMult: function (p) { var m = artOf(p) === 'aw_r_flow' ? 1.3 : 1; stages(p).forEach(function (x) { if (x.lfe) m *= x.lfe; }); return m; },
    unityAdd: function (p) { var v = 0; stages(p).forEach(function (x) { if (x.unity) v += x.unity; }); return v; },
    cd: function (p, s, cd) {
      var g = SIGS[p.cls]; if (g && suStage(p) >= 3 && SK[s.id] && g.slice(0, 3).some(function (k) { return s.key === (SIG_KEY[k] || k); })) cd *= 0.8;
      if (artOf(p) === 'aw_p_avatar' && /^(stun|judge|storm)$/.test(s.key)) cd *= 0.7;
      stages(p).forEach(function (x) { if (x.cd && x.cd[s.key]) cd = Math.max(1, cd - x.cd[s.key]); });
      return cd;
    },
    dealt: function (p, t, v, o) {
      var m = 1, a = artOf(p);
      if (a && ARTS[a] && ARTS[a].cls === p.cls) m *= ARTS[a].mult + (W.__afkShrReso ? W.__afkShrReso.awkArt(p) : 0);
      if (a === 'aw_p_avatar' && t && X.debV(t, 'noHeal')) m *= 1.1;
      if (a === 'aw_k_dim' && o.kind !== 'magic' && o.type !== 'magic' && t && N(t.dr) > 0 && v > 0) m *= (v + N(t.dr) * 0.2) / v;   
      
      var shrK = W.__afkShrReso ? W.__afkShrReso.awkPassive(p) : 1; stages(p).forEach(function (x) { if (x.dealt) { var f = x.dealt(p, t, v, o) || 1; m *= f > 1 ? 1 + (f - 1) * shrK : f; } });
      if (st(p).evoRage > X.now()) m *= 1.5;
      return m;
    },
    taken: function (p, dmg, mob, kind) {
      var a = artOf(p), S = st(p);
      if (a === 'aw_p_seraph') dmg *= 0.75;
      if (a === 'aw_b_hercules') dmg *= 0.85;
      if (a === 'aw_r_flow' && N(p.hp) < N(p.mhp) * 0.4) dmg = Math.max(0, dmg - 20);
      if ((a === 'aw_b_heart' || a === 'aw_p_seraph') && dmg >= N(p.hp)) {
        var cdk = a === 'aw_b_heart' ? 60 : 90;
        if (N(S.lastStand) <= X.now()) { S.lastStand = X.now() + cdk; S.undying = X.now() + (a === 'aw_b_heart' ? 5 : 0.1); X.pop(p, 'stand', ARTS[a].n, '#fca5a5'); }
      }
      if (S.undying > X.now()) dmg = Math.min(dmg, Math.max(0, N(p.hp) - 1));
      if (a === 'aw_b_heart' && N(p.hp) < N(p.mhp) * 0.3 && N(S.lastStand) <= X.now()) { S.lastStand = X.now() + 60; S.undying = X.now() + 5; }
      stages(p).forEach(function (x) { if (x.taken) dmg = x.taken(p, dmg, mob, kind); });
      if (S.evoBuf > X.now()) dmg *= S.evoReflect > X.now() ? 0.7 : 0.5;
      if (S.evoReflect > X.now() && X.alive(mob) && kind !== 'magic') reflect(p, mob, dmg * 0.5);
      return dmg;
    },
    hit: function (p, t, v, o) {
      var a = artOf(p);
      if (a === 'aw_b_heart') X.heal(p, v * 0.03);
      if (a === 'aw_p_seraph' && Math.random() < 0.1) X.deal(p, t, 2, { magic: true, src: 'wing' });
      if (a === 'aw_k_wave' && Math.random() < 0.12) X.near(t, 4).forEach(function (x) { X.deal(p, x, 3, { magic: true, src: 'darkwave', show: false }); });
      if (a === 'aw_k_dim') { X.near(t, 8).slice(1).forEach(function (x) { X.deal(p, x, 0.45, { src: 'swordwave', show: false }); }); if (X.isCrit(o)) X.heal(p, v * 0.05); }
      if (a === 'aw_t_drive' && Math.random() < 0.15) { try { X.near(t, 3).forEach(function (x) { X.deal(p, x, 0.6, { magic: true, ele: 'wind', src: 'chain', show: false }); }); } catch (e) {} }
      if (st(p).evoLeech > X.now()) X.heal(p, v * 0.05);
      stages(p).forEach(function (x) { if (x.hit) x.hit(p, t, v, o); });
    },
    stat: function (p, d) {
      var hp = 0, a = artOf(p), S = st(p);
      if (a === 'aw_b_hercules') d.meleeDmg += 0;   
      if (a === 'aw_b_heart' && S.undying > X.now()) d.meleeDmg += Math.floor(N(p.mhp) * 0.02);
      if (st(p).evoLeech > X.now()) d.atkSpdPct += 20;
      stages(p).forEach(function (x) { if (x.stat) { var r = x.stat(p, d); if (r > 0) hp += r; } });
      return hp;
    },
    tick: function (p, S0, isMe) {
      var a = artOf(p), S = st(p), now = X.now(), t = X.target();
      if (a === 'aw_t_storm' && t && N(S.storm) <= now) { S.storm = now + 6; X.near(t, 8).forEach(function (x) { X.deal(p, x, 3, { magic: true, ele: 'wind', src: 'stormgod', show: false }); st(x).shockUntil = now + 3; X.deb(x, 'shockAll', 0.10, 3); }); X.pop(p, 'stormgod', '\u98a8\u66b4\u4e4b\u795e', '#93c5fd'); }
      if (a === 'aw_r_dance' && t && N(S.dance) <= now) { S.dance = now + 8; for (var i = 0; i < 4; i++) X.deal(p, t, 2 + X.LFE(p) * 5 / Math.max(1, X.base(p)), { src: 'dance', show: i === 0 }); X.stun(p, t, 2); }
      if (a === 'aw_r_flow' && N(S.flow) <= now) { S.flow = now + 10; X.areaHeal(p, 0.1); }
      if (a === 'aw_p_seraph' && N(S.purge) <= now) { S.purge = now + 10; var z = p.statuses || {}; var k = Object.keys(z).find(function (x) { return N(z[x]) > 0 && /poison|blind|curse|slow|silence|stun|freeze|paralyze|sleep/.test(x); }); if (k) z[k] = 0; }
      if (S.evoField > now && t && N(S.field) <= now) { S.field = now + 1; X.near(t, 8).forEach(function (x) { X.deal(p, x, 1, { magic: true, ele: 'wind', src: 'evo', show: false }); }); }
      if (S.evoRegen > now && N(S.regenAt) <= now) { S.regenAt = now + 1; X.heal(p, N(p.mhp) * 0.03); }
      
      var e = evo(p); if (!e || !t) return;
      var inFight = W.__afkProc && W.__afkProc.inCombat ? W.__afkProc.inCombat() : true; if (!inFight) return;
      S.ucd = S.ucd || {};
      for (var j = e.stage - 1; j >= 0; j--) { if (N(S.ucd[j]) > now) continue; S.ucd[j] = now + (W.__afkShrReso ? W.__afkShrReso.awkUlt(p) : 60); try { e.route.s[j].ult(p, t); } catch (er) { console.warn('[AFK-awaken-ext] ult', er); } X.pop(p, 'ult', e.route.s[j].u.split('\uff1a')[0], '#fbbf24'); break; }
    }
  });
  
  W.__awkTeamTaken = function (p) { var m = 1; stages(p).forEach(function (x) { if (x.team > 0) m *= x.team; }); return m; };
  W.__awkAdaptAdd = function (p) { var v = 0; stages(p).forEach(function (x) { if (x.adapt) v += x.adapt; }); return v; };
  W.__awkJudgeVuln = function (p) { var v = 0; stages(p).forEach(function (x) { if (x.judgeVuln) v += x.judgeVuln; }); return v; };
  
  try { if (W.__afkProc) W.__afkProc.on('kill', function () { var p = P(); stages(p).forEach(function (x) { if (x.kill) X.heal(p, N(p.mhp) * x.kill); }); }); } catch (e) {}
  
  var oOwn = W.__afkOwnStats; W.__afkOwnStats = function (p, d) { if (typeof oOwn === 'function') try { oOwn.apply(this, arguments); } catch (e) {} if (awk(p) && artOf(p) === 'aw_b_hercules') d.str += 30; };

  
  var REQ = [{ lv: 50, rb: 0 }, { lv: 1, rb: 1 }, { lv: 1, rb: 2 }];
  var reqTxt = function (i) { return i === 0 ? 'Lv50' : i + ' \u8f49'; };
  var nextGate = function (p, route) {
    if (!awk(p)) return '\u8981\u5148\u89ba\u9192\u3002';
    if (!ROUTES[p.cls] || !Object.prototype.hasOwnProperty.call(ROUTES[p.cls], route)) return '\u6c92\u6709\u9019\u500b\u6d41\u6d3e\u3002';   
    if (N(p.awkTransfer && p.awkTransfer.stage) > 0) return '\u5df2\u9078\u64c7\u89ba\u9192\u8f49\u8077\uff0c\u4e0d\u80fd\u9032\u5316\uff08\u53ea\u80fd\u4e8c\u9078\u4e00\uff09\u3002';
    var e = p.awkEvo || {}, i = N(e.stage); if (i >= 3) return '\u4e09\u6bb5\u90fd\u5b8c\u6210\u4e86\u3002';
    if (i > 0 && e.route !== route) return '\u6d41\u6d3e\u5df2\u7d93\u9078\u5b9a\u3002';
    var q = REQ[i]; if (N(p.rebirth) < q.rb || (q.rb === 0 && N(p.lv) < q.lv)) return '\u7b2c' + '\u4e00\u4e8c\u4e09'.charAt(i) + '\u6bb5\u9700\u8981 ' + reqTxt(i) + '\u3002';
    return '';
  };
  
  var soulsFor = function (p, v) { var base = CLS[p.cls].base, used = {}; return [0, 1, 2].map(function (r) { var s = (v.souls || []).find(function (x) { return !used[x.id] && x.cls === base && N(x.rebirth) === r && N(x.level) >= 100 && !!x.classic === !!p.classicMode; }); if (s) used[s.id] = 1; return s || null; }); };
  var soulFor = function (p, v) { var a = soulsFor(p, v); return a.every(Boolean) ? a : null; };
  var advance = function (route) {
    var p = P(), g = nextGate(p, route); if (g) return Promise.reject(Error(g));
    var LC = W.LineageClasses, i = N((p.awkEvo || {}).stage);
    return LC.commit('\u89ba\u9192\u9032\u5316\uff1a' + ROUTES[p.cls][route].n + ' \u7b2c' + '\u4e00\u4e8c\u4e09'.charAt(i) + '\u6bb5', function (q, v) {
      var g2 = nextGate(q, route); if (g2) throw Error(g2);
      var ss = soulFor(q, v); if (!ss) throw Error('\u9700\u8981' + X.BASE_N[CLS[q.cls].base] + ' 0 \u8f49\u30011 \u8f49\u30012 \u8f49 Lv100 \u9b42\u9b44\u5404\u4e00\u9846\u3002');
      var ids = ss.map(function (x) { return x.id; });
      v.souls = v.souls.filter(function (x) { return ids.indexOf(x.id) < 0; }); ids.forEach(function (id) { v.spent[id] = Date.now(); }); v.revision = N(v.revision) + 1;
      q.awkEvo = { route: route, stage: i + 1 };
      return { player: q, vault: v };
    }).then(function () { try { loadGame(currentSlot); } catch (e) {} return '\u89ba\u9192\u9032\u5316\uff1a' + ROUTES[P().cls][route].n + ' \u7b2c' + '\u4e00\u4e8c\u4e09'.charAt(i) + '\u6bb5\u5b8c\u6210\u3002'; });
  };
  A.tabs.push({
    id: 'evo', label: '\u89ba\u9192\u9032\u5316', show: function (p) { return awk(p); },
    render: function (p) {
      var e = p.awkEvo || {}, h = '<div class="ax-h">\u89ba\u9192\u9032\u5316\uff08\u5169\u689d\u6d41\u6d3e\u9078\u4e00\u689d\uff0c\u5171\u4e09\u6bb5\uff09</div><div class="ax-note">\u6bcf\u6bb5\u8981 3 \u9846 Lv100 \u9b42\u9b44\uff1a\u89ba\u9192\u524d\u7684\u539f\u8077\u696d\u300c' + esc(X.BASE_N[CLS[p.cls].base]) + '\u300d0 \u8f49\u30011 \u8f49\u30012 \u8f49\u5404 1 \u9846\uff08\u4e0d\u7528' + esc(CLS[p.cls].n) + '\u9b42\u9b44\uff09\u3002\u4e09\u6bb5\u5171 9 \u9846\u3002\u8ddf\u89ba\u9192\u8f49\u8077\u53ea\u80fd\u4e8c\u9078\u4e00\u3002\u689d\u4ef6\uff1a\u7b2c\u4e00\u6bb5 Lv50\u3001\u7b2c\u4e8c\u6bb5 1 \u8f49\u3001\u7b2c\u4e09\u6bb5 2 \u8f49\u3002\u6bcf\u6bb5\u7d66\u4e00\u500b\u88ab\u52d5\uff0c\u4e26\u5b78\u6703\u4e00\u62db\u5927\u7d55\uff08\u6230\u9b25\u4e2d\u81ea\u52d5\u65bd\u653e\uff0c\u51b7\u537b 60 \u79d2\uff09\u3002</div>';
      var v = null; try { v = W.LineageClasses.vault(); } catch (er) {}
      Object.keys(ROUTES[p.cls]).forEach(function (rk) {
        var r = ROUTES[p.cls][rk], mine = e.route === rk, lock = e.stage > 0 && !mine;
        h += '<div class="ax-row' + (lock ? ' off' : '') + '"><div class="ax-main"><div class="ax-ico"><img src="assets/icons/awaken/' + encodeURIComponent('\u9032\u5316_' + r.n) + '.webp" alt=""></div><div><div class="ax-name">' + esc(r.n) + '\uff08' + esc(r.d) + '\uff09' + (mine ? ' <span class="ok">\u7b2c ' + e.stage + ' \u6bb5</span>' : '') + '</div>';
        r.s.forEach(function (x, i) { var done = mine && e.stage > i; h += '<div class="ax-desc">' + (done ? '\u2714 ' : '') + '\u7b2c' + '\u4e00\u4e8c\u4e09'.charAt(i) + '\u6bb5\uff08' + reqTxt(i) + '\uff09\uff1a' + esc(x.p) + '\uff1b\u5927\u7d55\u300c' + esc(x.u) + '\u300d</div>'; });
        var g = nextGate(p, rk), sl = v && N(e.stage) < 3 ? soulFor(p, v) : null;
        h += '</div></div><div class="ax-act">' + (g ? '<span class="ax-note">' + esc(g) + '</span>' : '<button type="button" data-aw-x="evo" data-aw-arg="' + rk + '"' + (sl ? '' : ' disabled') + '>' + (sl ? '\u9032\u5316\uff08\u7528\u4e09\u9846\u9b42\u9b44\uff09' : '\u7f3a\u9b42\u9b44\uff080\uff0f1\uff0f2 \u8f49 Lv100 \u5404\u4e00\uff09') + '</button>') + '</div></div>';
      });
      return h;
    },
    click: function (act, arg) { if (act === 'evo') return advance(arg); }
  });

  
  var evoTab = function () { return (A.tabs || []).filter(function (t) { return t.id === 'evo'; })[0]; };
  var paintVerna = function () {
    var p = P(), host = document.getElementById('class-overlay'); if (!host || !awk(p)) return;
    var pg = host.dataset.page, main = host.querySelector('main'); if (!main || (pg !== 'route' && pg !== 'transfer')) return; vernaMsg = vernaMsg || '';
    var t = evoTab(), h;
    if (pg === 'transfer') h = '<div class="ax-note">\u89ba\u9192\u8077\u696d\u7684\u8f49\u8077\u8acb\u5230\u5e2d\u7433\u795e\u6bbf\u300c\u89ba\u9192\u5c0e\u5e2b \u4f0a\u745f\u62c9\u300d\u7684\u300c\u89ba\u9192\u8f49\u8077\u300d\u5206\u9801\u3002</div>';
    else h = t ? t.render(p) : '';
    main.innerHTML = '<div class="afk-ax" data-aw-verna="1">' + (vernaMsg ? '<div class="ax-note" style="color:#fbbf24">' + esc(vernaMsg) + '</div>' : '') + h + '</div>';
  };
  var vernaMsg = '';
  
  var vernaBusy = false;
  var watchVerna = new MutationObserver(function () {
    if (vernaBusy) return; var host = document.getElementById('class-overlay'), main = host && host.querySelector('main');
    if (!main || main.querySelector('[data-aw-verna]') || !awk(P())) return;
    vernaBusy = true; try { paintVerna(); } catch (e) {} vernaBusy = false;
  });
  var vernaHost = null, attachVerna = function () { var h = document.getElementById('class-overlay'); if (h && h !== vernaHost) { vernaHost = h; watchVerna.observe(h, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-page'] }); } if (h) setTimeout(function () { var m = h.querySelector('main'); if (m && !m.querySelector('[data-aw-verna]') && awk(P())) { vernaBusy = true; try { paintVerna(); } catch (e) {} vernaBusy = false; } }, 0); };
  attachVerna(); new MutationObserver(attachVerna).observe(document.body, { childList: true });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-aw-verna] [data-aw-x]'); if (!b) return;
    e.preventDefault(); e.stopPropagation(); var t = evoTab(); if (!t) return;
    var fin = function (m) { vernaMsg = (m && m.err) || m || ''; try { updateUI(); saveGame(); } catch (er) {} try { paintVerna(); } catch (er) {} };
    try { var r = t.click(b.getAttribute('data-aw-x'), b.getAttribute('data-aw-arg')); if (r && r.then) r.then(fin, function (er) { fin(er.message || String(er)); }); else fin(r); } catch (er) { fin(er.message); }
  }, true);

  W.__afkAwakenExt = { suStage: suStage, ARTS: ARTS, SIGS: SIGS, ROUTES: ROUTES, TROUTES: TROUTES, evo: evo, advance: advance, st: st, reflect: reflect, stages: stages };
})();

}catch(e){try{console.error("[pack] afk-awaken-ext.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
