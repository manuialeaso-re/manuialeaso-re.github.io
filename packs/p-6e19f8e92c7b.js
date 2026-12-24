 
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore, K = W.__afkNpcKit, A = W.AFK_CARD_ASCENSION;
  if (T && T.register) T.register({ id: 'zodiac', name: '\u9ec3\u9053\u5341\u4e8c\u5bae\u3001\u795e\u8056\u8863', group: '\u904a\u6232\u5167\u5bb9', desc: '\u5e2d\u7433\u795e\u6bbf \u661f\u9444\u5e2b \u827e\u7433\u5a1c\uff1a\u6bcf\u5929 3 \u5bae\u9078\u4e00\u5bae\u6253\uff08\u4e8c\u8f49\u5f8c\uff09\uff1b\u9444\u9020\u795e\u8056\u8863' });
  if (T && !T.enabled('zodiac')) return;
  if (!L || !K || typeof DB === 'undefined' || !DB.maps) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var esc = L.esc, sys = L.sys, clog = L.clog;
  var dayKey = function () { return Math.floor((Date.now() + 8 * 3600000) / 86400000); };
  var mobs = function () { return (typeof mapState !== 'undefined' && mapState.mobs) || []; };
  var MAP = 'afk_zodiac', TOWN = 'town_sherine', NPC_ID = 'npc_afk_elena', NPC_N = '\u661f\u9444\u5e2b \u827e\u7433\u5a1c';
  var ZT = { timeMs: 15 * 60 * 1000, layers: 3, waves: 5, mobLv: 0, mobHp: 0.3, mobRef: 125000, bossHp: 10, guardHp: 35, dmg: 1.0, REF: 65 };   
  var SAND = 'afk_zd_sand', SHARD = 'afk_cloth_shard', STAR_CARD = 'afk_zd_card';
  var IMG = 'assets/icons/items/';

  var H = [
    { k: 'aries', n: '\u767d\u7f8a\u5bae', g: '\u885d\u89d2\u7684\u7267\u8005 \u4f0a\u8299\u857e', mech: 'charge', d: '\u6bcf 20 \u79d2\u84c4\u529b\u885d\u649e\uff1a3 \u79d2\u5167\u6253\u6389\u7260\u6700\u5927 HP 3% \u5c31\u6703\u88ab\u6253\u65b7\uff0c\u5426\u5247\u5168\u968a\u6688\u7729 2 \u79d2\u3001\u53d7\u5230\u6700\u5927 HP 15% \u7684\u50b7\u5bb3' },
    { k: 'taurus', n: '\u91d1\u725b\u5bae', g: '\u78d0\u77f3\u7684\u516c\u725b \u845b\u502b', mech: 'shell', d: '\u5ca9\u6bbc\u5438\u6536 80% \u7684\u50b7\u5bb3\uff1b\u6bcf 30 \u79d2\u5ca9\u6bbc\u788e\u6389 8 \u79d2' },
    { k: 'gemini', n: '\u96d9\u5b50\u5bae', g: '\u93e1\u96d9\u5b50 \u8389\u4e9e\u8207\u8389\u6b50', mech: 'twin', d: '\u5169\u96bb\u540c\u6642\u5728\u5834\uff1b\u53e6\u4e00\u96bb\u9084\u6d3b\u8457\u6642\uff0c\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%' },
    { k: 'cancer', n: '\u5de8\u87f9\u5bae', g: '\u6f6e\u7532\u7684\u5b88\u885b \u5361\u65af', mech: 'carapace', d: '\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%\uff1b\u6bcf 15 \u79d2\u8f49\u8eab\u6642\u6709 5 \u79d2\u7834\u7dbb\uff08\u4e0d\u6e1b\u50b7\uff09' },
    { k: 'leo', n: '\u7345\u5b50\u5bae', g: '\u91d1\u9b03\u7345\u738b \u96f7\u6069', mech: 'rage', d: '\u6bcf\u640d\u5931 10% HP \u6012\u6c23 +1\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +6%' },
    { k: 'virgo', n: '\u8655\u5973\u5bae', g: '\u975c\u8b10\u7684\u7948\u79b1\u8005 \u745f\u8299', mech: 'silence', d: '\u6bcf 25 \u79d2\u8b93\u5168\u968a\u6c89\u9ed8 4 \u79d2' },
    { k: 'libra', n: '\u5929\u79e4\u5bae', g: '\u8861\u91cf\u8005 \u827e\u65af\u7279', mech: 'balance', d: '\u6bcf 30 \u79d2\u628a\u5168\u968a\u7684 HP \u6bd4\u4f8b\u5e73\u5747' },
    { k: 'scorpio', n: '\u5929\u880d\u5bae', g: '\u6bd2\u5c3e\u7684\u523a\u5ba2 \u85a9\u8fe6', mech: 'poison', d: '\u6bcf 10 \u79d2\u5168\u968a\u758a 1 \u5c64\u6bd2\uff08\u6bcf\u5c64\u6bcf\u79d2\u6700\u5927 HP 0.5%\uff0c\u6700\u591a 10 \u5c64\uff09' },
    { k: 'sagittarius', n: '\u5c04\u624b\u5bae', g: '\u661f\u77e2\u7684\u7375\u624b \u5967\u745e', mech: 'far', d: '\u9060\u8ddd\u96e2\u8207\u9b54\u6cd5\u50b7\u5bb3\u6253\u7260 \u221230%' },
    { k: 'capricorn', n: '\u6469\u7faf\u5bae', g: '\u65b7\u7f6a\u7684\u5c71\u7f8a \u5361\u666e', mech: 'judge', d: 'HP 70%\u300140% \u6642\u5404\u4e00\u6b21\u300c\u65b7\u7f6a\u300d\uff1aHP \u6700\u9ad8\u7684\u968a\u54e1\u76f4\u63a5\u5269 30%' },
    { k: 'aquarius', n: '\u6c34\u74f6\u5bae', g: '\u5bd2\u6cc9\u7684\u4f8d\u8005 \u963f\u514b\u4e9e', mech: 'frost', d: '\u6bcf 10 \u79d2\u7d50\u51b0\u4e00\u584a\uff0c\u51b0\u8d8a\u591a\u5168\u968a\u6bcf\u79d2\u53d7\u5230\u7684\u50b7\u5bb3\u8d8a\u9ad8\uff08\u6bcf\u584a\u6700\u5927 HP 0.3%\uff09' },
    { k: 'pisces', n: '\u96d9\u9b5a\u5bae', g: '\u96d9\u9c2d\u7684\u6b4c\u59ec \u83f2\u7d72', mech: 'fins', d: '\u5169\u689d\u9b5a\u5f62\u5206\u8eab\u7e5e\u5834\uff1b\u5206\u8eab\u9084\u6d3b\u8457\u6642\u672c\u9ad4\u53d7\u5230\u7684\u50b7\u5bb3 \u221290%' }
  ];
  var BYK = {}; H.forEach(function (h, i) { h.i = i; h.seal = 'afk_zd_seal_' + h.k; BYK[h.k] = h; });

  
  L.addItem(SAND, { n: '\u9ec3\u91d1\u4fee\u5fa9\u4e4b\u7802', type: 'misc', c: 'text-yellow-300', img: IMG + '\u539f\u77f3\u788e\u7247.png', p: 0, noSell: true, d: '\u9ec3\u9053\u5341\u4e8c\u5bae\u7684\u661f\u5149\u51dd\u6210\u7684\u7802\u3002\u53ef\u7528\u65bc\u8056\u8863\u9010\u968e\u4fee\u7df4\uff1b\u6bcf\u968e\u9700 3 \u500b\uff0c\u5347\u795e\u8056\u8863\u53e6\u9700\u5c0d\u61c9\u5bae\u4e4b\u5370\u3002' });
  L.addItem(STAR_CARD, { n: '\u9ec3\u9053\u661f\u5361', type: 'misc', c: 'text-yellow-200', img: IMG + '\u539f\u77f3\u788e\u7247.png', p: 0, noSell: true, d: '\u5b88\u5bae\u8005\u8eab\u4e0a\u7559\u4e0b\u7684\u661f\u5361\u3002\u7528\u9014\u4e4b\u5f8c\u958b\u653e\u3002' });
  H.forEach(function (h) { L.addItem(h.seal, { n: h.n + '\u4e4b\u5370', type: 'misc', c: 'text-yellow-200', img: IMG + '\u539f\u77f3\u788e\u7247.png', p: 0, noSell: true, d: h.n + '\u7b2c\u4e00\u6b21\u901a\u95dc\u5f97\u5230\u7684\u5370\u3002\u52a0\u4e0a\u9ec3\u91d1\u4fee\u5fa9\u4e4b\u7802 ×3\uff0c\u53ef\u4ee5\u628a\u9ec3\u91d1\u8056\u8863\u9444\u9020\u6210\u795e\u8056\u8863\u3002' }); });

  
  var store = function (p) { p = p || P(); if (!p) return {}; var s = p.afkZodiac && typeof p.afkZodiac === 'object' ? p.afkZodiac : (p.afkZodiac = {}); s.first = s.first || {}; return s; };
  var today = function () { var d = dayKey(), a = [], seed = d * 2654435761 % 4294967296; var rnd = function () { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }; var pool = H.slice(); while (a.length < 3 && pool.length) a.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]); return a; };
  var canEnter = function (p) {
    if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
    if (p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u9ec3\u9053\u5341\u4e8c\u5bae\u3002';
    if (Math.floor(p.rebirth || 0) < 2) return '\u4e8c\u8f49\u5f8c\u624d\u80fd\u9032\u5165\u3002';
    if (store(p).day === dayKey()) return '\u4eca\u5929\u5df2\u7d93\u6311\u6230\u904e\u4e86\uff0c\u660e\u5929\u518d\u4f86\u3002';
    var s = S(); if (s.riftRun || s._afkFinal || s.antharas || s.prideClimb) return '\u4f60\u6b63\u8eab\u5728\u5176\u4ed6\u526f\u672c\u4e4b\u4e2d\u3002';
    return '';
  };

  
  DB.maps[MAP] = (DB.maps.pride_81_90 || []).slice(0, 1);
  try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/\u5730\u76e3\u6df1\u5c64.jpg'; } catch (e) {}
  try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = '\u9ec3\u9053\u5341\u4e8c\u5bae'; } catch (e) {}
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
    L.addMob(id, { n: h.g, lv: ZT.REF, s: 'L', beh: '\u4e3b\u52d5', boss: true, race: '\u661f\u4e4b\u5b88\u885b', e: 'none', hp: 30000, ac: -70, mr: 100, exp: 8000, goldMin: 5000, goldMax: 9000, atkSpd: 1.6, dmg: [3, 45], db: 45, hit: 85,
      mag: { skn: h.n + '\u7684\u661f\u64ca', cd: 70, chance: 0.4, dmg: [4, 60], db: 80, ele: 'none', alwaysHit: true } }, '\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7');
    guardBase[h.k] = id;
  });
  var allyN = function () { var p = P(); return p ? (p.allies || []).filter(Boolean).length : 0; };
  var run = null, lastMap = null, leaving = 0;
  var enter = function (k) {
    var p = P(), h = BYK[k], why = canEnter(p); if (!h) return; if (why) { sys('<span class="text-amber-300">' + esc(NPC_N) + '\uff1a' + esc(why) + '</span>'); return; }
    if (today().indexOf(h) < 0) { sys('<span class="text-amber-300">\u4eca\u5929\u6c92\u6709\u958b\u9019\u4e00\u5bae\u3002</span>'); return; }
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    store(p).day = dayKey();
    mapState.current = MAP; p.lastBattleMap = MAP;
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null]; mapState.targetIdx = -1; mapState.forceBoss = false;
    run = { k: k, layer: 1, wave: 1, alive: 0, pending: true, until: Date.now() + ZT.timeMs, lv: Math.max(60, Math.min(130, Number(p.lv) || 100)) };
    lastMap = MAP;
    sys('<span class="font-bold" style="color:#fde047">\u2726 \u4f60\u8e0f\u9032\u4e86' + esc(h.n) + '\u3002\u661f\u4e4b\u5b88\u885b\u5728\u4e09\u5c64\u661f\u968e\u7684\u76e1\u982d\u7b49\u8457\u4f60\u3002</span>');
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
      if (!final) m.n = h.n + '\u7684\u661f\u885b';
      run.alive++; run.mech = final ? { t0: tk(), at: tk() + 200, layers: 0, ice: 0, judged: {}, rage: 0 } : null;
      if (final && (h.mech === 'twin' || h.mech === 'fins')) {
        var cnt = h.mech === 'twin' ? 1 : 2;
        for (var j = 0; j < cnt; j++) { var c = placeZ(j === 0 ? 1 : 3, scale(base, lv, (h.mech === 'twin' ? ZT.guardHp * 0.6 : ZT.bossHp) * hpk), { mobId: guardBase[h.k], _zd: true, _zdAdd: true, noAutoTeleport: true, noCharm: true }); c.n = h.mech === 'twin' ? '\u93e1\u96d9\u5b50 \u8389\u6b50' : '\u9b5a\u5f62\u5206\u8eab'; c.boss = false; run.alive++; }
      }
      clog('<span class="font-bold" style="color:#fde047">\u3010' + esc(h.n) + ' \u7b2c ' + run.layer + ' \u5c64\u3011</span>' + esc(m.n) + ' \u73fe\u8eab\u4e86\u3002' + (final ? '<span class="text-slate-300">\uff08' + esc(h.d) + '\uff09</span>' : ''), 'enemy');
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
    gainItem(SAND, 1, true, true); got.push('\u9ec3\u91d1\u4fee\u5fa9\u4e4b\u7802');
    if (!s.first[h.k]) { s.first[h.k] = Date.now(); gainItem(h.seal, 1, true, true); got.push(h.n + '\u4e4b\u5370'); }
    if (Math.random() < 0.3 && DB.items[SHARD]) { gainItem(SHARD, 1, true, true); got.push(DB.items[SHARD].n); }
    s.clears=s.clears||{};s.clears[h.k]=(Number(s.clears[h.k])||0)+1;
    leave('<span class="text-yellow-300 font-bold">\ud83c\udfc6 ' + esc(h.n) + ' \u7684\u661f\u5149\u5b89\u975c\u4e86\u4e0b\u4f86\u3002</span><span class="text-amber-200">\u5f97\u5230\uff1a' + got.map(esc).join('\u3001') + '</span>');
  };
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mobs()[idx], was = !!(m && m._dead), r = oKill.apply(this, arguments);
      try {
        if (m && !was && m._dead && m._zd && run && mapState.current === MAP) {
          if (m._zdFinal && Math.random() < 0.005) { var scId = W.__afkStarCard && DB.items[W.__afkStarCard.idOf(run.k)] ? W.__afkStarCard.idOf(run.k) : STAR_CARD; gainItem(scId, 1, true, true); sys('<span class="text-yellow-200 font-bold">' + esc(m.n) + ' \u7559\u4e0b\u4e86' + esc(DB.items[scId].n) + '\uff01</span>'); }
          run.alive = mobs().filter(function (x) { return x && x._zd && !x._dead && x.curHp > 0; }).length;
          if (run.alive <= 0) {
            if (run.wave < ZT.waves) run.wave++; else if (run.layer < ZT.layers) { run.layer++; run.wave = 1; sys('<span style="color:#fde047">\u7b2c ' + run.layer + '\uff0f' + ZT.layers + ' \u5c64\u661f\u968e\u4eae\u4e86\u8d77\u4f86\u3002</span>'); } else { victory(); return r; }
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
        if (!M.charging && t >= M.at) { M.charging = t + 30; M.hpMark = b.curHp; clog('<span class="font-bold" style="color:#fb923c">\u3010\u84c4\u529b\u3011</span>' + esc(b.n) + ' \u58d3\u4f4e\u4e86\u885d\u89d2\u2026\u2026\uff083 \u79d2\u5167\u6253\u6389\u7260\u6700\u5927 HP 3% \u5c31\u80fd\u6253\u65b7\uff09'); }
        else if (M.charging && t >= M.charging) { M.charging = 0; M.at = t + 200; if (M.hpMark - b.curHp >= b.hp * 0.03) clog('<span class="text-emerald-300">\u885d\u649e\u88ab\u6253\u65b7\u4e86\u3002</span>'); else { party().forEach(function (x) { status(x, 'stun', 20); L.boss.hurt(x, mhpOf(x) * 0.15); }); clog('<span class="font-bold" style="color:#f87171">\u3010\u885d\u649e\u3011</span>\u5168\u968a\u88ab\u649e\u98db\u2014\u2014\u6688\u7729 2 \u79d2\u3001\u53d7\u5230\u6700\u5927 HP 15% \u7684\u50b7\u5bb3\u3002'); } }
        break;
      case 'shell': if (t >= M.at) { M.at = t + 300; M.open = t + 80; clog('<span class="font-bold" style="color:#a78bfa">\u3010\u5ca9\u6bbc\u788e\u88c2\u3011</span>8 \u79d2\u5167\u50b7\u5bb3\u4e0d\u88ab\u5438\u6536\uff01'); } break;
      case 'carapace': if (t >= M.at) { M.at = t + 150; M.open = t + 50; clog('<span class="text-slate-300">' + esc(b.n) + ' \u8f49\u8eab\u4e86\u2014\u20145 \u79d2\u7684\u7834\u7dbb\u3002</span>'); } break;
      case 'rage': var lost = Math.floor((1 - b.curHp / b.hp) * 10); if (lost > M.rage) { M.rage = lost; clog('<span class="font-bold" style="color:#f87171">\u3010\u6012\u6c23 ' + lost + '\u3011</span>' + esc(b.n) + ' \u9020\u6210\u7684\u50b7\u5bb3 +' + (lost * 6) + '%'); } break;
      case 'silence': if (t >= M.at) { M.at = t + 250; party().forEach(function (x) { status(x, 'silence', 40); }); clog('<span class="font-bold" style="color:#93c5fd">\u3010\u975c\u9ed8\u3011</span>\u5168\u968a\u6c89\u9ed8 4 \u79d2\u3002'); } break;
      case 'balance': if (t >= M.at) { M.at = t + 300; var ps = party(), avg = ps.reduce(function (s, x) { return s + hpOf(x) / mhpOf(x); }, 0) / Math.max(1, ps.length); ps.forEach(function (x) { setHp(x, Math.max(1, Math.floor(mhpOf(x) * avg))); }); clog('<span class="font-bold" style="color:#fde047">\u3010\u8861\u91cf\u3011</span>\u5168\u968a\u7684 HP \u6bd4\u4f8b\u88ab\u62c9\u5e73\u6210 ' + Math.round(avg * 100) + '%\u3002'); } break;
      case 'poison': if (t >= M.at) { M.at = t + 100; M.layers = Math.min(10, M.layers + 1); } if (M.layers && t % 10 === 0) party().forEach(function (x) { L.boss.hurt(x, mhpOf(x) * 0.005 * M.layers); }); break;
      case 'judge': [0.7, 0.4].forEach(function (th) { if (!M.judged[th] && b.curHp <= b.hp * th) { M.judged[th] = 1; var ps2 = party().sort(function (a, c) { return hpOf(c) - hpOf(a); }), v = ps2[0]; if (v) { setHp(v, Math.max(1, Math.floor(mhpOf(v) * 0.3))); clog('<span class="font-bold" style="color:#f87171">\u3010\u65b7\u7f6a\u3011</span>' + esc(v === P() ? '\u4f60' : (v._allyName || v.name || '\u50ad\u5175')) + ' \u7684 HP \u5269\u4e0b 30%\uff01'); } } }); break;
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
        if (!run && cur === MAP && Date.now() - leaving > 3000) leave('<span class="text-amber-300">\u5341\u4e8c\u5bae\u7684\u661f\u5149\u5df2\u7d93\u7184\u6ec5\uff0c\u4f60\u56de\u5230\u4e86\u5e2d\u7433\u795e\u6bbf\u3002</span>');
        var p = P();
        if (run && cur === MAP && p && p.dead) leave('<span class="text-red-400">\u4f60\u5728\u5341\u4e8c\u5bae\u5012\u4e0b\u4e86\uff0c\u9019\u6b21\u6311\u6230\u5931\u6557\u3002</span>');
        else if (run && cur === MAP && tk() !== t0) {
          if (Date.now() > run.until) leave('<span class="text-red-400">\u6642\u9593\u5230\uff0c\u5341\u4e8c\u5bae\u7684\u661f\u5149\u7184\u6ec5\u4e86\u2014\u2014\u6311\u6230\u5931\u6557\u3002</span>');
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

    sys('<span class="text-amber-300">\u8056\u8863\u4fee\u7df4\u6a21\u7d44\u5c1a\u672a\u8f09\u5165\uff0c\u8acb\u91cd\u65b0\u6574\u7406\u5f8c\u518d\u8a66\uff1b\u672a\u6263\u9664\u6750\u6599\u3002</span>');
  }
  function starUp(id) {
    var p = P(), s = data(p), r = rows().filter(function (x) { return x.id === id; })[0]; if (!p || !s || !r) return;
    if (!isEx(p, id)) { sys('<span class="text-amber-300">\u53ea\u6709\u795e\u8056\u8863 \u80fd\u5347 \u26054\u3002</span>'); return; }
    s.clothStars = s.clothStars || {}; if ((s.clothStars[id] || 0) < 3) { sys('<span class="text-amber-300">\u8981\u5148\u5347\u5230 \u26053\u3002</span>'); return; }
    if ((s.clothStars[id] || 0) >= 4) { sys('<span class="text-amber-300">\u5df2\u7d93\u662f \u26054\u3002</span>'); return; }
    if (cnt(SHARD) < 4 || cnt(SAND) < 1) { sys('<span class="text-amber-300">\u6750\u6599\u4e0d\u5920\uff1a\u8056\u8863\u5149\u8f1d\u788e\u7247 ×4\uff0b\u9ec3\u91d1\u4fee\u5fa9\u4e4b\u7802 ×1\u3002</span>'); return; }
    take(SHARD, 4); take(SAND, 1); s.clothStars[id] = 4;
    sys('<span class="font-bold" style="color:#fde047">\u2726 ' + esc(r.n) + ' \u5347\u5230 \u26054\u3002</span>'); try { saveGame(); } catch (e) {}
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
          if(st._afkShatter){cl(p,id).recoveryPending=true;try{if(saveGame()===false){st.running=false;sys('\u8056\u8863\u788e\u88c2\u9032\u5ea6\u4fdd\u5b58\u5931\u6557\uff0c\u5df2\u66ab\u505c\u6230\u9b25\uff1b\u8acb\u5148\u5099\u4efd\u5b58\u6a94\u3002');}}catch(e){st.running=false;}} 
          clog('<span class="font-bold" style="color:#f87171">\u3010\u788e\u8863\u3011</span>\u5e2d\u7433\u7684\u624b\u6307\u5283\u904e\u2014\u2014' + (st._afkShatter ? '\u4f60\u7684\u8056\u8863\u788e\u88c2\u4e86\uff0c\u5269\u4e0b\u7684\u6642\u9593\u5931\u53bb\u89e3\u9664\u5c01\u5370\u7684\u529b\u91cf\u3002' : '\u5149\u5f9e\u88c2\u7e2b\u88e1\u6f0f\u4e86\u51fa\u4f86\u3002'), 'enemy');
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
    FT.finish = function (md, result) { var r = o.apply(this, arguments); try { var st = S(), id = st._afkShatter; st._afkShatter = null; if (md === 'tier3' && id) { var p = P(), c = cl(p, id); c.broken = true; c.recoveryPending = false; sys('<span class="text-red-300">\u300c' + esc((rows().filter(function (x) { return x.id === id; })[0] || {}).n || '\u8056\u8863') + '\u300d\u788e\u4e86\u3002\u8acb\u5230\u5e2d\u7433\u795e\u6bbf\u627e\u661f\u9444\u5e2b \u827e\u7433\u5a1c\uff0c\u514d\u8cbb\u56de\u6536\u6210\u9752\u9285\u8056\u8863\uff0c\u91cd\u65b0\u4fee\u7df4\u81f3\u767d\u9280\u3001\u9ec3\u91d1\u3001\u795e\u8056\u8863\u3002</span>'); try { calcStats(); saveGame(); } catch (e) {} } } catch (e) {} return r; };
    FT.finish.__afkZd = true;
  };
  hookFinish(); try { W.addEventListener('load', hookFinish); } catch (e) {}

  
  var paint = function (div) {
    var box = div.querySelector('#afk-zd-elena'); if (!box) return;
    var p = P(); if (!p) return;
    var why = canEnter(p), s = store(p), h = '<div class="ax-h">\u9ec3\u9053\u5341\u4e8c\u5bae</div><div class="ax-note">' + '\u4e09\u5c64\u661f\u968e\u3001\u6bcf\u5c64\u4e94\u6ce2\uff0c\u7b2c\u4e94\u6ce2\u662f\u90a3\u4e00\u5bae\u7684\u661f\u885b\uff0c\u6700\u4e0a\u5c64\u662f\u5b88\u5bae\u8005\u3002\u6642\u9650 15 \u5206\u9418\uff1b\u5012\u4e0b\u3001\u6642\u9593\u5230\u6216\u96e2\u958b\u5c31\u5931\u6557\u3002\u6bcf\u5929\u5f9e\u5341\u4e8c\u5bae\u6311\u51fa\u4e09\u5bae\uff0c\u9078\u4e00\u5bae\u6253\u3002</div>';
    h += '<div class="ax-note">\u6bcf\u6b21\u901a\u95dc\uff1a\u9ec3\u91d1\u4fee\u5fa9\u4e4b\u7802 ×1\uff1b\u6bcf\u4e00\u5bae\u7b2c\u4e00\u6b21\u901a\u95dc\uff1a\u8a72\u5bae\u4e4b\u5370 ×1\uff1b30% \u8056\u8863\u5149\u8f1d\u788e\u7247\uff1b\u5b88\u5bae\u8005\u5076\u723e\u7559\u4e0b\u9ec3\u9053\u661f\u5361\u3002</div>';
    today().forEach(function (x) { h += K.rowHtml({ key: x.k, name: x.n + '\u30fb' + x.g + (s.first[x.k] ? '\uff08\u5df2\u62ff\u904e\u5bae\u4e4b\u5370\uff09' : ''), color: '#fde047', desc: x.d, why: why || '', btns: [['zd:' + x.k, '\u9032\u5165', !why]] }, 'data-zd'); });
    if(W.LineageClothProgression)h+=W.LineageClothProgression.renderNpc(p);
    else h+='<div class="ax-note">\u8056\u8863\u4fee\u7df4\u6a21\u7d44\u5c1a\u672a\u8f09\u5165\uff0c\u8acb\u91cd\u65b0\u6574\u7406\u5f8c\u518d\u8a66\u3002</div>';
    if (W.__afkStarCard) { try { h += W.__afkStarCard.npcHtml(p); } catch (e) { console.warn('[AFK-zodiac] starcard', e); } }
    K.repaint(box, h);
  };
  var render = function (div) {
    if (!div) return; K.css();
    div.innerHTML = '<div class="afk-ax"><div class="ax-lore">\u300c\u96c5\u5178\u5a1c\u7684\u661f\u5ea7\u4e4b\u529b\u6563\u843d\u5728\u5341\u4e8c\u5bae\u3002\u628a\u7802\u5e36\u56de\u4f86\uff0c\u6211\u66ff\u4f60\u628a\u8056\u8863\u935b\u56de\u5b83\u8a72\u6709\u7684\u6a23\u5b50\u3002\u300d</div></div>';
    var box = document.createElement('div'); box.className = 'afk-ax'; box.id = 'afk-zd-elena'; div.appendChild(box); paint(div);
    if (!div.__afkZdBound) { div.__afkZdBound = true; div.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-star],button[data-zd]'); if (!b || b.disabled || !div.querySelector('#afk-zd-elena')) return; var k = b.getAttribute('data-star') || b.getAttribute('data-zd') || ''; if (/^zd:/.test(k)) enter(k.slice(3)); else if (/^ex:/.test(k)) forge(k.slice(3)); else if (/^sp:/.test(k)) { var q2 = k.slice(3).split(':'); try { W.LineageClothProgression.specialForge(q2[0], q2[1]); } catch (e2) { sys('<span class="text-amber-300">' + esc(e2.message) + '</span>'); } } else if (/^star:/.test(k)) starUp(k.slice(5)); paint(div); }); }
  };
  K.addNpc(TOWN, { id: NPC_ID, n: NPC_N, title: '\u661f\u9444\u5e2b', type: 'quest', classicHide: true, d: '\u66ff\u8056\u8863\u935b\u9032\u661f\u5149\u7684\u9444\u5320\u3002\u9ec3\u9053\u5341\u4e8c\u5bae\u7684\u5165\u53e3\uff0c\u4e5f\u662f\u795e\u8056\u8863 \u7684\u9444\u9020\u8655\u3002' });
  K.hookNpc(NPC_ID, NPC_N, '\u661f\u9444\u5e2b', render);

  function growthRestore(q){
    if(!q){run=null;lastMap=mapState.current;return;}
    if(!BYK[q.k]||!(q.until>Date.now())||!Number.isInteger(q.layer)||q.layer<1||q.layer>ZT.layers||!Number.isInteger(q.wave)||q.wave<1||q.wave>ZT.waves||mapState.current!==MAP)throw Error('\u5341\u4e8c\u5bae\u6311\u6230\u5df2\u903e\u6642\u6216\u9032\u5ea6\u4e0d\u76f8\u5bb9\uff0c\u8acb\u7d50\u675f\u672c\u8f2a');
    run=JSON.parse(JSON.stringify(q));lastMap=MAP;
  }
  W.__afkZodiac = { H: H, ZT: ZT, today: today, canEnter: canEnter, enter: enter, run: function () { return run; }, growthCheckpoint:function(){return run?JSON.parse(JSON.stringify(run)):null;},growthRestore:growthRestore, forge: forge, starUp: starUp, repaint: paint, isEx: isEx, store: store, MAP: MAP, SAND: SAND };
  try { console.log('[AFK-zodiac] \u5df2\u8f09\u5165\uff1a\u9ec3\u9053\u5341\u4e8c\u5bae\u3001\u795e\u8056\u8863'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-zodiac.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'starcard', name: '\u9ec3\u9053\u661f\u5361', group: '\u904a\u6232\u5167\u5bb9', desc: '\u661f\u5361\u683c\uff1a\u653e\u4e00\u5f35\u9ec3\u9053\u661f\u5361\uff08\u661f\u5361 \u2192 \u88c2\u754c \u2192 \u6b78\u4e00\uff09\uff1b\u5e2d\u7433\u795e\u6bbf \u661f\u9444\u5e2b \u827e\u7433\u5a1c\u767b\u9304\u3001\u5347\u7d1a' });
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
  var STAGE = ['', '\u661f\u5361', '\u88c2\u754c', '\u6b78\u4e00'], COLOR = ['', '#fde68a', '#c084fc', '#fef3c7'];
  var UP = [null, null, { card: 3, sand: 10, dim: 500 }, { card: 5, sand: 30, core: 5, dim: 1000 }];
  var RIFT = 1.5;

  
  var FX = {
    aries: [{ pct: [300, 400, 500] }, function (v) { return '\u6bcf 20 \u79d2\u84c4\u529b\uff0c\u4e0b\u4e00\u6b21\u4e00\u822c\u653b\u64ca\u8b8a\u6210\u885d\u92d2\u4e00\u64ca\uff1a\u50b7\u5bb3 ' + v.pct + '%'; }],
    taurus: [{ pct: [10, 15, 20] }, function (v) { return '\u5ca9\u6bbc\u5438\u6536\u6700\u5927 HP ' + v.pct + '% \u7684\u50b7\u5bb3\uff0c\u6bcf 30 \u79d2\u91cd\u751f'; }],
    gemini: [{ ch: [8, 12, 16] }, function (v) { return '\u4e00\u822c\u653b\u64ca ' + v.ch + '% \u6a5f\u7387\u6253\u5169\u4e0b'; }],
    cancer: [{ pct: [10, 15, 20] }, function (v) { return '\u53d7\u5230\u982d\u76ee\u7684\u50b7\u5bb3 \u2212' + v.pct + '%'; }],
    leo: [{ per: [3, 4, 5] }, function (v) { return '\u6bcf\u640d\u5931 10% HP\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +' + v.per + '%'; }],
    virgo: [{ dur: [15, 20, 25] }, function (v) { return '\u53d7\u5230\u7684\u7570\u5e38\u72c0\u614b\u6301\u7e8c\u6642\u9593 \u2212' + v.dur + '%\uff0c\u6bcf 25 \u79d2\u6de8\u5316\u8eab\u4e0a\u7684\u7570\u5e38\u72c0\u614b\u4e00\u6b21'; }],
    libra: [{ cap: [20, 30, 40] }, function (v) { return '\u6bcf 30 \u79d2\u628a\u5168\u968a HP \u6bd4\u4f8b\u5f80\u5e73\u5747\u88dc\uff08\u53ea\u88dc\u4e0d\u6263\uff09\uff0c\u6bcf\u4eba\u6700\u591a\u88dc ' + v.cap + '%'; }],
    scorpio: [{ per: [0.05, 0.08, 0.1] }, function (v) { return '\u653b\u64ca\u8b93\u76ee\u6a19\u758a\u6bd2\uff08\u6700\u591a 10 \u5c64\u30015 \u79d2\u6c92\u6253\u5230\u5c31\u6d88\u5931\uff09\uff0c\u6bcf\u5c64\u6bcf\u79d2\u9020\u6210\u76ee\u6a19\u6700\u5927 HP ' + v.per + '% \u7684\u50b7\u5bb3'; }],
    sagittarius: [{ pct: [8, 12, 16] }, function (v) { return '\u9060\u8ddd\u96e2\u50b7\u5bb3 +' + v.pct + '%'; }],
    capricorn: [{ pct: [15, 20, 25] }, function (v) { return '\u982d\u76ee HP \u964d\u5230 70%\u300140% \u6642\uff0c10 \u79d2\u5167\u5c0d\u5b83\u7684\u50b7\u5bb3 +' + v.pct + '%'; }],
    aquarius: [{ pct: [15, 20, 25] }, function (v) { return '\u6b21\u5143\u88c2\u7e2b\u7684\u5730\u5716\u4fb5\u8755\u6263\u8840 \u2212' + v.pct + '%'; }],
    pisces: [{ pct: [8, 12, 16] }, function (v) { return '\u53ec\u559a\u7269\u3001\u50ad\u5175\u9020\u6210\u7684\u50b7\u5bb3 +' + v.pct + '%'; }]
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

  
  var IMG = 'assets/icons/items/\u539f\u77f3\u788e\u7247.png';
  Z.H.forEach(function (h) {
    if (!DB.items[idOf(h.k)]) DB.items[idOf(h.k)] = { n: '\u9ec3\u9053\u661f\u5361\u30fb' + h.n, type: 'misc', c: 'text-yellow-200', img: 'assets/icons/zodiac/zd_card_' + h.k + '.webp', p: 0, gachaWeight: 0, weight: 0, noSell: true,
      d: h.g + '\u7559\u4e0b\u7684\u661f\u5361\u3002\u5230\u5e2d\u7433\u795e\u6bbf \u661f\u9444\u5e2b \u827e\u7433\u5a1c\u767b\u9304\uff0c\u653e\u9032\u661f\u5361\u683c\uff08\u4e0d\u7b97\u88dd\u5099\uff09\u3002\u6548\u679c\uff08\u661f\u5361\uff0f\u88c2\u754c\uff0f\u6b78\u4e00\uff09\uff1a' + [1, 2, 3].map(function (st) { return descOf(h.k, st); }).join('\uff0f') + '\uff1b\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\u6548\u679c ×1.5\u3002\u91cd\u8907\u7684\u53ef\u4ee5\u62ff\u4f86\u5347\u88c2\u754c\u3001\u6b78\u4e00\u3002' };
  });
  if (DB.items[OLD]) DB.items[OLD].d = '\u5b88\u5bae\u8005\u8eab\u4e0a\u7559\u4e0b\u7684\u661f\u5361\uff08\u9084\u6c92\u5206\u5bae\u7684\u820a\u7248\uff09\u3002\u5230\u5e2d\u7433\u795e\u6bbf \u661f\u9444\u5e2b \u827e\u7433\u5a1c\uff0c\u53ef\u4ee5\u63db\u6210\u4efb\u4e00\u5bae\u7684\u9ec3\u9053\u661f\u5361\u3002';

  
  var store = function (p) { p = p || P(); if (!p) return { st: {} }; var s = p.afkStarCard && typeof p.afkStarCard === 'object' ? p.afkStarCard : (p.afkStarCard = {}); if (!s.st || typeof s.st !== 'object') s.st = {}; return s; };
  var on = function (p) { return !!(p && !p.classicMode); };
  var curK = function (p) { p = p || P(); if (!on(p)) return null; var s = store(p); return s.eq && FX[s.eq] && (s.st[s.eq] || 0) >= 1 ? s.eq : null; };
  var A = function (k) { var p = P(), c = curK(p); if (!c || c !== k) return null; return valOf(k, store(p).st[k], inRift()); };
  var fire = function (k) { var h = HN[k]; if (!X || !h) return; try { X.pop('zdsc_' + k, 'assets/icons/zodiac/zd_card_' + k + '.webp', '\u661f\u5361\u30fb' + h.n, '#fde68a'); X.note('zdsc_' + k, '<span style="color:#fde68a">\u2726\u3010\u661f\u5361\u30fb' + esc(h.n) + '\u3011</span>' + esc(descOf(k, store().st[k], inRift()))); } catch (e) {} };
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
      if ((s.st[k] || 0) >= 1) return; if (cnt(idOf(k)) < 1) { sys('<span class="text-amber-300">\u6c92\u6709\u9ec3\u9053\u661f\u5361\u30fb' + esc(nm) + '\u3002</span>'); return; }
      take(idOf(k), 1); s.st[k] = 1; if (!s.eq) s.eq = k;
      sys('<span class="font-bold" style="color:#fde68a">\u2726 \u9ec3\u9053\u661f\u5361\u30fb' + esc(nm) + ' \u767b\u9304\u597d\u4e86\u3002</span>');
    } else if (op === 'up') {
      var st = s.st[k] || 0, c = UP[st + 1]; if (!st || !c) return;
      if ((c.dim || c.core) && W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
      if (cnt(idOf(k)) < c.card || cnt(SAND) < c.sand || cnt(DIM) < c.dim || (c.core && cnt(CORE) < c.core)) { sys('<span class="text-amber-300">\u6750\u6599\u4e0d\u5920\u3002</span>'); return; }
      take(idOf(k), c.card); take(SAND, c.sand); take(DIM, c.dim); if (c.core) take(CORE, c.core);
      s.st[k] = st + 1; sys('<span class="font-bold" style="color:' + COLOR[st + 1] + '">\u2726 \u9ec3\u9053\u661f\u5361\u30fb' + esc(nm) + ' \u5347\u5230\u300c' + STAGE[st + 1] + '\u300d\uff01</span>');
    } else if (op === 'eq') {
      if ((s.st[k] || 0) < 1) return; s.eq = s.eq === k ? null : k;
      sys(s.eq ? '\u661f\u5361\u683c\u653e\u5165\uff1a\u9ec3\u9053\u661f\u5361\u30fb' + esc(nm) + '\u3002' : '\u661f\u5361\u683c\u6e05\u7a7a\u4e86\u3002');
      g.charged = false; g.shell = 0; g.lastDeb = {};
    } else if (op === 'old') {
      if (cnt(OLD) < 1) return; take(OLD, 1); try { gainItem(idOf(k), 1, true, true); } catch (e) {}
      sys('\u820a\u7684\u9ec3\u9053\u661f\u5361\u63db\u6210\u4e86 \u9ec3\u9053\u661f\u5361\u30fb' + esc(nm) + '\u3002');
    } else return;
    recalc(); try { saveGame(); } catch (e) {}
  };

  var fm = function (n) { return Number(n || 0).toLocaleString(); };
  var nmI = function (id) { return (DB.items[id] || {}).n || id; };
  var npcHtml = function (p) {
    if (!on(p)) return '';
    var s = store(p), KT = W.__afkNpcKit, rift = inRift(), h = '<div class="ax-h" style="margin-top:10px">\u2726 \u661f\u5361\u683c</div>';
    h += '<div class="ax-note">\u661f\u5361\u683c\u4e00\u6b21\u653e\u4e00\u5f35\u9ec3\u9053\u661f\u5361\uff0c\u4e0d\u7b97\u88dd\u5099\uff08\u4e0d\u4f54\u88dd\u5099\u6b04\u3001\u4e0d\u7b97\u91cd\u91cf\u3001\u4e0d\u80fd\u5f37\u5316\uff09\u3002\u5b88\u5bae\u8005\u5076\u723e\u7559\u4e0b\u81ea\u5df1\u90a3\u4e00\u5bae\u7684\u661f\u5361\uff1b\u767b\u9304\u8981\u7528\u6389 1 \u5f35\uff0c\u91cd\u8907\u7684\u62ff\u4f86\u5347\u7d1a\u3002\u653e\u8457\u7684\u90a3\u5f35\u6709\u4fdd\u5e95\uff1aHP\u3001\u50b7\u5bb3\u6e1b\u514d\u3001\u9b54\u9632\u3001AC\u3001\u8ff4\u907f\u4e0d\u5230\u4e0b\u9650\u6642\uff0c\u76f4\u63a5\u88dc\u5230\u4e0b\u9650\uff08\u4e0b\u9650\u4f9d\u8077\u696d\u800c\u5b9a\uff1b\u661f\u5361\u3001\u88c2\u754c\u3001\u6b78\u4e00\u4e00\u968e\u6bd4\u4e00\u968e\u9ad8\uff09\u3002\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\u6548\u679c ×1.5' + (rift ? '\uff08\u4f60\u73fe\u5728\u5728\u88c2\u7e2b\u88e1\uff09' : '') + '\u3002</div>';
    var oldN = cnt(OLD);
    if (oldN > 0) h += '<div class="ax-note" style="color:#fde68a">\u4f60\u6709 ' + oldN + ' \u5f35\u9084\u6c92\u5206\u5bae\u7684\u820a\u9ec3\u9053\u661f\u5361\uff1a\u5728\u4e0b\u9762\u5404\u5bae\u6309\u300c\u63db\u9019\u5bae\u300d\u63db\u4e00\u5f35\u3002</div>';
    Z.H.forEach(function (x) {
      var st = s.st[x.k] || 0, have = cnt(idOf(x.k)), c = UP[st + 1], btns = [];
      if (!st) btns.push(['reg:' + x.k, '\u767b\u9304', have >= 1]);
      else {
        btns.push(['eq:' + x.k, s.eq === x.k ? '\u53d6\u4e0b' : '\u653e\u5165', true]);
        if (c) btns.push(['up:' + x.k, '\u5347' + STAGE[st + 1], have >= c.card && cnt(SAND) >= c.sand && cnt(DIM) >= c.dim && (!c.core || cnt(CORE) >= c.core)]);
      }
      if (oldN > 0) btns.push(['old:' + x.k, '\u63db\u9019\u5bae', true]);
      var req = c && st ? '<span class="ax-desc">\u5347' + STAGE[st + 1] + '\uff1a\u672c\u5361 ' + have + '/' + c.card + '\u3001' + esc(nmI(SAND)) + ' ' + fm(cnt(SAND)) + '/' + c.sand + (c.core ? '\u3001' + esc(nmI(CORE)) + ' ' + cnt(CORE) + '/' + c.core : '') + '\u3001' + esc(nmI(DIM)) + ' ' + fm(cnt(DIM)) + '/' + fm(c.dim) + '</span>' : (st ? '' : '<span class="ax-desc">\u6301\u6709 ' + have + ' \u5f35</span>');
      h += KT.rowHtml({ key: 'sc' + x.k, name: (s.eq === x.k ? '\u2605 ' : '') + '\u9ec3\u9053\u661f\u5361\u30fb' + esc(x.n) + (st ? '\uff08' + STAGE[st] + '\uff09' : '\uff08\u672a\u767b\u9304\uff09'), color: st ? COLOR[st] : '#a8a29e',
        desc: esc(descOf(x.k, Math.max(1, st), rift)) + (st && st < 3 ? '<br><span style="color:#a8a29e">' + STAGE[st + 1] + '\uff1a' + esc(descOf(x.k, st + 1, rift)) + '</span>' : ''), req: req, btns: btns }, 'data-sc');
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
  try { console.log('[AFK-starcard] \u5df2\u8f09\u5165\uff1a\u9ec3\u9053\u661f\u5361'); } catch (e) {}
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
    iron:   { id: 'afk_rift_iron',   n: '\u9435\u58c1\u85e5\u5291',   c: 150,  sec: 30, cd: 60,  v: 0.30, d: '30 \u79d2\u5167\uff0c\u4f60\u8207\u50ad\u5175\u53d7\u5230\u7684\u50b7\u5bb3 \u221230%\u3002\u51b7\u537b 60 \u79d2\u3002\u982d\u76ee\u6642\u7a7a\u66b4\u8d70\u6642\u6703\u81ea\u52d5\u4f7f\u7528\u3002' },
    ward:   { id: 'afk_rift_ward',   n: '\u6642\u4e4b\u5e87\u8b77',   c: 400,  sec: 3,  cd: 120,          d: '\u4f60\u8207\u50ad\u5175\u7121\u6575 3 \u79d2\uff08\u771f\u5be6\u50b7\u5bb3\u4e5f\u64cb\uff09\u3002\u51b7\u537b 120 \u79d2\u3002' },
    spring: { id: 'afk_rift_spring', n: '\u751f\u547d\u4e4b\u6cc9',   c: 200,  sec: 30, cd: 60,  v: 0.03, d: '30 \u79d2\u5167\uff0c\u4f60\u8207\u50ad\u5175\u6bcf\u79d2\u56de\u5fa9\u6700\u5927 HP \u7684 3%\u3002\u51b7\u537b 60 \u79d2\u3002\u982d\u76ee\u6642\u7a7a\u66b4\u8d70\u6642\u6703\u81ea\u52d5\u4f7f\u7528\u3002' },
    cut:    { id: 'afk_rift_cut',    n: '\u88c2\u9699\u65ac\u6bba\u7b26', c: 300,            cd: 30,           d: '\u76f4\u63a5\u64ca\u6bba\u76ee\u524d\u7684\u76ee\u6a19\uff08\u53ea\u80fd\u5c0d\u4e00\u822c\u602a\u7269\u7528\uff0c\u4e0d\u80fd\u5c0d\u982d\u76ee\u7528\uff09\u3002\u51b7\u537b 30 \u79d2\u3002' },
    bcut:   { id: 'afk_rift_bcut',   n: '\u982d\u76ee\u65ac\u6bba\u7b26', c: 1000,           cd: 300, v: 0.30, w: 0.20, d: '\u76ee\u524d\u7684\u76ee\u6a19\u662f\u982d\u76ee\u6642\uff1aHP 30% \u4ee5\u4e0b\u76f4\u63a5\u64ca\u6bba\uff1b30% \u4ee5\u4e0a\u6263\u5b83\u6700\u5927 HP \u7684 20%\u3002\u51b7\u537b 300 \u79d2\u3002' },
    rage:   { id: 'afk_rift_rage',   n: '\u72c2\u6230\u85e5\u5291',   c: 250,  sec: 30, cd: 90,  v: 0.30, d: '30 \u79d2\u5167\uff0c\u4f60\u8207\u50ad\u5175\u9020\u6210\u7684\u50b7\u5bb3 +30%\u3002\u51b7\u537b 90 \u79d2\u3002' },
    flow:   { id: 'afk_rift_flow',   n: '\u9b54\u529b\u6d2a\u6d41',   c: 150,  sec: 30, cd: 90,           d: '30 \u79d2\u5167\u65bd\u653e\u6280\u80fd\u4e0d\u6d88\u8017 MP\u3002\u51b7\u537b 90 \u79d2\u3002' },
    purify: { id: 'afk_rift_purify', n: '\u6de8\u5316\u4e4b\u5149',   c: 300,  sec: 10, cd: 120,          d: '\u6e05\u9664\u8ca0\u9762\u72c0\u614b\uff0c10 \u79d2\u5167\u514d\u75ab\u8ca0\u9762\u72c0\u614b\uff1b\u9019 10 \u79d2\u5167\u300cGD\u4e4b\u5b50\u7684\u671f\u5f85\u300d\u7684\u6cbb\u7642\u964d\u4f4e\u4e0d\u751f\u6548\u3002\u51b7\u537b 120 \u79d2\u3002' },
    glass:  { id: 'afk_rift_glass',  n: '\u6642\u4e4b\u6c99\u6f0f',   c: 350,  sec: 30, cd: 120,          d: '\u982d\u76ee\u7684\u6642\u7a7a\u66b4\u8d70\u6b78\u96f6\uff0c30 \u79d2\u5167\u4e0d\u518d\u7d2f\u7a4d\u3002\u51b7\u537b 120 \u79d2\u3002' },
    feather:{ id: 'afk_rift_feather',n: '\u5fa9\u6d3b\u4e4b\u7fbd',   c: 800,                             d: '\u4f60\u5012\u4e0b\u6642\uff0c\u4ee5 50% HP \u539f\u5730\u7ad9\u8d77\u4f86\u4e00\u6b21\uff08\u5e36\u8457\u5c31\u6703\u81ea\u52d5\u751f\u6548\uff1b\u6bcf\u4e00\u5834\u6700\u591a\u4e00\u6b21\uff09\u3002' },
    will1:  { id: 'afk_rift_will1',  n: '\u4e0d\u5c48\u6230\u610f',   c: 1000, sec: 60, cd: 180,          d: '60 \u79d2\u5167\uff0c\u300cGD\u4e4b\u5b50\u7684\u671f\u5f85\u300d\u7684\u50b7\u5bb3\u964d\u4f4e\u6e1b\u534a\u3002\u51b7\u537b 180 \u79d2\u3002' },
    will2:  { id: 'afk_rift_will2',  n: '\u7834\u754c\u6230\u610f',   c: 2000, sec: 60, cd: 300,          d: '60 \u79d2\u5167\uff0c\u300cGD\u4e4b\u5b50\u7684\u671f\u5f85\u300d\u7684\u50b7\u5bb3\u964d\u4f4e\u4e0d\u751f\u6548\u3002\u51b7\u537b 300 \u79d2\u3002' },
    holy1:  { id: 'afk_rift_holy1',  n: '\u8056\u6cc9\u795d\u798f',   c: 1000, sec: 60, cd: 180,          d: '60 \u79d2\u5167\uff0c\u300cGD\u4e4b\u5b50\u7684\u671f\u5f85\u300d\u7684\u6cbb\u7642\u964d\u4f4e\u6e1b\u534a\u3002\u51b7\u537b 180 \u79d2\u3002' },
    holy2:  { id: 'afk_rift_holy2',  n: '\u8056\u6cc9\u6069\u5178',   c: 2000, sec: 60, cd: 300,          d: '60 \u79d2\u5167\uff0c\u300cGD\u4e4b\u5b50\u7684\u671f\u5f85\u300d\u7684\u6cbb\u7642\u964d\u4f4e\u4e0d\u751f\u6548\u3002\u51b7\u537b 300 \u79d2\u3002' }
  };
  var ORDER = ['iron', 'ward', 'spring', 'cut', 'bcut', 'rage', 'flow', 'purify', 'glass', 'feather', 'will1', 'will2', 'holy1', 'holy2'];
  var BY_ID = {}; ORDER.forEach(function (k) { BY_ID[SUP[k].id] = k; });
  var A = function () { return W.AFK_TTMI_ITEMS || null; };
  (function define() {
    var a = A(), img = function (sid) { try { var id = a && a.resolve ? a.resolve(sid) : null, d = id && DB.items[id]; return (d && d.img) || ''; } catch (e) { return ''; } };
    var IMG = { iron: 12035, ward: 12038, spring: 12030, cut: 12038, bcut: 12038, rage: 12031, flow: 12034, purify: 12038, glass: 12033, feather: 12029, will1: 12032, will2: 12032, holy1: 12030, holy2: 12030 };
    ORDER.forEach(function (k) {
      var s = SUP[k];
      if (!DB.items[s.id]) DB.items[s.id] = { n: s.n + '\uff08\u88c2\u75d5\u5c08\u7528\uff09', type: 'misc', req: 'all', gachaWeight: 0, p: 0, ttmiRiftOnly: true, noTrade: true, eff: 'ttmi_item', c: 'text-violet-300', img: img(IMG[k]) };
      DB.items[s.id].d = s.d + ' \u50c5\u9650\u6642\u7a7a\u88c2\u75d5\u5167\u4f7f\u7528\uff0c\u96e2\u5834\u5f8c\u6d88\u5931\u3002';
      DB.items[s.id].ttmiCost = s.c; DB.items[s.id].img = 'assets/icons/rift-supply/rift_' + k + '.webp';   
      if (a && typeof a.addRift === 'function') a.addRift(s.id);
    });
  })();
  var cdLeft = function (p, k) { var c = rec(p).cd; return Math.max(0, (c[k] || 0) - tk()); };
  var consume = function (p, it) { it.cnt = (it.cnt || 1) - 1; if (it.cnt <= 0) p.inv.splice(p.inv.indexOf(it), 1); };
  var target = function (boss) {
    var ms = (typeof mapState !== 'undefined' && mapState && mapState.mobs) || [], i = mapState.targetIdx;
    var ok = function (m) { return m && !m._dead && (m.curHp || 0) > 0 && m.race !== '\u5efa\u7bc9' && !!m.boss === boss; };
    if (i >= 0 && ok(ms[i])) return i;
    for (var j = 0; j < ms.length; j++) if (ok(ms[j])) return j;
    return -1;
  };
  var finish = function (idx) { var m = mapState.mobs[idx]; m.curHp = 0; try { if (typeof W.killMob === 'function') W.killMob(idx); } catch (e) { console.warn('[AFK-gdrift] kill', e); } };
  var use = function (it, silent) {
    var p = P(), k = it && BY_ID[it.id]; if (!k || !p) return null;
    var s = SUP[k], r = rec(p), t = tk();
    if (!inRift()) { say('<span class="text-amber-300">' + s.n + '\u53ea\u80fd\u5728\u6642\u7a7a\u88c2\u75d5\u88e1\u4f7f\u7528\u3002</span>', silent); return false; }
    if (p.dead) return false;
    if (k === 'feather') { say('<span class="text-amber-300">\u5fa9\u6d3b\u4e4b\u7fbd\u5e36\u8457\u5c31\u6703\u5728\u4f60\u5012\u4e0b\u6642\u81ea\u52d5\u751f\u6548\u3002</span>', silent); return false; }
    var left = cdLeft(p, k); if (left > 0) { say('<span class="text-amber-300">' + s.n + '\u9084\u5728\u51b7\u537b\uff08' + Math.ceil(left / 10) + ' \u79d2\uff09\u3002</span>', silent); return false; }
    if (k === 'cut' || k === 'bcut') {
      var idx = target(k === 'bcut'); if (idx < 0) { say('<span class="text-amber-300">' + (k === 'bcut' ? '\u76ee\u524d\u6c92\u6709\u982d\u76ee\u53ef\u4ee5\u7528\u3002' : '\u76ee\u524d\u6c92\u6709\u4e00\u822c\u602a\u7269\u53ef\u4ee5\u7528\uff08\u4e0d\u80fd\u5c0d\u982d\u76ee\u7528\uff09\u3002') + '</span>', silent); return false; }
      var m = mapState.mobs[idx];
      if (k === 'cut' || (m.curHp || 0) <= (m.hp || 1) * s.v) { finish(idx); say('<span class="font-bold" style="color:#f0abfc;">\u2726 ' + s.n + '\uff1a' + esc(m.n) + ' \u88ab\u76f4\u63a5\u65ac\u6bba\u4e86\u3002</span>', silent); }
      else { m.curHp = Math.max(1, Math.floor((m.curHp || 0) - (m.hp || 0) * s.w)); say('<span class="font-bold" style="color:#f0abfc;">\u2726 ' + s.n + '\uff1a' + esc(m.n) + ' \u88ab\u524a\u53bb\u6700\u5927 HP \u7684 ' + Math.round(s.w * 100) + '%\u3002</span>', silent); }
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
    say('\u4f7f\u7528\u4e86 ' + DB.items[it.id].n + '\u3002', silent);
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
            say('<span class="font-bold" style="color:#f0abfc;">\ud83e\udeb6 \u5fa9\u6d3b\u4e4b\u7fbd\u71c3\u71d2\u8d77\u4f86\u2014\u2014\u4f60\u4ee5\u4e00\u534a\u7684 HP \u91cd\u65b0\u7ad9\u4e86\u8d77\u4f86\u3002</span>');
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
        div.innerHTML = '<button type="button" id="afk-gd-enter" class="btn w-full py-3 text-lg font-bold text-white" style="background:#701a75;border:1px solid #f0abfc">\ud83c\udf00 GD\u4e4b\u5b50\u7684\u671f\u5f85</button>'
          + '<div class="mt-2 text-xs text-slate-400">\u898f\u5247\u3001\u96e3\u5ea6\u8207\u6389\u843d\u8acb\u770b <a href="javascript:void(0)" class="underline text-sky-300" onclick="window.AFK_WIKI_API&&AFK_WIKI_API.goto({tab:\'rift\'})">\ud83d\udcda \u5c0f\u767e\u79d1\u300c\u6642\u7a7a\u88c2\u75d5\u300d</a></div>'   
          + '<div class="text-fuchsia-300">\u6700\u4e45\u7d00\u9304\uff1a' + (best ? Math.floor(best) + ' \u5206\u9418' : '\u9084\u6c92\u6709') + '</div>';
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
  if (T && T.register) T.register({ id: 'dollrift', name: '\u9b54\u6cd5\u5a03\u5a03 7\uff5e10 \u968e', group: '\u904a\u6232\u5167\u5bb9', desc: '\u6b21\u5143\u88c2\u7e2b\u7684\u9b54\u6cd5\u5a03\u5a03\uff1a\u738b\u4e4b\u5fbd\u7ae0\u63db\u4e03\u968e\u3001\u738b\u8005\u947d\u77f3\u5361\u62bd\u516b\u968e\u3001\u5f80\u4e0a\u5408\u6210\uff08\u9b54\u6cd5\u5a03\u5a03\u5546\u4eba\uff09' });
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
  var CN = { 7: '\u4e03\u968e', 8: '\u516b\u968e', 9: '\u4e5d\u968e', 10: '\u5341\u968e' }, COL = { 7: 'c-doll7', 8: 'c-doll8', 9: 'c-doll9', 10: 'c-doll10' };
  var BASE = { hpR: [25, 30, 35, 40], mpR: [12, 15, 18, 20], mhp: [200, 300, 400, 500], mr: [12, 15, 18, 20] };
  var EXP = [12, 15, 18, 22], EXP_RULE = 5;   
  
  var R = [
    { k: 'rule', n: '\u7d71\u5fa1', cls: '\u738b\u65cf', st: {}, fx: { ally: [4, 6, 8, 10] }, rift: { allyEro: [10, 15, 20, 25] },
      txt: function (i) { return '\u50ad\u5175\u3001\u53ec\u559a\u7269\u9020\u6210\u7684\u50b7\u5bb3 +' + this.fx.ally[i] + '%'; }, rtxt: function (i) { return '\u50ad\u5175\u53d7\u5230\u7684\u5730\u5716\u4fb5\u8755\u6263\u8840 \u2212' + this.rift.allyEro[i] + '%'; } },
    { k: 'wall', n: '\u5805\u58c1', cls: '\u9a0e\u58eb', st: { dr: [12, 15, 18, 22] }, fx: {}, rift: { ero: [8, 12, 16, 20] },
      txt: function (i) { return '\u50b7\u5bb3\u6e1b\u514d +' + this.st.dr[i]; }, rtxt: function (i) { return '\u4f60\u53d7\u5230\u7684\u5730\u5716\u4fb5\u8755\u6263\u8840 \u2212' + this.rift.ero[i] + '%'; } },
    { k: 'arrow', n: '\u9060\u77e2', cls: '\u5996\u7cbe', st: { rangedDmg: [5, 6, 8, 10], rangedHit: [10, 12, 15, 20] }, fx: {}, rift: { light: [60, 50, 40, 30] },
      txt: function (i) { return '\u9060\u8ddd\u96e2\u50b7\u5bb3 +' + this.st.rangedDmg[i] + '\u3001\u9060\u8ddd\u96e2\u547d\u4e2d +' + this.st.rangedHit[i]; }, rtxt: function (i) { return '\u5149\u8755\u6bcf ' + this.rift.light[i] + ' \u79d2\u81ea\u52d5\u5c11 1 \u5c64'; } },
    { k: 'star', n: '\u661f\u8a60', cls: '\u6cd5\u5e2b', st: { mdmg: [6, 8, 10, 12], magicHit: [3, 4, 5, 6] }, fx: {}, rift: { magic: [5, 8, 11, 15] },
      txt: function (i) { return '\u9b54\u6cd5\u50b7\u5bb3 +' + this.st.mdmg[i] + '\u3001\u9b54\u6cd5\u547d\u4e2d +' + this.st.magicHit[i]; }, rtxt: function (i) { return '\u653b\u64ca\u9b54\u6cd5\u9020\u6210\u7684\u50b7\u5bb3 +' + this.rift.magic[i] + '%'; } },
    { k: 'shade', n: '\u5f71\u5203', cls: '\u9ed1\u6697\u5996\u7cbe', st: {}, fx: { crit: [2, 3, 4, 5] }, rift: { boss: [4, 6, 8, 10] },
      txt: function (i) { return '\u8fd1\u8ddd\u96e2\u7206\u64ca\u7387 +' + this.fx.crit[i] + '%'; }, rtxt: function (i) { return '\u5c0d\u982d\u76ee\u9020\u6210\u7684\u50b7\u5bb3 +' + this.rift.boss[i] + '%'; } },
    { k: 'breath', n: '\u9f8d\u606f', cls: '\u9f8d\u9a0e\u58eb', st: { meleeDmg: [5, 6, 8, 10], resFire: [15, 20, 25, 30], resWater: [15, 20, 25, 30], resWind: [15, 20, 25, 30], resEarth: [15, 20, 25, 30] }, fx: {}, rift: { eroStat: [10, 20, 30, 40] },
      txt: function (i) { return '\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +' + this.st.meleeDmg[i] + '\u3001\u706b\u6c34\u98a8\u5730\u6297\u6027 +' + this.st.resFire[i]; }, rtxt: function (i) { return '\u5730\u5716\u4fb5\u8755\u9020\u6210\u7684 AC\u3001\u9b54\u9632\u3001\u6297\u6027\u4e0b\u964d \u2212' + this.rift.eroStat[i] + '%'; } },
    { k: 'dream', n: '\u5e7b\u5922', cls: '\u5e7b\u8853\u58eb', st: { mdmg: [5, 6, 8, 10], abnormalResist: [5, 8, 11, 15] }, fx: {}, rift: { weight: [800, 1200, 1600, 2000] },
      txt: function (i) { return '\u9b54\u6cd5\u50b7\u5bb3 +' + this.st.mdmg[i] + '\u3001\u7570\u5e38\u72c0\u614b\u62b5\u6297 +' + this.st.abnormalResist[i] + '%'; }, rtxt: function (i) { return '\u8ca0\u91cd\u4e0a\u9650 +' + this.rift.weight[i].toLocaleString(); } },
    { k: 'will', n: '\u4e0d\u5c48', cls: '\u6230\u58eb', st: { meleeHit: [10, 12, 15, 20] }, fx: { mhpPct: [3, 4, 5, 6] }, rift: { heal: [6, 9, 12, 15] },
      txt: function (i) { return '\u6700\u5927 HP \u518d +' + this.fx.mhpPct[i] + '%\u3001\u8fd1\u8ddd\u96e2\u547d\u4e2d +' + this.st.meleeHit[i]; }, rtxt: function (i) { return '\u53d7\u5230\u7684\u6cbb\u7642 +' + this.rift.heal[i] + '%'; } }
  ];
  var NAMES = {
    7: ['\u7e2b\u53e3\u7684\u5b78\u5f92', '\u5929\u68af\u5b88\u885b', '\u641c\u5c0b\u4e4b\u5149', '\u76e3\u8996\u4e4b\u773c', '\u6642\u4e4b\u86c0\u87f2', '\u71c3\u71fc\u7684\u7926\u5de5', '\u547c\u558a\u8005', '\u5b88\u9580\u5f71'],
    8: ['\u93fd\u8755\u7684\u9418\u5320', '\u9418\u64fa\u5b88\u885b', '\u589c\u661f', '\u88c2\u75d5\u7684\u7aba\u8996\u8005', '\u6f02\u6d41\u5893\u8239\u7684\u8239\u9577', '\u7194\u5ca9\u6316\u6398\u8005 \u535a\u683c', '\u6620\u7167\u8005 \u7c73\u83c8', '\u51ac\u81f3\u591c\u7684\u5b88\u9580\u5f71'],
    9: ['\u7121\u76e1\u7684\u5b88\u9580\u8005', '\u505c\u64fa\u4e4b\u4e3b \u514b\u7f85\u8afe\u65af\u5854', '\u661f\u8755\u8005 \u827e\u65af\u5d14\u4e9e', '\u6700\u65e9\u7684\u90a3\u4e00\u9ede\u5149', '\u4f60\u7684\u5012\u5f71', '\u6df1\u6df5\u7684\u5927\u738b\u70cf\u8cca', '\u6b21\u5143\u88c2\u9699', '\u6642\u4e4b\u6c99\u7684\u65c5\u4eba'],
    10: ['\u7e2b\u53e3', '\u7b2c\u4e00\u4e16\u7684\u4f60', '\u7e54\u661f\u8005', '\u8aaa\u66f8\u4eba', '\u7b2c\u4e8c\u4e16\u7684\u4f60', '\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1', '\u6b78\u4e00\u4e4b\u5149', '\u7e2b\u5929\u4e4b\u4eba']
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
      var d = { n: '\u9b54\u6cd5\u5a03\u5a03\uff1a' + name, type: 'acc', slot: 'doll', req: 'all', safe: 0, p: 0, doll: true, dollTier: t, noEnhance: true, gachaWeight: 0, c: COL[t], img: imgOf(t, r.k), afkRiftDoll: { t: t, k: r.k } };
      Object.keys(BASE).forEach(function (s) { d[s] = BASE[s][i]; });
      Object.keys(r.st).forEach(function (s) { d[s] = (d[s] || 0) + r.st[s][i]; });
      d.expBonus = EXP[i] + (r.k === 'rule' ? EXP_RULE : 0);
      var parts = ['HP \u6062\u5fa9 +' + BASE.hpR[i], 'MP \u6062\u5fa9 +' + BASE.mpR[i], '\u6700\u5927 HP +' + BASE.mhp[i], '\u9b54\u9632 +' + BASE.mr[i], '\u7d93\u9a57\u503c\u7372\u5f97\u91cf +' + d.expBonus + '%', r.txt(i)];
      var rp = [r.rtxt(i)]; if (ACT[t]) rp.push('\u6bcf ' + ACT[t] + ' \u79d2\u81ea\u52d5\u767c\u52d5\u300c\u7e2b\u5149\u300d\uff1a\u5168\u968a\u5149\u8755 \u22123 \u5c64\u30015 \u79d2\u5167\u5730\u5716\u4fb5\u8755\u66ab\u505c'); if (t === 10) rp.push('\u9020\u6210\u7684\u50b7\u5bb3 +6%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22126%');
      d.d = CN[t] + '\u9b54\u6cd5\u5a03\u5a03\uff08\u6b21\u5143\u88c2\u7e2b\u30fb' + r.n + '\uff09\u3002' + parts.join('\u3001') + '\u3002\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\u53e6\u5916\u6709\uff1a' + rp.join('\uff1b') + '\u3002';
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
    if (!ok()) return; if (cnt(BADGE) < BADGE_N) { sys('<span class="text-red-400">\u738b\u4e4b\u5fbd\u7ae0\u4e0d\u5920\uff08\u8981 ' + BADGE_N.toLocaleString() + ' \u500b\uff09\u3002</span>'); return; }
    questConsumeId(BADGE, BADGE_N); var id = pick(7); give(id);
    sys('<span class="text-violet-300 font-bold">\ud83e\ude86 \u738b\u4e4b\u5fbd\u7ae0 ×' + BADGE_N.toLocaleString() + ' \u63db\u5230\u4e86 </span>' + nameHtml(id) + '\uff01'); after();
  };
  var draw = function () {
    if (!ok()) return; if (diaCards() < DRAW_N) { sys('<span class="text-red-400">\u738b\u8005\u947d\u77f3\u5361\u4e0d\u5920\uff08\u8981 ' + DRAW_N + ' \u5f35\uff09\u3002</span>'); return; }
    takeDia(DRAW_N); var s = store(), sure = s.draw >= PITY - 1, win = sure || Math.random() * 100 < DRAW_RATE;
    if (win) { s.draw = 0; var id = pick(8); give(id); sys('<span class="text-slate-200 font-bold">\ud83c\udfb4 \u738b\u8005\u947d\u77f3\u5361 ×' + DRAW_N + '\uff1a\u62bd\u4e2d\u4e86 </span>' + nameHtml(id) + '\uff01' + (sure ? '<span class="text-amber-300 text-xs">\uff08\u4fdd\u5e95\uff09</span>' : '')); }
    else { s.draw++; sys('<span class="text-slate-400">\ud83c\udfb4 \u738b\u8005\u947d\u77f3\u5361 ×' + DRAW_N + '\uff1a\u6c92\u6709\u62bd\u4e2d\u2026\u2026</span><span class="text-amber-300 text-xs">\uff08\u4fdd\u5e95 ' + s.draw + '/' + (PITY - 1) + '\uff09</span>'); }
    after();
  };
  var synth = function (t) {
    t = +t; if (!ok() || !RATE[t]) return; if (tierCount(t) < 2) { sys('<span class="text-red-400">' + CN[t] + '\u9b54\u6cd5\u5a03\u5a03\u4e0d\u8db3 2 \u96bb\uff08\u672a\u9396\u5b9a\u3001\u5728\u80cc\u5305\uff09\u3002</span>'); return; }
    var used = takeTier(t, 2), s = store(), pit = Number(s.pity[t]) || 0, sure = pit >= PITY - 1, win = sure || Math.random() * 100 < RATE[t];
    if (win) { s.pity[t] = 0; var id = pick(t + 1); give(id); sys('<span class="text-amber-200 font-bold">\ud83e\ude86 \u5408\u6210\u6210\u529f\uff01</span>\u5f97\u5230 ' + nameHtml(id) + '\u3002' + (sure ? '<span class="text-amber-300 text-xs">\uff08\u4fdd\u5e95\uff09</span>' : '')); }
    else { s.pity[t] = pit + 1; var back = used[Math.floor(Math.random() * used.length)]; give(back); sys('<span class="text-slate-400">\ud83e\ude86 \u5408\u6210\u5931\u6557\u2026\u2026</span>\u9000\u9084 ' + nameHtml(back) + '\u3002<span class="text-amber-300 text-xs">\uff08' + CN[t] + '\u4fdd\u5e95 ' + s.pity[t] + '/' + (PITY - 1) + '\uff09</span>'); }
    after();
  };

  
  var askAll = 0;
  var synthMany = function (t, n) {
    t = +t; n = +n || 0; askAll = 0; if (!ok() || !RATE[t]) return;
    if (tierCount(t) < 2) { sys('<span class="text-red-400">' + CN[t] + '\u9b54\u6cd5\u5a03\u5a03\u4e0d\u8db3 2 \u96bb\uff08\u672a\u9396\u5b9a\u3001\u5728\u80cc\u5305\uff09\u3002</span>'); after(); return; }
    var s = store(), done = 0, win = 0, sure = 0, got = {}, back = 0;
    while ((n === 0 || done < n) && tierCount(t) >= 2 && done < 100000) {
      var used = takeTier(t, 2); if (used.length < 2) { used.forEach(give); break; }
      var pit = Number(s.pity[t]) || 0, sr = pit >= PITY - 1, w = sr || Math.random() * 100 < RATE[t];
      done++;
      if (w) { s.pity[t] = 0; win++; if (sr) sure++; var id = pick(t + 1); give(id); got[id] = (got[id] || 0) + 1; }
      else { s.pity[t] = pit + 1; back++; give(used[Math.floor(Math.random() * used.length)]); }
    }
    var gl = Object.keys(got).map(function (id) { return nameHtml(id) + (got[id] > 1 ? '×' + got[id] : ''); }).join('\u3001');
    sys('<span class="text-amber-200 font-bold">\ud83e\ude86 ' + CN[t] + '\u5408\u6210 ×' + done + '\uff1a</span>\u6210\u529f ' + win + ' \u6b21' + (sure ? '\uff08\u542b\u4fdd\u5e95 ' + sure + ' \u6b21\uff09' : '') + (gl ? '\uff0c\u5f97\u5230 ' + gl : '') + '\uff1b\u5931\u6557 ' + back + ' \u6b21\uff08\u9000\u9084 ' + back + ' \u96bb\uff09\u3002<span class="text-amber-300 text-xs">\uff08' + CN[t] + '\u4fdd\u5e95 ' + (Number(s.pity[t]) || 0) + '/' + (PITY - 1) + '\uff09</span>');
    after();
  };
  var askMany = function (t) { askAll = +t; after(); };
  var noMany = function () { askAll = 0; after(); };
  var manyBtns = function (t, n) {
    var dis = n >= 2 ? '' : ' disabled';
    if (askAll === t) return '<div class="afk-dr-row" style="justify-content:flex-end;gap:6px"><span class="text-amber-300">\u628a\u53ef\u7528\u7684' + CN[t] + '\u5168\u90e8\u62ff\u53bb\u5408\u6210\uff1f</span><button type="button" onclick="__afkDollRift.synthMany(' + t + ',0)">\u78ba\u5b9a</button><button type="button" onclick="__afkDollRift.noMany()">\u53d6\u6d88</button></div>';
    return '<div class="afk-dr-row" style="justify-content:flex-end;gap:6px"><span class="text-slate-400 text-xs">\u4e00\u6b21\u5408\u6210</span>'
      + [10, 20, 30].map(function (k) { return '<button type="button" onclick="__afkDollRift.synthMany(' + t + ',' + k + ')"' + dis + '>×' + k + '</button>'; }).join('')
      + '<button type="button" onclick="__afkDollRift.askMany(' + t + ')"' + dis + '>\u5168\u90e8</button></div>';
  };

  
  var panel = function () {
    if (!ok()) return '';
    var s = store(), b = cnt(BADGE), dc = diaCards(), h = '<div id="afk-dollrift" class="afk-dr-sec"><h4>\ud83c\udf00 \u4e03\uff5e\u5341\u968e\u9b54\u6cd5\u5a03\u5a03\uff08\u6b21\u5143\u88c2\u7e2b\uff09</h4>';
    h += '<div class="afk-dr-note">32 \u96bb\uff0c\u6bcf\u968e 8 \u689d\u8def\u7dda\u3002\u5e73\u5e38\u5c31\u6709\u80fd\u529b\uff0c\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\u53e6\u5916\u518d\u591a\u4e00\u7a2e\u6548\u679c\uff1b\u4e5d\u968e\u4ee5\u4e0a\u6703\u81ea\u52d5\u767c\u52d5\u300c\u7e2b\u5149\u300d\u3002\u4e03\u968e\u4ee5\u4e0a\u53ea\u80fd\u9019\u88e1\u63db\u3001\u62bd\u3001\u5f80\u4e0a\u5408\u6210\u3002</div>';
    h += '<div class="afk-dr-row"><span>\ud83d\udc51 \u738b\u4e4b\u5fbd\u7ae0 ' + BADGE_N.toLocaleString() + ' \u500b \u2192 \u96a8\u6a5f\u4e00\u96bb<span class="c-doll7 font-bold">\u4e03\u968e</span>\u3000\u6301\u6709 <b class="' + (b >= BADGE_N ? 'text-green-400' : 'text-red-400') + '">' + b.toLocaleString() + '</b></span><button type="button" onclick="__afkDollRift.exchange()"' + (b >= BADGE_N ? '' : ' disabled') + '>\u514c\u63db</button></div>';
    h += '<div class="afk-dr-row"><span>\ud83c\udfb4 \u738b\u8005\u947d\u77f3\u5361 ' + DRAW_N + ' \u5f35\u62bd\u4e00\u6b21 \u2192 ' + DRAW_RATE + '% \u96a8\u6a5f\u4e00\u96bb<span class="c-doll8 font-bold">\u516b\u968e</span>\u3000\u6301\u6709 <b class="' + (dc >= DRAW_N ? 'text-green-400' : 'text-red-400') + '">' + dc + '</b>\u3000\u4fdd\u5e95 ' + s.draw + '/' + (PITY - 1) + '</span><button type="button" onclick="__afkDollRift.draw()"' + (dc >= DRAW_N ? '' : ' disabled') + '>\u62bd\u4e00\u6b21</button></div>';
    [7, 8, 9].forEach(function (t) {
      var n = tierCount(t), p = Number(s.pity[t]) || 0;
      h += '<div class="afk-dr-row"><span>\ud83e\ude86 <span class="' + COL[t] + ' font-bold">' + CN[t] + '</span> 2 \u96bb \u2192 <span class="' + COL[t + 1] + ' font-bold">' + CN[t + 1] + '</span>\uff08\u8def\u7dda\u96a8\u6a5f\uff09\u6210\u529f\u7387 ' + RATE[t] + '%\u3000\u53ef\u7528 <b class="' + (n >= 2 ? 'text-green-400' : 'text-red-400') + '">' + n + '</b>\u3000\u4fdd\u5e95 ' + p + '/' + (PITY - 1) + '</span><button type="button" onclick="__afkDollRift.synth(' + t + ')"' + (n >= 2 ? '' : ' disabled') + '>\u5408\u6210</button></div>';
      h += manyBtns(t, n);
    });
    h += '<div class="afk-dr-note">\u5931\u6557\u6703\u5403\u6389 1 \u96bb\u3001\u9000\u9084 1 \u96bb\u3002\u540c\u4e00\u968e\u9023\u7e8c\u5931\u6557 9 \u6b21\uff0c\u7b2c 10 \u6b21\u5fc5\u5b9a\u6210\u529f\uff08\u62bd\u5361\u4e5f\u4e00\u6a23\uff09\u3002\u300c×10\uff0f×20\uff0f×30\uff0f\u5168\u90e8\u300d\u662f\u540c\u4e00\u968e\u9023\u7e8c\u5408\u6210\u597d\u5e7e\u6b21\uff0c\u6bcf\u6b21\u6a5f\u7387\u3001\u4fdd\u5e95\u90fd\u7167\u7b97\uff0c\u5a03\u5a03\u4e0d\u5920\u5c31\u505c\u3002\u9396\u5b9a\u7684\u3001\u653e\u5728\u5009\u5eab\u7684\u5a03\u5a03\u4e0d\u6703\u88ab\u62ff\u53bb\u5408\u6210\u3002</div>';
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
          try { X.pop('dollrift', imgOf(c.t, c.k), '\u7e2b\u5149', '#c4b5fd'); X.note('dollrift', '<span style="color:#c4b5fd">\ud83e\ude86\u3010\u7e2b\u5149\u3011</span>' + esc(c.n) + '\uff1a\u5168\u968a\u5149\u8755 \u22123 \u5c64\uff0c5 \u79d2\u5167\u5730\u5716\u4fb5\u8755\u66ab\u505c\u3002'); } catch (e) {}
        }
      }
    });
  }

  W.__afkDollRift = { EXP: EXP, EXP_RULE: EXP_RULE, synthMany: synthMany, askMany: askMany, noMany: noMany, R: R, NAMES: NAMES, LIST: LIST, BY: BY, TIER_IDS: TIER_IDS, RATE: RATE, BADGE_N: BADGE_N, DRAW_N: DRAW_N, DRAW_RATE: DRAW_RATE, PITY: PITY, ACT: ACT, CN: CN, COL: COL, BASE: BASE,
    idOf: idOf, imgOf: imgOf, store: store, exchange: exchange, draw: draw, synth: synth, panel: panel, cur: cur, tierCount: tierCount };
  try { console.log('[AFK-dollrift] \u5df2\u8f09\u5165\uff1a\u9b54\u6cd5\u5a03\u5a03 7\uff5e10 \u968e\uff0832 \u96bb\uff09'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-dollrift.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore, K = W.__afkNpcKit, DR = W.__afkDimRift;
  if (T && T.register) T.register({ id: 'riftdungeons', name: '\u6b21\u5143\u88c2\u7e2b\u7684\u526f\u672c', group: '\u904a\u6232\u5167\u5bb9', desc: '\u5e2d\u7433\u795e\u6bbf \u88c2\u7e2b\u4e4b\u9580\uff1a\u54c8\u6c40\u3001\u8b00\u53db\u3001\u6642\u5149\u3001\u56db\u9f8d\u3001\u963f\u7d0d\u91d1\u3001\u5c01\u5370\u6230\u3001\u7121\u76e1\u7684\u88c2\u7e2b\u8207\u4e94\u500b\u65b0\u526f\u672c\uff08\u8981\u958b\u8457\u6b21\u5143\u88c2\u7e2b\uff09' });
  if (T && !T.enabled('riftdungeons')) return;
  if (!L || !K || !DR || typeof DB === 'undefined' || !DB.maps) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var esc = L.esc, sys = L.sys, clog = L.clog;
  var dayKey = function () { return Math.floor((Date.now() + 8 * 3600000) / 86400000); };
  var weekKey = function () { return Math.floor((dayKey() + 3) / 7); };   
  var mobs = function () { return (typeof mapState !== 'undefined' && mapState.mobs) || []; };
  var MAP = 'afk_riftdg', TOWN = 'town_sherine', DOOM_TOWN = 'town_behemoth', backTown = TOWN, NPC_ID = 'npc_afk_riftgate', NPC_N = '\u88c2\u7e2b\u4e4b\u9580';
  var IMG = 'assets/icons/items/', BLOOD = 'afk_blood_dia', REF = 65;
  var R = { allyHp: 0.25, pts: 10, ptsDay: 60, mobHpK: 0.3, riftHp: 1.5, mobRef: 125000, bossRef: 30000, hpT: { hardin: 1.3, treason: 1, past: 8, clock: 90, mirror: 220, dragons: 68, ship: 53, anakin1: 8, anakin2: 6, anakin3: 5, anakin4: 3.5, anakin5: 2.2, altar: 68, seal: 1.3, endless: 1 } };   

  
  var MAT = {
    afk_rd_sand: ['\u51dd\u7d50\u7684\u6642\u4e4b\u6c99', '\u54c8\u6c40\u3001\u8b00\u53db\u3001\u6642\u5149\u526f\u672c\u88c2\u7e2b\u7248\u7559\u4e0b\u7684\u6c99\u3002\u6642\u5149\u526f\u672c\u7684\u9580\u7968\uff0c\u4e5f\u7528\u5728\u5e2d\u7433\u907a\u9ab8\u6dec\u934a\u3001\u4e4b\u9b42\u61b6\u8d77\u3002'],
    afk_rd_water: ['\u5e2d\u7433\u7684\u6c34\u4e4b\u8a18\u61b6', '\u8b00\u53db\u3001\u6642\u5149\u526f\u672c\u88e1\u5076\u723e\u64bf\u5230\u7684\u6c34\u6ef4\uff0c\u88e1\u9762\u6709\u5e2d\u7433\u7684\u8a18\u61b6\u3002\u5e2d\u7433\u907a\u9ab8\u6dec\u934a\u3001\u4e4b\u9b42\u61b6\u8d77\u7528\u5f97\u5230\u3002'],
    afk_rd_scale: ['\u4fb5\u8755\u9f8d\u9c57', '\u56db\u9f8d\u526f\u672c\u30fb\u88c2\u7e2b\u7684\u9f8d\u8eab\u4e0a\u525d\u4e0b\u7684\u9c57\uff0c\u9084\u5e36\u8457\u88c2\u7e2b\u7684\u71b1\u5ea6\u3002\u8acb\u597d\u597d\u4fdd\u7559\u3002'],
    afk_rd_feather: ['\u7126\u9ed1\u7684\u5149\u7fbd', '\u50b2\u6162\u4e4b\u5854 91\uff5e100 \u6a13\u7684\u88c2\u7e2b\u602a\u7269\u3001\u58ae\u5149\u5929\u4f7f\u8eab\u4e0a\u843d\u4e0b\u7684\u7fbd\u6bdb\u300210 \u7247\u53ef\u4ee5\u53ec\u559a\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\u3002'],
    afk_rd_echo: ['\u865f\u89d2\u7684\u6b98\u97f3', '\u963f\u7d0d\u91d1\u7b2c 3\uff5e5 \u5f62\u614b\u7559\u4e0b\u7684\u8072\u97f3\u300250 \u500b\u53ef\u4ee5\u5728\u5e2d\u7433\u795e\u6bbf\u300c\u85dd\u80fd\u7684\u5b88\u9580\u4eba\u300d\u958b\u555f\u6b21\u5143\u85dd\u80fd\u7684\u55ae\u4eba\u526f\u672c\uff08\u865f\u89d2\uff09\u3002'],
    afk_rd_thread: ['\u5929\u7a7a\u7684\u7e2b\u7dda', '\u5c01\u5370\u6230\u8207\u7121\u76e1\u7684\u88c2\u7e2b\u7559\u4e0b\u7684\u7dda\uff0c\u6478\u8d77\u4f86\u50cf\u661f\u5149\u3002\u8acb\u597d\u597d\u4fdd\u7559\u3002'],
    afk_rd_remnant: ['\u6bb7\u6d77\u85a9\u7684\u6b98\u5149', '\u5c01\u5370\u6230\u3001\u7121\u76e1\u7684\u88c2\u7e2b\u6df1\u8655\u7559\u4e0b\u7684\u5149\u300250 \u500b\u53ef\u4ee5\u5728\u5e2d\u7433\u795e\u6bbf\u300c\u85dd\u80fd\u7684\u5b88\u9580\u4eba\u300d\u958b\u555f\u6b21\u5143\u85dd\u80fd\u7684\u55ae\u4eba\u526f\u672c\uff08\u6b98\u5149\uff09\u3002'],
    afk_rd_pick: ['\u81ea\u9078\u81f3\u9ad8\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3', '\u5728\u5e2d\u7433\u795e\u6bbf\u300c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300d\u63db\u6210\u4efb\u4e00\u7a2e\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3\uff08\u6b66\u5668\uff0f\u9632\u5177\uff0f\u98fe\u54c1\uff09\u3002'],
    afk_rd_mirror: ['\u5012\u5f71\u4e4b\u93e1', '\u5012\u5f71\u8ff4\u5eca\u7684\u93e1\u5b50\u3002\u6b21\u5143\u6642\u7a7a\u9032\u5316\u8981\u7528\uff0810\uff0f15\uff0f20 \u500b\uff09\uff1b100 \u500b\u53ef\u4ee5\u5728\u4f69\u7279\u62c9\u5f8c\u88d4\u6751\u300c\u6642\u5149\u7684\u5f15\u8def\u4eba\u300d\u63db 1 \u500b\u6642\u5149\u4e4b\u93e1\u3002'],
    afk_time_mirror: ['\u6642\u5149\u4e4b\u93e1', '\u7167\u5f97\u51fa\u904e\u53bb\u7684\u93e1\u5b50\u3002\u6b21\u5143\u907a\u7269\u5f37\u5316\u5230 +3\uff0f+5 \u8981 1\uff0f5 \u500b\u3001\u91cd\u62bd +3 \u5957\u88dd\u8981 1 \u500b\uff1b5 \u500b\u53ef\u4ee5\u5728\u4f69\u7279\u62c9\u5f8c\u88d4\u6751\u300c\u6642\u5149\u7684\u5f15\u8def\u4eba\u300d\u90a3\u88e1\u958b\u555f\u6642\u5149\u526f\u672c\uff1b\u5012\u5f71\u4e4b\u93e1 100 \u500b\u63db 1 \u500b\u3002'],
    afk_rd_ember: ['\u71be\u71fc\u539f\u77f3', '\u71c3\u71fc\u7926\u5751\u7684\u947d\u6a5f\u6316\u51fa\u4f86\u7684\u539f\u77f3\u300250 \u500b\u53ef\u4ee5\u5728\u5e2d\u7433\u795e\u6bbf\u300c\u85dd\u80fd\u7684\u5b88\u9580\u4eba\u300d\u958b\u555f\u6b21\u5143\u85dd\u80fd\u7684\u55ae\u4eba\u526f\u672c\uff08\u71be\u71fc\uff09\u3002'],
    afk_rd_ink: ['\u6df1\u6df5\u58a8\u6676', '\u6df1\u6df5\u7684\u5927\u738b\u70cf\u8cca\u7684\u58a8\u51dd\u6210\u7684\u6676\u9ad4\u300250 \u500b\u53ef\u4ee5\u5728\u5e2d\u7433\u795e\u6bbf\u300c\u85dd\u80fd\u7684\u5b88\u9580\u4eba\u300d\u958b\u555f\u6b21\u5143\u85dd\u80fd\u7684\u55ae\u4eba\u526f\u672c\uff08\u58a8\uff09\u3002'],
    afk_rd_neptune: ['\u6d77\u795e\u7684\u9c57\u7247', '\u6f02\u6d41\u7684\u5893\u8239\u6df1\u8655\u64bf\u5230\u7684\u9c57\u7247\u300250 \u500b\u53ef\u4ee5\u5728\u5e2d\u7433\u795e\u6bbf\u300c\u85dd\u80fd\u7684\u5b88\u9580\u4eba\u300d\u958b\u555f\u6b21\u5143\u85dd\u80fd\u7684\u55ae\u4eba\u526f\u672c\uff08\u6d77\uff09\u3002'],
    afk_rd_eclipse: ['\u661f\u8755\u4e4b\u6838', '\u661f\u589c\u7684\u796d\u58c7\u7684\u661f\u8755\u8005\u7559\u4e0b\u7684\u6838\u3002\u9ec3\u9053\u661f\u5361\u5347\u5230\u6b78\u4e00\u8981 5 \u500b\u3002'],
    afk_rd_hmark: ['\u54c8\u6c40\u7684\u9b54\u6cd5\u5370\u8a18', '\u54c8\u6c40\u7684\u6642\u7a7a\u30fb\u88c2\u7e2b\u7559\u4e0b\u7684\u5370\u8a18\u300250 \u500b\u53ef\u4ee5\u5728\u5e2d\u7433\u795e\u6bbf\u300c\u85dd\u80fd\u7684\u5b88\u9580\u4eba\u300d\u958b\u555f\u6b21\u5143\u85dd\u80fd\u7684\u55ae\u4eba\u526f\u672c\uff08\u54c8\u6c40\uff09\u3002'],
    afk_anakin_horn: ['\u963f\u7d0d\u91d1\u7684\u865f\u89d2', '\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\u7b2c\u4e00\u6b21\u88ab\u64ca\u5012\u7b2c\u4e94\u5f62\u614b\u6642\u7559\u4e0b\u7684\u865f\u89d2\u3002\u88dd\u5728\u88dd\u5099\u8996\u7a97\u7b2c\u4e8c\u9801\u300c\u8056\u7d0b\u4e0b\u9762\u3001\u4e4b\u9c57\u4e0a\u9762\u300d\u90a3\u4e00\u683c\uff1b\u5728\u300c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300d\u5f37\u5316\uff0c\u6700\u9ad8 10 \u7d1a\uff1a\u6b21\u5143\u88c2\u7e2b\u88e1\u4f9d\u5e8f\u52a0\u5f37\u8056\u5341\u5b57\u4e4b\u76fe\u3001\u53d6\u56de\u529b\u91cf\u3001\u4fb5\u8755\u8207\u5149\u8755\u3001\u6b21\u5143\u907a\u7269\u7684\u4e3b\u984c\u5171\u9cf4\u3001\u6d41\u6d3e\u3001\u5957\u88dd\uff0c10 \u7d1a\u5439\u97ff\u865f\u89d2\u4e4b\u97f3\u3002']
  };
  Object.keys(MAT).forEach(function (id) { var x = MAT[id]; if (!DB.items[id]) DB.items[id] = { n: x[0], type: 'etc', p: 0, gachaWeight: 0, weight: 0, noUse: true, noSell: true, c: 'text-cyan-300', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: x[1] + '\uff08\u6b21\u5143\u88c2\u7e2b\u9650\u5b9a\uff09' }; });
  var cnt = function (id) { return typeof questCountId === 'function' ? questCountId(id) : 0; };
  var take = function (id, n) { try { questConsumeId(id, n); return true; } catch (e) { return false; } };
  var give = function (id, n) { if (n > 0 && DB.items[id]) { gainItem(id, n, true, true); try { if (W.__afkGuardTwin) W.__afkGuardTwin(id, n); } catch (e) {} return (DB.items[id].n || id) + (n > 1 ? ' ×' + n : ''); } return ''; };
  var rr = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var nm = function (id) { return (DB.items[id] && DB.items[id].n) || id; };

  
  L.addMob('afk_rd_base', { n: '\u88c2\u7e2b\u7684\u5f71\u5b50', lv: REF, s: 'L', beh: '\u4e3b\u52d5', boss: true, race: '\u88c2\u7e2b', e: 'none', hp: 30000, ac: -70, mr: 100, exp: 8000, goldMin: 5000, goldMax: 9000, atkSpd: 1.6, dmg: [3, 45], db: 45, hit: 85,
    mag: { skn: '\u88c2\u7e2b\u7684\u788e\u5149', cd: 70, chance: 0.4, dmg: [4, 60], db: 80, ele: 'none', alwaysHit: true } }, '\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7');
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
  var who = function (x) { return x === P() ? '\u4f60' : (x._allyName || x.name || '\u50ad\u5175'); };
  var allPct = function (pct, label) { party().forEach(function (x) { L.boss.hurt(x, mhp(x) * pct); }); if (label) clog(label); };
  var every = function (M, key, sec, t) { if (!M[key]) M[key] = t + sec * 10; if (t >= M[key]) { M[key] = t + sec * 10; return true; } return false; };
  var alive = function (f) { return mobs().filter(function (x) { return x && !x._dead && x.curHp > 0 && (!f || f(x)); }); };
  var bossOf = function () { return alive(function (x) { return x._rdBoss; })[0]; };
  var heal = function (pct) { party().forEach(function (x) { setHp(x, Math.min(mhp(x), Math.floor(hpOf(x) + mhp(x) * pct))); }); };
  var execute = function (th, back, label) { party().forEach(function (x) { if (hpOf(x) < mhp(x) * th) { setHp(x, 1); (function (y) { setTimeout(function () { try { if (run && !y.dead) setHp(y, Math.max(hpOf(y), Math.floor(mhp(y) * back))); } catch (e) {} }, 1000); })(x); } }); if (label) clog(label); };
  var tag = function (c, s) { return '<span class="font-bold" style="color:' + c + '">\u3010' + s + '\u3011</span>'; };
  
  var dispel = function (label, list) { (list || party()).forEach(function (x) { var b = x && x.buffs; if (!b) return; Object.keys(b).forEach(function (k) { if (k !== 'poly' && typeof b[k] === 'number' && b[k] > 0 && b[k] < 43200) b[k] = 0; }); }); try { calcStats(); } catch (e) {} if (label) clog(label); };
  var barrier = function (x) { var b = x && x.buffs; return !!(b && ((b.sk_magic_shield || 0) > 0 || (b.sk_abs_barrier || 0) > 0)); };
  var MELEE = { knight: 1, dark: 1, dragon: 1, warrior: 1, royal: 1 };
  var front = function (x) { return !!(x && MELEE[x.cls]); };
  
  var DRAGON_ELE = { '\u5b89\u5854\u745e\u65af': 'earth', '\u6cd5\u5229\u6602': 'water', '\u6797\u5fb7\u62dc\u723e': 'wind', '\u5df4\u62c9\u5361\u65af': 'fire' };
  var ROOM = { phys: 1000, tru: 1000, mag: 1000, ele: 1000, pct: 0.01 };
  function earthField(run) {
    if (!run || run.id !== 'dragons' || run.pick !== '\u5b89\u5854\u745e\u65af') return '';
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
  
  var DRAGONS = [['ant', '\u5b89\u5854\u745e\u65af', '\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 \u221210%'], ['fa', '\u6cd5\u5229\u6602', '\u53d7\u5230\u7684\u6cbb\u7642 +20%'], ['val', '\u5df4\u62c9\u5361\u65af', '\u9020\u6210\u7684\u50b7\u5bb3 +10%'], ['lin', '\u6797\u5fb7\u62dc\u723e', '\u88c1\u6c7a\u4e4b\u5149\u7684\u50b7\u5bb3 \u221250%']];
  var dragonOn = function (k) { return !!(run && run.dragons && run.dragons[k] > 0); };
  var judge = function (x, back) { var cur = hpOf(x), th = 0.5 - (P() && P().afkDimRift && P().afkDimRift.soulMem ? 0.05 : 0); if (cur >= mhp(x) * th) return; var to = dragonOn('lin') ? Math.max(1, Math.floor(cur - (cur - 1) / 2)) : 1; setHp(x, to); setTimeout(function () { try { if (run) setHp(x, Math.max(hpOf(x), Math.floor(mhp(x) * back))); } catch (e) {} }, 1000); };

  
  
  var D = [];
  var def = function (o) { o.per = o.per || 'day'; o.limit = o.limit || 1; D.push(o); return o; };

  def({ id: 'hardin', n: '\u54c8\u6c40\u7684\u6642\u7a7a\u30fb\u88c2\u7e2b', tier: 1, fee: { blood: 100 }, min: 25, lore: '1\uff5e6 \u6ce2\u9b54\u754c\u602a\uff0c\u5c01\u5370\u5100\u5f0f\u8981\u5728 90 \u79d2\u5167\u6253\u65b7 4 \u689d\u4f0a\u5a03\u7684\u9396\u93c8\uff1b7\uff5e12 \u6ce2\u8cfd\u5c3c\u65af\u52a0\u5165\uff0c\u6bcf 15 \u79d2\u5168\u968a\u56de 5%\u3002\u54c8\u6c40 HP 30% \u5408\u4e0a\u7981\u66f8\uff1a60 \u79d2\u4e0d\u53d7\u50b7\u3001\u5168\u968a\u6bcf\u79d2 \u22121%\uff0c\u6490\u904e\u5c31\u901a\u95dc\u3002',
    stages: [
      { n: '\u9b54\u754c\u7684\u6ce2', waves: 6, boss: { n: '\u4f0a\u5a03\u7684\u9396\u93c8', re: '\u9396\u93c8|\u5b88\u885b', hpX: 3, adds: 3, addN: '\u4f0a\u5a03\u7684\u9396\u93c8', ritual: 90, mech: function (run, b, t, M) { if (!M.t0) M.t0 = t; if (t - M.t0 > 900) fail('\u5c01\u5370\u5100\u5f0f\u5b8c\u6210\u4e86\u2014\u2014\u4f60\u6c92\u80fd\u6253\u65b7\u4f0a\u5a03\u7684\u9396\u93c8\u3002'); } } },
      { n: '\u8cfd\u5c3c\u65af\u52a0\u5165', waves: 6, onTick: function (run, t, M) { if (every(M, 'senis', 15, t)) { heal(0.05); clog('<span class="text-sky-300">\u8cfd\u5c3c\u65af\u7684\u6c34\u6d41\u904e\u5168\u968a\uff08\u56de\u5fa9 5%\uff09\u3002</span>'); } },
        boss: { n: '\u9ed1\u6697\u5927\u6cd5\u5e2b \u54c8\u6c40', re: '\u54c8\u6c40', hpX: 14, final: true,
          mech: function (run, b, t, M) {
            if (every(M, 'senis', 15, t)) heal(0.05);
            if (!M.book && b.curHp <= b.hp * 0.3) { M.book = t + 600; clog(tag('#a78bfa', '\u5408\u4e0a\u7981\u66f8') + '\u54c8\u6c40\u4e0d\u518d\u53d7\u50b7\u2014\u2014\u6490\u904e 60 \u79d2\u300c\u7981\u66f8\u7684\u53cd\u566c\u300d\u3002'); }
            if (M.book) { if (t % 10 === 0) allPct(0.01); if (t >= M.book) { b.curHp = 0; b._rdForce = true; } }
          },
          dmgIn: function (run, b, amt, kind, M) { return M.book && !b._rdForce ? 0 : amt; } } }
    ],
    reward: function (r) { return [give('afk_rd_sand', rr(1, 2)), give('afk_rift_shard', rr(20, 40)), give('afk_rd_hmark', 2)]; } });

  def({ id: 'treason', n: '\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\u30fb\u88c2\u7e2b', tier: 1, fee: { blood: 500 }, min: 30, needClear: 'hardin', lore: '\u516b\u9577\u8001 \u2192 \u56db\u5927\u8ecd\u738b \u2192 \u4e39\u7279\u65af\u8207\u80af\u6069\u3002\u8cfd\u5c3c\u65af\u6bcf 15 \u79d2\u5168\u968a\u56de 5%\u3002\u80af\u6069 HP 20%\u300c\u4f5c\u8b49\u300d\uff1a60 \u79d2\u88e1\u6bcf 10 \u79d2\u4e09\u9053\u5149\u67f1\uff0c\u5404\u6253\u6700\u5927 HP 40%\uff1b\u6700\u5f8c\u5149\u843d\u5728\u80af\u6069\u8eab\u4e0a\u3002',
    stages: [
      { n: '\u516b\u9577\u8001', waves: 2, boss: { n: '\u9577\u8001\u6703\u8b70', re: '\u9577\u8001', hpX: 4, adds: 3, addN: '\u9577\u8001' } },
      { n: '\u56db\u5927\u8ecd\u738b', waves: 2, boss: { n: '\u8ecd\u738b', re: '\u8ecd\u738b|\u5c07\u8ecd', hpX: 5, adds: 3, addN: '\u8ecd\u738b' } },
      { n: '\u51a5\u7687\u8207\u53cd\u738b', waves: 1, boss: { n: '\u53cd\u738b \u80af\u6069', re: '\u80af\u6069|\u53cd\u738b', hpX: 16, final: true, adds: 1, addN: '\u51a5\u7687\u4e39\u7279\u65af', addRe: '\u4e39\u7279\u65af',
        mech: function (run, b, t, M) {
          if (every(M, 'senis', 15, t)) heal(0.05);
          if (!M.wit && b.curHp <= b.hp * 0.2) { M.wit = t + 600; clog(tag('#fde047', '\u4f5c\u8b49') + '\u80af\u6069\u8209\u8d77\u4e86\u624b\u2014\u2014\u88c1\u6c7a\u4e4b\u5149\u8981\u843d\u4e0b\u4e86\uff08\u6490 60 \u79d2\uff09\u3002'); }
          if (M.wit) { if (every(M, 'pillar', 10, t)) { var blk = 0; party().sort(function () { return Math.random() - 0.5; }).slice(0, 3).forEach(function (x) { if (barrier(x) && !blk) { blk = 1; return; } L.boss.hurt(x, mhp(x) * 0.4); }); clog(tag('#fde047', '\u5149\u67f1') + '\u4e09\u9053\u5149\u67f1\u843d\u4e0b\u3002' + (blk ? '<span class="text-sky-300">\uff08\u9b54\u6cd5\u5c4f\u969c\u64cb\u4e0b\u4e86\u4e00\u9053\uff09</span>' : '')); }
            if (t >= M.wit) { clog('<span class="text-amber-200">\u6700\u5f8c\u4e00\u9053\u5149\u843d\u5728\u80af\u6069\u8eab\u4e0a\u3002\u4ed6\u6c92\u6709\u8eb2\u3002</span>'); b.curHp = 0; b._rdForce = true; } }
        }, dmgIn: function (run, b, amt, kind, M) { return M.wit && !b._rdForce ? 0 : amt; } } }
    ],
    reward: function () { return [give('sherine_crystal', rr(40, 80)), Math.random() < 0.3 ? give('afk_asc_shard', rr(2, 4)) : '', give('afk_rd_sand', rr(1, 2)), Math.random() < 0.05 ? give('afk_rd_water', 1) : '']; } });

  def({ id: 'past', n: '\u56de\u5230\u904e\u53bb\u7684\u6642\u5149\u30fb\u88c2\u7e2b', tier: 1, fee: { blood: 1000, items: [['afk_rd_sand', 5]] }, min: 30, needClear: 'treason', meter: true, lore: '\u6642\u9593\u7dda\u7a69\u5b9a\u5ea6 100% \u2192 0% \u5c31\u5931\u6557\u3002\u827e\u723e\u6469\u7926\u5751\uff08\u91d1\u7dda\u6bcf 45 \u79d2\uff0c\u6709\u76f8\u6d88\u8853\u5377\u8ef8\u6703\u81ea\u52d5\u8b93\u5b83\u7e2e\u56de\uff0c\u6c92\u6709\u5c31 \u221225%\uff09\u3001\u7d05\u7345\u738b\u7684\u51ac\u81f3\u591c\uff08\u865f\u89d2\uff1a30 \u79d2\u5168\u968a\u6bcf\u79d2 \u22122%\uff09\u3001\u53cd\u738b\u4e4b\u591c\uff08\u7aba\u8996\u8005\u6bcf 40 \u79d2\u8a60\u5531\uff0c8 \u79d2\u5167\u6253\u6389 3% \u5426\u5247 \u221220%\uff1b\u7b2c 9 \u5206\u9418\u8d77\u50b7\u5bb3 ×2\uff09\u3002\u86c0\u87f2\u3001\u547c\u558a\u8005\u6d3b\u8457\u6bcf\u96bb\u6bcf\u79d2 \u22120.5%\uff0c\u6709\u4eba\u5012\u4e0b \u22125%\u3002',
    stages: [
      { n: '\u827e\u723e\u6469\u7926\u5751', waves: 4, onTick: function (run, t, M) { if (every(M, 'gold', 45, t)) { if (cnt('afk_cancel_scroll') > 0) { take('afk_cancel_scroll', 1); clog('<span class="text-emerald-300">\u91d1\u7dda\u78b0\u5230\u76f8\u6d88\u7684\u5149\uff0c\u7e2e\u4e86\u56de\u53bb\uff08\u7528\u6389\u76f8\u6d88\u8853\u5377\u8ef8 1\uff09\u3002</span>'); } else { run.meter -= 25; clog(tag('#fde047', '\u91d1\u7dda') + '\u91d1\u7dda\u78b0\u5230\u4e86\u963f\u65af\u6cf0\u2014\u2014\u7a69\u5b9a\u5ea6 \u221225%\u3002'); } } },
        boss: { n: '\u641c\u5c0b\u4e4b\u5149', re: '\u5149|\u5929\u4f7f', hp: 1e7 } },
      { n: '\u7d05\u7345\u738b\u7684\u51ac\u81f3\u591c', waves: 3, onTick: function (run, t, M) { if (!M.horn) M.horn = t + 3600; if (t >= M.horn && !M.hornEnd) { M.hornEnd = t + 300; clog(tag('#fde047', '\u865f\u89d2') + '\u8056\u5149\u6eff\u6ea2\uff0c30 \u79d2\u5168\u968a\u6bcf\u79d2 \u22122%\u3002'); } if (M.hornEnd && t < M.hornEnd && t % 10 === 0) allPct(0.02);
          if (every(M, 'shadow', 60, t)) { summonRd(findBase('\u5f71'), 1, { _rd: true, _dimRift: true, _rdShadow: t + 150, n: '\u8d70\u5411\u7a97\u908a\u7684\u5f71\u5b50', noAutoTeleport: true }); clog(tag('#a78bfa', '\u5f71\u5b50') + '\u4e00\u9053\u5f71\u5b50\u5f80\u7a97\u908a\u8d70\u2014\u201415 \u79d2\u5167\u6253\u5012\u7260\uff01'); }
          alive(function (x) { return x._rdShadow && t >= x._rdShadow; }).forEach(function (x) { x.curHp = 0; x._dead = true; run.meter -= 15; clog('<span class="text-red-400">\u5f71\u5b50\u8d70\u5230\u4e86\u7a97\u908a\u2014\u2014\u7a69\u5b9a\u5ea6 \u221215%\u3002</span>'); }); },
        boss: { n: '\u5b88\u9580\u5f71', re: '\u5f71', hp: 1.5e7 } },
      { n: '\u53cd\u738b\u4e4b\u591c', waves: 3, boss: { n: '\u88c2\u75d5\u7684\u7aba\u8996\u8005', re: '\u7aba\u8996|\u773c', hp: 4.5e7, final: true,
        mech: function (run, b, t, M) {
          if (!M.t0) M.t0 = t;
          if (every(M, 'chant', 40, t)) { M.chant = t + 80; M.mark = b.curHp; clog(tag('#a78bfa', '\u8a60\u5531') + '8 \u79d2\u5167\u6253\u6389\u7260 3%\uff01'); }
          if (M.chant && t >= M.chant) { if (M.mark - b.curHp < b.hp * 0.03) { run.meter -= 20; clog('<span class="text-red-400">\u8a60\u5531\u5b8c\u6210\u2014\u2014\u7a69\u5b9a\u5ea6 \u221220%\u3002</span>'); } M.chant = 0; }
          if (every(M, 'disp', 20, t)) { dispel(tag('#93c5fd', '\u9ed1\u591c') + '\u5168\u968a\u7684\u589e\u76ca\u88ab\u62b9\u53bb\uff0c\u76ee\u76f2 5 \u79d2\u3002'); party().forEach(function (x) { status(x, 'blind', 50); }); }
          if (every(M, 'call', 15, t)) summonRd(findBase('\u547c\u558a|\u4ea1\u9748|\u5e7d\u9748'), 2, { _rd: true, _dimRift: true, _rdWorm: true, noAutoTeleport: true });
        }, dmgOut: function (run, b, M) { return M.t0 && tk() - M.t0 > 5400 ? 2 : 1; } } }
    ],
    meterTick: function (run, t) { if (t % 10 === 0) run.meter -= 0.5 * alive(function (x) { return x._rdWorm; }).length; },
    reward: function (r) { return [give('afk_rd_sand', rr(3, 5) + (r.meter >= 80 ? 2 : 0)), Math.random() < 0.2 ? give('afk_rd_water', 1) : '', give('afk_rift_shard', rr(30, 50)), give('afk_dream_crystal', 30)]; } });

  def({ id: 'clock', n: 'A \u6c89\u9ed8\u7684\u9418\u6a13', tier: 1, fee: { blood: 200 }, min: 20, lore: '10 \u5c64\uff0c\u6bcf\u5c64\u6253\u5012\u9418\u64fa\u5b88\u885b\u62ff\u9470\u5319\u4e0a\u6a13\uff1b\u7b2c 5 \u5c64\u93fd\u8755\u7684\u9418\u5320\u3001\u7b2c 10 \u5c64\u505c\u64fa\u4e4b\u4e3b \u514b\u7f85\u8afe\u65af\u5854\uff08\u6bcf 60 \u79d2\u6572\u9418\uff0c\u5168\u968a\u6642\u9593\u505c\u6b62 2 \u79d2\uff09\u3002\u5269\u4e0b\u7684\u6642\u9593\u8d8a\u591a\u5bf6\u7bb1\u8d8a\u597d\uff08>10 \u5206\u3001>5 \u5206\u3001\u5176\u4ed6\uff09\u3002',
    stages: (function () { var a = []; for (var i = 1; i <= 10; i++) a.push({ n: '\u7b2c ' + i + ' \u5c64', waves: 1, per: 3, boss: i === 10 ? { n: '\u505c\u64fa\u4e4b\u4e3b \u514b\u7f85\u8afe\u65af\u5854', re: '\u6642|\u9418|\u5b88\u8b77', hpX: 14, final: true, mech: function (run, b, t, M) {
        if (!M.bell) M.bell = t + 600;
        if (!M.gear && t >= M.bell - 50) { M.gear = 1; M.safe = false; summonRd('afk_rd_base', 1, { _rd: true, _dimRift: true, _rdGear: true, n: '\u767c\u5149\u7684\u9f52\u8f2a', hp: Math.max(1000, Math.floor(b.hp * 0.004)), noAutoTeleport: true }); clog(tag('#fde047', '\u9f52\u8f2a') + '\u767c\u5149\u7684\u9f52\u8f2a\u8f49\u8d77\u4f86\u4e86\u2014\u20145 \u79d2\u5167\u6253\u5012\u5b83\uff0c\u9418\u8072\u5c31\u505c\u4e0d\u4f4f\u4f60\u5011\u3002'); }
        if (t >= M.bell) { M.bell = t + 600; M.gear = 0; alive(function (x) { return x._rdGear; }).forEach(function (x) { x.curHp = 0; x._dead = true; }); if (M.safe) clog('<span class="text-emerald-300">\u9418\u97ff\u4e86\uff0c\u4f46\u9f52\u8f2a\u7684\u5149\u8b77\u4f4f\u4e86\u5168\u968a\u3002</span>'); else { party().forEach(function (x) { status(x, 'stun', 20); }); clog(tag('#93c5fd', '\u6572\u9418') + '\u6642\u9593\u505c\u6b62\u4e86 2 \u79d2\u3002'); } }
      } }
      : { n: i === 5 ? '\u93fd\u8755\u7684\u9418\u5320' : '\u9418\u64fa\u5b88\u885b', re: '\u6a5f\u68b0|\u4eba\u5076|\u5b88\u885b', hpX: i === 5 ? 6 : 2 } }); return a; })(),
    onKill: function (r, m) { if (m._rdGear && r.M) { r.M.safe = true; clog('<span class="text-emerald-300">\u9f52\u8f2a\u7684\u5149\u4eae\u4e86\u8d77\u4f86\u3002</span>'); } },
    reward: function (r) { var left = (r.until - Date.now()) / 60000, g = left > 10 ? 3 : left > 5 ? 2 : 1; return [give('afk_dim_crystal', 20 * g), give('afk_rift_shard', 15 * g), g >= 3 && Math.random() < 0.2 ? give('afk_mio_dim', 1) : '']; } });

  def({ id: 'mirror', n: 'B \u5012\u5f71\u8ff4\u5eca', tier: 1, fee: { blood: 300 }, min: 15, lore: '3 \u500b\u623f\u9593\uff0c\u6575\u4eba\u662f\u4f60\u968a\u4f0d\u7684\u5012\u5f71\uff08\u4f60\u5011\u88c2\u7e2b\u9762\u677f\u7684 70%\uff09\u3002\u6700\u5f8c\u7684\u6620\u7167\u8005 \u7c73\u83c8\uff1a\u5012\u5f71\u6d3b\u8457\u6642\u5979\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%\u3002',
    stages: [1, 2, 3].map(function (i) { return { n: '\u7b2c ' + i + ' \u623f', waves: 0, mirror: true, boss: i === 3 ? { n: '\u6620\u7167\u8005 \u7c73\u83c8', re: '\u93e1|\u6620', hpX: 12, final: true, mirrorAdds: true,
      mech: function (run, b, t, M) { if (!every(M, 'swap', 25, t)) return; var ms = alive(function (x) { return x._rdMirror; }); if (!ms.length) return; var m = ms[Math.floor(Math.random() * ms.length)], x = m._rdOf === 'p' ? P() : (P().allies || [])[m._rdOf]; if (!x || hpOf(x) <= 0) return; var rx = hpOf(x) / mhp(x), rm = m.curHp / m.hp; setHp(x, Math.max(1, Math.floor(mhp(x) * rm))); m.curHp = Math.max(1, Math.floor(m.hp * rx)); clog(tag('#c4b5fd', '\u6620\u7167') + who(x) + '\u548c\u81ea\u5df1\u7684\u5012\u5f71\u4ea4\u63db\u4e86\u4f4d\u7f6e\uff08HP \u6bd4\u4f8b\u5c0d\u8abf\uff09\u3002'); },
      dmgIn: function (run, b, amt) { return alive(function (x) { return x._rdMirror; }).length ? amt * 0.5 : amt; } } : null }; }),
    reward: function () { return [give('afk_rd_mirror', 1), give('afk_dim_crystal', 30)]; } });

  def({ id: 'dragons', n: '\u56db\u9f8d\u526f\u672c\u30fb\u88c2\u7e2b', tier: 2, fee: { blood: 500 }, min: 40, pick: [['\u5b89\u5854\u745e\u65af', '\u5b89\u5854\u745e\u65af'], ['\u6cd5\u5229\u6602', '\u6cd5\u5229\u6602'], ['\u6797\u5fb7\u62dc\u723e', '\u6797\u5fb7\u62dc\u723e'], ['\u5df4\u62c9\u5361\u65af', '\u5df4\u62c9\u5361\u65af']], onTick: null, lore: '\u6bcf\u5ea7\u9f8d\u6bcf\u5929 1 \u6b21\u3002\u623f\u9593\u6bcf\u79d2\u9020\u6210\u7269\u7406 1,000\u3001\u771f\u5be6 1,000\u3001\u9b54\u6cd5 1,000\u3001\u8a72\u9f8d\u5c6c\u6027 1,000\uff08\u5404\u81ea\u7167\u6e1b\u50b7\u3001\u9b54\u9632\u3001\u5c6c\u6027\u6297\u6027\u7b97\uff09\u8207\u6700\u5927 HP 1%\u3002\u5730\u9f8d\u5de2\u7a74\u524d\u6bb5\u53ca\u6df1\u8655\u7684\u5165\u53e3\u516b\u683c\u5167\u5b89\u5168\uff0c\u738b\u623f\u5167\u9808\u5728\u5b89\u5854\u745e\u65af\u65bd\u6cd5\u7bc4\u570d\u53ca\u5c04\u7dda\u5167\u624d\u53d7\u50b7\u3002\u9f8d\u4e4b\u8b77\u7532\u6bcf 40 \u79d2 10 \u79d2\uff0c\u6bcf\u4e00\u4e0b\u5148\u6263 5,000\uff1b\u6bcf 4 \u5206\u9418\u6c92\u6253\u5012\u300c\u9f8d\u6012\u300d\u50b7\u5bb3 +20%\u3002',
    stages: [
      { n: '\u5de2\u7a74\u524d\u6bb5', waves: 3, onTick: function (run, t) { if (t % 10 === 0) roomDmg(run); } },
      { n: '\u5de2\u7a74\u6df1\u8655', waves: 2, onTick: function (run, t) { if (t % 10 === 0 && !bossOf()) roomDmg(run); }, boss: { n: '', re: '', hpX: 30, final: true, dragon: true,
        mech: function (run, b, t, M) { if (t % 10 === 0) roomDmg(run); if (every(M, 'armor', 40, t)) { M.armor = t + 100; clog(tag('#fb923c', '\u9f8d\u4e4b\u8b77\u7532') + '10 \u79d2\u5167\u6bcf\u4e00\u4e0b\u5148\u6263 5,000\u3002'); } if (every(M, 'fury', 240, t) && !(W.__afkDimRelic && W.__afkDimRelic.noFury())) { M.fury = (M.fury || 0) + 1; clog(tag('#f87171', '\u9f8d\u6012') + '\u50b7\u5bb3 +' + (M.fury * 20) + '%'); } },
        dmgIn: function (run, b, amt, kind, M) { return (M.armor || 0) > tk() && !(W.__afkDimRelic && W.__afkDimRelic.ignoreArmor()) ? Math.max(0, amt - 5000) : amt; }, dmgOut: function (run, b, M) { return 1 + 0.2 * (M.fury || 0); } } }
    ],
    reward: function () { return [give('afk_rd_scale', rr(3, 5)), Math.random() < 0.02 ? give('afk_abyss_key', 1) : '', give('afk_rift_shard', 50)]; } });

  def({ id: 'mine', n: 'C \u71c3\u71fc\u7926\u5751', tier: 2, fee: { blood: 500 }, min: 11, lore: '\u4fdd\u8b77\u88c2\u7e2b\u947d\u6a5f\uff0c\u602a\u7269\u5171 20 \u6ce2\uff1a\u6700\u6162\u6bcf 30 \u79d2\u4e00\u6ce2\uff0c\u6e05\u5b8c\u4e00\u6ce2\u4e0b\u4e00\u6ce2\u99ac\u4e0a\u4f86\u300220 \u6ce2\u5168\u90e8\u6253\u5b8c\u6216\u6490\u6eff 10 \u5206\u9418\u5c31\u904e\u95dc\uff1b\u947d\u6a5f HP \u6b78\u96f6\u5c31\u5931\u6557\uff1b\u7b2c 10\u300120 \u6ce2\u7194\u5ca9\u6316\u6398\u8005 \u535a\u683c\u6703\u76f4\u63a5\u6253\u947d\u6a5f\u3002\u6bcf\u6253\u5b8c 2 \u6ce2\uff08\u6216\u6bcf\u6490 1 \u5206\u9418\uff09\u7522\u51fa 1 \u500b\u71be\u71fc\u539f\u77f3\uff0c\u6700\u591a 10 \u500b\u3002',
    stages: [{ n: '\u947d\u6a5f', timed: 600, spawnEvery: 30, per: 3, waveBoss: { 10: 1, 20: 1 }, boss: { n: '\u7194\u5ca9\u6316\u6398\u8005 \u535a\u683c', re: '\u6316\u6398|\u7926|\u5ca9', hpX: 6 } }],
    onStart: function (r) { r.drill = 100; r.ore = 0; },
    drillTick: function (r, t) { if (t % 10) return; var n = alive().length, bo = alive(function (x) { return x._rdBoss; }).length; r.drill -= n * 0.08 + bo * 1; if (t % 600 === 0 && t > r.t0) r.ore++; if (r.drill <= 0) fail('\u88c2\u7e2b\u947d\u6a5f\u88ab\u6253\u58de\u4e86\u3002'); },
    reward: function (r) { return [give('afk_rd_ember', Math.max(1, Math.min(10, Math.max(r.ore, Math.floor((r.wave || 0) / 2))))), give('afk_dim_crystal', 30)]; } });   

  def({ id: 'ship', n: 'D \u6f02\u6d41\u7684\u5893\u8239', tier: 2, fee: { blood: 500 }, min: 25, lore: '\u4e09\u8258\u8239\u4f9d\u5e8f\u767b\u8239\uff0c\u6bcf\u8258\u8239\u6709\u8239\u9577\u3002\u6700\u5f8c\u7684\u6df1\u6df5\u7684\u5927\u738b\u70cf\u8cca\uff1a8 \u689d\u89f8\u624b\u5168\u90e8\u6253\u65b7\u524d\u672c\u9ad4\u4e0d\u53d7\u50b7\uff1b\u6bcf 30 \u79d2\u58a8\u6f6e\uff0c\u5168\u968a\u547d\u4e2d \u221250% 5 \u79d2\uff08\u76ee\u76f2\uff09\u3002',
    stages: [
      { n: '\u7b2c\u4e00\u8258\u8239', waves: 2, pool: ['zone_04', 'zone_05'], boss: { n: '\u4ea1\u9748\u8239\u9577', re: '\u8239\u9577|\u6d77\u8cca', hpX: 5 } },
      { n: '\u7b2c\u4e8c\u8258\u8239', waves: 2, pool: ['zone_04', 'zone_05'], boss: { n: '\u6eba\u6b7b\u7684\u8239\u9577', re: '\u8239\u9577|\u6d77\u8cca', hpX: 6 } },
      { n: '\u8239\u5e95\u7684\u5de2', waves: 1, boss: { n: '\u6df1\u6df5\u7684\u5927\u738b\u70cf\u8cca', re: '^\u5927\u738b\u70cf\u8cca$',     hpX: 20, final: true, adds: 4, addN: '\u89f8\u624b', tentacles: 8,
        mech: function (run, b, t, M) { if (M.cut == null) M.cut = 0; if (every(M, 'ink', 30, t)) { party().forEach(function (x) { status(x, 'blind', 50); }); clog(tag('#64748b', '\u58a8\u6f6e') + '\u5168\u968a\u547d\u4e2d \u221250%\uff085 \u79d2\uff09\u3002'); } if (M.cut < 8 && !alive(function (x) { return x._rdAdd; }).length) { summonRd(findBase('\u89f8\u624b|\u70cf\u8cca|\u7ae0\u9b5a'), Math.min(4, 8 - M.cut), { _rd: true, _dimRift: true, _rdAdd: true, _rdTent: true, n: '\u89f8\u624b', noAutoTeleport: true }); } },
        dmgIn: function (run, b, amt, kind, M) { return (M.cut || 0) < 8 ? 0 : amt; } } }
    ],
    onKill: function (r, m) { if (m._rdTent && r.M) { r.M.cut = (r.M.cut || 0) + 1; clog('<span class="text-sky-300">\u6253\u65b7\u4e86\u7b2c ' + r.M.cut + '\uff0f8 \u689d\u89f8\u624b\u3002</span>'); } },
    reward: function () { return [give('afk_rd_ink', rr(2, 4)), Math.random() < 0.3 ? give('afk_rd_neptune', 1) : '', give('afk_dim_crystal', 30)]; } });

  var ANA = [6e7, 8e7, 1e8, 1.3e8, 1.6e8];
  def({ id: 'anakin', n: '\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1', tier: 3, fee: { blood: 500, items: [['afk_rd_feather', 10]] }, min: 12, pick: [['1', '\u7b2c 1 \u5f62\u614b \u865f\u89d2'], ['2', '\u7b2c 2 \u5f62\u614b \u795e\u8aed'], ['3', '\u7b2c 3 \u5f62\u614b \u5149\u7ffc'], ['4', '\u7b2c 4 \u5f62\u614b \u5929\u68af'], ['5', '\u7b2c 5 \u5f62\u614b \u6c89\u9ed8']], pickChain: true,
    lore: '\u50b2\u6162\u4e4b\u5854\u9802\u300c\u65b7\u88c2\u7684\u5929\u68af\u300d\u3002\u6bcf\u5f62\u614b\u6bcf\u5929 1 \u6b21\uff0c\u8981\u5148\u6253\u5012\u524d\u4e00\u5f62\u614b\u3002\u6bcf 20 \u79d2\u300c\u64cb\u300d6 \u79d2\uff08\u53d7\u50b7 \u221280%\uff09\u3002\u865f\u89d2\uff1a\u6bcf 30 \u79d2\u5168\u968a\u6c89\u9ed8 3 \u79d2\u3002\u795e\u8aed\uff1a\u6bcf 20 \u79d2\u5149\u7fbd\u96e8 3 \u4eba\u5404 15%\u3002\u5149\u7ffc\uff1aHP 70%\uff0f40% \u98db\u8d77 10 \u79d2\u3002\u5929\u68af\uff1a\u6bcf 60 \u79d2 3 \u540d\u5929\u68af\u5b88\u885b\uff0c\u6d3b\u8457\u6642\u4ed6\u53d7\u50b7 \u221250%\u3002\u6c89\u9ed8\uff1aHP 30% \u505c\u624b 30 \u79d2\uff0c30 \u79d2\u5167\u6253\u6389 10%\uff0c\u4e0d\u7136\u5168\u968a\u65ac\u6bba\u3002',
    stages: [{ n: '\u65b7\u88c2\u7684\u5929\u68af', waves: 0, boss: { n: '\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1', re: '\u5929\u4f7f|\u963f\u7d0d\u91d1', hpAbs: function (r) { return ANA[(+r.pick || 1) - 1]; }, final: true,
      mech: function (run, b, t, M) {
        var f = +run.pick || 1, cd = f === 5 ? 0.6 : 1;
        if (M.artF !== f) { M.artF = f; anakinArt(f); }
        if (every(M, 'block', 20, t)) { M.block = t + 60; clog(tag('#fde047', '\u64cb') + '6 \u79d2\u5167\u53d7\u50b7 \u221280%\u3002'); }
        if ((f === 1 || f === 5) && every(M, 'sil', 30 * cd, t)) { party().forEach(function (x) { status(x, 'silence', 30); }); dispel(tag('#93c5fd', '\u865f\u89d2') + '\u5168\u968a\u6c89\u9ed8 3 \u79d2\uff0c\u589e\u76ca\u5168\u90e8\u6d88\u5931\u3002'); }
        if ((f === 2 || f === 5) && every(M, 'rain', 20 * cd, t)) { party().sort(function () { return Math.random() - 0.5; }).slice(0, 3).forEach(function (x) { L.boss.hurt(x, mhp(x) * 0.15); }); clog(tag('#fde047', '\u5149\u7fbd\u96e8') + '\u4e09\u500b\u4eba\u88ab\u5149\u7fbd\u6253\u4e2d\u3002'); }
        if (f === 3 || f === 5) [0.7, 0.4].forEach(function (th) { if (!M['fly' + th] && b.curHp <= b.hp * th) { M['fly' + th] = 1; M.fly = t + 100; clog(tag('#fde047', '\u5149\u7ffc') + '\u963f\u7d0d\u91d1\u98db\u4e86\u8d77\u4f86\uff0c10 \u79d2\u6253\u4e0d\u5230\u3002'); } });
        if ((f === 4 || f === 5) && every(M, 'guard', 60 * cd, t)) { summonRd(findBase('\u5929\u4f7f|\u5b88\u885b'), 3, { _rd: true, _dimRift: true, _rdAdd: true, n: '\u5929\u68af\u5b88\u885b', noAutoTeleport: true }); clog(tag('#fde047', '\u5929\u68af') + '\u4e09\u540d\u5929\u68af\u5b88\u885b\u964d\u4e0b\u3002'); }
        if (f === 5 && !M.stop && b.curHp <= b.hp * 0.3) { M.stop = t + 300; M.mark = b.curHp; clog(tag('#f87171', '\u6c89\u9ed8') + '\u963f\u7d0d\u91d1\u505c\u624b\u4e86\u2014\u201430 \u79d2\u5167\u6253\u6389\u4ed6 10%\uff01'); }
        if (M.stop && t >= M.stop) { if (M.mark - b.curHp < b.hp * 0.1) execute(0.6, 0.7, tag('#f87171', '\u65ac\u6bba') + 'HP \u4f4e\u65bc 60% \u7684\u4eba\u5269 1\u3002'); M.stop = 0; M.stopDone = 1; }
      },
      dmgIn: function (run, b, amt, kind, M) { var t = tk(); if ((M.fly || 0) > t) return 0; if ((M.block || 0) > t) amt *= 0.2; if (alive(function (x) { return x._rdAdd; }).length) amt *= 0.5; return amt; } } }],
    reward: function (r) { var f = +r.pick || 1, a = [give('afk_rd_feather', rr(10, 20)), give('afk_rift_shard', rr(50, 100)), Math.random() < 0.05 ? give('afk_rd_pick', 1) : '']; if (f >= 3 && f <= 4 && Math.random() < 0.2) a.push(give('afk_rd_echo', 1)); if (f === 5) { a.push(give('afk_rd_echo', rr(1, 2))); var s = store(); if (!s.horn) { s.horn = Date.now(); a.push(give('afk_anakin_horn', 1)); } } return a; } });

  def({ id: 'altar', n: 'E \u661f\u589c\u7684\u796d\u58c7', tier: 3, per: 'week', fee: { blood: 1000 }, min: 30, lore: '\u6bcf\u9031 1 \u6b21\u3002\u56db\u5ea7\u589c\u661f\u5404\u81ea\u514d\u75ab\u4e00\u7a2e\u50b7\u5bb3\uff08\u8fd1\u3001\u9060\u3001\u9b54\uff0c\u6700\u5f8c\u4e00\u5ea7\u53ea\u5403\u771f\u5be6\u4ee5\u5916\u7684\u5168\u90e8\uff09\uff1b\u661f\u8755\u8005 \u827e\u65af\u5d14\u4e9e\u6bcf 45 \u79d2\u661f\u7dda\uff08\u5169\u500b\u4eba\u5404\u53d7\u5230\u6700\u5927 HP 50%\uff09\uff1bHP 20% \u72c2\u66b4\u9695\u77f3\u96e8\uff0c\u7ad9\u5728\u589c\u661f\u6b98\u9ab8\u88e1\u6e1b\u50b7 70%\u3002',
    stages: [
      { n: '\u589c\u661f', waves: 0, boss: { n: '\u589c\u661f', re: '\u661f|\u77f3\u50cf', hpX: 6, adds: 3, addN: '\u589c\u661f', stars: true, dmgIn: function (run, b, amt, kind) { return amt; } } },
      { n: '\u661f\u8755\u8005', waves: 0, boss: { n: '\u661f\u8755\u8005 \u827e\u65af\u5d14\u4e9e', re: '\u661f|\u5973\u795e|\u5929\u4f7f', hpX: 40, final: true,
        mech: function (run, b, t, M) { if (every(M, 'line', 45, t)) { var two = party().sort(function () { return Math.random() - 0.5; }).slice(0, 2); if (two.length === 2) { var k = front(two[0]) && front(two[1]) ? 0.5 : (front(two[0]) || front(two[1])) ? 0.1 : 0; if (k) two.forEach(function (x) { L.boss.hurt(x, mhp(x) * k); }); clog(tag('#a78bfa', '\u661f\u7dda') + who(two[0]) + '\u548c' + who(two[1]) + '\u88ab\u661f\u7dda\u9023\u4f4f' + (k === 0.5 ? '\u2014\u2014\u5169\u500b\u4eba\u90fd\u7ad9\u5728\u524d\u6392\uff0c\u592a\u8fd1\u4e86\uff0c\u5404\u53d7\u5230\u6700\u5927 HP 50%\u3002' : k ? '\u2014\u2014\u4e00\u524d\u4e00\u5f8c\uff0c\u5404\u53d7\u5230\u6700\u5927 HP 10%\u3002' : '\u2014\u2014\u5169\u500b\u4eba\u90fd\u5728\u5f8c\u6392\uff0c\u8ddd\u96e2\u5920\u9060\u3002')); } } if (b.curHp <= b.hp * 0.2 && every(M, 'meteor', 3, t)) allPct(0.1 * 0.3); } } }
    ],
    reward: function () { return [give('afk_rd_eclipse', rr(1, 2)), give('afk_mio_dim', 1), give('afk_dim_crystal', 100)]; } });

  def({ id: 'seal', n: '\u5c01\u5370\u6230\u300c\u88c2\u7e2b\u4e4b\u4e2d\u300d', tier: 3, per: 'week', fee: { blood: 1500, items: [['afk_abyss_key', 1]] }, min: 30, needClear: 'anakin5', lore: '\u6bcf\u9031 1 \u6b21\uff0c\u4e09\u6bb5\u3002\u88ab\u947f\u7a7f\u7684\u5929\u7a7a\uff08\u589c\u843d\u7684\u5929\u4f7f\uff09\u2192 \u88c2\u7e2b\u4e4b\u4e2d\uff08\u7b2c\u4e00\u4e16\u3001\u7b2c\u4e8c\u4e16\u7684\u4f60\uff1b\u76e3\u8996\u4e4b\u773c\u6bcf 10 \u79d2\u88c1\u6c7a\u4e4b\u5149\uff1aHP \u4f4e\u65bc 50% \u5269 1\uff0c1 \u79d2\u5167\u88dc\u56de 60%\uff1b\u4f60\u672c\u4eba\u4e0d\u5403\uff09\u2192 \u5c01\u5370\uff08\u6bb7\u6d77\u85a9\uff1a\u6bcf 45 \u79d2\u5438\u8d70\u589e\u76ca\u3001\u56de 1%\uff1bHP 75\uff0f50\uff0f25% \u7e2b\u5408 3 \u500b\u7e2b\u53e3\uff0c20 \u79d2\u5167\u6253\u6389\uff0c\u6c92\u6253\u6389\u6bcf\u500b\u56de 5%\uff1bHP 10% \u5149\u6838 30 \u79d2\u5167\u6253\u6389\uff1d\u5c01\u5370\u6210\u529f\uff0c\u4e0d\u7136\u56de\u5230 15%\uff09\u3002',
    stages: [
      { n: '\u88ab\u947f\u7a7f\u7684\u5929\u7a7a', waves: 6, pool: ['pride_91_100'], onTick: function (run, t, M) { if (!every(M, 'fall', 10, t)) return; var ks = DRAGONS.filter(function (d) { return run.dragons[d[0]] > 0; }); if (!ks.length) return; var d = ks[Math.floor(Math.random() * ks.length)]; run.dragons[d[0]] -= rr(12, 25); if (run.dragons[d[0]] <= 0) clog('<span class="text-red-400">' + d[1] + ' \u88ab\u589c\u843d\u7684\u5929\u4f7f\u58d3\u57ae\u4e86\u2014\u2014\u5931\u53bb\u300c' + d[2] + '\u300d\u3002</span>'); } },
      { n: '\u88c2\u7e2b\u4e4b\u4e2d', waves: 0, boss: { n: '\u7b2c\u4e8c\u4e16\u7684\u4f60', re: '\u9a0e\u58eb|\u6230\u58eb', hpX: 16, adds: 1, addN: '\u7b2c\u4e00\u4e16\u7684\u4f60', mech: function (run, b, t, M) {
        if (every(M, 'eyes', 20, t)) summonRd(findBase('\u773c'), 2, { _rd: true, _dimRift: true, _rdAdd: true, _rdEye: true, n: '\u76e3\u8996\u4e4b\u773c', noAutoTeleport: true });
        if (every(M, 'eye', 10, t) && alive(function (x) { return x._rdEye; }).length) { party().forEach(function (x) { if (x !== P()) judge(x, 0.6); }); clog(tag('#fde047', '\u88c1\u6c7a\u4e4b\u5149') + '\u76e3\u8996\u4e4b\u773c\u7684\u5149\u843d\u4e0b\uff08\u6b7b\u4ea1\u662f\u4e0d\u6703\u88ab\u88c1\u6c7a\u7684\u2014\u2014\u4f60\u672c\u4eba\u4e0d\u53d7\u5f71\u97ff\uff09\u3002'); }
      } } },
      { n: '\u5c01\u5370', waves: 0, boss: { n: '\u6bb7\u6d77\u85a9', re: '\u6bb7\u6d77\u85a9|\u5973\u795e', hp: 6e8, final: true,
        mech: function (run, b, t, M) {
          if (every(M, 'need', 45, t)) { b.curHp = Math.min(b.hp, b.curHp + Math.floor(b.hp * 0.01)); dispel(tag('#fde047', '\u6211\u9700\u8981') + '\u6bb7\u6d77\u85a9\u5438\u8d70\u4e86\u5168\u968a\u7684\u589e\u76ca\uff0c\u56de\u5fa9 1%\u3002'); }
          [0.75, 0.5, 0.25].forEach(function (th) { if (!M['st' + th] && b.curHp <= b.hp * th) { M['st' + th] = 1; M.stitch = t + 200; summonRd('afk_rd_base', 3, { _rd: true, _dimRift: true, _rdAdd: true, _rdStitch: true, n: '\u7e2b\u53e3', hp: Math.floor(b.hp * 0.02), noAutoTeleport: true }); clog(tag('#a78bfa', '\u7e2b\u5408') + '3 \u500b\u7e2b\u53e3\u51fa\u73fe\u4e86\u2014\u201420 \u79d2\u5167\u6253\u6389\uff01'); } });
          if (M.stitch && t >= M.stitch) { var left = alive(function (x) { return x._rdStitch; }); left.forEach(function (x) { x.curHp = 0; x._dead = true; }); if (left.length) { b.curHp = Math.min(b.hp, b.curHp + Math.floor(b.hp * 0.05 * left.length)); clog('<span class="text-red-400">\u6c92\u6253\u6389\u7684\u7e2b\u53e3\u8b93\u5979\u56de\u5fa9\u4e86 ' + (5 * left.length) + '%\u3002</span>'); } M.stitch = 0; }
          if (!M.core && b.curHp <= b.hp * 0.1) { M.core = t + 300; summonRd('afk_rd_base', 1, { _rd: true, _dimRift: true, _rdAdd: true, _rdCore: true, n: '\u6700\u65e9\u7684\u90a3\u4e00\u9ede\u5149', hp: Math.floor(b.hp * 0.03), noAutoTeleport: true }); clog(tag('#fde047', '\u5149\u6838') + '30 \u79d2\u5167\u6253\u6389\u300c\u6700\u65e9\u7684\u90a3\u4e00\u9ede\u5149\u300d\uff01'); }
          if (M.core && t >= M.core) { if (alive(function (x) { return x._rdCore; }).length) { alive(function (x) { return x._rdCore; }).forEach(function (x) { x.curHp = 0; x._dead = true; }); b.curHp = Math.floor(b.hp * 0.15); M.core = 0; clog('<span class="text-red-400">\u5149\u6838\u6c92\u88ab\u6253\u6389\u2014\u2014\u6bb7\u6d77\u85a9\u56de\u5230 15%\u3002</span>'); } }
        },
        dmgIn: function (run, b, amt, kind, M) {   
          if (!M.core) return amt;
          var c = alive(function (x) { return x._rdCore; })[0];
          if (c && amt > 0) { c.curHp -= amt; if (c.curHp <= 0) { c.curHp = 0; try { killMob(mapState.mobs.indexOf(c)); } catch (e) {} } }
          return 0; } } }
    ],
    onStart: function (r) { r.dragons = { ant: 100, fa: 100, val: 100, lin: 100 }; r.mirBuff = 0; clog('<span class="text-amber-200">\u56db\u9f8d\u5b88\u4f4f\u4e86\u56db\u89d2\uff1a' + DRAGONS.map(function (d) { return d[1] + '\uff08' + d[2] + '\uff09'; }).join('\u3001') + '\u3002</span>'); },
    onKill: function (r, m) { if (r.si === 1 && (m._rdBoss || (m._rdAdd && !m._rdEye))) { r.mirBuff += 0.1; clog('<span class="text-emerald-300">\u6536\u56de\u4e86' + esc(m.n) + '\u2014\u2014\u5168\u968a\u9020\u6210\u7684\u50b7\u5bb3 +' + Math.round(r.mirBuff * 100) + '%\u3002</span>'); } if (m._rdCore) { var b = bossOf(); if (b) { b.curHp = 0; b._rdForce = true; clog('<span class="text-yellow-200 font-bold">\u6700\u65e9\u7684\u90a3\u4e00\u9ede\u5149\u7184\u6ec5\u4e86\u3002\u5929\u7a7a\u88ab\u7e2b\u4e0a\u4e86\u3002</span>'); } } },
    reward: function (r) { var s = store(), a = []; if (!s.sealFirst) { s.sealFirst = Date.now(); a.push(give('afk_rd_remnant', 1), give('afk_rd_thread', 10)); a.push('\u7a31\u865f\u300c\u4ee3\u7406\u4e4b\u4eba\u300d'); try { var dr = DR.rec(P()); dr.agent = true; } catch (e) {} } a.push(give('afk_rd_thread', rr(3, 5)), Math.random() < 0.1 ? give('afk_rd_remnant', 1) : '', give('afk_rift_shard', 200)); return a; } });

  def({ id: 'endless', n: '\u7121\u76e1\u7684\u88c2\u7e2b', tier: 3, fee: { blood: 500, items: [['afk_star_core', 15], ['afk_rift_shard', 50]] }, min: 0, needClear: 'seal', endless: true, lore: '\u6c92\u6709\u6642\u9593\u4e0a\u9650\uff0c\u6bcf 5 \u5206\u9418\u4e00\u5c64\uff0c\u6bcf\u5c64\u6700\u5f8c\u4e00\u96bb\u982d\u76ee\u3002\u602a\u7269 HP\u3001\u50b7\u5bb3 ×\uff081\uff0b0.15×\u5c64\u6578\uff09\u3002\u4fb5\u8755\u6c92\u6709\u4e0a\u9650\u3001\u4e5f\u6c92\u6709\u6700\u4f4e\u4fdd\u7559\uff1aAC\u3001\u9b54\u9632\u3001\u6297\u6027\u6703\u4e00\u76f4\u88ab\u6263\u4e0b\u53bb\u3002\u9762\u677f\u518d\u58d3 25%\uff08\u53d6\u56de\u6eff\u7684 90% \u9032\u4f86\u5269 65%\uff09\uff1b\u4fb5\u8755\u6263\u8840\u3001\u5149\u8755\u758a\u5c64\u3001\u738b\u7684\u50b7\u5bb3\u90fd ×2\u3002\u4f60\u5012\u4e0b\u6216\u81ea\u5df1\u64a4\u96e2\u5c31\u7d50\u675f\uff0c\u8a18\u6700\u9ad8\u5c64\u6578\u3002\u6bcf\u5c64\u982d\u76ee\u788e\u5149 10\uff0b\u5c64\u6578\uff1b\u7b2c 5 \u5c64\u8d77\u6bcf\u5c64 5% \u5929\u7a7a\u7684\u7e2b\u7dda\uff1b\u7b2c 10 \u5c64\u8d77\u6bcf\u96bb\u982d\u76ee 0.5% \u6bb7\u6d77\u85a9\u7684\u6b98\u5149\u3002',
    stages: [], reward: function (r) { var s = store(); s.best = Math.max(s.best || 0, r.floor || 0); return ['\u6700\u9ad8\u5230\u7b2c ' + (r.floor || 0) + ' \u5c64\uff08\u7d00\u9304 ' + s.best + '\uff09']; } });
  def({ id: 'doom', n: '\u5c60\u9f8d\u8005\u7684\u528d\u585a', npc: 'doom', tier: 0, noRift: true, fee: {}, min: 15, lore: '\u53ea\u6709\u4fee\u7fd2\u300c\u7d55\u671b\u5c60\u9f8d\u8005\u300d\u7684\u9f8d\u9a0e\u58eb\u80fd\u9032\u5165\uff08\u4e00\u8f49\u5f8c\u3001\u5e2d\u7433\u5922\u57df\u93e1\uff09\u3002\u4e09\u6bb5\uff1a\u528d\u585a\u7684\u4ea1\u8005 \u2192 \u65b7\u528d\u7684\u9f8d\u9a0e\u58eb \u2192 \u63e1\u528d\u7684\u56de\u61b6\u3002\u6700\u5f8c\u7684\u982d\u76ee\u6bcf 15 \u79d2\u300c\u9f8d\u4e4b\u5486\u54ee\u300d\u5168\u968a\u53d7\u5230\u6700\u5927 HP 10%\uff1bHP 50% \u53ec\u559a\u5169\u628a\u300c\u4e0d\u80af\u653e\u4e0b\u7684\u528d\u300d\uff0c\u528d\u9084\u5728\u6642\u4ed6\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%\u3002\u901a\u95dc\u5f8c\u5c31\u80fd\u5728\u7d55\u671b\u5c60\u9f8d\u8005\u4e0b\u62ff\u8d77\u6b66\u5668\uff08\u62ff\u8457\u6b66\u5668\u6642\u4e00\u822c\u653b\u64ca\u7684\u500d\u7387\u5f9e ×10 \u8b8a ×5\uff09\u3002',
    stages: [
      { n: '\u528d\u585a\u7684\u4ea1\u8005', waves: 3, pool: ['dragon_valley'] },
      { n: '\u65b7\u528d\u7684\u9f8d\u9a0e\u58eb', waves: 2, pool: ['dragon_valley'], boss: { n: '\u65b7\u528d\u7684\u9f8d\u9a0e\u58eb', re: '\u9f8d\u9a0e\u58eb|\u9a0e\u58eb', hpX: 6 } },
      { n: '\u63e1\u528d\u7684\u56de\u61b6', waves: 0, boss: { n: '\u63e1\u528d\u7684\u56de\u61b6', re: '\u9f8d\u9a0e\u58eb|\u9a0e\u58eb', hpX: 14, final: true,
        mech: function (run, b, t, M) { if (every(M, 'roar', 15, t)) allPct(0.1, tag('#f87171', '\u9f8d\u4e4b\u5486\u54ee') + '\u5168\u968a\u53d7\u5230\u6700\u5927 HP 10%\u3002'); if (!M.sw && b.curHp <= b.hp * 0.5) { M.sw = 1; summonRd(findBase('\u528d|\u9a0e\u58eb'), 2, { _rd: true, _rdAdd: true, n: '\u4e0d\u80af\u653e\u4e0b\u7684\u528d', noAutoTeleport: true }); clog(tag('#fde047', '\u528d') + '\u5169\u628a\u528d\u5f9e\u585a\u88e1\u7ad9\u4e86\u8d77\u4f86\u3002'); } },
        dmgIn: function (run, b, amt) { return alive(function (x) { return x._rdAdd; }).length ? amt * 0.5 : amt; } } }
    ],
    reward: function () { var p = P(), a = []; if (!p.afkDoomWield) { p.afkDoomWield = Date.now(); a.push('\u300c\u63e1\u528d\u300d\uff1a\u7d55\u671b\u5c60\u9f8d\u8005\u4e5f\u80fd\u88dd\u5099\u6b66\u5668\u4e86'); } a.push(give('afk_dream_crystal', 50)); return a; } });
  
  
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
    clog('<span class="font-bold" style="color:#c4b5fd;">\u3010' + esc(b.n) + '\u3011</span>\u65bd\u653e\u300c' + esc(k.n) + '\u300d\uff0c\u4f60\u53d7\u5230 ' + Math.floor(dmg).toLocaleString() + ' \u9ede\u50b7\u5bb3\u3002', 'enemy');
  };
  var tbWave = function (lv) {   
    var p = P(), list = GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed; }).slice(0, 4), slots = [0, 1, 3, 4];
    run.wave++;
    if (!list.length) { nextStage(); run.pending = true; return; }
    list.forEach(function (x, i) {
      var m = place(slots[i], findBase('\u9a0e\u58eb|\u6230\u58eb'), lv, 1, { _rdMirror: true, _rdTb: true, n: '\u904e\u53bb\u7684' + (x._allyName || x.name || '\u50ad\u5175'), boss: false }, 1000);
      if (m) tbCopy(m, x, TB.hpAlly);
    });
  };
  def({ id: 'timeback', n: '\u6642\u5149\u526f\u672c', npc: 'petra', tier: 0, noRift: true, anyWorld: true, town: 'town_petra', fee: { items: [['afk_time_mirror', 5]] }, min: TB.min, limit: 99999,
    pick: [['solo', '\u500b\u4eba'], ['team', '\u968a\u4f0d']],
    lore: '\u56de\u5230\u904e\u53bb\uff0c\u6253\u81ea\u5df1\u7684\u968a\u4f0d\u6216\u81ea\u5df1\u4e00\u500b\u4eba\u3002\u904e\u53bb\u7684\u4f60\u5011\u662f\u73fe\u5728\u6578\u503c\u7684 1.2 \u500d\u3002\u500b\u4eba\uff1a\u50ad\u5175\u4e0d\u8ddf\uff08\u7d50\u675f\u5f8c\u56de\u5230\u968a\u4f0d\uff09\uff1b\u968a\u4f0d\uff1a\u5148\u6253\u50ad\u5175\u7684\u5012\u5f71\uff0c\u518d\u6253\u4f60\u81ea\u5df1\u7684\u5012\u5f71\u3002',
    onStart: function (r) { var p = P(); if (r.pick === 'solo' && (p.allies || []).length) { p.afkTbStash = p.allies; p.allies = []; try { renderSquadPanel(); } catch (e) {} } },
    stages: [
      { n: '\u904e\u53bb\u7684\u540c\u4f34', waves: 1, tb: true },
      { n: '\u904e\u53bb\u7684\u4f60', waves: 0, boss: { n: '\u904e\u53bb\u7684\u4f60', re: '\u9a0e\u58eb|\u6230\u58eb', hpX: 1, final: true,
        hpAbs: function () { var p = P(); return (Number(p.mhp) || 1000) * TB.k * TB.hpSelf; },
        mech: function (run, b, t, M) { if (!M.cp) { M.cp = 1; var hp = b.hp; tbCopy(b, P(), TB.hpSelf); b.hp = b.curHp = hp; b.n = '\u904e\u53bb\u7684\u4f60'; } reflCast(run, b, t, M); } } }
    ],
    reward: function (r) {
      var D2 = TB.drop[r.pick === 'team' ? 'team' : 'solo'], a = [];
      if (Math.random() < D2.s1) a.push(give('afk_rune_dim', 1)); if (Math.random() < D2.s2) a.push(give('afk_rune_dim2', 1)); if (Math.random() < D2.s3) a.push(give('afk_rune_dim3', 1));
      return a;
    } });
  
  var TB_NPC = 'npc_afk_timeguide', TB_N = '\u6642\u5149\u7684\u5f15\u8def\u4eba';
  var pc = function (x) { return (Math.round(x * 100000) / 1000) + '%'; };
  var tbRender = function (div) {
    if (!div) return; var d = BYID.timeback, h = '<div class="p-4 flex flex-col gap-3 text-sm leading-relaxed">';
    h += '<div class="afk-lore">\u300c\u93e1\u5b50\u88e1\u7684\u4e0d\u662f\u73fe\u5728\u7684\u4f60\u2026\u2026\u662f\u4f60\u66fe\u7d93\u4ee5\u70ba\u81ea\u5df1\u6703\u6210\u70ba\u7684\u6a23\u5b50\u3002\u300d</div>';
    h += '<div class="text-slate-200">' + esc(d.lore) + '<br>\u5165\u5834\uff1a\u6642\u5149\u4e4b\u93e1 ×5\uff08\u4f60\u6709 ' + cnt('afk_time_mirror') + '\uff09\u3002\u9650\u6642 ' + TB.min + ' \u5206\u9418\uff1b\u5012\u4e0b\u6216\u6642\u9593\u5230\uff1d\u5931\u6557\uff0c\u6642\u5149\u4e4b\u93e1\u7167\u6a23\u7528\u6389\u3002<br>'
      + '\u901a\u95dc\u6642\u5404\u5224\u5b9a\u4e00\u6b21\u3001\u6bcf\u7a2e 1 \u9846\uff1a\u500b\u4eba \u6b21\u5143\u7b26\u6587\u77f3\u26051 ' + pc(TB.drop.solo.s1) + '\u3001\u26052 ' + pc(TB.drop.solo.s2) + '\u3001\u26053 ' + pc(TB.drop.solo.s3) + '\uff1b'
      + '\u968a\u4f0d \u26051 ' + pc(TB.drop.team.s1) + '\u3001\u26052 ' + pc(TB.drop.team.s2) + '\u3001\u26053 ' + pc(TB.drop.team.s3) + '\u3002</div>';
    ['solo', 'team'].forEach(function (pk) { var why = canEnter(d, pk); h += '<button type="button" class="btn py-2 font-bold ' + (why ? 'bg-slate-700 opacity-60' : 'bg-cyan-950 border-cyan-600') + '" data-tbgo="' + pk + '"' + (why ? ' title="' + esc(why) + '"' : '') + '>\u23f3 \u9032\u5165\u6642\u5149\u526f\u672c\uff08' + (pk === 'solo' ? '\u500b\u4eba' : '\u968a\u4f0d') + '\uff09' + (why ? '\u3000' + esc(why) : '') + '</button>'; });
    var mk = cnt('afk_rd_mirror');
    h += '<button type="button" class="btn py-2" data-tbswap="1"' + (mk < 100 ? ' disabled' : '') + '>\u5012\u5f71\u4e4b\u93e1 ×100 \u2192 \u6642\u5149\u4e4b\u93e1 ×1\uff08\u4f60\u6709\u5012\u5f71\u4e4b\u93e1 ' + mk + '\uff09</button></div>';
    div.innerHTML = h;
  };
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('[data-tbgo],[data-tbswap]'); if (!b) return;
    if (b.dataset.tbgo) { enter('timeback', b.dataset.tbgo); return; }
    if (cnt('afk_rd_mirror') < 100) return;
    if (take('afk_rd_mirror', 100)) { give('afk_time_mirror', 1); sys('<span class="text-cyan-200">' + TB_N + '\u628a\u4e00\u767e\u9762\u5012\u5f71\u4e4b\u93e1\u758a\u5728\u4e00\u8d77\u2014\u2014\u6210\u4e86\u4e00\u9762\u6642\u5149\u4e4b\u93e1\u3002</span>'); }
    try { tbRender(document.getElementById('interaction-content')); } catch (e2) {}
  }, true);
  var tbNpc = function () {
    try {
      var tw = DB.towns && DB.towns.town_petra; if (!tw || (tw.npcs || []).some(function (x) { return x && x.id === TB_NPC; })) return;
      if (K && K.addNpc) { K.addNpc('town_petra', { id: TB_NPC, n: TB_N, title: '\u6642\u5149\u526f\u672c', type: 'quest', classicHide: true, d: '\u5e36\u4f60\u56de\u5230\u904e\u53bb\uff0c\u8ddf\u5f9e\u524d\u7684\u81ea\u5df1\u4ea4\u624b\u3002' }); if (K.hookNpc && !tbNpc.hooked) { tbNpc.hooked = 1; K.hookNpc(TB_NPC, TB_N, '\u6642\u5149\u526f\u672c', tbRender); } }
    } catch (e) { console.warn('[AFK-riftdg] \u6642\u5149\u7684\u5f15\u8def\u4eba', e); }
  };
  tbNpc(); W.addEventListener('load', function () { tbNpc(); setTimeout(tbNpc, 2000); });   
  setInterval(function () { try { if (!run && P() && P().afkTbStash) tbRestore(); } catch (e) {} }, 3000);
  
  
  var ARTS = [['horn', '\u865f\u89d2\u8ff4\u5eca', 'afk_rd_echo', '\u865f\u89d2'], ['light', '\u6b98\u5149\u8056\u6240', 'afk_rd_remnant', '\u6b98\u5149'], ['ember', '\u71c3\u71fc\u6df1\u5751', 'afk_rd_ember', '\u71be\u71fc'],
    ['ink', '\u58a8\u6d77\u6c89\u8239', 'afk_rd_ink', '\u6df1\u6df5\u58a8'], ['sea', '\u6d77\u795e\u796d\u58c7', 'afk_rd_neptune', '\u6d77\u795e'], ['hardin', '\u54c8\u6c40\u7684\u66f8\u5eab', 'afk_rd_hmark', '\u54c8\u6c40']];
  ARTS.forEach(function (a) {
    def({ id: 'art_' + a[0], n: a[1], npc: 'arts', tier: 0, anyWorld: true, fee: { items: [[a[2], 50]] }, min: 15, limit: 99999,
      lore: '\u4ea4\u51fa 50 \u500b' + nm(a[2]) + '\uff0c\u4e00\u500b\u4eba\u8d70\u9032\u300c' + a[1] + '\u300d\uff1a10 \u6ce2\u602a\u7269\uff0c\u6700\u5f8c\u662f\u4f60\u7684\u5012\u5f71\uff08\u73fe\u5728\u6578\u503c ×1.2\uff0c\u6703\u653e\u4f60\u7684\u8077\u696d\u6280\u80fd\uff09\u3002\u6253\u5012\u5fc5\u6389\u300c\u5931\u843d\u7684\u6b21\u5143\u85dd\u80fd\u30fb' + a[3] + '\u300d\u3002',
      onStart: function () { var p = P(); if ((p.allies || []).length) { p.afkTbStash = p.allies; p.allies = []; try { renderSquadPanel(); } catch (e) {} } },
      stages: [{ n: a[1], waves: 10, per: 3, pool: ['pride_91_100'], boss: { n: '\u4f60\u7684\u5012\u5f71', re: '\u9a0e\u58eb|\u6230\u58eb', hpX: 1, final: true,
        hpAbs: function () { var p = P(); return (Number(p.mhp) || 1000) * TB.k * 1500; },
        mech: function (run, b, t, M) { if (!M.cp) { M.cp = 1; var hp = b.hp; tbCopy(b, P(), 1500); b.hp = b.curHp = hp; b.n = '\u4f60\u7684\u5012\u5f71'; } reflCast(run, b, t, M); } } }],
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
    if (cnt(W.TwistedSpace.proof) < offer.price) return '\u6b21\u5143\u7375\u6bba\u8b49\u660e\u4e0d\u8db3\u3002';
    if (cnt(BLOOD) < offer.blood) return '\u8840\u9f8d\u947d\u4e0d\u8db3\u3002';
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
    sys('\u5df2\u6d88\u8017 ' + offer.price + ' \u5f35\u6b21\u5143\u7375\u6bba\u8b49\u660e\u53ca ' + offer.blood.toLocaleString() + ' \u9846\u8840\u9f8d\u947d\uff0c\u53ef\u518d\u9032\u5165\u300c' + esc(d.n) + '\u300d\u4e00\u6b21\u3002');
    return true;
  }
  var mark = function (d,pick) { var c=admission(d,pick); c.n++; store().c[useKey(d,pick)] = c; };
  var tierNeed = function (d) { return d.tier === 3 ? 40 : d.tier === 2 ? 20 : 0; };
  var feeTxt = function (d) { var a = []; if (d.fee.blood) a.push('\u8840\u9f8d\u947d ' + d.fee.blood.toLocaleString()); (d.fee.items || []).forEach(function (x) { a.push(nm(x[0]) + ' ×' + x[1]); }); return a.join('\uff0b'); };
  var entryGate = function (d, pick) {
    var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002'; if (p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u3002';
    if (d.pick ? !d.pick.some(x => x[0] === pick) : !!pick) return '\u8acb\u9078\u64c7\u6709\u6548\u7684\u526f\u672c\u5165\u53e3\u3002';
    if (d.id === 'doom') { if (p.cls !== 'dragon' || p.rebirthArt !== 'k_doom') return '\u53ea\u6709\u4fee\u7fd2\u7d55\u671b\u5c60\u9f8d\u8005\u7684\u9f8d\u9a0e\u58eb\u80fd\u9032\u5165\u3002'; if (!(Math.floor(p.rebirth || 0) >= 1)) return '\u4e00\u8f49\u5f8c\u624d\u80fd\u9032\u5165\u3002'; if (!(p.sherineDream && p.sherineMad)) return '\u8981\u5728\u5e2d\u7433\u5922\u57df\u93e1\u3002'; if (p.afkDoomWield) return '\u4f60\u5df2\u7d93\u63e1\u56de\u4e86\u528d\u3002'; }
    else if (!d.anyWorld) { if (!DR.on()) return '\u8981\u5148\u5728\u5e2d\u7433\u90a3\u88e1\u6253\u958b\u6b21\u5143\u88c2\u7e2b\u3002'; if (DR.recoverPct(p) < tierNeed(d)) return '\u8981\u53d6\u56de ' + tierNeed(d) + '% \u4ee5\u4e0a\u7684\u529b\u91cf\u3002'; }
    var s = store(p); if (d.needClear && !s.clear[d.needClear]) return '\u8981\u5148\u901a\u95dc\u300c' + (d.needClear === 'anakin5' ? '\u963f\u7d0d\u91d1\u7b2c 5 \u5f62\u614b' : BYID[d.needClear].n) + '\u300d\u3002';
    if (d.pickChain && +pick > 1 && !s.clear['anakin' + (+pick - 1)]) return '\u8981\u5148\u6253\u5012\u524d\u4e00\u500b\u5f62\u614b\u3002';
    var st = S(); if (st.riftRun || st._afkFinal || st.antharas || st.prideClimb) return '\u4f60\u6b63\u8eab\u5728\u5176\u4ed6\u526f\u672c\u4e4b\u4e2d\u3002';
    if (d.id === 'doom') { if (typeof mapState !== 'undefined' && mapState.current !== DOOM_TOWN) return '\u8981\u5728\u8c9d\u5e0c\u6469\u65af\uff08\u528d\u585a\u7684\u5b88\u5893\u4eba\u5728\u90a3\u88e1\uff09\u3002'; }   
    else if (d.town) { if (typeof mapState !== 'undefined' && mapState.current !== d.town) return '\u8981\u5728' + ((DB.towns && DB.towns[d.town] && DB.towns[d.town].n) || '\u5c0d\u61c9\u7684\u6751\u838a') + '\u3002'; }
    else if (typeof mapState !== 'undefined' && mapState.current !== TOWN) return '\u8981\u5728\u5e2d\u7433\u795e\u6bbf\u3002';
    return '';
  };
  var canEnter = function (d,pick) {
    var why = entryGate(d,pick);
    if (why) return why;
    if (!remaining(d,pick)) return d.per === 'week' ? '\u9019\u9031\u5df2\u7d93\u6311\u6230\u904e\u4e86\u3002' : '\u4eca\u5929\u7684\u5165\u5834\u6b21\u6578\u5df2\u7528\u5b8c\u3002';
    if (d.fee.blood && cnt(BLOOD) < d.fee.blood) return '\u8840\u9f8d\u947d\u4e0d\u5920\u3002';
    var lack = (d.fee.items || []).find(x => cnt(x[0]) < x[1]);
    return lack ? nm(lack[0]) + '\u4e0d\u5920\u3002' : '';
  };

  
  DB.maps[MAP] = (DB.maps.pride_91_100 || []).slice(0, 1);
  try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/\u5730\u76e3\u6df1\u5c64.jpg'; } catch (e) {}
  try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = '\u6b21\u5143\u88c2\u7e2b'; } catch (e) {}

  var run = null, lastMap = null, leaving = 0;
  
  W.__afkRdEndlessOn = function () { try { return !!(run && run.D && run.D.endless && typeof mapState !== 'undefined' && mapState.current === MAP); } catch (e) { return false; } };
  var allyN = function () { var p = P(); return p ? (p.allies || []).filter(function (a) { return a && !a._downed; }).length : 0; };
  var endlessStage = function (f) { return { n: '\u7b2c ' + f + ' \u5c64', dur: 300, per: 4, boss: { n: '\u7b2c ' + f + ' \u5c64\u7684\u5b88\u9580\u8005', re: '\u5b88\u8b77|\u9a0e\u58eb|\u60e1\u9b54', hpX: 8, final: false } }; };
  var curStage = function () { return run.D.endless ? endlessStage(run.floor) : run.D.stages[run.si]; };
  var enter = function (id, pick) {
    var d = BYID[id], p = P(); if (!d) return; var why = canEnter(d, pick); if (why) { sys('<span class="text-amber-300">' + esc(NPC_N) + '\uff1a' + esc(why) + '</span>'); return; }
    if (d.fee.blood) take(BLOOD, d.fee.blood); (d.fee.items || []).forEach(function (x) { take(x[0], x[1]); });
    mark(d, pick);
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    mapState.current = MAP; p.lastBattleMap = MAP;
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null]; mapState.targetIdx = -1; mapState.forceBoss = false;
    run = { id: id, D: d, pick: pick, si: 0, wave: 0, pending: true, t0: tk(), st0: tk(), until: d.min ? Date.now() + d.min * 60000 : 0, lv: Math.max(80, Math.min(130, (Number(p.lv) || 100) + 5 * d.tier)), meter: 100, floor: 1, M: {}, SM: {}, deaths: 0 };
    if (d.onStart) d.onStart(run);
    backTown = id === 'doom' ? DOOM_TOWN : (d.town || TOWN);
    var DRAGON_BG = { '\u5b89\u5854\u745e\u65af': '\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u6df1\u8655', '\u6cd5\u5229\u6602': '\u7834\u6ec5\u7684\u6cd5\u5229\u6602\u5de2\u7a74\u6df1\u8655', '\u6797\u5fb7\u62dc\u723e': '\u707d\u5384\u7684\u6797\u5fb7\u62dc\u723e\u5de2\u7a74\u6df1\u8655', '\u5df4\u62c9\u5361\u65af': '\u6df1\u6df5\u7684\u5df4\u62c9\u5361\u65af\u5de2\u7a74\u6df1\u8655' };   
    try { SPECIAL_AREA_BG[MAP] = (id === 'dragons' && DRAGON_BG[pick]) ? 'assets/area/1920x1080/' + DRAGON_BG[pick] + '.jpg' : 'assets/area/1920x1080/rift_' + id + '.jpg'; } catch (e) {}   
    lastMap = MAP;
    sys('<span class="font-bold" style="color:#67e8f9">\ud83c\udf00 \u4f60\u8d70\u9032\u4e86\u300c' + esc(d.n) + (pick && d.pick ? '\u30fb' + esc((d.pick.filter(function (x) { return x[0] === pick; })[0] || [])[1] || pick) : '') + '\u300d\u3002</span>');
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
  function fail(msg) { if (!run) return; var r = run; if (r.D.endless) { finish(true); return; } leave('<span class="text-red-400">' + esc(msg) + '\u2014\u2014\u6311\u6230\u5931\u6557\u3002</span>'); }
  var points = function () { var p = P(), dr = DR.rec(p), dk = dayKey(); if (dr.ptsDay !== dk) { dr.ptsDay = dk; dr.ptsToday = 0; } var key = 'pf_' + run.id + (run.pick || ''); dr.ptsSeen = dr.ptsSeen || {}; if (dr.ptsSeen[key] === dk || dr.ptsToday >= R.ptsDay) return ''; dr.ptsSeen[key] = dk; var g = Math.min(R.pts, R.ptsDay - dr.ptsToday); dr.ptsToday += g; dr.pts = (dr.pts || 0) + g; return '\u88c2\u7e2b\u9ede\u6578 +' + g; };
  function finish(endless) {
    var r = run, d = r.D, s = store(), got;
    if (!endless) s.clear[d.id + (d.pickChain ? r.pick : '')] = s.clear[d.id] = Date.now();
    if (!endless && r.pick && !d.pickChain) s.clear[d.id + '@' + r.pick] = Date.now();   
    got = (d.reward(r) || []).filter(Boolean); var pt = d.noRift ? '' : endless ? (r.floor > 1 ? points() : '') : points(); if (pt) got.push(pt);
    leave('<span class="text-cyan-200 font-bold">\ud83c\udfc6 \u300c' + esc(d.n) + '\u300d' + (endless ? '\u7d50\u675f' : '\u901a\u95dc') + '\u3002</span><span class="text-amber-200">\u5f97\u5230\uff1a' + (got.length ? got.map(esc).join('\u3001') : '\u2014') + '</span>');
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
      if (bd.stars) { var ks = [['melee', '\u8fd1\u8ddd\u96e2'], ['ranged', '\u9060\u8ddd\u96e2'], ['magic', '\u9b54\u6cd5'], ['all', '\u771f\u5be6\u50b7\u5bb3\u4ee5\u5916']]; [m].concat(alive(function (x) { return x._rdAdd; })).forEach(function (x, i) { x._rdStar = ks[i][0]; x.n = '\u589c\u661f\uff08\u514d\u75ab' + ks[i][1] + '\uff09'; }); }
      clog('<span class="font-bold" style="color:#67e8f9">\u3010' + esc(st.n) + '\u3011</span>' + esc(m.n) + ' \u73fe\u8eab\u4e86\u3002', 'enemy');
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
      var m = place(slots[i], findBase('\u9a0e\u58eb|\u6230\u58eb'), lv, 1, { _rdMirror: true, _rdOf: x === p ? 'p' : (p.allies || []).indexOf(x), _rdAdd: !!skipBoss, n: (x === p ? '\u4f60' : (x._allyName || x.name || '\u50ad\u5175')) + '\u7684\u5012\u5f71', boss: false }, mh);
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
    if (d.endless) { var f = run.floor, a = []; a.push(give('afk_rift_shard', 10 + f)); if (f >= 5 && Math.random() < 0.05) a.push(give('afk_rd_thread', 1)); if (f >= 10 && Math.random() < 0.005) a.push(give('afk_rd_remnant', 1)); run.floor++; sys('<span style="color:#67e8f9">\u7b2c ' + f + ' \u5c64\u7684\u5b88\u9580\u8005\u5012\u4e0b\u4e86\uff08' + a.filter(Boolean).map(esc).join('\u3001') + '\uff09\u3002\u7b2c ' + run.floor + ' \u5c64\u3002</span>'); }
    else if (run.si + 1 >= d.stages.length) { finish(); return false; }
    else { run.si++; sys('<span style="color:#67e8f9">\u300c' + esc(d.stages[run.si].n) + '\u300d</span>'); }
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
    W.useItem = function (uid) { var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid; }), r = oUse.apply(this, arguments); try { if (it && it.id === 'afk_cancel_scroll' && run && run.id === 'past' && run.si === 1) { run.meter -= 30; clog('<span class="text-red-400">\u5728\u8056\u5149\u6eff\u6ea2\u7684\u591c\u88e1\u7528\u4e86\u76f8\u6d88\u2014\u2014\u5149\u6697\u4e86\u4e0b\u4f86\uff0c\u7a69\u5b9a\u5ea6 \u221230%\u3002</span>'); } } catch (e) {} return r; };
  }
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var t0 = tk(), r = oTick.apply(this, arguments);
      try {
        var cur = mapState.current; if (cur !== lastMap) { if (lastMap === MAP && run) run = null; lastMap = cur; }
        if (!run && cur === MAP && Date.now() - leaving > 3000) leave('<span class="text-amber-300">\u88c2\u7e2b\u95d4\u4e0a\u4e86\uff0c\u4f60\u56de\u5230\u4e86\u5e2d\u7433\u795e\u6bbf\u3002</span>');
        var t = tk();
        var p = P();
        if (run && cur === MAP && p && p.dead) { if (run.D.endless) finish(true); else leave('<span class="text-red-400">\u4f60\u5728\u88c2\u7e2b\u88e1\u5012\u4e0b\u4e86\uff0c\u9019\u6b21\u6311\u6230\u5931\u6557\u3002</span>'); return r; }
        if (run && cur === MAP && t !== t0) {
          var d = run.D, st = curStage();
          if (run.until && Date.now() > run.until) { leave('<span class="text-red-400">\u6642\u9593\u5230\uff0c\u88c2\u7e2b\u95d4\u4e0a\u4e86\u2014\u2014\u6311\u6230\u5931\u6557\u3002</span>'); return r; }
          if (st.timed) {
            
            var totW = Math.round(st.timed / st.spawnEvery), clearW = run.wave > 0 && !run.pending && !alive().length;
            if (t - run.st0 >= st.timed * 10 || (clearW && run.wave >= totW)) { finish(); return r; }
            if (clearW && run.SM.spawn && run.SM.spawn - t > 20) run.SM.spawn = t + 20;
            if (every(run.SM, 'spawn', st.spawnEvery, t) || run.wave === 0 && run.pending) { run.pending = true; spawnWave(); } }
          else { if (!run.pending && !alive(function (x) { return x._rd; }).length) run.pending = true; if (st.dur && run.pending === false && (t - run.st0) >= st.dur * 10 && !run.bd && !alive(function (x) { return x._rdBoss; }).length) run.pending = true; }
          if (st.onTick) st.onTick(run, t, run.SM);
          if (d.drillTick) d.drillTick(run, t);
          if (d.meterTick) d.meterTick(run, t);
          if (d.meter) { var downs = party().length; if (run._pc != null && downs < run._pc) run.meter -= 5 * (run._pc - downs); run._pc = downs; if (run.meter <= 0) { fail('\u6642\u9593\u7dda\u5d29\u584c\u4e86'); return r; } }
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
    W.killMob = function (idx) { var m = mobs()[idx], was = !!(m && m._dead), r = oKill2.apply(this, arguments); try { if (m && !was && m._dead && m._dimRift && !m._rd && mapState.current === 'pride_91_100' && Math.random() < 0.01) { give('afk_rd_feather', 1); sys('<span class="text-cyan-200">\u64bf\u5230\u4e86\u7126\u9ed1\u7684\u5149\u7fbd\u3002</span>'); } } catch (e) {} return r; };
  }

  
  var TIERS = [[1, '\u7b2c\u4e00\u6bb5\uff08\u525b\u9032\u88c2\u7e2b\uff09'], [2, '\u7b2c\u4e8c\u6bb5\uff08\u53d6\u56de 20% \u4ee5\u4e0a\uff09'], [3, '\u7b2c\u4e09\u6bb5\uff08\u53d6\u56de 40%\uff09']];
  var paintDoom = function (div) {
    var box = div.querySelector('#afk-rd-doom'); if (!box) return; var p = P(); if (!p) return; var d = BYID.doom, why = canEnter(d);
    K.repaint(box, K.rowHtml({ key: 'doom', name: esc(d.n) + (p.afkDoomWield ? '\u3000<span style="color:#86efac">\u2713 \u5df2\u63e1\u56de\u528d</span>' : ''), color: '#f87171', desc: esc(d.lore), note: '\u6bcf\u5929 1 \u6b21\u3000\u6642\u9650 15 \u5206\u9418', why: why, btns: [['go:doom:', '\u9032\u5165', !why]] }, 'data-rd'));
  };
  var paint = function (div) {
    if (div.querySelector('#afk-rd-doom')) return paintDoom(div);
    var box = div.querySelector('#afk-rd-gate'); if (!box) return; var p = P(); if (!p) return;
    var rp = DR.recoverPct(p), pf = DR.panelF ? Math.round(DR.panelF(p) * 100) : 50 + rp;   
    var h = '<div class="ax-note">\u76ee\u524d\u7684\u529b\u91cf\uff1a<b>' + pf + '%</b>\uff08\u88c2\u7e2b\u88e1\u9762\u677f\u58d3\u5230 50%\uff0c\u5df2\u53d6\u56de ' + rp + '%\uff0f\u6700\u591a 40%\uff09\u3000\u8840\u9f8d\u947d\uff1a' + cnt(BLOOD).toLocaleString() + (DR.on() ? '' : '\u3000<span class="no">\u6b21\u5143\u88c2\u7e2b\u6c92\u6709\u6253\u958b</span>') + '</div>';
    if (DR.on()) h += '<div class="ax-note">\u6301\u6709\u6b21\u5143\u7375\u6bba\u8b49\u660e <b>' + cnt(W.TwistedSpace.proof).toLocaleString() + '</b> \u5f35\u3002\u6bcf\u500b\u6bcf\u65e5\u526f\u672c\u53ef\u7528\u8b49\u660e\u8207\u8840\u9f8d\u947d\u52a0\u5834\u4e94\u6b21\uff0c\u9032\u5834\u6642\u53e6\u4ed8\u539f\u5165\u5834\u6750\u6599\u3002\u8b49\u660e\u53ef\u5728\u6642\u5149\u5c4b\u53d6\u5f97\u3002</div>';
    if (DR.RANKS) { var rk = DR.rec(p).rank || 0, nx = DR.RANKS[rk + 1], rw = DR.rankWhy(p); h += K.rowHtml({ key: 'drank', name: '\u9060\u5f81\u4f4d\u968e\uff08\u88c2\u7e2b\uff09\uff1a' + DR.RANKS[rk].n, color: '#67e8f9', desc: nx ? '\u4e0b\u4e00\u968e\u300c' + nx.n + '\u300d\uff1a' + (nx.cur === 'exped' ? '\u9060\u5f81\u9ede\u6578 ' : '\u88c2\u7e2b\u9ede\u6578 ') + nx.cost + '\u3002' + nx.d : '\u5df2\u7d93\u662f\u6700\u9ad8\u4f4d\u968e\u3002', note: '\u88c2\u7e2b\u9ede\u6578 ' + (DR.rec(p).pts || 0) + '\uff08\u6bcf\u500b\u526f\u672c\u6700\u5f8c\u982d\u76ee\u6bcf\u5929\u7b2c\u4e00\u6b21 10 \u9ede\uff0c\u4e00\u5929\u6700\u591a 60\uff09', why: nx ? rw : '', btns: nx ? [['rank:', '\u5347\u968e', !rw]] : [] }, 'data-rd'); }
    TIERS.forEach(function (tr) {
      h += '<div class="ax-h" style="margin-top:8px">' + tr[1] + '</div>';
      D.filter(function (d) { return d.tier === tr[0] && !d.npc; }).forEach(function (d) {
        var picks = d.pick || [['', '']], s = store(p);
        picks.forEach(function (pk) {
          var choice = pk[0] || undefined, why = canEnter(d,choice), cap = remaining(d,choice);
          var buttons = [['go:' + d.id + ':' + pk[0], '\u9032\u5165', !why]], fee = reentry(d,choice);
          if (fee && !entryGate(d,choice)) {
            why = reentryShortage(fee);
            buttons.push(['extra:' + d.id + ':' + pk[0], '\u514c\u63db\u7b2c ' + fee.next + ' \u6b21\u5165\u5834 · ' + fee.price + ' \u5f35\u8b49\u660e\uff0b' + fee.blood.toLocaleString() + ' \u8840\u9f8d\u947d',!why]);
          }
          h += K.rowHtml({ key: d.id + pk[0], name: esc(d.n) + (pk[1] ? '\u30fb' + esc(pk[1]) : '') + (s.clear[d.id + (d.pickChain ? pk[0] : '')] ? '\u3000<span style="color:#86efac">\u2713</span>' : ''), color: '#67e8f9', desc: pk === picks[0] ? esc(d.lore) : '', note: '\u5165\u5834\uff1a' + esc(feeTxt(d)) + '\u3000' + (d.per === 'week' ? '\u672c\u9031' : '\u4eca\u5929') + '\u5269 ' + Math.max(0, cap) + ' \u6b21' + (d.min ? '\u3000\u6642\u9650 ' + d.min + ' \u5206\u9418' : '') + (d.endless && s.best ? '\u3000\u6700\u9ad8\u7b2c ' + s.best + ' \u5c64' : ''), why: why, btns: buttons }, 'data-rd');
        });
      });
    });
    K.repaint(box, h);
  };
  var render = function (div) {
    if (!div) return; K.css();
    div.innerHTML = '<div class="afk-ax"><div class="ax-lore">\u90a3\u9053\u7e2b\u5728\u795e\u6bbf\u7684\u89d2\u843d\u88e1\u547c\u5438\u3002\u300c\u9019\u6247\u9580\u53ea\u80fd\u5f9e\u5916\u9762\u958b\u3002\u300d\u6709\u4eba\u5728\u9580\u6846\u4e0a\u523b\u904e\u9019\u884c\u5b57\uff0c\u53c8\u88ab\u5283\u6389\u4e86\u4e00\u534a\u3002</div></div>';
    var box = document.createElement('div'); box.className = 'afk-ax'; box.id = 'afk-rd-gate'; div.appendChild(box); paint(div);
    if (!div.__afkRdBound) { div.__afkRdBound = true; div.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-rd]'); if (!b || b.disabled || !(div.querySelector('#afk-rd-gate') || div.querySelector('#afk-rd-doom'))) return; var k = (b.getAttribute('data-rd') || '').split(':'); if (k[0] === 'go') enter(k[1], k[2] || undefined); else if (k[0] === 'extra') redeem(k[1],k[2] || undefined); else if (k[0] === 'rank') DR.rankUp(); paint(div); }); }
  };
  K.addNpc(TOWN, { id: NPC_ID, n: NPC_N, title: '\u6b21\u5143\u88c2\u7e2b', type: 'quest', classicHide: true, d: '\u795e\u6bbf\u89d2\u843d\u4e00\u9053\u6703\u547c\u5438\u7684\u7e2b\u3002\u6b21\u5143\u88c2\u7e2b\u6253\u958b\u6642\uff0c\u5f9e\u9019\u88e1\u9032\u5165\u88c2\u7e2b\u7684\u526f\u672c\u3002' });
  
  try { if (typeof NPC_SPR !== 'undefined' && !NPC_SPR.rift_gate) NPC_SPR.rift_gate = { g: 'rift_gate', f: 12, shadow: false }; if (typeof NPC_SPR_FIXED !== 'undefined') NPC_SPR_FIXED[NPC_ID] = 'rift_gate'; } catch (e) {}
  K.hookNpc(NPC_ID, NPC_N, '\u6b21\u5143\u88c2\u7e2b', render);
  var renderDoom = function (div) {
    if (!div) return; K.css();
    div.innerHTML = '<div class="afk-ax"><div class="ax-lore">\u300c\u6211\u5011\u653e\u4e0b\u528d\uff0c\u662f\u56e0\u70ba\u528d\u518d\u4e5f\u780d\u4e0d\u52d5\u9f8d\u4e86\u3002\u300d\u5b88\u5893\u7684\u8001\u9f8d\u9a0e\u58eb\u770b\u8457\u4f60\u7a7a\u8457\u7684\u624b\uff0c\u300c\u53ef\u662f\u4f60\u4e0d\u4e00\u6a23\u3002\u300d</div></div>';
    var box = document.createElement('div'); box.className = 'afk-ax'; box.id = 'afk-rd-doom'; div.appendChild(box); paintDoom(div);
    if (!div.__afkRdBound) { div.__afkRdBound = true; div.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-rd]'); if (!b || b.disabled) return; var k = (b.getAttribute('data-rd') || '').split(':'); if (k[0] === 'go') enter(k[1], k[2] || undefined); paint(div); }); }
  };
  K.addNpc(DOOM_TOWN, { id: 'npc_afk_doomgrave', n: '\u528d\u585a\u7684\u5b88\u5893\u4eba', title: '\u9f8d\u9a0e\u58eb', type: 'quest', classicHide: true, d: '\u5728\u8c9d\u5e0c\u6469\u65af\u6751\u5916\u5b88\u8457\u4e00\u5ea7\u528d\u585a\u7684\u8001\u9f8d\u9a0e\u58eb\u3002' });
  K.hookNpc('npc_afk_doomgrave', '\u528d\u585a\u7684\u5b88\u5893\u4eba', '\u9f8d\u9a0e\u58eb', renderDoom);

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
  function growthRestore(q){if(!q||!BYID[q.id])throw Error('\u526f\u672c\u9032\u5ea6\u4e0d\u76f8\u5bb9');run=Object.assign({},q,{D:BYID[q.id]});var stage=curStage();run.bd=mobs().some(function(m){return m&&m._rdBoss&&!m._dead;})?stage.boss:null;lastMap=MAP;}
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
  try { console.log('[AFK-riftdg] \u5df2\u8f09\u5165\uff1a\u6b21\u5143\u88c2\u7e2b\u7684\u526f\u672c ' + D.length + ' \u500b'); } catch (e) {}

  
  
  
  var GPT_ART = ["\u4f0a\u5a03\u7684\u9396\u93c8", "\u53cd\u738b \u80af\u6069", "\u641c\u5c0b\u4e4b\u5149", "\u5b88\u9580\u5f71", "\u88c2\u75d5\u7684\u7aba\u8996\u8005", "\u9418\u64fa\u5b88\u885b", "\u93fd\u8755\u7684\u9418\u5320", "\u505c\u64fa\u4e4b\u4e3b \u514b\u7f85\u8afe\u65af\u5854", "\u6620\u7167\u8005 \u7c73\u83c8", "\u7194\u5ca9\u6316\u6398\u8005 \u535a\u683c", "\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1", "\u589c\u661f", "\u661f\u8755\u8005 \u827e\u65af\u5d14\u4e9e", "\u7b2c\u4e8c\u4e16\u7684\u4f60", "\u6bb7\u6d77\u85a9", "\u65b7\u528d\u7684\u9f8d\u9a0e\u58eb", "\u63e1\u528d\u7684\u56de\u61b6", "\u885d\u89d2\u7684\u7267\u8005 \u4f0a\u8299\u857e", "\u78d0\u77f3\u7684\u516c\u725b \u845b\u502b", "\u93e1\u96d9\u5b50 \u8389\u4e9e\u8207\u8389\u6b50", "\u93e1\u96d9\u5b50 \u8389\u6b50", "\u6f6e\u7532\u7684\u5b88\u885b \u5361\u65af", "\u91d1\u9b03\u7345\u738b \u96f7\u6069", "\u975c\u8b10\u7684\u7948\u79b1\u8005 \u745f\u8299", "\u8861\u91cf\u8005 \u827e\u65af\u7279", "\u6bd2\u5c3e\u7684\u523a\u5ba2 \u85a9\u8fe6", "\u661f\u77e2\u7684\u7375\u624b \u5967\u745e", "\u65b7\u7f6a\u7684\u5c71\u7f8a \u5361\u666e", "\u5bd2\u6cc9\u7684\u4f8d\u8005 \u963f\u514b\u4e9e", "\u96d9\u9c2d\u7684\u6b4c\u59ec \u83f2\u7d72", "\u9b5a\u5f62\u5206\u8eab", "\u6eff\u6708\u7684\u6b50\u6587", "\u5df4\u723e\u68ee\u7684\u93a7\u7532", "\u6d77\u97f3\u7684\u6df1\u6df5\u6b4c\u59ec", "\u6c92\u6709\u5f71\u5b50\u7684\u4eba", "\u9ed1\u6697\u4e4b\u661f", "\u88c2\u7e2b\u7684\u5f71\u5b50", "\u8d70\u5411\u7a97\u908a\u7684\u5f71\u5b50", "\u6642\u4e4b\u86c0\u87f2", "\u547c\u558a\u8005", "\u767c\u5149\u7684\u9f52\u8f2a", "\u5929\u68af\u5b88\u885b", "\u76e3\u8996\u4e4b\u773c", "\u7e2b\u53e3", "\u6700\u65e9\u7684\u90a3\u4e00\u9ede\u5149", "\u89f8\u624b", "\u4e0d\u80af\u653e\u4e0b\u7684\u528d", "\u767d\u7f8a\u5bae\u7684\u661f\u885b", "\u91d1\u725b\u5bae\u7684\u661f\u885b", "\u96d9\u5b50\u5bae\u7684\u661f\u885b", "\u5de8\u87f9\u5bae\u7684\u661f\u885b", "\u7345\u5b50\u5bae\u7684\u661f\u885b", "\u8655\u5973\u5bae\u7684\u661f\u885b", "\u5929\u79e4\u5bae\u7684\u661f\u885b", "\u5929\u880d\u5bae\u7684\u661f\u885b", "\u5c04\u624b\u5bae\u7684\u661f\u885b", "\u6469\u7faf\u5bae\u7684\u661f\u885b", "\u6c34\u74f6\u5bae\u7684\u661f\u885b", "\u96d9\u9b5a\u5bae\u7684\u661f\u885b"];
  var GPT_BIG = ["\u505c\u64fa\u4e4b\u4e3b \u514b\u7f85\u8afe\u65af\u5854", "\u7194\u5ca9\u6316\u6398\u8005 \u535a\u683c", "\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1", "\u661f\u8755\u8005 \u827e\u65af\u5d14\u4e9e", "\u6bb7\u6d77\u85a9", "\u63e1\u528d\u7684\u56de\u61b6", "\u885d\u89d2\u7684\u7267\u8005 \u4f0a\u8299\u857e", "\u78d0\u77f3\u7684\u516c\u725b \u845b\u502b", "\u93e1\u96d9\u5b50 \u8389\u4e9e\u8207\u8389\u6b50", "\u93e1\u96d9\u5b50 \u8389\u6b50", "\u6f6e\u7532\u7684\u5b88\u885b \u5361\u65af", "\u91d1\u9b03\u7345\u738b \u96f7\u6069", "\u975c\u8b10\u7684\u7948\u79b1\u8005 \u745f\u8299", "\u8861\u91cf\u8005 \u827e\u65af\u7279", "\u6bd2\u5c3e\u7684\u523a\u5ba2 \u85a9\u8fe6", "\u661f\u77e2\u7684\u7375\u624b \u5967\u745e", "\u65b7\u7f6a\u7684\u5c71\u7f8a \u5361\u666e", "\u5bd2\u6cc9\u7684\u4f8d\u8005 \u963f\u514b\u4e9e", "\u96d9\u9c2d\u7684\u6b4c\u59ec \u83f2\u7d72", "\u6eff\u6708\u7684\u6b50\u6587", "\u5df4\u723e\u68ee\u7684\u93a7\u7532", "\u6d77\u97f3\u7684\u6df1\u6df5\u6b4c\u59ec", "\u6c92\u6709\u5f71\u5b50\u7684\u4eba", "\u9ed1\u6697\u4e4b\u661f"];
  var GG = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
  var clearCache = function (n) { try { var c = GG('_mobAnimCache'); if (c) delete c[n]; } catch (e) {} };
  var gptArt = function () {
    var names = GG('MOB_ANIM_NAMES'), alias = GG('MOB_ANIM_ALIAS'); if (!names || !names.add) return;
    var drop = ['MOB_ANIM_8DIR', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_BAKED_SHADOW', 'MOB_ANIM_SPRITE_SHADOW', 'MOB_SHADOW_TINT', 'MOB_ANIM_SMALL'].map(GG);
    var ylift = GG('MOB_YLIFT'), bigS = GG('MOB_ANIM_BIG');
    GPT_ART.forEach(function (n) {
      if (n === '\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1' && alias && alias[n] && /^\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\u30fb/.test(alias[n])) { names.add(n); return; }   
      names.add(n); if (alias && alias[n]) { delete alias[n]; clearCache(n); }
      drop.forEach(function (st) { if (st && st.delete) st.delete(n); });
      if (ylift && ylift[n] != null) delete ylift[n];
      if (bigS && bigS.add && GPT_BIG.indexOf(n) >= 0) bigS.add(n);
    });
    
    ['\u8fd1\u8ddd\u96e2', '\u9060\u8ddd\u96e2', '\u9b54\u6cd5', '\u771f\u5be6\u50b7\u5bb3\u4ee5\u5916'].forEach(function (k) {
      var n = '\u589c\u661f\uff08\u514d\u75ab' + k + '\uff09'; names.add(n); if (alias && alias[n] !== '\u589c\u661f') { alias[n] = '\u589c\u661f'; clearCache(n); }
      drop.forEach(function (st) { if (st && st.delete) st.delete(n); });
      if (bigS && bigS.add && bigS.has && bigS.has('\u589c\u661f')) bigS.add(n);
    });
  };
  var anakinArt = function (f) {
    var alias = GG('MOB_ANIM_ALIAS'), n = '\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1', to = { 2: '\u795e\u8aed', 3: '\u5149\u7ffc', 4: '\u5929\u68af', 5: '\u6c89\u9ed8' }[f];
    if (!alias) return;
    if (to) alias[n] = n + '\u30fb' + to; else delete alias[n];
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
  if (W.AFK_TOGGLES && W.AFK_TOGGLES.register) W.AFK_TOGGLES.register({ id: 'riftquest', name: '\u5287\u60c5\u300c\u541e\u566c\u5929\u7a7a\u7684\u5149\u300d\u300c\u4f0a\u5a03\u7684\u6c34\u300d', desc: '\u6b21\u5143\u88c2\u7e2b\u4efb\u52d9\u7dda 6 \u7ae0\uff0b\u4f0a\u5a03\u652f\u7dda 3 \u7ae0', group: '\u5287\u60c5', def: true });
  if (W.AFK_TOGGLES && W.AFK_TOGGLES.enabled && !W.AFK_TOGGLES.enabled('riftquest')) return;
  var L = W.__afkLore; if (!L) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };
  var esc = L.esc, sys = L.sys;
  var classic = function (p) { return !!(p && p.classicMode); };
  var IMG = 'assets/icons/items/';
  var HALF_ID = 'npc_afk_halfsherine', HALF_N = '\u534a\u8eab\u7684\u5e2d\u7433';
  var riftOn = function () { try { return !!(W.__afkDimRiftOn && W.__afkDimRiftOn()); } catch (e) { return false; } };
  
  var t3win = function (p) { return !!(p && p.afkFinalTier && p.afkFinalTier.t3 === 'win'); };
  var opened = function (p) { var r = p && p.afkDimRift; return !!(t3win(p) && r && r.ever); };
  var TAIL = '\uff08\u6b21\u5143\u88c2\u7e2b\u958b\u8457\u6642\u624d\u6703\u6389\uff09';

  var Q = {
    ero: { id: 'afk_rq_ero', n: '\u7e2b\u9699\u4fb5\u8755\u7d50\u6676', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u88c2\u7e2b\u7684\u5149\u843d\u5728\u602a\u7269\u8eab\u4e0a\u51dd\u6210\u7684\u7d50\u6676\uff0c\u63e1\u5728\u624b\u88e1\u6703\u767c\u71d9\u3002' },
    stay: { id: 'afk_rq_stay', n: '\u88ab\u62c6\u958b\u7684\u5149', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u5728\u88c2\u7e2b\u7684\u5149\u5e95\u4e0b\u7ad9\u4e86\u5f88\u4e45\u7684\u4eba\uff0c\u8eab\u4e0a\u6703\u525d\u843d\u9019\u6a23\u7684\u5149\u3002' },
    root: { id: 'afk_rq_root', n: '\u67af\u840e\u7684\u6839\u8108', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u7cbe\u9748\u5893\u7a74\u5e95\u4e0b\u7684\u6839\uff0c\u88e1\u9762\u7684\u4ee5\u592a\u88ab\u62bd\u5f97\u4e00\u4e7e\u4e8c\u6de8\u3002' },
    heart: { id: 'afk_rq_heart', n: '\u88ab\u5438\u4e7e\u7684\u6a39\u5fc3', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u6df1\u6df5\u4e4b\u4e3b\u5b88\u8457\u7684\u6a39\u5fc3\uff0c\u6478\u8d77\u4f86\u50cf\u4e00\u584a\u51b7\u6389\u7684\u70ad\u3002' },
    seed: { id: 'afk_rq_seed', n: '\u6c89\u7761\u7684\u4e16\u754c\u4e4b\u6a39\u7a2e\u5b50', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u85cf\u5728\u65e5\u51fa\u4e4b\u570b\u7684\u7a2e\u5b50\u3002\u5b83\u5728\u7570\u570b\u9577\u5927\uff0c\u4e0d\u8a8d\u5f97\u5929\u4e0a\u7684\u5149\u3002' },
    charm: { id: 'afk_rq_charm', n: '\u7a2e\u5b50\u7684\u5b88\u8b77\u7b26', img: IMG + '\u53e4\u4ee3\u7684\u5377\u8ef8.png', d: '\u65e5\u51fa\u4e4b\u570b\u7684\u5996\u602a\u5011\u8cbc\u5728\u7a2e\u5b50\u65c1\u908a\u7684\u7b26\u3002' },
    plume: { id: 'afk_rq_plume', n: '\u6c89\u9ed8\u7684\u5149\u7fbd', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u50b2\u6162\u4e4b\u5854\u9802\u7aef\u843d\u4e0b\u7684\u7fbd\u6bdb\uff0c\u6478\u4e0d\u5230\u6eab\u5ea6\uff0c\u4e5f\u807d\u4e0d\u5230\u8072\u97f3\u3002' },
    oracle: { id: 'afk_rq_oracle', n: '\u50b3\u4e0d\u4e0b\u53bb\u7684\u795e\u8aed', img: IMG + '\u53e4\u4ee3\u7684\u5377\u8ef8.png', d: '\u58ae\u5149\u5929\u4f7f\u5012\u4e0b\u6642\u7559\u4e0b\u7684\u8a71\uff0c\u53ea\u5beb\u5230\u4e00\u534a\u3002' },
    assent: { id: 'afk_rq_assent', n: '\u9f8d\u7684\u540c\u610f', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u4e00\u7247\u81ea\u5df1\u812b\u843d\u7684\u9f8d\u9c57\u3002\u9f8d\u4e0d\u6703\u628a\u9c57\u4ea4\u7d66\u6575\u4eba\u3002' },
    log: { id: 'afk_rq_log', n: '\u6c89\u8239\u7684\u822a\u6d77\u65e5\u8a8c', img: IMG + '\u53e4\u8001\u7684\u4ea4\u6613\u6587\u4ef6.png', d: '\u5893\u8239\u8239\u9577\u7684\u65e5\u8a8c\uff0c\u6700\u5f8c\u4e00\u9801\u5beb\u8457\uff1a\u300c\u5929\u7a7a\u88c2\u958b\u7684\u90a3\u5929\uff0c\u6211\u5011\u5f80\u53e6\u4e00\u908a\u5212\u3002\u300d' },
    page: { id: 'afk_rq_page', n: '\u589c\u661f\u7684\u4e00\u9801', img: IMG + '\u53e4\u4ee3\u7684\u5377\u8ef8.png', d: '\u5f9e\u5929\u4e0a\u6389\u4e0b\u4f86\u7684\u4e00\u9801\u6545\u4e8b\uff0c\u7b46\u8de1\u548c\u8aaa\u66f8\u4eba\u7684\u5f88\u50cf\u3002' },
    evaw: { id: 'afk_rq_evaw', n: '\u6df7\u4e86\u5149\u7684\u6c34', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u4f0a\u5a03\u738b\u570b\u7684\u6c34\uff0c\u5e95\u4e0b\u6c89\u8457\u4e00\u5c64\u91d1\u8272\u7684\u5149\u3002' },
    refl: { id: 'afk_rq_refl', n: '\u770b\u4e0d\u898b\u81ea\u5df1\u7684\u5012\u5f71', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u5012\u5f71\u8ff4\u5eca\u6700\u6df1\u8655\u7684\u93e1\u7247\uff0c\u7167\u5f97\u51fa\u6bcf\u4e00\u500b\u4eba\uff0c\u552f\u7368\u7167\u4e0d\u51fa\u62ff\u8457\u5b83\u7684\u4eba\u3002' },
    oath: { id: 'afk_rq_oath', n: '\u7cbe\u9748\u738b\u7684\u8b49\u8a00', img: IMG + '\u53e4\u4ee3\u7684\u5377\u8ef8.png', d: '\u56db\u4f4d\u7cbe\u9748\u738b\u5404\u5beb\u4e86\u4e00\u884c\u5b57\uff0c\u8aaa\u7684\u662f\u540c\u4e00\u4ef6\u4e8b\u3002' },
    tear: { id: 'afk_rq_tear', n: '\u4f0a\u5a03\u7684\u773c\u6dda', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u6c34\u4e4b\u5973\u795e\u7b2c\u4e00\u6b21\u70ba\u81ea\u5df1\u6d41\u7684\u773c\u6dda\u3002' },
    word: { id: 'afk_rq_word', n: '\u88ab\u622a\u65b7\u7684\u795e\u8aed', img: IMG + '\u53e4\u4ee3\u7684\u5377\u8ef8.png', d: '\u5f9e\u58ae\u5149\u5929\u4f7f\u8eab\u4e0a\u53d6\u56de\u7684\u795e\u8aed\uff0c\u4f0a\u5a03\u8981\u89aa\u773c\u770b\u770b\u4e0a\u9762\u5beb\u4e86\u4ec0\u9ebc\u3002' }
  };
  var DRAGONS = ['\u5b89\u5854\u745e\u65af', '\u6cd5\u5229\u6602', '\u5df4\u62c9\u5361\u65af', '\u6797\u5fb7\u62dc\u723e'];
  var SUN = { sunrise_east: '\u6771\u4e4b\u5730', sunrise_west: '\u897f\u4e4b\u5730', sunrise_north: '\u5317\u4e4b\u5730', sunrise_castle: '\u57ce\u588e' };
  var KINGS = ['\u571f\u7cbe\u9748\u738b', '\u6c34\u7cbe\u9748\u738b', '\u98a8\u7cbe\u9748\u738b', '\u706b\u7cbe\u9748\u738b'];
  
  var RULE = {
    afk_rq_ero: { field: true },
    afk_rq_root: { maps: ['elf_grave'] },
    afk_rq_heart: { names: ['\u6df1\u6df5\u4e4b\u4e3b'], rift: true },
    afk_rq_seed: { maps: Object.keys(SUN), uniqMap: true, anyMob: true },
    afk_rq_charm: { maps: Object.keys(SUN) },
    afk_rq_plume: { maps: ['pride_91_100', 'pride_f91', 'pride_f92', 'pride_f93', 'pride_f94', 'pride_f95', 'pride_f96', 'pride_f97', 'pride_f98', 'pride_f99', 'pride_f100'] },   
    afk_rq_oracle: { names: ['\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1'], boss: true },
    afk_rq_assent: { dragon: true },
    afk_rq_log: { names: ['\u6df1\u6df5\u7684\u5927\u738b\u70cf\u8cca'], boss: true },
    afk_rq_page: { names: ['\u661f\u8755\u8005 \u827e\u65af\u5d14\u4e9e'], boss: true },
    afk_rq_evaw: { maps: ['eva_kingdom'] },
    afk_rq_refl: { names: ['\u6620\u7167\u8005 \u7c73\u83c8'], boss: true },
    afk_rq_oath: { names: KINGS, uniq: true, rift: true },
    afk_rq_tear: { maps: ['eva_kingdom'] },
    afk_rq_word: { names: ['\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1'], boss: true }
  };
  var req = function (q, need, extra) { return Object.assign({ need: need, mobs: [] }, q, { d: q.d + (extra || '') }); };

  
  var line = L.defineLine({
    id: 'riftq', name: '\u541e\u566c\u5929\u7a7a\u7684\u5149', own: HALF_ID, hostIds: ['npc_afk_gt_rift', 'npc_mother', 'npc_shenien', HALF_ID, 'npc_orachilia', 'npc_afk_storyteller'], hostN: '\u6b21\u5143\u88c2\u9699',
    intro: '\u5929\u4e0a\u7684\u7e2b\u5f9e\u5169\u9053\u8b8a\u6210\u4e86\u4e09\u9053\u3002\u5149\u5f9e\u7e2b\u88e1\u843d\u4e0b\u4f86\uff0c\u843d\u5728\u54ea\u88e1\uff0c\u54ea\u88e1\u5c31\u958b\u59cb\u88ab\u62c6\u958b\u3002\uff08\u5b8c\u6210\u4e8c\u6b21\u8f49\u751f\u3001\u6253\u8d0f\u7d42\u7109\u7b2c\u4e09\u968e\u5c64\u4e26\u9032\u904e\u6b21\u5143\u88c2\u7e2b\u4e00\u6b21\u5f8c\u63a5\u53d6\uff1b\u4efb\u52d9\u9053\u5177\u53ea\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\u53d6\u5f97\uff09',
    outro: '\u8aaa\u66f8\u4eba\u7b11\u4e86\uff0c\u7b11\u5f97\u5f88\u4e45\uff1a\u300c\u6211\u8aaa\u904e\u6211\u53ea\u662f\u500b\u8b1b\u6545\u4e8b\u7684\u4eba\u3002\u597d\u5427\u2014\u2014\u6211\u53eb\u683c\u862d\u80af\u3002\u4e0b\u4e00\u6bb5\u6545\u4e8b\uff0c\u8981\u5f9e\u4e00\u628a\u7838\u6bc0\u904e\u5de8\u4eba\u4e4b\u90fd\u7684\u9318\u5b50\u8aaa\u8d77\u3002\u300d',
    chapters: [
      { lv: 80, title: '\u7e2b\u9699\u7684\u7b2c\u4e00\u9053\u88c2\u7d0b', map: '\u6b21\u5143\u88c2\u7e2b\u4e2d\u4efb\u4e00\u91ce\u5916\uff08\u4e00\u822c\u602a\uff09\uff0b\u4e0d\u56de\u6751\u6490\u904e 10 \u5206\u9418\u30fb\u63a5\u53d6\uff1a\u9577\u8001\u6703\u8b70\u5ef3 \u6b21\u5143\u88c2\u9699',
        story: '\u6b21\u5143\u88c2\u9699\uff1a\u300c\u6211\u8aaa\u904e\uff0c\u88c2\u75d5\u7684\u53e6\u4e00\u982d\u6709\u4eba\u5728\u5f80\u9019\u908a\u770b\u3002\u73fe\u5728\uff0c\u5979\u4f38\u624b\u4e86\u3002\u300d\u6211\u662f\u5f9e\u4e0b\u9762\u88ab\u6495\u958b\u7684\uff1b\u5929\u4e0a\u90a3\u5e7e\u9053\uff0c\u662f\u5f9e\u4e0a\u9762\u5272\u958b\u7684\u2014\u2014\u5f88\u4e7e\u6de8\u3001\u5f88\u7b46\u76f4\uff0c\u50cf\u4e00\u9053\u5207\u53e3\u3002\u53bb\u5916\u9762\u5f85\u4e00\u6703\u5152\uff0c\u5225\u6025\u8457\u56de\u6751\u5b50\u3002\u89aa\u8eab\u611f\u89ba\u4e00\u4e0b\uff0c\u5979\u8981\u5c0d\u9019\u500b\u4e16\u754c\u505a\u4ec0\u9ebc\u3002',
        reqs: [req(Q.ero, 50, TAIL), req(Q.stay, 1, '\uff08\u6b21\u5143\u88c2\u7e2b\u958b\u8457\u6642\uff0c\u5728\u6751\u838a\u4ee5\u5916\u9023\u7e8c\u6490\u904e 10 \u5206\u9418\u53d6\u5f97\uff1b\u56de\u6751\u3001\u5012\u4e0b\u6216\u95dc\u6389\u88c2\u7e2b\u6703\u91cd\u7b97\uff09')],
        first: [['afk_rift_shard', 100], ['afk_dim_crystal', 500], ['afk_star_dust', 300]] },
      { lv: 80, title: '\u4e16\u754c\u4e4b\u6a39\u5728\u6d41\u8840', map: '\u6b21\u5143\u88c2\u7e2b\u4e2d\u7684\u7cbe\u9748\u5893\u7a74\uff08\u4e00\u822c\u602a\uff09\uff0b\u6df1\u6df5\u4e4b\u4e3b\u30fb\u63a5\u53d6\uff1a\u5996\u7cbe\u68ee\u6797 \u8ff7\u5e7b\u68ee\u6797\u4e4b\u6bcd',
        story: '\u8ff7\u5e7b\u68ee\u6797\u4e4b\u6bcd\uff1a\u300c\u6211\u5011\u5411\u5979\u7948\u79b1\u4e86\u5e7e\u5343\u5e74\uff0c\u5979\u56de\u61c9\u6211\u5011\u7684\u65b9\u5f0f\uff0c\u662f\u62ff\u8d70\u9019\u68f5\u6a39\u3002\u300d\u6a39\u7684\u4ee5\u592a\u6b63\u88ab\u62bd\u5411\u5929\u7a7a\u3002\u6839\u8108\u4e0a\u5f35\u8457\u4e00\u5c64\u5149\u9f8d\u7684\u7d50\u754c\u2014\u2014\u5967\u62c9\u5947\u91cc\u4e9e\u807d\u4e86\u795e\u8aed\uff0c\u66ff\u90a3\u9053\u5149\u5b88\u8457\u6a39\u6839\uff0c\u5979\u4ee5\u70ba\u81ea\u5df1\u5728\u4fdd\u8b77\u5b83\u3002\u6839\u9084\u9023\u8457\u6bcf\u4e00\u5ea7\u6751\u5b50\uff0c\u53ea\u8981\u6839\u9084\u5728\uff0c\u6751\u5b50\u5c31\u9084\u662f\u5b89\u5168\u7684\u3002',
        reqs: [req(Q.root, 40, TAIL), req(Q.heart, 3, TAIL)],
        first: [['afk_dim_xcrystal', 100], ['afk_rd_water', 3], ['afk_rd_sand', 10]] },
      { lv: 80, title: '\u6d41\u843d\u7570\u570b\u7684\u7a2e\u5b50', map: '\u6b21\u5143\u88c2\u7e2b\u4e2d\u7684\u65e5\u51fa\u4e4b\u570b \u6771\u4e4b\u5730\u3001\u897f\u4e4b\u5730\u3001\u5317\u4e4b\u5730\u3001\u57ce\u588e\uff08\u4e00\u822c\u602a\uff09\u30fb\u63a5\u53d6\uff1a\u5e0c\u57f9\u5229\u4e9e\u6751\u838a \u5e0c\u84ee\u6069',
        story: '\u5e0c\u84ee\u6069\uff1a\u300c\u6cb3\u7ae5\u8aaa\uff0c\u4ea4\u7d66\u7260\u5011\u7a2e\u5b50\u7684\u662f\u4e00\u500b\u6c34\u8272\u982d\u9aee\u7684\u5973\u4eba\uff0c\u773c\u775b\u5f88\u60b2\u50b7\u3002\u300d\u7576\u5e74\u88ab\u5077\u904b\u51fa\u570b\u7684\u4e16\u754c\u4e4b\u6a39\u7a2e\u5b50\uff0c\u662f\u5e2d\u7433\u8a17\u4ed8\u7d66\u7570\u570b\u7684\u5996\u602a\u5011\u85cf\u8d77\u4f86\u7684\u3002\u5728\u7570\u570b\u9577\u5927\u7684\u5206\u8eab\u4e0d\u8a8d\u5f97\u5929\u4e0a\u7684\u5149\uff0c\u6240\u4ee5\u5438\u4e0d\u8d70\u2014\u2014\u90a3\u662f\u5979\u7559\u7d66\u9019\u500b\u4e16\u754c\u7684\u5f8c\u8def\u3002',
        reqs: [req(Q.seed, 4, '\uff08\u6771\u4e4b\u5730\u3001\u897f\u4e4b\u5730\u3001\u5317\u4e4b\u5730\u3001\u57ce\u588e\u5404\u4e00\u9846\uff09' + TAIL), req(Q.charm, 60, TAIL)],
        first: [['afk_fate_unlock', 1], ['afk_rd_mirror', 20], ['afk_split_dust', 300]] },
      { lv: 80, title: '\u6c89\u9ed8\u7684\u5929\u4f7f', map: '\u6b21\u5143\u88c2\u7e2b\u4e2d\u7684\u50b2\u6162\u4e4b\u5854 91\uff5e100 \u6a13\uff08\u4e00\u822c\u602a\uff09\uff0b\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\uff08\u4efb\u4e00\u5f62\u614b\uff09\u30fb\u63a5\u53d6\uff1a\u5e2d\u7433\u795e\u6bbf \u534a\u8eab\u7684\u5e2d\u7433',
        story: '\u534a\u8eab\u7684\u5e2d\u7433\uff1a\u300c\u662f\u4ed6\u727d\u8457\u6211\u7684\u624b\u8d70\u4e0a\u90a3\u5ea7\u5854\u7684\u3002\u4ed6\u7684\u624b\u5728\u767c\u6296\u3002\u300d\u963f\u7d0d\u91d1\u7684\u865f\u89d2\uff0c\u662f\u5929\u4e0a\u5411\u4eba\u9593\u50b3\u8a71\u7528\u7684\u3002\u4e9e\u4e01\u7684\u796d\u53f8\u5011\u958b\u59cb\u5435\u67b6\u4e86\uff1a\u4e00\u6d3e\u8aaa\u5149\u6c92\u6709\u932f\uff0c\u53e6\u4e00\u6d3e\u7b2c\u4e00\u6b21\u5728\u7948\u79b1\u6642\u775c\u958b\u773c\u775b\u3002\u6253\u5012\u4ed6\uff0c\u8b93\u795e\u8aed\u50b3\u4e0d\u4e0b\u4f86\u3002',
        reqs: [req(Q.plume, 40, TAIL), req(Q.oracle, 5, '\uff08\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\u4efb\u4e00\u5f62\u614b\uff0c\u6bcf\u6b21\u6253\u5012\u5f97\u5230\u4e00\u4efd\uff09')],
        first: [['afk_rd_pick', 2], ['afk_rd_feather', 20], ['afk_time_mirror', 2]] },
      { lv: 80, title: '\u7b2c\u4e8c\u6b21\u8af8\u795e\u4e4b\u6230', map: '\u6b21\u5143\u88c2\u7e2b\u4e2d\u7684\u56db\u9f8d\u5de2\u7a74\u6216\u56db\u9f8d\u526f\u672c\u30fb\u88c2\u7e2b\uff08\u56db\u689d\u9f8d\u5404\u4e00\u6b21\uff09\u30fb\u63a5\u53d6\uff1a\u71c3\u67f3\u6751 \u5967\u62c9\u5947\u91cc\u4e9e\uff08\u4ea4\u4ed8\u6642\u968a\u4f0d\u88e1\u8981\u6709\u9f8d\u9a0e\u58eb\uff09',
        story: '\u5967\u62c9\u5947\u91cc\u4e9e\uff1a\u300c\u6211\u66ff\u90a3\u9053\u5149\u5b88\u4e86\u6a39\u6839\uff0c\u5b88\u5230\u6a39\u5feb\u6b7b\u4e86\uff0c\u624d\u77e5\u9053\u81ea\u5df1\u5b88\u7684\u662f\u8ab0\u3002\u300d\u5979\u64a4\u6389\u4e86\u6839\u8108\u4e0a\u7684\u7d50\u754c\u3002\u300c\u4e0a\u4e00\u6b21\uff0c\u6211\u6c42\u6bcd\u89aa\u4f4f\u624b\u3002\u9019\u4e00\u6b21\uff0c\u6211\u5011\u4e00\u8d77\u53eb\u53e6\u4e00\u4f4d\u4f4f\u624b\u3002\u300d\u53bb\u8acb\u56db\u689d\u9f8d\u9ede\u982d\uff1b\u9f8d\u4e0d\u6703\u628a\u9c57\u4ea4\u7d66\u6575\u4eba\u3002',
        reqs: [req(Q.assent, 4, '\uff08\u5b89\u5854\u745e\u65af\u3001\u6cd5\u5229\u6602\u3001\u5df4\u62c9\u5361\u65af\u3001\u6797\u5fb7\u62dc\u723e\u5404\u4e00\u7247\uff09')],
        first: [['afk_fate_unlock', 2], ['afk_dim_xcrystal', 200], ['afk_rd_scale', 10]],
        onDone: function () { var t = ['<span class="afk-lore" style="color:#fcd34d">\u666e\u6d1b\u51f1\u723e\uff1a\u300c\u9f8d\u9a0e\u58eb\u5b88\u4e86\u9019\u68f5\u6a39\u5e7e\u767e\u5e74\uff0c\u539f\u4f86\u662f\u5728\u7b49\u4eca\u5929\u3002\u300d</span>', '<span class="afk-lore" style="color:#cbd5e1">\u5929\u7a7a\u88c2\u958b\u4e86\u3002\u4e00\u9053\u5149\u7b46\u76f4\u5730\u843d\u5411\u56db\u9f8d\u2014\u2014\u5967\u62c9\u5947\u91cc\u4e9e\u5f35\u958b\u7fc5\u8180\u64cb\u5728\u524d\u9762\u3002\u5149\u6563\u53bb\u7684\u6642\u5019\uff0c\u5979\u5df2\u7d93\u4e0d\u5728\u4e86\u3002</span>', '<span class="afk-lore" style="color:#cbd5e1">\u88c2\u7e2b\u7684\u53e6\u4e00\u908a\u6709\u661f\u661f\uff0c\u4e0d\u662f\u4f60\u8a8d\u5f97\u7684\u4efb\u4f55\u4e00\u9846\u3002</span>']; t.forEach(function (h, i) { setTimeout(function () { sys(h); }, 800 + i * 900); }); } },
      { lv: 80, title: '\u8aaa\u66f8\u4eba\u7684\u7b11', map: '\u6f02\u6d41\u7684\u5893\u8239 \u6df1\u6df5\u7684\u5927\u738b\u70cf\u8cca\uff0b\u661f\u589c\u7684\u796d\u58c7 \u661f\u8755\u8005 \u827e\u65af\u5d14\u4e9e\u30fb\u63a5\u53d6\uff1a\u5e2d\u7433\u795e\u6bbf \u7121\u540d\u7684\u8aaa\u66f8\u4eba',
        story: '\u8aaa\u66f8\u4eba\uff1a\u300c\u4eba\u985e\u6539\u5beb\u904e\u4e00\u6b21\u795e\u8a71\uff0c\u6211\u7b11\u4e86\u3002\u9019\u4e00\u6b21\u6539\u5beb\u7684\u662f\u795e\u81ea\u5df1\uff0c\u6211\u7b11\u4e0d\u51fa\u4f86\u3002\u300d\u4ed6\u8aaa\u6545\u4e8b\u6563\u843d\u5728\u5169\u500b\u5730\u65b9\uff1a\u4e00\u8258\u5f80\u5929\u7a7a\u53e6\u4e00\u908a\u5212\u7684\u8239\uff0c\u548c\u4e00\u9846\u5f9e\u5929\u4e0a\u6389\u4e0b\u4f86\u7684\u661f\u3002\u628a\u90a3\u5169\u9801\u5e36\u56de\u4f86\uff0c\u4ed6\u5c31\u628a\u7d50\u5c40\u8b1b\u7d66\u4f60\u807d\u3002',
        reqs: [req(Q.log, 1), req(Q.page, 1)],
        first: [['afk_fate_unlock', 1], ['afk_star_core', 15], ['afk_merge_dust', 10]],
        onDone: function () { var t = ['<span class="afk-lore" style="color:#a5f3fc">\u534a\u8eab\u7684\u5e2d\u7433\u628a\u624b\u4f38\u9032\u6c34\u88e1\uff0c\u6488\u8d77\u4e00\u7247\u71d2\u7126\u7684\u9f8d\u9c57\u3002\u300c\u59b3\u66ff\u6211\u64cb\u904e\u4e00\u6b21\u5149\u3002\u9019\u4e00\u6b21\uff0c\u63db\u6211\u3002\u300d</span>', '<span class="afk-lore" style="color:#fcd34d">\u5967\u62c9\u5947\u91cc\u4e9e\u775c\u958b\u773c\u775b\u3002\u71c3\u67f3\u6751\u7684\u5929\u7a7a\uff0c\u4e0b\u4e86\u7b2c\u4e00\u5834\u96e8\u3002</span>']; t.forEach(function (h, i) { setTimeout(function () { sys(h); }, 2200 + i * 900); }); } }
    ]
  });

  
  var eva = L.defineLine({
    id: 'evaq', name: '\u4f0a\u5a03\u7684\u6c34', hostIds: ['npc_lumiel'], hostN: '\u7409\u7c73\u57c3\u723e',
    intro: '\u300c\u5973\u795e\u6700\u8fd1\u4e0d\u592a\u8aaa\u8a71\u4e86\u3002\u300d\u53d7\u4f0a\u5a03\u7737\u9867\u7684\u935b\u8005\u7409\u7c73\u57c3\u723e\u8aaa\uff0c\u6d77\u97f3\u7684\u6c34\u4e95\u88e1\uff0c\u958b\u59cb\u6d6e\u8d77\u4e0d\u8a72\u6709\u7684\u5149\u3002\uff08\u5b8c\u6210\u300c\u541e\u566c\u5929\u7a7a\u7684\u5149\u300d\u7b2c 3 \u7ae0\u5f8c\u63a5\u53d6\uff1b\u4efb\u52d9\u9053\u5177\u53ea\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\u53d6\u5f97\uff09',
    outro: '\u4f0a\u5a03\uff1a\u300c\u6211\u66ff\u5979\u7ba1\u4e86\u5e7e\u5343\u5e74\u7684\u6c34\uff0c\u7ba1\u5230\u5fd8\u4e86\u6c34\u662f\u8ab0\u7684\u3002\u300d\u6c34\u8272\u982d\u9aee\u7684\u5973\u4eba\u7ad9\u5728\u5979\u8eab\u5f8c\uff0c\u6c92\u6709\u8aaa\u8a71\uff0c\u53ea\u662f\u628a\u5979\u6276\u4e86\u8d77\u4f86\u3002',
    chapters: [
      { lv: 80, title: '\u6c34\u4e4b\u6b0a\u67c4', map: '\u6b21\u5143\u88c2\u7e2b\u4e2d\u7684\u4f0a\u5a03\u738b\u570b\uff08\u4e00\u822c\u602a\uff09\uff0b\u5012\u5f71\u8ff4\u5eca \u6620\u7167\u8005 \u7c73\u83c8\u30fb\u63a5\u53d6\uff1a\u6d77\u97f3 \u7409\u7c73\u57c3\u723e',
        story: '\u7409\u7c73\u57c3\u723e\uff1a\u300c\u5973\u795e\u628a\u6c34\u4e4b\u6b0a\u67c4\u63e1\u5f97\u5f88\u7dca\uff0c\u53ef\u662f\u6c34\u4e0d\u807d\u5979\u7684\u3002\u300d\u4f0a\u5a03\u738b\u570b\u7684\u6c34\u5e95\u6c89\u8457\u4e00\u5c64\u91d1\u5149\u2014\u2014\u4f0a\u5a03\u63e1\u8457\u7684\uff0c\u662f\u5f9e\u5e2d\u7433\u624b\u88e1\u62ff\u8d70\u7684\u6b0a\u67c4\u3002\u5012\u5f71\u8ff4\u5eca\u6700\u6df1\u8655\u6709\u4e00\u9762\u93e1\u5b50\uff0c\u7167\u5f97\u51fa\u6bcf\u4e00\u500b\u4eba\uff0c\u552f\u7368\u7167\u4e0d\u51fa\u62ff\u8457\u5b83\u7684\u4eba\u3002\u5e36\u56de\u4f86\u7d66\u5973\u795e\u770b\u3002',
        reqs: [req(Q.evaw, 40, TAIL), req(Q.refl, 1, '\uff08\u5012\u5f71\u8ff4\u5eca \u6620\u7167\u8005 \u7c73\u83c8\uff09')],
        first: [['afk_rd_neptune', 30], ['afk_rd_water', 5]] },
      { lv: 80, title: '\u5973\u795e\u7684\u528d', map: '\u6b21\u5143\u88c2\u7e2b\u4e2d\u7684\u50b2\u6162\u4e4b\u5854\u9802 \u571f\u3001\u6c34\u3001\u98a8\u3001\u706b\u7cbe\u9748\u738b\uff08\u5404\u4e00\u6b21\uff09\u30fb\u63a5\u53d6\uff1a\u6d77\u97f3 \u7409\u7c73\u57c3\u723e',
        story: '\u4f0a\u5a03\uff1a\u300c\u5982\u679c\u6211\u662f\u5080\u5121\uff0c\u90a3\u5c31\u8b93\u6211\u89aa\u624b\u65ac\u65b7\u7dda\u3002\u300d\u5979\u8981\u53bb\u6b7b\u4ea1\u4e4b\u6d77\uff0c\u6bba\u6389\u5269\u4e0b\u7684\u90a3\u4e00\u534a\u5e2d\u7433\uff0c\u8b49\u660e\u81ea\u5df1\u4e0d\u662f\u8ab0\u7684\u624b\u3002\u5e15\u683c\u91cc\u5967\u3001\u746a\u666e\u52d2\u3001\u838e\u54c8\u6514\u5728\u6d77\u908a\uff0c\u8aaa\u66f8\u4eba\u4e5f\u4f86\u4e86\u3002\u56db\u4f4d\u7cbe\u9748\u738b\u5beb\u4e0b\u8b49\u8a00\uff1a\u6c34\u4e4b\u6b0a\u67c4\u662f\u88ab\u4e00\u9053\u5149\u5f9e\u5e2d\u7433\u624b\u88e1\u5207\u4e0b\u4f86\uff0c\u518d\u653e\u9032\u4f0a\u5a03\u638c\u5fc3\u7684\u3002',
        reqs: [req(Q.oath, 4, '\uff08\u571f\u3001\u6c34\u3001\u98a8\u3001\u706b\u7cbe\u9748\u738b\u5404\u4e00\u4efd\uff09' + TAIL)],
        first: [['afk_fate_unlock', 1], ['afk_dim_xcrystal', 200]] },
      { lv: 80, title: '\u6c34\u56de\u5230\u6c34\u88e1', map: '\u6b21\u5143\u88c2\u7e2b\u4e2d\u7684\u4f0a\u5a03\u738b\u570b\uff08\u4e00\u822c\u602a\uff09\uff0b\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\uff08\u4efb\u4e00\u5f62\u614b\uff09\u30fb\u63a5\u53d6\uff1a\u6d77\u97f3 \u7409\u7c73\u57c3\u723e',
        story: '\u4f0a\u5a03\uff1a\u300c\u628a\u795e\u8aed\u62ff\u4f86\uff0c\u6211\u8981\u89aa\u773c\u770b\u3002\u300d\u795e\u8aed\u4e0a\u5beb\u8457\u5979\u7684\u540d\u5b57\uff0c\u5beb\u5728\u300c\u53ef\u4ee5\u6368\u68c4\u300d\u90a3\u4e00\u6b04\u3002\u5979\u628a\u6b0a\u67c4\u9084\u7d66\u4e86\u6c34\uff0c\u8f49\u8eab\u5c0d\u8457\u5929\u7a7a\u8209\u8d77\u528d\u2014\u2014\u90a3\u9053\u5149\u6bd4\u528d\u5feb\u3002\u4f0a\u5a03\u738b\u570b\u4e0b\u4e86\u5f88\u4e45\u7684\u96e8\uff0c\u96e8\u6c34\u662f\u9ed1\u7684\uff0c\u8ddf\u5922\u88e1\u4e00\u6a23\u3002',
        reqs: [req(Q.tear, 30, TAIL), req(Q.word, 1, '\uff08\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\u4efb\u4e00\u5f62\u614b\uff09')],
        first: [['afk_time_mirror', 3], ['afk_merge_dust', 10], ['afk_fate_unlock', 1]],
        onDone: function () { var t = ['<span class="afk-lore" style="color:#a5f3fc">\u534a\u8eab\u7684\u5e2d\u7433\u5728\u96e8\u88e1\u8e72\u4e0b\u4f86\uff0c\u6367\u8d77\u4e00\u638c\u9ed1\u8272\u7684\u6c34\uff1a\u300c\u59b9\u59b9\uff0c\u8a72\u9192\u4e86\u3002\u300d</span>', '<span class="afk-lore" style="color:#cbd5e1">\u6d77\u97f3\u7684\u6c34\u4e95\u88e1\uff0c\u5149\u6c89\u4e0b\u53bb\u4e86\u3002</span>']; t.forEach(function (h, i) { setTimeout(function () { sys(h); }, 1500 + i * 900); }); } }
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
    if (classic(p)) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u9019\u689d\u5287\u60c5\u3002';
    if (Math.floor(p.rebirth || 0) < 2) return '\u8981\u5b8c\u6210\u4e8c\u6b21\u8f49\u751f\u3002';
    if (!t3win(p)) return '\u8981\u5148\u6253\u8d0f\u7d42\u7109\u7b2c\u4e09\u968e\u5c64\u3001\u80fd\u8e0f\u9032\u6b21\u5143\u88c2\u7e2b\uff0c\u624d\u80fd\u63a5\u9019\u689d\u5287\u60c5\u3002';
    if (!opened(p)) return '\u5148\u9032\u4e00\u6b21\u6b21\u5143\u88c2\u7e2b\uff08\u5e2d\u7433\u795e\u6bbf \u88c2\u7e2b\u7684\u5b88\u9580\u4eba\uff09\u3002';
    if (x.l === 'riftq' && x.i === 3 && !halfOn(p)) return '\u534a\u8eab\u7684\u5e2d\u7433\u9084\u6c92\u6709\u9192\u4f86\u3002\uff08\u8981\u5148\u5728\u7d42\u7109\u7b2c\u4e09\u968e\u5c64\u770b\u904e\u771f\u76f8\uff09';
    if (x.l === 'evaq' && x.i === 0 && trialQStateFor(p, keyR(2, p)) !== 2) return '\u7409\u7c73\u57c3\u723e\uff1a\u300c\u5973\u795e\u4e0d\u898b\u5916\u4eba\u3002\u300d\uff08\u8981\u5148\u5b8c\u6210\u300c\u541e\u566c\u5929\u7a7a\u7684\u5149\u300d\u7b2c 3 \u7ae0\uff09';
    return '';
  };
  (W.__afkQGates = W.__afkQGates || []).push(function (key, p) { var x = idxOf(key); return x && p ? gate(x, p) : ''; });   
  if (typeof W.trialQAccept === 'function') {
    var oAcc = W.trialQAccept;
    W.trialQAccept = function (key) {
      var x = idxOf(key), p = P();
      if (x && p) { var why = gate(x, p); if (why) { sys('<span class="text-amber-300">' + esc(why) + '</span>'); try { W.alert('\u9084\u4e0d\u80fd\u63a5\u9019\u500b\u4efb\u52d9\uff1a' + why); } catch (e) {} return; } }   
      
      if (x && p && x.l === 'riftq' && x.i === 3 && !p.afkTruth && W.__afkTruthTalk) { try { setTimeout(function () { W.__afkTruthTalk(p); }, 800); } catch (e) {} }
      return oAcc.apply(this, arguments);
    };
  }
  if (typeof W.trialQComplete === 'function') {
    var oDone = W.trialQComplete;
    W.trialQComplete = function (key) {
      var x = idxOf(key), p = P();
      if (x && p && x.l === 'riftq' && x.i === 4 && trialQState(key) === 1 && !hasDK(p)) { sys('<span class="text-amber-300">\u5967\u62c9\u5947\u91cc\u4e9e\uff1a\u300c\u9019\u4ef6\u4e8b\uff0c\u8981\u6709\u9f8d\u9a0e\u58eb\u5728\u5834\u898b\u8b49\u3002\u300d\uff08\u4f60\u672c\u4eba\u6216\u51fa\u6230\u7684\u50ad\u5175\u8981\u6709\u9f8d\u9a0e\u58eb\uff09</span>'); return; }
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
    sys('<span style="color:#67e8f9">\u2726 ' + esc(ln.name) + '\uff1a\u53d6\u5f97 ' + esc(d.n || id) + '\uff08' + Math.min(have(id), needOf(id)) + '\uff0f' + needOf(id) + '\uff09' + (why ? '\u30fb' + esc(why) : '') + '</span>');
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
      if (s.stay >= 600) { s.stay = 0; giveOne(p, 'afk_rq_stay', '\u6490\u904e 10 \u5206\u9418'); }
    } catch (e) {}
  }, 1000);

  
  L.addNpc('town_sherine', { id: HALF_ID, n: HALF_N, title: '\u5287\u60c5', type: 'quest', classicHide: true,
    d: '\u6c34\u5f71\u51dd\u6210\u7684\u5973\u4eba\uff0c\u53ea\u6709\u534a\u908a\u8eab\u5b50\u3002\u5979\u8aaa\u81ea\u5df1\u662f\u9084\u9192\u8457\u7684\u90a3\u4e00\u534a\u3002' }, null, [44, 40]);
  try { if (typeof NPC_FEMALE_IDS !== 'undefined') NPC_FEMALE_IDS.add(HALF_ID); } catch (e) {}   
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try {
        if (npcId === HALF_ID) { var div = document.getElementById('interaction-content'), p = P(); if (div && p && !halfOn(p)) div.innerHTML = '<div class="text-sm text-slate-400">\u6c34\u9762\u6643\u4e86\u4e00\u4e0b\uff0c\u4ec0\u9ebc\u4e5f\u6c92\u6709\u3002</div>'; }
      } catch (e) {}
      return r;
    };
  }

  
  var undoEarly = function () {
    var p = P(); if (!p || !p.trialQ || opened(p)) return;
    var n = 0;
    Object.keys(p.trialQ).forEach(function (k) { if (/^afkL_(riftq|evaq)_/.test(k) && p.trialQ[k] === 1) { delete p.trialQ[k]; n++; } });
    if (n) sys('<span class="text-amber-300">\u300c\u541e\u566c\u5929\u7a7a\u7684\u5149\u300d\u8981\u6253\u8d0f\u7d42\u7109\u7b2c\u4e09\u968e\u5c64\u3001\u80fd\u8e0f\u9032\u6b21\u5143\u88c2\u7e2b\u5f8c\u624d\u80fd\u63a5\uff0c\u5df2\u7d93\u5148\u9000\u56de\u672a\u63a5\uff1b\u689d\u4ef6\u9054\u6210\u5f8c\u518d\u5230\u6b21\u5143\u88c2\u9699\u63a5\u53d6\u3002</span>');
  };
  if (typeof W.loadGame === 'function') {
    var oLoad = W.loadGame;
    W.loadGame = function () { var r = oLoad.apply(this, arguments); try { undoEarly(); } catch (e) {} return r; };
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  }
  setTimeout(function () { try { undoEarly(); } catch (e) {} }, 0);

  W.AFK_RIFTQ = { undoEarly: undoEarly, t3win: t3win, line: line, eva: eva, keyR: keyR, keyE: keyE, gate: gate, rule: RULE, onKill: onKill, hasDK: hasDK, halfOn: halfOn };
  console.log('[AFK-riftquest] \u5df2\u555f\u7528\uff1a\u300c\u541e\u566c\u5929\u7a7a\u7684\u5149\u300d6 \u7ae0\uff0b\u300c\u4f0a\u5a03\u7684\u6c34\u300d3 \u7ae0');
})();

}catch(e){try{console.error("[pack] afk-riftquest.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'relicnewfx', name: '\u907a\u7269\u65b0\u7279\u6548', group: '\u904a\u6232\u73a9\u6cd5', desc: '\u5ac9\u5992\u3001\u660f\u8ff7\u547d\u4e2d\u3001\u65bd\u6cd5\u901f\u5ea6\u3001\u4fe1\u5ff5\u3001\u8fd1\uff0f\u9060\u8ddd\u96e2\u6e1b\u50b7\u3001\u731c\u5fcc' });
  if (T && !T.enabled('relicnewfx')) return;
  var N = function (x) { return Number(x) || 0; };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var ms = function () { return Date.now(); };
  var log = function (h) { try { if (typeof logCombat === 'function' && !(typeof state !== 'undefined' && state.ff)) logCombat(h, 'player-special'); } catch (e) {} };
  var tag = function (t, c) { return '<span class="font-bold" style="color:' + c + '">\u3010' + t + '\u3011</span>'; };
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
  var ranged = function (m) { return !!(m && /\u5f13|\u5c04\u624b|\u5f29|\u6295\u64f2|\u72d9\u64ca|\u69cd\u624b/.test(m.n || '')); };

  
  var hookEv = function () {
    var g = W.LineageGrowth; if (!g || typeof g.event !== 'function' || g.__afkNewFx) return; var o = g.event;
    g.event = function (name, c) {
      var r = o.apply(this, arguments);
      try {
        if (name === 'afterHit' && c && inParty(c.actor) && alive(c.target)) {
          var v = collect(c.actor); if (v && v.envyC > 0 && Math.random() < v.envyC) { var t = c.target, cur = t._afkEnvy && t._afkEnvy.u > ms() ? t._afkEnvy.p : 0; if (!cur) log(tag('\u5ac9\u5992', '#4ade80') + (t.n || '') + '\u53d7\u5230\u7684\u50b7\u5bb3 +' + Math.round(v.envyP * 100) + '%\uff085 \u79d2\uff09\u3002'); t._afkEnvy = { u: ms() + 5000, p: Math.max(cur, v.envyP) }; }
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
        else if (f.faithC > 0 && Math.random() < f.faithC) { ent._afkFaith = { u: ms() + 3000, p: f.faithP }; if (ent === P()) log(tag('\u4fe1\u5ff5', '#fde68a') + '3 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + Math.round(f.faithP * 100) + '%\u3002'); }
        if (f.doubt > 0 && alive(mob) && !((mob._afkDoubtCd || 0) > ms()) && Math.random() < f.doubt) {
          mob._afkDoubtCd = ms() + 10000; var sec = mob.boss ? 0.5 : 2;
          mob._atkCd = Math.max(N(mob._atkCd), sec * 10);
          try { var api = W.AFK_RELIC_RUNTIME && W.AFK_RELIC_RUNTIME.api; if (api && api.status) api.status(mob, 'attackDelay', sec, 1); } catch (e2) {}
          if (ent === P()) log(tag('\u731c\u5fcc', '#86efac') + (mob.n || '') + ' ' + sec + ' \u79d2\u5167\u7121\u6cd5\u653b\u64ca\u3002');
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
    relic_kaira_hood: { n: '\u9060\u8ddd\u96e2\u6e1b\u50b7', fx: function (s) { return [['rDR', PCT(0.04)[s]]]; }, t: function (s) { return '\u53d7\u5230\u7684\u9060\u8ddd\u96e2\u50b7\u5bb3 \u2212' + r1(PCT(4)[s]) + '%'; } },
    relic_guardian_riddle: { n: '\u9060\u8ddd\u96e2\u6e1b\u50b7', fx: function (s) { return [['rDR', PCT(0.03)[s]]]; }, t: function (s) { return '\u53d7\u5230\u7684\u9060\u8ddd\u96e2\u50b7\u5bb3 \u2212' + r1(PCT(3)[s]) + '%'; } },
    relic_steel_bulwark: { n: '\u8fd1\u8ddd\u96e2\u6e1b\u50b7', fx: function (s) { return [['mDR', PCT(0.04)[s]]]; }, t: function (s) { return '\u53d7\u5230\u7684\u8fd1\u8ddd\u96e2\u50b7\u5bb3 \u2212' + r1(PCT(4)[s]) + '%'; } },
    relic_high_lizard_armguard: { n: '\u8fd1\uff0f\u9060\u8ddd\u96e2\u6e1b\u50b7', fx: function (s) { return [['rDR', PCT(0.03)[s]], ['mDR', PCT(0.03)[s]]]; }, t: function (s) { return '\u53d7\u5230\u7684\u8fd1\u8ddd\u96e2\u3001\u9060\u8ddd\u96e2\u50b7\u5bb3\u5404 \u2212' + r1(PCT(3)[s]) + '%'; } },
    relic_kurt_shield: { n: '\u4fe1\u5ff5', fx: function (s) { return [['faith', CH(0.02)[s], [0.3, 0.3, 0.35, 0.4, 0.5][s]]]; }, t: function (s) { return '\u300c\u4fe1\u5ff5\u300d\u53d7\u5230\u653b\u64ca\u6642 ' + r1(CH(2)[s]) + '% \u6a5f\u7387\uff0c3 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + [30, 30, 35, 40, 50][s] + '%'; } },
    relic_mud_jar: { n: '\u4fe1\u5ff5', fx: function (s) { return [['faith', CH(0.02)[s], [0.3, 0.3, 0.35, 0.4, 0.5][s]]]; }, t: function (s) { return '\u300c\u4fe1\u5ff5\u300d\u53d7\u5230\u653b\u64ca\u6642 ' + r1(CH(2)[s]) + '% \u6a5f\u7387\uff0c3 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + [30, 30, 35, 40, 50][s] + '%'; } },
    relic_mage_scrap_note: { n: '\u65bd\u6cd5\u901f\u5ea6', fx: function (s) { return [['cast', PCT(0.04)[s]]]; }, t: function (s) { return '\u65bd\u6cd5\u9593\u9694 \u2212' + r1(PCT(4)[s]) + '%'; } },
    relic_broken_halfhelm: { n: '\u65bd\u6cd5\u901f\u5ea6', fx: function (s) { return [['cast', PCT(0.03)[s]]]; }, t: function (s) { return '\u65bd\u6cd5\u9593\u9694 \u2212' + r1(PCT(3)[s]) + '%'; } },
    relic_goat_demon_feet: { n: '\u660f\u8ff7\u547d\u4e2d', fx: function (s) { return [['stunHit', [2, 3, 3, 5, 7][s]]]; }, t: function (s) { return '\u660f\u8ff7\u547d\u4e2d +' + [2, 3, 3, 5, 7][s]; } },
    relic_orc_gloves: { n: '\u660f\u8ff7\u547d\u4e2d', fx: function (s) { return [['stunHit', [2, 3, 3, 5, 7][s]]]; }, t: function (s) { return '\u660f\u8ff7\u547d\u4e2d +' + [2, 3, 3, 5, 7][s]; } },
    relic_beagle_nose: { n: '\u5ac9\u5992', fx: function (s) { return [['envy', CH(0.03)[s], PCT(0.10)[s]]]; }, t: function (s) { return '\u300c\u5ac9\u5992\u300d\u653b\u64ca\u547d\u4e2d\u6642 ' + r1(CH(3)[s]) + '% \u6a5f\u7387\uff0c\u76ee\u6a19 5 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +' + r1(PCT(10)[s]) + '%'; } },
    relic_ohm_shackle: { n: '\u731c\u5fcc', fx: function (s) { return [['doubt', CH(0.02)[s]]]; }, t: function (s) { return '\u300c\u731c\u5fcc\u300d\u53d7\u5230\u653b\u64ca\u6642 ' + r1(CH(2)[s]) + '% \u6a5f\u7387\uff0c\u653b\u64ca\u8005 2 \u79d2\u5167\u7121\u6cd5\u653b\u64ca\uff08\u982d\u76ee 0.5 \u79d2\uff09'; } }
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
    (W.AFK_RELIC_CATALOG || []).forEach(function (c) { var o = OLD[c.key]; if (!o || c._newfx) return; c._newfx = 1; FIELDS.forEach(function (f, i) { if (c[f]) c[f] = String(c[f]).replace(/[\u3002\uff1b\s]*$/, '') + '\uff1b' + o.t(i) + '\u3002'; }); });
  } catch (e) {}

  W.__afkNewFx = { add: add, collect: collect, OLD: OLD, CAP: CAP };
})();

}catch(e){try{console.error("[pack] afk-relic-newfx.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
