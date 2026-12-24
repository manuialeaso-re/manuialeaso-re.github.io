

(function () {
  'use strict';
  var W = window, L = W.__afkLore, K = W.__afkNpcKit, T = W.AFK_TOGGLES;
  if (!L || !K || typeof DB === 'undefined') return;
  if (T && T.register) T.register({ id: 'worldboss', name: '世界王', group: '遊戲內容', desc: '世界王相關道具與裝備效果。' });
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
  var MAP = 'afk_worldboss', MAP_N = '時空的裂口', TOWN = 'town_giran', NPC_ID = 'afk_npc_worldboss', NPC_N = '時空觀測者 諾恩';
  var BOSS = 'afk_worldboss_boss', FIGHT_MS = 5 * 60 * 1000, REAL_HP = 2e13;
  var TIER_N = { rift: '次元裂縫', dream: '夢域鏡', mad: '瘋狂席琳' }, TIER_HP = { rift: 5e11, dream: 1.5e11, mad: 5e10 }, SOLO_HP = 4e10;   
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
    { n: '殷海薩的殘影', proto: ['殷海薩', '巴風特'], mult: 1.5, gauntlet: true, adds: true, fast: 1.5, slow: 1.5, weakW: [], resW: [] },
    { n: '次元異變巨蟻女皇', proto: ['巨蟻女皇', '巴風特'], adds: true, fast: 3, shell: true, e: 'earth', weakW: ['單手鈍器', '雙手鈍器', '矛'], resW: ['匕首', '弓'] },
    { n: '星辰不死鳥', proto: ['不死鳥', '巴風特'], phoenix: true, e: 'fire', weakW: ['弓', '魔杖', '奇古獸'], resW: ['鋼爪', '雙刀'] },
    { n: '永夜冰之女王', proto: ['冰之女王', '巴風特'], adds: true, slow: 3, e: 'water', weakW: ['雙手劍', '單手劍', '鎖鏈劍'], resW: ['魔杖', '奇古獸'] },
    { n: '至高死亡騎士', proto: ['死亡騎士', '巴風特'], adds: true, ac: -160, eleRule: 'immune', weakW: ['魔杖', '奇古獸', '單手鈍器'], resW: ['匕首', '雙刀'], parts: [['至高死亡騎士・炎', 'fire'], ['至高死亡騎士・潮', 'water'], ['至高死亡騎士・嵐', 'wind'], ['至高死亡騎士・岩', 'earth']] },
    { n: '地獄使者巴風特', proto: ['巴風特'], adds: true, mr: 220, e: 'wind', weakW: ['匕首', '雙刀', '鋼爪'], resW: ['魔杖', '奇古獸'], parts: [['地獄使者巴風特', 'none'], ['地獄使者巴列斯', 'none', ['巴列斯', '巴風特']]] },
    { n: '裂縫四龍', proto: ['安塔瑞斯', '巴風特'], adds: true, eleRule: 'beat', weakW: ['矛', '弓', '鎖鏈劍'], resW: ['單手鈍器', '雙手鈍器'], parts: [['被侵蝕的地龍', 'earth', ['安塔瑞斯']], ['被侵蝕的水龍', 'water', ['法利昂', '安塔瑞斯']], ['被侵蝕的火龍', 'fire', ['巴拉卡斯', '安塔瑞斯']], ['被侵蝕的風龍', 'wind', ['林德拜爾', '安塔瑞斯']]] }
  ];
  
  var M = W.__afkWbMonth || null;
  (function () { if (!M) return; for (var sl = 7; sl < 28; sl++) BOSSES[sl] = M.NEW[sl] || BOSSES[sl % 7]; })();
  var slotNow = function () { return M ? M.slotOf() : wdNow(); };
  
  var seqOf = function (b) { return (b && (b.seq || (b.gauntlet ? BOSSES.slice(1, 7) : null))) || null; };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = K.esc, sys = L.sys;
  var fmt = function (n) { return Math.floor(Number(n) || 0).toLocaleString(); };
  var cm = function (x) { try { return x.toLocaleString('en-US', { maximumFractionDigits: 2 }); } catch (e) { return String(x); } };
  var big = function (n) { n = Number(n) || 0; return n >= 1e16 ? cm(Math.floor(n / 1e14) / 100) + ' 京' : n >= 1e12 ? cm(Math.floor(n / 1e10) / 100) + ' 兆' : n >= 1e8 ? cm(Math.floor(n / 1e6) / 100) + ' 億' : n >= 1e4 ? cm(Math.floor(n / 100) / 100) + ' 萬' : fmt(n); };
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

  
  L.addItem(BADGE.mad, { n: '瘋狂席琳徽章（舊）', type: 'misc', c: 'text-rose-300', img: 'assets/icons/items/品質鑽石.png', noUse: true, d: '這一版用不到，會保留在存檔裡。' });
  L.addItem(BADGE.dream, { n: '夢域鏡徽章（舊）', type: 'misc', c: 'text-sky-300', img: 'assets/icons/items/品質鑽石.png', noUse: true, d: '這一版用不到，會保留在存檔裡。' });
  L.addItem(BADGE.rift, { n: '世界王徽章', type: 'misc', c: 'text-amber-300', img: 'assets/icons/items/品質鑽石.png', noUse: true, d: '這一版用不到，會保留在存檔裡。' });
  L.addItem(POTION, { n: '巔峰點數藥水', type: 'misc', c: 'text-yellow-300', img: 'assets/icons/items/品質鑽石.png', noUse: true, d: '凝著世界王殘響的藥水，能讓巔峰等級提升 1 級。' });

  var SOUL = 'afk_wb_soul';
  L.addItem(SOUL, { n: '魄魂', type: 'misc', c: 'text-fuchsia-300', img: 'assets/icons/items/品質鑽石.png', noUse: true, d: '這一版用不到，會保留在存檔裡。' });   
  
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
    afk_wb_box_mad: { n: '瘋狂席琳材料箱', tier: 'mad', c: 'text-rose-300', pool: [['瘴氣魔石', 20, 35], ['骸骨魔石', 10, 35], ['席琳結晶', 10, 25], ['afk_void_stone', 1, 5]] },
    afk_wb_box_dream: { n: '夢域鏡材料箱', tier: 'dream', c: 'text-sky-300', pool: [['夢艷結晶', 10, 30], ['回夢水晶', 10, 25], ['哀石結晶', 20, 25], ['席琳結晶', 15, 15], ['afk_yin_stone', 1, 5]] },
    afk_wb_box_rift: { n: '次元材料箱', tier: 'rift', c: 'text-violet-300', pool: [['afk_dim_crystal', 10, 30], ['afk_rift_shard', 10, 30], ['afk_rd_sand', 5, 15], ['afk_rd_water', 5, 15], ['afk_rd_thread', 1, 7], ['afk_dim_xcrystal', 1, 3]] }
  };
  Object.keys(BOX).forEach(function (id) { L.addItem(id, { n: BOX[id].n, type: 'misc', c: BOX[id].c, img: 'assets/icons/items/品質鑽石.png', d: '這一版用不到，會保留在存檔裡。' }); DB.items[id].noUse = false; DB.items[id].eff = 'afk_wb_box'; });
  var openBox = function (id) {
    var bx = BOX[id]; if (!bx) return '這不是材料箱';
    var pool = bx.pool.map(function (e) { return [DB.items[e[0]] ? e[0] : byName(e[0]), e[1], e[2]]; }).filter(function (e) { return e[0]; });
    if (!pool.length) return '箱子是空的';
    if (!K.take(id, 1)) return '身上沒有' + bx.n;
    var tot = pool.reduce(function (n, e) { return n + e[2]; }, 0), x = Math.random() * tot, pk = pool[pool.length - 1];
    for (var i = 0; i < pool.length; i++) { x -= pool[i][2]; if (x < 0) { pk = pool[i]; break; } }
    try { gainItem(pk[0], pk[1], true, true); } catch (e) {}
    sys('<span class="text-amber-200">打開' + esc(bx.n) + '：' + esc(DB.items[pk[0]].n) + ' ×' + pk[1] + '。</span>');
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
    tier = 'rift'; var p = P(), s = store(), e = (SHOP[tier] || [])[idx], d = e && DB.items[e.id]; if (!p || !s || !e || !d) return '沒有這個兌換項目';
    if (!on()) return '世界王還在準備中';
    if (e.wk && (Number(s.wkBuy[e.id]) || 0) >= e.wk) return '這週已經換過了';
    if (!bTake(e.cost)) return '世界王徽章不夠（需要 ' + e.cost + ' 個）';
    if (e.wk) s.wkBuy[e.id] = (Number(s.wkBuy[e.id]) || 0) + 1;
    try { gainItem(e.id, e.n, true, true); } catch (er) { console.warn('[AFK-worldboss] 兌換', er); }
    sys('<span class="text-amber-200">用 ' + e.cost + ' 個世界王徽章換到了 ' + esc(d.n) + ' ×' + e.n + '。</span>');
    try { saveGame(); } catch (er2) {}
    return '';
  };

  
  var protoByNames = function (names) { for (var i = 0; i < names.length; i++) for (var k in DB.mobs) if (DB.mobs[k] && DB.mobs[k].n === names[i] && !DB.mobs[k].afkWorldBoss) return k; return null; };
  
  var ART = { '次元異變巨蟻女皇': 1, '星辰不死鳥': 1, '永夜冰之女王': 1, '至高死亡騎士・炎': 1, '至高死亡騎士・潮': 1, '至高死亡騎士・嵐': 1, '至高死亡騎士・岩': 1, '地獄使者巴風特': 1, '地獄使者巴列斯': 1, '殷海薩的殘影': 1, '被侵蝕的地龍': 1, '被侵蝕的水龍': 1, '被侵蝕的火龍': 1, '被侵蝕的風龍': 1 };
  
  var ART2_SLOT = { 7: '冥皇丹特斯', 8: '魔獸軍王巴蘭卡', 9: '黑翼魔女賽尼斯', 10: '大魔法師哈汀', 11: '深淵之主', 12: '反王肯恩', 13: '黑暗長老巴陸德',
    14: '闇龍哈爾巴斯', 15: '冥府判官阿努比斯', 16: '雙生祭司杰弗雷庫', 17: '妖狐殺生石', 18: '裂縫鬼牛鬼', 19: '熔岩喀瑪王', 20: '泰坦高崙',
    21: '異界吉爾塔斯', 22: '冥界炎魔', 23: '光蝕火焰之影', 24: '鐮刀死神', 25: '渾沌意志的巫妖', 26: '墮光天使阿納金', 27: '骸骨巨人' };
  var ART2 = {}, ART_ORIGIN = { '世界王_異界吉爾塔斯': [256, 423] };
  try { var NW = (W.__afkWbMonth && W.__afkWbMonth.NEW) || {}; Object.keys(ART2_SLOT).forEach(function (sl) { var b = NW[sl], f = '世界王_' + ART2_SLOT[sl]; if (!b) return; [b.n].concat((b.seq || []).map(function (x) { return x.n; }), (b.parts || []).map(function (x) { return x[0]; })).forEach(function (n) { if (n) ART2[n] = f; }); }); } catch (e) {}
  var artOf = function (name) { return ART[name] ? name : (ART2[name] || null); };
  var useArt = function (id, name, artName) {
    try {
      if (typeof MOB_ANIM_8DIR !== 'undefined') { MOB_ANIM_8DIR.add(artName); if (/^世界王_/.test(artName)) MOB_ANIM_8DIR.add(name); }
      try { if (typeof MOB_ANIM_NAMES !== 'undefined') { MOB_ANIM_NAMES.add(artName); if (/^世界王_/.test(artName)) MOB_ANIM_NAMES.add(name); } } catch (e) {}
      if (typeof MOB_ANIM_ALIAS !== 'undefined') { if (name === artName) delete MOB_ANIM_ALIAS[name]; else MOB_ANIM_ALIAS[name] = artName; }
      DB.mobs[id].img = 'assets/anim/' + artName + '/d5/idle_0.png';
      regArt(artName);
      try { if (name === artName || /^世界王_/.test(artName)) W.__afkArtBig.set(name, /^(被侵蝕的|世界王_)/.test(artName) ? 'afk-art-huge' : 'afk-art-big'); } catch (e2) {}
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
    var origin = ART_ORIGIN[name] || (/^(被侵蝕的|世界王_|討伐_)/.test(name) ? [224, 368] : name === '世界王的眷屬' ? [96, 151] : [160, 251]);
    var F = { idle: 4, attack: 4, hurt: 2, death: 4, skill: 8, walk: 8 }; if (name === '星辰不死鳥') F.rebirth = 12;
    try { var man = G('ANIM_MANIFEST'); if (man) { var e = {}; for (var d = 0; d < 8; d++) for (var a in F) e['d' + d + '/' + a + '_'] = F[a]; man['assets/anim/' + name] = e; } } catch (er) {}
    try { var w = ['0']; for (var i = 1; i < F.walk; i++) w.push(i + 'w'); (W.GiranLocalArt = W.GiranLocalArt || {})[name] = { origin: origin, walk: [w, [], []] }; } catch (er2) {}
  };
  regArt.done = {};
  
  try {
    W.__afkArtBig = W.__afkArtBig || new Map();
    var bigCss = document.createElement('style'); bigCss.textContent = '#battle-view.area-fit .mob-target .mob-img-inner.mob-anim.afk-art-big img{max-height:min(240px,27vh)!important}#battle-view.area-fit .mob-target .mob-img-inner.mob-anim.afk-art-huge img{max-height:min(278px,31vh)!important}'; document.head.appendChild(bigCss);
  } catch (e) {}
  var castAnim = function (k, idx) { try { if (state.ff || typeof _mobAnimTrigger !== 'function') return; bosses().forEach(function (m, i) { if (idx != null && i !== idx) return; if (k !== 'rebirth' && m._animAct && m._animAct.k === 'rebirth') return; _mobAnimTrigger(m, k || 'skill'); }); } catch (e) {} };
  try { Object.keys(ART).concat(['世界王的眷屬', '遺跡的巨人王', '白之王', '黑之王', '裂口的守望者'], Object.keys(ART2_SLOT).map(function (k) { return '世界王_' + ART2_SLOT[k]; })).forEach(regArt); } catch (e) {}
  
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
    DB.mobs[id] = Object.assign(base, { n: name, lv: 100, exp: 0, goldMin: 0, goldMax: 0, noGold: true, beh: '主動' }, over);
    if (pk && DB.mobs[pk].img) DB.mobs[id].img = DB.mobs[pk].img;
    try { L.aliasAnim(name, pk ? DB.mobs[pk].n : protoNames[0]); } catch (e) {}
    var af = artOf(name);
    if (af) useArt(id, name, af); else if (over && over.afkWbMinion) useArt(id, name, '世界王的眷屬');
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
    mkMob(MINION, b.n + '的眷屬', b.proto, { boss: false, hp: 5e7, ac: -40, mr: 60, afkWbMinion: true });
    return b;
  };
  (function () {
    defineBoss();
    DB.maps[MAP] = [BOSS];
    try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
    try { SPECIAL_AREA_BG[MAP] = 'world/art/wb/scene/world_boss_rift.jpg'; } catch (e) {}
    try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = MAP_N; } catch (e) {}
    try { if (typeof MAP_DESC !== 'undefined') MAP_DESC[MAP] = '世界王從這道裂口探出身來。牠打不倒，只能在時間內盡量削下牠的力量。'; } catch (e) {}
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
    sys('<span class="font-bold" style="color:#f472b6">⚔️ ' + esc(curBoss(r).n) + ' 進入第 ' + ph + ' 階段（完成 ' + S.phasePct(ph) + '%）！攻擊 +' + Math.round((a1 - 1) * 100) + '%、技能更頻繁' + (ph === 4 ? '，開始使出更多招式' : ph >= S.PH_MAX ? '，技能冷卻減半' : '') + '。</span>');
    try { castAnim('skill'); } catch (e) {}
  };
  
  var sealNote = function (allies, what) {
    try {
      if (!W.__afkSealedEq) return ''; var p = P(); if (!p) return '';
      var sN = W.__afkSealedEq(p), sA = 0, inf = W.__afkAcSealInfo ? W.__afkAcSealInfo(p) : null;
      (allies || []).forEach(function (a) { if (a && a !== p) sA += W.__afkSealedEq(a); });
      if (!sN && !sA) return '';
      var t = [];
      if (sN) t.push('你身上有 ' + sN + ' 件封印的裝備' + (inf && inf.out ? '（造成傷害 −' + Math.round(inf.out * 100) + '%、受到傷害 +' + Math.round(inf.inn * 100) + '%）' : ''));
      if (sA) t.push(what + '身上共有 ' + sA + ' 件封印的裝備（各自打折）');
      return t.join('，') + '。可以照常挑戰，只是傷害會減少；卸下或等封印解除就恢復。';
    } catch (e) { return ''; }
  };
  var wbAllies = function (mode) { try { return mode !== 'solo' && W.GiranPartyView && GiranPartyView.combatAllies ? (GiranPartyView.combatAllies() || []) : []; } catch (e) { return []; } };
  var why = function (mode) {
    var p = P(), s = store(); if (!p || !s) return '沒有角色';
    if (!on()) return '世界王目前關閉中';
    if (CLOSED) return '世界王已經關閉';
    if (p.classicMode) return '經典模式沒有世界王';
    
    if (p.dead) return '倒下的時候不能挑戰';
    if (run() || (W.__afkWbRaid && W.__afkWbRaid.run && W.__afkWbRaid.run())) return '這一場還沒結束';
    if (ffBusy()) return '離線掛機還在結算，等它跑完再來';
    try { if (typeof currentRoleMercenaryEmployer === 'function' && currentRoleMercenaryEmployer()) return '受僱當傭兵的時候不能挑戰，先解散傭兵契約'; } catch (e) {}
    if (!tierOf(p)) return '只有瘋狂席琳、夢域鏡、次元裂縫的角色可以挑戰';
    if (!FREE && (mode === 'solo' ? s.solo : s.normal)) return '今天已經打過了，明天再來';
    return '';
  };
  var enter = function (mode, arg) {
    regPlate();
    var p = P(), s = store(), w = why(mode); if (w) { sys('<span class="text-rose-300">' + esc(w) + '。</span>'); return false; }
    var b = today(), tier = tierOf(p), sl = slotNow();
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    try { if (typeof closeTownFloatWindow === 'function') closeTownFloatWindow(); } catch (e) {}
    if (mode === 'solo') s.solo = 1; else s.normal = 1;   
    try { var sn0 = sealNote(wbAllies(mode), '傭兵'); if (sn0) sys('<span class="text-amber-300">🔒 ' + esc(sn0) + '</span>'); } catch (eSN) {}
    s.run = { mode: mode === 'solo' ? 'solo' : 'normal', tier: tier, wd: sl, phase: 0, phaseBase: 0, boss: (seqOf(b) ? seqOf(b)[0].n : b.n), mult: b.mult || 1, k: wbsHp(mode), cap: capOf(wdNow(), mode, tier) * (b.capK || 1) * wbsHp(mode), stage: wbsGet(mode), sup: wbsSup(mode), ph: 1, start: Date.now(), until: Date.now() + FIGHT_MS, dmg: 0, done: false };
    mapState.current = MAP; p.lastBattleMap = MAP; mapState.forceBoss = false;
    placeBoss();
    sys('<span class="font-bold" style="color:#fcd34d">⚔️ 世界王「' + esc(b.n) + '」現身！' + (mode === 'solo' ? '單人挑戰：只有你自己上場，傭兵在場邊等候。' : TIER_N[tier] + '難度。') + '5 分鐘內盡量削下牠的力量。</span>');
    try { if (typeof _vfxClearAll === 'function') _vfxClearAll(); } catch (e) {}
    try { calcStats(); } catch (e) {}
    showBattle(); hud();
    return true;
  };
  var give = function (id, n) { if (!(n > 0)) return 0; try { gainItem(id, n, true, true); return n; } catch (e) { console.warn('[AFK-worldboss] 發獎', e); return 0; } };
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
      if (n) out.push(DB.items[potB].n + ' ×' + n + (extra ? '（含挑戰獎勵）' : ''));
      if (base > got) out.push('這週的藥水已達上限 ' + WK_POTION + ' 瓶');
      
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
      if (want > g) out.push(s.wkBadge >= WK_BADGE ? '這週的徽章已達上限 ' + WK_BADGE + ' 個' : '身上的徽章已達上限 ' + HOLD_BADGE + ' 個');
      try { if (M) { var tn = M.teamSouls(pct), tid = M.soulId(r.wd); if (give(tid, tn)) out.push(DB.items[tid].n + ' ×' + tn); } } catch (eM) {}   
      try { if (WBS() && r.stage) out = out.concat(WBS().stageRewards(r.stage, pct, r.wd)); } catch (e) {}   
    }
    r.pct = Math.floor(pct * 10) / 10; r.reward = out.join('；');
    return out;
  };
  var finish = function (reason) {
    var r = run(); if (!r) return;
    if (here() && reason !== 'ff' && !ffBusy()) { r.raw = (r.raw || 0) + gained(r, P()); r.dmg = Math.max(r.dmg || 0, r.raw * (1 + wbBonus(P())) * (r.sup || 1)); }
    r.done = true; r.why = reason; r.endAt = Date.now();
    try { if (soloBench) soloBack(); } catch (eB) {}   
    try { if (W.__giranTester && /^(127\.0\.0\.1|localhost)$/.test(location.hostname)) { var secT = Math.max(1, Math.round((r.ticks || 0) / 10)); sys('<span style="color:#94a3b8">（測試用）' + esc(r.boss) + '・' + (r.mode === 'solo' ? '單人' : '一般') + '：打了 ' + secT + ' 秒，王實際掉血 ' + big(r.hpAll || 0) + '，計分 ' + big(r.dmg || 0) + '，目前目標 ' + big(r.cap) + '。照這一場的輸出打滿 5 分鐘、要剛好 80%，目標約 ' + big((r.hpAll || 0) * 300 / secT / 0.8) + '。</span>'); } } catch (eT) {}
    var p = P(), out = [];
    try { out = settle(r); } catch (e) { console.warn('[AFK-worldboss] 結算', e); }
    if (r.wander) { try { out = out.concat(wReward(r)); } catch (e) { console.warn('[AFK-worldboss] 遊蕩結算', e); } r.reward = out.join('；'); try { store().last = { wander: 1, boss: r.boss, pct: r.pct, reward: r.reward, at: Date.now() }; } catch (e) {} }
    try { if (W.__afkSunExp) W.__afkSunExp('wb'); } catch (e) {}   
    try { report(r); } catch (e) {}
    try { if (WBS() && (r.pctRaw || r.pct) > 0) WBS().report(wbsMode(r.mode), r.pctRaw || r.pct, r.stage || 1, r.k); } catch (e) {}
    sys('<span class="font-bold" style="color:#fcd34d">⚔️ 世界王挑戰結束（' + (reason === 'time' ? '時間到' : reason === 'dead' ? '你倒下了' : reason === 'ff' ? '離線結算中斷了這一場' : '離開戰場') + '）：削下 ' + big(r.dmg) + '，打到第 ' + (r.phEnd || 1) + ' 階段，完成 ' + r.pct + '%。' + (out.length ? '獲得：' + esc(out.join('；')) + '。' : '這次沒有拿到獎勵。') + '</span>');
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
            if (!r.scaled && r.mode === 'normal' && r.tier !== 'rift' && !seqOf(BOSSES[r.wd]) && TN() - r.start >= 10000) { r.scaled = 1; var est = r.raw / ((TN() - r.start) / 1000) * 300; if (est > r.cap) { r.cap = est; sys('<span style="color:#fcd34d">世界王感應到你的力量，變得更難對付了。</span>'); } }
            r.dmg = Math.max(r.dmg || 0, r.raw * (1 + wbBonus(p)) * (r.sup || 1));   
            try { var ph0 = phOf(r); if (ph0 > (r.ph || 1)) phaseUp(r, ph0); } catch (eP) {}
            try { mech(r, p); } catch (e2) { console.warn('[AFK-worldboss] 機制', e2); }
            if (p.dead) finish('dead');
            else if (TN() >= r.until || Date.now() >= r.until + FIGHT_MS) finish('time');
          }
        }
        if (Date.now() - (hud.at || 0) > 500) hud();
      } catch (e) {}
      return r0;
    };
  }
  
  var say = function (name, color, text, idx) { castAnim('skill', idx); try { L.clog('<span style="color:' + color + ';font-weight:700">【' + name + '】</span>' + text); } catch (e) {} };
  var nameOf = function (t) { return t === P() ? '你' : esc(t.name || t._allyName || t.n || '隊友'); };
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
      sys('<span class="font-bold" style="color:#fcd34d">⚔️ ' + bn + ' 退回裂口。' + (r.phase >= dq.length ? esc(nb.n) + ' 現身了！' : '接著是' + esc(nb.n) + '（第 ' + (r.phase + 1) + '／' + (dq.length + 1) + (day.seq ? ' 階段' : ' 隻') + '）。') + '</span>');
      mapState.mobs = [null, null, null, null, null]; placeBoss(); try { calcStats(); } catch (e) {}
      return;
    }
    
    if (b.phoenix) {
      if (r.reviveAt) { if (now >= r.reviveAt) { r.reviveAt = 0; placeBoss(); team().forEach(function (t) { if (t === p) p.mp = 0; else if (t.curMp != null) t.curMp = 0; }); say('重生', color, bn + (b.reviveTxt ? ' ' + b.reviveTxt : ' 自灰燼中重生') + '，吸乾了全隊的魔力。'); castAnim(b === BOSSES[2] ? 'rebirth' : 'skill'); } return; }
      if (r.lifeBase == null || r.lifeBoss !== (r.phase || 0)) { r.lifeBase = r.dmg; r.lifeBoss = r.phase || 0; r.lifePh = r.ph || 1; }
      if ((r.ph || 1) > (r.lifePh || 1)) {     r.lifePh = r.ph || 1; var life = r.lives = (r.lives || 0) + 1; r.lifeBase = r.dmg; r.banked = r.raw || 0; mapState.mobs = [null, null, null, null, null]; r.reviveAt = now + 3000; try { if (!state.ff) renderMobs(); } catch (e) {} say(b === BOSSES[2] ? '涅槃' : '倒下', color, bn + (b === BOSSES[2] ? ' 化成灰燼' : ' 倒下了') + '（第 ' + life + ' 次），3 秒後重生。'); return; }
      if (b === BOSSES[2] && every(r, 'burn', 15)) { team().forEach(function (t) { hit(t, 0.10); }); say('星辰燃燒', color, '全隊失去最大生命的 10%。'); }
    }
    
    r.dots = (r.dots || []).filter(function (d) { return d.until > now; });
    r.dots.forEach(function (d) { team().forEach(function (t) { if (!d.who || d.who === (t === p ? 'p' : t._slot || t.name)) hit(t, d.pct); }); });
    
    if (every(r, 'aoe', 20)) { team().forEach(function (t) { hit(t, 0.08); }); say('震盪', color, bn + ' 的力量橫掃全場，全隊失去最大生命的 8%。'); }
    if (every(r, 'stun', 30)) { var t1 = pickOne(), t1b = (r.ph || 1) >= 4 ? pickOne() : null; if (t1b === t1) t1b = null; if (t1) { stun(t1, 3 * SEC); if (t1b) stun(t1b, 3 * SEC); say('暈眩', color, nameOf(t1) + (t1b ? '、' + nameOf(t1b) : '') + ' 被震得動彈不得（3 秒）。'); } }
    if (every(r, 'dispel', 45)) { var n = 0; team().forEach(function (t) { n += dispel(t); }); if (n) { try { calcStats(); } catch (e) {} say('相消', color, bn + ' 抹去了全隊身上的 ' + n + ' 個增益。'); } }
    if (every(r, 'reflect', 40)) { r.reflect = r.raw || 0; say('反彈', color, bn + ' 張開了反彈的障壁，下一次打在牠身上的傷害會彈回來。'); }
    else if (r.reflect != null && (r.raw || 0) > r.reflect) { r.reflect = null; var t2 = p.dead ? pickOne() : p; if (t2) { hit(t2, 0.20); say('反彈', color, '障壁把傷害彈了回來，' + nameOf(t2) + ' 失去最大生命的 20%。'); } }
    if (every(r, 'chase', 25)) { var low = team().sort(function (x, y) { return hpOf(x) / mhpOf(x) - hpOf(y) / mhpOf(y); })[0]; if (low) { hit(low, 0.15); say('追擊', color, bn + ' 盯上了最虛弱的' + nameOf(low) + '，追加最大生命 15% 的傷害。'); } }
    if (every(r, 'poison', 35)) { r.dots.push({ until: now + 8000, pct: 0.02 }); say('中毒', color, '毒霧瀰漫，全隊每秒失去最大生命的 2%（8 秒）。'); }
    if (every(r, 'bleed', 50)) { var t3 = pickOne(); if (t3) { r.dots.push({ until: now + 10000, pct: 0.03, who: t3 === p ? 'p' : (t3._slot || t3.name) }); say('流血', color, nameOf(t3) + ' 被撕開了傷口，每秒失去最大生命的 3%（10 秒）。'); } }
    if (!r.rage && r.until - now <= 60000) { r.rage = 1; bosses().forEach(function (m) { if (Array.isArray(m.dmg)) m.dmg = [m.dmg[0], m.dmg[1] * 2]; m.atkSpd = Math.max(0.2, (Number(m.atkSpd) || 1.6) / 1.5); }); say('暴走', '#f87171', bn + ' 暴走了！最後一分鐘，牠的攻擊加倍、出手更快。'); }
    
    var all = function (pct) { team().forEach(function (t) { hit(t, pct); }); };
    var dot = function (sec, pct, who) { r.dots.push({ until: now + sec * 1000, pct: pct, who: who ? (who === p ? 'p' : (who._slot || who.name)) : undefined }); };
    var drain = function (pct) { team().forEach(function (t) { if (t === p) p.mp = Math.max(0, Math.floor(p.mp * (1 - pct))); else if (t.curMp != null) t.curMp = Math.max(0, Math.floor(t.curMp * (1 - pct))); }); };
    var guard = function (sec, mult) { r.guard = { until: now + sec * 1000, mult: mult }; };
    var top = function () { return team().sort(function (x, y) { return hpOf(y) / mhpOf(y) - hpOf(x) / mhpOf(x); })[0]; };
    var idx = BOSSES.indexOf(b), t9;
    if (idx === 1) {   
      if (every(r, 'acid', 22)) { dot(6, 0.02); say('酸液噴吐', color, '腐蝕的酸液灑滿全場，全隊每秒失去最大生命的 2%（6 秒）。'); }
      if (every(r, 'tunnel', 33)) { t9 = pickOne(); if (t9) { stun(t9, 3 * SEC); hit(t9, 0.15); say('地道突襲', color, bn + ' 從' + nameOf(t9) + '腳下鑽出來，暈眩 3 秒並造成最大生命 15% 的傷害。'); } }
    } else if (idx === 2) {   
      if (every(r, 'dive', 27)) { t9 = top(); if (t9) { hit(t9, 0.20); say('烈焰俯衝', color, bn + ' 朝最有餘力的' + nameOf(t9) + '俯衝，造成最大生命 20% 的傷害。'); } }
      if (r.lives && r.ashFor !== r.lives && !r.reviveAt) { r.ashFor = r.lives; guard(10, 0.5); say('灰燼護盾', color, '剛重生的 ' + bn + ' 被灰燼裹住，10 秒內削下的力量只算一半。'); }
    } else if (idx === 3) {   
      if (every(r, 'freeze', 26)) { t9 = pickOne(); if (t9) { stun(t9, 4 * SEC); say('冰封', color, nameOf(t9) + ' 被凍成了冰雕（4 秒）。'); } }
      if (every(r, 'blizzard', 38)) { all(0.10); drain(0.20); say('暴風雪', color, '暴風雪橫掃全場，全隊失去最大生命的 10% 和 20% 的 MP。'); }
      if (every(r, 'mirror', 55)) { dot(8, 0.03, p); say('冰鏡', color, bn + ' 立起冰鏡，你打出去的力量有一部分彈了回來：8 秒內每秒失去最大生命的 3%。'); }
    } else if (idx === 4) {   
      if (every(r, 'slash4', 20)) { for (var q4 = 0; q4 < 4; q4++) { t9 = pickOne(); if (t9) hit(t9, 0.06); } say('四騎連斬', color, '四名騎士同時出劍，隨機斬向四個目標，各造成最大生命的 6%。'); }
      if (r.doom && now >= r.doom.at) { t9 = team().filter(function (t) { return (t === p ? 'p' : (t._slot || t.name)) === r.doom.who; })[0]; if (t9) { hit(t9, 0.40); say('死亡宣告', '#f87171', '宣告應驗，' + nameOf(t9) + ' 失去最大生命的 40%。'); } r.doom = null; }
      if (every(r, 'doom', 45)) { t9 = pickOne(); if (t9) { r.doom = { at: now + 8000, who: t9 === p ? 'p' : (t9._slot || t9.name) }; say('死亡宣告', color, nameOf(t9) + ' 被死亡騎士點名：8 秒後失去最大生命的 40%，先把血補起來。'); } }
      if (every(r, 'blackfire', 31)) { dot(5, 0.03); say('黑焰', color, '黑色的火焰纏上全隊，每秒失去最大生命的 3%（5 秒）。'); }
    } else if (idx === 5) {   
      if (every(r, 'hellfire', 24)) { all(0.12); say('業火', color, '巴風特吐出業火，全隊失去最大生命的 12%。'); }
      if (every(r, 'thunder', 29)) { for (var q5 = 0; q5 < 2; q5++) { t9 = pickOne(); if (t9) { stun(t9, 2 * SEC); hit(t9, 0.10); } } say('獄雷', color, '巴列斯降下獄雷，兩個目標暈眩 2 秒並失去最大生命的 10%。'); }
      if (every(r, 'soul', 41)) { drain(0.30); say('吸魂', color, '兩名地獄使者一起吸走了全隊 30% 的 MP。'); }
    } else if (idx === 6) {   
      if (every(r, 'breath', 15)) { r.breathI = ((r.breathI || 0) + 1) % 4; all(0.08); dot(4, 0.02); say('龍息輪轉', color, ['地', '水', '火', '風'][r.breathI] + '龍吐息：全隊失去最大生命的 8%，並持續灼傷 4 秒。', r.breathI); }
      if (every(r, 'awe', 36)) { team().forEach(function (t) { stun(t, 1 * SEC); dispel(t); }); try { calcStats(); } catch (e) {} say('龍威', color, '四龍齊聲咆哮，全隊暈眩 1 秒，身上的增益被震散。'); }
      if (every(r, 'scale', 40)) { guard(10, 0.5); say('龍鱗硬化', color, '龍鱗閉合，10 秒內削下的力量只算一半。'); }
    } else if (idx === 0) {   
      if (every(r, 'genesis', 22)) { all(0.15); say('創世之光', color, '刺眼的光灑下來，全隊失去最大生命的 15%。'); }
      if (every(r, 'rewind', 47)) { team().forEach(function (t) { dispel(t); }); drain(1); try { calcStats(); } catch (e) {} say('時間倒流', color, '時間被撥了回去：全隊的增益消失、MP 歸零。'); }
      if (every(r, 'mimic', 31)) { t9 = pickOne(); all(0.08); if (t9) stun(t9, 3 * SEC); say('萬象模仿', color, bn + ' 借用了六王的招式：全隊失去最大生命的 8%，' + (t9 ? nameOf(t9) + ' 暈眩 3 秒。' : '')); }
      if (r.until - now <= 60000 && every(r, 'final', 10)) { all(0.08); say('終焉審判', '#f87171', '終焉的鐘聲每 10 秒敲一次，全隊失去最大生命的 8%。'); }
      if (every(r, 'veil', 50)) { guard(8, 0.5); say('殘影', color, bn + ' 的身形散成殘影，8 秒內削下的力量只算一半。'); }
    }
    
    if (b.sk) (b.sk || []).forEach(function (k, ki) {
      var nm = k[0], kind = k[2], key = 'sk' + ki, x = k.slice(3), t0, i0;
      if ((r.ph || 1) >= 4 && (kind === 'rand' || kind === 'stun')) x[0] = x[0] + 1;   
      if (kind === 'doom' || kind === 'doomTop') { var dm = r['doom' + ki]; if (dm && now >= dm.at) { r['doom' + ki] = null; t0 = team().filter(function (t) { return (t === p ? 'p' : (t._slot || t.name)) === dm.who; })[0]; if (t0) { hit(t0, x[1]); say(nm, '#f87171', '宣告應驗，' + nameOf(t0) + ' 失去最大生命的 ' + Math.round(x[1] * 100) + '%。'); } } }
      if (!every(r, key, k[1])) return;
      if (kind === 'all') { all(x[0]); say(nm, color, '全隊失去最大生命的 ' + Math.round(x[0] * 100) + '%。'); }
      else if (kind === 'allDot') { all(x[0]); dot(x[1], x[2]); say(nm, color, '全隊失去最大生命的 ' + Math.round(x[0] * 100) + '%，之後每秒再失去 ' + Math.round(x[2] * 100) + '%（' + x[1] + ' 秒）。'); }
      else if (kind === 'dot') { dot(x[0], x[1]); say(nm, color, '全隊每秒失去最大生命的 ' + Math.round(x[1] * 100) + '%（' + x[0] + ' 秒）。'); }
      else if (kind === 'rand') { for (i0 = 0; i0 < x[0]; i0++) { t0 = pickOne(); if (t0) hit(t0, x[1]); } say(nm, color, '隨機打中 ' + x[0] + ' 個目標，各失去最大生命的 ' + Math.round(x[1] * 100) + '%。'); }
      else if (kind === 'top') { t0 = top(); if (t0) { hit(t0, x[0]); say(nm, color, bn + ' 盯上最有餘力的' + nameOf(t0) + '，造成最大生命 ' + Math.round(x[0] * 100) + '% 的傷害。'); } }
      else if (kind === 'low') { t0 = team().sort(function (u, v) { return hpOf(u) / mhpOf(u) - hpOf(v) / mhpOf(v); })[0]; if (t0) { hit(t0, x[0]); say(nm, color, bn + ' 收割最虛弱的' + nameOf(t0) + '，造成最大生命 ' + Math.round(x[0] * 100) + '% 的傷害。'); } }
      else if (kind === 'stun') { var ns = []; for (i0 = 0; i0 < x[0]; i0++) { t0 = pickOne(); if (t0) { stun(t0, x[1] * SEC); if (x[2]) hit(t0, x[2]); ns.push(nameOf(t0)); } } if (ns.length) say(nm, color, ns.join('、') + ' 暈眩 ' + x[1] + ' 秒' + (x[2] ? '，並失去最大生命的 ' + Math.round(x[2] * 100) + '%' : '') + '。'); }
      else if (kind === 'allStun') { team().forEach(function (t) { stun(t, x[1] * SEC); if (x[0]) hit(t, x[0]); }); say(nm, color, '全隊暈眩 ' + x[1] + ' 秒' + (x[0] ? '，並失去最大生命的 ' + Math.round(x[0] * 100) + '%' : '') + '。'); }
      else if (kind === 'awe') { team().forEach(function (t) { stun(t, x[0] * SEC); dispel(t); }); try { calcStats(); } catch (e) {} say(nm, color, '全隊暈眩 ' + x[0] + ' 秒，身上的增益被震散。'); }
      else if (kind === 'dispelAll') { var nd = 0; team().forEach(function (t) { nd += dispel(t); if (x[0]) hit(t, x[0]); }); try { calcStats(); } catch (e) {} say(nm, color, '抹去了全隊身上的 ' + nd + ' 個增益' + (x[0] ? '，並造成最大生命 ' + Math.round(x[0] * 100) + '% 的傷害' : '') + '。'); }
      else if (kind === 'drain') { drain(x[0]); say(nm, color, '吸走了全隊 ' + Math.round(x[0] * 100) + '% 的 MP。'); }
      else if (kind === 'allDrain') { all(x[0]); drain(x[1]); say(nm, color, '全隊失去最大生命的 ' + Math.round(x[0] * 100) + '% 和 ' + Math.round(x[1] * 100) + '% 的 MP。'); }
      else if (kind === 'guard') { guard(x[0], 0.5); say(nm, color, x[0] + ' 秒內削下的力量只算一半。'); }
      else if (kind === 'doom' || kind === 'doomTop') { t0 = kind === 'doomTop' ? team().sort(function (u, v) { return hpOf(v) - hpOf(u); })[0] : pickOne(); if (t0) { r['doom' + ki] = { at: now + x[0] * 1000, who: t0 === p ? 'p' : (t0._slot || t0.name) }; say(nm, color, nameOf(t0) + ' 被點名：' + x[0] + ' 秒後失去最大生命的 ' + Math.round(x[1] * 100) + '%。'); } }
      else if (kind === 'bleed') { t0 = pickOne(); if (t0) { dot(x[0], x[1], t0); say(nm, color, nameOf(t0) + ' 被撕開了傷口，每秒失去最大生命的 ' + Math.round(x[1] * 100) + '%（' + x[0] + ' 秒）。'); } }
      else if (kind === 'rewind') { team().forEach(function (t) { dispel(t); }); drain(1); try { calcStats(); } catch (e) {} say(nm, color, '時間被撥了回去：全隊的增益消失、MP 歸零。'); }
    });
    
    if (b.adds && every(r, 'adds', 30)) { var got = 0; try { got = L.boss.summon(MINION, (r.ph || 1) >= 4 ? 4 : 2, { afkWbMinion: true }); } catch (e) {} if (got) { mapState.mobs.forEach(function (m) { if (m && m.afkWbMinion && !m._wbSped) { m._wbSped = 1; m.atkSpd = Math.max(0.2, (Number(m.atkSpd) || 1.6) / (b.fast || 1)); } }); say('呼喚', color, bn + ' 喚來了 ' + got + ' 名眷屬。'); } }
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
      if (d.isBow) return '弓';
      if (/魔杖|法杖|之杖|權杖/.test(d.n || '')) return '魔杖';
      return p.cls === 'mage' || p.cls === 'illusion' ? '魔杖' : '';
    } catch (e) { return ''; }
  };
  var KINDS = ['單手劍', '雙手劍', '匕首', '矛', '雙刀', '鋼爪', '單手鈍器', '雙手鈍器', '弓', '鎖鏈劍', '奇古獸', '魔杖'];
  var kindK = function (b, p) { var k = wpnKind(p); if (!k) return 1; return (b.weakW || []).indexOf(k) >= 0 ? 1.3 : (b.resW || []).indexOf(k) >= 0 ? 0.7 : 1; };
  var eleK = function (r, p, m) {
    var day = curBoss(r), we = wpnEle(p), me = m.e || 'none';
    if (day.eleRule === 'immune') return we !== 'none' && we === me ? 0 : 1;
    if (day.eleRule === 'beat') return we === 'none' || me === 'none' ? 1 : BEAT[we] === me ? 1.5 : BEAT[me] === we ? 0.5 : 1;
    return we === 'none' || me === 'none' ? 1 : BEAT[we] === me ? 1.3 : BEAT[me] === we ? 0.7 : 1;
  };
  var ELE_N = { fire: '火', water: '水', wind: '風', earth: '地', none: '無' };
  
  var counterText = function (b) {
    var t = [];
    if ((b.weakW || []).length) t.push('有利的武器：' + b.weakW.join('、') + '（傷害 ×1.3）');
    if ((b.resW || []).length) t.push('不利的武器：' + b.resW.join('、') + '（傷害 ×0.7）');
    if (b.eleRule === 'immune') t.push('四隻各免疫跟自己相同屬性的武器');
    else if (b.eleRule === 'beat') t.push('武器屬性剋牠的傷害 ×1.5、被牠剋的 ×0.5');
    else if (b.e && b.e !== 'none') t.push(ELE_N[b.e] + '屬性的王：' + ELE_N[Object.keys(BEAT).filter(function (k) { return BEAT[k] === b.e; })[0]] + '屬性武器 ×1.3、' + ELE_N[BEAT[b.e]] + '屬性武器 ×0.7');
    return t.join('；');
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
    if (W.__wbActorLog) { var nm = pet ? '寵物／召喚物' : String(a.name || a._allyName || '?') + '｜' + wpnKind(a) + '｜' + wpnEle(a); W.__wbActorLog[nm] = (W.__wbActorLog[nm] || 0) + 1; }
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
          if (!r.nukeSaid) { r.nukeSaid = 1; sys('<span style="color:#fcd34d">照血量比例扣血的效果，一場只對世界王生效一次。</span>'); }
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
    if (r.mode === 'solo') next = pct < 30 ? '30% → 1 瓶' : pct < 60 ? '60% → 2 瓶' : pct < 100 ? '100% → 3 瓶' : pct < 200 ? '挑戰：200% 再 1 瓶' : pct < 300 ? '挑戰：300% 再 1 瓶' : '全部達成';
    else next = pct < 30 ? '30% → 徽章 2' : pct < 60 ? '60% → 徽章 3' : pct < 100 ? '100% → 徽章 5' : pct < 150 ? '150% → 徽章 8' : pct < 200 ? '200% → 徽章 10' : pct < 300 ? '300% → 魂晶 15' : '全部達成';
    box.innerHTML = '<div style="color:#fcd34d;font-weight:700">⚔️ ' + esc(r.boss) + (seqOf(day) ? '（' + Math.min(seqOf(day).length + 1, (r.phase || 0) + 1) + '／' + (seqOf(day).length + 1) + '）' : '') + (r.mode === 'solo' ? '・單人' : '') + ' <span style="float:right;color:#fde68a">' + mmss(r.until - TN()) + '</span></div>'
      + '<div>已削下 <b style="color:#fde68a">' + big(r.dmg) + '</b></div>'
      + '<div>第 <b style="color:#f472b6">' + ph + '</b>／7 階段' + (hi ? '<span style="float:right;color:#94a3b8">下一階段 ' + big(hi) + '</span>' : '<span style="float:right;color:#f472b6">已擊潰</span>') + '</div>'
      + '<div style="height:6px;background:#1e293b;border-radius:3px;overflow:hidden;margin:3px 0"><i style="display:block;height:100%;width:' + Math.max(0, Math.min(100, bar)).toFixed(1) + '%;background:#f59e0b"></i></div>'
      + '<div>完成 <b>' + pct + '%</b><span style="float:right;color:#94a3b8">' + next + '</span></div>';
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
    if (!RANK_API) return Promise.reject(new Error('單機版沒有排行'));
    var uid0 = rankUid(); if (!uid0) return Promise.reject(new Error('排行暫時無法使用'));
    return fetch(RANK_API + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ uid: uid0, hb: hbId().uid || '', hbt: hbId().token || '' }, extra || {})) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (r.status === 404) throw new Error('排行尚未開通');
        if (!r.ok) { var e = new Error(String(d.error || '').replace(/。+$/, '') || ('連線失敗（' + r.status + '）')); e.status = r.status; throw e; }
        return d;
      });
    }, function () { throw new Error('排行暫時連不上'); });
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
    if (!tier) { rank.rows = null; rank.tier = ''; rank.err = '瘋狂席琳、夢域鏡、次元裂縫的角色才有排行'; if (div && div.isConnected) paint(div, true); return; }   
    if (rank.busy) return; rank.busy = true; rank.tier = tier;
    req('/wb/top', { day: dayKey(), tier: tier }).then(function (d) { rank.rows = d.top || []; rank.mine = d.mine || null; rank.claim = d.claim || null; rank.err = ''; rank.noHb = d.hb === false ? (rank.noHb || true) : false; }).catch(function (e) { rank.rows = null; rank.err = e.message; }).then(function () { rank.busy = false; if (div && div.isConnected) paint(div, true); });
  };
  var claimRank = function (div) {
    if (!rank.claim || rank.busy) return; rank.busy = true;
    req('/wb/claim', { day: rank.claim.day, tier: rank.claim.tier }).then(function (d) { var n = Math.max(0, Math.min(3, Math.floor(Number(d.bags) || 0))); if (n) { give(d.m ? 'afk_wb_bag_m' : 'afk_wb_bag', n); sys('<span class="font-bold text-fuchsia-300">' + esc(rank.claim.day) + ' 的排行第 ' + esc(d.rank) + ' 名，獲得世界王遺物袋子 ×' + n + '。</span>'); try { saveGame(); } catch (e) {} } rank.claim = null; }).catch(function (e) { rank.err = e.message; }).then(function () { rank.busy = false; if (div && div.isConnected) paint(div, true); });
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
            var id = c.m ? 'afk_wb_bag_m' : 'afk_wb_bag', tn = { mad: '瘋狂席琳', dream: '夢域鏡', rift: '次元裂縫' }[x.tier] || x.tier;
            return Promise.resolve(M.putRaw([{ mid: 'wbr-' + x.day + '-' + x.tier, title: '世界王排行：' + x.day + ' 第 ' + c.rank + ' 名', body: x.day + ' 世界王排行（' + tn + '）第 ' + c.rank + ' 名的獎勵。世界王已經關閉，這是最後一次排行結算。', atts: [M.toAtt({ k: id, cnt: bags })] }])).then(function () { n++; });
          }).catch(function () {});
        });
      }, Promise.resolve());
    }).catch(function () {}).then(function () {
      wbMailBusy = false;
      if (n) { try { sys('<span class="font-bold text-fuchsia-300">📬 世界王排行最後結算：' + n + ' 筆獎勵（世界王遺物袋子）已經放進潘朵拉黑市「簽到/信箱 → 系統信箱」。</span>'); saveGame(); } catch (e) {} }
      return n;
    });
  };
  W.__afkWbMail = wbMail;
  var rankHtml = function () {
    var body;
    if (rank.err) body = '<div style="color:#94a3b8;font-size:12.5px;margin-top:4px">' + esc(rank.err) + '。</div>';
    else if (!rank.rows) body = '<div style="color:#94a3b8;font-size:12.5px;margin-top:4px">讀取中……</div>';
    else body = (rank.rows.length ? rank.rows.slice(0, 20).map(function (x, i) { var no = x.gm ? 0 : (x.rank || i + 1); return '<div style="display:flex;gap:8px;margin-top:3px' + (x.gm ? ';opacity:.7' : '') + '"><b style="width:26px;color:' + (x.gm ? '#94a3b8' : no <= 3 ? '#fde68a' : '#94a3b8') + '">' + (x.gm ? 'GM' : no) + '</b><span style="flex:1">' + esc(x.name) + (x.gm ? '<span style="color:#94a3b8;font-size:12px">（不計名次）</span>' : '') + '</span><span>' + big(x.dmg) + '</span></div>'; })    .join('') : '<div style="color:#94a3b8;font-size:12.5px;margin-top:4px">今天還沒有人上榜。</div>')
      + (rank.noHb ? '<div style="margin-top:4px;color:#fca5a5">' + (typeof rank.noHb === 'string' ? esc(rank.noHb) + '。' : '要上排行、領排行獎勵，請先在「介面」設定的「遊戲介面」裡開啟旅人頻道，連上旅人伺服器。') + '</div>' : '')
      + (rank.mine ? '<div style="margin-top:4px;color:#93c5fd">你今天：' + (rank.mine.gm ? 'GM（不計名次、不領排行獎勵）' : '第 ' + esc(rank.mine.rank) + ' 名') + '，' + big(rank.mine.dmg) + '</div>' : '')
      + (rank.claim ? '<div style="margin-top:6px"><button type="button" class="btn" data-wbclaim="1">領取 ' + esc(rank.claim.day) + ' 的排行獎勵</button></div>' : '');
    return '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">今日排行' + (rank.tier ? '・' + TIER_N[rank.tier] : '') + '</b>　每天結算，前 10 名得世界王遺物袋子（第 1 名 3 個、第 2～3 名 2 個、第 4～10 名 1 個；GM 不計名次）' + body + '</div>';
  };

  
  var drink = function (silent, pid) {
    var p = P(), G = W.LineageGrowth, C = W.LineageGrowthCore; if (!p || !G || !C) return '現在不能使用';
    if (p.classicMode) return '經典模式不能使用';
    var g = null; try { g = G.read(p); } catch (e) {}
    if (!g || !g.paragon || !(Number(p.rebirth) >= 1) || !(Number(p.lv) >= 100)) return '一轉 Lv100 開放巔峰之後才能使用';
    if (g.paragon.level >= C.PMAX) return '巔峰等級已經到頂了';
    if (!K.take(pid || POTION, 1)) return '身上沒有巔峰點數藥水';
    g.paragon.level += 1;
    try { G.sync(); } catch (e) {}
    if (silent) return '';   
    try { calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    sys('<span class="font-bold text-yellow-300">你喝下巔峰點數藥水，巔峰等級提升到 ' + g.paragon.level + '。</span>');
    return '';
  };
  DB.items[POTION].noUse = false; DB.items[POTION].eff = 'afk_paragon_potion';
  
  W.__afkBatchMsg = W.__afkBatchMsg || {};
  W.__afkBatchMsg.afk_paragon_potion = function (n) { var lv = 0; try { lv = W.LineageGrowth.read(P()).paragon.level; } catch (e) {} try { calcStats(); } catch (e) {} return '<span class="font-bold text-yellow-300">你喝下巔峰點數藥水 ×' + Number(n).toLocaleString() + '，巔峰等級提升到 ' + lv + '。</span>'; };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uid, _a, batch) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid; }), d = it && DB.items[it.id];
      if (d && d.eff === 'afk_wander_bag') { var wbg = openWBag(); if (wbg) sys('<span class="text-rose-300">' + esc(wbg) + '。</span>'); try { if (typeof closeModal === 'function') closeModal(); } catch (e) {} return; }
      if (d && d.eff === 'afk_wb_box') { var wbx = openBox(it.id); if (wbx) sys('<span class="text-rose-300">' + esc(wbx) + '。</span>'); try { if (typeof closeModal === 'function') closeModal(); } catch (e) {} return; }
      if (d && d.eff === 'afk_paragon_potion') {
        var w = drink(!!batch, it.id);
        if (batch) { if (w) { try { logSys(esc(w)); } catch (e) {} } return; }   
        if (w) sys('<span class="text-rose-300">' + esc(w) + '。</span>');
        
        try { var left = (p.inv || []).find(function (x) { return x && x.uid === uid; }) || (p.inv || []).find(function (x) { return x && x.id === it.id && !x.lock; }); if (left && typeof openModal === 'function') openModal(left, false); else if (typeof closeModal === 'function') closeModal(); } catch (e) {}
        return;
      }
      return oUse.apply(this, arguments);
    };
    Object.keys(oUse).forEach(function (k) { if (!(k in W.useItem)) W.useItem[k] = oUse[k]; });
    try { (0, eval)('useItem = window.useItem'); } catch (e) {}
  }

  
  
  
  L.addItem(COMPASS, { n: '時空羅盤', type: 'misc', c: 'text-cyan-300', img: 'assets/icons/items/品質鑽石.png', noUse: true, noTrade: true, noSell: true, d: '指針已經不動了。世界王已關閉，這個東西沒有用途。' });
  L.addItem(WBAG, { n: '時空材料袋', type: 'misc', c: 'text-cyan-300', img: 'assets/icons/items/品質鑽石.png', noTrade: true, noSell: true, d: '這一版用不到，會保留在存檔裡。' });
  DB.items[WBAG].noUse = false; DB.items[WBAG].eff = 'afk_wander_bag';
  var WBAG_POOL = [[POTION, 1, 30], ['afk_pet_pack', 1, 20], ['afk_wb_box_rift', 1, 15], ['afk_wb_box_dream', 1, 10], ['afk_wb_box_mad', 1, 10], [SOUL, 5, 5], ['afk_soul_shard', 1, 10], ['afk_wbx_break', 1, 3]];
  var openWBag = function () {
    var pool = WBAG_POOL.filter(function (e) { return DB.items[e[0]]; }); if (!pool.length) return '袋子是空的';
    if (!K.take(WBAG, 1)) return '身上沒有時空材料袋';
    var tot = pool.reduce(function (n, e) { return n + e[2]; }, 0), x = Math.random() * tot, pk = pool[pool.length - 1];
    for (var i = 0; i < pool.length; i++) { x -= pool[i][2]; if (x < 0) { pk = pool[i]; break; } }
    give(pk[0], pk[1]);
    sys('<span class="text-cyan-200">打開時空材料袋：' + esc(DB.items[pk[0]].n) + ' ×' + pk[1] + '。</span>');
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
      if (give(pick.id, 1)) { s.wPity = 0; out.push(DB.items[pick.id].n + ' ×1'); sys('<span class="font-bold" style="color:#f0abfc">✨ ' + esc(BOSSES[r.wd].n) + '留下了世界王遺物「' + esc(DB.items[pick.id].n) + '」！</span>'); }
      try { if (pre) W.__afkWbSrc.post(pre, 'w'); } catch (e) {}
    }
    if (Math.random() < WANDER.bagP && give(WBAG, 1)) out.push(DB.items[WBAG].n + ' ×1');
    return out;
  };
  
  var bigMob = function (m) { return !!(m.boss || m._rbBoss || /首領/.test(String(m.n || ''))); };   
  W.__afkWanderDrop = function (m, id, label) {   
    try {
      var p = P(); if (!CLOSED || !m || !p || p.classicMode || m.afkWorldBoss || m.afkWbMinion || m.afkWbRaid || m._wr || (Number(m.lv) || 0) < WANDER.dropLv) return;
      var cur = String(mapState.current || ''); if (cur === MAP || /^afk_(raid|wbraid)/.test(cur) || /^town_/.test(cur)) return;
      var pr = bigMob(m) ? WANDER.dropBossP : WANDER.dropP;
      try { if (typeof W.__afkDropOddsAfter === 'function') W.__afkDropOddsAfter(id, pr); } catch (eO) {}   
      if (Math.random() < pr) { give(id, 1); try { if (!state.ff) sys('<span class="font-bold" style="color:#67e8f9">🧭 ' + esc(m.n) + ' 掉下了' + label + '。</span>'); } catch (e) {} }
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
    light: { tier: 'dream', n: '聖衣點亮', cost: 60, tip: '替一件還在封印型態的聖衣解除封印。不能用來升星，也不能恢復光輝。每週 1 次。' }
  };
  var clothRows = function () { try { return W.AFK_CARD_ASCENSION.catalog.samsara.filter(function (r) { return !r.unique; }); } catch (e) { return []; } };
  var sealedCloth = function () { var p = P(), s = (p && p.cardAscension) || {}; return clothRows().filter(function (r) { return (s.owned || {})[r.id] && (s.sealed || {})[r.id]; }); };
  var special = function (key, arg) {
    var p = P(), s = store(), e = SPECIAL[key]; if (!p || !s || !e) return '沒有這個兌換項目';
    if (!on()) return '世界王還在準備中';
    if ((Number(s.wkBuy['sp_' + key]) || 0) >= 1) return '這週已經換過了';
    if (bHave() < e.cost) return '世界王徽章不夠（需要 ' + e.cost + ' 個）';
    if (key === 'light') { var A2 = W.AFK_CARD_ASCENSION; if (!A2 || !A2.grantClothVoucher) return '聖衣還沒開放'; var r = A2.grantClothVoucher(arg, 'light'); if (!r.ok) return r.msg; sys('<span class="font-bold text-yellow-300">' + esc(r.text || '聖衣解除了封印。') + '</span>'); }
    bTake(e.cost); s.wkBuy['sp_' + key] = 1;
    try { calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (er) {}
    return '';
  };
  var specialHtml = function (tier, s, have) {
    return Object.keys(SPECIAL).filter(function (k) { return tier === 'rift'; }).map(function (k) {
      var e = SPECIAL[k], used = Number(s.wkBuy['sp_' + k]) || 0, no = have < e.cost || used >= 1;
      if (k === 'light') {
        var l = sealedCloth();
        return '<div style="margin-top:6px"><span>' + e.n + '<span style="color:#94a3b8;font-size:12.5px">　' + e.tip + '（已換 ' + used + '）</span></span>'
          + (l.length ? l.map(function (r) { return '<div style="display:flex;align-items:center;gap:8px;margin-top:4px;padding-left:12px"><span style="flex:1">' + esc(r.n) + '（封印型態）</span><button type="button" class="btn" data-wbsp="light:' + esc(r.id) + '"' + (no ? ' disabled style="opacity:.5"' : '') + '>' + e.cost + ' 徽章</button></div>'; }).join('') : '<div style="color:#94a3b8;font-size:12.5px;padding-left:12px">你沒有還在封印型態的聖衣。</div>') + '</div>';
      }
      return '<div style="display:flex;align-items:center;gap:8px;margin-top:6px"><span style="flex:1">' + e.n + '<span style="color:#94a3b8;font-size:12.5px">　' + e.tip + '</span></span><button type="button" class="btn" data-wbsp="' + k + ':"' + (no ? ' disabled style="opacity:.5"' : '') + '>' + e.cost + ' 徽章</button></div>';
    }).join('');
  };
  var shopHtml = function (s) {
    fillShop();
    return ['rift'].map(function (tier) {
      var have = bHave(), rows = (SHOP[tier] || []).filter(function (e) { return DB.items[e.id]; });
      if (!have && !rows.length) return '';
      return '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">' + esc(DB.items[BADGE[tier]].n) + '兌換</b>　身上 ' + have + ' 個'
        + (rows.length ? rows.map(function (e, i) {
          var used = Number(s.wkBuy[e.id]) || 0, lim = e.wk ? '（每週 ' + e.wk + ' 次，已換 ' + used + '）' : '', no = have < e.cost || (e.wk && used >= e.wk);
          return '<div style="display:flex;align-items:center;gap:8px;margin-top:6px">' + K.itemIco(e.id, true) + '<span style="flex:1">' + esc(DB.items[e.id].n) + ' ×' + e.n + '<span style="color:#94a3b8;font-size:12.5px"> ' + lim + '</span></span><button type="button" class="btn" data-wbbuy="' + tier + ':' + SHOP[tier].indexOf(e) + '"' + (no ? ' disabled style="opacity:.5"' : '') + '>' + e.cost + ' 徽章</button></div>';
        }).join('') : '') + specialHtml(tier, s, have) + '</div>';
    }).join('');
  };
  var relicHtml = function () { var R = W.__afkWbRelic; return R && R.html ? R.html() : ''; };   
  var paint = function (div, keep) {
    if (!div) return; K.css();
    var p = P(), s = store();
    if (!on() || !p || !s) { div.innerHTML = '<div class="afk-ax"><p class="ax-lore">「裂口還沒完全張開。等牠探出頭來，我會第一個告訴你。」</p><p style="font-size:15px;color:#fde68a;margin-top:10px">🚧 世界王準備中，敬請期待。</p></div>'; return; }
    if (CLOSED) {
      div.innerHTML = '<div class="afk-ax"><p class="ax-lore">「裂口已經闔上了。牠們留下的東西，我還收。」</p>'
        + '<p style="color:#94a3b8;font-size:12.5px;margin-top:6px">手上的世界王徽章可以在下面兌換；世界王遺物可以繼續用魂晶升級。</p>'
        + shopHtml(s) + relicHtml() + '</div>';
      bindPaint(div);
      return;
    }
    var b = today(), tier = tierOf(p), wn = why('normal'), ws = why('solo');
    var btn = function (mode, label, w) { return '<button type="button" class="btn" data-wb="' + mode + '"' + (w ? ' disabled style="opacity:.5"' : '') + '>' + label + '</button>' + (w ? '<span style="color:#fca5a5;font-size:12.5px;margin-left:8px">' + esc(w) + '</span>' : ''); };
    div.innerHTML = '<div class="afk-ax">'
      + '<p class="ax-lore">「今天從裂口探出身的是' + esc(b.n) + '。牠打不倒，但削下多少力量，我都看在眼裡。」</p>'
      + (M ? '<p style="margin-top:6px;color:#c4b5fd;font-size:13px">第 ' + (M.weekIdx() + 1) + ' 週「' + esc(M.CHAPTER[M.weekIdx()]) + '」：' + esc(M.CH_LORE[M.weekIdx()]) + '</p>' : '')
      + '<p style="margin-top:8px">今天的世界王：<b style="color:#fcd34d">' + esc(b.n) + '</b>' + (b.mult > 1 ? '（獎勵 ×' + b.mult + '）' : '') + '　你的難度：<b>' + (tier ? TIER_N[tier] : '不符資格') + '</b></p>'
      + (function () { var sn1 = sealNote(wbAllies('normal'), '傭兵'); return sn1 ? '<p style="color:#fcd34d;font-size:12.5px">🔒 ' + esc(sn1) + '</p>' : ''; })()
      + (counterText(b) ? '<p style="color:#fcd34d;font-size:12.5px">相剋（每個人照自己手上的武器算）：' + esc(counterText(b)) + '。你現在拿的是' + (wpnKind(p) || '其他武器') + '、' + ELE_N[wpnEle(p)] + '屬性。</p>' : '')
      + (WBS() ? '<p style="color:#f0abfc;font-size:12.5px">一般挑戰' + esc(WBS().stageLine('team')) + '；單人挑戰' + esc(WBS().stageLine('solo')) + '。</p>' : '')
      + '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">一般挑戰</b>　每天一次、5 分鐘<br>'
      + '<span style="color:#94a3b8;font-size:12.5px">進場給徽章 1、30% 給 2、60% 給 3、100% 給 5、150% 給 8、200% 給 10。' + (M ? '另外給' + esc(DB.items[M.soulId(slotNow())].n) + '：進場 1、30% 2、60% 3、100% 5、150% 8、200% 10、300% 15。' : '') + '這週已拿 ' + s.wkBadge + '／' + WK_BADGE + '，身上最多 ' + HOLD_BADGE + ' 個。</span><div style="margin-top:6px">' + btn('normal', '進場', wn) + '</div></div>'
      + '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">單人挑戰</b>　每天另外一次、5 分鐘<br>'
      + '<span style="color:#94a3b8;font-size:12.5px">只有你自己上場，寵物和召喚物可以帶。單人拿到的藥水、寵物材料包是綁定版（不能存倉庫、不能交易）。獎勵是巔峰點數藥水：30% 給 1 瓶、60% 給 2 瓶、100% 給 3 瓶（這週已拿 ' + s.wkPotion + '／' + WK_POTION + '）。打滿 100% 後開啟挑戰：累計 250% 再 1 瓶、300% 再 1 瓶，不算在每週上限內。' + (M ? '另外給綁定的' + esc(DB.items[M.soulId(slotNow())].n) + '：30% 1、100% 3、200% 5、300% 8。' : '') + '</span><div style="margin-top:6px">' + btn('solo', '單人進場', ws) + '</div></div>'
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
      if (b2 && !b2.disabled) { var a2 = b2.getAttribute('data-wbbuy').split(':'), w2 = buy(a2[0], Number(a2[1])); if (w2) sys('<span class="text-rose-300">' + esc(w2) + '。</span>'); paint(div, true); return; }
      var b4 = e.target.closest && e.target.closest('[data-wbsp]');
      if (b4 && !b4.disabled) { var a4 = b4.getAttribute('data-wbsp').split(':'), w4 = special(a4[0], a4[1]); if (w4) sys('<span class="text-rose-300">' + esc(w4) + '。</span>'); paint(div, true); return; }
      var b5 = e.target.closest && e.target.closest('[data-wbr]');
      if (b5 && !b5.disabled && W.__afkWbRelic && W.__afkWbRelic.click) { var w5 = W.__afkWbRelic.click(b5); if (w5) sys('<span class="text-rose-300">' + esc(w5) + '。</span>'); paint(div, true); return; }
      var b3 = e.target.closest && e.target.closest('[data-wbup]');
      if (b3 && !b3.disabled && W.__afkWbRelic) { var w3 = W.__afkWbRelic.upgrade(b3.getAttribute('data-wbup')); if (w3) sys('<span class="text-rose-300">' + esc(w3) + '。</span>'); paint(div, true); return; }
      var t = e.target.closest && e.target.closest('[data-wb]'); if (!t || t.disabled) return; var tv = t.getAttribute('data-wb');
      enter(tv);
    };
  };
  
  K.hookNpc(NPC_ID, NPC_N, '世界王', paint);
  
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
  try { console.log('[AFK-worldboss] 已啟用：世界王（奇岩 時空觀測者 諾恩；目前只開給測試裝置）'); } catch (e) {}
})();
