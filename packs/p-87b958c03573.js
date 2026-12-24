 
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'paragon2', name: '\u5dd4\u5cf0\u65b0\u80fd\u529b', group: '\u904a\u6232\u73a9\u6cd5', desc: '\u5dd4\u5cf0 1000 \u7b49\u30012000 \u7b49\u958b\u653e\u7684\u65b0\u80fd\u529b\uff08\u64f4\u6563\u3001\u5c0d\u982d\u76ee\u3001\u51b7\u537b\u3001\u8ffd\u64ca\u3001\u6700\u7d42\u50b7\u5bb3\u2026\uff09' });
  if (T && !T.enabled('paragon2')) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  var G = function () { return W.LineageGrowth; };
  var pct = function (p, k) { try { return p && p === P() && !p.classicMode && G() ? N(G().pct(p, k)) : 0; } catch (e) { return 0; } };
  var ticks = function () { return (typeof state !== 'undefined' && state) ? N(state.ticks) : 0; };

  var cc = function (t) { var L = W.LineageClassCombat; return L && typeof L.mobState === 'function' ? L.mobState(t) : null; };
  var hasDebuff = function (t) {
    var s = t && t.st; if (s) for (var k in s) { if (k === 'poisonTick' || k === 'poisonDmg' || k === 'poisonStacks' || k === 'poisonUnit' || k === 'blindVal') continue; if (N(s[k]) > 0) return true; }
    if (t && t.bleeds && t.bleeds.length) return true;
    try { var M = cc(t); if (M && M.debuffs) for (var k2 in M.debuffs) { var d2 = M.debuffs[k2]; if (d2 && N(d2.until) > Date.now()) return true; } } catch (e) {}
    return false;
  };
  var hasDot = function (t) { return !!(t && ((t.st && N(t.st.poison) > 0) || (t.bleeds && t.bleeds.length))); };
  var hasWeak = function (p, t) {
    if (!t) return false;
    if (N(t._fireVulnUntil) > ticks() || t._afkMagicRift) return true;
    try { var M = cc(t); if (M && M.debuffs) for (var k2 in M.debuffs) { var d2 = M.debuffs[k2]; if (d2 && N(d2.until) > Date.now() && /^(eleRes|eleVuln)/.test(String(d2.key))) return true; } } catch (e) {}
    try { var w = p.eq && p.eq.wpn, d = w && DB.items[w.id], e = typeof getWpnEle === 'function' ? getWpnEle(w, d, p) : null; if (e && typeof elementCounterMult === 'function' && elementCounterMult(e, t.e) > 1) return true; } catch (e) {}
    return false;
  };

  
  var spreading = false;
  var hookDamage = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.__afkP2) return;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var r = o.apply(this, arguments);
      try {
        var p = P(); if (!(r > 0) || !p || actor !== p || p.classicMode || !target) return r;
        var add = 0, x;
        if ((x = pct(p, 'debuff')) && hasDebuff(target)) add += x;
        if ((x = pct(p, 'dot')) && hasDot(target)) add += x;
        if ((x = pct(p, 'weak')) && hasWeak(p, target)) add += x;
        if ((x = pct(p, 'boss')) && target.boss) add += x;
        add += pct(p, 'dmgAll');   
        var m = (1 + add / 100) * (1 + pct(p, 'finalDmg') / 100) * (1 + pct(p, 'finalDmg2') / 100);
        if (m !== 1) r = Math.max(1, Math.floor(r * m));
        if ((x = pct(p, 'leech')) && !p.dead && N(p.mhp) > 0) p.hp = Math.min(N(p.mhp), N(p.hp) + Math.floor(r * x / 100));
        var kind = (opt && opt.kind) || '';
        if (!spreading && kind !== 'dot' && (x = pct(p, 'spread')) && G() && typeof G().secondaryHit === 'function' && typeof mapState !== 'undefined') {
          var amt = Math.floor(r * x / 100);
          if (amt > 0) {
            spreading = true;
            try { (mapState.mobs || []).slice().forEach(function (m2) { if (m2 && m2 !== target && m2.curHp > 0 && !m2._dead) G().secondaryHit(p, m2, amt, kind === 'magic' ? 'magic' : 'phys'); }); }
            finally { spreading = false; }
          }
        }
      } catch (e) {}
      return r;
    };
    C.__afkP2 = true;
  };
  hookDamage(); W.addEventListener('load', hookDamage);

  
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) { var p = P(); return (ent && ent === p && mob && mob.boss) ? 1 - pct(p, 'bossDef') / 100 : 1; });
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent) { var p = P(); return (ent && ent === p) ? 1 - pct(p, 'dmgTaken') / 100 : 1; });   
  var hookTaken = function () {
    var o = W.__afkTaken; if (typeof o !== 'function' || W.__afkP2Taken) return; W.__afkP2Taken = true;
    W.__afkTaken = function (ent) { var v = o.apply(this, arguments); try { var p = P(), x; if (v > 0 && ent === p && (x = pct(p, 'finalDef') + pct(p, 'finalDef2'))) v = Math.max(0, Math.floor(v * (1 - pct(p, 'finalDef') / 100) * (1 - pct(p, 'finalDef2') / 100))); } catch (e) {} return v; };
  };
  hookTaken(); W.addEventListener('load', hookTaken);

  
  var oAttr = W.__afkAttrBoost;
  W.__afkAttrBoost = function (actor, d) {
    var r = oAttr ? oAttr.apply(this, arguments) : undefined;
    try { var x = pct(actor, 'stats'); if (x && d) ['str', 'dex', 'int', 'wis', 'con', 'cha'].forEach(function (k) { d[k] = N(d[k]) + x; }); } catch (e) {}
    return r;
  };
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) { var x = pct(p, 'critDmg'); if (!x || !p.d) return; ['melee', 'ranged', 'magic'].forEach(function (k) { p.d[k + 'CritDmg'] = N(p.d[k + 'CritDmg']) + x; }); });
  
  W.__afkMinionCritRateDef = function () { var p = P(); return p ? pct(p, 'minAntiCrit') : 0; };
  W.__afkMinionCritDef = function () { var p = P(); return p ? pct(p, 'minCritDef') : 0; };
  W.__afkMinionHeavyDef = function () { var p = P(); return p ? pct(p, 'minHeavyDef') : 0; };
  var oCR = W.__afkEnemyCritRateDef; W.__afkEnemyCritRateDef = function (ent) { var v = typeof oCR === 'function' ? N(oCR(ent)) : 0; return ent && ent === P() ? v + pct(ent, 'antiCrit') : v; };
  var oHV = W.__afkEnemyHeavyDef; W.__afkEnemyHeavyDef = function (ent) { var v = typeof oHV === 'function' ? N(oHV(ent)) : 0; return ent && ent === P() ? v + pct(ent, 'heavyDef') : v; };
  var oCD = W.__afkEnemyCritDef; W.__afkEnemyCritDef = function (ent) { var v = typeof oCD === 'function' ? N(oCD(ent)) : 0; return ent && ent === P() ? v + pct(ent, 'critDef') : v; };

  
  var cdrMult = function (p) { var x = Math.min(15, pct(p, 'cdr1') + pct(p, 'cdr2') + pct(p, 'cdr3')); return 1 - x / 100; };   
  W.__afkCdrMult = function (p, sk) { if (sk && sk.type === '\u5927\u7d55') return 1; return cdrMult(p); };
  if (typeof W.getAutoCastInterval === 'function' && !W.getAutoCastInterval.__afkP2) {
    var oCast = W.getAutoCastInterval;
    var fCast = function (actor) { var v = oCast.apply(this, arguments); try { if (actor === P() && v > 0) { var m = cdrMult(actor); if (m < 1) v = v * m; } } catch (e) {} return v; };
    fCast.__afkP2 = true; W.getAutoCastInterval = fCast;
  }

  
  var chasing = false;
  if (typeof W.playerAttack === 'function' && !W.playerAttack.__afkP2) {
    var oAtk = W.playerAttack;
    var fAtk = function () {
      var r = oAtk.apply(this, arguments);
      try { var p = P(), x; if (!W.__afkChasing && p && !p.dead && (x = pct(p, 'chase')) && Math.random() * 100 < x) { W.__afkChasing = true; try { oAtk.apply(this, arguments); } finally { W.__afkChasing = false; } } } catch (e) { W.__afkChasing = false; }
      return r;
    };
    fAtk.__afkP2 = true; W.playerAttack = fAtk;
  }

  
  if (typeof W.applyMobStatus === 'function' && !W.applyMobStatus.__afkP2) {
    var oAms = W.applyMobStatus;
    var fAms = function (m, st2) { try { var p = P(), x = p && pct(p, 'abnDur'); if (x && st2 && typeof st2 === 'object' && N(st2.dur) > 0) arguments[1] = Object.assign({}, st2, { dur: st2.dur * (1 + x / 100) }); } catch (e) {} return oAms.apply(this, arguments); };
    fAms.__afkP2 = true; W.applyMobStatus = fAms;
  }
  if (typeof W.playerStatusResisted === 'function' && !W.playerStatusResisted.__afkP2) {
    var oRes = W.playerStatusResisted;
    var fRes = function () { var r = oRes.apply(this, arguments); try { var p = P(), x; if (!r && p && (x = pct(p, 'abnRes')) && Math.random() * 100 < x) return true; } catch (e) {} return r; };
    fRes.__afkP2 = true; W.playerStatusResisted = fRes;
  }
  
  
  if (typeof W.teamDmgReduceMult === 'function' && !W.teamDmgReduceMult.__afkP2) {
    var oTdr = W.teamDmgReduceMult;
    var fTdr = function (forMinion) { var m = oTdr.apply(this, arguments); try { var p = P(); if (forMinion && p) m = m * (1 - pct(p, 'minDef') / 100) * (1 - pct(p, 'minFinalDef') / 100); } catch (e) {} return m; };
    fTdr.__afkP2 = true; W.teamDmgReduceMult = fTdr;
  }
  
  var minExtra = false;
  var hookComp = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.companionDamage !== 'function' || R.companionDamage.__afkP2) return;
    var o = R.companionDamage;
    var f = function (owner, ent, target, dmg, opt) {
      var v = o.apply(this, arguments);
      try {
        var p = P(); if (!(v > 0) || !p || owner !== p || minExtra) return v;
        var x = pct(p, 'minDmg'); if (x) v = Math.floor(v * (1 + x / 100));
        var again = 0, c = pct(p, 'minChase'), rc = pct(p, 'minRecast');
        if (c && Math.random() * 100 < c) again++;
        if (rc && opt && opt.skillId && Math.random() * 100 < rc) again++;
        if (again && G() && typeof G().secondaryHit === 'function' && target && target.curHp > v) {
          minExtra = true; try { for (var i = 0; i < again; i++) G().secondaryHit(p, target, v, opt && opt.skillId ? 'magic' : 'phys'); } finally { minExtra = false; }
        }
      } catch (e) { minExtra = false; }
      return v;
    };
    f.__afkP2 = true; R.companionDamage = f;
  };
  hookComp(); W.addEventListener('load', hookComp);
  
  if (typeof W.guardDerive === 'function' && !W.guardDerive.__afkP2) {
    var oGd = W.guardDerive;
    var fGd = function () { var d = oGd.apply(this, arguments); try { var p = P(), x = p && pct(p, 'minDmg'); if (x && d) { d = Object.assign({}, d); d.flat = Math.round(N(d.flat) * (1 + x / 100)); d.dice = Math.max(1, Math.round(N(d.dice) * (1 + x / 100))); } } catch (e) {} return d; };
    fGd.__afkP2 = true; W.guardDerive = fGd;
  }
  if (typeof W.guardAttackOnce === 'function' && !W.guardAttackOnce.__afkP2) {
    var oGa = W.guardAttackOnce, gChasing = false;
    var fGa = function (s2, d2, t2) { var r = oGa.apply(this, arguments); try { var p = P(), c = p && pct(p, 'minChase'); if (!gChasing && c && t2 && t2.curHp > 0 && Math.random() * 100 < c) { gChasing = true; try { oGa.apply(this, arguments); } finally { gChasing = false; } } } catch (e) { gChasing = false; } return r; };
    fGa.__afkP2 = true; W.guardAttackOnce = fGa;
  }

  
  W.__afkLimitBreakBoost = function (a) { return a && a === P() ? pct(a, 'lbUp') : 0; };
})();

}catch(e){try{console.error("[pack] afk-paragon2.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var N = function (x) { return Number(x) || 0; };
  var on = function () { return typeof player !== 'undefined' && player && player.cls && !player.classicMode; };
  var G = function () { return W.LineageGrowth; }, C = function () { return W.LineageGrowthCore; };
  var CC = function () { return W.LineageClassCombat; }, K = function () { var c = CC(); return c && c.__cores; };
  var API = function () { return W.AFK_RELIC_RUNTIME && W.AFK_RELIC_RUNTIME.api; };
  var T = function () { return N(typeof state !== 'undefined' && state && state.ticks) / 10; };
  var hp = function (x) { return N(x === player ? x.hp : x.curHp == null ? x.hp : x.curHp); }, mhp = function (x) { return N(x.mhp || x.maxHp) || 1; };
  var live = function (x) { return !!(x && !x.dead && !x._dead && !x._downed && hp(x) > 0); };
  var isBoss = function (m) { return !!(m && (m.boss || m.isBoss || m.rank === 'boss')); };
  var log = function (m) { TRC('p10k-log:' + String(m).split(/[\uff1a:]/)[0]); try { if (W.__afkClassLogOn && !W.__afkClassLogOn()) return; if (!(typeof state !== 'undefined' && state.ff) && typeof logSys === 'function') logSys('<span class="text-amber-300">' + m + '</span>'); } catch (e) {} };
  var ELS = ['fire', 'water', 'wind', 'earth'];
  var TRC = function (k, v) { var t = W.__afkCoreTrace; if (!t) return; var e = t[k] || (t[k] = { n: 0, max: -Infinity, min: Infinity }); e.n++; if (v != null) { if (v > e.max) e.max = v; if (v < e.min) e.min = v; } };

  
  var SH = {}, shAt = -1e9, shSlot = null;
  function scanShare() {
    var out = {}, Cg = C(); if (!Cg) return out;
    for (var i = 1; i <= 24; i++) {
      if (String(i) === String(typeof currentSlot !== 'undefined' ? currentSlot : '')) continue;
      var s = null; try { s = localStorage.getItem('lineage_idle_save_' + i); } catch (e) {}
      if (!s) continue;
      try {
        var t = s.slice(0, 4) === 'LZ1:' ? W.LineageLegacyCodec.decompress(s.slice(4)) : s;
        if (t.slice(0, 5) === 'SIG1:') t = t.slice(t.indexOf(':', 5) + 1);
        var p = JSON.parse(t).p, g = p && p.growth, pg = g && g.paragon;
        if (!pg || N(pg.level) < 3000 || N(pg.points && pg.points.shareAll) < 100) continue;
        var tA = N(pg.points.shareA) >= 300, tB = tA && N(pg.points.shareB) >= 500, tier = { A: tA, B: tB, D: tB && N(pg.points.shareD) >= 800 };
        Object.keys(Cg.paragon).forEach(function (k) {
          var d = Cg.paragon[k]; if (!d.share && !(d.sg && tier[d.sg])) return;
          var v = Math.min(d.cap, Math.round(N(pg.points[k]) * d.step * 1000) / 1000); if (d.floor) v = Math.floor(v);
          if (v > N(out[k])) out[k] = v;
        });
      } catch (e) {}
    }
    return out;
  }
  function own(k) { try { return N(G().pct(player, k)); } catch (e) { return 0; } }
  
  var VC = {}, vcAt = 0, vcSlot = null;
  function val(k) {
    if (!on()) return 0;
    var tn = Date.now(); if (tn - vcAt > 250 || vcSlot !== currentSlot) { VC = {}; vcAt = tn; vcSlot = currentSlot; }
    if (k in VC) return VC[k];
    return (VC[k] = val0(k));
  }
  function val0(k) {
    var d = C() && C().paragon[k], v = own(k);
    if (d && (d.share || d.sg)) { var now = Date.now(); if (now - shAt > 180000 || shSlot !== currentSlot) { shAt = now; shSlot = currentSlot; SH = scanShare(); } v = Math.max(v, N(SH[k])); }
    
    if (EXK[k]) { var xs = W.__afkPgExtraFns || []; for (var i = 0; i < xs.length; i++) { try { v += N(xs[i](k)); if (k === 'cVein') { var md = mode(); if (md) v += N(xs[i](md === 'team' ? 'cVeinTeam' : 'cVeinSolo')); } } catch (e) {} } }
    return v;
  }
  var EXK = { cBase: 1, cCore: 1, cSkill: 1, cChain: 1, cCombo: 1, cBlood: 1, cVein: 1 };
  var opened = function (k) { return val(k) >= 1; };
  function mode() {
    if (!on() || !opened('vein')) return null;
    if (!opened('star')) return 'team';
    var g = G() && G().read(player); return g && g.veinMode === 'team' ? 'team' : 'solo';
  }
  var VM = function () { return 1 + val('cVein') / 100; };
  
  var TEAM_SCH = { 1: 1, 2: 1, 4: 1, 5: 1, 6: 1, 9: 1, 13: 1, 17: 1, 18: 1, 21: 1, 22: 1, 25: 1, 26: 1, 29: 1, 30: 1 };
  var TEAM_PARTNER = { knight: 1, royal: 1, illusion: 1, elf: 1 };
  function mercRole(x) {
    var r = x && x.classPath && x.classPath.route || '', m = /^v3_[a-z]+_(\d+)$/.exec(r);
    if (m) return TEAM_SCH[+m[1]] ? 'team' : 'solo';
    var f = /^v3_[a-z]+_fusion_([a-z]+)$/.exec(r); if (f) return TEAM_PARTNER[f[1]] ? 'team' : 'solo';
    return x && (x.cls === 'knight' || x.cls === 'royal') ? 'team' : 'solo';
  }
  var isMerc = function (x) { return !!x && x !== player && (player.allies || []).indexOf(x) >= 0; };
  function mercMode(x) { if (!isMerc(x) || !on() || !opened('vein')) return null; if (!opened('star')) return 'team'; return mercRole(x); }
  var mercsOf = function (md, c) { return mercs().filter(function (x) { return mercMode(x) === md && (!c || x.cls === c); }); };
  var cls = function () { var k = K(); return k ? k.cls() : ''; };
  var team = function () { var k = K(); try { return k ? k.team() : [player]; } catch (e) { return [player]; } };
  var mobs = function () { var k = K(); return k ? k.mobs() : []; };
  var free = function () { var k = K(); return !!(k && k.freeMode()); };
  var near = function (a, b, r) { var k = K(); if (!k || !k.freeMode()) return true; var d = k.cells(a, b); return !d || d.d <= r; };
  var mercs = function () { return (player.allies || []).filter(live); };
  
  var solo = function () { var a = mercs(); return free() ? !a.some(function (x) { return near(player, x, 5); }) : !a.length; };
  var heal = function (x, n) { TRC('p10k-heal'); var a = API(); if (a && live(x) && n > 0) try { a.heal(x, n, { owner: player, source: 'paragon10k' }); } catch (e) {} };
  var shield = function (x, n) { var a = API(); if (a && live(x) && n > 0) try { a.shield(x, n, { owner: player, source: 'paragon10k' }); } catch (e) {} };
  var lowest = function () { return team().filter(live).sort(function (a, b) { return hp(a) / mhp(a) - hp(b) / mhp(b); })[0]; };
  var S = { once: {}, bless: new Map(), blessAt: -99, giveAt: -99, cast: 0, paid: 0, paidSince: 0, dnext: 0, stopAt: -1e9, bossShieldAt: -99, bossShieldArmed: false,
    flagAt: 'init', harvestAt: 'init', burstAt: 'init', rageAt: 'init', stepAt: 'init', spiritAt: 'init', cloneGoneAt: 'init', invUntil: 0, invAt: -99, poisonNext: false, stealthUntil: 0, mpAt: -99, shieldHalf: false };

  
  var st = function (c) { var m = mode(); return m === 'solo' && cls() === c; }, tm = function (c) { var m = mode(); return m === 'team' && cls() === c; };
  W.__afkCoreHooks = {
    base: function () { return val('cBase') / 100; },
    core: function () { return val('cCore') / 100; },
    chainAdd: function () { return val('cChain') / 100; },
    comboCdr: function () { return val('cCombo'); },
    vulnCap: function () { return val('bVuln') / 100; },
    mixAdd: function () { return val('bMix') / 100; },
    oathKeep: function () { return st('knight') ? 1 : 0; },
    oathBoss: function () { return st('knight') ? .36 * VM() : 0; },
    orderMult: function () { return st('royal') && solo() ? 2.2 * VM() : 1; },
    orderAll: function () { return st('royal') && solo(); },
    distAdd: function () { return st('elf') && solo() ? .24 * VM() : 0; },
    spiritCrit: function (t) { return st('elf') && isBoss(t); },
    burstMult: function () { return st('mage') && mobs().length === 1 ? 1.8 * VM() : 1; },
    burstKeep: function () { var P = K() && K().state; return st('mage') && P && (N(P.burstN) + 1) % 3 === 0; },
    stepCd: function () { var k = K(), t = k && k.curTarget(); return st('dark') && isBoss(t) ? 4 : 8; },
    backAdd: function (t) { var P = K() && K().state, v = 0; if (st('dark') && isBoss(t)) v += .36 * VM(); if (tm('dark') && P && T() - N(P.stepAt) <= 3) v += .2 * VM(); return v; },
    rageAdd: function () { return st('warrior') ? 5 : 0; },
    cloneCap: function () { return tm('illusion') ? 3 : st('illusion') ? 1 : 2; },
    cloneMult: function () { return st('illusion') ? 2.4 * VM() : 1; },
    cloneFinal: function () { return st('illusion') ? 6 : 3; },
    spiritPer: function (t) { return st('elf') && isBoss(t) ? 8 : 10; }
  };
  
  W.__afkRelicPg = { proc: function () { return val('rProc'); }, asc: function () { return val('rAsc') / 100; }, affix: function () { return val('rAffix') / 100; }, save: function () { return val('rSave') / 100; } };
  W.__afkFusionMult = function () { return val('xAll') ? 1.1 : 1; };
  var rmSig = '';
  setInterval(function () { try { var sg = [val('rAsc'), val('rAffix')].join(','); if (sg !== rmSig) { rmSig = sg; if (W.__afkRelicMech && W.__afkRelicMech.bump) W.__afkRelicMech.bump(); } } catch (e) {} }, 5000);

  
  function outgoing(c) {
    var a = c.actor, t = c.target, k = K(); if (!k || !t || !(c.damage > 0) || !k.isTeam(a)) return;
    var m = 1, now = T(), md = mode(), cl = cls(), P = k.state;
    if (val('xAura')) m *= 1.05;
    if (md === 'team' && cl === 'royal') m *= 1 + .05 * VM();
    if (md === 'team' && cl === 'dragon' && S.dnext > 0) { m *= 1 + S.dnext; S.dnext = 0; }
    var bl = S.bless.get(a); if (bl && now < bl.until) { if (bl.e === 'fire') m *= 1 + .05 * VM(); if (bl.e === 'wind' && !k.chaining && Math.random() < .05 * VM()) k.chain(a, t, c.damage * m); }
    if (a !== player) {
      var mm = mercMode(a);
      if (mm === 'team' && a.cls !== 'royal' && mercsOf('team', 'royal').length && !(md === 'team' && cl === 'royal')) m *= 1 + .05 * VM();
      if (mm === 'solo' && isBoss(t)) { var bm = { knight: .12, royal: .12, elf: .12, mage: .12, dark: .2, dragon: .15, illusion: .12 }[a.cls] || 0; if (a.cls === 'warrior') bm = Math.min(.45, Math.floor((1 - hp(a) / mhp(a)) * 10) * .05); m *= 1 + bm * VM(); }
      if (mm === 'team' && a.cls === 'dragon') { var aa = a; setTimeout(function () { heal(aa, c.damage * .05 * VM()); }, 0); }
      TRC('p10k-mercOut', m); c.damage *= m; return;
    }
    if (mercsOf('team', 'royal').length && !(md === 'team' && cl === 'royal')) m *= 1 + .05 * VM();
    var ele = c.element && ELS.indexOf(c.element) >= 0 ? c.element : '';
    if (c.skillId && String(c.skillId).indexOf(k.route() + '_') === 0) m *= 1 + val('cSkill') / 100;
    if (ele) { m *= 1 + val('bEle') / 100 + val('bPen') / 400; try { var api = API(); if (api && api.weakTo && api.weakTo(t, ele)) m *= 1 + val('bWeak') / 200; } catch (e) {} if (!c.skillId) m *= 1 + val('bWpnEle') * 5 / 100; }
    if (c.main === false && c.source !== 'class-core') m *= 1 + val('rWpn') / 100;
    if (/blood/.test(String(c.source || '') + String(c.origin || ''))) m *= 1 + val('cBlood') / 100;
    if (md === 'solo') {
      if (cl === 'knight' && solo()) m *= 1 + .12 * VM();
      if (cl === 'warrior') m *= 1 + Math.min(.45, Math.floor((1 - hp(player) / mhp(player)) * 10) * .05) * VM();
      if (cl === 'dragon' && isBoss(t)) m *= 1 + N(k.ms(t).weak) * .05 * VM();
      if (cl === 'dark' && isBoss(t) && hp(t) < mhp(t) * .3) m *= k.critBoost(c, 60 * VM());
      if (cl === 'mage' && isBoss(t) && (c.kind === 'magic' || c.skillId)) m *= 1 + .12 * VM();
      if (cl === 'illusion' && P.cl.length && P.lastT === t) m *= 1 + .12 * VM();
    }
    TRC('p10k-out', m); c.damage *= m;
  }
  function afterHit(c) {
    var k = K(); if (!k || c.actor !== player || !c.target || !(c.actualDamage > 0)) return;
    var t = c.target, md = mode(), cl = cls();
    if (S.poisonNext) { S.poisonNext = false; try { API().dot(t, 'poison', { owner: player, layers: 3, source: 'paragon10k' }); } catch (e) {} }
    if (md === 'solo' && cl === 'royal' && !(hp(t) > 0)) k.state.flagCut = Math.min(12, N(k.state.flagCut) + 1.2);
    if (md === 'team' && cl === 'dragon') heal(player, c.actualDamage * .05 * VM());
    if (md === 'solo' && cl === 'warrior' && T() < N(k.state.rageUntil)) heal(player, c.actualDamage * .06 * VM());
  }
  
  function petHit(c) {
    if (c.actualDamage != null || !c.target) return; var m = 1;
    if (val('xAura')) m *= 1.05;
    if (mode() === 'team' && cls() === 'royal') m *= 1 + .05 * VM();
    if (Math.random() < val('mChain') / 100) m *= 2;
    c.damage *= m;
  }
  
  function incoming(c) {
    var v = c.actor, k = K(); if (!k || !v || !(c.damage > 0)) return;
    var comp = k.comps().indexOf(v) >= 0; if (!k.isTeam(v) && !comp) return;
    var now = T(), md = mode(), cl = cls(), m = 1;
    var mm = mercMode(v);
    if (mm === 'team') {
      if (v.cls === 'warrior') { m *= 1 - .1 * VM(); if (hp(v) < mhp(v) * .3) m *= 1 - .15 * VM(); }
      if (v.cls === 'dark' && Math.random() < .1) { c.damage = 0; return; }
      if (v.cls === 'illusion' && live(c.attacker) && Math.random() < .1) { if (isBoss(c.attacker)) k.stun(c.attacker, .3); else k.ms(c.attacker).conf = now + 1; }
    }
    if (mm === 'solo' && v.cls === 'knight' && isBoss(c.attacker)) m *= 1 - .18 * VM();
    if (!(md === 'team' && cl === 'royal') && mercsOf('team', 'royal').length) m *= 1 - .05 * VM();
    if (!(md === 'team' && cl === 'knight')) { var kn = mercsOf('team', 'knight').filter(function (x) { return hp(x) > mhp(x) * .7; }); if (kn.length) m *= 1 - .08 * VM(); }
    if (now < S.invUntil) { c.damage = 0; return; }
    if (v === player && now < S.stealthUntil) { c.damage = 0; return; }
    if (val('xAura')) m *= .95;
    var bl = S.bless.get(v); if (bl && now < bl.until && bl.e === 'earth') m *= 1 - .05 * VM();
    if (md === 'team') {
      if (cl === 'royal') m *= 1 - .05 * VM();
      if (cl === 'knight' && hp(player) > mhp(player) * .7) m *= 1 - .08 * VM();
      if (v === player && cl === 'warrior') { m *= 1 - .1 * VM(); if (hp(player) < mhp(player) * .3) m *= 1 - .15 * VM(); if (now < N(k.state.rageUntil)) heal(player, mhp(player) * .005); }
      if (v === player && cl === 'dark' && Math.random() < .1) { c.damage = 0; S.stealthUntil = now + 2; return; }   
    }
    if (md === 'solo' && v === player) {
      if (cl === 'knight' && solo()) m *= 1 - .18 * VM();
      if (cl === 'knight' && isBoss(c.attacker)) { if (!S.bossShieldArmed && now - S.bossShieldAt >= 12) { S.bossShieldArmed = true; } if (S.bossShieldArmed && c.damage > mhp(player) * .05) { S.bossShieldArmed = false; S.bossShieldAt = now; m *= .4; log('\u5b64\u528d\uff1a\u8209\u76fe\u64cb\u4e0b\u982d\u76ee\u5927\u62db 60%'); } }
    }
    TRC(v === player ? 'p10k-in' : 'p10k-inOther', m); c.damage *= m;
    if (mm === 'team' && v.cls === 'knight' && c.damage >= hp(v) && !S.once['share' + (v.n || '')]) { S.once['share' + (v.n || '')] = 1; team().filter(live).filter(function (x) { return x !== v; }).forEach(function (x, i, L) { shield(x, mhp(v) * .5 / Math.max(1, L.length)); }); log('\u5b88\u8a93\u4e4b\u8840\uff08' + (v.n || '\u50ad\u5175') + '\uff09\uff1a\u5012\u4e0b\u524d\u628a\u751f\u547d\u5206\u7d66\u5168\u968a'); }
    if (v === player && c.damage >= hp(player) && md === 'team' && cl === 'knight' && !S.once.share) { S.once.share = 1; var L = team().filter(live).filter(function (x) { return x !== player; }); L.forEach(function (x) { shield(x, mhp(player) * .5 / Math.max(1, L.length)); }); log('\u5b88\u8a93\u4e4b\u8840\uff1a\u5012\u4e0b\u524d\u628a\u751f\u547d\u5206\u7d66\u5168\u968a'); }
  }
  function heals(name, c) {
    if (name !== 'beforeHeal') return; var md = mode(), cl = cls(), mine = c.healer === player || c.owner === player || c.actor === player, k = K();
    if (md === 'team' && cl === 'royal' && k && T() < N(k.state.orderUntil) && k.inFlag(c.recipient || c.actor)) c.amount *= 1 + .2 * VM();
    if (md === 'team' && cl === 'mage' && mine) c.amount *= 1 + .2 * VM();
    var hr = c.healer || c.owner || c.actor; if (hr !== player && mercMode(hr) === 'team' && hr.cls === 'mage') c.amount *= 1 + .2 * VM();
  }
  function beforeCast(c) {
    if (c.actor !== player || mode() !== 'team' || cls() !== 'mage') return;
    S.cast++; if (S.cast % 6 === 0) { c.mpCost = 0; }
  }
  function compStats(c) { if (c.companion) c.maxHpMult = N(c.maxHpMult || 1) * (1 + val('mHp') / 100); }

  
  function tick() {
    if (!on() || player.dead) return; var k = K(); if (!k) return;
    var P = k.state, now = T(), md = mode(), cl = cls(), ML = mobs(), api = API();
    if (!ML.length) S.once = {};
    
    
    if (P.orderAt !== S.flagAt) { var first = S.flagAt === 'init'; S.flagAt = P.orderAt; if (!first && md === 'team' && cl === 'royal' && api) { team().filter(live).forEach(function (x) { var st0 = x.statuses || x.st || {}; var bad = Object.keys(st0).find(function (q) { return st0[q] > 0 && /poison|burn|scald|bleed|stun|freeze|silence|slow|weaken|disease|blind|curse|magicseal/.test(q); }); if (bad && api.removeStatus) try { api.removeStatus(x, bad); } catch (e) {} }); log('\u4ec1\u541b\u4e4b\u8840\uff1a\u63d2\u65d7\uff0c\u5168\u968a\u89e3\u9664 1 \u500b\u6e1b\u76ca'); } }
    if (md === 'team' && cl === 'royal' && now - S.giveAt >= 5) { S.giveAt = now; var lo = team().filter(live).filter(function (x) { return x !== player; }).sort(function (a, b) { return hp(a) / mhp(a) - hp(b) / mhp(b); })[0]; if (lo && hp(lo) < mhp(lo) && api) { var got = N(api.payHp(player, mhp(player) * .03)); heal(lo, got * VM()); } }
    
    if (now - N(S.mGiveAt) >= 5) { S.mGiveAt = now; mercsOf('team', 'royal').forEach(function (r) { var lo2 = team().filter(live).filter(function (x) { return x !== r; }).sort(function (a, b) { return hp(a) / mhp(a) - hp(b) / mhp(b); })[0]; if (lo2 && hp(lo2) < mhp(lo2) && hp(r) > mhp(r) * .3) { var g2 = Math.floor(mhp(r) * .03); r.curHp = N(r.curHp) - g2; heal(lo2, g2 * VM()); } }); }
    if (now - N(S.mBlessAt) >= 3) { S.mBlessAt = now; mercsOf('team', 'elf').forEach(function (e, i) { var L2 = team().filter(live), y = L2[Math.floor(Math.random() * L2.length)], e2 = ELS[(Math.floor(now / 3) + i + 1) % 4]; if (y) { S.bless.set(y, { e: e2, until: now + 5 }); if (e2 === 'water') heal(y, mhp(y) * .02 * VM()); } }); }
    S.bless.forEach(function (b, x) { if (now >= b.until || !live(x)) S.bless.delete(x); });
    
    if (md === 'team' && cl === 'elf' && now - S.blessAt >= 3) { S.blessAt = now; var L = team().filter(live), x = L[Math.floor(Math.random() * L.length)], e = ELS[Math.floor(now / 3) % 4]; if (x) { S.bless.set(x, { e: e, until: now + 5 }); if (e === 'water') heal(x, mhp(x) * .02 * VM()); } }
    if (P.spiritAt !== S.spiritAt) { var f0 = S.spiritAt === 'init'; S.spiritAt = P.spiritAt; if (!f0) { if (md === 'team' && cl === 'elf') S.bless.forEach(function (b) { b.until += 2; }); if (md === 'solo' && cl === 'elf' && isBoss(P.spiritT) && api) { var we = (player.eq && player.eq.wpn && W.DB && DB.items[player.eq.wpn.id] && DB.items[player.eq.wpn.id].ele) || 'wind'; try { api.status(P.spiritT, we + 'Vulnerability', 4, .2); } catch (e) {} } } }
    
    if (md === 'team' && cl === 'mage' && now - S.mpAt >= 2) { S.mpAt = now; try { player.mp = Math.min(N(player.mmp), N(player.mp) + N(player.mmp) * .01); } catch (e) {} }
    if (P.burstAt !== S.burstAt) { var f1 = S.burstAt === 'init'; S.burstAt = P.burstAt; if (!f1 && md === 'team' && cl === 'mage') { var amt = k.B() * 2.5 * .1; team().filter(live).forEach(function (y) { heal(y, Math.min(mhp(y) * .1, amt) * VM()); }); log('\u8056\u8f1d\u4e4b\u8840\uff1a\u5143\u7d20\u7206\u767c\u540c\u6642\u6cbb\u7642\u5168\u968a'); } }
    
    if (P.stepAt !== S.stepAt) { var f2 = S.stepAt === 'init'; S.stepAt = P.stepAt; if (!f2 && md === 'team' && cl === 'dark') S.poisonNext = true; }
    
    if (P.rageAt !== S.rageAt) { var f3 = S.rageAt === 'init'; S.rageAt = P.rageAt; if (!f3 && md === 'team' && cl === 'warrior') { ML.forEach(function (m) { if (!near(player, m, 3) || typeof ironGuardTaunt !== 'function') return; try { ironGuardTaunt(m, player); if (m._ironGuardTaunt) m._ironGuardTaunt.until = state.ticks + 30; } catch (e) {} }); log('\u92fc\u9435\u4e4b\u8840\uff1a\u72c2\u6012\uff0c\u602a\u7269\u53ea\u6253\u4f60'); } }
    
    if (P.harvestAt !== S.harvestAt) { var f4 = S.harvestAt === 'init'; S.harvestAt = P.harvestAt; if (!f4) {
      if (md === 'team' && cl === 'dragon' && S.paidSince > 0) { var back = S.paidSince * .3; heal(player, back / 2); var lw = lowest(); if (lw) heal(lw, back / 2); S.paidSince = 0; }
      if (md === 'solo' && cl === 'dragon') { var tg = k.curTarget(); if (tg && isBoss(tg)) k.addVuln(tg, 'slayer', .18 * VM(), 3); if (tg) { var sm = k.ms(tg); sm.weak = Math.min(5, N(sm.weak) + 2); } } } }
    
    if (P.cloneGoneAt !== S.cloneGoneAt) { var f5 = S.cloneGoneAt === 'init'; S.cloneGoneAt = P.cloneGoneAt; if (!f5 && md === 'team' && cl === 'illusion') {
      var by = P.cloneGoneBy; if (live(by)) { if (isBoss(by)) k.stun(by, .3); else k.ms(by).conf = now + 1; }
      if (now - S.invAt >= 20) { S.invAt = now; S.invUntil = now + 2; log('\u5922\u4e4b\u8840\uff1a\u5206\u8eab\u6d88\u5931\uff0c\u5168\u968a\u96b1\u5f62 2 \u79d2'); } } }
    
    if (val('xStop') && ML.length && now - S.stopAt >= 120) { S.stopAt = now; ML.forEach(function (m) { if (isBoss(m)) k.stun(m, .5); else try { api.status(m, 'stun', 2); } catch (e) {} }); log('\u9802\u9ede\u30fb\u6642\u505c\uff1a\u5168\u5834\u7684\u602a\u505c 2 \u79d2'); }
    
    var rv = val('mRevive') / 100 + (md === 'team' && cl === 'royal' ? .3 * VM() : 0);
    if (rv > 0) [].concat(player.allies || [], player.pets || [], player.guardsV2 || []).forEach(function (x) { if (x && x._downed && N(x._reviveCd) > 0 && !x._p10kRv) { x._p10kRv = 1; x._reviveCd = Math.max(1, Math.floor(N(x._reviveCd) * (1 - Math.min(.6, rv)))); } else if (x && !x._downed && x._p10kRv) delete x._p10kRv; });
    
    capSummons(Math.floor(val('mCap')));
  }
  
  function mainSumForm() {
    try {
      var L = player.summonsV2 || [];
      for (var i = 0; i < L.length; i++) { var x = L[i]; if (x && x.skId === 'sk_summon' && !x._p10kExtra && !x._armyExtra && x.form && N(x.hp) > 0) return x.form; }
      if (typeof summonV2ActiveForm === 'function') { var f = summonV2ActiveForm(player); if (f) return f; }
    } catch (e) {}
    return typeof _sumDefaultForm === 'function' ? _sumDefaultForm(player) : null;
  }
  W.__afkMainSumForm = mainSumForm;
  function capSummons(n) {
    try {
      var list = player.summonsV2 || []; var mine = list.filter(function (x) { return x && x._p10kExtra; });
      for (var i = list.length - 1; i >= 0; i--) { var x = list[i]; if (x && x._p10kExtra && (!(N(x.hp) > 0) || mine.length > n)) { list.splice(i, 1); mine = list.filter(function (y) { return y && y._p10kExtra; }); } }
      if (!n || mine.length >= n || !list.some(function (x) { return x && !x._p10kExtra && !x._armyExtra; })) return;
      var form = mainSumForm(), e = form && typeof _sumTierOf === 'function' ? _sumTierOf(form) : null; if (!e) return;
      list.push({ uid: typeof uid === 'function' ? uid() : 'p10k' + Math.random(), skId: 'sk_summon', form: form, lv: e.mob.lv, hp: e.mob.hp, mhp: e.mob.hp, _atkCd: 5, _p10kExtra: true, _classSpirit: true, _classExpires: (API() ? API().now() : 0) + 600 });
    } catch (e) {}
  }
  setInterval(function () { try { tick(); } catch (e) { err(e); } }, 500);
  
  setInterval(function () { try { if (typeof player === 'undefined' || !player || !player.summonsV2) return; if (!on() || !Math.floor(val('mCap'))) player.summonsV2 = player.summonsV2.filter(function (x) { return !(x && x._p10kExtra); }); } catch (e) {} }, 2000);
  function err(e) { try { var l = W.__afkCoreErr || (W.__afkCoreErr = []); if (l.length < 50) l.push('paragon10k: ' + String(e && e.stack || e).slice(0, 300)); } catch (x) {} }

  
  function hookPay() { var a = API(); if (!a || !a.payHp || a.payHp.__p10k) return; var o = a.payHp; a.payHp = function (who, n) { var r = o.apply(this, arguments); try { if (who === player && on() && cls() === 'dragon' && mode() === 'team' && r > 0) { var pct = r / mhp(player) * 100; S.dnext = Math.min(.2, S.dnext + pct * .02 * VM()); S.paidSince += r; } } catch (e) {} return r; }; a.payHp.__p10k = 1; }
  
  function hookAttr() { var o = W.__afkAttrBoost; if (o && o.__p10k) return; var f = function (actor, d) { var r = typeof o === 'function' ? o.apply(this, arguments) : undefined; try { var v = val('mStat') / 100; if (v > 0 && actor && actor !== player && d && (player.allies || []).indexOf(actor) >= 0 && player.d) ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (k) { d[k] = N(d[k]) + Math.floor(N(player.d[k]) * v); }); } catch (e) {} return r; }; f.__p10k = true; W.__afkAttrBoost = f; }
  
  var DOTX = new WeakMap();
  function hookDot() { var o = W.__afkDotGate; if (typeof o !== 'function' || o.__p10k) return; var f = function (m, dmg) { var allow = o.apply(this, arguments); try { var v = val('bDot') / 100; if (v > 0 && allow < dmg && m) { var sec = Math.floor(T()), b = DOTX.get(m); if (!b || b.sec !== sec) { b = { sec: sec, used: 0 }; DOTX.set(m, b); } var cap = mhp(m) * .005 * v, ext = Math.max(0, Math.min(dmg - allow, cap - b.used)); b.used += ext; allow += ext; } } catch (e) {} return allow; }; f.__p10k = true; W.__afkDotGate = f; }
  
  function hookDeath() { var o = W.killPlayer; if (typeof o !== 'function' || o.__p10k) return; var f = function () { try { if (on() && val('xImmortal') && !S.once.immortal && mobs().length) { S.once.immortal = 1; player.hp = Math.max(1, Math.floor(mhp(player) * .3)); player.dead = false; log('\u9802\u9ede\u30fb\u4e0d\u673d\uff1a\u5012\u4e0b\u5f8c\u539f\u5730\u7ad9\u8d77\u4f86'); return; } } catch (e) {} return o.apply(this, arguments); }; f.__p10k = true; W.killPlayer = f; try { (0, eval)('killPlayer = window.killPlayer'); } catch (e) {} }

  function wrap() {
    var c = CC(); if (!c || !c.__cores || c.__p10k) return !!(c && c.__p10k);
    
    var oc = c.cast; c.cast = function (id, target, sel, p) { var cds = p && p !== player && p.classPath && p.classPath.cooldowns, before = cds ? cds.ult : null; var r = oc.apply(this, arguments); try { var v = val('mUlt') / 100; if (v > 0 && cds && (player.allies || []).indexOf(p) >= 0) { var now = Date.now(); if (N(cds.ult) > now && cds.ult !== before) cds.ult = now + (cds.ult - now) * (1 - v); } } catch (e) {} return r; };
    var orig = c.event;
    c.event = function (name, x) {
      if (!on() || !x) return orig.apply(this, arguments);
      if (name === 'beforeHurt') { var r0 = orig.apply(this, arguments); try { if (!x.__p10k) { x.__p10k = 1; incoming(x); } } catch (e) { err(e); } return r0; }
      if (name === 'beforeCast') { try { beforeCast(x); } catch (e) { err(e); } return orig.apply(this, arguments); }
      if (name === 'onCompanionStats') { var r1 = orig.apply(this, arguments); try { compStats(x); } catch (e) { err(e); } return r1; }
      var r = orig.apply(this, arguments);
      try {
        if ((name === 'beforeHit' || name === 'beforeSkill') && !x.__p10k) { x.__p10k = 1; outgoing(x); }
        else if (name === 'directHit' && !x.__p10kA) { x.__p10kA = 1; afterHit(x); }
        else if (name === 'petHit' && !x.__p10kP) { x.__p10kP = 1; petHit(x); }
        else if (name === 'beforeHeal') heals(name, x);
      } catch (e) { err(e); }
      return r;
    };
    c.__p10k = true; return true;
  }
  (function boot(n) { var ok = wrap(); try { hookPay(); hookAttr(); hookDot(); hookDeath(); } catch (e) {} if (!ok && n < 120) setTimeout(function () { boot(n + 1); }, 500); })(0);
  setInterval(function () { try { hookPay(); hookAttr(); hookDot(); hookDeath(); } catch (e) {} }, 5000);

  
  var VEIN = {
    knight: [['\u5b88\u8a93\u4e4b\u8840', '\u4f60 HP \u9ad8\u65bc 70% \u6642\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 \u22128%\uff1b\u5012\u4e0b\u524d\u628a\u4f60\u4e00\u534a\u7684\u6700\u5927 HP \u5206\u7d66\u5168\u968a\u7576\u8b77\u76fe\uff08\u6bcf\u5834\u4e00\u6b21\uff09\u3002'], ['\u5b64\u528d\u4e4b\u8840', '\u55ae\u4eba\u6642\u53d7\u5230\u7684\u50b7\u5bb3 \u221218%\u3001\u9020\u6210\u7684\u50b7\u5bb3 +12%\uff1b\u88ab\u982d\u76ee\u6253\u6642\u6bcf 12 \u79d2\u8209\u76fe\u4e00\u6b21\uff0c\u64cb\u4e0b\u5b83\u4e0b\u4e00\u62db\u91cd\u64ca\u7684 60%\u3002\u8a93\u7d04\u65ac\u5c0d\u982d\u76ee +36%\uff0c\u65ac\u5b8c\u528d\u8a93\u7559 1 \u5c64\u3002']],
    royal: [['\u4ec1\u541b\u4e4b\u8840', '\u6bcf 5 \u79d2\u628a\u4f60\u6700\u5927 HP 3% \u5206\u7d66 HP \u6700\u4f4e\u7684\u968a\u53cb\uff08\u4e0d\u6703\u8b93\u4f60\u5012\u4e0b\uff09\uff1b\u5168\u968a\uff08\u542b\u5bf5\u7269\u3001\u8b77\u885b\u3001\u53ec\u559a\u7269\uff09\u9020\u6210\u7684\u50b7\u5bb3 +5%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22125%\uff1b\u540c\u4f34\u5fa9\u6d3b\u6642\u9593 \u221230%\u3002\u738b\u65d7\u7bc4\u570d\u5167\u6cbb\u7642 +20%\uff0c\u63d2\u65d7\u6642\u5168\u968a\u89e3\u9664 1 \u500b\u6e1b\u76ca\u3002'], ['\u7368\u738b\u4e4b\u8840', '\u738b\u65d7\u7bc4\u570d\u5167\u53ea\u6709\u4f60\u4e00\u4eba\u6642\uff0c\u865f\u4ee4\u6548\u679c ×2.2\uff0c\u800c\u4e14\u96c6\u706b\u3001\u56fa\u5b88\u3001\u75be\u884c\u4e09\u7a2e\u540c\u6642\u751f\u6548\uff1b\u6bcf\u6253\u5012\u4e00\u96bb\u602a\uff0c\u4e0b\u4e00\u9762\u738b\u65d7\u63d0\u65e9 1.2 \u79d2\u3002']],
    elf: [['\u68ee\u8a9e\u8005', '\u6bcf 3 \u79d2\u66ff\u4e00\u540d\u968a\u53cb\u65bd\u653e\u5c6c\u6027\u795d\u798f 5 \u79d2\uff08\u706b\uff1a\u653b\u64ca +5%\u3001\u6c34\uff1a\u56de HP 2%\u3001\u98a8\uff1a\u6bcf\u6b21\u653b\u64ca 5% \u9023\u6253 2 \u4e0b\u3001\u5730\uff1a\u53d7\u5230\u7684\u50b7\u5bb3 \u22125%\uff09\u3002\u7cbe\u9748\u7bad\u6253\u4e2d\u6642\uff0c\u5168\u968a\u8eab\u4e0a\u7684\u795d\u798f\u5ef6\u9577 2 \u79d2\u3002'], ['\u5b64\u72fc\u4e4b\u8840', '\u55ae\u4eba\u6642\u8ddd\u96e2\u52a0\u6210\u4e0a\u9650\u518d +24%\uff1b\u7cbe\u9748\u7bad\u6253\u982d\u76ee\u5fc5\u5b9a\u7206\u64ca\uff0c\u4e26\u8b93\u5b83\u9677\u5165\u4f60\u6b66\u5668\u5c6c\u6027\u7684\u5f31\u9ede 4 \u79d2\u3002']],
    mage: [['\u8056\u8f1d\u4e4b\u8840', '\u4f60\u7684\u6cbb\u7642\u3001\u8b77\u76fe\u6548\u679c +20%\uff1bMP \u6bcf 2 \u79d2\u591a\u56de 1%\uff1b\u6bcf\u65bd\u653e 5 \u500b\u6cd5\u8853\uff0c\u4e0b\u4e00\u500b\u4e0d\u8017 MP\u3002\u5143\u7d20\u7206\u767c\u540c\u6642\u6cbb\u7642\u5168\u968a\uff08\u7206\u767c\u50b7\u5bb3\u7684 10%\uff0c\u6bcf\u4eba\u6700\u591a\u56de\u6700\u5927 HP 10%\uff09\u3002'], ['\u7981\u5492\u4e4b\u8840', '\u5834\u4e0a\u53ea\u5269 1 \u96bb\u602a\u6642\uff0c\u5143\u7d20\u7206\u767c ×1.8\uff1b\u5c0d\u982d\u76ee\u6cd5\u8853\u50b7\u5bb3 +12%\uff1b\u6bcf\u7b2c 3 \u6b21\u5143\u7d20\u7206\u767c\u4e0d\u6e05\u7a7a\u5c64\u6578\u3002']],
    dark: [['\u591c\u5f71\u4e4b\u8840', '\u88ab\u6253\u6642\u7d04\u4e00\u6210\u6574\u64ca\u9583\u958b\uff0c\u9583\u958b\u5f8c 2 \u79d2\u96b1\u8eab\u4e0d\u6703\u88ab\u6253\uff1b\u5f71\u6b65\u5f8c 3 \u79d2\u80cc\u523a\u50b7\u5bb3 +20%\uff0c\u4e0b\u4e00\u64ca\u9644 3 \u5c64\u6bd2\u3002'], ['\u7375\u9996\u4e4b\u8840', '\u5c0d\u982d\u76ee\u80cc\u523a\u50b7\u5bb3\u518d +36%\uff1b\u982d\u76ee HP \u4f4e\u65bc 30% \u6642\u7206\u64ca\u50b7\u5bb3\u518d +60%\uff1b\u6253\u982d\u76ee\u6642\u5f71\u6b65\u51b7\u537b \u22124 \u79d2\u3002']],
    warrior: [['\u92fc\u9435\u4e4b\u8840', '\u53d7\u5230\u7684\u50b7\u5bb3 \u221210%\uff0cHP \u4f4e\u65bc 30% \u6642\u518d \u221215%\uff1b\u72c2\u6012\u6642\u5468\u570d\u7684\u602a 3 \u79d2\u53ea\u6253\u4f60\u3014\u6b21\u5143\uff1a\u5168\u5834\u3015\uff1b\u72c2\u6012\u671f\u9593\u6bcf\u88ab\u6253\u4e00\u4e0b\u56de HP 0.5%\u3002'], ['\u72c2\u8840\u4e4b\u8840', 'HP \u6bcf\u5c11 10%\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +5%\uff08\u6700\u591a +45%\uff09\uff1b\u72c2\u6012\u4e2d\u5438\u8840 6%\uff1b\u72c2\u6012\u6301\u7e8c\u6642\u9593 +5 \u79d2\u3002']],
    dragon: [['\u6697\u9f8d\u4e4b\u8840', '\u6280\u80fd\u6bcf\u81ea\u5df1\u6263 1% HP\uff0c\u5168\u968a\u4e0b\u4e00\u64ca +2%\uff08\u6700\u591a +20%\uff09\uff1b\u4f60\u5438\u8840 5%\u3002\u6536\u5272\u6642\u56de\u5fa9\u9019\u6bb5\u6642\u9593\u81ea\u5df1\u6263\u6389\u7684 HP \u7684 30%\uff0c\u4e00\u534a\u5206\u7d66 HP \u6700\u4f4e\u7684\u968a\u53cb\u3002'], ['\u5c60\u9f8d\u4e4b\u8840', '\u5c0d\u982d\u76ee\u6bcf\u5c64\u525d\u843d\u518d +5% \u50b7\u5bb3\uff1b\u6536\u5272\u982d\u76ee\u6642\u5b83 3 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +18%\uff08\u7b97\u6613\u50b7\uff09\uff1b\u6536\u5272\u5f8c\u7acb\u523b\u56de 2 \u5c64\u525d\u843d\u3002']],
    illusion: [['\u5922\u4e4b\u8840', '\u5206\u8eab\u4e0a\u9650 +1\uff1b\u5206\u8eab\u88ab\u6253\u5012\u6642\u8b93\u653b\u64ca\u8005\u6df7\u4e82 1 \u79d2\uff08\u982d\u76ee 0.3 \u79d2\u786c\u76f4\uff09\uff1b\u5206\u8eab\u6d88\u5931\u6642\u5168\u968a\u96b1\u5f62 2 \u79d2\uff08\u6bcf 20 \u79d2\u4e00\u6b21\uff09\u3002'], ['\u93e1\u6211\u4e4b\u8840', '\u5206\u8eab\u53ea\u5269 1 \u500b\uff0c\u4f46\u50b7\u5bb3 ×2.4\uff1b\u5206\u8eab\u548c\u4f60\u6253\u540c\u4e00\u76ee\u6a19\u6642\u4f60\u7684\u50b7\u5bb3 +12%\uff1b\u5206\u8eab\u6d88\u5931\u524d\u7684\u6700\u5f8c\u4e00\u64ca ×6\u3002']]
  };
  var vein = function (i) { var v = VEIN[cls()] || VEIN[player && player.cls]; return v ? '\u3010' + v[i][0] + '\u3011' + v[i][1] : '\u89ba\u9192\u8077\u696d\u6c92\u6709\u547d\u8108\u3001\u661f\u8108\uff0c\u9ede\u4e86\u4e0d\u6703\u6709\u6548\u679c\u3002'; };
  W.__afkPgDesc = {
    sunShare: function () { var S = W.__afkScarab, v = S && S.mercPct ? Math.round(S.mercPct() * 100) : 30; return '\u50ad\u5175\u8eab\u4e0a\u7684\u8056\u7532\u87f2\uff08\u592a\u967d\u795e\uff09\u6253\u602a\u6642\u5206\u5230\u4f60\u90a3\u4e00\u4efd\u7684\u6bd4\u4f8b\uff1a\u6c92\u9ede 30%\uff1b50 \u9ede 40%\u3001100 \u9ede 50%\u3001200 \u9ede 60%\u3001300 \u9ede 70%\u3001400 \u9ede 80%\u3001500 \u9ede 90%\u3001600 \u9ede 100%\u3002\u76ee\u524d ' + v + '%\u3002'; },
    vein: function () { return '\u5718\u968a\u8def\u7dda\uff0c\u518d\u82b1 65 \u9ede\u958b\uff08\u8981\u5148\u958b\u8840\u8108\uff09\u3002' + vein(0); },
    star: function () { return '\u55ae\u4eba\u8def\u7dda\uff0c\u518d\u82b1 100 \u9ede\u958b\uff08\u8981\u5148\u958b\u8840\u8108\u3001\u547d\u8108\uff09\u3002\u300c\u55ae\u4eba\u300d\uff1d\u6c92\u6709\u5e36\u50ad\u5175\u51fa\u6230\u3002' + vein(1) + ' \u547d\u8108\u3001\u661f\u8108\u540c\u6642\u53ea\u751f\u6548\u4e00\u689d\uff0c\u5207\u63db\u4e00\u6b21 50,000 \u8840\u9f8d\u947d\u3002\u50ad\u5175\u7167\u81ea\u5df1\u7684\u5b9a\u4f4d\uff1a\u5766\u3001\u88dc\u3001\u8f14\u52a9\u578b\u8d70\u547d\u8108\uff0c\u8f38\u51fa\u578b\u8d70\u661f\u8108\uff08\u4f60\u53ea\u958b\u547d\u8108\u6642\u5168\u90e8\u8d70\u547d\u8108\uff09\uff1b\u50ad\u5175\u7684\u661f\u8108\u53ea\u5728\u6253\u982d\u76ee\u6642\u751f\u6548\u3002'; },
    cBase: '\u528d\u8a93\u3001\u738b\u65d7\u3001\u7cbe\u9748\u7bad\u3001\u5143\u7d20\u8f2a\u76e4\u3001\u80cc\u523a\u3001\u6012\u6c23\u3001\u525d\u843d\u3001\u5206\u8eab\u9019\u4e9b\u8077\u696d\u5e95\u5e36\u4f86\u7684\u52a0\u6210\u518d\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002', cCore: '\u6d41\u6d3e\u6838\u5fc3\u6253\u51fa\u7684\u984d\u5916\u50b7\u5bb3\u3001\u6cbb\u7642\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',
    cSkill: '\u6d41\u6d3e\u6280\u80fd\u7684\u50b7\u5bb3\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002', cChain: '\u72c2\u6012\u3001\u75be\u884c\u3001\u6230\u543c\u7b49\u6240\u6709\u300c\u9023\u6253 2 \u4e0b\u300d\u7684\u6a5f\u7387\u518d\u52a0\u9019\u500b\u767e\u5206\u9ede\u3002', cCombo: '\u96d9\u6838\u5171\u632f\u5408\u64ca\u7684\u51b7\u537b\uff0820 \u79d2\uff09\u7e2e\u77ed\u9019\u500b\u79d2\u6578\u3002',
    cBlood: '\u8840\u8108\u9020\u6210\u7684\u50b7\u5bb3\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002', cVein: '\u547d\u8108\u3001\u661f\u8108\u7684\u6548\u679c\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',
    bMix: '\u6df7\u50b7\u5171\u9cf4\u7684\u52a0\u6210\u518d\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002', bVuln: '\u6613\u50b7\u5408\u8a08\u4e0a\u9650\u5f9e 50% \u5f80\u4e0a\u52a0\u9019\u500b\u767e\u5206\u9ede\u3002', bEle: '\u5e36\u5c6c\u6027\u7684\u653b\u64ca\u50b7\u5bb3\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',
    bPen: '\u5e36\u5c6c\u6027\u7684\u653b\u64ca\u7121\u8996\u76ee\u6a19\u9019\u500b\u9ede\u6578\u7684\u5c6c\u6027\u6297\u6027\uff08\u6bcf 4 \u9ede\u7d04 +1% \u50b7\u5bb3\uff09\u3002', bWeak: '\u6253\u5230\u5c6c\u6027\u5f31\u9ede\u6642\uff0c\u524b\u5236\u591a\u51fa\u4f86\u7684\u50b7\u5bb3\u518d\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',
    bWpnEle: '\u6b66\u5668\u5c6c\u6027\u6bcf\u4e00\u968e\u7684\u52a0\u6210\uff08\u73fe\u5728 3%\uff09\u518d\u52a0\u9019\u500b\u767e\u5206\u9ede\u3002', bDot: '\u4e2d\u6bd2\uff0b\u51fa\u8840\u6bcf\u79d2\u7684\u50b7\u5bb3\u4e0a\u9650\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',
    mStat: '\u968a\u4f0d\u88e1\u7684\u50ad\u5175\u5f97\u5230\u4f60\u516d\u9805\u80fd\u529b\u7684\u9019\u500b\u767e\u5206\u6bd4\u3002', mUlt: '\u50ad\u5175\u5927\u7d55\u7684\u51b7\u537b\u7e2e\u77ed\u9019\u500b\u767e\u5206\u6bd4\u3002', mChain: '\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u57ce\u5821\u8b77\u885b\u6bcf\u6b21\u653b\u64ca\u6709\u9019\u500b\u6a5f\u7387\u9023\u6253 2 \u4e0b\u3002',
    mHp: '\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u57ce\u5821\u8b77\u885b\u7684\u6700\u5927 HP \u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002', mCap: '\u6bcf 100 \u9ede\u591a 1 \u96bb\u53ec\u559a\u7269\uff08\u6700\u591a +2\uff09\u3002', mRevive: '\u50ad\u5175\u3001\u5bf5\u7269\u3001\u8b77\u885b\u5012\u4e0b\u5f8c\u7684\u5fa9\u6d3b\u6642\u9593\u7e2e\u77ed\u9019\u500b\u767e\u5206\u6bd4\u3002',
    rProc: '\u907a\u7269\u7279\u6548\u7684\u89f8\u767c\u6a5f\u7387\u518d\u52a0\u9019\u500b\u767e\u5206\u9ede\u3002', rAsc: '\u6607\u83ef\u652f\u914d\u907a\u7269\u7684\u6548\u679c\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002', rAffix: '\u907a\u7269\u7b2c\u4e8c\u3001\u7b2c\u4e09\u8a5e\u7db4\u7684\u6548\u679c\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',
    rWpn: '\u907a\u7269\u89f8\u767c\u3001\u5171\u9cf4\u3001\u9b54\u64ca\u3001\u653b\u64ca\u65bd\u6cd5\u6253\u51fa\u7684\u50b7\u5bb3\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002', rSave: '\u907a\u7269\u7684\u7121\u6575\u3001\u4fdd\u4f4f 1 HP\u3001\u7ad9\u8d77\u4f86\u9019\u985e\u4fdd\u547d\u6548\u679c\u7684\u51b7\u537b\u7e2e\u77ed\u9019\u500b\u767e\u5206\u6bd4\u3002',
    xImmortal: '\u6bcf\u5834\u7b2c\u4e00\u6b21\u5012\u4e0b\u6642\u539f\u5730\u7ad9\u8d77\u4f86\uff0cHP 30%\u3002\u6392\u5728\u6240\u6709\u514d\u6b7b\u6548\u679c\u6700\u5f8c\uff0c\u524d\u9762\u7684\u64cb\u4e0b\u4f86\u5c31\u4e0d\u6703\u7528\u6389\u3002', xStop: '\u6bcf 120 \u79d2\u5168\u5834\u7684\u602a\u505c 2 \u79d2\uff08\u982d\u76ee 0.5 \u79d2\u786c\u76f4\uff09\u3002',
    xAll: '\u5929\u8ce6\u3001\u6975\u610f\u3001\u795e\u8056\u8863\u3001\u5323\u4e4b\u7684\u878d\u6703\u6548\u679c\u5168\u90e8 +10%\u3002', xAura: '\u5168\u968a\uff08\u542b\u540c\u4f34\uff09\u9020\u6210\u7684\u50b7\u5bb3 +5%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22125%\u3002',
    shareAll: '\u9019\u500b\u89d2\u8272\u5728\u540c\u4f34\u3001\u9802\u9ede\u5169\u7d44\u9ede\u7684\u6548\u679c\uff0c\u5957\u7528\u5230\u5e33\u865f\u88e1\u5168\u90e8\u89d2\u8272\uff08\u597d\u5e7e\u500b\u89d2\u8272\u90fd\u958b\u6642\uff0c\u540c\u4e00\u9805\u53d6\u9ede\u6700\u591a\u7684\u90a3\u500b\uff09\u3002',
    shareA: '\u8981\u5148\u958b\u5171\u4eab\u89e3\u653e\u3002\u9019\u500b\u89d2\u8272\u5728\u6d41\u6d3e\u6838\u5fc3\uff08A \u7d44\uff09\u9ede\u7684\u6548\u679c\uff0c\u4e5f\u5957\u7528\u5230\u5e33\u865f\u88e1\u5168\u90e8\u89d2\u8272\u3002',
    shareB: '\u8981\u5148\u89e3\u653e\u6d41\u6d3e\u6838\u5fc3\u3002\u9019\u500b\u89d2\u8272\u5728\u6df7\u50b7\u8207\u5c6c\u6027\uff08B \u7d44\uff09\u9ede\u7684\u6548\u679c\uff0c\u4e5f\u5957\u7528\u5230\u5e33\u865f\u88e1\u5168\u90e8\u89d2\u8272\u3002',
    shareD: '\u8981\u5148\u89e3\u653e\u6df7\u50b7\u8207\u5c6c\u6027\u3002\u9019\u500b\u89d2\u8272\u5728\u907a\u7269\uff08D \u7d44\uff09\u9ede\u7684\u6548\u679c\uff0c\u4e5f\u5957\u7528\u5230\u5e33\u865f\u88e1\u5168\u90e8\u89d2\u8272\u3002'
  };
  function decorate() {
    if (!on()) return;
    var ov = document.getElementById('growth-overlay'); if (!ov || ov.hidden || ov.classList.contains('hidden')) return;   
    var art = document.querySelector('article[data-paragon="star"]'); if (!art || art.querySelector('.p10k-vein')) return;
    if (!opened('star')) return;
    var cur = mode(), box = document.createElement('div'); box.className = 'p10k-vein'; box.style.cssText = 'margin-top:6px;display:flex;gap:6px;align-items:center;flex-wrap:wrap';
    box.innerHTML = '<span>\u76ee\u524d\u751f\u6548\uff1a<b>' + (cur === 'team' ? '\u547d\u8108' : '\u661f\u8108') + '</b></span><button type="button" data-p10k="' + (cur === 'team' ? 'solo' : 'team') + '">\u5207\u63db\u6210' + (cur === 'team' ? '\u661f\u8108' : '\u547d\u8108') + '\uff0850,000 \u8840\u9f8d\u947d\uff09</button>';
    box.querySelector('button').addEventListener('click', function (ev) {
      var to = ev.currentTarget.getAttribute('data-p10k'); if (!confirm('\u82b1 50,000 \u8840\u9f8d\u947d\uff0c\u628a\u751f\u6548\u7684\u8def\u7dda\u5207\u63db\u6210\u300c' + (to === 'team' ? '\u547d\u8108' : '\u661f\u8108') + '\u300d\uff1f')) return;
      try { G().transaction('\u547d\u8108\u5207\u63db', function () { G().spendBlood(50000); G().read(player).veinMode = to; }); log('\u5df2\u5207\u63db\u6210' + (to === 'team' ? '\u547d\u8108' : '\u661f\u8108')); box.remove(); }
      catch (e) { alert(e && e.message || String(e)); }
    });
    art.appendChild(box);
  }
  (function nm(n) { var Cg = C(); if (Cg && Cg.paragon.bloodline) { Cg.paragon.bloodline.name = '\u8840\u8108'; return; } if (n < 60) setTimeout(function () { nm(n + 1); }, 500); })(0);
  setInterval(function () { try { decorate(); } catch (e) {} }, 1000);
  W.__afkParagon10k = { val: val, mode: mode, solo: solo, scanShare: scanShare, S: S };
})();

}catch(e){try{console.error("[pack] afk-paragon10k.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var tester = function () { return true; };   
  function hash(s) { var h = 2166136261; s = String(s || ''); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  var SHIELD = [
    'M2 2H38V22C38 36 28 43 20 46C12 43 2 36 2 22Z',
    'M3 2H37V26C37 37 29 45 20 46C11 45 3 37 3 26Z',
    'M20 1L38 8V24C38 36 28 44 20 47C12 44 2 36 2 24V8Z',
    'M3 2H37V40L20 46L3 40Z',
    'M2 6Q11 1 20 5Q29 1 38 6V26C38 38 28 44 20 47C12 44 2 38 2 26Z'
  ];
  
  var DIV = [
    '',
    '<rect x="20" y="0" width="20" height="48"/>',
    '<rect x="0" y="24" width="40" height="24"/>',
    '<polygon points="0,0 40,48 40,0"/>',
    '<rect x="20" y="0" width="20" height="24"/><rect x="0" y="24" width="20" height="24"/>',
    '<polygon points="0,44 20,22 40,44 40,48 0,48"/>',
    '<polygon points="0,0 7,0 40,40 40,48 33,48 0,8"/><polygon points="40,0 33,0 0,40 0,48 7,48 40,8"/>',
    '<rect x="16" y="0" width="8" height="48"/><rect x="0" y="17" width="40" height="8"/>',
    '<rect x="0" y="0" width="40" height="11"/>',
    '<polygon points="0,0 20,26 40,0"/>'
  ];
  
  var CHARGE = [
    '<polygon points="20,12 22.6,19.6 30.5,19.6 24.1,24.3 26.6,32 20,27.3 13.4,32 15.9,24.3 9.5,19.6 17.4,19.6"/>',
    '<path d="M24 12A11 11 0 1 0 24 34A8.5 8.5 0 1 1 24 12Z"/>',
    '<path d="M19 9H21V27H25V29H21V32H23V34H17V32H19V29H15V27H19Z"/>',
    '<path d="M11 30V17L15 22L20 14L25 22L29 17V30Z"/><rect x="11" y="31" width="18" height="3"/>',
    '<path d="M20 10C23 15 29 18 27 26C26 31 23 34 20 34C16 34 13 31 13 27C13 22 17 20 17 15C19 18 20 20 20 22C22 19 21 14 20 10Z"/>',
    '<path d="M10 28C10 18 17 12 30 11C26 14 27 16 24 18C28 18 27 21 23 22C26 23 24 26 20 26C21 28 18 30 10 28Z"/>',
    '<path d="M13 34V19H15V15H18V19H22V15H25V19H27V34H22V28A2 2 0 0 0 18 28V34Z"/>',
    '<path d="M9 23Q20 12 31 23Q20 34 9 23Z"/><circle cx="20" cy="23" r="4" fill="var(--bg)"/>',
    '<polygon points="23,9 13,25 19,25 16,37 27,20 21,20"/>',
    '<path d="M19 35V28H12L17 22H14L20 13L26 22H23L28 28H21V35Z"/>',
    '<polygon points="20,10 29,23 20,36 11,23"/>',
    '<path d="M13 21A7 7 0 0 1 27 21C27 25 25 26 25 29H15C15 26 13 25 13 21Z"/><rect x="16" y="30" width="8" height="4"/><circle cx="17.3" cy="21" r="1.8" fill="var(--bg)"/><circle cx="22.7" cy="21" r="1.8" fill="var(--bg)"/>',
    '<path d="M21 10H23V36H21Z"/><path d="M23 12C30 12 32 18 30 24C27 22 25 22 23 22Z"/>',
    '<circle cx="20" cy="23" r="6"/><path d="M20 11V14M20 32V35M8 23H11M29 23H32M11.5 14.5L13.6 16.6M26.4 29.4L28.5 31.5M11.5 31.5L13.6 29.4M26.4 16.6L28.5 14.5" stroke="var(--fg)" stroke-width="2.4" fill="none"/>',
    '<path d="M11 15L15 19L14 13L20 18L26 13L25 19L29 15L27 26C25 31 23 34 20 35C17 34 15 31 13 26Z"/><circle cx="17" cy="23" r="1.3" fill="var(--bg)"/><circle cx="23" cy="23" r="1.3" fill="var(--bg)"/>',
    '<circle cx="15" cy="15" r="4"/><path d="M17.5 17.5L29 29L27 31L25 29L23 31L21 29L24.5 25.5L15.5 16.5Z"/>',
    '<path d="M20 34C12 29 9 24 11 19C12.5 15 17 14 20 18C23 14 27.5 15 29 19C31 24 28 29 20 34Z"/>',
    '<path d="M12 12L28 34M28 12L12 34" stroke="var(--fg)" stroke-width="3.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="28" cy="12" r="2.2"/>'
  ];
  var COLORS = ['#b91c1c', '#1d4ed8', '#15803d', '#6d28d9', '#1f2937', '#c2410c', '#0f766e', '#9d174d'];
  var METALS = ['#e8c547', '#e5e7eb'];

  function design(seed, salt) {
    var h = hash(seed + '#' + (salt || 0)), r = function (n) { var v = h % n; h = ((Math.floor(h / n) ^ Math.imul(h, 2654435761)) >>> 0); return v; };
    var sh = r(SHIELD.length), dv = r(DIV.length), ch = r(CHARGE.length), c1 = r(COLORS.length), c2 = r(COLORS.length - 1), mt = r(2), inv = r(3) === 0;
    if (c2 >= c1) c2++;
    return { sh: sh, dv: dv, ch: ch, c1: c1, c2: c2, mt: mt, inv: inv, key: [sh, dv, ch, c1, dv ? c2 : 0, mt, inv ? 1 : 0].join('.') };
  }
  function svg(d) {
    var field = d.inv ? METALS[d.mt] : COLORS[d.c1], second = d.inv ? COLORS[d.c1] : COLORS[d.c2], fg = d.inv ? COLORS[d.c2] : METALS[d.mt];
    var id = 'c' + d.key.replace(/\./g, '_');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 48" style="--fg:' + fg + ';--bg:' + field + '">'
      + '<defs><clipPath id="' + id + '"><path d="' + SHIELD[d.sh] + '"/></clipPath>'
      + '<linearGradient id="g' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>'
      + '<g clip-path="url(#' + id + ')"><rect width="40" height="48" fill="' + field + '"/><g fill="' + second + '">' + DIV[d.dv] + '</g>'
      + '<g fill="' + fg + '" stroke="#111" stroke-width=".7" stroke-linejoin="round">' + CHARGE[d.ch] + '</g>'
      + '<rect width="40" height="48" fill="url(#g' + id + ')"/></g>'
      + '<path d="' + SHIELD[d.sh] + '" fill="none" stroke="#111" stroke-width="2.2"/><path d="' + SHIELD[d.sh] + '" fill="none" stroke="' + METALS[d.mt] + '" stroke-width=".9" stroke-opacity=".85"/></svg>';
  }
  
  var CACHE = {}, USED = {};
  function world() { try { var w = typeof npcClanGetWorld === 'function' ? npcClanGetWorld(player) : null; return w && Array.isArray(w.clans) ? w.clans.filter(Boolean) : []; } catch (e) { return []; } }
  var lastWorld = '';
  function assignWorld() {
    var L = world(), sig = L.map(function (c) { return c.id; }).join(',');
    if (sig === lastWorld) return; lastWorld = sig;
    L.forEach(function (c) { of(c); });
  }
  function of(clan) {
    var seed = clan && typeof clan === 'object' ? (clan.id || '') + '|' + (clan.name || '') : String(clan || '');
    var c = CACHE[seed]; if (c) return c;
    var d, s = 0; do { d = design(seed, s++); } while (USED[d.key] && s < 50);
    USED[d.key] = seed;
    c = CACHE[seed] = { key: d.key, url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(d)) };
    return c;
  }
  function img(clan, px, extra) { var c = of(clan); return '<img class="afk-crest" src="' + c.url + '" alt="" width="' + (px || 20) + '" height="' + Math.round((px || 20) * 1.2) + '" style="display:inline-block;vertical-align:middle;flex:none;filter:drop-shadow(0 1px 1px rgba(0,0,0,.7))' + (extra || '') + '">'; }
  
  function pick(n) {
    assignWorld();
    var L = world(); if (!L.length) { var o = []; for (var i = 0; i < n; i++) o.push({ name: '\u8840\u76df' + (i + 1), id: 'x' + i + '-' + Math.random() }); return o; }
    var war = L.filter(function (c) { return c.war || c.hostile; }), rest = L.filter(function (c) { return !(c.war || c.hostile); });
    var sh = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
    return sh(war).concat(sh(rest)).slice(0, n);
  }
  W.__afkCrest = { of: of, img: img, pick: pick, design: design, svg: svg };

  
  function hookList() {
    var o = W._npcClanHostilePanelHtml; if (typeof o !== 'function' || o.__crest) return;
    var f = function () {
      var html = o.apply(this, arguments);
      try {
        if (!tester()) return html;
        assignWorld();
        var esc = typeof clanEsc === 'function' ? clanEsc : function (x) { return String(x); };
        world().forEach(function (c) {
          var a = '<div class="font-bold text-slate-100 truncate">' + esc(c.name) + '</div>';
          var i = html.indexOf(a); if (i < 0) return;
          html = html.slice(0, i) + '<div class="font-bold text-slate-100 truncate" style="display:flex;align-items:center;gap:8px">' + img(c, 34) + '<span class="truncate">' + esc(c.name) + '</span></div>' + html.slice(i + a.length);
        });
      } catch (e) {}
      return html;
    };
    f.__crest = true; W._npcClanHostilePanelHtml = f; try { (0, eval)('_npcClanHostilePanelHtml = window._npcClanHostilePanelHtml'); } catch (e) {}
  }
  hookList(); W.addEventListener('load', hookList); setTimeout(hookList, 3000);
})();

}catch(e){try{console.error("[pack] afk-clancrest.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'limitbreak', name: '\u9650\u754c\u89e3\u653e', group: '\u904a\u6232\u73a9\u6cd5',
    desc: '\u4e8c\u8f49\u5f8c\u6bcf\u500b\u8077\u696d\u5404\u6709\u4e00\u500b\u4f9d\u72c0\u614b\u8b8a\u5f37\u7684\u88ab\u52d5\uff08\u6cd5\u5e2b\u770b MP\u3001\u9a0e\u58eb\u770b HP\u3001\u6230\u58eb\u770b\u640d\u5931\u7684 HP\u3001\u9f8d\u9a0e\u58eb\u770b\u653b\u901f\u3001\u5e7b\u8853\u58eb\u770b\u6b66\u5668\u3001\u738b\u65cf\u770b\u968a\u4f0d\u4eba\u6578\u3001\u5996\u7cbe\u770b\u654f\u6377\u8207\u7cbe\u795e\u3001\u9ed1\u6697\u5996\u7cbe\u770b\u529b\u91cf\uff09' });
  if (T && !T.enabled('limitbreak')) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  var boost = function (a) { try { return 1 + Math.max(0, N(W.__afkLimitBreakBoost && W.__afkLimitBreakBoost(a))) / 100; } catch (e) { return 1; } };
  var on = function (a) { return !!(a && a.cls && !a.classicMode && N(a.rebirth) >= 2 && !(P() && P().classicMode)); };
  var isPlayer = function (a) { return a === P(); };
  var hpOf = function (a) { var m = N(a.mhp); if (m <= 0) return 1; return Math.max(0, Math.min(1, (isPlayer(a) ? N(a.hp) : N(a.curHp != null ? a.curHp : a.hp)) / m)); };
  var mpOf = function (a) { var m = N(a.mmp); if (m <= 0) return 0; return Math.max(0, Math.min(1, N(a.mp) / m)); };
  var stat = function (a, k) {
    try { if (isPlayer(a) && typeof W.__afkStatTotal === 'function') { var v = N(W.__afkStatTotal(k)); if (v > 0) return v; } } catch (e) {}
    var d = a.d || {}; return Math.max(N(d._raw && d._raw[k]), N(d[k]));
  };
  var party = function () { try { return typeof partyActiveMemberCount === 'function' ? N(partyActiveMemberCount()) : 1; } catch (e) { return 1; } };
  var illusionGap = function (a) {
    var w = a.eq && a.eq.wpn, d = w && typeof DB !== 'undefined' && DB.items[w.id]; if (!d) return 0;
    var en = N(w.en), big = N(d.dmgL) + en, small = N(d.dmgS) + en;
    return big * (stat(a, 'int') + 150) - small * (stat(a, 'wis') + 50);
  };
  var dragonLayers = function () {
    try { var t = typeof playerAttackIntervalTicks === 'function' ? N(playerAttackIntervalTicks(false)) : 0; if (t <= 0) return 0; var aps = 10 / t; return Math.max(0, Math.min(10, Math.floor((aps - 1) * 5))); } catch (e) { return 0; }
  };
  var illuSet = null;
  var illuSk = function (sk) { if (!illuSet) { illuSet = new Set(); Object.keys(DB.skills).forEach(function (k) { var x = DB.skills[k]; if (/^sk_illu_/.test(k) && x && x.type === 'atk' && (x.dmgDice || x.multiDmg)) illuSet.add(x); }); } return illuSet.has(sk); };

  
  var LB = {
    mage: function (a) { return 50 * mpOf(a) * boost(a); },
    knight: function (a) { return 50 * hpOf(a) * boost(a); },
    warrior: function (a) { return 30 * (1 - hpOf(a)) * boost(a); },
    dragon: function (a) { return isPlayer(a) ? Math.floor(dragonLayers() * boost(a)) : 0; },
    illusion: function (a) { return Math.min(30, Math.max(0, illusionGap(a)) / 200) * boost(a); },
    royal: function (a) { return 15 * Math.min(8, party()) / 8 * boost(a); },
    elfBow: function (a) { return Math.min(15, stat(a, 'dex') / 30) * boost(a); },
    elfPet: function (a) { return Math.min(15, stat(a, 'wis') / 30) * boost(a); },
    dark: function (a) { return Math.min(50, stat(a, 'str') / 10) * boost(a); }
  };

  
  var hookDamage = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.__afkLB) return;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var r = o.apply(this, arguments);
      try {
        if (r > 0 && on(actor)) {
          var k = (opt && opt.kind) || '', m = 1;
          if (actor.cls === 'mage' && k !== 'true') m = 1 + LB.mage(actor) / 100;
          else if (actor.cls === 'warrior' && k !== 'true') m = 1 + LB.warrior(actor) / 100;
          else if (actor.cls === 'elf' && k === 'ranged') m = 1 + LB.elfBow(actor) / 100;
          else if (actor.cls === 'dark' && k === 'dot') m = 1 + LB.dark(actor) / 100;
          if (m !== 1) r = Math.max(1, Math.floor(r * m));
        }
      } catch (e) {}
      return r;
    };
    C.__afkLB = true;   
  };
  hookDamage(); W.addEventListener('load', hookDamage);

  
  var hookSpell = function () {
    var o = W.__afkSpellRoll; if (typeof o !== 'function' || W.__afkLBSpell) return; W.__afkLBSpell = true;
    var f = function (a, t, sk) {
      var r = o.apply(this, arguments);
      try { if (a && a.cls === 'illusion' && on(a) && sk && illuSk(sk)) { var b = LB.illusion(a); if (b > 0) { r = r || { mult: 1 }; r.mult = (r.mult == null ? 1 : r.mult) * (1 + b / 100); } } } catch (e) {}
      return r;
    };
    f.__afkLB = true; W.__afkSpellRoll = f;
  };
  hookSpell(); W.addEventListener('load', hookSpell);

  
  var hookComp = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.companionDamage !== 'function' || R.__afkLB) return;
    var o = R.companionDamage;
    R.companionDamage = function (owner) {
      var v = o.apply(this, arguments);
      try { if (v > 0 && owner && owner.cls === 'elf' && on(owner)) v = Math.max(1, Math.floor(v * (1 + LB.elfPet(owner) / 100))); } catch (e) {}
      return v;
    };
    R.__afkLB = true;
  };
  hookComp(); W.addEventListener('load', hookComp);

  
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent) { return (ent && ent.cls === 'royal' && on(ent)) ? 1 - LB.royal(ent) / 100 : 1; });
  var hookTaken = function () {
    var o = W.__afkTaken; if (typeof o !== 'function' || W.__afkLBTaken) return; W.__afkLBTaken = true;
    var f = function (ent, dmg) {
      var v = o.apply(this, arguments);
      try { if (v > 0 && ent && ent.cls === 'knight' && on(ent)) v = Math.max(0, Math.floor(v * (1 - LB.knight(ent) / 100))); } catch (e) {}
      return v;
    };
    f.__afkLB = true; W.__afkTaken = f;
  };
  hookTaken(); W.addEventListener('load', hookTaken);

  
  if (typeof W.weakExposeMaxLayers === 'function' && !W.weakExposeMaxLayers.__afkLB) {
    var oW = W.weakExposeMaxLayers;
    var fW = function () { var v = oW.apply(this, arguments); try { var p = P(); if (p && p.cls === 'dragon' && on(p)) v += LB.dragon(p); } catch (e) {} return v; };
    fW.__afkLB = true; W.weakExposeMaxLayers = fW; try { (0, eval)('weakExposeMaxLayers = window.weakExposeMaxLayers'); } catch (e) {}
  }

  
  var fmt = function (x) { return (Math.round(x * 10) / 10).toString(); };
  var describe = function (a) {
    a = a || P(); if (!a) return null;
    var base = { mage: '\u6cd5\u5e2b', knight: '\u9a0e\u58eb', warrior: '\u6230\u58eb', dragon: '\u9f8d\u9a0e\u58eb', illusion: '\u5e7b\u8853\u58eb', royal: '\u738b\u65cf', elf: '\u5996\u7cbe', dark: '\u9ed1\u6697\u5996\u7cbe' };
    var rule = {
      mage: 'MP \u8d8a\u591a\uff0c\u9020\u6210\u7684\u50b7\u5bb3\u8d8a\u9ad8\uff08MP \u6eff +50%\uff09',
      knight: 'HP \u8d8a\u9ad8\uff0c\u53d7\u5230\u7684\u50b7\u5bb3\u8d8a\u5c11\uff08HP \u6eff \u221250%\uff0c\u53e6\u5916\u8a08\u7b97\u3001\u4e0d\u53d7\u6e1b\u50b7\u4e0a\u9650\u9650\u5236\uff09',
      warrior: 'HP \u8d8a\u5c11\uff0c\u9020\u6210\u7684\u50b7\u5bb3\u8d8a\u9ad8\uff08\u6700\u591a +30%\uff09',
      dragon: '\u653b\u64ca\u901f\u5ea6\u8d8a\u5feb\uff0c\u5f31\u9ede\u66dd\u5149\u5c64\u6578\u4e0a\u9650\u8d8a\u9ad8\uff08\u6700\u591a +10 \u5c64\uff09',
      illusion: '\u6b66\u5668\u5927\u50b7×(\u667a\u529b\uff0b150) \u8207 \u5c0f\u50b7×(\u7cbe\u795e\uff0b50) \u5dee\u8ddd\u8d8a\u5927\uff0c\u5e7b\u89ba\u7cfb\u6cd5\u8853\u50b7\u5bb3\u8d8a\u9ad8\uff08\u6700\u591a +30%\uff09',
      royal: '\u968a\u4f0d\u4eba\u6578\u8d8a\u591a\uff0c\u53d7\u5230\u7684\u50b7\u5bb3\u8d8a\u5c11\uff088 \u4eba \u221215%\uff09',
      elf: '\u654f\u6377\u8d8a\u9ad8\uff0c\u9060\u8ddd\u96e2\u653b\u64ca\u50b7\u5bb3\u8d8a\u9ad8\uff08\u6700\u591a +15%\uff09\uff1b\u7cbe\u795e\u8d8a\u9ad8\uff0c\u5bf5\u7269\u8207\u53ec\u559a\u7269\u50b7\u5bb3\u8d8a\u9ad8\uff08\u6700\u591a +15%\uff09',
      dark: '\u529b\u91cf\u8d8a\u9ad8\uff0c\u4e2d\u6bd2\u3001\u6d41\u8840\u7b49\u6301\u7e8c\u50b7\u5bb3\u8d8a\u9ad8\uff08\u6700\u591a +50%\uff09'
    }[a.cls];
    if (!rule) return null;
    var now = '';
    if (on(a)) {
      if (a.cls === 'mage') now = '\u9020\u6210\u7684\u50b7\u5bb3 +' + fmt(LB.mage(a)) + '%';
      else if (a.cls === 'knight') now = '\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + fmt(LB.knight(a)) + '%';
      else if (a.cls === 'warrior') now = '\u9020\u6210\u7684\u50b7\u5bb3 +' + fmt(LB.warrior(a)) + '%';
      else if (a.cls === 'dragon') now = '\u5f31\u9ede\u66dd\u5149\u4e0a\u9650 +' + LB.dragon(a) + ' \u5c64';
      else if (a.cls === 'illusion') now = '\u5e7b\u89ba\u7cfb\u6cd5\u8853 +' + fmt(LB.illusion(a)) + '%';
      else if (a.cls === 'royal') now = '\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + fmt(LB.royal(a)) + '%';
      else if (a.cls === 'elf') now = '\u9060\u8ddd\u96e2 +' + fmt(LB.elfBow(a)) + '%\u3001\u5bf5\u7269\u8207\u53ec\u559a\u7269 +' + fmt(LB.elfPet(a)) + '%';
      else if (a.cls === 'dark') now = '\u6301\u7e8c\u50b7\u5bb3 +' + fmt(LB.dark(a)) + '%';
    }
    return { cls: base[a.cls], rule: rule, active: on(a), now: now };
  };
  W.__afkLimitBreak = { on: on, value: LB, describe: describe, boost: boost };
})();

}catch(e){try{console.error("[pack] afk-limitbreak.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'talent2', name: '\u7b2c\u4e8c\u5957\u5929\u8ce6\u300c\u6975\u610f\u300d', group: '\u904a\u6232\u73a9\u6cd5', desc: '\u5dd4\u5cf0 500 \u7b49\u958b\u653e\u7684\u7b2c\u4e8c\u5957\u5929\u8ce6\uff08\u516d\u7cfb\u9078\u4e09\u3001\u878d\u6703 20 \u7a2e\u7d44\u5408\u3001\u53ef\u5347\u661f\uff09' });
  if (T && !T.enabled('talent2')) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var G = function () { return W.LineageGrowth; };
  var now = function () { return Date.now(); };

  
  var SEC = [['A', 5, 1], ['B', 5, 1], ['N1', 5, 2], ['N2', 5, 2], ['N3', 3, 3], ['K', 1, 5]];
  var SECNAME = { A: 'A', B: 'B', N1: 'N1', N2: 'N2', N3: 'N3', K: '\u6838\u5fc3' };
  var STAR_COST = [3, 10, 10, 15], STAR_MULT = [1, 1.2, 1.8, 2];
  var five = function (a, b) { return [a, a, a, a, b]; };
  var DIRS = {
    crit: { name: '\u65b7\u7f6a', sub: '\u7206\u64ca', color: '#e05252', A: five({ critRate: .3 }, { critRate: 1, critDmg: 5 }), B: five({ critDmg: 2 }, { critDmg: 2 }), N1: { critIgnore: 1 }, N2: { critDmg: 3 },
      N3: [{ critRate: 1 }, { critDmg: 6 }, { critHeal: .5 }], K: { critK: 1 }, kName: '\u65b7\u7f6a', kText: '\u9023\u7e8c 3 \u6b21\u7206\u64ca\u5f8c\uff0c\u4e0b\u4e00\u6b21\u4e00\u822c\u653b\u64ca\u5fc5\u5b9a\u662f\u5f37\u529b\u4e00\u64ca\uff08\u50b7\u5bb3 ×1.5\uff0c\u518d\u52a0\u7206\u64ca\u50b7\u5bb3 +50%\uff09\uff1b\u51b7\u537b 6 \u79d2' },
    chase: { name: '\u9023\u74b0', sub: '\u8ffd\u64ca', color: '#f08a3c', A: five({ aspd: .5 }, { aspd: 2 }), B: five({ chase: .3 }, { chase: 1 }), N1: { chaseDmg: 3 }, N2: { aspd: 1 },
      N3: [{ chase: 1 }, { chaseDmg: 5 }, { chaseMp: 1 }], K: { chaseK: 1 }, kName: '\u9023\u74b0', kText: '\u6bcf\u7b2c 10 \u6b21\u4e00\u822c\u653b\u64ca\uff0c\u5fc5\u5b9a\u8ffd\u64ca 2 \u6b21' },
    dot: { name: '\u8755\u9aa8', sub: '\u6301\u7e8c\u50b7\u5bb3', color: '#62b85a', A: five({ dot: 1 }, { dot: 3 }), B: five({ debuffDur: 2 }, { debuffDur: 2 }), N1: { vsDebuff: 1 }, N2: { dot: 2 },
      N3: [{ debuffHit: 2 }, { dot: 5 }, { dotSpread: 1 }], K: { dotK: 1 }, kName: '\u8755\u9aa8', kText: '\u76ee\u6a19\u8eab\u4e0a\u6bcf\u6709 1 \u7a2e\u8ca0\u9762\u72c0\u614b\uff0c\u4f60\u5c0d\u5b83\u7684\u50b7\u5bb3 +3%\uff0c\u6700\u591a +15%' },
    boss: { name: '\u5f81\u738b', sub: '\u982d\u76ee', color: '#d9a441', A: five({ boss: .5 }, { boss: 2 }), B: five({ bossDef: .3 }, { bossDef: 1 }), N1: { bossCrit: .5 }, N2: { boss: 1 },
      N3: [{ bossLow: 5 }, { bossSkillDef: 3 }, { bossIgnore: 2 }], K: { bossK: 1 }, kName: '\u5f81\u738b', kText: '10 \u79d2\u5167\u5c0d\u540c\u4e00\u96bb\u982d\u76ee\u547d\u4e2d 20 \u6b21\uff0c\u63a5\u4e0b\u4f86 10 \u79d2\u4f60\u5c0d\u5b83\u7684\u50b7\u5bb3 +10%\uff1b\u51b7\u537b 20 \u79d2' },
    guard: { name: '\u58c1\u58d8', sub: '\u9632\u5b88', color: '#7d8fa8', A: five({ finalDef: .2 }, { finalDef: 1 }), B: five({ hp: 1 }, { hp: 3 }), N1: { shield: 2 }, N2: { aoeDef: 1 },
      N3: [{ critDef: 5 }, { dotDef: 5 }, { lowDef: 5 }], K: { guardK: 1 }, kName: '\u58c1\u58d8', kText: '\u55ae\u6b21\u53d7\u5230\u8d85\u904e\u6700\u5927 HP 30% \u7684\u50b7\u5bb3\u6642\uff0c\u90a3\u4e00\u4e0b\u6e1b\u534a\uff1b\u51b7\u537b 20 \u79d2' },
    time: { name: '\u6642\u5f8b', sub: '\u51b7\u537b', color: '#6cc6d9', A: five({ cdr: .2 }, { cdr: 1 }), B: five({ mpCut: .5 }, { mpCut: 2 }), N1: { buffDur: 2 }, N2: { castSpd: 1 },
      N3: [{ classCd: 3 }, { dragonCd: 3 }, { cdReset: 2 }], K: { timeK: 1 }, kName: '\u6642\u5f8b', kText: '\u6bcf\u65bd\u653e 5 \u6b21\u6d41\u6d3e\u6280\u80fd\uff0c\u4e0b\u4e00\u6b21\u4e0d\u9032\u51b7\u537b\uff08\u5927\u7d55\u9664\u5916\uff09' }
  };
  var ORDER = ['crit', 'chase', 'dot', 'boss', 'guard', 'time'];
  var LABEL = {
    critRate: ['\u7206\u64ca\u7387', ' \u767e\u5206\u9ede'], critDmg: ['\u7206\u64ca\u50b7\u5bb3', '%'], critIgnore: ['\u7206\u64ca\u6642\u7121\u8996\u76ee\u6a19\u50b7\u5bb3\u6e1b\u514d', '%'], critHeal: ['\u7206\u64ca\u6642\u56de\u5fa9\u6700\u5927 HP', '%\uff08\u6bcf\u79d2\u6700\u591a 1 \u6b21\uff09'],
    aspd: ['\u653b\u64ca\u901f\u5ea6', '%'], chase: ['\u8ffd\u64ca\u6a5f\u7387', '%'], chaseDmg: ['\u8ffd\u64ca\u3001\u9023\u64ca\u9020\u6210\u7684\u50b7\u5bb3', '%'], chaseMp: ['\u8ffd\u64ca\u547d\u4e2d\u56de MP', ''],
    dot: ['\u4e2d\u6bd2\u3001\u6d41\u8840\u3001\u71c3\u71d2\u50b7\u5bb3', '%'], debuffDur: ['\u4f60\u65bd\u52a0\u7684\u8ca0\u9762\u72c0\u614b\u6301\u7e8c\u6642\u9593', '%'], vsDebuff: ['\u5c0d\u6709\u8ca0\u9762\u72c0\u614b\u7684\u76ee\u6a19\u50b7\u5bb3', '%'], debuffHit: ['\u8ca0\u9762\u72c0\u614b\u547d\u4e2d', '%'], dotSpread: ['\u76ee\u6a19\u6b7b\u4ea1\u6642\uff0c\u8eab\u4e0a\u7684\u4e2d\u6bd2\u3001\u6d41\u8840\u50b3\u7d66\u6700\u8fd1\u4e00\u96bb\u602a', ''],
    boss: ['\u5c0d\u982d\u76ee\u50b7\u5bb3', '%'], bossDef: ['\u53d7\u5230\u982d\u76ee\u50b7\u5bb3', '%', true], bossCrit: ['\u5c0d\u982d\u76ee\u7206\u64ca\u50b7\u5bb3', '%'], bossLow: ['\u982d\u76ee HP < 30% \u6642\u50b7\u5bb3', '%'], bossSkillDef: ['\u53d7\u5230\u982d\u76ee\u7684\u9b54\u6cd5\u50b7\u5bb3', '%', true], bossIgnore: ['\u5c0d\u982d\u76ee\u7121\u8996\u50b7\u5bb3\u6e1b\u514d', '%'],
    finalDef: ['\u6700\u7d42\u6e1b\u50b7', '%'], hp: ['HP \u4e0a\u9650', '%'], shield: ['\u81ea\u5df1\u7522\u751f\u7684\u8b77\u76fe\u91cf', '%'], aoeDef: ['\u53d7\u5230\u7684\u9b54\u6cd5\uff08\u7bc4\u570d\uff09\u50b7\u5bb3', '%', true], critDef: ['\u53d7\u5230\u7684\u7206\u64ca\u50b7\u5bb3', '%', true], dotDef: ['\u53d7\u5230\u7684\u6301\u7e8c\u50b7\u5bb3', '%', true], lowDef: ['HP < 30% \u6642\u6e1b\u50b7', '%'],
    cdr: ['\u65bd\u6cd5\u51b7\u537b', '%', true], mpCut: ['MP \u6d88\u8017', '%', true], buffDur: ['\u81ea\u5df1\u65bd\u653e\u7684\u589e\u76ca\u6301\u7e8c\u6642\u9593', '%'], castSpd: ['\u65bd\u6cd5\u901f\u5ea6', '%'], classCd: ['\u6d41\u6d3e\u6280\u80fd\u51b7\u537b', '%', true], dragonCd: ['\u9f8d\u8a9e\u7d55\u6280\u51b7\u537b', '%', true], cdReset: ['\u65bd\u653e\u6d41\u6d3e\u6280\u80fd\u5f8c\u91cd\u7f6e\u8a72\u6280\u80fd\u51b7\u537b\u7684\u6a5f\u7387', '%']
  };
  var COMBO = {
    'crit+chase+dot': ['\u8165\u98a8', '\u7206\u64ca\u6216\u8ffd\u64ca\u547d\u4e2d\u6642\uff0c10% \u6a5f\u7387\u8b93\u76ee\u6a19\u7684\u4e2d\u6bd2\u3001\u6d41\u8840\u7acb\u523b\u591a\u8df3\u4e00\u6b21', { gore: 10 }],
    'crit+chase+boss': ['\u5f12\u738b', '\u5c0d\u982d\u76ee\u7684\u8ffd\u64ca\uff0c\u50b7\u5bb3 +20%', { kingChase: 20 }],
    'crit+chase+guard': ['\u5203\u821e', '\u6bcf\u6b21\u7206\u64ca\u6216\u8ffd\u64ca\uff0c\u53d7\u5230\u7684\u50b7\u5bb3 \u22121%\uff085 \u79d2\uff0c\u6700\u591a 10 \u5c64\uff09', { bladeDance: 1 }],
    'crit+chase+time': ['\u75be\u5203', '\u6bcf\u6b21\u7206\u64ca\uff0c\u6240\u6709\u6d41\u6d3e\u6280\u80fd\u51b7\u537b \u22120.2 \u79d2\uff08\u6bcf\u79d2\u6700\u591a 1 \u6b21\uff0c\u5927\u7d55\u9664\u5916\uff09', { swift: .2 }],
    'crit+dot+boss': ['\u526e\u5211', '\u5c0d\u4e2d\u6bd2\u6216\u6d41\u8840\u7684\u982d\u76ee\uff0c\u7206\u64ca\u50b7\u5bb3 +20%', { flay: 20 }],
    'crit+dot+guard': ['\u6bd2\u7532', '\u53d7\u5230\u653b\u64ca\u6642 10% \u6a5f\u7387\u8b93\u653b\u64ca\u8005\u4e2d\u6bd2\uff08\u6bcf\u79d2\u4f60\u653b\u64ca\u529b 30%\uff0c5 \u79d2\uff09', { venomArmor: 30 }],
    'crit+dot+time': ['\u761f\u5492', '\u65bd\u653e\u6280\u80fd\u5f8c 5 \u79d2\u5167\uff0c\u7206\u64ca\u8b93\u76ee\u6a19\u7684\u8ca0\u9762\u72c0\u614b\u5ef6\u9577 1 \u79d2\uff08\u540c\u4e00\u76ee\u6a19\u6700\u591a +5 \u79d2\uff09', { plague: 1 }],
    'crit+boss+guard': ['\u738b\u5a01', '\u5c0d\u982d\u76ee\u7206\u64ca\u6642\uff0c\u5f97\u5230\u6700\u5927 HP 2% \u8b77\u76fe\uff08\u6bcf 3 \u79d2\u6700\u591a 1 \u6b21\uff09', { majesty: 2 }],
    'crit+boss+time': ['\u8655\u6c7a', '\u982d\u76ee HP < 30% \u6642\uff0c\u7206\u64ca\u50b7\u5bb3 +20%\u3001\u6280\u80fd\u51b7\u537b \u22125%', { execute: 20 }],
    'crit+guard+time': ['\u9006\u5203', '\u53d7\u5230\u50b7\u5bb3\u5f8c 3 \u79d2\u5167\uff0c\u7206\u64ca\u50b7\u5bb3 +10%', { riposte: 10 }],
    'chase+dot+boss': ['\u7fa4\u8755', '\u8ffd\u64ca\u547d\u4e2d\u982d\u76ee\u6642\u758a 1 \u5c64\uff1a\u53d7\u5230\u4f60\u7684\u50b7\u5bb3 +1%\uff0810 \u79d2\uff0c\u6700\u591a 10 \u5c64\uff09', { swarm: 1 }],
    'chase+dot+guard': ['\u7e8f\u7d72', '\u8ffd\u64ca\u547d\u4e2d\u6642\uff0c\u56de\u5fa9\u90a3\u4e00\u4e0b\u50b7\u5bb3 2% \u7684 HP', { silk: 2 }],
    'chase+dot+time': ['\u9023\u5492', '\u8ffd\u64ca\u547d\u4e2d\u6709\u8ca0\u9762\u72c0\u614b\u7684\u76ee\u6a19\u6642\uff0c5% \u6a5f\u7387\u91cd\u7f6e\u4e00\u500b\u6d41\u6d3e\u6280\u80fd\u7684\u51b7\u537b\uff08\u5927\u7d55\u9664\u5916\uff09', { chainCurse: 5 }],
    'chase+boss+guard': ['\u4e0d\u9000', '\u5c0d\u982d\u76ee\u6bcf\u6b21\u8ffd\u64ca\uff0c\u53d7\u5230\u982d\u76ee\u7684\u50b7\u5bb3 \u22121%\uff085 \u79d2\uff0c\u6700\u591a 10 \u5c64\uff09', { stand: 1 }],
    'chase+boss+time': ['\u6025\u8972', '\u5c0d\u982d\u76ee\u7684\u8ffd\u64ca\u6a5f\u7387 +5%', { raid: 5 }],
    'chase+guard+time': ['\u8ff4\u65cb', '\u8ffd\u64ca\u547d\u4e2d\u6642\uff0c\u5f97\u5230\u6700\u5927 HP 1% \u8b77\u76fe\uff08\u6bcf\u79d2\u6700\u591a 1 \u6b21\uff09', { whirl: 1 }],
    'dot+boss+guard': ['\u6bd2\u738b', '\u982d\u76ee\u8eab\u4e0a\u6bcf\u6709 1 \u7a2e\u8ca0\u9762\u72c0\u614b\uff0c\u4f60\u53d7\u5230\u5b83\u7684\u50b7\u5bb3 \u22122%\uff08\u6700\u591a \u221210%\uff09', { venomKing: 2 }],
    'dot+boss+time': ['\u8870\u4ea1', '\u4f60\u5c0d\u982d\u76ee\u65bd\u52a0\u7684\u8ca0\u9762\u72c0\u614b\u6301\u7e8c\u6642\u9593 +20%', { decay: 20 }],
    'dot+guard+time': ['\u6bd2\u9727', '\u6bcf 10 \u79d2\uff0c\u5168\u90e8\u6575\u4eba\u4e2d\u6bd2\uff08\u6bcf\u79d2\u4f60\u653b\u64ca\u529b 20%\uff0c5 \u79d2\uff09', { miasma: 20 }],
    'boss+guard+time': ['\u541b\u81e8', '\u982d\u76ee\u6230\u958b\u59cb\u5f8c 30 \u79d2\u5167\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +15%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u221210%', { reign: 15 }]
  };
  var comboKey = function (o) { return o.slice().sort(function (a, b) { return ORDER.indexOf(a) - ORDER.indexOf(b); }).join('+'); };

  
  var parse = function (id) { var m = /^(\w+)\.(A|B|N1|N2|N3|K)\.(\d)$/.exec(id || ''); if (!m || !DIRS[m[1]]) return null; var s = SEC.filter(function (x) { return x[0] === m[2]; })[0]; if (+m[3] < 1 || +m[3] > s[1]) return null; return { d: m[1], s: m[2], i: +m[3], cost: s[2] }; };
  var fresh = function () { return { o: [], n: [], j: -1 }; };
  var data = function (p) { p = p || P(); if (!p) return null; var t = p.afkTal2; if (!t || typeof t !== 'object' || !Array.isArray(t.o) || !Array.isArray(t.n)) t = p.afkTal2 = fresh(); if (t.j == null) t.j = -1; return t; };
  var complete = function (t, d, s) { var n = SEC.filter(function (x) { return x[0] === s; })[0][1]; for (var i = 1; i <= n; i++) if (t.n.indexOf(d + '.' + s + '.' + i) < 0) return false; return true; };
  var spent = function (t) { var s = 0; t.n.forEach(function (id) { var x = parse(id); s += x ? x.cost : 0; }); for (var k = 0; k <= t.j; k++) s += STAR_COST[k]; return s; };
  var paragonLv = function (p) { try { var g = G() && G().read(p); return g ? N(g.paragon.level) : 0; } catch (e) { return 0; } };
  var pool = function (p) { return Math.max(0, Math.floor((paragonLv(p) - 500) / 3)); };
  var MAXPTS = 170;
  var earned = function (p) { return Math.min(MAXPTS, pool(p)); };
  var canAdd = function (t, id) {
    var x = parse(id); if (!x || t.n.indexOf(id) >= 0) return false;
    var pos = t.o.indexOf(x.d);
    if (pos < 0) { if (t.o.length >= 3 || (t.o.length && !complete(t, t.o[t.o.length - 1], 'K'))) return false; }
    else if (t.o.slice(0, pos).some(function (d) { return !complete(t, d, 'K'); })) return false;
    if (x.i > 1 && t.n.indexOf(x.d + '.' + x.s + '.' + (x.i - 1)) < 0) return false;
    var pre = { N1: ['A'], N2: ['B'], N3: ['A', 'B', 'N1', 'N2'], K: ['N3'] }[x.s] || [];
    return pre.every(function (s) { return complete(t, x.d, s); });
  };
  var allK = function (t) { return t.o.length === 3 && t.o.every(function (d) { return complete(t, d, 'K'); }); };
  var nodeEff = function (id) { var x = parse(id); if (!x) return {}; var def = DIRS[x.d][x.s]; if (Array.isArray(def)) return def[x.i - 1] || {}; return def; };
  var sig = '', cache = {};
  var eff = function (p) {
    p = p || P(); if (!p || p !== P() || p.classicMode) return {};
    var t = data(p); if (!t || !t.n.length) return {};
    var s = t.n.join(',') + '|' + t.j + '|' + t.o.join(','); if (s === sig) return cache;
    var e = {}; t.n.forEach(function (id) { var v = nodeEff(id); for (var k in v) e[k] = (e[k] || 0) + v[k]; });
    if (t.j >= 0 && allK(t)) { var c = COMBO[comboKey(t.o)]; if (c) { var m = STAR_MULT[t.j] * (typeof window.__afkFusionMult === 'function' ? (Number(window.__afkFusionMult()) || 1) : 1);     for (var k2 in c[2]) e[k2] = (e[k2] || 0) + c[2][k2] * m; } if (t.j >= 3) e.finalDmg = (e.finalDmg || 0) + 2; }
    sig = s; cache = e; return e;
  };
  var E = function (k, p) { return N(eff(p)[k]); };

  
  var save = function () { try { if (typeof saveGame === 'function') saveGame(); } catch (e) {} try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {} };
  var addNode = function (id) {
    var p = P(), t = data(p); if (!p || !t) throw Error('\u6c92\u6709\u89d2\u8272');
    if (paragonLv(p) < 500) throw Error('\u5dd4\u5cf0 500 \u7b49\u958b\u653e');
    var x = parse(id); if (!x || !canAdd(t, id)) throw Error('\u9084\u6c92\u6eff\u8db3\u524d\u7f6e\u7bc0\u9ede');
    if (spent(t) + x.cost > earned(p)) throw Error('\u6975\u610f\u9ede\u6578\u4e0d\u5920');
    if (t.o.indexOf(x.d) < 0) t.o.push(x.d); t.n.push(id); sig = ''; save();
  };
  var starUp = function () {
    var p = P(), t = data(p); if (!allK(t)) throw Error('\u4e09\u7cfb\u7684\u6838\u5fc3\u90fd\u9ede\u4e86\u624d\u80fd\u9ede\u878d\u6703'); if (t.j >= 3) throw Error('\u878d\u6703\u5df2\u7d93 \u26053');
    var c = STAR_COST[t.j + 1]; if (spent(t) + c > earned(p)) throw Error('\u6975\u610f\u9ede\u6578\u4e0d\u5920\uff08\u9700\u8981 ' + c + ' \u9ede\uff09');
    t.j++; sig = ''; save();
  };
  var wash = function () {
    var p = P(), t = data(p); if (!t.n.length && t.j < 0) throw Error('\u6975\u610f\u9084\u6c92\u6709\u914d\u9ede');
    var g = G(); if (!g) throw Error('\u76ee\u524d\u4e0d\u80fd\u6d17\u9ede');
    return g.transaction('\u6975\u610f\u6d17\u9ede', function () { g.spendBlood(g.WASH || 50000); p.afkTal2 = fresh(); sig = ''; });
  };

  
  var fmtEff = function (e) { return Object.keys(e).map(function (k) { var L = LABEL[k]; if (!L) return ''; if (!L[1] && k !== 'chaseMp') return L[0]; return L[0] + ' ' + (L[2] ? '\u2212' : '+') + e[k] + L[1]; }).filter(Boolean).join('\u3001'); };
  var nodeText = function (id) { var x = parse(id); if (!x) return ''; if (x.s === 'K') return DIRS[x.d].kName + '\uff1a' + DIRS[x.d].kText; return fmtEff(nodeEff(id)); };

  
  var view = { dir: 'crit' };
  
  var xState = function (t, pts, used, op, id) { var x = parse(id); if (!x) return 'locked'; if (t.n.indexOf(id) >= 0) return 'lit'; return op && canAdd(t, id) && used + x.cost <= pts ? 'available' : 'locked'; };
  var xReason = function (st) { return st === 'lit' ? '\u5df2\u9ede\u4eae' : st === 'available' ? '\u53ef\u9ede\u4eae · \u9ede\u64ca\u5713\u9ede\u914d\u7f6e' : '\u9700\u5148\u5b8c\u6210\u524d\u7f6e\u7bc0\u9ede\uff0c\u6216\u9ede\u6578\u4e0d\u5920\uff1b\u6bcf\u7cfb\u5b8c\u6210\u6838\u5fc3\u5f8c\u624d\u80fd\u9078\u4e0b\u4e00\u7cfb\uff08\u6700\u591a\u4e09\u7cfb\uff09\u3002'; };
  var xInspect = function (id) {
    var p = P(), t = data(p); if (!p || !t) return ''; var x = parse(id); if (!x) return ''; var D = DIRS[x.d], st = xState(t, earned(p), spent(t), paragonLv(P()) >= 500, id);
    return '<span class="growth-eyebrow">' + D.name + ' · ' + (x.s === 'K' ? '\u6838\u5fc3' : x.s + ' · ' + x.i) + '</span><div class="growth-insignia" style="--branch:' + D.color + '"><span class="growth-emblem" style="background-image:url(assets/ui/growth-v5/tal2/tal2_icon_' + x.d + '.webp)"></span></div><h3>' + D.name + ' · ' + (x.s === 'K' ? '\u6838\u5fc3 K' : x.s + ' \u7bc0\u9ede ' + x.i) + '</h3><p class="growth-effect">' + esc(nodeText(id)) + '</p><div class="growth-detail-cost"><span>\u9ede\u4eae\u6d88\u8017</span><b>' + x.cost + ' \u9ede</b></div><p class="growth-state ' + st + '">' + xReason(st) + '</p><div class="growth-inspect-rule">A\uff0fB \u6bcf\u9846 1 \u9ede\u3001N1\uff0fN2 \u6bcf\u9846 2 \u9ede<br>N3 \u6bcf\u9846 3 \u9ede\u3001\u6838\u5fc3 5 \u9ede<br>A \u2192 N1 · B \u2192 N2<br>\u56db\u7d44\u5168\u6eff \u2192 N3 \u2192 \u6838\u5fc3<br>\u6bcf\u7cfb 44 \u9ede · \u4e09\u7cfb\u6838\u5fc3\u5f8c\u9ede\u878d\u6703</div>';
  };
  var xTree = function (t, pts, used, op) {
    var V = W.LineageGrowthViews; if (!V || !V.constellation) return '';
    return V.constellation({ cmd: 'ext:t2|', dirs: ORDER.map(function (d) { return { k: d, name: DIRS[d].name, sub: DIRS[d].sub, color: DIRS[d].color, icon: 'assets/ui/growth-v5/tal2/tal2_icon_' + d + '.webp', bg: 'assets/ui/growth-v5/tal2/tal2_bg_' + d + '.webp' }; }), dir: view.dir, order: t.o,
      costs: { A: SEC[0][2], B: SEC[1][2], N1: SEC[2][2], N2: SEC[3][2], N3: SEC[4][2], K: SEC[5][2] }, state: function (id) { return xState(t, pts, used, op, id); }, desc: nodeText, inspect: xInspect, selected: view.sel,
      coreLabel: function (d) { return DIRS[d].kName + ' · \u6838\u5fc3 ' + SEC[5][2] + ' \u9ede'; } });
  };
  var render = function () {
    var p = P(), t = data(p); if (!p || !t) return '';
    var lv = paragonLv(p), pts = earned(p), used = spent(t), open = lv >= 500;
    var h = '<div class="growth-heading"><div><span class="growth-eyebrow">MASTERY</span><h3>\u6975\u610f</h3></div><div class="growth-balance"><b>' + Math.max(0, pts - used) + '</b><span>\u53ef\u7528\u6975\u610f\u9ede<small>\u5df2\u914d\u7f6e ' + used + ' / ' + pts + '\uff08\u6700\u591a ' + MAXPTS + '\uff09</small></span></div></div>';
    h += '<p class="t2-note">' + (open ? '\u5dd4\u5cf0 500 \u7b49\u4ee5\u5f8c\u6bcf 3 \u7b49\u5f97\u5230 1 \u9ede\uff08\u76ee\u524d P' + lv + '\uff09\u3002\u516d\u7cfb\u9078\u4e09\u7cfb\u4f9d\u5e8f\u9ede\u6eff\uff1b\u4e09\u7cfb\u6838\u5fc3\u90fd\u9ede\u4e86\u53ef\u4ee5\u9ede\u300c\u878d\u6703\u300d\uff0c\u518d\u5347\u661f\u3002\u9ede\u4e86\u5c31\u9396\u5b9a\uff0c\u6d17\u9ede 50,000 \u8840\u9f8d\u947d\u3002' : '\u5dd4\u5cf0 500 \u7b49\u958b\u653e\uff08\u76ee\u524d P' + lv + '\uff09\u3002') + '</p>';
    h += xTree(t, pts, used, paragonLv(P()) >= 500);
    var ck = t.o.length === 3 ? COMBO[comboKey(t.o)] : null;
    h += '<div class="t2-fuse"><span class="growth-eyebrow">FUSION</span><b>\u878d\u6703' + (ck ? '\u30fb' + esc(ck[0]) : '') + (t.j >= 0 ? ' ' + (t.j ? '\u2605'.repeat(t.j) : '\u2606') : '') + '</b>';
    if (!ck) h += '<small>\u9078\u6eff\u4e09\u7cfb\u5f8c\u624d\u77e5\u9053\u662f\u54ea\u4e00\u7a2e\u878d\u6703\uff08\u516d\u7cfb\u9078\u4e09\u5171 20 \u7a2e\uff09\u3002</small>';
    else {
      h += '<small>' + esc(ck[1]) + '</small><small>\u500d\u7387\uff1a\u2606 ×1\u3001\u26051 ×1.2\u3001\u26052 ×1.8\u3001\u26053 ×2\uff08\u26053 \u53e6\u5916\u6700\u7d42\u50b7\u5bb3 +2%\uff09\uff1b\u76ee\u524d ' + (t.j >= 0 ? '×' + STAR_MULT[t.j] : '\u672a\u9ede') + '</small>';
      var next = t.j + 1, can2 = allK(t) && next <= 3 && used + STAR_COST[next] <= pts;
      if (next <= 3) h += '<button type="button" class="growth-primary" data-growth="ext:t2|star|1" ' + (can2 ? '' : 'disabled') + '>' + (next === 0 ? '\u9ede\u4eae\u878d\u6703\uff083 \u9ede\uff09' : '\u5347\u5230 \u2605' + next + '\uff08' + STAR_COST[next] + ' \u9ede\uff09') + '</button>';
    }
    h += '</div>';
    h += '<div class="growth-bottom"><p class="growth-note">\u6975\u610f\u9ede\u6578\u8ddf\u5dd4\u5cf0\u9ede\u6578\u5206\u958b\u7b97\u3002\u4e4b\u5f8c\u7684\u7b2c\u4e09\u5957\u5929\u8ce6\u300c\u5323\u4e4b\u300d\u5728\u878d\u6703 \u26053 \u5f8c\u958b\u555f\u3002</p><div class="growth-actions"><button type="button" class="growth-primary" data-growth="ext:t2|wash|1">\u6d17\u9ede\uff0850,000 \u8840\u9f8d\u947d\uff09</button></div></div>';
    return h;
  };
  var click = function (cmd, arg) {
    if (cmd === 'dir') { view.dir = arg; view.sel = arg + '.A.1'; return; }
    if (cmd === 'node') { view.sel = arg; var p0 = P(), t0 = data(p0); if (xState(t0, earned(p0), spent(t0), paragonLv(P()) >= 500, arg) === 'available') addNode(arg); return; }
    if (cmd === 'star') { starUp(); return; }
    if (cmd === 'wash') { if (!confirm('\u82b1 50,000 \u8840\u9f8d\u947d\u6d17\u6389\u6975\u610f\u76ee\u524d\u7684\u5168\u90e8\u9ede\u6578\uff1f\n\u9ede\u6578\u6703\u5168\u90e8\u9000\u9084\uff0c\u8b93\u4f60\u91cd\u65b0\u914d\u4e00\u6b21\u3002')) return; return wash(); }
  };
  (W.LineageGrowthExtraTabs = W.LineageGrowthExtraTabs || {}).t2 = { name: '\u6975\u610f', order: 1, visible: function () { var p = P(); return !!(p && !p.classicMode && N(p.rebirth) >= 1); }, view: render, click: click, inspect: xInspect };

  
  var ticks = function () { return (typeof state !== 'undefined' && state) ? N(state.ticks) : 0; };
  var st = function (p) { return p._afkT2s || (p._afkT2s = { crits: 0, critK: 0, critKcd: 0, heal: 0, hits: 0, bossHits: [], bossBuff: null, bossKcd: 0, guardKcd: 0, casts: 0, dance: [], stand: [], swarm: {}, hurtAt: 0, shieldAt: 0, whirlAt: 0, swiftAt: 0, castAt: 0, fight: null, miasma: 0 }); };
  var hasDebuffN = function (t) {
    var n = 0, s = t && t.st; if (s) for (var k in s) { if (/^(poisonTick|poisonDmg|poisonStacks|poisonUnit|blindVal)$/.test(k)) continue; if (N(s[k]) > 0) n++; }
    if (t && t.bleeds && t.bleeds.length) n++;
    return n;
  };
  var hasDot = function (t) { return !!(t && ((t.st && N(t.st.poison) > 0) || (t.bleeds && t.bleeds.length))); };
  var mhp = function (p) { return Math.max(1, N(p.mhp)); };
  var shieldOf = function (p, ratio, src) { try { var R = W.AFK_RELIC_RUNTIME; if (R && R.api && R.api.shield) R.api.shield(p, mhp(p) * ratio, { source: src, owner: p, duration: 6 }); } catch (e) {} };
  var stack = function (arr, ms, max) { var t = now(); while (arr.length && arr[0] < t) arr.shift(); arr.push(t + ms); while (arr.length > max) arr.shift(); };
  var live = function (arr) { var t = now(); while (arr.length && arr[0] < t) arr.shift(); return arr.length; };
  var cdShift = function (p, sec, skipUlt) { try { var cp = p.classPath, cds = cp && cp.cooldowns; if (!cds) return; for (var k in cds) { if (skipUlt && k === 'ult') continue; cds[k] = N(cds[k]) - sec * 1000; } } catch (e) {} };

  
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) {
    var e = eff(p); if (!e || !p.d) return; var d = p.d;
    var cr = N(e.critRate); if (cr) { d.meleeCrit = N(d.meleeCrit) + cr; d.rangedCrit = N(d.rangedCrit) + cr; d.magicCrit = N(d.magicCrit) + cr; }
    var cd = N(e.critDmg) + N(e.critIgnore); if (cd) ['melee', 'ranged', 'magic'].forEach(function (k) { d[k + 'CritDmg'] = N(d[k + 'CritDmg']) + cd; });
    if (e.hp) p.mhp = Math.floor(N(p.mhp) * (1 + e.hp / 100));
  });

  
  if (typeof W.playerAttackIntervalTicks === 'function') {
    var oItv = W.playerAttackIntervalTicks;
    W.playerAttackIntervalTicks = function () { var v = oItv.apply(this, arguments); try { var a = E('aspd'); if (a && v > 0) v = v / (1 + a / 100); } catch (e) {} return v; };
  }
  if (typeof W.getAutoCastInterval === 'function') {
    var oCast = W.getAutoCastInterval;
    W.getAutoCastInterval = function (actor) { var v = oCast.apply(this, arguments); try { if (actor === P() && v > 0) { var m = (1 - E('castSpd') / 100) * (1 - E('cdr') / 100); if (m < 1) v = v * m; } } catch (e) {} return v; };
  }
  var oCdr = W.__afkCdrMult;
  W.__afkCdrMult = function (p, s) {
    var m = typeof oCdr === 'function' ? oCdr.apply(this, arguments) : 1;
    try {
      if (p !== P() || !s || s.type === '\u5927\u7d55') return m;
      var e = eff(p), S = st(p); m *= 1 - N(e.cdr) / 100;
      m *= 1 - (s.type === '\u9f8d\u9b54\u6cd5' ? N(e.dragonCd) : N(e.classCd)) / 100;
      if (e.execute) { var tg = null; try { tg = (mapState.mobs || []).filter(function (x) { return x && x.boss && x.curHp > 0; })[0]; } catch (er) {} if (tg && tg.curHp / Math.max(1, N(tg.hp || tg.mhp)) < .3) m *= 1 - 5 * (e.execute / 20) / 100; }
      S.castAt = now();
      if (e.timeK) { S.casts++; if (S.casts > 5) { S.casts = 0; return 0.001; } }
      if (e.cdReset && Math.random() * 100 < e.cdReset) return 0.001;
    } catch (er) {}
    return m;
  };

  
  var hookEvent = function () {
    var g = G(); if (!g || g.__afkT2) return; var o = g.event;
    g.event = function (name, c) {
      var r = o.apply(this, arguments);
      try {
        var p = c && c.actor; if (!p || p !== P()) return r; var e = eff(p);
        if (name === 'beforeCast' && e.mpCut && c.mpCost > 0) c.mpCost *= Math.max(0, 1 - e.mpCut / 100);
        if (name === 'onCast' && c.success && c.skill && c.skill.type === 'buff' && e.buffDur && p.buffs && p.buffs[c.skillId] > 0) p.buffs[c.skillId] = Math.floor(p.buffs[c.skillId] * (1 + e.buffDur / 100));
        if (name === 'beforeHit' && c.target) {
          var t = c.target, add = 0, S = st(p);
          if (c.critical) {
            if (t.boss && e.bossCrit) add += e.bossCrit;
            if (t.boss && e.flay && hasDot(t)) add += e.flay;
            if (t.boss && e.execute && t.curHp / Math.max(1, N(t.hp || t.mhp)) < .3) add += e.execute;
            if (e.riposte && now() - S.hurtAt < 3000) add += e.riposte;
          }
          if (S.critK > 0 && e.critK) { S.critK = 0; add += 50; c.damage *= 1.5; }
          if (add) c.damage *= 1 + add / 100;
        }
        if (name === 'afterHit' && c.target) afterHit(p, c, e);
      } catch (er) {}
      return r;
    };
    g.__afkT2 = true;
  };
  hookEvent(); W.addEventListener('load', hookEvent);

  var chasing = function () { return !!W.__afkChasing; };
  var afterHit = function (p, c, e) {
    var S = st(p), t = c.target, crit = !!c.critical, ch = chasing();
    if (crit) {
      if (e.critHeal && now() - S.heal >= 1000) { S.heal = now(); p.hp = Math.min(mhp(p), N(p.hp) + Math.floor(mhp(p) * e.critHeal / 100)); }
      if (e.critK && now() >= S.critKcd) { S.crits++; if (S.crits >= 3) { S.crits = 0; S.critK = 1; S.critKcd = now() + 6000; } }
      if (e.swift && now() - S.swiftAt >= 1000) { S.swiftAt = now(); cdShift(p, e.swift, true); }
      if (e.majesty && t.boss && now() - S.shieldAt >= 3000) { S.shieldAt = now(); shieldOf(p, e.majesty / 100, 'talent2-majesty'); }
      if (e.plague && now() - S.castAt < 5000 && t.st) { var ext = Math.min(50, N(t._afkT2Plague) + 10 * e.plague) - N(t._afkT2Plague); if (ext > 0) { t._afkT2Plague = N(t._afkT2Plague) + ext; for (var k in t.st) if (!/^(poisonTick|poisonDmg|poisonStacks|poisonUnit|blindVal)$/.test(k) && N(t.st[k]) > 0) t.st[k] += ext; } }
    } else S.crits = 0;
    if (crit || ch) {
      if (e.bladeDance) stack(S.dance, 5000, 10);
      if (e.gore && Math.random() * 100 < e.gore && hasDot(t)) { var dmg = N(t.st && t.st.poison > 0 ? t.st.poisonDmg : 0); (t.bleeds || []).forEach(function (b) { dmg += N(b.dmg); }); if (dmg > 0 && G()) G().secondaryHit(p, t, dmg, 'magic'); }
    }
    if (ch) {
      if (e.chaseMp) p.mp = Math.min(N(p.mmp), N(p.mp) + e.chaseMp);
      if (e.silk) p.hp = Math.min(mhp(p), N(p.hp) + Math.floor(N(c.actualDamage || c.damage) * e.silk / 100));
      if (e.whirl && now() - S.whirlAt >= 1000) { S.whirlAt = now(); shieldOf(p, e.whirl / 100, 'talent2-whirl'); }
      if (t.boss && e.stand) stack(S.stand, 5000, 10);
      if (t.boss && e.swarm) { var sw = t._afkT2Swarm || (t._afkT2Swarm = []); stack(sw, 10000, 10); }
      if (e.chainCurse && hasDebuffN(t) && Math.random() * 100 < e.chainCurse) cdShift(p, 9999, true);
    }
    if (t.boss && e.bossK && now() >= S.bossKcd) { S.bossHits = S.bossHits.filter(function (x) { return x.t === t && now() - x.at < 10000; }); S.bossHits.push({ t: t, at: now() }); if (S.bossHits.length >= 20) { S.bossHits = []; S.bossBuff = { t: t, until: now() + 10000 }; S.bossKcd = now() + 20000; } }
    if (e.chaseK) { S.hits++; }
  };

  
  var hookDamage = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.__afkT2) return;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var r = o.apply(this, arguments);
      try {
        var p = P(); if (!(r > 0) || !p || actor !== p || !target) return r;
        var e = eff(p); if (!e || !Object.keys(e).length) return r;
        var S = st(p), kind = (opt && opt.kind) || '', add = 0;
        if (kind === 'dot' && e.dot) add += e.dot;
        var nd = 0; if ((e.vsDebuff || e.dotK) && (nd = hasDebuffN(target))) { add += N(e.vsDebuff); if (e.dotK) add += Math.min(15, 3 * nd); }
        if (target.boss) {
          add += N(e.boss) + N(e.bossIgnore);
          if (e.bossLow && target.curHp / Math.max(1, N(target.hp || target.mhp)) < .3) add += e.bossLow;
          if (S.bossBuff && S.bossBuff.t === target && S.bossBuff.until > now()) add += 10;
          if (chasing() && e.kingChase) add += e.kingChase;
          if (target._afkT2Swarm) add += live(target._afkT2Swarm) * N(e.swarm || 1);
          if (e.reign) { var f = S.fight; if (!f || f.t !== target) f = S.fight = { t: target, at: now() }; if (now() - f.at < 30000) add += e.reign; }
        }
        if (chasing()) add += N(e.chaseDmg);
        var m = (1 + add / 100) * (1 + N(e.finalDmg) / 100);
        if (m !== 1) r = Math.max(1, Math.floor(r * m));
      } catch (er) {}
      return r;
    };
    C.__afkT2 = true;
  };
  hookDamage(); W.addEventListener('load', hookDamage);

  
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob, kind) {
    var p = P(); if (!p || ent !== p) return 1; var e = eff(p); if (!e || !Object.keys(e).length) return 1;
    var S = st(p), cut = 0;
    if (mob && mob.boss) { cut += N(e.bossDef); if (kind === 'magic') cut += N(e.bossSkillDef); cut += live(S.stand) * N(e.stand); if (e.venomKing) cut += Math.min(5, hasDebuffN(mob)) * e.venomKing; if (e.reign && S.fight && S.fight.t === mob && now() - S.fight.at < 30000) cut += e.reign * 10 / 15; }
    if (kind === 'magic') cut += N(e.aoeDef); else if (kind === 'dot') cut += N(e.dotDef);
    if (N(p.hp) / mhp(p) < .3) cut += N(e.lowDef);
    cut += live(S.dance) * N(e.bladeDance);
    return Math.max(0, 1 - cut / 100);
  });
  var hookTaken = function () {
    var o = W.__afkTaken; if (typeof o !== 'function' || W.__afkT2Taken) return; W.__afkT2Taken = true;
    W.__afkTaken = function (ent, dmg, mob) {
      var v = o.apply(this, arguments);
      try {
        var p = P(); if (!(v > 0) || ent !== p) return v; var e = eff(p), S = st(p);
        S.hurtAt = now();
        if (e.finalDef) v = Math.floor(v * (1 - e.finalDef / 100));
        if (e.guardK && v > mhp(p) * .3 && now() >= S.guardKcd) { S.guardKcd = now() + 20000; v = Math.floor(v / 2); }
        if (e.venomArmor && mob && mob.curHp > 0 && Math.random() < .1 && typeof applyMobStatus === 'function') { var atk = Math.max(1, N(p.d && (p.d.meleeDmg || p.d.magicDmg))) * e.venomArmor / 100; applyMobStatus(mob, { kind: 'poison', dur: 50, dmg: Math.floor(atk), tick: 10, force: true }, '\u6bd2\u7532'); }
      } catch (er) {}
      return v;
    };
  };
  hookTaken(); W.addEventListener('load', hookTaken);

  
  var hookShield = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || !R.api || typeof R.api.shield !== 'function' || R.api.__afkT2) return;
    var o = R.api.shield; R.api.shield = function (actor, amount, opt) { try { var p = P(), x; if (actor === p && (x = E('shield'))) amount = amount * (1 + x / 100); } catch (e) {} return o.call(this, actor, amount, opt); }; R.api.__afkT2 = true;
  };
  hookShield(); W.addEventListener('load', hookShield);

  
  if (typeof W.applyMobStatus === 'function') {
    var oSt = W.applyMobStatus;
    W.applyMobStatus = function (m, s) {
      try {
        var p = P(), e = p && eff(p);
        if (e && s && typeof s === 'object' && (e.debuffDur || e.debuffHit || (e.decay && m && m.boss))) {
          var mul = 1 + (N(e.debuffDur) + (m && m.boss ? N(e.decay) : 0)) / 100, s2 = Object.assign({}, s);
          if (s2.dur) s2.dur = Math.round(s2.dur * mul);
          if (e.debuffHit) s2.hitOff = N(s2.hitOff) + e.debuffHit * .2;
          arguments[1] = s2;
        }
      } catch (er) {}
      return oSt.apply(this, arguments);
    };
  }

  
  
  setInterval(function () { try { (mapState.mobs || []).forEach(function (m) { if (m && m.bleeds && m.bleeds.length > 200) { var c = Math.min(200, Math.max(5, N(m._bleedCap) || 50)); m.bleeds = m.bleeds.slice(m.bleeds.length - c); } }); } catch (e) {} }, 1000);
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (i) {
      try {
        var p = P(), e = p && eff(p), t = mapState.mobs[i];
        if (e && e.dotSpread && t && hasDot(t)) {
          var o2 = (mapState.mobs || []).filter(function (x) { return x && x !== t && x.curHp > 0 && !x._dead; })[0];
          if (o2) { o2.st = o2.st || newMobStatus(); if (t.st && t.st.poison > 0) { o2.st.poison = Math.max(N(o2.st.poison), t.st.poison); o2.st.poisonDmg = Math.max(N(o2.st.poisonDmg), N(t.st.poisonDmg)); } if (t.bleeds && t.bleeds.length) { var cap2 = Math.max(N(o2._bleedCap), N(t._bleedCap), 5); o2.bleeds = (o2.bleeds || []).concat(t.bleeds.map(function (b) { return Object.assign({}, b); })); if (o2.bleeds.length > cap2) o2.bleeds = o2.bleeds.slice(o2.bleeds.length - cap2); o2._bleedCap = cap2; } }   
        }
      } catch (er) {}
      return oKill.apply(this, arguments);
    };
  }

  
  if (typeof W.playerAttack === 'function') {
    var oAtk = W.playerAttack;
    W.playerAttack = function () {
      var r = oAtk.apply(this, arguments);
      try {
        var p = P(); if (!p || p.dead || W.__afkChasing) return r; var e = eff(p), S = st(p);
        var times = 0, chance = N(e.chase);
        try { var tg = (mapState.mobs || []).filter(function (x) { return x && x.boss && x.curHp > 0; })[0]; if (tg && e.raid) chance += e.raid; } catch (er) {}
        if (chance && Math.random() * 100 < chance) times = 1;
        if (e.chaseK && S.hits >= 10) { S.hits = 0; times = 2; }
        for (var i = 0; i < times; i++) { W.__afkChasing = true; try { oAtk.apply(this, arguments); } finally { W.__afkChasing = false; } }
      } catch (er) { W.__afkChasing = false; }
      return r;
    };
  }

  
  setInterval(function () {
    try { var p = P(); if (!p || p.dead || typeof state === 'undefined' || !state.running) return; var e = eff(p); if (!e.miasma) return;
      var atk = Math.max(1, N(p.d && (p.d.meleeDmg || p.d.magicDmg))) * e.miasma / 100;
      (mapState.mobs || []).forEach(function (m) { if (m && m.curHp > 0 && !m._dead && typeof applyMobStatus === 'function') applyMobStatus(m, { kind: 'poison', dur: 50, dmg: Math.floor(atk), tick: 10, force: true }, '\u6bd2\u9727'); });
    } catch (er) {}
  }, 10000);

  
  var oCritT2 = W.__afkEnemyCritDef;   
  W.__afkEnemyCritDef = function (ent) { var v = typeof oCritT2 === 'function' ? N(oCritT2(ent)) : 0; return ent && ent === P() ? v + E('critDef', ent) : v; };
  W.LineageTalent2 = { DIRS: DIRS, COMBO: COMBO, data: data, eff: eff, spent: spent, earned: earned, pool: pool, canAdd: canAdd, addNode: addNode, starUp: starUp, wash: wash, comboKey: comboKey, nodeText: nodeText, MAXPTS: MAXPTS };
})();

}catch(e){try{console.error("[pack] afk-talent2.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'enemyx', name: '\u6575\u4eba\u7206\u64ca\u3001\u91cd\u64ca\u3001\u8ffd\u52a0\u653b\u64ca', group: '\u904a\u6232\u73a9\u6cd5', desc: '\uff08\u5e2d\u7433\u5922\u57df\u93e1\u4ee5\u4e0a\uff09\u6575\u4eba\u6703\u7206\u64ca\u3001\u91cd\u64ca\u3001\u8ffd\u52a0\u653b\u64ca\u3001\u5171\u9cf4\u9b54\u64ca\uff1b\u738b\u7684\u4e00\u822c\u653b\u64ca\u6709\u6a5f\u7387\u5373\u6b7b\uff1b\u5c0f\u602a\u6703\u81ea\u6211\u56de\u8840\u3002\u6b21\u5143\u88c2\u7e2b\u88e1\u66f4\u5f37' });
  if (T && !T.enabled('enemyx')) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  
  var dreamUp = function () { try { return !!((W.__afkDreamHell && W.__afkDreamHell.on && W.__afkDreamHell.on()) || (W.__afkDimRiftOn && W.__afkDimRiftOn())); } catch (e) { return false; } };
  var on = function () { var p = P(); return !!(p && !p.classicMode && dreamUp()); };
  var rift = function () { try { return typeof W.__afkDimRiftOn === 'function' && !!W.__afkDimRiftOn(); } catch (e) { return false; } };
  var R = {
    normal: { crit: .5, critX: 2.5, heavy: .3, heavyX: 1.5, chase: .3, chaseMax: 3, reso: .3, pierce: 0 },
    rift: { crit: .7, critX: 3, heavy: .5, heavyX: 2, chase: .5, chaseMax: 5, reso: .5, pierce: .5 }
  };
  var BOSS_X = 1.5, BOSS_KILL = .001, MAGIC_X = 2;
  
  var gd = function () { try { return typeof W.__afkGdRiftOn === 'function' && !!W.__afkGdRiftOn(); } catch (e) { return false; } };
  R.gd = Object.assign({}, R.rift, { dmgX: 2 });
  var cfg = function () { return gd() ? R.gd : rift() ? R.rift : R.normal; };
  var enemy = function (m) { return !!(m && m.curHp != null && !m._isAlly && !m._allyName && m.race !== '\u5efa\u7bc9'); };
  var basic = 0, magicX = 0, chasing = false;
  var tag = function (h) { try { if (typeof logCombat === 'function' && !(typeof state !== 'undefined' && state.ff)) logCombat(h, 'enemy'); } catch (e) {} };

  
  var hookTaken = function () {
    var o = W.__afkTaken; if (typeof o !== 'function' || W.__afkEnemyX) return; W.__afkEnemyX = true;
    W.__afkTaken = function (ent, dmg, mob, kind) {
      var v = o.apply(this, arguments);
      try {
        if (!(v > 0) || !on() || !ent || !enemy(mob) || kind === 'dot' || kind === 'true') return v;
        var c = cfg(), m = 1, txt = [];
        if (c.dmgX) m *= c.dmgX;
        if (mob.boss) m *= BOSS_X;
        if (magicX && kind === 'magic') { m *= MAGIC_X; txt.push('\u9b54\u64ca'); }
        var crR = c.crit; try { var ad = N(W.__afkEnemyCritRateDef && W.__afkEnemyCritRateDef(ent)); if (ad) crR = Math.max(0, crR - ad / 100); } catch (e) {}
        if (Math.random() < crR) { var cx = c.critX; try { var cd = N(W.__afkEnemyCritDef && W.__afkEnemyCritDef(ent)); if (cd) cx = cx * (1 - cd / 100); } catch (e) {} m *= cx; txt.push('\u7206\u64ca'); }
        if (kind !== 'magic' && Math.random() < c.heavy) { var hx = c.heavyX; try { var hd = N(W.__afkEnemyHeavyDef && W.__afkEnemyHeavyDef(ent)); if (hd) hx = 1 + (hx - 1) * (1 - Math.min(100, hd) / 100); } catch (e) {} m *= hx; txt.push('\u91cd\u64ca'); }
        if (c.pierce && kind !== 'magic' && ent.d) { var dr = N(ent.d.dr) + N(ent.d.dmgReduc); if (dr > 0) v += Math.floor(dr * c.pierce); }
        v = Math.max(1, Math.floor(v * m));
        if (mob.boss && basic && kind !== 'magic' && Math.random() < BOSS_KILL) {
          var hp = ent === P() ? N(ent.hp) : N(ent.curHp != null ? ent.curHp : ent.hp);
          v = Math.max(v, hp + N(ent.mhp));
          tag('<span class="font-bold" style="color:#f87171">\u3010\u65b7\u547d\u3011</span>' + (mob.n || '') + ' \u7684\u4e00\u64ca\u76f4\u53d6\u6027\u547d\uff01');
        } else if (txt.length && ent === P()) tag('<span style="color:#fca5a5">' + (mob.n || '') + ' ' + txt.join('\uff0b') + '\uff01</span>');
      } catch (e) {}
      return v;
    };
  };
  hookTaken(); W.addEventListener('load', hookTaken);

  
  
  
  var mctx = null;
  ['enemyAttackPet', 'applyMobMagicToPet', 'enemyAttackSummon', 'applyMobMagicToSummon', 'enemyAttackGuard', 'applyMobMagicToGuard'].forEach(function (fn) {
    var o = W[fn]; if (typeof o !== 'function' || o.__afkEx) return;
    var w = function (mob) { var prev = mctx; mctx = { mob: mob, kind: /Magic/.test(fn) ? 'magic' : 'phys', used: false }; try { return o.apply(this, arguments); } finally { mctx = prev; } };
    w.__afkEx = true; W[fn] = w;
  });
  if (typeof W.teamDmgReduceMult === 'function') {
    var oTdrX = W.teamDmgReduceMult;
    W.teamDmgReduceMult = function (forMinion) {
      var m = oTdrX.apply(this, arguments);
      try {
        if (!forMinion || !mctx || mctx.used || !on() || !enemy(mctx.mob)) return m;
        mctx.used = true;
        var c = cfg(), x = 1;
        var crR = c.crit - N(W.__afkMinionCritRateDef && W.__afkMinionCritRateDef()) / 100;
        if (Math.random() < Math.max(0, crR)) x *= c.critX * (1 - Math.min(100, N(W.__afkMinionCritDef && W.__afkMinionCritDef())) / 100);
        if (mctx.kind !== 'magic' && Math.random() < c.heavy) x *= 1 + (c.heavyX - 1) * (1 - Math.min(100, N(W.__afkMinionHeavyDef && W.__afkMinionHeavyDef())) / 100);
        m *= x;
      } catch (e) {}
      return m;
    };
  }

  
  if (typeof W.enemyAttackChooseVictim === 'function') {
    var oAtk = W.enemyAttackChooseVictim;
    W.enemyAttackChooseVictim = function (mob) {
      basic++;
      try {
        var r = oAtk.apply(this, arguments);
        if (on() && !chasing && enemy(mob)) {
          var c = cfg(); chasing = true;
          try { for (var i = 0; i < c.chaseMax && mob.curHp > 0 && Math.random() < c.chase; i++) { var p = P(); if (!p || p.dead) break; oAtk.apply(this, arguments); } }
          finally { chasing = false; }
        }
        return r;
      } finally { basic--; }
    };
  }

  
  if (typeof W.castMobMagic === 'function') {
    var oMag = W.castMobMagic;
    W.castMobMagic = function (mob, sk) {
      if (!on() || !enemy(mob) || !sk) return oMag.apply(this, arguments);
      var args = Array.prototype.slice.call(arguments);
      if (mob.boss && sk.ele && sk.ele !== 'none') args[1] = Object.assign({}, sk, { ele: 'none' });
      var r = oMag.apply(this, args);
      try {
        if (!magicX && mob.curHp > 0 && Math.random() < cfg().reso) {
          magicX++; tag('<span style="color:#c4b5fd">' + (mob.n || '') + ' \u5171\u9cf4\u9b54\u64ca\uff01</span>');
          try { oMag.apply(this, args); } finally { magicX--; }
        }
      } catch (e) { magicX = 0; }
      return r;
    };
  }

  
  var lastTick = 0;
  setInterval(function () {
    try {
      if (!on() || typeof state === 'undefined' || !state.running || typeof mapState === 'undefined') return;
      var t = N(state.ticks); if (t - lastTick < 50) return; lastTick = t;
      (mapState.mobs || []).forEach(function (m) {
        if (!enemy(m) || m.boss || m._dead || !(m.curHp > 0) || !(m.curHp < m.hp) || m.siegeEnemy) return;
        var hit = m._lastPhysicalHitTick != null && t - m._lastPhysicalHitTick <= 50;
        var pct = hit ? .001 : .005; if (m.st && N(m.st.muddywater) > 0) pct *= .5;
        m.curHp = Math.min(m.hp, m.curHp + Math.max(1, Math.floor(m.hp * pct)));
      });
    } catch (e) {}
  }, 1000);

  W.__afkEnemyXInfo = { R: R, BOSS_X: BOSS_X, BOSS_KILL: BOSS_KILL, MAGIC_X: MAGIC_X, cfg: cfg };
})();

}catch(e){try{console.error("[pack] afk-enemyx.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'talent3', name: '\u7b2c\u4e09\u5957\u5929\u8ce6\u300c\u5323\u4e4b\u300d\u8207\u5323\u4e4b\u8056\u8863', group: '\u904a\u6232\u73a9\u6cd5', desc: '\u6975\u610f\u878d\u6703 \u26053 \u5f8c\u958b\u653e\u7684\u7b2c\u4e09\u5957\u5929\u8ce6\uff08\u5168\u90e8\u5f37\u5316\u8056\u8863\uff09\uff0c\u4ee5\u53ca\u5323\u4e4b\u8056\u8863\u3001\u8840\u9b54\u8056\u8863\u3001\u9435\u8056\u8863\u7684\u6578\u503c' });
  if (T && !T.enabled('talent3')) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var G = function () { return W.LineageGrowth; };
  var now = function () { return Date.now(); };
  var T2 = function () { return W.LineageTalent2; };

  
  var CA = function () { return W.AFK_CARD_ASCENSION; };
  var clothOn = function (p) { var s = p && p.cardAscension; return s && s.clothOn ? s.clothOn : null; };
  var clothRec = function (p, id) { var s = p && p.cardAscension; return s && s.cloth && s.cloth[id] || null; };
  var wearing = function (p) {   
    try { var A = CA(); if (!A || !p || p.classicMode) return false; var r = A.active(p); if (!r || r.tier !== 'samsara') return false; if (A.sealed && A.sealed(r.id, p)) return false; var c = clothRec(p, r.id); return !(c && (c.broken || c.recoveryPending)); } catch (e) { return false; }
  };
  
  var pLv = function (p) { try { var g = G() && G().read(p); return g && g.paragon ? N(g.paragon.level) : -1; } catch (e) { return -1; } };   
  var opened = function (p) { try { var t = T2() && T2().data(p); return !!(t && t.j >= 3) && pLv(p) >= OPEN_LV; } catch (e) { return false; } };
  W.__afkT3Opened = opened;   
  
  var clothTier = function (p) {
    var id = clothOn(p); if (!id) return null; var c = clothRec(p, id); if (!c || !c.ex) return null;
    if (opened(p)) return 'casket'; return c.special === 'blood' ? 'blood' : c.special === 'iron' ? 'iron' : 'divine';
  };
  var TIER = { divine: { st: 100, res: 300, cd: 120, td: 0, tf: 0 }, blood: { st: 110, res: 300, cd: 130, td: 5, tf: 0 }, iron: { st: 110, res: 350, cd: 120, td: 0, tf: 5 }, casket: { st: 150, res: 400, cd: 200, td: 10, tf: 10 } };

  
  var SEC = [['A', 5, 3], ['B', 5, 3], ['N1', 5, 7], ['N2', 5, 7], ['N3', 3, 10], ['K', 1, 24]];
  var SECNAME = { A: 'A', B: 'B', N1: 'N1', N2: 'N2', N3: 'N3', K: '\u6838\u5fc3' };
  var STAR_COST = [3, 10, 10, 15], STAR_MULT = [1, 1.2, 1.8, 2], MAXPTS = 500, OPEN_LV = 1500, PER = 4;   
  var five = function (a, b) { return [a, a, a, a, b]; };
  var DIRS = {
    glory: { name: '\u661f\u8f1d', sub: '\u57fa\u672c\u52a0\u6210', color: '#f5e6b8', A: five({ st: 2 }, { st: 5 }), B: five({ res: 10 }, { res: 25 }), N1: { ccd: 4 }, N2: { hp: 1 },
      N3: [{ st: 10 }, { clothPct: 10 }, { morphHeal: 10 }], K: { clothPct: 30 }, kName: '\u7fa4\u661f', kText: '\u8056\u8863\u7684\u516d\u9805\u80fd\u529b\u3001\u4e94\u5c6c\u6027\u6297\u6027\u3001\u7206\u64ca\u50b7\u5bb3 ×1.3' },
    zodiac: { name: '\u661f\u5ea7', sub: '\u661f\u5ea7\u80fd\u529b', color: '#7fa7ff', A: five({ zodV: 1 }, { zodV: 3 }), B: { zodV: 5 }, N1: { zodV: 3 }, N2: { zodV: 2 },
      N3: [{ zodV: 10 }, { zodAlly: 1 }, { zodMp: 2 }], K: { zodV: 50 }, kName: '\u661f\u5bbf', kText: '\u661f\u5ea7\u80fd\u529b\u9020\u6210\u7684\u984d\u5916\u6548\u679c ×1.5' },
    soul: { name: '\u661f\u9b42', sub: '\u7e8c\u822a', color: '#7fe0c4', A: five({ hpR: 2 }, { hpR: 6 }), B: five({ mpR: 2 }, { mpR: 6 }), N1: { leech: .3 }, N2: { healRecv: 2 },
      N3: [{ lowHeal: 20 }, { castMp: 1 }, { killHeal: 2 }], K: { soulK: 1 }, kName: '\u4e0d\u6ec5\u661f\u9b42', kText: '\u53d7\u5230\u81f4\u547d\u50b7\u5bb3\u6642\u4fdd\u4f4f 1 HP\uff0c\u4e26\u7121\u6575 3 \u79d2\uff1b120 \u79d2\u4e00\u6b21' },
    burst: { name: '\u661f\u7206', sub: '\u8f38\u51fa', color: '#ffb35c', A: five({ dmg: .5 }, { dmg: 2 }), B: five({ crit: .3 }, { crit: 1 }), N1: { skillDmg: 2 }, N2: { atkDmg: 2 },
      N3: [{ morphDmg: 15 }, { starburst: 5 }, { ignore: 3 }], K: { burstK: 1 }, kName: '\u661f\u7206', kText: '\u6bcf 20 \u79d2\uff0c\u4e0b\u4e00\u6b21\u4e00\u822c\u653b\u64ca\u5c0d\u5168\u90e8\u6575\u4eba\u9020\u6210 300% \u50b7\u5bb3' },
    sanct: { name: '\u8056\u57df', sub: '\u9632\u5b88', color: '#cfe3ff', A: five({ dr: .3 }, { dr: 1 }), B: five({ hp: 1 }, { hp: 3 }), N1: { shield: 3 }, N2: { critDef: 2 },
      N3: [{ lowDr: 10 }, { statusRes: 5 }, { shieldTick: 5 }], K: { sanctK: 8 }, kName: '\u8056\u57df', kText: '\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 \u22128%' },
    end: { name: '\u7d42\u7109', sub: '\u982d\u76ee\u3001\u5347\u661f', color: '#ff7a6b', A: five({ boss: .5 }, { boss: 2 }), B: five({ bossDef: .3 }, { bossDef: 1 }), N1: { starAll: 20 }, N2: { starPct: 1 },
      N3: [{ starMat: 1 }, { bossHalf: 8 }, { finalDr: 5 }], K: { starPlus: 1 }, kName: '\u7d42\u7109', kText: '\u5347\u661f\u7684\u6548\u679c\u591a\u7b97 1 \u661f' }
  };
  var ORDER = ['glory', 'zodiac', 'soul', 'burst', 'sanct', 'end'];
  var LABEL = {
    st: ['\u8056\u8863\u7684\u516d\u9805\u80fd\u529b', ''], res: ['\u8056\u8863\u7684\u4e94\u5c6c\u6027\u6297\u6027', ''], ccd: ['\u8056\u8863\u7684\u7206\u64ca\u50b7\u5bb3', '%'], hp: ['HP \u4e0a\u9650', '%'], clothPct: ['\u8056\u8863\u7684\u4e09\u9805\u57fa\u672c\u6548\u679c', '%'], morphHeal: ['\u8b8a\u8eab\u6642\u5168\u968a\u56de HP', '%'],
    zodV: ['\u661f\u5ea7\u80fd\u529b\u9020\u6210\u7684\u984d\u5916\u6548\u679c', '%'], zodAlly: ['\u661f\u5ea7\u80fd\u529b\u89f8\u767c\u6642\uff0c\u50ad\u5175\u4e5f\u5404\u56de 1% HP', ''], zodMp: ['\u661f\u5ea7\u80fd\u529b\u89f8\u767c\u6642\u56de MP', '%'],
    hpR: ['HP \u81ea\u7136\u6062\u5fa9', '%'], mpR: ['MP \u81ea\u7136\u6062\u5fa9', '%'], leech: ['\u50b7\u5bb3\u8f49\u63db HP', '%'], healRecv: ['\u53d7\u5230\u7684\u6cbb\u7642', '%'], lowHeal: ['HP \u9996\u6b21 < 30% \u6642\u56de HP\uff0860 \u79d2\u4e00\u6b21\uff09', '%'], castMp: ['\u65bd\u653e\u6280\u80fd\u56de MP', '%'], killHeal: ['\u64ca\u6bba\u56de HP', '%'],
    dmg: ['\u9020\u6210\u7684\u50b7\u5bb3', '%'], crit: ['\u7206\u64ca\u7387', ' \u767e\u5206\u9ede'], skillDmg: ['\u6280\u80fd\u50b7\u5bb3', '%'], atkDmg: ['\u4e00\u822c\u653b\u64ca\u50b7\u5bb3', '%'], morphDmg: ['\u8b8a\u8eab\u5f8c 10 \u79d2\u5167\u50b7\u5bb3', '%'], starburst: ['\u7206\u64ca\u6642\u661f\u7206\uff08\u5168\u90e8\u6575\u4eba 100% \u50b7\u5bb3\uff09\u7684\u6a5f\u7387', '%'], ignore: ['\u7121\u8996\u76ee\u6a19\u50b7\u5bb3\u6e1b\u514d', '%'],
    dr: ['\u53d7\u5230\u7684\u50b7\u5bb3', '%', true], shield: ['\u81ea\u5df1\u7522\u751f\u7684\u8b77\u76fe\u91cf', '%'], critDef: ['\u53d7\u5230\u7684\u7206\u64ca\u50b7\u5bb3', '%', true], lowDr: ['HP < 30% \u6642\u53d7\u5230\u7684\u50b7\u5bb3', '%', true], statusRes: ['\u53d7\u5230\u7684\u6301\u7e8c\u50b7\u5bb3', '%', true], shieldTick: ['\u6bcf 30 \u79d2\u5f97\u5230\u6700\u5927 HP \u8b77\u76fe', '%'],
    boss: ['\u5c0d\u982d\u76ee\u50b7\u5bb3', '%'], bossDef: ['\u53d7\u5230\u982d\u76ee\u50b7\u5bb3', '%', true], starAll: ['\u5347\u661f\u6548\u679c\u5957\u7528\u5230\u6240\u6709\u982d\u76ee', '%'], starPct: ['\u6bcf\u661f\u7684\u6548\u679c', '%'], starMat: ['\u6bcf\u661f\u7684\u6548\u679c +1%', ''], bossHalf: ['\u982d\u76ee HP < 50% \u6642\u50b7\u5bb3', '%'], finalDr: ['\u6700\u7d42\u982d\u76ee\u6230\u53d7\u5230\u7684\u50b7\u5bb3', '%', true]
  };
  var COMBO = {
    'glory+zodiac+soul': ['\u661f\u6d77', '\u661f\u5ea7\u80fd\u529b\u89f8\u767c\u6642\uff0c\u56de\u5fa9 3% \u6700\u5927 HP', { cHealZ: 3 }],
    'glory+zodiac+burst': ['\u7fa4\u661f', '\u661f\u5ea7\u80fd\u529b\u89f8\u767c\u5f8c\uff0c\u4e0b\u4e00\u64ca\u50b7\u5bb3 +30%', { cNextZ: 30 }],
    'glory+zodiac+sanct': ['\u661f\u76fe', '\u661f\u5ea7\u80fd\u529b\u89f8\u767c\u6642\uff0c\u5f97\u5230\u6700\u5927 HP 5% \u8b77\u76fe', { cShieldZ: 5 }],
    'glory+zodiac+end': ['\u5bbf\u547d', '\u5c0d\u982d\u76ee\u6642\uff0c\u661f\u5ea7\u80fd\u529b\u9020\u6210\u7684\u984d\u5916\u6548\u679c +20%', { cZodBoss: 20 }],
    'glory+soul+burst': ['\u71c3\u9b42', 'HP \u9ad8\u65bc 80% \u6642\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +10%', { cHighHp: 10 }],
    'glory+soul+sanct': ['\u4e0d\u673d', 'HP \u4f4e\u65bc 50% \u6642\uff0cHP \u81ea\u7136\u6062\u5fa9 +100%', { cLowRegen: 100 }],
    'glory+soul+end': ['\u9577\u5f81', '\u982d\u76ee\u6230\u6bcf\u7d93\u904e 10 \u79d2\uff0c\u50b7\u5bb3 +2%\uff08\u6700\u591a +20%\uff09', { cMarch: 2 }],
    'glory+burst+sanct': ['\u5149\u7532', '\u7206\u64ca\u6642 5% \u6a5f\u7387\u5f97\u5230\u6700\u5927 HP 3% \u8b77\u76fe', { cLightArmor: 3 }],
    'glory+burst+end': ['\u738b\u6bba', '\u5c0d\u982d\u76ee\u7684\u7206\u64ca\u50b7\u5bb3 +20%', { cKingCrit: 20 }],
    'glory+sanct+end': ['\u91d1\u8eab', '\u53d7\u5230\u982d\u76ee\u7684\u50b7\u5bb3 \u22128%', { cGold: 8 }],
    'zodiac+soul+burst': ['\u661f\u8840', '\u661f\u5ea7\u80fd\u529b\u89f8\u767c\u5f8c 10 \u79d2\uff0c\u9020\u6210\u50b7\u5bb3\u7684 3% \u8f49\u70ba HP', { cStarBlood: 3 }],
    'zodiac+soul+sanct': ['\u5e87\u8b77', '\u661f\u5ea7\u80fd\u529b\u89f8\u767c\u6642\uff0c\u5168\u968a\u56de 5% HP', { cShelter: 5 }],
    'zodiac+soul+end': ['\u661f\u8fb0\u4e0d\u6ec5', '\u300c\u4e0d\u6ec5\u661f\u9b42\u300d\u89f8\u767c\u5f8c 5 \u79d2\u5167\uff0c\u50b7\u5bb3 +30%', { cUndying: 30 }],
    'zodiac+burst+sanct': ['\u661f\u74b0', '\u661f\u5ea7\u80fd\u529b\u89f8\u767c\u6642\uff0c\u5168\u90e8\u6575\u4eba\u53d7\u5230 100% \u50b7\u5bb3', { cRing: 100 }],
    'zodiac+burst+end': ['\u5be9\u5224\u4e4b\u661f', '\u5c0d\u982d\u76ee\u6642\uff0c\u661f\u5ea7\u80fd\u529b\u9020\u6210\u7684\u984d\u5916\u6548\u679c +50%', { cZodBoss: 50 }],
    'zodiac+sanct+end': ['\u5b88\u5bae', '\u982d\u76ee\u6230\u4e2d\uff0c\u661f\u5ea7\u80fd\u529b\u9020\u6210\u7684\u984d\u5916\u6548\u679c +30%', { cZodBoss: 30 }],
    'soul+burst+sanct': ['\u6230\u9b42', '\u6bcf\u6b21\u64ca\u6bba\uff0c5 \u79d2\u5167\u50b7\u5bb3 +5%\uff08\u6700\u591a +20%\uff09', { cWarSoul: 5 }],
    'soul+burst+end': ['\u55dc\u738b', '\u5c0d\u982d\u76ee\u9020\u6210\u50b7\u5bb3\u7684 2% \u8f49\u70ba HP', { cBossLeech: 2 }],
    'soul+sanct+end': ['\u9577\u57ce', '\u982d\u76ee\u6230\u4e2d\uff0c\u6bcf 15 \u79d2\u56de 5% HP', { cWall: 5 }],
    'burst+sanct+end': ['\u5929\u8b74', '\u6bcf 20 \u79d2\uff0c\u5c0d\u982d\u76ee\u6253\u51fa\u4e00\u6b21 500% \u50b7\u5bb3', { cWrath: 500 }]
  };
  var comboKey = function (o) { return o.slice().sort(function (a, b) { return ORDER.indexOf(a) - ORDER.indexOf(b); }).join('+'); };

  
  var parse = function (id) { var m = /^(\w+)\.(A|B|N1|N2|N3|K)\.(\d)$/.exec(id || ''); if (!m || !DIRS[m[1]]) return null; var s = SEC.filter(function (x) { return x[0] === m[2]; })[0]; if (+m[3] < 1 || +m[3] > s[1]) return null; return { d: m[1], s: m[2], i: +m[3], cost: s[2] }; };
  var fresh = function () { return { o: [], n: [], j: -1 }; };
  var data = function (p) {
    p = p || P(); if (!p) return null; var t = p.afkTal3; if (!t || typeof t !== 'object' || !Array.isArray(t.o) || !Array.isArray(t.n)) t = p.afkTal3 = fresh(); if (t.j == null) t.j = -1;
    
    var lv0 = pLv(p); if ((t.n.length || t.j >= 0) && lv0 >= 0 && lv0 < OPEN_LV) { t = p.afkTal3 = fresh(); try { if (typeof logSys === 'function') logSys('<span style="color:#f5e6b8">\u5323\u4e4b\u6539\u6210\u5dd4\u5cf0 1500 \u7b49\u958b\u653e\uff0c\u4f60\u7684\u5323\u4e4b\u9ede\u6578\u5df2\u7d93\u5168\u90e8\u9000\u56de\uff0c\u5230 1500 \u7b49\u518d\u91cd\u65b0\u914d\u9ede\u3002</span>'); } catch (e) {} }
    return t;
  };
  var complete = function (t, d, s) { var n = SEC.filter(function (x) { return x[0] === s; })[0][1]; for (var i = 1; i <= n; i++) if (t.n.indexOf(d + '.' + s + '.' + i) < 0) return false; return true; };
  var spent = function (t) { var s = 0; t.n.forEach(function (id) { var x = parse(id); s += x ? x.cost : 0; }); for (var k = 0; k <= t.j; k++) s += STAR_COST[k]; return s; };
  var earned = function (p) { try { return opened(p) ? Math.max(0, Math.min(MAXPTS, Math.floor((pLv(p) - OPEN_LV) / PER))) : 0; } catch (e) { return 0; } };
  var canAdd = function (t, id) {
    var x = parse(id); if (!x || t.n.indexOf(id) >= 0) return false;
    var pos = t.o.indexOf(x.d);
    if (pos < 0) { if (t.o.length >= 3 || (t.o.length && !complete(t, t.o[t.o.length - 1], 'K'))) return false; }
    else if (t.o.slice(0, pos).some(function (d) { return !complete(t, d, 'K'); })) return false;
    if (x.i > 1 && t.n.indexOf(x.d + '.' + x.s + '.' + (x.i - 1)) < 0) return false;
    var pre = { N1: ['A'], N2: ['B'], N3: ['A', 'B', 'N1', 'N2'], K: ['N3'] }[x.s] || [];
    return pre.every(function (s) { return complete(t, x.d, s); });
  };
  var allK = function (t) { return t.o.length === 3 && t.o.every(function (d) { return complete(t, d, 'K'); }); };
  var nodeEff = function (id) { var x = parse(id); if (!x) return {}; var def = DIRS[x.d][x.s]; if (Array.isArray(def)) return def[x.i - 1] || {}; return def; };
  var sig = '', cache = {};
  var effAll = function (p) {
    var t = data(p); if (!t || !t.n.length) return {};
    var s = t.n.join(',') + '|' + t.j + '|' + t.o.join(','); if (s === sig) return cache;
    var e = {}; t.n.forEach(function (id) { var v = nodeEff(id); for (var k in v) e[k] = (e[k] || 0) + v[k]; });
    if (e.starMat) { e.starPct = (e.starPct || 0) + e.starMat; delete e.starMat; }
    if (t.j >= 0 && allK(t)) { var c = COMBO[comboKey(t.o)]; if (c) { var m = STAR_MULT[t.j] * (typeof window.__afkFusionMult === 'function' ? (Number(window.__afkFusionMult()) || 1) : 1);     for (var k2 in c[2]) e[k2] = (e[k2] || 0) + c[2][k2] * m; } if (t.j >= 3) e.finalDmg = (e.finalDmg || 0) + 2; }
    sig = s; cache = e; return e;
  };
  
  var eff = function (p) { p = p || P(); if (!p || p !== P() || p.classicMode || !opened(p) || !wearing(p)) return {}; return effAll(p); };
  var E = function (k, p) { return N(eff(p)[k]); };

  
  var save = function () { try { if (typeof saveGame === 'function') saveGame(); } catch (e) {} try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {} };
  var addNode = function (id) {
    var p = P(), t = data(p); if (!p || !t) throw Error('\u6c92\u6709\u89d2\u8272'); if (!opened(p)) throw Error('\u6975\u610f\u7684\u878d\u6703 \u26053\u3001\u5dd4\u5cf0 1500 \u7b49\u958b\u653e');
    var x = parse(id); if (!x || !canAdd(t, id)) throw Error('\u9084\u6c92\u6eff\u8db3\u524d\u7f6e\u7bc0\u9ede'); if (spent(t) + x.cost > earned(p)) throw Error('\u5323\u4e4b\u9ede\u6578\u4e0d\u5920');
    if (t.o.indexOf(x.d) < 0) t.o.push(x.d); t.n.push(id); sig = ''; save();
  };
  var starUp = function () { var p = P(), t = data(p); if (!allK(t)) throw Error('\u4e09\u7cfb\u7684\u6838\u5fc3\u90fd\u9ede\u4e86\u624d\u80fd\u9ede\u878d\u6703'); if (t.j >= 3) throw Error('\u878d\u6703\u5df2\u7d93 \u26053'); var c = STAR_COST[t.j + 1]; if (spent(t) + c > earned(p)) throw Error('\u5323\u4e4b\u9ede\u6578\u4e0d\u5920\uff08\u9700\u8981 ' + c + ' \u9ede\uff09'); t.j++; sig = ''; save(); };
  var wash = function () { var p = P(), t = data(p); if (!t.n.length && t.j < 0) throw Error('\u5323\u4e4b\u9084\u6c92\u6709\u914d\u9ede'); var g = G(); if (!g) throw Error('\u76ee\u524d\u4e0d\u80fd\u6d17\u9ede'); return g.transaction('\u5323\u4e4b\u6d17\u9ede', function () { g.spendBlood(g.WASH || 50000); p.afkTal3 = fresh(); sig = ''; }); };

  
  var fmtEff = function (e) { return Object.keys(e).map(function (k) { var L = LABEL[k]; if (!L) return ''; if (k === 'zodAlly') return L[0]; if (k === 'starMat') return '\u6bcf\u661f\u7684\u6548\u679c +1%'; return L[0] + ' ' + (L[2] ? '\u2212' : '+') + e[k] + L[1]; }).filter(Boolean).join('\u3001'); };
  var nodeText = function (id) { var x = parse(id); if (!x) return ''; if (x.s === 'K') return DIRS[x.d].kName + '\uff1a' + DIRS[x.d].kText; return fmtEff(nodeEff(id)); };
  var view = { dir: 'glory' };
  var TIERNAME = { divine: '\u795e\u8056\u8863', blood: '\u8840\u9b54\u8056\u8863', iron: '\u9435\u8056\u8863', casket: '\u5323\u4e4b\u8056\u8863' };
  
  var xState = function (t, pts, used, op, id) { var x = parse(id); if (!x) return 'locked'; if (t.n.indexOf(id) >= 0) return 'lit'; return op && canAdd(t, id) && used + x.cost <= pts ? 'available' : 'locked'; };
  var xReason = function (st) { return st === 'lit' ? '\u5df2\u9ede\u4eae' : st === 'available' ? '\u53ef\u9ede\u4eae · \u9ede\u64ca\u5713\u9ede\u914d\u7f6e' : '\u9700\u5148\u5b8c\u6210\u524d\u7f6e\u7bc0\u9ede\uff0c\u6216\u9ede\u6578\u4e0d\u5920\uff1b\u6bcf\u7cfb\u5b8c\u6210\u6838\u5fc3\u5f8c\u624d\u80fd\u9078\u4e0b\u4e00\u7cfb\uff08\u6700\u591a\u4e09\u7cfb\uff09\u3002'; };
  var xInspect = function (id) {
    var p = P(), t = data(p); if (!p || !t) return ''; var x = parse(id); if (!x) return ''; var D = DIRS[x.d], st = xState(t, earned(p), spent(t), opened(P()), id);
    return '<span class="growth-eyebrow">' + D.name + ' · ' + (x.s === 'K' ? '\u6838\u5fc3' : x.s + ' · ' + x.i) + '</span><div class="growth-insignia" style="--branch:' + D.color + '"><span class="growth-emblem" style="background-image:url(assets/ui/growth-v5/tal3/tal3_icon_' + x.d + '.webp)"></span></div><h3>' + D.name + ' · ' + (x.s === 'K' ? '\u6838\u5fc3 K' : x.s + ' \u7bc0\u9ede ' + x.i) + '</h3><p class="growth-effect">' + esc(nodeText(id)) + '</p><div class="growth-detail-cost"><span>\u9ede\u4eae\u6d88\u8017</span><b>' + x.cost + ' \u9ede</b></div><p class="growth-state ' + st + '">' + xReason(st) + '</p><div class="growth-inspect-rule">A\uff0fB \u6bcf\u9846 3 \u9ede\u3001N1\uff0fN2 \u6bcf\u9846 7 \u9ede<br>N3 \u6bcf\u9846 10 \u9ede\u3001\u6838\u5fc3 24 \u9ede<br>A \u2192 N1 · B \u2192 N2<br>\u56db\u7d44\u5168\u6eff \u2192 N3 \u2192 \u6838\u5fc3<br>\u6bcf\u7cfb 154 \u9ede · \u4e09\u7cfb\u6838\u5fc3\u5f8c\u9ede\u878d\u6703<br>\u6548\u679c\u53ea\u5728\u8056\u8863\u8b8a\u8eab\u4e2d\u6709\u6548</div>';
  };
  var xTree = function (t, pts, used, op) {
    var V = W.LineageGrowthViews; if (!V || !V.constellation) return '';
    return V.constellation({ cmd: 'ext:t3|', dirs: ORDER.map(function (d) { return { k: d, name: DIRS[d].name, sub: DIRS[d].sub, color: DIRS[d].color, icon: 'assets/ui/growth-v5/tal3/tal3_icon_' + d + '.webp', bg: 'assets/ui/growth-v5/tal3/tal3_bg_' + d + '.webp' }; }), dir: view.dir, order: t.o,
      costs: { A: SEC[0][2], B: SEC[1][2], N1: SEC[2][2], N2: SEC[3][2], N3: SEC[4][2], K: SEC[5][2] }, state: function (id) { return xState(t, pts, used, op, id); }, desc: nodeText, inspect: xInspect, selected: view.sel,
      coreLabel: function (d) { return DIRS[d].kName + ' · \u6838\u5fc3 ' + SEC[5][2] + ' \u9ede'; } });
  };
  var render = function () {
    var p = P(), t = data(p); if (!p || !t) return '';
    var op = opened(p), pts = earned(p), used = spent(t), tier = clothTier(p), w = wearing(p);
    var h = '<div class="growth-heading"><div><span class="growth-eyebrow">CASKET</span><h3>\u5323\u4e4b</h3></div><div class="growth-balance"><b>' + Math.max(0, pts - used) + '</b><span>\u53ef\u7528\u5323\u4e4b\u9ede<small>\u5df2\u914d\u7f6e ' + used + ' / ' + pts + '\uff08\u6700\u591a ' + MAXPTS + '\uff09</small></span></div></div>';
    h += '<p class="t2-note">' + (op ? '\u5dd4\u5cf0 1500 \u7b49\u4ee5\u5f8c\u6bcf 4 \u7b49\u5f97\u5230 1 \u9ede\uff0c3500 \u7b49\u62ff\u6eff 500 \u9ede\u3002\u5168\u90e8\u6548\u679c\u53ea\u5728\u7a7f\u8457\u8056\u8863\uff08\u8056\u8863\u8b8a\u8eab\u4e2d\uff09\u6642\u6709\u6548\u3002' : '\u6975\u610f\u7684\u878d\u6703\u5347\u5230 \u26053\u3001\u800c\u4e14\u5dd4\u5cf0 1500 \u7b49\u5f8c\u958b\u653e\u3002') + '</p>';
    var TV = TIER[tier || 'divine'];
    h += '<div class="t2-fuse"><span class="growth-eyebrow">SAINT CLOTH</span><b>' + (tier ? TIERNAME[tier] : '\u76ee\u524d\u7a7f\u7684\u4e0d\u662f\u795e\u8056\u8863') + (w ? '' : '\uff08\u73fe\u5728\u6c92\u6709\u8056\u8863\u8b8a\u8eab\uff0c\u6548\u679c\u4e0d\u751f\u6548\uff09') + '</b><small>' + (tier ? '\u516d\u9805\u80fd\u529b +' + TV.st + '\u3001\u4e94\u5c6c\u6027\u6297\u6027 +' + TV.res + '\u3001\u7206\u64ca\u50b7\u5bb3 +' + TV.cd + '%' + (TV.td ? '\u3001\u771f\u5be6\u50b7\u5bb3 +' + TV.td + '%' : '') + (TV.tf ? '\u3001\u771f\u5be6\u6e1b\u50b7 +' + TV.tf + '%' : '') : '\u795e\u8056\u8863\u3001\u8840\u9b54\u8056\u8863\u3001\u9435\u8056\u8863\u5728\u958b\u555f\u5323\u4e4b\u5f8c\u6703\u5347\u6210\u5323\u4e4b\u8056\u8863\uff1a\u516d\u9805\u80fd\u529b +150\u3001\u4e94\u5c6c\u6027\u6297\u6027 +400\u3001\u7206\u64ca\u50b7\u5bb3 +200%\u3001\u771f\u5be6\u50b7\u5bb3 +10%\u3001\u771f\u5be6\u6e1b\u50b7 +10%\u3002') + '</small></div>';
    h += xTree(t, pts, used, opened(P()));
    var ck = t.o.length === 3 ? COMBO[comboKey(t.o)] : null;
    h += '<div class="t2-fuse"><span class="growth-eyebrow">FUSION</span><b>\u878d\u6703' + (ck ? '\u30fb' + esc(ck[0]) : '') + (t.j >= 0 ? ' ' + (t.j ? '\u2605'.repeat(t.j) : '\u2606') : '') + '</b>';
    if (!ck) h += '<small>\u9078\u6eff\u4e09\u7cfb\u5f8c\u624d\u77e5\u9053\u662f\u54ea\u4e00\u7a2e\u878d\u6703\uff08\u516d\u7cfb\u9078\u4e09\u5171 20 \u7a2e\uff09\u3002</small>';
    else { h += '<small>' + esc(ck[1]) + '</small><small>\u500d\u7387\uff1a\u2606 ×1\u3001\u26051 ×1.2\u3001\u26052 ×1.8\u3001\u26053 ×2\uff08\u26053 \u53e6\u5916\u6700\u7d42\u50b7\u5bb3 +2%\uff09\uff1b\u76ee\u524d ' + (t.j >= 0 ? '×' + STAR_MULT[t.j] : '\u672a\u9ede') + '</small>'; var nx = t.j + 1, c2 = allK(t) && nx <= 3 && used + STAR_COST[nx] <= pts; if (nx <= 3) h += '<button type="button" class="growth-primary" data-growth="ext:t3|star|1" ' + (c2 ? '' : 'disabled') + '>' + (nx === 0 ? '\u9ede\u4eae\u878d\u6703\uff083 \u9ede\uff09' : '\u5347\u5230 \u2605' + nx + '\uff08' + STAR_COST[nx] + ' \u9ede\uff09') + '</button>'; }
    h += '</div><div class="growth-bottom"><p class="growth-note">\u5323\u4e4b\u7684\u9ede\u6578\u4f86\u81ea\u5dd4\u5cf0 1500 \u7b49\u4ee5\u5f8c\u7684\u7b49\u7d1a\uff0c\u8ddf\u6975\u610f\u5206\u958b\u914d\u9ede\u3001\u5206\u958b\u6d17\u9ede\u3002</p><div class="growth-actions"><button type="button" class="growth-primary" data-growth="ext:t3|wash|1">\u6d17\u9ede\uff0850,000 \u8840\u9f8d\u947d\uff09</button></div></div>';
    return h;
  };
  var click = function (cmd, arg) { if (cmd === 'dir') { view.dir = arg; view.sel = arg + '.A.1'; return; } if (cmd === 'node') { view.sel = arg; var p0 = P(), t0 = data(p0); if (xState(t0, earned(p0), spent(t0), opened(P()), arg) === 'available') addNode(arg); return; } if (cmd === 'star') { starUp(); return; } if (cmd === 'wash') { if (!confirm('\u82b1 50,000 \u8840\u9f8d\u947d\u6d17\u6389\u5323\u4e4b\u76ee\u524d\u7684\u5168\u90e8\u9ede\u6578\uff1f\n\u9ede\u6578\u6703\u5168\u90e8\u9000\u9084\uff0c\u8b93\u4f60\u91cd\u65b0\u914d\u4e00\u6b21\u3002')) return; return wash(); } };
  (W.LineageGrowthExtraTabs = W.LineageGrowthExtraTabs || {}).t3 = { name: '\u5323\u4e4b', order: 4, visible: function () { var p = P(); return !!(p && !p.classicMode && opened(p)); }, view: render, click: click, inspect: xInspect };

  
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = P(), tier = p && !p.classicMode && clothTier(p); if (!tier || !p.d) return r;
        var base = TIER.divine, tg = TIER[tier], e = eff(p), pct = 1 + N(e.clothPct) / 100;
        var dSt = tg.st * pct - base.st + N(e.st), dRes = tg.res * pct - base.res + N(e.res), dCd = tg.cd * pct - base.cd + N(e.ccd);
        if (dSt) ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (k) { if (typeof p.d[k] === 'number') p.d[k] += Math.round(dSt); });
        if (dRes) ['resNone', 'resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (k) { p.d[k] = (p.d[k] || 0) + Math.round(dRes); });
        if (dCd) ['meleeCritDmg', 'rangedCritDmg', 'magicCritDmg'].forEach(function (k) { p.d[k] = (p.d[k] || 0) + dCd; });
        if (e.crit) { p.d.meleeCrit = N(p.d.meleeCrit) + e.crit; p.d.rangedCrit = N(p.d.rangedCrit) + e.crit; p.d.magicCrit = N(p.d.magicCrit) + e.crit; }
        var hp = N(e.hp); if (hp) p.mhp = Math.floor(N(p.mhp) * (1 + hp / 100));
        if (e.hpR) p.d.hpR = N(p.d.hpR) * (1 + e.hpR / 100);
        if (e.mpR) p.d.mpR = N(p.d.mpR) * (1 + e.mpR / 100);
      } catch (er) {}
      return r;
    };
  }
  
  var hookPct = function () {
    var g = G(); if (!g || g.__afkT3Pct) return; var o = g.pct;
    g.pct = function (p, k) { var v = o.apply(this, arguments); try { if ((k === 'trueDamage' || k === 'trueDefense') && p && p === P() && wearing(p)) { var tier = clothTier(p); if (tier) { var add = k === 'trueDamage' ? TIER[tier].td : TIER[tier].tf; if (add) v = Math.min(30, N(v) + add); } } } catch (e) {} return v; };
    g.__afkT3Pct = true;
  };
  hookPct(); W.addEventListener('load', hookPct);

  
  var st = function (p) { return p._afkT3s || (p._afkT3s = { lowHealAt: 0, soulAt: 0, invulnUntil: 0, undyingUntil: 0, nextZ: 0, starBloodUntil: 0, burstAt: 0, burstArm: false, morphAt: 0, lastCloth: null, shieldAt: 0, war: [], fight: null, wallAt: 0, wrathAt: 0, kills: 0 }); };
  var mhp = function (p) { return Math.max(1, N(p.mhp)); };
  var shieldOf = function (p, ratio, src) { try { var R = W.AFK_RELIC_RUNTIME; if (R && R.api && R.api.shield) R.api.shield(p, mhp(p) * ratio, { source: src, owner: p, duration: 8 }); } catch (e) {} };
  var heal = function (a, ratio) { try { if (a === P()) a.hp = Math.min(mhp(a), N(a.hp) + Math.floor(mhp(a) * ratio)); else if (a && !a._downed && a.mhp) a.curHp = Math.min(N(a.mhp), N(a.curHp) + Math.floor(N(a.mhp) * ratio)); } catch (e) {} };
  var allies = function (p) { return GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed; }); };
  var bossNow = function () { try { return (mapState.mobs || []).filter(function (x) { return x && x.boss && x.curHp > 0 && !x._dead; })[0] || null; } catch (e) { return null; } };
  var stars = function (p) { var id = clothOn(p), s = p.cardAscension; return id && s && s.clothStars ? N(s.clothStars[id]) : 0; };
  var finalMob = function (m) { return !!(m && (m._afkFinal || m._afkApostle)); };
  var casting = 0, attacking = 0;

  
  var zodiacTrig = function (p, target, extra, e) {
    var S = st(p);
    if (e.zodMp) p.mp = Math.min(N(p.mmp), N(p.mp) + Math.floor(N(p.mmp) * e.zodMp / 100));
    if (e.zodAlly) allies(p).forEach(function (a) { heal(a, .01); });
    if (e.cHealZ) heal(p, e.cHealZ / 100);
    if (e.cNextZ) S.nextZ = e.cNextZ;
    if (e.cShieldZ) shieldOf(p, e.cShieldZ / 100, 'talent3-starshield');
    if (e.cStarBlood) S.starBloodUntil = now() + 10000;
    if (e.cShelter) { heal(p, e.cShelter / 100); allies(p).forEach(function (a) { heal(a, e.cShelter / 100); }); }
    if (e.cRing && G()) { var amt = Math.floor(extra * e.cRing / 100); if (amt > 0) (mapState.mobs || []).slice().forEach(function (m) { if (m && m !== target && m.curHp > 0 && !m._dead) G().secondaryHit(p, m, amt, 'magic'); }); }
  };

  
  W.__afkZodiacProc = function (actor, target, base, v, z) {
    try { var p = P(); if (!p || actor !== p) return v; var e = eff(p); if (!Object.keys(e).length) return v;
      var zv = N(e.zodV) + (target && target.boss ? N(e.cZodBoss) : 0); if (zv && v > base) v = base + (v - base) * (1 + zv / 100);
      zodiacTrig(p, target, Math.max(0, v - base), e); } catch (er) {}
    return v;
  };
  var hookDamage = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.__afkT3) return;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var p = P(), e = (p && actor === p) ? eff(p) : null, active = e && Object.keys(e).length;
      var r = o.apply(this, arguments);
      try {
        if (!active || !(r > 0) || !target) return r;
        var S = st(p), add = 0;
        add += N(e.dmg) + N(e.ignore);
        if (casting || ((opt && opt.kind) === 'magic')) add += N(e.skillDmg); else if (attacking) add += N(e.atkDmg);
        if (e.morphDmg && now() - S.morphAt < 10000) add += e.morphDmg;
        if (S.nextZ) { add += S.nextZ; S.nextZ = 0; }
        if (e.cHighHp && N(p.hp) / mhp(p) > .8) add += e.cHighHp;
        if (e.cUndying && now() < S.undyingUntil) add += e.cUndying;
        add += Math.min(20, S.war.filter(function (t) { return t > now(); }).length * N(e.cWarSoul));
        if (target.boss) {
          add += N(e.boss);
          if (e.bossHalf && target.curHp / Math.max(1, N(target.hp)) < .5) add += e.bossHalf;
          var sc = stars(p) + N(e.starPlus), per = 10 + N(e.starPct);
          if (sc && !finalMob(target) && e.starAll) add += sc * per * Math.min(100, e.starAll) / 100;
          if (sc && finalMob(target) && (e.starPct || e.starPlus)) add += N(e.starPlus) * per + stars(p) * N(e.starPct);
          if (e.cMarch) { var f = S.fight; if (!f || f.t !== target) f = S.fight = { t: target, at: now() }; add += Math.min(20, Math.floor((now() - f.at) / 10000) * e.cMarch); }
        }
        if (add) r = Math.max(1, Math.floor(r * (1 + add / 100)));
        if (e.finalDmg) r = Math.floor(r * (1 + e.finalDmg / 100));
        var lee = N(e.leech) + (now() < S.starBloodUntil ? N(e.cStarBlood) : 0) + (target.boss ? N(e.cBossLeech) : 0);
        if (lee && !p.dead) p.hp = Math.min(mhp(p), N(p.hp) + Math.floor(r * lee / 100));
      } catch (er) {}
      return r;
    };
    C.__afkT3 = true;
  };
  hookDamage(); W.addEventListener('load', hookDamage);

  
  if (typeof W.playerAttack === 'function') { var oAtk = W.playerAttack; W.playerAttack = function () { attacking++; try { var p = P(), e = p && eff(p); if (e && e.burstK && now() >= st(p).burstAt) { st(p).burstAt = now() + 20000; st(p).burstArm = true; } return oAtk.apply(this, arguments); } finally { attacking--; } }; }
  if (typeof W.castSkill === 'function') { var oCast = W.castSkill; W.castSkill = function () { casting++; try { return oCast.apply(this, arguments); } finally { casting--; } }; }
  var hookEvent = function () {
    var g = G(); if (!g || g.__afkT3Ev) return; var o = g.event;
    g.event = function (name, c) {
      var r = o.apply(this, arguments);
      try {
        var p = P(); if (!p || !c) return r;
        if (name === 'beforeHeal' && (c.recipient || c.actor) === p) { var hr = E('healRecv', p); if (hr && c.amount > 0) c.amount *= 1 + hr / 100; return r; }
        if (c.actor !== p) return r; var e = eff(p); if (!Object.keys(e).length) return r; var S = st(p), t = c.target;
        if (name === 'onCast' && c.success && e.castMp) p.mp = Math.min(N(p.mmp), N(p.mp) + Math.floor(N(p.mmp) * e.castMp / 100));
        if (name === 'beforeHit' && t && c.critical && t.boss && e.cKingCrit) c.damage *= 1 + e.cKingCrit / 100;
        if (name === 'afterHit' && t) {
          var dmg = N(c.actualDamage || c.damage);
          if (c.critical && e.starburst && Math.random() * 100 < e.starburst && G()) (mapState.mobs || []).slice().forEach(function (m) { if (m && m !== t && m.curHp > 0 && !m._dead) G().secondaryHit(p, m, dmg, 'magic'); });
          if (c.critical && e.cLightArmor && Math.random() < .05) shieldOf(p, e.cLightArmor / 100, 'talent3-lightarmor');
          if (S.burstArm && G()) { S.burstArm = false; (mapState.mobs || []).slice().forEach(function (m) { if (m && m.curHp > 0 && !m._dead) G().secondaryHit(p, m, dmg * 3, 'magic'); }); }
        }
      } catch (er) {}
      return r;
    };
    g.__afkT3Ev = true;
  };
  hookEvent(); W.addEventListener('load', hookEvent);

  
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob, kind) {
    var p = P(); if (!p || !ent) return 1; var e = eff(p); if (!Object.keys(e).length) return 1;
    var cut = 0; if (e.sanctK) cut += e.sanctK;   
    if (ent === p) {
      cut += N(e.dr); if (!mob) cut += N(e.statusRes);
      if (N(p.hp) / mhp(p) < .3) cut += N(e.lowDr);
      if (mob && mob.boss) { cut += N(e.bossDef) + N(e.cGold); if (finalMob(mob)) cut += N(e.finalDr); }
    }
    return Math.max(0, 1 - cut / 100);
  });
  var oCrit = W.__afkEnemyCritDef;
  W.__afkEnemyCritDef = function (ent) { var v = typeof oCrit === 'function' ? N(oCrit(ent)) : 0; try { if (ent === P()) v += E('critDef', ent); } catch (e) {} return v; };
  var hookTaken = function () {
    var o = W.__afkTaken; if (typeof o !== 'function' || W.__afkT3Taken) return; W.__afkT3Taken = true;
    W.__afkTaken = function (ent) {
      var v = o.apply(this, arguments);
      try {
        var p = P(); if (!(v > 0) || ent !== p) return v; var e = eff(p); if (!Object.keys(e).length) return v; var S = st(p);
        if (now() < S.invulnUntil) return 0;
        var hp = N(p.hp);
        if (e.soulK && v >= hp && now() >= S.soulAt) { S.soulAt = now() + 120000; S.invulnUntil = now() + 3000; if (e.cUndying) S.undyingUntil = now() + 5000; v = Math.max(0, hp - 1); try { logCombat('<span class="font-bold" style="color:#7fe0c4">\u3010\u4e0d\u6ec5\u661f\u9b42\u3011</span>\u4f60\u6490\u4f4f\u4e86\u81f4\u547d\u7684\u4e00\u64ca\u3002', 'heal'); } catch (er) {} }
        if (e.lowHeal && (hp - v) / mhp(p) < .3 && now() >= S.lowHealAt) { S.lowHealAt = now() + 60000; setTimeout(function () { heal(p, e.lowHeal / 100); }, 0); }
      } catch (er) {}
      return v;
    };
  };
  hookTaken(); W.addEventListener('load', hookTaken);

  
  var hookShield = function () { var R = W.AFK_RELIC_RUNTIME; if (!R || !R.api || typeof R.api.shield !== 'function' || R.api.__afkT3) return; var o = R.api.shield; R.api.shield = function (actor, amount, opt) { try { var x; if (actor === P() && (x = E('shield'))) amount = amount * (1 + x / 100); } catch (e) {} return o.call(this, actor, amount, opt); }; R.api.__afkT3 = true; };
  hookShield(); W.addEventListener('load', hookShield);

  
  if (typeof W.killMob === 'function') { var oKill = W.killMob; W.killMob = function (i) { try { var p = P(), e = p && eff(p); if (e && Object.keys(e).length) { if (e.killHeal) heal(p, e.killHeal / 100); if (e.cWarSoul) { var S = st(p); S.war = S.war.filter(function (t) { return t > now(); }); S.war.push(now() + 5000); } } } catch (er) {} return oKill.apply(this, arguments); }; }

  
  setInterval(function () {
    try {
      var p = P(); if (!p || p.dead || typeof state === 'undefined' || !state.running) return; var S = st(p), w = wearing(p), cur = w ? clothOn(p) : null;
      if (cur && cur !== S.lastCloth) { S.morphAt = now(); var e0 = eff(p); if (e0.morphHeal) { heal(p, e0.morphHeal / 100); allies(p).forEach(function (a) { heal(a, e0.morphHeal / 100); }); } }
      S.lastCloth = cur; if (!w) return; var e = eff(p); if (!Object.keys(e).length) return;
      if (e.shieldTick && now() - S.shieldAt >= 30000) { S.shieldAt = now(); shieldOf(p, e.shieldTick / 100, 'talent3-sanct'); }
      if (e.cLowRegen && N(p.hp) / mhp(p) < .5) p.hp = Math.min(mhp(p), N(p.hp) + Math.floor(N(p.d && p.d.hpR) * e.cLowRegen / 100));
      var b = bossNow();
      if (b && e.cWall && now() - S.wallAt >= 15000) { S.wallAt = now(); heal(p, e.cWall / 100); }
      if (b && e.cWrath && now() - S.wrathAt >= 20000 && G()) { S.wrathAt = now(); var atk = Math.max(1, N(p.d && (p.d.meleeDmg || p.d.magicDmg || p.d.rangedDmg))) * 10; G().secondaryHit(p, b, Math.floor(atk * e.cWrath / 100), 'magic'); }
    } catch (er) {}
  }, 1000);

  W.LineageTalent3 = { DIRS: DIRS, COMBO: COMBO, data: data, eff: eff, effAll: effAll, spent: spent, earned: earned, opened: opened, wearing: wearing, clothTier: clothTier, TIER: TIER, canAdd: canAdd, addNode: addNode, starUp: starUp, wash: wash, comboKey: comboKey, nodeText: nodeText, MAXPTS: MAXPTS };
})();

}catch(e){try{console.error("[pack] afk-talent3.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'talent4', name: '\u5929\u8ce6\u300c\u795e\u8056\u8863\u300d', group: '\u904a\u6232\u73a9\u6cd5', desc: '\u5dd4\u5cf0 1000 \u7b49\u958b\u653e\u7684\u5929\u8ce6\uff1a\u516d\u7cfb\u9078\u4e09\u7cfb\uff0c\u6548\u679c\u5728\u8b8a\u8eab\u4e2d\u751f\u6548\uff08\u4efb\u4f55\u8b8a\u8eab\u5361\u90fd\u7b97\uff09' });
  if (T && !T.enabled('talent4')) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var G = function () { return W.LineageGrowth; };
  var C = function () { return W.AFK_CARD_COMBAT; };
  var now = function () { return Date.now(); };
  var OPEN_LV = 1000, PER = 3, MAXPTS = 334;   
  var pLv = function (p) { try { var g = G() && G().read(p); return g && g.paragon ? N(g.paragon.level) : 0; } catch (e) { return 0; } };
  var opened = function (p) { return !!(p && !p.classicMode && N(p.rebirth) >= 1 && pLv(p) >= OPEN_LV); };
  var morphed = function (p) { return !!(p && p.buffs && N(p.buffs.poly) > 0 && p.poly); };
  var rule = function (p) { try { var c = C(), row = c && c.active && c.active(p); return row && c.ruleFor ? c.ruleFor(row, p) : null; } catch (e) { return null; } };

  
  var SEC = [['A', 5, 2], ['B', 5, 2], ['N1', 5, 5], ['N2', 5, 5], ['N3', 3, 6], ['K', 1, 15]];
  var STAR_COST = [3, 5, 7, 10], STAR_MULT = [1, 1.2, 1.5, 2];
  var five = function (o) { return o; };
  var DIRS = {
    holyarmor: { name: '\u8056\u93a7', sub: '\u80fd\u529b\u3001\u6297\u6027', color: '#f5e6b8', icon: 'glory', A: { st: 4 }, B: { res: 12 }, N1: { st: 6 }, N2: { res: 18 }, N3: [{ cardBase: 5 }, { cardBase: 5 }, { cardBase: 5 }], K: { morphHp: 10 }, kName: '\u8056\u93a7', kText: '\u8b8a\u8eab\u4e2d HP \u4e0a\u9650 +10%' },
    holystrike: { name: '\u8056\u64ca', sub: '\u7206\u64ca\u3001\u50b7\u5bb3', color: '#ffb35c', icon: 'burst', A: { critDmg: 4 }, B: { dmg: .6 }, N1: { critDmg: 6 }, N2: { crit: .6 }, N3: [{ dmg: 2 }, { dmg: 2 }, { dmg: 1 }], K: { strikeK: 1 }, kName: '\u8056\u64ca', kText: '\u7206\u64ca\u6642 20% \u6a5f\u7387\u8ffd\u52a0\u4e00\u6b21 100% \u50b7\u5bb3' },
    starguard: { name: '\u661f\u5b88', sub: '\u9632\u5b88', color: '#cfe3ff', icon: 'sanct', A: { finalDR: 20 }, B: { critDef: 1 }, N1: { trueDef: .4 }, N2: { heavyDef: 1 }, N3: [{ trueDef: 1 }, { trueDef: 1 }, { trueDef: 1 }], K: { guardK: 1 }, kName: '\u661f\u5b88', kText: 'HP \u4f4e\u65bc 30% \u6642\uff0c5 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%\uff0860 \u79d2\u4e00\u6b21\uff09' },
    divine: { name: '\u795e\u5a01', sub: '\u982d\u76ee\u3001\u6700\u7d42\u982d\u76ee', color: '#ff7a6b', icon: 'end', A: { boss: 1 }, B: { trueDmg: .4 }, N1: { finalBoss: 2 }, N2: { finalBossDef: 2 }, N3: [{ trueDmg: 1 }, { trueDmg: 1 }, { trueDmg: 1 }], K: { finalCrit: 50 }, kName: '\u795e\u5a01', kText: '\u5c0d\u6700\u7d42\u982d\u76ee\u7684\u7206\u64ca\u50b7\u5bb3 +50%' },
    avatar: { name: '\u5316\u8eab', sub: '\u8b8a\u8eab\u5361\u653b\u64ca\u6548\u679c', color: '#7fa7ff', icon: 'zodiac', A: { cMult: 2 }, B: { cCrit: 2 }, N1: { cCd: 4 }, N2: { cSt: 4 }, N3: [{ cAtk: 4 }, { cAtk: 3 }, { cAtk: 3 }], K: { morphBurst: 20 }, kName: '\u5316\u8eab', kText: '\u8b8a\u8eab\u5f8c 10 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 +20%\uff0860 \u79d2\u4e00\u6b21\uff09' },
    phantom: { name: '\u5e7b\u9ad4', sub: '\u8b8a\u8eab\u5361\u9632\u79a6\u6548\u679c', color: '#7fe0c4', icon: 'soul', A: { cRes: 4 }, B: { cFdr: 4 }, N1: { morphHp: 1 }, N2: { atkSpd: 1 }, N3: [{ cDef: 4 }, { cDef: 3 }, { cDef: 3 }], K: { phantomK: 1 }, kName: '\u5e7b\u9ad4', kText: '\u8b8a\u8eab\u7d50\u675f\uff08\u88ab\u6253\u65b7\uff09\u6642\u7121\u6575 3 \u79d2\uff0890 \u79d2\u4e00\u6b21\uff09' }
  };
  var ORDER = ['holyarmor', 'holystrike', 'starguard', 'divine', 'avatar', 'phantom'];
  var LABEL = {
    st: ['\u516d\u9805\u80fd\u529b', ''], res: ['\u4e94\u5c6c\u6027\u6297\u6027', ''], cardBase: ['\u8b8a\u8eab\u5361\u7d66\u7684\u516d\u9805\u80fd\u529b\u3001\u6297\u6027', '%'], morphHp: ['\u8b8a\u8eab\u4e2d HP \u4e0a\u9650', '%'],
    critDmg: ['\u7206\u64ca\u50b7\u5bb3', '%'], dmg: ['\u9020\u6210\u7684\u50b7\u5bb3\uff08\u50b7\u5bb3\u500d\u7387\uff09', '%'], crit: ['\u7206\u64ca\u7387', ' \u767e\u5206\u9ede'],
    finalDR: ['\u6700\u7d42\u6e1b\u50b7', ''], critDef: ['\u53d7\u5230\u7684\u7206\u64ca\u50b7\u5bb3', '%', true], trueDef: ['\u771f\u5be6\u6e1b\u50b7', '%'], heavyDef: ['\u53d7\u5230\u7684\u91cd\u64ca\u50b7\u5bb3', '%', true],
    boss: ['\u5c0d\u982d\u76ee\u50b7\u5bb3', '%'], trueDmg: ['\u771f\u5be6\u50b7\u5bb3', '%'], finalBoss: ['\u5c0d\u6700\u7d42\u982d\u76ee\u50b7\u5bb3', '%'], finalBossDef: ['\u53d7\u5230\u6700\u7d42\u982d\u76ee\u7684\u50b7\u5bb3', '%', true], finalCrit: ['\u5c0d\u6700\u7d42\u982d\u76ee\u7684\u7206\u64ca\u50b7\u5bb3', '%'],
    cMult: ['\u8b8a\u8eab\u5361\u7684\u50b7\u5bb3\u500d\u7387\u6548\u679c', '%'], cCrit: ['\u8b8a\u8eab\u5361\u7684\u7206\u64ca\u7387\u6548\u679c', '%'], cCd: ['\u8b8a\u8eab\u5361\u7684\u7206\u64ca\u50b7\u5bb3\u6548\u679c', '%'], cSt: ['\u8b8a\u8eab\u5361\u7684\u516d\u9805\u80fd\u529b\u6548\u679c', '%'], cAtk: ['\u8b8a\u8eab\u5361\u7684\u5168\u90e8\u653b\u64ca\u6548\u679c', '%'],
    cRes: ['\u8b8a\u8eab\u5361\u7684\u4e94\u5c6c\u6027\u6297\u6027\u6548\u679c', '%'], cFdr: ['\u8b8a\u8eab\u5361\u7684\u6700\u7d42\u6e1b\u50b7\u6548\u679c', '%'], atkSpd: ['\u8b8a\u8eab\u4e2d\u653b\u64ca\u901f\u5ea6', '%'], cDef: ['\u8b8a\u8eab\u5361\u7684\u5168\u90e8\u9632\u79a6\u6548\u679c', '%'],
    cAll: ['\u8b8a\u8eab\u5361\u7684\u5168\u90e8\u6548\u679c', '%'], dr: ['\u53d7\u5230\u7684\u50b7\u5bb3', '%', true], bossDef: ['\u53d7\u5230\u982d\u76ee\u7684\u50b7\u5bb3', '%', true]
  };
  var COMBO = {
    'holyarmor+holystrike+starguard': ['\u8056\u6230\u58eb', '\u9020\u6210\u7684\u50b7\u5bb3 +5%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22125%', { dmg: 5, dr: 5 }],
    'holyarmor+holystrike+divine': ['\u795e\u8056\u88c1\u6c7a', '\u5c0d\u982d\u76ee\u50b7\u5bb3 +8%', { boss: 8 }],
    'holyarmor+holystrike+avatar': ['\u5316\u8eab\u4e4b\u93a7', '\u8b8a\u8eab\u5361\u7684\u5168\u90e8\u6548\u679c +10%', { cAll: 10 }],
    'holyarmor+holystrike+phantom': ['\u5e7b\u7532', '\u7206\u64ca\u50b7\u5bb3 +20%', { critDmg: 20 }],
    'holyarmor+starguard+divine': ['\u4e0d\u843d\u4e4b\u57ce', '\u53d7\u5230\u982d\u76ee\u7684\u50b7\u5bb3 \u221210%', { bossDef: 10 }],
    'holyarmor+starguard+avatar': ['\u5b88\u8b77\u5316\u8eab', '\u8b8a\u8eab\u4e2d HP \u4e0a\u9650 +10%', { morphHp: 10 }],
    'holyarmor+starguard+phantom': ['\u5e7b\u5f71\u58c1\u58d8', '\u6700\u7d42\u6e1b\u50b7 +200', { finalDR: 200 }],
    'holyarmor+divine+avatar': ['\u795e\u4e4b\u8ec0', '\u516d\u9805\u80fd\u529b +30', { st: 30 }],
    'holyarmor+divine+phantom': ['\u795e\u5f71', '\u4e94\u5c6c\u6027\u6297\u6027 +150', { res: 150 }],
    'holyarmor+avatar+phantom': ['\u96d9\u751f\u4e4b\u5f62', '\u8b8a\u8eab\u5361\u7684\u5168\u90e8\u6548\u679c +15%', { cAll: 15 }],
    'holystrike+starguard+divine': ['\u5be9\u5224\u4e4b\u76fe', '\u771f\u5be6\u50b7\u5bb3 +2%\u3001\u771f\u5be6\u6e1b\u50b7 +2%', { trueDmg: 2, trueDef: 2 }],
    'holystrike+starguard+avatar': ['\u6230\u5f62', '\u9020\u6210\u7684\u50b7\u5bb3 +5%', { dmg: 5 }],
    'holystrike+starguard+phantom': ['\u93e1\u5203', '\u7206\u64ca\u7387 +3 \u767e\u5206\u9ede', { crit: 3 }],
    'holystrike+divine+avatar': ['\u795e\u7f70\u5316\u8eab', '\u5c0d\u6700\u7d42\u982d\u76ee\u50b7\u5bb3 +15%', { finalBoss: 15 }],
    'holystrike+divine+phantom': ['\u5e7b\u795e\u64ca', '\u5c0d\u6700\u7d42\u982d\u76ee\u7684\u7206\u64ca\u50b7\u5bb3 +30%', { finalCrit: 30 }],
    'holystrike+avatar+phantom': ['\u767e\u8b8a', '\u7206\u64ca\u50b7\u5bb3 +30%', { critDmg: 30 }],
    'starguard+divine+avatar': ['\u795e\u4f51', '\u53d7\u5230\u6700\u7d42\u982d\u76ee\u7684\u50b7\u5bb3 \u221210%', { finalBossDef: 10 }],
    'starguard+divine+phantom': ['\u661f\u754c', '\u771f\u5be6\u6e1b\u50b7 +3%', { trueDef: 3 }],
    'starguard+avatar+phantom': ['\u4e0d\u58de\u4e4b\u8eab', '\u53d7\u5230\u7684\u50b7\u5bb3 \u22128%', { dr: 8 }],
    'divine+avatar+phantom': ['\u795e\u5316', '\u9020\u6210\u7684\u50b7\u5bb3 +8%', { dmg: 8 }]
  };
  var comboKey = function (o) { return o.slice().sort(function (a, b) { return ORDER.indexOf(a) - ORDER.indexOf(b); }).join('+'); };

  
  var parse = function (id) { var m = /^(\w+)\.(A|B|N1|N2|N3|K)\.(\d)$/.exec(id || ''); if (!m || !DIRS[m[1]]) return null; var s = SEC.filter(function (x) { return x[0] === m[2]; })[0]; if (+m[3] < 1 || +m[3] > s[1]) return null; return { d: m[1], s: m[2], i: +m[3], cost: s[2] }; };
  var fresh = function () { return { o: [], n: [], j: -1 }; };
  var data = function (p) { p = p || P(); if (!p) return null; var t = p.afkTal4; if (!t || typeof t !== 'object' || !Array.isArray(t.o) || !Array.isArray(t.n)) t = p.afkTal4 = fresh(); if (t.j == null) t.j = -1; return t; };
  var complete = function (t, d, s) { var n = SEC.filter(function (x) { return x[0] === s; })[0][1]; for (var i = 1; i <= n; i++) if (t.n.indexOf(d + '.' + s + '.' + i) < 0) return false; return true; };
  var spent = function (t) { var s = 0; t.n.forEach(function (id) { var x = parse(id); s += x ? x.cost : 0; }); for (var k = 0; k <= t.j; k++) s += STAR_COST[k]; return s; };
  var earned = function (p) { return opened(p) ? Math.max(0, Math.min(MAXPTS, Math.floor((pLv(p) - OPEN_LV) / PER))) : 0; };
  var canAdd = function (t, id) {
    var x = parse(id); if (!x || t.n.indexOf(id) >= 0) return false;
    var pos = t.o.indexOf(x.d);
    if (pos < 0) { if (t.o.length >= 3 || (t.o.length && !complete(t, t.o[t.o.length - 1], 'K'))) return false; }
    else if (t.o.slice(0, pos).some(function (d) { return !complete(t, d, 'K'); })) return false;
    if (x.i > 1 && t.n.indexOf(x.d + '.' + x.s + '.' + (x.i - 1)) < 0) return false;
    var pre = { N1: ['A'], N2: ['B'], N3: ['A', 'B', 'N1', 'N2'], K: ['N3'] }[x.s] || [];
    return pre.every(function (s) { return complete(t, x.d, s); });
  };
  var allK = function (t) { return t.o.length === 3 && t.o.every(function (d) { return complete(t, d, 'K'); }); };
  var nodeEff = function (id) { var x = parse(id); if (!x) return {}; var def = DIRS[x.d][x.s]; if (Array.isArray(def)) return def[x.i - 1] || {}; return def; };
  var sig = '', cache = {};
  var effAll = function (p) {
    var t = data(p); if (!t || !t.n.length) return {};
    var s = t.n.join(',') + '|' + t.j + '|' + t.o.join(','); if (s === sig) return cache;
    var e = {}; t.n.forEach(function (id) { var v = nodeEff(id); for (var k in v) e[k] = (e[k] || 0) + v[k]; });
    if (t.j >= 0 && allK(t)) { var c = COMBO[comboKey(t.o)]; if (c) { var m = STAR_MULT[t.j] * (typeof window.__afkFusionMult === 'function' ? (Number(window.__afkFusionMult()) || 1) : 1);     for (var k2 in c[2]) e[k2] = (e[k2] || 0) + c[2][k2] * m; } }
    sig = s; cache = e; return e;
  };
  
  var eff = function (p) { p = p || P(); if (!p || p !== P() || !opened(p) || !morphed(p)) return {}; return effAll(p); };
  var E = function (k, p) { return N(eff(p)[k]); };

  
  var save = function () { try { if (typeof saveGame === 'function') saveGame(); } catch (e) {} try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {} };
  var addNode = function (id) {
    var p = P(), t = data(p); if (!p || !t) throw Error('\u6c92\u6709\u89d2\u8272'); if (!opened(p)) throw Error('\u5dd4\u5cf0 1000 \u7b49\u958b\u653e');
    var x = parse(id); if (!x || !canAdd(t, id)) throw Error('\u9084\u6c92\u6eff\u8db3\u524d\u7f6e\u7bc0\u9ede'); if (spent(t) + x.cost > earned(p)) throw Error('\u795e\u8056\u8863\u9ede\u6578\u4e0d\u5920');
    if (t.o.indexOf(x.d) < 0) t.o.push(x.d); t.n.push(id); sig = ''; save();
  };
  var starUp = function () { var p = P(), t = data(p); if (!allK(t)) throw Error('\u4e09\u7cfb\u7684\u6838\u5fc3\u90fd\u9ede\u4e86\u624d\u80fd\u9ede\u878d\u6703'); if (t.j >= 3) throw Error('\u878d\u6703\u5df2\u7d93 \u26053'); var c = STAR_COST[t.j + 1]; if (spent(t) + c > earned(p)) throw Error('\u795e\u8056\u8863\u9ede\u6578\u4e0d\u5920\uff08\u9700\u8981 ' + c + ' \u9ede\uff09'); t.j++; sig = ''; save(); };
  var wash = function () { var p = P(), t = data(p); if (!t.n.length && t.j < 0) throw Error('\u795e\u8056\u8863\u9084\u6c92\u6709\u914d\u9ede'); var g = G(); if (!g) throw Error('\u76ee\u524d\u4e0d\u80fd\u6d17\u9ede'); return g.transaction('\u795e\u8056\u8863\u6d17\u9ede', function () { g.spendBlood(g.WASH || 50000); p.afkTal4 = fresh(); sig = ''; }); };

  
  var fmtEff = function (e) { return Object.keys(e).map(function (k) { var L = LABEL[k]; if (!L) return ''; return L[0] + ' ' + (L[2] ? '\u2212' : '+') + (Math.round(e[k] * 100) / 100) + L[1]; }).filter(Boolean).join('\u3001'); };
  var nodeText = function (id) { var x = parse(id); if (!x) return ''; if (x.s === 'K') return DIRS[x.d].kName + '\uff1a' + DIRS[x.d].kText; return fmtEff(nodeEff(id)); };
  var view = { dir: 'holyarmor' };
  var T4IMG = { holyarmor: 'armor', holystrike: 'strike', starguard: 'guard', divine: 'might', avatar: 'avatar', phantom: 'phantom' };
  var ICON = function (d) { return 'assets/ui/growth-v5/tal4/tal4_icon_' + T4IMG[d] + '.webp'; };
  var BGI = function (d) { return 'assets/ui/growth-v5/tal4/tal4_bg_' + T4IMG[d] + '.webp'; };
  var xState = function (t, pts, used, op, id) { var x = parse(id); if (!x) return 'locked'; if (t.n.indexOf(id) >= 0) return 'lit'; return op && canAdd(t, id) && used + x.cost <= pts ? 'available' : 'locked'; };
  var xReason = function (st) { return st === 'lit' ? '\u5df2\u9ede\u4eae' : st === 'available' ? '\u53ef\u9ede\u4eae · \u9ede\u64ca\u5713\u9ede\u914d\u7f6e' : '\u9700\u5148\u5b8c\u6210\u524d\u7f6e\u7bc0\u9ede\uff0c\u6216\u9ede\u6578\u4e0d\u5920\uff1b\u6bcf\u7cfb\u5b8c\u6210\u6838\u5fc3\u5f8c\u624d\u80fd\u9078\u4e0b\u4e00\u7cfb\uff08\u6700\u591a\u4e09\u7cfb\uff09\u3002'; };
  var xInspect = function (id) {
    var p = P(), t = data(p); if (!p || !t) return ''; var x = parse(id); if (!x) return ''; var D = DIRS[x.d], st = xState(t, earned(p), spent(t), opened(p), id);
    return '<span class="growth-eyebrow">' + D.name + ' · ' + (x.s === 'K' ? '\u6838\u5fc3' : x.s + ' · ' + x.i) + '</span><div class="growth-insignia" style="--branch:' + D.color + '"><span class="growth-emblem" style="background-image:url(' + ICON(x.d) + ')"></span></div><h3>' + D.name + ' · ' + (x.s === 'K' ? '\u6838\u5fc3 K' : x.s + ' \u7bc0\u9ede ' + x.i) + '</h3><p class="growth-effect">' + esc(nodeText(id)) + '</p><div class="growth-detail-cost"><span>\u9ede\u4eae\u6d88\u8017</span><b>' + x.cost + ' \u9ede</b></div><p class="growth-state ' + st + '">' + xReason(st) + '</p><div class="growth-inspect-rule">A\uff0fB \u6bcf\u9846 2 \u9ede\u3001N1\uff0fN2 \u6bcf\u9846 5 \u9ede<br>N3 \u6bcf\u9846 6 \u9ede\u3001\u6838\u5fc3 15 \u9ede<br>A \u2192 N1 · B \u2192 N2<br>\u56db\u7d44\u5168\u6eff \u2192 N3 \u2192 \u6838\u5fc3<br>\u6bcf\u7cfb 103 \u9ede · \u4e09\u7cfb\u6838\u5fc3\u5f8c\u9ede\u878d\u6703<br>\u6548\u679c\u5728\u8b8a\u8eab\u4e2d\u6709\u6548\uff08\u4efb\u4f55\u8b8a\u8eab\u5361\uff09</div>';
  };
  var xTree = function (t, pts, used, op) {
    var V = W.LineageGrowthViews; if (!V || !V.constellation) return '';
    return V.constellation({ cmd: 'ext:t4|', dirs: ORDER.map(function (d) { return { k: d, name: DIRS[d].name, sub: DIRS[d].sub, color: DIRS[d].color, icon: ICON(d), bg: BGI(d) }; }), dir: view.dir, order: t.o,
      costs: { A: SEC[0][2], B: SEC[1][2], N1: SEC[2][2], N2: SEC[3][2], N3: SEC[4][2], K: SEC[5][2] }, state: function (id) { return xState(t, pts, used, op, id); }, desc: nodeText, inspect: xInspect, selected: view.sel,
      coreLabel: function (d) { return DIRS[d].kName + ' · \u6838\u5fc3 ' + SEC[5][2] + ' \u9ede'; } });
  };
  var render = function () {
    var p = P(), t = data(p); if (!p || !t) return '';
    var op = opened(p), pts = earned(p), used = spent(t);
    var h = '<div class="growth-heading"><div><span class="growth-eyebrow">HOLY CLOTH</span><h3>\u795e\u8056\u8863</h3></div><div class="growth-balance"><b>' + Math.max(0, pts - used) + '</b><span>\u53ef\u7528\u795e\u8056\u8863\u9ede<small>\u5df2\u914d\u7f6e ' + used + ' / ' + pts + '\uff08\u6700\u591a ' + MAXPTS + '\uff09</small></span></div></div>';
    h += '<p class="t2-note">' + (op ? '\u5dd4\u5cf0 1000 \u7b49\u4ee5\u5f8c\u6bcf 3 \u7b49\u5f97\u5230 1 \u9ede\uff0c2002 \u7b49\u62ff\u6eff 334 \u9ede\u3002\u6548\u679c\u5728\u8b8a\u8eab\u4e2d\u6709\u6548\uff08\u4efb\u4f55\u8b8a\u8eab\u5361\u90fd\u7b97\uff09\u3002' + (morphed(p) ? '' : '<b>\uff08\u73fe\u5728\u6c92\u6709\u8b8a\u8eab\uff0c\u6548\u679c\u4e0d\u751f\u6548\uff09</b>') : '\u5dd4\u5cf0 1000 \u7b49\u958b\u653e\u3002') + '</p>';
    h += xTree(t, pts, used, op);
    var ck = t.o.length === 3 ? COMBO[comboKey(t.o)] : null;
    h += '<div class="t2-fuse"><span class="growth-eyebrow">FUSION</span><b>\u878d\u6703' + (ck ? '\u30fb' + esc(ck[0]) : '') + (t.j >= 0 ? ' ' + (t.j ? '\u2605'.repeat(t.j) : '\u2606') : '') + '</b>';
    if (!ck) h += '<small>\u9078\u6eff\u4e09\u7cfb\u5f8c\u624d\u77e5\u9053\u662f\u54ea\u4e00\u7a2e\u878d\u6703\uff08\u516d\u7cfb\u9078\u4e09\u5171 20 \u7a2e\uff09\u3002</small>';
    else { h += '<small>' + esc(ck[1]) + '</small><small>\u500d\u7387\uff1a\u2606 ×1\u3001\u26051 ×1.2\u3001\u26052 ×1.5\u3001\u26053 ×2\uff1b\u76ee\u524d ' + (t.j >= 0 ? '×' + STAR_MULT[t.j] : '\u672a\u9ede') + '</small>'; var nx = t.j + 1, c2 = allK(t) && nx <= 3 && used + STAR_COST[nx] <= pts; if (nx <= 3) h += '<button type="button" class="growth-primary" data-growth="ext:t4|star|1" ' + (c2 ? '' : 'disabled') + '>' + (nx === 0 ? '\u9ede\u4eae\u878d\u6703\uff083 \u9ede\uff09' : '\u5347\u5230 \u2605' + nx + '\uff08' + STAR_COST[nx] + ' \u9ede\uff09') + '</button>'; }
    h += '</div><div class="growth-bottom"><p class="growth-note">\u795e\u8056\u8863\u7684\u9ede\u6578\u4f86\u81ea\u5dd4\u5cf0 1000 \u7b49\u4ee5\u5f8c\u7684\u7b49\u7d1a\uff0c\u8ddf\u6975\u610f\u3001\u5323\u4e4b\u5206\u958b\u914d\u9ede\u3001\u5206\u958b\u6d17\u9ede\u3002</p><div class="growth-actions"><button type="button" class="growth-primary" data-growth="ext:t4|wash|1">\u6d17\u9ede\uff0850,000 \u8840\u9f8d\u947d\uff09</button></div></div>';
    return h;
  };
  var click = function (cmd, arg) { if (cmd === 'dir') { view.dir = arg; view.sel = arg + '.A.1'; return; } if (cmd === 'node') { view.sel = arg; var p0 = P(), t0 = data(p0); if (xState(t0, earned(p0), spent(t0), opened(p0), arg) === 'available') addNode(arg); return; } if (cmd === 'star') { starUp(); return; } if (cmd === 'wash') { if (!confirm('\u82b1 50,000 \u8840\u9f8d\u947d\u6d17\u6389\u795e\u8056\u8863\u76ee\u524d\u7684\u5168\u90e8\u9ede\u6578\uff1f\n\u9ede\u6578\u6703\u5168\u90e8\u9000\u9084\uff0c\u8b93\u4f60\u91cd\u65b0\u914d\u4e00\u6b21\u3002')) return; return wash(); } };
  (W.LineageGrowthExtraTabs = W.LineageGrowthExtraTabs || {}).t4 = { name: '\u795e\u8056\u8863', order: 3, visible: function () { return opened(P()); }, view: render, click: click, inspect: xInspect };

  
  
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = P(); if (!p || !p.d) return r; var e = eff(p); if (!Object.keys(e).length) return r;
        var R = rule(p) || {}, all = N(e.cAll);
        var st = N(e.st) + N(R.stat) * (N(e.cardBase) + N(e.cSt) + all) / 100;
        var res = N(e.res) + N(R.resist) * (N(e.cardBase) + N(e.cRes) + N(e.cDef) + all) / 100;
        var cr = N(e.crit) + N(R.crit) * (N(e.cCrit) + N(e.cAtk) + all) / 100;
        var cd = N(e.critDmg) + N(R.critDamage) * (N(e.cCd) + N(e.cAtk) + all) / 100;
        if (st) ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (k) { if (typeof p.d[k] === 'number') p.d[k] += Math.round(st); });
        if (res) ['resNone', 'resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (k) { p.d[k] = (p.d[k] || 0) + Math.round(res); });
        if (cr) ['meleeCrit', 'rangedCrit', 'magicCrit'].forEach(function (k) { p.d[k] = N(p.d[k]) + cr; });
        if (cd) ['meleeCritDmg', 'rangedCritDmg', 'magicCritDmg'].forEach(function (k) { p.d[k] = N(p.d[k]) + cd; });
        if (e.morphHp) p.mhp = Math.floor(N(p.mhp) * (1 + e.morphHp / 100));
        if (e.atkSpd) p.d.atkSpdPct = N(p.d.atkSpdPct) + e.atkSpd;
      } catch (er) {}
      return r;
    };
  }
  
  var hookFinalDR = function () {
    var c = C(); if (!c || typeof c.finalDR !== 'function' || c.__afkT4) return; var o = c.finalDR;
    c.finalDR = function (actor) { var v = N(o.apply(this, arguments)); try { if (actor === P()) { var e = eff(actor); if (Object.keys(e).length) { var R = rule(actor) || {}; v += N(e.finalDR) + N(R.finalDR) * (N(e.cFdr) + N(e.cDef) + N(e.cAll)) / 100; } } } catch (er) {} return v; };
    c.__afkT4 = true;
  };
  hookFinalDR(); W.addEventListener('load', hookFinalDR);
  
  var hookPct = function () {
    var g = G(); if (!g || g.__afkT4Pct) return; var o = g.pct;
    g.pct = function (p, k) { var v = o.apply(this, arguments); try { if ((k === 'trueDamage' || k === 'trueDefense') && p && p === P()) { var add = k === 'trueDamage' ? E('trueDmg', p) : E('trueDef', p); if (add) v = Math.min(30, N(v) + add); } } catch (e) {} return v; };
    g.__afkT4Pct = true;
  };
  hookPct(); W.addEventListener('load', hookPct);

  var st = function (p) { return p._afkT4s || (p._afkT4s = { guardAt: 0, guardUntil: 0, burstAt: 0, burstUntil: 0, phantomAt: 0, invulnUntil: 0, was: false }); };
  var finalMob = function (m) { return !!(m && (m._afkFinal || m._afkApostle)); };
  
  var hookDamage = function () {
    var c = C(); if (!c || typeof c.damage !== 'function' || c.__afkT4Dmg) return;
    var o = c.damage;
    c.damage = function (actor, target, amount, opt) {
      var r = o.apply(this, arguments);
      try {
        var p = P(); if (!(r > 0) || !p || actor !== p || !target) return r; var e = eff(p); if (!Object.keys(e).length) return r;
        var add = N(e.dmg); if (target.boss) add += N(e.boss); if (finalMob(target)) add += N(e.finalBoss);
        if (now() < st(p).burstUntil) add += N(e.morphBurst);
        if (add) r = Math.max(1, Math.floor(r * (1 + add / 100)));
        
        var cm = N(e.cMult) + N(e.cAtk) + N(e.cAll), R = cm && rule(p);
        if (R && N(R.mult) > 1 && amount > 0 && r >= amount * N(R.mult) * .95) r = Math.floor(r * (1 + cm / 100));
      } catch (er) {}
      return r;
    };
    c.__afkT4Dmg = true;
  };
  hookDamage(); W.addEventListener('load', hookDamage);
  
  var hookEvent = function () {
    var g = G(); if (!g || g.__afkT4Ev) return; var o = g.event;
    g.event = function (name, c2) {
      var r = o.apply(this, arguments);
      try {
        var p = P(); if (!p || !c2 || c2.actor !== p) return r; var e = eff(p); if (!Object.keys(e).length) return r; var t = c2.target;
        if (name === 'beforeHit' && t && c2.critical && finalMob(t) && e.finalCrit) c2.damage *= 1 + e.finalCrit / 100;
        if (name === 'afterHit' && t && c2.critical && e.strikeK && Math.random() < .2 && g.secondaryHit && t.curHp > 0 && !t._dead) g.secondaryHit(p, t, N(c2.actualDamage || c2.damage), 'phys');
      } catch (er) {}
      return r;
    };
    g.__afkT4Ev = true;
  };
  hookEvent(); W.addEventListener('load', hookEvent);
  
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) {
    var p = P(); if (!p || ent !== p) return 1; var e = eff(p); if (!Object.keys(e).length) return 1;
    var cut = N(e.dr); if (mob && mob.boss) cut += N(e.bossDef); if (finalMob(mob)) cut += N(e.finalBossDef);
    return Math.max(0, 1 - cut / 100);
  });
  var oCritT4 = W.__afkEnemyCritDef; W.__afkEnemyCritDef = function (ent) { var v = typeof oCritT4 === 'function' ? N(oCritT4(ent)) : 0; try { if (ent === P()) v += E('critDef', ent); } catch (e) {} return v; };
  var oHvT4 = W.__afkEnemyHeavyDef; W.__afkEnemyHeavyDef = function (ent) { var v = typeof oHvT4 === 'function' ? N(oHvT4(ent)) : 0; try { if (ent === P()) v += E('heavyDef', ent); } catch (e) {} return v; };
  var hookTaken = function () {
    var o = W.__afkTaken; if (typeof o !== 'function' || W.__afkT4Taken) return; W.__afkT4Taken = true;
    W.__afkTaken = function (ent) {
      var v = o.apply(this, arguments);
      try {
        var p = P(); if (!(v > 0) || ent !== p) return v; var S = st(p);
        if (now() < S.invulnUntil) return 0;
        var e = eff(p); if (!Object.keys(e).length) return v;
        if (e.guardK) {
          if (now() < S.guardUntil) v = Math.floor(v * .5);
          else if ((N(p.hp) - v) / Math.max(1, N(p.mhp)) < .3 && now() >= S.guardAt) { S.guardAt = now() + 60000; S.guardUntil = now() + 5000; v = Math.floor(v * .5); try { logCombat('<span class="font-bold" style="color:#cfe3ff">\u3010\u661f\u5b88\u3011</span>5 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%\u3002', 'heal'); } catch (er) {} }
        }
      } catch (er) {}
      return v;
    };
  };
  hookTaken(); W.addEventListener('load', hookTaken);
  
  setInterval(function () {
    try {
      var p = P(); if (!p || p.dead || !opened(p)) return; var S = st(p), m = morphed(p), e = effAll(p);
      if (m && !S.was && e.morphBurst && now() >= S.burstAt) { S.burstAt = now() + 60000; S.burstUntil = now() + 10000; }
      if (!m && S.was && e.phantomK && now() >= S.phantomAt) { S.phantomAt = now() + 90000; S.invulnUntil = now() + 3000; try { logCombat('<span class="font-bold" style="color:#7fe0c4">\u3010\u5e7b\u9ad4\u3011</span>\u8b8a\u8eab\u89e3\u9664\uff0c3 \u79d2\u5167\u7121\u6575\u3002', 'heal'); } catch (er) {} }
      if (m !== S.was) { S.was = m; try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (er) {} }
    } catch (er) {}
  }, 500);

  W.LineageTalent4 = { DIRS: DIRS, COMBO: COMBO, data: data, eff: eff, effAll: effAll, spent: spent, earned: earned, opened: opened, morphed: morphed, canAdd: canAdd, addNode: addNode, starUp: starUp, wash: wash, comboKey: comboKey, nodeText: nodeText, MAXPTS: MAXPTS };
})();

}catch(e){try{console.error("[pack] afk-talent4.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'bloodline', name: '\u5dd4\u5cf0\u300c\u547d\u8108\u300d\u8207\u300c\u7e7c\u627f\u7e41\u661f\u300d', group: '\u904a\u6232\u73a9\u6cd5', desc: '\u5dd4\u5cf0\u9ede\u6578\u958b\u555f\u8077\u696d\u8840\u8108\uff1b\u7e7c\u627f\u7e41\u661f\u56db\u968e' });
  if (T && !T.enabled('bloodline')) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  var G = function () { return W.LineageGrowth; };
  var C = function () { return W.AFK_CARD_COMBAT; };
  var R = function () { return W.AFK_RELIC_RUNTIME; };
  var tk = function () { return (typeof state !== 'undefined' && state) ? N(state.ticks) : 0; };
  var log = function (h) { try { if (window.__afkClassLogOn && !window.__afkClassLogOn()) return; if (typeof logCombat === 'function' && !(typeof state !== 'undefined' && state.ff)) logCombat(h, 'player-special'); } catch (e) {} };
  var tag = function (t, c) { return '<span class="font-bold" style="color:' + c + '">\u3010' + t + '\u3011</span>'; };

  
  var pts = function (k) { try { var p = P(), g = p && G() && G().read(p); return g && g.paragon ? N(g.paragon.points[k]) : 0; } catch (e) { return 0; } };
  var opened = function () { return pts('bloodline') >= 65; };
  var starLv = function () { return opened() ? pts('starInherit') - 1 : -1; };   
  var party = function () { var p = P(); return p ? [p].concat(GiranPartyView.combatAllies(p).filter(Boolean)) : []; };
  var inParty = function (e) { var p = P(); return !!(e && p && (e === p || (p.allies || []).indexOf(e) >= 0)); };
  var has = function (e, cls) { return !!(e && e.cls === cls && opened() && inParty(e)); };

  var INFO = {
    mage: ['\u8853\u6cd5\u8840\u8108', '\u6cd5\u8853\u50b7\u5bb3\u7684 5% \u6539\u6210\u771f\u5be6\u50b7\u5bb3\uff08\u4e0d\u5403\u9b54\u9632\uff09\uff1b\u53ec\u559a\u7269\u81ea\u5df1\u9020\u6210\u7684\u50b7\u5bb3 50% \u6539\u6210\u771f\u5be6\u50b7\u5bb3\u3002'],
    knight: ['\u610f\u7684\u6975\u81f4', '\u53d7\u5230\u7684\u50b7\u5bb3 30% \u53cd\u5f48\u7d66\u653b\u64ca\u8005\uff08\u7167\u5c0d\u65b9\u7684\u6e1b\u50b7\u7b97\uff09\uff1b\u529b\u91cf 50 \u9ede\u8d77\u5c31\u7167 200 \u9ede\u7684\u66f2\u7dda\u7b97\uff1b\u8ca0\u91cd\u4e0a\u9650 +5,000\u3002'],
    royal: ['\u8840\u8108\u6cb8\u9a30\u30fb\u9bae\u8840\u7687\u5e1d', '\u6bcf 5 \u79d2\u5438\u6536\u5168\u968a\uff08\u4f60\u3001\u50ad\u5175\u3001\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u5b88\u885b\uff09\u6700\u5927 HP 15%\uff0c\u5438\u591a\u5c11\u5c31\u5c0d\u5168\u90e8\u6575\u4eba\u5404\u9020\u6210\u4e00\u6b21\u7269\u7406\u3001\u4e00\u6b21\u9b54\u6cd5\u50b7\u5bb3\uff1bHP \u4e0d\u5920\u6703\u5012\u4e0b\u3002'],
    illusion: ['\u6291\u5236\u4fe1\u4ef0', '\u5c0d\u5973\u795e\u50b7\u5bb3 +15%\u3002\u6280\u85dd\u300c\u7e54\u547d\u8853\u58eb\u300d\uff1a\u53d7\u5230\u50b7\u5bb3\u7684 50% \u8f49\u6210\u6cbb\u7642\u5168\u968a\uff08\u542b\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u5b88\u885b\uff09\u3002\u6280\u85dd\u300c\u5e7b\u5203\u8853\u58eb\u300d\uff1a\u5e7b\u89ba\u7cfb\u6cd5\u8853\u7b97\u53ec\u559a\u7269\uff0c\u50b7\u5bb3 +15%\uff0c\u4e26\u5403\u5bf5\u7269\u30fb\u53ec\u559a\u7269\u7684\u52a0\u6210\u3002'],
    dragon: ['\u5149\u9f8d\u795d\u798f', '\u5f31\u9ede\u66dd\u5149\u6703\u64f4\u6563\u5230\u5168\u90e8\u6575\u4eba\uff1b\u5f31\u9ede\u66dd\u5149\u5c0d\u5168\u90e8\u9f8d\u9a0e\u58eb\u6280\u80fd\u6709\u6548\uff08\u6bcf\u5c64 +10%\uff0c\u6700\u591a 5 \u5c64\uff09\u3002'],
    warrior: ['\u795e\u8056\u5149\u69ae', '\u5c0d\u56db\u9f8d\u50b7\u5bb3 +100%\uff1b\u4e0d\u53d7\u6b21\u5143\u88c2\u7e2b\u56db\u9f8d\u526f\u672c\u7684\u623f\u9593\u50b7\u5bb3\uff1b\u6253\u6cd5\u5229\u6602\uff08\u6c34\u9f8d\uff09\u6642\u6bcf\u4e00\u4e0b 5% \u76f4\u63a5\u6253\u6389\u76ee\u524d\u9019\u4e00\u968e\u6bb5\u3002'],
    berserker: ['\u6230\u8853\u7cbe\u901a', '\u76f4\u63a5\u64c1\u6709\u6230\u58eb\u6280\u85dd\u300c\u8840\u6012\u72c2\u65a7\u300d\u7684\u6548\u679c\uff08\u8ddf\u81ea\u5df1\u7684\u6280\u85dd\u4e26\u5b58\uff09\uff1aAC +300\u3001\u6bcf 10 \u79d2\u5931\u53bb\u6700\u5927 HP 30%\u3001\u9b54\u9632 \u2212500\u3001\u56db\u5c6c\u6027\u6297\u6027 \u2212500\uff1b\u4e00\u822c\u653b\u64ca\u5438\u8840 10%\u3001\u6ffa\u5c04 10% \u5230\u5176\u4ed6\u6575\u4eba\uff1b\u53d7\u5230\u6cd5\u5229\u6602\uff08\u6c34\u9f8d\uff09\u7684\u50b7\u5bb3 +200%\uff1b\u9762\u5c0d\u5df4\u62c9\u5361\u65af\uff08\u706b\u9f8d\uff09\u6642 HP \u6bcf\u79d2 \u221210%\u3001\u9020\u6210\u7684\u50b7\u5bb3 +100%\u3002'],
    elf: ['\u68f2\u606f\u8005', '\u62ff\u5f13\u6642\u9020\u6210\u7684\u50b7\u5bb3 +5%\u3001\u9060\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3 +50%\u3002\u5c6c\u6027\u7cbe\u9748\u5f37\u5316\uff1a\u6bcf 3 \u79d2\u65bd\u653e\u81ea\u5df1\u5c6c\u6027\u6700\u5f37\u7684\u55ae\u9ad4\u9b54\u6cd5\uff08\u706b\uff1a\u70c8\u708e\u8853\u3001\u6c34\uff1a\u5bd2\u51b0\u5c16\u523a\u3001\u98a8\uff1a\u81f4\u547d\u843d\u96f7\u3001\u5730\uff1a\u5730\u88c2\u8853\uff0c\u50b7\u5bb3\u7167\u5996\u7cbe\u81ea\u5df1\u7684\u667a\u529b\u3001\u7cbe\u795e\u7b97\uff09\uff0c\u6253\u4e2d\u7684\u76ee\u6a19\u9677\u5165\u300c\u5c6c\u6027\u5f31\u9ede\u300d5 \u79d2\uff08\u53d7\u5230\u8a72\u5c6c\u6027\u50b7\u5bb3 +20%\uff09\uff1b\u7cbe\u9748\u6bcf\u4e00\u4e0b\u591a\u5996\u7cbe\u9762\u677f\u50b7\u5bb3\u7684 15%\u3002'],
    dark: ['\u7834\u58de\u795e', '\u5c0d\u4eba\u5f62\u602a\u7269\u7206\u64ca\u50b7\u5bb3 +100%\uff1b\u76ee\u6a19\u8eab\u4e0a\u6709\u5c6c\u6027\u5f31\u9ede\u6642\uff0c\u90a3\u4e00\u4e0b\u50b7\u5bb3 +50%\uff1b\u7206\u64ca\u6642 5% \u6a5f\u7387\u8ffd\u64ca\u518d\u6253\u4e00\u4e0b\uff0c\u8ffd\u64ca\u4e5f\u6703\u7206\u64ca\u3001\u4e5f\u80fd\u518d\u8ffd\u64ca\uff0c\u6700\u591a\u9023\u6253 5 \u4e0b\uff08\u8ddf\u5176\u4ed6\u8ffd\u64ca\u6548\u679c\u5206\u958b\u7b97\uff0c\u53ef\u4ee5\u758a\uff09\u3002'],
    darkknight: ['\u5fa9\u4ec7\u7a2e\u5b50', '\u89ba\u9192\u9032\u5316\u5f8c\u6280\u80fd\u50b7\u5bb3 +100%\uff1b\u5438\u8840\u7684\u6cbb\u7642\u91cf +50%\u3002'],
    paladin: ['\u53e4\u9f8d\u5b88\u8b77\u8005', '\u5c0d\u9f8d\u7cfb\u602a\u7269\u50b7\u5bb3 +50%\u3001\u53d7\u5230\u9f8d\u7cfb\u50b7\u5bb3 \u221215%\uff1b\u6280\u80fd\u547d\u4e2d\u9f8d\u7cfb\u5f37\u5236\u6688\u7729 1 \u79d2\uff1b\u7576\u50ad\u5175\u6642\u5718\u968a\u7d93\u9a57 +15%\u3002'],
    thunder: ['\u8ffd\u64ca\u8005', '\u5c0d\u6797\u5fb7\u62dc\u723e\uff08\u98a8\u9f8d\uff09\u50b7\u5bb3 +100%\uff0c\u800c\u4e14\u5168\u90e8\u7b97\u5c6c\u6027\u5f31\u9ede\uff1b\u6797\u5fb7\u62dc\u723e\u5c0d\u96f7\u795e\u7684\u50b7\u5bb3 +50%\u3002'],
    runeblade: ['\u6c99\u6f20\u7684\u5b88\u8b77\u8005', '\u5728\u91ce\u5916\u5730\u5716\u9020\u6210\u7684\u50b7\u5bb3\u3001\u53d7\u5230\u7684\u6cbb\u7642 +15%\uff1b\u9023\u7e8c\u6253\u540c\u4e00\u96bb\u602a\uff0c\u6bcf\u4e00\u4e0b\u591a 100 \u771f\u5be6\u50b7\u5bb3\u4e26\u7d2f\u52a0\uff08\u6c92\u6709\u4e0a\u9650\uff0c\u63db\u76ee\u6a19\u6b78\u96f6\uff09\u3002']
  };
  var desc = function (p) {
    p = p || P(); var x = p && INFO[p.cls];
    return (x ? '<img src="assets/ui/bloodline/blood_' + p.cls + '.webp" alt="" style="float:left;width:44px;height:44px;margin:0 8px 4px 0">' : '') + '\u82b1 65 \u9ede\u958b\u555f\u4f60\u9019\u500b\u8077\u696d\u7684\u8840\u8108\uff1b\u50ad\u5175\u7167\u4ed6\u81ea\u5df1\u7684\u8077\u696d\u4e5f\u6709\u6548\u679c\u3002' + (x ? '\u4f60\u7684\u8840\u8108\u300c' + x[0] + '\u300d\uff1a' + x[1] : '\u4f60\u7684\u8077\u696d\u8840\u8108\u9084\u6c92\u6709\u958b\u653e\u3002');
  };

  
  var DRAGON4 = /\u5b89\u5854\u745e\u65af|\u6cd5\u5229\u6602|\u6797\u5fb7\u62dc\u723e|\u5df4\u62c9\u5361\u65af/;
  var isFour = function (m) { return !!(m && DRAGON4.test(m.n || '')); };
  var isWater = function (m) { return !!(m && /\u6cd5\u5229\u6602/.test(m.n || '')); };
  var isFire = function (m) { return !!(m && /\u5df4\u62c9\u5361\u65af/.test(m.n || '')); };
  var isWind = function (m) { return !!(m && /\u6797\u5fb7\u62dc\u723e/.test(m.n || '')); };
  var isDragon = function (m) { return !!(m && (isFour(m) || /^(\u9f8d|\u98db\u9f8d|\u9f8d\u9f9c)$/.test(m.race || ''))); };
  var isGoddess = function (m) { return !!(m && (m._afkFinal || /\u5e2d\u7433|\u5973\u795e/.test(m.n || ''))); };
  var mobs = function () { try { return (mapState.mobs || []).filter(function (m) { return m && !m._dead && m.curHp > 0 && !m._isAlly && !m._allyName && m.race !== '\u5efa\u7bc9'; }); } catch (e) { return []; } };
  var field = function () { try { var c = mapState.current || ''; if (/^(town_|afk_)/.test(c)) return false; return typeof mapCategoryOf === 'function' ? mapCategoryOf(c) === 'wild' : false; } catch (e) { return false; } };
  var killIfDead = function (t) { try { if (t && t.curHp <= 0 && !t._dead) { var i = mapState.mobs.indexOf(t); if (i >= 0 && typeof killMob === 'function') killMob(i); } } catch (e) {} };
  var trueHit = function (t, v) { v = Math.floor(v); if (!(v > 0) || !t || t._dead || !(t.curHp > 0)) return 0; t.curHp -= v; killIfDead(t); return v; };
  var mrm = function (t) { try { return typeof mrMult === 'function' ? Math.max(0.01, mrMult(N(t && t.mr))) : 1; } catch (e) { return 1; } };
  var artOf = function (e) { try { return W.__afkArts && W.__afkArts.art ? W.__afkArts.art(e) : null; } catch (er) { return null; } };
  var gp = function (k) { try { var p = P(); return p && G() ? N(G().pct(p, k)) : 0; } catch (e) { return 0; } };

  
  var rbTarget = new WeakMap();
  var hookDmg = function () {
    var c = C(); if (!c || typeof c.damage !== 'function' || c.__afkBlood) return;
    var o = c.damage;
    c.damage = function (actor, target, amount, opt) {
      var r = o.apply(this, arguments);
      try {
        if (!(r > 0) || !actor || !target || !inParty(actor) || !opened()) return r;
        var cls = actor.cls, kind = opt && opt.kind;
        if (cls === 'warrior' && isFour(target)) r *= 2;
        if (cls === 'paladin' && isDragon(target)) r *= 1.5;
        if (cls === 'thunder' && isWind(target)) { r *= 2; if (typeof ELEM_COUNTER_UP !== 'undefined') r *= N(ELEM_COUNTER_UP) || 1; }
        if (cls === 'berserker' && fireNear()) r *= 2;
        if (cls === 'illusion' && isGoddess(target)) r *= 1.15;
        if (cls === 'runeblade' && field()) r *= 1.15;
        if (cls === 'illusion' && kind === 'magic' && artOf(actor) === 'i_sorc') {   
          r *= 1.15 * (1 + gp('minDmg') / 100);
        }
        if (cls === 'mage' && kind === 'magic') { var part = r * .05; r = r - part + part / mrm(target); }   
        r = Math.max(1, Math.floor(r));
        if (cls === 'warrior' && isWater(target) && Math.random() < .05 && target.curHp > r) { log(tag('\u795e\u8056\u5149\u69ae', '#fde68a') + '\u65ac\u65b7\u4e86' + (target.n || '') + '\u9019\u4e00\u968e\u6bb5\u7684\u751f\u547d\uff01'); r = target.curHp + 1; }
        if (cls === 'runeblade') {   
          var s = rbTarget.get(actor); if (!s || s.t !== target) { s = { t: target, n: 0 }; rbTarget.set(actor, s); }
          s.n++; r += 100 * s.n;
        }
      } catch (e) {}
      return r;
    };
    c.__afkBlood = true;
  };
  hookDmg(); W.addEventListener('load', hookDmg);

  
  var hookComp = function () {
    var Rt = R(); if (!Rt || typeof Rt.companionDamage !== 'function' || Rt.companionDamage.__afkBlood) return;
    var o = Rt.companionDamage;
    var f = function (owner, ent, target, dmg, opt) {
      var v = o.apply(this, arguments);
      try { if (v > 0 && has(owner, 'mage') && opt && opt.kind === 'summon') { var half = v * .5; v = Math.floor(v - half + half / mrm(target)); } } catch (e) {}
      return v;
    };
    f.__afkBlood = true; Object.keys(o).forEach(function (k) { f[k] = o[k]; }); Rt.companionDamage = f;
  };
  hookComp(); W.addEventListener('load', hookComp);

  
  var skillType = function (src) { try { var s = W.LineageClassCore && W.LineageClassCore.skills && W.LineageClassCore.skills.get(src); return s ? s.type : ''; } catch (e) { return ''; } };
  var forceStun = function (t) { try { if (!t || t._dead) return; t.st = t.st || (typeof newMobStatus === 'function' ? newMobStatus() : {}); t.st.stun = Math.max(N(t.st.stun), 10); } catch (e) {} };
  var weakMult = function (t) { var n = Math.min(5, N(t && t.weakExpose)); return n > 0 ? 1 + .1 * n : 1; };
  var hookApi = function () {
    var Rt = R(), api = Rt && Rt.api; if (!api || typeof api.damage !== 'function' || api.damage.__afkBlood || api.__hkBlood) return;   
    var o = api.damage;
    var f = function (target, amount, opt) {
      try {
        var a = opt && opt.actor;
        if (a && amount > 0 && opt.origin === 'class' && inParty(a) && opened()) {
          var src = String(opt.source || ''), ty = skillType(src), notUlt = ty !== '\u5927\u7d55' && ty !== '\u9f8d\u9b54\u6cd5' && !/ult/i.test(src);
          if (a === P() && starLv() >= 2 && notUlt) amount *= 1.15;   
          if (a.cls === 'darkknight' && a.awkEvo && N(a.awkEvo.stage) >= 1) amount *= 2;   
          if (a.cls === 'dragon') amount *= weakMult(target);   
          if (a.cls === 'paladin' && isDragon(target)) forceStun(target);   
          arguments[1] = amount;
        }
      } catch (e) {}
      return o.apply(this, arguments);
    };
    f.__afkBlood = true; api.damage = f; api.__hkBlood = true;
  };
  hookApi(); W.addEventListener('load', hookApi);
  
  var hookSpell = function () {
    var Rt = R(); if (!Rt || typeof Rt.spellDamage !== 'function' || Rt.spellDamage.__afkBlood) return;
    var o = Rt.spellDamage;
    var f = function (actor, target, dmg) {
      var v = o.apply(this, arguments);
      try { if (v > 0 && has(actor, 'dragon')) v = Math.floor(v * weakMult(target)); if (has(actor, 'paladin') && isDragon(target)) forceStun(target); } catch (e) {}
      return v;
    };
    f.__afkBlood = true; Rt.spellDamage = f;
  };
  hookSpell(); W.addEventListener('load', hookSpell);
  
  if (typeof W.applyPlayerWeakExpose === 'function') {
    var oWE = W.applyPlayerWeakExpose;
    W.applyPlayerWeakExpose = function (t) {
      var r = oWE.apply(this, arguments);
      try { if (t && has(P(), 'dragon') && N(t.weakExpose) > 0) mobs().forEach(function (m) { if (m !== t) m.weakExpose = Math.max(N(m.weakExpose), N(t.weakExpose)); }); } catch (e) {}
      return r;
    };
  }
  
  var oCdr = W.__afkCdrMult;
  W.__afkCdrMult = function (p, s) {
    var m = typeof oCdr === 'function' ? oCdr.apply(this, arguments) : 1;
    try { if (p === P() && s && s.type !== '\u5927\u7d55' && s.type !== '\u9f8d\u9b54\u6cd5' && starLv() >= 2 && s.plan && N(s.plan.cd) > 0) m = Math.max(0.001, m - 1 / N(s.plan.cd)); } catch (e) {}
    return m;
  };

  
  var hookTaken = function () {
    var o = W.__afkTaken; if (typeof o !== 'function' || W.__afkBloodTaken) return; W.__afkBloodTaken = true;
    W.__afkTaken = function (ent, dmg, mob, kind) {
      var v = o.apply(this, arguments);
      try {
        if (!(v > 0) || !ent || !inParty(ent) || !opened() || !mob) return v;
        var cls = ent.cls;
        if (cls === 'paladin' && isDragon(mob)) v = Math.floor(v * .85);
        if (cls === 'berserker' && isWater(mob)) v = Math.floor(v * 3);
        if (cls === 'thunder' && isWind(mob)) v = Math.floor(v * 1.5);
        if (cls === 'knight' && mob.curHp > 0 && !mob._dead && G() && G().secondaryHit && kind !== 'dot' && kind !== 'true') G().secondaryHit(ent, mob, Math.floor(v * .3), 'phys');
        if (cls === 'illusion' && artOf(ent) === 'i_life') healAll(Math.floor(v * .5), ent);
      } catch (e) {}
      return v;
    };
  };
  hookTaken(); W.addEventListener('load', hookTaken);

  
  var minions = function () {
    var out = [];
    try { if (typeof petsOutList === 'function') petsOutList().forEach(function (x) { if (x && !x._downed && x.hp > 0) out.push(x); }); } catch (e) {}
    try { if (typeof summonV2List === 'function') summonV2List().forEach(function (x) { if (x && !x._downed && x.hp > 0) out.push(x); }); } catch (e) {}
    try { if (typeof guardAliveList === 'function') guardAliveList().forEach(function (x) { out.push(x); }); } catch (e) {}
    return out;
  };
  var maxOf = function (x) { return N(x.mhp || x.maxHp || x.hpMax || (W.AFK_RELIC_COMPANIONS && W.AFK_RELIC_COMPANIONS.maxHp && W.AFK_RELIC_COMPANIONS.maxHp(x))); };
  var healAll = function (n, src) {
    if (!(n > 0)) return; var p = P();
    party().forEach(function (e) { if (e === src) return; if (e === p) { if (!p.dead && p.hp > 0) p.hp = Math.min(N(p.mhp), N(p.hp) + n); } else if (!e._downed && e.curHp > 0) e.curHp = Math.min(N(e.mhp), N(e.curHp) + n); });
    minions().forEach(function (x) { var mx = maxOf(x); if (mx > 0) x.hp = Math.min(mx, N(x.hp) + n); });
  };

  
  var fireNear = function () { return mobs().some(isFire); };
  var lastSec = 0, royalAt = 0;
  setInterval(function () {
    try {
      var p = P(); if (!p || p.dead || !opened() || typeof state === 'undefined' || !state.running) return;
      var t = tk(); if (t - lastSec < 10) return; lastSec = t;
      var ms = mobs(); if (!ms.length || /^town_/.test(mapState.current || '')) return;
      
      if (ms.some(isFire)) party().forEach(function (e) {
        if (e.cls !== 'berserker') return; var cut = Math.floor(N(e.mhp) * .1);
        if (e === p) { p.hp -= cut; if (p.hp <= 0 && typeof killPlayer === 'function') { killPlayer(); } }
        else if (!e._downed) { e.curHp -= cut; if (e.curHp <= 0) { e.curHp = 0; e._downed = true; e._reviveCd = 150; } }
      });
      
      if (party().some(function (e) { return e.cls === 'royal' && (e === p ? !p.dead : !e._downed); }) && t - royalAt >= 50) {
        royalAt = t; var total = 0, deaths = [];
        party().forEach(function (e) {
          var fd = typeof W.__afkFlagDrain === 'function' ? W.__afkFlagDrain : function () { return 1; };   
          if (e === p) { if (p.dead) return; var a = Math.floor(N(p.mhp) * .15 * fd(p)); total += Math.min(a, N(p.hp)); p.hp -= a; if (p.hp <= 0) deaths.push(p); }
          else if (!e._downed) { var b = Math.floor(N(e.mhp) * .15 * fd(e)); total += Math.min(b, N(e.curHp)); e.curHp -= b; if (e.curHp <= 0) { e.curHp = 0; e._downed = true; e._reviveCd = 150; } }
        });
        minions().forEach(function (x) { var mx = maxOf(x); if (!(mx > 0)) return; var c = Math.floor(mx * .15); total += Math.min(c, N(x.hp)); x.hp -= c; if (x.hp <= 0) { x.hp = 0; try { if (typeof _petDown === 'function' && x.form && PET_BOOK && PET_BOOK[x.form]) _petDown(x); else if (typeof _guardDown === 'function' && typeof CASTLE_GUARD_BOOK !== 'undefined' && guardV2List().indexOf(x) >= 0) _guardDown(x); else { x._downed = true; x._diedAt = Date.now(); } } catch (er) { x._downed = true; } } });
        W.__afkRoyalLast = total;
        if (total > 0 && G() && G().secondaryHit) {
          log(tag('\u9bae\u8840\u7687\u5e1d', '#f87171') + '\u5438\u6536\u5168\u968a ' + total.toLocaleString() + ' \u9ede\u751f\u547d\uff0c\u5316\u70ba\u8840\u4e4b\u66b4\u96e8\u3002');
          var actor = p.dead ? null : p;
          if (actor) ms.forEach(function (m) { G().secondaryHit(actor, m, total, 'phys'); G().secondaryHit(actor, m, total, 'magic'); });
        }
        if (deaths.indexOf(p) >= 0 && typeof killPlayer === 'function') killPlayer();
      }
    } catch (e) {}
  }, 250);

  
  var strFlag = false;
  ['getStrMeleeDmg', 'getStrMeleeHit', 'getStrMeleeCrit'].forEach(function (fn) {
    var o = W[fn]; if (typeof o !== 'function') return;
    W[fn] = function (str) { if (strFlag && N(str) >= 50 && N(str) < 200) arguments[0] = 200; return o.apply(this, arguments); };
  });
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () { var p = P(); strFlag = has(p, 'knight'); try { var r = oRe.apply(this, arguments); try { raName(); } catch (e) {} return r; } finally { strFlag = false; } };
  }
  if (typeof W._allyLevelRecompute === 'function') {
    var oAl = W._allyLevelRecompute;
    W._allyLevelRecompute = function (ally) { strFlag = has(ally, 'knight'); try { return oAl.apply(this, arguments); } finally { strFlag = false; } };
  }
  var hookWeight = function () {
    var g = G(); if (!g || typeof g.weight !== 'function' || g.__afkBlood) return; var o = g.weight;
    g.weight = function (p, base) { var v = o.apply(this, arguments); try { if (has(p, 'knight')) v += 5000; } catch (e) {} return v; };
    g.__afkBlood = true;
  };
  hookWeight(); W.addEventListener('load', hookWeight);
  
  if (typeof W.partyExpBonusPct === 'function') {
    var oPx = W.partyExpBonusPct;
    W.partyExpBonusPct = function () { var v = oPx.apply(this, arguments); try { var p = P(); if (opened() && p && (p.allies || []).some(function (a) { return a && a.cls === 'paladin' && !a._downed; })) v += 15; } catch (e) {} return v; };
  }
  
  var hookHeal = function () {
    var Rt = R(); if (!Rt || typeof Rt.heal !== 'function' || Rt.heal.__afkBlood) return; var o = Rt.heal;
    var f = function (target, amount, opt) {
      try {
        var src = String((opt && opt.source) || '');
        if (amount > 0 && has(target, 'darkknight') && /leech|vamp|drain|steal|\u5438\u8840/i.test(src)) arguments[1] = amount * 1.5;
        if (amount > 0 && has(target, 'runeblade') && field()) arguments[1] = N(arguments[1]) * 1.15;
      } catch (e) {}
      return o.apply(this, arguments);
    };
    f.__afkBlood = true; Rt.heal = f; if (Rt.api && Rt.api.heal === o) Rt.api.heal = f;
  };
  hookHeal(); W.addEventListener('load', hookHeal);
  
  W.__afkBloodRoomImmune = function (x) { return has(x, 'warrior'); };
  
  W.__afkBloodFaf = function (x) { return has(x, 'berserker'); };

  
  W.__afkMioAuraMult = function () { return starLv() >= 0 ? 1.2 : 1; };
  
  var ra = function (p) {
    try { var S = W.__afkScarab; if (!S || starLv() < 1 || !S.equipped(p)) return false; var s = S.store(p); return s.lv >= 100 && s.form >= 3 && !!(s.kh || (p.afkDimRift && p.afkDimRift.khepriEver));   } catch (e) { return false; }
  };
  W.__afkRaOn = function (p) { return ra(p || P()); };
  var raName = function () { var p = P(), S = W.__afkScarab; if (!p || !S || !ra(p)) return; var d = DB.items[S.ID]; if (d && /^\u592a\u967d\u795e\u51f1\u5e03\u5229/.test(d.n || '')) { d.n = d.n.replace('\u592a\u967d\u795e\u51f1\u5e03\u5229', '\u592a\u967d\u795e\u62c9'); d.img = 'assets/icons/items/afk_scarab_ra.png'; d.d = (d.d || '') + '\uff08\u7e7c\u627f\u7e41\u661f\uff1a\u4e00\u822c\u653b\u64ca\u547d\u4e2d\u6642 5% \u65bd\u653e\u708e\u7206\u8853\u3001\u706b\u7403\u8853\u3001\u6d41\u661f\u96e8\u6216\u706b\u98a8\u66b4\uff0c\u50b7\u5bb3\uff1d\uff08\u667a\u529b\uff0b\u7cbe\u795e\uff09×1.5\uff0b100\uff09'; } };
  var RA_SP = [['\u708e\u7206\u8853', false], ['\u706b\u7403\u8853', false], ['\u6d41\u661f\u96e8', true], ['\u706b\u98a8\u66b4', true]];
  
  var RA_EL = { fire: RA_SP, water: [['\u51b0\u9310', false], ['\u51b0\u96ea\u66b4', true]], wind: [['\u98a8\u5203', false], ['\u9f8d\u6372\u98a8', true]], earth: [['\u5730\u88c2\u8853', false], ['\u9707\u88c2\u8853', true]] };
  var RA_EZ = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730' };
  var hookEv = function () {
    var g = G(); if (!g || g.__afkBloodEv) return; var o = g.event;
    g.event = function (name, c) {
      var r = o.apply(this, arguments);
      try {
        var p = P();
        if (name === 'afterHit' && c && c.actor === p && c.target && !c.generated && ['normal', 'auto'].indexOf(c.origin || 'normal') >= 0 && ra(p) && !(W.__afkTpBad && W.__afkTpBad(p, 'scarab'))) {
          var S = W.__afkScarab, sun = (S && S.sunOf) ? S.sunOf(S.effLv ? S.effLv(p) : S.store(p).lv) : { ch: { fire: 5 }, dmg: 0 }, d = p.d || {}, base = ((N(d.int) + N(d.wis)) * 1.5 + 100) * (1 + N(sun.dmg) / 100) * (W.__afkRaSpellMult ? N(W.__afkRaSpellMult()) || 1 : 1);
          var core = W.LineageClassCombat && W.LineageClassCombat.__cores;
          Object.keys(sun.ch).forEach(function (el) {
            if (!(c.target && c.target.curHp > 0) || Math.random() * 100 >= N(sun.ch[el])) return;
            var list = RA_EL[el], sp = list[Math.floor(Math.random() * list.length)];
            var ts = sp[1] ? mobs() : [c.target];
            ts.forEach(function (t) { var v = base * (typeof elementCounterMult === 'function' ? elementCounterMult(el, t.e) : 1); g.secondaryHit(p, t, Math.floor(v), 'magic'); });
            try { if (p.cls === 'mage' && core && core.addEle) core.addEle(el, c.target); } catch (e2) {}   
            log(tag('\u592a\u967d\u795e\u62c9', '#fbbf24') + '\u964d\u4e0b' + sp[0] + '\uff08' + RA_EZ[el] + '\uff09\uff01');
          });
        }
      } catch (e) {}
      return r;
    };
    g.__afkBloodEv = true;
  };
  hookEv(); W.addEventListener('load', hookEv);
  
  var grantCards = function () {
    var p = P(), A = W.AFK_CARD_ASCENSION; if (!p || !A || !A.catalog || starLv() < 3) return;
    var b = p.afkBlood || (p.afkBlood = {}); if (b.cards) return;
    var s = p.cardAscension; if (!s || typeof s !== 'object') s = p.cardAscension = {};
    s.owned = s.owned || {}; s.copies = s.copies || {}; s.sealed = s.sealed || {}; s.cloth = s.cloth || {};
    var lit = 0;
    ['mythic', 'celestial', 'spacetime', 'samsara'].forEach(function (t) { (A.catalog[t] || []).forEach(function (row) { if (s.owned[row.id]) return; s.owned[row.id] = true; s.copies[row.id] = 1; if (t === 'samsara') s.sealed[row.id] = true; lit++; }); });
    var cl = (A.catalog.samsara || []).filter(function (row) { return !(s.cloth[row.id] && s.cloth[row.id].ex); });
    var pick = cl.length ? cl[Math.floor(Math.random() * cl.length)] : null;
    if (pick) { s.owned[pick.id] = true; delete s.sealed[pick.id]; s.copies[pick.id] = Math.max(2, N(s.copies[pick.id])); s.cloth[pick.id] = Object.assign({ uses: 0 }, s.cloth[pick.id] || {}, { ex: true }); }
    b.cards = 1;
    try { if (typeof logSys === 'function') logSys(tag('\u7e7c\u627f\u7e41\u661f', '#fde68a') + '\u9ede\u4eae\u4e86 ' + lit + ' \u5f35\u8b8a\u8eab\u5361' + (pick ? '\uff0c\u4e26\u5f97\u5230\u795e\u8056\u8863\u300c' + pick.n + '\u300d' : '') + '\u3002'); } catch (e) {}
    try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
  };
  setInterval(function () { try { grantCards(); } catch (e) {} }, 3000);

  
  var isBow = function (e) { try { var w = e && e.eq && e.eq.wpn, d = w && DB.items[w.id]; return !!(d && d.isBow); } catch (er) { return false; } };
  var HUMAN = /^(\u73a9\u5bb6|\u8840\u76df|\u9ed1\u6697\u5996\u7cbe|\u9ed1\u6697\u7cbe\u9748|\u4e9e\u4eba|\u5996\u9b54|\u62c9\u65af\u5854\u5df4\u5fb7|\u9ed1\u9a0e\u58eb|\u9577\u8001|\u8725\u8734\u4eba|\u72fc\u4eba|\u98df\u4eba\u5996\u7cbe|\u725b\u4eba|\u5361\u53f8\u7279|\u5580\u746a|\u5de8\u4eba|\u601d\u514b\u5df4|\u86c7\u5973|\u4eba\u5f62)$/;
  var isHuman = function (m) { return !!(m && (HUMAN.test(m.race || '') || /\u7f6a\u72af|\u76dc\u8cca|\u9a0e\u58eb|\u6230\u58eb|\u6cd5\u5e2b|\u5f13\u624b|\u5c07\u8ecd|\u738b\u5b50|\u516c\u4e3b|\u5973\u7687|\u5973\u738b/.test(m.n || ''))); };
  var WEAK = ['fireVulnerability', 'waterVulnerability', 'windVulnerability', 'earthVulnerability'];
  var hasWeak = function (m) { try { var api = R() && R().api; return !!(m && api && api.hasStatus && WEAK.some(function (k) { return api.hasStatus(m, k); })); } catch (e) { return false; } };
  
  var hookDmg2 = function () {
    var c = C(); if (!c || typeof c.damage !== 'function' || c.__afkBlood2) return; var o = c.damage;
    c.damage = function (actor, target, amount, opt) {
      var r = o.apply(this, arguments);
      try { if (r > 0 && actor && inParty(actor) && opened()) { if (actor.cls === 'elf' && isBow(actor)) r = Math.floor(r * 1.05); if (actor.cls === 'dark' && !(opt && opt.kind === 'true') && hasWeak(target)) r = Math.floor(r * 1.5); } } catch (e) {}
      return r;
    };
    c.__afkBlood2 = true;
  };
  hookDmg2(); W.addEventListener('load', hookDmg2);
  
  var bowCrit = function (e) { try { if (e && e.d && has(e, 'elf') && isBow(e)) e.d.rangedCritDmg = N(e.d.rangedCritDmg) + 50; } catch (er) {} };
  if (typeof W.recomputeStats === 'function') { var oRe2 = W.recomputeStats; W.recomputeStats = function () { var r = oRe2.apply(this, arguments); bowCrit(P()); return r; }; }
  if (typeof W._allyLevelRecompute === 'function') { var oAl2 = W._allyLevelRecompute; W._allyLevelRecompute = function (ally) { var r = oAl2.apply(this, arguments); bowCrit(ally); return r; }; }
  
  var chasing = false;
  var hookEv2 = function () {
    var g = G(); if (!g || g.__afkBloodEv2) return; var o = g.event;
    g.event = function (name, c) {
      try {
        if (name === 'beforeHit' && c && c.critical && c.actor && c.target && has(c.actor, 'dark') && isHuman(c.target)) {
          var k = (c.kind === 'ranged' ? 'ranged' : c.kind === 'magic' ? 'magic' : 'melee') + 'CritDmg', cd = N(c.actor.d && c.actor.d[k]);
          c.damage = N(c.damage) * (200 + cd) / (100 + cd);
        }
      } catch (e) {}
      var r = o.apply(this, arguments);
      try {
        if (name === 'afterHit' && !chasing && c && c.critical && c.actor && c.target && has(c.actor, 'dark') && N(c.damage) > 0) {
          chasing = true; var n = 1, t = c.target, a = c.actor, k2 = (c.kind === 'ranged' ? 'ranged' : c.kind === 'magic' ? 'magic' : 'melee') + 'Crit';
          try {
            while (n < 5 && Math.random() < .05 && t.curHp > 0 && !t._dead) {
              n++; var v = N(c.damage);
              if (Math.random() * 100 < N(a.d && a.d[k2])) { var cd2 = N(a.d && a.d[k2 + 'Dmg']); v = v * (1 + (cd2 + (isHuman(t) ? 100 : 0)) / 100) / (1 + cd2 / 100); }
              trueHit(t, v);
            }
            if (n > 1) log(tag('\u7834\u58de\u795e', '#a78bfa') + '\u8ffd\u64ca ' + (n - 1) + ' \u4e0b\uff01');
          } finally { chasing = false; }
        }
      } catch (e) { chasing = false; }
      return r;
    };
    g.__afkBloodEv2 = true;
  };
  hookEv2(); W.addEventListener('load', hookEv2);
  
  var ELF_SP = { fire: 'sk_blaze', water: 'sk_frost_spike', wind: 'sk_holy_lightning', earth: 'sk_earthquake' };
  var isSpirit = function (x) { return !!(x && (x.skId === 'sk_elf_summon' || x.skId === 'sk_elf_summon2')); };
  var spiritsOf = function (e) {
    var p = P(), out = [];
    try { if (e === p) summonV2List().forEach(function (x) { if (isSpirit(x) && !x._downed && x.hp > 0) out.push(x); }); else if (e && isSpirit(e.summon) && !(e.summon._downed) && !(e.summon.hp <= 0)) out.push(e.summon); } catch (er) {}
    return out;
  };
  var panel = function (e) { var d = (e && e.d) || {}; return Math.max(N(d.rangedDmg), N(d.meleeDmg)) + N(d.extraDmg); };
  var hookComp2 = function () {
    var Rt = R(); if (!Rt || typeof Rt.companionDamage !== 'function' || Rt.companionDamage.__afkBlood2) return; var o = Rt.companionDamage;
    var f = function (owner, ent, target, dmg, opt) { var v = o.apply(this, arguments); try { if (v > 0 && has(owner, 'elf') && isSpirit(ent)) v = Math.floor(v + panel(owner) * .15); } catch (e) {} return v; };
    f.__afkBlood2 = true; Object.keys(o).forEach(function (k) { f[k] = o[k]; }); Rt.companionDamage = f;
  };
  hookComp2(); W.addEventListener('load', hookComp2);
  var elfAt = 0;
  setInterval(function () {
    try {
      var p = P(); if (!p || p.dead || !opened() || typeof state === 'undefined' || !state.running) return;
      var t = tk(); if (t - elfAt < 30) return; elfAt = t;
      var ms = mobs(); if (!ms.length || /^town_/.test(mapState.current || '')) return;
      var api = R() && R().api; if (!api || !api.cast) return;
      party().forEach(function (e) {
        if (e.cls !== 'elf' || (e === p ? p.dead : e._downed)) return;
        spiritsOf(e).forEach(function (sp) {
          var ele = sp.ele || 'water', sk = ELF_SP[ele] || ELF_SP.water, tg = ms.filter(function (m) { return m.curHp > 0 && !m._dead; });
          if (!tg.length) return; var m = tg[Math.floor(Math.random() * tg.length)];
          api.cast(m, sk, { actor: e, source: 'blood-elf' });
          if (m.curHp > 0 && !m._dead) api.status(m, ele + 'Vulnerability', 5, .2);
        });
      });
    } catch (e) {}
  }, 250);

  W.LineageBloodline = { isHuman: isHuman, hasWeak: hasWeak, isBow: isBow, INFO: INFO, desc: desc, opened: opened, starLv: starLv, has: has, isDragon: isDragon, isFour: isFour, ra: ra, grantCards: grantCards };
})();

}catch(e){try{console.error("[pack] afk-bloodline.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function (W) {
  'use strict';
  if (typeof DB === 'undefined' || !DB.items) return;
  var KEY = 'relic_nemesis_runesword', NAME = '\u6d85\u9ed8\u897f\u65af\u7684\u7b26\u77f3\u528d';
  var N = function (x) { return Number(x) || 0; };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var tk = function () { try { return N(state.ticks); } catch (e) { return 0; } };
  var G = function () { return W.LineageGrowth; };
  var C = function () { return W.AFK_CARD_COMBAT; };
  var log = function (h) { try { if (typeof logCombat === 'function' && !(typeof state !== 'undefined' && state.ff)) logCombat(h, 'player-special'); } catch (e) {} };
  var tag = function (t, c) { return '<span class="font-bold" style="color:' + c + '">\u3010' + t + '\u3011</span>'; };
  var STAGE_N = ['\u672c\u9ad4', '+5', '+10', '\u6607\u83ef\u652f\u914d', '\u6607\u83ef\u652f\u914d +5'];
  var BURST_P = [5, 8, 10, 15, 20], BURST_K = [2, 3, 4, 5, 6];
  var tier = function (n, a) { return a != null ? (a >= 5 ? 4 : 3) : n >= 10 ? 2 : n >= 5 ? 1 : 0; };
  var LORE = '\u5c01\u5370\u5728\u53e4\u4ee3\u5175\u5668\u99d0\u7d2e\u5730\u7684\u6cf0\u5766\u4e4b\u528d\uff0c\u528d\u8eab\u7684\u7b26\u77f3\u9084\u5728\u7b49\u5f85\u7526\u9192\u3002\u55ae\u624b\u528d\u3002';
  var fxText = function (s) {
    var t = ['\u5c0d\u9f8d\u7cfb\u602a\u7269\u9020\u6210\u7684\u50b7\u5bb3 +50%\uff1b\u76ee\u6a19\u8eab\u4e0a\u6709\u706b\u3001\u6c34\u3001\u98a8\u3001\u5730\u5c6c\u6027\u5f31\u9ede\u6642\u518d +15%',
      '\u7b26\u77f3\u7206\u88c2\uff1a\u4e00\u822c\u653b\u64ca\u547d\u4e2d\u6642 ' + BURST_P[s] + '% \u6a5f\u7387\uff0c\u5c0d\u76ee\u6a19\u9020\u6210\uff08\u529b\u91cf\uff0b\u667a\u529b\uff09×' + BURST_K[s] + ' \u7684\u9b54\u6cd5\u50b7\u5bb3\uff08\u7121\u5c6c\u6027\uff09'];
    if (s >= 2) t.push('\u5c01\u5370\u9396\u93c8\uff1a\u88ab\u7b26\u77f3\u70b8\u5230\u7684\u76ee\u6a19 3 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +10%');
    if (s === 3) t.push('\u6cf0\u5766\u89ba\u9192\uff1a\u6bcf 30 \u79d2\u4e00\u6b21\uff0c\u4e0b\u4e00\u6b21\u547d\u4e2d\u7684\u4e00\u822c\u653b\u64ca\u50b7\u5bb3 ×3');
    if (s === 4) t.push('\u6cf0\u5766\u89ba\u9192\uff1a\u6bcf 20 \u79d2\u4e00\u6b21\uff0c\u4e0b\u4e00\u6b21\u547d\u4e2d\u7684\u4e00\u822c\u653b\u64ca\u50b7\u5bb3 ×5\uff0c\u4e26\u540c\u6642\u6253\u5230\u5176\u4ed6\u6240\u6709\u6575\u4eba');
    t.push('\u9b54\u528d\u58eb\u4f7f\u7528\u6642\uff0c\u4ee5\u4e0a\u6578\u503c ×1.15');
    return t.join('\uff1b');
  };
  var base = { n: NAME, type: 'wpn', relic: true, noEnhance: true, dmgS: 18, dmgL: 33, hit: 12, dmgBonus: 14, req: 'royal,knight,elf,mage,dark,dragon', p: 10000, gachaWeight: 0,
    nemesisSword: true, noRiftRelic: true, img: 'assets/icons/newzones/\u6d85\u9ed8\u897f\u65af\u7684\u7b26\u77f3\u528d.webp', d: '\u3010\u907a\u7269\u3011' + LORE + ' \u3014' + STAGE_N[0] + '\u3015' + fxText(0) + '\u3002' };
  if (!DB.items[KEY]) DB.items[KEY] = base;
  try { if (typeof WEAPON_TAGS !== 'undefined' && !WEAPON_TAGS[KEY]) WEAPON_TAGS[KEY] = ['\u55ae\u624b\u528d']; } catch (e) {}
  try {
    if (typeof RELIC_CAT_ITEMS !== 'undefined' && typeof equipCatKey === 'function') { var ck = equipCatKey(KEY, DB.items[KEY]); if (ck && RELIC_CAT_ITEMS[ck] && RELIC_CAT_ITEMS[ck].indexOf(KEY) < 0) { RELIC_CAT_ITEMS[ck].push(KEY); RELIC_ITEM_CAT[KEY] = ck; } }
  } catch (e) {}

  
  var hookTier = function () {
    var o = W.__afkRelicTier; if (typeof o !== 'function' || o.__afkNemesis) return false;
    var f = function (d, b, n, asc) { var r = o.apply(this, arguments); try { if (d && b && b.nemesisSword) { var s = tier(N(n), asc); d.nemesisSword = true; d.d = '\u3010\u907a\u7269\u3011' + LORE + ' \u3014' + STAGE_N[s] + '\u3015' + fxText(s) + '\u3002'; } } catch (e) {} return r; };
    f.__afkNemesis = true; W.__afkRelicTier = f; return true;
  };
  if (!hookTier()) W.addEventListener('load', hookTier);

  
  var stageOf = function (e) {
    try { var w = e && e.eq && e.eq.wpn, d = w && DB.items[w.id]; if (!d || !d.nemesisSword) return -1; return tier(N(d.relicPlus), d.relicAsc != null ? N(d.relicAsc) : null); } catch (er) { return -1; }
  };
  var rk = function (e) { return e && e.cls === 'runeblade' ? 1.15 : 1; };
  var LB = function () { return W.LineageBloodline; };
  var DRAGON4 = /\u5b89\u5854\u745e\u65af|\u6cd5\u5229\u6602|\u6797\u5fb7\u62dc\u723e|\u5df4\u62c9\u5361\u65af/;
  var isDragon = function (m) { try { if (LB() && LB().isDragon) return LB().isDragon(m); } catch (e) {} return !!(m && (DRAGON4.test(m.n || '') || /^(\u9f8d|\u98db\u9f8d|\u9f8d\u9f9c)$/.test(m.race || ''))); };
  var WEAK = ['fireVulnerability', 'waterVulnerability', 'windVulnerability', 'earthVulnerability'];
  var hasWeak = function (m) { try { if (LB() && LB().hasWeak) return LB().hasWeak(m); var api = W.AFK_RELIC_RUNTIME && W.AFK_RELIC_RUNTIME.api; return !!(m && api && api.hasStatus && WEAK.some(function (k) { return api.hasStatus(m, k); })); } catch (e) { return false; } };
  var inParty = function (e) { var p = P(); return !!(e && p && (e === p || (p.allies || []).indexOf(e) >= 0)); };
  var SEAL = new WeakMap();   

  
  var hookDmg = function () {
    var c = C(); if (!c || typeof c.damage !== 'function' || c.__afkNemesis) return; var o = c.damage;
    c.damage = function (actor, target, amount, opt) {
      var r = o.apply(this, arguments);
      try {
        if (r > 0 && target && inParty(actor)) {
          var s = stageOf(actor), m = 1;
          if (s >= 0) { var k = rk(actor); if (isDragon(target)) m += 0.5 * k; if (hasWeak(target)) m += 0.15 * k; }
          var sl = SEAL.get(target); if (sl && sl.until > tk()) m += 0.10 * sl.k;
          if (m !== 1) r = Math.floor(r * m);
        }
      } catch (e) {}
      return r;
    };
    c.__afkNemesis = true;
  };
  hookDmg(); W.addEventListener('load', hookDmg);

  
  var TITAN = new WeakMap(), busy = false;
  var foes = function () { try { return (mapState.mobs || []).filter(function (m) { return m && !m._dead && m.curHp > 0 && !m._isAlly && !m._allyName && m.race !== '\u5efa\u7bc9'; }); } catch (e) { return []; } };
  var hookEv = function () {
    var g = G(); if (!g || typeof g.event !== 'function' || g.__afkNemesis) return; var o = g.event;
    g.event = function (name, c) {
      var a = c && c.actor, s = -1, normal = false, k = 1;
      try {
        normal = c && c.target && !c.generated && ['normal', 'auto'].indexOf(c.origin || 'normal') >= 0;
        s = (name === 'beforeHit' || name === 'afterHit') && normal && inParty(a) ? stageOf(a) : -1; k = rk(a);
        
        if (name === 'beforeHit' && s >= 3 && !busy) {
          var ts = TITAN.get(a) || { next: 0 }; TITAN.set(a, ts);
          if (tk() >= ts.next) { var mult = (s === 4 ? 5 : 3) * k; ts.next = tk() + (s === 4 ? 200 : 300); ts.fire = { mult: mult, aoe: s === 4 }; c.damage = N(c.damage) * mult; }
        }
      } catch (e) {}
      var r = o.apply(this, arguments);
      try {
        if (name === 'afterHit' && s >= 0 && !busy && N(c.damage) > 0) {
          busy = true;
          try {
            var ts2 = TITAN.get(a);
            if (ts2 && ts2.fire) {
              var f = ts2.fire; ts2.fire = null;
              if (f.aoe) foes().forEach(function (m) { if (m !== c.target) g.secondaryHit(a, m, Math.floor(N(c.damage)), 'phys'); });
              log(tag('\u6cf0\u5766\u89ba\u9192', '#fbbf24') + (a === P() ? '\u4f60' : (a._allyName || '\u968a\u53cb')) + '\u7684\u7b26\u77f3\u528d\u7526\u9192\u2014\u2014\u50b7\u5bb3 ×' + (Math.round(f.mult * 100) / 100) + (f.aoe ? '\uff0c\u9707\u788e\u5468\u570d\u6240\u6709\u6575\u4eba' : '') + '\uff01');
            }
            if (Math.random() * 100 < BURST_P[s] * k && c.target.curHp > 0 && !c.target._dead) {
              var d = a.d || {}, v = (N(d.str) + N(d.int)) * BURST_K[s] * k;
              if (v > 0) g.secondaryHit(a, c.target, Math.floor(v), 'magic');
              if (s >= 2) SEAL.set(c.target, { until: tk() + 30, k: k });
            }
          } finally { busy = false; }
        }
      } catch (e) { busy = false; }
      return r;
    };
    g.__afkNemesis = true;
  };
  hookEv(); W.addEventListener('load', hookEv);

  
  var hookDrop = function () {
    var R = W.__afkRiftDg, d = R && R.BYID && R.BYID.dragons; if (!d || typeof d.reward !== 'function' || d.reward.__afkNemesis) return !!d;
    var o = d.reward;
    
    
    var R = function (k) { try { return typeof lootRng === 'function' ? lootRng(k) : Math.random(); } catch (e) { return Math.random(); } };
    var grant = function () {
      var ANC = [true, 'eternal', 'immortal', 'primordial'], ELE = ['fr', 'wa', 'wi', 'ea'];
      var oA = W.__afkRelicAffix;
      W.__afkRelicAffix = function (d, id) {
        if (id === KEY) return { bless: false, anc: ANC[Math.min(3, Math.floor(R('nemanc') * 4))], attr: ELE[Math.min(3, Math.floor(R('nemattr') * 4))] + '5' };
        return typeof oA === 'function' ? oA.apply(this, arguments) : null;
      };
      try { gainItem(KEY, 1, true, false); } finally { if (oA === undefined) delete W.__afkRelicAffix; else W.__afkRelicAffix = oA; }
    };
    var f = function () { var got = o.apply(this, arguments) || []; try { if (Math.random() < 0.01 && typeof gainItem === 'function') { grant(); got = got.concat([NAME]); } } catch (e) {} return got; };
    f.__afkNemesis = true; d.reward = f; return true;
  };
  if (!hookDrop()) W.addEventListener('load', hookDrop);

  var dexReg = function () { var X = W.AFK_DEX_EXTRA; if (X && X.acq && !X.acquire[KEY]) X.acq(KEY, '\u6b21\u5143\u88c2\u7e2b\u300c\u56db\u9f8d\u526f\u672c\u30fb\u88c2\u7e2b\u300d\uff1a\u901a\u95dc\u6642\u5076\u723e\u51fa\u73fe\uff08\u6bcf\u6b21\u901a\u95dc\u53ea\u6709\u4e00\u6b21\u6a5f\u6703\uff09\u3002'); };
  if (document.readyState === 'complete') setTimeout(dexReg, 0); else W.addEventListener('load', dexReg);
  W.__afkNemesis = { KEY: KEY, stageOf: stageOf, fxText: fxText };
})(window);

}catch(e){try{console.error("[pack] afk-nemesis.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'abnforce', name: '\u6b21\u5143\u88c2\u7e2b\uff0fGD \u7684\u5f37\u5236\u7570\u5e38', group: '\u904a\u6232\u73a9\u6cd5', desc: '\u6b21\u5143\u88c2\u7e2b\u8207 GD\u4e4b\u5b50\u7684\u671f\u5f85\u88e1\uff0c\u6575\u4eba\u7684\u7570\u5e38\u72c0\u614b\u7121\u8996\u514d\u75ab\u3001\u62b5\u6297\u6700\u591a 80%\uff1b5% \u6a5f\u7387\u6301\u7e8c\u6642\u9593\u7684\u6e1b\u5c11\u52a0\u500d' });
  if (T && !T.enabled('abnforce')) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  var CAP = 80, DOUBLE = 0.05;
  var DEBUFFS = ['stun', 'freeze', 'stone', 'poison', 'burn', 'scald', 'bleed', 'sleep', 'silence', 'paralyze', 'magicseal', 'armorBreak', 'slowAtk', 'bind',
    'blind', 'weaken', 'disease', 'potionFrost', 'foulWater', 'slow', 'broken', 'confuse', 'panic', 'terror', 'fragile', 'curse', 'decay', 'mrhalf'];
  var inTown = function () { try { return !!(DB.towns && DB.towns[mapState.current]) || String(mapState.current || '').indexOf('town_') === 0; } catch (e) { return false; } };
  var scope = function () {
    var p = P(); if (!p || p.classicMode) return false;
    try { var FB = W.__afkFinalBoss; if (FB && mapState.current === FB.MAP) return false; } catch (e) {}
    try { if (W.__afkGdRiftOn && W.__afkGdRiftOn()) return true; } catch (e) {}
    try { return !!(W.__afkDimRift && W.__afkDimRift.on() && !inTown()); } catch (e) { return false; }
  };
  var party = function () { var p = P(); if (!p) return []; return [p].concat(GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed; })); };
  var isOurs = function (x) { var p = P(); return !!(x && p && (x === p || (p.allies || []).indexOf(x) >= 0)); };
  var RESF = { freeze: 'freezeResist', stun: 'stunResist', paralyze: 'paralyzeResist', sleep: 'sleepResist', slow: 'slowResist', poison: 'poisonResist' };
  
  var resistOf = function (x, kind) {
    var r = 0, f = kind && RESF[kind];
    try { (typeof WEIGHT_COUNT_SLOTS !== 'undefined' ? WEIGHT_COUNT_SLOTS : []).forEach(function (k) { var e = x.eq && x.eq[k], dd = e && DB.items[e.id]; if (!dd) return; r += N(dd.abnormalResist); if (f) r += N(dd[f]); }); } catch (e) {}
    if (kind === 'stun' && x.skills && x.skills.indexOf('sk_royal_kingguard') >= 0) r += 20;
    try { if (x === P() && W.__afkCarve && W.__afkCarve.fx) r += N(W.__afkCarve.fx(x).abn); } catch (e) {}
    try { if (typeof W.__afkDimPanelF === 'function') r *= W.__afkDimPanelF(x); } catch (e) {}   
    return Math.min(CAP, Math.max(0, r));
  };
  var durOf = function (x) { try { return W.__afkCarve && W.__afkCarve.durTotal ? Math.max(0, Math.min(0.95, N(W.__afkCarve.durTotal(x)))) : 0; } catch (e) { return 0; } };
  var say = function (x, h) { try { if (typeof logCombat === 'function' && !(typeof state !== 'undefined' && state.ff)) logCombat(h, 'magic'); } catch (e) {} };
  var who = function (x) { return x === P() ? '\u4f60' : (x._allyName || x.name || '\u968a\u53cb'); };

  
  var IMMF = { freeze: 'immFreeze', stun: 'immStun', paralyze: 'immParalyze', sleep: 'immSleep', slow: 'immSlow', poison: 'immPoison', burn: 'immBurn', blind: 'immBlind' };
  var blockOnce = function (x, kind) {
    try {
      if (x === P() && typeof W.__afkEyeBlock === 'function' && W.__afkEyeBlock(kind)) return true;
      var it = x && x.eq && x.eq.doll, d = it && DB.items[it.id], f = IMMF[kind]; if (!d || !f || !d[f]) return false;
      var t = (typeof state !== 'undefined' && state.ticks) || 0, b = x._afkDollBlk || (x._afkDollBlk = {}); if ((b[kind] || 0) > t && b[kind] - t <= 9000) return false;
      b[kind] = t + 9000; say(x, '<span class="text-sky-300">' + who(x) + '\u7684\u5a03\u5a03\u64cb\u4e0b\u4e86\u9019\u4e00\u6b21\uff0815 \u5206\u9418\u5f8c\u624d\u80fd\u518d\u64cb\uff09\u3002</span>'); return true;
    } catch (e) { return false; }
  };
  
  var hookRes = function () {
    ['playerStatusResisted', 'allyStatusResisted'].forEach(function (fn) {
      var o = W[fn]; if (typeof o !== 'function' || o.__afkForce) return;
      var f = fn === 'playerStatusResisted'
        ? function (kind, attacker, options) { if (options?.respectImmunity || !scope()) return o.apply(this, arguments); if (blockOnce(P(), kind)) return true; return Math.random() * 100 < resistOf(P(), kind); }
        : function (ally, kind, attacker, options) { if (options?.respectImmunity || !scope()) return o.apply(this, arguments); if (blockOnce(ally, kind)) return true; return Math.random() * 100 < resistOf(ally, kind); };
      f.__afkForce = true; W[fn] = f;
      try { (0, eval)(fn + ' = window.' + fn); } catch (e) {}
    });
  };
  hookRes(); W.addEventListener('load', hookRes);

  
  var hookSet = function () {
    var B = W.AFK_RELIC_DEFENSE_BRIDGE; if (!B || typeof B.setStatus !== 'function' || B.__afkForce) return;
    var o = B.setStatus;
    B.setStatus = function (actor, key, ticks, attacker, options) {
      if (options?.respectImmunity) return o.apply(this, arguments);
      try {
        if (N(ticks) > 0 && isOurs(actor) && DEBUFFS.indexOf(key) >= 0 && scope()) {
          var r = resistOf(actor, key), st = actor.statuses || actor._statuses || actor.st || (actor.statuses = {});
          if (r > 0 && Math.random() * 100 < r) { say(actor, '<span class="text-sky-300 font-bold">' + who(actor) + '\u62b5\u6297\u4e86\u9019\u6b21\u7570\u5e38\u72c0\u614b\u3002</span>'); return N(st[key]); }
          var out = o.apply(this, arguments);
          if (N(st[key]) < N(ticks)) st[key] = Math.max(1, Math.round(N(ticks)));   
          return N(st[key]);
        }
      } catch (e) {}
      return o.apply(this, arguments);
    };
    B.__afkForce = true;
  };
  hookSet(); W.addEventListener('load', hookSet);

  
  var last = new WeakMap();
  var tick = function () {
    if (!scope()) return;
    party().forEach(function (x) {
      var st = x.statuses || x._statuses; if (!st || typeof st !== 'object') return;
      var prev = last.get(x) || {}, now = {}, D = durOf(x), isP = x === P();
      DEBUFFS.forEach(function (k) {
        var v = N(st[k]), pv = N(prev[k]);
        if (v > 0 && v > pv) {
          
          var orig = isP ? (D < 1 ? v / (1 - D) : v) : v;
          if (!isP && D > 0) v = Math.max(1, Math.round(orig * (1 - D)));
          if (D > 0 && Math.random() < DOUBLE) {
            var left = orig * (1 - 2 * D);
            if (left <= 0) { v = 0; say(x, '<span class="text-emerald-300 font-bold">' + who(x) + '\u8eab\u4e0a\u7684\u7570\u5e38\u72c0\u614b\u4e00\u4e0a\u8eab\u5c31\u6d88\u6563\u4e86\u3002</span>'); }
            else v = Math.max(1, Math.min(v, Math.round(left)));
          }
          if (v !== N(st[k])) st[k] = v;
        }
        now[k] = v;
      });
      last.set(x, now);
    });
  };
  var bind = function () { var X = W.__afkProc; if (X && X.on && !bind.done) { X.on('tick', tick); bind.done = true; } };
  bind(); W.addEventListener('load', bind);

  W.__afkAbnForce = { scope: scope, resistOf: resistOf, durOf: durOf, CAP: CAP, DOUBLE: DOUBLE };
})();

}catch(e){try{console.error("[pack] afk-abnforce.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'allygear', name: '\u50ad\u5175\u63db\u88dd\u756b\u9762\u8207\u968a\u54e1\u5373\u6642\u8996\u7a97', group: '\u4ecb\u9762', desc: '\u50ad\u5175\u516c\u6703\u7684\u5716\u5f62\u63db\u88dd\u756b\u9762\uff1b\u968a\u4f0d\u540d\u55ae\u9ede\u540d\u5b57\u770b\u968a\u54e1\u7684\u589e\u76ca\u3001\u80fd\u529b\u8207\u88dd\u5099' });
  if (T && !T.enabled('allygear')) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var strip = function (h) { return String(h || '').replace(/<[^>]*>/g, ''); };
  var fmt = function (v) { v = Math.round(N(v) * 10) / 10; return v.toLocaleString(); };

  
  var PAGES = [
    [['helm', 50.0, 15.81], ['ear1', 19.4, 18.01], ['ear2', 80.1, 18.01], ['amulet', 50.0, 33.46], ['gloves', 19.4, 31.50], ['cloak', 80.1, 31.50], ['tshirt', 50.0, 42.77], ['wpn', 19.4, 44.98], ['shield', 80.1, 44.98, 'offwpn'],
      ['armor', 50.0, 52.08], ['ring1', 19.4, 58.46], ['ring2', 80.1, 58.46], ['belt', 50.0, 63.36], ['ring3', 19.4, 67.77], ['ring4', 80.1, 67.77], ['shin', 50.0, 72.67], ['boots', 50.0, 81.99], ['doll', 19.4, 80.76], ['arrow', 80.1, 80.76]],
    [['eye', 19.4, 15.81], ['rem_eye', 50.0, 15.81], ['rem_soul', 80.1, 15.81], ['rem_blood', 80.1, 31.50], ['rem_scale', 50.0, 52.08], ['rem_bone', 19.4, 31.50], ['rem_fang', 80.1, 44.98], ['rem_heart', 50.0, 63.36], ['rem_flesh', 50.0, 81.99], ['rem_claw', 19.4, 44.98],
      ['holy', 19.4, 80.76], ['engrave', 50.0, 72.67], ['bracelet', 80.1, 58.46], ['bracelet2', 80.1, 67.77], ['mio', 19.4, 67.77], ['sigil', 50.0, 33.46], ['guard', 19.4, 58.46]]
  ];
  var LBL = { helm: '\u982d\u76d4', ear1: '\u8033\u74b0 1', ear2: '\u8033\u74b0 2', amulet: '\u9805\u934a', gloves: '\u624b\u5957', cloak: '\u6597\u7bf7', tshirt: 'T\u6064', wpn: '\u4e3b\u624b', shield: '\u76fe\u724c', offwpn: '\u526f\u624b', armor: '\u76d4\u7532', ring1: '\u6212\u6307 1', ring2: '\u6212\u6307 2', belt: '\u8170\u5e36', ring3: '\u6212\u6307 3', ring4: '\u6212\u6307 4', shin: '\u811b\u7532', boots: '\u9577\u9774', doll: '\u5a03\u5a03', arrow: '\u7bad\u77e2',
    eye: '\u9b54\u773c', rem_eye: '\u907a\u9ab8\u30fb\u773c', rem_soul: '\u4e4b\u9b42', rem_blood: '\u907a\u9ab8\u30fb\u8840', rem_scale: '\u907a\u9ab8\u30fb\u9c57', rem_bone: '\u907a\u9ab8\u30fb\u9aa8', rem_fang: '\u907a\u9ab8\u30fb\u7259', rem_heart: '\u907a\u9ab8\u30fb\u5fc3', rem_flesh: '\u907a\u9ab8\u30fb\u8089', rem_claw: '\u907a\u9ab8\u30fb\u722a', holy: '\u8056\u7269', engrave: '\u9060\u5f81\u5fbd\u8a18', bracelet: '\u624b\u74b0', bracelet2: '\u624b\u74b0', mio: '\u5bc6\u5967', sigil: '\u8056\u7d0b', guard: '\u5b88\u8b77\u8005' };
  var TPL = { royal: '\u738b\u65cf', knight: '\u9a0e\u58eb', mage: '\u6cd5\u5e2b', elf: '\u5996\u7cbe', dark: '\u9ed1\u5996', illusion: '\u5e7b\u8853', dragon: '\u9f8d\u9a0e', warrior: '\u6230\u58eb' };
  var tplUrl = function (a) {
    var c = TPL[a && a.cls]; if (!c) return 'public/assets/login/EQ%20UI/' + encodeURIComponent('\u539f\u5716.webp') + '?v=20260713';
    var av = String(a.avatar || ''), f = av.indexOf('\u5973') === 0 || av === '\u516c\u4e3b';
    return 'public/assets/login/EQ%20UI/' + encodeURIComponent((f ? '\u5973' : '\u7537') + c + '.webp') + '?v=20260713';
  };
  var icon = function (d) { try { return typeof getIconUrl === 'function' ? getIconUrl(d) : (d.img || ''); } catch (e) { return ''; } };
  var enOf = function (it, d) { try { return typeof capEn === 'function' ? capEn(it.en, d) : N(it.en); } catch (e) { return N(it.en); } };
  var itemName = function (it, actor) {
    try { if (actor && typeof _withAllyEquipmentContext === 'function' && actor !== P()) return strip(_withAllyEquipmentContext(actor, function () { return getItemFullName(it); })); return strip(getItemFullName(it)); } catch (e) { var d = DB.items[it.id]; return d ? d.n : it.id; }
  };
  var doll = function (actor, page, mode) {
    var eq = actor.eq || {}, h = '<div class="ag-doll" data-ag-mode="' + mode + '"><img class="ag-doll-bg" src="' + tplUrl(actor) + '" alt="" draggable="false">';
    PAGES[page].forEach(function (pos) {
      var k = pos[0], alt = pos[3], key = alt && eq[alt] ? alt : k, it = eq[key], d = it && DB.items[it.id];
      if (page === 1 && !it && !/^(eye|rem_)/.test(k)) return;   
      var nm = d ? itemName(it, actor) : '';
      h += '<button type="button" class="equipment-visual-slot ag-slot' + (it ? ' is-filled' : ' is-empty') + '" data-ag-slot="' + key + '" style="left:' + pos[1] + '%;top:' + pos[2] + '%;width:19.67%;height:8.82%" title="' + esc(LBL[key] || key) + ' · ' + esc(nm || '\u5c1a\u672a\u88dd\u5099') + '">';
      if (d) {
        var gc = ''; try { gc = typeof getGlowClass === 'function' ? (getGlowClass(it, d) || '') : ''; } catch (e) {}
        h += '<img src="' + esc(icon(d)) + '" alt="" class="' + esc(gc) + '" draggable="false">';
        if ((d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') && !d.isArrow) h += '<span class="equipment-slot-equipped">E</span>';
        if (N(it.en) > 0) h += '<span class="equipment-slot-enhance">+' + enOf(it, d) + '</span>'; else if (N(it.cnt) > 1) h += '<span class="equipment-slot-count">' + N(it.cnt).toLocaleString() + '</span>';
      }
      h += '<span class="ag-slot-lbl">' + esc(LBL[key] || key) + '</span></button>';
    });
    return h + '</div>';
  };
  var pager = function (cur, attr) { return '<div class="ag-pages">' + [0, 1].map(function (i) { return '<button type="button" class="ag-page" ' + attr + '="' + i + '" aria-pressed="' + (cur === i) + '">\u88dd\u5099 ' + (i + 1) + '</button>'; }).join('') + '</div>'; };

  
  var groupOfKey = function (k) { return /^ring/.test(k) ? 'ring' : /^ear/.test(k) ? 'ear' : k === 'offwpn' ? 'shield' : /^bracelet/.test(k) ? 'bracelet' : k; };
  var groupOfDef = function (d) { if (!d) return ''; if (d.isArrow) return 'arrow'; if (d.type === 'wpn') return d.slot === 'offwpn' ? 'shield' : 'wpn'; var s = String(d.slot || ''); return groupOfKey(s); };
  var GROUPS = [['all', '\u5168\u90e8\u90e8\u4f4d'], ['wpn', '\u6b66\u5668'], ['helm', '\u982d\u76d4'], ['armor', '\u76d4\u7532'], ['tshirt', 'T\u6064'], ['cloak', '\u6597\u7bf7'], ['gloves', '\u624b\u5957'], ['shield', '\u76fe\u724c\uff0f\u526f\u624b'], ['boots', '\u9577\u9774'], ['shin', '\u811b\u7532'], ['belt', '\u8170\u5e36'], ['amulet', '\u9805\u934a'], ['ear', '\u8033\u74b0'], ['ring', '\u6212\u6307'], ['doll', '\u5a03\u5a03'], ['arrow', '\u7bad\u77e2']];

  
  var STATS = [['HP', function (a) { return a.mhp; }], ['MP', function (a) { return a.mmp; }], ['AC', function (a) { return a.d && a.d.ac; }, true], ['\u9b54\u9632', function (a) { return a.d && a.d.mr; }],
    ['\u8fd1\u8ddd\u96e2\u50b7\u5bb3', function (a) { return a.d && a.d.meleeDmg; }], ['\u8fd1\u8ddd\u96e2\u547d\u4e2d', function (a) { return a.d && a.d.meleeHit; }], ['\u9060\u8ddd\u96e2\u50b7\u5bb3', function (a) { return a.d && a.d.rangedDmg; }], ['\u9060\u8ddd\u96e2\u547d\u4e2d', function (a) { return a.d && a.d.rangedHit; }],
    ['\u9b54\u6cd5\u50b7\u5bb3', function (a) { return a.d && a.d.magicDmg; }], ['\u9b54\u6cd5\u547d\u4e2d', function (a) { return a.d && a.d.magicHit; }], ['\u50b7\u5bb3\u6e1b\u514d', function (a) { return a.d && a.d.dr; }], ['\u8ff4\u907f', function (a) { return a.d && a.d.er; }],
    ['\u529b\u91cf', function (a) { return a.d && a.d.str; }], ['\u654f\u6377', function (a) { return a.d && a.d.dex; }], ['\u9ad4\u8cea', function (a) { return a.d && a.d.con; }], ['\u667a\u529b', function (a) { return a.d && a.d.int; }], ['\u7cbe\u795e', function (a) { return a.d && a.d.wis; }], ['\u9b45\u529b', function (a) { return a.d && a.d.cha; }],
    ['\u8ca0\u91cd', function (a) { return a.d && a.d.weightPct; }, true]];
  var quiet = function (fn) {
    var keep = {}, names = ['logSys', 'logCombat', 'saveGame', 'updateUI', 'renderTabs'];
    names.forEach(function (n) { keep[n] = W[n]; W[n] = function () {}; try { (0, eval)(n + ' = window.' + n); } catch (e) {} });
    try { return fn(); } finally { names.forEach(function (n) { W[n] = keep[n]; try { (0, eval)(n + ' = window.' + n); } catch (e) {} }); }
  };
  var snap = function (a) { return STATS.map(function (s) { return N(s[1](a)); }); };
  var preview = function (source, item) {
    try {
      return quiet(function () {
        var a = JSON.parse(JSON.stringify(source)), b = JSON.parse(JSON.stringify(source));
        _withAllyEquipmentContext(a, function () { recomputeStats(); });
        var ok = false;
        _withAllyEquipmentContext(b, function () { var t = JSON.parse(JSON.stringify(item)); t.cnt = 1; t.uid = 'agpv' + Date.now(); t._agpv = 1; b.inv.push(t); equipItem(t); ok = Object.values(b.eq || {}).some(function (x) { return x && x._agpv; }); recomputeStats(); });
        return { ok: ok, before: snap(a), after: snap(b) };
      });
    } catch (e) { return null; }
  };

  
  var G = { slot: null, page: 0, group: 'all', q: '', sel: null, pv: null, pvFor: null };
  var render = function (div, slotN) {
    var ctx = typeof _allyManagerSource === 'function' ? _allyManagerSource(slotN, true) : null;
    if (!ctx) { try { renderAllyNPC(div); } catch (e) {} return; }
    if (G.slot !== String(slotN)) { G.slot = String(slotN); G.sel = null; G.pv = null; G.pvFor = null; G.page = 0; }
    var src = ctx.source, p = P(), allies = (p.allies || []).filter(Boolean);
    var inv = (p.inv || []).filter(function (it) { var d = it && DB.items[it.id]; return d && (d.type === 'wpn' || !!d.slot) && _allyCanEquipLeaderItem(src, it); });
    var q = G.q.trim().toLowerCase();
    var list = inv.filter(function (it) { var d = DB.items[it.id]; if (G.group !== 'all' && groupOfDef(d) !== G.group) return false; if (q && itemName(it).toLowerCase().indexOf(q) < 0 && String(d.n || '').toLowerCase().indexOf(q) < 0) return false; return true; });
    if (G.sel && !inv.some(function (it) { return String(it.uid) === G.sel; })) { G.sel = null; G.pv = null; }
    var selIt = G.sel ? inv.filter(function (it) { return String(it.uid) === G.sel; })[0] : null;
    if (selIt && G.pvFor !== G.sel) { G.pv = preview(src, selIt); G.pvFor = G.sel; }
    var h = '<div class="ag-wrap"><div class="ag-left">' + doll(src, G.page, 'guild') + pager(G.page, 'data-ag-page') + '</div><div class="ag-right">';
    h += '<div class="ag-head"><b>\u50ad\u5175\u516c\u6703\u30fb\u63db\u88dd</b><button type="button" class="btn ag-btn" data-ag-back="1">\u8fd4\u56de</button></div>';
    var idx = allies.findIndex(function (a) { return String(a._slot) === G.slot; });
    h += '<div class="ag-pick"><button type="button" class="btn ag-btn" data-ag-step="-1" ' + (allies.length > 1 ? '' : 'disabled') + '>\u2039</button><select data-ag-ally>' + allies.map(function (a) { return '<option value="' + esc(a._slot) + '"' + (String(a._slot) === G.slot ? ' selected' : '') + '>' + esc((a._allyName || '\u968a\u54e1') + ' · ' + ((typeof CLAN_CLASS_NAMES !== 'undefined' && CLAN_CLASS_NAMES[a.cls]) || a.cls) + ' Lv.' + (a.lv || 1)) + '</option>'; }).join('') + '</select><button type="button" class="btn ag-btn" data-ag-step="1" ' + (allies.length > 1 ? '' : 'disabled') + '>\u203a</button></div>';
    if(W.GiranTraining)h+=W.GiranTraining.controls(ctx);
    h += '<div class="ag-sub">\u968a\u9577\u80cc\u5305\u30fb\u53ef\u7a7f\u6234\u88dd\u5099\uff08' + inv.length + '\uff09</div>';
    h += '<div class="ag-filter"><select data-ag-group>' + GROUPS.map(function (g) { return '<option value="' + g[0] + '"' + (G.group === g[0] ? ' selected' : '') + '>' + g[1] + '</option>'; }).join('') + '</select><input type="search" data-ag-q placeholder="\u641c\u5c0b\u88dd\u5099" value="' + esc(G.q) + '"></div>';
    var LIM = 240, more = list.length - LIM; if (more > 0) list = list.slice(0, LIM);
    h += '<div class="ag-grid" tabindex="0">' + (list.length ? list.map(function (it) {
      var d = DB.items[it.id], c = Math.max(1, Math.floor(N(it.cnt) || 1));
      return '<button type="button" class="ag-item' + (String(it.uid) === G.sel ? ' sel' : '') + '" data-ag-item="' + esc(it.uid) + '" title="' + esc(itemName(it)) + '"><img src="' + esc(icon(d)) + '" alt="" draggable="false">' + (N(it.en) > 0 ? '<i>+' + enOf(it, d) + '</i>' : c > 1 ? '<i>' + c.toLocaleString() + '</i>' : '') + '<span>' + esc(itemName(it)) + '</span></button>';
    }).join('') + (more > 0 ? '<div class="ag-empty">\u9084\u6709 ' + more.toLocaleString() + ' \u4ef6\u6c92\u6709\u5217\u51fa\uff0c\u8acb\u7528\u641c\u5c0b\u6216\u90e8\u4f4d\u7be9\u9078\u3002</div>' : '') : '<div class="ag-empty">' + (inv.length ? '\u6c92\u6709\u7b26\u5408\u689d\u4ef6\u7684\u88dd\u5099\u3002' : '\u968a\u9577\u80cc\u5305\u6c92\u6709\u9019\u540d\u50ad\u5175\u53ef\u7a7f\u6234\u7684\u88dd\u5099\u3002') + '</div>') + '</div>';
    h += '<div class="ag-pv">';
    var offIt = G.slotSel && src.eq && src.eq[G.slotSel];
    if (offIt) h += '<div class="ag-pv-h">\u8eab\u4e0a\uff1a' + esc(itemName(offIt)) + '</div><button type="button" class="btn ag-btn ag-wear" data-ag-off="' + esc(G.slotSel) + '">\u5378\u4e0b</button>';
    if (!selIt) { if (!offIt) h += '<div class="ag-note">\u9ede\u9078\u88dd\u5099\uff0c\u9810\u89bd\u968a\u54e1\u80fd\u529b\u7684\u8b8a\u5316\u3002</div>'; }
    else {
      h += '<div class="ag-pv-h">\u5019\u9078\uff1a' + esc(itemName(selIt)) + '</div>';
      var pv = G.pv;
      if (!pv) h += '<div class="ag-note">\u9019\u4ef6\u88dd\u5099\u7121\u6cd5\u9810\u89bd\u3002</div>';
      else if (!pv.ok) h += '<div class="ag-note">\u9019\u540d\u968a\u54e1\u7a7f\u4e0d\u4e0a\u9019\u4ef6\u88dd\u5099\u3002</div>';
      else {
        var rows = STATS.map(function (s, i) { var a = pv.before[i], b = pv.after[i]; if (Math.abs(b - a) < 0.05) return ''; var up = s[2] ? b < a : b > a; return '<tr><td>' + s[0] + '</td><td>' + fmt(a) + '</td><td>\u2192</td><td class="' + (up ? 'up' : 'dn') + '">' + fmt(b) + '\uff08' + (b > a ? '+' : '') + fmt(b - a) + '\uff09</td></tr>'; }).join('');
        h += rows ? '<table class="ag-diff">' + rows + '</table>' : '<div class="ag-note">\u80fd\u529b\u6c92\u6709\u8b8a\u5316\u3002</div>';
      }
      h += '<button type="button" class="btn ag-btn ag-wear" data-ag-wear="1">\u7a7f\u4e0a</button>';
    }
    h += '</div><div class="ag-hint">\u9ede\u80cc\u5305\u88e1\u7684\u88dd\u5099\u518d\u6309\u300c\u7a7f\u4e0a\u300d\uff08\u6216\u96d9\u64ca\uff09\uff1b\u9ede\u5de6\u908a\u6709\u88dd\u5099\u7684\u90e8\u4f4d\u518d\u6309\u300c\u5378\u4e0b\u300d\uff08\u6216\u96d9\u64ca\uff09\uff1b\u9ede\u5de6\u908a\u90e8\u4f4d\u4e5f\u6703\u53ea\u5217\u51fa\u90a3\u500b\u90e8\u4f4d\u7684\u88dd\u5099\u3002Enter \u4e5f\u53ef\u4ee5\u7a7f\u4e0a\u9078\u5230\u7684\u88dd\u5099\u3002\u53ea\u80fd\u5728\u5b89\u5168\u5340\u64cd\u4f5c\u3002</div></div></div>';
    
    var keep = []; try { ['.ag-grid', '.ag-right', '.ag-left'].forEach(function (q) { var e = div.querySelector(q); if (e) keep.push([q, e.scrollTop]); }); keep.push([null, div.scrollTop]); var pc = div.parentElement; if (pc) keep.push(['^', pc.scrollTop]); } catch (e) {}
    div.innerHTML = h;
    try { keep.forEach(function (k) { var e = k[0] === null ? div : k[0] === '^' ? div.parentElement : div.querySelector(k[0]); if (e && k[1]) e.scrollTop = k[1]; }); } catch (e) {}
    bindGuild(div);
    if (G.focusQ) { var qi = div.querySelector('[data-ag-q]'); if (qi) { qi.focus(); try { qi.setSelectionRange(qi.value.length, qi.value.length); } catch (e) {} } G.focusQ = false; }
  };
  var rerender = function () { var div = document.getElementById('interaction-content'); if (div && G.slot) render(div, G.slot); };
  var off = function (k) { if (!k) return; G.slotSel = null; try { allyUnequipItem(G.slot, k); } catch (e) {} };
  var wear = function (uid) { if (!uid) return; G.sel = null; G.pv = null; G.pvFor = null; try { allyEquipItem(G.slot, encodeURIComponent(String(uid))); } catch (e) {} };
  var bindGuild = function (div) {
    if (div.__agBound) return; div.__agBound = true;
    div.addEventListener('click', function (e) {
      if(W.GiranTraining&&W.GiranTraining.click(e,G.slot,div))return;
      if (!div.querySelector('.ag-wrap')) return;
      var t = e.target.closest('[data-ag-back],[data-ag-step],[data-ag-page],[data-ag-item],[data-ag-slot],[data-ag-wear],[data-ag-off]'); if (!t) return;
      if (t.hasAttribute('data-ag-back')) { try { closeAllyEquipmentManager(); } catch (er) {} return; }
      if (t.hasAttribute('data-ag-step')) { var al = (P().allies || []).filter(Boolean), i = al.findIndex(function (a) { return String(a._slot) === G.slot; }), n = al[(i + N(t.getAttribute('data-ag-step')) + al.length) % al.length]; if (n) openAllyEquipmentManager(n._slot); return; }
      if (t.hasAttribute('data-ag-page')) { G.page = N(t.getAttribute('data-ag-page')); rerender(); return; }
      if (t.hasAttribute('data-ag-wear')) { wear(G.sel); return; }
      if (t.hasAttribute('data-ag-off')) { off(t.getAttribute('data-ag-off')); return; }
      
      var key = t.hasAttribute('data-ag-item') ? 'i:' + t.getAttribute('data-ag-item') : 's:' + t.getAttribute('data-ag-slot'), now = Date.now(), dbl = G.lastKey === key && now - G.lastAt < 500;
      G.lastKey = dbl ? null : key; G.lastAt = now;
      var stamp = function () { if (G.lastKey === key) G.lastAt = Date.now(); };   
      if (t.hasAttribute('data-ag-item')) { if (dbl) { wear(t.getAttribute('data-ag-item')); return; } G.sel = t.getAttribute('data-ag-item'); G.slotSel = null; rerender(); stamp(); return; }
      if (t.hasAttribute('data-ag-slot')) {
        var k = t.getAttribute('data-ag-slot'), filled = t.classList.contains('is-filled') && t.closest('.ag-doll');
        if (dbl && filled) { off(k); return; }
        var g = groupOfKey(k); G.group = GROUPS.some(function (x) { return x[0] === g; }) ? g : 'all'; G.slotSel = filled ? k : null; rerender(); stamp();
      }
    });
    div.addEventListener('change', function (e) {
      if (!div.querySelector('.ag-wrap')) return;
      if (e.target.matches('[data-ag-ally]')) { openAllyEquipmentManager(e.target.value); return; }
      if (e.target.matches('[data-ag-group]')) { G.group = e.target.value; rerender(); }
    });
    div.addEventListener('input', function (e) { if (!div.querySelector('.ag-wrap') || !e.target.matches('[data-ag-q]')) return; G.q = e.target.value; G.focusQ = true; rerender(); });
    div.addEventListener('keydown', function (e) { if (!div.querySelector('.ag-wrap')) return; if (e.key === 'Enter' && G.sel && !e.target.matches('input,select')) { e.preventDefault(); wear(G.sel); } });
  };
  var hookGuild = function () {
    if (typeof W.renderAllyEquipmentManager !== 'function' || W.renderAllyEquipmentManager.__ag) return;
    W.renderAllyEquipmentManager = function (div, slotN) { try { render(div, slotN); } catch (e) { console.warn('[allygear]', e); } };
    W.renderAllyEquipmentManager.__ag = true;
    try { (0, eval)('renderAllyEquipmentManager = window.renderAllyEquipmentManager'); } catch (e) {}
  };
  hookGuild(); W.addEventListener('load', hookGuild);

  
  var PI = { slot: null, tab: 'ability', page: 0, timer: null, sig: '' };
  var allyOf = function (s) { var p = P(); return p ? (p.allies || []).filter(function (a) { return a && String(a._slot) === String(s); })[0] : null; };
  var buffRows = function (a) {
    var rows = [], seen = {}, add = function (name, sec, label, ic) { if (!name || seen[name]) return; seen[name] = 1; rows.push({ label: label || name, sec: Math.max(0, Math.ceil(N(sec))), icon: ic || name }); };
    var b = a.buffs || {};
    if (N(b.sk_greater_haste) > 0) add('\u52a0\u901f\u8853', b.sk_greater_haste, '\u5f37\u529b\u52a0\u901f\u8853');
    if (N(b.haste) > 0 || a._equipHaste || a._wpnHaste || a._mercPermanentPotions) add('\u52a0\u901f\u8853', b.haste, '\u52a0\u901f');
    if (N(b.brave) > 0) add('\u52c7\u6562\u85e5\u6c34', b.brave); if (N(b.blue) > 0) add('\u85cd\u8272\u85e5\u6c34', b.blue); if (N(b.cautious) > 0) add('\u614e\u91cd\u85e5\u6c34', b.cautious); if (N(b.elfcookie) > 0) add('\u7cbe\u9748\u9905\u4e7e', b.elfcookie);
    if (a._setPoly || (N(b.poly) > 0 && a.poly)) add('\u8b8a\u5f62\u8853', b.poly, '\u8b8a\u8eab');
    try { Object.keys(STATUS_ICON_SKILLS).forEach(function (id) { if (N(b[id]) > 0) add(STATUS_ICON_SKILLS[id], b[id], DB.skills[id] ? DB.skills[id].n : STATUS_ICON_SKILLS[id]); }); } catch (e) {}
    if(W.GiranPartyEffects)for(const r of GiranPartyEffects.current().rows){
      const active=r.members.get(a);if(!active||rows.some(row=>row.label===r.name||row.icon===STATUS_ICON_SKILLS[r.id]))continue;
      const d=r.id.startsWith('ttmi_food:')?DB.items[r.id.slice(10)]:null;
      const url=d&&typeof getIconUrl==='function'?getIconUrl(d):null;
      rows.push({label:r.name,sec:Number.isFinite(active.seconds)?active.seconds:0,icon:STATUS_ICON_SKILLS[r.id]||null,url});
    }
    return rows;
  };
  var debuffRows = function (a) { var out = [], st = a.statuses || {}; try { Object.keys(st).forEach(function (k) { var t = N(st[k]); if (t <= 0) return; out.push({ label: (typeof PLAYER_DEBUFF_NAME !== 'undefined' && PLAYER_DEBUFF_NAME[k]) || k, sec: Math.ceil(t / 10), icon: typeof PLAYER_DEBUFF_ICON !== 'undefined' ? PLAYER_DEBUFF_ICON[k] : null }); }); } catch (e) {} return out; };
  var iconsHtml = function (rows, empty) {
    if (!rows.length) return '<div class="ag-note">' + empty + '</div>';
    return '<div class="ag-icons">' + rows.map(function (r) { var t = r.label + (r.sec > 0 ? '\uff5c\u5269\u9918 ' + r.sec + ' \u79d2' : ''); return (r.icon||r.url) ? '<span class="status-icon" title="' + esc(t) + '"><img src="' + esc(r.url||('assets/state-icons/'+encodeURIComponent(r.icon)+'.jpg')) + '" alt="' + esc(r.label) + '"></span>' : '<span class="ag-tag" title="' + esc(t) + '">' + esc(r.label) + '</span>'; }).join('') + '</div>';
  };
  var pct = function (v) { return fmt(v) + '%'; }, sgn = function (v) { v = N(v); return (v > 0 ? '+' : '') + fmt(v); };
  var abilityHtml = function (a, includeBuffs = true) {
    var d = a.d || {}, cond = a._downed ? '\u5012\u5730' : (String(mapState.current || '').indexOf('town_') === 0 ? '\u5c31\u7dd2' : '\u6230\u9b25\u4e2d');
    var h = '<div class="ag-cap">Lv.' + (a.lv || 1) + ' · ' + cond + ' · HP ' + fmt(a === player ? a.hp : a.curHp) + ' / ' + fmt(a.mhp) + ' · MP ' + fmt(a.mp) + ' / ' + fmt(a.mmp) + ' · \u5373\u6642\u66f4\u65b0</div>';
    if (includeBuffs) h += '<h4>\u751f\u6548\u589e\u76ca</h4>' + iconsHtml(buffRows(a), '\u76ee\u524d\u6c92\u6709\u589e\u76ca');
    h += '<h4>\u7570\u5e38\u72c0\u614b</h4>' + iconsHtml(debuffRows(a), '\u76ee\u524d\u6c92\u6709\u7570\u5e38\u72c0\u614b');
    var six = [['\u529b\u91cf', d.str], ['\u654f\u6377', d.dex], ['\u9ad4\u8cea', d.con], ['\u667a\u529b', d.int], ['\u7cbe\u795e', d.wis], ['\u9b45\u529b', d.cha]];
    h += '<h4>\u89d2\u8272\u80fd\u529b</h4><div class="ag-six">' + six.map(function (x) { return '<span><b>' + x[0] + '</b>' + fmt(x[1]) + '</span>'; }).join('') + '</div>';
    var rows = [['\u8fd1\u8ddd\u96e2\u50b7\u5bb3', sgn(d.meleeDmg)], ['\u8fd1\u8ddd\u96e2\u547d\u4e2d', sgn(d.meleeHit)], ['\u8fd1\u8ddd\u96e2\u7206\u64ca\u7387', pct(d.meleeCrit)], ['\u8fd1\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3', pct(d.meleeCritDmg)],
      ['\u9060\u8ddd\u96e2\u50b7\u5bb3', sgn(d.rangedDmg)], ['\u9060\u8ddd\u96e2\u547d\u4e2d', sgn(d.rangedHit)], ['\u9060\u8ddd\u96e2\u7206\u64ca\u7387', pct(d.rangedCrit)], ['\u9060\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3', pct(d.rangedCritDmg)],
      ['\u9b54\u6cd5\u50b7\u5bb3', sgn(d.magicDmg)], ['\u9b54\u6cd5\u547d\u4e2d', sgn(d.magicHit)], ['\u984d\u5916\u9b54\u6cd5\u9ede\u6578', sgn(d.extraMp)], ['\u9b54\u6cd5\u7206\u64ca\u7387', pct(d.magicCrit)], ['\u9b54\u6cd5\u7206\u64ca\u50b7\u5bb3', pct(d.magicCritDmg)],
      ['AC', fmt(d.ac)], ['\u9b54\u6cd5\u9632\u79a6', fmt(d.mr)], ['\u50b7\u5bb3\u6e1b\u514d', fmt(d.dr)], ['\u8ff4\u907f\u7387', pct(Math.min(W.__afkEvadeCap || 100, typeof effResistPct === 'function' ? effResistPct(d.er) : N(d.er)))],
      ['HP \u6062\u5fa9\u91cf', fmt(d.hpR)], ['MP \u6062\u5fa9\u91cf', fmt(d.mpR)], ['MP \u6d88\u8017\u6e1b\u514d', pct(d.mpReduce)],
      ['\u7121\u5c6c\u6027\u6297\u6027', fmt(d.resNone)], ['\u706b\u5c6c\u6027\u6297\u6027', fmt(d.resFire)], ['\u6c34\u5c6c\u6027\u6297\u6027', fmt(d.resWater)], ['\u98a8\u5c6c\u6027\u6297\u6027', fmt(d.resWind)], ['\u5730\u5c6c\u6027\u6297\u6027', fmt(d.resEarth)]];
    h += '<div class="ag-stats">' + rows.map(function (r) { return '<div><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join('') + '</div>';
    return h;
  };
  var gearHtml = function (a, page = PI.page) {
    var d = a.d || {}, tier = Math.max(0, Math.min(3, N(d.loadTier)));
    var h = '<div class="ag-cap">\u8ca0\u91cd ' + (isFinite(d.weightCur) && isFinite(d.weightLimit) ? fmt(d.weightCur) + ' / ' + fmt(d.weightLimit) + ' · ' : '') + fmt(d.weightPct) + '%' + (tier >= 2 ? '\uff08\u4e00\u822c\u653b\u64ca\u8b8a\u6162\uff09' : '') + '\u3000\u9632\u79a6 AC ' + fmt(d.ac) + '</div>';
    var hint = a === player ? '\u53ef\u5728\u89d2\u8272\u624b\u518a\u7684\u7a7f\u6234\u9801\u8abf\u6574\u88dd\u5099\u3002' : '\u53ef\u5728\u50ad\u5175\u516c\u6703\u7ba1\u7406\u968a\u54e1\u88dd\u5099\u3002';
    return h + '<div class="ag-pi-doll">' + doll(a, page, 'view') + pager(page, 'data-pi-page') + '</div><div class="ag-note">' + hint + '</div>';
  };
  var box = function () {
    var el = document.getElementById('afk-pi'); if (el) return el;
    el = document.createElement('section'); el.id = 'afk-pi'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', '\u968a\u54e1\u72c0\u614b');
    el.innerHTML = '<header><b id="afk-pi-title"></b><button type="button" class="btn ag-btn" data-pi-close="1">\u95dc\u9589 \u2715</button></header><nav><button type="button" data-pi-tab="ability">\u80fd\u529b</button><button type="button" data-pi-tab="gear">\u88dd\u5099</button></nav><div id="afk-pi-body"></div>';
    document.body.appendChild(el);
    el.addEventListener('click', function (e) {
      var t = e.target.closest('[data-pi-close],[data-pi-tab],[data-pi-page]'); if (!t) return;
      if (t.hasAttribute('data-pi-close')) { closePI(); return; }
      if (t.hasAttribute('data-pi-tab')) { PI.tab = t.getAttribute('data-pi-tab'); PI.sig = ''; paintPI(); return; }
      if (t.hasAttribute('data-pi-page')) { PI.page = N(t.getAttribute('data-pi-page')); PI.sig = ''; paintPI(); }
    });
    return el;
  };
  var paintPI = function () {
    var el = document.getElementById('afk-pi'); if (!el || !PI.slot) return;
    var a = allyOf(PI.slot); if (!a) { el.querySelector('#afk-pi-body').innerHTML = '<div class="ag-note">\u9019\u540d\u968a\u54e1\u5df2\u7d93\u96e2\u968a\u3002</div>'; return; }
    var cn = (typeof CLAN_CLASS_NAMES !== 'undefined' && CLAN_CLASS_NAMES[a.cls]) || a.cls;
    el.querySelector('#afk-pi-title').textContent = (a._allyName || '\u968a\u54e1') + '\uff08' + cn + '\uff09';
    [].forEach.call(el.querySelectorAll('[data-pi-tab]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-pi-tab') === PI.tab)); });
    var html = PI.tab === 'gear' ? gearHtml(a) : abilityHtml(a);
    if (html !== PI.sig) { var body = el.querySelector('#afk-pi-body'), sc = body.scrollTop; body.innerHTML = html; body.scrollTop = sc; PI.sig = html; }
  };
  var openPI = function (slot) {
    if (document.body.classList.contains('giran-running') && W.GiranPanels?.inspectMember) {
      W.GiranPanels.inspectMember(slot);
      return;
    }
    PI.slot = String(slot); PI.sig = ''; PI.page = 0; var el = box(); el.classList.add('open');
    try { var sb = document.getElementById('squad-body'), r = sb && sb.getBoundingClientRect(); if (r && r.width && innerWidth > 760) { el.style.left = Math.max(8, Math.min(innerWidth - el.offsetWidth - 8, r.right + 8)) + 'px'; el.style.top = Math.max(8, Math.min(r.top, innerHeight - 700)) + 'px'; } else { el.style.left = ''; el.style.top = ''; } } catch (e) {}
    try { el.style.maxHeight = Math.max(240, innerHeight - el.getBoundingClientRect().top - 8) + 'px'; } catch (e) {}
    paintPI();
    if (!PI.timer) PI.timer = setInterval(function () { if (document.hidden) return; var el = document.getElementById('afk-pi'); if (!el || !el.classList.contains('open')) return; paintPI(); }, 1000);
  };
  var closePI = function () { var el = document.getElementById('afk-pi'); if (el) el.classList.remove('open'); PI.slot = null; if (PI.timer) { clearInterval(PI.timer); PI.timer = null; } };
  W.addEventListener('resize', function () { var el = document.getElementById('afk-pi'); if (!el || !el.classList.contains('open')) return; try { var t = el.getBoundingClientRect().top; if (t > innerHeight - 248) { el.style.top = Math.max(8, innerHeight - 700) + 'px'; t = el.getBoundingClientRect().top; } el.style.maxHeight = Math.max(240, innerHeight - t - 8) + 'px'; } catch (e) {} });
  document.addEventListener('click', function (e) {
    var card = e.target.closest && e.target.closest('#squad-tab-team .ally-compact-card'); if (!card) return;
    if (e.target.closest('button,select,input,a')) return;
    var hp = card.querySelector('[id^="squad-hp-"]'); if (!hp || /txt/.test(hp.id)) hp = card.querySelector('[id^="squad-hp-"]:not([id*="txt"])'); if (!hp) return;
    var s = hp.id.replace('squad-hp-', ''); if (PI.slot === s && document.getElementById('afk-pi') && document.getElementById('afk-pi').classList.contains('open')) { closePI(); return; } openPI(s);
  });

  
  var css = document.createElement('style');
  css.textContent = [
    '.ag-wrap{display:grid;grid-template-columns:minmax(220px,1fr) minmax(240px,1fr);gap:12px;align-items:start;color:#e2e8f0}',
    '@media(max-width:720px){.ag-wrap{grid-template-columns:1fr}}',
    '.ag-doll{position:relative;width:100%;aspect-ratio:1084/1447;border-radius:6px;overflow:hidden;background:#0b0a08}',
    '.ag-doll-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none}',
    '.ag-doll .ag-slot{position:absolute;z-index:2;display:flex;align-items:center;justify-content:center;padding:1%;border:0;background:transparent;transform:translate(-50%,-50%);cursor:pointer}',
    '.ag-doll .ag-slot img{width:82%;height:82%;object-fit:contain;filter:drop-shadow(0 2px 3px #000)}',
    '.ag-doll .ag-slot-lbl{position:absolute;left:0;right:0;bottom:-2px;text-align:center;font-size:10px;color:#d6cba8;text-shadow:0 1px 2px #000;pointer-events:none}',
    '.ag-doll .ag-slot:hover,.ag-doll .ag-slot:focus-visible{outline:2px solid #e8c36a;outline-offset:-2px}',
    '.ag-doll .equipment-slot-equipped{position:absolute;left:4%;top:3%;font:700 11px/1 serif;color:#fff;background:#1e40af;padding:1px 3px;border-radius:2px}',
    '.ag-doll .equipment-slot-enhance,.ag-doll .equipment-slot-count{position:absolute;right:4%;bottom:12%;color:#ffe07a;font-weight:800;font-size:11px;text-shadow:0 1px 2px #000}',
    '.ag-pages{display:flex;gap:6px;justify-content:center;margin-top:6px}.ag-page{flex:1;max-width:140px;padding:5px;border:1px solid #6b5a35;border-radius:4px;background:#1a1712;color:#e7d9b4}.ag-page[aria-pressed=true]{background:linear-gradient(#7c6940,#493d24);color:#fff3cf}',
    '.ag-right{display:flex;flex-direction:column;gap:8px;min-width:0}.ag-head{display:flex;justify-content:space-between;align-items:center}.ag-head b{font-size:18px;color:#fde68a}',
    '.ag-btn{padding:4px 12px;font-size:13px}.ag-pick{display:flex;gap:6px}.ag-pick select{flex:1;min-width:0;background:#0f172a;border:1px solid #475569;color:#e2e8f0;border-radius:4px;padding:4px}',
    '.ag-sub{color:#fcd34d;font-weight:700}.ag-filter{display:flex;gap:6px}.ag-filter select,.ag-filter input{background:#0f172a;border:1px solid #475569;color:#e2e8f0;border-radius:4px;padding:4px 6px}.ag-filter input{flex:1;min-width:0}',
    '.ag-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px;max-height:320px;overflow-y:auto;padding:2px;-webkit-overflow-scrolling:touch}',
    '.ag-item{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px;border:1px solid #3f3a2e;border-radius:4px;background:#161411;color:#e5e7eb;font-size:11px;line-height:1.25;text-align:center;cursor:pointer}',
    '.ag-item img{width:40px;height:40px;object-fit:contain}.ag-item i{position:absolute;right:4px;top:30px;font-style:normal;font-weight:800;color:#fcd34d;font-size:11px;text-shadow:0 1px 2px #000}',
    '.ag-item span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-all}.ag-item.sel{border-color:#e8c36a;box-shadow:inset 0 0 0 1px #e8c36a;background:#2a2213}',
    '.ag-pv{border:1px solid #3f3a2e;border-radius:4px;background:#100f0d;padding:8px;min-height:80px}.ag-pv-h{color:#fde68a;font-weight:700;margin-bottom:4px}.ag-wear{margin-top:6px}',
    '.ag-diff{width:100%;font-size:12px;border-collapse:collapse}.ag-diff td{padding:2px 4px;border-bottom:1px solid #2a2620}.ag-diff td:nth-child(2),.ag-diff td:nth-child(4){text-align:right}.ag-diff .up{color:#86efac}.ag-diff .dn{color:#fca5a5}',
    '.ag-note,.ag-hint,.ag-empty{color:#94a3b8;font-size:12px}.ag-empty{grid-column:1/-1;padding:8px}',
    '#afk-pi{position:fixed;z-index:80;top:70px;left:max(8px,calc(50% - 560px));width:min(420px,calc(100vw - 16px));max-height:calc(100vh - 90px);display:none;flex-direction:column;background:#141210;border:2px solid #6b5a35;border-radius:8px;box-shadow:0 18px 40px #000c;color:#e2e8f0}',
    '#afk-pi.open{display:flex}#afk-pi header{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-bottom:1px solid #3f3a2e}#afk-pi header b{font-size:17px;color:#fde68a}',
    '#afk-pi nav{display:flex;gap:6px;padding:8px 10px}#afk-pi nav button{flex:1;padding:6px;border:1px solid #6b5a35;border-radius:4px;background:#1a1712;color:#e7d9b4}#afk-pi nav button[aria-pressed=true]{background:linear-gradient(#7c6940,#493d24);color:#fff3cf}',
    '#afk-pi-body{flex:1;min-height:0;overflow-y:auto;padding:0 10px 10px;-webkit-overflow-scrolling:touch}#afk-pi h4{margin:10px 0 4px;color:#fcd34d;font-weight:700;font-size:14px}',
    '.ag-cap{color:#94a3b8;font-size:12px;margin:2px 0 4px}.ag-icons{display:flex;flex-wrap:wrap;gap:4px}.ag-icons .status-icon{width:32px;height:32px;display:inline-block;border:1px solid #475569;border-radius:3px;overflow:hidden}.ag-icons .status-icon img{width:100%;height:100%}',
    '.ag-tag{display:inline-block;padding:2px 6px;border:1px solid #7f1d1d;border-radius:3px;background:#3f1d1d;color:#fca5a5;font-size:12px}',
    '.ag-six{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}.ag-six span{display:flex;justify-content:space-between;padding:3px 6px;background:#1c1915;border:1px solid #2f2a22;border-radius:3px;font-size:13px}.ag-six b{color:#cbd5e1;font-weight:600;margin-right:6px}',
    '.ag-stats{display:grid;grid-template-columns:1fr 1fr;gap:3px;margin-top:6px}.ag-stats div{display:flex;justify-content:space-between;gap:6px;padding:3px 6px;background:#1c1915;border:1px solid #2f2a22;border-radius:3px;font-size:12px}.ag-stats b{color:#fde68a;font-weight:600}',
    '.ag-pi-doll{max-width:330px;margin:0 auto}',
    '#squad-tab-team .ally-compact-card{cursor:pointer}#squad-tab-team .ally-compact-card:hover{border-color:#a8894c}'
  ].join('\n');
  document.head.appendChild(css);

  W.__afkAllyGear = { render: render, openPI: openPI, closePI: closePI, preview: preview, doll: doll, abilityHtml, gearHtml };
})();

}catch(e){try{console.error("[pack] afk-allygear.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, L = W.__afkLore, K = W.__afkNpcKit;
  if (!L || !K || typeof DB === 'undefined') return;
  var MAP = 'afk_raid', MAP_N = '\u8a0e\u4f10\u7684\u6230\u5834', TOWN = 'town_giran', NPC_ID = 'afk_npc_raid', NPC_N = '\u6b21\u5143\u8a0e\u4f10\u968a\u9577 \u8587\u62c9';
  var BOSS = 'afk_raid_boss', BOSS_N = '\u6b21\u5143\u7684\u541e\u566c\u8005', PROTO = '\u5df4\u98a8\u7279';
  var LV_MIN = 80, FIGHT_MS = 5 * 60 * 1000;
  var TIERS = [1e8, 1e9, 5e9, 2e10, 1e11];
  var REWARD = [null, { bd: 300, dia: 50 }, { bd: 800, dia: 150 }, { bd: 1500, dia: 300 }, { bd: 3000, dia: 600 }, { bd: 5000, dia: 1000 }];
  var CLSN = { royal: '\u738b\u65cf', knight: '\u9a0e\u58eb', elf: '\u5996\u7cbe', mage: '\u6cd5\u5e2b', dark: '\u9ed1\u6697\u5996\u7cbe', dragon: '\u9f8d\u9a0e\u58eb', illusion: '\u5e7b\u8853\u58eb', warrior: '\u6230\u58eb' };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = K.esc, sys = L.sys, clog = L.clog;
  var fmt = function (n) { return Math.floor(Number(n) || 0).toLocaleString(); };
  var big = function (n) { n = Number(n) || 0; return n >= 1e8 ? (Math.floor(n / 1e6) / 100) + ' \u5104' : n >= 1e4 ? (Math.floor(n / 100) / 100) + ' \u842c' : fmt(n); };
  var mmss = function (ms) { var s = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s / 60); s %= 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; };
  var HB = function () { return W.AFK_HEARTBEAT && W.AFK_HEARTBEAT.api && W.AFK_HEARTBEAT.api() ? W.AFK_HEARTBEAT : null; };
  var req = function (path, extra) {
    var H = HB(); if (!H) return Promise.reject(new Error('\u65c5\u4eba\u4f3a\u670d\u5668\u9084\u6c92\u958b\u901a\uff0c\u66ab\u6642\u4e0d\u80fd\u53c3\u52a0\u591a\u4eba\u8a0e\u4f10\u3002'));
    return H.ensureId().then(function (id) {
      return fetch(H.api() + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ uid: id.uid, token: id.token }, extra || {})) });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (r.status === 404 && !d.error) throw new Error('\u4f3a\u670d\u5668\u9084\u6c92\u66f4\u65b0\u5230\u6709\u591a\u4eba\u8a0e\u4f10\uff0c\u8acb\u544a\u8a34\u7ba1\u7406\u54e1\u3002');
        if (!r.ok) { var e = new Error(d.error || ('\u9023\u7dda\u5931\u6557\uff08' + r.status + '\uff09')); e.status = r.status; throw e; }
        return d;
      });
    });
  };

  
  var protoId = function () { for (var k in DB.mobs) if (DB.mobs[k] && DB.mobs[k].n === PROTO) return k; return null; };
  (function () {
    var pk = protoId(), base = pk ? JSON.parse(JSON.stringify(DB.mobs[pk])) : {};
    ['n', 'afkTtmi', 'hard', 'img', 'transformTo', 'regenHp', 'regenFix', 'regenEvery'].forEach(function (k) { delete base[k]; });
    L.addMob(BOSS, Object.assign(base, { n: BOSS_N, boss: true, s: 'L', race: '\u60e1\u9b54', e: 'none', lv: 100, hp: 2e12, ac: -80, mr: 100, exp: 0, goldMin: 0, goldMax: 0, noGold: true, beh: '\u4e3b\u52d5', afkRaid: true }), PROTO);
    try { var alias = (0, eval)('MOB_ANIM_ALIAS'), names = (0, eval)('MOB_ANIM_NAMES'); if (alias) alias[BOSS_N] = PROTO; if (names && names.add) names.add(BOSS_N); } catch (e) {}
    if (pk && DB.mobs[pk].img) DB.mobs[BOSS].img = DB.mobs[pk].img;
    DB.maps[MAP] = [BOSS];
    try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
    try { SPECIAL_AREA_BG[MAP] = 'assets/area/1920x1080/rift_endless.jpg'; } catch (e) {}
    try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = MAP_N; } catch (e) {}
    try { if (typeof MAP_DESC !== 'undefined') MAP_DESC[MAP] = '\u6b21\u5143\u7684\u88c2\u53e3\u5728\u9019\u88e1\u5f35\u958b\u3002\u541e\u566c\u8005\u6253\u4e0d\u6b7b\uff0c\u53ea\u80fd\u5728\u6642\u9593\u5167\u76e1\u91cf\u524a\u4e0b\u7260\u7684\u529b\u91cf\u3002'; } catch (e) {}
  })();
  var here = function () { return typeof mapState !== 'undefined' && mapState.current === MAP; };

  
  var store = function () { var p = P(); if (!p) return null; if (!p.afkRaid || typeof p.afkRaid !== 'object') p.afkRaid = {}; return p.afkRaid; };
  var run = function () { var s = store(); return s && s.run && !s.run.done ? s.run : null; };
  var bosses = function () { return (mapState.mobs || []).filter(function (m) { return m && m.afkRaid; }); };
  var dealt = function () { return bosses().reduce(function (s, m) { return s + Math.max(0, (Number(m.hp) || 0) - Math.max(0, Number(m.curHp) || 0)); }, 0); };

  var showBattle = function () {
    try {
      var mapPanel = document.getElementById('town-view').parentElement;
      document.getElementById('battle-view').classList.remove('hidden');
      document.getElementById('combat-log-panel').classList.remove('hidden');
      document.getElementById('town-view').classList.add('hidden');
      document.getElementById('town-view').classList.remove('flex');
      mapPanel.classList.remove('flex-1', 'overflow-hidden');
    } catch (e) {}
    try { if (typeof applyAreaBackground === 'function') applyAreaBackground(); } catch (e) {}
    try { renderMobs(); syncMapSelectors(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
  };
  var placeBoss = function () {
    var p = P(), base = JSON.parse(JSON.stringify(DB.mobs[BOSS])), lv = Math.max(LV_MIN, Number(p && p.lv) || LV_MIN), k = lv / 100;
    base.lv = lv;
    if (Array.isArray(base.dmg)) base.dmg = [base.dmg[0], Math.max(2, Math.round(base.dmg[1] * k * 1.2))];
    base.hit = Math.round((base.hit || 60) * k * 1.2); base.db = Math.round((base.db || 0) * k);
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null];
    L.boss.place(2, base, { mobId: BOSS, afkRaid: true });
    try { mapState.targetIdx = 2; } catch (e) {}
  };
  var enter = function (info) {
    var p = P(), s = store(); if (!p || !s) return;
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    try { if (typeof closeTownFloatWindow === 'function') closeTownFloatWindow(); } catch (e) {}
    s.run = { cycle: info.cycle, party: info.party, seat: info.seat, members: info.members || [], start: Date.now(), until: Date.now() + FIGHT_MS, dmg: 0, done: false };
    mapState.current = MAP; p.lastBattleMap = MAP; mapState.forceBoss = false;
    placeBoss();
    sys('<span class="font-bold" style="color:#c4b5fd">\u2694\ufe0f \u591a\u4eba\u8a0e\u4f10\u958b\u59cb\uff01\u7b2c ' + info.party + ' \u968a\u30025 \u5206\u9418\u5167\u76e1\u91cf\u524a\u4e0b\u300c' + BOSS_N + '\u300d\u7684\u529b\u91cf\uff0c\u968a\u53cb\u7684\u50b7\u5bb3\u6703\u4e00\u8d77\u7b97\u3002</span>');
    try { if (typeof _vfxClearAll === 'function') _vfxClearAll(); } catch (e) {}
    showBattle(); hud();
  };
  var finish = function (why) {
    var r = run(); if (!r) return;
    if (here()) r.dmg = Math.max(r.dmg || 0, dealt());
    r.done = true; r.why = why;
    var p = P(), s = store();
    sys('<span class="font-bold" style="color:#c4b5fd">\u2694\ufe0f \u8a0e\u4f10\u7d50\u675f\uff08' + (why === 'time' ? '\u6642\u9593\u5230' : why === 'dead' ? '\u4f60\u5012\u4e0b\u4e86' : '\u96e2\u958b\u6230\u5834') + '\uff09\uff1a\u4f60\u524a\u4e0b\u4e86 ' + big(r.dmg) + '\u3002\u6b63\u5728\u56de\u5831\u7d66\u8a0e\u4f10\u968a\u2026\u2026</span>');
    report(r);
    if (here()) { try { if (p && !p.dead) { setMapSelectors(TOWN); changeMap(true); } } catch (e) {} }
    hud(); try { saveGame(); } catch (e) {}
  };
  var report = function (r) {
    if (r.reported) return;
    req('/raid/report', { cycle: r.cycle, dmg: Math.floor(r.dmg || 0) }).then(function () {
      r.reported = true; sys('<span style="color:#c4b5fd">\u50b7\u5bb3\u5df2\u56de\u5831\u3002\u4eca\u5929 20:00 \u7d50\u7b97\u5f8c\uff0c\u56de\u5947\u5ca9\u627e\u8587\u62c9\u9818\u734e\u52f5\u3002</span>'); try { saveGame(); } catch (e) {}
    }).catch(function (e) {
      if (e.status === 409) { r.reported = true; return; }
      if (e.status === 410) { r.reported = true; sys('<span class="text-rose-300">\u56de\u5831\u5931\u6557\uff1a' + esc(e.message) + '</span>'); return; }
      sys('<span class="text-rose-300">\u56de\u5831\u5931\u6557\uff08' + esc(e.message) + '\uff09\uff0c\u7a0d\u5f8c\u6703\u81ea\u52d5\u518d\u8a66\u3002</span>');
    });
  };
  
  setInterval(function () { try { var s = store(); if (s && s.run && s.run.done && !s.run.reported && Date.now() - s.run.start < 30 * 60000) report(s.run); } catch (e) {} }, 60000);

  
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) { if (here()) return; return oSpawn.apply(this, arguments); };   
    try { (0, eval)('spawnMob = window.spawnMob'); } catch (e) {}
  }
  var lastFlavor = 0;
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var r0 = oTick.apply(this, arguments);
      try {
        var r = run(), p = P();
        if (r && p) {
          if (!here()) finish('leave');
          else {
            if (!bosses().some(function (m) { return !m._dead && m.curHp > 0; })) { r.dmg = Math.max(r.dmg || 0, dealt()); placeBoss(); }
            r.dmg = Math.max(r.dmg || 0, dealt());
            if (p.dead) finish('dead');
            else if (Date.now() >= r.until) finish('time');
            else if (Date.now() - lastFlavor > 12000) { lastFlavor = Date.now(); flavor(r); }
          }
        }
        if (Date.now() - (hud.at || 0) > 1000) hud();
      } catch (e) {}
      return r0;
    };
  }
  var mates = function (r) { return (r.members || []).filter(function (m) { return !m.me; }); };
  var flavor = function (r) {
    var ms = mates(r); if (!ms.length) return;
    var m = ms[Math.floor(Math.random() * ms.length)];
    var acts = ['\u885d\u4e0a\u524d\u65ac\u4e86\u541e\u566c\u8005\u4e00\u5200', '\u653e\u51fa\u4e00\u9053\u5f37\u529b\u9b54\u6cd5', '\u66ff\u968a\u4f0d\u64cb\u4e0b\u541e\u566c\u8005\u7684\u91cd\u64ca', '\u5c0d\u541e\u566c\u8005\u7684\u5f31\u9ede\u9023\u7e8c\u731b\u653b', '\u9ad8\u558a\u300c\u518d\u6490\u4e00\u4e0b\uff01\u300d'];
    clog('<span style="color:#a5b4fc">\u3010\u968a\u53cb\u3011' + esc(m.name) + '\uff08' + esc(CLSN[m.cls] || m.cls) + ' Lv' + esc(m.lv) + '\uff09' + acts[Math.floor(Math.random() * acts.length)] + '\u3002</span>');
  };
  
  var hud = function () {
    hud.at = Date.now();
    var box = document.getElementById('afk-raid-hud'), r = run();
    if (!r || !here()) { if (box) box.remove(); return; }
    var bv = document.getElementById('battle-view'); if (!bv) return;
    if (!box) { box = document.createElement('div'); box.id = 'afk-raid-hud'; box.style.cssText = 'position:absolute;top:8px;right:8px;z-index:30;min-width:200px;max-width:46%;background:rgba(15,10,30,.82);border:1px solid #7c3aed;border-radius:10px;padding:8px 10px;color:#e2e8f0;font-size:13px;line-height:1.5;pointer-events:none'; if (getComputedStyle(bv).position === 'static') bv.style.position = 'relative'; bv.appendChild(box); }
    var el = Math.min(1, (Date.now() - r.start) / FIGHT_MS), rows = [], seats = [0, 1, 2];
    var bySeat = {}; (r.members || []).forEach(function (m) { bySeat[m.seat] = m; });
    seats.forEach(function (i) {
      var m = bySeat[i];
      if (!m) { rows.push('<div style="color:#94a3b8">\u25cb \u7b49\u5f85\u4e4b\u5f8c\u9032\u5834\u7684\u65c5\u4eba</div>'); return; }
      var d = m.me ? r.dmg : (m.dmg != null ? m.dmg * el : null);
      rows.push('<div>' + (m.me ? '\u2605 ' : '\u25cf ') + '<b style="color:' + (m.me ? '#fde68a' : '#c4b5fd') + '">' + esc(m.me ? '\u4f60' : m.name) + '</b> <span style="color:#94a3b8">' + esc(CLSN[m.cls] || '') + ' Lv' + esc(m.lv) + '</span><span style="float:right;margin-left:10px">' + (d == null ? '\u596e\u6230\u4e2d' : big(d)) + '</span></div>');
    });
    box.innerHTML = '<div style="color:#c4b5fd;font-weight:700">\u2694\ufe0f \u591a\u4eba\u8a0e\u4f10\u30fb\u7b2c ' + esc(r.party) + ' \u968a <span style="float:right;color:#fde68a">' + mmss(r.until - Date.now()) + '</span></div>' + rows.join('');
  };
  
  if (typeof W.loadGame === 'function') {
    var oLoad = W.loadGame;
    W.loadGame = function () {
      var r0 = oLoad.apply(this, arguments);
      try { var r = run(); if (r) setTimeout(function () { finish(Date.now() >= r.until ? 'time' : 'leave'); }, 500); else if (here()) { setMapSelectors(TOWN); changeMap(true); } } catch (e) {}
      return r0;
    };
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  }

  
  var st = { data: null, err: '', busy: false };
  var tierTxt = function (t) { var R = REWARD[t]; return t ? '\u7b49\u7d1a ' + t + '\uff08\u8840\u9f8d\u947d ' + fmt(R.bd) + '\u3001\u9f8d\u4e4b\u947d\u77f3 ' + fmt(R.dia) + '\uff09' : '\u6c92\u6709\u9054\u5230\u734e\u52f5\u9580\u6abb'; };
  var grant = function (t) {
    var R = REWARD[t]; if (!R) return;
    try { gainItem('afk_blood_dia', R.bd, true, true); } catch (e) {}
    try { if (typeof W.pandoraAdjustSharedDiamonds === 'function') W.pandoraAdjustSharedDiamonds(R.dia); } catch (e) {}
    sys('<span class="font-bold" style="color:#fde68a">\ud83c\udf81 \u591a\u4eba\u8a0e\u4f10\u734e\u52f5 ' + tierTxt(t) + '</span>');
    try { saveGame(); } catch (e) {}
  };
  var refresh = function (div) {
    st.busy = true; paint(div);
    req('/raid/status').then(function (d) { st.data = d; st.err = ''; }).catch(function (e) { st.err = e.message; }).then(function () { st.busy = false; paint(div); });
  };
  var memberRows = function (ms) {
    return '<table style="width:100%;border-collapse:collapse;font-size:13px">' + [0, 1, 2].map(function (i) {
      var m = (ms || []).find(function (x) { return x.seat === i; });
      return '<tr style="border-bottom:1px solid #334155"><td style="padding:3px 4px">' + (i + 1) + '</td><td>' + (m ? (m.me ? '<b style="color:#fde68a">\u4f60</b>' : esc(m.name)) + ' <span style="color:#94a3b8">' + esc(CLSN[m.cls] || '') + ' Lv' + esc(m.lv) + '</span>' : '<span style="color:#94a3b8">\u9084\u6c92\u6709\u4eba</span>') + '</td><td style="text-align:right">' + (m ? (m.dmg == null ? '<span style="color:#94a3b8">\u6253\u5b8c\u9084\u6c92\u56de\u5831</span>' : big(m.dmg)) : '') + '</td></tr>';
    }).join('') + '</table>';
  };
  var paint = function (div) {
    if (!div) return; K.css();
    var p = P(), d = st.data, h = '<div class="afk-ax"><p class="ax-lore">\u300c\u6b21\u5143\u7684\u541e\u566c\u8005\u6253\u4e0d\u6b7b\u3002\u6211\u5011\u80fd\u505a\u7684\uff0c\u5c31\u662f\u8f2a\u6d41\u4e0a\u53bb\uff0c\u628a\u7260\u7684\u529b\u91cf\u4e00\u9ede\u4e00\u9ede\u524a\u4e0b\u4f86\u3002\u300d</p>';
    h += '<div class="ax-h">\u898f\u5247</div><ul style="margin:0 0 6px;padding-left:18px;font-size:13px">'
      + '<li>\u6bcf\u5929 20:00 \u5230\u9694\u5929 20:00 \u662f\u4e00\u671f\uff0c\u6bcf\u671f\u6bcf\u500b\u89d2\u8272\u9032\u5834\u4e00\u6b21\uff08Lv' + LV_MIN + ' \u4ee5\u4e0a\uff09\u3002</li>'
      + '<li>\u7167\u9032\u5834\u9806\u5e8f\u6bcf 3 \u4eba\u4e00\u968a\uff1a\u5148\u6253\u5b8c\u7684\u968a\u53cb\uff0c\u4f60\u6703\u770b\u5230\u4ed6\u7684\u50b7\u5bb3\uff1b\u4e4b\u5f8c\u9032\u5834\u7684\u968a\u53cb\uff0c\u4e5f\u6703\u770b\u5230\u4f60\u3002</li>'
      + '<li>\u6bcf\u5834 5 \u5206\u9418\uff0c\u8a18\u4f60\u9019\u4e00\u5834\u524a\u4e0b\u7684\u8840\u91cf\uff08\u50ad\u5175\u3001\u53ec\u559a\u7269\u90fd\u7b97\uff09\u3002\u5012\u4e0b\u6216\u96e2\u958b\u6230\u5834\u5c31\u63d0\u65e9\u7d50\u675f\u3002</li>'
      + '<li>20:00 \u7d50\u7b97\uff1a\u5168\u968a\u50b7\u5bb3\u52a0\u7e3d\uff0c\u5230 1 \u5104\uff0f10 \u5104\uff0f50 \u5104\uff0f200 \u5104\uff0f1,000 \u5104\uff1d\u734e\u52f5\u7b49\u7d1a 1\uff5e5\uff0c\u540c\u968a\u6bcf\u4eba\u62ff\u4e00\u6a23\u7684\u734e\u52f5\u3002</li></ul>';
    if (st.err) h += '<p style="color:#fca5a5">' + esc(st.err) + '</p>';
    if (st.busy && !d) h += '<p>\u8b80\u53d6\u4e2d\u2026\u2026</p>';
    if (d) {
      var left = d.endsAt - d.serverTime;
      h += '<div class="ax-h">\u9019\u4e00\u671f\uff08' + esc(d.cycle) + '\uff0c\u8ddd\u96e2\u7d50\u7b97 ' + Math.floor(left / 3600000) + ' \u5c0f\u6642 ' + Math.floor(left % 3600000 / 60000) + ' \u5206\uff09</div>';
      if (d.entered) h += '<p>\u4f60\u5728\u7b2c <b>' + d.party + '</b> \u968a\u3002</p>' + memberRows(d.members);
      else {
        var why = !p ? '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002' : (Number(p.lv) || 1) < LV_MIN ? '\u9700\u8981 Lv' + LV_MIN + '\u3002' : p.classicMode ? '\u7d93\u5178\u6a21\u5f0f\u4e0d\u80fd\u53c3\u52a0\u3002' : p.dead ? '\u5148\u5fa9\u6d3b\u518d\u9032\u5834\u3002' : run() ? '\u4f60\u6b63\u5728\u6230\u5834\u4e0a\u3002' : '';
        h += '<p>' + (d.waiting ? '\u76ee\u524d\u6709\u4e00\u968a\u9084\u5dee ' + (3 - d.waiting) + ' \u4eba\uff0c\u4f60\u9032\u5834\u6703\u52a0\u5165\u90a3\u4e00\u968a\u3002' : '\u4f60\u9032\u5834\u6703\u958b\u4e00\u652f\u65b0\u968a\u4f0d\u3002') + '</p>'
          + '<p><button type="button" data-raid="enter"' + (why || st.busy ? ' disabled' : '') + '>\u2694\ufe0f \u9032\u5834\u8a0e\u4f10</button>' + (why ? ' <span style="color:#fca5a5">' + esc(why) + '</span>' : '') + '</p>';
      }
      if (d.last) {
        h += '<div class="ax-h">\u4e0a\u4e00\u671f\uff08' + esc(d.last.cycle) + '\uff09</div>' + memberRows(d.last.members) + '<p>\u5168\u968a\u5408\u8a08 <b>' + big(d.last.total) + '</b>\uff1a' + (d.last.reported ? tierTxt(d.last.tier) : '\u4f60\u90a3\u4e00\u6b21\u6c92\u6709\u56de\u5831\u50b7\u5bb3\uff0c\u6c92\u6709\u734e\u52f5') + '</p>';
        if (d.last.reported && d.last.tier && !d.last.claimed) h += '<p><button type="button" data-raid="claim" data-cycle="' + esc(d.last.cycle) + '"' + (st.busy ? ' disabled' : '') + '>\ud83c\udf81 \u9818\u53d6\u734e\u52f5</button></p>';
        else if (d.last.claimed) h += '<p style="color:#94a3b8">\u5df2\u7d93\u9818\u904e\u4e86\u3002</p>';
      }
    }
    h += '<p><button type="button" data-raid="refresh"' + (st.busy ? ' disabled' : '') + '>\u91cd\u65b0\u6574\u7406</button></p></div>';
    div.innerHTML = h;
    div.onclick = function (e) {
      var b = e.target.closest('[data-raid]'); if (!b || b.disabled) return;
      var a = b.getAttribute('data-raid'), p = P();
      if (a === 'refresh') refresh(div);
      else if (a === 'enter') {
        if (!p) return;
        if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(MAP)) return;
        st.busy = true; paint(div);
        req('/raid/enter', { name: String(p.name || '\u65c5\u4eba').slice(0, 12), cls: CLSN[p.cls] ? p.cls : 'knight', lv: Math.max(1, Math.min(999, Math.floor(Number(p.lv) || 1))) })
          .then(function (info) { st.busy = false; enter(info); })
          .catch(function (er) { st.busy = false; st.err = er.message; paint(div); });
      } else if (a === 'claim') {
        st.busy = true; paint(div);
        req('/raid/claim', { cycle: b.getAttribute('data-cycle') }).then(function (r) { grant(r.tier); }).catch(function (er) { st.err = er.message; }).then(function () { st.busy = false; refresh(div); });
      }
    };
  };
  
  var BUILDING = true;
  
  var wasRun = false;
  setInterval(function () {
    try {
      var A = W.__afkWorldBoss, B = W.__afkWbRaid, now = !!((A && A.run && A.run()) || (B && B.run && B.run()));
      if (now && !wasRun && document.body.dataset.giranPane === 'room' && W.GiranUI && W.GiranUI.pane) W.GiranUI.pane(null);
      wasRun = now;
    } catch (e) {}
  }, 400);
  W.__afkRaid = { enter: enter, finish: finish, run: run, TIERS: TIERS, REWARD: REWARD, MAP: MAP, BOSS: BOSS };
  try { console.log('[AFK-raid] \u5df2\u555f\u7528\uff1a\u591a\u4eba\u8a0e\u4f10'); } catch (e) {}
})();






(function () {
  'use strict';
  var W = window, D = document;
  var mob = function () { try { return (W.matchMedia && W.matchMedia('(pointer:coarse)').matches) || Math.min(W.innerWidth, screen.width || 9999) <= 820; } catch (e) { return false; } };
  var css = function () {
    if (D.getElementById('afk-ovsafe-css')) return;
    var s = D.createElement('style'); s.id = 'afk-ovsafe-css';
    s.textContent = '.afk-ovsafe{box-sizing:border-box!important;padding-top:max(10px,env(safe-area-inset-top,0px))!important;padding-bottom:max(10px,env(safe-area-inset-bottom,0px))!important;padding-left:max(8px,env(safe-area-inset-left,0px))!important;padding-right:max(8px,env(safe-area-inset-right,0px))!important}'
      + '.afk-ovsafe>.afk-ovsafe-card{max-height:100%!important;min-height:0}';
    (D.head || D.documentElement).appendChild(s);
  };
  var covers = function (el, cs) {
    if (cs.position !== 'fixed' || cs.display === 'none') return false;
    var r = el.getBoundingClientRect(); if (r.width < W.innerWidth * 0.9 || r.height < W.innerHeight * 0.9) return false;
    return cs.display === 'flex' && (cs.alignItems === 'center' || cs.alignItems === 'safe center');
  };
  var fix = function (el) {
    try {
      if (!el || el.nodeType !== 1 || el.classList.contains('afk-ovsafe') || el.id === 'afk-lobby-win') return;
      var cs = getComputedStyle(el); if (!covers(el, cs)) return;
      var card = null; for (var i = 0; i < el.children.length; i++) { var c = el.children[i], cc = getComputedStyle(c); if (cc.display !== 'none' && cc.position !== 'absolute' && cc.position !== 'fixed') { card = c; break; } }
      if (!card) return;
      css(); el.classList.add('afk-ovsafe'); card.classList.add('afk-ovsafe-card');
      var k = getComputedStyle(card); if (k.overflowY === 'visible' && k.display !== 'flex') card.style.overflowY = 'auto';
    } catch (e) {}
  };
  var scan = function () { if (!mob()) return; var b = D.body; if (!b) return; for (var i = 0; i < b.children.length; i++) fix(b.children[i]); };
  var start = function () {
    try {
      var pend = false, mo = new MutationObserver(function () { if (pend) return; pend = true; requestAnimationFrame(function () { pend = false; scan(); }); });
      mo.observe(D.body, { childList: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
      scan(); setInterval(scan, 1000);   
    } catch (e) {}
  };
  if (D.body) start(); else D.addEventListener('DOMContentLoaded', start);
  D.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    try {
      var list = D.querySelectorAll('.afk-ovsafe'), top = null, z = -1;
      for (var i = 0; i < list.length; i++) { var cs = getComputedStyle(list[i]); if (cs.display === 'none' || cs.visibility === 'hidden') continue; var zi = Number(cs.zIndex) || 0; if (zi >= z) { z = zi; top = list[i]; } }
      if (!top) return;
      var bs = top.querySelectorAll('button,[role=button]');
      for (var j = 0; j < bs.length; j++) { var t = (bs[j].textContent || '') + (bs[j].getAttribute('aria-label') || ''); if (/^\s*(\u95dc\u9589|\u53d6\u6d88|\u2715|×|X|\u8fd4\u56de)/.test(t) || /\u95dc\u9589/.test(bs[j].getAttribute('aria-label') || '')) { bs[j].click(); e.stopPropagation(); return; } }
    } catch (er) {}
  }, true);
})();

}catch(e){try{console.error("[pack] afk-raid.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
