 
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('dreamhell')) return;
  if (typeof DB === 'undefined' || typeof window.applySherineBuff !== 'function' || typeof window.killMob !== 'function') {
    try { console.warn('[AFK-dreamhell] 找不到核心函式，未啟用'); } catch (e) {}
    return;
  }

  
  var ITEMS = {
    afk_dream_crystal: { n: '夢艷結晶', c: 'text-fuchsia-300', d: '惡夢裡開出的花，凝成一顆妖豔的結晶，摸起來仍是溫的。昇華支配的材料。（席琳夢域鏡：一般怪隨機掉落、頭目必掉）' },
    afk_hell_essence: { n: '地獄精華', c: 'text-red-400', d: '地獄之主心臟裡淬出的一滴精華，靠近時能聽見遙遠的哀嚎。昇華支配的材料；20 個可在哈瑪大師合成至暗星塵。（席琳夢域鏡頭目必掉）' },
    afk_contempt_earth: { n: '滅魔蔑視水晶(地)', c: 'text-amber-300', d: '吞下安塔瑞斯怒火的大地水晶，對一切魔力都不屑一顧。昇華支配的材料。（被侵蝕的瘋狂安塔瑞斯、席琳夢域鏡 80 級以上的頭目；碎片 100 個合成）' },
    afk_contempt_water: { n: '滅魔蔑視水晶(水)', c: 'text-sky-300', d: '凍住法利昂潮息的水之水晶，對一切魔力都不屑一顧。昇華支配的材料。（破滅的瘋狂法利昂、席琳夢域鏡 80 級以上的頭目；碎片 100 個合成）' },
    afk_contempt_wind: { n: '滅魔蔑視水晶(風)', c: 'text-emerald-300', d: '封著林德拜爾風暴的水晶，對一切魔力都不屑一顧。昇華支配的材料。（災厄的瘋狂林德拜爾、席琳夢域鏡 80 級以上的頭目；碎片 100 個合成）' },
    afk_contempt_fire: { n: '滅魔蔑視水晶(火)', c: 'text-orange-400', d: '燒著巴拉卡斯烈焰的水晶，對一切魔力都不屑一顧。昇華支配的材料。（深淵的瘋狂巴拉卡斯、席琳夢域鏡 80 級以上的頭目；碎片 100 個合成）' },
    afk_dark_stardust: { n: '至暗星塵', c: 'text-violet-300', d: '把地獄的精華壓碎、再壓碎，最後只剩比夜更暗的星塵。以 20 個地獄精華合成（成功率 70%），昇華支配升級的材料。' },
    afk_dream_dust: { n: '夢域塵', c: 'text-pink-300', d: '從暗夢星迴帶回的夢之塵，撒在爐火上，命運便會偏向你一點。每顆使昇華支配成功率 +10%，一次最多 5 顆。' },
    afk_abyss_key: { n: '境滅亡域鑰匙', c: 'text-rose-400', d: '刻著四大龍紋章的鑰匙，據說能打開「境界盡頭」的門。四大龍副本（侵蝕安塔瑞斯、破滅法利昂、災厄林德拜爾、深淵巴拉卡斯）掉落（瘋狂席琳 0.01%、席琳夢域鏡 1%；暗夢星迴頭目也會掉）。昇華支配 +5 的材料。' },
    afk_contempt_shard: { n: '滅魔蔑視水晶碎片', c: 'text-amber-200', d: '滅魔水晶崩落的碎屑，仍倔強地排斥著魔力。席琳夢域鏡的一般怪固定 1% 掉落。100 個可在哈瑪大師合成 1 顆指定屬性的滅魔蔑視水晶。' },
    afk_ts_contempt_earth: { n: '滅魔蔑視水晶(地)(時空)', c: 'text-amber-300', d: '被時空扭曲過的水晶，影子總是比本體慢半拍。暗夢星迴頭目掉落；集齊六種時空材料可開啟「時空裂痕-冥王域」。' },
    afk_ts_contempt_water: { n: '滅魔蔑視水晶(水)(時空)', c: 'text-sky-300', d: '被時空扭曲過的水晶，影子總是比本體慢半拍。暗夢星迴頭目掉落；集齊六種時空材料可開啟「時空裂痕-冥王域」。' },
    afk_ts_contempt_wind: { n: '滅魔蔑視水晶(風)(時空)', c: 'text-emerald-300', d: '被時空扭曲過的水晶，影子總是比本體慢半拍。暗夢星迴頭目掉落；集齊六種時空材料可開啟「時空裂痕-冥王域」。' },
    afk_ts_contempt_fire: { n: '滅魔蔑視水晶(火)(時空)', c: 'text-orange-400', d: '被時空扭曲過的水晶，影子總是比本體慢半拍。暗夢星迴頭目掉落；集齊六種時空材料可開啟「時空裂痕-冥王域」。' },
    afk_ts_dark_stardust: { n: '暗星塵(時空)', c: 'text-violet-300', d: '在裂隙裡逆著時間閃爍的星塵。暗夢星迴頭目掉落；集齊六種時空材料可開啟「時空裂痕-冥王域」。' },
    afk_ts_dream_dust: { n: '夢域塵(時空)', c: 'text-pink-300', d: '不屬於這個時代的夢之塵，觸碰時會短暫看見前世。暗夢星迴頭目掉落；集齊六種時空材料可開啟「時空裂痕-冥王域」。' },
    afk_cancel_scroll: { n: '相消術卷軸', c: 'text-emerald-300', d: '寫著古老相消咒文的卷軸，能讓任何聖光瞬間黯淡。哈瑪大師販售（10 龍鑽）。帶在身上時，暗夢星迴的頭目一張開聖結界就會自動使用 1 張把它打破。' },
    afk_asc_stone_wpn: { n: '昇華支配強化石(武器)', c: 'text-fuchsia-300', d: '浸透支配意志的強化石，能讓兵刃心甘情願地臣服。在哈瑪大師對遺物武器做昇華支配 +1～+5 時使用：不需要其他材料、必定成功。' },
    afk_asc_stone_arm: { n: '昇華支配強化石(防具)', c: 'text-fuchsia-300', d: '浸透支配意志的強化石，能讓鎧甲心甘情願地臣服。在哈瑪大師對遺物防具做昇華支配 +1～+5 時使用：不需要其他材料、必定成功。' },
    afk_asc_stone_acc: { n: '昇華支配強化石(飾品)', c: 'text-fuchsia-300', d: '浸透支配意志的強化石，能讓飾品心甘情願地臣服。在哈瑪大師對遺物飾品做昇華支配 +1～+5 時使用：不需要其他材料、必定成功。' },
    afk_asc_shard: { n: '昇華支配碎片', c: 'text-fuchsia-200', d: '強化石碎裂後殘留的意志，仍在尋找可以支配的東西。白金卡收集全滿後，席琳夢域鏡每殺一隻 0.1% 掉落。100 個可在哈瑪大師換一顆自選的昇華支配強化石。' }
  };
  Object.keys(ITEMS).forEach(function (id) {
    if (DB.items[id]) return;
    var x = ITEMS[id];
    DB.items[id] = { n: x.n, type: 'etc', p: 0, c: x.c, noUse: true, gachaWeight: 0, d: x.d, img: 'assets/icons/items/' + x.n + '.png' };   
  });
  var CONTEMPT = ['afk_contempt_earth', 'afk_contempt_water', 'afk_contempt_wind', 'afk_contempt_fire'];
  
  var CORRUPT_MAPS = ['antharas_nest_1', 'antharas_nest_2', 'antharas_nest_3', 'antharas_lair'];
  window.__afkCorruptDragonMaps = CORRUPT_MAPS;

  var dreamOn = function () { return !!(typeof player !== 'undefined' && player && player.sherineDream && player.sherineMad); };

  
  var scaleAtk = function (o, k) {
    if (!o) return o;
    if (Array.isArray(o.dmg) && o.dmg.length >= 2) o.dmg = [Math.max(1, Math.round(o.dmg[0] * k)), o.dmg[1]];
    if (typeof o.db === 'number') o.db = Math.round(o.db * k);
    return o;
  };
  var scaleDot = function (sk, k) {
    if (!sk) return;
    if (typeof sk.d === 'number' && sk.type && /poison|burn|scald|bleed/.test(sk.type)) sk.d = Math.round(sk.d * k);
    if (sk.sec && typeof sk.sec.d === 'number') sk.sec.d = Math.round(sk.sec.d * k);
  };
  var ANT_STAGE = { ant_antharas_eroded: 1, ant_antharas_fury: 2, ant_antharas_mad: 3, ant_antharas_s4: 4, ant_antharas_s5: 5, ant_antharas_s6: 6, ant_antharas_s7: 7 };
  var stageByName = null;
  var dragonStage = function (m) {
    if (!m) return 0;
    if (!stageByName) {
      stageByName = {};
      Object.keys(DB.mobs).forEach(function (id) { var k = ANT_STAGE[id] || (function () { var mm = /^cr_[a-z]+_d([1-7])$/.exec(id); return mm ? Number(mm[1]) : 0; })(); if (k && DB.mobs[id] && DB.mobs[id].n) stageByName[DB.mobs[id].n] = k; });
    }
    return stageByName[m.n] || 0;
  };
  
  var DREAM_EVA = 20, EVA_HIT = 800, EVA_HIT_CUT = 2;
  if (typeof window.__afkDreamEvaReduce !== 'function') window.__afkDreamEvaReduce = function () { return 0; };
  var panelHitOf = function (a) {
    var d = a && a.d; if (!d) return 0;
    var e = a.eq && a.eq.wpn, w = e && DB.items[e.id], r = !!(w && (w.isBow || w.ranged));
    return (Number(r ? d.rangedHit : d.meleeHit) || 0) + (Number(d.extraHit) || 0);
  };
  var dreamEvaFor = function (a, m) {
    if (!m || !m._dreamEva) return 0;
    var v = m._dreamEva - (panelHitOf(a) >= EVA_HIT ? EVA_HIT_CUT : 0);
    try { v -= Number(window.__afkDreamEvaReduce(a, m)) || 0; } catch (e) {}
    return Math.max(0, Math.min(m._dreamEva, v));
  };
  
  var withEva = function (a, fn, self, args) {
    var t = null; try { t = typeof getTarget === 'function' ? getTarget() : mapState.mobs[mapState.targetIdx]; } catch (e) {}
    if (!t || !t._dreamEva || t._dead) return fn.apply(self, args);
    var cut = t._dreamEva - dreamEvaFor(a, t);
    if (!(cut > 0)) return fn.apply(self, args);
    t.er = (t.er || 0) - cut;
    try { return fn.apply(self, args); } finally { t.er = (t.er || 0) + cut; }
  };
  if (typeof window.playerAttack === 'function') {
    var oPA = window.playerAttack;
    window.playerAttack = function () { return withEva(typeof player !== 'undefined' ? player : null, oPA, this, arguments); };
    try { (0, eval)('playerAttack = window.playerAttack'); } catch (e) {}
  }
  if (typeof window.allyAttackOnce === 'function') {
    var oAA = window.allyAttackOnce;
    window.allyAttackOnce = function (ally) { return withEva(ally, oAA, this, arguments); };
    try { (0, eval)('allyAttackOnce = window.allyAttackOnce'); } catch (e) {}
  }
  window.__afkDreamEva = { BASE: DREAM_EVA, HIT: EVA_HIT, CUT: EVA_HIT_CUT, evaFor: dreamEvaFor, panelHit: panelHitOf };

  function applyDream(m) {
    if (!m || m._dream || !m._sherine) return;
    var boss = !!m.boss;
    m._dream = true;
    
    if (!m._grace) { m._grace = true; m.hp = Math.floor(m.hp * 10); }
    m.curHp = m.hp;
    m.ac = Math.max(-300, (m.ac || 0) - (boss ? 50 : 20));
    m.mr = Math.min(500, (m.mr || 0) + (boss ? 50 : 20));   
    
    var dk = dragonStage(m); if (dk) m.mr = 500 + 50 * dk;
    var baseHit = Number((DB.mobs[m.id] || {}).hit);
    m.hit = Math.floor((isFinite(baseHit) && baseHit > 0 ? baseHit : (m.hit || 0) / 2) * 3);
    m.dr = (m.dr || 0) + 15;
    m.er = (m.er || 0) + DREAM_EVA; m._dreamEva = DREAM_EVA;   
    
    var k = boss ? 5 : 2;
    var dotMult = 5;
    if (Array.isArray(m.dmg)) m.dmg = m.dmg.slice();
    scaleAtk(m, k);
    Object.keys(m).forEach(function (f) {
      if (/^mag\d*$/.test(f) && m[f] && typeof m[f] === 'object') {
        m[f] = JSON.parse(JSON.stringify(m[f]));
        scaleAtk(m[f], k);
        scaleDot(m[f], dotMult);
      }
    });
    if (m.onHitPoison && typeof m.onHitPoison === 'object') { m.onHitPoison = JSON.parse(JSON.stringify(m.onHitPoison)); if (typeof m.onHitPoison.d === 'number') m.onHitPoison.d = Math.round(m.onHitPoison.d * dotMult); }
    
    m.rageHpPct = 1.01; m.rageHitMult = Math.max(Number(m.rageHitMult) || 1, 1.2); m.rageDmgMult = Math.max(Number(m.rageDmgMult) || 1, 1.2);
    
    
    m.goldMin = Math.floor((Number(m.goldMin) || 0) * 0.3); m.goldMax = Math.floor((Number(m.goldMax) || 0) * 0.3);
    
    if (!boss) {
      var kind = Math.random() < 0.5 ? 'phys' : 'magic';
      m._reflectWall = { kind: kind, until: ((typeof state !== 'undefined' && state.ticks) || 0) + 100, block: true };
      
      
    }
    m._dreamRegen = boss ? 0 : (m.regenHp ? 100 : 500);
  }
  var oBuff = window.applySherineBuff;
  window.applySherineBuff = function (idx) {
    var r = oBuff.apply(this, arguments);
    try { if (dreamOn()) { applyDream(mapState.mobs[idx]); } } catch (e) {}
    return r;
  };
  
  if (typeof window.applySherineGrace === 'function') {
    var oGrace = window.applySherineGrace;
    window.applySherineGrace = function () { if (dreamOn()) return; return oGrace.apply(this, arguments); };
  }

  
  var reborn = function () { try { return !!(player && player.rebirth > 0); } catch (e) { return false; } };
  
  
  var bossEntryBlast = function (nm, pct, floor) {
    pct = pct || 0.1;
    var cut = function (cur, mx) { var d = Math.max(1, Math.floor(mx * pct)); if (floor) d = Math.min(d, Math.max(0, Math.floor(cur - mx * floor))); return d; };
    try {
      var hit = [];
      if (!player.dead) {
        var d0 = cut(player.hp, player.mhp || 1); player.hp -= d0; hit.push('你 ' + d0);
        if (player.hp <= 0 && typeof killPlayer === 'function') killPlayer();
      }
      GiranPartyView.combatAllies().forEach(function (x) {
        if (!x || x._downed || !(x.curHp > 0)) return;
        var d = cut(x.curHp, x.mhp || x.curHp || 1); x.curHp -= d; hit.push((x._allyName || '傭兵') + ' ' + d);
        if (x.curHp <= 0) { x.curHp = 0; x._downed = true; x._reviveCd = 150; }
      });
      
      try {
        (typeof petsOutList === 'function' ? petsOutList() : []).forEach(function (pt) {
          if (!pt || pt._downed || !(pt.hp > 0)) return;
          var mh = typeof petMhpEff === 'function' ? petMhpEff(pt) : (pt.mhp || pt.hp);
          var d = cut(pt.hp, mh); pt.hp -= d; hit.push('寵物' + pt.form + ' ' + d);
          if (pt.hp <= 0 && typeof _petDown === 'function') _petDown(pt, nm.n + '降臨的衝擊');
        });
        if (typeof petMarkDirty === 'function') petMarkDirty();
      } catch (e) {}
      
      try {
        (player.summonsV2 || []).forEach(function (sm) {
          if (!sm || sm._downed || !(sm.hp > 0)) return;
          var d = cut(sm.hp, sm.mhp || sm.hp); sm.hp -= d; hit.push('召喚' + sm.form + ' ' + d);
          if (sm.hp <= 0) { sm.hp = 0; sm._downed = true; sm._diedAt = Date.now(); }
        });
        if (!state.ff && typeof renderSummonPanel === 'function') renderSummonPanel();
      } catch (e) {}
      if (!state.ff) logCombat('<span class="text-fuchsia-300 font-bold">' + nm.n + ' 降臨的衝擊席捲全隊' + (pct > 0.1 ? '（被傳送控制戒指引來，怒意更盛）' : '') + '。</span>最大 HP ' + Math.round(pct * 100) + '% 真實傷害（' + hit.join('、') + '）', 'enemy');
    } catch (e) {}
  };
  
  var scanBossEntry = function () {
    try {
      
      if (window.TwistedSpace && TwistedSpace.gdHere && TwistedSpace.gdHere()) {
        var gms = mapState.mobs || [];
        for (var gi = 0; gi < gms.length; gi++) {
          var gm = gms[gi];
          if (!gm || !gm.boss || gm._dead || !(gm.curHp > 0) || gm._afkEntryBlast || gm.race === '血盟' || gm.race === '建築') continue;
          gm._afkEntryBlast = true;
          bossEntryBlast(gm, TwistedSpace.R3.entryPct, TwistedSpace.R3.gdEntryFloor);
          TwistedSpace.bossEntryStun(gm);
        }
        return;
      }
      if (!dreamOn() || siege()) return;
      if (typeof window.__afkGraceOn === 'function' && window.__afkGraceOn()) return;   
      var ms = mapState.mobs || [], ring = !!mapState._afkRingBoss, any = false;
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (!m || !m.boss || m._dead || !(m.curHp > 0) || m._afkEntryBlast || m.race === '血盟' || m.race === '建築') continue;
        m._afkEntryBlast = true; any = true;
        
        if (state.riftRun) { if ((state.ticks || 0) < (state._dhBlastCd || 0)) continue; state._dhBlastCd = (state.ticks || 0) + 100; }
        if (typeof window.__afkBossRankOk === 'function' && !window.__afkBossRankOk(m)) continue;   
        
        try { var DBo = window.__afkDreamBoss; if (DBo && DBo.on && DBo.on() && DBo.classify && DBo.classify(m)) continue; } catch (e) {}
        bossEntryBlast(m, ring ? 0.15 : 0.10);
      }
      if (any && ring) mapState._afkRingBoss = false;   
    } catch (e) {}
  };
  if (typeof window.doMobTransform === 'function') {   
    var oTf = window.doMobTransform;
    window.doMobTransform = function () { var r = oTf.apply(this, arguments); if (dreamOn()) scanBossEntry(); return r; };
  }
  if (typeof window.tick === 'function') {
    var oTickE = window.tick;
    window.tick = function () { var r = oTickE.apply(this, arguments); if (dreamOn() || (window.TwistedSpace && TwistedSpace.gdHere && TwistedSpace.gdHere())) scanBossEntry(); return r; };
  }
  if (typeof window.doTeleport === 'function') {   
    var oTp = window.doTeleport;
    window.doTeleport = function (forceBoss) { var r = oTp.apply(this, arguments); try { mapState._afkRingBoss = !!forceBoss; } catch (e) {} return r; };
  }
  if (typeof window.changeMap === 'function') {
    var oCmR = window.changeMap;
    window.changeMap = function () { try { mapState._afkRingBoss = false; } catch (e) {} return oCmR.apply(this, arguments); };
  }
  var siege = function () { try { return typeof isSiegeArea === 'function' && isSiegeArea(mapState.current); } catch (e) { return false; } };
  
  
  
  
  
  var curMap = function () { try { return String(mapState.current || ''); } catch (e) { return ''; } };
  var exemptArea = function () {
    var c = curMap();
    try { if (state.riftRun || state.dreamStar || state.prideClimb) return true; } catch (e) {}
    return c.indexOf('pride_') === 0 || c === 'town_pride' || c.indexOf('dom_tower_') === 0;
  };
  var instanceArea = function () {
    var c = curMap();
    try { if (typeof KING_ROOMS !== 'undefined' && KING_ROOMS[c]) return true; } catch (e) {}
    try { if (typeof ANTHARAS_AREA_BOSS !== 'undefined' && ANTHARAS_AREA_BOSS[c]) return true; } catch (e) {}
    try { if (state.antharas) return true; } catch (e) {}
    return false;
  };
  var noMultiBoss = false;   
  if (typeof window.backSlotsActive === 'function') {
    var oBack = window.backSlotsActive;
    window.backSlotsActive = function () {
      if (noMultiBoss) return false;
      if (dreamOn() && !siege() && !reborn() && !exemptArea() && !(typeof window.__afkHostileCall === 'function' && window.__afkHostileCall())) return false;   
      return oBack.apply(this, arguments);
    };
  }
  if (typeof window.spawnMob === 'function') {
    var oSpawn = window.spawnMob;
    var live = function (m) { return m && !m._dead && m.curHp > 0; };
    var bossIdOf = function (m) { var ks = Object.keys(DB.mobs); for (var i = 0; i < ks.length; i++) { var b = DB.mobs[ks[i]]; if (b && b.boss && b.n === m.n) return ks[i]; } return null; };
    
    var cloneBoss = function (nm, idx) {
      var bid = bossIdOf(nm), base = bid && DB.mobs[bid]; if (!base) return 0;
      var ms = mapState.mobs, slots = backSlotsActive() ? 5 : 3, want = 2, made = 0, order = [];
      for (var j = 0; j < slots; j++) if (j !== idx && !live(ms[j])) order.push(j);
      for (var k = 0; k < slots; k++) if (k !== idx && live(ms[k]) && !ms[k].boss && !ms[k].trollPlayer && order.indexOf(k) < 0) order.push(k);
      for (var q = 0; q < order.length && made < want; q++) {
        var s = order[q], seq = 0;
        try { seq = ++_mobBornSeq; } catch (e) { seq = Date.now(); }
        ms[s] = Object.assign({}, base, { curHp: base.hp, uid: (typeof uid === 'function' ? uid() : 'c' + Math.random()), _born: seq, _bornMs: Date.now(), _magCd: {}, justHit: false, st: newMobStatus(), _afkRingTrio: true });   
        try { applySherineBuff(s); } catch (e) {}
        try { if (ms[s].hard && typeof initHardSkin === 'function') initHardSkin(ms[s]); } catch (e) {}
        made++;
      }
      if (made) { try { logSys('<span class="text-fuchsia-300">戒指的符文一閃，' + (made + 1) + ' 隻' + nm.n + '自夢魘中同時現身。</span>'); } catch (e) {} if (!state.ff) { try { renderMobs(); } catch (e) {} } }
      return made;
    };
    var dualRoom = function () {   
      try { var kr = typeof KING_ROOMS !== 'undefined' && KING_ROOMS[curMap()]; return !!(kr && kr.dual); } catch (e) { return false; }
    };
    var oldRule = function (idx, args) {   
      if (reborn()) { var r0 = oSpawn.apply(null, args); scanBossEntry(); return r0; }
      if (dualRoom() && (idx === 0 || idx === 1)) return oSpawn.apply(null, args);   
      if (typeof window.__afkWantHostile === 'function' && window.__afkWantHostile(idx)) return oSpawn.apply(null, args);
      var ms = mapState.mobs;
      if (ms.some(function (m, j) { return j !== idx && live(m) && m.boss; })) return;
      if (ms.filter(function (m, j) { return j !== idx && live(m); }).length >= 3) return;
      var r = oSpawn.apply(null, args); clearForBoss(idx); return r;
    };
    var clearForBoss = function (idx) {   
      var ms = mapState.mobs, nm = ms[idx];
      if (!nm || !nm.boss) return;
      var gone = 0;
      for (var j = 0; j < ms.length; j++) if (j !== idx && live(ms[j]) && !ms[j].boss && !ms[j].trollPlayer) { ms[j] = null; gone++; }
      if (gone) {
        if (mapState.targetIdx >= 0 && !ms[mapState.targetIdx]) mapState.targetIdx = idx;
        try { logSys('<span class="text-fuchsia-300">' + nm.n + ' 降臨，周遭的魔物畏懼地四散奔逃。（席琳夢域鏡：王在場時只有王）</span>'); } catch (e) {}
        if (!state.ff) { try { renderMobs(); } catch (e) {} }
      }
    };
    window.spawnMob = function (idx) {
      var args = arguments;
      if (!dreamOn() || siege()) return oSpawn.apply(this, args);
      if (exemptArea()) { var re = oSpawn.apply(this, args); if (reborn()) scanBossEntry(); return re; }
      if (instanceArea()) return oldRule(idx, args);
      var ms = mapState.mobs, ring = !!mapState.forceBoss;
      var bossLive = ms.some(function (m, j) { return j !== idx && live(m) && m.boss; });
      if (!reborn()) {
        if (typeof window.__afkWantHostile === 'function' && window.__afkWantHostile(idx)) return oSpawn.apply(this, args);   
        if (bossLive) return;                                                                   
        if (ms.filter(function (m, j) { return j !== idx && live(m); }).length >= 3) return;
      }
      var r;
      if (bossLive && !ring) { noMultiBoss = true; try { r = oSpawn.apply(this, args); } finally { noMultiBoss = false; } }   
      else r = oSpawn.apply(this, args);
      var nm = ms[idx];
      if (nm && nm.boss && live(nm)) {
        if (!reborn()) clearForBoss(idx);
        if (ring) cloneBoss(nm, idx);
      }
      if (reborn()) scanBossEntry();
      return r;
    };
  }

  
  
  
  
  if (typeof window.reflectWallOnDamage === 'function') {
    var oRW = window.reflectWallOnDamage;
    window.reflectWallOnDamage = function (mob) {
      var w = mob && mob._reflectWall;
      if (w && !w.block && !w.afkDb && !mob.boss && dreamOn()) {   
        mob._reflectWall = null;
        try { return oRW.apply(this, arguments); } finally { if (!mob._reflectWall) mob._reflectWall = w; }
      }
      return oRW.apply(this, arguments);
    };
  }

  
  window.__afkSpawnDelayAdj = function (delay) {
    if (!dreamOn()) return delay;
    try { if (typeof isSiegeArea === 'function' && isSiegeArea(mapState.current)) return delay; } catch (e) {}
    return Math.max(5, delay - 30);
  };

  
  if (typeof window.tick === 'function') {
    var oTick = window.tick;
    window.tick = function () {
      try { return oTick.apply(this, arguments); }
      finally { regen(); }
    };
    var lastRegen = -1;
    var regen = function () {
      try {
        if (state.ticks === lastRegen) return;   
        lastRegen = state.ticks;
        if (state.ticks % 10 === 0 && mapState && mapState.mobs) {
          for (var i = 0; i < mapState.mobs.length; i++) {
            var m = mapState.mobs[i];
            if (!m || !m._dream || m._dead || m.curHp <= 0 || m.curHp >= m.hp || m._noBossRegen) continue;   
            var add = m.boss ? Math.max(1, Math.floor(m.hp * 0.001)) : (m._dreamRegen || 0);
            m.curHp = Math.min(m.hp, m.curHp + add);
          }
        }
      } catch (e) {}
    };
  }

  
  var insightDepth = 0;
  var snapTeam = function () { var a = [[player, player.hp]]; GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed) a.push([x, x.curHp]); }); return a; };
  ['enemyPhysicalAttack', 'enemyAttackAlly', 'applyMobMagic', 'applyMobMagicToAlly'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function (mob) {
      if (insightDepth > 0 || !mob || !mob.boss || !mob._dream || !dreamOn() || Math.random() >= 0.05) return o.apply(this, arguments);
      var snap = snapTeam(), r; insightDepth++;
      try { r = o.apply(this, arguments); } finally { insightDepth--; }
      try {
        var hitAny = false;
        snap.forEach(function (row) {
          var e = row[0], lost = row[1] - (e === player ? player.hp : e.curHp); if (!(lost > 0)) return;
          hitAny = true;
          if (e === player) { player.hp -= lost; if (player.hp <= 0 && typeof killPlayer === 'function') killPlayer(); }
          else { e.curHp -= lost; if (e.curHp <= 0) { e.curHp = 0; e._downed = true; e._reviveCd = 150; } }
        });
        if (hitAny && !state.ff) logCombat('<span class="font-bold" style="color:#f472b6;">【看破】</span>' + mob.n + ' 看穿了你們的破綻，這一擊的傷害加倍。', 'enemy');
      } catch (e) {}
      return r;
    };
  });

  
  var dreamKill = 0;
  if (typeof window.rollAffixesNew === 'function') {
    var oRollD = window.rollAffixesNew;
    window.rollAffixesNew = function () { var r = oRollD.apply(this, arguments); try { if (dreamKill > 0 && r && r.bless !== true && r.bless !== 'cursed' && Math.random() < 0.5) r.bless = true; } catch (e) {} return r; };
  }
  var addDia = function (n) { try { if (typeof window.pandoraAdjustSharedDiamonds === 'function') return !!(window.pandoraAdjustSharedDiamonds(n) || {}).ok; } catch (e) {} return false; };
  var oKill = window.killMob;
  window.killMob = function (idx) {
    var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null;
    var dream = !!(m && m._dream && !m._dead);
    if (dream) dreamKill++;   
    var r;
    try { r = oKill.apply(this, arguments); }
    finally { if (dream) dreamKill--; }
    try {
      if (m && m._dead && !m._afkDreamPaid) {
        m._afkDreamPaid = true;
        if (m.n === (window.__afkAntFinal || '被侵蝕的瘋狂安塔瑞斯') && !(typeof window.__afkDimRiftOn === 'function' && window.__afkDimRiftOn())) gainItem('afk_contempt_earth', 1);
        
        if (CORRUPT_MAPS.indexOf(mapState.current) >= 0 && m._sherineMad && Math.random() < (dream ? 0.01 : 0.0001)) {
          var keepInfo = (typeof _lootMobInfo !== 'undefined') ? _lootMobInfo : null;
          try { _lootMobInfo = { n: m.n, lv: m.lv, boss: !!m.boss }; } catch (e) {}
          try { gainItem('afk_abyss_key', 1); } finally { try { _lootMobInfo = keepInfo; } catch (e) {} }
        }
        if (dream && !(m.race === '建築' && m.noAutoTeleport)) {   
          var savedInfo = (typeof _lootMobInfo !== 'undefined') ? _lootMobInfo : null;
          try { _lootMobInfo = { n: m.n, lv: m.lv, boss: !!m.boss }; } catch (e) {}
          try {
            
            var inRift = typeof window.__afkDimRiftOn === 'function' && window.__afkDimRiftOn();
            if (!inRift) {
            if (m.boss) { gainItem('afk_dream_crystal', 3); gainItem('afk_hell_essence', 1); }
            else if (Math.random() < 0.10) gainItem('afk_dream_crystal', 1);
            if (m.boss && (m.lv || 0) >= 80) gainItem(CONTEMPT[Math.floor(Math.random() * 4)], 1);
            if (!m.boss && Math.random() < 0.01) gainItem('afk_contempt_shard', 1);
            }   
            if (window.__afkCardPlus && window.__afkCardPlus.platFull()) {   
              if (Math.random() < 0.0005) gainItem(['afk_asc_stone_wpn', 'afk_asc_stone_arm', 'afk_asc_stone_acc'][Math.floor(Math.random() * 3)], 1);
              if (Math.random() < 0.001) gainItem('afk_asc_shard', 1);
            }
          } finally { try { _lootMobInfo = savedInfo; } catch (e) {} }
          if (Math.random() < 0.001) {
            var n = Math.random() < 0.5 ? 1 + Math.floor(Math.random() * 499) : 500;
            if (addDia(n) && typeof logSys === 'function') logSys('<span class="text-cyan-300 font-bold">' + m.n + ' 的殘骸裡散落著龍之鑽石 × ' + n + '。</span>');
          }
        }
      }
    } catch (e) {}
    return r;
  };

  
  var toggleDream = function () {
    if ((player.lv || 1) < 80) { logSys('<span class="text-red-400">你的力量尚淺（需 Lv80），席琳對你的祈禱置若罔聞。</span>'); return; }
    player.sherineDream = !player.sherineDream;
    if (player.sherineDream) { player.sherineMad = true; player.sherineWorld = false; }
    try { applySherineTheme(); } catch (e) {}
    logSys(player.sherineDream
      ? '<span class="c-sherine font-bold">席琳睜開了雙眼。</span><span class="text-fuchsia-300">妖豔的夢魘吞沒了世界——經驗 ×10、金幣 ×3，還有昇華支配的材料與無盡的試煉。（席琳夢域鏡已開啟）</span>'
      : '<span class="text-slate-300">夢魘退去。（席琳夢域鏡已關閉）</span>');
    try { saveGame(); } catch (e) {}
    try { renderMobs(); } catch (e) {}
    var el = document.getElementById('interaction-content'); if (el) { try { renderSherinePray(el); } catch (e) {} }
  };
  window.toggleSherineDream = toggleDream;
  ['toggleSherineWorld', 'toggleSherineMad'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function () { var r = o.apply(this, arguments); try { if (!player.sherineMad) player.sherineDream = false; } catch (e) {} try { var el = document.getElementById('interaction-content'); if (el && document.getElementById('afk-dream-card')) renderSherinePray(el); } catch (e) {} return r; };
  });
  if (typeof window.renderSherinePray === 'function') {
    var oPray = window.renderSherinePray;
    window.renderSherinePray = function (div) {
      var r = oPray.apply(this, arguments);
      try {
        var on = dreamOn(), lvOk = (player.lv || 1) >= 80;
        var box = div.querySelector('.flex.flex-col.gap-3') || div;
        box.insertAdjacentHTML('beforeend',
          '<div id="afk-dream-card" class="bg-slate-950/80 border ' + (on ? 'border-fuchsia-500' : 'border-slate-700') + ' rounded p-3 text-sm leading-relaxed">'
          + '<div class="font-bold mb-1 ' + (on ? 'text-fuchsia-300' : 'text-fuchsia-200') + '">🌙 席琳夢域鏡：目前 ' + (on ? '<span class="text-fuchsia-300">開啟</span>' : '<span class="text-slate-400">關閉</span>') + '</div>'
          + '<div class="afk-lore">「再深一點……讓你的夢，也染上我的顏色。」——席琳</div><div class="text-slate-200 text-xs">全部怪物處於恩賜狀態（HP 共 ×50）、隨時狂暴、AC/魔防再提高、命中 ×3、減傷 +15、迴避率 +20%、傷害（一般怪 ×2／頭目 ×5）、持續傷害 ×5、會回血；'
          + '一般怪出生 10 秒隨機免疫物理或魔法。經驗 ×10、金幣 ×3，每殺 0.1% 掉龍之鑽石；掉落 ×7、裝備 50% 祝福、席琳結晶是瘋狂席琳的 2 倍（時空裂縫裡再 ×3），'
          + '並掉落<span class="text-fuchsia-300 font-bold">夢艷結晶</span>、<span class="text-red-300 font-bold">地獄精華</span>、<span class="text-amber-300 font-bold">滅魔蔑視水晶</span>與碎片（昇華支配材料）。</div></div>'
          + '<button type="button" class="btn py-3 text-base font-bold ' + (!lvOk ? 'bg-slate-600 border-slate-500 opacity-60 cursor-not-allowed' : (on ? 'bg-slate-700 hover:bg-slate-600 border-slate-500' : 'bg-fuchsia-950 hover:bg-fuchsia-900 border-fuchsia-600'))
          + '" ' + (!lvOk ? 'disabled' : '') + ' onclick="toggleSherineDream()">' + (!lvOk ? '等級不足（需 Lv80）' : (on ? '🙏 祈禱：關閉席琳夢域鏡' : '🌙 祈禱：開啟席琳夢域鏡')) + '</button>');
      } catch (e) {}
      return r;
    };
  }

  
  (function () {
    var css = document.createElement('style'); css.id = 'afk-dream-theme';
    css.textContent =
      'body.sherine-dream,body.game-bg-dim.sherine-dream{background-image:linear-gradient(rgba(10,8,3,.9),rgba(2,2,1,.96)),url("assets/background/background.webp")}' +
      'body.sherine-dream #map-view-panel{border-color:#8a6a24!important;box-shadow:inset 0 0 0 1px rgba(14,10,3,.94),inset 0 0 10px rgba(138,106,36,.18),0 0 9px rgba(161,124,42,.45),0 8px 16px rgba(0,0,0,.65)}' +
      'body.sherine-dream .mob-target{background:#0f0b04;border-color:#8a6a24}' +
      'body.sherine-dream .mob-target.active{background:#2a1f08;border-color:#facc15;box-shadow:0 0 12px rgba(250,204,21,.5)}' +
      'body.sherine-dream .mob-target:hover:not(.active){background:#1c1507}' +
      'body.sherine-dream #battle-view.has-bg .mob-target,body.sherine-dream #battle-view.has-bg .mob-target.active{background:transparent!important;border-color:transparent!important;box-shadow:none}' +
      'body.sherine-dream #m-status .ms-sherine.ms-sherine-mad{color:#fde68a;text-shadow:0 0 7px rgba(234,179,8,.9)}';
    (document.head || document.documentElement).appendChild(css);
    var sync = function () { try { document.body.classList.toggle('sherine-dream', dreamOn() && document.body.classList.contains('sherine-mad')); } catch (e) {} };
    if (typeof window.applySherineTheme === 'function') { var oTheme = window.applySherineTheme; window.applySherineTheme = function () { var r = oTheme.apply(this, arguments); sync(); return r; }; }
    if (typeof window.returnToCharacterSelect === 'function') { var oRet = window.returnToCharacterSelect; window.returnToCharacterSelect = function () { var r = oRet.apply(this, arguments); try { document.body.classList.remove('sherine-dream'); } catch (e) {} return r; }; }
    if (typeof window.tick === 'function') { var oTT = window.tick; window.tick = function () { var r = oTT.apply(this, arguments); try { if ((state.ticks || 0) % 10 === 0) sync(); } catch (e) {} return r; }; }
  })();

  
  var ILLU_MP = 30, illuStat = { hits: 0 };
  if (typeof window.illuSummonTick === 'function') {
    var oIllu = window.illuSummonTick;
    window.illuSummonTick = function (owner) {
      if (!dreamOn()) return oIllu.apply(this, arguments);
      var hits = 0, cc = window.AFK_CARD_COMBAT, oDmg = cc && cc.damage, oLog = window.logCombat;
      if (cc && typeof oDmg === 'function') cc.damage = function () { hits++; return oDmg.apply(this, arguments); };
      else if (typeof oLog === 'function') window.logCombat = function (msg) { if (/【幻覺：[^】]*】<\/span>對 /.test(String(msg))) hits++; return oLog.apply(this, arguments); };
      var r;
      try { r = oIllu.apply(this, arguments); }
      finally {
        if (cc && oDmg) cc.damage = oDmg; if (window.logCombat !== oLog && oLog) window.logCombat = oLog;
        if (hits > 0) {
          illuStat.hits += hits;
          var add = ILLU_MP * hits;
          try {
            if (player && !player.dead) player.mp = Math.min(player.mmp || 0, (player.mp || 0) + add);
            GiranPartyView.combatAllies().forEach(function (a) { if (a && !a._downed) a.mp = Math.min(a.mmp || 0, (a.mp || 0) + add); });
          } catch (e) {}
        }
      }
      return r;
    };
  }
  
  
  var CRYSTAL = { mad: 3, dream: 2, rift: 3, partyCap: 16 };
  window.__afkCrystalRate = function (mob, rate) {
    try {
      if (!mob || !mob._sherine) return rate;
      var base = (mob.boss ? 0.0001 : 0.00001) * (mob.lv || 1), mult = mob._sherineMad ? CRYSTAL.mad : 1;
      if (mob._dream) {
        mult = CRYSTAL.mad * CRYSTAL.dream;
        var inRift = typeof state !== 'undefined' && state && state.riftRun && typeof mapState !== 'undefined' && mapState.current === 'rift_battle';
        if (inRift) mult *= CRYSTAL.rift;
      }
      var r = base * mult;
      var core = typeof partyRewardMult === 'function' ? Math.max(1, Number(partyRewardMult()) || 1) : 1;
      var n = Math.min(CRYSTAL.partyCap, 1 + ((typeof player !== 'undefined' && player && player.allies) || []).filter(function (a) { return a && !a._downed; }).length);
      if (typeof player !== 'undefined' && player && !player.classicMode && n > core) r *= n / core;   
      return r;
    } catch (e) { return rate; }
  };
  window.__afkCrystalRate.TUNE = CRYSTAL;
  window.__afkDreamHell = { on: dreamOn, applyDream: applyDream, items: Object.keys(ITEMS), illuStat: illuStat, illuMp: ILLU_MP };
  console.log('[AFK-dreamhell] 已啟用：席琳夢域鏡模式（在席琳神殿開啟）');
})();

}catch(e){try{console.error("[pack] afk-dreamhell.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  var enabled = function () { return !T || T.enabled('cardplus'); };
  var disabledMessage = function () { try { logSys('白金／鑽石卡功能目前停用，持有的卡片與道具仍會保留。'); } catch (e) {} };
  var installed = false;
  
  
  
  function install() {
  if (installed) return;
  if (typeof CARD_TIERS === 'undefined' || typeof CARD_MOB_INFO === 'undefined' || typeof window.acquireCard !== 'function') {
    console.warn('[AFK-cardplus] 找不到卡片系統，略過'); return;
  }
  installed = true;

  
  var PLUS = [
    { t: 4, key: 'w', sfx: '白金卡', col: 'c-card-plat', img: 'assets/icons/items/白金卡.png', price: 100000, weight: 0, score: 1000, rate: 0.00001 },
    { t: 5, key: 'd', sfx: '鑽石卡', col: 'c-card-diamond', img: 'assets/icons/items/鑽石卡.png', price: 1000000, weight: 0, score: 10000, rate: 0.00001 }
  ];
  PLUS.forEach(function (x) { if (!CARD_TIERS[x.t - 1]) CARD_TIERS.push({ t: x.t, key: x.key, sfx: x.sfx, col: x.col, img: x.img, price: x.price, weight: x.weight }); });
  try {
    var st = document.createElement('style');
    st.textContent = '.c-card-plat{color:#e2e8f0;text-shadow:0 0 7px #94a3b8}.c-card-diamond{color:#67e8f9;text-shadow:0 0 8px #06b6d4}';
    document.head.appendChild(st);
  } catch (e) {}
  Object.keys(CARD_MOB_INFO).forEach(function (nm) {
    PLUS.forEach(function (x) {
      var id = cardId(nm, x.t);
      if (DB.items[id]) return;
      DB.items[id] = { n: nm + ' 的' + x.sfx, type: 'misc', eff: 'card', cardTier: x.t, cardMob: nm, c: x.col, img: x.img, p: x.price, gachaWeight: 0,
        d: '怪物卡片。使用以在卡片收集冊中登錄「' + nm + '」（' + x.sfx + '效果）。' };
    });
  });
  
  CARD_REGIONS.forEach(function (r) {
    if (!r.vals || r.vals.length !== 3) return;
    var step = (r.vals[2] - r.vals[1]) || 1;
    r.vals.push(r.vals[2] + step, r.vals[2] + 2 * step);
  });

  
  var SCORE = { 4: 1000, 5: 10000 };
  var oTier = window.cardDexTier;
  window.cardDexTier = function (name) {
    if (!enabled()) return oTier.apply(this, arguments);
    var s = (player && player.cardDex && player.cardDex[name]) || 0;
    if (s >= 10000) return 5;
    if (s >= 1000) return 4;
    return oTier.apply(this, arguments);
  };
  window.cardRegionTier = function (key) {
    var names = CARD_REGION_MOBS[key]; if (!names || !names.length) return 0;
    var minT = 5;
    for (var i = 0; i < names.length; i++) { var t = cardDexTier(names[i]); if (t < minT) minT = t; if (minT === 0) return 0; }
    return minT;
  };
  var platCache = { at: 0, v: false };
  var platFull = function () {
    if (!enabled()) return false;
    var now = Date.now();
    if (now - platCache.at < 2000) return platCache.v;
    var names = Object.keys(CARD_MOB_INFO), ok = names.length > 0;
    for (var i = 0; i < names.length && ok; i++) if (cardDexTier(names[i]) < 4) ok = false;
    platCache = { at: now, v: ok };
    return ok;
  };
  var bump = function () { platCache.at = 0; };
  var setScore = function (name, t) {
    if (!player.cardDex) player.cardDex = {};
    if ((player.cardDex[name] || 0) < SCORE[t]) player.cardDex[name] = SCORE[t];
    bump();
    try { saveCardDex(); } catch (e) {}
    try { if (typeof calcStats === 'function') calcStats(); } catch (e) {}
    try { if (typeof _cardBookOpen !== 'undefined' && _cardBookOpen && typeof renderCardBook === 'function') renderCardBook(); } catch (e) {}
  };

  
  var oAcq = window.acquireCard;
  window.acquireCard = function (name, tier, count) {
    if (tier < 4) return oAcq.apply(this, arguments);
    if (!enabled()) return false;
    count = Math.max(1, count || 1);
    if (!DB.items[cardId(name, tier)]) return;
    if (cardDexTier(name) >= tier) { gainItem(cardId(name, tier), count); return; }
    setScore(name, tier);
    if (count > 1) gainItem(cardId(name, tier), count - 1);
    var ct = CARD_TIERS[tier - 1];
    try { logSys('<span class="' + ct.col + ' font-bold">🎴 自動登錄「' + name + '」（' + ct.sfx + '）！</span>'); } catch (e) {}
  };
  var oUse = window.useCardItem;
  window.useCardItem = function (item) {
    var d = DB.items[item.id];
    if (!d || !(d.cardTier >= 4)) return oUse.apply(this, arguments);
    if (!enabled()) { disabledMessage(); return false; }
    var nm = d.cardMob, ct = CARD_TIERS[d.cardTier - 1];
    if (cardDexTier(nm) >= d.cardTier) { logSys('<span class="' + ct.col + ' font-bold">「' + nm + '」</span><span class="text-slate-400"> 已經登錄到' + ct.sfx + '（或更高），無法使用。</span>'); try { closeModal(); } catch (e) {} return; }
    var c = Math.max(1, Math.floor(Number(item.cnt) || 1));
    if (c > 1) item.cnt = c - 1; else player.inv = player.inv.filter(function (i) { return i.uid !== item.uid; });
    setScore(nm, d.cardTier);
    logSys('<span class="' + ct.col + ' font-bold">卡片收集冊登錄了「' + nm + '」（' + ct.sfx + '）！</span>');
    try { renderTabs(true); updateUI(); saveGame(); closeModal(); } catch (e) {}
  };

  
  var oRoll = window.rollCardDrops;
  window.rollCardDrops = function (mob) {
    var r = oRoll.apply(this, arguments);
    if (!enabled()) return r;
    try {
      if (!mob || !mob._sherineMad || mob.race === '血盟' || mob.race === '建築' || mob.transformTo) return r;
      var nm = (typeof CARD_DROP_ALIAS !== 'undefined' && CARD_DROP_ALIAS[mob.n]) || mob.n;
      if (!CARD_MOB_INFO[nm]) return r;
      var pool = (typeof CARD_CHAIN_BY_FINAL !== 'undefined' && CARD_CHAIN_BY_FINAL[nm]) || null;
      var rx = (typeof window.__afkRelicDropMult === 'function') ? window.__afkRelicDropMult() : 1;   
      if (mob._dream) _cardDropRoll(nm, 5, PLUS[1].rate * rx, pool);
      _cardDropRoll(nm, 4, PLUS[0].rate * rx, pool);
    } catch (e) {}
    return r;
  };

  
  if (typeof window.doMobTransform === 'function') {
    var oTrans = window.doMobTransform;
    window.doMobTransform = function (idx) {
      var before = mapState.mobs[idx];
      var r = oTrans.apply(this, arguments);
      try {
        if (enabled() && before && mapState.mobs[idx] !== before && CARD_MOB_INFO[before.n]) {
          var stage = Object.assign({}, before); delete stage.transformTo;
          rollCardDrops(stage);
        }
      } catch (e) {}
      return r;
    };
  }

  
  var dreamOn = function () { return enabled() && !!(window.__afkDreamHell && window.__afkDreamHell.on()); };
  var equipFull = function () { try { return EQUIP_CATEGORIES.every(function (c) { return equipCatComplete(c.key); }); } catch (e) { return false; } };
  var miscFull = function () { try { return MISC_CATEGORIES.every(function (c) { return miscCatComplete(c.key); }); } catch (e) { return false; } };
  var snap = function (o) { var s = {}; for (var k in o) { if (typeof o[k] === 'number') s[k] = o[k]; } return s; };
  var triple = function (fnName, full, resets) {
    var orig = window[fnName]; if (typeof orig !== 'function') return;
    window[fnName] = function (p, d) {
      if (!(p === player && d && dreamOn() && full())) return orig.apply(this, arguments);
      resets.forEach(function (rz) { (rz[0] === 'p' ? p : d)[rz[1]] = 0; });
      var bp = snap(p), bd = snap(d);
      var r = orig.apply(this, arguments);
      [[p, bp], [d, bd]].forEach(function (pair) {
        var o = pair[0], b = pair[1];
        for (var k in o) { if (typeof o[k] !== 'number') continue; var delta = o[k] - (b[k] || 0); if (delta) o[k] += 2 * delta; }
      });
      return r;
    };
  };
  triple('cardCollectionBonus', platFull, [['d', '_cardWeightBonus']]);
  triple('equipCollectionBonus', equipFull, [['d', '_equipWeightBonus'], ['p', '_equipPetHit']]);
  triple('miscCollectionBonus', miscFull, [['d', '_miscWeightBonus'], ['p', '_miscPotionBonus']]);

  
  DB.items.afk_card_pick = DB.items.afk_card_pick || { n: '鑽白金幻化', type: 'misc', eff: 'afk_card_pick', c: 'c-card-diamond', img: 'assets/icons/items/鑽白金幻化.png', p: 0, gachaWeight: 0,
    d: '四大龍副本的最終龍有 0.01% 機率掉落。使用後可以自選任一隻怪物，獲得牠的鑽石卡（未登錄會自動登錄到鑽石卡）。' };
  var pickLayer = null;
  var hidePick = function () { var m = document.getElementById('afk-cardpick'); if (m) m.remove(); pickLayer = null; };
  var closePick = function () { var layer = pickLayer; pickLayer = null; if (layer && window.AFK_UI) { try { AFK_UI.closeLayer(layer); } catch (e) {} } hidePick(); };
  var openPick = function (uid) {
    if (!enabled()) { disabledMessage(); return false; }
    closePick();
    var names = Object.keys(CARD_MOB_INFO).sort(function (a, b) { return (CARD_MOB_INFO[a].mob.lv || 0) - (CARD_MOB_INFO[b].mob.lv || 0); });
    var m = document.createElement('div'); m.id = 'afk-cardpick';
    m.style.cssText = 'position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:9999;background:rgba(2,6,23,.75);display:flex;align-items:center;justify-content:center';
    m.innerHTML = '<div style="background:#0f172a;border:1px solid #0891b2;border-radius:12px;width:min(560px,94vw);max-height:calc((100dvh - var(--orig-bar-h,0px)) * .88);display:flex;flex-direction:column;color:#e2e8f0">'
      + '<div style="padding:12px 14px;font-weight:700;color:#67e8f9;display:flex;justify-content:space-between">💎 鑽白金幻化：選一隻怪物獲得鑽石卡<button type="button" id="afk-cp-x" style="color:#94a3b8">✕</button></div>'
      + '<input id="afk-cp-q" placeholder="搜尋怪物名稱" style="margin:0 14px 8px;padding:6px 10px;border-radius:8px;border:1px solid #334155;background:#020617;color:#e2e8f0">'
      + '<div id="afk-cp-list" style="overflow:auto;padding:0 14px 14px;display:flex;flex-wrap:wrap;gap:6px"></div></div>';
    document.body.appendChild(m);
    var list = m.querySelector('#afk-cp-list');
    var draw = function (q) {
      list.innerHTML = names.filter(function (n) { return !q || n.indexOf(q) >= 0; }).slice(0, 400).map(function (n) {
        var t = cardDexTier(n);
        return '<button type="button" data-n="' + n.replace(/"/g, '&quot;') + '" style="padding:4px 8px;border-radius:7px;border:1px solid #155e75;background:#083344;font-size:12px">' + n + ' <span style="color:#94a3b8">Lv' + (CARD_MOB_INFO[n].mob.lv || '?') + (t ? '・' + CARD_TIERS[t - 1].sfx : '') + '</span></button>';
      }).join('') || '<div style="color:#64748b">找不到</div>';
    };
    draw('');
    m.querySelector('#afk-cp-q').addEventListener('input', function (e) { draw(e.target.value.trim()); });
    m.querySelector('#afk-cp-x').onclick = closePick;
    m.addEventListener('click', function (e) { if (e.target === m) closePick(); });
    list.addEventListener('click', function (e) {
      var b = e.target.closest('[data-n]'); if (!b) return;
      var nm = b.getAttribute('data-n');
      var go = function () { pickCard(uid, nm); closePick(); };
      var msg = '用鑽白金幻化換取「' + nm + ' 的鑽石卡」？';
      if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '鑽白金幻化', message: msg, okText: '確定', cancelText: '取消', onOk: go });
      else if (confirm(msg)) go();
    });
    pickLayer = (window.AFK_UI && AFK_UI.openLayer) ? AFK_UI.openLayer(hidePick) : null;
  };
  var pickCard = function (uid, nm) {
    if (!enabled()) { disabledMessage(); return false; }
    var it = player.inv.find(function (i) { return i.uid === uid; });
    if (!it || it.id !== 'afk_card_pick' || !CARD_MOB_INFO[nm] || !Object.prototype.hasOwnProperty.call(CARD_MOB_INFO, nm)) return false;   
    var c = Math.max(1, Math.floor(Number(it.cnt) || 1));
    if (c > 1) it.cnt = c - 1; else player.inv = player.inv.filter(function (i) { return i.uid !== uid; });
    acquireCard(nm, 5, 1);
    try { logSys('<span class="c-card-diamond font-bold">💎 鑽白金幻化成了「' + nm + ' 的鑽石卡」！</span>'); } catch (e) {}
    try { renderTabs(true); updateUI(); saveGame(); } catch (e) {}
    return true;
  };
  var oUseItem = window.useItem;
  window.useItem = function (u, silent) {
    var it = (player && player.inv) ? player.inv.find(function (i) { return i.uid === u; }) : null;
    if (it && it.id === 'afk_card_pick') { if (!enabled()) { if (!silent) disabledMessage(); return false; } if (!silent) { try { closeModal(); } catch (e) {} openPick(u); } return; }
    return oUseItem.apply(this, arguments);
  };


  
  var HAMA = 'doll_哈瑪', NEED = 20;
  try { if (!document.getElementById('afk-doll7-css')) { var cs7 = document.createElement('style'); cs7.id = 'afk-doll7-css'; cs7.textContent = '.c-doll7{color:#8b46c9!important;text-shadow:0 0 1px #000,0 0 6px rgba(126,34,206,.55)}'; (document.head || document.documentElement).appendChild(cs7); } } catch (e) {}   
  try { if (typeof DOLL_BY_TIER !== 'undefined' && !DOLL_BY_TIER[7]) DOLL_BY_TIER[7] = []; } catch (e) {}
  var T5 = (typeof DOLL_BY_TIER !== 'undefined' && DOLL_BY_TIER[5]) ? DOLL_BY_TIER[5].slice() : [];
  (function buildHama() {
    if (DB.items[HAMA] || !T5.length) return;
    var SKIP = { p: 1, safe: 1, dollTier: 1, gachaWeight: 0, procRateBase: 1 };
    var d = { n: '魔法娃娃：哈瑪', type: 'acc', slot: 'doll', req: 'all', safe: 0, p: 0, doll: true, dollTier: 7, noEnhance: true, gachaWeight: 0, c: 'c-doll7', afkHama: true, noTrade: true };   
    var procs = [], parts = [];
    T5.forEach(function (id) {
      var x = DB.items[id]; if (!x) return;
      parts.push(x.n.replace('魔法娃娃：', ''));
      Object.keys(x).forEach(function (k) {
        if (SKIP[k] != null) return;
        if (typeof x[k] === 'number') d[k] = (d[k] || 0) + x[k];
        else if (k === 'procSkill') procs.push(x[k]);
        else if (typeof x[k] === 'boolean' && x[k] && !(k in d)) d[k] = true;
        else if (k === 'procDmgReduce' || k === 'procBonusDmg') d[k] = d[k] || JSON.parse(JSON.stringify(x[k]));
      });
    });
    if (procs.length) { d.procSkill = procs[0]; d.procRateBase = 1; d.afkExtraProcs = procs.slice(1); }
    d.d = '七階魔法娃娃。融合全部五階魔法娃娃（' + parts.join('、') + '）的能力'
      + (procs.length ? '，攻擊時各自 1% 觸發 ' + procs.map(function (sk) { return (DB.skills[sk] || {}).n || sk; }).join('、') : '') + '。裝於魔法娃娃欄，游標變成哈瑪大師。';
    d.img = 'assets/icons/accessories/魔法娃娃：哈瑪.png';
    try { if (typeof DOLL_BY_TIER !== 'undefined' && DOLL_BY_TIER[7].indexOf(HAMA) < 0) DOLL_BY_TIER[7].push(HAMA); } catch (e) {}
    DB.items[HAMA] = d;
  })();
  
  if (typeof window.weaponSpellProc === 'function') {
    var oWsp = window.weaponSpellProc;
    window.weaponSpellProc = function (target) {
      var r = oWsp.apply(this, arguments);
      if (!enabled()) return r;
      try {
        var dl = player.eq && player.eq.doll ? DB.items[player.eq.doll.id] : null;
        if (dl && dl.afkExtraProcs && !arguments[2]) dl.afkExtraProcs.forEach(function (sk) {
          if (Math.random() * 100 >= (dl.procRateBase || 1)) return;
          var t2 = (target && target.curHp > 0) ? target : null;
          if (!t2) { var al = mapState.mobs.filter(function (m) { return m && m.curHp > 0; }); if (al.length) t2 = al[Math.floor(Math.random() * al.length)]; }
          if (t2) procFreeMagicSkill(t2, sk, 0, false, dl);
        });
      } catch (e) {}
      return r;
    };
  }
  
  var hamaCnt = function () { return player.inv.reduce(function (a, i) { return a + (i.id === HAMA && !i.lock ? (i.cnt || 1) : 0); }, 0); };
  if (typeof window.dollTierCount === 'function') {
    var oDtc = window.dollTierCount;
    window.dollTierCount = function (t) { return oDtc.apply(this, arguments); };   
  }
  ['dollRerollT6', 'dollRerollT6All'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function () {
      var locked = player.inv.filter(function (i) { return i.id === HAMA && !i.lock; });
      locked.forEach(function (i) { i.lock = true; });
      try { return o.apply(this, arguments); } finally { locked.forEach(function (i) { if (player.inv.indexOf(i) >= 0) i.lock = false; }); }
    };
  });
  var excess = function (tier) { return player.inv.filter(function (it) { var d = DB.items[it.id]; return d && d.eff === 'card' && !it.lock && d.cardTier === tier && cardDexTier(d.cardMob) >= tier; }); };
  var excessCnt = function (tier) { return excess(tier).reduce(function (a, i) { return a + (i.cnt || 1); }, 0); };
  var takeCards = function (tier, n) {
    var pool = excess(tier); if (pool.reduce(function (a, i) { return a + (i.cnt || 1); }, 0) < n) return false;
    var rm = [];
    pool.forEach(function (it) { if (n <= 0) return; var c = it.cnt || 1; if (c <= n) { n -= c; rm.push(it.uid); } else { it.cnt = c - n; n = 0; } });
    player.inv = player.inv.filter(function (i) { return rm.indexOf(i.uid) < 0; });
    return true;
  };
  var after = function () { try { renderTabs(true); updateUI(); saveGame(); } catch (e) {} var c = document.getElementById('interaction-content'); if (c && typeof renderCardSynth === 'function') { try { renderCardSynth(c); } catch (e) {} } };
  window.afkPlatToDoll = function (dollId) {
    if (!enabled()) return { ok: false, msg: '白金／鑽石卡功能目前停用。' };
    if (T5.indexOf(dollId) < 0) return { ok: false, msg: '請選一隻五階魔法娃娃。' };
    if (!takeCards(4, NEED)) { logSys('<span class="text-red-400">需要 ' + NEED + ' 張已登錄白金階的重複白金卡。</span>'); return { ok: false }; }
    gainItem(dollId, 1, true, true);
    logSys('🎴 → 🪆 用 <span class="c-card-plat font-bold">' + NEED + ' 張白金卡</span> 兌換了 <span class="text-orange-300 font-bold">' + DB.items[dollId].n + '</span>。');
    after(); return { ok: true };
  };
  window.afkDiamondToHama = function () {
    return { ok: false, msg: '哈瑪不能用鑽石卡兌換。' };   
    if (!enabled()) return { ok: false, msg: '白金／鑽石卡功能目前停用。' };
    if (!DB.items[HAMA]) return { ok: false };
    if (!takeCards(5, NEED)) { logSys('<span class="text-red-400">需要 ' + NEED + ' 張已登錄鑽石階的重複鑽石卡。</span>'); return { ok: false }; }
    gainItem(HAMA, 1, true, true);
    logSys('🎴 → 🪆 用 <span class="c-card-diamond font-bold">' + NEED + ' 張鑽石卡</span> 兌換了 <span class="c-doll7 font-bold">魔法娃娃：哈瑪</span>！');
    after(); return { ok: true };
  };
  if (typeof window.renderCardSynth === 'function') {
    var oSynth = window.renderCardSynth;
    window.renderCardSynth = function (div) {
      var r = oSynth.apply(this, arguments);
      if (!enabled()) { var hidden = div.querySelector('#afk-cp-doll'); if (hidden) hidden.remove(); return r; }
      try {
        var pc = excessCnt(4), dc = excessCnt(5), okP = pc >= NEED, okD = dc >= NEED;
        var html = '<div id="afk-cp-doll" class="px-4 pb-3 pt-2 border-t border-slate-700/60 space-y-2">'
          + '<div class="text-sm text-slate-300">💎 <b>白金卡兌換</b> <span class="text-xs text-slate-400">（已登錄到該階的重複卡・只算背包）</span></div>'
          + '<div class="bg-slate-900/50 border border-slate-700 rounded px-3 py-2 text-sm"><div><span class="c-card-plat font-bold">白金卡</span> ' + NEED + ' 張 → 自選一隻五階魔法娃娃　持有：<span class="' + (okP ? 'c-card-plat' : 'text-slate-500') + ' font-bold">' + pc + '</span> 張</div>'
          + '<div class="flex flex-wrap gap-1 mt-2">' + T5.map(function (id) { return '<button class="btn px-2 py-1 text-xs ' + (okP ? 'bg-slate-600 hover:bg-slate-500 border-slate-400' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed') + '" ' + (okP ? '' : 'disabled ') + 'onclick="afkPlatToDoll(\'' + id + '\')">' + DB.items[id].n.replace('魔法娃娃：', '') + '</button>'; }).join('') + '</div></div></div>';
        var old = div.querySelector('#afk-cp-doll'); if (old) old.remove();
        div.insertAdjacentHTML('beforeend', html);
      } catch (e) {}
      return r;
    };
  }

  window.__afkCardPlus = { enabled:enabled, baseRates:PLUS.map(x => [x.t,x.rate]), platFull: platFull, equipFull: equipFull, miscFull: miscFull, pickCard: pickCard, openPick: openPick, closePick: closePick, bump: bump, HAMA: HAMA, T5: T5 };
  console.log('[AFK-cardplus] 資料已登錄；功能依白金／鑽石卡開關啟停。');
  }
  if (T && typeof T.set === 'function') {
    var oldSet = T.set;
    T.set = function (id, on) {
      var result = oldSet.apply(this, arguments);
      if (id === 'cardplus') {
        var wasInstalled = installed;
        install();
        if (!wasInstalled && installed && window.AFK_DEX_API && AFK_DEX_API.refresh) AFK_DEX_API.refresh();
        if (window.__afkCardPlus) { __afkCardPlus.bump(); if (!on) __afkCardPlus.closePick(); }
        if (typeof player !== 'undefined' && player && player.cls && typeof calcStats === 'function') calcStats();
      }
      return result;
    };
  }
  install();
})();

}catch(e){try{console.error("[pack] afk-cardplus.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('droplog')) return;
  if (typeof window.killMob !== 'function' || typeof window._ffFinishCatchup !== 'function' ||
      typeof window.logSys !== 'function' || typeof window.logCombat !== 'function' || typeof window.auditTrackGain !== 'function') {
    try { console.warn('[AFK-droplog] 找不到核心函式，未啟用'); } catch (e) {}
    return;
  }

  var KEEP = 150;          
  var REPLAY_LONG = 15;    
  var kills = [];          
  var total = 0;           
  var byMob = {};          
  var gains = {};          
  var cur = null;          
  var swapping = false;    
  var st = { bursts: 0, replayedKills: 0, replayedMsgs: 0, longBursts: 0 };

  var inFF = function () { return typeof state !== 'undefined' && state && state.ff; };
  var reset = function () { kills = []; total = 0; byMob = {}; gains = {}; };

  
  var oKill = window.killMob;
  window.killMob = function (idx) {
    if (!inFF()) return oKill.apply(this, arguments);
    var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null;
    var rec = (m && !m._dead) ? { n: m.n, msgs: [] } : null;
    var prev = cur; cur = rec;
    try { return oKill.apply(this, arguments); }
    finally {
      cur = prev;
      if (rec && m._dead) {   
        total++; byMob[rec.n] = (byMob[rec.n] || 0) + 1;
        if (rec.msgs.length) { kills.push(rec); if (kills.length > KEEP) kills.shift(); }
      }
    }
  };

  
  var oSys = window.logSys, oCom = window.logCombat;
  window.logSys = function (msg) {
    if (swapping && /掛機期間獲得：/.test(String(msg))) return;   
    if (cur && inFF()) { cur.msgs.push(['sys', Array.prototype.slice.call(arguments)]); return; }
    return oSys.apply(this, arguments);
  };
  window.logCombat = function (msg) {
    if (cur && inFF()) { cur.msgs.push(['com', Array.prototype.slice.call(arguments)]); return; }
    return oCom.apply(this, arguments);
  };

  
  var oAudit = window.auditTrackGain;
  window.auditTrackGain = function (res) {
    try { if (cur && inFF() && res && res.id) gains[res.id] = (gains[res.id] || 0) + (Number(res.cnt) || 1); } catch (e) {}
    return oAudit.apply(this, arguments);
  };

  var MARK = '<span class="text-slate-400" title="卡頓或背景補跑期間發生">⏩</span> ';
  var replay = function (list) {
    for (var i = 0; i < list.length; i++) {
      var ms = list[i].msgs;
      for (var j = 0; j < ms.length; j++) {
        var a = ms[j][1].slice(); a[0] = MARK + a[0];
        try { (ms[j][0] === 'sys' ? window.logSys : window.logCombat).apply(window, a); st.replayedMsgs++; } catch (e) {}
      }
      st.replayedKills++;
    }
  };
  var summary = function () {
    var ids = Object.keys(gains);
    var mobs = Object.keys(byMob).sort(function (a, b) { return byMob[b] - byMob[a]; });
    var color = function (id) { try { return getItemColor({ id: id, en: 0 }); } catch (e) { return ''; } };
    var name = function (id) { return (DB.items[id] && DB.items[id].n) || id; };
    var txt = '<span class="sys-item-gain">⏩ 補跑期間擊敗 ' + total + ' 隻'
      + (mobs.length ? '（' + mobs.slice(0, 6).map(function (n) { return n + ' ×' + byMob[n]; }).join('、') + (mobs.length > 6 ? '…' : '') + '）' : '')
      + (ids.length ? '，掉落：' + ids.sort(function (a, b) { return gains[b] - gains[a]; })
          .map(function (id) { return '<span class="' + color(id) + ' font-bold">' + name(id) + ' ×' + gains[id] + '</span>'; }).join('、')
        : '，沒有掉落') + '。</span>';
    window.logSys(txt);
  };

  var oFinish = window._ffFinishCatchup;
  window._ffFinishCatchup = function () {
    var acc = (typeof _ffAcc !== 'undefined') ? _ffAcc : null;
    var longOne = !!(acc && acc.ticks >= 30);   
    var list = kills, n = total, hadGains = Object.keys(gains).length > 0;
    if (n > 0) {
      st.bursts++;
      if (longOne) {
        st.longBursts++;
        var recent = list.slice(-REPLAY_LONG);
        if (n > recent.length) { try { window.logSys('<span class="text-slate-400">⏩ 補跑期間共擊敗 ' + n + ' 隻，以下補上最近 ' + recent.length + ' 隻的記錄，全部掉落見最後的彙整。</span>'); } catch (e) {} }
        replay(recent);
      } else {
        replay(list);
      }
    }
    swapping = longOne && n > 0;
    var r;
    try { r = oFinish.apply(this, arguments); }
    finally {
      swapping = false;
      if (longOne && n > 0) { try { summary(); } catch (e) {} }
      reset();
    }
    return r;
  };

  window.__afkDropReplay = { stats: function () { return Object.assign({ pendingKills: total, kept: kills.length }, st); } };
  console.log('[AFK-droplog] 已啟用：補跑期間的擊殺／掉落記錄會補上，與背包同步');
})();

}catch(e){try{console.error("[pack] afk-droplog.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('dropcount')) return;
  if (typeof window.killMob !== 'function' || typeof window.auditTrackGain !== 'function' ||
      typeof window.auditReset !== 'function' || typeof window.renderAuditDrops !== 'function') {
    try { console.warn('[AFK-dropcount] 找不到核心函式，未啟用'); } catch (e) {}
    return;
  }

  var got = {};     
  var cards = {};   
  var inCard = 0;
  var kills = {};   
  var since = Date.now();
  var cur = null;

  var oKill = window.killMob;
  window.killMob = function (idx) {
    var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null;
    var name = (m && !m._dead) ? m.n : null;
    var prev = cur; cur = name;
    try { return oKill.apply(this, arguments); }
    finally {
      cur = prev;
      if (name && m._dead) kills[name] = (kills[name] || 0) + 1;   
    }
  };

  var oAudit = window.auditTrackGain;
  window.auditTrackGain = function (res) {
    try {
      if (cur && !inCard && res && res.id) {
        var g = got[cur] || (got[cur] = {});
        g[res.id] = (g[res.id] || 0) + (Number(res.cnt) || 1);
      }
    } catch (e) {}
    return oAudit.apply(this, arguments);
  };

  
  
  if (typeof window.acquireCard === 'function') {
    var oCard = window.acquireCard;
    window.acquireCard = function (name, tier, count) {
      if (!cur) return oCard.apply(this, arguments);
      try {
        var t = Number(tier) || 1;
        if (t >= 1 && t <= 5) { var c = cards[cur] || (cards[cur] = [0, 0, 0, 0, 0]); c[t - 1] += Math.max(1, Number(count) || 1); }   
      } catch (e) {}
      inCard++;
      try { return oCard.apply(this, arguments); } finally { inCard--; }
    };
  }

  var oReset = window.auditReset;
  window.auditReset = function () { got = {}; kills = {}; cards = {}; since = Date.now(); return oReset.apply(this, arguments); };

  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var itemColor = function (id) { try { return getItemColor({ id: id }); } catch (e) { return ''; } };
  var badge = function (n) { return n > 0 ? ' <b class="text-green-400">×' + n.toLocaleString() + '</b>' : ''; };
  var sumOver = function (names) {
    var out = {}, k = 0, cd = [0, 0, 0, 0, 0];
    names.forEach(function (n) {
      k += kills[n] || 0;
      if (cards[n]) for (var i = 0; i < 5; i++) cd[i] += cards[n][i] || 0;
      var g = got[n]; if (!g) return;
      for (var id in g) out[id] = (out[id] || 0) + g[id];
    });
    return { items: out, kills: k, cards: cd };
  };
  var otherHtml = function (items, listed) {
    var ids = Object.keys(items).filter(function (id) { return listed.indexOf(id) === -1 && DB.items[id]; })
      .sort(function (a, b) { return items[b] - items[a]; });
    if (!ids.length) return '';
    return '<div class="text-xs leading-relaxed mt-1"><span class="text-slate-500">其他掉落：</span>'
      + ids.map(function (id) { return '<span class="' + itemColor(id) + '">' + esc(DB.items[id].n) + '</span>' + badge(items[id]); }).join('、') + '</div>';
  };

  
  var hasCard = function (names) {
    if (typeof CARD_MOB_INFO === 'undefined') return false;
    return names.some(function (n) { var a = (typeof CARD_DROP_ALIAS !== 'undefined' && CARD_DROP_ALIAS[n]) || n; return !!CARD_MOB_INFO[a]; });
  };
  var TIER_CLS = ['c-card-common', 'c-card-silver', 'c-card-gold', 'c-card-plat', 'c-card-diamond'], TIER_N = ['普卡', '銀卡', '金卡', '白金卡', '鑽石卡'];
  var cardHtml = function (cd, show) {
    if (!show && !(cd[0] + cd[1] + cd[2] + cd[3] + cd[4])) return '';
    return '<div class="text-xs leading-relaxed mt-1"><span class="text-slate-500">卡片：</span>'
      + [0, 1, 2, 3, 4].filter(function (i) { return i < 3 || cd[i] > 0; }).map(function (i) { return '<span class="' + TIER_CLS[i] + '">' + TIER_N[i] + '</span>' + badge(cd[i]); }).join('、') + '</div>';
  };

  window.renderAuditDrops = function (el) {
    var pool = (typeof DB !== 'undefined' && DB.maps && typeof mapState !== 'undefined') ? (DB.maps[mapState.current] || null) : null;
    var body = '', used = {};
    if (!pool || !pool.length) {
      body = '<div class="text-slate-500 text-sm">目前地圖沒有怪物掉落資料。</div>';
    } else {
      var sorted = pool.slice().sort(function (a, b) { return ((DB.mobs[a] && DB.mobs[a].lv) || 0) - ((DB.mobs[b] && DB.mobs[b].lv) || 0); });
      body = sorted.map(function (mid) {
        var mob = DB.mobs[mid]; if (!mob) return '';
        var drops = _auditMobDrops(mob.n);
        var names = [mob.n];
        
        var seen = {}; seen[mid] = 1; var t = mob.transformTo;
        while (t && DB.mobs[t] && !seen[t]) {
          seen[t] = 1; names.push(DB.mobs[t].n);
          _auditMobDrops(DB.mobs[t].n).forEach(function (id) { if (drops.indexOf(id) === -1) drops.push(id); });
          t = DB.mobs[t].transformTo;
        }
        names.forEach(function (n) { used[n] = 1; });
        var s = sumOver(names);
        var dropHtml = drops.length
          ? drops.map(function (id) { return '<span class="' + itemColor(id) + '">' + esc(DB.items[id].n) + '</span>' + badge(s.items[id] || 0); }).join('、')
          : '<span class="text-slate-500">（無掉落物）</span>';
        var nameCls = mob.boss ? 'text-orange-400' : getMobColor(mob.lv);
        return '<div class="bg-slate-800/60 rounded p-2">'
          + '<div class="font-bold ' + nameCls + ' mb-1">' + (mob.boss ? '👑 ' : '') + esc(mob.n) + ' <span class="text-slate-500 text-xs">Lv.' + mob.lv + '</span>'
          + (s.kills ? ' <span class="text-slate-300 text-xs font-normal">擊殺 <b class="text-green-400">' + s.kills.toLocaleString() + '</b></span>' : '') + '</div>'
          + '<div class="text-xs leading-relaxed">' + dropHtml + '</div>'
          + cardHtml(s.cards, hasCard(names))
          + otherHtml(s.items, drops)
          + '</div>';
      }).join('');
    }
    
    var extra = Object.keys(kills).filter(function (n) { return !used[n]; });
    if (extra.length) {
      body += extra.map(function (n) {
        var s = sumOver([n]);
        return '<div class="bg-slate-800/40 rounded p-2"><div class="font-bold text-slate-300 mb-1">' + esc(n)
          + ' <span class="text-slate-300 text-xs font-normal">擊殺 <b class="text-green-400">' + s.kills.toLocaleString() + '</b></span></div>'
          + cardHtml(s.cards, false)
          + (otherHtml(s.items, []) || ((s.cards[0] + s.cards[1] + s.cards[2] + s.cards[3] + s.cards[4]) ? '' : '<div class="text-xs text-slate-500">（沒有掉落）</div>')) + '</div>';
      }).join('');
    }
    var mins = Math.max(0, (Date.now() - since) / 60000);
    el.innerHTML = '<div class="flex flex-col gap-3 text-sm">'
      + '<div class="flex items-center justify-between">'
      + '<span class="text-purple-300 font-bold text-base">本圖掉落物品</span>'
      + '<div class="flex items-center gap-2">'
      + '<button onclick="toggleAuditView()" class="btn px-3 py-1 text-xs bg-indigo-900 border-indigo-600 text-indigo-200 font-bold">統計表</button>'
      + '<button onclick="auditReset()" class="btn px-3 py-1 text-xs bg-slate-700 border-slate-500 text-slate-200">重置</button>'
      + '</div></div>'
      + '<div class="text-slate-400 text-xs">目前地圖出沒的怪物與其掉落物品；<b class="text-green-400">×數字</b>＝本次在這張圖實際打到的數量（已觀測 ' + mins.toFixed(1) + ' 分鐘，離開地圖自動清除）。</div>'
      + body + '</div>';
  };

  window.__afkDropCount = { data: function () { return { kills: kills, got: got, cards: cards }; } };
  console.log('[AFK-dropcount] 已啟用：統計分頁的本圖掉落物品會標上實際打到的數量');
})();

}catch(e){try{console.error("[pack] afk-dropcount.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (window.AFK_ROTATION) return;
  var PERIOD_MS = 4 * 3600 * 1000, PER_CYCLE = 6, BLOCKS = 8;
  
  var OFFSET_MS = 8 * 3600 * 1000;
  var hash = function (n) {   
    var t = (n + 0x6D2B79F5) | 0;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  var order = function (cycle) {
    var a = []; for (var k = 0; k < BLOCKS; k++) a.push(k);
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(hash(cycle * 31 + i) * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  var at = function (now) {
    var p = Math.floor(((now == null ? Date.now() : now) + OFFSET_MS) / PERIOD_MS);
    var cycle = Math.floor(p / PER_CYCLE);
    var o = order(cycle);
    return { block: o[p % PER_CYCLE], cycle: cycle, step: p % PER_CYCLE, order: o.slice(0, PER_CYCLE),
             nextChangeAt: (p + 1) * PERIOD_MS - OFFSET_MS };
  };
  window.AFK_ROTATION = {
    BLOCKS: BLOCKS,
    block: function (now) { return at(now).block; },
    info: at,
    
    bucketOf: function (key) { var h = 2166136261; key = String(key); for (var i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % BLOCKS; }
  };
})();

}catch(e){try{console.error("[pack] afk-rotation.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(window.AFK_WC_DATA = window.AFK_WC_DATA || [])[0] = {
  name: '網咖日常',
  lines: [
    '網咖老闆剛剛跑來說再五分鐘要關機器，我王才打一半欸。',
    '隔壁桌泡麵的味道整個飄過來，我的紅水突然不香了。',
    '包台十二小時剩兩小時，我現在每秒都在算經驗。',
    '有人知道怎麼跟網咖老闆凹延長嗎？用天幣付可以嗎。',
    '網咖斷線三次了，我的角色在說話之島應該已經變成雕像。',
    '剛剛去倒個飲料回來，角色已經躺在古魯丁門口了。',
    '網咖這台滑鼠的滾輪壞掉，我回卷都按不到。',
    '鍵盤的 W 鍵黏黏的，不知道上一個人吃了什麼。',
    '隔壁小學生一直偷看我螢幕，說我的騎士好帥，好啦有眼光。',
    '我媽打電話來問我在哪，我說在圖書館，背景一直有人喊攻城。',
    '網咖冷氣開超強，我穿外套打火龍窟。',
    '網咖的耳機一邊有聲音一邊沒聲音，我只聽得到半個世界。',
    '剛剛有人在網咖大喊「誰偷我的帳號」，全場安靜三秒。',
    '老闆說今天點數加送，結果是加送十分鐘，好大方。',
    '我坐的這台常常當機，大家都叫它「被詛咒的 17 號機」。',
    '網咖的螢幕有一條綠線，剛好擋在我的血條上。',
    '有沒有人在台中某間網咖？我在角落那排，戴帽子那個。',
    '我在網咖認識的盟友，結果是坐我對面那位大叔。',
    '下課直接衝網咖，書包裡只有課本跟一包乖乖。',
    '網咖的椅子會自己慢慢降低，打一小時變成跪著玩。',
    '網咖老闆也在玩天堂，剛剛他在頻道上喊收紅水。',
    '包夜的時候最怕睡著，醒來角色被打到剩一件內衣。',
    '剛剛網咖跳電，全場一起發出慘叫，很有團結感。',
    '有人在網咖用喇叭放音樂，整排都在聽他的歌單。',
    '我把帳號密碼寫在發票背面，結果發票被老闆收走了。',
    '網咖的熱狗堡比天堂的寶還難搶，五點一到就沒了。',
    '我每次來網咖都坐同一台，因為只有這台的滑鼠是好的。',
    '有人知道網咖可以帶外食嗎？我想帶鹽酥雞來打王。',
    '我在網咖打到忘記吃晚餐，紅水喝太多肚子好餓。',
    '剛剛有人問老闆怎麼加速，老闆說：買綠水。',
    '網咖開到凌晨三點，整間只剩我跟一堆在掛機的螢幕。',
    '網咖的廁所門壞了，我只好邊上廁所邊用手機看頻道。',
    '網咖會員卡集點可以換一杯紅茶，比天堂的獎勵實在。',
    '剛剛網咖有人打翻可樂，噴到旁邊人的鍵盤，他立刻斷線。',
    '老闆說再吵就把電源拔掉，大家瞬間變成模範生。',
    '我在網咖看到有人用兩台電腦雙開，好專業。',
    '網咖的燈太暗，我按錯把加速藥水賣掉了。',
    '週末網咖爆滿，我只能坐在最旁邊那台舊電腦，跑起來像幻燈片。',
    '我朋友說在網咖打天堂比在家打還有氣氛，因為有人一起罵。',
    '剛剛老闆在廣播：「某某某你媽來了」，三個人同時下線。',
    '我的角色在網咖練的，帳號在家練的，兩邊的我都很累。',
    '在網咖打天堂最痛苦的是，點數剩一分鐘王剛好出來。',
    '網咖的螢幕亮度調不了，我的夜晚地圖什麼都看不到。',
    '有人知道網咖的電腦會不會中木馬嗎？我好怕帳號不見。',
    '網咖的阿姨每次都問我「同學今天又來喔」，我好像住在這裡。',
    '老闆說今天新裝了一台電腦，大家搶著坐，結果顯示卡比舊的還爛。',
    '剛剛有人在網咖大喊「出了！」，我以為是寶，原來是泡麵好了。',
    '網咖的鍵盤空白鍵很大聲，我每按一次全場都知道我在攻擊。',
    '在網咖遇到同學，他在打天堂，我也在打天堂，我們假裝不認識。',
    '我的網咖點數比我的天幣還少。',
    '剛剛去網咖櫃台買點數，老闆問要幾點，我說要能打到王出來。',
    '網咖隔壁的阿伯在玩踩地雷，玩得比我們打天堂還認真。',
    '在網咖最怕的就是背後有人說「借看一下」。',
    '我的帳號在網咖被盜過，現在連打密碼都用手遮著。',
    '有人在網咖用麥克風開團，聲音大到整間都在聽他指揮。',
    '剛剛老闆把冷氣關掉，大家一起流汗打攻城，氣氛超熱血。',
    '網咖的耳機線被扯斷了，我現在只能看字。',
    '我發現網咖最受歡迎的不是遊戲，是飲料機的冰紅茶。',
    '我在網咖交到的朋友，比在學校交到的還多。',
    '網咖的電腦開機要五分鐘，我先開天堂再去買飲料。',
    '今天網咖人好少，大家應該都在家打攻城吧。',
    '我坐的位置後面就是櫃台，老闆一直在看我打王，好有壓力。',
    '剛剛有人在網咖玩到睡著，角色被怪打死，他醒來還繼續玩。',
    '網咖的滑鼠墊上面有一層油，我的游標會自己滑走。',
    '有沒有人跟我一樣，網咖跟家裡的電腦設定不一樣，一直按錯快捷鍵。',
    '網咖老闆剛剛幫我修好電腦，我決定送他一瓶紅水表示感謝。',
    '剛剛有人在網咖問：「天堂可以存檔嗎？」全場沉默。',
    '我在網咖待太久，回家我媽以為我去當兵。',
    '我把網咖當成第二個家，老闆把我當成第二個兒子在念。',
    '網咖今天在辦活動，打贏老闆送一小時，我輸了三次。',
    '剛剛停電五秒，回來的時候我已經在村莊重生了。',
    '在網咖最怕的聲音是「嗶」一聲，那是點數用完的聲音。',
    '有人知道網咖的電腦為什麼都裝一堆奇怪的工具列嗎？',
    '我在網咖看到一個人打天堂打到哭，原來是他的武器爆了。',
    '網咖的阿姨很好，看到我沒吃飯會塞一顆茶葉蛋給我。',
    '我跟朋友約在網咖，結果他去另一間，我們各自打了一晚上。',
    '網咖的電腦桌面上有一堆前一個人沒關的視窗，好可怕。',
    '我在網咖把作業寫完了，用天堂的對話框打的。',
    '剛剛網咖有人放鞭炮慶祝攻城成功，被老闆趕出去。',
    '我在網咖的位置旁邊就是飲水機，喝水比喝紅水還方便。',
    '網咖的螢幕太小，我的角色跟怪物擠在一起分不清楚。',
    '我在網咖的時候最專心，在學校的時候最想睡。',
    '剛剛網咖的電腦自己重開機，我差點把鍵盤吃下去。',
    '網咖的燈突然全亮，原來是警察臨檢，大家都在找身分證。',
    '我在網咖遇過最扯的事，是有人帶枕頭來包夜。',
    '網咖的老闆說他以前也是血盟盟主，現在只能看我們打。',
    '有人在網咖的電腦上留言「此機打寶運差」，我不信邪，結果真的。',
    '網咖的鍵盤少了一個 Q，我所有的快捷鍵都要重設。',
    '我在網咖待了一整天，出門發現天已經黑了兩次。',
    '剛剛有人在網咖喊「誰有多的瞬移卷」，現實中的人都轉頭看他。',
    '網咖今天特價，三小時只要五十元，我把整個週末都賣給它了。',
    '網咖的位子貼著「請勿占位」，我的外套已經占了三個小時。',
    '剛剛在網咖看到有人在抄攻略，筆記本寫得比我國文課本還滿。',
    '老闆你那台印表機可以借印一下血盟名單嗎。',
    '我在網咖認識一個高手，他說他練到現在還沒換過武器。',
    '在網咖遇到停電，最慘的不是斷線，是剛衝裝衝到一半。',
    '網咖的電腦都設定好自動登出，我上個廁所回來要重新登入。',
    '我發現網咖最吵的不是遊戲，是那些在喊「快點補我」的人。',
    '網咖今天爆滿，我只能坐在門口那台會吹到熱風的電腦。'
  ],
  pairs: [
    ['老闆，這台電腦為什麼一直當？', '因為你一直在打火龍窟，它太熱了。'],
    ['誰在網咖偷吃我的雞排？', '它在召喚我，我只是回應牠的呼喚。'],
    ['我點數用完了，誰可以借我十分鐘？', '十分鐘的利息是一瓶白水。'],
    ['你在哪間網咖？我去找你 PK。', '你來啊，我坐的位置後面就是老闆。'],
    ['網咖的耳機為什麼都有怪味？', '那是前一位勇者的汗水，請尊重。'],
    ['我家沒網路，只好來網咖練功。', '我家有網路，但我媽有拔網路線的技能。'],
    ['老闆說包夜送泡麵耶。', '上次送的是過期三天的那種。'],
    ['剛剛誰在網咖大喊我的名字？', '是你媽，她在門口。'],
    ['網咖的電腦可以裝外掛嗎？', '可以，裝了老闆就會親自幫你登出。'],
    ['我在網咖打到天亮，好有成就感。', '我在網咖打到天亮，然後被教官抓到。'],
    ['有人要一起包夜嗎？', '包夜可以，包我的泡麵錢不行。'],
    ['網咖這台的螢幕怎麼是黃色的？', '那是懷舊濾鏡，免費提供。'],
    ['剛剛停電誰沒存到檔？', '天堂沒有存檔啦，你在說什麼。'],
    ['老闆，我的帳號怎麼登不進去？', '你打的是我家 wifi 的密碼。'],
    ['你們網咖有沒有人在賣天幣？', '有，但價格比雞排還貴。'],
    ['我坐的位子剛剛有人哭過。', '應該是衝裝爆掉的那位，請節哀。'],
    ['網咖今天怎麼這麼安靜？', '因為大家都在等王重生，沒人敢說話。'],
    ['為什麼網咖的椅子都會轉？', '方便你轉身躲避老闆的視線。'],
    ['我想在網咖開一個血盟聚會。', '可以啊，費用從每個人的點數扣。'],
    ['老闆說他以前是攻城高手。', '那他為什麼現在在顧網咖？']
  ],
  stories: [
    ['說個網咖的故事。', '有一次我包夜打到凌晨，旁邊的人突然站起來大喊「出了！」', '全網咖的人都圍過去看，以為他打到什麼神裝。', '結果他打到的是一張普通的瞬移卷軸，他只是太久沒掉東西了。'],
    ['我以前在網咖認識一個阿伯。', '他每天早上八點就來，打到晚上八點才走，比上班還準時。', '有一天他沒來，大家都很擔心。', '隔天他來了，說昨天是他孫子生日，他把帳號借孫子練了一天。'],
    ['講一個我被網咖老闆救的故事。', '那天我衝 +8 的武器，手一直在抖，不敢按下去。', '老闆走過來說：「怕什麼，爆了請你喝飲料。」', '我按了，爆了，他真的請我喝了一杯冬瓜茶，那是我喝過最苦的冬瓜茶。'],
    ['我在網咖遇過最感人的事。', '有個小朋友的點數用完了，可是他的血盟在攻城。', '旁邊幾個不認識的大哥一人出十塊幫他加點數。', '後來那個小朋友的血盟贏了，他整個網咖跑一圈跟大家道謝。'],
    ['以前網咖有一台電腦特別快。', '大家都搶著坐，每天早上門一開就有人衝過去。', '後來老闆在上面貼了一張紙：「本機限攻城使用」。', '結果攻城那天，整間網咖的人都說自己在攻城。']
  ],
  songs: [
    '♪網咖的燈～照著我的臉～包夜包到～天又亮一遍～♪',
    '♪泡麵泡麵～三分鐘好了～我的王呢～還要再等一下～♪',
    '♪點數點數～快要用完了～老闆老闆～拜託再給一點～♪',
    '♪我坐在十七號機～它當機的次數比我死的次數還多～♪',
    '♪網咖的冷氣～吹得我好冷～可是攻城的心～永遠那麼熱～♪',
    '♪啦啦啦～我的滑鼠滾輪壞了～往上滑往下滑～回卷都按不到～♪',
    '♪老闆你別看我～我真的在寫作業～只是作業的名字～叫做天堂～♪',
    '♪雞排雞排～你是我的寶～比+9的武器～還要好～♪',
    '（哼著自己亂編的調）♪包夜一晚～回家一頓罵～可是我的騎士～又升了一級啦～♪',
    '♪鍵盤喀喀喀～滑鼠點點點～我的人生～都在這台電腦前面～♪',
    '♪今天的網咖～特別擠～可是我的位子～永遠留在這裡～♪',
    '♪斷線斷線～你為什麼又斷線～我的王我的寶～都在螢幕的另一邊～♪',
    '♪冰紅茶一杯～十塊錢～打王打到～忘記時間～♪',
    '♪老闆老闆～你也來打一場～我們一起～衝去龍之谷～♪',
    '♪耳機只有一邊響～我的世界只剩一半～可是另一半～還是在打怪～♪'
  ]
};

(window.AFK_WC_DATA = window.AFK_WC_DATA || [])[1] = {
  name: '攻城血盟嗆聲',
  lines: [
    '今晚攻城誰要來？我們盟缺坦缺補缺腦。',
    '我們血盟招人，條件很簡單：會上線、會說話、會跑。',
    '剛剛那個盟主喊宣戰，結果攻城時間到了他還在睡覺。',
    '肯特城城主每次都說要減稅，最後都減到自己的口袋。',
    '奇岩城今晚誰打？我負責在城門口哭。',
    '攻城的時候最怕的不是敵人，是自己人誤點把城門打掉。',
    '有沒有人要組隊去奪城？輸了算我的，贏了算你的。',
    '我們盟主說今晚一定要拿下城堡，然後他就斷線了。',
    '宣戰訊息一出來，頻道瞬間變成辯論大會。',
    '攻城最好笑的是，兩邊都說自己是正義的一方。',
    '我們盟人數不多，但是嘴砲的火力全伺服器第一。',
    '剛剛有個盟在頻道喊要清場，結果被一個法師清掉了。',
    '攻城前大家都很勇，攻城後大家都在村莊補血。',
    '我們盟規第一條：攻城不准偷懶。第二條：輸了不准怪盟主。',
    '有人說我們盟是廢物盟，我們只是比較擅長撤退。',
    '城門被打掉的那一刻，全盟的人都在頻道打一排驚嘆號。',
    '盟主說攻城要準時，結果他自己遲到半小時說網咖排隊。',
    '剛剛有人在城門口擺攤賣紅水，攻城的人都去買了。',
    '我們盟的口號是：打不過就加入，加入了也打不過。',
    '攻城的時候誰在亂放火牢？把自己人燒成一排烤肉。',
    '昨天攻城輸了，盟主說是因為天氣不好。',
    '有人要轉盟嗎？我們盟福利超好，每天都有人發紅水。',
    '那個紅名的又在說話之島殺新手了，有人要去處理一下嗎？',
    '我們盟最強的不是盟主，是那個每次都準時上線的補師。',
    '奇岩城的守城方今天全員上線，看來是真的怕了。',
    '攻城時最怕聽到的一句話：「守護塔快爆了！」',
    '剛剛有人在頻道喊單挑，結果帶了一整盟的人去。',
    '我們盟主的武器是+9的，可是他的判斷力是+0的。',
    '攻城戰報：我們打掉了三座守護塔，和自己盟友的一座帳篷。',
    '大家冷靜，攻城只是遊戲，輸了明天再打回來。',
    '剛剛那個盟主說要和平，下一秒就宣戰了，翻臉比翻書還快。',
    '有人知道海音城今天誰在守嗎？我想去參觀一下。',
    '我們盟的人都很佛系，攻城的時候大家都在打坐。',
    '攻城之前先吃飯，打到一半餓了只能喝紅水撐著。',
    '那個說要洗我們盟的人，現在在哪裡？出來單挑啊。',
    '我們盟主打字很慢，等他下指令城都已經被打下來了。',
    '攻城最熱血的是喊口號，最累的是跑回去拿裝備。',
    '剛剛有人在攻城區迷路，跑到敵人的城堡裡面去了。',
    '城主說今天開放城堡參觀，結果大家都在搶他的寶箱。',
    '我們盟的紀律很嚴格，遲到的人要負責買全盟的紅水。',
    '攻城輸了不可怕，可怕的是盟主開始發表感言。',
    '剛剛那個紅名法師說他是正義的，我看他的名字顏色不太同意。',
    '有沒有人跟我一樣，攻城的時候都在後面撿東西？',
    '我們盟最近在研究新戰術：大家一起衝，誰死了算誰的。',
    '攻城的時候網路延遲，我的角色在城門口跳舞跳了十秒。',
    '那個盟每次都說要來打我們，然後每次都說下次。',
    '剛剛有人在頻道公布我們盟的戰術，原來是我們自己人。',
    '攻城勝利的那一刻，全盟的人都在打「GG」。',
    '我們盟主說要招收高手，結果招到的都是嘴砲高手。',
    '剛剛有人在城牆上掛機，被當成守護塔打了半小時。',
    '我們盟的口號又改了：今天不打城，明天也不打。',
    '攻城的時候最好用的技能，叫做「快跑」。',
    '剛剛那個盟在頻道說我們偷襲，我們只是剛好路過。',
    '我們盟有一個人專門負責在頻道罵人，其他人專心打。',
    '攻城的時候我的手機一直響，原來是我媽在問我吃飯了沒。',
    '那個盟主每次都喊「衝啊」，然後自己站在最後面。',
    '我們盟最近人很少，攻城的時候只能派一個人去插旗。',
    '剛剛有人在攻城區開商店，賣「攻城必勝符」，其實是白紙。',
    '城堡被打下來的時候，城主在頻道說：「我只是借你們玩一下。」',
    '我們盟主的名言：「輸了不要緊，重要的是我們輸得很帥。」',
    '有人要去打紅名的嗎？聽說他身上有一把好武器。',
    '剛剛那個紅名被正義的人追了三張地圖。',
    '攻城的時候最怕斷線，回來的時候城已經換人了。',
    '我們盟主今天在頻道發誓要拿城，明天應該會發誓要退休。',
    '剛剛有人說我們盟是殭屍盟，因為我們一直死一直復活。',
    '攻城前一晚，全盟的人都在衝裝，攻城當天一半的人裝備都爆了。',
    '我們盟最強的戰術：讓敵人笑到忘記打我們。',
    '那個盟每次攻城都帶一堆小號，看起來人很多，其實都是同一個人。',
    '攻城的時候我負責補血，可是我自己的血都快沒了。',
    '我們盟主說他打字太慢，所以改用語音，結果他的麥克風壞了。',
    '剛剛有人在攻城區撿到一把武器，原來是敵方盟主的。',
    '城主今天心情很好，宣布全城的人都可以免費進城堡參觀。',
    '我們盟的人都很有禮貌，殺人之前都會先說「不好意思」。',
    '攻城輸了以後，我們盟開了一場檢討會，檢討了三小時，結論是下次再說。',
    '那個說要洗頻道的人，現在在洗什麼？洗碗嗎？',
    '我們盟主每次都說最後一次攻城，已經說了二十次了。',
    '剛剛有人在頻道說他一個人打下了一座城，大家都在問他吃了什麼。',
    '攻城的時候我們盟的人都穿一樣的衣服，結果打成一團分不清楚誰是誰。',
    '那個盟的人很團結，連退盟都一起退。',
    '我們盟的補師很厲害，可以一邊補血一邊罵人。',
    '剛剛有人說要拿我們的城，我們的城說牠不想被拿。',
    '攻城的時候誰把城門打開的？給我出來負責。',
    '我們盟主今天的宣戰文寫了三百字，對方只回了一個字：「好」。',
    '剛剛那個紅名說他要改過自新，下一秒又殺了一個新手。',
    '攻城最痛苦的不是輸，是打了三小時對方只來了兩個人。',
    '我們盟的人都很老實，被打了只會說「好痛」。',
    '剛剛有個盟說他們是全伺服器最強的，然後被我們盟的新手打敗了。',
    '攻城的時候網咖的人都在幫我加油，老闆還幫我開了冷氣。',
    '那個盟主說他要退休，然後隔天又開了一個新盟。',
    '我們盟的攻城計畫書寫了十頁，實際執行的只有第一頁。',
    '剛剛有人在頻道說要單挑我們盟主，我們盟主說他今天身體不舒服。',
    '攻城的時候最可靠的不是盟友，是你包包裡的回卷。',
    '那個盟的口號是「團結就是力量」，可是他們的力量都用在吵架。',
    '我們盟主說贏了請全盟吃雞排，大家打得特別認真。',
    '剛剛有個新手問攻城要準備什麼，我說準備好被打死。',
    '城主的寶箱裡只有一張紙條：「下次再來」。',
    '我們盟的戰術板上寫著：「先衝，再說」。',
    '攻城的時候有人在城牆上釣魚，說是在等敵人上鉤。',
    '剛剛那個盟的盟主跟我們盟主私訊吵架，吵到最後變成朋友。'
  ],
  pairs: [
    ['你們盟今晚還敢來攻城嗎？', '我們不是不敢，是怕你們輸了又哭。'],
    ['你那把武器是撿來的吧？', '撿的也比你衝爆的強。'],
    ['你們盟主是不是在睡覺？', '他在夢裡已經拿下三座城了。'],
    ['你一個法師也敢來城門口？', '我來幫你們放火，不用謝。'],
    ['昨天是誰在背後偷打我？', '是正義，正義從來不需要從正面來。'],
    ['你們盟人好少喔。', '少才好，分寶的時候不用排隊。'],
    ['城主大人今天心情好嗎？', '本來很好，看到你們之後就不好了。'],
    ['你敢單挑嗎？', '敢啊，我單挑你們全盟。'],
    ['你們盟是不是又輸了？', '我們是戰略性撤退，不懂不要亂說。'],
    ['你的裝備好爛喔。', '我的裝備爛，可是我的嘴不爛。'],
    ['你們盟主講話好大聲。', '他只是想讓敵人聽得清楚一點。'],
    ['你知道我是誰嗎？', '知道，昨天被我打回村的那位。'],
    ['我們盟今天要拿下你們的城！', '好啊，我們先去吃個宵夜，等你們。'],
    ['紅名的那個，你給我站住！', '我站住你也打不過我啊。'],
    ['你們盟的補師怎麼都不補我？', '因為你上次罵她，她說要讓你好好反省。'],
    ['城門快破了，大家快回來守！', '我在網咖買飲料，再等我五分鐘。'],
    ['你們是不是用外掛？', '我們用的是團隊精神，你們沒有。'],
    ['下次攻城我們一定贏。', '這句話我聽了三年了。'],
    ['你們盟主是女生嗎？', '是男生，但他說話比女生還溫柔。'],
    ['我要退盟！', '退了就不能回來喔，我們的紅水也不會再分你了。']
  ],
  stories: [
    ['講一個攻城的故事。', '那年我們盟只有十二個人，對方有四十個。', '盟主說：「我們不用贏，只要讓他們記住我們。」', '最後我們輸了，但是對方盟主在頻道說他打得很累，這就夠了。'],
    ['我遇過最好笑的攻城。', '兩個盟同時宣戰同一座城，結果在城門口遇到。', '兩邊盟主吵了半小時誰先來的。', '吵完攻城時間已經結束了，城主在城牆上看戲看得很開心。'],
    ['以前有個紅名法師很有名。', '他每天都在說話之島殺新手，大家都很怕他。', '有一天一群新手組隊去找他，把他打回村莊。', '從那天起，那群新手就成了伺服器最團結的血盟。'],
    ['我們盟主是一個很神奇的人。', '他每次攻城都會準備一篇很長的演講。', '演講完大家都很感動，然後一起衝出去被打死。', '可是隔天大家還是會準時上線，因為想聽他的下一篇演講。'],
    ['我記得有一次守城。', '我們只剩三個人，守護塔都快沒了。', '突然網咖老闆在現實中大喊：「我也來幫忙！」', '原來他也在玩，他的騎士衝進來，我們守住了。']
  ],
  songs: [
    '♪攻城攻城～衝衝衝～城門一破～大家都成功～♪',
    '♪我是盟主～我最大～可是攻城的時候～我在家～♪',
    '♪城牆高高～守護塔亮～我們的血盟～永遠不投降～♪',
    '♪紅名紅名～你別跑～正義的刀～已經在磨了～♪',
    '♪宣戰書寫了～三百字～對方只回～一個好字～♪',
    '♪補師補師～拜託補我～我願意請你～吃一碗麵～♪',
    '（用攻城口號的調子亂唱）♪輸了不要緊～帥最重要～明天再來～我們還在～♪',
    '♪城主城主～寶箱借我看～裡面有什麼～讓我開一開～♪',
    '♪我們盟人少～可是嘴巴很多～打不贏的時候～就用罵的～♪',
    '♪城門開開～快點進來～我們準備了～熱騰騰的火牢～♪',
    '♪回卷一按～回到村莊～攻城的痛～留給明天想～♪',
    '♪血盟的旗子～在風中飄～我們的盟主～在網咖睡著～♪',
    '♪單挑單挑～你敢不敢～我帶一整盟～跟你單挑～♪',
    '♪守城的夜～好漫長～守護塔的光～照著我的臉龐～♪',
    '♪今天的城～是我們的～明天的城～是誰的都可以～♪'
  ]
};

}catch(e){try{console.error("[pack] afk-worldchat-data1.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(window.AFK_WC_DATA = window.AFK_WC_DATA || [])[2] = {
  name: '打寶衝裝交易',
  lines: [
    '剛剛衝 +7 爆了，我決定今天不再碰卷軸。',
    '出一把 +6 的骰子匕首，價格好談，不要問我為什麼不衝。',
    '收祝福的對武器施法的卷軸，價錢好說，人在奇岩。',
    '有人知道現在紅水一瓶多少嗎？我覺得又漲了。',
    '剛剛有人說他連續衝了五次都成功，我不信。',
    '我的武器 +8，我不敢再衝了，就讓它當傳家寶。',
    '黑市今天又上架了一把好劍，可惜我只有三百塊。',
    '交易前請先確認，上次有人用 +0 冒充 +7 騙我。',
    '衝裝的秘訣：選一個好時辰，洗手，深呼吸，然後爆掉。',
    '我打了一整晚的王，掉了一瓶紅水。',
    '有人要收屍體嗎？我是說，有人要收我剛爆掉的裝備殘骸嗎？',
    '我的運氣都用在衝裝上了，所以考試都考不好。',
    '剛剛黑市有人賣金卡，我看了一下價格，決定回去繼續打怪。',
    '交易請找有名字的人，不要找名字是一串亂碼的。',
    '我把全部家當拿去衝裝，現在只剩一套新手裝。',
    '有人知道哪裡掉變形控制戒指嗎？我找了三天。',
    '出清背包，所有東西一律半價，只要你肯來拿。',
    '剛剛我在說話之島撿到一把匕首，原來是新手掉的。',
    '衝裝衝到手軟，結果一件都沒成功，我的手是不是有詛咒。',
    '收 +5 武官護鎧，有的密我，價格比黑市好。',
    '有人在賣假的祝福卷軸，大家交易要小心。',
    '我的背包裡有一百張瞬移卷軸，但是我捨不得用。',
    '打寶的時候最怕的是背包滿了，好東西掉在地上撿不起來。',
    '剛剛有人說他打到遺物了，全頻道都在恭喜他。',
    '衝 +9 前我先去廟裡拜拜，結果還是爆了，神明可能不玩天堂。',
    '我的龍鑽都拿去找遺物了，現在窮到只能喝白水。',
    '出售：一顆破碎的心，因為我的 +8 剛剛爆了。',
    '收：一個好運氣，價格隨便開。',
    '有人知道怎麼把 +0 衝到 +10 不爆嗎？我付錢學。',
    '我打寶打了三個月，掉最好的東西是一張普卡。',
    '有沒有人要合買一把武器？我出一半，你出一半，我用一半的時間。',
    '剛剛黑市的老闆看到我就把好東西收起來了。',
    '交易的時候不要急，看清楚強化值，+6 跟 +9 差很多。',
    '我的倉庫裡都是捨不得賣的垃圾。',
    '有人收卡片嗎？我有一疊普卡，可以換一碗泡麵就好。',
    '衝裝成功的那一刻，我在網咖大叫，老闆以為我中樂透。',
    '剛剛有人用祝福卷軸一次跳了三級，我嫉妒到不行。',
    '我把武器衝到 +7 就收手了，做人要知足。',
    '收購的 NPC 又來了，可惜他要的東西我都沒有。',
    '打寶最開心的不是掉寶，是掉寶的時候旁邊沒人。',
    '我的武器名字太長了，因為前面一堆祝福遠古屬性。',
    '有人知道遺物要怎麼弄比較快嗎？我已經打了一個禮拜。',
    '剛剛跟人交易，他給我的是詛咒的卷軸，我差點哭出來。',
    '我決定以後衝裝前先存檔，喔對，天堂不能存檔。',
    '收：+10 以上的武器，用龍鑽收，有的密我。',
    '黑市的東西越來越貴，我的錢包越來越薄。',
    '打寶的時候我都會帶一瓶綠水，跑得比較快，撿得比較多。',
    '有人在賣天幣，一百萬換一頓麥當勞。',
    '我的盔甲 +4 了，下一步要不要衝，我已經想了三天。',
    '剛剛我衝了一個飾品，一次就成功，我是不是要去買彩券。',
    '有人要跟我交換卡片嗎？我缺一張銀卡就集滿了。',
    '交易的時候被騙了，現在我只相信盟友。',
    '我打王掉了一個寶箱，打開裡面是另一個寶箱。',
    '剛剛有人說他的武器是 +15，我請他截圖，他就下線了。',
    '我的背包整理了三次，還是一樣亂。',
    '出：各種藥水，收：各種好運。',
    '衝裝衝到最後，我發現最強的武器是放棄。',
    '剛剛我把一件裝備賣給 NPC，賣完才發現它是祝福的。',
    '有人知道收購 NPC 什麼時候會換東西嗎？我等了好久。',
    '打寶的時候最討厭的是，好東西都掉在怪物堆裡。',
    '我把所有的運氣都用在抽卡上，結果抽到一堆普卡。',
    '剛剛有人在頻道炫耀他的 +9，我默默把我的 +5 收起來。',
    '交易的時候要記得確認數量，上次有人給我一瓶紅水說是一百瓶。',
    '我的倉庫滿了，背包也滿了，我的心也滿了，都是垃圾。',
    '收：龜裂之核，價格好談，有的快密。',
    '打寶打到天亮，掉了一堆材料，可是我不會做東西。',
    '我的武器爆了以後，我改用拳頭打怪，效果其實還不錯。',
    '剛剛黑市上架了一件我找很久的裝備，可是我的錢不夠。',
    '有人知道怎麼把卡片變成龍鑽嗎？聽說收購 NPC 有收。',
    '衝裝的時候我都閉著眼睛按，這樣爆了比較不會難過。',
    '我的盟友說他從來不衝裝，所以他的裝備都是 +0，但是都還在。',
    '剛剛有人送我一把武器，說是爆剩的，我很感動。',
    '交易請在安全區進行，上次有人在野外交易被紅名搶了。',
    '我打了三天的王，終於掉了一個戒指，結果是我已經有的。',
    '有人要收我的盾牌嗎？它擋過很多刀，很有經驗。',
    '衝裝的機率是假的，我的人生才是真的。',
    '剛剛我在想，如果天堂的機率跟考試一樣，我早就 +15 了。',
    '收購 NPC 說要收 +7 的，我手上只有 +9 的，算了還是賣吧。',
    '打寶的時候，我都會跟怪物說：拜託掉一點好東西。',
    '我的錢都花在紅水上了，因為我很容易死。',
    '有人知道遺物可以合成嗎？聽說以後可以 +1。',
    '剛剛我撿到一張金卡，我以為我在做夢，結果是普卡反光。',
    '交易的時候我都會說「謝謝老闆」，這樣比較不會被騙。',
    '我把裝備賣了換紅水，換了紅水去打王，打了王掉裝備，人生就是一個循環。',
    '衝裝衝到一半網咖停電，我到現在都不知道有沒有成功。',
    '剛剛有人在頻道問「這個值多少錢」，結果沒說是什麼東西。',
    '收：一個願意陪我打寶的朋友，薪水是平分掉寶。',
    '我的武器是 +6，安定值是 6，所以我一直不敢再按。',
    '剛剛黑市的老闆跟我說：「年輕人，衝裝要量力而為。」',
    '打寶最痛苦的不是沒掉，是掉了你不能用的職業裝。',
    '有人要買我的帳號嗎？開玩笑的，我捨不得。',
    '我的龍鑽數量比我的朋友數量還多。',
    '剛剛我把一件 +9 的裝備當成 +0 賣掉了，我需要冷靜一下。',
    '衝裝前我都會先跟武器說對不起，以防萬一。',
    '收購的 NPC 都很挑，可是他們給的錢真的很多。',
    '打寶打到眼睛花，看到什麼都覺得是寶。',
    '有人知道哪裡可以打到 8 級以上的法術書嗎？聽說龍鑽收得很高。'
  ],
  pairs: [
    ['你的 +9 是怎麼衝的？', '先爆三把 +8，第四把就成功了，很簡單。'],
    ['這把武器賣多少？', '對你的話，算你兩倍價。'],
    ['我剛剛衝成功了！', '恭喜，記得截圖，不然沒人信。'],
    ['有人收卡片嗎？', '有，收購 NPC 用龍鑽收，比賣黑市好多了。'],
    ['你的武器怎麼不見了？', '它去了一個更好的地方，叫做爆裝天堂。'],
    ['交易嗎？我給你一百萬。', '一百萬天幣還是一百萬冥紙？'],
    ['你背包怎麼那麼多垃圾？', '那不是垃圾，那是我的回憶。'],
    ['你相信衝裝有技巧嗎？', '我相信，技巧就是不要衝。'],
    ['你剛剛賣掉的是祝福的耶！', '……我可以假裝沒聽到嗎？'],
    ['黑市的價格怎麼又漲了？', '因為你看起來很有錢。'],
    ['你打王掉了什麼？', '掉了一條命跟一堆面子。'],
    ['可以借我一張卷軸嗎？', '可以，爆了不要怪我。'],
    ['這件裝備是真的 +7 嗎？', '你可以拿去收購 NPC 那邊驗一下。'],
    ['我要把全部家當拿去衝！', '那你先把網咖的點數存好，等一下會需要哭的時間。'],
    ['你為什麼都不衝裝？', '因為我的裝備是我老婆，不能冒險。'],
    ['有人要合買遺物嗎？', '合買可以，可是誰要穿？'],
    ['我剛剛撿到一張金卡！', '恭喜，記得拿去龍鑽收購，一千顆耶。'],
    ['你的裝備好閃喔。', '因為是借來的，要還的。'],
    ['你知道哪裡打得到好東西嗎？', '知道，在別人的背包裡。'],
    ['我的 +8 爆了……', '節哀，下一把會更好的。']
  ],
  stories: [
    ['說一個衝裝的故事。', '我有一個朋友，他把一把武器從 +0 衝到 +9，一次都沒爆。', '他很得意，說要衝到 +10 給大家看。', '按下去的那一刻，他的武器發出強烈的銀光，然後就消失了，他到現在還在用那把武器的名字當暱稱。'],
    ['我被騙過一次。', '有人說要用一千萬跟我買一把 +7 的劍。', '交易的時候他放了一千萬，我放了劍，按下確認的那一刻他把錢改成一千。', '從那天起，我交易都會看三遍數字。'],
    ['講一個打寶的奇蹟。', '有一天我在打一隻很弱的怪，打了一整個下午。', '傍晚的時候，牠掉了一張金卡。', '我把那張卡供在倉庫裡，每次登入都會去看它一眼。'],
    ['以前黑市有一個傳說。', '據說每天凌晨三點，黑市會上架一件神裝。', '很多人熬夜等，可是從來沒有人看到。', '後來有人發現，那個傳說是黑市老闆自己放的，為了讓大家熬夜買東西。'],
    ['我爸以前也玩天堂。', '他說他那個年代衝裝要去廟裡求籤。', '我問他準不準，他說求到上上籤那次，他的武器爆了。', '他說從那天起，他就不信神，只信運氣。']
  ],
  songs: [
    '♪衝衝衝～衝裝衝衝衝～成功的時候～我是英雄～♪',
    '♪爆爆爆～我的武器又爆了～銀色的光～帶走了它～♪',
    '（把情歌裡的愛都唱成錢）♪錢錢錢～我的天幣在哪裡～打了一整晚～只有幾個硬幣～♪',
    '♪卷軸一張～兩張～三張～我的武器～還是一樣～♪',
    '♪黑市黑市～你好貴～我的錢包～在流眼淚～♪',
    '♪金卡金卡～快出來～我等了你～一整年～♪',
    '♪+7 +8 +9～我的心跳～越來越快～拜託不要爆～♪',
    '♪收購收購～龍鑽收購～我的卡片～變成財富～♪',
    '♪打寶打寶～打到天亮～掉了一堆～不能用的裝～♪',
    '♪祝福卷軸～跳三級～我的運氣～今天特別好～♪',
    '♪倉庫滿了～背包滿了～我的心～也被垃圾塞滿了～♪',
    '♪遺物遺物～你在哪～我找了三天～還是沒有找到它～♪',
    '♪衝裝之前～先拜拜～神明說～你自己保重吧～♪',
    '♪交易交易～看清楚～不然你的寶～就變成別人的～♪',
    '♪我的武器～是我的命～可是它～比我更容易死～♪'
  ]
};

(window.AFK_WC_DATA = window.AFK_WC_DATA || [])[3] = {
  name: '冷笑話諧音梗',
  lines: [
    '為什麼騎士都不怕冷？因為他們都有「盔」暖。',
    '法師最討厭什麼水果？「沒」果，因為沒魔了。',
    '妖精射箭都很準，因為她們從小就「精」準。',
    '黑暗妖精為什麼不交朋友？因為他們很「暗」靜。',
    '王族為什麼都很有錢？因為他們有「王」牌。',
    '紅水為什麼是紅的？因為它很「害羞」。',
    '綠水喝了會跑很快，因為它「綠」燈。',
    '瞬移卷軸最怕什麼？怕被「卷」進去。',
    '回卷為什麼叫回卷？因為它會「回」你家。',
    '怪物為什麼都站在原地？因為牠們在「等」級。',
    '我昨天夢到我變成史萊姆，醒來發現只是被子太軟。',
    '古魯丁的居民最喜歡什麼運動？「古」爾夫球。',
    '說話之島為什麼叫說話之島？因為島上的人都很愛聊天。',
    '火龍窟的火龍為什麼不感冒？因為牠一直在「發燒」。',
    '騎士的馬為什麼跑不快？因為它是「騎」士的馬，不是「快」士的馬。',
    '為什麼盟主都很累？因為他們要「盟」著頭做事。',
    '傲慢之塔為什麼那麼高？因為它很「傲」。',
    '法師施法的時候為什麼要唸咒語？因為怕忘記。',
    '天幣為什麼叫天幣？因為它來自「天」堂。',
    '我問怪物為什麼不掉寶，牠說「沒寶」可以掉。',
    '卷軸爆了以後去哪裡？去「卷」土重來。',
    '我的武器很怕熱，因為它是「冷」兵器。',
    '紅名的人為什麼都很生氣？因為他們「紅」了眼。',
    '為什麼補師都很溫柔？因為她們「補」心。',
    '弓箭手最喜歡什麼食物？「箭」餅。',
    '史萊姆最喜歡什麼運動？跳跳跳。',
    '骷髏為什麼不去打架？因為牠沒有「膽」。',
    '殭屍為什麼走很慢？因為牠「死」氣沉沉。',
    '我昨天跟怪物講笑話，牠笑到掉了一瓶紅水。',
    '衝裝為什麼叫衝裝？因為衝完就「裝」不下去了。',
    '黑市為什麼叫黑市？因為價格黑到不行。',
    '收購 NPC 為什麼都很有錢？因為他們「收」了很多。',
    '我的角色很胖，因為他每天都在「吃」經驗。',
    '盾牌最喜歡說什麼？「擋」然啊。',
    '劍跟刀吵架，劍說：你很「鈍」。',
    '為什麼魔法書很重？因為裡面有很多「法」量。',
    '龍為什麼都住在洞裡？因為牠們很「龍」宅。',
    '我問 NPC 為什麼一直站著，他說他在「站」崗。',
    '史萊姆跟水說：我們是一家人。水說：你比較黏。',
    '我去買紅水，老闆說：要「紅」包嗎？',
    '為什麼妖精的耳朵那麼長？因為她們很會「聽」話。',
    '騎士為什麼都很老實？因為他們有「騎」士精神。',
    '法師最怕什麼？怕「魔」力用完。',
    '我的帳號為什麼叫阿明？因為我很「明」白。',
    '天堂裡最冷的地方在哪裡？在我的錢包裡。',
    '為什麼怪物都很醜？因為牠們沒有化妝。',
    '我昨天打了一隻怪，牠說：「你好兇」。',
    '回城的時候我都會說「我回來了」，雖然沒人在家。',
    '為什麼頻道都那麼吵？因為大家都很「頻」繁。',
    '我把冷笑話講給盟友聽，他說他要退盟。',
    '有一隻怪物去看醫生，醫生說：你「怪」怪的。',
    '紅水跟白水吵架，紅水說：你很「白」目。',
    '我問盟主要去哪打王，他說：「王」哪裡就去哪裡。',
    '為什麼瞬移卷軸都很貴？因為它很「瞬」間。',
    '我的角色很會跳舞，因為他是「舞」者，不是武者。',
    '史萊姆為什麼不會生氣？因為牠很「軟」。',
    '我昨天跟補師說謝謝，她說「不客氣，補你應該的」。',
    '弓箭手跟騎士說：「你的盾好大。」騎士說：「你的箭好細。」',
    '為什麼法師都戴帽子？因為怕頭「冷」掉。',
    '我去黑市買東西，老闆說：「黑」你沒商量。',
    '為什麼攻城都在晚上？因為白天大家要上班上課。',
    '我的武器叫小黑，因為它很黑，常常爆。',
    '為什麼網咖的泡麵特別好吃？因為是在打王的時候吃的。',
    '我問怪物：你為什麼不還手？牠說：我在「讓」你。',
    '龍說：我不是在噴火，我是在「火」大。',
    '為什麼騎士的盔甲都很亮？因為他們每天都在擦。',
    '我昨天跟NPC聊天，他說他已經站了三年了。',
    '黑暗妖精說：我不是黑，我是「暗」光。',
    '為什麼大家都要變身？因為原本的樣子太「平」凡。',
    '我昨天跟怪物說「對不起」，牠還是把我打死了。',
    '紅名的人為什麼要去教堂？因為想要「洗」白。',
    '為什麼經驗值那麼難升？因為它很「經」貴。',
    '我的盟友叫我「寶」，因為我都不掉寶。',
    '為什麼收購的人都喊「意者密」？因為他們很「密」切。',
    '為什麼卡片都很薄？因為牠們很「卡」。',
    '老人家都說：年輕人，衝裝要衝在「安」定值以內。',
    '我阿公說他以前打天堂都用「腳」打，因為手要拿飯。',
    '阿伯說他年輕的時候，天堂的怪物都很有禮貌。',
    '我阿嬤看我打天堂，問我那個是不是在演布袋戲。',
    '為什麼老玩家都很慢？因為他們在「回」憶。',
    '我爸說他以前練功都是用走的，沒有綠水。',
    '阿伯說：「我們那個年代，掉一瓶紅水都要開慶功宴。」',
    '老盟主說：「以前的攻城，大家都是用手打字罵人的。」',
    '我問老玩家為什麼還在玩，他說：「習慣了，戒不掉。」',
    '阿公說他以前打王，打了三天三夜，最後王自己累死了。',
    '老人家說：「年輕人不要一直衝裝，要多練功。」然後他自己衝爆了三把。',
    '我阿伯說他以前是伺服器第一騎士，可是沒人記得他的名字。',
    '老玩家說：「以前頻道很安靜，大家都在專心打怪。」',
    '阿公說：「我以前打天堂的時候，網咖一小時要四十塊。」',
    '老人家說：「以前沒有收購 NPC，東西都要自己喊。」',
    '我爸說他以前的騎士，現在還在他的舊電腦裡面。',
    '阿伯說：「年輕人，你知道什麼是真正的攻城嗎？就是一整晚不睡覺。」',
    '老盟主說他退休以後，最想念的不是城，是那些一起打城的人。',
    '我問阿公最好的裝備是什麼，他說：「是陪你一起打的朋友。」',
    '老人家都說：「天堂沒有存檔，人生也沒有。」',
    '阿伯說：「我們以前衝裝都要先洗澡，代表誠意。」',
    '我阿嬤說：「打電動可以，但是要記得吃飯。」',
    '老玩家說：「以前的新手都很有禮貌，會說請跟謝謝。」',
    '阿公最後說了一句：「玩遊戲開心最重要。」然後他就去睡了。'
  ],
  pairs: [
    ['你知道為什麼史萊姆不會游泳嗎？', '因為牠本身就是水。'],
    ['你知道騎士最怕什麼嗎？', '怕「騎」不起來。'],
    ['為什麼法師都很瘦？', '因為他們都在「減」魔。'],
    ['你知道紅水為什麼那麼好喝嗎？', '因為它是用經驗值泡的。'],
    ['你講的笑話好冷。', '對啊，我是冰系法師。'],
    ['為什麼你的角色叫「冷笑話王」？', '因為我說的笑話讓怪物都凍住了。'],
    ['你知道什麼東西越衝越少嗎？', '我的武器。'],
    ['你知道為什麼怪物都不笑嗎？', '因為牠們聽不懂我們的梗。'],
    ['你好像很閒。', '我在等王重生，順便等你笑。'],
    ['講一個好笑的。', '我的 +9 武器。'],
    ['你知道哪個職業最會唱歌嗎？', '妖精，因為她們有「精」靈的聲音。'],
    ['為什麼你一直講冷笑話？', '因為攻城太熱了，我幫大家降溫。'],
    ['阿伯你以前很強嗎？', '我以前很強，現在是很強的回憶。'],
    ['阿公你玩幾年了？', '比你的年紀還多兩年。'],
    ['你知道什麼東西最怕冷嗎？', '我的冷笑話，因為它自己都會發抖。'],
    ['為什麼頻道上都沒人笑？', '他們在心裡笑，只是不好意思打出來。'],
    ['你的笑話可以賣錢嗎？', '可以，一則一瓶白水。'],
    ['老人家都怎麼打王？', '慢慢打，王會先睡著。'],
    ['為什麼你的笑話都那麼舊？', '因為它們是傳家寶。'],
    ['你可以停止講冷笑話嗎？', '可以，等我講完這一千則。']
  ],
  stories: [
    ['來說一個冷笑話故事。', '有一天，一隻史萊姆去網咖。', '老闆問牠要包幾小時，牠說：「包到我融化為止。」', '老闆說：「那你現在就可以走了，冷氣很強。」'],
    ['我阿公以前的故事。', '他說他年輕的時候，整個伺服器只有一把 +10 的武器。', '大家都很想看那把武器，所以那個人每天都在城鎮中間站著。', '後來那個人去上廁所，回來發現大家都在對著他的角色拍照。'],
    ['有一個騎士很喜歡講冷笑話。', '他每次打王都會跟王講笑話。', '有一次王聽了他的笑話，竟然笑到掉了一把武器。', '從此以後，全伺服器的人都在練冷笑話。'],
    ['講一個老玩家的故事。', '有個阿伯玩天堂玩了十年，從來沒有衝過裝。', '大家問他為什麼，他說：「我的武器是我老婆送的，不能爆。」', '後來他的老婆也開始玩，第一天就把那把武器衝到 +9。'],
    ['以前有一個法師很怕冷。', '他每次去冰之女王的地方都會穿三件斗篷。', '別人問他為什麼，他說：「我是火系法師，我怕冷。」', '後來他學會了冰系魔法，就再也不怕冷了，因為他自己就是冷的。']
  ],
  songs: [
    '♪冷笑話～一則一則～講到大家～都在發抖～♪',
    '♪史萊姆～跳跳跳～跳到網咖～老闆叫牠滾～♪',
    '♪紅水白水～都是水～喝了以後～都想睡～♪',
    '♪阿公阿公～你好強～以前打王～現在打蒼蠅～♪',
    '♪騎士騎士～盔甲亮亮～可是裡面～全身是傷～♪',
    '（用老歌的調子亂哼）♪想當年～我們打天堂～網咖一小時～四十塊錢啊～♪',
    '♪諧音梗～扣分扣分～可是我還是～一直說一直說～♪',
    '♪法師法師～魔力沒了～只好拿起～法杖敲怪～♪',
    '♪冷冷冷～我的笑話好冷～可是你的心～被我溫暖了～♪',
    '♪老玩家～慢慢走～他的故事～說不完～♪',
    '♪妖精的耳朵～長長～聽得到～你的冷笑話～♪',
    '♪龍說～我不是噴火～我只是～火大了～♪',
    '♪回卷回卷～帶我回家～家裡有阿嬤～煮的飯～♪',
    '♪今天的笑話～特別冷～明天的笑話～會更冷～♪',
    '♪哈哈哈～你笑了沒～沒笑的話～我再講一遍～♪'
  ]
};

}catch(e){try{console.error("[pack] afk-worldchat-data2.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(window.AFK_WC_DATA = window.AFK_WC_DATA || [])[4] = {
  name: '迷因亂唱夜',
  lines: [
    '偶今天粉開心，因為衝裝成功了 XD',
    '3Q 大大的紅水，886 我去打王了。',
    '有沒有人跟偶一樣，覺得今天的怪特別兇 orz',
    '醬子不行啦，攻城要準時啊 = =',
    '你很機車耶，搶我的怪 囧',
    '蝦米？你說 +9 要用龍鑽收？',
    '大大們好，小弟新手一枚，請多指教 m(_ _)m',
    '有人在嗎？頻道好安靜，好像只剩我一個人在打字 ...',
    '剛剛那個人打字全部用注音，我看了十分鐘才看懂。',
    'GG 了，我的武器爆了，誰來救救我 QQ',
    '樓上的你說的對，可是我就是不想聽 XD',
    '不要問，很可怕，我剛剛衝了五次。',
    '我就是這麼帥，連怪物都不敢打我（並沒有）。',
    '今天的運氣是：大凶。今天的心情是：打王。',
    '有圖有真相，沒圖我不信。',
    '頻道上的大大們，有人知道這個怎麼過嗎？謝謝 ^^',
    '推推推，這個盟主講得太好了。',
    '我只是路過，順便打個卡。',
    '這個時候就是要放一個大絕招，可是我的魔力沒了。',
    '我覺得我的角色在對我笑，可能是我太累了。',
    '可愛的妖精妹妹，可以跟我組隊嗎 ^_^',
    '人生就像衝裝，你永遠不知道下一次會不會爆。',
    '剛剛有人說我是神，我說我只是一個普通的騎士。',
    '有人在練火星文嗎？我看不懂你們在說什麼。',
    '我今天心情好，誰跟我說話我都回。',
    '大家晚安，我要去睡了，明天還要上課 zzZ',
    '我又回來了，睡不著，繼續打王。',
    '這個遊戲讓我學會了打字很快，可是錯字很多。',
    '我每次打字都會打錯，可是大家都看得懂，真是太感動了。',
    '有人跟我一樣，在頻道上打字的時候都會配表情嗎 =)',
    '我的角色叫做「天下無敵」，可是我常常死。',
    '頻道上都是高手，只有我是菜鳥 T_T',
    '樓上的大大，你的裝備好閃喔，可以借我看一下嗎？',
    '我今天打了一整天，升了一級，好感動 QQ',
    '有沒有人要一起去看夕陽？在說話之島的海邊。',
    '我覺得天堂的月亮比現實的還漂亮。',
    '剛剛有人在頻道求婚，全頻道都在起鬨。',
    '求婚成功了！恭喜他們，網路情緣萬歲。',
    '有人要結拜嗎？我們一起打天下。',
    '我跟我的網婆認識三年了，還沒見過面。',
    '網路上的愛情就像衝裝，很刺激，可是常常爆。',
    '我的網公說他是帥哥，可是他的角色是一個胖胖的矮人。',
    '有人知道怎麼在天堂裡結婚嗎？我想給她一個驚喜。',
    '我今天被分手了，原因是我打王沒有找她。',
    '剛剛那個人在頻道上唱歌，我覺得他唱得比原唱還好笑。',
    '大家一起來接龍：我今天打王，然後……',
    '……然後王跑了，我追了三張地圖。',
    '……然後我的紅水喝完了，只好回城。',
    '……然後我在城裡遇到網公，他說他也在打王。',
    '……然後我們一起去打，結果王已經被別人打掉了。',
    '這個接龍好真實，我差點哭了。',
    '有人在頻道問「這個遊戲好玩嗎」，大家都沒回，因為都在玩。',
    '我覺得頻道上最可愛的就是那些新手，什麼都問。',
    '新手：請問怎麼回城？老手：按回卷。新手：回卷是什麼？',
    '剛剛有人問我要不要加入他的盟，我說我已經有盟了，他說：「那就雙開吧」。',
    '有人知道最近流行什麼嗎？我好像跟不上了。',
    '最近流行的是：衝裝爆掉以後在頻道打一排 QQ。',
    '我今天學了一個新詞：「顆顆」，聽說是開心的意思。',
    '有人在頻道打「挖哩咧」，我笑到從椅子上掉下來。',
    '剛剛有人說「我很重要」，然後就斷線了。',
    '我覺得頻道上的人都很有才華，只是沒有用在正確的地方。',
    '有沒有人要跟我一起練歌？我們可以在頻道開演唱會。',
    '我的歌聲很好聽，可是打出來就變成一堆波浪號～～～',
    '剛剛那個人唱歌唱到一半，被王打斷了。',
    '我要點歌！我要聽那首「打王打到天亮」。',
    '這首歌是我自己寫的，叫做「我的武器又爆了」。',
    '有沒有人要合唱？我唱高音，你唱低音，王唱慘叫。',
    '剛剛有人在城門口開演唱會，敵人都停下來聽。',
    '頻道上的演唱會比攻城還熱鬧。',
    '我的偶像是那個每天都在頻道唱歌的騎士。',
    '有人知道他今天會唱什麼嗎？我好期待。',
    '他說今天要唱一首情歌，獻給他的武器。',
    '他的武器上個禮拜爆了，所以這是一首悼念的歌。',
    '好感人，我在網咖聽得眼淚都流下來了。',
    '其實我是被泡麵的辣椒辣到流眼淚的。',
    '頻道上的大家都好有趣，我好喜歡這裡。',
    '我覺得天堂最好玩的不是打怪，是跟大家聊天。',
    '如果有一天天堂關了，我最想念的會是這個頻道。',
    '不要說這麼傷感的話啦，我們都還在啊。',
    '對啊，只要大家還在，天堂就不會關。',
    '我決定今天不打王了，在頻道陪大家聊天。',
    '我也是，王每天都有，朋友不是每天都有。',
    '剛剛那句話好有哲理，我要抄下來。',
    '我把那句話設成我的簽名檔了。',
    '我的簽名檔是：「爆了就爆了，人生還是要繼續」。',
    '我的簽名檔是：「我是騎士，我不怕死，我怕沒紅水」。',
    '有人的簽名檔是：「誰偷了我的瞬移卷軸」，好真實。',
    '大家的簽名檔都好有個性，我的是空白的。',
    '空白也是一種個性，代表你很神秘。',
    '我覺得頻道上的人都很溫暖，比網咖的冷氣溫暖多了。',
    '那是因為大家都在講冷笑話，所以要互相取暖。',
    '我今天要在頻道上待到天亮，誰要陪我？',
    '我陪你，反正我也睡不著。',
    '我也陪你，我的點數還有很多。',
    '我們三個組一個「熬夜盟」好了。',
    '熬夜盟成立！盟規：不准睡覺，不准不說話。',
    '熬夜盟的第一個任務：等王重生。',
    '熬夜盟的第二個任務：吃泡麵。',
    '熬夜盟的第三個任務：在天亮的時候一起說早安。'
  ],
  pairs: [
    ['你為什麼都用注音打字？', 'ㄅㄧㄢˋ ㄉㄚˇ ㄅㄧˇ ㄐㄧㄠˋ ㄎㄨㄞˋ。'],
    ['樓上的你在說什麼？', '我也不知道，我只是想說話。'],
    ['你們聽得懂火星文嗎？', '偶粉懂，因為偶就是火星人。'],
    ['你的表情符號好多喔。', '因為我的臉在螢幕後面看不到 ^^'],
    ['可以不要一直 orz 嗎？', '不行，因為我一直在跪。'],
    ['你唱歌好難聽。', '謝謝，我練了很久。'],
    ['你會唱什麼歌？', '我只會唱一首，叫做「我的紅水又沒了」。'],
    ['有人要點歌嗎？', '我要點「安靜」這首。'],
    ['你剛剛說的那句好經典。', '我也覺得，我要申請專利。'],
    ['你是新手嗎？', '不是，我只是看起來很新。'],
    ['你的網婆是誰？', '是我的武器，我們每天在一起。'],
    ['你為什麼一直在頻道說話？', '因為王還沒重生，我很無聊。'],
    ['大大可以教我嗎？', '可以，第一課：不要叫我大大。'],
    ['熬夜對身體不好喔。', '我知道，可是王對我的心很好。'],
    ['你覺得我們的演唱會怎麼樣？', '很棒，王都被嚇跑了。'],
    ['你今天幾點睡？', '看王幾點死。'],
    ['你的簽名檔好好笑。', '那是我人生的真實寫照。'],
    ['我想加入熬夜盟！', '歡迎，先交一碗泡麵當入會費。'],
    ['XD 是什麼意思？', '就是一個人笑到眼睛瞇起來，嘴巴張很大。'],
    ['你剛剛那句是在嗆我嗎？', '沒有啦，我只是很誠實 =)']
  ],
  stories: [
    ['講一個頻道的故事。', '以前有一個人每天晚上十點都會在頻道說晚安。', '他說了一年，從來沒有斷過。', '有一天他沒有出現，隔天大家都在頻道說晚安，等他回來，他回來的時候哭了。'],
    ['我在頻道上認識的朋友。', '我們一開始只是互相嗆聲，嗆了一個月。', '後來有一次我被紅名追，他跑來救我。', '從那天起我們就變成朋友了，現在還在同一個盟。'],
    ['頻道上的求婚。', '有一個騎士在頻道上跟一個妖精求婚。', '全頻道的人都在等妖精的回答，安靜了五分鐘。', '最後妖精說：「好，可是你要先把你的 +9 武器送我。」大家都笑翻了。'],
    ['我在頻道上辦過一場演唱會。', '一開始只有我一個人在唱，大家都叫我閉嘴。', '唱到第三首的時候，有人開始跟著唱。', '唱到最後，全頻道的人都在唱，那是我玩天堂最快樂的一天。'],
    ['熬夜盟的故事。', '有一次熬夜盟的人一起等王，等到天亮王都沒出現。', '大家都很累，可是都捨不得下線。', '最後太陽出來了，大家一起在頻道說早安，然後才發現王其實早就被別人打掉了。']
  ],
  songs: [
    '（用某首經典情歌的調子，把每個「愛」都唱成「錢」）♪錢啊錢～你跑去哪裡了～我的口袋～只剩下空氣～♪',
    '（用某首經典情歌的調子，把每個「愛」都唱成「錢」）♪有錢的日子～天空都是藍的～沒錢的日子～紅水都是貴的～♪',
    '♪XD XD～我笑到眼睛瞇瞇～你的冷笑話～讓我好開心～♪',
    '♪orz orz～我跪在地上～我的武器～又不見了～♪',
    '♪熬夜熬夜～我們不睡覺～等到天亮～一起說早安～♪',
    '♪偶粉開心～偶粉快樂～因為偶的網公～送偶紅水～♪',
    '♪網路情緣～像衝裝一樣～很刺激～可是常常爆～♪',
    '♪我的簽名檔～是一首詩～寫著我的武器～和我的悲傷～♪',
    '♪頻道上的你～打字好快～我看不懂～可是我好愛～♪',
    '♪～～～～～～（打出一整排波浪號代表高音）♪',
    '♪大大大大～你好厲害～可以教我～怎麼打王嗎～♪',
    '（假裝在唱卡拉 OK）♪接下來這首～獻給我爆掉的 +8～它走得很安詳～沒有痛苦～♪',
    '♪泡麵泡麵～陪我熬夜～比網公還要～貼心～♪',
    '♪Q Q Q～我好難過～可是看到頻道～我又笑了～♪',
    '♪今晚的頻道～像一場派對～每個人都在唱～每個人都在醉～♪'
  ]
};

(window.AFK_WC_DATA = window.AFK_WC_DATA || [])[5] = {
  name: '老玩家講古',
  lines: [
    '想當年，說話之島的新手都會互相分紅水。',
    '以前的伺服器剛開的時候，大家都在古魯丁門口排隊打怪。',
    '我記得第一次看到龍的時候，整個網咖都在尖叫。',
    '以前沒有那麼多傳送，去哪裡都要用走的，走到腿軟。',
    '那時候一把 +7 的武器就可以在伺服器橫著走。',
    '以前攻城的時候，大家都會在頻道上直播戰況。',
    '我第一個角色是妖精，因為我覺得她的耳朵很可愛。',
    '那時候的網咖，一到週末就要排隊等位子。',
    '以前的盟主都很有威嚴，說一句話大家都會聽。',
    '我還記得第一次衝裝成功的感覺，比考試一百分還開心。',
    '以前的紅名很可怕，大家看到都會繞路走。',
    '那時候我們會為了一隻王，在地圖上守一整晚。',
    '以前的頻道沒有那麼多嗆聲，大家都很客氣。',
    '好啦，其實以前的嗆聲比現在還兇。',
    '我記得以前有一個盟，全盟的人都穿一樣的衣服。',
    '那時候的騙子很多，交易都要找朋友當見證人。',
    '以前的攻城，打完以後兩邊的盟主會在頻道上互相道謝。',
    '我第一次被紅名殺的時候，在網咖哭了半小時。',
    '以前的伺服器只有一隻龍，大家搶得頭破血流。',
    '那時候的寶都很少，掉一個戒指就要開慶功宴。',
    '以前我們會在說話之島的海邊開盟會，邊看夕陽邊討論攻城。',
    '我記得有一個玩家，每天都在城鎮中間幫新手補血。',
    '那時候的天幣很值錢，一百萬就可以買一把好武器。',
    '以前的網咖都很吵，大家都在喊「補我」「快跑」。',
    '我記得以前有一個人，全身都是 +0 的裝備，可是他打王都打第一。',
    '那時候大家都沒有攻略，都是自己摸索。',
    '以前的新手都很有禮貌，會跟老玩家說「前輩好」。',
    '我記得第一次加入血盟，盟主送我一把武器，我到現在還留著。',
    '以前的攻城很熱血，大家都會熬夜準備。',
    '那時候的網路很慢，打王的時候常常卡住。',
    '以前我們會用網咖的電話打給盟友，叫他們快上線。',
    '我記得有一次攻城，整個網咖的人都是同一個盟的。',
    '那時候的老闆也會一起玩，還會幫我們加點數。',
    '以前的伺服器有一個傳說，說只要在某個地方站一整晚，就會遇到神秘商人。',
    '我真的去站了一整晚，結果只遇到一隻史萊姆。',
    '以前的頻道上，大家都會分享自己的打王心得。',
    '我記得有一個高手，他打王都不用喝紅水。',
    '那時候大家都說他是外掛，後來才知道他只是很會走位。',
    '以前的血盟都會辦聚會，大家約在網咖見面。',
    '我第一次見到網路上的盟友，發現他是我的國中老師。',
    '那時候他叫我好好讀書，然後一起打了一整晚的王。',
    '以前的妖精都很漂亮，因為大家都花很多時間挑臉。',
    '我記得以前有一個騎士，他的名字叫做「永遠的守護者」。',
    '他真的守護了我們盟三年，後來他去當兵就沒回來了。',
    '聽說他退伍以後有回來看一下，可是伺服器已經變了。',
    '以前的天堂沒有那麼多系統，可是大家都玩得很開心。',
    '那時候最好的禮物，就是盟友送的一瓶紅水。',
    '我記得以前有一個人，他每天都在頻道上說笑話。',
    '他的笑話都很冷，可是大家都很喜歡聽。',
    '後來他不玩了，頻道變得好安靜。',
    '以前的伺服器開服第一天，網咖的人比過年還多。',
    '我記得那天我排了兩個小時才拿到位子。',
    '以前我們會在攻城前一起吃宵夜，吃完再一起衝。',
    '那時候的宵夜是鹽酥雞，現在的宵夜還是鹽酥雞。',
    '以前的玩家都很團結，有人被欺負，全伺服器的人都會去幫忙。',
    '我記得有一次，一個新手被騙了，大家一起湊錢幫他買回裝備。',
    '那時候我才知道，天堂最寶貴的不是寶，是人。',
    '以前的網咖都有一個角落，專門給玩天堂的人坐。',
    '那個角落的空氣裡，都是泡麵和汗水的味道。',
    '可是那是我最懷念的味道。',
    '以前我們會把截圖印出來，貼在網咖的牆上。',
    '牆上貼滿了大家打王成功的照片，像是一面榮譽牆。',
    '我記得我的照片也在上面，是我第一次打到王的那張。',
    '後來網咖倒了，那面牆也不見了。',
    '可是那些回憶都還在我的心裡。',
    '以前的伺服器有一個老玩家，大家都叫他「阿伯」。',
    '阿伯每天都會在頻道上教新手怎麼玩。',
    '他說他玩天堂是為了陪他的兒子。',
    '後來他的兒子不玩了，阿伯還是每天上線。',
    '他說他已經習慣了在這裡跟大家聊天。',
    '以前我們會在新年的時候，在城鎮中間放煙火。',
    '那時候的煙火只是一堆魔法特效，可是大家都覺得好漂亮。',
    '我記得有一年新年，全伺服器的人都在同一個地方倒數。',
    '那是我第一次覺得，網路上的人也可以這麼溫暖。',
    '以前的攻城結束以後，大家都會在頻道上打「辛苦了」。',
    '不管贏還是輸，大家都會互相說辛苦了。',
    '現在想想，那時候的我們，真的很單純。',
    '以前我們會為了一張卡片，在怪物旁邊守一整天。',
    '那時候的卡片很少，有一張普卡就可以炫耀很久。',
    '現在收購 NPC 用一百顆龍鑽收普卡，以前的我一定不敢相信。',
    '以前的我們，最大的煩惱就是網咖的點數不夠。',
    '現在的我們，最大的煩惱是沒有時間玩。',
    '可是只要有空，我還是會回來看看。',
    '因為這裡有我的青春。',
    '以前我的角色是全伺服器最弱的法師，可是我最快樂。',
    '那時候我每天都在想，明天要去哪裡打怪。',
    '現在我每天都在想，明天要去哪裡上班。',
    '有時候我會打開舊電腦，看看我以前的角色。',
    '他還站在那裡，跟以前一模一樣。',
    '只是他身邊的朋友，都已經不在了。',
    '好啦，不要那麼傷感，我們現在不是還在嗎？',
    '對啊，我們還在，天堂也還在。',
    '那我們就繼續打吧，把以前的遺憾都打回來。',
    '今晚有人要一起去打龍嗎？就像以前一樣。',
    '我去！我帶紅水，你帶勇氣。',
    '我也去！我帶泡麵，你帶回憶。',
    '那就這樣說定了，今晚十點，古魯丁門口見。',
    '老地方，老時間，老朋友。'
  ],
  pairs: [
    ['前輩，以前的天堂好玩嗎？', '好玩，因為那時候的我們很年輕。'],
    ['以前的攻城跟現在有什麼不一樣？', '以前是用手打，現在是用心打。'],
    ['阿伯，你玩多久了？', '從你還沒出生就在玩了。'],
    ['以前的網咖一小時多少錢？', '四十塊，可是那四十塊比現在的四百塊還珍貴。'],
    ['你還記得你第一把武器嗎？', '記得，它現在還在我的倉庫裡，+0，可是我捨不得賣。'],
    ['以前的盟主都很兇嗎？', '很兇，可是都很照顧我們。'],
    ['你為什麼還在玩？', '因為這裡有我的朋友，和我的青春。'],
    ['以前的紅名可怕嗎？', '可怕，可是現在想起來也有點懷念。'],
    ['以前有收購 NPC 嗎？', '沒有，以前都是自己在城鎮中間喊。'],
    ['以前的寶好打嗎？', '不好打，所以每次掉寶都很開心。'],
    ['前輩，可以跟我說一個以前的故事嗎？', '可以，可是你要先幫我買一瓶紅水。'],
    ['以前的新手也會被騙嗎？', '會，可是那時候大家都會幫忙找騙子。'],
    ['你以前是什麼職業？', '騎士，因為我想保護別人。'],
    ['以前的頻道也這麼吵嗎？', '更吵，可是吵完大家還是朋友。'],
    ['你有遇過網路情緣嗎？', '有，她現在是我老婆。'],
    ['真的嗎？好浪漫！', '是啊，可是她現在都不讓我玩了。'],
    ['以前打王都要多久？', '一整晚，有時候還要打到隔天。'],
    ['以前的你會熬夜嗎？', '每天都熬，所以現在都有黑眼圈。'],
    ['你覺得天堂最好的是什麼？', '是那些一起走過的人。'],
    ['那我們以後也會變成回憶嗎？', '會的，所以現在要好好珍惜。']
  ],
  stories: [
    ['講一個以前的故事。', '那時候伺服器剛開，我是第一批進來的玩家。', '我們在說話之島一起打史萊姆，打了一整天。', '晚上大家一起在海邊坐著，看著遊戲裡的月亮，說以後要一起去打龍。'],
    ['我的第一個盟主。', '他是一個很溫柔的人，每次攻城前都會說：「大家安全第一」。', '有一次我們被打得很慘，他一個人擋在最後面讓大家逃。', '後來我才知道，那天是他的最後一天，他隔天就去當兵了。'],
    ['一個關於紅水的故事。', '我剛玩的時候很窮，連紅水都買不起。', '有一個不認識的騎士經過，送了我十瓶紅水，什麼都沒說就走了。', '我到現在都不知道他是誰，可是我現在也會送新手紅水，什麼都不說就走。'],
    ['以前網咖的那面牆。', '網咖老闆會把大家打王的截圖貼在牆上。', '我的截圖貼在最角落，因為我打的是最弱的王。', '可是每次我去網咖，都會偷偷看一眼，覺得那是我最驕傲的時刻。'],
    ['伺服器的最後一天。', '有一年我們的伺服器要合併，大家都在最後一天上線。', '我們在城鎮中間排成一個愛心，在頻道上說謝謝。', '然後伺服器關了，可是我們的群組到現在都還在。']
  ],
  songs: [
    '♪想當年～我們在網咖～一碗泡麵～打到天亮～♪',
    '♪說話之島～海邊的月亮～照著我們～年輕的臉龐～♪',
    '♪老地方～老時間～老朋友～我們再見～♪',
    '♪那一年～我是騎士～我想保護～每一個你～♪',
    '♪榮譽牆上～貼著我們的照片～雖然網咖倒了～回憶還在～♪',
    '♪阿伯阿伯～你還在嗎～頻道上～大家都在等你說話～♪',
    '♪紅水一瓶～送給你～不用謝謝～這是天堂的禮物～♪',
    '♪攻城以後～說一聲辛苦了～不管輸贏～我們都是朋友～♪',
    '♪新年煙火～在城鎮中間～全伺服器～一起倒數～♪',
    '♪我的青春～在這裡～我的朋友～也在這裡～♪',
    '（用懷舊的調子慢慢唱）♪那些年～我們一起打的王～現在想起來～還是好燙～♪',
    '♪伺服器關了～可是心還開著～我們的故事～還沒說完～♪',
    '♪今晚十點～古魯丁門口～帶著紅水～帶著回憶～一起走～♪',
    '♪老玩家～慢慢說～新玩家～慢慢聽～這就是天堂～♪',
    '♪謝謝你～陪我走過～這麼多年的～天堂歲月～♪'
  ]
};

}catch(e){try{console.error("[pack] afk-worldchat-data3.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var D = window.AFK_WC_DATA = window.AFK_WC_DATA || [];
  var add = function (i, k, arr) { if (!D[i]) return; D[i][k] = (D[i][k] || []).concat(arr); };

  
  add(1, 'lines', [
    '今晚攻城的集合點在城門口左邊那棵樹，i 人站樹後面就好，我們懂。',
    '盟主說今天一定要拿下城，我先質疑，等等理解，十點成為攻城仔。',
    '敵盟的守護塔被我們硬控了整整三分鐘，塔都快破防了。',
    '我們盟的 e 人負責在頻道喊宣戰，i 人負責默默把城門打掉。',
    '剛剛被敵盟嘲諷說我們只會躺，說實話，很有觸。',
    '攻城前十分鐘全盟都在問尊嘟假嘟今天真的要打。',
    '我們盟主開會像在發脆文，一句話分十則，每則都在碎碎念。',
    '城門打不破的時候，全盟一起破防，畫面非常整齊。',
    '敵盟盟主的宣戰文寫得好長，我們盟只回了三個字：看城門。',
    '新加入的盟友問攻城要帶什麼，我說帶紅水、帶腦、帶網路。',
    '盟主說贏了每人發一顆五星好蘋，大家都問蘋果能不能換龍鑽。',
    '我們盟的補師一路低頭跟在坦後面，被敵盟笑說是大清皮克敏。',
    '攻城輸了沒關係，我們盟最擅長的是隔天再 Ven 回來。',
    '剛剛敵盟喊一句「就這？」，我們盟主當場被硬控五秒說不出話。',
    '攻城排程跟 LCK 季後賽撞期，盟裡一半人說要看比賽。',
    '有人在頻道問我們盟招不招人，盟主說：e 人優先，會補血的 i 人也可以。',
    '敵盟每次被打回村莊都說是網路延遲，這藉口我們已經理解並成為了。',
    '今天攻城的 MVP 是那個站在城門口一直放加速術的法師，默默硬控全場節奏。',
    '盟主說今晚不准有人掛機看直播，結果他自己開著 Hololive 在攻城。',
    '城堡拿下來的那一刻，全盟的頻道訊息多到像脆的留言區。'
  ]);
  add(1, 'pairs', [
    ['你們盟就這點人也敢宣戰？', '人少才好，分城堡稅的時候不用排隊。'],
    ['城門你們打了一小時還沒破，是在跟它談戀愛嗎？', '慢慢打才有感情，打太快城門會破防。'],
    ['我們盟主說今晚一定拿城。', '質疑、理解、等著看你們成為頻道笑話。'],
    ['你們補師怎麼都低頭跟在後面？', '那是陣型，你不懂大清皮克敏的戰術。'],
    ['宣戰文寫那麼長，誰看得完？', '我們盟主是 e 人，話多是天生的。'],
    ['剛剛那波你們怎麼全滅？', '被你們法師硬控了，不是我們菜。'],
    ['尊嘟假嘟？你們真的要打奇岩城？', '真的，連紅水都買好了，只差盟主上線。'],
    ['你們盟招人嗎？', '招，會說話的 e 人跟會補血的 i 人都要。'],
    ['輸了就輸了，為什麼還要嘴？', '嘴輸了才是真的輸。'],
    ['你們城主今天又加稅了。', '那是城堡維護費，五星好蘋要錢的。'],
    ['你們盟為什麼都在晚上十點後才出現？', '十點前要看 LCK，十點後才是我們的主場。'],
    ['城被拿走了，你們盟主說什麼？', '他說：很有觸，明天 Ven 回來。']
  ]);
  add(1, 'stories', [
    ['盟主：今晚八點城門口集合。', '盟員甲：收到，我先去看 LCK。', '盟員乙：收到，我先去看直播。', '盟主：……八點半集合。', '（八點半，城門口只有盟主跟一隻大清皮克敏站在一起。）'],
    ['敵盟：你們這種小盟也想攻城？', '我們盟主：質疑。', '（城門破了）', '敵盟：……理解。', '（隔天，敵盟一半的人加入了我們盟——成為。）']
  ]);

  
  add(4, 'lines', [
    '這把武器的特效太硬控了，我盯著它看了三分鐘忘記打怪。',
    '衝 +10 失敗的那一刻我直接破防，現在還在村莊坐著。',
    '我一開始質疑掛機遊戲，後來理解了，現在成為了掛機仔。',
    '我是 i 人，所以我都在頻道打字，不開麥。',
    '樓上說的那句太有觸了，我截圖了。',
    '尊嘟假嘟？吉爾塔斯真的掉了第二把？',
    '你這發言好脆，一看就知道剛被怪打完。',
    '皇上：Ven 來 Ven 去，朕的龍鑽呢？',
    '打完王後全隊排排站撿東西，好像一排大清皮克敏。',
    '剛剛有人送我一顆紅水，我給他五星好評……喔不，五星好蘋。',
    '今天的運勢：適合衝裝，不適合看結果。',
    '我的角色每天上線八小時，比我本人還勤勞。',
    '只要不看強化結果，就不會破防，這是我的人生哲學。',
    '凌晨三點還在頻道聊天的，都是同一群 e 人。',
    '這個王的血條太長了，我的耐心先破防。',
    '我宣布今天是「不衝裝日」，然後五分鐘後我去衝裝了。',
    '每次掉寶頻道就會出現一排「尊嘟假嘟」。',
    '你這波操作直接把我硬控了，我還在想你怎麼做到的。'
  ]);
  add(4, 'pairs', [
    ['我衝 +9 又爆了。', '破防嗎？'],
    ['你相信掛機一晚上可以升兩級嗎？', '質疑、理解、成為。'],
    ['你是 i 人還是 e 人？', '打王的時候是 e 人，分寶的時候是 i 人。'],
    ['這把武器的光效好帥。', '硬控我了，我也想要。'],
    ['尊嘟假嘟？你抽到神話卡了？', '尊的，截圖給你看。'],
    ['剛剛那段話好有觸。', '有觸就按讚，不要只截圖。']
  ]);
  add(4, 'songs', [
    '♪質疑～理解～成為掛機仔～一覺醒來～又升了兩級～♪',
    '♪尊嘟假嘟～尊嘟假嘟～ +10 的光～真的還假的～♪'
  ]);

  
  try {
    if (typeof NPC_CLAN_MERCY_LINES !== 'undefined' && Array.isArray(NPC_CLAN_MERCY_LINES)) NPC_CLAN_MERCY_LINES.push(
      '我們盟已經破防了，這場就到此為止吧。',
      '質疑過你們，也理解了，現在只想停戰。',
      '盟裡的 e 人都不敢說話了，談和吧。',
      '再打下去我們連城門口的樹都保不住，停手吧。');
    if (typeof NPC_CLAN_TAUNT_LINES !== 'undefined' && Array.isArray(NPC_CLAN_TAUNT_LINES)) NPC_CLAN_TAUNT_LINES.push(
      '這就破防了？我還沒開始硬控。',
      '質疑、理解、成為手下敗將。',
      '尊嘟假嘟？你們真的要停戰？',
      '求和文寫得好脆，我截圖收藏了。');
  } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-worldchat-data4.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var D = window.AFK_WC_DATA = window.AFK_WC_DATA || [];
  var add = function (i, k, arr) { if (!D[i]) return; D[i][k] = (D[i][k] || []).concat(arr); };

  
  add(0, 'lines', [
    '網咖老闆剛剛把我的螢幕關掉說我在這裡睡三天了，我說我在掛機，他說他也是。',
    '隔壁的國中生在跟媽媽視訊，說他在補習班，背景是我在喊「紅水！紅水！」。',
    '網咖的耳機有一股前人的髮油味，戴上去瞬間繼承了別人的人生。',
    '今天網咖坐滿了，我坐在廁所旁邊那台，每三分鐘就有人經過我後面看我衝裝。',
    '網咖的鍵盤空白鍵要用力按，我放技能像在打鼓。',
    '點了一碗網咖牛肉麵，打開來只有麵跟一片肉的回憶。',
    '老闆說包夜送飲料，我選了紅茶，結果是冰塊口味的紅茶。',
    '有沒有人跟我一樣，在網咖打到一半起來上廁所，回來位子被老闆收走了。',
    '包夜到早上六點走出網咖，太陽好刺眼，我好像被淨化術打到。',
    '網咖跳電，全場一片黑，只有我手機的光照著一張絕望的臉。',
    '我在網咖認識的第一個朋友，到現在還不知道他叫什麼，只知道他叫「暗黑小王子」。',
    '網咖老闆說再吵就把我加入黑名單，我說好啊，我在遊戲裡也在你黑名單上。',
    '網咖隔壁大哥打字超大聲，每一個 Enter 都像在宣戰。',
    '網咖的椅子是皮的，夏天坐久起來會發出撕膠帶的聲音。',
    '今天網咖冷氣壞了，大家都脫到剩背心，整排像在打攻城。',
    '有人在網咖用喇叭外放音效，現在整排都知道他剛衝爆。',
    '我把零用錢全部拿去包台，回家只能說我在學校留下來讀書。',
    '老闆娘剛剛送泡麵來的時候說「又是你」，我在這裡已經有熟客等級了。',
    '網咖一小時二十塊的年代，我的人生只值三個小時。',
    '剛剛跟隔壁桌的人同時大喊「出了！」，結果我們在不同遊戲。',
    '網咖廁所的鏡子照出一個黑眼圈的勇者。',
    '網咖監視器拍到我凌晨三點對著螢幕雙手合十求衝裝。',
    '我在網咖從國中坐到現在，椅子的凹痕已經是我的形狀。',
    '剛剛網咖有人點了雞排，整排的人都停下來聞，連怪都不打了。',
    '我們網咖有一台機器專門給輸的人坐，叫「懺悔台」。',
    '下課鐘聲一響，全班一半的人書包都還沒背好就衝去網咖搶位子。',
    '網咖老闆在牆上貼「禁止在本店衝裝」，因為上次有人衝爆砸鍵盤。',
    '我在網咖寫作業，寫一題就打一隻怪，現在數學算到傷害值。',
    '有人知道網咖可以分期付款嗎？我欠老闆四十個小時。',
    '包夜的人都有默契，凌晨四點誰都不准講話，只剩滑鼠聲。'
  ]);
  add(0, 'pairs', [
    ['網咖老闆說我的帳單比我的等級還高。', '那你換個方向想，至少有一樣東西在成長。'],
    ['我媽打來問我在哪，我說在練功。', '她以為你在學太極，其實你在學怎麼被怪打。'],
    ['網咖剛剛跳電我剛好在衝裝。', '恭喜，這是唯一一次斷電救了你的武器。'],
    ['隔壁的人一直看我螢幕。', '收費啊，一分鐘五十天幣，觀摩價。'],
    ['我在網咖睡著，醒來角色在村莊門口。', '你的角色比你還自律，自己回去休息。'],
    ['網咖泡麵加蛋要多十塊。', '天堂加蛋要多一個詛咒卷，看你選哪個。'],
    ['老闆問我要不要續包。', '你回他：要，順便續我的人生。'],
    ['剛剛有人在網咖大哭。', '衝爆還是被分手？'],
    ['我在網咖坐太久，腳麻了。', '你腳麻了還好，我錢包麻了。'],
    ['網咖今天坐滿了好熱鬧。', '熱鬧的是喇叭，安靜的是錢包。'],
    ['老闆，這台的滑鼠會飄。', '老闆說：那是靈異現象，加收驅魔費。'],
    ['網咖有人在偷聽我們盟的語音。', '沒差，我們盟的戰術就是「衝」，聽了也學不會。']
  ]);
  add(0, 'stories', [
    ['跟你們講一個網咖靈異事件。', '凌晨三點，整排電腦突然同時當機。', '大家都尖叫，只有角落那台沒事。', '我們走過去一看，螢幕上是一個角色站在說話之島海邊。', '老闆說那台是十年前一個包夜的人坐的，後來他出國了。', '帳號一直沒登出，角色就一直站在那裡看海。', '……後來我們發現只是老闆自己忘了關。'],
    ['今天在網咖遇到一個國小生。', '他問我天堂怎麼玩，我很熱心教他。', '教了一小時，他說謝謝哥哥，然後把我的位子坐走了。', '我回頭找老闆，老闆說包台時間到了。', '人生第一次被自己的徒弟奪位。'],
    ['網咖包夜的生存守則，我整理給你們。', '一、泡麵要在凌晨一點前點，不然會賣完。', '二、廁所要挑整點去，那時候大家都在打王。', '三、千萬不要在凌晨四點講話，會被全場瞪。', '四、早上六點走出去要戴墨鏡，不然會被太陽秒殺。', '五、回家記得說你在同學家讀書。']
  ]);
  add(0, 'songs', [
    '♪包台包到天亮～泡麵吃到發胖～老闆看我的眼光～像在看一隻小綿羊～♪',
    '♪我的位子在角落～我的耳機少一邊～我的人生在網咖～我的帳單在明天～♪',
    '♪二十塊一小時～換我一整夜的英雄夢～天亮推開網咖門～才想起明天要段考～♪'
  ]);

  
  add(1, 'lines', [
    '今晚八點奇岩城門口，誰沒到誰就是孬，盟主親自點名。',
    '對面盟說要約戰，結果約在他們家門口，原來是怕迷路。',
    '我們盟的戰術很簡單：盟主喊衝，我們衝；盟主喊撤，我們已經躺了。',
    '某盟一直在頻道嗆，嗆到我都想把他們加進我們盟的年度活動表。',
    '剛剛有人說我們盟只會包場，對，因為我們人多，你們羨慕也加不進來。',
    '我們盟的口號是「打得過就打，打不過就嘴」，到現在都很嘴。',
    '對面的盟主宣戰文寫了五百字，我們回一個字：來。',
    '攻城打到一半，對面盟主說他媽媽叫他吃飯，請暫停十分鐘。',
    '昨天約戰對面來了三十個人，我們來了五個，但我們嘴砲的聲量贏了。',
    '你們盟的守城隊是石像嗎？站在那邊都不動。',
    '剛剛那波團戰，我們的補師一路補到自己躺，真男人。',
    '嗆我可以，嗆我盟主不行，嗆我盟主的女朋友……他沒有女朋友。',
    '對面盟說要報仇，報了一整晚，我們都下線了他們還在找。',
    '宣戰之前先看清楚，我們盟的平均等級比你們的平均年齡還高。',
    '奇岩城的城牆上刻著我們盟的名字，旁邊是對面盟用小刀刻的「我會回來」。',
    '對面盟的盟主每次輸都說「是網路延遲」，我看他家的網路是用烽火台傳的。',
    '攻城前全盟在頻道喊加油，喊完一半的人說要去洗澡。',
    '我們盟的會議記錄只有三行：打、不打、誰又沒帶紅水。',
    '剛剛有人私訊我說要單挑，我說好，他問可以帶補師嗎。',
    '盟戰最可怕的不是對面人多，是自己盟有人在對面盟有分身。',
    '我們盟主說今天不准有人在城門口自拍，要拍等拿下城再拍。',
    '對面盟取名叫「無敵戰神」，結果一打就散，應該改叫「無敵散神」。',
    '我們盟最強的武器不是祝福的武器，是盟主那張嘴。',
    '約戰約了三天，終於見面，雙方都在等對方先動手，最後一起回村吃宵夜。',
    '剛剛對面盟在頻道說「明天見」，我們盟回「明天我要上班」，氣勢瞬間沒了。',
    '想嗆人之前先確定你的紅水夠，我看你的嘴比藥水還多。',
    '你們盟上次守城只守了三分鐘，連泡麵都還沒泡開。',
    '我們不是不想約戰，是你們每次約的時間都在我們打王的時候。',
    '今天的攻城主題是：誰先喊「撤」誰請吃雞排。',
    '盟裡有人說要退盟去對面，盟主說好，順便幫我們探探他們的城門。',
    '對面盟主剛剛在頻道道歉，十分鐘後又在頻道嗆，這就是所謂的反覆橫跳。',
    '城門口的守衛都認得我了，每次看到我都主動讓路，因為我常常在那裡躺。',
    '你嘴這麼厲害，要不要報名我們盟的「頻道宣戰官」？月薪三瓶紅水。',
    '宣戰書已送達，對面盟回覆「已讀」，到現在還沒「回」。',
    '我們盟的戰鬥口號是「一起衝」，戰後口號是「誰把我的屍體踩過去」。',
    '有種的就在古魯丁村口站著別動，沒種的就去說話之島釣魚。',
    '你們這種打法叫做「添油戰術」，一個一個送，送到我們都打累了。',
    '剛剛那場 PK 我輸了，但我在頻道的嘴砲贏了，這叫精神勝利。',
    '對面盟的旗子是粉紅色的，打起來特別有罪惡感。',
    '盟戰打完，雙方盟主在頻道互相稱讚對方很強，底下的人都看傻了。',
    '你們盟是不是只會在頻道喊，實際到場的只有一個人跟一隻狗。',
    '我們盟主說：「輸了不可怕，可怕的是輸了還在頻道被截圖。」',
    '有人說我們盟在養分身，錯，我們是在養「戰略預備隊」。',
    '說好的一對一，結果你後面跟了一整排妖精，這是一對一還是一對一個盟？',
    '約戰的規矩：不准喝勇水、不准帶寵物、不准叫媽媽。',
    '剛剛對面喊「打不贏就加入」，我們全盟一起加入，然後把他們盟主踢了。',
    '我們盟沒有叛徒，只有「在兩邊都有朋友的人」。',
    '城主的位子還沒坐熱，對面就來了，我們盟主說椅子都還沒調高度。',
    '對面盟昨天被我們打到改盟名，今天又以新盟名來宣戰，好熟悉的臉。',
    '你們盟的勇氣值得肯定，你們盟的實力值得同情。',
    '說真的，你們盟要是把嘴砲的力氣拿去練功，早就拿下三座城了。',
    '剛剛對面喊說要讓我們見識什麼叫團隊合作，結果他們互相 KS 打起來了。',
    '嗆聲要有格調：先報盟名，再報座標，最後報你的紅水數量。',
    '有人在頻道說要堵我，我已經在村口泡好茶等他了。',
    '盟戰打太久，我已經分不清楚誰是隊友誰是對手，大家都一身紅。',
    '我們盟的最高戰術機密是：盟主其實也不知道下一步要幹嘛。',
    '對面派了一個間諜進來，結果他在我們盟待太久，現在變成我們的副盟主。',
    '今天的約戰取消，因為雙方盟主都說「我今天心情不好」。',
    '你們盟每次輸了都說「下次一定」，下次是幾次？我要排行事曆。',
    '這城我們守了三天三夜，對面打了三天三夜，最後大家都睡著了。'
  ]);
  add(1, 'pairs', [
    ['你敢出村嗎？', '我敢出村，你敢出安全區嗎？'],
    ['今晚城門口見，誰不來誰孬。', '好，我先去報名孬，比較省事。'],
    ['你們盟根本只會嘴。', '嘴也是一種技能，你們連嘴都輸。'],
    ['剛剛是誰在頻道嗆我們盟主？', '是我，順便問一下，你們盟主今天有上線嗎？'],
    ['單挑啦，敢不敢？', '敢，但我要先確認你沒帶整個盟在後面。'],
    ['我們盟明天要拿下你們的城。', '先拿下你們自己的盟會再說，我看你們昨天才吵架。'],
    ['你剛剛 KS 我的怪。', '那是共享資源，你沒標記就是公共財。'],
    ['你給我站住！', '站住了，然後呢？你追得上嗎？'],
    ['你的裝備是不是買的？', '買的也是錢，你的嘴是免費的所以才那麼多。'],
    ['你們盟上次被我們打到解散。', '那是改組，我們現在叫「重生之盟」。'],
    ['你有種報座標。', '奇岩城中央噴水池旁邊，穿粉紅色那個就是我，來啊。'],
    ['頻道裡最吵的就是你。', '謝謝肯定，我也覺得我很有存在感。'],
    ['你們盟主根本不敢出來。', '他在後方指揮，你們盟主是在後方睡覺。'],
    ['剛剛那場你偷襲！', 'PK 哪有偷襲，那叫戰術性突然出現。'],
    ['有本事別喝藥水。', '有本事你別穿裝備，我們公平一點。'],
    ['你等等，我叫人。', '叫吧，我等，順便叫個外送。'],
    ['你們盟的人都好弱。', '弱的是我們，嘴最強的是你們，各有專長。'],
    ['城是我們的！', '城是你們的，城外的練功點都是我們的。'],
    ['我要追殺你到天涯海角。', '天涯海角在哪？說話之島算嗎？'],
    ['你剛剛是不是逃跑了？', '那叫戰略轉移，你不懂。'],
    ['你們盟名字取得好中二。', '至少不是你們那個「XX之家」，像在開民宿。'],
    ['你剛剛那一下好痛。', '那你應該慶幸我還沒開爆擊。'],
    ['約戰時間到了，你人呢？', '在路上，騎著我的馬，那匹馬今天有點累。'],
    ['你們盟靠人多欺負人少！', '人多也是實力的一種，你可以去招人啊。'],
    ['我記住你的名字了。', '記得要寫對，很多人都拼錯。'],
    ['輸了就輸了，不要找藉口。', '好，我沒找藉口，我找的是理由。'],
    ['你們的城牆好爛。', '你們連城牆都碰不到，評價不具參考性。'],
    ['等等攻城你們不要跑。', '我們不跑，我們只是「轉進」。'],
    ['你的盟主剛剛在頻道道歉了。', '那是外交手段，你們不懂國際關係。'],
    ['有種一對一！', '好，你一，我一個盟。'],
    ['你嘴這麼賤，出來單挑。', '我出來了，你在哪？還在穿裝嗎？'],
    ['我們盟今天全員到齊。', '全員到齊是三個人嗎？我看名單就三行。'],
    ['你們打不贏我們的啦。', '打不贏沒關係，我們可以等你們下線。'],
    ['你們盟招不招人？', '招，但要先通過嘴砲考試，你剛好不及格。'],
    ['昨天是誰把我堵在村口？', '是我，今天換你堵我，公平輪流。']
  ]);
  add(1, 'stories', [
    ['跟你們講一場傳說中的約戰。', '兩個盟約在奇岩城外，說好晚上九點不見不散。', '九點到了，雙方都到了，但沒人敢先動手。', '大家就這樣站了半小時，有人開始在頻道聊天。', '聊著聊著發現對面的副盟主是我國小同學。', '最後兩盟一起去打王，打完平分寶物。', '那場約戰的結果寫在盟誌上：平手，但交到朋友。'],
    ['我們盟主的宣戰文，我念給你們聽。', '「致某某盟全體成員：」', '「你們的城門很破，你們的盟主很弱，你們的紅水很少。」', '「今晚八點，我們會來。」', '「如果你們怕，可以先下線。」', '「如果你們不怕，也可以先下線，反正結果一樣。」', '寫完他自己也覺得太囂張，八點的時候他沒上線。'],
    ['剛剛的盟戰太精彩了，我轉播一下。', '第一分鐘，我們衝進去，對面喊「穩住」。', '第二分鐘，對面衝出來，我們喊「穩住」。', '第三分鐘，雙方都穩住了，全場靜止。', '第四分鐘，有人按錯回卷，全場炸開。', '第五分鐘，地上躺滿了人，分不清誰是誰。', '最後結果：雙方都說自己贏了。'],
    ['以前天堂的盟戰有多拼你們知道嗎？', '攻城那天，盟主會在網咖包一整排。', '大家穿同一件盟服，外面看像在開公司。', '打輸了一起罵，打贏了一起叫雞排。', '網咖老闆比我們還緊張，一直在後面看。', '現在想想，打贏城不重要，是那排人很重要。'],
    ['我來說說我被追殺的一天。', '早上八點，我在練功，被一個紅人砍死。', '我在頻道嗆他，他說「來啊」。', '中午十二點，我回去報仇，又被砍死。', '下午三點，我叫了三個朋友，四個人一起被砍死。', '晚上九點，我們盟主出面，盟主也被砍死。', '後來才知道，那個紅人是我們盟主的分身。']
  ]);
  add(1, 'songs', [
    '♪今晚八點～城門見～誰不來誰就是孬～我先說～我可能會晚到～♪',
    '♪宣戰書寫了一千字～對面只回一個好～我們盟主很緊張～偷偷把城門關好～♪',
    '♪你嗆我一句～我嗆你十句～嘴砲打完不打架～大家一起去吃宵夜～♪',
    '♪約戰約了三天～終於要見面～結果雙方盟主～都說今天有點累～♪'
  ]);

  
  add(2, 'lines', [
    '收 +7 以上的武器，價錢好談，但請不要拿你衝爆前的截圖來騙我。',
    '賣一把被詛咒的長劍，前主人衝了八次都沒爆，可能是被祝福過的詛咒。',
    '衝裝的時候要說「穩穩穩」，衝爆的時候要說「沒事沒事」，這是天堂禮儀。',
    '剛剛拿到一顆祝福卷，我決定把它供起來，不捨得用。',
    '有人知道衝裝的時候要面向哪個方位比較旺嗎？我已經轉了三圈了。',
    '我的衝裝口訣：吃飽、洗手、深呼吸，然後閉眼點下去。',
    '衝爆三把武器之後，我終於懂了一件事：我不適合衝裝。',
    '交易請先貼截圖，不要說「我人很好，相信我」，我已經被三個好人騙過了。',
    '剛剛有人用一顆白卷換我的紅水，我覺得我好像被詐騙了，但又說不出哪裡不對。',
    '收購專家：收你不要的，賣你需要的，賺你看不見的。',
    '有沒有人要合買一張祝福卷？我出一個手把。',
    '衝裝前要拜一下網咖老闆，聽說他的網路線有加持。',
    '剛剛衝到 +9，手在抖，我先去喝杯水冷靜一下。',
    '衝 +10 的成功率就像我的人生，大部分時間都是失敗。',
    '我爸說投資要分散風險，所以我把卷軸分在三把武器上衝，結果三把都爆。',
    '來都來了，衝都衝了，爆都爆了，我只能說：下一把。',
    '有人說衝裝靠運氣，我說衝裝靠信仰，信仰崩潰就是衝爆。',
    '賣一件 +0 的盔甲，保證沒衝過，乾淨無瑕，像我的帳戶一樣。',
    '收材料，價格隨行情，行情隨我心情。',
    '我現在聽到「叮」的聲音都會嚇一跳，衝裝創傷症候群。',
    '我把衝爆的武器碎片收集起來，打算做一面牆紀念我的失敗。',
    '剛剛出了一個稀有寶物，我截圖了五張，發了三個群組，現在不敢用。',
    '交易小提醒：數字要看清楚，一個零的差別可以讓你從富翁變成乞丐。',
    '賣紅水，買十送一，送的那瓶是我喝過一口的。',
    '收破爛裝備，我不嫌棄，就像我媽不嫌棄我一樣。',
    '我的倉庫裡有一百件寶物，九十九件是我捨不得賣的垃圾。',
    '衝裝成功的那一刻，我想到的不是武器，是終於可以在頻道炫耀了。',
    '有人問我衝裝的秘訣，我說：有錢就衝，沒錢就看別人衝。',
    '剛剛有人喊價喊太低，我差點以為他在跟我砍價買我的人生。',
    '打寶打到眼睛酸，掉下來的都是我已經有十個的東西。'
  ]);
  add(2, 'pairs', [
    ['我要衝 +10 了，大家祝我好運。', '好運，順便問一下，爆了的碎片可以給我嗎？'],
    ['我剛剛衝爆了。', '這把武器為你犧牲了，記得給它一個體面的葬禮。'],
    ['收祝福卷，十萬一張。', '十萬？你是在收祝福卷還是收祝福？'],
    ['我被騙了，交易的時候他換了東西。', '交易視窗要看清楚，那不是信任遊戲。'],
    ['這把武器多少錢？', '看你多想要，越想要越貴。'],
    ['衝裝有沒有什麼技巧？', '有，就是不要衝。'],
    ['剛剛打到一個超稀有的寶物！', '截圖了嗎？沒截圖就是沒發生過。'],
    ['我要賣我的帳號。', '連同你的回憶一起賣嗎？那要加價。'],
    ['有人要買 +8 的劍嗎？', '+8 就停了？你是在留後路還是在留遺憾？'],
    ['衝了五次都失敗。', '第六次會成功的，大概，也許，我不保證。'],
    ['我想用白卷換你的祝卷。', '你想用一碗白飯換我一頓滿漢全席？'],
    ['收購價可以再高一點嗎？', '可以，但你要先說一個讓我心動的理由。'],
    ['掉寶率是不是被調低了？', '沒有，是你的臉被調黑了。'],
    ['衝裝前要不要先存檔？', '這不是單機遊戲，人生沒有存檔點。']
  ]);
  add(2, 'stories', [
    ['跟你們分享我衝裝的心路歷程。', '第一次衝 +7，成功，我覺得我是天選之人。', '第二次衝 +8，成功，我開始在頻道炫耀。', '第三次衝 +9，成功，盟友叫我歐皇。', '第四次衝 +10，我手在抖，深呼吸。', '……（點下去）', '現在我在找新武器，有人要賣嗎？'],
    ['我被詐騙的經過，給大家當教材。', '有人密我說要賣祝福卷，價格很便宜。', '我很開心，馬上跟他交易。', '交易視窗打開，他放了一張卷軸。', '我仔細看了一下，名字對，圖案對。', '按下確認，結果是白卷。', '他把「祝福」兩個字改成了「祝褔」，衣字旁的那個。', '從此我交易都會放大三倍看。']
  ]);
  add(2, 'songs', [
    '♪衝裝衝裝～一顆心在晃～成功了我是王～失敗了我去搬磚～♪',
    '♪白卷一張～夢想一場～祝卷太貴～我只能看著它發光～♪'
  ]);

  
  add(3, 'lines', [
    '為什麼妖精都不去健身房？因為他們已經夠「精」實了。',
    '騎士為什麼不喜歡下雨？因為盔甲會生鏽，他的人生也會。',
    '法師的錢包為什麼永遠是空的？因為他的魔力都用在花錢上了。',
    '黑暗妖精為什麼不交朋友？因為交了朋友就不黑暗了。',
    '王族為什麼總是很累？因為他要扛整個血盟的期待，跟整個血盟的帳單。',
    '史萊姆為什麼總是很開心？因為它沒有骨頭，也沒有煩惱。',
    '為什麼骷髏不打架？因為他們沒有膽。',
    '骷髏為什麼沒去參加攻城？因為他「沒肉」可以拚。',
    '為什麼龍不去看牙醫？因為每次去牙醫都被它當成點心。',
    '我跟我的武器說我愛它，它爆了，原來愛會讓人心碎。',
    '我最近練了一個新技能，叫「已讀不回」，對怪物無效，對盟主有效。',
    '我們盟主很有領袖風範，每次撤退都跑第一個，因為他要帶路。',
    '我的人生就像衝裝：每一步都很緊張，然後就沒有然後了。',
    '醫生說我要多運動，所以我把角色的跑步速度調快了。',
    '我問我的妖精為什麼射不準，她說她近視，但遊戲裡沒有眼鏡店。',
    '我死了十次終於學會一件事：復活的時候要先看旁邊有沒有怪。',
    '天堂最公平的地方：不管你多有錢，死了都是一樣躺在地上。',
    '人生跟天堂一樣，經驗值掉了可以再練，但時間掉了就回不來了，所以我決定繼續掛機。',
    '我的角色比我還健康，每天掛機八小時，從不喊累，也不用看醫生。',
    '有人說玩遊戲會變笨，我玩了十年，現在連怎麼變笨都忘了。',
    '我的存款跟我的血條一樣，每次看都只剩一點點。',
    '地獄笑話：我們盟的補師很專業，他補的不是血，是遺言。',
    '地獄笑話：我死了一百次以後，村莊的復活點已經幫我留了專屬位子。',
    '地獄笑話：盟主說今天的攻城不會有人犧牲，結果他說對了，因為只有他自己去。',
    '地獄笑話：這張地圖很安全，安全到上一個說這句話的人還在地上躺著。',
    '地獄笑話：我的經驗值掉得比我的頭髮還快，至少頭髮不會在我死的時候噴出去。',
    '地獄笑話：說話之島的史萊姆是新手的第一個朋友，也是新手的第一個墓碑。',
    '地獄笑話：我在古魯丁買了一塊地，現在那裡是我的固定死亡地點。',
    '地獄笑話：我們盟的傳統是誰先躺誰請客，所以我們盟主到現在都沒請過，因為他永遠站在最後面。',
    '地獄笑話：龍之谷的龍不吃素，但它很挑食，只吃滿裝的。',
    '地獄笑話：我的盔甲上有很多洞，每一個都是一段故事，每個故事的結局都是我躺下。',
    '地獄笑話：別人的武器是傳家寶，我的武器是傳家爆。',
    '地獄笑話：有人問我墓碑要寫什麼，我說寫「回卷按太慢」。',
    '地獄笑話：我把衝爆的武器碎片拿去回收，回收場說這叫醫療廢棄物。',
    '地獄笑話：我在傲慢之塔每一層都死過，現在塔裡的怪看到我都會點頭打招呼。',
    '脫口秀：我發現天堂裡最可怕的不是龍，是那個說「我帶你」的大大，你永遠不知道他要帶你去哪裡死。',
    '脫口秀：你們有沒有發現，PK 輸的人都說是網路延遲，但從來沒有人贏了說是因為網路延遲。',
    '脫口秀：我們盟有個人說他從來沒衝爆過，後來發現他從來沒衝過。',
    '脫口秀：以前玩遊戲我媽說會變壞孩子，現在我三十歲了，她說我連壞孩子都不是，只是個大孩子。',
    '脫口秀：現代人最大的成就就是看別人在直播衝裝，自己的錢一毛都沒花，但心跳跟他一樣快。',
    '脫口秀：我發現 i 人跟 e 人在遊戲裡的差別：e 人在頻道喊組隊，i 人在旁邊默默把怪打完。',
    '脫口秀：我說我要戒掉遊戲，我媽說好，然後問我那這個月的電費誰付。',
    '脫口秀：以前我們說「玩遊戲浪費時間」，現在大家都說「掛機是時間管理」，換個說法人生就升級了。',
    '脫口秀：天堂教會我人生道理：你努力練了一整年，不如人家一張祝福卷。',
    '脫口秀：我在網路上看到一句話，「成年人的崩潰是從衝爆一把武器開始的」，我覺得說太保守了，我是從看到價格開始的。',
    '諧音梗：我跟騎士說他很酷，他說「騎」實還好。',
    '諧音梗：妖精喜歡吃什麼？「精」緻料理。',
    '諧音梗：法師最怕什麼？怕「法」院。',
    '諧音梗：為什麼紅水這麼貴？因為它「紅」了。',
    '諧音梗：什麼東西最會打仗？「戰」士，不是「站」士，站士只會站著。',
    '諧音梗：我們盟主的口頭禪是「盟」想成真。',
    '諧音梗：攻城的時候最怕什麼？怕「城」功之後沒人「承」認。',
    '諧音梗：史萊姆為什麼黏黏的？因為它很「黏」人。',
    '諧音梗：為什麼哥布林都很窮？因為他們只會「布」林布林閃，沒有真的金子。',
    '諧音梗：龍最喜歡什麼運動？「龍」舟。'
  ]);
  add(3, 'pairs', [
    ['你知道為什麼妖精的箭射不中嗎？', '因為她太有「精」神了，一直在晃。'],
    ['你知道騎士最怕什麼嗎？', '怕馬生病，因為他沒有車。'],
    ['講個地獄笑話。', '你的裝備。'],
    ['再講一個。', '你的等級。'],
    ['講一個更地獄的。', '你的存款。好了我不講了，你已經在哭了。'],
    ['為什麼法師都不結婚？', '因為他們的魔力都用在打怪上了，沒有魔力談戀愛。'],
    ['你知道說話之島為什麼叫說話之島嗎？', '因為新手在那裡死的時候都會說話：「這什麼啦！」'],
    ['人生的意義是什麼？', '掛機、打寶、衝裝、衝爆、重來。'],
    ['你為什麼一直死？', '我在練習復活技術，現在已經是專家級了。'],
    ['我想講一個脫口秀。', '你上次講的那個我到現在還沒笑，先還我。'],
    ['為什麼龍不讀書？', '因為他已經是「龍」頭了，不需要再升學。'],
    ['為什麼盟主都喜歡喊撤？', '因為撤字裡面有個「手」，他要用手按回卷。'],
    ['你知道什麼是地獄笑話嗎？', '就是你的武器衝爆的時候，盟友在頻道裡說「恭喜」。'],
    ['你有什麼特長？', '我很擅長在最需要的時候忘記帶紅水。'],
    ['你為什麼一直在笑？', '因為我剛剛看到你衝爆，我在練習不要笑出聲。']
  ]);
  add(3, 'stories', [
    ['我來講一段脫口秀，主題是「如何在天堂當一個稱職的新手」。', '第一，你要問很多問題，問到老玩家想退坑。', '第二，你要在最危險的地方掛機，讓大家知道你很勇敢。', '第三，你死了要在頻道哭，越大聲越好。', '第四，你要相信每一個說「我帶你」的大大。', '第五，你被帶去龍之谷，然後你就不是新手了，你是新鬼。', '謝謝大家，我是說話之島脫口秀之王。'],
    ['講一個關於騎士的故事。', '有一個騎士，他衝了一把 +10 的劍。', '他拿著那把劍去打龍，龍很強，他輸了。', '他回來練功，又去打龍，又輸了。', '第三次，他終於打贏了龍。', '他高興地在頻道喊：「我打贏龍了！」', '結果龍掉的寶是一張白卷。', '他看著白卷，想了想，拿去衝他的劍。', '劍爆了。', '這個故事告訴我們：見好就收。'],
    ['來一段地獄脫口秀。', '我們盟有一個傳統，新人加入第一天要去打王。', '你們可能覺得這很熱血，其實是盟主想看新人怎麼死。', '有一次一個新人沒死，盟主很失望。', '第二天盟主帶他去打更強的王。', '新人還是沒死，盟主開始懷疑人生。', '第三天新人帶盟主去打王。', '盟主死了。', '現在那個新人是我們的盟主。', '舊盟主在村莊賣紅水。']
  ]);
  add(3, 'songs', [
    '♪我的武器～爆了～我的心～碎了～我的錢包～空了～我的人生～還在掛機中～♪',
    '♪地獄地獄～笑話來襲～你笑不出來～因為說的是你～♪'
  ]);

  
  add(4, 'lines', [
    '來都來了，衝一下吧，反正都來了。',
    '從從容容，游刃有餘，然後衝爆了，一點都不從容。',
    '回答我！Look in my eyes！你剛剛是不是 KS 我的怪？',
    '信我是秦始皇，這把武器真的是 +15，只是顯示錯誤。',
    '建議手臂加強，你剛剛那一刀砍得像在拍蚊子。',
    '我的天堂人生：班味很重，但掛機很香。',
    '今天的情緒價值都給了衝裝，衝爆了，情緒破產。',
    '別人有鬆弛感，我有鬆垮感，裝備鬆垮、血量鬆垮。',
    '這把武器很有觸，衝到 +9 的時候我真的哭了。',
    '尊嘟假嘟？你說這地圖不會有紅人？那我躺在地上是怎麼回事？',
    '質疑：課金沒用。理解：別人課金好強。成為：我剛買了一張祝福卷。',
    '我是 i 人，所以我都在頻道打字吵架，不開語音。',
    '今天被這張地圖硬控了三小時，一隻王都沒出。',
    '破防了，打了一整晚的王，掉的是一瓶紅水。',
    '牛馬上班族的夢想：下班掛機、睡覺掛機、上班也想掛機。',
    '這波操作直接 666，可惜不是我做的。',
    '我是不是該去脆上發文說我衝爆三把武器？應該會有很多人留友看。',
    '留友看：我們盟主剛剛把自己的城門打壞了。',
    '我先蹲一下，等等王出來叫我。',
    'ㄅ級分給這個血盟，雖然弱，但很團結。',
    '金色記憶球：第一次拿到祝福卷的那天，我截圖了十張。',
    '我真的是初級大人，在家裡被管，在遊戲裡被盟主管。',
    '我再 ven 一次：你們盟真的要打我們嗎？',
    '你的打法是不是有小眾雷點？每次看到我出現就跑。',
    '六七六七，我也不知道是什麼意思，但是大家都在說。',
    '我現在看到龍就想說：這就是我的 Jet2 holiday 嗎？',
    '最近的義大利腦腐影片太洗腦了，我看到史萊姆都覺得它會唱歌。',
    '這個王的血好厚，直接給我上演一場大型沉沒成本現場。',
    '我們盟主的盟會演講就是一場 TED，主題是「如何把大家帶去躺」。',
    '你知道什麼叫情緒勒索嗎？就是盟主說「你不來攻城就是不愛這個盟」。',
    '我的人生進度條：等級 85%、存款 3%、睡眠 0%。',
    '班可以不上，但每日任務不能不解。',
    '遊戲可以斷，網路不能斷，網路斷了我的人生也就斷了。',
    '天堂萬物皆可衝，衝爆之後皆可哭。',
    '有一種痛叫做衝裝，有一種愛叫做再衝一次。',
    '這是我第一次這麼認真地想要一樣東西，結果它是一把劍，而且還爆了。',
    '我的 MBTI 是 ISFP，遊戲裡的 MBTI 是 KS 隊長。',
    '主打一個陪伴：我們盟的人雖然都很弱，但是一起躺的時候很溫暖。',
    '包的，這波攻城包在我身上。（三分鐘後：我躺了，包還給你們。）',
    '我的心情就像天堂的天氣，忽晴忽雨，但大部分時間都在下紅水。',
    '是在哈囉？這個王為什麼一直不出來？',
    '傻眼貓咪，我剛剛衝 +9 成功又衝 +10 爆了。',
    '真的會謝，盟主說今天攻城，結果他自己沒上線。',
    '我就爛，但我爛得很穩定。',
    '芭比Q了，我剛剛把祝卷拿去賣了，五秒後看到市價漲三倍。',
    '你各位啊，今天的王是我的，誰都不准搶。',
    '這就是人生啊，你以為衝的是裝備，其實衝的是人品。',
    '我的手機幫我自動選字，把「衝裝」選成了「衝撞」，好像也沒錯。',
    '我真冰涼，因為我剛剛被冰之女王打成冰棒了。',
    '露比醬～嗨～我剛剛又衝爆了～嗨～'
  ]);
  add(4, 'pairs', [
    ['來都來了。', '那就衝吧，反正爆了也是來都來了。'],
    ['回答我！你為什麼 KS 我？', 'Look in my eyes，因為你打太慢。'],
    ['你是不是在破防？', '我沒有破防，我只是在重新整理心情。'],
    ['這把武器尊嘟假嘟？', '尊嘟，只是有一點點裂痕，大概七八條。'],
    ['你是 i 人還是 e 人？', '在頻道是 e 人，被嗆的時候是 i 人。'],
    ['你的鬆弛感哪來的？', '因為我已經沒有東西可以爆了，就鬆弛了。'],
    ['信不信我是秦始皇？', '信，你剛剛那一刀真的很有統一六國的氣勢，可惜沒砍中。'],
    ['從從容容，游刃有餘。', '匆匆忙忙，連滾帶爬，這才是我們盟。'],
    ['建議手臂加強。', '建議嘴巴減弱。'],
    ['我今天被這個王硬控了一整晚。', '你被硬控，我是被軟控，我在旁邊看你打。'],
    ['你有沒有情緒價值？', '有，我可以陪你一起罵這個掉寶率。'],
    ['你們盟主好有班味。', '他白天上班，晚上上盟，全年無休的牛馬。'],
    ['ㄅ級分！', '謝謝，我會繼續努力躺。'],
    ['你是不是在蹲王？', '我在蹲我的人生轉機，順便蹲王。']
  ]);
  add(4, 'songs', [
    '♪來都來了～衝都衝了～爆都爆了～哭都哭了～那就再來一次吧～♪',
    '♪從從容容～游刃有餘～拿起卷軸～點下去～匆匆忙忙～連滾帶爬～武器沒了～我好怕～♪',
    '♪Look in my eyes～回答我～你為什麼～KS我～♪',
    '♪牛馬的一天～早上上班～晚上掛機～假日衝裝～衝爆再上班～♪',
    '♪尊嘟假嘟～王真的出了～跑過去一看～只剩一地的紅水～♪'
  ]);

  
  add(5, 'lines', [
    '以前沒有語音，攻城全靠打字，打一句「衝」要按三個鍵，等打完人已經躺了。',
    '那個年代的密語都是注音文：「ㄋ在ㄇ？ㄎㄧㄤ一下」，現在的小朋友看不懂。',
    '我還記得以前喊價的格式：「收 祝卷 1張 10萬 密」，一個字都不能錯。',
    '以前沒有拍賣場，大家都在村莊擺攤，整排人坐在地上像在開夜市。',
    '以前玩楓之谷的時候，在自由市場擺攤擺到睡著，醒來東西被買光了，人生巔峰。',
    '以前玩 RO 的時候最怕的就是精煉，叮一聲，武器就沒了，跟天堂一樣。',
    '以前網路慢到要排隊進遊戲，排了兩小時，進去一分鐘就斷線。',
    '那時候我們都用撥接上網，打一隻怪要等它的頭先載完。',
    '以前的盟主是用 BBS 發公告的，看到公告的時候攻城已經打完了。',
    '我第一次被 PK，對方說「ㄏㄏ 嫩」，我到現在都記得那兩個字。',
    '以前我們在網咖打天堂，最怕的不是紅人，是我媽站在後面。',
    '以前沒有攻略網站，問路都要在頻道喊：「請問古魯丁怎麼走？」然後被騙去龍之谷。',
    '那個年代沒有自動戰鬥，打怪要用手點，點到手指起水泡。',
    '以前最流行的表情符號是「囧」跟「orz」，現在都是貼圖了。',
    '我年輕的時候也是在頻道喊「+1」「+1」「+1」的那種人，現在我只會喊「腰好痛」。',
    '以前玩楓之谷跳跳關，跳了一整個暑假，最後還是掉下去。',
    '以前 RO 的波利超可愛，打它都會有罪惡感，天堂的史萊姆就沒有這種問題。',
    '以前在天堂喊「誰來救救我」，會真的有人來救，現在喊只會被截圖。',
    '我的第一個帳號是用我爸的身分證申請的，他到現在都不知道他是黑暗妖精。',
    '以前的點卡是要去便利商店買的，買的時候店員都用一種同情的眼光看我。',
    '以前沒有加速器，大家都說誰跑得快誰就是外掛，其實他只是喝了綠水。',
    '以前最怕的事情：斷線、停電、被盟主點名、被媽媽發現。',
    '那個年代的友情很簡單，一起打過王就是兄弟，一起躺過地上就是生死之交。',
    '以前在說話之島被史萊姆殺死的人舉手，我先舉。',
    '以前的伺服器名字我都還記得，現在連昨天晚餐吃什麼都忘了。',
    '我十幾年前在天堂認識的盟友，現在都當爸爸了，他兒子也在玩，還問我帶不帶練。',
    '以前我們說「下線了 88」，現在說「先下了」，其實都是一樣的不捨。',
    '以前的火星文：「ㄨㄛˇ ㄐㄧㄡˋ ㄕˋ ㄧㄠˋ ㄏㄣˇ ㄑㄧㄤˊ」，看懂的都是老人。',
    '以前玩楓之谷的楓幣、RO 的 Zeny、天堂的天幣，我的錢在每個遊戲裡都不夠用。',
    '以前每次改版都要等好久下載，下載完發現硬碟滿了，只好刪掉作業。',
    '以前我們都說「GM 呢？GM 在哪？」，現在才知道 GM 也是人，也要下班。',
    '以前沒有安全區的概念，村莊門口就是戰場，每天都有人在村口躺一排。',
    '我還記得第一次拿到祝福卷的時候，整個網咖都在看我，我覺得我是英雄。',
    '以前衝爆的時候沒有人安慰你，大家只會在頻道說「XDDD」。',
    '那時候的我們以為遊戲會一直開下去，現在才知道，能一直開的只有回憶。',
    '以前的我：玩遊戲不能沉迷。現在的我：掛機是一種生活態度。',
    '以前我們打字會加很多波浪號～～～現在年輕人說這是阿姨用法，我承認我是阿姨。',
    '以前的寶物超難打，打一整晚掉一個，大家都會在頻道喊恭喜，那種感覺現在沒有了。',
    '老玩家的三大特色：記得以前的掉寶率、會說以前比較好、還在玩。',
    '以前玩 RO 的時候大家都會坐下來回血，一整排人坐在地上像在打坐，好有畫面。'
  ]);
  add(5, 'pairs', [
    ['以前的天堂比較好玩。', '你是懷念天堂，還是懷念年輕的自己？'],
    ['ㄋ在ㄇ？', '在ㄚ，怎ㄇㄌ？好久沒看到注音文了。'],
    ['以前玩楓之谷的人舉手。', '舉手，我還記得在弓箭手村擺攤的日子。'],
    ['你玩過 RO 嗎？', '玩過，我的武器在精煉的時候化成灰，跟我的青春一樣。'],
    ['以前的盟戰比較熱血。', '因為以前大家都在網咖，喊一聲全排都聽得到。'],
    ['以前的網路好慢。', '慢到打一隻怪，怪都已經老了。'],
    ['以前我也是一個嫩寶。', '現在你是一個老寶，嫩的部分都被歲月吃掉了。'],
    ['以前的點卡好貴。', '以前點卡貴，現在是時間貴。'],
    ['你還記得你的第一把武器嗎？', '記得，它是一根木棍，我用它打了三天史萊姆。'],
    ['以前有沒有被騙過？', '被騙過三次，每次都是同一個人，他後來變成我盟友。'],
    ['以前在頻道喊 +1 的感覺好懷念。', '+1'],
    ['老玩家都去哪了？', '去上班了，去帶小孩了，去退坑了，還有一些在這裡跟你聊天。'],
    ['那時候我們以為遊戲會一直開下去。', '還好，至少我們現在還在這裡。'],
    ['以前的你會想到現在還在玩嗎？', '不會，以前的我以為三十歲就會有錢不用玩遊戲了。']
  ]);
  add(5, 'stories', [
    ['講一個以前的故事，關於一個盟主。', '他是我們盟最早的盟主，每天在網咖坐最角落那台。', '他不是最強的，但他每次攻城都站最前面。', '有一天他說他要去當兵了，盟交給我。', '他走的那天，全盟在城門口排成一排送他。', '他當兵回來以後，伺服器已經關了。', '我們約在網咖見面，他坐回那台角落的電腦。', '開機，登入畫面，帳號不見了。', '他笑著說：「沒關係，城還在我心裡。」'],
    ['以前的頻道文化，我來科普一下。', '「+1」是附議，「GG」是結束，「88」是再見。', '「ㄏㄏ」是嘲笑，「XD」是真的好笑，「囧」是尷尬。', '「收」是我要買，「賣」是我要賣，「換」是我要坑你。', '「密」是私訊，「密我」是私訊我，「別密我」是我很忙。', '「GM 在嗎」是我被騙了，「GM 不在」是你還要被騙很多次。', '這些都是天堂人的通用語言，比英文好學。'],
    ['以前同時玩三個遊戲的我，一天是這樣過的。', '早上在楓之谷擺攤賣東西。', '中午去 RO 跟朋友坐在地上回血聊天。', '晚上在天堂打攻城。', '半夜把三個遊戲的錢加起來，發現還是買不起一張祝福卷。', '那個時候的煩惱好簡單，現在想起來都覺得好奢侈。']
  ]);
})();

}catch(e){try{console.error("[pack] afk-worldchat-data5.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
