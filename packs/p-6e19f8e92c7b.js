 
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore, K = W.__afkNpcKit, A = W.AFK_CARD_ASCENSION;
  if (T && T.register) T.register({ id: 'zodiac', name: '黃道十二宮、神聖衣', group: '遊戲內容', desc: '席琳神殿 星鑄師 艾琳娜：每天 3 宮選一宮打（二轉後）；鑄造神聖衣' });
  if (T && !T.enabled('zodiac')) return;
  if (!L || !K || typeof DB === 'undefined' || !DB.maps) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var esc = L.esc, sys = L.sys, clog = L.clog;
  var dayKey = function () { return Math.floor((Date.now() + 8 * 3600000) / 86400000); };
  var mobs = function () { return (typeof mapState !== 'undefined' && mapState.mobs) || []; };
  var MAP = 'afk_zodiac', TOWN = 'town_sherine', NPC_ID = 'npc_afk_elena', NPC_N = '星鑄師 艾琳娜';
  var ZT = { timeMs: 15 * 60 * 1000, layers: 3, waves: 5, mobLv: 0, mobHp: 0.3, mobRef: 125000, bossHp: 10, guardHp: 35, dmg: 1.0, REF: 65 };   
  var SAND = 'afk_zd_sand', SHARD = 'afk_cloth_shard', STAR_CARD = 'afk_zd_card';
  var IMG = 'assets/icons/items/';

  var H = [
    { k: 'aries', n: '白羊宮', g: '衝角的牧者 伊芙蕾', mech: 'charge', d: '每 20 秒蓄力衝撞：3 秒內打掉牠最大 HP 3% 就會被打斷，否則全隊暈眩 2 秒、受到最大 HP 15% 的傷害' },
    { k: 'taurus', n: '金牛宮', g: '磐石的公牛 葛倫', mech: 'shell', d: '岩殼吸收 80% 的傷害；每 30 秒岩殼碎掉 8 秒' },
    { k: 'gemini', n: '雙子宮', g: '鏡雙子 莉亞與莉歐', mech: 'twin', d: '兩隻同時在場；另一隻還活著時，受到的傷害 −50%' },
    { k: 'cancer', n: '巨蟹宮', g: '潮甲的守衛 卡斯', mech: 'carapace', d: '受到的傷害 −50%；每 15 秒轉身時有 5 秒破綻（不減傷）' },
    { k: 'leo', n: '獅子宮', g: '金鬃獅王 雷恩', mech: 'rage', d: '每損失 10% HP 怒氣 +1，造成的傷害 +6%' },
    { k: 'virgo', n: '處女宮', g: '靜謐的祈禱者 瑟芙', mech: 'silence', d: '每 25 秒讓全隊沉默 4 秒' },
    { k: 'libra', n: '天秤宮', g: '衡量者 艾斯特', mech: 'balance', d: '每 30 秒把全隊的 HP 比例平均' },
    { k: 'scorpio', n: '天蠍宮', g: '毒尾的刺客 薩迦', mech: 'poison', d: '每 10 秒全隊疊 1 層毒（每層每秒最大 HP 0.5%，最多 10 層）' },
    { k: 'sagittarius', n: '射手宮', g: '星矢的獵手 奧瑞', mech: 'far', d: '遠距離與魔法傷害打牠 −30%' },
    { k: 'capricorn', n: '摩羯宮', g: '斷罪的山羊 卡普', mech: 'judge', d: 'HP 70%、40% 時各一次「斷罪」：HP 最高的隊員直接剩 30%' },
    { k: 'aquarius', n: '水瓶宮', g: '寒泉的侍者 阿克亞', mech: 'frost', d: '每 10 秒結冰一塊，冰越多全隊每秒受到的傷害越高（每塊最大 HP 0.3%）' },
    { k: 'pisces', n: '雙魚宮', g: '雙鰭的歌姬 菲絲', mech: 'fins', d: '兩條魚形分身繞場；分身還活著時本體受到的傷害 −90%' }
  ];
  var BYK = {}; H.forEach(function (h, i) { h.i = i; h.seal = 'afk_zd_seal_' + h.k; BYK[h.k] = h; });

  
  L.addItem(SAND, { n: '黃金修復之砂', type: 'misc', c: 'text-yellow-300', img: IMG + '原石碎片.png', p: 0, noSell: true, d: '黃道十二宮的星光凝成的砂。可用於聖衣逐階修練；每階需 3 個，升神聖衣另需對應宮之印。' });
  L.addItem(STAR_CARD, { n: '黃道星卡', type: 'misc', c: 'text-yellow-200', img: IMG + '原石碎片.png', p: 0, noSell: true, d: '守宮者身上留下的星卡。用途之後開放。' });
  H.forEach(function (h) { L.addItem(h.seal, { n: h.n + '之印', type: 'misc', c: 'text-yellow-200', img: IMG + '原石碎片.png', p: 0, noSell: true, d: h.n + '第一次通關得到的印。加上黃金修復之砂 ×3，可以把黃金聖衣鑄造成神聖衣。' }); });

  
  var store = function (p) { p = p || P(); if (!p) return {}; var s = p.afkZodiac && typeof p.afkZodiac === 'object' ? p.afkZodiac : (p.afkZodiac = {}); s.first = s.first || {}; return s; };
  var today = function () { var d = dayKey(), a = [], seed = d * 2654435761 % 4294967296; var rnd = function () { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }; var pool = H.slice(); while (a.length < 3 && pool.length) a.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]); return a; };
  var canEnter = function (p) {
    if (!p) return '請先進入遊戲。';
    if (p.classicMode) return '經典模式沒有黃道十二宮。';
    if (Math.floor(p.rebirth || 0) < 2) return '二轉後才能進入。';
    if (store(p).day === dayKey()) return '今天已經挑戰過了，明天再來。';
    var s = S(); if (s.riftRun || s._afkFinal || s.antharas || s.prideClimb) return '你正身在其他副本之中。';
    return '';
  };

  
  DB.maps[MAP] = (DB.maps.pride_81_90 || []).slice(0, 1);
  try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/地監深層.jpg'; } catch (e) {}
  try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = '黃道十二宮'; } catch (e) {}
  var POOL = function () { return (DB.maps.pride_91_100 || []).filter(function (id) { var m = DB.mobs[id]; return m && !m.boss; }); };
  var scale = function (base, Lv, hpMult) {
    var k = Lv / ZT.REF, m = JSON.parse(JSON.stringify(base));
    m.lv = Lv; m.hp = Math.max(1, Math.round((base.hp || 1000) * Math.pow(k, 2.5) * (hpMult || 1)));
    if (Array.isArray(base.dmg)) m.dmg = [base.dmg[0], Math.max(2, Math.round(base.dmg[1] * k * ZT.dmg))];
    m.db = Math.round((base.db || 0) * Math.pow(k, 1.3)); m.hit = Math.round((base.hit || 0) * k);
    m.exp = Math.round((base.exp || 0) * k * k); m.goldMin = Math.round((base.goldMin || 0) * k); m.goldMax = Math.round((base.goldMax || 0) * k);
    return m;
  };
  var guardBase = {}; H.forEach(function (h) {
    var id = 'afk_zd_g_' + h.k;
    L.addMob(id, { n: h.g, lv: ZT.REF, s: 'L', beh: '主動', boss: true, race: '星之守衛', e: 'none', hp: 30000, ac: -70, mr: 100, exp: 8000, goldMin: 5000, goldMax: 9000, atkSpd: 1.6, dmg: [3, 45], db: 45, hit: 85,
      mag: { skn: h.n + '的星擊', cd: 70, chance: 0.4, dmg: [4, 60], db: 80, ele: 'none', alwaysHit: true } }, '闇黑的騎士范德');
    guardBase[h.k] = id;
  });
  var allyN = function () { var p = P(); return p ? (p.allies || []).filter(Boolean).length : 0; };
  var run = null, lastMap = null, leaving = 0;
  var enter = function (k) {
    var p = P(), h = BYK[k], why = canEnter(p); if (!h) return; if (why) { sys('<span class="text-amber-300">' + esc(NPC_N) + '：' + esc(why) + '</span>'); return; }
    if (today().indexOf(h) < 0) { sys('<span class="text-amber-300">今天沒有開這一宮。</span>'); return; }
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    store(p).day = dayKey();
    mapState.current = MAP; p.lastBattleMap = MAP;
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null]; mapState.targetIdx = -1; mapState.forceBoss = false;
    run = { k: k, layer: 1, wave: 1, alive: 0, pending: true, until: Date.now() + ZT.timeMs, lv: Math.max(60, Math.min(130, Number(p.lv) || 100)) };
    lastMap = MAP;
    sys('<span class="font-bold" style="color:#fde047">✦ 你踏進了' + esc(h.n) + '。星之守衛在三層星階的盡頭等著你。</span>');
    try {
      var mapPanel = document.getElementById('town-view').parentElement;
      document.getElementById('battle-view').classList.remove('hidden'); document.getElementById('combat-log-panel').classList.remove('hidden');
      document.getElementById('town-view').classList.add('hidden'); document.getElementById('town-view').classList.remove('flex'); mapPanel.classList.remove('flex-1', 'overflow-hidden');
    } catch (e) {}
    try { if (typeof applyAreaBackground === 'function') applyAreaBackground(); } catch (e) {}
    try { renderMobs(); syncMapSelectors(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
  };
  var leave = function (msg) {
    run = null; leaving = Date.now(); if (msg) sys(msg);
    setTimeout(function () { try { if (mapState.current === MAP && run === null) { setMapSelectors(TOWN); changeMap(true); try { saveGame(); } catch (e) {} } } catch (e) {} }, 1500);
  };
  var isBossWave = function () { return run.wave === ZT.waves; };
  var placeZ = function (idx, m, extra) { var mob = L.boss.place(idx, m, extra); if (mob) mob.hp = mob.curHp = m.hp; return mob; };   
  var spawnWave = function () {
    var h = BYK[run.k], lv = run.lv, hpk = 1 + 0.15 * allyN();
    run.pending = false; run.alive = 0;
    if (isBossWave()) {
      var final = run.layer === ZT.layers, base = DB.mobs[guardBase[h.k]];
      var m = placeZ(2, scale(base, lv + (final ? 5 : 0), (final ? ZT.guardHp : ZT.bossHp) * hpk), { mobId: guardBase[h.k], _zd: true, _zdBoss: true, _zdFinal: final, noAutoTeleport: true, noCharm: true });
      if (!final) m.n = h.n + '的星衛';
      run.alive++; run.mech = final ? { t0: tk(), at: tk() + 200, layers: 0, ice: 0, judged: {}, rage: 0 } : null;
      if (final && (h.mech === 'twin' || h.mech === 'fins')) {
        var cnt = h.mech === 'twin' ? 1 : 2;
        for (var j = 0; j < cnt; j++) { var c = placeZ(j === 0 ? 1 : 3, scale(base, lv, (h.mech === 'twin' ? ZT.guardHp * 0.6 : ZT.bossHp) * hpk), { mobId: guardBase[h.k], _zd: true, _zdAdd: true, noAutoTeleport: true, noCharm: true }); c.n = h.mech === 'twin' ? '鏡雙子 莉歐' : '魚形分身'; c.boss = false; run.alive++; }
      }
      clog('<span class="font-bold" style="color:#fde047">【' + esc(h.n) + ' 第 ' + run.layer + ' 層】</span>' + esc(m.n) + ' 現身了。' + (final ? '<span class="text-slate-300">（' + esc(h.d) + '）</span>' : ''), 'enemy');
      try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(m); } catch (e) {}
    } else {
      var pool = POOL(), count = W.GiranRoam?.waveSize(4) ?? 4;
      for (var i = 0; i < count && pool.length; i++) {
        var id = pool[Math.floor(Math.random() * pool.length)], mm = scale(DB.mobs[id], lv, 1);
        mm.hp = Math.round(ZT.mobRef * Math.pow(lv / ZT.REF, 2.5) * ZT.mobHp * hpk);
        placeZ(i, mm, { mobId: id, _zd: true, noAutoTeleport: true });
        run.alive++;
      }
    }
    try { if (!S().ff) renderMobs(); } catch (e) {}
  };
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      if (mapState.current === MAP) { if (!mobs()[idx] || mobs()[idx]._dead) mobs()[idx] = null; if (run && run.pending && idx === 0) spawnWave(); return; }
      return oSpawn.apply(this, arguments);
    };
  }
  var victory = function () {
    var p = P(), h = BYK[run.k], s = store(p), got = [];
    gainItem(SAND, 1, true, true); got.push('黃金修復之砂');
    if (!s.first[h.k]) { s.first[h.k] = Date.now(); gainItem(h.seal, 1, true, true); got.push(h.n + '之印'); }
    if (Math.random() < 0.3 && DB.items[SHARD]) { gainItem(SHARD, 1, true, true); got.push(DB.items[SHARD].n); }
    s.clears=s.clears||{};s.clears[h.k]=(Number(s.clears[h.k])||0)+1;
    leave('<span class="text-yellow-300 font-bold">🏆 ' + esc(h.n) + ' 的星光安靜了下來。</span><span class="text-amber-200">得到：' + got.map(esc).join('、') + '</span>');
  };
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mobs()[idx], was = !!(m && m._dead), r = oKill.apply(this, arguments);
      try {
        if (m && !was && m._dead && m._zd && run && mapState.current === MAP) {
          if (m._zdFinal && Math.random() < 0.005) { var scId = W.__afkStarCard && DB.items[W.__afkStarCard.idOf(run.k)] ? W.__afkStarCard.idOf(run.k) : STAR_CARD; gainItem(scId, 1, true, true); sys('<span class="text-yellow-200 font-bold">' + esc(m.n) + ' 留下了' + esc(DB.items[scId].n) + '！</span>'); }
          run.alive = mobs().filter(function (x) { return x && x._zd && !x._dead && x.curHp > 0; }).length;
          if (run.alive <= 0) {
            if (run.wave < ZT.waves) run.wave++; else if (run.layer < ZT.layers) { run.layer++; run.wave = 1; sys('<span style="color:#fde047">第 ' + run.layer + '／' + ZT.layers + ' 層星階亮了起來。</span>'); } else { victory(); return r; }
            run.pending = true;
          }
        }
      } catch (e) { console.warn('[AFK-zodiac] kill', e); }
      return r;
    };
  }

  
  var party = function () { return L.boss.party().filter(function (x) { return x && !x.dead && !x._downed; }); };
  var mhpOf = function (x) { return x === P() ? (x.mhp || 1) : (x.mhp || 1); };
  var hpOf = function (x) { return x === P() ? x.hp : x.curHp; };
  var setHp = function (x, v) { if (x === P()) x.hp = v; else x.curHp = v; };
  var status = function (x, k, t) { try { var B = W.AFK_RELIC_DEFENSE_BRIDGE; if (B && B.setStatus) B.setStatus(x, k, t, null); else if (x.statuses) x.statuses[k] = t; } catch (e) {} };
  var finalBoss = function () { return mobs().filter(function (x) { return x && x._zdFinal && !x._dead && x.curHp > 0; })[0]; };
  function mech() {
    var b = finalBoss(); if (!b || !run || !run.mech || L.boss.halted(b)) return;
    var h = BYK[run.k], M = run.mech, t = tk();
    switch (h.mech) {
      case 'charge':
        if (!M.charging && t >= M.at) { M.charging = t + 30; M.hpMark = b.curHp; clog('<span class="font-bold" style="color:#fb923c">【蓄力】</span>' + esc(b.n) + ' 壓低了衝角……（3 秒內打掉牠最大 HP 3% 就能打斷）'); }
        else if (M.charging && t >= M.charging) { M.charging = 0; M.at = t + 200; if (M.hpMark - b.curHp >= b.hp * 0.03) clog('<span class="text-emerald-300">衝撞被打斷了。</span>'); else { party().forEach(function (x) { status(x, 'stun', 20); L.boss.hurt(x, mhpOf(x) * 0.15); }); clog('<span class="font-bold" style="color:#f87171">【衝撞】</span>全隊被撞飛——暈眩 2 秒、受到最大 HP 15% 的傷害。'); } }
        break;
      case 'shell': if (t >= M.at) { M.at = t + 300; M.open = t + 80; clog('<span class="font-bold" style="color:#a78bfa">【岩殼碎裂】</span>8 秒內傷害不被吸收！'); } break;
      case 'carapace': if (t >= M.at) { M.at = t + 150; M.open = t + 50; clog('<span class="text-slate-300">' + esc(b.n) + ' 轉身了——5 秒的破綻。</span>'); } break;
      case 'rage': var lost = Math.floor((1 - b.curHp / b.hp) * 10); if (lost > M.rage) { M.rage = lost; clog('<span class="font-bold" style="color:#f87171">【怒氣 ' + lost + '】</span>' + esc(b.n) + ' 造成的傷害 +' + (lost * 6) + '%'); } break;
      case 'silence': if (t >= M.at) { M.at = t + 250; party().forEach(function (x) { status(x, 'silence', 40); }); clog('<span class="font-bold" style="color:#93c5fd">【靜默】</span>全隊沉默 4 秒。'); } break;
      case 'balance': if (t >= M.at) { M.at = t + 300; var ps = party(), avg = ps.reduce(function (s, x) { return s + hpOf(x) / mhpOf(x); }, 0) / Math.max(1, ps.length); ps.forEach(function (x) { setHp(x, Math.max(1, Math.floor(mhpOf(x) * avg))); }); clog('<span class="font-bold" style="color:#fde047">【衡量】</span>全隊的 HP 比例被拉平成 ' + Math.round(avg * 100) + '%。'); } break;
      case 'poison': if (t >= M.at) { M.at = t + 100; M.layers = Math.min(10, M.layers + 1); } if (M.layers && t % 10 === 0) party().forEach(function (x) { L.boss.hurt(x, mhpOf(x) * 0.005 * M.layers); }); break;
      case 'judge': [0.7, 0.4].forEach(function (th) { if (!M.judged[th] && b.curHp <= b.hp * th) { M.judged[th] = 1; var ps2 = party().sort(function (a, c) { return hpOf(c) - hpOf(a); }), v = ps2[0]; if (v) { setHp(v, Math.max(1, Math.floor(mhpOf(v) * 0.3))); clog('<span class="font-bold" style="color:#f87171">【斷罪】</span>' + esc(v === P() ? '你' : (v._allyName || v.name || '傭兵')) + ' 的 HP 剩下 30%！'); } } }); break;
      case 'frost': if (t >= M.at) { M.at = t + 100; M.ice = Math.min(20, M.ice + 1); } if (M.ice && t % 10 === 0) party().forEach(function (x) { L.boss.hurt(x, mhpOf(x) * 0.003 * M.ice); }); break;
    }
  }
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) { if (!mob || !mob._zdFinal || !run || !run.mech) return 1; return BYK[run.k].mech === 'rage' ? 1 + 0.06 * (run.mech.rage || 0) : 1; });
  var hooked = false;
  var hookDamage = function () {
    var C = W.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function') return hooked;
    var o = C.damage; hooked = true;
    C.damage = function (actor, target, amount, opt) {
      try {
        if (run && target && target._zdFinal && run.mech && amount > 0) {
          var h = BYK[run.k], M = run.mech, t = tk(), kind = opt && opt.kind;
          if (h.mech === 'shell' && !((M.open || 0) > t)) amount *= 0.2;
          if (h.mech === 'carapace' && !((M.open || 0) > t)) amount *= 0.5;
          if (h.mech === 'far' && (kind === 'magic' || kind === 'ranged')) amount *= 0.7;
          var adds = mobs().filter(function (x) { return x && x._zdAdd && !x._dead && x.curHp > 0; }).length;
          if (adds && h.mech === 'twin') amount *= 0.5;
          if (adds && h.mech === 'fins') amount *= 0.1;
        }
      } catch (e) {}
      return o.call(this, actor, target, Math.max(1, Math.floor(amount)), opt);
    };
    return true;
  };
  if (!hookDamage()) { try { document.addEventListener('DOMContentLoaded', hookDamage); } catch (e) {} }
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var t0 = tk(), r = oTick.apply(this, arguments);
      try {
        var cur = mapState.current; if (cur !== lastMap) { if (lastMap === MAP && run) run = null; lastMap = cur; }
        if (!run && cur === MAP && Date.now() - leaving > 3000) leave('<span class="text-amber-300">十二宮的星光已經熄滅，你回到了席琳神殿。</span>');
        var p = P();
        if (run && cur === MAP && p && p.dead) leave('<span class="text-red-400">你在十二宮倒下了，這次挑戰失敗。</span>');
        else if (run && cur === MAP && tk() !== t0) {
          if (Date.now() > run.until) leave('<span class="text-red-400">時間到，十二宮的星光熄滅了——挑戰失敗。</span>');
          else { if (!run.pending && !mobs().some(function (x) { return x && x._zd && !x._dead && x.curHp > 0; })) run.pending = true; mech(); }
        }
      } catch (e) { console.warn('[AFK-zodiac] tick', e); }
      return r;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }

  
  var rows = function () { return A && A.catalog && A.catalog.samsara ? A.catalog.samsara.filter(function (r) { return !r.unique; }) : []; };
  var data = function (p) { return p && p.cardAscension; };
  var cl = function (p, id) { var s = data(p); if (!s) return null; s.cloth = s.cloth || {}; return s.cloth[id] || (s.cloth[id] = { uses: 0, dim: false }); };
  var isEx = function (p, id) { var s = data(p); return !!(s && s.cloth && s.cloth[id] && s.cloth[id].ex); };
  var houseOf = function (r, i) { return H[i % 12]; };
  var cnt = function (id) { return typeof questCountId === 'function' ? questCountId(id) : 0; };
  var take = function (id, n) { try { questConsumeId(id, n); return true; } catch (e) { return false; } };
  function forge(id) {
    if(W.LineageClothProgression){try{return W.LineageClothProgression.upgrade(id);}catch(e){sys('<span class="text-amber-300">'+esc(e.message)+'</span>');return;}}

    sys('<span class="text-amber-300">聖衣修練模組尚未載入，請重新整理後再試；未扣除材料。</span>');
  }
  function starUp(id) {
    var p = P(), s = data(p), r = rows().filter(function (x) { return x.id === id; })[0]; if (!p || !s || !r) return;
    if (!isEx(p, id)) { sys('<span class="text-amber-300">只有神聖衣 能升 ★4。</span>'); return; }
    s.clothStars = s.clothStars || {}; if ((s.clothStars[id] || 0) < 3) { sys('<span class="text-amber-300">要先升到 ★3。</span>'); return; }
    if ((s.clothStars[id] || 0) >= 4) { sys('<span class="text-amber-300">已經是 ★4。</span>'); return; }
    if (cnt(SHARD) < 4 || cnt(SAND) < 1) { sys('<span class="text-amber-300">材料不夠：聖衣光輝碎片 ×4＋黃金修復之砂 ×1。</span>'); return; }
    take(SHARD, 4); take(SAND, 1); s.clothStars[id] = 4;
    sys('<span class="font-bold" style="color:#fde047">✦ ' + esc(r.n) + ' 升到 ★4。</span>'); try { saveGame(); } catch (e) {}
  }
  if (A && typeof A.sealed === 'function') { var oSealed = A.sealed; A.sealed = function (id, actor) { try { if (isEx(actor || P(), id)) return false; } catch (e) {} return oSealed.apply(this, arguments); }; }
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = P(), s = data(p), id = s && s.clothOn;
        var dr = p && p.afkDimRift; if (dr) dr.clothEx = !!(id && isEx(p, id));
        if (p && p.d && id && isEx(p, id)) {
          var c = cl(p, id); c.dim = false; c.uses = 0;
          ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (k) { if (typeof p.d[k] === 'number') p.d[k] += 25; });
          ['resNone', 'resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (k) { p.d[k] = (p.d[k] || 0) + 50; });
          ['meleeCritDmg', 'rangedCritDmg', 'magicCritDmg'].forEach(function (k) { p.d[k] = (p.d[k] || 0) + 20; });
        }
      } catch (e) {}
      return r;
    };
  }

  
  var FBk = function () { return W.__afkFinalBoss; };
  var inT3 = function () { var st = S(), F = FBk(); return !!(st._afkFinal && F && F.mode && F.mode() === 'tier3'); };
  if (typeof W.tick === 'function') {
    var oTick3 = W.tick;
    W.tick = function () {
      var r = oTick3.apply(this, arguments);
      try {
        var st = S(); if (!inT3() || st._afkShatter != null || tk() % 10) return r;
        var boss = mobs().filter(function (m) { return m && m._afkFinal && m.boss && !m._dead && m.curHp > 0; })[0];
        if (boss && boss.curHp <= boss.hp * 0.3) {
          var p = P(), s0 = data(p), id = s0 && s0.clothOn;
          st._afkShatter = id && !isEx(p, id) ? id : '';
          if(st._afkShatter){cl(p,id).recoveryPending=true;try{if(saveGame()===false){st.running=false;sys('聖衣碎裂進度保存失敗，已暫停戰鬥；請先備份存檔。');}}catch(e){st.running=false;}} 
          clog('<span class="font-bold" style="color:#f87171">【碎衣】</span>席琳的手指劃過——' + (st._afkShatter ? '你的聖衣碎裂了，剩下的時間失去解除封印的力量。' : '光從裂縫裡漏了出來。'), 'enemy');
          try { calcStats(); } catch (e) {}
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }
  if (A && typeof A.sealed === 'function') { var oSealed2 = A.sealed; A.sealed = function (id, actor) { try { var st = S(); if (st._afkShatter && st._afkShatter === id && (actor || P()) === P()) return true; } catch (e) {} return oSealed2.apply(this, arguments); }; }
  if (A && typeof A.active === 'function') { var oActive = A.active; A.active = function (actor) { var r = oActive.apply(this, arguments); try { var a = actor || P(); if (r && r.tier === 'samsara') { var s1 = data(a), c = s1 && s1.cloth && s1.cloth[r.id]; if (c && c.broken && !c.ex) return null; } } catch (e) {} return r; }; }
  var hookFinish = function () {
    var FT = W.__afkFinalTiers; if (!FT || typeof FT.finish !== 'function' || FT.finish.__afkZd) return;
    var o = FT.finish;
    FT.finish = function (md, result) { var r = o.apply(this, arguments); try { var st = S(), id = st._afkShatter; st._afkShatter = null; if (md === 'tier3' && id) { var p = P(), c = cl(p, id); c.broken = true; c.recoveryPending = false; sys('<span class="text-red-300">「' + esc((rows().filter(function (x) { return x.id === id; })[0] || {}).n || '聖衣') + '」碎了。請到席琳神殿找星鑄師 艾琳娜，免費回收成青銅聖衣，重新修練至白銀、黃金、神聖衣。</span>'); try { calcStats(); saveGame(); } catch (e) {} } } catch (e) {} return r; };
    FT.finish.__afkZd = true;
  };
  hookFinish(); try { W.addEventListener('load', hookFinish); } catch (e) {}

  
  var paint = function (div) {
    var box = div.querySelector('#afk-zd-elena'); if (!box) return;
    var p = P(); if (!p) return;
    var why = canEnter(p), s = store(p), h = '<div class="ax-h">黃道十二宮</div><div class="ax-note">' + '三層星階、每層五波，第五波是那一宮的星衛，最上層是守宮者。時限 15 分鐘；倒下、時間到或離開就失敗。每天從十二宮挑出三宮，選一宮打。</div>';
    h += '<div class="ax-note">每次通關：黃金修復之砂 ×1；每一宮第一次通關：該宮之印 ×1；30% 聖衣光輝碎片；守宮者偶爾留下黃道星卡。</div>';
    today().forEach(function (x) { h += K.rowHtml({ key: x.k, name: x.n + '・' + x.g + (s.first[x.k] ? '（已拿過宮之印）' : ''), color: '#fde047', desc: x.d, why: why || '', btns: [['zd:' + x.k, '進入', !why]] }, 'data-zd'); });
    if(W.LineageClothProgression)h+=W.LineageClothProgression.renderNpc(p);
    else h+='<div class="ax-note">聖衣修練模組尚未載入，請重新整理後再試。</div>';
    if (W.__afkStarCard) { try { h += W.__afkStarCard.npcHtml(p); } catch (e) { console.warn('[AFK-zodiac] starcard', e); } }
    K.repaint(box, h);
  };
  var render = function (div) {
    if (!div) return; K.css();
    div.innerHTML = '<div class="afk-ax"><div class="ax-lore">「雅典娜的星座之力散落在十二宮。把砂帶回來，我替你把聖衣鍛回它該有的樣子。」</div></div>';
    var box = document.createElement('div'); box.className = 'afk-ax'; box.id = 'afk-zd-elena'; div.appendChild(box); paint(div);
    if (!div.__afkZdBound) { div.__afkZdBound = true; div.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-star],button[data-zd]'); if (!b || b.disabled || !div.querySelector('#afk-zd-elena')) return; var k = b.getAttribute('data-star') || b.getAttribute('data-zd') || ''; if (/^zd:/.test(k)) enter(k.slice(3)); else if (/^ex:/.test(k)) forge(k.slice(3)); else if (/^sp:/.test(k)) { var q2 = k.slice(3).split(':'); try { W.LineageClothProgression.specialForge(q2[0], q2[1]); } catch (e2) { sys('<span class="text-amber-300">' + esc(e2.message) + '</span>'); } } else if (/^star:/.test(k)) starUp(k.slice(5)); paint(div); }); }
  };
  K.addNpc(TOWN, { id: NPC_ID, n: NPC_N, title: '星鑄師', type: 'quest', classicHide: true, d: '替聖衣鍛進星光的鑄匠。黃道十二宮的入口，也是神聖衣 的鑄造處。' });
  K.hookNpc(NPC_ID, NPC_N, '星鑄師', render);

  function growthRestore(q){
    if(!q){run=null;lastMap=mapState.current;return;}
    if(!BYK[q.k]||!(q.until>Date.now())||!Number.isInteger(q.layer)||q.layer<1||q.layer>ZT.layers||!Number.isInteger(q.wave)||q.wave<1||q.wave>ZT.waves||mapState.current!==MAP)throw Error('十二宮挑戰已逾時或進度不相容，請結束本輪');
    run=JSON.parse(JSON.stringify(q));lastMap=MAP;
  }
  W.__afkZodiac = { H: H, ZT: ZT, today: today, canEnter: canEnter, enter: enter, run: function () { return run; }, growthCheckpoint:function(){return run?JSON.parse(JSON.stringify(run)):null;},growthRestore:growthRestore, forge: forge, starUp: starUp, repaint: paint, isEx: isEx, store: store, MAP: MAP, SAND: SAND };
  try { console.log('[AFK-zodiac] 已載入：黃道十二宮、神聖衣'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-zodiac.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'starcard', name: '黃道星卡', group: '遊戲內容', desc: '星卡格：放一張黃道星卡（星卡 → 裂界 → 歸一）；席琳神殿 星鑄師 艾琳娜登錄、升級' });
  if (T && !T.enabled('starcard')) return;
  if (typeof DB === 'undefined' || !DB.items) return;
  var Z = W.__afkZodiac, X = W.__afkProc, L = W.__afkLore; if (!Z || !Z.H) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (L && L.sys) L.sys(h); else if (typeof logSystem === 'function') logSystem(h); } catch (e) {} };
  var cnt = function (id) { return typeof questCountId === 'function' ? questCountId(id) : 0; };
  var take = function (id, n) { try { questConsumeId(id, n); return true; } catch (e) { return false; } };
  var rnd = function () { return Math.random(); };
  var OLD = 'afk_zd_card', SAND = 'afk_zd_sand', DIM = 'afk_mio_dim', CORE = 'afk_rd_eclipse';
  var idOf = function (k) { return 'afk_zd_card_' + k; };
  var STAGE = ['', '星卡', '裂界', '歸一'], COLOR = ['', '#fde68a', '#c084fc', '#fef3c7'];
  var UP = [null, null, { card: 3, sand: 10, dim: 500 }, { card: 5, sand: 30, core: 5, dim: 1000 }];
  var RIFT = 1.5;

  
  var FX = {
    aries: [{ pct: [300, 400, 500] }, function (v) { return '每 20 秒蓄力，下一次一般攻擊變成衝鋒一擊：傷害 ' + v.pct + '%'; }],
    taurus: [{ pct: [10, 15, 20] }, function (v) { return '岩殼吸收最大 HP ' + v.pct + '% 的傷害，每 30 秒重生'; }],
    gemini: [{ ch: [8, 12, 16] }, function (v) { return '一般攻擊 ' + v.ch + '% 機率打兩下'; }],
    cancer: [{ pct: [10, 15, 20] }, function (v) { return '受到頭目的傷害 −' + v.pct + '%'; }],
    leo: [{ per: [3, 4, 5] }, function (v) { return '每損失 10% HP，造成的傷害 +' + v.per + '%'; }],
    virgo: [{ dur: [15, 20, 25] }, function (v) { return '受到的異常狀態持續時間 −' + v.dur + '%，每 25 秒淨化身上的異常狀態一次'; }],
    libra: [{ cap: [20, 30, 40] }, function (v) { return '每 30 秒把全隊 HP 比例往平均補（只補不扣），每人最多補 ' + v.cap + '%'; }],
    scorpio: [{ per: [0.05, 0.08, 0.1] }, function (v) { return '攻擊讓目標疊毒（最多 10 層、5 秒沒打到就消失），每層每秒造成目標最大 HP ' + v.per + '% 的傷害'; }],
    sagittarius: [{ pct: [8, 12, 16] }, function (v) { return '遠距離傷害 +' + v.pct + '%'; }],
    capricorn: [{ pct: [15, 20, 25] }, function (v) { return '頭目 HP 降到 70%、40% 時，10 秒內對它的傷害 +' + v.pct + '%'; }],
    aquarius: [{ pct: [15, 20, 25] }, function (v) { return '次元裂縫的地圖侵蝕扣血 −' + v.pct + '%'; }],
    pisces: [{ pct: [8, 12, 16] }, function (v) { return '召喚物、傭兵造成的傷害 +' + v.pct + '%'; }]
  };
  var HN = {}; Z.H.forEach(function (h) { HN[h.k] = h; });
  var inRift = function () { try { return !!(W.__afkDimRift && W.__afkDimRift.on()); } catch (e) { return false; } };
  var valOf = function (k, st, rift) { var o = {}, V = FX[k][0], m = rift ? RIFT : 1; Object.keys(V).forEach(function (n) { o[n] = Math.round(V[n][Math.max(1, Math.min(3, st)) - 1] * m * 1000) / 1000; }); return o; };
  var descOf = function (k, st, rift) { return FX[k][1](valOf(k, st, rift)); };

  
  var STD = (function () {
    var M = W.__afkMio, s95 = M && M.STD && M.STD['95'], s80 = M && M.STD && M.STD['80']; if (!s95 || !s80) return null;
    var o = { 1: s95, 2: {}, 3: {} };
    Object.keys(s95).forEach(function (c) {
      [2, 3].forEach(function (st) {
        o[st][c] = s95[c].map(function (v, i) { if (i >= 5) return v; var r = Math.abs(s80[c][i]) > 0 ? Math.abs(v / s80[c][i]) : 1; return Math.round(v * Math.pow(r, (st === 2 ? 15 : 25) / 15)); });
      });
    });
    return o;
  })();

  
  var IMG = 'assets/icons/items/原石碎片.png';
  Z.H.forEach(function (h) {
    if (!DB.items[idOf(h.k)]) DB.items[idOf(h.k)] = { n: '黃道星卡・' + h.n, type: 'misc', c: 'text-yellow-200', img: 'assets/icons/zodiac/zd_card_' + h.k + '.webp', p: 0, gachaWeight: 0, weight: 0, noSell: true,
      d: h.g + '留下的星卡。到席琳神殿 星鑄師 艾琳娜登錄，放進星卡格（不算裝備）。效果（星卡／裂界／歸一）：' + [1, 2, 3].map(function (st) { return descOf(h.k, st); }).join('／') + '；在次元裂縫裡效果 ×1.5。重複的可以拿來升裂界、歸一。' };
  });
  if (DB.items[OLD]) DB.items[OLD].d = '守宮者身上留下的星卡（還沒分宮的舊版）。到席琳神殿 星鑄師 艾琳娜，可以換成任一宮的黃道星卡。';

  
  var store = function (p) { p = p || P(); if (!p) return { st: {} }; var s = p.afkStarCard && typeof p.afkStarCard === 'object' ? p.afkStarCard : (p.afkStarCard = {}); if (!s.st || typeof s.st !== 'object') s.st = {}; return s; };
  var on = function (p) { return !!(p && !p.classicMode); };
  var curK = function (p) { p = p || P(); if (!on(p)) return null; var s = store(p); return s.eq && FX[s.eq] && (s.st[s.eq] || 0) >= 1 ? s.eq : null; };
  var A = function (k) { var p = P(), c = curK(p); if (!c || c !== k) return null; return valOf(k, store(p).st[k], inRift()); };
  var fire = function (k) { var h = HN[k]; if (!X || !h) return; try { X.pop('zdsc_' + k, 'assets/icons/zodiac/zd_card_' + k + '.webp', '星卡・' + h.n, '#fde68a'); X.note('zdsc_' + k, '<span style="color:#fde68a">✦【星卡・' + esc(h.n) + '】</span>' + esc(descOf(k, store().st[k], inRift()))); } catch (e) {} };
  var recalc = function () { try { if (typeof recomputeStats === 'function') recomputeStats(); else if (typeof calcStats === 'function') calcStats(); } catch (e) {} };

  
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = P(), k = curK(p);
        if (p && p.d && k && STD && !(W.__afkNoFloor && W.__afkNoFloor())) {   
          var std = (STD[store(p).st[k]] || {})[p.cls], d = p.d;
          if (std) { d.dr = Math.max(Number(d.dr) || 0, std[1]); d.mr = Math.max(Number(d.mr) || 0, std[2]); d.ac = Math.min(Number(d.ac) || 0, std[3]); d.er = Math.max(Number(d.er) || 0, std[4]); d.extraDmg = Math.max(Number(d.extraDmg) || 0, std[5]); d.extraHit = Math.max(Number(d.extraHit) || 0, std[6]); }
        }
      } catch (e) { console.warn('[AFK-starcard]', e); }
      return r;
    };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) {
    if (!p || p !== P() || !STD || (W.__afkNoFloor && W.__afkNoFloor())) return; var k = curK(p); if (!k) return;
    var std = (STD[store(p).st[k]] || {})[p.cls]; if (std) p.mhp = Math.max(p.mhp || 0, std[0]);
  });
  
  (W.__afkErodeCuts = W.__afkErodeCuts || []).push(function (p) { var a = A('aquarius'); return a ? Math.min(0.9, a.pct / 100) : 0; });

  
  var DEB = ['stun', 'freeze', 'stone', 'poison', 'burn', 'scald', 'bleed', 'sleep', 'silence', 'paralyze', 'magicseal', 'armorBreak', 'slowAtk', 'bind',
    'blind', 'weaken', 'disease', 'potionFrost', 'foulWater', 'slow', 'broken', 'confuse', 'panic', 'terror', 'fragile', 'curse', 'decay', 'mrhalf'];
  var g = { ariesAt: 0, charged: false, shell: 0, shellAt: 0, virgoAt: 0, libraAt: 0, lastDeb: {} };
  if (X) {
    X.on('taken', function (ent, dmg, mob) {
      var p = P(); if (!p || ent !== p || !(dmg > 0) || !curK(p)) return dmg;
      var cc = A('cancer'); if (cc && mob && mob.boss) dmg *= 1 - Math.min(90, cc.pct) / 100;
      if (A('taurus') && g.shell > 0) { var ab = Math.min(g.shell, dmg); g.shell -= ab; dmg -= ab; }
      return dmg;
    });
    X.on('dealt', function (actor, target, v, opt) {
      var p = P(); if (!p || !(v > 0) || !target) return v;
      var k = curK(p); if (!k) return v;
      opt = opt || {};
      if (actor !== p) { var pi = A('pisces'); return pi ? v * (1 + pi.pct / 100) : v; }
      var m = 1, t = tk();
      var ar = A('aries'); if (ar && opt.packet && g.charged) { g.charged = false; m *= ar.pct / 100; fire('aries'); }
      var ge = A('gemini'); if (ge && opt.packet && rnd() < ge.ch / 100) { m *= 2; fire('gemini'); }
      var le = A('leo'); if (le && p.mhp > 0) m *= 1 + Math.floor(Math.max(0, 1 - p.hp / p.mhp) * 10) * le.per / 100;
      var sa = A('sagittarius'); if (sa && opt.kind === 'ranged') m *= 1 + sa.pct / 100;
      var cp = A('capricorn');
      if (cp && target.boss && target.hp > 0) {
        var r = (target.curHp - v * m) / target.hp, mk = target._zdCapMk || (target._zdCapMk = {});
        [0.7, 0.4].forEach(function (th) { if (!mk[th] && r <= th) { mk[th] = 1; target._zdCapUntil = t + 100; fire('capricorn'); } });
        if ((target._zdCapUntil || 0) > t) m *= 1 + cp.pct / 100;
      }
      if (A('scorpio') && !target._dead) { target._zdVenom = Math.min(10, (target._zdVenom || 0) + 1); target._zdVenomUntil = t + 50; }
      return v * m;
    });
    X.on('tick', function () {
      var p = P(), k = curK(p); if (!p || !k || p.dead) { g.lastDeb = {}; return; }
      var t = tk(), fight = X.inCombat();
      var ar = A('aries'); if (ar && !g.charged && t >= g.ariesAt) { g.charged = true; g.ariesAt = t + 200; }
      var ta = A('taurus'); if (ta) { if (t >= g.shellAt) { g.shellAt = t + 300; g.shell = Math.floor((p.mhp || 0) * ta.pct / 100); } } else g.shell = 0;
      var vi = A('virgo'), stt = p.statuses;
      if (vi && stt) {
        DEB.forEach(function (d) { var v = Number(stt[d]) || 0, pv = Number(g.lastDeb[d]) || 0; if (v > 0 && v > pv) { v = Math.max(pv, Math.max(1, Math.round(v * (1 - Math.min(90, vi.dur) / 100)))); stt[d] = v; } g.lastDeb[d] = v; });
        if (fight && t >= g.virgoAt) { var any = false; DEB.forEach(function (d) { if ((Number(stt[d]) || 0) > 0) { stt[d] = 0; any = true; } }); if (any) { g.virgoAt = t + 250; g.lastDeb = {}; fire('virgo'); } }
      } else g.lastDeb = {};
      var lb = A('libra');
      if (lb && fight && t >= g.libraAt) {
        g.libraAt = t + 300;
        var ents = [p].concat(GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed && a.curHp > 0; }));
        if (ents.length > 1) {
          var rs = ents.map(function (e) { return (e === p ? p.hp : e.curHp) / (e.mhp || 1); }), avg = rs.reduce(function (s, x) { return s + x; }, 0) / rs.length, did = false;
          ents.forEach(function (e, i) { if (rs[i] >= avg) return; var nr = Math.min(avg, rs[i] + lb.cap / 100), hp = Math.floor((e.mhp || 0) * nr); if (e === p) { if (hp > p.hp) { p.hp = Math.min(p.mhp, hp); did = true; } } else if (hp > e.curHp) { e.curHp = Math.min(e.mhp, hp); did = true; } });
          if (did) fire('libra');
        }
      }
      var sc = A('scorpio');
      if (sc && t % 10 === 0) {
        ((typeof mapState !== 'undefined' && mapState.mobs) || []).slice().forEach(function (m) {
          if (!m || m._dead || !(m._zdVenom > 0)) return;
          if ((m._zdVenomUntil || 0) < t) { m._zdVenom = 0; return; }
          X.hitMob(m, (m.hp || 0) * sc.per / 100 * m._zdVenom);
        });
      }
    });
  }
  

  
  var act = function (cmd) {
    var p = P(); if (!on(p)) return; var s = store(p), a = String(cmd || '').split(':'), op = a[0], k = a[1];
    if (k && !FX[k]) return; var h = HN[k], nm = h ? h.n : '';
    if (op === 'reg') {
      if ((s.st[k] || 0) >= 1) return; if (cnt(idOf(k)) < 1) { sys('<span class="text-amber-300">沒有黃道星卡・' + esc(nm) + '。</span>'); return; }
      take(idOf(k), 1); s.st[k] = 1; if (!s.eq) s.eq = k;
      sys('<span class="font-bold" style="color:#fde68a">✦ 黃道星卡・' + esc(nm) + ' 登錄好了。</span>');
    } else if (op === 'up') {
      var st = s.st[k] || 0, c = UP[st + 1]; if (!st || !c) return;
      if ((c.dim || c.core) && W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
      if (cnt(idOf(k)) < c.card || cnt(SAND) < c.sand || cnt(DIM) < c.dim || (c.core && cnt(CORE) < c.core)) { sys('<span class="text-amber-300">材料不夠。</span>'); return; }
      take(idOf(k), c.card); take(SAND, c.sand); take(DIM, c.dim); if (c.core) take(CORE, c.core);
      s.st[k] = st + 1; sys('<span class="font-bold" style="color:' + COLOR[st + 1] + '">✦ 黃道星卡・' + esc(nm) + ' 升到「' + STAGE[st + 1] + '」！</span>');
    } else if (op === 'eq') {
      if ((s.st[k] || 0) < 1) return; s.eq = s.eq === k ? null : k;
      sys(s.eq ? '星卡格放入：黃道星卡・' + esc(nm) + '。' : '星卡格清空了。');
      g.charged = false; g.shell = 0; g.lastDeb = {};
    } else if (op === 'old') {
      if (cnt(OLD) < 1) return; take(OLD, 1); try { gainItem(idOf(k), 1, true, true); } catch (e) {}
      sys('舊的黃道星卡換成了 黃道星卡・' + esc(nm) + '。');
    } else return;
    recalc(); try { saveGame(); } catch (e) {}
  };

  var fm = function (n) { return Number(n || 0).toLocaleString(); };
  var nmI = function (id) { return (DB.items[id] || {}).n || id; };
  var npcHtml = function (p) {
    if (!on(p)) return '';
    var s = store(p), KT = W.__afkNpcKit, rift = inRift(), h = '<div class="ax-h" style="margin-top:10px">✦ 星卡格</div>';
    h += '<div class="ax-note">星卡格一次放一張黃道星卡，不算裝備（不佔裝備欄、不算重量、不能強化）。守宮者偶爾留下自己那一宮的星卡；登錄要用掉 1 張，重複的拿來升級。放著的那張有保底：HP、傷害減免、魔防、AC、迴避不到下限時，直接補到下限（下限依職業而定；星卡、裂界、歸一一階比一階高）。在次元裂縫裡效果 ×1.5' + (rift ? '（你現在在裂縫裡）' : '') + '。</div>';
    var oldN = cnt(OLD);
    if (oldN > 0) h += '<div class="ax-note" style="color:#fde68a">你有 ' + oldN + ' 張還沒分宮的舊黃道星卡：在下面各宮按「換這宮」換一張。</div>';
    Z.H.forEach(function (x) {
      var st = s.st[x.k] || 0, have = cnt(idOf(x.k)), c = UP[st + 1], btns = [];
      if (!st) btns.push(['reg:' + x.k, '登錄', have >= 1]);
      else {
        btns.push(['eq:' + x.k, s.eq === x.k ? '取下' : '放入', true]);
        if (c) btns.push(['up:' + x.k, '升' + STAGE[st + 1], have >= c.card && cnt(SAND) >= c.sand && cnt(DIM) >= c.dim && (!c.core || cnt(CORE) >= c.core)]);
      }
      if (oldN > 0) btns.push(['old:' + x.k, '換這宮', true]);
      var req = c && st ? '<span class="ax-desc">升' + STAGE[st + 1] + '：本卡 ' + have + '/' + c.card + '、' + esc(nmI(SAND)) + ' ' + fm(cnt(SAND)) + '/' + c.sand + (c.core ? '、' + esc(nmI(CORE)) + ' ' + cnt(CORE) + '/' + c.core : '') + '、' + esc(nmI(DIM)) + ' ' + fm(cnt(DIM)) + '/' + fm(c.dim) + '</span>' : (st ? '' : '<span class="ax-desc">持有 ' + have + ' 張</span>');
      h += KT.rowHtml({ key: 'sc' + x.k, name: (s.eq === x.k ? '★ ' : '') + '黃道星卡・' + esc(x.n) + (st ? '（' + STAGE[st] + '）' : '（未登錄）'), color: st ? COLOR[st] : '#a8a29e',
        desc: esc(descOf(x.k, Math.max(1, st), rift)) + (st && st < 3 ? '<br><span style="color:#a8a29e">' + STAGE[st + 1] + '：' + esc(descOf(x.k, st + 1, rift)) + '</span>' : ''), req: req, btns: btns }, 'data-sc');
    });
    return h;
  };
  
  document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest && ev.target.closest('button[data-sc]'); if (!b || b.disabled) return;
    var box = b.closest('#afk-zd-elena'); if (!box) return;
    ev.stopPropagation(); act(b.getAttribute('data-sc'));
    try { var div = box.parentNode; if (W.__afkZodiac && W.__afkZodiac.repaint) W.__afkZodiac.repaint(div); } catch (e) {}
  }, true);

  W.__afkStarCard = { FX: FX, UP: UP, STAGE: STAGE, STD: STD, RIFT: RIFT, idOf: idOf, valOf: valOf, descOf: descOf, store: store, cur: curK, act: act, npcHtml: npcHtml, OLD: OLD };
  try { console.log('[AFK-starcard] 已載入：黃道星卡'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-starcard.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.enabled && !T.enabled('rift2')) return;
  if (typeof DB === 'undefined' || !DB.items) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var say = function (h, silent) { try { if (!silent && typeof logSys === 'function' && !S().ff) logSys(h); } catch (e) {} };
  var GD = function () { return W.__afkGdTune || {}; };
  var R2 = function () { return W.__afkRift2 || null; };
  var inRift = function () { var s = S(); return !!(s.riftRun && typeof mapState !== 'undefined' && mapState && mapState.current === 'rift_battle'); };
  var gdOn = function () { return inRift() && S()._r2Mode === 'gd'; };
  
  W.__afkGdRiftOn = function () { return gdOn() && !!S()._r2GdElite; };
  W.__afkNoFloor = function () { return W.__afkGdRiftOn(); };
  var mins = function () { var r = R2(); try { return r && r.minutes ? r.minutes() : 0; } catch (e) { return 0; } };
  var step = function (m, from, every, st, max) { return m < from ? 0 : Math.min(max, st * (1 + Math.floor((m - from) / every))); };

  
  var rec = function (p) { var r = p._gdSup; if (!r || typeof r !== 'object') r = p._gdSup = { buf: {}, cd: {} }; r.buf = r.buf || {}; r.cd = r.cd || {}; return r; };
  var buf = function (k, p) { p = p || P(); if (!p || !inRift()) return false; var b = (p._gdSup && p._gdSup.buf) || {}; return (b[k] || 0) > tk(); };

  
  var healCut = function () { if (!gdOn()) return 0; var g = GD(), c = step(mins(), g.healFrom, g.healEvery, g.healStep, g.healMax); if (!c) return 0; if (buf('holy2') || buf('purify')) return 0; if (buf('holy1')) c /= 2; return c; };
  var dmgCut = function () { if (!gdOn()) return 0; var g = GD(), c = step(mins(), g.dmgFrom, g.dmgEvery, g.dmgStep, g.dmgMax); if (!c) return 0; if (buf('will2')) return 0; if (buf('will1')) c /= 2; return c; };
  W.__afkGdHealMult = function () { return 1 - healCut(); };
  W.__afkGdCuts = function () { return { heal: healCut(), dmg: dmgCut(), res: gdOn() ? Math.floor(mins() / (GD().resEvery || 5)) * (GD().resStep || 50) : 0 }; };
  var party = function (t) { var p = P(); if (!p || !t) return false; if (t === p) return true; if ((p.allies || []).indexOf(t) >= 0) return true; try { if (typeof petsOutList === 'function' && petsOutList().indexOf(t) >= 0) return true; } catch (e) {} return false; };

  if (typeof W.foulWaterHealMult === 'function') {
    var oFw = W.foulWaterHealMult;
    W.foulWaterHealMult = function (t) { var m = oFw.apply(this, arguments); try { var c = healCut(); if (c && party(t)) m *= 1 - c; } catch (e) {} return m; };
    try { (0, eval)('foulWaterHealMult = window.foulWaterHealMult'); } catch (e) {}
  }
  var hookObj = function () {
    var RR = W.AFK_RELIC_RUNTIME;
    if (RR && typeof RR.foreignHeal === 'function' && !RR.foreignHeal.__gd) {
      var oF = RR.foreignHeal, f = function (actor, amount, source) { var v = oF.apply(this, arguments); try { var c = healCut(); if (c && source === 'potion' && v > 0) v = Math.max(1, Math.floor(v * (1 - c))); } catch (e) {} return v; };
      f.__gd = true; try { RR.foreignHeal = f; } catch (e) {}
    }
    var RC = W.AFK_RELIC_COMPANIONS;
    if (RC && typeof RC.regenAmount === 'function' && !RC.regenAmount.__gd) {
      var oR = RC.regenAmount, g = function (owner, value, kind) { var v = oR.apply(this, arguments); try { var c = healCut(); if (c && kind === 'hp' && v > 0) v = v * (1 - c); } catch (e) {} return v; };
      g.__gd = true; try { RC.regenAmount = g; } catch (e) {}
    }
    var C = W.AFK_CARD_COMBAT;
    if (C && typeof C.damage === 'function' && !C.damage.__gd) {
      var oD = C.damage, h = function (actor, target, amount, opt) {
        try {
          if (inRift() && actor && !actor.mobId && target && target.mobId && amount > 0) {
            var k = 1 - dmgCut(); if (buf('rage')) k *= 1 + SUP.rage.v;
            if (k !== 1) amount = Math.max(1, Math.floor(amount * k));
          }
        } catch (e) {}
        return oD.call(this, actor, target, amount, opt);
      };
      h.__gd = true; C.damage = h;
    }
  };
  hookObj(); W.addEventListener('load', hookObj);

  
  var RES5 = ['resNone', 'resFire', 'resWater', 'resWind', 'resEarth'];
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try { var p = P(); if (p && p.d && gdOn()) { var cut = W.__afkGdCuts().res; if (cut) RES5.forEach(function (k) { p.d[k] = (Number(p.d[k]) || 0) - cut; }); } } catch (e) {}
      return r;
    };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }

  
  
  var SUP = {
    iron:   { id: 'afk_rift_iron',   n: '鐵壁藥劑',   c: 150,  sec: 30, cd: 60,  v: 0.30, d: '30 秒內，你與傭兵受到的傷害 −30%。冷卻 60 秒。頭目時空暴走時會自動使用。' },
    ward:   { id: 'afk_rift_ward',   n: '時之庇護',   c: 400,  sec: 3,  cd: 120,          d: '你與傭兵無敵 3 秒（真實傷害也擋）。冷卻 120 秒。' },
    spring: { id: 'afk_rift_spring', n: '生命之泉',   c: 200,  sec: 30, cd: 60,  v: 0.03, d: '30 秒內，你與傭兵每秒回復最大 HP 的 3%。冷卻 60 秒。頭目時空暴走時會自動使用。' },
    cut:    { id: 'afk_rift_cut',    n: '裂隙斬殺符', c: 300,            cd: 30,           d: '直接擊殺目前的目標（只能對一般怪物用，不能對頭目用）。冷卻 30 秒。' },
    bcut:   { id: 'afk_rift_bcut',   n: '頭目斬殺符', c: 1000,           cd: 300, v: 0.30, w: 0.20, d: '目前的目標是頭目時：HP 30% 以下直接擊殺；30% 以上扣它最大 HP 的 20%。冷卻 300 秒。' },
    rage:   { id: 'afk_rift_rage',   n: '狂戰藥劑',   c: 250,  sec: 30, cd: 90,  v: 0.30, d: '30 秒內，你與傭兵造成的傷害 +30%。冷卻 90 秒。' },
    flow:   { id: 'afk_rift_flow',   n: '魔力洪流',   c: 150,  sec: 30, cd: 90,           d: '30 秒內施放技能不消耗 MP。冷卻 90 秒。' },
    purify: { id: 'afk_rift_purify', n: '淨化之光',   c: 300,  sec: 10, cd: 120,          d: '清除負面狀態，10 秒內免疫負面狀態；這 10 秒內「GD之子的期待」的治療降低不生效。冷卻 120 秒。' },
    glass:  { id: 'afk_rift_glass',  n: '時之沙漏',   c: 350,  sec: 30, cd: 120,          d: '頭目的時空暴走歸零，30 秒內不再累積。冷卻 120 秒。' },
    feather:{ id: 'afk_rift_feather',n: '復活之羽',   c: 800,                             d: '你倒下時，以 50% HP 原地站起來一次（帶著就會自動生效；每一場最多一次）。' },
    will1:  { id: 'afk_rift_will1',  n: '不屈戰意',   c: 1000, sec: 60, cd: 180,          d: '60 秒內，「GD之子的期待」的傷害降低減半。冷卻 180 秒。' },
    will2:  { id: 'afk_rift_will2',  n: '破界戰意',   c: 2000, sec: 60, cd: 300,          d: '60 秒內，「GD之子的期待」的傷害降低不生效。冷卻 300 秒。' },
    holy1:  { id: 'afk_rift_holy1',  n: '聖泉祝福',   c: 1000, sec: 60, cd: 180,          d: '60 秒內，「GD之子的期待」的治療降低減半。冷卻 180 秒。' },
    holy2:  { id: 'afk_rift_holy2',  n: '聖泉恩典',   c: 2000, sec: 60, cd: 300,          d: '60 秒內，「GD之子的期待」的治療降低不生效。冷卻 300 秒。' }
  };
  var ORDER = ['iron', 'ward', 'spring', 'cut', 'bcut', 'rage', 'flow', 'purify', 'glass', 'feather', 'will1', 'will2', 'holy1', 'holy2'];
  var BY_ID = {}; ORDER.forEach(function (k) { BY_ID[SUP[k].id] = k; });
  var A = function () { return W.AFK_TTMI_ITEMS || null; };
  (function define() {
    var a = A(), img = function (sid) { try { var id = a && a.resolve ? a.resolve(sid) : null, d = id && DB.items[id]; return (d && d.img) || ''; } catch (e) { return ''; } };
    var IMG = { iron: 12035, ward: 12038, spring: 12030, cut: 12038, bcut: 12038, rage: 12031, flow: 12034, purify: 12038, glass: 12033, feather: 12029, will1: 12032, will2: 12032, holy1: 12030, holy2: 12030 };
    ORDER.forEach(function (k) {
      var s = SUP[k];
      if (!DB.items[s.id]) DB.items[s.id] = { n: s.n + '（裂痕專用）', type: 'misc', req: 'all', gachaWeight: 0, p: 0, ttmiRiftOnly: true, noTrade: true, eff: 'ttmi_item', c: 'text-violet-300', img: img(IMG[k]) };
      DB.items[s.id].d = s.d + ' 僅限時空裂痕內使用，離場後消失。';
      DB.items[s.id].ttmiCost = s.c; DB.items[s.id].img = 'assets/icons/rift-supply/rift_' + k + '.webp';   
      if (a && typeof a.addRift === 'function') a.addRift(s.id);
    });
  })();
  var cdLeft = function (p, k) { var c = rec(p).cd; return Math.max(0, (c[k] || 0) - tk()); };
  var consume = function (p, it) { it.cnt = (it.cnt || 1) - 1; if (it.cnt <= 0) p.inv.splice(p.inv.indexOf(it), 1); };
  var target = function (boss) {
    var ms = (typeof mapState !== 'undefined' && mapState && mapState.mobs) || [], i = mapState.targetIdx;
    var ok = function (m) { return m && !m._dead && (m.curHp || 0) > 0 && m.race !== '建築' && !!m.boss === boss; };
    if (i >= 0 && ok(ms[i])) return i;
    for (var j = 0; j < ms.length; j++) if (ok(ms[j])) return j;
    return -1;
  };
  var finish = function (idx) { var m = mapState.mobs[idx]; m.curHp = 0; try { if (typeof W.killMob === 'function') W.killMob(idx); } catch (e) { console.warn('[AFK-gdrift] kill', e); } };
  var use = function (it, silent) {
    var p = P(), k = it && BY_ID[it.id]; if (!k || !p) return null;
    var s = SUP[k], r = rec(p), t = tk();
    if (!inRift()) { say('<span class="text-amber-300">' + s.n + '只能在時空裂痕裡使用。</span>', silent); return false; }
    if (p.dead) return false;
    if (k === 'feather') { say('<span class="text-amber-300">復活之羽帶著就會在你倒下時自動生效。</span>', silent); return false; }
    var left = cdLeft(p, k); if (left > 0) { say('<span class="text-amber-300">' + s.n + '還在冷卻（' + Math.ceil(left / 10) + ' 秒）。</span>', silent); return false; }
    if (k === 'cut' || k === 'bcut') {
      var idx = target(k === 'bcut'); if (idx < 0) { say('<span class="text-amber-300">' + (k === 'bcut' ? '目前沒有頭目可以用。' : '目前沒有一般怪物可以用（不能對頭目用）。') + '</span>', silent); return false; }
      var m = mapState.mobs[idx];
      if (k === 'cut' || (m.curHp || 0) <= (m.hp || 1) * s.v) { finish(idx); say('<span class="font-bold" style="color:#f0abfc;">✦ ' + s.n + '：' + esc(m.n) + ' 被直接斬殺了。</span>', silent); }
      else { m.curHp = Math.max(1, Math.floor((m.curHp || 0) - (m.hp || 0) * s.w)); say('<span class="font-bold" style="color:#f0abfc;">✦ ' + s.n + '：' + esc(m.n) + ' 被削去最大 HP 的 ' + Math.round(s.w * 100) + '%。</span>', silent); }
    } else if (k === 'glass') {
      var R = R2(); try { if (R && R.calm) R.calm(); } catch (e) {}
      r.buf[k] = t + s.sec * 10;
    } else if (k === 'purify') {
      try { var RS = W.__afkRiftSupply; var st = p.statuses || {}; Object.keys(st).forEach(function (x) { if (/^(stun|freeze|stone|paralyze|sleep|silence|magicseal|poison|venom|deadlyPoison|burn|scald|evilAura|weaken|disease|blind|potionFrost|foulWater|slow|slowAtk|bind|bleed|curse|fear|confuse|mrDown|acDown)$/.test(x) && st[x] > 0) st[x] = 0; }); } catch (e) {}
      p._afkRiftImmune = Math.max(p._afkRiftImmune || 0, t + s.sec * 10);   
      r.buf[k] = t + s.sec * 10;
    } else {
      r.buf[k] = t + s.sec * 10;
    }
    if (s.cd) r.cd[k] = t + s.cd * 10;
    consume(p, it);
    try { if (typeof renderTabs === 'function' && !silent) renderTabs(); } catch (e) {}
    say('使用了 ' + DB.items[it.id].n + '。', silent);
    return true;
  };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uidv, silent) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uidv; });
      if (it && BY_ID[it.id]) { try { return use(it, silent); } catch (e) { console.warn('[AFK-gdrift]', e); return false; } }
      return oUse.apply(this, arguments);
    };
    try { (0, eval)('useItem = window.useItem'); } catch (e) {}
  }
  
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent) { if (!party(ent)) return 1; if (buf('ward')) return 0; return buf('iron') ? 1 - SUP.iron.v : 1; });
  var hookTrue = function () {
    var o = W.__afkTrueCut; if (o && o.__gd) return;
    var f = function (t, dmg) { var v = typeof o === 'function' ? o.apply(this, arguments) : dmg; try { if (v > 0 && party(t) && buf('ward')) v = 0; } catch (e) {} return v; };
    if (o) Object.keys(o).forEach(function (k) { f[k] = o[k]; });   
    f.__gd = true; W.__afkTrueCut = f;
  };
  hookTrue(); W.addEventListener('load', hookTrue);
  
  if (typeof W.killPlayer === 'function') {
    var oKill = W.killPlayer;
    W.killPlayer = function () {
      try {
        var p = P(), s = S();
        if (p && inRift() && s._gdFeather !== s.riftStartMs) {
          var it = (p.inv || []).find(function (x) { return x && x.id === SUP.feather.id && !x.lock && x.cnt > 0; });
          if (it) {
            s._gdFeather = s.riftStartMs; consume(p, it);
            p.hp = Math.max(1, Math.floor((p.mhp || 1) * 0.5)); p.dead = false;
            say('<span class="font-bold" style="color:#f0abfc;">🪶 復活之羽燃燒起來——你以一半的 HP 重新站了起來。</span>');
            try { if (typeof updateUI === 'function') updateUI(); } catch (e) {}
            return;
          }
        }
      } catch (e) { console.warn('[AFK-gdrift] feather', e); }
      return oKill.apply(this, arguments);
    };
    try { (0, eval)('killPlayer = window.killPlayer'); } catch (e) {}
  }
  
  var find = function (p, k) { var id = SUP[k].id; return (p.inv || []).find(function (x) { return x && x.id === id && !x.lock && x.cnt > 0; }); };
  var second = function (p) {
    var R = R2(), en = null; try { en = R && R.enrage ? R.enrage() : null; } catch (e) {}
    if (en && en.pct > 0) ['iron', 'spring'].forEach(function (k) { if (!buf(k, p) && cdLeft(p, k) <= 0) { var it = find(p, k); if (it) use(it, true); } });
    if (buf('spring', p)) {
      var hm = W.__afkGdHealMult();
      [p].concat(GiranPartyView.combatAllies(p)).forEach(function (t) {
        if (!t || t._downed || t.dead) return; var mh = Number(t.mhp) || 0, add = Math.max(1, Math.floor(mh * SUP.spring.v * hm));
        if (t === p) p.hp = Math.min(p.mhp, (p.hp || 0) + add); else if ((t.curHp || 0) > 0) t.curHp = Math.min(mh, (t.curHp || 0) + add);
      });
    }
    if (buf('glass', p)) { try { if (en && en.pct > 0 && R.calm) R.calm(); } catch (e) {} }
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var r = oTick.apply(this, arguments);
      try {
        var p = P(); if (!p) return r;
        if (!inRift()) { if (p._gdSup) delete p._gdSup; return r; }
        if (buf('flow', p)) p.mp = p.mmp;   
        if (!p.dead && tk() % 10 === 0) second(p);
      } catch (e) { console.warn('[AFK-gdrift] tick', e); }
      return r;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }

  
  if (typeof W.renderRiftEntrance === 'function') {
    var oRender = W.renderRiftEntrance;
    W.renderRiftEntrance = function (container) {
      var r = oRender.apply(this, arguments);
      try {
        if (!container || typeof W.afkGdEnter !== 'function') return r;
        var p = P(), g = GD(), best = p && Number(p.afkGdBest) || 0;
        var div = document.createElement('div');
        div.className = 'rounded-lg p-3 text-sm leading-relaxed text-slate-200';
        div.style.cssText = 'background:#1a0b24cc;border:1px solid #c026d3';
        var elite = (function () { try { var D = W.__afkDimRift; return !!(D && D.canOpen && p && D.canOpen(p) === ''); } catch (e) { return false; } })();
        div.innerHTML = '<button type="button" id="afk-gd-enter" class="btn w-full py-3 text-lg font-bold text-white" style="background:#701a75;border:1px solid #f0abfc">🌀 GD之子的期待</button>'
          + '<div class="mt-2 text-xs text-slate-400">規則、難度與掉落請看 <a href="javascript:void(0)" class="underline text-sky-300" onclick="window.AFK_WIKI_API&&AFK_WIKI_API.goto({tab:\'rift\'})">📚 小百科「時空裂痕」</a></div>'   
          + '<div class="text-fuchsia-300">最久紀錄：' + (best ? Math.floor(best) + ' 分鐘' : '還沒有') + '</div>';
        (container.firstElementChild || container).appendChild(div);
        var b = div.querySelector('#afk-gd-enter'); if (b) b.onclick = function () { W.afkGdEnter(); };
      } catch (e) { console.warn('[AFK-gdrift] entrance', e); }
      return r;
    };
  }

  W.__afkGdRift = { SUP: SUP, ORDER: ORDER, use: use, healCut: healCut, dmgCut: dmgCut, buf: buf };
})();

}catch(e){try{console.error("[pack] afk-gdrift.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'dollrift', name: '魔法娃娃 7～10 階', group: '遊戲內容', desc: '次元裂縫的魔法娃娃：王之徽章換七階、王者鑽石卡抽八階、往上合成（魔法娃娃商人）' });
  if (T && !T.enabled('dollrift')) return;
  if (typeof DB === 'undefined' || !DB.items) return;
  var X = W.__afkProc;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { logSys(h); } catch (e) {} };
  var inRift = function () { try { return !!(W.__afkDimRift && W.__afkDimRift.on()); } catch (e) { return false; } };
  var BADGE = 'afk_mb_badge', BADGE_N = 1000, DRAW_N = 10, DRAW_RATE = 30, PITY = 10;
  var RATE = { 7: 50, 8: 30, 9: 10 };
  var CN = { 7: '七階', 8: '八階', 9: '九階', 10: '十階' }, COL = { 7: 'c-doll7', 8: 'c-doll8', 9: 'c-doll9', 10: 'c-doll10' };
  var BASE = { hpR: [25, 30, 35, 40], mpR: [12, 15, 18, 20], mhp: [200, 300, 400, 500], mr: [12, 15, 18, 20] };
  var EXP = [12, 15, 18, 22], EXP_RULE = 5;   
  
  var R = [
    { k: 'rule', n: '統御', cls: '王族', st: {}, fx: { ally: [4, 6, 8, 10] }, rift: { allyEro: [10, 15, 20, 25] },
      txt: function (i) { return '傭兵、召喚物造成的傷害 +' + this.fx.ally[i] + '%'; }, rtxt: function (i) { return '傭兵受到的地圖侵蝕扣血 −' + this.rift.allyEro[i] + '%'; } },
    { k: 'wall', n: '堅壁', cls: '騎士', st: { dr: [12, 15, 18, 22] }, fx: {}, rift: { ero: [8, 12, 16, 20] },
      txt: function (i) { return '傷害減免 +' + this.st.dr[i]; }, rtxt: function (i) { return '你受到的地圖侵蝕扣血 −' + this.rift.ero[i] + '%'; } },
    { k: 'arrow', n: '遠矢', cls: '妖精', st: { rangedDmg: [5, 6, 8, 10], rangedHit: [10, 12, 15, 20] }, fx: {}, rift: { light: [60, 50, 40, 30] },
      txt: function (i) { return '遠距離傷害 +' + this.st.rangedDmg[i] + '、遠距離命中 +' + this.st.rangedHit[i]; }, rtxt: function (i) { return '光蝕每 ' + this.rift.light[i] + ' 秒自動少 1 層'; } },
    { k: 'star', n: '星詠', cls: '法師', st: { mdmg: [6, 8, 10, 12], magicHit: [3, 4, 5, 6] }, fx: {}, rift: { magic: [5, 8, 11, 15] },
      txt: function (i) { return '魔法傷害 +' + this.st.mdmg[i] + '、魔法命中 +' + this.st.magicHit[i]; }, rtxt: function (i) { return '攻擊魔法造成的傷害 +' + this.rift.magic[i] + '%'; } },
    { k: 'shade', n: '影刃', cls: '黑暗妖精', st: {}, fx: { crit: [2, 3, 4, 5] }, rift: { boss: [4, 6, 8, 10] },
      txt: function (i) { return '近距離爆擊率 +' + this.fx.crit[i] + '%'; }, rtxt: function (i) { return '對頭目造成的傷害 +' + this.rift.boss[i] + '%'; } },
    { k: 'breath', n: '龍息', cls: '龍騎士', st: { meleeDmg: [5, 6, 8, 10], resFire: [15, 20, 25, 30], resWater: [15, 20, 25, 30], resWind: [15, 20, 25, 30], resEarth: [15, 20, 25, 30] }, fx: {}, rift: { eroStat: [10, 20, 30, 40] },
      txt: function (i) { return '近距離傷害 +' + this.st.meleeDmg[i] + '、火水風地抗性 +' + this.st.resFire[i]; }, rtxt: function (i) { return '地圖侵蝕造成的 AC、魔防、抗性下降 −' + this.rift.eroStat[i] + '%'; } },
    { k: 'dream', n: '幻夢', cls: '幻術士', st: { mdmg: [5, 6, 8, 10], abnormalResist: [5, 8, 11, 15] }, fx: {}, rift: { weight: [800, 1200, 1600, 2000] },
      txt: function (i) { return '魔法傷害 +' + this.st.mdmg[i] + '、異常狀態抵抗 +' + this.st.abnormalResist[i] + '%'; }, rtxt: function (i) { return '負重上限 +' + this.rift.weight[i].toLocaleString(); } },
    { k: 'will', n: '不屈', cls: '戰士', st: { meleeHit: [10, 12, 15, 20] }, fx: { mhpPct: [3, 4, 5, 6] }, rift: { heal: [6, 9, 12, 15] },
      txt: function (i) { return '最大 HP 再 +' + this.fx.mhpPct[i] + '%、近距離命中 +' + this.st.meleeHit[i]; }, rtxt: function (i) { return '受到的治療 +' + this.rift.heal[i] + '%'; } }
  ];
  var NAMES = {
    7: ['縫口的學徒', '天梯守衛', '搜尋之光', '監視之眼', '時之蛀蟲', '燃燼的礦工', '呼喊者', '守門影'],
    8: ['鏽蝕的鐘匠', '鐘擺守衛', '墜星', '裂痕的窺視者', '漂流墓船的船長', '熔岩挖掘者 博格', '映照者 米菈', '冬至夜的守門影'],
    9: ['無盡的守門者', '停擺之主 克羅諾斯塔', '星蝕者 艾斯崔亞', '最早的那一點光', '你的倒影', '深淵的大王烏賊', '次元裂隙', '時之沙的旅人'],
    10: ['縫口', '第一世的你', '織星者', '說書人', '第二世的你', '墮光天使 阿納金', '歸一之光', '縫天之人']
  };
  var ACT = { 9: 90, 10: 60 };   
  var idOf = function (t, k) { return 'doll_rift_' + t + '_' + k; };
  var imgOf = function (t, k, big) { return 'assets/doll/rift/doll_' + t + '_' + k + (big ? '_256' : '') + '.webp'; };
  var BY = {}, LIST = [], TIER_IDS = { 7: [], 8: [], 9: [], 10: [] };

  try { if (!document.getElementById('afk-dollrift-css')) { var cs = document.createElement('style'); cs.id = 'afk-dollrift-css';
    cs.textContent = '.c-doll8{color:#cbd5e1!important;text-shadow:0 0 1px #000,0 0 6px rgba(203,213,225,.55)}.c-doll9{color:#fcd34d!important;text-shadow:0 0 1px #000,0 0 7px rgba(252,211,77,.6)}.c-doll10{color:#e9d5ff!important;text-shadow:0 0 1px #000,0 0 6px rgba(168,85,247,.8),0 0 10px rgba(56,189,248,.45)}'
      + '.afk-dr-sec{margin:0 16px 12px;border:1px solid #6d28d9;border-radius:8px;background:rgba(15,10,30,.6);padding:10px 12px}.afk-dr-sec h4{font-weight:700;color:#c4b5fd;margin:0 0 6px}.afk-dr-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;background:rgba(2,6,23,.5);border:1px solid #334155;border-radius:6px;padding:7px 10px;margin:6px 0;font-size:13px}'
      + '.afk-dr-row button{padding:4px 10px;font-size:12px;font-weight:700;border-radius:6px;border:1px solid #7c3aed;background:#4c1d95;color:#f5f3ff}.afk-dr-row button:disabled{opacity:.45;cursor:not-allowed;background:#334155;border-color:#475569}'
      + '.afk-dr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:6px;margin-top:6px}.afk-dr-cell{text-align:center;font-size:11px;line-height:1.25;color:#cbd5e1;border:1px solid #334155;border-radius:6px;padding:4px 2px;background:#0b1020}.afk-dr-cell img{width:64px;height:64px;display:block;margin:0 auto 2px}.afk-dr-cell.off img{filter:grayscale(1) brightness(.45)}.afk-dr-cell b{display:block;color:#94a3b8;font-weight:400}.afk-dr-note{font-size:12px;color:#94a3b8;margin:2px 0}';
    (document.head || document.documentElement).appendChild(cs); } } catch (e) {}

  
  [7, 8, 9, 10].forEach(function (t) {
    var i = t - 7;
    R.forEach(function (r, ri) {
      var id = idOf(t, r.k), name = NAMES[t][ri];
      var d = { n: '魔法娃娃：' + name, type: 'acc', slot: 'doll', req: 'all', safe: 0, p: 0, doll: true, dollTier: t, noEnhance: true, gachaWeight: 0, c: COL[t], img: imgOf(t, r.k), afkRiftDoll: { t: t, k: r.k } };
      Object.keys(BASE).forEach(function (s) { d[s] = BASE[s][i]; });
      Object.keys(r.st).forEach(function (s) { d[s] = (d[s] || 0) + r.st[s][i]; });
      d.expBonus = EXP[i] + (r.k === 'rule' ? EXP_RULE : 0);
      var parts = ['HP 恢復 +' + BASE.hpR[i], 'MP 恢復 +' + BASE.mpR[i], '最大 HP +' + BASE.mhp[i], '魔防 +' + BASE.mr[i], '經驗值獲得量 +' + d.expBonus + '%', r.txt(i)];
      var rp = [r.rtxt(i)]; if (ACT[t]) rp.push('每 ' + ACT[t] + ' 秒自動發動「縫光」：全隊光蝕 −3 層、5 秒內地圖侵蝕暫停'); if (t === 10) rp.push('造成的傷害 +6%、受到的傷害 −6%');
      d.d = CN[t] + '魔法娃娃（次元裂縫・' + r.n + '）。' + parts.join('、') + '。在次元裂縫裡另外有：' + rp.join('；') + '。';
      if (!DB.items[id]) DB.items[id] = d; else { DB.items[id].expBonus = d.expBonus; DB.items[id].d = d.d; }
      var row = { id: id, t: t, i: i, k: r.k, r: r, n: name };
      BY[id] = row; LIST.push(row); TIER_IDS[t].push(id);
    });
  });

  
  var store = function (p) { p = p || P(); if (!p) return { pity: {}, draw: 0 }; var s = p.afkDollRift && typeof p.afkDollRift === 'object' ? p.afkDollRift : (p.afkDollRift = {}); if (!s.pity || typeof s.pity !== 'object') s.pity = {}; s.draw = Number(s.draw) || 0; s.seen = s.seen || {}; return s; };
  var cnt = function (id) { return typeof questCountId === 'function' ? questCountId(id) : 0; };
  var invTier = function (t) { var p = P(); if (!p) return []; return (p.inv || []).filter(function (it) { var r = it && BY[it.id]; return r && r.t === t && !it.lock && (it.cnt || 1) > 0; }); };
  var tierCount = function (t) { return invTier(t).reduce(function (s, it) { return s + (it.cnt || 1); }, 0); };
  var takeTier = function (t, n) {   
    var p = P(), out = [];
    for (var j = 0; j < p.inv.length && out.length < n; j++) { var it = p.inv[j], r = BY[it.id]; if (!r || r.t !== t || it.lock) continue; var c = it.cnt || 1, k = Math.min(c, n - out.length); for (var q = 0; q < k; q++) out.push(it.id); it.cnt = c - k; }
    p.inv = p.inv.filter(function (it) { return it.cnt == null || it.cnt > 0; });
    return out;
  };
  var diaCards = function () { var p = P(); if (!p) return 0; return (p.inv || []).reduce(function (s, it) { return s + (it && /^bcard_d_/.test(it.id) && !it.lock ? (it.cnt || 1) : 0); }, 0); };
  var takeDia = function (n) { var p = P(); for (var j = 0; j < p.inv.length && n > 0; j++) { var it = p.inv[j]; if (!/^bcard_d_/.test(it.id) || it.lock) continue; var k = Math.min(it.cnt || 1, n); it.cnt = (it.cnt || 1) - k; n -= k; } p.inv = p.inv.filter(function (it) { return it.cnt == null || it.cnt > 0; }); };
  var pick = function (t) { var a = TIER_IDS[t]; return a[Math.floor(Math.random() * a.length)]; };
  var give = function (id) { try { gainItem(id, 1, true, true); } catch (e) {} store().seen[id] = 1; };
  var nameHtml = function (id) { var d = DB.items[id] || {}; return '<span class="' + (d.c || '') + ' font-bold">' + esc(d.n || id) + '</span>'; };
  var after = function () { try { if (typeof _dollAfterChange === 'function') _dollAfterChange(); else { calcStats(); renderTabs(true); updateUI(); saveGame(); } } catch (e) {} var c = document.getElementById('interaction-content'); if (c && c.querySelector('#afk-dollrift')) try { W.renderCardSynth(c); } catch (e) {} };
  var ok = function () { var p = P(); return !!(p && !p.classicMode); };

  var exchange = function () {
    if (!ok()) return; if (cnt(BADGE) < BADGE_N) { sys('<span class="text-red-400">王之徽章不夠（要 ' + BADGE_N.toLocaleString() + ' 個）。</span>'); return; }
    questConsumeId(BADGE, BADGE_N); var id = pick(7); give(id);
    sys('<span class="text-violet-300 font-bold">🪆 王之徽章 ×' + BADGE_N.toLocaleString() + ' 換到了 </span>' + nameHtml(id) + '！'); after();
  };
  var draw = function () {
    if (!ok()) return; if (diaCards() < DRAW_N) { sys('<span class="text-red-400">王者鑽石卡不夠（要 ' + DRAW_N + ' 張）。</span>'); return; }
    takeDia(DRAW_N); var s = store(), sure = s.draw >= PITY - 1, win = sure || Math.random() * 100 < DRAW_RATE;
    if (win) { s.draw = 0; var id = pick(8); give(id); sys('<span class="text-slate-200 font-bold">🎴 王者鑽石卡 ×' + DRAW_N + '：抽中了 </span>' + nameHtml(id) + '！' + (sure ? '<span class="text-amber-300 text-xs">（保底）</span>' : '')); }
    else { s.draw++; sys('<span class="text-slate-400">🎴 王者鑽石卡 ×' + DRAW_N + '：沒有抽中……</span><span class="text-amber-300 text-xs">（保底 ' + s.draw + '/' + (PITY - 1) + '）</span>'); }
    after();
  };
  var synth = function (t) {
    t = +t; if (!ok() || !RATE[t]) return; if (tierCount(t) < 2) { sys('<span class="text-red-400">' + CN[t] + '魔法娃娃不足 2 隻（未鎖定、在背包）。</span>'); return; }
    var used = takeTier(t, 2), s = store(), pit = Number(s.pity[t]) || 0, sure = pit >= PITY - 1, win = sure || Math.random() * 100 < RATE[t];
    if (win) { s.pity[t] = 0; var id = pick(t + 1); give(id); sys('<span class="text-amber-200 font-bold">🪆 合成成功！</span>得到 ' + nameHtml(id) + '。' + (sure ? '<span class="text-amber-300 text-xs">（保底）</span>' : '')); }
    else { s.pity[t] = pit + 1; var back = used[Math.floor(Math.random() * used.length)]; give(back); sys('<span class="text-slate-400">🪆 合成失敗……</span>退還 ' + nameHtml(back) + '。<span class="text-amber-300 text-xs">（' + CN[t] + '保底 ' + s.pity[t] + '/' + (PITY - 1) + '）</span>'); }
    after();
  };

  
  var askAll = 0;
  var synthMany = function (t, n) {
    t = +t; n = +n || 0; askAll = 0; if (!ok() || !RATE[t]) return;
    if (tierCount(t) < 2) { sys('<span class="text-red-400">' + CN[t] + '魔法娃娃不足 2 隻（未鎖定、在背包）。</span>'); after(); return; }
    var s = store(), done = 0, win = 0, sure = 0, got = {}, back = 0;
    while ((n === 0 || done < n) && tierCount(t) >= 2 && done < 100000) {
      var used = takeTier(t, 2); if (used.length < 2) { used.forEach(give); break; }
      var pit = Number(s.pity[t]) || 0, sr = pit >= PITY - 1, w = sr || Math.random() * 100 < RATE[t];
      done++;
      if (w) { s.pity[t] = 0; win++; if (sr) sure++; var id = pick(t + 1); give(id); got[id] = (got[id] || 0) + 1; }
      else { s.pity[t] = pit + 1; back++; give(used[Math.floor(Math.random() * used.length)]); }
    }
    var gl = Object.keys(got).map(function (id) { return nameHtml(id) + (got[id] > 1 ? '×' + got[id] : ''); }).join('、');
    sys('<span class="text-amber-200 font-bold">🪆 ' + CN[t] + '合成 ×' + done + '：</span>成功 ' + win + ' 次' + (sure ? '（含保底 ' + sure + ' 次）' : '') + (gl ? '，得到 ' + gl : '') + '；失敗 ' + back + ' 次（退還 ' + back + ' 隻）。<span class="text-amber-300 text-xs">（' + CN[t] + '保底 ' + (Number(s.pity[t]) || 0) + '/' + (PITY - 1) + '）</span>');
    after();
  };
  var askMany = function (t) { askAll = +t; after(); };
  var noMany = function () { askAll = 0; after(); };
  var manyBtns = function (t, n) {
    var dis = n >= 2 ? '' : ' disabled';
    if (askAll === t) return '<div class="afk-dr-row" style="justify-content:flex-end;gap:6px"><span class="text-amber-300">把可用的' + CN[t] + '全部拿去合成？</span><button type="button" onclick="__afkDollRift.synthMany(' + t + ',0)">確定</button><button type="button" onclick="__afkDollRift.noMany()">取消</button></div>';
    return '<div class="afk-dr-row" style="justify-content:flex-end;gap:6px"><span class="text-slate-400 text-xs">一次合成</span>'
      + [10, 20, 30].map(function (k) { return '<button type="button" onclick="__afkDollRift.synthMany(' + t + ',' + k + ')"' + dis + '>×' + k + '</button>'; }).join('')
      + '<button type="button" onclick="__afkDollRift.askMany(' + t + ')"' + dis + '>全部</button></div>';
  };

  
  var panel = function () {
    if (!ok()) return '';
    var s = store(), b = cnt(BADGE), dc = diaCards(), h = '<div id="afk-dollrift" class="afk-dr-sec"><h4>🌀 七～十階魔法娃娃（次元裂縫）</h4>';
    h += '<div class="afk-dr-note">32 隻，每階 8 條路線。平常就有能力，在次元裂縫裡另外再多一種效果；九階以上會自動發動「縫光」。七階以上只能這裡換、抽、往上合成。</div>';
    h += '<div class="afk-dr-row"><span>👑 王之徽章 ' + BADGE_N.toLocaleString() + ' 個 → 隨機一隻<span class="c-doll7 font-bold">七階</span>　持有 <b class="' + (b >= BADGE_N ? 'text-green-400' : 'text-red-400') + '">' + b.toLocaleString() + '</b></span><button type="button" onclick="__afkDollRift.exchange()"' + (b >= BADGE_N ? '' : ' disabled') + '>兌換</button></div>';
    h += '<div class="afk-dr-row"><span>🎴 王者鑽石卡 ' + DRAW_N + ' 張抽一次 → ' + DRAW_RATE + '% 隨機一隻<span class="c-doll8 font-bold">八階</span>　持有 <b class="' + (dc >= DRAW_N ? 'text-green-400' : 'text-red-400') + '">' + dc + '</b>　保底 ' + s.draw + '/' + (PITY - 1) + '</span><button type="button" onclick="__afkDollRift.draw()"' + (dc >= DRAW_N ? '' : ' disabled') + '>抽一次</button></div>';
    [7, 8, 9].forEach(function (t) {
      var n = tierCount(t), p = Number(s.pity[t]) || 0;
      h += '<div class="afk-dr-row"><span>🪆 <span class="' + COL[t] + ' font-bold">' + CN[t] + '</span> 2 隻 → <span class="' + COL[t + 1] + ' font-bold">' + CN[t + 1] + '</span>（路線隨機）成功率 ' + RATE[t] + '%　可用 <b class="' + (n >= 2 ? 'text-green-400' : 'text-red-400') + '">' + n + '</b>　保底 ' + p + '/' + (PITY - 1) + '</span><button type="button" onclick="__afkDollRift.synth(' + t + ')"' + (n >= 2 ? '' : ' disabled') + '>合成</button></div>';
      h += manyBtns(t, n);
    });
    h += '<div class="afk-dr-note">失敗會吃掉 1 隻、退還 1 隻。同一階連續失敗 9 次，第 10 次必定成功（抽卡也一樣）。「×10／×20／×30／全部」是同一階連續合成好幾次，每次機率、保底都照算，娃娃不夠就停。鎖定的、放在倉庫的娃娃不會被拿去合成。</div>';
    [7, 8, 9, 10].forEach(function (t) {
      h += '<div class="afk-dr-note" style="margin-top:8px"><span class="' + COL[t] + ' font-bold">' + CN[t] + '</span></div><div class="afk-dr-grid">';
      TIER_IDS[t].forEach(function (id) { var r = BY[id], have = s.seen[id] || tierHas(id); h += '<div class="afk-dr-cell' + (have ? '' : ' off') + '" title="' + esc(DB.items[id].d) + '"><img src="' + imgOf(t, r.k) + '" alt="" loading="lazy">' + esc(r.n) + '<b>' + r.r.n + '</b></div>'; });
      h += '</div>';
    });
    return h + '</div>';
  };
  var tierHas = function (id) { var p = P(); if (!p) return false; if (p.eq && p.eq.doll && p.eq.doll.id === id) return true; return (p.inv || []).some(function (it) { return it && it.id === id; }); };
  if (typeof W.renderCardSynth === 'function') {
    var oR = W.renderCardSynth;
    W.renderCardSynth = function (div) {
      var r = oR.apply(this, arguments);
      try { if (div && ok()) { var old = div.querySelector('#afk-dollrift'); if (old) old.remove(); div.insertAdjacentHTML('beforeend', panel()); } } catch (e) { console.warn('[AFK-dollrift] panel', e); }
      return r;
    };
    try { (0, eval)('renderCardSynth = window.renderCardSynth'); } catch (e) {}
  }

  
  var cur = function () { var p = P(); if (!ok() || !p.eq || !p.eq.doll) return null; return BY[p.eq.doll.id] || null; };
  var V = function (row, grp, k) { return row && row.r[grp][k] ? row.r[grp][k][row.i] : 0; };
  
  if (typeof W.applyDollCursor === 'function') {
    var oCur = W.applyDollCursor;
    W.applyDollCursor = function () {
      var r = oCur.apply(this, arguments);
      try { if (cur()) { document.body.style.cursor = ''; document.body.classList.remove('has-doll-cursor'); var g = document.getElementById('doll-cursor-glow'); if (g) g.classList.remove('active'); } } catch (e) {}
      return r;
    };
    try { (0, eval)('applyDollCursor = window.applyDollCursor'); } catch (e) {}
  }
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      
      try { LIST.forEach(function (x) { if (x.k === 'dream') DB.items[x.id].weightCap = 0; }); var c0 = cur(); if (c0 && c0.k === 'dream' && inRift()) DB.items[c0.id].weightCap = V(c0, 'rift', 'weight'); } catch (e) {}
      var r = oRe.apply(this, arguments);
      try { var p = P(), c = cur(); if (p && p.d && c) { var cr = V(c, 'fx', 'crit'); if (cr) p.d.meleeCrit = (Number(p.d.meleeCrit) || 0) + cr; } } catch (e) {}
      return r;
    };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) { if (p !== P()) return; var c = cur(), v = V(c, 'fx', 'mhpPct'); if (v) p.mhp = Math.floor((p.mhp || 0) * (1 + v / 100)); });
  
  (W.__afkErodeCuts = W.__afkErodeCuts || []).push(function (p, x) {
    var c = cur(); if (!c || !inRift()) return 0;
    if (x === p) return V(c, 'rift', 'ero') / 100;
    return V(c, 'rift', 'allyEro') / 100;
  });
  W.__afkEroMult = function (p) { var c = cur(); return c && inRift() ? 1 - V(c, 'rift', 'eroStat') / 100 : 1; };
  var g = { lightAt: 0, actAt: 0, pauseUntil: 0 };
  W.__afkErodePaused = function () { return tk() < g.pauseUntil; };
  if (typeof W.foulWaterHealMult === 'function') {
    var oHeal = W.foulWaterHealMult;
    W.foulWaterHealMult = function (target) { var m = oHeal.apply(this, arguments); try { var c = cur(), p = P(); if (c && target === p && inRift()) m *= 1 + V(c, 'rift', 'heal') / 100; } catch (e) {} return m; };
    try { (0, eval)('foulWaterHealMult = window.foulWaterHealMult'); } catch (e) {}
  }
  var lightRec = function () { try { var D = W.__afkDimRift, p = P(); return D && D.rec ? D.rec(p) : null; } catch (e) { return null; } };
  if (X) {
    X.on('dealt', function (actor, target, v, opt) {
      var p = P(), c = cur(); if (!p || !c || !(v > 0)) return v;
      opt = opt || {};
      if (actor !== p) { var al = V(c, 'fx', 'ally'); return al ? v * (1 + al / 100) : v; }
      if (!inRift()) return v;
      var m = 1;
      var mg = V(c, 'rift', 'magic'); if (mg && opt.kind === 'magic') m *= 1 + mg / 100;
      var bs = V(c, 'rift', 'boss'); if (bs && target && target.boss) m *= 1 + bs / 100;
      if (c.t === 10) m *= 1.06;
      return v * m;
    });
    X.on('taken', function (ent, dmg) { var p = P(), c = cur(); if (!p || ent !== p || !c || c.t !== 10 || !inRift() || !(dmg > 0)) return dmg; return dmg * 0.94; });
    X.on('tick', function () {
      var p = P(), c = cur(); if (!p || !c || p.dead || !inRift()) return;
      var t = tk(), rc = lightRec();
      var lt = V(c, 'rift', 'light');
      if (lt && rc) { if (!g.lightAt) g.lightAt = t + lt * 10; if (t >= g.lightAt) { g.lightAt = t + lt * 10; if ((rc.light || 0) > 0) { rc.light--; try { calcStats(); } catch (e) {} } } }
      var a = ACT[c.t];
      if (a && X.inCombat()) {
        if (!g.actAt) g.actAt = t + a * 10;
        if (t >= g.actAt) {
          g.actAt = t + a * 10; g.pauseUntil = t + 50;
          if (rc && (rc.light || 0) > 0) { rc.light = Math.max(0, rc.light - 3); try { calcStats(); } catch (e) {} }
          try { X.pop('dollrift', imgOf(c.t, c.k), '縫光', '#c4b5fd'); X.note('dollrift', '<span style="color:#c4b5fd">🪆【縫光】</span>' + esc(c.n) + '：全隊光蝕 −3 層，5 秒內地圖侵蝕暫停。'); } catch (e) {}
        }
      }
    });
  }

  W.__afkDollRift = { EXP: EXP, EXP_RULE: EXP_RULE, synthMany: synthMany, askMany: askMany, noMany: noMany, R: R, NAMES: NAMES, LIST: LIST, BY: BY, TIER_IDS: TIER_IDS, RATE: RATE, BADGE_N: BADGE_N, DRAW_N: DRAW_N, DRAW_RATE: DRAW_RATE, PITY: PITY, ACT: ACT, CN: CN, COL: COL, BASE: BASE,
    idOf: idOf, imgOf: imgOf, store: store, exchange: exchange, draw: draw, synth: synth, panel: panel, cur: cur, tierCount: tierCount };
  try { console.log('[AFK-dollrift] 已載入：魔法娃娃 7～10 階（32 隻）'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-dollrift.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore, K = W.__afkNpcKit, DR = W.__afkDimRift;
  if (T && T.register) T.register({ id: 'riftdungeons', name: '次元裂縫的副本', group: '遊戲內容', desc: '席琳神殿 裂縫之門：哈汀、謀叛、時光、四龍、阿納金、封印戰、無盡的裂縫與五個新副本（要開著次元裂縫）' });
  if (T && !T.enabled('riftdungeons')) return;
  if (!L || !K || !DR || typeof DB === 'undefined' || !DB.maps) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var esc = L.esc, sys = L.sys, clog = L.clog;
  var dayKey = function () { return Math.floor((Date.now() + 8 * 3600000) / 86400000); };
  var weekKey = function () { return Math.floor((dayKey() + 3) / 7); };   
  var mobs = function () { return (typeof mapState !== 'undefined' && mapState.mobs) || []; };
  var MAP = 'afk_riftdg', TOWN = 'town_sherine', DOOM_TOWN = 'town_behemoth', backTown = TOWN, NPC_ID = 'npc_afk_riftgate', NPC_N = '裂縫之門';
  var IMG = 'assets/icons/items/', BLOOD = 'afk_blood_dia', REF = 65;
  var R = { allyHp: 0.25, pts: 10, ptsDay: 60, mobHpK: 0.3, riftHp: 1.5, mobRef: 125000, bossRef: 30000, hpT: { hardin: 1.3, treason: 1, past: 8, clock: 90, mirror: 220, dragons: 68, ship: 53, anakin1: 8, anakin2: 6, anakin3: 5, anakin4: 3.5, anakin5: 2.2, altar: 68, seal: 1.3, endless: 1 } };   

  
  var MAT = {
    afk_rd_sand: ['凝結的時之沙', '哈汀、謀叛、時光副本裂縫版留下的沙。時光副本的門票，也用在席琳遺骸淬鍊、之魂憶起。'],
    afk_rd_water: ['席琳的水之記憶', '謀叛、時光副本裡偶爾撿到的水滴，裡面有席琳的記憶。席琳遺骸淬鍊、之魂憶起用得到。'],
    afk_rd_scale: ['侵蝕龍鱗', '四龍副本・裂縫的龍身上剝下的鱗，還帶著裂縫的熱度。請好好保留。'],
    afk_rd_feather: ['焦黑的光羽', '傲慢之塔 91～100 樓的裂縫怪物、墮光天使身上落下的羽毛。10 片可以召喚墮光天使 阿納金。'],
    afk_rd_echo: ['號角的殘音', '阿納金第 3～5 形態留下的聲音。50 個可以在席琳神殿「藝能的守門人」開啟次元藝能的單人副本（號角）。'],
    afk_rd_thread: ['天空的縫線', '封印戰與無盡的裂縫留下的線，摸起來像星光。請好好保留。'],
    afk_rd_remnant: ['殷海薩的殘光', '封印戰、無盡的裂縫深處留下的光。50 個可以在席琳神殿「藝能的守門人」開啟次元藝能的單人副本（殘光）。'],
    afk_rd_pick: ['自選至高昇華支配強化石', '在席琳神殿「次元的鍛造師」換成任一種昇華支配強化石（武器／防具／飾品）。'],
    afk_rd_mirror: ['倒影之鏡', '倒影迴廊的鏡子。次元時空進化要用（10／15／20 個）；100 個可以在佩特拉後裔村「時光的引路人」換 1 個時光之鏡。'],
    afk_time_mirror: ['時光之鏡', '照得出過去的鏡子。次元遺物強化到 +3／+5 要 1／5 個、重抽 +3 套裝要 1 個；5 個可以在佩特拉後裔村「時光的引路人」那裡開啟時光副本；倒影之鏡 100 個換 1 個。'],
    afk_rd_ember: ['熾燼原石', '燃燼礦坑的鑽機挖出來的原石。50 個可以在席琳神殿「藝能的守門人」開啟次元藝能的單人副本（熾燼）。'],
    afk_rd_ink: ['深淵墨晶', '深淵的大王烏賊的墨凝成的晶體。50 個可以在席琳神殿「藝能的守門人」開啟次元藝能的單人副本（墨）。'],
    afk_rd_neptune: ['海神的鱗片', '漂流的墓船深處撿到的鱗片。50 個可以在席琳神殿「藝能的守門人」開啟次元藝能的單人副本（海）。'],
    afk_rd_eclipse: ['星蝕之核', '星墜的祭壇的星蝕者留下的核。黃道星卡升到歸一要 5 個。'],
    afk_rd_hmark: ['哈汀的魔法印記', '哈汀的時空・裂縫留下的印記。50 個可以在席琳神殿「藝能的守門人」開啟次元藝能的單人副本（哈汀）。'],
    afk_anakin_horn: ['阿納金的號角', '墮光天使 阿納金第一次被擊倒第五形態時留下的號角。裝在裝備視窗第二頁「聖紋下面、之鱗上面」那一格；在「次元的鍛造師」強化，最高 10 級：次元裂縫裡依序加強聖十字之盾、取回力量、侵蝕與光蝕、次元遺物的主題共鳴、流派、套裝，10 級吹響號角之音。']
  };
  Object.keys(MAT).forEach(function (id) { var x = MAT[id]; if (!DB.items[id]) DB.items[id] = { n: x[0], type: 'etc', p: 0, gachaWeight: 0, weight: 0, noUse: true, noSell: true, c: 'text-cyan-300', img: IMG + '原石碎片.png', d: x[1] + '（次元裂縫限定）' }; });
  var cnt = function (id) { return typeof questCountId === 'function' ? questCountId(id) : 0; };
  var take = function (id, n) { try { questConsumeId(id, n); return true; } catch (e) { return false; } };
  var give = function (id, n) { if (n > 0 && DB.items[id]) { gainItem(id, n, true, true); try { if (W.__afkGuardTwin) W.__afkGuardTwin(id, n); } catch (e) {} return (DB.items[id].n || id) + (n > 1 ? ' ×' + n : ''); } return ''; };
  var rr = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var nm = function (id) { return (DB.items[id] && DB.items[id].n) || id; };

  
  L.addMob('afk_rd_base', { n: '裂縫的影子', lv: REF, s: 'L', beh: '主動', boss: true, race: '裂縫', e: 'none', hp: 30000, ac: -70, mr: 100, exp: 8000, goldMin: 5000, goldMax: 9000, atkSpd: 1.6, dmg: [3, 45], db: 45, hit: 85,
    mag: { skn: '裂縫的碎光', cd: 70, chance: 0.4, dmg: [4, 60], db: 80, ele: 'none', alwaysHit: true } }, '闇黑的騎士范德');
  var baseCache = {};
  var findBase = function (re) {
    if (baseCache[re]) return baseCache[re];
    var rx = new RegExp(re), id = Object.keys(DB.mobs).filter(function (k) { var m = DB.mobs[k]; return m && m.n && rx.test(m.n) && m.hp > 0; }).sort(function (a, b) { return (DB.mobs[b].boss ? 1 : 0) - (DB.mobs[a].boss ? 1 : 0); })[0] || 'afk_rd_base';
    return (baseCache[re] = id);
  };
  var scale = function (base, Lv, hpMult) {
    var k = Lv / REF, m = JSON.parse(JSON.stringify(base));
    m.lv = Lv; m.hp = Math.max(1, Math.round((base.hp || 1000) * Math.pow(k, 2.5) * (hpMult || 1)));
    if (Array.isArray(base.dmg)) m.dmg = [base.dmg[0], Math.max(2, Math.round(base.dmg[1] * k))];
    m.db = Math.round((base.db || 0) * Math.pow(k, 1.3)); m.hit = Math.round((base.hit || 0) * k * 4 / 3);
    m.exp = Math.round((base.exp || 0) * k * k * 1.2); m.goldMin = Math.round((base.goldMin || 0) * k); m.goldMax = Math.round((base.goldMax || 0) * k);
    return m;
  };
  var POOL = function (maps) { var a = []; (maps || ['pride_91_100']).forEach(function (mp) { (DB.maps[mp] || []).forEach(function (id) { var m = DB.mobs[id]; if (m && !m.boss) a.push(id); }); }); return a.length ? a : ['afk_rd_base']; };

  
  var party = function () { return L.boss.party(); };
  var hpOf = function (x) { return x === P() ? x.hp : x.curHp; };
  var setHp = function (x, v) { if (x === P()) x.hp = v; else x.curHp = v; };
  var mhp = function (x) { return x.mhp || 1; };
  var status = function (x, k, t) { try { var B = W.AFK_RELIC_DEFENSE_BRIDGE; if (B && B.setStatus) B.setStatus(x, k, t, null); else (x.statuses || (x.statuses = {}))[k] = t; } catch (e) {} };
  var who = function (x) { return x === P() ? '你' : (x._allyName || x.name || '傭兵'); };
  var allPct = function (pct, label) { party().forEach(function (x) { L.boss.hurt(x, mhp(x) * pct); }); if (label) clog(label); };
  var every = function (M, key, sec, t) { if (!M[key]) M[key] = t + sec * 10; if (t >= M[key]) { M[key] = t + sec * 10; return true; } return false; };
  var alive = function (f) { return mobs().filter(function (x) { return x && !x._dead && x.curHp > 0 && (!f || f(x)); }); };
  var bossOf = function () { return alive(function (x) { return x._rdBoss; })[0]; };
  var heal = function (pct) { party().forEach(function (x) { setHp(x, Math.min(mhp(x), Math.floor(hpOf(x) + mhp(x) * pct))); }); };
  var execute = function (th, back, label) { party().forEach(function (x) { if (hpOf(x) < mhp(x) * th) { setHp(x, 1); (function (y) { setTimeout(function () { try { if (run && !y.dead) setHp(y, Math.max(hpOf(y), Math.floor(mhp(y) * back))); } catch (e) {} }, 1000); })(x); } }); if (label) clog(label); };
  var tag = function (c, s) { return '<span class="font-bold" style="color:' + c + '">【' + s + '】</span>'; };
  
  var dispel = function (label, list) { (list || party()).forEach(function (x) { var b = x && x.buffs; if (!b) return; Object.keys(b).forEach(function (k) { if (k !== 'poly' && typeof b[k] === 'number' && b[k] > 0 && b[k] < 43200) b[k] = 0; }); }); try { calcStats(); } catch (e) {} if (label) clog(label); };
  var barrier = function (x) { var b = x && x.buffs; return !!(b && ((b.sk_magic_shield || 0) > 0 || (b.sk_abs_barrier || 0) > 0)); };
  var MELEE = { knight: 1, dark: 1, dragon: 1, warrior: 1, royal: 1 };
  var front = function (x) { return !!(x && MELEE[x.cls]); };
  
  var DRAGON_ELE = { '安塔瑞斯': 'earth', '法利昂': 'water', '林德拜爾': 'wind', '巴拉卡斯': 'fire' };
  var ROOM = { phys: 1000, tru: 1000, mag: 1000, ele: 1000, pct: 0.01 };
  function earthField(run) {
    if (!run || run.id !== 'dragons' || run.pick !== '安塔瑞斯') return '';
    return run.bd ? 'antharas_lair' : run.si === 0 ? 'antharas_nest_1' : 'antharas_nest_3';
  }
  function earthRoomTargets(run, key, members) {
    var combat = W.GiranCombat, field = combat && (combat.field || combat.suspendedField);
    if (!field || !field.ready() || field.map !== MAP ||
        field.scene !== key + '@' + run.until || field.terrain.key !== key) return [];
    var terrain = field.terrain, geometry = W.GiranGeometry;
    var entry = { x: terrain.origin[0], y: terrain.origin[1] };
    var boss = run.bd && bossOf(), home = boss && W.GiranBossRooms.home(terrain, boss);
    if (run.bd && (!home || !field.point(boss) || Number(terrain.world.map.id) !== 37)) return [];
    return members.filter(function (actor) {
      var position = field.point(actor);
      if (!position || actor.dead || actor._downed || hpOf(actor) <= 0) return false;
      if (!boss) return geometry.distance(position, entry) > 8;
      if (geometry.distance(position, home) > 12) return false;
      return combat.permits(boss, actor, 'magic');
    });
  }
  var roomDmg = function (run) {
    var ele = DRAGON_ELE[run.pick] || 'none';
    var key = earthField(run), members = party();
    if (key && document.documentElement.dataset.playMode !== 'dimension') members = earthRoomTargets(run, key, members);
    members.forEach(function (x) {
      if (W.__afkBloodRoomImmune && W.__afkBloodRoomImmune(x)) return;   
      var d = x.d || x, ph = Math.max(0, ROOM.phys - (Number(d.dr) || 0));
      var mg = ROOM.mag * (typeof mrMult === 'function' ? mrMult(Math.max(0, Number(d.mr) || 0)) : 1);
      var el = ROOM.ele * (1 - (typeof magicAttrDefense === 'function' ? magicAttrDefense(x, ele) : 0));
      var cut = 1 - ((W.__afkDimRelic && W.__afkDimRelic.roomCut()) || 0); L.boss.hurt(x, (ph + mg + el) * cut, false); L.boss.hurt(x, (ROOM.tru + mhp(x) * ROOM.pct) * cut);
    });
  };
  
  var DRAGONS = [['ant', '安塔瑞斯', '全隊受到的傷害 −10%'], ['fa', '法利昂', '受到的治療 +20%'], ['val', '巴拉卡斯', '造成的傷害 +10%'], ['lin', '林德拜爾', '裁決之光的傷害 −50%']];
  var dragonOn = function (k) { return !!(run && run.dragons && run.dragons[k] > 0); };
  var judge = function (x, back) { var cur = hpOf(x), th = 0.5 - (P() && P().afkDimRift && P().afkDimRift.soulMem ? 0.05 : 0); if (cur >= mhp(x) * th) return; var to = dragonOn('lin') ? Math.max(1, Math.floor(cur - (cur - 1) / 2)) : 1; setHp(x, to); setTimeout(function () { try { if (run) setHp(x, Math.max(hpOf(x), Math.floor(mhp(x) * back))); } catch (e) {} }, 1000); };

  
  
  var D = [];
  var def = function (o) { o.per = o.per || 'day'; o.limit = o.limit || 1; D.push(o); return o; };

  def({ id: 'hardin', n: '哈汀的時空・裂縫', tier: 1, fee: { blood: 100 }, min: 25, lore: '1～6 波魔界怪，封印儀式要在 90 秒內打斷 4 條伊娃的鎖鏈；7～12 波賽尼斯加入，每 15 秒全隊回 5%。哈汀 HP 30% 合上禁書：60 秒不受傷、全隊每秒 −1%，撐過就通關。',
    stages: [
      { n: '魔界的波', waves: 6, boss: { n: '伊娃的鎖鏈', re: '鎖鏈|守衛', hpX: 3, adds: 3, addN: '伊娃的鎖鏈', ritual: 90, mech: function (run, b, t, M) { if (!M.t0) M.t0 = t; if (t - M.t0 > 900) fail('封印儀式完成了——你沒能打斷伊娃的鎖鏈。'); } } },
      { n: '賽尼斯加入', waves: 6, onTick: function (run, t, M) { if (every(M, 'senis', 15, t)) { heal(0.05); clog('<span class="text-sky-300">賽尼斯的水流過全隊（回復 5%）。</span>'); } },
        boss: { n: '黑暗大法師 哈汀', re: '哈汀', hpX: 14, final: true,
          mech: function (run, b, t, M) {
            if (every(M, 'senis', 15, t)) heal(0.05);
            if (!M.book && b.curHp <= b.hp * 0.3) { M.book = t + 600; clog(tag('#a78bfa', '合上禁書') + '哈汀不再受傷——撐過 60 秒「禁書的反噬」。'); }
            if (M.book) { if (t % 10 === 0) allPct(0.01); if (t >= M.book) { b.curHp = 0; b._rdForce = true; } }
          },
          dmgIn: function (run, b, amt, kind, M) { return M.book && !b._rdForce ? 0 : amt; } } }
    ],
    reward: function (r) { return [give('afk_rd_sand', rr(1, 2)), give('afk_rift_shard', rr(20, 40)), give('afk_rd_hmark', 2)]; } });

  def({ id: 'treason', n: '謀叛者的低語・裂縫', tier: 1, fee: { blood: 500 }, min: 30, needClear: 'hardin', lore: '八長老 → 四大軍王 → 丹特斯與肯恩。賽尼斯每 15 秒全隊回 5%。肯恩 HP 20%「作證」：60 秒裡每 10 秒三道光柱，各打最大 HP 40%；最後光落在肯恩身上。',
    stages: [
      { n: '八長老', waves: 2, boss: { n: '長老會議', re: '長老', hpX: 4, adds: 3, addN: '長老' } },
      { n: '四大軍王', waves: 2, boss: { n: '軍王', re: '軍王|將軍', hpX: 5, adds: 3, addN: '軍王' } },
      { n: '冥皇與反王', waves: 1, boss: { n: '反王 肯恩', re: '肯恩|反王', hpX: 16, final: true, adds: 1, addN: '冥皇丹特斯', addRe: '丹特斯',
        mech: function (run, b, t, M) {
          if (every(M, 'senis', 15, t)) heal(0.05);
          if (!M.wit && b.curHp <= b.hp * 0.2) { M.wit = t + 600; clog(tag('#fde047', '作證') + '肯恩舉起了手——裁決之光要落下了（撐 60 秒）。'); }
          if (M.wit) { if (every(M, 'pillar', 10, t)) { var blk = 0; party().sort(function () { return Math.random() - 0.5; }).slice(0, 3).forEach(function (x) { if (barrier(x) && !blk) { blk = 1; return; } L.boss.hurt(x, mhp(x) * 0.4); }); clog(tag('#fde047', '光柱') + '三道光柱落下。' + (blk ? '<span class="text-sky-300">（魔法屏障擋下了一道）</span>' : '')); }
            if (t >= M.wit) { clog('<span class="text-amber-200">最後一道光落在肯恩身上。他沒有躲。</span>'); b.curHp = 0; b._rdForce = true; } }
        }, dmgIn: function (run, b, amt, kind, M) { return M.wit && !b._rdForce ? 0 : amt; } } }
    ],
    reward: function () { return [give('sherine_crystal', rr(40, 80)), Math.random() < 0.3 ? give('afk_asc_shard', rr(2, 4)) : '', give('afk_rd_sand', rr(1, 2)), Math.random() < 0.05 ? give('afk_rd_water', 1) : '']; } });

  def({ id: 'past', n: '回到過去的時光・裂縫', tier: 1, fee: { blood: 1000, items: [['afk_rd_sand', 5]] }, min: 30, needClear: 'treason', meter: true, lore: '時間線穩定度 100% → 0% 就失敗。艾爾摩礦坑（金線每 45 秒，有相消術卷軸會自動讓它縮回，沒有就 −25%）、紅獅王的冬至夜（號角：30 秒全隊每秒 −2%）、反王之夜（窺視者每 40 秒詠唱，8 秒內打掉 3% 否則 −20%；第 9 分鐘起傷害 ×2）。蛀蟲、呼喊者活著每隻每秒 −0.5%，有人倒下 −5%。',
    stages: [
      { n: '艾爾摩礦坑', waves: 4, onTick: function (run, t, M) { if (every(M, 'gold', 45, t)) { if (cnt('afk_cancel_scroll') > 0) { take('afk_cancel_scroll', 1); clog('<span class="text-emerald-300">金線碰到相消的光，縮了回去（用掉相消術卷軸 1）。</span>'); } else { run.meter -= 25; clog(tag('#fde047', '金線') + '金線碰到了阿斯泰——穩定度 −25%。'); } } },
        boss: { n: '搜尋之光', re: '光|天使', hp: 1e7 } },
      { n: '紅獅王的冬至夜', waves: 3, onTick: function (run, t, M) { if (!M.horn) M.horn = t + 3600; if (t >= M.horn && !M.hornEnd) { M.hornEnd = t + 300; clog(tag('#fde047', '號角') + '聖光滿溢，30 秒全隊每秒 −2%。'); } if (M.hornEnd && t < M.hornEnd && t % 10 === 0) allPct(0.02);
          if (every(M, 'shadow', 60, t)) { summonRd(findBase('影'), 1, { _rd: true, _dimRift: true, _rdShadow: t + 150, n: '走向窗邊的影子', noAutoTeleport: true }); clog(tag('#a78bfa', '影子') + '一道影子往窗邊走——15 秒內打倒牠！'); }
          alive(function (x) { return x._rdShadow && t >= x._rdShadow; }).forEach(function (x) { x.curHp = 0; x._dead = true; run.meter -= 15; clog('<span class="text-red-400">影子走到了窗邊——穩定度 −15%。</span>'); }); },
        boss: { n: '守門影', re: '影', hp: 1.5e7 } },
      { n: '反王之夜', waves: 3, boss: { n: '裂痕的窺視者', re: '窺視|眼', hp: 4.5e7, final: true,
        mech: function (run, b, t, M) {
          if (!M.t0) M.t0 = t;
          if (every(M, 'chant', 40, t)) { M.chant = t + 80; M.mark = b.curHp; clog(tag('#a78bfa', '詠唱') + '8 秒內打掉牠 3%！'); }
          if (M.chant && t >= M.chant) { if (M.mark - b.curHp < b.hp * 0.03) { run.meter -= 20; clog('<span class="text-red-400">詠唱完成——穩定度 −20%。</span>'); } M.chant = 0; }
          if (every(M, 'disp', 20, t)) { dispel(tag('#93c5fd', '黑夜') + '全隊的增益被抹去，目盲 5 秒。'); party().forEach(function (x) { status(x, 'blind', 50); }); }
          if (every(M, 'call', 15, t)) summonRd(findBase('呼喊|亡靈|幽靈'), 2, { _rd: true, _dimRift: true, _rdWorm: true, noAutoTeleport: true });
        }, dmgOut: function (run, b, M) { return M.t0 && tk() - M.t0 > 5400 ? 2 : 1; } } }
    ],
    meterTick: function (run, t) { if (t % 10 === 0) run.meter -= 0.5 * alive(function (x) { return x._rdWorm; }).length; },
    reward: function (r) { return [give('afk_rd_sand', rr(3, 5) + (r.meter >= 80 ? 2 : 0)), Math.random() < 0.2 ? give('afk_rd_water', 1) : '', give('afk_rift_shard', rr(30, 50)), give('afk_dream_crystal', 30)]; } });

  def({ id: 'clock', n: 'A 沉默的鐘樓', tier: 1, fee: { blood: 200 }, min: 20, lore: '10 層，每層打倒鐘擺守衛拿鑰匙上樓；第 5 層鏽蝕的鐘匠、第 10 層停擺之主 克羅諾斯塔（每 60 秒敲鐘，全隊時間停止 2 秒）。剩下的時間越多寶箱越好（>10 分、>5 分、其他）。',
    stages: (function () { var a = []; for (var i = 1; i <= 10; i++) a.push({ n: '第 ' + i + ' 層', waves: 1, per: 3, boss: i === 10 ? { n: '停擺之主 克羅諾斯塔', re: '時|鐘|守護', hpX: 14, final: true, mech: function (run, b, t, M) {
        if (!M.bell) M.bell = t + 600;
        if (!M.gear && t >= M.bell - 50) { M.gear = 1; M.safe = false; summonRd('afk_rd_base', 1, { _rd: true, _dimRift: true, _rdGear: true, n: '發光的齒輪', hp: Math.max(1000, Math.floor(b.hp * 0.004)), noAutoTeleport: true }); clog(tag('#fde047', '齒輪') + '發光的齒輪轉起來了——5 秒內打倒它，鐘聲就停不住你們。'); }
        if (t >= M.bell) { M.bell = t + 600; M.gear = 0; alive(function (x) { return x._rdGear; }).forEach(function (x) { x.curHp = 0; x._dead = true; }); if (M.safe) clog('<span class="text-emerald-300">鐘響了，但齒輪的光護住了全隊。</span>'); else { party().forEach(function (x) { status(x, 'stun', 20); }); clog(tag('#93c5fd', '敲鐘') + '時間停止了 2 秒。'); } }
      } }
      : { n: i === 5 ? '鏽蝕的鐘匠' : '鐘擺守衛', re: '機械|人偶|守衛', hpX: i === 5 ? 6 : 2 } }); return a; })(),
    onKill: function (r, m) { if (m._rdGear && r.M) { r.M.safe = true; clog('<span class="text-emerald-300">齒輪的光亮了起來。</span>'); } },
    reward: function (r) { var left = (r.until - Date.now()) / 60000, g = left > 10 ? 3 : left > 5 ? 2 : 1; return [give('afk_dim_crystal', 20 * g), give('afk_rift_shard', 15 * g), g >= 3 && Math.random() < 0.2 ? give('afk_mio_dim', 1) : '']; } });

  def({ id: 'mirror', n: 'B 倒影迴廊', tier: 1, fee: { blood: 300 }, min: 15, lore: '3 個房間，敵人是你隊伍的倒影（你們裂縫面板的 70%）。最後的映照者 米菈：倒影活著時她受到的傷害 −50%。',
    stages: [1, 2, 3].map(function (i) { return { n: '第 ' + i + ' 房', waves: 0, mirror: true, boss: i === 3 ? { n: '映照者 米菈', re: '鏡|映', hpX: 12, final: true, mirrorAdds: true,
      mech: function (run, b, t, M) { if (!every(M, 'swap', 25, t)) return; var ms = alive(function (x) { return x._rdMirror; }); if (!ms.length) return; var m = ms[Math.floor(Math.random() * ms.length)], x = m._rdOf === 'p' ? P() : (P().allies || [])[m._rdOf]; if (!x || hpOf(x) <= 0) return; var rx = hpOf(x) / mhp(x), rm = m.curHp / m.hp; setHp(x, Math.max(1, Math.floor(mhp(x) * rm))); m.curHp = Math.max(1, Math.floor(m.hp * rx)); clog(tag('#c4b5fd', '映照') + who(x) + '和自己的倒影交換了位置（HP 比例對調）。'); },
      dmgIn: function (run, b, amt) { return alive(function (x) { return x._rdMirror; }).length ? amt * 0.5 : amt; } } : null }; }),
    reward: function () { return [give('afk_rd_mirror', 1), give('afk_dim_crystal', 30)]; } });

  def({ id: 'dragons', n: '四龍副本・裂縫', tier: 2, fee: { blood: 500 }, min: 40, pick: [['安塔瑞斯', '安塔瑞斯'], ['法利昂', '法利昂'], ['林德拜爾', '林德拜爾'], ['巴拉卡斯', '巴拉卡斯']], onTick: null, lore: '每座龍每天 1 次。房間每秒造成物理 1,000、真實 1,000、魔法 1,000、該龍屬性 1,000（各自照減傷、魔防、屬性抗性算）與最大 HP 1%。地龍巢穴前段及深處的入口八格內安全，王房內須在安塔瑞斯施法範圍及射線內才受傷。龍之護甲每 40 秒 10 秒，每一下先扣 5,000；每 4 分鐘沒打倒「龍怒」傷害 +20%。',
    stages: [
      { n: '巢穴前段', waves: 3, onTick: function (run, t) { if (t % 10 === 0) roomDmg(run); } },
      { n: '巢穴深處', waves: 2, onTick: function (run, t) { if (t % 10 === 0 && !bossOf()) roomDmg(run); }, boss: { n: '', re: '', hpX: 30, final: true, dragon: true,
        mech: function (run, b, t, M) { if (t % 10 === 0) roomDmg(run); if (every(M, 'armor', 40, t)) { M.armor = t + 100; clog(tag('#fb923c', '龍之護甲') + '10 秒內每一下先扣 5,000。'); } if (every(M, 'fury', 240, t) && !(W.__afkDimRelic && W.__afkDimRelic.noFury())) { M.fury = (M.fury || 0) + 1; clog(tag('#f87171', '龍怒') + '傷害 +' + (M.fury * 20) + '%'); } },
        dmgIn: function (run, b, amt, kind, M) { return (M.armor || 0) > tk() && !(W.__afkDimRelic && W.__afkDimRelic.ignoreArmor()) ? Math.max(0, amt - 5000) : amt; }, dmgOut: function (run, b, M) { return 1 + 0.2 * (M.fury || 0); } } }
    ],
    reward: function () { return [give('afk_rd_scale', rr(3, 5)), Math.random() < 0.02 ? give('afk_abyss_key', 1) : '', give('afk_rift_shard', 50)]; } });

  def({ id: 'mine', n: 'C 燃燼礦坑', tier: 2, fee: { blood: 500 }, min: 11, lore: '保護裂縫鑽機，怪物共 20 波：最慢每 30 秒一波，清完一波下一波馬上來。20 波全部打完或撐滿 10 分鐘就過關；鑽機 HP 歸零就失敗；第 10、20 波熔岩挖掘者 博格會直接打鑽機。每打完 2 波（或每撐 1 分鐘）產出 1 個熾燼原石，最多 10 個。',
    stages: [{ n: '鑽機', timed: 600, spawnEvery: 30, per: 3, waveBoss: { 10: 1, 20: 1 }, boss: { n: '熔岩挖掘者 博格', re: '挖掘|礦|岩', hpX: 6 } }],
    onStart: function (r) { r.drill = 100; r.ore = 0; },
    drillTick: function (r, t) { if (t % 10) return; var n = alive().length, bo = alive(function (x) { return x._rdBoss; }).length; r.drill -= n * 0.08 + bo * 1; if (t % 600 === 0 && t > r.t0) r.ore++; if (r.drill <= 0) fail('裂縫鑽機被打壞了。'); },
    reward: function (r) { return [give('afk_rd_ember', Math.max(1, Math.min(10, Math.max(r.ore, Math.floor((r.wave || 0) / 2))))), give('afk_dim_crystal', 30)]; } });   

  def({ id: 'ship', n: 'D 漂流的墓船', tier: 2, fee: { blood: 500 }, min: 25, lore: '三艘船依序登船，每艘船有船長。最後的深淵的大王烏賊：8 條觸手全部打斷前本體不受傷；每 30 秒墨潮，全隊命中 −50% 5 秒（目盲）。',
    stages: [
      { n: '第一艘船', waves: 2, pool: ['zone_04', 'zone_05'], boss: { n: '亡靈船長', re: '船長|海賊', hpX: 5 } },
      { n: '第二艘船', waves: 2, pool: ['zone_04', 'zone_05'], boss: { n: '溺死的船長', re: '船長|海賊', hpX: 6 } },
      { n: '船底的巢', waves: 1, boss: { n: '深淵的大王烏賊', re: '^大王烏賊$',     hpX: 20, final: true, adds: 4, addN: '觸手', tentacles: 8,
        mech: function (run, b, t, M) { if (M.cut == null) M.cut = 0; if (every(M, 'ink', 30, t)) { party().forEach(function (x) { status(x, 'blind', 50); }); clog(tag('#64748b', '墨潮') + '全隊命中 −50%（5 秒）。'); } if (M.cut < 8 && !alive(function (x) { return x._rdAdd; }).length) { summonRd(findBase('觸手|烏賊|章魚'), Math.min(4, 8 - M.cut), { _rd: true, _dimRift: true, _rdAdd: true, _rdTent: true, n: '觸手', noAutoTeleport: true }); } },
        dmgIn: function (run, b, amt, kind, M) { return (M.cut || 0) < 8 ? 0 : amt; } } }
    ],
    onKill: function (r, m) { if (m._rdTent && r.M) { r.M.cut = (r.M.cut || 0) + 1; clog('<span class="text-sky-300">打斷了第 ' + r.M.cut + '／8 條觸手。</span>'); } },
    reward: function () { return [give('afk_rd_ink', rr(2, 4)), Math.random() < 0.3 ? give('afk_rd_neptune', 1) : '', give('afk_dim_crystal', 30)]; } });

  var ANA = [6e7, 8e7, 1e8, 1.3e8, 1.6e8];
  def({ id: 'anakin', n: '墮光天使 阿納金', tier: 3, fee: { blood: 500, items: [['afk_rd_feather', 10]] }, min: 12, pick: [['1', '第 1 形態 號角'], ['2', '第 2 形態 神諭'], ['3', '第 3 形態 光翼'], ['4', '第 4 形態 天梯'], ['5', '第 5 形態 沉默']], pickChain: true,
    lore: '傲慢之塔頂「斷裂的天梯」。每形態每天 1 次，要先打倒前一形態。每 20 秒「擋」6 秒（受傷 −80%）。號角：每 30 秒全隊沉默 3 秒。神諭：每 20 秒光羽雨 3 人各 15%。光翼：HP 70%／40% 飛起 10 秒。天梯：每 60 秒 3 名天梯守衛，活著時他受傷 −50%。沉默：HP 30% 停手 30 秒，30 秒內打掉 10%，不然全隊斬殺。',
    stages: [{ n: '斷裂的天梯', waves: 0, boss: { n: '墮光天使 阿納金', re: '天使|阿納金', hpAbs: function (r) { return ANA[(+r.pick || 1) - 1]; }, final: true,
      mech: function (run, b, t, M) {
        var f = +run.pick || 1, cd = f === 5 ? 0.6 : 1;
        if (M.artF !== f) { M.artF = f; anakinArt(f); }
        if (every(M, 'block', 20, t)) { M.block = t + 60; clog(tag('#fde047', '擋') + '6 秒內受傷 −80%。'); }
        if ((f === 1 || f === 5) && every(M, 'sil', 30 * cd, t)) { party().forEach(function (x) { status(x, 'silence', 30); }); dispel(tag('#93c5fd', '號角') + '全隊沉默 3 秒，增益全部消失。'); }
        if ((f === 2 || f === 5) && every(M, 'rain', 20 * cd, t)) { party().sort(function () { return Math.random() - 0.5; }).slice(0, 3).forEach(function (x) { L.boss.hurt(x, mhp(x) * 0.15); }); clog(tag('#fde047', '光羽雨') + '三個人被光羽打中。'); }
        if (f === 3 || f === 5) [0.7, 0.4].forEach(function (th) { if (!M['fly' + th] && b.curHp <= b.hp * th) { M['fly' + th] = 1; M.fly = t + 100; clog(tag('#fde047', '光翼') + '阿納金飛了起來，10 秒打不到。'); } });
        if ((f === 4 || f === 5) && every(M, 'guard', 60 * cd, t)) { summonRd(findBase('天使|守衛'), 3, { _rd: true, _dimRift: true, _rdAdd: true, n: '天梯守衛', noAutoTeleport: true }); clog(tag('#fde047', '天梯') + '三名天梯守衛降下。'); }
        if (f === 5 && !M.stop && b.curHp <= b.hp * 0.3) { M.stop = t + 300; M.mark = b.curHp; clog(tag('#f87171', '沉默') + '阿納金停手了——30 秒內打掉他 10%！'); }
        if (M.stop && t >= M.stop) { if (M.mark - b.curHp < b.hp * 0.1) execute(0.6, 0.7, tag('#f87171', '斬殺') + 'HP 低於 60% 的人剩 1。'); M.stop = 0; M.stopDone = 1; }
      },
      dmgIn: function (run, b, amt, kind, M) { var t = tk(); if ((M.fly || 0) > t) return 0; if ((M.block || 0) > t) amt *= 0.2; if (alive(function (x) { return x._rdAdd; }).length) amt *= 0.5; return amt; } } }],
    reward: function (r) { var f = +r.pick || 1, a = [give('afk_rd_feather', rr(10, 20)), give('afk_rift_shard', rr(50, 100)), Math.random() < 0.05 ? give('afk_rd_pick', 1) : '']; if (f >= 3 && f <= 4 && Math.random() < 0.2) a.push(give('afk_rd_echo', 1)); if (f === 5) { a.push(give('afk_rd_echo', rr(1, 2))); var s = store(); if (!s.horn) { s.horn = Date.now(); a.push(give('afk_anakin_horn', 1)); } } return a; } });

  def({ id: 'altar', n: 'E 星墜的祭壇', tier: 3, per: 'week', fee: { blood: 1000 }, min: 30, lore: '每週 1 次。四座墜星各自免疫一種傷害（近、遠、魔，最後一座只吃真實以外的全部）；星蝕者 艾斯崔亞每 45 秒星線（兩個人各受到最大 HP 50%）；HP 20% 狂暴隕石雨，站在墜星殘骸裡減傷 70%。',
    stages: [
      { n: '墜星', waves: 0, boss: { n: '墜星', re: '星|石像', hpX: 6, adds: 3, addN: '墜星', stars: true, dmgIn: function (run, b, amt, kind) { return amt; } } },
      { n: '星蝕者', waves: 0, boss: { n: '星蝕者 艾斯崔亞', re: '星|女神|天使', hpX: 40, final: true,
        mech: function (run, b, t, M) { if (every(M, 'line', 45, t)) { var two = party().sort(function () { return Math.random() - 0.5; }).slice(0, 2); if (two.length === 2) { var k = front(two[0]) && front(two[1]) ? 0.5 : (front(two[0]) || front(two[1])) ? 0.1 : 0; if (k) two.forEach(function (x) { L.boss.hurt(x, mhp(x) * k); }); clog(tag('#a78bfa', '星線') + who(two[0]) + '和' + who(two[1]) + '被星線連住' + (k === 0.5 ? '——兩個人都站在前排，太近了，各受到最大 HP 50%。' : k ? '——一前一後，各受到最大 HP 10%。' : '——兩個人都在後排，距離夠遠。')); } } if (b.curHp <= b.hp * 0.2 && every(M, 'meteor', 3, t)) allPct(0.1 * 0.3); } } }
    ],
    reward: function () { return [give('afk_rd_eclipse', rr(1, 2)), give('afk_mio_dim', 1), give('afk_dim_crystal', 100)]; } });

  def({ id: 'seal', n: '封印戰「裂縫之中」', tier: 3, per: 'week', fee: { blood: 1500, items: [['afk_abyss_key', 1]] }, min: 30, needClear: 'anakin5', lore: '每週 1 次，三段。被鑿穿的天空（墜落的天使）→ 裂縫之中（第一世、第二世的你；監視之眼每 10 秒裁決之光：HP 低於 50% 剩 1，1 秒內補回 60%；你本人不吃）→ 封印（殷海薩：每 45 秒吸走增益、回 1%；HP 75／50／25% 縫合 3 個縫口，20 秒內打掉，沒打掉每個回 5%；HP 10% 光核 30 秒內打掉＝封印成功，不然回到 15%）。',
    stages: [
      { n: '被鑿穿的天空', waves: 6, pool: ['pride_91_100'], onTick: function (run, t, M) { if (!every(M, 'fall', 10, t)) return; var ks = DRAGONS.filter(function (d) { return run.dragons[d[0]] > 0; }); if (!ks.length) return; var d = ks[Math.floor(Math.random() * ks.length)]; run.dragons[d[0]] -= rr(12, 25); if (run.dragons[d[0]] <= 0) clog('<span class="text-red-400">' + d[1] + ' 被墜落的天使壓垮了——失去「' + d[2] + '」。</span>'); } },
      { n: '裂縫之中', waves: 0, boss: { n: '第二世的你', re: '騎士|戰士', hpX: 16, adds: 1, addN: '第一世的你', mech: function (run, b, t, M) {
        if (every(M, 'eyes', 20, t)) summonRd(findBase('眼'), 2, { _rd: true, _dimRift: true, _rdAdd: true, _rdEye: true, n: '監視之眼', noAutoTeleport: true });
        if (every(M, 'eye', 10, t) && alive(function (x) { return x._rdEye; }).length) { party().forEach(function (x) { if (x !== P()) judge(x, 0.6); }); clog(tag('#fde047', '裁決之光') + '監視之眼的光落下（死亡是不會被裁決的——你本人不受影響）。'); }
      } } },
      { n: '封印', waves: 0, boss: { n: '殷海薩', re: '殷海薩|女神', hp: 6e8, final: true,
        mech: function (run, b, t, M) {
          if (every(M, 'need', 45, t)) { b.curHp = Math.min(b.hp, b.curHp + Math.floor(b.hp * 0.01)); dispel(tag('#fde047', '我需要') + '殷海薩吸走了全隊的增益，回復 1%。'); }
          [0.75, 0.5, 0.25].forEach(function (th) { if (!M['st' + th] && b.curHp <= b.hp * th) { M['st' + th] = 1; M.stitch = t + 200; summonRd('afk_rd_base', 3, { _rd: true, _dimRift: true, _rdAdd: true, _rdStitch: true, n: '縫口', hp: Math.floor(b.hp * 0.02), noAutoTeleport: true }); clog(tag('#a78bfa', '縫合') + '3 個縫口出現了——20 秒內打掉！'); } });
          if (M.stitch && t >= M.stitch) { var left = alive(function (x) { return x._rdStitch; }); left.forEach(function (x) { x.curHp = 0; x._dead = true; }); if (left.length) { b.curHp = Math.min(b.hp, b.curHp + Math.floor(b.hp * 0.05 * left.length)); clog('<span class="text-red-400">沒打掉的縫口讓她回復了 ' + (5 * left.length) + '%。</span>'); } M.stitch = 0; }
          if (!M.core && b.curHp <= b.hp * 0.1) { M.core = t + 300; summonRd('afk_rd_base', 1, { _rd: true, _dimRift: true, _rdAdd: true, _rdCore: true, n: '最早的那一點光', hp: Math.floor(b.hp * 0.03), noAutoTeleport: true }); clog(tag('#fde047', '光核') + '30 秒內打掉「最早的那一點光」！'); }
          if (M.core && t >= M.core) { if (alive(function (x) { return x._rdCore; }).length) { alive(function (x) { return x._rdCore; }).forEach(function (x) { x.curHp = 0; x._dead = true; }); b.curHp = Math.floor(b.hp * 0.15); M.core = 0; clog('<span class="text-red-400">光核沒被打掉——殷海薩回到 15%。</span>'); } }
        },
        dmgIn: function (run, b, amt, kind, M) {   
          if (!M.core) return amt;
          var c = alive(function (x) { return x._rdCore; })[0];
          if (c && amt > 0) { c.curHp -= amt; if (c.curHp <= 0) { c.curHp = 0; try { killMob(mapState.mobs.indexOf(c)); } catch (e) {} } }
          return 0; } } }
    ],
    onStart: function (r) { r.dragons = { ant: 100, fa: 100, val: 100, lin: 100 }; r.mirBuff = 0; clog('<span class="text-amber-200">四龍守住了四角：' + DRAGONS.map(function (d) { return d[1] + '（' + d[2] + '）'; }).join('、') + '。</span>'); },
    onKill: function (r, m) { if (r.si === 1 && (m._rdBoss || (m._rdAdd && !m._rdEye))) { r.mirBuff += 0.1; clog('<span class="text-emerald-300">收回了' + esc(m.n) + '——全隊造成的傷害 +' + Math.round(r.mirBuff * 100) + '%。</span>'); } if (m._rdCore) { var b = bossOf(); if (b) { b.curHp = 0; b._rdForce = true; clog('<span class="text-yellow-200 font-bold">最早的那一點光熄滅了。天空被縫上了。</span>'); } } },
    reward: function (r) { var s = store(), a = []; if (!s.sealFirst) { s.sealFirst = Date.now(); a.push(give('afk_rd_remnant', 1), give('afk_rd_thread', 10)); a.push('稱號「代理之人」'); try { var dr = DR.rec(P()); dr.agent = true; } catch (e) {} } a.push(give('afk_rd_thread', rr(3, 5)), Math.random() < 0.1 ? give('afk_rd_remnant', 1) : '', give('afk_rift_shard', 200)); return a; } });

  def({ id: 'endless', n: '無盡的裂縫', tier: 3, fee: { blood: 500, items: [['afk_star_core', 15], ['afk_rift_shard', 50]] }, min: 0, needClear: 'seal', endless: true, lore: '沒有時間上限，每 5 分鐘一層，每層最後一隻頭目。怪物 HP、傷害 ×（1＋0.15×層數）。侵蝕沒有上限、也沒有最低保留：AC、魔防、抗性會一直被扣下去。面板再壓 25%（取回滿的 90% 進來剩 65%）；侵蝕扣血、光蝕疊層、王的傷害都 ×2。你倒下或自己撤離就結束，記最高層數。每層頭目碎光 10＋層數；第 5 層起每層 5% 天空的縫線；第 10 層起每隻頭目 0.5% 殷海薩的殘光。',
    stages: [], reward: function (r) { var s = store(); s.best = Math.max(s.best || 0, r.floor || 0); return ['最高到第 ' + (r.floor || 0) + ' 層（紀錄 ' + s.best + '）']; } });
  def({ id: 'doom', n: '屠龍者的劍塚', npc: 'doom', tier: 0, noRift: true, fee: {}, min: 15, lore: '只有修習「絕望屠龍者」的龍騎士能進入（一轉後、席琳夢域鏡）。三段：劍塚的亡者 → 斷劍的龍騎士 → 握劍的回憶。最後的頭目每 15 秒「龍之咆哮」全隊受到最大 HP 10%；HP 50% 召喚兩把「不肯放下的劍」，劍還在時他受到的傷害 −50%。通關後就能在絕望屠龍者下拿起武器（拿著武器時一般攻擊的倍率從 ×10 變 ×5）。',
    stages: [
      { n: '劍塚的亡者', waves: 3, pool: ['dragon_valley'] },
      { n: '斷劍的龍騎士', waves: 2, pool: ['dragon_valley'], boss: { n: '斷劍的龍騎士', re: '龍騎士|騎士', hpX: 6 } },
      { n: '握劍的回憶', waves: 0, boss: { n: '握劍的回憶', re: '龍騎士|騎士', hpX: 14, final: true,
        mech: function (run, b, t, M) { if (every(M, 'roar', 15, t)) allPct(0.1, tag('#f87171', '龍之咆哮') + '全隊受到最大 HP 10%。'); if (!M.sw && b.curHp <= b.hp * 0.5) { M.sw = 1; summonRd(findBase('劍|騎士'), 2, { _rd: true, _rdAdd: true, n: '不肯放下的劍', noAutoTeleport: true }); clog(tag('#fde047', '劍') + '兩把劍從塚裡站了起來。'); } },
        dmgIn: function (run, b, amt) { return alive(function (x) { return x._rdAdd; }).length ? amt * 0.5 : amt; } } }
    ],
    reward: function () { var p = P(), a = []; if (!p.afkDoomWield) { p.afkDoomWield = Date.now(); a.push('「握劍」：絕望屠龍者也能裝備武器了'); } a.push(give('afk_dream_crystal', 50)); return a; } });
  
  
  var TB = { k: 1.2, hpSelf: 1000, hpAlly: 300, min: 10,
    drop: { solo: { s1: 0.01, s2: 0.005, s3: 0.0001 }, team: { s1: 0.005, s2: 0.0005, s3: 0.00005 } } };   
  var tbCopy = function (m, x, hp) {   
    var d = x.d || {}, k = TB.k, mh = Number(x.mhp || x.mhpBase || (x.d && x.d.mhp)) || 1000;
    m.hp = m.curHp = Math.max(1000, Math.round(mh * k * hp * (1 + R.allyHp * allyN())));
    m.ac = Math.round((Number(d.ac) || 0) * k); m.mr = Math.round((Number(d.mr) || 0) * k); m.dr = Math.round((Number(d.dr) || 0) * k);
    ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (r) { m[r] = Math.round((Number(d[r]) || 0) * k); });
    var dmg = Math.max(20, Math.round(((Number(d.meleeDmg) || Number(d.dmg) || 60) + (Number(d.extraDmg) || 0)) * k));
    m.dmg = [1, dmg]; m.db = 0; m.hit = Math.round(((Number(d.meleeHit) || Number(d.hit) || 50) + (Number(d.extraHit) || 0)) * k); m.er = Math.round((Number(d.er) || 0) * k);
    m.hard = false; m.hardSkin = 0; m.exp = 0; m.noGold = true; return m;
  };
  
  var reflSkills = function () { var p = P(); return ((p && p.skills) || []).filter(function (id) { var k = DB.skills[id]; return k && k.type === 'atk' && !k.procOnly && !k.passive; }); };
  var reflCast = function (run, b, t, M) {
    if (!M.sk) M.sk = t + 60; if (t < M.sk) return; M.sk = t + 60;
    var p = P(), list = reflSkills(); if (!p || p.dead || !list.length) return;
    var id = list[Math.floor(Math.random() * list.length)], k = DB.skills[id], d = p.d || {};
    var dice = k.dmgDice ? k.dmgDice[0] * (k.dmgDice[1] + 1) / 2 + (Number(k.dmgBase) || 0) : 0;
    var base = dice > 0 ? dice * (1 + (Number(d.int) || 0) / 20) : ((Number(d.meleeDmg) || Number(d.dmg) || 60) + (Number(d.extraDmg) || 0)) * 2;
    var mrk = 1; try { mrk = (W.mrMultTaken || W.mrMult)(Number(d.mr) || 0); } catch (e) {}
    
    var dmg = Math.max(base * 3, (Number(p.mhp) || 0) * 0.06) * TB.k * mrk;
    L.boss.hurt(p, dmg, false);
    clog('<span class="font-bold" style="color:#c4b5fd;">【' + esc(b.n) + '】</span>施放「' + esc(k.n) + '」，你受到 ' + Math.floor(dmg).toLocaleString() + ' 點傷害。', 'enemy');
  };
  var tbWave = function (lv) {   
    var p = P(), list = GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed; }).slice(0, 4), slots = [0, 1, 3, 4];
    run.wave++;
    if (!list.length) { nextStage(); run.pending = true; return; }
    list.forEach(function (x, i) {
      var m = place(slots[i], findBase('騎士|戰士'), lv, 1, { _rdMirror: true, _rdTb: true, n: '過去的' + (x._allyName || x.name || '傭兵'), boss: false }, 1000);
      if (m) tbCopy(m, x, TB.hpAlly);
    });
  };
  def({ id: 'timeback', n: '時光副本', npc: 'petra', tier: 0, noRift: true, anyWorld: true, town: 'town_petra', fee: { items: [['afk_time_mirror', 5]] }, min: TB.min, limit: 99999,
    pick: [['solo', '個人'], ['team', '隊伍']],
    lore: '回到過去，打自己的隊伍或自己一個人。過去的你們是現在數值的 1.2 倍。個人：傭兵不跟（結束後回到隊伍）；隊伍：先打傭兵的倒影，再打你自己的倒影。',
    onStart: function (r) { var p = P(); if (r.pick === 'solo' && (p.allies || []).length) { p.afkTbStash = p.allies; p.allies = []; try { renderSquadPanel(); } catch (e) {} } },
    stages: [
      { n: '過去的同伴', waves: 1, tb: true },
      { n: '過去的你', waves: 0, boss: { n: '過去的你', re: '騎士|戰士', hpX: 1, final: true,
        hpAbs: function () { var p = P(); return (Number(p.mhp) || 1000) * TB.k * TB.hpSelf; },
        mech: function (run, b, t, M) { if (!M.cp) { M.cp = 1; var hp = b.hp; tbCopy(b, P(), TB.hpSelf); b.hp = b.curHp = hp; b.n = '過去的你'; } reflCast(run, b, t, M); } } }
    ],
    reward: function (r) {
      var D2 = TB.drop[r.pick === 'team' ? 'team' : 'solo'], a = [];
      if (Math.random() < D2.s1) a.push(give('afk_rune_dim', 1)); if (Math.random() < D2.s2) a.push(give('afk_rune_dim2', 1)); if (Math.random() < D2.s3) a.push(give('afk_rune_dim3', 1));
      return a;
    } });
  
  var TB_NPC = 'npc_afk_timeguide', TB_N = '時光的引路人';
  var pc = function (x) { return (Math.round(x * 100000) / 1000) + '%'; };
  var tbRender = function (div) {
    if (!div) return; var d = BYID.timeback, h = '<div class="p-4 flex flex-col gap-3 text-sm leading-relaxed">';
    h += '<div class="afk-lore">「鏡子裡的不是現在的你……是你曾經以為自己會成為的樣子。」</div>';
    h += '<div class="text-slate-200">' + esc(d.lore) + '<br>入場：時光之鏡 ×5（你有 ' + cnt('afk_time_mirror') + '）。限時 ' + TB.min + ' 分鐘；倒下或時間到＝失敗，時光之鏡照樣用掉。<br>'
      + '通關時各判定一次、每種 1 顆：個人 次元符文石★1 ' + pc(TB.drop.solo.s1) + '、★2 ' + pc(TB.drop.solo.s2) + '、★3 ' + pc(TB.drop.solo.s3) + '；'
      + '隊伍 ★1 ' + pc(TB.drop.team.s1) + '、★2 ' + pc(TB.drop.team.s2) + '、★3 ' + pc(TB.drop.team.s3) + '。</div>';
    ['solo', 'team'].forEach(function (pk) { var why = canEnter(d, pk); h += '<button type="button" class="btn py-2 font-bold ' + (why ? 'bg-slate-700 opacity-60' : 'bg-cyan-950 border-cyan-600') + '" data-tbgo="' + pk + '"' + (why ? ' title="' + esc(why) + '"' : '') + '>⏳ 進入時光副本（' + (pk === 'solo' ? '個人' : '隊伍') + '）' + (why ? '　' + esc(why) : '') + '</button>'; });
    var mk = cnt('afk_rd_mirror');
    h += '<button type="button" class="btn py-2" data-tbswap="1"' + (mk < 100 ? ' disabled' : '') + '>倒影之鏡 ×100 → 時光之鏡 ×1（你有倒影之鏡 ' + mk + '）</button></div>';
    div.innerHTML = h;
  };
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('[data-tbgo],[data-tbswap]'); if (!b) return;
    if (b.dataset.tbgo) { enter('timeback', b.dataset.tbgo); return; }
    if (cnt('afk_rd_mirror') < 100) return;
    if (take('afk_rd_mirror', 100)) { give('afk_time_mirror', 1); sys('<span class="text-cyan-200">' + TB_N + '把一百面倒影之鏡疊在一起——成了一面時光之鏡。</span>'); }
    try { tbRender(document.getElementById('interaction-content')); } catch (e2) {}
  }, true);
  var tbNpc = function () {
    try {
      var tw = DB.towns && DB.towns.town_petra; if (!tw || (tw.npcs || []).some(function (x) { return x && x.id === TB_NPC; })) return;
      if (K && K.addNpc) { K.addNpc('town_petra', { id: TB_NPC, n: TB_N, title: '時光副本', type: 'quest', classicHide: true, d: '帶你回到過去，跟從前的自己交手。' }); if (K.hookNpc && !tbNpc.hooked) { tbNpc.hooked = 1; K.hookNpc(TB_NPC, TB_N, '時光副本', tbRender); } }
    } catch (e) { console.warn('[AFK-riftdg] 時光的引路人', e); }
  };
  tbNpc(); W.addEventListener('load', function () { tbNpc(); setTimeout(tbNpc, 2000); });   
  setInterval(function () { try { if (!run && P() && P().afkTbStash) tbRestore(); } catch (e) {} }, 3000);
  
  
  var ARTS = [['horn', '號角迴廊', 'afk_rd_echo', '號角'], ['light', '殘光聖所', 'afk_rd_remnant', '殘光'], ['ember', '燃燼深坑', 'afk_rd_ember', '熾燼'],
    ['ink', '墨海沉船', 'afk_rd_ink', '深淵墨'], ['sea', '海神祭壇', 'afk_rd_neptune', '海神'], ['hardin', '哈汀的書庫', 'afk_rd_hmark', '哈汀']];
  ARTS.forEach(function (a) {
    def({ id: 'art_' + a[0], n: a[1], npc: 'arts', tier: 0, anyWorld: true, fee: { items: [[a[2], 50]] }, min: 15, limit: 99999,
      lore: '交出 50 個' + nm(a[2]) + '，一個人走進「' + a[1] + '」：10 波怪物，最後是你的倒影（現在數值 ×1.2，會放你的職業技能）。打倒必掉「失落的次元藝能・' + a[3] + '」。',
      onStart: function () { var p = P(); if ((p.allies || []).length) { p.afkTbStash = p.allies; p.allies = []; try { renderSquadPanel(); } catch (e) {} } },
      stages: [{ n: a[1], waves: 10, per: 3, pool: ['pride_91_100'], boss: { n: '你的倒影', re: '騎士|戰士', hpX: 1, final: true,
        hpAbs: function () { var p = P(); return (Number(p.mhp) || 1000) * TB.k * 1500; },
        mech: function (run, b, t, M) { if (!M.cp) { M.cp = 1; var hp = b.hp; tbCopy(b, P(), 1500); b.hp = b.curHp = hp; b.n = '你的倒影'; } reflCast(run, b, t, M); } } }],
      reward: function () { return [give('afk_art_' + a[0], 1)]; } });
  });
  var tbRestore = function () { var p = P(); if (!p || !p.afkTbStash) return; var st = p.afkTbStash; delete p.afkTbStash; p.allies = (p.allies || []).concat(st.filter(function (a) { return a && (p.allies || []).indexOf(a) < 0; })); try { renderSquadPanel(); } catch (e) {} };
  var BYID = {}; D.forEach(function (d) { BYID[d.id] = d; });

  
  var store = function (p) { p = p || P(); if (!p) return {}; var s = p.afkRiftDg && typeof p.afkRiftDg === 'object' ? p.afkRiftDg : (p.afkRiftDg = {}); s.c = s.c || {}; s.clear = s.clear || {}; return s; };
  
  var dailyGate = d => d.per === 'day' && !d.npc && !d.noRift;
  var useKey = (d,pick) => d.id + (pick ? ':' + pick : '');
  function admission(d,pick) {
    var key = useKey(d,pick), at = d.per === 'week' ? weekKey() : dayKey();
    var c = store().c[key];
    return c && c.at === at ? c : {at:at,n:0};
  }
  function remaining(d,pick) {
    var c = admission(d,pick);
    return Math.max(0,(dailyGate(d) ? 1 + (c.extra || 0) : d.limit) - c.n);
  }
  function reentry(d,pick) {
    if (!dailyGate(d)) return null;
    var c = admission(d,pick);
    if (!c.n || remaining(d,pick) || c.n >= 6) return null;
    
    var purchase = (c.bought || 0) + 1;
    return {price:purchase * 100, blood:purchase * 500, next:c.n + 1};
  }
  function reentryShortage(offer) {
    if (cnt(W.TwistedSpace.proof) < offer.price) return '次元獵殺證明不足。';
    if (cnt(BLOOD) < offer.blood) return '血龍鑽不足。';
    return '';
  }
  function redeem(id,pick) {
    var d = BYID[id], p = P();
    if (!d || !p || !dailyGate(d) || entryGate(d,pick)) return false;
    var offer = reentry(d,pick);
    if (!offer || reentryShortage(offer)) return false;
    var c = admission(d,pick);
    questConsumeId(W.TwistedSpace.proof,offer.price);
    questConsumeId(BLOOD,offer.blood);
    c.bought = (c.bought || 0) + 1;
    c.extra = c.n; 
    store(p).c[useKey(d,pick)] = c;
    saveGame();
    sys('已消耗 ' + offer.price + ' 張次元獵殺證明及 ' + offer.blood.toLocaleString() + ' 顆血龍鑽，可再進入「' + esc(d.n) + '」一次。');
    return true;
  }
  var mark = function (d,pick) { var c=admission(d,pick); c.n++; store().c[useKey(d,pick)] = c; };
  var tierNeed = function (d) { return d.tier === 3 ? 40 : d.tier === 2 ? 20 : 0; };
  var feeTxt = function (d) { var a = []; if (d.fee.blood) a.push('血龍鑽 ' + d.fee.blood.toLocaleString()); (d.fee.items || []).forEach(function (x) { a.push(nm(x[0]) + ' ×' + x[1]); }); return a.join('＋'); };
  var entryGate = function (d, pick) {
    var p = P(); if (!p) return '請先進入遊戲。'; if (p.classicMode) return '經典模式沒有。';
    if (d.pick ? !d.pick.some(x => x[0] === pick) : !!pick) return '請選擇有效的副本入口。';
    if (d.id === 'doom') { if (p.cls !== 'dragon' || p.rebirthArt !== 'k_doom') return '只有修習絕望屠龍者的龍騎士能進入。'; if (!(Math.floor(p.rebirth || 0) >= 1)) return '一轉後才能進入。'; if (!(p.sherineDream && p.sherineMad)) return '要在席琳夢域鏡。'; if (p.afkDoomWield) return '你已經握回了劍。'; }
    else if (!d.anyWorld) { if (!DR.on()) return '要先在席琳那裡打開次元裂縫。'; if (DR.recoverPct(p) < tierNeed(d)) return '要取回 ' + tierNeed(d) + '% 以上的力量。'; }
    var s = store(p); if (d.needClear && !s.clear[d.needClear]) return '要先通關「' + (d.needClear === 'anakin5' ? '阿納金第 5 形態' : BYID[d.needClear].n) + '」。';
    if (d.pickChain && +pick > 1 && !s.clear['anakin' + (+pick - 1)]) return '要先打倒前一個形態。';
    var st = S(); if (st.riftRun || st._afkFinal || st.antharas || st.prideClimb) return '你正身在其他副本之中。';
    if (d.id === 'doom') { if (typeof mapState !== 'undefined' && mapState.current !== DOOM_TOWN) return '要在貝希摩斯（劍塚的守墓人在那裡）。'; }   
    else if (d.town) { if (typeof mapState !== 'undefined' && mapState.current !== d.town) return '要在' + ((DB.towns && DB.towns[d.town] && DB.towns[d.town].n) || '對應的村莊') + '。'; }
    else if (typeof mapState !== 'undefined' && mapState.current !== TOWN) return '要在席琳神殿。';
    return '';
  };
  var canEnter = function (d,pick) {
    var why = entryGate(d,pick);
    if (why) return why;
    if (!remaining(d,pick)) return d.per === 'week' ? '這週已經挑戰過了。' : '今天的入場次數已用完。';
    if (d.fee.blood && cnt(BLOOD) < d.fee.blood) return '血龍鑽不夠。';
    var lack = (d.fee.items || []).find(x => cnt(x[0]) < x[1]);
    return lack ? nm(lack[0]) + '不夠。' : '';
  };

  
  DB.maps[MAP] = (DB.maps.pride_91_100 || []).slice(0, 1);
  try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/地監深層.jpg'; } catch (e) {}
  try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = '次元裂縫'; } catch (e) {}

  var run = null, lastMap = null, leaving = 0;
  
  W.__afkRdEndlessOn = function () { try { return !!(run && run.D && run.D.endless && typeof mapState !== 'undefined' && mapState.current === MAP); } catch (e) { return false; } };
  var allyN = function () { var p = P(); return p ? (p.allies || []).filter(function (a) { return a && !a._downed; }).length : 0; };
  var endlessStage = function (f) { return { n: '第 ' + f + ' 層', dur: 300, per: 4, boss: { n: '第 ' + f + ' 層的守門者', re: '守護|騎士|惡魔', hpX: 8, final: false } }; };
  var curStage = function () { return run.D.endless ? endlessStage(run.floor) : run.D.stages[run.si]; };
  var enter = function (id, pick) {
    var d = BYID[id], p = P(); if (!d) return; var why = canEnter(d, pick); if (why) { sys('<span class="text-amber-300">' + esc(NPC_N) + '：' + esc(why) + '</span>'); return; }
    if (d.fee.blood) take(BLOOD, d.fee.blood); (d.fee.items || []).forEach(function (x) { take(x[0], x[1]); });
    mark(d, pick);
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    mapState.current = MAP; p.lastBattleMap = MAP;
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null]; mapState.targetIdx = -1; mapState.forceBoss = false;
    run = { id: id, D: d, pick: pick, si: 0, wave: 0, pending: true, t0: tk(), st0: tk(), until: d.min ? Date.now() + d.min * 60000 : 0, lv: Math.max(80, Math.min(130, (Number(p.lv) || 100) + 5 * d.tier)), meter: 100, floor: 1, M: {}, SM: {}, deaths: 0 };
    if (d.onStart) d.onStart(run);
    backTown = id === 'doom' ? DOOM_TOWN : (d.town || TOWN);
    var DRAGON_BG = { '安塔瑞斯': '侵蝕的安塔瑞斯巢穴深處', '法利昂': '破滅的法利昂巢穴深處', '林德拜爾': '災厄的林德拜爾巢穴深處', '巴拉卡斯': '深淵的巴拉卡斯巢穴深處' };   
    try { SPECIAL_AREA_BG[MAP] = (id === 'dragons' && DRAGON_BG[pick]) ? 'assets/area/1920x1080/' + DRAGON_BG[pick] + '.jpg' : 'assets/area/1920x1080/rift_' + id + '.jpg'; } catch (e) {}   
    lastMap = MAP;
    sys('<span class="font-bold" style="color:#67e8f9">🌀 你走進了「' + esc(d.n) + (pick && d.pick ? '・' + esc((d.pick.filter(function (x) { return x[0] === pick; })[0] || [])[1] || pick) : '') + '」。</span>');
    try {
      var mapPanel = document.getElementById('town-view').parentElement;
      document.getElementById('battle-view').classList.remove('hidden'); document.getElementById('combat-log-panel').classList.remove('hidden');
      document.getElementById('town-view').classList.add('hidden'); document.getElementById('town-view').classList.remove('flex'); mapPanel.classList.remove('flex-1', 'overflow-hidden');
    } catch (e) {}
    try { if (typeof applyAreaBackground === 'function') applyAreaBackground(); } catch (e) {}
    try { renderMobs(); syncMapSelectors(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
  };
  var leave = function (msg) {
    try { tbRestore(); } catch (e) {}
    run = null; leaving = Date.now(); if (msg) sys(msg);
    setTimeout(function () { try { if (mapState.current === MAP && run === null) { setMapSelectors(backTown); changeMap(true); try { saveGame(); } catch (e) {} } } catch (e) {} }, 1500);
  };
  function fail(msg) { if (!run) return; var r = run; if (r.D.endless) { finish(true); return; } leave('<span class="text-red-400">' + esc(msg) + '——挑戰失敗。</span>'); }
  var points = function () { var p = P(), dr = DR.rec(p), dk = dayKey(); if (dr.ptsDay !== dk) { dr.ptsDay = dk; dr.ptsToday = 0; } var key = 'pf_' + run.id + (run.pick || ''); dr.ptsSeen = dr.ptsSeen || {}; if (dr.ptsSeen[key] === dk || dr.ptsToday >= R.ptsDay) return ''; dr.ptsSeen[key] = dk; var g = Math.min(R.pts, R.ptsDay - dr.ptsToday); dr.ptsToday += g; dr.pts = (dr.pts || 0) + g; return '裂縫點數 +' + g; };
  function finish(endless) {
    var r = run, d = r.D, s = store(), got;
    if (!endless) s.clear[d.id + (d.pickChain ? r.pick : '')] = s.clear[d.id] = Date.now();
    if (!endless && r.pick && !d.pickChain) s.clear[d.id + '@' + r.pick] = Date.now();   
    got = (d.reward(r) || []).filter(Boolean); var pt = d.noRift ? '' : endless ? (r.floor > 1 ? points() : '') : points(); if (pt) got.push(pt);
    leave('<span class="text-cyan-200 font-bold">🏆 「' + esc(d.n) + '」' + (endless ? '結束' : '通關') + '。</span><span class="text-amber-200">得到：' + (got.length ? got.map(esc).join('、') : '—') + '</span>');
  }
  
  var summonRd = function (id, n, extra) {
    var ms = mapState.mobs, before = ms.slice(), got = L.boss.summon(id, n, extra);
    var b = (typeof bossOf === 'function') ? bossOf() : null;
    var hp = extra && extra.hp ? extra.hp : b ? b.hp * 0.005 : R.mobRef * Math.pow(((run && run.lv) || 100) / REF, 2.5) * R.mobHpK * ((run && hpTOf(run)) || 1);
    ms.forEach(function (m, i) { if (m && !m._dead && m !== before[i]) { m.hp = m.curHp = Math.max(1, Math.round(hp)); } });
    return got;
  };
  var hpTOf = function (r) { return R.hpT[r.D.id + (r.D.pickChain ? r.pick : '')] || R.hpT[r.D.id] || 1; };
  var place = function (idx, baseId, Lv, hpMult, extra, absHp) {
    var b = DB.mobs[baseId] || DB.mobs.afk_rd_base, m = scale(b, Lv, hpMult);
    m.hp = Math.max(1, Math.round((extra && extra._rdBoss || extra && extra._rdAdd ? R.bossRef : R.mobRef) * Math.pow(Lv / REF, 2.5) * (hpMult || 1)));
    if (absHp) m.hp = Math.round(absHp);
    var tk2 = run && !(extra && extra._rdMirror) && hpTOf(run); if (tk2) m.hp = Math.round(m.hp * tk2);
    var mob = L.boss.place(idx, m, Object.assign({ mobId: baseId, _rd: true, _dimRift: !(run && run.D.noRift), noAutoTeleport: true, noCharm: true }, extra || {}));
    if (extra && extra.n) { mob.n = extra.n; try { if (b.n && b.n !== extra.n) { if (!(GPT_ART && GPT_ART.includes(extra.n) && typeof _manifestCount === 'function' && _manifestCount('assets/anim/' + extra.n + '/idle_0.png') > 0)) L.aliasAnim(extra.n, b.n); if (b.img && !mob.img) mob.img = b.img; } } catch (e) {} }   
    if (mob) { mob.hp = mob.curHp = m.hp; }   
    return mob;
  };
  var endlessK = function () { return run.D.endless ? 1 + 0.15 * run.floor : 1; };
  var spawnWave = function () {
    var st = curStage(), d = run.D, hpk = (1 + R.allyHp * allyN()) * (d.noRift ? 1 : R.riftHp) * endlessK(), lv = d.noRift ? Math.max(60, Number(P().lv) || 80) : run.lv;
    run.pending = false;
    var bossTime = st.boss && (st.dur ? (tk() - run.st0) >= st.dur * 10 : run.wave >= (st.waves || 0));
    if (st.timed) bossTime = st.waveBoss && st.waveBoss[run.wave + 1];
    if (st.tb) { tbWave(lv); return; }
    if (st.mirror && !st.boss) { mirrorWave(lv, hpk); return; }
    if (bossTime && st.boss) {
      var bd = st.boss, re = bd.dragon ? run.pick : bd.re, baseId = re ? findBase(re) : 'afk_rd_base';
      var abs = typeof bd.hpAbs === 'function' ? bd.hpAbs(run) : bd.hp, n = bd.dragon ? (DB.mobs[baseId] ? DB.mobs[baseId].n : run.pick) : bd.n;
      var bossSlot = 2;
      if(st.timed && W.GiranRoam?.waveSize(0) && mobs()[bossSlot]?.curHp>0 && !mobs()[bossSlot]._dead){
        bossSlot = mobs().findIndex(x=>!x||x._dead||x.curHp<=0);
        if(bossSlot<0)bossSlot=mobs().length;
      }
      var m = place(bossSlot, baseId, lv + 5, (bd.hpX || 10) * hpk, { _rdBoss: true, _rdFinal: !!bd.final, boss: true, n: n }, abs ? abs * (1 + R.allyHp * allyN()) * endlessK() : 0);
      run.M = {}; run.bd = bd;
      if (bd.adds) { var aBase = bd.addRe ? findBase(bd.addRe) : baseId; for (var i = 0; i < bd.adds; i++) { var a = place([1, 3, 0, 4][i], aBase, lv, (bd.tentacles ? 1.5 : (bd.hpX || 10) * 0.4) * hpk, { _rdAdd: true, _rdTent: !!bd.tentacles, n: bd.addN || n }); a.boss = false; } }
      if (bd.mirrorAdds) mirrorWave(lv, hpk, true);
      if (bd.stars) { var ks = [['melee', '近距離'], ['ranged', '遠距離'], ['magic', '魔法'], ['all', '真實傷害以外']]; [m].concat(alive(function (x) { return x._rdAdd; })).forEach(function (x, i) { x._rdStar = ks[i][0]; x.n = '墜星（免疫' + ks[i][1] + '）'; }); }
      clog('<span class="font-bold" style="color:#67e8f9">【' + esc(st.n) + '】</span>' + esc(m.n) + ' 現身了。', 'enemy');
      try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(m); } catch (e) {}
      if (st.timed) run.wave++;
    } else {
      var pool = POOL(st.pool), nativePer = st.per || 4, per = W.GiranRoam?.waveSize(nativePer) ?? nativePer;
      var slots = W.GiranRoam?.waveSize(5) ?? 5;
      var free = Array.from({length:slots},(_,i)=>i).filter(function (i) { var x = mobs()[i]; return !x || x._dead || x.curHp <= 0; });
      per = Math.min(per, slots - mobs().filter(x=>x&&!x._dead&&x.curHp>0).length);
      for (var j = 0; j < per && j < free.length; j++) { var id = pool[Math.floor(Math.random() * pool.length)]; place(free[j], id, lv, R.mobHpK * hpk, d.id === 'past' ? { _rdWorm: true } : {}); }
      run.wave++;
    }
    try { if (!S().ff) renderMobs(); } catch (e) {}
  };
  var mirrorWave = function (lv, hpk, skipBoss) {
    var p = P(), list = [p].concat((p.allies || []).filter(Boolean)).slice(0, skipBoss ? 2 : 4), slots = skipBoss ? [1, 3] : [0, 1, 3, 4];
    list.forEach(function (x, i) {
      var mh = Math.max(1000, Math.round((x.mhp || 1000) * 0.7 * 15 * (hpk / R.riftHp))), dmg = Math.max(20, Math.round(((x.d && (x.d.meleeDmg || x.d.dmg)) || 60) * 0.7));
      var m = place(slots[i], findBase('騎士|戰士'), lv, 1, { _rdMirror: true, _rdOf: x === p ? 'p' : (p.allies || []).indexOf(x), _rdAdd: !!skipBoss, n: (x === p ? '你' : (x._allyName || x.name || '傭兵')) + '的倒影', boss: false }, mh);
      m.dmg = [1, dmg];
    });
    if (!skipBoss) run.wave++;
  };
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      if (mapState.current === MAP) { if (!mobs()[idx] || mobs()[idx]._dead) mobs()[idx] = null; if (run && run.pending && idx === 0) spawnWave(); return; }
      return oSpawn.apply(this, arguments);
    };
  }
  var nextStage = function () {
    var d = run.D;
    if (d.endless) { var f = run.floor, a = []; a.push(give('afk_rift_shard', 10 + f)); if (f >= 5 && Math.random() < 0.05) a.push(give('afk_rd_thread', 1)); if (f >= 10 && Math.random() < 0.005) a.push(give('afk_rd_remnant', 1)); run.floor++; sys('<span style="color:#67e8f9">第 ' + f + ' 層的守門者倒下了（' + a.filter(Boolean).map(esc).join('、') + '）。第 ' + run.floor + ' 層。</span>'); }
    else if (run.si + 1 >= d.stages.length) { finish(); return false; }
    else { run.si++; sys('<span style="color:#67e8f9">「' + esc(d.stages[run.si].n) + '」</span>'); }
    run.wave = 0; run.st0 = tk(); run.SM = {}; run.M = {}; run.bd = null; return true;
  };
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mobs()[idx], was = !!(m && m._dead), r = oKill.apply(this, arguments);
      try {
        if (m && !was && m._dead && m._rd && run && mapState.current === MAP) {
          if (run.D.onKill) run.D.onKill(run, m);
          if (m._rdBoss && !(run.bd && run.bd.stars)) alive(function (x) { return x._rd; }).forEach(function (x) { x.curHp = 0; x._dead = true; });
          var st = curStage();
          if (!st.timed && !alive(function (x) { return x._rd; }).length) {
            if (run.bd || (!st.boss && run.wave >= (st.waves || 0) && !st.dur) || (st.mirror && !st.boss)) { if (nextStage() === false) return r; }
            run.pending = true;
          }
        }
      } catch (e) { console.warn('[AFK-riftdg] kill', e); }
      return r;
    };
  }

  
  var hooked = false;
  var hookDamage = function () {
    var C = W.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function') return hooked;
    var o = C.damage; hooked = true;
    C.damage = function (actor, target, amount, opt) {
      try {
        if (run && target && target._rd && amount > 0) {
          var bd = run.bd;
          if (target._rdBoss && bd && bd.dmgIn) amount = bd.dmgIn(run, target, amount, opt && opt.kind, run.M);
          if (dragonOn('val')) amount *= 1.1;
          if (run.mirBuff) amount *= 1 + run.mirBuff;
          if (target._rdStar) { var k = opt && opt.kind; if (target._rdStar === k) amount = 0; else if (target._rdStar === 'all' && !(opt && opt.trueDmg)) amount *= 0.2; }
        }
      } catch (e) {}
      return o.call(this, actor, target, Math.max(0, Math.floor(amount)), opt);
    };
    return true;
  };
  if (!hookDamage()) { try { document.addEventListener('DOMContentLoaded', hookDamage); } catch (e) {} }
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) { if (!mob || !mob._rd || !run) return 1; var k = endlessK(); if (dragonOn('ant')) k *= 0.9; if (mob._rdBoss && run.bd && run.bd.dmgOut) k *= run.bd.dmgOut(run, mob, run.M); return k; });
  if (typeof W.foulWaterHealMult === 'function') {
    var oFoul = W.foulWaterHealMult;
    W.foulWaterHealMult = function () { var m = oFoul.apply(this, arguments); try { if (dragonOn('fa') && mapState.current === MAP) m *= 1.2; } catch (e) {} return m; };
    try { (0, eval)('foulWaterHealMult = window.foulWaterHealMult'); } catch (e) {}
  }
  
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uid) { var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid; }), r = oUse.apply(this, arguments); try { if (it && it.id === 'afk_cancel_scroll' && run && run.id === 'past' && run.si === 1) { run.meter -= 30; clog('<span class="text-red-400">在聖光滿溢的夜裡用了相消——光暗了下來，穩定度 −30%。</span>'); } } catch (e) {} return r; };
  }
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var t0 = tk(), r = oTick.apply(this, arguments);
      try {
        var cur = mapState.current; if (cur !== lastMap) { if (lastMap === MAP && run) run = null; lastMap = cur; }
        if (!run && cur === MAP && Date.now() - leaving > 3000) leave('<span class="text-amber-300">裂縫闔上了，你回到了席琳神殿。</span>');
        var t = tk();
        var p = P();
        if (run && cur === MAP && p && p.dead) { if (run.D.endless) finish(true); else leave('<span class="text-red-400">你在裂縫裡倒下了，這次挑戰失敗。</span>'); return r; }
        if (run && cur === MAP && t !== t0) {
          var d = run.D, st = curStage();
          if (run.until && Date.now() > run.until) { leave('<span class="text-red-400">時間到，裂縫闔上了——挑戰失敗。</span>'); return r; }
          if (st.timed) {
            
            var totW = Math.round(st.timed / st.spawnEvery), clearW = run.wave > 0 && !run.pending && !alive().length;
            if (t - run.st0 >= st.timed * 10 || (clearW && run.wave >= totW)) { finish(); return r; }
            if (clearW && run.SM.spawn && run.SM.spawn - t > 20) run.SM.spawn = t + 20;
            if (every(run.SM, 'spawn', st.spawnEvery, t) || run.wave === 0 && run.pending) { run.pending = true; spawnWave(); } }
          else { if (!run.pending && !alive(function (x) { return x._rd; }).length) run.pending = true; if (st.dur && run.pending === false && (t - run.st0) >= st.dur * 10 && !run.bd && !alive(function (x) { return x._rdBoss; }).length) run.pending = true; }
          if (st.onTick) st.onTick(run, t, run.SM);
          if (d.drillTick) d.drillTick(run, t);
          if (d.meterTick) d.meterTick(run, t);
          if (d.meter) { var downs = party().length; if (run._pc != null && downs < run._pc) run.meter -= 5 * (run._pc - downs); run._pc = downs; if (run.meter <= 0) { fail('時間線崩塌了'); return r; } }
          var b = bossOf(); if (b && run.bd && run.bd.mech && !L.boss.halted(b)) run.bd.mech(run, b, t, run.M);
          if (b && b._rdForce && b.curHp <= 0) { var idx = mobs().indexOf(b); b.curHp = 0; try { killMob(idx); } catch (e) {} }
        }
      } catch (e) { console.warn('[AFK-riftdg] tick', e); }
      return r;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }

  
  if (typeof W.killMob === 'function') {
    var oKill2 = W.killMob;
    W.killMob = function (idx) { var m = mobs()[idx], was = !!(m && m._dead), r = oKill2.apply(this, arguments); try { if (m && !was && m._dead && m._dimRift && !m._rd && mapState.current === 'pride_91_100' && Math.random() < 0.01) { give('afk_rd_feather', 1); sys('<span class="text-cyan-200">撿到了焦黑的光羽。</span>'); } } catch (e) {} return r; };
  }

  
  var TIERS = [[1, '第一段（剛進裂縫）'], [2, '第二段（取回 20% 以上）'], [3, '第三段（取回 40%）']];
  var paintDoom = function (div) {
    var box = div.querySelector('#afk-rd-doom'); if (!box) return; var p = P(); if (!p) return; var d = BYID.doom, why = canEnter(d);
    K.repaint(box, K.rowHtml({ key: 'doom', name: esc(d.n) + (p.afkDoomWield ? '　<span style="color:#86efac">✓ 已握回劍</span>' : ''), color: '#f87171', desc: esc(d.lore), note: '每天 1 次　時限 15 分鐘', why: why, btns: [['go:doom:', '進入', !why]] }, 'data-rd'));
  };
  var paint = function (div) {
    if (div.querySelector('#afk-rd-doom')) return paintDoom(div);
    var box = div.querySelector('#afk-rd-gate'); if (!box) return; var p = P(); if (!p) return;
    var rp = DR.recoverPct(p), pf = DR.panelF ? Math.round(DR.panelF(p) * 100) : 50 + rp;   
    var h = '<div class="ax-note">目前的力量：<b>' + pf + '%</b>（裂縫裡面板壓到 50%，已取回 ' + rp + '%／最多 40%）　血龍鑽：' + cnt(BLOOD).toLocaleString() + (DR.on() ? '' : '　<span class="no">次元裂縫沒有打開</span>') + '</div>';
    if (DR.on()) h += '<div class="ax-note">持有次元獵殺證明 <b>' + cnt(W.TwistedSpace.proof).toLocaleString() + '</b> 張。每個每日副本可用證明與血龍鑽加場五次，進場時另付原入場材料。證明可在時光屋取得。</div>';
    if (DR.RANKS) { var rk = DR.rec(p).rank || 0, nx = DR.RANKS[rk + 1], rw = DR.rankWhy(p); h += K.rowHtml({ key: 'drank', name: '遠征位階（裂縫）：' + DR.RANKS[rk].n, color: '#67e8f9', desc: nx ? '下一階「' + nx.n + '」：' + (nx.cur === 'exped' ? '遠征點數 ' : '裂縫點數 ') + nx.cost + '。' + nx.d : '已經是最高位階。', note: '裂縫點數 ' + (DR.rec(p).pts || 0) + '（每個副本最後頭目每天第一次 10 點，一天最多 60）', why: nx ? rw : '', btns: nx ? [['rank:', '升階', !rw]] : [] }, 'data-rd'); }
    TIERS.forEach(function (tr) {
      h += '<div class="ax-h" style="margin-top:8px">' + tr[1] + '</div>';
      D.filter(function (d) { return d.tier === tr[0] && !d.npc; }).forEach(function (d) {
        var picks = d.pick || [['', '']], s = store(p);
        picks.forEach(function (pk) {
          var choice = pk[0] || undefined, why = canEnter(d,choice), cap = remaining(d,choice);
          var buttons = [['go:' + d.id + ':' + pk[0], '進入', !why]], fee = reentry(d,choice);
          if (fee && !entryGate(d,choice)) {
            why = reentryShortage(fee);
            buttons.push(['extra:' + d.id + ':' + pk[0], '兌換第 ' + fee.next + ' 次入場 · ' + fee.price + ' 張證明＋' + fee.blood.toLocaleString() + ' 血龍鑽',!why]);
          }
          h += K.rowHtml({ key: d.id + pk[0], name: esc(d.n) + (pk[1] ? '・' + esc(pk[1]) : '') + (s.clear[d.id + (d.pickChain ? pk[0] : '')] ? '　<span style="color:#86efac">✓</span>' : ''), color: '#67e8f9', desc: pk === picks[0] ? esc(d.lore) : '', note: '入場：' + esc(feeTxt(d)) + '　' + (d.per === 'week' ? '本週' : '今天') + '剩 ' + Math.max(0, cap) + ' 次' + (d.min ? '　時限 ' + d.min + ' 分鐘' : '') + (d.endless && s.best ? '　最高第 ' + s.best + ' 層' : ''), why: why, btns: buttons }, 'data-rd');
        });
      });
    });
    K.repaint(box, h);
  };
  var render = function (div) {
    if (!div) return; K.css();
    div.innerHTML = '<div class="afk-ax"><div class="ax-lore">那道縫在神殿的角落裡呼吸。「這扇門只能從外面開。」有人在門框上刻過這行字，又被劃掉了一半。</div></div>';
    var box = document.createElement('div'); box.className = 'afk-ax'; box.id = 'afk-rd-gate'; div.appendChild(box); paint(div);
    if (!div.__afkRdBound) { div.__afkRdBound = true; div.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-rd]'); if (!b || b.disabled || !(div.querySelector('#afk-rd-gate') || div.querySelector('#afk-rd-doom'))) return; var k = (b.getAttribute('data-rd') || '').split(':'); if (k[0] === 'go') enter(k[1], k[2] || undefined); else if (k[0] === 'extra') redeem(k[1],k[2] || undefined); else if (k[0] === 'rank') DR.rankUp(); paint(div); }); }
  };
  K.addNpc(TOWN, { id: NPC_ID, n: NPC_N, title: '次元裂縫', type: 'quest', classicHide: true, d: '神殿角落一道會呼吸的縫。次元裂縫打開時，從這裡進入裂縫的副本。' });
  
  try { if (typeof NPC_SPR !== 'undefined' && !NPC_SPR.rift_gate) NPC_SPR.rift_gate = { g: 'rift_gate', f: 12, shadow: false }; if (typeof NPC_SPR_FIXED !== 'undefined') NPC_SPR_FIXED[NPC_ID] = 'rift_gate'; } catch (e) {}
  K.hookNpc(NPC_ID, NPC_N, '次元裂縫', render);
  var renderDoom = function (div) {
    if (!div) return; K.css();
    div.innerHTML = '<div class="afk-ax"><div class="ax-lore">「我們放下劍，是因為劍再也砍不動龍了。」守墓的老龍騎士看著你空著的手，「可是你不一樣。」</div></div>';
    var box = document.createElement('div'); box.className = 'afk-ax'; box.id = 'afk-rd-doom'; div.appendChild(box); paintDoom(div);
    if (!div.__afkRdBound) { div.__afkRdBound = true; div.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-rd]'); if (!b || b.disabled) return; var k = (b.getAttribute('data-rd') || '').split(':'); if (k[0] === 'go') enter(k[1], k[2] || undefined); paint(div); }); }
  };
  K.addNpc(DOOM_TOWN, { id: 'npc_afk_doomgrave', n: '劍塚的守墓人', title: '龍騎士', type: 'quest', classicHide: true, d: '在貝希摩斯村外守著一座劍塚的老龍騎士。' });
  K.hookNpc('npc_afk_doomgrave', '劍塚的守墓人', '龍騎士', renderDoom);

  function growthCanShortcut(before) {
    if(!run||!before||run.id!==before.id||run.si!==before.si||run.wave!==before.wave||run.D.endless)return false;
    var stage=curStage();return !!(run.si+1<run.D.stages.length&&!stage.boss&&!stage.timed&&!stage.dur&&!stage.mirror&&!run.bd);
  }
  function growthShortcut(before) {
    if(!growthCanShortcut(before))return false;
    
    run.si++;run.wave=0;run.st0=tk();run.SM={};run.M={};run.bd=null;run.pending=true;
    mapState.mobs=[null,null,null,null,null];mapState.targetIdx=-1;return true;
  }
  function growthCheckpoint(){if(!run)return null;var copy=Object.assign({},run);delete copy.D;delete copy.bd;return JSON.parse(JSON.stringify(copy));}
  function growthRestore(q){if(!q||!BYID[q.id])throw Error('副本進度不相容');run=Object.assign({},q,{D:BYID[q.id]});var stage=curStage();run.bd=mobs().some(function(m){return m&&m._rdBoss&&!m._dead;})?stage.boss:null;lastMap=MAP;}
  (W.LineageAbsoluteDamageGates=W.LineageAbsoluteDamageGates||[]).push(function(a,b,n,k){
    if(!run||!b||!b._rd)return n;var M=run.M||{};
    if(b._rdStar===k||b._rdBoss&&(M.book&&!b._rdForce||M.wit&&!b._rdForce||M.cut!=null&&M.cut<8||M.core||(M.fly||0)>tk()))return 0;
    return n;
  });
  
  if (typeof W.tick === 'function') {
    var oTickW = W.tick;
    W.tick = function () {
      var r = oTickW.apply(this, arguments);
      try {
        if (run && run.pending && mapState.current === MAP) { run._pw = (run._pw || 0) + 1; if (run._pw > 10) { run._pw = 0; W.spawnMob(0); } }
        else if (run) run._pw = 0;
      } catch (e) {}
      return r;
    };
  }
  W.__afkRiftDg = { growthCanShortcut:growthCanShortcut,growthShortcut:growthShortcut,growthCheckpoint:growthCheckpoint,growthRestore:growthRestore, D: D, BYID: BYID, R: R, reentry:reentry, redeem:redeem, remaining:remaining, canEnter: canEnter, enter: enter, run: function () { return run; }, store: store, MAP: MAP, findBase: findBase, nextStage: nextStage, earthField: earthField };
  try { console.log('[AFK-riftdg] 已載入：次元裂縫的副本 ' + D.length + ' 個'); } catch (e) {}

  
  
  
  var GPT_ART = ["伊娃的鎖鏈", "反王 肯恩", "搜尋之光", "守門影", "裂痕的窺視者", "鐘擺守衛", "鏽蝕的鐘匠", "停擺之主 克羅諾斯塔", "映照者 米菈", "熔岩挖掘者 博格", "墮光天使 阿納金", "墜星", "星蝕者 艾斯崔亞", "第二世的你", "殷海薩", "斷劍的龍騎士", "握劍的回憶", "衝角的牧者 伊芙蕾", "磐石的公牛 葛倫", "鏡雙子 莉亞與莉歐", "鏡雙子 莉歐", "潮甲的守衛 卡斯", "金鬃獅王 雷恩", "靜謐的祈禱者 瑟芙", "衡量者 艾斯特", "毒尾的刺客 薩迦", "星矢的獵手 奧瑞", "斷罪的山羊 卡普", "寒泉的侍者 阿克亞", "雙鰭的歌姬 菲絲", "魚形分身", "滿月的歐文", "巴爾森的鎧甲", "海音的深淵歌姬", "沒有影子的人", "黑暗之星", "裂縫的影子", "走向窗邊的影子", "時之蛀蟲", "呼喊者", "發光的齒輪", "天梯守衛", "監視之眼", "縫口", "最早的那一點光", "觸手", "不肯放下的劍", "白羊宮的星衛", "金牛宮的星衛", "雙子宮的星衛", "巨蟹宮的星衛", "獅子宮的星衛", "處女宮的星衛", "天秤宮的星衛", "天蠍宮的星衛", "射手宮的星衛", "摩羯宮的星衛", "水瓶宮的星衛", "雙魚宮的星衛"];
  var GPT_BIG = ["停擺之主 克羅諾斯塔", "熔岩挖掘者 博格", "墮光天使 阿納金", "星蝕者 艾斯崔亞", "殷海薩", "握劍的回憶", "衝角的牧者 伊芙蕾", "磐石的公牛 葛倫", "鏡雙子 莉亞與莉歐", "鏡雙子 莉歐", "潮甲的守衛 卡斯", "金鬃獅王 雷恩", "靜謐的祈禱者 瑟芙", "衡量者 艾斯特", "毒尾的刺客 薩迦", "星矢的獵手 奧瑞", "斷罪的山羊 卡普", "寒泉的侍者 阿克亞", "雙鰭的歌姬 菲絲", "滿月的歐文", "巴爾森的鎧甲", "海音的深淵歌姬", "沒有影子的人", "黑暗之星"];
  var GG = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
  var clearCache = function (n) { try { var c = GG('_mobAnimCache'); if (c) delete c[n]; } catch (e) {} };
  var gptArt = function () {
    var names = GG('MOB_ANIM_NAMES'), alias = GG('MOB_ANIM_ALIAS'); if (!names || !names.add) return;
    var drop = ['MOB_ANIM_8DIR', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_BAKED_SHADOW', 'MOB_ANIM_SPRITE_SHADOW', 'MOB_SHADOW_TINT', 'MOB_ANIM_SMALL'].map(GG);
    var ylift = GG('MOB_YLIFT'), bigS = GG('MOB_ANIM_BIG');
    GPT_ART.forEach(function (n) {
      if (n === '墮光天使 阿納金' && alias && alias[n] && /^墮光天使 阿納金・/.test(alias[n])) { names.add(n); return; }   
      names.add(n); if (alias && alias[n]) { delete alias[n]; clearCache(n); }
      drop.forEach(function (st) { if (st && st.delete) st.delete(n); });
      if (ylift && ylift[n] != null) delete ylift[n];
      if (bigS && bigS.add && GPT_BIG.indexOf(n) >= 0) bigS.add(n);
    });
    
    ['近距離', '遠距離', '魔法', '真實傷害以外'].forEach(function (k) {
      var n = '墜星（免疫' + k + '）'; names.add(n); if (alias && alias[n] !== '墜星') { alias[n] = '墜星'; clearCache(n); }
      drop.forEach(function (st) { if (st && st.delete) st.delete(n); });
      if (bigS && bigS.add && bigS.has && bigS.has('墜星')) bigS.add(n);
    });
  };
  var anakinArt = function (f) {
    var alias = GG('MOB_ANIM_ALIAS'), n = '墮光天使 阿納金', to = { 2: '神諭', 3: '光翼', 4: '天梯', 5: '沉默' }[f];
    if (!alias) return;
    if (to) alias[n] = n + '・' + to; else delete alias[n];
    clearCache(n);
  };
  W.__afkGptArt = { names: GPT_ART, apply: gptArt, anakin: anakinArt };
  gptArt(); W.addEventListener('load', function () { gptArt(); setTimeout(gptArt, 2000); });
})();

}catch(e){try{console.error("[pack] afk-riftdungeons.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (W.AFK_TOGGLES && W.AFK_TOGGLES.register) W.AFK_TOGGLES.register({ id: 'riftquest', name: '劇情「吞噬天空的光」「伊娃的水」', desc: '次元裂縫任務線 6 章＋伊娃支線 3 章', group: '劇情', def: true });
  if (W.AFK_TOGGLES && W.AFK_TOGGLES.enabled && !W.AFK_TOGGLES.enabled('riftquest')) return;
  var L = W.__afkLore; if (!L) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };
  var esc = L.esc, sys = L.sys;
  var classic = function (p) { return !!(p && p.classicMode); };
  var IMG = 'assets/icons/items/';
  var HALF_ID = 'npc_afk_halfsherine', HALF_N = '半身的席琳';
  var riftOn = function () { try { return !!(W.__afkDimRiftOn && W.__afkDimRiftOn()); } catch (e) { return false; } };
  
  var t3win = function (p) { return !!(p && p.afkFinalTier && p.afkFinalTier.t3 === 'win'); };
  var opened = function (p) { var r = p && p.afkDimRift; return !!(t3win(p) && r && r.ever); };
  var TAIL = '（次元裂縫開著時才會掉）';

  var Q = {
    ero: { id: 'afk_rq_ero', n: '縫隙侵蝕結晶', img: IMG + '原石碎片.png', d: '裂縫的光落在怪物身上凝成的結晶，握在手裡會發燙。' },
    stay: { id: 'afk_rq_stay', n: '被拆開的光', img: IMG + '原石碎片.png', d: '在裂縫的光底下站了很久的人，身上會剝落這樣的光。' },
    root: { id: 'afk_rq_root', n: '枯萎的根脈', img: IMG + '原石碎片.png', d: '精靈墓穴底下的根，裡面的以太被抽得一乾二淨。' },
    heart: { id: 'afk_rq_heart', n: '被吸乾的樹心', img: IMG + '原石碎片.png', d: '深淵之主守著的樹心，摸起來像一塊冷掉的炭。' },
    seed: { id: 'afk_rq_seed', n: '沉睡的世界之樹種子', img: IMG + '原石碎片.png', d: '藏在日出之國的種子。它在異國長大，不認得天上的光。' },
    charm: { id: 'afk_rq_charm', n: '種子的守護符', img: IMG + '古代的卷軸.png', d: '日出之國的妖怪們貼在種子旁邊的符。' },
    plume: { id: 'afk_rq_plume', n: '沉默的光羽', img: IMG + '原石碎片.png', d: '傲慢之塔頂端落下的羽毛，摸不到溫度，也聽不到聲音。' },
    oracle: { id: 'afk_rq_oracle', n: '傳不下去的神諭', img: IMG + '古代的卷軸.png', d: '墮光天使倒下時留下的話，只寫到一半。' },
    assent: { id: 'afk_rq_assent', n: '龍的同意', img: IMG + '原石碎片.png', d: '一片自己脫落的龍鱗。龍不會把鱗交給敵人。' },
    log: { id: 'afk_rq_log', n: '沉船的航海日誌', img: IMG + '古老的交易文件.png', d: '墓船船長的日誌，最後一頁寫著：「天空裂開的那天，我們往另一邊划。」' },
    page: { id: 'afk_rq_page', n: '墜星的一頁', img: IMG + '古代的卷軸.png', d: '從天上掉下來的一頁故事，筆跡和說書人的很像。' },
    evaw: { id: 'afk_rq_evaw', n: '混了光的水', img: IMG + '原石碎片.png', d: '伊娃王國的水，底下沉著一層金色的光。' },
    refl: { id: 'afk_rq_refl', n: '看不見自己的倒影', img: IMG + '原石碎片.png', d: '倒影迴廊最深處的鏡片，照得出每一個人，唯獨照不出拿著它的人。' },
    oath: { id: 'afk_rq_oath', n: '精靈王的證言', img: IMG + '古代的卷軸.png', d: '四位精靈王各寫了一行字，說的是同一件事。' },
    tear: { id: 'afk_rq_tear', n: '伊娃的眼淚', img: IMG + '原石碎片.png', d: '水之女神第一次為自己流的眼淚。' },
    word: { id: 'afk_rq_word', n: '被截斷的神諭', img: IMG + '古代的卷軸.png', d: '從墮光天使身上取回的神諭，伊娃要親眼看看上面寫了什麼。' }
  };
  var DRAGONS = ['安塔瑞斯', '法利昂', '巴拉卡斯', '林德拜爾'];
  var SUN = { sunrise_east: '東之地', sunrise_west: '西之地', sunrise_north: '北之地', sunrise_castle: '城墎' };
  var KINGS = ['土精靈王', '水精靈王', '風精靈王', '火精靈王'];
  
  var RULE = {
    afk_rq_ero: { field: true },
    afk_rq_root: { maps: ['elf_grave'] },
    afk_rq_heart: { names: ['深淵之主'], rift: true },
    afk_rq_seed: { maps: Object.keys(SUN), uniqMap: true, anyMob: true },
    afk_rq_charm: { maps: Object.keys(SUN) },
    afk_rq_plume: { maps: ['pride_91_100', 'pride_f91', 'pride_f92', 'pride_f93', 'pride_f94', 'pride_f95', 'pride_f96', 'pride_f97', 'pride_f98', 'pride_f99', 'pride_f100'] },   
    afk_rq_oracle: { names: ['墮光天使 阿納金'], boss: true },
    afk_rq_assent: { dragon: true },
    afk_rq_log: { names: ['深淵的大王烏賊'], boss: true },
    afk_rq_page: { names: ['星蝕者 艾斯崔亞'], boss: true },
    afk_rq_evaw: { maps: ['eva_kingdom'] },
    afk_rq_refl: { names: ['映照者 米菈'], boss: true },
    afk_rq_oath: { names: KINGS, uniq: true, rift: true },
    afk_rq_tear: { maps: ['eva_kingdom'] },
    afk_rq_word: { names: ['墮光天使 阿納金'], boss: true }
  };
  var req = function (q, need, extra) { return Object.assign({ need: need, mobs: [] }, q, { d: q.d + (extra || '') }); };

  
  var line = L.defineLine({
    id: 'riftq', name: '吞噬天空的光', own: HALF_ID, hostIds: ['npc_afk_gt_rift', 'npc_mother', 'npc_shenien', HALF_ID, 'npc_orachilia', 'npc_afk_storyteller'], hostN: '次元裂隙',
    intro: '天上的縫從兩道變成了三道。光從縫裡落下來，落在哪裡，哪裡就開始被拆開。（完成二次轉生、打贏終焉第三階層並進過次元裂縫一次後接取；任務道具只在次元裂縫裡取得）',
    outro: '說書人笑了，笑得很久：「我說過我只是個講故事的人。好吧——我叫格蘭肯。下一段故事，要從一把砸毀過巨人之都的錘子說起。」',
    chapters: [
      { lv: 80, title: '縫隙的第一道裂紋', map: '次元裂縫中任一野外（一般怪）＋不回村撐過 10 分鐘・接取：長老會議廳 次元裂隙',
        story: '次元裂隙：「我說過，裂痕的另一頭有人在往這邊看。現在，她伸手了。」我是從下面被撕開的；天上那幾道，是從上面割開的——很乾淨、很筆直，像一道切口。去外面待一會兒，別急著回村子。親身感覺一下，她要對這個世界做什麼。',
        reqs: [req(Q.ero, 50, TAIL), req(Q.stay, 1, '（次元裂縫開著時，在村莊以外連續撐過 10 分鐘取得；回村、倒下或關掉裂縫會重算）')],
        first: [['afk_rift_shard', 100], ['afk_dim_crystal', 500], ['afk_star_dust', 300]] },
      { lv: 80, title: '世界之樹在流血', map: '次元裂縫中的精靈墓穴（一般怪）＋深淵之主・接取：妖精森林 迷幻森林之母',
        story: '迷幻森林之母：「我們向她祈禱了幾千年，她回應我們的方式，是拿走這棵樹。」樹的以太正被抽向天空。根脈上張著一層光龍的結界——奧拉奇里亞聽了神諭，替那道光守著樹根，她以為自己在保護它。根還連著每一座村子，只要根還在，村子就還是安全的。',
        reqs: [req(Q.root, 40, TAIL), req(Q.heart, 3, TAIL)],
        first: [['afk_dim_xcrystal', 100], ['afk_rd_water', 3], ['afk_rd_sand', 10]] },
      { lv: 80, title: '流落異國的種子', map: '次元裂縫中的日出之國 東之地、西之地、北之地、城墎（一般怪）・接取：希培利亞村莊 希蓮恩',
        story: '希蓮恩：「河童說，交給牠們種子的是一個水色頭髮的女人，眼睛很悲傷。」當年被偷運出國的世界之樹種子，是席琳託付給異國的妖怪們藏起來的。在異國長大的分身不認得天上的光，所以吸不走——那是她留給這個世界的後路。',
        reqs: [req(Q.seed, 4, '（東之地、西之地、北之地、城墎各一顆）' + TAIL), req(Q.charm, 60, TAIL)],
        first: [['afk_fate_unlock', 1], ['afk_rd_mirror', 20], ['afk_split_dust', 300]] },
      { lv: 80, title: '沉默的天使', map: '次元裂縫中的傲慢之塔 91～100 樓（一般怪）＋墮光天使 阿納金（任一形態）・接取：席琳神殿 半身的席琳',
        story: '半身的席琳：「是他牽著我的手走上那座塔的。他的手在發抖。」阿納金的號角，是天上向人間傳話用的。亞丁的祭司們開始吵架了：一派說光沒有錯，另一派第一次在祈禱時睜開眼睛。打倒他，讓神諭傳不下來。',
        reqs: [req(Q.plume, 40, TAIL), req(Q.oracle, 5, '（墮光天使 阿納金任一形態，每次打倒得到一份）')],
        first: [['afk_rd_pick', 2], ['afk_rd_feather', 20], ['afk_time_mirror', 2]] },
      { lv: 80, title: '第二次諸神之戰', map: '次元裂縫中的四龍巢穴或四龍副本・裂縫（四條龍各一次）・接取：燃柳村 奧拉奇里亞（交付時隊伍裡要有龍騎士）',
        story: '奧拉奇里亞：「我替那道光守了樹根，守到樹快死了，才知道自己守的是誰。」她撤掉了根脈上的結界。「上一次，我求母親住手。這一次，我們一起叫另一位住手。」去請四條龍點頭；龍不會把鱗交給敵人。',
        reqs: [req(Q.assent, 4, '（安塔瑞斯、法利昂、巴拉卡斯、林德拜爾各一片）')],
        first: [['afk_fate_unlock', 2], ['afk_dim_xcrystal', 200], ['afk_rd_scale', 10]],
        onDone: function () { var t = ['<span class="afk-lore" style="color:#fcd34d">普洛凱爾：「龍騎士守了這棵樹幾百年，原來是在等今天。」</span>', '<span class="afk-lore" style="color:#cbd5e1">天空裂開了。一道光筆直地落向四龍——奧拉奇里亞張開翅膀擋在前面。光散去的時候，她已經不在了。</span>', '<span class="afk-lore" style="color:#cbd5e1">裂縫的另一邊有星星，不是你認得的任何一顆。</span>']; t.forEach(function (h, i) { setTimeout(function () { sys(h); }, 800 + i * 900); }); } },
      { lv: 80, title: '說書人的笑', map: '漂流的墓船 深淵的大王烏賊＋星墜的祭壇 星蝕者 艾斯崔亞・接取：席琳神殿 無名的說書人',
        story: '說書人：「人類改寫過一次神話，我笑了。這一次改寫的是神自己，我笑不出來。」他說故事散落在兩個地方：一艘往天空另一邊划的船，和一顆從天上掉下來的星。把那兩頁帶回來，他就把結局講給你聽。',
        reqs: [req(Q.log, 1), req(Q.page, 1)],
        first: [['afk_fate_unlock', 1], ['afk_star_core', 15], ['afk_merge_dust', 10]],
        onDone: function () { var t = ['<span class="afk-lore" style="color:#a5f3fc">半身的席琳把手伸進水裡，撈起一片燒焦的龍鱗。「妳替我擋過一次光。這一次，換我。」</span>', '<span class="afk-lore" style="color:#fcd34d">奧拉奇里亞睜開眼睛。燃柳村的天空，下了第一場雨。</span>']; t.forEach(function (h, i) { setTimeout(function () { sys(h); }, 2200 + i * 900); }); } }
    ]
  });

  
  var eva = L.defineLine({
    id: 'evaq', name: '伊娃的水', hostIds: ['npc_lumiel'], hostN: '琉米埃爾',
    intro: '「女神最近不太說話了。」受伊娃眷顧的鍛者琉米埃爾說，海音的水井裡，開始浮起不該有的光。（完成「吞噬天空的光」第 3 章後接取；任務道具只在次元裂縫裡取得）',
    outro: '伊娃：「我替她管了幾千年的水，管到忘了水是誰的。」水色頭髮的女人站在她身後，沒有說話，只是把她扶了起來。',
    chapters: [
      { lv: 80, title: '水之權柄', map: '次元裂縫中的伊娃王國（一般怪）＋倒影迴廊 映照者 米菈・接取：海音 琉米埃爾',
        story: '琉米埃爾：「女神把水之權柄握得很緊，可是水不聽她的。」伊娃王國的水底沉著一層金光——伊娃握著的，是從席琳手裡拿走的權柄。倒影迴廊最深處有一面鏡子，照得出每一個人，唯獨照不出拿著它的人。帶回來給女神看。',
        reqs: [req(Q.evaw, 40, TAIL), req(Q.refl, 1, '（倒影迴廊 映照者 米菈）')],
        first: [['afk_rd_neptune', 30], ['afk_rd_water', 5]] },
      { lv: 80, title: '女神的劍', map: '次元裂縫中的傲慢之塔頂 土、水、風、火精靈王（各一次）・接取：海音 琉米埃爾',
        story: '伊娃：「如果我是傀儡，那就讓我親手斬斷線。」她要去死亡之海，殺掉剩下的那一半席琳，證明自己不是誰的手。帕格里奧、瑪普勒、莎哈攔在海邊，說書人也來了。四位精靈王寫下證言：水之權柄是被一道光從席琳手裡切下來，再放進伊娃掌心的。',
        reqs: [req(Q.oath, 4, '（土、水、風、火精靈王各一份）' + TAIL)],
        first: [['afk_fate_unlock', 1], ['afk_dim_xcrystal', 200]] },
      { lv: 80, title: '水回到水裡', map: '次元裂縫中的伊娃王國（一般怪）＋墮光天使 阿納金（任一形態）・接取：海音 琉米埃爾',
        story: '伊娃：「把神諭拿來，我要親眼看。」神諭上寫著她的名字，寫在「可以捨棄」那一欄。她把權柄還給了水，轉身對著天空舉起劍——那道光比劍快。伊娃王國下了很久的雨，雨水是黑的，跟夢裡一樣。',
        reqs: [req(Q.tear, 30, TAIL), req(Q.word, 1, '（墮光天使 阿納金任一形態）')],
        first: [['afk_time_mirror', 3], ['afk_merge_dust', 10], ['afk_fate_unlock', 1]],
        onDone: function () { var t = ['<span class="afk-lore" style="color:#a5f3fc">半身的席琳在雨裡蹲下來，捧起一掌黑色的水：「妹妹，該醒了。」</span>', '<span class="afk-lore" style="color:#cbd5e1">海音的水井裡，光沉下去了。</span>']; t.forEach(function (h, i) { setTimeout(function () { sys(h); }, 1500 + i * 900); }); } }
    ]
  });

  var keyR = function (i, p) { return L.keyOf(line, i, QC(p || P() || {}) || ''); };
  var keyE = function (i, p) { return L.keyOf(eva, i, QC(p || P() || {}) || ''); };
  var idxOf = function (key) { var m = /^afkL_(riftq|evaq)_(\d+)_/.exec(String(key || '')); return m ? { l: m[1], i: Number(m[2]) - 1 } : null; };
  var have = function (id) { return typeof questCountId === 'function' ? questCountId(id) : 0; };
  var st = function (p) { p.afkRiftQ = p.afkRiftQ && typeof p.afkRiftQ === 'object' ? p.afkRiftQ : {}; return p.afkRiftQ; };
  var halfOn = function (p) { return !!(p && (p.afkTruth || t3win(p))); };   
  var baseCls = function (a) { var c = a && (a._awkSw || a.cls); try { var b = W.__afkAwkMerc && W.__afkAwkMerc.baseOf(c); if (b) return b; } catch (e) {} return a === P() ? QC(a) : c; };
  var hasDK = function (p) { if (baseCls(p) === 'dragon') return true; return (p.allies || []).some(function (a) { return a && baseCls(a) === 'dragon'; }); };

  var gate = function (x, p) {
    if (classic(p)) return '經典模式沒有這條劇情。';
    if (Math.floor(p.rebirth || 0) < 2) return '要完成二次轉生。';
    if (!t3win(p)) return '要先打贏終焉第三階層、能踏進次元裂縫，才能接這條劇情。';
    if (!opened(p)) return '先進一次次元裂縫（席琳神殿 裂縫的守門人）。';
    if (x.l === 'riftq' && x.i === 3 && !halfOn(p)) return '半身的席琳還沒有醒來。（要先在終焉第三階層看過真相）';
    if (x.l === 'evaq' && x.i === 0 && trialQStateFor(p, keyR(2, p)) !== 2) return '琉米埃爾：「女神不見外人。」（要先完成「吞噬天空的光」第 3 章）';
    return '';
  };
  (W.__afkQGates = W.__afkQGates || []).push(function (key, p) { var x = idxOf(key); return x && p ? gate(x, p) : ''; });   
  if (typeof W.trialQAccept === 'function') {
    var oAcc = W.trialQAccept;
    W.trialQAccept = function (key) {
      var x = idxOf(key), p = P();
      if (x && p) { var why = gate(x, p); if (why) { sys('<span class="text-amber-300">' + esc(why) + '</span>'); try { W.alert('還不能接這個任務：' + why); } catch (e) {} return; } }   
      
      if (x && p && x.l === 'riftq' && x.i === 3 && !p.afkTruth && W.__afkTruthTalk) { try { setTimeout(function () { W.__afkTruthTalk(p); }, 800); } catch (e) {} }
      return oAcc.apply(this, arguments);
    };
  }
  if (typeof W.trialQComplete === 'function') {
    var oDone = W.trialQComplete;
    W.trialQComplete = function (key) {
      var x = idxOf(key), p = P();
      if (x && p && x.l === 'riftq' && x.i === 4 && trialQState(key) === 1 && !hasDK(p)) { sys('<span class="text-amber-300">奧拉奇里亞：「這件事，要有龍騎士在場見證。」（你本人或出戰的傭兵要有龍騎士）</span>'); return; }
      return oDone.apply(this, arguments);
    };
  }

  
  var NEED = {};
  [line, eva].forEach(function (ln) { ln.chapters.forEach(function (c, i) { c.reqs.forEach(function (r) { NEED[r.id] = { need: r.need, i: i, ln: ln }; }); }); });
  var needOf = function (id) { return (NEED[id] || {}).need || 0; };
  var activeFor = function (id, p) { var x = NEED[id]; if (!x) return false; return trialQStateFor(p, L.keyOf(x.ln, x.i, QC(p))) === 1 && have(id) < x.need; };
  var giveOne = function (p, id, why) {
    try { gainItem(id, 1, true, true); } catch (e) { return; }
    var d = DB.items[id] || {}, ln = NEED[id].ln;
    sys('<span style="color:#67e8f9">✦ ' + esc(ln.name) + '：取得 ' + esc(d.n || id) + '（' + Math.min(have(id), needOf(id)) + '／' + needOf(id) + '）' + (why ? '・' + esc(why) : '') + '</span>');
  };
  var inTown = function () { var id = (typeof mapState !== 'undefined' && mapState) ? mapState.current : ''; return !!(id && ((DB.towns && DB.towns[id]) || /^town_/.test(id))); };
  var dragonOf = function (n) { n = String(n || ''); for (var j = 0; j < DRAGONS.length; j++) if (n.indexOf(DRAGONS[j]) >= 0) return DRAGONS[j]; return ''; };
  function onKill(m, map) {
    var p = P(); if (!p || !m || classic(p)) return;
    var on = riftOn(), n = m.n || '', s = st(p);
    Object.keys(RULE).forEach(function (id) {
      if (!activeFor(id, p)) return;
      var r = RULE[id], hit = false, why = '';
      if (r.field && on && !m.rd && !m.boss && !inTown()) hit = true;
      if (r.maps && on && r.maps.indexOf(map) >= 0 && (r.anyMob || !m.boss)) {
        if (r.uniqMap) { s.sun = s.sun || {}; if (!s.sun[map]) { s.sun[map] = 1; hit = true; why = SUN[map] || ''; } }
        else hit = true;
      }
      if (r.names) {
        var nm = r.names.filter(function (x) { return n === x || n.indexOf(x) >= 0; })[0];
        var ok = nm && (!r.boss || m.boss || m.rdBoss) && (!r.rift || on || m.rd);
        if (ok) { if (r.uniq) { s.kings = s.kings || {}; if (!s.kings[nm]) { s.kings[nm] = 1; hit = true; why = nm; } } else hit = true; }
      }
      if (r.dragon && (m.boss || m.rdBoss) && (on || m.rd)) { var dg = dragonOf(n); s.dragons = s.dragons || {}; if (dg && !s.dragons[dg]) { s.dragons[dg] = 1; hit = true; why = dg; } }
      if (hit) giveOne(p, id, why);
    });
    
    try { if (s.sun && Object.keys(s.sun).length && activeFor('afk_rq_seed', p) && Object.keys(s.sun).length > have('afk_rq_seed')) s.sun = {}; if (s.kings && Object.keys(s.kings).length && activeFor('afk_rq_oath', p) && Object.keys(s.kings).length > have('afk_rq_oath')) s.kings = {}; if (s.dragons && Object.keys(s.dragons).length && activeFor('afk_rq_assent', p) && Object.keys(s.dragons).length > have('afk_rq_assent')) s.dragons = {}; } catch (e) {}
  }
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = null, map = '';
      try { m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null; map = mapState.current; } catch (e) {}
      var snap = m ? { n: m.n, boss: !!m.boss, rd: !!m._rd, rdBoss: !!m._rdBoss, dead: !!m._dead } : null;
      var r = oKill.apply(this, arguments);
      try { if (snap && !snap.dead) onKill(snap, map); } catch (e) { console.warn('[AFK-riftquest] kill', e); }
      return r;
    };
  }
  
  setInterval(function () {
    try {
      var p = P(); if (!p || !activeFor('afk_rq_stay', p)) return;
      var s = st(p), off = typeof W.__afkOfflineNow === 'function' && W.__afkOfflineNow(), trn = !!(W.__afkTrainIn && W.__afkTrainIn());
      if (!riftOn() || inTown() || p.dead || off || trn) { s.stay = 0; return; }
      s.stay = (s.stay || 0) + 1;
      if (s.stay >= 600) { s.stay = 0; giveOne(p, 'afk_rq_stay', '撐過 10 分鐘'); }
    } catch (e) {}
  }, 1000);

  
  L.addNpc('town_sherine', { id: HALF_ID, n: HALF_N, title: '劇情', type: 'quest', classicHide: true,
    d: '水影凝成的女人，只有半邊身子。她說自己是還醒著的那一半。' }, null, [44, 40]);
  try { if (typeof NPC_FEMALE_IDS !== 'undefined') NPC_FEMALE_IDS.add(HALF_ID); } catch (e) {}   
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try {
        if (npcId === HALF_ID) { var div = document.getElementById('interaction-content'), p = P(); if (div && p && !halfOn(p)) div.innerHTML = '<div class="text-sm text-slate-400">水面晃了一下，什麼也沒有。</div>'; }
      } catch (e) {}
      return r;
    };
  }

  
  var undoEarly = function () {
    var p = P(); if (!p || !p.trialQ || opened(p)) return;
    var n = 0;
    Object.keys(p.trialQ).forEach(function (k) { if (/^afkL_(riftq|evaq)_/.test(k) && p.trialQ[k] === 1) { delete p.trialQ[k]; n++; } });
    if (n) sys('<span class="text-amber-300">「吞噬天空的光」要打贏終焉第三階層、能踏進次元裂縫後才能接，已經先退回未接；條件達成後再到次元裂隙接取。</span>');
  };
  if (typeof W.loadGame === 'function') {
    var oLoad = W.loadGame;
    W.loadGame = function () { var r = oLoad.apply(this, arguments); try { undoEarly(); } catch (e) {} return r; };
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  }
  setTimeout(function () { try { undoEarly(); } catch (e) {} }, 0);

  W.AFK_RIFTQ = { undoEarly: undoEarly, t3win: t3win, line: line, eva: eva, keyR: keyR, keyE: keyE, gate: gate, rule: RULE, onKill: onKill, hasDK: hasDK, halfOn: halfOn };
  console.log('[AFK-riftquest] 已啟用：「吞噬天空的光」6 章＋「伊娃的水」3 章');
})();

}catch(e){try{console.error("[pack] afk-riftquest.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'relicnewfx', name: '遺物新特效', group: '遊戲玩法', desc: '嫉妒、昏迷命中、施法速度、信念、近／遠距離減傷、猜忌' });
  if (T && !T.enabled('relicnewfx')) return;
  var N = function (x) { return Number(x) || 0; };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var ms = function () { return Date.now(); };
  var log = function (h) { try { if (typeof logCombat === 'function' && !(typeof state !== 'undefined' && state.ff)) logCombat(h, 'player-special'); } catch (e) {} };
  var tag = function (t, c) { return '<span class="font-bold" style="color:' + c + '">【' + t + '】</span>'; };
  var CAP = { rDR: 0.30, mDR: 0.30, cast: 0.30, stunHit: 20 };

  
  var SRC = [];
  var add = function (fn) { if (typeof fn === 'function') SRC.push(fn); };
  var cache = new WeakMap();
  var collect = function (ent) {
    if (!ent) return null;
    var key = Math.floor(ms() / 500), c = cache.get(ent); if (c && c.k === key) return c.v;
    var v = { envyC: 0, envyP: 0, stunHit: 0, cast: 0, faithC: 0, faithP: 0, rDR: 0, mDR: 0, doubt: 0 };
    SRC.forEach(function (fn) { var list; try { list = fn(ent) || []; } catch (e) { list = []; } list.forEach(function (e) {
      if (!e) return;
      switch (e[0]) {
        case 'envy': v.envyC += N(e[1]); v.envyP = Math.max(v.envyP, N(e[2])); break;
        case 'faith': v.faithC += N(e[1]); v.faithP = Math.max(v.faithP, N(e[2])); break;
        case 'stunHit': v.stunHit += N(e[1]); break;
        case 'cast': v.cast += N(e[1]); break;
        case 'rDR': v.rDR += N(e[1]); break;
        case 'mDR': v.mDR += N(e[1]); break;
        case 'doubt': v.doubt += N(e[1]); break;
      }
    }); });
    Object.keys(CAP).forEach(function (k) { v[k] = Math.min(CAP[k], v[k]); });
    v.envyC = Math.min(1, v.envyC); v.faithC = Math.min(1, v.faithC); v.doubt = Math.min(1, v.doubt);
    cache.set(ent, { k: key, v: v }); return v;
  };
  var party = function () { var p = P(); return p ? [p].concat(GiranPartyView.combatAllies(p).filter(Boolean)) : []; };
  var inParty = function (e) { var p = P(); return !!(e && p && (e === p || (p.allies || []).indexOf(e) >= 0)); };
  var alive = function (m) { return !!(m && !m._dead && m.curHp > 0); };
  var ranged = function (m) { return !!(m && /弓|射手|弩|投擲|狙擊|槍手/.test(m.n || '')); };

  
  var hookEv = function () {
    var g = W.LineageGrowth; if (!g || typeof g.event !== 'function' || g.__afkNewFx) return; var o = g.event;
    g.event = function (name, c) {
      var r = o.apply(this, arguments);
      try {
        if (name === 'afterHit' && c && inParty(c.actor) && alive(c.target)) {
          var v = collect(c.actor); if (v && v.envyC > 0 && Math.random() < v.envyC) { var t = c.target, cur = t._afkEnvy && t._afkEnvy.u > ms() ? t._afkEnvy.p : 0; if (!cur) log(tag('嫉妒', '#4ade80') + (t.n || '') + '受到的傷害 +' + Math.round(v.envyP * 100) + '%（5 秒）。'); t._afkEnvy = { u: ms() + 5000, p: Math.max(cur, v.envyP) }; }
        }
      } catch (e) {}
      return r;
    };
    g.__afkNewFx = true;
  };
  hookEv(); W.addEventListener('load', hookEv);
  var hookDmg = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.__afkNewFx) return; var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var r = o.apply(this, arguments);
      try { var e = target && target._afkEnvy; if (r > 0 && e && e.u > ms() && inParty(actor)) r = Math.floor(r * (1 + e.p)); } catch (er) {}
      return r;
    };
    C.__afkNewFx = true;
  };
  hookDmg(); W.addEventListener('load', hookDmg);

  
  var hookTaken = function () {
    var o = W.__afkTaken; if (typeof o !== 'function' || W.__afkNewFxTaken) return; W.__afkNewFxTaken = true;
    W.__afkTaken = function (ent, dmg, mob, kind) {
      var v = o.apply(this, arguments);
      try {
        if (!(v > 0) || !inParty(ent)) return v;
        try { if (kind !== 'magic' && ent.buffs && (ent.buffs.sk_elf_waterguard || 0) > 0 && (ranged(mob) || (W.GiranCombat && GiranCombat.usesBow && GiranCombat.usesBow(mob)))) v = v * 0.9; } catch (e0) {}   
        var f = collect(ent); if (!f) return v;
        if (kind !== 'magic') { var dr = ranged(mob) ? f.rDR : f.mDR; if (dr > 0) v = v * (1 - dr); }
        if (ent._afkFaith && ent._afkFaith.u > ms()) v = v * (1 - ent._afkFaith.p);
        else if (f.faithC > 0 && Math.random() < f.faithC) { ent._afkFaith = { u: ms() + 3000, p: f.faithP }; if (ent === P()) log(tag('信念', '#fde68a') + '3 秒內受到的傷害 −' + Math.round(f.faithP * 100) + '%。'); }
        if (f.doubt > 0 && alive(mob) && !((mob._afkDoubtCd || 0) > ms()) && Math.random() < f.doubt) {
          mob._afkDoubtCd = ms() + 10000; var sec = mob.boss ? 0.5 : 2;
          mob._atkCd = Math.max(N(mob._atkCd), sec * 10);
          try { var api = W.AFK_RELIC_RUNTIME && W.AFK_RELIC_RUNTIME.api; if (api && api.status) api.status(mob, 'attackDelay', sec, 1); } catch (e2) {}
          if (ent === P()) log(tag('猜忌', '#86efac') + (mob.n || '') + ' ' + sec + ' 秒內無法攻擊。');
        }
        v = Math.floor(v);
      } catch (e) {}
      return v;
    };
  };
  hookTaken(); W.addEventListener('load', hookTaken);

  
  if (typeof W.applyMobStatus === 'function') {
    var oAms = W.applyMobStatus;
    W.applyMobStatus = function (m, st) {
      try { if (st && st.kind === 'stun' && !st.force) { var f = collect(P()); if (f && f.stunHit > 0) arguments[1] = Object.assign({}, st, { hitOff: N(st.hitOff) + f.stunHit }); } } catch (e) {}
      return oAms.apply(this, arguments);
    };
  }
  
  if (typeof W.getAutoCastInterval === 'function') {
    var oAci = W.getAutoCastInterval;
    W.getAutoCastInterval = function (actor) { var v = oAci.apply(this, arguments); try { var f = collect(actor || P()); if (f && f.cast > 0 && v > 0) v = v * (1 - f.cast); } catch (e) {} return v; };
  }

  
  
  var PCT = function (b) { return [b, b * 1.25, b * 1.5, b * 2.4, b * 3.5]; };
  var CH = function (b) { return [b, b * 1.2, b * 1.4, b * 1.8, b * 2.2]; };
  var OLD = {
    relic_kaira_hood: { n: '遠距離減傷', fx: function (s) { return [['rDR', PCT(0.04)[s]]]; }, t: function (s) { return '受到的遠距離傷害 −' + r1(PCT(4)[s]) + '%'; } },
    relic_guardian_riddle: { n: '遠距離減傷', fx: function (s) { return [['rDR', PCT(0.03)[s]]]; }, t: function (s) { return '受到的遠距離傷害 −' + r1(PCT(3)[s]) + '%'; } },
    relic_steel_bulwark: { n: '近距離減傷', fx: function (s) { return [['mDR', PCT(0.04)[s]]]; }, t: function (s) { return '受到的近距離傷害 −' + r1(PCT(4)[s]) + '%'; } },
    relic_high_lizard_armguard: { n: '近／遠距離減傷', fx: function (s) { return [['rDR', PCT(0.03)[s]], ['mDR', PCT(0.03)[s]]]; }, t: function (s) { return '受到的近距離、遠距離傷害各 −' + r1(PCT(3)[s]) + '%'; } },
    relic_kurt_shield: { n: '信念', fx: function (s) { return [['faith', CH(0.02)[s], [0.3, 0.3, 0.35, 0.4, 0.5][s]]]; }, t: function (s) { return '「信念」受到攻擊時 ' + r1(CH(2)[s]) + '% 機率，3 秒內受到的傷害 −' + [30, 30, 35, 40, 50][s] + '%'; } },
    relic_mud_jar: { n: '信念', fx: function (s) { return [['faith', CH(0.02)[s], [0.3, 0.3, 0.35, 0.4, 0.5][s]]]; }, t: function (s) { return '「信念」受到攻擊時 ' + r1(CH(2)[s]) + '% 機率，3 秒內受到的傷害 −' + [30, 30, 35, 40, 50][s] + '%'; } },
    relic_mage_scrap_note: { n: '施法速度', fx: function (s) { return [['cast', PCT(0.04)[s]]]; }, t: function (s) { return '施法間隔 −' + r1(PCT(4)[s]) + '%'; } },
    relic_broken_halfhelm: { n: '施法速度', fx: function (s) { return [['cast', PCT(0.03)[s]]]; }, t: function (s) { return '施法間隔 −' + r1(PCT(3)[s]) + '%'; } },
    relic_goat_demon_feet: { n: '昏迷命中', fx: function (s) { return [['stunHit', [2, 3, 3, 5, 7][s]]]; }, t: function (s) { return '昏迷命中 +' + [2, 3, 3, 5, 7][s]; } },
    relic_orc_gloves: { n: '昏迷命中', fx: function (s) { return [['stunHit', [2, 3, 3, 5, 7][s]]]; }, t: function (s) { return '昏迷命中 +' + [2, 3, 3, 5, 7][s]; } },
    relic_beagle_nose: { n: '嫉妒', fx: function (s) { return [['envy', CH(0.03)[s], PCT(0.10)[s]]]; }, t: function (s) { return '「嫉妒」攻擊命中時 ' + r1(CH(3)[s]) + '% 機率，目標 5 秒內受到的傷害 +' + r1(PCT(10)[s]) + '%'; } },
    relic_ohm_shackle: { n: '猜忌', fx: function (s) { return [['doubt', CH(0.02)[s]]]; }, t: function (s) { return '「猜忌」受到攻擊時 ' + r1(CH(2)[s]) + '% 機率，攻擊者 2 秒內無法攻擊（頭目 0.5 秒）'; } }
  };
  function r1(x) { return Math.round(x * 100) / 100; }
  var stageOf = function (d) { return d && d.relicAsc != null ? (d.relicAsc >= 5 ? 4 : 3) : d && d.relicPlus >= 10 ? 2 : d && d.relicPlus >= 5 ? 1 : 0; };
  var half = function (list) { return list.map(function (e) { var x = e.slice(); if (x[0] === 'stunHit') x[1] = Math.floor(N(x[1]) / 2); else if (x[0] === 'envy' || x[0] === 'faith') x[1] = N(x[1]) / 2; else x[1] = N(x[1]) / 2; return x; }); };
  add(function (ent) {
    var out = [], seen = {};
    Object.keys((ent && ent.eq) || {}).forEach(function (k) {
      var it = ent.eq[k], d = it && DB.items[it.id]; if (!d || it._relicVirtual) return;
      var key = d.relicBase || String(it.id).split('~')[0];
      if (OLD[key] && !seen[key]) { seen[key] = 1; out = out.concat(OLD[key].fx(stageOf(d))); }
      (d.relicInheritedEffects || []).forEach(function (x) { var ik = x && x.key; if (OLD[ik] && !seen['i' + ik]) { seen['i' + ik] = 1; out = out.concat(half(OLD[ik].fx(0))); } });
    });
    return out;
  });
  
  try {
    var FIELDS = ['base_effect', 'plus5', 'plus10', 'ascend', 'ascend5'];
    (W.AFK_RELIC_CATALOG || []).forEach(function (c) { var o = OLD[c.key]; if (!o || c._newfx) return; c._newfx = 1; FIELDS.forEach(function (f, i) { if (c[f]) c[f] = String(c[f]).replace(/[。；\s]*$/, '') + '；' + o.t(i) + '。'; }); });
  } catch (e) {}

  W.__afkNewFx = { add: add, collect: collect, OLD: OLD, CAP: CAP };
})();

}catch(e){try{console.error("[pack] afk-relic-newfx.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
