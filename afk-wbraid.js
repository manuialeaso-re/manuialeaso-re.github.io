

(function () {
  'use strict';
  var W = window, L = W.__afkLore, K = W.__afkNpcKit, T = W.AFK_TOGGLES;
  if (!L || !K || typeof DB === 'undefined') return;
  if (T && T.register) T.register({ id: 'wbraid', name: '\u591a\u4eba\u8a0e\u4f10', group: '\u904a\u6232\u5167\u5bb9', desc: '\u4e09\u968a\u8a0e\u4f10\u3002' });
  var on = function () { return !T || T.enabled('wbraid'); };
  var MAP = 'afk_wbraid', MAP_N = '\u9060\u5f81\u7684\u6230\u5834', TOWN = 'town_giran', NPC_ID = 'afk_npc_wbraid', NPC_N = '\u9060\u5f81\u968a\u9577 \u857e\u5a1c';
  var BOSS = 'afk_wbraid_boss', REAL_HP = 2e13, WK_POINT = 300, WK_RUNS = 2;
  var POINT = 'afk_raid_point', TICKET = 'afk_relic_ticket', SHARD = 'afk_soul_shard', SOUL = 'afk_wb_soul';
  var RAIDS = {
    giant: { n: '\u5de8\u4eba\u7684\u907a\u8de1', need: '\u968a\u9577\u4e00\u8f49\u4ee5\u4e0a', ok: function (p) { return Number(p.rebirth) >= 1; }, ms: 5 * 60000, cap: 2000000e8, bosses: [['\u907a\u8de1\u7684\u5de8\u4eba\u738b', ['\u5de8\u4eba', '\u5df4\u98a8\u7279']]], loot: [['afk_void_stone', 2], ['afk_guard_dimcrystal', 30]], lootN: '\u7834\u7a7a\u77f3\u3001\u6b21\u5143\u7d50\u6676\uff08\u6212\uff09' },
    twin: { n: '\u96d9\u738b\u4e4b\u9593', need: '\u968a\u9577\u4e8c\u8f49\u4ee5\u4e0a', ok: function (p) { return Number(p.rebirth) >= 2; }, ms: 5 * 60000, cap: 2000000e8, bosses: [['\u767d\u4e4b\u738b', ['\u6b7b\u4ea1\u9a0e\u58eb', '\u5df4\u98a8\u7279']], ['\u9ed1\u4e4b\u738b', ['\u5df4\u98a8\u7279']]], loot: [[SHARD, 10]], lootN: '\u4e4b\u9b42\u788e\u7247' },
    sky: { n: '\u5929\u7a7a\u7684\u88c2\u53e3', need: '\u968a\u9577\u5df2\u9032\u5165\u6b21\u5143\u88c2\u7e2b', ok: function () { try { return !!(W.__afkDimRift && W.__afkDimRift.on()); } catch (e) { return false; } }, ms: 5 * 60000, cap: 2000000e8, bosses: [['\u88c2\u53e3\u7684\u5b88\u671b\u8005', ['\u5b89\u5854\u745e\u65af', '\u5df4\u98a8\u7279']]], loot: [['afk_rd_thread', 3], ['afk_dim_xcrystal', 1]], lootN: '\u5929\u7a7a\u7684\u7e2b\u7dda\u3001\u7570\u5316\u6b21\u5143\u7d50\u6676' }
  };
  
  var MM = W.__afkWbMonth || null, BREAK = 'afk_wbx_break';
  var okR1 = function (p) { return Number(p.rebirth) >= 1; }, okR2 = function (p) { return Number(p.rebirth) >= 2; }, okRift = function () { try { return !!(W.__afkDimRift && W.__afkDimRift.on()); } catch (e) { return false; } };
  var NEED = { 1: ['\u968a\u9577\u4e8c\u8f49\u4ee5\u4e0a', okR2], 2: ['\u968a\u9577\u5df2\u9032\u5165\u6b21\u5143\u88c2\u7e2b', okRift], 3: ['\u968a\u9577\u4e00\u8f49\u4ee5\u4e0a', okR1], 0: ['\u968a\u9577\u4e8c\u8f49\u4ee5\u4e0a', okR2] };
  var LOOT = { twin: [[SHARD, 10]], sky: [['afk_rd_thread', 3], ['afk_dim_xcrystal', 1]], giant: [['afk_void_stone', 2], ['afk_guard_dimcrystal', 30]], brk: [[BREAK, 2]] };
  var LOOT_N = { twin: '\u4e4b\u9b42\u788e\u7247', sky: '\u5929\u7a7a\u7684\u7e2b\u7dda\u3001\u7570\u5316\u6b21\u5143\u7d50\u6676', giant: '\u7834\u7a7a\u77f3\u3001\u6b21\u5143\u7d50\u6676\uff08\u6212\uff09', brk: '\u7834\u5492\u77f3' };
  var addRaid = function (id, wk, slot, n, bosses, mat, mech, tip) {   
    if (RAIDS[id]) { RAIDS[id].wk = wk; RAIDS[id].slot = slot; RAIDS[id].mat = mat; RAIDS[id].mech = mech; RAIDS[id].tip = tip; return; }
    RAIDS[id] = { n: n, need: NEED[slot][0], ok: NEED[slot][1], ms: 5 * 60000, cap: 2000000e8, bosses: bosses, loot: LOOT[mat], lootN: LOOT_N[mat], wk: wk, slot: slot, mat: mat, mech: mech, tip: tip };
  };
  var TIP_W = '\u5f31\u9ede\u6bcf 2 \u5206\u9418\u9732\u51fa\u3001\u85cf\u8d77\u4e00\u6b21\uff1a\u9732\u51fa\u6642\u50b7\u5bb3 ×2\uff0c\u85cf\u8d77\u6642 ×0.5\u3002', TIP_T = '\u5169\u96bb\u738b\u88ab\u524a\u4e0b\u7684\u91cf\u76f8\u5dee\u592a\u591a\u6703\u72c2\u66b4\uff0c\u8981\u5e73\u5747\u5730\u6253\u3002';
  addRaid('twin', 0, 1, '', null, 'twin', 'twin', TIP_T);
  addRaid('dragon', 0, 2, '\u88ab\u4fb5\u8755\u7684\u9f8d\u8c37', [['\u88ab\u4fb5\u8755\u7684\u53e4\u8001\u98db\u9f8d', ['\u9f8d\u4e4b\u8c37\u7684\u53e4\u8001\u98db\u9f8d', '\u98db\u9f8d', '\u5df4\u98a8\u7279']], ['\u88ab\u4fb5\u8755\u7684\u9ed1\u9c57\u5e7c\u9f8d', ['\u9ed1\u9c57\u7684\u5e7c\u9f8d', '\u98db\u9f8d', '\u5df4\u98a8\u7279']]], 'sky', 'twin', TIP_T);
  addRaid('giant', 0, 3, '', null, 'giant', 'weak', TIP_W);
  addRaid('crypt', 1, 1, '\u4e9e\u4e01\u5730\u5e95\u7684\u5bc6\u5ba4', [['\u53cd\u738b\u7684\u8fd1\u885b\u968a\u9577', ['\u9ed1\u9a0e\u58eb\u968a\u9577', '\u5df4\u98a8\u7279']], ['\u53db\u4e82\u7684\u9ed1\u6697\u9577\u8001', ['\u53db\u4e82\u7684\u9ed1\u6697\u9577\u8001', '\u5df4\u98a8\u7279']]], 'twin', 'twin', TIP_T);
  addRaid('mirror', 1, 2, '\u8c61\u7259\u5854\u7684\u93e1\u9580', [['\u93e1\u4e2d\u7684\u54c8\u6c40', ['\u5927\u9b54\u6cd5\u5e2b \u54c8\u6c40', '\u5df4\u98a8\u7279']], ['\u5927\u9b54\u6cd5\u5e2b \u6b50\u6797', ['\u5927\u9b54\u6cd5\u5e2b \u6b50\u6797', '\u5df4\u98a8\u7279']]], 'sky', 'twin', TIP_T);
  addRaid('altar', 1, 3, '\u62c9\u65af\u5854\u5df4\u5fb7\u7684\u796d\u58c7', [['\u6cd5\u4ee4\u8ecd\u738b\u857e\u96c5', ['\u6cd5\u4ee4\u8ecd\u738b\u857e\u96c5', '\u5df4\u98a8\u7279']], ['\u51a5\u6cd5\u8ecd\u738b\u6d77\u9732\u62dc', ['\u51a5\u6cd5\u8ecd\u738b\u6d77\u9732\u62dc', '\u5df4\u98a8\u7279']]], 'giant', 'twin', TIP_T);
  addRaid('thebes', 2, 1, '\u5e95\u6bd4\u65af\u7684\u6c99\u4e4b\u795e\u6bbf', [['\u5e95\u6bd4\u65af \u8cc0\u6d1b\u65af', ['\u5e95\u6bd4\u65af \u8cc0\u6d1b\u65af', '\u5df4\u98a8\u7279']], ['\u6c99\u66b4\u7684\u7345\u8eab\u4eba\u9762', ['\u6c99\u66b4\u7684\u7345\u8eab\u4eba\u9762', '\u5df4\u98a8\u7279']]], 'twin', 'twin', TIP_T);
  addRaid('tikal', 2, 2, '\u63d0\u5361\u723e\u7684\u7fbd\u86c7\u796d\u58c7', [['\u7fbd\u86c7\u7684\u796d\u53f8 \u5eab\u5eab', ['\u7fbd\u86c7\u7684\u796d\u53f8 \u5eab\u5eab', '\u5df4\u98a8\u7279']], ['\u63d0\u5361\u723e\u7684\u96cc\u86c7', ['\u63d0\u5361\u723e\u6770\u5f17\u96f7\u5eab(\u96cc)', '\u5df4\u98a8\u7279']]], 'sky', 'twin', TIP_T);
  addRaid('yokai', 2, 3, '\u65e5\u51fa\u4e4b\u570b\u7684\u767e\u9b3c\u591c\u884c', [['\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u7389\u85fb', ['\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u7389\u85fb', '\u5df4\u98a8\u7279']], ['\u7121\u540d\u7684\u843d\u6b66\u8005', ['\u7121\u540d\u7684\u843d\u6b66\u8005', '\u5df4\u98a8\u7279']]], 'giant', 'twin', TIP_T);
  addRaid('bayun', 3, 1, '\u62dc\u6eab\u4e4b\u5854', [['\u80cc\u8a93\u7684\u9280\u9a0e\u58eb \u6b50\u5fb7', ['\u80cc\u8a93\u7684\u9280\u9a0e\u58eb \u6b50\u5fb7', '\u5df4\u98a8\u7279']], ['\u641c\u5c0b\u4e4b\u5149', ['\u641c\u5c0b\u4e4b\u5149', '\u5df4\u98a8\u7279']]], 'twin', 'twin', TIP_T);
  addRaid('sky', 3, 2, '', null, 'sky', '', '');
  addRaid('roots', 3, 3, '\u4e16\u754c\u4e4b\u6a39\u7684\u6839\u8108', [['\u58ae\u843d\u7684\u6a39\u5996 \u9edb\u83c8', ['\u58ae\u843d\u7684\u6a39\u5996 \u9edb\u83c8', '\u5df4\u98a8\u7279']], ['\u5cf6\u5dbc\u7684\u8001\u6a39\u7cbe \u54e5\u502b', ['\u5cf6\u5dbc\u7684\u8001\u6a39\u7cbe \u54e5\u502b', '\u5df4\u98a8\u7279']]], 'giant', 'twin', TIP_T);
  ['\u7570\u754c\u7684\u963f\u7d0d\u91d1', '\u8150\u5316\u7684\u963f\u7d0d\u91d1', '\u6642\u7a7a\u7684\u963f\u7d0d\u91d1', '\u7834\u788e\u5730\u7344\u7684\u963f\u7d0d\u91d1'].forEach(function (nm, wk) { addRaid('anakin' + wk, wk, 0, nm, [[nm, ['\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1', '\u5df4\u98a8\u7279']]], 'brk', 'weak', TIP_W); });
  
  
  var POINTER = 'afk_wander_pointer', PT_NEED = 5, PT_MS = 10 * 60000, CLOSED = !!W.__afkOnlineClosed;
  L.addItem(POINTER, { n: '\u6642\u7a7a\u6307\u91dd', type: 'misc', c: 'text-sky-300', img: 'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png', noUse: true, noTrade: true, noSell: true, d: '\u9019\u4e00\u7248\u7528\u4e0d\u5230\uff0c\u6703\u4fdd\u7559\u5728\u5b58\u6a94\u88e1\u3002' });
  var ptHave = function () { return K.have(POINTER) || 0; };
  var RDAYS = { 1: [1, 4], 2: [2, 5], 3: [3, 6], 0: [0] }, RDAY_N = { 1: '\u9031\u4e00\u3001\u9031\u56db', 2: '\u9031\u4e8c\u3001\u9031\u4e94', 3: '\u9031\u4e09\u3001\u9031\u516d', 0: '\u9031\u65e5' };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = K.esc, sys = L.sys;
  var fmt = function (n) { return Math.floor(Number(n) || 0).toLocaleString(); };
  var cm = function (x) { try { return x.toLocaleString('en-US', { maximumFractionDigits: 2 }); } catch (e) { return String(x); } };
  var big = function (n) { n = Number(n) || 0; return n >= 1e16 ? cm(Math.floor(n / 1e14) / 100) + ' \u4eac' : n >= 1e12 ? cm(Math.floor(n / 1e10) / 100) + ' \u5146' : n >= 1e8 ? cm(Math.floor(n / 1e6) / 100) + ' \u5104' : n >= 1e4 ? cm(Math.floor(n / 100) / 100) + ' \u842c' : fmt(n); };
  var mmss = function (ms) { var s = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s / 60); s %= 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; };
  var tw = function () { return new Date(Date.now() + 8 * 3600000); };
  var TN = function () { try { var s0 = P() && P().afkWbRaid, r = s0 && s0.run; if (r && !r.done && r.start) return r.start + (r.ticks || 0) * 100; } catch (e) {} return Date.now(); };
  var weekKey = function () { var d = tw(), wd = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - wd); return d.toISOString().slice(0, 10); };
  var FREE = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && !(function () { try { return sessionStorage.getItem('wbRaidLiveTest'); } catch (e) { return null; } })();   
  var wkNow = function () { return MM ? MM.weekIdx() : 0; };
  var openDay = function (id) { if (FREE || (W.__giranTester && /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && W.__wbRaidAnyDay)) return true; var c = RAIDS[id]; if (!c) return false; var d = MM ? MM.wdOf() : tw().getUTCDay(); return c.wk === wkNow() && (RDAYS[c.slot] || []).indexOf(d) >= 0; };
  var dayN = function (id) { var c = RAIDS[id]; return c ? '\u7b2c ' + (c.wk + 1) + ' \u9031\u7684' + RDAY_N[c.slot] : ''; };   

  L.addItem(POINT, { n: '\u8a0e\u4f10\u9ede\u6578', type: 'misc', c: 'text-amber-300', img: 'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png', noUse: true, d: '\u9019\u4e00\u7248\u7528\u4e0d\u5230\uff0c\u6703\u4fdd\u7559\u5728\u5b58\u6a94\u88e1\u3002' });
  L.addItem(TICKET, { n: '\u907a\u7269\u81ea\u9078\u5377', type: 'misc', c: 'text-yellow-300', img: 'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png', noUse: true, d: '\u9019\u4e00\u7248\u7528\u4e0d\u5230\uff0c\u6703\u4fdd\u7559\u5728\u5b58\u6a94\u88e1\u3002' });
  L.addItem(SHARD, { n: '\u4e4b\u9b42\u788e\u7247', type: 'misc', c: 'text-sky-300', img: 'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png', noUse: true, d: '\u96d9\u738b\u4e4b\u9593\u6563\u843d\u7684\u9b42\u4e4b\u788e\u7247\uff0c\u4e4b\u9b42\u9032\u968e\u7684\u6750\u6599\u3002' });

  
  var protoByNames = function (names) { for (var i = 0; i < names.length; i++) for (var k in DB.mobs) if (DB.mobs[k] && DB.mobs[k].n === names[i] && !DB.mobs[k].afkWbRaid && !DB.mobs[k].afkWorldBoss) return k; return null; };
  
  var ownLook = function (name, hasArt) {
    var G = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
    try { var fx = G('BOSS_ENTRANCE_FX'); if (fx && fx[name]) fx[name] = Object.assign({}, fx[name], { label: name }); } catch (e) {}
    if (!hasArt) return;
    ['MOB_ANIM_SPRITE_SHADOW', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_BIG', 'MOB_ANIM_SMALL', 'MOB_ANIM_BAKED_SHADOW'].map(G).forEach(function (s) { try { if (s && s.delete) s.delete(name); } catch (e) {} });
    ['MOB_YLIFT', 'MOB_ANIM_SKILL_FX', 'MOB_ANIM_DEATH_FX'].map(G).forEach(function (o) { try { if (o) delete o[name]; } catch (e) {} });
  };
  
  var regPlate = function () {
    try {
      var pv = W.AFK_DIMENSION_VIEW && W.AFK_DIMENSION_VIEW.paintings; if (!pv || pv[MAP]) return;
      pv[MAP] = { outline: [[8, 58], [25, 50], [50, 48], [75, 50], [92, 58], [96, 68], [85, 80], [68, 88], [32, 88], [15, 80], [4, 68]].map(function (q) { return [q[0] / 100, q[1] / 100]; }), start: [0.5, 0.68], front: [], holes: [] };
    } catch (e) {}
  };
  try { regPlate(); W.addEventListener('load', regPlate); setTimeout(regPlate, 3000); } catch (e) {}
  var RAID_ART = { '\u907a\u8de1\u7684\u5de8\u4eba\u738b': 1, '\u767d\u4e4b\u738b': 1, '\u9ed1\u4e4b\u738b': 1, '\u88c2\u53e3\u7684\u5b88\u671b\u8005': 1,
    
    '\u7570\u754c\u7684\u963f\u7d0d\u91d1': '\u8a0e\u4f10_\u7570\u754c\u7684\u963f\u7d0d\u91d1', '\u8150\u5316\u7684\u963f\u7d0d\u91d1': '\u8a0e\u4f10_\u8150\u5316\u7684\u963f\u7d0d\u91d1', '\u6642\u7a7a\u7684\u963f\u7d0d\u91d1': '\u8a0e\u4f10_\u6642\u7a7a\u7684\u963f\u7d0d\u91d1', '\u7834\u788e\u5730\u7344\u7684\u963f\u7d0d\u91d1': '\u8a0e\u4f10_\u7834\u788e\u5730\u7344\u7684\u963f\u7d0d\u91d1' };
  var defineBosses = function (cfg) {
    cfg.bosses.forEach(function (b, i) {
      var id = i ? BOSS + '_' + i : BOSS, pk = protoByNames(b[1]), base = pk ? JSON.parse(JSON.stringify(DB.mobs[pk])) : {};
      Object.keys(base).forEach(function (k) { if (/^(n|afkTtmi|hard|img|transformTo|regenHp|regenFix|regenEvery)$/.test(k) || /drop|loot|item/i.test(k)) delete base[k]; });
      DB.mobs[id] = Object.assign(base, { n: b[0], boss: true, s: 'L', e: 'none', lv: 100, hp: REAL_HP, ac: -90, mr: 120, exp: 0, goldMin: 0, goldMax: 0, noGold: true, beh: '\u4e3b\u52d5', afkWbRaid: true });
      if (pk && DB.mobs[pk].img) DB.mobs[id].img = DB.mobs[pk].img;
      try { L.aliasAnim(b[0], pk ? DB.mobs[pk].n : b[1][0]); } catch (e) {}
      
      var af = RAID_ART[b[0]] === 1 ? b[0] : RAID_ART[b[0]];
      if (af) { try { if (typeof MOB_ANIM_8DIR !== 'undefined') { MOB_ANIM_8DIR.add(b[0]); MOB_ANIM_8DIR.add(af); } try { if (typeof MOB_ANIM_NAMES !== 'undefined') { MOB_ANIM_NAMES.add(b[0]); MOB_ANIM_NAMES.add(af); } } catch (e1) {} if (typeof MOB_ANIM_ALIAS !== 'undefined') { if (af === b[0]) delete MOB_ANIM_ALIAS[b[0]]; else MOB_ANIM_ALIAS[b[0]] = af; } DB.mobs[id].img = 'assets/anim/' + af + '/d5/idle_0.png'; } catch (e) {} }
      ownLook(b[0], !!RAID_ART[b[0]]);
      try { if (af && W.__afkWorldBoss && W.__afkWorldBoss.regArt) W.__afkWorldBoss.regArt(af); if (af && W.__afkArtBig) W.__afkArtBig.set(b[0], (b[0] === '\u907a\u8de1\u7684\u5de8\u4eba\u738b' || /^\u8a0e\u4f10_/.test(af)) ? 'afk-art-huge' : 'afk-art-big'); } catch (e2) {}
    });
  };
  (function () {
    defineBosses(RAIDS.giant);
    DB.maps[MAP] = [BOSS];
    try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
    try { SPECIAL_AREA_BG[MAP] = 'world/art/wb/scene/expedition_battlefield.jpg'; } catch (e) {}
    try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = MAP_N; } catch (e) {}
    try { if (typeof MAP_DESC !== 'undefined') MAP_DESC[MAP] = '\u9060\u5f81\u968a\u8f2a\u756a\u4e0a\u9663\u7684\u6230\u5834\u3002\u738b\u4e0d\u6703\u5012\u4e0b\uff0c\u53ea\u80fd\u5728\u6642\u9593\u5167\u76e1\u91cf\u524a\u4e0b\u7260\u7684\u529b\u91cf\u3002'; } catch (e) {}
  })();
  var here = function () { return typeof mapState !== 'undefined' && mapState.current === MAP; };

  var store = function () {
    var p = P(); if (!p) return null;
    var s = p.afkWbRaid; if (!s || typeof s !== 'object') s = p.afkWbRaid = {};
    var w = weekKey();
    if (s.week !== w) { s.week = w; s.runs = {}; s.wkPoint = 0; s.wkZodiac = 0; }
    if (!s.runs || typeof s.runs !== 'object') s.runs = {};
    s.wkPoint = Math.max(0, Math.floor(Number(s.wkPoint) || 0));
    return s;
  };
  var run = function () { var p = P(), s = p && p.afkWbRaid; return s && s.run && !s.run.done ? s.run : null; };
  var active = function () { return !!run() && here(); };
  var bosses = function () { return (mapState.mobs || []).filter(function (m) { return m && m.afkWbRaid && m._wr; }); };
  var castAnim = function () { try { if (state.ff || typeof _mobAnimTrigger !== 'function') return; bosses().forEach(function (m) { _mobAnimTrigger(m, 'skill'); }); } catch (e) {} };
  var lost = function (m) { return Math.max(0, (Number(m.hp) || 0) - Math.max(0, Number(m.curHp) || 0)); };
  
  var mates = function () { var p = P(); return ((p && p.allies) || []).filter(function (a) { return a && a.cls; }); };
  var keyOf = function (a) { return String(a._slot || a.name || a._allyName || ''); };
  
  var TEAM_MATES = 2;
  var pickKeys = function () {
    var s = store(), ms = mates(), have = ms.map(keyOf), keys = ((s && Array.isArray(s.pick)) ? s.pick : []).filter(function (k, i, arr) { return have.indexOf(k) >= 0 && arr.indexOf(k) === i; }).slice(0, TEAM_MATES);
    have.forEach(function (k) { if (keys.length < TEAM_MATES && keys.indexOf(k) < 0) keys.push(k); });
    return keys;
  };
  var togglePick = function (k) {
    var s = store(); if (!s) return ''; var keys = pickKeys(), i = keys.indexOf(k);
    if (i >= 0) keys.splice(i, 1);
    else { if (mates().map(keyOf).indexOf(k) < 0) return ''; if (keys.length >= TEAM_MATES) keys.shift(); keys.push(k); }
    s.pick = keys; try { saveGame(); } catch (e) {} return '';
  };
  var teams = function () { var keys = pickKeys(); return [mates().filter(function (a) { return keys.indexOf(keyOf(a)) >= 0; })]; };
  
  var raidBench = null;
  var raidStow = function () { var p = P(), r = run(); if (!p || !r || raidBench) return; var keys = (r.teamKeys && r.teamKeys[0]) || [], all = p.allies || []; raidBench = { owner: p, list: all }; p.allies = all.filter(function (a) { return a && keys.indexOf(keyOf(a)) >= 0; }); try { calcStats(); } catch (e) {} try { if (typeof updateUI === 'function') updateUI(); } catch (e) {} try { if (typeof renderSquadPanel === 'function') renderSquadPanel(); } catch (e) {} };
  var raidBack = function () { if (!raidBench) return; var b = raidBench; raidBench = null; try { if (b.owner) b.owner.allies = b.list; } catch (e) {} try { calcStats(); } catch (e) {} try { if (typeof updateUI === 'function') updateUI(); } catch (e) {} try { if (typeof renderSquadPanel === 'function') renderSquadPanel(); } catch (e) {} };
  if (typeof W.saveGame === 'function' && !W.saveGame.__wrBench) {
    var oSaveBench = W.saveGame;
    W.saveGame = function () {
      if (!raidBench || P() !== raidBench.owner) return oSaveBench.apply(this, arguments);
      var cur = raidBench.owner.allies; raidBench.owner.allies = raidBench.list;   
      try { return oSaveBench.apply(this, arguments); } finally { raidBench.owner.allies = cur; }
    };
    W.saveGame.__wrBench = 1; Object.keys(oSaveBench).forEach(function (k) { if (!(k in W.saveGame)) W.saveGame[k] = oSaveBench[k]; });
    try { (0, eval)('saveGame = window.saveGame'); } catch (e) {}
  }
  setInterval(function () { try { if (run() && here()) { if (!raidBench) raidStow(); } else if (raidBench) raidBack(); } catch (e) {} }, 300);
  var onField = function (a) { var r = run(); if (!r) return true; return (r.teamKeys[r.team] || []).indexOf(keyOf(a)) >= 0; };
  var alive = function (a) { return !a._downed && (Number(a.curHp) || 0) > 0; };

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
  
  var ST = function () { return W.__afkWbStage || null; };
  var p4Of = function (r) { return TOTAL_CAP * ((r && r.hpm) || 1); };
  var phR = function (r) { var S = ST(); return S && S.phaseOf ? S.phaseOf((r.score || 0) * 3, p4Of(r)) : 1; };
  var phAtkR = function (r) { var S = ST(); return S && S.phAtk && r ? S.phAtk(r.ph || 1) : 1; };
  var phUpR = function (r) {
    var S = ST(), ph = phR(r), old = r.ph || 1; if (!S || ph <= old) return;
    var a0 = S.phAtk(old), a1 = S.phAtk(ph); r.ph = ph;
    bosses().forEach(function (m) { if (Array.isArray(m.dmg)) m.dmg = [m.dmg[0], Math.max(2, Math.round(m.dmg[1] * a1 / a0))]; m.atkSpd = Math.max(0.2, (Number(m.atkSpd) || 1.6) * 0.9); });
    sys('<span class="font-bold" style="color:#f472b6">\u2694\ufe0f \u7167\u4f60\u9019\u968a\u7684\u9032\u5ea6\uff0c' + esc(RAIDS[r.id].n) + '\u7684\u738b\u9032\u5165\u7b2c ' + ph + ' \u968e\u6bb5\uff08\u4e09\u968a\u90fd\u9019\u6a23\u6253\uff1d\u5b8c\u6210 ' + S.phasePct(ph) + '%\uff09\uff01\u653b\u64ca +' + Math.round((a1 - 1) * 100) + '%\u3001\u51fa\u624b\u66f4\u5feb\u3002</span>');
  };
  var placeBosses = function () {
    var p = P(), r = run(), cfg = RAIDS[r.id], lv = Math.max(80, Number(p && p.lv) || 80), k = lv / 100;
    defineBosses(cfg);
    var slots = cfg.bosses.length === 2 ? [1, 3] : [2];
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null];
    cfg.bosses.forEach(function (b, i) {
      var id = i ? BOSS + '_' + i : BOSS, base = JSON.parse(JSON.stringify(DB.mobs[id]));
      base.lv = lv;
      if (Array.isArray(base.dmg)) base.dmg = [base.dmg[0], Math.max(2, Math.round(base.dmg[1] * k * 1.2 * (r.rage ? 2 : 1) * phAtkR(r)))];
      base.hit = Math.round((base.hit || 60) * k * 1.2); base.db = Math.round((base.db || 0) * k);
      L.boss.place(slots[i], base, { mobId: id, afkWbRaid: true, _wr: 1, _wrI: i, _rrBorn: 1, _rrBar: 2, _rrShield: 0, _rrShieldMax: 0 });   
    });
    try { mapState.targetIdx = slots[0]; } catch (e) {}
    try { if (!state.ff) renderMobs(); } catch (e) {}
  };
  var ffBusy = function () { try { return !!(W.__afk && typeof W.__afk.busy === 'function' && W.__afk.busy()); } catch (e) { return false; } };   
  
  var sealNote = function (allies, what) {
    try {
      if (!W.__afkSealedEq) return ''; var p = P(); if (!p) return '';
      var sN = W.__afkSealedEq(p), sA = 0, inf = W.__afkAcSealInfo ? W.__afkAcSealInfo(p) : null;
      (allies || []).forEach(function (a) { if (a && a !== p) sA += W.__afkSealedEq(a); });
      if (!sN && !sA) return '';
      var t = [];
      if (sN) t.push('\u4f60\u8eab\u4e0a\u6709 ' + sN + ' \u4ef6\u5c01\u5370\u7684\u88dd\u5099' + (inf && inf.out ? '\uff08\u9020\u6210\u50b7\u5bb3 \u2212' + Math.round(inf.out * 100) + '%\u3001\u53d7\u5230\u50b7\u5bb3 +' + Math.round(inf.inn * 100) + '%\uff09' : ''));
      if (sA) t.push(what + '\u8eab\u4e0a\u5171\u6709 ' + sA + ' \u4ef6\u5c01\u5370\u7684\u88dd\u5099\uff08\u5404\u81ea\u6253\u6298\uff09');
      return t.join('\uff0c') + '\u3002\u53ef\u4ee5\u7167\u5e38\u6311\u6230\uff0c\u53ea\u662f\u50b7\u5bb3\u6703\u6e1b\u5c11\uff1b\u5378\u4e0b\u6216\u7b49\u5c01\u5370\u89e3\u9664\u5c31\u6062\u5fa9\u3002';
    } catch (e) { return ''; }
  };
  var why = function (id) {
    var p = P(), s = store(), cfg = RAIDS[id]; if (!p || !s || !cfg) return '\u6c92\u6709\u89d2\u8272';
    if (!on()) return '\u591a\u4eba\u526f\u672c\u76ee\u524d\u95dc\u9589\u4e2d';
    if (CLOSED) {   
      if (p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u8a0e\u4f10\u526f\u672c';
      if (p.dead) return '\u5012\u4e0b\u7684\u6642\u5019\u4e0d\u80fd\u51fa\u767c';
      if (run() || (W.__afkWorldBoss && W.__afkWorldBoss.run())) return '\u4e0a\u4e00\u5834\u9084\u6c92\u7d50\u675f';
      try { if (typeof currentRoleMercenaryEmployer === 'function' && currentRoleMercenaryEmployer()) return '\u53d7\u50f1\u7576\u50ad\u5175\u7684\u6642\u5019\u4e0d\u80fd\u51fa\u767c\uff0c\u5148\u89e3\u6563\u50ad\u5175\u5951\u7d04'; } catch (e) {}
      if (ffBusy()) return '\u96e2\u7dda\u639b\u6a5f\u9084\u5728\u7d50\u7b97\uff0c\u7b49\u5b83\u8dd1\u5b8c\u518d\u4f86';
      if (!cfg.ok(p)) return '\u9700\u8981' + cfg.need;
      if (ptHave() < PT_NEED) return '\u6642\u7a7a\u6307\u91dd\u4e0d\u5920\uff08\u9700\u8981 ' + PT_NEED + ' \u500b\uff0c\u8eab\u4e0a ' + ptHave() + ' \u500b\uff09';
      return '';
    }
    if (p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u591a\u4eba\u526f\u672c';
    
    if (p.dead) return '\u5012\u4e0b\u7684\u6642\u5019\u4e0d\u80fd\u51fa\u767c';
    if (run() || (W.__afkWorldBoss && W.__afkWorldBoss.run())) return '\u4e0a\u4e00\u5834\u9084\u6c92\u7d50\u675f';
    try { if (typeof currentRoleMercenaryEmployer === 'function' && currentRoleMercenaryEmployer()) return '\u53d7\u50f1\u7576\u50ad\u5175\u7684\u6642\u5019\u4e0d\u80fd\u51fa\u767c\uff0c\u5148\u89e3\u6563\u50ad\u5175\u5951\u7d04'; } catch (e) {}
    if (ffBusy()) return '\u96e2\u7dda\u639b\u6a5f\u9084\u5728\u7d50\u7b97\uff0c\u7b49\u5b83\u8dd1\u5b8c\u518d\u4f86';
    if (!openDay(id)) return '\u53ea\u5728' + dayN(id) + '\u958b\u653e';
    if (!cfg.ok(p)) return '\u9700\u8981' + cfg.need;
    if (teams()[0].length < TEAM_MATES) return '\u8981\u5e36 ' + TEAM_MATES + ' \u540d\u50ad\u5175\u624d\u80fd\u51fa\u767c\uff0c\u968a\u4f0d\u88e1\u7684\u50ad\u5175\u4e0d\u5920';   
    if (!FREE && s.dayRun === dayKey()) return '\u4eca\u5929\u5df2\u7d93\u51fa\u6230\u904e\u4e86\uff0c\u7d50\u679c\u5728 0:00 \u622a\u6b62\u5f8c\u516c\u5e03';
    return '';
  };
  var enter = function (id) {
    regPlate();
    var p = P(), s = store(), w = why(id), cfg = RAIDS[id]; if (w) { sys('<span class="text-rose-300">' + esc(w) + '\u3002</span>'); return false; }
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    try { if (typeof closeTownFloatWindow === 'function') closeTownFloatWindow(); } catch (e) {}
    var tm = teams();
    try { var sn0 = sealNote(tm[0] || [], '\u51fa\u6230\u7684\u50ad\u5175'); if (sn0) sys('<span class="text-amber-300">\ud83d\udd12 ' + esc(sn0) + '</span>'); } catch (eSN) {}
    if (CLOSED) { if (!K.take(POINTER, PT_NEED)) { sys('<span class="text-rose-300">\u6642\u7a7a\u6307\u91dd\u4e0d\u5920\u3002</span>'); return false; } }
    else { s.runs[id] = (Number(s.runs[id]) || 0) + 1; s.dayRun = dayKey(); }
    var wst = W.__afkWbStage ? W.__afkWbStage.get('raid') : 1;   
    s.run = { stage: wst, hpm: W.__afkWbStage ? (W.__afkWbStage.kOf ? W.__afkWbStage.kOf('raid') : W.__afkWbStage.hp('raid', wst)) : 1, sup: 1,     id: id, start: Date.now(), until: Date.now() + (CLOSED ? PT_MS : cfg.ms), team: 0, teamAt: Date.now(), teamKeys: tm.map(function (t) { return t.map(keyOf); }), teamNames: tm.map(function (t) { return t.map(function (a) { return String(a.name || a._allyName || '\u5925\u4f34'); }); }), score: 0, raw: 0, part: [0, 0], last: [0, 0], weak: 0, weakAt: Date.now(), done: false };
    mapState.current = MAP; p.lastBattleMap = MAP; mapState.forceBoss = false;
    placeBosses();
    try { raidStow(); } catch (eS) {}
    if (CLOSED) sys('<span class="font-bold" style="color:#93c5fd">\ud83e\udded \u6642\u7a7a\u6307\u91dd\u627e\u5230\u4e86\u300c' + esc(cfg.n) + '\u300d\uff01' + ((s.run.teamNames[0] || []).length ? '\u4f60\u548c ' + esc(s.run.teamNames[0].join('\u3001')) + ' \u4e0a\u5834' : '\u4f60\u4e00\u500b\u4eba\u4e0a\u5834') + '\uff0c\u6253 10 \u5206\u9418\uff0c\u7d50\u675f\u99ac\u4e0a\u7d50\u7b97\u3002</span>');
    else sys('<span class="font-bold" style="color:#93c5fd">\u2694\ufe0f \u9060\u5f81\u958b\u59cb\uff1a' + esc(cfg.n) + '\u3002\u4f60\u548c ' + ((s.run.teamNames[0] || []).join('\u3001') || '\uff08\u6c92\u6709\u50ad\u5175\uff09') + ' \u4e0a\u5834\uff0c\u6253 5 \u5206\u9418\uff1b\u53e6\u5916\u5169\u968a\u7531\u5176\u4ed6\u73a9\u5bb6\u51fa\u6230\uff0c0:00 \u622a\u6b62\u5f8c\u5408\u8a08\u3002</span>');
    try { if (typeof _vfxClearAll === 'function') _vfxClearAll(); } catch (e) {}
    try { calcStats(); } catch (e) {}
    showBattle(); hud();
    return true;
  };
  var pointerGo = function () {
    var p = P(); if (!p) return false;
    var ok = Object.keys(RAIDS).filter(function (id) { var c = RAIDS[id]; return c && c.bosses && c.ok(p); });
    if (!ok.length) { sys('<span class="text-rose-300">\u76ee\u524d\u6c92\u6709\u4f60\u7b26\u5408\u689d\u4ef6\u7684\u8a0e\u4f10\u526f\u672c\uff08\u81f3\u5c11\u8981\u4e00\u8f49\uff09\u3002</span>'); return false; }
    return enter(ok[Math.floor(Math.random() * ok.length)]);
  };
  var nextTeam = function (reason) {
    var r = run(); if (!r) return false;
    if (r.team + 1 >= r.teamKeys.length) return false;
    r.team++; r.teamAt = TN();
    sys('<span class="font-bold" style="color:#93c5fd">\u2694\ufe0f ' + (reason === 'down' ? '\u9019\u4e00\u968a\u7684\u5925\u4f34\u90fd\u5012\u4e0b\u4e86\uff0c' : reason === 'time' ? '\u9019\u4e00\u968a\u7684\u6642\u9593\u5230\u4e86\uff0c' : reason === 'weak' ? '\u8ddf\u8457\u5f31\u9ede\uff0c' : '') + '\u63db\u7b2c ' + (r.team + 1) + ' \u968a\u4e0a\u5834\uff08\u4f60\u3001' + esc(r.teamNames[r.team].join('\u3001')) + '\uff09\u3002</span>');
    hud(); return true;
  };
  var give = function (id, n) { if (!(n > 0) || !DB.items[id]) return 0; try { gainItem(id, n, true, true); return n; } catch (e) { console.warn('[AFK-wbraid] \u767c\u734e', e); return 0; } };
  var cfg0 = function (r) { return RAIDS[r.id] || { ms: 5 * 60000 }; };
  
  
  var TOTAL_CAP = 2e14,                     SUBMIT_MAX = 6e15    , NPC_K = 0.6;
  
  var API = '';
  var uidOf = function () { try { var k = 'afk_wbr_uid', v = localStorage.getItem(k); if (!v || !/^[a-z0-9]{16,40}$/.test(v)) { v = ''; var a = new Uint8Array(12); crypto.getRandomValues(a); for (var i = 0; i < a.length; i++) v += ('0' + a[i].toString(16)).slice(-2); localStorage.setItem(k, v); } return v; } catch (e) { return ''; } };
  var submit = function (e) {
    if (W.__afkOnlineClosed) { e.sent = 0; e.ready = 1; return; }   
    if (FREE || e.sent || e.day !== dayKey() || !uidOf()) return;
    if (!(e.dmg > 0)) { e.sent = 0; e.ready = 1; return; }   
    e.sent = 2;
    fetch(API + '/raid/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid: uidOf(), hb: (function () { try { return (JSON.parse(localStorage.getItem('afk_hb_id') || 'null') || {}).uid || ''; } catch (x) { return ''; } })(), hbt: (function () { try { return (JSON.parse(localStorage.getItem('afk_hb_id') || 'null') || {}).token || ''; } catch (x) { return ''; } })(),     name: (P() || {}).name || '', boss: e.id, dmg: e.dmg }) })
      .then(function (r) { return r.json(); }).then(function (j) { e.sent = j && j.ok ? 1 : 0; if (!e.sent && j && /\u9396\u5b9a/.test(j.error || '')) { e.locked = 1; e.sent = 1; e.ready = 1; } if (e.sent) { try { saveGame(); } catch (x) {} } }).catch(function () { e.sent = 0; });   
  };
  var asking = false;
  var resolve = function () {
    var s = store(); if (FREE || asking || !s || !Array.isArray(s.pend)) return;
    var today = dayKey();
    s.pend.forEach(function (e) { if (e.day === today && !e.sent) submit(e); });
    if (W.__afkOnlineClosed) { s.pend.forEach(function (x) { if (x.day !== '\u6e2c\u8a66') x.ready = 1; }); return; }
    var e = s.pend.filter(function (x) { return x.day !== '\u6e2c\u8a66' && x.day < today && !x.ready; })[0]; if (!e) return;
    if (!e.sent || Date.now() - e.at > 3 * 86400000 || !uidOf()) { e.ready = 1; return; }   
    asking = true;
    fetch(API + '/raid/result?uid=' + uidOf() + '&day=' + e.day).then(function (r) { return r.json(); }).then(function (j) {
      asking = false;
      if (j && j.ok && Array.isArray(j.teams) && j.teams.length === 3) { e.top = j.top || null; e.teams = j.teams.map(function (t) { return { n: String(t.n || '\u968a\u4f0d').slice(0, 24), d: Math.max(0, Math.min(SUBMIT_MAX * hpmOf(e), Number(t.d) || 0)), me: !!t.me, npc: !!t.npc }; }); e.ready = 1; }
      else if (j && j.none) e.ready = 1;
    }).catch(function () { asking = false; });
  };
  var dayKey = function (t) { return new Date((t || Date.now()) + 8 * 3600000).toISOString().slice(0, 10); };
  var hpmOf = function (e) { if (e && Number(e.hpm) >= 1) return Number(e.hpm); var S = W.__afkWbStage; return S ? (S.legacyHp ? S.legacyHp('raid', (e && e.stage) || 1) : S.hp('raid', (e && e.stage) || 1)) : 1; };   
  
  var MY_MAT = {
    giant: [[['afk_guard_dimcrystal', 5]], [['afk_guard_dimcrystal', 10]], [['afk_void_stone', 1], ['afk_guard_dimcrystal', 10]], [['afk_void_stone', 1], ['afk_guard_dimcrystal', 15]], [['afk_void_stone', 1], ['afk_guard_dimcrystal', 20]]],
    twin: [[[SHARD, 1]], [[SHARD, 2]], [[SHARD, 3]], [[SHARD, 4]], [[SHARD, 5]]],
    sky: [[['afk_rd_thread', 1]], [['afk_rd_thread', 1]], [['afk_rd_thread', 2]], [['afk_rd_thread', 2]], [['afk_rd_thread', 2], ['afk_dim_xcrystal', 1]]],
    brk: [[[BREAK, 1]], [[BREAK, 1]], [[BREAK, 2]], [[BREAK, 3]], [[BREAK, 4]]]   
  };
  var myScore = function (mine, teams) {
    var a = 0, lv = [[1e14, 15], [1e13, 13], [1e12, 11], [1e11, 9], [1e10, 7], [1e9, 5], [1e8, 3]];
    for (var i = 0; i < lv.length; i++) if (mine >= lv[i][0]) { a = lv[i][1]; break; }
    var top = mine; (teams || []).forEach(function (t) { if (t && !t.npc && !t.me && Number(t.d) > top) top = Number(t.d); });
    var q = top > 0 ? mine / top : 0, b = !(mine > 0) ? 0 : q >= 0.9 ? 10 : q >= 0.6 ? 7 : q >= 0.3 ? 4 : q >= 0.1 ? 2 : 0;
    return a + b;
  };
  var myMats = function (id, sc, stage) {
    var row = MY_MAT[(RAIDS[id] && RAIDS[id].mat) || id], k = sc >= 25 ? 4 : sc >= 20 ? 3 : sc >= 15 ? 2 : sc >= 10 ? 1 : sc >= 5 ? 0 : -1; if (!row || k < 0) return [];
    var m = W.__afkWbStage ? W.__afkWbStage.matMul(stage || 1) : 1;
    return row[k].map(function (x) { return [x[0], Math.max(1, Math.round(x[1] * m))]; });
  };
  var finish = function (reason) {
    var r = run(); if (!r) return;
    r.done = true; r.why = reason;
    try { raidBack(); } catch (eB) {}   
    var p = P(), s = store(), cfg = RAIDS[r.id], dmg = Math.max(0, Math.min(SUBMIT_MAX * (r.hpm || 1), Math.floor(r.score)));
    r.pct = 0; r.reward = '';
    s.pend = Array.isArray(s.pend) ? s.pend : [];
    var ent = { id: r.id, day: (FREE || CLOSED) ? '\u6e2c\u8a66' : dayKey(), dmg: dmg, raw: Math.floor(r.score) || 0, at: Date.now(), stage: r.stage || 1, hpm: r.hpm || 1 };
    s.pend.push(ent); submit(ent);
    try { if (W.__afkSunExp) W.__afkSunExp('raid'); } catch (e) {}   
    sys('<span class="font-bold" style="color:#93c5fd">\u2694\ufe0f ' + (CLOSED ? '\u6642\u7a7a\u6307\u91dd\u8a0e\u4f10\u7d50\u675f' : '\u9060\u5f81\u7d50\u675f') + '\uff08' + (reason === 'time' ? '\u6642\u9593\u5230' : reason === 'dead' ? '\u4f60\u5012\u4e0b\u4e86' : reason === 'ff' ? '\u96e2\u7dda\u7d50\u7b97\u4e2d\u65b7\u4e86\u9019\u4e00\u5834' : '\u96e2\u958b\u6230\u5834') + '\uff09\uff1a' + esc(cfg.n) + '\uff0c\u4f60\u7684\u968a\u4f0d\u6253\u51fa ' + big(dmg) + '\uff0c\u5df2\u9001\u51fa\u3002' + (CLOSED ? '\u99ac\u4e0a\u7d50\u7b97\u3002' : FREE ? '\uff08\u6e2c\u8a66\u7248\uff1a\u99ac\u4e0a\u7d50\u7b97\uff09' : '0:00 \u622a\u6b62\u5f8c\u53ef\u4ee5\u770b\u7d50\u679c\u3001\u9818\u734e\u52f5\u3002') + '</span>');
    if (here()) { try { if (p && !p.dead) { setMapSelectors(TOWN); changeMap(true); } } catch (e) {} }
    try { calcStats(); } catch (e) {}
    hud(); try { saveGame(); } catch (e) {}
    if (FREE || CLOSED) setTimeout(settle, 600);
  };
  
  var settle = function () {
    var p = P(), s = store(); if (!p || !s || !Array.isArray(s.pend) || !s.pend.length || run()) return 0;
    var today = dayKey(), keep = [], done = 0;
    s.pend.forEach(function (e) {
      if (e.day !== '\u6e2c\u8a66' && (e.day >= today || !e.ready)) { keep.push(e); return; }
      var cfg = RAIDS[e.id]; if (!cfg) return;
      var teamsDmg = Array.isArray(e.teams) && e.teams.length === 3 ? e.teams : [{ n: '\u4f60\u7684\u968a\u4f0d', d: e.dmg, me: true }, { n: '\u50ad\u5175\u5718\uff08\u88dc\u4f4d\uff09', d: Math.floor(e.dmg * NPC_K), npc: true }, { n: '\u50ad\u5175\u5718\uff08\u88dc\u4f4d\uff09', d: Math.floor(e.dmg * NPC_K), npc: true }];
      var total = teamsDmg.reduce(function (a, t) { return a + (Number(t.d) || 0); }, 0), pctRaw = (total - (Number(e.dmg) || 0) + Math.max(Number(e.dmg) || 0, Number(e.raw) || 0)) / (TOTAL_CAP * hpmOf(e)) * 100, phE = ST() && ST().phaseOf ? ST().phaseOf(total, TOTAL_CAP * hpmOf(e)) : 1, pct = ST() && ST().phasePct ? ST().phasePct(phE) : Math.min(300, total / (TOTAL_CAP * hpmOf(e)) * 100), out = [];       
      
      var cleanN = function (x) { return String(x || '').replace(/[<>&"'\u0000-\u001f]/g, '').trim().slice(0, 16) || '\u65c5\u4eba'; };
      var notTop = !!(e.top && !(cleanN(e.top.name) === cleanN((P() || {}).name) && (Number(e.dmg) || 0) >= (Number(e.top.dmg) || 0)));
      if (e.locked) {   
        s.last = { id: e.id, day: e.day, pct: 0, teams: teamsDmg, reward: '\u5e33\u865f\u5df2\u88ab\u7ba1\u7406\u54e1\u9396\u5b9a\uff0c\u4e0d\u767c\u734e\u52f5' };
        sys('<span class="text-red-400 font-bold">\u2694\ufe0f \u591a\u4eba\u8a0e\u4f10\u7d50\u7b97\uff1a' + esc(cfg.n) + '\u3000\u5e33\u865f\u5df2\u88ab\u7ba1\u7406\u54e1\u9396\u5b9a\uff0c\u4e0d\u767c\u734e\u52f5\u3002</span>');
        done++; return;
      }
      if (notTop) {
        out.push('\u9019\u500b\u5e33\u865f\u4eca\u5929\u7531\u300c' + cleanN(e.top.name) + '\u300d\u7684\u968a\u4f0d\u4ee3\u8868\uff08\u50b7\u5bb3\u6700\u9ad8\uff09\uff0c\u9019\u96bb\u89d2\u8272\u4e0d\u767c\u734e\u52f5');
        s.last = { id: e.id, day: e.day, pct: Math.floor(pct * 10) / 10, teams: teamsDmg, reward: out.join('\uff1b') };
        sys('<span class="font-bold" style="color:#93c5fd">\u2694\ufe0f \u591a\u4eba\u8a0e\u4f10\u7d50\u7b97\uff1a' + esc(cfg.n) + '\u3000' + esc(out[0]) + '\u3002</span>');
        done++; return;
      }
      var pts = pct >= 200 ? 50 : pct >= 150 ? 38 : pct >= 100 ? 25 : pct >= 60 ? 15 : pct >= 30 ? 8 : 0, got = Math.min(pts, Math.max(0, WK_POINT - s.wkPoint));
      s.wkPoint += got;
      if (give(POINT, got)) out.push('\u8a0e\u4f10\u9ede\u6578 ' + got);
      if (pts > got) out.push('\u9019\u9031\u7684\u8a0e\u4f10\u9ede\u6578\u5df2\u9054\u4e0a\u9650 ' + WK_POINT);
      if (pct >= 100) cfg.loot.forEach(function (l) { var n = Math.round(l[1] * (pct >= 200 ? 2 : pct >= 150 ? 1.5 : 1)); if (give(l[0], n)) out.push(DB.items[l[0]].n + ' ×' + n); });
      try { if (W.__afkWbStage) out = out.concat(W.__afkWbStage.stageRewards(e.stage || 1, pct)); } catch (eS) {}   
      var sc = myScore(Number(e.dmg) || 0, teamsDmg), mm = myMats(e.id, sc, e.stage);
      mm.forEach(function (x) { if (give(x[0], x[1])) out.push('\u500b\u4eba ' + DB.items[x[0]].n + ' ×' + x[1]); });
      try { if (MM && sc >= 5) { var sid = MM.soulId(MM.randSoul(cfg.wk || 0)), sn = Math.max(1, Math.round(2 * (W.__afkWbStage ? W.__afkWbStage.matMul(e.stage || 1) : 1))); if (give(sid, sn)) out.push('\u500b\u4eba ' + DB.items[sid].n + ' ×' + sn); } } catch (eM) {}   
      if (e.day !== '\u6e2c\u8a66') try { if (W.__afkWbStage && pctRaw > 0) W.__afkWbStage.report('raid', pctRaw, e.stage || 1, hpmOf(e)); } catch (eR) {}
      s.last = { id: e.id, day: e.day, pct: Math.floor(pct * 10) / 10, ph: phE, teams: teamsDmg, reward: out.join('\uff1b') };
      sys('<span class="font-bold" style="color:#93c5fd">\u2694\ufe0f ' + (CLOSED ? '\u6642\u7a7a\u6307\u91dd\u7d50\u7b97' : '\u591a\u4eba\u8a0e\u4f10\u7d50\u7b97') + '\uff1a' + esc(cfg.n) + '\u3000' + teamsDmg.map(function (t) { return esc(t.n) + ' ' + big(t.d); }).join('\u3001') + '\u3000\u5408\u8a08\u6253\u5230\u7b2c ' + phE + ' \u968e\u6bb5\uff0c\u5b8c\u6210 ' + s.last.pct + '%\u3002' + (out.length ? '\u7372\u5f97\uff1a' + esc(out.join('\uff1b')) + '\u3002' : '\u6c92\u6709\u9054\u5230 30%\uff0c\u9019\u6b21\u6c92\u6709\u734e\u52f5\u3002') + '</span>');
      done++;
    });
    s.pend = keep;
    if (done) { try { saveGame(); } catch (e) {} }
    return done;
  };
  setInterval(function () { try { if (!ffBusy()) { resolve(); settle(); } } catch (e) {} }, 30000);

  
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function () { if (here()) return; return oSpawn.apply(this, arguments); };
    try { (0, eval)('spawnMob = window.spawnMob'); } catch (e) {}
  }
  if (typeof W.tryInstakill === 'function' && !W.tryInstakill.__wb) {
    var oIK = W.tryInstakill;
    W.tryInstakill = function (m) { if (m && (m.afkWorldBoss || m.afkWbRaid)) return false; return oIK.apply(this, arguments); };
    W.tryInstakill.__wb = 1; Object.keys(oIK).forEach(function (k) { if (!(k in W.tryInstakill)) W.tryInstakill[k] = oIK[k]; });
    try { (0, eval)('tryInstakill = window.tryInstakill'); } catch (e) {}
  }
  
  (function hookParty(n) {
    var G = W.GiranPartyView;
    if (!G || typeof G.combatAllies !== 'function') { if ((n || 0) < 60) setTimeout(function () { hookParty((n || 0) + 1); }, 500); return; }
    if (G.combatAllies.__wr) return;
    var o = G.combatAllies;
    var f = function () { var l = o.apply(this, arguments); return active() && Array.isArray(l) ? l.filter(function (a) { return !a || onField(a); }) : l; };
    f.__wr = 1; try { G.combatAllies = f; } catch (e) {}
  })(0);
  if (typeof W.castleGuardTick === 'function') {
    var oGuard = W.castleGuardTick;
    W.castleGuardTick = function () { if (active()) return; return oGuard.apply(this, arguments); };
    try { (0, eval)('castleGuardTick = window.castleGuardTick'); } catch (e) {}
  }
  
  var watchR = function (m) {
    if (m._wrD != null) return; m._wrD = 0; m._wrND = 0; m._wrAllow = 1; var v = Number(m.curHp);
    try {
      Object.defineProperty(m, 'curHp', { enumerable: true, configurable: true, get: function () { return v; },
        set: function (x) { x = Number(x); var d = v - x; if (m._wrAllow) { v = x; return; } if (d < 0) return; v = x; if (!(d > 0) || !isFinite(d) || !run() || ffBusy()) return; if (d > (Number(m.hp) || 0) * 0.01) m._wrND += d; else m._wrD += d; } });
    } catch (e) {}
  };
  var mech = function (r, p) {
    var now = TN(), cfg = RAIDS[r.id];
    
    var bs = bosses(), add = [0, 0];
    bs.forEach(function (m) {
      watchR(m); if (m._wrSeen) m._wrAllow = 0; m._wrSeen = (m._wrSeen || 0) + 1;
      var i = m._wrI || 0, d = m._wrD || 0, nd = m._wrND || 0; m._wrD = 0; m._wrND = 0;
      if (nd > 0) {   
        if (W.__giranTester && /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && W.__wbNoNukeTest) {   } else if (!r.nuke || Math.abs(now - r.nuke) <= 600) { r.nuke = r.nuke || now; d += nd; }
        else {
          if (!m._dead && m.curHp > 0) { m._wrAllow = 1; m.curHp = Math.min(Number(m.hp) || 0, Number(m.curHp) + nd); m._wrAllow = 0; }
          if (!r.nukeSaid) { r.nukeSaid = 1; sys('<span style="color:#93c5fd">\u7167\u8840\u91cf\u6bd4\u4f8b\u6263\u8840\u7684\u6548\u679c\uff0c\u4e00\u5834\u9060\u5f81\u53ea\u751f\u6548\u4e00\u6b21\u3002</span>'); }
        }
      }
      add[i] += Math.min(d, cfg.cap * (r.hpm || 1) * 0.05);
    });
    var mult = 1;
    if (cfg.mech === 'weak') {
      if (now - r.weakAt >= 120000) { r.weakAt = now; r.weak = r.weak ? 0 : 1; castAnim(); sys('<span style="color:#93c5fd">' + (r.weak ? esc(cfg.bosses[0][0]) + '\u628a\u5f31\u9ede\u85cf\u8d77\u4f86\u4e86\uff08\u50b7\u5bb3 ×0.5\uff09\u3002' : esc(cfg.bosses[0][0]) + '\u7684\u5f31\u9ede\u9732\u51fa\u4f86\u4e86\uff08\u50b7\u5bb3 ×2\uff09\u3002') + '</span>'); }
      mult = r.weak ? 0.5 : 2;
    }
    r.part[0] += add[0]; r.part[1] += add[1]; r.raw += add[0] + add[1]; r.score += (add[0] + add[1]) * mult * (r.sup || 1);
    try { phUpR(r); } catch (eP) {}
    if (cfg.mech === 'twin' && cfg.bosses.length === 2) {
      var gap = Math.abs(r.part[0] - r.part[1]) > cfg.cap * (r.hpm || 1) * 0.10;
      if (gap && !r.rage) { r.rage = 1; castAnim(); bs.forEach(function (m) { if (Array.isArray(m.dmg)) m.dmg = [m.dmg[0], m.dmg[1] * 2]; }); sys('<span class="text-rose-300 font-bold">\u5169\u96bb\u738b\u7684\u5dee\u8ddd\u592a\u5927\uff0c\u7260\u5011\u72c2\u66b4\u4e86\uff01\u628a\u843d\u5f8c\u7684\u90a3\u4e00\u96bb\u8ffd\u4e0a\u4f86\u3002</span>'); }
      else if (!gap && r.rage) { r.rage = 0; bs.forEach(function (m) { if (Array.isArray(m.dmg)) m.dmg = [m.dmg[0], Math.max(2, Math.round(m.dmg[1] / 2))]; }); sys('<span style="color:#93c5fd">\u5169\u96bb\u738b\u7684\u5dee\u8ddd\u62c9\u5e73\u4e86\uff0c\u72c2\u66b4\u5e73\u606f\u3002</span>'); }
    }
    
    var cur = mates().filter(onField);
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var r0 = oTick.apply(this, arguments);
      try {
        var r = run(), p = P();
        if (r && p) {
          if (!here()) finish('leave');
          else if (ffBusy()) finish('ff');
          else {
            r.ticks = (r.ticks || 0) + 1;
            for (var qi = 0; qi < (mapState.mobs || []).length; qi++) { var qm = mapState.mobs[qi]; if (qm && !qm._wr) mapState.mobs[qi] = null; }
            if (!bosses().some(function (m) { return !m._dead && m.curHp > 0; })) { r.last = [0, 0]; placeBosses(); }
            bosses().forEach(watchR);
            if (TN() - (r.mechAt || 0) >= 500) { r.mechAt = TN(); mech(r, p); }
            if (!r.done) { if (p.dead) finish('dead'); else if (TN() >= r.until || Date.now() >= r.until + cfg0(r).ms) finish('time'); }
          }
        }
        if (Date.now() - (hud.at || 0) > 500) hud();
      } catch (e) { console.warn('[AFK-wbraid]', e); }
      return r0;
    };
  }
  var hud = function () {
    hud.at = Date.now();
    var box = document.getElementById('afk-wr-hud'), r = run();
    if (!r || !here()) { if (box) box.remove(); return; }
    var bv = document.getElementById('battle-view'); if (!bv) return;
    if (!box) {
      box = document.createElement('div'); box.id = 'afk-wr-hud';
      box.style.cssText = 'position:absolute;top:8px;right:8px;z-index:30;min-width:200px;max-width:48%;background:rgba(8,20,40,.86);border:1px solid #3b82f6;border-radius:10px;padding:8px 10px;color:#e2e8f0;font-size:13px;line-height:1.5';
      if (getComputedStyle(bv).position === 'static') bv.style.position = 'relative'; bv.appendChild(box);
      box.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-wrnext]')) { if (!nextTeam('manual')) sys('<span class="text-rose-300">\u5df2\u7d93\u662f\u6700\u5f8c\u4e00\u968a\u4e86\u3002</span>'); } });
    }
    var nar = bv.clientWidth < 420; box.style.left = nar ? '8px' : 'auto'; box.style.right = nar ? 'auto' : '8px'; box.style.fontSize = nar ? '11.5px' : '13px'; box.style.padding = nar ? '5px 7px' : '8px 10px'; box.style.minWidth = nar ? '150px' : '200px';
    var cfg = RAIDS[r.id], pct = r.score / cfg.cap * 100, extra = '';
    if (cfg.mech === 'weak') extra = '<div style="color:' + (!r.weak ? '#86efac' : '#fca5a5') + '">' + (!r.weak ? '\u5f31\u9ede\u9732\u51fa\uff08\u50b7\u5bb3 ×2\uff09' : '\u5f31\u9ede\u85cf\u8d77\uff08\u50b7\u5bb3 ×0.5\uff09') + '\u3000' + mmss(120000 - (TN() - r.weakAt)) + ' \u5f8c\u8b8a\u5316</div>';
    if (cfg.mech === 'twin' && cfg.bosses.length === 2) extra = '<div>' + esc(cfg.bosses[0][0]) + ' ' + big(r.part[0]) + '\u3000' + esc(cfg.bosses[1][0]) + ' ' + big(r.part[1]) + (r.rage ? '\u3000<b style="color:#f87171">\u72c2\u66b4\u4e2d</b>' : '') + '</div>';
    box.innerHTML = '<div style="color:#93c5fd;font-weight:700">\u2694\ufe0f ' + esc(cfg.n) + ' <span style="float:right;color:#fde68a">' + mmss(r.until - TN()) + '</span></div>'
      + extra + '<div>\u4f60\u7684\u968a\u4f0d\u5df2\u6253\u51fa <b style="color:#fde68a">' + big(r.score) + '</b></div>'
      + (function () { var S = ST(); if (!S || !S.nextAt) return ''; var ph = phR(r), hi = S.nextAt(ph, p4Of(r)); return '<div>\u738b\u7684\u968e\u6bb5 <b style="color:#f472b6">' + ph + '</b>\uff0f7' + (hi ? '<span style="float:right;color:#94a3b8">\u4e0b\u4e00\u968e\u6bb5\uff1a\u9019\u968a ' + big(hi / 3) + '</span>' : '') + '</div>'; })();
  };
  
  setInterval(function () { try { var p = P(); if (!p || p.dead || !here() || run() || ffBusy()) return; setMapSelectors(TOWN); changeMap(true); } catch (e) {} }, 3000);
  if (typeof W.loadGame === 'function') {
    var oLoad = W.loadGame;
    W.loadGame = function () {
      var r0 = oLoad.apply(this, arguments);
      try { var r = run(); if (r) setTimeout(function () { finish(Date.now() >= r.until ? 'time' : 'leave'); }, 500); } catch (e) {}
      return r0;
    };
    Object.keys(oLoad).forEach(function (k) { if (!(k in W.loadGame)) W.loadGame[k] = oLoad[k]; });
  }

  
  var SHOP = [{ id: TICKET, n: 1, cost: 30 }, { id: SOUL, n: 5, cost: 10 }, { id: SHARD, n: 10, cost: 30 }, { id: 'afk_rd_thread', n: 1, cost: 20 }, { id: 'afk_card_mst_choice', n: 1, cost: 150 }, { id: 'afk_paragon_potion', n: 1, cost: 50 }];   
  
  var p3on = function () { try { return !!(W.__afkPet3 && W.__afkPet3.on2 && W.__afkPet3.on2()); } catch (e) { return false; } };
  SHOP.push({ id: 'afk_pet_branch', n: 1, cost: 80, p3: 1 });
  SHOP.push({ id: 'afk_egg_raid', n: 1, cost: 400, p3: 1 });   
  var buy = function (i) {
    var e = SHOP[i], d = e && DB.items[e.id]; if (!e || !d || (e.p3 && !p3on())) return '\u6c92\u6709\u9019\u500b\u514c\u63db\u9805\u76ee';
    if (!on()) return '\u591a\u4eba\u526f\u672c\u9084\u5728\u6e96\u5099\u4e2d';
    if (!K.take(POINT, e.cost)) return '\u8a0e\u4f10\u9ede\u6578\u4e0d\u5920\uff08\u9700\u8981 ' + e.cost + '\uff09';
    give(e.id, e.n); sys('<span class="text-amber-200">\u7528 ' + e.cost + ' \u9ede\u8a0e\u4f10\u9ede\u6578\u63db\u5230\u4e86 ' + esc(d.n) + ' ×' + e.n + '\u3002</span>'); try { saveGame(); } catch (er) {}
    return '';
  };
  
  var dayNum = function () { return Math.floor((Date.now() + 8 * 3600000) / 86400000); };
  var clothRows = function () { try { return W.AFK_CARD_ASCENSION.catalog.samsara.filter(function (r) { return !r.unique; }); } catch (e) { return []; } };
  var missingCloth = function () { var p = P(), o = (p && p.cardAscension && p.cardAscension.owned) || {}; return clothRows().filter(function (r) { return !o[r.id]; }); };
  var zodiacAgain = function () {
    var p = P(), s = store(); if (!p || !s) return '\u6c92\u6709\u89d2\u8272';
    if (!on()) return '\u591a\u4eba\u526f\u672c\u9084\u5728\u6e96\u5099\u4e2d';
    if (s.wkZodiac) return '\u9019\u9031\u5df2\u7d93\u63db\u904e\u4e86';
    if (!W.__afkZodiac) return '\u9ec3\u9053\u5341\u4e8c\u5bae\u9084\u6c92\u958b\u653e';
    if (!(p.afkZodiac && p.afkZodiac.day === dayNum())) return '\u4eca\u5929\u9084\u6c92\u6709\u6311\u6230\u904e\u9ec3\u9053\u5341\u4e8c\u5bae\uff0c\u4e0d\u9700\u8981\u91cd\u7f6e';
    try { if (W.__afkZodiac.run && W.__afkZodiac.run()) return '\u9084\u5728\u9ec3\u9053\u5341\u4e8c\u5bae\u88e1'; } catch (e) {}
    if (!K.take(POINT, 100)) return '\u8a0e\u4f10\u9ede\u6578\u4e0d\u5920\uff08\u9700\u8981 100\uff09';
    s.wkZodiac = 1; p.afkZodiac.day = 0;
    sys('<span class="font-bold text-amber-200">\u661f\u9444\u5e2b\u91cd\u65b0\u6392\u597d\u4e86\u661f\u5716\uff1a\u4eca\u5929\u53ef\u4ee5\u518d\u6311\u6230\u4e00\u6b21\u9ec3\u9053\u5341\u4e8c\u5bae\u3002</span>'); try { saveGame(); } catch (e) {}
    return '';
  };
  var clothPick = function (id) {
    if (!on()) return '\u591a\u4eba\u526f\u672c\u9084\u5728\u6e96\u5099\u4e2d';
    var A2 = W.AFK_CARD_ASCENSION; if (!A2 || !A2.grantClothVoucher) return '\u8056\u8863\u9084\u6c92\u958b\u653e';
    if (K.have(POINT) < 600) return '\u8a0e\u4f10\u9ede\u6578\u4e0d\u5920\uff08\u9700\u8981 600\uff09';
    var r = A2.grantClothVoucher(id, 'pick'); if (!r.ok) return r.msg;
    K.take(POINT, 600); sys('<span class="font-bold text-yellow-300">' + esc(r.text || '\u5f97\u5230\u4e86\u4e00\u4ef6\u8056\u8863\u3002') + '</span>');
    try { calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    return '';
  };
  
  var TIERS = [{ n: '\u521d\u968e\u907a\u7269', cost: 10, lo: 0, hi: 39 }, { n: '\u4e2d\u968e\u907a\u7269', cost: 50, lo: 40, hi: 64 }, { n: '\u9ad8\u968e\u907a\u7269', cost: 150, lo: 65, hi: 999 }];
  var relicLv = null;
  var buildRelicLv = function () {
    relicLv = {}; var lvOf = {}, bossN = {};
    Object.keys(DB.mobs).forEach(function (k) { var m = DB.mobs[k]; if (!m || !m.n) return; if (m.boss) bossN[m.n] = 1; else if (lvOf[m.n] == null || m.lv < lvOf[m.n]) lvOf[m.n] = Number(m.lv) || 1; });
    try { Object.keys(MOB_DROPS).forEach(function (mn) { if (bossN[mn] || lvOf[mn] == null) return; (MOB_DROPS[mn] || []).forEach(function (e) { var d = DB.items[e[0]]; if (!d || !d.relic || d.wbRelic || /\u738b\u8005/.test(d.n || '') || /~/.test(e[0])) return; if (relicLv[e[0]] == null || lvOf[mn] < relicLv[e[0]]) relicLv[e[0]] = lvOf[mn]; }); }); } catch (e) {}
  };
  var relicList = function (ti) { if (!relicLv) buildRelicLv(); var t = TIERS[ti]; return Object.keys(relicLv).filter(function (id) { return relicLv[id] >= t.lo && relicLv[id] <= t.hi; }).sort(function (a, b) { return String(DB.items[a].n).localeCompare(String(DB.items[b].n), 'zh-Hant'); }); };
  var pick = function (ti, id) {
    var t = TIERS[ti]; if (!t || relicList(ti).indexOf(id) < 0) return '\u9019\u4ef6\u907a\u7269\u4e0d\u80fd\u7528\u9019\u4e00\u7d1a\u7684\u81ea\u9078\u5377\u63db';
    if (!on()) return '\u591a\u4eba\u526f\u672c\u9084\u5728\u6e96\u5099\u4e2d';
    if (!K.take(TICKET, t.cost)) return '\u907a\u7269\u81ea\u9078\u5377\u4e0d\u5920\uff08\u9700\u8981 ' + t.cost + ' \u5f35\uff09';
    give(id, 1); sys('<span class="font-bold text-yellow-300">\u7528 ' + t.cost + ' \u5f35\u907a\u7269\u81ea\u9078\u5377\u63db\u5230\u4e86 ' + esc(DB.items[id].n) + '\u3002</span>'); try { saveGame(); } catch (e) {}
    return '';
  };
  var ui = { tier: -1, q: '' };
  var paint = function (div) {
    if (!div) return; K.css();
    var p = P(), s = store();
    if (!on() || !p || !s) { div.innerHTML = '<div class="afk-ax"><p class="ax-lore">\u300c\u9060\u5f81\u968a\u9084\u5728\u6574\u7de8\u3002\u7b49\u540d\u518a\u6392\u597d\uff0c\u6211\u6703\u4f86\u627e\u4f60\u3002\u300d</p><p style="font-size:15px;color:#fde68a;margin-top:10px">\ud83d\udea7 \u591a\u4eba\u526f\u672c\u6e96\u5099\u4e2d\uff0c\u656c\u8acb\u671f\u5f85\u3002</p></div>'; return; }
    var html;
    if (CLOSED) {
      var pw = (function () { var p0 = P(), ok = p0 ? Object.keys(RAIDS).filter(function (id) { return RAIDS[id].bosses && RAIDS[id].ok(p0); }) : []; if (!ok.length) return '\u76ee\u524d\u6c92\u6709\u4f60\u7b26\u5408\u689d\u4ef6\u7684\u8a0e\u4f10\u526f\u672c\uff08\u81f3\u5c11\u8981\u4e00\u8f49\uff09'; return why(ok[0]); })();
      html = '<div class="afk-ax"><p class="ax-lore">\u300c\u9060\u5f81\u968a\u89e3\u6563\u4e86\u3002\u4e0d\u904e\u62ff\u8457\u6642\u7a7a\u6307\u91dd\uff0c\u9084\u662f\u627e\u5f97\u5230\u90a3\u4e9b\u738b\u2014\u2014\u53ea\u662f\u9019\u6b21\u5f97\u9760\u4f60\u81ea\u5df1\u3002\u300d</p>'
        + '<div style="border:1px solid #0369a1;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#7dd3fc">\ud83e\udded \u6642\u7a7a\u6307\u91dd</b>\u3000\u8eab\u4e0a <b>' + ptHave() + '</b>\uff0f' + PT_NEED
        + '<div style="color:#94a3b8;font-size:12.5px;margin-top:4px">\u7528 ' + PT_NEED + ' \u500b\u6642\u7a7a\u6307\u91dd\u96a8\u6a5f\u627e\u5230\u4e00\u500b\u4f60\u7b26\u5408\u689d\u4ef6\u7684\u8a0e\u4f10\u526f\u672c\uff0c\u4f60\u548c\u81ea\u5df1\u6311\u7684\u50ad\u5175\uff08\u53ef\u4ee5\u4e0d\u5e36\uff09\u6253 10 \u5206\u9418\uff0c\u7d50\u675f\u99ac\u4e0a\u7d50\u7b97\uff1a\u8a0e\u4f10\u9ede\u6578\uff08\u9019\u9031 ' + s.wkPoint + '\uff0f' + WK_POINT + '\uff09\u3001\u526f\u672c\u6750\u6599\u3001\u500b\u4eba\u6750\u6599\uff0c\u8ddf\u539f\u672c\u4e00\u6a23\u3002\u4e0d\u9650\u6bcf\u5929\u4e00\u6b21\u3001\u4e0d\u9650\u958b\u653e\u65e5\u3002\u6642\u7a7a\u6307\u91dd\uff1aLv80 \u4ee5\u4e0a\u7684\u602a\u90fd\u6703\u6389\uff08\u4e00\u822c\u602a 1%\uff0c\u738b\u3001\u9996\u9818\u3001\u5340\u57df\u9738\u4e3b 5%\uff09\u3002</div>'
        + '<div style="margin-top:6px"><button type="button" class="btn" data-wr="pointer"' + (pw ? ' disabled style="opacity:.5"' : '') + '>\ud83e\udded \u51fa\u767c</button>' + (pw ? '<span style="color:#fca5a5;font-size:12.5px;margin-left:8px">' + esc(pw) + '</span>' : '') + '</div>'
        + (function () { var ms = mates(), keys = pickKeys(); if (!ms.length) return ''; return '<div style="margin-top:6px;font-size:13px">\u51fa\u6230\u50ad\u5175\uff08\u6700\u591a ' + TEAM_MATES + ' \u540d\uff0c\u9ede\u540d\u5b57\u5207\u63db\uff09\uff1a' + ms.map(function (a) { var k = keyOf(a), on2 = keys.indexOf(k) >= 0; return '<button type="button" class="btn" data-wrmate="' + esc(k) + '" style="margin:2px;' + (on2 ? '' : 'opacity:.55') + '">' + (on2 ? '\u2713 ' : '') + esc(String(a.name || a._allyName || '\u5925\u4f34')) + '</button>'; }).join('') + '</div>'; })()
        + '</div>'
        + (s.last ? '<p style="font-size:13px;margin-top:6px">\u4e0a\u6b21\u7d50\u679c\uff1a' + esc((RAIDS[s.last.id] || {}).n || '') + '\u3000' + esc(s.last.reward || '') + '</p>' : '');
    }
    else {
    var tm = teams();
    html = '<div class="afk-ax"><p class="ax-lore">\u300c\u4e00\u968a\u6253\u4e0d\u5012\u7260\uff0c\u4e09\u968a\u52a0\u8d77\u4f86\u5c31\u884c\u3002\u4f60\u51fa\u4e00\u968a\uff0c\u53e6\u5916\u5169\u968a\u6211\u4f86\u627e\u4eba\u3002\u300d</p>'
      + '<p style="margin-top:8px">' + (MM ? '\u7b2c ' + (wkNow() + 1) + ' \u9031\u300c' + esc(MM.CHAPTER[wkNow()]) + '\u300d\uff1a' : '') + Object.keys(RAIDS).filter(function (k) { return RAIDS[k].wk === wkNow(); }).sort(function (a, b) { return (RAIDS[a].slot || 7) - (RAIDS[b].slot || 7); }).map(function (k) { return esc(RAIDS[k].n) + ' ' + RDAY_N[RAIDS[k].slot]; }).join('\uff1b') + '\u3002\u9019\u9031\u7684\u8a0e\u4f10\u9ede\u6578 ' + s.wkPoint + '\uff0f' + WK_POINT + '\u3000\u8eab\u4e0a ' + K.have(POINT) + ' \u9ede</p>'
      + '<p style="color:#94a3b8;font-size:12.5px">\u6bcf\u5929 1 \u6b21\uff1a\u4f60\u5e36 2 \u540d\u50ad\u5175\u6253 5 \u5206\u9418\uff08\u540c\u4e00\u500b\u700f\u89bd\u5668\u6d3e\u597d\u5e7e\u96bb\u89d2\u8272\u6642\uff0c\u53ea\u6709\u50b7\u5bb3\u6700\u9ad8\u7684\u90a3\u4e00\u968a\u9032\u5165\u914d\u5c0d\u3001\u62ff\u734e\u52f5\uff09\uff0c\u50b7\u5bb3\u9001\u51fa\u5f8c\u8ddf\u53e6\u5916\u5169\u4f4d\u73a9\u5bb6\u7684\u968a\u4f0d\u5408\u8a08\uff1b0:00 \u622a\u6b62\u6642\u4e0d\u6eff\u4e09\u968a\uff0c\u7a7a\u4f4d\u7531\u50ad\u5175\u5718\u88dc\u4e0a\u3002\u4e09\u968a\u5408\u8a08\u8d8a\u9ad8\u734e\u52f5\u8d8a\u597d\uff0c\u4e09\u500b\u4eba\u62ff\u7684\u4e00\u6a23\uff1b\u53e6\u5916\u7167\u81ea\u5df1\u9019\u968a\u7684\u8868\u73fe\u7d66\u500b\u4eba\u6750\u6599\u3002\u5b88\u885b\u4e0d\u80fd\u4e0a\u5834\uff0c\u5bf5\u7269\u548c\u53ec\u559a\u7269\u53ef\u4ee5\u3002</p>'
      + (W.__afkWbStage ? '<p style="color:#f0abfc;font-size:12.5px">\u591a\u4eba\u8a0e\u4f10' + esc(W.__afkWbStage.stageLine('raid')) + '\u3002</p>' : '')
      + (function () { var sn1 = ''; try { sn1 = sealNote(teams()[0] || [], '\u51fa\u6230\u7684\u50ad\u5175'); } catch (e) {} return sn1 ? '<p style="color:#fcd34d;font-size:12.5px">\ud83d\udd12 ' + esc(sn1) + '</p>' : ''; })()
      + (function () { var ms = mates(), keys = pickKeys(); if (!ms.length) return '<p style="font-size:13px;color:#94a3b8">\u51fa\u6230\u50ad\u5175\uff1a\u968a\u4f0d\u88e1\u6c92\u6709\u50ad\u5175\u3002\u8981\u5e36 2 \u540d\u50ad\u5175\u624d\u80fd\u51fa\u767c\u3002</p>'; return '<div style="margin-top:6px;font-size:13px">\u51fa\u6230\u50ad\u5175\uff08\u9078 2 \u540d\uff0c\u5176\u9918\u7559\u5728\u5834\u908a\uff09\uff1a<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">' + ms.map(function (a) { var k = keyOf(a), on2 = keys.indexOf(k) >= 0; return '<button type="button" class="btn" data-wrmate="' + esc(k) + '" style="padding:3px 10px;' + (on2 ? 'background:#92400e;border-color:#f59e0b;color:#fff' : 'opacity:.75') + '">' + (on2 ? '\u2714 ' : '') + esc(String(a.name || a._allyName || '\u5925\u4f34')) + '</button>'; }).join('') + '</div></div>'; })()
      + (s.pend && s.pend.length ? '<p style="color:#fde68a;font-size:13px">\u5df2\u9001\u51fa ' + s.pend.length + ' \u7b46\uff0c\u7b49 0:00 \u622a\u6b62\u5f8c\u7d50\u7b97\u3002</p>' : '')
      + (s.last ? '<p style="font-size:13px">\u4e0a\u6b21\u7d50\u679c\uff1a' + esc((RAIDS[s.last.id] || {}).n || '') + '\u3000' + s.last.teams.map(function (t) { return esc(t.n) + ' ' + big(t.d); }).join('\u3001') + '\u3000\u5408\u8a08' + (s.last.ph ? '\u7b2c ' + s.last.ph + ' \u968e\u6bb5\u3001' : ' ') + s.last.pct + '%' + (s.last.reward ? '\u3000\u7372\u5f97\uff1a' + esc(s.last.reward) : '') + '</p>' : '');
    Object.keys(RAIDS).filter(function (k) { return RAIDS[k].wk === wkNow(); }).sort(function (a, b) { return (RAIDS[a].slot || 7) - (RAIDS[b].slot || 7); }).forEach(function (id) {
      var c = RAIDS[id], w = why(id), tip = (c.tip || '') + RDAY_N[c.slot] + '\u958b\u653e\u3002';
      html += '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">' + esc(c.n) + '</b>\u3000' + c.need + '\u3001' + Math.round(c.ms / 60000) + ' \u5206\u9418<br><span style="color:#94a3b8;font-size:12.5px">' + tip + '\u4e09\u968a\u5408\u8a08 30% \u7d66 8 \u9ede\u300160% \u7d66 15 \u9ede\u3001100% \u7d66 25 \u9ede\u3001150% \u7d66 38 \u9ede\u3001200% \u7d66 50 \u9ede\uff1b100% \u4ee5\u4e0a\u53e6\u5916\u7d66' + c.lootN + '\u3002\u500b\u4eba\u6750\u6599\uff1a\u81ea\u5df1\u9019\u968a\u7684\u50b7\u5bb3\u5206\uff081 \u5104 3 \u5206\uff5e100 \u5146 15 \u5206\uff09\uff0b\u540c\u7d44\u6bd4\u4f8b\u5206\uff08\u6700\u591a 10 \u5206\uff09\uff0c5\uff0f10\uff0f15\uff0f20\uff0f25 \u5206\u5404\u4e00\u7d1a\uff0c\u7167\u968e\u6bb5\u653e\u5927\u3002</span>'
        + '<div style="margin-top:6px"><button type="button" class="btn" data-wr="' + id + '"' + (w ? ' disabled style="opacity:.5"' : '') + '>\u51fa\u767c</button>' + (w ? '<span style="color:#fca5a5;font-size:12.5px;margin-left:8px">' + esc(w) + '</span>' : '') + '</div></div>';
    });
    }
    html += '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">\u8a0e\u4f10\u9ede\u6578\u514c\u63db</b>'
      + SHOP.filter(function (e) { return DB.items[e.id] && (!e.p3 || p3on()); }).map(function (e) { return '<div style="display:flex;align-items:center;gap:8px;margin-top:6px">' + K.itemIco(e.id, true) + '<span style="flex:1">' + esc(DB.items[e.id].n) + ' ×' + e.n + '</span><button type="button" class="btn" data-wrbuy="' + SHOP.indexOf(e) + '"' + (K.have(POINT) < e.cost ? ' disabled style="opacity:.5"' : '') + '>' + e.cost + ' \u9ede</button></div>'; }).join('') + '</div>';
    var mc = missingCloth(), zw = s.wkZodiac ? '\u9019\u9031\u5df2\u7d93\u63db\u904e\u4e86' : '';
    html += '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">\u7279\u5225\u514c\u63db</b>'
      + '<div style="display:flex;align-items:center;gap:8px;margin-top:6px"><span style="flex:1">\u9ec3\u9053\u5341\u4e8c\u5bae\u518d\u6253\u4e00\u6b21<span style="color:#94a3b8;font-size:12.5px">\u3000\u4eca\u5929\u5df2\u7d93\u6311\u6230\u904e\u7684\u8a71\uff0c\u53ef\u4ee5\u518d\u6311\u6230\u4e00\u6b21\u3002\u6bcf\u9031 1 \u6b21\u3002' + (zw ? '<span style="color:#fca5a5">' + zw + '</span>' : '') + '</span></span><button type="button" class="btn" data-wrzd="1"' + (zw || K.have(POINT) < 100 ? ' disabled style="opacity:.5"' : '') + '>100 \u9ede</button></div>'
      + '<div style="margin-top:8px">\u8056\u8863\u81ea\u9078<span style="color:#94a3b8;font-size:12.5px">\u3000\u6307\u5b9a\u4e00\u4ef6\u9084\u6c92\u6709\u7684\u8056\u8863\uff08\u62ff\u5230\u7684\u662f\u5c01\u5370\u578b\u614b\uff09\u3002</span></div>'
      + (mc.length ? mc.map(function (r) { return '<div style="display:flex;align-items:center;gap:8px;margin-top:4px;padding-left:12px"><span style="flex:1">' + esc(r.n) + '</span><button type="button" class="btn" data-wrcloth="' + esc(r.id) + '"' + (K.have(POINT) < 600 ? ' disabled style="opacity:.5"' : '') + '>600 \u9ede</button></div>'; }).join('') : '<div style="color:#94a3b8;font-size:12.5px;padding-left:12px">\u5341\u4e8c\u4ef6\u8056\u8863\u4f60\u90fd\u6709\u4e86\u3002</div>')
      + '</div>';
    html += '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">\u907a\u7269\u81ea\u9078</b>\u3000\u8eab\u4e0a ' + K.have(TICKET) + ' \u5f35\u81ea\u9078\u5377<div style="margin-top:6px">'
      + TIERS.map(function (t, i) { return '<button type="button" class="btn" data-wrtier="' + i + '" style="margin-right:6px' + (ui.tier === i ? ';outline:2px solid #fde68a' : '') + '">' + t.n + '\uff08' + t.cost + ' \u5f35\uff09</button>'; }).join('') + '</div>';
    if (ui.tier >= 0) {
      var list = relicList(ui.tier).filter(function (id) { return !ui.q || String(DB.items[id].n).indexOf(ui.q) >= 0; });
      html += '<input type="text" data-wrq="1" value="' + esc(ui.q) + '" placeholder="\u8f38\u5165\u540d\u7a31\u7be9\u9078" style="margin-top:6px;width:100%;background:#0f172a;border:1px solid #334155;border-radius:6px;padding:4px 8px;color:#e2e8f0">'
        + '<div style="max-height:240px;overflow:auto;margin-top:6px">' + (list.length ? list.slice(0, 120).map(function (id) { return '<div style="display:flex;align-items:center;gap:8px;margin-top:4px">' + K.itemIco(id, true) + '<span style="flex:1">' + esc(DB.items[id].n) + '</span><button type="button" class="btn" data-wrpick="' + esc(id) + '"' + (K.have(TICKET) < TIERS[ui.tier].cost ? ' disabled style="opacity:.5"' : '') + '>\u63db\u9019\u4ef6</button></div>'; }).join('') + (list.length > 120 ? '<div style="color:#94a3b8;font-size:12.5px;margin-top:4px">\u9084\u6709 ' + (list.length - 120) + ' \u4ef6\uff0c\u8f38\u5165\u540d\u7a31\u7e2e\u5c0f\u7bc4\u570d\u3002</div>' : '') : '<div style="color:#94a3b8;font-size:12.5px">\u6c92\u6709\u7b26\u5408\u7684\u907a\u7269\u3002</div>') + '</div>';
    }
    html += '</div></div>';
    div.innerHTML = html;
    var q = div.querySelector('[data-wrq]'); if (q) q.oninput = function () { ui.q = q.value.trim(); clearTimeout(paint.t); paint.t = setTimeout(function () { paint(div); var q2 = div.querySelector('[data-wrq]'); if (q2) { q2.focus(); q2.setSelectionRange(q2.value.length, q2.value.length); } }, 250); };
    div.onclick = function (e) {
      var c = function (a) { var t = e.target.closest && e.target.closest('[' + a + ']'); return t && !t.disabled ? t.getAttribute(a) : null; }, v, w = '';
      if ((v = c('data-wr')) != null) { if (v === 'pointer') pointerGo(); else enter(v); return; }
      if ((v = c('data-wrbuy')) != null) w = buy(Number(v));
      else if ((v = c('data-wrzd')) != null) w = zodiacAgain();
      else if ((v = c('data-wrcloth')) != null) w = clothPick(v);
      else if ((v = c('data-wrtier')) != null) { ui.tier = ui.tier === Number(v) ? -1 : Number(v); ui.q = ''; }
      else if ((v = c('data-wrpick')) != null) w = pick(ui.tier, v);
      else if ((v = c('data-wrmate')) != null) { if (run()) w = '\u9019\u4e00\u5834\u9084\u6c92\u7d50\u675f'; else w = togglePick(v); }
      else return;
      if (w) sys('<span class="text-rose-300">' + esc(w) + '\u3002</span>');
      paint(div);
    };
  };
  
  K.hookNpc(NPC_ID, NPC_N, '\u591a\u4eba\u526f\u672c', function (div) { paint(div); });
  W.__afkWbRaid = { _t: { resolve: function () { return resolve(); }, settle: function () { return settle(); }, dayKey: function (t) { return dayKey(t); }, store: function () { return store(); } }, RAIDS: RAIDS, paint: function (d) { return paint(d); }, SHOP: SHOP, zodiacAgain: zodiacAgain, clothPick: clothPick, enter: enter, finish: finish, run: run, why: why, nextTeam: nextTeam, teams: teams, store: store, buy: buy, pick: pick, relicList: relicList, RAIDS: RAIDS, MAP: MAP, POINT: POINT, TICKET: TICKET, SHARD: SHARD };
  try { console.log('[AFK-wbraid] \u5df2\u555f\u7528\uff1a\u591a\u4eba\u526f\u672c\uff08\u5947\u5ca9 \u9060\u5f81\u968a\u9577 \u857e\u5a1c\uff1b\u76ee\u524d\u53ea\u958b\u7d66\u6e2c\u8a66\u88dd\u7f6e\uff09'); } catch (e) {}
})();
