 
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'bracelet', name: '\u624b\u74b0\u7cfb\u7d71\uff08\u9748\u9b42\u77f3\u738b\u6389\u843d\uff09', group: '\u904a\u6232\u5167\u5bb9', seal: true,
    desc: '\u9748\u9b42\u77f3\u8a13\u7df4\u6240\u7684\u738b\u6389\u6df1\u6df5\u9748\u9b42\u8207\u610f\u5fd7\u62b5\u6297\u7cbe\u83ef\uff0c\u5728\u5e2d\u7433\u795e\u6bbf\u7684\u624b\u74b0\u5de5\u5320\u63db\u516d\u7a2e\u624b\u74b0\uff08\u62b5\u6297\u3001\u5143\u7d20\u3001\u8ca0\u91cd\u3001\u529b\u91cf\u3001\u99b4\u7378\u3001\u5171\u9cf4\uff09\uff0c\u5404\u53ef\u5347\u5230 3 \u968e\uff1b\u88dd\u5728\u8f49\u751f\u5f8c\u7684\u624b\u74b0\u6b04\u4f4d' });
  if (T && !T.enabled('bracelet')) return;
  if (typeof DB === 'undefined' || !DB.items) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };

  var SOUL = 'afk_abyss_soul', ESS = 'afk_will_essence', YIN = 'afk_yin_stone', VOID = 'afk_void_stone';
  var COST = { brace: 1000, yin: 1000, up1: 2, up2: { yin: 3 }, up3: { void: 5, ess: 100, yin: 5 } };
  var DROP = { ess: 0.01, min: 5, perLv: 0.25 };
  var mat = function (id, n, c, img, d) { if (!DB.items[id]) DB.items[id] = { n: n, type: 'etc', p: 0, c: c, img: img, gachaWeight: 0, noJunk: true, d: d }; };
  mat(SOUL, '\u6df1\u6df5\u9748\u9b42', 'text-violet-300', 'assets/icons/items/\u5931\u53bb\u5149\u660e\u7684\u9748\u9b42.png', '\u9748\u9b42\u77f3\u8a13\u7df4\u6240\u7684\u738b\u7559\u4e0b\u7684\u9b42\u9b44\u3002\u5e2d\u7433\u795e\u6bbf\u7684\u624b\u74b0\u5de5\u5320 \u8d6b\u83f2\u6536 1,000 \u500b\u63db\u4e00\u500b\u624b\u74b0\u6216\u4e00\u9846\u80e4\u9b42\u77f3\u3002');
  mat(ESS, '\u610f\u5fd7\u62b5\u6297\u7cbe\u83ef', 'text-rose-300', 'assets/icons/ttmi/i159.png', '\u9748\u9b42\u77f3\u8a13\u7df4\u6240\u7684\u738b 1% \u6389\u843d\u3002\u5347 3 \u968e\u624b\u74b0\u8981 100 \u500b\u3002');
  mat(YIN, '\u80e4\u9b42\u77f3', 'text-amber-300', 'assets/icons/items/\u9748\u9b42\u4e4b\u7403.png', '\u6df1\u6df5\u9748\u9b42 1,000 \u500b\u51dd\u6210\u7684\u77f3\u982d\u3002\u5347 2 \u968e\u624b\u74b0\u8981 3 \u9846\u3001\u5347 3 \u968e\u8981 5 \u9846\u3002');

  var LV = [0, 1, 2, 3], LV_N = ['', '·\u58f9', '·\u8cb3', '·\u53c3'];
  var VAL = {
    resist: { abnormalResist: [5, 10, 15, 25] },
    element: { res: [8, 15, 25, 40] },
    weight: { weightCap: [300, 600, 1000, 1500] },
    panel: { mhp: [150, 300, 500, 800], mmp: [50, 100, 200, 300], dr: [1, 2, 3, 5] },
    pet: { petDmg: [3, 6, 10, 15], petHit: [3, 6, 10, 15] }
  };
  var TYPES = [
    ['resist', '\u62b5\u6297\u4e4b\u624b\u74b0', 'text-orange-300'], ['element', '\u5143\u7d20\u4e4b\u624b\u74b0', 'text-sky-300'], ['weight', '\u8ca0\u91cd\u4e4b\u624b\u74b0', 'text-yellow-200'],
    ['panel', '\u529b\u91cf\u4e4b\u624b\u74b0', 'text-red-300'], ['pet', '\u99b4\u7378\u4e4b\u624b\u74b0', 'text-emerald-300'], ['combo', '\u5171\u9cf4\u4e4b\u624b\u74b0', 'text-fuchsia-300']
  ];
  var RES = ['resFire', 'resWater', 'resWind', 'resEarth', 'resNone'];
  var statsOf = function (type, lv) {
    var o = {}, half = function (v) { return Math.round(v / 2); };
    var put = function (t, k) {
      var V = VAL[t]; Object.keys(V).forEach(function (key) {
        var v = k ? half(V[key][lv]) : V[key][lv];
        if (key === 'res') RES.forEach(function (r) { o[r] = (o[r] || 0) + v; }); else o[key] = (o[key] || 0) + v;
      });
    };
    if (type === 'combo') { put('element', true); put('pet', true); if (lv >= 3) put('panel', true); }
    else put(type, false);
    return o;
  };
  var txtOf = function (o) {
    var t = [];
    if (o.abnormalResist) t.push('\u7570\u5e38\u72c0\u614b\u62b5\u6297 +' + o.abnormalResist + '%');
    if (o.resFire && o.resNone && o.resNone !== o.resFire) { t.push('\u706b\u6c34\u98a8\u5730\u5c6c\u6027\u6297\u6027\u5404 +' + o.resFire); t.push('\u7121\u5c6c\u6027\u6297\u6027 +' + o.resNone); }
    else if (o.resFire) t.push('\u706b\u6c34\u98a8\u5730\u7121\u5c6c\u6027\u6297\u6027\u5404 +' + o.resFire);
    if (o.weightCap) t.push('\u8ca0\u91cd\u4e0a\u9650 +' + o.weightCap.toLocaleString());
    if (o.mhp) t.push('\u6700\u5927 HP +' + o.mhp.toLocaleString()); if (o.mmp) t.push('\u6700\u5927 MP +' + o.mmp.toLocaleString()); if (o.dr) t.push('\u50b7\u5bb3\u6e1b\u514d +' + o.dr);
    if (o.petDmg) t.push('\u5bf5\u7269\u8207\u53ec\u559a\u7269\u50b7\u5bb3 +' + o.petDmg + '\u3001\u547d\u4e2d +' + o.petHit);
    return t.join('\u3001');
  };
  var idOf = function (type, lv) { return 'afk_brace_' + type + '_' + lv; };
  
  var BRACE_ART = { resist: 1, element: 1, weight: 1, panel: 1, pet: 1, combo: 1, weave: 1 };   
  var braceImg = function (type) { return BRACE_ART[type] ? 'brace-art/' + type + '-128.png' : 'assets/icons/items/afk_brace_' + type + '.png'; };
  TYPES.forEach(function (t) {
    LV.forEach(function (lv) {
      var id = idOf(t[0], lv); if (DB.items[id]) return;
      var st = statsOf(t[0], lv);
      DB.items[id] = Object.assign({ n: t[1] + LV_N[lv], type: 'acc', slot: 'bracelet', req: 'all', safe: 0, p: 0, gachaWeight: 0, noEnhance: true, noTrade: true, c: t[2],
        img: braceImg(t[0]), afkBrace: { type: t[0], lv: lv },
        d: '\u88dd\u5728\u624b\u74b0\u6b04\u4f4d\uff08\u8f49\u751f\u5f8c\u624d\u958b\u653e\uff1b\u6700\u591a\u5169\u500b\uff0c\u540c\u4e00\u7a2e\u53ea\u80fd\u88dd\u4e00\u500b\uff09\u3002' + lv + ' \u968e\uff1a' + txtOf(st) + '\u3002' + (t[0] === 'combo' && lv < 3 ? '\u5347\u6eff 3 \u968e\u53e6\u5916\u52a0\u4e0a\u529b\u91cf\u4e4b\u624b\u74b0\u4e00\u534a\u7684\u9762\u677f\u52a0\u6210\u3002' : '') + '\u5e2d\u7433\u795e\u6bbf\u7684\u624b\u74b0\u5de5\u5320 \u8d6b\u83f2\u53ef\u4ee5\u5347\u968e\uff08\u6700\u9ad8 3 \u968e\uff09\u3002' }, st);
      ['petDmg', 'petHit'].forEach(function (k) { if (DB.items[id][k] != null) { DB.items[id]['_afk' + k] = DB.items[id][k]; delete DB.items[id][k]; } });
    });
  });

  
  var WEAVE = { type: 'weave', n: '\u7e54\u7fbd\u624b\u74b0', c: 'c-legend', mult: 1.2, petAdd: 25, noneAdd: 50 };
  var weaveStats = function () {
    var sum = {}; TYPES.forEach(function (t) { var st = statsOf(t[0], 3); Object.keys(st).forEach(function (k) { sum[k] = (sum[k] || 0) + st[k]; }); });
    var o = {}; Object.keys(sum).forEach(function (k) { o[k] = Math.round(sum[k] * WEAVE.mult); });
    o.petDmg += WEAVE.petAdd; o.petHit += WEAVE.petAdd; o.resNone += WEAVE.noneAdd;
    return o;
  };
  var WEAVE_ID = idOf('weave', 3);
  if (!DB.items[WEAVE_ID]) {
    var wst = weaveStats();
    DB.items[WEAVE_ID] = Object.assign({ n: WEAVE.n, type: 'acc', slot: 'bracelet', req: 'all', safe: 0, p: 0, gachaWeight: 0, noEnhance: true, noTrade: true, c: WEAVE.c,
      img: braceImg('weave'), afkBrace: { type: 'weave', lv: 3 },
      d: '\u516d\u7a2e\u624b\u74b0\u7684\u529b\u91cf\u7e54\u6210\u4e00\u74b0\u3002\u88dd\u5728\u624b\u74b0\u6b04\u4f4d\uff08\u8f49\u751f\u5f8c\u624d\u958b\u653e\uff09\uff0c\u53ef\u4ee5\u548c\u5176\u4ed6\u4efb\u4e00\u7a2e\u624b\u74b0\u4e00\u8d77\u88dd\u3002\u6548\u679c\uff1a' + txtOf(wst) + '\u3002\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u64c1\u6709\u4e00\u500b\u3002\u5e2d\u7433\u795e\u6bbf\u7684\u624b\u74b0\u5de5\u5320 \u8d6b\u83f2\u7528\u516d\u7a2e 3 \u968e\u624b\u74b0\u5404\u4e00\u500b\u5408\u6210\u3002' }, wst);
    ['petDmg', 'petHit'].forEach(function (k) { DB.items[WEAVE_ID]['_afk' + k] = DB.items[WEAVE_ID][k]; delete DB.items[WEAVE_ID][k]; });
  }
  
  try { if (typeof WEIGHT_COUNT_SLOTS !== 'undefined') ['bracelet', 'bracelet2', 'engrave', 'holy'].forEach(function (k) { if (WEIGHT_COUNT_SLOTS.indexOf(k) < 0) WEIGHT_COUNT_SLOTS.push(k); }); } catch (e) {}

  
  
  var SLOTS = ['bracelet', 'bracelet2'];
  var typeIn = function (p, k) { var e = p.eq[k], d = e && DB.items[e.id]; return d && d.afkBrace ? d.afkBrace.type : null; };
  var pickSlot = function (p, d) {
    var t = d.afkBrace && d.afkBrace.type;
    for (var i = 0; i < SLOTS.length; i++) if (typeIn(p, SLOTS[i]) === t) return SLOTS[i];
    for (var j = 0; j < SLOTS.length; j++) if (!p.eq[SLOTS[j]]) return SLOTS[j];
    return SLOTS[0];
  };
  
  var dedupe = function (p) {
    try {
      if (!p || !p.eq || p.classicMode) return false;
      var a = p.eq[SLOTS[0]], b = p.eq[SLOTS[1]], da = a && DB.items[a.id], db = b && DB.items[b.id];
      if (!da || !db || !da.afkBrace || !db.afkBrace || da.afkBrace.type !== db.afkBrace.type) return false;
      var off = (Number(da.afkBrace.lv) || 0) >= (Number(db.afkBrace.lv) || 0) ? SLOTS[1] : SLOTS[0], it = p.eq[off];
      p.eq[off] = null; (p.inv = p.inv || []).push(it);
      sys('<span class="text-amber-300">\u540c\u4e00\u7a2e\u624b\u74b0\u53ea\u80fd\u88dd\u4e00\u500b\uff1a' + esc(DB.items[it.id].n) + ' \u5df2\u5378\u4e0b\u653e\u56de\u80cc\u5305\u3002</span>');
      try { calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
      return true;
    } catch (e) { return false; }
  };
  setInterval(function () { dedupe(P()); }, 3000);
  if (typeof W.equipItem === 'function') {
    var oEq = W.equipItem;
    W.equipItem = function (item) {
      var p = P(), d = item && DB.items[item.id];
      if (!p || !d || d.slot !== 'bracelet' || !d.afkBrace || !p.eq) return oEq.apply(this, arguments);
      var to = pickSlot(p, d);
      if (to === 'bracelet') return oEq.apply(this, arguments);
      d.slot = to;
      try { return oEq.apply(this, arguments); } finally { d.slot = 'bracelet'; setTimeout(function () { dedupe(P()); }, 0); }
    };
    try { (0, eval)('equipItem = window.equipItem'); } catch (e) {}
  }

  
  var petBonus = function () {
    var p = P(); if (!p || !p.eq || p.classicMode) return null;
    var o = { dmg: 0, hit: 0 }, any = false;
    SLOTS.forEach(function (k) { var e = p.eq[k], d = e && DB.items[e.id]; if (d && d.afkBrace) { o.dmg += d._afkpetDmg || 0; o.hit += d._afkpetHit || 0; any = true; } });
    return any ? o : null;
  };
  if (typeof W.petGearBonus === 'function') {
    var oPG = W.petGearBonus;
    W.petGearBonus = function () { var r = oPG.apply(this, arguments); try { var b = petBonus(); if (b && r) { r.dmg = (r.dmg || 0) + b.dmg; r.hit = (r.hit || 0) + b.hit; } } catch (e) {} return r; };
    try { (0, eval)('petGearBonus = window.petGearBonus'); } catch (e) {}
  }
  if (typeof W.summonGearBonus === 'function') {
    var oSG = W.summonGearBonus;
    W.summonGearBonus = function (owner) { var r = oSG.apply(this, arguments); try { var p = P(); if (owner === p || !owner) { var b = petBonus(); if (b && r) { r.dmg = (r.dmg || 0) + b.dmg; r.hit = (r.hit || 0) + b.hit; } } } catch (e) {} return r; };
    try { (0, eval)('summonGearBonus = window.summonGearBonus'); } catch (e) {}
  }

  
  var count = function (id) { var p = P(); return p ? (p.inv || []).reduce(function (s, i) { return s + (i && i.id === id && !i.lock ? Math.max(1, Number(i.cnt) || 1) : 0); }, 0) : 0; };
  var take = function (id, n) {
    var p = P(); if (count(id) < n) return false;
    for (var j = p.inv.length - 1; j >= 0 && n > 0; j--) { var it = p.inv[j]; if (!it || it.id !== id || it.lock) continue; var q = Math.min(n, it.cnt || 1); it.cnt = (it.cnt || 1) - q; n -= q; if (it.cnt <= 0) p.inv.splice(j, 1); }
    return true;
  };
  var soulsFor = function (m) { return Math.max(DROP.min, Math.floor((m.lv || 1) * DROP.perLv)); };
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mapState && mapState.mobs ? mapState.mobs[idx] : null, was = m && !m._dead && m._afkSoul;
      var r = oKill.apply(this, arguments);
      try {
        var p = P();
        if (was && m._dead && !m._afkBraceDrop && p && !p.classicMode) {
          m._afkBraceDrop = true;
          var n = soulsFor(m); gainItem(SOUL, n, true, true);
          var got = '\u6df1\u6df5\u9748\u9b42 ×' + n;
          if (Math.random() < DROP.ess) { gainItem(ESS, 1, true, true); got += '\u3001\u610f\u5fd7\u62b5\u6297\u7cbe\u83ef ×1'; }
          sys('<span class="text-violet-300">' + esc(m.n) + ' \u7559\u4e0b\u4e86 ' + got + '\u3002</span>');
        }
      } catch (e) { console.warn('[AFK-bracelet] drop', e); }
      return r;
    };
  }

  
  var NPC_ID = 'npc_afk_brace', NPC_N = '\u624b\u74b0\u5de5\u5320 \u8d6b\u83f2', TOWN = 'town_sherine';
  try { var L = W.__afkLore, def = { id: NPC_ID, n: NPC_N, title: '\u624b\u74b0', type: 'quest', classicHide: true, d: '\u5728\u5e2d\u7433\u795e\u6bbf\u6536\u96c6\u6df1\u6df5\u9748\u9b42\u7684\u5de5\u5320\uff0c\u628a\u738b\u7684\u9b42\u9b44\u6253\u9032\u624b\u74b0\u88e1\u3002' }; if (L && L.addNpc) L.addNpc(TOWN, def, null, null); else if (DB.towns[TOWN]) DB.towns[TOWN].npcs.push(def); } catch (e) {}
  var buy = function (type) {
    if (!TYPES.some(function (t) { return t[0] === type; })) return false;
    var DC = W.__afkDiaCost, dc = DC ? DC.COST.braceMake : 0, miss = DC ? DC.check(dc) : null;   
    if (miss) { sys('<span class="text-amber-300">\u88fd\u4f5c\u624b\u74b0\u8981' + DC.txt(dc) + '\uff1a' + miss + '\u3002</span>'); return false; }
    if (!take(SOUL, COST.brace)) { sys('<span class="text-amber-300">\u6df1\u6df5\u9748\u9b42\u4e0d\u5920\uff08\u8981 ' + COST.brace + ' \u500b\uff09\u3002</span>'); return false; }
    if (DC) DC.pay(dc);
    gainItem(idOf(type, 0), 1, true, true); sys('<span class="text-fuchsia-300">\u8d6b\u83f2\u628a\u6df1\u6df5\u9748\u9b42\u6253\u9032\u624b\u74b0\u2014\u2014\u4f60\u5f97\u5230\u4e86 ' + esc(DB.items[idOf(type, 0)].n) + '\u3002</span>'); try { saveGame(); } catch (e) {} return true;
  };
  var makeYin = function () { if (!take(SOUL, COST.yin)) { sys('<span class="text-amber-300">\u6df1\u6df5\u9748\u9b42\u4e0d\u5920\uff08\u8981 ' + COST.yin + ' \u500b\uff09\u3002</span>'); return false; } gainItem(YIN, 1, true, true); sys('\u5f97\u5230\u80e4\u9b42\u77f3 ×1\u3002'); try { saveGame(); } catch (e) {} return true; };
  var need = function (lv) { return lv === 0 ? '\u540c\u4e00\u7a2e 0 \u968e\u624b\u74b0 ×2' : lv === 1 ? '\u80e4\u9b42\u77f3 ×' + COST.up2.yin : '\u7834\u7a7a\u77f3 ×' + COST.up3.void + '\uff0b\u610f\u5fd7\u62b5\u6297\u7cbe\u83ef ×' + COST.up3.ess + '\uff0b\u80e4\u9b42\u77f3 ×' + COST.up3.yin; };
  var canUp = function (type, lv) {
    if (lv >= 3) return false;
    if (lv === 0) return count(idOf(type, 0)) >= COST.up1;
    if (lv === 1) return count(YIN) >= COST.up2.yin && count(idOf(type, 1)) >= 1;
    return count(VOID) >= COST.up3.void && count(ESS) >= COST.up3.ess && count(YIN) >= COST.up3.yin && count(idOf(type, 2)) >= 1;
  };
  var upgrade = function (type, lv) {
    
    if (!TYPES.some(function (t) { return t[0] === type; }) || [0, 1, 2].indexOf(lv) < 0) return false;
    if (!canUp(type, lv)) { sys('<span class="text-amber-300">\u5347\u968e\u6750\u6599\u4e0d\u5920\uff1a' + need(lv) + '\uff08\u624b\u74b0\u8981\u653e\u5728\u80cc\u5305\u3001\u6c92\u6709\u4e0a\u9396\uff09\u3002</span>'); return false; }
    var DC = W.__afkDiaCost, dc = DC ? DC.COST.braceUp[Math.min(2, lv)] : 0, miss = DC ? DC.check(dc) : null;   
    if (miss) { sys('<span class="text-amber-300">\u5347\u968e\u8981' + DC.txt(dc) + '\uff1a' + miss + '\u3002</span>'); return false; }
    if (DC) DC.pay(dc);
    if (lv === 0) take(idOf(type, 0), COST.up1);
    else if (lv === 1) { take(YIN, COST.up2.yin); take(idOf(type, 1), 1); }
    else { take(VOID, COST.up3.void); take(ESS, COST.up3.ess); take(YIN, COST.up3.yin); take(idOf(type, 2), 1); }
    gainItem(idOf(type, lv + 1), 1, true, true);
    sys('<span class="c-legend font-bold">\u624b\u74b0\u5347\u968e\u6210\u529f\uff1a' + esc(DB.items[idOf(type, lv + 1)].n) + '\u3002</span>');
    try { saveGame(); renderTabs(); } catch (e) {} return true;
  };
  
  var weaveOwned = function () {
    var p = P(); if (!p) return 0; var n = 0;
    (p.inv || []).forEach(function (i) { if (i && i.id === WEAVE_ID) n += Math.max(1, Number(i.cnt) || 1); });
    if (p.eq) Object.keys(p.eq).forEach(function (k) { var e = p.eq[k]; if (e && e.id === WEAVE_ID) n++; });
    try { var s = typeof _lzGet === 'function' && typeof whKey === 'function' ? _lzGet(whKey()) : null; if (s) { var w = JSON.parse(s); (w.items || []).forEach(function (i) { if (i && i.id === WEAVE_ID) n += Math.max(1, Number(i.cnt) || 1); }); } } catch (e) {}
    return n;
  };
  var canWeave = function () { return !weaveOwned() && TYPES.every(function (t) { return count(idOf(t[0], 3)) >= 1; }); };
  var weave = function () {
    if (weaveOwned()) { sys('<span class="text-amber-300">\u7e54\u7fbd\u624b\u74b0\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u64c1\u6709\u4e00\u500b\u3002</span>'); return false; }
    if (!canWeave()) { sys('<span class="text-amber-300">\u8981\u516d\u7a2e\u624b\u74b0\u5404\u4e00\u500b 3 \u968e\uff08\u653e\u5728\u80cc\u5305\u3001\u6c92\u6709\u4e0a\u9396\uff09\u3002</span>'); return false; }
    TYPES.forEach(function (t) { take(idOf(t[0], 3), 1); });
    gainItem(WEAVE_ID, 1, true, true);
    sys('<span class="c-legend font-bold">\u8d6b\u83f2\u628a\u516d\u7a2e\u624b\u74b0\u7e54\u6210\u4e00\u74b0\u2014\u2014\u4f60\u5f97\u5230\u4e86\u7e54\u7fbd\u624b\u74b0\u3002</span>');
    try { saveGame(); renderTabs(); } catch (e) {} return true;
  };
  
  
  var ui = { sel: 'resist' };
  var CSS = '#afk-brace{padding:12px;color:#d6d3d1;font-size:13px;line-height:1.5}'
    + '#afk-brace .br-hd{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid #6b5a3a;border-radius:10px;background:linear-gradient(135deg,rgba(76,29,149,.35),rgba(30,27,36,.9) 60%)}'
    + '#afk-brace .br-hd img{width:44px;height:44px;border-radius:8px;flex:0 0 44px}'
    + '#afk-brace .br-hd b{font-size:16px;color:#f5d28a;letter-spacing:1px}#afk-brace .br-hd small{display:block;color:#a8a29e;font-size:12px}'
    + '#afk-brace .br-mats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:10px}'
    + '#afk-brace .br-mat{display:flex;flex-direction:column;align-items:center;padding:6px 2px;border:1px solid #3f3a46;border-radius:8px;background:rgba(24,22,30,.85);min-width:0}'
    + '#afk-brace .br-mat img{width:30px;height:30px;object-fit:contain}#afk-brace .br-mat span{font-size:11px;color:#a8a29e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}#afk-brace .br-mat b{font-size:14px;color:#fde68a}'
    + '#afk-brace .br-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px;padding:8px 10px;border:1px dashed #4b4553;border-radius:8px;background:rgba(17,16,22,.6)}'
    + '#afk-brace .br-sec{margin-top:12px;font-weight:bold;color:#e7d2a7;font-size:13px;display:flex;align-items:center;gap:6px}#afk-brace .br-sec:after{content:"";flex:1;height:1px;background:linear-gradient(90deg,#6b5a3a,transparent)}'
    + '#afk-brace .br-eq{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}'
    + '#afk-brace .br-eqs{display:flex;align-items:center;gap:8px;padding:6px 8px;border:1px solid #3f3a46;border-radius:8px;background:rgba(24,22,30,.85);min-width:0}'
    + '#afk-brace .br-eqs img{width:36px;height:36px;border-radius:6px;flex:0 0 36px}#afk-brace .br-eqs .nm{font-size:12px;font-weight:bold;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#afk-brace .br-eqs .em{color:#78716c;font-size:12px}'
    + '#afk-brace .br-tabs{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px;margin-top:6px}'
    + '#afk-brace .br-tab{position:relative;display:flex;flex-direction:column;align-items:center;padding:6px 2px 4px;border:1px solid #3f3a46;border-radius:8px;background:rgba(24,22,30,.85);cursor:pointer;min-width:0;color:inherit;font:inherit}'
    + '#afk-brace .br-tab img{width:40px;height:40px;border-radius:6px}#afk-brace .br-tab span{font-size:11px;white-space:nowrap}'
    + '#afk-brace .br-tab.on{border-color:#f5d28a;box-shadow:0 0 0 1px #f5d28a inset,0 0 10px rgba(245,210,138,.35);background:rgba(68,52,24,.55)}'
    + '#afk-brace .br-tab i{position:absolute;top:2px;right:4px;font-style:normal;font-size:10px;color:#fde68a;text-shadow:0 0 2px #000}'
    + '#afk-brace .br-card{margin-top:8px;padding:10px;border:1px solid #6b5a3a;border-radius:10px;background:rgba(20,18,26,.92)}'
    + '#afk-brace .br-top{display:flex;gap:12px;align-items:center}#afk-brace .br-top img{width:64px;height:64px;border-radius:10px;flex:0 0 64px}'
    + '#afk-brace .br-top .ttl{font-size:16px;font-weight:bold}#afk-brace .br-top .why{font-size:12px;color:#a8a29e}'
    + '#afk-brace .pips{display:inline-flex;gap:3px;margin-left:6px;vertical-align:middle}#afk-brace .pips u{width:9px;height:9px;transform:rotate(45deg);border:1px solid #f5d28a;display:inline-block}#afk-brace .pips u.f{background:#f5d28a;box-shadow:0 0 4px #f5d28a}'
    + '#afk-brace table{width:100%;border-collapse:collapse;margin-top:8px;font-size:12px}#afk-brace td{padding:5px 6px;border-top:1px solid #2e2a35;vertical-align:top}'
    + '#afk-brace td.lv{white-space:nowrap;color:#f5d28a;font-weight:bold;width:1%}#afk-brace td.cnt{white-space:nowrap;text-align:right;color:#a8a29e;width:1%}#afk-brace tr.mx td{background:rgba(245,210,138,.08)}'
    + '#afk-brace .rcp{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;margin-top:6px;padding:8px;border:1px solid #3f3a46;border-radius:8px;background:rgba(24,22,30,.85)}'
    + '#afk-brace .rcp .to{display:flex;align-items:center;gap:4px;font-weight:bold;white-space:nowrap}#afk-brace .rcp .to img{width:30px;height:30px;border-radius:5px}'
    + '#afk-brace .need{display:flex;flex-wrap:wrap;gap:4px}#afk-brace .need span{display:inline-flex;align-items:center;gap:3px;padding:1px 6px;border-radius:99px;font-size:11px;background:rgba(127,29,29,.45);color:#fecaca;white-space:nowrap}'
    + '#afk-brace .need span.ok{background:rgba(20,83,45,.5);color:#bbf7d0}#afk-brace .need img{width:14px;height:14px;object-fit:contain}'
    + '#afk-brace button.bb{padding:6px 14px!important;border-radius:8px!important;font-weight:bold;font-size:13px;border:1px solid #fcd34d!important;background:linear-gradient(#d97706,#92400e)!important;color:#fffbeb!important;cursor:pointer;white-space:nowrap;box-shadow:0 0 8px rgba(251,191,36,.35);text-shadow:0 1px 1px #000;opacity:1!important}'
    + '#afk-brace button.bb[disabled]{border-color:#3f3a46!important;background:#1c1a22!important;color:#57534e!important;cursor:not-allowed;box-shadow:none;text-shadow:none}'
    + '#afk-brace .note{font-size:11px;color:#8b8580;margin-top:6px}'
    + '@media (max-width:480px){#afk-brace .br-tabs{grid-template-columns:repeat(3,minmax(0,1fr))}#afk-brace .rcp{grid-template-columns:1fr auto}#afk-brace .rcp .to{grid-column:1/-1}}';
  var css = function () { if (document.getElementById('afk-brace-css')) return; var st = document.createElement('style'); st.id = 'afk-brace-css'; st.textContent = CSS; document.head.appendChild(st); };
  var ico = function (id) { var d = DB.items[id]; try { return d && typeof getIconUrl === 'function' ? getIconUrl(d) : (d && d.img) || ''; } catch (e) { return (d && d.img) || ''; } };
  var pips = function (lv) { var h = '<span class="pips">'; for (var i = 1; i <= 3; i++) h += '<u class="' + (i <= lv ? 'f' : '') + '"></u>'; return h + '</span>'; };
  var tName = function (type) { for (var i = 0; i < TYPES.length; i++) if (TYPES[i][0] === type) return TYPES[i]; return TYPES[0]; };
  var WHY = { resist: '\u6240\u6709\u7570\u5e38\u72c0\u614b\u4e00\u8d77\u62b5\u6297', element: '\u706b\u3001\u6c34\u3001\u98a8\u3001\u5730\u3001\u7121\u4e94\u7a2e\u5c6c\u6027\u6297\u6027', weight: '\u8ca0\u91cd\u4e0a\u9650', panel: '\u6700\u5927 HP\u3001\u6700\u5927 MP\u3001\u50b7\u5bb3\u6e1b\u514d', pet: '\u5bf5\u7269\u8207\u53ec\u559a\u7269\u7684\u50b7\u5bb3\u3001\u547d\u4e2d', combo: '\u5143\u7d20\uff0b\u99b4\u7378\u5404\u4e00\u534a\uff0c3 \u968e\u518d\u52a0\u529b\u91cf\u4e00\u534a' };
  var chip = function (id, n, label) { var have = count(id); return '<span class="' + (have >= n ? 'ok' : '') + '"><img src="' + esc(ico(id)) + '">' + esc(label || (DB.items[id] || {}).n || id) + ' ' + have.toLocaleString() + '/' + n.toLocaleString() + '</span>'; };
  var diaOf = function (lv) { var DC = W.__afkDiaCost; return DC ? (lv === -1 ? DC.COST.braceMake : DC.COST.braceUp[Math.min(2, lv)]) : 0; };
  var diaChip = function (lv) { var DC = W.__afkDiaCost, d = diaOf(lv); if (!DC || !d) return ''; return '<span class="' + (DC.check(d) ? '' : 'ok') + '">\ud83d\udc8e ' + d.toLocaleString() + '\uff0b\u91d1\u5e63 ' + DC.goldOf(d).toLocaleString() + '</span>'; };
  var diaOk = function (lv) { var DC = W.__afkDiaCost; return !DC || !DC.check(diaOf(lv)); };
  var needChips = function (type, lv) { return needChips0(type, lv) + diaChip(lv); };
  var needChips0 = function (type, lv) {
    if (lv === -1) return chip(SOUL, COST.brace);
    if (lv === 0) return chip(idOf(type, 0), COST.up1, '0 \u968e');
    if (lv === 1) return chip(idOf(type, 1), 1, '1 \u968e') + chip(YIN, COST.up2.yin);
    return chip(idOf(type, 2), 1, '2 \u968e') + chip(VOID, COST.up3.void) + chip(ESS, COST.up3.ess) + chip(YIN, COST.up3.yin);
  };
  var render = function (div) {
    var p = P(); if (!p || !div) return;
    if (p.classicMode) { div.innerHTML = '<div class="p-4 text-slate-300">' + NPC_N + '\uff1a\u7d93\u5178\u6a21\u5f0f\u4e0d\u958b\u653e\u3002</div>'; return; }
    css();
    var t = tName(ui.sel), type = t[0];
    var have = LV.map(function (lv) { return count(idOf(type, lv)); });
    var top = -1; LV.forEach(function (lv) { if (have[lv] > 0) top = lv; });
    SLOTS.forEach(function (k) { var e = p.eq && p.eq[k], d = e && DB.items[e.id]; if (d && d.afkBrace && d.afkBrace.type === type) top = Math.max(top, d.afkBrace.lv); });
    var h = '<div id="afk-brace">'
      + '<div class="br-hd"><img src="' + esc(ico(idOf('combo', 3))) + '"><div><b>\u624b\u74b0\u5de5\u5320 \u8d6b\u83f2</b><small>\u628a\u9748\u9b42\u77f3\u738b\u7684\u9b42\u9b44\u6253\u9032\u624b\u74b0\u3002\u624b\u74b0\u6b04\u4f4d\u5728\u8f49\u751f\u5f8c\u958b\u653e\uff0c\u6700\u591a\u88dd\u5169\u500b\uff08\u540c\u4e00\u7a2e\u53ea\u80fd\u4e00\u500b\uff09\u3002</small></div></div>'
      + '<div class="br-mats">' + [[SOUL, '\u6df1\u6df5\u9748\u9b42'], [YIN, '\u80e4\u9b42\u77f3'], [ESS, '\u610f\u5fd7\u62b5\u6297\u7cbe\u83ef'], [VOID, '\u7834\u7a7a\u77f3']].map(function (m) {
          return '<div class="br-mat"><img src="' + esc(ico(m[0])) + '"><span>' + m[1] + '</span><b>' + count(m[0]).toLocaleString() + '</b></div>'; }).join('') + '</div>'
      + '<div class="br-row"><div class="need" style="flex:1">' + chip(SOUL, COST.yin) + '</div><button class="bb" data-afk-br="yin"' + (count(SOUL) >= COST.yin ? '' : ' disabled') + '>\u63db\u80e4\u9b42\u77f3</button></div>'
      + '<div class="br-sec">\u76ee\u524d\u88dd\u8457</div><div class="br-eq">' + SLOTS.map(function (k, i) {
          var e = p.eq && p.eq[k], d = e && DB.items[e.id];
          if (!d) return '<div class="br-eqs"><div class="em">\u624b\u74b0 ' + (i + 1) + '\uff1a' + ((W.__afkRebirthSlotOn && W.__afkRebirthSlotOn(p)) ? '\u7a7a' : '\u8f49\u751f\u5f8c\u958b\u653e') + '</div></div>';
          return '<div class="br-eqs"><img src="' + esc(ico(e.id)) + '"><div style="min-width:0"><div class="nm ' + esc(d.c || '') + '">' + esc(d.n) + '</div>' + pips(d.afkBrace ? d.afkBrace.lv : 0) + '</div></div>';
        }).join('') + '</div>'
      + '<div class="br-sec">\u516d\u7a2e\u624b\u74b0</div><div class="br-tabs">' + TYPES.map(function (x) {
          var mx = -1; LV.forEach(function (lv) { if (count(idOf(x[0], lv)) > 0) mx = lv; });
          SLOTS.forEach(function (k) { var e = p.eq && p.eq[k], d = e && DB.items[e.id]; if (d && d.afkBrace && d.afkBrace.type === x[0]) mx = Math.max(mx, d.afkBrace.lv); });
          return '<button type="button" class="br-tab' + (x[0] === type ? ' on' : '') + '" data-afk-br="sel:' + x[0] + '"><img src="' + esc(ico(idOf(x[0], 0))) + '"><span class="' + x[2] + '">' + x[1].replace('\u4e4b\u624b\u74b0', '') + '</span>' + (mx >= 0 ? '<i>' + mx + ' \u968e</i>' : '') + '</button>';
        }).join('') + '</div>'
      + '<div class="br-card"><div class="br-top"><img src="' + esc(ico(idOf(type, 0))) + '"><div><div class="ttl ' + t[2] + '">' + esc(t[1]) + pips(Math.max(0, top)) + '</div><div class="why">' + esc(WHY[type] || '') + '</div></div></div>'
      + '<table>' + LV.map(function (lv) {
          return '<tr class="' + (lv === top ? 'mx' : '') + '"><td class="lv">' + lv + ' \u968e</td><td>' + esc(txtOf(statsOf(type, lv))) + '</td><td class="cnt">\u80cc\u5305 ' + have[lv] + '</td></tr>';
        }).join('') + '</table>'
      + '<div class="br-sec">\u88fd\u4f5c\u8207\u5347\u968e</div>'
      + [-1, 0, 1, 2].map(function (lv) {
          var ok = (lv === -1 ? count(SOUL) >= COST.brace : canUp(type, lv)) && diaOk(lv), to = lv + 1;
          return '<div class="rcp"><div class="to"><img src="' + esc(ico(idOf(type, to))) + '">' + (lv === -1 ? '\u88fd\u4f5c 0 \u968e' : '\u5347 ' + to + ' \u968e') + '</div><div class="need">' + needChips(type, lv) + '</div>'
            + '<button class="bb" data-afk-br="' + (lv === -1 ? 'buy:' + type : 'up:' + type + ':' + lv) + '"' + (ok ? '' : ' disabled') + '>' + (lv === -1 ? '\u88fd\u4f5c' : '\u5347\u968e') + '</button></div>';
        }).join('')
      + '<div class="note">\u5347\u968e\u7528\u7684\u624b\u74b0\u8981\u653e\u5728\u80cc\u5305\u88e1\u3001\u6c92\u6709\u4e0a\u9396\uff08\u88dd\u8457\u7684\u8acb\u5148\u5378\u4e0b\uff09\u3002\u6df1\u6df5\u9748\u9b42\u5fc5\u6389\u3001\u610f\u5fd7\u62b5\u6297\u7cbe\u83ef 1%\uff0c\u90fd\u53ea\u5728\u9748\u9b42\u77f3\u8a13\u7df4\u6240\u6253\u5012\u738b\u6642\u6389\u843d\uff1b\u7834\u7a7a\u77f3\u662f\u6642\u7a7a\u88c2\u75d5\u5922\u57df\u93e1\u5b8c\u5168\u901a\u95dc\u7d66\u7684\u3002</div>'
      + '</div>'
      + '<div class="br-sec">\u7e54\u7fbd\u624b\u74b0</div><div class="br-card"><div class="br-top"><img src="' + esc(ico(WEAVE_ID)) + '"><div><div class="ttl c-legend">\u7e54\u7fbd\u624b\u74b0</div><div class="why">' + esc(txtOf(weaveStats())) + '</div></div></div>'
      + '<div class="rcp"><div class="to"><img src="' + esc(ico(WEAVE_ID)) + '">\u5408\u6210</div><div class="need">' + TYPES.map(function (t) { return chip(idOf(t[0], 3), 1, t[1].replace('\u4e4b\u624b\u74b0', '') + ' 3 \u968e'); }).join('') + '</div>'
      + '<button class="bb" data-afk-br="weave"' + (canWeave() ? '' : ' disabled') + '>' + (weaveOwned() ? '\u5df2\u64c1\u6709' : '\u5408\u6210') + '</button></div>'
      + '<div class="note">\u516d\u7a2e\u624b\u74b0\u5404\u4e00\u500b 3 \u968e\u5408\u6210\u4e00\u500b\uff0c\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u64c1\u6709\u4e00\u500b\uff08\u80cc\u5305\u3001\u8eab\u4e0a\u3001\u5009\u5eab\u4e00\u8d77\u7b97\uff09\u3002\u53ef\u4ee5\u548c\u5176\u4ed6\u4efb\u4e00\u7a2e\u624b\u74b0\u4e00\u8d77\u88dd\u3002</div></div>'
      + '</div>';
    div.innerHTML = h;
    div.querySelectorAll('[data-afk-br]').forEach(function (b) {
      b.onclick = function () {
        var a = b.getAttribute('data-afk-br').split(':');
        if (a[0] === 'sel') ui.sel = a[1];
        else if (a[0] === 'yin') makeYin(); else if (a[0] === 'buy') buy(a[1]); else if (a[0] === 'up') upgrade(a[1], Number(a[2])); else if (a[0] === 'weave') weave();
        render(div);
      };
    });
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) { var r = oNpc.apply(this, arguments); try { if (npcId === NPC_ID) render(document.getElementById('interaction-content')); } catch (e) { console.warn('[AFK-bracelet]', e); } return r; };
  }
  W.__afkBracelet = { dedupe: dedupe, ui: ui, SLOTS: SLOTS, pickSlot: pickSlot, SOUL: SOUL, ESS: ESS, YIN: YIN, VOID: VOID, COST: COST, DROP: DROP, TYPES: TYPES, VAL: VAL, statsOf: statsOf, txtOf: txtOf, WEAVE_ID: WEAVE_ID, weaveStats: weaveStats, weave: weave, canWeave: canWeave, weaveOwned: weaveOwned, idOf: idOf, buy: buy, makeYin: makeYin, upgrade: upgrade, canUp: canUp, soulsFor: soulsFor, render: render, NPC_ID: NPC_ID, count: count };
})();

}catch(e){try{console.error("[pack] afk-bracelet.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (W.__afkProc) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var H = { dealt: [], taken: [], tick: [], kill: [], evade: [], death: [], potion: [], resist: [] };
  var on = function (ev, fn) { if (H[ev]) H[ev].push(fn); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var inCombat = function () {
    try { var key = mapState.current || ''; if (/^town_/.test(key)) return false; return (mapState.mobs || []).some(function (m) { return m && !m._dead && m.curHp > 0; }); } catch (e) { return false; }
  };
  var party = function () { var p = P(); return p ? Math.min(16, 1 + GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed; }).length) : 1; };

  
  var css = function () {
    if (document.getElementById('afk-proc-css')) return;
    var s = document.createElement('style'); s.id = 'afk-proc-css';
    s.textContent = '.afk-proc-pop{position:fixed;z-index:9990;display:flex;align-items:center;gap:6px;padding:3px 10px 3px 4px;border-radius:99px;background:rgba(15,10,25,.82);border:1px solid var(--c,#f0abfc);color:#fff;font:700 13px/1.2 sans-serif;text-shadow:0 1px 2px #000;pointer-events:none;transform:translate(-50%,0);animation:afkProcUp 1s ease-out forwards;white-space:nowrap;box-shadow:0 0 10px var(--c,#f0abfc)}'
      + '.afk-proc-pop img{width:24px;height:24px;border-radius:5px}'
      + '@keyframes afkProcUp{0%{opacity:0;transform:translate(-50%,10px) scale(.8)}15%{opacity:1;transform:translate(-50%,0) scale(1.05)}70%{opacity:1}100%{opacity:0;transform:translate(-50%,-34px) scale(1)}}';
    document.head.appendChild(s);
  };
  var lastPop = {}, popN = 0;
  var pop = function (key, img, text, color) {
    try {
      if (S().ff || (typeof _vfxMute === 'function' && _vfxMute())) return;
      if (W.__dimMapProc && W.__dimMapProc(key,img,text,color,arguments[4])) return;
      var t = Date.now(); if (lastPop[key] && t - lastPop[key] < 800) return; lastPop[key] = t;
      var bv = document.getElementById('battle-view'), r = bv ? (W.__afkBattleViewRect ? W.__afkBattleViewRect() : bv.getBoundingClientRect()) : null;
      if (!r || !(r.width > 0)) return;
      css();
      var el = document.createElement('div'); el.className = 'afk-proc-pop'; el.style.setProperty('--c', color || '#f0abfc');
      var lane = (popN++ % 3) - 1;
      el.style.left = (r.left + r.width / 2 + lane * 70) + 'px'; el.style.top = (r.top + r.height * 0.62) + 'px';
      el.innerHTML = (img ? '<img src="' + esc(img) + '">' : '') + esc(text);
      if (!_vfxAdd(el,null,1)) return;
      setTimeout(function () { if (el.parentNode) el.remove(); }, 1100);
    } catch (e) {}
  };
  var lastNote = {};
  var note = function (key, html) {
    var t = tk(); if (lastNote[key] != null && t - lastNote[key] < 50 && t >= lastNote[key]) return; lastNote[key] = t;
    try { if (typeof logCombat === 'function') logCombat(html, 'skill'); } catch (e) {}
  };

  
  var hitMob = function (m, dmg) {
    if (!m || m._dead || !(m.curHp > 0) || !(dmg > 0)) return 0;
    var w = m._reflectWall; if (w && w.block && tk() <= (w.until || 0)) return 0;
    dmg = Math.max(1, Math.floor(dmg));
    m.curHp -= dmg;
    if (m.curHp <= 0) { var i = (mapState.mobs || []).indexOf(m); if (i >= 0) { try { killMob(i); } catch (e) {} } }
    return dmg;
  };

  
  var shield = {
    get: function () { var p = P(); return p ? Math.max(0, Number(p._afkShield) || 0) : 0; },
    add: function (n, cap) { var p = P(); if (!p || !(n > 0)) return; p._afkShield = Math.min(cap > 0 ? cap : Infinity, (Number(p._afkShield) || 0) + Math.floor(n)); },
    set: function (n) { var p = P(); if (p) p._afkShield = Math.max(0, Math.floor(n) || 0); }
  };

  
  
  var PANEL = new WeakMap();
  
  var whole = function (v) { v = Number(v); if (!isFinite(v) || !(v > 0)) return 0; return Math.floor(v); };
  W.__afkPanelDmg = function (actor) { return (actor && typeof actor === 'object' && PANEL.get(actor)) || 0; };
  var hookedC = false;
  var hookC = function () {
    var C = W.AFK_CARD_COMBAT; if (hookedC || !C || typeof C.damage !== 'function') return; hookedC = true;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var v = o.apply(this, arguments);
      try { var k = opt && opt.kind; if (v > 0 && actor && typeof actor === 'object' && (k === 'melee' || k === 'ranged' || k === 'magic')) { var pv = PANEL.get(actor); PANEL.set(actor, pv ? pv * 0.9 + v * 0.1 : v); } } catch (e) {}
      try { if (v > 0) for (var i = 0; i < H.dealt.length; i++) { var r = H.dealt[i](actor, target, v, opt || {}); if (typeof r === 'number' && r >= 0 && isFinite(r)) v = r; } } catch (e) { console.warn('[AFK-proc] dealt', e); }
      return whole(v);
    };
  };
  hookC(); W.addEventListener('load', hookC);
  if (typeof W.__afkTaken === 'function') {
    var oT = W.__afkTaken;
    W.__afkTaken = function (ent, dmg, mob, kind) {
      var v = oT.apply(this, arguments);
      try {
        for (var i = 0; i < H.taken.length; i++) { var r = H.taken[i](ent, v, mob, kind); if (typeof r === 'number' && r >= 0 && isFinite(r)) v = r; }
        var p = P();
        v = whole(v);
        
      } catch (e) { console.warn('[AFK-proc] taken', e); }
      return whole(v);
    };
  }
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var r = oTick.apply(this, arguments);
      try { if (P()) for (var i = 0; i < H.tick.length; i++) H.tick[i](); } catch (e) { console.warn('[AFK-proc] tick', e); }
      return r;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }
  if (typeof W.killMob === 'function') {
    var oK = W.killMob;
    W.killMob = function (idx) {
      var m = typeof mapState !== 'undefined' && mapState.mobs ? mapState.mobs[idx] : null, alive = m && !m._dead;
      var r = oK.apply(this, arguments);
      try { if (alive && m._dead && !m._afkProcKill) { m._afkProcKill = true; for (var i = 0; i < H.kill.length; i++) H.kill[i](m); } } catch (e) { console.warn('[AFK-proc] kill', e); }
      return r;
    };
  }
  var prevEv = W.__afkOnEvade;
  W.__afkOnEvade = function (ent, mob) { if (typeof prevEv === 'function') prevEv.apply(this, arguments); try { for (var i = 0; i < H.evade.length; i++) H.evade[i](mob); } catch (e) {} };
  if (typeof W.killPlayer === 'function') {
    var oKP = W.killPlayer;
    W.killPlayer = function () {
      try { var p = P(); if (p && !p.dead) for (var i = 0; i < H.death.length; i++) if (H.death[i]() === true && p.hp > 0) return; } catch (e) { console.warn('[AFK-proc] death', e); }
      return oKP.apply(this, arguments);
    };
    try { (0, eval)('killPlayer = window.killPlayer'); } catch (e) {}
  }
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (u) {
      var p = P(), it = p && (p.inv || []).find(function (i) { return i && i.uid === u; }), d = it && DB.items[it.id];
      var pot = !!(d && d.type === 'pot' && (d.valMin != null || d.val) && !/mp|mana|\u85cd|\u9b54\u529b/i.test(String(d.eff || '') + (d.n || ''))), hp0 = p ? p.hp : 0;
      var r = oUse.apply(this, arguments);
      try {
        if (pot && p && p.hp > hp0) {
          var base = d.valMin != null && d.valMax != null ? (d.valMin + d.valMax) / 2 : (d.val || 0);
          var pct = 0; try { pct = (typeof getConPotionPct === 'function' ? getConPotionPct(p.d.con) : 0) + (typeof playerEquipPotionBonusPct === 'function' ? playerEquipPotionBonusPct() : 0); } catch (e) {}
          var est = base * (1 + pct / 100);
          for (var i = 0; i < H.potion.length; i++) H.potion[i](d, est, hp0);
        }
      } catch (e) { console.warn('[AFK-proc] potion', e); }
      return r;
    };
    try { (0, eval)('useItem = window.useItem'); } catch (e) {}
  }
  if (typeof W.playerStatusResisted === 'function') {
    var oRes = W.playerStatusResisted;
    W.playerStatusResisted = function (kind) {
      var r = oRes.apply(this, arguments);
      if (r) return r;
      try { for (var i = 0; i < H.resist.length; i++) if (H.resist[i](kind) === true) return true; } catch (e) {}
      return r;
    };
    try { (0, eval)('playerStatusResisted = window.playerStatusResisted'); } catch (e) {}
  }

  W.__afkProc = { on: on, H: H, pop: pop, note: note, hitMob: hitMob, shield: shield, party: party, inCombat: inCombat, tk: tk, esc: esc };
})();

}catch(e){try{console.error("[pack] afk-procfx.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  
  var IDS = ['afk_rift_shard', 'afk_dim_crystal', 'afk_star_dust', 'afk_alien_dust', 'afk_split_dust', 'afk_star_core', 'afk_mio_dim', 'afk_anakin_horn', 'afk_rune_dim',
    'afk_rd_sand', 'afk_rd_water', 'afk_rd_scale', 'afk_rd_feather', 'afk_rd_echo', 'afk_rd_thread', 'afk_rd_remnant', 'afk_rd_pick', 'afk_rd_mirror',
    'afk_rd_ember', 'afk_rd_ink', 'afk_rd_neptune', 'afk_rd_eclipse', 'afk_rd_hmark', 'afk_rd_dfrag',
    'afk_dim_xcrystal', 'afk_merge_dust', 'afk_dimlib_stone', 'afk_time_mirror', 'afk_rune_dim2', 'afk_rune_dim3',
    
    'afk_guard_dimcrystal', 'afk_guard_shard', 'afk_guard_oath_fire', 'afk_guard_oath_water', 'afk_guard_oath_wind', 'afk_guard_oath_earth',
    'afk_guard_rift_glim', 'afk_guard_rift_memory', 'afk_guard_rift_thread', 'afk_guard_rift_sand', 'afk_guard_rift_scale'];
  var SET = {}; IDS.forEach(function (id) { SET[id] = 1; });
  var MSG = '\u9019\u9805\u88fd\u4f5c\u7528\u5230\u6b21\u5143\u88c2\u7e2b\u7684\u6750\u6599\uff0c\u76ee\u524d\u66ab\u505c\u4e2d\uff0c\u7b49\u6750\u6599\u6bd4\u4f8b\u91cd\u65b0\u8abf\u6574\u5f8c\u518d\u958b\u653e\u3002';
  var on = function () { return false; };
  var hit = function (ids) { if (!ids) return true; return [].concat(ids).some(function (x) { var id = x && typeof x === 'object' ? x.id : x; return !!SET[id]; }); };
  
  var stop = function (ids) {
    if (!on() || !hit(ids)) return false;
    try { if (typeof logSys === 'function') logSys('<span class="text-amber-300">' + MSG + '</span>'); } catch (e) {}
    return true;
  };
  W.__afkCraftLock = { on: on, stop: stop, hit: hit, IDS: IDS, MSG: MSG };
})();

}catch(e){try{console.error("[pack] afk-craftlock.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'mio', name: '\u5bc6\u5967\u4e4b\u5361\uff08\u5854\u7f85\u724c\uff09', group: '\u904a\u6232\u5167\u5bb9', seal: true,
    desc: '\u5e2d\u7433\u5922\u57df\u93e1\u6389\u5bc6\u5967\u788e\u7247\uff0c\u9ede\u4eae 22 \u5f35\u5854\u7f85\u724c\uff08\u5049\u7279\u2192\u6258\u7279\u2192\u99ac\u8cfd\uff09\uff1b\u6bcf\u5f35\u6709\u81ea\u5df1\u7684\u7279\u6548\uff0c\u88dd\u8457\u7684\u90a3\u5f35\u6258\u7279\u4ee5\u4e0a\u53e6\u6709\u4fdd\u5e95\u8207\u5149\u74b0\uff0c\u5176\u4ed6\u9ede\u4eae\u7684\u5361\u7d66\u5049\u7279\u7279\u6548' });
  if (T && !T.enabled('mio')) return;
  if (typeof DB === 'undefined' || !DB.items) return;
  var X = W.__afkProc;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var on = function (p) { return !!(p && !p.classicMode); };
  var tk = function () { return (typeof state !== 'undefined' && state) ? (Number(state.ticks) || 0) : 0; };
  var rnd = function () { return api.roll(); };

  var SHARD = 'afk_mio_shard', RATE = { mob: 0.00001, boss: 0.001 }, COST = [10, 20, 30];
  var STAGE = ['', '\u5049\u7279', '\u6258\u7279', '\u99ac\u8cfd', '\u6df5\u6e90', '\u8d77\u6e90', '\u5275\u4e16'], STAGE_C = ['', '#93c5fd', '#c4b5fd', '#fcd34d', '#f472b6', '#22d3ee', '#fef3c7'];
  
  
  
  
  var DIM_CARD = 'afk_mio_dim', BLOOD = 'afk_blood_dia';
  var UP_COST = { 4: { shard: 500, dia: 100000, gold: 500000000 }, 5: { dim: 100, blood: 5000, gold: 500000000 }, 6: { dim: 500, blood: 10000, gold: 1000000000 } };   
  var DIM_RATE = { mob: 0.00002, boss: 0.002 };
  
  var DREAM_X = 'afk_dream_crystal', SHER_X = 'sherine_crystal';
  var LIB_COST = { shard: 50000, dia: 100000, gold: 5000000000, dream: 100000, sherine: 100000 };
  var riftOpen = function () { try { return !!(W.__afkDimRiftOn && W.__afkDimRiftOn()); } catch (e) { return false; } };
  var maxStage = function () { return riftOpen() ? 6 : 4; };
  var ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
  
  var CARDS = [
    ['\u611a\u8005', { red: [30, 75, 100], cd: [90, 45, 30] }, function (v) { return '\u6bcf ' + v.cd + ' \u79d2\uff0c\u4e0b\u4e00\u6b21\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + v.red + '%'; }],
    ['\u9b54\u8853\u5e2b', { ch: [4, 10, 15] }, function (v) { return '\u653b\u64ca\u9b54\u6cd5 ' + v.ch + '% \u6a5f\u7387\u518d\u65bd\u653e\u4e00\u6b21\uff08\u50b7\u5bb3 ×2\uff0c\u4e0d\u8017 MP\uff09'; }],
    ['\u5973\u796d\u53f8', { pct: [1, 2, 3], dur: [5, 8, 10], cd: [90, 60, 60] }, function (v) { return 'MP \u4f4e\u65bc 30% \u6642\uff0c' + v.dur + ' \u79d2\u5167\u6bcf\u79d2\u56de\u5fa9\u6700\u5927 MP ' + v.pct + '%\uff08\u51b7\u537b ' + v.cd + ' \u79d2\uff09'; }],
    ['\u5973\u7687', { pct: [15, 35, 50] }, function (v) { return '\u559d\u6cbb\u7652\u85e5\u6c34\u6642\uff0c\u50ad\u5175\u5168\u968a\u4e5f\u56de\u540c\u6a23\u56de\u5fa9\u91cf\u7684 ' + v.pct + '%'; }],
    ['\u7687\u5e1d', { pct: [2, 5, 8] }, function (v) { return '\u50ad\u5175\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + v.pct + '%'; }],
    ['\u6559\u7687', { ch: [10, 25, 35], heal: [2, 5, 8] }, function (v) { return '\u4e2d\u7570\u5e38\u72c0\u614b\u6642 ' + v.ch + '% \u6a5f\u7387\u7acb\u523b\u89e3\u9664\uff0c\u4e26\u56de\u5fa9\u6700\u5927 HP ' + v.heal + '%'; }],
    ['\u6200\u4eba', { pct: [2, 5, 8] }, function (v) { return '\u6bcf 5 \u79d2\uff0c\u4f60\u548c\u50ad\u5175\u88e1 HP \u6bd4\u4f8b\u6700\u4f4e\u7684' + ((v.n || 1) > 1 ? ' ' + v.n + ' \u4f4d\u5404' : '\u90a3\u4f4d') + '\u56de\u5fa9\u6700\u5927 HP ' + v.pct + '%'; }],
    ['\u6230\u8eca', { per: [1, 2, 2], max: [5, 8, 10] }, function (v) { return '\u4e00\u822c\u653b\u64ca\u9023\u7e8c\u6253\u540c\u4e00\u500b\u76ee\u6a19\uff0c\u6bcf\u4e0b\u50b7\u5bb3 +' + v.per + '%\uff0c\u6700\u591a ' + v.max + ' \u5c64'; }],
    ['\u529b\u91cf', { pct: [10, 25, 40] }, function (v) { return '\u4e00\u822c\u653b\u64ca\u7206\u64ca\u6642\uff0c\u50b7\u5bb3\u518d +' + v.pct + '%'; }],
    ['\u96b1\u8005', { per: [0.3, 1, 1.5] }, function (v) { return '\u6bd4 16 \u4eba\u6bcf\u5c11 1 \u4eba\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +' + v.per + '%\uff08\u6700\u591a 15 \u4eba\u4efd\uff09'; }],
    ['\u547d\u904b\u4e4b\u8f2a', { dmg: [4, 9, 12], red: [4, 9, 12], reg: [0.7, 1.5, 2] }, function (v) { return '\u6bcf 30 \u79d2\u96a8\u6a5f\u5f97\u5230\u4e00\u7a2e\uff0c\u6301\u7e8c 30 \u79d2\uff1a\u9020\u6210\u50b7\u5bb3 +' + v.dmg + '%\uff0f\u53d7\u5230\u50b7\u5bb3 \u2212' + v.red + '%\uff0f\u6bcf\u79d2\u56de\u5fa9\u6700\u5927 HP ' + v.reg + '%'; }],
    ['\u6b63\u7fa9', { pct: [20, 50, 80] }, function (v) { return '\u53d7\u5230\u653b\u64ca\u6642\uff0c\u5c0d\u653b\u64ca\u8005\u53cd\u64ca\u9019\u6b21\u50b7\u5bb3\u7684 ' + v.pct + '%\uff08\u6bcf\u79d2\u6700\u591a\u4e00\u6b21\uff09'; }],
    ['\u540a\u4eba', { pct: [10, 25, 35] }, function (v) { return 'HP \u4f4e\u65bc ' + (v.th || 30) + '% \u6642\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + v.pct + '%'; }],
    ['\u6b7b\u795e', { pct: [5, 15, 20] }, function (v) { return '\u4e00\u822c\u602a\u7269 HP \u4f4e\u65bc ' + v.pct + '% \u6642\u76f4\u63a5\u65ac\u6bba\uff08\u982d\u76ee\u4e0d\u7b97\uff09'; }],
    ['\u7bc0\u5236', { pot: [5, 20, 30], cap: [3, 8, 12] }, function (v) { return '\u6cbb\u7652\u85e5\u6c34\u56de\u5fa9\u91cf +' + v.pot + '%\uff1b\u88dc\u6eff\u6ea2\u51fa\u7684\u90e8\u5206\u8b8a\u6210\u8b77\u76fe\uff08\u6700\u591a\u6700\u5927 HP ' + v.cap + '%\uff09'; }],
    ['\u60e1\u9b54', { leech: [0.5, 2, 3], cost: [0, 5, 3] }, function (v) { return '\u9020\u6210\u50b7\u5bb3\u7684 ' + v.leech + '% \u56de\u5fa9 HP' + (v.cost ? '\uff1b\u53d7\u5230\u7684\u50b7\u5bb3 +' + v.cost + '%' : ''); }],
    ['\u9ad8\u5854', { pct: [5, 20, 30] }, function (v) { return '\u982d\u76ee\u7684\u767e\u5206\u6bd4\u6a5f\u5236\u50b7\u5bb3\uff08\u738b\u767b\u5834\u885d\u64ca\u3001\u6642\u7a7a\u66b4\u8d70\u3001\u88c2\u75d5\u5d29\u584c\u7b49\uff09\u2212' + v.pct + '%'; }],
    ['\u661f\u661f', { hp: [15, 35, 50], cd: [15, 8, 5] }, function (v) { return '\u5012\u4e0b\u6642\u7acb\u523b\u4ee5\u6700\u5927 HP ' + v.hp + '% \u7ad9\u8d77\u4f86\uff08\u6bcf ' + v.cd + ' \u5206\u9418\u4e00\u6b21\uff09'; }],
    ['\u6708\u4eae', { er: [2, 8, 12], crit: [0, 1, 1] }, function (v) { return '\u8ff4\u907f +' + v.er + (v.crit ? '\uff1b\u8ff4\u907f\u6210\u529f\u5f8c\uff0c\u4e0b\u4e00\u6b21\u4e00\u822c\u653b\u64ca\u5fc5\u5b9a\u7206\u64ca' : ''); }],
    ['\u592a\u967d', { pct: [0.5, 2, 3] }, function (v) { return '\u6253\u5012\u4e00\u822c\u602a\u7269\u6642\u56de\u5fa9\u6700\u5927 HP \u8207 MP \u5404 ' + v.pct + '%'; }],
    ['\u5be9\u5224', { pct: [4, 12, 18] }, function (v) { return '\u982d\u76ee HP \u4f4e\u65bc 50% \u5f8c\uff0c\u5c0d\u5b83\u7684\u50b7\u5bb3 +' + v.pct + '%'; }],
    ['\u4e16\u754c', { mult: [1.1, 1.3, 1.5] }, function (v) { return '\u5176\u4ed6\u9ede\u4eae\u7684\u5361\u7d66\u7684\u5049\u7279\u6548\u679c ×' + v.mult; }]
  ];
  
  var LIBV = [{ red: 100, cd: 20 }, { ch: 22 }, { pct: 4, dur: 12, cd: 45 }, { pct: 70 }, { pct: 12 }, { ch: 50, heal: 10 }, { pct: 8, n: 2 }, { per: 3, max: 12 },
    { pct: 60 }, { per: 2 }, { dmg: 16, red: 16, reg: 2.5 }, { pct: 120 }, { pct: 45, th: 35 }, { pct: 25 }, { pot: 40, cap: 18 }, { leech: 4, cost: 0 },
    { pct: 45 }, { hp: 70, cd: 4 }, { er: 18, crit: 1 }, { pct: 4 }, { pct: 25 }, { mult: 1.8 }];
  
  var ABV = [{ red: 100, cd: 25 }, { ch: 18 }, { pct: 3.5, dur: 11, cd: 50 }, { pct: 60 }, { pct: 10 }, { ch: 42, heal: 9 }, { pct: 10 }, { per: 2, max: 12 },
    { pct: 50 }, { per: 1.75 }, { dmg: 14, red: 14, reg: 2 }, { pct: 100 }, { pct: 40 }, { pct: 22 }, { pot: 35, cap: 15 }, { leech: 3.5, cost: 1 },
    { pct: 38 }, { hp: 60, cd: 5 }, { er: 15, crit: 1 }, { pct: 3.5 }, { pct: 21 }, { mult: 1.65 }];
  
  var ORIGIN = [
    [{ sec: [2, 3], cd: [180, 120] }, function (v) { return '\u53d7\u5230\u81f4\u547d\u50b7\u6642\u4ee5 1 HP \u7559\u4e0b\uff0c\u4e26\u7121\u6575 ' + v.sec + ' \u79d2\uff08\u51b7\u537b ' + v.cd + ' \u79d2\uff09'; }],
    [{ n: [5, 5], mult: [2, 2.5] }, function (v) { return '\u6bcf\u653e ' + v.n + ' \u6b21\u653b\u64ca\u9b54\u6cd5\uff0c\u4e0b\u4e00\u6b21\u653b\u64ca\u9b54\u6cd5\u50b7\u5bb3 ×' + v.mult; }],
    [{ pct: [15, 20] }, function (v) { return 'MP \u6d88\u8017 \u2212' + v.pct + '%'; }],
    [{ hp: [20, 30] }, function (v) { return '\u4f60\u8207\u50ad\u5175\u6bcf 5 \u79d2\u56de\u5fa9 HP ' + v.hp + ' \u9ede\uff08HP \u81ea\u7136\u6062\u5fa9 +' + v.hp + '\uff09'; }],
    [{ pct: [8, 12] }, function (v) { return '\u50ad\u5175\u9020\u6210\u7684\u50b7\u5bb3 +' + v.pct + '%'; }],
    [{ cd: [20, 15] }, function (v) { return '\u6bcf ' + v.cd + ' \u79d2\u66ff\u4f60\u8207\u50ad\u5175\u5404\u89e3\u9664\u4e00\u500b\u7570\u5e38\u72c0\u614b'; }],
    [{ cd: [300, 200] }, function (v) { return '\u4f60\u8981\u5012\u4e0b\u6642\uff0cHP \u6700\u9ad8\u7684\u4e00\u540d\u50ad\u5175\u66ff\u4f60\u5012\u4e0b\uff0c\u4f60\u7559\u4e0b 30% HP\uff08\u51b7\u537b ' + v.cd + ' \u79d2\uff09'; }],
    [{ pct: [10, 15] }, function (v) { return '\u79fb\u52d5\u4e2d\u9020\u6210\u7684\u50b7\u5bb3 +' + v.pct + '%'; }],
    [{ pct: [8, 12] }, function (v) { return '\u4e00\u822c\u653b\u64ca\u50b7\u5bb3 +' + v.pct + '%'; }],
    [{ pct: [10, 15] }, function (v) { return '\u968a\u4f0d 4 \u4eba\u4ee5\u4e0b\u6642\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +' + v.pct + '%'; }],
    [{ ch: [10, 15] }, function (v) { return '\u7206\u64ca\u6642 ' + v.ch + '% \u6a5f\u7387\u8b93\u6240\u6709\u6280\u80fd\u51b7\u537b \u22121 \u79d2'; }],
    [{ pct: [10, 15] }, function (v) { return '\u53d7\u5230\u982d\u76ee\u50b7\u5bb3\u7684 ' + v.pct + '% \u53cd\u5f48\u7d66\u90a3\u96bb\u982d\u76ee'; }],
    [{ pct: [40, 60] }, function (v) { return '\u88ab\u6688\u7729\u3001\u51b0\u51cd\u3001\u9ebb\u75fa\u5f8c\uff0c\u4e0b\u4e00\u6b21\u653b\u64ca\u50b7\u5bb3 +' + v.pct + '%'; }],
    [{ ch: [3, 5] }, function (v) { return '\u6253\u5012\u602a\u7269\u6642 ' + v.ch + '% \u6a5f\u7387\u5f97\u5230\u300c\u6b7b\u795e\u4e4b\u942e\u300d\uff1a5 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 +20%'; }],
    [{ pot: [20, 30] }, function (v) { return '\u6cbb\u7652\u85e5\u6c34\u56de\u5fa9\u91cf +' + v.pot + '%'; }],
    [{ pct: [12, 18] }, function (v) { return '\u5c0d HP \u9ad8\u65bc 80% \u7684\u76ee\u6a19\u50b7\u5bb3 +' + v.pct + '%'; }],
    [{ pct: [30, 45] }, function (v) { return '\u5c0d\u72c2\u66b4\u4e2d\u7684\u982d\u76ee\u50b7\u5bb3 +' + v.pct + '%'; }],
    [{ hp: [30, 40] }, function (v) { return '\u6bcf 5 \u5206\u9418\u4e00\u6b21\uff1a\u5012\u4e0b\u6642\u6539\u6210\u7559\u4e0b ' + v.hp + '% HP\uff08\u4e0d\u7b97\u5012\u4e0b\u6b21\u6578\uff09'; }],
    [{ er: [10, 15], hit: [10, 15] }, function (v) { return '\u591c\u665a\uff08\u53f0\u7063\u6642\u9593 18:00\uff5e06:00\uff09\u8ff4\u907f +' + v.er + '\u3001\u547d\u4e2d +' + v.hit; }],
    [{ pct: [8, 12] }, function (v) { return '\u767d\u5929\uff08\u53f0\u7063\u6642\u9593 06:00\uff5e18:00\uff09\u9020\u6210\u7684\u50b7\u5bb3 +' + v.pct + '%'; }],
    [{ pct: [15, 22] }, function (v) { return '\u982d\u76ee HP \u4f4e\u65bc 30% \u6642\uff0c\u5c0d\u5b83\u7684\u50b7\u5bb3 +' + v.pct + '%'; }],
    [{ mult: [1.3, 1.5] }, function (v) { return '\u5176\u4ed6\u9ede\u4eae\u7684\u5361\u7d66\u7684\u5049\u7279\u6548\u679c ×' + v.mult; }]
  ];
  var originVal = function (i, st) { var o = {}, V = ORIGIN[i][0]; Object.keys(V).forEach(function (k) { o[k] = V[k][st >= 6 ? 1 : 0]; }); return o; };
  var K = {}; ['fool', 'magician', 'priestess', 'empress', 'emperor', 'hierophant', 'lovers', 'chariot', 'strength', 'hermit', 'wheel', 'justice', 'hanged', 'death', 'temperance', 'devil', 'tower', 'star', 'moon', 'sun', 'judgement', 'world'].forEach(function (k, i) { K[k] = i; });
  var SET = [
    { n: '22 \u5f35\u5168\u90e8\u9ede\u4eae', txt: '\u6700\u5927 HP +5%\u3001\u4e94\u5c6c\u6027\u6297\u6027 +10', fx: { mhpPct: 5, res: 10 } },
    { n: '22 \u5f35\u5168\u90e8\u6258\u7279\u4ee5\u4e0a', txt: '\u9020\u6210\u7684\u50b7\u5bb3 +5%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22125%', fx: { dmg: 5, taken: 5 } },
    { n: '22 \u5f35\u5168\u90e8\u99ac\u8cfd', txt: '\u9020\u6210\u7684\u50b7\u5bb3 +10%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u221210%\uff1b\u5f97\u5230\u7a31\u865f\u300c\u5360\u661f\u8005\u300d', fx: { dmg: 10, taken: 10 } },
    { n: '22 \u5f35\u5168\u90e8\u6df5\u6e90', txt: '\u518d\u5f97\u5230\u4e00\u6b21\u300c\u5168\u90e8\u6258\u7279\u300d\u7684\u52a0\u6210\uff1a\u9020\u6210\u7684\u50b7\u5bb3 +5%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22125%', fx: { dmg: 5, taken: 5 } },
    { n: '22 \u5f35\u5168\u90e8\u8d77\u6e90', txt: '\u518d\u5f97\u5230\u4e00\u6b21\u300c\u5168\u90e8\u99ac\u8cfd\u300d\u7684\u52a0\u6210\uff1a\u9020\u6210\u7684\u50b7\u5bb3 +10%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u221210%', fx: { dmg: 10, taken: 10 } },
    { n: '22 \u5f35\u5168\u90e8\u5275\u4e16', txt: '\u5f97\u5230\u7a31\u865f\u300c\u5275\u4e16\u5360\u661f\u8005\u300d', fx: {} },
    { n: '22 \u5f35\u5168\u90e8\u89e3\u653e\u6df5\u6e90', txt: '\u9020\u6210\u7684\u50b7\u5bb3 +5%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22125%', fx: { dmg: 5, taken: 5 } }
  ];
  var AURA = [null, null, { res: 15, abn: 0 }, { res: 25, abn: 15 }, { res: 35, abn: 20, dur: 15 }, { res: 15, abn: 0 }, { res: 25, abn: 15 }];   
  
  var AURA_LIB = { res: 50, abn: 25, dur: 20, weight: 2000 };
  var STD = {"95":{"royal":[3777,147,255,-189,97,70,25],"knight":[6385,130,219,-223,123,50,33],"elf":[3627,122,296,-189,115,50,50],"mage":[4317,132,387,-253,107,50,30],"dark":[3566,122,356,-225,107,50,63],"dragon":[5458,130,309,-218,122,83,33],"illusion":[3407,132,387,-256,124,70,50],"warrior":[6026,124,176,-185,112,75,33]},"80":{"royal":[2451,131,189,-162,67,70,25],"knight":[4235,116,154,-191,89,50,33],"elf":[2321,109,216,-159,86,50,50],"mage":[2658,118,280,-216,73,50,30],"dark":[2316,109,264,-193,78,50,63],"dragon":[3505,116,231,-187,88,83,33],"illusion":[2182,118,323,-219,90,70,50],"warrior":[4099,111,123,-158,81,75,33]},"65":{"royal":[2081,71,124,-107,48,70,25],"knight":[3382,73,80,-130,66,50,33],"elf":[1846,67,141,-101,69,50,50],"mage":[2163,71,182,-150,43,50,30],"dark":[2020,67,189,-135,55,50,63],"dragon":[2615,73,153,-126,65,83,33],"illusion":[1799,71,225,-153,60,70,50],"warrior":[3357,71,70,-103,62,75,33]},
    "75":{"royal":[2081,121,139,-149,52,70,25],"knight":[3382,104,98,-175,71,50,33],"elf":[1846,97,156,-143,74,50,50],"mage":[2163,102,200,-195,49,50,30],"dark":[2020,97,204,-177,60,50,63],"dragon":[2615,104,171,-171,70,83,33],"illusion":[1799,102,243,-198,66,70,50],"warrior":[3357,101,85,-145,66,75,33]}};
  var STD_N = ['\u6700\u5927 HP', '\u50b7\u5bb3\u6e1b\u514d', '\u9b54\u9632', '\u9632\u79a6', '\u8ff4\u907f', '\u984d\u5916\u50b7\u5bb3', '\u984d\u5916\u547d\u4e2d'];
  var idOf = function (i) { return 'afk_mio_' + (i < 10 ? '0' : '') + i; };
  var idxOf = function (id) { var m = /^afk_mio_(\d\d)$/.exec(id || ''); return m ? Number(m[1]) : -1; };
  var rawVal = function (i, st, lib) { var o = {}, V = CARDS[i][1]; Object.keys(V).forEach(function (k) { o[k] = V[k][Math.max(1, Math.min(3, st)) - 1]; }); if (lib && LIBV[i]) Object.assign(o, LIBV[i]); else if (st >= 4 && ABV[i]) Object.assign(o, ABV[i]); return o; };
  var descOf = function (i, st, lib) { return st >= 5 ? ORIGIN[i][1](originVal(i, st)) : CARDS[i][2](rawVal(i, st, lib)); };
  var auraTxt = function (st, lib) { var a = lib ? AURA_LIB : AURA[st]; return a ? '\u4e94\u5c6c\u6027\u6297\u6027 +' + a.res + (a.abn ? '\u3001\u7570\u5e38\u72c0\u614b\u62b5\u6297 +' + a.abn + '%' : '') + (a.dur ? '\u3001\u53d7\u5230\u7684\u7570\u5e38\u72c0\u614b\u6301\u7e8c\u6642\u9593 \u2212' + a.dur + '%' : '') + (a.weight ? '\u3001\u8ca0\u91cd\u4e0a\u9650 +' + a.weight.toLocaleString() : '') + (a.ero ? '\uff1b\u6b21\u5143\u88c2\u7e2b\u7684\u5730\u5716\u4fb5\u8755\u6263 AC\u3001\u6297\u6027\u6700\u591a\u6263\u5230 \u2212' + a.ero : '') : ''; };
  var stdKeyC = function (c) { return c.eqLib ? '95' : stdKey(c.eqSt); };
  var auraC = function (c) {   
    var a = c.eqLib ? AURA_LIB : AURA[c.eqSt], k = 1; try { k = W.__afkMioAuraMult ? Number(W.__afkMioAuraMult()) || 1 : 1; } catch (e) {}
    if (!a || k === 1) return a; var o = {}; Object.keys(a).forEach(function (x) { o[x] = (typeof a[x] === 'number' && x !== 'ero') ? Math.round(a[x] * k) : a[x]; }); return o;
  };
  var stdKey = function (st) { return st >= 4 ? '80' : st >= 3 ? '75' : st >= 2 ? '65' : null; };
  var stdName = function (st) { return st >= 4 ? STAGE[Math.min(st, 4)] : st >= 3 ? '\u99ac\u8cfd' : '\u6258\u7279'; };
  
  var DIM = [
    [[30, 40, 50], [120, 90, 60], function (v, c) { return '\u88ab\u300c\u88c1\u6c7a\u4e4b\u5149\u300d\u6253\u5230\u5269 1 HP \u6642\uff0c\u7acb\u523b\u56de\u5fa9\u6700\u5927 HP ' + v + '%\uff08\u6bcf ' + c + ' \u79d2\u4e00\u6b21\uff09'; }],
    [[8, 12, 16], null, function (v) { return '\u653b\u64ca\u9b54\u6cd5\u7121\u8996\u76ee\u6a19\u9b54\u9632 ' + v + '%'; }],
    [[0.3, 0.5, 0.8], null, function (v) { return '\u5730\u5716\u4fb5\u8755\u6bcf\u79d2\u6263\u8840\u6642\uff0c\u540c\u6642\u56de\u5fa9\u6700\u5927 MP ' + v + '%'; }],
    [[10, 15, 20], null, function (v) { return '\u4f60\u8207\u50ad\u5175\u53d7\u5230\u7684\u6cbb\u7642 +' + v + '%'; }],
    [[20, 30, 40], null, function (v) { return '\u50ad\u5175\u53d7\u5230\u7684\u5730\u5716\u4fb5\u8755\u6263\u8840 \u2212' + v + '%'; }],
    [[60, 45, 30], null, function (v) { return '\u5149\u8755\u6bcf ' + v + ' \u79d2\u81ea\u52d5\u5c11 1 \u5c64\uff08\u4f60\u8207\u50ad\u5175\uff09'; }],
    [[4, 6, 8], null, function (v) { return '\u6bcf 5 \u79d2\uff0c\u5168\u968a HP \u6bd4\u4f8b\u6700\u4f4e\u7684\u5169\u4f4d\u5404\u56de\u5fa9\u6700\u5927 HP ' + v + '%'; }],
    [[1500, 2500, 4000], null, function (v) { return '\u6b21\u5143\u88c2\u7e2b\u7684\u8ca0\u91cd\u6e1b\u5c11\uff0c\u62b5\u92b7 ' + v.toLocaleString(); }],
    [[6, 10, 15], null, function (v) { return '\u5c0d\u982d\u76ee\u7684\u4e00\u822c\u653b\u64ca\u50b7\u5bb3 +' + v + '%'; }],
    [[0.3, 0.5, 0.8], null, function (v) { return '\u6bd4 16 \u4eba\u6bcf\u5c11 1 \u4eba\uff0c\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + v + '%\uff08\u6700\u591a 15 \u4eba\u4efd\uff09'; }],
    [[10, 15, 20], null, function (v) { return '\u6bcf 30 \u79d2\u96a8\u6a5f\u4e00\u7a2e\uff0c\u6301\u7e8c ' + v + ' \u79d2\uff1a\u5730\u5716\u4fb5\u8755\u66ab\u505c\uff0f\u5149\u8755\u7acb\u523b \u22122 \u5c64\uff0f\u9020\u6210\u7684\u50b7\u5bb3 +15%'; }],
    [[0.1, 0.2, 0.3], null, function (v) { return '\u982d\u76ee\u5c0d\u4f60\u7528\u767e\u5206\u6bd4\u6a5f\u5236\u50b7\u5bb3\u6642\uff0c\u53cd\u64ca\u982d\u76ee\u6700\u5927 HP ' + v + '%\uff08\u6bcf 30 \u79d2\u4e00\u6b21\uff09'; }],
    [[20, 30, 40], null, function (v) { return 'HP \u4f4e\u65bc 40% \u6642\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + v + '%'; }],
    [[10, 15, 20], null, function (v) { return '\u4e00\u822c\u602a\u7269 HP \u4f4e\u65bc ' + v + '% \u6642\u76f4\u63a5\u65ac\u6bba'; }],
    [[15, 20, 25], null, function (v) { return '\u88dc\u8840\u6ea2\u51fa\u8b8a\u6210\u8b77\u76fe\u7684\u4e0a\u9650\u63d0\u9ad8\u5230\u6700\u5927 HP ' + v + '%\uff1b\u5730\u5716\u4fb5\u8755\u6263\u8840\u5148\u6263\u8b77\u76fe'; }],
    [[1, 1.5, 2], null, function (v) { return '\u9020\u6210\u50b7\u5bb3\u7684 ' + v + '% \u56de\u5fa9 HP\uff0c\u4e0d\u53d7\u5149\u8755\u7684\u6cbb\u7642\u6e1b\u5c11\u5f71\u97ff'; }],
    [[40, 50, 60], null, function (v) { return '\u982d\u76ee\u7684\u767e\u5206\u6bd4\u6a5f\u5236\u50b7\u5bb3 \u2212' + v + '%\uff08\u88c1\u6c7a\u4e4b\u5149\u9664\u5916\uff09'; }],
    [[50, 60, 70], [5, 4, 3], function (v, c) { return '\u5012\u4e0b\u6642\u4ee5\u6700\u5927 HP ' + v + '% \u7ad9\u8d77\u4f86\uff0c\u4e26\u6e05\u6389 5 \u5c64\u5149\u8755\uff08\u6bcf ' + c + ' \u5206\u9418\u4e00\u6b21\uff09'; }],
    [[14, 17, 20], null, function (v) { return '\u8ff4\u907f +' + v + '\uff1b\u8ff4\u907f\u6210\u529f\u5f8c\uff0c\u4e0b\u4e00\u6b21\u4e00\u822c\u653b\u64ca\u5fc5\u5b9a\u7206\u64ca'; }],
    [[2, 3, 5], null, function (v) { return '\u6253\u5012\u602a\u7269\u6642\uff0c\u88ab\u4fb5\u8755\u6389\u7684 AC \u8207\u56db\u5c6c\u6027\u6297\u6027\u5404\u6062\u5fa9 ' + v + ' \u9ede'; }],
    [[10, 15, 20], [5, 8, 10], function (v, c) { return '\u5c0d\u982d\u76ee\u7684\u50b7\u5bb3 +' + v + '%\uff0c\u982d\u76ee HP \u4f4e\u65bc 50% \u5f8c\u518d +' + c + '%'; }],
    [[1.7, 1.9, 2.2], null, function (v) { return '\u5176\u4ed6\u9ede\u4eae\u7684\u5361\u7d66\u7684\u5049\u7279\u6548\u679c ×' + v; }]
  ];
  var dimDesc = function (i, st) { var x = DIM[i], k = Math.max(4, Math.min(6, st)) - 4; return x ? x[2](x[0][k], x[1] ? x[1][k] : null) : ''; };

  
  if (!DB.items[SHARD]) DB.items[SHARD] = { n: '\u5bc6\u5967\u788e\u7247', type: 'etc', eff: 'afk_mio', req: 'all', p: 0, gachaWeight: 0, noJunk: true, noSell: true, c: 'text-fuchsia-300',
    img: 'assets/icons/items/afk_mio_shard.png', d: '\u5f9e\u5e2d\u7433\u5922\u57df\u93e1\u7684\u5922\u88e1\u525d\u843d\u7684\u5854\u7f85\u724c\u788e\u7247\u300210 \u500b\u9ede\u4eae\u4e00\u5f35\u5bc6\u5967\u4e4b\u5361\uff0c20 \u500b\u5347\u5230\u6258\u7279\uff0c30 \u500b\u5347\u5230\u99ac\u8cfd\u3002\u4f7f\u7528\u5f8c\u6253\u958b\u5bc6\u5967\u4e4b\u5361\u3002' };
  if (!DB.items[DIM_CARD]) DB.items[DIM_CARD] = { n: '\u6b21\u5143\u5bc6\u5967\u5361', type: 'etc', req: 'all', p: 0, gachaWeight: 0, noJunk: true, noSell: true, c: 'text-cyan-300',
    img: 'assets/icons/items/afk_mio_shard.png', d: '\u6b21\u5143\u88c2\u7e2b\u7684\u5149\u88e1\u6d6e\u51fa\u7684\u724c\u3002\u5bc6\u5967\u4e4b\u5361\u5f9e\u6df5\u6e90\u5347\u5230\u8d77\u6e90\u8981 100 \u5f35\u3001\u5f9e\u8d77\u6e90\u5347\u5230\u5275\u4e16\u8981 500 \u5f35\u3002\u6b21\u5143\u88c2\u7e2b\u958b\u653e\u5f8c\u6389\u843d\u3002' };
  CARDS.forEach(function (c, i) {
    var id = idOf(i), d = DB.items[id] || (DB.items[id] = {});
    Object.assign(d, { n: '\u5bc6\u5967\u4e4b\u5361\u30fb' + ROMAN[i] + ' ' + c[0], type: 'acc', slot: 'mio', req: 'all', safe: 0, p: 0, gachaWeight: 0, noEnhance: true, noTrade: true, noSell: true, noJunk: true,
      c: 'text-fuchsia-300', img: 'assets/icons/items/' + id + '.png', afkMio: i,
      d: '\u53ea\u80fd\u88dd\u4e00\u5f35\u3002\u5049\u7279\uff1a' + descOf(i, 1) + '\u3002\u6258\u7279\uff1a' + descOf(i, 2) + '\uff1b' + auraTxt(2) + '\u3002\u99ac\u8cfd\uff1a' + descOf(i, 3) + '\uff1b' + auraTxt(3) + '\u3002'
        + '\u6df5\u6e90\uff1a' + descOf(i, 4) + '\uff1b' + auraTxt(4) + '\u3002\u8d77\u6e90\uff1a' + descOf(i, 5) + '\uff1b' + auraTxt(5) + '\u3002\u5275\u4e16\uff1a' + descOf(i, 6) + '\uff1b' + auraTxt(6) + '\u3002\u6c92\u88dd\u8457\u7684\u9ede\u4eae\u5361\u53ea\u7d66\u5049\u7279\u3002' });
    try { if (typeof ITEM_WEIGHTS !== 'undefined' && ITEM_WEIGHTS[d.n] == null) ITEM_WEIGHTS[d.n] = 0; } catch (e) {}
  });
  try { if (typeof WEIGHT_COUNT_SLOTS !== 'undefined' && WEIGHT_COUNT_SLOTS.indexOf('mio') < 0) WEIGHT_COUNT_SLOTS.push('mio'); } catch (e) {}
  W.__afkMioSlotOn = function (p) { return on(p) && (!T || T.enabled('mio')); };

  
  var store = function (p) { p.afkMio = p.afkMio || { cards: {} }; p.afkMio.cards = p.afkMio.cards || {}; return p.afkMio; };
  var stageOf = function (p, i) { var c = store(p).cards; if (W.__afkTpCards) c = W.__afkTpCards(p, c); return Number(c[i]) || 0; };   
  var libOf = function (p, i) { var s = store(p); return !!(s.lib && s.lib[i]) && stageOf(p, i) >= 4; };
  var st6lib = function (p, i) { var s = store(p); return stageOf(p, i) >= 6 ? (Number((s.olib || {})[i]) || 0) : 0; };   
  var count = function (id) { var p = P(); return p ? (p.inv || []).reduce(function (s, it) { return s + (it && it.id === id && !it.lock ? Math.max(1, Number(it.cnt) || 1) : 0); }, 0) : 0; };
  var take = function (id, n) {
    var p = P(); if (count(id) < n) return false;
    for (var j = p.inv.length - 1; j >= 0 && n > 0; j--) { var it = p.inv[j]; if (!it || it.id !== id || it.lock) continue; var q = Math.min(n, it.cnt || 1); it.cnt = (it.cnt || 1) - q; n -= q; if (it.cnt <= 0) p.inv.splice(j, 1); }
    return true;
  };
  var equippedIdx = function (p) { var e = p && p.eq && p.eq.mio; return e ? idxOf(e.id) : -1; };
  
  var compute = function (p) {
    var o = { act: {}, lit: 0, th: 0, ma: 0, ab: 0, og: 0, cr: 0, lb: 0, eq: -1, eqSt: 0, eqLib: false, set: {} };
    if (!on(p)) return o;
    var s = store(p), eq = equippedIdx(p);
    o.eq = eq; o.eqSt = eq >= 0 ? stageOf(p, eq) : 0; o.eqLib = eq >= 0 && libOf(p, eq) && o.eqSt === 4;   
    o.origin = eq >= 0 && o.eqSt >= 5 ? { i: eq, st: o.eqSt, v: originVal(eq, o.eqSt) } : null;
    var wSt = stageOf(p, K.world), wMult = wSt > 0 ? (o.origin && eq === K.world ? o.origin.v.mult * (st6lib(p, eq) ? [1, 1.1, 1.2][st6lib(p, eq)] : 1) : rawVal(K.world, eq === K.world ? wSt : 1, eq === K.world && o.eqLib).mult) : 1;
    CARDS.forEach(function (c, i) {
      var st = stageOf(p, i); if (st <= 0) return;
      o.lit++; if (st >= 2) o.th++; if (st >= 3) o.ma++; if (st >= 4) o.ab++; if (st >= 5) o.og++; if (st >= 6) o.cr++; if (libOf(p, i)) o.lb++;
      if (i === eq && st >= 5) return;   
      var use = i === eq ? st : 1, v = rawVal(i, use, i === eq && o.eqLib);
      if (i !== eq && i !== K.world && wMult !== 1) Object.keys(v).forEach(function (k) { if (k !== 'cd' && k !== 'dur' && k !== 'max' && k !== 'crit') v[k] = Math.round(v[k] * wMult * 100) / 100; });
      o.act[i] = { st: use, lib: i === eq && o.eqLib, v: v };
    });
    var n = CARDS.length;
    [o.lit, o.th, o.ma, o.ab, o.og, o.cr, o.lb].forEach(function (c, k) { if (c >= n && SET[k]) Object.keys(SET[k].fx).forEach(function (f) { o.set[f] = (o.set[f] || 0) + SET[k].fx[f]; }); });
    o.title = o.cr >= n ? '\u5275\u4e16\u5360\u661f\u8005' : o.ma >= n ? '\u5360\u661f\u8005' : '';
    return o;
  };
  var cache = null;
  var tpV = function () { return W.__afkTpCacheV ? W.__afkTpCacheV() : 0; };
  var cur = function () { var p = P(), tv = tpV(); if (!cache || cache.p !== p || cache.tv !== tv) cache = { p: p, tv: tv, v: compute(p) }; return cache.v; };
  W.__afkMioRefresh = function () { cache = null; };
  var A = function (k) { var a = cur().act[K[k]]; return a ? a.v : null; };
  var refresh = function () { cache = null; try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {} };
  var fire = function (k, extra, detail) {
    var i = K[k]; if (!X) return;
    var img = (DB.items[idOf(i)] || {}).img;
    X.pop('mio' + i, img, CARDS[i][0] + (extra ? ' ' + extra : ''), '#f0abfc', detail || {owner:P(),verb:'\u5bc6\u5967\u89f8\u767c'});
    
    if (QUIET[k]) { var t = (typeof state !== 'undefined' && state && Number(state.ticks)) || 0; if (quietAt[k] != null && t >= quietAt[k] && t - quietAt[k] < 600) return; quietAt[k] = t; }
    X.note('mio' + i, '<span style="color:#f0abfc">\ud83c\udccf\u3010' + CARDS[i][0] + '\u3011</span>' + esc(descOf(i, (cur().act[i] || {}).st || 1)));
  };
  var QUIET = { empress: 1, temperance: 1 }, quietAt = {};

  
  var RES = ['resFire', 'resWater', 'resWind', 'resEarth', 'resNone'];
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      cache = null;
      
      try { CARDS.forEach(function (x, i) { var dd = DB.items[idOf(i)]; if (dd) dd.weightCap = 0; }); var p0 = P(); if (p0 && on(p0)) { var c0 = compute(p0), a0 = auraC(c0); if (a0 && a0.weight && c0.eq >= 0) DB.items[idOf(c0.eq)].weightCap = a0.weight; } } catch (e) {}
      var r = oRe.apply(this, arguments);
      try {
        var p = P(); if (p && p.d && on(p)) {
          var c = cur(), d = p.d, res = c.set.res || 0;
          var moon = A('moon'); if (moon) d.er = (Number(d.er) || 0) + moon.er;
          var aura = auraC(c); if (aura) res += aura.res;
          if (res) RES.forEach(function (k) { d[k] = (Number(d[k]) || 0) + res; });
          var std = c.eqSt >= 2 && !(W.__afkNoFloor && W.__afkNoFloor()) ? (STD[stdKeyC(c)] || {})[p.cls] : null;   
          if (std) {
            d.dr = Math.max(Number(d.dr) || 0, std[1]); d.mr = Math.max(Number(d.mr) || 0, std[2]); d.ac = Math.min(Number(d.ac) || 0, std[3]);
            d.er = Math.max(Number(d.er) || 0, std[4]); d.extraDmg = Math.max(Number(d.extraDmg) || 0, std[5]); d.extraHit = Math.max(Number(d.extraHit) || 0, std[6]);
          }
        }
        
        CARDS.forEach(function (x, i) { var dd = DB.items[idOf(i)]; if (dd) dd.abnormalResist = 0; });
        if (p && on(p)) { var cc = cur(), a2 = auraC(cc); if (a2 && a2.abn && cc.eq >= 0) DB.items[idOf(cc.eq)].abnormalResist = a2.abn; }
      } catch (e) { console.warn('[AFK-mio]', e); }
      return r;
    };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }
  var maxAdd = function (p) {
    if (!p || p !== P() || !on(p)) return;
    var c = compute(p);
    if (c.set.mhpPct) p.mhp = Math.floor((p.mhp || 0) * (1 + c.set.mhpPct / 100));
    var std = c.eqSt >= 2 && !(W.__afkNoFloor && W.__afkNoFloor()) ? (STD[stdKeyC(c)] || {})[p.cls] : null;
    if (std) p.mhp = Math.max(p.mhp || 0, std[0]);
  };
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(maxAdd);
  if (typeof W.playerEquipPotionBonusPct === 'function') {
    var oPot = W.playerEquipPotionBonusPct;
    W.playerEquipPotionBonusPct = function () { var v = oPot.apply(this, arguments); try { var t = A('temperance'); if (t) v += t.pot; } catch (e) {} return v; };
    try { (0, eval)('playerEquipPotionBonusPct = window.playerEquipPotionBonusPct'); } catch (e) {}
  }
  
  var prevIn = W.__afkIncomingMod;
  W.__afkIncomingMod = function (t, dmg) { var v = typeof prevIn === 'function' ? prevIn.apply(this, arguments) : dmg; try { var p = P(), tw = A('tower'); if (tw && t === p && v > 0) { v = v * (1 - tw.pct / 100); fire('tower',null,{owner:p,kind:'guard',targets:[t],verb:'\u6e1b\u50b7'}); } } catch (e) {} return v; };

  
  var wheel = { kind: -1, until: 0, next: 0 };
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob, kind) {
    var p = P(); if (!p || !on(p)) return 1;
    var c = cur(), m = 1;
    if (ent === p) {
      if (c.set.taken) m *= 1 - c.set.taken / 100;
      var hg = A('hanged'); if (hg && (p.hp || 0) < (p.mhp || 1) * (hg.th || 30) / 100) { m *= 1 - hg.pct / 100; fire('hanged'); }
      var dv = A('devil'); if (dv && dv.cost && c.eq === K.devil) m *= 1 + dv.cost / 100;
      var wh = A('wheel'); if (wh && wheel.kind === 1 && tk() < wheel.until) m *= 1 - wh.red / 100;
    } else if ((p.allies || []).indexOf(ent) >= 0) {
      var em = A('emperor'); if (em) m *= 1 - em.pct / 100;
    }
    return m;
  });

  var DEB = ['stun', 'freeze', 'stone', 'poison', 'burn', 'scald', 'bleed', 'sleep', 'silence', 'paralyze', 'magicseal', 'armorBreak', 'slowAtk', 'bind',
    'blind', 'weaken', 'disease', 'potionFrost', 'foulWater', 'slow', 'broken', 'confuse', 'panic', 'terror', 'fragile', 'curse', 'decay', 'mrhalf'], lastDeb = {};
  if (X) {
    var fool = { at: 0 }, just = { at: 0 }, star = { at: -1e9 }, chariot = { t: null, n: 0 }, pri = { until: 0, at: -1e9, next: 0 }, lov = { next: 0 };
    
    X.on('taken', function (ent, dmg, mob) {
      var p = P(); if (!p || ent !== p || !(dmg > 0) || !on(p)) return dmg;
      var f = A('fool');
      if (f && tk() >= fool.at) { fool.at = tk() + f.cd * 10; dmg = dmg * (1 - f.red / 100); fire('fool',null,{owner:p,kind:'guard',targets:[ent],verb:'\u6e1b\u50b7'}); }
      var j = A('justice');
      if (j && mob && !mob._dead && tk() >= just.at) { just.at = tk() + 10; if (X.hitMob(mob, dmg * j.pct / 100) > 0) fire('justice',null,{owner:p,kind:'strike',targets:[mob],verb:'\u53cd\u64ca'}); }
      return dmg;
    });
    
    X.on('dealt', function (actor, target, v, opt) {
      var p = P(); if (!p || actor !== p || !on(p)) return v;
      var c = cur(), m = 1;
      if (c.set.dmg) m *= 1 + c.set.dmg / 100;
      var mg = A('magician'); if (mg && opt.kind === 'magic' && rnd() < mg.ch / 100) { m *= 2; fire('magician',null,{owner:p,kind:'strike',targets:[target],verb:'\u9b54\u6cd5\u589e\u50b7'}); }
      var ch = A('chariot');
      if (ch && opt.packet) { if (chariot.t === target) chariot.n = Math.min(ch.max, chariot.n + 1); else { chariot.t = target; chariot.n = 0; } if (chariot.n > 0) m *= 1 + ch.per * chariot.n / 100; }
      var sg = A('strength'); if (sg && opt.packet && opt.packet.crit) { m *= 1 + sg.pct / 100; fire('strength',null,{owner:p,kind:'strike',targets:[target],verb:'\u7206\u64ca\u5f37\u5316'}); }
      var hm = A('hermit'); if (hm) m *= 1 + hm.per * Math.max(0, 16 - X.party()) / 100;
      var wh = A('wheel'); if (wh && wheel.kind === 0 && tk() < wheel.until) m *= 1 + wh.dmg / 100;
      var jg = A('judgement'); if (jg && target.boss && target.hp > 0 && target.curHp < target.hp * 0.5) m *= 1 + jg.pct / 100;
      v = v * m;
      var dt = A('death'); if (dt && !target.boss && target.hp > 0 && (target.curHp - v) > 0 && (target.curHp - v) < target.hp * dt.pct / 100) { v = Math.max(v, target.curHp); fire('death'); }
      var dv = A('devil'); if (dv) { var heal = Math.floor(Math.min(v, Math.max(0, target.curHp)) * dv.leech / 100); if (heal > 0) p.hp = Math.min(p.mhp || p.hp, p.hp + heal); }
      return v;
    });
    
    X.on('tick', function () {
      var p = P(); if (!p || !on(p) || p.dead) return;
      
      var au = auraC(cur()), stt = p.statuses;
      if (riftOpen()) { var sx = store(p); if (!sx.riftSeen) sx.riftSeen = 1; }   
      if (au && au.dur && stt) { DEB.forEach(function (k) { var v = Number(stt[k]) || 0, pv = Number(lastDeb[k]) || 0; if (v > 0 && v > pv) { v = Math.max(pv, Math.max(1, Math.round(v * (1 - au.dur / 100)))); stt[k] = v; } lastDeb[k] = v; }); }
      else lastDeb = {};
      var t = tk();
      var pr = A('priestess');
      if (pr) {
        if (t >= pri.at && (p.mp || 0) < (p.mmp || 1) * 0.3 && X.inCombat()) { pri.at = t + pr.cd * 10; pri.until = t + pr.dur * 10; pri.next = t; fire('priestess'); }
        if (t < pri.until && t >= pri.next) { pri.next = t + 10; p.mp = Math.min(p.mmp || p.mp, (p.mp || 0) + Math.floor((p.mmp || 0) * pr.pct / 100)); }
      }
      var lv = A('lovers');
      if (lv && t >= lov.next && X.inCombat()) {
        lov.next = t + 50;
        var ents = [p].concat(GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed; })).map(function (e) { return { e: e, r: (e === p ? p.hp : e.curHp) / (e.mhp || 1) }; })
          .filter(function (x) { return x.r < 1; }).sort(function (a, b) { return a.r - b.r; }).slice(0, Math.max(1, lv.n || 1));
        ents.forEach(function (x) { var best = x.e, amt = Math.floor((best.mhp || 0) * lv.pct / 100); if (best === p) p.hp = Math.min(p.mhp, p.hp + amt); else best.curHp = Math.min(best.mhp, best.curHp + amt); });
        if (ents.length) fire('lovers',null,{owner:p,kind:'heal',targets:ents.map(function(x){return x.e;}),verb:'\u6cbb\u7642'});
      }
      var wh = A('wheel');
      if (wh && X.inCombat()) {
        if (t >= wheel.next) { wheel.next = t + 300; wheel.until = t + 300; wheel.kind = Math.floor(rnd() * 3) % 3; fire('wheel', ['\u50b7\u5bb3', '\u6e1b\u50b7', '\u56de\u5fa9'][wheel.kind]); }
        if (wheel.kind === 2 && t < wheel.until && t % 10 === 0) p.hp = Math.min(p.mhp, p.hp + Math.floor(p.mhp * wh.reg / 100));
      }
    });
    
    X.on('kill', function (m) {
      var p = P(), s = A('sun'); if (!p || !s || m.boss || !on(p)) return;
      p.hp = Math.min(p.mhp, p.hp + Math.floor(p.mhp * s.pct / 100)); p.mp = Math.min(p.mmp, p.mp + Math.floor(p.mmp * s.pct / 100)); fire('sun');
    });
    
    X.on('evade', function () { var p = P(), mo = A('moon'); if (p && mo && mo.crit && on(p)) { p._darkEvadeCrit = true; fire('moon'); } });
    
    X.on('death', function () {
      var p = P(), s = A('star'); if (!p || !s || !on(p)) return false;
      if (tk() - star.at < s.cd * 600) return false;
      star.at = tk(); p.hp = Math.max(1, Math.floor(p.mhp * s.hp / 100)); fire('star'); return true;
    });
    
    X.on('potion', function (d, est, hp0) {
      var p = P(); if (!p || !on(p)) return;
      var e = A('empress');
      if (e) { var a = Math.floor(est * e.pct / 100); GiranPartyView.combatAllies(p).forEach(function (x) { if (x && !x._downed && x.curHp > 0) x.curHp = Math.min(x.mhp, x.curHp + a); }); fire('empress'); }
      var tp = A('temperance');
      if (tp) { var over = est - Math.max(0, (p.mhp || 0) - hp0); if (over > 0) { X.shield.add(over, Math.floor(p.mhp * tp.cap / 100)); fire('temperance'); } }
    });
    
    X.on('resist', function () {
      var p = P(), h = A('hierophant'); if (!p || !h || !on(p)) return false;
      if (rnd() < h.ch / 100) { p.hp = Math.min(p.mhp, p.hp + Math.floor(p.mhp * h.heal / 100)); fire('hierophant'); return true; }
      return false;
    });
  }

  
  var dream = function () { var p = P(); if (!p || p.classicMode) return false; try { if (W.__afkDreamHell && W.__afkDreamHell.on) return !!W.__afkDreamHell.on(); } catch (e) {} return !!(p.sherineDream && p.sherineMad); };
  if (X) X.on('kill', function (m) {
    if (m._afkMioRoll || !dream() || m._train) return; m._afkMioRoll = true;
    var rate = (m.boss ? RATE.boss : RATE.mob) * X.party();
    if (rnd() < rate) { gainItem(SHARD, 1, true, true); sys('<span class="font-bold" style="color:#f0abfc">\ud83c\udccf ' + esc(m.n) + ' \u7684\u5922\u88e1\u525d\u843d\u4e86\u4e00\u7247\u300c\u5bc6\u5967\u788e\u7247\u300d\u3002</span>'); }
  });

  
  var openCard = function () {
    var p = P(); if (!on(p)) return -1;
    var s = store(p), pool = []; CARDS.forEach(function (c, i) { if (!(Number(s.cards[i]) > 0)) pool.push(i); });
    if (!pool.length) { sys('<span class="text-amber-300">22 \u5f35\u5bc6\u5967\u4e4b\u5361\u5df2\u7d93\u5168\u90e8\u9ede\u4eae\u4e86\u3002</span>'); return -1; }
    if (!take(SHARD, COST[0])) { sys('<span class="text-amber-300">\u5bc6\u5967\u788e\u7247\u4e0d\u5920\uff08\u8981 ' + COST[0] + ' \u500b\uff09\u3002</span>'); return -1; }
    var i = pool[Math.floor(rnd() * pool.length) % pool.length];
    s.cards[i] = 1; gainItem(idOf(i), 1, true, true);
    sys('<span class="font-bold" style="color:#f0abfc">\ud83c\udccf \u788e\u7247\u62fc\u56de\u4e86\u4e00\u5f35\u724c\u2014\u2014\u5bc6\u5967\u4e4b\u5361\u300c' + ROMAN[i] + ' ' + CARDS[i][0] + '\u300d\uff08\u5049\u7279\uff09\u4eae\u4e86\u8d77\u4f86\u3002</span>');
    refresh(); try { saveGame(); } catch (e) {}
    return i;
  };
  var needOf = function (st) {   
    var p = P(), list = [];
    if (st < 3) return { list: [{ id: SHARD, n: COST[st], have: count(SHARD), name: '\u5bc6\u5967\u788e\u7247' }], dia: 0, gold: 0, fee: true };
    var c = UP_COST[st + 1]; if (!c) return null;
    if (c.shard) list.push({ id: SHARD, n: c.shard, have: count(SHARD), name: '\u5bc6\u5967\u788e\u7247' });
    if (c.dim) list.push({ id: DIM_CARD, n: c.dim, have: count(DIM_CARD), name: '\u6b21\u5143\u5bc6\u5967\u5361' });
    if (c.blood) list.push({ id: BLOOD, n: c.blood, have: count(BLOOD), name: '\u8840\u9f8d\u947d' });
    return { list: list, dia: c.dia || 0, gold: c.gold || 0, fee: false };
  };
  var missOf = function (st) {
    var p = P(), nd = needOf(st); if (!nd) return '\u5df2\u7d93\u662f\u6700\u9ad8\u968e\u6bb5\u4e86\u3002';
    var m = nd.list.filter(function (x) { return x.have < x.n; }).map(function (x) { return x.name + '\u9084\u5dee ' + (x.n - x.have).toLocaleString(); });
    var DC = window.__afkDiaCost;
    if (nd.fee) { var fm = DC ? DC.check(DC.COST.mioUp) : null; if (fm) m.push(fm); }
    else {
      var hd = DC ? DC.have().dia : 0, hg = Math.floor(Number(p.gold) || 0);
      if (nd.dia && hd < nd.dia) m.push('\u9f8d\u4e4b\u947d\u77f3\u9084\u5dee ' + (nd.dia - hd).toLocaleString());
      if (nd.gold && hg < nd.gold) m.push('\u91d1\u5e63\u9084\u5dee ' + (nd.gold - hg).toLocaleString());
    }
    return m.join('\uff1b');
  };
  var upgrade = function (i) {
    var p = P(); if (!on(p) || !CARDS[i]) return false;
    var st = stageOf(p, i); if (st <= 0 || st >= maxStage()) { if (st >= 4 && st < 6) sys('<span class="text-amber-300">\u8d77\u6e90\u3001\u5275\u4e16\u8981\u7b49\u6b21\u5143\u88c2\u7e2b\u958b\u653e\u3002</span>'); return false; }
    var miss = missOf(st);
    if (miss) { sys('<span class="text-amber-300">\u5347\u7d1a\u5bc6\u5967\u4e4b\u5361\u300c' + CARDS[i][0] + '\u300d\u5230' + STAGE[st + 1] + '\uff1a' + miss + '\u3002</span>'); return false; }
    var nd = needOf(st), DC = window.__afkDiaCost;
    if (window.__afkCraftLock && window.__afkCraftLock.stop(nd.list)) return false;   
    nd.list.forEach(function (x) { take(x.id, x.n); });
    if (nd.fee) { if (DC) DC.pay(DC.COST.mioUp); }
    else {
      if (nd.dia) { try { W.pandoraAdjustSharedDiamonds(-nd.dia); } catch (e) {} }
      if (nd.gold) p.gold = (Number(p.gold) || 0) - nd.gold;
    }
    store(p).cards[i] = st + 1;
    if (st + 1 >= 6) { try { if (W.__afkAcStampMio) W.__afkAcStampMio(p, i); } catch (e) {} }   
    sys('<span class="font-bold" style="color:' + STAGE_C[st + 1] + '">\ud83c\udccf \u5bc6\u5967\u4e4b\u5361\u300c' + ROMAN[i] + ' ' + CARDS[i][0] + '\u300d\u5347\u5230' + STAGE[st + 1] + '\u3002</span>');
    refresh(); try { saveGame(); } catch (e) {}
    return true;
  };
  
  var libNeed = function () {
    var p = P(), DC = window.__afkDiaCost;
    return [
      { k: 'shard', id: SHARD, name: '\u5bc6\u5967\u788e\u7247', n: LIB_COST.shard, have: count(SHARD) },
      { k: 'dream', id: DREAM_X, name: '\u5922\u8277\u7d50\u6676', n: LIB_COST.dream, have: count(DREAM_X) },
      { k: 'sherine', id: SHER_X, name: '\u5e2d\u7433\u7d50\u6676', n: LIB_COST.sherine, have: count(SHER_X) },
      { k: 'dia', name: '\u9f8d\u4e4b\u947d\u77f3', n: LIB_COST.dia, have: DC ? DC.have().dia : 0 },
      { k: 'gold', name: '\u91d1\u5e63', n: LIB_COST.gold, have: Math.floor(Number(p && p.gold) || 0) }
    ];
  };
  var libState = function (i) {   
    var p = P(); if (!on(p) || !CARDS[i]) return 'hide';
    if (libOf(p, i)) return 'done';
    if (compute(p).ab < CARDS.length) return 'hide';
    if (stageOf(p, i) !== 4) return 'stage';
    if (store(p).riftSeen) return 'rift';
    return libNeed().some(function (x) { return x.have < x.n; }) ? 'miss' : 'ok';
  };
  var liberate = function (i) {
    var p = P(), st0 = libState(i);
    if (st0 === 'miss') {   
      try { var MW = W.__afkMatWh; if (MW && MW.on && MW.on()) [[SHARD, LIB_COST.shard], [DREAM_X, LIB_COST.dream], [SHER_X, LIB_COST.sherine]].forEach(function (x) { var lack = x[1] - count(x[0]); if (lack > 0) { try { MW.pull(x[0], lack); } catch (e) {} } }); } catch (e) {}
      st0 = libState(i);
    }
    if (st0 === 'rift') { sys('<span class="text-amber-300">\u5df2\u7d93\u9032\u904e\u6b21\u5143\u88c2\u7e2b\uff0c\u4e0d\u80fd\u518d\u89e3\u653e\u3002</span>'); return false; }
    if (st0 === 'miss') { sys('<span class="text-amber-300">\u6df5\u6e90\u89e3\u653e\u300c' + CARDS[i][0] + '\u300d\uff1a' + libNeed().filter(function (x) { return x.have < x.n; }).map(function (x) { return x.name + '\u9084\u5dee ' + (x.n - x.have).toLocaleString(); }).join('\uff1b') + '\u3002</span>'); return false; }
    if (st0 !== 'ok') return false;
    take(SHARD, LIB_COST.shard); take(DREAM_X, LIB_COST.dream); take(SHER_X, LIB_COST.sherine);
    try { W.pandoraAdjustSharedDiamonds(-LIB_COST.dia); } catch (e) {}
    p.gold = (Number(p.gold) || 0) - LIB_COST.gold;
    var s = store(p); s.lib = s.lib || {}; s.lib[i] = 1;
    sys('<span class="font-bold" style="color:#fb7185">\ud83c\udccf \u5bc6\u5967\u4e4b\u5361\u300c' + ROMAN[i] + ' ' + CARDS[i][0] + '\u300d\u7684\u6df5\u6e90\u89e3\u653e\u4e86\u2014\u2014\u724c\u9762\u88c2\u958b\uff0c\u9732\u51fa\u5e95\u4e0b\u66f4\u6df1\u7684\u90a3\u4e00\u5c64\u3002</span>');
    refresh(); try { saveGame(); } catch (e) {}
    return true;
  };
  var equipCard = function (i) {
    var p = P(); if (!on(p) || stageOf(p, i) <= 0) return false;
    var id = idOf(i);
    if (p.eq && p.eq.mio && p.eq.mio.id === id) return true;
    var it = (p.inv || []).find(function (x) { return x && x.id === id; });
    if (!it) { gainItem(id, 1, true, true); it = (p.inv || []).find(function (x) { return x && x.id === id; }); }   
    if (!it) return false;
    try { equipItem(it); } catch (e) { return false; }
    refresh();
    return !!(p.eq.mio && p.eq.mio.id === id);
  };
  
  var summary = function (p) {
    var c = compute(p), out = [];
    Object.keys(c.act).forEach(function (i) { i = Number(i); var a = c.act[i]; out.push({ i: i, st: a.st, lib: a.lib, t: CARDS[i][2](a.v) }); });
    return { c: c, list: out };
  };
  var ui = { sel: -1 };
  var CSS = '#afk-mio-ov{position:fixed;inset:0;z-index:10040;background:rgba(2,6,23,.72);display:flex;align-items:center;justify-content:center;padding:12px}'
    + '#afk-mio{width:min(760px,100%);max-height:min(92vh,100%);overflow-y:auto;background:linear-gradient(160deg,#1e1530,#0f0d16 55%);border:1px solid #8b6db8;border-radius:14px;padding:14px;color:#e7e5e4;font-size:13px;line-height:1.5;box-shadow:0 10px 40px rgba(0,0,0,.7)}'
    + '#afk-mio .hd{display:flex;align-items:center;gap:10px}#afk-mio .hd b{font-size:18px;color:#f5d0fe;letter-spacing:2px}#afk-mio .hd .x{margin-left:auto}'
    + '#afk-mio .lore{color:#a8a29e;font-size:12px;margin-top:4px}'
    + '#afk-mio .bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px;padding:8px 10px;border:1px solid #4c3d66;border-radius:10px;background:rgba(17,12,28,.8)}'
    + '#afk-mio .bar img{width:28px;height:28px}#afk-mio .bar .n{font-size:16px;font-weight:bold;color:#f0abfc}'
    + '#afk-mio .prog{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:8px}'
    + '#afk-mio .prog div{padding:6px 8px;border:1px solid #3b3150;border-radius:8px;background:rgba(17,12,28,.7);font-size:12px}#afk-mio .prog div.ok{border-color:#fcd34d;box-shadow:0 0 8px rgba(252,211,77,.25) inset}'
    + '#afk-mio .prog b{display:block;font-size:13px}'
    + '#afk-mio .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:6px;margin-top:10px}'
    + '#afk-mio .cd{position:relative;display:flex;flex-direction:column;align-items:center;padding:6px 2px;border:1px solid #3b3150;border-radius:8px;background:rgba(17,12,28,.8);cursor:pointer;color:inherit;font:inherit}'
    + '#afk-mio .cd img{width:52px;height:52px;border-radius:6px}#afk-mio .cd.off img{filter:grayscale(1) brightness(.35)}#afk-mio .cd span{font-size:11px;white-space:nowrap}'
    + '#afk-mio .cd.sel{border-color:#f0abfc;box-shadow:0 0 0 1px #f0abfc inset,0 0 10px rgba(240,171,252,.35)}#afk-mio .cd i{position:absolute;top:2px;left:4px;font-style:normal;font-size:10px;font-weight:bold}'
    + '#afk-mio .cd u{position:absolute;top:2px;right:4px;text-decoration:none;font-size:10px;color:#86efac}'
    + '#afk-mio .det{margin-top:10px;padding:10px;border:1px solid #8b6db8;border-radius:10px;background:rgba(24,16,38,.9)}'
    + '#afk-mio .det .top{display:flex;gap:12px;align-items:center}#afk-mio .det .top img{width:72px;height:72px;border-radius:8px}'
    + '#afk-mio .det table{width:100%;border-collapse:collapse;margin-top:8px;font-size:12px}#afk-mio .det td{padding:5px 6px;border-top:1px solid #2e2540}#afk-mio .det td.s{white-space:nowrap;font-weight:bold;width:1%}#afk-mio .det tr.now td{background:rgba(240,171,252,.08)}'
    + '#afk-mio .acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}'
    + '#afk-mio button.mb{padding:6px 14px!important;border-radius:8px!important;font-weight:bold;font-size:13px;border:1px solid #f0abfc!important;background:linear-gradient(#a21caf,#581c87)!important;color:#fdf4ff!important;cursor:pointer;white-space:nowrap;opacity:1!important}'
    + '#afk-mio button.mb[disabled]{border-color:#3b3150!important;background:#1c1726!important;color:#57534e!important;cursor:not-allowed}'
    + '#afk-mio .sum{margin-top:10px;font-size:12px;color:#d6d3d1}#afk-mio .sum b{color:#86efac}'
    + '@media (max-width:480px){#afk-mio{padding:10px}#afk-mio .prog{grid-template-columns:1fr}#afk-mio .grid{grid-template-columns:repeat(4,minmax(0,1fr))}#afk-mio .cd img{width:44px;height:44px}}';
  var ico = function (id) { var d = DB.items[id]; try { return d && typeof getIconUrl === 'function' ? getIconUrl(d) : (d && d.img) || ''; } catch (e) { return (d && d.img) || ''; } };
  var close = function () { var o = document.getElementById('afk-mio-ov'); if (o) o.remove(); };
  var render = function () {
    var p = P(), ov = document.getElementById('afk-mio-ov'); if (!p || !ov) return;
    if (!document.getElementById('afk-mio-css')) { var st = document.createElement('style'); st.id = 'afk-mio-css'; st.textContent = CSS; document.head.appendChild(st); }
    var s = store(p), sm = summary(p), v = sm.c, eq = equippedIdx(p), n = CARDS.length, sh = count(SHARD);
    if (ui.sel < 0) ui.sel = eq >= 0 ? eq : 0;
    var h = '<div id="afk-mio"><div class="hd"><img src="' + esc(ico(SHARD)) + '" style="width:36px;height:36px"><b>\u5bc6\u5967\u4e4b\u5361</b><button class="mb x" data-mio="close">\u95dc\u9589</button></div>'
      + '<div class="lore">\u5922\u57df\u93e1\u7684\u5922\u88e1\u6563\u843d\u8457\u4e8c\u5341\u4e8c\u5f35\u724c\u7684\u788e\u7247\u3002\u62fc\u56de\u4f86\u7684\u724c\u6703\u4e00\u76f4\u4eae\u8457\uff1b\u88dd\u5728\u8eab\u4e0a\u7684\u90a3\u5f35\uff0c\u624d\u6703\u9732\u51fa\u5b83\u771f\u6b63\u7684\u6a23\u5b50\u3002</div>'
      + '<div class="bar"><img src="' + esc(ico(SHARD)) + '">\u5bc6\u5967\u788e\u7247 <span class="n">' + sh + '</span><span style="flex:1"></span>'
      + '<button class="mb" data-mio="open"' + (sh >= COST[0] && v.lit < n ? '' : ' disabled') + '>\u9ede\u4eae\u4e00\u5f35\uff08\u788e\u7247 ×' + COST[0] + '\uff09</button></div>'
      + '<div class="prog">' + SET.map(function (x, k) { if (k === 6 ? v.ab < n : (k >= 4 && !riftOpen())) return ''; var c = [v.lit, v.th, v.ma, v.ab, v.og, v.cr, v.lb][k] || 0; return '<div class="' + (c >= n ? 'ok' : '') + '"><b style="color:' + (STAGE_C[k + 1] || '#fb7185') + '">' + ['\u9ede\u4eae', '\u6258\u7279\u4ee5\u4e0a', '\u99ac\u8cfd\u4ee5\u4e0a', '\u6df5\u6e90\u4ee5\u4e0a', '\u8d77\u6e90\u4ee5\u4e0a', '\u5275\u4e16', '\u89e3\u653e\u6df5\u6e90'][k] + ' ' + c + '\uff0f' + n + '</b>' + esc(x.n) + '\uff1a' + esc(x.txt) + '</div>'; }).join('') + '</div>'
      + (v.title ? '<div style="margin-top:6px;color:#fef3c7;font-weight:bold">\u7a31\u865f\uff1a' + esc(v.title) + '</div>' : '')
      + '<div class="grid">' + CARDS.map(function (c, i) {
          var st = Number(s.cards[i]) || 0;
          return '<button type="button" class="cd' + (st ? '' : ' off') + (i === ui.sel ? ' sel' : '') + '" data-mio="sel:' + i + '"><img src="' + esc(ico(idOf(i))) + '">'
            + (st ? '<i style="color:' + (libOf(p, i) && st === 4 ? '#fb7185' : STAGE_C[st]) + '">' + (libOf(p, i) && st === 4 ? '\u89e3\u653e' : STAGE[st]) + '</i>' : '') + (i === eq ? '<u>\u88dd\u5099\u4e2d</u>' : '') + '<span>' + ROMAN[i] + ' ' + esc(c[0]) + '</span></button>';
        }).join('') + '</div>';
    var i = ui.sel, c = CARDS[i], st = Number(s.cards[i]) || 0;
    h += '<div class="det"><div class="top"><img src="' + esc(ico(idOf(i))) + '"' + (st ? '' : ' style="filter:grayscale(1) brightness(.4)"') + '><div><div style="font-size:16px;font-weight:bold;color:#f5d0fe">' + ROMAN[i] + ' ' + esc(c[0]) + '</div>'
      + '<div style="color:' + (st ? STAGE_C[st] : '#78716c') + '">' + (st ? '\u76ee\u524d\uff1a' + (libOf(p, i) && st === 4 ? '\u89e3\u653e\u6df5\u6e90' : STAGE[st]) + (i === eq ? '\uff08\u88dd\u5099\u4e2d\uff0c\u7528\u9019\u500b\u968e\u6bb5\uff09' : '\uff08\u6c92\u88dd\u8457\uff0c\u53ea\u7d66\u5049\u7279\u7684\u6548\u679c\uff09') : '\u9084\u6c92\u9ede\u4eae') + '</div></div></div>'
      + '<table>' + [1, 2, 3, 4, 5, 6].filter(function (k) { return k <= maxStage(); }).map(function (k) {
          var locked = false;   
          return '<tr class="' + (k === st && !libOf(p, i) ? 'now' : '') + '"><td class="s" style="color:' + STAGE_C[k] + '">' + STAGE[k] + '</td><td>'
            + esc(descOf(i, k))
            + (k >= 2 ? '<div style="color:#a8a29e;font-size:11px">\u88dd\u8457\u6642\u53e6\u6709\uff1a' + esc(auraTxt(k)) + '</div>' : '')
            + (k >= 4 && riftOpen() ? '<div style="color:#67e8f9;font-size:11px">\u6b21\u5143\u6548\u679c\uff08\u53ea\u5728\u6b21\u5143\u88c2\u7e2b\uff09\uff1a' + esc(dimDesc(i, k)) + '</div>' : '')
            + (locked ? '<div style="color:#78716c;font-size:11px">\u6b21\u5143\u88c2\u7e2b\u958b\u653e\u5f8c\u958b\u653e</div>' : '') + '</td></tr>'; }).join('') + (v.ab >= n ? '<tr class="' + (libOf(p, i) ? 'now' : '') + '"><td class="s" style="color:#fb7185">\u89e3\u653e\u6df5\u6e90</td><td>' + esc(descOf(i, 4, true)) + '<div style="color:#a8a29e;font-size:11px">\u88dd\u8457\u6642\u53e6\u6709\uff1a' + esc(auraTxt(4, true)) + '</div></td></tr>' : '') + '</table>'
      + '<div class="acts">'
      + (st > 0 && st < maxStage() ? (function () {
          var nd = needOf(st), m = missOf(st), DC = window.__afkDiaCost, parts = nd.list.map(function (x) { return x.name + ' ×' + x.n.toLocaleString(); });
          if (nd.fee && DC) parts.push('\ud83d\udc8e ' + DC.COST.mioUp.toLocaleString() + '\uff0b\u91d1\u5e63 ' + DC.goldOf(DC.COST.mioUp).toLocaleString());
          if (nd.dia) parts.push('\ud83d\udc8e ' + nd.dia.toLocaleString()); if (nd.gold) parts.push('\u91d1\u5e63 ' + nd.gold.toLocaleString());
          return '<button class="mb" data-mio="up:' + i + '"' + (m ? ' disabled' : '') + '>\u5347\u5230' + STAGE[st + 1] + '\uff08' + parts.join('\uff0b') + '\uff09</button>' + (m ? '<div class="mio-miss" style="color:#fca5a5;font-size:12px">' + esc(m) + '</div>' : ''); })() : '')
      + (function () {
          var ls = libState(i); if (ls === 'hide' || ls === 'done') return ls === 'done' ? '<span style="color:#fb7185;font-weight:bold;align-self:center">\u5df2\u89e3\u653e</span>' : '';
          var cost = '\u788e\u7247 ×' + LIB_COST.shard.toLocaleString() + '\uff0b\u5922\u8277\u7d50\u6676 ×' + LIB_COST.dream.toLocaleString() + '\uff0b\u5e2d\u7433\u7d50\u6676 ×' + LIB_COST.sherine.toLocaleString() + '\uff0b\ud83d\udc8e ' + LIB_COST.dia.toLocaleString() + '\uff0b\u91d1\u5e63 ' + LIB_COST.gold.toLocaleString();
          var why = ls === 'rift' ? '\u5df2\u7d93\u9032\u904e\u6b21\u5143\u88c2\u7e2b\uff0c\u4e0d\u80fd\u518d\u89e3\u653e' : ls === 'stage' ? '\u9019\u5f35\u8981\u5148\u5347\u5230\u6df5\u6e90' : ls === 'miss' ? libNeed().filter(function (x) { return x.have < x.n; }).map(function (x) { return x.name + '\u9084\u5dee ' + (x.n - x.have).toLocaleString(); }).join('\uff1b') : '';
          return '<button class="mb" data-mio="lib:' + i + '"' + (ls === 'ok' || ls === 'miss' ? '' : ' disabled') + '>\u6df5\u6e90\u89e3\u653e\uff08' + cost + '\uff09</button>' + (why ? '<div style="color:#fca5a5;font-size:12px">' + esc(why) + '</div>' : '');
        })()
      + olibHtml(i)
      + (st > 0 && i !== eq ? '<button class="mb" data-mio="eq:' + i + '">\u88dd\u5099\u9019\u5f35</button>' : '')
      + '</div></div>';
    var std = v.eqSt >= 2 ? (STD[stdKeyC(v)] || {})[p.cls] : null;
    h += '<div class="sum"><b style="color:#f5d0fe">\u76ee\u524d\u751f\u6548</b>'
      + (sm.list.length ? '<ul style="margin:4px 0 0 18px;list-style:disc">' + sm.list.map(function (x) { return '<li><span style="color:' + (x.lib ? '#fb7185' : STAGE_C[x.st]) + '">' + ROMAN[x.i] + ' ' + esc(CARDS[x.i][0]) + '\uff08' + (x.lib ? '\u89e3\u653e\u6df5\u6e90' : STAGE[x.st]) + '\uff09</span>\uff1a' + esc(x.t) + '</li>'; }).join('') + '</ul>' : '\uff1a\u9084\u6c92\u6709\u9ede\u4eae\u7684\u5361')
      + (std ? '<div style="margin-top:4px">\u88dd\u8457\u7684\u5361\u662f' + (v.eqLib ? '\u89e3\u653e\u6df5\u6e90' : STAGE[v.eqSt]) + '\uff1a' + esc(auraTxt(v.eqSt, v.eqLib)) + '\uff1b\u4fdd\u5e95\uff08' + (v.eqLib ? '\u89e3\u653e\u6df5\u6e90' : stdName(v.eqSt)) + '\u6a19\u6e96\uff09\uff1a' + STD_N.map(function (nm, k) { return nm + ' ' + (k === 3 ? '' : '') + std[k].toLocaleString(); }).join('\u3001') + '</div>' : '')
      + (Object.keys(v.set).length ? '<div style="margin-top:4px">\u6536\u96c6\u52a0\u6210\uff1a' + SET.filter(function (x, k) { return [v.lit, v.th, v.ma, v.ab, v.og, v.cr, v.lb][k] >= n && Object.keys(x.fx).length; }).map(function (x) { return esc(x.txt); }).join('\uff1b') + '</div>' : '')
      + '</div>'
      + '<div class="lore" style="margin-top:6px">\u53d6\u5f97\uff1a\u5e2d\u7433\u5922\u57df\u93e1\u88e1\u4e00\u822c\u602a\u7269 0.001%\u3001\u982d\u76ee 0.1% \u6389\u5bc6\u5967\u788e\u7247\uff0c\u4e58\u968a\u4f0d\u4eba\u6578\uff08\u6700\u591a ×16\uff09\u3002\u9ede\u4eae 10 \u500b\u3001\u6258\u7279 20 \u500b\u3001\u99ac\u8cfd 30 \u500b\u3002\u5bc6\u5967\u6b04\u4f4d\u5728\u88dd\u5099\u8996\u7a97\u7b2c\u4e8c\u9801\u3001\u523b\u5370\u4e0b\u9762\u3002</div></div>';
    ov.innerHTML = h;
    ov.querySelectorAll('[data-mio]').forEach(function (b) {
      b.onclick = function (ev) {
        ev.stopPropagation();
        var a = b.getAttribute('data-mio').split(':');
        if (a[0] === 'close') return close();
        if (a[0] === 'open') { var k = openCard(); if (k >= 0) ui.sel = k; }
        else if (a[0] === 'sel') ui.sel = Number(a[1]);
        else if (a[0] === 'up') upgrade(Number(a[1]));
        else if (a[0] === 'eq') equipCard(Number(a[1]));
        else if (a[0] === 'lib') liberate(Number(a[1]));
        else if (a[0] === 'olib') olibUp(Number(a[1]));
        try { if (typeof updateUI === 'function') updateUI(); if (typeof renderTabs === 'function') renderTabs(); } catch (e) {}
        render();
      };
    });
  };
  var open = function () {
    var p = P(); if (!on(p)) return;
    try { if (typeof closeModal === 'function') closeModal(); } catch (e) {}
    close();
    var ov = document.createElement('div'); ov.id = 'afk-mio-ov';
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.body.appendChild(ov); render();
  };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (u) {
      var p = P(), it = p && (p.inv || []).find(function (i) { return i && i.uid === u; });
      if (!it || it.id !== SHARD) return oUse.apply(this, arguments);
      if (arguments[1]) return;   
      open();
    };
    try { (0, eval)('useItem = window.useItem'); } catch (e) {}
  }
  
  if (typeof W.openModal === 'function') {
    var oModal = W.openModal;
    W.openModal = function (item) {
      var r = oModal.apply(this, arguments);
      try {
        if (item && idxOf(item.id) >= 0 && on(P())) {
          var box = document.getElementById('modal-actions');
          if (box) { var b = document.createElement('button'); b.className = 'col-span-2 w-full btn border-fuchsia-700 bg-fuchsia-900 hover:bg-fuchsia-800 text-fuchsia-100 py-3 text-lg font-bold'; b.textContent = '\ud83c\udccf \u6253\u958b\u5bc6\u5967\u4e4b\u5361'; b.onclick = function () { ui.sel = idxOf(item.id); open(); }; box.insertBefore(b, box.firstChild); }
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('openModal = window.openModal'); } catch (e) {}
  }

  
  var NPC_ID = 'npc_afk_mio', NPC_N = '\u6d1b\u8482', NPC_T = '\u5bc6\u5967\u4e4b\u5361';
  var npcPanel = function (div) {
    if (!div) return;
    var Kt = W.__afkNpcKit; if (Kt && Kt.css) Kt.css();
    var p = P();
    if (!p || !on(p)) { div.innerHTML = '<div class="afk-ax"><p class="ax-lore">\u300c\u724c\u4eca\u5929\u4e0d\u60f3\u8aaa\u8a71\u3002\u300d</p></div>'; return; }
    var c = compute(p), n = CARDS.length;
    div.innerHTML = '<div class="afk-ax"><p class="ax-lore">\u6d1b\u8482\u628a\u4e8c\u5341\u4e8c\u5f35\u724c\u5728\u684c\u4e0a\u6524\u6210\u4e00\u500b\u5713\uff1a\u300c\u724c\u6703\u8a18\u5f97\u4f60\u8d70\u904e\u7684\u5922\u3002\u62fc\u56de\u4f86\u7684\u724c\uff0c\u88dd\u5728\u8eab\u4e0a\u7684\u90a3\u5f35\uff0c\u624d\u6703\u9732\u51fa\u5b83\u771f\u6b63\u7684\u6a23\u5b50\u3002\u300d</p>'
      + '<div class="ax-row"><div class="ax-main"><div><div class="ax-name">\ud83c\udccf \u5bc6\u5967\u4e4b\u5361</div><div class="ax-desc">\u5bc6\u5967\u788e\u7247 ' + count(SHARD).toLocaleString() + ' \u500b\uff1b\u9ede\u4eae ' + c.lit + '\uff0f' + n + '\u3001\u99ac\u8cfd\u4ee5\u4e0a ' + c.ma + '\uff0f' + n + '\u3001\u6df5\u6e90\u4ee5\u4e0a ' + c.ab + '\uff0f' + n + '</div></div></div>'
      + '<div class="ax-act"><button type="button" class="ax-btn" data-mio-npc="open">\u6253\u958b</button></div></div></div>';
    var b = div.querySelector('[data-mio-npc="open"]'); if (b) b.onclick = function () { open(); };
  };
  try {
    var Lr = W.__afkLore, ndef = { id: NPC_ID, n: NPC_N, title: NPC_T, type: 'quest', classicHide: true,
      d: '\u5728\u6b50\u745e\u6751\u838a\u66ff\u4eba\u89e3\u724c\u7684\u6d1b\u8482\u3002\u9ede\u4eae\u3001\u5347\u7d1a\u3001\u88dd\u5099\u5bc6\u5967\u4e4b\u5361\u3002' };
    if (Lr && Lr.addNpc) Lr.addNpc('town_oren', ndef, '6804', [58, 80]);
    else if (DB.towns && DB.towns.town_oren && !DB.towns.town_oren.npcs.some(function (x) { return x.id === NPC_ID; })) DB.towns.town_oren.npcs.push(ndef);
    var Kn = W.__afkNpcKit; if (Kn && Kn.hookNpc) Kn.hookNpc(NPC_ID, NPC_N, NPC_T, npcPanel);
  } catch (e) { console.warn('[AFK-mio] NPC', e); }

  
  var OG = function (k) { var c = cur(); return c.origin && c.origin.i === K[k] ? c.origin.v : null; };
  var ofire = function (k) { var i = K[k]; if (!X) return; X.pop('mioo' + i, (DB.items[idOf(i)] || {}).img, CARDS[i][0], '#22d3ee', {owner:P(),verb:'\u8d77\u6e90\u5bc6\u5967'}); X.note('mioo' + i, '<span style="color:#22d3ee">\ud83c\udccf\u3010' + CARDS[i][0] + '\u30fb\u8d77\u6e90\u3011</span>' + esc(descOf(i, cur().origin.st))); };
  var twHour = function () { return new Date(Date.now() + 8 * 3600000).getUTCHours(); };
  var isNight = function () { var h = twHour(); return h >= 18 || h < 6; };
  
  if (typeof W.recomputeStats === 'function') {
    var oRe2 = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe2.apply(this, arguments);
      try {
        var p = P(); if (p && p.d && on(p)) {
          var pr = OG('priestess'); if (pr) p.d.mpReduce = (Number(p.d.mpReduce) || 0) + pr.pct;
          var mo = OG('moon'); if (mo && isNight()) { p.d.er = (Number(p.d.er) || 0) + mo.er; p.d.extraHit = (Number(p.d.extraHit) || 0) + mo.hit; }
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }
  if (typeof W.playerEquipPotionBonusPct === 'function') {
    var oPot2 = W.playerEquipPotionBonusPct;
    W.playerEquipPotionBonusPct = function () { var v = oPot2.apply(this, arguments); try { var t = OG('temperance'); if (t) v += t.pot; } catch (e) {} return v; };
    try { (0, eval)('playerEquipPotionBonusPct = window.playerEquipPotionBonusPct'); } catch (e) {}
  }
  if (X) {
    var og = { foolAt: -1e9, inv: 0, mag: 0, lovAt: -1e9, starAt: -1e9, hierAt: 0, regAt: 0, cc: false, reap: 0, wasCC: false };
    var RR = function () { return W.AFK_RELIC_RUNTIME; };
    X.on('taken', function (ent, dmg, mob) {
      var p = P(); if (!p || !on(p) || !(dmg > 0)) return dmg;
      if (ent === p && tk() < og.inv) return 0;   
      var ju = OG('justice'); if (ju && ent === p && mob && mob.boss && !mob._dead) X.hitMob(mob, dmg * ju.pct / 100);
      return dmg;
    });
    X.on('dealt', function (actor, target, v, opt) {
      var p = P(); if (!p || !on(p) || !(v > 0) || !target) return v;
      var c = cur(); if (!c.origin) return v;
      var m = 1;
      if (actor !== p) { var em = OG('emperor'); if (em && (p.allies || []).indexOf(actor) >= 0) m *= 1 + em.pct / 100; return v * m; }
      var mg = OG('magician'); if (mg && opt.kind === 'magic') { og.mag++; if (og.mag > mg.n) { og.mag = 0; m *= mg.mult; ofire('magician'); } }
      var ch = OG('chariot'); if (ch) { try { var mv = RR() && RR().state(p, '_movement'); if (mv && mv.moving) m *= 1 + ch.pct / 100; } catch (e) {} }
      var sg = OG('strength'); if (sg && opt.packet) m *= 1 + sg.pct / 100;
      var hm = OG('hermit'); if (hm && X.party() <= 4) m *= 1 + hm.pct / 100;
      var wh = OG('wheel'); if (wh && opt.packet && opt.packet.crit && rnd() < wh.ch / 100) { try { var cd = p.cds || {}; ['atkSk', 'healSk', 'purifySk', 'convertSk'].forEach(function (k) { if (cd[k] > 0) cd[k] = Math.max(0, cd[k] - 10); }); if (cd.healSkillCds) Object.keys(cd.healSkillCds).forEach(function (k) { cd.healSkillCds[k] = Math.max(0, cd.healSkillCds[k] - 10); }); } catch (e) {} ofire('wheel'); }
      var hg = OG('hanged'); if (hg && og.cc) { og.cc = false; m *= 1 + hg.pct / 100; ofire('hanged'); }
      if (OG('death') && tk() < og.reap) m *= 1.2;
      var dv = OG('devil'); if (dv && target.hp > 0 && target.curHp > target.hp * 0.8) m *= 1 + dv.pct / 100;
      var tw = OG('tower'); if (tw && target.boss) { var rg = 1; try { rg = typeof mobRageDmgMult === 'function' ? mobRageDmgMult(target) : 1; } catch (e) {} if (rg > 1 || target._enraged) m *= 1 + tw.pct / 100; }
      var su = OG('sun'); if (su && !isNight()) m *= 1 + su.pct / 100;
      var jg = OG('judgement'); if (jg && target.boss && target.hp > 0 && target.curHp < target.hp * 0.3) m *= 1 + jg.pct / 100;
      return v * m;
    });
    X.on('tick', function () {
      var p = P(); if (!p || !on(p) || p.dead) return;
      var c = cur(); if (!c.origin) return;
      var t = tk();
      var em = OG('empress'); if (em && t >= og.regAt) { og.regAt = t + 50; p.hp = Math.min(p.mhp, (p.hp || 0) + em.hp); GiranPartyView.combatAllies(p).forEach(function (a) { if (a && !a._downed && a.curHp > 0) a.curHp = Math.min(a.mhp, a.curHp + em.hp); }); }
      var hi = OG('hierophant');
      if (hi && t >= og.hierAt && X.inCombat()) {
        og.hierAt = t + hi.cd * 10; var any = false;
        [p].concat(p.allies || []).forEach(function (e) { var stt = e && e.statuses; if (!stt) return; for (var j = 0; j < DEB.length; j++) { if ((Number(stt[DEB[j]]) || 0) > 0) { stt[DEB[j]] = 0; any = true; break; } } });
        if (any) ofire('hierophant');
      }
      var hg = OG('hanged');
      if (hg) { var stt0 = p.statuses || {}, nowCC = (stt0.stun || 0) > 0 || (stt0.freeze || 0) > 0 || (stt0.paralyze || 0) > 0; if (og.wasCC && !nowCC) og.cc = true; og.wasCC = nowCC; }
    });
    X.on('kill', function (m) { var p = P(), d = OG('death'); if (!p || !d || !on(p)) return; if (rnd() < d.ch / 100) { og.reap = tk() + 50; ofire('death'); } });
    X.on('death', function () {
      var p = P(); if (!p || !on(p)) return false;
      var c = cur(); if (!c.origin) return false;
      var t = tk();
      var fo = OG('fool'); if (fo && t >= og.foolAt) { og.foolAt = t + fo.cd * 10; og.inv = t + fo.sec * 10; p.hp = 1; ofire('fool'); return true; }
      var lv = OG('lovers');
      if (lv && t >= og.lovAt) {
        var al = (p.allies || []).filter(function (a) { return a && !a._downed && a.curHp > 0; }).sort(function (a, b) { return b.curHp - a.curHp; })[0];
        if (al) { og.lovAt = t + lv.cd * 10; al.curHp = 0; p.hp = Math.max(1, Math.floor(p.mhp * 0.3)); ofire('lovers'); return true; }
      }
      var st = OG('star'); if (st && t - og.starAt >= 3000) { og.starAt = t; p.hp = Math.max(1, Math.floor(p.mhp * st.hp / 100)); ofire('star'); return true; }
      return false;
    });
  }

  
  
  
  var OLIB_COST = [
    { dim: 50000, cry: 100000, dream: 200000, sher: 500000, blood: 100000, gold: 50000000000 },
    { dim: 100000, cry: 200000, dream: 500000, sher: 1000000, blood: 500000, gold: 100000000000 }
  ];
  var OLIB_N = ['\u89e3\u653e\u8d77\u6e90', '\u89e3\u653e\u5275\u4e16'];
  var OLIB = [
    [[30, 50], function (v) { return '\u7121\u6575\u7d50\u675f\u5f8c 5 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 +' + v + '%'; }],
    [[30, 50], function (v) { return '\u89f8\u767c\u52a0\u500d\u6642\uff0c\u53e6\u5916\u5c0d\u9644\u8fd1 2 \u96bb\u602a\u9020\u6210\u540c\u6a23\u50b7\u5bb3\u7684 ' + v + '%'; }],
    [[60, 45], function (v) { return 'MP \u4f4e\u65bc 30% \u6642\uff0c5 \u79d2\u5167\u6280\u80fd\u4e0d\u6d88\u8017 MP\uff08\u6bcf ' + v + ' \u79d2\u4e00\u6b21\uff09'; }],
    [[3, 5], function (v) { return '\u6bcf 5 \u79d2\u7684\u56de\u5fa9\u4e5f\u7d66\u53ec\u559a\u7269\uff1b\u968a\u4f0d\u6bcf\u591a 1 \u4eba\uff0c\u56de\u5fa9 +' + v + '%'; }],
    [[8, 12], function (v) { return '\u50ad\u5175\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + v + '%'; }],
    [[5, 8], function (v) { return '\u89e3\u9664\u7570\u5e38\u6210\u529f\u6642\u56de\u5fa9\u6700\u5927 HP ' + v + '%'; }],
    [[30, 50], function (v) { return '\u66ff\u4f60\u5012\u4e0b\u7684\u50ad\u5175 10 \u79d2\u5f8c\u4ee5 ' + v + '% HP \u7ad9\u8d77\u4f86'; }],
    [[10, 15], function (v) { return '\u79fb\u52d5\u4e2d\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + v + '%'; }],
    [[0.3, 0.5], function (v) { return '\u4e00\u822c\u653b\u64ca\u984d\u5916\u9020\u6210\u76ee\u6a19\u76ee\u524d HP ' + v + '% \u7684\u50b7\u5bb3\uff08\u982d\u76ee\u6700\u591a\u8a72\u6b21\u50b7\u5bb3 ×5\uff09'; }],
    [[15, 25], function (v) { return '\u968a\u4f0d 4 \u4eba\u4ee5\u4e0b\u6642\uff0c\u8ff4\u907f +' + v; }],
    [[30, 50], function (v) { return '\u51b7\u537b\u6e1b\u5c11\u89f8\u767c\u6642\uff0c\u4e0b\u4e00\u62db\u6280\u80fd\u50b7\u5bb3 +' + v + '%'; }],
    [[1, 1], function () { return '\u53cd\u5f48\u7d66\u982d\u76ee\u7684\u50b7\u5bb3\u53ef\u4ee5\u7206\u64ca'; }],
    [[30, 50], function (v) { return '\u88ab\u6688\u7729\u3001\u51b0\u51cd\u3001\u9ebb\u75fa\u671f\u9593\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + v + '%'; }],
    [[2, 3], function (v) { return '\u6b7b\u795e\u4e4b\u942e\u671f\u9593\u6253\u5012\u602a\u7269\uff0c\u942e\u5200\u6642\u9593 +' + v + ' \u79d2\uff08\u6700\u591a 15 \u79d2\uff09'; }],
    [[10, 15], function (v) { return '\u85e5\u6c34\u6ea2\u51fa\u7684\u56de\u5fa9\u91cf\u8f49\u6210\u8b77\u76fe\uff08\u4e0a\u9650\u6700\u5927 HP ' + v + '%\uff09'; }],
    [[1, 1], function () { return '\u5c0d HP \u9ad8\u65bc 80% \u7684\u76ee\u6a19\uff0c\u7b2c\u4e00\u4e0b\u5fc5\u5b9a\u7206\u64ca\uff08\u6bcf\u96bb\u4e00\u6b21\uff09'; }],
    [[15, 25], function (v) { return '\u982d\u76ee\u72c2\u66b4\u6642\uff0c\u53d7\u5230\u5b83\u7684\u50b7\u5bb3 \u2212' + v + '%'; }],
    [[40, 60], function (v) { return '\u6551\u547d\u89f8\u767c\u5f8c 10 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 +' + v + '%'; }],
    [[1, 1], function () { return '\u591c\u665a\u8ff4\u907f\u6210\u529f\u6642\uff0c\u4e0b\u4e00\u6b21\u653b\u64ca\u5fc5\u5b9a\u7206\u64ca'; }],
    [[1, 2], function (v) { return '\u767d\u5929\u6bcf\u6253\u5012\u4e00\u96bb\u602a\u56de\u5fa9\u6700\u5927 HP ' + v + '%'; }],
    [[20, 30], function (v) { return '\u982d\u76ee HP \u4f4e\u65bc 30% \u6642\uff0c\u6280\u80fd\u51b7\u537b \u2212' + v + '%'; }],
    [[1.1, 1.2], function (v) { return '\u5176\u4ed6\u9ede\u4eae\u7684\u5361\u7d66\u7684\u5049\u7279\u6548\u679c\u518d ×' + v; }]
  ];
  var olibTxt = function (i, lv) { return OLIB[i][1](OLIB[i][0][Math.max(1, lv) - 1]); };
  var OLIB_AURA = '\u8d77\u6e90\u5149\u74b0\uff1a\u9020\u6210\u7684\u50b7\u5bb3 +5%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22125%\u3001\u7570\u5e38\u72c0\u614b\u62b5\u6297 +20%\u3001\u6b21\u5143\u88c2\u7e2b\u88e1\u53d6\u56de\u529b\u91cf +5%';
  var olibNeed = function (lv) {
    var p = P(), c = OLIB_COST[lv], DC = W.__afkDiaCost;
    return [
      { id: DIM_CARD, name: '\u6b21\u5143\u5bc6\u5967\u5361', n: c.dim, have: count(DIM_CARD) },
      { id: 'afk_dim_crystal', name: '\u6b21\u5143\u7d50\u6676', n: c.cry, have: count('afk_dim_crystal') },
      { id: DREAM_X, name: '\u5922\u8277\u7d50\u6676', n: c.dream, have: count(DREAM_X) },
      { id: SHER_X, name: '\u5e2d\u7433\u7d50\u6676', n: c.sher, have: count(SHER_X) },
      { id: BLOOD, name: '\u8840\u9f8d\u947d', n: c.blood, have: count(BLOOD) },
      { k: 'gold', name: '\u91d1\u5e63', n: c.gold, have: Math.floor(Number(p && p.gold) || 0) }
    ];
  };
  var olibState = function (i) {   
    var p = P(); if (!on(p) || !CARDS[i]) return 'hide';
    if (compute(p).cr < CARDS.length) return 'hide';
    var lv = st6lib(p, i); if (lv >= 2) return 'done';
    if (stageOf(p, i) < 6) return 'stage';
    return olibNeed(lv).some(function (x) { return x.have < x.n; }) ? 'miss' : 'ok';
  };
  var olibUp = function (i) {
    var p = P(), lv = st6lib(p, i), stt = olibState(i);
    if (stt === 'miss') { try { var MW = W.__afkMatWh; if (MW && MW.on && MW.on()) olibNeed(lv).forEach(function (x) { if (!x.id) return; var lack = x.n - count(x.id); if (lack > 0) { try { MW.pull(x.id, lack); } catch (e) {} } }); } catch (e) {} stt = olibState(i); }
    if (stt === 'miss') { sys('<span class="text-amber-300">' + OLIB_N[lv] + '\u300c' + CARDS[i][0] + '\u300d\uff1a' + olibNeed(lv).filter(function (x) { return x.have < x.n; }).map(function (x) { return x.name + '\u9084\u5dee ' + (x.n - x.have).toLocaleString(); }).join('\uff1b') + '\u3002</span>'); return false; }
    if (stt !== 'ok') return false;
    olibNeed(lv).forEach(function (x) { if (x.id) take(x.id, x.n); }); p.gold = (Number(p.gold) || 0) - OLIB_COST[lv].gold;
    var s = store(p); s.olib = s.olib || {}; s.olib[i] = lv + 1;
    sys('<span class="font-bold" style="color:#22d3ee">\ud83c\udccf \u5bc6\u5967\u4e4b\u5361\u300c' + ROMAN[i] + ' ' + CARDS[i][0] + '\u300d' + OLIB_N[lv] + '\u2014\u2014' + esc(olibTxt(i, lv + 1)) + '\u3002</span>');
    refresh(); try { saveGame(); } catch (e) {}
    return true;
  };
  var olibHtml = function (i) {
    var p = P(), stt = olibState(i); if (stt === 'hide') return '';
    var lv = st6lib(p, i);
    var head = '<div style="color:#67e8f9;font-size:12px;margin:2px 0">' + (lv ? OLIB_N[lv - 1] + '\uff1a' + esc(olibTxt(i, lv)) + (lv < 2 ? '\u3000\u2192\u3000' + OLIB_N[1] + '\uff1a' + esc(olibTxt(i, 2)) : '') : OLIB_N[0] + '\uff1a' + esc(olibTxt(i, 1)) + '\uff1b' + OLIB_N[1] + '\uff1a' + esc(olibTxt(i, 2))) + '<br>' + esc(OLIB_AURA) + '</div>';
    if (stt === 'done') return head + '<span style="color:#22d3ee;font-weight:bold;align-self:center">\u5df2\u89e3\u653e\u5275\u4e16</span>';
    var c = OLIB_COST[lv], cost = '\u6b21\u5143\u5bc6\u5967\u5361 ×' + c.dim.toLocaleString() + '\uff0b\u6b21\u5143\u7d50\u6676 ×' + c.cry.toLocaleString() + '\uff0b\u5922\u8277\u7d50\u6676 ×' + c.dream.toLocaleString() + '\uff0b\u5e2d\u7433\u7d50\u6676 ×' + c.sher.toLocaleString() + '\uff0b\u8840\u9f8d\u947d ×' + c.blood.toLocaleString() + '\uff0b\u91d1\u5e63 ' + c.gold.toLocaleString();
    var why = stt === 'stage' ? '\u9019\u5f35\u8981\u5148\u5347\u5230\u5275\u4e16' : stt === 'miss' ? olibNeed(lv).filter(function (x) { return x.have < x.n; }).map(function (x) { return x.name + '\u9084\u5dee ' + (x.n - x.have).toLocaleString(); }).join('\uff1b') : '';
    return head + '<button class="mb" data-mio="olib:' + i + '"' + (stt === 'ok' || stt === 'miss' ? '' : ' disabled') + '>' + OLIB_N[lv] + '\uff08' + cost + '\uff09</button>' + (why ? '<div style="color:#fca5a5;font-size:12px">' + esc(why) + '</div>' : '');
  };
  
  var OLV = function (k) { var p = P(); if (!p || !on(p)) return 0; var c = cur(); if (!c.origin || c.origin.st < 6 || c.eq !== K[k]) return 0; return st6lib(p, c.eq); };
  var OV = function (k) { var lv = OLV(k); return lv ? OLIB[K[k]][0][lv - 1] : 0; };
  var AUR = function () { var p = P(), c = p && on(p) ? cur() : null; return !!(c && c.origin && c.origin.st >= 6 && st6lib(p, c.eq) > 0); };
  if (X) {
    var ol = { foolA: 0, foolB: 0, magX: false, prN: 0, prU: 0, prMp: 0, whX: false, reap0: 0, reapS: 0, reapU: 0, starU: 0, lov: [] };
    var oPop = X.pop;
    X.pop = function (key) {
      try {
        var m = /^mioo(\d+)$/.exec(String(key || '')), t = tk(), p = P();
        if (m && p) {
          var i = Number(m[1]);
          if (i === K.fool && OV('fool')) { var sec = originVal(K.fool, 6).sec; ol.foolA = t + sec * 10; ol.foolB = ol.foolA + 50; }
          if (i === K.magician && OV('magician')) ol.magX = true;
          if (i === K.hierophant && OV('hierophant')) p.hp = Math.min(p.mhp, p.hp + Math.floor(p.mhp * OV('hierophant') / 100));
          if (i === K.lovers && OV('lovers')) (p.allies || []).forEach(function (a) { if (a && !(a.curHp > 0) && ol.lov.every(function (x) { return x.a !== a; })) ol.lov.push({ a: a, at: t + 100, pct: OV('lovers') }); });
          if (i === K.wheel && OV('wheel')) ol.whX = true;
          if (i === K.death && OV('death')) { ol.reapS = t; ol.reap0 = t + 50; ol.reapU = t + 50; }
          if (i === K.star && OV('star')) ol.starU = t + 100;
        }
      } catch (e) {}
      return oPop.apply(this, arguments);
    };
    (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) {
      var p = P(); if (!p || !ent) return 1; var k = 1;
      try {
        if (ent === p) {
          if (AUR()) k *= 0.95;
          var ch = OV('chariot'); if (ch) { var mv = W.AFK_RELIC_RUNTIME && W.AFK_RELIC_RUNTIME.state(p, '_movement'); if (mv && mv.moving) k *= 1 - ch / 100; }
          var hg = OV('hanged'); if (hg) { var s0 = p.statuses || {}; if ((s0.stun || 0) > 0 || (s0.freeze || 0) > 0 || (s0.paralyze || 0) > 0) k *= 1 - hg / 100; }
          var tw = OV('tower'); if (tw && mob && mob.boss) { var rg = 1; try { rg = typeof mobRageDmgMult === 'function' ? mobRageDmgMult(mob) : 1; } catch (e) {} if (rg > 1 || mob._enraged) k *= 1 - tw / 100; }
        } else if ((p.allies || []).indexOf(ent) >= 0) { var em = OV('emperor'); if (em) k *= 1 - em / 100; }
      } catch (e) {}
      return k;
    });
    X.on('taken', function (ent, dmg, mob) {
      var p = P(); if (!p || ent !== p || !(dmg > 0) || !mob || !mob.boss || mob._dead || !OV('justice')) return dmg;
      try { var ju = originVal(K.justice, 6).pct, cr = Math.min(80, Number(p.d && (p.d.meleeCrit || p.d.crit)) || 10); if (rnd() * 100 < cr) X.hitMob(mob, dmg * ju / 100 * 0.5); } catch (e) {}
      return dmg;
    });
    X.on('dealt', function (actor, target, v, opt) {
      var p = P(); if (!p || actor !== p || !(v > 0) || !target) return v;
      var t = tk(), m = 1, add = 0; opt = opt || {};
      if (AUR()) m *= 1.05;
      var fo = OV('fool'); if (fo && t >= ol.foolA && t < ol.foolB) m *= 1 + fo / 100;
      if (ol.magX) { ol.magX = false; var mg = OV('magician'); if (mg) { var n = 0; (mapState.mobs || []).forEach(function (x) { if (n < 2 && x && x !== target && !x._dead && x.curHp > 0 && !x._isAlly) { n++; X.hitMob(x, v * mg / 100); } }); } }
      var wh = OV('wheel'); if (ol.whX && wh && !opt.packet) { ol.whX = false; m *= 1 + wh / 100; }
      var sg = OV('strength'); if (sg && opt.packet && target.curHp > 0) add += Math.min(target.curHp * sg / 100, target.boss ? v * 5 : Infinity);
      if (OV('death') && t >= ol.reap0 && t < ol.reapU) m *= 1.2;
      var st = OV('star'); if (st && t < ol.starU) m *= 1 + st / 100;
      if (OV('devil') && opt.packet && target.hp > 0 && target.curHp > target.hp * 0.8 && !target._mioDevX) { target._mioDevX = 1; if (!(opt.packet && opt.packet.crit)) m *= 1.5; }
      return v * m + add;
    });
    X.on('tick', function () {
      var p = P(); if (!p || p.dead || !on(p)) return; var t = tk();
      var pr = OV('priestess');
      if (pr) { if (t >= ol.prN && p.mmp > 0 && p.mp < p.mmp * 0.3 && X.inCombat()) { ol.prN = t + pr * 10; ol.prU = t + 50; ol.prMp = p.mp; } if (t < ol.prU) p.mp = Math.max(p.mp, ol.prMp); }
      var em = OV('empress');
      if (em && t % 50 === 0) {
        var base = originVal(K.empress, 6).hp, n = X.party() - 1, extra = Math.floor(base * n * em / 100);
        if (extra > 0) { p.hp = Math.min(p.mhp, p.hp + extra); (p.allies || []).forEach(function (a) { if (a && !a._downed && a.curHp > 0) a.curHp = Math.min(a.mhp, a.curHp + extra); }); }
        (p.summonsV2 || []).forEach(function (s0) { if (s0 && s0.hp > 0 && s0.mhp) s0.hp = Math.min(s0.mhp, s0.hp + base + extra); });
      }
      if (ol.lov.length) ol.lov = ol.lov.filter(function (x) { if (t < x.at) return true; var a = x.a; if (a && (p.allies || []).indexOf(a) >= 0 && !(a.curHp > 0)) { a._downed = false; a._reviveCd = 0; a.curHp = Math.max(1, Math.floor(a.mhp * x.pct / 100)); } return false; });
      var jg = OV('judgement');
      if (jg && t % 5 === 0) {
        var b = (mapState.mobs || []).filter(function (x) { return x && x.boss && !x._dead && x.curHp > 0 && x.hp > 0 && x.curHp < x.hp * 0.3; })[0];
        if (b) { var ex = 5 * (1 / (1 - jg / 100) - 1); try { var cd = p.cds || {}; ['atkSk', 'healSk', 'purifySk', 'convertSk'].forEach(function (k) { if (cd[k] > 0) cd[k] = Math.max(0, cd[k] - ex); }); } catch (e) {} }
      }
    });
    X.on('kill', function () {
      var p = P(); if (!p) return; var t = tk();
      var dt = OV('death'); if (dt && t < ol.reapU) ol.reapU = Math.min(ol.reapS + 150, ol.reapU + dt * 10);
      var su = OV('sun'); if (su && !isNight()) p.hp = Math.min(p.mhp, p.hp + Math.floor(p.mhp * su / 100));
    });
    X.on('evade', function () { var p = P(); if (p && OV('moon') && isNight()) p._darkEvadeCrit = true; });
    X.on('potion', function (d, est, hp0) { var p = P(), tp = OV('temperance'); if (!p || !tp) return; var over = est - Math.max(0, (p.mhp || 0) - hp0); if (over > 0) X.shield.add(over, Math.floor(p.mhp * tp / 100)); });
  }
  if (typeof W.recomputeStats === 'function') {
    var oRe3 = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe3.apply(this, arguments);
      try {
        var p = P(); if (p && p.d && on(p) && AUR()) {
          var hm = OV('hermit'); if (hm && X && X.party() <= 4) p.d.er = (Number(p.d.er) || 0) + hm;
          var cc = cur(), dd = DB.items[idOf(cc.eq)]; if (dd) dd.abnormalResist = (Number(dd.abnormalResist) || 0) + 20;
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }
  var regRecover = function () { var R = W.__afkDimRift; if (!R || !R.RECOVER || regRecover.done) return; regRecover.done = true; R.RECOVER.push(['\u5bc6\u5967\u4e4b\u5361\u30fb\u8d77\u6e90\u5149\u74b0', function (p) { return p === P() && AUR() ? 5 : 0; }]); };
  regRecover(); W.addEventListener('load', regRecover);
  var api = W.__afkMio = { SHARD: SHARD, RATE: RATE, COST: COST, CARDS: CARDS, K: K, SET: SET, AURA: AURA, STD: STD, STD_N: STD_N, STAGE: STAGE, ROMAN: ROMAN, idOf: idOf, idxOf: idxOf,
    store: store, compute: compute, UP_COST: UP_COST, DIM: DIM, dimDesc: dimDesc, DIM_CARD: DIM_CARD, DIM_RATE: DIM_RATE, maxStage: maxStage, needOf: needOf, missOf: missOf, summary: summary, rawVal: rawVal, descOf: descOf, auraTxt: auraTxt, openCard: openCard, upgrade: upgrade, equipCard: equipCard, open: open, close: close,
    NPC_ID: NPC_ID, npcPanel: npcPanel, OLIB: OLIB, OLIB_COST: OLIB_COST, olibState: olibState, olibUp: olibUp, st6lib: st6lib, LIB_COST: LIB_COST, LIBV: LIBV, AURA_LIB: AURA_LIB, libOf: libOf, libState: libState, liberate: liberate, libNeed: libNeed,
    roll: function () { return Math.random(); }, count: count, wheel: wheel, refresh: refresh, ORIGIN: ORIGIN, originVal: originVal };
})();

}catch(e){try{console.error("[pack] afk-mio.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'sigil', name: '\u8056\u7d0b\uff08\u9805\u934a\u4f4d\u7f6e\uff09', group: '\u904a\u6232\u5167\u5bb9', seal: true,
    desc: '\u526f\u672c\u602a\u7269\u8207\u9748\u9b42\u77f3\u738b\u6389\u8056\u7d0b\uff0826 \u500b\u5b57\u6bcd\u5404\u4e00\u7a2e\u7279\u6548\uff09\uff0c\u88dd\u5728\u88dd\u5099\u8996\u7a97\u7b2c\u4e8c\u9801\u9805\u934a\u7684\u4f4d\u7f6e\uff0c\u53ea\u80fd\u88dd\u4e00\u500b' });
  if (T && !T.enabled('sigil')) return;
  if (typeof DB === 'undefined' || !DB.items) return;
  var X = W.__afkProc;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var on = function (p) { return !!(p && !p.classicMode); };
  var tk = function () { return (typeof state !== 'undefined' && state) ? (Number(state.ticks) || 0) : 0; };
  var rnd = function () { return api.roll(); };

  
  var LIST = [
    ['A', 'Arrow', '\u7bad\u96e8', '\u9060\u8ddd\u96e2\u4e00\u822c\u653b\u64ca 12% \u6a5f\u7387\u591a\u5c04\u4e00\u7bad\uff08\u9019\u4e00\u64ca\u50b7\u5bb3 ×2\uff09', {}, 0.00001],
    ['B', 'Blood', '\u8840\u5951', '\u9020\u6210\u50b7\u5bb3\u7684 2% \u56de\u5fa9 HP', {}, 0.0000075],
    ['C', 'Chain', '\u9023\u9396', '\u653b\u64ca\u9b54\u6cd5 15% \u6a5f\u7387\u5f48\u5230\u53e6\u4e00\u96bb\u602a\u7269\uff0c\u9020\u6210\u9019\u4e00\u64ca 50% \u7684\u50b7\u5bb3', {}, 0.0000075],
    ['D', 'Dread', '\u9707\u61fe', '\u653b\u64ca 5% \u6a5f\u7387\u8b93\u4e00\u822c\u602a\u7269\u6688\u7729 1 \u79d2', {}, 0.00001],
    ['E', 'Echo', '\u56de\u97ff', '\u65bd\u653e\u7bc4\u570d\u653b\u64ca\u6280\u80fd\u6642 10% \u6a5f\u7387\u514d 3 \u79d2\u51b7\u537b', {}, 0.0000075],
    ['F', 'Frost', '\u971c\u51cd', '\u653b\u64ca 10% \u6a5f\u7387\u8b93\u76ee\u6a19\u7de9\u901f 3 \u79d2\uff08\u653b\u64ca\u9593\u9694 +1 \u79d2\uff09', {}, 0.00001],
    ['G', 'Guard', '\u5b88\u8b77', '\u6bcf 20 \u79d2\u5f97\u5230\u6700\u5927 HP 5% \u7684\u8b77\u76fe\uff08\u4e0d\u758a\u52a0\uff09', {}, 0.0000075],
    ['H', 'Hunt', '\u72e9\u7375', '\u6253\u5012\u602a\u7269\u5f8c 5 \u79d2\u5167\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +10%', {}, 0.00001],
    ['I', 'Iron', '\u92fc\u9435', '\u53d7\u5230\u7684\u7269\u7406\u50b7\u5bb3 \u22126%', {}, 0.00001],
    ['J', 'Judgment', '\u88c1\u6c7a', '\u5c0d\u982d\u76ee\u7684\u50b7\u5bb3 +8%', {}, 0.0000075],
    ['K', 'Knight', '\u9a0e\u58eb', '\u50ad\u5175\u53d7\u5230\u7684\u50b7\u5bb3 \u221210%\uff1b\u4f60\u7684\u50b7\u5bb3\u6e1b\u514d +3', { dr: 3 }, 0.0000075],
    ['L', 'Life', '\u751f\u547d', 'HP \u81ea\u7136\u56de\u5fa9\u91cf ×1.5', {}, 0.00001],
    ['M', 'Mana', '\u9b54\u529b', '\u9020\u6210\u50b7\u5bb3\u6642 5% \u6a5f\u7387\u5438\u6536\u81ea\u8eab\u6700\u5927 MP \u7684 3%\uff08\u56de\u5fa9 MP\uff09', {}, 0.00001],
    ['N', 'Night', '\u591c\u5e55', '\u8ff4\u907f\u6210\u529f\u6642\u56de\u5fa9\u6700\u5927 HP 2%', {}, 0.00001],
    ['O', 'Oath', '\u8a93\u7d04', '\u6bcf\u5834\u6230\u9b25\u7b2c\u4e00\u6b21 HP \u4f4e\u65bc 20% \u6642\uff0c\u56de\u5fa9\u6700\u5927 HP 30%', {}, 0.000005],
    ['P', 'Pierce', '\u7a7f\u900f', '\u653b\u64ca\u7121\u8996\u76ee\u6a19 15% \u7684\u50b7\u5bb3\u6e1b\u514d', {}, 0.000005],
    ['Q', 'Quake', '\u9707\u5730', '\u4e00\u822c\u653b\u64ca 8% \u6a5f\u7387\u5c0d\u5176\u4ed6\u6240\u6709\u602a\u7269\u9020\u6210\u9019\u4e00\u64ca 30% \u7684\u50b7\u5bb3', {}, 0.0000075],
    ['R', 'Rage', '\u72c2\u6012', 'HP \u6bcf\u5c11 10%\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +2%\uff08\u6700\u591a +18%\uff09', {}, 0.0000075],
    ['S', 'Swift', '\u75be\u98a8', '\u79fb\u52d5\u901f\u5ea6 +15%\u3001\u8ff4\u907f +4', { moveSpeedPct: 15, er: 4 }, 0.00001],
    ['T', 'Thunder', '\u96f7\u64ca', '\u653b\u64ca 8% \u6a5f\u7387\u8ffd\u52a0\u4e00\u9053\u96f7\uff0c\u9020\u6210\u7b49\u65bc\u9762\u677f\u9b54\u6cd5\u50b7\u5bb3\u7684\u50b7\u5bb3', {}, 0.0000075],
    ['U', 'Undying', '\u4e0d\u5c48', '\u53d7\u5230\u81f4\u547d\u50b7\u6642\u4fdd\u7559 1 HP\uff08\u6bcf 5 \u5206\u9418\u4e00\u6b21\uff09', {}, 0.000005],
    ['V', 'Venom', '\u5287\u6bd2', '\u653b\u64ca 15% \u6a5f\u7387\u8b93\u76ee\u6a19\u4e2d\u6bd2 5 \u79d2\uff0c\u6bcf\u79d2\u53d7\u5230\u9019\u4e00\u64ca 20% \u7684\u50b7\u5bb3', {}, 0.00001],
    ['W', 'Ward', '\u7d50\u754c', '\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 \u22128%', {}, 0.00001],
    ['X', 'Execute', '\u8655\u6c7a', '\u5c0d HP \u4f4e\u65bc 25% \u7684\u6575\u4eba\u50b7\u5bb3 +15%', {}, 0.000005],
    ['Y', 'Yield', '\u8c50\u6536', '\u6253\u5012\u602a\u7269\u6642\u91d1\u5e63 +10%\u3001\u7d93\u9a57 +5%', {}, 0.00001],
    ['Z', 'Zeal', '\u71b1\u5ff1', '\u6230\u9b25\u4e2d\u6bcf 10 \u79d2\u9020\u6210\u7684\u50b7\u5bb3 +2%\uff08\u6700\u591a +12%\uff09\uff0c\u96e2\u958b\u6230\u9b25\u6b78\u96f6', {}, 0.0000075]
  ];
  var idOf = function (L) { return 'afk_sigil_' + L; };
  var BY = {};
  LIST.forEach(function (s) {
    var id = idOf(s[0]), d = DB.items[id] || (DB.items[id] = {});
    BY[id] = s;
    ['mr', 'resFire', 'resWater', 'resWind', 'resEarth', 'resNone', 'extraHit', 'mdmg', 'mhp', 'extraDmg', 'dr', 'abnormalResist', 'potionBonus', 'mmp', 'meleeDmg', 'rangedDmg', 'er', 'atkSpdPct', 'str', 'dex', 'con', 'int', 'wis', 'magicHit', 'weightCap', 'moveSpeedPct', 'rangedHit'].forEach(function (k) { delete d[k]; });   
    Object.assign(d, { n: '\u8056\u7d0b\u300c' + s[0] + '\u300d' + s[1] + '\u30fb' + s[2], type: 'acc', slot: 'sigil', req: 'all', safe: 0, p: 3000, gachaWeight: 0, noEnhance: true, c: 'text-sky-300',
      img: 'assets/icons/items/' + id + '.png', afkSigil: s[0],
      d: '\u523b\u8457\u4e00\u500b\u5b57\u6bcd\u7684\u8056\u7d0b\u3002\u88dd\u5728\u8056\u7d0b\u6b04\u4f4d\uff08\u88dd\u5099\u8996\u7a97\u7b2c\u4e8c\u9801\u3001\u9805\u934a\u7684\u4f4d\u7f6e\uff09\uff0c\u53ea\u80fd\u88dd\u4e00\u500b\uff0c\u4e0d\u80fd\u5f37\u5316\u3002\u6548\u679c\uff1a' + s[3] + '\u3002' }, s[4]);
    try { if (typeof ITEM_WEIGHTS !== 'undefined' && ITEM_WEIGHTS[d.n] == null) ITEM_WEIGHTS[d.n] = 0; } catch (e) {}
  });
  try { if (typeof WEIGHT_COUNT_SLOTS !== 'undefined' && WEIGHT_COUNT_SLOTS.indexOf('sigil') < 0) WEIGHT_COUNT_SLOTS.push('sigil'); } catch (e) {}
  W.__afkSigilSlotOn = function (p) { return on(p) && (!T || T.enabled('sigil')); };

  var cur = function () { var p = P(), e = p && on(p) && p.eq && p.eq.sigil, s = e && BY[e.id]; return s ? s[0] : null; };
  var fire = function (L, detail) {
    if (!X) return; var s = BY[idOf(L)]; if (!s) return;
    X.pop('sig' + L, (DB.items[idOf(L)] || {}).img, '\u300c' + L + '\u300d' + s[2], '#7dd3fc', detail || {owner:P(),verb:'\u8056\u7d0b\u89f8\u767c'});
    X.note('sig' + L, '<span style="color:#7dd3fc">\u2720\u3010' + s[0] + ' ' + s[2] + '\u3011</span>' + esc(s[3]));
  };

  
  (function () {
    var o = W.__afkAoeCdFree;
    W.__afkAoeCdFree = function (sk, x) {
      try { if (o && o(sk, x)) return true; } catch (e) {}
      try { if (x && x === P() && cur() === 'E' && rnd() < 0.10) { fire('E'); return true; } } catch (e) {}
      return false;
    };
  })();
  
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob, kind) {
    var p = P(), L = cur(); if (!p || !L) return 1;
    if (ent === p) { if (L === 'I' && kind === 'phys') return 0.94; if (L === 'W' && kind === 'magic') return 0.92; return 1; }
    if (L === 'K' && (p.allies || []).indexOf(ent) >= 0) return 0.9;
    return 1;
  });
  
  if (typeof W._regenHP === 'function') {
    var oReg = W._regenHP;
    W._regenHP = function () { var p = P(), h0 = p ? p.hp : 0; var r = oReg.apply(this, arguments); try { if (p && cur() === 'L' && p.hp > h0) p.hp = Math.min(p.mhp, p.hp + Math.floor((p.hp - h0) * 0.5)); } catch (e) {} return r; };
    try { (0, eval)('_regenHP = window._regenHP'); } catch (e) {}
  }
  
  if (typeof W.dollFieldVal === 'function') {
    var oDoll = W.dollFieldVal;
    W.dollFieldVal = function (f) { var v = oDoll.apply(this, arguments); try { if (f === 'goldBonus' && cur() === 'Y') v = (Number(v) || 0) + 10; } catch (e) {} return v; };
    try { (0, eval)('dollFieldVal = window.dollFieldVal'); } catch (e) {}
  }
  if (typeof W.__afkTtmiExpMult === 'function') {
    var oExp = W.__afkTtmiExpMult;
    W.__afkTtmiExpMult = function (p) { var v = oExp.apply(this, arguments); try { if (p && p === P() && cur() === 'Y') v *= 1.05; } catch (e) {} return v; };
  }

  if (X) {
    var hunt = { until: 0 }, guard = { next: 0 }, oath = { used: false }, und = { at: -1e9 }, zeal = { start: -1 }, dots = [];
    var others = function (t) { return (mapState.mobs || []).filter(function (m) { return m && m !== t && !m._dead && m.curHp > 0; }); };
    X.on('dealt', function (actor, target, v, opt) {
      var p = P(), L = cur(); if (!p || actor !== p || !L) return v;
      var m = 1, pk = opt.packet;
      if (L === 'A' && pk && pk.ranged && rnd() < 0.12) { m *= 2; fire('A'); }
      if (L === 'H' && tk() < hunt.until) m *= 1.10;
      if (L === 'J' && target.boss) m *= 1.08;
      if (L === 'R') m *= 1 + Math.min(0.18, Math.floor((1 - (p.hp || 0) / (p.mhp || 1)) * 10) * 0.02);
      if (L === 'X' && target.hp > 0 && target.curHp < target.hp * 0.25) m *= 1.15;
      if (L === 'Z' && zeal.start >= 0) m *= 1 + Math.min(0.12, Math.floor((tk() - zeal.start) / 100) * 0.02);
      v = v * m;
      if (L === 'P' && target.dr > 0) v += Math.floor(target.dr * 0.15);
      if (L === 'B') { var heal = Math.floor(Math.min(v, Math.max(0, target.curHp)) * 0.02); if (heal > 0) p.hp = Math.min(p.mhp, p.hp + heal); }
      if (L === 'M' && rnd() < 0.05) { p.mp = Math.min(p.mmp, (p.mp || 0) + Math.floor((p.mmp || 0) * 0.03)); fire('M',{owner:p,kind:'mana',targets:[p],verb:'\u56de\u9b54'}); }
      if (L === 'D' && !target.boss && target.st && rnd() < 0.05) { target.st.stun = Math.max(target.st.stun || 0, 10); fire('D',{owner:p,kind:'strike',targets:[target],verb:'\u6688\u7729'}); }
      if (L === 'F' && target.st && rnd() < 0.10) { target.st.slow = Math.max(target.st.slow || 0, 30); fire('F',{owner:p,kind:'strike',targets:[target],verb:'\u7de9\u901f'}); }
      var base = v;
      if (L === 'C' && opt.kind === 'magic' && rnd() < 0.15) { var o = others(target); if (o.length) { X.hitMob(o[Math.floor(rnd() * o.length) % o.length], base * 0.5); fire('C'); } }
      if (L === 'Q' && pk && rnd() < 0.08) { var os = others(target); if (os.length) { os.forEach(function (x) { X.hitMob(x, base * 0.3); }); fire('Q'); } }
      if (L === 'T' && rnd() < 0.08) { var md = Math.floor(Number(p.d && p.d.magicDmg) || 0); if (md > 0) { v += md; fire('T'); } }
      if (L === 'V' && rnd() < 0.15) { dots.push({ m: target, left: 5, per: base * 0.2, next: tk() + 10 }); fire('V'); }
      return v;
    });
    X.on('kill', function () { if (cur() === 'H') hunt.until = tk() + 50; });
    X.on('evade', function () { var p = P(); if (p && cur() === 'N') { p.hp = Math.min(p.mhp, p.hp + Math.floor(p.mhp * 0.02)); fire('N'); } });
    X.on('death', function () {
      var p = P(); if (!p || cur() !== 'U' || tk() - und.at < 3000) return false;
      und.at = tk(); p.hp = 1; fire('U'); return true;
    });
    X.on('tick', function () {
      var p = P(), L = cur(), t = tk(), fight = X.inCombat();
      if (!fight) { oath.used = false; zeal.start = -1; }
      else if (zeal.start < 0) zeal.start = t;
      if (!p || !L || p.dead) { dots.length = 0; return; }
      if (L === 'G' && t >= guard.next) { guard.next = t + 200; if (fight) { X.shield.add(p.mhp * 0.05, Math.floor(p.mhp * 0.05)); fire('G',{owner:p,kind:'guard',targets:[p],verb:'\u8b77\u76fe'}); } }
      if (L === 'O' && fight && !oath.used && p.hp > 0 && p.hp < p.mhp * 0.2) { oath.used = true; p.hp = Math.min(p.mhp, p.hp + Math.floor(p.mhp * 0.3)); fire('O'); }
      for (var i = dots.length - 1; i >= 0; i--) {
        var d = dots[i]; if (!d.m || d.m._dead || !(d.m.curHp > 0) || d.left <= 0) { dots.splice(i, 1); continue; }
        if (t >= d.next) { d.next = t + 10; d.left--; X.hitMob(d.m, d.per); }
      }
    });
  }

  
  var soulNames = null;
  var isSoulBoss = function (m) {
    if (m._afkSoul) return true;
    if (!soulNames) { soulNames = {}; try { (W.__afkSoulStone ? W.__afkSoulStone.bosses() : []).forEach(function (id) { var d = DB.mobs[id]; if (d && d.n) soulNames[d.n] = 1; }); } catch (e) {} }
    return !!(m.boss && soulNames[m.n]);
  };
  var inDungeon = function () { try { return !!(W.AFK_CARD_COMBAT && W.AFK_CARD_COMBAT.inDungeon && W.AFK_CARD_COMBAT.inDungeon()); } catch (e) { return false; } };
  var TOTAL = LIST.reduce(function (s, x) { return s + x[5]; }, 0);
  if (X) X.on('kill', function (m) {
    var p = P(); if (!on(p) || m._afkSigilRoll || m._train || m.siegeEnemy || m.pledgeEnemy) return;
    m._afkSigilRoll = true;
    if (!(inDungeon() || isSoulBoss(m))) return;
    var mult = 1; try { mult = typeof partyRewardMult === 'function' ? partyRewardMult() : 1; } catch (e) {}
    if (rnd() >= TOTAL * mult) return;
    var r = rnd() * TOTAL, s = LIST[0];
    for (var i = 0; i < LIST.length; i++) { r -= LIST[i][5]; if (r < 0) { s = LIST[i]; break; } }
    gainItem(idOf(s[0]), 1, true, true);
    sys('<span class="font-bold" style="color:#7dd3fc">\u2720 ' + esc(m.n) + ' \u8eab\u4e0a\u6d6e\u51fa\u4e00\u679a\u8056\u7d0b\u2014\u2014\u300c' + s[0] + '\u300d' + s[1] + '\u30fb' + s[2] + '\uff08' + esc(s[3]) + '\uff09\u3002</span>');
  });

  
  var fee = function (kind) { var DC = W.__afkDiaCost; return DC ? DC.COST[kind === 'on' ? 'sigilOn' : 'sigilOff'] : 0; };
  var feeMiss = function (kind) { var DC = W.__afkDiaCost, d = fee(kind); var m = DC && d ? DC.check(d) : null; return m ? (kind === 'on' ? '\u88dd\u4e0a\u8056\u7d0b' : '\u62c6\u4e0b\u8056\u7d0b') + '\u8981' + DC.txt(d) + '\uff1a' + m + '\u3002' : null; };
  if (typeof W.equipItem === 'function') {
    var oEqS = W.equipItem;
    W.equipItem = function (item) {
      var p = P(), d = item && DB.items[item.id];
      if (!p || !on(p) || !d || d.slot !== 'sigil' || !p.eq) return oEqS.apply(this, arguments);
      if (p.eq.sigil && p.eq.sigil.uid === item.uid) return oEqS.apply(this, arguments);
      var m = feeMiss('on'); if (m) { sys('<span class="text-amber-300">' + m + '</span>'); return; }
      var before = p.eq.sigil, r = oEqS.apply(this, arguments);
      if (p.eq.sigil && p.eq.sigil !== before) W.__afkDiaCost.pay(fee('on'));
      return r;
    };
    try { (0, eval)('equipItem = window.equipItem'); } catch (e) {}
  }
  if (typeof W.unequipItem === 'function') {
    var oUnS = W.unequipItem;
    W.unequipItem = function (slot) {
      var p = P();
      if (slot !== 'sigil' || !p || !on(p) || !p.eq || !p.eq.sigil) return oUnS.apply(this, arguments);
      var m = feeMiss('off'); if (m) { sys('<span class="text-amber-300">' + m + '</span>'); return; }
      var r = oUnS.apply(this, arguments);
      if (!p.eq.sigil) W.__afkDiaCost.pay(fee('off'));
      return r;
    };
    try { (0, eval)('unequipItem = window.unequipItem'); } catch (e) {}
  }

  var api = W.__afkSigil = { LIST: LIST, TOTAL: TOTAL, idOf: idOf, cur: cur, inDungeon: inDungeon, isSoulBoss: isSoulBoss, roll: function () { return Math.random(); } };
})();

}catch(e){try{console.error("[pack] afk-sigil.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'scarab', name: '\u6210\u9577\u578b\u907a\u7269\uff1a\u65e5\u8f2a\u8056\u7532\u87f2', group: '\u904a\u6232\u5167\u5bb9', seal: true,
    desc: '\u8389\u5a1c\u514d\u8cbb\u7d66\u7684\u65b0\u624b\u907a\u7269\uff0c\u88dd\u5728\u8056\u7269\u683c\uff0c\u6253\u602a\u8207\u5b8c\u6210\u4efb\u52d9\u6210\u9577\u5230 100 \u7d1a\uff0c\u52a0\u57fa\u790e\u5c6c\u6027\u3001\u56db\u5c6c\u6027\u6297\u6027\u3001HP\uff0c\u9032\u5316\u5f8c\u518d\u52a0\u5bf5\u7269\u53ec\u559a\u7269\u8207\u7570\u5e38\u62b5\u6297' });
  if (T && !T.enabled('scarab')) return;
  if (typeof DB === 'undefined' || !DB.items) return;
  var X = W.__afkProc;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var on = function (p) { return !!(p && !p.classicMode); };
  var tk = function () { return (typeof state !== 'undefined' && state) ? (Number(state.ticks) || 0) : 0; };

  var ID = 'afk_scarab', NPC_ID = 'npc_afk_novice';
  var FORM = [null, { n: '\u6c89\u7761\u7684\u8056\u7532\u87f2', max: 49, c: '#d97706' }, { n: '\u5c55\u7fc5\u7684\u8056\u7532\u87f2', max: 74, c: '#cbd5e1' }, { n: '\u65e5\u8f2a\u8056\u7532\u87f2', max: 100, c: '#fbbf24' }];
  var K = 1900, POW = 1.2, BOSS_X = 20;
  var MS = { novice: 12500, trial: 25000, story: 7500, mastery: 15000, rank: 20000, region: 15000, event: 3750, eventDay: 5 };
  var need = function (lv) { return Math.round(K * Math.pow(lv, POW)); };
  

  var SUN_MAX = 30000, SUN_PCT = 0.05, SUN_SRC = { wb: '\u4e16\u754c\u738b', mb: '\u526f\u672c\u738b', raid: '\u591a\u4eba\u8a0e\u4f10' };
  var SUN_ELE = [['fire', 100, 5], ['water', 500, 3], ['wind', 1000, 3], ['earth', 1500, 3]], ELE_ZH = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730' };
  var isSun = function (p, s) { return !!(s && s.form >= 3 && s.lv >= 100 && (s.kh || (p && p.afkDimRift && p.afkDimRift.khepriEver))); };
  var capOf = function (p, s) { return s.form < 3 ? FORM[s.form].max : (isSun(p, s) ? SUN_MAX : 100); };
  var sunOf = function (lv) {
    lv = Math.max(100, Math.min(SUN_MAX, Number(lv) || 100));
    var ch = {};
    SUN_ELE.forEach(function (e) { if (lv >= e[1]) ch[e[0]] = Math.min(30, e[2] + Math.floor((lv - e[1]) / 100) * 0.5); });
    return { lv: lv, ch: ch, dmg: Math.min(30, Math.floor(lv / 1000)) };
  };
  var sunText = function (lv) {
    var o = sunOf(lv);
    return '\u592a\u967d\u795e\u62c9\u65bd\u653e\u6cd5\u8853\uff1a' + SUN_ELE.filter(function (e) { return o.ch[e[0]] != null; }).map(function (e) { return ELE_ZH[e[0]] + ' ' + o.ch[e[0]] + '%'; }).join('\u3001') + (o.dmg ? '\uff1b\u6cd5\u8853\u50b7\u5bb3 +' + o.dmg + '%' : '');
  };
  var STATS = ['str', 'dex', 'con', 'int', 'wis', 'cha'], RES4 = ['resFire', 'resWater', 'resWind', 'resEarth'];
  var fx = function (s) {
    var lv = Math.min(100, s.lv), o = { stat: Math.floor(lv / 10), res: Math.round(lv * 0.3 * 10) / 10, mhp: lv * 5, pet: 0, petDr: 0, abn: 0 };
    if (s.form >= 2) { o.pet = Math.round(Math.max(0, lv - 49) * 0.24 * 10) / 10; o.petDr = Math.floor(Math.max(0, lv - 49) * 0.12); }
    if (s.form >= 3) o.abn = Math.round(Math.max(0, lv - 74) * 0.6 * 10) / 10;
    return o;
  };
  
  
  var khepri = function (p, s) { try { return !!(p && s && s.lv >= 100 && s.form >= 3 && equipped(p) && (s.kh || (p.afkDimRift && p.afkDimRift.khepriEver))); } catch (e) { return false; } };
  var fxK = function (p, s) { var o = fx(s); if (!khepri(p, s)) return o; ['stat', 'res', 'mhp', 'pet', 'petDr', 'abn'].forEach(function (k) { o[k] = Math.round(o[k] * 1.2 * 10) / 10; }); o.stat = Math.floor(o.stat); o.mhp = Math.round(o.mhp); o.petDr = Math.floor(o.petDr); return o; };
  var fxText = function (o) {
    var t = ['\u529b\u91cf\u3001\u654f\u6377\u3001\u9ad4\u8cea\u3001\u667a\u529b\u3001\u7cbe\u795e\u3001\u9b45\u529b\u5404 +' + o.stat, '\u706b\u6c34\u98a8\u5730\u6297\u6027\u5404 +' + o.res, '\u6700\u5927 HP +' + o.mhp];
    if (o.pet) t.push('\u5bf5\u7269\u8207\u53ec\u559a\u7269\u7684\u50b7\u5bb3\u3001\u547d\u4e2d\u5404 +' + o.pet); if (o.petDr) t.push('\u5bf5\u7269\u50b7\u5bb3\u6e1b\u514d +' + o.petDr);
    if (o.abn) t.push('\u7570\u5e38\u72c0\u614b\u62b5\u6297 +' + o.abn + '%');
    return t.join('\u3001');
  };

  
  if (!DB.items[ID]) DB.items[ID] = { n: '\u65e5\u8f2a\u8056\u7532\u87f2', type: 'acc', slot: 'holy', req: 'all', safe: 0, p: 0, gachaWeight: 0, noEnhance: true, noTrade: true, noSell: true, noJunk: true, afkScarab: true,
    c: 'text-amber-300', img: 'assets/icons/items/afk_scarab_1.png', d: '\u8aaa\u8a71\u4e4b\u5cf6\u8389\u5a1c\u7d66\u7684\u6210\u9577\u578b\u907a\u7269\u3002\u88dd\u5728\u8056\u7269\u683c\uff08\u88dd\u5099\u8996\u7a97\u7b2c\u4e8c\u9801\u5de6\u4e0b\uff09\uff0c\u6253\u5012\u602a\u7269\u3001\u5b8c\u6210\u4efb\u52d9\u6703\u6210\u9577\u5230 100 \u7d1a\uff1bLv49\u3001Lv74 \u6642\u5728\u8389\u5a1c\u90a3\u88e1\u514d\u8cbb\u9032\u5316\uff0cLv100 \u5728\u8389\u5a1c\u90a3\u88e1\u63db\u6210\u592a\u967d\u795e\u51f1\u5e03\u5229\u3002' };
  try { if (typeof ITEM_WEIGHTS !== 'undefined' && ITEM_WEIGHTS[DB.items[ID].n] == null) ITEM_WEIGHTS[DB.items[ID].n] = 0; } catch (e) {}
  try { if (typeof WEIGHT_COUNT_SLOTS !== 'undefined' && WEIGHT_COUNT_SLOTS.indexOf('holy') < 0) WEIGHT_COUNT_SLOTS.push('holy'); } catch (e) {}

  var store = function (p) { if (!p.afkScarab || typeof p.afkScarab !== 'object') p.afkScarab = { got: false, lv: 1, exp: 0, form: 1, ms: 0, weSeen: -1, weDay: '', weToday: 0 }; var s = p.afkScarab; if (s.sg == null) s.sg = (Number(s.lv) || 0) <= 1000 ? sigOf(s.lv) : 'old'; return s; };
  
  
  var sigOf = function (lv) { var str = 'ra|' + (Math.floor(Number(lv) || 0)) + '|kp7-sun', h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };
  var legit = function (p) { var s = store(p); return !(s.lv > 100) || s.sg === sigOf(s.lv); };
  var effLv = function (p) { var s = store(p); return legit(p) ? s.lv : Math.min(100, s.lv); };
  var owns = function (p) { if (!p) return false; if (p.eq && p.eq.holy && p.eq.holy.id === ID) return true; return (p.inv || []).some(function (i) { return i && i.id === ID; }); };
  var equipped = function (p) { return !!(p && on(p) && p.eq && p.eq.holy && p.eq.holy.id === ID); };
  
  var active = function (p) { return equipped(p) && !(W.__afkTpBad && W.__afkTpBad(p, 'scarab')); };
  W.__afkScarabOwns = function (p) { return on(p) && owns(p); };   

  
  var sync = function () {
    var p = P(), d = DB.items[ID]; if (!d) return;
    STATS.concat(RES4, ['mhp', 'petDmgAll', 'petHitAll', 'summonDmg', 'summonHit', 'abnormalResist']).forEach(function (k) { delete d[k]; });
    if (!p || !on(p)) return;
    if (W.__afkTpBad && W.__afkTpBad(p, 'scarab')) return;
    var s = store(p), o = fxK(p, s), kp = khepri(p, s);
    try { if (p.afkDimRift || kp) { (p.afkDimRift = p.afkDimRift || {}).khepri = kp; if (kp) p.afkDimRift.khepriEver = 1; } } catch (e) {}
    STATS.forEach(function (k) { if (o.stat) d[k] = o.stat; });
    RES4.forEach(function (k) { if (o.res) d[k] = Math.floor(o.res); });
    if (o.mhp) d.mhp = o.mhp;
    if (o.pet) { d.petDmgAll = Math.floor(o.pet); d.petHitAll = Math.floor(o.pet); d.summonDmg = Math.floor(o.pet); d.summonHit = Math.floor(o.pet); }
    if (o.abn) d.abnormalResist = o.abn;
    d.img = 'assets/icons/items/afk_scarab_' + s.form + '.png';
    d.n = (kp ? '\u592a\u967d\u795e\u51f1\u5e03\u5229' : FORM[s.form].n) + ' Lv' + s.lv;
    d.d = '\u6210\u9577\u578b\u907a\u7269\u3002\u88dd\u5728\u8056\u7269\u683c\uff08\u88dd\u5099\u8996\u7a97\u7b2c\u4e8c\u9801\u5de6\u4e0b\uff09\u624d\u6703\u6210\u9577\u3001\u624d\u6709\u6548\u679c\u3002\u76ee\u524d\uff1a' + fxText(o) + '\u3002' + (s.form < 3 ? 'Lv' + FORM[s.form].max + ' \u6642\u5728\u8aaa\u8a71\u4e4b\u5cf6\u8389\u5a1c\u90a3\u88e1\u514d\u8cbb\u9032\u5316\u3002' : (!kp && !s.kh ? 'Lv100 \u6642\u5728\u8aaa\u8a71\u4e4b\u5cf6\u8389\u5a1c\u90a3\u88e1\u63db\u6210\u592a\u967d\u795e\u51f1\u5e03\u5229\u3002' : (isSun(p, s) ? '\u7b49\u7d1a\u4e0a\u9650 ' + SUN_MAX.toLocaleString() + '\u3002' + sunText(s.lv) + '\uff08\u8981\u6709\u7e7c\u627f\u7e41\u661f 1 \u968e\uff09\u3002' : '')));
  };
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () { try { sync(); } catch (e) {} return oRe.apply(this, arguments); };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }
  if (typeof W.petDerive === 'function') {
    var oPD = W.petDerive;
    W.petDerive = function () { var r = oPD.apply(this, arguments); try { var p = P(); if (r && active(p)) { var o = fxK(p, store(p)); if (o.petDr) r.dr = (r.dr || 0) + o.petDr; } } catch (e) {} return r; };
    
    
    var oPDc = W.petDerive, pdC = new WeakMap(); W.__afkPdStat = { hit: 0, miss: 0 };
    W.petDerive = function (pet) {
      var S = (typeof state !== 'undefined') ? state : null;
      if (!S || !S.inTick || !pet || typeof pet !== 'object') return oPDc.apply(this, arguments);
      var who = (typeof player !== 'undefined') ? player : null, c = pdC.get(pet);
      if (c && c.t === S.ticks && c.who === who && c.lv === pet.lv && c.form === pet.form && c.eq === (pet.eq && pet.eq.arm)) { W.__afkPdStat.hit++; return Object.assign({}, c.r); }
      W.__afkPdStat.miss++;
      var r = oPDc.apply(this, arguments);
      if (r && typeof r === 'object') pdC.set(pet, { t: S.ticks, who: who, lv: pet.lv, form: pet.form, eq: pet.eq && pet.eq.arm, r: Object.assign({}, r) });
      return r;
    };
    try { (0, eval)('petDerive = window.petDerive'); } catch (e) {}
  }

  
  
  var icon = function (p, form) { try { var B = W.LineageBloodline; if (B && B.ra && B.ra(p)) return 'assets/icons/items/afk_scarab_ra.png'; } catch (e) {} return 'assets/icons/items/afk_scarab_' + form + '.png'; };
  var fire = function (text) { var p = P(); if (X && p) X.pop('scarab', icon(p, store(p).form), text, FORM[store(p).form].c); };
  var levelUp = function (p) {
    var s = store(p), up = 0;
    var cap = capOf(p, s);
    var ok0 = legit(p);
    while (s.lv < cap && s.exp >= need(s.lv)) { s.exp -= need(s.lv); s.lv++; up++; }
    if (up && ok0) s.sg = sigOf(s.lv);
    if (up) {
      fire('Lv ' + s.lv);
      sys('<span style="color:' + FORM[s.form].c + ';font-weight:bold">\ud83e\udeb2 ' + (isSun(p, s) ? '\u592a\u967d\u795e' : FORM[s.form].n) + '\u5347\u5230 Lv' + s.lv + '\u3002</span>' + (s.lv >= FORM[s.form].max && s.form < 3 ? '<span class="text-amber-300">\uff08\u53ef\u4ee5\u5230\u8aaa\u8a71\u4e4b\u5cf6\u8389\u5a1c\u90a3\u88e1\u9032\u5316\u4e86\uff09</span>' : ''));
      try { recomputeStats(); } catch (e) {}
    }
    return up;
  };
  var addExp = function (p, n) { if (!p || !(n > 0)) return; var s = store(p); s.exp += Math.floor(n); levelUp(p); };
  
  
  var MERC_K = 'afk_merc_scarab_v1', MERC_PCT = 0.3;
  
  var SHARE_T = [[600, 1], [500, 0.9], [400, 0.8], [300, 0.7], [200, 0.6], [100, 0.5], [50, 0.4]];
  var mercPct = function () { var p = P(), n = 0; try { n = W.LineageGrowth ? Number(W.LineageGrowth.pct(p, 'sunShare')) || 0 : 0; } catch (e) {} for (var i = 0; i < SHARE_T.length; i++) if (n >= SHARE_T[i][0]) return SHARE_T[i][1]; return MERC_PCT; };
  var mq = function () { try { return JSON.parse(localStorage.getItem(MERC_K) || '{}') || {}; } catch (e) { return {}; } };
  var mqw = function (q) { try { localStorage.setItem(MERC_K, JSON.stringify(q)); } catch (e) {} };
  var mid = function (a) { return String(a._slot) + '|' + String(a.enSeed || ''); };
  var mercOk = function (a) { return !!(a && a._slot != null && !a._downed && !a.classicMode && a.eq && a.eq.holy && a.eq.holy.id === ID); };
  var mercGain = function (n) { var p = P(); if (!p || !(n > 0)) return; var k = mercPct(); (p.allies || []).forEach(function (a) { if (mercOk(a)) a._sunGained = (Number(a._sunGained) || 0) + n * k; }); };
  var mercBank = function (a) {
    if (!a || !(Number(a._sunGained) > 0) || a._slot == null) return;
    var q = mq(), k = mid(a), e = q[k] && typeof q[k] === 'object' ? q[k] : { x: 0 };
    e.x = (Number(e.x) || 0) + Math.floor(a._sunGained); q[k] = e; mqw(q); a._sunGained = 0;
  };
  var mercClaim = function () {
    var p = P(); if (!p || !on(p) || typeof currentSlot === 'undefined' || currentSlot == null) return;
    var q = mq(), k = String(currentSlot) + '|' + String(p.enSeed || ''), e = q[k], v = e ? Math.floor(Number(e.x) || 0) : 0; if (!(v > 0)) return;
    if (!owns(p)) return;   
    e.x = 0; q[k] = e; mqw(q);
    addExp(p, v); sys('<span style="color:#fbbf24">\ud83e\udeb2 \u7576\u50ad\u5175\u6642\u8056\u7532\u87f2\u7d2f\u7a4d\u7684\u6210\u9577\u7d93\u9a57 ' + v.toLocaleString() + ' \u5df2\u52a0\u9032\u4f86\u3002</span>');
    try { saveGame(); } catch (er) {}
  };
  var twDay = function () { return new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10); };
  
  W.__afkSunExp = function (src) {
    var p = P(); if (!p || !on(p) || !SUN_SRC[src]) return 0;
    try {   
      var d0 = twDay(), q = mq(), dirty = false;
      (p.allies || []).forEach(function (a) {
        if (!mercOk(a)) return; var as = a.afkScarab; if (!as || !isSun(a, as) || as.lv >= SUN_MAX) return;
        var k = mid(a), e = q[k] && typeof q[k] === 'object' ? q[k] : { x: 0 };
        if (e.d !== d0) { e.d = d0; e.g = {}; } e.g = e.g || {}; if (e.g[src]) return;
        e.g[src] = 1; a._sunGained = (Number(a._sunGained) || 0) + Math.floor(need(as.lv) * SUN_PCT); q[k] = e; dirty = true;
      });
      if (dirty) mqw(q);
    } catch (e) {}
    if (!equipped(p)) return 0;
    if (W.__afkTpBad && W.__afkTpBad(p, 'scarab')) return 0;
    var s = store(p); if (!isSun(p, s) || s.lv >= SUN_MAX) return 0;
    var d = twDay(); if (s.sunDay !== d) { s.sunDay = d; s.sunGot = {}; }
    s.sunGot = s.sunGot || {}; if (s.sunGot[src]) return 0;
    s.sunGot[src] = 1;
    var n = Math.floor(need(s.lv) * SUN_PCT);
    sys('<span style="color:#fbbf24;font-weight:bold">\u2600\ufe0f \u592a\u967d\u795e\u5f9e' + SUN_SRC[src] + '\u7684\u6230\u9b25\u5f97\u5230\u6210\u9577\u7d93\u9a57 ' + n.toLocaleString() + '\uff08\u9019\u4e00\u7d1a\u7684 5%\uff09\u3002</span>');
    addExp(p, n);
    try { saveGame(); } catch (e) {}
    return n;
  };
  var today = function () { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  
  var CLS_TRIAL = /^(royal|knight|elf|mage|dark|dragon|illusion|warrior)\d+$/;
  var msTotal = function (p) {
    var n = 0, det = { novice: 0, trial: 0, story: 0, mastery: 0, rank: 0, region: 0 };
    try { if (p.afkNovQ && p.afkNovQ.st === 2) det.novice = 1; } catch (e) {}
    try { Object.keys(p.trialQ || {}).forEach(function (k) { if (p.trialQ[k] === 2) { if (CLS_TRIAL.test(k)) det.trial++; else det.story++; } }); } catch (e) {}
    try { if (p.mastery) det.mastery = 1; } catch (e) {}
    try { var H = W.__afkHunter, pts = Number(p.afkHunter && p.afkHunter.pts) || 0; if (H && H.RANKS) H.RANKS.forEach(function (r, i) { if (i > 0 && pts >= r[1]) det.rank++; }); } catch (e) {}
    try { var st = p.afkRb && p.afkRb.stats; if (st) Object.keys(st).forEach(function (k) { if (st[k] && st[k].kills > 0) det.region++; }); } catch (e) {}
    n = det.novice * MS.novice + det.trial * MS.trial + det.story * MS.story + det.mastery * MS.mastery + det.rank * MS.rank + det.region * MS.region;
    return { n: n, det: det };
  };
  var weKills = function (p) { var st = p.afkWe && p.afkWe.stats, n = 0; if (st) Object.keys(st).forEach(function (k) { n += (st[k] && st[k].kills) || 0; }); return n; };
  var checkMs = function (p) {
    if (!p || !on(p) || !store(p).got) return;
    var s = store(p), m = msTotal(p).n;
    if (m > s.ms) { var d = m - s.ms; s.ms = m; addExp(p, d); sys('<span style="color:#fbbf24">\ud83e\udeb2 \u8056\u7532\u87f2\u5f9e\u4f60\u5b8c\u6210\u7684\u4e8b\u8e5f\u5f97\u5230\u6210\u9577\u7d93\u9a57 ' + d.toLocaleString() + '\u3002</span>'); }
    var wk = weKills(p);
    if (s.weSeen < 0) s.weSeen = wk;
    if (wk > s.weSeen) {
      if (s.weDay !== today()) { s.weDay = today(); s.weToday = 0; }
      var c = Math.min(wk - s.weSeen, Math.max(0, MS.eventDay - s.weToday)); s.weSeen = wk;
      if (c > 0) { s.weToday += c; addExp(p, c * MS.event); }
    }
  };
  
  
  var SHROOM_MAP = 'growth_mushroom', SHROOM_MOB = 'growth_mushroom_1000', SHROOM_PCT = 0.0035;   
  var raGain = function (p, m) {
    var base = (Number(m.lv) || 1) * (m.boss ? BOSS_X : 1);
    try {
      if (typeof mapState === 'undefined' || mapState.current !== SHROOM_MAP) return base;
      var pl = p || P(), s = pl && store(pl); if (!s || !isSun(pl, s) || !(W.__afkRaOn && W.__afkRaOn(pl))) return base;   
      var e = Number(DB.mobs[SHROOM_MOB] && DB.mobs[SHROOM_MOB].exp) || 0, k = s.lv < 10000 ? SHROOM_PCT : s.lv < 20000 ? 0.00175 : 0.0007;   
      return Math.max(base, Math.floor(e * k));
    } catch (e2) { return base; }
  };
  

  var tally = W.__afkScarabTally = { own: 0, merc: 0 };
  var batch = function (own, merc) {
    var p = P(), r = { own: 0, merc: 0 }; if (!p || !on(p)) return r;
    own = Math.floor(Number(own) || 0); merc = Math.floor(Number(merc) || 0);
    if (own > 0 && equipped(p)) { addExp(p, own); r.own = own; }
    if (merc > 0) { mercGain(merc); r.merc = merc; }
    return r;
  };
  if (X) {
    X.on('kill', function (m) {
      var p = P(); if (!equipped(p) || !m || m._train || m.siegeEnemy || m.pledgeEnemy || (typeof state !== 'undefined' && state.riftRun)) return;
      var g = raGain(p, m); tally.own += g; addExp(p, g);
    });
    X.on('kill', function (m) {   
      var p = P(); if (!on(p) || !m || m._train || m.siegeEnemy || m.pledgeEnemy || (typeof state !== 'undefined' && state.riftRun)) return;
      var g = raGain(null, m); tally.merc += g; mercGain(g);
    });
    var nextMs = 0;
    X.on('tick', function () { var t = tk(); if (t < nextMs) return; nextMs = t + 600; try { checkMs(P()); } catch (e) {} });
  }

  
  var claim = function () {
    var p = P(); if (!on(p)) return false; var s = store(p);
    if (s.got && owns(p)) return false;
    s.got = true; gainItem(ID, 1, true, true);
    if (W.__afkNoviceGuide) W.__afkNoviceGuide.equipNew((p.inv || []).filter(function (x) { return x && x.id === ID; }).pop());
    sys('<span style="color:#fbbf24;font-weight:bold">\ud83e\udeb2 \u8389\u5a1c\u628a\u4e00\u96bb\u6c89\u7761\u7684\u8056\u7532\u87f2\u653e\u5230\u4f60\u624b\u4e0a\uff1a\u300c\u88dd\u5728\u8056\u7269\u683c\uff0c\u7260\u6703\u8ddf\u4f60\u4e00\u8d77\u9577\u5927\u3002\u300d</span>');
    checkMs(p); try { recomputeStats(); saveGame(); } catch (e) {}
    return true;
  };
  var canKhepri = function (p, s) { return s.form >= 3 && s.lv >= 100 && !s.kh && !(p.afkDimRift && p.afkDimRift.khepriEver); };
  var evolve = function () {
    var p = P(); if (!on(p)) return false; var s = store(p);
    if (canKhepri(p, s)) {   
      s.kh = 1; fire('\u592a\u967d\u795e\u51f1\u5e03\u5229');
      sys('<span style="color:#fbbf24;font-weight:bold">\ud83e\udeb2 \u65e5\u8f2a\u8056\u7532\u87f2\u71c3\u8d77\u91d1\u8272\u7684\u5149\u2014\u2014\u6210\u70ba\u300c\u592a\u967d\u795e\u51f1\u5e03\u5229\u300d\u3002</span>' + (equipped(p) ? '' : '<span class="text-amber-300">\uff08\u8981\u88dd\u5728\u8056\u7269\u683c\u624d\u6709\u6548\u679c\uff09</span>'));
      try { recomputeStats(); saveGame(); } catch (e) {}
      return true;
    }
    if (s.form >= 3 || s.lv < FORM[s.form].max) return false;
    s.form++; levelUp(p);
    fire(FORM[s.form].n);
    sys('<span style="color:' + FORM[s.form].c + ';font-weight:bold">\ud83e\udeb2 \u8056\u7532\u87f2\u5c55\u958b\u4e86\u7fc5\u8180\u2014\u2014\u9032\u5316\u6210\u300c' + FORM[s.form].n + '\u300d\u3002</span>');
    try { recomputeStats(); saveGame(); } catch (e) {}
    return true;
  };

  
  var section = function (p) {
    var s = store(p), o = fx(s), f = FORM[s.form], nx = s.form < 3 ? fx({ lv: FORM[s.form].max + 1, form: s.form + 1 }) : null, m = msTotal(p).det;
    var sun = isSun(p, s), cap = capOf(p, s);
    var pct = s.lv >= cap ? 100 : Math.min(100, Math.floor(s.exp / need(s.lv) * 100));
    var btn = function (act, label, ok) { return '<button class="btn ' + (ok ? 'bg-amber-800 hover:bg-amber-700' : 'bg-slate-700 opacity-60') + ' py-1.5 px-3 font-bold" data-afk-sc="' + act + '"' + (ok ? '' : ' disabled') + '>' + label + '</button>'; };
    var h = '<div id="afk-scarab-box" style="margin:10px 16px;padding:10px 12px;border:1px solid #8a6a2a;border-radius:8px;background:linear-gradient(135deg,rgba(120,80,20,.25),rgba(30,27,36,.9) 60%)">'
      + '<div style="font-weight:bold;color:#fde68a;margin-bottom:6px">\ud83e\udeb2 \u65e5\u8f2a\u8056\u7532\u87f2\uff08\u6210\u9577\u578b\u907a\u7269\uff09</div>';
    if (!s.got || !owns(p)) return h + '<div class="text-sm text-slate-300">\u7d66\u65b0\u624b\u7528\u7684\u6210\u9577\u578b\u8056\u7269\uff1a\u88dd\u5728\u8056\u7269\u683c\uff08\u88dd\u5099\u8996\u7a97\u7b2c\u4e8c\u9801\u5de6\u4e0b\uff09\uff0c\u6253\u602a\u3001\u5b8c\u6210\u4efb\u52d9\u6703\u4e00\u8d77\u6210\u9577\u5230 100 \u7d1a\u3002</div><div class="mt-2">' + btn('claim', s.got ? '\u518d\u9818\u4e00\u96bb\uff08\u539f\u672c\u7684\u4e0d\u898b\u4e86\uff09' : '\u9818\u53d6\u65e5\u8f2a\u8056\u7532\u87f2', true) + '</div></div>';
    h += '<div style="display:flex;gap:10px;align-items:center"><img src="' + icon(P(), s.form) + '" style="width:56px;height:56px;border-radius:10px">'
      + '<div style="flex:1;min-width:0"><div style="font-weight:bold;color:' + f.c + '">' + (sun ? '\u592a\u967d\u795e\u51f1\u5e03\u5229' : f.n) + '\u3000Lv' + s.lv.toLocaleString() + (s.lv >= f.max && s.form < 3 ? '\uff08\u53ef\u4ee5\u9032\u5316\uff09' : '') + '</div>'
      + '<div style="height:8px;border-radius:4px;background:#1f2937;overflow:hidden;margin-top:4px"><div style="height:100%;width:' + pct + '%;background:linear-gradient(90deg,#b45309,#fbbf24)"></div></div>'
      + '<div class="text-xs text-slate-400 mt-1">' + (s.lv >= cap ? (sun ? '\u5df2\u7d93\u5230\u9054\u4e0a\u9650' : (s.form >= 3 ? '\u5df2\u7d93\u6eff\u7d1a\uff0c\u53ef\u4ee5\u63db\u6210\u592a\u967d\u795e' : '\u5df2\u7d93\u6eff\u7d1a')) : '\u6210\u9577\u7d93\u9a57 ' + Math.floor(s.exp).toLocaleString() + '\uff0f' + need(s.lv).toLocaleString()) + (equipped(p) ? '' : '\u3000<span class="text-rose-300">\uff08\u6c92\u88dd\u5728\u8056\u7269\u683c\uff0c\u4e0d\u6703\u6210\u9577\uff09</span>') + '</div></div></div>'
      + '<div class="text-sm mt-2">\u76ee\u524d\uff1a' + esc(fxText(o)) + '</div>'
      + (nx ? '<div class="text-xs text-slate-400 mt-1">\u9032\u5316\u5f8c\uff08Lv' + (FORM[s.form].max + 1) + '\uff09\uff1a' + esc(fxText(nx)) + '</div>' : '')
      + (s.form < 3 ? '<div class="mt-2">' + btn('evolve', '\u9032\u5316\u6210\u300c' + FORM[s.form + 1].n + '\u300d', s.lv >= f.max) + '</div>'
        : (s.kh || (p.afkDimRift && p.afkDimRift.khepriEver) ? '<div class="text-sm mt-2" style="color:#fbbf24">\u5df2\u7d93\u6210\u70ba\u592a\u967d\u795e\u51f1\u5e03\u5229\uff08\u6578\u503c ×1.2\uff09\u3002\u7b49\u7d1a\u4e0a\u9650\u958b\u5230 ' + SUN_MAX.toLocaleString() + '\uff1b\u57fa\u790e\u6578\u503c\u7167 Lv100 \u7b97\u3002</div>'
          + '<div class="text-xs mt-1" style="color:#fde68a">' + esc(sunText(s.lv)) + '\uff08\u8981\u6709\u7e7c\u627f\u7e41\u661f 1 \u968e\uff09</div>'
          + '<div class="text-xs text-slate-400 mt-1">\u6bcf 100 \u7d1a\u65bd\u653e\u6a5f\u7387 +0.5%\uff1bLv500\u30011000\u30011500 \u5404\u591a\u4e00\u7a2e\u5c6c\u6027\uff08\u5f9e 3% \u8d77\uff09\uff1b\u55ae\u4e00\u5c6c\u6027\u6700\u591a 30%\uff1b\u6bcf 1,000 \u7d1a\u6cd5\u8853\u50b7\u5bb3 +1%\uff08\u6700\u591a +30%\uff09\u3002\u4e16\u754c\u738b\u3001\u526f\u672c\u738b\u3001\u591a\u4eba\u8a0e\u4f10\u6bcf\u5929\u5404\u7b2c\u4e00\u5834\u7d66\u9019\u4e00\u7d1a\u7d93\u9a57\u7684 5%' + (s.sunDay === twDay() && s.sunGot ? '\uff08\u4eca\u5929\u5df2\u9818\uff1a' + (Object.keys(s.sunGot).map(function (k) { return SUN_SRC[k]; }).join('\u3001') || '\u7121') + '\uff09' : '') + '\u3002</div>'
          : '<div class="mt-2">' + btn('evolve', '\u63db\u6210\u300c\u592a\u967d\u795e\u51f1\u5e03\u5229\u300d', s.lv >= 100) + '<span class="text-xs text-slate-400 ml-2">Lv100 \u624d\u80fd\u63db\uff1b\u6578\u503c ×1.2</span></div>'))
      + '<div class="text-xs text-slate-300 mt-2">\u6210\u9577\u7d93\u9a57\uff1a\u6253\u5012\u602a\u7269\uff1d\u602a\u7269\u7b49\u7d1a\uff08\u982d\u76ee ×' + BOSS_X + '\uff09\u3002\u91cc\u7a0b\u7891\uff1a\u65b0\u624b\u4efb\u52d9 ' + (m.novice ? '\u2705' : '\u2b1c') + '\u3001\u8077\u696d\u8a66\u7149 ' + m.trial + ' \u500b\u3001\u5287\u60c5 ' + m.story + ' \u7ae0\u3001\u7cbe\u901a\u4efb\u52d9 ' + (m.mastery ? '\u2705' : '\u2b1c') + '\u3001\u5192\u96aa\u8005\u7b49\u7d1a ' + m.rank + ' \u7d1a\u3001\u5730\u5340\u9738\u4e3b\u9996\u6bba ' + m.region + ' \u500b\u5730\u5340\u3001\u4e16\u754c\u4e8b\u4ef6\u4eca\u5929 ' + (s.weDay === today() ? s.weToday : 0) + '\uff0f' + MS.eventDay + ' \u6b21\u3002</div>'
      + '</div>';
    return h;
  };
  var paint = function () {
    var p = P(), host = document.getElementById('interaction-content'); if (!p || !host || !on(p)) return;
    var old = host.querySelector('#afk-scarab-box'); if (old) old.remove();
    checkMs(p);
    var wrap = document.createElement('div'); wrap.innerHTML = section(p); var box = wrap.firstChild; host.appendChild(box);
    box.querySelectorAll('[data-afk-sc]').forEach(function (b) { b.onclick = function () { var a = b.getAttribute('data-afk-sc'); if (a === 'claim') claim(); else if (a === 'evolve') evolve(); paint(); }; });
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) { var r = oNpc.apply(this, arguments); try { if (npcId === NPC_ID) paint(); } catch (e) { console.warn('[AFK-scarab]', e); } return r; };
  }
  ['_settleAllyExp', '_settleAllyExpDirect'].forEach(function (fn) {
    if (typeof W[fn] !== 'function') return; var o = W[fn];
    W[fn] = function (ally) { try { mercBank(ally); } catch (e) {} return o.apply(this, arguments); };
    try { (0, eval)(fn + ' = window.' + fn); } catch (e) {}
  });
  if (typeof W.loadGame === 'function') { var oLoadS = W.loadGame; W.loadGame = function () { var r = oLoadS.apply(this, arguments); setTimeout(function () { try { mercClaim(); } catch (e) {} }, 700); return r; }; }
  W.__afkScarab = { legit: legit, effLv: effLv, mercPct: mercPct, mercBank: mercBank, mercClaim: mercClaim, MERC_PCT: MERC_PCT, SUN_MAX: SUN_MAX, isSun: isSun, capOf: capOf, sunOf: sunOf, sunText: sunText, ID: ID, FORM: FORM, MS: MS, K: K, POW: POW, BOSS_X: BOSS_X, need: need, fx: fx, fxText: fxText, store: store, owns: owns, equipped: equipped, active: active, claim: claim, evolve: evolve, addExp: function (p, n) { var s = store(p), l0 = s.lv; addExp(p, n); if (s.lv > Math.max(100, l0)) s.sg = 'ext'; }  , msTotal: msTotal, checkMs: checkMs, sync: sync, paint: paint, batch: batch };
})();

}catch(e){try{console.error("[pack] afk-scarab.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'balance1102', name: '11/02 \u6230\u9b25\u5e73\u8861\uff08\u4e09\u91cd\u77e2\u905e\u6e1b\u3001\u65b0\u624b\u4fdd\u969c\u3001\u5927\u968a\u4f0d\u602a\u7269\u5f37\u5316\uff09', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u5922\u57df\u93e1\u4e09\u91cd\u77e2\u7b2c 4 \u7bad\u8d77\u905e\u6e1b\uff1bLv1\uff5e49\uff08\u672a\u8f49\u751f\uff09\u7d93\u9a57 +50%\u3001\u91d1\u5e63 +30%\u3001\u85e5\u6c34 +30%\uff1b9 \u4eba\u4ee5\u4e0a\u6bcf\u591a 1 \u4eba\u602a\u7269 HP \u8207\u50b7\u5bb3 +7%\uff0816 \u4eba ×1.56\uff09' });
  var on = function () { return !T || T.enabled('balance1102'); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var classic = function () { var p = P(); return !!(p && p.classicMode); };
  var act = function () { return on() && P() && !classic(); };
  var tk = function () { return (typeof state !== 'undefined' && state && state.ticks) || 0; };
  var wrapG = function (name, mk) { if (typeof W[name] !== 'function') return false; var o = W[name]; W[name] = mk(o); try { (0, eval)(name + ' = window.' + name); } catch (e) {} return true; };
  var mirror = function () { try { return !!(W.__afkDreamHell && W.__afkDreamHell.on()); } catch (e) { return false; } };

  
  var TRI = { id: 'sk_elf_triple', full: 3, step: 0.10, min: 0.30 };
  var tri = null;   
  var triMult = function (n) { return n <= TRI.full ? 1 : Math.max(TRI.min, 1 - TRI.step * (n - TRI.full)); };
  var withTri = function (actor, sid, fn, self, args) {
    if (!(act() && sid === TRI.id && mirror())) return fn.apply(self, args);
    var prev = tri; tri = { a: actor, n: 0 };
    try { return fn.apply(self, args); } finally { tri = prev; }
  };
  wrapG('castSkillInner', function (o) { return function (skId) { return withTri(P(), skId, o, this, arguments); }; });
  wrapG('allyCastPhysicalSkill', function (o) { return function (ally, sk) { var sid = (sk && typeof DB !== 'undefined' && DB.skills && sk === DB.skills[TRI.id]) ? TRI.id : null; return withTri(ally, sid, o, this, arguments); }; });
  W.__afkTripleArrowMult = function (actor, opt) {
    if (!tri || tri.a !== actor || (opt && opt.second)) return 1;
    tri.n++; return triMult(tri.n);
  };

  
  var PH = { win: 10, step: 0.30, min: 0.10 };
  var phLog = new WeakMap();
  W.__afkPhantomDecay = function (actor) {
    if (!act() || !actor) return 1;
    var t = tk(), list = (phLog.get(actor) || []).filter(function (x) { return t - x < PH.win; });
    var m = Math.max(PH.min, 1 - PH.step * list.length);
    list.push(t); phLog.set(actor, list);
    return m;
  };

  
  var NOV = { maxLv: 49, exp: 0.5, gold: 30, pot: 30 };
  var novice = function (p) { p = p || P(); return !!(act() && p === P() && (p.lv || 1) <= NOV.maxLv && !(p.rebirth > 0)); };
  W.__afkNoviceGuard = novice;
  wrapG('__afkTtmiExpMult', function (o) { return function (p) { var v = o.apply(this, arguments); try { if (novice(p)) v *= 1 + NOV.exp; } catch (e) {} return v; }; });
  wrapG('dollFieldVal', function (o) { return function (f) { var v = o.apply(this, arguments); try { if (f === 'goldBonus' && novice()) v = (Number(v) || 0) + NOV.gold; } catch (e) {} return v; }; });
  wrapG('playerEquipPotionBonusPct', function (o) { return function () { var v = o.apply(this, arguments); try { if (novice()) v = (Number(v) || 0) + NOV.pot; } catch (e) {} return v; }; });

  
  var PTY = { base: 8, per: 0.07, cap: 16 };   
  var partySize = function () { var p = P(); return p ? Math.min(PTY.cap, 1 + GiranPartyView.combatAllies(p).filter(Boolean).length) : 1; };
  var ptyMult = function () { return act() ? 1 + PTY.per * Math.max(0, partySize() - PTY.base) : 1; };
  W.__afkPartyMobMult = ptyMult;
  var exempt = function (m) { return !m || m._train || m.isTrainingDummy || m._pvp || m.isPlayerClone; };
  var scaleMob = function (m, f) {
    if (exempt(m) || !(Number(m.hp) > 0)) return;
    var f0 = Number(m._afkPtyF) || 1; if (Math.abs(f0 - f) < 1e-9) return;
    var hp0 = Number(m.hp), cur = Number(m.curHp) || 0, nh = Math.max(1, Math.round(hp0 / f0 * f));
    m.hp = nh; if (cur > 0) m.curHp = Math.max(1, Math.min(nh, Math.round(cur / hp0 * nh)));
    m._afkPtyF = f;
  };
  W.__afkPartyScaleMob = scaleMob;
  wrapG('tick', function (o) {
    return function () {
      var r = o.apply(this, arguments);
      try {
        if (typeof mapState === 'undefined' || !mapState || !mapState.mobs) return r;
        var f = ptyMult();
        for (var i = 0; i < mapState.mobs.length; i++) { var m = mapState.mobs[i]; if (m && !m._dead && (m.curHp > 0)) scaleMob(m, f); }
      } catch (e) {}
      return r;
    };
  });
  if (typeof W.__afkTaken === 'function') {
    var oT = W.__afkTaken;
    W.__afkTaken = function (ent, dmg, mob, kind) {
      var v = oT.apply(this, arguments);
      try { if (v > 0 && mob && !exempt(mob)) { var f = Number(mob._afkPtyF) || 1; if (f > 1 && act()) v = v * f; } } catch (e) {}
      return v;
    };
  }

  
  var DARK_DOT = 0.6;
  
  try {
    var TS = DB.skills && DB.skills[TRI.id];
    if (TS && typeof TS.mp === 'number') { var triMp0 = TS.mp; Object.defineProperty(TS, 'mp', { configurable: true, enumerable: true, get: function () { return act() ? Math.ceil(triMp0 * 1.5) : triMp0; }, set: function (v) { triMp0 = v; } }); }
  } catch (e) {}
  var ROYAL = { base: 2.0, reborn: 1.6 };   
  var royalMult = function (a) { return (a && a.cls === 'royal' && act()) ? (a.rebirth > 0 ? ROYAL.reborn : ROYAL.base) : 1; };
  var hookR = false, hookRoyal = function () {
    var C = W.AFK_CARD_COMBAT; if (hookR || !C || typeof C.damage !== 'function') return; hookR = true;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var v = o.apply(this, arguments);
      try { var k = opt && opt.kind; if (v > 0 && k !== 'dot' && !(opt && (opt.reflection || opt.redirected || opt.second))) { var m = royalMult(actor); if (m !== 1) v = Math.floor(v * m); } } catch (e) {}
      try { if (v > 0 && opt && opt.kind === 'dot' && actor && actor.cls === 'dark' && act()) v = Math.max(0, Math.floor(v * DARK_DOT)); } catch (e) {}   
      return v;
    };
  };
  hookRoyal(); W.addEventListener('load', hookRoyal);

  
  var classic = function () { try { return !!(typeof player !== 'undefined' && player && player.classicMode); } catch (e) { return false; } };
  W.__afkShatterAc = function () { return on() && !classic() ? -10 : 10; };   
  var MOON_OLD = null, MOON_NEW = '5\u4ef6\uff1a\u4e00\u822c\u653b\u64ca\u6216\u6280\u80fd\u9020\u6210\u50b7\u5bb3\u6642\uff0c\u4f7f\u76ee\u6a19\u300c\u788e\u88c2\u300d3\u79d2\uff08AC+10\uff0c\u66f4\u5bb9\u6613\u88ab\u547d\u4e2d\uff1b\u6700\u591a1\u5c64\uff0c\u91cd\u8907\u89f8\u767c\u5237\u65b0\uff09';
  var moonText = function () {
    try {
      if (typeof SHERINE_SET_TEXT === 'undefined' || !SHERINE_SET_TEXT['\u6708\u5149']) return;
      var t = SHERINE_SET_TEXT['\u6708\u5149'];
      if (MOON_OLD == null) MOON_OLD = t[2];
      t[2] = on() && !classic() ? MOON_NEW : MOON_OLD;
    } catch (e) {}
  };
  moonText();
  if (typeof W.loadGame === 'function') { var oLoadMoon = W.loadGame; W.loadGame = function () { var r = oLoadMoon.apply(this, arguments); moonText(); return r; }; }
  setInterval(moonText, 5000);

  W.__afkBalance1102 = { on: on, TRI: TRI, triMult: triMult, PH: PH, NOV: NOV, novice: novice, PTY: PTY, partySize: partySize, ptyMult: ptyMult, ROYAL: ROYAL, royalMult: royalMult, DARK_DOT: DARK_DOT, moonText: moonText };
})();

}catch(e){try{console.error("[pack] afk-balance1102.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) {
    T.register({ id: 'goddess3', name: '\u5973\u795e\u8207\u56db\u9f8d\u65b0\u6a5f\u5236\uff08\u514d\u75ab\u3001\u65ac\u6bba\u3001\u5e7d\u5f71\uff09', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
      desc: '\u5973\u795e\u8207\u5922\u57df\u93e1\u56db\u9f8d\u6c38\u4e45\u514d\u75ab\u7269\u7406\u8207\u9b54\u6cd5\uff08\u6c59\u6fc1\u4e4b\u6c34\u3001\u7c89\u788e\u80fd\u91cf\u5404\u89e3\u9664 30 \u79d2\uff09\uff1b\u5973\u795e\u6230\u4f4e\u8840\u91cf\u65ac\u6bba\uff1b\u4e8c\u8f49\u5973\u795e 70\uff0f40\uff0f10% \u9032\u5165\u5e7d\u5f71\u4e26\u53ec\u559a\u6642\u7a7a\u56db\u9f8d' });
    T.register({ id: 'g3immune', parent: 'goddess3', name: '\u6c38\u4e45\u514d\u75ab\uff08\u6c59\u6fc1\u4e4b\u6c34\uff0f\u7c89\u788e\u80fd\u91cf\u89e3\u9664 30 \u79d2\uff09', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
      desc: '\u5973\u795e\u8207\u5922\u57df\u93e1\u56db\u9f8d\u514d\u75ab\u7269\u7406\u8207\u9b54\u6cd5\u50b7\u5bb3\uff1b\u968a\u54e1\u65bd\u653e\u6c59\u6fc1\u4e4b\u6c34\u89e3\u9664\u7269\u7406\u514d\u75ab 30 \u79d2\u3001\u7c89\u788e\u80fd\u91cf\u89e3\u9664\u9b54\u6cd5\u514d\u75ab 30 \u79d2' });
    T.register({ id: 'g3execute', parent: 'goddess3', name: '\u5973\u795e\u65ac\u6bba', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
      desc: '\u4e00\u8f49\u5973\u795e\uff1aHP \u4f4e\u65bc 30% \u65ac\u6bba\uff08\u6bcf\u5206\u9418\u4e00\u6b21\uff09\uff1b\u4e8c\u8f49\u5973\u795e\uff1aHP \u4f4e\u65bc 40\uff0f50\uff0f60% \u8b8a\u6210 1\uff0c1 \u79d2\u5167\u6c92\u88dc\u5230 50\uff0f60\uff0f70% \u5c31\u65ac\u6bba' });
    T.register({ id: 'g3shadow', parent: 'goddess3', name: '\u4e8c\u8f49\u5973\u795e\u7684\u5e7d\u5f71\u8207\u72c2\u66b4', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
      desc: '\u4e8c\u8f49\u6c7a\u6230\u8207\u7d42\u7109\u7b2c\u4e09\u968e\u5c64\uff1a\u5973\u795e 70\uff0f40\uff0f10% \u9032\u5165\u5e7d\u5f71\uff08\u7121\u6575\u3001\u56de\u8840\u3001\u6bcf\u79d2\u5438\u8840\u964d\u80fd\u529b\uff0c\u53ec\u559a\u6642\u7a7a\u56db\u9f8d\uff09\uff1b\u6700\u5f8c 10% \u72c2\u66b4\uff1b\u7b2c\u4e09\u968e\u5c64\u4f7f\u5f92\u5012\u4e0b\u6642\u5168\u968a\u6688\u7729' });
    
    
  }
  var on = function (id) { return !T || T.enabled(id); };
  if (!on('goddess3')) return;
  var FB = W.__afkFinalBoss;
  if (!FB || typeof FB.mode !== 'function' || typeof W.tick !== 'function') { console.warn('[AFK-goddess3] \u627e\u4e0d\u5230\u6700\u7d42\u982d\u76ee\uff0c\u7565\u904e'); return; }

  var CFG = W.__afkG3Cfg = W.__afkG3Cfg || {
    offSec: 30,                       
    soloImmune: false,                
    exec1: { pct: 0.30, cd: 60 },     
    exec2: { r2a: [0.40, 0.50], r2b: [0.50, 0.60], r2c: [0.60, 0.70] }, execWin: 1,   
    shadow: { at: [0.70, 0.40, 0.10], regen: 0.002, drain: 0.05, res: 10, mr: 10, ac: 10, hit: 10, dragons: 4, field: 2, dragonHpK: 1, dragonImmune: false, rage: 0.10 },
    armor: { every: 40, sec: 10, val: 5000 }
  };
  var STAGE_N = { r1: '\u4e00\u8f49\u5973\u795e', r2a: '\u4e8c\u8f49\u4e00\u968e\u6bb5', r2b: '\u4e8c\u8f49\u4e8c\u968e\u6bb5', r2c: '\u4e8c\u8f49\u4e09\u968e\u6bb5', solo: '\u55ae\u4eba\u8a66\u7149' };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return S().ticks || 0; };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var classic = function () { var p = P(); return !!(p && p.classicMode); };
  var log = function (h) { try { if (!S().ff && typeof logCombat === 'function') logCombat(h, 'enemy'); } catch (e) {} };
  var tag = function (t, c) { return '<span class="font-bold" style="color:' + (c || '#e879f9') + ';">\u3010' + t + '\u3011</span>'; };
  var nameOf = function (x) { return x === player ? '\u4f60' : '\u5354\u529b·' + (x._allyName || '\u50ad\u5175'); };

  
  
  
  var stage = function () {
    try {
      if (!FB.on() || classic() || !S()._afkFinalSpawned) return null;
      var md = FB.mode();
      if (md === 'first') return S()._afkFinalNovice ? 'r1' : 'r2a';
      return { second: 'r2a', tier2: 'r2b', tier3: 'r2c', solo: 'solo' }[md] || null;
    } catch (e) { return null; }
  };
  var dragonDungeon = function () {
    try {
      if (classic()) return false;
      var s = S(); if (!s.antharas || typeof ANTHARAS_AREA_BOSS === 'undefined' || !ANTHARAS_AREA_BOSS[mapState.current]) return false;
      return !!(player && player.sherineDream && player.sherineMad);
    } catch (e) { return false; }
  };
  var bossOf = function () { return (mapState.mobs || []).filter(function (m) { return m && m._afkFinal && !m._dead && m.curHp > 0; })[0] || null; };
  var members = function () { var out = [], p = P(); if (!p) return out; if (!p.dead) out.push(p); GiranPartyView.combatAllies(p).forEach(function (x) { if (x && !x._downed && (x.curHp || 0) > 0) out.push(x); }); return out; };
  var pctOf = function (x) { return x === player ? (player.hp || 0) / (player.mhp || 1) : (x.curHp || 0) / (x.mhp || 1); };

  
  var ST = { blocked: { phys: 0, magic: 0, shadow: 0 }, breaks: { phys: 0, magic: 0 }, breakAt: { phys: [], magic: [] }, exec: [], marked: 0, saved: 0,
    shadows: [], berserkAt: null, drainHits: 0, athenaSkip: 0, dragonsKilled: 0, armorCasts: 0, armorAbsorbed: 0 };
  var resetStats = function () { var f = JSON.parse(JSON.stringify(ST)); Object.keys(ST).forEach(function (k) { ST[k] = f[k]; }); ST.blocked = { phys: 0, magic: 0, shadow: 0 }; ST.breaks = { phys: 0, magic: 0 }; ST.breakAt = { phys: [], magic: [] }; ST.exec = []; ST.shadows = []; ST.berserkAt = null; ST.drainHits = 0; ST.athenaSkip = 0; ST.dragonsKilled = 0; ST.armorCasts = 0; ST.armorAbsorbed = 0; ST.marked = 0; ST.saved = 0; };
  var fightAge = function () { var m = bossOf(); return m && m._fbBorn != null ? Math.round((tk() - m._fbBorn) / 10) : Math.round(tk() / 10); };

  
  var off = { map: null, phys: 0, magic: 0, was: { phys: true, magic: true } };   
  var syncOff = function () { var mp = (typeof mapState !== 'undefined' && mapState.current) || null; if (off.map !== mp) { off.map = mp; off.phys = 0; off.magic = 0; off.was = { phys: true, magic: true }; } };
  var immCtx = function () {
    if (!on('g3immune')) return false;
    var st = stage(); if (st) return st !== 'solo' || !!CFG.soloImmune;
    return dragonDungeon();
  };
  var immTarget = function (m) {
    if (!m || !immCtx()) return false;
    if (m._afkFinal) return !!stage();
    if (m._afkDragonStage) return dragonDungeon();
    if (m._g3Dragon) return !!CFG.shadow.dragonImmune;
    return false;
  };
  var immOn = function (kind) { syncOff(); return tk() >= (off[kind] || 0); };
  var KIND = { melee: 'phys', ranged: 'phys', phys: 'phys', magic: 'magic' };
  var breakImm = function (kind, who) {
    if (!immCtx()) return;
    syncOff();
    var was = immOn(kind);
    off[kind] = tk() + CFG.offSec * 10; off.was[kind] = false;
    ST.breaks[kind]++; if (ST.breakAt[kind].length < 200) ST.breakAt[kind].push(fightAge());
    if (was) log(tag(kind === 'phys' ? '\u6c59\u6fc1\u4e4b\u6c34' : '\u7c89\u788e\u80fd\u91cf', kind === 'phys' ? '#7dd3fc' : '#e879f9') + who + '\u6253\u7834\u4e86' + (kind === 'phys' ? '\u7269\u7406' : '\u9b54\u6cd5') + '\u514d\u75ab\uff08' + CFG.offSec + ' \u79d2\uff09\u3002');
  };
  var restoreLog = function () {
    if (!immCtx()) return;
    ['phys', 'magic'].forEach(function (k) {
      var now = immOn(k);
      if (now && !off.was[k]) log(tag('\u514d\u75ab', '#a78bfa') + (k === 'phys' ? '\u7269\u7406' : '\u9b54\u6cd5') + '\u514d\u75ab\u6062\u5fa9\u4e86\u3002');
      off.was[k] = now;
    });
  };
  
  var FOUL = 'sk_elf_muddywater', CRUSH = 'sk_illu_crush';
  var isFoul = function (s) { return s === FOUL || (s && typeof DB !== 'undefined' && DB.skills && s === DB.skills[FOUL]); };
  var isCrush = function (s) { return s === CRUSH || (s && typeof DB !== 'undefined' && DB.skills && (s === DB.skills[CRUSH] || s.n === '\u7c89\u788e\u80fd\u91cf')); };
  var foulCast = function (who, before, r) { return r !== false && r != null && r !== 0 && (who._afkFoulCdUntil !== before || typeof W.__afkFoulCd !== 'function'); };
  if (typeof W.castSkill === 'function') {
    var oCast = W.castSkill;
    W.castSkill = function (skId) {
      if (!(isFoul(skId) || isCrush(skId)) || !P()) return oCast.apply(this, arguments);
      var b = player._afkFoulCdUntil, r = oCast.apply(this, arguments);
      try { if (isFoul(skId) ? foulCast(player, b, r) : r) breakImm(isFoul(skId) ? 'phys' : 'magic', '\u4f60'); } catch (e) {}
      return r;
    };
  }
  if (typeof W.allyCastMagic === 'function') {
    var oAM = W.allyCastMagic;
    W.allyCastMagic = function (ally, s) {
      if (!ally || !(isFoul(s) || isCrush(s))) return oAM.apply(this, arguments);
      var b = ally._afkFoulCdUntil, r = oAM.apply(this, arguments);
      try { if (isFoul(s) ? foulCast(ally, b, r) : (r !== false && r != null)) breakImm(isFoul(s) ? 'phys' : 'magic', nameOf(ally)); } catch (e) {}
      return r;
    };
  }
  
  if (typeof W.allyCastNonDamage === 'function') {
    var oND = W.allyCastNonDamage;
    W.allyCastNonDamage = function (ally, sk) {
      var r = oND.apply(this, arguments);
      try { if (r === true && ally && isFoul(sk)) breakImm('phys', nameOf(ally)); } catch (e) {}
      return r;
    };
  }
  if (typeof W.allyCastCrush === 'function') {
    var oAC = W.allyCastCrush;
    W.allyCastCrush = function (ally, s) {
      var r = oAC.apply(this, arguments);
      try { if (r && isCrush(s)) breakImm('magic', nameOf(ally)); } catch (e) {}
      return r;
    };
  }

  
  var busy = 0;
  var mark0 = function (w) { try { if (W.__afkZeroMark) W.__afkZeroMark(w); } catch (e) {} };
  var immWhy = function (k) { return k === 'phys' ? '\u7269\u7406\u514d\u75ab\uff0c\u653e\u6c59\u6fc1\u4e4b\u6c34\u89e3\u9664' : '\u9b54\u6cd5\u514d\u75ab\uff0c\u653e\u7c89\u788e\u80fd\u91cf\u89e3\u9664'; };
  var shadowOn = function (m) { return !!(m && m._afkFinal && F.sh && F.sh.on && on('g3shadow') && (stage() === 'r2a' || stage() === 'r2c')); };
  var armorOn = function (m) { return !!(m && m._afkDragonStage && (!!W.__afkG3Rift && on('goddess3')) && dragonDungeon() && tk() < (A.until || 0)); };
  (W.LineageAbsoluteDamageGates=W.LineageAbsoluteDamageGates||[]).push(function(actor,target,amount,kind){
    var k=KIND[kind];if(shadowOn(target)){mark0('\u5e7d\u5f71\u4e2d\uff0c\u5e2d\u7433\u4e0d\u53d7\u50b7\u5bb3');return 0;}if(k&&immTarget(target)&&immOn(k)&&!(W.LineageClassCombat&&W.LineageClassCombat.broken(target,k))){mark0(immWhy(k));return 0;}return amount;
  });
  var hookDamage = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.damage.__g3) return;
    var o = C.damage;
    var f = function (actor, target, amount, opt) {
      if (busy) return o.apply(this, arguments);
      busy++;
      try {
        if (target && !(target === player || target.eq)) {
          if (shadowOn(target)) { ST.blocked.shadow += Number(amount) || 0; mark0('\u5e7d\u5f71\u4e2d\uff0c\u5e2d\u7433\u4e0d\u53d7\u50b7\u5bb3'); return 0; }
          var k = KIND[opt && opt.kind];
          if (k && immTarget(target) && immOn(k) && !(W.LineageClassCombat&&W.LineageClassCombat.broken(target,k))) { ST.blocked[k] += Number(amount) || 0; mark0(immWhy(k)); return 0; }
        }
        var r = o.apply(this, arguments);
        if (r > 0 && armorOn(target)) { var cut = Math.min(r, CFG.armor.val); ST.armorAbsorbed += cut; r -= cut; }
        return r;
      } finally { busy--; }
    };
    f.__g3 = true; C.damage = f;
  };
  hookDamage();
  try { W.addEventListener('load', hookDamage); } catch (e) {}

  
  var F = { born: null, nextExec: 0, marks: null, sh: null };   
  var newFight = function (m) { F.born = m ? m._fbBorn : null; F.nextExec = 0; F.marks = new Map(); F.sh = null; };
  var execute = function (x, why) {
    ST.exec.push([fightAge(), x === player ? 'leader' : (x.cls || 'ally'), why]);
    log(tag('\u65ac\u6bba', '#ef4444') + '\u6b7b\u4ea1\u5973\u795e\u7684\u942e\u5203\u843d\u4e0b\u2014\u2014' + nameOf(x) + '\u88ab\u65ac\u6bba\u4e86\uff08' + why + '\uff09\u3002');
    if (x === player) { player.hp = 0; if (typeof killPlayer === 'function') killPlayer(); }
    else { x.curHp = 0; x._downed = true; x._reviveCd = 150; }
  };
  var execStep = function (st) {
    if (!on('g3execute')) return;
    var t = tk();
    if (st === 'r1') {
      if (t < F.nextExec) return;
      var c = members().filter(function (x) { return pctOf(x) < CFG.exec1.pct; }).sort(function (a, b) { return pctOf(a) - pctOf(b); })[0];
      if (c) { F.nextExec = t + CFG.exec1.cd * 10; execute(c, 'HP \u4f4e\u65bc ' + Math.round(CFG.exec1.pct * 100) + '%'); }
      return;
    }
    var th = CFG.exec2[st]; if (!th) return;
    var ms = members();
    F.marks.forEach(function (v, x) { if (ms.indexOf(x) < 0) F.marks.delete(x); });
    ms.forEach(function (x) {
      var p = pctOf(x), mk = F.marks.get(x);
      if (mk != null) {
        if (p >= th[1]) { F.marks.delete(x); ST.saved++; log(tag('\u65ac\u6bba', '#22c55e') + nameOf(x) + '\u53ca\u6642\u88ab\u6551\u56de\uff0c\u8eb2\u904e\u4e86\u942e\u5203\u3002'); }
        else if (t >= mk) { F.marks.delete(x); execute(x, '1 \u79d2\u5167\u6c92\u88dc\u5230 ' + Math.round(th[1] * 100) + '%'); }
        return;
      }
      if (p < th[0]) {
        if (x === player) player.hp = 1; else x.curHp = 1;
        F.marks.set(x, t + CFG.execWin * 10); ST.marked++;
        log(tag('\u65ac\u6bba\u9810\u544a', '#f97316') + nameOf(x) + '\u7684\u751f\u547d\u88ab\u58d3\u5230 1\u2014\u2014' + CFG.execWin + ' \u79d2\u5167\u88dc\u5230 ' + Math.round(th[1] * 100) + '% \u4ee5\u4e0a\uff0c\u5426\u5247\u65ac\u6bba\u3002');
      }
    });
  };

  
  var RES = ['resFire', 'resWater', 'resWind', 'resEarth', 'resNone'], HITS = ['meleeHit', 'rangedHit', 'magicHit'];
  var ATHENA = 'ttmi_5413';
  var holdsAthena = function (x) {
    if (x === player) { try { return !!(W.__afkHidden && W.__afkHidden.carryAthena && W.__afkHidden.carryAthena()); } catch (e) { return false; } }
    var eq = x && x.eq || {}; for (var k in eq) { var e = eq[k]; if (e && e.id === ATHENA) return true; }
    return (x && x.inv || []).some(function (i) { return i && i.id === ATHENA; });
  };
  var applyDeb = function (x) {
    if (x === player) { try { recomputeStats(); } catch (e) {} return; }
    var d = x.d; if (!d) return;
    var k = x._g3Stk || 0, ap = x._g3Ap; if (ap && ap.d !== d) ap = null;   
    var dk = k - (ap ? ap.k : 0); if (!dk) return;
    var sh = CFG.shadow;
    RES.forEach(function (q) { d[q] = (Number(d[q]) || 0) - sh.res * dk; });
    d.mr = (Number(d.mr) || 0) - sh.mr * dk; d.ac = (Number(d.ac) || 0) + sh.ac * dk;
    HITS.forEach(function (q) { d[q] = (Number(d[q]) || 0) - sh.hit * dk; });
    x._g3Ap = k ? { d: d, k: k } : null;
  };
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var k = player && player._g3Stk;
        if (k > 0 && player.d) {
          var d = player.d, sh = CFG.shadow;
          RES.forEach(function (q) { d[q] = (Number(d[q]) || 0) - sh.res * k; });
          d.mr = (Number(d.mr) || 0) - sh.mr * k; d.ac = (Number(d.ac) || 0) + sh.ac * k;
          HITS.forEach(function (q) { d[q] = (Number(d[q]) || 0) - sh.hit * k; });
        }
      } catch (e) {}
      return r;
    };
  }
  var clearDeb = function () {
    var p = P(); if (!p) return;
    [p].concat(GiranPartyView.combatAllies(p)).forEach(function (x) { if (!x || !x._g3Stk) return; x._g3Stk = 0; applyDeb(x); });
  };
  var drain = function (forced) {
    var dead = false;
    members().forEach(function (x) {
      if (dead) return;
      if (!forced && holdsAthena(x)) { ST.athenaSkip++; return; }
      var dmg = Math.max(1, Math.floor((x.mhp || 1) * CFG.shadow.drain)); ST.drainHits++;
      x._g3Stk = (x._g3Stk || 0) + 1; applyDeb(x);
      if (x === player) { player.hp -= dmg; if (player.hp <= 0 && typeof killPlayer === 'function') { killPlayer(); dead = true; } }
      else { x.curHp -= dmg; if (x.curHp <= 0) { x.curHp = 0; x._downed = true; x._reviveCd = 150; } }
    });
    return dead;
  };
  var DRAGONS = [['\u88ab\u4fb5\u8755\u7684\u6642\u7a7a\u5b89\u5854\u745e\u65af', 'earth'], ['\u7834\u6ec5\u7684\u6642\u7a7a\u6cd5\u5229\u6602', 'water'], ['\u6df1\u6df5\u7684\u6642\u7a7a\u5df4\u62c9\u5361\u65af', 'fire'], ['\u707d\u5384\u7684\u6642\u7a7a\u6797\u5fb7\u62dc\u723e', 'wind']];
  var dName = function (i) { return '\u6642\u7a7a\u56db\u9f8d\u30fb' + DRAGONS[i][0].replace(/^.*\u7684\u6642\u7a7a/, ''); };
  
  try {
    var get = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
    var SETS = ['MOB_ANIM_NAMES', 'MOB_ANIM_BAKED_SHADOW', 'MOB_SHADOW_TINT', 'MOB_ANIM_BIG', 'MOB_ANIM_SMALL', 'MOB_ANIM_SPRITE_SHADOW', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_8DIR'].map(get);
    var OBJS = ['MOB_ANIM_SKILL_FX', 'MOB_YLIFT', 'MOB_ANIM_DEATH_FX', 'MOB_HURT_SFX', 'MOB_KILL_SFX', 'MOB_ATTACK_SFX'].map(get);
    DRAGONS.forEach(function (d, i) {
      var src = d[0], dst = dName(i);
      if (typeof MOB_ANIM_ALIAS === 'undefined') return;
      MOB_ANIM_ALIAS[dst] = MOB_ANIM_ALIAS[src] || src;
      SETS.forEach(function (s) { if (s && s.has && s.has(src)) s.add(dst); });
      OBJS.forEach(function (o) { if (o && o[src] != null && o[dst] == null) o[dst] = o[src]; });
    });
  } catch (e) {}
  var spawnDragon = function (sh) {
    var base = DB.mobs.afk_final_apostle; if (!base) return false;
    for (var i = 0; i < mapState.mobs.length; i++) {
      var x = mapState.mobs[i]; if (x && !x._dead && x.curHp > 0) continue;
      var m = Object.assign(JSON.parse(JSON.stringify(base)), { curHp: base.hp, uid: uid(), _born: ++_mobBornSeq, _bornMs: Date.now(), _magCd: {}, justHit: false, st: newMobStatus() });
      mapState.mobs[i] = m;
      try { applySherineBuff(i); } catch (e) {}
      m = mapState.mobs[i];
      var di = sh.n % 4, scale = S()._afkFinalScale || 1, tierK = (FB.tierK && FB.tierK()) || 1;
      m.n = dName(di); m.e = DRAGONS[di][1]; m._g3Dragon = true; m.boss = false;
      m.hp = m.curHp = Math.max(1, Math.round(((FB.cfg && FB.cfg.addHp) || 8000000) * scale * tierK * CFG.shadow.dragonHpK));
      m.exp = 0; m.goldMin = 0; m.goldMax = 0; m.noGold = true;
      sh.list.push(m); sh.n++;
      return true;
    }
    return false;
  };
  var dragonDead = function (m) { return !m || m._dead || !(m.curHp > 0) || mapState.mobs.indexOf(m) < 0; };
  var shadowStep = function (m) {
    if (!on('g3shadow')) return;
    var sh = F.sh || (F.sh = { i: 0, on: false, n: 0, list: [], killed: 0, floor: 0, rage: false, enterAt: 0 });
    var t = tk(), age = t - (m._fbBorn || t), pct = m.curHp / (m.hp || 1), at = CFG.shadow.at;
    if (!sh.on && sh.i < at.length && pct <= at[sh.i]) {
      sh.on = true; sh.floor = Math.max(m.curHp, Math.ceil(m.hp * at[sh.i])); m.curHp = sh.floor;
      sh.i++; sh.n = 0; sh.list = []; sh.killed = 0; sh.enterAt = t;
      ST.shadows.push({ at: Math.round(at[sh.i - 1] * 100), start: Math.round(age / 10), end: null, hpEnd: null });
      log(tag('\u5e7d\u5f71', '#a855f7') + '\u5e2d\u7433\u6c89\u9032\u81ea\u5df1\u7684\u5f71\u5b50\u88e1\uff0c\u559a\u51fa\u88ab\u4fb5\u8755\u7684\u6642\u7a7a\u56db\u9f8d\u2014\u2014\u5e7d\u5f71\u4e2d\u5979\u4e0d\u53d7\u4efb\u4f55\u50b7\u5bb3\u3001\u6162\u6162\u56de\u8840\uff0c\u6bcf\u79d2\u5438\u8d70\u5168\u968a 5% \u751f\u547d\u3002');
    }
    if (sh.on) {
      m.curHp = Math.max(m.curHp, sh.floor);
      sh.list.forEach(function (d) { if (!d._g3Counted && dragonDead(d)) { d._g3Counted = true; sh.killed++; ST.dragonsKilled++; } });
      var alive = sh.list.filter(function (d) { return !dragonDead(d); }).length;
      while (sh.n < CFG.shadow.dragons && alive < CFG.shadow.field && spawnDragon(sh)) alive++;
      
      try { var cur = mapState.mobs[mapState.targetIdx]; if (!cur || cur === m || cur._dead) { var j = mapState.mobs.findIndex(function (d) { return d && d._g3Dragon && !dragonDead(d); }); if (j >= 0 && j !== mapState.targetIdx) mapState.targetIdx = j; } } catch (e) {}
      if ((t - sh.enterAt) % 10 === 0 && t > sh.enterAt) {
        m.curHp = Math.min(m.hp, m.curHp + Math.floor(m.hp * CFG.shadow.regen)); sh.floor = m.curHp;
        if (drain(false)) return;
      }
      if (sh.killed >= CFG.shadow.dragons) {
        sh.on = false; clearDeb();
        var rec = ST.shadows[ST.shadows.length - 1]; if (rec) { rec.end = Math.round(age / 10); rec.hpEnd = Math.round(m.curHp / m.hp * 1000) / 10; }
        log(tag('\u5e7d\u5f71', '#a855f7') + '\u6642\u7a7a\u56db\u9f8d\u5168\u6578\u5012\u4e0b\uff0c\u5e2d\u7433\u88ab\u903c\u51fa\u4e86\u5f71\u5b50\uff08HP ' + Math.round(m.curHp / m.hp * 100) + '%\uff09\u3002');
        try { if (typeof renderMobs === 'function' && !S().ff) renderMobs(); } catch (e) {}
      }
      return;
    }
    if (!sh.rage && sh.i >= at.length && pct <= CFG.shadow.rage) {
      sh.rage = true; sh.rageAt = t; ST.berserkAt = Math.round(age / 10);
      log(tag('\u72c2\u66b4', '#ef4444') + '\u5e2d\u7433\u4e0d\u518d\u8eb2\u85cf\u2014\u2014\u6bcf\u79d2\u5438\u8d70\u5168\u968a 5% \u751f\u547d\u4e26\u524a\u5f31\u80fd\u529b\uff0c\u76f4\u5230\u6230\u9b25\u7d50\u675f\u3002');
    }
    if (sh.rage && (t - sh.rageAt) % 10 === 0 && t > sh.rageAt) drain(true);
  };
  
  var APO_STUN = 30;
  var apostleStun = function () {
    var B = W.AFK_RELIC_DEFENSE_BRIDGE, hit = 0, list = [];
    if (!player.dead) list.push(player);
    GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed && (x.curHp || 0) > 0) list.push(x); });
    list.forEach(function (x) {
      var st = x.statuses || (x.statuses = {}), before = Number(st.stun) || 0, v;
      if (B && typeof B.setStatus === 'function') v = B.setStatus(x, 'stun', APO_STUN, null);
      else { var dd = x.d || {}, imm = !!dd.immStun; try { (x.eq ? Object.keys(x.eq) : []).forEach(function (k) { var e = x.eq[k], d = e && DB.items[e.id]; if (d && d.immStun) imm = true; }); } catch (e) {} if (!imm) st.stun = Math.max(before, APO_STUN); v = st.stun; }
      if ((Number(st.stun) || 0) > before || (v > 0 && v !== before)) hit++;
    });
    log(tag('\u51a5\u754c\u7684\u9707\u61fe', '#f43f5e') + '\u4f7f\u5f92\u5012\u4e0b\u7684\u77ac\u9593\uff0c\u51a5\u754c\u7684\u9707\u6ce2\u6383\u904e\u5168\u968a\u2014\u2014' + (hit ? hit + ' \u4eba\u6688\u7729 3 \u79d2\u3002' : '\u5168\u968a\u90fd\u64cb\u4f4f\u4e86\u3002'));
  };
  if (typeof W.killMob === 'function') {
    var oKM0 = W.killMob;
    W.killMob = function (idx) {
      var ap = mapState.mobs && mapState.mobs[idx], was = !!(ap && ap._afkApostle && !ap._dead);
      var r = oKM0.apply(this, arguments);
      try { if (was && ap._dead && on('g3shadow') && stage() === 'r2c') apostleStun(); } catch (e) {}
      return r;
    };
  }
  
  if (typeof W.killMob === 'function') {
    var oKM = W.killMob;
    W.killMob = function (idx) {
      try { var m = mapState.mobs && mapState.mobs[idx]; if (shadowOn(m)) { m.curHp = Math.max(1, F.sh.floor); m._dead = false; return; } } catch (e) {}
      return oKM.apply(this, arguments);
    };
  }

  
  var A = { map: null, next: 0, until: 0 };
  var armorStep = function () {
    if (!(!!W.__afkG3Rift && on('goddess3'))) return;
    var t = tk();
    if (A.map !== mapState.current) { A.map = mapState.current; A.next = 0; A.until = 0; }
    var d = (mapState.mobs || []).filter(function (m) { return m && m._afkDragonStage && !m._dead && m.curHp > 0; })[0];
    if (!d) return;
    if (!A.next) A.next = t + CFG.armor.every * 10;   
    if (t >= A.next) {
      A.next = t + CFG.armor.every * 10; A.until = t + CFG.armor.sec * 10; ST.armorCasts++;
      log(tag('\u9f8d\u4e4b\u8b77\u7532', '#fbbf24') + d.n + '\u7684\u9f8d\u9c57\u786c\u5316\u6210\u8b77\u7532\u2014\u2014' + CFG.armor.sec + ' \u79d2\u5167\u6bcf\u4e00\u4e0b\u50b7\u5bb3 \u2212' + CFG.armor.val + '\u3002');
    }
  };

  
  var wasCtx = false;
  var step = function () {
    hookDamage();
    var st = stage(), dd = !st && dragonDungeon();
    if (!(st || dd)) { if (wasCtx) { clearDeb(); F.sh = null; wasCtx = false; } return; }
    wasCtx = true;
    restoreLog();
    if (st) {
      var m = bossOf();
      if (m && F.born !== m._fbBorn) newFight(m);
      if (st !== 'solo') execStep(st);
      if (m && (st === 'r2a' || st === 'r2c')) shadowStep(m);   
    }
    if (dd) armorStep();
  };
  var oTick = W.tick;
  W.tick = function () {
    var t0 = tk(), r = oTick.apply(this, arguments);
    if (tk() !== t0) { try { step(); } catch (e) { console.warn('[AFK-goddess3] tick', e); } }
    return r;
  };

  W.__afkGoddess3 = { cfg: CFG, stage: stage, stageName: function () { return STAGE_N[stage()] || ''; }, dragonDungeon: dragonDungeon, immOn: immOn, immTarget: immTarget,
    breakImm: breakImm, stats: ST, resetStats: resetStats, fight: F, armor: A, holdsAthena: holdsAthena, step: step };
  console.log('[AFK-goddess3] \u5df2\u555f\u7528\uff1a\u5973\u795e\u8207\u56db\u9f8d\u65b0\u6a5f\u5236');
})();

}catch(e){try{console.error("[pack] afk-goddess3.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'village', name: '\u6751\u9577\u8207\u5730\u5340\u8072\u671b', group: '\u904a\u6232\u5167\u5bb9', seal: true,
    desc: '\u5728\u5404\u5730\u5340\u6253\u602a\u3001\u6253\u5730\u5340\u9738\u4e3b\u7d2f\u7a4d\u8072\u671b\uff08\u4e0a\u9650 1000\uff09\uff1b\u8072\u671b\u6700\u9ad8\u7684\u5730\u5340\u662f\u4f60\u7684\u6751\u9577\u5730\u5340\uff08\u5c0d\u4e00\u822c\u602a +20%\u3001\u51fa\u602a\u8b8a\u6162\u3001\u5546\u5e97 5 \u6298\uff09\uff1b\u5176\u4ed6\u5730\u5340\u8072\u671b\u843d\u5f8c\u8d8a\u591a\uff0c\u602a\u8d8a\u5f37\u3001\u9738\u4e3b\u8d8a\u5e38\u51fa\u73fe\u3002\u5404\u6751\u838a\u7684\u738b\u90fd\u50b3\u4ee4 \u7c73\u6069\u53ef\u4ee5\u67e5\u770b\u3002' });
  var on = function () { return !T || T.enabled('village'); };
  var hidden = function () { return !T || T.enabled('hiddenbonus'); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var classic = function (p) { p = p || P(); return !!(p && p.classicMode); };
  var act = function () { var p = P(); return on() && !!p && !classic(p); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var wrapG = function (name, mk) { if (typeof W[name] !== 'function') return false; var o = W[name]; W[name] = mk(o); try { (0, eval)(name + ' = window.' + name); } catch (e) {} return true; };
  var logSys = function (h) { try { if (typeof W.logSys === 'function') W.logSys(h); else if (typeof W.logCombat === 'function') W.logCombat(h, 'sys'); } catch (e) {} };

  var CFG = { cap: 1000, killPer: 1000, bossPer: 200, decayMs: 4 * 3600 * 1000, decay: 5, step: 0.10, gapMax: 0.50, chiefDmg: 0.20, spawnSlow: 2, shop: 0.5, rbPerStep: 0.05 };
  var RB = function () { return W.__afkRegionBoss || null; };
  var LABEL = {}; try { (MAP_REGIONS || []).forEach(function (r) { LABEL[r.key] = r.label; }); } catch (e) {}
  LABEL.tower = LABEL.tower || '\u50b2\u6162\u4e4b\u5854'; LABEL.rastabad = LABEL.rastabad || '\u62c9\u65af\u5854\u5df4\u5fb7';
  var KEYS = (function () {
    var b = RB(); if (b && b.LIST) return b.LIST.map(function (x) { return x.r; });
    return ['silverknight', 'fairyforest', 'talkingisland', 'burningwillow', 'gludin', 'kent', 'windwood', 'heine', 'giran', 'dragonvalley', 'witon', 'oren', 'aden', 'tower', 'rastabad'];
  })();
  var labelOf = function (k) { var b = RB(); if (b && b.BY && b.BY[k] && b.BY[k].label) return b.BY[k].label; return LABEL[k] || k; };

  
  var huntRegion = function (mapId) {
    if (!mapId) return null;
    var b = RB();
    if (b && b.okMap && b.regionOf) { try { return b.okMap(mapId) ? b.regionOf(mapId) : null; } catch (e) { return null; } }
    if (/^town_|^afk_|^rift|training/.test(mapId)) return null;
    try { var k = typeof mapRegionOf === 'function' ? mapRegionOf(mapId) : null; return KEYS.indexOf(k) >= 0 ? k : null; } catch (e) { return null; }
  };
  
  var prMap = null, prVal = null, prAt = -1e9;
  var placeRegion = function (mapId) {   
    try {
      var tk = (typeof state !== 'undefined' && state && Number(state.ticks)) || 0;
      if (mapId === prMap && tk >= prAt && tk - prAt < 50) return prVal;
      var k = typeof mapRegionOf === 'function' ? mapRegionOf(mapId) : null; k = KEYS.indexOf(k) >= 0 ? k : null;
      prMap = mapId; prVal = k; prAt = tk; return k;
    } catch (e) { return null; }
  };
  var curMap = function () { return (typeof mapState !== 'undefined' && mapState) ? mapState.current : null; };

  
  var store = function (p) {
    p = p || P(); if (!p) return { r: {}, chief: null };
    if (!p.afkVil || typeof p.afkVil !== 'object') p.afkVil = { r: {}, chief: null };
    if (!p.afkVil.r || typeof p.afkVil.r !== 'object') p.afkVil.r = {};
    return p.afkVil;
  };
  var reg = function (k, p) { var s = store(p).r; return s[k] || (s[k] = { rep: 0, k: 0, b: 0, last: 0, dec: 0 }); };
  var repOf = function (k, p) { var s = store(p).r[k]; return s ? Math.max(0, Math.min(CFG.cap, Number(s.rep) || 0)) : 0; };

  
  var chiefOf = function (p) {
    var s = store(p), best = null, bv = 0;
    KEYS.forEach(function (k) { var v = repOf(k, p); if (v > bv) { bv = v; best = k; } });
    if (best && s.chief && s.chief !== best && repOf(s.chief, p) >= bv) best = s.chief;
    return best;
  };
  var syncChief = function (quiet) {
    var p = P(); if (!p) return null;
    var s = store(p), c = chiefOf(p);
    if (c !== s.chief) {
      var old = s.chief; s.chief = c;
      if (!quiet && c) logSys('<span class="font-bold" style="color:#fcd34d">\ud83c\udfd8 ' + esc(labelOf(c)) + '\u7684\u5c45\u6c11\u63a8\u8209\u4f60\u70ba\u6751\u9577\uff01</span>' + (old ? '\uff08\u539f\u672c\u662f' + esc(labelOf(old)) + '\uff09' : ''));
    }
    return c;
  };
  var gapOf = function (k, p) {
    var c = chiefOf(p); if (!c || c === k) return 0;
    var g = (repOf(c, p) - repOf(k, p)) / CFG.cap;
    return Math.max(0, Math.min(CFG.gapMax, Math.floor(g * 10 + 1e-9) / 10));
  };

  
  var STIPEND = { every: 5 * 3600 * 1000, dia: 1000, maxN: 34 };
  var stipend = function (now) {
    var p = P(); if (!p || classic(p) || !on()) return;
    now = now || Date.now();
    var s = store(p);
    if (!s.chief) { s.stipAt = null; return; }
    if (!s.stipAt) { s.stipAt = now; return; }
    var n = Math.floor((now - s.stipAt) / STIPEND.every); if (n <= 0) return;
    var give = Math.min(n, STIPEND.maxN) * STIPEND.dia, ok = false;
    try { ok = !!(W.pandoraAdjustSharedDiamonds(give) || {}).ok; } catch (e) {}
    if (!ok) return;
    s.stipAt += n * STIPEND.every;
    try { if (typeof logSys === 'function') logSys('<span class="text-amber-300 font-bold">\u738b\u90fd\u9001\u4f86\u6751\u9577\u7684\u4ff8\u797f\uff1a\u9f8d\u4e4b\u947d\u77f3 ' + give.toLocaleString() + '\u3002</span>'); } catch (e) {}
    try { saveGame(); } catch (e) {}
  };

  
  var decayAll = function (now) {
    var p = P(); if (!p) return;
    now = now || Date.now(); var changed = false;
    var chief = store(p).chief;
    KEYS.forEach(function (k) {
      var s = store(p).r[k]; if (!s || !(s.rep > 0)) return;
      if (k === chief) { s.dec = now; return; }   
      var anchor = Math.max(Number(s.last) || 0, Number(s.dec) || 0); if (!anchor) { s.dec = now; return; }
      var n = Math.floor((now - anchor) / CFG.decayMs); if (n <= 0) return;
      s.rep = Math.max(0, (Number(s.rep) || 0) - CFG.decay * n); s.dec = anchor + n * CFG.decayMs; changed = true;
    });
    if (changed) syncChief(false);
  };

  
  var onKill = function (m) {
    if (!act() || !m) return;
    var k = huntRegion(curMap()); if (!k) return;
    var s = reg(k), now = Date.now();
    s.last = now;
    if (m._rbBoss && m._afkRb === k && !m._rbSwarmCopy) { s.b = (Number(s.b) || 0) + 1; while (s.b >= CFG.bossPer) { s.b -= CFG.bossPer; if (s.rep < CFG.cap) s.rep++; } }
    else if (!m._rbBoss) { s.k = (Number(s.k) || 0) + 1; while (s.k >= CFG.killPer) { s.k -= CFG.killPer; if (s.rep < CFG.cap) s.rep++; } }
    syncChief(false);
  };
  (function () { var X = W.__afkProc; if (X && X.on) X.on('kill', onKill); })();
  
  W.__afkVillageBatch = {
    snap: function () { var p = P(); if (!act() || !p) return null; var k = huntRegion(curMap()); if (!k) return null; var s = store(p).r[k] || {}; return { k: k, t: (Number(s.rep) || 0) * CFG.killPer + (Number(s.k) || 0) }; },
    add: function (k, n) {
      var p = P(); n = Math.floor(Number(n) || 0); if (!act() || !p || !(n > 0) || k !== huntRegion(curMap())) return 0;
      var s = reg(k); s.last = Date.now(); s.k = (Number(s.k) || 0) + n;
      while (s.k >= CFG.killPer) { s.k -= CFG.killPer; if (s.rep < CFG.cap) s.rep++; else { s.k = Math.min(s.k, CFG.killPer - 1); break; } }
      syncChief(false); return n;
    }
  };

  var chiefHere = function () { var p = P(); if (!act()) return false; var c = store(p).chief; return !!(c && placeRegion(curMap()) === c); };

  
  var hooked = false, hookC = function () {
    var C = W.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function') return; hooked = true;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var v = o.apply(this, arguments);
      try { if (v > 0 && target && !target.boss && actor && actor.cls && !(opt && (opt.reflection || opt.redirected)) && chiefHere()) v = Math.floor(v * (1 + CFG.chiefDmg)); } catch (e) {}
      return v;
    };
  };
  hookC(); W.addEventListener('load', hookC);
  
  (function () {
    var o = W.__afkSpawnDelayAdj;
    W.__afkSpawnDelayAdj = function (d) { var v = typeof o === 'function' ? o(d) : d; try { if (chiefHere()) v = Math.round(v * CFG.spawnSlow); } catch (e) {} return v; };
  })();
  
  wrapG('shopPrice', function (o) { return function (base) { var v = o.apply(this, arguments); try { if (chiefHere()) v = Math.floor(v * CFG.shop); } catch (e) {} return v; }; });
  
  W.__afkRbRateAdd = function (r) { if (!act()) return 0; var g = gapOf(r); return g > 0 ? Math.round(g * 10) * CFG.rbPerStep : 0; };
  
  var gapHere = function () { if (!act()) return 0; var k = huntRegion(curMap()); return k ? gapOf(k) : 0; };
  var scaleMob = function (m, f) {
    if (!m || m.boss || m._train || !(Number(m.hp) > 0)) return;
    var f0 = Number(m._afkVilF) || 1; if (Math.abs(f0 - f) < 1e-9) return;
    var hp0 = Number(m.hp), cur = Number(m.curHp) || 0, nh = Math.max(1, Math.round(hp0 / f0 * f));
    m.hp = nh; if (cur > 0) m.curHp = Math.max(1, Math.min(nh, Math.round(cur / hp0 * nh)));
    ['hit', 'mr'].forEach(function (key) { if (typeof m[key] === 'number') m[key] = Math.round(m[key] / f0 * f); });
    m._afkVilF = f;
  };
  var lastDecay = 0;
  wrapG('tick', function (o) {
    return function () {
      var r = o.apply(this, arguments);
      try {
        if (!act()) return r;
        var now = Date.now(); if (now - lastDecay > 60000) { lastDecay = now; decayAll(now); stipend(now); }
        if (typeof mapState === 'undefined' || !mapState || !mapState.mobs) return r;
        var f = 1 + gapHere();
        for (var i = 0; i < mapState.mobs.length; i++) { var m = mapState.mobs[i]; if (m && !m._dead && m.curHp > 0) scaleMob(m, f); }
      } catch (e) {}
      return r;
    };
  });
  if (typeof W.__afkTaken === 'function') {
    var oT = W.__afkTaken;
    W.__afkTaken = function (ent, dmg, mob, kind) {
      var v = oT.apply(this, arguments);
      try { if (v > 0 && mob && !mob.boss && act()) { var f = Number(mob._afkVilF) || 1; if (f > 1) v = v * f; } } catch (e) {}
      return v;
    };
  }

  
  var TITLES = [
    { id: 'politics', n: '\u653f\u6cbb\u624b\u8155', c: '#fcd34d' },
    { id: 'history', n: '\u77e5\u66c9\u6b77\u53f2', c: '#93c5fd' },
    { id: 'reborn', n: '\u8f49\u751f\u8005', c: '#f0abfc' }
  ];
  
  var heldMemo = { fn: null, t: 0, n: 0 };
  var heldN = function () {
    try {
      var c = W.__afkCastleWar; if (!c || !c.held) return 0;
      var t = Date.now();
      if (heldMemo.fn === c.held && t - heldMemo.t < 1000 && t >= heldMemo.t) return heldMemo.n;
      var n = c.held().length; heldMemo = { fn: c.held, t: t, n: n }; return n;
    } catch (e) { return 0; }
  };
  var historyDone = function (p) {
    var SC = W.__afkSpecialCollection; if (!SC || !SC.progress) return false;
    var pr = SC.progress(p), st = pr.find(function (x) { return x.k === 'story'; }), q = pr.find(function (x) { return x.k === 'quest'; });
    return !!(st && q && st.b > 0 && q.b > 0 && st.a >= st.b && q.a >= q.b);
  };
  var has = function (id, p) {
    p = p || P(); if (!p || classic(p)) return false;
    if (id === 'reborn') return Number(p.rebirth) > 0;
    if (id === 'politics') return on() && heldN() >= 7 && !!chiefOf(p);
    if (id === 'history') { try { return historyDone(p); } catch (e) { return false; } }
    return false;
  };
  var titleList = function (p) { return TITLES.filter(function (t) { return has(t.id, p); }); };
  W.__afkTitles = {
    TITLES: TITLES, has: has, list: titleList,
    guardCount: function (p) { return hidden() ? titleList(p).length : 0; }   
  };

  
  var NPC_ID = 'npc_afk_mien', NPC_N = '\u7c73\u6069', NPC_T = '\u738b\u90fd\u50b3\u4ee4';
  var css = function () {
    if (document.getElementById('afk-vil-css')) return;
    var st = document.createElement('style'); st.id = 'afk-vil-css';
    st.textContent = '.afk-vil{font-size:14px;color:#e2e8f0}.afk-vil .vn{color:#a39a8e;font-size:12.5px;margin:4px 0 8px;line-height:1.5}'
      + '.afk-vil table{width:100%;border-collapse:collapse}.afk-vil th,.afk-vil td{padding:5px 6px;border-bottom:1px solid #334155;text-align:left;font-variant-numeric:tabular-nums}'
      + '.afk-vil th{color:#fde68a;font-size:12.5px;font-weight:700}.afk-vil tr.chief td{color:#fde68a;background:rgba(234,179,8,.08)}.afk-vil .bar{display:inline-block;width:64px;height:6px;border-radius:3px;background:#334155;overflow:hidden;vertical-align:middle;margin-left:6px}'
      + '.afk-vil .bar i{display:block;height:100%;background:#f59e0b}.afk-vil .gap{color:#fca5a5}.afk-vil .sm{color:#94a3b8;font-size:12px}'
      + '@media (max-width:640px){.afk-vil th.hm,.afk-vil td.hm{display:none}.afk-vil .bar{width:40px}}';
    document.head.appendChild(st);
  };
  var hm = function (ms) { if (!(ms > 0)) return '\u2014'; var h = Math.floor(ms / 3600000), m = Math.ceil((ms % 3600000) / 60000); if (m === 60) { h++; m = 0; } return (h ? h + ' \u5c0f\u6642 ' : '') + m + ' \u5206'; };
  var tableHtml = function (p) {
    var s = store(p), c = chiefOf(p), now = Date.now();
    var rows = KEYS.map(function (k) {
      var x = s.r[k] || { rep: 0, k: 0, b: 0 }, rep = repOf(k, p), g = gapOf(k, p), anchor = Math.max(Number(x.last) || 0, Number(x.dec) || 0);
      var next = rep > 0 && anchor ? anchor + CFG.decayMs - now : 0;
      return '<tr class="' + (k === c ? 'chief' : '') + '"><td>' + (k === c ? '\ud83c\udfd8 ' : '') + esc(labelOf(k)) + '</td>'
        + '<td>' + rep + '<span class="bar"><i style="width:' + (rep / CFG.cap * 100).toFixed(1) + '%"></i></span></td>'
        + '<td class="hm sm">' + (Number(x.k) || 0) + '\uff0f' + CFG.killPer + '\u30fb\u9738\u4e3b ' + (Number(x.b) || 0) + '\uff0f' + CFG.bossPer + '</td>'
        + '<td class="sm">' + (k === c ? '\u6751\u9577' : g > 0 ? '<span class="gap">\u61f8\u6b8a ' + Math.round(g * 100) + '%\uff1a\u602a +' + Math.round(g * 100) + '%\u3001\u9738\u4e3b +' + Math.round(g * 10 * CFG.rbPerStep * 100) + '%</span>' : '\u2014') + '</td>'
        + '<td class="hm sm">' + (k === c ? '\u4e0d\u6703\u4e0b\u964d' : rep > 0 ? hm(next) : '\u2014') + '</td></tr>';
    }).join('');
    return '<table><thead><tr><th>\u5730\u5340</th><th>\u8072\u671b</th><th class="hm">\u4e0b\u4e00\u9ede</th><th>\u72c0\u614b</th><th class="hm">\u4e0b\u6b21\u4e0b\u964d</th></tr></thead><tbody>' + rows + '</tbody></table>';
  };
  var noteHtml = function () {
    return '<div class="vn">\u5728\u5730\u5340\u7684\u91ce\u5916\u3001\u5730\u76e3\u3001\u50b2\u6162\u4e4b\u5854\u6253\u5012 ' + CFG.killPer.toLocaleString() + ' \u96bb\u602a +1 \u8072\u671b\uff0c\u6253\u5012 ' + CFG.bossPer + ' \u96bb\u8a72\u5730\u5340\u7684\u9738\u4e3b +1\uff1b\u4e0a\u9650 ' + CFG.cap + '\u3002'
      + '\u9023\u7e8c 4 \u5c0f\u6642\u6c92\u6709\u5728\u90a3\u500b\u5730\u5340\u6253\u602a\uff0c\u8072\u671b \u2212' + CFG.decay + '\uff08\u4e4b\u5f8c\u6bcf 4 \u5c0f\u6642\u518d \u2212' + CFG.decay + '\uff09\uff1b\u6751\u9577\u5730\u5340\u7684\u8072\u671b\u4e0d\u6703\u4e0b\u964d\u3002<br>'
      + '\u8072\u671b\u6700\u9ad8\u7684\u5730\u5340\u662f\u4f60\u7684<b>\u6751\u9577\u5730\u5340</b>\uff1a\u5c0d\u4e00\u822c\u602a\u7269\u7684\u50b7\u5bb3 +20%\u3001\u51fa\u602a\u8b8a\u6162\u3001\u5546\u5e97\u518d\u6253 5 \u6298\uff1b\u7576\u6751\u9577\u671f\u9593\u6bcf 5 \u5c0f\u6642\uff08\u96e2\u7dda\u4e5f\u7b97\uff09\u738b\u90fd\u9001\u4f86\u9f8d\u4e4b\u947d\u77f3 ' + STIPEND.dia.toLocaleString() + '\u3002'
      + '\u5176\u4ed6\u5730\u5340\u843d\u5f8c\u6751\u9577\u5730\u5340\u8d8a\u591a\uff08\u6bcf 10% \u4e00\u7d1a\uff0c\u6700\u591a 50%\uff09\uff0c\u90a3\u88e1\u7684\u4e00\u822c\u602a\u7269 HP\u3001\u50b7\u5bb3\u3001\u547d\u4e2d\u3001\u9b54\u9632\u8d8a\u9ad8\uff0c\u5730\u5340\u9738\u4e3b\u4e5f\u8d8a\u5e38\u51fa\u73fe\u3002</div>';
  };
  var panel = function (div) {
    if (!div) return; css();
    var p = P();
    if (!p) { div.innerHTML = '<p>\u8acb\u5148\u9032\u5165\u904a\u6232\u3002</p>'; return; }
    if (classic(p)) { div.innerHTML = '<div class="afk-vil"><div class="vn">\u300c\u7d93\u5178\u6a21\u5f0f\u7684\u4e16\u754c\u88e1\uff0c\u738b\u90fd\u7684\u50b3\u4ee4\u9084\u6c92\u6709\u4f86\u5230\u9019\u88e1\u3002\u300d</div></div>'; return; }
    if (!on()) { div.innerHTML = '<div class="afk-vil"><div class="vn">\u300c\u5404\u5730\u7684\u8072\u671b\u7d00\u9304\u66ab\u505c\u4e2d\u3002\u300d</div></div>'; return; }
    decayAll(); syncChief(true);
    var c = store(p).chief;
    var h = '<div class="afk-vil"><div class="vn">\u300c\u738b\u90fd\u8981\u6211\u8a18\u4e0b\u6bcf\u4e00\u4f4d\u5192\u96aa\u8005\u5728\u5404\u5730\u7684\u540d\u8072\u3002\u300d' + (c ? '\u76ee\u524d\u4f60\u662f<b style="color:#fde68a">' + esc(labelOf(c)) + '</b>\u7684\u6751\u9577\u3002' : '\u4f60\u9084\u6c92\u6709\u5728\u4efb\u4f55\u5730\u5340\u7d2f\u7a4d\u8072\u671b\u3002') + '</div>'
      + noteHtml() + tableHtml(p);
    div.innerHTML = h + '</div>';
  };
  try {
    var K = W.__afkNpcKit;
    var def = { id: NPC_ID, n: NPC_N, title: NPC_T, type: 'quest', classicHide: true, d: '\u5f9e\u738b\u90fd\u6d3e\u4f86\u7684\u50b3\u4ee4\u5b98\u7c73\u6069\uff0c\u8a18\u9304\u6bcf\u4e00\u4f4d\u5192\u96aa\u8005\u5728\u5404\u5730\u5340\u7684\u8072\u671b\uff0c\u4e5f\u77e5\u9053\u8ab0\u662f\u54ea\u500b\u5730\u5340\u7684\u6751\u9577\u3002' };
    Object.keys(DB.towns || {}).forEach(function (t) {
      if (/_castle$|^town_rift$|^town_pride$|^town_flame_audience$|^town_elder_council$|^town_sherine$/.test(t)) return;   
      if (K && K.addNpc) K.addNpc(t, def); else { var tw = DB.towns[t]; if (tw && Array.isArray(tw.npcs) && !tw.npcs.some(function (x) { return x.id === NPC_ID; })) tw.npcs.push(def); }
    });
    if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[NPC_ID]) NPC_SPR_FIXED[NPC_ID] = '914';
    if (K && K.hookNpc) K.hookNpc(NPC_ID, NPC_N, NPC_T, panel);
  } catch (e) { console.warn('[AFK-village] NPC', e); }

  
  wrapG('collectionOpenSpecial', function (o) {
    return function () {
      var r = o.apply(this, arguments);
      try {
        var p = P(), body = document.querySelector('#afk-special-book [data-body]');
        if (p && body && act() && !body.querySelector('#afk-vil-sec')) {
          css(); decayAll(); syncChief(true); stipend();
          var c = store(p).chief, got = KEYS.filter(function (k) { return repOf(k, p) > 0; }).length;
          var d = document.createElement('details'); d.className = 'afk-sc-sec'; d.id = 'afk-vil-sec';
          d.innerHTML = '<summary><b>\ud83c\udfd8 \u5730\u5340\u8072\u671b</b><span class="afk-sc-cnt">' + (c ? '\u6751\u9577\uff1a' + esc(labelOf(c)) : got + '\uff0f' + KEYS.length + ' \u500b\u5730\u5340') + '</span></summary>'
            + '<div class="afk-sc-body afk-vil">' + noteHtml() + tableHtml(p) + '</div>';
          body.appendChild(d);
        }
      } catch (e) { console.warn('[AFK-village] collection', e); }
      return r;
    };
  });

  W.__afkVillage = { on: on, CFG: CFG, STIPEND: STIPEND, stipend: stipend, KEYS: KEYS, labelOf: labelOf, store: store, reg: reg, repOf: repOf, chiefOf: chiefOf, syncChief: syncChief, gapOf: gapOf,
    decayAll: decayAll, onKill: onKill, huntRegion: huntRegion, chiefHere: chiefHere, scaleMob: scaleMob, panel: panel, NPC_ID: NPC_ID };
})();

}catch(e){try{console.error("[pack] afk-village.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore, K = W.__afkNpcKit;
  if (T && T.register) T.register({ id: 'starroad', name: '\u661f\u9014\u9060\u5f81\uff08\u526f\u672c\uff09\u8207\u661f\u8fb0\u85e5\u6c34', group: '\u904a\u6232\u5167\u5bb9', seal: true,
    desc: '\u5e2d\u7433\u795e\u6bbf\u7684\u55ac\u65af\u9054\uff1a\u4e09\u500b\u4e16\u754c\u6bcf\u5929\u5404 5 \u6b21\u300110 \u6ce2\u982d\u76ee\u7684\u526f\u672c\u3002\u901a\u95dc\u5f97\u5230\u661f\u8fb0\u85e5\u6c34\uff08\u5347\u7d1a\u9ede\u6578 +1\uff1b\u4e00\u822c 50\u3001\u760b\u72c2\u5e2d\u7433 80\u3001\u5922\u57df\u93e1 110 \u7f50\uff0c\u5404\u81ea\u8a08\u7b97\uff09' });
  if (T && !T.enabled('starroad')) return;
  if (!L || !K || typeof DB === 'undefined' || !DB.maps) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var esc = L.esc, sys = L.sys, clog = L.clog;
  var dayKey = function () { return Math.floor((Date.now() + 8 * 3600000) / 86400000); };
  var mobs = function () { return (typeof mapState !== 'undefined' && mapState.mobs) || []; };

  var CFG = { daily: 5, waves: 10, step: 0.10, dropRate: 0.01, timeMs: 15 * 60 * 1000, lvWin: 15, cap: { normal: 50, mad: 80, dream: 110, rift: 30 }, riftDaily: 1, riftBlood: 500, starsMax: 3 };   
  var WORLD_N = { normal: '\u4e00\u822c', mad: '\u760b\u72c2\u5e2d\u7433', dream: '\u5e2d\u7433\u5922\u57df\u93e1', rift: '\u6b21\u5143\u88c2\u7e2b' };
  var NPC_ID = 'npc_afk_josda', NPC_N = '\u55ac\u65af\u9054', NPC_T = '\u661f\u9014\u56ae\u5c0e', TOWN = 'town_sherine';
  var MAP = 'afk_starroad', MAP_N = '\u661f\u9014\u9060\u5f81';
  var ITEM = 'afk_star_elixir';

  
  L.addItem(ITEM, { n: '\u661f\u8fb0\u85e5\u6c34', type: 'misc', eff: 'afk_star_elixir', c: 'text-sky-200', img: 'assets/icons/items/afk_star_elixir.png', p: 0, noTrade: true, afkStarElixir: true,
    d: '\u661f\u9014\u9060\u5f81\u7684\u76e1\u982d\u51dd\u7d50\u51fa\u7684\u85e5\u6c34\uff0c\u6cdb\u8457\u661f\u5149\u7684\u85cd\u3002\u559d\u4e0b\u5f8c\u5f97\u5230 1 \u9ede\u5347\u7d1a\u9ede\u6578\uff0c\u53ef\u4ee5\u81ea\u7531\u5206\u914d\u3002\u6bcf\u500b\u4e16\u754c\u80fd\u559d\u7684\u6578\u91cf\u4e0d\u540c\uff1a\u4e00\u822c ' + CFG.cap.normal + ' \u7f50\u3001\u760b\u72c2\u5e2d\u7433 ' + CFG.cap.mad + ' \u7f50\u3001\u5e2d\u7433\u5922\u57df\u93e1 ' + CFG.cap.dream + ' \u7f50\u3001\u6b21\u5143\u88c2\u7e2b ' + CFG.cap.rift + ' \u7f50\uff08\u5404\u81ea\u8a08\u7b97\uff09\u3002' });

  
  var store = function (p) {
    p = p || P(); if (!p) return { day: 0, used: 0, clears: 0, runs: 0, pts: {} };
    if (!p.afkStar || typeof p.afkStar !== 'object') p.afkStar = { day: 0, used: 0, clears: 0, runs: 0, pts: {} };
    if (!p.afkStar.pts || typeof p.afkStar.pts !== 'object') p.afkStar.pts = {};
    if (p.afkStar.day !== dayKey()) { p.afkStar.day = dayKey(); p.afkStar.used = 0; p.afkStar.usedW = {}; }
    if (!p.afkStar.usedW || typeof p.afkStar.usedW !== 'object') p.afkStar.usedW = {};
    return p.afkStar;
  };
  
  var usedToday = function (p) { p = p || P(); var s = store(p); return Number(s.usedW[worldOf(p)]) || 0; };
  var riftOn = function () { try { return !!(W.__afkDimRift && W.__afkDimRift.on()); } catch (e) { return false; } };
  var dailyOf = function (w) { return w === 'rift' ? CFG.riftDaily : CFG.daily; };
  var worldOf = function (p) { p = p || P(); if (!p) return 'normal'; if (riftOn()) return 'rift'; if (p.sherineDream && p.sherineMad) return 'dream'; if (p.sherineMad) return 'mad'; return 'normal'; };
  
  var STATS = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
  var natural = function (p, k) { return (Number((p.base || {})[k]) || 0) + (Number((p.alloc || {})[k]) || 0) + (Number((p.panacea || {})[k]) || 0); };
  var noDrop = function (p) { p = p || P(); if (!p) return false; return STATS.filter(function (k) { return natural(p, k) >= 200; }).length >= 2; };
  var ptsTotal = function (p) { var s = store(p).pts; return (Number(s.normal) || 0) + (Number(s.mad) || 0) + (Number(s.dream) || 0) + (Number(s.rift) || 0); };

  
  var drink = function (it) {
    var p = P(); if (!p || !it) return false;
    if (p.classicMode) { sys('<span class="text-amber-300">\u7d93\u5178\u6a21\u5f0f\u4e0d\u80fd\u4f7f\u7528\u3002</span>'); return false; }
    var w = worldOf(p), s = store(p), used = Number(s.pts[w]) || 0;
    if (used >= CFG.cap[w]) { sys('<span class="text-amber-300">\u5728' + WORLD_N[w] + '\u7684\u4e16\u754c\u5df2\u7d93\u559d\u6eff ' + CFG.cap[w] + ' \u7f50\u4e86\u3002</span>'); return false; }
    if ((Number(it.cnt) || 1) > 1) it.cnt = (Number(it.cnt) || 1) - 1; else p.inv.splice(p.inv.indexOf(it), 1);
    s.pts[w] = used + 1; p.bonus = (Number(p.bonus) || 0) + 1;
    sys('<span class="text-sky-200 font-bold">\u4f60\u559d\u4e0b\u661f\u8fb0\u85e5\u6c34\uff0c\u661f\u5149\u6d41\u9032\u5168\u8eab\u2014\u2014\u5347\u7d1a\u9ede\u6578 +1\u3002</span>\uff08' + WORLD_N[w] + '\uff1a' + s.pts[w] + '\uff0f' + CFG.cap[w] + '\uff09');
    try { calcStats(); renderTabs(); updateUI(); saveGame(); } catch (e) {}
    return true;
  };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uid) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid; });
      if (it && it.id === ITEM && !it.lock) { drink(it); try { var left = p.inv.find(function (x) { return x.uid === uid; }); if (left && typeof openModal === 'function') openModal(left, false); else if (typeof closeModal === 'function') closeModal(); } catch (e) {} return; }
      return oUse.apply(this, arguments);
    };
    try { (0, eval)('useItem = window.useItem'); } catch (e) {}
  }
  
  if (typeof W.startRespec === 'function') {
    var oRs = W.startRespec;
    W.startRespec = function () {
      var r = oRs.apply(this, arguments);
      try { var n = ptsTotal(P()); if (n > 0) (0, eval)('if (_respec && !_respec.afkStar) { _respec.pts += ' + n + '; _respec.afkStar = true; }'); } catch (e) {}
      return r;
    };
    try { (0, eval)('startRespec = window.startRespec'); } catch (e) {}
  }

  
  var dungeonMaps = function () { try { return ((MAP_CATEGORIES || {}).dungeon || []).map(function (m) { return m.v; }); } catch (e) { return []; } };
  var DPOOL = null;
  var dungeonBosses = function () {
    if (DPOOL) return DPOOL;
    var seen = {}; DPOOL = [];
    dungeonMaps().forEach(function (v) { (DB.maps[v] || []).forEach(function (id) { var m = DB.mobs[id]; if (m && m.boss && !seen[id] && !m.afkTtmi && !m.questOnly) { seen[id] = 1; DPOOL.push(id); } }); });
    return DPOOL;
  };
  var REF = 65;
  var scaleRb = function (base, Lv) {   
    var k = Lv / REF, m = JSON.parse(JSON.stringify(base));
    m.lv = Lv; m.hp = Math.max(1, Math.round(base.hp * Math.pow(k, 2.5)));
    if (Array.isArray(base.dmg)) m.dmg = [base.dmg[0], Math.max(2, Math.round(base.dmg[1] * k))];
    m.db = Math.max(0, Math.round((base.db || 0) * Math.pow(k, 1.3))); m.hit = Math.round((base.hit || 0) * k); m.ac = Math.round((base.ac || 0) * k); m.mr = Math.round((base.mr || 0) * k);
    ['mag', 'mag2'].forEach(function (f) { var s = m[f]; if (!s) return; if (Array.isArray(s.dmg)) { s.dmg = [s.dmg[0], Math.max(2, Math.round(s.dmg[1] * k))]; s.db = Math.round((s.db || 0) * Math.pow(k, 1.3)); } });
    return m;
  };
  var pickBoss = function (p) {
    var lv = Math.min(120, Math.max(18, Number(p.lv) || 1)), RB = W.__afkRegionBoss;
    var dl = dungeonBosses().filter(function (id) { var x = Number(DB.mobs[id].lv) || 1; return Math.abs(x - lv) <= CFG.lvWin; });
    if (dl.length < 4) dl = dungeonBosses().slice().sort(function (a, b) { return Math.abs((DB.mobs[a].lv || 1) - lv) - Math.abs((DB.mobs[b].lv || 1) - lv); }).slice(0, 6);
    var rl = RB && RB.LIST ? RB.LIST.map(function (b) { return b.id; }).filter(function (id) { return !!DB.mobs[id]; }) : [];
    var all = dl.map(function (id) { return { id: id, rb: false }; }).concat(rl.map(function (id) { return { id: id, rb: true }; }));
    if (!all.length) return null;
    var c = all[Math.floor(Math.random() * all.length)];
    return { id: c.id, base: c.rb ? scaleRb(DB.mobs[c.id], lv) : DB.mobs[c.id] };
  };

  
  DB.maps[MAP] = dungeonBosses().slice(0, 1);
  try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/\u5730\u76e3\u6df1\u5c64.jpg'; } catch (e) {}
  try { if (typeof MAP_DESC !== 'undefined' && !MAP_DESC[MAP]) MAP_DESC[MAP] = '\u55ac\u65af\u9054\u6253\u958b\u7684\u661f\u4e4b\u901a\u9053\u3002\u5341\u9053\u661f\u9580\u5f8c\u9762\uff0c\u5404\u7ad9\u8457\u4e00\u540d\u5f9e\u5404\u5730\u53ec\u4f86\u7684\u982d\u76ee\u3002'; } catch (e) {}
  try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = MAP_N; } catch (e) {}

  var run = null, lastMap = null, leaving = false;
  
  var DISC = { n: 30, gold: 5000000, crystal: 100 };
  var discLeft = function (p) { p = p || P(); if (!p || worldOf(p) !== 'normal') return 0; return Math.max(0, DISC.n - (Number(store(p).disc) || 0)); };
  var costOf = function (p) {
    var DC = W.__afkDiaCost, noFee = !!W.__afkTestNoFee;
    if (worldOf(p) === 'rift') return { disc: false, dia: 0, gold: 0, crystal: 0, dream: 0, blood: noFee ? 0 : CFG.riftBlood };   
    if (discLeft(p) > 0) return { disc: true, dia: 0, gold: noFee ? 0 : DISC.gold, crystal: noFee ? 0 : DISC.crystal, dream: 0 };
    return { disc: false, dia: DC ? DC.COST.starroad : 0, gold: 0, crystal: (DC && !noFee) ? DC.COST.starroadCrystal : 0, dream: (DC && !noFee && worldOf(p) === 'dream') ? DREAM_CRY : 0 };
  };
  var costTxt = function (c) {
    var DC = W.__afkDiaCost, a = [];
    if (c.dia && DC) a.push(DC.txt(c.dia));
    if (c.gold) a.push('\u91d1\u5e63 ' + c.gold.toLocaleString());
    if (c.crystal) a.push('\u5e2d\u7433\u7d50\u6676 ' + c.crystal.toLocaleString());
    if (c.dream) a.push('\u5922\u8277\u7d50\u6676 ' + c.dream.toLocaleString());
    if (c.blood) a.push('\u8840\u9f8d\u947d ' + c.blood.toLocaleString());
    return a.join('\uff0b') || '\u514d\u8cbb';
  };
  var canEnter = function () {
    var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
    if (p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u661f\u9014\u9060\u5f81\u3002';
    var dl = dailyOf(worldOf(p)); if (usedToday(p) >= dl) return '\u5728' + WORLD_N[worldOf(p)] + '\u7684\u4e16\u754c\uff0c\u4eca\u5929\u7684 ' + dl + ' \u6b21\u5df2\u7d93\u7528\u5b8c\uff0c\u660e\u5929\u518d\u4f86\u3002';
    var DC = W.__afkDiaCost, c = costOf(p), miss = null;
    var add = function (t) { miss = (miss ? miss + '\uff1b' : '') + t; };
    if (c.dia && DC) miss = DC.check(c.dia);
    var g = Math.floor(Number(p.gold) || 0); if (c.gold && g < c.gold) add('\u91d1\u5e63\u9084\u5dee ' + (c.gold - g).toLocaleString() + '\uff08\u9700\u8981 ' + c.gold.toLocaleString() + '\uff09');
    var cr = cnt('sherine_crystal'); if (cr < c.crystal) add('\u5e2d\u7433\u7d50\u6676\u9084\u5dee ' + (c.crystal - cr).toLocaleString() + '\uff08\u9700\u8981 ' + c.crystal.toLocaleString() + '\uff09');
    var bh = cnt('afk_blood_dia'); if (bh < (c.blood || 0)) add('\u8840\u9f8d\u947d\u9084\u5dee ' + (c.blood - bh).toLocaleString() + '\uff08\u9700\u8981 ' + c.blood.toLocaleString() + '\uff09');
    var dh = cnt('afk_dream_crystal'); if (dh < c.dream) add('\u5922\u8277\u7d50\u6676\u9084\u5dee ' + (c.dream - dh).toLocaleString() + '\uff08\u9700\u8981 ' + c.dream.toLocaleString() + '\uff09');
    if (miss) return '\u9032\u5834\u8981' + costTxt(c) + '\uff1a' + miss + '\u3002';
    return null;
  };
  var DREAM_CRY = 1000;
  var MW = function () { var m = W.__afkMatWh; return m && m.on() ? m : null; };
  
  var cnt = function (id) { var m = MW(); if (m) return m.total(id); var p = P(); return p ? (p.inv || []).reduce(function (a, i) { return a + (i && i.id === id && !i.lock ? Math.max(1, Math.floor(Number(i.cnt) || 1)) : 0); }, 0) : 0; };
  var takeId = function (id, n) { if (!(n > 0)) return true; var m = MW(); if (m && !m.pull(id, n)) return false; var p = P(); for (var j = p.inv.length - 1; j >= 0 && n > 0; j--) { var it = p.inv[j]; if (!it || it.id !== id || it.lock) continue; var c = Math.max(1, Math.floor(Number(it.cnt) || 1)), u = Math.min(c, n); n -= u; if (c - u <= 0) p.inv.splice(j, 1); else it.cnt = c - u; } return n <= 0; };
  var crys = function () { return cnt('sherine_crystal'); };
  var matTxt = function (id) { var m = MW(); return m ? m.txt(id) : cnt(id).toLocaleString(); };
  var enter = function () {
    var p = P(), why = canEnter(); if (why) { sys('<span class="text-amber-300">' + esc(NPC_N) + '\uff1a' + esc(why) + '</span>'); return false; }
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(MAP)) return false;
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    try { if (typeof closeWarehouseWindow === 'function') closeWarehouseWindow(); } catch (e) {}
    try { if (typeof saveSiegeBossHp === 'function') saveSiegeBossHp(); } catch (e) {}
    var c = costOf(p), DCx = W.__afkDiaCost;
    if (!takeId('sherine_crystal', c.crystal) || !takeId('afk_dream_crystal', c.dream) || !takeId('afk_blood_dia', c.blood || 0)) { sys('<span class="text-amber-300">\u5009\u5eab\u66ab\u6642\u7121\u6cd5\u53d6\u51fa\u6750\u6599\uff0c\u6c92\u6709\u9032\u5834\u3002</span>'); return false; }
    if (c.dia && DCx && !DCx.pay(c.dia)) { if (c.crystal) gainItem('sherine_crystal', c.crystal, true, true); if (c.dream) gainItem('afk_dream_crystal', c.dream, true, true); sys('<span class="text-amber-300">\u9f8d\u4e4b\u947d\u77f3\u5e33\u6236\u66ab\u6642\u7121\u6cd5\u5beb\u5165\uff0c\u6c92\u6709\u9032\u5834\u3002</span>'); return false; }
    if (c.gold) p.gold = Math.max(0, Math.floor(Number(p.gold) || 0) - c.gold);
    if (c.disc) store(p).disc = (Number(store(p).disc) || 0) + 1;
    var s = store(p); s.runW = worldOf(p); s.used++; s.usedW[worldOf(p)] = (Number(s.usedW[worldOf(p)]) || 0) + 1; s.runs = (Number(s.runs) || 0) + 1;
    mapState.current = MAP; p.lastBattleMap = MAP;
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null];
    mapState.targetIdx = -1; mapState.forceBoss = false;
    run = { wave: 1, pending: true, done: false, until: Date.now() + CFG.timeMs };
    s.run = run;   
    lastMap = MAP;
    sys('<span class="font-bold" style="color:#7dd3fc">\u55ac\u65af\u9054\u63ee\u52d5\u661f\u76e4\uff0c\u4f60\u8e0f\u4e0a\u4e86\u661f\u4e4b\u901a\u9053\u2014\u2014\u7b2c 1\uff0f' + CFG.waves + ' \u9053\u661f\u9580\u3002\uff08\u4eca\u5929\u7b2c ' + usedToday(p) + '\uff0f' + dailyOf(worldOf(p)) + ' \u6b21\uff09</span>');
    try { if (typeof _vfxClearAll === 'function') _vfxClearAll(); } catch (e) {}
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
    return true;
  };
  var leave = function (msg) {
    var t0 = run; run = null;
    try { var ps = P(); if (ps && ps.afkStar) delete ps.afkStar.run; } catch (e) {}
    if (msg) sys(msg);
    setTimeout(function () { try { if (mapState.current === MAP && run === null) { setMapSelectors(TOWN); changeMap(true); try { saveGame(); } catch (e) {} } } catch (e) {} }, 1500);
    return t0;
  };
  var victory = function () {
    var p = P(), s = store(p);
    s.clears = (Number(s.clears) || 0) + 1;
    if (s.runW === 'rift') { var dr = p.afkDimRift || (p.afkDimRift = {}); if ((Number(dr.stars) || 0) < CFG.starsMax) { dr.stars = (Number(dr.stars) || 0) + 1; sys('<span class="font-bold" style="color:#f0abfc">\u2728 \u53d6\u56de\u7e41\u661f\u4e4b\u529b\uff08' + dr.stars + '\uff0f' + CFG.starsMax + '\uff09\uff1a\u661f\u5149\u56de\u5230\u4f60\u8eab\u4e0a\uff0c\u6b21\u5143\u88c2\u7e2b\u88e1\u7684\u53d6\u56de\u529b\u91cf +5%\u3002</span>'); try { calcStats(); } catch (e) {} } }
    if (noDrop(p)) { leave('<span class="text-yellow-300 font-bold">\ud83c\udfc6 \u7b2c ' + CFG.waves + ' \u9053\u661f\u9580\u95dc\u4e0a\u4e86\u3002</span>\u55ac\u65af\u9054\u770b\u4e86\u770b\u4f60\uff1a\u300c\u4f60\u7684\u8eab\u9ad4\u5df2\u7d93\u88dd\u4e0d\u4e0b\u66f4\u591a\u661f\u5149\u4e86\u3002\u300d\uff08\u5169\u9805\u80fd\u529b\u7684\u57fa\u672c\u503c\u5df2\u7d93\u5230 200\uff0c\u4e0d\u518d\u7d66\u661f\u8fb0\u85e5\u6c34\uff09'); return; }
    gainItem(ITEM, 1, true, true);
    leave('<span class="text-yellow-300 font-bold">\ud83c\udfc6 \u7b2c ' + CFG.waves + ' \u9053\u661f\u9580\u95dc\u4e0a\u4e86\u3002\u55ac\u65af\u9054\u7684\u661f\u76e4\u4eae\u8d77\uff1a\u4f60\u5f97\u5230\u661f\u8fb0\u85e5\u6c34 ×1\u3002</span>');
  };

  
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      if (mapState.current === MAP) {
        var keep = function () { if (!mapState.mobs[idx] || mapState.mobs[idx]._dead) mapState.mobs[idx] = null; };
        if (!run || run.done || !run.pending || idx !== 1) return keep();
        var p = P(), pk = p && pickBoss(p); if (!pk) return keep();
        var m = L.boss.place(idx, pk.base, { mobId: pk.id, _starRun: true, _starWave: run.wave, noAutoTeleport: true, noCharm: true });   
        var mult = 1 + CFG.step * (run.wave - 1);
        m.hp = Math.max(1, Math.round(m.hp * mult)); m.curHp = m.hp;
        if (Array.isArray(m.dmg)) m.dmg = [m.dmg[0], Math.max(2, Math.round(m.dmg[1] * mult))];
        m.db = Math.round((Number(m.db) || 0) * mult);
        run.pending = false;
        clog('<span class="font-bold" style="color:#7dd3fc">\u3010\u661f\u9580 ' + run.wave + '\uff0f' + CFG.waves + '\u3011</span>' + esc(m.n) + ' \u5f9e\u661f\u9580\u88e1\u8d70\u4e86\u51fa\u4f86\u3002', 'enemy');
        try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(m); } catch (e) {}
        try { if (!S().ff) renderMobs(); } catch (e) {}
        return;
      }
      return oSpawn.apply(this, arguments);
    };
  }
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mobs()[idx];
      var r = oKill.apply(this, arguments);
      try {
        if (m && m._dead && m._starRun && !m._starDone && run && mapState.current === MAP) {
          m._starDone = true;
          if (!noDrop() && Math.random() < CFG.dropRate) { gainItem(ITEM, 1, true, true); sys('<span class="text-sky-200 font-bold">' + esc(m.n) + ' \u8eab\u4e0a\u6389\u51fa\u4e86\u661f\u8fb0\u85e5\u6c34\uff01</span>'); }
          if (run.wave >= CFG.waves) { run.done = true; victory(); }
          else { run.wave++; run.pending = true; sys('<span style="color:#7dd3fc">\u7b2c ' + run.wave + '\uff0f' + CFG.waves + ' \u9053\u661f\u9580\u6253\u958b\u4e86\u3002</span>'); }
        }
      } catch (e) { console.warn('[AFK-starroad] kill', e); }
      return r;
    };
  }
  
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var r = oTick.apply(this, arguments);
      try {
        var cur = mapState.current;
        if (cur !== lastMap) { if (lastMap === MAP && run) run = null; lastMap = cur; }
        var pc = P();
        if (run && pc && pc.afkStar && pc.afkStar.run !== run) run = null;   
        if (!run && cur === MAP && pc && !pc.dead) {   
          var sr = pc.afkStar && pc.afkStar.run;
          if (sr && !sr.done && Number(sr.until) > Date.now() && Number(sr.wave) >= 1) { run = sr; run.pending = !mobs().some(function (x) { return x && x._starRun && !x._dead; }); }
          else if (!leaving) { leaving = true; leave('<span class="text-amber-300">\u661f\u4e4b\u901a\u9053\u5df2\u7d93\u95dc\u9589\uff0c\u4f60\u56de\u5230\u4e86\u5e2d\u7433\u795e\u6bbf\u3002</span>'); setTimeout(function () { leaving = false; }, 2000); }
        }
        if (run && cur === MAP && !run.done && !run.pending && !mobs().some(function (x) { return x && x._starRun && !x._dead; })) run.pending = true;   
        if (run && cur === MAP && !run.done) {
          var p = P();
          if (p && p.dead) leave('<span class="text-red-400">\u4f60\u5728\u661f\u4e4b\u901a\u9053\u88e1\u5012\u4e0b\u4e86\uff0c\u9019\u6b21\u9060\u5f81\u5931\u6557\u3002</span>');
          else if (Date.now() > run.until) leave('<span class="text-red-400">\u661f\u4e4b\u901a\u9053\u958b\u59cb\u5d29\u584c\u2014\u2014\u6642\u9593\u5230\uff0c\u9019\u6b21\u9060\u5f81\u5931\u6557\u3002</span>');
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }

  
  var paint = function (div) {
    var box = div.querySelector('#afk-star-josda'); if (!box) return;
    var p = P(); if (!p) return;
    var s = store(p), why = canEnter(), w = worldOf(p);
    var h = '<div class="ax-h">\u661f\u9014\u9060\u5f81</div><div class="ax-note" style="color:#bae6fd">\u300c\u6211\u7684\u529b\u91cf\u6709\u9650\u2014\u2014\u5728' + ({ normal: '\u9019\u500b\u4e16\u754c', mad: '\u760b\u72c2\u5e2d\u7433\u7684\u4e16\u754c', dream: '\u5e2d\u7433\u5922\u57df\u93e1', rift: '\u6b21\u5143\u88c2\u7e2b' }[w]) + '\uff0c\u6211\u53ea\u80fd\u70ba\u4f60\u958b\u555f ' + CFG.cap[w] + ' \u6b21\u661f\u9580\u3002\u300d\uff08\u5df2\u958b\u555f ' + (Number(s.pts[w]) || 0) + ' \u6b21\uff09</div>'
      + '<div class="ax-note">\u7a7f\u904e ' + CFG.waves + ' \u9053\u661f\u9580\uff0c\u6bcf\u9053\u9580\u5f8c\u662f\u4e00\u540d\u982d\u76ee\uff08\u5730\u76e3\u982d\u76ee\u6216\u5730\u5340\u9738\u4e3b\uff0c\u7167\u4f60\u7684\u7b49\u7d1a\u6311\u9078\uff1b\u8d8a\u5f8c\u9762\u8d8a\u5f37\uff09\u3002\u6253\u8d0f ' + CFG.waves + ' \u9053\u9580\u5f97\u5230\u661f\u8fb0\u85e5\u6c34 ×1\uff0c\u526f\u672c\u88e1\u6bcf\u540d\u982d\u76ee\u53e6\u6709 1% \u6389 1 \u7f50\u3002\u6709\u5169\u9805\u80fd\u529b\u7684\u57fa\u672c\u503c\uff08\u51fa\u751f\uff0b\u914d\u9ede\uff0b\u842c\u80fd\u85e5\uff09\u5230 200 \u4e4b\u5f8c\u5c31\u4e0d\u518d\u6389\u3002'
      + '\u4e00\u822c\u3001\u760b\u72c2\u5e2d\u7433\u3001\u5922\u57df\u93e1\u4e09\u500b\u4e16\u754c\u6bcf\u5929\u5404 ' + CFG.daily + ' \u6b21\uff0c\u6b21\u5143\u88c2\u7e2b\u6bcf\u5929 ' + CFG.riftDaily + ' \u6b21\uff08\u9032\u5834\u5c31\u7b97\uff09\uff0c\u6642\u9650 15 \u5206\u9418\uff1b\u5012\u4e0b\u3001\u6642\u9593\u5230\u6216\u96e2\u958b\u5c31\u5931\u6557\u3002\u50ad\u5175\u53ef\u4ee5\u4e00\u8d77\u9032\u3002</div>'
      + (w === 'rift' ? '<div class="ax-note" style="color:#f0abfc">\u6b21\u5143\u88c2\u7e2b\uff1a\u300c\u53d6\u56de\u7e41\u661f\u4e4b\u529b\u300d\u2014\u2014\u982d\u76ee\u7167\u6b21\u5143\u88c2\u7e2b\u7684\u5f37\u5ea6\u3002\u901a\u95dc\u4e00\u6b21\uff0c\u6b21\u5143\u88c2\u7e2b\u88e1\u7684\u53d6\u56de\u529b\u91cf +5%\uff0c\u6700\u591a ' + CFG.starsMax + ' \u6b21\uff08\u76ee\u524d ' + Math.min(CFG.starsMax, Number(p.afkDimRift && p.afkDimRift.stars) || 0) + '\uff0f' + CFG.starsMax + '\uff09\uff1b\u62ff\u6eff\u5f8c\u53ea\u6709\u4e00\u822c\u5831\u916c\u3002</div>' : '')
      + '<div class="ax-note">\u4eca\u5929\uff08' + WORLD_N[w] + '\uff09\uff1a' + usedToday(p) + '\uff0f' + CFG.daily + ' \u6b21\u3000\u901a\u95dc ' + (Number(s.clears) || 0) + ' \u6b21</div>'
      + '<div class="ax-note">\u9032\u5834\u8cbb\u7528\uff1a' + costTxt(costOf(p)) + (w === 'normal' ? '\uff08\u4e00\u822c\u4e16\u754c\u524d ' + DISC.n + ' \u6b21\u53ea\u8981\u91d1\u5e63 ' + DISC.gold.toLocaleString() + '\uff0b\u5e2d\u7433\u7d50\u6676 ' + DISC.crystal + '\uff0c\u9084\u5269 ' + discLeft(p) + ' \u6b21\uff09' : '') + '\u3000\u6301\u6709\u5e2d\u7433\u7d50\u6676 ' + matTxt('sherine_crystal') + (w === 'dream' ? '\u3001\u5922\u8277\u7d50\u6676 ' + matTxt('afk_dream_crystal') : '') + '</div>'
      + '<div class="ax-note">\u661f\u8fb0\u85e5\u6c34\uff08\u5347\u7d1a\u9ede\u6578 +1\uff09\u5df2\u559d\uff1a\u4e00\u822c ' + (Number(s.pts.normal) || 0) + '\uff0f' + CFG.cap.normal + '\u3001\u760b\u72c2\u5e2d\u7433 ' + (Number(s.pts.mad) || 0) + '\uff0f' + CFG.cap.mad + '\u3001\u5e2d\u7433\u5922\u57df\u93e1 ' + (Number(s.pts.dream) || 0) + '\uff0f' + CFG.cap.dream + '\u3001\u6b21\u5143\u88c2\u7e2b ' + (Number(s.pts.rift) || 0) + '\uff0f' + CFG.cap.rift + '\uff08\u4f60\u73fe\u5728\u7684\u4e16\u754c\uff1a' + WORLD_N[w] + '\uff09</div>';
    h += K.rowHtml({ key: 'enter', name: '\u9032\u5165\u661f\u9014\u9060\u5f81', color: '#bae6fd', desc: '\u4eca\u5929\u5728\u9019\u500b\u4e16\u754c\u9084\u5269 ' + Math.max(0, dailyOf(w) - usedToday(p)) + ' \u6b21\u3002', why: why || '', btns: [['enter', '\u9032\u5165', !why]] }, 'data-star');
    K.repaint(box, h);
  };
  var render = function (div) {
    if (!div) return; K.css();
    div.innerHTML = '<div class="afk-ax"><div class="ax-lore">\u300c\u661f\u661f\u6392\u6210\u7684\u8def\uff0c\u76e1\u982d\u7e3d\u6709\u503c\u5f97\u5e36\u56de\u4f86\u7684\u6771\u897f\u3002\u300d</div></div>';
    var box = document.createElement('div'); box.className = 'afk-ax'; box.id = 'afk-star-josda'; div.appendChild(box);
    paint(div);
    if (!div.__afkStarBound) {
      div.__afkStarBound = true;
      div.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-star]'); if (!b || b.disabled || !div.querySelector('#afk-star-josda')) return; if (b.getAttribute('data-star') === 'enter') enter(); });
    }
  };
  K.addNpc(TOWN, { id: NPC_ID, n: NPC_N, title: NPC_T, type: 'quest', d: '\u5e36\u8457\u661f\u76e4\u7684\u65c5\u4eba\u55ac\u65af\u9054\uff0c\u80fd\u6253\u958b\u901a\u5f80\u5404\u5730\u982d\u76ee\u7684\u661f\u4e4b\u901a\u9053\u2014\u2014\u526f\u672c\u300c\u661f\u9014\u9060\u5f81\u300d\u3002' });
  K.hookNpc(NPC_ID, NPC_N, NPC_T, render);

  W.__afkStarRoad = { CFG: CFG, noDrop: noDrop, MAP: MAP, ITEM: ITEM, NPC_ID: NPC_ID, store: store, worldOf: worldOf, usedToday: usedToday, ptsTotal: ptsTotal, drink: drink, enter: enter, canEnter: canEnter,
    DISC: DISC, discLeft: discLeft, dailyOf: dailyOf, costOf: costOf, run: function () { return run; }, pickBoss: pickBoss, dungeonBosses: dungeonBosses, render: render };
})();

}catch(e){try{console.error("[pack] afk-starroad.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'craftui', name: '\u88fd\u4f5c\u914d\u65b9\u7684\u6750\u6599\u5361', group: '\u4ecb\u9762', desc: 'NPC \u88fd\u4f5c\u7684\u6750\u6599\u6539\u6210\u6709\u5716\u793a\u7684\u6750\u6599\u5361\uff0c\u6301\u6709\uff0f\u9700\u8981\u3001\u9084\u5dee\u5e7e\u500b\u3001\u53ef\u4e0d\u53ef\u4ee5\u5408\u6210\u4e00\u773c\u770b\u5f97\u5230' });
  var on = function () { return !T || T.enabled('craftui'); };
  
  try { var tz = document.createElement('style'); tz.id = 'afk-tipz-css'; tz.textContent = '#pandora-tooltip,.game-tooltip,.afk-tip-layer{z-index:2147483000!important}'; document.head.appendChild(tz); } catch (e) {}
  if (typeof W.craftReqHtml !== 'function') return;
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = function (n) { n = Number(n) || 0; return n.toLocaleString(); };
  var css = function () {
    if (document.getElementById('afk-craftui-css')) return;
    var st = document.createElement('style'); st.id = 'afk-craftui-css';
    st.textContent = '.afk-cr{display:flex;flex-wrap:wrap;gap:6px;align-items:stretch;margin-top:2px}'
      + '.afk-cr-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 4px 4px;border-radius:6px;border:1px solid #475569;background:#0f172a;font-size:13px;line-height:1.25;max-width:100%}'
      + '.afk-cr-chip img{width:26px;height:26px;object-fit:contain;image-rendering:pixelated;flex:none;background:#1e293b;border-radius:4px}'
      + '.afk-cr-chip .gi{width:26px;height:26px;display:flex;align-items:center;justify-content:center;font-size:16px;flex:none}'
      + '.afk-cr-chip .tx{display:flex;flex-direction:column;min-width:0}.afk-cr-chip .nm{color:#e2e8f0;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:12em}'
      + '.afk-cr-chip .ct{font-variant-numeric:tabular-nums;font-size:12px;color:#94a3b8}.afk-cr-chip .ct b{font-size:13px}'
      + '.afk-cr-chip.ok{border-color:#15803d}.afk-cr-chip.ok .ct b{color:#4ade80}'
      + '.afk-cr-chip.can{border-color:#b45309}.afk-cr-chip.can .ct b{color:#fbbf24}'
      + '.afk-cr-chip.no{border-color:#b91c1c}.afk-cr-chip.no .ct b{color:#f87171}'
      + '.afk-cr-chip .x{font-size:11.5px;margin-left:2px}.afk-cr-chip.ok .x{color:#4ade80}.afk-cr-chip.can .x{color:#fbbf24}.afk-cr-chip.no .x{color:#f87171}.afk-cr-chip .lk{color:#94a3b8;font-size:11px}'
      + '.afk-cr-sum{align-self:center;font-size:12.5px;font-weight:700;padding:3px 8px;border-radius:999px;white-space:nowrap}'
      + '.afk-cr-sum.ok{background:rgba(22,163,74,.18);color:#86efac}.afk-cr-sum.can{background:rgba(217,119,6,.18);color:#fcd34d}.afk-cr-sum.no{background:rgba(220,38,38,.18);color:#fca5a5}'
      + '@media (max-width:640px){.afk-cr{gap:4px}.afk-cr-chip{flex:1 1 calc(50% - 4px);min-width:0;padding:3px 6px 3px 3px}.afk-cr-chip .nm{max-width:none;white-space:normal;font-size:12.5px}.afk-cr-chip img,.afk-cr-chip .gi{width:22px;height:22px}.afk-cr-sum{flex:1 1 100%;text-align:center}}';
    document.head.appendChild(st);
  };
  var safe = function (fn, d) { try { return fn(); } catch (e) { return d; } };
  var chip = function (req) {
    var need = Number(req.cnt) || 1;
    if (req.id === 'gold') {
      var g = Number((typeof player !== 'undefined' && player && player.gold) || 0), okG = g >= need;
      return { st: okG ? 'ok' : 'no', html: '<span class="afk-cr-chip ' + (okG ? 'ok' : 'no') + '"><span class="gi">\ud83d\udcb0</span><span class="tx"><span class="nm">\u91d1\u5e63</span><span class="ct"><b>' + fmt(g) + '</b>\uff0f' + fmt(need) + (okG ? '<span class="x">\u2713</span>' : '<span class="x">\u9084\u5dee ' + fmt(need - g) + '</span>') + '</span></span></span>' };
    }
    var d = DB.items[req.id] || { n: req.id };
    var has = safe(function () { return invCountId(req.id); }, 0);
    var st = has >= need ? 'ok' : (safe(function () { return materialObtainable(req.id, need); }, false) ? 'can' : 'no');
    var lk = has < need ? safe(function () { return lockedCountId(req.id); }, 0) : 0;
    var img = safe(function () { return getIconUrl(d); }, '');
    var x = st === 'ok' ? '\u2713' : st === 'can' ? '\u53ef\u5408\u6210' : '\u9084\u5dee ' + fmt(need - has);
    return { st: st, html: '<span class="afk-cr-chip ' + st + ' tip-host" data-tip-id="' + esc(req.id) + '" title="' + esc(d.n) + '">'
      + (img ? '<img src="' + esc(img) + '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">' : '<span class="gi">\ud83d\udce6</span>')
      + '<span class="tx"><span class="nm">' + esc(d.n) + '</span><span class="ct"><b>' + fmt(has) + '</b>\uff0f' + fmt(need) + '<span class="x">' + x + '</span>'
      + (lk > 0 ? '<span class="lk">\uff08\u53e6\u6709 ' + fmt(lk) + ' \u500b\u4e0a\u9396\u4e0d\u8a08\uff09</span>' : '') + '</span></span></span>' };
  };
  var oReq = W.craftReqHtml;
  W.craftReqHtml = function (reqArr) {
    if (!on() || !Array.isArray(reqArr)) return oReq.apply(this, arguments);
    try {
      css();
      try { if (typeof RECIPE_BY_RESULT !== 'undefined' && !RECIPE_BY_RESULT && typeof buildRecipeIndex === 'function') buildRecipeIndex(); } catch (e) {}
      var cs = reqArr.map(chip), no = cs.filter(function (c) { return c.st === 'no'; }).length, can = cs.filter(function (c) { return c.st === 'can'; }).length;
      var sum = no ? '<span class="afk-cr-sum no">\u9084\u7f3a ' + no + ' \u7a2e\u6750\u6599</span>' : can ? '<span class="afk-cr-sum can">\u53ef\u4ee5\u81ea\u52d5\u5408\u6210\u88dc\u9f4a</span>' : '<span class="afk-cr-sum ok">\u6750\u6599\u9f4a\u5168</span>';
      return '<span class="afk-cr">' + cs.map(function (c) { return c.html; }).join('') + sum + '</span>';
    } catch (e) { return oReq.apply(this, arguments); }
  };
  try { (0, eval)('craftReqHtml = window.craftReqHtml'); } catch (e) {}
  W.__afkCraftUi = { on: on, chip: chip };
})();

}catch(e){try{console.error("[pack] afk-craftui.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof W._clanReadStateResult !== 'function' || typeof W._clanWriteState !== 'function' || typeof W._clanDefaultState !== 'function') return;
  var KEY = (typeof CLAN_STATE_KEY === 'string' && CLAN_STATE_KEY) ? CLAN_STATE_KEY : 'fb5_clan_state_v1', BAK = 'fb5_clan_core_bak';
  var lsGet = function (k) { try { return typeof _lsGet === 'function' ? _lsGet(k) : localStorage.getItem(k); } catch (e) { return null; } };
  var lsSet = function (k, v) { try { if (typeof _lsSet === 'function') return _lsSet(k, v); localStorage.setItem(k, v); return true; } catch (e) { return false; } };
  var payloadOf = function () {
    var raw = lsGet(KEY); if (raw == null) return { raw: null, text: null };
    var text = raw;
    try { if (raw.slice(0, 4) === 'LZ1:') text = LZString.decompressFromUTF16(raw.slice(4)); } catch (e) { text = null; }
    if (typeof text === 'string' && typeof _saveUnwrap === 'function') { try { var u = _saveUnwrap(text); if (u && u.payload != null) text = u.payload; } catch (e) {} }
    return { raw: raw, text: typeof text === 'string' ? text : null };
  };
  
  var dig = function (text, field) {
    var i = text.indexOf('"' + field + '":'); if (i < 0) return undefined;
    var j = i + field.length + 3; while (j < text.length && /\s/.test(text[j])) j++;
    if (text[j] !== '{') { var m = /^-?\d+(\.\d+)?/.exec(text.slice(j)); return m ? Number(m[0]) : undefined; }
    var depth = 0, inStr = false, esc = false;
    for (var k = j; k < text.length; k++) {
      var c = text[k];
      if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; continue; }
      if (c === '"') inStr = true; else if (c === '{') depth++; else if (c === '}') { depth--; if (depth === 0) { try { return JSON.parse(text.slice(j, k + 1)); } catch (e) { return undefined; } } }
    }
    return undefined;
  };
  var readBak = function () { try { var s = lsGet(BAK); return s ? JSON.parse(s) : null; } catch (e) { return null; } };
  var lastBak = 0, lastBakStr = '';
  var backup = function (st) {
    if (!st || Date.now() - lastBak < 60000) return;
    lastBak = Date.now();
    try { var s = JSON.stringify({ xp: st.xp || 0, modes: st.modes || {}, members: st.members || {}, at: Date.now() }); if (s !== lastBakStr && (st.modes && (st.modes.normal || st.modes.classic))) { lsSet(BAK, s); lastBakStr = s; } } catch (e) {}
  };
  var tried = false;
  var salvage = function () {
    var pl = payloadOf(), got = null, src = '';
    if (pl.text) {
      var modes = dig(pl.text, 'modes'), members = dig(pl.text, 'members'), xp = dig(pl.text, 'xp');
      if (modes && typeof modes === 'object' && (modes.normal || modes.classic)) { got = { modes: modes, members: members && typeof members === 'object' ? members : {}, xp: typeof xp === 'number' ? xp : 0 }; src = 'text'; }
    }
    if (!got) { var b = readBak(); if (b && b.modes && (b.modes.normal || b.modes.classic)) { got = b; src = 'backup'; } }
    if (!got) return null;
    var st = _clanDefaultState();
    st.xp = Math.max(0, Number(got.xp) || 0); st.modes = { normal: got.modes.normal || null, classic: got.modes.classic || null }; st.members = got.members || {};
    var ok = false; try { ok = _clanWriteState(st) !== false; } catch (e) { ok = false; }
    if (!ok) return null;
    W.__afkClanFix.last = { at: Date.now(), src: src };
    setTimeout(function () { try { if (typeof logSys === 'function') logSys('<span class="text-amber-300">\u8840\u76df\u8cc7\u6599\u8b80\u53d6\u5931\u6557\uff0c\u5df2\u5f9e' + (src === 'backup' ? '\u5099\u4efd' : '\u539f\u672c\u7684\u8cc7\u6599') + '\u6551\u56de\u4f60\u7684\u8840\u76df\uff1b\u5176\u4ed6 NPC \u8840\u76df\u540d\u518a\u91cd\u65b0\u7522\u751f\u3002</span>'); } catch (e) {} }, 0);
    return true;
  };
  var o = W._clanReadStateResult;
  W._clanReadStateResult = function () {
    var r = o.apply(this, arguments);
    try {
      if (r && r.ok) {
        
        var emptyModes = !(r.state && r.state.modes && (r.state.modes.normal || r.state.modes.classic));
        if (emptyModes && !tried) { var pl = payloadOf(); if (pl.raw && pl.raw.slice(0, 4) === 'LZ1:' && !pl.text) { tried = true; if (salvage()) { var r3 = o.apply(this, arguments); tried = false; if (r3 && r3.ok) return r3; } } }
        backup(r.state); return r;
      }
      if (!tried && r && /\u7121\u6cd5\u8b80\u53d6/.test(String(r.error || ''))) {
        tried = true;
        if (salvage()) { var r2 = o.apply(this, arguments); if (r2 && r2.ok) { tried = false; return r2; } }
      }
    } catch (e) { console.warn('[AFK-clanfix]', e); }
    return r;
  };
  try { (0, eval)('_clanReadStateResult = window._clanReadStateResult'); } catch (e) {}
  W.__afkClanFix = { dig: dig, salvage: salvage, backup: backup, payloadOf: payloadOf, BAK: BAK, last: null };
})();

}catch(e){try{console.error("[pack] afk-clanfix.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, GOLD_PER = 100000;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var dia = function () { try { return Math.max(0, Math.floor(Number(W.pandoraGetSharedDiamonds()) || 0)); } catch (e) { return 0; } };
  var gold = function () { var p = P(); return p ? Math.max(0, Math.floor(Number(p.gold) || 0)) : 0; };
  var fmt = function (n) { return Number(n || 0).toLocaleString(); };
  var goldOf = function (d) { return Math.round(d * GOLD_PER); };
  var txt = function (d) { return '\u9f8d\u4e4b\u947d\u77f3 ' + fmt(d) + '\uff0b\u91d1\u5e63 ' + fmt(goldOf(d)); };
  var off = function () { return !!W.__afkTestNoFee; };
  var check = function (d) {
    if (!(d > 0) || off()) return null;
    var miss = [], hd = dia(), hg = gold(), g = goldOf(d);
    if (hd < d) miss.push('\u9f8d\u4e4b\u947d\u77f3\u9084\u5dee ' + fmt(d - hd) + '\uff08\u9700\u8981 ' + fmt(d) + '\uff09');
    if (hg < g) miss.push('\u91d1\u5e63\u9084\u5dee ' + fmt(g - hg) + '\uff08\u9700\u8981 ' + fmt(g) + '\uff09');
    return miss.length ? miss.join('\uff1b') : null;
  };
  var pay = function (d) {
    if (!(d > 0) || off()) return true;
    if (check(d)) return false;
    var r = null; try { r = W.pandoraAdjustSharedDiamonds(-d) || {}; } catch (e) { r = {}; }
    if (!r.ok) return false;
    var p = P(); if (p) p.gold = gold() - goldOf(d);
    try { if (typeof updateUI === 'function') updateUI(); } catch (e) {}
    return true;
  };
  W.__afkDiaCost = { GOLD_PER: GOLD_PER, check: check, pay: pay, txt: txt, goldOf: goldOf, have: function () { return { dia: dia(), gold: gold() }; },
    COST: { mioUp: 5000, braceMake: 10000, braceUp: [20000, 30000, 30000], starroad: 1000, starroadCrystal: 1000, sigilOn: 50000, sigilOff: 10000, dmark: 500, rune: 5000 } };
})();

}catch(e){try{console.error("[pack] afk-diacost.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'fix1101', name: '\u4fee\u6b63\uff1a\u56db\u9f8d\u80cc\u666f\u3001\u526f\u672c\u8996\u7a97\u3001\u88ab\u96c7\u7528\u8f49\u751f\u3001\u661f\u8ff4\u9023\u7e8c\u6311\u6230', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', seal: true,
    desc: '\u56db\u9f8d\u526f\u672c\u6700\u5f8c\u4e00\u5c64\u7528\u91ce\u5916\u540c\u4e00\u5f35\u9f8d\u5730\u5716\uff1b\u9032\u526f\u672c\u81ea\u52d5\u95dc NPC \u8996\u7a97\uff1b\u88ab\u96c7\u7528\u4e2d\u4e0d\u80fd\u8f49\u751f\uff1b\u6697\u5922\u661f\u8ff4\u53ef\u9078\u9023\u7e8c\u6311\u6230' });
  var on = function () { return !T || T.enabled('fix1101'); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var sys = function (h) { try { logSys(h); } catch (e) {} };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  
  var LAIR_BG = {
    antharas_lair: '\u5b89\u5854\u745e\u65af\u68f2\u606f\u5730',
    cr_fafurion_lair: '\u6cd5\u5229\u6602\u6d1e\u7a74',
    cr_valakas_lair: '\u5df4\u62c9\u5361\u65af\u5de2\u7a74',
    cr_lindvior_lair: '\u707d\u5384\u7684\u6797\u5fb7\u62dc\u723e\u68f2\u606f\u5730'
  };
  if (typeof W.applyAreaBackground === 'function') {
    var oBg = W.applyAreaBackground;
    W.applyAreaBackground = function () {
      var r = oBg.apply(this, arguments);
      try {
        var nm = on() && typeof mapState !== 'undefined' && LAIR_BG[mapState.current];
        var bv = nm && document.getElementById('battle-view');
        if (bv) { bv.style.backgroundImage = 'url("assets/area/1920x1080/' + nm + '.jpg")'; bv.style.backgroundSize = 'cover'; bv.classList.add('area-fit'); bv.classList.add('has-bg'); }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('applyAreaBackground = window.applyAreaBackground'); } catch (e) {}
  }

  
  if (typeof W.enterOblivionMap === 'function') {
    var oEnter = W.enterOblivionMap;
    W.enterOblivionMap = function () {
      var r = oEnter.apply(this, arguments);
      try {
        var cur = typeof mapState !== 'undefined' ? String(mapState.current || '') : '';
        if (on() && cur && cur.indexOf('town_') !== 0) {
          if (typeof closeNpcInteraction === 'function') closeNpcInteraction();
          if (typeof closeWarehouseWindow === 'function') closeWarehouseWindow();
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('enterOblivionMap = window.enterOblivionMap'); } catch (e) {}
  }

  
  var hiredBy = function () {
    try { return (typeof currentRoleMercenaryEmployer === 'function') ? currentRoleMercenaryEmployer() : null; } catch (e) { return null; }
  };
  var hiredMsg = function (em) {
    return '\u9019\u500b\u89d2\u8272\u6b63\u88ab\u300c' + (em.employerName || '\u672a\u547d\u540d') + '\u300d\uff08\u5b58\u6a94 ' + em.employerSlot + '\uff09\u96c7\u7528\u70ba\u50ad\u5175\uff0c\u88ab\u96c7\u7528\u671f\u9593\u4e0d\u80fd\u8f49\u751f\u3002'
      + '\u8acb\u5148\u5207\u63db\u5230\u300c' + (em.employerName || '\u96c7\u4e3b') + '\u300d\uff0c\u5728\u968a\u4f0d\u88e1\u89e3\u6563\u9019\u500b\u89d2\u8272\uff0c\u518d\u56de\u4f86\u8f49\u751f\u3002';
  };
  var blockRebirth = function () {
    if (!on()) return null;
    var em = hiredBy(); if (!em) return null;
    var m = hiredMsg(em);
    sys('<span class="text-red-400 font-bold">\u7121\u6cd5\u8f49\u751f\uff1a</span><span class="text-red-300">' + esc(m) + '</span>');
    try { if (W.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u7121\u6cd5\u8f49\u751f', message: m, okText: '\u77e5\u9053\u4e86', cancelText: '\u95dc\u9589' }); } catch (e) {}
    return m;
  };
  var wrapRebirth = function () {
    if (typeof W.doRebirth === 'function' && !W.doRebirth.__afkHire) {
      var oR = W.doRebirth;
      W.doRebirth = function () { var m = blockRebirth(); if (m) return { ok: false, msg: m, hired: true }; return oR.apply(this, arguments); };
      W.doRebirth.__afkHire = true;
    }
    if (typeof W.enterHades === 'function' && !W.enterHades.__afkHire) {
      var oH = W.enterHades;
      W.enterHades = function () { if (blockRebirth()) return; return oH.apply(this, arguments); };
      W.enterHades.__afkHire = true;
      if (W.unlockHades && !W.unlockHades.__afkHire) W.unlockHades = W.enterHades;
    }
  };
  wrapRebirth();
  W.addEventListener('load', wrapRebirth);

  
  var CORES = 1000;
  var rep = { on: false, runs: 0, wins: 0 };
  var coreN = function () { var m = W.__afkMatWh; return (m && m.on()) ? m.total('mat_crack_core') : invCnt('mat_crack_core'); };   
  var invCnt = function (id) { var p = P(); return p ? (p.inv || []).reduce(function (s, i) { return s + (i && i.id === id ? Math.max(1, Math.floor(Number(i.cnt) || 1)) : 0); }, 0) : 0; };
  var stopRep = function (why) {
    if (!rep.on) return;
    rep.on = false;
    sys('<span class="text-fuchsia-300">\u6697\u5922\u661f\u8ff4\u9023\u7e8c\u6311\u6230\u7d50\u675f\uff1a\u5171 ' + rep.runs + ' \u5834\uff08\u64ca\u5012 ' + rep.wins + ' \u5834\uff09' + (why ? '\uff0c' + esc(why) : '') + '\u3002</span>');
  };
  var wrapDS = function () {
    if (typeof W.enterDreamStar !== 'function' || W.enterDreamStar.__afkRep) return;
    var oDS = W.enterDreamStar;
    var go = function (mode) { var before = !!(S().dreamStar && S().riftRun); oDS(mode); var now = !!(S().dreamStar && S().riftRun); if (now && !before && rep.on) rep.runs++; };
    W.enterDreamStar = function (mode) {
      if (!on() || mode === 'multi') return oDS.apply(this, arguments);
      if (mode === 'force' || mode === '__auto') return go(mode === '__auto' ? 'force' : mode);
      var have = coreN(), n = Math.floor(have / CORES);
      if (n < 2 || !(W.AFK_UI && AFK_UI.confirm)) { rep.on = false; return go(mode); }
      AFK_UI.confirm({
        title: '\u6697\u5922\u661f\u8ff4',
        message: '\u8eab\u4e0a\u6709 ' + have.toLocaleString() + ' \u9846\u9f9c\u88c2\u4e4b\u6838\uff0c\u5920\u6311\u6230 ' + n + ' \u5834\uff08\u6bcf\u5834 ' + CORES + ' \u9846\uff09\u3002\n\n'
          + '\u9023\u7e8c\u6311\u6230\uff1a\u6253\u5012\u5922\u5883\u8005\u5f8c\u81ea\u52d5\u518d\u9032\u4e0b\u4e00\u5834\uff0c\u76f4\u5230\u9f9c\u88c2\u4e4b\u6838\u4e0d\u5920\u3001\u968a\u4f0d\u6253\u8f38\uff08\u5168\u5012\u6216 15 \u5206\u9418\u81ea\u7206\uff09\u3001\u6216\u4f60\u81ea\u5df1\u96e2\u958b\u70ba\u6b62\u3002\n'
          + '\u53ea\u6253\u4e00\u6b21\uff1a\u6253\u5b8c\u5c31\u56de\u5230\u6642\u7a7a\u88c2\u75d5\u5165\u53e3\u3002',
        okText: '\u9023\u7e8c\u6311\u6230\uff08\u6700\u591a ' + n + ' \u5834\uff09', cancelText: '\u53ea\u6253\u4e00\u6b21',
        onOk: function () { rep = { on: true, runs: 0, wins: 0 }; go(mode); if (!(S().dreamStar && S().riftRun)) rep.on = false; },
        onCancel: function () { rep.on = false; go(mode); },
        onDismiss: function () {}   
      });
    };
    W.enterDreamStar.__afkRep = true;
  };
  wrapDS();
  W.addEventListener('load', wrapDS);
  if (typeof W.riftEndRun === 'function') {
    var oEnd = W.riftEndRun;
    W.riftEndRun = function () {
      var ds = !!(S().dreamStar && S().riftRun), won = ds && !!S()._dsOver;
      var r = oEnd.apply(this, arguments);
      if (ds && rep.on) {
        if (!won) stopRep('\u9019\u4e00\u5834\u6c92\u6709\u64ca\u5012\u5922\u5883\u8005\uff08\u6253\u8f38\u6216\u81ea\u5df1\u96e2\u958b\uff09');
        else {
          rep.wins++;
          setTimeout(function () {   
            try {
              if (!rep.on) return;
              var p = P();
              if (!p || p.dead) { stopRep('\u89d2\u8272\u5012\u4e0b\u4e86'); return; }
              if (coreN() < CORES) { stopRep('\u9f9c\u88c2\u4e4b\u6838\u7528\u5b8c\u4e86'); return; }
              if (typeof mapState !== 'undefined' && mapState.current !== 'town_rift') { stopRep('\u4f60\u96e2\u958b\u4e86\u6642\u7a7a\u88c2\u75d5\u5165\u53e3'); return; }
              W.enterDreamStar('__auto');
              if (!(S().dreamStar && S().riftRun)) stopRep('\u7121\u6cd5\u518d\u6b21\u9032\u5165');
            } catch (e) { stopRep('\u9032\u5834\u5931\u6557'); }
          }, 1500);
        }
      }
      return r;
    };
    try { (0, eval)('riftEndRun = window.riftEndRun'); } catch (e) {}
  }

  W.__afkFix1101 = { LAIR_BG: LAIR_BG, hiredBy: hiredBy, rep: function () { return rep; }, stopRep: stopRep };
})();

}catch(e){try{console.error("[pack] afk-fix1101.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'npctabs', name: 'NPC \u591a\u529f\u80fd\u5206\u9801', group: '\u904a\u6232\u4ecb\u9762', seal: true,
    desc: '\u540c\u4e00\u500b NPC \u6709\u597d\u5e7e\u7a2e\u529f\u80fd\uff08\u8a66\u7149\u3001\u5287\u60c5\u3001\u8077\u696d\u5287\u60c5\u3001\u6311\u6230\u3001\u5408\u6210\u2026\uff09\u6642\u5206\u6210\u5206\u9801\uff0c\u4e00\u6b21\u53ea\u770b\u4e00\u7a2e' });
  if (T && !T.enabled('npctabs')) return;

  var loreName = function (el) {
    var t = el.querySelector('.alq-title'), s = String((t && t.textContent) || '').replace(/^\s*\ud83d\udcdc\s*/, '').replace(/^\u5287\u60c5/, '').replace(/[\u300c\u300d]/g, '').trim();
    return s || '\u5287\u60c5';
  };
  
  var RULES = [
    ['.afk-saga-sec', 'saga', '\u8077\u696d\u5287\u60c5'],
    ['.alq', 'lore', loreName],
    ['#afk-kurt-gunter', 'kurt', '\u514b\u7279\u7684\u8ffd\u6bba\u4ee4'],
    ['#afk-hp-panel', 'halpas', '\u95c7\u9f8d\u6311\u6230'],
    ['#afk-arts-embed', 'arts', '\u8f49\u751f\u6280\u85dd'],
    ['#afk-rb-fix', 'rbfix', '\u8f49\u751f\u9ede\u6578\u6821\u6b63'],
    ['#afk-hd-joe', 'hardin', '\u54c8\u6c40\u7684\u6642\u7a7a'],
    ['#afk-lost-panel', 'lost', '\u788e\u7247\u7194\u9444'],
    ['#rp-modal', 'relicplus', '\u907a\u7269\u5f37\u5316'],
    ['#afk-poly-codex', 'poly', '\u8b8a\u8eab\u6536\u96c6\u518a'],
    ['#afk-card-ascension-synth', 'synth', '\u9ad8\u968e\u8b8a\u8eab\u5361\u5408\u6210'],
    ['#afk-cloth-panel', 'cloth', '\u8056\u8863\u5149\u8f1d'],
    ['#afk-codex', 'codex', '\u8b8a\u8eab\u5361\u518a']
  ];
  
  var PRIMARY = { relicsmith: 'relicplus', rebirtharts: 'arts' };
  var TYPE_LABEL = { quest: '\u4efb\u52d9', craft: '\u88fd\u4f5c', shop: '\u5546\u5e97', relicsmith: '\u907a\u7269', warehouse: '\u5009\u5eab' };
  var current = { npc: null, type: null }, chosen = Object.create(null);

  var classify = function (el) {
    if (!el || el.nodeType !== 1 || el.id === 'afk-npctabs') return null;
    if (/-intro$/.test(el.id || '') || (el.classList.contains('afk-ax') && !el.id && el.querySelector && !el.querySelector('button,.alq'))) return { pin: true };
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i];
      if (el.matches(r[0])) {
        var key = r[1] === 'lore' ? 'lore:' + (el.id || loreName(el)) : r[1];
        return { key: key, label: typeof r[2] === 'function' ? r[2](el) : r[2] };
      }
    }
    return null;
  };
  var coreLabel = function (els) {
    var txt = els.map(function (e) { return e.textContent || ''; }).join(' ').slice(0, 200);
    if (/\u8a66\u7149/.test(txt)) return '\u8a66\u7149';
    return TYPE_LABEL[current.type] || '\u4e3b\u8981\u529f\u80fd';
  };

  var CSS_ID = 'afk-npctabs-css';
  var css = function () {
    if (document.getElementById(CSS_ID)) return;
    var st = document.createElement('style'); st.id = CSS_ID;
    var B = '#interaction-content #afk-npctabs button.nt';   
    st.textContent = '#afk-npctabs{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:6px;padding:6px 2px 8px;margin-bottom:8px;'
      + 'background:linear-gradient(180deg,#25232a 85%,rgba(37,35,42,0));border-bottom:1px solid #594638}'
      + B + '{padding:6px 14px!important;font-size:15px!important;font-weight:700;border-radius:6px 6px 3px 3px!important;border:1px solid #5b4632!important;'
      + 'background:linear-gradient(180deg,#3a3238,#1d1a1f)!important;color:#a8936c!important;cursor:pointer;line-height:1.3;box-shadow:none!important}'
      + B + ':hover{border-color:#a67c52!important;color:#e7d2a7!important}'
      + B + '.on{background:linear-gradient(180deg,#8a5f32,#4a3220)!important;border-color:#e0ad62!important;color:#fff4d6!important;box-shadow:0 0 0 1px #e0ad62 inset,0 0 10px rgba(224,173,98,.45)!important}'
      + '@media (max-width:640px){' + B + '{padding:6px 10px!important;font-size:14px!important}}';
    document.head.appendChild(st);
  };

  var applying = false, obs = null, box = null;
  var show = function (el, on) {
    if (on) { if (el.getAttribute('data-afk-nthid')) { el.style.display = el.getAttribute('data-afk-ntdisp') === '-' ? '' : el.getAttribute('data-afk-ntdisp'); el.removeAttribute('data-afk-nthid'); el.removeAttribute('data-afk-ntdisp'); } }
    else if (!el.getAttribute('data-afk-nthid')) { el.setAttribute('data-afk-ntdisp', el.style.display || '-'); el.setAttribute('data-afk-nthid', '1'); el.style.display = 'none'; }
  };
  var apply = function () {
    var c = box || document.getElementById('interaction-content'); if (!c) return;
    applying = true; if (obs) obs.disconnect();
    try {
      var old = c.querySelector(':scope > #afk-npctabs'); if (old) old.remove();
      var kids = Array.prototype.slice.call(c.children), core = [], tabs = [], firstNonPin = null;
      kids.forEach(function (el) {
        var k = classify(el);
        if (k && k.pin) return;
        if (!firstNonPin) firstNonPin = el;
        if (k) tabs.push({ key: k.key, label: k.label, els: [el] });
        else core.push(el);
      });
      var coreHas = core.some(function (e) { return (e.textContent || '').trim() || e.querySelector('img,button,input'); });
      if (coreHas) tabs.unshift({ key: 'core', label: coreLabel(core), els: core });
      else { var pk = PRIMARY[current.type], pi = -1; tabs.forEach(function (t, i) { if (pi < 0 && t.key === pk) pi = i; }); if (pi > 0) tabs.unshift(tabs.splice(pi, 1)[0]); }
      if (tabs.length < 2) { kids.forEach(function (el) { show(el, true); }); return; }
      css();
      var want = chosen[current.npc] && tabs.some(function (t) { return t.key === chosen[current.npc]; }) ? chosen[current.npc] : tabs[0].key;
      tabs.forEach(function (t) { t.els.forEach(function (el) { show(el, t.key === want); }); });
      var bar = document.createElement('div'); bar.id = 'afk-npctabs';
      bar.innerHTML = tabs.map(function (t) { return '<button type="button" class="nt' + (t.key === want ? ' on' : '') + '" data-nt="' + String(t.key).replace(/"/g, '&quot;') + '">' + String(t.label).replace(/[&<>]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[x]; }) + '</button>'; }).join('');
      bar.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-nt]'); if (!b) return;
        chosen[current.npc] = b.getAttribute('data-nt');
        apply();
        try { c.scrollTop = 0; } catch (e) {}
      });
      c.insertBefore(bar, firstNonPin || c.firstChild);
    } catch (e) { console.warn('[AFK-npctabs]', e); }
    finally { applying = false; if (obs) obs.observe(c, { childList: true }); }
  };
  var queued = false;
  var schedule = function () { if (queued || applying) return; queued = true; Promise.resolve().then(function () { queued = false; apply(); }); };

  var init = function () {
    box = document.getElementById('interaction-content'); if (!box || typeof MutationObserver === 'undefined') return;
    obs = new MutationObserver(function () { if (!applying) schedule(); });
    obs.observe(box, { childList: true });
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId, townId) {
      current.npc = npcId;
      try { var t = DB.towns[townId || (typeof mapState !== 'undefined' && mapState.current)]; var n = t && (t.npcs || []).find(function (x) { return x.id === npcId; }); current.type = n ? n.type : null; } catch (e) { current.type = null; }
      var r = oNpc.apply(this, arguments);
      schedule();
      return r;
    };
    try { (0, eval)('interactNPC = window.interactNPC'); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  W.__afkNpcTabs = { apply: apply, chosen: chosen, current: current, RULES: RULES };
})();

}catch(e){try{console.error("[pack] afk-npctabs.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
