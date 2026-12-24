

(function () {
  'use strict';
  var W = window, L = W.__afkLore, K = W.__afkNpcKit, T = W.AFK_TOGGLES;
  if (!L || !K || typeof DB === 'undefined') return;
  if (T && T.register) T.register({ id: 'wbraid', name: '多人討伐', group: '遊戲內容', desc: '三隊討伐。' });
  var on = function () { return !T || T.enabled('wbraid'); };
  var MAP = 'afk_wbraid', MAP_N = '遠征的戰場', TOWN = 'town_giran', NPC_ID = 'afk_npc_wbraid', NPC_N = '遠征隊長 蕾娜';
  var BOSS = 'afk_wbraid_boss', REAL_HP = 2e13, WK_POINT = 300, WK_RUNS = 2;
  var POINT = 'afk_raid_point', TICKET = 'afk_relic_ticket', SHARD = 'afk_soul_shard', SOUL = 'afk_wb_soul';
  var RAIDS = {
    giant: { n: '巨人的遺跡', need: '隊長一轉以上', ok: function (p) { return Number(p.rebirth) >= 1; }, ms: 5 * 60000, cap: 2000000e8, bosses: [['遺跡的巨人王', ['巨人', '巴風特']]], loot: [['afk_void_stone', 2], ['afk_guard_dimcrystal', 30]], lootN: '破空石、次元結晶（戒）' },
    twin: { n: '雙王之間', need: '隊長二轉以上', ok: function (p) { return Number(p.rebirth) >= 2; }, ms: 5 * 60000, cap: 2000000e8, bosses: [['白之王', ['死亡騎士', '巴風特']], ['黑之王', ['巴風特']]], loot: [[SHARD, 10]], lootN: '之魂碎片' },
    sky: { n: '天空的裂口', need: '隊長已進入次元裂縫', ok: function () { try { return !!(W.__afkDimRift && W.__afkDimRift.on()); } catch (e) { return false; } }, ms: 5 * 60000, cap: 2000000e8, bosses: [['裂口的守望者', ['安塔瑞斯', '巴風特']]], loot: [['afk_rd_thread', 3], ['afk_dim_xcrystal', 1]], lootN: '天空的縫線、異化次元結晶' }
  };
  
  var MM = W.__afkWbMonth || null, BREAK = 'afk_wbx_break';
  var okR1 = function (p) { return Number(p.rebirth) >= 1; }, okR2 = function (p) { return Number(p.rebirth) >= 2; }, okRift = function () { try { return !!(W.__afkDimRift && W.__afkDimRift.on()); } catch (e) { return false; } };
  var NEED = { 1: ['隊長二轉以上', okR2], 2: ['隊長已進入次元裂縫', okRift], 3: ['隊長一轉以上', okR1], 0: ['隊長二轉以上', okR2] };
  var LOOT = { twin: [[SHARD, 10]], sky: [['afk_rd_thread', 3], ['afk_dim_xcrystal', 1]], giant: [['afk_void_stone', 2], ['afk_guard_dimcrystal', 30]], brk: [[BREAK, 2]] };
  var LOOT_N = { twin: '之魂碎片', sky: '天空的縫線、異化次元結晶', giant: '破空石、次元結晶（戒）', brk: '破咒石' };
  var addRaid = function (id, wk, slot, n, bosses, mat, mech, tip) {   
    if (RAIDS[id]) { RAIDS[id].wk = wk; RAIDS[id].slot = slot; RAIDS[id].mat = mat; RAIDS[id].mech = mech; RAIDS[id].tip = tip; return; }
    RAIDS[id] = { n: n, need: NEED[slot][0], ok: NEED[slot][1], ms: 5 * 60000, cap: 2000000e8, bosses: bosses, loot: LOOT[mat], lootN: LOOT_N[mat], wk: wk, slot: slot, mat: mat, mech: mech, tip: tip };
  };
  var TIP_W = '弱點每 2 分鐘露出、藏起一次：露出時傷害 ×2，藏起時 ×0.5。', TIP_T = '兩隻王被削下的量相差太多會狂暴，要平均地打。';
  addRaid('twin', 0, 1, '', null, 'twin', 'twin', TIP_T);
  addRaid('dragon', 0, 2, '被侵蝕的龍谷', [['被侵蝕的古老飛龍', ['龍之谷的古老飛龍', '飛龍', '巴風特']], ['被侵蝕的黑鱗幼龍', ['黑鱗的幼龍', '飛龍', '巴風特']]], 'sky', 'twin', TIP_T);
  addRaid('giant', 0, 3, '', null, 'giant', 'weak', TIP_W);
  addRaid('crypt', 1, 1, '亞丁地底的密室', [['反王的近衛隊長', ['黑騎士隊長', '巴風特']], ['叛亂的黑暗長老', ['叛亂的黑暗長老', '巴風特']]], 'twin', 'twin', TIP_T);
  addRaid('mirror', 1, 2, '象牙塔的鏡門', [['鏡中的哈汀', ['大魔法師 哈汀', '巴風特']], ['大魔法師 歐林', ['大魔法師 歐林', '巴風特']]], 'sky', 'twin', TIP_T);
  addRaid('altar', 1, 3, '拉斯塔巴德的祭壇', [['法令軍王蕾雅', ['法令軍王蕾雅', '巴風特']], ['冥法軍王海露拜', ['冥法軍王海露拜', '巴風特']]], 'giant', 'twin', TIP_T);
  addRaid('thebes', 2, 1, '底比斯的沙之神殿', [['底比斯 賀洛斯', ['底比斯 賀洛斯', '巴風特']], ['沙暴的獅身人面', ['沙暴的獅身人面', '巴風特']]], 'twin', 'twin', TIP_T);
  addRaid('tikal', 2, 2, '提卡爾的羽蛇祭壇', [['羽蛇的祭司 庫庫', ['羽蛇的祭司 庫庫', '巴風特']], ['提卡爾的雌蛇', ['提卡爾杰弗雷庫(雌)', '巴風特']]], 'sky', 'twin', TIP_T);
  addRaid('yokai', 2, 3, '日出之國的百鬼夜行', [['白面金毛九尾狐・玉藻', ['白面金毛九尾狐・玉藻', '巴風特']], ['無名的落武者', ['無名的落武者', '巴風特']]], 'giant', 'twin', TIP_T);
  addRaid('bayun', 3, 1, '拜溫之塔', [['背誓的銀騎士 歐德', ['背誓的銀騎士 歐德', '巴風特']], ['搜尋之光', ['搜尋之光', '巴風特']]], 'twin', 'twin', TIP_T);
  addRaid('sky', 3, 2, '', null, 'sky', '', '');
  addRaid('roots', 3, 3, '世界之樹的根脈', [['墮落的樹妖 黛菈', ['墮落的樹妖 黛菈', '巴風特']], ['島嶼的老樹精 哥倫', ['島嶼的老樹精 哥倫', '巴風特']]], 'giant', 'twin', TIP_T);
  ['異界的阿納金', '腐化的阿納金', '時空的阿納金', '破碎地獄的阿納金'].forEach(function (nm, wk) { addRaid('anakin' + wk, wk, 0, nm, [[nm, ['墮光天使 阿納金', '巴風特']]], 'brk', 'weak', TIP_W); });
  
  
  var POINTER = 'afk_wander_pointer', PT_NEED = 5, PT_MS = 10 * 60000, CLOSED = !!W.__afkOnlineClosed;
  L.addItem(POINTER, { n: '時空指針', type: 'misc', c: 'text-sky-300', img: 'assets/icons/items/品質鑽石.png', noUse: true, noTrade: true, noSell: true, d: '這一版用不到，會保留在存檔裡。' });
  var ptHave = function () { return K.have(POINTER) || 0; };
  var RDAYS = { 1: [1, 4], 2: [2, 5], 3: [3, 6], 0: [0] }, RDAY_N = { 1: '週一、週四', 2: '週二、週五', 3: '週三、週六', 0: '週日' };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = K.esc, sys = L.sys;
  var fmt = function (n) { return Math.floor(Number(n) || 0).toLocaleString(); };
  var cm = function (x) { try { return x.toLocaleString('en-US', { maximumFractionDigits: 2 }); } catch (e) { return String(x); } };
  var big = function (n) { n = Number(n) || 0; return n >= 1e16 ? cm(Math.floor(n / 1e14) / 100) + ' 京' : n >= 1e12 ? cm(Math.floor(n / 1e10) / 100) + ' 兆' : n >= 1e8 ? cm(Math.floor(n / 1e6) / 100) + ' 億' : n >= 1e4 ? cm(Math.floor(n / 100) / 100) + ' 萬' : fmt(n); };
  var mmss = function (ms) { var s = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s / 60); s %= 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; };
  var tw = function () { return new Date(Date.now() + 8 * 3600000); };
  var TN = function () { try { var s0 = P() && P().afkWbRaid, r = s0 && s0.run; if (r && !r.done && r.start) return r.start + (r.ticks || 0) * 100; } catch (e) {} return Date.now(); };
  var weekKey = function () { var d = tw(), wd = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - wd); return d.toISOString().slice(0, 10); };
  var FREE = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && !(function () { try { return sessionStorage.getItem('wbRaidLiveTest'); } catch (e) { return null; } })();   
  var wkNow = function () { return MM ? MM.weekIdx() : 0; };
  var openDay = function (id) { if (FREE || (W.__giranTester && /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && W.__wbRaidAnyDay)) return true; var c = RAIDS[id]; if (!c) return false; var d = MM ? MM.wdOf() : tw().getUTCDay(); return c.wk === wkNow() && (RDAYS[c.slot] || []).indexOf(d) >= 0; };
  var dayN = function (id) { var c = RAIDS[id]; return c ? '第 ' + (c.wk + 1) + ' 週的' + RDAY_N[c.slot] : ''; };   

  L.addItem(POINT, { n: '討伐點數', type: 'misc', c: 'text-amber-300', img: 'assets/icons/items/品質鑽石.png', noUse: true, d: '這一版用不到，會保留在存檔裡。' });
  L.addItem(TICKET, { n: '遺物自選卷', type: 'misc', c: 'text-yellow-300', img: 'assets/icons/items/品質鑽石.png', noUse: true, d: '這一版用不到，會保留在存檔裡。' });
  L.addItem(SHARD, { n: '之魂碎片', type: 'misc', c: 'text-sky-300', img: 'assets/icons/items/品質鑽石.png', noUse: true, d: '雙王之間散落的魂之碎片，之魂進階的材料。' });

  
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
  var RAID_ART = { '遺跡的巨人王': 1, '白之王': 1, '黑之王': 1, '裂口的守望者': 1,
    
    '異界的阿納金': '討伐_異界的阿納金', '腐化的阿納金': '討伐_腐化的阿納金', '時空的阿納金': '討伐_時空的阿納金', '破碎地獄的阿納金': '討伐_破碎地獄的阿納金' };
  var defineBosses = function (cfg) {
    cfg.bosses.forEach(function (b, i) {
      var id = i ? BOSS + '_' + i : BOSS, pk = protoByNames(b[1]), base = pk ? JSON.parse(JSON.stringify(DB.mobs[pk])) : {};
      Object.keys(base).forEach(function (k) { if (/^(n|afkTtmi|hard|img|transformTo|regenHp|regenFix|regenEvery)$/.test(k) || /drop|loot|item/i.test(k)) delete base[k]; });
      DB.mobs[id] = Object.assign(base, { n: b[0], boss: true, s: 'L', e: 'none', lv: 100, hp: REAL_HP, ac: -90, mr: 120, exp: 0, goldMin: 0, goldMax: 0, noGold: true, beh: '主動', afkWbRaid: true });
      if (pk && DB.mobs[pk].img) DB.mobs[id].img = DB.mobs[pk].img;
      try { L.aliasAnim(b[0], pk ? DB.mobs[pk].n : b[1][0]); } catch (e) {}
      
      var af = RAID_ART[b[0]] === 1 ? b[0] : RAID_ART[b[0]];
      if (af) { try { if (typeof MOB_ANIM_8DIR !== 'undefined') { MOB_ANIM_8DIR.add(b[0]); MOB_ANIM_8DIR.add(af); } try { if (typeof MOB_ANIM_NAMES !== 'undefined') { MOB_ANIM_NAMES.add(b[0]); MOB_ANIM_NAMES.add(af); } } catch (e1) {} if (typeof MOB_ANIM_ALIAS !== 'undefined') { if (af === b[0]) delete MOB_ANIM_ALIAS[b[0]]; else MOB_ANIM_ALIAS[b[0]] = af; } DB.mobs[id].img = 'assets/anim/' + af + '/d5/idle_0.png'; } catch (e) {} }
      ownLook(b[0], !!RAID_ART[b[0]]);
      try { if (af && W.__afkWorldBoss && W.__afkWorldBoss.regArt) W.__afkWorldBoss.regArt(af); if (af && W.__afkArtBig) W.__afkArtBig.set(b[0], (b[0] === '遺跡的巨人王' || /^討伐_/.test(af)) ? 'afk-art-huge' : 'afk-art-big'); } catch (e2) {}
    });
  };
  (function () {
    defineBosses(RAIDS.giant);
    DB.maps[MAP] = [BOSS];
    try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
    try { SPECIAL_AREA_BG[MAP] = 'world/art/wb/scene/expedition_battlefield.jpg'; } catch (e) {}
    try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = MAP_N; } catch (e) {}
    try { if (typeof MAP_DESC !== 'undefined') MAP_DESC[MAP] = '遠征隊輪番上陣的戰場。王不會倒下，只能在時間內盡量削下牠的力量。'; } catch (e) {}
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
    sys('<span class="font-bold" style="color:#f472b6">⚔️ 照你這隊的進度，' + esc(RAIDS[r.id].n) + '的王進入第 ' + ph + ' 階段（三隊都這樣打＝完成 ' + S.phasePct(ph) + '%）！攻擊 +' + Math.round((a1 - 1) * 100) + '%、出手更快。</span>');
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
      if (sN) t.push('你身上有 ' + sN + ' 件封印的裝備' + (inf && inf.out ? '（造成傷害 −' + Math.round(inf.out * 100) + '%、受到傷害 +' + Math.round(inf.inn * 100) + '%）' : ''));
      if (sA) t.push(what + '身上共有 ' + sA + ' 件封印的裝備（各自打折）');
      return t.join('，') + '。可以照常挑戰，只是傷害會減少；卸下或等封印解除就恢復。';
    } catch (e) { return ''; }
  };
  var why = function (id) {
    var p = P(), s = store(), cfg = RAIDS[id]; if (!p || !s || !cfg) return '沒有角色';
    if (!on()) return '多人副本目前關閉中';
    if (CLOSED) {   
      if (p.classicMode) return '經典模式沒有討伐副本';
      if (p.dead) return '倒下的時候不能出發';
      if (run() || (W.__afkWorldBoss && W.__afkWorldBoss.run())) return '上一場還沒結束';
      try { if (typeof currentRoleMercenaryEmployer === 'function' && currentRoleMercenaryEmployer()) return '受僱當傭兵的時候不能出發，先解散傭兵契約'; } catch (e) {}
      if (ffBusy()) return '離線掛機還在結算，等它跑完再來';
      if (!cfg.ok(p)) return '需要' + cfg.need;
      if (ptHave() < PT_NEED) return '時空指針不夠（需要 ' + PT_NEED + ' 個，身上 ' + ptHave() + ' 個）';
      return '';
    }
    if (p.classicMode) return '經典模式沒有多人副本';
    
    if (p.dead) return '倒下的時候不能出發';
    if (run() || (W.__afkWorldBoss && W.__afkWorldBoss.run())) return '上一場還沒結束';
    try { if (typeof currentRoleMercenaryEmployer === 'function' && currentRoleMercenaryEmployer()) return '受僱當傭兵的時候不能出發，先解散傭兵契約'; } catch (e) {}
    if (ffBusy()) return '離線掛機還在結算，等它跑完再來';
    if (!openDay(id)) return '只在' + dayN(id) + '開放';
    if (!cfg.ok(p)) return '需要' + cfg.need;
    if (teams()[0].length < TEAM_MATES) return '要帶 ' + TEAM_MATES + ' 名傭兵才能出發，隊伍裡的傭兵不夠';   
    if (!FREE && s.dayRun === dayKey()) return '今天已經出戰過了，結果在 0:00 截止後公布';
    return '';
  };
  var enter = function (id) {
    regPlate();
    var p = P(), s = store(), w = why(id), cfg = RAIDS[id]; if (w) { sys('<span class="text-rose-300">' + esc(w) + '。</span>'); return false; }
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    try { if (typeof closeTownFloatWindow === 'function') closeTownFloatWindow(); } catch (e) {}
    var tm = teams();
    try { var sn0 = sealNote(tm[0] || [], '出戰的傭兵'); if (sn0) sys('<span class="text-amber-300">🔒 ' + esc(sn0) + '</span>'); } catch (eSN) {}
    if (CLOSED) { if (!K.take(POINTER, PT_NEED)) { sys('<span class="text-rose-300">時空指針不夠。</span>'); return false; } }
    else { s.runs[id] = (Number(s.runs[id]) || 0) + 1; s.dayRun = dayKey(); }
    var wst = W.__afkWbStage ? W.__afkWbStage.get('raid') : 1;   
    s.run = { stage: wst, hpm: W.__afkWbStage ? (W.__afkWbStage.kOf ? W.__afkWbStage.kOf('raid') : W.__afkWbStage.hp('raid', wst)) : 1, sup: 1,     id: id, start: Date.now(), until: Date.now() + (CLOSED ? PT_MS : cfg.ms), team: 0, teamAt: Date.now(), teamKeys: tm.map(function (t) { return t.map(keyOf); }), teamNames: tm.map(function (t) { return t.map(function (a) { return String(a.name || a._allyName || '夥伴'); }); }), score: 0, raw: 0, part: [0, 0], last: [0, 0], weak: 0, weakAt: Date.now(), done: false };
    mapState.current = MAP; p.lastBattleMap = MAP; mapState.forceBoss = false;
    placeBosses();
    try { raidStow(); } catch (eS) {}
    if (CLOSED) sys('<span class="font-bold" style="color:#93c5fd">🧭 時空指針找到了「' + esc(cfg.n) + '」！' + ((s.run.teamNames[0] || []).length ? '你和 ' + esc(s.run.teamNames[0].join('、')) + ' 上場' : '你一個人上場') + '，打 10 分鐘，結束馬上結算。</span>');
    else sys('<span class="font-bold" style="color:#93c5fd">⚔️ 遠征開始：' + esc(cfg.n) + '。你和 ' + ((s.run.teamNames[0] || []).join('、') || '（沒有傭兵）') + ' 上場，打 5 分鐘；另外兩隊由其他玩家出戰，0:00 截止後合計。</span>');
    try { if (typeof _vfxClearAll === 'function') _vfxClearAll(); } catch (e) {}
    try { calcStats(); } catch (e) {}
    showBattle(); hud();
    return true;
  };
  var pointerGo = function () {
    var p = P(); if (!p) return false;
    var ok = Object.keys(RAIDS).filter(function (id) { var c = RAIDS[id]; return c && c.bosses && c.ok(p); });
    if (!ok.length) { sys('<span class="text-rose-300">目前沒有你符合條件的討伐副本（至少要一轉）。</span>'); return false; }
    return enter(ok[Math.floor(Math.random() * ok.length)]);
  };
  var nextTeam = function (reason) {
    var r = run(); if (!r) return false;
    if (r.team + 1 >= r.teamKeys.length) return false;
    r.team++; r.teamAt = TN();
    sys('<span class="font-bold" style="color:#93c5fd">⚔️ ' + (reason === 'down' ? '這一隊的夥伴都倒下了，' : reason === 'time' ? '這一隊的時間到了，' : reason === 'weak' ? '跟著弱點，' : '') + '換第 ' + (r.team + 1) + ' 隊上場（你、' + esc(r.teamNames[r.team].join('、')) + '）。</span>');
    hud(); return true;
  };
  var give = function (id, n) { if (!(n > 0) || !DB.items[id]) return 0; try { gainItem(id, n, true, true); return n; } catch (e) { console.warn('[AFK-wbraid] 發獎', e); return 0; } };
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
      .then(function (r) { return r.json(); }).then(function (j) { e.sent = j && j.ok ? 1 : 0; if (!e.sent && j && /鎖定/.test(j.error || '')) { e.locked = 1; e.sent = 1; e.ready = 1; } if (e.sent) { try { saveGame(); } catch (x) {} } }).catch(function () { e.sent = 0; });   
  };
  var asking = false;
  var resolve = function () {
    var s = store(); if (FREE || asking || !s || !Array.isArray(s.pend)) return;
    var today = dayKey();
    s.pend.forEach(function (e) { if (e.day === today && !e.sent) submit(e); });
    if (W.__afkOnlineClosed) { s.pend.forEach(function (x) { if (x.day !== '測試') x.ready = 1; }); return; }
    var e = s.pend.filter(function (x) { return x.day !== '測試' && x.day < today && !x.ready; })[0]; if (!e) return;
    if (!e.sent || Date.now() - e.at > 3 * 86400000 || !uidOf()) { e.ready = 1; return; }   
    asking = true;
    fetch(API + '/raid/result?uid=' + uidOf() + '&day=' + e.day).then(function (r) { return r.json(); }).then(function (j) {
      asking = false;
      if (j && j.ok && Array.isArray(j.teams) && j.teams.length === 3) { e.top = j.top || null; e.teams = j.teams.map(function (t) { return { n: String(t.n || '隊伍').slice(0, 24), d: Math.max(0, Math.min(SUBMIT_MAX * hpmOf(e), Number(t.d) || 0)), me: !!t.me, npc: !!t.npc }; }); e.ready = 1; }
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
    var ent = { id: r.id, day: (FREE || CLOSED) ? '測試' : dayKey(), dmg: dmg, raw: Math.floor(r.score) || 0, at: Date.now(), stage: r.stage || 1, hpm: r.hpm || 1 };
    s.pend.push(ent); submit(ent);
    try { if (W.__afkSunExp) W.__afkSunExp('raid'); } catch (e) {}   
    sys('<span class="font-bold" style="color:#93c5fd">⚔️ ' + (CLOSED ? '時空指針討伐結束' : '遠征結束') + '（' + (reason === 'time' ? '時間到' : reason === 'dead' ? '你倒下了' : reason === 'ff' ? '離線結算中斷了這一場' : '離開戰場') + '）：' + esc(cfg.n) + '，你的隊伍打出 ' + big(dmg) + '，已送出。' + (CLOSED ? '馬上結算。' : FREE ? '（測試版：馬上結算）' : '0:00 截止後可以看結果、領獎勵。') + '</span>');
    if (here()) { try { if (p && !p.dead) { setMapSelectors(TOWN); changeMap(true); } } catch (e) {} }
    try { calcStats(); } catch (e) {}
    hud(); try { saveGame(); } catch (e) {}
    if (FREE || CLOSED) setTimeout(settle, 600);
  };
  
  var settle = function () {
    var p = P(), s = store(); if (!p || !s || !Array.isArray(s.pend) || !s.pend.length || run()) return 0;
    var today = dayKey(), keep = [], done = 0;
    s.pend.forEach(function (e) {
      if (e.day !== '測試' && (e.day >= today || !e.ready)) { keep.push(e); return; }
      var cfg = RAIDS[e.id]; if (!cfg) return;
      var teamsDmg = Array.isArray(e.teams) && e.teams.length === 3 ? e.teams : [{ n: '你的隊伍', d: e.dmg, me: true }, { n: '傭兵團（補位）', d: Math.floor(e.dmg * NPC_K), npc: true }, { n: '傭兵團（補位）', d: Math.floor(e.dmg * NPC_K), npc: true }];
      var total = teamsDmg.reduce(function (a, t) { return a + (Number(t.d) || 0); }, 0), pctRaw = (total - (Number(e.dmg) || 0) + Math.max(Number(e.dmg) || 0, Number(e.raw) || 0)) / (TOTAL_CAP * hpmOf(e)) * 100, phE = ST() && ST().phaseOf ? ST().phaseOf(total, TOTAL_CAP * hpmOf(e)) : 1, pct = ST() && ST().phasePct ? ST().phasePct(phE) : Math.min(300, total / (TOTAL_CAP * hpmOf(e)) * 100), out = [];       
      
      var cleanN = function (x) { return String(x || '').replace(/[<>&"'\u0000-\u001f]/g, '').trim().slice(0, 16) || '旅人'; };
      var notTop = !!(e.top && !(cleanN(e.top.name) === cleanN((P() || {}).name) && (Number(e.dmg) || 0) >= (Number(e.top.dmg) || 0)));
      if (e.locked) {   
        s.last = { id: e.id, day: e.day, pct: 0, teams: teamsDmg, reward: '帳號已被管理員鎖定，不發獎勵' };
        sys('<span class="text-red-400 font-bold">⚔️ 多人討伐結算：' + esc(cfg.n) + '　帳號已被管理員鎖定，不發獎勵。</span>');
        done++; return;
      }
      if (notTop) {
        out.push('這個帳號今天由「' + cleanN(e.top.name) + '」的隊伍代表（傷害最高），這隻角色不發獎勵');
        s.last = { id: e.id, day: e.day, pct: Math.floor(pct * 10) / 10, teams: teamsDmg, reward: out.join('；') };
        sys('<span class="font-bold" style="color:#93c5fd">⚔️ 多人討伐結算：' + esc(cfg.n) + '　' + esc(out[0]) + '。</span>');
        done++; return;
      }
      var pts = pct >= 200 ? 50 : pct >= 150 ? 38 : pct >= 100 ? 25 : pct >= 60 ? 15 : pct >= 30 ? 8 : 0, got = Math.min(pts, Math.max(0, WK_POINT - s.wkPoint));
      s.wkPoint += got;
      if (give(POINT, got)) out.push('討伐點數 ' + got);
      if (pts > got) out.push('這週的討伐點數已達上限 ' + WK_POINT);
      if (pct >= 100) cfg.loot.forEach(function (l) { var n = Math.round(l[1] * (pct >= 200 ? 2 : pct >= 150 ? 1.5 : 1)); if (give(l[0], n)) out.push(DB.items[l[0]].n + ' ×' + n); });
      try { if (W.__afkWbStage) out = out.concat(W.__afkWbStage.stageRewards(e.stage || 1, pct)); } catch (eS) {}   
      var sc = myScore(Number(e.dmg) || 0, teamsDmg), mm = myMats(e.id, sc, e.stage);
      mm.forEach(function (x) { if (give(x[0], x[1])) out.push('個人 ' + DB.items[x[0]].n + ' ×' + x[1]); });
      try { if (MM && sc >= 5) { var sid = MM.soulId(MM.randSoul(cfg.wk || 0)), sn = Math.max(1, Math.round(2 * (W.__afkWbStage ? W.__afkWbStage.matMul(e.stage || 1) : 1))); if (give(sid, sn)) out.push('個人 ' + DB.items[sid].n + ' ×' + sn); } } catch (eM) {}   
      if (e.day !== '測試') try { if (W.__afkWbStage && pctRaw > 0) W.__afkWbStage.report('raid', pctRaw, e.stage || 1, hpmOf(e)); } catch (eR) {}
      s.last = { id: e.id, day: e.day, pct: Math.floor(pct * 10) / 10, ph: phE, teams: teamsDmg, reward: out.join('；') };
      sys('<span class="font-bold" style="color:#93c5fd">⚔️ ' + (CLOSED ? '時空指針結算' : '多人討伐結算') + '：' + esc(cfg.n) + '　' + teamsDmg.map(function (t) { return esc(t.n) + ' ' + big(t.d); }).join('、') + '　合計打到第 ' + phE + ' 階段，完成 ' + s.last.pct + '%。' + (out.length ? '獲得：' + esc(out.join('；')) + '。' : '沒有達到 30%，這次沒有獎勵。') + '</span>');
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
          if (!r.nukeSaid) { r.nukeSaid = 1; sys('<span style="color:#93c5fd">照血量比例扣血的效果，一場遠征只生效一次。</span>'); }
        }
      }
      add[i] += Math.min(d, cfg.cap * (r.hpm || 1) * 0.05);
    });
    var mult = 1;
    if (cfg.mech === 'weak') {
      if (now - r.weakAt >= 120000) { r.weakAt = now; r.weak = r.weak ? 0 : 1; castAnim(); sys('<span style="color:#93c5fd">' + (r.weak ? esc(cfg.bosses[0][0]) + '把弱點藏起來了（傷害 ×0.5）。' : esc(cfg.bosses[0][0]) + '的弱點露出來了（傷害 ×2）。') + '</span>'); }
      mult = r.weak ? 0.5 : 2;
    }
    r.part[0] += add[0]; r.part[1] += add[1]; r.raw += add[0] + add[1]; r.score += (add[0] + add[1]) * mult * (r.sup || 1);
    try { phUpR(r); } catch (eP) {}
    if (cfg.mech === 'twin' && cfg.bosses.length === 2) {
      var gap = Math.abs(r.part[0] - r.part[1]) > cfg.cap * (r.hpm || 1) * 0.10;
      if (gap && !r.rage) { r.rage = 1; castAnim(); bs.forEach(function (m) { if (Array.isArray(m.dmg)) m.dmg = [m.dmg[0], m.dmg[1] * 2]; }); sys('<span class="text-rose-300 font-bold">兩隻王的差距太大，牠們狂暴了！把落後的那一隻追上來。</span>'); }
      else if (!gap && r.rage) { r.rage = 0; bs.forEach(function (m) { if (Array.isArray(m.dmg)) m.dmg = [m.dmg[0], Math.max(2, Math.round(m.dmg[1] / 2))]; }); sys('<span style="color:#93c5fd">兩隻王的差距拉平了，狂暴平息。</span>'); }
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
      box.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-wrnext]')) { if (!nextTeam('manual')) sys('<span class="text-rose-300">已經是最後一隊了。</span>'); } });
    }
    var nar = bv.clientWidth < 420; box.style.left = nar ? '8px' : 'auto'; box.style.right = nar ? 'auto' : '8px'; box.style.fontSize = nar ? '11.5px' : '13px'; box.style.padding = nar ? '5px 7px' : '8px 10px'; box.style.minWidth = nar ? '150px' : '200px';
    var cfg = RAIDS[r.id], pct = r.score / cfg.cap * 100, extra = '';
    if (cfg.mech === 'weak') extra = '<div style="color:' + (!r.weak ? '#86efac' : '#fca5a5') + '">' + (!r.weak ? '弱點露出（傷害 ×2）' : '弱點藏起（傷害 ×0.5）') + '　' + mmss(120000 - (TN() - r.weakAt)) + ' 後變化</div>';
    if (cfg.mech === 'twin' && cfg.bosses.length === 2) extra = '<div>' + esc(cfg.bosses[0][0]) + ' ' + big(r.part[0]) + '　' + esc(cfg.bosses[1][0]) + ' ' + big(r.part[1]) + (r.rage ? '　<b style="color:#f87171">狂暴中</b>' : '') + '</div>';
    box.innerHTML = '<div style="color:#93c5fd;font-weight:700">⚔️ ' + esc(cfg.n) + ' <span style="float:right;color:#fde68a">' + mmss(r.until - TN()) + '</span></div>'
      + extra + '<div>你的隊伍已打出 <b style="color:#fde68a">' + big(r.score) + '</b></div>'
      + (function () { var S = ST(); if (!S || !S.nextAt) return ''; var ph = phR(r), hi = S.nextAt(ph, p4Of(r)); return '<div>王的階段 <b style="color:#f472b6">' + ph + '</b>／7' + (hi ? '<span style="float:right;color:#94a3b8">下一階段：這隊 ' + big(hi / 3) + '</span>' : '') + '</div>'; })();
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
    var e = SHOP[i], d = e && DB.items[e.id]; if (!e || !d || (e.p3 && !p3on())) return '沒有這個兌換項目';
    if (!on()) return '多人副本還在準備中';
    if (!K.take(POINT, e.cost)) return '討伐點數不夠（需要 ' + e.cost + '）';
    give(e.id, e.n); sys('<span class="text-amber-200">用 ' + e.cost + ' 點討伐點數換到了 ' + esc(d.n) + ' ×' + e.n + '。</span>'); try { saveGame(); } catch (er) {}
    return '';
  };
  
  var dayNum = function () { return Math.floor((Date.now() + 8 * 3600000) / 86400000); };
  var clothRows = function () { try { return W.AFK_CARD_ASCENSION.catalog.samsara.filter(function (r) { return !r.unique; }); } catch (e) { return []; } };
  var missingCloth = function () { var p = P(), o = (p && p.cardAscension && p.cardAscension.owned) || {}; return clothRows().filter(function (r) { return !o[r.id]; }); };
  var zodiacAgain = function () {
    var p = P(), s = store(); if (!p || !s) return '沒有角色';
    if (!on()) return '多人副本還在準備中';
    if (s.wkZodiac) return '這週已經換過了';
    if (!W.__afkZodiac) return '黃道十二宮還沒開放';
    if (!(p.afkZodiac && p.afkZodiac.day === dayNum())) return '今天還沒有挑戰過黃道十二宮，不需要重置';
    try { if (W.__afkZodiac.run && W.__afkZodiac.run()) return '還在黃道十二宮裡'; } catch (e) {}
    if (!K.take(POINT, 100)) return '討伐點數不夠（需要 100）';
    s.wkZodiac = 1; p.afkZodiac.day = 0;
    sys('<span class="font-bold text-amber-200">星鑄師重新排好了星圖：今天可以再挑戰一次黃道十二宮。</span>'); try { saveGame(); } catch (e) {}
    return '';
  };
  var clothPick = function (id) {
    if (!on()) return '多人副本還在準備中';
    var A2 = W.AFK_CARD_ASCENSION; if (!A2 || !A2.grantClothVoucher) return '聖衣還沒開放';
    if (K.have(POINT) < 600) return '討伐點數不夠（需要 600）';
    var r = A2.grantClothVoucher(id, 'pick'); if (!r.ok) return r.msg;
    K.take(POINT, 600); sys('<span class="font-bold text-yellow-300">' + esc(r.text || '得到了一件聖衣。') + '</span>');
    try { calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    return '';
  };
  
  var TIERS = [{ n: '初階遺物', cost: 10, lo: 0, hi: 39 }, { n: '中階遺物', cost: 50, lo: 40, hi: 64 }, { n: '高階遺物', cost: 150, lo: 65, hi: 999 }];
  var relicLv = null;
  var buildRelicLv = function () {
    relicLv = {}; var lvOf = {}, bossN = {};
    Object.keys(DB.mobs).forEach(function (k) { var m = DB.mobs[k]; if (!m || !m.n) return; if (m.boss) bossN[m.n] = 1; else if (lvOf[m.n] == null || m.lv < lvOf[m.n]) lvOf[m.n] = Number(m.lv) || 1; });
    try { Object.keys(MOB_DROPS).forEach(function (mn) { if (bossN[mn] || lvOf[mn] == null) return; (MOB_DROPS[mn] || []).forEach(function (e) { var d = DB.items[e[0]]; if (!d || !d.relic || d.wbRelic || /王者/.test(d.n || '') || /~/.test(e[0])) return; if (relicLv[e[0]] == null || lvOf[mn] < relicLv[e[0]]) relicLv[e[0]] = lvOf[mn]; }); }); } catch (e) {}
  };
  var relicList = function (ti) { if (!relicLv) buildRelicLv(); var t = TIERS[ti]; return Object.keys(relicLv).filter(function (id) { return relicLv[id] >= t.lo && relicLv[id] <= t.hi; }).sort(function (a, b) { return String(DB.items[a].n).localeCompare(String(DB.items[b].n), 'zh-Hant'); }); };
  var pick = function (ti, id) {
    var t = TIERS[ti]; if (!t || relicList(ti).indexOf(id) < 0) return '這件遺物不能用這一級的自選卷換';
    if (!on()) return '多人副本還在準備中';
    if (!K.take(TICKET, t.cost)) return '遺物自選卷不夠（需要 ' + t.cost + ' 張）';
    give(id, 1); sys('<span class="font-bold text-yellow-300">用 ' + t.cost + ' 張遺物自選卷換到了 ' + esc(DB.items[id].n) + '。</span>'); try { saveGame(); } catch (e) {}
    return '';
  };
  var ui = { tier: -1, q: '' };
  var paint = function (div) {
    if (!div) return; K.css();
    var p = P(), s = store();
    if (!on() || !p || !s) { div.innerHTML = '<div class="afk-ax"><p class="ax-lore">「遠征隊還在整編。等名冊排好，我會來找你。」</p><p style="font-size:15px;color:#fde68a;margin-top:10px">🚧 多人副本準備中，敬請期待。</p></div>'; return; }
    var html;
    if (CLOSED) {
      var pw = (function () { var p0 = P(), ok = p0 ? Object.keys(RAIDS).filter(function (id) { return RAIDS[id].bosses && RAIDS[id].ok(p0); }) : []; if (!ok.length) return '目前沒有你符合條件的討伐副本（至少要一轉）'; return why(ok[0]); })();
      html = '<div class="afk-ax"><p class="ax-lore">「遠征隊解散了。不過拿著時空指針，還是找得到那些王——只是這次得靠你自己。」</p>'
        + '<div style="border:1px solid #0369a1;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#7dd3fc">🧭 時空指針</b>　身上 <b>' + ptHave() + '</b>／' + PT_NEED
        + '<div style="color:#94a3b8;font-size:12.5px;margin-top:4px">用 ' + PT_NEED + ' 個時空指針隨機找到一個你符合條件的討伐副本，你和自己挑的傭兵（可以不帶）打 10 分鐘，結束馬上結算：討伐點數（這週 ' + s.wkPoint + '／' + WK_POINT + '）、副本材料、個人材料，跟原本一樣。不限每天一次、不限開放日。時空指針：Lv80 以上的怪都會掉（一般怪 1%，王、首領、區域霸主 5%）。</div>'
        + '<div style="margin-top:6px"><button type="button" class="btn" data-wr="pointer"' + (pw ? ' disabled style="opacity:.5"' : '') + '>🧭 出發</button>' + (pw ? '<span style="color:#fca5a5;font-size:12.5px;margin-left:8px">' + esc(pw) + '</span>' : '') + '</div>'
        + (function () { var ms = mates(), keys = pickKeys(); if (!ms.length) return ''; return '<div style="margin-top:6px;font-size:13px">出戰傭兵（最多 ' + TEAM_MATES + ' 名，點名字切換）：' + ms.map(function (a) { var k = keyOf(a), on2 = keys.indexOf(k) >= 0; return '<button type="button" class="btn" data-wrmate="' + esc(k) + '" style="margin:2px;' + (on2 ? '' : 'opacity:.55') + '">' + (on2 ? '✓ ' : '') + esc(String(a.name || a._allyName || '夥伴')) + '</button>'; }).join('') + '</div>'; })()
        + '</div>'
        + (s.last ? '<p style="font-size:13px;margin-top:6px">上次結果：' + esc((RAIDS[s.last.id] || {}).n || '') + '　' + esc(s.last.reward || '') + '</p>' : '');
    }
    else {
    var tm = teams();
    html = '<div class="afk-ax"><p class="ax-lore">「一隊打不倒牠，三隊加起來就行。你出一隊，另外兩隊我來找人。」</p>'
      + '<p style="margin-top:8px">' + (MM ? '第 ' + (wkNow() + 1) + ' 週「' + esc(MM.CHAPTER[wkNow()]) + '」：' : '') + Object.keys(RAIDS).filter(function (k) { return RAIDS[k].wk === wkNow(); }).sort(function (a, b) { return (RAIDS[a].slot || 7) - (RAIDS[b].slot || 7); }).map(function (k) { return esc(RAIDS[k].n) + ' ' + RDAY_N[RAIDS[k].slot]; }).join('；') + '。這週的討伐點數 ' + s.wkPoint + '／' + WK_POINT + '　身上 ' + K.have(POINT) + ' 點</p>'
      + '<p style="color:#94a3b8;font-size:12.5px">每天 1 次：你帶 2 名傭兵打 5 分鐘（同一個瀏覽器派好幾隻角色時，只有傷害最高的那一隊進入配對、拿獎勵），傷害送出後跟另外兩位玩家的隊伍合計；0:00 截止時不滿三隊，空位由傭兵團補上。三隊合計越高獎勵越好，三個人拿的一樣；另外照自己這隊的表現給個人材料。守衛不能上場，寵物和召喚物可以。</p>'
      + (W.__afkWbStage ? '<p style="color:#f0abfc;font-size:12.5px">多人討伐' + esc(W.__afkWbStage.stageLine('raid')) + '。</p>' : '')
      + (function () { var sn1 = ''; try { sn1 = sealNote(teams()[0] || [], '出戰的傭兵'); } catch (e) {} return sn1 ? '<p style="color:#fcd34d;font-size:12.5px">🔒 ' + esc(sn1) + '</p>' : ''; })()
      + (function () { var ms = mates(), keys = pickKeys(); if (!ms.length) return '<p style="font-size:13px;color:#94a3b8">出戰傭兵：隊伍裡沒有傭兵。要帶 2 名傭兵才能出發。</p>'; return '<div style="margin-top:6px;font-size:13px">出戰傭兵（選 2 名，其餘留在場邊）：<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">' + ms.map(function (a) { var k = keyOf(a), on2 = keys.indexOf(k) >= 0; return '<button type="button" class="btn" data-wrmate="' + esc(k) + '" style="padding:3px 10px;' + (on2 ? 'background:#92400e;border-color:#f59e0b;color:#fff' : 'opacity:.75') + '">' + (on2 ? '✔ ' : '') + esc(String(a.name || a._allyName || '夥伴')) + '</button>'; }).join('') + '</div></div>'; })()
      + (s.pend && s.pend.length ? '<p style="color:#fde68a;font-size:13px">已送出 ' + s.pend.length + ' 筆，等 0:00 截止後結算。</p>' : '')
      + (s.last ? '<p style="font-size:13px">上次結果：' + esc((RAIDS[s.last.id] || {}).n || '') + '　' + s.last.teams.map(function (t) { return esc(t.n) + ' ' + big(t.d); }).join('、') + '　合計' + (s.last.ph ? '第 ' + s.last.ph + ' 階段、' : ' ') + s.last.pct + '%' + (s.last.reward ? '　獲得：' + esc(s.last.reward) : '') + '</p>' : '');
    Object.keys(RAIDS).filter(function (k) { return RAIDS[k].wk === wkNow(); }).sort(function (a, b) { return (RAIDS[a].slot || 7) - (RAIDS[b].slot || 7); }).forEach(function (id) {
      var c = RAIDS[id], w = why(id), tip = (c.tip || '') + RDAY_N[c.slot] + '開放。';
      html += '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">' + esc(c.n) + '</b>　' + c.need + '、' + Math.round(c.ms / 60000) + ' 分鐘<br><span style="color:#94a3b8;font-size:12.5px">' + tip + '三隊合計 30% 給 8 點、60% 給 15 點、100% 給 25 點、150% 給 38 點、200% 給 50 點；100% 以上另外給' + c.lootN + '。個人材料：自己這隊的傷害分（1 億 3 分～100 兆 15 分）＋同組比例分（最多 10 分），5／10／15／20／25 分各一級，照階段放大。</span>'
        + '<div style="margin-top:6px"><button type="button" class="btn" data-wr="' + id + '"' + (w ? ' disabled style="opacity:.5"' : '') + '>出發</button>' + (w ? '<span style="color:#fca5a5;font-size:12.5px;margin-left:8px">' + esc(w) + '</span>' : '') + '</div></div>';
    });
    }
    html += '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">討伐點數兌換</b>'
      + SHOP.filter(function (e) { return DB.items[e.id] && (!e.p3 || p3on()); }).map(function (e) { return '<div style="display:flex;align-items:center;gap:8px;margin-top:6px">' + K.itemIco(e.id, true) + '<span style="flex:1">' + esc(DB.items[e.id].n) + ' ×' + e.n + '</span><button type="button" class="btn" data-wrbuy="' + SHOP.indexOf(e) + '"' + (K.have(POINT) < e.cost ? ' disabled style="opacity:.5"' : '') + '>' + e.cost + ' 點</button></div>'; }).join('') + '</div>';
    var mc = missingCloth(), zw = s.wkZodiac ? '這週已經換過了' : '';
    html += '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">特別兌換</b>'
      + '<div style="display:flex;align-items:center;gap:8px;margin-top:6px"><span style="flex:1">黃道十二宮再打一次<span style="color:#94a3b8;font-size:12.5px">　今天已經挑戰過的話，可以再挑戰一次。每週 1 次。' + (zw ? '<span style="color:#fca5a5">' + zw + '</span>' : '') + '</span></span><button type="button" class="btn" data-wrzd="1"' + (zw || K.have(POINT) < 100 ? ' disabled style="opacity:.5"' : '') + '>100 點</button></div>'
      + '<div style="margin-top:8px">聖衣自選<span style="color:#94a3b8;font-size:12.5px">　指定一件還沒有的聖衣（拿到的是封印型態）。</span></div>'
      + (mc.length ? mc.map(function (r) { return '<div style="display:flex;align-items:center;gap:8px;margin-top:4px;padding-left:12px"><span style="flex:1">' + esc(r.n) + '</span><button type="button" class="btn" data-wrcloth="' + esc(r.id) + '"' + (K.have(POINT) < 600 ? ' disabled style="opacity:.5"' : '') + '>600 點</button></div>'; }).join('') : '<div style="color:#94a3b8;font-size:12.5px;padding-left:12px">十二件聖衣你都有了。</div>')
      + '</div>';
    html += '<div style="border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-top:8px"><b style="color:#fde68a">遺物自選</b>　身上 ' + K.have(TICKET) + ' 張自選卷<div style="margin-top:6px">'
      + TIERS.map(function (t, i) { return '<button type="button" class="btn" data-wrtier="' + i + '" style="margin-right:6px' + (ui.tier === i ? ';outline:2px solid #fde68a' : '') + '">' + t.n + '（' + t.cost + ' 張）</button>'; }).join('') + '</div>';
    if (ui.tier >= 0) {
      var list = relicList(ui.tier).filter(function (id) { return !ui.q || String(DB.items[id].n).indexOf(ui.q) >= 0; });
      html += '<input type="text" data-wrq="1" value="' + esc(ui.q) + '" placeholder="輸入名稱篩選" style="margin-top:6px;width:100%;background:#0f172a;border:1px solid #334155;border-radius:6px;padding:4px 8px;color:#e2e8f0">'
        + '<div style="max-height:240px;overflow:auto;margin-top:6px">' + (list.length ? list.slice(0, 120).map(function (id) { return '<div style="display:flex;align-items:center;gap:8px;margin-top:4px">' + K.itemIco(id, true) + '<span style="flex:1">' + esc(DB.items[id].n) + '</span><button type="button" class="btn" data-wrpick="' + esc(id) + '"' + (K.have(TICKET) < TIERS[ui.tier].cost ? ' disabled style="opacity:.5"' : '') + '>換這件</button></div>'; }).join('') + (list.length > 120 ? '<div style="color:#94a3b8;font-size:12.5px;margin-top:4px">還有 ' + (list.length - 120) + ' 件，輸入名稱縮小範圍。</div>' : '') : '<div style="color:#94a3b8;font-size:12.5px">沒有符合的遺物。</div>') + '</div>';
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
      else if ((v = c('data-wrmate')) != null) { if (run()) w = '這一場還沒結束'; else w = togglePick(v); }
      else return;
      if (w) sys('<span class="text-rose-300">' + esc(w) + '。</span>');
      paint(div);
    };
  };
  
  K.hookNpc(NPC_ID, NPC_N, '多人副本', function (div) { paint(div); });
  W.__afkWbRaid = { _t: { resolve: function () { return resolve(); }, settle: function () { return settle(); }, dayKey: function (t) { return dayKey(t); }, store: function () { return store(); } }, RAIDS: RAIDS, paint: function (d) { return paint(d); }, SHOP: SHOP, zodiacAgain: zodiacAgain, clothPick: clothPick, enter: enter, finish: finish, run: run, why: why, nextTeam: nextTeam, teams: teams, store: store, buy: buy, pick: pick, relicList: relicList, RAIDS: RAIDS, MAP: MAP, POINT: POINT, TICKET: TICKET, SHARD: SHARD };
  try { console.log('[AFK-wbraid] 已啟用：多人副本（奇岩 遠征隊長 蕾娜；目前只開給測試裝置）'); } catch (e) {}
})();
