 
;try{ 


(function () {
  'use strict';
  var W = window;
  var BASE = 'relic_genie_wishes';
  var POOL = ['hp60', 'mp30', 'md3', 'rd3', 'mdmg2', 'sp6', 'hpr10', 'mpr5', 'dr3', 'ac3', 'mr6', 'str1', 'dex1', 'int1', 'wis1', 'con1', 'cha1'];   
  var isGenie = function (it) { return !!(it && typeof it.id === 'string' && (it.id === BASE || it.id.indexOf(BASE + '~') === 0)); };
  var hash = function (s) { s = String(s || ''); var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  var rng = function (seed) { var t = seed >>> 0; return function () { t = (t + 0x6D2B79F5) | 0; var x = Math.imul(t ^ (t >>> 15), t | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; };
  var roll = function (it) {
    var r = rng(hash('geniewish|' + (it.uid || it.id))), pool = POOL.slice(), out = [];
    for (var k = 0; k < 3; k++) out.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
    return out;
  };
  var fix = function (it) {
    if (!isGenie(it)) return false;
    if (Array.isArray(it.gw) && it.gw.length) return false;
    if (!it.uid && typeof uid === 'function') it.uid = uid();
    it.gw = roll(it);
    return true;
  };
  var sweep = function () {
    var p = (typeof player !== 'undefined' && player) ? player : null; if (!p) return 0;
    var n = 0;
    (p.inv || []).forEach(function (it) { if (fix(it)) n++; });
    var eq = p.eq || {}; for (var k in eq) if (fix(eq[k])) n++;
    (p.allies || []).forEach(function (a) { if (!a) return; (a.inv || []).forEach(function (it) { if (fix(it)) n++; }); var e = a.eq || {}; for (var j in e) if (fix(e[j])) n++; });
    if (n) { try { if (typeof calcStats === 'function') calcStats(); } catch (e) {} }
    return n;
  };
  
  if (typeof W.itemSig === 'function' && !W.itemSig.__afkGenie) {
    var oSig = W.itemSig;
    var sig = function (it) {
      var s = oSig.apply(this, arguments);
      return (it && Array.isArray(it.gw) && it.gw.length && isGenie(it)) ? s + '|gw:' + it.gw.join(',') : s;
    };
    sig.__afkGenie = true; W.itemSig = sig;
    try { (0, eval)('itemSig = window.itemSig'); } catch (e) {}
  }
  if (typeof W.loadGame === 'function') {
    var oLoad = W.loadGame;
    W.loadGame = function () { var r = oLoad.apply(this, arguments); try { sweep(); } catch (e) {} return r; };
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  }
  
  if (typeof W.loadWarehouse === 'function') {
    var oWh = W.loadWarehouse;
    W.loadWarehouse = function () {
      var w = oWh.apply(this, arguments);
      try {
        var n = 0; (w && Array.isArray(w.items) ? w.items : []).forEach(function (it) { if (fix(it)) n++; });
        if (n && typeof _whLoadOk !== 'undefined' && _whLoadOk !== false && typeof saveWarehouse === 'function') saveWarehouse(w);
      } catch (e) {}
      return w;
    };
    try { (0, eval)('loadWarehouse = window.loadWarehouse'); } catch (e) {}
  }
  setInterval(function () { try { if (!document.hidden) sweep(); } catch (e) {} }, 3000);
  W.__afkGenieWish = { sweep: sweep, roll: roll, fix: fix };
})();

}catch(e){try{console.error("[pack] afk-geniewish.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  
  if (T && T.register) T.register({ id: 'hades', name: '\u51a5\u738b\u57df\uff08\u8f2a\u8ff4\u8f49\u751f\u5165\u53e3\uff09', desc: '\u6642\u7a7a\u88c2\u75d5\u5165\u53e3\u7684\u300c\u6642\u7a7a\u88c2\u75d5-\u51a5\u738b\u57df\u300d\uff1a\u96c6\u9f4a\u516d\u7a2e\u6642\u7a7a\u6750\u6599\u3001Lv100 \u9032\u5165\u5c31\u8f2a\u8ff4\u8f49\u751f\uff1b\u7b2c\u4e8c\u6b21\u8f49\u751f\u4e5f\u5f9e\u9019\u88e1\u9032', group: '\u904a\u6232\u73a9\u6cd5' });
  var dsOn = !T || T.enabled('dreamstar'), hadesOn = !T || T.enabled('hades');
  if (!dsOn && !hadesOn) return;
  if (typeof DB === 'undefined' || typeof window.spawnRiftMob !== 'function' || typeof window.enterRift !== 'function' || typeof window.killMob !== 'function') {
    console.warn('[AFK-dreamstar] \u627e\u4e0d\u5230\u6642\u7a7a\u88c2\u75d5\u51fd\u5f0f\uff0c\u7565\u904e'); return;
  }

  var NAME = '\u88c2\u7e2b\u5922\u5883\u8005\u6295\u5f71';
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var on = function () { var s = S(); return !!(s.dreamStar && s.riftRun); };
  var log = function (h) { try { if (!S().ff && typeof logCombat === 'function') logCombat(h, 'enemy'); } catch (e) {} };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var tag = function (t, c) { return '<span class="font-bold" style="color:' + (c || '#c084fc') + ';">\u3010' + t + '\u3011</span>'; };

  
  var bossPool = null;
  var pool = function () {
    if (bossPool) return bossPool;
    var stages = {};
    Object.keys(DB.mobs).forEach(function (k) { var t = DB.mobs[k] && DB.mobs[k].transformTo; if (t) stages[t] = 1; });
    bossPool = Object.keys(DB.mobs).filter(function (id) {
      var m = DB.mobs[id];
      return m && m.boss && typeof m.lv === 'number' && !m.siegeEnemy && !m.pledgeEnemy && m.race !== '\u5efa\u7bc9' && id !== 'kari' && !stages[id] && !m.transformTo && !m.trollPlayer;   
    });
    return bossPool;
  };

  
  
  
  
  
  var DS = { atk: [6, 40], db: 80, hit: 200, spd: 2, hp: 335000000, hpScale: 0.11, wallEvery: 30, wallPct: 0.10, rageMax: 1.0, body: 0.70, phase: 0.70, ac: -80, dr: 30, mr: 300, res: 300, rage: 0.10, eclipse: 0.05, devour: 0.30, fall: 0.10, burst: 0.10 };
  
  
  window.__afkDreamStarCfg = DS;
  
  var rageOf = function (m) { if (m._dsMode === 'mad') return 1; var age = (S().ticks || 0) - (m._dsBorn || 0); return 1 + Math.min(DS.rageMax, DS.rage * (Math.floor(age / 600) + 1)); };
  var full = function (m) { return m._dsMode !== 'mad'; };
  var phaseOf = function (m) { var age = (S().ticks || 0) - (m._dsBorn || 0); return Math.floor(age / 600) % 2 === 0 ? 'phys' : 'magic'; };
  var hooked = false;
  var hookDamage = function () {
    var C = window.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function') return;
    hooked = true;
    var oD = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var r = oD.apply(this, arguments);
      try {
        if (target && target._dreamStar && r > 0 && on()) {
          var k = (opt && opt.kind) || 'melee', mag = k === 'magic', phys = k === 'melee' || k === 'ranged' || k === 'phys';
          var f = target._dsMode === 'mad' ? 1 - (1 - DS.body) * 0.5 : DS.body * ((phaseOf(target) === 'phys' && phys) || (phaseOf(target) === 'magic' && mag) ? DS.phase : 1);
          r = Math.max(1, Math.floor(r * f));
        }
      } catch (e) {}
      return r;
    };
  };

  
  var dsBoss = null;   
  var oSpawn = window.spawnRiftMob;
  window.spawnRiftMob = function (idx) {
    if (!on()) return oSpawn.apply(this, arguments);
    if (idx !== 1) return;
    if (S()._dsOver) return;   
    
    var unpaid = (mapState.mobs || []).concat([dsBoss]).filter(function (x) { return deadBoss(x) && !x._dsPaid; });
    if (unpaid.length) { unpaid.forEach(payLoot); finish(); return; }
    if (dsBoss && !dsBoss._dsPaid && !dsBoss._dsBlast && mapState.mobs.indexOf(dsBoss) < 0) { payLoot(dsBoss); finish(); return; }   
    if (mapState.mobs.some(function (m) { return m && !m._dead && m.curHp > 0; })) return;
    var ids = pool(); if (!ids.length) return;
    var id = (window.__afkDsForceBoss && DB.mobs[window.__afkDsForceBoss]) ? window.__afkDsForceBoss : ids[Math.floor(Math.random() * ids.length)], base = DB.mobs[id];
    var m = { ...base, curHp: base.hp, uid: uid(), _born: ++_mobBornSeq, _magCd: {}, justHit: false, st: newMobStatus() };
    mapState.mobs[idx] = m;
    var keep = { w: player.sherineWorld, mad: player.sherineMad, dream: player.sherineDream };
    var mode = player.sherineDream ? 'dream' : 'mad';   
    try {
      player.sherineMad = true; player.sherineDream = mode === 'dream';
      applySherineBuff(idx);
      if (mode === 'dream' && window.__afkDreamHell && !m._dream) window.__afkDreamHell.applyDream(m);
    } finally { player.sherineWorld = keep.w; player.sherineMad = keep.mad; player.sherineDream = keep.dream; }
    m._dsMode = mode;
    if (m.hard && typeof initHardSkin === 'function') initHardSkin(m);
    m.transformTo = null;   
    m._dreamStar = true; m._dsName = NAME; m._dsBorn = S().ticks || 0; m._dsRage = m.rageDmgMult || 1;
    m._dsLoot = rollLoot();   
    dsBoss = m;
    
    
    var party = 1 + ((player.allies || []).filter(function (a) { return a && !a._downed; }).length);
    m._dsParty = Math.max(1, Math.min(16, party));
    m.hp = m.curHp = Math.round(DS.hp * (m._dsParty / 16) * DS.hpScale);
    
    m.ac = DS.ac; m.dr = DS.dr; m.hard = false; m.hardSkin = 0; m._noBossRegen = true;   
    m.regenHp = 0; m._dreamRegen = 0;
    
    m.dmg = DS.atk.slice(); m.db = DS.db; m.hit = DS.hit; m.atkSpd = DS.spd;   
    m.mr = DS.mr;
    ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (k) { m[k] = DS.res; });
    if (mode === 'mad') {   
      m.ac = Math.round(DS.ac * 0.5); m.dr = Math.round(DS.dr * 0.5); m.mr = Math.round(DS.mr * 0.5);
      ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (k) { m[k] = Math.round(DS.res * 0.5); });
    }
    hookDamage();
    m.exp = 0; m.goldMin = 0; m.goldMax = 0; m.noGold = true;
    sys('<span class="font-bold" style="color:#c084fc;">\u5922\u5883\u7684\u88c2\u7e2b\u7121\u8072\u5f35\u958b\uff0c' + NAME + '\u2014\u2014' + base.n + '\u7684\u6295\u5f71\u2014\u2014\u81ea\u661f\u5c51\u4e2d\u8d70\u51fa\u3002</span>');
    if (typeof vfxBossEntrance === 'function') { try { vfxBossEntrance(m); } catch (e) {} }
    if (!S().ff) { try { renderMobs(); } catch (e) {} }
  };

  
  var members = function () {
    var a = [];
    if (!player.dead) a.push(player);
    GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed && (x.curHp || 0) > 0) a.push(x); });
    return a;
  };
  var nameOf = function (t) { return t === player ? '\u4f60' : '\u5354\u529b·' + (t._allyName || '\u50ad\u5175'); };
  var hurt = function (t, dmg, why) {
    dmg = Math.max(1, Math.floor(dmg));
    if (window.__afkPetTank && why !== '\u6b7b\u4ea1\u85e5\u6c34' && why !== '\u8840\u58c1\u7a7a\u9593') { dmg = window.__afkPetTank.split(t, dmg); if (!(dmg > 0)) return false; }   
    if (t === player) {
      player.hp -= dmg;
      if (player.hp <= 0 && typeof killPlayer === 'function') { killPlayer(); return true; }
    } else {
      t.curHp -= dmg;
      if (t.curHp <= 0) { t.curHp = 0; t._downed = true; t._reviveCd = 150; log('<span class="text-amber-400 font-bold">\u5354\u529b\u50ad\u5175 ' + t._allyName + ' \u88ab' + why + '\u64ca\u5012\u3002</span>'); }
    }
    return false;
  };
  var hpNow = function (t) { return t === player ? (player.hp || 0) : (t.curHp || 0); };
  var pctAll = function (pct, why) { var dead = false; members().forEach(function (x) { if (dead) return; dead = hurt(x, (x.mhp || 1) * pct, why); }); return dead; };
  var dispel = function (m, t) {
    if (t === player) { try { applyMobMagic(m, { type: 'dispel', skn: '\u9b54\u6cd5\u76f8\u6d88\u8853' }); } catch (e) {} return; }
    var kept = {};
    for (var k in (t.buffs || {})) { var d = DB.skills[k]; if (k === 'poly' || (d && d.summon)) kept[k] = t.buffs[k]; }
    t.buffs = kept;
    log('<span class="text-fuchsia-300">' + NAME + '</span> \u4f4e\u8aa6\u76f8\u6d88\u4e4b\u5492\uff0c' + nameOf(t) + ' \u8eab\u4e0a\u7684\u795d\u798f\u76e1\u6578\u525d\u843d\u3002');
  };
  var stun = function (m, t) {
    var sk = { type: 'stun', pbase: 250, skn: '\u885d\u64ca\u4e4b\u6688' };
    try { if (t === player) applyMobMagic(m, sk); else applyMobMagicToAlly(m, sk, t); } catch (e) {}
  };

  var effRes = function (t, ele) {
    if (window.__afkEleMult) return window.__afkEleMult(t.d || {}, ele, false, true);   
    var d = t.d || {}, v = { fire: d.resFire, water: d.resWater, wind: d.resWind, earth: d.resEarth }[ele] || 0;
    var pct = (typeof effResistPct === 'function') ? effResistPct(v) : v;
    return Math.max(0, Math.min(1, 1 - pct / 100));
  };
  var invCnt = function (id) { return (player.inv || []).reduce(function (s2, i) { return s2 + (i && i.id === id ? Math.max(1, Math.floor(Number(i.cnt) || 1)) : 0); }, 0); };
  
  var coreCnt = function () { var m = window.__afkMatWh; return (m && m.on()) ? m.total('mat_crack_core') : invCnt('mat_crack_core'); };
  var takeN = function (id, k) {
    for (var i = player.inv.length - 1; i >= 0 && k > 0; i--) {
      var it = player.inv[i]; if (!it || it.id !== id || it.lock) continue;
      var c = Math.max(1, Math.floor(Number(it.cnt) || 1)), use = Math.min(c, k);
      k -= use; if (c - use <= 0) player.inv.splice(i, 1); else it.cnt = c - use;
    }
    return k <= 0;
  };

  
  var holy = function (m) { return !!(m && m._dsHolyUntil && (S().ticks || 0) <= m._dsHolyUntil); };
  window.__afkDsHoly = holy;   
  var oRW = window.reflectWallOnDamage;
  if (typeof oRW === 'function') {
    window.reflectWallOnDamage = function (mob, dmg) {
      if (holy(mob) && dmg > 0 && !mob._dead) {
        mob.curHp = Math.min(mob.hp, mob.curHp + dmg);
        var now = Date.now();
        if (!mob._dsHolyLog || now - mob._dsHolyLog >= 1000) { mob._dsHolyLog = now; log(tag('\u8056\u7d50\u754c', '#fde68a') + NAME + ' \u7684\u8056\u7d50\u754c\u541e\u6c92\u4e86\u4e00\u5207\u653b\u64ca\u3002\uff08\u552f\u6709\u9b54\u6cd5\u76f8\u6d88\u8853\u80fd\u7834\uff09'); }
        return;
      }
      
      try {
        var kind = arguments[2], mir = mob && mob._dsMirror, mirOn = !!(mir && mir.until >= (S().ticks || 0) && (mir.kind === kind || (mir.kind === 'phys' && (kind === 'melee' || kind === 'ranged'))));
        if (mob && mob._dreamStar && dmg > 0 && ((mob._dsWallUntil || 0) >= (S().ticks || 0) || mirOn) && !mob._dead) {
          var vv = arguments[3] || player, back = Math.max(1, Math.floor(dmg * DS.wallPct));
          if (vv === player ? !player.dead : !vv._downed) {
            hurt(vv, back, '\u8840\u58c1\u7a7a\u9593');
            var nw = Date.now(); if (!mob._dsWallLog || nw - mob._dsWallLog >= 1000) { mob._dsWallLog = nw; log(tag('\u8840\u58c1\u7a7a\u9593', '#f87171') + nameOf(vv) + ' \u7684\u653b\u64ca\u649e\u4e0a\u8840\u58c1\uff0c' + back + ' \u9ede\u50b7\u5bb3\u6298\u8fd4\u3002'); }
          }
        }
      } catch (e) {}
      
      try {
        if (mob && mob._dreamStar && dmg > 0) {
          var a = Array.prototype.slice.call(arguments), v = a[3] || player;
          a[1] = Math.min(dmg, Math.max(1, Math.floor((Number(v.mhp) || 1) * 0.3)));
          return oRW.apply(this, a);
        }
      } catch (e) {}
      return oRW.apply(this, arguments);
    };
  }
  var oCap = window.__afkDotCap;
  window.__afkDotCap = function (m, dmg) { if (holy(m)) return 0; return typeof oCap === 'function' ? oCap.apply(this, arguments) : dmg; };
  var holyMob = function () { return (mapState.mobs || []).filter(function (m) { return m && m._dreamStar && holy(m); })[0] || null; };
  var CANCEL_MARK = 'foulWater';   
  var oHas = window.teamHasCurableStatus;
  if (typeof oHas === 'function') window.teamHasCurableStatus = function (kinds) {
    if (on() && kinds && kinds.indexOf(CANCEL_MARK) >= 0 && holyMob()) return true;
    return oHas.apply(this, arguments);
  };
  var oClean = window.teamCleanseOne;
  if (typeof oClean === 'function') window.teamCleanseOne = function (kinds) {
    var hm = on() && kinds && kinds.indexOf(CANCEL_MARK) >= 0 ? holyMob() : null;
    if (hm) {
      hm._dsHolyUntil = 0;
      log(tag('\u9b54\u6cd5\u76f8\u6d88\u8853', '#86efac') + '\u8056\u7d50\u754c\u61c9\u8072\u788e\u88c2\uff0c' + NAME + ' \u518d\u5ea6\u66b4\u9732\u65bc\u5200\u92d2\u4e4b\u4e0b\u3002');
      return player;
    }
    return oClean.apply(this, arguments);
  };

  var useCancelScroll = function (m) {
    if (invCnt('afk_cancel_scroll') > 0 && takeN('afk_cancel_scroll', 1)) {
      m._dsHolyUntil = 0;
      log(tag('\u76f8\u6d88\u8853\u5377\u8ef8', '#86efac') + '\u4f60\u6495\u958b\u4e00\u5f35\u76f8\u6d88\u8853\u5377\u8ef8\uff0c\u8056\u7d50\u754c\u61c9\u8072\u788e\u88c2\u3002\uff08\u5269 ' + invCnt('afk_cancel_scroll') + ' \u5f35\uff09');
      try { if (typeof renderTabs === 'function' && !S().ff) renderTabs(true); } catch (e) {}
    }
  };
  
  var teamCanCancel = function () {
    try {
      var sk = DB.skills.sk_cancel || {}, mp = sk.mp || 40;
      var blocked = function (st) { return typeof dispelCasterBlocked === 'function' && dispelCasterBlocked(st); };
      if ((player.skills || []).indexOf('sk_cancel') >= 0 && !player.dead && (player.mp || 0) >= mp && !blocked(player.statuses)) {
        var cb = document.getElementById('auto-sk-' + 'sk_cancel'); if (cb && cb.checked) return true;
      }
      return GiranPartyView.combatAllies().some(function (a) { return a && !a._downed && (a.skills || []).indexOf('sk_cancel') >= 0 && (a.mp || 0) >= mp && !blocked(a.statuses); });
    } catch (e) { return false; }
  };
  
  var SEC = 10;
  var every = function (age, sec) { return age > 0 && age % (sec * SEC) === 0; };
  var timeline = function () {
    if (!on() || player.dead) return;
    var t = S().ticks || 0;
    for (var i = 0; i < mapState.mobs.length; i++) {
      var m = mapState.mobs[i];
      if (!m || !m._dreamStar || m._dead || m.curHp <= 0) continue;
      var age = t - (m._dsBorn || t);
      var team = members(); if (!team.length) return;
      var pick = function () { return team[Math.floor(Math.random() * team.length)]; };
      if (m._dsIllu && t > m._dsIllu) { m._dsIllu = 0; log(NAME + ' \u7684\u5e7b\u5f71\u892a\u53bb\uff0c\u56de\u6b78\u672c\u76f8\u3002'); }
      
      m.rageDmgMult = m._dsRage * rageOf(m) * (m._dsIllu ? 1.5 : 1) * (full(m) ? 1 : 0.5);
      if (!full(m)) {   
        if (age >= 10 * SEC && every(age - 10 * SEC, 20)) { pctAll(DS.eclipse, '\u661f\u8755'); log(tag('\u661f\u8755', '#a78bfa') + '\u661f\u5149\u4e00\u6697\uff0c\u5168\u968a\u5931\u53bb\u6700\u5927 HP ' + Math.round(DS.eclipse * 100) + '% \u7684\u751f\u547d\u3002'); }
        if (age >= 900 * SEC) { m.curHp = 0; m._dsBlast = true; sys('<span class="text-red-500 font-bold">' + NAME + ' \u7684\u8eab\u8ec0\u5316\u70ba\u5149\u7130\u70b8\u88c2\uff0c\u5922\u5883\u96a8\u4e4b\u5d29\u584c\u2014\u2014\u7121\u4eba\u751f\u9084\u3002</span>'); GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed) { x.curHp = 0; x._downed = true; x._reviveCd = 150; } }); player.hp = 0; forceDie(); return; }
        continue;
      }
      if (age > 0 && age % (60 * SEC) === 0) {
        log(tag('\u66b4\u8d70', '#ef4444') + NAME + ' \u7684\u6bba\u610f\u53c8\u6df1\u4e86\u4e00\u5c64\uff08\u50b7\u5bb3 +' + Math.round((rageOf(m) - 1) * 100) + '%\uff09\u3002' + (phaseOf(m) === 'phys' ? tag('\u661f\u8f1d\u8b77\u7532', '#fde68a') + '\u5200\u528d\u4e4b\u50b7\u6e1b\u4e09\u6210\u3002' : tag('\u5922\u7d17', '#c4b5fd') + '\u5492\u6587\u4e4b\u50b7\u6e1b\u4e09\u6210\u3002'));
      }
      
      if (age === 240 * SEC || age === 480 * SEC) {
        log(tag('\u66b4\u6c23', '#dc2626') + NAME + ' \u7684\u6bba\u610f\u70b8\u88c2\u958b\u4f86\uff0c\u5168\u968a\u53d7\u5230\u6700\u5927 HP ' + Math.round(DS.burst * 100) + '% \u7684\u885d\u64ca\u3002');
        if (pctAll(DS.burst, '\u66b4\u6c23')) return;
      }
      
      if (age >= 10 * SEC && every(age - 10 * SEC, 20)) { pctAll(DS.eclipse, '\u661f\u8755'); log(tag('\u661f\u8755', '#a78bfa') + '\u661f\u5149\u4e00\u6697\uff0c\u5168\u968a\u5931\u53bb\u6700\u5927 HP ' + Math.round(DS.eclipse * 100) + '% \u7684\u751f\u547d\u3002'); }
      if (every(age, 35)) { var top = team.slice().sort(function (a, b) { return hpNow(b) - hpNow(a); })[0]; if (top) { hurt(top, hpNow(top) * DS.devour, '\u5922\u566c'); log(tag('\u5922\u566c', '#f0abfc') + NAME + ' \u54ac\u5411\u751f\u547d\u6700\u76db\u7684 ' + nameOf(top) + '\uff0c\u596a\u8d70\u5176\u73fe\u6709\u751f\u547d\u7684 ' + Math.round(DS.devour * 100) + '%\u3002'); } }
      if (age >= 150 * SEC && every(age - 30 * SEC, 60)) { pctAll(DS.fall, '\u589c\u661f'); log(tag('\u589c\u661f', '#fb7185') + '\u5922\u5883\u7684\u661f\u8fb0\u5d29\u843d\uff0c\u5168\u968a\u53d7\u5230\u6700\u5927 HP ' + Math.round(DS.fall * 100) + '% \u7684\u50b7\u5bb3\u3002'); }
      if (every(age, 15)) dispel(m, pick());
      if (every(age, 30)) {
        stun(m, pick());
        if (!holy(m)) {
          m._dsHolyUntil = Infinity;
          log(tag('\u8056\u7d50\u754c', '#fde68a') + NAME + ' \u5f35\u958b\u8056\u7d50\u754c\uff0c\u5200\u528d\u8207\u5492\u6587\u7686\u4e0d\u5f97\u8fd1\u8eab\u3002\uff08\u552f\u6709\u9b54\u6cd5\u76f8\u6d88\u8853\u80fd\u7834\uff09');
          
          if (teamCanCancel()) m._dsScrollAt = t + 3 * SEC; else useCancelScroll(m);
        }
      }
      if (m._dsScrollAt && t >= m._dsScrollAt) { m._dsScrollAt = 0; if (holy(m)) useCancelScroll(m); }
      if (every(age, DS.wallEvery)) {
        m._dsWallUntil = t + 3 * SEC;
        log(tag('\u8840\u58c1\u7a7a\u9593', '#f87171') + NAME + ' \u5468\u8eab\u8840\u58c1\u6e67\u52d5\uff0c3 \u79d2\u5167\u8fd1\u8ddd\u96e2\u3001\u9060\u8ddd\u96e2\u3001\u9b54\u6cd5\u7684\u50b7\u5bb3\u90fd\u6709\u4e00\u6210\u539f\u8def\u6298\u8fd4\u3002');
      }
      if (every(age, 60)) { try { applyMobMagic(m, { type: 'self_buff', buffKind: 'guard', skn: '\u5805\u56fa\u9632\u79a6', drBase: 10, dr50: 12, drStep: 2 }); } catch (e) {} }
      if (age === 180 * SEC) { m._dsIllu = t + 30 * SEC; log(tag('\u5e7b\u8853\u30fb\u5168\u5e7b\u89ba', '#a78bfa') + NAME + ' \u5316\u4f5c\u5343\u91cd\u5e7b\u5f71\uff0c30 \u79d2\u5167\u50b7\u5bb3 ×1.5\u3002'); }
      if (age === 300 * SEC) { m._dsMirror = { kind: 'magic', until: t + 10 * SEC }; log(tag('\u93e1\u53cd\u5c04', '#93c5fd') + NAME + ' \u7acb\u8d77\u93e1\u9762\uff0c10 \u79d2\u5167\u5492\u6587\u7684\u4e00\u6210\u5c07\u6620\u56de\u65bd\u8853\u8005\u3002'); }
      if (age === 360 * SEC) { m._dsMirror = { kind: 'phys', until: t + 10 * SEC }; log(tag('\u75bc\u75db\u6b61\u6109', '#fca5a5') + NAME + ' \u6c89\u9189\u65bc\u75db\u695a\u4e4b\u4e2d\uff0c10 \u79d2\u5167\u5200\u528d\u4e4b\u50b7\u7684\u4e00\u6210\u5c07\u53cd\u566c\u5176\u4e3b\u3002'); }
      if (age >= 420 * SEC && age % SEC === 0) {
        var dead = false;
        members().forEach(function (x) {
          if (dead) return;
          var dm = ['earth', 'water', 'fire', 'wind'].reduce(function (a, e) { return a + 100 * effRes(x, e); }, 0);
          if (dm >= 1) dead = hurt(x, dm, '\u56db\u5c6c\u6027\u98a8\u66b4');
        });
        if (age % (10 * SEC) === 0) log(tag('\u56db\u5c6c\u6027\u98a8\u66b4', '#fb923c') + '\u5730\u3001\u6c34\u3001\u706b\u3001\u98a8\u56db\u9053\u6d2a\u6d41\u5e2d\u6372\u5168\u968a\uff08\u6bcf\u79d2\u5404 100\uff0c\u53d7\u5c6c\u6027\u6297\u6027\u6e1b\u514d\uff09\u3002');
        if (dead) return;
      }
      if (age >= 605 * SEC && age <= 611 * SEC && (age - 605 * SEC) % (2 * SEC) === 0) {
        var k4 = (age - 605 * SEC) / (2 * SEC), nm = ['\u6d41\u661f\u96e8', '\u51b0\u96ea\u98b6\u98a8', '\u96f7\u9706\u98a8\u66b4', '\u5927\u5730\u5d29\u88c2'][k4], ele = ['fire', 'water', 'wind', 'earth'][k4];
        log(tag('\u7a76\u6975\u9b54\u6cd5\u30fb' + nm, '#f472b6') + NAME + ' \u8a60\u5531\u7981\u5fcc\u7684\u7a76\u6975\u9b54\u6cd5\uff0c\u5168\u968a\u53d7\u5230\u6700\u5927 HP 12% \u7684\u50b7\u5bb3\uff08\u53d7\u5c6c\u6027\u6297\u6027\u6e1b\u514d\uff0c\u81f3\u5c11 5%\uff09\u3002');
        var dd = false;
        members().forEach(function (x) { if (dd) return; var mh = x.mhp || x.hp || x.curHp || 1; dd = hurt(x, Math.max(mh * 0.05, mh * 0.12 * effRes(x, ele)), '\u7a76\u6975\u9b54\u6cd5'); });
        if (dd) return;
      }
      if (age >= 900 * SEC) {
        sys('<span class="text-red-500 font-bold">' + NAME + ' \u7684\u8eab\u8ec0\u5316\u70ba\u5149\u7130\u70b8\u88c2\uff0c\u5922\u5883\u96a8\u4e4b\u5d29\u584c\u2014\u2014\u7121\u4eba\u751f\u9084\u3002</span>');
        GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed) { x.curHp = 0; x._downed = true; x._reviveCd = 150; } });
        m.curHp = 0; m._dsBlast = true;
        player.hp = 0; forceDie();
        return;
      }
    }
  };
  
  var forceDie = function () {
    window.__afkForceDeath = true;
    try { if (typeof killPlayer === 'function') killPlayer(); } finally { window.__afkForceDeath = false; }
    try { if (S().dreamStar && S().riftRun && player && !player.dead) { riftEndRun(); setMapSelectors('town_rift'); changeMap(true); saveGame(); } } catch (e) {}
  };
  var oTick = window.tick;
  window.tick = function () {
    var t0 = S().ticks;
    try { return oTick.apply(this, arguments); }
    finally { if (S().ticks !== t0) { try { timeline(); } catch (e) { console.warn('[AFK-dreamstar] timeline', e); } } }   
  };

  
  var trialFull = function () { return on() && (mapState.mobs || []).some(function (m) { return m && m._dreamStar && !m._dead && m._dsMode !== 'mad'; }); };
  var HEAL_POT = function (id) { return !!id && (id.indexOf('potion_heal') >= 0 || id === 'potion_strong' || id === 'potion_ult' || id === 'new_item_141'); };
  if (typeof window.useItem === 'function') {
    var oUse = window.useItem;
    window.useItem = function (u) {
      var it = trialFull() ? (player.inv || []).find(function (i) { return i && i.uid === u; }) : null;
      if (!it || !HEAL_POT(it.id)) return oUse.apply(this, arguments);
      var h0 = player.hp, r = oUse.apply(this, arguments), gain = player.hp - h0;
      if (gain > 0) { var half = Math.floor(gain / 2); player.hp = h0 + (gain - half); hurt(player, half, '\u6b7b\u4ea1\u85e5\u6c34'); log(tag('\u6b7b\u4ea1\u85e5\u6c34', '#f87171') + '\u5922\u5883\u626d\u66f2\u4e86\u85e5\u6548\uff1a\u56de\u5fa9 ' + (gain - half) + '\uff0c\u540c\u6642\u707c\u50b7 ' + half + '\u3002'); }
      return r;
    };
  }
  if (typeof window.allyTryPotion === 'function') {
    var oAp = window.allyTryPotion;
    window.allyTryPotion = function (ally) {
      if (!trialFull()) return oAp.apply(this, arguments);
      var h0 = ally.curHp, r = oAp.apply(this, arguments), gain = (ally.curHp || 0) - h0;
      if (gain > 0) { var half = Math.floor(gain / 2); ally.curHp = h0 + (gain - half); hurt(ally, half, '\u6b7b\u4ea1\u85e5\u6c34'); }
      return r;
    };
  }

  
  var TS = ['afk_ts_contempt_earth', 'afk_ts_contempt_water', 'afk_ts_contempt_wind', 'afk_ts_contempt_fire', 'afk_ts_dark_stardust', 'afk_ts_dream_dust'];
  var MATS = [['afk_dream_crystal', 30], ['afk_hell_essence', 20], ['afk_contempt_earth', 8], ['afk_contempt_water', 8], ['afk_contempt_wind', 8], ['afk_contempt_fire', 8], ['afk_dark_stardust', 8], ['afk_dream_dust', 4], ['afk_abyss_key', 2]];
  
  var FATE = [['royal', '\u738b\u65cf', '\u738b\u51a0'], ['knight', '\u9a0e\u58eb', '\u65b7\u528d'], ['elf', '\u5996\u7cbe', '\u5f13\u5f26'], ['mage', '\u6cd5\u5e2b', '\u6cd5\u5178'], ['dark', '\u9ed1\u6697\u5996\u7cbe', '\u6697\u5203'], ['dragon', '\u9f8d\u9a0e\u58eb', '\u9f8d\u9c57'], ['illusion', '\u5e7b\u8853\u5e2b', '\u5e7b\u6676'], ['warrior', '\u6230\u58eb', '\u6230\u65a7']];
  var FATE_IDS = FATE.map(function (f) { return 'afk_fate_' + f[0]; });
  FATE.forEach(function (f) {
    var id = 'afk_fate_' + f[0]; if (DB.items[id]) return;
    DB.items[id] = { n: '\u4e0d\u5c48\u7684\u547d\u904b(' + f[1] + ')', type: 'etc', p: 0, c: 'text-amber-200', noUse: true, noSell: true, gachaWeight: 0, img: 'assets/icons/items/\u4e0d\u5c48\u7684\u547d\u904b.png',
      d: '\u4e00\u679a\u523b\u8457' + f[2] + '\u7d0b\u6a23\u7684\u547d\u904b\u788e\u7247\u2014\u2014' + f[1] + '\u7684\u9748\u9b42\u4e00\u6b21\u6b21\u5012\u4e0b\uff0c\u53c8\u4e00\u6b21\u6b21\u7ad9\u8d77\u3002\u6697\u5922\u661f\u8ff4\u30fb\u661f\u8ff4\u8a66\u7149\u7684\u982d\u76ee\u5fc5\u5b9a\u6389\u843d\u4e00\u9846\uff08\u96a8\u6a5f\u8077\u696d\uff09\u3002\u516b\u8077\u696d\u5404\u4e00\u9846\u5168\u90e8\u96c6\u9f4a\uff0c\u6642\u7a7a\u88c2\u75d5-\u51a5\u738b\u57df\u6703\u70ba\u8d70\u904e\u8f2a\u8ff4\u7684\u4eba\u518d\u6b21\u958b\u9580\uff08\u7b2c\u4e8c\u6b21\u8f49\u751f\uff0c\u5167\u5bb9\u66ab\u7121\uff09\u3002' };
  });
  var fateHave = function () { var M = window.__afkMatWh, mw = M && M.on && M.on() ? M : null; return FATE_IDS.filter(function (id) { return invCnt(id) > 0 || (mw && mw.wh(id) > 0); }).length; };   
  var pickW = function (arr) { var tot = 0; arr.forEach(function (x) { tot += x[1]; }); var r = Math.random() * tot; for (var i = 0; i < arr.length; i++) { r -= arr[i][1]; if (r < 0) return arr[i][0]; } return arr[arr.length - 1][0]; };
  var addDia = function (n) { try { if (typeof window.pandoraAdjustSharedDiamonds === 'function') return !!(window.pandoraAdjustSharedDiamonds(n) || {}).ok; } catch (e) {} return false; };
  
  var relicBases = function () {
    return Object.keys(DB.items).filter(function (id) {
      var d = DB.items[id];
      return d && typeof isRelic === 'function' && isRelic(d) && !d.relicPlus && !d.isArrow && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') && ['pet', 'petwpn', 'petarm', 'doll'].indexOf(d.slot) < 0;
    });
  };
  var randomAscRelic = function () {
    var RP = window.__afkRelicPlus; if (!RP) return null;
    var bases = relicBases();
    for (var tries = 0; tries < 20 && bases.length; tries++) {
      var b = bases[Math.floor(Math.random() * bases.length)];
      var cap = 15; try { cap = enhanceCap(DB.items[b]) <= 5 ? 5 : 15; } catch (e) { cap = DB.items[b].type === 'acc' ? 5 : 15; }
      var id = RP.makeId(b, cap, null, 0);
      if (RP.ensure(id)) return id;
    }
    return null;
  };
  
  
  var rollLoot = function () {
    var L = [];
    L.push(['item', TS[Math.floor(Math.random() * TS.length)], 1]);
    L.push(['dia', 5000]);
    L.push(['item', FATE_IDS[Math.floor(Math.random() * FATE_IDS.length)], 1]);
    if (Math.random() < 0.5) { for (var q = 0; q < 3; q++) L.push(['item', pickW(MATS), 1]); }
    
    return L;
  };
  var payLoot = function (m) {
    if (!m || !m._dreamStar || m._dsPaid || m._dsBlast) return false;
    m._dsPaid = true;
    var info = (typeof _lootMobInfo !== 'undefined') ? _lootMobInfo : null;
    try { _lootMobInfo = { n: NAME, lv: m.lv, boss: true }; } catch (e) {}
    try {
      var got = [];
      (m._dsLoot || rollLoot()).forEach(function (x) {
        if (x[0] === 'dia') { if (addDia(x[1])) got.push('\u9f8d\u4e4b\u947d\u77f3 ' + x[1]); return; }
        if (DB.items[x[1]]) { gainItem(x[1], x[2]); got.push(DB.items[x[1]].n); }
      });
      sys('<span class="font-bold" style="color:#c084fc;">' + NAME + ' \u5316\u4f5c\u661f\u5c51\u6563\u53bb\u3002</span>' + (got.length ? '<span class="text-fuchsia-200">\u5b83\u907a\u4e0b\u4e86\uff1a' + got.join('\u3001') + '</span>' : '<span class="text-slate-400">\u5922\u5883\u4ec0\u9ebc\u4e5f\u6c92\u6709\u7559\u4e0b\u3002</span>'));
    } catch (e) { console.warn('[AFK-dreamstar] \u6389\u843d', e); }
    finally { try { _lootMobInfo = info; } catch (e) {} }
    return true;
  };
  var deadBoss = function (m) { return !!(m && m._dreamStar && !m._dsBlast && (m._dead || !(m.curHp > 0))); };
  var finish = function () {
    if (S()._dsOver) return;
    S()._dsOver = true;
    
    setTimeout(function () {
      try {
        if (!S().dreamStar || !S().riftRun) return;
        riftEndRun(); setMapSelectors('town_rift'); changeMap(true); saveGame();
      } catch (e) { console.warn('[AFK-dreamstar] \u96e2\u958b', e); }
    }, 300);
  };
  var sweepDead = function () {   
    if (!on() || typeof mapState === 'undefined' || !mapState.mobs) return;
    mapState.mobs.concat(dsBoss ? [dsBoss] : []).forEach(function (m) { if (deadBoss(m) && !m._dsPaid && m._dsDeadSeen) { if (payLoot(m)) finish(); } else if (deadBoss(m)) m._dsDeadSeen = true; });
  };
  var oKill = window.killMob;
  window.killMob = function (idx) {
    var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null;
    if (!m || !m._dreamStar) return oKill.apply(this, arguments);
    m._afkDreamPaid = true;                
    var gI = window.gainItem, aC = window.acquireCard;
    window.gainItem = function () { return false; };
    if (typeof aC === 'function') window.acquireCard = function () { return false; };
    var r;
    try { r = oKill.apply(this, arguments); }
    finally { window.gainItem = gI; if (typeof aC === 'function') window.acquireCard = aC; }
    if (deadBoss(m) && payLoot(m)) finish();
    return r;
  };
  if (typeof window.tick === 'function') {
    var oTickL = window.tick;
    window.tick = function () { var r = oTickL.apply(this, arguments); try { sweepDead(); } catch (e) {} return r; };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }

  
  var oRecord = window.riftRecord;
  if (typeof oRecord === 'function') window.riftRecord = function () { if (S().dreamStar) return; return oRecord.apply(this, arguments); };
  var oEnd = window.riftEndRun;
  window.riftEndRun = function () {
    var ds = !!(S().dreamStar && S().riftRun);
    if (ds) { try { (mapState.mobs || []).concat(dsBoss ? [dsBoss] : []).forEach(function (m) { if (deadBoss(m)) payLoot(m); }); } catch (e) {} dsBoss = null; }
    var keep = player.riftRewardMs;
    var r = oEnd.apply(this, arguments);
    if (ds) { player.riftRewardMs = keep; S().dreamStar = false; S()._dsOver = false; sys('<span class="text-fuchsia-300">\u4f60\u81ea\u5922\u5883\u4e2d\u9192\u8f49\uff0c\u96e2\u958b\u4e86\u6697\u5922\u661f\u8ff4\u3002</span>'); }
    return r;
  };

  
  var SOLO_CORES = 1000;
  window.enterDreamStar = function (mode) {
    if (!dsOn) return;
    if (mode === 'multi') { sys('<span class="text-amber-300">\u5883\u6ec5\u4ea1\u57df\u7684\u9580\u6249\u5c1a\u672a\u958b\u555f\uff08\u591a\u4eba\u6a21\u5f0f\u5c1a\u672a\u958b\u653e\uff09\uff0c\u76ee\u524d\u53ea\u80fd\u7368\u81ea\u5165\u5922\u3002</span>'); return; }
    if ((player.lv || 1) < 40) { sys('<span class="text-red-400">\u4f60\u7684\u529b\u91cf\u5c1a\u6dfa\uff08\u9700 Lv40\uff09\uff0c\u5922\u5883\u62d2\u4f60\u65bc\u9580\u5916\u3002</span>'); return; }
    if (!(player.sherineMad && player.sherineDream)) { sys('<span class="text-red-400">\u661f\u8ff4\u8a66\u7149\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\u7684\u4e16\u754c\u88e1\u958b\u555f\u2014\u2014\u5148\u5230\u5e2d\u7433\u795e\u6bbf\u7948\u79b1\u3002</span>'); return; }
    if (player.riftRewardMs != null) { sys('<span class="text-amber-300">\u8acb\u5148\u5728\u6642\u7a7a\u88c2\u75d5\u5165\u53e3\u9818\u53d6\u734e\u52f5\uff0c\u518d\u8e0f\u5165\u6697\u5922\u661f\u8ff4\u3002</span>'); return; }
    var have = coreCnt();
    if (have < SOLO_CORES) { sys('<span class="text-red-400">\u5165\u5922\u9700\u8981 ' + SOLO_CORES + ' \u9846\u9f9c\u88c2\u4e4b\u6838\uff08\u4f60\u53ea\u6709 ' + have + ' \u9846\uff09\u3002</span>'); return; }
    
    if (player.sherineDream && mode !== 'force' && invCnt('afk_cancel_scroll') < 1) {
      var canCancel = [player].concat(GiranPartyView.combatAllies()).some(function (a) { return a && !a._downed && (a.skills || []).indexOf('sk_cancel') >= 0; });
      if (!canCancel) {
        var msg = '\u4f60\u8eab\u4e0a\u6c92\u6709\u300c\u76f8\u6d88\u8853\u5377\u8ef8\u300d\uff0c\u968a\u4f0d\u88e1\u4e5f\u6c92\u6709\u4eba\u6703\u300c\u9b54\u6cd5\u76f8\u6d88\u8853\u300d\u3002\n\n\u661f\u8ff4\u8a66\u7149\u7684\u982d\u76ee\u6bcf 30 \u79d2\u5f35\u958b\u8056\u7d50\u754c\uff0c\u53ea\u6709\u9b54\u6cd5\u76f8\u6d88\u8853\u80fd\u7834\u2014\u2014\u6c92\u6709\u7684\u8a71\u5b83\u5e7e\u4e4e\u4e00\u76f4\u7121\u6575\uff0c\u5341\u4e94\u5206\u9418\u5167\u6253\u4e0d\u5012\u3002\n\n\u76f8\u6d88\u8853\u5377\u8ef8\uff1a\u71c3\u67f3\u6751\u300c\u54c8\u746a\u5927\u5e2b\u300d\u8ca9\u552e\uff0c\u6bcf\u5f35 10 \u9846\u9f8d\u4e4b\u947d\u77f3\uff0c\u5e36\u5728\u8eab\u4e0a\u6703\u81ea\u52d5\u4f7f\u7528\uff08\u4e00\u5834\u7d04 30 \u5f35\uff09\u3002';
        if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u661f\u8ff4\u8a66\u7149\uff1a\u7f3a\u5c11\u9b54\u6cd5\u76f8\u6d88\u8853', message: msg, okText: '\u4ecd\u8981\u9032\u5165', cancelText: '\u5148\u53bb\u6e96\u5099', onOk: function () { window.enterDreamStar('force'); } });
        else if (confirm(msg + '\n\n\u4ecd\u8981\u9032\u5165\u55ce\uff1f')) window.enterDreamStar('force');
        return;
      }
    }
    try { var MW = window.__afkMatWh; if (MW && MW.on() && !MW.pull('mat_crack_core', SOLO_CORES)) { sys('<span class="text-red-400">\u5009\u5eab\u66ab\u6642\u7121\u6cd5\u53d6\u51fa\u9f9c\u88c2\u4e4b\u6838\u3002</span>'); return; } } catch (e) {}
    var p = player, snap = p.inv.slice(), cnts = p.inv.map(function (x) { return x && x.cnt; });
    takeN('mat_crack_core', SOLO_CORES - 1);   
    S().dreamStar = true; S()._dsOver = false;
    try { window.enterRift(); } finally {
      if (!S().riftRun) { S().dreamStar = false; p.inv = snap; snap.forEach(function (x, j2) { if (x) x.cnt = cnts[j2]; }); }
    }
    if (S().dreamStar) sys('<span class="font-bold" style="color:#c084fc;">' + SOLO_CORES + ' \u9846\u9f9c\u88c2\u4e4b\u6838\u5728\u638c\u4e2d\u788e\u88c2\uff0c\u4f60\u6c89\u5165\u6697\u5922\u661f\u8ff4\u3002\u5922\u5883\u8005\u7684\u6295\u5f71\u5df2\u5728\u7b49\u5019\u2014\u2014\u5341\u4e94\u5206\u9418\u5167\u672a\u80fd\u64ca\u5012\uff0c\u5b83\u5c07\u8207\u5922\u5883\u4e00\u540c\u5d29\u6bc0\u3002</span>');
  };
  var hasAllTS = function () { return TS.every(function (id) { return invCnt(id) > 0; }); };
  
  window.enterHades = function () {
    if (!hadesOn) { sys('<span class="text-slate-300">\u51a5\u738b\u57df\uff08\u5916\u639b\u958b\u95dc\uff09\u76ee\u524d\u95dc\u9589\u3002</span>'); return; }
    if (!hasAllTS()) { sys('<span class="text-red-400">\u516d\u7a2e\u6642\u7a7a\u6750\u6599\u672a\u9f4a\uff0c\u51a5\u738b\u57df\u7684\u5927\u9580\u7d0b\u7d72\u4e0d\u52d5\u3002</span>'); return; }
    if (player.rebirth > 0) {
      if (fateHave() >= FATE_IDS.length) sys('<span class="font-bold" style="color:#fda4af;">\u516b\u9846\u4e0d\u5c48\u7684\u547d\u904b\u5728\u638c\u4e2d\u5171\u9cf4\uff0c\u51a5\u738b\u57df\u7684\u9580\u7e2b\u900f\u51fa\u5fae\u5149\u2014\u2014\u7b2c\u4e8c\u6b21\u8f49\u751f\u7684\u5167\u5bb9\u5c1a\u672a\u958b\u653e\uff08\u8f49\u751f\u8cc7\u8a0a\uff1a\u66ab\u7121\uff09\u3002</span>');
      else sys('<span class="text-slate-300">\u4f60\u5df2\u8d70\u904e\u4e00\u6b21\u8f2a\u8ff4\u3002\u96c6\u9f4a\u516b\u8077\u696d\u7684\u300c\u4e0d\u5c48\u7684\u547d\u904b\u300d\uff08\u76ee\u524d ' + fateHave() + '\uff0f8\uff09\uff0c\u51a5\u738b\u57df\u624d\u6703\u518d\u6b21\u56de\u61c9\u3002</span>');
      return;
    }
    if ((player.lv || 1) < 100) { sys('<span class="text-red-400">\u51a5\u738b\u57df\u53ea\u63a5\u7d0d Lv100 \u7684\u9748\u9b42\uff08\u4f60\u76ee\u524d Lv' + (player.lv || 1) + '\uff09\u3002</span>'); return; }
    if (S().riftRun) { sys('<span class="text-amber-300">\u4f60\u4ecd\u8eab\u5728\u6642\u7a7a\u88c2\u75d5\u4e4b\u4e2d\uff0c\u5148\u96e2\u958b\u624d\u80fd\u8d70\u5411\u51a5\u738b\u57df\u3002</span>'); return; }
    var go = function () {
      player.hadesUnlocked = true;
      var r = (typeof window.doRebirth === 'function') ? window.doRebirth(true) : { ok: false, msg: '\u8f2a\u8ff4\u8f49\u751f\u672a\u555f\u7528\u3002' };
      if (!r || !r.ok) { sys('<span class="text-red-400">' + ((r && r.msg) || '\u8f2a\u8ff4\u5931\u6557') + '</span>'); return; }
      sys('<span class="font-bold" style="color:#fda4af;">\u51a5\u738b\u57df\u541e\u6c92\u4e86\u4f60\u534a\u751f\u7684\u4fee\u70ba\u3002\u9ed1\u6697\u9000\u53bb\u6642\uff0c\u4f60\u5728\u8aaa\u8a71\u4e4b\u5cf6\u7684\u6d77\u98a8\u4e2d\u91cd\u65b0\u775c\u958b\u96d9\u773c\u3002</span>');
      try { setMapSelectors('town_talking'); changeMap(true); } catch (e) {}
      try { saveGame(); } catch (e) {}
    };
    var msg = '\u26b0\ufe0f \u8f2a\u8ff4\u958b\u59cb\n\n\u9032\u5165\u51a5\u738b\u57df\u5c31\u6703\u8f2a\u8ff4\u8f49\u751f\uff1a\u7b49\u7d1a\u56de\u5230 1\u3001\u7d93\u9a57\u6b78\u96f6\uff0c\u4e26\u50b3\u9001\u56de\u8aaa\u8a71\u4e4b\u5cf6\u3002\n\u5c6c\u6027\u3001\u6280\u80fd\u3001\u88dd\u5099\u3001\u80cc\u5305\u90fd\u4fdd\u7559\uff08Lv50\uff5e100 \u7684 51 \u9ede\u5347\u7d1a\u9ede\u6578\u6536\u56de\uff0c\u7df4\u56de\u4f86\u518d\u62ff\uff09\uff1b\u63db\u4f86\u5c6c\u6027\u4e0a\u9650 200\u3001\u88dd\u5099\u4e0d\u9650\u8077\u696d\u3001\u9762\u677f\u80fd\u529b +50\u3002\n\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u8f2a\u8ff4\u4e00\u6b21\uff0c\u78ba\u5b9a\u8981\u9032\u5165\u55ce\uff1f';
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u26b0\ufe0f \u8f2a\u8ff4\u958b\u59cb', message: msg, okText: '\u9032\u5165\u51a5\u738b\u57df', cancelText: '\u53d6\u6d88', danger: true, onOk: go });
    else if (confirm(msg)) go();
  };
  window.unlockHades = window.enterHades;   
  if (typeof window.renderRiftEntrance === 'function') {
    var oEnt = window.renderRiftEntrance;
    window.renderRiftEntrance = function (container) {
      var r = oEnt.apply(this, arguments);
      try {
        var box = container && container.querySelector('button[onclick="enterRift()"]');
        if (box && !container.querySelector('#afk-ds-box')) {
          var cores = coreCnt(), keys = invCnt('afk_abyss_key');
          var MWx = window.__afkMatWh, tsHave = TS.filter(function (id) { return invCnt(id) > 0 || !!(MWx && MWx.on() && MWx.wh(id) > 0); }).length;   
          var fbOk = true; try { var FBB = window.__afkFinalBoss, fr = FBB && FBB.rec ? FBB.rec() : null; if (FBB && FBB.rec) fbOk = !!(fr && !fr.pending); } catch (e) {}   
          var dsHtml = ('<button id="afk-ds-btn" onclick="enterDreamStar()" class="btn w-full py-4 text-xl font-bold ' + (cores >= SOLO_CORES ? 'bg-fuchsia-950 hover:bg-fuchsia-900 border-fuchsia-500' : 'bg-slate-700 border-slate-500 opacity-70') + ' border text-white shadow-lg">\ud83c\udf0c \u6697\u5922\u661f\u8ff4\u30fb\u55ae\u4eba\uff08\u9f9c\u88c2\u4e4b\u6838 ' + cores.toLocaleString() + '\uff0f' + SOLO_CORES + '\uff09</button>'
            + '<button id="afk-ds-multi" onclick="enterDreamStar(\'multi\')" class="btn w-full py-2 font-bold bg-slate-800 border border-slate-600 text-slate-300">\ud83d\udc65 \u6697\u5922\u661f\u8ff4\u30fb\u591a\u4eba\uff08\u5883\u6ec5\u4ea1\u57df\u9470\u5319 ' + keys + '\uff09\u2014 \u5c1a\u672a\u958b\u653e</button>'
            );   
          var hdHtml = (''
            + (player.rebirth > 0
              ? '<button id="afk-hades-btn" onclick="enterHades()" class="btn w-full py-3 font-bold bg-rose-950 border border-rose-700 text-rose-200 ' + (fateHave() >= 8 ? '' : 'opacity-80') + '">\u26b0\ufe0f \u6642\u7a7a\u88c2\u75d5-\u51a5\u738b\u57df\u30fb\u7b2c\u4e8c\u6b21\u8f49\u751f\uff08\u4e0d\u5c48\u7684\u547d\u904b ' + fateHave() + '\uff0f8\uff1b\u8f49\u751f\u8cc7\u8a0a\uff1a\u66ab\u7121\uff09</button>'
              : '<button id="afk-hades-btn" onclick="enterHades()" ' + (tsHave >= 6 && fbOk ? '' : 'disabled ') + 'class="btn w-full py-3 font-bold ' + (tsHave >= 6 && fbOk ? 'bg-rose-900 hover:bg-rose-800 border-rose-500' : 'bg-slate-800 border-slate-600 opacity-60') + ' border text-white">\u26b0\ufe0f \u9032\u5165\u6642\u7a7a\u88c2\u75d5-\u51a5\u738b\u57df\u30fb\u8f2a\u8ff4\u8f49\u751f\uff08\u6642\u7a7a\u6750\u6599 ' + tsHave + '\uff0f6 \u7a2e\uff0c\u9700 Lv100' + (fbOk ? '' : '\uff0c\u8981\u5148\u6311\u6230\u904e\u6700\u7d42\u982d\u76ee\u300c\u5e2d\u7433\u300d') + '\uff09</button>')
          );
          box.insertAdjacentHTML('afterend', '<div id="afk-ds-box" class="flex flex-col gap-2">' + (dsOn ? dsHtml : '') + (hadesOn ? hdHtml : '') + '</div>');
        }
      } catch (e) {}
      return r;
    };
  }

  
  if (typeof window._renderMobsImpl === 'function') {
    var oRender = window._renderMobsImpl;
    window._renderMobsImpl = function () {
      var r = oRender.apply(this, arguments);
      try {
        (mapState.mobs || []).forEach(function (m) {
          if (!m || !m._dsName) return;
          var nmEl = document.querySelector('.mob-target[data-uid="' + m.uid + '"] .mob-name');
          if (!nmEl) return;
          var tg = nmEl.previousElementSibling;
          if (!tg || !tg.classList.contains('afk-ds-tag')) { tg = document.createElement('div'); tg.className = 'afk-ds-tag text-[11px] font-bold text-center'; tg.style.color = '#c084fc'; nmEl.parentNode.insertBefore(tg, nmEl); }
          tg.textContent = m._dsName + (holy(m) ? '\u3010\u8056\u7d50\u754c\u3011' : '');
        });
      } catch (e) {}
      return r;
    };
  }

  window.__afkDreamStar = { coreCnt: coreCnt, FATE_IDS: FATE_IDS, fateHave: function () { return fateHave(); }, on: on, pool: pool, randomAscRelic: randomAscRelic, timeline: timeline, NAME: NAME };
  console.log('[AFK-dreamstar] \u5df2\u555f\u7528\uff1a\u6697\u5922\u661f\u8ff4\uff08\u55ae\u6a5f\u7248\uff09');
})();

}catch(e){try{console.error("[pack] afk-dreamstar.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('corrupt')) return;
  if (typeof DB === 'undefined' || typeof ANTHARAS_AREA_BOSS === 'undefined' || typeof window.antharasOnBossKill !== 'function' || typeof window.enterOblivionMap !== 'function') {
    console.warn('[AFK-corrupt] \u627e\u4e0d\u5230\u5b89\u5854\u745e\u65af\u526f\u672c\uff0c\u7565\u904e'); return;
  }

  var PARTS = ['\u5de2\u7a74\u5165\u53e3', '\u5de2\u7a74\u901a\u9053', '\u5de2\u7a74\u6df1\u8655', '\u68f2\u606f\u5730'];
  var DRAGONS = {
    fafurion: { pre: '\u7834\u6ec5', dragon: '\u6cd5\u5229\u6602', ele: 'water', res: 'resWater', doll: 'doll_\u6cd5\u5229\u6602', color: '#38bdf8',
      minions: [['\u7834\u6ec5\u7684\u6df1\u6df5\u6c34\u9748', '\u6df1\u6df5\u6c34\u9748'], ['\u7834\u6ec5\u7684\u9bca\u9b5a', '\u9bca\u9b5a'], ['\u7834\u6ec5\u7684\u6c34\u5143\u7d20\u5b88\u8b77\u8005', '\u6c34\u5143\u7d20\u5b88\u8b77\u8005']],
      bosses: [['\u7834\u6ec5\u7684\u6c34\u7cbe\u9748\u738b', '\u6c34\u7cbe\u9748\u738b'], ['\u7834\u6ec5\u7684\u6c34\u9748\u4e4b\u4e3b', '\u6c34\u9748\u4e4b\u4e3b'], ['\u7834\u6ec5\u7684\u5361\u666e', '\u51a5\u6cd5\u8ecd\u738b\u6d77\u9732\u62dc']],
      skills: { breath: '\u5bd2\u51b0\u5674\u5410', crack: '\u6c34\u9f8d\u6f29\u6e26', quake: '\u51b0\u6cb3\u885d\u64ca' } },
    valakas: { pre: '\u6df1\u6df5', dragon: '\u5df4\u62c9\u5361\u65af', ele: 'fire', res: 'resFire', doll: 'doll_\u5df4\u62c9\u5361\u65af', color: '#f97316',
      minions: [['\u6df1\u6df5\u7684\u706b\u7130\u6230\u58eb', '\u6697\u9ed1\u706b\u7130\u6230\u58eb'], ['\u6df1\u6df5\u7684\u706b\u7130\u5f13\u7bad\u624b', '\u6697\u9ed1\u706b\u7130\u5f13\u7bad\u624b'], ['\u6df1\u6df5\u7684\u7194\u5ca9\u9ad8\u5d19', '\u7194\u5ca9\u9ad8\u5d19']],
      bosses: [['\u6df1\u6df5\u7684\u963f\u897f\u5854\u57fa\u5967', '\u706b\u7130\u963f\u897f\u5854\u57fa\u5967'], ['\u6df1\u6df5\u7684\u4f0a\u5f17\u5229\u7279', '\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279'], ['\u6df1\u6df5\u7684\u706b\u9748\u4e4b\u4e3b', '\u706b\u9748\u4e4b\u4e3b']],
      skills: { breath: '\u70c8\u7130\u5674\u5410', crack: '\u7194\u5ca9\u7206\u88c2', quake: '\u706b\u5c71\u9707\u64ca' } },
    lindvior: { pre: '\u707d\u5384', dragon: '\u6797\u5fb7\u62dc\u723e', ele: 'wind', res: 'resWind', doll: 'doll_\u6797\u5fb7\u62dc\u723e', color: '#4ade80',
      minions: [['\u707d\u5384\u7684\u6df1\u6df5\u98a8\u9748', '\u6df1\u6df5\u98a8\u9748'], ['\u707d\u5384\u7684\u98db\u9f8d', '\u98db\u9f8d'], ['\u707d\u5384\u7684\u7ffc\u9f8d', '\u7ffc\u9f8d']],
      bosses: [['\u707d\u5384\u7684\u98a8\u7cbe\u9748\u738b', '\u98a8\u7cbe\u9748\u738b'], ['\u707d\u5384\u7684\u98a8\u9748\u4e4b\u4e3b', '\u98a8\u9748\u4e4b\u4e3b'], ['\u707d\u5384\u7684\u98a8\u4e4b\u7259', '\u98a8\u4e4b\u7259']],
      skills: { breath: '\u98b6\u98a8\u5674\u5410', crack: '\u771f\u7a7a\u88c2\u5203', quake: '\u9f8d\u6372\u885d\u64ca' } }
  };
  var ELE_RES = { water: 'resWater', fire: 'resFire', wind: 'resWind', earth: 'resEarth' };
  var ELE_N = { water: '\u6c34', fire: '\u706b', wind: '\u98a8', earth: '\u5730' };

  
  var MAT = { scale: '\u9c57', bone: '\u9aa8', claw: '\u722a', blood: '\u8840', flesh: '\u8089', fang: '\u7259', eye: '\u773c', heart: '\u5fc3' };
  Object.keys(DRAGONS).forEach(function (key) {
    var C = DRAGONS[key];
    Object.keys(MAT).forEach(function (part) {
      var id = 'mat_' + key + '_' + part; if (DB.items[id]) return;
      var a = DB.items['mat_antharas_' + part] || {};
      DB.items[id] = { n: C.dragon + '\u4e4b' + MAT[part], type: 'etc', p: a.p || 1000, c: 'text-amber-300', noUse: true, gachaWeight: 0,
        img: 'assets/icons/items/' + C.dragon + '\u4e4b' + MAT[part] + '.png',
        d: '\u53d6\u81ea' + C.pre + '\u7684' + C.dragon + '\u7684\u9f8d\u4e4b\u7d20\u6750\uff08' + MAT[part] + '\uff09\uff0c\u4ecd\u6b98\u7559\u53e4\u9f8d\u6c23\u606f\u3002\u540c\u4e00\u689d\u9f8d\u7684\u5fc3\u3001\u722a\u3001\u773c\u3001\u7259\u3001\u8089\u3001\u9aa8\u3001\u8840\u3001\u9c57\u5404 1 \u500b\uff0c\u53ef\u4ee5\u8acb\u827e\u683c\u5c3c\u7d72\u5316\u6210\u9f8d\u5370\u788e\u7247\uff1b\u5fc3\u3001\u9c57\u3001\u9aa8\u4e5f\u662f\u9f8d\u4e4b\u76d4\u7532\u7684\u6750\u6599\u3002' };   
    });
  });

  
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var reSkill = function (m, sk, ele) {
    Object.keys(m).forEach(function (f) {
      if (!/^mag\d*$/.test(f) || !m[f] || typeof m[f] !== 'object') return;
      var g = m[f];
      if (g.ele === 'earth') g.ele = ele;
      if (g.skn === '\u5287\u6bd2\u5674\u5410') g.skn = sk.breath;
      else if (g.skn === '\u5730\u88c2\u8853' || g.skn === '\u5730\u9762\u9707\u88c2') g.skn = sk.crack;
      else if (g.skn === '\u5c6c\u6027\u5674\u5410') g.skn = sk.breath;
      else if (g.skn === '\u7926\u77f3\u6295\u64f2') g.skn = sk.quake;
    });
  };
  var aliasPairs = [], allMaps = [], finals = {}, areasOf = {}, keyOfMap = {};
  
  var STAGES = ['\u72c2\u6012', '\u767c\u760b', '\u7672\u72c2', '\u58ae\u843d', '\u6ec5\u5875', '\u6642\u7a7a'];
  var grow = function (m) {
    m.hp = Math.round((m.hp || 1) * 1.1); m.lv = (m.lv || 95) + 1;
    if (m.db != null) m.db = Math.round(m.db * 1.01);
    if (Array.isArray(m.dmg)) m.dmg = [m.dmg[0], Math.max(1, Math.round(m.dmg[1] * 1.01))];
    Object.keys(m).forEach(function (f) { if (/^mag\d*$/.test(f) && m[f] && typeof m[f] === 'object' && m[f].db != null) m[f].db = Math.round(m[f].db * 1.01); });
  };
  var chainUp = function (ids, names) {   
    ids.forEach(function (id, i) {
      var m = DB.mobs[id]; if (!m) return;
      m.n = names[i]; m._afkDragonStage = i + 1;
      if (i < ids.length - 1) { m.transformTo = ids[i + 1]; m.transformHpPct = 0.01; m.transformFxText = names[i] + '\u9677\u5165' + STAGES[i]; m.transformLogText = '\u7684\u529b\u91cf\u518d\u5ea6\u66b4\u8d70\uff0c\u5316\u70ba\u300c' + STAGES[i] + '\u300d\u578b\u614b'; }
      else { delete m.transformTo; delete m.transformHpPct; delete m.transformFxText; delete m.transformLogText; }
    });
  };
  var extend = function (ids, names, fromIdx) {   
    for (var i = fromIdx; i < 7; i++) { if (DB.mobs[ids[i]]) continue; var m = clone(DB.mobs[ids[i - 1]]); m.n = names[i]; grow(m); DB.mobs[ids[i]] = m; }
  };
  Object.keys(DRAGONS).forEach(function (key) {
    var C = DRAGONS[key], ids = {};
    var mk = function (id, tpl, n, anim, extra) {
      var b = DB.mobs[tpl]; if (!b) return null;
      var m = clone(b); m.n = n; m.e = C.ele; reSkill(m, C.skills, C.ele);
      if (extra) Object.keys(extra).forEach(function (k) { m[k] = extra[k]; });
      m.afkCorrupt = key;
      DB.mobs[id] = m; ids[id] = 1;
      if (anim) aliasPairs.push([n, anim]);
      return id;
    };
    var p = 'cr_' + key + '_';
    mk(p + 'm1', 'ant_kama_nan', C.minions[0][0], C.minions[0][1]);
    mk(p + 'm2', 'ant_kama_flame', C.minions[1][0], C.minions[1][1]);
    mk(p + 'm3', 'ant_earth_wild_dragon', C.minions[2][0], C.minions[2][1]);
    mk(p + 'b1', 'ant_kama_flame_king', C.bosses[0][0], C.bosses[0][1]);
    mk(p + 'b2', 'ant_kama_nan_king', C.bosses[1][0], C.bosses[1][1]);
    mk(p + 'b3', 'ant_kama_king', C.bosses[2][0], C.bosses[2][1]);
    var dn = [C.pre + '\u7684' + C.dragon].concat(STAGES.map(function (st) { return C.pre + '\u7684' + st + C.dragon; }));
    var di = [1, 2, 3, 4, 5, 6, 7].map(function (i) { return p + 'd' + i; });
    mk(di[0], 'ant_antharas_eroded', dn[0], C.dragon);
    mk(di[1], 'ant_antharas_fury', dn[1], C.dragon);
    mk(di[2], 'ant_antharas_mad', dn[2], C.dragon);
    extend(di, dn, 3);
    dn.slice(3).forEach(function (n) { aliasPairs.push([n, C.dragon]); });
    chainUp(di, dn);
    var n3 = dn[6];
    finals[key] = n3;
    
    var maps = PARTS.map(function (part, i) { return 'cr_' + key + (i < 3 ? '_nest_' + (i + 1) : '_lair'); });
    areasOf[key] = maps;
    maps.forEach(function (mp, i) {
      allMaps.push(mp); keyOfMap[mp] = key;
      var nm = C.pre + '\u7684' + C.dragon + PARTS[i];
      ANTHARAS_AREA_NAMES[mp] = nm;
      ANTHARAS_AREA_BOSS[mp] = [p + 'b1', p + 'b2', p + 'b3', p + 'd1'][i];
      DB.maps[mp] = i < 2 ? [p + 'm1', p + 'm2'] : (i === 2 ? [p + 'm1', p + 'm2', p + 'm3'] : [p + 'm3']);
      try { if (typeof AREA_1920 !== 'undefined') AREA_1920.add(nm); } catch (e) {}
      try { if (typeof HUNT_BGM !== 'undefined') HUNT_BGM[mp] = ['music128', 'music130', 'music130', 'music133'][i]; } catch (e) {}
    });
    
    if (typeof MOB_DROPS !== 'undefined') {
      var src = function (n) { return (MOB_DROPS[n] || []).map(function (x) { return x.slice(); }); };
      MOB_DROPS[C.minions[0][0]] = src('\u5580\u746a\u5357'); MOB_DROPS[C.minions[1][0]] = src('\u5580\u746a\u7130'); MOB_DROPS[C.minions[2][0]] = src('\u5927\u5730\u8352\u9f8d');
      MOB_DROPS[C.bosses[0][0]] = src('\u5580\u746a\u7130\u738b'); MOB_DROPS[C.bosses[1][0]] = src('\u5580\u746a\u5357\u738b'); MOB_DROPS[C.bosses[2][0]] = src('\u5580\u746a\u738b');
      
      var fin = src('\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af').filter(function (x) { return x[0] !== 'item_sealed_earth_eye'; }).map(function (x) {
        var m = /^mat_antharas_(\w+)$/.exec(x[0]); return m ? ['mat_' + key + '_' + m[1], x[1]] : x;
      });
      if (DB.items[C.doll]) fin.push([C.doll, 1]);
      MOB_DROPS[n3] = fin;
    }
  });
  
  try {
    var AOLD = '\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af';
    var an = ['\u88ab\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af'].concat(STAGES.map(function (st) { return '\u88ab\u4fb5\u8755\u7684' + st + '\u5b89\u5854\u745e\u65af'; }));
    var ai = ['ant_antharas_eroded', 'ant_antharas_fury', 'ant_antharas_mad', 'ant_antharas_s4', 'ant_antharas_s5', 'ant_antharas_s6', 'ant_antharas_s7'];
    if (DB.mobs.ant_antharas_mad) {
      DB.mobs.ant_antharas_mad.n = an[2];
      extend(ai, an, 3);
      chainUp(ai, an);
      window.__afkAntFinal = an[6];
      if (typeof MOB_DROPS !== 'undefined' && MOB_DROPS[AOLD]) { MOB_DROPS[an[6]] = MOB_DROPS[AOLD]; delete MOB_DROPS[AOLD]; }
      an.slice(2).forEach(function (n) { aliasPairs.push([n, AOLD]); });
      try { if (typeof CARD_DROP_ALIAS !== 'undefined') { delete CARD_DROP_ALIAS[AOLD]; CARD_DROP_ALIAS[an[6]] = an[0]; } } catch (e) {}
    }
  } catch (e) { console.warn('[AFK-corrupt] \u5b89\u5854\u745e\u65af\u4e03\u968e', e); }

  
  try {
    if (typeof CARD_REGIONS !== 'undefined' && typeof CARD_MOB_INFO !== 'undefined') {
      var RSTAT = { fafurion: 'resWater', valakas: 'resFire', lindvior: 'resWind' };
      Object.keys(DRAGONS).forEach(function (key) {
        var C = DRAGONS[key], rk = 'cr_' + key, maps = areasOf[key];
        if (!CARD_REGIONS.some(function (r) { return r.key === rk; })) CARD_REGIONS.push({ key: rk, name: C.pre + C.dragon + '\u5de2\u7a74', stat: RSTAT[key], vals: [1, 2, 3, 4, 5], maps: maps });
        var names = [];
        var reg = function (id, mk) {
          var mob = DB.mobs[id]; if (!mob) return; var n = mob.n;
          if (names.indexOf(n) < 0) names.push(n);
          if (!CARD_MOB_INFO[n]) CARD_MOB_INFO[n] = { id: id, mob: mob };
          (CARD_MOB_REGIONS[n] = CARD_MOB_REGIONS[n] || []); if (CARD_MOB_REGIONS[n].indexOf(rk) < 0) CARD_MOB_REGIONS[n].push(rk);
          (CARD_MOB_MAPS[n] = CARD_MOB_MAPS[n] || []); if (CARD_MOB_MAPS[n].indexOf(mk) < 0) CARD_MOB_MAPS[n].push(mk);
        };
        var p = 'cr_' + key + '_';
        reg(p + 'm1', maps[0]); reg(p + 'm2', maps[0]); reg(p + 'm3', maps[2]);
        reg(p + 'b1', maps[0]); reg(p + 'b2', maps[1]); reg(p + 'b3', maps[2]); reg(p + 'd1', maps[3]);
        try { if (typeof _CARD_MAP_NAMES !== 'undefined') maps.forEach(function (mk) { _CARD_MAP_NAMES[mk] = ANTHARAS_AREA_NAMES[mk]; }); } catch (e) {}
        names.sort(function (a, b) { return (CARD_MOB_INFO[a].mob.lv || 0) - (CARD_MOB_INFO[b].mob.lv || 0); });
        CARD_REGION_MOBS[rk] = names;
        if (typeof CARD_DROP_ALIAS !== 'undefined') CARD_DROP_ALIAS[finals[key]] = DB.mobs[p + 'd1'].n;
        names.forEach(function (n) {
          CARD_TIERS.forEach(function (ct) {
            var id = cardId(n, ct.t); if (DB.items[id]) return;
            DB.items[id] = { n: n + ' \u7684' + ct.sfx, type: 'misc', eff: 'card', cardTier: ct.t, cardMob: n, c: ct.col, img: ct.img, p: ct.price, gachaWeight: ct.weight,
              d: '\u5c01\u8457\u300c' + n + '\u300d\u8eab\u5f71\u7684\u602a\u7269\u5361\u7247\uff0c\u5361\u9762\u96b1\u7d04\u900f\u8457\u9f8d\u606f\u4fb5\u8755\u7684\u75d5\u8de1\u3002\u4f7f\u7528\u5f8c\u5728\u5361\u7247\u6536\u96c6\u518a\u767b\u9304\uff08' + ct.sfx + '\u6548\u679c\uff09\u3002' };
          });
        });
      });
    }
  } catch (e) { console.warn('[AFK-corrupt] \u5361\u7247', e); }

  
  try {
    var SETS = ['MOB_ANIM_NAMES', 'MOB_ANIM_BAKED_SHADOW', 'MOB_SHADOW_TINT', 'MOB_ANIM_BIG', 'MOB_ANIM_SMALL', 'MOB_ANIM_SPRITE_SHADOW', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_8DIR'];
    var OBJS = ['MOB_ANIM_SKILL_FX', 'MOB_YLIFT', 'MOB_ANIM_DEATH_FX', 'BOSS_ENTRANCE_FX', 'MOB_HURT_SFX', 'MOB_KILL_SFX', 'MOB_ATTACK_SFX'];
    var get = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };   
    var setObjs = SETS.map(get), objObjs = OBJS.map(get), names = get('MOB_ANIM_NAMES');
    aliasPairs.forEach(function (pr) {
      var n = pr[0], target = (typeof MOB_ANIM_ALIAS !== 'undefined' && MOB_ANIM_ALIAS[pr[1]]) || pr[1];
      if (!names || !names.has(pr[1])) return;   
      MOB_ANIM_ALIAS[n] = target;
      setObjs.forEach(function (s) { if (s && s.has && s.has(pr[1])) s.add(n); });
      objObjs.forEach(function (o) { if (o && o[pr[1]] != null && o[n] == null) o[n] = o[pr[1]]; });
    });
  } catch (e) { console.warn('[AFK-corrupt] \u52d5\u756b alias', e); }

  
  try { if (Array.isArray(window.__afkCorruptDragonMaps)) allMaps.forEach(function (m) { if (window.__afkCorruptDragonMaps.indexOf(m) < 0) window.__afkCorruptDragonMaps.push(m); }); } catch (e) {}
  window.__afkNoOfflineMaps = (window.__afkNoOfflineMaps || []).concat(allMaps);

  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var cur = function () { var s = S(); return (s.antharas && s._afkDragon && DRAGONS[s._afkDragon]) ? s._afkDragon : null; };
  var inMap = function () { var k = cur(); return k && keyOfMap[mapState.current] === k; };

  
  var ctx = null;   
  var withCtx = function (k, fn) { var o = ctx; ctx = k; try { return fn(); } finally { ctx = o; } };
  var oRef = window.antharasRoleRef;
  window.antharasRoleRef = function (role) {
    var r = oRef.apply(this, arguments);
    if (r && ctx) r.savedDay = Math.max(0, Math.floor(Number(role && role['afkClearDay_' + ctx]) || 0));
    return r;
  };
  var oKey = window.antharasRoleClearKey;
  window.antharasRoleClearKey = function () { var k = oKey.apply(this, arguments); return ctx ? k + '__' + ctx : k; };
  var oClaim = window.antharasClaimDailyClear;
  window.antharasClaimDailyClear = function () {
    if (!ctx) return oClaim.apply(this, arguments);
    var roles = [player].concat((player.allies || []).filter(Boolean));
    var keep = roles.map(function (r) { return r.antharasClearDay; });
    var res = oClaim.apply(this, arguments);
    var today = (typeof antharasDayKey === 'function') ? antharasDayKey() : 0;
    roles.forEach(function (r, i) { if (res && res.ok) r['afkClearDay_' + ctx] = today; r.antharasClearDay = keep[i]; });
    return res;
  };

  
  window.afkCorruptEnter = function (key) {
    var C = DRAGONS[key]; if (!C) return;
    if (S().antharas) { logSys('\u4f60\u65e9\u5df2\u8eab\u5728\u9f8d\u4e4b\u5de2\u7a74\u3002'); return; }
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(areasOf[key][0])) return;
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
      logSys('\u4f60\u7684\u8eab\u8ec0\u4e0d\u807d\u4f7f\u559a\uff08\u77f3\u5316\uff0f\u9ebb\u75fa\uff0f\u51b0\u51cd\uff0f\u6688\u7729\uff09\uff0c\u8e0f\u4e0d\u9032\u5de2\u7a74\u3002'); return;
    }
    var used = withCtx(key, function () { return antharasPartyUsedToday(); });
    if (used.length) { logSys('<span class="text-amber-300">\u968a\u4f0d\u4e2d\u7684 ' + used.map(function (r) { return r.name; }).join('\u3001') + ' \u4eca\u65e5\u5df2\u901a\u95dc' + C.pre + '\u7684' + C.dragon + '\u5de2\u7a74\uff1b\u8acb\u66f4\u63db\u6216\u89e3\u6563\u5df2\u4f7f\u7528\u6b21\u6578\u7684\u50ad\u5175\u5f8c\u518d\u9032\u5165\uff08\u6bcf\u5929 00:00\uff08\u53f0\u7063\u6642\u9593\uff09\u91cd\u7f6e\uff09\u3002</span>'); return; }
    var s = S(); s.antharas = 1; s._antAdvance = false; s._afkDragon = key;
    logSys('<span class="font-bold" style="color:' + C.color + '">\u4f60\u8e0f\u5165\u4e86' + C.pre + '\u7684' + C.dragon + '\u5de2\u7a74\uff0c\u7a7a\u6c23\u88e1\u6eff\u662f\u9f8d\u606f\u7684\u707c\u71b1\u3002</span><span class="text-amber-200"> \u5340\u5167\u7121\u6cd5\u9078\u64c7\u5730\u5716\uff0c\u4e5f\u7121\u6cd5\u4f7f\u7528\u50b3\u9001\u8853\u8207\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\uff1b\u64ca\u6557\u5404\u5340\u982d\u76ee\u5c07\u81ea\u52d5\u6df1\u5165\u3002\u5de2\u7a74\u88e1\u7030\u6f2b\u8457' + ELE_N[C.ele] + '\u5c6c\u6027\u7684\u4fb5\u8755\u4e4b\u529b\uff08\u6bcf\u79d2\u53d7\u5230\u5c6c\u6027\u50b7\u5bb3\uff09\u3002</span>');
    enterOblivionMap(areasOf[key][0]);
    try { if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal(); } catch (e) {}
    try { updateUI(); saveGame(); } catch (e) {}
  };

  
  
  
  var dreamNow = function () { try { return !!(window.__afkDreamHell && window.__afkDreamHell.on()); } catch (e) { return false; } };
  var FIN7 = {}, FIN3 = {};
  Object.keys(finals).forEach(function (key) {
    var p = 'cr_' + key + '_', f3 = DB.mobs[p + 'd3'] && DB.mobs[p + 'd3'].n, f7 = finals[key];
    if (!f3) return; FIN7[key] = f7; FIN3[key] = f3;
    try { if (typeof MOB_DROPS !== 'undefined' && MOB_DROPS[f7]) MOB_DROPS[f3] = MOB_DROPS[f7]; } catch (e) {}
    try { if (typeof CARD_DROP_ALIAS !== 'undefined' && CARD_DROP_ALIAS[f7]) CARD_DROP_ALIAS[f3] = CARD_DROP_ALIAS[f7]; } catch (e) {}
    Object.defineProperty(finals, key, { enumerable: true, configurable: true, get: function () { return dreamNow() ? FIN7[key] : FIN3[key]; } });
  });
  try {
    var A3 = DB.mobs.ant_antharas_mad && DB.mobs.ant_antharas_mad.n, A7 = window.__afkAntFinal;
    if (A3 && A7 && A3 !== A7) {
      if (typeof MOB_DROPS !== 'undefined' && MOB_DROPS[A7]) MOB_DROPS[A3] = MOB_DROPS[A7];
      if (typeof CARD_DROP_ALIAS !== 'undefined' && CARD_DROP_ALIAS[A7]) CARD_DROP_ALIAS[A3] = CARD_DROP_ALIAS[A7];
      Object.defineProperty(window, '__afkAntFinal', { configurable: true, get: function () { return dreamNow() ? A7 : A3; }, set: function () {} });
      FIN7.antharas = A7; FIN3.antharas = A3;
    }
  } catch (e) { console.warn('[AFK-corrupt] \u5b89\u5854\u745e\u65af\u4e09\uff0f\u4e03\u968e', e); }
  var stopAt3 = function (m) { if (m && m._afkDragonStage === 3 && m.transformTo && !dreamNow()) { delete m.transformTo; delete m.transformHpPct; delete m.transformFxText; delete m.transformLogText; } };
  if (typeof window.doMobTransform === 'function') {
    var oTf = window.doMobTransform;
    window.doMobTransform = function (idx) { var r = oTf.apply(this, arguments); try { stopAt3(mapState.mobs[idx]); } catch (e) {} return r; };
  }
  
  var oTickTf = window.tick;
  window.tick = function () { var r = oTickTf.apply(this, arguments); try { if (S().ticks % 10 === 0 && S().antharas) (mapState.mobs || []).forEach(stopAt3); } catch (e) {} return r; };

  
  var oBossKill = window.antharasOnBossKill;
  window.antharasOnBossKill = function (bossName) {
    var key = cur(); if (!key) return oBossKill.apply(this, arguments);
    var C = DRAGONS[key], s = S();
    if (bossName === finals[key]) {
      s.antharas = 0; s._antAdvance = false; s._afkDragon = null;
      logSys('<span class="font-bold" style="color:' + C.color + '">' + finals[key] + '\u8f5f\u7136\u5012\u5730\uff0c\u5de2\u7a74\u7684\u7634\u6c23\u96a8\u4e4b\u6563\u53bb\u3002</span>\u4f60\u8207\u540c\u884c\u7684\u50ad\u5175\u5e36\u8457\u4eca\u65e5\u7684\u6230\u679c\uff0c\u56de\u5230\u4e86\u5a01\u9813\u6751\u3002');
      setMapSelectors('town_witon'); changeMap(true);
      if (!s.ff) saveGame();
      return;
    }
    var next = Math.min(4, (s.antharas || 1) + 1); s.antharas = next;
    var mp = areasOf[key][next - 1];
    logSys('<span class="font-bold" style="color:' + C.color + '">\u5b88\u8b77\u8005\u5012\u4e0b\u4e86\u3002\u4f60\u8e0f\u8457\u9f8d\u8840\uff0c\u8d70\u5411\u66f4\u6df1\u8655\u2014\u2014' + ANTHARAS_AREA_NAMES[mp] + '\u3002</span>');
    enterOblivionMap(mp);
    if (!s.ff) saveGame();
  };
  var oKill = window.killMob;
  window.killMob = function (idx) {
    var key = cur(), m = mapState.mobs[idx];
    if (key && m && !m._dead && m.n === finals[key] && !(m.transformTo) && mapState.current === areasOf[key][3]) {
      var res = withCtx(key, function () { return antharasClaimDailyClear(); });
      if (!res.ok) {
        if (res.storageError) { m.curHp = 1; logSys('<span class="text-red-400 font-bold">\u901a\u95dc\u7d00\u9304\u66ab\u6642\u7121\u6cd5\u5beb\u5165\uff0c\u982d\u76ee\u6062\u5fa9 1 HP\uff1b\u8acb\u518d\u6b21\u653b\u64ca\u91cd\u8a66\u3002</span>'); return; }
        m._dead = true; m.curHp = 0;
        var s = S(); s.antharas = 0; s._antAdvance = false; s._afkDragon = null;
        logSys('<span class="text-amber-300 font-bold">' + ((res.names || []).join('\u3001') || '\u968a\u4f0d\u4e2d\u7684\u89d2\u8272') + ' \u4eca\u65e5\u5df2\u5b8c\u6210\u904e\u9019\u5ea7\u526f\u672c\uff0c\u672c\u6b21\u4e0d\u91cd\u8907\u7d50\u7b97\u901a\u95dc\u8207\u6389\u843d\u3002</span>');
        setMapSelectors('town_witon'); changeMap(true); try { saveGame(); } catch (e) {}
        return;
      }
    }
    var r = oKill.apply(this, arguments);
    try { if (m && m._dead && !m._afkCrCard && FINAL_ALL.indexOf(m.n) >= 0) { m._afkCrCard = true; finalBonus(m); } } catch (e) {}
    
    try { if (m && m._dead && !m._afkCrCry) { var fk = Object.keys(finals).find(function (k) { return finals[k] === m.n; }); if (fk) { m._afkCrCry = true; var cid = 'afk_contempt_' + DRAGONS[fk].ele; if (DB.items[cid]) gainItem(cid, 1); } } } catch (e) {}    
    return r;
  };
  
  var FINAL_ALL = [FIN7.antharas || '\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af', FIN3.antharas].concat(Object.keys(FIN7).map(function (k) { return FIN7[k]; }), Object.keys(FIN3).map(function (k) { return FIN3[k]; })).filter(Boolean);   
  var finalBonus = function (m) {
    var rx = (typeof window.__afkRelicDropMult === 'function') ? window.__afkRelicDropMult() : 1;
    var rate = (typeof partyDropRate === 'function') ? partyDropRate(0.00001 * rx) : 0.00001 * rx;
    if (typeof CARD_MOB_INFO !== 'undefined' && Math.random() < rate) {
      var names = Object.keys(CARD_MOB_INFO), nm = names[Math.floor(Math.random() * names.length)];
      if (typeof acquireCard === 'function') acquireCard(nm, 4, 1);
    }
    if (DB.items.afk_card_pick && Math.random() < 0.0001) {
      gainItem('afk_card_pick', 1);
      try { logSys('<span class="c-card-diamond font-bold">' + m.n + ' \u7684\u6b98\u9ab8\u4e2d\uff0c\u4e00\u5f35\u947d\u767d\u91d1\u5e7b\u5316\u9583\u8457\u51b7\u5149\u3002</span>'); } catch (e) {}
    }
  };
  
  var oSpawn = window.spawnMob;
  window.spawnMob = function (idx) {
    var key = cur();
    if (!key || mapState.current !== areasOf[key][3]) return oSpawn.apply(this, arguments);
    var id = idx === 1 ? ANTHARAS_AREA_BOSS[mapState.current] : 'cr_' + key + '_m3';
    if (idx === 1 && mapState.mobs.some(function (x) { return x && x.boss && !x._dead; })) return;
    var b = DB.mobs[id]; if (!b) return;
    mapState.mobs[idx] = { ...b, curHp: b.hp, uid: uid(), _born: ++_mobBornSeq, _bornMs: Date.now(), _magCd: {}, justHit: false, st: newMobStatus() };
    applySherineBuff(idx);
    if (b.hard) initHardSkin(mapState.mobs[idx]);
    if (b.boss && typeof vfxBossEntrance === 'function') { try { vfxBossEntrance(mapState.mobs[idx]); } catch (e) {} }
    if (!S().ff) renderMobs();
  };
  
  ['changeMap', 'killPlayer'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function () { var r = o.apply(this, arguments); try { if (!S().antharas) S()._afkDragon = null; } catch (e) {} return r; };
  });

  
  var debuff = new WeakMap();   
  
  var has = function (t, k) { var d = t && debuff.get(t); if (!(d && d[k] > (S().ticks || 0))) return false; try { if (typeof window.__afkRuneImmune === 'function' && window.__afkRuneImmune(t, k)) return false; } catch (e) {} return true; };
  var DEB = [['pot', '\u6b7b\u4ea1\u85e5\u6c34', '\u559d\u6cbb\u7652\u85e5\u6c34\u6703\u8b8a\u6210\u6263\u8840'], ['heal', '\u6b7b\u4ea1\u6cbb\u7642', '\u6cbb\u7652\u9b54\u6cd5\u6703\u8b8a\u6210\u6263\u8840'], ['half', '\u6e1b\u5c11\u6cbb\u7642', '\u53d7\u5230\u7684\u6cbb\u7652\u6548\u679c\u6e1b\u534a']];
  var team = function () { var a = []; if (!player.dead) a.push(player); GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed && (x.curHp || 0) > 0) a.push(x); }); return a; };
  var hurt = function (t, dmg, opts) {
    if (!t || (t === player ? player.dead || player.hp <= 0 : t._downed || t.curHp <= 0)) return false;
    dmg = Math.max(0, Math.floor(dmg));
    var R = window.AFK_RELIC_RUNTIME;
    var context = Object.assign({ kind: 'dot', dotKind: 'healing-reversal', origin: 'healing-reversal', direct: false, main: false }, opts || {});
    if (R) dmg = R.incoming(t, dmg, context.attacker || null, context);
    if (t === player) player.hp -= dmg; else t.curHp -= dmg;
    if (R) R.afterIncoming(t, dmg, context.attacker || null, context);
    if (t === player) { if (player.hp <= 0 && typeof killPlayer === 'function') { killPlayer(); return true; } }
    else if (t.curHp <= 0) { t.curHp = 0; t._downed = true; t._reviveCd = 150; }
    return false;
  };
  
  
  ['_reviveAllyDone', 'reviveInPlace', 'revive'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function (ally) {
      var t = fn === '_reviveAllyDone' ? ally : player;
      try { if (t) debuff.delete(t); } catch (e) {}
      return o.apply(this, arguments);
    };
  });
  if (typeof window.foulWaterHealMult === 'function') {
    var oFw = window.foulWaterHealMult;
    window.foulWaterHealMult = function (t) { var m = oFw.apply(this, arguments); return has(t, 'half') ? m * (typeof window.__afkRuneHalfHeal === 'function' ? window.__afkRuneHalfHeal(t) : 0.5) : m; };
  }
  if (typeof window.rollHealingSpell === 'function') {
    var oRoll = window.rollHealingSpell;
    window.rollHealingSpell = function (sk, dStats, caster, target) {
      var v = oRoll.apply(this, arguments);
      if (v > 0 && has(target, 'heal')) { hurt(target, v); try { if (!S().ff) logCombat('<span class="text-red-400 font-bold">\u3010\u6b7b\u4ea1\u6cbb\u7642\u3011</span>\u6cbb\u7652\u4e4b\u5149\u5316\u70ba\u8150\u8755\uff0c\u53cd\u566c ' + Math.floor(v) + ' \u9ede\u3002', 'enemy'); } catch (e) {} return 0; }
      return v;
    };
  }
  var HEAL_POT = function (id) { return !!id && (id.indexOf('potion_heal') >= 0 || id === 'potion_strong' || id === 'potion_ult' || id === 'new_item_141'); };
  var oUse = window.useItem;
  window.useItem = function (u) {
    var it = has(player, 'pot') ? player.inv.find(function (i) { return i.uid === u; }) : null;
    if (!it || !HEAL_POT(it.id)) return oUse.apply(this, arguments);
    var h0 = player.hp, r = oUse.apply(this, arguments), gain = player.hp - h0;
    if (gain > 0) { player.hp = h0; hurt(player, gain); try { if (!S().ff) logCombat('<span class="text-red-400 font-bold">\u3010\u6b7b\u4ea1\u85e5\u6c34\u3011</span>\u5165\u5589\u7684\u85e5\u6c34\u5316\u4f5c\u6bd2\u6db2\uff0c\u4f60\u53d7\u5230 ' + Math.floor(gain) + ' \u9ede\u50b7\u5bb3\u3002', 'enemy'); } catch (e) {} }
    return r;
  };
  if (typeof window.allyTryPotion === 'function') {
    var oAp = window.allyTryPotion;
    window.allyTryPotion = function (ally) {
      if (!has(ally, 'pot')) return oAp.apply(this, arguments);
      var h0 = ally.curHp, r = oAp.apply(this, arguments), gain = (ally.curHp || 0) - h0;
      if (gain > 0) { ally.curHp = h0; hurt(ally, gain); }
      return r;
    };
  }

  
  var effRes = function (t, ele) { if (window.__afkEleMult) return window.__afkEleMult(t.d || {}, ele, false, true); var d = t.d || {}, v = d[ELE_RES[ele]] || 0, pct = (typeof effResistPct === 'function') ? effResistPct(v) : v; return Math.max(0, Math.min(1, 1 - pct / 100)); };
  var lastDeb = 0;
  
  var inAny0 = function () { try { return !!(S().antharas && typeof ANTHARAS_AREA_BOSS !== 'undefined' && ANTHARAS_AREA_BOSS[mapState.current]); } catch (e) { return false; } };
  
  var dreamOnly = function () { if (window.__afkDragonFxAlways) return true; try { return !!(player && player.sherineDream && player.sherineMad); } catch (e) { return false; } };   
  var inAny = function () { return inAny0() && dreamOnly(); };
  var dragonEle = function () { var k = cur(); return k ? DRAGONS[k].ele : 'earth'; };
  var dlog = function (h) { try { if (!S().ff) logCombat(h, 'enemy'); } catch (e) {} };
  var drain = function (m) {
    team().forEach(function (x) {
      if (x === player) { player.hp = Math.max(1, player.hp - Math.floor((player.mhp || 0) * 0.2)); player.mp = Math.max(0, player.mp - Math.floor((player.mmp || 0) * 0.8)); }
      else { x.curHp = Math.max(1, (x.curHp || 0) - Math.floor((x.mhp || 0) * 0.2)); x.mp = Math.max(0, (x.mp || 0) - Math.floor((x.mmp || 0) * 0.8)); }
    });
    dlog('<span class="font-bold" style="color:#c084fc">\u3010\u9f8d\u9b42\u5438\u53d6\u3011</span>' + m.n + ' \u81e8\u6b7b\u524d\u5f35\u53e3\u4e00\u5438\uff0c\u5168\u968a\u7684 20% \u751f\u547d\u8207 80% \u9b54\u529b\u88ab\u6372\u5165\u9f8d\u5589\u3002');
  };
  var startLock = function (m) {
    if (m._afkLockUntil) return;
    m._afkLockUntil = (S().ticks || 0) + 100; m.curHp = 1;
    dlog('<span class="font-bold" style="color:#f87171">\u3010\u4e0d\u6ec5\u9f8d\u5fc3\u3011</span>' + m.n + ' \u7684\u9f8d\u5fc3\u4ecd\u5728\u8df3\u52d5\u2014\u2014\u4ee5 1 \u9ede HP \u6490\u4f4f 10 \u79d2\u3002');
  };
  var HP_CUT = 0.6, REGEN_PCT = 0.05;   
  var dragonTick = function () {
    var t = S().ticks || 0;
    (mapState.mobs || []).forEach(function (m, idx) {
      if (!m || m._dead || !m._afkDragonStage) return;
      if (m._afkBornT == null) { m._afkBornT = t; m._afkRefAt = t; }
      
      if (!m._afkHpCut) { m._afkHpCut = true; var ratio = m.hp > 0 ? Math.max(0, m.curHp) / m.hp : 1; m.hp = Math.max(1, Math.round(m.hp * HP_CUT)); m.curHp = Math.max(1, Math.round(m.hp * ratio)); }
      if (m._afkLockUntil) {
        if (t < m._afkLockUntil) { if (!(m.curHp >= 1)) m.curHp = 1; return; }
        if (!m._afkLockDone) {
          m._afkLockDone = true; drain(m);
          if (m.transformTo && DB.mobs[m.transformTo]) doMobTransform(idx);
          else { m.curHp = 0; killMob(idx); }
        }
        return;
      }
      if (window.__afkHalted && window.__afkHalted(m)) { m._afkRefAt = t; m._afkBornT++; return; }   
      
      if (m._afkHealAt == null) m._afkHealAt = m._afkBornT;
      if (t - m._afkHealAt >= 600) {
        m._afkHealAt = t;
        if (m.curHp > 0 && m.curHp < m.hp) {
          var hv = Math.floor(m.hp * REGEN_PCT); m.curHp = Math.min(m.hp, m.curHp + hv);
          dlog('<span class="font-bold" style="color:#4ade80">\u3010\u9f8d\u4e4b\u518d\u751f\u3011</span>\u53c8\u4e00\u500b\u516d\u5341\u79d2\u904e\u53bb\uff0c' + m.n + ' \u7684\u9f8d\u9c57\u4e0b\u6e67\u51fa\u65b0\u8840\uff0c\u56de\u5fa9 ' + hv.toLocaleString() + ' \u751f\u547d\uff08\u6700\u5927 HP 5%\uff09\u3002');
        }
      }
      if (t - m._afkRefAt >= 50) {
        m._afkRefAt = t;
        var kind = Math.random() < 0.5 ? 'phys' : 'magic';
        m._reflectWall = { kind: kind, until: t + 10 };   
        dlog('<span class="font-bold" style="color:#fb7185">\u3010\u9f8d\u9c57\u53cd\u5c04\u3011</span>' + m.n + ' \u7684\u9f8d\u9c57\u6cdb\u8d77\u7570\u5149\uff0c1 \u79d2\u5167' + (kind === 'phys' ? '\u5200\u528d' : '\u5492\u6587') + '\u5c07\u88ab\u5f48\u56de\u3002');
      }
    });
  };
  if (typeof window.doMobTransform === 'function') {
    var oTrans = window.doMobTransform;
    window.doMobTransform = function (idx) {
      var m = mapState.mobs[idx];
      if (m && m._afkDragonStage && !m._afkLockDone && inAny()) { startLock(m); return; }
      return oTrans.apply(this, arguments);
    };
  }
  var oKillD = window.killMob;
  window.killMob = function (idx) {
    var m = mapState.mobs[idx];
    if (m && !m._dead && m._afkDragonStage && !m._afkLockDone && inAny()) { if (m.transformTo) { startLock(m); m.curHp = 1; return; } startLock(m); m.curHp = 1; return; }
    return oKillD.apply(this, arguments);
  };
  var pulse = function () {
    if (inAny() && !player.dead) {
      var t0 = S().ticks || 0;
      try { dragonTick(); } catch (e) {}
      if (t0 % 10 === 0) {
        var ele = dragonEle(), died0 = false;
        team().forEach(function (x) { if (!died0) died0 = hurt(x, 500 + 500 * effRes(x, ele), { dotKind: 'environment', origin: 'dragon-aura', element: ele }); });   
        if (died0) return;
      }
    }
    if (!inMap() || player.dead) return;
    var s = S(), t = s.ticks || 0, key = cur(), C = DRAGONS[key];
    var boss = mapState.mobs.some(function (m) { return m && m.boss && !m._dead && m.curHp > 0 && !(window.__afkHalted && window.__afkHalted(m)); });
    if (boss && dreamOnly() && t - lastDeb >= 200) {
      lastDeb = t;
      var pick = DEB[Math.floor(Math.random() * DEB.length)];
      team().forEach(function (x) { var d = debuff.get(x) || {}; d[pick[0]] = t + 100; debuff.set(x, d); });
      try { if (!s.ff) logCombat('<span class="font-bold" style="color:' + C.color + '">\u3010' + pick[1] + '\u3011</span>' + C.pre + '\u4e4b\u9f8d\u7684\u8a5b\u5492\u58d3\u5728\u5168\u968a\u8eab\u4e0a\uff1a' + pick[2] + '\uff0810 \u79d2\uff09\u3002', 'enemy'); } catch (e) {}
    }
    if (!boss) lastDeb = t - 100;   
  };
  var oTick = window.tick;
  window.tick = function () { var t0 = S().ticks; try { return oTick.apply(this, arguments); } finally { if (S().ticks !== t0) { try { pulse(); } catch (e) {} } } };   

  
  try { var st = document.createElement('style'); st.textContent = '.mob-target[data-afk-corrupt] .mob-img-inner img{filter:drop-shadow(0 0 6px #7e22ce) drop-shadow(0 0 2px #a855f7) saturate(.8)}'; document.head.appendChild(st); } catch (e) {}
  if (typeof window._renderMobsImpl === 'function') {
    var oR = window._renderMobsImpl;
    window._renderMobsImpl = function () {
      var r = oR.apply(this, arguments);
      try { (mapState.mobs || []).forEach(function (m) { if (!m || !(m.afkCorrupt || /^(\u88ab?\u4fb5\u8755|\u7834\u6ec5|\u6df1\u6df5|\u707d\u5384)\u7684/.test(m.n || ''))) return; var el = document.querySelector('.mob-target[data-uid="' + m.uid + '"]'); if (el) el.setAttribute('data-afk-corrupt', '1'); }); } catch (e) {}
      return r;
    };
  }

  
  if (typeof window.renderDorugaBell === 'function') {
    var oNpc = window.renderDorugaBell;
    window.renderDorugaBell = function (div) {
      var r = oNpc.apply(this, arguments);
      try {
        var html = '<div class="border-t border-slate-700 pt-2 mt-2 space-y-2"><div class="font-bold text-fuchsia-300">\u5176\u4ed6\u9f8d\u4e4b\u5de2\u7a74</div>'
          + '<div class="text-xs text-slate-400">\u6bcf\u5ea7\u526f\u672c\u6bcf\u65e5\u53ef\u901a\u95dc\u4e00\u6b21\u3002\u5e2d\u7433\u5922\u57df\u93e1\u4e2d\uff1a\u5de2\u7a74\u6bcf\u79d2\u9020\u6210 500 \u771f\u5be6\u50b7\u5bb3\u8207 500 \u9f8d\u5c6c\u6027\u50b7\u5bb3\uff08\u5c6c\u6027\u90e8\u5206\u53ef\u7528\u6297\u6027\u6e1b\u514d\uff09\uff0c\u982d\u76ee\u6bcf 20 \u79d2\u96a8\u6a5f\u65bd\u653e\u6b7b\u4ea1\u85e5\u6c34\u3001\u6b7b\u4ea1\u6cbb\u7642\u6216\u6e1b\u5c11\u6cbb\u7642\uff0c\u6700\u7d42\u9f8d\u6703\u9f8d\u9b42\u5438\u53d6\u3001\u4e0d\u6ec5\u9f8d\u5fc3\u3001\u9f8d\u4e4b\u518d\u751f\u3001\u9f8d\u9c57\u53cd\u5c04\u3002</div>';
        Object.keys(DRAGONS).forEach(function (key) {
          var C = DRAGONS[key], used = withCtx(key, function () { return antharasPartyUsedToday(); });
          html += '<button onclick="afkCorruptEnter(\'' + key + '\')" ' + (used.length ? 'disabled ' : '') + 'class="btn w-full font-bold py-2 rounded ' + (used.length ? 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed' : 'bg-slate-800 hover:bg-slate-700 border-slate-500') + '" style="color:' + C.color + '">'
            + (used.length ? '\u4eca\u65e5\u5df2\u901a\u95dc\uff1a' + C.pre + '\u7684' + C.dragon + '\u5de2\u7a74\uff08' + used.map(function (x) { return x.name; }).join('\u3001') + '\uff09' : '\ud83d\udc09 \u9032\u5165' + C.pre + '\u7684' + C.dragon + '\u5de2\u7a74\uff08' + ELE_N[C.ele] + '\u5c6c\u6027\uff09') + '</button>';
        });
        html += '</div>';
        var box = div.querySelector('.text-sm.space-y-3') || div;
        box.insertAdjacentHTML('beforeend', html);
      } catch (e) {}
      return r;
    };
  }

  
  
  try {
    if (typeof ANT_POINT_VALUES !== 'undefined') {
      Object.keys(ANT_POINT_VALUES).slice().forEach(function (id) {
        var m = /^mat_antharas_(\w+)$/.exec(id); if (!m) return;
        Object.keys(DRAGONS).forEach(function (key) { var nid = 'mat_' + key + '_' + m[1]; if (DB.items[nid] && !ANT_POINT_VALUES[nid]) ANT_POINT_VALUES[nid] = ANT_POINT_VALUES[id]; });
      });
    }
  } catch (e) {}
  var ptsSet = function (v) { _lzSet(_antPointsKey(), String(Math.max(0, Math.floor(v)))); };
  var rileyRefresh = function () { try { saveGame(); updateUI(); renderTabs(true); } catch (e) {} var c = document.getElementById('interaction-content'); if (c && typeof renderRileyAide === 'function') renderRileyAide(c); };
  var dreamOnR = function () { return !!(player && player.sherineDream && player.sherineMad); };
  var ANC = [true, 'eternal', 'immortal', 'primordial'];
  var ANC_EXCHANGE = true;   
  var ancTier = function (it) { if (window.__afkAffixPlus && window.__afkAffixPlus.on === false) return; var t = Math.random(), lv = t < 0.01 ? 3 : t < 0.06 ? 2 : 0; if (lv) { it.ancLv = lv; try { var A = window.__afkAffixPlus, nm = (A && A.ancTierName) ? A.ancTierName(it.anc, lv) : ''; logSys('<span class="c-sherine font-bold">\u2726\u2726 ' + ((DB.items[it.id] || {}).n || '') + ' \u5e36\u8457\u300c' + nm + '\u300d\uff01\uff08\u9060\u53e4\u6548\u679c ×' + lv + '\uff09\u2726\u2726</span>'); } catch (e) {} } };
  var withAnc = function (fn) {   
    if (!ANC_EXCHANGE || !dreamOnR()) return fn();
    var before = {}; player.inv.forEach(function (i) { before[i.uid] = i.cnt || 1; });
    var r = fn();
    try {
      player.inv.slice().forEach(function (it) {
        var d = DB.items[it.id]; if (!d || (d.type !== 'wpn' && d.type !== 'arm' && d.type !== 'acc') || d.isArrow) return;
        var was = before[it.uid] || 0, now = it.cnt || 1; if (now <= was || it.anc) return;
        var anc = ANC[Math.floor(Math.random() * ANC.length)];
        if (was === 0 && now === 1) { it.anc = anc; ancTier(it); return; }
        it.cnt = was; var nu = Object.assign({}, it, { uid: uid(), cnt: now - was, anc: anc }); player.inv.push(nu); ancTier(nu);
      });
    } catch (e) {}
    return r;
  };
  if (typeof window.antHeirloomOpen === 'function') {
    var oHeir = window.antHeirloomOpen;
    window.antHeirloomOpen = function () { var self = this, args = arguments; return withAnc(function () { return oHeir.apply(self, args); }); };
  }
  window.afkRileyBuy = function (kind, arg) {
    var pts = antPointsGet();
    var cost = { relic: 1000, stone: 500, asc: 5000 }[kind];
    if (!cost) return;
    if (pts < cost) { logSys('<span class="text-red-400">\u4f60\u7684\u7a4d\u5206\u9084\u4e0d\u5920\uff08\u9700\u8981 ' + cost + ' \u5206\uff09\u3002</span>'); return; }
    var got = null;
    withAnc(function () {
      if (kind === 'relic') {
        var pool = (typeof allRelicIds === 'function') ? allRelicIds() : []; if (!pool.length) return;
        got = pool[Math.floor(Math.random() * pool.length)]; gainItem(got, 1, true);
      } else if (kind === 'stone') {
        got = { wpn: 'afk_asc_stone_wpn', arm: 'afk_asc_stone_arm', acc: 'afk_asc_stone_acc' }[arg]; if (!got || !DB.items[got]) { got = null; return; } gainItem(got, 1, true, true);
      } else if (kind === 'asc') {
        got = (window.__afkDreamStar && window.__afkDreamStar.randomAscRelic) ? window.__afkDreamStar.randomAscRelic() : null;
        if (got) gainItem(got, 1, true, true);
      }
    });
    if (!got) { logSys('<span class="text-red-400">\u514c\u63db\u6c92\u6709\u6210\u529f\uff0c\u7a4d\u5206\u5206\u6beb\u672a\u52d5\u3002</span>'); return; }
    ptsSet(pts - cost);
    logSys('<span class="text-yellow-300 font-bold">\u840a\u5229\u7684\u8f14\u4f50\u5b98</span>\u6536\u4e0b ' + cost + ' \u7a4d\u5206\uff0c\u905e\u7d66\u4f60 <span class="text-amber-200">' + ((DB.items[got] || {}).n || got) + '</span>\u3002');
    rileyRefresh();
  };
  if (typeof window.renderRileyAide === 'function') {
    var oRiley = window.renderRileyAide;
    window.renderRileyAide = function (div) {
      var r = oRiley.apply(this, arguments);
      try {
        var pts = antPointsGet();
        var b = function (on, label, js) { return '<button onclick="' + js + '" ' + (on ? '' : 'disabled') + ' class="btn font-bold py-2 rounded ' + (on ? 'bg-amber-800 hover:bg-amber-700 border-amber-500' : 'bg-slate-700 border-slate-600 opacity-60') + '">' + label + '</button>'; };
        var box = document.createElement('div');
        box.className = 'text-sm space-y-2 mt-3 border-t border-slate-700 pt-3';
        box.innerHTML = '<div class="text-amber-300 font-bold">\u7a4d\u5206\u514c\u63db</div>'
          + '<div class="grid grid-cols-1 gap-2">'
          + b(pts >= 1000, '\ud83c\udffa 1,000 \u7a4d\u5206\uff1a\u62bd\u4e00\u4ef6\u907a\u7269', "afkRileyBuy('relic')")
          + '<div class="grid grid-cols-3 gap-2">' + b(pts >= 500, '500\uff1a\u5f37\u5316\u77f3(\u6b66\u5668)', "afkRileyBuy('stone','wpn')") + b(pts >= 500, '500\uff1a\u5f37\u5316\u77f3(\u9632\u5177)', "afkRileyBuy('stone','arm')") + b(pts >= 500, '500\uff1a\u5f37\u5316\u77f3(\u98fe\u54c1)', "afkRileyBuy('stone','acc')") + '</div>'
          + b(pts >= 5000, '\ud83d\udc51 5,000 \u7a4d\u5206\uff1a\u62bd\u4e00\u4ef6\u6607\u83ef\u652f\u914d\u907a\u7269', "afkRileyBuy('asc')")
          + '</div>'
          + '<div class="text-xs text-slate-400">\u56db\u5927\u9f8d\u526f\u672c\u7684\u9f8d\u6750\u6599\uff08\u5b89\u5854\u745e\u65af\u3001\u6cd5\u5229\u6602\u3001\u5df4\u62c9\u5361\u65af\u3001\u6797\u5fb7\u62dc\u723e\uff09\u90fd\u80fd\u63db\u7a4d\u5206\uff0c\u5206\u6578\u76f8\u540c\u3002'
          + (dreamOnR() ? '<span class="text-fuchsia-300">\u5e2d\u7433\u5922\u57df\u93e1\u4e2d\uff1a\u50b3\u5bb6\u4e4b\u5bf6\u8207\u9019\u88e1\u63db\u5230\u7684\u88dd\u5099\u4e00\u5b9a\u5e36\u9060\u53e4\u7cfb\u8a5e\u689d\uff085% \u89ba\u9192\u7684\u30011% \u5275\u4e16\u7684\uff09\u3002</span>' : '\u5728\u5e2d\u7433\u5922\u57df\u93e1\u4e2d\u63db\u5230\u7684\u88dd\u5099\u4e00\u5b9a\u5e36\u9060\u53e4\u7cfb\u8a5e\u689d\uff085% \u89ba\u9192\u7684\u30011% \u5275\u4e16\u7684\uff09\u3002') + '</div>';
        (div.firstElementChild || div).appendChild(box);
      } catch (e) {}
      return r;
    };
  }

  window.__afkCorrupt = { DRAGONS: DRAGONS, areasOf: areasOf, finals: finals, isFinal: function (n) { return FINAL_ALL.indexOf(n) >= 0; }, cur: cur, debuff: function (t) { return debuff.get(t); }, pulse: pulse, withCtx: withCtx };
  
  window.__afkCorrupt.resumeHere = function () { try { resumeRun(); } catch (e) {} return !!S().antharas; };
  
  
  
  
  var resumeRun = function () {
    try {
      var s = S(), mp = mapState && mapState.current;
      if (!mp || s.antharas || typeof ANTHARAS_AREA_BOSS === 'undefined' || !ANTHARAS_AREA_BOSS[mp]) return;
      var key = keyOfMap[mp] || null, list = key ? areasOf[key] : (0, eval)('ANTHARAS_AREAS');
      var i = list ? list.indexOf(mp) : -1; if (i < 0) return;
      s.antharas = i + 1; s._antAdvance = false; s._afkDragon = key;
      var nm = key ? DRAGONS[key].pre + '\u7684' + DRAGONS[key].dragon + '\u5de2\u7a74' : '\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74';
      logSys('<span class="text-amber-200">\u4f60\u4ecd\u5728' + nm + '\uff08' + ((typeof ANTHARAS_AREA_NAMES !== 'undefined' && ANTHARAS_AREA_NAMES[mp]) || '') + '\uff09\uff0c\u6311\u6230\u7e7c\u7e8c\uff1b\u64ca\u6557\u9019\u4e00\u5340\u7684\u982d\u76ee\u5c31\u6703\u5f80\u66f4\u6df1\u8655\u524d\u9032\u3002</span>');
    } catch (e) { console.warn('[AFK-corrupt] \u63a5\u56de\u9032\u5ea6', e); }
  };
  
  
  
  
  
  var oKillPend = window.killMob;
  if (typeof oKillPend === 'function') {
    window.killMob = function (idx) {
      var m = mapState && mapState.mobs && mapState.mobs[idx];
      var r = oKillPend.apply(this, arguments);
      try {
        var s = S(), mp = mapState.current;
        if (m && m._dead && m.boss && player && player.dead && s.antharas && typeof ANTHARAS_AREA_BOSS !== 'undefined' && ANTHARAS_AREA_BOSS[mp]) { s._afkPendAdvance = m.n; s._afkPendMap = mp; }
      } catch (e) {}
      return r;
    };
  }
  var healSeen = 0, oTickHeal = window.tick;
  if (typeof oTickHeal === 'function') {
    window.tick = function () {
      var r = oTickHeal.apply(this, arguments);
      try {
        var s = S();
        if (s._afkPendAdvance) {
          if (!s.antharas || mapState.current !== s._afkPendMap) s._afkPendAdvance = null;
          else if (player && !player.dead && !s._antAdvance) {
            s._antAdvance = s._afkPendAdvance; s._afkPendAdvance = null;
            logSys('<span class="text-amber-200">\u4f60\u5012\u4e0b\u6642\u968a\u4f0d\u5df2\u64ca\u6557\u9019\u4e00\u5340\u7684\u982d\u76ee\uff0c\u7ad9\u8d77\u4f86\u5f8c\u7e7c\u7e8c\u5f80\u524d\u63a8\u9032\u3002</span>');
          }
        }
        if ((s.ticks || 0) % 10 === 0) {
          var mp = mapState && mapState.current;
          if (mp && !s.antharas && player && !player.dead && typeof ANTHARAS_AREA_BOSS !== 'undefined' && ANTHARAS_AREA_BOSS[mp]) { if (++healSeen >= 2) { healSeen = 0; resumeRun(); } }
          else healSeen = 0;
        }
      } catch (e) {}
      return r;
    };
  }
  if (typeof window.loadGame === 'function') {
    var oLoad = window.loadGame;
    window.loadGame = function () { var r = oLoad.apply(this, arguments); resumeRun(); return r; };
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  }
  setTimeout(resumeRun, 0);

  console.log('[AFK-corrupt] \u5df2\u555f\u7528\uff1a\u7834\u6ec5\u6cd5\u5229\u6602\uff0f\u6df1\u6df5\u5df4\u62c9\u5361\u65af\uff0f\u707d\u5384\u6797\u5fb7\u62dc\u723e\u5de2\u7a74');
})();

}catch(e){try{console.error("[pack] afk-corrupt.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('relicplus')) return;

  var ANC = [true, 'eternal', 'immortal', 'primordial'];
  var ELE = ['fr', 'wa', 'wi', 'ea'];
  var dream = function () { return !!(typeof player !== 'undefined' && player && player.sherineDream && player.sherineMad); };
  var R = function (k) { try { return (typeof lootRng === 'function') ? lootRng(k) : Math.random(); } catch (e) { return Math.random(); } };
  var pick = function (a, r) { return a[Math.min(a.length - 1, Math.floor(r * a.length))]; };

  
  var oAff = window.__afkRelicAffix;
  window.__afkRelicAffix = function (d, id) {
    var base = (typeof oAff === 'function') ? oAff.apply(this, arguments) : null;
    try {
      if (!dream() || !d || !d.relic || d.isArrow || (d.type !== 'wpn' && d.type !== 'arm' && d.type !== 'acc')) return base;
      var info = (typeof _lootMobInfo !== 'undefined') ? _lootMobInfo : null;
      if (!info) return base;   
      var both = !!info.boss || R('drelicab') < 0.001;
      var anc = both || R('drelica') < 0.01, attr = both || R('drelicx') < 0.01;
      if (!anc && !attr) return base;
      var out = base ? { bless: base.bless, anc: base.anc, attr: base.attr } : { bless: false, anc: false, attr: false };
      if (anc) out.anc = pick(ANC, R('drelicat'));
      if (attr && d.type === 'wpn') out.attr = pick(ELE, R('drelicxe')) + '5';
      return out;
    } catch (e) { return base; }
  };

  
  var isRelicD = function (d) { return !!d && (d.relic || (typeof isRelic === 'function' && isRelic(d))); };
  var relicPrice = function (d) {
    var lv = (d.relicAsc != null) ? 15 : Math.max(0, Math.min(15, Number(d.relicPlus) || 0));
    return 500 + 100 * lv;
  };
  var addDia = function (n) {
    try { var r = window.pandoraAdjustSharedDiamonds(n) || {}; return !!r.ok; } catch (e) { return false; }
  };
  if (typeof window.sellItem === 'function') {
    var oSell = window.sellItem;
    window.sellItem = function (uid, count) {
      var it = player.inv.find(function (i) { return i.uid === uid; }), d = it && DB.items[it.id];
      if (!it || it.lock || !isRelicD(d) || (d.type !== 'wpn' && d.type !== 'arm' && d.type !== 'acc')) return oSell.apply(this, arguments);
      var n = Math.max(1, Math.min(count || 1, it.cnt || 1)), got = n * relicPrice(d);
      if (!addDia(got)) { logSys('<span class="text-red-400">\u9f8d\u4e4b\u947d\u77f3\u5e33\u6236\u66ab\u6642\u7121\u6cd5\u5beb\u5165\uff0c\u6c92\u6709\u8ce3\u51fa\u3002</span>'); return; }
      var wasGrant = !!d.grantSkills;
      it.cnt = (it.cnt || 1) - n;
      if (it.cnt <= 0) { player.inv = player.inv.filter(function (i) { return i.uid !== uid; }); try { closeModal(); } catch (e) {} }
      else { try { openModal(it, false); } catch (e) {} }
      logSys('\u5546\u4eba\u6536\u4e0b\u4e86 ' + n + ' \u500b' + d.n + '\uff0c\u4ed8\u7d66\u4f60 <span class="text-cyan-300 font-bold">' + got + ' \u9f8d\u4e4b\u947d\u77f3</span>\u3002');
      try { renderTabs(); updateUI(); if (wasGrant) { calcStats(); renderSkillSelects(); } saveGame(); } catch (e) {}
    };
  }

  
  var selling = false;
  var relicEq = function (d) { return isRelicD(d) && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc'); };
  if (typeof window.getSellPrice === 'function') {
    var oPrice = window.getSellPrice;
    window.getSellPrice = function (item) {
      if (selling && relicEq(item && DB.items[item.id])) return 0;
      return oPrice.apply(this, arguments);
    };
  }
  if (typeof window.autoSellJunk === 'function') {
    var oAuto = window.autoSellJunk;
    window.autoSellJunk = function (manual) {
      var before = {}, held = [];
      (player && player.inv || []).forEach(function (i) { var d = i && DB.items[i.id]; if (i && i.junk && !i.lock && relicEq(d)) before[i.uid] = { cnt: i.cnt || 1, p: relicPrice(d), it: i }; });
      if (!Object.keys(before).length) return oAuto.apply(this, arguments);
      if (typeof window.pandoraAdjustSharedDiamonds !== 'function') {   
        Object.keys(before).forEach(function (u) { held.push(before[u].it); before[u].it.junk = false; });
        try { return oAuto.apply(this, arguments); } finally { held.forEach(function (i) { i.junk = true; }); }
      }
      selling = true;
      var r;
      try { r = oAuto.apply(this, arguments); } finally { selling = false; }
      var left = {}; (player.inv || []).forEach(function (i) { if (i && before[i.uid]) left[i.uid] = i.cnt || 0; });
      var dia = 0, n = 0;
      Object.keys(before).forEach(function (u) { var sold = before[u].cnt - (left[u] != null ? left[u] : 0); if (sold > 0) { dia += sold * before[u].p; n += sold; } });
      if (dia > 0) {
        if (addDia(dia)) logSys('<span class="text-cyan-300">' + (manual ? '\u4e00\u9375\u8ce3\u51fa' : '\u7cfb\u7d71\u81ea\u52d5\u8ce3\u51fa') + '\u7684 ' + n + ' \u500b\u907a\u7269\u6539\u4ed8\u9f8d\u4e4b\u947d\u77f3\uff1a<span class="font-bold">' + dia + '</span> \u9846\u3002</span>');
        else logSys('<span class="text-red-400">\u9f8d\u4e4b\u947d\u77f3\u5e33\u6236\u66ab\u6642\u7121\u6cd5\u5beb\u5165\uff0c' + n + ' \u500b\u907a\u7269\u7684 ' + dia + ' \u9846\u9f8d\u947d\u6c92\u6709\u5165\u5e33\u3002</span>');
      }
      return r;
    };
  }

  
  var STONES = [['afk_asc_stone_wpn', '\u6b66\u5668'], ['afk_asc_stone_arm', '\u9632\u5177'], ['afk_asc_stone_acc', '\u98fe\u54c1']];
  window.afkAscDecompose = function (uid, stone) {
    var it = player.inv.find(function (i) { return i.uid === uid; }), d = it && DB.items[it.id];
    if (!it || !d || d.relicAsc == null) return { ok: false, msg: '\u53ea\u6709\u6607\u83ef\u652f\u914d\u907a\u7269\u53ef\u4ee5\u5206\u89e3\u3002' };
    if (it.lock) return { ok: false, msg: '\u9396\u5b9a\u7684\u7269\u54c1\u4e0d\u80fd\u5206\u89e3\u3002' };
    if (!STONES.some(function (s) { return s[0] === stone; }) || !DB.items[stone]) return { ok: false, msg: '\u8acb\u9078\u64c7\u8981\u63db\u7684\u5f37\u5316\u77f3\u3002' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '\u88dc\u8dd1\u4e2d\uff0c\u8acb\u7a0d\u5019\u518d\u8a66\u3002' };
    it.cnt = (it.cnt || 1) - 1;
    if (it.cnt <= 0) player.inv = player.inv.filter(function (i) { return i.uid !== uid; });
    gainItem(stone, 1, true, true);
    logSys('<span class="text-fuchsia-300 font-bold">' + (typeof getItemFullName === 'function' ? getItemFullName(it) : d.n) + ' \u5728\u7194\u7210\u4e2d\u74e6\u89e3\uff0c\u51dd\u6210\u4e86\u4e00\u9846' + DB.items[stone].n + '\u3002</span>');
    try { closeModal(); renderTabs(true); updateUI(); saveGame(); } catch (e) {}
    return { ok: true };
  };
  if (typeof window.openModal === 'function') {
    var oModal = window.openModal;
    window.openModal = function (item, isEq) {
      var r = oModal.apply(this, arguments);
      try {
        var d = item && DB.items[item.id], box = document.getElementById('modal-actions');
        if (!d || !box || isEq || item.lock) return r;
        if (isRelicD(d) && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc')) {
          var p = relicPrice(d);
          box.querySelectorAll('button').forEach(function (b) {
            var oc = b.getAttribute('onclick') || '';
            if (oc.indexOf('sellItem(') === 0) b.textContent = (b.textContent.indexOf('\u5168\u90e8') >= 0 ? '\u5168\u90e8\u8ce3\u51fa' : '\u8ca9\u8ce3') + '\uff08' + p + ' \u9f8d\u947d\uff0f\u500b\uff09';
          });
        }
        if (d.relicAsc != null) {
          STONES.forEach(function (s) {
            if (!DB.items[s[0]]) return;
            var b = document.createElement('button');
            b.className = 'btn border-fuchsia-700 bg-fuchsia-950 hover:bg-fuchsia-900 text-fuchsia-200 py-2 text-sm font-bold';
            b.textContent = '\u5206\u89e3\u2192\u5f37\u5316\u77f3(' + s[1] + ')';
            b.addEventListener('click', function () { var res = window.afkAscDecompose(item.uid, s[0]); if (!res.ok) logSys('<span class="text-amber-300">' + res.msg + '</span>'); });
            box.appendChild(b);
          });
        }
      } catch (e) {}
      return r;
    };
  }
  window.__afkRelicSell = { price: function (id) { return relicPrice(DB.items[id]); } };
  console.log('[AFK-relicsell] \u5df2\u555f\u7528\uff1a\u5e2d\u7433\u5922\u57df\u93e1\u907a\u7269\u8a5e\u689d\u3001\u5546\u4eba\u6536\u907a\u7269\u3001\u6607\u83ef\u652f\u914d\u5206\u89e3');
})();

}catch(e){try{console.error("[pack] afk-relicsell.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('rebirth')) return;
  if (typeof window.recomputeStats !== 'function') { console.warn('[AFK-rebirth] \u627e\u4e0d\u5230 recomputeStats\uff0c\u7565\u904e'); return; }

  var reborn = function () { return !!(typeof player !== 'undefined' && player && player.rebirth > 0); };
  
  
  function potionMultiplier(actor) { return actor && actor.rebirth > 0 ? 3 : 1; }
  if (typeof window.potionHealBase === 'function') {
    var originalPotionHealBase = window.potionHealBase;
    window.potionHealBase = function (def, actor) {
      return originalPotionHealBase.call(this, def) * potionMultiplier(actor || (typeof player !== 'undefined' ? player : null));
    };
  }
  window.__afkAttrCap = function () { return reborn() ? 200 : 100; };
  window.__afkAllocCap = function () { return reborn() ? 200 : 60; };

  
  if (typeof window.lookupStep === 'function') {
    var oLook = window.lookupStep;
    window.lookupStep = function (val, table, def) {
      if (!(val > 100) || !reborn()) return oLook.apply(this, arguments);
      var v100 = oLook(100, table, def), v80 = oLook(80, table, def);
      if (typeof v100 !== 'number' || typeof v80 !== 'number') return v100;
      return v100 + Math.floor((v100 - v80) / 20 * (val - 100));
    };
  }

  
  ['getStrMeleeCrit', 'getDexRangedCrit', 'getIntMagicCrit', 'getConPotionPct'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function (v) {
      if (!(v > 100) || !reborn()) return o.apply(this, arguments);
      var a = o.call(this, 100), b = o.call(this, 80);
      return a + Math.floor((a - b) / 20 * (v - 100));
    };
  });

  
  
  
  
  var recRaw = function (oB) {
    return function (p, d) {
      var r; if (typeof oB === 'function') r = oB.apply(this, arguments);
      try { d._raw = { str: d.str, dex: d.dex, int: d.int, con: d.con, wis: d.wis, cha: d.cha }; } catch (e) {}
      return r;
    };
  };
  window.__afkAttrBoost = recRaw(window.__afkAttrBoost);
  var outerRaw = function () { window.__afkAttrBoost = recRaw(window.__afkAttrBoost); };
  if (document.readyState === 'complete') setTimeout(outerRaw, 0); else window.addEventListener('load', outerRaw);
  
  
  window.__afkStatTotal = function (k) {
    var d = player && player.d; if (!d) return 0;
    var raw = d._raw, cap = window.__afkAttrCap(), v = Number(d[k]) || 0;
    if (!raw || player.classicMode || typeof raw[k] !== 'number') return v;
    return raw[k] + (v - Math.min(cap, raw[k]));
  };
  var useRaw = function (fn, key) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function (v) {
      try { var d = player && player.d, raw = d && d._raw && d._raw[key]; if (raw > v && v === d[key] && v >= window.__afkAttrCap()) return o.call(this, raw); } catch (e) {}
      return o.apply(this, arguments);
    };
  };
  [['getStrMeleeDmg', 'str'], ['getStrMeleeHit', 'str'], ['getStrMeleeCrit', 'str'], ['getDexRangedDmg', 'dex'], ['getDexRangedHit', 'dex'], ['getDexRangedCrit', 'dex'],
   ['getIntMagicDmg', 'int'], ['getIntMagicHit', 'int'], ['getIntMagicCrit', 'int'], ['getIntExtraMp', 'int'],
   
   ['getDexAC', 'dex'], ['getIntMpReduce', 'int'], ['getConHpRegenMax', 'con'], ['getConPotionPct', 'con'],
   ['getWisMpRegen', 'wis'], ['getWisBlueBonus', 'wis'], ['getWisGrowth', 'wis'], ['wisMpRegenIntervalTicks', 'wis']].forEach(function (a) { useRaw(a[0], a[1]); });
  
  
  var rawOf = function (v, key) { try { var d = player && player.d, raw = d && d._raw && d._raw[key]; if (raw > v && v === d[key] && v >= window.__afkAttrCap()) return raw; } catch (e) {} return v; };
  var HALFK = 0.5;
  (function () {
    var oG = window.getConGrowth;
    if (typeof oG === 'function') window.getConGrowth = function (con, cls) {
      if (!reborn()) return oG.apply(this, arguments);
      var v = rawOf(con, 'con'); if (!(v > 100)) return oG.call(this, v, cls);
      var top = oG.call(this, 100, cls), rate = (top - oG.call(this, 96, cls)) / 4;   
      return top + (v - 100) * rate * HALFK;
    };
    var oM = window.getWisMR;
    if (typeof oM === 'function') window.getWisMR = function (wis) {
      if (!reborn()) return oM.apply(this, arguments);
      var v = rawOf(wis, 'wis'); if (!(v > 60)) return oM.call(this, v);
      return oM.call(this, 60) + Math.floor((v - 60) * 4 * 0.3);   
    };
    var oE = window.getDexER;
    if (typeof oE === 'function') window.getDexER = function (dex) {
      if (!reborn()) return oE.apply(this, arguments);
      var v = rawOf(dex, 'dex'); if (!(v > 60)) return oE.call(this, v);
      return oE.call(this, 60) + Math.floor((v - 60) * 0.5 * HALFK);   
    };
  })();
  
  window.__afkStatOf = function (a, k) { try { if (a && a === player && typeof window.__afkStatTotal === 'function') return window.__afkStatTotal(k); } catch (e) {} return (a && a.d && Number(a.d[k])) || 0; };

  
  if (typeof window._updateUIImpl === 'function') {
    var oUI = window._updateUIImpl;
    window._updateUIImpl = function () {
      var r = oUI.apply(this, arguments);
      try {
        var d = player && player.d, raw = d && d._raw, cap = window.__afkAttrCap();
        if (raw && reborn() && !(typeof _respec !== 'undefined' && _respec)) ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (k) {
          var el = document.getElementById('dt-' + k); if (!el) return;
          var over = window.__afkStatTotal(k) - cap;
          if (over > 0 && d[k] >= cap) { var t = cap + '(+' + over + ')'; if (el.textContent !== t) el.textContent = t; }
        });
      } catch (e) {}
      return r;
    };
  }

  
  var oRe = window.recomputeStats;
  window.recomputeStats = function () {
    var r = oRe.apply(this, arguments);
    try {
      if (reborn() && player.d) {
        var d = player.d;
        ['meleeDmg', 'meleeHit', 'rangedDmg', 'rangedHit', 'magicDmg', 'magicHit', 'extraMp', 'resFire', 'resWater', 'resWind', 'resEarth', 'mr', 'er']
          .forEach(function (k) { d[k] = (Number(d[k]) || 0) + 50; });
        d.ac = (Number(d.ac) || 0) - 50;
        if (player.devResist > 0) ['resFire', 'resWater', 'resWind', 'resEarth', 'resNone'].forEach(function (k) { d[k] = (Number(d[k]) || 0) + player.devResist; });   
        
        
        d.itemSp = (Number(d.itemSp) || 0) + 50;
        try { var rawInt = Math.max(0, getIntExtraMp(d.int)); if (rawInt > 35) d.intSp = 33 + (rawInt - 35); } catch (e) {}
      }
    } catch (e) {}
    return r;
  };

  
  
  var maxAdds = [];
  window.__afkMaxAdd = function (p) { for (var i = 0; i < maxAdds.length; i++) maxAdds[i](p); };
  window.__afkMaxAdd.add = function (fn) { maxAdds.push(fn); };
  window.__afkMaxAdd.add(function (p) {
    if (!p || !(p.rebirth > 0)) return;
    if (p.rebirthHpKeep) p.mhp = (Number(p.mhp) || 0) + p.rebirthHpKeep;
    if (p.rebirthMpKeep) p.mmp = (Number(p.mmp) || 0) + p.rebirthMpKeep;
  });

  
  window._afkM = function (p, id) {
    if (!p) return false;
    if (p.mastery === id) return true;
    try { return !!(p.rebirth > 0 && typeof MASTERY_DATA !== 'undefined' && MASTERY_DATA[p.cls] && MASTERY_DATA[p.cls].list[id]); } catch (e) { return false; }
  };
  if (typeof window.hasMastery === 'function') window.hasMastery = function (id) { return window._afkM(player, id); };
  if (typeof window.allyHasMastery === 'function') window.allyHasMastery = function (ally, id) { return window._afkM(ally, id); };

  
  
  
  window.__afkLvCap = function (p) { var r = (p && Number(p.rebirth)) || 0; return r >= 2 ? 200 : r > 0 ? 150 : 100; };
  
  var fixLv2 = function () {
    try {
      var p = (typeof player !== 'undefined' && player && player.cls) ? player : null;
      if (!p || p.classicMode || !(Number(p.rebirth) >= 2) || p.lv !== 150) return;
      var g = p.growth, m = g && Math.floor(Number(g.maxLevel) || 0);
      if (!(m > 150)) return;
      p.lv = Math.min(200, m); p.exp = 0;
      try { recomputeStats(); } catch (e) {}
      try { logSys('<span class="text-amber-300">\u7b49\u7d1a\u4fee\u6b63\uff1a\u4e8c\u8f49\u89d2\u8272\u66fe\u88ab\u8aa4\u58d3\u56de Lv150\uff0c\u5df2\u88dc\u56de Lv' + p.lv + '\u3002</span>'); } catch (e) {}
      try { saveGame(); } catch (e) {}
    } catch (e) {}
  };
  if (typeof window.loadGame === 'function') { var oLoadFx = window.loadGame; window.loadGame = function () { var r = oLoadFx.apply(this, arguments); setTimeout(fixLv2, 1500); return r; }; try { (0, eval)('loadGame = window.loadGame'); } catch (e) {} }
  window.addEventListener('load', function () { setTimeout(fixLv2, 4000); });
  window.__afkFixLv2 = fixLv2;
  
  if (typeof window.checkLvUp === 'function') {
    var oLvUp = window.checkLvUp;
    window.checkLvUp = function () {
      var r = oLvUp.apply(this, arguments);
      try { var p = player; if (p && p.cls && !p.classicMode && (p.lv || 1) >= window.__afkLvCap(p) && p.exp > 0) p.exp = 0; } catch (e) {}
      return r;
    };
  }
  if (typeof window.getExpReq === 'function') {
    var oReq = window.getExpReq;
    window.getExpReq = function (lv) {
      if (lv >= 100 && lv < 150) {   
        var b = oReq(99); return isFinite(b) ? Math.floor(b * (1 + 0.1 * (lv - 99))) : b; }
      return oReq.apply(this, arguments);
    };
  }
  if (typeof window.getExpGainMult === 'function') {
    var oGain = window.getExpGainMult;
    window.getExpGainMult = function (lv) { if (lv >= 100 && lv < 150) return 1; return oGain.apply(this, arguments); };   
  }

  
  
  var dropIllegalOff = function () {
    try {
      var p = player; if (!p || !p.eq || !p.eq.offwpn) return;
      var ok = typeof window.dualWieldOffhandOk === 'function' ? window.dualWieldOffhandOk() : false;
      var wOk = typeof window.warriorDualWieldWpnOk === 'function' ? window.warriorDualWieldWpnOk(p.eq.offwpn.id) : false;
      if (ok && wOk) return;
      if (typeof unequipItem === 'function') { unequipItem('offwpn'); logSys('<span class="text-amber-300">\u8f49\u751f\u4e0d\u518d\u80fd\u4efb\u610f\u96d9\u6301\uff1a\u526f\u624b\u6b66\u5668\u5df2\u5378\u4e0b\u653e\u56de\u80cc\u5305\u3002</span>'); }
    } catch (e) {}
  };
  if (typeof window.loadGame === 'function') { var oLoadDW = window.loadGame; window.loadGame = function () { var r = oLoadDW.apply(this, arguments); setTimeout(dropIllegalOff, 0); return r; }; }

  
  var LV_PTS = 51, ATTR6 = ['str', 'dex', 'con', 'int', 'wis', 'cha'], ATTR_N = { str: '\u529b\u91cf', dex: '\u654f\u6377', con: '\u9ad4\u8cea', int: '\u667a\u529b', wis: '\u7cbe\u795e', cha: '\u9b45\u529b' };
  
  var refundPts = function (p, n) {
    var out = { bonus: 0 }; p.alloc = p.alloc || {};
    var b = Math.min(n, Math.max(0, Math.floor(Number(p.bonus) || 0))); p.bonus = (Math.floor(Number(p.bonus) || 0)) - b; out.bonus = b; n -= b;
    var tot = ATTR6.reduce(function (t, k) { return t + Math.max(0, Number(p.alloc[k]) || 0); }, 0);
    if (n <= 0 || tot <= 0) return out;
    if (n >= tot) { ATTR6.forEach(function (k) { var v = Math.max(0, Number(p.alloc[k]) || 0); if (v) { out[k] = v; p.alloc[k] = 0; } }); return out; }
    var cut = {}, rest = n, fr = [];
    ATTR6.forEach(function (k) { var v = Math.max(0, Number(p.alloc[k]) || 0), x = v * n / tot; cut[k] = Math.floor(x); rest -= cut[k]; fr.push([k, x - cut[k], v]); });
    fr.sort(function (a, b) { return (b[1] - a[1]) || (b[2] - a[2]); });
    for (var i = 0; i < fr.length && rest > 0; i++) { if (cut[fr[i][0]] < fr[i][2]) { cut[fr[i][0]]++; rest--; } }
    ATTR6.forEach(function (k) { if (cut[k]) { p.alloc[k] = (Number(p.alloc[k]) || 0) - cut[k]; out[k] = cut[k]; } });
    return out;
  };
  var rfText = function (rf) {
    var parts = []; if (rf.bonus) parts.push('\u672a\u5206\u914d ' + rf.bonus);
    ATTR6.forEach(function (k) { if (rf[k]) parts.push(ATTR_N[k] + ' \u2212' + rf[k]); });
    return parts.length ? '\uff08' + parts.join('\u3001') + '\uff09' : '';
  };
  var fixNeeded = function (p) { return !!(p && p.cls && p.rebirth > 0 && !p.classicMode && !p._afkRebirthPtsFix); };
  var respecced = function (p) { try { var b = createBase[p.cls]; return !!(b && p.base && ATTR6.every(function (k) { return (Number(p.base[k]) || 0) === (Number(b[k]) || 0); })); } catch (e) { return false; } };
  
  var fixPts = function (leveled) {
    var p = player; if (!fixNeeded(p)) return null;
    var res;
    if (!leveled) res = { kind: 'stay', msg: '\u7b49\u7d1a\u6c92\u6709\u56de\u5230 1\uff0cLv50\uff5e100 \u7684\u9ede\u6578\u53ea\u62ff\u904e\u4e00\u6b21\uff0c\u4e0d\u7528\u6263\u3002\u4e4b\u5f8c\u5347\u7d1a\u7167\u5e38\u62ff\u9ede\u6578\u3002' };
    else if (respecced(p)) res = { kind: 'respec', msg: '\u8f49\u751f\u5f8c\u7528\u904e\u56de\u61b6\u881f\u71ed\u91cd\u65b0\u914d\u9ede\uff08\u5275\u89d2\u9ede\u6578\uff0b(\u7b49\u7d1a\u221249)\uff09\uff0c\u9ede\u6578\u5df2\u7d93\u6b63\u78ba\uff0c\u4e0d\u7528\u6263\u3002' };
    else { var rf = refundPts(p, LV_PTS); p._afkRebirthRefund = rf; res = { kind: 'refund', rf: rf, msg: '\u6536\u56de\u8f49\u751f\u524d Lv50\uff5e100 \u7684 ' + LV_PTS + ' \u9ede\u5347\u7d1a\u9ede\u6578' + rfText(rf) + '\u3002' }; }
    p._afkRebirthPtsFix = 1;
    try { calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    try { logSys('<span class="text-amber-200">\u8f49\u751f\u9ede\u6578\u6821\u6b63\uff1a' + res.msg + '</span>'); } catch (e) {}
    return res;
  };
  var fixHtml = function () {
    var p = player;
    if (!fixNeeded(p)) return '';
    var held = ATTR6.reduce(function (t, k) { return t + (Number(p.alloc && p.alloc[k]) || 0); }, 0) + (Math.floor(Number(p.bonus) || 0));
    return '<div id="afk-rb-fix" style="margin-top:10px;border:1px solid #92400e;border-radius:8px;padding:10px;background:#1c140c;color:#fde68a;font-size:13px;line-height:1.7">'
      + '<div style="font-weight:700;font-size:14px;margin-bottom:4px">\u8f49\u751f\u9ede\u6578\u6821\u6b63</div>'
      + '<div style="color:#e7d3a8">\u8f49\u751f\u7684\u898f\u5247\u6539\u6210\uff1a\u8f49\u751f\u6642\u6536\u56de Lv50\uff5e100 \u62ff\u5230\u7684 ' + LV_PTS + ' \u9ede\u5347\u7d1a\u9ede\u6578\uff0c\u7df4\u56de Lv50 \u4ee5\u5f8c\u518d\u62ff\u56de\u4f86\uff08\u4e0d\u91cd\u8907\u62ff\uff09\u3002\u9019\u500b\u89d2\u8272\u662f\u5728\u6539\u898f\u5247\u4e4b\u524d\u8f49\u751f\u7684\uff0c\u8acb\u9078\u4e00\u500b\u7b26\u5408\u7684\u60c5\u6cc1\uff08\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u6821\u6b63\u4e00\u6b21\uff09\uff1a</div>'
      + '<div style="color:#94a3b8;font-size:12px;margin:4px 0">\u76ee\u524d\uff1aLv' + (p.lv || 1) + '\uff0c\u914d\u9ede\uff0b\u672a\u5206\u914d\u5171 ' + held + ' \u9ede\u3002</div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">'
      + '<button type="button" class="btn" data-rbfix="1" style="flex:1 1 220px;padding:6px 10px;border-radius:6px;border:1px solid #f59e0b;background:#78350f;color:#fff;font-weight:700">\u8f49\u751f\u5f8c\u56de\u5230 Lv1 \u91cd\u65b0\u7df4\uff08\u6536\u56de ' + LV_PTS + ' \u9ede\uff09</button>'
      + '<button type="button" class="btn" data-rbfix="0" style="flex:1 1 220px;padding:6px 10px;border-radius:6px;border:1px solid #64748b;background:#1e293b;color:#e2e8f0;font-weight:700">\u8f49\u751f\u5f8c\u9084\u662f Lv100\uff08\u88ab\u96c7\u7528\u6642\u8f49\u751f\uff09</button>'
      + '</div></div>';
  };
  
  window.__afkRebirthFixMount = function (div) {
    try {
      if (!div || !fixNeeded(player) || div.querySelector('#afk-rb-fix')) return;
      var w = document.createElement('div'); w.innerHTML = fixHtml(); var box = w.firstChild; if (!box) return;
      div.appendChild(box);
      box.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-rbfix]'); if (!b) return;
        var leveled = b.getAttribute('data-rbfix') === '1';
        var go = function () { var res = fixPts(leveled); if (res) box.innerHTML = '<div style="font-weight:700">\u8f49\u751f\u9ede\u6578\u6821\u6b63\u5b8c\u6210</div><div>' + res.msg + '</div>'; };
        var msg = leveled ? '\u6536\u56de\u8f49\u751f\u524d Lv50\uff5e100 \u7684 ' + LV_PTS + ' \u9ede\u5347\u7d1a\u9ede\u6578\uff08\u5148\u6263\u672a\u5206\u914d\u7684\uff0c\u518d\u7167\u5404\u5c6c\u6027\u914d\u9ede\u7684\u6bd4\u4f8b\u6263\uff09\u3002\n\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u6821\u6b63\u4e00\u6b21\uff0c\u78ba\u5b9a\u55ce\uff1f' : '\u78ba\u8a8d\u9019\u500b\u89d2\u8272\u8f49\u751f\u5f8c\u7b49\u7d1a\u4e00\u76f4\u662f Lv100\u3001\u6c92\u6709\u56de\u5230 Lv1\uff1f\n\uff08\u4e0d\u6263\u9ede\u6578\uff0c\u53ea\u8a18\u9304\u5df2\u6821\u6b63\uff09';
        if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u8f49\u751f\u9ede\u6578\u6821\u6b63', message: msg, okText: '\u78ba\u5b9a', cancelText: '\u53d6\u6d88', onOk: go }); else if (confirm(msg)) go();
      });
    } catch (e) { console.warn('[AFK-rebirth] \u9ede\u6578\u6821\u6b63', e); }
  };

  
  window.doRebirth = function (force) {
    if (!player) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002' };
    if (reborn()) return { ok: false, msg: '\u9019\u500b\u89d2\u8272\u5df2\u7d93\u8f2a\u8ff4\u8f49\u751f\u904e\u4e86\u3002' };
    if ((player.lv || 1) < 100) return { ok: false, msg: '\u9700\u8981 Lv100 \u624d\u80fd\u8f2a\u8ff4\u8f49\u751f\u3002' };
    var go = function () {
      
      var hp100 = 0, mp100 = 0, hp1 = 0, mp1 = 0;
      try { player.rebirthHpKeep = 0; player.rebirthMpKeep = 0; player.lv = 100; calcStats(); hp100 = player.mhp; mp100 = player.mmp; player.lv = 1; calcStats(); hp1 = player.mhp; mp1 = player.mmp; } catch (e) {}
      player.rebirth = 1;
      player.rebirthHpKeep = Math.max(0, Math.round(hp100 - hp1));
      player.rebirthMpKeep = Math.max(0, Math.round(mp100 - mp1));
      player.lv = 1; player.exp = 0;
      try { var rf = refundPts(player, LV_PTS); player._afkRebirthRefund = rf; player._afkRebirthPtsFix = 2;
        logSys('<span class="text-amber-200">Lv50\uff5e100 \u62ff\u5230\u7684 ' + LV_PTS + ' \u9ede\u5347\u7d1a\u9ede\u6578\u6536\u56de\u4e86' + rfText(rf) + '\u2014\u2014\u7df4\u56de Lv50 \u4ee5\u5f8c\u6bcf\u5347\u4e00\u7d1a\u518d\u62ff\u56de\u4f86\u3002</span>'); } catch (e) {}
      try { calcStats(); } catch (e) {}
      player.hp = player.mhp; player.mp = player.mmp;
      try { logSys('<span class="c-sherine font-bold">\u8f2a\u8ff4\u5df2\u7562\u3002</span><span class="text-fuchsia-200">\u4f60\u8d70\u904e\u4e86\u6b7b\u8207\u751f\u7684\u908a\u754c\uff0c\u518d\u555f\u65b0\u751f\u2014\u2014\u56de\u5230 Lv1\uff0c\u4fdd\u7559\u5c6c\u6027\uff08Lv50\uff5e100 \u7684\u5347\u7d1a\u9ede\u6578\u6536\u56de\uff0c\u7df4\u56de\u4f86\u518d\u62ff\uff09\uff1b\u5c6c\u6027\u4e0a\u9650\u63d0\u5347\u81f3 200\u3001\u88dd\u5099\u4e0d\u9650\u8077\u696d\u3001\u9762\u677f\u80fd\u529b +50\uff0c\u6cbb\u7642\u85e5\u6c34\u7684\u57fa\u790e\u88dc\u91cf\u8b8a\u70ba 3 \u500d\u3002</span>'); } catch (e) {}
      try { updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    };
    if (force) { go(); return { ok: true }; }
    var msg = '\u8f2a\u8ff4\u8f49\u751f\u5f8c\u7b49\u7d1a\u56de\u5230 1\u3001\u7d93\u9a57\u6b78\u96f6\uff08\u5c6c\u6027\u3001\u6280\u80fd\u3001\u88dd\u5099\u3001\u80cc\u5305\u90fd\u4fdd\u7559\uff1bLv50\uff5e100 \u62ff\u5230\u7684 51 \u9ede\u5347\u7d1a\u9ede\u6578\u6536\u56de\uff0c\u7df4\u56de Lv50 \u4ee5\u5f8c\u518d\u62ff\u56de\u4f86\uff09\u3002\n\u7372\u5f97\uff1a\u5c6c\u6027\u4e0a\u9650 200\u3001\u88dd\u5099\u4e0d\u9650\u8077\u696d\u3001\u9762\u677f\u80fd\u529b +50\uff1b\u6cbb\u7642\u85e5\u6c34\u57fa\u790e\u88dc\u91cf\u8b8a\u70ba 3 \u500d\uff08\u4f8b\u5982 5\uff5e80 \u2192 15\uff5e240\uff09\u3002\n\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u8f49\u751f\u4e00\u6b21\uff0c\u78ba\u5b9a\u55ce\uff1f';
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u8f2a\u8ff4\u8f49\u751f', message: msg, okText: '\u8f49\u751f', cancelText: '\u53d6\u6d88', danger: true, onOk: go });
    else if (confirm(msg)) go();
    return { ok: true, pending: true };
  };
  
  var HEAL_SK = ['sk_heal1', 'sk_heal_mid', 'sk_heal2', 'sk_full_heal', 'sk_regen', 'sk_elf_lifespring', 'sk_elf_lifebless'];
  if (typeof window.rollHealingSpell === 'function') {
    var oRoll = window.rollHealingSpell;
    window.rollHealingSpell = function (sk, dS, caster, target) {
      var v = oRoll.apply(this, arguments);
      try {
        if (v > 0 && caster && caster.rebirth > 0 && sk && HEAL_SK.some(function (id) { return DB.skills[id] === sk; })) {
          var mx = (typeof healingSpellTargetMhp === 'function') ? healingSpellTargetMhp(target) : (target && target.mhp) || 0;
          v += Math.floor((Number(mx) || 0) * (sk.groupHeal ? 0.10 : 0.20));
        }
      } catch (e) {}
      return v;
    };
  }
  
  if (typeof window.renderHanNPC === 'function') {
    var oHan = window.renderHanNPC;
    window.renderHanNPC = function (div) {
      if (!reborn() || !div || typeof MASTERY_DATA === 'undefined' || !MASTERY_DATA[player.cls]) return oHan.apply(this, arguments);
      var md = MASTERY_DATA[player.cls];
      var cards = Object.keys(md.list).map(function (k) {
        var m = md.list[k];
        return '<div class="bg-slate-800/70 border-2 border-yellow-500/70 rounded p-3 text-left"><div class="font-bold text-yellow-300">\u2605 ' + m.n + '</div><div class="text-xs text-slate-300 mt-1 leading-relaxed">' + (m.d || m.msg || '') + '</div></div>';
      }).join('');
      div.innerHTML = '<div class="flex flex-col gap-3 p-2 items-center">'
        + '<div class="text-amber-200 font-bold text-lg tracking-widest">\u2014\u2014 \u7cbe \u901a \u4e4b \u9053 \u2014\u2014</div>'
        + '<div class="text-sm text-slate-300">\u76ee\u524d\u7cbe\u901a\uff1a<span class="text-yellow-300 font-bold">\u523b\u82e6\u4fee\u884c\u5b8c\u5168\u7cbe\u901a</span></div>'
        + '<div class="text-slate-400 text-xs">\u6f22\uff1a\u8d70\u904e\u8f2a\u8ff4\u7684\u4eba\uff0c\u5df2\u7d93\u628a\u56db\u689d\u8def\u90fd\u8d70\u5b8c\u4e86\u3002\u56db\u7a2e\u7cbe\u901a\u540c\u6642\u751f\u6548\uff0c\u4e0d\u5fc5\u518d\u9078\u3002</div>'
        + '<div class="grid gap-2 w-full max-w-[560px]" style="grid-template-columns:1fr 1fr;">' + cards + '</div></div>';
    };
  }
  
  (function () {
    var tag = function () {
      try {
        var host = document.getElementById('equipment-window-slots'); if (!host || typeof player === 'undefined' || !player || !player.eq) return;
        var w = player.eq.wpn, o = player.eq.offwpn;
        [[w, '\u4e3b\u624b'], [o, '\u526f\u624b']].forEach(function (x) {
          if (!x[0] || !o) return;
          var el = host.querySelector('[data-tip-uid="' + x[0].uid + '"]'); if (!el || el.querySelector('.afk-hand-tag')) return;
          var t = document.createElement('span'); t.className = 'afk-hand-tag'; t.textContent = x[1]; el.appendChild(t);
          var d = DB.items[x[0].id]; if (d) el.setAttribute('aria-label', x[1] + '\uff1a' + d.n);
        });
      } catch (e) {}
    };
    var st = document.createElement('style');
    st.textContent = '.afk-hand-tag{position:absolute;z-index:10;left:50%;top:-1px;transform:translate(-50%,-60%);padding:0 4px;font-size:10px;line-height:14px;border-radius:3px;background:#211e22;border:1px solid #a97a50;color:#e8c48a;white-space:nowrap;pointer-events:none}';
    var root = document.head || document.documentElement; if (root && root.appendChild) root.appendChild(st);
    var hook = function () {
      var host = document.getElementById && document.getElementById('equipment-window-slots'); if (!host || typeof MutationObserver === 'undefined') return false;
      new MutationObserver(tag).observe(host, { childList: true }); tag(); return true;
    };
    try { if (!hook() && document.addEventListener) document.addEventListener('DOMContentLoaded', hook); } catch (e) {}
  })();
  
  var chaBase = function () { try { var p = player; if (!p || p.classicMode) return 0; return (Number(p.base && p.base.cha) || 0) + (Number(p.alloc && p.alloc.cha) || 0); } catch (e) { return 0; } };
  (function () {
    var o = window.shopPrice; if (typeof o !== 'function' || o.__afkCha) return;
    var f = function (base) { var v = o.apply(this, arguments); try { if (chaBase() >= 200 && v > 0) return Math.max(1, Math.floor(v * 0.1)); } catch (e) {} return v; };
    f.__afkCha = true; window.shopPrice = f; try { (0, eval)('shopPrice = window.shopPrice'); } catch (e) {}
  })();
  window.__afkRebirth = { reborn: reborn, potionMultiplier: potionMultiplier, LV_PTS: LV_PTS, refundPts: refundPts, fixPts: fixPts, fixNeeded: fixNeeded };
  console.log('[AFK-rebirth] \u5df2\u555f\u7528\uff1a\u8f2a\u8ff4\u8f49\u751f');
})();

}catch(e){try{console.error("[pack] afk-rebirth.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (typeof DB === 'undefined' || !DB.items) return;
  var POTS = [
    ['potion_heal_anc1', '\u53e4\u4ee3\u9ad4\u529b\u6062\u5fa9\u5291', 100, 160, 2000, 'text-rose-300', '\u53e4\u4ee3\u9ad4\u529b\u6062\u5fa9\u5291.png', '\u53e4\u4ee3\u4eba\u4ee5\u5931\u50b3\u7684\u934a\u91d1\u8853\u8abf\u914d\u7684\u6cbb\u7652\u85e5\u6c34\uff0c\u73bb\u7483\u74f6\u4e0a\u523b\u8457\u5df2\u7d93\u6c92\u4eba\u8b80\u5f97\u61c2\u7684\u6587\u5b57\u3002'],
    ['potion_heal_anc2', '\u53e4\u4ee3\u5f37\u529b\u9ad4\u529b\u6062\u5fa9\u5291', 160, 480, 6000, 'text-amber-300', '\u53e4\u4ee3\u5f37\u529b\u9ad4\u529b\u6062\u5fa9\u5291.png', '\u53e4\u4ee3\u6230\u58eb\u51fa\u5f81\u524d\u4e00\u5b9a\u6703\u5e36\u4e0a\u7684\u6fc3\u7e2e\u85e5\u5291\uff0c\u559d\u4e0b\u6642\u80fd\u807d\u898b\u9060\u65b9\u6230\u9f13\u7684\u56de\u97f3\u3002'],
    ['potion_heal_anc3', '\u53e4\u4ee3\u7d42\u6975\u9ad4\u529b\u6062\u5fa9\u5291', 480, 540, 20000, 'text-sky-200', '\u53e4\u4ee3\u7d42\u6975\u9ad4\u529b\u6062\u5fa9\u5291.png', '\u64da\u8aaa\u662f\u6bb7\u6d77\u85a9\u7684\u795e\u5b98\u70ba\u8056\u6230\u8abf\u88fd\u7684\u79d8\u85e5\u3002\u74f6\u5e95\u6c89\u8457\u4e00\u9ede\u9ede\u4e0d\u6703\u6eb6\u89e3\u7684\u5149\u3002']
  ];
  POTS.forEach(function (x) {
    if (DB.items[x[0]]) return;
    DB.items[x[0]] = { n: x[1], type: 'pot', req: 'all', p: x[4], c: x[5], val: Math.round((x[2] + x[3]) / 2), valMin: x[2], valMax: x[3], gachaWeight: 0,
      img: 'assets/icons/items/' + x[6], d: x[7] + '\u6062\u5fa9 ' + x[2] + '\uff5e' + x[3] + ' \u9ede\u9ad4\u529b\uff08\u5929\u5802\u900f\u8996\u93e1\uff1a\u53e4\u4ee3\u9ad4\u529b\u6062\u5fa9\u5291\u7cfb\u5217\uff09\u3002\u5e2d\u7433\u5922\u57df\u93e1\u4e2d\u57fa\u790e\u88dc\u91cf ×1.5\u3002' };
  });
  
  var CPOTS = [
    ['potion_heal_canc1', '\u6fc3\u7e2e\u53e4\u4ee3\u9ad4\u529b\u6062\u5fa9\u5291', 'potion_heal_anc1', 'text-rose-300', 'assets/icons/ttmi/i158.png'],
    ['potion_heal_canc2', '\u6fc3\u7e2e\u53e4\u4ee3\u5f37\u529b\u9ad4\u529b\u6062\u5fa9\u5291', 'potion_heal_anc2', 'text-amber-300', 'assets/icons/items/\u98df\u4eba\u5de8\u9b54\u7684\u8840.png'],
    ['potion_heal_canc3', '\u6fc3\u7e2e\u53e4\u4ee3\u7d42\u6975\u9ad4\u529b\u6062\u5fa9\u5291', 'potion_heal_anc3', 'text-sky-200', 'assets/icons/ttmi/i159.png']
  ];
  CPOTS.forEach(function (x) {
    var b = DB.items[x[2]]; if (!b || DB.items[x[0]]) return;
    var lo = b.valMin * 3, hi = b.valMax * 3;
    DB.items[x[0]] = { n: x[1], type: 'pot', req: 'all', p: b.p * 3, c: x[3], val: Math.round((lo + hi) / 2), valMin: lo, valMax: hi, gachaWeight: 0, img: x[4], afkCondensed: x[2],
      d: '\u628a\u4e09\u7f50' + b.n + '\u6fc3\u7e2e\u6210\u4e00\u7f50\u3002\u6062\u5fa9 ' + lo + '\uff5e' + hi + ' \u9ede\u9ad4\u529b\uff08\uff1d' + b.n + ' ×3\uff09\u3002\u5947\u5ca9\u7684\u5de5\u5320 \u85a9\u514b\u7528' + b.n + ' ×3 \u88fd\u4f5c\u3002' };
  });
  var PACKS = [['potion_anc_pack2_30', 'potion_heal_anc2', 30], ['potion_anc_pack3_30', 'potion_heal_anc3', 30], ['potion_anc_pack2_45', 'potion_heal_anc2', 45], ['potion_anc_pack3_45', 'potion_heal_anc3', 45], ['potion_anc_pack2_300', 'potion_heal_anc2', 300], ['potion_anc_pack3_300', 'potion_heal_anc3', 300]];
  PACKS.forEach(function (x) {
    var t = DB.items[x[1]]; if (!t || DB.items[x[0]]) return;
    DB.items[x[0]] = { n: t.n + x[2] + '\u500b\u5305', type: 'etc', p: Math.round(t.p * x[2] * 0.95), c: t.c, gachaWeight: 0, eff: 'afk_pack', afkPack: { id: x[1], n: x[2] }, img: t.img,
      d: '\u7528\u76ae\u7e69\u6346\u597d\u7684\u4e00\u5305' + t.n + '\u3002\u958b\u555f\u80fd\u7372\u5f97' + t.n + ' ' + x[2] + ' \u500b\u3002' };
  });
  if (typeof window.useItem === 'function') {
    var oUse = window.useItem;
    window.useItem = function (u) {
      try {
        var it = (player.inv || []).find(function (i) { return i && i.uid === u; }), d = it && DB.items[it.id];
        if (d && d.afkPack && DB.items[d.afkPack.id]) {
          it.cnt = (it.cnt || 1) - 1;
          if (it.cnt <= 0) player.inv = player.inv.filter(function (i) { return i.uid !== u; });
          gainItem(d.afkPack.id, d.afkPack.n, true, true);
          logSys('\u4f60\u89e3\u958b\u4e86' + d.n + '\uff0c\u5f97\u5230 ' + DB.items[d.afkPack.id].n + ' ×' + d.afkPack.n + '\u3002');
          try { if (typeof closeModal === 'function') closeModal(); renderTabs(); updateUI(); saveGame(); } catch (e) {}
          return;
        }
      } catch (e) {}
      return oUse.apply(this, arguments);
    };
  }
  
  if (typeof window.getShopItemsForNpc === 'function') {
    var oShop = window.getShopItemsForNpc;
    window.getShopItemsForNpc = function () {
      var r = oShop.apply(this, arguments);
      try { if (r && r.indexOf('potion_ult') >= 0) { var add = POTS.map(function (x) { return x[0]; }).concat(PACKS.map(function (x) { return x[0]; })).filter(function (id) { return DB.items[id] && r.indexOf(id) < 0; }); var at = r.indexOf('potion_ult') + 1; r = r.slice(0, at).concat(add, r.slice(at)); } } catch (e) {}
      return r;
    };
  }
  
  try {
    var sel = document.getElementById('set-pot');
    if (sel) POTS.concat(CPOTS.map(function (x) { return [x[0], x[1], 0, 0, 0, x[3]]; })).forEach(function (x) { if (sel.querySelector('option[value="' + x[0] + '"]')) return; var o = document.createElement('option'); o.value = x[0]; o.textContent = x[1]; o.className = x[5]; sel.appendChild(o); });
  } catch (e) {}

  
  var dreamOn = function () { try { return !!(player && player.sherineDream && player.sherineMad); } catch (e) { return false; } };
  var DREAM_POT = 1.5;
  if (typeof window.potionHealBase === 'function') {
    var oPHB = window.potionHealBase;
    window.potionHealBase = function () { var v = oPHB.apply(this, arguments); return dreamOn() ? Math.floor(v * DREAM_POT) : v; };
  }
  if (typeof window._updateUIImpl === 'function') {
    var oUI = window._updateUIImpl;
    window._updateUIImpl = function () {
      var r = oUI.apply(this, arguments);
      try {
        var el = document.getElementById('dt-potion'); if (!el) return r;
        var base = (player.rebirth > 0 ? 3 : 1) * (dreamOn() ? DREAM_POT : 1);
        if (base > 1) { var t = String(el.textContent).replace(/\s*·.*$/, '') + ' · \u57fa\u790e ×' + base + (dreamOn() ? '\uff08\u5922\u57df\uff09' : ''); if (el.textContent !== t) el.textContent = t; }
      } catch (e) {}
      return r;
    };
  }
  window.__afkAncient = { CPOTS: CPOTS.map(function (x) { return x[0]; }), CBASE: CPOTS.map(function (x) { return x[2]; }), POTS: POTS.map(function (x) { return x[0]; }), PACKS: PACKS.map(function (x) { return x[0]; }), DREAM_POT: DREAM_POT };
  console.log('[AFK-ancient] \u5df2\u555f\u7528\uff1a\u53e4\u4ee3\u85e5\u6c34\u7cfb\u5217\u3001\u5e2d\u7433\u5922\u57df\u93e1\u85e5\u6c34 ×1.5');
})();

}catch(e){try{console.error("[pack] afk-ancient.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('arts')) return;
  if (typeof window.recomputeStats !== 'function') { console.warn('[AFK-arts] \u627e\u4e0d\u5230 recomputeStats\uff0c\u7565\u904e'); return; }

  
  
  
  var W = window; W.__afkArtTune = W.__afkArtTune || { knight: 3.5, arms: 2.5, sorc: 3.5, life: 3.5, illuPhantom: 7, ruler: 7, god: 4, ein: 6, classOut: { mage: 1 }, classPet: { mage: 1.2 }, dmag: 2.5, fuse: 4.5, minionMage: 0.8, athAttr: 2, athMag: 50, fafPanel: 0.5, fafAxe: 0.7, kdark: 3, kdoom: 0.3, dtime: 1.6, armsDr: 0.3, timeDr: 0, darkDr: 0.2, sorcDr: 0.15, leech: 0.05, illuLeech: 0.02, timeLeech: 0.01 };
  
  var clsOfStats = function (d) { try { if (typeof player !== 'undefined' && player && player.d === d) return player.cls; var a = (player && player.allies || []).find(function (x) { return x && x.d === d; }); return a ? a.cls : null; } catch (e) { return null; } };
  var classK = function (cls) { var t = W.__afkArtTune.classOut; return (cls && t && t[cls]) || 1; };
  
  var classPetK = function (cls) { var t = W.__afkArtTune.classPet; return (cls && t && t[cls]) || classK(cls); };
  if (typeof W.magicBaseDamage === 'function') {
    var oMBD = W.magicBaseDamage;
    W.magicBaseDamage = function (rolled, dStats) { var v = oMBD.apply(this, arguments); try { var k = classK(clsOfStats(dStats)); if (k !== 1 && v > 0) v = Math.max(1, Math.floor(v * k)); } catch (e) {} return v; };
  }
  
  
  
  var PANEL_LEAD = 0.6, PANEL_ALLY = 0.3;
  var panelS = function (owner) { if (!owner || owner.cls !== 'mage' || owner.classicMode) return 0; var p = (typeof player !== 'undefined') ? player : null; return owner === p ? PANEL_LEAD : PANEL_ALLY; };
  var N0 = function (x) { return Number(x) || 0; };
  var panelHit = function (owner, v) {
    var k = panelS(owner); if (!k) return v; var d = owner.d || {};
    v += k * (N0(d.magicDmg) + N0(d.extraDmg) + N0(d.str) + N0(d.int));
    if (Math.random() * 100 < k * N0(d.magicCrit)) v *= 1 + k * N0(d.magicCritDmg) / 100;
    return Math.max(1, Math.floor(v));
  };
  var panelHitBonus = function (owner) { var k = panelS(owner), d = (owner && owner.d) || {}; return k ? Math.floor(k * (N0(d.magicHit) + N0(d.dex))) : 0; };
  var wrapFn = function (name, mk) { if (typeof W[name] !== 'function' || W[name]._afkPanel) return; var f = mk(W[name]); f._afkPanel = true; W[name] = f; try { (0, eval)(name + ' = window.' + name); } catch (e) {} };
  wrapFn('petDerive', function (o) { return function () { var r = o.apply(this, arguments); try { var pl = P(); if (r && panelS(pl)) { var d = pl.d || {}, k = panelS(pl); r.hit = (r.hit || 0) + panelHitBonus(pl); r.mpRegBonus = (r.mpRegBonus || 0) + Math.floor(k * N0(d.wis) / 10); } } catch (e) {} return r; }; });
  wrapFn('petMhpEff', function (o) { return function () { var v = o.apply(this, arguments); try { var pl = P(), k = panelS(pl); if (k) v += Math.floor(k * N0(pl.d && pl.d.con) * 10); } catch (e) {} return v; }; });
  ['_sumDerive', '_zmbDerive'].forEach(function (fn) { wrapFn(fn, function (o) { return function (x, owner) { var r = o.apply(this, arguments); try { var ow = owner || P(); if (r && panelS(ow)) r = Object.assign({}, r, { hit: (r.hit || 0) + panelHitBonus(ow) }); } catch (e) {} return r; }; }); });
  var hookCompanion = function () {   
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.companionDamage !== 'function' || R.companionDamage._afkCls) return;
    var o = R.companionDamage;
    R.companionDamage = function (owner, s, t, dmg) { var v = o.apply(this, arguments); try { if (v > 0) v = panelHit(owner, v); } catch (e) {} try { var k = classPetK(owner && owner.cls); if (k !== 1 && v > 0) v = Math.max(1, Math.floor(v * k)); } catch (e) {} return v; };
    R.companionDamage._afkCls = true;
  };
  try { hookCompanion(); document.addEventListener('DOMContentLoaded', hookCompanion); } catch (e) {}
  if (typeof W.summonDamageMult === 'function') {
    var oSDM = W.summonDamageMult;
    W.summonDamageMult = function (sm, owner) { var v = oSDM.apply(this, arguments); try { var k = classPetK(owner && owner.cls); if (k !== 1) v = v * k; } catch (e) {} return v; };
  }
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var P = function () { return (typeof player !== 'undefined' && player) ? player : null; };
  var tk = function () { return S().ticks || 0; };
  var MS = function () { return (typeof mapState !== 'undefined' && mapState) ? mapState : null; };
  var log = function (h, c) { try { if (!S().ff && typeof logCombat === 'function') logCombat(h, c || 'player-special'); } catch (e) {} };
  var tag = function (n, c) { return '<span class="font-bold" style="color:' + (c || '#f0abfc') + ';text-shadow:0 0 6px ' + (c || '#a21caf') + '">\u3010' + n + '\u3011</span>'; };
  var nm = function (p) { return p === P() ? '\u4f60' : (p._allyName || '\u50ad\u5175'); };

  
  
  var ARTS_LORE = {"r_sword": "\u4e9e\u4e01\u738b\u65cf\u4ee3\u4ee3\u76f8\u50b3\u7684\u528d\u8a93\uff1a\u4ee5\u8840\u8d77\u8a93\uff0c\u4ee5\u8840\u9084\u8840\u3002\u528d\u5203\u6bcf\u98f2\u4e00\u6b21\u6575\u4eba\u7684\u8840\uff0c\u6301\u528d\u8005\u7684\u610f\u5fd7\u4fbf\u66f4\u71be\u70c8\u4e00\u5206\u3002", "r_rally": "\u738b\u8005\u632f\u81c2\u4e00\u547c\uff0c\u8840\u76df\u7684\u65d7\u5e5f\u4fbf\u5728\u6230\u5834\u4e0a\u63da\u8d77\uff0c\u6240\u6709\u540c\u4f34\u7684\u5200\u92d2\u90fd\u6307\u5411\u540c\u4e00\u500b\u65b9\u5411\u3002", "w_fate": "\u547d\u904b\u8d8a\u662f\u5c07\u4ed6\u63a8\u5411\u6b7b\u4ea1\uff0c\u4ed6\u7684\u528d\u4fbf\u8ff4\u97ff\u5f97\u8d8a\u97ff\u4eae\u3002\u5012\u4e0b\u53c8\u7ad9\u8d77\uff0c\u6b63\u662f\u9a0e\u58eb\u7684\u5bbf\u547d\u3002", "w_arms": "\u6b77\u7d93\u767e\u6230\u7684\u9a0e\u58eb\uff0c\u65e9\u5df2\u628a\u6bcf\u4e00\u7a2e\u5175\u5668\u90fd\u7df4\u6210\u4e86\u81ea\u5df1\u7684\u624b\u81c2\uff1b\u9023\u5c60\u9f8d\u528d\u7684\u92d2\u8292\uff0c\u4e5f\u5728\u4ed6\u624b\u4e2d\u91cd\u73fe\u3002", "m_shilen": "\u53d7\u6b7b\u4ea1\u5973\u795e\u5e2d\u7433\u5782\u9752\u7684\u8853\u58eb\u3002\u5f9e\u51a5\u754c\u53ec\u56de\u7684\u50d5\u5f9e\u65e9\u5df2\u6b7b\u904e\u4e00\u6b21\uff0c\u518d\u4e5f\u4e0d\u77e5\u4f55\u8b02\u6b7b\u4ea1\u3002", "m_atheist": "\u4e0d\u518d\u5411\u6bb7\u6d77\u85a9\u3001\u4e5f\u4e0d\u518d\u5411\u4efb\u4f55\u795e\u7947\u7948\u79b1\u7684\u6cd5\u5e2b\u3002\u4ed6\u53ea\u76f8\u4fe1\u81ea\u5df1\u638c\u4e2d\u7684\u9b54\u529b\u2014\u2014\u9023\u8af8\u795e\u90fd\u5f97\u70ba\u6b64\u4ed8\u51fa\u4ee3\u50f9\u3002", "e_einhasad": "\u53d7\u5149\u660e\u5973\u795e\u6bb7\u6d77\u85a9\u795d\u798f\u7684\u5996\u7cbe\uff0c\u8ddf\u96a8\u5979\u7684\u5c6c\u6027\u7cbe\u9748\u5316\u70ba\u5143\u7d20\u4e4b\u795e\u3002", "e_ruler": "\u4ee5\u4e00\u5df1\u4e4b\u8eab\u7d71\u5fa1\u5730\u3001\u6c34\u3001\u706b\u3001\u98a8\u7684\u5996\u7cbe\u3002\u4e16\u754c\u6a39\u4e0b\u7684\u56db\u5927\u7cbe\u9748\uff0c\u90fd\u807d\u5f9e\u5979\u7684\u865f\u4ee4\u3002", "d_time": "\u6c90\u6d74\u65bc\u6642\u4e4b\u6d41\u7684\u6697\u6bba\u8005\u3002\u4f60\u7728\u4e00\u6b21\u773c\uff0c\u4ed6\u7684\u5200\u5df2\u843d\u4e0b\u5169\u6b21\u3002", "d_magic": "\u4ee5\u9b54\u529b\u70ba\u8840\u7684\u9ed1\u6697\u5996\u7cbe\uff0c\u6bcf\u4e00\u9053\u5492\u6587\u90fd\u6703\u5728\u56de\u97f3\u4e2d\u518d\u97ff\u4e00\u6b21\u3002", "i_sorc": "\u628a\u5e7b\u8c61\u78e8\u6210\u5229\u5203\u7684\u5e7b\u8853\u58eb\uff0c\u771f\u8207\u5047\u7684\u754c\u7dda\u5728\u4ed6\u624b\u4e2d\u6d88\u5931\u3002", "i_life": "\u5c07\u50b7\u75db\u7de8\u7e54\u6210\u751f\u547d\u7684\u5e7b\u8853\u58eb\uff0c\u8d8a\u662f\u53d7\u50b7\uff0c\u8d8a\u662f\u9811\u5f37\u3002", "k_dark": "\u5411\u95c7\u4e4b\u9f8d\u737b\u4e0a\u8840\u8089\u7684\u9f8d\u9a0e\u58eb\u3002\u8840\u5951\u63db\u4f86\u8db3\u4ee5\u711a\u76e1\u4e00\u5207\u7684\u529b\u91cf\uff0c\u4e5f\u8b93\u81ea\u5df1\u7684\u8840\u4e00\u9ede\u4e00\u9ede\u6d41\u4e7e\u3002", "k_doom": "\u6368\u68c4\u5175\u5203\u3001\u53ea\u4ee5\u7d55\u671b\u70ba\u6b66\u5668\u7684\u9f8d\u9a0e\u58eb\uff0c\u5728\u5922\u7684\u76e1\u982d\u7b49\u8457\u5c60\u9f8d\u3002", "n_fafurion": "\u72c2\u6230\u58eb\u7684\u65a7\u5203\u4e0a\u6c92\u6709\u9000\u8def\u3002\u4ed6\u628a\u81ea\u5df1\u7684\u8840\u4e5f\u7b97\u9032\u4e86\u9019\u5834\u6bba\u622e\uff0c\u8d8a\u75db\uff0c\u780d\u5f97\u8d8a\u6df1\u3002", "n_heine": "\u4e16\u4ee3\u5b88\u671b\u6d77\u97f3\u7684\u6230\u58eb\uff0c\u65e5\u591c\u9762\u5411\u6df1\u6d77\u3002\u4ed6\u5b88\u8457\u9019\u7247\u571f\u5730\uff0c\u4e5f\u7b49\u8457\u6c34\u9f8d\u6cd5\u5229\u6602\u6d6e\u51fa\u6d77\u9762\u7684\u90a3\u4e00\u5929\u3002"};
  var ARTS = {
    r_sword:     { cls: 'royal',    n: '\u8840\u8a93\u738b\u528d',   d: '\u52c7\u731b\u610f\u5fd7\u7684\u767c\u52d5\u7387\u63d0\u5347\u5230 50%\uff08\u50b7\u5bb3 ×1.5 \u4e0d\u8b8a\uff09\uff0c\u767c\u52d5\u6642\u540c\u6642\u65bd\u653e\u5438\u8840\u9b3c\u4e4b\u543b\uff08\u6548\u679c ×2\uff09\u3002\u4e00\u822c\u653b\u64ca\u5438\u53d6 30% \u50b7\u5bb3\u8f49\u70ba HP\uff1b\u4e00\u822c\u653b\u64ca\u8ffd\u52a0 1 \u6b21\u3002' },
    r_rally:     { cls: 'royal',    n: '\u738b\u8005\u865f\u4ee4',   d: '\u4f60\u6bcf\u6b21\u4e00\u822c\u653b\u64ca\uff0c\u81ea\u5df1\u8ffd\u52a0 1 \u6b21\uff0c\u5bf5\u7269\u8207\u53ec\u559a\u7269\u5404\u8ffd\u52a0 1 \u6b21\u653b\u64ca\u3002\u865f\u4ee4\u4e4b\u4e0b\uff0c\u5168\u968a\uff08\u73a9\u5bb6\u3001\u50ad\u5175\u3001\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u8b77\u885b\uff09\u53d7\u5230\u7684\u7269\u7406\u50b7\u5bb3 \u221250%\uff08\u53ef\u8207\u8056\u7d50\u754c\u758a\u52a0\uff0c\u5408\u8a08\u4e0a\u9650 75%\uff0c\u5c6c\u6027\u50b7\u5bb3\u4e0d\u7b97\uff09\u3002\u767c\u865f\u4ee4\u7684\u738b\u8005\u672c\u4eba\u5728\u6240\u6709\u6e1b\u50b7\u7b97\u5b8c\u5f8c\u518d \u221250%\u3002' },
    w_fate:      { cls: 'knight',   n: '\u547d\u904b\u8ff4\u97ff',   d: '\u9020\u6210\u7684\u50b7\u5bb3 ×4.5\u3002\u6240\u6709\u56de\u5fa9 +100%\u3001HP \u81ea\u7136\u6062\u5fa9 ×10 \u4e14\u6bcf 4 \u79d2\u4e00\u6b21\u3001HP +5000\u3001\u50b7\u5bb3\u6e1b\u514d +50\u3001\u4e94\u7a2e\u5c6c\u6027\u6297\u6027 +200\uff1b\u6bcf 5 \u79d2\u4e00\u6b21\uff0c\u53d7\u5230\u7684\u50b7\u5bb3\u6e1b\u534a\uff08\u771f\u50b7\u3001\u7269\u7406\u3001\u9b54\u6cd5\u3001\u5c6c\u6027\u90fd\u7b97\uff09\u3002HP<50% \u89f8\u767c\u4e0d\u5c48\u547d\u904b\uff1aHP \u5168\u6eff\u3001\u6548\u679c ×2\uff1bHP<30% \u89f8\u767c\u7d55\u671b\u8eab\u8ec0\uff1aHP \u5168\u6eff\u3001\u6548\u679c ×3\uff0c\u4e26\u7372\u5f97\u6bcf\u5834\u6230\u9b25\u4e00\u6b21\u7684\u514d\u6b7b\u3002\u9a0e\u58eb\u633a\u8eab\u5728\u524d\uff1a\u6575\u4eba\u512a\u5148\u653b\u64ca\u4f60\uff0c\u4f60\u984d\u5916\u6e1b\u50b7 10%\uff0c\u4e4b\u5f8c\u518d\u6263 500 \u9ede\u6700\u7d42\u6e1b\u50b7\uff08\u771f\u5be6\u6e1b\u50b7\uff09\u3002\u8eab\u70ba\u50ad\u5175\u6642\uff0c\u4ee3\u70ba\u627f\u53d7\u5176\u4ed6\u50ad\u5175\u53d7\u5230\u7684\u653b\u64ca\u8207\u9b54\u6cd5\u50b7\u5bb3 50%\uff08\u738b\u7684 10% \u771f\u5be6\u50b7\u5bb3\u4e0d\u8f49\uff1b\u6700\u591a\u625b\u5230\u81ea\u5df1\u5269 1 HP\uff09\u3002\u9818\u57df\uff1a\u5c0d\u982d\u76ee\u7684\u50b7\u5bb3 +10%\u3002' },
    w_arms:      { cls: 'knight',   n: '\u842c\u5175\u4e4b\u9053',   d: '\u9020\u6210\u7684\u50b7\u5bb3 ×3.5\u3002\u767e\u6230\u4e4b\u8ec0\uff1a\u53d7\u5230\u7684\u50b7\u5bb3 \u221230%\uff0c\u4e00\u822c\u653b\u64ca\u9020\u6210\u50b7\u5bb3\u7684 5% \u8f49\u70ba HP\u3002\u7834\u7532\uff1a\u7121\u8996\u76ee\u6a19\u7684\u786c\u76ae\u3002\u9f8d\u7684\u4e00\u64ca\uff08\u5c60\u9f8d\u528d\u7684\u529b\u91cf\uff09\uff1a\u4e00\u822c\u653b\u64ca 80% \u6a5f\u7387\u5c0d\u5168\u5834\u6575\u4eba\u9020\u6210 3D(\u529b\u91cf)+30 \u5fc5\u4e2d\u56fa\u5b9a\u50b7\u5bb3\u3002\u7c89\u8eab\u788e\u9aa8\uff1a\u76ee\u6a19\u6c92\u6709\u786c\u76ae\u6642\uff0c\u91cd\u64ca\u50b7\u5bb3 ×2\u3002\u81f4\u547d\u5275\u50b7\uff1a\u547d\u4e2d\u5f8c\u76ee\u6a19 5 \u79d2\u5167\u53d7\u5230\u7684\u7269\u7406\u50b7\u5bb3 +20%\uff1b\u8fd1\u8ddd\u96e2\u547d\u4e2d +50\u3002\u9996\u64ca\uff1a\u5c0d\u6bcf\u500b\u6575\u4eba\u7684\u7b2c\u4e00\u64ca\uff0c\u6b66\u5668\u9ab0\u6539\u7528\u6700\u5927\u503c ×10\uff08\u8ddf\u795e\u8a71\u8b8a\u8eab\u7684\u9996\u64ca\u52a0\u6210\u5404\u7b97\u5404\u7684\uff09\uff1b\u7a7f\u96d9\u5b50\u5ea7\u8056\u8863\u6642\uff0c\u9996\u64ca\u8b8a\u6210\u524d\u4e94\u64ca\u50b7\u5bb3 ×30\uff1b\u7a7f\u91d1\u725b\u5ea7\u8056\u8863 AC \u2212100\u3001\u9b54\u9632 +100\u3001\u4e94\u5c6c\u6027\u6297\u6027 +100\u3001\u50b7\u5bb3\u6e1b\u514d +10\u3002\u9818\u57df\uff1a\u4e00\u822c\u653b\u64ca\u50b7\u5bb3 +15%\u3002' },
    m_shilen:    { cls: 'mage',     n: '\u5e2d\u7433\u7737\u5c6c',   d: '\u53ec\u559a\u8853\u4e00\u53e3\u6c23\u53ec\u559a 20 \u96bb\uff08\u53ec\u559a\u5100\u5f0f\u7684\u9b54\u8853\u5e03\u7684\u53ec\u559a\u4e0a\u9650\u52a0\u6210\u53e6\u5916\u52a0\u4e0a\u53bb\uff09\uff1b\u5bf5\u7269\u8207\u53ec\u559a\u7269\u7684\u547d\u4e2d\u3001\u9b54\u9632\u3001\u6bcf\u6b21\u653b\u64ca\u7684\u50b7\u5bb3\u3001\u6bcf\u6b21\u53d7\u64ca\u7684\u6e1b\u514d\u90fd +(WIS+INT)×0.8\uff0c\u800c\u4e14\u4e0d\u6703\u6b7b\u4ea1\uff08HP \u6700\u4f4e 1\uff09\u3002\u53ec\u559a\u5f8c\u7acb\u523b\u878d\u5408\u6210\u4e00\u96bb\u878d\u5408\u9b54\u7378\uff08\u751f\u547d\u662f\u5168\u90e8\u52a0\u7e3d\uff0c\u50b7\u5bb3 ×4.5\uff1b\u8d85\u904e 20 \u96bb\u6642\u50b7\u5bb3\u518d\u7167\u96bb\u6578 ÷ 20 \u63d0\u9ad8\uff09\uff0c\u6bcf 3 \u79d2\u96a8\u6a5f\u65bd\u653e\u96f7\u9706\u98a8\u66b4\uff0f\u9f8d\u6372\u98a8\uff0f\u6975\u5149\u96f7\u96fb\uff0f\u71c3\u71d2\u7684\u706b\u7403\uff08\u50b7\u5bb3\u7167\u6cd5\u5e2b\u9b54\u6cd5\u8a08\u7b97\uff09\u3002\u9818\u57df\uff1a\u5728\u5e2d\u7433\u5922\u57df\u93e1\u9020\u6210\u7684\u50b7\u5bb3 +15%\uff1b\u5bf5\u7269\u8207\u53ec\u559a\u7269\u7684\u50b7\u5bb3 +15%\u3002' },
    m_atheist:   { cls: 'mage',     n: '\u80cc\u795e\u8005',   d: '\u80cc\u795e\u72c0\u614b\u4e2d\uff1a\u9b54\u6cd5\u50b7\u5bb3 +50\u3001\u9b54\u6cd5\u547d\u4e2d +100\uff0c\u6bcf 5 \u79d2\u81ea\u52d5\u65bd\u653e\u4e00\u6b21\u5c6c\u6027\u9b54\u6cd5\u6b66\u5668\u6548\u679c\uff08\u56db\u5c6c\u6027\u8f2a\u6d41\uff0c\u5a01\u529b ×2\uff0c\u4e0d\u8017 MP\uff1b\u50ad\u5175 10 \u79d2\u4e00\u6b21\u3001\u6548\u679c ×0.8\uff09\u3002\u9032\u5165\u6230\u9b25 1 \u5206\u9418\u6642\u5426\u5b9a\u8af8\u795e\uff1a\u6240\u6709\u6575\u4eba\u6263\u6700\u5927 HP 20%\uff08\u6b7b\u4ea1\u5973\u795e\u5e2d\u7433\u53ea\u6263 5%\uff09\uff0c\u4e4b\u5f8c\u9677\u5165\u865b\u5f31 5 \u5206\u9418\uff08\u6c92\u6709\u80cc\u795e\u72c0\u614b\u7684\u52a0\u6210\uff0c\u9020\u6210\u7684\u50b7\u5bb3 \u221215%\uff09\uff0c5 \u5206\u9418\u5f8c\u518d\u6b21\u9032\u5165\u80cc\u795e\u72c0\u614b\u3002\u9818\u57df\uff1a\u9b54\u6cd5\u50b7\u5bb3 +30%\uff1b\u81ea\u5df1\u65bd\u653e\u6642 MP \u6d88\u8017 +50%\uff0c\u7bc4\u570d\u653b\u64ca\u9b54\u6cd5\u6c92\u6709 3 \u79d2\u51b7\u537b\u3002' },
    e_einhasad:  { cls: 'elf',      n: '\u6bb7\u6d77\u85a9\u7737\u5c6c', d: '\u5bf5\u7269\u3001\u53ec\u559a\u7269\u8207\u5c6c\u6027\u7cbe\u9748\u7684\u547d\u4e2d\u3001\u9b54\u9632\u3001\u6bcf\u6b21\u653b\u64ca\u7684\u50b7\u5bb3\u3001\u6bcf\u6b21\u53d7\u64ca\u7684\u6e1b\u514d\u90fd +(WIS+INT)×1.2\uff0c\u800c\u4e14\u4e0d\u6703\u6b7b\u4ea1\uff08HP \u6700\u4f4e 1\uff09\uff1b\u5c6c\u6027\u7cbe\u9748\u5316\u70ba\u5143\u7d20\u795e\uff1a\u50b7\u5bb3\u8207 HP ×5\uff1b\u7a7f\u53ec\u559a\u5100\u5f0f\u7684\u9b54\u8853\u5e03\u591a\u53ec\u559a\u7684\u5c6c\u6027\u7cbe\u9748\u6703\u4e00\u8d77\u878d\u5408\u6210\u4e00\u5c0a\u878d\u5408\u5143\u7d20\u795e\uff08\u751f\u547d\u52a0\u7e3d\u3001\u50b7\u5bb3 ×\u96bb\u6578\uff09\u3002\u6bb7\u6d77\u85a9\u7684\u5149\u8292\uff1a\u4e00\u822c\u653b\u64ca\u50b7\u5bb3 ×7\u3002\u9818\u57df\uff1a\u5bf5\u7269\u8207\u53ec\u559a\u7269\u7684\u50b7\u5bb3 +25%\u3002' },
    e_ruler:     { cls: 'elf',      n: '\u56db\u5143\u7d20\u4e3b\u5bb0',     d: '\u81ea\u52d5\u5b78\u6703\u56db\u7a2e\u5c6c\u6027\u7684\u7cbe\u9748\u9b54\u6cd5\uff08\u63db\u6389\u9019\u9580\u6280\u85dd\u4e5f\u4e0d\u6703\u907a\u5fd8\uff0c\u53ea\u662f\u4e0d\u540c\u5c6c\u6027\u7684\u4e0d\u80fd\u65bd\u653e\uff09\uff1b\u56db\u5143\u7d20\u878d\u5408\uff1a\u5168\u90e8\u7cbe\u9748\u9b54\u6cd5\u589e\u76ca\u52a0\u7e3d ×3 \u5e38\u99d0\u3002HP<50% \u89f8\u767c\u4e0d\u5c48\u547d\u904b\uff08HP \u5168\u6eff\uff09\u3002\u9762\u677f\u80fd\u529b +50\u3001\u8fd1\uff0f\u9060\uff0f\u9b54\u6cd5\u7206\u64ca +15%\uff1b\u6bcf\u6b21\u4e00\u822c\u653b\u64ca\u4ee5\u8fd1\u6230\uff0b\u9060\u653b\uff0b\u9b54\u6cd5\u4e09\u7a2e\u4e00\u8d77\u8a08\u7b97\uff0c\u518d\u53d7\u56db\u5143\u7d20\u52a0\u6301\uff08\u50b7\u5bb3 ×8\uff09\u3002' },
    d_time:      { cls: 'dark',     n: '\u6642\u6d41\u6697\u6bba\u8005',     d: '\u6703\u5fc3\u4e00\u64ca\u7684 HP\uff0fMP \u6d88\u8017\u6e1b\u534a\uff1b\u4e00\u822c\u653b\u64ca\u518d\u591a\u7b97 1.6 \u500d\u5fc5\u5b9a\u7206\u64ca\u7684\u50b7\u5bb3\uff08\u50b7\u5bb3 ×2.6\uff09\u3002\u7206\u64ca\u50b7\u5bb3 +50%\u3001\u8fd1\u8ddd\u96e2\u7206\u64ca\u7387 +50%\u3002HP<30% \u89f8\u767c\u7d55\u671b\u8eab\u8ec0\uff08HP \u5168\u6eff\uff09\u3002\u4e00\u822c\u653b\u64ca\u9020\u6210\u50b7\u5bb3\u7684 1% \u8f49\u70ba HP\u3002' },
    d_magic:     { cls: 'dark',     n: '\u9b54\u8840\u5492\u8005',     d: '\u5b78\u6703\u5341\u968e\u9b54\u6cd5\uff1b\u65bd\u653e\u653b\u64ca\u9b54\u6cd5\u5f8c\uff0c\u5492\u6587\u7684\u56de\u97f3\u6703\u514d\u8cbb\u518d\u65bd\u653e\u4e00\u6b21\uff0c\u6bcf\u6b21\u984d\u5916 +(WIS+INT)×1.5 \u50b7\u5bb3\u3002MP \u81ea\u7136\u6062\u5fa9 ×6\u3001MP \u6062\u5fa9 +50\u3001MP +500\uff1b\u9ed1\u6697\u5996\u7cbe\u9b54\u6cd5 MP \u6d88\u8017\u6e1b\u534a\u3002HP<30% \u6642\u81ea\u52d5\u65bd\u653e\u4e00\u8f2a\u56db\u5c6c\u6027\u4e94\u968e\u4e94\u661f\u9b54\u6cd5\uff08\u6bcf\u5834\u6230\u9b25\u4e00\u6b21\uff09\u3002\u9b54\u8840\u8b77\u8eab\uff1a\u9020\u6210\u7684\u50b7\u5bb3 +250%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u221220%\uff0c\u9020\u6210\u50b7\u5bb3\u7684 5% \u8f49\u70ba HP\u3002' },
    i_sorc:      { cls: 'illusion', n: '\u5e7b\u5203\u8853\u58eb',     d: '\u6240\u6709\u50b7\u5bb3 ×4.5\uff1b\u653b\u64ca\u901f\u5ea6\u63d0\u5347\u5230\u6bcf\u79d2 2 \u6b21\u3002\u5e7b\u8c61\u66ff\u8eab\uff1a\u53d7\u5230\u7684\u50b7\u5bb3 \u221215%\uff0c\u9020\u6210\u50b7\u5bb3\u7684 2% \u8f49\u70ba HP\u3002\u9818\u57df\uff1a\u81ea\u5df1\u4ee5\u5916\u7684\u968a\u53cb\u3001\u5bf5\u7269\u3001\u5b88\u8b77\u8005\u53d7\u5230\u7684\u50b7\u5bb3 \u221210%\u3002' },
    i_life:      { cls: 'illusion', n: '\u7e54\u547d\u8853\u58eb',     d: '\u53d7\u5230\u50b7\u5bb3\u7684 50% \u8f49\u70ba\u6cbb\u7642\uff08\u7b49\u65bc\u53ea\u53d7\u4e00\u534a\u50b7\u5bb3\uff09\uff1b\u6cbb\u7642\u6e1b\u76ca\u6548\u679c\u6e1b\u534a\uff0c\u6c59\u6fc1\u4e4b\u6c34\u5b8c\u5168\u7121\u6548\u3002\u751f\u547d\u4e4b\u7dda\uff1a\u6240\u6709\u50b7\u5bb3 ×4.5\uff0c\u9020\u6210\u50b7\u5bb3\u7684 2% \u8f49\u70ba HP\u3002\u9818\u57df\uff1a\u53d7\u5230\u7684\u6cbb\u7642\u3001\u5c0d\u968a\u53cb\u65bd\u653e\u7684\u6cbb\u7642 +25%\u3002' },
    k_dark:      { cls: 'dragon',   n: '\u95c7\u9f8d\u8840\u5951', d: '\u6240\u6709\u50b7\u5bb3 ×4\uff0c\u5c0d\u56db\u5927\u9f8d\u518d +50%\u3002\u8840\u5951\u7684\u4ee3\u50f9\uff1a\u6bcf\u79d2\u640d\u5931 100 HP\uff08\u771f\u5be6\u50b7\u5bb3\uff0c\u4e0d\u6703\u56e0\u6b64\u6b7b\u4ea1\uff09\u3001\u53d7\u5230\u7684\u6cbb\u7642 \u221250%\u3001\u56db\u5c6c\u6027\u6297\u6027 \u221250\u3002' },
    k_doom:      { cls: 'dragon',   n: '\u7d55\u671b\u5c60\u9f8d\u8005', d: '\u6240\u6709\u50b7\u5bb3 +30%\u3002\u4e0d\u80fd\u88dd\u5099\u6b66\u5668\u3002\u6bcf\u79d2\u653b\u64ca\u4e00\u6b21\uff0c\u6bcf\u4e00\u64ca\u50b7\u5bb3 ×10\uff1b\u6bcf\u6b21\u653b\u64ca\u9644\u52a0\u56db\u5c6c\u6027\u771f\u5be6\u50b7\u5bb3\u5404 100\uff08\u5c0d\u56db\u5927\u9f8d 1000\uff09\u3002\u5438\u8840 100%\u3001\u53d7\u5230\u7684\u6cbb\u7642 +500%\u3001HP \u22121000\u3002HP<50% \u4e0d\u5c48\u547d\u904b\uff1a\u5c6c\u6027\u50b7\u5bb3\u8b8a 200\uff1bHP<30% \u7d55\u671b\u8eab\u8ec0\uff1a\u8b8a 500\u3002\u6697\u5922\u661f\u8ff4\uff08\u55ae\u4eba\uff09\u4e2d\u6548\u679c ×2\u3001\u6e1b\u50b7 50%\uff0c\u4e0d\u5c48\u547d\u904b\u6642\u56db\u5c6c\u6027\u6297\u6027 +100\u3001\u7d55\u671b\u8eab\u8ec0\u6642 +200\u3002' },
    n_fafurion:  { cls: 'warrior',   n: '\u8840\u6012\u72c2\u65a7',   d: '\u72c2\u6230\u58eb\u4e4b\u9053\uff1a\u6574\u9ad4\u57fa\u790e\u50b7\u5bb3 +50%\uff1b\u9762\u677f\u7684\u8fd1\uff0f\u9060\u8ddd\u96e2\u8207\u9b54\u6cd5\u7684\u50b7\u5bb3\u3001\u547d\u4e2d\u3001\u984d\u5916\u50b7\u5bb3\u3001\u984d\u5916\u547d\u4e2d\u90fd ×1.5\uff0c\u8fd1\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3 +100%\uff08\u8fd1\u8ddd\u96e2\u7206\u64ca\u7387\u4e0d\u8b8a\uff09\uff1b\u4e94\u7a2e\u5c6c\u6027\u6297\u6027 +100\u3001\u9b54\u9632 +100\uff0c\u4f46 AC +200\uff08\u8b8a\u5dee\uff09\u3002\u88dd\u5099\u65a7\u7cfb\uff08\u920d\u5668\uff09\u6b66\u5668\u6642\uff0c\u4e00\u822c\u653b\u64ca\u5728\u5de6\u53f3\u624b\u5404\u4e00\u64ca\u4e4b\u5916\u518d\u8ffd\u52a0\u4e00\u8f2a\u5de6\u53f3\u624b\uff08\u7b2c\u4e8c\u8f2a\u50b7\u5bb3 70%\uff09\u3002\u4e00\u822c\u653b\u64ca\u9020\u6210\u50b7\u5bb3\u7684 5% \u5438\u8840\u3002\u6230\u9b25\u958b\u59cb\u5f8c\u9677\u5165\u300c\u738b\u7684\u72c2\u66b4\u300d\uff1a\u50b7\u5bb3\u3001\u8fd1\u8ddd\u96e2\u547d\u4e2d +20%\uff0c\u4f46\u6bcf 10 \u79d2\u5931\u53bb\u6700\u5927 HP 20%\uff08\u6700\u4f4e\u5269 1\uff09\uff1bHP \u81ea\u7136\u6062\u5fa9\u8207\u559d\u85e5\u6c34\u5b8c\u5168\u7121\u6548\uff08\u5438\u8840\u3001\u5225\u4eba\u7684\u6cbb\u7642\u9b54\u6cd5\u7167\u5e38\uff09\u3002' },
    n_heine:     { cls: 'warrior',   n: '\u6d77\u97f3\u5b88\u671b\u8005', d: '\u5728\u6d77\u97f3\u5730\u5340\uff1a\u4e00\u822c\u653b\u64ca 50% \u6a5f\u7387\u5373\u6b7b\uff08\u982d\u76ee\u4e5f\u7b97\uff09\u3001\u50b7\u5bb3 +100%\u3001\u8ffd\u52a0 1 \u6b21\u653b\u64ca\uff1bHP \u81ea\u7136\u6062\u5fa9 ×5\u3001AC \u22121000\u3001\u9b54\u9632 +1000\u3002\u5c0d\u6cd5\u5229\u6602\uff1a\u6bcf\u79d2\u653b\u64ca\u4e00\u6b21\u3001\u6bcf\u4e00\u64ca\u50b7\u5bb3 ×10\u3001\u8ffd\u52a0 5 \u6b21\u653b\u64ca\uff1b\u5438\u8840 30% \u6cbb\u7642\u5168\u968a\uff085 \u79d2\u4e00\u6b21\uff09\uff1b\u53d7\u5230\u6cd5\u5229\u6602\u7684\u50b7\u5bb3 \u221290%\u3002\u6575\u4eba\u512a\u5148\u653b\u64ca\u4f60\uff0c\u4f60\u984d\u5916\u6e1b\u50b7 10%\u3002' }
  };
  var SAVES = { w_fate: { fate: 1, desp: 1 }, e_ruler: { fate: 1 }, d_time: { desp: 1 }, k_doom: { fate: 1, desp: 1 } };
  var ATTR5 = [['sk_meteor'], ['sk_fire_storm', 'sk_blizzard'], ['sk_thunder_storm', 'sk_tornado'], ['sk_earthquake', 'sk_blaze']];
  var FUSE_SK = ['sk_thunder_storm', 'sk_tornado', 'sk_aurora', 'sk_fireball'];

  var rawArt = function (p) { if (!p || !(p.rebirth > 0)) return null; var a = p.rebirthArt; return (a && ARTS[a] && ARTS[a].cls === p.cls) ? a : null; };
  
  var ART_CAP = 4, capT = -1, capOk = null, capSeen = null, capMe = null;
  var artAllowed = function (p) {
    if (recompAlly() && capOk) return capOk.has(p) || !capSeen.has(p);   
    var me = P(); if (!me) return true;
    var party = [me].concat(GiranPartyView.combatAllies(me));
    var t = tk();
    if (t !== capT || !capOk || capMe !== me || capSeen.size !== party.length || (!capSeen.has(p) && party.indexOf(p) >= 0)) {
      capT = t; capMe = me; capOk = new Set(); capSeen = new Set(party); var n = {};
      party.forEach(function (x) { var a = x && rawArt(x); if (!a) return; n[a] = (n[a] || 0) + 1; if (n[a] <= ART_CAP) capOk.add(x); });
    }
    if (capOk.has(p)) return true;
    return !capSeen.has(p);   
  };
  var art = function (p) { var a = rawArt(p); return a && artAllowed(p) ? a : null; };
  W.__afkArtOf = art;
  
  var bx2 = function (p) { try { return art(p) !== 'n_fafurion' && !!(W.__afkBloodFaf && W.__afkBloodFaf(p)); } catch (e) { return false; } };
  var bfaf = function (p) { return art(p) === 'n_fafurion' || bx2(p); };
  var recompAlly = function () { return typeof _recomputingAlly !== 'undefined' && _recomputingAlly; };
  var isAllyObj = function (p) { return !!p && (p._slot !== undefined || (p === P() && recompAlly())); };
  var partyN = 1;
  
  var F = function (p) { return 1; };
  
  var PEN3 = 0.15, PEN4 = 0.20;
  var artPen = function (p) {
    var a = art(p); if (!a) return 0;
    var me = P(); if (!me) return 0;
    var n = [me].concat(GiranPartyView.combatAllies(me)).filter(function (x) { return x && art(x) === a; }).length;
    var pen = (n >= 3 ? PEN3 : 0) + (n >= 4 ? PEN4 : 0);
    if (partyN >= 16) pen *= 2;
    return Math.min(0.9, pen);
  };
  var hpOf = function (p) { return p === P() && !recompAlly() ? p.hp : p.curHp; };
  var setHp = function (p, v) { if (p === P() && !recompAlly()) p.hp = v; else p.curHp = v; };
  var heal = function (p, v) { if (!(v > 0) || !p) return; var h = hpOf(p) || 0; setHp(p, Math.min(p.mhp || h, h + Math.floor(v))); };
  var dreamOn = function () { try { return !!(window.__afkDreamStar && window.__afkDreamStar.on()); } catch (e) { return false; } };
  var inHeine = function () { try { var m = MS(); return !!(m && typeof mapRegionOf === 'function' && mapRegionOf(m.current) === 'heine'); } catch (e) { return false; } };
  var isFaf = function (m) { return !!m && (/\u6cd5\u5229\u6602/.test(m.n || '') || (S().antharas && S()._afkDragon === 'fafurion')); };
  var isDragon = function (m) { return !!m && (/\u5b89\u5854\u745e\u65af|\u6cd5\u5229\u6602|\u5df4\u62c9\u5361\u65af|\u6797\u5fb7\u62dc\u723e/.test(m.n || '') || !!S().antharas); };
  
  var AXE_TAGS = ['\u55ae\u624b\u920d\u5668', '\u96d9\u624b\u920d\u5668'];
  var axeOf = function (p) { var e = p && p.eq && p.eq.wpn, d = e && DB.items[e.id]; if (!d) return false; var tg = (typeof getWeaponTags === 'function') ? getWeaponTags(e.id) : []; return AXE_TAGS.some(function (x) { return tg.indexOf(x) >= 0; }) || /\u65a7/.test(d.n || ''); };
  var ragey = function (p) { return bfaf(p) && inBattle(); };
  var leaderReborn = function () { var p = P(); return !!(p && p.rebirth > 0); };
  var kings = function () { if (!leaderReborn()) return 0; return Math.min(5, Math.floor(partyN / 4) + (partyN >= 16 ? 1 : 0)); };
  var aliveAllies = function () { var p = P(); return GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed && (a.curHp || 0) > 0; }); };
  var anyArt = function (id) { var p = P(); if (!p) return null; if (!p.dead && art(p) === id) return p; return aliveAllies().find(function (a) { return art(a) === id; }) || null; };

  
  var B = { id: 0, start: 0, last: -1e9, map: null };
  var battleTick = function () {
    var ms = MS(); if (!ms) return;
    var t = tk(), alive = (ms.mobs || []).some(function (m) { return m && !m._dead && m.curHp > 0; });
    if (alive) { if (ms.current !== B.map || t - B.last > 50) { B.id++; B.start = t; B.map = ms.current; } B.last = t; }
  };
  var inBattle = function () { var ms = MS(); return !!ms && tk() - B.last <= 50 && B.map === ms.current; };

  
  var ST = new WeakMap();
  var st = function (p) {
    var s = ST.get(p);
    if (!s) { s = { bid: B.id, mode: 1, fate: false, desp: false, imm: false, lowCast: false, shieldAt: -1e9, cdAt: 0, athOff: 0, athSince: null, athFired: false, dreamAt: null, sig: '', lsAt: -1e9 }; ST.set(p, s); }
    if (s.bid !== B.id) { s.bid = B.id; s.mode = 1; s.fate = s.desp = s.imm = s.lowCast = s.athFired = false; s.athSince = null; }
    return s;
  };
  var refresh = function (p) {
    try {
      if (p === P() && !recompAlly()) { if (typeof calcStats === 'function') calcStats(); }
      else if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(p);
    } catch (e) {}
  };
  var athActive = function (p) { return art(p) === 'm_atheist' && tk() >= st(p).athOff; };
  
  var athWeak = function (p) { return !!p && art(p) === 'm_atheist' && tk() < (Number(st(p).athOff) || 0); };
  var hookAthWeak = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.damage.__afkAthWeak || C.__hkAthWeak) return;   
    var o = C.damage, f = function (actor, target, amount, opt) { var r = o.apply(this, arguments); try { if (r > 0 && actor && actor.cls === 'mage' && athWeak(actor)) r = Math.floor(r * 0.85); } catch (e) {} return r; };
    f.__afkAthWeak = true; C.damage = f; C.__hkAthWeak = true;
  };
  hookAthWeak(); W.addEventListener('load', hookAthWeak);
  W.__afkAthWeak = athWeak; W.__afkArtSt = st;
  var doomDead = function () { return false; };   

  
  var trySaves = function (p, lethal) {
    var a = art(p); if (!a) return false;
    if (!lethal && (p._afkSelfCostUntil || 0) > Date.now()) return false;   
    var sv = SAVES[a], s = st(p), hp = hpOf(p) || 0, mx = p.mhp || 1;
    if (sv && sv.fate && !s.fate && hp < mx * 0.5) {
      s.fate = true; s.mode = Math.max(s.mode, 2); refresh(p); setHp(p, p.mhp);
      log(tag('\u4e0d\u5c48\u547d\u904b', '#fbbf24') + nm(p) + '\u7684\u547d\u904b\u62d2\u7d55\u5728\u6b64\u7d42\u7d50\u2014\u2014\u751f\u547d\u91cd\u65b0\u704c\u6eff\u5168\u8eab\u3002');
      return true;
    }
    if (sv && sv.desp && !s.desp && hp < mx * 0.3) {
      s.desp = true; s.mode = 3; refresh(p); setHp(p, p.mhp);
      log(tag('\u7d55\u671b\u8eab\u8ec0', '#f87171') + nm(p) + '\u81ea\u7d55\u671b\u7684\u6df1\u6df5\u4e2d\u7ad9\u8d77\u2014\u2014\u751f\u547d\u91cd\u65b0\u704c\u6eff\u5168\u8eab\u3002');
      return true;
    }
    if (lethal && a === 'w_fate' && s.desp && !s.imm && tk() >= (s.cdAt || 0)) {
      s.imm = true; s.cdAt = tk() + 300; setHp(p, 1);
      log(tag('\u547d\u904b\u8ff4\u97ff', '#fbbf24') + nm(p) + '\u54ac\u7259\u6490\u4f4f\u4e86\u81f4\u547d\u7684\u4e00\u64ca\u3002\uff08\u6bcf\u5834\u6230\u9b25\u4e00\u6b21\uff09');
      return true;
    }
    return false;
  };

  
  var RES4 = ['resFire', 'resWater', 'resWind', 'resEarth'];
  var PANEL = ['meleeDmg', 'meleeHit', 'rangedDmg', 'rangedHit', 'magicDmg', 'magicHit', 'extraMp', 'resFire', 'resWater', 'resWind', 'resEarth', 'mr', 'er'];
  
  
  var grant = function (p, ids) { p.grantedSkills = p.grantedSkills || []; p.skills = p.skills || []; ids.forEach(function (k) { if (!DB.skills[k]) return; if (p.skills.indexOf(k) >= 0) return; p.grantedSkills.push(k); p.skills.push(k); }); };
  
  var ownEleSkills = function (p) { if (!p || p.cls !== 'elf' || !(p.rebirth > 0) || !p.elfEle) return []; return Object.keys(DB.skills).filter(function (k) { var x = DB.skills[k]; return x && x.reqE && x.reqEle === p.elfEle && !x.procOnly; }); };
  var repairEle = function (p) { try { p.skills = p.skills || []; ownEleSkills(p).forEach(function (k) { if (p.skills.indexOf(k) < 0 && (p.grantedSkills || []).indexOf(k) < 0) p.skills.push(k); }); } catch (e) {} };
  if (typeof window.buildAlly === 'function') { var oBA = window.buildAlly; window.buildAlly = function () { var a = oBA.apply(this, arguments); if (a) repairEle(a); return a; }; }
  var elfEleSkills = null, elfFuse = null, mage10 = null;
  var scanSkills = function () {
    if (elfEleSkills) return;
    elfEleSkills = []; elfFuse = {}; mage10 = [];
    Object.keys(DB.skills).forEach(function (k) {
      var s = DB.skills[k]; if (!s) return;
      if (s.reqE && s.reqEle) { elfEleSkills.push(k); if (s.type === 'buff' && s.d) for (var f in s.d) if (typeof s.d[f] === 'number') elfFuse[f] = (elfFuse[f] || 0) + s.d[f] * 3; }
      if (s.reqM && s.tier === 10) mage10.push(k);
    });
  };
  var add = function (d, k, v) { d[k] = (Number(d[k]) || 0) + v; };
  var oRe = window.recomputeStats;
  window.recomputeStats = function () {
    var r = oRe.apply(this, arguments);
    try {
      var p = P(); if (p && !p._afkEleRepair1 && p.cls === 'elf' && p.rebirth > 0 && p.elfEle) { p._afkEleRepair1 = true; repairEle(p); }
      
      if (p && Array.isArray(p._afkRulerLearned)) { p.skills = p.skills || []; p._afkRulerLearned.forEach(function (k) { if (DB.skills[k] && p.skills.indexOf(k) < 0) p.skills.push(k); }); }
      var a = art(p); if ((!a && !bx2(p)) || !p.d) return r;
      var d = p.d, f = F(p), s = st(p);
      if (a === 'm_atheist' && typeof d.getMpCost === 'function' && !d.getMpCost._afkAth) {   
        var oG = d.getMpCost; d.getMpCost = function () { var c = oG.apply(this, arguments); return c > 0 ? Math.ceil(c * (1 + DOMAIN.athMp * F(P()))) : c; }; d.getMpCost._afkAth = true;
      }
      if (a === 'w_arms') add(d, 'meleeHit', 50 * f);
      else if (a === 'w_fate') {   
        d.hpRegenFaster = Math.max(Number(d.hpRegenFaster) || 0, 12);
        add(d, 'dr', 50 * f); RES4.concat(['resNone']).forEach(function (k) { add(d, k, 200 * f); });
      }
      else if (a === 'm_atheist' && athActive(p)) { add(d, 'magicDmg', W.__afkArtTune.athMag * f); add(d, 'magicHit', 100 * f); }
      else if (a === 'e_ruler') {
        scanSkills();
        p._afkRulerLearned = p._afkRulerLearned || [];
        p.grantedSkills = p.grantedSkills || []; p.skills = p.skills || [];
        elfEleSkills.forEach(function (k) {
          if (!DB.skills[k] || DB.skills[k].procOnly) return;
          if (p._afkRulerLearned.indexOf(k) < 0) p._afkRulerLearned.push(k);
          if (p.skills.indexOf(k) < 0) p.skills.push(k);
          if (p.grantedSkills.indexOf(k) < 0) p.grantedSkills.push(k);   
        });
        PANEL.forEach(function (k) { add(d, k, 50 * f); });
        ['meleeCrit', 'rangedCrit', 'magicCrit'].forEach(function (k) { add(d, k, 15 * f); });
        for (var k in elfFuse) add(d, k, Math.round(elfFuse[k] * f));
      }
      else if (a === 'd_time') { add(d, 'meleeCrit', 50 * f); add(d, 'meleeCritDmg', 50 * f); add(d, 'rangedCritDmg', 50 * f); }
      else if (a === 'd_magic') { scanSkills(); grant(p, mage10); add(d, 'mpR', 50 * f); }
      else if (a === 'k_dark') RES4.forEach(function (k) { add(d, k, -50 * f); });
      else if (a === 'k_doom') {
        if (dreamOn()) { var rb = (s.fate ? 100 : 0) + (s.desp ? 200 : 0); if (rb) RES4.forEach(function (k) { add(d, k, rb * f); }); }
      }
      else if (a === 'n_heine' && inHeine()) { add(d, 'ac', -1000 * f); add(d, 'mr', 1000 * f); }
      if (bfaf(p)) {   
        ['meleeDmg', 'meleeHit', 'rangedDmg', 'rangedHit', 'magicDmg', 'magicHit', 'extraDmg', 'extraHit'].forEach(function (k) { var v = Number(d[k]) || 0; if (v > 0) d[k] = Math.round(v * (1 + W.__afkArtTune.fafPanel * f)); });
        add(d, 'meleeCritDmg', 100 * f);
        RES4.concat(['resNone']).forEach(function (k) { add(d, k, 100 * f); });
        add(d, 'mr', 100 * f); add(d, 'ac', bx2(p) ? 300 : 200);
        if (bx2(p)) { add(d, 'mr', -500); RES4.forEach(function (k) { add(d, k, -500); }); }   
        if (ragey(p)) { var mh = Number(d.meleeHit) || 0; if (mh > 0) d.meleeHit = Math.round(mh * (1 + 0.2 * f)); }   
      }
    } catch (e) {}
    return r;
  };
  
  if (window.__afkMaxAdd && window.__afkMaxAdd.add) window.__afkMaxAdd.add(function (p) {
    var a = art(p); if (!a) return;
    var f = F(p), s = st(p);
    if (a === 'w_fate') p.mhp = (p.mhp || 0) + Math.round(5000 * s.mode * f);
    else if (a === 'd_magic') p.mmp = (p.mmp || 0) + Math.round(500 * f);
    else if (a === 'k_doom') p.mhp = Math.max(1, (p.mhp || 0) - 1000);
  });
  
  var sigOf = function (p) { var s = st(p); return [s.mode, s.fate, s.desp, athActive(p), inHeine(), dreamOn(), partyN >= 16, ragey(p)].join(); };

  
  var healMult = function (p, regen) {
    var a = art(p); if (bx2(p)) return regen ? 0 : 1; if (!a) return 1;
    var f = F(p), s = st(p);
    if (a === 'w_fate') return 1 + (regen ? 9 : 1) * s.mode * f;   
    if (a === 'k_doom') return 1 + 5 * f;
    if (a === 'k_dark') return 1 - 0.5 * f;
    if (a === 'n_heine' && regen && inHeine()) return 1 + 4 * f;
    if (a === 'n_fafurion' && regen) return 0;   
    if (a === 'i_life' && !regen) return 1 + DOMAIN.life * f;   
    return 1;
  };
  if (typeof window.rollHealingSpell === 'function') {
    var oRoll = window.rollHealingSpell;
    window.rollHealingSpell = function (sk, dS, caster, target) { var v = oRoll.apply(this, arguments); try { if (v > 0) { var m = healMult(target, false); if (caster && caster !== target && art(caster) === 'i_life') m *= 1 + DOMAIN.life * F(caster); if (m !== 1) v = Math.floor(v * m); } } catch (e) {} return v; };
  }
  if (typeof window.foulWaterHealMult === 'function') {
    var oFw = window.foulWaterHealMult;
    window.foulWaterHealMult = function (t) {
      var m = oFw.apply(this, arguments);
      try {
        if (m < 1 && art(t) === 'i_life') {
          var stt = (t === P()) ? t.statuses : (t.statuses || t._statuses);
          if (stt && (stt.foulWater || 0) > 0) m = m / 0.5;   
          m = 1 - (1 - Math.min(1, m)) * (1 - 0.5 * F(t));    
        }
      } catch (e) {}
      return m;
    };
  }
  var potLogAt = -1e9;
  var potNote = function (p) { if (tk() - potLogAt < 300) return; potLogAt = tk(); log(tag('\u8840\u6012\u72c2\u65a7', '#ef4444') + nm(p) + '\u7684\u8840\u5728\u6cb8\u9a30\uff0c\u85e5\u6c34\u704c\u4e0b\u53bb\u4e5f\u6beb\u7121\u4f5c\u7528\u3002', 'enemy'); };
  
  var hookRegen = function () {
    var R = window.AFK_RELIC_COMPANIONS; if (!R || typeof R.regenAmount !== 'function' || R._afkArtsRegen) return;
    var o = R.regenAmount; R._afkArtsRegen = true;
    R.regenAmount = function (owner, value, kind) { if (kind === 'hp' && bfaf(owner)) return 0; return o.apply(this, arguments); };
  };
  hookRegen(); window.addEventListener('load', hookRegen);
  var HEAL_POT = function (id) { return !!id && (id.indexOf('potion_heal') >= 0 || id === 'potion_strong' || id === 'potion_ult' || id === 'new_item_141'); };
  if (typeof window.useItem === 'function') {
    var oUse = window.useItem;
    window.useItem = function (u) {
      var p = P(); if (!p || !art(p)) return oUse.apply(this, arguments);
      var it = (p.inv || []).find(function (i) { return i.uid === u; });
      if (!it || !HEAL_POT(it.id)) return oUse.apply(this, arguments);
      if (bfaf(p)) { potNote(p); return; }   
      var h0 = p.hp, r = oUse.apply(this, arguments), g = p.hp - h0;
      try { if (g > 0) { var m = healMult(p, false); if (m !== 1) p.hp = Math.max(1, Math.min(p.mhp, h0 + Math.floor(g * m))); } } catch (e) {}
      return r;
    };
  }
  if (typeof window.allyTryPotion === 'function') {
    var oAp = window.allyTryPotion;
    window.allyTryPotion = function (ally) {
      if (!art(ally)) return oAp.apply(this, arguments);
      if (bfaf(ally)) return;   
      var h0 = ally.curHp, r = oAp.apply(this, arguments), g = (ally.curHp || 0) - h0;
      try { if (g > 0) { var m = healMult(ally, false); if (m !== 1) ally.curHp = Math.max(1, Math.min(ally.mhp, h0 + Math.floor(g * m))); } } catch (e) {}
      return r;
    };
  }
  if (typeof window._regenHP === 'function') {
    var oRH = window._regenHP;
    window._regenHP = function () {
      var p = P(); if (!p || !art(p)) return oRH.apply(this, arguments);
      var h0 = p.hp, r = oRH.apply(this, arguments), g = p.hp - h0;
      try { if (g > 0) { var m = healMult(p, true); if (m !== 1) p.hp = Math.max(1, Math.min(p.mhp, h0 + Math.floor(g * m))); } } catch (e) {}
      return r;
    };
  }
  if (typeof window._regenMP === 'function') {
    var oRM = window._regenMP;
    window._regenMP = function () {
      var p = P(); if (!p || art(p) !== 'd_magic') return oRM.apply(this, arguments);
      var m0 = p.mp, r = oRM.apply(this, arguments), g = p.mp - m0;
      try { if (g > 0) p.mp = Math.min(p.mmp, m0 + Math.floor(g * (1 + 5 * F(p)))); } catch (e) {}
      return r;
    };
  }

  
  var active = false;   
  var dmgDepth = 0, pendingKill = false;
  var partySnap = function () {
    var out = [], p = P();
    out.push([p, p.hp, 'player']);
    GiranPartyView.combatAllies(p).forEach(function (a) { if (a && !a._downed) out.push([a, a.curHp, 'ally']); });
    try { (typeof petsOutList === 'function' ? petsOutList() : []).forEach(function (x) { if (x && !x._downed) out.push([x, x.hp, 'pet']); }); } catch (e) {}
    try { (p.summonsV2 || []).forEach(function (x) { if (x && !x._downed) out.push([x, x.hp, 'summon']); }); } catch (e) {}
    try { GiranPartyView.combatAllies(p).forEach(function (a) { var x = a && !a._downed && a.summon; if (x && (x.mhp || 0) > 0 && !x._downed && (x.hp || 0) > 0 && minionArtOf(a)) out.push([x, x.hp, 'summon', a]); }); } catch (e) {}
    try { (typeof guardAliveList === 'function' ? guardAliveList() : []).forEach(function (x) { out.push([x, x.hp, 'guard']); }); } catch (e) {}
    return out;
  };
  
  var minionArtOf = function (owner) { var a = art(owner); return (a === 'm_shilen' || a === 'e_einhasad') ? a : null; };
  var minionBonusOf = function (owner) { var d = (owner && owner.d) || {}; return Math.floor(((Number(d.wis) || 0) + (Number(d.int) || 0)) * (art(owner) === 'm_shilen' ? W.__afkArtTune.minionMage : 1.2) * F(owner)); };
  var minionGuard = function () { return minionArtOf(P()); };
  var minionBonus = function () { return minionBonusOf(P()); };
  var takenMult = function (ent, et, mob, kind) {
    var m = 1, rally = anyArt('r_rally'), sorc = anyArt('i_sorc');
    if (rally && kind === 'phys') m *= 1 - 0.5 * F(rally);
    if (sorc && sorc !== ent) m *= 1 - DOMAIN.sorcAura * F(sorc);   
    if (et !== 'player' && et !== 'ally') return m;
    var a = art(ent); if (!a) return m;
    var f = F(ent);
    if (a === 'r_rally') m *= 1 - 0.5 * f;
    if (a === 'w_fate' || a === 'n_heine') m *= 1 - 0.1 * f;
    if (a === 'w_fate') { var s = st(ent); if (tk() - s.shieldAt >= 50 / s.mode) { s.shieldAt = tk(); m *= 1 - 0.5 * f; } }
    if (a === 'i_life') m *= 1 - 0.5 * f;
    if (a === 'w_arms') m *= 1 - W.__afkArtTune.armsDr * f;
    if (a === 'd_time') m *= 1 - W.__afkArtTune.timeDr * f;
    if (a === 'd_magic') m *= 1 - W.__afkArtTune.darkDr * f;
    if (a === 'i_sorc') m *= 1 - W.__afkArtTune.sorcDr * f;
    if (a === 'n_heine' && isFaf(mob)) m *= 1 - 0.9 * f;
    if (a === 'k_doom' && dreamOn()) m *= 1 - 0.5 * f;
    return m;
  };
  
  
  var finalDR = function (ent, et) {
    if (et !== 'player' && et !== 'ally') return 0;
    var v = 0, C = window.AFK_CARD_COMBAT;
    try { if (C && C.finalDR) v += C.finalDR(ent) || 0; } catch (e) {}
    if (art(ent) === 'w_fate') v += Math.round(500 * F(ent));
    return v;
  };
  var finalOn = function () { var p = P(); if (!p) return false; if (finalDR(p, 'player') > 0) return true; return GiranPartyView.combatAllies(p).some(function (a) { return a && finalDR(a, 'ally') > 0; }); };
  
  
  var DR_FLOOR = 0.25;
  window.__afkArtsTaken = function (e, dmg, mob, kind, pre) {
    if (!(dmg > 0) || !P()) return dmg;
    var et = e === P() ? 'player' : 'ally';
    var C = window.AFK_CARD_COMBAT;
    if (C && C.finalBlock && C.finalBlock(e)) return 0;   
    var mult = (pre == null ? 1 : pre) * (active ? takenMult(e, et, mob, kind === 'magic' ? 'magic' : 'phys') : 1);
    if (mult < DR_FLOOR) mult = DR_FLOOR;
    var v = dmg * mult;
    var fdr = finalDR(e, et); if (fdr > 0) v -= Math.min(v, fdr);
    if (v < dmg && art(e) === 'i_life' && Math.random() < 0.1) log(tag('\u7e54\u547d\u8853\u58eb', '#a78bfa') + nm(e) + '\u628a\u50b7\u5bb3\u5316\u70ba\u751f\u547d\u4e4b\u529b\u3002', 'heal');
    if (et === 'ally' && v > 0) v -= fateShare(e, v);
    return v;
  };
  
  
  
  var lastShareLog = -1e9;
  var fateShare = function (e, v) {
    var g = null;
    aliveAllies().forEach(function (a) { if (a !== e && art(a) === 'w_fate' && (!g || (a.curHp || 0) > (g.curHp || 0))) g = a; });
    if (!g) return 0;
    var part = Math.floor(v * 0.5), cost = Math.ceil(part * 0.9), room = Math.max(0, (g.curHp || 0) - 1);
    if (cost > room) { part = Math.floor(room / 0.9); cost = Math.min(room, Math.ceil(part * 0.9)); }
    if (!(part > 0)) return 0;
    g.curHp -= cost;
    if (tk() - lastShareLog >= 100) { lastShareLog = tk(); log(tag('\u547d\u904b\u8ff4\u97ff', '#fbbf24') + nm(g) + '\u66ff' + nm(e) + '\u64cb\u4e0b\u4e86 ' + part + ' \u9ede\u50b7\u5bb3\u3002'); }
    return part;
  };
  var PRE = { enemyPhysicalAttack: 1, enemyAttackAlly: 1, applyMobMagic: 1, applyMobMagicToAlly: 1 };
  var afterTaken = function (snap, mob, kind, pre) {
    var p = P();
    snap.forEach(function (row) {
      var e = row[0], h0 = row[1], et = row[2], own = row[3] || p, g = minionArtOf(own), gb = g ? minionBonusOf(own) : 0;
      var hNow = et === 'player' ? e.hp : (et === 'ally' ? e.curHp : e.hp);
      var lost = (h0 || 0) - (hNow || 0); if (!(lost > 0)) return;
      var hooked = pre && (et === 'player' || et === 'ally');   
      var mult = (active && !hooked) ? takenMult(e, et, mob, kind) : 1, back = Math.floor(lost * (1 - mult));
      var C = window.AFK_CARD_COMBAT;
      if (hooked) {}
      else if (C && C.finalBlock && (et === 'player' || et === 'ally') && C.finalBlock(e)) back = lost;   
      else { var fdr = finalDR(e, et); if (fdr > 0) back += Math.min(lost - back, fdr); }
      if ((et === 'pet' || et === 'summon') && g) back += Math.min(lost - back, gb);
      if (back > 0) {
        if (et === 'player') e.hp += back;
        else if (et === 'ally') { e.curHp += back; if (e.curHp > 0 && e._downed) { e._downed = false; e._reviveCd = 0; } }
        else { e.hp += back; if (e.hp > 0 && e._downed) { e._downed = false; e._reviveCd = 0; delete e._diedAt; } }
        if (art(e) === 'i_life' && Math.random() < 0.1) log(tag('\u7e54\u547d\u8853\u58eb', '#a78bfa') + nm(e) + '\u628a\u50b7\u5bb3\u5316\u70ba\u751f\u547d\u4e4b\u529b\u3002', 'heal');
      }
      if ((et === 'pet' || et === 'summon') && g && (e.hp || 0) <= 0) { e.hp = 1; e._downed = false; e._reviveCd = 0; delete e._diedAt; }
      if (et === 'ally') {
        if ((e.curHp || 0) <= 0) { if (trySaves(e, true)) { e._downed = false; e._reviveCd = 0; if (e.curHp <= 0) e.curHp = 1; } }
        else trySaves(e, false);
      }
    });
    if (p.hp > 0) { pendingKill = false; if (!p.dead) trySaves(p, false); }
    else if (pendingKill) { pendingKill = false; window.killPlayer(); }
  };
  var wrapTaken = function (name, kind) {
    var o = window[name]; if (typeof o !== 'function') return;
    window[name] = function (mob) {
      if (dmgDepth > 0 || !P() || !(active || finalOn())) return o.apply(this, arguments);
      var snap = partySnap(), r; dmgDepth++; pendingKill = false;
      try { r = o.apply(this, arguments); }
      finally { dmgDepth--; try { afterTaken(snap, mob, kind, !!(PRE[name] && window.__afkTakenPatched)); } catch (e) { if (pendingKill) { pendingKill = false; window.killPlayer(); } } }
      return r;
    };
  };
  [['enemyPhysicalAttack', 'phys'], ['enemyAttackAlly', 'phys'], ['enemyAttackPet', 'phys'], ['enemyAttackSummon', 'phys'], ['enemyAttackGuard', 'phys'],
   ['applyMobMagic', 'magic'], ['applyMobMagicToAlly', 'magic'], ['applyMobMagicToPet', 'magic'], ['applyMobMagicToSummon', 'magic'], ['applyMobMagicToGuard', 'magic']]
    .forEach(function (x) { wrapTaken(x[0], x[1]); });
  
  if (typeof window.reflectWallOnDamage === 'function') {
    var oRefl = window.reflectWallOnDamage;
    window.reflectWallOnDamage = function (mob, dmg, kind) {
      if (dmgDepth > 0 || !P() || !(active || finalOn())) return oRefl.apply(this, arguments);
      var snap = partySnap(), r; dmgDepth++; pendingKill = false;
      try { r = oRefl.apply(this, arguments); }
      finally { dmgDepth--; try { afterTaken(snap, mob, kind === 'magic' ? 'magic' : 'phys'); } catch (e) { if (pendingKill) { pendingKill = false; window.killPlayer(); } } }
      return r;
    };
  }

  if (typeof window.killPlayer === 'function') {
    var oKill = window.killPlayer;
    window.killPlayer = function () {
      try {
        var p = P();
        if (p && !p.dead) {
          if (dmgDepth > 0 && (active || finalOn())) { pendingKill = true; return; }   
          if (art(p)) {
            if (doomDead(p)) { p.hp = 1; return; }                       
            if (trySaves(p, true) && p.hp > 0) return;
          }
        }
      } catch (e) {}
      return oKill.apply(this, arguments);
    };
  }

  
  if (typeof window.ironGuardTauntTarget === 'function') {
    var oTaunt = window.ironGuardTauntTarget;
    window.ironGuardTauntTarget = function (m) {
      var r = oTaunt.apply(this, arguments);
      if (r || !active) return r;
      try {
        var p = P(), c = [];
        if (!p.dead && p.hp > 0 && (art(p) === 'w_fate' || art(p) === 'n_heine')) c.push(p);
        aliveAllies().forEach(function (a) { var x = art(a); if (x === 'w_fate' || x === 'n_heine') c.push(a); });
        if (c.length) return c[Math.floor(Math.random() * c.length)];
      } catch (e) {}
      return r;
    };
  }

  
  var outDepth = 0, CTX = null;
  var mobSnap = function () { var ms = MS(); return ((ms && ms.mobs) || []).filter(function (m) { return m && !m._dead && m.curHp > 0; }).map(function (m) { return [m, m.curHp]; }); };
  var reap = function () {
    var ms = MS(); if (!ms || typeof killMob !== 'function') return;
    ms.mobs.filter(function (m) { return m && m.curHp <= 0 && !m._dead; }).map(function (m) { return m.uid; }).forEach(function (uid) {
      var i = ms.mobs.findIndex(function (m) { return m && m.uid === uid && m.curHp <= 0 && !m._dead; });
      if (i !== -1) { try { killMob(i); } catch (e) {} }
    });
  };
  var hurtMob = function (m, v, owner) { if (!(v > 0) || !m || m._dead) return; var amount=Math.floor(v);if(window.AFK_CARD_COMBAT)amount=window.AFK_CARD_COMBAT.damage(owner||window.AFK_CARD_COMBAT.currentActor(),m,amount,{kind:'true'});m.curHp -= amount;   m.justHit = 'magic'; try { if (typeof mobWake === 'function') mobWake(m); } catch (e) {} };
  var quiet = function (fn) { outDepth++; try { fn(); } catch (e) {} finally { outDepth--; } };
  
  var fast = function (p, t) {
    var a = art(p);
    if (a === 'k_doom') return { t: 10, mult: (p && p.afkDoomWield && p.eq && p.eq.wpn) ? 5 : 10, show: 1 };   
    if (a === 'n_heine' && isFaf(t || (typeof getTarget === 'function' ? getTarget() : null))) return { t: 10, mult: 10, show: 1 };
    if (a === 'i_sorc') return { t: 5, mult: 1, show: 5, min: true };
    return null;
  };
  var wpnMax = function (p) { var e = p.eq && p.eq.wpn, d = e && DB.items[e.id]; if (!d) return 2; return Math.max(Number(d.dmgS) || 0, Number(d.dmgL) || 0) + (Number(e.en) || 0); };
  var lastLeech = -1e9;
  
  
  
  
  var mirrorOn = function () { try { return !!(W.__afkDreamHell && W.__afkDreamHell.on()); } catch (e) { return false; } };   
  var DOMAIN = W.__afkArtDomain = {
    arms: 0.15, fate: 0.10, ein: 0.25, shilenDream: 0.15, shilenMinion: 0.15, athMag: 0.30, athMp: 0.5, life: 0.25, sorcAura: 0.10,
    out: function (a, f, kind, m) {
      var v = 0;
      if (a === 'w_arms' && kind === 'atk') v += DOMAIN.arms;
      if (a === 'w_fate' && m && m.boss) v += DOMAIN.fate;
      if (a === 'm_shilen' && mirrorOn()) v += DOMAIN.shilenDream;
      if (a === 'm_atheist' && kind === 'mag') v += DOMAIN.athMag;
      return v * f;
    },
    minion: function (g, owner) { var f = F(owner); return (g === 'e_einhasad' ? DOMAIN.ein : g === 'm_shilen' ? DOMAIN.shilenMinion + (mirrorOn() ? DOMAIN.shilenDream : 0) : 0) * f; }
  };
  
  (function () {
    var o = W.__afkAoeCdFree;
    W.__afkAoeCdFree = function (sk, x) { try { if (o && o(sk, x)) return true; } catch (e) {} return !!(x && x === P() && art(x) === 'm_atheist'); };
  })();
  var afterOut = function (actor, kind, snap, ent) {
    var a = art(actor), f = F(actor), normal = kind === 'atk', p = P();
    var hits = [], total = 0, prim = null, pl = 0;
    snap.forEach(function (x) { var lost = x[1] - Math.max(0, x[0].curHp); if (lost > 0) { hits.push([x[0], lost]); if (lost > pl) { pl = lost; prim = x[0]; } } });
    if (!hits.length) return;
    var fs = normal ? fast(actor, prim) : null, braved = false, primTotal = 0;
    if (normal && a === 'r_sword' && actor.buffs && actor.buffs.sk_royal_bravewill > 0 && Math.random() < 0.375 * f) braved = true;
    var pen = artPen(actor);
    hits.forEach(function (h) {
      var m = h[0], lost = h[1], mult = 1, extra = 0, mArt = 1;
      if (normal && actor.cls === 'knight') mult *= 2;   
      mArt = mult;
      if (kind === 'sum') {
        var g = minionArtOf(actor);
        if (g) { mult *= 1 + DOMAIN.minion(g, actor); extra += minionBonusOf(actor); if (g === 'e_einhasad' && ent && (ent.skId === 'sk_elf_summon' || ent.skId === 'sk_elf_summon2')) mult *= 1 + W.__afkArtTune.god * F(actor); if (ent && ent._afkFuse) mult *= W.__afkArtTune.fuse * Math.max(1, ent._afkFuse) / 20; if (ent && ent._afkFuseE) mult *= Math.max(1, ent._afkFuseE); }   
      } else if (a || bx2(actor)) {
        if (a === 'k_doom') mult *= 1 + W.__afkArtTune.kdoom * f;
        if (a === 'k_dark') { mult *= 1 + W.__afkArtTune.kdark * f; if (isDragon(m)) mult *= 1 + 0.5 * f; }
        if (a === 'i_sorc') mult *= 1 + W.__afkArtTune.sorc * f;
        if (a === 'i_life') mult *= 1 + W.__afkArtTune.life * f;
        if (a === 'd_magic') mult *= 1 + W.__afkArtTune.dmag * f;
        if (a === 'w_arms' || a === 'w_fate') mult *= 1 + (a === 'w_arms' ? (W.__afkArtTune.arms != null ? W.__afkArtTune.arms : 2.5) : W.__afkArtTune.knight) * f;   
        mult *= 1 + DOMAIN.out(a, f, kind, m);   
        if (a === 'n_heine' && inHeine()) mult *= (1 + f) * (normal ? 1 + f : 1);
        if (bfaf(actor)) {   
          mult *= 1 + 0.5 * f;
          if (ragey(actor)) mult *= 1 + 0.2 * f;
          if (normal && axeOf(actor)) mult *= 1 + W.__afkArtTune.fafAxe * f;
        }
        if (normal) {
          if (fs && fs.mult > 1) mult *= 1 + (fs.mult - 1) * f;
          if (a === 'd_time') mult *= 1 + W.__afkArtTune.dtime * f;
          if (a === 'e_ruler') mult *= 1 + W.__afkArtTune.ruler * f;
          if (a === 'e_einhasad') mult *= 1 + W.__afkArtTune.ein * f;
          if (a === 'n_heine' && isFaf(m)) mult *= 1 + 5 * f;
          if (braved && m === prim) mult *= 1.5;
        }
        if (a === 'd_magic' && kind === 'mag') extra += Math.floor(((Number(actor.d.wis) || 0) + (Number(actor.d.int) || 0)) * 1.5 * f * (isAllyObj(actor) ? 0.5 : 1));
      }
      if (pen > 0 && a && kind !== 'sum' && mult > mArt) { var part = mult / mArt; mult = mArt * Math.max(1, part * (1 - pen)); }   
      if (normal && (m._afkWound || 0) > tk()) mult *= 1.2;   
      var plus = Math.floor(lost * (mult - 1) + extra);
      if (plus > 0) { hurtMob(m, plus, actor)  ; total += plus; }
      if (m === prim) primTotal = lost + Math.max(0, plus);
      total += lost;
    });
    if (normal && fs && actor !== p) actor._afkFastAt = tk();
    if (normal && prim) {
      if (a === 'w_arms') { prim._afkWound = tk() + 50; if (Math.random() * 100 < 80 * f) dragonStrike(actor); }
      if (a === 'k_doom' && !prim._dead) {
        var s = st(actor), per = s.desp ? 500 : (s.fate ? 200 : 100);
        if (isDragon(prim)) per *= 10;
        if (dreamOn()) per *= 2;
        var el = Math.floor(per * 4 * (fs ? fs.mult : 1) * f); hurtMob(prim, el, actor)  ; total += el;
      }
      var k = kings();
      if (k > 0) { var kv = wpnMax(actor) * k * 5; hurtMob(prim, kv, actor)  ; }   
      if (a && actor.cls === 'royal' && prim.curHp > 0 && !prim._dead) hurtMob(prim, pl, actor)  ;   
      if (a === 'n_heine' && inHeine() && prim.curHp > 0 && Math.random() < 0.5 * f) { prim.curHp = 0; log(tag('\u6d77\u97f3\u5b88\u671b\u8005', '#38bdf8') + nm(actor) + '\u559a\u4f86\u6d77\u97f3\u7684\u6f6e\u8072\uff0c' + (prim.n || '\u6575\u4eba') + ' \u88ab\u4e00\u64ca\u541e\u6c92\u3002'); }
      if (bfaf(actor) && normal) {   
        heal(actor, total * (bx2(actor) ? 0.10 : 0.05) * f);   
        if (bx2(actor) && prim && pl > 0) { try { (mapState.mobs || []).forEach(function (m2) { if (m2 && m2 !== prim && !m2._dead && m2.curHp > 0 && !m2._isAlly && !m2._allyName) hurtMob(m2, pl * 0.1, actor); }); } catch (e) {} }   
      }
      if (a === 'r_sword') heal(actor, total * 0.3 * f);
      { var T2 = W.__afkArtTune, lv = (a === 'd_time' && normal) ? T2.timeLeech : (a === 'w_arms' && normal) || a === 'd_magic' ? T2.leech : (a === 'i_sorc' || a === 'i_life') ? (T2.illuLeech != null ? T2.illuLeech : T2.leech) : 0; if (lv > 0) heal(actor, total * lv * f); }   
      if (a === 'k_doom') heal(actor, total * f);
      if (a === 'n_heine' && isFaf(prim) && tk() - lastLeech >= 50) {
        lastLeech = tk(); var hv = total * 0.3 * f;
        heal(p, hv); aliveAllies().forEach(function (x) { heal(x, hv); });
      }
      if (braved && actor === p && typeof procFreeMagicSkill === 'function' && prim.curHp > 0) {
        quiet(function () { var pv = window.__afkSpellMult; window.__afkSpellMult = 2; try { procFreeMagicSkill(prim, 'sk_vampire', 0, false, null); } finally { window.__afkSpellMult = pv; } });
      }
      if (a === 'r_rally') rallyMinions();
    }
    reap();
  };
  
  var dragonStrike = function (actor) {
    var ms = MS(); if (!ms) return;
    var str = Math.max(1, Math.floor((actor.d && actor.d.str) || 1)), r3 = function () { return 1 + Math.floor(Math.random() * str); };
    log(tag('\u9f8d\u7684\u4e00\u64ca', '#fca5a5') + nm(actor) + '\u528d\u4e2d\u7684\u9f8d\u9b42\u5486\u54ee\u800c\u51fa\uff0c\u885d\u64ca\u8cab\u7a7f\u4e86\u6240\u6709\u6575\u4eba\u3002');
    ms.mobs.forEach(function (m) { if (m && m.curHp > 0 && !m._dead) hurtMob(m, (r3() + r3() + r3() + 30) * (1 + F(actor)) * (typeof fragileMult === 'function' ? fragileMult(m) : 1), actor)  ; });   
  };
  var rallyMinions = function () {
    var p = P(), t = (typeof getTarget === 'function') ? getTarget() : null; if (!t || t.curHp <= 0) return;
    try {
      (p.summonsV2 || []).forEach(function (s) {
        if (!s || s._downed || t.curHp <= 0) return;
        if (s.skId === 'sk_elf_summon' || s.skId === 'sk_elf_summon2') window.spiritAttackOnce(s, t);
        else window.summonV2AttackOnce(s, _sumDeriveAny(s), t);
      });
      (typeof petsOutList === 'function' ? petsOutList() : []).forEach(function (x) { if (x && !x._downed && x.hp > 0 && t.curHp > 0) window.petAttackOnce(x, petDerive(x), t); });
    } catch (e) {}
  };
  var wrapOut = function (name, kind, actorOf) {
    var o = window[name]; if (typeof o !== 'function') return;
    window[name] = function () {
      if (outDepth > 0 || !active) return o.apply(this, arguments);
      var actor = actorOf.apply(null, arguments); if (!actor) return o.apply(this, arguments);
      if (kind !== 'sum' && !art(actor) && !(kind === 'atk' && kings() > 0) && !(kind === 'atk' && anyArt('w_arms')) && !(kind === 'atk' && actor.cls === 'knight')) return o.apply(this, arguments);
      if (kind === 'sum' && !minionArtOf(actor)) return o.apply(this, arguments);
      var snap = mobSnap(), r, prev = CTX; outDepth++; CTX = { actor: actor, kind: kind };
      try { r = o.apply(this, arguments); }
      finally { outDepth--; CTX = prev; try { afterOut(actor, kind, snap, arguments[0]); } catch (e) {} }
      return r;
    };
  };
  var me = function () { return P(); };
  
  var doomMsgAt = 0;
  var doomNote = function (ally) {
    var now = Date.now(); if (now - doomMsgAt < 5000) return; doomMsgAt = now;
    try { logSys('<span class="text-amber-300">' + nm(ally) + ' \u7684\u6280\u85dd\u300c\u7d55\u671b\u5c60\u9f8d\u8005\u300d\u5728\u6697\u5922\u661f\u8ff4\u6230\u9b25 5 \u5206\u9418\u5f8c\u547d\u904b\u65b7\u7d55\uff0c\u96e2\u958b\u6697\u5922\u661f\u8ff4\u524d\u7121\u6cd5\u5fa9\u6d3b\uff08\u4e0d\u6d88\u8017\u5fa9\u6d3b\u5377\u8ef8\uff0f\u8fd4\u751f\u8853\uff09\u3002</span>'); } catch (e) {}
  };
  if (typeof window.reviveMercenary === 'function') {
    var oRevM = window.reviveMercenary;
    window.reviveMercenary = function (slotN) {
      var p = P(), a = p && (p.allies || []).find(function (x) { return x && String(x._slot) === String(slotN); });
      if (a && a._downed && doomDead(a)) { doomNote(a); return; }
      return oRevM.apply(this, arguments);
    };
  }
  if (typeof window.tryAutoReviveMercScroll === 'function') {
    var oAutoRev = window.tryAutoReviveMercScroll;
    window.tryAutoReviveMercScroll = function (ally) { if (ally && ally._downed && doomDead(ally)) return false; return oAutoRev.apply(this, arguments); };
  }
  
  var oPA = window.playerAttack;
  window.playerAttack = function () { var p = P(); if (p && doomDead(p)) return;     return oPA.apply(this, arguments); };
  var oAA = window.allyAttackOnce;
  window.allyAttackOnce = function (ally) { if (ally && doomDead(ally)) return; return oAA.apply(this, arguments); };
  wrapOut('playerAttack', 'atk', me);
  wrapOut('dualWieldOffhandAttack', 'atk', me);
  wrapOut('allyAttackOnce', 'atk', function (a) { return a; });
  wrapOut('procFreeMagicSkill', 'mag', me);
  wrapOut('allyCastMagic', 'mag', function (a) { return a; });
  var sumOwner = function (owner) { var p = P(); if (!owner || owner === p) return p; return (p && (p.allies || []).indexOf(owner) >= 0) ? owner : null; };
  wrapOut('summonV2AttackOnce', 'sum', function (s, d, t, owner) { return sumOwner(owner); });
  
  wrapOut('spiritAttackOnce', 'sum', function (s, t, owner) { return sumOwner(owner); });
  
  if (typeof window._mercSummonAttachEntity === 'function') {
    var oMSA = window._mercSummonAttachEntity;
    window._mercSummonAttachEntity = function (sm, owner) {
      var r = oMSA.apply(this, arguments);
      try { if (r && owner && art(owner) === 'e_einhasad' && (r.skId === 'sk_elf_summon' || r.skId === 'sk_elf_summon2') && r.mhp > 0) { var k = 1 + 4 * F(owner); r.mhp = Math.round(r.mhp * k); r.hp = Math.round((r.hp || 0) * k); r._afkGod = 1; } } catch (e) {}
      return r;
    };
  }
  wrapOut('spiritAttackOnce', 'sum', function (s, t, owner) { return (!owner || owner === P()) ? P() : null; });
  wrapOut('petAttackOnce', 'sum', me);

  
  var freeCost = function (p, a, skId, self, args) {
    var sk = DB.skills[skId] || {}, hp0 = p.hp, mp0 = p.mp, dc = a === 'd_time' && sk.darkCrit, r;
    try { r = oCast.apply(self, args); }
    finally {
      try {   
        if (dc && !p.dead) { if (p.hp < hp0) p.hp += Math.floor((hp0 - p.hp) / 2); if (p.mp < mp0) p.mp += Math.floor((mp0 - p.mp) / 2); }
        if (a === 'd_magic' && sk.reqD && p.mp < mp0) p.mp += Math.floor((mp0 - p.mp) / 2);
      } catch (e) {}
    }
    return r;
  };
  if (typeof window.allyDarkCrit === 'function') {   
    var oADC = window.allyDarkCrit;
    window.allyDarkCrit = function (ally) { var mp0 = ally && ally.mp, r = oADC.apply(this, arguments); try { if (ally && art(ally) === 'd_time' && ally.mp < mp0) ally.mp += Math.floor((mp0 - ally.mp) / 2); } catch (e) {} return r; };
  }
  
  if (typeof window.castSkill === 'function') {
    var oCast = window.castSkill;
    window.castSkill = function (skId) {
      var p = P(), a = art(p);
      if (p && outDepth > 0 && (a === 'd_time' || a === 'd_magic')) return freeCost(p, a, skId, this, arguments);   
      if (!p || !a || outDepth > 0) return oCast.apply(this, arguments);
      var sk = DB.skills[skId] || {}, snap = mobSnap(), r;
      outDepth++; CTX = { actor: p, kind: 'mag' };
      try { r = freeCost(p, a, skId, this, arguments); }
      finally {
        outDepth--; CTX = null;
        try {
          afterOut(p, 'mag', snap);
          if (a === 'd_magic' && sk.type === 'atk' && sk.dmgType === 'magic' && typeof procFreeMagicSkill === 'function') {
            var t = (typeof getTarget === 'function') ? getTarget() : null;
            if (t && t.curHp > 0) { var s2 = mobSnap(); quiet(function () { procFreeMagicSkill(t, skId, 0, false, null); }); afterOut(p, 'mag', s2); }
          }
        } catch (e) {}
      }
      return r;
    };
  }

  
  if (typeof window.playerAttackIntervalTicks === 'function') {
    var oIv = window.playerAttackIntervalTicks;
    window.playerAttackIntervalTicks = function (inc) {
      var r = oIv.apply(this, arguments);
      try { var fs = fast(P()); if (fs) { if (inc === false) return fs.show; return fs.min ? Math.min(r, fs.t) : fs.t; } } catch (e) {}
      return r;
    };
  }
  
  if (typeof window.mobHardSkin === 'function') {
    var oHS = window.mobHardSkin;
    window.mobHardSkin = function (m) { if (CTX && art(CTX.actor) === 'w_arms') return 0; return oHS.apply(this, arguments); };
  }
  if (typeof window.getPhysicalDmg === 'function') {
    var oPD = window.getPhysicalDmg;
    window.getPhysicalDmg = function (dice, target) {
      var res = oPD.apply(this, arguments);
      try { if (CTX && art(CTX.actor) === 'w_arms' && res && res.heavy && res.dmg > 0 && !(target && target.hardSkin > 0)) res.dmg = Math.floor(res.dmg * (1 + F(CTX.actor))); } catch (e) {}
      return res;
    };
  }
  
  if (typeof window.equipItem === 'function') {
    var oEq = window.equipItem;
    window.equipItem = function (item) {
      try { var d = item && DB.items[item.id]; if (d && d.type === 'wpn' && art(P()) === 'k_doom' && !P().afkDoomWield) { logSys('<span class="text-amber-300">\u7d55\u671b\u5c60\u9f8d\u8005\u7684\u96d9\u624b\u5df2\u4e0d\u518d\u63e1\u528d\u3002</span>'); return; } } catch (e) {}
      return oEq.apply(this, arguments);
    };
  }
  var stripWeapons = function (p) { try { if (typeof unequipItem !== 'function' || !p.eq) return; if (p.eq.offwpn) unequipItem('offwpn'); if (p.eq.wpn) unequipItem('wpn'); } catch (e) {} };

  
  if (typeof window._sumCountFor === 'function') {
    var oCnt = window._sumCountFor;
    window._sumCountFor = function (name, owner) { var c = oCnt.apply(this, arguments); try { if (c > 0 && art(owner || P()) === 'm_shilen') return 20; } catch (e) {} return c; };
  }
  if (typeof window.summonV2CastFor === 'function') {
    var oSC = window.summonV2CastFor;
    window.summonV2CastFor = function (skId) {
      var r = oSC.apply(this, arguments);
      try {
        var p = P(), a = art(p), L = p.summonsV2 || [];
        if (r && a === 'm_shilen' && skId === 'sk_summon' && L.length >= 20) {
          var hp = 0; L.forEach(function (s) { hp += s.mhp || s.hp || 0; });
          var one = Object.assign({}, L[0], { hp: hp, mhp: hp, _afkFuse: L.length, _atkCd: 5 });
          p.summonsV2 = [one];
          log(tag('\u878d\u5408\u9b54\u7378', '#c084fc') + L.length + ' \u96bb' + (one.form || '\u53ec\u559a\u7269') + '\u7684\u8840\u8089\u4ea4\u7e8f\uff0c\u5316\u70ba\u4e00\u982d\u878d\u5408\u9b54\u7378\u3002');
          try { if (typeof renderSummonPanel === 'function') renderSummonPanel(true); } catch (e) {}
        }
        if (r && a === 'e_einhasad' && (skId === 'sk_elf_summon' || skId === 'sk_elf_summon2')) {
          L.forEach(function (s) { s.hp = (s.hp || 0) * 5; s.mhp = (s.mhp || 0) * 5; s._afkGod = 1; });
          log(tag('\u5143\u7d20\u795e', '#fde047') + '\u6bb7\u6d77\u85a9\u7684\u5149\u8292\u843d\u4e0b\uff0c\u7cbe\u9748\u5347\u683c\u70ba\u5143\u7d20\u795e\u3002');
          
          if (L.length > 1 && W.__afkSummonCloth && W.__afkSummonCloth.extraSpirit(p) > 0) {
            var ehp = 0; L.forEach(function (s) { ehp += s.mhp || s.hp || 0; });
            var god = Object.assign({}, L[0], { hp: ehp, mhp: ehp, _afkFuseE: L.length, _afkGod: 1 });
            p.summonsV2 = [god];
            log(tag('\u878d\u5408\u5143\u7d20\u795e', '#fde047') + L.length + ' \u96bb\u5143\u7d20\u795e\u7684\u5149\u4ea4\u878d\u5728\u4e00\u8d77\uff0c\u5316\u70ba\u4e00\u5c0a\u878d\u5408\u5143\u7d20\u795e\u3002');
            try { if (typeof renderSummonPanel === 'function') renderSummonPanel(true); } catch (e) {}
          }
        }
      } catch (e) {}
      return r;
    };
  }

  
  var derDepth = 0;
  ['_sumDeriveAny', '_sumDerive', 'petDerive'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function () {
      if (derDepth > 0) return o.apply(this, arguments);   
      var r; derDepth++; try { r = o.apply(this, arguments); } finally { derDepth--; }
      try {
        var own = fn === 'petDerive' ? P() : (sumOwner(arguments[1]) || P());
        if (r && typeof r === 'object' && minionArtOf(own)) { var b = minionBonusOf(own); r = Object.assign({}, r, { hit: (Number(r.hit) || 0) + b, mr: (Number(r.mr) || 0) + b }); }
      } catch (e) {}
      return r;
    };
  });
  
  var REGEN_ARTS = { w_fate: 1, n_heine: 1, k_doom: 1, i_life: 1 }, REGEN_MAS = ['k_tough', 'k_dragonblood'];
  var allyRegenTwice = function (a) {
    if (!a || a._downed || (a.curHp || 0) <= 0 || (a.curHp || 0) >= (a.mhp || 0)) return;
    var ok = REGEN_ARTS[art(a)] || REGEN_MAS.some(function (m) { return typeof _afkM === 'function' ? _afkM(a, m) : a.mastery === m; });
    if (!ok) return;
    var iv = (a.buffs && (a.buffs.sk_heal_energy_storm || 0) > 0) ? 30 : (art(a) === 'w_fate' ? 40 : 160);
    if (tk() % iv !== 0) return;
    var mx = (a.d && a.d.hpRegenMax) || 0, v = Math.max(1, (mx > 0 ? 1 + Math.floor(Math.random() * mx) : 0) + ((a.d && a.d.hpR) || 0));
    heal(a, v * healMult(a, true));
  };

  
  var ELE_ORDER = [0, 1, 2, 3];
  var castAttr5 = function (actor, mult, eles) {
    var ms = MS(); if (!ms) return;
    if (actor === P() && !recompAlly()) {
      quiet(function () {
        var pv = window.__afkSpellMult; window.__afkSpellMult = 1.5 * mult;
        try {
          eles.forEach(function (ei) { for (var k = 0; k < 3; k++) ATTR5[ei].forEach(function (skId) {
            var sk = DB.skills[skId]; if (!sk) return;
            var alive = ms.mobs.filter(function (m) { return m && m.curHp > 0 && !m._dead; }); if (!alive.length) return;
            if (sk.target === 'all') procFreeMagicSkill(alive[0], skId, 0, false, null);
            else alive.forEach(function (m) { procFreeMagicSkill(m, skId, 0, true, null); });
          }); });
        } finally { window.__afkSpellMult = pv; }
      });
    } else {
      var d = actor.d || {}, base = ((Number(d.int) || 0) + (Number(d.wis) || 0) + (Number(d.magicDmg) || 0)) * 8 * 1.5 * mult * 0.8 * F(actor) * classK(actor.cls);    
      ms.mobs.forEach(function (m) { if (m && m.curHp > 0 && !m._dead) hurtMob(m, base * 3 * eles.length * (typeof mrMult === 'function' ? mrMult(m.mr || 0) : 1), actor)  ; });
    }
    reap();
  };

  
  var actorTick = function (p, isLeader) {
    var a = art(p); if (!a && !bx2(p)) return;
    var s = st(p), t = tk();
    
    if (a === 'k_doom') {
      if (dreamOn()) { if (s.dreamAt == null) s.dreamAt = t; } else s.dreamAt = null;
      if (doomDead(p)) {
        if (isLeader) { if (p.hp > 1) p.hp = 1; }
        else { p.curHp = 0; p._downed = true; p._reviveCd = Math.max(p._reviveCd || 0, 150); }
        if (!s.doomLog) { s.doomLog = 1; log(tag('\u7d55\u671b\u5c60\u9f8d\u8005', '#f87171') + nm(p) + '\u7684\u547d\u904b\u5728\u6b64\u65b7\u7d55\u2026\u2026\uff08\u96e2\u958b\u6697\u5922\u661f\u8ff4\u65b9\u80fd\u5fa9\u539f\uff09', 'enemy'); }
      } else s.doomLog = 0;
      if (isLeader && !p.afkDoomWield && p.eq && (p.eq.wpn || p.eq.offwpn) && !S().ff) stripWeapons(p);
    }
    if (!isLeader && (p._downed || (p.curHp || 0) <= 0)) {
      if ((p._reviveCd || 0) >= 149 && !doomDead(p) && trySaves(p, true)) { p._downed = false; p._reviveCd = 0; if (p.curHp <= 0) p.curHp = 1; }
      return;
    }
    if (isLeader && p.dead) return;
    
    trySaves(p, false);
    
    if (t % 10 === 0) { var sg = sigOf(p); if (sg !== s.sig) { var first = !s.sig; s.sig = sg; if (!first) refresh(p); } }
    
    if (a === 'k_dark' && t % 10 === 0 && inBattle()) setHp(p, Math.max(1, (hpOf(p) || 0) - 100));
    
    if (bfaf(p) && inBattle()) {
      if (s.furyB !== B.id) { s.furyB = B.id; s.furyAt = t; log(tag('\u8840\u6012\u72c2\u65a7', '#ef4444') + nm(p) + '\u9677\u5165\u738b\u7684\u72c2\u66b4\u2014\u2014\u50b7\u5bb3\u8207\u547d\u4e2d\u63d0\u5347\uff0c\u751f\u547d\u537b\u4e00\u9ede\u4e00\u9ede\u71d2\u76e1\u3002', 'enemy'); }
      else if (t - s.furyAt >= 100) { s.furyAt = t; setHp(p, Math.max(1, (hpOf(p) || 0) - Math.floor((p.mhp || 0) * (bx2(p) ? 0.3 : 0.2)))); }
    }
    
    if (a === 'm_atheist' && inBattle()) {
      if (athActive(p)) {
        if (s.athSince == null || s.athSince < B.start) s.athSince = Math.max(B.start, s.athOff);
        if (t % (isLeader ? 50 : 100) === 0) { s.athEle = ((s.athEle || 0) + 1) % 4; castAttr5(p, W.__afkArtTune.athAttr, [s.athEle]); }
        if (!s.athFired && t - s.athSince >= 600) {
          s.athFired = true;
          var ms = MS();
          (ms.mobs || []).forEach(function (m) { if (m && m.curHp > 0 && !m._dead) hurtMob(m, (m.hp || m.curHp) * (m._afkFinal ? 0.05 : 0.2), p)    ; });
          log(tag('\u80cc\u795e\u8005', '#e879f9') + nm(p) + '\u5426\u5b9a\u4e86\u8af8\u795e\u2014\u2014\u6575\u4eba\u5931\u53bb\u5169\u6210\u751f\u547d\uff08\u5e2d\u7433\u53ea\u6709\u534a\u6210\uff09\uff0c\u4ee3\u50f9\u662f\u4e4b\u5f8c 5 \u5206\u9418\u7684\u865b\u5f31\u3002');
          s.athOff = t + 3000; s.athSince = null; reap(); refresh(p);
        }
      }
    }
    
    if (a === 'd_magic' && !s.lowCast && inBattle() && (hpOf(p) || 0) < (p.mhp || 1) * 0.3) { s.lowCast = true; log(tag('\u9b54\u8840\u5492\u8005', '#818cf8') + nm(p) + '\u5728\u7015\u6b7b\u4e4b\u969b\uff0c\u5730\u6c34\u706b\u98a8\u56db\u9053\u5492\u6587\u540c\u6642\u8ff8\u767c\u3002'); castAttr5(p, 1, ELE_ORDER); }
    
    if (!isLeader) { var fs = fast(p); if (fs) { var gone = p._afkFastAt == null ? fs.t : t - p._afkFastAt, cdv = Math.max(1, fs.t - gone); p._atkCd = fs.min ? Math.min(Number(p._atkCd) || cdv, cdv) : cdv; } }   
  };
  var oTick = window.tick;
  window.tick = function () {
    var t0 = tk();
    try { return oTick.apply(this, arguments); }
    finally {
      if (tk() !== t0) {
        try {
          var p = P();
          if (p) {
            partyN = 1 + (GiranPartyView.combatAllies(p).length);
            active = !!(bfaf(p) || kings() > 0 || GiranPartyView.combatAllies(p).some(function (a) { return a && bfaf(a); }));
            GiranPartyView.combatAllies(p).forEach(allyRegenTwice);
            if (active) {
              battleTick();
              actorTick(p, true);
              GiranPartyView.combatAllies(p).forEach(function (a) { if (a) actorTick(a, false); });
              
              if (art(p) === 'm_shilen' && tk() % 30 === 0 && (p.summonsV2 || []).some(function (s) { return s && s._afkFuse && !s._downed; })) {
                var tg = (typeof getTarget === 'function') ? getTarget() : null;
                if (tg && tg.curHp > 0) quiet(function () { procFreeMagicSkill(tg, FUSE_SK[Math.floor(Math.random() * FUSE_SK.length)], 0, false, null); });
                reap();
              }
            }
          }
        } catch (e) {}
      }
    }
  };

  
  var NPC_ID = 'npc_orachilia';
  try {
    var town = DB.towns && DB.towns.town_gludio;
    if (town && Array.isArray(town.npcs) && !town.npcs.some(function (x) { return x.id === NPC_ID; })) {
      town.npcs.push({ id: NPC_ID, n: '\u5967\u62c9\u5947\u91cc\u4e9e', title: '\u8f49\u751f\u6280\u85dd', type: 'rebirtharts',
        d: '\u5149\u9f8d\u5967\u62c9\u5947\u91cc\u4e9e\u5316\u6210\u4eba\u5f62\u7684\u6a21\u6a23\u3002\u5979\u770b\u904e\u7121\u6578\u6b21\u8f2a\u8ff4\uff0c\u53ea\u70ba\u8d70\u904e\u51a5\u738b\u57df\u3001\u91cd\u65b0\u958b\u59cb\u7684\u4eba\u50b3\u6388\u5931\u843d\u7684\u6280\u85dd\u2014\u2014\u6bcf\u7a2e\u8077\u696d\u5169\u9580\uff0c\u53ea\u80fd\u64c7\u4e00\u4fee\u7fd2\u3002' });
    }
    if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[NPC_ID]) NPC_SPR_FIXED[NPC_ID] = '949';
  } catch (e) {}
  var css = function () {
    if (document.getElementById('afk-arts-css')) return;
    var s = document.createElement('style'); s.id = 'afk-arts-css';
    s.textContent = '#afk-arts-modal{position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:9000;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;padding:16px}' +
      '#afk-arts-modal .box{background:#1e1b2e;border:1px solid #7c3aed;border-radius:10px;max-width:640px;width:100%;max-height:calc((100dvh - var(--orig-bar-h,0px)) * .9);overflow:auto;padding:16px;color:#e9d5ff}' +
      '#afk-arts-modal h3{font-size:18px;font-weight:bold;color:#f0abfc;margin:0 0 8px}' +
      '#afk-arts-modal .card{border:1px solid #4c1d95;border-radius:8px;padding:10px;margin:10px 0;background:#2a2342}' +
      '#afk-arts-modal .card.on{border-color:#facc15;box-shadow:0 0 8px #a16207}' +
      '#afk-arts-modal .card b{color:#fde68a;font-size:15px}#afk-arts-modal .card p{font-size:13px;line-height:1.6;margin:6px 0}' +
      '#afk-arts-modal button{padding:6px 14px;border-radius:6px;background:#6d28d9;color:#fff;border:1px solid #a78bfa}' +
      '#afk-arts-modal button[disabled]{opacity:.5}#afk-arts-modal .note{font-size:12px;color:#c4b5fd}' +
      '.afk-arts-embed{color:#e2e8f0;font-size:14px;line-height:1.7}.afk-arts-embed p{margin:6px 0}' +
      '.afk-arts-embed .note{color:#cbd5e1;font-size:14px}' +
      '.afk-arts-embed .card{border:1px solid #334155;border-radius:8px;padding:10px 12px;margin:10px 0;background:rgba(15,23,42,.6)}' +
      '.afk-arts-embed .card.on{border-color:#facc15;box-shadow:0 0 8px rgba(161,98,7,.6)}' +
      '.afk-arts-embed .card b{color:#fde68a;font-size:15px}' +
      '.afk-arts-embed button{padding:6px 14px;border-radius:6px;background:#6d28d9;color:#fff;border:1px solid #a78bfa;font-size:14px;font-weight:bold}' +
      '.afk-arts-embed button[disabled]{opacity:.5}';
    document.head.appendChild(s);
  };
  var layer = null;
  var render = function () { renderInto(document.querySelector('#afk-arts-modal .box')); };
  var renderInto = function (box) {
    if (!box) return;
    var embedded = !!box.closest('.afk-arts-embed');
    var p = P(), h = embedded ? '' : '<h3>\u2728 \u5967\u62c9\u5947\u91cc\u4e9e\u30fb\u8f49\u751f\u6280\u85dd</h3>';
    if (!p || !(p.rebirth > 0)) h += '<p class="afk-lore">\u300c\u4f60\u7684\u9748\u9b42\u9084\u6c92\u8d70\u904e\u51a5\u738b\u57df\u3002\u7b49\u4f60\u5728\u8f2a\u8ff4\u4e2d\u91cd\u751f\uff0c\u518d\u4f86\u627e\u6211\u5427\u3002\u300d</p>';
    else {
      h += '<p class="afk-lore">\u300c\u8f2a\u8ff4\u6d17\u53bb\u4e86\u4f60\u7684\u7b49\u7d1a\uff0c\u537b\u6d17\u4e0d\u53bb\u523b\u5728\u9748\u9b42\u4e0a\u7684\u6280\u85dd\u3002\u9078\u5427\uff0c\u5b69\u5b50\u3002\u300d</p><p class="note">\u6bcf\u500b\u8077\u696d\u5169\u9580\u6280\u85dd\uff0c\u53ea\u80fd\u4fee\u7fd2\u5176\u4e2d\u4e00\u9580\uff08\u4e0d\u6536\u8cbb\uff0c\u53ef\u4ee5\u56de\u4f86\u6539\u9078\uff09\u3002\u540c\u4e00\u9580\u6280\u85dd\u5168\u968a\u6700\u591a 4 \u4eba\u751f\u6548\uff08\u4f60\u512a\u5148\uff0c\u518d\u4f9d\u50ad\u5175\u62db\u52df\u9806\u5e8f\uff09\uff0c\u7b2c 5 \u4eba\u8d77\u6c92\u6709\u6280\u85dd\u6548\u679c\u3002</p>';
      Object.keys(ARTS).forEach(function (id) {
        var A = ARTS[id]; if (A.cls !== p.cls) return;
        var on = p.rebirthArt === id;
        h += '<div class="card' + (on ? ' on' : '') + '"><b>' + A.n + (on ? '\uff08\u4fee\u7fd2\u4e2d\uff09' : '') + '</b>' + (ARTS_LORE[id] ? '<p class="afk-lore">' + ARTS_LORE[id] + '</p>' : '') + '<p>' + A.d + '</p>' +
          '<button type="button" data-art="' + id + '"' + (on ? ' disabled' : '') + '>' + (on ? '\u5df2\u4fee\u7fd2' : '\u4fee\u7fd2\u9019\u9580\u6280\u85dd') + '</button></div>';
      });
      var k = kings();
      h += '<p class="note">\u540c\u888d\u6230\u9663\uff1a\u76ee\u524d\u4e0a\u5834 ' + partyN + ' \u4eba\uff0c\u5168\u968a\u4e00\u822c\u653b\u64ca\u8ffd\u52a0 ' + k + ' \u6b21\uff08\u6bcf 4 \u4eba +1\uff0c16 \u4eba\uff1d5 \u6b21\uff09\u3002' + '\u540c\u4e00\u9580\u6280\u85dd 3 \u4eba\u8d77\u9019\u9580\u7684\u6280\u85dd\u50b7\u5bb3 \u221215%\u30014 \u4eba \u221235%' + (partyN >= 16 ? '\uff1b\u73fe\u5728 16 \u4eba\u4e0a\u5834\uff0c\u52a0\u500d\u70ba \u221230%\uff0f\u221270%\u3002' : '\uff0816 \u4eba\u4e0a\u5834\u6642\u52a0\u500d\uff09\u3002') + '</p>';
    }
    
    if (!embedded) h += '<div style="text-align:right"><button type="button" data-close="1">\u95dc\u9589</button></div>';
    box.innerHTML = h;
  };
  var learn = function (id) {
    var p = P(); if (!p || !(p.rebirth > 0) || !ARTS[id] || ARTS[id].cls !== p.cls) return { ok: false, msg: '\u7121\u6cd5\u4fee\u7fd2\u3002' };
    p.rebirthArt = id;
    if (id === 'k_doom' && !p.afkDoomWield) stripWeapons(p);
    try { calcStats(); } catch (e) {}
    try { logSys('<span class="text-fuchsia-300 font-bold">\u5967\u62c9\u5947\u91cc\u4e9e\u5c07\u300c' + ARTS[id].n + '\u300d\u523b\u9032\u4e86\u4f60\u7684\u9748\u9b42\u3002</span>'); } catch (e) {}
    try { if (typeof saveGame === 'function') saveGame(); if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    active = true;
    return { ok: true };
  };
  
  var embed = function (div) {
    if (!div) return; css();
    div.innerHTML = '<div id="afk-arts-embed" class="afk-arts-embed"><div class="box"></div></div>';
    var host = div.querySelector('#afk-arts-embed');
    host.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.close) { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); return; }
      if (b.dataset.art) { learn(b.dataset.art); renderInto(host.querySelector('.box')); }
      
    });
    renderInto(host.querySelector('.box'));
  };
  
  
  var ATTRS = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
  var maxOut = function (p) {
    p.base = p.base || {}; p.alloc = p.alloc || {}; p.panacea = p.panacea || {};
    ATTRS.forEach(function (k) { var other = (Number(p.alloc[k]) || 0) + (Number(p.panacea[k]) || 0); p.base[k] = Math.max(0, 200 - other); });
  };
  var keepOf = function (p) {   
    var lv = p.lv, k = { hp: 0, mp: 0 };
    p.rebirthHpKeep = 0; p.rebirthMpKeep = 0;
    p.lv = 100; recomputeStats(); var h100 = p.mhp, m100 = p.mmp;
    p.lv = 1; recomputeStats(); k.hp = Math.max(0, Math.round(h100 - p.mhp)); k.mp = Math.max(0, Math.round(m100 - p.mmp));
    p.lv = lv; return k;
  };
  
  var devForms = function (p) {
    var A = window.AFK_CARD_ASCENSION; if (!A || !A.catalog) return;
    var s = p.cardAscension && typeof p.cardAscension === 'object' ? p.cardAscension : (p.cardAscension = { v: 1 });
    ['owned', 'failures', 'attempts', 'unlocked', 'sealed', 'bonus'].forEach(function (k) { if (!s[k] || typeof s[k] !== 'object') s[k] = {}; });
    Object.keys(A.catalog).forEach(function (t) { s.unlocked[t] = true; (A.catalog[t] || []).forEach(function (r) { s.owned[r.id] = true; delete s.sealed[r.id]; }); });
    try { var PC = window.AFK_POLY_CODEX; if (PC && PC.forms) { p.polyDex = p.polyDex || {}; PC.forms.forEach(function (f) { p.polyDex[f.n] = 3; }); } } catch (e) {}
  };
  var devDex = function (me) {
    try { var F = window.AFK_CARD_FORMS, ns = F && F.monsterNames ? F.monsterNames() : []; me.cardDex = me.cardDex || {}; ns.forEach(function (n) { if (!(Number(me.cardDex[n]) >= 10000)) me.cardDex[n] = 10000; }); me.cardDexV = 2; } catch (e) {}
  };
  var devGM = function (p) {
    p.inv = p.inv || [];
    ['99999', '99998'].forEach(function (id) { if (DB.items[id] && !p.inv.some(function (x) { return x && x.id === id; }) && !Object.keys(p.eq || {}).some(function (k) { return p.eq[k] && p.eq[k].id === id; })) p.inv.push({ id: id, uid: uid(), cnt: 1, en: 0 }); });
  };
  var devOne = function (p) {
    if (!(p.rebirth > 0)) { var k = keepOf(p); p.rebirth = 1; p.rebirthHpKeep = k.hp; p.rebirthMpKeep = k.mp; }
    maxOut(p); p.lv = 150; p.exp = 0; p.devResist = 100;
    devForms(p); devGM(p);
    recomputeStats(); p.hp = p.mhp; p.mp = p.mmp;
  };
  window.afkDevRebirthAll = function () {
    
    try { if (!(window.__afkAcAdminOk && window.__afkAcAdminOk())) { if (window.__afkAcNoteTamper) window.__afkAcNoteTamper('devRebirth', ''); return { ok: false, msg: '\u70b8\u96de\u52c7\u8005' }; } } catch (e) { return { ok: false, msg: '\u70b8\u96de\u52c7\u8005' }; }
    var me = P(); if (!me) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002' };
    var done = [], max = (typeof SAVE_SLOT_MAX !== 'undefined') ? SAVE_SLOT_MAX : 16;
    for (var n = 1; n <= max; n++) {
      if (String(n) === String(currentSlot)) continue;
      var key = 'lineage_idle_save_' + n, raw = _lzGet(key); if (!raw) continue;
      var u = _saveUnwrap(raw); if (!u || !u.payload) continue;
      var data; try { data = JSON.parse(u.payload); } catch (e) { continue; }
      var p = data && data.p; if (!p || !p.cls) continue;
      p.cardDex = me.cardDex; p.equipDex = me.equipDex; p.miscDex = me.miscDex;
      var save = player; player = p; _recomputingAlly = true;
      try { devOne(p); } catch (e) { console.warn('[AFK-arts] \u8f49\u751f\u5931\u6557 slot ' + n, e); }
      finally { _recomputingAlly = false; player = save; delete p.cardDex; delete p.equipDex; delete p.miscDex; delete p.relicDex; }
      _lzSet(key, _saveWrap(JSON.stringify(data)));
      done.push(n + ':' + (p.name || p.cls));
    }
    devDex(me); devOne(me); try { calcStats(); me.hp = me.mhp; me.mp = me.mmp; updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    done.push(currentSlot + ':' + (me.name || me.cls));
    try { logSys('<span class="text-fuchsia-300 font-bold">\ud83e\uddea \u6e2c\u8a66\uff1a' + done.length + ' \u500b\u89d2\u8272\u5df2\u8f49\u751f\u3001Lv150\u3001\u516d\u9805\u5c6c\u6027 200\u3001\u4e94\u5c6c\u6027\u6297\u6027 +100\u3001\u5168\u8b8a\u8eab\u958b\u555f\uff0c\u4e26\u53d6\u5f97 GM \u5c08\u5c6c\u88dd\u5099\u3002</span>'); } catch (e) {}
    return { ok: true, slots: done };
  };

  var doClose = function () { layer = null; var m = document.getElementById('afk-arts-modal'); if (m) m.style.display = 'none'; };
  var open = function () {
    css();
    var m = document.getElementById('afk-arts-modal');
    if (!m) {
      m = document.createElement('div'); m.id = 'afk-arts-modal'; m.innerHTML = '<div class="box"></div>'; document.body.appendChild(m);
      m.addEventListener('click', function (ev) {
        var b = ev.target.closest('button'); if (ev.target === m || (b && b.dataset.close)) { if (layer && window.AFK_UI) AFK_UI.closeLayer(layer); else doClose(); return; }
        if (b && b.dataset.art) { learn(b.dataset.art); render(); }
      });
    }
    m.style.display = 'flex'; render();
    layer = (window.AFK_UI && AFK_UI.openLayer) ? AFK_UI.openLayer(doClose) : null;
  };
  if (typeof window.interactNPC === 'function') {
    var oNpc = window.interactNPC;
    window.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      if (npcId === NPC_ID) { try { embed(document.getElementById('interaction-content')); } catch (e) {} try { if (window.__afkRebirthFixMount) window.__afkRebirthFixMount(document.getElementById('interaction-content')); } catch (e) {} }
      return r;
    };
  }

  window.__afkArts = { artPen: artPen, ARTS: ARTS, LORE: ARTS_LORE, art: art, learn: learn, open: open, st: st, kings: kings, trySaves: trySaves, healMult: healMult, takenMult: takenMult, finalDR: finalDR,
    battle: function () { return B; }, partyN: function () { return partyN; }, _setParty: function (n) { partyN = n; }, _setActive: function (v) { active = v; }, isActive: function () { return active; } };
  
  try { var ss = DB.skills.sk_shock_stun; if (ss && !ss._afk500) { ss.skillAddDmg = (ss.skillAddDmg || 0) + 500; ss._afk500 = true; } } catch (e) {}
  console.log('[AFK-arts] \u5df2\u555f\u7528\uff1a\u8f49\u751f\u6280\u85dd\uff08\u5967\u62c9\u5947\u91cc\u4e9e\uff09');
})();

}catch(e){try{console.error("[pack] afk-arts.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var __T = window.AFK_TOGGLES;
  if (__T && __T.register) __T.register({ id: 'knightshock', name: '\u8f49\u751f\u9a0e\u58eb\u885d\u64ca\u4e4b\u6688\u6253\u5168\u756b\u9762', desc: '\u8f49\u751f\u9a0e\u58eb\u7684\u885d\u64ca\u4e4b\u6688\u6253\u756b\u9762\u4e0a\u5168\u90e8\u7684\u602a\uff0c\u529b\u91cf\u52a0\u50b7\u5bb3\u3001\u654f\u6377\u52a0\u6688\u7729\u7387\uff0c\u982d\u76ee\u4e5f\u6703\u6688', group: '\u904a\u6232\u73a9\u6cd5' });
  if (__T && !__T.enabled('knightshock')) { console.log('[AFK] \u5916\u639b\u958b\u95dc\u300c\u8f49\u751f\u9a0e\u58eb\u885d\u64ca\u4e4b\u6688\u6253\u5168\u756b\u9762\u300d\u5df2\u95dc\u9589'); return; }
  var W = window, SK = 'sk_shock_stun';
  var MS = function () { return (typeof mapState !== 'undefined' && mapState) ? mapState : null; };
  var ok = function (p) { return !!(p && p.cls === 'knight' && p.rebirth > 0); };
  var stat = function (p, k) { return Math.max(0, Math.floor(Number(p && p.d && p.d[k]) || 0)); };
  var stunP = function (p) { var cap = 0.6; try { if (typeof W.__afkSkillUpStunCap === 'function') cap = W.__afkSkillUpStunCap(p); } catch (e) {} return Math.min(cap, 0.1 + stat(p, 'dex') * 0.005); };   
  var hitOff = function (p, wpn) { return Math.floor(stat(p, 'dex') / 10) + ((wpn && wpn.stunHitBonus && !wpn.isBow) ? Math.round(wpn.stunHitBonus / 5) : 0); };
  var C = function () { return W.AFK_CARD_COMBAT; };
  var hurt = function (actor, m, v) {
    v = Math.max(1, Math.floor(v));
    var c = C(); if (c) v = c.damage(actor, m, v, { kind: c.physicalKind ? c.physicalKind(actor) : 'phys' });
    m.curHp -= v; if (typeof mobWake === 'function') try { mobWake(m); } catch (e) {}
    return v;
  };
  var reap = function () {
    var ms = MS(); if (!ms || typeof killMob !== 'function') return;
    ms.mobs.filter(function (m) { return m && m.curHp <= 0 && !m._dead; }).map(function (m) { return m.uid; }).forEach(function (uid) {
      var i = ms.mobs.findIndex(function (m) { return m && m.uid === uid && m.curHp <= 0 && !m._dead; });
      if (i !== -1) { try { killMob(i); } catch (e) {} }
    });
  };
  var stun = function (m, p, wpn, chance) {
    if (!m || m._dead || !(m.curHp > 0) || !(Math.random() < chance)) return;
    var sk = DB.skills[SK]; if (typeof applyMobStatus === 'function') applyMobStatus(m, { kind: 'stun', pbase: sk.stun, dur: 6, hitOff: hitOff(p, wpn) }, sk.n);
  };
  var clog = function (h) { try { if (!(state && state.ff) && typeof logCombat === 'function') logCombat(h, 'skill'); } catch (e) {} };
  var nm = function (m) { try { return '<span class="' + getMobColor(m.lv) + '">' + m.n + '</span>'; } catch (e) { return m.n; } };

  
  var sweep = function (actor, main, wpn, strike) {
    var ms = MS(); if (!ms) return;
    var sk = DB.skills[SK], str = stat(actor, 'str'), p = stunP(actor), extraP = Math.max(0, p - (sk.stunChance || 0.1)), parts = [];
    if (main && main.curHp > 0 && !main._dead) {   
      if (str > 0) hurt(actor, main, str);
      if (main.curHp > 0) stun(main, actor, wpn, extraP / Math.max(0.0001, 1 - (sk.stunChance || 0.1)));
    }
    ms.mobs.slice().forEach(function (m) {
      if (!m || m === main || m._dead || !(m.curHp > 0)) return;
      var r = strike(m); if (!r || !r.hit) return;
      var v = hurt(actor, m, (r.dmg || 0) + (sk.skillAddDmg || 0) + str);
      parts.push(nm(m) + ' ' + v + (r.crit ? '(\u7206)' : ''));
      stun(m, actor, wpn, p);
    });
    if (parts.length) clog('<span style="font-weight:700;color:#7dd3fc">\u885d\u64ca\u4e4b\u6688</span>\u7684\u9707\u6ce2\u64f4\u6563\u5230\u5168\u756b\u9762\uff1a' + parts.join('\u3001') + '\u3002');
  };

  
  var single = function (main) {
    var ms = MS(); if (!ms || !main) return false;
    var alive = ms.mobs.filter(function (m) { return m && !m._dead && m.curHp > 0; });
    return alive.length === 1 && alive[0] === main && !(W.__afkMech1031 && !W.__afkMech1031.on());
  };
  var soloBonus = function (actor, main, hp0) {
    if (!main || main._dead || !(main.curHp > 0)) return;
    if (!(hp0 - main.curHp > 0)) return;   
    if (!main.st && typeof newMobStatus === 'function') main.st = newMobStatus();
    if (main.st) main.st.armorbreak = Math.max(main.st.armorbreak || 0, 50);
    if (typeof W.__afkAcDebuff === 'function') W.__afkAcDebuff(main, 'kshock', 50, 50);
    main._afkKsVuln = ((typeof state !== 'undefined' && state && state.ticks) || 0) + 50;
    clog('<span style="font-weight:700;color:#7dd3fc">\u885d\u64ca\u4e4b\u6688</span>\u96c6\u4e2d\u5728 ' + nm(main) + ' \u8eab\u4e0a\uff0c\u6495\u88c2\u4e86\u7260\u7684\u8b77\u7532\u3002');
  };

  if (typeof W.castSkill === 'function') {
    var oCast = W.castSkill;
    W.castSkill = function (skId) {
      if (skId !== SK || typeof player === 'undefined' || !ok(player)) return oCast.apply(this, arguments);
      var main = typeof getTarget === 'function' ? getTarget() : null, solo = single(main), hp0 = main ? main.curHp : 0;
      var r = oCast.apply(this, arguments);
      try {
        if (r && !player.dead) {
          var wi = player.eq && player.eq.wpn, wpn = wi ? DB.items[wi.id] : null;
          sweep(player, main, wpn, function (m) { var dice = wpn ? (m.s === 'L' ? wpn.dmgL : wpn.dmgS) : 2; return getPhysicalDmg(dice, m, wpn, null); });
          if (solo) soloBonus(player, main, hp0);
          reap();
        }
      } catch (e) { console.warn('[AFK-knight-shock]', e); }
      return r;
    };
  }
  if (typeof W.allyCastPhysicalSkill === 'function') {
    var oAlly = W.allyCastPhysicalSkill;
    W.allyCastPhysicalSkill = function (ally, sk) {
      if (!sk || sk !== DB.skills[SK] || !ok(ally)) return oAlly.apply(this, arguments);
      var main = typeof getTarget === 'function' ? getTarget() : null, solo = single(main), hp0 = main ? main.curHp : 0;
      var r = oAlly.apply(this, arguments);
      if (r) {
        var sv = player; player = ally;   
        try {
          var wi = ally.eq && ally.eq.wpn, wpn = wi ? DB.items[wi.id] : null;
          sweep(ally, main, wpn, function (m) { return allyStrikeRoll(ally, m, {}); });
          if (solo) soloBonus(ally, main, hp0);
        } catch (e) { console.warn('[AFK-knight-shock]', e); }
        finally { player = sv; }
        reap();   
      }
      return r;
    };
  }
  W.AFK_KNIGHT_SHOCK = { stunChance: stunP, single: single, soloBonus: soloBonus };
  console.log('[AFK-knight-shock] \u5df2\u555f\u7528\uff1a\u8f49\u751f\u9a0e\u58eb\u7684\u885d\u64ca\u4e4b\u6688\u6253\u5168\u756b\u9762\uff08\u529b\u91cf\u52a0\u50b7\u5bb3\u3001\u654f\u6377\u52a0\u6688\u7729\u7387\uff0c\u982d\u76ee\u4e5f\u6703\u6688\uff09');
})();

}catch(e){try{console.error("[pack] afk-knight-shock.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('uifix')) return;

  
  try {
    var st = document.createElement('style'); st.id = 'afk-uifix-css';
    st.textContent = 'img.card-silhouette[data-art-raster~="jpeg"]{filter:grayscale(1) brightness(.28) contrast(.9)!important;opacity:.7}'
      
      + '@media (max-width:640px){#creation-screen{padding-top:46px!important}}';
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}

  
  if (typeof window.loadGame === 'function') {
    var oLoad = window.loadGame, lastSlot = null;
    window.loadGame = function () {
      try {
        var cur = typeof currentSlot !== 'undefined' ? String(currentSlot) : null;
        if (lastSlot !== null && cur !== lastSlot) ['combat-log', 'sys-log'].forEach(function (id) { var el = document.getElementById(id); if (el) el.innerHTML = ''; });
        lastSlot = cur;
      } catch (e) {}
      return oLoad.apply(this, arguments);
    };
    try { loadGame = window.loadGame; } catch (e) {}
  }

  if (typeof window.onMapCategoryChange === 'function' && typeof window.regionMapList === 'function') {
    var oCat = window.onMapCategoryChange;
    window.onMapCategoryChange = function () {
      try {
        var cat = document.getElementById('map-category').value;
        var list = regionMapList(cat);
        var ok = function (m) { return !(typeof mapOptDisabled === 'function' && mapOptDisabled(m)); };
        var town = list.find(function (m) { return String(m.v).indexOf('town_') === 0 && ok(m); });
        if (town) {
          if (typeof populateMapSelect === 'function') populateMapSelect(cat);
          document.getElementById('map-select').value = town.v;
          changeMap();
          return;
        }
      } catch (e) {}
      return oCat.apply(this, arguments);
    };
  }

  console.log('[AFK-uifix] \u5df2\u555f\u7528\uff1a\u5207\u63db\u5730\u5340\u512a\u5148\u5230\u5b89\u5168\u5340');
})();

}catch(e){try{console.error("[pack] afk-uifix.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
