 
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'bosswatch', name: '\u982d\u76ee\u5361\u4f4f\u4fdd\u96aa', group: '\u7cfb\u7d71\u8207\u5176\u4ed6',
    desc: '\u982d\u76ee HP \u6b78\u96f6\u537b\u6c92\u5012\u4e0b\u6642\u81ea\u52d5\u7d50\u7b97\u64ca\u6bba\uff1b\u904e\u671f\u7684\u514d\u75ab\u5c4f\u969c\u5361\u4f4f\u6642\u81ea\u52d5\u6e05\u6389\uff1b\u8981\u6253\u5012\u738b\u624d\u6703\u524d\u9032\u7684\u526f\u672c\u88e1\uff0c\u738b\u4e0d\u80fd\u88ab\u8ff7\u9b45' });
  var on = function () { return !T || T.enabled('bosswatch'); };
  var P0 = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var CFG = { zombieTicks: 30, retryTicks: 100, stallTicks: 600, maxWall: 3000 };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : null; };
  var tk = function () { var s = S(); return (s && Number(s.ticks)) || 0; };
  var LOG = [];
  var note = function (msg) { LOG.push([tk(), msg]); if (LOG.length > 50) LOG.shift(); try { console.warn('[AFK-bosswatch] ' + msg); } catch (e) {} };

  var skipMap = function (cur) {
    if (!cur || /^town_/.test(cur) || cur === 'training') return true;
    try { if (typeof isSiegeArea === 'function' && isSiegeArea(cur)) return true; } catch (e) {}
    return false;
  };
  var watched = function (m) {
    if (!m || m._dead || typeof m !== 'object') return false;
    if (!(m.boss || m._afkTrLayer)) return false;
    if (m.race === '\u5efa\u7bc9' || m.trollPlayer || m._pvpDuelFoe || m._afkCharmSnap) return false;
    return true;
  };
  
  
  
  var PLUGIN_DG = { afk_traitor_whisper: 1, afk_hardin_time: 1, afk_giltas_altar: 1, afk_flame_depth: 1, afk_halpas_nest: 1, afk_final_sea: 1,
    afk_soul_room: 1, afk_ghostship: 1, afk_starroad: 1, rift_battle: 1,
    afk_guard_dg_moon: 1, afk_guard_dg_steel: 1, afk_guard_dg_swan: 1, afk_guard_dg_shadow: 1, afk_guard_dg_magic: 1 };   
  var instanceMap = function (cur) {
    if (!cur || /^town_/.test(cur)) return false;
    if (PLUGIN_DG[cur]) return true;
    try { if (typeof ANTHARAS_AREA_BOSS !== 'undefined' && ANTHARAS_AREA_BOSS[cur]) return true; } catch (e) {}
    var s = S(); return !!(s && (s.dreamStar || s.prideClimb || s.antharas || s.riftRun));
  };
  
  var designedImmune = function (m) { return !!(m._afkFinal || m._afkApostle || m._g3Dragon || m._afkDragonStage); };

  var fixNaN = function (m) {
    if (typeof m.curHp === 'number' && !isNaN(m.curHp)) return false;
    var b = Number(m._afkWdHp); m.curHp = (b > 0 && isFinite(b)) ? b : (Number(m.hp) > 0 ? Number(m.hp) : 1);
    note(m.n + ' \u7684 HP \u4e0d\u662f\u6578\u5b57\uff0c\u5df2\u9084\u539f\u70ba ' + m.curHp);
    return true;
  };
  var forceKill = function (idx, m) {
    var t = tk();
    if (m._afkWdTry != null && t - m._afkWdTry < CFG.retryTicks && t >= m._afkWdTry) return;
    m._afkWdTry = t;
    note(m.n + ' HP ' + m.curHp + ' \u537b\u6c92\u5012\u4e0b ' + CFG.zombieTicks + ' tick \u4ee5\u4e0a\uff0c\u5f37\u5236\u7d50\u7b97\u64ca\u6bba');
    try { killMob(idx); } catch (e) { note('killMob \u4e1f\u4f8b\u5916\uff1a' + (e && e.message)); }
    if (!m._dead && !(m.curHp > 0)) note(m.n + ' \u4ecd\u672a\u5012\u4e0b\uff08' + m.curHp + '\uff09\uff0c\u7a0d\u5f8c\u518d\u8a66');
  };
  var staleWall = function (m, t) {
    var w = m._reflectWall; if (!w) return false;
    var u = Number(w.until);
    return !isFinite(u) || u < t || u - t > CFG.maxWall;
  };
  var unstick = function (m) {
    var t = tk(), cleared = [];
    if (staleWall(m, t)) { cleared.push('_reflectWall(until=' + m._reflectWall.until + ')'); m._reflectWall = null; }
    if (cleared.length) note(m.n + ' HP ' + CFG.stallTicks + ' tick \u6c92\u8b8a\uff0c\u6e05\u6389\u904e\u671f\u7684\u72c0\u614b\uff1a' + cleared.join('\u3001'));
    return cleared;
  };

  var step = function () {
    var s = S(); if (!s || typeof mapState === 'undefined' || !mapState || !mapState.mobs) return;
    if (typeof player === 'undefined' || !player || !player.cls) return;
    var cur = mapState.current; if (skipMap(cur)) return;
    var t = tk(), ms = mapState.mobs, dg = instanceMap(cur);
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i]; if (!watched(m)) continue;
      if (dg && !m.noCharm) { m.noCharm = true; m._afkWdNoCharm = true; }
      if (dg && !m.noAutoTeleport) { m.noAutoTeleport = true; m._afkWdNoTp = true; }   
      if (fixNaN(m)) continue;
      
      if (!(m.curHp > 0)) {
        if (m._afkWdZ == null || t < m._afkWdZ) m._afkWdZ = t;
        else if (t - m._afkWdZ >= CFG.zombieTicks) forceKill(i, m);
        continue;
      }
      m._afkWdZ = null;
      
      if (m._afkWdHp !== m.curHp || m._afkWdAt == null || t < m._afkWdAt) { m._afkWdHp = m.curHp; m._afkWdAt = t; continue; }
      if (mapState.targetIdx !== i || player.dead || designedImmune(m)) { m._afkWdAt = t; continue; }
      if (t - m._afkWdAt >= CFG.stallTicks) { m._afkWdAt = t; unstick(m); }
    }
  };

  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var t0 = tk(), r = oTick.apply(this, arguments);
      if (tk() !== t0 && on()) { try { step(); } catch (e) { try { console.warn('[AFK-bosswatch]', e); } catch (e2) {} } }
      return r;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }
  
  
  var tpBlocked = function () { var p = P0(); if (!on() || !p || p.classicMode) return false; var cur = (typeof mapState !== 'undefined' && mapState) ? mapState.current : ''; return !!(cur && !/^town_/.test(cur) && cur !== 'training' && instanceMap(cur)); };
  var tpMsg = function (what) { try { if (typeof logSys === 'function') logSys('<span class="text-red-400">\u526f\u672c\u88e1\u7684\u7a7a\u9593\u88ab\u5c01\u4f4f\u4e86\uff0c\u7121\u6cd5\u4f7f\u7528' + what + '\u3002</span>'); } catch (e) {} };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (u) {
      try {
        if (tpBlocked()) { var it = (P0().inv || []).find(function (x) { return x && x.uid === u; }), d = it && DB.items[it.id];
          if (d && d.eff === 'teleport_scroll') { if (!arguments[1]) tpMsg('\u77ac\u9593\u79fb\u52d5\u5377\u8ef8'); return; } }
      } catch (e) {}
      return oUse.apply(this, arguments);
    };
    try { (0, eval)('useItem = window.useItem'); } catch (e) {}
  }
  if (typeof W.manualCast === 'function') {
    var oCast = W.manualCast;
    W.manualCast = function (sid) {
      try { if (tpBlocked() && DB.skills[sid] && DB.skills[sid].mEff === 'teleport') { tpMsg('\u50b3\u9001\u8853'); return; } } catch (e) {}
      return oCast.apply(this, arguments);
    };
    try { (0, eval)('manualCast = window.manualCast'); } catch (e) {}
  }
  W.__afkBossWatch = { CFG: CFG, step: step, instanceMap: instanceMap, tpBlocked: tpBlocked, watched: watched, staleWall: staleWall, unstick: unstick, log: LOG };
})();

}catch(e){try{console.error("[pack] afk-bosswatch.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'skillup', name: '\u6280\u80fd\u5f37\u5316', group: '\u904a\u6232\u5167\u5bb9',
    desc: '\u5e2d\u7433\u795e\u6bbf\u300c\u6280\u85dd\u5c0e\u5e2b \u8587\u723e\u5a1c\u300d\uff1a\u7528\u5e2d\u7433\u7d50\u6676\u3001\u5922\u8277\u7d50\u6676\u3001\u8f49\u751f\u7528\u6642\u7a7a\u6750\u6599\u5f37\u5316\u8077\u696d\u6280\u80fd\uff08\u4e09\u500b\u968e\u6bb5\uff09' });
  if (T && !T.enabled('skillup')) return;
  if (typeof DB === 'undefined' || !DB.skills) { console.warn('[AFK-skillup] \u627e\u4e0d\u5230 DB.skills\uff0c\u7565\u904e'); return; }

  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var sys = function (h) { try { logSys(h); } catch (e) {} };

  
  var PCT = [0, 0.05, 0.10, 0.20];
  var stageOf = function (a) {
    if (!a || a.classicMode) return 0;
    var me = P(); if (me && me.classicMode) return 0;
    var s = Math.floor(Number(a.afkSkillUp) || 0);
    return Math.max(0, Math.min(3, s));
  };
  var pctOf = function (a) { return PCT[stageOf(a)] || 0; };

  
  var SHER = 'sherine_crystal', DREAM = 'afk_dream_crystal';
  var TS = ['afk_ts_contempt_earth', 'afk_ts_contempt_water', 'afk_ts_contempt_wind', 'afk_ts_contempt_fire', 'afk_ts_dark_stardust', 'afk_ts_dream_dust'];
  var COST = [null, [[SHER, 100000]], [[DREAM, 100000]], TS.map(function (id) { return [id, 1000]; })];
  var nameOf = function (id) { try { return (DB.items[id] && DB.items[id].n) || id; } catch (e) { return id; } };
  var count = function (id) { var p = P(); return p ? (p.inv || []).reduce(function (s, it) { return s + (it && it.id === id && !it.lock ? Math.max(1, Number(it.cnt) || 1) : 0); }, 0) : 0; };
  var take = function (id, n) {
    var p = P(); if (count(id) < n) return false;
    for (var j = p.inv.length - 1; j >= 0 && n > 0; j--) { var it = p.inv[j]; if (!it || it.id !== id || it.lock) continue; var q = Math.min(n, it.cnt || 1); it.cnt = (it.cnt || 1) - q; n -= q; if (it.cnt <= 0) p.inv.splice(j, 1); }
    return true;
  };
  var pullWh = function (list) {   
    try { var MW = W.__afkMatWh; if (MW && MW.on && MW.on()) list.forEach(function (x) { var lack = x[1] - count(x[0]); if (lack > 0) { try { MW.pull(x[0], lack); } catch (e) {} } }); } catch (e) {}
  };
  var lacks = function (st) { return (COST[st] || []).filter(function (x) { return count(x[0]) < x[1]; }).map(function (x) { return nameOf(x[0]) + '\u9084\u5dee ' + (x[1] - count(x[0])).toLocaleString(); }); };
  var upgrade = function () {
    var p = P(); if (!p || p.classicMode) return false;
    var st = stageOf(p) + 1; if (st > 3) return false;
    pullWh(COST[st]);
    var miss = lacks(st);
    if (miss.length) { sys('<span class="text-amber-300">\u6280\u80fd\u5f37\u5316\u7b2c' + '\u4e00\u4e8c\u4e09'.charAt(st - 1) + '\u968e\u6bb5\uff1a' + miss.join('\uff1b') + '\u3002</span>'); return false; }
    COST[st].forEach(function (x) { take(x[0], x[1]); });
    p.afkSkillUp = st;
    sys('<span class="font-bold" style="color:#fde68a">\ud83d\udcd6 \u8587\u723e\u5a1c\u66ff\u4f60\u91cd\u65b0\u78e8\u4eae\u4e86\u6280\u85dd\u2014\u2014\u6280\u80fd\u5f37\u5316\u7b2c' + '\u4e00\u4e8c\u4e09'.charAt(st - 1) + '\u968e\u6bb5\u5b8c\u6210\u3002</span>');
    try { calcStats(); } catch (e) {}
    try { saveGame(); } catch (e) {}
    try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    return true;
  };

  
  
  var rep = function (arr, n) { var out = []; for (var i = 0; i < n; i++) out.push((arr[i % arr.length] || arr[0]).slice()); return out; };
  var SIG = {
    
    sk_shock_stun:      { 1: function (sk) { return { skillAddDmg: (sk.skillAddDmg || 0) + 300 }; } },       
    sk_counter_barrier: { 1: function (sk) { return { dur: (sk.dur || 64) * 2 }; } },                        
    
    sk_meteor:          { 1: function (sk) { return { multiDmg: rep(sk.multiDmg || [[2, 9]], 15) }; },        
                          3: function (sk) { return { mp: 45 }; } },                                          
    sk_blizzard_storm:  { 1: function (sk) { return { dur: Math.round((sk.dur || 32) * 1.5) }; } },          
    
    sk_elf_triple:      { 1: function (sk) { var dream = false; try { dream = !!(W.__afkDreamHell && W.__afkDreamHell.on()); } catch (e) {} return { hits: (sk.hits || 3) + (dream ? 2 : 1) }; } },   
    sk_elf_preciseshot: { 1: function (sk) { return { dur: (sk.dur || 64) * 2 }; } },                        
    
    sk_dragon_slaughter:      { 2: function (sk) { return { hits: (sk.hits || 3) + 1 }; },                    
                                3: function () { return { hpCost: 1 }; } },                                   
    sk_dragon_deathlightning: { 1: function (sk) { var d = (sk.multiDmg && sk.multiDmg[0]) || [8, 8]; return { multiDmg: [[d[0] + 3, d[1]]] }; },   
                                2: function () { return { hpCost: 20 }; } },                                  
    sk_dragon_bloodlust:      { 2: function (sk) { return { dur: (sk.dur || 300) * 2 }; },                    
                                3: function () { return { hpCost: 1 }; } },                                   
    
    sk_illu_pain:       { 1: function (sk) { return { dur: (sk.dur || 64) * 2 }; },                          
                          2: function () { return { hpCost: 1 }; } },                                         
    sk_illu_cube_burn:    { 1: function (sk) { return { dur: Math.round((sk.dur || 20) * 1.5) }; } },        
    sk_illu_cube_quake:   { 1: function (sk) { return { dur: Math.round((sk.dur || 20) * 1.5) }; } },
    sk_illu_cube_shock:   { 1: function (sk) { return { dur: Math.round((sk.dur || 20) * 1.5) }; } },
    sk_illu_cube_harmony: { 1: function (sk) { return { dur: Math.round((sk.dur || 20) * 1.5) }; } },
    
    sk_royal_precise:   { 1: function (sk) { return { dur: (sk.dur || 16) * 2 }; } }                         
  };

  var patchFor = function (actor, sk) {
    var id = sk && sk._afkSuId; if (!id || !SIG[id]) return null;
    var st = stageOf(actor); if (!st) return null;
    var out = null;
    for (var s = 1; s <= st; s++) { var f = SIG[id][s]; if (f) { var o = f(sk); out = Object.assign(out || {}, o); } }
    return out;
  };
  Object.keys(SIG).forEach(function (id) { if (DB.skills[id]) { try { Object.defineProperty(DB.skills[id], '_afkSuId', { value: id, enumerable: false }); } catch (e) {} } });

  
  var stack = [];
  var FLAGS = ['darkCrit', 'call', 'counter', 'atk', 'spirit', 'frost', 'cube'];
  var cur = function () { return stack.length ? stack[stack.length - 1] : null; };
  
  var applyPatch = function (sk, patch) {
    var saved = [];
    Object.keys(patch).forEach(function (k) {
      var d = Object.getOwnPropertyDescriptor(sk, k);
      try { Object.defineProperty(sk, k, { value: patch[k], writable: true, configurable: true, enumerable: d ? d.enumerable : true }); saved.push([k, d]); } catch (e) {}
    });
    return function () {
      for (var i = saved.length - 1; i >= 0; i--) {
        var k = saved[i][0], d = saved[i][1];
        try { if (d) Object.defineProperty(sk, k, d); else delete sk[k]; } catch (e) {}
      }
    };
  };
  var withCtx = function (actor, sk, fn, self, args, extra) {
    var patch = sk ? patchFor(actor, sk) : null, undo = patch ? applyPatch(sk, patch) : null;
    var par = cur(), inh = {};
    if (par && par.actor === actor) FLAGS.forEach(function (f) { if (par[f]) inh[f] = par[f]; });   
    stack.push(Object.assign(inh, { actor: actor, sk: sk, pct: true, n: 0 }, extra || {}));
    try { return fn.apply(self, args); }
    finally { stack.pop(); if (undo) undo(); }
  };
  var isMember = function (x) { var p = P(); return !!(p && x && (x === p || (p.allies || []).indexOf(x) >= 0)); };

  
  if (typeof W.castSkill === 'function') {
    var oCast = W.castSkill;
    W.castSkill = function (skId) {
      var p = P(), sk = DB.skills[skId];
      if (!p || !sk || !stageOf(p)) return oCast.apply(this, arguments);
      var before = (p._afkCallCd || 0), r = withCtx(p, sk, oCast, this, arguments);
      if (r && sk.callAllies && stageOf(p) >= 1 && (p._afkCallCd || 0) > before && (p._afkCallCd || 0) > tk()) p._afkCallCd -= 5;   
      return r;
    };
  }
  
  var wrapAlly = function (name, skArg, extra) {
    var o = W[name]; if (typeof o !== 'function' || o._afkSu) return;
    var f = function (ally) {
      if (!ally || !stageOf(ally)) return o.apply(this, arguments);
      var sk = skArg != null ? arguments[skArg] : null;
      return withCtx(ally, (sk && typeof sk === 'object') ? sk : null, o, this, arguments, extra);
    };
    f._afkSu = true; W[name] = f;
  };
  [['allyCastMagic', 1], ['allyCastNonDamage', 1], ['allyCastPhysicalSkill', 1], ['allyCastCrush', 1], ['allyCastFixedStatus', 1],
    ['allyCastSlaughter', 1], ['allyCastMpDmg', 1], ['allyStormTick', 1], ['allyDarkCrit', null], ['allyCubeTick', null, { cube: true }]].forEach(function (x) { wrapAlly(x[0], x[1], x[2]); });
  
  if (typeof W.allyTripleShot === 'function') {
    var oTri = W.allyTripleShot;
    W.allyTripleShot = function (ally) {
      if (!ally || !stageOf(ally)) return oTri.apply(this, arguments);
      return withCtx(ally, null, function () {
        var r = oTri.apply(this, arguments);
        try { var t = getTarget(); if (t && t.curHp > 0 && typeof allyAttackOnce === 'function') allyAttackOnce(ally, 270); } catch (e) {}
        return r;
      }, this, arguments);
    };
  }
  
  if (typeof W.allyMaintainBuffs === 'function') {
    var oMB = W.allyMaintainBuffs;
    W.allyMaintainBuffs = function (ally) {
      if (!ally || !stageOf(ally)) return oMB.apply(this, arguments);
      var undos = [];
      try {
        (ally.skills || []).forEach(function (sid) {
          var sk = DB.skills[sid], patch = sk ? patchFor(ally, sk) : null; if (patch) undos.push(applyPatch(sk, patch));
        });
        return oMB.apply(this, arguments);
      } finally {
        for (var i = undos.length - 1; i >= 0; i--) undos[i]();
      }
    };
  }
  
  if (typeof W.allyRoyalAct === 'function') {
    var oRA = W.allyRoyalAct;
    W.allyRoyalAct = function (ally) {
      var before = ally ? (ally._afkCallCd || 0) : 0, r = oRA.apply(this, arguments);
      try { if (ally && stageOf(ally) >= 1 && (ally._afkCallCd || 0) > before && (ally._afkCallCd || 0) > tk()) ally._afkCallCd -= 5; } catch (e) {}
      return r;
    };
  }
  
  if (typeof W.cubeTick === 'function') {
    var oCube = W.cubeTick;
    W.cubeTick = function () { var p = P(); if (!p || !stageOf(p)) return oCube.apply(this, arguments); return withCtx(p, null, oCube, this, arguments, { cube: true }); };
  }
  if (typeof W.stormBuffTick === 'function') {
    var oStorm = W.stormBuffTick;
    W.stormBuffTick = function (sk, noMageBonus) {
      var p = P(); if (!p || !stageOf(p) || noMageBonus) return oStorm.apply(this, arguments);   
      return withCtx(p, null, oStorm, this, arguments);
    };
  }

  
  var dmgHooked = false;
  var hookDamage = function () {
    var C = W.AFK_CARD_COMBAT; if (dmgHooked) return true; if (!C || typeof C.damage !== 'function') return false; dmgHooked = true;
    var o = C.damage;
    var f = function (actor, target, amount, opt) {
      try { if (actor && target && !isMember(target) && amount > 0) amount = dealt(actor, target, amount, opt || {}); } catch (e) {}
      return o.call(this, actor, target, amount, opt);
    };
    f._afkSu = true; C.damage = f; return true;
  };
  var dmgOk = function () { return dmgHooked; };
  var dealtHooks = [];
  var dealt = function (actor, target, amount, opt) {
    var c = cur();
    if (c && actor === c.actor) {
      c.n++;
      for (var i = 0; i < dealtHooks.length; i++) amount = dealtHooks[i](c, actor, target, amount, opt);
      if (c.pct) { var k = pctOf(actor); if (k > 0) amount = amount * (1 + k); }
      if (c.mult) amount = amount * c.mult;
    }
    amount = markMult(actor, target, amount);
    return Math.max(1, Math.floor(amount));
  };
  if (!hookDamage()) { try { document.addEventListener('DOMContentLoaded', hookDamage); } catch (e) {} }

  
  if (typeof W.rollHealingSpell === 'function') {
    var oHeal = W.rollHealingSpell;
    W.rollHealingSpell = function (sk, dStats, caster, target) {
      var v = oHeal.apply(this, arguments);
      try { var k = pctOf(caster); if (k > 0 && v > 0 && !(sk && sk.fullRestore)) v = Math.floor(v * (1 + k)); } catch (e) {}
      return v;
    };
  }

  
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = P(), st = stageOf(p); if (!p || !st || !p.d) return r;
        var b = p.buffs || {};
        if (b.sk_reduction_armor > 0) {
          var lv = Math.max(1, Number(p.lv) || 1), base = Math.floor(lv / 10), now = st >= 3 ? Math.floor(lv / 6) : Math.floor(lv / 8);
          if (now > base) p.d.dr = (Number(p.d.dr) || 0) + (now - base);
        }
        if (b.sk_illu_mirror > 0) p.d.er = (Number(p.d.er) || 0) + 10;   
      } catch (e) {}
      return r;
    };
  }

  
  var linkHidden = function () {
    var H = W.__afkHidden;
    if (typeof W.__afkSpellRoll === 'function' && !W.__afkSpellRoll._afkSu) {
      var oRoll = W.__afkSpellRoll;
      var f = function (a, t, sk, targets, ally) {
        var r = oRoll.apply(this, arguments);
        try {
          if (!r || !a) return r;
          var st = stageOf(a);
          if (st >= 1 && a.cls === 'illusion' && H && H.illuSk && H.illuSk(sk) && H.ILLU_CUT) r.mult = r.mult / H.ILLU_CUT;   
          if (st >= 2 && sk && sk._afkSuId === 'sk_meteor' && H && H.SPLASH && Math.abs(r.mult - H.SPLASH) < 1e-9) r.mult = 1;   
        } catch (e) {}
        return r;
      };
      f._afkSu = true; W.__afkSpellRoll = f;
    }
    if (typeof W.__afkHiddenAoeCd === 'function' && !W.__afkHiddenAoeCd._afkSu) {
      var oCd = W.__afkHiddenAoeCd;
      var g = function (sk, a) {
        var v = oCd.apply(this, arguments);
        try { var who = a || P(); if (v > 0 && sk && sk._afkSuId === 'sk_meteor' && stageOf(who) >= 3) v = Math.min(v, 20); } catch (e) {}   
        return v;
      };
      g._afkSu = true; W.__afkHiddenAoeCd = g;
    }
  };
  linkHidden(); try { document.addEventListener('DOMContentLoaded', linkHidden); } catch (e) {}

  
  
  
  var EV = function (x) { try { return (0, eval)(x); } catch (e) { return undefined; } };
  var rnd = function () { return Math.random(); };
  var hasSk = function (a, id) { return !!(a && a.skills && a.skills.indexOf(id) >= 0); };
  var mOf = function (a, id) { try { if (typeof W._afkM === 'function') return !!W._afkM(a, id); } catch (e) {} return !!(a && a.mastery === id); };
  var tagsOf = function (a) { try { return (a && a.eq && a.eq.wpn && typeof getWeaponTags === 'function') ? getWeaponTags(a.eq.wpn.id) : []; } catch (e) { return []; } };
  var artOf = function (a) { return a && a.rebirth > 0 ? a.rebirthArt : null; };
  var party = function () { var p = P(); return p ? [p].concat(GiranPartyView.combatAllies(p)) : []; };
  var PHYS = { melee: 1, ranged: 1, phys: 1 };

  
  var mark = function (t, key, ticks, k) { if (!t) return; var m = t._afkSuMk || (t._afkSuMk = {}); m[key] = { until: tk() + ticks, k: k }; };
  var partyBuff = { until: -1, k: 0 };   
  var markMult = function (actor, target, amount) {
    if (!isMember(actor)) return amount;
    var m = target && target._afkSuMk, t = tk();
    if (m) Object.keys(m).forEach(function (key) {
      var x = m[key]; if (!x || x.until < t) return;
      if (key === 'frost' && !(target.st && target.st.freeze > 0)) return;
      amount *= 1 + x.k;
    });
    if (partyBuff.until >= t) amount *= 1 + partyBuff.k;
    return amount;
  };

  
  var DD_W = ['\u96d9\u5200', '\u92fc\u722a'];
  var ddChance = function (a) { return 10 + ((a.lv || 1) >= 45 ? Math.floor(((a.lv || 1) - 45) / 5) : 0); };
  var hide = function (a) {   
    var st = stageOf(a), undo = [];
    if (!st) return null;
    if (hasSk(a, 'sk_warrior_berserk')) { var i = a.skills.indexOf('sk_warrior_berserk'); a.skills.splice(i, 1); undo.push(function () { a.skills.splice(i, 0, 'sk_warrior_berserk'); }); a._afkSuBz = true; }
    if (a.buffs && a.buffs.sk_dark_double > 0) { var v = a.buffs.sk_dark_double; a.buffs.sk_dark_double = 0; undo.push(function () { a.buffs.sk_dark_double = v; }); a._afkSuDd = true; }
    if (a.buffs && a.buffs.sk_royal_bravewill > 0 && artOf(a) !== 'r_sword') { var b = a.buffs.sk_royal_bravewill; a.buffs.sk_royal_bravewill = 0; undo.push(function () { a.buffs.sk_royal_bravewill = b; }); a._afkSuBw = true; }
    return function () { for (var j = undo.length - 1; j >= 0; j--) undo[j](); };
  };
  var rerollAtk = function (a, amount, ranged) {
    var st = stageOf(a), t = tk();
    if (a._afkSuBz && !ranged && rnd() < 0.07) {   
      amount *= st >= 2 ? 2.5 : 2;
      if (st >= 3 && a === P()) { var was = (a._afkSuBzUntil || 0) > t; a._afkSuBzUntil = t + 30; if (!was) { try { calcStats(); } catch (e) {} } }
    }
    if (a._afkSuDd) {   
      var tg = tagsOf(a), okW = DD_W.some(function (x) { return tg.indexOf(x) >= 0; }) || (st >= 3 && tg.indexOf('\u5315\u9996') >= 0);
      if (okW && rnd() * 100 < ddChance(a) + 3) amount *= st >= 2 ? 2.5 : 2;
    }
    if (a._afkSuBw && rnd() < (mOf(a, 'k_royal_sword') ? 0.2 : 0.1) + 0.05) {   
      amount *= st >= 2 ? 1.8 : 1.5;
      if (st >= 3) { partyBuff.until = t + 30; partyBuff.k = 0.10; }
    }
    return amount;
  };
  var unflag = function (a) { a._afkSuBz = a._afkSuDd = a._afkSuBw = false; };
  if (typeof W.playerAttack === 'function') {
    var oPA = W.playerAttack;
    W.playerAttack = function () {
      var p = P(); if (!p || !stageOf(p)) return oPA.apply(this, arguments);
      var undo = hide(p);
      try { return withCtx(p, null, oPA, this, arguments, { pct: false, atk: true }); }
      finally { if (undo) undo(); unflag(p); }
    };
  }
  dealtHooks.push(function (c, a, t, amount, opt) {
    if (!c.atk || !PHYS[opt.kind]) return amount;
    amount = rerollAtk(a, amount, opt.kind === 'ranged');
    var st = stageOf(a);
    if (st >= 3 && hasSk(a, 'sk_warrior_crush') && t.boss && opt.kind !== 'ranged') amount += crushBonus(a) * 1.2 * 0.25;   
    return amount;
  });
  if (typeof W._allyAtkBuffProcs === 'function') {   
    var oAB = W._allyAtkBuffProcs;
    W._allyAtkBuffProcs = function (ally, dmg, isRanged) {
      if (!ally || !stageOf(ally)) return oAB.apply(this, arguments);
      var undo = hide(ally), r;
      try { r = oAB.apply(this, arguments); r = Math.max(1, Math.floor(rerollAtk(ally, r, !!isRanged))); }
      finally { if (undo) undo(); unflag(ally); }
      return r;
    };
  }
  var crushBonus = function (a) { return 2 + Math.max(0, (a.lv || 1) - 44); };

  
  var counterCtx = 0;
  ['procCounter', 'procIai'].forEach(function (name) {
    var o = W[name]; if (typeof o !== 'function') return;
    W[name] = function () {
      var p = P(); if (!p || !stageOf(p)) return o.apply(this, arguments);
      counterCtx++;
      try { return withCtx(p, null, o, this, arguments, { pct: false, counter: true }); } finally { counterCtx--; }
    };
  });
  dealtHooks.push(function (c, a, t, amount) {
    if (c.counter && stageOf(a) >= 2 && a.buffs && a.buffs.sk_counter_barrier > 0) amount *= 1.25;
    return amount;
  });
  var allyReact = 0;
  ['allyReactCounter', 'allyReactIai'].forEach(function (name) {
    var o = W[name]; if (typeof o !== 'function') return;
    W[name] = function () { allyReact++; try { return o.apply(this, arguments); } finally { allyReact--; } };
  });
  if (typeof W._allyStrikeWithIllu === 'function') {
    var oASI = W._allyStrikeWithIllu;
    W._allyStrikeWithIllu = function (ally, mob, opts) {
      var st = stageOf(ally), bar = !!(ally && ally.buffs && ally.buffs.sk_counter_barrier > 0);
      if (allyReact && st >= 3 && bar) { opts = Object.assign({}, opts || {}, { forceCrit: true }); arguments[2] = opts; }
      var r = oASI.apply(this, arguments);
      try { if (allyReact && st >= 2 && bar && r && r.dmg > 0) r.dmg = Math.max(1, Math.floor(r.dmg * 1.25)); } catch (e) {}
      return r;
    };
  }

  
  if (typeof W.getPhysicalDmg === 'function') {
    var oGPD = W.getPhysicalDmg;
    W.getPhysicalDmg = function () {
      try {
        var p = P(), c = cur(), force = false;
        if (p && c && c.actor === p) {
          var st = stageOf(p);
          if (c.counter && st >= 3 && p.buffs && p.buffs.sk_counter_barrier > 0) force = true;
          if (c.atk && p._afkSuSure) { force = true; p._afkSuSure = false; }
          if (c.sk && c.sk._afkSuId === 'sk_elf_triple' && st >= 3) { c.arrow = (c.arrow || 0) + 1; if (c.arrow === (c.sk.hits || 3)) force = true; }
        }
        if (force) { var args = Array.prototype.slice.call(arguments); while (args.length < 8) args.push(undefined); args[7] = true; return oGPD.apply(this, args); }
      } catch (e) {}
      return oGPD.apply(this, arguments);
    };
  }

  
  if (typeof W.__afkTripleArrowMult === 'function') {
    var oTAM = W.__afkTripleArrowMult;
    W.__afkTripleArrowMult = function (actor, opt) {
      var v = oTAM.apply(this, arguments);
      try {
        if (stageOf(actor) >= 2 && !(opt && opt.second)) {
          var c = cur(); if (c && c.actor === actor) { c.tri = (c.tri || 0) + 1; var n = c.tri; v = n <= 3 ? 1 : Math.max(0.30, 1 - 0.06 * (n - 3)); }
        }
      } catch (e) {}
      return v;
    };
  }

  
  if (typeof W.mobHardSkin === 'function') {
    var oMHS = W.mobHardSkin;
    W.mobHardSkin = function (m) {
      try { var p = P(), c = cur(); if (p && c && c.actor === p && stageOf(p) >= 3 && p.buffs && p.buffs.sk_elf_preciseshot > 0) return 0; } catch (e) {}
      return oMHS.apply(this, arguments);
    };
  }

  
  dealtHooks.push(function (c, a, t, amount) {
    var id = c.sk && c.sk._afkSuId, st = stageOf(a);
    if (id === 'sk_dragon_slaughter' && st >= 1 && (t.weakExpose || 0) > 0) amount += 5 * t.weakExpose;
    if (c.darkCrit && st >= 2) amount *= 1.2;
    return amount;
  });
  
  var DCRIT = DB.skills.sk_dark_crit;
  if (DCRIT) { try { Object.defineProperty(DCRIT, '_afkSuId', { value: 'sk_dark_crit', enumerable: false }); } catch (e) {} }
  var darkCritAround = function (a, fn, self, args) {
    var st = stageOf(a), hp0 = a === P() ? a.hp : a.curHp, mp0 = a.mp, mhp = a.mhp || 1;
    var r = withCtx(a, null, fn, self, args, { pct: true, darkCrit: true });
    try {
      var hp1 = a === P() ? a.hp : a.curHp;
      if (hp1 < hp0 && st >= 1) { var back = Math.floor(mhp * 0.1); if (a === P()) a.hp = Math.min(mhp, a.hp + back); else a.curHp = Math.min(mhp, a.curHp + back); }
      if (st >= 3 && a.mp < mp0) a.mp = Math.floor(mp0 / 2);
    } catch (e) {}
    return r;
  };
  if (DCRIT && typeof W.castSkill === 'function') {
    var oCast2 = W.castSkill;
    W.castSkill = function (skId) {
      var p = P(); if (skId === 'sk_dark_crit' && p && stageOf(p)) return darkCritAround(p, oCast2, this, arguments);
      return oCast2.apply(this, arguments);
    };
  }
  if (typeof W.allyDarkCrit === 'function') {
    var oADC = W.allyDarkCrit;
    W.allyDarkCrit = function (ally) { if (ally && stageOf(ally)) return darkCritAround(ally, oADC, this, arguments); return oADC.apply(this, arguments); };
  }

  
  if (typeof W.allyAttackOnce === 'function') {
    var oAAO = W.allyAttackOnce;
    W.allyAttackOnce = function (ally) {
      var c = cur();
      if (c && c.call && stageOf(c.actor) >= 2 && ally) return withCtx(ally, null, oAAO, this, arguments, { pct: false, mult: 1.3 });
      return oAAO.apply(this, arguments);
    };
  }
  var callExtras = function () {
    var t = null; try { t = getTarget(); } catch (e) {} if (!t || !(t.curHp > 0)) return;
    var p = P(); if (!p) return;
    try { if (typeof petsOutList === 'function' && typeof petAttackOnce === 'function' && typeof petDerive === 'function') petsOutList().forEach(function (pet) { if (!pet || pet._downed) return; var d = petDerive(pet); if (d && t.curHp > 0) petAttackOnce(pet, d, t); }); } catch (e) {}
    try { if (typeof guardAttackOnce === 'function' && typeof guardDerive === 'function') (p.guardsV2 || []).forEach(function (g) { if (!g || g._downed || t.curHp <= 0) return; var d = guardDerive(g); if (d) guardAttackOnce(g, d, t); }); } catch (e) {}
    try { if (typeof summonV2AttackOnce === 'function') (p.summonsV2 || []).forEach(function (s) { if (!s || s._downed || t.curHp <= 0) return; var d = EV('typeof _sumDeriveAny === "function" ? _sumDeriveAny : null'); d = d ? d(s) : null; if (d) summonV2AttackOnce(s, d, t); }); } catch (e) {}
    try { var i = mapState.mobs.findIndex(function (m) { return m && m.uid === t.uid; }); if (t.curHp <= 0 && i !== -1) killMob(i); } catch (e) {}
  };
  if (typeof W.castSkill === 'function') {
    var oCast3 = W.castSkill;
    W.castSkill = function (skId) {
      var p = P(), sk = DB.skills[skId];
      if (!p || !sk || !sk.callAllies || !stageOf(p)) return oCast3.apply(this, arguments);
      var r = withCtx(p, null, oCast3, this, arguments, { pct: false, call: true });
      if (r && stageOf(p) >= 3) callExtras();
      return r;
    };
  }
  if (typeof W.allyRoyalAct === 'function') {
    var oRA2 = W.allyRoyalAct;
    W.allyRoyalAct = function (ally) { if (ally && stageOf(ally) >= 2) return withCtx(ally, null, oRA2, this, arguments, { pct: false, call: true }); return oRA2.apply(this, arguments); };
  }

  
  if (typeof W.fragileMult === 'function') {
    var oFM = W.fragileMult;
    W.fragileMult = function (t) {
      var v = oFM.apply(this, arguments);
      try {
        var p = P(), pp = null;
        if (p && p.buffs && p.buffs.sk_royal_precise > 0) pp = p;
        else if (p) GiranPartyView.combatAllies(p).some(function (a) { if (a && !a._downed && a.buffs && a.buffs.sk_royal_precise > 0) { pp = a; return true; } return false; });
        var st = stageOf(pp);
        if (pp && st >= 2) {
          var div = pp.mastery === 'k_royal_pledge' || mOf(pp, 'k_royal_pledge') ? 10 : 15, lv = pp.lv || 1;
          var oldK = (1 + lv / div) / 100, newK = (1 + lv / (div === 10 ? 8 : 12)) / 100;
          if (st >= 3 && t && t.boss) newK *= 1.5;
          v = v / (1 + oldK) * (1 + newK);
        }
        if (titanFlag.on && titanFlag.t === tk()) { titanFlag.on = false; var a0 = titanFlag.a; if (stageOf(a0) >= 2) v *= 1.3; if (stageOf(a0) >= 3) { var heal = Math.floor((a0.mhp || 0) * 0.01); if (a0 === P()) a0.hp = Math.min(a0.mhp, a0.hp + heal); } }
      } catch (e) {}
      return v;
    };
  }

  
  var titanFlag = { on: false, t: -1, a: null };
  if (typeof W.titanThreshold === 'function') {
    var oTT = W.titanThreshold;
    W.titanThreshold = function () {
      var v = oTT.apply(this, arguments);
      try {
        var p = P();
        if (p && stageOf(p) >= 1) {
          v = Math.min(0.95, v + 0.1);
          if (p.hp < p.mhp * v && (hasSk(p, 'sk_warrior_titan_rock') || hasSk(p, 'sk_warrior_titan_magic'))) { titanFlag.on = true; titanFlag.t = tk(); titanFlag.a = p; }   
        }
      } catch (e) {}
      return v;
    };
  }

  
  if (typeof W.spiritAttackOnce === 'function') {
    var oSAO = W.spiritAttackOnce;
    W.spiritAttackOnce = function (s, t, owner) {
      var o = owner || P(), st = stageOf(o);
      if (!st) return oSAO.apply(this, arguments);
      var K = EV('typeof SPIRIT_KING !== "undefined" ? SPIRIT_KING : null'), p0 = K && K.aoe ? K.aoe.p : null;
      if (K && K.aoe && st >= 2) K.aoe.p = 0.25;
      try { return withCtx(o, null, oSAO, this, arguments, { pct: false, spirit: true }); }
      finally { if (K && K.aoe && p0 != null) K.aoe.p = p0; }
    };
  }
  dealtHooks.push(function (c, a, t, amount) {
    if (!c.spirit) return amount;
    var st = stageOf(a);
    amount *= 1.2;
    if (c.n > 1 && st >= 3) amount *= 1.3;   
    return amount;
  });

  
  var linkPain = function () {
    if (typeof W.__afkPainRf !== 'function' || W.__afkPainRf._afkSu) return;
    var o = W.__afkPainRf;
    var f = function (ent) { var v = o.apply(this, arguments); try { if (stageOf(ent) >= 3 && v > 0) v = v * 1.3; } catch (e) {} return v; };
    f._afkSu = true; W.__afkPainRf = f;
  };
  linkPain(); try { document.addEventListener('DOMContentLoaded', linkPain); } catch (e) {}

  
  var STORM = DB.skills.sk_blizzard_storm;
  if (STORM) {
    try {
      var baseIv = STORM.stormInterval || 40;
      Object.defineProperty(STORM, 'stormInterval', { configurable: true, enumerable: true,
        get: function () { var p = P(), c = cur(); if (!c && p && stageOf(p) >= 2 && p.buffs && p.buffs.sk_blizzard_storm > 0) return 30; return baseIv; },
        set: function (v) { baseIv = v; } });
    } catch (e) {}
  }
  if (typeof W.stormBuffTick === 'function') {
    var oSBT = W.stormBuffTick;
    W.stormBuffTick = function (sk) {
      var p = P();
      if (!(sk === STORM && p && stageOf(p) >= 3)) return oSBT.apply(this, arguments);
      var undo = applyPatch(sk, { freezeHitOff: 3 });
      try { return withCtx(p, null, oSBT, this, arguments, { pct: true, frost: true }); } finally { undo(); }
    };
  }
  dealtHooks.push(function (c, a, t, amount) { if (c.frost) mark(t, 'frost', 60, 0.15); return amount; });

  
  var CUBES = ['sk_illu_cube_burn', 'sk_illu_cube_quake', 'sk_illu_cube_shock', 'sk_illu_cube_harmony'];
  var cubePatch = function (a) {
    var st = stageOf(a), undos = [];
    if (st < 2) return null;
    CUBES.forEach(function (id) {
      var sk = DB.skills[id]; if (!sk || !sk.cube) return;
      var pt = { iv: Math.max(10, (sk.cube.iv || 40) - 10) };
      if (st >= 3 && sk.cube.val) pt.val = Math.round(sk.cube.val * 1.3);
      undos.push(applyPatch(sk.cube, pt));
    });
    return function () { for (var i = undos.length - 1; i >= 0; i--) undos[i](); };
  };
  ['cubeTick', 'allyCubeTick'].forEach(function (name) {
    var o = W[name]; if (typeof o !== 'function') return;
    W[name] = function () {
      var a = name === 'cubeTick' ? P() : arguments[0];
      var undo = a ? cubePatch(a) : null;
      try { return o.apply(this, arguments); } finally { if (undo) undo(); }
    };
  });
  dealtHooks.push(function (c, a, t, amount) { if (c.cube && stageOf(a) >= 3) amount *= 1.3; return amount; });

  
  if (typeof W.applyMobStatus === 'function') {
    var oAMS = W.applyMobStatus;
    W.applyMobStatus = function (m, st0, name) {
      var c = cur(), a = c && c.actor, s = stageOf(a);
      if (!m || !st0 || !s || !c.pct) return oAMS.apply(this, arguments);
      var k = pctOf(a), stx = Object.assign({}, st0), kind = stx.kind;
      if (stx.dur) stx.dur = Math.round(stx.dur * (1 + k) * 10) / 10;
      if (name === '\u885d\u64ca\u4e4b\u6688' && kind === 'stun' && s >= 3) stx.dur = Math.max(stx.dur, Math.round(8 * (1 + k) * 10) / 10);
      var args = Array.prototype.slice.call(arguments); args[1] = stx;
      var before = m.st ? (m.st[kind] || 0) : 0, r = oAMS.apply(this, args);
      var ok = !!(m.st && (m.st[kind] || 0) > before);
      if (!ok && !(m.boss && typeof BOSS_IMMUNE !== 'undefined' && BOSS_IMMUNE.indexOf(kind) >= 0) && rnd() < k) { r = oAMS.apply(this, args); ok = !!(m.st && (m.st[kind] || 0) > before); }
      try {
        if (name === '\u885d\u64ca\u4e4b\u6688' && s >= 3 && ok && m.boss) mark(m, 'stunboss', 80, 0.10);
        if (c.sk && c.sk._afkSuId === 'sk_dragon_deathlightning' && s >= 3 && m.boss && !ok) mark(m, 'dlvuln', 60, 0.10);
      } catch (e) {}
      return r;
    };
  }
  
  W.__afkSkillUpStunCap = function (a) { return stageOf(a) >= 2 ? 0.7 : 0.6; };

  
  var R = W.AFK_RELIC_RUNTIME;
  if (R && typeof R.incoming === 'function') {
    var oInc = R.incoming;
    R.incoming = function (actor, amount, attacker, opts) {
      var v = oInc.apply(this, arguments);
      try {
        var s = stageOf(actor); if (!s || !(v > 0) || !isMember(actor)) return v;
        var b = actor.buffs || {}, kind = (opts && opts.kind) || 'melee', t = tk(), me = actor === P();
        var hp = me ? actor.hp : actor.curHp, mhp = actor.mhp || 1;
        if (b.sk_dark_stealth > 0 && s >= 3 && kind === 'magic') {   
          b.sk_dark_stealth = 0; actor._darkStealthCd = t + 30;
          try { logCombat('<span class="text-fuchsia-300">' + (me ? '\u4f60' : '\u5354\u529b·' + (actor._allyName || '')) + '\u7684\u6697\u5f71\u96b1\u853d\u64cb\u4e0b\u4e86\u9b54\u6cd5\u3002</span>', 'evade'); } catch (e) {}
          if (me) { try { calcStats(); } catch (e) {} }
          return 0;
        }
        if (b.sk_illu_mirror > 0 && s >= 3 && t >= (actor._afkSuMirror || 0)) {   
          actor._afkSuMirror = t + 200;
          try { logCombat('<span class="text-sky-300">' + (me ? '\u4f60' : '\u5354\u529b·' + (actor._allyName || '')) + '\u7684\u93e1\u50cf\u66ff\u4f60\u64cb\u4e0b\u4e86\u9019\u4e00\u64ca\u3002</span>', 'evade'); } catch (e) {}
          return 0;
        }
        if (b.sk_reduction_armor > 0) {
          var lv = Math.max(1, actor.lv || 1), dr = s >= 3 ? Math.floor(lv / 6) : Math.floor(lv / 8);
          if (s >= 2 && kind === 'magic') v = Math.max(1, v - dr);   
          if (s >= 3 && hp < mhp * 0.3) v = Math.max(1, v - dr);    
        }
      } catch (e) {}
      return v;
    };
  }

  
  (function () {
    var prev = W.__afkOnEvade;
    W.__afkOnEvade = function (ent, mob) {
      if (typeof prev === 'function') { try { prev.apply(this, arguments); } catch (e) {} }
      try {
        var s = stageOf(ent); if (!s || ent !== P()) return;
        if (s >= 2 && ent.buffs && ent.buffs.sk_dark_stealth > 0) ent._afkSuSure = true;
        if (s >= 2 && ent.buffs && ent.buffs.sk_illu_mirror > 0 && mob && mob.curHp > 0 && rnd() < 0.2 && typeof W.procCounter === 'function') W.procCounter(mob);
      } catch (e) {}
    };
  })();

  
  var lastShield = 0;
  var postTick = function () {
    var p = P(); if (!p || p.classicMode) return;
    var t = tk();
    party().forEach(function (a) {   
      if (!a) return; var s = stageOf(a); if (!s) return;
      var cd = a._darkStealthCd || 0;
      if (cd > t && a._afkSuCdSeen !== cd && cd - t >= 45) { var nc = cd - (s >= 3 ? 20 : 10); a._darkStealthCd = nc; a._afkSuCdSeen = nc; }
    });
    var s = stageOf(p);
    if (s) {
      var sh = (p.buffs && p.buffs.sk_magic_shield) || 0;
      if (lastShield > 0 && sh <= 0 && (p.magicShieldCd || 0) >= 3) {   
        p.magicShieldCd = 1;
        if (s >= 2) p.mp = Math.min(p.mmp || 0, (p.mp || 0) + Math.floor((p.mmp || 0) * 0.1));
      }
      lastShield = sh;
      if (s >= 3 && sh <= 0 && !(p.magicShieldCd > 0) && hasSk(p, 'sk_magic_shield') && t % 10 === 0 && !String(mapState.current || '').startsWith('town_')) { try { castSkill('sk_magic_shield'); } catch (e) {} }   
      if (p._afkSuBzUntil && p._afkSuBzUntil <= t) { p._afkSuBzUntil = 0; try { calcStats(); } catch (e) {} }
    }
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var r = oTick.apply(this, arguments); try { postTick(); } catch (e) {} return r; };
  }

  
  var BUFF_KEYS = ['meleeDmg', 'meleeHit', 'rangedDmg', 'rangedHit', 'extraDmg', 'extraHit', 'magicDmg', 'er', 'mpR', 'dr'];
  if (typeof W.recomputeStats === 'function') {
    var oRe2 = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe2.apply(this, arguments);
      try {
        var p = P(), s = stageOf(p); if (!p || !s || !p.d) return r;
        var d = p.d, b = p.buffs || {}, k = pctOf(p), t = tk();
        if (b.sk_dragon_bloodlust > 0 && d.aspd) d.aspd = d.aspd * 1.15 / 1.20;   
        if ((p._afkSuBzUntil || 0) > t && d.aspd) d.aspd = d.aspd / 1.2;          
        if (hasSk(p, 'sk_warrior_crush')) { var cb = crushBonus(p); d.meleeDmg = (d.meleeDmg || 0) + Math.round(cb * 0.2); if (s >= 2) d.rangedDmg = (d.rangedDmg || 0) + Math.round(cb * 1.2 * 0.5); }   
        if (s >= 2 && b.sk_elf_preciseshot > 0) d.rangedCrit = (d.rangedCrit || 0) + 5;   
        if (k > 0) Object.keys(b).forEach(function (sid) {   
          if (!(b[sid] > 0) || !hasSk(p, sid)) return; var sk = DB.skills[sid]; if (!sk || !sk.d) return;
          BUFF_KEYS.forEach(function (key) { var v = Number(sk.d[key]) || 0; if (v) d[key] = (Number(d[key]) || 0) + Math.round(v * k); });
          if (sk.d.ac) d.ac = (Number(d.ac) || 0) - Math.round(sk.d.ac * k);
        });
      } catch (e) {}
      return r;
    };
  }

  
  var NPC_ID = 'npc_afk_skillup', TOWN = 'town_sherine', NPC_SPR = '6804';   
  try {
    var def = { id: NPC_ID, n: '\u6280\u85dd\u5c0e\u5e2b \u8587\u723e\u5a1c', title: '\u6280\u80fd\u5f37\u5316', type: 'quest', classicHide: true,
      d: '\u5728\u5e2d\u7433\u795e\u6bbf\u66ff\u5192\u96aa\u8005\u91cd\u65b0\u78e8\u4eae\u6280\u85dd\u7684\u5c0e\u5e2b\u3002\u5979\u8aaa\uff0c\u6280\u85dd\u4e0d\u6703\u56e0\u70ba\u8f2a\u8ff4\u800c\u6d88\u5931\uff0c\u53ea\u6703\u88ab\u907a\u5fd8\u3002' };
    var L = W.__afkLore; if (L && L.addNpc) L.addNpc(TOWN, def, NPC_SPR, null); else if (DB.towns && DB.towns[TOWN]) DB.towns[TOWN].npcs.push(def);
    if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[NPC_ID]) NPC_SPR_FIXED[NPC_ID] = NPC_SPR;
  } catch (e) {}

  
  var STAGE_TXT = [null,
    { n: '\u7b2c\u4e00\u968e\u6bb5', all: '\u5168\u90e8\u8077\u696d\u6280\u80fd +5%\uff08\u50b7\u5bb3\u3001\u6cbb\u7642\u3001\u589e\u76ca\u6578\u503c\u3001\u7570\u5e38\u72c0\u614b\u7684\u6a5f\u7387\u8207\u6301\u7e8c\uff09' },
    { n: '\u7b2c\u4e8c\u968e\u6bb5', all: '\u5168\u90e8\u8077\u696d\u6280\u80fd\u7d2f\u8a08 +10%' },
    { n: '\u7b2c\u4e09\u968e\u6bb5', all: '\u5168\u90e8\u8077\u696d\u6280\u80fd\u7d2f\u8a08 +20%' }];
  var CLS_TXT = {
    knight: [null,
      ['\u885d\u64ca\u4e4b\u6688\uff1a\u8ffd\u52a0\u50b7\u5bb3\u63d0\u9ad8', '\u53cd\u64ca\u5c4f\u969c\uff1a\u6301\u7e8c\u52a0\u500d', '\u589e\u5e45\u9632\u79a6\uff1a\u50b7\u5bb3\u6e1b\u514d\u63d0\u9ad8'],
      ['\u885d\u64ca\u4e4b\u6688\uff1a\u6688\u7729\u6a5f\u7387\u4e0a\u9650\u63d0\u9ad8', '\u53cd\u64ca\u5c4f\u969c\uff1a\u53cd\u64ca\u3001\u5c45\u5408\u50b7\u5bb3 ×2.5', '\u589e\u5e45\u9632\u79a6\uff1a\u4e5f\u6e1b\u5c11\u9b54\u6cd5\u50b7\u5bb3'],
      ['\u885d\u64ca\u4e4b\u6688\uff1a\u6688\u7729 8 \u79d2\uff0c\u6688\u4f4f\u982d\u76ee\u6642\u5168\u968a\u5c0d\u7260\u7684\u50b7\u5bb3 +10%', '\u53cd\u64ca\u5c4f\u969c\uff1a\u53cd\u64ca\u3001\u5c45\u5408\u5fc5\u5b9a\u7206\u64ca', '\u589e\u5e45\u9632\u79a6\uff1a\u6e1b\u514d\u518d\u63d0\u9ad8\uff0cHP \u4f4e\u65bc 30% \u6642\u52a0\u500d']],
    mage: [null,
      ['\u6d41\u661f\u96e8\uff1a15 \u767c', '\u51b0\u96ea\u98b6\u98a8\uff1a\u6301\u7e8c 1.5 \u500d', '\u9b54\u6cd5\u5c4f\u969c\uff1a\u64cb\u4e0b\u5f8c\u66f4\u5feb\u80fd\u518d\u653e'],
      ['\u6d41\u661f\u96e8\uff1a\u7bc4\u570d\u50b7\u5bb3\u66f4\u5f37', '\u51b0\u96ea\u98b6\u98a8\uff1a\u6bcf 3 \u79d2\u4e00\u6b21', '\u9b54\u6cd5\u5c4f\u969c\uff1a\u64cb\u4e0b\u6642\u56de\u5fa9 MP'],
      ['\u6d41\u661f\u96e8\uff1aMP \u6d88\u8017\u964d\u4f4e\u3001\u51b7\u537b\u66f4\u77ed', '\u51b0\u96ea\u98b6\u98a8\uff1a\u66f4\u5bb9\u6613\u51cd\u4f4f\uff0c\u51cd\u4f4f\u7684\u6575\u4eba\u53d7\u5230\u50b7\u5bb3 +15%', '\u9b54\u6cd5\u5c4f\u969c\uff1a\u81ea\u52d5\u91cd\u65b0\u5c55\u958b']],
    elf: [null,
      ['\u4e09\u91cd\u77e2\uff1a\u591a 1 \u7bad', '\u7cbe\u6e96\u5c04\u64ca\uff1a\u6301\u7e8c\u52a0\u500d', '\u53ec\u559a\u5f37\u529b\u5c6c\u6027\u7cbe\u9748\uff1a\u7cbe\u9748\u50b7\u5bb3 +20%'],
      ['\u4e09\u91cd\u77e2\uff1a\u5e2d\u7433\u5922\u57df\u93e1\u88e1\u5f8c\u9762\u7684\u7bad\u4e0d\u5bb9\u6613\u8b8a\u5f31', '\u7cbe\u6e96\u5c04\u64ca\uff1a\u671f\u9593\u9060\u8ddd\u96e2\u7206\u64ca\u7387 +5%', '\u53ec\u559a\u5f37\u529b\u5c6c\u6027\u7cbe\u9748\uff1a\u7cbe\u9748\u738b\u66f4\u5e38\u653e\u5168\u9ad4\u6cd5\u8853'],
      ['\u4e09\u91cd\u77e2\uff1a\u6700\u5f8c\u4e00\u7bad\u5fc5\u5b9a\u7206\u64ca', '\u7cbe\u6e96\u5c04\u64ca\uff1a\u671f\u9593\u7121\u8996\u786c\u76ae', '\u53ec\u559a\u5f37\u529b\u5c6c\u6027\u7cbe\u9748\uff1a\u5168\u9ad4\u6cd5\u8853\u50b7\u5bb3 +30%']],
    dark: [null,
      ['\u6703\u5fc3\u4e00\u64ca\uff1aHP \u6d88\u8017 50% \u2192 40%', '\u96d9\u91cd\u7834\u58de\uff1a\u66f4\u5bb9\u6613\u89f8\u767c', '\u6697\u96b1\u8853\uff1a\u51b7\u537b 5 \u2192 4 \u79d2'],
      ['\u6703\u5fc3\u4e00\u64ca\uff1a\u500d\u7387 ×10 \u2192 ×12', '\u96d9\u91cd\u7834\u58de\uff1a×2 \u2192 ×2.5', '\u6697\u96b1\u8853\uff1a\u8ff4\u907f\u5f8c\u4e0b\u4e00\u64ca\u5fc5\u5b9a\u7206\u64ca'],
      ['\u6703\u5fc3\u4e00\u64ca\uff1a\u53ea\u6d88\u8017\u4e00\u534a MP', '\u96d9\u91cd\u7834\u58de\uff1a\u62ff\u5315\u9996\u4e5f\u6709\u6548', '\u6697\u96b1\u8853\uff1a\u51b7\u537b 3 \u79d2\uff0c\u4e5f\u80fd\u64cb\u4e00\u6b21\u9b54\u6cd5']],
    dragon: [null,
      ['\u5c60\u5bb0\u8005\uff1a\u6bcf\u5c64\u5f31\u9ede\u66dd\u5149\u7684\u52a0\u6210\u63d0\u9ad8', '\u596a\u547d\u4e4b\u96f7\uff1a\u9ab0\u6578 8 \u2192 11', '\u8840\u4e4b\u6e34\u671b\uff1a\u653b\u901f +15% \u2192 +20%'],
      ['\u5c60\u5bb0\u8005\uff1a3 \u2192 4 \u5200', '\u596a\u547d\u4e4b\u96f7\uff1aHP \u6d88\u8017 35 \u2192 20', '\u8840\u4e4b\u6e34\u671b\uff1a\u6301\u7e8c\u52a0\u500d'],
      ['\u5c60\u5bb0\u8005\uff1a\u5e7e\u4e4e\u4e0d\u6d88\u8017 HP', '\u596a\u547d\u4e4b\u96f7\uff1a\u6253\u4e0d\u6688\u738b\u6642\uff0c\u8b93\u738b 6 \u79d2\u53d7\u5230\u7684\u50b7\u5bb3 +10%', '\u8840\u4e4b\u6e34\u671b\uff1a\u5e7e\u4e4e\u4e0d\u6d88\u8017 HP']],
    illusion: [null,
      ['\u75bc\u75db\u7684\u6b61\u6109\uff1a\u6301\u7e8c\u52a0\u500d', '\u93e1\u50cf\uff1a\u8ff4\u907f\u63d0\u9ad8', '\u7acb\u65b9\uff1a\u6301\u7e8c 1.5 \u500d'],
      ['\u75bc\u75db\u7684\u6b61\u6109\uff1a\u5e7e\u4e4e\u4e0d\u6d88\u8017 HP', '\u93e1\u50cf\uff1a\u8ff4\u907f\u6210\u529f\u6642\u53ef\u80fd\u53cd\u64ca', '\u7acb\u65b9\uff1a\u89f8\u767c\u9593\u9694\u7e2e\u77ed'],
      ['\u75bc\u75db\u7684\u6b61\u6109\uff1a\u53cd\u5f48 +30%', '\u93e1\u50cf\uff1a\u6bcf 20 \u79d2\u64cb\u4e0b\u4e00\u6b21\u653b\u64ca', '\u7acb\u65b9\uff1a\u6548\u679c +30%']],
    warrior: [null,
      ['\u7c89\u788e\uff1a\u52a0\u6210 ×1.2', '\u72c2\u66b4\uff1a\u66f4\u5bb9\u6613\u89f8\u767c', '\u6cf0\u5766\uff1a\u66f4\u65e9\u89f8\u767c'],
      ['\u7c89\u788e\uff1a\u9060\u7a0b\u653b\u64ca\u4e5f\u6709\u4e00\u534a', '\u72c2\u66b4\uff1a×2 \u2192 ×2.5', '\u6cf0\u5766\uff1a\u53cd\u5c04\u50b7\u5bb3 +30%'],
      ['\u7c89\u788e\uff1a\u5c0d\u982d\u76ee\u66f4\u5f37', '\u72c2\u66b4\uff1a\u89f8\u767c\u5f8c 3 \u79d2\u653b\u901f +20%', '\u6cf0\u5766\uff1a\u6bcf\u6b21\u53cd\u5c04\u56de\u5fa9 HP']],
    royal: [null,
      ['\u547c\u559a\u76df\u53cb\uff1a\u51b7\u537b\u7e2e\u77ed', '\u7cbe\u6e96\u76ee\u6a19\uff1a\u6301\u7e8c\u52a0\u500d', '\u52c7\u731b\u610f\u5fd7\uff1a\u66f4\u5bb9\u6613\u89f8\u767c'],
      ['\u547c\u559a\u76df\u53cb\uff1a\u50ad\u5175\u90a3\u4e00\u4e0b ×1.3', '\u7cbe\u6e96\u76ee\u6a19\uff1a\u6548\u679c\u63d0\u9ad8', '\u52c7\u731b\u610f\u5fd7\uff1a×1.5 \u2192 ×1.8'],
      ['\u547c\u559a\u76df\u53cb\uff1a\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u57ce\u5821\u8b77\u885b\u4e5f\u4e00\u8d77\u51fa\u624b', '\u7cbe\u6e96\u76ee\u6a19\uff1a\u5c0d\u982d\u76ee ×1.5', '\u52c7\u731b\u610f\u5fd7\uff1a\u89f8\u767c\u6642\u5168\u968a 3 \u79d2\u50b7\u5bb3 +10%']]
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var render = function (box) {
    var p = P(); if (!box || !p) return;
    var st = stageOf(p), h = '<p class="afk-lore">\u300c\u6280\u85dd\u4e0d\u6703\u56e0\u70ba\u8f2a\u8ff4\u800c\u6d88\u5931\uff0c\u53ea\u6703\u88ab\u907a\u5fd8\u3002\u628a\u6750\u6599\u62ff\u4f86\uff0c\u6211\u5e6b\u4f60\u60f3\u8d77\u4f86\u3002\u300d</p>';
    h += '<p class="note">\u76ee\u524d\uff1a' + (st ? STAGE_TXT[st].n + '\uff08' + STAGE_TXT[st].all + '\uff09' : '\u9084\u6c92\u5f37\u5316') + '\u3002\u6bcf\u500b\u89d2\u8272\u5404\u81ea\u8a08\u7b97\uff0c\u7167\u9806\u5e8f\u5347\u7d1a\uff0c\u4e00\u5b9a\u6210\u529f\u3002\u50ad\u5175\u8981\u300c\u91cd\u65b0\u62db\u52df\u300d\u624d\u6703\u7528\u5230\u65b0\u7684\u968e\u6bb5\u3002</p>';
    for (var s = 1; s <= 3; s++) {
      var done = st >= s, next = st + 1 === s, T2 = STAGE_TXT[s];
      var cost = COST[s].map(function (x) { var have = count(x[0]); return esc(nameOf(x[0])) + ' ×' + x[1].toLocaleString() + (next ? '\uff08\u80cc\u5305 ' + have.toLocaleString() + '\uff09' : ''); }).join('\u3001');
      var sig = (CLS_TXT[p.cls] && CLS_TXT[p.cls][s]) || [];
      h += '<div class="card' + (done ? ' on' : '') + '"><b>' + T2.n + (done ? '\uff08\u5b8c\u6210\uff09' : '') + '</b><p>' + T2.all + '</p>' +
        (sig.length ? '<p>' + sig.map(function (x) { return '\u30fb' + esc(x); }).join('<br>') + '</p>' : '') + '<p class="note">\u6750\u6599\uff1a' + cost + '</p>' +
        (next ? '<button type="button" data-su="1">\u5f37\u5316</button>' : '') + '</div>';
    }
    box.innerHTML = h;
  };
  var css = function () {
    if (document.getElementById('afk-skillup-css')) return;
    var s = document.createElement('style'); s.id = 'afk-skillup-css';
    s.textContent = '.afk-su{color:#e2e8f0;font-size:14px;line-height:1.7}.afk-su p{margin:6px 0}.afk-su .note{color:#cbd5e1}' +
      '.afk-su .card{border:1px solid #334155;border-radius:8px;padding:10px 12px;margin:10px 0;background:rgba(15,23,42,.6)}' +
      '.afk-su .card.on{border-color:#facc15;box-shadow:0 0 8px rgba(161,98,7,.6)}.afk-su .card b{color:#fde68a;font-size:15px}' +
      '.afk-su button{padding:6px 14px;border-radius:6px;background:#6d28d9;color:#fff;border:1px solid #a78bfa;font-size:14px;font-weight:bold}';
    document.head.appendChild(s);
  };
  var embed = function (div) {
    if (!div) return; css();
    div.innerHTML = '<div class="afk-su"><div class="box"></div></div>';
    var host = div.querySelector('.afk-su');
    host.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !b.dataset.su) return;
      var go = function () { upgrade(); render(host.querySelector('.box')); };
      var msg = '\u78ba\u5b9a\u8981\u9032\u884c\u6280\u80fd\u5f37\u5316\u55ce\uff1f\u6750\u6599\u6703\u76f4\u63a5\u6263\u6389\uff0c\u4e0d\u80fd\u9084\u539f\u3002';
      if (W.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u6280\u80fd\u5f37\u5316', message: msg, okText: '\u5f37\u5316', cancelText: '\u53d6\u6d88', onOk: go }); else if (confirm(msg)) go();
    });
    render(host.querySelector('.box'));
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      if (npcId === NPC_ID) { try { embed(document.getElementById('interaction-content')); } catch (e) {} }
      return r;
    };
  }

  var SIG_NOTE = ['\u53ec\u559a\u5f37\u529b\u5c6c\u6027\u7cbe\u9748\uff1a\u53ea\u505a\u50b7\u5bb3 +20%\uff08HP \u6c92\u52a0\uff09\uff1b\u4e09\u6539\u6210\u300c\u5168\u9ad4\u6cd5\u8853\u50b7\u5bb3 +30%\u300d', '\u7acb\u65b9\u4e09\uff1a\u6539\u6210\u300c\u6548\u679c +30%\u300d\uff08\u7acb\u65b9\u672c\u4f86\u5c31\u80fd\u540c\u6642\u5c55\u958b\uff09', '\u9b54\u6cd5\u5c4f\u969c\u4e09\uff1a\u6539\u6210\u300c\u81ea\u52d5\u91cd\u65b0\u5c55\u958b\u300d\uff08\u50ad\u5175\u6c92\u6709\u5c4f\u969c\u7684\u64cb\u62db\u5224\u5b9a\uff09',
    '\u6cf0\u5766\u4e09\uff1a\u6539\u6210\u300c\u6bcf\u6b21\u53cd\u5c04\u56de HP 1%\u300d\uff08\u5b50\u5f48\u7684\u8ff4\u907f +50 \u5beb\u6b7b\u5728\u6838\u5fc3\uff09', '\u53ea\u6709\u4f60\u672c\u4eba\u6709\uff1a\u51b0\u96ea\u98b6\u98a8\u6bcf 3 \u79d2\u3001\u6cf0\u5766\u9580\u6abb\u8207\u53cd\u5c04\u3001\u6697\u96b1\u8853\u8ff4\u907f\u5f8c\u5fc5\u7206\u3001\u93e1\u50cf\u53cd\u64ca\u3001\u4e09\u91cd\u77e2\u6700\u5f8c\u4e00\u7bad\u5fc5\u7206\u3001\u72c2\u66b4\u653b\u901f\u3001\u547c\u559a\u76df\u53cb\u4e09\uff08\u5bf5\u7269\u7b49\u4e00\u8d77\u51fa\u624b\uff09',
    '\u52c7\u731b\u610f\u5fd7\uff1a\u4fee\u7fd2\u300c\u8840\u8a93\u738b\u528d\u300d\u7684\u4eba\u7dad\u6301\u539f\u672c\u7684\u89f8\u767c\uff08\u6280\u85dd\u90a3\u4e00\u6bb5\u53e6\u5916\u64f2\uff09\uff0c\u4e0d\u63db\u6210\u5f37\u5316\u5f8c\u7684\u6578\u503c'];
  W.__afkSkillUp = { CLS_TXT: CLS_TXT, dmgOk: dmgOk, stageOf: stageOf, pctOf: pctOf, upgrade: upgrade, SIG: SIG, SIG_NOTE: SIG_NOTE, COST: COST, patchFor: patchFor, NPC_ID: NPC_ID,
    _set: function (n) { var p = P(); if (p) { p.afkSkillUp = Math.max(0, Math.min(3, n | 0)); try { calcStats(); } catch (e) {} } } };
  console.log('[AFK] \u5df2\u555f\u7528\uff1a\u6280\u80fd\u5f37\u5316\uff08\u5e2d\u7433\u795e\u6bbf \u6280\u85dd\u5c0e\u5e2b \u8587\u723e\u5a1c\uff09');
})();

}catch(e){try{console.error("[pack] afk-skillup.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (W.AFK_TOGGLES && W.AFK_TOGGLES.register) W.AFK_TOGGLES.register({ id: 'dreamquest', name: '\u5287\u60c5\u300c\u6c34\u9762\u4e0b\u7684\u8b49\u8a5e\u300d', desc: '\u5922\u57df\u93e1\u4efb\u52d9\u7dda 7 \u7ae0\uff08\u4f0a\u5967\u3001\u624e\u723e\u3001\u55ac\u3001\u8ff7\u5e7b\u68ee\u6797\u4e4b\u6bcd\u3001\u5967\u62c9\u5947\u91cc\u4e9e\u3001\u7121\u540d\u7684\u8aaa\u66f8\u4eba\uff09', group: '\u5287\u60c5', def: true });
  if (W.AFK_TOGGLES && !W.AFK_TOGGLES.enabled('dreamquest')) return;
  var L = W.__afkLore;
  if (!L || typeof DB === 'undefined' || typeof TRIAL_Q === 'undefined') { console.warn('[AFK-dreamquest] \u7f3a\u5c11 afk-lore-kit\uff0c\u7565\u904e'); return; }
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };   
  var esc = L.esc, sys = L.sys;
  var classic = function (p) { return !!(p && p.classicMode); };
  var dreamOn = function (p) { p = p || P(); return !!(p && p.sherineDream && p.sherineMad); };
  var triedFinal = function (p) { return !!(p && p.afkFinal && typeof p.afkFinal === 'object'); };
  var LINE_ID = 'dreamq';
  var STORY_NPC = 'npc_afk_storyteller', STORY_N = '\u7121\u540d\u7684\u8aaa\u66f8\u4eba';
  var IMG = 'assets/icons/items/';

  
  var Q = {
    drop: { id: 'afk_dq_drop', n: '\u5012\u6620\u91d1\u5149\u7684\u6c34\u6ef4', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u4f0a\u5a03\u738b\u570b\u7684\u6c34\u6ef4\uff0c\u672c\u8a72\u662f\u9ed1\u8272\u7684\u5922\u88e1\uff0c\u537b\u6d6e\u8457\u4e00\u9ede\u6703\u707c\u624b\u7684\u91d1\u5149\u3002' },
    grace: { id: 'afk_dq_grace', n: '\u707c\u75d5\u6069\u8cdc\u6b98\u7247', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u5f9e\u602a\u7269\u8eab\u4e0a\u525d\u4e0b\u7684\u300c\u5e2d\u7433\u7684\u6069\u8cdc\u300d\uff0c\u908a\u7de3\u7559\u8457\u8056\u5149\u7684\u707c\u75d5\u3002' },
    ledger: { id: 'afk_dq_ledger', n: '\u6b7b\u795e\u7684\u6536\u9b42\u7c3f', img: IMG + '\u53e4\u8001\u7684\u4ea4\u6613\u6587\u4ef6.png', d: '\u942e\u5200\u6b7b\u795e\u7684\u7c3f\u5b50\u3002\u4e0a\u9762\u5beb\u7684\u4ea1\u9b42\u6b78\u8655\u4e0d\u662f\u51a5\u754c\uff0c\u800c\u662f\u300c\u5929\u4e0a\u300d\u3002' },
    plan: { id: 'afk_dq_plan', n: '\u93e1\u9580\u7684\u8a2d\u8a08\u7a3f', img: IMG + '\u53e4\u4ee3\u7684\u5377\u8ef8.png', d: '\u8c61\u7259\u5854\u5b78\u8005\u756b\u7684\u93e1\u9580\u8349\u5716\uff0c\u843d\u6b3e\u4e0d\u662f\u540d\u5b57\uff0c\u800c\u662f\u4e00\u9053\u5149\u3002' },
    note: { id: 'afk_dq_note', n: '\u8001\u5e2b\u7684\u6279\u8a3b', img: IMG + '\u53e4\u4ee3\u7684\u5377\u8ef8.png', d: '\u54c8\u6c40\u4e4b\u5f71\u7559\u4e0b\u7684\u4e00\u884c\u5b57\uff1a\u300c\u9019\u6247\u9580\u53ea\u80fd\u5f9e\u5916\u9762\u958b\u3002\u300d' },
    dew: { id: 'afk_dq_dew', n: '\u767c\u5149\u7684\u751f\u547d\u4e4b\u9732', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u63d0\u5361\u723e\u6df1\u8655\u88ab\u622a\u4e0b\u7684\u751f\u547d\u4e4b\u9732\uff0c\u6b63\u767c\u8457\u4e0d\u5c6c\u65bc\u4e16\u754c\u4e4b\u6a39\u7684\u5149\u3002' },
    book: { id: 'afk_dq_book', n: '\u796d\u58c7\u7684\u4f9b\u5949\u5e33', img: IMG + '\u5996\u9b54\u641c\u7d22\u6587\u4ef6.png', d: '\u5eab\u5eab\u723e\u574e\u796d\u58c7\u7684\u5e33\u518a\uff0c\u6536\u4ef6\u4eba\u4e00\u6b04\u5beb\u7684\u4e0d\u662f\u5eab\u5eab\u723e\u574e\u3002' },
    scar: { id: 'afk_dq_scar', n: '\u9f8d\u7684\u5922\u75d5', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u56db\u9f8d\u505a\u8457\u540c\u4e00\u500b\u5922\uff1a\u6bcd\u89aa\u5728\u4e00\u5ea7\u5f88\u9ad8\u7684\u5854\u4e0a\uff0c\u88ab\u5149\u5207\u6210\u5169\u534a\u3002' },
    echo: { id: 'afk_dq_echo', n: '\u88c2\u75d5\u7684\u6838\u5fc3\u6b98\u97ff', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u5409\u723e\u5854\u65af\u6495\u958b\u7684\u88c2\u75d5\u88e1\uff0c\u6709\u4e00\u9053\u662f\u9023\u5230\u5929\u4e0a\u7684\u3002' },
    stair: { id: 'afk_dq_stair', n: '\u65b7\u88c2\u7684\u5929\u68af\u77f3', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u50b2\u6162\u4e4b\u5854\u9802\u7aef\u6389\u843d\u7684\u77f3\u584a\uff0c\u8868\u9762\u523b\u8457\u901a\u5f80\u795e\u754c\u7684\u968e\u68af\u7d0b\u3002' },
    sutra: { id: 'afk_dq_sutra', n: '\u88ab\u6539\u5beb\u7684\u7d93\u6587', img: IMG + '\u53e4\u4ee3\u7684\u5377\u8ef8.png', d: '\u9577\u8001\u5011\u85cf\u8457\u7684\u7d93\u6587\uff0c\u4e00\u9801\u4e4b\u4e2d\u6709\u5169\u7a2e\u4e0d\u540c\u6642\u4ee3\u7684\u7b46\u8de1\u3002' },
    eye: { id: 'afk_dq_eye', n: '\u6295\u5f71\u80cc\u5f8c\u7684\u91d1\u8272\u773c\u775b', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u6697\u5922\u661f\u8ff4\u7684\u6295\u5f71\u5012\u4e0b\u6642\uff0c\u80cc\u5f8c\u7559\u4e0b\u4e00\u96bb\u9084\u5728\u8f49\u52d5\u7684\u91d1\u8272\u773c\u775b\u3002' },
    wedge: { id: 'afk_dq_wedge', n: '\u5149\u4e4b\u6954\u7684\u788e\u7247', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u628a\u5922\u57df\u93e1\u91d8\u5728\u67d0\u4eba\u8996\u7dda\u5e95\u4e0b\u7684\u6954\u5b50\u788e\u7247\u3002' }
  };
  L.addItem('afk_dq_lens', { n: '\u7121\u5149\u7684\u93e1\u7247', type: 'etc', c: 'text-fuchsia-300', img: IMG + '\u539f\u77f3\u788e\u7247.png', noUse: true, noSell: true, questItem: true,
    d: '\u6620\u4e0d\u51fa\u4efb\u4f55\u5149\u7684\u93e1\u7247\u3002\u4f0a\u5967\u8aaa\uff1a\u5e36\u8457\u5b83\u6c89\u9032\u6b7b\u4ea1\u4e4b\u6d77\uff0c\u4f60\u6703\u770b\u898b\u4e00\u76f4\u5728\u770b\u4f60\u7684\u6771\u897f\u3002\uff08\u4e0d\u6703\u6d88\u8017\uff09' });

  var DREAM_TAIL = '\uff08\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\u4e16\u754c\u6389\u843d\uff09';
  var PRIDE_TOP = ['\u827e\u8389\u7d72', '\u6728\u4e43\u4f0a\u738b', '\u571f\u7cbe\u9748\u738b', '\u6c34\u7cbe\u9748\u738b', '\u98a8\u7cbe\u9748\u738b', '\u706b\u7cbe\u9748\u738b', '\u9a0e\u58eb\u8303\u5fb7'];
  var ELDERS = ['\u9577\u8001\uff0e\u742a\u5a1c', '\u9577\u8001\uff0e\u5b89\u8fea\u65af', '\u9577\u8001\uff0e\u5df4\u5854\u65af', '\u9577\u8001\uff0e\u5df4\u6d1b\u65af', '\u9577\u8001\uff0e\u5df4\u9678\u5fb7', '\u9577\u8001\uff0e\u62c9\u66fc\u65af', '\u9577\u8001\uff0e\u6cf0\u746a\u65af', '\u9577\u8001\uff0e\u827e\u8fea\u723e'];
  var DRAGONS = ['\u5b89\u5854\u745e\u65af', '\u6cd5\u5229\u6602', '\u5df4\u62c9\u5361\u65af', '\u6797\u5fb7\u62dc\u723e'];
  var PRIDE_MAPS = ['pride_91_100']; for (var pf = 91; pf <= 100; pf++) PRIDE_MAPS.push('pride_f' + pf);
  
  var RULE = {
    afk_dq_drop: { maps: ['eva_kingdom'] },
    
    afk_dq_grace: { maps: PRIDE_MAPS, normalOnly: true },
    afk_dq_ledger: { names: ['\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e', '\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e(\u652f\u914d)'] },
    afk_dq_plan: { maps: ['zone_41'] },
    afk_dq_note: { names: ['\u54c8\u6c40\u4e4b\u5f71'] },
    afk_dq_dew: { maps: ['tikal_deep'] },
    afk_dq_book: { names: ['\u63d0\u5361\u723e\u6770\u5f17\u96f7\u5eab(\u96c4)', '\u63d0\u5361\u723e\u6770\u5f17\u96f7\u5eab(\u96cc)'], uniqCap: 2 },
    afk_dq_scar: { dragon: true },
    afk_dq_echo: { names: ['\u771f\u2027\u5409\u723e\u5854\u65af'] },
    afk_dq_stair: { maps: PRIDE_MAPS, normalOnly: true },
    afk_dq_sutra: { names: ELDERS, uniq: true },
    afk_dq_eye: { dreamStar: true }
  };

  var ch = function (o) { return o; };
  var line = L.defineLine({
    id: LINE_ID, name: '\u6c34\u9762\u4e0b\u7684\u8b49\u8a5e', hostIds: ['npc_io', 'npc_afk_zal', 'npc_afk_joe', 'npc_mother', 'npc_orachilia', STORY_NPC], hostN: '\u4f0a\u5967',
    intro: '\u300c\u5973\u795e\u7684\u5922\u88e1\u5f9e\u4f86\u4e0d\u4e0b\u96e8\u3002\u6700\u8fd1\uff0c\u6c34\u9762\u4e0a\u537b\u6d6e\u8457\u5149\u3002\u300d\u2014\u2014\u4f60\u5728\u6b7b\u4ea1\u4e4b\u6d77\u6253\u5012\u7684\u5e2d\u7433\uff0c\u771f\u7684\u662f\u4f60\u4ee5\u70ba\u7684\u90a3\u500b\u4eba\u55ce\uff1f\uff08\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\u4e16\u754c\u63a5\u53d6\u3001\u6389\u843d\uff1b\u8981\u5148\u6311\u6230\u904e\u7d42\u7109\u7b2c\u4e00\u968e\u5c64\uff09',
    outro: '\u300c\u6234\u4e0a\u4e4b\u9b42\u3002\u5b83\u6bd4\u6211\u5011\u90fd\u66f4\u65e9\u77e5\u9053\u3002\u300d\u4e4b\u9b42\u767c\u51fa\u4f4e\u8a9e\uff1a\u300c\u2026\u2026\u7d42\u65bc\uff0c\u6c92\u6709\u5149\u5728\u770b\u4e86\u3002\u300d\u5e36\u8457\u7121\u5149\u7684\u93e1\u7247\uff0c\u518d\u6c89\u9032\u6b7b\u4ea1\u4e4b\u6d77\u4e00\u6b21\u5427\u3002',
    chapters: [
      ch({ lv: 80, title: '\u4e0d\u6703\u4e7e\u7684\u6dda', map: '\u4f0a\u5a03\u738b\u570b\uff08\u4efb\u4e00\u602a\u7269\uff09\u30fb\u63a5\u53d6\uff1a\u5e2d\u7433\u795e\u6bbf \u4f0a\u5967',
        story: '\u4f0a\u5967\uff1a\u300c\u5973\u795e\u7684\u5922\u88e1\u5f9e\u4f86\u4e0d\u4e0b\u96e8\u3002\u6700\u8fd1\uff0c\u6c34\u9762\u4e0a\u537b\u6d6e\u8457\u5149\u3002\u300d\u4f0a\u5a03\u738b\u570b\u662f\u6c34\u4e4b\u90fd\uff0c\u5e2d\u7433\u539f\u672c\u7684\u6c34\u4e4b\u6b0a\u67c4\u5c31\u5728\u9019\u88e1\u3002\u5922\u88e1\u7684\u6c34\u672c\u4f86\u8a72\u662f\u9ed1\u7684\u2014\u2014\u53bb\u4f0a\u5a03\u738b\u570b\u770b\u770b\uff0c\u6c34\u662f\u5f9e\u90a3\u88e1\u958b\u59cb\u8b8a\u4eae\u7684\u3002',
        reqs: [Object.assign({ need: 30, mobs: [] }, Q.drop, { d: Q.drop.d + DREAM_TAIL })],
        first: [['sherine_crystal', 30], ['afk_dream_crystal', 100], ['afk_mio_shard', 20]] }),
      ch({ lv: 80, title: '\u6069\u8cdc\u7684\u984f\u8272', map: '\u50b2\u6162\u4e4b\u5854 91\uff5e100 \u6a13\uff08\u4e00\u822c\u602a\uff0b\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e\uff09\u30fb\u63a5\u53d6\uff1a\u5e2d\u7433\u795e\u6bbf \u624e\u723e',
        story: '\u624e\u723e\uff1a\u300c\u6211\u6536\u4e86\u4e00\u8f29\u5b50\u7684\u9b42\uff0c\u5f9e\u6c92\u898b\u904e\u6703\u767c\u5149\u7684\u3002\u300d\u602a\u7269\u8eab\u4e0a\u7684\u300c\u5e2d\u7433\u7684\u6069\u8cdc\u300d\u5e36\u8457\u8056\u5149\u7684\u707c\u75d5\uff1b\u942e\u5200\u6b7b\u795e\u7684\u6536\u9b42\u7c3f\u4e0a\u5beb\u8457\uff1a\u6b78\u8655\u2014\u2014\u5929\u4e0a\u3002\u51a5\u754c\u7684\u5973\u4e3b\u4eba\uff0c\u4ec0\u9ebc\u6642\u5019\u6539\u4f4f\u5230\u5929\u4e0a\u4e86\uff1f',
        reqs: [Object.assign({ need: 40, mobs: [] }, Q.grace, { d: Q.grace.d + DREAM_TAIL }), Object.assign({ need: 3, mobs: [] }, Q.ledger, { d: Q.ledger.d + DREAM_TAIL })],
        first: [['afk_hell_essence', 10], ['afk_asc_shard', 3], ['mat_soulstone_shard', 50]] }),
      ch({ lv: 80, title: '\u8c61\u7259\u5854\u7684\u93e1\u9580', map: '\u8c61\u7259\u5854 8 \u6a13\uff08\u4e00\u822c\u602a\uff09\uff0b\u54c8\u6c40\u4e4b\u5f71\u30fb\u63a5\u53d6\uff1a\u8c61\u7259\u5854 \u9b54\u6cd5\u5e2b \u55ac\uff08\u8981\u5148\u5b8c\u6210\u300c\u77e5\u8b58\u8207\u80cc\u53db\u300d\uff09',
        story: '\u55ac\uff1a\u300c\u4f60\u6bcf\u6b21\u6c89\u9032\u6b7b\u4ea1\u4e4b\u6d77\uff0c\u662f\u8ab0\u958b\u7684\u9580\uff1f\u4f60\u60f3\u904e\u55ce\uff1f\u300d\u8c61\u7259\u5854\u5f88\u4e45\u4ee5\u524d\u9020\u904e\u300c\u908a\u7de3\u5361\u746a\u6d1b\u5361\u300d\uff0c\u80fd\u8b93\u4eba\u50b3\u9001\u9032\u5225\u4eba\u7684\u5922\u3002\u6700\u8fd1\u6709\u4eba\u5e36\u8457\u6bb7\u6d77\u85a9\u7684\u795e\u8aed\uff0c\u8981\u5b78\u8005\u9020\u4e00\u6247\u76f4\u901a\u795e\u660e\u4e4b\u5922\u7684\u93e1\u9580\u2014\u2014\u5854\u62c9\u65af\u62d2\u7d55\u4e86\uff0c\u88ab\u9010\u51fa\u5854\u7684\u90a3\u6279\u5b78\u8005\u7b54\u61c9\u4e86\u3002',
        reqs: [Object.assign({ need: 25, mobs: [] }, Q.plan, { d: Q.plan.d + DREAM_TAIL }), Object.assign({ need: 1, mobs: [] }, Q.note, { d: Q.note.d + DREAM_TAIL })],
        first: [['afk_reverie_crystal', 5], ['ttmi_7102', 500], ['afk_cancel_scroll', 20]] }),
      ch({ lv: 80, title: '\u88ab\u622a\u4e0b\u7684\u9732\u6c34', map: '\u63d0\u5361\u723e\u795e\u5edf\u5730\u5340\u6df1\u8655\uff08\u4e00\u822c\u602a\uff09\uff0b\u5eab\u5eab\u723e\u574e\u796d\u58c7 \u6770\u5f17\u96f7\u5eab\u30fb\u63a5\u53d6\uff1a\u5996\u7cbe\u68ee\u6797 \u8ff7\u5e7b\u68ee\u6797\u4e4b\u6bcd',
        story: '\u8ff7\u5e7b\u68ee\u6797\u4e4b\u6bcd\uff1a\u300c\u54c8\u723e\u5df4\u65af\u7761\u4e86\uff0c\u6a39\u537b\u9084\u5728\u8b8a\u8f15\u3002\u300d\u751f\u547d\u4e4b\u9732\u88ab\u622a\u4e0b\u4f9b\u5949\u5eab\u5eab\u723e\u574e\uff0c\u5e33\u4e0a\u5beb\u7684\u6536\u4ef6\u4eba\u537b\u4e0d\u662f\u5eab\u5eab\u723e\u574e\uff1b\u796d\u58c7\u4e0a\u4f9b\u5949\u7684\u4e0d\u662f\u795e\u50cf\uff0c\u662f\u4e00\u9762\u93e1\u5b50\u3002\u4e16\u754c\u4e4b\u6a39\u6b63\u5728\u88ab\u5438\uff0c\u5438\u7684\u4eba\u4e0d\u662f\u54c8\u723e\u5df4\u65af\u3002',
        reqs: [Object.assign({ need: 30, mobs: [] }, Q.dew, { d: Q.dew.d + DREAM_TAIL }), Object.assign({ need: 4, mobs: [] }, Q.book, { d: Q.book.d + '\uff08\u6770\u5f17\u96f7\u5eab\u96c4\u3001\u96cc\u5404 2 \u672c\uff09' + DREAM_TAIL })],
        first: [['afk_void_stone', 2], ['afk_lament_gem', 50]], dia: 200 }),
      ch({ lv: 80, title: '\u6bcd\u89aa\u88ab\u5207\u958b\u7684\u90a3\u4e00\u591c', map: '\u56db\u9f8d\u5de2\u7a74\uff08\u4efb\u4e00\u968e\u7684\u56db\u689d\u9f8d\u5404\u4e00\u6b21\uff09\uff0b\u7570\u754c\u796d\u58c7 \u771f\u2027\u5409\u723e\u5854\u65af\u30fb\u63a5\u53d6\uff1a\u71c3\u67f3\u6751 \u5967\u62c9\u5947\u91cc\u4e9e\uff08\u8981\u6253\u8d0f\u7d42\u7109\u7b2c\u4e8c\u968e\u5c64\uff09',
        story: '\u5967\u62c9\u5947\u91cc\u4e9e\uff1a\u300c\u7b2c\u4e00\u6b21\u8af8\u795e\u4e4b\u6230\uff0c\u6211\u6c42\u904e\u6bcd\u89aa\u4f4f\u624b\u3002\u9019\u4e00\u6b21\u2026\u2026\u6211\u60f3\u6c42\u7684\u662f\u53e6\u4e00\u4f4d\u3002\u300d\u56db\u9f8d\u505a\u8457\u540c\u4e00\u500b\u5922\uff1a\u6bcd\u89aa\u5728\u4e00\u5ea7\u5f88\u9ad8\u7684\u5854\u4e0a\u88ab\u5149\u5207\u6210\u5169\u534a\u3002\u5409\u723e\u5854\u65af\u7684\u6b98\u97ff\u8b49\u660e\uff0c\u4ed6\u6495\u958b\u7684\u88c2\u75d5\u6709\u4e00\u9053\u662f\u9023\u5230\u5929\u4e0a\u7684\u3002',
        reqs: [Object.assign({ need: 4, mobs: [] }, Q.scar, { d: Q.scar.d + '\uff08\u5b89\u5854\u745e\u65af\u3001\u6cd5\u5229\u6602\u3001\u5df4\u62c9\u5361\u65af\u3001\u6797\u5fb7\u62dc\u723e\u5404\u4e00\u6b21\uff09' + DREAM_TAIL }), Object.assign({ need: 1, mobs: [] }, Q.echo, { d: Q.echo.d + DREAM_TAIL })],
        first: [['afk_fate_unlock', 1], ['afk_asc_stone_wpn', 1], ['afk_hp_scale', 5]] }),
      ch({ lv: 80, title: '\u62dc\u6eab\u7684\u5929\u68af', map: '\u50b2\u6162\u4e4b\u5854 91\uff5e100 \u6a13\uff08\u4e00\u822c\u602a\uff09\uff0b\u683c\u862d\u80af\u795e\u6bbf\uff0e\u9577\u8001\u4e4b\u5ba4 \u516b\u4f4d\u9577\u8001\u30fb\u63a5\u53d6\uff1a\u5e2d\u7433\u795e\u6bbf \u7121\u540d\u7684\u8aaa\u66f8\u4eba',
        story: '\u8aaa\u66f8\u4eba\uff1a\u300c\u4eba\u985e\u6539\u5beb\u904e\u4e00\u6b21\u795e\u8a71\uff0c\u6211\u7b11\u4e86\u3002\u9019\u4e00\u6b21\u6539\u5beb\u7684\u662f\u795e\u81ea\u5df1\uff0c\u6211\u7b11\u4e0d\u51fa\u4f86\u3002\u300d\u62dc\u6eab\u7684\u5854\u9802\u9084\u9023\u8457\u795e\u754c\u7684\u9580\u3002\u5929\u4f7f\u963f\u7d0d\u91d1\u5e36\u8457\u5e2d\u7433\u8d70\u4e0a\u9019\u5ea7\u5854\uff0c\u5c0d\u5979\u8aaa\u300c\u6bcd\u89aa\u9858\u610f\u8b93\u59b3\u56de\u4f86\u300d\u3002\u5979\u8d70\u5230\u7b2c\u4e5d\u5341\u4e5d\u5c64\uff0c\u9580\u88e1\u6620\u8457\u4e00\u7247\u6c92\u6709\u898b\u904e\u7684\u5929\u7a7a\u2014\u2014\u90a3\u662f\u5979\u6700\u5f8c\u4e00\u6b21\u5b8c\u6574\u5730\u56de\u982d\u3002',
        reqs: [Object.assign({ need: 40, mobs: [] }, Q.stair, { d: Q.stair.d + DREAM_TAIL }), Object.assign({ need: 8, mobs: [] }, Q.sutra, { d: Q.sutra.d + '\uff08\u516b\u4f4d\u9577\u8001\u5404\u4e00\u9801\uff09' + DREAM_TAIL })],
        first: [['afk_abyss_key', 3], ['afk_dark_stardust', 20], ['afk_asc_stone_arm', 1]] }),
      ch({ lv: 80, title: '\u76e3\u8996\u4e4b\u773c', map: '\u6697\u5922\u661f\u8ff4\uff08\u8a66\u7149\u982d\u76ee\uff09\uff0b\u6642\u7a7a\u88c2\u75d5\uff08\u5922\u57df\u93e1\uff0c\u6490\u904e 30 \u5206\u9418\uff09\u30fb\u63a5\u53d6\uff1a\u5e2d\u7433\u795e\u6bbf \u4f0a\u5967\uff08\u4ea4\u4ed8\u6642\u8981\u88dd\u8457\u7cb9\u7149\u904e\u7684\u4e4b\u9b42\uff09',
        story: '\u4f0a\u5967\uff1a\u300c\u4f60\u4e00\u76f4\u4ee5\u70ba\u5929\u4e0a\u90a3\u500b\u662f\u6708\u4eae\u5427\uff1f\u6b7b\u4ea1\u4e4b\u6d77\u6c92\u6709\u6708\u4eae\u3002\u300d\u6697\u5922\u661f\u8ff4\u7684\u5922\u5883\u8005\u6295\u5f71\uff0c\u662f\u6709\u4eba\u7528\u4f86\u89c0\u5bdf\u5f37\u8005\u3001\u8a18\u9304\u6230\u6cd5\u7684\u773c\u775b\uff1b\u5149\u4e4b\u6954\u628a\u5922\u57df\u93e1\u91d8\u5728\u5979\u7684\u8996\u7dda\u5e95\u4e0b\u3002\u6253\u788e\u773c\u775b\u3001\u62ff\u56de\u6954\u7247\uff0c\u6234\u4e0a\u4e4b\u9b42\u2014\u2014\u5b83\u6bd4\u6211\u5011\u90fd\u66f4\u65e9\u77e5\u9053\u3002',
        reqs: [Object.assign({ need: 3, mobs: [] }, Q.eye, { d: Q.eye.d + DREAM_TAIL }), Object.assign({ need: 1, mobs: [] }, Q.wedge, { d: Q.wedge.d + '\uff08\u5e2d\u7433\u5922\u57df\u93e1\u7684\u6642\u7a7a\u88c2\u75d5\u6490\u904e 30 \u5206\u9418\uff0c\u7d50\u7b97\u6642\u53d6\u5f97\uff09' })],
        first: [['afk_runebox_3', 1], ['afk_dream_dust', 100], ['afk_fate_unlock', 1], ['afk_dq_lens', 1]],
        
        onDone: function (p) { try { var used = !!(p && p.afkFinalTier && p.afkFinalTier.t3), sw = !!(p && p.afkStarWeaver); if ((used || sw) && W.__afkTruthTalk) setTimeout(function () { W.__afkTruthTalk(p); }, 1500); } catch (e) {} } })
    ]
  });

  var keyOf = function (i, p) { return L.keyOf(line, i, QC(p || P() || {}) || ''); };
  var chIndexOfKey = function (key) { var m = /^afkL_dreamq_(\d+)_/.exec(String(key || '')); return m ? Number(m[1]) - 1 : -1; };
  var have = function (id) { return typeof questCountId === 'function' ? questCountId(id) : 0; };
  var state = function (p) { p.afkDreamQ = p.afkDreamQ && typeof p.afkDreamQ === 'object' ? p.afkDreamQ : {}; return p.afkDreamQ; };
  var soulRefined = function (p) { var e = p && p.eq && p.eq.rem_soul; return !!(e && typeof e.seteff === 'string' && e.seteff.charAt(e.seteff.length - 1) === '\u5922'); };
  var hardinDone = function (p) { return trialQStateFor(p, 'afkL_hardin_7_' + QC(p)) === 2; };
  var tier2Won = function (p) { return !!(p.afkFinalTier && p.afkFinalTier.t2 === 'win'); };

  
  var gate = function (i, p) {
    if (classic(p)) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u9019\u689d\u5287\u60c5\u3002';
    if (!dreamOn(p)) return '\u53ea\u6709\u5728\u5e2d\u7433\u5922\u57df\u93e1\u4e16\u754c\u624d\u80fd\u63a5\u53d6\uff08\u5411\u5e2d\u7433\u7948\u79b1\u958b\u555f\uff09\u3002';
    if (!triedFinal(p)) return '\u5148\u53bb\u6b7b\u4ea1\u4e4b\u6d77\u6311\u6230\u4e00\u6b21\u7d42\u7109\u7b2c\u4e00\u968e\u5c64\u3002';
    if (i === 2 && !hardinDone(p)) return '\u9b54\u6cd5\u5e2b \u55ac\uff1a\u300c\u5148\u628a\u8001\u5e2b\u7684\u4e8b\u4e86\u7d50\u3002\u300d\uff08\u8981\u5148\u5b8c\u6210\u300c\u77e5\u8b58\u8207\u80cc\u53db\u300d\u7b2c 7 \u7ae0\uff09';
    if (i === 4 && !tier2Won(p)) return '\u5967\u62c9\u5947\u91cc\u4e9e\uff1a\u300c\u4f60\u9084\u6c92\u898b\u904e\u5e7b\u5f71\u80cc\u5f8c\u7684\u5979\u3002\u300d\uff08\u8981\u5148\u6253\u8d0f\u7d42\u7109\u7b2c\u4e8c\u968e\u5c64\uff09';
    return '';
  };

  
  (W.__afkQGates = W.__afkQGates || []).push(function (key, p) { var i = chIndexOfKey(key); return i >= 0 && p ? gate(i, p) : ''; });
  (W.__afkQDoneGates = W.__afkQDoneGates || []).push(function (key, p) { return chIndexOfKey(key) === 6 && p && !soulRefined(p) ? '\u4f0a\u5967\uff1a\u300c\u6234\u4e0a\u7cb9\u7149\u904e\u7684\u4e4b\u9b42\u518d\u4f86\u3002\u300d\uff08\u968a\u54e1\u8981\u88dd\u8457\u7cb9\u7149\u904e\u7684\u4e4b\u9b42\u624d\u80fd\u4ea4\u4ed8\uff09' : ''; });
  if (typeof W.trialQAccept === 'function') {
    var oAcc = W.trialQAccept;
    W.trialQAccept = function (key) {
      var i = chIndexOfKey(key), p = P();
      if (i >= 0 && p) { var why = gate(i, p); if (why) { sys('<span class="text-amber-300">' + esc(why) + '</span>'); return; } }
      return oAcc.apply(this, arguments);
    };
  }
  if (typeof W.trialQComplete === 'function') {
    var oDone = W.trialQComplete;
    W.trialQComplete = function (key) {
      var i = chIndexOfKey(key), p = P(), before = i >= 0 ? trialQState(key) : 0;
      if (i === 6 && p && !soulRefined(p)) { sys('<span class="text-amber-300">\u4f0a\u5967\uff1a\u300c\u6234\u4e0a\u7cb9\u7149\u904e\u7684\u4e4b\u9b42\u518d\u4f86\u3002\u300d\uff08\u8981\u88dd\u8457\u7cb9\u7149\u904e\u7684\u4e4b\u9b42\u624d\u80fd\u4ea4\u4ed8\uff09</span>'); return; }
      var r = oDone.apply(this, arguments);
      try {
        if (i >= 0 && p && before === 1 && trialQState(key) === 2) {
          var c = line.chapters[i];
          if (c.dia && typeof W.pandoraAdjustSharedDiamonds === 'function') { W.pandoraAdjustSharedDiamonds(c.dia); sys('<span class="text-amber-200">\u53e6\u5916\u5f97\u5230 \u9f8d\u4e4b\u947d\u77f3 ×' + c.dia + '</span>'); }
          if (i === 6) sys('<span class="text-fuchsia-300 font-bold">\u4e4b\u9b42\u767c\u51fa\u4f4e\u8a9e\uff1a\u300c\u2026\u2026\u7d42\u65bc\uff0c\u6c92\u6709\u5149\u5728\u770b\u4e86\u3002\u300d</span>');
          try { saveGame(); } catch (e) {}
        }
      } catch (e) { console.warn('[AFK-dreamquest] done', e); }
      return r;
    };
  }

  
  var giveOne = function (p, id, why) {
    try { gainItem(id, 1, true, true); } catch (e) { return; }
    var d = DB.items[id] || {};
    sys('<span class="text-fuchsia-300">\u2726 \u6c34\u9762\u4e0b\u7684\u8b49\u8a5e\uff1a\u53d6\u5f97 ' + esc(d.n || id) + '\uff08' + Math.min(have(id), needOf(id)) + '\uff0f' + needOf(id) + '\uff09' + (why ? '\u30fb' + esc(why) : '') + '</span>');
  };
  var NEED = {};
  line.chapters.forEach(function (c, i) { c.reqs.forEach(function (r) { NEED[r.id] = { need: r.need, i: i }; }); });
  var needOf = function (id) { return (NEED[id] || {}).need || 0; };
  var activeFor = function (id, p) { var x = NEED[id]; if (!x) return false; return trialQStateFor(p, keyOf(x.i, p)) === 1 && have(id) < x.need; };
  var dragonOf = function (n) { n = String(n || ''); for (var j = 0; j < DRAGONS.length; j++) if (n.indexOf(DRAGONS[j]) >= 0) return DRAGONS[j]; return ''; };
  function onKill(m) {
    var p = P(); if (!p || !m || classic(p) || !dreamOn(p)) return;
    var map = (typeof mapState !== 'undefined' && mapState) ? mapState.current : '', n = m.n || '';
    Object.keys(RULE).forEach(function (id) {
      if (!activeFor(id, p)) return;
      var r = RULE[id], st = state(p), hit = false, why = '';
      if (r.maps && r.maps.indexOf(map) >= 0 && !(r.normalOnly && m.boss)) hit = true;
      
      if (r.uniqCap && st.altar) { var tot = 0; for (var an in st.altar) tot += st.altar[an] || 0; if (tot > have(id)) st.altar = {}; }
      
      if (r.uniq && st.elders) { var te = 0; for (var en in st.elders) te += st.elders[en] ? 1 : 0; if (te > have(id)) st.elders = {}; }
      if (r.dragon && st.dragons) { var td = 0; for (var dn in st.dragons) td += st.dragons[dn] ? 1 : 0; if (td > have(id)) st.dragons = {}; }
      var nm = r.names ? r.names.filter(function (x) { return n === x || n.indexOf(x) >= 0; })[0] : null;
      var nn = nm || n;
      if (r.names && r.names.indexOf(nn) >= 0) {
        if (r.uniq) { st.elders = st.elders || {}; if (!st.elders[nn]) { st.elders[nn] = 1; hit = true; why = nn; } }
        else if (r.uniqCap) { st.altar = st.altar || {}; var c = st.altar[nn] || 0; if (c < r.uniqCap) { st.altar[nn] = c + 1; hit = true; why = nn; } }
        else hit = true;
      }
      if (r.dragon && m.boss) { var dg = dragonOf(n); st.dragons = st.dragons || {}; if (dg && !st.dragons[dg]) { st.dragons[dg] = 1; hit = true; why = dg; } }
      if (r.dreamStar && m._dreamStar) hit = true;
      if (hit) giveOne(p, id, why);
    });
  }
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = null;
      try { m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null; if (m && (m._dead || m.curHp > 0 && !m._dqDying)) {   } } catch (e) {}
      var snap = m ? { n: m.n, boss: !!m.boss, _dreamStar: !!m._dreamStar, dead: !!m._dead } : null;
      var r = oKill.apply(this, arguments);
      try { if (snap && !snap.dead) onKill(snap); } catch (e) { console.warn('[AFK-dreamquest] kill', e); }
      return r;
    };
  }
  
  if (typeof W.riftEndRun === 'function') {
    var oEnd = W.riftEndRun;
    W.riftEndRun = function () {
      var r = oEnd.apply(this, arguments);
      try {
        var p = P(), info = p && p.afkRift2Reward;
        if (p && info && info.mode === 'dream' && info.min >= 30 && activeFor('afk_dq_wedge', p) && info !== state(p).lastRift) { state(p).lastRift = info; giveOne(p, 'afk_dq_wedge', '\u6490\u904e ' + Math.floor(info.min) + ' \u5206\u9418'); }
      } catch (e) { console.warn('[AFK-dreamquest] rift', e); }
      return r;
    };
  }

  
  L.addNpc('town_sherine', { id: STORY_NPC, n: STORY_N, title: '\u5287\u60c5', type: 'quest', classicHide: true,
    d: '\u9ad8\u5927\u7684\u8001\u4eba\uff0c\u5f71\u5b50\u6bd4\u4ed6\u672c\u4eba\u5927\u5f88\u591a\u3002\u4ed6\u8aaa\u81ea\u5df1\u53ea\u662f\u500b\u8b1b\u6545\u4e8b\u7684\u4eba\uff0c\u8b1b\u7684\u537b\u7e3d\u662f\u773e\u795e\u7684\u4e8b\u3002' }, '1254', [60, 72]);   
  var storyVisible = function (p) { if (p && !classic(p) && W.AFK_RIFTQ && trialQStateFor(p, W.AFK_RIFTQ.keyR(4, p)) === 2) return true;   
    return !!(p && !classic(p) && dreamOn(p) && trialQStateFor(p, keyOf(4, p)) === 2); };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try {
        if (npcId === STORY_NPC) {
          var div = document.getElementById('interaction-content'), p = P();
          if (div && p && !storyVisible(p)) div.innerHTML = '<div class="text-sm text-slate-400">\u8aaa\u66f8\u4eba\u770b\u4e86\u4f60\u4e00\u773c\uff0c\u6c92\u6709\u8aaa\u8a71\u3002</div>';
        }
      } catch (e) {}
      return r;
    };
  }

  W.AFK_DREAMQ = { line: line, keyOf: keyOf, gate: gate, rule: RULE, onKill: onKill, soulRefined: soulRefined };
  console.log('[AFK-dreamquest] \u5df2\u555f\u7528\uff1a\u5922\u57df\u93e1\u4efb\u52d9\u7dda\u300c\u6c34\u9762\u4e0b\u7684\u8b49\u8a5e\u300d7 \u7ae0');
})();

}catch(e){try{console.error("[pack] afk-dreamquest.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (W.AFK_TOGGLES && W.AFK_TOGGLES.register) W.AFK_TOGGLES.register({ id: 'evolve', name: '\u8077\u696d\u9032\u5316', desc: '\u5e2d\u7433\u795e\u6bbf \u6280\u85dd\u5c0e\u5e2b \u8587\u723e\u5a1c\uff1a\u4ea4\u51fa\u540c\u8077\u696d\u5b58\u6a94\uff0c\u4e09\u6bb5\u9032\u5316\uff08\u6d41\u6d3e\u3001\u5149\u74b0\uff09', group: '\u6210\u9577', def: true });
  if (W.AFK_TOGGLES && !W.AFK_TOGGLES.enabled('evolve')) return;
  if (typeof DB === 'undefined') return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var NPC_ID = 'npc_afk_skillup', USED_KEY = 'afk_evo_used_v1';
  var CLS_N = { knight: '\u9a0e\u58eb', mage: '\u6cd5\u5e2b', elf: '\u5996\u7cbe', dark: '\u9ed1\u6697\u5996\u7cbe', illusion: '\u5e7b\u8853\u58eb', dragon: '\u9f8d\u9a0e\u58eb', warrior: '\u6230\u58eb', royal: '\u738b\u65cf' };

  
  
  
  
  
  
  var AURA_SUMMON = [{ comp: 10 }, { compTaken: 15 }], AURA_SUMMON_X = [{ comp: 12 }, { compTaken: 18 }];
  var AURA_BURST = [{ dmg: 5 }, { crit: 10 }], AURA_BURST_X = [{ dmg: 6 }, { crit: 12 }];
  var S = {
    mage_minion: { cls: 'mage', n: '\u7737\u5c6c\u4e4b\u4e3b', type: '\u53ec\u559a\u30fb\u672c\u8077\uff08\u53ec\u559a\u7cbe\u901a\uff09', st: [
      { comp: [{ k: ['summon'], hp: 20, dmg: 20 }], t: '\u53ec\u559a\u8853\u3001\u9020\u5c4d\u8853\u7684\u7737\u5c6c HP\u3001\u50b7\u5bb3 +20%' },
      { comp: [{ k: ['summon'], hp: 10, dmg: 10 }], t: '\u7737\u5c6c HP\u3001\u50b7\u5bb3\u518d +10%\uff1b\u53ec\u559a\u8853\u591a\u53ec 1 \u96bb' },
      { comp: [{ k: ['summon'], hp: 30, dmg: 30 }], t: '\u7737\u5c6c\u7e7c\u627f\u4f60\u7684\u529b\u91cf\uff1aHP\u3001\u50b7\u5bb3\u518d +30%\uff1b\u7737\u5c6c\u6bcf\u4e00\u4e0b 20% \u6a5f\u7387\u66ff\u4f60\u65bd\u6cd5\uff08\u518d\u6253\u4e00\u6b21\u540c\u6a23\u7684\u50b7\u5bb3\uff09' }], aura: AURA_SUMMON },
    mage_spirit: { cls: 'mage', n: '\u7cbe\u9748\u4f7f', type: '\u53ec\u559a\u30fb\u6df7\u5408\uff08\u501f\u5996\u7cbe\uff0c\u5f37\u5316\u53ec\u559a\u6548\u679c\uff09', st: [
      { comp: [{ k: ['summon'], dmg: 48 }], t: '\u7737\u5c6c\u50b7\u5bb3 +48%\uff08\u542b\u5c6c\u6027\u9644\u52a0 24%\uff09' },
      { comp: [{ k: ['summon'], dmg: 18 }], t: '\u7737\u5c6c\u50b7\u5bb3\u518d +18%\uff1b\u7737\u5c6c\u6bcf\u4e00\u4e0b 15% \u6a5f\u7387\u653e\u51fa\u540c\u5c6c\u6027\u7684\u5168\u9ad4\u6cd5\u8853\uff08\u5176\u4ed6\u6575\u4eba\u5404\u53d7 50%\uff09' },
      { comp: [{ k: ['summon'], hp: 36, dmg: 36 }], t: '\u7737\u5c6c\u7e7c\u627f\u4f60\u7684\u529b\u91cf\uff1aHP\u3001\u50b7\u5bb3\u518d +36%' }], aura: AURA_SUMMON_X },
    elf_king: { cls: 'elf', n: '\u7cbe\u9748\u738b\u7684\u5951\u7d04', type: '\u53ec\u559a\u30fb\u672c\u8077\uff08\u7cbe\u9748\u7cbe\u901a\uff09', st: [
      { comp: [{ k: ['spirit'], hp: 20, dmg: 20 }], t: '\u7cbe\u9748\u738b HP\u3001\u50b7\u5bb3 +20%' },
      { comp: [{ k: ['spirit'], dmg: 15 }], t: '\u7cbe\u9748\u738b\u50b7\u5bb3\u518d +15%\uff1b\u53ec\u559a\u5c6c\u6027\u7cbe\u9748\u6642\u591a\u53ec\u4e00\u96bb' },
      { comp: [{ k: ['spirit'], hp: 30, dmg: 30 }], t: '\u7cbe\u9748\u738b\u7e7c\u627f\u4f60\u7684\u529b\u91cf\uff1aHP\u3001\u50b7\u5bb3\u518d +30%' }], aura: AURA_SUMMON },
    illu_legion: { cls: 'illusion', n: '\u5e7b\u8c61\u8ecd\u5718', type: '\u53ec\u559a\u30fb\u672c\u8077\uff08\u5e7b\u8853\u7cbe\u901a\uff09', st: [
      { comp: [{ k: ['summon'], dmg: 20 }], t: '\u5e7b\u8c61\u50b7\u5bb3 +20%' },
      { comp: [{ k: ['summon'], hp: 20, dmg: 15 }], t: '\u5e7b\u8c61 HP +20%\u3001\u50b7\u5bb3\u518d +15%\uff1b\u53ec\u559a\u6642\u591a\u53ec 1 \u96bb' },
      { comp: [{ k: ['summon'], hp: 30, dmg: 30 }], t: '\u5e7b\u8c61\u7e7c\u627f\u4f60\u7684\u667a\u529b\uff1aHP\u3001\u50b7\u5bb3\u518d +30%' }], aura: AURA_SUMMON },
    dragon_brood: { cls: 'dragon', n: '\u9f8d\u4e4b\u7737\u5c6c', type: '\u53ec\u559a\u30fb\u6df7\u5408\uff08\u501f\u6cd5\u5e2b\u53ec\u559a\uff09', st: [
      { comp: [{ k: ['summon', 'pet'], hp: 12, dmg: 24 }], t: '\u4f60\u7684\u53ec\u559a\u7269\u3001\u5bf5\u7269\u50b7\u5bb3 +24%\u3001HP +12%\uff1b\u5e7c\u9f8d\u8ddf\u8457\u4f60\uff0c\u6bcf 15 \u79d2\u5410\u606f\u4e00\u6b21\uff08\u5168\u9ad4\u6575\u4eba\u5404\u53d7\u4f60\u6700\u8fd1\u4e00\u64ca\u7684 100%\uff09' },
      { comp: [{ k: ['summon', 'pet'], dmg: 18 }], t: '\u50b7\u5bb3\u518d +18%' },
      { comp: [{ k: ['summon', 'pet'], hp: 36, dmg: 36 }], t: '\u7e7c\u627f\u4f60\u7684\u529b\u91cf\uff1aHP\u3001\u50b7\u5bb3\u518d +36%' }], aura: AURA_SUMMON_X },
    warrior_cry: { cls: 'warrior', n: '\u6230\u543c\u7d71\u5e25', type: '\u53ec\u559a\u30fb\u6df7\u5408\uff08\u501f\u738b\u65cf\u865f\u4ee4\uff0c\u4f5c\u7528\u5728\u50ad\u5175\u8207\u57ce\u5821\u8b77\u885b\uff09', st: [
      { team: 12, t: '\u50ad\u5175\u3001\u57ce\u5821\u8b77\u885b\u9020\u6210\u7684\u50b7\u5bb3 +12%' },
      { team: 12, t: '\u6230\u543c\uff1a\u50ad\u5175\u3001\u8b77\u885b\u9020\u6210\u7684\u50b7\u5bb3\u518d +12%' },
      { team: 12, t: '\u50ad\u5175\u3001\u8b77\u885b\u9020\u6210\u7684\u50b7\u5bb3\u518d +12%\uff1b\u50ad\u5175\u4e0d\u5403\u6b21\u5143\u88c2\u7e2b\u7684\u65ac\u6bba\u7dda\uff0c\u53d7\u5230\u81f4\u547d\u50b7\u5bb3\u6642\u6490\u4f4f 1 HP\uff08\u6bcf\u4eba 60 \u79d2\u4e00\u6b21\uff09' }], aura: AURA_SUMMON_X },
    royal_pet: { cls: 'royal', n: '\u738b\u8005\u7684\u5925\u4f34', type: '\u5bf5\u7269\u30fb\u672c\u8077\uff08\u5925\u4f34\u7cbe\u901a\uff09', st: [
      { comp: [{ k: ['pet'], hp: 20, dmg: 20 }], t: '\u51fa\u6230\u5bf5\u7269 HP\u3001\u50b7\u5bb3 +20%' },
      { comp: [{ k: ['pet'], hp: 10, dmg: 15 }], t: '\u5bf5\u7269 HP +10%\u3001\u50b7\u5bb3\u518d +15%\uff1b\u5bf5\u7269\u51fa\u6230\u4e0a\u9650 +1' },
      { comp: [{ k: ['pet'], hp: 30, dmg: 30 }], t: '\u5bf5\u7269\u7e7c\u627f\u4f60\u7684\u529b\u91cf\uff1aHP\u3001\u50b7\u5bb3\u518d +30%' }], aura: AURA_SUMMON },
    illu_beast: { cls: 'illusion', n: '\u5e7b\u7378\u4f7f', type: '\u5bf5\u7269\u30fb\u6df7\u5408\uff08\u501f\u738b\u65cf\u5925\u4f34\uff09', st: [
      { comp: [{ k: ['pet'], hp: 24, dmg: 24 }], t: '\u51fa\u6230\u5bf5\u7269\u50b7\u5bb3\u3001HP +24%' },
      { comp: [{ k: ['pet'], dmg: 12 }], t: '\u5bf5\u7269\u50b7\u5bb3\u518d +12%\uff1b\u5bf5\u7269\u6bcf\u4e00\u4e0b 10% \u6a5f\u7387\u8b93\u76ee\u6a19\u6df7\u4e82 3 \u79d2\uff08\u982d\u76ee\u7121\u6548\uff09' },
      { comp: [{ k: ['pet'], hp: 36, dmg: 36 }], t: '\u5bf5\u7269\u7e7c\u627f\u4f60\u7684\u667a\u529b\uff1aHP\u3001\u50b7\u5bb3\u518d +36%' }], aura: AURA_SUMMON_X },
    royal_morale: { cls: 'royal', n: '\u58eb\u6c23\u7206\u767c', type: '\u7206\u767c\u30fb\u672c\u8077\uff08\u8840\u76df\u7cbe\u901a\uff09\u2014\u2014\u53ea\u7d66\u968a\u4f0d\uff0c\u4f60\u672c\u4eba\u5403\u4e0d\u5230', st: [
      { team: 5, comp: [{ k: ['pet', 'summon', 'spirit'], dmg: 5 }], t: '\u968a\u4f0d\uff08\u4e0d\u542b\u4f60\uff09\u7206\u64ca\u50b7\u5bb3 +15%\uff08\u63db\u7b97\u50b7\u5bb3 +5%\uff09' },
      { team: 6, comp: [{ k: ['pet', 'summon', 'spirit'], dmg: 6 }], t: '\u58eb\u6c23\u9ad8\u6602\uff1a\u968a\u4f0d\u653b\u64ca\u901f\u5ea6\u3001\u7206\u64ca\u7387\u63d0\u5347\uff08\u63db\u7b97\u50b7\u5bb3 +6%\uff09' },
      { teamLow: 10, t: '\u982d\u76ee HP \u4f4e\u65bc 30% \u6642\uff0c\u968a\u4f0d\u7206\u64ca\u50b7\u5bb3\u518d +30%\uff08\u63db\u7b97\u50b7\u5bb3 +10%\uff09' }], aura: [{ dmg: 5, exSelf: true }, { crit: 10, exSelf: true }] },
    royal_shadow: { cls: 'royal', n: '\u5f71\u4e4b\u541b\u4e3b', type: '\u7206\u767c\u30fb\u6df7\u5408\uff08\u501f\u9ed1\u6697\u5996\u7cbe\uff09\u2014\u2014\u81ea\u5df1\u7206\u767c\uff0c\u7d66\u968a\u4f0d\u7684\u8b8a\u5c11', st: [
      { crit: 18, selfCut: 50, t: '\u4f60\u7684\u7206\u64ca\u50b7\u5bb3 +18%\uff1b\u4ee3\u50f9\uff1a\u547c\u559a\u76df\u53cb\u8b93\u50ad\u5175\u88dc\u7684\u90a3\u4e00\u4e0b \u221250%' },
      { crit: 12, t: '\u4f60\u7684\u7206\u64ca\u50b7\u5bb3\u518d +12%\uff1b\u65bd\u653e\u52c7\u731b\u610f\u5fd7\u5f8c\u63a5\u4e0b\u4f86 3 \u6b21\u4e00\u822c\u653b\u64ca\u5fc5\u5b9a\u7206\u64ca' },
      { lowBoss: 36, t: '\u982d\u76ee HP \u4f4e\u65bc 30% \u6642\uff0c\u4f60\u7684\u7206\u64ca\u50b7\u5bb3\u518d +36%' }], aura: AURA_BURST_X },
    royal_will: { cls: 'royal', n: '\u610f\u5fd7', type: '\u6df7\u5408\u30fb\u53ea\u6709\u968a\u9577\u80fd\u7528\uff08\u6e1b\u50b7\u3001\u7206\u767c\u3001\u6cbb\u7642\u7684\u55ae\u4eba\u77ed\u6642\u9593\u578b\uff09', st: [
      { taken: 6, t: '\u53d7\u5230\u7684\u50b7\u5bb3 \u22126%\uff1b\u81ea\u8eab\u589e\u76ca\u6301\u7e8c\u6642\u9593 +24%\uff1b\u5b78\u6703\u5168\u8077\u696d\u7684\u589e\u76ca\u6280\u80fd\uff08\u542b\u5e7b\u89ba\u3001\u89ba\u9192\uff09' },
      { buffMult: 50, taken: 6, t: '\u81ea\u8eab\u589e\u76ca\u7684\u6578\u503c ×1.5\uff1b\u53d7\u5230\u7684\u50b7\u5bb3\u518d \u22126%' },
      { buffMult: 50, crit: 36, t: '\u81ea\u8eab\u589e\u76ca\u7684\u6578\u503c ×2\uff1b\u7206\u64ca\u50b7\u5bb3 +36%' }], aura: [{ dmg: 6, selfOnly: true }, { crit: 12, selfOnly: true }] },
    dark_fatal: { cls: 'dark', n: '\u81f4\u547d\u4e00\u64ca', type: '\u7206\u767c\u30fb\u672c\u8077\uff08\u7206\u64ca\u7cbe\u901a\uff09', st: [
      { crit: 15, t: '\u7206\u64ca\u50b7\u5bb3 +15%' },
      { crit: 15, t: '\u7206\u64ca\u50b7\u5bb3\u518d +15%\uff1b\u6703\u5fc3\u4e00\u64ca\u4e4b\u5f8c\u7684\u653b\u64ca\u6280\u51b7\u537b \u221230%' },
      { lowBoss: 30, t: '\u982d\u76ee HP \u4f4e\u65bc 30% \u6642\uff0c\u7206\u64ca\u50b7\u5bb3\u518d +30%' }], aura: AURA_BURST },
    knight_wall: { cls: 'knight', n: '\u4e0d\u52d5\u7684\u57ce\u58c1', type: '\u9632\u79a6\u30fb\u672c\u8077\uff08\u9632\u79a6\u7cbe\u901a\uff09', st: [
      { taken: 8, t: '\u53d7\u5230\u7684\u50b7\u5bb3 \u22128%' },
      { taken: 6, allyTaken: 6, t: '\u53d7\u5230\u7684\u50b7\u5bb3\u518d \u22126%\uff1b\u50ad\u5175\u53d7\u5230\u7684\u50b7\u5bb3 \u22126%' },
      { bossTaken: 10, t: '\u53d7\u5230\u982d\u76ee\u7684\u50b7\u5bb3\u518d \u221210%' }], aura: [{ compTaken: 10 }, { dmg: 4 }] },
    knight_holy: { cls: 'knight', n: '\u8056\u9a0e\u58eb', type: '\u968a\u4f0d\u30fb\u6df7\u5408\uff08\u501f\u738b\u65cf\u865f\u4ee4\uff09', st: [
      { team: 8, t: '\u50ad\u5175\u9020\u6210\u7684\u50b7\u5bb3 +8%' },
      { team: 8, taken: 4, t: '\u50ad\u5175\u9020\u6210\u7684\u50b7\u5bb3\u518d +8%\uff1b\u4f60\u53d7\u5230\u7684\u50b7\u5bb3 \u22124%' },
      { lowBoss: 30, t: '\u982d\u76ee HP \u4f4e\u65bc 30% \u6642\uff0c\u4f60\u7684\u7206\u64ca\u50b7\u5bb3\u518d +30%' }], aura: AURA_BURST },
    warrior_berserk: { cls: 'warrior', n: '\u72c2\u6230', type: '\u7206\u767c\u30fb\u672c\u8077\uff08\u72c2\u6012\u7cbe\u901a\uff09', st: [
      { crit: 15, t: '\u7206\u64ca\u50b7\u5bb3 +15%' },
      { crit: 15, lowSelf: 10, t: '\u7206\u64ca\u50b7\u5bb3\u518d +15%\uff1bHP \u4f4e\u65bc 50% \u6642\u9020\u6210\u7684\u50b7\u5bb3 +10%' },
      { lowBoss: 30, t: '\u982d\u76ee HP \u4f4e\u65bc 30% \u6642\uff0c\u7206\u64ca\u50b7\u5bb3\u518d +30%' }], aura: AURA_BURST },
    mage_dragon: { cls: 'mage', n: '\u9f8d\u8a9e\u8005', type: '\u7206\u767c\u30fb\u6df7\u5408\uff08\u501f\u9f8d\u9a0e\u58eb\uff09', st: [
      { mcrit: 18, t: '\u653b\u64ca\u9b54\u6cd5\u7206\u64ca\u50b7\u5bb3 +18%' },
      { mcrit: 18, t: '\u653b\u64ca\u9b54\u6cd5\u7206\u64ca\u50b7\u5bb3\u518d +18%\uff1b\u9f8d\u8a9e\uff1a\u653b\u64ca\u9b54\u6cd5 15% \u6a5f\u7387\u518d\u5531\u4e00\u6b21\uff0850% \u50b7\u5bb3\uff09' },
      { mcrit: 36, t: '\u653b\u64ca\u9b54\u6cd5\u7206\u64ca\u50b7\u5bb3\u518d +36%' }], aura: AURA_BURST_X },
    illu_blade: { cls: 'illusion', n: '\u5e7b\u5203', type: '\u7206\u767c\u30fb\u6df7\u5408\uff08\u501f\u9ed1\u6697\u5996\u7cbe\uff09', st: [
      { crit: 18, critRate: 6, t: '\u7206\u64ca\u7387 +6%\u3001\u7206\u64ca\u50b7\u5bb3 +18%' },
      { crit: 12, t: '\u7206\u64ca\u50b7\u5bb3\u518d +12%\uff1b\u65bd\u653e\u75bc\u75db\u7684\u6b61\u6109\u5f8c\u63a5\u4e0b\u4f86 3 \u6b21\u4e00\u822c\u653b\u64ca\u5fc5\u5b9a\u7206\u64ca' },
      { lowBoss: 36, t: '\u982d\u76ee HP \u4f4e\u65bc 30% \u6642\uff0c\u7206\u64ca\u50b7\u5bb3\u518d +36%' }], aura: AURA_BURST_X }
  };
  var TODO_OLD = '\u7b2c\u4e8c\u8f2a\uff1a\u53ec\u559a\u96bb\u6578 +1\u3001\u5bf5\u7269\u51fa\u6230\u4e0a\u9650 +1\u3001\u591a\u53ec\u4e00\u96bb\u7cbe\u9748\u3001\u53ec\u559a\u7269\u66ff\u4f60\u65bd\u6cd5\u3001\u5e7c\u9f8d\u3001\u5e7b\u60d1\u3001\u6230\u543c\u6490\u4f4f\u65ac\u6bba\u3001\u6703\u5fc3\u4e00\u64ca\u51b7\u537b\u3001\u9f8d\u8a9e\u3001\u52c7\u731b\u610f\u5fd7\u5f8c\u5fc5\u7206\u3001\u75bc\u75db\u7684\u6b61\u6109\u5f8c\u5fc5\u7206\u3001\u610f\u5fd7\u5b78\u6703\u5168\u8077\u696d\u589e\u76ca\u6280\u80fd\u3002\u9a0e\u58eb\u3001\u6230\u58eb\u672c\u8077\u7b49\u5176\u4ed6\u6d41\u6d3e\u4e5f\u5728\u7b2c\u4e8c\u8f2a\u3002';

  var TODO = '\u6578\u503c\u90fd\u662f\u66ab\u5b9a\uff0c\u4e4b\u5f8c\u7528\u5b58\u6a94\u5be6\u6e2c\u518d\u8abf\u3002';
  var rec = function (p) { p = p || P(); if (!p) return null; if (!p.afkEvo || typeof p.afkEvo !== 'object') p.afkEvo = { school: '', stage: 0 }; return p.afkEvo; };
  var stageOf = function (p) { var r = p && !p.classPath && p.afkEvo; return r && S[r.school] ? Math.max(0, Math.min(3, r.stage | 0)) : 0; };
  var schoolOf = function (p) { var r = p && !p.classPath && p.afkEvo; return r && S[r.school] ? S[r.school] : null; };
  var sum = function (p, key) { var sc = schoolOf(p), n = stageOf(p), v = 0; if (!sc) return 0; for (var i = 0; i < n; i++) v += Number(sc.st[i][key]) || 0; return v; };
  var compBonus = function (p, kind) { var sc = schoolOf(p), n = stageOf(p), hp = 0, dmg = 0; if (!sc) return { hp: 0, dmg: 0 }; for (var i = 0; i < n; i++) (sc.st[i].comp || []).forEach(function (c) { if (c.k.indexOf(kind) >= 0) { hp += c.hp || 0; dmg += c.dmg || 0; } }); return { hp: hp, dmg: dmg }; };
  var auraOf = function (p) { var sc = schoolOf(p), n = stageOf(p), a = []; if (!sc || !sc.aura) return a; if (n >= 2) a.push(sc.aura[0]); if (n >= 3) a.push(sc.aura[1]); return a; };
  var classic = function (p) { return !!(p && p.classicMode); };
  var leader = function () { var p = P(); return p && !classic(p) ? p : null; };

  
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = leader(); if (p && p.d && stageOf(p)) {
          var c = sum(p, 'crit'), mc = sum(p, 'mcrit'), cr = sum(p, 'critRate');
          auraOf(p).forEach(function (a) { if (a.crit && !a.exSelf) c += a.crit; });
          if (c) { p.d.meleeCritDmg = (p.d.meleeCritDmg || 0) + c; p.d.rangedCritDmg = (p.d.rangedCritDmg || 0) + c; p.d.magicCritDmg = (p.d.magicCritDmg || 0) + c; }
          if (mc) p.d.magicCritDmg = (p.d.magicCritDmg || 0) + mc;
          if (cr) { p.d.meleeCrit = (p.d.meleeCrit || 0) + cr; p.d.rangedCrit = (p.d.rangedCrit || 0) + cr; p.d.magicCrit = (p.d.magicCrit || 0) + cr; }
          scaleBuffs(p);
        }
      } catch (e) { console.warn('[AFK-evolve] stats', e); }
      return r;
    };
  }
  
  var BUFF_KEYS = ['meleeDmg', 'meleeHit', 'rangedDmg', 'rangedHit', 'extraDmg', 'extraHit', 'magicDmg', 'er', 'mpR', 'dr'];
  function scaleBuffs(p) {
    var m = sum(p, 'buffMult') / 100; if (!m) return;
    var d = p.d, b = p.buffs || {};
    Object.keys(b).forEach(function (sid) {
      if (!(b[sid] > 0)) return; var sk = DB.skills[sid]; if (!sk || !sk.d || sk.type === 'atk') return;
      BUFF_KEYS.forEach(function (key) { var v = Number(sk.d[key]) || 0; if (v) d[key] = (Number(d[key]) || 0) + Math.round(v * m); });
      if (sk.d.ac) d.ac = (Number(d.ac) || 0) - Math.round(sk.d.ac * m);
    });
  }

  
  var R = W.AFK_RELIC_RUNTIME;
  if (R && typeof R.dispatch === 'function') {
    var oDis = R.dispatch;
    R.dispatch = function (event, c) {
      var r = oDis.apply(this, arguments);
      try {
        if (event === 'onCompanionStats' && c) {
          var p = leader(); if (p && stageOf(p)) {
            var kind = c.companionKind || 'summon';
            if (c.owner === p) { var b = compBonus(p, kind); if (b.hp) c.maxHpMult = (c.maxHpMult || 1) * (1 + b.hp / 100); if (b.dmg) c.directDamageMult = (c.directDamageMult || 1) * (1 + b.dmg / 100); }
            auraOf(p).forEach(function (a) { if (a.comp && !a.selfOnly) c.directDamageMult = (c.directDamageMult || 1) * (1 + a.comp / 100); });
          }
        }
      } catch (e) {}
      return r;
    };
  }

  
  var isAlly = function (p, a) { return !!(p && a && a !== p && (p.allies || []).indexOf(a) >= 0); };
  var lowBoss = function (t) { return !!(t && t.boss && (t.curHp || 0) < (t.hp || t.mhp || 1) * 0.3); };
  var critRatio = function (a, kind, add) { var d = (a && a.d) || {}, cd = Number(kind === 'magic' ? d.magicCritDmg : kind === 'ranged' ? d.rangedCritDmg : d.meleeCritDmg) || 50; return (1 + (cd + add) / 100) / (1 + cd / 100); };
  function outgoing(actor, target, amount, opt) {
    var p = leader(); if (!p || !stageOf(p) || !(amount > 0)) return amount;
    var mine = actor === p, ally = isAlly(p, actor), pk = opt && opt.packet, crit = !!(pk && pk.crit), kind = opt && opt.kind;
    if (mine) {
      var lb = sum(p, 'lowBoss'); if (lb && crit && lowBoss(target)) amount *= critRatio(p, kind, lb);
      var ls = sum(p, 'lowSelf'); if (ls && p.hp < p.mhp * 0.5) amount *= 1 + ls / 100;
      if (pk && !crit && (p._evoForceCrit || 0) > 0) { p._evoForceCrit--; amount *= 1 + (Number((p.d || {})[kind === 'ranged' ? 'rangedCritDmg' : 'meleeCritDmg']) || 50) / 100; }
      EV.last = amount; EV.lastT = target;
    }
    if (ally) {
      var tm = sum(p, 'team'); if (tm) amount *= 1 + tm / 100;
      var tl = sum(p, 'teamLow'); if (tl && lowBoss(target)) amount *= 1 + tl / 100;
    }
    auraOf(p).forEach(function (a) {
      if (!a.dmg) return;
      if (a.selfOnly && !mine) return;
      if (a.exSelf && mine) return;
      if (mine || ally) amount *= 1 + a.dmg / 100;
    });
    return amount;
  }
  var hooked = false;
  var hookDamage = function () {
    var C = W.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function') return hooked;
    var o = C.damage; hooked = true;
    C.damage = function (actor, target, amount, opt) { try { amount = Math.max(1, Math.floor(outgoing(actor, target, amount, opt || {}))); } catch (e) {} return o.call(this, actor, target, amount, opt); };
    return true;
  };
  if (!hookDamage()) { try { document.addEventListener('DOMContentLoaded', hookDamage); } catch (e) {} }
  
  var inCall = false;
  if (typeof W.castSkill === 'function') {
    var oCast = W.castSkill;
    W.castSkill = function (skId) { var sk = DB.skills[skId]; if (!sk || !sk.callAllies) return oCast.apply(this, arguments); inCall = true; try { return oCast.apply(this, arguments); } finally { inCall = false; } };
  }
  if (typeof W.allyAttackOnce === 'function') {
    var oAo = W.allyAttackOnce;
    W.allyAttackOnce = function () {
      var p = leader(), cut = p ? sum(p, 'selfCut') : 0, C = W.AFK_CARD_COMBAT, o = C && C.damage;
      if (!cut || !inCall || !o) return oAo.apply(this, arguments);
      C.damage = function (a, t, n, opt) { return o.call(this, a, t, Math.max(1, Math.floor(n * (1 - cut / 100))), opt); };
      try { return oAo.apply(this, arguments); } finally { C.damage = o; }
    };
  }
  
  var RI = R && R.incoming;
  if (R && typeof RI === 'function') {
    R.incoming = function (target, damage, attacker, opts) {
      var out = RI.apply(this, arguments);
      try {
        var p = leader(); if (p && stageOf(p) && typeof out === 'number') {
          if (target === p) { var tk = sum(p, 'taken'); if (tk) out = out * (1 - tk / 100); var bt = sum(p, 'bossTaken'); if (bt && attacker && attacker.boss) out = out * (1 - bt / 100); }
          else if (isAlly(p, target)) { var at = sum(p, 'allyTaken'); if (at) out = out * (1 - at / 100); if (has(p, 'warrior_cry', 3) && out >= (target.curHp || 0) && tkNow() >= (target._evoHold || 0)) { target._evoHold = tkNow() + 600; out = Math.max(0, (target.curHp || 1) - 1); } }
          else if (target && !isAlly(p, target) && target !== p) { auraOf(p).forEach(function (a) { if (a.compTaken) out = out * (1 - a.compTaken / 100); }); }
        }
      } catch (e) {}
      return out;
    };
  }

  
  var EV = { last: 0 };
  var tkNow = function () { return (typeof state !== 'undefined' && state && state.ticks) || 0; };
  var has = function (p, school, st) { return !!(p && p.afkEvo && p.afkEvo.school === school && stageOf(p) >= st); };
  if (typeof W._sumCountFor === 'function') {
    var oCnt = W._sumCountFor;
    W._sumCountFor = function (name, owner) { var n = oCnt.apply(this, arguments); try { var p = leader(), o = owner || P(); if (n > 0 && o === p && (has(p, 'mage_minion', 2) || has(p, 'illu_legion', 2))) n += 1; } catch (e) {} return n; };
    try { (0, eval)('_sumCountFor = window._sumCountFor'); } catch (e) {}
  }
  if (typeof W.summonV2CastFor === 'function') {
    var oSum = W.summonV2CastFor;
    W.summonV2CastFor = function (skId) {
      var r = oSum.apply(this, arguments);
      try { var p = leader(); if (r && p && /^sk_elf_summon/.test(skId) && has(p, 'elf_king', 2) && p.summonsV2 && p.summonsV2.length === 1) { var c = JSON.parse(JSON.stringify(p.summonsV2[0])); c.uid = (typeof uid === 'function' ? uid() : 'evo' + Date.now()); c._atkCd = 8; p.summonsV2.push(c); } } catch (e) {}
      return r;
    };
    try { (0, eval)('summonV2CastFor = window.summonV2CastFor'); } catch (e) {}
  }
  var RCo = W.AFK_RELIC_COMPANIONS;
  if (RCo && typeof RCo.petSlots === 'function') { var oSlots = RCo.petSlots; RCo.petSlots = function (base) { var v = oSlots.apply(this, arguments); try { if (has(leader(), 'royal_pet', 2)) v += 1; } catch (e) {} return v; }; }
  var liveMobs = function () { return ((typeof mapState !== 'undefined' && mapState.mobs) || []).filter(function (m) { return m && !m._dead && m.curHp > 0; }); };
  var hurtMob = function (m, v) { if (!m || m._dead || !(v > 0)) return; m.curHp -= Math.floor(v); if (m.curHp <= 0) { var i = mapState.mobs.indexOf(m); if (i >= 0) { m.curHp = 0; try { killMob(i); } catch (e) {} } } };
  var isSummon = function (p, a) { return !!(p && a && (p.summonsV2 || []).indexOf(a) >= 0); };
  var isPet = function (p, a) { try { return !!(p && a && typeof petsOutList === 'function' && petsOutList().indexOf(a) >= 0); } catch (e) { return false; } };
  var hook2 = false;
  var hookDamage2 = function () {
    var C = W.AFK_CARD_COMBAT; if (hook2 || !C || typeof C.damage !== 'function') return hook2;
    var o = C.damage; hook2 = true;
    C.damage = function (actor, target, amount, opt) {
      var v = o.apply(this, arguments);
      try {
        var p = leader(); if (p && target && v > 0 && !(opt && opt._evoNested)) {
          var summ = isSummon(p, actor), pet = !summ && isPet(p, actor), mine = actor === p;
          if (summ && has(p, 'mage_minion', 3) && Math.random() < 0.2) setTimeout(function () { hurtMob(target, v); }, 0);
          if (summ && has(p, 'mage_spirit', 2) && Math.random() < 0.15) setTimeout(function () { liveMobs().filter(function (m) { return m !== target; }).forEach(function (m) { hurtMob(m, v * 0.5); }); }, 0);
          if (pet && has(p, 'illu_beast', 2) && !target.boss && Math.random() < 0.1) { var st = target.st || (target.st = {}); st.confuse = Math.max(st.confuse || 0, 30); }
          if (mine && opt && opt.kind === 'magic' && !opt.packet && has(p, 'mage_dragon', 2) && Math.random() < 0.15) setTimeout(function () { hurtMob(target, v * 0.5); }, 0);
        }
      } catch (e) {}
      return v;
    };
    return true;
  };
  if (!hookDamage2()) { try { document.addEventListener('DOMContentLoaded', hookDamage2); } catch (e) {} }
  
  if (typeof W.castSkill === 'function') {
    var oCast2 = W.castSkill;
    W.castSkill = function (skId) {
      var p = leader(), sk = DB.skills[skId], before = p && p.buffs ? (p.buffs[skId] || 0) : 0;
      var r = oCast2.apply(this, arguments);
      try {
        if (p && sk) {
          if (skId === 'sk_royal_bravewill' && has(p, 'royal_shadow', 2) && (p.buffs[skId] || 0) > before) p._evoForceCrit = 3;
          if (skId === 'sk_illu_pain' && has(p, 'illu_blade', 2) && (p.buffs[skId] || 0) > before) p._evoForceCrit = 3;
          if (skId === 'sk_dark_crit' && has(p, 'dark_fatal', 2) && p.cds && p.cds.atkSk > 0) p.cds.atkSk = Math.floor(p.cds.atkSk * 0.7);
          if (sk.type === 'buff' && !sk.summon && has(p, 'royal_will', 1)) { var now = p.buffs[skId] || 0; if (now > before) p.buffs[skId] = before + Math.round((now - before) * 1.24); }
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('castSkill = window.castSkill'); } catch (e) {}
  }
  
  var WILL_SKIP = /^sk_helm_/;
  var willSkills = null;
  var willList = function () { if (willSkills) return willSkills; willSkills = Object.keys(DB.skills).filter(function (k) { var s = DB.skills[k]; return s && s.type === 'buff' && !s.summon && !s.awCls && !WILL_SKIP.test(k); }); return willSkills; };   
  if (typeof W.recomputeStats === 'function') {
    var oRe2 = W.recomputeStats;
    W.recomputeStats = function () {
      var p0 = P(), isLeader = p0 && !p0._allyName && !(typeof _recomputingAlly !== 'undefined' && _recomputingAlly);
      if (isLeader && has(p0, 'royal_will', 1)) { p0.grantedSkills = p0.grantedSkills || []; }
      var r = oRe2.apply(this, arguments);
      try {
        var p = P(); if (p && isLeader && has(p, 'royal_will', 1)) { p.grantedSkills = p.grantedSkills || []; willList().forEach(function (k) { if ((p.skills || []).indexOf(k) < 0) { p.grantedSkills.push(k); p.skills.push(k); } });
          
          var awDrop = p.grantedSkills.filter(function (k) { var x = DB.skills[k]; return x && x.awCls && x.awCls !== p.cls; });
          if (awDrop.length) { p.grantedSkills = p.grantedSkills.filter(function (k) { return awDrop.indexOf(k) < 0; }); p.skills = p.skills.filter(function (k) { return awDrop.indexOf(k) < 0; }); }
        }
        
        else if (p && isLeader && Array.isArray(p.skills)) {
          var gmOn = !(p.classPath && p.classPath.route) || !!(p.eq && p.eq.wpn && String(p.eq.wpn.id) === '99999'),   g = p.grantedSkills || [], gmSum = gmOn ? [] : (p._afkGmLearned || []).filter(function (k) { var x = DB.skills[k]; return x && x.type === 'buff' && x.summon && !WILL_SKIP.test(k); }), drop = willList().concat(gmSum).filter(function (k) { var sk = DB.skills[k]; if (p.skills.indexOf(k) < 0 || g.indexOf(k) >= 0) return false; if ((gmOn && (p._afkGmLearned || []).indexOf(k) >= 0) || (p._afkRulerLearned || []).indexOf(k) >= 0) return false;   var lv; try { lv = typeof skillReqLv === 'function' ? skillReqLv(sk, k) : 0; } catch (e) { lv = 0; } return lv === undefined; });
          if (drop.length) { p.skills = p.skills.filter(function (k) { return drop.indexOf(k) < 0; }); if (Array.isArray(p._afkGmLearned)) p._afkGmLearned = p._afkGmLearned.filter(function (k) { return drop.indexOf(k) < 0; });   if (p.buffs) drop.forEach(function (k) { delete p.buffs[k]; }); try { drop.forEach(function (k) { var el = document.getElementById('auto-sk-' + k); if (el) el.checked = false; }); } catch (e) {} }
        }
      } catch (e) {}
      return r;
    };
  }
  
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var t0 = tkNow(), r = oTick.apply(this, arguments);
      try { var p = leader(), t = tkNow(); if (p && t !== t0 && t % 150 === 0 && has(p, 'dragon_brood', 1) && !p.dead && EV.last > 0) { var ms = liveMobs().filter(function (m) { return !m.isAlly; }); if (ms.length) { ms.forEach(function (m) { hurtMob(m, EV.last); }); try { logCombat('<span class="text-orange-300">\u3010\u5e7c\u9f8d\u7684\u5410\u606f\u3011</span>\u706b\u7130\u6383\u904e\u4e86\u5168\u5834\u3002', 'magic', 'summon'); } catch (e) {} } } } catch (e) {}
      return r;
    };
  }
  W.__afkExecImmune = function (x) { var p = leader(); return !!(p && x && x !== p && has(p, 'warrior_cry', 3) && isAlly(p, x)); };

  
  var usedList = function () { try { return JSON.parse(localStorage.getItem(USED_KEY) || '[]') || []; } catch (e) { return []; } };
  var markUsed = function (seed) { var a = usedList(); if (seed && a.indexOf(seed) < 0) a.push(seed); try { localStorage.setItem(USED_KEY, JSON.stringify(a)); } catch (e) {} };
  var slotMax = function () { return typeof SAVE_SLOT_MAX !== 'undefined' ? SAVE_SLOT_MAX : 16; };
  var readSlot = function (n) { try { return typeof _roleReadSavePlayer === 'function' ? _roleReadSavePlayer(n) : null; } catch (e) { return null; } };
  var needRebirth = function (stage) { return stage - 1; };   
  var candidates = function (p, stage) {
    var out = [], used = usedList();
    for (var n = 1; n <= slotMax(); n++) {
      if (n === currentSlot) continue;
      var q = readSlot(n); if (!q || q.cls !== p.cls) continue;
      var why = '';
      if (!Number.isInteger(q.lv) || q.lv < 100) why = '\u8981 Lv100 \u4ee5\u4e0a';
      else if (!Number.isInteger(q.rebirth == null ? 0 : q.rebirth) || (q.rebirth == null ? 0 : q.rebirth) !== needRebirth(stage)) why = '\u8981 ' + needRebirth(stage) + ' \u8f49';
      else if (!!q.classicMode !== !!p.classicMode) why = '\u6a21\u5f0f\u4e0d\u540c';
      else if ((q.enSeed && used.indexOf(q.enSeed) >= 0) || (q.seedOrigin && used.indexOf(q.seedOrigin) >= 0) || (Array.isArray(q.seedHist) && q.seedHist.some(function (x) { return used.indexOf(x) >= 0; }))) why = '\u5df2\u7d93\u4ea4\u904e';
      out.push({ slot: n, q: q, why: why });
    }
    return out;
  };
  var gate = function (p, stage) {
    if (classic(p)) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u8077\u696d\u9032\u5316\u3002';
    var rb = Math.floor(p.rebirth || 0);
    if (stage === 1 && rb < 1) return '\u8981\u5148\u8f49\u751f\u4e00\u6b21\u3002';
    if (stage === 2 && rb < 2) return '\u7b2c\u4e8c\u6bb5\u8981\u4e8c\u8f49\u3002';
    if (stage === 3 && (rb < 2 || !(p.afkFinalTier && p.afkFinalTier.t3 === 'win'))) return '\u7b2c\u4e09\u6bb5\u8981\u4e8c\u8f49\uff0c\u800c\u4e14\u672c\u4eba\u6253\u8d0f\u7d42\u7109\u7b2c\u4e09\u968e\u5c64\uff08\u6b21\u5143\u88c2\u7e2b\u8cc7\u683c\uff09\u3002';
    return '';
  };
  function deleteSlot(n) {
    var old = readSlot(n), fp = (typeof _roleFingerprint === 'function') ? _roleFingerprint(old) : '';
    if (fp && typeof _roleMarkDeleted === 'function' && !_roleMarkDeleted(fp)) return false;
    try { if (typeof petReleaseSlotAssignments === 'function') petReleaseSlotAssignments(n); } catch (e) {}
    try { if (typeof mercLedgerPurgeSlot === 'function') mercLedgerPurgeSlot(n); } catch (e) {}
    try { if (typeof antharasForgetRoleClear === 'function') antharasForgetRoleClear(old, n); } catch (e) {}
    _lsRemove('lineage_idle_save_' + n); _lsRemove('lineage_idle_save_' + n + '_bak');
    try { if (typeof clanOnRoleDeleted === 'function') clanOnRoleDeleted(old); } catch (e) {}
    return !_lsGet('lineage_idle_save_' + n);
  }
  function evolve(slot, schoolId) {
    if (W.LineageClassUI) { W.LineageClassUI.open('route'); return; }
    var p = P(), r = rec(p); if (!p) return;
    var stage = stageOf(p) + 1; if (stage > 3) return;
    var why = gate(p, stage); if (why) { sys('<span class="text-amber-300">' + esc(why) + '</span>'); return; }
    if (stage === 1) { if (!S[schoolId] || S[schoolId].cls !== p.cls) { sys('<span class="text-amber-300">\u8acb\u5148\u9078\u4e00\u500b\u6d41\u6d3e\u3002</span>'); return; } }
    var c = candidates(p, stage).filter(function (x) { return x.slot === slot && !x.why; })[0];
    if (!c) { sys('<span class="text-amber-300">\u9019\u500b\u5b58\u6a94\u4e0d\u80fd\u4ea4\u51fa\u3002</span>'); return; }
    var q = c.q, nm = q.name || '\u672a\u547d\u540d', sc = stage === 1 ? S[schoolId] : schoolOf(p);
    if (!confirm('\u8077\u696d\u9032\u5316\u7b2c ' + stage + ' \u6bb5\uff1a' + sc.n + '\n\n\u8981\u4ea4\u51fa\u5b58\u6a94 ' + slot + '\uff1a' + CLS_N[q.cls] + ' Lv' + q.lv + '\uff08' + Math.floor(q.rebirth || 0) + ' \u8f49\uff09\u300c' + nm + '\u300d\u3002\n\u9019\u500b\u89d2\u8272\u6703\u88ab\u6c38\u4e45\u522a\u9664\u3002' + (stage === 1 ? '\n\u6d41\u6d3e\u9078\u4e86\u4ee5\u5f8c\u4e0d\u80fd\u63db\u3002' : '') + '\n\n\u78ba\u5b9a\u55ce\uff1f')) return;
    var typed = prompt('\u8acb\u8f38\u5165\u8981\u4ea4\u51fa\u7684\u89d2\u8272\u540d\u7a31\u300c' + nm + '\u300d\u78ba\u8a8d\uff1a', '');
    if (typed === null) return;
    if (typed.trim() !== nm) { alert('\u89d2\u8272\u540d\u7a31\u4e0d\u6b63\u78ba\uff0c\u5df2\u53d6\u6d88\u3002'); return; }
    if (typeof _roleOtherActiveSessions === 'function' && _roleOtherActiveSessions().length) { alert('\u5075\u6e2c\u5230\u5176\u4ed6\u904a\u6232\u5206\u9801\uff0c\u5df2\u53d6\u6d88\u3002\u8acb\u5148\u95dc\u9589\u5176\u4ed6\u89d2\u8272\u3002'); return; }
    if (!deleteSlot(slot)) { alert('\u522a\u9664\u5b58\u6a94\u5931\u6557\uff0c\u5df2\u53d6\u6d88\u3002'); return; }
    markUsed(q.enSeed); if (q.seedOrigin) markUsed(q.seedOrigin);   
    if (stage === 1) r.school = schoolId;
    r.stage = stage; r.at = Date.now();
    try { if (typeof calcStats === 'function') calcStats(); } catch (e) {}
    try { saveGame(); } catch (e) {}
    sys('<span class="text-fuchsia-300 font-bold">\u2726 \u8077\u696d\u9032\u5316\u7b2c ' + stage + ' \u6bb5\uff1a' + esc(sc.n) + '\u3002</span><span class="text-slate-300">' + esc(sc.st[stage - 1].t) + '</span>');
  }

  
  var CSS = '.aev{margin-top:12px;padding:10px;border:1px solid #6b3f6e;border-radius:6px;background:rgba(60,24,64,.22)}.aev h4{font-size:15px;font-weight:bold;color:#f0c4f5;margin-bottom:6px}.aev .row{font-size:13px;line-height:1.6;color:#ddd3c3}.aev .sc{display:block;margin:6px 0;padding:6px 8px;border:1px solid #514138;border-radius:4px;background:#24222a;cursor:pointer}.aev .sc.on{border-color:#e879f9}.aev .sl{display:flex;gap:8px;align-items:center;margin:4px 0}.aev .muted{color:#8f877d}';
  var pick = '';
  function render(div) {
    var p = P(); if (!p || !div) return;
    if (!document.getElementById('aev-css')) { var st = document.createElement('style'); st.id = 'aev-css'; st.textContent = CSS; document.head.appendChild(st); }
    var box = div.querySelector('#aev') || document.createElement('div'); box.id = 'aev'; box.className = 'aev';
    var n = stageOf(p), sc = schoolOf(p), h = '<h4>\u2726 \u8077\u696d\u9032\u5316' + (sc ? '\uff1a' + esc(sc.n) + '\uff08\u7b2c ' + n + '\uff0f3 \u6bb5\uff09' : '') + '</h4>';
    if (classic(p)) { box.innerHTML = h + '<div class="row muted">\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u8077\u696d\u9032\u5316\u3002</div>'; if (!box.parentNode) div.appendChild(box); return; }
    h += '<div class="row muted">\u4ea4\u51fa\u540c\u8077\u696d Lv100 \u7684\u5b58\u6a94\uff08\u7b2c\u4e00\u6bb5 0 \u8f49\u3001\u7b2c\u4e8c\u6bb5 1 \u8f49\u3001\u7b2c\u4e09\u6bb5 2 \u8f49\uff09\uff0c\u8b93\u9019\u500b\u89d2\u8272\u8d70\u4e0a\u4e00\u689d\u6d41\u6d3e\u3002\u4ea4\u51fa\u7684\u5b58\u6a94\u6703\u88ab\u522a\u9664\uff1b\u6d41\u6d3e\u9078\u4e86\u4ee5\u5f8c\u4e0d\u80fd\u63db\u3002\u50ad\u5175\u4e0d\u80fd\u9032\u5316\uff0c\u4f46\u5403\u5f97\u5230\u4f60\u7684\u5149\u74b0\u3002</div>';
    if (sc) {
      h += '<div class="row">' + sc.st.map(function (s, i) { return (i < n ? '\u2705' : '\u25ab\ufe0f') + ' \u7b2c ' + (i + 1) + ' \u6bb5\uff1a' + esc(s.t); }).join('<br>') + '</div>';
      var au = sc.aura || []; if (au.length) h += '<div class="row muted">\u5149\u74b0\uff1a\u7b2c\u4e8c\u6bb5 ' + esc(auraTxt(au[0])) + '\uff1b\u7b2c\u4e09\u6bb5 ' + esc(auraTxt(au[1])) + '</div>';
    } else {
      var mine = Object.keys(S).filter(function (k) { return S[k].cls === p.cls; });
      if (!mine.length) h += '<div class="row muted">' + CLS_N[p.cls] + '\u7684\u6d41\u6d3e\u5728\u7b2c\u4e8c\u8f2a\u958b\u653e\u3002</div>';
      mine.forEach(function (k) { var x = S[k]; h += '<label class="sc' + (pick === k ? ' on' : '') + '" data-aev-pick="' + k + '"><img src="assets/evolve/evo_' + k + '.webp" alt="" onerror="this.remove()" style="width:36px;height:36px;vertical-align:middle;margin-right:8px;border-radius:5px"><b style="color:#f1d9a6">' + esc(x.n) + '</b>\u3000<span class="muted">' + esc(x.type) + '</span><br>' + x.st.map(function (s, i) { return '\u7b2c ' + (i + 1) + ' \u6bb5\uff1a' + esc(s.t); }).join('<br>') + '</label>'; });
    }
    if (n < 3 && (sc || Object.keys(S).some(function (k) { return S[k].cls === p.cls; }))) {
      var stage = n + 1, why = gate(p, stage);
      h += '<div class="row" style="margin-top:6px"><b>\u7b2c ' + stage + ' \u6bb5\uff1a</b>\u4ea4\u51fa\u540c\u8077\u696d ' + needRebirth(stage) + ' \u8f49 Lv100 \u7684\u5b58\u6a94</div>';
      if (why) h += '<div class="row" style="color:#f87171">' + esc(why) + '</div>';
      else {
        var cs = candidates(p, stage);
        if (!cs.length) h += '<div class="row muted">\u6c92\u6709\u53ef\u4ee5\u4ea4\u51fa\u7684\u540c\u8077\u696d\u5b58\u6a94\u3002</div>';
        cs.forEach(function (c) { h += '<div class="sl"><span>\u5b58\u6a94 ' + c.slot + '\uff1a' + esc(c.q.name || '\u672a\u547d\u540d') + ' Lv' + c.q.lv + '\uff08' + Math.floor(c.q.rebirth || 0) + ' \u8f49\uff09</span>' + (c.why ? '<span class="muted">' + esc(c.why) + '</span>' : '<button class="btn py-1 px-3 font-bold" data-aev-slot="' + c.slot + '">\u4ea4\u51fa\u4e26\u9032\u5316</button>') + '</div>'; });
      }
    }
    box.innerHTML = h;
    if (!box.parentNode) div.appendChild(box);
    box.onclick = function (e) {
      var a = e.target.closest('[data-aev-pick]'); if (a) { pick = a.getAttribute('data-aev-pick'); render(div); return; }
      var b = e.target.closest('[data-aev-slot]'); if (b) { evolve(Number(b.getAttribute('data-aev-slot')), pick); render(div); }
    };
  }
  function auraTxt(a) { if (!a) return ''; var t = []; if (a.dmg) t.push('\u9020\u6210\u7684\u50b7\u5bb3 +' + a.dmg + '%'); if (a.crit) t.push('\u7206\u64ca\u50b7\u5bb3 +' + a.crit + '%'); if (a.comp) t.push('\u53ec\u559a\u7269\u3001\u5bf5\u7269\u50b7\u5bb3 +' + a.comp + '%'); if (a.compTaken) t.push('\u53ec\u559a\u7269\u3001\u5bf5\u7269\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + a.compTaken + '%'); return (a.selfOnly ? '\u4f60\u81ea\u5df1' : a.exSelf ? '\u5168\u968a\uff08\u4e0d\u542b\u4f60\uff09' : '\u5168\u968a') + t.join('\u3001'); }
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) { var r = oNpc.apply(this, arguments); if (npcId === NPC_ID) { try { render(document.getElementById('interaction-content')); } catch (e) { console.warn('[AFK-evolve] ui', e); } } return r; };
  }

  W.__afkEvolve = { S: S, TODO: TODO, stageOf: stageOf, schoolOf: schoolOf, sum: sum, compBonus: compBonus, auraOf: auraOf, candidates: candidates, gate: gate, evolve: evolve, render: render, outgoing: outgoing };
  console.log('[AFK-evolve] \u5df2\u555f\u7528\uff1a\u8077\u696d\u9032\u5316\uff08\u7b2c\u4e00\u6279 14 \u6d41\u6d3e\uff09');
})();

}catch(e){try{console.error("[pack] afk-evolve.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore;
  if (T && T.register) T.register({ id: 'mapboss', name: '\u5730\u5716\u738b\u3001\u526f\u672c\u738b', group: '\u904a\u6232\u5167\u5bb9', desc: '\u5728\u7260\u7684\u5730\u5716\u6253\u5012\u4e00\u822c\u602a\u6703\u9047\u5230\u5730\u5716\u738b\u3001\u526f\u672c\u738b\uff1b\u6389\u738b\u4e4b\u5fbd\u7ae0' });
  if (T && !T.enabled('mapboss')) return;
  if (!L || typeof DB === 'undefined' || !DB.mobs || !DB.maps) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var esc = L.esc, sys = L.sys, clog = L.clog;
  var REF = 65, KILLS = 300, DUR_MAX = 18000;
  var LATE_KILLS = 3000, ROLL_EVERY = 100, ROLL_RATE = { field: 0.01, dungeon: 0.005 };

  
  var K = [
    { id: 'gorun', type: 'field', maps: ['talking_island'], n: '\u5cf6\u5dbc\u7684\u8001\u6a39\u7cbe \u54e5\u502b', proto: '\u77f3\u982d\u9ad8\u5d19', minion: '\u5730\u9748', race: '\u690d\u7269', e: 'earth', mech: ['summon', 'regen'], lore: '\u8aaa\u8a71\u4e4b\u5cf6\u6700\u8001\u7684\u4e00\u68f5\u6a39\u3002\u7260\u5148\u8b93\u5c0f\u6a39\u7cbe\u51fa\u4f86\u64cb\u8def\uff0c\u6559\u5192\u96aa\u8005\u8981\u5148\u6e05\u6389\u5c0f\u602a\u3002' },
    { id: 'dela', type: 'field', maps: ['zone_01'], n: '\u58ae\u843d\u7684\u6a39\u5996 \u9edb\u83c8', proto: '\u5361\u53f8\u7279\u738b', minion: '\u90a3\u9b6f\u52a0\u5996\u9b54', race: '\u690d\u7269', e: 'earth', mech: ['root', 'summon'], lore: '\u88ab\u5996\u9b54\u68ee\u6797\u7684\u6c59\u6ce5\u67d3\u9ed1\u7684\u6a39\u5996\uff0c\u85e4\u8513\u6703\u628a\u4eba\u7e8f\u5728\u539f\u5730\u3002' },
    { id: 'sarna', type: 'field', maps: ['elf_forest'], n: '\u53e2\u6797\u7684\u5de8\u87d2 \u85a9\u723e\u7d0d', proto: '\u86c7\u5973', minion: '\u840a\u80af', race: '\u52d5\u7269', e: 'earth', mech: ['root', 'poison'], lore: '\u5f9e\u5947\u5ca9\u53e2\u6797\u6e38\u9032\u5996\u9b54\u68ee\u6797\u7684\u5de8\u87d2\uff0c\u7e8f\u4f4f\u7375\u7269\u4e4b\u5f8c\u6162\u6162\u6ce8\u6bd2\u3002' },
    { id: 'odi', type: 'field', maps: ['gludio'], n: '\u53db\u9003\u7684\u9a0e\u58eb \u6b50\u8fea', proto: '\u9ed1\u9a0e\u58eb\u641c\u7d22\u968a', minion: '\u9ab7\u9acf', race: '\u4eba\u985e', e: 'none', mech: ['block', 'enrage'], lore: '\u5f9e\u53e4\u9b6f\u4e01\u5b88\u5099\u968a\u53db\u9003\u7684\u9a0e\u58eb\uff0c\u76fe\u724c\u64cb\u4e0b\u4e00\u534a\u7684\u5200\u528d\u3002' },
    { id: 'kajie', type: 'field', maps: ['windwood'], n: '\u6c99\u5875\u7684\u76dc\u8cca\u738b \u5361\u5091', proto: '\u54c8\u7dad', minion: '\u8725\u8734\u4eba', race: '\u4eba\u985e', e: 'wind', mech: ['ambush', 'steal'], lore: '\u98a8\u6728\u4e00\u5e36\u7684\u76dc\u8cca\u738b\u3002\u6d88\u5931\u5728\u6c99\u5875\u88e1\uff0c\u518d\u5f9e\u80cc\u5f8c\u51fa\u624b\u3002' },
    { id: 'kentgen', type: 'field', maps: ['kent'], n: '\u80af\u7279\u7684\u65b7\u528d\u5c07\u8ecd', proto: '\u9577\u8001', minion: '\u4f8f\u5112\u6230\u58eb', race: '\u4eba\u985e', e: 'none', mech: ['summon', 'adds'], lore: '\u80af\u7279\u57ce\u7834\u6642\u6c92\u6709\u64a4\u9000\u7684\u5c07\u8ecd\u3002\u885b\u5175\u9084\u7ad9\u8457\uff0c\u4ed6\u5c31\u4e0d\u6703\u5012\u3002' },
    { id: 'scar', type: 'field', maps: ['giran'], n: '\u76dc\u8cca\u5718\u9577 \u5200\u75a4', proto: '\u5f37\u76dc\u982d\u76ee', minion: '\u5f37\u76dc', race: '\u4eba\u985e', e: 'none', mech: ['steal', 'summon'], lore: '\u5947\u5ca9\u5916\u570d\u7684\u76dc\u8cca\u5718\u9577\u3002\u6703\u9806\u624b\u6478\u8d70\u4e00\u540d\u968a\u54e1\u7684\u91d1\u5e63\uff0c\u6253\u5012\u4ed6\u624d\u62ff\u5f97\u56de\u4f86\u3002' },
    { id: 'melo', type: 'field', maps: ['heine'], n: '\u6f6e\u6c50\u7684\u5973\u5deb \u6885\u6d1b', proto: '\u86c7\u5973', minion: '\u9c77\u9b5a', race: '\u4e9e\u4eba', e: 'water', mech: ['quake', 'shieldM'], lore: '\u6d77\u97f3\u6cbc\u6fa4\u7684\u5973\u5deb\uff0c\u6bcf\u9694\u4e00\u9663\u5b50\u5c31\u6380\u8d77\u6c34\u67f1\u3002' },
    { id: 'polly', type: 'field', maps: ['zone_02'], n: '\u7368\u773c\u5de8\u4eba\u4e4b\u738b \u6ce2\u5229', proto: '\u7368\u773c\u5de8\u4eba', minion: '\u51b0\u539f\u72fc\u4eba', race: '\u5de8\u4eba', e: 'earth', mech: ['ambush', 'enrage'], lore: '\u5f9e\u5947\u5ca9\u6df1\u5c71\u8d70\u5230\u6b50\u745e\u7684\u7368\u773c\u5de8\u4eba\u4e4b\u738b\uff0c\u6295\u51fa\u7684\u5de8\u77f3\u80fd\u7838\u5012\u4e00\u540d\u6230\u58eb\u3002' },
    { id: 'fenris', type: 'field', maps: ['zone_03'], n: '\u96ea\u539f\u7684\u51b0\u72fc\u738b \u82ac\u91cc\u65af', proto: '\u51b0\u539f\u8001\u864e', minion: '\u51b0\u539f\u72fc\u4eba', race: '\u52d5\u7269', e: 'water', mech: ['summon', 'adds'], lore: '\u6b50\u745e\u96ea\u539f\u7684\u51b0\u72fc\u738b\uff0c\u72fc\u7fa4\u5168\u5012\u4e4b\u524d\uff0c\u7260\u4e0d\u6703\u6b63\u9762\u8fce\u6230\u3002' },
    { id: 'saka', type: 'field', maps: ['desert'], n: '\u6d41\u6c99\u7684\u880d\u738b \u85a9\u5361', proto: '\u6bd2\u880d', minion: '\u6bd2\u880d', race: '\u52d5\u7269', e: 'earth', mech: ['invuln', 'poison'], lore: '\u6c99\u6f20\u6d41\u6c99\u4e0b\u7684\u880d\u738b\uff0c\u947d\u9032\u6c99\u88e1\u6642\u5200\u69cd\u4e0d\u5165\uff0c\u51fa\u4f86\u6642\u4e00\u5c3e\u5df4\u5c31\u662f\u5287\u6bd2\u3002' },
    { id: 'karan', type: 'field', maps: ['zone_04', 'zone_05'], n: '\u4e0d\u6563\u7684\u6230\u9b42 \u5361\u862d', proto: '\u827e\u723e\u6469\u5c07\u8ecd', minion: '\u827e\u723e\u6469\u58eb\u5175', race: '\u4e0d\u6b7b', e: 'none', mech: ['revive', 'summon'], lore: '\u827e\u723e\u6469\u6fc0\u6230\u5730\u4e0a\u4e0d\u80af\u6563\u53bb\u7684\u6230\u9b42\uff0c\u7b2c\u4e00\u6b21\u5012\u4e0b\u6642\u6703\u518d\u7ad9\u8d77\u4f86\u3002' },
    { id: 'wag', type: 'field', maps: ['silver_knight'], n: '\u9280\u8272\u7684\u72fc\u4eba \u74e6\u683c', proto: '\u840a\u80af', minion: '\u72fc\u4eba', race: '\u72fc\u4eba', e: 'none', mech: ['enrage', 'regen'], lore: '\u9280\u9a0e\u58eb\u6751\u5916\u7684\u72fc\u4eba\u982d\u76ee\uff0c\u50b7\u53e3\u4e00\u8f49\u773c\u5c31\u6703\u7652\u5408\u3002' },
    { id: 'red', type: 'field', maps: ['pirate_wild'], n: '\u6d77\u8cca\u8239\u9577 \u9ed1\u9b0d\u5b50\u96f7\u5fb7', proto: '\u9ad8\u7b49\u8725\u8734\u4eba', minion: '\u72c2\u66b4\u8725\u8734\u4eba', race: '\u4eba\u985e', e: 'fire', mech: ['quake', 'steal'], lore: '\u6d77\u8cca\u5cf6\u7684\u8239\u9577\uff0c\u958b\u7832\u8f5f\u5f97\u6574\u7247\u6d77\u7058\u90fd\u5728\u5192\u7159\u3002' },
    { id: 'isfi', type: 'field', maps: ['eva_kingdom'], n: '\u6df1\u6d77\u7684\u5b88\u8b77\u8005 \u4f0a\u65af\u83f2', proto: '\u594e\u65af\u5766\u4fee', minion: '\u4eba\u9b5a', race: '\u4e9e\u4eba', e: 'water', mech: ['regen', 'shieldP'], lore: '\u4f0a\u5a03\u738b\u570b\u7684\u5b88\u8b77\u8005\uff0c\u5728\u6c34\u88e1\u6703\u4e00\u76f4\u56de\u5fa9\u3002' },
    { id: 'sphinx', type: 'field', maps: ['thebes_desert'], n: '\u6c99\u66b4\u7684\u7345\u8eab\u4eba\u9762', proto: '\u5e95\u6bd4\u65af \u65af\u82ac\u514b\u65af(\u9ed1)', minion: '\u5e95\u6bd4\u65af \u5c16\u7891\u77f3\u5974', race: '\u5e95\u6bd4\u65af', e: 'earth', mech: ['shieldM', 'shieldP'], lore: '\u5e95\u6bd4\u65af\u6c99\u6f20\u7684\u5b88\u8b0e\u8005\uff0c\u8f2a\u6d41\u5f35\u958b\u5169\u7a2e\u5c4f\u969c\uff0c\u7b54\u932f\u7684\u4eba\u5bf8\u6b65\u96e3\u884c\u3002' },
    { id: 'kuku', type: 'field', maps: ['tikal_area'], n: '\u7fbd\u86c7\u7684\u796d\u53f8 \u5eab\u5eab', proto: '\u63d0\u5361\u723e\u827e\u5eab\u827e\u6258', minion: '\u63d0\u5361\u723e\u827e\u5eab\u963f\u8332\u7279', race: '\u63d0\u5361\u723e', e: 'wind', mech: ['invuln', 'summon'], lore: '\u63d0\u5361\u723e\u795e\u5edf\u7684\u796d\u53f8\uff0c\u796d\u58c7\u71c3\u8d77\u6642\u8ab0\u4e5f\u50b7\u4e0d\u4e86\u4ed6\u3002' },
    { id: 'ronin', type: 'field', maps: ['sunrise_castle'], n: '\u7121\u540d\u7684\u843d\u6b66\u8005', proto: '\u938c\u9f2c\u9577\u5144', minion: '\u55da\u91dc', race: '\u5996\u602a', e: 'none', mech: ['ambush', 'block'], lore: '\u65e5\u51fa\u4e4b\u570b\u57ce\u588e\u88e1\u7684\u843d\u6b66\u8005\u3002\u62d4\u5200\u7684\u90a3\u4e00\u77ac\u9593\uff0c\u5c31\u662f\u6700\u5927 HP \u7684\u56db\u6210\u3002' },
    { id: 'drake', type: 'field', maps: ['dragon_valley'], n: '\u9ed1\u9c57\u7684\u5e7c\u9f8d', proto: '\u5e7c\u9f8d', minion: '\u601d\u514b\u5df4', race: '\u9f8d', e: 'fire', mech: ['quake', 'enrage'], lore: '\u9f8d\u4e4b\u8c37\u6df1\u8655\u5b75\u51fa\u7684\u9ed1\u9c57\u5e7c\u9f8d\uff0c\u5410\u606f\u4e00\u6383\u5c31\u662f\u4e00\u6574\u6392\u3002' },
    
    { id: 'spiderq', type: 'dungeon', maps: ['zone_07'], n: '\u5730\u5e95\u7684\u8718\u86db\u5973\u738b', proto: '\u694a\u679c\u91cc\u6069', minion: '\u694a\u679c\u91cc\u6069', race: '\u8718\u86db', e: 'earth', mech: ['root', 'summon'], lore: '\u53e4\u9b6f\u4e01\u5730\u76e3\u7684\u8718\u86db\u5973\u738b\uff0c\u86db\u7db2\u6703\u628a\u4eba\u9ecf\u5728\u539f\u5730\u3002' },
    { id: 'keeper', type: 'dungeon', maps: ['zone_14'], n: '\u88ab\u907a\u5fd8\u7684\u5b88\u5893\u4eba', proto: '\u9ab7\u9acf\u65a7\u624b', minion: '\u9ab7\u9acf', race: '\u4e0d\u6b7b', e: 'none', mech: ['summon', 'revive'], lore: '\u8aaa\u8a71\u4e4b\u5cf6\u5730\u76e3\u6700\u6df1\u8655\u7684\u5b88\u5893\u4eba\uff0c\u4e00\u76f4\u5728\u53ec\u56de\u9ab7\u9acf\u3002' },
    { id: 'one', type: 'dungeon', maps: ['zone_17'], n: '\u5922\u9b58\u7684\u5e7c\u9f8d \u6b50\u6d85', proto: '\u5e7c\u9f8d', minion: '\u90a3\u9b6f\u52a0\u5996\u9b54', race: '\u9f8d', e: 'none', mech: ['root', 'enrage'], lore: '\u7720\u9f8d\u6d1e\u7a74\u88e1\u505a\u60e1\u5922\u7684\u5e7c\u9f8d\uff0c\u6703\u8b93\u4e00\u540d\u968a\u54e1\u6c89\u7761\u3002' },
    { id: 'warden', type: 'dungeon', maps: ['zone_21'], n: '\u5947\u5ca9\u7684\u76e3\u7344\u9577', proto: '\u9ed1\u6697\u7cbe\u9748', minion: '\u5730\u7344\u72ac', race: '\u9ed1\u6697\u5996\u7cbe', e: 'none', mech: ['curse', 'block'], lore: '\u5947\u5ca9\u5730\u76e3\u7684\u76e3\u7344\u9577\uff0c\u9396\u93c8\u6703\u8b93\u6574\u968a\u4e00\u8d77\u75db\u3002' },
    { id: 'pharaoh', type: 'dungeon', maps: ['zone_25'], n: '\u6cd5\u8001\u7684\u5f71\u5b50', proto: '\u98df\u4eba\u5996\u7cbe\u738b', minion: '\u98df\u4eba\u5996\u7cbe', race: '\u4e0d\u6b7b', e: 'earth', mech: ['curse', 'summon'], lore: '\u6c99\u6f20\u5730\u76e3\u88e1\u7684\u6cd5\u8001\u6b98\u5f71\uff0c\u8a5b\u5492\u8b93\u751f\u547d\u4e00\u9ede\u4e00\u9ede\u6d41\u8d70\u3002' },
    { id: 'bone', type: 'dungeon', maps: ['zone_31'], n: '\u9f8d\u9aa8\u7684\u5b88\u885b', proto: '\u963f\u9b6f\u5df4', minion: '\u601d\u514b\u5df4', race: '\u4e0d\u6b7b', e: 'fire', mech: ['shieldP', 'quake'], lore: '\u9f8d\u4e4b\u8c37\u5730\u76e3\u6700\u6df1\u8655\u7684\u9aa8\u76fe\u5b88\u885b\u3002' },
    { id: 'antguard', type: 'dungeon', maps: ['zone_33'], n: '\u5de8\u87fb\u7684\u8fd1\u885b\u9577', proto: '\u5de8\u5927\u5f37\u5316\u767d\u879e\u87fb', minion: '\u5de8\u5927\u7a81\u64ca\u879e\u87fb', race: '\u6606\u87f2', e: 'earth', mech: ['adds', 'summon'], lore: '\u879e\u87fb\u6d1e\u7a9f\u7684\u8fd1\u885b\u9577\uff0c\u5175\u87fb\u9084\u6d3b\u8457\u6642\u5e7e\u4e4e\u6253\u4e0d\u52d5\u3002' },
    { id: 'rat', type: 'dungeon', maps: ['zone_36'], n: '\u4e0b\u6c34\u9053\u7684\u6bd2\u9f20\u738b', proto: '\u9f20\u4eba', minion: '\u9f20\u4eba', race: '\u52d5\u7269', e: 'none', mech: ['poison', 'summon'], lore: '\u5730\u4e0b\u901a\u9053\u7684\u6bd2\u9f20\u738b\uff0c\u6bd2\u6703\u4e00\u5c64\u4e00\u5c64\u758a\u4e0a\u53bb\u3002' },
    { id: 'golem', type: 'dungeon', maps: ['zone_41'], n: '\u5931\u63a7\u7684\u9b54\u5c0e\u4eba\u5076', proto: '\u6d3b\u93a7\u7532', minion: '\u5f71\u9b54', race: '\u9ad8\u5d19', e: 'none', mech: ['shieldM', 'shieldP'], lore: '\u8c61\u7259\u5854 8 \u6a13\u5931\u63a7\u7684\u9b54\u5c0e\u4eba\u5076\uff0c\u5728\u7269\u7406\u8207\u9b54\u6cd5\u8b77\u76fe\u4e4b\u9593\u5207\u63db\u3002' },
    { id: 'watcher', type: 'dungeon', maps: ['rastabad_cave3'], n: '\u6697\u5f71\u7684\u76e3\u8996\u8005', proto: '\u9ed1\u6697\u7cbe\u9748\u4f7f', minion: '\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u528d)', race: '\u9ed1\u6697\u5996\u7cbe', e: 'none', mech: ['ambush', 'curse'], lore: '\u62c9\u65af\u5854\u5df4\u5fb7\u5730\u4e0b\u6d1e\u7a74\u7684\u76e3\u8996\u8005\uff0c\u5f9e\u6697\u8655\u51fa\u624b\u3002' },
    
    { id: 'recruit', type: 'field', maps: ['training'], n: '\u4fee\u7df4\u5834\u7684\u6559\u5b98\u4eba\u5076', proto: '\u5996\u9b54\u5f13\u7bad\u624b', minion: '\u5996\u9b54', race: '\u5996\u9b54', e: 'fire', mech: ['summon', 'regen'], lore: '\u65b0\u5175\u4fee\u7df4\u5834\u89d2\u843d\u90a3\u5177\u6703\u81ea\u5df1\u52d5\u7684\u6559\u5b98\u4eba\u5076\u3002\u6253\u5f97\u592a\u6162\u5b83\u6703\u4e00\u76f4\u53eb\u52a9\u624b\u4e0a\u5834\u3002', add1111: true },
    { id: 'spartoi', type: 'field', maps: ['silent_outer'], n: '\u6c89\u9ed8\u7684\u9aa8\u5175\u9577', proto: '\u53f2\u5df4\u6258', minion: '\u6b50\u718a', race: '\u4e0d\u6b7b', e: 'earth', mech: ['revive', 'summon'], lore: '\u6c89\u9ed8\u6d1e\u7a74\u5916\u5f98\u5f8a\u7684\u9aa8\u5175\u968a\u9577\uff0c\u5012\u4e0b\u4e00\u6b21\u9084\u6703\u628a\u9aa8\u982d\u62fc\u56de\u53bb\u3002', add1111: true },
    { id: 'hermit', type: 'field', maps: ['hidden_cave'], n: '\u6d1e\u7a74\u7684\u96b1\u9041\u738b \u85a9\u723e\u74e6', proto: '\u70c8\u708e\u7378', minion: '\u9ed1\u6697\u7cbe\u9748\u4f7f', race: '\u5730\u7344\u72ac', e: 'fire', mech: ['ambush', 'enrage'], lore: '\u5927\u6d1e\u7a74\u96b1\u9041\u8005\u6751\u838a\u5916\u7684\u7378\u738b\uff0c\u5f9e\u5ca9\u7e2b\u88e1\u64b2\u51fa\u4f86\u54ac\u4eba\u3002', add1111: true },
    { id: 'giantking', type: 'dungeon', maps: ['giant_tomb'], n: '\u5de8\u4eba\u5893\u7684\u5b88\u9675\u738b', proto: '\u5de8\u5927\u58b3\u5893\u5b88\u8b77\u8005', minion: '\u58b3\u5893\u5b88\u8b77\u8005\u9a0e\u58eb', race: '\u58b3\u5893\u5b88\u8b77\u8005', e: 'fire', mech: ['shieldP', 'summon'], lore: '\u53e4\u4ee3\u5de8\u4eba\u4e4b\u5893\u6700\u5f8c\u4e00\u9053\u9580\u7684\u5b88\u885b\uff0c\u77f3\u7532\u64cb\u5f97\u4f4f\u5200\u528d\u3002', add1111: true },
    { id: 'crystal', type: 'dungeon', maps: ['crystal_cave1'], n: '\u6c34\u6676\u6d1e\u7684\u92fc\u5fc3\u5de8\u50cf', proto: '\u92fc\u9435\u9ad8\u5d19', minion: '\u51b0\u539f\u8001\u864e', race: '\u9ad8\u5d19', e: 'earth', mech: ['block', 'regen'], lore: '\u88ab\u6c34\u6676\u990a\u5927\u7684\u92fc\u9435\u9ad8\u5d19\uff0c\u788e\u88c2\u7684\u5730\u65b9\u6703\u9577\u51fa\u65b0\u7684\u6676\u9ad4\u3002', add1111: true },
    { id: 'ghoulking', type: 'dungeon', maps: ['zone_06'], n: '\u8150\u571f\u7684\u98df\u5c4d\u9b3c\u738b \u683c\u9b6f', proto: '\u98df\u5c4d\u9b3c', minion: '\u53f2\u5df4\u6258', race: '\u4e0d\u6b7b', e: 'earth', mech: ['poison', 'summon'], lore: '\u53e4\u9b6f\u4e01\u5730\u76e3\u6dfa\u5c64\u7684\u98df\u5c4d\u9b3c\u738b\uff0c\u722a\u5b50\u4e0a\u7684\u8150\u571f\u6703\u8b93\u50b7\u53e3\u6f70\u721b\u3002', add1111: true },
    { id: 'elder13', type: 'dungeon', maps: ['zone_13'], n: '\u5730\u76e3\u7684\u8001\u9577\u8001 \u6b50\u5df4', proto: '\u9577\u8001', minion: '\u77f3\u982d\u9ad8\u5d19', race: '\u9577\u8001', e: 'none', mech: ['shieldM', 'curse'], lore: '\u8aaa\u8a71\u4e4b\u5cf6\u5730\u76e3\u88e1\u6700\u8001\u7684\u9577\u8001\uff0c\u5492\u8a9e\u4e00\u5ff5\u50b7\u53e3\u5c31\u96e3\u4ee5\u7652\u5408\u3002', add1111: true },
    { id: 'pan', type: 'dungeon', maps: ['zone_15'], n: '\u6c61\u67d3\u7684\u68ee\u6797\u4e4b\u4e3b \u6f58\u6069', proto: '\u6c61\u67d3\u7684\u6f58', minion: '\u5996\u9b54\u9b25\u58eb', race: '\u6f58', e: 'fire', mech: ['root', 'regen'], lore: '\u7720\u9f8d\u6d1e\u7a74\u5165\u53e3\u90a3\u982d\u88ab\u6c59\u67d3\u7684\u6f58\uff0c\u7b1b\u8072\u6703\u8b93\u4eba\u52d5\u5f48\u4e0d\u5f97\u3002', add1111: true },
    { id: 'dudama', type: 'dungeon', maps: ['zone_16'], n: '\u90fd\u9054\u746a\u62c9\u7684\u5927\u65cf\u9577', proto: '\u90fd\u9054\u746a\u62c9\u5996\u9b54', minion: '\u7f85\u5b5a\u5996\u9b54', race: '\u5996\u9b54', e: 'fire', mech: ['summon', 'adds'], lore: '\u7d71\u9818\u7720\u9f8d\u6d1e\u7a74\u4e8c\u6a13\u4e09\u500b\u5996\u9b54\u90e8\u65cf\u7684\u5927\u65cf\u9577\u3002\u624b\u4e0b\u9084\u5728\uff0c\u7260\u5c31\u8eb2\u5728\u5f8c\u9762\u3002', add1111: true },
    { id: 'crypt18', type: 'dungeon', maps: ['zone_18'], n: '\u5947\u5ca9\u5893\u7a74\u7684\u5c4d\u9aa8\u5c07', proto: '\u53f2\u5df4\u6258', minion: '\u98df\u5c4d\u9b3c', race: '\u4e0d\u6b7b', e: 'earth', mech: ['revive', 'block'], lore: '\u5947\u5ca9\u5730\u76e3\u4e00\u6a13\u7684\u9aa8\u5c07\uff0c\u8209\u8457\u6b98\u7834\u7684\u76fe\u64cb\u4e0b\u4e00\u534a\u7684\u653b\u64ca\u3002', add1111: true },
    { id: 'lykan', type: 'dungeon', maps: ['zone_19'], n: '\u6708\u4e0b\u7684\u72fc\u4eba\u982d\u76ee \u840a\u5361', proto: '\u840a\u80af', minion: '\u6b50\u718a', race: '\u72fc\u4eba', e: 'wind', mech: ['enrage', 'ambush'], lore: '\u5947\u5ca9\u5730\u76e3\u4e8c\u6a13\u7684\u72fc\u4eba\u982d\u76ee\uff0c\u805e\u5230\u8840\u5c31\u767c\u72c2\u3002', add1111: true },
    { id: 'kastel', type: 'dungeon', maps: ['zone_20'], n: '\u5361\u53f8\u7279\u7684\u6398\u5730\u5c07\u8ecd', proto: '\u5361\u53f8\u7279', minion: '\u5996\u9b54\u6bad\u5c4d', race: '\u5361\u53f8\u7279', e: 'earth', mech: ['quake', 'summon'], lore: '\u5728\u5947\u5ca9\u5730\u76e3\u4e09\u6a13\u6316\u6d1e\u7684\u5361\u53f8\u7279\u5c07\u8ecd\uff0c\u4e00\u8dfa\u8173\u6574\u5c64\u90fd\u5728\u6643\u3002', add1111: true },
    { id: 'shelob', type: 'dungeon', maps: ['zone_22'], n: '\u6c99\u4e0b\u7684\u6bd2\u86db \u590f\u6d1b', proto: '\u590f\u6d1b\u4f2f', minion: '\u9ab7\u9acf\u5f13\u7bad\u624b', race: '\u8718\u86db', e: 'earth', mech: ['poison', 'root'], lore: '\u6c99\u6f20\u5730\u76e3\u4e00\u6a13\u7684\u6bd2\u86db\uff0c\u86db\u7d72\u9ecf\u4f4f\u5c31\u8dd1\u4e0d\u6389\u3002', add1111: true },
    { id: 'ogre23', type: 'dungeon', maps: ['zone_23'], n: '\u6c99\u7a9f\u7684\u98df\u4eba\u5996\u7cbe\u968a\u9577', proto: '\u98df\u4eba\u5996\u7cbe', minion: '\u98df\u5c4d\u9b3c', race: '\u98df\u4eba\u5996\u7cbe', e: 'fire', mech: ['enrage', 'steal'], lore: '\u6c99\u6f20\u5730\u76e3\u4e8c\u6a13\u7684\u98df\u4eba\u5996\u7cbe\u968a\u9577\uff0c\u4ec0\u9ebc\u90fd\u8981\u6436\uff0c\u9023\u91d1\u5e63\u4e5f\u4e0d\u653e\u904e\u3002', add1111: true },
    { id: 'ogre24', type: 'dungeon', maps: ['zone_24'], n: '\u6c99\u7a9f\u7684\u98df\u4eba\u5996\u7cbe\u796d\u53f8', proto: '\u98df\u4eba\u5996\u7cbe', minion: '\u53f2\u5df4\u6258', race: '\u98df\u4eba\u5996\u7cbe', e: 'fire', mech: ['curse', 'regen'], lore: '\u6c99\u6f20\u5730\u76e3\u4e09\u6a13\u66ff\u6cd5\u8001\u5b88\u9580\u7684\u796d\u53f8\u3002', add1111: true },
    { id: 'skelwar', type: 'dungeon', maps: ['zone_26'], n: '\u9f8d\u8c37\u7684\u9ab7\u9acf\u528d\u8056', proto: '\u9ab7\u9acf\u9b25\u58eb', minion: '\u9ab7\u9acf\u795e\u5c04\u624b', race: '\u4e0d\u6b7b', e: 'earth', mech: ['block', 'revive'], lore: '\u9f8d\u4e4b\u8c37\u5730\u76e3\u5165\u53e3\u7684\u9ab7\u9acf\u528d\u8056\uff0c\u751f\u524d\u662f\u5c60\u9f8d\u968a\u7684\u4e00\u54e1\u3002', add1111: true },
    { id: 'monia', type: 'dungeon', maps: ['zone_27'], n: '\u7e54\u7db2\u7684\u83ab\u59ae\u4e9e\u5973\u738b', proto: '\u83ab\u59ae\u4e9e', minion: '\u9ab7\u9acf\u9b25\u58eb', race: '\u8718\u86db', e: 'earth', mech: ['root', 'poison'], lore: '\u9f8d\u4e4b\u8c37\u5730\u76e3\u4e8c\u6a13\u7684\u8718\u86db\u5973\u738b\uff0c\u6574\u5c64\u90fd\u662f\u5979\u7684\u7db2\u3002', add1111: true },
    { id: 'aruba', type: 'dungeon', maps: ['zone_28'], n: '\u963f\u9b6f\u5df4\u7684\u5de8\u4eba\u9996\u9818', proto: '\u963f\u9b6f\u5df4', minion: '\u83ab\u59ae\u4e9e', race: '\u5de8\u4eba', e: 'earth', mech: ['quake', 'enrage'], lore: '\u9f8d\u4e4b\u8c37\u5730\u76e3\u4e09\u6a13\u7684\u5de8\u4eba\u9996\u9818\uff0c\u4e00\u62f3\u80fd\u628a\u5ca9\u58c1\u6253\u7a7f\u3002', add1111: true },
    { id: 'scuba', type: 'dungeon', maps: ['zone_29'], n: '\u601d\u514b\u5df4\u7684\u6230\u722d\u6bcd\u540e', proto: '\u601d\u514b\u5df4', minion: '\u963f\u9b6f\u5df4', race: '\u601d\u514b\u5df4', e: 'earth', mech: ['summon', 'adds'], lore: '\u9f8d\u4e4b\u8c37\u5730\u76e3\u56db\u6a13\u7684\u601d\u514b\u5df4\u6bcd\u540e\uff0c\u7522\u4e0b\u7684\u6230\u58eb\u6703\u64cb\u5728\u5979\u524d\u9762\u3002', add1111: true },
    { id: 'scubaq', type: 'dungeon', maps: ['zone_30'], n: '\u9f8d\u8c37\u6df1\u8655\u7684\u601d\u514b\u5df4\u5973\u5e1d', proto: '\u601d\u514b\u5df4\u5973\u7687', minion: '\u601d\u514b\u5df4', race: '\u601d\u514b\u5df4', e: 'earth', mech: ['summon', 'shieldM'], lore: '\u9f8d\u4e4b\u8c37\u5730\u76e3\u6700\u6df1\u8655\u81ea\u5c01\u5973\u5e1d\u7684\u601d\u514b\u5df4\uff0c\u5468\u570d\u6709\u9b54\u6cd5\u5c4f\u969c\u5b88\u8b77\u3002', add1111: true },
    { id: 'whiteant', type: 'dungeon', maps: ['zone_32'], n: '\u767d\u87fb\u5de2\u7684\u5de5\u5175\u9577', proto: '\u5de8\u5927\u767d\u879e\u87fb', minion: '\u767d\u879e\u87fb\u7fa4', race: '\u6606\u87f2', e: 'water', mech: ['summon', 'regen'], lore: '\u879e\u87fb\u6d1e\u7a9f\u4e00\u6a13\u7684\u5de5\u5175\u9577\uff0c\u53ea\u8981\u5de2\u9084\u5728\u7260\u5c31\u4e00\u76f4\u88dc\u5175\u3002', add1111: true },
    { id: 'naga', type: 'dungeon', maps: ['zone_34'], n: '\u5730\u4e0b\u6c34\u9053\u7684\u86c7\u5973\u796d\u53f8', proto: '\u86c7\u5973', minion: '\u9f20\u4eba', race: '\u86c7\u5973', e: 'water', mech: ['curse', 'shieldM'], lore: '\u5730\u4e0b\u901a\u9053\u4e00\u6a13\u7684\u86c7\u5973\u796d\u53f8\uff0c\u5c0d\u8457\u6c34\u9053\u5538\u8457\u807d\u4e0d\u61c2\u7684\u5492\u6587\u3002', add1111: true },
    { id: 'eyes', type: 'dungeon', maps: ['zone_35'], n: '\u5343\u773c\u7684\u76e3\u8996\u8005 \u6b50\u5eab', proto: '\u591a\u773c\u602a', minion: '\u86c7\u5973', race: '\u773c\u9b54', e: 'wind', mech: ['root', 'invuln'], lore: '\u5730\u4e0b\u901a\u9053\u4e8c\u6a13\u7684\u591a\u773c\u602a\u9996\u9818\uff0c\u6bcf\u4e00\u96bb\u773c\u775b\u90fd\u5728\u770b\u8457\u4f60\u3002', add1111: true },
    { id: 'armor37', type: 'dungeon', maps: ['zone_37'], n: '\u8c61\u7259\u5854\u7684\u5b88\u9580\u5de8\u50cf', proto: '\u92fc\u9435\u9ad8\u5d19', minion: '\u6d3b\u93a7\u7532', race: '\u9ad8\u5d19', e: 'earth', mech: ['shieldP', 'block'], lore: '\u8c61\u7259\u5854\u56db\u6a13\u7684\u5b88\u9580\u5de8\u50cf\uff0c\u9b54\u6cd5\u5e2b\u628a\u5b83\u7576\u6210\u6700\u5f8c\u4e00\u9053\u7246\u3002', add1111: true },
    { id: 'armor38', type: 'dungeon', maps: ['zone_38'], n: '\u8c61\u7259\u5854\u7684\u7a7a\u6bbc\u9a0e\u58eb', proto: '\u6d3b\u93a7\u7532', minion: '\u5bc6\u5bc6', race: '\u9b54\u6cd5\u751f\u7269', e: 'earth', mech: ['block', 'revive'], lore: '\u8c61\u7259\u5854\u4e94\u6a13\u7684\u7a7a\u6bbc\u93a7\u7532\uff0c\u88e1\u9762\u65e9\u5c31\u6c92\u6709\u4eba\u4e86\uff0c\u537b\u9084\u5728\u5de1\u908f\u3002', add1111: true },
    { id: 'reaper', type: 'dungeon', maps: ['zone_39'], n: '\u8c61\u7259\u5854\u7684\u6536\u9b42\u8005', proto: '\u6b7b\u795e', minion: '\u7d05\u9b3c\u9b42', race: '\u4e0d\u6b7b', e: 'earth', mech: ['curse', 'ambush'], lore: '\u8c61\u7259\u5854\u516d\u6a13\u7684\u6b7b\u795e\uff0c\u6084\u6084\u51fa\u73fe\u5728\u4f60\u80cc\u5f8c\u6536\u8d70\u9748\u9b42\u3002', add1111: true },
    { id: 'wraith', type: 'dungeon', maps: ['zone_40'], n: '\u8c61\u7259\u5854\u7684\u54c0\u6ce3\u4ea1\u9748', proto: '\u7d05\u9b3c\u9b42', minion: '\u9b3c\u9b42', race: '\u4e0d\u6b7b', e: 'earth', mech: ['invuln', 'poison'], lore: '\u8c61\u7259\u5854\u4e03\u6a13\u7684\u4ea1\u9748\uff0c\u54ed\u8072\u88e1\u5e36\u8457\u8b93\u4eba\u7a92\u606f\u7684\u5bd2\u6c23\u3002', add1111: true },
    { id: 'ohm1', type: 'dungeon', maps: ['rastabad_cave1'], n: '\u72c2\u66b4\u7684\u6b50\u59c6\u7d71\u9818', proto: '\u72c2\u66b4\u7684\u6b50\u59c6\u88dd\u7532\u5175', minion: '\u6b50\u59c6\u88dd\u7532\u5175', race: '\u6b50\u59c6', e: 'water', mech: ['enrage', 'shieldP'], lore: '\u62c9\u65af\u5854\u5df4\u5fb7\u5730\u4e0b\u6d1e\u7a74\u4e00\u6a13\u7684\u6b50\u59c6\u7d71\u9818\uff0c\u76d4\u7532\u539a\u5230\u5200\u528d\u780d\u4e0d\u9032\u53bb\u3002', add1111: true },
    { id: 'remnant', type: 'dungeon', maps: ['rastabad_cave2'], n: '\u6b98\u5175\u7684\u6307\u63ee\u5b98 \u85a9\u6069', proto: '\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u96d9\u624b\u528d)', minion: '\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u6cd5\u5e2b)', race: '\u9ed1\u6697\u5996\u7cbe', e: 'none', mech: ['summon', 'adds'], lore: '\u62c9\u65af\u5854\u5df4\u5fb7\u5730\u4e0b\u6d1e\u7a74\u4e8c\u6a13\u6536\u650f\u6b98\u5175\u7684\u6307\u63ee\u5b98\u3002', add1111: true },
    { id: 'gate', type: 'field', maps: ['rastabad_gate'], n: '\u6b63\u9580\u7684\u9435\u58c1\u5c07\u8ecd', proto: '\u9ed1\u6697\u5996\u7cbe\u5c07\u8ecd', minion: '\u9ed1\u6697\u5996\u7cbe\u8b66\u885b(\u77db)', race: '\u9ed1\u6697\u5996\u7cbe', e: 'none', mech: ['block', 'summon'], lore: '\u62c9\u65af\u5854\u5df4\u5fb7\u6b63\u9580\u7684\u5b88\u5c07\uff0c\u6c92\u6709\u4ed6\u7684\u5141\u8a31\u8ab0\u4e5f\u9032\u4e0d\u53bb\u3002', add1111: true },
    { id: 'tamer', type: 'field', maps: ['rastabad_beast'], n: '\u53d7\u8a5b\u5492\u7684\u99b4\u7378\u738b', proto: '\u53d7\u8a5b\u5492\u7684\u99b4\u7378\u5e2b', minion: '\u62c9\u65af\u5854\u5df4\u5fb7\u99b4\u7378\u5e2b', race: '\u62c9\u65af\u5854\u5df4\u5fb7', e: 'fire', mech: ['summon', 'enrage'], lore: '\u9b54\u7378\u8a13\u7df4\u5834\u7684\u99b4\u7378\u738b\uff0c\u88ab\u81ea\u5df1\u990a\u7684\u9b54\u7378\u53cd\u54ac\u5f8c\u53d7\u4e86\u8a5b\u5492\u3002', add1111: true },
    { id: 'bast', type: 'dungeon', maps: ['thebes_pyramid'], n: '\u91d1\u5b57\u5854\u7684\u5b88\u5893\u795e\u5b98', proto: '\u5e95\u6bd4\u65af \u5df4\u65af(\u7d05)', minion: '\u5e95\u6bd4\u65af \u963f\u52aa\u65af(\u9ed1)', race: '\u5e95\u6bd4\u65af', e: 'none', mech: ['curse', 'revive'], lore: '\u91d1\u5b57\u5854\u5167\u90e8\u5b88\u8b77\u6cd5\u8001\u9577\u7720\u7684\u795e\u5b98\uff0c\u6b7b\u4e86\u4e5f\u6703\u5f9e\u68fa\u6750\u88e1\u722c\u8d77\u4f86\u3002', add1111: true },
    { id: 'sadtio', type: 'field', maps: ['tikal_deep'], n: '\u795e\u5edf\u6df1\u8655\u7684\u8840\u796d\u53f8', proto: '\u63d0\u5361\u723e\u85a9\u5fb7\u63d0\u6b50(\u9ec3)', minion: '\u63d0\u5361\u723e\u85a9\u5fb7\u53f8\u5361(\u7d05)', race: '\u63d0\u5361\u723e', e: 'none', mech: ['regen', 'shieldM'], lore: '\u63d0\u5361\u723e\u795e\u5edf\u6df1\u8655\u4e3b\u6301\u8840\u796d\u7684\u796d\u53f8\uff0c\u796d\u58c7\u7684\u8840\u6703\u8b93\u4ed6\u6062\u5fa9\u3002', add1111: true },
    { id: 'elemlab', type: 'dungeon', maps: ['dark_magic_lab'], n: '\u5931\u63a7\u7684\u56db\u5143\u7d20\u6838\u5fc3', proto: '\u5730\u5143\u7d20\u5b88\u8b77\u8005', minion: '\u6c34\u5143\u7d20\u5b88\u8b77\u8005', race: '\u5143\u7d20', e: 'earth', mech: ['shieldM', 'shieldP'], lore: '\u9ed1\u9b54\u6cd5\u7814\u7a76\u5ba4\u88e1\u5931\u63a7\u7684\u5143\u7d20\u6838\u5fc3\uff0c\u8f2a\u6d41\u5f35\u958b\u4e0d\u540c\u7684\u5c4f\u969c\u3002', add1111: true },
    { id: 'necro', type: 'dungeon', maps: ['necro_training'], n: '\u51a5\u6cd5\u8ecd\u7684\u6559\u982d', proto: '\u91cd\u88dd\u6b50\u59c6\u6230\u58eb', minion: '\u8840\u9a0e\u58eb', race: '\u6b50\u59c6', e: 'earth', mech: ['enrage', 'block'], lore: '\u51a5\u6cd5\u8ecd\u8a13\u7df4\u5834\u7684\u6559\u982d\uff0c\u5c08\u9580\u628a\u65b0\u5175\u6253\u5230\u7ad9\u4e0d\u8d77\u4f86\u3002', add1111: true },
    { id: 'bandit', type: 'field', maps: ['bandit_area'], n: '\u5f37\u76dc\u7684\u6e38\u64ca\u982d\u5b50 \u5df4\u6d1b', proto: '\u5f37\u76dc\u6e38\u64ca\u968a\u9577', minion: '\u5f37\u76dc\u72d9\u64ca\u624b', race: '\u5f37\u76dc', e: 'none', mech: ['steal', 'ambush'], lore: '\u5f37\u76dc\u51fa\u6c92\u5730\u771f\u6b63\u7684\u982d\u5b50\uff0c\u6253\u5b8c\u5c31\u8dd1\uff0c\u6436\u5b8c\u518d\u56de\u4f86\u3002', add1111: true },
    { id: 'tiger', type: 'field', maps: ['cyclops_area'], n: '\u68ee\u6797\u7684\u767d\u864e\u738b \u5854\u52a0', proto: '\u68ee\u6797\u8001\u864e', minion: '\u7368\u773c\u5de8\u4eba', race: '\u52d5\u7269', e: 'water', mech: ['ambush', 'enrage'], lore: '\u7368\u773c\u5de8\u4eba\u51fa\u6c92\u5730\u7684\u864e\u738b\uff0c\u9023\u7368\u773c\u5de8\u4eba\u90fd\u6015\u7260\u3002', add1111: true },
    { id: 'scarbeast', type: 'field', maps: ['dark_dragon_scar'], n: '\u95c7\u9f8d\u50b7\u75d5\u7684\u7570\u754c\u7378', proto: '\u7279\u63d0\u65af', minion: '\u98df\u8150\u7378', race: '\u7570\u754c\u751f\u7269', e: 'none', mech: ['poison', 'regen'], lore: '\u5f9e\u95c7\u9f8d\u7684\u50b7\u75d5\u88c2\u7e2b\u947d\u51fa\u4f86\u7684\u7570\u754c\u7378\uff0c\u50b7\u53e3\u6703\u81ea\u5df1\u7652\u5408\u3002', add1111: true },
    { id: 'lizardk', type: 'field', maps: ['giran_jungle'], n: '\u5bc6\u6797\u7684\u8725\u8734\u738b \u6208\u672d', proto: '\u8725\u8734', minion: '\u827e\u6258', race: '\u90aa\u60e1\u8725\u8734', e: 'water', mech: ['root', 'poison'], lore: '\u5bc6\u6797\u5730\u5e36\u7684\u8725\u8734\u738b\uff0c\u820c\u982d\u4e00\u6372\u5c31\u628a\u4eba\u62d6\u9032\u6cbc\u6fa4\u3002', add1111: true },
    { id: 'handy', type: 'field', maps: ['underworld_path'], n: '\u6d77\u5e95\u96a7\u9053\u7684\u602a\u624b', proto: '\u602a\u624b', minion: '\u4eba\u5f62\u6bad\u5c4d', race: '\u9b54\u6cd5\u751f\u7269', e: 'wind', mech: ['root', 'summon'], lore: '\u6d77\u5e95\u96a7\u9053\u88e1\u5f9e\u7246\u4e0a\u4f38\u51fa\u4f86\u7684\u5927\u602a\u624b\uff0c\u6293\u4f4f\u8ab0\u5c31\u4e0d\u653e\u3002', add1111: true },
    { id: 'dwarfgen', type: 'field', maps: ['oren_dwarf_village'], n: '\u4f8f\u5112\u90e8\u843d\u7684\u5927\u5c07\u8ecd', proto: '\u7cbe\u92b3 \u4f8f\u5112\u5c07\u8ecd', minion: '\u7cbe\u92b3 \u4f8f\u5112\u5492\u8853\u5e2b', race: '\u4f8f\u5112', e: 'earth', mech: ['summon', 'adds'], lore: '\u4f8f\u5112\u90e8\u843d\u7684\u5927\u5c07\u8ecd\uff0c\u8eb2\u5728\u5492\u8853\u5e2b\u548c\u65a7\u982d\u5175\u5f8c\u9762\u767c\u865f\u65bd\u4ee4\u3002', add1111: true },
    { id: 'jelly', type: 'dungeon', maps: ['ivory_yahee'], n: '\u706b\u7130\u4e4b\u5f71\u7684\u679c\u51cd\u738b', proto: '\u679c\u51cd\u602a', minion: '\u9583\u96fb\u7403', race: '\u53f2\u840a\u59c6', e: 'wind', mech: ['regen', 'invuln'], lore: '\u8c61\u7259\u5854\u706b\u7130\u4e4b\u5f71\u88e1\u8d8a\u9577\u8d8a\u5927\u7684\u679c\u51cd\u738b\uff0c\u6253\u4e0d\u6b7b\u5c31\u6703\u4e00\u76f4\u8b8a\u5927\u3002', add1111: true },
    { id: 'lykan2', type: 'field', maps: ['ti_north'], n: '\u5317\u5cf6\u7684\u72fc\u7fa4\u9996\u9818', proto: '\u840a\u80af', minion: '\u4f8f\u5112\u5492\u8853\u5e2b', race: '\u72fc\u4eba', e: 'wind', mech: ['summon', 'enrage'], lore: '\u5317\u5cf6\u7684\u72fc\u4eba\u9996\u9818\uff0c\u5e36\u8457\u72fc\u7fa4\u5728\u96ea\u5730\u88e1\u7e5e\u5708\u3002', add1111: true },
    { id: 'orcelder', type: 'field', maps: ['ti_orc_village'], n: '\u5996\u9b54\u90e8\u843d\u7684\u5927\u9577\u8005', proto: '\u9577\u8005', minion: '\u5996\u9b54\u69cd\u5175', race: '\u9577\u8001', e: 'none', mech: ['curse', 'summon'], lore: '\u8aaa\u8a71\u4e4b\u5cf6\u5996\u9b54\u90e8\u843d\u7684\u5927\u9577\u8005\uff0c\u90e8\u843d\u7684\u6230\u58eb\u90fd\u807d\u4ed6\u7684\u3002', add1111: true },
    { id: 'griffin', type: 'field', maps: ['windwood_wasteland'], n: '\u8352\u5730\u7684\u683c\u5229\u82ac\u738b', proto: '\u683c\u5229\u82ac', minion: '\u8725\u8734\u4eba', race: '\u683c\u5229\u82ac', e: 'wind', mech: ['ambush', 'quake'], lore: '\u98a8\u6728\u8352\u5730\u4e0a\u7a7a\u76e4\u65cb\u7684\u683c\u5229\u82ac\u738b\uff0c\u4fef\u885d\u4e0b\u4f86\u5c31\u662f\u4e00\u9663\u72c2\u98a8\u3002', add1111: true },
    { id: 'wingdemon', type: 'dungeon', maps: ['training_dg1'], n: '\u4fee\u7df4\u5730\u76e3\u7684\u7ffc\u9b54\u6559\u5b98', proto: '\u7ffc\u9b54', minion: '\u90aa\u60e1\u7684\u9ad8\u5d19', race: '\u60e1\u9b54', e: 'wind', mech: ['ambush', 'shieldP'], lore: '\u4fee\u7df4\u5730\u76e3\u4e00\u6a13\u7684\u7ffc\u9b54\u6559\u5b98\uff0c\u5c08\u9580\u627e\u843d\u55ae\u7684\u5192\u96aa\u8005\u3002', add1111: true },
    { id: 'ogrechief', type: 'dungeon', maps: ['training_dg2'], n: '\u90aa\u60e1\u7684\u98df\u4eba\u5996\u7cbe\u5927\u9996\u9818', proto: '\u90aa\u60e1\u7684\u98df\u4eba\u5996\u7cbe\u9996\u9818', minion: '\u90aa\u60e1\u7684\u98df\u4eba\u5996\u7cbe', race: '\u98df\u4eba\u5996\u7cbe', e: 'fire', mech: ['enrage', 'summon'], lore: '\u4fee\u7df4\u5730\u76e3\u4e8c\u6a13\u7684\u98df\u4eba\u5996\u7cbe\u5927\u9996\u9818\u3002', add1111: true },
    { id: 'desire', type: 'dungeon', maps: ['desire_cave'], n: '\u617e\u671b\u6d1e\u7a74\u7684\u56db\u5143\u4e4b\u4e3b', proto: '\u571f\u4e4b\u5b88\u8b77\u8005', minion: '\u6c34\u4e4b\u5b88\u8b77\u8005', race: '\u5143\u7d20', e: 'earth', mech: ['shieldM', 'regen'], lore: '\u617e\u671b\u6d1e\u7a74\u6df1\u8655\u56db\u5143\u7d20\u7684\u4e3b\u4eba\uff0c\u6703\u5be6\u73fe\u4eba\u5fc3\u5e95\u7684\u617e\u671b\uff0c\u4ee3\u50f9\u662f\u4f60\u7684\u547d\u3002', add1111: true },
    { id: 'lab', type: 'dungeon', maps: ['demon_lab_1'], n: '\u9b54\u65cf\u5be6\u9a57\u5ba4\u7684\u8a66\u4f5c\u5175\u5668', proto: '\u79d8\u5bc6\u5be6\u9a57\u5ba4\u9a0e\u5175', minion: '\u79d8\u5bc6\u5be6\u9a57\u5ba4\u8b66\u5099\u968a(\u69cd\u5175)', race: '\u62c9\u65af\u5854\u5df4\u5fb7', e: 'earth', mech: ['block', 'revive'], lore: '\u9b54\u65cf\u5be6\u9a57\u5ba4\u505a\u51fa\u4f86\u7684\u8a66\u4f5c\u5175\u5668\uff0c\u58de\u6389\u4e00\u6b21\u9084\u80fd\u81ea\u5df1\u91cd\u65b0\u555f\u52d5\u3002', add1111: true },
    { id: 'kraken', type: 'field', maps: ['ship_grave'], n: '\u5927\u738b\u70cf\u8cca', proto: '\u96b1\u85cf\u7684\u534a\u9b5a\u4eba', minion: '\u60e1\u9748', race: '\u6c34\u751f\u7269', e: 'water', mech: ['root', 'adds'], lore: '\u8239\u8236\u4e4b\u5893\u4e0b\u7684\u5927\u738b\u70cf\u8cca\uff0c\u89f8\u624b\u628a\u6c89\u8239\u4e00\u8258\u4e00\u8258\u62d6\u9032\u6d77\u5e95\u3002', add1111: true },
  ];
  var MECH_N = { summon: '\u53ec\u559a', enrage: '\u72c2\u66b4', quake: '\u9707\u5730', regen: '\u518d\u751f', shieldM: '\u9b54\u6cd5\u5c4f\u969c', shieldP: '\u7269\u7406\u5c4f\u969c', root: '\u7e8f\u7e5e', block: '\u683c\u64cb', ambush: '\u4f0f\u64ca', adds: '\u8b77\u885b', steal: '\u5077\u7aca', revive: '\u4e0d\u6563', poison: '\u758a\u6bd2', invuln: '\u9041\u5f62', curse: '\u8a5b\u5492' };
  var MECH_D = {
    summon: '\u6bcf 45 \u79d2\uff0c\u624b\u4e0b\u5c11\u65bc 2 \u540d\u6642\u53eb 2 \u540d', enrage: 'HP 30% \u4ee5\u4e0b\uff1a\u653b\u64ca\u901f\u5ea6 ×1.5\u3001\u9020\u6210\u7684\u50b7\u5bb3 ×1.3', quake: '\u6bcf 30 \u79d2\u5168\u968a\u53d7\u5230\u6700\u5927 HP 6% \u7684\u50b7\u5bb3', regen: '\u6bcf 10 \u79d2\u56de\u5fa9\u6700\u5927 HP 2%',
    shieldM: '\u6bcf 40 \u79d2\u5f35\u958b 6 \u79d2\uff1a\u9b54\u6cd5\u50b7\u5bb3\u7121\u6548', shieldP: '\u6bcf 40 \u79d2\u5f35\u958b 6 \u79d2\uff1a\u7269\u7406\u50b7\u5bb3\u7121\u6548', root: '\u6bcf 25 \u79d2\u8b93\u968a\u4f0d\u88e1\u4e00\u500b\u4eba\u6688\u7729 3 \u79d2', block: '\u4e00\u822c\u653b\u64ca\u6253\u7260\u6642 50% \u88ab\u683c\u64cb\uff08\u50b7\u5bb3\u6e1b\u534a\uff09',
    ambush: '\u6bcf 25 \u79d2\u6d88\u5931 3 \u79d2\uff0c\u63a5\u8457\u5c0d\u4e00\u540d\u968a\u54e1\u9020\u6210\u6700\u5927 HP 30% \u7684\u50b7\u5bb3', adds: '\u624b\u4e0b\u9084\u6d3b\u8457\u6642\uff0c\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%', steal: '\u6bcf 60 \u79d2\u5077\u8d70\u4f60\u8eab\u4e0a 2% \u7684\u91d1\u5e63\uff08\u6700\u591a 100 \u842c\uff09\uff0c\u6253\u5012\u7260\u5168\u90e8\u62ff\u56de',
    revive: '\u7b2c\u4e00\u6b21\u5012\u4e0b\u6642\u4ee5 30% HP \u7ad9\u8d77\u4f86', poison: '\u6bcf 10 \u79d2\u5168\u968a\u758a 1 \u5c64\u6bd2\uff08\u6bcf\u5c64\u6bcf\u79d2\u6700\u5927 HP 0.3%\uff0c\u6700\u591a 10 \u5c64\uff09\uff0c\u6253\u5012\u7260\u5c31\u89e3\u9664', invuln: '\u6bcf 30 \u79d2\u9041\u5f62 3 \u79d2\uff0c\u671f\u9593\u4e0d\u53d7\u50b7\u5bb3', curse: '\u6bcf 20 \u79d2\u5168\u968a\u53d7\u5230\u6700\u5927 HP 8% \u7684\u50b7\u5bb3'
  };

  
  var protoOf = function (n) { var hit = null; for (var k in DB.mobs) if (DB.mobs[k] && DB.mobs[k].n === n) { hit = k; if (!DB.mobs[k].afkTtmi) break; } return hit; };
  var mobIdByName = function (n) { for (var k in DB.mobs) if (DB.mobs[k] && DB.mobs[k].n === n && !DB.mobs[k].boss) return k; return null; };
  var BADGE = 'afk_mb_badge', BYMAP = {}, BY = {};
  L.addItem(BADGE, { n: '\u738b\u4e4b\u5fbd\u7ae0', type: 'misc', c: 'text-amber-300', img: 'assets/icons/items/\u6cd5\u4ee4\u8ecd\u738b\u5fbd\u5370.png', p: 0, noSell: true,
    d: '\u6253\u5012\u5730\u5716\u738b\u3001\u526f\u672c\u738b\u5f97\u5230\u7684\u5fbd\u7ae0\u3002\u5728\u300c\u6536\u85cf \u2192 \u602a\u7269\u300d\u5361\u7247\u6536\u96c6\u518a\u7684\u738b\u8005\u5206\u9801\u53ef\u4ee5\u63db\u5361\u7247\uff1a30 \u500b\u63db\u666e\u5361\u3001300 \u500b\u63db\u9280\u5361\uff08\u53ea\u80fd\u63db\u6253\u5012\u904e\u7684\u738b\uff09\u3002' });
  
  var GETG = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
  var ownArt = function (b) {
    try {
      var names = GETG('MOB_ANIM_NAMES'), alias = GETG('MOB_ANIM_ALIAS'); if (!names) return;
      names.add(b.n); names.add(b.n + '\uff08\u88c2\u7e2b\uff09');
      if (alias) { delete alias[b.n]; alias[b.n + '\uff08\u88c2\u7e2b\uff09'] = b.n; }
      var pk = protoOf(b.proto); if (pk && DB.mobs[pk] && DB.mobs[pk].img && !DB.mobs[b.mobId].img) DB.mobs[b.mobId].img = DB.mobs[pk].img;   
    } catch (e) {}
  };
  K.forEach(function (b) {
    b.mobId = 'afk_mb_' + b.id;
    var pk = protoOf(b.proto), base = pk ? JSON.parse(JSON.stringify(DB.mobs[pk])) : {};
    ['n', 'afkTtmi', 'hard', 'img', 'boss', 'mag', 'mag2', 'mag3', 'transformTo'].forEach(function (k) { delete base[k]; });
    L.addMob(b.mobId, Object.assign(base, { s: 'L', beh: '\u4e3b\u52d5', lv: REF }, { n: b.n, boss: true, race: b.race, e: b.e, hp: 30000, ac: -65, mr: 90, exp: 5000, goldMin: 3000, goldMax: 7000,
      atkSpd: 1.6, dmg: [3, 40], db: 40, hit: 80, afkMb: b.id,
      mag: { skn: b.n.split(' ').pop() + '\u7684\u91cd\u64ca', cd: 70, chance: 0.4, dmg: [4, 60], db: 80, ele: b.e, alwaysHit: true } }));
    ownArt(b);
    try { if (typeof MOB_DROPS !== 'undefined' && !MOB_DROPS[b.n] && MOB_DROPS[b.proto]) MOB_DROPS[b.n] = MOB_DROPS[b.proto].filter(function (x) { return !(DB.items[x[0]] && DB.items[x[0]].questItem); }).map(function (x) { return x.slice(); }); } catch (e) {}
    b.maps.forEach(function (m) { BYMAP[m] = b; });
    BY[b.id] = b;
  });
  var mapMaxLv = function (id) { var ls = (DB.maps[id] || []).map(function (k) { return DB.mobs[k]; }).filter(function (m) { return m && !m.boss; }).map(function (m) { return Number(m.lv) || 1; }); return ls.length ? Math.max.apply(null, ls) : 30; };
  var scale = function (base, Lv, hpMult) {
    var k = Lv / REF, m = JSON.parse(JSON.stringify(base));
    m.lv = Lv; m.hp = Math.max(1, Math.round(base.hp * Math.pow(k, 2.5) * (hpMult || 1)));
    if (Array.isArray(base.dmg)) m.dmg = [base.dmg[0], Math.max(2, Math.round(base.dmg[1] * k))];
    m.db = Math.max(0, Math.round((base.db || 0) * Math.pow(k, 1.3))); m.hit = Math.round((base.hit || 0) * k); m.ac = Math.round((base.ac || 0) * k); m.mr = Math.round((base.mr || 0) * k);
    ['mag', 'mag2'].forEach(function (f) { var s = m[f]; if (!s) return; if (Array.isArray(s.dmg)) { s.dmg = [s.dmg[0], Math.max(2, Math.round(s.dmg[1] * k))]; s.db = Math.round((s.db || 0) * Math.pow(k, 1.3)); } });
    m.exp = Math.round((base.exp || 0) * k * k * 3); m.goldMin = Math.round((base.goldMin || 0) * k * 3); m.goldMax = Math.round((base.goldMax || 0) * k * 3);
    return m;
  };
  var allyCount = function () { var p = P(); return p ? (p.allies || []).filter(Boolean).length : 0; };

  
  var act = null;
  var store = function () { var p = P(); if (!p) return { kills: {}, next: {}, stats: {} }; var s = p.afkMb && typeof p.afkMb === 'object' ? p.afkMb : (p.afkMb = {}); s.kills = s.kills || {}; s.next = s.next || {}; s.stats = s.stats || {}; return s; };
  var stat = function (id) { var s = store().stats; return s[id] || (s[id] = { met: 0, kills: 0 }); };
  var classic = function () { var p = P(); return !!(p && p.classicMode); };
  var busy = function () {
    try { if (W.__afkWorldEvents && W.__afkWorldEvents.active && W.__afkWorldEvents.active()) return true; } catch (e) {}
    try { if (W.__afkRegionBoss && W.__afkRegionBoss.active && W.__afkRegionBoss.active()) return true; } catch (e) {}
    try { if (typeof W.__afkOfflineNow === 'function' && W.__afkOfflineNow()) return true; } catch (e) {}
    var s = S(); return !!(s.riftRun || s._afkFinal || s.antharas || s.prideClimb);
  };
  var onField = function (role) { return (mapState.mobs || []).map(function (m, i) { return [m, i]; }).filter(function (x) { var m = x[0]; return m && act && m._afkMb === act.id && !m._dead && m.curHp > 0 && (role === 'boss' ? m._mbBoss : role === 'minion' ? m._mbMinion : true); }); };
  
  var dreamUp = function () { try { return !!((W.__afkDreamHell && W.__afkDreamHell.on && W.__afkDreamHell.on()) || riftOn()); } catch (e) { return false; } };
  var has = function (k) { if (!dreamUp()) return false; return act && (BY[act.id].mech.indexOf(k) >= 0 || act.extra === k); };
  var ALL_MECH = ['summon', 'enrage', 'quake', 'regen', 'shieldM', 'shieldP', 'root', 'block', 'ambush', 'adds', 'poison', 'invuln', 'curse'];
  var riftOn = function () { try { return !!(W.__afkDimRiftOn && W.__afkDimRiftOn()); } catch (e) { return false; } };
  var slotFor = function () { var ms = mapState.mobs || [], i; for (i = 0; i < ms.length; i++) if (!ms[i] || ms[i]._dead) return i; for (i = 0; i < ms.length; i++) if (ms[i] && !ms[i].boss) return i; return -1; };
  var start = function (b, slot) {
    var idx = slot == null ? slotFor() : slot; if (idx < 0) return false;
    var Lv = Math.max(10, Math.min(130, mapMaxLv(mapState.current) + 5));
    var m = scale(DB.mobs[b.mobId], Lv, 1.5 * (1 + 0.15 * allyCount()));
    var rf = riftOn(); if (rf) { m.hp = Math.round(m.hp * 1.5); if (m.hit) m.hit = Math.round(m.hit * 4 / 3); }
    var mob = L.boss.place(idx, m, { mobId: b.mobId, _afkMb: b.id, _mbBoss: true, _mbL: Lv, _dimRift: rf });
    if (!mob) return false;
    var t = tk();
    act = { id: b.id, map: mapState.current, born: t, summonAt: t + 150, quakeAt: t + 300, regenAt: t + 100, shieldAt: t + 200, shieldKind: 0, rootAt: t + 250, ambushAt: t + 250, stealAt: t + 600, poisonAt: t + 100, invulnAt: t + 300, curseAt: t + 200, layers: 0, stolen: 0, revived: false, enraged: false };
    if (rf) { var pool = ALL_MECH.filter(function (k) { return b.mech.indexOf(k) < 0; }); act.extra = pool[Math.floor(Math.random() * pool.length)]; mob.n = mob.n + '\uff08\u88c2\u7e2b\uff09';
      try { if (typeof MOB_DROPS !== 'undefined' && MOB_DROPS[b.n]) MOB_DROPS[mob.n] = MOB_DROPS[b.n]; } catch (e) {} }   
    stat(b.id).met++;
    try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(mob); } catch (e) {}
    try { if (!S().ff) renderMobs(); } catch (e) {}
    sys('<span class="font-bold" style="color:#fcd34d;text-shadow:0 0 8px #000">\ud83d\udc51 ' + (b.type === 'field' ? '\u5730\u5716\u738b' : '\u526f\u672c\u738b') + '\u300c' + esc(b.n) + '\u300d\u51fa\u73fe\u4e86\uff01</span><span class="text-slate-300">\uff08Lv' + Lv + (dreamUp() ? '\uff0c' + b.mech.concat(act.extra ? [act.extra] : []).map(function (k) { return MECH_N[k]; }).join('\u3001') + (act.extra ? '\uff1b\u6b21\u5143\u88c2\u7e2b\uff1a\u591a\u4e86\u4e00\u7a2e\u6a5f\u5236' : '') : '') + '\uff09</span>');
    return true;
  };
  var giveBack = function () { var p = P(); if (p && act && act.stolen > 0) { p.gold = (Number(p.gold) || 0) + act.stolen; sys('<span class="text-amber-200">\u62ff\u56de\u88ab\u5077\u8d70\u7684\u91d1\u5e63 ' + act.stolen.toLocaleString() + '\u3002</span>'); act.stolen = 0; } };
  var end = function (why) {
    if (!act) return;
    var b = BY[act.id];
    onField().forEach(function (x) { if (why !== 'kill' || !x[0]._mbBoss) mapState.mobs[x[1]] = null; });
    try { if (!S().ff) renderMobs(); } catch (e) {}
    if (why === 'kill') giveBack();
    if (why === 'leave') { sys('<span style="color:#fcd34d">\ud83d\udc51 ' + esc(b.n) + ' \u56de\u5230\u4e86\u5de2\u7a74\u3002</span>'); if (late(b)) lateRec().lucky[b.id] = 1; else store().kills[b.id] = KILLS; }
    if (why === 'time') sys('<span style="color:#fcd34d">\ud83d\udc51 ' + esc(b.n) + ' \u4e0d\u518d\u7406\u6703\u4f60\u5011\uff0c\u56de\u5230\u4e86\u5de2\u7a74\u3002</span>');
    act = null;
  };

  
  
  var lateRec = function () { var s = store(); s.life = s.life || {}; s.roll = s.roll || {}; s.lucky = s.lucky || {}; return s; };
  var late = function (b) { return (lateRec().life[b.id] || 0) >= LATE_KILLS; };
  var countKill = function (m) {
    if (!m || m.boss || m._afkMb || classic()) return;
    var b = BYMAP[mapState.current]; if (!b) return;
    var s = lateRec();
    if (late(b)) {
      if (!act && !s.lucky[b.id]) { s.roll[b.id] = (s.roll[b.id] || 0) + 1; if (s.roll[b.id] >= ROLL_EVERY) { s.roll[b.id] = 0; if (Math.random() < ROLL_RATE[b.type]) s.lucky[b.id] = 1; } }
      s.life[b.id] = (s.life[b.id] || 0) + 1;
      return;
    }
    s.life[b.id] = (s.life[b.id] || 0) + 1;
    s.kills[b.id] = Math.min(KILLS, (s.kills[b.id] || 0) + 1);
  };
  var tryStart = function () {
    if (act || classic() || busy()) return;
    var p = P(); if (!p || p.dead) return;
    var b = BYMAP[mapState.current]; if (!b) return;
    var s = lateRec();
    if (late(b)) { if (s.lucky[b.id] && start(b)) s.lucky[b.id] = 0; return; }
    if ((s.kills[b.id] || 0) >= KILLS && start(b)) s.kills[b.id] = 0;
  };

  
  var party = function () { return L.boss.party().filter(function (x) { return x && !x.dead && !x._downed; }); };
  var mhpOf = function (x) { return x === P() ? (x.mhp || 1) : (x.mhp || x.curHp || 1); };
  var stun = function (x, ticks) { try { var B = W.AFK_RELIC_DEFENSE_BRIDGE; if (B && B.setStatus) B.setStatus(x, 'stun', ticks, null); else if (x.statuses) x.statuses.stun = ticks; } catch (e) {} };
  var skills = function (m) {
    var t = tk(), b = BY[act.id];
    if (L.boss.halted(m)) { ['summonAt', 'quakeAt', 'regenAt', 'shieldAt', 'rootAt', 'ambushAt', 'stealAt', 'poisonAt', 'invulnAt', 'curseAt'].forEach(function (k) { act[k]++; }); return; }
    if (has('enrage') && !act.enraged && m.curHp <= m.hp * 0.3) { act.enraged = true; m._mbEnraged = true; m.atkSpd = Math.max(0.3, (Number(m.atkSpd) || 1.6) / 1.5); clog('<span class="font-bold" style="color:#f87171">\u3010\u72c2\u66b4\u3011</span>' + esc(m.n) + ' \u6012\u543c\u8d77\u4f86\u2014\u2014\u653b\u64ca\u901f\u5ea6 ×1.5\u3001\u50b7\u5bb3 ×1.3\uff01'); }
    if (has('summon') && t >= act.summonAt) { act.summonAt = t + 450; var mid = mobIdByName(b.minion); if (mid && onField('minion').length < 2) { var n = L.boss.summon(mid, 2, { _afkMb: act.id, _mbMinion: true }); if (n) clog('<span class="font-bold" style="color:#fcd34d">\u3010\u53ec\u559a\u3011</span>' + esc(m.n) + ' \u53eb\u4f86\u4e86 ' + n + ' \u540d' + esc(b.minion) + '\u3002'); } }
    if (has('quake') && t >= act.quakeAt) { act.quakeAt = t + 300; party().forEach(function (x) { L.boss.hurt(x, mhpOf(x) * 0.06, true, m); }); clog('<span class="font-bold" style="color:#fb923c">\u3010\u9707\u5730\u3011</span>' + esc(m.n) + '\u2014\u2014\u5168\u968a\u53d7\u5230\u6700\u5927 HP 6% \u7684\u50b7\u5bb3\u3002'); }
    if (has('curse') && t >= act.curseAt) { act.curseAt = t + 200; party().forEach(function (x) { L.boss.hurt(x, mhpOf(x) * 0.08, true, m); }); clog('<span class="font-bold" style="color:#c084fc">\u3010\u8a5b\u5492\u3011</span>' + esc(m.n) + '\u2014\u2014\u5168\u968a\u53d7\u5230\u6700\u5927 HP 8% \u7684\u50b7\u5bb3\u3002'); }
    if (has('regen') && t >= act.regenAt) { act.regenAt = t + 100; if (m.curHp < m.hp) m.curHp = Math.min(m.hp, m.curHp + Math.ceil(m.hp * 0.02)); }
    if ((has('shieldM') || has('shieldP')) && t >= act.shieldAt) {
      act.shieldAt = t + 400; var kinds = ['shieldM', 'shieldP'].filter(has), k = kinds[act.shieldKind++ % kinds.length], magic = k === 'shieldM';
      m._reflectWall = { kind: magic ? 'magic' : 'phys', until: t + 60, block: true, afkRb: true };
      clog('<span class="font-bold" style="color:#a78bfa">\u3010' + MECH_N[k] + '\u3011</span>' + esc(m.n) + ' \u5f35\u958b\u4e86' + MECH_N[k] + '\u2014\u20146 \u79d2\u5167' + (magic ? '\u9b54\u6cd5' : '\u7269\u7406') + '\u50b7\u5bb3\u7121\u6548\u3002');
    }
    if (has('root') && t >= act.rootAt) { act.rootAt = t + 250; var ps = party(), v = ps[Math.floor(Math.random() * ps.length)]; if (v) { stun(v, 30); clog('<span class="font-bold" style="color:#86efac">\u3010\u7e8f\u7e5e\u3011</span>' + esc(m.n) + ' \u56f0\u4f4f\u4e86 ' + esc(v === P() ? '\u4f60' : (v._allyName || '\u50ad\u5175')) + '\uff083 \u79d2\uff09\u3002'); } }
    if (has('ambush')) {
      if (!act.hideUntil && t >= act.ambushAt) { act.hideUntil = t + 30; clog('<span class="font-bold" style="color:#94a3b8">\u3010\u4f0f\u64ca\u3011</span>' + esc(m.n) + ' \u6d88\u5931\u4e86\u2026\u2026'); }
      else if (act.hideUntil && t >= act.hideUntil) { act.hideUntil = 0; act.ambushAt = t + 250; var ps2 = party(), v2 = ps2[Math.floor(Math.random() * ps2.length)]; if (v2) { L.boss.hurt(v2, mhpOf(v2) * 0.3, true, m); clog('<span class="font-bold" style="color:#f87171">\u3010\u4f0f\u64ca\u3011</span>' + esc(m.n) + ' \u5f9e\u80cc\u5f8c\u51fa\u624b\u2014\u2014' + esc(v2 === P() ? '\u4f60' : (v2._allyName || '\u50ad\u5175')) + ' \u53d7\u5230\u6700\u5927 HP 30% \u7684\u50b7\u5bb3\uff01'); } }
    }
    if (has('steal') && t >= act.stealAt) { act.stealAt = t + 600; var p = P(), g = Math.min(1000000, Math.floor((Number(p.gold) || 0) * 0.02)); if (g > 0) { p.gold -= g; act.stolen += g; clog('<span class="font-bold" style="color:#fcd34d">\u3010\u5077\u7aca\u3011</span>' + esc(m.n) + ' \u6478\u8d70\u4e86 ' + g.toLocaleString() + ' \u91d1\u5e63\uff08\u6253\u5012\u7260\u5c31\u62ff\u5f97\u56de\u4f86\uff09\u3002'); } }
    if (has('poison')) {
      if (t >= act.poisonAt) { act.poisonAt = t + 100; act.layers = Math.min(10, act.layers + 1); }
      if (act.layers && t % 10 === 0) party().forEach(function (x) { L.boss.hurt(x, mhpOf(x) * 0.003 * act.layers, true, m); });
    }
    if (has('invuln') && t >= act.invulnAt) { act.invulnAt = t + 300; act.invulnUntil = t + 30; clog('<span class="font-bold" style="color:#94a3b8">\u3010\u9041\u5f62\u3011</span>' + esc(m.n) + ' \u9041\u5f62\u4e86\u2014\u20143 \u79d2\u5167\u4e0d\u53d7\u50b7\u5bb3\u3002'); }
  };
  var step = function () {
    if (!act) { if (tk() % 10 === 0) tryStart(); return; }
    if (mapState.current !== act.map) { end('leave'); return; }
    var bb = onField('boss')[0]; if (!bb) { end('leave'); return; }
    if (tk() - act.born > DUR_MAX) { end('time'); return; }
    skills(bb[0]);
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var t0 = tk(), r = oTick.apply(this, arguments); if (tk() !== t0) { try { step(); } catch (e) { console.warn('[AFK-mapboss] tick', e); } } return r; };
  }
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) { return mob && mob._mbEnraged && mob._afkMb ? 1.3 : 1; });
  
  var hooked = false;
  var hookDamage = function () {
    var C = W.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function') return hooked;
    var o = C.damage; hooked = true;
    C.damage = function (actor, target, amount, opt) {
      try {
        if (target && target._mbBoss && act && target._afkMb === act.id && amount > 0) {
          var t = tk();
          if ((act.invulnUntil || 0) > t || (act.hideUntil || 0) > t) amount = 1;
          else {
            if (has('block') && opt && opt.packet && Math.random() < 0.5) amount = amount * 0.5;
            if (has('adds') && onField('minion').length) amount = amount * 0.5;
          }
        }
      } catch (e) {}
      return o.call(this, actor, target, Math.max(1, Math.floor(amount)), opt);
    };
    return true;
  };
  if (!hookDamage()) { try { document.addEventListener('DOMContentLoaded', hookDamage); } catch (e) {} }
  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mapState.mobs ? mapState.mobs[idx] : null, wasDead = !!(m && m._dead);
      if (m && !wasDead && m._mbBoss && act && m._afkMb === act.id && has('revive') && !act.revived) {
        act.revived = true; m.curHp = Math.ceil(m.hp * 0.3);
        clog('<span class="font-bold" style="color:#fcd34d">\u3010\u4e0d\u6563\u3011</span>' + esc(m.n) + ' \u53c8\u7ad9\u4e86\u8d77\u4f86\uff01'); return;
      }
      var r = oKill.apply(this, arguments);
      try {
        if (m && !wasDead) countKill(m);
        if (m && m._dead && m._mbBoss && !m._mbPaid && act && m._afkMb === act.id) {
          m._mbPaid = true; var b = BY[act.id];
          gainItem(BADGE, 1, true, true); stat(act.id).kills++;
          sys('<span class="font-bold" style="color:#fcd34d">\ud83d\udc51 ' + esc(b.n) + ' \u5012\u4e0b\u4e86\uff01</span>' + '<span class="text-amber-300">\u5f97\u5230 \u738b\u4e4b\u5fbd\u7ae0 ×1</span>');
          try { if (W.__afkBossCardKill) W.__afkBossCardKill(b, m); } catch (e2) {}   
          try { if (b && b.type === 'dungeon' && W.__afkSunExp) W.__afkSunExp('mb'); } catch (e3) {}   
          end('kill');
        }
      } catch (e) { console.warn('[AFK-mapboss] kill', e); }
      return r;
    };
  }

  (W.LineageAbsoluteDamageGates=W.LineageAbsoluteDamageGates||[]).push(function(a,t,n){return t&&t._mbBoss&&act&&t._afkMb===act.id&&((act.invulnUntil||0)>tk()||(act.hideUntil||0)>tk())?0:n;});
  
  var scaledFor = function (mobId) {
    var b = null; K.some(function (x) { if (x.mobId === mobId) { b = x; return true; } return false; });
    if (!b || !DB.mobs[mobId]) return null;
    var lv = 0; (b.maps || []).forEach(function (mp) { lv = Math.max(lv, mapMaxLv(mp)); });
    return scale(DB.mobs[mobId], Math.max(10, Math.min(130, (lv || REF) + 5)), 1.5);
  };
  W.__afkMapBoss = { scaledFor: scaledFor, LIST: K, BY: BY, BYMAP: BYMAP, MECH_N: MECH_N, MECH_D: MECH_D, KILLS: KILLS, spawnAt: function (id,slot) { return !!(!act && BY[id] && start(BY[id],slot)); }, active: function () { return act; }, store: store, stats: stat, start: function (id) { var b = BY[id]; return b ? start(b) : false; }, end: end, step: step };
  try { console.log('[AFK-mapboss] \u5df2\u8f09\u5165\uff1a\u5730\u5716\u738b ' + K.filter(function (x) { return x.type === 'field'; }).length + ' \u96bb\u3001\u526f\u672c\u738b ' + K.filter(function (x) { return x.type === 'dungeon'; }).length + ' \u96bb'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-mapboss.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'bosscard', name: '\u738b\u8005\u5361\u518a', group: '\u904a\u6232\u5167\u5bb9', desc: '\u5361\u7247\u6536\u96c6\u518a\u591a\u5169\u500b\u5206\u9801\u300c\u738b\u8005\u30fb\u91ce\u5916\u300d\u300c\u738b\u8005\u30fb\u5730\u76e3\u300d\uff0c\u6536\u9304\u5730\u5716\u738b\u3001\u526f\u672c\u738b\uff08\u6536\u85cf \u2192 \u602a\u7269\uff09\u3002', def: true });
  if (T && T.enabled && !T.enabled('bosscard')) return;
  var MB = W.__afkMapBoss;
  if (!MB || typeof DB === 'undefined' || !DB.items) return;

  var KEY = 'lineage_bosscard_v1', BADGE = 'afk_mb_badge';
  var TIERS = [
    { t: 1, k: 'p', n: '\u666e\u5361', col: 'c-card-common', img: 'assets/icons/items/\u666e\u5361.png', pts: 1, rate: 0.05, price: 100 },
    { t: 2, k: 's', n: '\u9280\u5361', col: 'c-card-silver', img: 'assets/icons/items/\u9280\u5361.png', pts: 10, rate: 0.01, price: 1000 },
    { t: 3, k: 'g', n: '\u91d1\u5361', col: 'c-card-gold', img: 'assets/icons/items/\u91d1\u5361.png', pts: 100, rate: 0.001, price: 10000 },
    { t: 4, k: 'w', n: '\u767d\u91d1\u5361', col: 'c-card-plat', img: 'assets/icons/items/\u767d\u91d1\u5361.png', pts: 1000, rate: 0.0002, price: 100000 },
    { t: 5, k: 'd', n: '\u947d\u77f3\u5361', col: 'c-card-diamond', img: 'assets/icons/items/\u947d\u77f3\u5361.png', pts: 10000, rate: 0.00005, price: 1000000 }
  ];
  var TABS = [
    { k: 'field', n: '\u91ce\u5916', stat: '\u5c0d\u982d\u76ee\u9020\u6210\u7684\u50b7\u5bb3', vals: [1, 2, 3, 4, 5], sign: '+' },
    { k: 'dungeon', n: '\u5730\u76e3', stat: '\u53d7\u5230\u982d\u76ee\u7684\u50b7\u5bb3', vals: [1, 2, 3, 4, 5], sign: '\u2212' }
  ];
  var EX = [{ t: 1, cost: 30 }, { t: 2, cost: 300 }];
  var LIST = MB.LIST.slice();
  var BY = {}; LIST.forEach(function (b) { BY[b.id] = b; });
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var classic = function () { var p = P(); return !!(p && (p.classicMode || p.traditionalMode)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { logSys(h); } catch (e) {} };
  var cid = function (code, t) { return 'bcard_' + TIERS[t - 1].k + '_' + code; };

  
  var cache = null;
  var load = function () {
    if (cache) return cache;
    var d = null; try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!d || typeof d !== 'object') d = {};
    d.s = d.s || {}; d.x = d.x || {}; d.k = d.k || {}; d.pts = Number(d.pts) || 0;
    return (cache = d);
  };
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(load())); } catch (e) {} };
  W.addEventListener('storage', function (e) { if (e.key === KEY) cache = null; });
  var score = function (code) { return Math.min(100, Number(load().s[code]) || 0); };
  var tierOf = function (code) { var s = score(code), x = Number(load().x[code]) || 0; var t = s >= 100 ? 3 : s >= 10 ? 2 : s >= 1 ? 1 : 0; return Math.max(t, x); };
  var tabTier = function (k) { var m = 5, any = false; LIST.forEach(function (b) { if (b.type !== k) return; any = true; m = Math.min(m, tierOf(b.id)); }); return any ? m : 0; };
  var allGold = function () { return LIST.every(function (b) { return b.type === 'nz' || tierOf(b.id) >= 3; }); };   
  var bonus = function () {
    var out = 0, inn = 0, f = tabTier('field'), d = tabTier('dungeon');
    if (f > 0) out += TABS[0].vals[f - 1]; if (d > 0) inn += TABS[1].vals[d - 1];
    if (TABS[2]) { var z = tabTier('nz'); if (z > 0) out += TABS[2].vals[z - 1]; }   
    if (allGold()) out += 2;
    return { out: out / 100, inn: inn / 100 };
  };
  var BON = { out: 0, inn: 0 };
  var refresh = function () { BON = bonus(); };

  
  var css = document.createElement('style');
  css.textContent = '.c-card-plat{color:#e2e8f0;text-shadow:0 0 7px #94a3b8}.c-card-diamond{color:#67e8f9;text-shadow:0 0 8px #06b6d4}'
    + '.afk-bcw .bc-h{font-size:26px;font-weight:700;color:#fbbf24}.afk-bcw .bc-h small{font-size:15px;color:#94a3b8;font-weight:400;margin-left:10px}'
    + '.afk-bcw .bc-line{margin:8px 0;color:#e2e8f0;font-size:15px;line-height:1.7}.afk-bcw .bc-line b.ok{color:#fde68a}.afk-bcw .bc-line .dim{color:#64748b}'
    + '.afk-bcw .bc-grid{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:12px}'
    + '.afk-bcw .bc-card{position:relative;width:136px;border:1px solid #334155;border-radius:8px;background:rgba(30,41,59,.7);padding:8px;text-align:center;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}'
    + '.afk-bcw .bc-card.t1{border-color:#a8a29e}.afk-bcw .bc-card.t2{border-color:#cbd5e1}.afk-bcw .bc-card.t3{border-color:#f59e0b;box-shadow:0 0 8px rgba(245,158,11,.4)}'
    + '.afk-bcw .bc-card.t4{border-color:#e2e8f0;box-shadow:0 0 10px rgba(226,232,240,.5)}.afk-bcw .bc-card.t5{border-color:#67e8f9;box-shadow:0 0 12px rgba(6,182,212,.6)}'
    + '.afk-bcw .bc-card.sel{outline:3px solid #fbbf24}.afk-bcw .bc-pic{background:radial-gradient(#57534e,#1c1917);border-radius:6px}.afk-bcw .bc-card img{display:block;width:100%;height:120px;object-fit:contain}'
    + '.afk-bcw .bc-pic.mob{background:none;width:64px;height:64px;margin-top:14px;display:flex;align-items:center;justify-content:center}.afk-bcw .bc-pic.mob>*{transform:scale(.68);transform-origin:center bottom}.afk-bcw .bc-pic.mob img{width:64px;height:64px;object-fit:contain}'
    + '.afk-bcw .bc-card img.sil{filter:brightness(0) invert(.42) opacity(.9)}.afk-bcw .bc-nm{font-size:14px;font-weight:700;color:#fff;line-height:1.3}.afk-bcw .bc-sub{font-size:11px;color:#94a3b8;line-height:1.35}.afk-bcw .bc-card .bc-bar{width:100%}'
    + '.afk-bcw .bc-tag{position:absolute;top:4px;left:4px;font-size:10px;padding:0 4px;border-radius:4px;background:rgba(0,0,0,.5);color:#cbd5e1}.afk-bcw .bc-tb{position:absolute;top:4px;right:4px;font-size:10px;padding:0 4px;border-radius:4px;background:rgba(0,0,0,.5);font-weight:700}'
    + '.afk-bcw .bc-tr{font-size:12px;margin-top:2px}.afk-bcw .bc-bar{height:4px;background:#292524;border-radius:2px;margin-top:3px;overflow:hidden}.afk-bcw .bc-bar i{display:block;height:100%;background:#f59e0b}'
    + '.afk-bcw .bc-det{margin-top:12px;padding:12px;border:1px solid #57534e;border-radius:10px;background:#1c1917;color:#e7e5e4;font-size:14px;line-height:1.7}'
    + '.afk-bcw .bc-det button{margin:6px 8px 0 0;padding:8px 14px;border-radius:6px;border:1px solid #b45309;background:#78350f;color:#fde68a;font-weight:700}.afk-bcw .bc-det button:disabled{opacity:.4}'
  css.textContent += '@media (max-width:640px){.afk-bcw .bc-card{width:31%}.afk-bcw .bc-nm{font-size:12px}.afk-bcw .bc-h{font-size:20px}}';
  document.head.appendChild(css);

  var typeN = function (b) { return b.type === 'field' ? '\u91ce\u5916' : b.type === 'nz' ? '\u65b0\u5730\u5340' : '\u5730\u76e3'; };
  var mkItems = function (b) {
    TIERS.forEach(function (x) {
      var id = cid(b.id, x.t);
      DB.items[id] = { n: b.n + ' \u7684' + x.n, type: 'misc', c: x.col, img: x.img, p: x.price, gachaWeight: 0, noTrade: false, bossCard: b.id, bossCardTier: x.t,
        d: '\u738b\u8005\u5361\u7247\uff08' + typeN(b) + '\u738b\uff09\u3002\u9019\u96bb\u738b\u5728\u5361\u7247\u6536\u96c6\u518a\u7684\u738b\u8005\u5206\u9801\u5df2\u7d93\u767b\u9304\u5230\u9019\u4e00\u968e\u4ee5\u4e0a\uff0c\u591a\u7684\u5361\u7559\u8457\u6536\u85cf\u6216\u8ce3\u6389\uff1b\u4e4b\u5f8c\u53ef\u4ee5\u62ff\u4f86\u514c\u63db\u9b54\u6cd5\u5a03\u5a03\u3002' };
    });
  };
  LIST.forEach(mkItems);
  
  var register = function (arr) {
    (arr || []).forEach(function (b) { if (!b || !b.id || BY[b.id]) return; LIST.push(b); BY[b.id] = b; mkItems(b); });
    if (!TABS.some(function (t) { return t.k === 'nz'; })) TABS.push({ k: 'nz', n: '\u65b0\u5730\u5340', stat: '\u5c0d\u982d\u76ee\u9020\u6210\u7684\u50b7\u5bb3', vals: [1, 2, 3, 4, 5], sign: '+' });
    refresh();
  };

  
  var acquire = function (code, t, n, why) {
    n = Math.max(1, n || 1); var b = BY[code], x = TIERS[t - 1], d = load(); if (!b || !x) return;
    var used = 0;
    if (t <= 3) {
      while (used < n && score(code) < 100) { d.s[code] = Math.min(100, score(code) + x.pts); used++; }
    } else if ((Number(d.x[code]) || 0) < t) { d.x[code] = t; used = 1; }
    if (used) {
      d.pts += used * x.pts; save(); refresh();
      sys('<span class="' + x.col + ' font-bold">\ud83c\udfb4 \u5361\u7247\u6536\u96c6\u518a\uff08\u738b\u8005\uff09\u767b\u9304\u4e86\u300c' + esc(b.n) + '\u300d\uff08' + x.n + (used > 1 ? ' ×' + used : '') + '\uff09\uff01</span>' + (why ? '<span class="text-slate-400">\uff08' + why + '\uff09</span>' : ''));
      try { if (typeof calcStats === 'function') calcStats(); } catch (e) {}
    }
    if (n > used) { try { gainItem(cid(code, t), n - used, true, true); } catch (e) {} sys('<span class="' + x.col + '">\u5f97\u5230 ' + esc(b.n) + ' \u7684' + x.n + ' ×' + (n - used) + '</span>'); }
    if (isOpen()) render();
  };

  
  var rnd = function () { return Math.random(); };
  var dreamOn = function () { try { return !!(W.__afkDreamHell && W.__afkDreamHell.on && W.__afkDreamHell.on()); } catch (e) { return false; } };
  var riftOn = function () { try { return !!(typeof W.__afkDimRiftOn === 'function' && W.__afkDimRiftOn()); } catch (e) { return false; } };
  var partyN = function () { var p = P(); var n = 1 + ((p && p.allies) || []).filter(function (a) { return a && a.enSeed && !a._downed; }).length; return Math.min(8, n); };
  W.__afkBossCardKill = function (b, m, kills, sample, report) {
    if (!b || classic()) return;
    var d = load(); if (!d.k[b.id]) { d.k[b.id] = 1; save(); }
    var mult = partyN() * (W.__afkSoulCardMult ? W.__afkSoulCardMult(m) : 1), rift = riftOn() || !!(m && m._dimRift), dream = dreamOn() && !rift;
    var remaining = kills == null ? 1 : kills;
    for (var i = TIERS.length - 1; i >= 0 && remaining > 0; i--) {
      var x = TIERS[i];
      if (x.t === 4 && !dream) continue;
      if (x.t === 5 && !rift) continue;
      var count = sample ? sample(remaining,x.rate*mult) : Number(rnd() < x.rate*mult);
      if (!count) continue;
      acquire(b.id, x.t, count, '\u6253\u5012\u6389\u843d');
      if (report) report(cid(b.id,x.t),count);
      remaining -= count;
    }
    if (isOpen()) render();
  };

  
  var hookOut = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.__afkBossCard) return;
    var o = C.damage;
    C.damage = function (actor, target, amount) {
      var r = o.apply(this, arguments);
      try { if (r > 0 && BON.out > 0 && target && target.boss && actor && actor.cls && !classic()) r = Math.max(1, Math.floor(r * (1 + BON.out))); } catch (e) {}
      return r;
    };
    C.__afkBossCard = true;
  };
  hookOut(); W.addEventListener('load', hookOut);
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) { return (mob && mob.boss && BON.inn > 0 && !classic()) ? 1 - BON.inn : 1; });

  
  var badges = function () { try { var p = P(); return (p.inv || []).reduce(function (s, it) { return s + (it && it.id === BADGE ? (Number(it.cnt) || 1) : 0); }, 0); } catch (e) { return 0; } };
  var spendBadges = function (n) {
    var p = P(); if (!p || badges() < n) return false;
    var left = n;
    for (var i = 0; i < p.inv.length && left > 0; i++) {
      var it = p.inv[i]; if (!it || it.id !== BADGE) continue;
      var c = Number(it.cnt) || 1, use = Math.min(c, left); left -= use;
      if (c - use > 0) it.cnt = c - use; else { p.inv.splice(i, 1); i--; }
    }
    return left === 0;
  };
  var exchange = function (code, t) {
    var b = BY[code], e = EX.filter(function (x) { return x.t === t; })[0];
    if (!b || !e || classic()) return;
    if (!load().k[code]) { sys('<span class="text-red-300">\u9084\u6c92\u6253\u5012\u904e\u300c' + esc(b.n) + '\u300d\uff0c\u4e0d\u80fd\u514c\u63db\u7260\u7684\u5361\u3002</span>'); return; }
    if (!spendBadges(e.cost)) { sys('<span class="text-red-300">\u738b\u4e4b\u5fbd\u7ae0\u4e0d\u5920\uff08\u8981 ' + e.cost + ' \u500b\uff09\u3002</span>'); return; }
    acquire(code, t, 1, '\u738b\u4e4b\u5fbd\u7ae0 ×' + e.cost + ' \u514c\u63db');
    try { if (typeof saveGame === 'function') saveGame(); if (typeof renderTabs === 'function') renderTabs(true); } catch (x) {}
    render();
  };

  
  var ui = { sel: null };
  var curTab = function () { try { var r = String((0, eval)('_cardBookRegion') || ''); if (r.indexOf('boss_') !== 0) return null; r = r.slice(5); return TABS.some(function (t) { return t.k === r; }) ? r : null; } catch (e) { return null; } };
  var isOpen = function () { var el = document.getElementById('card-book'); return !!(el && !el.classList.contains('hidden') && curTab()); };
  
  var mobPic = function (b, seen) {
    var portrait = b.card || ('assets/bosscard/' + b.id + '.png');
    try {
      var mob = (typeof DB !== 'undefined' && DB.mobs[b.mobId]) || {};
      var mi = typeof mobStillImg === 'function' ? mobStillImg(b.n, mob.img, false) : { src: mob.img || portrait, fb: [] };
      mi = { src: mi.src, fb: (mi.fb || []).concat([portrait]) };
      if (typeof _codexMobThumbHtml === 'function') return _codexMobThumbHtml(b.n, mi, seen ? '' : ' sil');
      return '<img src="' + mi.src + '" alt=""' + (seen ? '' : ' class="sil"') + '>';
    } catch (e) { return '<img src="' + portrait + '" alt=""' + (seen ? '' : ' class="sil"') + '>'; }
  };
  var ELE = { earth: '\u5730', fire: '\u706b', water: '\u6c34', wind: '\u98a8' };
  var BMC = {};
  var bossMob = function (b) {   
    if (typeof DB === 'undefined' || !DB.mobs) return {};
    if (b.mobId && DB.mobs[b.mobId]) return DB.mobs[b.mobId];
    if (!(b.n in BMC)) { BMC[b.n] = null; for (var k in DB.mobs) if (DB.mobs[k] && DB.mobs[k].n === b.n) { BMC[b.n] = k; break; } }
    return (BMC[b.n] && DB.mobs[BMC[b.n]]) || {};
  };
  var subInfo = function (b, t) {   
    if (t < 1) return '';
    var mob = bossMob(b), q = function (v) { return v != null ? esc(String(v)) : '?'; };
    var s = '<div class="bc-sub bc-lv">Lv ' + q(mob.lv) + '</div>';
    if (t < 2) return s;
    s += '<div class="bc-sub">HP ' + (mob.hp != null ? esc(Number(mob.hp).toLocaleString()) : '?') + '\u30fb\u5c6c\u6027 ' + (ELE[b.e] || '\u7121') + '</div>' + (b.race ? '<div class="bc-sub">\u7a2e\u65cf ' + esc(b.race) + '</div>' : '');
    if (t >= 3) {
      s += '<div class="bc-sub">AC ' + q(mob.ac) + '\u30fbMR ' + q(mob.mr) + '</div>';
      var ms = (b.maps || []).map(mapName).slice(0, 3).join('\u3001'); if (ms) s += '<div class="bc-sub">\u51fa\u6c92\uff1a' + esc(ms) + '</div>';
    }
    return s;
  };
  var mapName = function (k) { try { return (typeof _cardMapName === 'function' && _cardMapName(k)) || k; } catch (e) { return k; } };
  var bodyHtml = function (tk) {
    var tab = TABS.filter(function (t) { return t.k === tk; })[0], list = LIST.filter(function (b) { return b.type === tk; });
    var cnt = [0, 0, 0, 0, 0]; list.forEach(function (b) { var t = tierOf(b.id); for (var i = 0; i < t; i++) cnt[i]++; });
    var tt = tabTier(tk), d = load();
    var h = '<div class="afk-bcw"><div class="bc-h">\u738b\u8005\u30fb' + tab.n + '<small>\u6536\u96c6 ' + TIERS.map(function (x, i) { return x.n.replace('\u5361', '') + cnt[i]; }).join(' / ') + '\u3000\u5171 ' + list.length + ' \u7a2e</small></div>';
    h += '<div class="bc-line">\u5b8c\u6210\u52a0\u6210\uff08\u53d6\u6700\u9ad8\uff09\uff1a' + TIERS.map(function (x, i) { var ok = tt >= x.t; return '<b class="' + (ok ? 'ok' : 'dim') + '">\u5168' + x.n + ' ' + tab.stat + ' ' + tab.sign + tab.vals[i] + '%' + (ok ? ' \u2713' : '') + '</b>'; }).join(' / ') + '</div>';
    h += '<div class="bc-line">79 \u96bb\u738b\u5168\u90e8\u91d1\u5361\u4ee5\u4e0a\uff1a<b class="' + (allGold() ? 'ok' : 'dim') + '">\u9054\u6210\u300c\u738b\u8005\u6536\u85cf\u5bb6\u300d\uff1a\u5c0d\u982d\u76ee\u9020\u6210\u7684\u50b7\u5bb3\u518d +2%' + (allGold() ? ' \u2713' : '') + '</b></div>';
    h += '<div class="bc-line">\u738b\u8005\u7a4d\u5206 <b class="ok">' + d.pts.toLocaleString() + '</b>\u3000·\u3000\u738b\u4e4b\u5fbd\u7ae0 <b class="ok">' + badges() + '</b> \u500b\uff0830 \u500b\u63db\u666e\u5361\u3001300 \u500b\u63db\u9280\u5361\uff0c\u53ea\u80fd\u63db\u6253\u5012\u904e\u7684\u738b\uff1b\u9ede\u5361\u7247\u514c\u63db\uff09</div>';
    h += '<div class="bc-grid">';
    list.forEach(function (b) {
      var t = tierOf(b.id), s = score(b.id), seen = t > 0 || !!d.k[b.id], x = TIERS[t - 1];
      h += '<div class="bc-card t' + t + (ui.sel === b.id ? ' sel' : '') + '" data-bc="' + b.id + '"><span class="bc-tag">' + typeN(b) + '</span>'
        + (x ? '<span class="bc-tb ' + x.col + '">' + x.n + '</span>' : '')
        + '<div class="bc-pic mob">' + mobPic(b, seen) + '</div>'
        + '<div class="bc-nm">' + (seen ? esc(b.n) : '\uff1f\uff1f\uff1f') + '</div>'
        + subInfo(b, t)
        + '<div class="bc-tr ' + (x ? x.col : 'text-slate-500') + '">' + (x ? x.n : (d.k[b.id] ? '\u5df2\u6253\u5012\u3001\u672a\u767b\u9304' : '\u672a\u9047\u898b')) + '</div>'
        + (t < 3 ? '<div class="bc-bar"><i style="width:' + s + '%"></i></div>' : '') + '</div>';
    });
    h += '</div>';
    var sb = ui.sel && BY[ui.sel];
    if (sb && sb.type === tk) {
      var st = tierOf(sb.id), killed = !!d.k[sb.id];
      h += '<div class="bc-det"><b style="color:#fbbf24;font-size:16px">' + esc(sb.n) + '</b>\u3000' + (st ? '<span class="' + TIERS[st - 1].col + '">' + TIERS[st - 1].n + '</span>' : '\u672a\u767b\u9304') + '\u3000\u7a4d\u5206 ' + score(sb.id) + '/100'
        + '<br>\u51fa\u6c92\uff1a' + (sb.where ? esc(sb.where) : sb.maps.map(mapName).map(esc).join('\u3001') + (sb.type === 'field' ? '\uff08\u5728\u90a3\u5f35\u5730\u5716\u6253\u5012\u4e00\u822c\u602a\u6703\u9047\u5230\uff09' : '\uff08\u5728\u90a3\u4e00\u5c64\u6253\u5012\u4e00\u822c\u602a\u6703\u9047\u5230\uff09'))
        + (killed ? '' : '<br><span style="color:#fca5a5">\u9084\u6c92\u6253\u5012\u904e\u9019\u96bb\u738b\uff0c\u6253\u5012\u4e00\u6b21\u5f8c\u624d\u80fd\u7528\u738b\u4e4b\u5fbd\u7ae0\u514c\u63db\u3002</span>')
        + '<br>' + EX.map(function (e) { var x = TIERS[e.t - 1]; return '<button type="button" data-ex="' + e.t + '"' + (killed && badges() >= e.cost ? '' : ' disabled') + '>\u738b\u4e4b\u5fbd\u7ae0 ×' + e.cost + ' \u2192 ' + x.n + '</button>'; }).join('')
        + '</div>';
    }
    return h + '</div>';
  };
  var render = function () { try { if (typeof renderCardBook === 'function') renderCardBook(); } catch (e) {} };
  var paint = function () {
    var tabHost = document.getElementById('card-book-tabs'), host = document.getElementById('card-book-body'); if (!tabHost || !host || classic()) return;
    var cur = curTab();
    TABS.forEach(function (t) {
      var tt = tabTier(t.k), on = cur === t.k;
      tabHost.insertAdjacentHTML('beforeend', '<button onclick="cardBookTab(\'boss_' + t.k + '\')" class="btn px-3 py-1.5 text-sm font-bold whitespace-nowrap ' + (on ? 'bg-amber-800 border-amber-500 text-amber-100' : 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700') + '">\ud83d\udc51 \u738b\u8005\u30fb' + t.n + (tt > 0 ? '<span class="' + TIERS[tt - 1].col + '"> \u25cf</span>' : '') + '</button>');
    });
    if (cur) { cache = null; refresh(); host.innerHTML = bodyHtml(cur); }
  };
  if (typeof W.renderCardBook === 'function') {
    var oRCB = W.renderCardBook;
    W.renderCardBook = function () { var r = oRCB.apply(this, arguments); try { paint(); } catch (e) { console.warn('[AFK-bosscard]', e); } return r; };
    try { (0, eval)('renderCardBook = window.renderCardBook'); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var host = document.getElementById('card-book-body'); if (!host || !curTab() || !host.contains(e.target)) return;
    var t = e.target;
    var ex = t.closest && t.closest('[data-ex]'); if (ex) { exchange(ui.sel, Number(ex.getAttribute('data-ex'))); return; }
    var c = t.closest && t.closest('[data-bc]'); if (c) { ui.sel = c.getAttribute('data-bc'); render(); var det = host.querySelector('.bc-det'); if (det && det.scrollIntoView) det.scrollIntoView({ block: 'nearest' }); }
  });
  var open = function () { try { (0, eval)("_cardBookRegion = 'boss_field'"); if (typeof openCardBook === 'function') openCardBook(); } catch (e) {} };
  var close = function () { try { if (typeof closeCardBook === 'function') closeCardBook(); } catch (e) {} };

  refresh();
  W.__afkBossCard = { register: register, TIERS: TIERS, TABS: TABS, EX: EX, LIST: LIST, open: open, close: close, acquire: acquire, exchange: exchange, tierOf: tierOf, score: score, tabTier: tabTier, bonus: function () { return BON; }, load: load, cid: cid };
})();

}catch(e){try{console.error("[pack] afk-bosscard.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
