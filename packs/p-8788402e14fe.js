 
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  
  
  
  if (T && T.register) T.register({ id: 'newbiepvp', name: '\u65b0\u624b PVP \u4fdd\u8b77', group: '\u904a\u6232\u73a9\u6cd5', def: true,
    desc: '\u672a\u8f49\u751f\u300150 \u7d1a\u4ee5\u4e0b\u7684\u89d2\u8272\u4e0d\u6703\u88ab NPC \u8840\u76df\u7684\u5ba3\u6230\u62d6\u9032 PVP\uff08\u4e0d\u6703\u9047\u5230\u6575\u5c0d\u8840\u76df\u7684\u73a9\u5bb6\uff09' });
  var newbieOn = function () { return !T || T.enabled('newbiepvp'); };
  var newbie = function (p) { return !!p && !p.classicMode && newbieOn() && !(Number(p.rebirth) > 0) && (Number(p.lv) || 1) < 50; };
  window.__afkPvpNewbie = newbie;
  if (typeof window.npcClanEncounterProfile === 'function') {
    var oEnc = window.npcClanEncounterProfile;
    window.npcClanEncounterProfile = function (p) {
      var r = oEnc.apply(this, arguments);
      try {
        var who = p || (typeof player !== 'undefined' ? player : null);
        if (r && r.npcInitiated && newbie(who)) {
          r = Object.assign({}, r, { npcInitiated: false, hasNpcOnly: false });
          if (r.state === 'npc') { r.state = 'none'; r.active = false; r.clanIds = []; r.chance = 0.01; r.enemyClanChance = 0; }
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('npcClanEncounterProfile = window.npcClanEncounterProfile'); } catch (e) {}
  }
  if (T && !T.enabled('castlewar')) return;
  if (typeof SIEGE_CITY === 'undefined' || typeof CLAN_CASTLE_NAMES === 'undefined' || typeof window.clanSetCastle !== 'function') { console.warn('[AFK-castlewar] \u627e\u4e0d\u5230\u653b\u57ce\uff0f\u8840\u76df\u7cfb\u7d71\uff0c\u7565\u904e'); return; }

  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };

  
  var NEW = {
    giran:        { name: '\u5947\u5ca9\u57ce', short: '\u5947\u5ca9',   tpl: 'kent',     hp: 1.2, bg: ['\u5947\u5ca9\u5916\u9580\u5340', '\u5947\u5ca9\u5167\u57ce', '\u5947\u5ca9\u57ce'] },
    orc_fortress: { name: '\u5996\u9b54\u5821', short: '\u5996\u9b54\u5821', tpl: 'windwood', hp: 1.2, bg: ['\u5996\u9b54\u5821\u5916\u9580\u5340', '\u5996\u9b54\u5821\u5167\u57ce', '\u5996\u9b54\u5821'] },
    dwarf_castle: { name: '\u4f8f\u5112\u57ce', short: '\u4f8f\u5112\u57ce', tpl: 'kent',     hp: 1.3, bg: ['\u4f8f\u5112\u57ce\u5916\u9580\u5340', '\u4f8f\u5112\u57ce\u5167\u57ce', '\u4f8f\u5112\u57ce'] },
    aden:         { name: '\u4e9e\u4e01\u57ce', short: '\u4e9e\u4e01',   tpl: 'heine',    hp: 1.6, bg: ['\u4e9e\u4e01\u5916\u9580\u5340', '\u4e9e\u4e01\u5167\u57ce', '\u4e9e\u4e01\u57ce'] }
  };
  var ALL_CITIES = ['kent', 'windwood', 'heine', 'giran', 'orc_fortress', 'dwarf_castle', 'aden'];
  var GATE_TPL = { kent: 'siege_gate_kent', windwood: 'siege_gate_ww', heine: 'siege_gate_heine' };
  var TOWER_TPL = { kent: 'siege_tower_kent', windwood: 'siege_tower_ww', heine: 'siege_tower_heine' };
  var pickTpl = function (map, key) { var ids = (DB.maps[SIEGE_CITY[key][map]] || []); return ids[0]; };
  try {
    Object.keys(NEW).forEach(function (key) {
      var C = NEW[key], tpl = SIEGE_CITY[C.tpl];
      var outer = key + '_outer', inner = key + '_inner', castle = 'town_' + key + '_castle';
      var gate = C.short + '\u57ce\u9580', tower = C.short + '\u5b88\u8b77\u5854';
      if (key === 'dwarf_castle' || key === 'orc_fortress') { gate = C.name + '\u57ce\u9580'; tower = C.name + '\u5b88\u8b77\u5854'; }
      SIEGE_CITY[key] = { key: key, name: C.name, outer: outer, outerName: C.bg[0], inner: inner, innerName: C.bg[1], castle: castle, castleName: C.name, gate: gate, tower: tower };
      CLAN_CASTLE_NAMES[key] = C.name;
      
      var gT = DB.mobs[pickTpl('outer', C.tpl) || GATE_TPL[C.tpl]], tT = DB.mobs[pickTpl('inner', C.tpl) || TOWER_TPL[C.tpl]];
      if (gT && !DB.mobs['siege_gate_' + key]) { var g = JSON.parse(JSON.stringify(gT)); g.n = gate; g.hp = Math.round((g.hp || 10000) * C.hp); DB.mobs['siege_gate_' + key] = g; }
      if (tT && !DB.mobs['siege_tower_' + key]) { var t = JSON.parse(JSON.stringify(tT)); t.n = tower; t.hp = Math.round((t.hp || 15000) * C.hp); DB.mobs['siege_tower_' + key] = t; }
      DB.maps[outer] = ['siege_gate_' + key]; DB.maps[inner] = ['siege_tower_' + key];
      if (SIEGE_OUTER_INNER.indexOf(outer) < 0) SIEGE_OUTER_INNER.push(outer, inner);
      if (SIEGE_CASTLES.indexOf(castle) < 0) SIEGE_CASTLES.push(castle);
      
      try { C.bg.forEach(function (n) { AREA_1920.add(n); }); } catch (e) {}
      try { SPECIAL_AREA_BG[outer] = 'assets/area/1920x1080/' + C.bg[0] + '.jpg'; SPECIAL_AREA_BG[inner] = 'assets/area/1920x1080/' + C.bg[1] + '.jpg'; } catch (e) {}
      try { TOWN_BG_1920[castle] = C.bg[2]; } catch (e) {}
      
      if (!DB.towns[castle]) {
        DB.towns[castle] = { n: C.name, npcs: [
          { id: 'npc_wh_' + key, n: '\u57ce\u5821\u7ba1\u5bb6', title: '\u5009\u5eab', type: 'warehouse', d: C.name + '\u7684\u7ba1\u5bb6\u66ff\u4f60\u5b58\u653e\u7269\u54c1\u8207\u91d1\u5e63\uff0c\u5b58\u6a94\u89d2\u8272\u5171\u7528\u3002' },
          { id: 'npc_ally_' + key + 'c', n: '\u50ad\u5175\u516c\u6703', title: '\u5354\u529b', type: 'ally', d: '\u50ad\u5175\u516c\u6703\u66ff\u4f60\u727d\u8d77\u547d\u904b\u7684\u7d72\u7dda\uff0c\u53ec\u559a\u5176\u4ed6\u5b58\u6a94\u4f4d\u7684\u89d2\u8272\u4e00\u8d77\u4f5c\u6230\u3002' },
          { id: 'npc_esti', n: '\u4f0a\u5e2d\u863f\u8482', title: '\u8840\u76df', type: 'pledge', d: '\u4f0a\u5e2d\u863f\u8482\u4f4e\u8072\u8a34\u8aaa\u8457\u8840\u76df\u7684\u53e4\u8001\u8a93\u8a00\uff0c\u70ba\u4f60\u5c0b\u627e\u4ee5\u8840\u70ba\u76df\u7684\u5925\u4f34\u3002' },
          { id: 'npc_tros', n: '\u7279\u7f85\u65af', title: '\u8840\u76df', type: 'pledge', d: '\u7279\u7f85\u65af\u63e1\u528d\u800c\u7acb\uff0c\u70ba\u4f60\u5c0b\u627e\u4ee5\u8840\u70ba\u76df\u7684\u5925\u4f34\u3002' }
        ] };
      }
      
      var TRK = { giran: ['\u5361\u65af\u6c40', '\u5361\u65af\u6c40\u8ffd\u8457\u9b54\u7269\u7559\u4e0b\u7684\u8db3\u8de1\u8d70\u904d\u5947\u5ca9\uff0c\u82b1\u8cbb\u91d1\u5e63\u8ffd\u8e64\u6307\u5b9a\u5730\u5340\u7684\u7279\u5b9a\u9b54\u7269\u3002'], aden: ['\u7f85\u5fb7\u745e\u514b', '\u7f85\u5fb7\u745e\u514b\u66ff\u4e9e\u4e01\u738b\u5ba4\u5075\u5bdf\u5404\u5730\u7684\u9b54\u7269\uff0c\u82b1\u8cbb\u91d1\u5e63\u8ffd\u8e64\u6307\u5b9a\u5730\u5340\u7684\u7279\u5b9a\u9b54\u7269\u3002'],
        orc_fortress: ['\u683c\u9b6f\u5361', '\u683c\u9b6f\u5361\u662f\u5996\u9b54\u5821\u7684\u8001\u65a5\u5019\uff0c\u55c5\u5f97\u51fa\u9b54\u7269\u7684\u6c23\u5473\uff0c\u82b1\u8cbb\u91d1\u5e63\u8ffd\u8e64\u6307\u5b9a\u5730\u5340\u7684\u7279\u5b9a\u9b54\u7269\u3002'], dwarf_castle: ['\u5e03\u502b\u4e01', '\u5e03\u502b\u4e01\u5e36\u8457\u4f8f\u5112\u7684\u5730\u5716\u8207\u7f85\u76e4\uff0c\u82b1\u8cbb\u91d1\u5e63\u8ffd\u8e64\u6307\u5b9a\u5730\u5340\u7684\u7279\u5b9a\u9b54\u7269\u3002'] };
      if (TRK[key] && DB.towns[castle] && !DB.towns[castle].npcs.some(function (x) { return x.id === 'npc_track_' + key; }))
        DB.towns[castle].npcs.push({ id: 'npc_track_' + key, n: TRK[key][0], title: '\u9b54\u7269\u8ffd\u8e64', type: 'exchange', d: TRK[key][1] });
      try { if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED['npc_track_' + key]) NPC_SPR_FIXED['npc_track_' + key] = '1049'; } catch (e) {}
    });
    
    var get = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
    var names = get('MOB_ANIM_NAMES');
    Object.keys(NEW).forEach(function (key) {
      [['siege_gate_', 'outer'], ['siege_tower_', 'inner']].forEach(function (pr) {
        var mine = DB.mobs[pr[0] + key], src = DB.mobs[pickTpl(pr[1], NEW[key].tpl)];
        if (!mine || !src) return;
        if (!mine.img && src.img) mine.img = src.img;
        if (names && names.has && names.has(src.n) && typeof MOB_ANIM_ALIAS !== 'undefined') { MOB_ANIM_ALIAS[mine.n] = MOB_ANIM_ALIAS[src.n] || src.n; names.add(mine.n); }
      });
    });
    
    window.__afkLegacyCastles = new Set(Object.keys(NEW));
    if (window.SiegeV2 && Array.isArray(SiegeV2.castles)) SiegeV2.castles.forEach(function (c) { if (NEW[c.id]) { c.enabled = true; c.legacy = true; } });
  } catch (e) { console.warn('[AFK-castlewar] \u65b0\u57ce\u5efa\u7acb\u5931\u6557', e); }

  
  var KEY = 'afk_castlewar_v1';
  var modeKey = function () { try { return (typeof clanModeKey === 'function') ? clanModeKey(P()) : (P() && P().classicMode ? 'classic' : 'normal'); } catch (e) { return 'normal'; } };
  var readAll = function () { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
  var data = function () {
    var all = readAll(), k = modeKey(), d = all[k] || {};
    d.castles = Array.isArray(d.castles) ? d.castles.filter(function (c) { return ALL_CITIES.indexOf(c) >= 0; }) : [];
    d.kills = Math.max(0, Math.floor(Number(d.kills) || 0));
    d.warIds = Array.isArray(d.warIds) ? d.warIds : [];
    d.lastPay = Number(d.lastPay) || 0;
    d.surrendered = !!d.surrendered;
    d.everUnified = !!d.everUnified || d.castles.length >= 7;
    d.allWarDone = !!d.allWarDone || d.surrendered;
    d.lossDay = d.lossDay || '';
    return d;
  };
  var save = function (d) { try { var all = readAll(); all[modeKey()] = d; localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {} };
  
  var held = function () {
    var d = data(), main = null;
    try { main = (typeof clanGetCastleCity === 'function') ? clanGetCastleCity(P()) : null; } catch (e) {}
    if (main && d.castles.indexOf(main) < 0) { d.castles.push(main); save(d); }
    return d.castles.slice();
  };
  var unified = function () { return held().length >= 7; };

  
  var oSet = window.clanSetCastle;
  window.clanSetCastle = function (city) {
    var r = oSet.apply(this, arguments);
    try {
      if (r && r.ok) {
        var d = data(); if (d.castles.indexOf(city) < 0 && d.castles.length < 7) d.castles.push(city);
        if (r.previous && d.castles.indexOf(r.previous) < 0 && d.castles.length < 7) d.castles.push(r.previous);
        save(d);
        var n = d.castles.length;
        if (n >= 7 && !d.everUnified) { d.everUnified = true; save(d); }
        if (n >= 7 && d.allWarDone) sys('<span class="text-yellow-300 font-bold">\u5929\u4e0b\u518d\u5ea6\u6b78\u4e00\u3002\u53cd\u8cca\u65e9\u5df2\u6295\u964d\uff0c\u9019\u4e00\u6b21\u6c92\u6709\u4eba\u518d\u8209\u65d7\u53cd\u6297\u3002</span>');
        sys('<span class="text-yellow-300 font-bold">\u8840\u76df\u7684\u65d7\u5e5f\u98c4\u63da\u5728 ' + n + ' \u5ea7\u57ce\u5821\u4e4b\u4e0a' + (n >= 7 ? '\u2014\u2014\u5929\u4e0b\u6b78\u4e00\u3002' : '\u3002') + '</span>' + (n >= 2 && n < 7 ? '\uff08' + ((n - 1) * 2) + ' \u500b\u8840\u76df\u5411\u4f60\u5ba3\u6230\uff09' : ''));
        if (r.previous && r.previous !== city) r.previous = null;   
        syncWar(true);
      }
    } catch (e) {}
    return r;
  };
  
  if (typeof window.startSiege === 'function') {
    var oStart = window.startSiege;
    window.startSiege = function (faction, city) {
      try { if (city && held().indexOf(city) >= 0) { alert('\u4f60\u7684\u8840\u76df\u5df2\u7d93\u6301\u6709' + (SIEGE_CITY[city] ? SIEGE_CITY[city].name : '\u9019\u5ea7\u57ce') + '\u3002'); return; } } catch (e) {}
      return oStart.apply(this, arguments);
    };
  }

  
  var REGION_OF = { kent: 'kent', windwood: 'windwood', heine: 'heine', giran: 'giran', aden: 'aden', orc_fortress: 'burningwillow', dwarf_castle: 'witon' }   
  if (typeof window.mapRegionOf === 'function') {
    var oRegion = window.mapRegionOf;
    window.mapRegionOf = function (v) { var r = oRegion.apply(this, arguments); return (r === 'orc_fortress' || r === 'dwarf_castle') ? REGION_OF[r] : r; };
  }
  if (typeof window.regionMapList === 'function') {
    var oList = window.regionMapList;
    window.regionMapList = function (rk) {
      var out = oList.apply(this, arguments);
      try {
        if (rk === 'siege' || !P()) return out;
        held().forEach(function (c) {
          var cfg = SIEGE_CITY[c]; if (!cfg || REGION_OF[c] !== rk) return;
          if (!out.some(function (m) { return m && m.v === cfg.castle; })) out = [{ v: cfg.castle, t: cfg.castleName }].concat(out);
        });
      } catch (e) {}
      return out;
    };
  }
  
  
  if (typeof window.regionMapList === 'function') {
    var oL2 = window.regionMapList;
    window.regionMapList = function (rk) {
      var out = oL2.apply(this, arguments);
      try {
        if (rk === 'windwood' && P() && held().indexOf('windwood') >= 0 && !out.some(function (m) { return m && m.v === 'windwood_dungeon'; })) {
          var at = out.findIndex(function (m) { return m && m.v === 'town_windwood_castle'; });
          out = out.slice(); out.splice(at + 1, 0, { v: 'windwood_dungeon', t: '\u98a8\u6728\u5730\u76e3', c: '#34d399' });
        }
      } catch (e) {}
      return out;
    };
  }
  if (typeof window.siegeTick === 'function' && SIEGE_CITY.windwood) {
    var oST = window.siegeTick;
    window.siegeTick = function () {
      var keep = false; try { keep = mapState.current === 'windwood_dungeon' && held().indexOf('windwood') >= 0 && typeof window.victoryCityCfg === 'function'; } catch (e) {}
      if (!keep) return oST.apply(this, arguments);
      var o = window.victoryCityCfg; window.victoryCityCfg = function () { return SIEGE_CITY.windwood; };
      try { (0, eval)('victoryCityCfg = window.victoryCityCfg'); } catch (e) {}
      try { return oST.apply(this, arguments); } finally { window.victoryCityCfg = o; try { (0, eval)('victoryCityCfg = window.victoryCityCfg'); } catch (e) {} }
    };
    try { (0, eval)('siegeTick = window.siegeTick'); } catch (e) {}
  }
  if (typeof window.getLastTown === 'function') {
    var oLast = window.getLastTown;
    window.getLastTown = function () {
      try { var t = P() && P().lastTownVisited, h = held(); if (t && h.some(function (c) { return SIEGE_CITY[c] && SIEGE_CITY[c].castle === t; })) return t; } catch (e) {}
      return oLast.apply(this, arguments);
    };
  }

  
  
  
  
  var castleTownOf = function (v) { for (var i = 0; i < ALL_CITIES.length; i++) { var c = SIEGE_CITY[ALL_CITIES[i]]; if (c && c.castle === v) return ALL_CITIES[i]; } return null; };
  var homeSafe = function (from) {
    var t = null; try { t = window.GiranGates?.unownedCastleVillage(from) || getHomeTown(); } catch (e) {}
    var c = castleTownOf(t); if (!t || (c && held().indexOf(c) < 0)) t = (typeof player !== 'undefined' && player && player.cls && typeof CLASS_HOME !== 'undefined' && CLASS_HOME[player.cls]) || 'town_talking';
    return t;
  };
  var badTarget = function (v) { if (!v || v === 'twisted_spacetime') return true; var c = castleTownOf(v); return !!(c && held().indexOf(c) < 0); };
  if (typeof window.changeMap === 'function') {
    var oChange = window.changeMap;
    window.changeMap = function () {
      try {
        var sel = document.getElementById('map-select'), v = sel ? sel.value : '';
        if (P() && badTarget(v) && typeof setMapSelectors === 'function') {
          var home = homeSafe(v);
          if (home && home !== v) { setMapSelectors(home); if (castleTownOf(v)) sys('<span class="text-amber-300">\u8840\u76df\u5df2\u7d93\u4e0d\u518d\u6301\u6709' + (SIEGE_CITY[castleTownOf(v)] ? SIEGE_CITY[castleTownOf(v)].castleName : '\u9019\u5ea7\u57ce\u5821') + '\uff0c\u6539\u56de\u6751\u838a\u3002</span>'); }
        }
      } catch (e) {}
      return oChange.apply(this, arguments);
    };
  }
  var watchLost = function () {
    try {
      var p = P(); if (!p || typeof mapState === 'undefined' || (p.siege && p.siege.active)) return;
      var cur = mapState.current, c = castleTownOf(cur);
      if (badTarget(cur)) {
        var home = homeSafe(cur); if (!home || home === cur) return;
        if (c) sys('<span class="text-amber-300 font-bold">\u8840\u76df\u5df2\u7d93\u4e0d\u518d\u6301\u6709' + SIEGE_CITY[c].castleName + '\uff0c\u4f60\u88ab\u9001\u56de\u6751\u838a\u3002</span>');
        setMapSelectors(home); changeMap(true); try { updateUI(); saveGame(); } catch (e) {}
      }
    } catch (e) {}
  };
  setInterval(watchLost, 1000);
  window.__afkCastleTownOf = castleTownOf; window.__afkCastleWatch = watchLost;

  
  var peace = function () { try { return typeof window.__afkClanPeace === 'function' && window.__afkClanPeace(); } catch (e) { return false; } };   
  var warTarget = function (d) {
    if (peace()) return 0;
    var n = held().length;
    
    if (n >= 7 && !d.allWarDone && d.truceN) delete d.truceN;   
    if (d.truceN) { if (d.truceN === n) return 0; delete d.truceN; }
    if (n <= 1) return 0;
    if (n >= 7) return d.allWarDone ? 0 : Infinity;   
    return (n - 1) * 2;
  };
  var syncWar = function (force) {
    var p = P(); if (!p || typeof _clanWithLock !== 'function' || !(typeof clanGetModeInfo === 'function' && clanGetModeInfo(p))) return;
    if (newbie(p)) return;   
    var d = data(), want = warTarget(d), mode = modeKey();
    try { if (typeof npcClanEnsureWorld === 'function') npcClanEnsureWorld(p); } catch (e) {}
    var res = _clanWithLock(function (st) {
      var w = st.npcWorlds && st.npcWorlds[mode]; if (!w || !Array.isArray(w.clans)) return { commit: false };
      var clans = w.clans.filter(Boolean);
      var keep = d.warIds.filter(function (id) { return clans.some(function (c) { return c.id === id; }); });
      var pool = clans.filter(function (c) { return keep.indexOf(c.id) < 0; }).sort(function (a, b) { return (b.hatred || 0) - (a.hatred || 0) || String(a.id).localeCompare(String(b.id)); });
      var target = want === Infinity ? clans.length : Math.min(clans.length, want);
      while (keep.length > target) keep.pop();
      while (keep.length < target && pool.length) keep.push(pool.shift().id);
      var changed = false;
      clans.forEach(function (c) {
        var on = keep.indexOf(c.id) >= 0;
        if (on && !c.hostile) { c.hostile = true; c.known = true; changed = true; }
        if (!on && c.hostile && d.warIds.indexOf(c.id) >= 0) { c.hostile = false; changed = true; }
      });
      d.warIds = keep;
      return changed ? {} : { commit: false };
    });
    save(d);
    
    return res;
  };
  var warSet = function () { return new Set(data().warIds); };
  var isWarMob = function (m, ws) { return !!(m && m.trollPlayer && m._npcClanId && (ws || warSet()).has(m._npcClanId)); };
  
  if (typeof window.npcClanKillIgnoresAlignment === 'function') {
    var oIgn = window.npcClanKillIgnoresAlignment;
    window.npcClanKillIgnoresAlignment = function (mob) { if (isWarMob(mob) || isForcedMob(mob)) return true; return oIgn.apply(this, arguments); };
  }

  
  var TIERS = [
    [9000, 1.00, 0.30, '\u6607\u83ef\u652f\u914d +5\uff08\u4f60\u7684\u5f71\u5b50\uff09'], [8000, 0.93, 0.30, '\u6607\u83ef\u652f\u914d +0'], [7000, 0.85, 0.30, '\u907a\u7269 +15\u30fb\u6e1b\u50b7 30%'],
    [6000, 0.85, 0.20, '\u907a\u7269 +15\u30fb\u6e1b\u50b7 20%'], [5000, 0.85, 0.10, '\u907a\u7269 +15\u30fb\u6e1b\u50b7 10%'], [4000, 0.85, 0, '\u907a\u7269 +15'],
    [3000, 0.75, 0, '\u907a\u7269 +10'], [2000, 0.65, 0, '\u907a\u7269 +5'], [1000, 0.55, 0, '\u907a\u7269 +0'], [100, 0.40, 0, '\u5168\u8eab +3']
  ];
  var tierOf = function (k) { for (var i = 0; i < TIERS.length; i++) if (k >= TIERS[i][0]) return TIERS[i]; return null; };
  var groupSize = function (k) { return k >= 1500 ? 3 : (k >= 500 ? 2 : 1); };
  
  
  var panelCache = null;
  var panelOf = function () {
    var p = P(); if (!p) return null;
    var now = (S().ticks || 0);
    if (panelCache && panelCache.p === p && now - panelCache.t < 300) return panelCache.v;
    var v = null, save = player;
    try {
      var c = JSON.parse(JSON.stringify(Object.assign({}, p, { inv: null })));   
      c.inv = p.inv;
      c.poly = null; c.buffs = c.buffs || {}; c.buffs.poly = 0; c._setPoly = null;
      delete c.cardAscension; delete c.polyDex; c.cardDex = {}; c.allies = []; c.summonsV2 = [];
      var hadFlag = (typeof _recomputingAlly !== 'undefined') ? _recomputingAlly : false;
      player = c; try { _recomputingAlly = true; } catch (e) {}
      try { recomputeStats(); } finally { player = save; try { _recomputingAlly = hadFlag; } catch (e) {} }
      var d = c.d || {}, w = c.eq && c.eq.wpn, wd = w && DB.items[w.id];
      var die = wd ? ((Number(wd.dmgS) || 1) + 1) / 2 + (Number(w.en) || 0) : 2;
      var atk = die + Math.max(Number(d.meleeDmg) || 0, Number(d.rangedDmg) || 0) + (Number(d.extraDmg) || 0);
      v = { hp: c.mhp || p.mhp || 1000, hit: Math.max(1, atk), ac: Number(d.ac) || 0, mr: Number(d.mr) || 0, acc: Math.max(Number(d.meleeHit) || 0, Number(d.rangedHit) || 0) };
    } catch (e) { player = save; v = null; }
    panelCache = { p: p, t: now, v: v };
    return v;
  };
  var shadowScale = function (m, k) {
    var t = tierOf(k), p = P(); if (!t || !p || !p.d) return;
    var r = t[1], dr = t[2], d = p.d, pn = panelOf();
    var hit = pn ? pn.hit * 2 : Math.max(10, ((Number(d.meleeDmg) || 0) + 20) * 2);
    var hp = Math.round((pn ? pn.hp * 2 : (p.mhp || 1000)) * r / (1 - dr));
    m.hp = hp; m.curHp = hp;
    var e = Math.max(1, Math.round(hit * r));
    m.dmg = [1, Math.max(1, Math.round(e * 0.4))]; m.db = Math.max(0, Math.round(e * 0.8));
    m.lv = p.lv || m.lv || 1;
    m.ac = Math.round((pn ? pn.ac * 2 : (Number(d.ac) || 0)) * r);   
    m.mr = Math.round((pn ? pn.mr * 2 : (Number(d.mr) || 0)) * r);
    m.hit = Math.round((pn ? pn.acc * 2 : Math.max(Number(d.meleeHit) || 0, Number(d.rangedHit) || 0)) * r);
    try { var iv = (typeof playerAttackIntervalTicks === 'function') ? playerAttackIntervalTicks() / 10 : 1; m.atkSpd = Math.max(0.5, iv); } catch (e) {}
    m._afkShadow = t[3];
  };

  
  var huntMap = function () {
    var ms = (typeof mapState !== 'undefined') ? mapState : null; if (!ms || !ms.current) return false;
    var c = String(ms.current);
    if (c.indexOf('town_') === 0 || c === 'rift_battle' || c.indexOf('siege') === 0) return false;
    if (typeof isSiegeArea === 'function' && isSiegeArea(c)) return false;
    if (typeof ANTHARAS_AREA_BOSS !== 'undefined' && ANTHARAS_AREA_BOSS[c]) return false;
    try { if (window.__afkDreamStar && window.__afkDreamStar.on()) return false; } catch (e) {}
    return true;
  };
  var live = function (m) { return m && !m._dead && m.curHp > 0; };
  var dream = function () { var p = P(); return !!(p && p.sherineDream && p.sherineMad); };
  var call = null;   
  window.__afkHostileCall = function () { return forceNext > 0 || !!(call && typeof mapState !== 'undefined' && call.map === mapState.current && !call.filled); };
  var hostilesOnField = function (ws) { return mapState.mobs.filter(function (m) { return live(m) && isWarMob(m, ws); }).length; };
  
  
  
  var offQuiet = function () {
    try { return !!(typeof window.__afkOfflineNow === 'function' && window.__afkOfflineNow() && !(T && T.enabled('offlinechase'))); } catch (e) { return false; }
  };
  
  var pvpTarget = function () { var p = P(); return !!(p && p.pvpOn && !newbie(p)); };
  var need = function () {
    var d = data(); if (!d.warIds.length || !huntMap() || offQuiet() || !pvpTarget()) return 0;
    if (window.__afkHostileCall()) return call.need;
    return groupSize(d.kills);
  };
  window.__afkWantHostile = function (idx) {
    try { if (!pvpTarget()) return false; if (forceNext > 0) return true; var n = need(); if (!n) return false; return hostilesOnField() < n; } catch (e) { return false; }
  };
  var forcedOpponent = function () {
    var f = forced(); if (!f) return null;
    var onF = mapState.mobs.filter(Boolean).map(function (m) { return m.n; });
    var sp = pvpCreateRandomOpponent(onF, { warEncounter: true, encounterClanIds: [f.clanId], enemyClanChance: 1 });
    if (!sp || !sp.clanId) return null;
    return { mobId: trollPickClassMob(sp.avatar), spawn: sp };
  };
  window.__afkForceTroll = function (idx, mobId) {
    try {
      if (!pvpTarget()) { forceNext = 0; return null; }
      if (forceNext > 0) { forceNext--; return forcedOpponent(); }
      if (offQuiet()) return null;
      if (forced() && huntMap() && !(DB.mobs[mobId] && DB.mobs[mobId].boss) && !(need() && hostilesOnField() < need()) && Math.random() < FW_MEET) return forcedOpponent();
      if (!window.__afkWantHostile(idx)) return null;
      var base = DB.mobs[mobId]; if (base && base.boss) return null;   
      var onF = mapState.mobs.filter(Boolean).map(function (m) { return m.n; });
      var sp = pvpCreateRandomOpponent(onF, { warEncounter: true, encounterClanIds: data().warIds, enemyClanChance: 1 });
      if (!sp || !sp.clanId) return null;
      return { mobId: trollPickClassMob(sp.avatar), spawn: sp };
    } catch (e) { return null; }
  };
  if (typeof window.spawnMob === 'function') {
    var oSpawn = window.spawnMob;
    window.spawnMob = function (idx) {
      var r = oSpawn.apply(this, arguments);
      try {
        var m = mapState.mobs[idx];
        if (m && !m._afkWarDone && !isWarMob(m) && isForcedMob(m)) { m._afkWarDone = true; forcedScale(m); }
        
        if (m && m.boss && mapState._afkWarRing && !mapState._afkWarRingDone && forced() && huntMap()) {
          mapState._afkWarRingDone = true;
          setTimeout(function () {
            try {
              var slots = (typeof backSlotsActive === 'function' && backSlotsActive()) ? 5 : 3, made = 0;
              for (var i = 0; i < slots && made < 2; i++) { var x = mapState.mobs[i]; if (x && live(x) && (x.boss || x.trollPlayer)) continue; forceNext = 1; mapState.mobs[i] = null; spawnMob(i); if (mapState.mobs[i] && mapState.mobs[i].trollPlayer) made++; }
              forceNext = 0;
              if (made) sys('<span class="text-red-400 font-bold">\u738b\u7684\u5486\u54ee\u5f15\u4f86\u4e86\u300c' + (forced() || {}).name + '\u300d\u7684 ' + made + ' \u540d\u6210\u54e1\u3002</span>');
              if (!S().ff && typeof renderMobs === 'function') renderMobs();
            } catch (e) { forceNext = 0; }
          }, 0);
        }
        if (m && !m._afkWarDone && isWarMob(m)) {
          m._afkWarDone = true;
          var d = data();
          shadowScale(m, d.kills);
          
          if ((m._pvpAvatar === '\u738b\u5b50' || m._pvpAvatar === '\u516c\u4e3b') && !window.__afkHostileCall() && Math.random() < 0.05) {
            call = { map: mapState.current, need: dream() ? 4 : 5, filled: false };
            sys('<span class="text-red-400 font-bold">' + m.n + ' \u5439\u97ff\u865f\u89d2\uff0c\u6575\u5c0d\u8840\u76df\u7684\u6210\u54e1\u8702\u64c1\u800c\u81f3\u3002</span>');
            setTimeout(fillCall, 0);
          }
        }
        if (call && call.map === mapState.current && !call.filled && hostilesOnField() >= call.need) call.filled = true;
      } catch (e) {}
      return r;
    };
  }
  var fillCall = function () {
    try {
      if (!window.__afkHostileCall()) return;
      var ws = warSet(), slots = (typeof backSlotsActive === 'function' && backSlotsActive()) ? 5 : 3;
      for (var i = 0; i < slots; i++) {
        var m = mapState.mobs[i];
        if (m && live(m) && (m.boss || isWarMob(m, ws))) continue;
        if (hostilesOnField(ws) >= call.need) break;
        mapState.mobs[i] = null; spawnMob(i);
      }
      call.filled = true;
      if (!S().ff && typeof renderMobs === 'function') renderMobs();
    } catch (e) {}
  };

  
  var FW_EVERY = 8 * 3600000, FW_DUR = 4 * 3600000, FW_RATE = 0.30, FW_MEET = 0.05;
  var forced = function () { var f = data().forced; return f && f.until > Date.now() ? f : null; };
  var forcedTick = function () {
    var p = P(); if (!p) return;
    var d = data(), now = Date.now(), changed = false;
    
    if (!(typeof clanGetModeInfo === 'function' && clanGetModeInfo(p))) {
      var ids = (d.warIds || []).slice();
      if (d.forced || ids.length) {
        if (ids.length && typeof _clanWithLock === 'function') {
          try { _clanWithLock(function (st) { var w = st.npcWorlds && st.npcWorlds[modeKey()]; var ch = false; (w && w.clans || []).forEach(function (c) { if (c && c.hostile && ids.indexOf(c.id) >= 0) { c.hostile = false; ch = true; } }); return ch ? {} : { commit: false }; }); } catch (e) {}
        }
        sys('<span class="text-emerald-300 font-bold">\ud83d\udd4a \u4f60\u6c92\u6709\u52a0\u5165\u8840\u76df\uff0c\u6575\u5c0d\u8840\u76df\u7684\u5ba3\u6230\u5df2\u7d93\u89e3\u9664\uff0c\u56de\u5230\u548c\u5e73\u3002</span>');
        d.forced = null; d.warIds = []; changed = true;
      }
      if (!d.fwNext || now >= d.fwNext) { d.fwNext = now + FW_EVERY; changed = true; }
      if (changed) save(d);
      return;
    }
    if (d.forced && d.forced.until <= now) { sys('<span class="text-slate-300">\u300c' + (d.forced.name || '\u6575\u5c0d\u8840\u76df') + '\u300d\u7684\u5ba3\u6230\u671f\u9650\u5df2\u904e\uff0c\u4ed6\u5011\u6536\u5175\u56de\u57ce\u4e86\u3002</span>'); d.forced = null; changed = true; }
    if (!d.fwNext) { d.fwNext = now + FW_EVERY; changed = true; }
    else if (now >= d.fwNext) {
      var steps = Math.floor((now - d.fwNext) / FW_EVERY) + 1, start = d.fwNext + (steps - 1) * FW_EVERY;
      d.fwNext += steps * FW_EVERY; changed = true;
      if (!d.forced && !peace() && now < start + FW_DUR && Math.random() < FW_RATE) {
        var w = null; try { w = npcClanGetWorld(p); } catch (e) {}
        var pool = (w && w.clans || []).filter(Boolean);
        if (pool.length) {
          var c = pool[Math.floor(Math.random() * pool.length)];
          d.forced = { clanId: c.id, name: c.name, until: start + FW_DUR };
          sys('<span class="text-red-400 font-bold">\u2694 \u8840\u76df\u300c' + c.name + '\u300d\u6495\u6bc0\u548c\u7d04\uff0c\u5f37\u5236\u5c0d\u4f60\u5ba3\u6230\uff01\uff084 \u5c0f\u6642\u5167\u72e9\u7375 5% \u9047\u5230\u4ed6\u5011\u7684\u6210\u54e1\uff1b\u7528\u50b3\u9001\u63a7\u5236\u6212\u6307\u627e\u738b\u5fc5\u5b9a\u5f15\u4f86 2 \u540d\uff09</span>');
        }
      }
    }
    if (changed) save(d);
  };
  var forceNext = 0;
  var avgOfMap = function () {
    var ids = (DB.maps && DB.maps[mapState.current]) || [], n = 0, a = { lv: 0, hp: 0, hit: 0, ac: 0, mr: 0, atk: 0 };
    ids.forEach(function (id) { var m = DB.mobs[id]; if (!m || m.boss || m.trollPlayer) return; n++; a.lv += Number(m.lv) || 1; a.hp += Number(m.hp) || 1; a.hit += Number(m.hit) || 0; a.ac += Number(m.ac) || 0; a.mr += Number(m.mr) || 0; var dd = m.dmg || [1, 1]; a.atk += (Number(dd[0]) || 1) * ((Number(dd[1]) || 1) + 1) / 2 + (Number(m.db) || 0); });
    if (!n) return { lv: (P() && P().lv) || 1, hp: 1000, hit: 20, ac: 0, mr: 0, atk: 20 };
    Object.keys(a).forEach(function (k) { a[k] /= n; });
    return a;
  };
  var forcedScale = function (m) {
    var a = avgOfMap(), pn = panelOf() || { hp: 0, hit: 0, ac: 0, mr: 0, acc: 0 };
    m.lv = Math.max(1, Math.round(a.lv));
    m.hp = m.curHp = Math.max(1, Math.round(a.hp + pn.hp * 0.3));
    var e = Math.max(1, Math.round(a.atk + pn.hit * 0.3));
    m.dmg = [1, Math.max(1, Math.round(e * 0.4))]; m.db = Math.max(0, Math.round(e * 0.8));
    m.ac = Math.round(a.ac + pn.ac * 0.3); m.mr = Math.round(a.mr + pn.mr * 0.3); m.hit = Math.round(a.hit + pn.acc * 0.3);
    m._afkForcedWar = true; m._afkShadow = '\u5f37\u5236\u5ba3\u6230';
  };
  var isForcedMob = function (m) { var f = forced(); return !!(f && m && m.trollPlayer && m._npcClanId === f.clanId); };
  if (typeof window.doTeleport === 'function') {
    var oTpW = window.doTeleport;
    window.doTeleport = function (forceBoss) { var r = oTpW.apply(this, arguments); try { mapState._afkWarRing = !!forceBoss; mapState._afkWarRingDone = false; } catch (e) {} return r; };
  }

  
  if (typeof window.killMob === 'function') {
    var oKill = window.killMob;
    window.killMob = function (idx) {
      var m = mapState.mobs[idx], war = m && !m._dead && isWarMob(m);
      var r = oKill.apply(this, arguments);
      try {
        if (war && m._dead) {
          var d = data(); d.kills++;
          var t0 = tierOf(d.kills - 1), t1 = tierOf(d.kills);
          if (t1 && (!t0 || t0[0] !== t1[0])) sys('<span class="text-red-300 font-bold">\u6575\u5c0d\u8840\u76df\u78e8\u5229\u4e86\u5200\u92d2\uff1a' + t1[3] + '\uff08\u4f60\u5df2\u65ac\u6bba ' + d.kills + ' \u540d\uff09</span>');
          if (d.kills === 500 || d.kills === 1500) sys('<span class="text-red-300 font-bold">\u6575\u5c0d\u8840\u76df\u4e0d\u518d\u55ae\u6253\u7368\u9b25\u2014\u2014\u6b64\u5f8c\u4e00\u6b21 ' + groupSize(d.kills) + ' \u4eba\u51fa\u64ca\u3002</span>');
          if (unified() && d.kills >= 10000 && !d.surrendered) {
            d.surrendered = true; d.allWarDone = true; save(d); syncWar(true);
            sys('<span class="text-yellow-300 font-bold">\u7b2c\u4e00\u842c\u540d\u6575\u4eba\u5012\u4e0b\u6642\uff0c\u5404\u8840\u76df\u7684\u65d7\u5e5f\u7d1b\u7d1b\u5782\u843d\u2014\u2014\u5168\u4f3a\u670d\u5668\u5411\u4f60\u6295\u964d\uff0c\u6230\u706b\u5e73\u606f\u3002</span>');
          } else save(d);
        }
      } catch (e) {}
      return r;
    };
  }
  
  if (typeof window.killPlayer === 'function') {
    var oKP = window.killPlayer;
    window.killPlayer = function () {
      var p = P(), was = !!(p && p.dead);
      var r = oKP.apply(this, arguments);
      try {
        if (p && p.dead && !was) {
          var d = data();
          if (d.kills > 0 && !d.surrendered) { var k = d.kills; d.kills = 0; save(d); sys('<span class="text-red-400">\u4f60\u5012\u4e0b\u4e86\u3002\u9023\u65ac ' + k.toLocaleString() + ' \u540d\u6575\u5c0d\u8840\u76df\u7684\u6230\u7e3e\uff0c\u96a8\u4f60\u7684\u9bae\u8840\u4e00\u540c\u6d41\u76e1\u3002</span>'); }
        }
      } catch (e) {}
      return r;
    };
  }
  var noDrop = function (mob) { return unified() && isWarMob(mob); };
  if (typeof window.pledgeBonusDrop === 'function') {
    var oPB = window.pledgeBonusDrop;
    window.pledgeBonusDrop = function (mob) { if (noDrop(mob)) return null; return oPB.apply(this, arguments); };
  }
  if (typeof window.playerNpcRelicDrop === 'function') {
    var oPR = window.playerNpcRelicDrop;
    window.playerNpcRelicDrop = function (mob) { if (noDrop(mob) && !dream()) return; return oPR.apply(this, arguments); };
  }

  
  var INCOME_MAX_H = 168;
  var payIncome = function () {
    if (window.LineageClanRewards) return window.LineageClanRewards.income();
    var p = P(); if (!p) return;
    var d = data(), n = held().length, now = Date.now();
    if (n < 3) { d.lastPay = now; save(d); return; }
    if (!d.lastPay) { d.lastPay = now; save(d); return; }
    var hrs = Math.floor((now - d.lastPay) / 3600000); if (hrs <= 0) return;
    hrs = Math.min(hrs, INCOME_MAX_H);   
    var gold = 0, dia = 0, cry = 0;
    if (n >= 7) { gold = 10000000; dia = 100; cry = 100; }
    else { if (n >= 3) gold += 5000000; if (n >= 5) dia += 100; }
    gold *= hrs; dia *= hrs; cry *= hrs;
    if (gold) p.gold = (p.gold || 0) + gold;
    if (dia) { try { window.pandoraAdjustSharedDiamonds(dia); } catch (e) {} }
    if (cry && DB.items.sherine_crystal) { try { gainItem('sherine_crystal', cry, true, true); } catch (e) {} }
    d.lastPay += hrs * 3600000; save(d);
    sys('<span class="text-yellow-300 font-bold">\u57ce\u5821\u7684\u7ba1\u5bb6\u5448\u4e0a\u4e86 ' + hrs + ' \u5c0f\u6642\u7684\u6536\u6210\uff08' + n + ' \u5ea7\u57ce\uff09\uff1a</span>' + [gold ? gold.toLocaleString() + ' \u91d1\u5e63' : '', dia ? dia + ' \u9f8d\u4e4b\u947d\u77f3' : '', cry ? cry + ' \u5e2d\u7433\u7d50\u6676' : ''].filter(Boolean).join('\u3001'));
    try { updateUI(); } catch (e) {}
  };

  var oTick = window.tick;
  window.tick = function () {
    var t0 = S().ticks;
    try { return oTick.apply(this, arguments); }
    finally {
      var t = S().ticks;
      if (t !== t0 && t % 100 === 0) { try { payIncome(); } catch (e) {} try { syncWar(false); } catch (e) {} try { forcedTick(); } catch (e) {} }
      if (t !== t0 && t % 10 === 0) { try { watchLose(); } catch (e) {} }
      if (call && (typeof mapState === 'undefined' || call.map !== mapState.current)) call = null;
    }
  };

  
  if (typeof window.loadGame === 'function') {
    var oLoadInc = window.loadGame;
    window.loadGame = function () {
      var r = oLoadInc.apply(this, arguments), loaded = P();
      try {
        setTimeout(function () {
          
          
          var game = document.getElementById('game-screen');
          if (!loaded || P() !== loaded || !game || game.classList.contains('hidden')) return;
          try { repairMain(); } catch (e) {}
          try { payIncome(); } catch (e) {}
        }, 1500);
      } catch (e) {}
      return r;
    };
    try { loadGame = window.loadGame; } catch (e) {}
  }

  
  var LOSE_KEY = 'afk_siege_lose_until', LOSE_MS = 30 * 60 * 1000, lastLoseEnd = 0;
  var loseUntil = function () { try { return Number(localStorage.getItem(LOSE_KEY)) || 0; } catch (e) { return 0; } };
  var loseLeft = function () { return Math.max(0, loseUntil() - Date.now()); };
  var loseText = function () { var m = Math.ceil(loseLeft() / 60000); return '\u6230\u6557\u5f8c 30 \u5206\u9418\u5167\uff0c\u5e33\u865f\u88e1\u6240\u6709\u89d2\u8272\u90fd\u4e0d\u80fd\u5ba3\u6230\uff08\u9084\u8981 ' + m + ' \u5206\u9418\uff09\u3002'; };
  var watchLose = function () {   
    var p = P(), sg = p && p.siege; if (!sg || sg.active || sg.result !== 'lose') return;
    var end = Number(sg.endTime) || 0; if (!end || end === lastLoseEnd || Date.now() - end > 5000) { lastLoseEnd = end || lastLoseEnd; return; }
    lastLoseEnd = end;
    try { localStorage.setItem(LOSE_KEY, String(end + LOSE_MS)); } catch (e) {}
    sys('<span class="text-red-300 font-bold">\u653b\u57ce\u6230\u6557\u3002</span><span class="text-slate-300">30 \u5206\u9418\u5167\uff0c\u5e33\u865f\u88e1\u6240\u6709\u89d2\u8272\u90fd\u4e0d\u80fd\u5ba3\u6230\u3002</span>');
  };
  var lockGuard = function (fn, msgOnly) {
    return function () {
      if (loseLeft() > 0) { sys('<span class="text-amber-300">' + loseText() + '</span>'); try { if (typeof showToast === 'function') showToast(loseText()); } catch (e) {} return; }
      return fn.apply(this, arguments);
    };
  };
  ['startSiege', 'siegeV2BeginKent'].forEach(function (nm) { if (typeof window[nm] === 'function') window[nm] = lockGuard(window[nm]); });
  if (typeof window.endSiege === 'function') { var oEndS = window.endSiege; window.endSiege = function () { var r = oEndS.apply(this, arguments); try { watchLose(); } catch (e) {} return r; }; }
  window.__afkSiegeLose = { left: loseLeft, text: loseText, KEY: LOSE_KEY, MS: LOSE_MS, watch: watchLose };

  
  var panel = function () {
    var d = data(), h = held(), n = h.length, t = tierOf(d.kills);
    var inc = n >= 7 ? '\u6bcf\u5c0f\u6642 100 \u9f8d\u947d\uff0b1,000 \u842c\u91d1\u5e63\uff0b100 \u5e2d\u7433\u7d50\u6676' : (n >= 5 ? '\u6bcf\u5c0f\u6642 500 \u842c\u91d1\u5e63\uff0b100 \u9f8d\u947d' : (n >= 3 ? '\u6bcf\u5c0f\u6642 500 \u842c\u91d1\u5e63' : '3 \u5ea7\u4ee5\u4e0a\u624d\u6709\u6536\u6210'));
    var war = (n >= 7 && d.allWarDone) ? '\u5929\u4e0b\u592a\u5e73\uff0c\u6c92\u6709\u8840\u76df\u6562\u5ba3\u6230' : (d.warIds.length ? d.warIds.length + ' \u500b\u8840\u76df\u5c0d\u4f60\u5ba3\u6230' : (n <= 1 ? '\u53ea\u6709 1 \u5ea7\u57ce\uff0c\u6c92\u4eba\u5c0d\u4f60\u5ba3\u6230' : '\u2014'));
    return '<div class="bg-slate-900/70 border border-amber-700/60 rounded p-3 text-sm text-slate-200 leading-relaxed">' +
      '<div class="afk-lore">\u300c\u57ce\u7246\u6703\u5012\uff0c\u65d7\u5e5f\u6703\u63db\uff1b\u552f\u6709\u7d71\u4e00\u5929\u4e0b\u7684\u540d\u5b57\uff0c\u6703\u88ab\u523b\u9032\u4e9e\u4e01\u7684\u6b77\u53f2\u3002\u300d</div><div class="font-bold text-amber-200 mb-1">\ud83c\udff0 \u6301\u6709\u57ce\u5821 ' + n + '\uff0f7' + (n >= 7 ? '\uff08' + unifyTitle() + '\uff09' : '') + '</div>' +
      '<div>' + (h.map(function (c) { return SIEGE_CITY[c] ? SIEGE_CITY[c].name : c; }).join('\u3001') || '\u5c1a\u672a\u6301\u6709') + '</div>' +
      '<div class="mt-1">\u6536\u6210\uff1a' + inc + '</div>' +
      (loseLeft() > 0 ? '<div class="mt-1 text-red-300">\u26d4 ' + loseText() + '</div>' : '') +
      '<div>\u5ba3\u6230\uff1a' + war + '</div>' +
      (forced() ? '<div class="text-red-300">\u5f37\u5236\u5ba3\u6230\uff1a\u300c' + forced().name + '\u300d\uff08\u5269 ' + Math.max(1, Math.ceil((forced().until - Date.now()) / 60000)) + ' \u5206\u9418\uff1b\u72e9\u7375 5% \u9047\u6575\u3001\u50b3\u9001\u6212\u6307\u627e\u738b\u5fc5\u5b9a 2 \u540d\uff09</div>' : '<div class="text-slate-400 text-xs">\u6bcf 8 \u5c0f\u6642\u6709 30% \u6a5f\u7387\u88ab\u96a8\u6a5f\u4e00\u500b\u8840\u76df\u5f37\u5236\u5ba3\u6230 4 \u5c0f\u6642\u3002</div>') +
      '<div>\u653b\u57ce\u96e3\u5ea6\uff1a\u591a ' + ((n >= 1 ? 1 : 0) + (n >= 3 ? 1 : 0) + (n >= 5 ? 1 : 0)) + ' \u6ce2\u5b88\u8ecd\uff08\u6bcf\u6ce2 5 \u540d\uff1b1 \u5ea7\u57ce\u8d77\u9580\u53e3\u30013 \u5ea7\u8d77\u9032\u5167\u57ce\u30015 \u5ea7\u8d77\u6436\u5854\uff09\uff1b\u5b88\u8ecd\u50b7\u5bb3\u3001\u547d\u4e2d +' + (n * 10) + '%\u3001\u53d7\u50b7 \u2212' + Math.min(70, n * 10) + '%\u3002' + '\u6253\u4e0b\u4f86\u7684\u57ce\u6703\u4e00\u76f4\u7559\u8457\u3002</div>' +
      '<div>\u5df2\u64ca\u6bba\u6575\u5c0d\u8840\u76df ' + d.kills.toLocaleString() + ' \u540d\uff08\u76ee\u524d\u5f37\u5ea6\uff1a' + (t ? t[3] : '\u4e00\u822c') + '\uff1b\u4e00\u6b21 ' + groupSize(d.kills) + ' \u4eba\uff09' + (n >= 7 && !d.allWarDone ? '\u30fb\u9023\u7e8c\u64ca\u6bba 10,000 \u540d\u5f8c\u5168\u9ad4\u6295\u964d\uff08\u6b7b\u4ea1\u6b78\u96f6\uff1b\u53ea\u6709\u7b2c\u4e00\u6b21\u7d71\u4e00\u6703\u767c\u751f\uff09' : '') + '</div></div>';
  };
  
  
  
  
  var worldCache = { at: 0, w: null };   
  var worldNow = function (p) { var t = Date.now(); if (t - worldCache.at > 1000) { worldCache.at = t; try { worldCache.w = npcClanGetWorld(p || P()); } catch (e) { worldCache.w = null; } } return worldCache.w; };
  var npcOwnerOf = function (city, p) {
    var w = worldNow(p);
    var clans = (w && w.clans || []).filter(Boolean); if (!clans.length) return null;
    if (held().indexOf(city) >= 0) return null;
    var d = data(), own = d.npcOwners = (d.npcOwners && typeof d.npcOwners === 'object') ? d.npcOwners : {};
    var cur = own[city] && clans.filter(function (c) { return c.id === own[city]; })[0];
    if (cur) return cur;
    var used = {}; Object.keys(own).forEach(function (k) { if (k !== city) used[own[k]] = 1; });
    var pool = clans.filter(function (c) { return !used[c.id]; }); if (!pool.length) pool = clans;
    var pick = pool[Math.floor(Math.random() * pool.length)];
    own[city] = pick.id; save(d);
    return pick;
  };
  if (typeof window.npcClanCastleDefender === 'function') {
    var oDef = window.npcClanCastleDefender;
    window.npcClanCastleDefender = function (city, p) {
      try { if (held().indexOf(city) >= 0) return null; } catch (e) {}   
      var r = oDef.apply(this, arguments);
      if (r) return r;
      try { return npcOwnerOf(city, p); } catch (e) { return null; }
    };
  }
  window.__afkCastleNpcOwner = npcOwnerOf;
  if (typeof window.openSiegeSelect === 'function') {
    var oSel = window.openSiegeSelect;
    window.openSiegeSelect = function (faction, targetEl) {
      var r = oSel.apply(this, arguments);
      try {
        var el = targetEl || document.getElementById('interaction-content');
        var grid = el && el.querySelector('.siege-castle-grid');
        if (grid) {
          var box = document.createElement('div'); box.innerHTML = panel(); grid.parentNode.insertBefore(box.firstChild, grid);
          var h = held();
          grid.querySelectorAll('[data-castle]').forEach(function (b) {
            var c = b.getAttribute('data-castle');
            if (h.indexOf(c) >= 0) { b.disabled = true; b.removeAttribute('onclick'); b.classList.remove('is-open'); b.classList.add('is-locked'); var st = b.querySelector('.siege-castle-status'); if (st) st.textContent = '\u76ee\u524d\u6301\u6709'; }
          });
          var note = el.querySelector('.border-t.border-slate-700'); if (note) note.textContent = '\u4e03\u5ea7\u57ce\u90fd\u53ef\u4ee5\u5ba3\u6230\uff0c\u6700\u591a\u6301\u6709 7 \u5ea7\uff0c\u6253\u4e0b\u4f86\u7684\u57ce\u6703\u4e00\u76f4\u7559\u8457\u3002\u6301\u6709\u8d8a\u591a\u57ce\uff0c\u653b\u57ce\u8d8a\u96e3\u30023 \u5ea7\u4ee5\u4e0a\u6bcf\u5c0f\u6642\u6709\u6536\u6210\uff1b\u6301\u6709 2 \u5ea7\u4ee5\u4e0a\u6703\u6709\u8840\u76df\u5c0d\u4f60\u5ba3\u6230\u3002';
        }
      } catch (e) {}
      return r;
    };
  }

  
  
  
  var trkNm = '';
  var renameText = function (div) {
    if (!trkNm || !div || !document.createTreeWalker) return;
    var w = document.createTreeWalker(div, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) if (n.nodeValue.indexOf('\u5967\u8c9d\u52d2') >= 0) n.nodeValue = n.nodeValue.replace(/\u5967\u8c9d\u52d2/g, trkNm);
  };
  if (typeof window.renderObelNPC === 'function') {
    var oRO = window.renderObelNPC;
    window.renderObelNPC = function (div) { var r = oRO.apply(this, arguments); try { renameText(div); } catch (e) {} return r; };
  }
  if (typeof window.interactNPC === 'function') {
    var oNpcTrk = window.interactNPC;
    window.interactNPC = function (npcId) {
      trkNm = '';
      try { if (/^npc_track_/.test(String(npcId))) Object.keys(DB.towns).some(function (t) { return (DB.towns[t].npcs || []).some(function (x) { if (x.id === npcId) { trkNm = x.n; return true; } return false; }); }); } catch (e) {}
      var r = oNpcTrk.apply(this, arguments);
      try { if (/^npc_track_/.test(String(npcId)) && typeof renderObelNPC === 'function') { var div = document.getElementById('interaction-content'); if (div) renderObelNPC(div); } } catch (e) {}
      return r;
    };
  }
  
  var unifyTitle = function () { if (!unified()) return ''; return data().allWarDone ? '\u7d71\u4e00\u5929\u4e0b' : '\u7d71\u4e00\u5929\u4e0b \u8085\u6e05\u53cd\u8cca\u4e2d'; };

  
  var CLAN_MAX = 20;
  try {
    var EXTRA_COST = [1500000, 4500000, 7500000, 10500000, 13500000, 16500000, 19500000, 22500000, 25500000, 28500000];   
    while (CLAN_LEVEL_COSTS.length < CLAN_MAX - 1) CLAN_LEVEL_COSTS.push(EXTRA_COST[CLAN_LEVEL_COSTS.length - 9] || 1000000);
    while (CLAN_BUFF_BY_LEVEL.length <= CLAN_MAX) CLAN_BUFF_BY_LEVEL.push(Object.assign({}, CLAN_BUFF_BY_LEVEL[10]));
  } catch (e) {}
  window.clanLevelInfo = function (xp) {
    xp = Math.max(0, Math.floor(Number(xp) || 0));
    var level = 1, spent = 0;
    for (var i = 0; i < CLAN_MAX - 1; i++) { if (xp - spent < CLAN_LEVEL_COSTS[i]) break; spent += CLAN_LEVEL_COSTS[i]; level++; }
    return { level: level, current: Math.max(0, xp - spent), next: level >= CLAN_MAX ? 0 : CLAN_LEVEL_COSTS[level - 1], total: xp };
  };
  var cache = { at: -1e9, lv: 1, k: 1 };
  var fresh = function () {   
    var now = Date.now(); if (now - cache.at < 1000) return cache;
    cache.at = now;
    try { var st = _clanPeekState(); cache.lv = st ? window.clanLevelInfo(st.xp).level : 1; } catch (e) { cache.lv = 1; }
    try { cache.k = Math.max(1, held().length); } catch (e) { cache.k = 1; }
    return cache;
  };
  var BUFF_KEYS = ['hp', 'mp', 'extraDmg', 'extraHit', 'mr', 'magicDmg', 'hpR', 'mpR', 'ac'];
  var scaleBuff = function (b) {
    if (!b) return b;
    var c = fresh(), o = Object.assign({}, b), n = Math.max(1, c.lv);   
    BUFF_KEYS.forEach(function (key) { if (typeof o[key] === 'number') o[key] *= c.k; });
    o.allStat = n; o.res4 = n * 5; o.castleMult = c.k;
    return o;
  };
  if (typeof window.getClanBuffStats === 'function') {
    var oCB = window.getClanBuffStats;
    window.getClanBuffStats = function (p) { var b = oCB.apply(this, arguments); return b ? scaleBuff(b) : b; };
  }
  
  
  
  var mercClan = function () {
    var o = window.getClanBuffStats; if (typeof o !== 'function' || o.__afkMercClan) return;
    var lead = null, leadKey = 'null', pend = false;
    var f = function (p) {
      var r = o.apply(this, arguments), ally = false;
      try { ally = typeof _recomputingAlly !== 'undefined' && !!_recomputingAlly; } catch (e) {}
      if (ally) return r || (lead ? Object.assign({}, lead) : r);
      try {
        if (typeof player !== 'undefined' && player && (!p || p === player)) {
          var k = r ? JSON.stringify(r) : 'null';
          lead = r ? Object.assign({}, r) : null;
          if (k !== leadKey) {
            leadKey = k;
            if (!pend && Array.isArray(player.allies) && player.allies.length) {
              pend = true;
              setTimeout(function () { pend = false; try { (player.allies || []).forEach(function (a) { if (a && typeof _allyLevelRecompute === 'function') _allyLevelRecompute(a); }); } catch (e) {} }, 0);
            }
          }
        }
      } catch (e) {}
      return r;
    };
    f.__afkMercClan = true; Object.keys(o).forEach(function (k) { if (!(k in f)) f[k] = o[k]; });
    window.getClanBuffStats = f;
  };
  window.addEventListener('load', function () { setTimeout(mercClan, 120); });
  
  var oBoost = window.__afkAttrBoost;
  window.__afkAttrBoost = function (p, d) {
    try {
      var b = (typeof window.getClanBuffStats === 'function') ? window.getClanBuffStats(p) : null;
      if (b && (b.allStat || b.res4)) {
        var s = b.allStat || 0; d.str += s; d.dex += s; d.con += s; d.int += s; d.wis += s; d.cha += s;
        var r = b.res4 || 0; d.resFire += r; d.resWater += r; d.resEarth += r; d.resWind += r;
      }
    } catch (e) {}
    if (typeof oBoost === 'function') return oBoost.apply(this, arguments);
  };
  if (typeof window._clanBuffText === 'function') {
    var oBT = window._clanBuffText;
    window._clanBuffText = function (buff) {
      if (!buff) return oBT.apply(this, arguments);
      var b = buff.castleMult ? buff : scaleBuff(buff), t = oBT.call(this, b);
      if (b.allStat) t += '\u3001\u5168\u5c6c\u6027 +' + b.allStat + '\u3001\u706b\u6c34\u98a8\u5730\u6297\u6027 +' + b.res4;
      if (b.castleMult > 1) t += '<div class="text-xs text-amber-300 mt-1">\ud83c\udff0 \u6301\u6709 ' + b.castleMult + ' \u5ea7\u57ce\u5821\uff1aBuff \u6578\u503c ×' + b.castleMult + '</div>';
      return t;
    };
  }
  if (typeof window.renderClanTab === 'function') {
    var oCT = window.renderClanTab;
    window.renderClanTab = function () {
      var r = oCT.apply(this, arguments);
      try {
        var div = document.getElementById('tab-clan'); if (!div) return r;
        var st = _clanReadState(), li = st ? window.clanLevelInfo(st.xp) : null;
        if (li) div.querySelectorAll('.text-cyan-200.font-bold').forEach(function (el) {
          if (!/^\u8840\u76df Lv\./.test(el.textContent)) return;
          el.textContent = '\u8840\u76df Lv.' + li.level + '\uff0f' + CLAN_MAX;
          var x = el.nextElementSibling; if (x) x.textContent = '\u7d93\u9a57 ' + (li.level >= CLAN_MAX ? st.xp.toLocaleString() + '\uff08\u6700\u9ad8\u7b49\u7d1a\uff09' : li.current.toLocaleString() + ' / ' + li.next.toLocaleString());
        });
        var title = unifyTitle(), h = held();
        div.querySelectorAll('.text-sm.text-slate-400.mt-1').forEach(function (el) {
          if (el.textContent.indexOf('\u57ce\u5821\uff1a') < 0) return;
          
          var names = h.map(function (c) { return SIEGE_CITY[c] ? SIEGE_CITY[c].name : c; });
          var short = !h.length ? '' : (title ? '\u7d71\u4e00' : (h.length === 1 ? names[0] : h.length + '\u57ce'));
          var tip = h.length ? ('\u8840\u76df\u6301\u6709 ' + h.length + ' \u5ea7\u57ce\u5821' + (title ? '\uff08' + title + '\uff09' : '') + '\uff1a' + names.join('\u3001')) : '';
          var txt = short ? '<span class="' + (title ? 'text-yellow-300 font-bold' : 'text-amber-200 font-bold') + '" style="white-space:nowrap" title="' + tip + '">' + short + '</span>' : '';
          if (txt) el.innerHTML = el.innerHTML.replace(/\u57ce\u5821\uff1a[\s\S]*$/, '\u57ce\u5821\uff1a' + txt);
        });
      } catch (e) {}
      return r;
    };
  }

  
  var homeCity = function () {
    var h = held(), d = data(); if (!h.length) return null;
    if (d.home && h.indexOf(d.home) >= 0) return d.home;
    var main = null; try { main = castleOwnerCity(); } catch (e) {}
    return main && h.indexOf(main) >= 0 ? main : h[0];
  };
  var setHome = function (city) {
    var d = data(); if (held().indexOf(city) < 0) return false;
    d.home = city; save(d); titleCache.at = -1e9;
    sys('<span class="text-amber-200">\u5730\u5716\u9078\u55ae\u7684\u81ea\u9078\u57ce\u5821\u5df2\u8a2d\u70ba' + (SIEGE_CITY[city] ? SIEGE_CITY[city].castleName : city) + '\u3002</span>');
    return true;
  };
  
  var badgeCache = { at: -1e9, n: 0 };   
  window.__afkCastleBadge = function () {
    var p = P(); if (!p) return ''; var now = Date.now();
    if (now - badgeCache.at > 1000) { badgeCache.at = now; try { badgeCache.n = held().length; } catch (e) { badgeCache.n = 0; } }
    var n = badgeCache.n; if (!n) return '';
    if (n >= 7) return '\u7d71\u4e00';
    return n + '\u57ce' + (p.cls === 'royal' ? '\u4e3b' : '');
  };
  var titleCache = { at: -1e9, t: '' };
  window.__afkCastleBadgeTitle = function () {
    var now = Date.now(); if (now - titleCache.at < 1000) return titleCache.t;
    titleCache.at = now; titleCache.t = badgeTitle(); return titleCache.t;
  };
  var badgeTitle = function () {
    var h = held(); if (!h.length) return '';
    var names = h.map(function (c) { return SIEGE_CITY[c] ? SIEGE_CITY[c].name : c; }).join('\u3001'), hc = homeCity();
    return '\u8840\u76df\u6301\u6709 ' + h.length + ' \u5ea7\u57ce\u5821' + (h.length >= 7 ? '\uff08' + unifyTitle() + '\uff09' : '') + '\uff1a' + names + '\u3002\u81ea\u9078\u57ce\u5821\uff1a' + (SIEGE_CITY[hc] ? SIEGE_CITY[hc].castleName : '') + '\u3002\u5168\u5546\u5e97 8 \u6298\u3001\u958b\u653e\u57ce\u5821';
  };


  
  
  
  
  
  
  
  var WAVE_SIZE = 5, SIEGE_STEP = 0.10;
  var siegeHeld = function () { try { return held().length; } catch (e) { return 0; } };
  var wavePlan = function (n) { n = n == null ? siegeHeld() : n; return { gate: n >= 1 ? WAVE_SIZE : 0, enter: n >= 3 ? WAVE_SIZE : 0, tower: n >= 5 ? WAVE_SIZE : 0 }; };
  var waveNeed = function () { var w = wavePlan(); return w.gate + w.enter + w.tower; };
  var curSiege = function () { var p = P(); return p && p.siege && p.siege.active ? p.siege : null; };
  var areaNow = function () { try { var s = curSiege(), c = s && SIEGE_CITY[s.city]; if (!c || !mapState) return null; return mapState.current === c.outer ? 'outer' : mapState.current === c.inner ? 'inner' : null; } catch (e) { return null; } };
  var outerNow = function () { return areaNow() === 'outer'; };
  var sieged = function () { try { return typeof isSiegeArea === 'function' && isSiegeArea(mapState.current); } catch (e) { return false; } };
  var isBuilding = function (m) { return !!(m && m.siegeEnemy && m.boss && (m.race === '\u5efa\u7bc9' || m.noAttack)); };   
  var towerUp = function () { try { return (mapState.mobs || []).some(function (m) { return m && !m._dead && isBuilding(m); }); } catch (e) { return false; } };
  var stageOf = function (s) {   
    var a = areaNow(); if (!s || !s._afkWave) return null;
    var w = s._afkWave;
    if (a === 'outer' && !s.gateKilled && w.gateKills < w.gate) return 'gate';
    if (a === 'inner' && !towerUp() && w.enterKills < w.enter) return 'enter';
    if (a === 'inner' && towerUp() && w.towerKills < w.tower) return 'tower';
    return null;
  };
  var STAGE_N = { gate: '\u9580\u53e3', enter: '\u5167\u57ce\u5165\u53e3', tower: '\u5b88\u8b77\u5854\u524d' };
  if (typeof window.startSiege === 'function') {
    var oStart2 = window.startSiege;
    window.startSiege = function (faction, city) {
      var r = oStart2.apply(this, arguments);
      try { var s = curSiege(); if (s && !s._afkWave) { var w = wavePlan(); s._afkWave = { gate: w.gate, enter: w.enter, tower: w.tower, gateKills: 0, enterKills: 0, towerKills: 0 }; s._afkNeed = waveNeed(); s._afkKills = 0; s._afkMult = 1 + SIEGE_STEP * siegeHeld();
        var waves = (w.gate ? 1 : 0) + (w.enter ? 1 : 0) + (w.tower ? 1 : 0);
        if (waves) sys('<span class="text-red-300 font-bold">\u4f60\u7684\u8840\u76df\u5df2\u6301\u6709 ' + siegeHeld() + ' \u5ea7\u57ce\uff0c\u5404\u65b9\u52e2\u529b\u806f\u624b\u5b88\u57ce\uff1a\u591a ' + waves + ' \u6ce2\u5b88\u8ecd\uff08\u6bcf\u6ce2 ' + WAVE_SIZE + ' \u540d\uff1a' + [w.gate ? '\u9580\u53e3' : '', w.enter ? '\u9032\u5167\u57ce' : '', w.tower ? '\u6436\u5854' : ''].filter(Boolean).join('\u3001') + '\uff0c\u6253\u5b8c\u624d\u56de\u5230\u539f\u672c\u7684\u57ce\u9580\uff0f\u5b88\u8b77\u5854\u51fa\u73fe\u898f\u5247\uff09\uff1b\u5b88\u8ecd\u50b7\u5bb3\u3001\u547d\u4e2d +' + Math.round(SIEGE_STEP * siegeHeld() * 100) + '%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + Math.min(70, Math.round(SIEGE_STEP * siegeHeld() * 100)) + '%\u3002</span>'); } } catch (e) {}
      return r;
    };
  }
  if (typeof window.spawnMob === 'function') {
    var oSpawnS = window.spawnMob;
    window.spawnMob = function (idx) {
      var s = curSiege(), st = stageOf(s), block = st === 'gate' || st === 'enter';   
      if (block) { try { mapState.suppressSiegeBoss = true; mapState.forceBoss = false; } catch (e) {} }
      var r = oSpawnS.apply(this, arguments);
      try {
        if (block === false && s && st == null && areaNow() === 'inner' && s._afkWave && s._afkWave.enterKills >= s._afkWave.enter && mapState.suppressSiegeBoss && !towerUp()) mapState.suppressSiegeBoss = false;
        var m = mapState.mobs[idx];
        if (s && m && m.siegeEnemy && !m._afkSiegeX && sieged()) {
          m._afkSiegeX = true;
          try { siegeDefenderScale(m); } catch (e) {}
          var k = s._afkMult || 1, red = Math.min(0.7, k - 1);
          if (k > 1) {
            if (Array.isArray(m.dmg)) m.dmg = [m.dmg[0], Math.max(1, Math.round(m.dmg[1] * k))];
            m.db = Math.round((Number(m.db) || 0) * k);
            m.hit = Math.round((Number(m.hit) || 0) * k) + (m.hit ? 0 : Math.round(10 * (k - 1)));
            m.hp = Math.round((m.hp || 1) / (1 - red)); m.curHp = Math.round((m.curHp || m.hp) / (1 - red));
          }
        }
      } catch (e) {}
      return r;
    };
  }
  
  
  
  
  
  
  var SIEGE_PANEL = { r: 1.5, gate: 600, tower: 800 };
  
  var partyF = function () { var p = P(); var n = 1 + ((p && p.allies) || []).filter(function (a) { return a && !a._downed; }).length; return Math.max(0.125, Math.min(2, n / 8)); };
  if (typeof window.applySiegeEnemyScaling === 'function') {
    var oSiegeScale = window.applySiegeEnemyScaling;
    window.applySiegeEnemyScaling = function (mob) {
      var r = oSiegeScale.apply(this, arguments);
      try {
        var p = P(), pn = panelOf(); if (!mob || !p || !pn || p.classicMode) return r;
        var sg = mob.siege || {};
        if (sg.fixed) {
          var k = mob.race === '\u5efa\u7bc9' && /\u5b88\u8b77\u5854/.test(String(mob.n || '')) ? SIEGE_PANEL.tower : SIEGE_PANEL.gate;
          var hp = Math.round(pn.hp * k * partyF()); if (hp > (mob.hp || 0)) { mob.hp = hp; mob.curHp = hp; }
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('applySiegeEnemyScaling = window.applySiegeEnemyScaling'); } catch (e) {}
  }
  
  var siegeDefenderScale = function (mob) {
    var p = P(), pn = panelOf(); if (!mob || !p || !pn || p.classicMode || isBuilding(mob) || mob.race === '\u5efa\u7bc9') return;
    var rr = SIEGE_PANEL.r, e = Math.max(1, Math.round(pn.hit * 2 * rr));
    mob.hp = mob.curHp = Math.max(mob.hp || 1, Math.round(pn.hp * 2 * rr * partyF()));
    mob.dmg = [1, Math.max(1, Math.round(e * 0.4))]; mob.db = Math.max(Number(mob.db) || 0, Math.round(e * 0.8));
    mob.ac = Math.min(Number(mob.ac) || 0, Math.round(pn.ac * 2 * rr));
    mob.mr = Math.max(Number(mob.mr) || 0, Math.round(pn.mr * 2 * rr));
    mob.hit = Math.max(Number(mob.hit) || 0, Math.round(pn.acc * 2 * rr));
    mob._afkSiegePanel = true;
  };
  window.__afkSiegePanel = SIEGE_PANEL;

  
  var shiftOffTower = function () {
    try {
      var cur = mapState.mobs[mapState.targetIdx];
      if (!cur || !isBuilding(cur) || stageOf(curSiege()) !== 'tower') return;
      var j = -1, born = Infinity;
      mapState.mobs.forEach(function (m, i) { if (m && !m._dead && m.curHp > 0 && !isBuilding(m) && (m._born || 0) < born) { born = m._born || 0; j = i; } });
      if (j >= 0) mapState.targetIdx = j;
    } catch (e) {}
  };
  if (typeof window.getTarget === 'function') {
    var oTgt = window.getTarget;
    window.getTarget = function () { shiftOffTower(); var t = oTgt.apply(this, arguments); if (t && isBuilding(t) && stageOf(curSiege()) === 'tower') { shiftOffTower(); t = oTgt.apply(this, arguments); } return t; };
  }
  if (typeof window.killMob === 'function') {
    var oKillS = window.killMob;
    window.killMob = function (idx) {
      var m = mapState.mobs[idx], s = curSiege(), st = stageOf(s);
      
      if (st === 'tower' && m && !m._dead && isBuilding(m)) {
        var left = s._afkWave.tower - s._afkWave.towerKills;
        m.curHp = Math.max(1, Math.floor((m.hp || 1) * 0.05));
        shiftOffTower();
        if (!s._afkTowerMsgAt || (S().ticks || 0) - s._afkTowerMsgAt > 50) { s._afkTowerMsgAt = S().ticks || 0; sys('<span class="text-amber-300">\u8b77\u5854\u5b88\u8ecd\u62da\u6b7b\u64cb\u5728\u5854\u524d\u2014\u2014\u518d\u64ca\u9000 ' + left + ' \u540d\u624d\u80fd\u653b\u4e0b\u5b88\u8b77\u5854\uff01</span>'); }
        return;
      }
      var cnt = !!(st && m && !m._dead && m.siegeEnemy && !isBuilding(m));
      var r = oKillS.apply(this, arguments);
      try {
        if (cnt && m._dead) {
          var w = s._afkWave, key = st + 'Kills'; w[key] = (w[key] || 0) + 1; s._afkKills = w.gateKills + w.enterKills + w.towerKills;
          if (w[key] >= w[st]) {
            sys('<span class="text-amber-300">\u64ca\u9000' + STAGE_N[st] + '\u7684\u5b88\u8ecd\u3002' + (st === 'gate' ? '\u57ce\u9580\u96a8\u6642\u6703\u51fa\u73fe\u3002' : st === 'enter' ? '\u5b88\u8b77\u5854\u96a8\u6642\u6703\u73fe\u8eab\u3002' : '<b>\u5b88\u8b77\u5854\u5931\u53bb\u4e86\u5b88\u8b77\uff0c\u73fe\u5728\u53ef\u4ee5\u653b\u4e0b\u4e86\uff01</b>') + '</span>');
            if (st !== 'tower') { try { mapState.suppressSiegeBoss = false; mapState.forceBoss = false; } catch (e) {} }   
          }
        }
      } catch (e) {}
      return r;
    };
  }
  var dayKey = function (t) { var d = new Date((t || Date.now()) + 8 * 3600000); return d.getUTCFullYear() + '-' + (d.getUTCMonth() + 1) + '-' + d.getUTCDate(); };
  var dayNum = function (t) { return Math.floor(((t || Date.now()) + 8 * 3600000) / 86400000); };
  
  
  
  var repairMain = function () {
    var p = P(); if (!p || p.classicMode || typeof clanGetModeInfo !== 'function') return false;
    var info = clanGetModeInfo(p); if (!info || info.castle) return false;
    var d = data(); if (!d.castles || !d.castles.length) return false;
    var c = d.home && d.castles.indexOf(d.home) >= 0 ? d.home : d.castles[0];
    var r = null; try { r = window.clanSetCastle(c); } catch (e) {}
    if (r && r.ok) { try { rememberCastleOwnerCity(c); } catch (e) {} try { castleOwnerCity(true); } catch (e) {} titleCache.at = -1e9; badgeCache.at = -1e9; return true; }
    return false;
  };
  var oTick2 = window.tick;
  window.tick = function () {
    var t0 = S().ticks;
    try { return oTick2.apply(this, arguments); }
    finally { var t = S().ticks; if (t !== t0 && t % 100 === 50) { try { repairMain(); } catch (e) {} } }
  };
  
  var asc5 = function (it) { try { var m = /~a(\d)/.exec(String(it && it.id || '')); return !!(m && +m[1] >= 5); } catch (e) { return false; } };
  if (typeof window.pvpChaoticDeathItemLoss === 'function') {
    var oLoss = window.pvpChaoticDeathItemLoss;
    window.pvpChaoticDeathItemLoss = function () {
      var p = P(), guard = []; 
      try {
        if (p && (unified() || data().everUnified)) {
          Object.keys(p.eq || {}).forEach(function (k) { var it = p.eq[k]; if (it && asc5(it) && !it.lock) { it.lock = true; guard.push(it); } });
          (p.inv || []).forEach(function (it) { if (it && asc5(it) && !it.lock) { it.lock = true; guard.push(it); } });
        }
        return oLoss.apply(this, arguments);
      } finally { guard.forEach(function (it) { delete it.lock; }); }
    };
  }
  window.__afkSiegeRules = { waveNeed: waveNeed, wavePlan: wavePlan, stageOf: stageOf, dayNum: dayNum, asc5: asc5 };

  
  var TERR = { kent: ['kent', 'silverknight', 'gludin', 'talkingisland'], windwood: ['windwood', 'fairyforest'], heine: ['heine'], giran: ['giran'],
    orc_fortress: ['burningwillow'], dwarf_castle: ['witon'], aden: ['aden', 'oren'] };
  var TERR_RATE = 0.8;
  var terrCity = function (town) {
    var reg = null; try { reg = typeof mapRegionOf === 'function' ? mapRegionOf(town || (mapState && mapState.current)) : null; } catch (e) {}
    if (!reg) return null; var h = held();
    for (var c in TERR) if (h.indexOf(c) >= 0 && TERR[c].indexOf(reg) >= 0) return c;
    return null;
  };
  var discountable = function (d) {
    if (!d) return false; var n = String(d.n || '');
    if (d.type === 'pot' || d.type === 'scroll' || /\u5377\u8ef8|\u6372\u8ef8/.test(n)) return true;
    return d.ttmiBuffFamily === 'food' || /\u6599\u7406|\u9905\u4e7e|\u9eb5\u5305|\u86cb\u7cd5|\u6e6f|\u8089|\u9b5a|\u6c34\u679c|\u679c\u6c41/.test(n) && d.type !== 'wpn' && d.type !== 'arm' && d.type !== 'acc';
  };
  var priceCtx = null;
  if (typeof window.shopPrice === 'function') {
    var oSP = window.shopPrice;
    window.shopPrice = function (base) {
      var v = oSP.apply(this, arguments);
      try { if (priceCtx && discountable(priceCtx) && terrCity()) v = Math.floor(v * TERR_RATE); } catch (e) {}
      return v;
    };
  }
  if (typeof window.buyItem === 'function') {
    var oBuyT = window.buyItem;
    window.buyItem = function (id) { var sv = priceCtx; priceCtx = DB.items[id] || null; try { return oBuyT.apply(this, arguments); } finally { priceCtx = sv; } };
  }
  if (typeof window.renderShopItems === 'function' && typeof window.getIconUrl === 'function') {
    var oRSI = window.renderShopItems, oIcon = window.getIconUrl, rendering = false;
    window.getIconUrl = function (d) { if (rendering) priceCtx = d || null; return oIcon.apply(this, arguments); };   
    window.renderShopItems = function () {
      rendering = true; var sv = priceCtx;
      try { var r = oRSI.apply(this, arguments); } finally { rendering = false; priceCtx = sv; }
      try {
        var c = terrCity(), list = document.getElementById('shop-items-list');
        if (c && list && !list.querySelector('.afk-terr-note')) { var n = document.createElement('div'); n.className = 'afk-terr-note text-amber-300 text-sm mb-2'; n.textContent = '\ud83c\udff0 \u9019\u88e1\u662f\u4f60\u6301\u6709\u7684' + (SIEGE_CITY[c] ? SIEGE_CITY[c].name : c) + '\u9818\u5730\uff1a\u85e5\u6c34\u3001\u5377\u8ef8\u3001\u98df\u7269\u518d\u6253 8 \u6298\uff08\u5df2\u7b97\u9032\u50f9\u683c\uff09\u3002'; list.insertBefore(n, list.firstChild); }
      } catch (e) {}
      return r;
    };
  }
  window.__afkCastleWar = { repairMain: repairMain, forced: forced, forcedTick: forcedTick, forcedScale: forcedScale, homeCity: homeCity, setHome: setHome, unifyTitle: unifyTitle, held: held, data: data, save: save, syncWar: syncWar, tierOf: tierOf, groupSize: groupSize, payIncome: payIncome, shadowScale: shadowScale, NEW: NEW, need: need, unified: unified,
    _setCall: function (c) { call = c; }, fillCall: fillCall };
  console.log('[AFK-castlewar] \u5df2\u555f\u7528\uff1a\u4e03\u57ce\u653b\u57ce\u3001\u57ce\u5821\u6536\u6210\u3001\u5ba3\u6230\u8207\u7d71\u4e00\u5929\u4e0b');
})();

}catch(e){try{console.error("[pack] afk-castlewar.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (typeof CASTLE_GUARD_BOOK === 'undefined' || typeof window.castleGuardSync !== 'function' || typeof window.guardDerive !== 'function') { console.warn('[AFK-castle-guards] \u627e\u4e0d\u5230\u57ce\u5821\u8b77\u885b\u7cfb\u7d71\uff0c\u7565\u904e'); return; }

  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var CW = function () { return window.__afkCastleWar || null; };
  var held = function () {
    try { var c = CW(); if (c && c.held) return c.held(); } catch (e) {}
    var m = null; try { m = clanGetCastleCity(P()); } catch (e) {}
    return m ? [m] : [];
  };
  var unified = function () { return held().length >= 7; };
  var ELITE_MAX = 8, FUSE_N = 3;   
  var CAP = { mr: 1000, ac: -200, acFused: -200, eva: 0.80, res: 0.90 };
  var BASE_KEYS = ['kent', 'windwood', 'heine', 'giran', 'orc_fortress', 'dwarf_castle', 'aden'];

  
  var orig = { kent: 1, windwood: 1, heine: 1 };
  CASTLE_GUARD_BOOK.kent.gfx = '\u85cd\u8272\u9bca\u9b5a'; CASTLE_GUARD_BOOK.windwood.gfx = '\u66b4\u98a8\u4e4b\u5203'; CASTLE_GUARD_BOOK.heine.gfx = '\u6bd2\u86c7\u4e4b\u7259';
  CASTLE_GUARD_BOOK.kent.captain = '\u80af\u7279\u5b88\u885b\u968a\u9577'; CASTLE_GUARD_BOOK.windwood.captain = '\u98a8\u6728\u50ad\u5175\u968a\u9577'; CASTLE_GUARD_BOOK.heine.captain = '\u6d77\u97f3\u795e\u5b98\u968a\u9577'; CASTLE_GUARD_BOOK.heine.d = '\u6d77\u97f3\u795e\u5b98\u968a\u9577\u9ebe\u4e0b\u7684\u6bd2\u86c7\u4e4b\u7259\u90e8\u968a\uff1a\u653b\u5b88\u5747\u8861\uff08\u9b54\u6cd5\u9632\u79a6\u8207\u8ff4\u907f\u517c\u5177\uff09\uff0c\u795e\u5b98\u51fa\u8eab\uff0c\u6230\u9b25\u4e2d\u6bcf 5 \u79d2\u66ff HP \u6700\u4f4e\u7684\u968a\u53cb\u65bd\u653e\u6cbb\u7652\uff08\u6700\u5927 HP 8%\uff09\u3002';
  Object.assign(CASTLE_GUARD_BOOK, {
    giran: { form: '\u9ec3\u91d1\u4e4b\u9df9', gfx: '\u9ec3\u91d1\u9f8d', city: 'giran', label: '\u5947\u5ca9', captain: '\u5947\u5ca9\u9a0e\u58eb\u5718\u9577',
      hpPerLv: 11, dpsRatio: 0.65, aspdSec: 0.6, hitBonus: 36, acBase: -12, acLvDiv: 4, mrBase: 20, mrLvDiv: 3, aggroWeight: 3, threat: 2,
      d: '\u5947\u5ca9\u9a0e\u58eb\u5718\u9577\u9ebe\u4e0b\u7684\u9ec3\u91d1\u4e4b\u9df9\uff1a\u632f\u7ffc\u63a0\u904e\u6230\u5834\u7684\u6e38\u64ca\u624b\uff0c\u51fa\u624b\u7cbe\u6e96\u3001\u547d\u4e2d\u6700\u9ad8\u3002' },
    orc_fortress: { form: '\u5996\u9b54\u50ad\u5175', gfx: '\u5996\u9b54\u5de1\u5b88', city: 'orc_fortress', label: '\u5996\u9b54\u5821', captain: '\u5996\u9b54\u5821\u7763\u8ecd',
      hpPerLv: 18, dpsRatio: 0.45, aspdSec: 1.1, hitBonus: 28, acBase: -8, acLvDiv: 4, mrBase: 10, mrLvDiv: 5, aggroWeight: 6, threat: 6,
      d: '\u5996\u9b54\u5821\u7763\u8ecd\u4ee5\u91d1\u5e63\u8cb7\u4f86\u7684\u5996\u9b54\u50ad\u5175\uff1a\u76ae\u7cd9\u8089\u539a\u3001\u6700\u6703\u5438\u5f15\u4ec7\u6068\u7684\u8089\u76fe\u3002' },
    dwarf_castle: { form: '\u9435\u65a7\u8b77\u885b', gfx: '\u5de8\u5927\u725b\u4eba', city: 'dwarf_castle', label: '\u4f8f\u5112\u57ce', captain: '\u4f8f\u5112\u57ce\u9435\u885b\u9577',
      hpPerLv: 15, dpsRatio: 0.55, aspdSec: 0.9, hitBonus: 30, acBase: -18, acLvDiv: 3, mrBase: 12, mrLvDiv: 4, aggroWeight: 5, threat: 4,
      d: '\u4f8f\u5112\u57ce\u9435\u885b\u9577\u89aa\u624b\u935b\u9020\u91cd\u7532\u7684\u9435\u65a7\u8b77\u885b\uff1aAC \u6700\u786c\u7684\u91cd\u88dd\u524d\u6392\u3002' },
    aden: { form: '\u4e9e\u4e01\u767d\u864e\u885b', gfx: '\u771f\u2027\u864e\u7537', city: 'aden', label: '\u4e9e\u4e01', captain: '\u4e9e\u4e01\u7981\u885b\u9577',
      hpPerLv: 14, dpsRatio: 0.65, aspdSec: 0.8, hitBonus: 34, acBase: -14, acLvDiv: 4, mrBase: 25, mrLvDiv: 3, aggroWeight: 4, threat: 3,
      d: '\u4e9e\u4e01\u7981\u885b\u9577\u8c62\u990a\u7684\u767d\u864e\u885b\uff1a\u738b\u90fd\u7684\u7cbe\u92b3\uff0c\u653b\u5b88\u8207\u9b54\u9632\u90fd\u5c6c\u4e0a\u4e58\u3002' },
    aden_elite: { form: '\u8056\u5341\u5b57\u8fd1\u885b', gfx: '\u6bd2\u86c7\u4e4b\u7259', city: 'aden_elite', home: 'aden', label: '\u4e9e\u4e01', captain: '\u4e9e\u4e01\u7981\u885b\u9577', elite: true,
      hpPerLv: 0, dpsRatio: 0, aspdSec: 0.5, hitBonus: 0, acBase: 0, acLvDiv: 4, mrBase: 0, mrLvDiv: 4, aggroWeight: 6, threat: 6,
      d: '\u4e03\u57ce\u65d7\u5e5f\u540c\u6642\u5347\u8d77\u4e4b\u65e5\uff0c\u4e9e\u4e01\u738b\u5ea7\u4e0b\u7684\u8056\u5341\u5b57\u8fd1\u885b\u624d\u80af\u5411\u4e00\u4f4d\u541b\u4e3b\u5c48\u819d\u3002\u4e03\u652f\u90e8\u968a\u7684\u6b66\u85dd\u96c6\u65bc\u4e00\u8eab\u3002' },
    aden_fused: { form: '\u8056\u5341\u5b57\u7981\u885b\u8ecd', gfx: '\u6bd2\u86c7\u4e4b\u7259', city: 'aden_elite', home: 'aden', label: '\u4e9e\u4e01', captain: '\u4e9e\u4e01\u7981\u885b\u9577', elite: true, fused: true,
      hpPerLv: 0, dpsRatio: 0, aspdSec: 0.5, hitBonus: 0, acBase: 0, acLvDiv: 4, mrBase: 0, mrLvDiv: 4, aggroWeight: 10, threat: 10,
      d: '\u4e09\u540d\u8fd1\u885b\u4ee5\u8056\u5341\u5b57\u4e4b\u8a93\u5408\u70ba\u4e00\u9ad4\u2014\u2014\u4e03\u57ce\u7684\u6b66\u85dd\u518d\u758a\u4e09\u91cd\uff0c\u6210\u70ba\u8056\u5341\u5b57\u7981\u885b\u8ecd\uff1b\u5b83\u6703\u64cb\u5728\u541b\u4e3b\u8eab\u524d\uff0c\u66ff\u4f60\u627f\u53d7\u4e00\u5207\u50b7\u5bb3\uff08\u627f\u53d7\u7684\u91cf\u52a0\u500d\uff09\uff0c\u6bcf 5 \u79d2\u4ee5\u8056\u5341\u5b57\u4e4b\u5149\u8b93\u5168\u968a\u6062\u5fa9\u6700\u5927 HP 5%\u3002' }
  });
  BASE_KEYS.forEach(function (k) { CASTLE_GUARD_BOOK.aden_elite.hpPerLv += CASTLE_GUARD_BOOK[k].hpPerLv; });
  CASTLE_GUARD_BOOK.aden_fused.hpPerLv = CASTLE_GUARD_BOOK.aden_elite.hpPerLv * FUSE_N;

  var specOfRoster = function (r) {
    if (!r) return null;
    if (r.city === 'aden_elite') return r.fused ? CASTLE_GUARD_BOOK.aden_fused : CASTLE_GUARD_BOOK.aden_elite;
    return CASTLE_GUARD_BOOK[r.city] || null;
  };
  var homeOf = function (spec) { return spec.home || spec.city; };

  
  var oDerive = window.guardDerive;
  var eliteDerive = function (lv, fused) {
    var dps = 0, ac = 0, mr = 0, dr = 0, hit = 0;
    BASE_KEYS.forEach(function (k) {
      var sp = CASTLE_GUARD_BOOK[k], d = oDerive({ form: sp.form, lv: lv });
      dps += (d.flat + (d.dice + 1) / 2) / sp.aspdSec;
      ac += d.ac; mr += d.mr; dr += d.dr; hit = Math.max(hit, d.hit);
    });
    var m = fused ? FUSE_N : 1, perHit = dps * 0.5 * m;
    var flat = Math.max(0, Math.round(perHit * 0.55)), dice = Math.max(1, Math.round((perHit - flat) * 2));
    return {
      flat: flat, dice: dice, aspd: 5, hit: hit,
      ac: Math.max(fused ? CAP.acFused : CAP.ac, ac * m), dr: dr * m, mr: Math.min(CAP.mr, mr * m),
      eva: Math.min(CAP.eva, 0.05 * m), res: Math.min(CAP.res, 0.05 * m),
      aggroWeight: fused ? 10 : 6
    };
  };
  window.guardDerive = function (g) {
    var sp = g && _guardSpecForForm(g.form);
    if (sp && sp.elite) return eliteDerive(Math.max(1, g.lv || 1), !!sp.fused);
    return oDerive.apply(this, arguments);
  };
  var hpOf = function (spec, lv) { var m = 1; try { if (typeof window.__afkGuardHpMult === 'function') m = window.__afkGuardHpMult() || 1; } catch (e) {} return Math.round(spec.hpPerLv * Math.max(1, lv) * m); };   

  
  var oCap = window.castleGuardCapacity, oCha = window.castleGuardLeaderCha;
  
  
  var chaCache = null;
  window.castleGuardLeaderCha = function () {
    var p0 = P(), key = p0 ? (currentSlot + ':' + (typeof clanModeKey === 'function' ? clanModeKey(p0) : '')) : '', now = Date.now();
    if (chaCache && chaCache.key === key && now - chaCache.t < 30000) return chaCache.v;
    var v0 = chaLive.apply(this, arguments); chaCache = { key: key, t: now, v: v0 }; return v0;
  };
  var chaLive = function () {
    var v = 0; try { v = typeof oCha === 'function' ? oCha.apply(this, arguments) : 0; } catch (e) { v = 0; }
    if (v > 0) return v;
    var p = P(); if (!p) return 0;
    return Math.max(0, Math.floor((p.d && Number(p.d.cha)) || Number(p.cha) || 0));
  };
  window.castleGuardCapacity = function () {
    return Math.max(0, Math.min(CASTLE_GUARD_MAX, Math.floor(castleGuardLeaderCha() / 15)));
  };

  
  
  var MAX_TYPES = 5;
  var hiddenCap = function (p) { try { var Ti = window.__afkTitles; return Ti && Ti.guardCount ? Math.max(0, Math.min(FUSE_N, Ti.guardCount(p || P()) || 0)) : 0; } catch (e) { return 0; } };
  var squadsOf = function (info) {   
    var out = [], q = info && info.squads || {};
    Object.keys(q).forEach(function (k) { var x = q[k]; if (x && CASTLE_GUARD_BOOK[k] && !CASTLE_GUARD_BOOK[k].elite && (x.count || 0) > 0) out.push({ key: k, count: x.count, at: x.at || 0 }); });
    return out.sort(function (a, b) { return a.at - b.at; });
  };
  var activeSquads = function () {
    var p = P(); if (!p) return [];
    var info = rosterInfo(p), h = held(), cap = castleGuardCapacity(), out = [];
    var e = info && info.elite;
    if (e && unified() && ((e.count || 0) > 0 || e.fused)) out.push(e.fused ? { spec: CASTLE_GUARD_BOOK.aden_fused, key: 'aden_fused', count: 1 } : { spec: CASTLE_GUARD_BOOK.aden_elite, key: 'aden_elite', count: Math.max(1, Math.min(FUSE_N, e.count || 0)) });
    else {
      var left = cap;
      squadsOf(info).forEach(function (x) { if (out.length < MAX_TYPES && left > 0 && h.indexOf(x.key) >= 0) { var c = Math.min(left, x.count); left -= c; out.push({ spec: CASTLE_GUARD_BOOK[x.key], key: x.key, count: c }); } });
    }
    
    var hc = hiddenCap(p), hd = info && info.hidden;
    if (hc > 0 && hd && ((hd.count || 0) > 0 || hd.fused)) {
      var add = hd.fused && hc >= FUSE_N ? { spec: CASTLE_GUARD_BOOK.aden_fused, key: 'aden_fused', count: 1 } : { spec: CASTLE_GUARD_BOOK.aden_elite, key: 'aden_elite', count: Math.max(1, Math.min(hc, hd.fused ? FUSE_N : (hd.count || 0))) };
      var same = out.find(function (x) { return x.key === add.key; });
      if (same) same.count += add.count; else out.push(add);
    }
    return out.filter(function (x) { return x.count > 0; });
  };
  window.castleGuardRosterActive = function () {
    var a = activeSquads(); if (!a.length) return null;
    return { city: a[0].spec.city, count: a.reduce(function (n, x) { return n + x.count; }, 0), multi: a.map(function (x) { return x.key + ':' + x.count; }).join(',') };
  };
  var followOf = function () { return activeSquads().reduce(function (n, x) { return n + x.count; }, 0); };
  window.castleGuardFollowCount = function () { return followOf(); };

  window.castleGuardSync = function (force) {
    var p = P(); if (!p) return;
    var want = activeSquads(), lvNow = Math.max(1, p.lv || 1), old = p.guardsV2 || [], next = [], changed = false;
    want.forEach(function (x) {
      var sp = x.spec, mine = old.filter(function (g) { return g && g.form === sp.form; });
      for (var i = 0; i < x.count; i++) {
        var g = mine[i];
        if (!g) { var mhp = hpOf(sp, lvNow); g = { uid: (sp.fused ? 'adenfu_' : (sp.elite ? 'adenel_' : '')) + uid(), form: sp.form, formGfx: sp.gfx, city: sp.city, lv: lvNow, hp: mhp, mhp: mhp, _atkCd: 5 + next.length * 3 }; changed = true; }
        g.lv = lvNow; g.formGfx = sp.gfx;
        var mx = hpOf(sp, g.lv); if (g.mhp !== mx) { var ratio = g.mhp ? g.hp / g.mhp : 1; g.mhp = mx; if (!g._downed) g.hp = Math.max(1, Math.round(mx * ratio)); }
        next.push(g);
      }
    });
    if (next.length !== old.length || next.some(function (g, i) { return g !== old[i]; })) changed = true;
    p.guardsV2 = next;
    if (changed && force) renderGuardPanel(true);
  };

  
  
  
  if (typeof window._castleOwnerApply === 'function') {
    var oOwner = window._castleOwnerApply;
    window._castleOwnerApply = function (city) {
      var p = P(), keep = p && p.guardsV2 && p.guardsV2.length && castleGuardRosterActive() ? p.guardsV2 : null;
      var r = oOwner.apply(this, arguments);
      if (keep && p && (!p.guardsV2 || !p.guardsV2.length)) p.guardsV2 = keep;
      return r;
    };
  }

  
  
  var shaken = function (g) { try { return !!(typeof window.__afkGuardShaken === 'function' && window.__afkGuardShaken(g)); } catch (e) { return false; } };   
  var coverGuard = function () {
    var p = P(); if (!p || p.dead) return null;
    var list = p.guardsV2 || [];
    for (var i = 0; i < list.length; i++) { var g = list[i]; if (g && !g._downed && (g.hp || 0) > 0 && g.form === CASTLE_GUARD_BOOK.aden_fused.form && !shaken(g)) return g; }
    return null;
  };
  
  
  
  var coverDepth = 0, coverPend = false, oKillCover = null, DRAIN_THROUGH = 0.5;
  var coverSettle = function (h0) {
    var p = P(), g = coverGuard(); if (!p || !g) return;
    var lost = Math.min(h0, p.mhp || h0) - (p.hp || 0); if (!(lost > 0)) return;   
    
    var dr = Number(window.__afkDrainHit) || 0, through = 0; window.__afkDrainHit = 0;
    if (dr > 0) { var dt = (typeof window.__afkCrossThrough === 'function' && window.__afkCrossThrough()); through = Math.min(lost, Math.ceil(dr * (dt != null && dt !== false ? dt : DRAIN_THROUGH))); lost -= through; }
    if (!(lost > 0)) { p.hp = h0 - through; return; }
    var take = lost * 2, left = 0;
    try { if (typeof window.__afkGuardCoverMult === 'function') take = Math.max(1, Math.round(take * window.__afkGuardCoverMult(g))); } catch (e) {}   
    if (take >= g.hp) {
      var undy = false; try { undy = typeof window.__afkGuardUndying === 'function' && window.__afkGuardUndying(g); } catch (e) {}
      if (undy) g.hp = 1;   
      else { left = Math.ceil((take - g.hp) / 2); g.hp = 0; try { _guardDown(g); } catch (e) { g._downed = true; g._reviveAt = Date.now() + 30000; } }
    }
    else g.hp -= take;
    p.hp = h0 - left - through;
    try { renderGuardPanel(); } catch (e) {}
  };
  var coverRun = function (o, self, args) {
    var p = P();
    if (coverDepth > 0 || !p || p.dead || !coverGuard()) return o.apply(self, args);
    var h0 = p.hp || 0, r; coverDepth++; coverPend = false; window.__afkDrainHit = 0;
    try { r = o.apply(self, args); }
    finally {
      coverDepth--;
      try { coverSettle(h0); } catch (e) {}
      if (coverPend) { coverPend = false; if ((p.hp || 0) <= 0 && !p.dead && oKillCover) oKillCover(); }
    }
    return r;
  };
  var installCover = function () {
    if (window.__afkGuardCoverOn) return; window.__afkGuardCoverOn = true;
    ['tick', 'useItem'].forEach(function (name) {
      var o = window[name]; if (typeof o !== 'function') return;
      window[name] = function () { return coverRun(o, this, arguments); };
    });
    oKillCover = window.killPlayer;
    if (typeof oKillCover === 'function') window.killPlayer = function () {
      if (coverDepth > 0 && coverGuard()) { coverPend = true; return; }
      return oKillCover.apply(this, arguments);
    };
    
    
    var lastHp = 0, oTickHp = window.tick;
    if (typeof oTickHp === 'function') window.tick = function () { var p = P(); if (p && !p.dead) lastHp = p.hp || 0; return oTickHp.apply(this, arguments); };
    var oKillSac = window.killPlayer;
    if (typeof oKillSac === 'function') window.killPlayer = function () {
      try {
        var p = P();
        if (p && !p.dead && (p.hp || 0) <= 0 && !(coverDepth > 0 && coverGuard()) && !window.__afkForceDeath) {   
          var g = (p.guardsV2 || []).filter(function (x) { return x && x.city === 'aden_elite' && !x._downed && (x.hp || 0) > 0 && !shaken(x); }).sort(function (a, b) { return (b.hp || 0) - (a.hp || 0); })[0];
          if (g) {
            g.hp = 0; g._guSac = true; try { _guardDown(g); } catch (e) { g._downed = true; g._reviveAt = Date.now() + 30000; } g._guSac = false;
            p.hp = Math.max(1, Math.min(p.mhp || 1, lastHp > 0 ? lastHp : Math.floor((p.mhp || 1) * 0.3)));
            try { logCombat('<span class="font-bold" style="color:#fcd34d">\u3010\u7981\u885b\u8ecd\u4ee3\u6b7b\u3011</span>' + g.form + ' \u64b2\u4e0a\u4f86\u66ff\u4f60\u64cb\u4e0b\u4e86\u81f4\u547d\u4e00\u64ca\uff0c\u5012\u4e86\u4e0b\u53bb\u3002', 'magic', 'summon'); } catch (e) {}
            try { renderGuardPanel(true); updateUI(); } catch (e) {}
            return;
          }
        }
      } catch (e) {}
      return oKillSac.apply(this, arguments);
    };
  };
  if (document.readyState === 'complete') setTimeout(installCover, 0); else window.addEventListener('load', function () { setTimeout(installCover, 0); });

  
  window.castleGuardsOnSiegeDeclared = function () {};

  
  var oEnemyAtk = window.enemyAttackGuard;
  if (typeof oEnemyAtk === 'function') window.enemyAttackGuard = function (mob, s) {
    try {
      var d = s && !s._downed && guardDerive(s);
      if (d && d.eva && mob && mob.curHp > 0 && Math.random() < d.eva) {
        if (typeof _mobAnimTrigger === 'function') _mobAnimTrigger(mob, 'attack');
        logCombat('<span class="' + getMobColor(mob.lv) + '">' + mob.n + '</span> \u7684\u653b\u64ca\u88ab <span class="text-amber-300">' + s.form + '</span> \u4ee5\u8056\u5341\u5b57\u76fe\u67b6\u958b\u4e86\u3002', 'miss', 'enemy');
        return;
      }
    } catch (e) {}
    return oEnemyAtk.apply(this, arguments);
  };
  var oMobMagic = window.applyMobMagicToGuard;
  if (typeof oMobMagic === 'function') window.applyMobMagicToGuard = function (mob, sk, s) {
    var d = null; try { d = s && guardDerive(s); } catch (e) {}
    if (!d || !d.res) return oMobMagic.apply(this, arguments);
    var had = Object.prototype.hasOwnProperty.call(window, 'teamDmgReduceMult'), t = window.teamDmgReduceMult;
    window.teamDmgReduceMult = function () { return (typeof t === 'function' ? t.apply(this, arguments) : 1) * (1 - d.res); };
    try { return oMobMagic.apply(this, arguments); } finally { if (had) window.teamDmgReduceMult = t; else delete window.teamDmgReduceMult; }
  };

  
  var LKEY = 'afk_castle_guards_v1';
  var modeOf = function () { try { return (typeof clanModeKey === 'function') ? clanModeKey(P()) : 'normal'; } catch (e) { return 'normal'; } };
  var localAll = function () { try { return JSON.parse(localStorage.getItem(LKEY) || '{}') || {}; } catch (e) { return {}; } };
  var clanInfo = function (p) { try { return (typeof clanGetModeInfo === 'function') ? clanGetModeInfo(p) : null; } catch (e) { return null; } };
  
  
  
  var normInfo = function (info) {
    info = info || {};
    var out = { squads: {}, elite: null, hidden: null };
    if (info.hidden && typeof info.hidden === 'object') out.hidden = { count: Math.max(0, Math.min(FUSE_N, Math.floor(info.hidden.count || 0))), fused: !!info.hidden.fused };
    if (info.squads && typeof info.squads === 'object') Object.keys(info.squads).forEach(function (k) { var x = info.squads[k]; if (x && CASTLE_GUARD_BOOK[k] && (x.count || 0) > 0) out.squads[k] = { count: Math.floor(x.count), at: x.at || 0 }; });
    if (info.elite && typeof info.elite === 'object') out.elite = { count: Math.max(0, Math.min(FUSE_N, Math.floor(info.elite.count || 0))), fused: !!info.elite.fused };
    var g = info.guards;   
    if (g && g.city) {
      if (g.city === 'aden_elite') { if (!out.elite) out.elite = { count: g.fused ? FUSE_N : Math.min(FUSE_N, g.count || 0), fused: !!g.fused }; }
      else if (CASTLE_GUARD_BOOK[g.city] && !out.squads[g.city]) out.squads[g.city] = { count: g.count || 0, at: g.hiredAt || 0 };
    }
    return out;
  };
  var rosterInfo = function (p) {
    var all = localAll(), m = modeOf();
    if (Object.prototype.hasOwnProperty.call(all, m)) return normInfo(all[m]);
    var c = clanInfo(p); return normInfo(c && c.guards ? { guards: c.guards } : null);
  };
  var writeRoster = function (fn) {
    var all = localAll(), m = modeOf(), info = JSON.parse(JSON.stringify(rosterInfo(P())));
    var r = fn(info) || {};
    if (r.commit === false) return { ok: false, error: r.error };
    all[m] = info;
    try { localStorage.setItem(LKEY, JSON.stringify(all)); } catch (e) { return { ok: false, error: '\u540d\u518a\u5beb\u5165\u5931\u6557\u3002' }; }
    return Object.assign({ ok: true }, r);
  };
  var red = function (t) { logSys('<span class="text-red-400">' + t + '</span>'); };
  var refresh = function (key) { try { saveGame(); } catch (e) {} castleGuardSync(true); try { updateUI(); } catch (e) {} var el = document.getElementById('interaction-content'); if (el && el.dataset.afkGuard) renderCastleGuard(el, key); else if (el && el.querySelector('.afk-vil') && window.__afkVillage) { try { window.__afkVillage.panel(el); } catch (e) {} } };
  var canHire = function (spec) {
    if (!held().length) { red('\u653b\u57ce\u7372\u52dd\uff08\u64c1\u6709\u57ce\u5821\uff09\u671f\u9593\u624d\u80fd\u62db\u52df\u57ce\u5821\u8b77\u885b\u3002'); return false; }
    if (held().indexOf(homeOf(spec)) < 0) { red('\u4f60\u7684\u8840\u76df\u4e26\u672a\u6301\u6709' + spec.label + '\u57ce\uff0c\u7121\u6cd5\u62db\u52df' + spec.form + '\u3002'); return false; }
    if (spec.elite && !unified()) { red('\u8056\u5341\u5b57\u8fd1\u885b\u53ea\u5411\u7d71\u4e00\u4e03\u57ce\u7684\u541b\u4e3b\u6548\u5fe0\u3002'); return false; }
    return true;
  };
  window.hireCastleGuard = function (key, n) {
    var spec = CASTLE_GUARD_BOOK[key]; var p = P();
    if (!spec || !p || spec.fused || !canHire(spec)) return;
    n = Math.max(1, n || 1);
    var info = rosterInfo(p), cost = CASTLE_GUARD_COST * n;
    if (spec.elite) {
      var e = info.elite || { count: 0, fused: false };
      if (e.fused) { red('\u8056\u5341\u5b57\u7981\u885b\u8ecd\u5df2\u7d93\u878d\u5408\uff1b\u8981\u6539\u5e36\u8fd1\u885b\u8acb\u5148\u9063\u6563\u7981\u885b\u8ecd\u3002'); return; }
      if ((e.count || 0) + n > FUSE_N) { logSys('<span class="text-amber-300">\u8056\u5341\u5b57\u8fd1\u885b\u6700\u591a\u5e36 ' + FUSE_N + ' \u540d\u3002</span>'); return; }
    } else {
      var cap = castleGuardCapacity();
      if (cap <= 0) { red('\u76df\u4e3b\u9b45\u529b\u4e0d\u8db3\uff08\u9700\u9b45\u529b 15 \u4ee5\u4e0a\u624d\u80fd\u651c\u5e36 1 \u540d\u8b77\u885b\uff09\u3002'); return; }
      var total = squadsOf(info).filter(function (x) { return held().indexOf(x.key) >= 0; }).reduce(function (t, x) { return t + x.count; }, 0);
      if (info.elite) total = 0;   
      if (!info.squads[key] && squadsOf(info).filter(function (x) { return held().indexOf(x.key) >= 0; }).length >= MAX_TYPES) { red('\u6700\u591a\u540c\u6642\u5e36 ' + MAX_TYPES + ' \u7a2e\u57ce\u5821\u8b77\u885b\uff1b\u8acb\u5148\u9063\u6563\u5176\u4e2d\u4e00\u7a2e\u3002'); return; }
      if (total + n > cap) { logSys('<span class="text-amber-300">\u57ce\u5821\u8b77\u885b\u5df2\u9054\u53ef\u651c\u5e36\u4e0a\u9650\uff08\u5168\u90e8\u5408\u8a08 ' + cap + ' \u540d\uff09\uff1b\u8acb\u5148\u9063\u6563\u4e00\u4e9b\u518d\u62db\u3002</span>'); return; }
    }
    if ((p.gold || 0) < cost) { red('\u91d1\u5e63\u4e0d\u8db3\uff0c\u62db\u52df ' + n + ' \u540d' + spec.form + '\u9700\u8981 ' + cost.toLocaleString() + ' \u91d1\u5e63\u3002'); return; }
    var res = writeRoster(function (i) {
      if (spec.elite) { i.squads = {}; i.elite = { count: ((i.elite && i.elite.count) || 0) + n, fused: false }; return { count: i.elite.count }; }
      i.elite = null;
      var x = i.squads[key] || { count: 0, at: Date.now() }; x.count += n; i.squads[key] = x; return { count: x.count };
    });
    if (!res.ok) { if (res.error) red(res.error); return; }
    p.gold -= cost;
    logSys('<span class="text-emerald-300 font-bold">' + spec.captain + '\u6d3e\u51fa\u4e86 ' + n + ' \u540d' + spec.form + '\uff08\u73fe\u6709 ' + res.count + ' \u540d·' + spec.label + '\uff09\u3002</span>\u540c\u76df\u540c\u6a21\u5f0f\u7684\u89d2\u8272\u90fd\u5c07\u7372\u5f97\u5176\u8ddf\u96a8\u3002');
    refresh(key);
  };
  
  window.fuseAdenGuards = function () {
    var spec = CASTLE_GUARD_BOOK.aden_elite, p = P();
    if (!p || !canHire(spec)) return;
    var e = rosterInfo(p).elite || { count: 0 };
    if (e.fused) { logSys('<span class="text-amber-300">\u8fd1\u885b\u65e9\u5df2\u5408\u800c\u70ba\u4e00\u3002</span>'); return; }
    var need = FUSE_N - (e.count || 0), cost = CASTLE_GUARD_COST * Math.max(0, need);
    if ((p.gold || 0) < cost) { red('\u91d1\u5e63\u4e0d\u8db3\uff0c\u88dc\u6eff ' + FUSE_N + ' \u540d\u8fd1\u885b\u9084\u9700\u8981 ' + cost.toLocaleString() + ' \u91d1\u5e63\u3002'); return; }
    var res = writeRoster(function (i) { i.squads = {}; i.elite = { count: FUSE_N, fused: true }; return {}; });
    if (!res.ok) { if (res.error) red(res.error); return; }
    p.gold -= cost;
    logSys('<span class="text-amber-300 font-bold">\u4e09\u540d\u8056\u5341\u5b57\u8fd1\u885b\u8209\u528d\u7acb\u8a93\uff0c\u8eab\u5f71\u5728\u8056\u5149\u4e2d\u91cd\u758a\u2014\u2014\u8056\u5341\u5b57\u7981\u885b\u8ecd\u8a95\u751f\u4e86\u3002\u5b83\u5c07\u4ee5\u8eab\u70ba\u76fe\uff0c\u66ff\u4f60\u627f\u53d7\u50b7\u5bb3\uff08\u627f\u53d7\u7684\u91cf ×2\uff09\u3002</span>');
    refresh('aden_elite');
  };
  window.disbandCastleGuards = function (key) {
    var all = key === '*';
    var res = writeRoster(function (i) {
      if (all) { i.squads = {}; i.elite = null; i.hidden = null; return {}; }
      if (key === 'aden_hidden') { if (!i.hidden) return { commit: false }; i.hidden = null; return {}; }
      if (key === 'aden_elite' || key === 'aden_fused') { if (!i.elite) return { commit: false }; i.elite = null; return {}; }
      if (!i.squads[key]) return { commit: false }; delete i.squads[key]; return {};
    });
    if (res.ok) logSys('<span class="text-slate-300">' + (all ? '\u8b77\u885b\u5011\u6536\u8d77\u5175\u5203\uff0c\u8fd4\u56de\u4e86\u5404\u81ea\u7684\u57ce\u5821\u3002' : (CASTLE_GUARD_BOOK[key] ? CASTLE_GUARD_BOOK[key].form : '\u8b77\u885b') + '\u6536\u8d77\u5175\u5203\uff0c\u8fd4\u56de\u4e86\u57ce\u5821\u3002') + '</span>');
    refresh(all ? 'aden_elite' : key);
  };

  
  window.hireHiddenGuard = function () {
    var p = P(), hc = hiddenCap(p); if (!p || hc <= 0) return;
    var hd = rosterInfo(p).hidden || { count: 0, fused: false };
    if (hd.fused) { logSys('<span class="text-amber-300">\u9019\u4e00\u7d44\u8fd1\u885b\u5df2\u7d93\u878d\u5408\u6210\u7981\u885b\u8ecd\u4e86\u3002</span>'); return; }
    if ((hd.count || 0) >= hc) { logSys('<span class="text-amber-300">\u7981\u885b\u9577\u53ea\u80af\u518d\u501f\u4f60 ' + hc + ' \u540d\u8fd1\u885b\u3002</span>'); return; }
    if ((p.gold || 0) < CASTLE_GUARD_COST) { red('\u91d1\u5e63\u4e0d\u8db3\uff0c\u62db\u52df 1 \u540d\u8056\u5341\u5b57\u8fd1\u885b\u9700\u8981 ' + CASTLE_GUARD_COST.toLocaleString() + ' \u91d1\u5e63\u3002'); return; }
    var res = writeRoster(function (i) { i.hidden = { count: ((i.hidden && i.hidden.count) || 0) + 1, fused: false }; return { count: i.hidden.count }; });
    if (!res.ok) { if (res.error) red(res.error); return; }
    p.gold -= CASTLE_GUARD_COST;
    logSys('<span class="text-emerald-300 font-bold">\u4e9e\u4e01\u7981\u885b\u9577\u770b\u8457\u4f60\uff0c\u9ede\u4e86\u9ede\u982d\uff0c\u53e6\u5916\u6d3e\u51fa 1 \u540d\u8056\u5341\u5b57\u8fd1\u885b\uff08\u9019\u4e00\u7d44 ' + res.count + ' \u540d\uff09\u3002</span>');
    refresh('aden_elite');
  };
  window.fuseHiddenGuards = function () {
    var p = P(), hc = hiddenCap(p); if (!p || hc < FUSE_N) return;
    var hd = rosterInfo(p).hidden || { count: 0 };
    if (hd.fused) { logSys('<span class="text-amber-300">\u8fd1\u885b\u65e9\u5df2\u5408\u800c\u70ba\u4e00\u3002</span>'); return; }
    var cost = CASTLE_GUARD_COST * Math.max(0, FUSE_N - (hd.count || 0));
    if ((p.gold || 0) < cost) { red('\u91d1\u5e63\u4e0d\u8db3\uff0c\u88dc\u6eff ' + FUSE_N + ' \u540d\u8fd1\u885b\u9084\u9700\u8981 ' + cost.toLocaleString() + ' \u91d1\u5e63\u3002'); return; }
    var res = writeRoster(function (i) { i.hidden = { count: FUSE_N, fused: true }; return {}; });
    if (!res.ok) { if (res.error) red(res.error); return; }
    p.gold -= cost;
    logSys('<span class="text-amber-300 font-bold">\u4e09\u540d\u8056\u5341\u5b57\u8fd1\u885b\u8209\u528d\u7acb\u8a93\uff0c\u8eab\u5f71\u5728\u8056\u5149\u4e2d\u91cd\u758a\u2014\u2014\u53c8\u4e00\u540d\u8056\u5341\u5b57\u7981\u885b\u8ecd\u8a95\u751f\u4e86\u3002</span>');
    refresh('aden_elite');
  };
  window.__afkHiddenGuards = {
    cap: hiddenCap,
    html: function () {
      var p = P(), hc = hiddenCap(p); if (!p || hc <= 0) return '';
      var hd = rosterInfo(p).hidden || { count: 0, fused: false }, gold = p.gold || 0, ec = hd.fused ? 0 : (hd.count || 0);
      var btn = function (ok, cls, click, text) { return '<button ' + (ok ? '' : 'disabled') + ' onclick="' + click + '" class="btn w-full py-2 text-sm font-bold ' + (ok ? cls : 'bg-slate-700 border-slate-600 text-slate-500 cursor-not-allowed') + '">' + text + '</button>'; };
      var h = '<div class="bg-slate-800/70 border border-amber-700 rounded p-2 text-sm flex flex-col gap-1 mt-2"><div class="text-amber-200 font-bold">\u7981\u885b\u9577\u7684\u5bc6\u4ee4</div>'
        + '<div class="text-slate-300 text-xs">\u300c\u4f60\u7684\u540d\u8072\u5df2\u7d93\u50b3\u9032\u738b\u90fd\u3002\u300d\u7981\u885b\u9577\u53e6\u5916\u64a5\u7d66\u4f60\u4e00\u7d44\u8056\u5341\u5b57\u8fd1\u885b\uff1a\u6700\u591a ' + hc + ' \u540d' + (hc >= FUSE_N ? '\uff0c\u6e4a\u6eff ' + FUSE_N + ' \u540d\u53ef\u4ee5\u878d\u5408\u6210\u8056\u5341\u5b57\u7981\u885b\u8ecd' : '') + '\u3002\u9019\u4e00\u7d44\u8ddf\u5176\u4ed6\u8b77\u885b\u4e00\u8d77\u4e0a\u5834\u3002</div>'
        + '<div class="text-xs text-cyan-300">' + (hd.fused ? '\u9019\u4e00\u7d44\uff1a\u8056\u5341\u5b57\u7981\u885b\u8ecd ×1' : '\u9019\u4e00\u7d44\uff1a\u8056\u5341\u5b57\u8fd1\u885b ×' + ec + '\uff0f' + hc) + '</div>';
      h += btn(!hd.fused && ec < hc && gold >= CASTLE_GUARD_COST, 'bg-emerald-800 hover:bg-emerald-700 border-emerald-600 text-emerald-100', 'hireHiddenGuard()', hd.fused ? '\u5df2\u878d\u5408' : ec >= hc ? '\u5df2\u5e36\u6eff' : '\u62db\u52df 1 \u540d\u8056\u5341\u5b57\u8fd1\u885b\uff08' + (CASTLE_GUARD_COST / 10000) + ' \u842c\u91d1\u5e63\uff09');
      if (hc >= FUSE_N) { var fc = Math.max(0, FUSE_N - ec) * CASTLE_GUARD_COST; h += btn(!hd.fused && gold >= fc, 'bg-amber-800 hover:bg-amber-700 border-amber-500 text-amber-100', 'fuseHiddenGuards()', hd.fused ? '\u5df2\u878d\u5408' : '\u6e4a\u6eff ' + FUSE_N + ' \u540d\u4e26\u878d\u5408\u6210\u8056\u5341\u5b57\u7981\u885b\u8ecd\uff08' + (fc / 10000) + ' \u842c\u91d1\u5e63\uff09'); }
      if (hd.count || hd.fused) h += btn(true, 'bg-slate-700 border-slate-500 text-slate-200', "disbandCastleGuards('aden_hidden')", '\u9063\u6563\u9019\u4e00\u7d44');
      return h + '</div>';
    }
  };
  
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  window.renderCastleGuard = function (div, key) {
    if (!div) return;
    if (typeof _activePanel !== 'undefined') _activePanel = null;
    var spec = CASTLE_GUARD_BOOK[key]; if (!spec || spec.fused) spec = CASTLE_GUARD_BOOK[key = 'aden_elite'];
    div.dataset.afkGuard = key;
    var p = P(), h = held(), uni = h.length >= 7;
    var tabs = BASE_KEYS.concat(['aden_elite']).map(function (k) {
      var sp = CASTLE_GUARD_BOOK[k], own = sp.elite ? uni : h.indexOf(k) >= 0;
      var on = k === key;
      return '<button onclick="renderCastleGuard(document.getElementById(\'interaction-content\'),\'' + k + '\')" class="btn px-2 py-1 text-xs ' + (on ? 'bg-amber-800 border-amber-500 text-amber-100' : own ? '' : 'opacity-50') + '" title="' + (own ? '\u53ef\u62db\u52df' : (sp.elite ? '\u9700\u7d71\u4e00\u4e03\u57ce' : '\u672a\u6301\u6709\u6b64\u57ce')) + '">' + (sp.elite ? '\u2720 \u8fd1\u885b' : sp.label) + '</button>';
    }).join('');
    var info = rosterInfo(p), act = activeSquads();
    var lv = Math.max(1, (p && p.lv) || 1);
    var d = guardDerive({ form: spec.form, lv: lv });
    var line = function (sp, dd) {
      return 'Lv.' + lv + '\u3000HP ' + hpOf(sp, lv).toLocaleString() + '\u3000\u653b 1D' + dd.dice + '+' + dd.flat + '\uff0f' + (dd.aspd / 10) + 's\u3000AC ' + dd.ac + '\u3000\u9b54\u9632 ' + dd.mr + '\u3000\u6e1b\u50b7 ' + dd.dr
        + (dd.eva ? '\u3000\u8ff4\u907f ' + Math.round(dd.eva * 100) + '%\u3000\u6297\u6027 ' + Math.round(dd.res * 100) + '%' : '');
    };
    var html = '<div class="flex flex-col gap-2 p-1">'
      + '<div class="flex flex-wrap gap-1">' + tabs + '</div>'
      + '<div class="afk-lore">' + esc(spec.d) + '</div>'
      + '<div class="text-slate-300 text-xs">' + line(spec, d) + '</div>';
    if (spec.elite) {
      var f = CASTLE_GUARD_BOOK.aden_fused, fd = guardDerive({ form: f.form, lv: lv });
      html += '<div class="text-amber-200 text-xs">\u8056\u5341\u5b57\u7981\u885b\u8ecd\uff1a' + line(f, fd) + '</div>'
        + '<div class="text-slate-400 text-xs">\u9700\u6301\u6709\u4e03\u5ea7\u57ce\u3002\u4e00\u540d\u8056\u5341\u5b57\u8fd1\u885b\uff1d\u4e03\u5ea7\u57ce\u5404\u4e00\u540d\u5b88\u885b\u5408\u4f75\u6210\u4e00\u96bb\uff0c\u4e0a\u9650 ' + FUSE_N + ' \u540d\uff1b\u6216 ' + FUSE_N + ' \u540d\u878d\u5408\u6210 1 \u540d\u300c\u8056\u5341\u5b57\u7981\u885b\u8ecd\u300d\uff08\u53ea\u6709 1 \u540d\uff09\uff1aHP\u3001\u50b7\u5bb3\u3001\u6e1b\u50b7\u3001\u6297\u6027\u3001AC\u3001\u9b54\u9632\u3001\u8ff4\u907f ×3\uff08\u4e0a\u9650\uff1a\u9b54\u9632 1000\u3001AC \u2212200\u3001\u8ff4\u907f 80%\u3001\u6297\u6027 90%\uff09\u3002'
        + '<b class="text-amber-200">\u53ea\u6709\u7981\u885b\u8ecd\u6709\u300c\u8056\u5341\u5b57\u4e4b\u76fe\u300d</b>\uff1a\u4f60\u53d7\u5230\u7684\u50b7\u5bb3\u6539\u7531\u7981\u885b\u8ecd\u627f\u64d4\uff0c\u627f\u53d7\u7684\u91cf ×2\uff08\u672c\u4f86 50 \u2192 \u7981\u885b\u8ecd\u6263 100\uff09\uff1b\u7981\u885b\u8ecd\u5012\u4e0b\u6642\u591a\u51fa\u4f86\u7684\u90e8\u5206\u624d\u7b97\u4f60\u7684\u3002\u5e36\u8fd1\u885b\u6216\u7981\u885b\u8ecd\u6642\u4e0d\u80fd\u540c\u6642\u5e36\u5176\u4ed6\u57ce\u5821\u8b77\u885b\uff08\u62db\u52df\u6703\u53d6\u4ee3\u76ee\u524d\u7684\u90e8\u968a\uff09\u3002</div>';
    } else {
      html += '<div class="text-slate-400 text-xs">\u6301\u6709\u5e7e\u5ea7\u57ce\u5c31\u80fd\u6df7\u5e36\u5e7e\u7a2e\u57ce\u5821\u8b77\u885b\uff08\u6700\u591a ' + MAX_TYPES + ' \u7a2e\uff09\uff1b\u5168\u90e8\u5408\u8a08\u53ef\u651c\u5e36\uff1d\u76df\u4e3b\u9b45\u529b ÷ 15\uff08\u6c92\u6709\u8840\u76df\u6642\u770b\u4f60\u81ea\u5df1\u7684\u9b45\u529b\uff1b\u6700\u591a ' + CASTLE_GUARD_MAX + ' \u540d·\u76ee\u524d ' + castleGuardCapacity() + ' \u540d\uff09\uff1b\u6bcf\u540d ' + (CASTLE_GUARD_COST / 10000) + ' \u842c\u91d1\u5e63\u3002\u6b7b\u4ea1 30 \u79d2\u81ea\u52d5\u6b78\u968a\uff08\u4e0d\u8017\u5377\u8ef8\uff09\u3002</div>';
    }
    if (act.length) html += '<div class="bg-slate-800/70 border border-cyan-700 rounded p-2 text-sm flex flex-col gap-1"><div class="flex items-center justify-between gap-2"><span class="text-cyan-300 font-bold">\u76ee\u524d\u4e0a\u5834\uff08' + act.filter(function (x) { return !x.spec.elite; }).length + '\uff0f' + MAX_TYPES + ' \u7a2e\uff09</span>'
      + '<button onclick="disbandCastleGuards(\'*\')" class="btn px-3 py-1 text-xs bg-red-900 hover:bg-red-800 border-red-600 text-red-200 font-bold">\u9063\u6563\u5168\u90e8</button></div>'
      + act.map(function (x) { return '<div class="flex items-center justify-between gap-2 text-xs"><span>' + x.spec.form + ' ×' + x.count + '\uff08' + x.spec.label + '\uff09</span><button onclick="disbandCastleGuards(\'' + x.key + '\')" class="btn px-2 py-0.5 text-xs bg-slate-700 border-slate-500">\u9063\u6563</button></div>'; }).join('') + '</div>';
    var ok = spec.elite ? uni : h.indexOf(key) >= 0;
    if (!ok) {
      html += '<div class="bg-slate-800/70 border border-slate-600 rounded p-3 text-sm text-amber-300">' + (spec.elite ? '\u7d71\u4e00\u4e03\u5ea7\u57ce\u5821\u5f8c\uff0c\u4e9e\u4e01\u7981\u885b\u9577\u624d\u6703\u4ea4\u51fa\u8056\u5341\u5b57\u8fd1\u885b\u7684\u6307\u63ee\u6b0a\uff08\u76ee\u524d ' + h.length + '/7\uff09\u3002' : '\u8840\u76df\u6301\u6709\u3010' + spec.label + '\u57ce\u3011\u6642\u624d\u80fd\u62db\u52df\u6b64\u90e8\u968a\u3002') + '</div>';
    } else {
      var gold = (p && p.gold) || 0;
      var btn = function (on, cls, click, text) { return '<button ' + (on ? '' : 'disabled') + ' onclick="' + click + '" class="btn w-full py-2 text-sm font-bold ' + (on ? cls : 'bg-slate-700 border-slate-600 text-slate-500 cursor-not-allowed') + '">' + text + '</button>'; };
      if (spec.elite) {
        var e = info.elite || { count: 0, fused: false }, ec = e.fused ? 0 : (e.count || 0);
        if (!info.elite && squadsOf(info).length) html += '<div class="text-amber-300 text-xs">\u62db\u52df\u8056\u5341\u5b57\u8fd1\u885b\u6703\u53d6\u4ee3\u76ee\u524d\u7684\u57ce\u5821\u8b77\u885b\u3002</div>';
        html += btn(!e.fused && ec < FUSE_N && gold >= CASTLE_GUARD_COST, 'bg-emerald-800 hover:bg-emerald-700 border-emerald-600 text-emerald-100', "hireCastleGuard('aden_elite',1)", e.fused ? '\u5df2\u878d\u5408\u6210\u7981\u885b\u8ecd' : ec >= FUSE_N ? '\u8fd1\u885b\u5df2\u6eff\uff08' + FUSE_N + '\uff09' : '\u62db\u52df 1 \u540d\u8056\u5341\u5b57\u8fd1\u885b\uff08' + (CASTLE_GUARD_COST / 10000) + ' \u842c\u91d1\u5e63\uff1b\u76ee\u524d ' + ec + '\uff0f' + FUSE_N + '\uff09');
        var fc = Math.max(0, FUSE_N - ec) * CASTLE_GUARD_COST;
        html += btn(!e.fused && gold >= fc, 'bg-amber-800 hover:bg-amber-700 border-amber-500 text-amber-100', 'fuseAdenGuards()', e.fused ? '\u5df2\u878d\u5408' : '\u6e4a\u6eff ' + FUSE_N + ' \u540d\u4e26\u878d\u5408\u6210\u8056\u5341\u5b57\u7981\u885b\u8ecd\uff08' + (fc / 10000) + ' \u842c\u91d1\u5e63\uff09');
      } else {
        var cap = castleGuardCapacity(), eliteOn = !!(info.elite && uni);
        var tot = eliteOn ? 0 : squadsOf(info).filter(function (x) { return h.indexOf(x.key) >= 0; }).reduce(function (t, x) { return t + x.count; }, 0);
        var types = squadsOf(info).filter(function (x) { return h.indexOf(x.key) >= 0; }).length, full = !eliteOn && !info.squads[key] && types >= MAX_TYPES;
        var dis = cap <= 0 || tot >= cap || gold < CASTLE_GUARD_COST || full;
        if (eliteOn) html += '<div class="text-amber-300 text-xs">\u62db\u52df\u57ce\u5821\u8b77\u885b\u6703\u53d6\u4ee3\u76ee\u524d\u7684\u8056\u5341\u5b57\u8fd1\u885b\uff0f\u7981\u885b\u8ecd\u3002</div>';
        var lab = cap <= 0 ? '\u76df\u4e3b\u9b45\u529b\u4e0d\u8db3' : full ? '\u5df2\u5e36\u6eff ' + MAX_TYPES + ' \u7a2e\u8b77\u885b' : tot >= cap ? '\u5df2\u9054\u4e0a\u9650\uff08\u5168\u90e8\u5408\u8a08 ' + cap + ' \u540d\uff09' : gold < CASTLE_GUARD_COST ? '\u91d1\u5e63\u4e0d\u8db3' : '\u62db\u52df 1 \u540d' + spec.form + '\uff08' + (CASTLE_GUARD_COST / 10000) + ' \u842c\u91d1\u5e63\uff1b\u76ee\u524d\u5408\u8a08 ' + tot + '\uff0f' + cap + '\uff09';
        html += btn(!dis, 'bg-emerald-800 hover:bg-emerald-700 border-emerald-600 text-emerald-100', "hireCastleGuard('" + key + "',1)", lab);
      }
    }
    if (key === 'aden' || key === 'aden_elite') { try { html += window.__afkHiddenGuards.html(); } catch (e) {} }
    div.innerHTML = html + '</div>';
  };

  
  var NPC = { npc_giran_guard: 'giran', npc_orc_fortress_guard: 'orc_fortress', npc_dwarf_castle_guard: 'dwarf_castle', npc_aden_guard: 'aden' };
  try {
    Object.keys(NPC).forEach(function (id) {
      var k = NPC[id], sp = CASTLE_GUARD_BOOK[k], town = DB.towns['town_' + k + '_castle'];
      if (!town || town.npcs.some(function (n) { return n.id === id; })) return;
      town.npcs.splice(2, 0, { id: id, n: sp.captain, title: '\u57ce\u5821\u8b77\u885b', type: 'castleguard', d: sp.d + (k === 'aden' ? '\u7d71\u4e00\u4e03\u57ce\u4e4b\u5f8c\uff0c\u4ed6\u4e5f\u66ff\u4f60\u53ec\u96c6\u8056\u5341\u5b57\u8fd1\u885b\u3002' : '') });
    });
  } catch (e) {}
  if (typeof window.interactNPC === 'function') {
    var oNpc = window.interactNPC;
    window.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      if (NPC[npcId]) { try { renderCastleGuard(document.getElementById('interaction-content'), NPC[npcId] === 'aden' && unified() ? 'aden_elite' : NPC[npcId]); } catch (e) {} }
      return r;
    };
  }

  
  try {
    var st = document.createElement('style'); st.id = 'afk-castle-guards-css';
    st.textContent = '[data-pet^="adenel_"] .pet-body,[data-pet^="adenfu_"] .pet-body{filter:sepia(.55) saturate(2) hue-rotate(-10deg) brightness(1.18) drop-shadow(0 0 3px rgba(255,214,130,.85))}'
      + '[data-pet^="adenfu_"]{transform:translate(-50%,-100%) scale(.92)!important;transform-origin:50% 100%}'    ;
    document.head.appendChild(st);
  } catch (e) {}

  
  
  
  var HEAL = { heine: { every: 50, pct: 0.08 }, fused: { every: 50, pct: 0.05 } };
  var healTargets = function () {
    var p = P(), out = [];
    if (!p || p.dead) return out;
    out.push({ o: p, get: function () { return p.hp; }, set: function (v) { p.hp = v; }, max: p.mhp, n: '\u4f60' });
    GiranPartyView.combatAllies(p).forEach(function (a) { if (a && !a._downed && (a.curHp || 0) > 0) out.push({ o: a, get: function () { return a.curHp; }, set: function (v) { a.curHp = v; }, max: a.mhp, n: a._allyName || a.name || '\u50ad\u5175' }); });
    (p.guardsV2 || []).forEach(function (g) { if (g && !g._downed && (g.hp || 0) > 0) out.push({ o: g, get: function () { return g.hp; }, set: function (v) { g.hp = v; }, max: g.mhp, n: g.form }); });
    return out.filter(function (t) { return t.max > 0; });
  };
  var healOne = function (t, amt) { var h = t.get() || 0; if (h >= t.max) return 0; var v = Math.min(t.max, h + Math.floor(amt)); t.set(v); return v - h; };
  var lastHealLog = 0;
  var guardHeals = function () {
    var p = P(); if (!p || p.dead) return;
    if (typeof _petInWild === 'function' && !_petInWild()) return;
    (p.guardsV2 || []).forEach(function (g) {
      if (!g || g._downed || !((g.hp || 0) > 0) || shaken(g)) return;
      var kind = g.form === '\u6bd2\u86c7\u4e4b\u7259' ? 'heine' : (g.form === '\u8056\u5341\u5b57\u7981\u885b\u8ecd' ? 'fused' : null);
      if (!kind) return;
      g._healCd = (g._healCd == null ? 20 : g._healCd) - 1;
      if (g._healCd > 0) return;
      g._healCd = HEAL[kind].every;
      var ts = healTargets(); if (!ts.length) return;
      var got = 0, who = '';
      if (kind === 'heine') {
        var low = ts.filter(function (t) { return t.get() < t.max; }).sort(function (a, b) { return a.get() / a.max - b.get() / b.max; })[0];
        if (!low) return;
        got = healOne(low, Math.max(low.max * HEAL.heine.pct, (g.lv || 1) * 10)); who = low.n;
      } else {
        ts.forEach(function (t) { got += healOne(t, t.max * HEAL.fused.pct); }); who = '\u5168\u968a';
      }
      if (got > 0 && Date.now() - lastHealLog > 4000) {
        lastHealLog = Date.now();
        try { logCombat('<span class="text-cyan-300">' + g.form + '</span> ' + (kind === 'heine' ? '\u65bd\u653e\u6cbb\u7652\u8853\uff0c' + who + '\u6062\u5fa9\u4e86 ' + Math.round(got) + ' \u9ede HP\u3002' : '\u8209\u8d77\u8056\u5341\u5b57\uff0c\u8056\u5149\u7051\u843d\uff0c\u5168\u968a\u5171\u6062\u5fa9 ' + Math.round(got) + ' \u9ede HP\u3002'), 'heal', 'summon'); } catch (e) {}
      }
    });
  };
  if (typeof window.castleGuardTick === 'function') {
    var oCGT = window.castleGuardTick;
    window.castleGuardTick = function () { var r = oCGT.apply(this, arguments); try { guardHeals(); } catch (e) {} return r; };
  }

  
  if (typeof window.guardAttackOnce === 'function') { var oGAO = window.guardAttackOnce; window.guardAttackOnce = function (s) { if (shaken(s)) return; return oGAO.apply(this, arguments); }; }
  window.__afkCastleGuards = { activeSquads: activeSquads, rosterInfo: rosterInfo, coverGuard: function () { return coverGuard(); }, coverSettle: function (h0) { return coverSettle(h0); }, DRAIN_THROUGH: DRAIN_THROUGH, held: held, unified: unified, specOfRoster: specOfRoster, eliteDerive: eliteDerive, followOf: followOf, CAP: CAP };
  try { castleGuardSync(true); } catch (e) {}
  console.log('[AFK-castle-guards] \u5df2\u555f\u7528\uff1a\u4e03\u57ce\u8b77\u885b\u3001\u8056\u5341\u5b57\u8fd1\u885b\u8207\u878d\u5408');
})();

}catch(e){try{console.error("[pack] afk-castle-guards.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  var HINT_ID = 'afk-bm-hint';

  if (window.AFK_TOGGLES) AFK_TOGGLES.register({
    id: 'bmprice', name: '\u9ed1\u5e02\u6536\u8cfc\u50f9\u63d0\u793a', group: '\u904a\u6232\u4ecb\u9762', def: true,
    desc: '\u6f58\u6735\u62c9\u6536\u8cfc\u6b04\u986f\u793a\u6210\u4ea4\u50f9\u5340\u9593\u8207\u547d\u4e2d\u6a5f\u7387\uff1b\u5c0f\u767e\u79d1\uff0f\u6389\u843d\u67e5\u8a62\u7684\u7269\u54c1\u4e5f\u6a19\u6210\u4ea4\u50f9'
  });

  function enabled() { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('bmprice'); }

  
  
  
  var ROTATE_FROM_CORE = false;
  var ROTATE_MIN = (function () {
    try {
      var m = String(window.pandoraRenderMarket).match(/\u6bcf\s*(\d+)\s*\u5206\u9418\u8f2a\u63db/);
      if (m) { ROTATE_FROM_CORE = true; return Number(m[1]); }
    } catch (e) {}
    return 10;
  })();

  
  function rangeOf(id) {
    var d = (typeof DB !== 'undefined' && DB.items) ? DB.items[id] : null;
    if (!d) return null;
    if (typeof pandoraCardPriceRange === 'function') {
      var cr = pandoraCardPriceRange(d);
      if (cr) return { min: cr.min, max: cr.max, card: true };
    }
    if (typeof pandoraBuyOrderPriceProfile !== 'function') return null;
    var p = pandoraBuyOrderPriceProfile(id);
    return {
      min: Math.max(1, Math.round(p.base * p.minMult)),
      max: Math.max(1, Math.round(p.base * p.maxMult)),
      base: p.base, minMult: p.minMult, maxMult: p.maxMult
    };
  }

  
  
  
  function hitChance(r, offer) {
    if (!r || !(offer > 0)) return 0;
    if (r.card) return Math.max(0, Math.min(1, (offer - r.min + 1) / (r.max - r.min + 1)));
    var n = 0;
    for (var m = r.minMult; m <= r.maxMult; m++) {
      if (Math.max(1, Math.round(r.base * m)) <= offer) n++;
      else break;
    }
    return n / (r.maxMult - r.minMult + 1);
  }

  
  
  function resolveName(name) {
    name = String(name || '').trim();
    if (!name || typeof DB === 'undefined' || !DB.items) return null;
    var first = null;
    for (var id in DB.items) {
      var d = DB.items[id];
      if (!d || d.n !== name) continue;
      if (!first) first = d;
      if (typeof pandoraBuyOrderAllowed === 'function' && pandoraBuyOrderAllowed(id)) return { id: id, d: d, ok: true };
    }
    return first ? { ok: false, d: first } : null;
  }

  function fmtPct(p) {
    var v = p * 100;
    if (v > 0 && v < 0.1) return '\u4e0d\u5230 0.1%';
    return (v >= 10 ? Math.round(v) : Math.round(v * 10) / 10) + '%';
  }
  function fmtWait(p) {
    var mins = Math.round(ROTATE_MIN / p);
    if (mins >= 1440) return '\u7d04 ' + Math.round(mins / 1440) + ' \u5929';
    if (mins >= 60) return '\u7d04 ' + Math.round(mins / 60) + ' \u5c0f\u6642';
    return '\u7d04 ' + mins + ' \u5206\u9418';
  }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  
  function hintHTML() {
    var nameEl = document.getElementById('pandora-buy-name');
    if (!nameEl) return '';
    var hit = resolveName(nameEl.value);
    if (!hit) return '';   
    if (!hit.ok) {
      return hit.d.relic
        ? '<span class="afk-bm-no">\u907a\u7269\u4e0d\u80fd\u6307\u5b9a\u6536\u8cfc\uff0c\u53ea\u6703\u96a8\u6a5f\u4e0a\u67b6</span>'
        : '<span class="afk-bm-no">\u9019\u4ef6\u4e0d\u80fd\u6307\u5b9a\u6536\u8cfc</span>';
    }
    var r = rangeOf(hit.id);
    if (!r) return '';
    
    var seg = function (html, cls) { return '<span class="afk-bm-seg' + (cls ? ' ' + cls : '') + '">' + html + '</span>'; };
    var out = seg('\u9ed1\u5e02\u6210\u4ea4\u50f9 <b>' + r.min.toLocaleString() + ' ~ ' + r.max.toLocaleString() + '</b> \u91d1\u5e63');

    var priceEl = document.getElementById('pandora-buy-price');
    var offer = Number(String((priceEl && priceEl.value) || '').replace(/[,\s\uff0c]/g, ''));
    if (!Number.isSafeInteger(offer) || offer <= 0) return out;

    var p = hitChance(r, offer);
    if (offer >= r.max) out += seg('\u4e0b\u6b21\u8f2a\u63db\u5fc5\u5b9a\u4e0a\u67b6' + (offer > r.max ? '\uff0c\u591a\u51fa\u7684\u662f\u767d\u4ed8\u7684' : ''));
    else if (offer < r.min) out += seg('\u51fa\u50f9\u4f4e\u65bc\u4e0b\u9650\uff0c\u6c38\u9060\u4e0d\u6703\u4e0a\u67b6');
    else out += seg('\u4f60\u51fa\u7684\u50f9 ' + fmtPct(p) + ' \u547d\u4e2d\uff0c\u5e73\u5747\u7b49 ' + fmtWait(p));

    var gold = (typeof player !== 'undefined' && player) ? (player.gold || 0) : 0;
    if (offer > gold) out += seg('\u91d1\u5e63\u4e0d\u5920\uff0c\u547d\u4e2d\u4e86\u4e5f\u8cb7\u4e0d\u8d77', 'afk-bm-warn');
    return out;
  }

  function hintEl() {
    var priceEl = document.getElementById('pandora-buy-price');
    if (!priceEl) return null;
    var el = document.getElementById(HINT_ID);
    if (el && el.isConnected) return el;
    var bar = priceEl.closest('.pandora-buybar') || priceEl.parentElement;
    if (!bar) return null;
    el = document.createElement('div');
    el.id = HINT_ID;
    el.className = 'afk-bm-hint';
    bar.insertAdjacentElement('afterend', el);
    return el;
  }

  function update() {
    var el = document.getElementById(HINT_ID);
    if (!enabled()) { if (el) el.remove(); return; }   
    el = hintEl();
    if (!el) return;
    var html = hintHTML();
    el.innerHTML = html;
    el.style.display = html ? '' : 'none';
  }

  function closeSuggestions() {
    var box = document.getElementById('pandora-buy-suggestions');
    if (box && !box.classList.contains('hidden')) { box.innerHTML = ''; box.classList.add('hidden'); }
  }

  function bindInputs() {
    ['pandora-buy-name', 'pandora-buy-price'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && !el.__afkBm) { el.__afkBm = 1; el.addEventListener('input', update); }
    });
    
    
    
    
    var priceEl = document.getElementById('pandora-buy-price');
    if (priceEl && !priceEl.__afkBmFocus) {
      priceEl.__afkBmFocus = 1;
      priceEl.addEventListener('focus', function () { if (enabled()) closeSuggestions(); });
    }
  }

  
  
  
  
  function itemInfo(id) {
    if (!enabled()) return null;
    var d = (typeof DB !== 'undefined' && DB.items) ? DB.items[id] : null;
    if (!d) return null;
    if (typeof pandoraBuyOrderAllowed === 'function' && pandoraBuyOrderAllowed(id)) {
      var r = rangeOf(id);
      return r ? { min: r.min, max: r.max } : null;
    }
    if (d.relic) return { deny: 'relic' };
    if (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') return { deny: 'other' };
    return null;
  }
  
  
  window.AFK_BM = {
    itemInfo: itemInfo, range: rangeOf, hitChance: hitChance, resolveName: resolveName,
    rotateMin: ROTATE_MIN, rotateFromCore: ROTATE_FROM_CORE
  };

  
  function wrap(name, after) {
    var orig = window[name];
    if (typeof orig !== 'function') return false;
    if (orig.__afkBm) return true;   
    var w = function () {
      var r = orig.apply(this, arguments);
      try { after(); } catch (e) {}
      return r;
    };
    w.__afkBm = 1;
    window[name] = w;
    return true;
  }

  var style = document.createElement('style');
  style.textContent =
    '.afk-bm-hint{font-size:12px;line-height:1.5;color:#94a3b8;margin:3px 0 0;padding:0 2px;}' +
    '.afk-bm-seg{white-space:nowrap;margin-right:1em;}' +
    '.afk-bm-hint b{color:#fde047;font-weight:700;}' +
    '.afk-bm-warn{color:#f87171;}' +
    '.afk-bm-no{color:#fca5a5;}';
  document.head.appendChild(style);

  var okPanel = wrap('pandoraRenderMarket', function () { bindInputs(); update(); })
    && wrap('pandoraChooseBuyItem', update);   
  if (!okPanel) console.warn('[AFK-bmprice] \u627e\u4e0d\u5230\u6f58\u6735\u62c9\u9ed1\u5e02\u9762\u677f\u51fd\u5f0f\uff0c\u6536\u8cfc\u6b04\u63d0\u793a\u505c\u7528\uff08\u5c0f\u767e\u79d1\uff0f\u6389\u843d\u67e5\u8a62\u7684\u6a19\u50f9\u7167\u5e38\uff09\u3002');
  if (typeof pandoraBuyOrderPriceProfile !== 'function' || typeof pandoraBuyOrderAllowed !== 'function') {
    console.warn('[AFK-bmprice] \u627e\u4e0d\u5230\u6838\u5fc3\u6536\u8cfc\u50f9\u51fd\u5f0f\uff0c\u6210\u4ea4\u50f9\u5168\u9762\u505c\u7528\uff08\u904a\u6232\u7167\u5e38\u904b\u4f5c\uff09\u3002');
  }
  console.log('[AFK-bmprice] hooks OK');
})();

}catch(e){try{console.error("[pack] afk-bmprice.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('bossavoid')) return;   

  if (typeof window.autoActions !== 'function' || typeof DB === 'undefined' || !DB.maps || !DB.mobs) {
    try { console.warn('[AFK-bossavoid] \u7f3a\u6838\u5fc3 autoActions / DB\uff0c\u53ea\u8ff4\u907f\u6307\u5b9a\u982d\u76ee\u505c\u7528\u3002'); } catch (e) {}
    return;
  }

  var LS_PREFIX = 'afk_bossavoid_';

  
  var _slot = -1;          
  var _byMap = null;       
  var _nameMapKey = '';    
  var _nameSet = null;

  function slotOf() { var n = +currentSlot; return (Number.isInteger(n) && n >= 1) ? n : 0; }

  function load() {
    var s = slotOf();
    if (_slot === s) return _byMap;
    _slot = s; _byMap = null; _nameMapKey = ''; _nameSet = null;
    if (!s) return null;
    try {
      var o = JSON.parse(localStorage.getItem(LS_PREFIX + s) || 'null');
      if (o && typeof o === 'object' && !Array.isArray(o)) _byMap = o;
    } catch (e) {}
    return _byMap;
  }

  function save() {
    var s = slotOf();
    if (!s) return;
    try { localStorage.setItem(LS_PREFIX + s, JSON.stringify(_byMap || {})); } catch (e) {}
    _nameMapKey = ''; _nameSet = null;
  }

  function pickedIds(mapKey) {
    var m = load();
    var a = m && m[mapKey];
    return (a && a.length) ? a : null;
  }

   
  function pickedNames(mapKey) {
    var ids = pickedIds(mapKey);
    if (!ids) return null;
    if (_nameMapKey === mapKey && _nameSet) return _nameSet;
    var set = Object.create(null);
    for (var i = 0; i < ids.length; i++) { var d = DB.mobs[ids[i]]; if (d) set[d.n] = 1; }   
    _nameMapKey = mapKey; _nameSet = set;
    return set;
  }

  function setPicked(mapKey, ids) {
    load();
    if (!_byMap) _byMap = {};
    if (ids && ids.length) _byMap[mapKey] = ids.slice();
    else delete _byMap[mapKey];   
    save();
  }

  
  var _origAutoActions = window.autoActions;
  window.autoActions = function () {
    var picked = null;
    try {
      var cur = (typeof mapState !== 'undefined' && mapState) ? mapState.current : '';
      if (cur) picked = pickedNames(cur);
    } catch (e) {}
    if (!picked) return _origAutoActions.apply(this, arguments);   

    var touched = null;
    try {
      var mobs = mapState.mobs;
      for (var i = 0; i < mobs.length; i++) {
        var m = mobs[i];
        if (!m || !m.boss || m.noAutoTeleport) continue;   
        if (picked[m.n]) continue;                         
        m.noAutoTeleport = true;                           
        (touched || (touched = [])).push(m);
      }
    } catch (e) {}

    try { return _origAutoActions.apply(this, arguments); }
    finally { if (touched) for (var j = 0; j < touched.length; j++) delete touched[j].noAutoTeleport; }
  };

  

  function shouldAvoid(m) {
    try {
      if (!m || !m.boss || m.noAutoTeleport) return false;
      var picked = pickedNames((typeof mapState !== 'undefined' && mapState) ? mapState.current : '');
      return !picked || !!picked[m.n];
    } catch (e) { return true; }   
  }

  window.AFK_BOSSAVOID = {
    shouldAvoid: shouldAvoid,
    picked: function (mapKey) { var a = pickedIds(mapKey); return a ? a.slice() : []; },
    set: setPicked,
    open: function () { openPanel(); }
  };

  
  
  function bossesOf(mapKey) {
    var out = [];
    try {
      var pool = DB.maps[mapKey];
      if (!Array.isArray(pool)) return out;
      var seen = Object.create(null);
      for (var i = 0; i < pool.length; i++) {
        var id = pool[i], d = DB.mobs[id];
        if (!d || !d.boss || d.noAutoTeleport || seen[id]) continue;
        seen[id] = 1;
        out.push({ id: id, n: d.n, lv: d.lv || 0 });
      }
    } catch (e) {}
    out.sort(function (a, b) { return (a.lv - b.lv) || (a.n < b.n ? -1 : 1); });
    return out;
  }

  function curMap() { try { return (mapState && mapState.current) || ''; } catch (e) { return ''; } }
  function mapLabel(k) {
    try {
      if (typeof _CARD_MAP_NAMES !== 'undefined' && _CARD_MAP_NAMES[k]) return _CARD_MAP_NAMES[k];
      return (typeof mapDisplayName === 'function' ? mapDisplayName(k) : null) || '';
    } catch (e) { return ''; }
  }

  
  var layer = null, _panelMap = '';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function renderRows() {
    var box = document.getElementById('m-bav-list');
    if (!box) return;
    var list = bossesOf(_panelMap);
    if (!list.length) { box.innerHTML = '<div class="m-bav-empty">\u9019\u5f35\u5730\u5716\u6c92\u6709\u982d\u76ee\u3002</div>'; return; }
    var pick = {};
    AFK_BOSSAVOID.picked(_panelMap).forEach(function (id) { pick[id] = 1; });
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      html += '<div class="m-bav-row' + (pick[e.id] ? ' on' : '') + '" data-id="' + esc(e.id) + '">'
        + '<div class="m-bav-cb"></div>'
        + '<div class="m-bav-nm">' + esc(e.n) + '<span class="m-bav-lv">Lv.' + e.lv + '</span></div>'
        + '</div>';
    }
    box.innerHTML = html;
    var clr = document.getElementById('m-bav-clear');
    if (clr) clr.disabled = !AFK_BOSSAVOID.picked(_panelMap).length;
  }

  function toggleId(id) {
    var ids = AFK_BOSSAVOID.picked(_panelMap);
    var at = ids.indexOf(id);
    if (at < 0) ids.push(id); else ids.splice(at, 1);
    setPicked(_panelMap, ids);
    renderRows();
    syncButton();
  }

  function buildModal() {
    if (document.getElementById('m-bav-modal')) return;
    var wrap = document.createElement('div');
    wrap.id = 'm-bav-modal';
    wrap.innerHTML =
      '<div class="m-bav-box">'
      + '<div class="m-bav-head"><span id="m-bav-title">\u8ff4\u907f\u54ea\u4e9b\u982d\u76ee</span><button type="button" id="m-bav-x">\u2715</button></div>'
      + '<div id="m-bav-list"></div>'
      + '<div class="m-bav-foot"><button type="button" class="m-bav-btn" id="m-bav-clear">\u5168\u90e8\u8ff4\u907f</button></div>'
      + '</div>';
    document.body.appendChild(wrap);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
    document.getElementById('m-bav-x').addEventListener('click', close);
    document.getElementById('m-bav-clear').addEventListener('click', function () {
      setPicked(_panelMap, []); renderRows(); syncButton();
    });
    document.getElementById('m-bav-list').addEventListener('click', function (e) {
      var row = e.target.closest ? e.target.closest('.m-bav-row') : null;
      if (row) toggleId(row.getAttribute('data-id'));
    });
  }

  function openPanel() {
    buildModal();
    _panelMap = curMap();
    var t = document.getElementById('m-bav-title');
    var lab = mapLabel(_panelMap);
    if (t) t.textContent = '\u8ff4\u907f\u54ea\u4e9b\u982d\u76ee' + (lab ? ' · ' + lab : '');
    renderRows();
    document.getElementById('m-bav-modal').style.display = 'flex';
    layer = (window.AFK_UI && AFK_UI.openLayer) ? AFK_UI.openLayer(doClose) : null;   
  }
  function close() { if (layer && window.AFK_UI) AFK_UI.closeLayer(layer); else doClose(); }
  function doClose() {
    layer = null;
    var m = document.getElementById('m-bav-modal');
    if (m) m.style.display = 'none';
  }

  
  
  function syncButton() {
    var b = document.getElementById('m-bav-entry');
    if (!b) return;
    var map = curMap();
    var ids = AFK_BOSSAVOID.picked(map);
    var txt;
    if (!bossesOf(map).length) txt = '\u8ff4\u907f\u5c0d\u8c61\uff1a\u9019\u5f35\u5716\u6c92\u6709\u982d\u76ee';
    else if (!ids.length) txt = '\u8ff4\u907f\u5c0d\u8c61\uff1a\u5168\u90e8';
    else if (ids.length === 1 && DB.mobs[ids[0]]) txt = '\u8ff4\u907f\u5c0d\u8c61\uff1a' + DB.mobs[ids[0]].n;
    else txt = '\u8ff4\u907f\u5c0d\u8c61\uff1a' + ids.length + ' \u96bb';
    if (b.textContent !== txt) b.textContent = txt;
  }

  function injectEntry() {
    if (document.getElementById('m-bav-entry')) { syncButton(); return true; }
    var tp = document.getElementById('set-teleport');
    if (!tp) return false;
    var host = tp.closest('label');
    if (!host || !host.parentElement) return false;
    var b = document.createElement('button');
    b.id = 'm-bav-entry'; b.type = 'button';
    
    
    b.className = 'm-bav-entrybtn col-span-2';
    b.addEventListener('click', openPanel);
    host.parentElement.insertBefore(b, host.nextSibling);
    syncButton();
    return true;
  }

  function injectCss() {
    if (document.getElementById('m-bav-css')) return;
    var st = document.createElement('style');
    st.id = 'm-bav-css';
    
    st.textContent = [
      
      '.m-bav-entrybtn{justify-self:start;margin:2px 0 4px 24px;padding:3px 10px;font-size:12px;font-family:inherit;white-space:nowrap;cursor:pointer;background:#1e293b;border:1px solid #475569;border-radius:6px;color:#93c5fd;}',
      '.m-bav-entrybtn:hover{background:#334155;}',
      '#m-bav-modal{position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:9800;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;padding:14px;}',
      '.m-bav-box{width:100%;max-width:420px;max-height:calc((100dvh - var(--orig-bar-h,0px)) * .9);display:flex;flex-direction:column;overflow:hidden;background:#0f172a;border:1px solid #475569;border-radius:12px;color:#e2e8f0;box-shadow:0 20px 60px rgba(0,0,0,.6);}',
      '.m-bav-head{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;font-size:15px;font-weight:bold;color:#fbbf24;border-bottom:1px solid #334155;}',
      '.m-bav-head button{background:none;border:none;color:#94a3b8;font-size:18px;cursor:pointer;padding:0 4px;flex:none;}',
      '#m-bav-list{flex:1;min-height:80px;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;border-top:1px solid #1e293b;border-bottom:1px solid #1e293b;background:#0b1220;}',
      '.m-bav-row{display:flex;align-items:center;gap:9px;padding:9px 12px;border-bottom:1px solid #1e293b;cursor:pointer;user-select:none;-webkit-user-select:none;}',
      '.m-bav-row:hover{background:#152034;}',
      '.m-bav-row.on{background:#3b2a08;}',
      '.m-bav-cb{flex:none;width:17px;height:17px;border:1px solid #64748b;border-radius:4px;background:#0f172a;position:relative;}',
      '.m-bav-row.on .m-bav-cb{background:#b45309;border-color:#d97706;}',
      '.m-bav-row.on .m-bav-cb::after{content:"\u2713";position:absolute;left:2px;top:-2px;font-size:14px;color:#fff;font-weight:bold;}',
      '.m-bav-nm{flex:1;min-width:0;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
      '.m-bav-lv{color:#64748b;font-size:11px;margin-left:6px;}',
      '.m-bav-empty{padding:26px 14px;text-align:center;color:#64748b;font-size:13px;}',
      '.m-bav-foot{flex:none;display:flex;gap:8px;padding:10px 14px;}',
      '.m-bav-btn{flex:1;cursor:pointer;border-radius:6px;padding:8px 6px;font-size:13px;background:#334155;border:1px solid #475569;color:#e2e8f0;font-family:inherit;}',
      '.m-bav-btn:hover{background:#475569;}',
      '.m-bav-btn:disabled{opacity:.45;cursor:default;background:#334155;}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  function init() {
    injectCss();
    injectEntry();
    
    setInterval(function () { if (document.hidden) return; if (!injectEntry()) return; syncButton(); }, 1500);   
    try { console.log('[AFK-bossavoid] hooks OK \u2014 \u53ea\u8ff4\u907f\u6307\u5b9a\u982d\u76ee\u5df2\u555f\u7528\u3002'); } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-bossavoid.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';
    if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('bossring')) return;   
    if (typeof useItem !== 'function' || typeof hasTeleportRing !== 'function') {
        try { console.warn('[AFK-bossring] \u7f3a\u6838\u5fc3 useItem / hasTeleportRing\uff0c\u81ea\u52d5\u627e BOSS \u505c\u7528\u3002'); } catch (e) {}
        return;
    }

    
    
    
    var LS_OLD = 'afk_bossring_on';
    function validSlot() { var n = +currentSlot; return Number.isInteger(n) && n >= 1; }
    function prefKey() { return 'afk_bossring_on_' + currentSlot; }
    function legacyOn() { try { var v = localStorage.getItem(LS_OLD); return v === null ? true : v === '1'; } catch (e) { return true; } }   
    
    var _cache = {};
    function isOn() {
        if (!validSlot()) return legacyOn();
        if (currentSlot in _cache) return _cache[currentSlot];
        var v;
        try { var raw = localStorage.getItem(prefKey()); v = (raw === null) ? legacyOn() : (raw === '1'); } catch (e) { v = legacyOn(); }
        _cache[currentSlot] = v;
        return v;
    }
    function setOn(v) {
        if (!validSlot()) return;
        try { localStorage.setItem(prefKey(), v ? '1' : '0'); _cache[currentSlot] = !!v; } catch (e) {}
    }
    
    function restoreForSlot() {
        var cb = document.getElementById('set-teleport-boss');
        if (cb) cb.checked = isOn();
    }
    ['loadGame', 'startGame'].forEach(function (fn) {
        var orig = window[fn];
        if (typeof orig !== 'function' || orig.__afkBossring) return;
        var w = function () {
            var r = orig.apply(this, arguments);
            try { restoreForSlot(); } catch (e) {}
            return r;
        };
        w.__afkBossring = true; window[fn] = w;
    });

    
    
    function injectCheckbox() {
        var existing = document.getElementById('set-teleport-boss');
        if (existing) {
            
            var b0 = document.getElementById('set-auto-buy-magicbarrier');
            var box0 = b0 && b0.closest('#afk-autobuy-box');
            if (box0 && !existing.closest('#afk-autobuy-box')) {
                var row0 = existing.closest('label');
                var abRow0 = b0.closest('label');
                if (row0 && abRow0) {
                    row0.className = 'cursor-pointer flex items-center gap-2';
                    abRow0.parentElement.insertBefore(row0, abRow0.nextSibling);
                }
            }
            return;
        }
        var lbl = document.createElement('label');
        lbl.className = 'cursor-pointer flex items-center gap-2';
        lbl.innerHTML = '<input type="checkbox" id="set-teleport-boss" class="w-4 h-4"><span class="text-rose-300">\u50b3\u6212\u81ea\u52d5\u627eBOSS</span><span class="text-xs text-slate-500">\u96e2\u7dda\u4e0d\u5957\u7528</span>';
        var barrier = document.getElementById('set-auto-buy-magicbarrier');
        var abBox = barrier && barrier.closest('#afk-autobuy-box');
        if (abBox) {
            var row = barrier.closest('label');
            row.parentElement.insertBefore(lbl, row.nextSibling);
        } else {
            var anchor = document.getElementById('set-auto-buy-pot');
            if (!anchor) return;
            var host = anchor.closest('label') || anchor.parentElement;
            if (!host || !host.parentElement) return;
            lbl.className = 'cursor-pointer flex items-center gap-2 mt-1 border-t border-slate-700 pt-2 text-sm';
            host.parentElement.insertBefore(lbl, host.nextSibling);
        }
        var cb = lbl.querySelector('#set-teleport-boss');
        cb.checked = isOn();
        cb.addEventListener('change', function () { setOn(cb.checked); });
    }
    setInterval(function () { if (!document.hidden) injectCheckbox(); }, 1500);   
    injectCheckbox();

    function anyBoss() { try { return mapState.mobs.some(function (m) { return m && m.boss && !m._dead; }); } catch (e) { return true; } }
    function excludedMap() {
        try {
            var c = (mapState && mapState.current) || '';
            if (!c) return true;
            if (typeof KING_ROOMS !== 'undefined' && KING_ROOMS[c]) return true;              
            if (typeof isSiegeArea === 'function' && isSiegeArea(c)) return true;              
            if (state && state.riftRun) return true;                                          
            if (state && (state.oblivion || state.antharas || state.prideClimb || state.prideRanked)) return true; 
            if (typeof prideTeleportBlocked === 'function' && prideTeleportBlocked()) return true;
            if (typeof PURE_BOSS_MAPS !== 'undefined' && PURE_BOSS_MAPS.includes(c)) return true;   
            if (typeof HIDDEN_AREA_PARENT !== 'undefined' && HIDDEN_AREA_PARENT[c]) return true;    
            
            if (/^town_/.test(c)) return true;
            return false;
        } catch (e) { return true; }
    }
    
    
    function mapHasBossPool() {
        try { return (DB.maps[mapState.current] || []).some(function (id) { return DB.mobs[id] && DB.mobs[id].boss; }); } catch (e) { return false; }
    }
    
    
    
    
    
    
    
    
    function avoidWanted() {
        try {
            var A = window.AFK_BOSSAVOID;
            if (!A || typeof A.shouldAvoid !== 'function' || typeof A.picked !== 'function') return false;
            var ids = A.picked(mapState.current);
            if (!ids || !ids.length) return false;
            var mobs = mapState.mobs || [];
            
            
            for (var i = 0; i < mobs.length; i++) if (mobs[i] && mobs[i].boss && A.shouldAvoid(mobs[i])) return true;
        } catch (e) {}
        return false;
    }

    
    
    function huntActive() {
        try { return huntEnabled() && !avoidWanted(); } catch (e) { return false; }
    }
    
    
    function huntEnabled() {
        try {
            return !window.GiranCombat?.exploring() && isOn() && typeof state !== 'undefined' && state && state.running && !state.ff
                && hasTeleportRing() && !excludedMap() && mapHasBossPool();
        } catch (e) { return false; }
    }
    window.AFK_BOSSRING = { huntActive: huntActive, huntEnabled: huntEnabled };

    var WAIT_SPAWN_TICKS = 100;      
    var WAIT_BLOCKED_TICKS = 3000;   
    
    
    
    function scrollCount() {
        try { return player.inv.reduce(function (s, i) { return s + ((i && i.id === 'scroll_teleport') ? (i.cnt || 1) : 0); }, 0); } catch (e) { return -1; }
    }

    var _waitUntil = 0;   
    async function tick() {
        try {
            if (!isOn() || window.GiranBookmarks?.scrollFlight) return;
            if (typeof state === 'undefined' || !state || !state.running || state.ff) return;   
            if (typeof mapState === 'undefined' || !mapState || !mapState.mobs) return;
            if (typeof player === 'undefined' || !player || !player.inv) return;
            if (window.GiranCombat?.exploring() || !hasTeleportRing()) return;              
            if (anyBoss()) { _waitUntil = 0; return; }   
            if (mapState.forceBoss) return;              
            if ((state.ticks || 0) < _waitUntil) return; 
            if (excludedMap()) return;                   
            if (!mapHasBossPool()) return;               
            if (state._manualTpUntil && (state.ticks || 0) < state._manualTpUntil) return;   
            var sc = player.inv.find(function (i) { return i && i.id === 'scroll_teleport' && (i.cnt || 1) >= 1; });
            if (!sc) {
                
                try {
                    var cost = shopPrice(DB.items.scroll_teleport.p);
                    if (player.gold >= cost) {
                        player.gold -= cost;
                        gainItem('scroll_teleport', 1, true, true);
                        sc = player.inv.find(function (i) { return i && i.id === 'scroll_teleport' && (i.cnt || 1) >= 1; });
                    }
                } catch (e) {}
            }
            if (!sc) return;                             
            var before = scrollCount();
            var captain=player,map=mapState.current;
            useItem(sc.uid, false, true);                
            if(window.GiranBookmarks?.scrollFlight)await GiranBookmarks.scrollFlight;
            if(player!==captain||mapState.current!==map)return;
            var blocked = (before >= 0 && scrollCount() === before);
            _waitUntil = (state.ticks || 0) + (blocked ? WAIT_BLOCKED_TICKS : WAIT_SPAWN_TICKS);
        } catch (e) {}
    }
    setInterval(tick, 1000);

    try { console.log('[AFK-bossring] hooks OK \u2014 \u50b3\u9001\u63a7\u5236\u6212\u6307\u81ea\u52d5\u627e BOSS \u5df2\u555f\u7528\u3002'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-bossring.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
