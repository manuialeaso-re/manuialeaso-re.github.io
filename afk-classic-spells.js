

(function () {
  'use strict';
  
  try { if (!window.__afkCoreSrc) window.__afkCoreSrc = { recomputeStats: typeof recomputeStats === 'function' ? String(recomputeStats) : '' }; } catch (e) {}
  var W = window;
  if (typeof DB === 'undefined' || !DB.skills || !DB.items) return;
  if (W.__afkClassicSpells) return; W.__afkClassicSpells = true;
  var N = function (v) { return Number(v) || 0; };
  var T = function () { return (typeof state !== 'undefined' && state) ? N(state.ticks) : 0; };
  var P = function () { return (typeof player !== 'undefined' && player) ? player : null; };
  var log = function (h, k) { try { logCombat(h, k || 'magic'); } catch (e) {} };
  var col = function (m) { try { return getMobColor(m.lv); } catch (e) { return ''; } };
  var allies = function () { try { return GiranPartyView.combatAllies().filter(function (a) { return a; }); } catch (e) { var p = P(); return (p && p.allies) || []; } };
  var knows = function (e, sid) { return !!(e && e.skills && e.skills.indexOf(sid) >= 0); };

  
  var SK = {
    
    sk_cls_masstele:   { n: '集體傳送術', type: 'manual', tier: 9, reqM: 36, mp: 50, mEff: 'teleport', desc: '全隊立刻轉往下一群怪，冷卻 30 秒。' },
    sk_cls_potfrost:   { n: '藥水霜化術', type: 'atk', tier: 9, reqM: 36, mp: 45, dmgType: 'magic', ele: 'water', target: 'all', status: { kind: 'afkPotFrost', force: true, dur: 20 }, noRecastStatus: 'afkPotFrost', desc: '範圍內敵人必定命中：前 5 秒 HP 完全不能恢復，之後 15 秒 HP 恢復減半；期間 AC +150（跟污濁之水一樣），可以和污濁之水疊加。' },
    sk_cls_greatreveal:{ n: '強力無所遁形術', type: 'buff', tier: 9, reqM: 36, mp: 40, dur: 640, noRefresh: true, desc: '團隊光環：全隊近距離、遠距離命中 +8，打隱身的怪必中，持續 640 秒。' },
    sk_cls_ultrarez:   { n: '終極返生術', type: 'passive', tier: 10, reqM: 40, desc: '被動：你倒下時直接滿血滿魔復活；隊員倒下時也會被你直接以滿血滿魔救起。冷卻 600 秒（你和隊員共用）。' },
    sk_cls_massslow:   { n: '集體緩速術', type: 'atk', tier: 10, reqM: 40, mp: 60, dmgType: 'magic', target: 'all', status: { kind: 'slow', pbase: 150, dur: 30 }, noRecastStatus: 'slow', desc: '範圍內全部敵人緩速 30 秒，頭目 15 秒；次元（站立）模式下所有敵人的攻擊速度再減緩 200%（攻擊間隔變 3 倍）。' },
    sk_cls_polymorph:  { n: '變形術', type: 'atk', tier: 9, reqM: 36, mp: 40, dmgType: 'magic', status: { kind: 'afkFrog', pbase: 120, dur: 5 }, noRecastStatus: 'afkFrog', desc: '把一名敵人變成青蛙 5 秒，期間不能攻擊、不能施法；對頭目改成 AC +50、魔防 −50，持續 30 秒。' },
    sk_cls_createwpn:  { n: '創造魔法武器', type: 'buff', tier: 10, reqM: 40, mp: 50, dur: 1800, d: { extraDmg: 3, extraHit: 3 }, desc: '主手武器 30 分鐘內傷害 +3、命中 +3；每次物理攻擊命中再追加一段等於該次傷害 150% 的無屬性傷害。' },
    
    sk_cls_eledown:    { n: '弱化屬性', type: 'atk', tier: 4, reqE: 40, mp: 30, dmgType: 'magic', status: { kind: 'afkEleDown', pbase: 150, dur: 30 }, noRecastStatus: 'afkEleDown', desc: '目標地、水、火、風四屬性抗性 −20，持續 30 秒。' },
    sk_cls_firebreath: { n: '烈炎氣息', type: 'buff', tier: 4, reqE: 40, mp: 40, dur: 1200, reqEle: 'fire', d: { meleeDmg: 3, meleeHit: 3 }, desc: '團隊光環：你或任一隊員維持，全隊近距離傷害 +3、近距離命中 +3。' },
    sk_cls_windshackle:{ n: '風之枷鎖', type: 'atk', tier: 5, reqE: 50, mp: 30, dmgType: 'magic', ele: 'wind', reqEle: 'wind', status: { kind: 'afkShackle', pbase: 150, dur: 16 }, noRecastStatus: 'afkShackle', desc: '目標攻擊速度 −25%，持續 16 秒。' },
    sk_cls_lifecall:   { n: '生命呼喚', type: 'manual', tier: 5, reqE: 50, mp: 60, reqEle: 'water', mEff: 'afkLifeCall', desc: '復活一名倒下的傭兵並補滿 HP，冷卻 60 秒。學會後有傭兵倒下時會自動施放。' },
    
    sk_cls_inspire:    { n: '激勵士氣', type: 'buff', label: '增益', cat: 'royal', reqRoy: 55, mp: 30, dur: 640, noRefresh: true, desc: '團隊光環：全隊攻擊速度 +10%，持續 640 秒。' },
    sk_cls_impact:     { n: '衝擊士氣', type: 'buff', label: '增益', cat: 'royal', reqRoy: 60, mp: 30, dur: 640, noRefresh: true, desc: '團隊光環：全隊近距離、遠距離、魔法爆擊率 +5%，持續 640 秒。' },
    sk_cls_cover:      { n: '援護盟友', type: 'manual', label: '輔助', cat: 'royal', reqRoy: 45, mp: 30, mEff: 'afkCover', desc: '傭兵全部回到你身邊，各回復 20% HP，冷卻 60 秒。學會後有傭兵 HP 低於一半時會自動施放。' },
    
    sk_cls_darkblind:  { n: '暗黑盲咒', type: 'atk', tier: 2, reqD: 30, mp: 25, dmgType: 'magic', target: 'all', status: { kind: 'afkDarkBlind', pbase: 120, dur: 5 }, noRecastStatus: 'afkDarkBlind', desc: '範圍內敵人失明 5 秒，期間不能攻擊、不能施法，頭目無效。' },
    
    sk_cls_illucrit:   { n: '暴擊', type: 'buff', tier: 1, reqI: 10, mp: 10, dur: 15, noRefresh: true, desc: '15 秒內的下一下物理攻擊必定爆擊；用掉或時間到之後才能再施放。' },
    sk_cls_wpnbreak:   { n: '武器破壞者', type: 'atk', tier: 3, reqI: 30, mp: 30, dmgType: 'magic', status: { kind: 'afkWpnBreak', pbase: 150, dur: 20 }, noRecastStatus: 'afkWpnBreak', desc: '目標的物理攻擊力 −15%，持續 20 秒。' },
    
    sk_cls_shockskin:  { n: '衝擊之膚', type: 'passive', tier: 2, reqDk: 30, desc: '被動：被近距離攻擊打到時，10% 機率讓對方暈眩 2 秒（頭目無效）。' },
    sk_cls_icebreath:  { n: '寒冰噴吐', type: 'atk', tier: 3, reqDk: 45, mp: 0, hpCost: 25, dmgType: 'magic', ele: 'water', target: 'all', multiDmg: [[7, 9]], status: { kind: 'freeze', force: true, pct: 15, dur: 3 }, desc: '對全部敵人造成水屬性傷害，15% 機率冰凍 3 秒（頭目不會被冰凍）。' }
  };
  
  var SI = 'assets/state-icons/', SKI = 'assets/icons/skills/';
  var ICON = {
    
    sk_cls_masstele: SKI + '集體傳送術.png', sk_cls_darkblind: SKI + '暗黑盲咒.png', sk_cls_potfrost: SKI + '藥水霜化術.png',
    sk_cls_greatreveal: SKI + '強力無所遁形術.png', sk_cls_ultrarez: SKI + '終極返生術.png', sk_cls_massslow: SKI + '集體緩速術.png',
    sk_cls_polymorph: SKI + '變形術.png', sk_cls_createwpn: SKI + '創造魔法武器.png', sk_cls_eledown: SKI + '弱化屬性.png',
    sk_cls_windshackle: SKI + '風之枷鎖.png', sk_cls_lifecall: SKI + '生命呼喚.png', sk_cls_cover: SKI + '援護盟友.png',
    
    sk_cls_firebreath: SKI + '烈炎氣息.png', sk_cls_inspire: SKI + '激勵士氣.png', sk_cls_impact: SKI + '衝擊士氣.png',
    sk_cls_wpnbreak: SKI + '武器破壞者.png', sk_cls_shockskin: SKI + '衝擊之膚.png',
    sk_cls_illucrit: SKI + '暴擊.png', sk_cls_icebreath: SKI + '寒冰噴吐.png'
  };
  Object.keys(ICON).forEach(function (id) { if (SK[id]) SK[id].img = ICON[id]; });
  Object.keys(SK).forEach(function (id) { if (!DB.skills[id]) DB.skills[id] = SK[id]; });
  
  try { if (DB.skills.sk_soul_up) { DB.skills.sk_soul_up.dur = 1200; DB.skills.sk_soul_up.effTxt = 'HP、MP 上限 +50%'; DB.skills.sk_soul_up.img = SKI + '靈魂昇華_原版.png'; } } catch (e) {}

  
  var BK = {
    bk_cls_masstele:    ['魔法書(集體傳送術)', 120000, 'sk_cls_masstele'],
    bk_cls_potfrost:    ['魔法書(藥水霜化術)', 120000, 'sk_cls_potfrost'],
    bk_cls_greatreveal: ['魔法書(強力無所遁形術)', 120000, 'sk_cls_greatreveal'],
    bk_cls_ultrarez:    ['魔法書(終極返生術)', 250000, 'sk_cls_ultrarez'],
    bk_cls_massslow:    ['魔法書(集體緩速術)', 250000, 'sk_cls_massslow'],
    bk_cls_polymorph:   ['魔法書(變形術)', 120000, 'sk_cls_polymorph'],
    bk_cls_createwpn:   ['魔法書(創造魔法武器)', 250000, 'sk_cls_createwpn'],
    bk_cls_eledown:     ['精靈水晶(弱化屬性)', 30000, 'sk_cls_eledown'],
    bk_cls_firebreath:  ['精靈水晶(烈炎氣息)', 30000, 'sk_cls_firebreath'],
    bk_cls_windshackle: ['精靈水晶(風之枷鎖)', 60000, 'sk_cls_windshackle'],
    bk_cls_lifecall:    ['精靈水晶(生命呼喚)', 60000, 'sk_cls_lifecall'],
    bk_cls_inspire:     ['魔法書(激勵士氣)', 12400, 'sk_cls_inspire'],
    bk_cls_impact:      ['魔法書(衝擊士氣)', 12400, 'sk_cls_impact'],
    bk_cls_cover:       ['魔法書(援護盟友)', 12400, 'sk_cls_cover'],
    bk_cls_darkblind:   ['黑暗精靈水晶(暗黑盲咒)', 2500, 'sk_cls_darkblind'],
    bk_cls_illucrit:    ['記憶水晶(暴擊)', 1800, 'sk_cls_illucrit'],
    bk_cls_wpnbreak:    ['記憶水晶(武器破壞者)', 10800, 'sk_cls_wpnbreak'],
    bk_cls_shockskin:   ['龍騎士書板(衝擊之膚)', 10800, 'sk_cls_shockskin'],
    bk_cls_icebreath:   ['龍騎士書板(寒冰噴吐)', 43200, 'sk_cls_icebreath']
  };
  var II = 'assets/icons/items/';
  var OWN_BOOK = ['魔法書(集體傳送術)', '魔法書(藥水霜化術)', '魔法書(強力無所遁形術)', '魔法書(終極返生術)', '魔法書(集體緩速術)', '魔法書(變形術)',
    '魔法書(創造魔法武器)', '魔法書(援護盟友)', '精靈水晶(弱化屬性)', '精靈水晶(風之枷鎖)', '精靈水晶(生命呼喚)',
    '精靈水晶(烈炎氣息)', '魔法書(激勵士氣)', '魔法書(衝擊士氣)', '記憶水晶(暴擊)', '記憶水晶(武器破壞者)', '龍騎士書板(衝擊之膚)', '龍騎士書板(寒冰噴吐)'];
  var BOOK_IMG = function (n) {   
    if (OWN_BOOK.indexOf(n) >= 0) return II + n + '.png';
    if (/^魔法書/.test(n)) return II + '魔法書(集體傳送術).png';
    if (/^精靈水晶/.test(n)) return II + '精靈水晶(烈炎武器).png';
    if (/^黑暗精靈水晶/.test(n)) return II + '黑暗精靈水晶(燃燒鬥志).png';
    if (/^記憶水晶/.test(n)) return II + '記憶水晶(心靈破壞).png';
    if (/^龍騎士書板/.test(n)) return II + '龍騎士書板(岩漿噴吐).png';
    return '';
  };
  Object.keys(BK).forEach(function (id) {
    if (DB.items[id]) return;
    var b = BK[id], sk = DB.skills[b[2]];
    DB.items[id] = { type: 'skillbk', n: b[0], p: b[1], sk: b[2], gachaWeight: 0, d: '封存著原版魔法「' + sk.n + '」的奧祕，只有頭目身上才找得到。', img: BOOK_IMG(b[0]) };
  });

  
  var HI = 0.5, LO = 1;
  var DROPS = {
    bk_cls_masstele:    [['大魔法師 歐林', HI], ['大魔法師 哈汀', HI]],
    bk_cls_potfrost:    [['卡士柏', HI], ['須曼', HI], ['死亡騎士', HI], ['吉爾塔斯', HI]],
    bk_cls_greatreveal: [['夢魘', HI], ['變形怪首領', HI]],
    bk_cls_ultrarez:    [['黑長者', HI], ['叛亂的黑暗長老', HI], ['長老會議', HI]],
    bk_cls_massslow:    [['長老．巴洛斯', HI], ['冰之女王', HI]],
    bk_cls_polymorph:   [['變形怪首領', HI]],
    bk_cls_createwpn:   [['黑暗大法師 哈汀', HI]],
    bk_cls_eledown:     [['德雷克', LO], ['夢幻之島火精靈王', LO], ['夢幻之島水精靈王', LO], ['夢幻之島風精靈王', LO], ['夢幻之島地精靈王', LO]],
    bk_cls_firebreath:  [['伊弗利特', LO], ['火龍的雷歐', LO]],
    bk_cls_windshackle: [['吉爾塔斯', LO], ['長老．巴陸德', LO], ['災厄的風精靈王', LO]],
    bk_cls_lifecall:    [['夢幻之島水精靈王', LO], ['破滅的水精靈王', LO]],
    bk_cls_inspire:     [['飛龍', HI], ['龍之谷的古老飛龍', HI]],
    bk_cls_impact:      [['不死鳥', HI], ['冰之女王', HI]],
    bk_cls_cover:       [['反王肯恩', HI], ['暴走的古代高崙', HI]],
    bk_cls_darkblind:   [['暗殺軍王史雷佛', LO]],
    bk_cls_illucrit:    [['不幸的幻象眼魔', LO]],
    bk_cls_wpnbreak:    [['歪曲的吉安尼', LO]],
    bk_cls_shockskin:   [['黑鱗的幼龍', LO], ['斷劍的龍騎士', LO]],
    bk_cls_icebreath:   [['破滅的法利昂', LO], ['法利昂', LO]]
  };
  if (typeof MOB_DROPS !== 'undefined') Object.keys(DROPS).forEach(function (bk) {
    DROPS[bk].forEach(function (r) {
      var list = MOB_DROPS[r[0]] || (MOB_DROPS[r[0]] = []);
      if (!list.some(function (e) { return e && e[0] === bk; })) list.push([bk, r[1]]);
    });
  });
  W.__afkClassicSpellDrops = DROPS;
  
  
  
  var finalName = function (n) {
    var id = null; Object.keys(DB.mobs).some(function (k) { var m = DB.mobs[k]; if (m && m.n === n && m.boss) { id = k; return true; } return false; });
    var seen = {}, last = n;
    while (id && DB.mobs[id] && DB.mobs[id].transformTo && !seen[id]) { seen[id] = 1; id = DB.mobs[id].transformTo; if (DB.mobs[id] && DB.mobs[id].n) last = DB.mobs[id].n; }
    return last;
  };
  var sweepDrops = function () {
    try {
      if (typeof MOB_DROPS === 'undefined' || !DB || !DB.mobs) return;
      var own = {};
      Object.keys(DROPS).forEach(function (bk) { DROPS[bk].forEach(function (r) { own[finalName(r[0]) + '|' + bk] = r[1]; }); });
      Object.keys(MOB_DROPS).forEach(function (n) {
        var a = MOB_DROPS[n]; if (!Array.isArray(a)) return;
        for (var i = a.length - 1; i >= 0; i--) {
          var id = a[i] && a[i][0];
          if (typeof id === 'string' && id.indexOf('bk_cls_') === 0 && !own[n + '|' + id]) a.splice(i, 1);
        }
      });
      Object.keys(own).forEach(function (k) {
        var j = k.lastIndexOf('|'), n = k.slice(0, j), bk = k.slice(j + 1);
        var list = MOB_DROPS[n] || (MOB_DROPS[n] = []);
        if (!list.some(function (e) { return e && e[0] === bk; })) list.push([bk, own[k]]);
      });
    } catch (e) {}
  };
  document.addEventListener('DOMContentLoaded', sweepDrops);   
  W.addEventListener('load', function () { sweepDrops(); setTimeout(sweepDrops, 5000); setTimeout(sweepDrops, 30000); });

  
  var AURAS = ['sk_cls_greatreveal', 'sk_cls_firebreath', 'sk_cls_inspire', 'sk_cls_impact'];
  try { AURAS.forEach(function (s) { if (TEAM_AURA_SKILLS.indexOf(s) < 0) TEAM_AURA_SKILLS.push(s); }); } catch (e) {}
  
  var leader = null;
  var auraOn = function (sid, who) {
    if (who && who.buffs && N(who.buffs[sid]) > 0) return true;
    if (leader && leader !== who && leader.buffs && N(leader.buffs[sid]) > 0 && !leader.dead) return true;
    try { return _teamAuraHas(sid, who); } catch (e) { return false; }
  };
  
  function auraStats(actor) {
    var d = actor && actor.d; if (!d || actor.classicMode) return;
    if (auraOn('sk_cls_greatreveal', actor)) { d.meleeHit = N(d.meleeHit) + 8; d.rangedHit = N(d.rangedHit) + 8; }
    
    if (!(actor.buffs && N(actor.buffs.sk_cls_firebreath) > 0) && auraOn('sk_cls_firebreath', actor)) { d.meleeDmg = N(d.meleeDmg) + 3; d.meleeHit = N(d.meleeHit) + 3; }
    if (auraOn('sk_cls_inspire', actor)) { d.atkSpdPct = N(d.atkSpdPct) + 10; if (d.aspd > 0) d.aspd = d.aspd / 1.1; if (d.aspdOff > 0) d.aspdOff = d.aspdOff / 1.1; }
    if (auraOn('sk_cls_impact', actor)) { d.meleeCrit = N(d.meleeCrit) + 5; d.rangedCrit = N(d.rangedCrit) + 5; d.magicCrit = N(d.magicCrit) + 5; }
  }
  var oRe = W.recomputeStats;
  if (typeof oRe === 'function') {
    W.recomputeStats = function () { try { if (typeof _recomputingAlly === 'undefined' || !_recomputingAlly) leader = P(); } catch (e) {} var r = oRe.apply(this, arguments); try { auraStats(P()); } catch (e) {} return r; };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }
  var auraSig = '';
  function auraTick() {
    var sig = AURAS.map(function (s) { var p = P(); return auraOn(s, p) ? '1' : '0'; }).join('');
    if (sig === auraSig) return;
    auraSig = sig;
    try { calcStats(); } catch (e) {}
    allies().forEach(function (a) { try { if (!a._downed && typeof _allyLevelRecompute === 'function') _allyLevelRecompute(a); } catch (e) {} });
  }

  
  var KINDS = { afkFrog: '變成青蛙', afkDarkBlind: '暗黑失明', afkPotFrost: '藥水霜化', afkEleDown: '屬性弱化', afkShackle: '風之枷鎖', afkWpnBreak: '武器破壞', afkMassSlow: '集體緩速' };
  try { Object.keys(KINDS).forEach(function (k) { STATUS_NAME[k] = KINDS[k]; }); } catch (e) {}
  try { ['afkDarkBlind'].forEach(function (k) { if (BOSS_IMMUNE.indexOf(k) < 0) BOSS_IMMUNE.push(k); }); var bi = BOSS_IMMUNE.indexOf('afkFrog'); if (bi >= 0) BOSS_IMMUNE.splice(bi, 1); } catch (e) {}
  var freeMode = function () { try { var G = W.GiranCombat; return !!(G && G.inWorld() && G.field && G.field.ready()); } catch (e) { return false; } };
  var POLY = { ac: 50, mr: 50, dur: 300 }, PF_AC = 150;
  var ensureKinds = function (s) { if (s) Object.keys(KINDS).forEach(function (k) { if (!(k in s)) s[k] = 0; }); return s; };
  var oNew = W.newMobStatus;
  if (typeof oNew === 'function') { W.newMobStatus = function () { return ensureKinds(oNew.apply(this, arguments)); }; try { (0, eval)('newMobStatus = window.newMobStatus'); } catch (e) {} }
  var oApply = W.applyMobStatus;
  if (typeof oApply === 'function') {
    W.applyMobStatus = function (m, st, skillName) {
      if (m && m.boss && st && st.kind === 'afkDarkBlind') { try { log('<span class="' + col(m) + '">' + m.n + '</span> 是頭目，' + (skillName || '這個法術') + '沒有效果。', 'miss'); } catch (e) {} return; }
      
      if (m && m.boss && st && st.kind === 'afkFrog') {
        if (!(m._afkPolyUntil > T())) { m.ac = N(m.ac) + POLY.ac; m.mr = N(m.mr) - POLY.mr; }
        m._afkPolyUntil = T() + POLY.dur;
        log('<span class="' + col(m) + '">' + m.n + '</span> 被變形術扭曲了形體：AC +' + POLY.ac + '、魔防 −' + POLY.mr + '，持續 30 秒。');
        return;
      }
      if (m && st && KINDS[st.kind]) { if (!m.st) m.st = (typeof newMobStatus === 'function') ? newMobStatus() : {}; ensureKinds(m.st); }
      var r = oApply.apply(this, arguments);
      try {
        
        if (m && m.boss && st && st.kind === 'slow' && skillName === '集體緩速術' && m.st && m.st.slow > 150) m.st.slow = 150;
        
        if (m && st && st.kind === 'slow' && skillName === '集體緩速術' && m.st && m.st.slow > 0 && !freeMode()) { ensureKinds(m.st); m.st.afkMassSlow = Math.max(N(m.st.afkMassSlow), m.st.slow); }
        if (m && m.st && st && st.kind === 'afkPotFrost' && m.st.afkPotFrost > 0) {
          if (!m._afkPfSaved) { m._afkPfSaved = { nbr: !!m._noBossRegen, rh: m.regenHp || 0 }; } m._noBossRegen = true; m.regenHp = 0;
          m._afkPfStop = T() + 50;   
          if (!m._afkPfAc) { m.ac = N(m.ac) + PF_AC; m._afkPfAc = true; }
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('applyMobStatus = window.applyMobStatus'); } catch (e) {}
  }
  var oDis = W.mobActDisabled;
  if (typeof oDis === 'function') {
    W.mobActDisabled = function (m) { if (m && m.st && (N(m.st.afkFrog) > 0 || N(m.st.afkDarkBlind) > 0)) return true; return oDis.apply(this, arguments); };
    try { (0, eval)('mobActDisabled = window.mobActDisabled'); } catch (e) {}
  }
  var oMst = W.processMobStatusTick;
  if (typeof oMst === 'function') {
    W.processMobStatusTick = function (m) {
      try {
        var s = m && m.st;
        if (s) {
          Object.keys(KINDS).forEach(function (k) { if (s[k] > 0) s[k]--; });
          if (m._afkPfSaved && (!(s.afkPotFrost > 0) || T() >= N(m._afkPfStop))) { m._noBossRegen = m._afkPfSaved.nbr; m.regenHp = m._afkPfSaved.rh; delete m._afkPfSaved; }
          if (m._afkPfAc && !(s.afkPotFrost > 0)) { m.ac = N(m.ac) - PF_AC; m._afkPfAc = false; }
          if (m._afkPolyUntil && T() >= m._afkPolyUntil) { m.ac = N(m.ac) - POLY.ac; m.mr = N(m.mr) + POLY.mr; m._afkPolyUntil = 0; }
          
          var keep = 1;
          if (s.afkMassSlow > 0) keep /= 3;
          if (s.afkShackle > 0) keep *= 0.75;
          if (keep < 1 && m._atkCd !== undefined && Math.random() < 1 - keep) m._atkCd++;
        }
      } catch (e) {}
      return oMst.apply(this, arguments);
    };
    try { (0, eval)('processMobStatusTick = window.processMobStatusTick'); } catch (e) {}
  }
  
  var oAttr = W.magicAttrDefense;
  if (typeof oAttr === 'function') {
    W.magicAttrDefense = function (target, ele) {
      if (target && target.st && N(target.st.afkEleDown) > 0 && ['fire', 'water', 'wind', 'earth'].indexOf(ele) >= 0) {
        var d = target.d || target, key = ele === 'fire' ? 'resFire' : ele === 'water' ? 'resWater' : ele === 'wind' ? 'resWind' : 'resEarth';
        var raw = N(d[key]) - 20, eff = (typeof effResistPct === 'function') ? effResistPct(raw) : raw;
        return Math.max(0, Math.min(1, eff / 100));
      }
      return oAttr.apply(this, arguments);
    };
    try { (0, eval)('magicAttrDefense = window.magicAttrDefense'); } catch (e) {}
  }

  
  
  var takenMods = W.__afkTakenMods = W.__afkTakenMods || [];
  takenMods.push(function (ent, mob, kind) {
    try {
      if (kind === 'magic' || !mob) return 1;
      if (!mob.boss && mob.curHp > 0 && knows(ent, 'sk_cls_shockskin') && !/弓|射手|弩|投擲|狙擊|槍手/.test(mob.n || '') && Math.random() < 0.10) {
        if (!mob.st) mob.st = newMobStatus();
        mob.st.stun = Math.max(N(mob.st.stun), 20);
        log('<span class="text-sky-300">【衝擊之膚】</span><span class="' + col(mob) + '">' + mob.n + '</span> 被反震得暈眩了 2 秒。');
      }
      if (mob.st && N(mob.st.afkWpnBreak) > 0) return 0.85;
    } catch (e) {}
    return 1;
  });

  
  var critReady = function (e) { return e && e.buffs && N(e.buffs.sk_cls_illucrit) > 0 && e._afkCritArmed; };
  var critDone = { g: false, s: false };
  
  var magicWpn = function (e, r) {
    try { if (e && e.buffs && N(e.buffs.sk_cls_createwpn) > 0 && r && r.hit !== false && N(r.dmg) > 0) { var add = Math.floor(N(r.dmg) * 1.5); r.dmg = N(r.dmg) + add; r.afkMagicWpn = add; } } catch (x) {}
  };
  var hookCrit = function () {
    var g = W.getPhysicalDmg;
    if (typeof g === 'function' && !critDone.g) { critDone.g = true;
      var f = function () {
        var p = P(), a = Array.prototype.slice.call(arguments), use = critReady(p) && !(p && p._allyName);
        if (use) a[7] = true;
        var r = g.apply(this, a);
        if (use && r && r.hit !== false) p._afkCritArmed = false;
        if (p && !p._allyName) magicWpn(p, r);
        return r;
      };
      f.__afkCls = true; W.getPhysicalDmg = f; try { (0, eval)('getPhysicalDmg = window.getPhysicalDmg'); } catch (e) {}
    }
    var s = W.allyStrikeRoll;
    if (typeof s === 'function' && !critDone.s) { critDone.s = true;
      var f2 = function (ally, t, opts) {
        var use = critReady(ally);
        if (use) { opts = Object.assign({}, opts || {}, { forceCrit: true }); }
        var r = s.call(this, ally, t, opts);
        if (use && r && r.hit) ally._afkCritArmed = false;
        magicWpn(ally, r);
        return r;
      };
      f2.__afkCls = true; W.allyStrikeRoll = f2; try { (0, eval)('allyStrikeRoll = window.allyStrikeRoll'); } catch (e) {}
    }
  };
  hookCrit(); W.addEventListener('load', hookCrit);
  function critTick(e) {
    if (!e || !e.buffs) return;
    var on = N(e.buffs.sk_cls_illucrit) > 0;
    if (on && !e._afkCritSeen) { e._afkCritSeen = true; e._afkCritArmed = true; }
    if (!on) { e._afkCritSeen = false; e._afkCritArmed = false; }
  }

  
  var CD = { sk_cls_masstele: 300, sk_cls_lifecall: 600, sk_cls_cover: 600 };
  function mpCost(sk) { var p = P(); try { return p.d.getMpCost(sk.mp, sk.tier); } catch (e) { return N(sk.mp); } }
  function canUse(sid, quiet) {
    var p = P(), sk = DB.skills[sid]; if (!p || !sk || p.dead || !knows(p, sid)) return false;
    if (p.statuses && (p.statuses.silence > 0 || p.statuses.magicseal > 0 || p.statuses.stun > 0 || p.statuses.freeze > 0 || p.statuses.stone > 0 || p.statuses.sleep > 0 || p.statuses.paralyze > 0)) { if (!quiet) try { logSys('你目前無法施法。'); } catch (e) {} return false; }
    var need; try { need = skillReqLv(sk, sid); } catch (e) { need = undefined; }
    if (need === undefined || p.lv < need) { if (!quiet) try { logSys('等級不足，無法使用此技能。'); } catch (e) {} return false; }
    if (sk.reqEle && p.elfEle !== sk.reqEle) { if (!quiet) try { logSys('屬性不符，無法使用此技能。'); } catch (e) {} return false; }
    if (N(p.manualCd && p.manualCd[sid]) > 0) { if (!quiet) try { logSys('技能冷卻中。'); } catch (e) {} return false; }
    if (N(p.mp) < mpCost(sk)) { if (!quiet) try { logSys('MP 不足。'); } catch (e) {} return false; }
    return true;
  }
  function pay(sid) { var p = P(), sk = DB.skills[sid]; p.mp -= mpCost(sk); if (!p.manualCd) p.manualCd = {}; p.manualCd[sid] = CD[sid]; try { calcStats(); updateUI(); } catch (e) {} }
  function lifeCall(quiet) {
    if (!canUse('sk_cls_lifecall', quiet)) return false;
    var a = allies().filter(function (x) { return x._downed; })[0];
    if (!a) { if (!quiet) try { logSys('沒有倒下的傭兵。'); } catch (e) {} return false; }
    pay('sk_cls_lifecall');
    try { _reviveAllyDone(a, '生命呼喚'); } catch (e) { a._downed = false; }
    a.curHp = a.mhp || a.curHp;
    log('<span class="text-emerald-300 font-bold">生命呼喚！</span>' + (a._allyName || '傭兵') + ' 被生命之力喚回，HP 全滿。', 'heal');
    return true;
  }
  function cover(quiet) {
    if (!canUse('sk_cls_cover', quiet)) return false;
    var list = allies().filter(function (x) { return !x._downed && N(x.curHp) > 0; });
    if (!list.length) { if (!quiet) try { logSys('沒有可援護的傭兵。'); } catch (e) {} return false; }
    pay('sk_cls_cover');
    list.forEach(function (a) { a.curHp = Math.min(N(a.mhp), N(a.curHp) + Math.floor(N(a.mhp) * 0.2)); });
    log('<span class="text-amber-300 font-bold">援護盟友！</span>傭兵全部回到你身邊，各回復 20% HP。', 'heal');
    return true;
  }
  var oManual = W.manualCast;
  if (typeof oManual === 'function') {
    W.manualCast = function (skId) {
      if (skId === 'sk_cls_lifecall') { lifeCall(false); return; }
      if (skId === 'sk_cls_cover') { cover(false); return; }
      var r = oManual.apply(this, arguments);
      try { var p = P(); if (skId === 'sk_cls_masstele' && p && p.manualCd && N(p.manualCd[skId]) > 0) p.manualCd[skId] = CD.sk_cls_masstele; } catch (e) {}
      return r;
    };
    try { (0, eval)('manualCast = window.manualCast'); } catch (e) {}
  }

  
  var REZ_CD = 6000;
  var rezReady = function () { var p = P(); return p && knows(p, 'sk_cls_ultrarez') && N(p._afkUltraRezAt) <= T(); };
  var oKill = W.killPlayer;
  if (typeof oKill === 'function') {
    W.killPlayer = function () {
      var p = P();
      try {
        var duel = (typeof pvpArenaDeathExempt === 'function') && pvpArenaDeathExempt();
        if (p && !p.dead && !duel && rezReady()) {
          p._afkUltraRezAt = T() + REZ_CD;
          p.hp = p.mhp; p.mp = p.mmp;
          log('<span class="text-yellow-300 font-bold">終極返生術 發動！你倒下的瞬間以滿血滿魔重新站起。</span>', 'heal');
          try { if (typeof playSelfFx === 'function') playSelfFx('返生術'); } catch (e) {}
          try { updateUI(); } catch (e) {}
          return;
        }
      } catch (e) {}
      return oKill.apply(this, arguments);
    };
    try { (0, eval)('killPlayer = window.killPlayer'); } catch (e) {}
  }
  function rezAllies() {
    var p = P(); if (!p || p.dead || !rezReady()) return;
    var a = allies().filter(function (x) { return x._downed; })[0]; if (!a) return;
    p._afkUltraRezAt = T() + REZ_CD;
    try { _reviveAllyDone(a, '終極返生術'); } catch (e) { a._downed = false; }
    a.curHp = a.mhp || a.curHp; a.mp = a.mmp || a.mp;
    log('<span class="text-yellow-300 font-bold">終極返生術 發動！</span>' + (a._allyName || '傭兵') + ' 以滿血滿魔重新站起。', 'heal');
  }

  
  var tickDone = false;
  var hookTick = function () {
    var o = W.tick; if (typeof o !== 'function' || tickDone) return; tickDone = true;
    var f = function () {
      
      var half = null;
      try { var ms = (typeof mapState !== 'undefined' && mapState.mobs) || []; for (var i = 0; i < ms.length; i++) { var mm = ms[i]; if (mm && !mm._dead && mm.st && mm.st.afkPotFrost > 0 && !mm._afkPfSaved) (half || (half = [])).push([mm, N(mm.curHp)]); } } catch (e) {}
      var r = o.apply(this, arguments);
      try { if (half) half.forEach(function (x) { var mm = x[0], d = N(mm.curHp) - x[1]; if (d > 0 && !mm._dead && mm.curHp < mm.hp) mm.curHp = x[1] + Math.ceil(d / 2); }); } catch (e) {}
      try {
        var p = P(); if (!p || p.dead) return r;
        critTick(p); allies().forEach(critTick);
        if (T() % 10 === 0) {
          auraTick();
          
          if (N(p.buffs && p.buffs.sk_cls_greatreveal) > 0 && N(p.buffs.sk_reveal) < N(p.buffs.sk_cls_greatreveal)) p.buffs.sk_reveal = p.buffs.sk_cls_greatreveal;
          rezAllies();
          if (allies().some(function (x) { return x._downed; })) lifeCall(true);
          if (allies().some(function (x) { return !x._downed && N(x.curHp) > 0 && N(x.curHp) < N(x.mhp) * 0.5; })) cover(true);
        }
      } catch (e) {}
      return r;
    };
    f.__afkCls = true; W.tick = f; try { (0, eval)('tick = window.tick'); } catch (e) {}
  };
  hookTick(); W.addEventListener('load', hookTick);
})();
