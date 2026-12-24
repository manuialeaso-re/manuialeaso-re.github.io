

(function () {
  'use strict';
  var W = window, L = W.__afkLore, K = W.__afkNpcKit, T = W.AFK_TOGGLES;
  if (!L || !K || typeof DB === 'undefined') return;
  if (T && T.register) T.register({ id: 'worldboss', name: '\u4e16\u754c\u738b', group: '\u904a\u6232\u5167\u5bb9', desc: '\u4e16\u754c\u738b\u76f8\u95dc\u9053\u5177\u8207\u88dd\u5099\u6548\u679c\u3002' });
  var on = function () { return !T || T.enabled('worldboss'); };
  
  
  var CLOSED = !!W.__afkOnlineClosed;
  var COMPASS = 'afk_wander_compass', WBAG = 'afk_wander_bag';
  var WANDER = {
    need: 5, fightMs: 10 * 60000,   
    relic: [[300, 0.06], [200, 0.04], [100, 0.02]],   
    pity: 50,                       
    bagP: 0.10,                     
    dropLv: 80, dropP: 0.01, dropBossP: 0.05,   
    lvMin: 80
  };
  var MAP = 'afk_worldboss', MAP_N = '\u6642\u7a7a\u7684\u88c2\u53e3', TOWN = 'town_giran', NPC_ID = 'afk_npc_worldboss', NPC_N = '\u6642\u7a7a\u89c0\u6e2c\u8005 \u8afe\u6069';
  var BOSS = 'afk_worldboss_boss', FIGHT_MS = 5 * 60 * 1000, REAL_HP = 2e13;
  var TIER_N = { rift: '\u6b21\u5143\u88c2\u7e2b', dream: '\u5922\u57df\u93e1', mad: '\u760b\u72c2\u5e2d\u7433' }, TIER_HP = { rift: 5e11, dream: 1.5e11, mad: 5e10 }, SOLO_HP = 4e10;   
  var LIFE_HP = 1e9, SEC = 10;
  
  
  var TIER_K = { rift: 1, dream: 0.3, mad: 0.1 }, GAUNT_K = 0.10, GAUNT_TICKS = 350;
  var CAP = {0: { solo: 600000e8, team: 6000000e8 }, 1: { solo: 600000e8, team: 6000000e8 }, 2: { solo: 600000e8, team: 6000000e8 }, 3: { solo: 600000e8, team: 6000000e8 }, 4: { solo: 600000e8, team: 6000000e8 }, 5: { solo: 600000e8, team: 6000000e8 }, 6: { solo: 600000e8, team: 6000000e8 } };   
  var capOf = function (wd, mode, tier) { var c = (window.__giranTester && /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && window.__wbCapTest) || CAP[wd] || {}; return mode === 'solo' ? (c.solo || 4e10) : (c.team || 5e11) * (TIER_K[tier] || 1); };
  var BADGE = { rift: 'afk_wb_badge_rift', dream: 'afk_wb_badge_dream', mad: 'afk_wb_badge_mad' }, POTION = 'afk_paragon_potion';
  var WK_BADGE = 60, HOLD_BADGE = 720, WK_POTION = 15;   
  
  
  var ALLB = ['afk_wb_badge_rift', 'afk_wb_badge_dream', 'afk_wb_badge_mad'];
  var bHave = function () { return ALLB.reduce(function (n, id) { return n + (K.have(id) || 0); }, 0); };
  var bTake = function (n) { if (bHave() < n) return false; for (var i = 0; i < ALLB.length && n > 0; i++) { var h = Math.min(n, K.have(ALLB[i]) || 0); if (h > 0) { if (!K.take(ALLB[i], h)) return false; n -= h; } } return n <= 0; };
  
  
  var BOSSES = [
    { n: '\u6bb7\u6d77\u85a9\u7684\u6b98\u5f71', proto: ['\u6bb7\u6d77\u85a9', '\u5df4\u98a8\u7279'], mult: 1.5, gauntlet: true, adds: true, fast: 1.5, slow: 1.5, weakW: [], resW: [] },
    { n: '\u6b21\u5143\u7570\u8b8a\u5de8\u87fb\u5973\u7687', proto: ['\u5de8\u87fb\u5973\u7687', '\u5df4\u98a8\u7279'], adds: true, fast: 3, shell: true, e: 'earth', weakW: ['\u55ae\u624b\u920d\u5668', '\u96d9\u624b\u920d\u5668', '\u77db'], resW: ['\u5315\u9996', '\u5f13'] },
    { n: '\u661f\u8fb0\u4e0d\u6b7b\u9ce5', proto: ['\u4e0d\u6b7b\u9ce5', '\u5df4\u98a8\u7279'], phoenix: true, e: 'fire', weakW: ['\u5f13', '\u9b54\u6756', '\u5947\u53e4\u7378'], resW: ['\u92fc\u722a', '\u96d9\u5200'] },
    { n: '\u6c38\u591c\u51b0\u4e4b\u5973\u738b', proto: ['\u51b0\u4e4b\u5973\u738b', '\u5df4\u98a8\u7279'], adds: true, slow: 3, e: 'water', weakW: ['\u96d9\u624b\u528d', '\u55ae\u624b\u528d', '\u9396\u93c8\u528d'], resW: ['\u9b54\u6756', '\u5947\u53e4\u7378'] },
    { n: '\u81f3\u9ad8\u6b7b\u4ea1\u9a0e\u58eb', proto: ['\u6b7b\u4ea1\u9a0e\u58eb', '\u5df4\u98a8\u7279'], adds: true, ac: -160, eleRule: 'immune', weakW: ['\u9b54\u6756', '\u5947\u53e4\u7378', '\u55ae\u624b\u920d\u5668'], resW: ['\u5315\u9996', '\u96d9\u5200'], parts: [['\u81f3\u9ad8\u6b7b\u4ea1\u9a0e\u58eb\u30fb\u708e', 'fire'], ['\u81f3\u9ad8\u6b7b\u4ea1\u9a0e\u58eb\u30fb\u6f6e', 'water'], ['\u81f3\u9ad8\u6b7b\u4ea1\u9a0e\u58eb\u30fb\u5d50', 'wind'], ['\u81f3\u9ad8\u6b7b\u4ea1\u9a0e\u58eb\u30fb\u5ca9', 'earth']] },
    { n: '\u5730\u7344\u4f7f\u8005\u5df4\u98a8\u7279', proto: ['\u5df4\u98a8\u7279'], adds: true, mr: 220, e: 'wind', weakW: ['\u5315\u9996', '\u96d9\u5200', '\u92fc\u722a'], resW: ['\u9b54\u6756', '\u5947\u53e4\u7378'], parts: [['\u5730\u7344\u4f7f\u8005\u5df4\u98a8\u7279', 'none'], ['\u5730\u7344\u4f7f\u8005\u5df4\u5217\u65af', 'none', ['\u5df4\u5217\u65af', '\u5df4\u98a8\u7279']]] },
    { n: '\u88c2\u7e2b\u56db\u9f8d', proto: ['\u5b89\u5854\u745e\u65af', '\u5df4\u98a8\u7279'], adds: true, eleRule: 'beat', weakW: ['\u77db', '\u5f13', '\u9396\u93c8\u528d'], resW: ['\u55ae\u624b\u920d\u5668', '\u96d9\u624b\u920d\u5668'], parts: [['\u88ab\u4fb5\u8755\u7684\u5730\u9f8d', 'earth', ['\u5b89\u5854\u745e\u65af']], ['\u88ab\u4fb5\u8755\u7684\u6c34\u9f8d', 'water', ['\u6cd5\u5229\u6602', '\u5b89\u5854\u745e\u65af']], ['\u88ab\u4fb5\u8755\u7684\u706b\u9f8d', 'fire', ['\u5df4\u62c9\u5361\u65af', '\u5b89\u5854\u745e\u65af']], ['\u88ab\u4fb5\u8755\u7684\u98a8\u9f8d', 'wind', ['\u6797\u5fb7\u62dc\u723e', '\u5b89\u5854\u745e\u65af']]] }
  ];
  
  var M = W.__afkWbMonth || null;
  (function () { if (!M) return; for (var sl = 7; sl < 28; sl++) BOSSES[sl] = M.NEW[sl] || BOSSES[sl % 7]; })();
  var slotNow = function () { return M ? M.slotOf() : wdNow(); };
  
  var seqOf = function (b) { return (b && (b.seq || (b.gauntlet ? BOSSES.slice(1, 7) : null))) || null; };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = K.esc, sys = L.sys;
  var fmt = function (n) { return Math.floor(Number(n) || 0).toLocaleString(); };
  var cm = function (x) { try { return x.toLocaleString('en-US', { maximumFractionDigits: 2 }); } catch (e) { return String(x); } };
  var big = function (n) { n = Number(n) || 0; return n >= 1e16 ? cm(Math.floor(n / 1e14) / 100) + ' \u4eac' : n >= 1e12 ? cm(Math.floor(n / 1e10) / 100) + ' \u5146' : n >= 1e8 ? cm(Math.floor(n / 1e6) / 100) + ' \u5104' : n >= 1e4 ? cm(Math.floor(n / 100) / 100) + ' \u842c' : fmt(n); };
  var mmss = function (ms) { var s = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s / 60); s %= 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; };
  var tw = function () { return new Date(Date.now() + 8 * 3600000); };
  
  var TN = function () { try { var s0 = P() && P().afkWb, r = s0 && s0.run; if (r && !r.done && r.start) return r.start + (r.ticks || 0) * 100; } catch (e) {} return Date.now(); };   
  var dayKey = function () { return tw().toISOString().slice(0, 10); };
  var weekKey = function () { var d = tw(), wd = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - wd); return d.toISOString().slice(0, 10); };   
  var wdNow = function () { if (W.__giranTester && /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && W.__wbDay != null) return Number(W.__wbDay) % 7; return tw().getUTCDay(); };   
  var today = function () { return BOSSES[slotNow()] || BOSSES[wdNow()]; };
  
  var tierOf = function (p) {
    if (!p || p.classicMode) return '';
    var rift = false; try { rift = !!(W.__afkDimRift && W.__afkDimRift.on()); } catch (e) {}
    var dream = !!(p.sherineMad && p.sherineDream), mad = !!(p.sherineMad && !p.sherineDream);   
    if (!rift && !dream && !mad) return '';
    if (rift || Math.floor(Number(p.rebirth) || 0) >= 2) return 'rift';
    return dream ? 'dream' : 'mad';
  };

  
  L.addItem(BADGE.mad, { n: '\u760b\u72c2\u5e2d\u7433\u5fbd\u7ae0\uff08\u820a\uff09', type: 'misc', c: 'text-rose-300', img: 'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png', noUse: true, d: '\u9019\u4e00\u7248\u7528\u4e0d\u5230\uff0c\u6703\u4fdd\u7559\u5728\u5b58\u6a94\u88e1\u3002' });
  L.addItem(BADGE.dream, { n: '\u5922\u57df\u93e1\u5fbd\u7ae0\uff08\u820a\uff09', type: 'misc', c: 'text-sky-300', img: 'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png', noUse: true, d: '\u9019\u4e00\u7248\u7528\u4e0d\u5230\uff0c\u6703\u4fdd\u7559\u5728\u5b58\u6a94\u88e1\u3002' });
  L.addItem(BADGE.rift, { n: '\u4e16\u754c\u738b\u5fbd\u7ae0', type: 'misc', c: 'text-amber-300', img: 'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png', noUse: true, d: '\u9019\u4e00\u7248\u7528\u4e0d\u5230\uff0c\u6703\u4fdd\u7559\u5728\u5b58\u6a94\u88e1\u3002' });
  L.addItem(POTION, { n: '\u5dd4\u5cf0\u9ede\u6578\u85e5\u6c34', type: 'misc', c: 'text-yellow-300', img: 'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png', noUse: true, d: '\u51dd\u8457\u4e16\u754c\u738b\u6b98\u97ff\u7684\u85e5\u6c34\uff0c\u80fd\u8b93\u5dd4\u5cf0\u7b49\u7d1a\u63d0\u5347 1 \u7d1a\u3002' });

  var SOUL = 'afk_wb_soul';
  L.addItem(SOUL, { n: '\u9b44\u9b42', type: 'misc', c: 'text-fuchsia-300', img: 'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png', noUse: true, d: '\u9019\u4e00\u7248\u7528\u4e0d\u5230\uff0c\u6703\u4fdd\u7559\u5728\u5b58\u6a94\u88e1\u3002' });   
  
  var SHOP = {
    rift: [
      { id: POTION, n: 1, cost: 15 },   
      { id: 'afk_fate_unlock', n: 1, cost: 12 },
      { id: 'afk_void_stone', n: 1, cost: 8 },
      { id: SOUL, n: 2, cost: 1 }
    ],
    dream: [], mad: []
  };
  
  
  var BOX = {
    afk_wb_box_mad: { n: '\u760b\u72c2\u5e2d\u7433\u6750\u6599\u7bb1', tier: 'mad', c: 'text-rose-300', pool: [['\u7634\u6c23\u9b54\u77f3', 20, 35], ['\u9ab8\u9aa8\u9b54\u77f3', 10, 35], ['\u5e2d\u7433\u7d50\u6676', 10, 25], ['afk_void_stone', 1, 5]] },
    afk_wb_box_dream: { n: '\u5922\u57df\u93e1\u6750\u6599\u7bb1', tier: 'dream', c: 'text-sky-300', pool: [['\u5922\u8277\u7d50\u6676', 10, 30], ['\u56de\u5922\u6c34\u6676', 10, 25], ['\u54c0\u77f3\u7d50\u6676', 20, 25], ['\u5e2d\u7433\u7d50\u6676', 15, 15], ['afk_yin_stone', 1, 5]] },
    afk_wb_box_rift: { n: '\u6b21\u5143\u6750\u6599\u7bb1', tier: 'rift', c: 'text-violet-300', pool: [['afk_dim_crystal', 10, 30], ['afk_rift_shard', 10, 30], ['afk_rd_sand', 5, 15], ['afk_rd_water', 5, 15], ['afk_rd_thread', 1, 7], ['afk_dim_xcrystal', 1, 3]] }
  };
  Object.keys(BOX).forEach(function (id) { L.addItem(id, { n: BOX[id].n, type: 'misc', c: BOX[id].c, img: 'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png', d: '\u9019\u4e00\u7248\u7528\u4e0d\u5230\uff0c\u6703\u4fdd\u7559\u5728\u5b58\u6a94\u88e1\u3002' }); DB.items[id].noUse = false; DB.items[id].eff = 'afk_wb_box'; });
  var openBox = function (id) {
    var bx = BOX[id]; if (!bx) return '\u9019\u4e0d\u662f\u6750\u6599\u7bb1';
    var pool = bx.pool.map(function (e) { return [DB.items[e[0]] ? e[0] : byName(e[0]), e[1], e[2]]; }).filter(function (e) { return e[0]; });
    if (!pool.length) return '\u7bb1\u5b50\u662f\u7a7a\u7684';
    if (!K.take(id, 1)) return '\u8eab\u4e0a\u6c92\u6709' + bx.n;
    var tot = pool.reduce(function (n, e) { return n + e[2]; }, 0), x = Math.random() * tot, pk = pool[pool.length - 1];
    for (var i = 0; i < pool.length; i++) { x -= pool[i][2]; if (x < 0) { pk = pool[i]; break; } }
    try { gainItem(pk[0], pk[1], true, true); } catch (e) {}
    sys('<span class="text-amber-200">\u6253\u958b' + esc(bx.n) + '\uff1a' + esc(DB.items[pk[0]].n) + ' ×' + pk[1] + '\u3002</span>');
    return '';
  };
  var byName = function (n) { for (var k in DB.items) if (DB.items[k] && DB.items[k].n === n && !/~/.test(k)) return k; return null; };
  var fillShop = function () {
    if (fillShop.done) return; fillShop.done = 1;
    var add = function (tier, name, n, cost, wk) { var id = DB.items[name] ? name : byName(name); if (id) SHOP[tier].push({ id: id, n: n, cost: cost, wk: wk }); };
    SHOP.rift.push({ id: 'afk_wb_box_rift', n: 1, cost: 5 }); SHOP.rift.push({ id: 'afk_wb_box_dream', n: 1, cost: 5 }); SHOP.rift.push({ id: 'afk_wb_box_mad', n: 1, cost: 5 });   
    add('rift', 'afk_card_mst_choice', 1, 30);
    
    try { if (W.__afkPet3 && W.__afkPet3.on2 && W.__afkPet3.on2() && DB.items.afk_pet_rebirth) ['rift'].forEach(function (tr) { SHOP[tr].push({ id: 'afk_pet_rebirth', n: 1, cost: 30, wk: 2 }); if (DB.items.afk_egg_rift) SHOP[tr].push({ id: 'afk_egg_rift', n: 1, cost: 80 }); }); } catch (e) {}   
  };
  var buy = function (tier, idx) {
    fillShop();
    tier = 'rift'; var p = P(), s = store(), e = (SHOP[tier] || [])[idx], d = e && DB.items[e.id]; if (!p || !s || !e || !d) return '\u6c92\u6709\u9019\u500b\u514c\u63db\u9805\u76ee';
    if (!on()) return '\u4e16\u754c\u738b\u9084\u5728\u6e96\u5099\u4e2d';
    if (e.wk && (Number(s.wkBuy[e.id]) || 0) >= e.wk) return '\u9019\u9031\u5df2\u7d93\u63db\u904e\u4e86';
    if (!bTake(e.cost)) return '\u4e16\u754c\u738b\u5fbd\u7ae0\u4e0d\u5920\uff08\u9700\u8981 ' + e.cost + ' \u500b\uff09';
    if (e.wk) s.wkBuy[e.id] = (Number(s.wkBuy[e.id]) || 0) + 1;
    try { gainItem(e.id, e.n, true, true); } catch (er) { console.warn('[AFK-worldboss] \u514c\u63db', er); }
    sys('<span class="text-amber-200">\u7528 ' + e.cost + ' \u500b\u4e16\u754c\u738b\u5fbd\u7ae0\u63db\u5230\u4e86 ' + esc(d.n) + ' ×' + e.n + '\u3002</span>');
    try { saveGame(); } catch (er2) {}
    return '';
  };

  
  var protoByNames = function (names) { for (var i = 0; i < names.length; i++) for (var k in DB.mobs) if (DB.mobs[k] && DB.mobs[k].n === names[i] && !DB.mobs[k].afkWorldBoss) return k; return null; };
  
  var ART = { '\u6b21\u5143\u7570\u8b8a\u5de8\u87fb\u5973\u7687': 1, '\u661f\u8fb0\u4e0d\u6b7b\u9ce5': 1, '\u6c38\u591c\u51b0\u4e4b\u5973\u738b': 1, '\u81f3\u9ad8\u6b7b\u4ea1\u9a0e\u58eb\u30fb\u708e': 1, '\u81f3\u9ad8\u6b7b\u4ea1\u9a0e\u58eb\u30fb\u6f6e': 1, '\u81f3\u9ad8\u6b7b\u4ea1\u9a0e\u58eb\u30fb\u5d50': 1, '\u81f3\u9ad8\u6b7b\u4ea1\u9a0e\u58eb\u30fb\u5ca9': 1, '\u5730\u7344\u4f7f\u8005\u5df4\u98a8\u7279': 1, '\u5730\u7344\u4f7f\u8005\u5df4\u5217\u65af': 1, '\u6bb7\u6d77\u85a9\u7684\u6b98\u5f71': 1, '\u88ab\u4fb5\u8755\u7684\u5730\u9f8d': 1, '\u88ab\u4fb5\u8755\u7684\u6c34\u9f8d': 1, '\u88ab\u4fb5\u8755\u7684\u706b\u9f8d': 1, '\u88ab\u4fb5\u8755\u7684\u98a8\u9f8d': 1 };
  
  var ART2_SLOT = { 7: '\u51a5\u7687\u4e39\u7279\u65af', 8: '\u9b54\u7378\u8ecd\u738b\u5df4\u862d\u5361', 9: '\u9ed1\u7ffc\u9b54\u5973\u8cfd\u5c3c\u65af', 10: '\u5927\u9b54\u6cd5\u5e2b\u54c8\u6c40', 11: '\u6df1\u6df5\u4e4b\u4e3b', 12: '\u53cd\u738b\u80af\u6069', 13: '\u9ed1\u6697\u9577\u8001\u5df4\u9678\u5fb7',
    14: '\u95c7\u9f8d\u54c8\u723e\u5df4\u65af', 15: '\u51a5\u5e9c\u5224\u5b98\u963f\u52aa\u6bd4\u65af', 16: '\u96d9\u751f\u796d\u53f8\u6770\u5f17\u96f7\u5eab', 17: '\u5996\u72d0\u6bba\u751f\u77f3', 18: '\u88c2\u7e2b\u9b3c\u725b\u9b3c', 19: '\u7194\u5ca9\u5580\u746a\u738b', 20: '\u6cf0\u5766\u9ad8\u5d19',
    21: '\u7570\u754c\u5409\u723e\u5854\u65af', 22: '\u51a5\u754c\u708e\u9b54', 23: '\u5149\u8755\u706b\u7130\u4e4b\u5f71', 24: '\u942e\u5200\u6b7b\u795e', 25: '\u6e3e\u6c8c\u610f\u5fd7\u7684\u5deb\u5996', 26: '\u58ae\u5149\u5929\u4f7f\u963f\u7d0d\u91d1', 27: '\u9ab8\u9aa8\u5de8\u4eba' };
  var ART2 = {}, ART_ORIGIN = { '\u4e16\u754c\u738b_\u7570\u754c\u5409\u723e\u5854\u65af': [256, 423] };
  try { var NW = (W.__afkWbMonth && W.__afkWbMonth.NEW) || {}; Object.keys(ART2_SLOT).forEach(function (sl) { var b = NW[sl], f = '\u4e16\u754c\u738b_' + ART2_SLOT[sl]; if (!b) return; [b.n].concat((b.seq || []).map(function (x) { return x.n; }), (b.parts || []).map(function (x) { return x[0]; })).forEach(function (n) { if (n) ART2[n] = f; }); }); } catch (e) {}
  var artOf = function (name) { return ART[name] ? name : (ART2[name] || null); };
  var useArt = function (id, name, artName) {
    try {
      if (typeof MOB_ANIM_8DIR !== 'undefined') { MOB_ANIM_8DIR.add(artName); if (/^\u4e16\u754c\u738b_/.test(artName)) MOB_ANIM_8DIR.add(name); }
      try { if (typeof MOB_ANIM_NAMES !== 'undefined') { MOB_ANIM_NAMES.add(artName); if (/^\u4e16\u754c\u738b_/.test(artName)) MOB_ANIM_NAMES.add(name); } } catch (e) {}
      if (typeof MOB_ANIM_ALIAS !== 'undefined') { if (name === artName) delete MOB_ANIM_ALIAS[name]; else MOB_ANIM_ALIAS[name] = artName; }
      DB.mobs[id].img = 'assets/anim/' + artName + '/d5/idle_0.png';
      regArt(artName);
      try { if (name === artName || /^\u4e16\u754c\u738b_/.test(artName)) W.__afkArtBig.set(name, /^(\u88ab\u4fb5\u8755\u7684|\u4e16\u754c\u738b_)/.test(artName) ? 'afk-art-huge' : 'afk-art-big'); } catch (e2) {}
    } catch (e) {}
  };
  
  var ownLook = function (name, hasArt) {
    var G = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
    try { var fx = G('BOSS_ENTRANCE_FX'); if (fx && fx[name]) fx[name] = Object.assign({}, fx[name], { label: name }); } catch (e) {}
    if (!hasArt) return;
    ['MOB_ANIM_SPRITE_SHADOW', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_BIG', 'MOB_ANIM_SMALL', 'MOB_ANIM_BAKED_SHADOW'].map(G).forEach(function (s) { try { if (s && s.delete) s.delete(name); } catch (e) {} });
    ['MOB_YLIFT', 'MOB_ANIM_SKILL_FX', 'MOB_ANIM_DEATH_FX'].map(G).forEach(function (o) { try { if (o) delete o[name]; } catch (e) {} });
  };
  
  var regArt = function (name) {
    if (regArt.done[name]) return; regArt.done[name] = 1;
    var G = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
    var origin = ART_ORIGIN[name] || (/^(\u88ab\u4fb5\u8755\u7684|\u4e16\u754c\u738b_|\u8a0e\u4f10_)/.test(name) ? [224, 368] : name === '\u4e16\u754c\u738b\u7684\u7737\u5c6c' ? [96, 151] : [160, 251]);
    var F = { idle: 4, attack: 4, hurt: 2, death: 4, skill: 8, walk: 8 }; if (name === '\u661f\u8fb0\u4e0d\u6b7b\u9ce5') F.rebirth = 12;
    try { var man = G('ANIM_MANIFEST'); if (man) { var e = {}; for (var d = 0; d < 8; d++) for (var a in F) e['d' + d + '/' + a + '_'] = F[a]; man['assets/anim/' + name] = e; } } catch (er) {}
    try { var w = ['0']; for (var i = 1; i < F.walk; i++) w.push(i + 'w'); (W.GiranLocalArt = W.GiranLocalArt || {})[name] = { origin: origin, walk: [w, [], []] }; } catch (er2) {}
  };
  regArt.done = {};
  
  try {
    W.__afkArtBig = W.__afkArtBig || new Map();
    var bigCss = document.createElement('style'); bigCss.textContent = '#battle-view.area-fit .mob-target .mob-img-inner.mob-anim.afk-art-big img{max-height:min(240px,27vh)!important}#battle-view.area-fit .mob-target .mob-img-inner.mob-anim.afk-art-huge img{max-height:min(278px,31vh)!important}'; document.head.appendChild(bigCss);
  } catch (e) {}
  var castAnim = function (k, idx) { try { if (state.ff || typeof _mobAnimTrigger !== 'function') return; bosses().forEach(function (m, i) { if (idx != null && i !== idx) return; if (k !== 'rebirth' && m._animAct && m._animAct.k === 'rebirth') return; _mobAnimTrigger(m, k || 'skill'); }); } catch (e) {} };
  try { Object.keys(ART).concat(['\u4e16\u754c\u738b\u7684\u7737\u5c6c', '\u907a\u8de1\u7684\u5de8\u4eba\u738b', '\u767d\u4e4b\u738b', '\u9ed1\u4e4b\u738b', '\u88c2\u53e3\u7684\u5b88\u671b\u8005'], Object.keys(ART2_SLOT).map(function (k) { return '\u4e16\u754c\u738b_' + ART2_SLOT[k]; })).forEach(regArt); } catch (e) {}
  
  var regPlate = function () {
    try {
      var pv = W.AFK_DIMENSION_VIEW && W.AFK_DIMENSION_VIEW.paintings; if (!pv || pv[MAP]) return;
      pv[MAP] = { outline: [[12, 60], [30, 54], [70, 54], [90, 60], [96, 68], [84, 80], [60, 88], [40, 88], [20, 82], [6, 70]].map(function (q) { return [q[0] / 100, q[1] / 100]; }), start: [0.5, 0.70], front: [], holes: [] };
    } catch (e) {}
  };
  try { regPlate(); W.addEventListener('load', regPlate); setTimeout(regPlate, 3000); } catch (e) {}
  var FREE = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);   
  var MINION = 'afk_worldboss_minion';
  var mkMob = function (id, name, protoNames, over) {
    var pk = protoByNames(protoNames), base = pk ? JSON.parse(JSON.stringify(DB.mobs[pk])) : {};
    Object.keys(base).forEach(function (k) { if (/^(n|afkTtmi|hard|img|transformTo|regenHp|regenFix|regenEvery)$/.test(k) || /drop|loot|item/i.test(k)) delete base[k]; });
    DB.mobs[id] = Object.assign(base, { n: name, lv: 100, exp: 0, goldMin: 0, goldMax: 0, noGold: true, beh: '\u4e3b\u52d5' }, over);
    if (pk && DB.mobs[pk].img) DB.mobs[id].img = DB.mobs[pk].img;
    try { L.aliasAnim(name, pk ? DB.mobs[pk].n : protoNames[0]); } catch (e) {}
    var af = artOf(name);
    if (af) useArt(id, name, af); else if (over && over.afkWbMinion) useArt(id, name, '\u4e16\u754c\u738b\u7684\u7737\u5c6c');
    ownLook(name, !!af || !!(over && over.afkWbMinion));
    if (over && over.afkWbMinion) { delete DB.mobs[id].rageHpPct; try { var fx0 = (0, eval)('BOSS_ENTRANCE_FX'); if (fx0) delete fx0[name]; } catch (e) {} }   
    return DB.mobs[id];
  };
  
  var defineBoss = function (b) {
    b = b || today();
    var parts = b.parts || [[b.n, b.e || 'none']];
    parts.forEach(function (pt, i) {
      mkMob(i ? BOSS + '_' + i : BOSS, pt[0], pt[2] || b.proto, { boss: true, s: 'L', e: pt[1] || 'none', hp: REAL_HP, ac: b.ac || -80, mr: b.mr || 100, afkWorldBoss: true });
    });
    mkMob(MINION, b.n + '\u7684\u7737\u5c6c', b.proto, { boss: false, hp: 5e7, ac: -40, mr: 60, afkWbMinion: true });
    return b;
  };
  (function () {
    defineBoss();
    DB.maps[MAP] = [BOSS];
    try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
    try { SPECIAL_AREA_BG[MAP] = 'world/art/wb/scene/world_boss_rift.jpg'; } catch (e) {}
    try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = MAP_N; } catch (e) {}
    try { if (typeof MAP_DESC !== 'undefined') MAP_DESC[MAP] = '\u4e16\u754c\u738b\u5f9e\u9019\u9053\u88c2\u53e3\u63a2\u51fa\u8eab\u4f86\u3002\u7260\u6253\u4e0d\u5012\uff0c\u53ea\u80fd\u5728\u6642\u9593\u5167\u76e1\u91cf\u524a\u4e0b\u7260\u7684\u529b\u91cf\u3002'; } catch (e) {}
  })();
  var here = function () { return typeof mapState !== 'undefined' && mapState.current === MAP; };

  
  var store = function () {
    var p = P(); if (!p) return null;
    var s = p.afkWb; if (!s || typeof s !== 'object') s = p.afkWb = {};
    var d = dayKey(), w = weekKey();
    if (s.day !== d) { s.day = d; s.normal = 0; s.solo = 0; }
    if (s.week !== w) { s.week = w; s.wkBadge = 0; s.wkPotion = 0; s.wkBuy = {}; }
    if (!s.wkBuy || typeof s.wkBuy !== 'object') s.wkBuy = {};
    s.wkBadge = Math.max(0, Math.floor(Number(s.wkBadge) || 0)); s.wkPotion = Math.max(0, Math.floor(Number(s.wkPotion) || 0));
    return s;
  };
  var run = function () { var p = P(), s = p && p.afkWb; return s && s.run && !s.run.done ? s.run : null; };
  var soloNow = function () { var r = run(); return !!(r && r.mode === 'solo' && here()); };
  var bosses = function () { return (mapState.mobs || []).filter(function (m) { return m && m.afkWorldBoss && m._wb; }); };
  var dealt = function () { return bosses().reduce(function (s, m) { return s + Math.max(0, (Number(m.hp) || 0) - Math.max(0, Number(m.curHp) || 0)); }, 0); };
  var holding = function (id) { var p = P(); return p ? (p.inv || []).reduce(function (n, i) { return n + (i && i.id === id ? (Number(i.cnt) || 1) : 0); }, 0) : 0; };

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
  
  var curBoss = function (r) { r = r || run(); if (!r) return today(); var b = BOSSES[r.wd] || today(), q = seqOf(b); return q && (r.phase || 0) < q.length ? q[r.phase || 0] : b; };
  var speedOf = function (r) { var b = curBoss(r); return (b.fast || 1) * (r.rage ? 1.5 : 1); };
  var placeBoss = function () {
    var p = P(), r = run(), b = defineBoss(curBoss(r)), parts = b.parts || [[b.n]], lv = Math.max(80, Number(p && p.lv) || 80), k = lv / 100;
    var slots = parts.length >= 4 ? [0, 1, 3, 4] : parts.length === 3 ? [1, 2, 3] : parts.length === 2 ? [1, 3] : [2];
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null];
    parts.forEach(function (pt, i) {
      var id = i ? BOSS + '_' + i : BOSS, base = JSON.parse(JSON.stringify(DB.mobs[id]));
      base.lv = lv;
      if (Array.isArray(base.dmg)) base.dmg = [base.dmg[0], Math.max(2, Math.round(base.dmg[1] * k * 1.2 * (r && r.rage ? 2 : 1) * atkK(r)))];
      base.hit = Math.round((base.hit || 60) * k * 1.2); base.db = Math.round((base.db || 0) * k);
      base.atkSpd = Math.max(0.2, (Number(base.atkSpd) || 1.6) / (r ? speedOf(r) : 1));
      L.boss.place(slots[i], base, { mobId: id, afkWorldBoss: true, _wb: 1 });
    });
    try { bosses().forEach(function (m) { m._rrBorn = m._rrBorn || 1; m._rrBar = 2; m._rrShield = 0; m._rrShieldMax = 0; watch(m); }); } catch (e) {}   
    try { mapState.targetIdx = slots[0]; } catch (e) {}
    try { if (!state.ff) renderMobs(); } catch (e) {}
  };
  
  var WBS = function () { return W.__afkWbStage || null; };
  var wbsMode = function (mode) { return mode === 'solo' ? 'solo' : 'team'; };
  var wbsGet = function (mode) { var S = WBS(); return S ? S.get(wbsMode(mode)) : 1; };
  var wbsHp = function (mode) { var S = WBS(); return S ? (S.kOf ? S.kOf(wbsMode(mode)) : S.hp(wbsMode(mode), wbsGet(mode))) : 1; };   
  var wbsSup = function (mode) { var S = WBS(); return S ? S.sup(wbsMode(mode), wbsGet(mode)) : 1; };
  
  var phOf = function (r) { var S = WBS(); return S && S.phaseOf && r ? S.phaseOf(r.dmg, r.cap) : 1; };
  var atkK = function (r) { var S = WBS(); return S && S.phAtk && r ? S.phAtk(r.ph || 1) : 1; };
  var cdK = function (r) { var S = WBS(); return S && S.phCd && r ? S.phCd(r.ph || 1) : 1; };
  var phPct = function (r) { var S = WBS(); return S && S.phasePct ? S.phasePct(r.ph || phOf(r)) : Math.min(300, r.dmg / r.cap * 100); };
  var phaseUp = function (r, ph) {
    var S = WBS(), old = r.ph || 1; if (!S || ph <= old) return;
    var a0 = S.phAtk(old), a1 = S.phAtk(ph); r.ph = ph;
    bosses().forEach(function (m) { if (Array.isArray(m.dmg)) m.dmg = [m.dmg[0], Math.max(2, Math.round(m.dmg[1] * a1 / a0))]; });
    sys('<span class="font-bold" style="color:#f472b6">\u2694\ufe0f ' + esc(curBoss(r).n) + ' \u9032\u5165\u7b2c ' + ph + ' \u968e\u6bb5\uff08\u5b8c\u6210 ' + S.phasePct(ph) + '%\uff09\uff01\u653b\u64ca +' + Math.round((a1 - 1) * 100) + '%\u3001\u6280\u80fd\u66f4\u983b\u7e41' + (ph === 4 ? '\uff0c\u958b\u59cb\u4f7f\u51fa\u66f4\u591a\u62db\u5f0f' : ph >= S.PH_MAX ? '\uff0c\u6280\u80fd\u51b7\u537b\u6e1b\u534a' : '') + '\u3002</span>');
    try { castAnim('skill'); } catch (e) {}
  };
  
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
  var wbAllies = function (mode) { try { return mode !== 'solo' && W.GiranPartyView && GiranPartyView.combatAllies ? (GiranPartyView.combatAllies() || []) : []; } catch (e) { return []; } };
  var why = function (mode) {
    var p = P(), s = store(); if (!p || !s) return '\u6c92\u6709\u89d2\u8272';
    if (!on()) return '\u4e16\u754c\u738b\u76ee\u524d\u95dc\u9589\u4e2d';
    if (CLOSED) return '\u4e16\u754c\u738b\u5df2\u7d93\u95dc\u9589';
    if (p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u4e16\u754c\u738b';
    
    if (p.dead) return '\u5012\u4e0b\u7684\u6642\u5019\u4e0d\u80fd\u6311\u6230';
    if (run() || (W.__afkWbRaid && W.__afkWbRaid.run && W.__afkWbRaid.run())) return '\u9019\u4e00\u5834\u9084\u6c92\u7d50\u675f';
    if (ffBusy()) return '\u96e2\u7dda\u639b\u6a5f\u9084\u5728\u7d50\u7b97\uff0c\u7b49\u5b83\u8dd1\u5b8c\u518d\u4f86';
    try { if (typeof currentRoleMercenaryEmployer === 'function' && currentRoleMercenaryEmployer()) return '\u53d7\u50f1\u7576\u50ad\u5175\u7684\u6642\u5019\u4e0d\u80fd\u6311\u6230\uff0c\u5148\u89e3\u6563\u50ad\u5175\u5951\u7d04'; } catch (e) {}
    if (!tierOf(p)) return '\u53ea\u6709\u760b\u72c2\u5e2d\u7433\u3001\u5922\u57df\u93e1\u3001\u6b21\u5143\u88c2\u7e2b\u7684\u89d2\u8272\u53ef\u4ee5\u6311\u6230';
    if (!FREE && (mode === 'solo' ? s.solo : s.normal)) return '\u4eca\u5929\u5df2\u7d93\u6253\u904e\u4e86\uff0c\u660e\u5929\u518d\u4f86';
    return '';
  };
  var enter = function (mode, arg) {
    regPlate();
    var p = P(), s = store(), w = why(mode); if (w) { sys('<span class="text-rose-300">' + esc(w) + '\u3002</span>'); return false; }
    var b = today(), tier = tierOf(p), sl = slotNow();
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    try { if (typeof closeTownFloatWindow === 'function') closeTownFloatWindow(); } catch (e) {}
    if (mode === 'solo') s.solo = 1; else s.normal = 1;   
    try { var sn0 = sealNote(wbAllies(mode), '\u50ad\u5175'); if (sn0) sys('<span class="text-amber-300">\ud83d\udd12 ' + esc(sn0) + '</span>'); } catch (eSN) {}
    s.run = { mode: mode === 'solo' ? 'solo' : 'normal', tier: tier, wd: sl, phase: 0, phaseBase: 0, boss: (seqOf(b) ? seqOf(b)[0].n : b.n), mult: b.mult || 1, k: wbsHp(mode), cap: capOf(wdNow(), mode, tier) * (b.capK || 1) * wbsHp(mode), stage: wbsGet(mode), sup: wbsSup(mode), ph: 1, start: Date.now(), until: Date.now() + FIGHT_MS, dmg: 0, done: false };
    mapState.current = MAP; p.lastBattleMap = MAP; mapState.forceBoss = false;
    placeBoss();
    sys('<span class="font-bold" style="color:#fcd34d">\u2694\ufe0f \u4e16\u754c\u738b\u300c' + esc(b.n) + '\u300d\u73fe\u8eab\uff01' + (mode === 'solo' ? '\u55ae\u4eba\u6311\u6230\uff1a\u53ea\u6709\u4f60\u81ea\u5df1\u4e0a\u5834\uff0c\u50ad\u5175\u5728\u5834\u908a\u7b49\u5019\u3002' : TIER_N[tier] + '\u96e3\u5ea6\u3002') + '5 \u5206\u9418\u5167\u76e1\u91cf\u524a\u4e0b\u7260\u7684\u529b\u91cf\u3002</span>');
    try { if (typeof _vfxClearAll === 'function') _vfxClearAll(); } catch (e) {}
    try { calcStats(); } catch (e) {}
    showBattle(); hud();
    return true;
  };
  var give = function (id, n) { if (!(n > 0)) return 0; try { gainItem(id, n, true, true); return n; } catch (e) { console.warn('[AFK-worldboss] \u767c\u734e', e); return 0; } };
  var settle = function (r) {
    var s = store(), day = BOSSES[r.wd] || {}, out = [];
    
    r.phEnd = phOf(r);
    var pctRaw = r.dmg / r.cap * 100, pct = phPct({ ph: r.phEnd, dmg: r.dmg, cap: r.cap });   
    r.pctRaw = Math.floor(pctRaw * 10) / 10;
    if (r.mode === 'solo') {
      var base = pct >= 100 ? 3 : pct >= 60 ? 2 : pct >= 30 ? 1 : 0, got = Math.min(base, Math.max(0, WK_POTION - s.wkPotion));
      var extra = (pct >= 200 ? 1 : 0) + (pct >= 300 ? 1 : 0);   
      s.wkPotion += got;
      var sm = (WBS() && r.stage) ? WBS().rewardMul(r.stage) : 1, potB = WBS() ? WBS().bound(POTION) : POTION;   
      var n = give(potB, Math.round((got + extra) * sm));
      if (n) out.push(DB.items[potB].n + ' ×' + n + (extra ? '\uff08\u542b\u6311\u6230\u734e\u52f5\uff09' : ''));
      if (base > got) out.push('\u9019\u9031\u7684\u85e5\u6c34\u5df2\u9054\u4e0a\u9650 ' + WK_POTION + ' \u74f6');
      
      try { if (M) { var sn = M.soloSouls(pct), sid = M.boundId(M.soulId(r.wd)); if (give(sid, sn)) out.push(DB.items[sid].n + ' ×' + sn); } } catch (eM) {}
      
      try {
        if (W.__afkPet3 && W.__afkPet3.on2 && W.__afkPet3.on2() && DB.items.afk_pet_pack) {
          var pk = pct >= 300 ? 5 : pct >= 200 ? 4 : pct >= 100 ? 3 : pct >= 60 ? 2 : pct >= 30 ? 1 : 0;
          pk = Math.round(pk * sm);
          var pkB = WBS() ? WBS().bound('afk_pet_pack') : 'afk_pet_pack';
          if (give(pkB, pk)) out.push(DB.items[pkB].n + ' ×' + pk);
        }
      } catch (e) {}
    } else {
      var want = pct >= 200 ? 10 : pct >= 150 ? 8 : pct >= 100 ? 5 : pct >= 60 ? 3 : pct >= 30 ? 2 : 1;
      want = Math.round(want * (r.mult || 1));
      var id = BADGE.rift, room = Math.max(0, Math.min(WK_BADGE - s.wkBadge, HOLD_BADGE - ALLB.reduce(function (n, b) { return n + holding(b); }, 0))), g = Math.min(want, room);
      s.wkBadge += g;
      if (give(id, g)) out.push(DB.items[id].n + ' ×' + g);
      if (want > g) out.push(s.wkBadge >= WK_BADGE ? '\u9019\u9031\u7684\u5fbd\u7ae0\u5df2\u9054\u4e0a\u9650 ' + WK_BADGE + ' \u500b' : '\u8eab\u4e0a\u7684\u5fbd\u7ae0\u5df2\u9054\u4e0a\u9650 ' + HOLD_BADGE + ' \u500b');
      try { if (M) { var tn = M.teamSouls(pct), tid = M.soulId(r.wd); if (give(tid, tn)) out.push(DB.items[tid].n + ' ×' + tn); } } catch (eM) {}   
      try { if (WBS() && r.stage) out = out.concat(WBS().stageRewards(r.stage, pct, r.wd)); } catch (e) {}   
    }
    r.pct = Math.floor(pct * 10) / 10; r.reward = out.join('\uff1b');
    return out;
  };
  var finish = function (reason) {
    var r = run(); if (!r) return;
    if (here() && reason !== 'ff' && !ffBusy()) { r.raw = (r.raw || 0) + gained(r, P()); r.dmg = Math.max(r.dmg || 0, r.raw * (1 + wbBonus(P())) * (r.sup || 1)); }
    r.done = true; r.why = reason; r.endAt = Date.now();
    try { if (soloBench) soloBack(); } catch (eB) {}   
    try { if (W.__giranTester && /^(127\.0\.0\.1|localhost)$/.test(location.hostname)) { var secT = Math.max(1, Math.round((r.ticks || 0) / 10)); sys('<span style="color:#94a3b8">\uff08\u6e2c\u8a66\u7528\uff09' + esc(r.boss) + '\u30fb' + (r.mode === 'solo' ? '\u55ae\u4eba' : '\u4e00\u822c') + '\uff1a\u6253\u4e86 ' + secT + ' \u79d2\uff0c\u738b\u5be6\u969b\u6389\u8840 ' + big(r.hpAll || 0) + '\uff0c\u8a08\u5206 ' + big(r.dmg || 0) + '\uff0c\u76ee\u524d\u76ee\u6a19 ' + big(r.cap) + '\u3002\u7167\u9019\u4e00\u5834\u7684\u8f38\u51fa\u6253\u6eff 5 \u5206\u9418\u3001\u8981\u525b\u597d 80%\uff0c\u76ee\u6a19\u7d04 ' + big((r.hpAll || 0) * 300 / secT / 0.8) + '\u3002</span>'); } } catch (eT) {}
    var p = P(), out = [];
    try { out = settle(r); } catch (e) { console.warn('[AFK-worldboss] \u7d50\u7b97', e); }
    if (r.wander) { try { out = out.concat(wReward(r)); } catch (e) { console.warn('[AFK-worldboss] \u904a\u8569\u7d50\u7b97', e); } r.reward = out.join('\uff1b'); try { store().last = { wander: 1, boss: r.boss, pct: r.pct, reward: r.reward, at: Date.now() }; } catch (e) {} }
    try { if (W.__afkSunExp) W.__afkSunExp('wb'); } catch (e) {}   
    try { report(r); } catch (e) {}
    try { if (WBS() && (r.pctRaw || r.pct) > 0) WBS().report(wbsMode(r.mode), r.pctRaw || r.pct, r.stage || 1, r.k); } catch (e) {}
    sys('<span class="font-bold" style="color:#fcd34d">\u2694\ufe0f \u4e16\u754c\u738b\u6311\u6230\u7d50\u675f\uff08' + (reason === 'time' ? '\u6642\u9593\u5230' : reason === 'dead' ? '\u4f60\u5012\u4e0b\u4e86' : reason === 'ff' ? '\u96e2\u7dda\u7d50\u7b97\u4e2d\u65b7\u4e86\u9019\u4e00\u5834' : '\u96e2\u958b\u6230\u5834') + '\uff09\uff1a\u524a\u4e0b ' + big(r.dmg) + '\uff0c\u6253\u5230\u7b2c ' + (r.phEnd || 1) + ' \u968e\u6bb5\uff0c\u5b8c\u6210 ' + r.pct + '%\u3002' + (out.length ? '\u7372\u5f97\uff1a' + esc(out.join('\uff1b')) + '\u3002' : '\u9019\u6b21\u6c92\u6709\u62ff\u5230\u734e\u52f5\u3002') + '</span>');
    if (here()) { try { if (p && !p.dead) { setMapSelectors(TOWN); changeMap(true); } } catch (e) {} }
    try { calcStats(); } catch (e) {}
    hud(); try { saveGame(); } catch (e) {}
  };

  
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
  
  
  var soloBench = null;
  var soloStow = function () { var p = P(); if (!p || soloBench) return; soloBench = { owner: p, list: p.allies || [], guards: p.guardsV2 }; p.allies = []; if (Array.isArray(p.guardsV2)) p.guardsV2 = [];     try { calcStats(); } catch (e) {} try { if (typeof updateUI === 'function') updateUI(); } catch (e) {} };
  var soloBack = function () { if (!soloBench) return; var b = soloBench; soloBench = null; try { if (b.owner && (!b.owner.allies || !b.owner.allies.length)) b.owner.allies = b.list; if (b.owner && Array.isArray(b.guards) && (!b.owner.guardsV2 || !b.owner.guardsV2.length)) b.owner.guardsV2 = b.guards; } catch (e) {} try { calcStats(); } catch (e) {} try { if (typeof updateUI === 'function') updateUI(); } catch (e) {} };
  if (typeof W.saveGame === 'function' && !W.saveGame.__wbSolo) {
    var oSaveSolo = W.saveGame;
    W.saveGame = function () {
      if (!soloBench || P() !== soloBench.owner) return oSaveSolo.apply(this, arguments);
      var cur = soloBench.owner.allies, curG = soloBench.owner.guardsV2; soloBench.owner.allies = soloBench.list; if (Array.isArray(soloBench.guards)) soloBench.owner.guardsV2 = soloBench.guards;
      try { return oSaveSolo.apply(this, arguments); } finally { soloBench.owner.allies = cur; soloBench.owner.guardsV2 = curG; }
    };
    W.saveGame.__wbSolo = 1; try { (0, eval)('saveGame = window.saveGame'); } catch (e) {}
  }
  setInterval(function () { try { if (soloNow()) { if (!soloBench) soloStow(); } else if (soloBench) soloBack(); } catch (e) {} }, 300);
  
  ['alliesTick', 'castleGuardTick'].forEach(function (name) {
    var o = W[name]; if (typeof o !== 'function') return;
    var f = function () { if (soloNow()) return; return o.apply(this, arguments); };
    Object.keys(o).forEach(function (k) { if (!(k in f)) f[k] = o[k]; });
    W[name] = f; try { (0, eval)(name + ' = window.' + name); } catch (e) {}
  });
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
            
            for (var qi = 0; qi < (mapState.mobs || []).length; qi++) { var qm = mapState.mobs[qi]; if (qm && !qm._wb && !qm.afkWbMinion) mapState.mobs[qi] = null; }
            if (!(r.reviveAt > TN()) && !bosses().some(function (m) { return !m._dead && m.curHp > 0; })) { r.banked = r.raw || 0; placeBoss(); }   
            r.raw = (r.raw || 0) + gained(r, p);   
            if (!r.scaled && r.mode === 'normal' && r.tier !== 'rift' && !seqOf(BOSSES[r.wd]) && TN() - r.start >= 10000) { r.scaled = 1; var est = r.raw / ((TN() - r.start) / 1000) * 300; if (est > r.cap) { r.cap = est; sys('<span style="color:#fcd34d">\u4e16\u754c\u738b\u611f\u61c9\u5230\u4f60\u7684\u529b\u91cf\uff0c\u8b8a\u5f97\u66f4\u96e3\u5c0d\u4ed8\u4e86\u3002</span>'); } }
            r.dmg = Math.max(r.dmg || 0, r.raw * (1 + wbBonus(p)) * (r.sup || 1));   
            try { var ph0 = phOf(r); if (ph0 > (r.ph || 1)) phaseUp(r, ph0); } catch (eP) {}
            try { mech(r, p); } catch (e2) { console.warn('[AFK-worldboss] \u6a5f\u5236', e2); }
            if (p.dead) finish('dead');
            else if (TN() >= r.until || Date.now() >= r.until + FIGHT_MS) finish('time');
          }
        }
        if (Date.now() - (hud.at || 0) > 500) hud();
      } catch (e) {}
      return r0;
    };
  }
  
  var say = function (name, color, text, idx) { castAnim('skill', idx); try { L.clog('<span style="color:' + color + ';font-weight:700">\u3010' + name + '\u3011</span>' + text); } catch (e) {} };
  var nameOf = function (t) { return t === P() ? '\u4f60' : esc(t.name || t._allyName || t.n || '\u968a\u53cb'); };
  var team = function () { var r = run(), p = P(); if (r && r.mode === 'solo') return p && !p.dead ? [p] : []; try { return L.boss.party(); } catch (e) { return p ? [p] : []; } };
  var mhpOf = function (t) { return Number(t.mhp) || Number(t.maxHp) || Number(t.hp) || 1; };
  var hpOf = function (t) { return t === P() ? t.hp : t.curHp; };
  var hit = function (t, pct) { try { L.boss.hurt(t, mhpOf(t) * pct * atkK(run()), false); } catch (e) {} };   
  var pickOne = function () { var a = team(); return a.length ? a[Math.floor(Math.random() * a.length)] : null; };
  var stun = function (t, ticks) { try { var B = W.AFK_RELIC_DEFENSE_BRIDGE; if (B && B.setStatus) B.setStatus(t, 'stun', ticks, bosses()[0]); else if (t.statuses) t.statuses.stun = ticks; } catch (e) {} };
  var dispel = function (t) { var n = 0, b = t && t.buffs; if (!b) return 0; Object.keys(b).forEach(function (k) { if (b[k] > 0 && DB.skills && DB.skills[k] && k !== 'poly') { b[k] = 0; n++; } }); return n; };
  var every = function (r, key, sec) { sec = sec * cdK(r); var now = TN(); if (!r.cd) r.cd = {}; if (!r.cd[key]) { r.cd[key] = now + sec * 1000; return false; } if (now < r.cd[key]) return false; r.cd[key] = now + sec * 1000; return true; };
  var mech = function (r, p) {
    var now = TN(); if (now - (r.mechAt || 0) < 1000) return; r.mechAt = now;
    var b = curBoss(r), day = BOSSES[r.wd] || {}, color = '#fbbf24', bn = esc(b.n);
    
    
    var dq = seqOf(day);
    if (dq && (r.phase || 0) < dq.length && (r.ticks || 0) >= ((r.phase || 0) + 1) * (day.seqTicks || GAUNT_TICKS)) {
      r.phase = (r.phase || 0) + 1; r.phaseBase = r.dmg; r.banked = r.raw || 0; r.cd = {}; r.dots = []; r.reviveAt = 0; r.guard = null; r.lifeBase = null;
      var nb = curBoss(r); r.boss = nb.n;
      sys('<span class="font-bold" style="color:#fcd34d">\u2694\ufe0f ' + bn + ' \u9000\u56de\u88c2\u53e3\u3002' + (r.phase >= dq.length ? esc(nb.n) + ' \u73fe\u8eab\u4e86\uff01' : '\u63a5\u8457\u662f' + esc(nb.n) + '\uff08\u7b2c ' + (r.phase + 1) + '\uff0f' + (dq.length + 1) + (day.seq ? ' \u968e\u6bb5' : ' \u96bb') + '\uff09\u3002') + '</span>');
      mapState.mobs = [null, null, null, null, null]; placeBoss(); try { calcStats(); } catch (e) {}
      return;
    }
    
    if (b.phoenix) {
      if (r.reviveAt) { if (now >= r.reviveAt) { r.reviveAt = 0; placeBoss(); team().forEach(function (t) { if (t === p) p.mp = 0; else if (t.curMp != null) t.curMp = 0; }); say('\u91cd\u751f', color, bn + (b.reviveTxt ? ' ' + b.reviveTxt : ' \u81ea\u7070\u71fc\u4e2d\u91cd\u751f') + '\uff0c\u5438\u4e7e\u4e86\u5168\u968a\u7684\u9b54\u529b\u3002'); castAnim(b === BOSSES[2] ? 'rebirth' : 'skill'); } return; }
      if (r.lifeBase == null || r.lifeBoss !== (r.phase || 0)) { r.lifeBase = r.dmg; r.lifeBoss = r.phase || 0; r.lifePh = r.ph || 1; }
      if ((r.ph || 1) > (r.lifePh || 1)) {     r.lifePh = r.ph || 1; var life = r.lives = (r.lives || 0) + 1; r.lifeBase = r.dmg; r.banked = r.raw || 0; mapState.mobs = [null, null, null, null, null]; r.reviveAt = now + 3000; try { if (!state.ff) renderMobs(); } catch (e) {} say(b === BOSSES[2] ? '\u6d85\u69c3' : '\u5012\u4e0b', color, bn + (b === BOSSES[2] ? ' \u5316\u6210\u7070\u71fc' : ' \u5012\u4e0b\u4e86') + '\uff08\u7b2c ' + life + ' \u6b21\uff09\uff0c3 \u79d2\u5f8c\u91cd\u751f\u3002'); return; }
      if (b === BOSSES[2] && every(r, 'burn', 15)) { team().forEach(function (t) { hit(t, 0.10); }); say('\u661f\u8fb0\u71c3\u71d2', color, '\u5168\u968a\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 10%\u3002'); }
    }
    
    r.dots = (r.dots || []).filter(function (d) { return d.until > now; });
    r.dots.forEach(function (d) { team().forEach(function (t) { if (!d.who || d.who === (t === p ? 'p' : t._slot || t.name)) hit(t, d.pct); }); });
    
    if (every(r, 'aoe', 20)) { team().forEach(function (t) { hit(t, 0.08); }); say('\u9707\u76ea', color, bn + ' \u7684\u529b\u91cf\u6a6b\u6383\u5168\u5834\uff0c\u5168\u968a\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 8%\u3002'); }
    if (every(r, 'stun', 30)) { var t1 = pickOne(), t1b = (r.ph || 1) >= 4 ? pickOne() : null; if (t1b === t1) t1b = null; if (t1) { stun(t1, 3 * SEC); if (t1b) stun(t1b, 3 * SEC); say('\u6688\u7729', color, nameOf(t1) + (t1b ? '\u3001' + nameOf(t1b) : '') + ' \u88ab\u9707\u5f97\u52d5\u5f48\u4e0d\u5f97\uff083 \u79d2\uff09\u3002'); } }
    if (every(r, 'dispel', 45)) { var n = 0; team().forEach(function (t) { n += dispel(t); }); if (n) { try { calcStats(); } catch (e) {} say('\u76f8\u6d88', color, bn + ' \u62b9\u53bb\u4e86\u5168\u968a\u8eab\u4e0a\u7684 ' + n + ' \u500b\u589e\u76ca\u3002'); } }
    if (every(r, 'reflect', 40)) { r.reflect = r.raw || 0; say('\u53cd\u5f48', color, bn + ' \u5f35\u958b\u4e86\u53cd\u5f48\u7684\u969c\u58c1\uff0c\u4e0b\u4e00\u6b21\u6253\u5728\u7260\u8eab\u4e0a\u7684\u50b7\u5bb3\u6703\u5f48\u56de\u4f86\u3002'); }
    else if (r.reflect != null && (r.raw || 0) > r.reflect) { r.reflect = null; var t2 = p.dead ? pickOne() : p; if (t2) { hit(t2, 0.20); say('\u53cd\u5f48', color, '\u969c\u58c1\u628a\u50b7\u5bb3\u5f48\u4e86\u56de\u4f86\uff0c' + nameOf(t2) + ' \u5931\u53bb\u6700\u5927\u751f\u547d\u7684 20%\u3002'); } }
    if (every(r, 'chase', 25)) { var low = team().sort(function (x, y) { return hpOf(x) / mhpOf(x) - hpOf(y) / mhpOf(y); })[0]; if (low) { hit(low, 0.15); say('\u8ffd\u64ca', color, bn + ' \u76ef\u4e0a\u4e86\u6700\u865b\u5f31\u7684' + nameOf(low) + '\uff0c\u8ffd\u52a0\u6700\u5927\u751f\u547d 15% \u7684\u50b7\u5bb3\u3002'); } }
    if (every(r, 'poison', 35)) { r.dots.push({ until: now + 8000, pct: 0.02 }); say('\u4e2d\u6bd2', color, '\u6bd2\u9727\u7030\u6f2b\uff0c\u5168\u968a\u6bcf\u79d2\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 2%\uff088 \u79d2\uff09\u3002'); }
    if (every(r, 'bleed', 50)) { var t3 = pickOne(); if (t3) { r.dots.push({ until: now + 10000, pct: 0.03, who: t3 === p ? 'p' : (t3._slot || t3.name) }); say('\u6d41\u8840', color, nameOf(t3) + ' \u88ab\u6495\u958b\u4e86\u50b7\u53e3\uff0c\u6bcf\u79d2\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 3%\uff0810 \u79d2\uff09\u3002'); } }
    if (!r.rage && r.until - now <= 60000) { r.rage = 1; bosses().forEach(function (m) { if (Array.isArray(m.dmg)) m.dmg = [m.dmg[0], m.dmg[1] * 2]; m.atkSpd = Math.max(0.2, (Number(m.atkSpd) || 1.6) / 1.5); }); say('\u66b4\u8d70', '#f87171', bn + ' \u66b4\u8d70\u4e86\uff01\u6700\u5f8c\u4e00\u5206\u9418\uff0c\u7260\u7684\u653b\u64ca\u52a0\u500d\u3001\u51fa\u624b\u66f4\u5feb\u3002'); }
    
    var all = function (pct) { team().forEach(function (t) { hit(t, pct); }); };
    var dot = function (sec, pct, who) { r.dots.push({ until: now + sec * 1000, pct: pct, who: who ? (who === p ? 'p' : (who._slot || who.name)) : undefined }); };
    var drain = function (pct) { team().forEach(function (t) { if (t === p) p.mp = Math.max(0, Math.floor(p.mp * (1 - pct))); else if (t.curMp != null) t.curMp = Math.max(0, Math.floor(t.curMp * (1 - pct))); }); };
    var guard = function (sec, mult) { r.guard = { until: now + sec * 1000, mult: mult }; };
    var top = function () { return team().sort(function (x, y) { return hpOf(y) / mhpOf(y) - hpOf(x) / mhpOf(x); })[0]; };
    var idx = BOSSES.indexOf(b), t9;
    if (idx === 1) {   
      if (every(r, 'acid', 22)) { dot(6, 0.02); say('\u9178\u6db2\u5674\u5410', color, '\u8150\u8755\u7684\u9178\u6db2\u7051\u6eff\u5168\u5834\uff0c\u5168\u968a\u6bcf\u79d2\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 2%\uff086 \u79d2\uff09\u3002'); }
      if (every(r, 'tunnel', 33)) { t9 = pickOne(); if (t9) { stun(t9, 3 * SEC); hit(t9, 0.15); say('\u5730\u9053\u7a81\u8972', color, bn + ' \u5f9e' + nameOf(t9) + '\u8173\u4e0b\u947d\u51fa\u4f86\uff0c\u6688\u7729 3 \u79d2\u4e26\u9020\u6210\u6700\u5927\u751f\u547d 15% \u7684\u50b7\u5bb3\u3002'); } }
    } else if (idx === 2) {   
      if (every(r, 'dive', 27)) { t9 = top(); if (t9) { hit(t9, 0.20); say('\u70c8\u7130\u4fef\u885d', color, bn + ' \u671d\u6700\u6709\u9918\u529b\u7684' + nameOf(t9) + '\u4fef\u885d\uff0c\u9020\u6210\u6700\u5927\u751f\u547d 20% \u7684\u50b7\u5bb3\u3002'); } }
      if (r.lives && r.ashFor !== r.lives && !r.reviveAt) { r.ashFor = r.lives; guard(10, 0.5); say('\u7070\u71fc\u8b77\u76fe', color, '\u525b\u91cd\u751f\u7684 ' + bn + ' \u88ab\u7070\u71fc\u88f9\u4f4f\uff0c10 \u79d2\u5167\u524a\u4e0b\u7684\u529b\u91cf\u53ea\u7b97\u4e00\u534a\u3002'); }
    } else if (idx === 3) {   
      if (every(r, 'freeze', 26)) { t9 = pickOne(); if (t9) { stun(t9, 4 * SEC); say('\u51b0\u5c01', color, nameOf(t9) + ' \u88ab\u51cd\u6210\u4e86\u51b0\u96d5\uff084 \u79d2\uff09\u3002'); } }
      if (every(r, 'blizzard', 38)) { all(0.10); drain(0.20); say('\u66b4\u98a8\u96ea', color, '\u66b4\u98a8\u96ea\u6a6b\u6383\u5168\u5834\uff0c\u5168\u968a\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 10% \u548c 20% \u7684 MP\u3002'); }
      if (every(r, 'mirror', 55)) { dot(8, 0.03, p); say('\u51b0\u93e1', color, bn + ' \u7acb\u8d77\u51b0\u93e1\uff0c\u4f60\u6253\u51fa\u53bb\u7684\u529b\u91cf\u6709\u4e00\u90e8\u5206\u5f48\u4e86\u56de\u4f86\uff1a8 \u79d2\u5167\u6bcf\u79d2\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 3%\u3002'); }
    } else if (idx === 4) {   
      if (every(r, 'slash4', 20)) { for (var q4 = 0; q4 < 4; q4++) { t9 = pickOne(); if (t9) hit(t9, 0.06); } say('\u56db\u9a0e\u9023\u65ac', color, '\u56db\u540d\u9a0e\u58eb\u540c\u6642\u51fa\u528d\uff0c\u96a8\u6a5f\u65ac\u5411\u56db\u500b\u76ee\u6a19\uff0c\u5404\u9020\u6210\u6700\u5927\u751f\u547d\u7684 6%\u3002'); }
      if (r.doom && now >= r.doom.at) { t9 = team().filter(function (t) { return (t === p ? 'p' : (t._slot || t.name)) === r.doom.who; })[0]; if (t9) { hit(t9, 0.40); say('\u6b7b\u4ea1\u5ba3\u544a', '#f87171', '\u5ba3\u544a\u61c9\u9a57\uff0c' + nameOf(t9) + ' \u5931\u53bb\u6700\u5927\u751f\u547d\u7684 40%\u3002'); } r.doom = null; }
      if (every(r, 'doom', 45)) { t9 = pickOne(); if (t9) { r.doom = { at: now + 8000, who: t9 === p ? 'p' : (t9._slot || t9.name) }; say('\u6b7b\u4ea1\u5ba3\u544a', color, nameOf(t9) + ' \u88ab\u6b7b\u4ea1\u9a0e\u58eb\u9ede\u540d\uff1a8 \u79d2\u5f8c\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 40%\uff0c\u5148\u628a\u8840\u88dc\u8d77\u4f86\u3002'); } }
      if (every(r, 'blackfire', 31)) { dot(5, 0.03); say('\u9ed1\u7130', color, '\u9ed1\u8272\u7684\u706b\u7130\u7e8f\u4e0a\u5168\u968a\uff0c\u6bcf\u79d2\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 3%\uff085 \u79d2\uff09\u3002'); }
    } else if (idx === 5) {   
      if (every(r, 'hellfire', 24)) { all(0.12); say('\u696d\u706b', color, '\u5df4\u98a8\u7279\u5410\u51fa\u696d\u706b\uff0c\u5168\u968a\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 12%\u3002'); }
      if (every(r, 'thunder', 29)) { for (var q5 = 0; q5 < 2; q5++) { t9 = pickOne(); if (t9) { stun(t9, 2 * SEC); hit(t9, 0.10); } } say('\u7344\u96f7', color, '\u5df4\u5217\u65af\u964d\u4e0b\u7344\u96f7\uff0c\u5169\u500b\u76ee\u6a19\u6688\u7729 2 \u79d2\u4e26\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 10%\u3002'); }
      if (every(r, 'soul', 41)) { drain(0.30); say('\u5438\u9b42', color, '\u5169\u540d\u5730\u7344\u4f7f\u8005\u4e00\u8d77\u5438\u8d70\u4e86\u5168\u968a 30% \u7684 MP\u3002'); }
    } else if (idx === 6) {   
      if (every(r, 'breath', 15)) { r.breathI = ((r.breathI || 0) + 1) % 4; all(0.08); dot(4, 0.02); say('\u9f8d\u606f\u8f2a\u8f49', color, ['\u5730', '\u6c34', '\u706b', '\u98a8'][r.breathI] + '\u9f8d\u5410\u606f\uff1a\u5168\u968a\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 8%\uff0c\u4e26\u6301\u7e8c\u707c\u50b7 4 \u79d2\u3002', r.breathI); }
      if (every(r, 'awe', 36)) { team().forEach(function (t) { stun(t, 1 * SEC); dispel(t); }); try { calcStats(); } catch (e) {} say('\u9f8d\u5a01', color, '\u56db\u9f8d\u9f4a\u8072\u5486\u54ee\uff0c\u5168\u968a\u6688\u7729 1 \u79d2\uff0c\u8eab\u4e0a\u7684\u589e\u76ca\u88ab\u9707\u6563\u3002'); }
      if (every(r, 'scale', 40)) { guard(10, 0.5); say('\u9f8d\u9c57\u786c\u5316', color, '\u9f8d\u9c57\u9589\u5408\uff0c10 \u79d2\u5167\u524a\u4e0b\u7684\u529b\u91cf\u53ea\u7b97\u4e00\u534a\u3002'); }
    } else if (idx === 0) {   
      if (every(r, 'genesis', 22)) { all(0.15); say('\u5275\u4e16\u4e4b\u5149', color, '\u523a\u773c\u7684\u5149\u7051\u4e0b\u4f86\uff0c\u5168\u968a\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 15%\u3002'); }
      if (every(r, 'rewind', 47)) { team().forEach(function (t) { dispel(t); }); drain(1); try { calcStats(); } catch (e) {} say('\u6642\u9593\u5012\u6d41', color, '\u6642\u9593\u88ab\u64a5\u4e86\u56de\u53bb\uff1a\u5168\u968a\u7684\u589e\u76ca\u6d88\u5931\u3001MP \u6b78\u96f6\u3002'); }
      if (every(r, 'mimic', 31)) { t9 = pickOne(); all(0.08); if (t9) stun(t9, 3 * SEC); say('\u842c\u8c61\u6a21\u4eff', color, bn + ' \u501f\u7528\u4e86\u516d\u738b\u7684\u62db\u5f0f\uff1a\u5168\u968a\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 8%\uff0c' + (t9 ? nameOf(t9) + ' \u6688\u7729 3 \u79d2\u3002' : '')); }
      if (r.until - now <= 60000 && every(r, 'final', 10)) { all(0.08); say('\u7d42\u7109\u5be9\u5224', '#f87171', '\u7d42\u7109\u7684\u9418\u8072\u6bcf 10 \u79d2\u6572\u4e00\u6b21\uff0c\u5168\u968a\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 8%\u3002'); }
      if (every(r, 'veil', 50)) { guard(8, 0.5); say('\u6b98\u5f71', color, bn + ' \u7684\u8eab\u5f62\u6563\u6210\u6b98\u5f71\uff0c8 \u79d2\u5167\u524a\u4e0b\u7684\u529b\u91cf\u53ea\u7b97\u4e00\u534a\u3002'); }
    }
    
    if (b.sk) (b.sk || []).forEach(function (k, ki) {
      var nm = k[0], kind = k[2], key = 'sk' + ki, x = k.slice(3), t0, i0;
      if ((r.ph || 1) >= 4 && (kind === 'rand' || kind === 'stun')) x[0] = x[0] + 1;   
      if (kind === 'doom' || kind === 'doomTop') { var dm = r['doom' + ki]; if (dm && now >= dm.at) { r['doom' + ki] = null; t0 = team().filter(function (t) { return (t === p ? 'p' : (t._slot || t.name)) === dm.who; })[0]; if (t0) { hit(t0, x[1]); say(nm, '#f87171', '\u5ba3\u544a\u61c9\u9a57\uff0c' + nameOf(t0) + ' \u5931\u53bb\u6700\u5927\u751f\u547d\u7684 ' + Math.round(x[1] * 100) + '%\u3002'); } } }
      if (!every(r, key, k[1])) return;
      if (kind === 'all') { all(x[0]); say(nm, color, '\u5168\u968a\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 ' + Math.round(x[0] * 100) + '%\u3002'); }
      else if (kind === 'allDot') { all(x[0]); dot(x[1], x[2]); say(nm, color, '\u5168\u968a\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 ' + Math.round(x[0] * 100) + '%\uff0c\u4e4b\u5f8c\u6bcf\u79d2\u518d\u5931\u53bb ' + Math.round(x[2] * 100) + '%\uff08' + x[1] + ' \u79d2\uff09\u3002'); }
      else if (kind === 'dot') { dot(x[0], x[1]); say(nm, color, '\u5168\u968a\u6bcf\u79d2\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 ' + Math.round(x[1] * 100) + '%\uff08' + x[0] + ' \u79d2\uff09\u3002'); }
      else if (kind === 'rand') { for (i0 = 0; i0 < x[0]; i0++) { t0 = pickOne(); if (t0) hit(t0, x[1]); } say(nm, color, '\u96a8\u6a5f\u6253\u4e2d ' + x[0] + ' \u500b\u76ee\u6a19\uff0c\u5404\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 ' + Math.round(x[1] * 100) + '%\u3002'); }
      else if (kind === 'top') { t0 = top(); if (t0) { hit(t0, x[0]); say(nm, color, bn + ' \u76ef\u4e0a\u6700\u6709\u9918\u529b\u7684' + nameOf(t0) + '\uff0c\u9020\u6210\u6700\u5927\u751f\u547d ' + Math.round(x[0] * 100) + '% \u7684\u50b7\u5bb3\u3002'); } }
      else if (kind === 'low') { t0 = team().sort(function (u, v) { return hpOf(u) / mhpOf(u) - hpOf(v) / mhpOf(v); })[0]; if (t0) { hit(t0, x[0]); say(nm, color, bn + ' \u6536\u5272\u6700\u865b\u5f31\u7684' + nameOf(t0) + '\uff0c\u9020\u6210\u6700\u5927\u751f\u547d ' + Math.round(x[0] * 100) + '% \u7684\u50b7\u5bb3\u3002'); } }
      else if (kind === 'stun') { var ns = []; for (i0 = 0; i0 < x[0]; i0++) { t0 = pickOne(); if (t0) { stun(t0, x[1] * SEC); if (x[2]) hit(t0, x[2]); ns.push(nameOf(t0)); } } if (ns.length) say(nm, color, ns.join('\u3001') + ' \u6688\u7729 ' + x[1] + ' \u79d2' + (x[2] ? '\uff0c\u4e26\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 ' + Math.round(x[2] * 100) + '%' : '') + '\u3002'); }
      else if (kind === 'allStun') { team().forEach(function (t) { stun(t, x[1] * SEC); if (x[0]) hit(t, x[0]); }); say(nm, color, '\u5168\u968a\u6688\u7729 ' + x[1] + ' \u79d2' + (x[0] ? '\uff0c\u4e26\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 ' + Math.round(x[0] * 100) + '%' : '') + '\u3002'); }
      else if (kind === 'awe') { team().forEach(function (t) { stun(t, x[0] * SEC); dispel(t); }); try { calcStats(); } catch (e) {} say(nm, color, '\u5168\u968a\u6688\u7729 ' + x[0] + ' \u79d2\uff0c\u8eab\u4e0a\u7684\u589e\u76ca\u88ab\u9707\u6563\u3002'); }
      else if (kind === 'dispelAll') { var nd = 0; team().forEach(function (t) { nd += dispel(t); if (x[0]) hit(t, x[0]); }); try { calcStats(); } catch (e) {} say(nm, color, '\u62b9\u53bb\u4e86\u5168\u968a\u8eab\u4e0a\u7684 ' + nd + ' \u500b\u589e\u76ca' + (x[0] ? '\uff0c\u4e26\u9020\u6210\u6700\u5927\u751f\u547d ' + Math.round(x[0] * 100) + '% \u7684\u50b7\u5bb3' : '') + '\u3002'); }
      else if (kind === 'drain') { drain(x[0]); say(nm, color, '\u5438\u8d70\u4e86\u5168\u968a ' + Math.round(x[0] * 100) + '% \u7684 MP\u3002'); }
      else if (kind === 'allDrain') { all(x[0]); drain(x[1]); say(nm, color, '\u5168\u968a\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 ' + Math.round(x[0] * 100) + '% \u548c ' + Math.round(x[1] * 100) + '% \u7684 MP\u3002'); }
      else if (kind === 'guard') { guard(x[0], 0.5); say(nm, color, x[0] + ' \u79d2\u5167\u524a\u4e0b\u7684\u529b\u91cf\u53ea\u7b97\u4e00\u534a\u3002'); }
      else if (kind === 'doom' || kind === 'doomTop') { t0 = kind === 'doomTop' ? team().sort(function (u, v) { return hpOf(v) - hpOf(u); })[0] : pickOne(); if (t0) { r['doom' + ki] = { at: now + x[0] * 1000, who: t0 === p ? 'p' : (t0._slot || t0.name) }; say(nm, color, nameOf(t0) + ' \u88ab\u9ede\u540d\uff1a' + x[0] + ' \u79d2\u5f8c\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 ' + Math.round(x[1] * 100) + '%\u3002'); } }
      else if (kind === 'bleed') { t0 = pickOne(); if (t0) { dot(x[0], x[1], t0); say(nm, color, nameOf(t0) + ' \u88ab\u6495\u958b\u4e86\u50b7\u53e3\uff0c\u6bcf\u79d2\u5931\u53bb\u6700\u5927\u751f\u547d\u7684 ' + Math.round(x[1] * 100) + '%\uff08' + x[0] + ' \u79d2\uff09\u3002'); } }
      else if (kind === 'rewind') { team().forEach(function (t) { dispel(t); }); drain(1); try { calcStats(); } catch (e) {} say(nm, color, '\u6642\u9593\u88ab\u64a5\u4e86\u56de\u53bb\uff1a\u5168\u968a\u7684\u589e\u76ca\u6d88\u5931\u3001MP \u6b78\u96f6\u3002'); }
    });
    
    if (b.adds && every(r, 'adds', 30)) { var got = 0; try { got = L.boss.summon(MINION, (r.ph || 1) >= 4 ? 4 : 2, { afkWbMinion: true }); } catch (e) {} if (got) { mapState.mobs.forEach(function (m) { if (m && m.afkWbMinion && !m._wbSped) { m._wbSped = 1; m.atkSpd = Math.max(0.2, (Number(m.atkSpd) || 1.6) / (b.fast || 1)); } }); say('\u547c\u559a', color, bn + ' \u559a\u4f86\u4e86 ' + got + ' \u540d\u7737\u5c6c\u3002'); } }
  };
  
  var slowNow = function () { var r = run(); if (!r || !here()) return 1; return curBoss(r).slow || 1; };
  ['playerAttackIntervalTicks', 'playerOffhandIntervalTicks', 'allyAttackIntervalTicks', 'allyOffhandIntervalTicks'].forEach(function (name) {
    var o = W[name]; if (typeof o !== 'function') return;
    var f = function () { var v = o.apply(this, arguments), k = slowNow(); return k > 1 && Number(v) > 0 ? Math.max(1, Math.round(Number(v) * k)) : v; };
    Object.keys(o).forEach(function (x) { if (!(x in f)) f[x] = o[x]; });
    W[name] = f; try { (0, eval)(name + ' = window.' + name); } catch (e) {}
  });
  
  
  var BEAT = { fire: 'earth', earth: 'wind', wind: 'water', water: 'fire' };
  var wpnEle = function (p) { try { var w = p.eq && p.eq.wpn && DB.items[p.eq.wpn.id]; return (w && w.ele) || 'none'; } catch (e) { return 'none'; } };
  
  
  
  
  var wpnKind = function (p) {
    try {
      var w = p.eq && p.eq.wpn, d = w && DB.items[w.id]; if (!d) return '';
      var base = String(w.id).split('~')[0], tg = (typeof WEAPON_TAGS !== 'undefined' && (WEAPON_TAGS[w.id] || WEAPON_TAGS[base])) || [];
      for (var i = 0; i < tg.length; i++) if (KINDS.indexOf(tg[i]) >= 0) return tg[i];
      if (d.isBow) return '\u5f13';
      if (/\u9b54\u6756|\u6cd5\u6756|\u4e4b\u6756|\u6b0a\u6756/.test(d.n || '')) return '\u9b54\u6756';
      return p.cls === 'mage' || p.cls === 'illusion' ? '\u9b54\u6756' : '';
    } catch (e) { return ''; }
  };
  var KINDS = ['\u55ae\u624b\u528d', '\u96d9\u624b\u528d', '\u5315\u9996', '\u77db', '\u96d9\u5200', '\u92fc\u722a', '\u55ae\u624b\u920d\u5668', '\u96d9\u624b\u920d\u5668', '\u5f13', '\u9396\u93c8\u528d', '\u5947\u53e4\u7378', '\u9b54\u6756'];
  var kindK = function (b, p) { var k = wpnKind(p); if (!k) return 1; return (b.weakW || []).indexOf(k) >= 0 ? 1.3 : (b.resW || []).indexOf(k) >= 0 ? 0.7 : 1; };
  var eleK = function (r, p, m) {
    var day = curBoss(r), we = wpnEle(p), me = m.e || 'none';
    if (day.eleRule === 'immune') return we !== 'none' && we === me ? 0 : 1;
    if (day.eleRule === 'beat') return we === 'none' || me === 'none' ? 1 : BEAT[we] === me ? 1.5 : BEAT[me] === we ? 0.5 : 1;
    return we === 'none' || me === 'none' ? 1 : BEAT[we] === me ? 1.3 : BEAT[me] === we ? 0.7 : 1;
  };
  var ELE_N = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730', none: '\u7121' };
  
  var counterText = function (b) {
    var t = [];
    if ((b.weakW || []).length) t.push('\u6709\u5229\u7684\u6b66\u5668\uff1a' + b.weakW.join('\u3001') + '\uff08\u50b7\u5bb3 ×1.3\uff09');
    if ((b.resW || []).length) t.push('\u4e0d\u5229\u7684\u6b66\u5668\uff1a' + b.resW.join('\u3001') + '\uff08\u50b7\u5bb3 ×0.7\uff09');
    if (b.eleRule === 'immune') t.push('\u56db\u96bb\u5404\u514d\u75ab\u8ddf\u81ea\u5df1\u76f8\u540c\u5c6c\u6027\u7684\u6b66\u5668');
    else if (b.eleRule === 'beat') t.push('\u6b66\u5668\u5c6c\u6027\u524b\u7260\u7684\u50b7\u5bb3 ×1.5\u3001\u88ab\u7260\u524b\u7684 ×0.5');
    else if (b.e && b.e !== 'none') t.push(ELE_N[b.e] + '\u5c6c\u6027\u7684\u738b\uff1a' + ELE_N[Object.keys(BEAT).filter(function (k) { return BEAT[k] === b.e; })[0]] + '\u5c6c\u6027\u6b66\u5668 ×1.3\u3001' + ELE_N[BEAT[b.e]] + '\u5c6c\u6027\u6b66\u5668 ×0.7');
    return t.join('\uff1b');
  };
  
  var ffBusy = function () { try { return !!(W.__afk && typeof W.__afk.busy === 'function' && W.__afk.busy()); } catch (e) { return false; } };
  var TICK_BUDGET = Math.round(FIGHT_MS / 100);
  var rebase = function () { bosses().forEach(function (m) { m._wbLast = Math.max(0, (Number(m.hp) || 0) - Number(m.curHp)); }); };
  
  
  var ACT = null;
  ['giranAllyImpact', 'allyAttackOnce', 'allyCastMagic', 'allyProcFreeMagicSkill', 'allyProcWeaponSpell', 'allyCastPhysicalSkill', 'allyCubeTick', 'allyStormTick'].forEach(function (name) {
    var o = W[name]; if (typeof o !== 'function' || o.__wbAct) return;
    var f = function (ally) { var prev = ACT; if (ally && ally.cls) ACT = ally; try { return o.apply(this, arguments); } finally { ACT = prev; } };
    f.__wbAct = 1; Object.keys(o).forEach(function (k) { if (!(k in f)) f[k] = o[k]; });
    W[name] = f; try { (0, eval)(name + ' = window.' + name); } catch (e) {}
  });
  var actorK = function (r, b, m, lead) {
    var a = ACT, pet = false;
    try { if (!a) a = W.AFK_CARD_COMBAT && W.AFK_CARD_COMBAT.currentActor && W.AFK_CARD_COMBAT.currentActor(); } catch (e) {}
    if (r.mode === 'solo' && a && a !== lead && a.eq && a.cls) return 0;   
    if (!a || !a.eq || !a.eq.wpn) { pet = !!(a && a !== lead); a = lead; }
    var k = kindK(b, a) * eleK(r, a, m);
    if (pet) { try { if (W.__afkBraceDim && W.__afkBraceDim.petBoss) k *= 1 + W.__afkBraceDim.petBoss(lead); } catch (e) {} }
    if (W.__wbActorLog) { var nm = pet ? '\u5bf5\u7269\uff0f\u53ec\u559a\u7269' : String(a.name || a._allyName || '?') + '\uff5c' + wpnKind(a) + '\uff5c' + wpnEle(a); W.__wbActorLog[nm] = (W.__wbActorLog[nm] || 0) + 1; }
    return k;
  };
  var watch = function (m) {
    if (m._wbD != null) return; m._wbD = 0; m._wbW = 0; m._wbND = 0; m._wbNW = 0; m._wbAllow = 1; var v = Number(m.curHp);   
    try {
      Object.defineProperty(m, 'curHp', { enumerable: true, configurable: true, get: function () { return v; },
        set: function (x) {
          x = Number(x); var d = v - x;
          if (m._wbAllow) { v = x; return; }   
          if (d < 0) return;   
          v = x;
          if (!(d > 0) || !isFinite(d)) return;
          try {
            var r = run(), p = P(); if (!r || !p || ffBusy()) return;
            r.hpAll = (r.hpAll || 0) + d;   
            var k = actorK(r, curBoss(r), m, p);
            if (d > (Number(m.hp) || 0) * 0.01) { m._wbND += d; m._wbNW += d * k; }   
            else { m._wbD += d; m._wbW += d * k; }
          } catch (e) {}
        } });
    } catch (e) {}
  };
  
  
  var gained = function (r, p) {
    var add = 0, b = curBoss(r), g = r.guard && r.guard.until > TN() ? r.guard.mult : 1;
    var ref = Number(r.cap) || 0, S0 = WBS(), nx = S0 && S0.nextAt ? S0.nextAt(r.ph || 1, ref) : null, lim = Math.max(ref, nx || ref * 30);   
    if (b.shell && (mapState.mobs || []).some(function (m) { return m && m.afkWbMinion && !m._dead && m.curHp > 0; })) g *= 0.5;   
    bosses().forEach(function (m) {
      watch(m); if (m._wbSeen) m._wbAllow = 0; m._wbSeen = (m._wbSeen || 0) + 1;
      var w = m._wbW || 0, nd = m._wbND || 0, nw = m._wbNW || 0; m._wbD = 0; m._wbW = 0; m._wbND = 0; m._wbNW = 0;
      if (nd > 0) {
        if (W.__giranTester && /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && W.__wbNoNukeTest) {   } else if (r.nukeAt == null || Math.abs((r.ticks || 0) - r.nukeAt) <= 5) { r.nukeAt = r.ticks || 0; var nk = Math.max(0, Math.min(nw, ref * 0.05 - (r.nukeN || 0))); r.nukeN = (r.nukeN || 0) + nk; add += nk * g; }
        else {
          if (!m._dead && m.curHp > 0) { m._wbAllow = 1; m.curHp = Math.min(Number(m.hp) || 0, Number(m.curHp) + nd); m._wbAllow = 0; }
          if (!r.nukeSaid) { r.nukeSaid = 1; sys('<span style="color:#fcd34d">\u7167\u8840\u91cf\u6bd4\u4f8b\u6263\u8840\u7684\u6548\u679c\uff0c\u4e00\u5834\u53ea\u5c0d\u4e16\u754c\u738b\u751f\u6548\u4e00\u6b21\u3002</span>'); }
        }
      }
      add += Math.min(w, lim * 0.05) * g;
    });
    var sk = Math.floor(TN() / 1000); if (r.secK !== sk) { r.secK = sk; r.secN = 0; }
    add = Math.max(0, Math.min(add, lim * 0.10 - (r.secN || 0))); r.secN = (r.secN || 0) + add;
    return add;
  };
  var wbBonus = function (p) { var v = 0; try { if (W.__afkBraceDim && W.__afkBraceDim.worldBoss) v += W.__afkBraceDim.worldBoss(p); } catch (e) {} try { if (W.__afkSoulStage && W.__afkSoulStage.worldBoss) v += W.__afkSoulStage.worldBoss(p); } catch (e) {} return v; };
  var hud = function () {
    hud.at = Date.now();
    var box = document.getElementById('afk-wb-hud'), r = run();
    if (!r || !here()) { if (box) box.remove(); return; }
    var bv = document.getElementById('battle-view'); if (!bv) return;
    if (!box) { box = document.createElement('div'); box.id = 'afk-wb-hud'; box.style.cssText = 'position:absolute;top:8px;right:8px;z-index:30;min-width:190px;max-width:46%;background:rgba(30,20,5,.84);border:1px solid #d97706;border-radius:10px;padding:8px 10px;color:#e2e8f0;font-size:13px;line-height:1.5;pointer-events:none'; if (getComputedStyle(bv).position === 'static') bv.style.position = 'relative'; bv.appendChild(box); }
    var nar = bv.clientWidth < 420; box.style.left = nar ? '8px' : 'auto'; box.style.right = nar ? 'auto' : '8px'; box.style.fontSize = nar ? '11.5px' : '13px'; box.style.padding = nar ? '5px 7px' : '8px 10px'; box.style.minWidth = nar ? '148px' : '190px';
    var day = BOSSES[r.wd] || {}, S = WBS(), ph = phOf(r), pct = phPct({ ph: ph, dmg: r.dmg, cap: r.cap }), next = '';
    var lo = S && S.PH ? r.cap * S.PH[ph - 1] : 0, hi = S && S.nextAt ? S.nextAt(ph, r.cap) : null, bar = hi ? (r.dmg - lo) / (hi - lo) * 100 : 100;
    if (r.mode === 'solo') next = pct < 30 ? '30% \u2192 1 \u74f6' : pct < 60 ? '60% \u2192 2 \u74f6' : pct < 100 ? '100% \u2192 3 \u74f6' : pct < 200 ? '\u6311\u6230\uff1a200% \u518d 1 \u74f6' : pct < 300 ? '\u6311\u6230\uff1a300% \u518d 1 \u74f6' : '\u5168\u90e8\u9054\u6210';
    else next = pct < 30 ? '30% \u2192 \u5fbd\u7ae0 2' : pct < 60 ? '60% \u2192 \u5fbd\u7ae0 3' : pct < 100 ? '100% \u2192 \u5fbd\u7ae0 5' : pct < 150 ? '150% \u2192 \u5fbd\u7ae0 8' : pct < 200 ? '200% \u2192 \u5fbd\u7ae0 10' : pct < 300 ? '300% \u2192 \u9b42\u6676 15' : '\u5168\u90e8\u9054\u6210';
    box.innerHTML = '<div style="color:#fcd34d;font-weight:700">\u2694\ufe0f ' + esc(r.boss) + (seqOf(day) ? '\uff08' + Math.min(seqOf(day).length + 1, (r.phase || 0) + 1) + '\uff0f' + (seqOf(day).length + 1) + '\uff09' : '') + (r.mode === 'solo' ? '\u30fb\u55ae\u4eba' : '') + ' <span style="float:right;color:#fde68a">' + mmss(r.until - TN()) + '</span></div>'
      + '<div>\u5df2\u524a\u4e0b <b style="color:#fde68a">' + big(r.dmg) + '</b></div>'
      + '<div>\u7b2c <b style="color:#f472b6">' + ph + '</b>\uff0f7 \u968e\u6bb5' + (hi ? '<span style="float:right;color:#94a3b8">\u4e0b\u4e00\u968e\u6bb5 ' + big(hi) + '</span>' : '<span style="float:right;color:#f472b6">\u5df2\u64ca\u6f70</span>') + '</div>'
      + '<div style="height:6px;background:#1e293b;border-radius:3px;overflow:hidden;margin:3px 0"><i style="display:block;height:100%;width:' + Math.max(0, Math.min(100, bar)).toFixed(1) + '%;background:#f59e0b"></i></div>'
      + '<div>\u5b8c\u6210 <b>' + pct + '%</b><span style="float:right;color:#94a3b8">' + next + '</span></div>';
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

  
  
  
  var RANK_API = '';
  var rankUid = function () { try { var k = 'afk_wbr_uid', v = localStorage.getItem(k); if (!v || !/^[a-z0-9]{16,40}$/.test(v)) { v = ''; var a = new Uint8Array(12); crypto.getRandomValues(a); for (var i = 0; i < a.length; i++) v += ('0' + a[i].toString(16)).slice(-2); localStorage.setItem(k, v); } return v; } catch (e) { return ''; } };
  
  var hbId = function () { try { var o = JSON.parse(localStorage.getItem('afk_hb_id') || 'null'); return o && o.uid && o.token ? o : {}; } catch (x) { return {}; } };
  var req = function (path, extra) {
    if (!RANK_API) return Promise.reject(new Error('\u55ae\u6a5f\u7248\u6c92\u6709\u6392\u884c'));
    var uid0 = rankUid(); if (!uid0) return Promise.reject(new Error('\u6392\u884c\u66ab\u6642\u7121\u6cd5\u4f7f\u7528'));
    return fetch(RANK_API + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ uid: uid0, hb: hbId().uid || '', hbt: hbId().token || '' }, extra || {})) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (r.status === 404) throw new Error('\u6392\u884c\u5c1a\u672a\u958b\u901a');
        if (!r.ok) { var e = new Error(String(d.error || '').replace(/\u3002+$/, '') || ('\u9023\u7dda\u5931\u6557\uff08' + r.status + '\uff09')); e.status = r.status; throw e; }
        return d;
      });
    }, function () { throw new Error('\u6392\u884c\u66ab\u6642\u9023\u4e0d\u4e0a'); });
  };
  
  var proofOf = function (r, p) {
    var o = { v: 1, cls: p.cls, lv: p.lv, rb: Math.floor(Number(p.rebirth) || 0), name: String(p.name || '').slice(0, 24) };
    try { o.run = { boss: r.boss, wd: r.wd, stage: r.stage, sup: r.sup, mult: r.mult, cap: r.cap, raw: Math.floor(r.raw || 0), dmg: Math.floor(r.dmg || 0), bonus: wbBonus(p), ticks: r.ticks || 0, start: r.start, end: r.endAt || 0, why: r.why || '', lives: r.lives || 0 }; } catch (e) {}
    try { var d = p.d || {}, ks = Object.keys(d), sd = {}, n = 0; for (var i = 0; i < ks.length && n < 90; i++) { var v = d[ks[i]]; if (typeof v === 'number' && isFinite(v) && v !== 0) { sd[ks[i]] = Math.round(v * 100) / 100; n++; } } o.d = sd; } catch (e) {}
    try { o.eq = []; for (var k in (p.eq || {})) { var e = p.eq[k]; if (!e || !e.id) continue; var it = DB.items[e.id] || {}; var x = { s: k, id: String(e.id).slice(0, 40), n: String(e.n || it.n || e.id).slice(0, 30) }; ['en', 'uid', 'anc', 'ancLv', 'blessLv', 'relicPlus', 'relicAsc', 'ele', 'eleLv', 'wbr', 'gxBreak', 'gxCast', 'bless', 'attr'].forEach(function (f) { if (e[f] != null && e[f] !== 0 && e[f] !== '') x[f] = typeof e[f] === 'object' ? JSON.stringify(e[f]).slice(0, 80) : e[f]; }); try { if (W.LineageItemAudit && W.LineageItemAudit.item(e, it).sealed) x.sealed = 1; if (e.afkDup) x.dup = 1; } catch (eA) {} o.eq.push(x); if (o.eq.length >= 30) break; } } catch (e) {}
    try { var rl = {}; (p.inv || []).forEach(function (e) { if (e && typeof e.id === 'string' && /^relic_/.test(e.id)) { var key = e.id + (e.en ? '+' + e.en : ''); rl[key] = (rl[key] || 0) + 1; } }); o.relics = rl; } catch (e) {}
    return o;
  };
  var report = function (r) {
    if (CLOSED || !r || r.reported || r.mode !== 'normal' || !(r.dmg > 0)) return;
    var p = P(); r.day = r.day || dayKey();
    req('/wb/report', { day: r.day, tier: r.tier, dmg: Math.floor(r.dmg), name: String(p && p.name || '').slice(0, 24), cls: p && p.cls, lv: p && p.lv, proof: (function () { try { return p ? proofOf(r, p) : null; } catch (e) { return null; } })() }).then(function () { r.reported = true; try { saveGame(); } catch (e) {} }).catch(function (e) { if (e.status === 409 || e.status === 410) r.reported = true; if (e.status === 403) { r.reported = true; rank.noHb = e.message || true; } });
  };
  setInterval(function () { try { var p = P(), s = p && p.afkWb; if (s && s.run && s.run.done && !s.run.reported && s.run.mode === 'normal' && Date.now() - s.run.start < 6 * 3600000) report(s.run); } catch (e) {} }, 120000);
  var rank = { tier: '', rows: null, mine: null, claim: null, err: '', busy: false };
  var loadRank = function (div) {
    var p = P(), tier = tierOf(p);
    if (!tier) { rank.rows = null; rank.tier = ''; rank.err = '\u760b\u72c2\u5e2d\u7433\u3001\u5922\u57df\u93e1\u3001\u6b21\u5143\u88c2\u7e2b\u7684\u89d2\u8272\u624d\u6709\u6392\u884c'; if (div && div.isConnected) paint(div, true); return; }   
    if (rank.busy) return; rank.busy = true; rank.tier = tier;
    req('/wb/top', { day: dayKey(), tier: tier }).then(function (d) { rank.rows = d.top || []; rank.mine = d.mine || null; rank.claim = d.claim || null; rank.err = ''; rank.noHb = d.hb === false ? (rank.noHb || true) : false; }).catch(function (e) { rank.rows = null; rank.err = e.message; }).then(function () { rank.busy = false; if (div && div.isConnected) paint(div, true); });
  };
  var claimRank = function (div) {
    if (!rank.claim || rank.busy) return; rank.busy = true;
    req('/wb/claim', { day: rank.claim.day, tier: rank.claim.tier }).then(function (d) { var n = Math.max(0, Math.min(3, Math.floor(Number(d.bags) || 0))); if (n) { give(d.m ? 'afk_wb_bag_m' : 'afk_wb_bag', n); sys('<span class="font-bold text-fuchsia-300">' + esc(rank.claim.day) + ' \u7684\u6392\u884c\u7b2c ' + esc(d.rank) + ' \u540d\uff0c\u7372\u5f97\u4e16\u754c\u738b\u907a\u7269\u888b\u5b50 ×' + n + '\u3002</span>'); try { saveGame(); } catch (e) {} } rank.claim = null; }).catch(function (e) { rank.err = e.message; }).then(function () { rank.busy = false; if (div && div.isConnected) paint(div, true); });
  };
  
  
  
  var WB_GRACE_END = Date.UTC(2026, 11, 13, 16, 0), wbMailBusy = false;
  var wbMail = function () {
    if (!CLOSED || wbMailBusy || Date.now() >= WB_GRACE_END || !P()) return Promise.resolve(0);
    var M = W.__afkSrvMail; if (!M || !M.putRaw || !hbId().uid) return Promise.resolve(0);
    try { if (!/^[a-z0-9]{16,40}$/.test(localStorage.getItem('afk_wbr_uid') || '')) return Promise.resolve(0); } catch (e) { return Promise.resolve(0); }   
    wbMailBusy = true; var n = 0;
    return req('/wb/closelist', { day: dayKey(), tier: 'mad' }).then(function (d) {
      var list = (d && d.list) || [];
      return list.reduce(function (pr, x) {
        return pr.then(function () {
          return req('/wb/claim', { day: x.day, tier: x.tier }).then(function (c) {
            var bags = Math.max(0, Math.min(3, Math.floor(Number(c.bags) || 0))); if (!bags) return;
            var id = c.m ? 'afk_wb_bag_m' : 'afk_wb_bag', tn = { mad: '\u760b\u72c2\u5e2d\u7433', dream: '\u5922\u57df\u93e1', rift: '\u6b21\u5143\u88c2\u7e2b' }[x.tier] || x.tier;
            return Promise.resolve(M.putRaw([{ mid: 'wbr-' + x.day + '-' + x.tier, title: '\u4e16\u754c\u738b\u6392\u884c\uff1a' + x.day + ' \u7b2c ' + c.rank + ' \u540d', body: x.day + ' \u4e16\u754c\u738b\u6392\u884c\uff08' + tn + '\uff09\u7b2c ' + c.rank + ' \u540d\u7684\u734e\u52f5\u3002\u4e16\u754c\u738b\u5df2\u7d93\u95dc\u9589\uff0c\u9019\u662f\u6700\u5f8c\u4e00\u6b21\u6392\u884c\u7d50\u7b97\u3002', atts: [M.toAtt({ k: id, cnt: bags })] }])).then(function () { n++; });
          }).catch(function () {});
        });
      }, Promise.resolve());
    }).catch(function () {}).then(function () {
      wbMailBusy = false;
      if (n) { try { sys('<span class="font-bold text-fuchsia-300">\ud83d\udcec \u4e16\u754c\u738b\u6392\u884c\u6700\u5f8c\u7d50\u7b97\uff1a' + n + ' \u7b46\u734e\u52f5\uff08\u4e16\u754c\u738b\u907a\u7269\u888b\u5b50\uff09\u5df2\u7d93\u653e\u9032\u6f58\u6735\u62c9\u9ed1\u5e02\u300c\u7c3d\u5230/\u4fe1\u7bb1 \u2192 \u7cfb\u7d71\u4fe1\u7bb1\u300d\u3002</span>'); saveGame(); } catch (e) {} }
      return n;
    });
  };
  W.__afkWbMail = wbMail;
  var rankHtml = function () {
    var body;
    if (rank.err) body = '<div style="color:#94a3b8;font-size:12.5px;margin-top:4px">' + esc(rank.err) + '\u3002</div>';
    else if (!rank.rows) body = '<div style="color:#94a3b8;font-size:12.5px;margin-top:4px">\u8b80\u53d6\u4e2d\u2026\u2026</div>';
    else body = (rank.rows.length ? rank.rows.slice(0, 20).map(function (x, i) { var no = x.gm ? 0 : (x.rank || i + 1); return '<div style="display:flex;gap:8px;margin-top:3px' + (x.gm ? ';opacity:.7' : '') + '"><b style="width:26px;color:' + (x.gm ? '#94a3b8' : no <= 3 ? '#fde68a' : '#94a3b8') + '">' + (x.gm ? 'GM' : no) + '</b><span style="flex:1">' + esc(x.name) + (x.gm ? '<span style="color:#94a3b8;font-size:12px">\uff08\u4e0d\u8a08\u540d\u6b21\uff09</span>' : '') + '</span><span>' + big(x.dmg) + '</span></div>'; })    .join('') : '<div style="color:#94a3b8;font-size:12.5px;margin-top:4px">\u4eca\u5929\u9084\u6c92\u6709\u4eba\u4e0a\u699c\u3002</div>')
      + (rank.noHb ? '<div style="margin-top:4px;color:#fca5a5">' + (typeof rank.noHb === 'string' ? esc(rank.noHb) + '\u3002' : '\u8981\u4e0a\u6392\u884c\u3001\u9818\u6392\u884c\u734e\u52f5\uff0c\u8acb\u5148\u5728\u300c\u4ecb\u9762\u300d\u8a2d\u5b9a\u7684\u300c\u904a\u6232\u4ecb\u9762\u300d\u88e1\u958b\u555f\u65c5\u4eba\u983b\u9053\uff0c\u9023\u4e0a\u65c5\u4eba\u4f3a\u670d\u5668\u3002') + '</div>' : '')
      + (rank.mine ? '<div style="margin-top:4px;color:#93c5fd">\u4f60\u4eca\u5929\uff1a' + (rank.mine.gm ? 'GM\uff08\u4e0d\u8a08\u540d\u6b21\u3001\u4e0d\u9818\u6392\u884c\u734e\u52f5\uff09' : '\u7b2c ' + esc(rank.mine.rank) + ' \u540d') + '\uff0c' + big(rank.mine.dmg) + '</div>' : '')
      + (rank.claim ? '<div style="margin-top:6px"><button type="button" class="btn" data-wbclaim="1">\u9818\u53d6 ' + esc(rank.claim.day) + ' \u7684\u6392\u884c\u734e\u52f5</button></div>' : '');
    return '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">\u4eca\u65e5\u6392\u884c' + (rank.tier ? '\u30fb' + TIER_N[rank.tier] : '') + '</b>\u3000\u6bcf\u5929\u7d50\u7b97\uff0c\u524d 10 \u540d\u5f97\u4e16\u754c\u738b\u907a\u7269\u888b\u5b50\uff08\u7b2c 1 \u540d 3 \u500b\u3001\u7b2c 2\uff5e3 \u540d 2 \u500b\u3001\u7b2c 4\uff5e10 \u540d 1 \u500b\uff1bGM \u4e0d\u8a08\u540d\u6b21\uff09' + body + '</div>';
  };

  
  var drink = function (silent, pid) {
    var p = P(), G = W.LineageGrowth, C = W.LineageGrowthCore; if (!p || !G || !C) return '\u73fe\u5728\u4e0d\u80fd\u4f7f\u7528';
    if (p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u4e0d\u80fd\u4f7f\u7528';
    var g = null; try { g = G.read(p); } catch (e) {}
    if (!g || !g.paragon || !(Number(p.rebirth) >= 1) || !(Number(p.lv) >= 100)) return '\u4e00\u8f49 Lv100 \u958b\u653e\u5dd4\u5cf0\u4e4b\u5f8c\u624d\u80fd\u4f7f\u7528';
    if (g.paragon.level >= C.PMAX) return '\u5dd4\u5cf0\u7b49\u7d1a\u5df2\u7d93\u5230\u9802\u4e86';
    if (!K.take(pid || POTION, 1)) return '\u8eab\u4e0a\u6c92\u6709\u5dd4\u5cf0\u9ede\u6578\u85e5\u6c34';
    g.paragon.level += 1;
    try { G.sync(); } catch (e) {}
    if (silent) return '';   
    try { calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    sys('<span class="font-bold text-yellow-300">\u4f60\u559d\u4e0b\u5dd4\u5cf0\u9ede\u6578\u85e5\u6c34\uff0c\u5dd4\u5cf0\u7b49\u7d1a\u63d0\u5347\u5230 ' + g.paragon.level + '\u3002</span>');
    return '';
  };
  DB.items[POTION].noUse = false; DB.items[POTION].eff = 'afk_paragon_potion';
  
  W.__afkBatchMsg = W.__afkBatchMsg || {};
  W.__afkBatchMsg.afk_paragon_potion = function (n) { var lv = 0; try { lv = W.LineageGrowth.read(P()).paragon.level; } catch (e) {} try { calcStats(); } catch (e) {} return '<span class="font-bold text-yellow-300">\u4f60\u559d\u4e0b\u5dd4\u5cf0\u9ede\u6578\u85e5\u6c34 ×' + Number(n).toLocaleString() + '\uff0c\u5dd4\u5cf0\u7b49\u7d1a\u63d0\u5347\u5230 ' + lv + '\u3002</span>'; };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uid, _a, batch) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid; }), d = it && DB.items[it.id];
      if (d && d.eff === 'afk_wander_bag') { var wbg = openWBag(); if (wbg) sys('<span class="text-rose-300">' + esc(wbg) + '\u3002</span>'); try { if (typeof closeModal === 'function') closeModal(); } catch (e) {} return; }
      if (d && d.eff === 'afk_wb_box') { var wbx = openBox(it.id); if (wbx) sys('<span class="text-rose-300">' + esc(wbx) + '\u3002</span>'); try { if (typeof closeModal === 'function') closeModal(); } catch (e) {} return; }
      if (d && d.eff === 'afk_paragon_potion') {
        var w = drink(!!batch, it.id);
        if (batch) { if (w) { try { logSys(esc(w)); } catch (e) {} } return; }   
        if (w) sys('<span class="text-rose-300">' + esc(w) + '\u3002</span>');
        
        try { var left = (p.inv || []).find(function (x) { return x && x.uid === uid; }) || (p.inv || []).find(function (x) { return x && x.id === it.id && !x.lock; }); if (left && typeof openModal === 'function') openModal(left, false); else if (typeof closeModal === 'function') closeModal(); } catch (e) {}
        return;
      }
      return oUse.apply(this, arguments);
    };
    Object.keys(oUse).forEach(function (k) { if (!(k in W.useItem)) W.useItem[k] = oUse[k]; });
    try { (0, eval)('useItem = window.useItem'); } catch (e) {}
  }

  
  
  
  L.addItem(COMPASS, { n: '\u6642\u7a7a\u7f85\u76e4', type: 'misc', c: 'text-cyan-300', img: 'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png', noUse: true, noTrade: true, noSell: true, d: '\u6307\u91dd\u5df2\u7d93\u4e0d\u52d5\u4e86\u3002\u4e16\u754c\u738b\u5df2\u95dc\u9589\uff0c\u9019\u500b\u6771\u897f\u6c92\u6709\u7528\u9014\u3002' });
  L.addItem(WBAG, { n: '\u6642\u7a7a\u6750\u6599\u888b', type: 'misc', c: 'text-cyan-300', img: 'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png', noTrade: true, noSell: true, d: '\u9019\u4e00\u7248\u7528\u4e0d\u5230\uff0c\u6703\u4fdd\u7559\u5728\u5b58\u6a94\u88e1\u3002' });
  DB.items[WBAG].noUse = false; DB.items[WBAG].eff = 'afk_wander_bag';
  var WBAG_POOL = [[POTION, 1, 30], ['afk_pet_pack', 1, 20], ['afk_wb_box_rift', 1, 15], ['afk_wb_box_dream', 1, 10], ['afk_wb_box_mad', 1, 10], [SOUL, 5, 5], ['afk_soul_shard', 1, 10], ['afk_wbx_break', 1, 3]];
  var openWBag = function () {
    var pool = WBAG_POOL.filter(function (e) { return DB.items[e[0]]; }); if (!pool.length) return '\u888b\u5b50\u662f\u7a7a\u7684';
    if (!K.take(WBAG, 1)) return '\u8eab\u4e0a\u6c92\u6709\u6642\u7a7a\u6750\u6599\u888b';
    var tot = pool.reduce(function (n, e) { return n + e[2]; }, 0), x = Math.random() * tot, pk = pool[pool.length - 1];
    for (var i = 0; i < pool.length; i++) { x -= pool[i][2]; if (x < 0) { pk = pool[i]; break; } }
    give(pk[0], pk[1]);
    sys('<span class="text-cyan-200">\u6253\u958b\u6642\u7a7a\u6750\u6599\u888b\uff1a' + esc(DB.items[pk[0]].n) + ' ×' + pk[1] + '\u3002</span>');
    return '';
  };
  var wRelics = function (slot) { var R = W.__afkWbRelic; return R && R.rows ? R.rows.filter(function (x) { return x.slot === slot && DB.items[x.id]; }) : []; };
  
  var wReward = function (r) {
    var s = store(), out = [], pct = Number(r.pct) || 0, chance = 0;
    WANDER.relic.forEach(function (x) { if (!chance && pct >= x[0]) chance = x[1]; });
    if (pct >= 100) s.wPity = (Number(s.wPity) || 0) + 1;
    var rl = wRelics(r.wd);
    if (rl.length && chance && (Math.random() < chance || s.wPity >= WANDER.pity)) {
      var pick = rl[Math.floor(Math.random() * rl.length)], pre = null;
      try { if (W.__afkWbSrc) pre = W.__afkWbSrc.pre(pick.id); } catch (e) {}
      if (give(pick.id, 1)) { s.wPity = 0; out.push(DB.items[pick.id].n + ' ×1'); sys('<span class="font-bold" style="color:#f0abfc">\u2728 ' + esc(BOSSES[r.wd].n) + '\u7559\u4e0b\u4e86\u4e16\u754c\u738b\u907a\u7269\u300c' + esc(DB.items[pick.id].n) + '\u300d\uff01</span>'); }
      try { if (pre) W.__afkWbSrc.post(pre, 'w'); } catch (e) {}
    }
    if (Math.random() < WANDER.bagP && give(WBAG, 1)) out.push(DB.items[WBAG].n + ' ×1');
    return out;
  };
  
  var bigMob = function (m) { return !!(m.boss || m._rbBoss || /\u9996\u9818/.test(String(m.n || ''))); };   
  W.__afkWanderDrop = function (m, id, label) {   
    try {
      var p = P(); if (!CLOSED || !m || !p || p.classicMode || m.afkWorldBoss || m.afkWbMinion || m.afkWbRaid || m._wr || (Number(m.lv) || 0) < WANDER.dropLv) return;
      var cur = String(mapState.current || ''); if (cur === MAP || /^afk_(raid|wbraid)/.test(cur) || /^town_/.test(cur)) return;
      var pr = bigMob(m) ? WANDER.dropBossP : WANDER.dropP;
      try { if (typeof W.__afkDropOddsAfter === 'function') W.__afkDropOddsAfter(id, pr); } catch (eO) {}   
      if (Math.random() < pr) { give(id, 1); try { if (!state.ff) sys('<span class="font-bold" style="color:#67e8f9">\ud83e\udded ' + esc(m.n) + ' \u6389\u4e0b\u4e86' + label + '\u3002</span>'); } catch (e) {} }
    } catch (e) {}
  };
  if (typeof W.killMob === 'function') {
    var oKillW = W.killMob;
    W.killMob = function (idx) {
      var m = typeof mapState !== 'undefined' && mapState.mobs ? mapState.mobs[idx] : null, was = !!(m && m._dead);
      var r0 = oKillW.apply(this, arguments);
      try {
        if (m && !was && m._dead && !m._wanderRolled) {
          m._wanderRolled = true;
        }
      } catch (e) {}
      return r0;
    };
    Object.keys(oKillW).forEach(function (k) { if (!(k in W.killMob)) W.killMob[k] = oKillW[k]; });
    try { (0, eval)('killMob = window.killMob'); } catch (e) {}
  }

  
  
  var SPECIAL = {
    light: { tier: 'dream', n: '\u8056\u8863\u9ede\u4eae', cost: 60, tip: '\u66ff\u4e00\u4ef6\u9084\u5728\u5c01\u5370\u578b\u614b\u7684\u8056\u8863\u89e3\u9664\u5c01\u5370\u3002\u4e0d\u80fd\u7528\u4f86\u5347\u661f\uff0c\u4e5f\u4e0d\u80fd\u6062\u5fa9\u5149\u8f1d\u3002\u6bcf\u9031 1 \u6b21\u3002' }
  };
  var clothRows = function () { try { return W.AFK_CARD_ASCENSION.catalog.samsara.filter(function (r) { return !r.unique; }); } catch (e) { return []; } };
  var sealedCloth = function () { var p = P(), s = (p && p.cardAscension) || {}; return clothRows().filter(function (r) { return (s.owned || {})[r.id] && (s.sealed || {})[r.id]; }); };
  var special = function (key, arg) {
    var p = P(), s = store(), e = SPECIAL[key]; if (!p || !s || !e) return '\u6c92\u6709\u9019\u500b\u514c\u63db\u9805\u76ee';
    if (!on()) return '\u4e16\u754c\u738b\u9084\u5728\u6e96\u5099\u4e2d';
    if ((Number(s.wkBuy['sp_' + key]) || 0) >= 1) return '\u9019\u9031\u5df2\u7d93\u63db\u904e\u4e86';
    if (bHave() < e.cost) return '\u4e16\u754c\u738b\u5fbd\u7ae0\u4e0d\u5920\uff08\u9700\u8981 ' + e.cost + ' \u500b\uff09';
    if (key === 'light') { var A2 = W.AFK_CARD_ASCENSION; if (!A2 || !A2.grantClothVoucher) return '\u8056\u8863\u9084\u6c92\u958b\u653e'; var r = A2.grantClothVoucher(arg, 'light'); if (!r.ok) return r.msg; sys('<span class="font-bold text-yellow-300">' + esc(r.text || '\u8056\u8863\u89e3\u9664\u4e86\u5c01\u5370\u3002') + '</span>'); }
    bTake(e.cost); s.wkBuy['sp_' + key] = 1;
    try { calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (er) {}
    return '';
  };
  var specialHtml = function (tier, s, have) {
    return Object.keys(SPECIAL).filter(function (k) { return tier === 'rift'; }).map(function (k) {
      var e = SPECIAL[k], used = Number(s.wkBuy['sp_' + k]) || 0, no = have < e.cost || used >= 1;
      if (k === 'light') {
        var l = sealedCloth();
        return '<div style="margin-top:6px"><span>' + e.n + '<span style="color:#94a3b8;font-size:12.5px">\u3000' + e.tip + '\uff08\u5df2\u63db ' + used + '\uff09</span></span>'
          + (l.length ? l.map(function (r) { return '<div style="display:flex;align-items:center;gap:8px;margin-top:4px;padding-left:12px"><span style="flex:1">' + esc(r.n) + '\uff08\u5c01\u5370\u578b\u614b\uff09</span><button type="button" class="btn" data-wbsp="light:' + esc(r.id) + '"' + (no ? ' disabled style="opacity:.5"' : '') + '>' + e.cost + ' \u5fbd\u7ae0</button></div>'; }).join('') : '<div style="color:#94a3b8;font-size:12.5px;padding-left:12px">\u4f60\u6c92\u6709\u9084\u5728\u5c01\u5370\u578b\u614b\u7684\u8056\u8863\u3002</div>') + '</div>';
      }
      return '<div style="display:flex;align-items:center;gap:8px;margin-top:6px"><span style="flex:1">' + e.n + '<span style="color:#94a3b8;font-size:12.5px">\u3000' + e.tip + '</span></span><button type="button" class="btn" data-wbsp="' + k + ':"' + (no ? ' disabled style="opacity:.5"' : '') + '>' + e.cost + ' \u5fbd\u7ae0</button></div>';
    }).join('');
  };
  var shopHtml = function (s) {
    fillShop();
    return ['rift'].map(function (tier) {
      var have = bHave(), rows = (SHOP[tier] || []).filter(function (e) { return DB.items[e.id]; });
      if (!have && !rows.length) return '';
      return '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">' + esc(DB.items[BADGE[tier]].n) + '\u514c\u63db</b>\u3000\u8eab\u4e0a ' + have + ' \u500b'
        + (rows.length ? rows.map(function (e, i) {
          var used = Number(s.wkBuy[e.id]) || 0, lim = e.wk ? '\uff08\u6bcf\u9031 ' + e.wk + ' \u6b21\uff0c\u5df2\u63db ' + used + '\uff09' : '', no = have < e.cost || (e.wk && used >= e.wk);
          return '<div style="display:flex;align-items:center;gap:8px;margin-top:6px">' + K.itemIco(e.id, true) + '<span style="flex:1">' + esc(DB.items[e.id].n) + ' ×' + e.n + '<span style="color:#94a3b8;font-size:12.5px"> ' + lim + '</span></span><button type="button" class="btn" data-wbbuy="' + tier + ':' + SHOP[tier].indexOf(e) + '"' + (no ? ' disabled style="opacity:.5"' : '') + '>' + e.cost + ' \u5fbd\u7ae0</button></div>';
        }).join('') : '') + specialHtml(tier, s, have) + '</div>';
    }).join('');
  };
  var relicHtml = function () { var R = W.__afkWbRelic; return R && R.html ? R.html() : ''; };   
  var paint = function (div, keep) {
    if (!div) return; K.css();
    var p = P(), s = store();
    if (!on() || !p || !s) { div.innerHTML = '<div class="afk-ax"><p class="ax-lore">\u300c\u88c2\u53e3\u9084\u6c92\u5b8c\u5168\u5f35\u958b\u3002\u7b49\u7260\u63a2\u51fa\u982d\u4f86\uff0c\u6211\u6703\u7b2c\u4e00\u500b\u544a\u8a34\u4f60\u3002\u300d</p><p style="font-size:15px;color:#fde68a;margin-top:10px">\ud83d\udea7 \u4e16\u754c\u738b\u6e96\u5099\u4e2d\uff0c\u656c\u8acb\u671f\u5f85\u3002</p></div>'; return; }
    if (CLOSED) {
      div.innerHTML = '<div class="afk-ax"><p class="ax-lore">\u300c\u88c2\u53e3\u5df2\u7d93\u95d4\u4e0a\u4e86\u3002\u7260\u5011\u7559\u4e0b\u7684\u6771\u897f\uff0c\u6211\u9084\u6536\u3002\u300d</p>'
        + '<p style="color:#94a3b8;font-size:12.5px;margin-top:6px">\u624b\u4e0a\u7684\u4e16\u754c\u738b\u5fbd\u7ae0\u53ef\u4ee5\u5728\u4e0b\u9762\u514c\u63db\uff1b\u4e16\u754c\u738b\u907a\u7269\u53ef\u4ee5\u7e7c\u7e8c\u7528\u9b42\u6676\u5347\u7d1a\u3002</p>'
        + shopHtml(s) + relicHtml() + '</div>';
      bindPaint(div);
      return;
    }
    var b = today(), tier = tierOf(p), wn = why('normal'), ws = why('solo');
    var btn = function (mode, label, w) { return '<button type="button" class="btn" data-wb="' + mode + '"' + (w ? ' disabled style="opacity:.5"' : '') + '>' + label + '</button>' + (w ? '<span style="color:#fca5a5;font-size:12.5px;margin-left:8px">' + esc(w) + '</span>' : ''); };
    div.innerHTML = '<div class="afk-ax">'
      + '<p class="ax-lore">\u300c\u4eca\u5929\u5f9e\u88c2\u53e3\u63a2\u51fa\u8eab\u7684\u662f' + esc(b.n) + '\u3002\u7260\u6253\u4e0d\u5012\uff0c\u4f46\u524a\u4e0b\u591a\u5c11\u529b\u91cf\uff0c\u6211\u90fd\u770b\u5728\u773c\u88e1\u3002\u300d</p>'
      + (M ? '<p style="margin-top:6px;color:#c4b5fd;font-size:13px">\u7b2c ' + (M.weekIdx() + 1) + ' \u9031\u300c' + esc(M.CHAPTER[M.weekIdx()]) + '\u300d\uff1a' + esc(M.CH_LORE[M.weekIdx()]) + '</p>' : '')
      + '<p style="margin-top:8px">\u4eca\u5929\u7684\u4e16\u754c\u738b\uff1a<b style="color:#fcd34d">' + esc(b.n) + '</b>' + (b.mult > 1 ? '\uff08\u734e\u52f5 ×' + b.mult + '\uff09' : '') + '\u3000\u4f60\u7684\u96e3\u5ea6\uff1a<b>' + (tier ? TIER_N[tier] : '\u4e0d\u7b26\u8cc7\u683c') + '</b></p>'
      + (function () { var sn1 = sealNote(wbAllies('normal'), '\u50ad\u5175'); return sn1 ? '<p style="color:#fcd34d;font-size:12.5px">\ud83d\udd12 ' + esc(sn1) + '</p>' : ''; })()
      + (counterText(b) ? '<p style="color:#fcd34d;font-size:12.5px">\u76f8\u524b\uff08\u6bcf\u500b\u4eba\u7167\u81ea\u5df1\u624b\u4e0a\u7684\u6b66\u5668\u7b97\uff09\uff1a' + esc(counterText(b)) + '\u3002\u4f60\u73fe\u5728\u62ff\u7684\u662f' + (wpnKind(p) || '\u5176\u4ed6\u6b66\u5668') + '\u3001' + ELE_N[wpnEle(p)] + '\u5c6c\u6027\u3002</p>' : '')
      + (WBS() ? '<p style="color:#f0abfc;font-size:12.5px">\u4e00\u822c\u6311\u6230' + esc(WBS().stageLine('team')) + '\uff1b\u55ae\u4eba\u6311\u6230' + esc(WBS().stageLine('solo')) + '\u3002</p>' : '')
      + '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">\u4e00\u822c\u6311\u6230</b>\u3000\u6bcf\u5929\u4e00\u6b21\u30015 \u5206\u9418<br>'
      + '<span style="color:#94a3b8;font-size:12.5px">\u9032\u5834\u7d66\u5fbd\u7ae0 1\u300130% \u7d66 2\u300160% \u7d66 3\u3001100% \u7d66 5\u3001150% \u7d66 8\u3001200% \u7d66 10\u3002' + (M ? '\u53e6\u5916\u7d66' + esc(DB.items[M.soulId(slotNow())].n) + '\uff1a\u9032\u5834 1\u300130% 2\u300160% 3\u3001100% 5\u3001150% 8\u3001200% 10\u3001300% 15\u3002' : '') + '\u9019\u9031\u5df2\u62ff ' + s.wkBadge + '\uff0f' + WK_BADGE + '\uff0c\u8eab\u4e0a\u6700\u591a ' + HOLD_BADGE + ' \u500b\u3002</span><div style="margin-top:6px">' + btn('normal', '\u9032\u5834', wn) + '</div></div>'
      + '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">\u55ae\u4eba\u6311\u6230</b>\u3000\u6bcf\u5929\u53e6\u5916\u4e00\u6b21\u30015 \u5206\u9418<br>'
      + '<span style="color:#94a3b8;font-size:12.5px">\u53ea\u6709\u4f60\u81ea\u5df1\u4e0a\u5834\uff0c\u5bf5\u7269\u548c\u53ec\u559a\u7269\u53ef\u4ee5\u5e36\u3002\u55ae\u4eba\u62ff\u5230\u7684\u85e5\u6c34\u3001\u5bf5\u7269\u6750\u6599\u5305\u662f\u7d81\u5b9a\u7248\uff08\u4e0d\u80fd\u5b58\u5009\u5eab\u3001\u4e0d\u80fd\u4ea4\u6613\uff09\u3002\u734e\u52f5\u662f\u5dd4\u5cf0\u9ede\u6578\u85e5\u6c34\uff1a30% \u7d66 1 \u74f6\u300160% \u7d66 2 \u74f6\u3001100% \u7d66 3 \u74f6\uff08\u9019\u9031\u5df2\u62ff ' + s.wkPotion + '\uff0f' + WK_POTION + '\uff09\u3002\u6253\u6eff 100% \u5f8c\u958b\u555f\u6311\u6230\uff1a\u7d2f\u8a08 250% \u518d 1 \u74f6\u3001300% \u518d 1 \u74f6\uff0c\u4e0d\u7b97\u5728\u6bcf\u9031\u4e0a\u9650\u5167\u3002' + (M ? '\u53e6\u5916\u7d66\u7d81\u5b9a\u7684' + esc(DB.items[M.soulId(slotNow())].n) + '\uff1a30% 1\u3001100% 3\u3001200% 5\u3001300% 8\u3002' : '') + '</span><div style="margin-top:6px">' + btn('solo', '\u55ae\u4eba\u9032\u5834', ws) + '</div></div>'
      + rankHtml()
      + shopHtml(s)
      + relicHtml()
      + '</div>';
    if (keep !== true) { rank.rows = null; rank.err = ''; loadRank(div); }
    bindPaint(div);
  };
  var bindPaint = function (div) {
    div.onclick = function (e) {
      if (e.target.closest && e.target.closest('[data-wbclaim]')) { claimRank(div); return; }
      var b2 = e.target.closest && e.target.closest('[data-wbbuy]');
      if (b2 && !b2.disabled) { var a2 = b2.getAttribute('data-wbbuy').split(':'), w2 = buy(a2[0], Number(a2[1])); if (w2) sys('<span class="text-rose-300">' + esc(w2) + '\u3002</span>'); paint(div, true); return; }
      var b4 = e.target.closest && e.target.closest('[data-wbsp]');
      if (b4 && !b4.disabled) { var a4 = b4.getAttribute('data-wbsp').split(':'), w4 = special(a4[0], a4[1]); if (w4) sys('<span class="text-rose-300">' + esc(w4) + '\u3002</span>'); paint(div, true); return; }
      var b5 = e.target.closest && e.target.closest('[data-wbr]');
      if (b5 && !b5.disabled && W.__afkWbRelic && W.__afkWbRelic.click) { var w5 = W.__afkWbRelic.click(b5); if (w5) sys('<span class="text-rose-300">' + esc(w5) + '\u3002</span>'); paint(div, true); return; }
      var b3 = e.target.closest && e.target.closest('[data-wbup]');
      if (b3 && !b3.disabled && W.__afkWbRelic) { var w3 = W.__afkWbRelic.upgrade(b3.getAttribute('data-wbup')); if (w3) sys('<span class="text-rose-300">' + esc(w3) + '\u3002</span>'); paint(div, true); return; }
      var t = e.target.closest && e.target.closest('[data-wb]'); if (!t || t.disabled) return; var tv = t.getAttribute('data-wb');
      enter(tv);
    };
  };
  
  K.hookNpc(NPC_ID, NPC_N, '\u4e16\u754c\u738b', paint);
  
  (function () {
    var ICO = 'world/art/wb/icons/', map = { afk_wb_box_rift: 'mat_box_rift', afk_wb_box_dream: 'mat_box_dream', afk_wb_box_mad: 'mat_box_mad', afk_brace_weave_4: 'afk_brace_weave_4' };
    ['afk_paragon_potion', 'afk_raid_point', 'afk_relic_ticket', 'afk_soul_shard', 'afk_wb_badge_dream', 'afk_wb_badge_mad', 'afk_wb_badge_rift', 'afk_wb_bag', 'afk_wb_soul'].forEach(function (k) { map[k] = k; }); map.afk_wb_bag_m = 'afk_wb_bag';
    for (var i = 1; i <= 36; i++) { var k = 'relic_wb_' + (i < 10 ? '0' : '') + i; map[k] = k; }
    
    for (var j = 1; j <= 12; j++) { var kx = 'relic_wbx_' + (j < 10 ? '0' : '') + j; map[kx] = kx; }
    for (var sl = 0; sl < 28; sl++) { if (sl === 21) continue; var ks = 'afk_wbsoul_' + (sl < 10 ? '0' : '') + sl; map[ks] = ks; map[ks + '_b'] = ks; }
    ['afk_wbx_soul', 'afk_wbx_asc', 'afk_wbx_break'].forEach(function (k) { map[k] = k; map[k + '_b'] = k; });
    ['combo', 'element', 'panel', 'pet', 'resist', 'weight'].forEach(function (t) { for (var lv = 4; lv <= 6; lv++) map['afk_brace_' + t + '_' + lv] = 'afk_brace_' + t + '_dim'; });
    var apply = function () { Object.keys(map).forEach(function (id) { var d = DB.items[id]; if (d) { d.img = ICO + map[id] + '.png'; delete d.icon; } }); };
    apply(); [500, 2000, 6000].forEach(function (ms) { setTimeout(apply, ms); });
    try {
      if (typeof NPC_SPR !== 'undefined') { NPC_SPR.wb_norn = { g: 'wb_norn', f: 1, shadow: false }; NPC_SPR.wb_rena = { g: 'wb_rena', f: 1, shadow: false }; }
      if (typeof NPC_SPR_FIXED !== 'undefined') { NPC_SPR_FIXED[NPC_ID] = 'wb_norn'; NPC_SPR_FIXED.afk_npc_wbraid = 'wb_rena'; }
    } catch (e) {}
  })();
  W.__afkWorldBoss = { WANDER: WANDER, COMPASS: COMPASS, _t: { settle: function (r) { return settle(r); }, wReward: function (r) { return wReward(r); } }, paint: function (d) { return paint(d); }, regArt: regArt, capOf: capOf, CAP: CAP, TIER_K: TIER_K, GAUNT_K: GAUNT_K, fillShop: fillShop, byName: byName, openBox: openBox, BOX: BOX, counterText: counterText, wpnKind: wpnKind, special: special, SPECIAL: SPECIAL, buy: buy, SHOP: SHOP, SOUL: SOUL, drink: drink, curBoss: curBoss, BOSSES: BOSSES, enter: enter, finish: finish, run: run, why: why, tierOf: tierOf, today: today, store: store, MAP: MAP, BOSS: BOSS, TIER_HP: TIER_HP, SOLO_HP: SOLO_HP, BADGE: BADGE, POTION: POTION };
  try { console.log('[AFK-worldboss] \u5df2\u555f\u7528\uff1a\u4e16\u754c\u738b\uff08\u5947\u5ca9 \u6642\u7a7a\u89c0\u6e2c\u8005 \u8afe\u6069\uff1b\u76ee\u524d\u53ea\u958b\u7d66\u6e2c\u8a66\u88dd\u7f6e\uff09'); } catch (e) {}
})();
