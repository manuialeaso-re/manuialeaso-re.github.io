 
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('rebirth')) return;
  if (typeof window.recomputeStats !== 'function') { console.warn('[AFK-rebirth] \u627e\u4e0d\u5230 recomputeStats\uff0c\u7565\u904e'); return; }

  var reborn = function () { return !!(typeof player !== 'undefined' && player && player.rebirth > 0); };
  
  
  function potionMultiplier(actor) { return actor && actor.rebirth > 0 ? 3 : 1; }
  if (typeof window.potionHealBase === 'function') {
    var originalPotionHealBase = window.potionHealBase;
    window.potionHealBase = function (def, actor) {
      return originalPotionHealBase.call(this, def) * potionMultiplier(actor || (typeof player !== 'undefined' ? player : null));
    };
  }
  window.__afkAttrCap = function () { return reborn() ? 200 : 100; };
  window.__afkAllocCap = function () { return reborn() ? 200 : 60; };

  
  if (typeof window.lookupStep === 'function') {
    var oLook = window.lookupStep;
    window.lookupStep = function (val, table, def) {
      if (!(val > 100) || !reborn()) return oLook.apply(this, arguments);
      var v100 = oLook(100, table, def), v80 = oLook(80, table, def);
      if (typeof v100 !== 'number' || typeof v80 !== 'number') return v100;
      return v100 + Math.floor((v100 - v80) / 20 * (val - 100));
    };
  }

  
  ['getStrMeleeCrit', 'getDexRangedCrit', 'getIntMagicCrit', 'getConPotionPct'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function (v) {
      if (!(v > 100) || !reborn()) return o.apply(this, arguments);
      var a = o.call(this, 100), b = o.call(this, 80);
      return a + Math.floor((a - b) / 20 * (v - 100));
    };
  });

  
  
  
  
  var recRaw = function (oB) {
    return function (p, d) {
      var r; if (typeof oB === 'function') r = oB.apply(this, arguments);
      try { d._raw = { str: d.str, dex: d.dex, int: d.int, con: d.con, wis: d.wis, cha: d.cha }; } catch (e) {}
      return r;
    };
  };
  window.__afkAttrBoost = recRaw(window.__afkAttrBoost);
  var outerRaw = function () { window.__afkAttrBoost = recRaw(window.__afkAttrBoost); };
  if (document.readyState === 'complete') setTimeout(outerRaw, 0); else window.addEventListener('load', outerRaw);
  
  
  window.__afkStatTotal = function (k) {
    var d = player && player.d; if (!d) return 0;
    var raw = d._raw, cap = window.__afkAttrCap(), v = Number(d[k]) || 0;
    if (!raw || player.classicMode || typeof raw[k] !== 'number') return v;
    return raw[k] + (v - Math.min(cap, raw[k]));
  };
  var useRaw = function (fn, key) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function (v) {
      try { var d = player && player.d, raw = d && d._raw && d._raw[key]; if (raw > v && v === d[key] && v >= window.__afkAttrCap()) return o.call(this, raw); } catch (e) {}
      return o.apply(this, arguments);
    };
  };
  [['getStrMeleeDmg', 'str'], ['getStrMeleeHit', 'str'], ['getStrMeleeCrit', 'str'], ['getDexRangedDmg', 'dex'], ['getDexRangedHit', 'dex'], ['getDexRangedCrit', 'dex'],
   ['getIntMagicDmg', 'int'], ['getIntMagicHit', 'int'], ['getIntMagicCrit', 'int'], ['getIntExtraMp', 'int'],
   
   ['getDexAC', 'dex'], ['getIntMpReduce', 'int'], ['getConHpRegenMax', 'con'], ['getConPotionPct', 'con'],
   ['getWisMpRegen', 'wis'], ['getWisBlueBonus', 'wis'], ['getWisGrowth', 'wis'], ['wisMpRegenIntervalTicks', 'wis']].forEach(function (a) { useRaw(a[0], a[1]); });
  
  
  var rawOf = function (v, key) { try { var d = player && player.d, raw = d && d._raw && d._raw[key]; if (raw > v && v === d[key] && v >= window.__afkAttrCap()) return raw; } catch (e) {} return v; };
  var HALFK = 0.5;
  (function () {
    var oG = window.getConGrowth;
    if (typeof oG === 'function') window.getConGrowth = function (con, cls) {
      if (!reborn()) return oG.apply(this, arguments);
      var v = rawOf(con, 'con'); if (!(v > 100)) return oG.call(this, v, cls);
      var top = oG.call(this, 100, cls), rate = (top - oG.call(this, 96, cls)) / 4;   
      return top + (v - 100) * rate * HALFK;
    };
    var oM = window.getWisMR;
    if (typeof oM === 'function') window.getWisMR = function (wis) {
      if (!reborn()) return oM.apply(this, arguments);
      var v = rawOf(wis, 'wis'); if (!(v > 60)) return oM.call(this, v);
      return oM.call(this, 60) + Math.floor((v - 60) * 4 * 0.3);   
    };
    var oE = window.getDexER;
    if (typeof oE === 'function') window.getDexER = function (dex) {
      if (!reborn()) return oE.apply(this, arguments);
      var v = rawOf(dex, 'dex'); if (!(v > 60)) return oE.call(this, v);
      return oE.call(this, 60) + Math.floor((v - 60) * 0.5 * HALFK);   
    };
  })();
  
  window.__afkStatOf = function (a, k) { try { if (a && a === player && typeof window.__afkStatTotal === 'function') return window.__afkStatTotal(k); } catch (e) {} return (a && a.d && Number(a.d[k])) || 0; };

  
  if (typeof window._updateUIImpl === 'function') {
    var oUI = window._updateUIImpl;
    window._updateUIImpl = function () {
      var r = oUI.apply(this, arguments);
      try {
        var d = player && player.d, raw = d && d._raw, cap = window.__afkAttrCap();
        if (raw && reborn() && !(typeof _respec !== 'undefined' && _respec)) ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (k) {
          var el = document.getElementById('dt-' + k); if (!el) return;
          var over = window.__afkStatTotal(k) - cap;
          if (over > 0 && d[k] >= cap) { var t = cap + '(+' + over + ')'; if (el.textContent !== t) el.textContent = t; }
        });
      } catch (e) {}
      return r;
    };
  }

  
  var oRe = window.recomputeStats;
  window.recomputeStats = function () {
    var r = oRe.apply(this, arguments);
    try {
      if (reborn() && player.d) {
        var d = player.d;
        ['meleeDmg', 'meleeHit', 'rangedDmg', 'rangedHit', 'magicDmg', 'magicHit', 'extraMp', 'resFire', 'resWater', 'resWind', 'resEarth', 'mr', 'er']
          .forEach(function (k) { d[k] = (Number(d[k]) || 0) + 50; });
        d.ac = (Number(d.ac) || 0) - 50;
        if (player.devResist > 0) ['resFire', 'resWater', 'resWind', 'resEarth', 'resNone'].forEach(function (k) { d[k] = (Number(d[k]) || 0) + player.devResist; });   
        
        
        d.itemSp = (Number(d.itemSp) || 0) + 50;
        try { var rawInt = Math.max(0, getIntExtraMp(d.int)); if (rawInt > 35) d.intSp = 33 + (rawInt - 35); } catch (e) {}
      }
    } catch (e) {}
    return r;
  };

  
  
  var maxAdds = [];
  window.__afkMaxAdd = function (p) { for (var i = 0; i < maxAdds.length; i++) maxAdds[i](p); };
  window.__afkMaxAdd.add = function (fn) { maxAdds.push(fn); };
  window.__afkMaxAdd.add(function (p) {
    if (!p || !(p.rebirth > 0)) return;
    if (p.rebirthHpKeep) p.mhp = (Number(p.mhp) || 0) + p.rebirthHpKeep;
    if (p.rebirthMpKeep) p.mmp = (Number(p.mmp) || 0) + p.rebirthMpKeep;
  });

  
  window._afkM = function (p, id) {
    if (!p) return false;
    if (p.mastery === id) return true;
    try { return !!(p.rebirth > 0 && typeof MASTERY_DATA !== 'undefined' && MASTERY_DATA[p.cls] && MASTERY_DATA[p.cls].list[id]); } catch (e) { return false; }
  };
  if (typeof window.hasMastery === 'function') window.hasMastery = function (id) { return window._afkM(player, id); };
  if (typeof window.allyHasMastery === 'function') window.allyHasMastery = function (ally, id) { return window._afkM(ally, id); };

  
  
  
  window.__afkLvCap = function (p) { var r = (p && Number(p.rebirth)) || 0; return r >= 2 ? 200 : r > 0 ? 150 : 100; };
  
  var fixLv2 = function () {
    try {
      var p = (typeof player !== 'undefined' && player && player.cls) ? player : null;
      if (!p || p.classicMode || !(Number(p.rebirth) >= 2) || p.lv !== 150) return;
      var g = p.growth, m = g && Math.floor(Number(g.maxLevel) || 0);
      if (!(m > 150)) return;
      p.lv = Math.min(200, m); p.exp = 0;
      try { recomputeStats(); } catch (e) {}
      try { logSys('<span class="text-amber-300">\u7b49\u7d1a\u4fee\u6b63\uff1a\u4e8c\u8f49\u89d2\u8272\u66fe\u88ab\u8aa4\u58d3\u56de Lv150\uff0c\u5df2\u88dc\u56de Lv' + p.lv + '\u3002</span>'); } catch (e) {}
      try { saveGame(); } catch (e) {}
    } catch (e) {}
  };
  if (typeof window.loadGame === 'function') { var oLoadFx = window.loadGame; window.loadGame = function () { var r = oLoadFx.apply(this, arguments); setTimeout(fixLv2, 1500); return r; }; try { (0, eval)('loadGame = window.loadGame'); } catch (e) {} }
  window.addEventListener('load', function () { setTimeout(fixLv2, 4000); });
  window.__afkFixLv2 = fixLv2;
  
  if (typeof window.checkLvUp === 'function') {
    var oLvUp = window.checkLvUp;
    window.checkLvUp = function () {
      var r = oLvUp.apply(this, arguments);
      try { var p = player; if (p && p.cls && !p.classicMode && (p.lv || 1) >= window.__afkLvCap(p) && p.exp > 0) p.exp = 0; } catch (e) {}
      return r;
    };
  }
  if (typeof window.getExpReq === 'function') {
    var oReq = window.getExpReq;
    window.getExpReq = function (lv) {
      if (lv >= 100 && lv < 150) {   
        var b = oReq(99); return isFinite(b) ? Math.floor(b * (1 + 0.1 * (lv - 99))) : b; }
      return oReq.apply(this, arguments);
    };
  }
  if (typeof window.getExpGainMult === 'function') {
    var oGain = window.getExpGainMult;
    window.getExpGainMult = function (lv) { if (lv >= 100 && lv < 150) return 1; return oGain.apply(this, arguments); };   
  }

  
  
  var dropIllegalOff = function () {
    try {
      var p = player; if (!p || !p.eq || !p.eq.offwpn) return;
      var ok = typeof window.dualWieldOffhandOk === 'function' ? window.dualWieldOffhandOk() : false;
      var wOk = typeof window.warriorDualWieldWpnOk === 'function' ? window.warriorDualWieldWpnOk(p.eq.offwpn.id) : false;
      if (ok && wOk) return;
      if (typeof unequipItem === 'function') { unequipItem('offwpn'); logSys('<span class="text-amber-300">\u8f49\u751f\u4e0d\u518d\u80fd\u4efb\u610f\u96d9\u6301\uff1a\u526f\u624b\u6b66\u5668\u5df2\u5378\u4e0b\u653e\u56de\u80cc\u5305\u3002</span>'); }
    } catch (e) {}
  };
  if (typeof window.loadGame === 'function') { var oLoadDW = window.loadGame; window.loadGame = function () { var r = oLoadDW.apply(this, arguments); setTimeout(dropIllegalOff, 0); return r; }; }

  
  var LV_PTS = 51, ATTR6 = ['str', 'dex', 'con', 'int', 'wis', 'cha'], ATTR_N = { str: '\u529b\u91cf', dex: '\u654f\u6377', con: '\u9ad4\u8cea', int: '\u667a\u529b', wis: '\u7cbe\u795e', cha: '\u9b45\u529b' };
  
  var refundPts = function (p, n) {
    var out = { bonus: 0 }; p.alloc = p.alloc || {};
    var b = Math.min(n, Math.max(0, Math.floor(Number(p.bonus) || 0))); p.bonus = (Math.floor(Number(p.bonus) || 0)) - b; out.bonus = b; n -= b;
    var tot = ATTR6.reduce(function (t, k) { return t + Math.max(0, Number(p.alloc[k]) || 0); }, 0);
    if (n <= 0 || tot <= 0) return out;
    if (n >= tot) { ATTR6.forEach(function (k) { var v = Math.max(0, Number(p.alloc[k]) || 0); if (v) { out[k] = v; p.alloc[k] = 0; } }); return out; }
    var cut = {}, rest = n, fr = [];
    ATTR6.forEach(function (k) { var v = Math.max(0, Number(p.alloc[k]) || 0), x = v * n / tot; cut[k] = Math.floor(x); rest -= cut[k]; fr.push([k, x - cut[k], v]); });
    fr.sort(function (a, b) { return (b[1] - a[1]) || (b[2] - a[2]); });
    for (var i = 0; i < fr.length && rest > 0; i++) { if (cut[fr[i][0]] < fr[i][2]) { cut[fr[i][0]]++; rest--; } }
    ATTR6.forEach(function (k) { if (cut[k]) { p.alloc[k] = (Number(p.alloc[k]) || 0) - cut[k]; out[k] = cut[k]; } });
    return out;
  };
  var rfText = function (rf) {
    var parts = []; if (rf.bonus) parts.push('\u672a\u5206\u914d ' + rf.bonus);
    ATTR6.forEach(function (k) { if (rf[k]) parts.push(ATTR_N[k] + ' \u2212' + rf[k]); });
    return parts.length ? '\uff08' + parts.join('\u3001') + '\uff09' : '';
  };
  var fixNeeded = function (p) { return !!(p && p.cls && p.rebirth > 0 && !p.classicMode && !p._afkRebirthPtsFix); };
  var respecced = function (p) { try { var b = createBase[p.cls]; return !!(b && p.base && ATTR6.every(function (k) { return (Number(p.base[k]) || 0) === (Number(b[k]) || 0); })); } catch (e) { return false; } };
  
  var fixPts = function (leveled) {
    var p = player; if (!fixNeeded(p)) return null;
    var res;
    if (!leveled) res = { kind: 'stay', msg: '\u7b49\u7d1a\u6c92\u6709\u56de\u5230 1\uff0cLv50\uff5e100 \u7684\u9ede\u6578\u53ea\u62ff\u904e\u4e00\u6b21\uff0c\u4e0d\u7528\u6263\u3002\u4e4b\u5f8c\u5347\u7d1a\u7167\u5e38\u62ff\u9ede\u6578\u3002' };
    else if (respecced(p)) res = { kind: 'respec', msg: '\u8f49\u751f\u5f8c\u7528\u904e\u56de\u61b6\u881f\u71ed\u91cd\u65b0\u914d\u9ede\uff08\u5275\u89d2\u9ede\u6578\uff0b(\u7b49\u7d1a\u221249)\uff09\uff0c\u9ede\u6578\u5df2\u7d93\u6b63\u78ba\uff0c\u4e0d\u7528\u6263\u3002' };
    else { var rf = refundPts(p, LV_PTS); p._afkRebirthRefund = rf; res = { kind: 'refund', rf: rf, msg: '\u6536\u56de\u8f49\u751f\u524d Lv50\uff5e100 \u7684 ' + LV_PTS + ' \u9ede\u5347\u7d1a\u9ede\u6578' + rfText(rf) + '\u3002' }; }
    p._afkRebirthPtsFix = 1;
    try { calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    try { logSys('<span class="text-amber-200">\u8f49\u751f\u9ede\u6578\u6821\u6b63\uff1a' + res.msg + '</span>'); } catch (e) {}
    return res;
  };
  var fixHtml = function () {
    var p = player;
    if (!fixNeeded(p)) return '';
    var held = ATTR6.reduce(function (t, k) { return t + (Number(p.alloc && p.alloc[k]) || 0); }, 0) + (Math.floor(Number(p.bonus) || 0));
    return '<div id="afk-rb-fix" style="margin-top:10px;border:1px solid #92400e;border-radius:8px;padding:10px;background:#1c140c;color:#fde68a;font-size:13px;line-height:1.7">'
      + '<div style="font-weight:700;font-size:14px;margin-bottom:4px">\u8f49\u751f\u9ede\u6578\u6821\u6b63</div>'
      + '<div style="color:#e7d3a8">\u8f49\u751f\u7684\u898f\u5247\u6539\u6210\uff1a\u8f49\u751f\u6642\u6536\u56de Lv50\uff5e100 \u62ff\u5230\u7684 ' + LV_PTS + ' \u9ede\u5347\u7d1a\u9ede\u6578\uff0c\u7df4\u56de Lv50 \u4ee5\u5f8c\u518d\u62ff\u56de\u4f86\uff08\u4e0d\u91cd\u8907\u62ff\uff09\u3002\u9019\u500b\u89d2\u8272\u662f\u5728\u6539\u898f\u5247\u4e4b\u524d\u8f49\u751f\u7684\uff0c\u8acb\u9078\u4e00\u500b\u7b26\u5408\u7684\u60c5\u6cc1\uff08\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u6821\u6b63\u4e00\u6b21\uff09\uff1a</div>'
      + '<div style="color:#94a3b8;font-size:12px;margin:4px 0">\u76ee\u524d\uff1aLv' + (p.lv || 1) + '\uff0c\u914d\u9ede\uff0b\u672a\u5206\u914d\u5171 ' + held + ' \u9ede\u3002</div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">'
      + '<button type="button" class="btn" data-rbfix="1" style="flex:1 1 220px;padding:6px 10px;border-radius:6px;border:1px solid #f59e0b;background:#78350f;color:#fff;font-weight:700">\u8f49\u751f\u5f8c\u56de\u5230 Lv1 \u91cd\u65b0\u7df4\uff08\u6536\u56de ' + LV_PTS + ' \u9ede\uff09</button>'
      + '<button type="button" class="btn" data-rbfix="0" style="flex:1 1 220px;padding:6px 10px;border-radius:6px;border:1px solid #64748b;background:#1e293b;color:#e2e8f0;font-weight:700">\u8f49\u751f\u5f8c\u9084\u662f Lv100\uff08\u88ab\u96c7\u7528\u6642\u8f49\u751f\uff09</button>'
      + '</div></div>';
  };
  
  window.__afkRebirthFixMount = function (div) {
    try {
      if (!div || !fixNeeded(player) || div.querySelector('#afk-rb-fix')) return;
      var w = document.createElement('div'); w.innerHTML = fixHtml(); var box = w.firstChild; if (!box) return;
      div.appendChild(box);
      box.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-rbfix]'); if (!b) return;
        var leveled = b.getAttribute('data-rbfix') === '1';
        var go = function () { var res = fixPts(leveled); if (res) box.innerHTML = '<div style="font-weight:700">\u8f49\u751f\u9ede\u6578\u6821\u6b63\u5b8c\u6210</div><div>' + res.msg + '</div>'; };
        var msg = leveled ? '\u6536\u56de\u8f49\u751f\u524d Lv50\uff5e100 \u7684 ' + LV_PTS + ' \u9ede\u5347\u7d1a\u9ede\u6578\uff08\u5148\u6263\u672a\u5206\u914d\u7684\uff0c\u518d\u7167\u5404\u5c6c\u6027\u914d\u9ede\u7684\u6bd4\u4f8b\u6263\uff09\u3002\n\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u6821\u6b63\u4e00\u6b21\uff0c\u78ba\u5b9a\u55ce\uff1f' : '\u78ba\u8a8d\u9019\u500b\u89d2\u8272\u8f49\u751f\u5f8c\u7b49\u7d1a\u4e00\u76f4\u662f Lv100\u3001\u6c92\u6709\u56de\u5230 Lv1\uff1f\n\uff08\u4e0d\u6263\u9ede\u6578\uff0c\u53ea\u8a18\u9304\u5df2\u6821\u6b63\uff09';
        if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u8f49\u751f\u9ede\u6578\u6821\u6b63', message: msg, okText: '\u78ba\u5b9a', cancelText: '\u53d6\u6d88', onOk: go }); else if (confirm(msg)) go();
      });
    } catch (e) { console.warn('[AFK-rebirth] \u9ede\u6578\u6821\u6b63', e); }
  };

  
  window.doRebirth = function (force) {
    if (!player) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002' };
    if (reborn()) return { ok: false, msg: '\u9019\u500b\u89d2\u8272\u5df2\u7d93\u8f2a\u8ff4\u8f49\u751f\u904e\u4e86\u3002' };
    if ((player.lv || 1) < 100) return { ok: false, msg: '\u9700\u8981 Lv100 \u624d\u80fd\u8f2a\u8ff4\u8f49\u751f\u3002' };
    var go = function () {
      
      var hp100 = 0, mp100 = 0, hp1 = 0, mp1 = 0;
      try { player.rebirthHpKeep = 0; player.rebirthMpKeep = 0; player.lv = 100; calcStats(); hp100 = player.mhp; mp100 = player.mmp; player.lv = 1; calcStats(); hp1 = player.mhp; mp1 = player.mmp; } catch (e) {}
      player.rebirth = 1;
      player.rebirthHpKeep = Math.max(0, Math.round(hp100 - hp1));
      player.rebirthMpKeep = Math.max(0, Math.round(mp100 - mp1));
      player.lv = 1; player.exp = 0;
      try { var rf = refundPts(player, LV_PTS); player._afkRebirthRefund = rf; player._afkRebirthPtsFix = 2;
        logSys('<span class="text-amber-200">Lv50\uff5e100 \u62ff\u5230\u7684 ' + LV_PTS + ' \u9ede\u5347\u7d1a\u9ede\u6578\u6536\u56de\u4e86' + rfText(rf) + '\u2014\u2014\u7df4\u56de Lv50 \u4ee5\u5f8c\u6bcf\u5347\u4e00\u7d1a\u518d\u62ff\u56de\u4f86\u3002</span>'); } catch (e) {}
      try { calcStats(); } catch (e) {}
      player.hp = player.mhp; player.mp = player.mmp;
      try { logSys('<span class="c-sherine font-bold">\u8f2a\u8ff4\u5df2\u7562\u3002</span><span class="text-fuchsia-200">\u4f60\u8d70\u904e\u4e86\u6b7b\u8207\u751f\u7684\u908a\u754c\uff0c\u518d\u555f\u65b0\u751f\u2014\u2014\u56de\u5230 Lv1\uff0c\u4fdd\u7559\u5c6c\u6027\uff08Lv50\uff5e100 \u7684\u5347\u7d1a\u9ede\u6578\u6536\u56de\uff0c\u7df4\u56de\u4f86\u518d\u62ff\uff09\uff1b\u5c6c\u6027\u4e0a\u9650\u63d0\u5347\u81f3 200\u3001\u88dd\u5099\u4e0d\u9650\u8077\u696d\u3001\u9762\u677f\u80fd\u529b +50\uff0c\u6cbb\u7642\u85e5\u6c34\u7684\u57fa\u790e\u88dc\u91cf\u8b8a\u70ba 3 \u500d\u3002</span>'); } catch (e) {}
      try { updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    };
    if (force) { go(); return { ok: true }; }
    var msg = '\u8f2a\u8ff4\u8f49\u751f\u5f8c\u7b49\u7d1a\u56de\u5230 1\u3001\u7d93\u9a57\u6b78\u96f6\uff08\u5c6c\u6027\u3001\u6280\u80fd\u3001\u88dd\u5099\u3001\u80cc\u5305\u90fd\u4fdd\u7559\uff1bLv50\uff5e100 \u62ff\u5230\u7684 51 \u9ede\u5347\u7d1a\u9ede\u6578\u6536\u56de\uff0c\u7df4\u56de Lv50 \u4ee5\u5f8c\u518d\u62ff\u56de\u4f86\uff09\u3002\n\u7372\u5f97\uff1a\u5c6c\u6027\u4e0a\u9650 200\u3001\u88dd\u5099\u4e0d\u9650\u8077\u696d\u3001\u9762\u677f\u80fd\u529b +50\uff1b\u6cbb\u7642\u85e5\u6c34\u57fa\u790e\u88dc\u91cf\u8b8a\u70ba 3 \u500d\uff08\u4f8b\u5982 5\uff5e80 \u2192 15\uff5e240\uff09\u3002\n\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u8f49\u751f\u4e00\u6b21\uff0c\u78ba\u5b9a\u55ce\uff1f';
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u8f2a\u8ff4\u8f49\u751f', message: msg, okText: '\u8f49\u751f', cancelText: '\u53d6\u6d88', danger: true, onOk: go });
    else if (confirm(msg)) go();
    return { ok: true, pending: true };
  };
  
  var HEAL_SK = ['sk_heal1', 'sk_heal_mid', 'sk_heal2', 'sk_full_heal', 'sk_regen', 'sk_elf_lifespring', 'sk_elf_lifebless'];
  if (typeof window.rollHealingSpell === 'function') {
    var oRoll = window.rollHealingSpell;
    window.rollHealingSpell = function (sk, dS, caster, target) {
      var v = oRoll.apply(this, arguments);
      try {
        if (v > 0 && caster && caster.rebirth > 0 && sk && HEAL_SK.some(function (id) { return DB.skills[id] === sk; })) {
          var mx = (typeof healingSpellTargetMhp === 'function') ? healingSpellTargetMhp(target) : (target && target.mhp) || 0;
          v += Math.floor((Number(mx) || 0) * (sk.groupHeal ? 0.10 : 0.20));
        }
      } catch (e) {}
      return v;
    };
  }
  
  if (typeof window.renderHanNPC === 'function') {
    var oHan = window.renderHanNPC;
    window.renderHanNPC = function (div) {
      if (!reborn() || !div || typeof MASTERY_DATA === 'undefined' || !MASTERY_DATA[player.cls]) return oHan.apply(this, arguments);
      var md = MASTERY_DATA[player.cls];
      var cards = Object.keys(md.list).map(function (k) {
        var m = md.list[k];
        return '<div class="bg-slate-800/70 border-2 border-yellow-500/70 rounded p-3 text-left"><div class="font-bold text-yellow-300">\u2605 ' + m.n + '</div><div class="text-xs text-slate-300 mt-1 leading-relaxed">' + (m.d || m.msg || '') + '</div></div>';
      }).join('');
      div.innerHTML = '<div class="flex flex-col gap-3 p-2 items-center">'
        + '<div class="text-amber-200 font-bold text-lg tracking-widest">\u2014\u2014 \u7cbe \u901a \u4e4b \u9053 \u2014\u2014</div>'
        + '<div class="text-sm text-slate-300">\u76ee\u524d\u7cbe\u901a\uff1a<span class="text-yellow-300 font-bold">\u523b\u82e6\u4fee\u884c\u5b8c\u5168\u7cbe\u901a</span></div>'
        + '<div class="text-slate-400 text-xs">\u6f22\uff1a\u8d70\u904e\u8f2a\u8ff4\u7684\u4eba\uff0c\u5df2\u7d93\u628a\u56db\u689d\u8def\u90fd\u8d70\u5b8c\u4e86\u3002\u56db\u7a2e\u7cbe\u901a\u540c\u6642\u751f\u6548\uff0c\u4e0d\u5fc5\u518d\u9078\u3002</div>'
        + '<div class="grid gap-2 w-full max-w-[560px]" style="grid-template-columns:1fr 1fr;">' + cards + '</div></div>';
    };
  }
  
  (function () {
    var tag = function () {
      try {
        var host = document.getElementById('equipment-window-slots'); if (!host || typeof player === 'undefined' || !player || !player.eq) return;
        var w = player.eq.wpn, o = player.eq.offwpn;
        [[w, '\u4e3b\u624b'], [o, '\u526f\u624b']].forEach(function (x) {
          if (!x[0] || !o) return;
          var el = host.querySelector('[data-tip-uid="' + x[0].uid + '"]'); if (!el || el.querySelector('.afk-hand-tag')) return;
          var t = document.createElement('span'); t.className = 'afk-hand-tag'; t.textContent = x[1]; el.appendChild(t);
          var d = DB.items[x[0].id]; if (d) el.setAttribute('aria-label', x[1] + '\uff1a' + d.n);
        });
      } catch (e) {}
    };
    var st = document.createElement('style');
    st.textContent = '.afk-hand-tag{position:absolute;z-index:10;left:50%;top:-1px;transform:translate(-50%,-60%);padding:0 4px;font-size:10px;line-height:14px;border-radius:3px;background:#211e22;border:1px solid #a97a50;color:#e8c48a;white-space:nowrap;pointer-events:none}';
    var root = document.head || document.documentElement; if (root && root.appendChild) root.appendChild(st);
    var hook = function () {
      var host = document.getElementById && document.getElementById('equipment-window-slots'); if (!host || typeof MutationObserver === 'undefined') return false;
      new MutationObserver(tag).observe(host, { childList: true }); tag(); return true;
    };
    try { if (!hook() && document.addEventListener) document.addEventListener('DOMContentLoaded', hook); } catch (e) {}
  })();
  
  var chaBase = function () { try { var p = player; if (!p || p.classicMode) return 0; return (Number(p.base && p.base.cha) || 0) + (Number(p.alloc && p.alloc.cha) || 0); } catch (e) { return 0; } };
  (function () {
    var o = window.shopPrice; if (typeof o !== 'function' || o.__afkCha) return;
    var f = function (base) { var v = o.apply(this, arguments); try { if (chaBase() >= 200 && v > 0) return Math.max(1, Math.floor(v * 0.1)); } catch (e) {} return v; };
    f.__afkCha = true; window.shopPrice = f; try { (0, eval)('shopPrice = window.shopPrice'); } catch (e) {}
  })();
  window.__afkRebirth = { reborn: reborn, potionMultiplier: potionMultiplier, LV_PTS: LV_PTS, refundPts: refundPts, fixPts: fixPts, fixNeeded: fixNeeded };
  console.log('[AFK-rebirth] \u5df2\u555f\u7528\uff1a\u8f2a\u8ff4\u8f49\u751f');
})();

}catch(e){try{console.error("[pack] afk-rebirth.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (typeof DB === 'undefined' || !DB.items) return;
  var POTS = [
    ['potion_heal_anc1', '\u53e4\u4ee3\u9ad4\u529b\u6062\u5fa9\u5291', 100, 160, 2000, 'text-rose-300', '\u53e4\u4ee3\u9ad4\u529b\u6062\u5fa9\u5291.png', '\u53e4\u4ee3\u4eba\u4ee5\u5931\u50b3\u7684\u934a\u91d1\u8853\u8abf\u914d\u7684\u6cbb\u7652\u85e5\u6c34\uff0c\u73bb\u7483\u74f6\u4e0a\u523b\u8457\u5df2\u7d93\u6c92\u4eba\u8b80\u5f97\u61c2\u7684\u6587\u5b57\u3002'],
    ['potion_heal_anc2', '\u53e4\u4ee3\u5f37\u529b\u9ad4\u529b\u6062\u5fa9\u5291', 160, 480, 6000, 'text-amber-300', '\u53e4\u4ee3\u5f37\u529b\u9ad4\u529b\u6062\u5fa9\u5291.png', '\u53e4\u4ee3\u6230\u58eb\u51fa\u5f81\u524d\u4e00\u5b9a\u6703\u5e36\u4e0a\u7684\u6fc3\u7e2e\u85e5\u5291\uff0c\u559d\u4e0b\u6642\u80fd\u807d\u898b\u9060\u65b9\u6230\u9f13\u7684\u56de\u97f3\u3002'],
    ['potion_heal_anc3', '\u53e4\u4ee3\u7d42\u6975\u9ad4\u529b\u6062\u5fa9\u5291', 480, 540, 20000, 'text-sky-200', '\u53e4\u4ee3\u7d42\u6975\u9ad4\u529b\u6062\u5fa9\u5291.png', '\u64da\u8aaa\u662f\u6bb7\u6d77\u85a9\u7684\u795e\u5b98\u70ba\u8056\u6230\u8abf\u88fd\u7684\u79d8\u85e5\u3002\u74f6\u5e95\u6c89\u8457\u4e00\u9ede\u9ede\u4e0d\u6703\u6eb6\u89e3\u7684\u5149\u3002']
  ];
  POTS.forEach(function (x) {
    if (DB.items[x[0]]) return;
    DB.items[x[0]] = { n: x[1], type: 'pot', req: 'all', p: x[4], c: x[5], val: Math.round((x[2] + x[3]) / 2), valMin: x[2], valMax: x[3], gachaWeight: 0,
      img: 'assets/icons/items/' + x[6], d: x[7] + '\u6062\u5fa9 ' + x[2] + '\uff5e' + x[3] + ' \u9ede\u9ad4\u529b\uff08\u5929\u5802\u900f\u8996\u93e1\uff1a\u53e4\u4ee3\u9ad4\u529b\u6062\u5fa9\u5291\u7cfb\u5217\uff09\u3002\u5e2d\u7433\u5922\u57df\u93e1\u4e2d\u57fa\u790e\u88dc\u91cf ×1.5\u3002' };
  });
  
  var CPOTS = [
    ['potion_heal_canc1', '\u6fc3\u7e2e\u53e4\u4ee3\u9ad4\u529b\u6062\u5fa9\u5291', 'potion_heal_anc1', 'text-rose-300', 'assets/icons/ttmi/i158.png'],
    ['potion_heal_canc2', '\u6fc3\u7e2e\u53e4\u4ee3\u5f37\u529b\u9ad4\u529b\u6062\u5fa9\u5291', 'potion_heal_anc2', 'text-amber-300', 'assets/icons/items/\u98df\u4eba\u5de8\u9b54\u7684\u8840.png'],
    ['potion_heal_canc3', '\u6fc3\u7e2e\u53e4\u4ee3\u7d42\u6975\u9ad4\u529b\u6062\u5fa9\u5291', 'potion_heal_anc3', 'text-sky-200', 'assets/icons/ttmi/i159.png']
  ];
  CPOTS.forEach(function (x) {
    var b = DB.items[x[2]]; if (!b || DB.items[x[0]]) return;
    var lo = b.valMin * 3, hi = b.valMax * 3;
    DB.items[x[0]] = { n: x[1], type: 'pot', req: 'all', p: b.p * 3, c: x[3], val: Math.round((lo + hi) / 2), valMin: lo, valMax: hi, gachaWeight: 0, img: x[4], afkCondensed: x[2],
      d: '\u628a\u4e09\u7f50' + b.n + '\u6fc3\u7e2e\u6210\u4e00\u7f50\u3002\u6062\u5fa9 ' + lo + '\uff5e' + hi + ' \u9ede\u9ad4\u529b\uff08\uff1d' + b.n + ' ×3\uff09\u3002\u5947\u5ca9\u7684\u5de5\u5320 \u85a9\u514b\u7528' + b.n + ' ×3 \u88fd\u4f5c\u3002' };
  });
  var PACKS = [['potion_anc_pack2_30', 'potion_heal_anc2', 30], ['potion_anc_pack3_30', 'potion_heal_anc3', 30], ['potion_anc_pack2_45', 'potion_heal_anc2', 45], ['potion_anc_pack3_45', 'potion_heal_anc3', 45], ['potion_anc_pack2_300', 'potion_heal_anc2', 300], ['potion_anc_pack3_300', 'potion_heal_anc3', 300]];
  PACKS.forEach(function (x) {
    var t = DB.items[x[1]]; if (!t || DB.items[x[0]]) return;
    DB.items[x[0]] = { n: t.n + x[2] + '\u500b\u5305', type: 'etc', p: Math.round(t.p * x[2] * 0.95), c: t.c, gachaWeight: 0, eff: 'afk_pack', afkPack: { id: x[1], n: x[2] }, img: t.img,
      d: '\u7528\u76ae\u7e69\u6346\u597d\u7684\u4e00\u5305' + t.n + '\u3002\u958b\u555f\u80fd\u7372\u5f97' + t.n + ' ' + x[2] + ' \u500b\u3002' };
  });
  if (typeof window.useItem === 'function') {
    var oUse = window.useItem;
    window.useItem = function (u) {
      try {
        var it = (player.inv || []).find(function (i) { return i && i.uid === u; }), d = it && DB.items[it.id];
        if (d && d.afkPack && DB.items[d.afkPack.id]) {
          it.cnt = (it.cnt || 1) - 1;
          if (it.cnt <= 0) player.inv = player.inv.filter(function (i) { return i.uid !== u; });
          gainItem(d.afkPack.id, d.afkPack.n, true, true);
          logSys('\u4f60\u89e3\u958b\u4e86' + d.n + '\uff0c\u5f97\u5230 ' + DB.items[d.afkPack.id].n + ' ×' + d.afkPack.n + '\u3002');
          try { if (typeof closeModal === 'function') closeModal(); renderTabs(); updateUI(); saveGame(); } catch (e) {}
          return;
        }
      } catch (e) {}
      return oUse.apply(this, arguments);
    };
  }
  
  if (typeof window.getShopItemsForNpc === 'function') {
    var oShop = window.getShopItemsForNpc;
    window.getShopItemsForNpc = function () {
      var r = oShop.apply(this, arguments);
      try { if (r && r.indexOf('potion_ult') >= 0) { var add = POTS.map(function (x) { return x[0]; }).concat(PACKS.map(function (x) { return x[0]; })).filter(function (id) { return DB.items[id] && r.indexOf(id) < 0; }); var at = r.indexOf('potion_ult') + 1; r = r.slice(0, at).concat(add, r.slice(at)); } } catch (e) {}
      return r;
    };
  }
  
  try {
    var sel = document.getElementById('set-pot');
    if (sel) POTS.concat(CPOTS.map(function (x) { return [x[0], x[1], 0, 0, 0, x[3]]; })).forEach(function (x) { if (sel.querySelector('option[value="' + x[0] + '"]')) return; var o = document.createElement('option'); o.value = x[0]; o.textContent = x[1]; o.className = x[5]; sel.appendChild(o); });
  } catch (e) {}

  
  var dreamOn = function () { try { return !!(player && player.sherineDream && player.sherineMad); } catch (e) { return false; } };
  var DREAM_POT = 1.5;
  if (typeof window.potionHealBase === 'function') {
    var oPHB = window.potionHealBase;
    window.potionHealBase = function () { var v = oPHB.apply(this, arguments); return dreamOn() ? Math.floor(v * DREAM_POT) : v; };
  }
  if (typeof window._updateUIImpl === 'function') {
    var oUI = window._updateUIImpl;
    window._updateUIImpl = function () {
      var r = oUI.apply(this, arguments);
      try {
        var el = document.getElementById('dt-potion'); if (!el) return r;
        var base = (player.rebirth > 0 ? 3 : 1) * (dreamOn() ? DREAM_POT : 1);
        if (base > 1) { var t = String(el.textContent).replace(/\s*·.*$/, '') + ' · \u57fa\u790e ×' + base + (dreamOn() ? '\uff08\u5922\u57df\uff09' : ''); if (el.textContent !== t) el.textContent = t; }
      } catch (e) {}
      return r;
    };
  }
  window.__afkAncient = { CPOTS: CPOTS.map(function (x) { return x[0]; }), CBASE: CPOTS.map(function (x) { return x[2]; }), POTS: POTS.map(function (x) { return x[0]; }), PACKS: PACKS.map(function (x) { return x[0]; }), DREAM_POT: DREAM_POT };
  console.log('[AFK-ancient] \u5df2\u555f\u7528\uff1a\u53e4\u4ee3\u85e5\u6c34\u7cfb\u5217\u3001\u5e2d\u7433\u5922\u57df\u93e1\u85e5\u6c34 ×1.5');
})();

}catch(e){try{console.error("[pack] afk-ancient.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('arts')) return;
  if (typeof window.recomputeStats !== 'function') { console.warn('[AFK-arts] \u627e\u4e0d\u5230 recomputeStats\uff0c\u7565\u904e'); return; }

  
  
  
  var W = window; W.__afkArtTune = W.__afkArtTune || { knight: 3.5, arms: 2.5, sorc: 3.5, life: 3.5, illuPhantom: 7, ruler: 7, god: 4, ein: 6, classOut: { mage: 1 }, classPet: { mage: 1.2 }, dmag: 2.5, fuse: 4.5, minionMage: 0.8, athAttr: 2, athMag: 50, fafPanel: 0.5, fafAxe: 0.7, kdark: 3, kdoom: 0.3, dtime: 1.6, armsDr: 0.3, timeDr: 0, darkDr: 0.2, sorcDr: 0.15, leech: 0.05, illuLeech: 0.02, timeLeech: 0.01 };
  
  var clsOfStats = function (d) { try { if (typeof player !== 'undefined' && player && player.d === d) return player.cls; var a = (player && player.allies || []).find(function (x) { return x && x.d === d; }); return a ? a.cls : null; } catch (e) { return null; } };
  var classK = function (cls) { var t = W.__afkArtTune.classOut; return (cls && t && t[cls]) || 1; };
  
  var classPetK = function (cls) { var t = W.__afkArtTune.classPet; return (cls && t && t[cls]) || classK(cls); };
  if (typeof W.magicBaseDamage === 'function') {
    var oMBD = W.magicBaseDamage;
    W.magicBaseDamage = function (rolled, dStats) { var v = oMBD.apply(this, arguments); try { var k = classK(clsOfStats(dStats)); if (k !== 1 && v > 0) v = Math.max(1, Math.floor(v * k)); } catch (e) {} return v; };
  }
  
  
  
  var PANEL_LEAD = 0.6, PANEL_ALLY = 0.3;
  var panelS = function (owner) { if (!owner || owner.cls !== 'mage' || owner.classicMode) return 0; var p = (typeof player !== 'undefined') ? player : null; return owner === p ? PANEL_LEAD : PANEL_ALLY; };
  var N0 = function (x) { return Number(x) || 0; };
  var panelHit = function (owner, v) {
    var k = panelS(owner); if (!k) return v; var d = owner.d || {};
    v += k * (N0(d.magicDmg) + N0(d.extraDmg) + N0(d.str) + N0(d.int));
    if (Math.random() * 100 < k * N0(d.magicCrit)) v *= 1 + k * N0(d.magicCritDmg) / 100;
    return Math.max(1, Math.floor(v));
  };
  var panelHitBonus = function (owner) { var k = panelS(owner), d = (owner && owner.d) || {}; return k ? Math.floor(k * (N0(d.magicHit) + N0(d.dex))) : 0; };
  var wrapFn = function (name, mk) { if (typeof W[name] !== 'function' || W[name]._afkPanel) return; var f = mk(W[name]); f._afkPanel = true; W[name] = f; try { (0, eval)(name + ' = window.' + name); } catch (e) {} };
  wrapFn('petDerive', function (o) { return function () { var r = o.apply(this, arguments); try { var pl = P(); if (r && panelS(pl)) { var d = pl.d || {}, k = panelS(pl); r.hit = (r.hit || 0) + panelHitBonus(pl); r.mpRegBonus = (r.mpRegBonus || 0) + Math.floor(k * N0(d.wis) / 10); } } catch (e) {} return r; }; });
  wrapFn('petMhpEff', function (o) { return function () { var v = o.apply(this, arguments); try { var pl = P(), k = panelS(pl); if (k) v += Math.floor(k * N0(pl.d && pl.d.con) * 10); } catch (e) {} return v; }; });
  ['_sumDerive', '_zmbDerive'].forEach(function (fn) { wrapFn(fn, function (o) { return function (x, owner) { var r = o.apply(this, arguments); try { var ow = owner || P(); if (r && panelS(ow)) r = Object.assign({}, r, { hit: (r.hit || 0) + panelHitBonus(ow) }); } catch (e) {} return r; }; }); });
  var hookCompanion = function () {   
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.companionDamage !== 'function' || R.companionDamage._afkCls) return;
    var o = R.companionDamage;
    R.companionDamage = function (owner, s, t, dmg) { var v = o.apply(this, arguments); try { if (v > 0) v = panelHit(owner, v); } catch (e) {} try { var k = classPetK(owner && owner.cls); if (k !== 1 && v > 0) v = Math.max(1, Math.floor(v * k)); } catch (e) {} return v; };
    R.companionDamage._afkCls = true;
  };
  try { hookCompanion(); document.addEventListener('DOMContentLoaded', hookCompanion); } catch (e) {}
  if (typeof W.summonDamageMult === 'function') {
    var oSDM = W.summonDamageMult;
    W.summonDamageMult = function (sm, owner) { var v = oSDM.apply(this, arguments); try { var k = classPetK(owner && owner.cls); if (k !== 1) v = v * k; } catch (e) {} return v; };
  }
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var P = function () { return (typeof player !== 'undefined' && player) ? player : null; };
  var tk = function () { return S().ticks || 0; };
  var MS = function () { return (typeof mapState !== 'undefined' && mapState) ? mapState : null; };
  var log = function (h, c) { try { if (!S().ff && typeof logCombat === 'function') logCombat(h, c || 'player-special'); } catch (e) {} };
  var tag = function (n, c) { return '<span class="font-bold" style="color:' + (c || '#f0abfc') + ';text-shadow:0 0 6px ' + (c || '#a21caf') + '">\u3010' + n + '\u3011</span>'; };
  var nm = function (p) { return p === P() ? '\u4f60' : (p._allyName || '\u50ad\u5175'); };

  
  
  var ARTS_LORE = {"r_sword": "\u4e9e\u4e01\u738b\u65cf\u4ee3\u4ee3\u76f8\u50b3\u7684\u528d\u8a93\uff1a\u4ee5\u8840\u8d77\u8a93\uff0c\u4ee5\u8840\u9084\u8840\u3002\u528d\u5203\u6bcf\u98f2\u4e00\u6b21\u6575\u4eba\u7684\u8840\uff0c\u6301\u528d\u8005\u7684\u610f\u5fd7\u4fbf\u66f4\u71be\u70c8\u4e00\u5206\u3002", "r_rally": "\u738b\u8005\u632f\u81c2\u4e00\u547c\uff0c\u8840\u76df\u7684\u65d7\u5e5f\u4fbf\u5728\u6230\u5834\u4e0a\u63da\u8d77\uff0c\u6240\u6709\u540c\u4f34\u7684\u5200\u92d2\u90fd\u6307\u5411\u540c\u4e00\u500b\u65b9\u5411\u3002", "w_fate": "\u547d\u904b\u8d8a\u662f\u5c07\u4ed6\u63a8\u5411\u6b7b\u4ea1\uff0c\u4ed6\u7684\u528d\u4fbf\u8ff4\u97ff\u5f97\u8d8a\u97ff\u4eae\u3002\u5012\u4e0b\u53c8\u7ad9\u8d77\uff0c\u6b63\u662f\u9a0e\u58eb\u7684\u5bbf\u547d\u3002", "w_arms": "\u6b77\u7d93\u767e\u6230\u7684\u9a0e\u58eb\uff0c\u65e9\u5df2\u628a\u6bcf\u4e00\u7a2e\u5175\u5668\u90fd\u7df4\u6210\u4e86\u81ea\u5df1\u7684\u624b\u81c2\uff1b\u9023\u5c60\u9f8d\u528d\u7684\u92d2\u8292\uff0c\u4e5f\u5728\u4ed6\u624b\u4e2d\u91cd\u73fe\u3002", "m_shilen": "\u53d7\u6b7b\u4ea1\u5973\u795e\u5e2d\u7433\u5782\u9752\u7684\u8853\u58eb\u3002\u5f9e\u51a5\u754c\u53ec\u56de\u7684\u50d5\u5f9e\u65e9\u5df2\u6b7b\u904e\u4e00\u6b21\uff0c\u518d\u4e5f\u4e0d\u77e5\u4f55\u8b02\u6b7b\u4ea1\u3002", "m_atheist": "\u4e0d\u518d\u5411\u6bb7\u6d77\u85a9\u3001\u4e5f\u4e0d\u518d\u5411\u4efb\u4f55\u795e\u7947\u7948\u79b1\u7684\u6cd5\u5e2b\u3002\u4ed6\u53ea\u76f8\u4fe1\u81ea\u5df1\u638c\u4e2d\u7684\u9b54\u529b\u2014\u2014\u9023\u8af8\u795e\u90fd\u5f97\u70ba\u6b64\u4ed8\u51fa\u4ee3\u50f9\u3002", "e_einhasad": "\u53d7\u5149\u660e\u5973\u795e\u6bb7\u6d77\u85a9\u795d\u798f\u7684\u5996\u7cbe\uff0c\u8ddf\u96a8\u5979\u7684\u5c6c\u6027\u7cbe\u9748\u5316\u70ba\u5143\u7d20\u4e4b\u795e\u3002", "e_ruler": "\u4ee5\u4e00\u5df1\u4e4b\u8eab\u7d71\u5fa1\u5730\u3001\u6c34\u3001\u706b\u3001\u98a8\u7684\u5996\u7cbe\u3002\u4e16\u754c\u6a39\u4e0b\u7684\u56db\u5927\u7cbe\u9748\uff0c\u90fd\u807d\u5f9e\u5979\u7684\u865f\u4ee4\u3002", "d_time": "\u6c90\u6d74\u65bc\u6642\u4e4b\u6d41\u7684\u6697\u6bba\u8005\u3002\u4f60\u7728\u4e00\u6b21\u773c\uff0c\u4ed6\u7684\u5200\u5df2\u843d\u4e0b\u5169\u6b21\u3002", "d_magic": "\u4ee5\u9b54\u529b\u70ba\u8840\u7684\u9ed1\u6697\u5996\u7cbe\uff0c\u6bcf\u4e00\u9053\u5492\u6587\u90fd\u6703\u5728\u56de\u97f3\u4e2d\u518d\u97ff\u4e00\u6b21\u3002", "i_sorc": "\u628a\u5e7b\u8c61\u78e8\u6210\u5229\u5203\u7684\u5e7b\u8853\u58eb\uff0c\u771f\u8207\u5047\u7684\u754c\u7dda\u5728\u4ed6\u624b\u4e2d\u6d88\u5931\u3002", "i_life": "\u5c07\u50b7\u75db\u7de8\u7e54\u6210\u751f\u547d\u7684\u5e7b\u8853\u58eb\uff0c\u8d8a\u662f\u53d7\u50b7\uff0c\u8d8a\u662f\u9811\u5f37\u3002", "k_dark": "\u5411\u95c7\u4e4b\u9f8d\u737b\u4e0a\u8840\u8089\u7684\u9f8d\u9a0e\u58eb\u3002\u8840\u5951\u63db\u4f86\u8db3\u4ee5\u711a\u76e1\u4e00\u5207\u7684\u529b\u91cf\uff0c\u4e5f\u8b93\u81ea\u5df1\u7684\u8840\u4e00\u9ede\u4e00\u9ede\u6d41\u4e7e\u3002", "k_doom": "\u6368\u68c4\u5175\u5203\u3001\u53ea\u4ee5\u7d55\u671b\u70ba\u6b66\u5668\u7684\u9f8d\u9a0e\u58eb\uff0c\u5728\u5922\u7684\u76e1\u982d\u7b49\u8457\u5c60\u9f8d\u3002", "n_fafurion": "\u72c2\u6230\u58eb\u7684\u65a7\u5203\u4e0a\u6c92\u6709\u9000\u8def\u3002\u4ed6\u628a\u81ea\u5df1\u7684\u8840\u4e5f\u7b97\u9032\u4e86\u9019\u5834\u6bba\u622e\uff0c\u8d8a\u75db\uff0c\u780d\u5f97\u8d8a\u6df1\u3002", "n_heine": "\u4e16\u4ee3\u5b88\u671b\u6d77\u97f3\u7684\u6230\u58eb\uff0c\u65e5\u591c\u9762\u5411\u6df1\u6d77\u3002\u4ed6\u5b88\u8457\u9019\u7247\u571f\u5730\uff0c\u4e5f\u7b49\u8457\u6c34\u9f8d\u6cd5\u5229\u6602\u6d6e\u51fa\u6d77\u9762\u7684\u90a3\u4e00\u5929\u3002"};
  var ARTS = {
    r_sword:     { cls: 'royal',    n: '\u8840\u8a93\u738b\u528d',   d: '\u52c7\u731b\u610f\u5fd7\u7684\u767c\u52d5\u7387\u63d0\u5347\u5230 50%\uff08\u50b7\u5bb3 ×1.5 \u4e0d\u8b8a\uff09\uff0c\u767c\u52d5\u6642\u540c\u6642\u65bd\u653e\u5438\u8840\u9b3c\u4e4b\u543b\uff08\u6548\u679c ×2\uff09\u3002\u4e00\u822c\u653b\u64ca\u5438\u53d6 30% \u50b7\u5bb3\u8f49\u70ba HP\uff1b\u4e00\u822c\u653b\u64ca\u8ffd\u52a0 1 \u6b21\u3002' },
    r_rally:     { cls: 'royal',    n: '\u738b\u8005\u865f\u4ee4',   d: '\u4f60\u6bcf\u6b21\u4e00\u822c\u653b\u64ca\uff0c\u81ea\u5df1\u8ffd\u52a0 1 \u6b21\uff0c\u5bf5\u7269\u8207\u53ec\u559a\u7269\u5404\u8ffd\u52a0 1 \u6b21\u653b\u64ca\u3002\u865f\u4ee4\u4e4b\u4e0b\uff0c\u5168\u968a\uff08\u73a9\u5bb6\u3001\u50ad\u5175\u3001\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u8b77\u885b\uff09\u53d7\u5230\u7684\u7269\u7406\u50b7\u5bb3 \u221250%\uff08\u53ef\u8207\u8056\u7d50\u754c\u758a\u52a0\uff0c\u5408\u8a08\u4e0a\u9650 75%\uff0c\u5c6c\u6027\u50b7\u5bb3\u4e0d\u7b97\uff09\u3002\u767c\u865f\u4ee4\u7684\u738b\u8005\u672c\u4eba\u5728\u6240\u6709\u6e1b\u50b7\u7b97\u5b8c\u5f8c\u518d \u221250%\u3002' },
    w_fate:      { cls: 'knight',   n: '\u547d\u904b\u8ff4\u97ff',   d: '\u9020\u6210\u7684\u50b7\u5bb3 ×4.5\u3002\u6240\u6709\u56de\u5fa9 +100%\u3001HP \u81ea\u7136\u6062\u5fa9 ×10 \u4e14\u6bcf 4 \u79d2\u4e00\u6b21\u3001HP +5000\u3001\u50b7\u5bb3\u6e1b\u514d +50\u3001\u4e94\u7a2e\u5c6c\u6027\u6297\u6027 +200\uff1b\u6bcf 5 \u79d2\u4e00\u6b21\uff0c\u53d7\u5230\u7684\u50b7\u5bb3\u6e1b\u534a\uff08\u771f\u50b7\u3001\u7269\u7406\u3001\u9b54\u6cd5\u3001\u5c6c\u6027\u90fd\u7b97\uff09\u3002HP<50% \u89f8\u767c\u4e0d\u5c48\u547d\u904b\uff1aHP \u5168\u6eff\u3001\u6548\u679c ×2\uff1bHP<30% \u89f8\u767c\u7d55\u671b\u8eab\u8ec0\uff1aHP \u5168\u6eff\u3001\u6548\u679c ×3\uff0c\u4e26\u7372\u5f97\u6bcf\u5834\u6230\u9b25\u4e00\u6b21\u7684\u514d\u6b7b\u3002\u9a0e\u58eb\u633a\u8eab\u5728\u524d\uff1a\u6575\u4eba\u512a\u5148\u653b\u64ca\u4f60\uff0c\u4f60\u984d\u5916\u6e1b\u50b7 10%\uff0c\u4e4b\u5f8c\u518d\u6263 500 \u9ede\u6700\u7d42\u6e1b\u50b7\uff08\u771f\u5be6\u6e1b\u50b7\uff09\u3002\u8eab\u70ba\u50ad\u5175\u6642\uff0c\u4ee3\u70ba\u627f\u53d7\u5176\u4ed6\u50ad\u5175\u53d7\u5230\u7684\u653b\u64ca\u8207\u9b54\u6cd5\u50b7\u5bb3 50%\uff08\u738b\u7684 10% \u771f\u5be6\u50b7\u5bb3\u4e0d\u8f49\uff1b\u6700\u591a\u625b\u5230\u81ea\u5df1\u5269 1 HP\uff09\u3002\u9818\u57df\uff1a\u5c0d\u982d\u76ee\u7684\u50b7\u5bb3 +10%\u3002' },
    w_arms:      { cls: 'knight',   n: '\u842c\u5175\u4e4b\u9053',   d: '\u9020\u6210\u7684\u50b7\u5bb3 ×3.5\u3002\u767e\u6230\u4e4b\u8ec0\uff1a\u53d7\u5230\u7684\u50b7\u5bb3 \u221230%\uff0c\u4e00\u822c\u653b\u64ca\u9020\u6210\u50b7\u5bb3\u7684 5% \u8f49\u70ba HP\u3002\u7834\u7532\uff1a\u7121\u8996\u76ee\u6a19\u7684\u786c\u76ae\u3002\u9f8d\u7684\u4e00\u64ca\uff08\u5c60\u9f8d\u528d\u7684\u529b\u91cf\uff09\uff1a\u4e00\u822c\u653b\u64ca 80% \u6a5f\u7387\u5c0d\u5168\u5834\u6575\u4eba\u9020\u6210 3D(\u529b\u91cf)+30 \u5fc5\u4e2d\u56fa\u5b9a\u50b7\u5bb3\u3002\u7c89\u8eab\u788e\u9aa8\uff1a\u76ee\u6a19\u6c92\u6709\u786c\u76ae\u6642\uff0c\u91cd\u64ca\u50b7\u5bb3 ×2\u3002\u81f4\u547d\u5275\u50b7\uff1a\u547d\u4e2d\u5f8c\u76ee\u6a19 5 \u79d2\u5167\u53d7\u5230\u7684\u7269\u7406\u50b7\u5bb3 +20%\uff1b\u8fd1\u8ddd\u96e2\u547d\u4e2d +50\u3002\u9996\u64ca\uff1a\u5c0d\u6bcf\u500b\u6575\u4eba\u7684\u7b2c\u4e00\u64ca\uff0c\u6b66\u5668\u9ab0\u6539\u7528\u6700\u5927\u503c ×10\uff08\u8ddf\u795e\u8a71\u8b8a\u8eab\u7684\u9996\u64ca\u52a0\u6210\u5404\u7b97\u5404\u7684\uff09\uff1b\u7a7f\u96d9\u5b50\u5ea7\u8056\u8863\u6642\uff0c\u9996\u64ca\u8b8a\u6210\u524d\u4e94\u64ca\u50b7\u5bb3 ×30\uff1b\u7a7f\u91d1\u725b\u5ea7\u8056\u8863 AC \u2212100\u3001\u9b54\u9632 +100\u3001\u4e94\u5c6c\u6027\u6297\u6027 +100\u3001\u50b7\u5bb3\u6e1b\u514d +10\u3002\u9818\u57df\uff1a\u4e00\u822c\u653b\u64ca\u50b7\u5bb3 +15%\u3002' },
    m_shilen:    { cls: 'mage',     n: '\u5e2d\u7433\u7737\u5c6c',   d: '\u53ec\u559a\u8853\u4e00\u53e3\u6c23\u53ec\u559a 20 \u96bb\uff08\u53ec\u559a\u5100\u5f0f\u7684\u9b54\u8853\u5e03\u7684\u53ec\u559a\u4e0a\u9650\u52a0\u6210\u53e6\u5916\u52a0\u4e0a\u53bb\uff09\uff1b\u5bf5\u7269\u8207\u53ec\u559a\u7269\u7684\u547d\u4e2d\u3001\u9b54\u9632\u3001\u6bcf\u6b21\u653b\u64ca\u7684\u50b7\u5bb3\u3001\u6bcf\u6b21\u53d7\u64ca\u7684\u6e1b\u514d\u90fd +(WIS+INT)×0.8\uff0c\u800c\u4e14\u4e0d\u6703\u6b7b\u4ea1\uff08HP \u6700\u4f4e 1\uff09\u3002\u53ec\u559a\u5f8c\u7acb\u523b\u878d\u5408\u6210\u4e00\u96bb\u878d\u5408\u9b54\u7378\uff08\u751f\u547d\u662f\u5168\u90e8\u52a0\u7e3d\uff0c\u50b7\u5bb3 ×4.5\uff1b\u8d85\u904e 20 \u96bb\u6642\u50b7\u5bb3\u518d\u7167\u96bb\u6578 ÷ 20 \u63d0\u9ad8\uff09\uff0c\u6bcf 3 \u79d2\u96a8\u6a5f\u65bd\u653e\u96f7\u9706\u98a8\u66b4\uff0f\u9f8d\u6372\u98a8\uff0f\u6975\u5149\u96f7\u96fb\uff0f\u71c3\u71d2\u7684\u706b\u7403\uff08\u50b7\u5bb3\u7167\u6cd5\u5e2b\u9b54\u6cd5\u8a08\u7b97\uff09\u3002\u9818\u57df\uff1a\u5728\u5e2d\u7433\u5922\u57df\u93e1\u9020\u6210\u7684\u50b7\u5bb3 +15%\uff1b\u5bf5\u7269\u8207\u53ec\u559a\u7269\u7684\u50b7\u5bb3 +15%\u3002' },
    m_atheist:   { cls: 'mage',     n: '\u80cc\u795e\u8005',   d: '\u80cc\u795e\u72c0\u614b\u4e2d\uff1a\u9b54\u6cd5\u50b7\u5bb3 +50\u3001\u9b54\u6cd5\u547d\u4e2d +100\uff0c\u6bcf 5 \u79d2\u81ea\u52d5\u65bd\u653e\u4e00\u6b21\u5c6c\u6027\u9b54\u6cd5\u6b66\u5668\u6548\u679c\uff08\u56db\u5c6c\u6027\u8f2a\u6d41\uff0c\u5a01\u529b ×2\uff0c\u4e0d\u8017 MP\uff1b\u50ad\u5175 10 \u79d2\u4e00\u6b21\u3001\u6548\u679c ×0.8\uff09\u3002\u9032\u5165\u6230\u9b25 1 \u5206\u9418\u6642\u5426\u5b9a\u8af8\u795e\uff1a\u6240\u6709\u6575\u4eba\u6263\u6700\u5927 HP 20%\uff08\u6b7b\u4ea1\u5973\u795e\u5e2d\u7433\u53ea\u6263 5%\uff09\uff0c\u4e4b\u5f8c\u9677\u5165\u865b\u5f31 5 \u5206\u9418\uff08\u6c92\u6709\u80cc\u795e\u72c0\u614b\u7684\u52a0\u6210\uff0c\u9020\u6210\u7684\u50b7\u5bb3 \u221215%\uff09\uff0c5 \u5206\u9418\u5f8c\u518d\u6b21\u9032\u5165\u80cc\u795e\u72c0\u614b\u3002\u9818\u57df\uff1a\u9b54\u6cd5\u50b7\u5bb3 +30%\uff1b\u81ea\u5df1\u65bd\u653e\u6642 MP \u6d88\u8017 +50%\uff0c\u7bc4\u570d\u653b\u64ca\u9b54\u6cd5\u6c92\u6709 3 \u79d2\u51b7\u537b\u3002' },
    e_einhasad:  { cls: 'elf',      n: '\u6bb7\u6d77\u85a9\u7737\u5c6c', d: '\u5bf5\u7269\u3001\u53ec\u559a\u7269\u8207\u5c6c\u6027\u7cbe\u9748\u7684\u547d\u4e2d\u3001\u9b54\u9632\u3001\u6bcf\u6b21\u653b\u64ca\u7684\u50b7\u5bb3\u3001\u6bcf\u6b21\u53d7\u64ca\u7684\u6e1b\u514d\u90fd +(WIS+INT)×1.2\uff0c\u800c\u4e14\u4e0d\u6703\u6b7b\u4ea1\uff08HP \u6700\u4f4e 1\uff09\uff1b\u5c6c\u6027\u7cbe\u9748\u5316\u70ba\u5143\u7d20\u795e\uff1a\u50b7\u5bb3\u8207 HP ×5\uff1b\u7a7f\u53ec\u559a\u5100\u5f0f\u7684\u9b54\u8853\u5e03\u591a\u53ec\u559a\u7684\u5c6c\u6027\u7cbe\u9748\u6703\u4e00\u8d77\u878d\u5408\u6210\u4e00\u5c0a\u878d\u5408\u5143\u7d20\u795e\uff08\u751f\u547d\u52a0\u7e3d\u3001\u50b7\u5bb3 ×\u96bb\u6578\uff09\u3002\u6bb7\u6d77\u85a9\u7684\u5149\u8292\uff1a\u4e00\u822c\u653b\u64ca\u50b7\u5bb3 ×7\u3002\u9818\u57df\uff1a\u5bf5\u7269\u8207\u53ec\u559a\u7269\u7684\u50b7\u5bb3 +25%\u3002' },
    e_ruler:     { cls: 'elf',      n: '\u56db\u5143\u7d20\u4e3b\u5bb0',     d: '\u81ea\u52d5\u5b78\u6703\u56db\u7a2e\u5c6c\u6027\u7684\u7cbe\u9748\u9b54\u6cd5\uff08\u63db\u6389\u9019\u9580\u6280\u85dd\u4e5f\u4e0d\u6703\u907a\u5fd8\uff0c\u53ea\u662f\u4e0d\u540c\u5c6c\u6027\u7684\u4e0d\u80fd\u65bd\u653e\uff09\uff1b\u56db\u5143\u7d20\u878d\u5408\uff1a\u5168\u90e8\u7cbe\u9748\u9b54\u6cd5\u589e\u76ca\u52a0\u7e3d ×3 \u5e38\u99d0\u3002HP<50% \u89f8\u767c\u4e0d\u5c48\u547d\u904b\uff08HP \u5168\u6eff\uff09\u3002\u9762\u677f\u80fd\u529b +50\u3001\u8fd1\uff0f\u9060\uff0f\u9b54\u6cd5\u7206\u64ca +15%\uff1b\u6bcf\u6b21\u4e00\u822c\u653b\u64ca\u4ee5\u8fd1\u6230\uff0b\u9060\u653b\uff0b\u9b54\u6cd5\u4e09\u7a2e\u4e00\u8d77\u8a08\u7b97\uff0c\u518d\u53d7\u56db\u5143\u7d20\u52a0\u6301\uff08\u50b7\u5bb3 ×8\uff09\u3002' },
    d_time:      { cls: 'dark',     n: '\u6642\u6d41\u6697\u6bba\u8005',     d: '\u6703\u5fc3\u4e00\u64ca\u7684 HP\uff0fMP \u6d88\u8017\u6e1b\u534a\uff1b\u4e00\u822c\u653b\u64ca\u518d\u591a\u7b97 1.6 \u500d\u5fc5\u5b9a\u7206\u64ca\u7684\u50b7\u5bb3\uff08\u50b7\u5bb3 ×2.6\uff09\u3002\u7206\u64ca\u50b7\u5bb3 +50%\u3001\u8fd1\u8ddd\u96e2\u7206\u64ca\u7387 +50%\u3002HP<30% \u89f8\u767c\u7d55\u671b\u8eab\u8ec0\uff08HP \u5168\u6eff\uff09\u3002\u4e00\u822c\u653b\u64ca\u9020\u6210\u50b7\u5bb3\u7684 1% \u8f49\u70ba HP\u3002' },
    d_magic:     { cls: 'dark',     n: '\u9b54\u8840\u5492\u8005',     d: '\u5b78\u6703\u5341\u968e\u9b54\u6cd5\uff1b\u65bd\u653e\u653b\u64ca\u9b54\u6cd5\u5f8c\uff0c\u5492\u6587\u7684\u56de\u97f3\u6703\u514d\u8cbb\u518d\u65bd\u653e\u4e00\u6b21\uff0c\u6bcf\u6b21\u984d\u5916 +(WIS+INT)×1.5 \u50b7\u5bb3\u3002MP \u81ea\u7136\u6062\u5fa9 ×6\u3001MP \u6062\u5fa9 +50\u3001MP +500\uff1b\u9ed1\u6697\u5996\u7cbe\u9b54\u6cd5 MP \u6d88\u8017\u6e1b\u534a\u3002HP<30% \u6642\u81ea\u52d5\u65bd\u653e\u4e00\u8f2a\u56db\u5c6c\u6027\u4e94\u968e\u4e94\u661f\u9b54\u6cd5\uff08\u6bcf\u5834\u6230\u9b25\u4e00\u6b21\uff09\u3002\u9b54\u8840\u8b77\u8eab\uff1a\u9020\u6210\u7684\u50b7\u5bb3 +250%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u221220%\uff0c\u9020\u6210\u50b7\u5bb3\u7684 5% \u8f49\u70ba HP\u3002' },
    i_sorc:      { cls: 'illusion', n: '\u5e7b\u5203\u8853\u58eb',     d: '\u6240\u6709\u50b7\u5bb3 ×4.5\uff1b\u653b\u64ca\u901f\u5ea6\u63d0\u5347\u5230\u6bcf\u79d2 2 \u6b21\u3002\u5e7b\u8c61\u66ff\u8eab\uff1a\u53d7\u5230\u7684\u50b7\u5bb3 \u221215%\uff0c\u9020\u6210\u50b7\u5bb3\u7684 2% \u8f49\u70ba HP\u3002\u9818\u57df\uff1a\u81ea\u5df1\u4ee5\u5916\u7684\u968a\u53cb\u3001\u5bf5\u7269\u3001\u5b88\u8b77\u8005\u53d7\u5230\u7684\u50b7\u5bb3 \u221210%\u3002' },
    i_life:      { cls: 'illusion', n: '\u7e54\u547d\u8853\u58eb',     d: '\u53d7\u5230\u50b7\u5bb3\u7684 50% \u8f49\u70ba\u6cbb\u7642\uff08\u7b49\u65bc\u53ea\u53d7\u4e00\u534a\u50b7\u5bb3\uff09\uff1b\u6cbb\u7642\u6e1b\u76ca\u6548\u679c\u6e1b\u534a\uff0c\u6c59\u6fc1\u4e4b\u6c34\u5b8c\u5168\u7121\u6548\u3002\u751f\u547d\u4e4b\u7dda\uff1a\u6240\u6709\u50b7\u5bb3 ×4.5\uff0c\u9020\u6210\u50b7\u5bb3\u7684 2% \u8f49\u70ba HP\u3002\u9818\u57df\uff1a\u53d7\u5230\u7684\u6cbb\u7642\u3001\u5c0d\u968a\u53cb\u65bd\u653e\u7684\u6cbb\u7642 +25%\u3002' },
    k_dark:      { cls: 'dragon',   n: '\u95c7\u9f8d\u8840\u5951', d: '\u6240\u6709\u50b7\u5bb3 ×4\uff0c\u5c0d\u56db\u5927\u9f8d\u518d +50%\u3002\u8840\u5951\u7684\u4ee3\u50f9\uff1a\u6bcf\u79d2\u640d\u5931 100 HP\uff08\u771f\u5be6\u50b7\u5bb3\uff0c\u4e0d\u6703\u56e0\u6b64\u6b7b\u4ea1\uff09\u3001\u53d7\u5230\u7684\u6cbb\u7642 \u221250%\u3001\u56db\u5c6c\u6027\u6297\u6027 \u221250\u3002' },
    k_doom:      { cls: 'dragon',   n: '\u7d55\u671b\u5c60\u9f8d\u8005', d: '\u6240\u6709\u50b7\u5bb3 +30%\u3002\u4e0d\u80fd\u88dd\u5099\u6b66\u5668\u3002\u6bcf\u79d2\u653b\u64ca\u4e00\u6b21\uff0c\u6bcf\u4e00\u64ca\u50b7\u5bb3 ×10\uff1b\u6bcf\u6b21\u653b\u64ca\u9644\u52a0\u56db\u5c6c\u6027\u771f\u5be6\u50b7\u5bb3\u5404 100\uff08\u5c0d\u56db\u5927\u9f8d 1000\uff09\u3002\u5438\u8840 100%\u3001\u53d7\u5230\u7684\u6cbb\u7642 +500%\u3001HP \u22121000\u3002HP<50% \u4e0d\u5c48\u547d\u904b\uff1a\u5c6c\u6027\u50b7\u5bb3\u8b8a 200\uff1bHP<30% \u7d55\u671b\u8eab\u8ec0\uff1a\u8b8a 500\u3002\u6697\u5922\u661f\u8ff4\uff08\u55ae\u4eba\uff09\u4e2d\u6548\u679c ×2\u3001\u6e1b\u50b7 50%\uff0c\u4e0d\u5c48\u547d\u904b\u6642\u56db\u5c6c\u6027\u6297\u6027 +100\u3001\u7d55\u671b\u8eab\u8ec0\u6642 +200\u3002' },
    n_fafurion:  { cls: 'warrior',   n: '\u8840\u6012\u72c2\u65a7',   d: '\u72c2\u6230\u58eb\u4e4b\u9053\uff1a\u6574\u9ad4\u57fa\u790e\u50b7\u5bb3 +50%\uff1b\u9762\u677f\u7684\u8fd1\uff0f\u9060\u8ddd\u96e2\u8207\u9b54\u6cd5\u7684\u50b7\u5bb3\u3001\u547d\u4e2d\u3001\u984d\u5916\u50b7\u5bb3\u3001\u984d\u5916\u547d\u4e2d\u90fd ×1.5\uff0c\u8fd1\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3 +100%\uff08\u8fd1\u8ddd\u96e2\u7206\u64ca\u7387\u4e0d\u8b8a\uff09\uff1b\u4e94\u7a2e\u5c6c\u6027\u6297\u6027 +100\u3001\u9b54\u9632 +100\uff0c\u4f46 AC +200\uff08\u8b8a\u5dee\uff09\u3002\u88dd\u5099\u65a7\u7cfb\uff08\u920d\u5668\uff09\u6b66\u5668\u6642\uff0c\u4e00\u822c\u653b\u64ca\u5728\u5de6\u53f3\u624b\u5404\u4e00\u64ca\u4e4b\u5916\u518d\u8ffd\u52a0\u4e00\u8f2a\u5de6\u53f3\u624b\uff08\u7b2c\u4e8c\u8f2a\u50b7\u5bb3 70%\uff09\u3002\u4e00\u822c\u653b\u64ca\u9020\u6210\u50b7\u5bb3\u7684 5% \u5438\u8840\u3002\u6230\u9b25\u958b\u59cb\u5f8c\u9677\u5165\u300c\u738b\u7684\u72c2\u66b4\u300d\uff1a\u50b7\u5bb3\u3001\u8fd1\u8ddd\u96e2\u547d\u4e2d +20%\uff0c\u4f46\u6bcf 10 \u79d2\u5931\u53bb\u6700\u5927 HP 20%\uff08\u6700\u4f4e\u5269 1\uff09\uff1bHP \u81ea\u7136\u6062\u5fa9\u8207\u559d\u85e5\u6c34\u5b8c\u5168\u7121\u6548\uff08\u5438\u8840\u3001\u5225\u4eba\u7684\u6cbb\u7642\u9b54\u6cd5\u7167\u5e38\uff09\u3002' },
    n_heine:     { cls: 'warrior',   n: '\u6d77\u97f3\u5b88\u671b\u8005', d: '\u5728\u6d77\u97f3\u5730\u5340\uff1a\u4e00\u822c\u653b\u64ca 50% \u6a5f\u7387\u5373\u6b7b\uff08\u982d\u76ee\u4e5f\u7b97\uff09\u3001\u50b7\u5bb3 +100%\u3001\u8ffd\u52a0 1 \u6b21\u653b\u64ca\uff1bHP \u81ea\u7136\u6062\u5fa9 ×5\u3001AC \u22121000\u3001\u9b54\u9632 +1000\u3002\u5c0d\u6cd5\u5229\u6602\uff1a\u6bcf\u79d2\u653b\u64ca\u4e00\u6b21\u3001\u6bcf\u4e00\u64ca\u50b7\u5bb3 ×10\u3001\u8ffd\u52a0 5 \u6b21\u653b\u64ca\uff1b\u5438\u8840 30% \u6cbb\u7642\u5168\u968a\uff085 \u79d2\u4e00\u6b21\uff09\uff1b\u53d7\u5230\u6cd5\u5229\u6602\u7684\u50b7\u5bb3 \u221290%\u3002\u6575\u4eba\u512a\u5148\u653b\u64ca\u4f60\uff0c\u4f60\u984d\u5916\u6e1b\u50b7 10%\u3002' }
  };
  var SAVES = { w_fate: { fate: 1, desp: 1 }, e_ruler: { fate: 1 }, d_time: { desp: 1 }, k_doom: { fate: 1, desp: 1 } };
  var ATTR5 = [['sk_meteor'], ['sk_fire_storm', 'sk_blizzard'], ['sk_thunder_storm', 'sk_tornado'], ['sk_earthquake', 'sk_blaze']];
  var FUSE_SK = ['sk_thunder_storm', 'sk_tornado', 'sk_aurora', 'sk_fireball'];

  var rawArt = function (p) { if (!p || !(p.rebirth > 0)) return null; var a = p.rebirthArt; return (a && ARTS[a] && ARTS[a].cls === p.cls) ? a : null; };
  
  var ART_CAP = 4, capT = -1, capOk = null, capSeen = null, capMe = null;
  var artAllowed = function (p) {
    if (recompAlly() && capOk) return capOk.has(p) || !capSeen.has(p);   
    var me = P(); if (!me) return true;
    var party = [me].concat(GiranPartyView.combatAllies(me));
    var t = tk();
    if (t !== capT || !capOk || capMe !== me || capSeen.size !== party.length || (!capSeen.has(p) && party.indexOf(p) >= 0)) {
      capT = t; capMe = me; capOk = new Set(); capSeen = new Set(party); var n = {};
      party.forEach(function (x) { var a = x && rawArt(x); if (!a) return; n[a] = (n[a] || 0) + 1; if (n[a] <= ART_CAP) capOk.add(x); });
    }
    if (capOk.has(p)) return true;
    return !capSeen.has(p);   
  };
  var art = function (p) { var a = rawArt(p); return a && artAllowed(p) ? a : null; };
  W.__afkArtOf = art;
  
  var bx2 = function (p) { try { return art(p) !== 'n_fafurion' && !!(W.__afkBloodFaf && W.__afkBloodFaf(p)); } catch (e) { return false; } };
  var bfaf = function (p) { return art(p) === 'n_fafurion' || bx2(p); };
  var recompAlly = function () { return typeof _recomputingAlly !== 'undefined' && _recomputingAlly; };
  var isAllyObj = function (p) { return !!p && (p._slot !== undefined || (p === P() && recompAlly())); };
  var partyN = 1;
  
  var F = function (p) { return 1; };
  
  var PEN3 = 0.15, PEN4 = 0.20;
  var artPen = function (p) {
    var a = art(p); if (!a) return 0;
    var me = P(); if (!me) return 0;
    var n = [me].concat(GiranPartyView.combatAllies(me)).filter(function (x) { return x && art(x) === a; }).length;
    var pen = (n >= 3 ? PEN3 : 0) + (n >= 4 ? PEN4 : 0);
    if (partyN >= 16) pen *= 2;
    return Math.min(0.9, pen);
  };
  var hpOf = function (p) { return p === P() && !recompAlly() ? p.hp : p.curHp; };
  var setHp = function (p, v) { if (p === P() && !recompAlly()) p.hp = v; else p.curHp = v; };
  var heal = function (p, v) { if (!(v > 0) || !p) return; var h = hpOf(p) || 0; setHp(p, Math.min(p.mhp || h, h + Math.floor(v))); };
  var dreamOn = function () { try { return !!(window.__afkDreamStar && window.__afkDreamStar.on()); } catch (e) { return false; } };
  var inHeine = function () { try { var m = MS(); return !!(m && typeof mapRegionOf === 'function' && mapRegionOf(m.current) === 'heine'); } catch (e) { return false; } };
  var isFaf = function (m) { return !!m && (/\u6cd5\u5229\u6602/.test(m.n || '') || (S().antharas && S()._afkDragon === 'fafurion')); };
  var isDragon = function (m) { return !!m && (/\u5b89\u5854\u745e\u65af|\u6cd5\u5229\u6602|\u5df4\u62c9\u5361\u65af|\u6797\u5fb7\u62dc\u723e/.test(m.n || '') || !!S().antharas); };
  
  var AXE_TAGS = ['\u55ae\u624b\u920d\u5668', '\u96d9\u624b\u920d\u5668'];
  var axeOf = function (p) { var e = p && p.eq && p.eq.wpn, d = e && DB.items[e.id]; if (!d) return false; var tg = (typeof getWeaponTags === 'function') ? getWeaponTags(e.id) : []; return AXE_TAGS.some(function (x) { return tg.indexOf(x) >= 0; }) || /\u65a7/.test(d.n || ''); };
  var ragey = function (p) { return bfaf(p) && inBattle(); };
  var leaderReborn = function () { var p = P(); return !!(p && p.rebirth > 0); };
  var kings = function () { if (!leaderReborn()) return 0; return Math.min(5, Math.floor(partyN / 4) + (partyN >= 16 ? 1 : 0)); };
  var aliveAllies = function () { var p = P(); return GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed && (a.curHp || 0) > 0; }); };
  var anyArt = function (id) { var p = P(); if (!p) return null; if (!p.dead && art(p) === id) return p; return aliveAllies().find(function (a) { return art(a) === id; }) || null; };

  
  var B = { id: 0, start: 0, last: -1e9, map: null };
  var battleTick = function () {
    var ms = MS(); if (!ms) return;
    var t = tk(), alive = (ms.mobs || []).some(function (m) { return m && !m._dead && m.curHp > 0; });
    if (alive) { if (ms.current !== B.map || t - B.last > 50) { B.id++; B.start = t; B.map = ms.current; } B.last = t; }
  };
  var inBattle = function () { var ms = MS(); return !!ms && tk() - B.last <= 50 && B.map === ms.current; };

  
  var ST = new WeakMap();
  var st = function (p) {
    var s = ST.get(p);
    if (!s) { s = { bid: B.id, mode: 1, fate: false, desp: false, imm: false, lowCast: false, shieldAt: -1e9, cdAt: 0, athOff: 0, athSince: null, athFired: false, dreamAt: null, sig: '', lsAt: -1e9 }; ST.set(p, s); }
    if (s.bid !== B.id) { s.bid = B.id; s.mode = 1; s.fate = s.desp = s.imm = s.lowCast = s.athFired = false; s.athSince = null; }
    return s;
  };
  var refresh = function (p) {
    try {
      if (p === P() && !recompAlly()) { if (typeof calcStats === 'function') calcStats(); }
      else if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(p);
    } catch (e) {}
  };
  var athActive = function (p) { return art(p) === 'm_atheist' && tk() >= st(p).athOff; };
  
  var athWeak = function (p) { return !!p && art(p) === 'm_atheist' && tk() < (Number(st(p).athOff) || 0); };
  var hookAthWeak = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.damage.__afkAthWeak || C.__hkAthWeak) return;   
    var o = C.damage, f = function (actor, target, amount, opt) { var r = o.apply(this, arguments); try { if (r > 0 && actor && actor.cls === 'mage' && athWeak(actor)) r = Math.floor(r * 0.85); } catch (e) {} return r; };
    f.__afkAthWeak = true; C.damage = f; C.__hkAthWeak = true;
  };
  hookAthWeak(); W.addEventListener('load', hookAthWeak);
  W.__afkAthWeak = athWeak; W.__afkArtSt = st;
  var doomDead = function () { return false; };   

  
  var trySaves = function (p, lethal) {
    var a = art(p); if (!a) return false;
    if (!lethal && (p._afkSelfCostUntil || 0) > Date.now()) return false;   
    var sv = SAVES[a], s = st(p), hp = hpOf(p) || 0, mx = p.mhp || 1;
    if (sv && sv.fate && !s.fate && hp < mx * 0.5) {
      s.fate = true; s.mode = Math.max(s.mode, 2); refresh(p); setHp(p, p.mhp);
      log(tag('\u4e0d\u5c48\u547d\u904b', '#fbbf24') + nm(p) + '\u7684\u547d\u904b\u62d2\u7d55\u5728\u6b64\u7d42\u7d50\u2014\u2014\u751f\u547d\u91cd\u65b0\u704c\u6eff\u5168\u8eab\u3002');
      return true;
    }
    if (sv && sv.desp && !s.desp && hp < mx * 0.3) {
      s.desp = true; s.mode = 3; refresh(p); setHp(p, p.mhp);
      log(tag('\u7d55\u671b\u8eab\u8ec0', '#f87171') + nm(p) + '\u81ea\u7d55\u671b\u7684\u6df1\u6df5\u4e2d\u7ad9\u8d77\u2014\u2014\u751f\u547d\u91cd\u65b0\u704c\u6eff\u5168\u8eab\u3002');
      return true;
    }
    if (lethal && a === 'w_fate' && s.desp && !s.imm && tk() >= (s.cdAt || 0)) {
      s.imm = true; s.cdAt = tk() + 300; setHp(p, 1);
      log(tag('\u547d\u904b\u8ff4\u97ff', '#fbbf24') + nm(p) + '\u54ac\u7259\u6490\u4f4f\u4e86\u81f4\u547d\u7684\u4e00\u64ca\u3002\uff08\u6bcf\u5834\u6230\u9b25\u4e00\u6b21\uff09');
      return true;
    }
    return false;
  };

  
  var RES4 = ['resFire', 'resWater', 'resWind', 'resEarth'];
  var PANEL = ['meleeDmg', 'meleeHit', 'rangedDmg', 'rangedHit', 'magicDmg', 'magicHit', 'extraMp', 'resFire', 'resWater', 'resWind', 'resEarth', 'mr', 'er'];
  
  
  var grant = function (p, ids) { p.grantedSkills = p.grantedSkills || []; p.skills = p.skills || []; ids.forEach(function (k) { if (!DB.skills[k]) return; if (p.skills.indexOf(k) >= 0) return; p.grantedSkills.push(k); p.skills.push(k); }); };
  
  var ownEleSkills = function (p) { if (!p || p.cls !== 'elf' || !(p.rebirth > 0) || !p.elfEle) return []; return Object.keys(DB.skills).filter(function (k) { var x = DB.skills[k]; return x && x.reqE && x.reqEle === p.elfEle && !x.procOnly; }); };
  var repairEle = function (p) { try { p.skills = p.skills || []; ownEleSkills(p).forEach(function (k) { if (p.skills.indexOf(k) < 0 && (p.grantedSkills || []).indexOf(k) < 0) p.skills.push(k); }); } catch (e) {} };
  if (typeof window.buildAlly === 'function') { var oBA = window.buildAlly; window.buildAlly = function () { var a = oBA.apply(this, arguments); if (a) repairEle(a); return a; }; }
  var elfEleSkills = null, elfFuse = null, mage10 = null;
  var scanSkills = function () {
    if (elfEleSkills) return;
    elfEleSkills = []; elfFuse = {}; mage10 = [];
    Object.keys(DB.skills).forEach(function (k) {
      var s = DB.skills[k]; if (!s) return;
      if (s.reqE && s.reqEle) { elfEleSkills.push(k); if (s.type === 'buff' && s.d) for (var f in s.d) if (typeof s.d[f] === 'number') elfFuse[f] = (elfFuse[f] || 0) + s.d[f] * 3; }
      if (s.reqM && s.tier === 10) mage10.push(k);
    });
  };
  var add = function (d, k, v) { d[k] = (Number(d[k]) || 0) + v; };
  var oRe = window.recomputeStats;
  window.recomputeStats = function () {
    var r = oRe.apply(this, arguments);
    try {
      var p = P(); if (p && !p._afkEleRepair1 && p.cls === 'elf' && p.rebirth > 0 && p.elfEle) { p._afkEleRepair1 = true; repairEle(p); }
      
      if (p && Array.isArray(p._afkRulerLearned)) { p.skills = p.skills || []; p._afkRulerLearned.forEach(function (k) { if (DB.skills[k] && p.skills.indexOf(k) < 0) p.skills.push(k); }); }
      var a = art(p); if ((!a && !bx2(p)) || !p.d) return r;
      var d = p.d, f = F(p), s = st(p);
      if (a === 'm_atheist' && typeof d.getMpCost === 'function' && !d.getMpCost._afkAth) {   
        var oG = d.getMpCost; d.getMpCost = function () { var c = oG.apply(this, arguments); return c > 0 ? Math.ceil(c * (1 + DOMAIN.athMp * F(P()))) : c; }; d.getMpCost._afkAth = true;
      }
      if (a === 'w_arms') add(d, 'meleeHit', 50 * f);
      else if (a === 'w_fate') {   
        d.hpRegenFaster = Math.max(Number(d.hpRegenFaster) || 0, 12);
        add(d, 'dr', 50 * f); RES4.concat(['resNone']).forEach(function (k) { add(d, k, 200 * f); });
      }
      else if (a === 'm_atheist' && athActive(p)) { add(d, 'magicDmg', W.__afkArtTune.athMag * f); add(d, 'magicHit', 100 * f); }
      else if (a === 'e_ruler') {
        scanSkills();
        p._afkRulerLearned = p._afkRulerLearned || [];
        p.grantedSkills = p.grantedSkills || []; p.skills = p.skills || [];
        elfEleSkills.forEach(function (k) {
          if (!DB.skills[k] || DB.skills[k].procOnly) return;
          if (p._afkRulerLearned.indexOf(k) < 0) p._afkRulerLearned.push(k);
          if (p.skills.indexOf(k) < 0) p.skills.push(k);
          if (p.grantedSkills.indexOf(k) < 0) p.grantedSkills.push(k);   
        });
        PANEL.forEach(function (k) { add(d, k, 50 * f); });
        ['meleeCrit', 'rangedCrit', 'magicCrit'].forEach(function (k) { add(d, k, 15 * f); });
        for (var k in elfFuse) add(d, k, Math.round(elfFuse[k] * f));
      }
      else if (a === 'd_time') { add(d, 'meleeCrit', 50 * f); add(d, 'meleeCritDmg', 50 * f); add(d, 'rangedCritDmg', 50 * f); }
      else if (a === 'd_magic') { scanSkills(); grant(p, mage10); add(d, 'mpR', 50 * f); }
      else if (a === 'k_dark') RES4.forEach(function (k) { add(d, k, -50 * f); });
      else if (a === 'k_doom') {
        if (dreamOn()) { var rb = (s.fate ? 100 : 0) + (s.desp ? 200 : 0); if (rb) RES4.forEach(function (k) { add(d, k, rb * f); }); }
      }
      else if (a === 'n_heine' && inHeine()) { add(d, 'ac', -1000 * f); add(d, 'mr', 1000 * f); }
      if (bfaf(p)) {   
        ['meleeDmg', 'meleeHit', 'rangedDmg', 'rangedHit', 'magicDmg', 'magicHit', 'extraDmg', 'extraHit'].forEach(function (k) { var v = Number(d[k]) || 0; if (v > 0) d[k] = Math.round(v * (1 + W.__afkArtTune.fafPanel * f)); });
        add(d, 'meleeCritDmg', 100 * f);
        RES4.concat(['resNone']).forEach(function (k) { add(d, k, 100 * f); });
        add(d, 'mr', 100 * f); add(d, 'ac', bx2(p) ? 300 : 200);
        if (bx2(p)) { add(d, 'mr', -500); RES4.forEach(function (k) { add(d, k, -500); }); }   
        if (ragey(p)) { var mh = Number(d.meleeHit) || 0; if (mh > 0) d.meleeHit = Math.round(mh * (1 + 0.2 * f)); }   
      }
    } catch (e) {}
    return r;
  };
  
  if (window.__afkMaxAdd && window.__afkMaxAdd.add) window.__afkMaxAdd.add(function (p) {
    var a = art(p); if (!a) return;
    var f = F(p), s = st(p);
    if (a === 'w_fate') p.mhp = (p.mhp || 0) + Math.round(5000 * s.mode * f);
    else if (a === 'd_magic') p.mmp = (p.mmp || 0) + Math.round(500 * f);
    else if (a === 'k_doom') p.mhp = Math.max(1, (p.mhp || 0) - 1000);
  });
  
  var sigOf = function (p) { var s = st(p); return [s.mode, s.fate, s.desp, athActive(p), inHeine(), dreamOn(), partyN >= 16, ragey(p)].join(); };

  
  var healMult = function (p, regen) {
    var a = art(p); if (bx2(p)) return regen ? 0 : 1; if (!a) return 1;
    var f = F(p), s = st(p);
    if (a === 'w_fate') return 1 + (regen ? 9 : 1) * s.mode * f;   
    if (a === 'k_doom') return 1 + 5 * f;
    if (a === 'k_dark') return 1 - 0.5 * f;
    if (a === 'n_heine' && regen && inHeine()) return 1 + 4 * f;
    if (a === 'n_fafurion' && regen) return 0;   
    if (a === 'i_life' && !regen) return 1 + DOMAIN.life * f;   
    return 1;
  };
  if (typeof window.rollHealingSpell === 'function') {
    var oRoll = window.rollHealingSpell;
    window.rollHealingSpell = function (sk, dS, caster, target) { var v = oRoll.apply(this, arguments); try { if (v > 0) { var m = healMult(target, false); if (caster && caster !== target && art(caster) === 'i_life') m *= 1 + DOMAIN.life * F(caster); if (m !== 1) v = Math.floor(v * m); } } catch (e) {} return v; };
  }
  if (typeof window.foulWaterHealMult === 'function') {
    var oFw = window.foulWaterHealMult;
    window.foulWaterHealMult = function (t) {
      var m = oFw.apply(this, arguments);
      try {
        if (m < 1 && art(t) === 'i_life') {
          var stt = (t === P()) ? t.statuses : (t.statuses || t._statuses);
          if (stt && (stt.foulWater || 0) > 0) m = m / 0.5;   
          m = 1 - (1 - Math.min(1, m)) * (1 - 0.5 * F(t));    
        }
      } catch (e) {}
      return m;
    };
  }
  var potLogAt = -1e9;
  var potNote = function (p) { if (tk() - potLogAt < 300) return; potLogAt = tk(); log(tag('\u8840\u6012\u72c2\u65a7', '#ef4444') + nm(p) + '\u7684\u8840\u5728\u6cb8\u9a30\uff0c\u85e5\u6c34\u704c\u4e0b\u53bb\u4e5f\u6beb\u7121\u4f5c\u7528\u3002', 'enemy'); };
  
  var hookRegen = function () {
    var R = window.AFK_RELIC_COMPANIONS; if (!R || typeof R.regenAmount !== 'function' || R._afkArtsRegen) return;
    var o = R.regenAmount; R._afkArtsRegen = true;
    R.regenAmount = function (owner, value, kind) { if (kind === 'hp' && bfaf(owner)) return 0; return o.apply(this, arguments); };
  };
  hookRegen(); window.addEventListener('load', hookRegen);
  var HEAL_POT = function (id) { return !!id && (id.indexOf('potion_heal') >= 0 || id === 'potion_strong' || id === 'potion_ult' || id === 'new_item_141'); };
  if (typeof window.useItem === 'function') {
    var oUse = window.useItem;
    window.useItem = function (u) {
      var p = P(); if (!p || !art(p)) return oUse.apply(this, arguments);
      var it = (p.inv || []).find(function (i) { return i.uid === u; });
      if (!it || !HEAL_POT(it.id)) return oUse.apply(this, arguments);
      if (bfaf(p)) { potNote(p); return; }   
      var h0 = p.hp, r = oUse.apply(this, arguments), g = p.hp - h0;
      try { if (g > 0) { var m = healMult(p, false); if (m !== 1) p.hp = Math.max(1, Math.min(p.mhp, h0 + Math.floor(g * m))); } } catch (e) {}
      return r;
    };
  }
  if (typeof window.allyTryPotion === 'function') {
    var oAp = window.allyTryPotion;
    window.allyTryPotion = function (ally) {
      if (!art(ally)) return oAp.apply(this, arguments);
      if (bfaf(ally)) return;   
      var h0 = ally.curHp, r = oAp.apply(this, arguments), g = (ally.curHp || 0) - h0;
      try { if (g > 0) { var m = healMult(ally, false); if (m !== 1) ally.curHp = Math.max(1, Math.min(ally.mhp, h0 + Math.floor(g * m))); } } catch (e) {}
      return r;
    };
  }
  if (typeof window._regenHP === 'function') {
    var oRH = window._regenHP;
    window._regenHP = function () {
      var p = P(); if (!p || !art(p)) return oRH.apply(this, arguments);
      var h0 = p.hp, r = oRH.apply(this, arguments), g = p.hp - h0;
      try { if (g > 0) { var m = healMult(p, true); if (m !== 1) p.hp = Math.max(1, Math.min(p.mhp, h0 + Math.floor(g * m))); } } catch (e) {}
      return r;
    };
  }
  if (typeof window._regenMP === 'function') {
    var oRM = window._regenMP;
    window._regenMP = function () {
      var p = P(); if (!p || art(p) !== 'd_magic') return oRM.apply(this, arguments);
      var m0 = p.mp, r = oRM.apply(this, arguments), g = p.mp - m0;
      try { if (g > 0) p.mp = Math.min(p.mmp, m0 + Math.floor(g * (1 + 5 * F(p)))); } catch (e) {}
      return r;
    };
  }

  
  var active = false;   
  var dmgDepth = 0, pendingKill = false;
  var partySnap = function () {
    var out = [], p = P();
    out.push([p, p.hp, 'player']);
    GiranPartyView.combatAllies(p).forEach(function (a) { if (a && !a._downed) out.push([a, a.curHp, 'ally']); });
    try { (typeof petsOutList === 'function' ? petsOutList() : []).forEach(function (x) { if (x && !x._downed) out.push([x, x.hp, 'pet']); }); } catch (e) {}
    try { (p.summonsV2 || []).forEach(function (x) { if (x && !x._downed) out.push([x, x.hp, 'summon']); }); } catch (e) {}
    try { GiranPartyView.combatAllies(p).forEach(function (a) { var x = a && !a._downed && a.summon; if (x && (x.mhp || 0) > 0 && !x._downed && (x.hp || 0) > 0 && minionArtOf(a)) out.push([x, x.hp, 'summon', a]); }); } catch (e) {}
    try { (typeof guardAliveList === 'function' ? guardAliveList() : []).forEach(function (x) { out.push([x, x.hp, 'guard']); }); } catch (e) {}
    return out;
  };
  
  var minionArtOf = function (owner) { var a = art(owner); return (a === 'm_shilen' || a === 'e_einhasad') ? a : null; };
  var minionBonusOf = function (owner) { var d = (owner && owner.d) || {}; return Math.floor(((Number(d.wis) || 0) + (Number(d.int) || 0)) * (art(owner) === 'm_shilen' ? W.__afkArtTune.minionMage : 1.2) * F(owner)); };
  var minionGuard = function () { return minionArtOf(P()); };
  var minionBonus = function () { return minionBonusOf(P()); };
  var takenMult = function (ent, et, mob, kind) {
    var m = 1, rally = anyArt('r_rally'), sorc = anyArt('i_sorc');
    if (rally && kind === 'phys') m *= 1 - 0.5 * F(rally);
    if (sorc && sorc !== ent) m *= 1 - DOMAIN.sorcAura * F(sorc);   
    if (et !== 'player' && et !== 'ally') return m;
    var a = art(ent); if (!a) return m;
    var f = F(ent);
    if (a === 'r_rally') m *= 1 - 0.5 * f;
    if (a === 'w_fate' || a === 'n_heine') m *= 1 - 0.1 * f;
    if (a === 'w_fate') { var s = st(ent); if (tk() - s.shieldAt >= 50 / s.mode) { s.shieldAt = tk(); m *= 1 - 0.5 * f; } }
    if (a === 'i_life') m *= 1 - 0.5 * f;
    if (a === 'w_arms') m *= 1 - W.__afkArtTune.armsDr * f;
    if (a === 'd_time') m *= 1 - W.__afkArtTune.timeDr * f;
    if (a === 'd_magic') m *= 1 - W.__afkArtTune.darkDr * f;
    if (a === 'i_sorc') m *= 1 - W.__afkArtTune.sorcDr * f;
    if (a === 'n_heine' && isFaf(mob)) m *= 1 - 0.9 * f;
    if (a === 'k_doom' && dreamOn()) m *= 1 - 0.5 * f;
    return m;
  };
  
  
  var finalDR = function (ent, et) {
    if (et !== 'player' && et !== 'ally') return 0;
    var v = 0, C = window.AFK_CARD_COMBAT;
    try { if (C && C.finalDR) v += C.finalDR(ent) || 0; } catch (e) {}
    if (art(ent) === 'w_fate') v += Math.round(500 * F(ent));
    return v;
  };
  var finalOn = function () { var p = P(); if (!p) return false; if (finalDR(p, 'player') > 0) return true; return GiranPartyView.combatAllies(p).some(function (a) { return a && finalDR(a, 'ally') > 0; }); };
  
  
  var DR_FLOOR = 0.25;
  window.__afkArtsTaken = function (e, dmg, mob, kind, pre) {
    if (!(dmg > 0) || !P()) return dmg;
    var et = e === P() ? 'player' : 'ally';
    var C = window.AFK_CARD_COMBAT;
    if (C && C.finalBlock && C.finalBlock(e)) return 0;   
    var mult = (pre == null ? 1 : pre) * (active ? takenMult(e, et, mob, kind === 'magic' ? 'magic' : 'phys') : 1);
    if (mult < DR_FLOOR) mult = DR_FLOOR;
    var v = dmg * mult;
    var fdr = finalDR(e, et); if (fdr > 0) v -= Math.min(v, fdr);
    if (v < dmg && art(e) === 'i_life' && Math.random() < 0.1) log(tag('\u7e54\u547d\u8853\u58eb', '#a78bfa') + nm(e) + '\u628a\u50b7\u5bb3\u5316\u70ba\u751f\u547d\u4e4b\u529b\u3002', 'heal');
    if (et === 'ally' && v > 0) v -= fateShare(e, v);
    return v;
  };
  
  
  
  var lastShareLog = -1e9;
  var fateShare = function (e, v) {
    var g = null;
    aliveAllies().forEach(function (a) { if (a !== e && art(a) === 'w_fate' && (!g || (a.curHp || 0) > (g.curHp || 0))) g = a; });
    if (!g) return 0;
    var part = Math.floor(v * 0.5), cost = Math.ceil(part * 0.9), room = Math.max(0, (g.curHp || 0) - 1);
    if (cost > room) { part = Math.floor(room / 0.9); cost = Math.min(room, Math.ceil(part * 0.9)); }
    if (!(part > 0)) return 0;
    g.curHp -= cost;
    if (tk() - lastShareLog >= 100) { lastShareLog = tk(); log(tag('\u547d\u904b\u8ff4\u97ff', '#fbbf24') + nm(g) + '\u66ff' + nm(e) + '\u64cb\u4e0b\u4e86 ' + part + ' \u9ede\u50b7\u5bb3\u3002'); }
    return part;
  };
  var PRE = { enemyPhysicalAttack: 1, enemyAttackAlly: 1, applyMobMagic: 1, applyMobMagicToAlly: 1 };
  var afterTaken = function (snap, mob, kind, pre) {
    var p = P();
    snap.forEach(function (row) {
      var e = row[0], h0 = row[1], et = row[2], own = row[3] || p, g = minionArtOf(own), gb = g ? minionBonusOf(own) : 0;
      var hNow = et === 'player' ? e.hp : (et === 'ally' ? e.curHp : e.hp);
      var lost = (h0 || 0) - (hNow || 0); if (!(lost > 0)) return;
      var hooked = pre && (et === 'player' || et === 'ally');   
      var mult = (active && !hooked) ? takenMult(e, et, mob, kind) : 1, back = Math.floor(lost * (1 - mult));
      var C = window.AFK_CARD_COMBAT;
      if (hooked) {}
      else if (C && C.finalBlock && (et === 'player' || et === 'ally') && C.finalBlock(e)) back = lost;   
      else { var fdr = finalDR(e, et); if (fdr > 0) back += Math.min(lost - back, fdr); }
      if ((et === 'pet' || et === 'summon') && g) back += Math.min(lost - back, gb);
      if (back > 0) {
        if (et === 'player') e.hp += back;
        else if (et === 'ally') { e.curHp += back; if (e.curHp > 0 && e._downed) { e._downed = false; e._reviveCd = 0; } }
        else { e.hp += back; if (e.hp > 0 && e._downed) { e._downed = false; e._reviveCd = 0; delete e._diedAt; } }
        if (art(e) === 'i_life' && Math.random() < 0.1) log(tag('\u7e54\u547d\u8853\u58eb', '#a78bfa') + nm(e) + '\u628a\u50b7\u5bb3\u5316\u70ba\u751f\u547d\u4e4b\u529b\u3002', 'heal');
      }
      if ((et === 'pet' || et === 'summon') && g && (e.hp || 0) <= 0) { e.hp = 1; e._downed = false; e._reviveCd = 0; delete e._diedAt; }
      if (et === 'ally') {
        if ((e.curHp || 0) <= 0) { if (trySaves(e, true)) { e._downed = false; e._reviveCd = 0; if (e.curHp <= 0) e.curHp = 1; } }
        else trySaves(e, false);
      }
    });
    if (p.hp > 0) { pendingKill = false; if (!p.dead) trySaves(p, false); }
    else if (pendingKill) { pendingKill = false; window.killPlayer(); }
  };
  var wrapTaken = function (name, kind) {
    var o = window[name]; if (typeof o !== 'function') return;
    window[name] = function (mob) {
      if (dmgDepth > 0 || !P() || !(active || finalOn())) return o.apply(this, arguments);
      var snap = partySnap(), r; dmgDepth++; pendingKill = false;
      try { r = o.apply(this, arguments); }
      finally { dmgDepth--; try { afterTaken(snap, mob, kind, !!(PRE[name] && window.__afkTakenPatched)); } catch (e) { if (pendingKill) { pendingKill = false; window.killPlayer(); } } }
      return r;
    };
  };
  [['enemyPhysicalAttack', 'phys'], ['enemyAttackAlly', 'phys'], ['enemyAttackPet', 'phys'], ['enemyAttackSummon', 'phys'], ['enemyAttackGuard', 'phys'],
   ['applyMobMagic', 'magic'], ['applyMobMagicToAlly', 'magic'], ['applyMobMagicToPet', 'magic'], ['applyMobMagicToSummon', 'magic'], ['applyMobMagicToGuard', 'magic']]
    .forEach(function (x) { wrapTaken(x[0], x[1]); });
  
  if (typeof window.reflectWallOnDamage === 'function') {
    var oRefl = window.reflectWallOnDamage;
    window.reflectWallOnDamage = function (mob, dmg, kind) {
      if (dmgDepth > 0 || !P() || !(active || finalOn())) return oRefl.apply(this, arguments);
      var snap = partySnap(), r; dmgDepth++; pendingKill = false;
      try { r = oRefl.apply(this, arguments); }
      finally { dmgDepth--; try { afterTaken(snap, mob, kind === 'magic' ? 'magic' : 'phys'); } catch (e) { if (pendingKill) { pendingKill = false; window.killPlayer(); } } }
      return r;
    };
  }

  if (typeof window.killPlayer === 'function') {
    var oKill = window.killPlayer;
    window.killPlayer = function () {
      try {
        var p = P();
        if (p && !p.dead) {
          if (dmgDepth > 0 && (active || finalOn())) { pendingKill = true; return; }   
          if (art(p)) {
            if (doomDead(p)) { p.hp = 1; return; }                       
            if (trySaves(p, true) && p.hp > 0) return;
          }
        }
      } catch (e) {}
      return oKill.apply(this, arguments);
    };
  }

  
  if (typeof window.ironGuardTauntTarget === 'function') {
    var oTaunt = window.ironGuardTauntTarget;
    window.ironGuardTauntTarget = function (m) {
      var r = oTaunt.apply(this, arguments);
      if (r || !active) return r;
      try {
        var p = P(), c = [];
        if (!p.dead && p.hp > 0 && (art(p) === 'w_fate' || art(p) === 'n_heine')) c.push(p);
        aliveAllies().forEach(function (a) { var x = art(a); if (x === 'w_fate' || x === 'n_heine') c.push(a); });
        if (c.length) return c[Math.floor(Math.random() * c.length)];
      } catch (e) {}
      return r;
    };
  }

  
  var outDepth = 0, CTX = null;
  var mobSnap = function () { var ms = MS(); return ((ms && ms.mobs) || []).filter(function (m) { return m && !m._dead && m.curHp > 0; }).map(function (m) { return [m, m.curHp]; }); };
  var reap = function () {
    var ms = MS(); if (!ms || typeof killMob !== 'function') return;
    ms.mobs.filter(function (m) { return m && m.curHp <= 0 && !m._dead; }).map(function (m) { return m.uid; }).forEach(function (uid) {
      var i = ms.mobs.findIndex(function (m) { return m && m.uid === uid && m.curHp <= 0 && !m._dead; });
      if (i !== -1) { try { killMob(i); } catch (e) {} }
    });
  };
  var hurtMob = function (m, v, owner) { if (!(v > 0) || !m || m._dead) return; var amount=Math.floor(v);if(window.AFK_CARD_COMBAT)amount=window.AFK_CARD_COMBAT.damage(owner||window.AFK_CARD_COMBAT.currentActor(),m,amount,{kind:'true'});m.curHp -= amount;   m.justHit = 'magic'; try { if (typeof mobWake === 'function') mobWake(m); } catch (e) {} };
  var quiet = function (fn) { outDepth++; try { fn(); } catch (e) {} finally { outDepth--; } };
  
  var fast = function (p, t) {
    var a = art(p);
    if (a === 'k_doom') return { t: 10, mult: (p && p.afkDoomWield && p.eq && p.eq.wpn) ? 5 : 10, show: 1 };   
    if (a === 'n_heine' && isFaf(t || (typeof getTarget === 'function' ? getTarget() : null))) return { t: 10, mult: 10, show: 1 };
    if (a === 'i_sorc') return { t: 5, mult: 1, show: 5, min: true };
    return null;
  };
  var wpnMax = function (p) { var e = p.eq && p.eq.wpn, d = e && DB.items[e.id]; if (!d) return 2; return Math.max(Number(d.dmgS) || 0, Number(d.dmgL) || 0) + (Number(e.en) || 0); };
  var lastLeech = -1e9;
  
  
  
  
  var mirrorOn = function () { try { return !!(W.__afkDreamHell && W.__afkDreamHell.on()); } catch (e) { return false; } };   
  var DOMAIN = W.__afkArtDomain = {
    arms: 0.15, fate: 0.10, ein: 0.25, shilenDream: 0.15, shilenMinion: 0.15, athMag: 0.30, athMp: 0.5, life: 0.25, sorcAura: 0.10,
    out: function (a, f, kind, m) {
      var v = 0;
      if (a === 'w_arms' && kind === 'atk') v += DOMAIN.arms;
      if (a === 'w_fate' && m && m.boss) v += DOMAIN.fate;
      if (a === 'm_shilen' && mirrorOn()) v += DOMAIN.shilenDream;
      if (a === 'm_atheist' && kind === 'mag') v += DOMAIN.athMag;
      return v * f;
    },
    minion: function (g, owner) { var f = F(owner); return (g === 'e_einhasad' ? DOMAIN.ein : g === 'm_shilen' ? DOMAIN.shilenMinion + (mirrorOn() ? DOMAIN.shilenDream : 0) : 0) * f; }
  };
  
  (function () {
    var o = W.__afkAoeCdFree;
    W.__afkAoeCdFree = function (sk, x) { try { if (o && o(sk, x)) return true; } catch (e) {} return !!(x && x === P() && art(x) === 'm_atheist'); };
  })();
  var afterOut = function (actor, kind, snap, ent) {
    var a = art(actor), f = F(actor), normal = kind === 'atk', p = P();
    var hits = [], total = 0, prim = null, pl = 0;
    snap.forEach(function (x) { var lost = x[1] - Math.max(0, x[0].curHp); if (lost > 0) { hits.push([x[0], lost]); if (lost > pl) { pl = lost; prim = x[0]; } } });
    if (!hits.length) return;
    var fs = normal ? fast(actor, prim) : null, braved = false, primTotal = 0;
    if (normal && a === 'r_sword' && actor.buffs && actor.buffs.sk_royal_bravewill > 0 && Math.random() < 0.375 * f) braved = true;
    var pen = artPen(actor);
    hits.forEach(function (h) {
      var m = h[0], lost = h[1], mult = 1, extra = 0, mArt = 1;
      if (normal && actor.cls === 'knight') mult *= 2;   
      mArt = mult;
      if (kind === 'sum') {
        var g = minionArtOf(actor);
        if (g) { mult *= 1 + DOMAIN.minion(g, actor); extra += minionBonusOf(actor); if (g === 'e_einhasad' && ent && (ent.skId === 'sk_elf_summon' || ent.skId === 'sk_elf_summon2')) mult *= 1 + W.__afkArtTune.god * F(actor); if (ent && ent._afkFuse) mult *= W.__afkArtTune.fuse * Math.max(1, ent._afkFuse) / 20; if (ent && ent._afkFuseE) mult *= Math.max(1, ent._afkFuseE); }   
      } else if (a || bx2(actor)) {
        if (a === 'k_doom') mult *= 1 + W.__afkArtTune.kdoom * f;
        if (a === 'k_dark') { mult *= 1 + W.__afkArtTune.kdark * f; if (isDragon(m)) mult *= 1 + 0.5 * f; }
        if (a === 'i_sorc') mult *= 1 + W.__afkArtTune.sorc * f;
        if (a === 'i_life') mult *= 1 + W.__afkArtTune.life * f;
        if (a === 'd_magic') mult *= 1 + W.__afkArtTune.dmag * f;
        if (a === 'w_arms' || a === 'w_fate') mult *= 1 + (a === 'w_arms' ? (W.__afkArtTune.arms != null ? W.__afkArtTune.arms : 2.5) : W.__afkArtTune.knight) * f;   
        mult *= 1 + DOMAIN.out(a, f, kind, m);   
        if (a === 'n_heine' && inHeine()) mult *= (1 + f) * (normal ? 1 + f : 1);
        if (bfaf(actor)) {   
          mult *= 1 + 0.5 * f;
          if (ragey(actor)) mult *= 1 + 0.2 * f;
          if (normal && axeOf(actor)) mult *= 1 + W.__afkArtTune.fafAxe * f;
        }
        if (normal) {
          if (fs && fs.mult > 1) mult *= 1 + (fs.mult - 1) * f;
          if (a === 'd_time') mult *= 1 + W.__afkArtTune.dtime * f;
          if (a === 'e_ruler') mult *= 1 + W.__afkArtTune.ruler * f;
          if (a === 'e_einhasad') mult *= 1 + W.__afkArtTune.ein * f;
          if (a === 'n_heine' && isFaf(m)) mult *= 1 + 5 * f;
          if (braved && m === prim) mult *= 1.5;
        }
        if (a === 'd_magic' && kind === 'mag') extra += Math.floor(((Number(actor.d.wis) || 0) + (Number(actor.d.int) || 0)) * 1.5 * f * (isAllyObj(actor) ? 0.5 : 1));
      }
      if (pen > 0 && a && kind !== 'sum' && mult > mArt) { var part = mult / mArt; mult = mArt * Math.max(1, part * (1 - pen)); }   
      if (normal && (m._afkWound || 0) > tk()) mult *= 1.2;   
      var plus = Math.floor(lost * (mult - 1) + extra);
      if (plus > 0) { hurtMob(m, plus, actor)  ; total += plus; }
      if (m === prim) primTotal = lost + Math.max(0, plus);
      total += lost;
    });
    if (normal && fs && actor !== p) actor._afkFastAt = tk();
    if (normal && prim) {
      if (a === 'w_arms') { prim._afkWound = tk() + 50; if (Math.random() * 100 < 80 * f) dragonStrike(actor); }
      if (a === 'k_doom' && !prim._dead) {
        var s = st(actor), per = s.desp ? 500 : (s.fate ? 200 : 100);
        if (isDragon(prim)) per *= 10;
        if (dreamOn()) per *= 2;
        var el = Math.floor(per * 4 * (fs ? fs.mult : 1) * f); hurtMob(prim, el, actor)  ; total += el;
      }
      var k = kings();
      if (k > 0) { var kv = wpnMax(actor) * k * 5; hurtMob(prim, kv, actor)  ; }   
      if (a && actor.cls === 'royal' && prim.curHp > 0 && !prim._dead) hurtMob(prim, pl, actor)  ;   
      if (a === 'n_heine' && inHeine() && prim.curHp > 0 && Math.random() < 0.5 * f) { prim.curHp = 0; log(tag('\u6d77\u97f3\u5b88\u671b\u8005', '#38bdf8') + nm(actor) + '\u559a\u4f86\u6d77\u97f3\u7684\u6f6e\u8072\uff0c' + (prim.n || '\u6575\u4eba') + ' \u88ab\u4e00\u64ca\u541e\u6c92\u3002'); }
      if (bfaf(actor) && normal) {   
        heal(actor, total * (bx2(actor) ? 0.10 : 0.05) * f);   
        if (bx2(actor) && prim && pl > 0) { try { (mapState.mobs || []).forEach(function (m2) { if (m2 && m2 !== prim && !m2._dead && m2.curHp > 0 && !m2._isAlly && !m2._allyName) hurtMob(m2, pl * 0.1, actor); }); } catch (e) {} }   
      }
      if (a === 'r_sword') heal(actor, total * 0.3 * f);
      { var T2 = W.__afkArtTune, lv = (a === 'd_time' && normal) ? T2.timeLeech : (a === 'w_arms' && normal) || a === 'd_magic' ? T2.leech : (a === 'i_sorc' || a === 'i_life') ? (T2.illuLeech != null ? T2.illuLeech : T2.leech) : 0; if (lv > 0) heal(actor, total * lv * f); }   
      if (a === 'k_doom') heal(actor, total * f);
      if (a === 'n_heine' && isFaf(prim) && tk() - lastLeech >= 50) {
        lastLeech = tk(); var hv = total * 0.3 * f;
        heal(p, hv); aliveAllies().forEach(function (x) { heal(x, hv); });
      }
      if (braved && actor === p && typeof procFreeMagicSkill === 'function' && prim.curHp > 0) {
        quiet(function () { var pv = window.__afkSpellMult; window.__afkSpellMult = 2; try { procFreeMagicSkill(prim, 'sk_vampire', 0, false, null); } finally { window.__afkSpellMult = pv; } });
      }
      if (a === 'r_rally') rallyMinions();
    }
    reap();
  };
  
  var dragonStrike = function (actor) {
    var ms = MS(); if (!ms) return;
    var str = Math.max(1, Math.floor((actor.d && actor.d.str) || 1)), r3 = function () { return 1 + Math.floor(Math.random() * str); };
    log(tag('\u9f8d\u7684\u4e00\u64ca', '#fca5a5') + nm(actor) + '\u528d\u4e2d\u7684\u9f8d\u9b42\u5486\u54ee\u800c\u51fa\uff0c\u885d\u64ca\u8cab\u7a7f\u4e86\u6240\u6709\u6575\u4eba\u3002');
    ms.mobs.forEach(function (m) { if (m && m.curHp > 0 && !m._dead) hurtMob(m, (r3() + r3() + r3() + 30) * (1 + F(actor)) * (typeof fragileMult === 'function' ? fragileMult(m) : 1), actor)  ; });   
  };
  var rallyMinions = function () {
    var p = P(), t = (typeof getTarget === 'function') ? getTarget() : null; if (!t || t.curHp <= 0) return;
    try {
      (p.summonsV2 || []).forEach(function (s) {
        if (!s || s._downed || t.curHp <= 0) return;
        if (s.skId === 'sk_elf_summon' || s.skId === 'sk_elf_summon2') window.spiritAttackOnce(s, t);
        else window.summonV2AttackOnce(s, _sumDeriveAny(s), t);
      });
      (typeof petsOutList === 'function' ? petsOutList() : []).forEach(function (x) { if (x && !x._downed && x.hp > 0 && t.curHp > 0) window.petAttackOnce(x, petDerive(x), t); });
    } catch (e) {}
  };
  var wrapOut = function (name, kind, actorOf) {
    var o = window[name]; if (typeof o !== 'function') return;
    window[name] = function () {
      if (outDepth > 0 || !active) return o.apply(this, arguments);
      var actor = actorOf.apply(null, arguments); if (!actor) return o.apply(this, arguments);
      if (kind !== 'sum' && !art(actor) && !(kind === 'atk' && kings() > 0) && !(kind === 'atk' && anyArt('w_arms')) && !(kind === 'atk' && actor.cls === 'knight')) return o.apply(this, arguments);
      if (kind === 'sum' && !minionArtOf(actor)) return o.apply(this, arguments);
      var snap = mobSnap(), r, prev = CTX; outDepth++; CTX = { actor: actor, kind: kind };
      try { r = o.apply(this, arguments); }
      finally { outDepth--; CTX = prev; try { afterOut(actor, kind, snap, arguments[0]); } catch (e) {} }
      return r;
    };
  };
  var me = function () { return P(); };
  
  var doomMsgAt = 0;
  var doomNote = function (ally) {
    var now = Date.now(); if (now - doomMsgAt < 5000) return; doomMsgAt = now;
    try { logSys('<span class="text-amber-300">' + nm(ally) + ' \u7684\u6280\u85dd\u300c\u7d55\u671b\u5c60\u9f8d\u8005\u300d\u5728\u6697\u5922\u661f\u8ff4\u6230\u9b25 5 \u5206\u9418\u5f8c\u547d\u904b\u65b7\u7d55\uff0c\u96e2\u958b\u6697\u5922\u661f\u8ff4\u524d\u7121\u6cd5\u5fa9\u6d3b\uff08\u4e0d\u6d88\u8017\u5fa9\u6d3b\u5377\u8ef8\uff0f\u8fd4\u751f\u8853\uff09\u3002</span>'); } catch (e) {}
  };
  if (typeof window.reviveMercenary === 'function') {
    var oRevM = window.reviveMercenary;
    window.reviveMercenary = function (slotN) {
      var p = P(), a = p && (p.allies || []).find(function (x) { return x && String(x._slot) === String(slotN); });
      if (a && a._downed && doomDead(a)) { doomNote(a); return; }
      return oRevM.apply(this, arguments);
    };
  }
  if (typeof window.tryAutoReviveMercScroll === 'function') {
    var oAutoRev = window.tryAutoReviveMercScroll;
    window.tryAutoReviveMercScroll = function (ally) { if (ally && ally._downed && doomDead(ally)) return false; return oAutoRev.apply(this, arguments); };
  }
  
  var oPA = window.playerAttack;
  window.playerAttack = function () { var p = P(); if (p && doomDead(p)) return;     return oPA.apply(this, arguments); };
  var oAA = window.allyAttackOnce;
  window.allyAttackOnce = function (ally) { if (ally && doomDead(ally)) return; return oAA.apply(this, arguments); };
  wrapOut('playerAttack', 'atk', me);
  wrapOut('dualWieldOffhandAttack', 'atk', me);
  wrapOut('allyAttackOnce', 'atk', function (a) { return a; });
  wrapOut('procFreeMagicSkill', 'mag', me);
  wrapOut('allyCastMagic', 'mag', function (a) { return a; });
  var sumOwner = function (owner) { var p = P(); if (!owner || owner === p) return p; return (p && (p.allies || []).indexOf(owner) >= 0) ? owner : null; };
  wrapOut('summonV2AttackOnce', 'sum', function (s, d, t, owner) { return sumOwner(owner); });
  
  wrapOut('spiritAttackOnce', 'sum', function (s, t, owner) { return sumOwner(owner); });
  
  if (typeof window._mercSummonAttachEntity === 'function') {
    var oMSA = window._mercSummonAttachEntity;
    window._mercSummonAttachEntity = function (sm, owner) {
      var r = oMSA.apply(this, arguments);
      try { if (r && owner && art(owner) === 'e_einhasad' && (r.skId === 'sk_elf_summon' || r.skId === 'sk_elf_summon2') && r.mhp > 0) { var k = 1 + 4 * F(owner); r.mhp = Math.round(r.mhp * k); r.hp = Math.round((r.hp || 0) * k); r._afkGod = 1; } } catch (e) {}
      return r;
    };
  }
  wrapOut('spiritAttackOnce', 'sum', function (s, t, owner) { return (!owner || owner === P()) ? P() : null; });
  wrapOut('petAttackOnce', 'sum', me);

  
  var freeCost = function (p, a, skId, self, args) {
    var sk = DB.skills[skId] || {}, hp0 = p.hp, mp0 = p.mp, dc = a === 'd_time' && sk.darkCrit, r;
    try { r = oCast.apply(self, args); }
    finally {
      try {   
        if (dc && !p.dead) { if (p.hp < hp0) p.hp += Math.floor((hp0 - p.hp) / 2); if (p.mp < mp0) p.mp += Math.floor((mp0 - p.mp) / 2); }
        if (a === 'd_magic' && sk.reqD && p.mp < mp0) p.mp += Math.floor((mp0 - p.mp) / 2);
      } catch (e) {}
    }
    return r;
  };
  if (typeof window.allyDarkCrit === 'function') {   
    var oADC = window.allyDarkCrit;
    window.allyDarkCrit = function (ally) { var mp0 = ally && ally.mp, r = oADC.apply(this, arguments); try { if (ally && art(ally) === 'd_time' && ally.mp < mp0) ally.mp += Math.floor((mp0 - ally.mp) / 2); } catch (e) {} return r; };
  }
  
  if (typeof window.castSkill === 'function') {
    var oCast = window.castSkill;
    window.castSkill = function (skId) {
      var p = P(), a = art(p);
      if (p && outDepth > 0 && (a === 'd_time' || a === 'd_magic')) return freeCost(p, a, skId, this, arguments);   
      if (!p || !a || outDepth > 0) return oCast.apply(this, arguments);
      var sk = DB.skills[skId] || {}, snap = mobSnap(), r;
      outDepth++; CTX = { actor: p, kind: 'mag' };
      try { r = freeCost(p, a, skId, this, arguments); }
      finally {
        outDepth--; CTX = null;
        try {
          afterOut(p, 'mag', snap);
          if (a === 'd_magic' && sk.type === 'atk' && sk.dmgType === 'magic' && typeof procFreeMagicSkill === 'function') {
            var t = (typeof getTarget === 'function') ? getTarget() : null;
            if (t && t.curHp > 0) { var s2 = mobSnap(); quiet(function () { procFreeMagicSkill(t, skId, 0, false, null); }); afterOut(p, 'mag', s2); }
          }
        } catch (e) {}
      }
      return r;
    };
  }

  
  if (typeof window.playerAttackIntervalTicks === 'function') {
    var oIv = window.playerAttackIntervalTicks;
    window.playerAttackIntervalTicks = function (inc) {
      var r = oIv.apply(this, arguments);
      try { var fs = fast(P()); if (fs) { if (inc === false) return fs.show; return fs.min ? Math.min(r, fs.t) : fs.t; } } catch (e) {}
      return r;
    };
  }
  
  if (typeof window.mobHardSkin === 'function') {
    var oHS = window.mobHardSkin;
    window.mobHardSkin = function (m) { if (CTX && art(CTX.actor) === 'w_arms') return 0; return oHS.apply(this, arguments); };
  }
  if (typeof window.getPhysicalDmg === 'function') {
    var oPD = window.getPhysicalDmg;
    window.getPhysicalDmg = function (dice, target) {
      var res = oPD.apply(this, arguments);
      try { if (CTX && art(CTX.actor) === 'w_arms' && res && res.heavy && res.dmg > 0 && !(target && target.hardSkin > 0)) res.dmg = Math.floor(res.dmg * (1 + F(CTX.actor))); } catch (e) {}
      return res;
    };
  }
  
  if (typeof window.equipItem === 'function') {
    var oEq = window.equipItem;
    window.equipItem = function (item) {
      try { var d = item && DB.items[item.id]; if (d && d.type === 'wpn' && art(P()) === 'k_doom' && !P().afkDoomWield) { logSys('<span class="text-amber-300">\u7d55\u671b\u5c60\u9f8d\u8005\u7684\u96d9\u624b\u5df2\u4e0d\u518d\u63e1\u528d\u3002</span>'); return; } } catch (e) {}
      return oEq.apply(this, arguments);
    };
  }
  var stripWeapons = function (p) { try { if (typeof unequipItem !== 'function' || !p.eq) return; if (p.eq.offwpn) unequipItem('offwpn'); if (p.eq.wpn) unequipItem('wpn'); } catch (e) {} };

  
  if (typeof window._sumCountFor === 'function') {
    var oCnt = window._sumCountFor;
    window._sumCountFor = function (name, owner) { var c = oCnt.apply(this, arguments); try { if (c > 0 && art(owner || P()) === 'm_shilen') return 20; } catch (e) {} return c; };
  }
  if (typeof window.summonV2CastFor === 'function') {
    var oSC = window.summonV2CastFor;
    window.summonV2CastFor = function (skId) {
      var r = oSC.apply(this, arguments);
      try {
        var p = P(), a = art(p), L = p.summonsV2 || [];
        if (r && a === 'm_shilen' && skId === 'sk_summon' && L.length >= 20) {
          var hp = 0; L.forEach(function (s) { hp += s.mhp || s.hp || 0; });
          var one = Object.assign({}, L[0], { hp: hp, mhp: hp, _afkFuse: L.length, _atkCd: 5 });
          p.summonsV2 = [one];
          log(tag('\u878d\u5408\u9b54\u7378', '#c084fc') + L.length + ' \u96bb' + (one.form || '\u53ec\u559a\u7269') + '\u7684\u8840\u8089\u4ea4\u7e8f\uff0c\u5316\u70ba\u4e00\u982d\u878d\u5408\u9b54\u7378\u3002');
          try { if (typeof renderSummonPanel === 'function') renderSummonPanel(true); } catch (e) {}
        }
        if (r && a === 'e_einhasad' && (skId === 'sk_elf_summon' || skId === 'sk_elf_summon2')) {
          L.forEach(function (s) { s.hp = (s.hp || 0) * 5; s.mhp = (s.mhp || 0) * 5; s._afkGod = 1; });
          log(tag('\u5143\u7d20\u795e', '#fde047') + '\u6bb7\u6d77\u85a9\u7684\u5149\u8292\u843d\u4e0b\uff0c\u7cbe\u9748\u5347\u683c\u70ba\u5143\u7d20\u795e\u3002');
          
          if (L.length > 1 && W.__afkSummonCloth && W.__afkSummonCloth.extraSpirit(p) > 0) {
            var ehp = 0; L.forEach(function (s) { ehp += s.mhp || s.hp || 0; });
            var god = Object.assign({}, L[0], { hp: ehp, mhp: ehp, _afkFuseE: L.length, _afkGod: 1 });
            p.summonsV2 = [god];
            log(tag('\u878d\u5408\u5143\u7d20\u795e', '#fde047') + L.length + ' \u96bb\u5143\u7d20\u795e\u7684\u5149\u4ea4\u878d\u5728\u4e00\u8d77\uff0c\u5316\u70ba\u4e00\u5c0a\u878d\u5408\u5143\u7d20\u795e\u3002');
            try { if (typeof renderSummonPanel === 'function') renderSummonPanel(true); } catch (e) {}
          }
        }
      } catch (e) {}
      return r;
    };
  }

  
  var derDepth = 0;
  ['_sumDeriveAny', '_sumDerive', 'petDerive'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function () {
      if (derDepth > 0) return o.apply(this, arguments);   
      var r; derDepth++; try { r = o.apply(this, arguments); } finally { derDepth--; }
      try {
        var own = fn === 'petDerive' ? P() : (sumOwner(arguments[1]) || P());
        if (r && typeof r === 'object' && minionArtOf(own)) { var b = minionBonusOf(own); r = Object.assign({}, r, { hit: (Number(r.hit) || 0) + b, mr: (Number(r.mr) || 0) + b }); }
      } catch (e) {}
      return r;
    };
  });
  
  var REGEN_ARTS = { w_fate: 1, n_heine: 1, k_doom: 1, i_life: 1 }, REGEN_MAS = ['k_tough', 'k_dragonblood'];
  var allyRegenTwice = function (a) {
    if (!a || a._downed || (a.curHp || 0) <= 0 || (a.curHp || 0) >= (a.mhp || 0)) return;
    var ok = REGEN_ARTS[art(a)] || REGEN_MAS.some(function (m) { return typeof _afkM === 'function' ? _afkM(a, m) : a.mastery === m; });
    if (!ok) return;
    var iv = (a.buffs && (a.buffs.sk_heal_energy_storm || 0) > 0) ? 30 : (art(a) === 'w_fate' ? 40 : 160);
    if (tk() % iv !== 0) return;
    var mx = (a.d && a.d.hpRegenMax) || 0, v = Math.max(1, (mx > 0 ? 1 + Math.floor(Math.random() * mx) : 0) + ((a.d && a.d.hpR) || 0));
    heal(a, v * healMult(a, true));
  };

  
  var ELE_ORDER = [0, 1, 2, 3];
  var castAttr5 = function (actor, mult, eles) {
    var ms = MS(); if (!ms) return;
    if (actor === P() && !recompAlly()) {
      quiet(function () {
        var pv = window.__afkSpellMult; window.__afkSpellMult = 1.5 * mult;
        try {
          eles.forEach(function (ei) { for (var k = 0; k < 3; k++) ATTR5[ei].forEach(function (skId) {
            var sk = DB.skills[skId]; if (!sk) return;
            var alive = ms.mobs.filter(function (m) { return m && m.curHp > 0 && !m._dead; }); if (!alive.length) return;
            if (sk.target === 'all') procFreeMagicSkill(alive[0], skId, 0, false, null);
            else alive.forEach(function (m) { procFreeMagicSkill(m, skId, 0, true, null); });
          }); });
        } finally { window.__afkSpellMult = pv; }
      });
    } else {
      var d = actor.d || {}, base = ((Number(d.int) || 0) + (Number(d.wis) || 0) + (Number(d.magicDmg) || 0)) * 8 * 1.5 * mult * 0.8 * F(actor) * classK(actor.cls);    
      ms.mobs.forEach(function (m) { if (m && m.curHp > 0 && !m._dead) hurtMob(m, base * 3 * eles.length * (typeof mrMult === 'function' ? mrMult(m.mr || 0) : 1), actor)  ; });
    }
    reap();
  };

  
  var actorTick = function (p, isLeader) {
    var a = art(p); if (!a && !bx2(p)) return;
    var s = st(p), t = tk();
    
    if (a === 'k_doom') {
      if (dreamOn()) { if (s.dreamAt == null) s.dreamAt = t; } else s.dreamAt = null;
      if (doomDead(p)) {
        if (isLeader) { if (p.hp > 1) p.hp = 1; }
        else { p.curHp = 0; p._downed = true; p._reviveCd = Math.max(p._reviveCd || 0, 150); }
        if (!s.doomLog) { s.doomLog = 1; log(tag('\u7d55\u671b\u5c60\u9f8d\u8005', '#f87171') + nm(p) + '\u7684\u547d\u904b\u5728\u6b64\u65b7\u7d55\u2026\u2026\uff08\u96e2\u958b\u6697\u5922\u661f\u8ff4\u65b9\u80fd\u5fa9\u539f\uff09', 'enemy'); }
      } else s.doomLog = 0;
      if (isLeader && !p.afkDoomWield && p.eq && (p.eq.wpn || p.eq.offwpn) && !S().ff) stripWeapons(p);
    }
    if (!isLeader && (p._downed || (p.curHp || 0) <= 0)) {
      if ((p._reviveCd || 0) >= 149 && !doomDead(p) && trySaves(p, true)) { p._downed = false; p._reviveCd = 0; if (p.curHp <= 0) p.curHp = 1; }
      return;
    }
    if (isLeader && p.dead) return;
    
    trySaves(p, false);
    
    if (t % 10 === 0) { var sg = sigOf(p); if (sg !== s.sig) { var first = !s.sig; s.sig = sg; if (!first) refresh(p); } }
    
    if (a === 'k_dark' && t % 10 === 0 && inBattle()) setHp(p, Math.max(1, (hpOf(p) || 0) - 100));
    
    if (bfaf(p) && inBattle()) {
      if (s.furyB !== B.id) { s.furyB = B.id; s.furyAt = t; log(tag('\u8840\u6012\u72c2\u65a7', '#ef4444') + nm(p) + '\u9677\u5165\u738b\u7684\u72c2\u66b4\u2014\u2014\u50b7\u5bb3\u8207\u547d\u4e2d\u63d0\u5347\uff0c\u751f\u547d\u537b\u4e00\u9ede\u4e00\u9ede\u71d2\u76e1\u3002', 'enemy'); }
      else if (t - s.furyAt >= 100) { s.furyAt = t; setHp(p, Math.max(1, (hpOf(p) || 0) - Math.floor((p.mhp || 0) * (bx2(p) ? 0.3 : 0.2)))); }
    }
    
    if (a === 'm_atheist' && inBattle()) {
      if (athActive(p)) {
        if (s.athSince == null || s.athSince < B.start) s.athSince = Math.max(B.start, s.athOff);
        if (t % (isLeader ? 50 : 100) === 0) { s.athEle = ((s.athEle || 0) + 1) % 4; castAttr5(p, W.__afkArtTune.athAttr, [s.athEle]); }
        if (!s.athFired && t - s.athSince >= 600) {
          s.athFired = true;
          var ms = MS();
          (ms.mobs || []).forEach(function (m) { if (m && m.curHp > 0 && !m._dead) hurtMob(m, (m.hp || m.curHp) * (m._afkFinal ? 0.05 : 0.2), p)    ; });
          log(tag('\u80cc\u795e\u8005', '#e879f9') + nm(p) + '\u5426\u5b9a\u4e86\u8af8\u795e\u2014\u2014\u6575\u4eba\u5931\u53bb\u5169\u6210\u751f\u547d\uff08\u5e2d\u7433\u53ea\u6709\u534a\u6210\uff09\uff0c\u4ee3\u50f9\u662f\u4e4b\u5f8c 5 \u5206\u9418\u7684\u865b\u5f31\u3002');
          s.athOff = t + 3000; s.athSince = null; reap(); refresh(p);
        }
      }
    }
    
    if (a === 'd_magic' && !s.lowCast && inBattle() && (hpOf(p) || 0) < (p.mhp || 1) * 0.3) { s.lowCast = true; log(tag('\u9b54\u8840\u5492\u8005', '#818cf8') + nm(p) + '\u5728\u7015\u6b7b\u4e4b\u969b\uff0c\u5730\u6c34\u706b\u98a8\u56db\u9053\u5492\u6587\u540c\u6642\u8ff8\u767c\u3002'); castAttr5(p, 1, ELE_ORDER); }
    
    if (!isLeader) { var fs = fast(p); if (fs) { var gone = p._afkFastAt == null ? fs.t : t - p._afkFastAt, cdv = Math.max(1, fs.t - gone); p._atkCd = fs.min ? Math.min(Number(p._atkCd) || cdv, cdv) : cdv; } }   
  };
  var oTick = window.tick;
  window.tick = function () {
    var t0 = tk();
    try { return oTick.apply(this, arguments); }
    finally {
      if (tk() !== t0) {
        try {
          var p = P();
          if (p) {
            partyN = 1 + (GiranPartyView.combatAllies(p).length);
            active = !!(bfaf(p) || kings() > 0 || GiranPartyView.combatAllies(p).some(function (a) { return a && bfaf(a); }));
            GiranPartyView.combatAllies(p).forEach(allyRegenTwice);
            if (active) {
              battleTick();
              actorTick(p, true);
              GiranPartyView.combatAllies(p).forEach(function (a) { if (a) actorTick(a, false); });
              
              if (art(p) === 'm_shilen' && tk() % 30 === 0 && (p.summonsV2 || []).some(function (s) { return s && s._afkFuse && !s._downed; })) {
                var tg = (typeof getTarget === 'function') ? getTarget() : null;
                if (tg && tg.curHp > 0) quiet(function () { procFreeMagicSkill(tg, FUSE_SK[Math.floor(Math.random() * FUSE_SK.length)], 0, false, null); });
                reap();
              }
            }
          }
        } catch (e) {}
      }
    }
  };

  
  var NPC_ID = 'npc_orachilia';
  try {
    var town = DB.towns && DB.towns.town_gludio;
    if (town && Array.isArray(town.npcs) && !town.npcs.some(function (x) { return x.id === NPC_ID; })) {
      town.npcs.push({ id: NPC_ID, n: '\u5967\u62c9\u5947\u91cc\u4e9e', title: '\u8f49\u751f\u6280\u85dd', type: 'rebirtharts',
        d: '\u5149\u9f8d\u5967\u62c9\u5947\u91cc\u4e9e\u5316\u6210\u4eba\u5f62\u7684\u6a21\u6a23\u3002\u5979\u770b\u904e\u7121\u6578\u6b21\u8f2a\u8ff4\uff0c\u53ea\u70ba\u8d70\u904e\u51a5\u738b\u57df\u3001\u91cd\u65b0\u958b\u59cb\u7684\u4eba\u50b3\u6388\u5931\u843d\u7684\u6280\u85dd\u2014\u2014\u6bcf\u7a2e\u8077\u696d\u5169\u9580\uff0c\u53ea\u80fd\u64c7\u4e00\u4fee\u7fd2\u3002' });
    }
    if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[NPC_ID]) NPC_SPR_FIXED[NPC_ID] = '949';
  } catch (e) {}
  var css = function () {
    if (document.getElementById('afk-arts-css')) return;
    var s = document.createElement('style'); s.id = 'afk-arts-css';
    s.textContent = '#afk-arts-modal{position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:9000;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;padding:16px}' +
      '#afk-arts-modal .box{background:#1e1b2e;border:1px solid #7c3aed;border-radius:10px;max-width:640px;width:100%;max-height:calc((100dvh - var(--orig-bar-h,0px)) * .9);overflow:auto;padding:16px;color:#e9d5ff}' +
      '#afk-arts-modal h3{font-size:18px;font-weight:bold;color:#f0abfc;margin:0 0 8px}' +
      '#afk-arts-modal .card{border:1px solid #4c1d95;border-radius:8px;padding:10px;margin:10px 0;background:#2a2342}' +
      '#afk-arts-modal .card.on{border-color:#facc15;box-shadow:0 0 8px #a16207}' +
      '#afk-arts-modal .card b{color:#fde68a;font-size:15px}#afk-arts-modal .card p{font-size:13px;line-height:1.6;margin:6px 0}' +
      '#afk-arts-modal button{padding:6px 14px;border-radius:6px;background:#6d28d9;color:#fff;border:1px solid #a78bfa}' +
      '#afk-arts-modal button[disabled]{opacity:.5}#afk-arts-modal .note{font-size:12px;color:#c4b5fd}' +
      '.afk-arts-embed{color:#e2e8f0;font-size:14px;line-height:1.7}.afk-arts-embed p{margin:6px 0}' +
      '.afk-arts-embed .note{color:#cbd5e1;font-size:14px}' +
      '.afk-arts-embed .card{border:1px solid #334155;border-radius:8px;padding:10px 12px;margin:10px 0;background:rgba(15,23,42,.6)}' +
      '.afk-arts-embed .card.on{border-color:#facc15;box-shadow:0 0 8px rgba(161,98,7,.6)}' +
      '.afk-arts-embed .card b{color:#fde68a;font-size:15px}' +
      '.afk-arts-embed button{padding:6px 14px;border-radius:6px;background:#6d28d9;color:#fff;border:1px solid #a78bfa;font-size:14px;font-weight:bold}' +
      '.afk-arts-embed button[disabled]{opacity:.5}';
    document.head.appendChild(s);
  };
  var layer = null;
  var render = function () { renderInto(document.querySelector('#afk-arts-modal .box')); };
  var renderInto = function (box) {
    if (!box) return;
    var embedded = !!box.closest('.afk-arts-embed');
    var p = P(), h = embedded ? '' : '<h3>\u2728 \u5967\u62c9\u5947\u91cc\u4e9e\u30fb\u8f49\u751f\u6280\u85dd</h3>';
    if (!p || !(p.rebirth > 0)) h += '<p class="afk-lore">\u300c\u4f60\u7684\u9748\u9b42\u9084\u6c92\u8d70\u904e\u51a5\u738b\u57df\u3002\u7b49\u4f60\u5728\u8f2a\u8ff4\u4e2d\u91cd\u751f\uff0c\u518d\u4f86\u627e\u6211\u5427\u3002\u300d</p>';
    else {
      h += '<p class="afk-lore">\u300c\u8f2a\u8ff4\u6d17\u53bb\u4e86\u4f60\u7684\u7b49\u7d1a\uff0c\u537b\u6d17\u4e0d\u53bb\u523b\u5728\u9748\u9b42\u4e0a\u7684\u6280\u85dd\u3002\u9078\u5427\uff0c\u5b69\u5b50\u3002\u300d</p><p class="note">\u6bcf\u500b\u8077\u696d\u5169\u9580\u6280\u85dd\uff0c\u53ea\u80fd\u4fee\u7fd2\u5176\u4e2d\u4e00\u9580\uff08\u4e0d\u6536\u8cbb\uff0c\u53ef\u4ee5\u56de\u4f86\u6539\u9078\uff09\u3002\u540c\u4e00\u9580\u6280\u85dd\u5168\u968a\u6700\u591a 4 \u4eba\u751f\u6548\uff08\u4f60\u512a\u5148\uff0c\u518d\u4f9d\u50ad\u5175\u62db\u52df\u9806\u5e8f\uff09\uff0c\u7b2c 5 \u4eba\u8d77\u6c92\u6709\u6280\u85dd\u6548\u679c\u3002</p>';
      Object.keys(ARTS).forEach(function (id) {
        var A = ARTS[id]; if (A.cls !== p.cls) return;
        var on = p.rebirthArt === id;
        h += '<div class="card' + (on ? ' on' : '') + '"><b>' + A.n + (on ? '\uff08\u4fee\u7fd2\u4e2d\uff09' : '') + '</b>' + (ARTS_LORE[id] ? '<p class="afk-lore">' + ARTS_LORE[id] + '</p>' : '') + '<p>' + A.d + '</p>' +
          '<button type="button" data-art="' + id + '"' + (on ? ' disabled' : '') + '>' + (on ? '\u5df2\u4fee\u7fd2' : '\u4fee\u7fd2\u9019\u9580\u6280\u85dd') + '</button></div>';
      });
      var k = kings();
      h += '<p class="note">\u540c\u888d\u6230\u9663\uff1a\u76ee\u524d\u4e0a\u5834 ' + partyN + ' \u4eba\uff0c\u5168\u968a\u4e00\u822c\u653b\u64ca\u8ffd\u52a0 ' + k + ' \u6b21\uff08\u6bcf 4 \u4eba +1\uff0c16 \u4eba\uff1d5 \u6b21\uff09\u3002' + '\u540c\u4e00\u9580\u6280\u85dd 3 \u4eba\u8d77\u9019\u9580\u7684\u6280\u85dd\u50b7\u5bb3 \u221215%\u30014 \u4eba \u221235%' + (partyN >= 16 ? '\uff1b\u73fe\u5728 16 \u4eba\u4e0a\u5834\uff0c\u52a0\u500d\u70ba \u221230%\uff0f\u221270%\u3002' : '\uff0816 \u4eba\u4e0a\u5834\u6642\u52a0\u500d\uff09\u3002') + '</p>';
    }
    
    if (!embedded) h += '<div style="text-align:right"><button type="button" data-close="1">\u95dc\u9589</button></div>';
    box.innerHTML = h;
  };
  var learn = function (id) {
    var p = P(); if (!p || !(p.rebirth > 0) || !ARTS[id] || ARTS[id].cls !== p.cls) return { ok: false, msg: '\u7121\u6cd5\u4fee\u7fd2\u3002' };
    p.rebirthArt = id;
    if (id === 'k_doom' && !p.afkDoomWield) stripWeapons(p);
    try { calcStats(); } catch (e) {}
    try { logSys('<span class="text-fuchsia-300 font-bold">\u5967\u62c9\u5947\u91cc\u4e9e\u5c07\u300c' + ARTS[id].n + '\u300d\u523b\u9032\u4e86\u4f60\u7684\u9748\u9b42\u3002</span>'); } catch (e) {}
    try { if (typeof saveGame === 'function') saveGame(); if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    active = true;
    return { ok: true };
  };
  
  var embed = function (div) {
    if (!div) return; css();
    div.innerHTML = '<div id="afk-arts-embed" class="afk-arts-embed"><div class="box"></div></div>';
    var host = div.querySelector('#afk-arts-embed');
    host.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.close) { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); return; }
      if (b.dataset.art) { learn(b.dataset.art); renderInto(host.querySelector('.box')); }
      
    });
    renderInto(host.querySelector('.box'));
  };
  
  
  var ATTRS = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
  var maxOut = function (p) {
    p.base = p.base || {}; p.alloc = p.alloc || {}; p.panacea = p.panacea || {};
    ATTRS.forEach(function (k) { var other = (Number(p.alloc[k]) || 0) + (Number(p.panacea[k]) || 0); p.base[k] = Math.max(0, 200 - other); });
  };
  var keepOf = function (p) {   
    var lv = p.lv, k = { hp: 0, mp: 0 };
    p.rebirthHpKeep = 0; p.rebirthMpKeep = 0;
    p.lv = 100; recomputeStats(); var h100 = p.mhp, m100 = p.mmp;
    p.lv = 1; recomputeStats(); k.hp = Math.max(0, Math.round(h100 - p.mhp)); k.mp = Math.max(0, Math.round(m100 - p.mmp));
    p.lv = lv; return k;
  };
  
  var devForms = function (p) {
    var A = window.AFK_CARD_ASCENSION; if (!A || !A.catalog) return;
    var s = p.cardAscension && typeof p.cardAscension === 'object' ? p.cardAscension : (p.cardAscension = { v: 1 });
    ['owned', 'failures', 'attempts', 'unlocked', 'sealed', 'bonus'].forEach(function (k) { if (!s[k] || typeof s[k] !== 'object') s[k] = {}; });
    Object.keys(A.catalog).forEach(function (t) { s.unlocked[t] = true; (A.catalog[t] || []).forEach(function (r) { s.owned[r.id] = true; delete s.sealed[r.id]; }); });
    try { var PC = window.AFK_POLY_CODEX; if (PC && PC.forms) { p.polyDex = p.polyDex || {}; PC.forms.forEach(function (f) { p.polyDex[f.n] = 3; }); } } catch (e) {}
  };
  var devDex = function (me) {
    try { var F = window.AFK_CARD_FORMS, ns = F && F.monsterNames ? F.monsterNames() : []; me.cardDex = me.cardDex || {}; ns.forEach(function (n) { if (!(Number(me.cardDex[n]) >= 10000)) me.cardDex[n] = 10000; }); me.cardDexV = 2; } catch (e) {}
  };
  var devGM = function (p) {
    p.inv = p.inv || [];
    ['99999', '99998'].forEach(function (id) { if (DB.items[id] && !p.inv.some(function (x) { return x && x.id === id; }) && !Object.keys(p.eq || {}).some(function (k) { return p.eq[k] && p.eq[k].id === id; })) p.inv.push({ id: id, uid: uid(), cnt: 1, en: 0 }); });
  };
  var devOne = function (p) {
    if (!(p.rebirth > 0)) { var k = keepOf(p); p.rebirth = 1; p.rebirthHpKeep = k.hp; p.rebirthMpKeep = k.mp; }
    maxOut(p); p.lv = 150; p.exp = 0; p.devResist = 100;
    devForms(p); devGM(p);
    recomputeStats(); p.hp = p.mhp; p.mp = p.mmp;
  };
  window.afkDevRebirthAll = function () {
    
    try { if (!(window.__afkAcAdminOk && window.__afkAcAdminOk())) { if (window.__afkAcNoteTamper) window.__afkAcNoteTamper('devRebirth', ''); return { ok: false, msg: '\u70b8\u96de\u52c7\u8005' }; } } catch (e) { return { ok: false, msg: '\u70b8\u96de\u52c7\u8005' }; }
    var me = P(); if (!me) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002' };
    var done = [], max = (typeof SAVE_SLOT_MAX !== 'undefined') ? SAVE_SLOT_MAX : 16;
    for (var n = 1; n <= max; n++) {
      if (String(n) === String(currentSlot)) continue;
      var key = 'lineage_idle_save_' + n, raw = _lzGet(key); if (!raw) continue;
      var u = _saveUnwrap(raw); if (!u || !u.payload) continue;
      var data; try { data = JSON.parse(u.payload); } catch (e) { continue; }
      var p = data && data.p; if (!p || !p.cls) continue;
      p.cardDex = me.cardDex; p.equipDex = me.equipDex; p.miscDex = me.miscDex;
      var save = player; player = p; _recomputingAlly = true;
      try { devOne(p); } catch (e) { console.warn('[AFK-arts] \u8f49\u751f\u5931\u6557 slot ' + n, e); }
      finally { _recomputingAlly = false; player = save; delete p.cardDex; delete p.equipDex; delete p.miscDex; delete p.relicDex; }
      _lzSet(key, _saveWrap(JSON.stringify(data)));
      done.push(n + ':' + (p.name || p.cls));
    }
    devDex(me); devOne(me); try { calcStats(); me.hp = me.mhp; me.mp = me.mmp; updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    done.push(currentSlot + ':' + (me.name || me.cls));
    try { logSys('<span class="text-fuchsia-300 font-bold">\ud83e\uddea \u6e2c\u8a66\uff1a' + done.length + ' \u500b\u89d2\u8272\u5df2\u8f49\u751f\u3001Lv150\u3001\u516d\u9805\u5c6c\u6027 200\u3001\u4e94\u5c6c\u6027\u6297\u6027 +100\u3001\u5168\u8b8a\u8eab\u958b\u555f\uff0c\u4e26\u53d6\u5f97 GM \u5c08\u5c6c\u88dd\u5099\u3002</span>'); } catch (e) {}
    return { ok: true, slots: done };
  };

  var doClose = function () { layer = null; var m = document.getElementById('afk-arts-modal'); if (m) m.style.display = 'none'; };
  var open = function () {
    css();
    var m = document.getElementById('afk-arts-modal');
    if (!m) {
      m = document.createElement('div'); m.id = 'afk-arts-modal'; m.innerHTML = '<div class="box"></div>'; document.body.appendChild(m);
      m.addEventListener('click', function (ev) {
        var b = ev.target.closest('button'); if (ev.target === m || (b && b.dataset.close)) { if (layer && window.AFK_UI) AFK_UI.closeLayer(layer); else doClose(); return; }
        if (b && b.dataset.art) { learn(b.dataset.art); render(); }
      });
    }
    m.style.display = 'flex'; render();
    layer = (window.AFK_UI && AFK_UI.openLayer) ? AFK_UI.openLayer(doClose) : null;
  };
  if (typeof window.interactNPC === 'function') {
    var oNpc = window.interactNPC;
    window.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      if (npcId === NPC_ID) { try { embed(document.getElementById('interaction-content')); } catch (e) {} try { if (window.__afkRebirthFixMount) window.__afkRebirthFixMount(document.getElementById('interaction-content')); } catch (e) {} }
      return r;
    };
  }

  window.__afkArts = { artPen: artPen, ARTS: ARTS, LORE: ARTS_LORE, art: art, learn: learn, open: open, st: st, kings: kings, trySaves: trySaves, healMult: healMult, takenMult: takenMult, finalDR: finalDR,
    battle: function () { return B; }, partyN: function () { return partyN; }, _setParty: function (n) { partyN = n; }, _setActive: function (v) { active = v; }, isActive: function () { return active; } };
  
  try { var ss = DB.skills.sk_shock_stun; if (ss && !ss._afk500) { ss.skillAddDmg = (ss.skillAddDmg || 0) + 500; ss._afk500 = true; } } catch (e) {}
  console.log('[AFK-arts] \u5df2\u555f\u7528\uff1a\u8f49\u751f\u6280\u85dd\uff08\u5967\u62c9\u5947\u91cc\u4e9e\uff09');
})();

}catch(e){try{console.error("[pack] afk-arts.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var __T = window.AFK_TOGGLES;
  if (__T && __T.register) __T.register({ id: 'knightshock', name: '\u8f49\u751f\u9a0e\u58eb\u885d\u64ca\u4e4b\u6688\u6253\u5168\u756b\u9762', desc: '\u8f49\u751f\u9a0e\u58eb\u7684\u885d\u64ca\u4e4b\u6688\u6253\u756b\u9762\u4e0a\u5168\u90e8\u7684\u602a\uff0c\u529b\u91cf\u52a0\u50b7\u5bb3\u3001\u654f\u6377\u52a0\u6688\u7729\u7387\uff0c\u982d\u76ee\u4e5f\u6703\u6688', group: '\u904a\u6232\u73a9\u6cd5' });
  if (__T && !__T.enabled('knightshock')) { console.log('[AFK] \u5916\u639b\u958b\u95dc\u300c\u8f49\u751f\u9a0e\u58eb\u885d\u64ca\u4e4b\u6688\u6253\u5168\u756b\u9762\u300d\u5df2\u95dc\u9589'); return; }
  var W = window, SK = 'sk_shock_stun';
  var MS = function () { return (typeof mapState !== 'undefined' && mapState) ? mapState : null; };
  var ok = function (p) { return !!(p && p.cls === 'knight' && p.rebirth > 0); };
  var stat = function (p, k) { return Math.max(0, Math.floor(Number(p && p.d && p.d[k]) || 0)); };
  var stunP = function (p) { var cap = 0.6; try { if (typeof W.__afkSkillUpStunCap === 'function') cap = W.__afkSkillUpStunCap(p); } catch (e) {} return Math.min(cap, 0.1 + stat(p, 'dex') * 0.005); };   
  var hitOff = function (p, wpn) { return Math.floor(stat(p, 'dex') / 10) + ((wpn && wpn.stunHitBonus && !wpn.isBow) ? Math.round(wpn.stunHitBonus / 5) : 0); };
  var C = function () { return W.AFK_CARD_COMBAT; };
  var hurt = function (actor, m, v) {
    v = Math.max(1, Math.floor(v));
    var c = C(); if (c) v = c.damage(actor, m, v, { kind: c.physicalKind ? c.physicalKind(actor) : 'phys' });
    m.curHp -= v; if (typeof mobWake === 'function') try { mobWake(m); } catch (e) {}
    return v;
  };
  var reap = function () {
    var ms = MS(); if (!ms || typeof killMob !== 'function') return;
    ms.mobs.filter(function (m) { return m && m.curHp <= 0 && !m._dead; }).map(function (m) { return m.uid; }).forEach(function (uid) {
      var i = ms.mobs.findIndex(function (m) { return m && m.uid === uid && m.curHp <= 0 && !m._dead; });
      if (i !== -1) { try { killMob(i); } catch (e) {} }
    });
  };
  var stun = function (m, p, wpn, chance) {
    if (!m || m._dead || !(m.curHp > 0) || !(Math.random() < chance)) return;
    var sk = DB.skills[SK]; if (typeof applyMobStatus === 'function') applyMobStatus(m, { kind: 'stun', pbase: sk.stun, dur: 6, hitOff: hitOff(p, wpn) }, sk.n);
  };
  var clog = function (h) { try { if (!(state && state.ff) && typeof logCombat === 'function') logCombat(h, 'skill'); } catch (e) {} };
  var nm = function (m) { try { return '<span class="' + getMobColor(m.lv) + '">' + m.n + '</span>'; } catch (e) { return m.n; } };

  
  var sweep = function (actor, main, wpn, strike) {
    var ms = MS(); if (!ms) return;
    var sk = DB.skills[SK], str = stat(actor, 'str'), p = stunP(actor), extraP = Math.max(0, p - (sk.stunChance || 0.1)), parts = [];
    if (main && main.curHp > 0 && !main._dead) {   
      if (str > 0) hurt(actor, main, str);
      if (main.curHp > 0) stun(main, actor, wpn, extraP / Math.max(0.0001, 1 - (sk.stunChance || 0.1)));
    }
    ms.mobs.slice().forEach(function (m) {
      if (!m || m === main || m._dead || !(m.curHp > 0)) return;
      var r = strike(m); if (!r || !r.hit) return;
      var v = hurt(actor, m, (r.dmg || 0) + (sk.skillAddDmg || 0) + str);
      parts.push(nm(m) + ' ' + v + (r.crit ? '(\u7206)' : ''));
      stun(m, actor, wpn, p);
    });
    if (parts.length) clog('<span style="font-weight:700;color:#7dd3fc">\u885d\u64ca\u4e4b\u6688</span>\u7684\u9707\u6ce2\u64f4\u6563\u5230\u5168\u756b\u9762\uff1a' + parts.join('\u3001') + '\u3002');
  };

  
  var single = function (main) {
    var ms = MS(); if (!ms || !main) return false;
    var alive = ms.mobs.filter(function (m) { return m && !m._dead && m.curHp > 0; });
    return alive.length === 1 && alive[0] === main && !(W.__afkMech1031 && !W.__afkMech1031.on());
  };
  var soloBonus = function (actor, main, hp0) {
    if (!main || main._dead || !(main.curHp > 0)) return;
    if (!(hp0 - main.curHp > 0)) return;   
    if (!main.st && typeof newMobStatus === 'function') main.st = newMobStatus();
    if (main.st) main.st.armorbreak = Math.max(main.st.armorbreak || 0, 50);
    if (typeof W.__afkAcDebuff === 'function') W.__afkAcDebuff(main, 'kshock', 50, 50);
    main._afkKsVuln = ((typeof state !== 'undefined' && state && state.ticks) || 0) + 50;
    clog('<span style="font-weight:700;color:#7dd3fc">\u885d\u64ca\u4e4b\u6688</span>\u96c6\u4e2d\u5728 ' + nm(main) + ' \u8eab\u4e0a\uff0c\u6495\u88c2\u4e86\u7260\u7684\u8b77\u7532\u3002');
  };

  if (typeof W.castSkill === 'function') {
    var oCast = W.castSkill;
    W.castSkill = function (skId) {
      if (skId !== SK || typeof player === 'undefined' || !ok(player)) return oCast.apply(this, arguments);
      var main = typeof getTarget === 'function' ? getTarget() : null, solo = single(main), hp0 = main ? main.curHp : 0;
      var r = oCast.apply(this, arguments);
      try {
        if (r && !player.dead) {
          var wi = player.eq && player.eq.wpn, wpn = wi ? DB.items[wi.id] : null;
          sweep(player, main, wpn, function (m) { var dice = wpn ? (m.s === 'L' ? wpn.dmgL : wpn.dmgS) : 2; return getPhysicalDmg(dice, m, wpn, null); });
          if (solo) soloBonus(player, main, hp0);
          reap();
        }
      } catch (e) { console.warn('[AFK-knight-shock]', e); }
      return r;
    };
  }
  if (typeof W.allyCastPhysicalSkill === 'function') {
    var oAlly = W.allyCastPhysicalSkill;
    W.allyCastPhysicalSkill = function (ally, sk) {
      if (!sk || sk !== DB.skills[SK] || !ok(ally)) return oAlly.apply(this, arguments);
      var main = typeof getTarget === 'function' ? getTarget() : null, solo = single(main), hp0 = main ? main.curHp : 0;
      var r = oAlly.apply(this, arguments);
      if (r) {
        var sv = player; player = ally;   
        try {
          var wi = ally.eq && ally.eq.wpn, wpn = wi ? DB.items[wi.id] : null;
          sweep(ally, main, wpn, function (m) { return allyStrikeRoll(ally, m, {}); });
          if (solo) soloBonus(ally, main, hp0);
        } catch (e) { console.warn('[AFK-knight-shock]', e); }
        finally { player = sv; }
        reap();   
      }
      return r;
    };
  }
  W.AFK_KNIGHT_SHOCK = { stunChance: stunP, single: single, soloBonus: soloBonus };
  console.log('[AFK-knight-shock] \u5df2\u555f\u7528\uff1a\u8f49\u751f\u9a0e\u58eb\u7684\u885d\u64ca\u4e4b\u6688\u6253\u5168\u756b\u9762\uff08\u529b\u91cf\u52a0\u50b7\u5bb3\u3001\u654f\u6377\u52a0\u6688\u7729\u7387\uff0c\u982d\u76ee\u4e5f\u6703\u6688\uff09');
})();

}catch(e){try{console.error("[pack] afk-knight-shock.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('uifix')) return;

  
  try {
    var st = document.createElement('style'); st.id = 'afk-uifix-css';
    st.textContent = 'img.card-silhouette[data-art-raster~="jpeg"]{filter:grayscale(1) brightness(.28) contrast(.9)!important;opacity:.7}'
      
      + '@media (max-width:640px){#creation-screen{padding-top:46px!important}}';
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}

  
  if (typeof window.loadGame === 'function') {
    var oLoad = window.loadGame, lastSlot = null;
    window.loadGame = function () {
      try {
        var cur = typeof currentSlot !== 'undefined' ? String(currentSlot) : null;
        if (lastSlot !== null && cur !== lastSlot) ['combat-log', 'sys-log'].forEach(function (id) { var el = document.getElementById(id); if (el) el.innerHTML = ''; });
        lastSlot = cur;
      } catch (e) {}
      return oLoad.apply(this, arguments);
    };
    try { loadGame = window.loadGame; } catch (e) {}
  }

  if (typeof window.onMapCategoryChange === 'function' && typeof window.regionMapList === 'function') {
    var oCat = window.onMapCategoryChange;
    window.onMapCategoryChange = function () {
      try {
        var cat = document.getElementById('map-category').value;
        var list = regionMapList(cat);
        var ok = function (m) { return !(typeof mapOptDisabled === 'function' && mapOptDisabled(m)); };
        var town = list.find(function (m) { return String(m.v).indexOf('town_') === 0 && ok(m); });
        if (town) {
          if (typeof populateMapSelect === 'function') populateMapSelect(cat);
          document.getElementById('map-select').value = town.v;
          changeMap();
          return;
        }
      } catch (e) {}
      return oCat.apply(this, arguments);
    };
  }

  console.log('[AFK-uifix] \u5df2\u555f\u7528\uff1a\u5207\u63db\u5730\u5340\u512a\u5148\u5230\u5b89\u5168\u5340');
})();

}catch(e){try{console.error("[pack] afk-uifix.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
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
