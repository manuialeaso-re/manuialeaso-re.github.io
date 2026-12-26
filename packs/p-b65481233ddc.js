 
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  var RD = W.__afkRuneData;
  if (!RD) return;
  var on = function () { return !T || T.enabled('runes'); };
  var S = function () { return typeof state !== 'undefined' ? state : {}; };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var KEY = {}; RD.list.forEach(function (r) { KEY[r.ch] = r; });
  var LINE_ARMOR = ['armor', 'helm', 'cloak', 'gloves', 'boots', 'shin', 'tshirt', 'shield'];
  var ARMOR = ['armor', 'shield', 'helm', 'cloak', 'gloves', 'boots', 'shin', 'tshirt'], ACC = ['ring1', 'ring2', 'ring3', 'ring4', 'ear1', 'ear2', 'amulet', 'belt'];
  var runeOf = function (id) { return id ? RD.byId[id] : null; };
  var matchSeq = function (ids, seq) {
    if (ids.length !== seq.length) return false;
    for (var i = 0; i < seq.length; i++) { var r = runeOf(ids[i]); if (!r) return false; if (seq[i] === '\u8077' ? r.cat !== 'class' : r.ch !== seq[i]) return false; }
    return true;
  };
  
  var wordsOn = function (socks, where) {
    var out = [], s = socks || [];
    out.st = [];   
    out.sd = [];   
    var lo = function (ids) { var m = 99; ids.forEach(function (id) { var r = runeOf(id); m = Math.min(m, r ? (Number(r.star) || 0) : 0); }); return m === 99 ? 0 : m; };
    var loD = function (ids) { var m = 99; ids.forEach(function (id) { var r = runeOf(id); m = Math.min(m, r && r.dim ? (Number(r.star) || 0) : 0); }); return m === 99 ? 0 : m; };
    if (where === 'weapon') {
      var used = {};
      if (s.length >= 3) RD.WORDS.forEach(function (w) { if (w.where === 'weapon' && w.seq.length === 3 && matchSeq(s.slice(0, 3), w.seq)) { out.push(w); out.st.push(lo(s.slice(0, 3))); out.sd.push(loD(s.slice(0, 3))); used[0] = used[1] = used[2] = true; } });
      [[0, 1], [1, 2]].forEach(function (pr) {
        if (used[pr[0]] && used[pr[1]]) return;
        RD.WORDS.forEach(function (w) { if (w.where === 'weapon' && w.seq.length === 2 && s.length > pr[1] && matchSeq([s[pr[0]], s[pr[1]]], w.seq)) { out.push(w); out.st.push(lo([s[pr[0]], s[pr[1]]])); out.sd.push(loD([s[pr[0]], s[pr[1]]])); } });
      });
    } else if (where === 'armor') {
      RD.WORDS.forEach(function (w) { if (w.where === 'armor' && s.length >= 2 && matchSeq([s[0], s[1]], w.seq)) { out.push(w); out.st.push(lo([s[0], s[1]])); out.sd.push(loD([s[0], s[1]])); } });
    }
    return out;
  };
  var wordsOf = function (it) {
    var d = it && DB.items[it.id], kd = W.__afkRunes && W.__afkRunes.kindOf ? W.__afkRunes.kindOf(d) : null;
    return kd === 'weapon' || kd === 'armor' ? wordsOn(it.sockets, kd) : [];
  };
  
  var cache = typeof WeakMap === 'function' ? new WeakMap() : null, ver = 0;
  var bump = function () { ver++; };
  var stateOf = function (a) {
    if (!a || !a.eq || !on()) return { n: {}, w: {}, wk: {}, cls: null, ss: {}, sm: {} };
    var t = S().ticks || 0, c = cache && cache.get(a);
    if (c && c.t === t && c.v === ver) return c;
    var n = {}, w = {}, cls = null, ss = {}, sm = {};
    var add = function (id) { var r = runeOf(id); if (!r) return; if (r.cat === 'class') { if (!cls) cls = r; return; } var k = r.nk || r.ch, lim = r.unique ? 1 : 2; if ((n[k] || 0) >= lim) return; n[k] = (n[k] || 0) + 1; var st = Number(r.star) || 0; ss[k] = (ss[k] || 0) + st; sm[k] = Math.max(sm[k] || 0, st); };   
    var dim = !!a.afkRuneDim, wk = {}, STARK = starK(a);   
    var addW = function (list) { list.forEach(function (x, i) { w[x.id] = Math.min(2, (w[x.id] || 0) + 1); var stv = dim ? ((list.st && list.st[i]) || 0) : ((list.sd && list.sd[i]) || 0); if (stv) wk[x.id] = Math.max(wk[x.id] || 1, 1 + STARK * Math.min(STARMAX, stv)); }); };
    var wp = a.eq.wpn; if (wp && Array.isArray(wp.sockets)) { wp.sockets.forEach(add); addW(wordsOn(wp.sockets, 'weapon')); }
    ARMOR.forEach(function (k) { var it = a.eq[k]; if (it && Array.isArray(it.sockets)) { it.sockets.forEach(add); addW(wordsOn(it.sockets, 'armor')); } });
    ACC.forEach(function (k) { var it = a.eq[k]; if (it && Array.isArray(it.sockets)) it.sockets.forEach(add); });
    
    var line = function (slots) { var out = []; slots.forEach(function (k) { var it = a.eq[k]; if (it && Array.isArray(it.sockets)) it.sockets.forEach(function (x) { out.push(x || null); }); }); return out; };
    [['armorline', line(LINE_ARMOR)], ['accline', line(ACC)]].forEach(function (pr) {
      var arr = pr[1]; if (arr.length < 3) return;
      RD.WORDS.forEach(function (wd) { if (wd.where !== pr[0] || w[wd.id]) return; for (var i = 0; i + 3 <= arr.length; i++) if (matchSeq(arr.slice(i, i + 3), wd.seq)) { w[wd.id] = 1; { var m3 = 99; arr.slice(i, i + 3).forEach(function (id) { var r = runeOf(id); m3 = Math.min(m3, r && (dim || r.dim) ? (Number(r.star) || 0) : 0); }); if (m3 > 0 && m3 < 99) wk[wd.id] = 1 + STARK * Math.min(STARMAX, m3); } break; } });
    });
    c = { t: t, v: ver, n: n, w: w, wk: wk, cls: cls, ss: ss, sm: sm };
    if (cache) cache.set(a, c);
    return c;
  };
  
  var SLOT_N = { armor: '\u76d4\u7532', helm: '\u982d\u76d4', cloak: '\u6597\u7bf7', gloves: '\u624b\u5957', boots: '\u9577\u9774', shin: '\u811b\u7532', tshirt: 'T\u6064', shield: '\u76fe\uff08\u81c2\u7532\uff09',
    ring1: '\u6212\u6307 1', ring2: '\u6212\u6307 2', ring3: '\u6212\u6307 3', ring4: '\u6212\u6307 4', ear1: '\u8033\u74b0 1', ear2: '\u8033\u74b0 2', amulet: '\u9805\u934a', belt: '\u8170\u5e36' };
  var lineWords = function (a) {
    var out = []; if (!a || !a.eq || !on()) return out;
    [['armorline', LINE_ARMOR], ['accline', ACC]].forEach(function (pr) {
      var arr = [], own = [];
      pr[1].forEach(function (k) { var it = a.eq[k]; if (it && Array.isArray(it.sockets)) it.sockets.forEach(function (x) { arr.push(x || null); own.push(k); }); });
      RD.WORDS.forEach(function (wd) {
        if (wd.where !== pr[0]) return;
        for (var i = 0; i + 3 <= arr.length; i++) if (matchSeq(arr.slice(i, i + 3), wd.seq)) {
          var sl = []; own.slice(i, i + 3).forEach(function (k) { if (sl.indexOf(k) < 0) sl.push(k); });
          out.push({ w: wd, slots: sl, names: sl.map(function (k) { return SLOT_N[k] || k; }) }); break;
        }
      });
    });
    return out;
  };
  var N = function (a, ch) { return stateOf(a).n[ch] || 0; };
  var Wd = function (a, id) { return stateOf(a).w[id] || 0; };
  var STARK = 0.10, STARMAX = 3;   
  
  var DIM_LV_K = [0.10, 0.13, 0.16, 0.20];
  function starK(a) { var d = a && a.afkRuneDim, lv = d ? Math.max(0, Math.min(3, Number(d.lv) || 0)) : 0; return DIM_LV_K[lv]; }
  var WK = function (a, id) { return stateOf(a).wk[id] || 1; };   
  var WM = function (a, id, m) { return Math.min(2, 1 + (m - 1) * WK(a, id)); };   
  var WL = function (a, id, m) { return Math.max(0, 1 - (1 - m) * WK(a, id)); };   
  var SS = function (a, ch) { return stateOf(a).ss[ch] || 0; };   
  var SM = function (a, ch) { return stateOf(a).sm[ch] || 0; };   
  var BY = function (arr, a, ch) { return arr[Math.min(3, SM(a, ch))]; };
  var inRift = function () { return !!(W.__afkRift2 && W.__afkRift2.rule && W.__afkRift2.rule()); };
  var floor = Math.floor;

  
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob, kind) {
    if (!ent || !ent.eq) return 1;
    var m = 1;
    var vj = 0.04 * Wd(ent, 'vajra') * WK(ent, 'vajra');
    if (kind === 'magic') { m *= 1 - 0.06 * N(ent, '\u7f69') - 0.03 * SS(ent, '\u7f69') - 0.03 * Wd(ent, 'bulwark') * WK(ent, 'bulwark') - vj; m *= 1 - 0.08 * N(ent, '\u6de8') - 0.03 * SS(ent, '\u6de8') - 0.05 * Wd(ent, 'pure') * WK(ent, 'pure'); }   
    else m *= 1 - 0.06 * N(ent, '\u76fe') - 0.03 * SS(ent, '\u76fe') - 0.03 * Wd(ent, 'bulwark') * WK(ent, 'bulwark') - vj;
    if (Wd(ent, 'soulreturn')) m *= WL(ent, 'soulreturn', 0.95);
    if (N(ent, '\u51a5')) m *= 1 - (0.05 + 0.01 * SM(ent, '\u51a5'));
    if (Wd(ent, 'grace')) m *= WL(ent, 'grace', 0.95);
    return Math.max(0.05, m);
  });
  
  W.__afkTrueCut = function (ent, dmg) { if (!ent || !ent.eq || !(dmg > 0)) return dmg; var m = 1 - 0.10 * N(ent, '\u9ab8') - 0.03 * SS(ent, '\u9ab8') - 0.05 * Wd(ent, 'pure') * WK(ent, 'pure') - 0.08 * Wd(ent, 'adamant') * WK(ent, 'adamant'); return Math.max(1, floor(dmg * Math.max(0.5, m))); };
  W.__afkRuneImmune = function (t, k) { if (!t || !t.eq) return false; if (k === 'pot') return N(t, '\u9006') > 0; if (k === 'heal') return Wd(t, 'uncurse') > 0; return false; };
  W.__afkRuneHalfHeal = function (t) { return Math.min(1, (Wd(t, 'sanct') > 0 ? Math.min(1, 0.5 + 0.25 * WK(t, 'sanct')) : 0.5) + 0.05 * SS(t, '\u9006')); };   

  
  W.__afkPetInheritRate = function (r0) { var p = P(); return r0 + 0.10 * (p ? N(p, '\u5951') : 0) + 0.03 * (p ? SS(p, '\u5951') : 0) + 0.05 * (p ? Wd(p, 'menagerie') * WK(p, 'menagerie') : 0); };
  if (typeof W.petDerive === 'function') {
    var oDerive = W.petDerive;
    W.petDerive = function () {
      var d = oDerive.apply(this, arguments);
      try {
        var p = P(), k = p ? 0.15 * N(p, '\u9b03') + 0.03 * SS(p, '\u9b03') + 0.15 * Wd(p, 'menagerie') * WK(p, 'menagerie') : 0;
        if (k > 0 && d) { d.dice = Math.max(1, Math.round((Number(d.dice) || 1) * (1 + k))); var s = d._afkInherit || {}; ['hit', 'flat', 'skillFlat', 'dr', 'er', 'mr'].forEach(function (f) { var own = (Number(d[f]) || 0) - (Number(s[f === 'flat' ? 'dmg' : f === 'skillFlat' ? 'mdmg' : f]) || 0); d[f] = (Number(d[f]) || 0) + floor(own * k); }); }
      } catch (e) {}
      return d;
    };
  }

  
  if (typeof W.petMhpEff === 'function') {
    var oPetHp = W.petMhpEff;
    W.petMhpEff = function (pt) {
      var v = oPetHp.apply(this, arguments);
      try { var p = P(), k = p ? 0.15 * N(p, '\u9b03') + 0.03 * SS(p, '\u9b03') + 0.15 * Wd(p, 'menagerie') * WK(p, 'menagerie') : 0; if (k > 0) v = Math.floor(v * (1 + k)); } catch (e) {}
      return v;
    };
    try { (0, eval)('petMhpEff = window.petMhpEff'); } catch (e) {}
  }

  
  W.__afkRuneSetCut = function (p) { return N(p, '\u9b42') > 0 ? 1 : 0; };
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      bump();
      var r = oRe.apply(this, arguments);
      try {
        var p = P(); if (!p) return r;
        var fx = p._sdreamFx; if (!fx) return r;
        var boost = BY([0.2, 0.25, 0.30, 0.40], p, '\u5922') * Math.min(1, N(p, '\u5922')) + 0.1 * Math.min(1, Wd(p, 'nightmare')) * WK(p, 'nightmare') + 0.15 * Math.min(1, Wd(p, 'eternal')) * WK(p, 'eternal');
        if (boost > 0) {
          Object.keys(fx.out).forEach(function (k) { fx.out[k] = 1 + (fx.out[k] - 1) * (1 + boost); });
          fx.taken = 1 - (1 - fx.taken) * (1 + boost);
          fx.leech = fx.leech * (1 + boost);
        }
        var lm = 1; if (N(p, '\u51a5')) lm *= BY([1.5, 1.6, 1.7, 2.0], p, '\u51a5'); if (Wd(p, 'pact')) lm *= WM(p, 'pact', 1.3); if (Wd(p, 'soulreturn')) lm *= WM(p, 'soulreturn', 1.3); if (Wd(p, 'grace')) lm *= 2;   
        fx.leech *= lm;
        
        if (N(p, '\u9b58') && W.__afkSherineDream) {
          var SD = W.__afkSherineDream, tiers = SD.dreamTiers(p), d = p.d, ym = BY([0.5, 0.6, 0.7, 0.8], p, '\u9b58');
          Object.keys(tiers).forEach(function (g) { (tiers[g] || []).forEach(function (t) { var e = SD.DREAM[g] && SD.DREAM[g][t]; if (e && e.s) Object.keys(e.s).forEach(function (k) { d[k] = (Number(d[k]) || 0) + e.s[k] * ym; }); }); });
        }
      } catch (e) { console.warn('[AFK-runefx] recompute', e); }
      return r;
    };
  }

  
  var DRAGON = /\u5b89\u5854\u745e\u65af|\u6cd5\u5229\u6602|\u5df4\u62c9\u5361\u65af|\u6797\u5fb7\u62dc\u723e/;
  var C = W.AFK_CARD_COMBAT, extra = false, poCd = new WeakMap(), PO_CD = 30;
  if (C && typeof C.damage === 'function') {
    var oDmg = C.damage;
    C.damage = function (actor, target, amount, opt) {
      if (actor && actor.eq && target && amount > 0 && !extra) {
        var mult = 1;
        if (target.boss) mult *= 1 + BY([0.15, 0.18, 0.21, 0.25], actor, '\u65ac') * Math.min(1, N(actor, '\u65ac')) + (N(actor, '\u65ac') && SM(actor, '\u65ac') >= 3 && target.curHp < (target.hp || 0) * 0.5 ? 0.05 : 0) + 0.10 * Math.min(1, Wd(actor, 'regicide')) * WK(actor, 'regicide');
        if (target._dream && Wd(actor, 'dreamhunt')) mult *= WM(actor, 'dreamhunt', 1.15);
        if (DRAGON.test(String(target.n || '')) && Wd(actor, 'dragonslay')) mult *= WM(actor, 'dragonslay', 1.25);
        var add = N(actor, '\u7834') ? BY([0.2, 0.25, 0.30, 0.35], actor, '\u7834') * (Number(target.dr) || 0) : 0;
        if (N(actor, '\u7834') && SM(actor, '\u7834') >= 3) mult *= 1.05;   
        if (cast && cast.actor === actor) {   
          if (Wd(actor, 'mastery')) mult *= WM(actor, 'mastery', 1.3);
          if (Wd(actor, 'kingsway')) { mult *= WM(actor, 'kingsway', 1.5); add += 0.2 * WK(actor, 'kingsway') * (Number(target.dr) || 0); }
          if (cast.star >= 3) mult *= 1.2;
        }
        var bal = RD.BAL || {}; Object.keys(bal).forEach(function (k) { var c = N(actor, k); if (c && bal[k]) mult *= Math.max(0, 1 + bal[k] / 100 * c); });   
        if (mult !== 1 || add) amount = floor(amount * mult + add);
      }
      var v = oDmg.call(this, actor, target, amount, opt);
      try {
        
        if (v > 0 && actor && actor.eq && opt && !opt.second && (N(actor, 'po_l') || W.__afkPoForce)) {
          var kd = opt.kind === 'ranged' ? 'rangedDmg' : opt.kind === 'magic' ? 'magicDmg' : (opt.kind === 'melee' || opt.kind === 'phys') ? 'meleeDmg' : null, t0 = S().ticks || 0;
          if (kd && !(t0 < (poCd.get(actor) || -1e9))) {
            var gain = Math.max(0, floor(Number(actor.d && actor.d[kd]) || 0)), mx = Number(actor.mmp) || 0;
            if (gain > 0 && mx > 0) { poCd.set(actor, t0 + PO_CD); actor.mp = Math.min(mx, (Number(actor.mp) || 0) + gain); }
          }
        }
        
        var zen = !!(cast && cast.actor === actor && Wd(actor, 'zenith'));
        if (!extra && v > 0 && actor && actor.eq && opt && target && target.curHp > 0 && ((opt.kind === 'magic' && N(actor, '\u96f7')) || zen)) {
          var ch = zen ? Math.min(1, 0.35 * WK(actor, 'zenith')) : Math.max(Wd(actor, 'thunder') ? Math.min(1, 0.35 * WK(actor, 'thunder')) : 0, BY([0.20, 0.25, 0.30, 0.30], actor, '\u96f7'));
          if (Math.random() < ch) {
            extra = true;
            var amt = floor(v * (Wd(actor, 'judgment') ? 1 : SM(actor, '\u96f7') >= 3 ? 0.6 : 0.5));
            if (N(actor, '\u88c2')) {
              var cr = Math.min(80, (Number(actor.d && actor.d.magicCrit) || 0) + (SM(actor, '\u88c2') >= 3 ? 10 : 0));
              if (Math.random() * 100 < cr) amt = floor(amt * (1 + ((Number(actor.d && actor.d.magicCritDmg) || 0) + 10 * SM(actor, '\u88c2')) / 100));
            }
            var v2 = 0; try { v2 = oDmg.call(this, actor, target, amt, { kind: opt.kind || 'magic', second: true }); } finally { extra = false; }
            if (v2 > 0) { target.curHp -= v2; if (target.curHp <= 0) { var i = (mapState.mobs || []).indexOf(target); if (i >= 0) try { killMob(i); } catch (e) {} } }
          }
        }
      } catch (e) {}
      return v;
    };
  }
  
  W.__afkSplashRule = function (actor, rc, base) {
    var b = base(actor, rc);
    if (rc >= 80) { if (b && Wd(actor, 'skyfall')) b.keep = true; return b; }
    if (Wd(actor, 'shatter')) return { pct: Math.min(1, 0.35 * WK(actor, 'shatter')), keep: false };
    if (N(actor, '\u6ffa')) return { pct: BY([0.20, 0.25, 0.30, 0.35], actor, '\u6ffa'), keep: false, deduct: SM(actor, '\u6ffa') >= 3 ? 0.5 : 1 };
    return b;
  };
  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var p = P(), m = mapState.mobs ? mapState.mobs[idx] : null, alive = !!(m && !m._dead);
      var g0 = p ? Number(p.gold) || 0 : 0, rift = inRift();
      var r = oKill.apply(this, arguments);
      try {
        if (alive && m && m._dead && p) {
          [p].concat(GiranPartyView.combatAllies(p)).forEach(function (a) { if (a && Wd(a, 'styx')) { var sx = 0.03 * WK(a, 'styx'); if (a === p) p.hp = Math.min(p.mhp, p.hp + floor(p.mhp * sx)); else if (!a._downed) a.curHp = Math.min(a.mhp, (a.curHp || 0) + floor(a.mhp * sx)); } });
          if (!rift) { var gk = 0.25 * N(p, '\u8c50') + 0.05 * SS(p, '\u8c50') + 0.10 * Wd(p, 'harvest') * WK(p, 'harvest'); var dg = (Number(p.gold) || 0) - g0; if (gk && dg > 0) p.gold += floor(dg * gk); }
        }
      } catch (e) {}
      return r;
    };
  }
  if (typeof W.__afkTtmiExpMult === 'function') {
    var oExp = W.__afkTtmiExpMult;
    W.__afkTtmiExpMult = function (p) { var v = oExp.apply(this, arguments); try { if (p && !inRift()) v *= 1 + 0.10 * N(p, '\u8c50') + 0.05 * SS(p, '\u8c50') + 0.10 * Wd(p, 'gleaner') * WK(p, 'gleaner'); } catch (e) {} return v; };
  }
  
  var DREAM_MATS = { afk_dream_dust: 1, afk_reverie_incense: 1, afk_dres_shard: 1, rem_soul: 1 };
  var isMat = function (d, id) { return d && !d.relic && (d.type === 'etc' || d.type === 'mat' || /^mat_/.test(id)) && !RD.byId[id] && !d.eff; };
  if (typeof W.gainItem === 'function') {
    var oGain = W.gainItem, depth = 0;
    W.gainItem = function (id, qty) {
      var r = oGain.apply(this, arguments);
      try {
        if (depth || inRift() || !(typeof _lootMobInfo !== 'undefined' && _lootMobInfo)) return r;
        var p = P(), d = DB.items[id]; if (!p || !d) return r;
        var k = 0;
        if (DREAM_MATS[id]) k = 0.25 * N(p, '\u62fe') + 0.05 * SS(p, '\u62fe') + 0.20 * Wd(p, 'gleaner') * WK(p, 'gleaner');
        else if (d.relic) k = 0.25 * N(p, '\u5c0b') + 0.05 * SS(p, '\u5c0b') + 0.10 * Wd(p, 'harvest') * WK(p, 'harvest');
        else if (isMat(d, id)) k = 0.15 * N(p, '\u7a57') + 0.05 * SS(p, '\u7a57') + 0.10 * Wd(p, 'harvest') * WK(p, 'harvest');
        if (k > 0) { var q = Number(qty) || 1, more = floor(q * k) + (Math.random() < (q * k) % 1 ? 1 : 0); if (more > 0) { depth++; try { oGain.call(this, id, more, true, true); } finally { depth--; } } }
      } catch (e) {}
      return r;
    };
  }
  
  var HEAL_POT = function (id) { return !!id && (id.indexOf('potion_heal') >= 0 || id === 'potion_strong' || id === 'potion_ult'); };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (u) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === u; });
      if (!it || !HEAL_POT(it.id) || !on() || (p.cds && p.cds.pot > 0)) return oUse.apply(this, arguments);
      var id = it.id, h0 = p.hp, c0 = (p.inv || []).filter(function (x) { return x.id === id; }).reduce(function (n, x) { return n + (x.cnt || 1); }, 0);
      var r = oUse.apply(this, arguments);
      try {
        var gain = p.hp - h0, used = c0 - (p.inv || []).filter(function (x) { return x.id === id; }).reduce(function (n, x) { return n + (x.cnt || 1); }, 0);
        if (used > 0 && gain > 0) {
          var mult = 1 + 0.25 * N(p, '\u6cc9') + 0.05 * SS(p, '\u6cc9') + 0.25 * Wd(p, 'lifespring') * WK(p, 'lifespring');
          if (N(p, '\u98f2')) {   
            var drink = 3, ys = SM(p, '\u98f2'), rr = Math.random();
            if (ys >= 3) drink = rr < 0.01 ? 10 : rr < 0.16 ? 5 : 3; else if (ys === 2) drink = rr < 0.10 ? 4 : 3; else if (ys === 1) drink = rr < 0.05 ? 4 : 3;
            var haveMore = c0 - used, nec = Wd(p, 'nectar') ? 1 : 0;
            while (drink > 3 && haveMore < drink - 1 - nec) drink--;   
            var more = drink - 1 - nec;
            if (haveMore >= more && W.__afkNpcKit) { W.__afkNpcKit.take(id, more); mult *= drink; if (drink > 3) try { if (typeof logCombat === 'function' && !S().ff) logCombat('<span class="text-emerald-300 font-bold">\u3010\u98f2\u3011</span>\u4e00\u53e3\u6c23\u559d\u4e86 ' + drink + ' \u7f50\uff01', 'player'); } catch (e) {} }
          }
          if (mult > 1) p.hp = Math.min(p.mhp, h0 + floor(gain * mult));
          if (Wd(p, 'phoenix')) p.hp = Math.min(p.mhp, p.hp + floor(p.mhp * 0.03 * WK(p, 'phoenix')));
        }
        if (used > 0 && p.cds && p.cds.pot > 0) { var skip = 0.25 * N(p, '\u77ac') + 0.05 * SS(p, '\u77ac') + 0.2 * Math.min(1, Wd(p, 'spring')) * WK(p, 'spring'); if (skip > 0 && Math.random() < skip) p.cds.pot = 0; }
      } catch (e) {}
      return r;
    };
  }
  
  
  
  
  var classRune = function (p) { var c = stateOf(p).cls; return c && c.cls === p.cls ? c : null; };
  var skillsOf = function (p) { var r = p.afkRuneSkill; if (!r || typeof r !== 'object') r = p.afkRuneSkill = { main: '', cd: '' }; return r; };
  var cast = null, CLS_IV = [80, 70, 60, 50];
  var support = function (sk) { try { return typeof isSupportSkill === 'function' ? !!isSupportSkill(sk) : sk.type === 'buff'; } catch (e) { return false; } };
  var inTown = function () { var m = (typeof mapState !== 'undefined' && mapState.current) || ''; return /^town_/.test(m); };
  var castAs = function (p, skId, star) {
    var snap = p.cds && p.cds.atkSk !== undefined ? p.cds.atkSk : undefined, r = false;
    cast = { actor: p, sk: skId, star: star };
    
    
    if (snap !== undefined && p.cds) p.cds.atkSk = 0;
    try { r = (typeof castSkill === 'function') ? castSkill(skId) : false; }
    finally { cast = null; if (snap !== undefined && p.cds) p.cds.atkSk = snap; }
    return r;
  };
  var classTick = function () {
    var p = P(); if (!p || p.dead || !on() || p.classicMode) return;
    var c = classRune(p); if (!c) return;
    var sel = skillsOf(p), skId = sel.main, sk = skId && DB.skills[skId];
    if (!sk || (p.skills || []).indexOf(skId) < 0) return;
    if (p.statuses && (p.statuses.silence > 0 || p.statuses.magicseal > 0 || p.statuses.stun > 0 || p.statuses.freeze > 0 || p.statuses.sleep > 0 || p.statuses.stone > 0 || p.statuses.paralyze > 0)) return;
    var star = Number(c.star) || 0, t = S().ticks || 0;   
    if (support(sk)) {
      if (!((p.buffs || {})[skId] > 5)) {
        var mp0 = p.mp, ok = castAs(p, skId, star);
        if (ok && p.mp < mp0) { var back = star >= 3 ? 1 : star === 2 ? 0.6 : star === 1 ? 0.3 : 0; if (back) p.mp = Math.min(p.mmp || p.mp, p.mp + Math.floor((mp0 - p.mp) * back)); }
      }
      if (star >= 3 && t % 10 === 0 && (p.buffs || {})[skId] > 0) GiranPartyView.combatAllies(p).forEach(function (a) { if (!a || a._downed) return; a.buffs = a.buffs || {}; var had = (a.buffs[skId] || 0) > 0; a.buffs[skId] = Math.max(a.buffs[skId] || 0, p.buffs[skId]); if (!had) try { if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(a); } catch (e) {} });
      return;
    }
    if (inTown() || !(typeof getTarget === 'function' && getTarget())) return;
    if (!p._afkClsAt) p._afkClsAt = t;
    if (t - p._afkClsAt < CLS_IV[Math.min(3, star)]) return;
    if (castAs(p, skId, star) !== false) p._afkClsAt = t;   
  };
  
  
  var allyClassTick = function () {
    var p = P(); if (!p || p.dead) return;
    var t = S().ticks || 0;
    GiranPartyView.combatAllies(p).forEach(function (a) {
      if (!a || a._downed || !(a.curHp > 0)) return;
      var c = classRune(a); if (!c) return;
      var sel = a.afkRuneSkill || {}, skId = sel.main, sk = skId && DB.skills[skId];
      if (!sk || (a.skills || []).indexOf(skId) < 0) return;
      var st = a.statuses || {};
      if (st.silence > 0 || st.magicseal > 0 || st.stun > 0 || st.freeze > 0 || st.sleep > 0 || st.stone > 0 || st.paralyze > 0) return;
      var star = Number(c.star) || 0, base = 0;
      try { base = a.d && a.d.getMpCost ? a.d.getMpCost(sk.mp || 0, sk.tier) : (sk.mp || 0); } catch (e) { base = sk.mp || 0; }
      if (support(sk)) {
        a.buffs = a.buffs || {};
        if ((a.buffs[skId] || 0) > 5) return;
        var cost = Math.ceil(base * (star >= 3 ? 0 : star === 2 ? 0.4 : star === 1 ? 0.7 : 1));
        if ((a.mp || 0) < cost) return;
        a.mp -= cost; a.buffs[skId] = Number(sk.dur) || 600;
        try { if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(a); } catch (e) {}
        return;
      }
      if (inTown() || !(typeof getTarget === 'function' && getTarget())) return;
      if (!a._afkClsAt) a._afkClsAt = t;
      if (t - a._afkClsAt < CLS_IV[Math.min(3, star)]) return;
      if (sk.fixedStatus) {   
        var okF = false; cast = { actor: a, sk: skId, star: star };
        try { okF = typeof allyCastFixedStatus === 'function' && allyCastFixedStatus(a, sk); } catch (e) {} finally { cast = null; }
        if (okF) a._afkClsAt = t;
        return;
      }
      if ((a.mp || 0) < base) return;
      a._afkClsAt = t; a.mp -= base;
      cast = { actor: a, sk: skId, star: star };
      try {
        if (sk.dmgType === 'physical' && typeof allyCastPhysicalSkill === 'function') allyCastPhysicalSkill(a, sk);
        else if (sk.dmgDice && typeof allyCastMagic === 'function') allyCastMagic(a, sk);
        else if (typeof allyCastNonDamage === 'function') allyCastNonDamage(a, sk);
      } catch (e) {} finally { cast = null; }
    });
  };
  
  var designated = function (a, skId) { var sel = a === P() ? skillsOf(a) : (a.afkRuneSkill || {}); return !!(skId && sel.main === skId); };
  var starOf = function (a) { var c = classRune(a); return c ? Number(c.star) || 0 : 0; };
  ['castSkill', 'manualCast'].forEach(function (fn) {
    var o = W[fn]; if (typeof o !== 'function') return;
    W[fn] = function (skId) {
      var p = P(); if (cast || !p || !designated(p, skId)) return o.apply(this, arguments);
      cast = { actor: p, sk: skId, star: starOf(p) };
      try { return o.apply(this, arguments); } finally { cast = null; }
    };
    try { (0, eval)(fn + ' = window.' + fn); } catch (e) {}
  });
  ['allyCastPhysicalSkill', 'allyCastMagic'].forEach(function (fn) {
    var o = W[fn]; if (typeof o !== 'function') return;
    W[fn] = function (a, sk) {
      var id = null; try { if (a && sk && a.afkRuneSkill && a.afkRuneSkill.main && DB.skills[a.afkRuneSkill.main] === sk) id = a.afkRuneSkill.main; } catch (e) {}
      if (cast || !id) return o.apply(this, arguments);
      cast = { actor: a, sk: id, star: starOf(a) };
      try { return o.apply(this, arguments); } finally { cast = null; }
    };
    try { (0, eval)(fn + ' = window.' + fn); } catch (e) {}
  });
  
  var awakenAfter = function (skId) {
    var p = P(); if (!p || !Wd(p, 'awaken')) return;
    var sel = skillsOf(p); if (!sel.cd || sel.cd !== skId) return;
    if (p.manualCd && p.manualCd[skId] > 0) p.manualCd[skId] = Math.ceil(p.manualCd[skId] * 0.7);
    try { var auto = document.getElementById('sel-atk-skill'); if (auto && auto.value === skId && p.cds && p.cds.atkSk > 0) p.cds.atkSk = Math.ceil(p.cds.atkSk * 0.7); } catch (e) {}
  };
  ['castSkill', 'manualCast'].forEach(function (fn) {
    var o = W[fn]; if (typeof o !== 'function') return;
    W[fn] = function (skId) { var r = o.apply(this, arguments); try { if (r !== false) awakenAfter(skId); } catch (e) {} return r; };
  });
  if (typeof W.tick === 'function') {
    var oTickC = W.tick;
    W.tick = function () { var t0 = S().ticks, r = oTickC.apply(this, arguments); if (S().ticks !== t0 && !S().ff) { try { classTick(); } catch (e) {} try { allyClassTick(); } catch (e) {} } return r; };
  }

  
  var PET_POOL = null;
  var petPool = function () {
    if (PET_POOL) return PET_POOL; PET_POOL = [];
    try { Object.keys(PET_BOOK).forEach(function (f) { (PET_BOOK[f].sk || []).forEach(function (sk) { if (sk && sk.kind === 'magic' && (sk.d || sk.dmg)) PET_POOL.push({ form: f, sk: sk }); }); }); } catch (e) {}
    return PET_POOL;
  };
  var hash = function (str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  var extraSkills = function (pet, n) {
    var pool = petPool().filter(function (x) { return x.form !== pet.form; }); if (!pool.length || n <= 0) return [];
    var out = [], h = hash(String(pet.uid || pet.form));
    for (var i = 0; i < n && i < pool.length; i++) { var k = (h + i * 7919) % pool.length; if (out.indexOf(pool[k].sk) >= 0) k = (k + 1) % pool.length; out.push(pool[k].sk); }
    return out;
  };
  if (typeof W.petCastSkill === 'function') {
    var oPCS = W.petCastSkill;
    var petCast = function (pet, d, target) {
      var p = P(), n = p ? N(p, '\u7259') : 0, def = (typeof PET_BOOK !== 'undefined') ? PET_BOOK[pet.form] : null;
      if (!n || !def || !Array.isArray(def.sk)) return oPCS.apply(this, arguments);
      var orig = def.sk; def.sk = orig.concat(extraSkills(pet, n));
      try { return oPCS.apply(this, arguments); } finally { def.sk = orig; }
    };
    W.petCastSkill = function (pet, d, target) {
      var r = petCast.apply(this, arguments);
      try {
        var p = P(), more = p ? 0.03 * SS(p, '\u7259') + 0.30 * Math.min(1, Wd(p, 'beastking')) * WK(p, 'beastking') : 0;
        if (r && more > 0 && Math.random() < more && target && target.curHp > 0) petCast.apply(this, arguments);
      } catch (e) {}
      return r;
    };
    try { petCastSkill = W.petCastSkill; } catch (e) {}
  }
  ['enemyAttackPet', 'applyMobMagicToPet'].forEach(function (fn) {
    var o = W[fn]; if (typeof o !== 'function') return;
    W[fn] = function () {
      var p = P(), pet = arguments[fn === 'enemyAttackPet' ? 1 : 2], h0 = pet ? Number(pet.hp) || 0 : 0;
      var r = o.apply(this, arguments);
      try { if (pet && p && Wd(p, 'bond') && pet.hp > 0 && pet.hp < h0) pet.hp += Math.floor((h0 - pet.hp) * Math.min(1, 0.3 * WK(p, 'bond'))); } catch (e) {}
      return r;
    };
  });

  
  var escH = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var wordById = {}; RD.WORDS.forEach(function (x) { wordById[x.id] = x; });
  if (typeof W.renderStatusEffects === 'function') {
    var oRSE = W.renderStatusEffects;
    W.renderStatusEffects = function () {
      var r = oRSE.apply(this, arguments);
      try {
        if (S().ff) return r;
        var p = P(), el = W.__afkBuffTextTarget || document.getElementById('dt-buffs');
        if (!p || !el || !on()) return r;
        var old = el.querySelector('.afk-rw-status'); if (old) old.remove();
        var st = stateOf(p), ids = Object.keys(st.w || {}).filter(function (id) { return wordById[id]; });
        if (!ids.length) return r;
        var cross = {}; lineWords(p).forEach(function (x) { cross[x.w.id] = x.names.join('\u2192'); });
        var rows = ids.map(function (id) {
          var wd = wordById[id], n = st.w[id];
          return '<div><span class="text-amber-300 font-bold">\u300c' + escH(wd.n) + '\u300d</span>' + (n > 1 ? '<span class="text-amber-200">×' + n + '</span>' : '')
            + (cross[id] ? '<span class="text-slate-400">\uff08\u8de8\u4ef6\uff1a' + escH(cross[id]) + '\uff09</span>' : '')
            + ' <span class="text-slate-300 text-xs">' + escH(wd.d) + '</span></div>';
        }).join('');
        var box = document.createElement('div'); box.className = 'mt-2 border-t border-slate-700 pt-1 afk-rw-status';
        box.innerHTML = '<div class="font-bold text-violet-300">\u7b26\u6587\u4e4b\u8a9e</div>' + rows;
        el.appendChild(box);
      } catch (e) {}
      return r;
    };
    try { (0, eval)('renderStatusEffects = window.renderStatusEffects'); } catch (e) {}
  }
  W.__afkRuneFx = { lineWords: lineWords, SLOT_N: SLOT_N, WK: WK, STARK: STARK, DIM_LV_K: DIM_LV_K, starK: starK, bump: bump, stateOf: stateOf, wordsOf: wordsOf, wordsOn: wordsOn, N: N, Wd: Wd, SS: SS, SM: SM, classRune: classRune, skillsOf: skillsOf, classTick: classTick, allyClassTick: allyClassTick, extraSkills: extraSkills, castAs: castAs };
})();

}catch(e){try{console.error("[pack] afk-runefx.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'finaltiers', name: '\u7d42\u7109\u4e09\u968e\u5c64', group: '\u904a\u6232\u73a9\u6cd5',
    desc: '\u6253\u8d0f\u6700\u7d42\u6c7a\u6230\uff08\u5e2d\u7433\u5922\u5883\uff09\u5f8c\u958b\u653e\u7b2c\u4e8c\u968e\u5c64\u300c\u5e2d\u7433\u5e7b\u5f71\u300d\uff08HP ×0.875\u3001\u50b7\u5bb3 ×1.25\uff0c\u53ef\u91cd\u8907\u6311\u6230\u5230\u8d0f\uff09\u8207\u7b2c\u4e09\u968e\u5c64\u300c\u5e2d\u7433\u4f34\u8eab\u300d\uff08HP ×1.3\u3001\u50b7\u5bb3 ×1.45\uff0c\u53ea\u80fd\u6311\u6230\u4e00\u6b21\uff09' });
  if (T && !T.enabled('finaltiers')) return;
  var FB = W.__afkFinalBoss;
  if (!FB || typeof FB.startMode !== 'function') { console.warn('[AFK-finaltiers] \u627e\u4e0d\u5230\u6700\u7d42\u6c7a\u6230\uff0c\u7565\u904e'); return; }
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return typeof state !== 'undefined' ? state : {}; };
  var sys = function (h) { try { logSys(h); } catch (e) {} };
  var rec = function (p) { p = p || P(); if (!p) return {}; if (!p.afkFinalTier || typeof p.afkFinalTier !== 'object') p.afkFinalTier = { t2: null, t3: null, pending: null }; return p.afkFinalTier; };
  var REWARD = { tier2: ['afk_runebox_3', 1], tier3: ['afk_fate_unlock', 1] };
  
  var powTxt = function (md) { var t = FB.TIER[md], hp = Math.round(t.k * (t.hpK || 1) * 1000) / 1000, dk = t.dk || t.k; return hp === dk ? 'HP \u8207\u50b7\u5bb3 ×' + dk : 'HP ×' + hp + '\u3001\u50b7\u5bb3 ×' + dk; };
  
  var API = { OPEN: true };   
  var can = function (t) {
    var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
    if (!API.OPEN) return '\u5c1a\u672a\u958b\u653e';
    if (!FB.dreamOn()) return '\u9700\u5728\u5e2d\u7433\u5922\u57df\u93e1\u4e2d';
    if (!FB.won(p)) return '\u8981\u5148\u6253\u8d0f\u7b2c\u4e00\u968e\u5c64\u300c\u5e2d\u7433\u5922\u5883\u300d';
    var r = rec(p);
    if (t === 2) { if (r.t2 === 'win') return '\u5df2\u7d93\u6253\u8d0f\u4e86'; if (W.__afkHunter && !W.__afkHunter.isS(p)) return '\u8981\u5148\u6210\u70ba S \u7d1a\u5192\u96aa\u8005\uff08\u5192\u96aa\u8005\u516c\u6703\uff09'; return ''; }   
    if (r.t2 !== 'win') return '\u8981\u5148\u6253\u8d0f\u7b2c\u4e8c\u968e\u5c64\u300c\u5e2d\u7433\u5e7b\u5f71\u300d';
    if (r.t3) return r.t3 === 'win' ? '\u5df2\u7d93\u6253\u8d0f\u4e86' : '\u5df2\u7d93\u6311\u6230\u904e\u4e86\uff08\u53ea\u6709\u4e00\u6b21\uff09';
    return tier3Gate(p);
  };
  
  
  var clothRows = function (p) {
    var A = W.AFK_CARD_ASCENSION; if (!A || typeof A.listOwned !== 'function') return [];
    var st = (p && p.cardAscension && p.cardAscension.clothStars) || {};
    return (A.listOwned(p) || []).filter(function (r) { return r && r.tier === 'samsara' && (!A.canUseForm || A.canUseForm(r.form, p)); })
      .sort(function (a, b) { return (Number(st[b.id]) || 0) - (Number(st[a.id]) || 0); });
  };
  var forceCloth = function (p) {
    var A = W.AFK_CARD_ASCENSION; if (!A) return false;
    var cur = A.active && A.active(p); if (cur && cur.tier === 'samsara') return true;
    var r = clothRows(p)[0]; if (!r) return false;
    var f = A.resolve ? A.resolve(r.form, p) : r.form; if (!f) return false;
    p.poly = f; p.buffs = p.buffs || {}; p.buffs.poly = Math.max(Number(p.buffs.poly) || 0, 360000);
    sys('<span class="font-bold" style="color:#fde68a">\u8056\u8863\u56de\u61c9\u4e86\u6b7b\u4ea1\u4e4b\u6d77\u7684\u547c\u559a\u2014\u2014\u4f60\u63db\u4e0a\u4e86\u300c' + r.n + '\u300d\u3002</span>');
    try { calcStats(); } catch (e) {}
    return true;
  };
  var tier3Gate = function (p) {
    if (!clothRows(p).length) return '\u7d42\u7109\u7b2c\u4e09\u968e\u5c64\u8981\u7a7f\u4e0a\u8056\u8863\u624d\u80fd\u9032\u5165\uff08\u4f60\u6c92\u6709\u53ef\u4ee5\u7a7f\u7684\u8056\u8863\uff09';
    var CG = W.__afkCastleGuards;
    var held = 0; try { held = CG && CG.held ? CG.held().length : 0; } catch (e) {}
    if (!(CG && CG.unified && CG.unified())) return '\u8981\u5148\u7d71\u4e00\u4f3a\u670d\u5668\uff08\u4e03\u5ea7\u57ce\u90fd\u662f\u4f60\u7684\uff0c\u76ee\u524d ' + held + ' \u5ea7\uff09';
    var SC = W.__afkSpecialCollection; if (!SC || !SC.full) return '';
    if (!SC.full(p)) return '\u4f60\u7684\u7279\u6b8a\u6536\u85cf\u9084\u6c92\u6eff';
    var miss = (p.allies || []).filter(Boolean).filter(function (a) {
      var src = null; try { src = typeof _roleReadSavePlayer === 'function' ? _roleReadSavePlayer(a._slot) : null; } catch (e) {}
      return !src || !SC.full(src);
    });
    if (miss.length) return '\u5354\u529b·' + miss.map(function (a) { return a._allyName || ('\u5b58\u6a94 ' + a._slot); }).join('\u3001') + ' \u7684\u7279\u6b8a\u6536\u85cf\u9084\u6c92\u6eff';
    return '';
  };
  W.afkFinalTierEnter = function (t) {
    var why = can(t); if (why) { sys('<span class="text-amber-300">' + why + '\u3002</span>'); return; }
    if (S().antharas || S().riftRun || S().prideClimb || S()._afkFinal) { sys('<span class="text-amber-300">\u4f60\u6b63\u8eab\u5728\u5176\u4ed6\u526f\u672c\u4e4b\u4e2d\u3002</span>'); return; }
    var md = t === 2 ? 'tier2' : 'tier3', nm = FB.TIER[md].n;
    var go = function () {
      var r = rec(); r.pending = md;
      if (md === 'tier3') { if (!forceCloth(P())) { r.pending = null; sys('<span class="text-amber-300">\u6c92\u6709\u53ef\u4ee5\u7a7f\u7684\u8056\u8863\uff0c\u7121\u6cd5\u9032\u5165\u7d42\u7109\u7b2c\u4e09\u968e\u5c64\u3002</span>'); return; } r.t3 = 'lose'; }   
      FB.startMode(md, '<span class="afk-lore">\u6bb7\u6d77\u85a9\u7684\u795e\u8aed\uff1a\u300c\u9019\u6b21\u5979\u53ea\u5269\u2026\u2026\u4e0d\uff0c\u5979\u8b8a\u5f37\u4e86\u3002\u300d</span><span class="font-bold" style="color:#c084fc;">\u4f60\u518d\u6b21\u6c89\u5165\u6b7b\u4ea1\u4e4b\u6d77\u2014\u2014\u9019\u4e00\u6b21\uff0c\u8fce\u63a5\u4f60\u7684\u662f\u300c' + nm + '\u300d\u3002</span>' + (md === 'tier3' ? '<span class="afk-lore">\u5922\u7684\u5e95\u5c64\u597d\u50cf\u5c11\u4e86\u4e00\u534a\u3002</span>' : '') + '<span class="text-amber-200">' + powTxt(md) + '\uff1b\u6642\u9593\u5c01\u5370\u7167\u820a\u3002</span>');
      if (md === 'tier3') { S()._afkTruthMid = false; if (hasLens(P())) say(TRUTH.open); }
    };
    var msg = '\u26a0 \u7d42\u7109\u7b2c' + (t === 2 ? '\u4e8c' : '\u4e09') + '\u968e\u5c64\uff1a' + nm + '\n\n\u5e2d\u7433\u7684' + powTxt(md) + '\uff08\u4f7f\u5f92\u7684 HP \u8207\u50b7\u5bb3 ×' + FB.TIER[md].k + '\uff09\uff0c\u6642\u9593\u5c01\u5370\u3001\u51dd\u8996\u3001\u6b7b\u4ea1\u4e4b\u6f6e\u7167\u820a\u3002\n'
      + (t === 3 ? '\u53ea\u80fd\u6311\u6230\u4e00\u6b21\u2014\u2014\u9032\u5834\u5c31\u7b97\u7528\u6389\uff0c\u5012\u4e0b\u3001\u56de\u6751\u6216\u4e2d\u9014\u91cd\u65b0\u6574\u7406\u90fd\u7b97\u5931\u6557\u3002\n\u9032\u5834\u6642\u5f37\u5236\u4ee5\u8056\u8863\u8b8a\u8eab\uff08\u6c92\u6709\u8b8a\u8eab\u5c31\u81ea\u52d5\u7a7f\u4e0a\u661f\u6578\u6700\u9ad8\u7684\u90a3\u4ef6\uff09\u3002\n' : '\u53ef\u4ee5\u91cd\u8907\u6311\u6230\uff0c\u76f4\u5230\u6253\u8d0f\u70ba\u6b62\uff1b\u6253\u8d0f\u5f8c\u4e0d\u80fd\u518d\u56de\u982d\u6253\u9019\u4e00\u5c64\u3002\n')
      + '\u7b2c\u4e00\u6b21\u6253\u8d0f\uff1a' + DB.items[REWARD[md][0]].n + ' ×' + REWARD[md][1] + '\u3002\n\n\u78ba\u5b9a\u8981\u9032\u5165\u55ce\uff1f';
    if (W.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u7d42\u7109\u968e\u5c64', message: msg, okText: '\u6c89\u5165\u6b7b\u4ea1\u4e4b\u6d77', cancelText: '\u518d\u6e96\u5099\u4e00\u4e0b', danger: t === 3, onOk: go });
    else if (confirm(msg)) go();
  };
  
  var LENS = 'afk_dq_lens';
  var hasLens = function (p) { try { return typeof questCountId === 'function' && questCountId(LENS) > 0; } catch (e) { return false; } };
  var nar = function (t) { return '<span class="afk-lore" style="color:#cbd5e1">' + t + '</span>'; };
  var who = function (n, t, c) { return '<span class="font-bold" style="color:' + c + '">' + n + '\uff1a</span><span class="afk-lore">\u300c' + t + '\u300d</span>'; };
  var SH = function (t) { return who('\u5e2d\u7433', t, '#7dd3fc'); }, YOU = function (t) { return who('\u4f60', t, '#fde68a'); };
  var TRUTH = {
    open: [nar('\u6c34\u662f\u6eab\u7684\u3002\u6c89\u6c92\u795e\u6bbf\u53ea\u5269\u4e0b\u4e00\u534a\uff1a\u5de6\u908a\u7684\u77f3\u67f1\u3001\u5de6\u908a\u7684\u968e\u68af\u3001\u5de6\u908a\u7684\u7a79\u9802\u3002\u53e6\u4e00\u534a\u50cf\u88ab\u5200\u5207\u904e\uff0c\u5207\u53e3\u5916\u662f\u4e00\u7247\u91d1\u8272\u7684\u7a7a\u7121\u3002'),
      who('\u6bb7\u6d77\u85a9\u7684\u795e\u8aed', '\u5979\u53ea\u5269\u4e00\u534a\u4e86\u3002\u65ac\u4e0b\u53bb\uff0c\u7b2c\u4e8c\u6b21\u8af8\u795e\u4e4b\u6230\u5c31\u4e0d\u6703\u958b\u59cb\u3002', '#fde047'),
      SH('\u2026\u2026\u4f60\u53c8\u4f86\u4e86\u3002\u9019\u4e00\u6b21\uff0c\u4f60\u770b\u898b\u6211\u7684\u6a23\u5b50\u4e86\u55ce\uff1f'), SH('\u5225\u770b\u6211\u7684\u50b7\u53e3\u3002\u770b\u4f60\u982d\u4e0a\u3002'),
      nar('\u6c34\u9762\u4e0a\u61f8\u8457\u4e00\u96bb\u91d1\u8272\u7684\u773c\u775b\u3002\u6bcf\u4e00\u6b21\u6c89\u9032\u6b7b\u4ea1\u4e4b\u6d77\uff0c\u4f60\u90fd\u4ee5\u70ba\u90a3\u662f\u6708\u4eae\u3002')],
    mid: [SH('\u2026\u2026\u597d\u5b89\u975c\u3002\u597d\u4e45\u6c92\u6709\u9019\u9ebc\u5b89\u975c\u4e86\u3002'), SH('\u9019\u88e1\u4e0d\u662f\u6b7b\u4ea1\u4e4b\u6d77\u3002\u9019\u662f\u6211\u7684\u5922\uff0c\u662f\u6211\u5269\u4e0b\u7684\u90a3\u4e00\u534a\u9084\u80fd\u505a\u7684\u5922\u3002'),
      SH('\u6bcf\u4e00\u6b21\u300c\u8a0e\u4f10\u300d\uff0c\u4f60\u90fd\u662f\u88ab\u9001\u9032\u4f86\u7684\u3002\u5979\u6253\u958b\u4e86\u93e1\u5b50\uff0c\u8981\u4f60\u66ff\u5979\u628a\u6211\u5f9e\u5922\u88e1\u62b9\u6389\u3002'), YOU('\u5979\u662f\u8ab0\uff1f'), SH('\u6211\u7684\u6bcd\u89aa\uff0c\u6bb7\u6d77\u85a9\u3002'),
      SH('\u5979\u8aaa\u53ef\u4ee5\u8b93\u6211\u56de\u5bb6\u3002\u6211\u8ddf\u8457\u5929\u4f7f\u8d70\u4e0a\u62dc\u6eab\u7684\u5854\uff0c\u8d70\u5230\u534a\u8def\uff0c\u770b\u898b\u795e\u754c\u7684\u9580\u88e1\u6620\u8457\u5225\u7684\u5929\u7a7a\u2014\u2014\u4e0d\u662f\u6211\u5011\u7684\u5929\u7a7a\u3002'),
      SH('\u6211\u56de\u982d\u7684\u6642\u5019\uff0c\u5979\u5df2\u7d93\u63e1\u4f4f\u4e86\u6211\u7684\u53e6\u4e00\u534a\uff1a\u6211\u7684\u6c34\u3001\u6211\u7684\u540d\u5b57\u3001\u6211\u7684\u81c9\u3002'),
      SH('\u73fe\u5728\u5979\u7a7f\u8457\u6211\u7684\u81c9\u5728\u4f60\u5011\u7684\u4e16\u754c\u653e\u706b\u3002\u90a3\u4e9b\u300c\u6069\u8cdc\u300d\u662f\u5149\uff0c\u4f60\u88ab\u707c\u50b7\u904e\uff0c\u4f60\u77e5\u9053\u7684\u3002'),
      SH('\u6211\u5728\u5922\u88e1\u6b7b\u53bb\uff0c\u5c31\u518d\u4e5f\u9192\u4e0d\u4f86\u3002\u5230\u90a3\u6642\u5019\uff0c\u4e16\u4e0a\u53ea\u5269\u4e0b\u4e00\u500b\u5e2d\u7433\uff0c\u5c31\u662f\u5979\u3002'), YOU('\u5979\u5230\u5e95\u60f3\u8981\u4ec0\u9ebc\uff1f'),
      SH('\u5929\u7a7a\u3002\u6240\u6709\u7684\u5929\u7a7a\u3002\u70ba\u4e86\u947f\u7a7f\u5b83\uff0c\u5979\u6703\u628a\u4e16\u754c\u4e4b\u6a39\u5438\u4e7e\u3002')],
    end: [nar('\u795e\u6bbf\u7684\u5207\u53e3\u88c2\u958b\uff0c\u91d1\u8272\u7684\u5149\u50cf\u6f6e\u6c34\u4e00\u6a23\u5012\u704c\u4e0b\u4f86\u3002\u9060\u8655\u50b3\u4f86\u4e00\u8072\u60b6\u97ff\uff0c\u50cf\u662f\u6a39\u6839\u88ab\u62d4\u8d77\u3002'),
      SH('\u7e2b\u9699\u958b\u4e86\u3002\u56de\u53bb\u5427\uff0c\u751f\u8005\u3002\u9019\u4e00\u6b21\uff0c\u5225\u518d\u76f8\u4fe1\u5f9e\u5929\u4e0a\u50b3\u4e0b\u4f86\u7684\u8072\u97f3\u3002')]
  };
  var say = function (rows) { rows.forEach(function (h, i) { setTimeout(function () { sys(h); }, i * 600); }); };
  var truthSeen = function (p) { if (p) { p.afkTruth = p.afkTruth || Date.now(); try { saveGame(); } catch (e) {} } };
  
  W.__afkTruthTalk = function (p) {
    p = p || P(); if (!p || p.afkTruth) return;
    say([nar('\u4e4b\u9b42\u5728\u4f60\u80f8\u53e3\u767c\u71d9\u3002\u6c34\u9762\u4e0a\u90a3\u96bb\u91d1\u8272\u7684\u773c\u775b\u2014\u2014\u4f60\u4e00\u76f4\u4ee5\u70ba\u662f\u6708\u4eae\u7684\u90a3\u96bb\u2014\u2014\u788e\u4e86\u3002')].concat(TRUTH.mid, TRUTH.end)); truthSeen(p);
  };
  W.__afkTruthLens = { has: hasLens, TRUTH: TRUTH };
  var finish = function (md, result, why) {
    var p = P(), r = rec(p), nm = FB.TIER[md].n;
    r.pending = null;
    if (md === 'tier2') { if (result === 'win') r.t2 = 'win'; else if (r.t2 !== 'win') r.t2 = 'lose'; }
    if (md === 'tier3') r.t3 = result === 'win' ? 'win' : 'lose';
    if (md === 'tier3' && result === 'win' && hasLens(p)) { say(TRUTH.end); truthSeen(p); }
    if (result === 'win') {
      var rw = REWARD[md]; if (rw && DB.items[rw[0]]) gainItem(rw[0], rw[1], true, true);
      sys('<span class="font-bold" style="color:#fde047;">\ud83c\udfc6 \u7d42\u7109\u968e\u5c64\u300c' + nm + '\u300d\u901a\u95dc\uff01</span>' + (rw ? '<span class="text-amber-200">\u5f97\u5230 ' + DB.items[rw[0]].n + ' ×' + rw[1] + '\u3002</span>' : '') + (md === 'tier2' ? '<span class="text-fuchsia-200">\u7b2c\u4e09\u968e\u5c64\u300c\u5e2d\u7433\u4f34\u8eab\u300d\u5df2\u7d93\u958b\u653e\uff08\u53ea\u80fd\u6311\u6230\u4e00\u6b21\uff09\u3002</span>' : ''));
    } else {
      sys('<span class="font-bold text-slate-200">\u300c' + nm + '\u300d\u628a\u4f60\u63a8\u56de\u4e86\u6c34\u9762\uff08' + (why || '\u6311\u6230\u5931\u6557') + '\uff09\u3002</span>' + (md === 'tier2' ? '<span class="text-slate-300">\u53ef\u4ee5\u518d\u6311\u6230\u3002</span>' : '<span class="text-slate-300">\u7b2c\u4e09\u968e\u5c64\u7684\u6a5f\u6703\u7528\u6389\u4e86\u3002</span>'));
    }
  };
  
  var oTick = W.tick;
  if (typeof oTick === 'function') W.tick = function () { var r = oTick.apply(this, arguments); try { var p = P(), t = p && p.afkFinalTier; if (t && t.pending && !S()._afkFinal) finish(t.pending, 'lose', '\u4e2d\u9014\u96e2\u958b'); } catch (e) {}
    
    try { var s = S(); if (s._afkFinal && s._afkFinalMode === 'tier3' && !s._afkTruthMid && (s.ticks || 0) % 5 === 0) { var b = (mapState.mobs || []).filter(function (m) { return m && m._afkFinal && !m._dead; })[0]; if (b && b.curHp <= b.hp * 0.5 && hasLens(P())) { s._afkTruthMid = true; say([nar('\u61f7\u88e1\u7684\u7121\u5149\u7684\u93e1\u7247\u6620\u51fa\u90a3\u96bb\u773c\u775b\uff0c\u93e1\u9762\u4e00\u9ed1\uff0c\u773c\u775b\u788e\u4e86\u3002')].concat(TRUTH.mid)); } } } catch (e) {}
    return r; };
  
  {
    (W.__afkGoddessCards = W.__afkGoddessCards || []).push(function (box) {
      var r;
      try {
        
        var p = P(); if (!p || !API.OPEN) return r;
        var rr = rec(p);
        var row = function (t) {
          var md = t === 2 ? 'tier2' : 'tier3', why = can(t), ok = !why, res = t === 2 ? rr.t2 : rr.t3;
          return '<button type="button" class="btn py-3 text-base font-bold ' + (ok ? 'bg-fuchsia-950 hover:bg-fuchsia-900 border-fuchsia-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed') + '" ' + (ok ? '' : 'disabled') + ' onclick="afkFinalTierEnter(' + t + ')">'
            + (ok ? '\ud83c\udf11 \u7d42\u7109\u7b2c' + (t === 2 ? '\u4e8c' : '\u4e09') + '\u968e\u5c64\uff1a' + FB.TIER[md].n + '\uff08' + powTxt(md) + '\uff09' : '\u7d42\u7109\u7b2c' + (t === 2 ? '\u4e8c' : '\u4e09') + '\u968e\u5c64\uff1a' + why) + (res === 'win' ? '\uff08\u5df2\u901a\u95dc\uff09' : '') + '</button>';
        };
        box.insertAdjacentHTML('beforeend', '<div class="bg-slate-950/80 border border-fuchsia-700 rounded p-3 text-sm leading-relaxed"><div class="font-bold mb-1 text-fuchsia-300">\ud83c\udf11 \u7d42\u7109\u968e\u5c64</div>'
          + '<div class="text-slate-200 text-xs">\u7b2c\u4e00\u968e\u5c64\u300c\u5e2d\u7433\u5922\u5883\u300d\u5c31\u662f\u6700\u7d42\u6c7a\u6230\u3002\u6253\u8d0f\u5f8c\u958b\u653e\u7b2c\u4e8c\u968e\u5c64\u300c\u5e2d\u7433\u5e7b\u5f71\u300d\uff08' + powTxt('tier2') + '\uff0c\u53ef\u91cd\u8907\u6311\u6230\u5230\u8d0f\uff09\uff0c\u518d\u958b\u653e\u7b2c\u4e09\u968e\u5c64\u300c\u5e2d\u7433\u4f34\u8eab\u300d\uff08' + powTxt('tier3') + '\uff0c\u53ea\u80fd\u6311\u6230\u4e00\u6b21\uff09\u3002\u6253\u8d0f\u4e00\u5c64\u5f8c\u4e0d\u80fd\u56de\u982d\u6253\u524d\u4e00\u5c64\u3002\u7b2c\u4e09\u968e\u5c64\u7684\u5165\u5834\u8cc7\u683c\uff1a\u7d71\u4e00\u4f3a\u670d\u5668\uff08\u4e03\u5ea7\u57ce\u90fd\u662f\u4f60\u7684\uff09\uff0c\u800c\u4e14\u968a\u4f0d\u88e1\u6bcf\u500b\u89d2\u8272\u7684\u7279\u6b8a\u6536\u85cf\u90fd\u8981\u5168\u6eff\u3002</div></div>'
          + row(2) + row(3));
      } catch (e) {}
      return r;
    });
  }
  W.__afkFinalTiers = Object.assign(API, { can: can, finish: finish, rec: rec, REWARD: REWARD, tier3Gate: tier3Gate, clothRows: clothRows, forceCloth: forceCloth });
  console.log('[AFK-finaltiers] \u5df2\u555f\u7528\uff1a\u7d42\u7109\u4e09\u968e\u5c64');
})();

}catch(e){try{console.error("[pack] afk-finaltiers.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  var CAP = 80;
  if (T && T.register) T.register({ id: 'statcap', name: '\u80fd\u529b\u4e0a\u9650', desc: '\u7206\u64ca\u7387\u3001\u8ff4\u907f\u7387\u3001\u547d\u4e2d\u7387\u6700\u9ad8 80%\uff08\u6575\u4eba\u6c38\u9060\u6709 20% \u9583\u958b\uff09\uff1b\u7206\u64ca\u50b7\u5bb3\u6700\u591a +500%\uff1bHP\uff0fMP \u6d88\u8017\u6700\u591a\u6e1b\u534a\uff1b\u767e\u5206\u6bd4\u6e1b\u50b7\u5408\u8a08\u6700\u591a 75%\uff08\u4e4b\u5f8c\u624d\u6263\u6700\u7d42\u6e1b\u50b7\uff09\uff1b\u7206\u64ca\u7387\u5806\u6eff 80% \u6642\uff0c\u7269\u7406\u7206\u64ca\u628a 50% \u50b7\u5bb3\u6ffa\u5c04\u7d66\u5176\u4ed6\u6575\u4eba\uff08\u5f9e\u4e3b\u76ee\u6a19\u6263\u6389\uff09', group: '\u904a\u6232\u73a9\u6cd5' });
  var capOn = !T || T.enabled('statcap');
  W.__afkCritCap = capOn ? CAP : null; W.__afkEvadeCap = capOn ? CAP : null;
  
  
  var CRIT_DMG_CAP = 500, COST_FLOOR = 0.5, SPLASH = 0.5;
  W.__afkHitHv = capOn ? 15 : null;
  if (T && T.register) T.register({ id: 'offhandstats', name: '\u526f\u624b\u6b66\u5668\u80fd\u529b\u8a08\u5165', desc: '\u8f49\u751f\u5f8c\u96d9\u6301\u7684\u526f\u624b\u6b66\u5668\uff0c\u56fa\u5b9a\u52a0\u6210\uff08\u50b7\u5bb3\u3001\u547d\u4e2d\u3001\u7206\u64ca\u7387\u2026\uff09\u6bd4\u7167\u4e3b\u624b\u7b97\u9032\u80fd\u529b', group: '\u904a\u6232\u73a9\u6cd5' });
  var on = function () { return !T || T.enabled('offhandstats'); };
  var num = function (v) { return Number(v) || 0; };
  function addOffhand(p) {
    var o = p.eq && p.eq.offwpn, d = p.d; if (!o || !d) return;
    var w = DB.items[o.id]; if (!w || w.type !== 'wpn') return;
    var r = !!w.ranged;
    if (r) { d.rangedDmg += num(w.dmgBonus); d.rangedHit += num(w.hit); } else { d.meleeDmg += num(w.dmgBonus); d.meleeHit += num(w.hit); }
    if (w.lvDmgDiv) { var lb = Math.floor((p.lv || 1) / w.lvDmgDiv); if (r) d.rangedDmg += lb; else d.meleeDmg += lb; }
    if (w.lvHitDiv) { var lh = Math.floor((p.lv || 1) / w.lvHitDiv); if (r) d.rangedHit += lh; else d.meleeHit += lh; }
    d.magicDmg += num(w.mdmg); d.extraDmg += num(w.extraDmg); d.extraMp += num(w.extraMp);
    d.mpR += num(w.mpR); d.hpR += num(w.hpR); d.dr += num(w.dr); d.mr += num(w.mr);
    d.meleeCrit += num(w.mcrit); d.meleeCritDmg += num(w.mcritDmg); d.rangedCrit += num(w.rcrit);
    
  }
  function offhandMax(p) {
    var o = p && p.eq && p.eq.offwpn; if (!o) return;
    var w = DB.items[o.id]; if (!w || w.type !== 'wpn') return;
    if (w.mhp) p.mhp = (Number(p.mhp) || 0) + num(w.mhp);
    if (w.mmp) p.mmp = (Number(p.mmp) || 0) + num(w.mmp);
  }
  function clamp(p) {
    var d = p && p.d; if (!d || !capOn) return;
    p._rawCrit = { melee: num(d.meleeCrit), ranged: num(d.rangedCrit), magic: num(d.magicCrit) };
    ['meleeCrit', 'rangedCrit', 'magicCrit'].forEach(function (k) { if (num(d[k]) > CAP) d[k] = CAP; });
    ['meleeCritDmg', 'rangedCritDmg', 'magicCritDmg'].forEach(function (k) { if (num(d[k]) > CRIT_DMG_CAP) d[k] = CRIT_DMG_CAP; });
    if (typeof d.getMpCost === 'function' && !d.getMpCost._afkCap) {   
      var g = d.getMpCost; d.getMpCost = function (mp) { var c = g.apply(this, arguments); return (mp > 0) ? Math.max(Number(c) || 0, Math.ceil(mp * COST_FLOOR)) : c; }; d.getMpCost._afkCap = true;
    }
  }
  
  if (capOn && typeof W.effHpCost === 'function') {
    var oHp = W.effHpCost;
    W.effHpCost = function (sk) { var c = oHp.apply(this, arguments); var base = (sk && sk.hpCost) || 0; return base > 0 ? Math.max(Number(c) || 0, Math.ceil(base * COST_FLOOR)) : c; };
  }
  
  
  
  var splashing = false;
  var baseRule = function (actor, rc) { return rc >= CAP ? { pct: SPLASH, keep: false } : null; };
  var splash = function (actor, target, v, opt) {
    var cr = actor && actor._afkCrit; if (!cr || cr.t !== target) return 0;
    actor._afkCrit = null;
    var raw = actor._rawCrit || {}, kind = opt && opt.kind, rc = Number(kind === 'ranged' ? raw.ranged : raw.melee) || 0;
    if (!(v > 0) || typeof mapState === 'undefined') return 0;
    var rule = null; try { rule = typeof W.__afkSplashRule === 'function' ? W.__afkSplashRule(actor, rc, baseRule) : baseRule(actor, rc); } catch (e) { rule = baseRule(actor, rc); }
    if (!rule || !(rule.pct > 0)) return 0;
    var amt = Math.floor(v * rule.pct); if (!(amt > 0)) return 0;
    var hits = 0;
    splashing = true;
    try {
      (mapState.mobs || []).forEach(function (m, i) {
        if (!m || m === target || m._dead || !(m.curHp > 0)) return;
        hits++;
        m.curHp -= amt;
        if (m.curHp <= 0) { try { killMob(i); } catch (e) {} }
      });
    } finally { splashing = false; }
    return hits && !rule.keep ? Math.floor(amt * (rule.deduct != null ? rule.deduct : 1)) : 0;   
  };
  var C = W.AFK_CARD_COMBAT;
  if (capOn && C && typeof C.damage === 'function') {
    var oDmg = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var v = oDmg.apply(this, arguments);
      try { if (!splashing && actor && actor._afkCrit && opt && (opt.kind === 'melee' || opt.kind === 'ranged' || opt.kind === 'phys')) { var cut = splash(actor, target, v, opt); if (cut > 0) v = Math.max(0, v - cut); } } catch (e) {}
      return v;
    };
  }
  W.AFK_SPLASH = { CAP: CAP, PCT: SPLASH, baseRule: baseRule };
  if (typeof W.recomputeStats === 'function') {
    var o = W.recomputeStats;
    W.recomputeStats = function () {
      var r = o.apply(this, arguments);
      try {
        var p = (typeof player !== 'undefined') ? player : null;
        if (p && p.d) {
          if (on() && p.rebirth > 0 && p.eq && p.eq.offwpn) addOffhand(p);
          clamp(p);
        }
      } catch (e) { console.warn('[AFK-caps]', e); }
      return r;
    };
  }
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) {
    try { if (p && p === ((typeof player !== 'undefined') ? player : null) && on() && p.rebirth > 0) offhandMax(p); } catch (e) {}
  });
  
  
  if (typeof W.saveStateJson === 'function') {
    var oSSJ = W.saveStateJson;
    W.saveStateJson = function () {
      var held = [];
      try { var pp = (typeof player !== 'undefined') ? player : null; [pp].concat((pp && pp.allies) || []).forEach(function (x) { if (x && Object.prototype.hasOwnProperty.call(x, '_afkCrit')) { held.push([x, x._afkCrit]); delete x._afkCrit; } }); } catch (e) {}
      try {
        try { return oSSJ.apply(this, arguments); }
        catch (err) {
          if (!/circular/i.test(String(err && err.message))) throw err;
          
          try { console.warn('[AFK-caps] \u5b58\u6a94\u9047\u5230\u5faa\u74b0\u53c3\u7167\uff0c\u7565\u904e\u5faa\u74b0\u7684\u6b04\u4f4d', err.message); } catch (e) {}
          var js = JSON.stringify, self = this, args = arguments;
          JSON.stringify = function (v, rep, sp) {
            var stack = [];
            return js.call(JSON, v, function (k, val) {
              if (typeof rep === 'function') val = rep.call(this, k, val);
              if (val && typeof val === 'object') { while (stack.length && stack[stack.length - 1] !== this) stack.pop(); if (stack.indexOf(val) >= 0) return undefined; stack.push(val); }
              return val;
            }, sp);
          };
          try { return oSSJ.apply(self, args); } finally { JSON.stringify = js; }
        }
      } finally { held.forEach(function (h) { try { h[0]._afkCrit = h[1]; } catch (e) {} }); }
    };
    try { (0, eval)('saveStateJson = window.saveStateJson'); } catch (e) {}
  }
  W.AFK_CAPS = { cap: CAP, addOffhand: addOffhand, offhandMax: offhandMax, clamp: clamp };
})();

}catch(e){try{console.error("[pack] afk-caps.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'overflow', name: '\u547d\u4e2d\uff0f\u8ff4\u907f\u6ea2\u51fa', group: '\u904a\u6232\u73a9\u6cd5', parent: 'dreamhell', seal: true,
    desc: '\u547d\u4e2d\u8d85\u904e\u4e0a\u9650\u7684\u90e8\u5206\u6bcf 50 \u9ede\uff0c\u6bcf\u6b21\u6253\u4e2d\u591a 5 \u9ede\u771f\u5be6\u50b7\u5bb3\uff1b\u8ff4\u907f\u8d85\u904e\u4e0a\u9650\uff08\u8ff4\u907f\u7387 80%\uff09\u7684\u90e8\u5206\u6bcf 50 \u9ede\uff0c\u6700\u7d42\u6e1b\u50b7 +5' });
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var on = function () { var p = P(); return !!(p && !p.classicMode && !W.__afkTestNoOverflow && (!T || T.enabled('overflow')) && W.__afkHitHv); };   
  var STEP = 50, GAIN = 5;
  var num = function (v) { return Number(v) || 0; };
  var member = function (a) { var p = P(); if (!p || !a) return false; if (a === p) return true; return (p.allies || []).indexOf(a) >= 0; };
  var rangedOf = function (a) { var e = a && a.eq && a.eq.wpn, d = e && DB.items[e.id]; return !!(d && (d.isBow || d.ranged)); };
  
  var panelHit = function (a, ranged) { var d = a && a.d; if (!d) return 0; if (ranged == null) ranged = rangedOf(a); return num(ranged ? d.rangedHit : d.meleeHit) + num(d.extraHit); };
  var rawHit = function (a, t, ranged) {
    if (!a || !t) return 0;
    var p = P(), h = panelHit(a, ranged), st = a.statuses;
    if (a === p) h += num(a._skillHitBonus);
    if (st) { if (st.weaken > 0) h -= 2; if (st.disease > 0) h -= 4; if (st.blind > 0) h -= 6; }
    var ac = 0; try { ac = typeof mobEffAC === 'function' ? mobEffAC(t, a === p ? undefined : a) : num(t.ac); } catch (e) { ac = num(t.ac); }
    return num(a.lv || 1) + h - num(t.lv) + ac;
  };
  var hitOver = function (a, t, ranged) { var cap = W.__afkHitHv; if (!cap) return 0; return Math.max(0, Math.floor(rawHit(a, t, ranged) - cap)); };
  var hitBonus = function (a, t, ranged) { return Math.floor(hitOver(a, t, ranged) / STEP) * GAIN; };
  var ER_CAP = function () { var c = W.__afkEvadeCap; if (!c) return 0; return c <= 50 ? c : 50 + (c - 50) * 5; };   
  var erOver = function (a) { var c = ER_CAP(); if (!c || !a || !a.d) return 0; return Math.max(0, Math.floor(num(a.d.er) - c)); };
  var erBonus = function (a) { return Math.floor(erOver(a) / STEP) * GAIN; };
  var PHYS = { melee: 1, ranged: 1, phys: 1 };

  var hooked = false;
  var hook = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || hooked) return;
    hooked = true;
    if (typeof C.damage === 'function') {
      var oD = C.damage;
      C.damage = function (actor, target, amount, opt) {
        var v = oD.apply(this, arguments);
        try {
          if (v > 0 && opt && PHYS[opt.kind] && !opt.inherited && target && target !== P() && target.curHp != null && on() && member(actor)) {
            var b = hitBonus(actor, target, opt.kind === 'ranged' ? true : (opt.kind === 'melee' ? false : null));
            if (b > 0) v = Number(v) + b;
          }
        } catch (e) {}
        return v;
      };
    }
    if (typeof C.finalDR === 'function') {
      var oF = C.finalDR;
      C.finalDR = function (actor) {
        var v = num(oF.apply(this, arguments));
        try { if (on() && member(actor)) v += erBonus(actor); } catch (e) {}
        return v;
      };
    }
  };
  hook();

  
  var curTarget = function () { try { var t = mapState.mobs[mapState.targetIdx]; return t && !t._dead ? t : null; } catch (e) { return null; } };
  var row = function (id, label, anchorRow, before) {
    var el = document.getElementById(id); if (el) return el;
    if (!anchorRow || !anchorRow.parentNode) return null;
    var div = document.createElement('div'); div.id = id + '-row';
    div.innerHTML = '<span>' + label + '</span><strong id="' + id + '">0</strong>';
    anchorRow.parentNode.insertBefore(div, before ? anchorRow : anchorRow.nextSibling);
    return document.getElementById(id);
  };
  var paint = function () {
    var p = P(), erEl = document.getElementById('dt-er'); if (!erEl) return;
    var erRow = erEl.parentNode, show = !!(p && on());
    var h = row('afk-ovf-hit', '\u547d\u4e2d\u6ea2\u51fa', erRow, true), e = row('afk-ovf-er', '\u8ff4\u907f\u6ea2\u51fa', erRow, false);
    [h, e].forEach(function (x) { if (x && x.parentNode) x.parentNode.style.display = show ? '' : 'none'; });
    if (!show) return;
    var t = curTarget(), ranged = rangedOf(p);
    var ho = t ? hitOver(p, t, ranged) : Math.max(0, Math.floor(num(p.lv) + panelHit(p, ranged) - num(p.lv) - W.__afkHitHv));
    var hb = Math.floor(ho / STEP) * GAIN;
    var ht = '+' + hb + ' \u771f\u5be6\u50b7\u5bb3', htit = (t ? '\u5c0d\u76ee\u524d\u76ee\u6a19\uff08' + t.n + '\uff09' : '\u5c0d\u540c\u7b49\u7d1a\u3001\u9632\u79a6 0 \u7684\u602a') + '\uff1a\u547d\u4e2d\u8d85\u904e\u4e0a\u9650 ' + ho + ' \u9ede\uff1b\u6bcf 50 \u9ede\uff0c\u6bcf\u6b21\u6253\u4e2d\u591a 5 \u9ede\u771f\u5be6\u50b7\u5bb3';
    if (h && h.textContent !== ht) h.textContent = ht;
    if (h && h.parentNode.title !== htit) h.parentNode.title = htit;
    var eo = erOver(p), eb = Math.floor(eo / STEP) * GAIN, et = '+' + eb + ' \u6700\u7d42\u6e1b\u50b7', etit = '\u8ff4\u907f\u8d85\u904e ' + ER_CAP() + '\uff08\u8ff4\u907f\u7387 80%\uff09\u7684\u90e8\u5206 ' + eo + ' \u9ede\uff1b\u6bcf 50 \u9ede\uff0c\u6700\u7d42\u6e1b\u50b7 +5';
    if (e && e.textContent !== et) e.textContent = et;
    if (e && e.parentNode.title !== etit) e.parentNode.title = etit;
  };
  
  var abnPct = function (p) {
    var pct = 0;
    try { (typeof WEIGHT_COUNT_SLOTS !== 'undefined' ? WEIGHT_COUNT_SLOTS : []).forEach(function (k) { var e = p.eq && p.eq[k]; var dd = e && DB.items[e.id]; if (dd && dd.abnormalResist) pct += Number(dd.abnormalResist) || 0; }); } catch (e) {}
    pct = Math.min(100, pct);
    try { if (typeof W.__afkDimPanelF === 'function') pct = Math.floor(pct * W.__afkDimPanelF(p)); } catch (e) {}   
    return pct;
  };
  var tit0 = '\u51b0\u51cd\u3001\u6688\u7729\u3001\u9ebb\u75fa\u3001\u7761\u7720\u3001\u7de9\u901f\u3001\u4e2d\u6bd2\u3001\u71d2\u50b7\u3001\u5f31\u5316\u7b49\u8ca0\u9762\u72c0\u614b\u90fd\u6709\u6a5f\u6703\u62b5\u6297\uff1b\u5168\u8eab\u88dd\u5099\u76f8\u52a0\uff0c\u6700\u9ad8 100%\uff08\u500b\u5225\u72c0\u614b\u7684\u62b5\u6297\u53e6\u5916\u52a0\u4e0a\u53bb\uff09';
  var paintAbn = function () {
    var tit = tit0;
    var p = P(), erEl = document.getElementById('dt-er'); if (!p || !erEl) return;
    var a = row('afk-abn-res', '\u7570\u5e38\u72c0\u614b\u62b5\u6297', erEl.parentNode, false); if (!a) return;
    
    var cv = 0; try { var cf = W.__afkCarve && typeof W.__afkCarve.fx === 'function' ? W.__afkCarve.fx(p) : null; cv = cf && cf.abn > 0 ? cf.abn : 0; } catch (e) {}
    if (cv > 0) { if (a.parentNode.title !== tit0) a.parentNode.title = tit0; return; }
    var t = abnPct(p) + '%';
    if (a.textContent !== t) a.textContent = t;

    if (a.parentNode.title !== tit) a.parentNode.title = tit;
  };
  if (typeof W._updateUIImpl === 'function') {
    var oU = W._updateUIImpl;
    W._updateUIImpl = function () { var r = oU.apply(this, arguments); try { paint(); } catch (e) {} try { paintAbn(); } catch (e) {} return r; };
    try { (0, eval)('_updateUIImpl = window._updateUIImpl'); } catch (e) {}
  }
  W.__afkOverflow = { on: on, rawHit: rawHit, hitOver: hitOver, hitBonus: hitBonus, erOver: erOver, erBonus: erBonus, panelHit: panelHit, ER_CAP: ER_CAP, STEP: STEP, GAIN: GAIN, paint: paint, abnPct: abnPct, paintAbn: paintAbn };
})();

}catch(e){try{console.error("[pack] afk-overflow.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'mech1031', name: '\u6230\u9b25\u6a5f\u5236\u8abf\u6574', group: '\u96b1\u85cf\u898f\u5247', seal: true, desc: '\uff08\u5167\u5bb9\u4e0d\u516c\u958b\uff09' });
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var on = function () { if (W.__afkTestNoMech) return false; try { return (!T || T.enabled('mech1031')) && !!(P() && !P().classicMode); } catch (e) { return false; } };
  var mobs = function () { return (typeof mapState !== 'undefined' && mapState && mapState.mobs) || []; };
  var live = function (m) { return !!(m && !m._dead && m.curHp > 0); };
  var clog = function (h) { try { if (!S().ff && typeof logCombat === 'function') logCombat(h, 'magic'); } catch (e) {} };
  var nm = function (m) { try { return '<span class="' + getMobColor(m.lv) + '">' + m.n + '</span>'; } catch (e) { return m.n; } };
  var tag = function (t, c) { return '<span class="font-bold" style="color:' + c + '">\u3010' + t + '\u3011</span>'; };
  var item = function (inst) { return inst && typeof DB !== 'undefined' ? DB.items[inst.id] : null; };
  var tags = function (inst) { try { return inst && typeof getWeaponTags === 'function' ? getWeaponTags(inst.id) : []; } catch (e) { return []; } };
  var PHYS = { melee: 1, ranged: 1, phys: 1 };

  
  var acDebuff = function (m, key, amt, ticks) {
    if (!m) return;
    var b = m._afkAcDb || (m._afkAcDb = {}), cur = b[key];
    if (cur) { cur.until = Math.max(cur.until, tk() + ticks); return; }
    b[key] = { amt: amt, until: tk() + ticks };
    m.ac = (Number(m.ac) || 0) + amt;
  };
  var acStep = function (m) {
    var b = m && m._afkAcDb; if (!b) return;
    Object.keys(b).forEach(function (k) { if (tk() > b[k].until) { m.ac = (Number(m.ac) || 0) - b[k].amt; delete b[k]; } });
  };
  W.__afkAcDebuff = acDebuff;

  
  var DS = { stacks: 5, wait: 200, iv: 50, step: 5, max: 100 }, RES4 = ['resFire', 'resWater', 'resWind', 'resEarth'];
  var full = function (m) {
    var st = m.st || {};
    if (m.bleeds && m.bleeds.length >= DS.stacks) return true;
    if ((st.poison || 0) > 0 && (st.poisonStacks || 0) >= DS.stacks) return true;
    return false;
  };
  var deepStep = function (m, t) {
    if (!m.boss) return;
    if (!full(m)) { m._afkDsFull = 0; return; }
    if (!m._afkDsFull) { m._afkDsFull = t; return; }
    if (t - m._afkDsFull < DS.wait) return;
    var cut = m._afkDsCut || 0; if (cut >= DS.max) return;
    if (m._afkDsNext && t < m._afkDsNext) return;
    m._afkDsNext = t + DS.iv;
    var add = Math.min(DS.step, DS.max - cut);
    RES4.forEach(function (k) { m[k] = (Number(m[k]) || 0) - add; });
    var mr = Number(m.mr) || 0, mrCut = Math.min(add, Math.max(0, mr)); m.mr = mr - mrCut;
    m._afkDsCut = cut + add; m._afkDsMr = (m._afkDsMr || 0) + mrCut;
    if (cut === 0) clog(tag('\u6df1\u8755', '#a3e635') + '\u6bd2\u8840\u6ef2\u9032 ' + nm(m) + ' \u7684\u9aa8\u9ad3\uff0c\u6297\u6027\u8207\u9b54\u9632\u958b\u59cb\u5d29\u89e3\u3002');
  };

  
  var BLUNT = /\u920d\u5668/;
  var dualBlunt = function (a) {
    if (!a || a.cls !== 'warrior' || !a.eq || !a.eq.wpn || !a.eq.offwpn) return false;
    return tags(a.eq.wpn).some(function (x) { return BLUNT.test(x); }) && tags(a.eq.offwpn).some(function (x) { return BLUNT.test(x); });
  };
  var lastHit = function (m) { var h = m && m._afkHitBy; return h && tk() - h.t <= 1 ? h.a : null; };
  var stunScale = function (list) {   
    for (var k = 0; k < list.length; k++) {
      var a = list[k][0], s0 = list[k][1], s1 = a.st ? (a.st.stun || 0) : 0;
      if (s1 > Math.max(0, s0 - 1) && live(a) && !(W.__afkHalted && W.__afkHalted(a)) && dualBlunt(lastHit(a))) a.st.stun = Math.round(s1 * 1.5);
    }
  };

  
  var PH = { chance: 0.10, pct: 0.30, bossChance: 0.05, bossPct: 0.15 };   
  var bowElf = function (a) { var d = a && a.cls === 'elf' && a.eq && item(a.eq.wpn); return !!(d && (d.isBow || (tags(a.eq.wpn) || []).indexOf('\u5f13') >= 0)); };
  var phantomLog = new WeakMap();

  
  var BR = { dur: 100, cd: 450, ac: 50, phys: 1.5, critAdd: 50 };
  var breached = function (m) { return !!(m && m._afkBreachUntil && tk() <= m._afkBreachUntil); };
  var breachStep = function (m, t) {
    if (!m.boss) return;
    var stun = !!(m.st && m.st.stun > 0) || !!(W.__afkHalted && W.__afkHalted(m));
    if (!stun || breached(m) || t < (m._afkBreachCd || 0)) return;
    m._afkBreachUntil = t + BR.dur; m._afkBreachCd = t + BR.cd;
    acDebuff(m, 'breach', BR.ac, BR.dur);
    clog(tag('\u7834\u7dbb', '#fbbf24') + nm(m) + ' \u88ab\u6688\u4f4f\uff0c\u9732\u51fa\u4e86\u7834\u7dbb\uff01');
  };
  
  var critBoost = function (actor, target, kind, c) {
    var d = (actor && actor.d) || {}, add = BR.critAdd / 100;
    if (PHYS[kind]) {
      if (!(c && c.t === target && c.at === tk())) return 1;
      var cd = Math.max(0, Number(kind === 'ranged' ? d.rangedCritDmg : d.meleeCritDmg) || 0) / 100;
      return (1 + cd + add) / (1 + cd);
    }
    if (kind === 'magic') {
      var m = 1 + Math.max(0, Number(d.magicCritDmg) || 0) / 100, p = Math.min(0.8, Math.max(0, Number(d.magicCrit) || 0) / 100);
      return (1 + p * (m + add - 1)) / (1 + p * (m - 1));
    }
    return 1;
  };

  
  var SW = { max: 5, ac: 5, mr: 5, res: 10, dur: 100 }, RES5 = ['resFire', 'resWater', 'resWind', 'resEarth', 'resNone'];
  var swAdd = function (m) {
    var w = m._afkStunWk || (m._afkStunWk = { n: 0, until: 0, mr: 0 });
    w.until = tk() + SW.dur;
    if (w.n >= SW.max) return;
    w.n++;
    m.ac = (Number(m.ac) || 0) + SW.ac;
    var mr = Number(m.mr) || 0, cut = Math.min(SW.mr, Math.max(0, mr)); m.mr = mr - cut; w.mr += cut;
    RES5.forEach(function (k) { m[k] = (Number(m[k]) || 0) - SW.res; });
  };
  var swStep = function (m) {
    var w = m && m._afkStunWk; if (!w || !w.n || tk() <= w.until) return;
    m.ac = (Number(m.ac) || 0) - SW.ac * w.n;
    m.mr = (Number(m.mr) || 0) + w.mr;
    RES5.forEach(function (k) { m[k] = (Number(m[k]) || 0) + SW.res * w.n; });
    m._afkStunWk = null;
  };
  var swScan = function (list) {
    for (var k = 0; k < list.length; k++) {
      var a = list[k][0], s0 = list[k][1], s1 = a.st ? (a.st.stun || 0) : 0;
      if (s1 > Math.max(0, s0 - 1) && live(a)) swAdd(a);
    }
  };

  
  var C = W.AFK_CARD_COMBAT, inner = false;
  var reflected = function (o) { return !!(o && (o.reflection || o.redirected || o.origin === 'reflection' || o.origin === 'self' || o.origin === 'redirect')); };
  var phantom = function (self, actor, target, v) {
    var boss = !!target.boss, ch = boss ? PH.bossChance : PH.chance;
    if (!(Math.random() < ch)) return;
    var amt = Math.floor(v * (boss ? PH.bossPct : PH.pct) * (typeof W.__afkRapidPhantom === 'function' ? W.__afkRapidPhantom() : 1) * (typeof W.__afkPhantomDecay === 'function' ? W.__afkPhantomDecay(actor) : 1)); if (!(amt > 0)) return;   
    var ms = mobs(), hit = 0;
    if (W.giranArea) { var near = W.giranArea(actor, ms, 'magic'); ms = ms.map(function (m) { return near.indexOf(m) >= 0 || m === target ? m : null; }); }   
    inner = true;
    try {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i]; if (!live(m)) continue;
        var v2 = 0; try { v2 = Math.floor(oDmg.call(self, actor, m, amt, { kind: 'ranged', second: true }) || 0); } catch (e) {}
        if (!(v2 > 0)) continue;
        if (m === target) { m._afkPhantomPend = (m._afkPhantomPend || 0) + v2; hit++; continue; }   
        m.curHp -= v2; hit++;
        if (m.curHp <= 0 && typeof killMob === 'function') { var idx = ms.indexOf(m); if (idx >= 0) try { killMob(idx); } catch (e) {} }
      }
    } finally { inner = false; }
    var lt = phantomLog.get(actor) || -1e9;
    if (hit && tk() - lt >= 50) { phantomLog.set(actor, tk()); clog(tag('\u5e7b\u5f71\u7bad', '#67e8f9') + (actor === P() ? '\u4f60' : (actor._allyName || '\u5996\u7cbe')) + ' \u7684\u7bad\u5f71\u4e00\u5206\u70ba\u773e\uff0c\u6383\u904e ' + hit + ' \u500b\u6575\u4eba\u3002'); }
  };
  if (C && typeof C.damage === 'function') {
    var oDmg = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var crit0 = actor && actor._afkCrit;
      var v = oDmg.apply(this, arguments);
      try { if (!inner && v > 0 && opt && opt.kind === 'ranged' && typeof W.__afkTripleArrowMult === 'function') { var tm = W.__afkTripleArrowMult(actor, opt); if (tm < 1) v = Math.max(1, Math.floor(v * tm)); } } catch (e) {}   
      try {
        if (!on() || inner || !(v > 0) || !actor || !actor.cls || !target || reflected(opt)) return v;
        var kind = opt && opt.kind;
        var hb = { a: actor, t: tk() };   
        var hd = Object.getOwnPropertyDescriptor(target, '_afkHitBy');
        if (hd && !hd.enumerable) target._afkHitBy = hb;
        else { if (hd) { try { delete target._afkHitBy; } catch (e) {} } Object.defineProperty(target, '_afkHitBy', { value: hb, writable: true, configurable: true, enumerable: false }); }
        if (kind === 'dot') return v;
        if (breached(target)) {
          if (PHYS[kind]) v *= BR.phys;
          v *= critBoost(actor, target, kind, crit0);
        }
        if (target._afkKsVuln && tk() <= target._afkKsVuln && target.st && target.st.stun > 0) v *= 1.2;   
        v = Math.floor(v);
        if (kind === 'ranged' && !(opt && opt.second) && bowElf(actor)) {
          phantom(this, actor, target, v);
          if (target._afkPhantomPend) { v += target._afkPhantomPend; target._afkPhantomPend = 0; }
        }
      } catch (e) {}
      return v;
    };
  }

  
  var snap = [];
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var t0 = tk(), ms = mobs();
      snap.length = 0;
      if (on()) for (var i = 0; i < ms.length; i++) { var m = ms[i]; if (m && m.st) snap.push([m, m.st.stun || 0]); }
      var r = oTick.apply(this, arguments);
      try {
        var t = tk(); if (t === t0) return r;
        ms = mobs();
        for (var j = 0; j < ms.length; j++) { var x = ms[j]; if (x) { acStep(x); swStep(x); } }
        if (!on()) return r;
        stunScale(snap);
        swScan(snap);
        for (var n = 0; n < ms.length; n++) { var b = ms[n]; if (!live(b)) continue; deepStep(b, t); breachStep(b, t); }
      } catch (e) {}
      return r;
    };
  }

  W.__afkMech1031 = { on: on, full: full, dualBlunt: dualBlunt, bowElf: bowElf, breached: breached, critBoost: critBoost, DS: DS, BR: BR, PH: PH,
    SW: SW, _swAdd: swAdd, _swStep: swStep, _deep: deepStep, _breach: breachStep, _stunScale: stunScale, _acStep: acStep, _inner: function (v) { inner = !!v; } };
})();

}catch(e){try{console.error("[pack] afk-mech1031.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'fix1031', name: '\u4fee\u6b63\uff1a\u907a\u7269\u88dd\u5099\u3001\u63db\u5730\u5716\u63d0\u793a\u3001\u907a\u7269\u6536\u96c6\u518a', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', seal: true,
    desc: '+N \u907a\u7269\u7528\u6307\u4ee4\u88dd\u5099\u4e0d\u518d\u51fa\u932f\uff1b\u62b5\u9054\u6230\u9b25\u5730\u5716\u6642\u6230\u9b25\u65e5\u8a8c\u63d0\u793a\uff1b+N\uff0f\u6607\u83ef\u907a\u7269\u4e5f\u7b97\u9032\u907a\u7269\u6536\u96c6\u518a\uff0c\u958b\u518a\u6642\u88dc\u767b\u9304' });
  var on = function () { return !T || T.enabled('fix1031'); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var rebind = function (name, fn) { W[name] = fn; try { (0, eval)(name + ' = window.' + name); } catch (e) {} };
  var baseId = function (id) { return String(id || '').split('~')[0]; };

  
  var resolveItem = function (it) {
    var p = P(); if (!p) return it;
    if (typeof it === 'string') {
      var id = it;
      it = (p.inv || []).find(function (x) { return x && x.id === id; }) || null;
      if (!it) return null;
    }
    if (it && it.id && !DB.items[it.id] && String(it.id).indexOf('~') >= 0) {
      try { if (W.__afkRelicData && W.__afkRelicData.ensure) W.__afkRelicData.ensure(it.id); } catch (e) {}
    }
    return it;
  };
  if (typeof W.equipItem === 'function') {
    var oEquip = W.equipItem;
    rebind('equipItem', function (item) {
      if (!on()) return oEquip.apply(this, arguments);
      var it = resolveItem(item);
      if (!it || !it.id || !DB.items[it.id]) {
        try { logSys('<span class="text-amber-300">\u627e\u4e0d\u5230\u9019\u4ef6\u7269\u54c1\uff08' + String((item && item.id) || item || '') + '\uff09\uff0c\u7121\u6cd5\u88dd\u5099\u3002</span>'); } catch (e) {}
        return;
      }
      var args = Array.prototype.slice.call(arguments); args[0] = it;
      return oEquip.apply(this, args);
    });
  }

  
  
  [['dragonEquipOk', 'dragon'], ['illusionEquipOk', 'illusion']].forEach(function (x) {
    var o = W[x[0]]; if (typeof o !== 'function') return;
    rebind(x[0], function (d, id) {
      if (on() && d && d.type === 'wpn' && typeof d.req === 'string' && d.req !== 'all' && d.req.split(',').indexOf(x[1]) >= 0) return true;
      return o.apply(this, arguments);
    });
  });

  
  
  
  
  
  var inPrideFloor = function () { try { return /^pride_f\d+/.test(String(mapState.current || '')); } catch (e) { return false; } };
  var clearStaleClimb = function (why) {
    try {
      if (!state.prideClimb || inPrideFloor()) return false;
      if (state.prideRanked && typeof prideRecord === 'function') { try { prideRecord(state.prideFloor || 2); } catch (e) {} }
      state.prideClimb = false; state.prideRanked = false; state.prideFloor = 0; state._prideAdvance = false;
      console.info('[AFK-fix1031] \u6e05\u6389\u6b98\u7559\u7684\u50b2\u6162\u4e4b\u5854\u6500\u767b\u72c0\u614b\uff08' + why + '\uff09');
      return true;
    } catch (e) { return false; }
  };
  if (typeof W.prideOnBossKill === 'function') {
    var oPride = W.prideOnBossKill;
    rebind('prideOnBossKill', function () {
      if (on() && clearStaleClimb('\u4e0d\u5728\u5854\u88e1\u6253\u5012\u982d\u76ee')) return;
      return oPride.apply(this, arguments);
    });
  }
  if (typeof W.changeMap === 'function') {
    var oChangeP = W.changeMap;
    rebind('changeMap', function () {
      var r = oChangeP.apply(this, arguments);
      if (on()) clearStaleClimb('\u63db\u5730\u5716');
      return r;
    });
  }

  
  var leaveOk = false, REFUND = { id: 'mat_crack_core', n: 200 };
  var inDream = function () { try { return !!(state.dreamStar && state.riftRun); } catch (e) { return false; } };
  var askLeave = function (go) {
    var run = function () {
      var was = inDream(); leaveOk = true;
      try { go(); } finally { leaveOk = false; }
      
      try { if (was && !inDream() && P() && !P().dead && DB.items[REFUND.id] && typeof gainItem === 'function') { gainItem(REFUND.id, REFUND.n); logSys('<span class="text-fuchsia-200">\u5922\u5883\u9000\u56de\u4e86 ' + REFUND.n + ' \u9846\u9f9c\u88c2\u4e4b\u6838\u3002</span>'); if (typeof saveGame === 'function') saveGame(); } } catch (e) {}
    };
    var stay = function () { try { if (typeof syncMapSelectors === 'function') syncMapSelectors(); } catch (e) {} };
    var msg = '\u6697\u5922\u661f\u8ff4\u6c92\u6709\u505c\u7559\u734e\u52f5\u2014\u2014\u53ea\u6709\u64ca\u5012\u5922\u5883\u8005\u7684\u6295\u5f71\u624d\u6703\u7559\u4e0b\u6389\u843d\u3002\n\u73fe\u5728\u81ea\u5df1\u96e2\u958b\uff0c\u53ea\u9000\u9084 ' + REFUND.n + ' \u9846\u9f9c\u88c2\u4e4b\u6838\uff08\u5171\u82b1 1000 \u9846\uff09\u3002\n\n\u78ba\u5b9a\u8981\u96e2\u958b\u55ce\uff1f';
    if (W.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u96e2\u958b\u6697\u5922\u661f\u8ff4\uff1f', message: msg, okText: '\u96e2\u958b', cancelText: '\u7559\u4e0b\u4f86', danger: true, onOk: run, onCancel: stay, onDismiss: stay });
    else if (W.confirm(msg)) run(); else stay();
  };
  if (typeof W.riftEvacuate === 'function') {
    var oEvac = W.riftEvacuate;
    rebind('riftEvacuate', function () {
      var self = this, args = arguments;
      if (on() && !leaveOk && inDream()) { askLeave(function () { return oEvac.apply(self, args); }); return; }
      return oEvac.apply(this, arguments);
    });
  }
  if (typeof W.riftEndRun === 'function') {
    var oEnd = W.riftEndRun;
    rebind('riftEndRun', function () {
      if (!on() || !inDream()) return oEnd.apply(this, arguments);
      var t0 = Date.now() - (Number(state.riftStartMs) || Date.now()), oLog = W.logSys, r;
      if (typeof oLog === 'function') W.logSys = function (h) { if (/\u4f60\u96e2\u958b\u4e86\u6642\u7a7a\u88c2\u75d5|\u4f60\u81ea\u5922\u5883\u4e2d\u9192\u8f49/.test(String(h))) return; return oLog.apply(this, arguments); };
      try { r = oEnd.apply(this, arguments); } finally { if (typeof oLog === 'function') W.logSys = oLog; }
      try {
        var tm = typeof fmtPrideTime === 'function' ? fmtPrideTime(Math.max(0, t0)) : '';
        logSys('<span class="font-bold" style="color:#c4b5fd;">\ud83c\udf00 \u4f60\u96e2\u958b\u4e86\u6697\u5922\u661f\u8ff4' + (tm ? '\uff08\u505c\u7559 ' + tm + '\uff09' : '') + '\u3002\u661f\u8ff4\u8a66\u7149\u6c92\u6709\u505c\u7559\u734e\u52f5\uff0c\u53ea\u6709\u64ca\u5012\u5922\u5883\u8005\u7684\u6295\u5f71\u624d\u6703\u7559\u4e0b\u6389\u843d\u3002</span>');
      } catch (e) {}
      return r;
    });
  }

  
  if (typeof W.changeMap === 'function') {
    var oChange = W.changeMap;
    rebind('changeMap', function (force) {
      var self = this, args = arguments;
      if (on() && !force && !leaveOk && inDream()) {
        var tgt = (document.getElementById('map-select') || {}).value;
        if (tgt && tgt !== mapState.current) { askLeave(function () { return oChange.apply(self, args); }); return; }
      }
      var before = (typeof mapState !== 'undefined' && mapState.current) || '';
      var r = oChange.apply(this, arguments);
      try {
        var cur = (typeof mapState !== 'undefined' && mapState.current) || '';
        if (on() && cur && cur !== before && !/^town_/.test(cur) && !(typeof state !== 'undefined' && state.ff) && typeof logCombat === 'function') {
          var nm = (typeof mapDisplayName === 'function' && mapDisplayName(cur)) || cur;
          logCombat('<span class="text-sky-300 font-bold">\u2014\u2014 \u62b5\u9054 ' + nm + ' \u2014\u2014</span>', 'system');
        }
      } catch (e) {}
      return r;
    });
  }

  
  var dexReg = function (i) {
    var p = P(); if (!p || !i || !i.id || typeof RELIC_ITEM_CAT === 'undefined') return false;
    var b = baseId(i.id); if (b === i.id || !RELIC_ITEM_CAT[b]) return false;
    if (!p.relicDex) p.relicDex = {};
    if (p.relicDex[b]) return false;
    p.relicDex[b] = true; return true;
  };
  if (typeof W.registerRelicObtained === 'function') {
    var oReg = W.registerRelicObtained;
    rebind('registerRelicObtained', function (id) {
      var r = oReg.apply(this, arguments);
      try { if (on() && dexReg({ id: id }) && typeof saveRelicDex === 'function') saveRelicDex(); } catch (e) {}
      return r;
    });
  }
  var scanDerived = function (warehouse) {
    var p = P(); if (!p) return;
    var changed = false, reg = function (i) { if (dexReg(i)) changed = true; };
    (p.inv || []).forEach(reg);
    if (p.eq) Object.keys(p.eq).forEach(function (k) { reg(p.eq[k]); });
    try { var w = warehouse || (typeof loadWarehouse === 'function' ? loadWarehouse() : null); if (w && Array.isArray(w.items)) w.items.forEach(reg); } catch (e) {}
    if (changed && typeof saveRelicDex === 'function') saveRelicDex();
  };
  if (typeof W.ensureRelicDex === 'function') {
    var oEnsure = W.ensureRelicDex;
    rebind('ensureRelicDex', function (warehouse) {
      var r = oEnsure.apply(this, arguments);
      try { if (on()) scanDerived(warehouse); } catch (e) {}
      return r;
    });
  }
  if (typeof W.openRelicBook === 'function') {
    var oOpen = W.openRelicBook;
    rebind('openRelicBook', function () {
      try { if (on() && typeof ensureRelicDex === 'function') ensureRelicDex(); } catch (e) {}
      return oOpen.apply(this, arguments);
    });
  }

  
  var lvRange = function (d) { return d ? { min: Number(d.ttmiMinLevel) || 0, max: Number(d.ttmiMaxLevel) || 0 } : { min: 0, max: 0 }; };
  var lvText = function (r) { return (r.min ? 'Lv.' + r.min + ' \u4ee5\u4e0a' : '') + (r.min && r.max ? '\u3001' : '') + (r.max ? 'Lv.' + r.max + ' \u4ee5\u4e0b' : ''); };
  W.__afkEquipReqText = function (d) { var r = lvRange(d); return (r.min || r.max) ? '\u9650\u5236\u7b49\u7d1a\uff1a' + lvText(r) : ''; };
  W.__afkEquipWhy = function (item, short) {
    try {
      var p = P(), d = item && DB.items[item.id]; if (!p || !d) return '';
      var r = lvRange(d), lv = Number(p.lv) || 0;
      if ((r.min && lv < r.min) || (r.max && lv > r.max)) {
        if (short) return r.min && lv < r.min ? 'Lv.' + r.min + ' \u624d\u80fd\u88dd\u5099' : 'Lv.' + r.max + ' \u4ee5\u4e0b\u624d\u80fd\u88dd\u5099';
        return '\u9650\u5236\u7b49\u7d1a ' + lvText(r) + '\uff08\u76ee\u524d Lv.' + lv + '\uff09';
      }
      if (!d.reqAvatar && typeof d.req === 'string' && d.req !== 'all' && d.req.split(',').indexOf(p.cls) < 0) return '\u8077\u696d\u4e0d\u7b26';
    } catch (e) {}
    return '';
  };

  
  var clanHeal = function (why) {
    try {
      var p = P();
      if (!on() || !p || p.cls !== 'royal' || typeof clanGetModeInfo !== 'function' || typeof clanScanRoles !== 'function' || typeof clanRoleId !== 'function') return false;
      var info = clanGetModeInfo(p); if (!info) return false;
      var mode = typeof clanModeKey === 'function' ? clanModeKey(p) : 'normal';
      try { _clanScanCache = { mode: null, at: 0, roles: null }; } catch (e) {}
      var roles = clanScanRoles(mode);
      if (roles.some(function (r) { return r.id === info.leaderId && r.player && r.player.cls === 'royal'; })) return false;   
      var me = clanRoleId(p); if (!me) return false;
      var res = _clanWithLock(function (st) {
        var m = st.modes[mode]; if (!m || m.leaderId !== info.leaderId) return { commit: false, error: '\u8840\u76df\u8cc7\u6599\u5df2\u8b8a\u66f4' };
        m.leaderId = me; return {};
      });
      if (!res || !res.ok) return false;
      try { _clanScanCache = { mode: null, at: 0, roles: null }; } catch (e) {}
      try { logSys('<span class="text-amber-300 font-bold">\u8840\u76df\u300c' + (info.name || '') + '\u300d\u539f\u672c\u7684\u76df\u4e3b\u89d2\u8272\u5df2\u7d93\u627e\u4e0d\u5230\u4e86\uff08\u53ef\u80fd\u88ab\u522a\u9664\u3001\u8986\u84cb\uff0c\u6216\u5f9e\u5099\u4efd\u532f\u5165\u6210\u65b0\u7684\u8eab\u5206\uff09\uff0c\u7531\u4f60\u63a5\u4efb\u76df\u4e3b\u3002</span><span class="text-slate-300">\u8840\u76df\u540d\u7a31\u3001\u57ce\u5821\u8207\u6210\u54e1\u8ca2\u737b\u90fd\u4e0d\u8b8a\u3002</span>'); } catch (e) {}
      return true;
    } catch (e) { return false; }
  };
  if (typeof W.clanCanSiege === 'function') {
    var oCan = W.clanCanSiege;
    rebind('clanCanSiege', function (p) {
      var r = oCan.apply(this, arguments);
      if (!r && (!p || p === P()) && clanHeal('siege')) r = oCan.apply(this, arguments);
      return r;
    });
  }
  if (typeof W.loadGame === 'function') {
    var oLoadC = W.loadGame;
    rebind('loadGame', function () { var r = oLoadC.apply(this, arguments); setTimeout(function () { clanHeal('load'); }, 1500); return r; });
  }

  
  if (typeof W.killMob === 'function') {
    var oKillM = W.killMob, mqTold = Object.create(null);
    rebind('killMob', function (idx) {
      var p = P(), m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null, check = false;
      try { check = !!(on() && p && m && !m._dead && typeof MASTERY_DATA !== 'undefined' && MASTERY_DATA[p.cls] && m.n === MASTERY_DATA[p.cls].boss); } catch (e) {}
      var had = check && (p.inv || []).some(function (i) { return i && i.id === 'item_mastery_proof'; });
      var r = oKillM.apply(this, arguments);
      try {
        if (check && !had && !(p.inv || []).some(function (i) { return i && i.id === 'item_mastery_proof'; })) {
          var why = p.classicMode ? '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u7cbe\u901a\u4efb\u52d9\u3002'
            : p.masteryQuest === 'done' ? '\u9019\u500b\u89d2\u8272\u5df2\u7d93\u5b8c\u6210\u7cbe\u901a\u4efb\u52d9\u4e86\uff08\u7cbe\u901a\u4e4b\u8b49\u53ea\u5728\u4efb\u52d9\u9032\u884c\u4e2d\u6389\uff09\u3002'
            : (p.lv || 1) < 50 ? '\u7cbe\u901a\u4efb\u52d9\u8981 Lv50 \u4ee5\u4e0a\u624d\u80fd\u63a5\u3002'
            : p.masteryQuest !== 'active' ? '\u9019\u500b\u89d2\u8272\u9084\u6c92\u5411\u5a01\u9813\u6751\u7684\u300c\u6f22\u300d\u63a5\u4e0b\u7cbe\u901a\u4efb\u52d9\u2014\u2014\u7cbe\u901a\u4efb\u52d9\u662f\u6bcf\u500b\u89d2\u8272\u5404\u81ea\u7684\uff0c\u63db\u89d2\u8272\u8981\u91cd\u65b0\u63a5\u3002'
            : '';
          var key = (p.enSeed || '') + '|' + why;
          if (why && !mqTold[key]) { mqTold[key] = 1; logSys('<span class="text-amber-300">\u6253\u5012\u4e86' + m.n + '\uff0c\u4f46\u6c92\u6709\u62ff\u5230\u7cbe\u901a\u4e4b\u8b49\uff1a' + why + '</span>'); }
          if (!why && p.masteryQuest === 'active' && !p.classicMode && (p.lv || 1) >= 50) {
            
            var ctx = { cls: p.cls, lv: p.lv, quest: p.masteryQuest, inv: (p.inv || []).length, mob: m.n, map: (typeof mapState !== 'undefined' && mapState.current) || '', ff: !!(typeof state !== 'undefined' && state.ff) };
            var got = null; try { got = gainItem('item_mastery_proof', 1); } catch (e) { ctx.err = String(e && e.message || e); }
            if (!(p.inv || []).some(function (i) { return i && i.id === 'item_mastery_proof'; })) { p.inv.push({ id: 'item_mastery_proof', cnt: 1, en: 0, uid: 'mq' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6) }); ctx.pushed = true; }
            try { console.warn('[AFK-fix1031] \u7cbe\u901a\u4e4b\u8b49\u88dc\u767c', ctx, got); } catch (e) {}
            logSys('<span class="text-amber-300 font-bold">\u2726 \u4f60\u5f9e\u5f37\u6575\u7684\u6b98\u9ab8\u4e2d\u62fe\u8d77\u4e86\u300c\u7cbe\u901a\u4e4b\u8b49\u300d\u2014\u2014\u56de\u5a01\u9813\u6751\u627e\u6f22\u5427\u3002</span><span class="text-slate-400">\uff08\u88dc\u767c\uff09</span>');
            try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
          }
        } else if (check && had) {
          var k2 = (p.enSeed || '') + '|had';
          if (!mqTold[k2]) { mqTold[k2] = 1; var lk = (p.inv || []).some(function (i) { return i && i.id === 'item_mastery_proof' && i.lock; }); logSys('<span class="text-amber-300">\u4f60\u8eab\u4e0a\u5df2\u7d93\u6709\u4e00\u679a\u7cbe\u901a\u4e4b\u8b49' + (lk ? '\uff08\u4e0a\u9396\u4e2d\uff0c\u8981\u5148\u89e3\u9396\u624d\u80fd\u4ea4\u4ed8\uff09' : '') + '\uff0c\u4e0d\u6703\u518d\u6389\u7b2c\u4e8c\u679a\uff1b\u56de\u5a01\u9813\u6751\u4ea4\u7d66\u6f22\u5427\u3002</span>'); }
        }
      } catch (e) {}
      return r;
    });
  }

  
  
  
  var QC = { t: -1, l: -1, m: null };
  var wrapAllyLoot = function () {
    var o = W._allyQuestLootCount; if (typeof o !== 'function' || o.__afkBag) return;
    var f = function (ally, id) {
      var a = o.apply(this, arguments), b = 0;
      
      try { if (typeof questCountId === 'function') { var tk = (typeof state !== 'undefined' && state.ticks) || 0, il = (typeof player !== 'undefined' && player.inv) ? player.inv.length : 0; if (QC.t !== tk || QC.l !== il) { QC.t = tk; QC.l = il; QC.m = Object.create(null); } b = QC.m[id] != null ? QC.m[id] : (QC.m[id] = Number(questCountId(id)) || 0); } } catch (e) {}
      return Math.max(a, b);
    };
    f.__afkBag = true; W._allyQuestLootCount = f; try { (0, eval)('_allyQuestLootCount = window._allyQuestLootCount'); } catch (e) {}
  };
  wrapAllyLoot(); W.addEventListener('load', wrapAllyLoot);

  
  
  var witchCount = function (who, isAlly) {
    if (!who || !who._setWitch5) return;
    who._witchResCnt = (who._witchResCnt || 0) + 1;
    if (who._witchResCnt < 5) return;
    who._witchResCnt = 0;
    var sk = DB.skills && DB.skills['sk_blizzard']; if (!sk) return;
    if (isAlly) { if (typeof allyStormTick === 'function') allyStormTick(who, sk, true); }
    else if (typeof stormBuffTick === 'function') stormBuffTick(sk, true);
  };
  var resoWpn = function (e) { try { var w = e && e.eq && e.eq.wpn; return !!(w && typeof isResonanceWeapon === 'function' && isResonanceWeapon(w.id)); } catch (e2) { return false; } };
  var wrapWitch = function () {
    var o1 = W.procMagicStrike;
    if (typeof o1 === 'function' && !o1.__afkWitch) {
      W.procMagicStrike = function (t, isSpread) { var r = o1.apply(this, arguments); try { var p = player; if (!isSpread && p && p._setWitch5 && !p.classicMode && resoWpn(p) && typeof hasMastery === 'function' && hasMastery('m_strike')) witchCount(p, false); } catch (e) {} return r; };
      W.procMagicStrike.__afkWitch = true; try { (0, eval)('procMagicStrike = window.procMagicStrike'); } catch (e) {}
    }
    var o2 = W._allyMagicStrikeHit;
    if (typeof o2 === 'function' && !o2.__afkWitch) {
      W._allyMagicStrikeHit = function (ally) { var r = o2.apply(this, arguments); try { if (ally && ally._setWitch5 && !ally.classicMode && resoWpn(ally) && typeof allyHasMastery === 'function' && allyHasMastery(ally, 'm_strike')) witchCount(ally, true); } catch (e) {} return r; };
      W._allyMagicStrikeHit.__afkWitch = true; try { (0, eval)('_allyMagicStrikeHit = window._allyMagicStrikeHit'); } catch (e) {}
    }
  };
  wrapWitch(); W.addEventListener('load', wrapWitch);

  W.__afkFix1031 = { clanHeal: clanHeal, resolveItem: resolveItem, baseId: baseId, scanDerived: scanDerived };
})();

}catch(e){try{console.error("[pack] afk-fix1031.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
window.AFK_ART_V3_DATA={"version":3,"canvas":[212,196],"ground":[106,145],"counts":{"idle":12,"walk":8,"attack":8,"skill":8,"hurt":4,"death":12},"characters":[{"id":"form-001","name":"\u795e\u8a71\u30fb\u5df4\u5217\u65af","tier":"mythic","wing":null},{"id":"form-002","name":"\u795e\u8a71\u30fb\u827e\u8389\u7d72","tier":"mythic","wing":null},{"id":"form-003","name":"\u795e\u8a71\u30fb\u5438\u8840\u9b3c","tier":"mythic","wing":null},{"id":"form-004","name":"\u795e\u8a71\u30fb\u708e\u9b54","tier":"mythic","wing":null},{"id":"form-005","name":"\u795e\u8a71\u30fb\u9ed1\u6697\u5de1\u5b88","tier":"mythic","wing":null},{"id":"form-006","name":"\u795e\u8a71\u30fb\u9ed1\u6697\u6cd5\u5e2b","tier":"mythic","wing":null},{"id":"form-007","name":"\u795e\u8a71\u30fb\u9ed1\u6697\u9a0e\u58eb","tier":"mythic","wing":null},{"id":"form-008","name":"\u795e\u8a71\u30fb\u9280\u5149\u5de1\u5b88","tier":"mythic","wing":null},{"id":"form-009","name":"\u795e\u8a71\u30fb\u9280\u5149\u6cd5\u5e2b","tier":"mythic","wing":null},{"id":"form-010","name":"\u795e\u8a71\u30fb\u9280\u5149\u9a0e\u58eb","tier":"mythic","wing":null},{"id":"form-011","name":"\u795e\u8a71\u30fb\u9a0e\u58eb\u8303\u5fb7","tier":"mythic","wing":null},{"id":"form-012","name":"\u795e\u8a71\u30fb\u60e1\u9b54","tier":"mythic","wing":null},{"id":"form-013","name":"\u795e\u8a71\u30fb\u9ec3\u91d1\u5de1\u5b88","tier":"mythic","wing":null},{"id":"form-014","name":"\u795e\u8a71\u30fb\u9ec3\u91d1\u6cd5\u5e2b","tier":"mythic","wing":null},{"id":"form-015","name":"\u795e\u8a71\u30fb\u9ec3\u91d1\u9a0e\u58eb","tier":"mythic","wing":null},{"id":"form-016","name":"\u795e\u8a71\u30fb\u767d\u91d1\u5de1\u5b88","tier":"mythic","wing":null},{"id":"form-017","name":"\u795e\u8a71\u30fb\u767d\u91d1\u6cd5\u5e2b","tier":"mythic","wing":null},{"id":"form-018","name":"\u795e\u8a71\u30fb\u767d\u91d1\u9a0e\u58eb","tier":"mythic","wing":null},{"id":"form-019","name":"\u795e\u8a71\u30fb\u6b7b\u4ea1","tier":"mythic","wing":null},{"id":"form-020","name":"\u795e\u8a71\u30fb\u53cd\u738b\u80af\u6069","tier":"mythic","wing":null},{"id":"form-021","name":"\u795e\u8a71\u30fb\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58eb","tier":"mythic","wing":null},{"id":"form-022","name":"\u795e\u8a71\u30fb\u8389\u7d72\u5b89","tier":"mythic","wing":null},{"id":"form-023","name":"\u795e\u8a71\u30fb\u711a\u7130\u6b7b\u4ea1\u9a0e\u58eb","tier":"mythic","wing":null},{"id":"form-024","name":"\u795e\u8a71\u30fb\u9ec3\u91d1\u6b7b\u4ea1\u9a0e\u58eb","tier":"mythic","wing":null},{"id":"form-025","name":"\u795e\u8a71\u30fb\u96f7\u9706\u6b7b\u4ea1\u9a0e\u58eb","tier":"mythic","wing":null},{"id":"form-026","name":"\u795e\u8a71\u30fb\u95c7\u9ed1\u6b7b\u4ea1\u9a0e\u58eb","tier":"mythic","wing":null},{"id":"form-027","name":"\u795e\u8a71\u30fb\u771f\u590f\u7d0d","tier":"mythic","wing":null},{"id":"form-028","name":"\u795e\u8a71\u30fb\u4f0a\u8a69\u8482","tier":"mythic","wing":null},{"id":"form-029","name":"\u795e\u8a71\u30fb\u683c\u5229\u7279","tier":"mythic","wing":null},{"id":"form-030","name":"\u795e\u8a71\u30fb\u7279\u7f85\u65af","tier":"mythic","wing":null},{"id":"form-031","name":"\u795e\u8a71\u30fb\u55ac","tier":"mythic","wing":null},{"id":"form-032","name":"\u795e\u8a71\u30fb\u7d72\u8389\u5b89","tier":"mythic","wing":null},{"id":"form-033","name":"\u5929\u4e0a\u30fb\u66d9\u5149\u8056\u9a0e","tier":"celestial","wing":null},{"id":"form-034","name":"\u5929\u4e0a\u30fb\u6708\u7fbd\u795e\u5f13","tier":"celestial","wing":null},{"id":"form-035","name":"\u5929\u4e0a\u30fb\u71be\u5149\u8056\u8ce2","tier":"celestial","wing":null},{"id":"form-036","name":"\u5929\u4e0a\u30fb\u5929\u7a79\u528d\u8056","tier":"celestial","wing":null},{"id":"form-037","name":"\u5929\u4e0a\u30fb\u96f7\u9706\u5929\u5c07","tier":"celestial","wing":null},{"id":"form-038","name":"\u5929\u4e0a\u30fb\u91d1\u8f1d\u5b88\u8b77","tier":"celestial","wing":null},{"id":"form-039","name":"\u5929\u4e0a\u30fb\u711a\u5929\u6230\u795e","tier":"celestial","wing":null},{"id":"form-040","name":"\u5929\u4e0a\u30fb\u591c\u5e55\u5929\u5203","tier":"celestial","wing":null},{"id":"form-041","name":"\u5929\u4e0a\u30fb\u5929\u5f8b\u88c1\u6c7a","tier":"celestial","wing":null},{"id":"form-042","name":"\u5929\u4e0a\u30fb\u661f\u6d77\u9b54\u5c0e","tier":"celestial","wing":null},{"id":"form-043","name":"\u5929\u4e0a\u30fb\u96f2\u7aef\u528d\u8c6a","tier":"celestial","wing":null},{"id":"form-044","name":"\u5929\u4e0a\u30fb\u5929\u7fbd\u7375\u661f","tier":"celestial","wing":null},{"id":"form-045","name":"\u5929\u4e0a\u30fb\u5929\u5f71\u5fcd\u795e","tier":"celestial","wing":null},{"id":"form-046","name":"\u5929\u4e0a\u30fb\u5929\u547d\u9670\u967d","tier":"celestial","wing":null},{"id":"form-047","name":"\u5929\u4e0a\u30fb\u66e6\u5149\u5c04\u624b","tier":"celestial","wing":null},{"id":"form-048","name":"\u5929\u4e0a\u30fb\u5929\u7c5f\u6cd5\u5e2b","tier":"celestial","wing":null},{"id":"form-049","name":"\u5929\u4e0a\u30fb\u5929\u96f7\u6b66\u58eb","tier":"celestial","wing":null},{"id":"form-050","name":"\u5929\u4e0a\u30fb\u5929\u5a01\u5927\u540d","tier":"celestial","wing":null},{"id":"form-051","name":"\u5929\u4e0a\u30fb\u5929\u5f13\u59ec\u6b66","tier":"celestial","wing":null},{"id":"form-052","name":"\u5929\u4e0a\u30fb\u84bc\u7a79\u62f3\u8056","tier":"celestial","wing":null},{"id":"form-053","name":"\u5929\u4e0a\u30fb\u5929\u72fc\u738b","tier":"celestial","wing":null},{"id":"form-054","name":"\u6642\u7a7a\u30fb\u6c38\u52ab\u9a0e\u58eb","tier":"spacetime","wing":null},{"id":"form-055","name":"\u6642\u7a7a\u30fb\u88c2\u661f\u7375\u624b","tier":"spacetime","wing":null},{"id":"form-056","name":"\u6642\u7a7a\u30fb\u842c\u8c61\u5148\u77e5","tier":"spacetime","wing":null},{"id":"form-057","name":"\u6642\u7a7a\u30fb\u865b\u7a7a\u528d\u5e1d","tier":"spacetime","wing":null},{"id":"form-058","name":"\u6642\u7a7a\u30fb\u9006\u6642\u96f7\u9706","tier":"spacetime","wing":null},{"id":"form-059","name":"\u6642\u7a7a\u30fb\u7d42\u7109\u5b88\u9580","tier":"spacetime","wing":null},{"id":"form-060","name":"\u6642\u7a7a\u30fb\u6642\u7802\u66b4\u541b","tier":"spacetime","wing":null},{"id":"form-061","name":"\u6642\u7a7a\u30fb\u8f2a\u8ff4\u528d\u9b3c","tier":"spacetime","wing":null},{"id":"form-062","name":"\u6642\u7a7a\u30fb\u6b21\u5143\u88c1\u5224","tier":"spacetime","wing":null},{"id":"form-063","name":"\u6642\u7a7a\u30fb\u6df7\u6c8c\u9b54\u5c0a","tier":"spacetime","wing":null},{"id":"form-064","name":"\u6642\u7a7a\u30fb\u6642\u7a7a\u528d\u8c6a","tier":"spacetime","wing":null},{"id":"form-065","name":"\u6642\u7a7a\u30fb\u661f\u754c\u5f13\u795e","tier":"spacetime","wing":null},{"id":"form-066","name":"\u6642\u7a7a\u30fb\u6c38\u591c\u5fcd\u7687","tier":"spacetime","wing":null},{"id":"form-067","name":"\u6642\u7a7a\u30fb\u6642\u4e4b\u5deb\u5973","tier":"spacetime","wing":null},{"id":"form-068","name":"\u767d\u7f8a\u5ea7\u8056\u8863","tier":"samsara","wing":"aries"},{"id":"form-069","name":"\u91d1\u725b\u5ea7\u8056\u8863","tier":"samsara","wing":"taurus"},{"id":"form-070","name":"\u96d9\u5b50\u5ea7\u8056\u8863","tier":"samsara","wing":"gemini"},{"id":"form-071","name":"\u5de8\u87f9\u5ea7\u8056\u8863","tier":"samsara","wing":"cancer"},{"id":"form-072","name":"\u7345\u5b50\u5ea7\u8056\u8863","tier":"samsara","wing":"leo"},{"id":"form-073","name":"\u8655\u5973\u5ea7\u8056\u8863","tier":"samsara","wing":"virgo"},{"id":"form-074","name":"\u5929\u79e4\u5ea7\u8056\u8863","tier":"samsara","wing":"libra"},{"id":"form-075","name":"\u5929\u880d\u5ea7\u8056\u8863","tier":"samsara","wing":"scorpio"},{"id":"form-076","name":"\u5c04\u624b\u5ea7\u8056\u8863","tier":"samsara","wing":"sagittarius"},{"id":"form-077","name":"\u6469\u7faf\u5ea7\u8056\u8863","tier":"samsara","wing":"capricorn"},{"id":"form-078","name":"\u6c34\u74f6\u5ea7\u8056\u8863","tier":"samsara","wing":"aquarius"},{"id":"form-079","name":"\u96d9\u9b5a\u5ea7\u8056\u8863","tier":"samsara","wing":"pisces"},{"id":"form-080","name":"\u6642\u7a7a\u30fb\u652f\u914d\u8005\u5409\u723e\u5854\u65af","tier":"spacetime","wing":null}]};
}catch(e){try{console.error("[pack] art-v3/game-data.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function(W){'use strict';
  var D=W.AFK_ART_V3_DATA,T=W.AFK_TOGGLES;
  if(!D||typeof W._actorBattleForm!=='function'||typeof ANIM_MANIFEST==='undefined')return;
  if(false&&T){T.register({id:'art-v3',name:'GPT\u65b0\u7f8e\u8853',desc:'GPT \u91cd\u65b0\u7e6a\u88fd\u7684\u7f8e\u8853\uff1a\u795e\u8a71\u3001\u5929\u4e0a\u3001\u6642\u7a7a\u8207\u5341\u4e8c\u8056\u8863\u7684\u8b8a\u8eab\u52d5\u756b\uff0c29 \u96bb\u65b0\u602a\u7269\u7684\u5c08\u5c6c\u52d5\u756b\uff0c\u4ee5\u53ca 837 \u4ef6\u88dd\u5099\u5716\u793a\u7684\u5149\u5f71\u4fee\u88dc\uff08\u53ea\u63db\u5916\u89c0\uff0c\u4e0d\u5f71\u97ff\u80fd\u529b\u8207\u5b58\u6a94\uff09\u3002',group:'\u904a\u6232\u4ecb\u9762'});    T.register({id:'art-v3-wings',name:'\u8056\u8863\u661f\u5ea7\u7fc5\u8180',desc:'GPT\u65b0\u7f8e\u8853\u7684\u5341\u4e8c\u8056\u8863\u986f\u793a\u661f\u5ea7\u7fc5\u8180\uff08\u5c01\u5370\u6216\u5728\u526f\u672c\u4e2d\u4e0d\u986f\u793a\uff09\u3002',group:'\u904a\u6232\u4ecb\u9762',parent:'art-v3'});}
  function enabled(){return false;}  
  var byName=Object.create(null),directions=['right','left','rear'];
  D.characters.forEach(function(c){
    byName[c.name]=c;byName['\u8f2a\u8ff4\u30fb'+c.name]=c;
    directions.forEach(function(dir){[false,true].forEach(function(wing){
      if(wing&&!c.wing)return;
      var folder=c.id+'-'+dir+(wing?'-wing':''),entry={};
      Object.keys(D.counts).forEach(function(a){entry[a+'_']=D.counts[a];});
      ANIM_MANIFEST['art-v3/frames/'+folder]=entry;
      if(typeof PM_CROWN_ANCHOR!=='undefined')PM_CROWN_ANCHOR['afk-v3-'+folder]=[D.ground[0],D.canvas[1]-D.ground[1]+80];
    });});
  });
  function active(actor){
    if(!enabled()||!actor)return null;
    var f=actor._setPoly||((actor.buffs&&actor.buffs.poly>0)?actor.poly:null);
    if(!f||!f.n||f.keepClassAppearance)return null;
    if(f.cardAscensionId&&T&&!T.enabled('card-ascension'))return null;
    return byName[f.n]||null;
  }
  function showWings(actor,c){
    if(!c.wing||(T&&!T.enabled('art-v3-wings')))return false;
    var f=actor._setPoly||actor.poly,A=W.AFK_CARD_ASCENSION,C=W.AFK_CARD_COMBAT;
    if(f&&f.cardAscensionId&&A&&A.sealed&&A.sealed(f.cardAscensionId,actor))return false;
    if(C&&C.inDungeon&&C.inDungeon())return false;
    return true;
  }
  var oldForm=W._actorBattleForm;
  W._actorBattleForm=function(actor,allyGroup){
    var c=active(actor);if(!c)return oldForm.apply(this,arguments);
    if(typeof W.__afkHolyClothForm==='function'){var hf=W.__afkHolyClothForm(actor,c.name);if(hf)return hf;}    
    var s=typeof _animDirSfx==='function'?_animDirSfx(actor._faceD==null?2:actor._faceD,false):'',dir=s==='F'?'rear':s==='2'?'left':'right';
    var folder=c.id+'-'+dir+(showWings(actor,c)?'-wing':'');
    return {key:'morph:afk-v3-'+folder,domKey:'morph:afk-v3-'+c.id,base:'art-v3/frames/'+folder+'/',wpn:null};
  };
  
  var oldMorph=W._actorMorphName;
  if(typeof oldMorph==='function')W._actorMorphName=function(actor){var c=active(actor);return c?c.name:oldMorph.apply(this,arguments);};
  if(typeof MORPH_ANIM_3DIR!=='undefined')D.characters.forEach(function(c){MORPH_ANIM_3DIR.add(c.name);});
  var oldThumb=W.__afkFormThumb;
  if(typeof oldThumb==='function')W.__afkFormThumb=function(name,on){
    var c=enabled()&&byName[name];if(!c)return oldThumb.apply(this,arguments);
    return '<span class="afk-v3-thumb" style="display:inline-block;width:100%;height:112px;overflow:hidden;'+(on?'':'opacity:.42;filter:grayscale(1);')+'"><img alt="" loading="lazy" width="212" height="196" style="width:212px;height:196px;max-width:none;image-rendering:pixelated;position:relative;left:50%;transform:translateX(-50%);margin-top:-36px" src="art-v3/frames/'+c.id+'-right'+(c.wing&&(!T||T.enabled('art-v3-wings'))?'-wing':'')+'/idle_0.png"></span>';
  };
  W.AFK_ART_V3={version:3,count:D.characters.length,active:active};
})(window);

}catch(e){try{console.error("[pack] afk-art-v3.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'batchopen', name: '\u79ae\u76d2\u4e00\u6b21\u958b\u591a\u500b', group: '\u904a\u6232\u4ecb\u9762',
    desc: '\u7269\u54c1\u8996\u7a97\u591a\u300c\u958b 10 \u500b\u300d\u300c\u5168\u90e8\u958b\u555f\u300d\uff1a\u79ae\u76d2\u3001\u888b\u5b50\u3001\u5bf6\u7bb1\u4e00\u6b21\u958b\u5b8c\uff0c\u6700\u5f8c\u5217\u51fa\u7e3d\u5171\u62ff\u5230\u7684\u6771\u897f' });
  if (T && !T.enabled('batchopen')) return;
  if (typeof W.openModal !== 'function' || typeof W.useItem !== 'function') { console.warn('[AFK-batchopen] \u627e\u4e0d\u5230\u7269\u54c1\u8996\u7a97\uff0c\u7565\u904e'); return; }

  var EFFS = { doll_bag: 1, doll_box_high: 1, osiris_box: 1, afk_runebox: 1, afk_matgift: 1,
    
    afk_pet_pack: 1, afk_paragon_potion: 1,     expsoul: 1, panacea: 1, afk_pack: 1, afk_we_bag: 1, afk_rb_box: 1, card: 1, afk_pcard: 1, afk_star_elixir: 1, pride_unseal: 1 };   
  var eligible = function (d) { return !!d && !d.noUse && ((d.ttmiAction === 'box' && !d.ttmiBoxCooldown) || d.ttmiAction === 'exchange' || !!EFFS[d.eff]); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var counts = function (p) { var m = {}; (p.inv || []).forEach(function (it) { if (it && it.id) m[it.id] = (m[it.id] || 0) + (it.cnt || 1); }); return m; };
  var running = false, stopReq = false, SLICE = 25;
  var now = function () { return (W.performance && performance.now) ? performance.now() : Date.now(); };
  var QUIET = ['renderTabs', 'updateUI', 'saveGame', 'logSys'];

  var run = function (uid, want) {
    var p = P(); if (!p || running) return;
    var it = p.inv.find(function (x) { return x.uid === uid; }), d = it && DB.items[it.id];
    if (!it || !eligible(d) || it.lock) return;
    if (p.dead) { try { logSys('\u6b7b\u4ea1\u72c0\u614b\u7121\u6cd5\u4f7f\u7528\u9053\u5177\uff0c\u8acb\u5148\u5fa9\u6d3b\u3002'); } catch (e) {} return; }
    var id = it.id, total = Math.min(want, it.cnt || 1), done = 0;
    var before = counts(p), gold0 = Number(p.gold) || 0, saved = {}, lastMsg = '';
    running = true; stopReq = false;
    
    var box0 = document.getElementById('modal-actions');
    var btns = box0 ? box0.querySelectorAll('button, input') : document.querySelectorAll('[data-afk-bo]');
    btns.forEach(function (b) { if (!/\u95dc\u9589/.test(b.textContent || '')) b.disabled = true; });
    var label = document.querySelector('[data-afk-bo="all"]'), ten = document.querySelector('[data-afk-bo="10"]');
    if (ten && want > 10) { ten.disabled = false; ten.textContent = '\u505c\u6b62'; ten.setAttribute('onclick', 'afkBatchOpen.stop()'); }
    var quiet = function (on) {
      QUIET.forEach(function (k) {
        if (on) { saved[k] = W[k]; W[k] = k === 'logSys' ? function (h) { lastMsg = h; } : function () {}; }
        else if (saved[k]) W[k] = saved[k];
      });
    };
    var finish = function () {
      quiet(false); running = false;
      var after = counts(p), gains = [];
      Object.keys(after).forEach(function (k) { if (k === id) return; var dv = after[k] - (before[k] || 0); if (dv > 0) gains.push([k, dv]); });
      gains.sort(function (a, b) { return b[1] - a[1]; });
      var gold = (Number(p.gold) || 0) - gold0;
      var list = gains.map(function (g) { var dd = DB.items[g[0]] || {}; return '<span class="' + (dd.c || 'text-slate-200') + '">' + esc(dd.n || g[0]) + '</span> ×' + g[1].toLocaleString(); });
      if (gold > 0) list.unshift('<span class="text-yellow-300">\u91d1\u5e63</span> ×' + gold.toLocaleString());
      try {
        var custom = W.__afkBatchMsg && W.__afkBatchMsg[d.eff];
        if (typeof custom === 'function') { if (done > 0) logSys(custom(done) + (done < total && lastMsg ? '<span class="text-slate-400">\uff08' + String(lastMsg).replace(/<[^>]+>/g, '') + '\uff09</span>' : '')); else if (lastMsg) logSys(lastMsg); }
        else logSys('\u958b\u555f\u4e86 <span class="' + (d.c || 'text-amber-200') + ' font-bold">' + esc(d.n) + '</span> ×' + done.toLocaleString() + '\uff1a' + (list.length ? list.join('\u3001') : '\u6c92\u6709\u62ff\u5230\u6771\u897f') + '\u3002'
          + (done < total && lastMsg ? '<span class="text-slate-400">\uff08\u505c\u5728\u7b2c ' + (done + 1) + ' \u500b\uff1a' + String(lastMsg).replace(/<[^>]+>/g, '') + '\uff09</span>' : ''));
      } catch (e) {}
      try { renderTabs(); } catch (e) {} try { updateUI(); } catch (e) {} try { saveGame(); } catch (e) {}
      var left = p.inv.find(function (x) { return x.uid === uid; }) || p.inv.find(function (x) { return x.id === id && !x.lock; });
      try {
        var mod = document.getElementById('item-modal'), shown = !!(mod && !mod.classList.contains('hidden'));
        if (!shown) return;   
        if (left) openModal(left, false); else closeModal();
      } catch (e) {}
    };
    var cur = null;
    var step = function () {
      quiet(true);
      var t0 = now();
      try {
        while (done < total && !stopReq) {
          if (!cur || p.inv.indexOf(cur) < 0) cur = p.inv.find(function (x) { return x.uid === uid; }) || p.inv.find(function (x) { return x.id === id && !x.lock; });
          if (!cur) { total = done; break; }
          uid = cur.uid;
          var c0 = cur.cnt || 1, ref = cur;
          W.useItem(cur.uid, false, true);
          var still = (ref.cnt || 1) >= c0 && p.inv.indexOf(ref) >= 0;
          if (still) { total = done; break; }   
          done++;
          if (now() - t0 >= SLICE) break;
        }
      } catch (e) { console.warn('[AFK-batchopen]', e); total = done; }
      quiet(false);
      if (stopReq) total = done;
      if (done < total) { if (label) label.textContent = '\u958b\u555f\u4e2d\u2026 ' + done.toLocaleString() + '\uff0f' + total.toLocaleString(); setTimeout(step, 0); }
      else finish();
    };
    step();
  };
  W.afkBatchOpen = run;
  run.stop = function () { stopReq = true; };
  run.eligible = eligible;

  var oOpen = W.openModal;
  W.openModal = function (item, isEq) {
    var r = oOpen.apply(this, arguments);
    try {
      var d = item && DB.items[item.id];
      if (!isEq && eligible(d) && !item.lock && (item.cnt || 1) > 1) {
        var box = document.getElementById('modal-actions'), use = box && box.querySelector('button[onclick^="useItem("]');
        if (use && !box.querySelector('[data-afk-bo]')) {
          var n = item.cnt || 1, vb = (d.ttmiAction === 'box' || /bag|box|gift|pack/.test(d.eff || '')) ? '\u958b' : '\u4f7f\u7528', cls = 'btn border-sky-700 bg-sky-900 hover:bg-sky-800 text-sky-100 py-2 text-base font-bold';
          use.insertAdjacentHTML('afterend',
            '<button type="button" data-afk-bo="10" class="' + cls + '" onclick="afkBatchOpen(\'' + item.uid + '\',10)">' + vb + ' ' + Math.min(10, n) + ' \u500b</button>'
            + '<button type="button" data-afk-bo="all" class="' + cls + '" onclick="afkBatchOpen(\'' + item.uid + '\',' + n + ')">' + (vb === '\u958b' ? '\u5168\u90e8\u958b\u555f' : '\u5168\u90e8\u4f7f\u7528') + '\uff08' + n.toLocaleString() + '\uff09</button>');
        }
      }
    } catch (e) {}
    return r;
  };
  console.log('[AFK-batchopen] \u5df2\u8f09\u5165\uff1a\u79ae\u76d2\u4e00\u6b21\u958b\u591a\u500b');
})();

}catch(e){try{console.error("[pack] afk-batchopen.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'boxkey', name: '\u5bf6\u7bb1\u788e\u7247 100 \u500b\u5408\u6210\u3001\u5e2d\u7433\u7d50\u6676\u958b\u7bb1', group: '\u904a\u6232\u73a9\u6cd5',
    desc: '\u6b50\u897f\u91cc\u65af\uff0f\u5eab\u5eab\u723e\u574e\u5bf6\u7bb1\u8981\u4e0a\u3001\u4e0b\u788e\u7247\u5404 50 \u500b\u624d\u80fd\u5408\u6210\uff1b\u958b\u7bb1\u9664\u4e86\u9f9c\u88c2\u4e4b\u6838 1 \u9846\uff0c\u4e5f\u53ef\u4ee5\u7528\u5e2d\u7433\u7d50\u6676 50 \u9846' });
  if (T && !T.enabled('boxkey')) return;
  if (typeof DB === 'undefined' || !DB.items || typeof W.doOpenOsirisBox !== 'function') return;
  var HALF = 50, CRYSTAL = 'sherine_crystal', CRYSTAL_N = 50, CORE = 'mat_crack_core';
  var BOXES = ['item_osiris_box_basic', 'item_osiris_box_high', 'item_kukulkan_box_basic', 'item_kukulkan_box_high'];
  
  try {
    (CRAFT_RECIPES.npc_bartel || []).forEach(function (r) { if (BOXES.indexOf(r.result) >= 0) (r.req || []).forEach(function (q) { if (/_(up|down)$/.test(q.id)) q.cnt = HALF; }); });
    Object.keys(DB.items).forEach(function (id) { var d = DB.items[id]; if (/^mat_(osiris|kukulkan)_(basic|high)_(up|down)$/.test(id) && d && d.d) d.d = String(d.d).replace(/\u8207[\u4e0a\u4e0b]\u534a\u788e\u7247\u5404 1 \u500b/, function (m) { return m.replace('\u5404 1 \u500b', '\u5404 ' + HALF + ' \u500b'); }).replace(/\u7531\u5df4\u7279\u723e\u8207[\u4e0a\u4e0b]\u534a\u788e\u7247\u63a5\u5408\u5373\u53ef\u9084\u539f\u5bf6\u7bb1/, function (m) { return m + '\uff08\u4e0a\u3001\u4e0b\u5404 ' + HALF + ' \u500b\uff09'; }); });
    BOXES.forEach(function (id) { var d = DB.items[id]; if (d && d.d) d.d = String(d.d).replace('\u6bcf\u958b\u555f 1 \u500b\u6d88\u8017 1 \u9846 \u9f9c\u88c2\u4e4b\u6838', '\u6bcf\u958b\u555f 1 \u500b\u6d88\u8017 1 \u9846 \u9f9c\u88c2\u4e4b\u6838\uff08\u6216\u5e2d\u7433\u7d50\u6676 ' + CRYSTAL_N + ' \u9846\uff09'); });
  } catch (e) {}
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var crystals = function () { try { return typeof questCountId === 'function' ? questCountId(CRYSTAL) : 0; } catch (e) { return 0; } };
  var cores = function () { return typeof playerCoreCount === 'function' ? playerCoreCount() : 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var mode = 'core';
  
  W.openOsirisBox = function (uid) {
    var p = P(); if (!p) return;
    var item = p.inv.find(function (i) { return i.uid === uid; }); if (!item) return;
    var d = DB.items[item.id]; if (!d) return;
    var nc = cores(), ns = crystals(), cnt = item.cnt || 1;
    if (nc < 1 && ns < CRYSTAL_N) { logSys('<span class="text-red-400">\u958b\u555f' + esc(d.n) + '\u6bcf\u500b\u9700\u8981 \u9f9c\u88c2\u4e4b\u6838 1 \u9846\uff08\u5df4\u7279\u723e\u7528\u6642\u7a7a\u88c2\u75d5\u788e\u7247×100 \u88fd\u4f5c\uff09\u6216 \u5e2d\u7433\u7d50\u6676 ' + CRYSTAL_N + ' \u9846\uff0c\u5169\u7a2e\u90fd\u4e0d\u5920\u3002</span>'); return; }
    if (mode === 'core' && nc < 1) mode = 'crystal'; if (mode === 'crystal' && ns < CRYSTAL_N) mode = 'core';
    var maxOf = function (m) { return Math.min(cnt, m === 'crystal' ? Math.floor(ns / CRYSTAL_N) : nc); };
    var modal = document.getElementById('osiris-box-modal');
    if (!modal) { modal = document.createElement('div'); modal.id = 'osiris-box-modal'; modal.className = 'hidden fixed inset-0 z-[60] flex items-center justify-center'; document.body.appendChild(modal); }
    modal.innerHTML = '<div class="absolute inset-0 bg-black/60" onclick="closeOsirisBoxModal()"></div>'
      + '<div class="panel border-amber-500 p-5 relative w-[440px] flex flex-col">'
      + '<div class="panel-header rounded-md mb-3">' + esc(d.n) + ' \u2014 \u9078\u64c7\u9470\u5319\u8207\u6578\u91cf</div>'
      + '<div class="text-sm text-slate-300 mb-2">\u6301\u6709\u5bf6\u7bb1 <span class="text-amber-300">' + cnt + '</span> \u500b\u3001\u9f9c\u88c2\u4e4b\u6838 <span class="text-amber-300">' + nc + '</span> \u9846\u3001\u5e2d\u7433\u7d50\u6676 <span class="c-sherine">' + ns + '</span> \u9846</div>'
      + '<select id="afk-boxkey-mode" class="w-full mb-2 px-2 py-1 rounded bg-slate-800 border border-slate-600" aria-label="\u7528\u4ec0\u9ebc\u958b\u7bb1">'
      + '<option value="core"' + (mode === 'core' ? ' selected' : '') + (nc < 1 ? ' disabled' : '') + '>\u9f9c\u88c2\u4e4b\u6838 1 \u9846\uff0f\u500b\uff08\u53ef\u958b ' + maxOf('core') + '\uff09</option>'
      + '<option value="crystal"' + (mode === 'crystal' ? ' selected' : '') + (ns < CRYSTAL_N ? ' disabled' : '') + '>\u5e2d\u7433\u7d50\u6676 ' + CRYSTAL_N + ' \u9846\uff0f\u500b\uff08\u53ef\u958b ' + maxOf('crystal') + '\uff09</option></select>'
      + '<input id="osiris-box-qty" type="number" min="1" max="' + maxOf(mode) + '" value="' + maxOf(mode) + '" class="w-full mb-3 px-2 py-1 rounded bg-slate-800 border border-slate-600 text-center text-lg">'
      + '<div class="flex gap-2"><button class="btn flex-1 bg-amber-800 hover:bg-amber-700 font-bold" onclick="confirmOsirisBox(\'' + esc(uid) + '\')">\u958b\u555f</button><button class="btn flex-1" onclick="closeOsirisBoxModal()">\u53d6\u6d88</button></div></div>';
    modal.querySelector('#afk-boxkey-mode').addEventListener('change', function () { mode = this.value; var q = modal.querySelector('#osiris-box-qty'); q.max = maxOf(mode); q.value = maxOf(mode); });
    modal.classList.remove('hidden');
    try { if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal(); } catch (e) {}
  };
  
  var oDo = W.doOpenOsirisBox;
  W.doOpenOsirisBox = function (uid, n) {
    var p = P();
    if (!p || mode !== 'crystal') return oDo.apply(this, arguments);
    n = Math.max(1, Math.floor(Number(n) || 1));
    var item = p.inv.find(function (i) { return i.uid === uid; }); if (!item) return oDo.apply(this, arguments);
    n = Math.min(n, item.cnt || 1, Math.floor(crystals() / CRYSTAL_N));
    if (n < 1) { logSys('<span class="text-red-400">\u5e2d\u7433\u7d50\u6676\u4e0d\u5920\uff08\u6bcf\u500b\u5bf6\u7bb1 ' + CRYSTAL_N + ' \u9846\uff09\u3002</span>'); try { closeOsirisBoxModal(); } catch (e) {} return; }
    questConsumeId(CRYSTAL, n * CRYSTAL_N);
    var tmp = { id: CORE, uid: 'afkboxkey_' + Date.now(), cnt: n, en: 0, lock: false, junk: false, _afkBoxKeyTmp: true };
    p.inv.unshift(tmp);   
    var r;
    try { r = oDo.call(this, uid, n); }
    finally {
      var left = p.inv.find(function (i) { return i._afkBoxKeyTmp; });
      if (left) { p.inv.splice(p.inv.indexOf(left), 1); if (left.cnt > 0) gainItem(CRYSTAL, left.cnt * CRYSTAL_N, true, true); }
      try { renderTabs(true); updateUI(); saveGame(); } catch (e) {}
    }
    return r;
  };
  W.__afkBoxKey = { HALF: HALF, CRYSTAL_N: CRYSTAL_N, mode: function (m) { if (m) mode = m; return mode; } };
})();

}catch(e){try{console.error("[pack] afk-boxkey.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (document.getElementById('afk-lineage-skin')) return;
  var PANEL = 'linear-gradient(120deg,rgba(255,255,255,.025),transparent 28%,rgba(0,0,0,.07) 70%,rgba(255,255,255,.015)),linear-gradient(180deg,var(--lineage-panel,#302f39) 0%,#2a2933 55%,var(--lineage-panel-deep,#24232b) 100%)';
  var ROW = 'linear-gradient(180deg,#2b2830 0%,#211f26 100%)';
  var BTN = 'linear-gradient(180deg,#332c2c 0%,#211e22 55%,#17161a 100%)';
  var BTN_H = 'linear-gradient(180deg,#493a34 0%,#2c2527 58%,#1b181c 100%)';
  var BTN_ON = 'linear-gradient(180deg,#704b34 0%,#3f2c26 58%,#231b1c 100%)';
  var EDGE = '#765036', EDGE_L = '#a97a50', GOLD = '#e8c48a', INK = '#ddd8d2', SUB = '#b3aa9e';
  var css = [
    
    '.afk-lore{color:#d8c08e;font-size:12.5px;line-height:1.7;letter-spacing:.04em;text-shadow:1px 1px 0 #000;border-left:2px solid #8a6040;padding:1px 0 1px 9px;margin:6px 0 9px}',
    
    '.afk-ca-panel{background:' + PANEL + ';border:1px solid ' + EDGE + ';border-radius:.35rem;box-shadow:inset 0 0 0 1px rgba(12,10,12,.78),inset 0 1px rgba(220,177,116,.14),0 6px 12px rgba(0,0,0,.45);color:' + INK + ';margin:10px 0;border-top:1px solid ' + EDGE + '}',
    '.afk-ca-panel h3,.afk-ca-dialog h3{color:' + GOLD + ';text-shadow:1px 1px 0 #000;letter-spacing:.06em;border-bottom:1px solid #5a3b29;padding-bottom:5px}',
    '.afk-ca-panel p,.afk-ca-dialog p{color:' + SUB + '}',
    '.afk-ca-panel .afk-lore,.afk-ca-dialog .afk-lore{color:#d8c08e}',
    '.afk-ca-tier{background:' + ROW + ';border:1px solid #4e3526;border-radius:.25rem;box-shadow:inset 0 1px rgba(220,177,116,.07)}',
    '.afk-ca-tier small{color:#a39a8e}',
    '.afk-ca-overlay{background:rgba(8,6,8,.8)}',
    '.afk-ca-dialog{background:' + PANEL + ';border:2px solid ' + EDGE + ';border-radius:.35rem;color:' + INK + ';box-shadow:inset 0 0 0 1px rgba(12,10,12,.78),inset 0 1px rgba(220,177,116,.14),0 10px 26px rgba(0,0,0,.7)}',
    '.afk-ca-dialog header{border-bottom:1px solid #805839;margin-bottom:8px}.afk-ca-dialog header strong{color:' + GOLD + ';text-shadow:1px 1px 0 #000}',
    '.afk-ca-dialog header button{background:' + BTN + ';border:1px solid ' + EDGE + ';border-radius:.25rem;color:#f1ede8}',
    '.afk-ca-form span{color:#a39a8e!important}',
    '.afk-ca-search{background:#17161b!important;border:1px solid ' + EDGE + '!important;color:#ece6dc!important}',
    '#afk-poly-codex details{border-top:1px solid #3d2a20;padding:4px 0}#afk-poly-codex summary{color:' + INK + '}#afk-poly-codex summary b{color:' + GOLD + '}',
    
    '.afk-arts-embed .card,#afk-arts-modal .card{background:' + ROW + '!important;border:1px solid #4e3526!important;border-radius:.25rem!important}',
    '.afk-arts-embed .card.on,#afk-arts-modal .card.on{border-color:#c29a67!important;box-shadow:0 0 8px rgba(194,154,103,.35)!important}',
    '.afk-arts-embed .card b,#afk-arts-modal .card b{color:' + GOLD + '!important;text-shadow:1px 1px 0 #000}',
    '.afk-arts-embed button,#afk-arts-modal button{background:' + BTN + '!important;border:1px solid ' + EDGE + '!important;border-radius:.25rem!important;color:#f1ede8!important}',
    '.afk-arts-embed button:hover:not([disabled]),#afk-arts-modal button:hover:not([disabled]){background:' + BTN_H + '!important;border-color:' + EDGE_L + '!important}',
    '#afk-arts-modal .box{background:' + PANEL + '!important;border:2px solid ' + EDGE + '!important;border-radius:.35rem!important;color:' + INK + '!important}',
    '#afk-arts-modal h3{color:' + GOLD + '!important}.afk-arts-embed .note,#afk-arts-modal .note{color:' + SUB + '!important}',
    
    '#rp-modal{background:rgba(8,6,8,.78)!important}',
    '.rp-box{background:' + PANEL + '!important;border:2px solid ' + EDGE + '!important;border-radius:.35rem!important;color:' + INK + '!important}',
    '.rp-embed .rp-box{background:transparent!important;border:0!important}',
    '.rp-head{background:linear-gradient(180deg,#302a29 0%,#211e22 48%,#17161b 100%)!important;border-bottom:1px solid #805839!important;color:' + GOLD + '!important;text-shadow:1px 1px 0 #000}',
    '.rp-embed .rp-head{background:transparent!important;border-bottom:1px solid #5a3b29!important}',
    '.rp-x{background:' + BTN + '!important;border:1px solid ' + EDGE + '!important;border-radius:.25rem!important;color:#f1ede8!important}',
    '.rp-rule,.rp-tools{border-bottom-color:#3d2a20!important;color:' + SUB + '!important}.rp-rule summary{color:' + GOLD + '!important}',
    '.rp-row{background:' + ROW + '!important;border:1px solid #4e3526!important;border-radius:.25rem!important}',
    '.rp-nm{color:#e9cf98!important}.rp-sub{color:#a39a8e!important}',
    '.rp-go,.rp-tools button,.rp-tools select{background:' + BTN + '!important;border:1px solid ' + EDGE + '!important;border-radius:.25rem!important;color:#f1ede8!important}',
    '.rp-go:hover:not([disabled]),.rp-tools button:hover:not([disabled]){background:' + BTN_H + '!important;border-color:' + EDGE_L + '!important}',
    '.rp-asc{background:' + BTN_ON + '!important;border-color:#c0935d!important;color:#fff3df!important}',
    
    '.rp-head .rp-bal{display:flex;gap:6px;flex-wrap:wrap;font-size:12.5px!important;color:' + SUB + '!important;text-shadow:none}',
    '.rp-head .rp-bal span{background:#17161b;border:1px solid #4e3526;border-radius:.25rem;padding:2px 9px}',
    '.rp-head .rp-bal b{color:' + GOLD + ';font-variant-numeric:tabular-nums;margin-left:4px}',
    '.rp-tools{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:8px!important;align-items:stretch!important;padding:10px 0!important;font-size:13px!important;color:' + INK + '!important}',
    '.rp-sec{background:' + ROW + ';border:1px solid #4e3526;border-radius:.25rem;box-shadow:inset 0 1px rgba(220,177,116,.07);padding:8px 10px;display:flex;flex-direction:column;gap:5px;min-width:0}',
    '.rp-sec.rp-wide{grid-column:span 2}','@media (max-width:640px){.rp-sec.rp-wide{grid-column:1/-1}}',
    '.rp-sec h4{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 0 2px;padding-bottom:4px;border-bottom:1px solid #3d2a20;color:' + GOLD + ';font-size:13.5px;font-weight:700;letter-spacing:.06em;text-shadow:1px 1px 0 #000}',
    '.rp-sec h4 small{color:#a39a8e;font-size:11.5px;font-weight:400;letter-spacing:0;text-shadow:none}',
    '.rp-kv{display:flex;align-items:center;gap:8px;color:' + SUB + ';font-size:12.5px}',
    '.rp-kv b{margin-left:auto;color:#f1ede8;font-size:14px;font-variant-numeric:tabular-nums}',
    '.rp-kv em{font-style:normal;color:#8f867b;font-size:11.5px}',
    '.rp-kv select{margin-left:auto}',
    '.rp-btns{display:flex;flex-wrap:wrap;gap:6px}',
    '.rp-tools .rp-btns button{min-height:32px!important;padding:3px 12px!important;font-size:13px!important;font-weight:700;letter-spacing:.04em;display:inline-flex;align-items:center;gap:6px}',
    '.rp-tools .rp-btns button small{color:' + GOLD + ';font-weight:400;font-size:12px;font-variant-numeric:tabular-nums}',
    '.rp-tools select{min-height:30px!important;font-size:13px!important;padding:2px 8px!important}',
    '.rp-chk{display:flex;align-items:center;gap:6px;color:' + INK + ';font-size:12.5px;cursor:pointer}.rp-chk input{accent-color:#a97a50;min-width:16px;min-height:16px}',
    '.rp-chips{display:flex;flex-wrap:wrap;gap:5px}.rp-chips span{background:#17161b;border:1px solid #3d2a20;border-radius:.25rem;padding:1px 8px;font-size:12px;color:' + SUB + '}.rp-chips b{color:#f1ede8;margin-left:3px}',
    '.rp-note{margin:0;color:#8f867b;font-size:12px;line-height:1.6}',
    '.rp-doc{padding:4px 2px 2px;font-size:13px;line-height:1.75;color:' + INK + '}',
    '.rp-doc h5{margin:10px 0 5px;color:' + GOLD + ';font-size:13px;letter-spacing:.06em;text-shadow:1px 1px 0 #000}',
    '.rp-tbl{width:100%;border-collapse:collapse;font-size:12.5px;background:#17161b;border:1px solid #3d2a20}',
    '.rp-tbl th{color:' + GOLD + ';font-weight:700;text-align:left;background:#211e22;border-bottom:1px solid #4e3526;padding:4px 8px}',
    '.rp-tbl td{padding:4px 8px;border-top:1px solid #2a2520;color:' + INK + ';vertical-align:top}.rp-tbl td:first-child{color:#e9cf98;white-space:nowrap;font-variant-numeric:tabular-nums}',
    '.rp-tbl small{display:block;color:#8f867b;font-size:11.5px}',
    '.rp-fee{margin:5px 0 0;color:' + SUB + ';font-size:12.5px}',
    '.rp-dl{margin:10px 0 0;display:grid;grid-template-columns:auto 1fr;gap:6px 12px}.rp-dl dt{color:' + GOLD + ';font-weight:700;white-space:nowrap}.rp-dl dd{margin:0;color:' + SUB + '}',
    '@media (max-width:560px){.rp-dl{grid-template-columns:1fr}.rp-dl dd{margin-bottom:4px}}',
    '.rp-rule summary{font-size:13.5px;letter-spacing:.04em}',
    '.rp-nm{font-size:14.5px;letter-spacing:.02em;text-shadow:1px 1px 0 #000}',
    '.rp-go{min-width:118px;line-height:1.35}',
    
    '.afk-lost{margin-top:12px;background:' + PANEL + ';border:1px solid ' + EDGE + ';border-radius:.35rem;box-shadow:inset 0 0 0 1px rgba(12,10,12,.78),inset 0 1px rgba(220,177,116,.14);padding:10px 12px;color:' + INK + '}',
    '.afk-lost h3{display:flex;align-items:center;gap:8px;margin:0 0 4px;color:' + GOLD + ';font-size:14.5px;font-weight:700;letter-spacing:.06em;text-shadow:1px 1px 0 #000;border-bottom:1px solid #5a3b29;padding-bottom:5px}',
    '.afk-lost{margin:0 0 12px!important}.afk-lost.closed h3{margin:0;border-bottom:0;padding-bottom:0}.afk-lost.closed .afk-lost-body{display:none}',
    '.afk-lost-ready{font-style:normal;font-size:11.5px;font-weight:400;letter-spacing:0;color:#9bc48a;background:#17161b;border:1px solid #3d4a2e;border-radius:.25rem;padding:0 6px;text-shadow:none}',
    '.afk-lost-toggle{margin-left:auto;font-size:12px;font-weight:700;letter-spacing:.04em;padding:2px 10px;min-height:26px;border-radius:.25rem;border:1px solid ' + EDGE + ';background:' + BTN + ';color:#f1ede8;cursor:pointer;text-shadow:none}.afk-lost-toggle:hover{background:' + BTN_H + ';border-color:' + EDGE_L + '}',
    '.afk-lost-rule{margin:6px 0;color:' + SUB + ';font-size:12.5px;line-height:1.7}.afk-lost-rule b{color:#f1ede8}',
    '.afk-lost-bal{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}.afk-lost-bal span{background:#17161b;border:1px solid #4e3526;border-radius:.25rem;padding:2px 9px;font-size:12.5px;color:' + SUB + '}.afk-lost-bal b{color:' + GOLD + ';margin-left:4px;font-variant-numeric:tabular-nums}.afk-lost-bal b.afk-lost-low{color:#e57f6c}',
    '.afk-lost-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px}',
    '.afk-lost-card{background:' + ROW + ';border:1px solid #4e3526;border-radius:.25rem;padding:6px 8px;display:flex;flex-direction:column;gap:4px}',
    '.afk-lost-card.ready{border-color:#7a5a3a}',
    '.afk-lost-nm{color:#e9cf98;font-size:13px;font-weight:700}',
    '.afk-lost-bar{height:4px;background:#17161b;border-radius:2px;overflow:hidden}.afk-lost-bar i{display:block;height:100%;background:linear-gradient(90deg,#7a5a3a,#d8b070)}',
    '.afk-lost-cnt{font-size:12px;color:' + SUB + ';display:flex;gap:6px;align-items:baseline}.afk-lost-cnt b{color:#f1ede8;font-variant-numeric:tabular-nums}.afk-lost-cnt em{margin-left:auto;font-style:normal;color:#9bc48a;font-size:11.5px}',
    '.afk-lost-btns{display:flex;gap:6px}.afk-lost-btns .btn{flex:1;min-height:30px;padding:2px 8px;font-size:12.5px;background:' + BTN + ';border:1px solid ' + EDGE + ';border-radius:.25rem;color:#f1ede8}',
    '.afk-lost-btns .btn:hover:not([disabled]){background:' + BTN_H + ';border-color:' + EDGE_L + '}.afk-lost-btns .btn[disabled]{opacity:.4;cursor:not-allowed}',
    
    '#afk-dream-card,#afk-ds-box>div{background:' + ROW + '!important;border:1px solid #6b3a4a!important;border-radius:.25rem!important;box-shadow:inset 0 1px rgba(244,114,182,.08)}',
    
    '.ttmi-rift-dialog{background:' + PANEL + '!important;border:2px solid ' + EDGE + '!important;border-radius:.35rem!important;color:' + INK + '!important}',
    
    '#afk-castle-home{background:' + ROW + '!important;border:1px solid #4e3526!important;border-radius:.25rem!important}',
    '#afk-castle-home select{background:#17161b!important;border:1px solid ' + EDGE + '!important;color:#ece6dc!important}',
    
    '.afk-trans-aura{opacity:.72}.afk-trans-aura .ca-ring{box-shadow:0 0 4px var(--ca-gold),inset 0 0 6px var(--ca-shadow)!important}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'afk-lineage-skin'; st.textContent = css;
  var put = function () { (document.head || document.documentElement).appendChild(st); };
  put();
  
  try {
    var mo = new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) for (var j = 0; j < list[i].addedNodes.length; j++) {
        var n = list[i].addedNodes[j]; if (n !== st && n.nodeName === 'STYLE') { if (document.head.lastElementChild !== st) document.head.appendChild(st); return; }
      }
    });
    mo.observe(document.head, { childList: true });
  } catch (e) {}
  console.log('[AFK-lineage-skin] \u5df2\u555f\u7528\uff1a\u65b0\u589e\u7cfb\u7d71\u4ecb\u9762\u5957\u7528\u5929\u5802\u539f\u751f\u98a8\u683c');
})();

}catch(e){try{console.error("[pack] afk-lineage-skin.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var KEY = 'afk_return_probe_v1';
  var NAMES = ['changeMap', 'calcStats', 'recomputeStats', 'updateUI', '_updateUIImpl', 'renderTabs', 'renderTownNPCs', 'renderTownNPCMap',
    'saveGame', '_dpsReset', 'renderAuditTab', 'applyAreaBackground', 'setMapSelectors', 'clanScanRoles', '_clanReadState', 'tick',
    'renderMobs', '_allySpritesApply', '_playerMorphApply', 'petRosterSave', 'logSys', 'renderInventory', 'renderBattleField', 'flushTickRender'];
  var running = false;
  var heap = function () { try { return performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null; } catch (e) { return null; } };
  var load = function () { try { return JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { return []; } };
  var keep = function (r) { try { var a = load(); a.unshift(r); localStorage.setItem(KEY, JSON.stringify(a.slice(0, 5))); } catch (e) {} };
  function probe(label, fn, self, args) {
    if (running) return fn.apply(self, args);
    running = true;
    var t0 = performance.now(), h0 = heap(), d0 = document.getElementsByTagName('*').length, img0 = document.images.length;
    var times = {}, restore = [], gaps = [], longs = [], last = t0, stop = false, po = null;
    NAMES.forEach(function (n) {
      var o = window[n]; if (typeof o !== 'function') return;
      var w = function () { var s = performance.now(); try { return o.apply(this, arguments); } finally { var x = times[n] || (times[n] = [0, 0]); x[0]++; x[1] += performance.now() - s; } };
      window[n] = w; restore.push([n, o, w]);
    });
    try { po = new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { longs.push(Math.round(e.duration)); }); }); po.observe({ entryTypes: ['longtask'] }); } catch (e) { po = null; }
    var raf = function () { var n = performance.now(); gaps.push(n - last); last = n; if (!stop) requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    var r, js0 = performance.now();
    try { r = fn.apply(self, args); }
    finally {
      var js = performance.now() - js0;
      setTimeout(function () {
        stop = true; if (po) try { po.disconnect(); } catch (e) {}
        restore.forEach(function (x) { if (window[x[0]] === x[2]) window[x[0]] = x[1]; });   
        running = false;
        var maxGap = gaps.length ? Math.round(Math.max.apply(null, gaps)) : 0, h1 = heap();
        var top = Object.keys(times).map(function (k) { return [k, times[k][0], Math.round(times[k][1])]; }).filter(function (x) { return x[2] >= 5; }).sort(function (a, b) { return b[2] - a[2]; }).slice(0, 8);
        var res = { at: new Date().toISOString(), label: label, map: (typeof mapState !== 'undefined' && mapState.current) || '', js: Math.round(js), maxGap: maxGap,
          longs: longs.slice(0, 8), heap: [h0, h1], dom: [d0, document.getElementsByTagName('*').length], img: [img0, document.images.length], top: top,
          allies: (typeof player !== 'undefined' && player && player.allies || []).length, hidden: document.hidden };
        keep(res); window.__afkReturnProbe.last = res;
        if (maxGap >= 300 || res.js >= 300 || longs.some(function (x) { return x >= 300; })) {
          try {   
            console.info('\u23f1 \u56de\u57ce\u5361\u9813\u5075\u6e2c\uff1a\u756b\u9762\u6700\u9577\u505c\u9813 ' + maxGap + 'ms\u3001\u6307\u4ee4\u672c\u8eab ' + res.js + 'ms'
              + (longs.length ? '\u3001\u9577\u4efb\u52d9 ' + longs.join('/') + 'ms' : '')
              + '\u3001\u8a18\u61b6\u9ad4 ' + h0 + '\u2192' + h1 + 'MB\u3001\u756b\u9762\u5143\u4ef6 ' + d0 + '\u2192' + res.dom[1]
              + (top.length ? '\uff1b\u8017\u6642\uff1a' + top.map(function (x) { return x[0] + ' ' + x[2] + 'ms×' + x[1]; }).join('\u3001') : ''));
          } catch (e) {}
        }
      }, 3000);
    }
    return r;
  }
  ['returnToTown', 'returnToPledgeBase'].forEach(function (n) {
    var o = window[n]; if (typeof o !== 'function') return;
    window[n] = function () { return probe(n, o, this, arguments); };
  });
  window.__afkReturnProbe = { list: load, last: null, text: function () { return JSON.stringify(load()); } };
  console.log('[AFK-returnprobe] \u5df2\u555f\u7528\uff1a\u56de\u57ce\u5361\u9813\u5075\u6e2c');
})();

}catch(e){try{console.error("[pack] afk-returnprobe.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof W.changeMap !== 'function' || typeof W.refreshAllAllies !== 'function') { console.warn('[AFK-returnfast] \u627e\u4e0d\u5230 changeMap / refreshAllAllies\uff0c\u7565\u904e'); return; }
  if (W.changeMap.__afkReturnFast) return;
  var inTown = function () { try { return typeof mapState !== 'undefined' && String(mapState.current || '').indexOf('town_') === 0; } catch (e) { return false; } };
  var deferOn = 0, pending = false, st = { deferred: 0, ran: 0, skipped: 0, sliced: 0, slices: 0 };

  var oRefresh = W.refreshAllAllies;
  var next = function (fn) { try { if (typeof MessageChannel === 'function') { var mc = new MessageChannel(); mc.port1.onmessage = function () { fn(); }; mc.port2.postMessage(0); return; } } catch (e) {} setTimeout(fn, 0); };
  var canSlice = function () {
    return typeof W.refreshAllyOnce === 'function' && typeof W.mercEmploymentMap === 'function' && typeof W.mercClaimLosesTo === 'function'
      && typeof W.snapshotMercPrefs === 'function' && typeof W._settleAllyExp === 'function';
  };
  var finishUi = function () {
    try { if (player && player.allies) player.allies.forEach(function (a) { if (a) a.mp = a.mmp; }); } catch (e) {}   
    try { if (typeof calcStats === 'function') calcStats(); } catch (e) {}
    try { if (typeof updateUI === 'function') updateUI(); } catch (e) {}
  };
  
  var runSliced = function () {
    var slots = ((player && player.allies) || []).map(function (a) { return a && a._slot; }).filter(function (x) { return x != null; });
    if (!slots.length) { finishUi(); return; }
    var n = 0, i = 0; st.sliced++;
    var stepAlly = function () {
      if (i < slots.length) {
        try { var r = W.refreshAllyOnce(slots[i]); if (r && r.msg) logSys(r.msg); if (r && r.kind === 'refresh') n++; } catch (e) {}
        i++; st.slices++; next(stepAlly); return;
      }
      next(stepSave);
    };
    var stepSave = function () {
      try {
        var hired = W.mercEmploymentMap();
        (player.allies || []).slice().forEach(function (a) {
          if (!a || a._slot == null) return;
          var rival = hired[String(a._slot)];
          if (!rival || !W.mercClaimLosesTo(a, rival)) return;
          W.snapshotMercPrefs(a);
          var m2 = W._settleAllyExp(a, 'dismiss');
          player.allies = player.allies.filter(function (x) { return x !== a; });
          logSys('<span class="text-amber-300">' + (a._allyName || ('\u5b58\u6a94 ' + a._slot)) + ' \u5df2\u53d7\u50f1\u65bc ' + rival.employerName + '\uff0c\u540c\u4e00\u500b\u89d2\u8272\u4e0d\u80fd\u540c\u6642\u53d7\u50f1\u65bc\u5169\u4f4d\u50f1\u4e3b\uff0c\u5df2\u81ea\u52d5\u89e3\u6563\u3002</span>' + (m2 ? ' ' + m2 : ''));
        });
      } catch (e) {}
      try { saveGame(); } catch (e) {}
      st.slices++;
      next(stepUi);
    };
    var stepUi = function () {
      try { if (typeof W.syncMercenaryEmploymentRegistry === 'function') W.syncMercenaryEmploymentRegistry(true); } catch (e) {}
      try { if (n > 0) logSys('<span class="text-sky-300">\u5df2\u4f9d\u6700\u65b0\u5b58\u6a94\u66f4\u65b0 ' + n + ' \u540d\u968a\u54e1\u7684\u8cc7\u6599\u3002</span>'); } catch (e) {}
      finishUi(); st.slices++; st.ran++; running = false;
    };
    running = true;
    stepAlly();
  };
  var running = false;
  var run = function () {
    pending = false;
    if (!inTown()) { st.skipped++; return; }
    if (canSlice()) { if (!running) runSliced(); return 0; }
    var n = 0;
    try { n = oRefresh.apply(W, []); } catch (e) {}
    st.ran++;
    finishUi();
    return n;
  };
  W.refreshAllAllies = function () {
    if (!deferOn) return oRefresh.apply(this, arguments);
    if (!pending) {
      pending = true; st.deferred++;
      
      var go = function () { setTimeout(run, 0); };
      try { if (typeof requestAnimationFrame === 'function' && !document.hidden) requestAnimationFrame(go); else go(); } catch (e) { go(); }
    }
    return 0;
  };
  W.refreshAllAllies.__afkReturnFast = true;

  var oCM = W.changeMap;
  W.changeMap = function (force) {
    if (force) return oCM.apply(this, arguments);
    deferOn++;
    try { return oCM.apply(this, arguments); } finally { deferOn--; }
  };
  W.changeMap.__afkReturnFast = true;

  W.__afkReturnFast = { stats: function () { return Object.assign({ pending: pending, running: running }, st); }, flush: function () { if (pending) return run(); } };
  console.log('[AFK-returnfast] \u5df2\u555f\u7528\uff1a\u56de\u57ce\u5148\u63db\u756b\u9762\uff0c\u968a\u54e1\u5237\u65b0\u5ef6\u5230\u4e0b\u4e00\u500b\u7a7a\u6a94');
})();



(function () {
  'use strict';
  var W = window;
  var destOf = function () {
    try {
      var cur = mapState.current; if (!cur || /^town_/.test(cur)) return null;
      
      if (W.GiranGates?.kentField(cur)) return null;
      var key = typeof mapRegionOf === 'function' ? mapRegionOf(cur) : null; if (!key) return null;
      var reg = (typeof MAP_REGIONS !== 'undefined' ? MAP_REGIONS : []).filter(function (r) { return r && r.key === key; })[0]; if (!reg) return null;
      if (typeof siegeVictoryActive === 'function' && siegeVictoryActive()) { var cs = victoryCityCfg().castle; if (cs && (mapRegionOf(cs) === key || reg.castleCity === victoryCityCfg().key)) return cs; }   
      
      try { if (typeof SIEGE_CITY !== 'undefined' && typeof ownsCastle === 'function') { for (var ck in SIEGE_CITY) { var sc = SIEGE_CITY[ck]; if (sc && sc.castle && ownsCastle(sc.key || ck) && (mapRegionOf(sc.castle) === key || reg.castleCity === (sc.key || ck))) return sc.castle; } } } catch (e2) {}
      var towns = (reg.maps || []).map(function (m) { return m && m.v; }).filter(function (v) { return typeof v === 'string' && /^town_/.test(v) && !/_castle$/.test(v) && (DB.towns[v] || DB.maps[v]); });
      var last = player && player.lastTownVisited;   
      var town = towns.indexOf(last) >= 0 ? last : towns[0];
      return town || null;
    } catch (e) { return null; }
  };
  var oRet = W.returnToTown;
  if (typeof oRet !== 'function') return;
  W.returnToTown = function () {
    var dest = destOf();
    if (!dest || typeof W.setMapSelectors !== 'function') return oRet.apply(this, arguments);
    var oSel = W.setMapSelectors, once = true;
    W.setMapSelectors = function (v) { var a = Array.prototype.slice.call(arguments); if (once) { once = false; a[0] = dest; } return oSel.apply(this, a); };
    try { return oRet.apply(this, arguments); } finally { W.setMapSelectors = oSel; }
  };
  W.__afkReturnDest = destOf;
})();

}catch(e){try{console.error("[pack] afk-returnfast.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  
  var NAMES = ['\u901a\u7ddd\u72af \u5eab\u5091', '\u5927\u9b54\u6cd5\u5e2b \u6b50\u6797', '\u9ed1\u7ffc\u8cfd\u5c3c\u65af', '\u5931\u63a7\u7684\u5df4\u98a8\u7279', '\u5927\u9b54\u6cd5\u5e2b \u54c8\u6c40', '\u706b\u7130\u4e4b\u5f71\uff08\u771f\u8eab\uff09', '\u95c7\u9f8d \u54c8\u723e\u5df4\u65af',
    '\u5e7d\u9748\u8239\u9577', '\u8239\u8236\u4e4b\u5893\u7684\u6eba\u6b7b\u8005', '\u6eba\u6b7b\u7684\u6c34\u624b', '\u8a5b\u5492\u7684\u5a92\u4ecb', '\u9b54\u65cf\u7375\u9f8d\u968a\u9577', '\u9b54\u65cf\u7375\u9f8d\u968a\u54e1', '\u7be1\u4f4d\u8005\u7684\u523a\u5ba2\u982d\u76ee',
    '\u80cc\u8a93\u7684\u9280\u9a0e\u58eb \u6b50\u5fb7', '\u8150\u5316\u7684\u5361\u53f8\u7279\u4e4b\u738b', '\u86db\u5de2\u4e4b\u6bcd', '\u6c89\u6c92\u7684\u6d77\u8cca\u738b \u5fb7\u96f7\u514b', '\u53e4\u9b6f\u4e01\u7684\u5b88\u5893\u4eba', '\u80af\u7279\u8349\u539f\u7684\u72c2\u66b4\u6b50\u5409',
    '\u5931\u63a7\u7684\u5be6\u9a57\u9ad4\u300c\u96f6\u865f\u300d', '\u66b4\u8d70\u7684\u53e4\u4ee3\u9ad8\u5d19', '\u5947\u5ca9\u53e2\u6797\u7684\u864e\u738b', '\u9f8d\u4e4b\u8c37\u7684\u53e4\u8001\u98db\u9f8d', '\u7194\u5ca9\u4e4b\u5fc3 \u963f\u897f\u5854\u57fa\u5967', '\u6b50\u745e\u96ea\u539f\u7684\u96ea\u602a\u738b',
    '\u9ec3\u660f\u5c71\u8108\u7684\u5de8\u4eba\u738b', '\u50b2\u6162\u4e4b\u5854\u7684\u5b88\u9580\u4eba', '\u53db\u4e82\u7684\u9ed1\u6697\u9577\u8001'];
  var SKILL = { '\u5927\u9b54\u6cd5\u5e2b \u6b50\u6797': 1, '\u9ed1\u7ffc\u8cfd\u5c3c\u65af': 1, '\u5931\u63a7\u7684\u5df4\u98a8\u7279': 1, '\u5927\u9b54\u6cd5\u5e2b \u54c8\u6c40': 1, '\u706b\u7130\u4e4b\u5f71\uff08\u771f\u8eab\uff09': 1, '\u95c7\u9f8d \u54c8\u723e\u5df4\u65af': 1,
    '\u5e7d\u9748\u8239\u9577': 1, '\u9b54\u65cf\u7375\u9f8d\u968a\u9577': 1, '\u7be1\u4f4d\u8005\u7684\u523a\u5ba2\u982d\u76ee': 1, '\u53db\u4e82\u7684\u9ed1\u6697\u9577\u8001': 1 };
  var SETS = ['MOB_ANIM_BAKED_SHADOW', 'MOB_SHADOW_TINT', 'MOB_ANIM_BIG', 'MOB_ANIM_SMALL', 'MOB_ANIM_SPRITE_SHADOW', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_8DIR'];
  var OBJS = ['MOB_ANIM_SKILL_FX', 'MOB_YLIFT', 'MOB_ANIM_DEATH_FX'];   
  var GET = function (n) { try { return (0, eval)(n); } catch (e) { return undefined; } };   
  var saved = null;   
  var dropCache = function (n) { try { var c = GET('_mobAnimCache'); if (c) delete c[n]; } catch (e) {} };
  var apply = function () {
    if (saved) return;
    var alias = GET('MOB_ANIM_ALIAS'), names = GET('MOB_ANIM_NAMES'); if (!alias || !names) return;
    saved = {};
    NAMES.forEach(function (n) {
      var s = saved[n] = { alias: alias[n], had: names.has(n), sets: [], objs: {} };
      delete alias[n]; names.add(n);
      SETS.forEach(function (k) { var o = GET(k); if (o && o.has && o.has(n)) { o.delete(n); s.sets.push(k); } });
      OBJS.forEach(function (k) { var o = GET(k); if (o && o[n] != null) { s.objs[k] = o[n]; delete o[n]; } });
      dropCache(n);
    });
  };
  var restore = function () {
    if (!saved) return;
    var alias = GET('MOB_ANIM_ALIAS'), names = GET('MOB_ANIM_NAMES');
    Object.keys(saved).forEach(function (n) {
      var s = saved[n];
      if (alias && s.alias != null) alias[n] = s.alias;
      if (names && !s.had) names.delete(n);
      s.sets.forEach(function (k) { var o = GET(k); if (o && o.add) o.add(n); });
      Object.keys(s.objs).forEach(function (k) { var o = GET(k); if (o) o[n] = s.objs[k]; });
      dropCache(n);
    });
    saved = null;
  };
  var on = function () { return false; };  
  var sync = function () { if (on()) apply(); else restore(); try { if (typeof renderMobs === 'function' && typeof state !== 'undefined' && !state.ff) renderMobs(); } catch (e) {} };
  sync();
  if (T && typeof T.set === 'function') {
    var oSet = T.set;
    T.set = function (id) { var r = oSet.apply(this, arguments); if (id === 'art-v3') sync(); return r; };
  }
  W.__afkHdMobs = { NAMES: NAMES, SKILL: SKILL, applied: function () { return !!saved; }, apply: apply, restore: restore };
})();

}catch(e){try{console.error("[pack] afk-hdmobs.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'allypoly', name: '\u5e6b\u968a\u54e1\u9078\u8b8a\u8eab', group: '\u904a\u6232\u4ecb\u9762', seal: true,
    desc: '\u968a\u4f0d\u8207\u5925\u4f34 \u2192 \u6280\u80fd\u8a2d\u5b9a\uff1a\u6bcf\u4f4d\u968a\u54e1\u591a\u4e00\u5217\u300c\u8b8a\u8eab\u300d\uff0c\u53ef\u4ee5\u76f4\u63a5\u5e6b\u4ed6\u9078\u8b8a\u8eab\uff08\u7167\u4ed6\u7684\u7b49\u7d1a\u3001\u6b66\u5668\u3001\u6536\u96c6\u518a\uff09\uff0c\u4e0d\u7528\u5207\u63db\u89d2\u8272' });
  if (T && !T.enabled('allypoly')) return;
  if (typeof W.openPolySelect !== 'function' || typeof W.confirmPolySelect !== 'function' || typeof W._allyAutoBuffChips !== 'function') { console.warn('[AFK-allypoly] \u7f3a\u5c11\u8b8a\u8eab\u6216\u968a\u4f0d\u4ecb\u9762\uff0c\u7565\u904e'); return; }

  var TOKEN = '__afkAllyPoly';
  var target = null;   
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { logSys(h); } catch (e) {} };
  var allyOf = function (slot) { var p = P(); return p && (p.allies || []).find(function (a) { return a && String(a._slot) === String(slot); }) || null; };
  var nameOf = function (a) { return (a && (a._allyName || a.name)) || '\u968a\u54e1'; };
  var polyOn = function (a) { return !!(a && a.poly && a.poly.n && a.buffs && (a.buffs.poly || 0) > 0); };

  
  var readSource = function (slot) {
    try {
      if (typeof _allySourceOpenElsewhere === 'function' && _allySourceOpenElsewhere(String(slot))) return null;
      var stored = _saveUnwrap(_lzGet('lineage_idle_save_' + slot));
      if (!stored || !stored.payload || (stored.signed && !stored.ok)) return null;
      var doc = JSON.parse(stored.payload), src = doc && doc.p, a = allyOf(slot);
      if (!src || !src.cls || (a && a.enSeed && src.enSeed && a.enSeed !== src.enSeed)) return null;
      src.inv = Array.isArray(src.inv) ? src.inv : []; src.eq = src.eq || {}; src.buffs = src.buffs || {};
      return { doc: doc, src: src };
    } catch (e) { return null; }
  };
  var writeSource = function (slot, ctx) {
    try { return !!_lzSet('lineage_idle_save_' + slot, _saveWrap(JSON.stringify(ctx.doc))); } catch (e) { return false; }
  };
  
  var asAlly = function (a, ctx, work) {
    var who = ctx ? ctx.src : a;
    if (typeof _withAllyEquipmentContext === 'function') {
      var lead = P(), borrowed = false;
      if (lead && !who.cardDex) { who.cardDex = lead.cardDex; who.equipDex = lead.equipDex; who.miscDex = lead.miscDex; borrowed = true; }   
      try { return _withAllyEquipmentContext(who, work); }
      finally { if (borrowed) { delete who.cardDex; delete who.equipDex; delete who.miscDex; } }
    }
    return work();
  };

  var rerender = function () {
    try { (0, eval)("_squadSigSkill = ''"); } catch (e) {}
    try { if (typeof renderSquadPanel === 'function') renderSquadPanel(); } catch (e) {}
  };

  
  var CSS = '.afk-apoly{display:flex;align-items:center;gap:6px;font-size:12px;margin-top:2px;padding:3px 6px;border:1px solid #6b4e36;border-radius:4px;background:rgba(40,30,24,.45)}'
    + '.afk-apoly .lab{color:#e7b96a;font-weight:700;flex:0 0 auto}'
    + '.afk-apoly .curw{flex:1;min-width:0;overflow:hidden}.afk-apoly .cur{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#e2d6c2}'
    + '.afk-apoly .cur.none{color:#8f877d}'
    + '.afk-apoly button{flex:0 0 auto;padding:2px 7px;border-radius:4px;border:1px solid #8d6846;background:linear-gradient(180deg,#4a3828,#2a2019);color:#f1d9a6;font-weight:700;cursor:pointer}'
    + '.afk-apoly button.x{border-color:#5b4a3e;color:#bfb2a0;background:#221d1d}';
  var css = function () { if (document.getElementById('afk-apoly-css')) return; var st = document.createElement('style'); st.id = 'afk-apoly-css'; st.textContent = CSS; document.head.appendChild(st); };
  var curText = function (a) {
    if (!polyOn(a)) return '<span class="cur none">\u6c92\u6709\u8b8a\u8eab</span>';
    var m = Math.ceil((a.buffs.poly || 0) / 60);
    return '<span class="cur"><span class="' + esc(a.poly.c || '') + '">' + esc(a.poly.n) + '</span>' + (a._mercPolyAuto ? '\uff08\u81ea\u52d5\uff09' : '\uff08\u5269 ' + m + ' \u5206\uff09') + '</span>';
  };
  var rowHtml = function (a) {
    if (!a || a._slot == null) return '';
    css();
    var s = esc(a._slot);
    return '<div class="afk-apoly" data-apoly="' + s + '"><span class="lab">\u8b8a\u8eab</span><span class="curw" id="afk-apoly-cur-' + s + '">' + curText(a) + '</span>'
      + '<button type="button" onclick="__afkAllyPoly.pick(\'' + s + '\')">\u9078\u64c7</button>'
      + (polyOn(a) ? '<button type="button" class="x" onclick="__afkAllyPoly.cancel(\'' + s + '\')">\u53d6\u6d88</button>' : '') + '</div>';
  };
  var oChips = W._allyAutoBuffChips;
  W._allyAutoBuffChips = function (a) {
    var h = oChips.apply(this, arguments);
    try { h = rowHtml(a) + h; } catch (e) {}
    return h;
  };
  try { (0, eval)('_allyAutoBuffChips = window._allyAutoBuffChips'); } catch (e) {}
  setInterval(function () {   
    try {
      var p = P(); if (!p) return;
      (p.allies || []).forEach(function (a) {
        var el = a && document.getElementById('afk-apoly-cur-' + a._slot); if (!el) return;
        var html = curText(a);
        if (el._allyPolyText === html) return;
        if (el.innerHTML !== html) el.innerHTML = html;
        el._allyPolyText = html;
      });
    } catch (e) {}
  }, 2000);

  
  var pick = function (slot) {
    var a = allyOf(slot);
    if (!a) return;
    if (a._downed) { sys('<span class="text-amber-300">' + esc(nameOf(a)) + ' \u5012\u5730\u4e2d\uff0c\u5148\u5fa9\u6d3b\u518d\u8b8a\u8eab\u3002</span>'); return; }
    target = String(slot);
    var ctx = readSource(slot);
    try { asAlly(a, ctx, function () { W.openPolySelect(TOKEN); }); } catch (e) { console.warn('[AFK-allypoly] open', e); }
    try {
      var modal = document.getElementById('poly-modal'), h = modal && modal.querySelector('.panel-header');
      if (h) h.textContent = '\u5e6b ' + nameOf(a) + ' \u9078\u64c7\u8b8a\u8eab\uff08Lv' + (a.lv || 1) + '\uff09';
      var back = document.getElementById('afk-card-poly-back'); if (back) back.remove();   
      var note = document.getElementById('afk-apoly-note');
      if (!note && modal) { note = document.createElement('div'); note.id = 'afk-apoly-note'; note.style.cssText = 'font-size:12px;color:#cdb991;margin:0 0 8px'; var anchor = h && h.nextSibling; if (h && h.parentNode) h.parentNode.insertBefore(note, anchor); }
      if (note) note.textContent = '\u7167 ' + nameOf(a) + ' \u7684\u7b49\u7d1a\u3001\u6b66\u5668\u3001\u8b8a\u5f62\u63a7\u5236\u6212\u6307\u8207\u6536\u96c6\u518a\u5217\u51fa\u3002\u82b1\u4e00\u5f35\u8b8a\u5f62\u5377\u8ef8\uff08\u80cc\u5305\u6c92\u6709\u5c31\u7167\u5546\u5e97\u50f9\u81ea\u52d5\u8cb7\uff09\uff0c\u4e4b\u5f8c\u5230\u671f\u81ea\u52d5\u7e8c\u8cb7\u3002';
    } catch (e) {}
  };
  var scrollPrice = function () { var d = DB.items.scroll_poly || {}; return (typeof shopPrice === 'function') ? shopPrice(d.p || 0) : (d.p || 0); };
  var takeScroll = function () {
    var p = P(); if (!p) return false;
    var it = (p.inv || []).find(function (x) { var d = x && DB.items[x.id]; return d && d.eff === 'poly' && !x.lock && (x.cnt || 1) > 0; });
    if (it) { try { consume(it); } catch (e) { return false; } return '\u4e00\u5f35\u8b8a\u5f62\u5377\u8ef8'; }
    var price = scrollPrice();
    if ((p.gold || 0) < price) return null;
    p.gold -= price; return price.toLocaleString() + ' \u91d1\u5e63\uff08\u8cb7\u4e00\u5f35\u8b8a\u5f62\u5377\u8ef8\uff09';
  };
  var buildState = function (name) {   
    var base = typeof findPolyForm === 'function' ? findPolyForm(name) : null, CA = W.AFK_CARD_ASCENSION, f = null, color = base && base.color;
    var cardOn = !!(CA && typeof CA.resolve === 'function' && (!T || T.enabled('card-ascension')));
    if (cardOn) { f = CA.resolve(base ? base.form : { n: name }, player); }
    if (!f && base) {
      var bf = base.form;
      if ((player.lv || 1) < (bf.lv || 0)) return { err: '\u7b49\u7d1a\u4e0d\u5920\uff08\u9700 Lv' + bf.lv + '\uff09' };
      if (bf.controlOnly && !(typeof hasPolyRing === 'function' && hasPolyRing())) return { err: '\u8981\u6234\u8b8a\u5f62\u63a7\u5236\u6212\u6307' };
      f = bf;
    }
    if (!f) return { err: '\u9084\u4e0d\u80fd\u8b8a\u6210\u300c' + name + '\u300d' };
    if (typeof polyFormMatchesEquippedWeapon === 'function' && !polyFormMatchesEquippedWeapon(f)) return { err: '\u76ee\u524d\u7684\u6b66\u5668\u4e0d\u80fd\u7528\u9019\u500b\u8b8a\u8eab' };
    var st = typeof makePolyState === 'function' ? makePolyState(JSON.parse(JSON.stringify(f)), color || f.c || 'c-card-diamond') : Object.assign({ c: color || f.c }, JSON.parse(JSON.stringify(f)));
    return { st: st };
  };
  var apply = function (name) {
    var slot = target, a = allyOf(slot); target = null;
    try { closePolyModal(); } catch (e) {}
    if (!a) return false;
    var ctx = readSource(slot), r = null;
    try { r = asAlly(a, ctx, function () { return buildState(name); }); } catch (e) { r = { err: '\u8b8a\u8eab\u8cc7\u6599\u8b80\u53d6\u5931\u6557' }; }
    if (!r || r.err) { sys('<span class="text-red-300">' + esc(nameOf(a)) + '\uff1a' + esc((r && r.err) || '\u7121\u6cd5\u8b8a\u8eab') + '\u3002</span>'); return false; }
    var paid = takeScroll();
    if (!paid) { sys('<span class="text-red-300">\u91d1\u5e63\u4e0d\u5920\u8cb7\u8b8a\u5f62\u5377\u8ef8\uff08\u9700 ' + scrollPrice().toLocaleString() + '\uff09\u3002</span>'); return false; }
    var dur = Math.max(1, Math.floor((DB.items.scroll_poly && DB.items.scroll_poly.dur) || 1800));
    a.buffs = a.buffs || {};
    a.poly = JSON.parse(JSON.stringify(r.st)); a.buffs.poly = dur; a._mercPolyAuto = true; a._mercPolyNoGoldWarned = false; a._afkPolyPick = name;
    try { if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(a); } catch (e) {}
    var wrote = false;
    if (ctx) { ctx.src.poly = JSON.parse(JSON.stringify(r.st)); ctx.src.buffs.poly = dur; ctx.src._afkPolyPick = name; wrote = writeSource(slot, ctx); }
    sys('<span class="text-emerald-300">' + esc(nameOf(a)) + ' \u8b8a\u8eab\u70ba <span class="' + esc(r.st.c || '') + '">' + esc(r.st.n) + '</span>\uff08\u82b1\u8cbb ' + paid + '\uff09\uff1b\u5230\u671f\u6703\u81ea\u52d5\u7e8c\u8cb7\u5377\u8ef8\u7dad\u6301\u3002'
      + (wrote ? '' : '\uff08\u4ed6\u7684\u89d2\u8272\u6b63\u5728\u5176\u4ed6\u5206\u9801\u958b\u8457\uff0c\u9019\u6b21\u53ea\u6539\u968a\u4f0d\u88e1\u7684\u8a2d\u5b9a\uff09') + '</span>');
    try { saveGame(); } catch (e) {}
    try { updateUI(); } catch (e) {}
    rerender();
    return true;
  };
  var cancel = function (slot) {
    var a = allyOf(slot); if (!a) return;
    var was = a.poly && a.poly.n;
    a.poly = null; if (a.buffs) a.buffs.poly = 0; a._mercPolyAuto = false; delete a._afkPolyPick;
    try { if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(a); } catch (e) {}
    var ctx = readSource(slot);
    if (ctx) { ctx.src.poly = null; ctx.src.buffs.poly = 0; delete ctx.src._afkPolyPick; writeSource(slot, ctx); }
    sys('<span class="text-slate-300">' + esc(nameOf(a)) + ' \u89e3\u9664\u8b8a\u8eab' + (was ? '\uff08' + esc(was) + '\uff09' : '') + '\uff0c\u4e0d\u518d\u81ea\u52d5\u7e8c\u8cb7\u5377\u8ef8\u3002</span>');
    try { saveGame(); } catch (e) {}
    try { updateUI(); } catch (e) {}
    rerender();
  };

  
  var oConfirm = W.confirmPolySelect;
  W.confirmPolySelect = function (uid, name) {
    if (uid === TOKEN) return apply(name);
    return oConfirm.apply(this, arguments);
  };
  try { (0, eval)('confirmPolySelect = window.confirmPolySelect'); } catch (e) {}
  var oClose = W.closePolyModal;
  if (typeof oClose === 'function') {
    W.closePolyModal = function () { var n = document.getElementById('afk-apoly-note'); if (n) n.remove(); return oClose.apply(this, arguments); };
    try { (0, eval)('closePolyModal = window.closePolyModal'); } catch (e) {}
  }

  
  var restoreTick = function () {
    var p = P(); if (!p || !Array.isArray(p.allies)) return;
    p.allies.forEach(function (a) {
      if (!a || a._downed || !a._mercPolyAuto || !a._afkPolyPick) return;
      var pick = a._afkPolyPick; if (polyOn(a) && a.poly.n === pick) return;
      var r = null; try { r = asAlly(a, null, function () { return buildState(pick); }); } catch (e) { r = null; }
      if (!r || r.err || !r.st) return;
      var paid = polyOn(a) ? '\uff08\u63db\u56de\u539f\u672c\u9078\u7684\u8b8a\u8eab\uff09' : null;
      if (!paid) { var got = takeScroll(); if (!got) return; paid = '\uff08\u82b1\u8cbb ' + got + '\uff09'; }
      a.buffs = a.buffs || {}; a.poly = JSON.parse(JSON.stringify(r.st)); a.buffs.poly = Math.max(Number(a.buffs.poly) || 0, Math.floor((DB.items.scroll_poly && DB.items.scroll_poly.dur) || 1800)); delete a._afkPolyLost;
      try { if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(a); } catch (e) {}
      sys('<span class="text-emerald-300">' + esc(nameOf(a)) + ' \u6062\u5fa9\u8b8a\u8eab\u70ba <span class="' + esc(r.st.c || '') + '">' + esc(r.st.n) + '</span>' + paid + '\u3002</span>');
    });
  };
  setInterval(function () { try { restoreTick(); } catch (e) {} }, 30000);
  W.__afkAllyPoly = { pick: pick, cancel: cancel, apply: apply, row: rowHtml, _target: function (s) { target = s == null ? null : String(s); } };
})();

}catch(e){try{console.error("[pack] afk-allypoly.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) {
    T.register({ id: 'aoecd', name: '\u7bc4\u570d\u9b54\u6cd5 3 \u79d2\u51b7\u537b', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
      desc: '\u6253\u5168\u9ad4\u7684\u653b\u64ca\u9b54\u6cd5\uff08\u6d41\u661f\u96e8\u3001\u51b0\u96ea\u66b4\u3001\u9f8d\u6372\u98a8\u2026\uff09\u653e\u5b8c\u5f8c\u540c\u4e00\u62db 3 \u79d2\u5167\u4e0d\u80fd\u518d\u653e\uff1b\u73a9\u5bb6\u8207\u50ad\u5175\u90fd\u5957\u7528\uff0c\u7d93\u5178\u6a21\u5f0f\u4e0d\u5957\u7528' });
    T.register({ id: 'crushcd', name: '\u7c89\u788e\u80fd\u91cf 3 \u79d2\u51b7\u537b', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
      desc: '\u5e7b\u8853\u5e2b\u7684\u300c\u7c89\u788e\u80fd\u91cf\u300d\u653e\u5b8c\u5f8c 3 \u79d2\u5167\u4e0d\u80fd\u518d\u653e\uff08\u7368\u7acb\u51b7\u537b\uff0c\u8ddf\u6c59\u6fc1\u4e4b\u6c34\u4e00\u6a23\uff09\uff1b\u73a9\u5bb6\u8207\u50ad\u5175\u90fd\u5957\u7528\uff0c\u7d93\u5178\u6a21\u5f0f\u4e0d\u5957\u7528' });
    T.register({ id: 'bossstun', name: '\u982d\u76ee\u7684\u885d\u64ca\u4e4b\u6688\u5fc5\u4e2d', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
      desc: '\u982d\u76ee\u7684\u885d\u64ca\u4e4b\u6688\u4e0d\u770b\u9b54\u9632\u8207\u6688\u7729\u62b5\u6297\uff0c100% \u6688\u7729\uff1b\u53ea\u6709\u8eab\u4e0a\u6709\u514d\u75ab\u6688\u7729\u6548\u679c\u624d\u64cb\u5f97\u4f4f\u3002\u7d93\u5178\u6a21\u5f0f\u4e0d\u5957\u7528' });
    T.register({ id: 'stunvuln', name: '\u6688\u7729\u4e2d\u53d7\u5230\u7684\u50b7\u5bb3 +15%', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
      desc: '\u4f60\u8207\u50ad\u5175\u5728\u6688\u7729\u72c0\u614b\u4e0b\u53d7\u5230\u7684\u50b7\u5bb3 +15%\uff1b\u7d93\u5178\u6a21\u5f0f\u4e0d\u5957\u7528' });
    T.register({ id: 'qiguflat', name: '\u5947\u53e4\u7378\u984d\u5916\u50b7\u5bb3\u4e0d\u4e58\u9b54\u6cd5\u500d\u7387', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
      desc: '\u5947\u53e4\u7378\u666e\u653b\u7684\u300c\u984d\u5916\u50b7\u5bb3\u300d\u6539\u6210\u76f4\u63a5\u52a0\u4e0a\u53bb\uff08\u8ddf\u7269\u7406\u666e\u653b\u4e00\u6a23\uff09\uff0c\u4e0d\u518d\u8ddf\u9b54\u6cd5\u50b7\u5bb3\u4e00\u8d77\u4e58\u9b54\u6cd5\u500d\u7387\uff1b\u7d93\u5178\u6a21\u5f0f\u4e0d\u5957\u7528' });
  }
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var classic = function (x) { var p = P(); return !!((x && x.classicMode) || (p && p.classicMode)); };
  var tk = function () { return (typeof state !== 'undefined' && state && Number(state.ticks)) || 0; };
  var EV = function (s) { try { return (0, eval)(s); } catch (e) { return undefined; } };

  
  var AOE_CD = 30;   
  var aoeOn = function (x) { return (!T || T.enabled('aoecd')) && !classic(x); };
  var isAoe = function (sk) { return !!(sk && sk.type === 'atk' && sk.dmgType === 'magic' && sk.target === 'all'); };
  var CRUSH = 'sk_illu_crush';
  var isCrush = function (sk) { return !!(sk && DB.skills[CRUSH] === sk); };
  
  var cdOn = function (sk, x) {
    if (classic(x)) return false;
    if (isAoe(sk)) return !T || T.enabled('aoecd');
    if (isCrush(sk)) return !T || T.enabled('crushcd');
    return false;
  };
  var cds = new WeakMap();   
  var mapOf = function (x) { var m = cds.get(x); if (!m) { m = Object.create(null); cds.set(x, m); } return m; };
  
  var cdLen = function (sk, x) { var h = W.__afkHiddenAoeCd, v = 0; try { v = typeof h === 'function' ? Number(h(sk, x)) || 0 : 0; } catch (e) {} return v > 0 ? v : AOE_CD; };
  var left = function (x, sid) {
    if (!x || !sid) return 0;
    var m = cds.get(x); if (!m || !m[sid]) return 0;
    var l = m[sid] - tk(); if (l > cdLen(DB.skills[sid], x) || l <= 0) { delete m[sid]; return 0; }   
    return l;
  };
  
  var lastFree = { x: null, sk: null, t: -1 };   
  var cdFree = function (sk, x) { var f = W.__afkAoeCdFree, r = false; if (!isAoe(sk) || typeof f !== 'function') return false; try { r = !!f(sk, x); } catch (e) { r = false; } if (r) { lastFree.x = x; lastFree.sk = sk; lastFree.t = tk(); } return r; };
  var freeNow = function (x, sid) { return !!(sid && lastFree.x === x && lastFree.sk === DB.skills[sid] && lastFree.t === tk()); };
  var mark = function (x, sid) { if (x && sid) mapOf(x)[sid] = tk() + cdLen(DB.skills[sid], x); };

  
  if (typeof W.castSkill === 'function') {
    var oCast = W.castSkill;
    W.castSkill = function (skId) {
      var sk = DB.skills[skId], p = P();
      if (!p || !cdOn(sk, p)) return oCast.apply(this, arguments);
      var free = !!(EV('typeof _royalFreeCast !== "undefined" && _royalFreeCast') || EV('typeof _echoFree !== "undefined" && _echoFree'));
      if (!free && left(p, skId) > 0) return false;
      var r = oCast.apply(this, arguments);
      if (r && !free && !cdFree(sk, p)) mark(p, skId);
      return r;
    };
    try { (0, eval)('castSkill = window.castSkill'); } catch (e) {}
  }
  
  if (typeof W.allyActWithSkillGate === 'function') {
    var oGate = W.allyActWithSkillGate;
    W.allyActWithSkillGate = function (ally, actFn) {
      var sid = ally && ally._atkSkill, sk = sid && DB.skills[sid];
      if (!cdOn(sk, ally)) return oGate.apply(this, arguments);
      if (left(ally, sid) > 0) {   
        ally._atkSkill = '';
        try { return oGate.call(this, ally, actFn); } finally { ally._atkSkill = sid; }
      }
      var r = oGate.apply(this, arguments);
      if (r === true && !cdFree(sk, ally)) mark(ally, sid);
      return r;
    };
    try { (0, eval)('allyActWithSkillGate = window.allyActWithSkillGate'); } catch (e) {}
  }

  
  var qOn = function (x) { return (!T || T.enabled('qiguflat')) && !classic(x); };
  W.__afkQiguFlat = function (raw, actor, wpn, target, ele) {
    try {
      if (!actor || !qOn(actor)) return raw;
      var d = actor.d || {}, ex = Math.max(0, Number(d.extraDmg) || 0); if (!ex) return raw;
      var B = W.AFK_RELIC_WEAPON_BRIDGE;
      var coef = B ? B.qiguCoef(actor, wpn, target, ele) : weaponMagicDamageCoef(d, wpn, target, ele);
      if (!(coef > 0)) return raw;
      return Math.max(0, raw - ex * coef + ex);
    } catch (e) { return raw; }
  };


  
  var SHOCK = '\u885d\u64ca\u4e4b\u6688';
  var shockOn = function (mob) { var p = P(); return !!(mob && mob.boss && p && !p.classicMode && (!T || T.enabled('bossstun'))); };
  var SLOTS = function () { return (typeof WEIGHT_COUNT_SLOTS !== 'undefined' && WEIGHT_COUNT_SLOTS) || ['wpn', 'offwpn', 'shield', 'helm', 'armor', 'shin', 'tshirt', 'cloak', 'gloves', 'boots', 'amulet', 'ear1', 'ear2', 'ring1', 'ring2', 'ring3', 'ring4', 'belt', 'eye', 'pet', 'doll']; };
  
  
  var stunImmune = function (who) {
    if (!who) return false;
    try { if (W.__afkAbnForce && W.__afkAbnForce.scope()) return false; } catch (e) {}   
    if (who.immStun || (who.d && who.d.immStun)) return true;
    var eq = who.eq || {}, ks = SLOTS();
    for (var i = 0; i < ks.length; i++) { var e = eq[ks[i]], dd = e && DB.items[e.id]; if (dd && (dd.immStun || (Number(dd.stunResist) || 0) >= 100)) return true; }
    return false;
  };
  var shockDepth = 0;
  var inShock = function (fn) { shockDepth++; try { return fn(); } finally { shockDepth--; } };
  var BIG = 1e7;
  var boosted = function (sk) {   
    var c = {}; for (var k in sk) c[k] = sk[k];
    if (c.type === 'stun') c.pbase = BIG;
    if (c.sec && c.sec.type === 'stun') { var s2 = {}; for (var j in c.sec) s2[j] = c.sec[j]; s2.pbase = BIG; c.sec = s2; }
    return c;
  };
  var isShock = function (sk) { return !!(sk && sk.skn === SHOCK && (sk.type === 'stun' || (sk.sec && sk.sec.type === 'stun'))); };
  
  if (typeof W.playerStatusResisted === 'function') {
    var oPSR = W.playerStatusResisted;
    W.playerStatusResisted = function (kind) { if (shockDepth > 0 && kind === 'stun') return stunImmune(P()); return oPSR.apply(this, arguments); };
    try { (0, eval)('playerStatusResisted = window.playerStatusResisted'); } catch (e) {}
  }
  if (typeof W.allyStatusResisted === 'function') {
    var oASR = W.allyStatusResisted;
    W.allyStatusResisted = function (ally, kind) { if (shockDepth > 0 && kind === 'stun') return stunImmune(ally); return oASR.apply(this, arguments); };
    try { (0, eval)('allyStatusResisted = window.allyStatusResisted'); } catch (e) {}
  }
  
  var wrapMagic = function (name, allyArg) {
    if (typeof W[name] !== 'function') return;
    var o = W[name];
    W[name] = function (mob, sk) {
      if (!isShock(sk) || !shockOn(mob)) return o.apply(this, arguments);
      var who = allyArg ? arguments[2] : P(), args = Array.prototype.slice.call(arguments);
      if (sk.type === 'stun' && stunImmune(who)) {
        try { if (typeof logCombat === 'function') logCombat('<span class="text-sky-300 font-bold">' + (allyArg ? ((who && who._allyName) || '\u50ad\u5175') + ' \u514d\u75ab' : '\u4f60\u514d\u75ab\u4e86') + '\u6688\u7729\uff01</span>', 'magic'); } catch (e) {}
        return;
      }
      args[1] = boosted(sk);
      var self = this;
      return inShock(function () { return o.apply(self, args); });
    };
    try { (0, eval)(name + ' = window.' + name); } catch (e) {}
  };
  wrapMagic('applyMobMagic', false);
  wrapMagic('applyMobMagicToAlly', true);
  
  if (typeof W.enemyPhysicalAttack === 'function') {
    var oEPA = W.enemyPhysicalAttack;
    W.enemyPhysicalAttack = function (mob, idx, stunChance) {
      if (!(stunChance > 0) || !shockOn(mob)) return oEPA.apply(this, arguments);
      var args = Array.prototype.slice.call(arguments); args[2] = 1000;
      var self = this;
      return inShock(function () { return oEPA.apply(self, args); });
    };
    try { (0, eval)('enemyPhysicalAttack = window.enemyPhysicalAttack'); } catch (e) {}
  }
  
  W.__afkShockResist = function (who, mob) { return shockOn(mob) ? stunImmune(who) : null; };

  
  var VULN = 1.15;
  var stunned = function (ent) { var st = ent && (ent.statuses || ent._statuses); return !!(st && st.stun > 0); };
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent) {
    var p = P(); if (!p || p.classicMode || (T && !T.enabled('stunvuln'))) return 1;
    if (!(ent === p || (p.allies || []).indexOf(ent) >= 0)) return 1;
    return stunned(ent) ? VULN : 1;
  });

  W.__afkBalance1101 = { AOE_CD: AOE_CD, cdLen: cdLen, isAoe: isAoe, isCrush: isCrush, cdOn: cdOn, aoeLeft: left, aoeOn: aoeOn, freeNow: freeNow, qOn: qOn, stunImmune: stunImmune, shockOn: shockOn, VULN: VULN };
})();

}catch(e){try{console.error("[pack] afk-balance1101.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'autosupply', name: '\u81ea\u52d5\u559d\u4e09\u6bb5\u52a0\u901f\u85e5\u6c34\u3001\u589e\u76ca\u6599\u7406', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u6280\u80fd\u8a2d\u5b9a\u7684\u85e5\u6c34\u5340\u591a\u5169\u500b\u52fe\u9078\uff1a\u4e09\u6bb5\u52a0\u901f\u85e5\u6c34\u3001\u589e\u76ca\u6599\u7406\uff1b\u8eab\u4e0a\u6c92\u6709\u6548\u679c\u6642\u81ea\u52d5\u4f7f\u7528\uff0c\u80cc\u5305\u6c92\u6709\u5c31\u81ea\u52d5\u5411\u6d1b\u4f9d\u7684\u50f9\u683c\u8cb7\u4e00\u4efd' });
  var on = function () { return !T || T.enabled('autosupply'); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var A = function () { return W.AFK_TTMI_ITEMS || null; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var cfg = function (p) { p = p || P(); if (!p) return { haste3: false, food: false, foodSel: 'all' }; var c = p._afkAutoSupply; if (!c || typeof c !== 'object') c = p._afkAutoSupply = { haste3: false, food: false, foodSel: 'all' }; return c; };
  var stock = function () { var a = A(); try { var s = a && a.shopStock ? a.shopStock() : []; return (Array.isArray(s) ? s : Object.keys(s || {})).map(function (x) { return typeof x === 'string' ? x : (x && x.id); }).filter(Boolean); } catch (e) { return []; } };
  var isH3 = function (d) { return !!(d && !d.ttmiRiftOnly && !d.gmOnly && (d.ttmiAction === 'thirdHaste' || (d.ttmiHaste || []).some(function (h) { return h && h.stage === 3 && !h.moveOnly; }))); };
  var FOOD_PREFIX = 'ttmi_mix_food_';
  var isFood = function (id) { var d = DB.items[id]; return !!(d && id.indexOf(FOOD_PREFIX) === 0 && d.ttmiBuffFamily === 'food' && !d.ttmiRiftOnly); };
  var priceOf = function (id) { var a = A(); try { var v = a && a.price ? Number(a.price(id)) : 0; return Number.isFinite(v) && v > 0 ? Math.ceil(v) : 0; } catch (e) { return 0; } };
  var bestH3 = function () {
    var ids = stock().filter(function (id) { return isH3(DB.items[id]) && priceOf(id) > 0 && !(A().priceDia && A().priceDia(id)); });
    ids.sort(function (a, b) { return ((DB.items[b].dur || 0) - (DB.items[a].dur || 0)) || (priceOf(a) - priceOf(b)) || (a < b ? -1 : 1); });
    return ids[0] || null;
  };
  var foods = function () { return stock().filter(isFood); };
  var invOf = function (pred) { var p = P(); return (p.inv || []).find(function (i) { return i && pred(i.id); }) || null; };
  var potBlocked = function () { try { return typeof pvpArenaPotionBlocked === 'function' && pvpArenaPotionBlocked(); } catch (e) { return false; } };
  var stats = { used: 0, bought: 0, gold: 0 };

  
  var supply = function (pred, buyId) {
    var p = P(), it = invOf(pred);
    if (!it && buyId) {
      var cost = priceOf(buyId);
      if (!cost || (p.gold || 0) < cost) return false;
      p.gold -= cost; stats.gold += cost; stats.bought++;
      try { gainItem(buyId, 1, true, true); } catch (e) { p.gold += cost; return false; }
      try { if (typeof logSys === 'function' && !(state && state.ff)) logSys('\u81ea\u52d5\u82b1\u8cbb ' + cost.toLocaleString() + ' \u91d1\u5e63\u8cfc\u8cb7\u4e86 1 \u4efd' + esc(DB.items[buyId].n) + '\u3002'); } catch (e) {}
      it = invOf(function (id) { return id === buyId; });
    }
    if (!it) return false;
    try { useItem(it.uid, true); stats.used++; return true; } catch (e) { return false; }
  };
  var buffLeft = function (k) { var p = P(); return Number(p && p.buffs && p.buffs[k]) || 0; };

  var step = function () {
    var p = P(); if (!p || !on() || p.classicMode || p.dead || !A() || potBlocked()) return;
    var c = cfg(p);
    if (c.haste3 && buffLeft('ttmi_haste3') <= 0) supply(function (id) { return isH3(DB.items[id]); }, bestH3());
    riftOut(p, c);
    if (c.food) {
      var list = foods(), want = c.foodSel && c.foodSel !== 'all' ? [c.foodSel] : list;
      want.forEach(function (id) { if (!isFood(id) || buffLeft('ttmi_food:' + id) > 0) return; supply(function (x) { return x === id; }, list.indexOf(id) >= 0 ? id : null); });
    }
  };

  
  
  var RS = function () { return W.__afkRiftSupply || null; };
  var riftOutOk = function () { var r = RS(); try { return !!(r && r.outOn && r.outOn()); } catch (e) { return false; } };
  
  var OUT_BUY = { h1: 50, h2: 50, h3: 50, blue: 30 };
  var credits = function () { var A0 = A(), cid = null; try { cid = A0 && A0.resolve ? A0.resolve(12039) : null; } catch (e) {} if (!cid) return { id: null, n: 0 }; var p = P(); return { id: cid, n: (p.inv || []).reduce(function (s, it) { return s + (it && it.id === cid && !it.lock ? Math.max(0, Number(it.cnt) || 1) : 0); }, 0) }; };
  var diaHave = function () { try { return Math.max(0, Math.floor(Number(W.pandoraGetSharedDiamonds()) || 0)); } catch (e) { return 0; } };
  var riftRetry = { p: null };   
  var riftOut = function (p, c) {
    var r = RS(); if (!r || !(c.riftHaste || c.riftBlue) || !riftOutOk()) return;
    var A0 = A(), inR = false; try { inR = !!(A0 && A0.inRift && A0.inRift()); } catch (e) {}
    var ids = r.ids(), DC = W.__afkDiaCost;
    var ks = (c.riftHaste ? ['h1', 'h2', 'h3'] : []).concat(c.riftBlue ? ['blue'] : []);
    ks.forEach(function (k) {
      if ((Number(p.buffs && p.buffs[r.BUFF[k]]) || 0) > 0) return;
      var tk = (typeof state !== 'undefined' && state) ? Number(state.ticks) || 0 : 0;
      if (riftRetry.p === p && riftRetry[k] > tk && riftRetry[k] - tk <= 5) return;
      riftRetry.p = p; riftRetry[k] = tk + 5;
      var it = (p.inv || []).find(function (x) { return x && x.id === ids[k] && !x.lock && (Number(x.cnt) || 1) > 0; }) || null;
      if (!it) {
        var d = DB.items[ids[k]]; if (!d) return;
        if (inR) {   
          var cr = credits(), cost = Number(d.ttmiCost) || 0;
          if (!cost || cr.n < cost || !A0.riftBuy) return;
          try { if (A0.riftBuy(ids[k], 1)) { stats.bought++; riftRetry[k] = 0; if (typeof logSys === 'function' && !(state && state.ff)) logSys('\u81ea\u52d5\u82b1\u8cbb ' + cost + ' \u6230\u52f3\u514c\u63db\u4e86 1 \u74f6' + esc(d.n) + '\u3002'); } } catch (e) {}
          return;
        }
        var price = OUT_BUY[k], fee = r.OUT_FEE || 10;
        try { if (DC && DC.check(fee)) return; } catch (e) { return; }
        if (diaHave() < price + fee) return;   
        var res = null; try { res = W.pandoraAdjustSharedDiamonds(-price) || {}; } catch (e) { res = {}; }
        if (!res.ok) return;
        try { gainItem(ids[k], 1, true, true); } catch (e) { try { W.pandoraAdjustSharedDiamonds(price); } catch (e2) {} return; }
        stats.bought++;
        try { if (typeof logSys === 'function' && !(state && state.ff)) logSys('\u81ea\u52d5\u82b1\u8cbb ' + price + ' \u9f8d\u4e4b\u947d\u77f3\u8cfc\u8cb7\u4e86 1 \u74f6' + esc(d.n) + '\u3002'); } catch (e) {}
        it = (p.inv || []).find(function (x) { return x && x.id === ids[k] && !x.lock; }) || null;
        if (!it) return;
      }
      if (inR) return;   
      try { if (DC && DC.check(r.OUT_FEE)) return; } catch (e) { return; }   
      try { if (r.use(it, true) === true) { stats.used++; riftRetry[k] = 0; } } catch (e) {}
    });
  };

  
  var ui = function () {
    var p = P(), arrow = document.getElementById('set-auto-buy-arrow'), box = arrow && arrow.closest('label') && arrow.closest('label').parentElement;
    var old = document.getElementById('afk-autosupply-rows');
    if (!box || !p || !on() || p.classicMode) { if (old) old.style.display = 'none'; return; }
    if (!old) {
      old = document.createElement('div'); old.id = 'afk-autosupply-rows'; old.className = 'col-span-2 grid grid-cols-2 gap-x-3 gap-y-1.5 items-center';
      old.innerHTML = '<label class="cursor-pointer flex items-center gap-2"><input type="checkbox" id="set-afk-haste3" class="w-4 h-4"> <span class="text-emerald-300">\u4e09\u6bb5\u52a0\u901f\u85e5\u6c34</span></label>'
        + '<label class="cursor-pointer flex items-center gap-2"><input type="checkbox" id="set-afk-food" class="w-4 h-4"> <span class="text-orange-200">\u589e\u76ca\u6599\u7406</span></label>'
        + '<label class="cursor-pointer flex items-center gap-2" id="afk-rift-haste-row"><input type="checkbox" id="set-afk-rift-haste" class="w-4 h-4"> <span class="text-violet-300" id="afk-rift-haste-lb">\u6642\u7a7a\u88c2\u75d5\u52a0\u901f\u85e5\u6c34</span></label>'
        + '<label class="cursor-pointer flex items-center gap-2" id="afk-rift-blue-row"><input type="checkbox" id="set-afk-rift-blue" class="w-4 h-4"> <span class="text-violet-300" id="afk-rift-blue-lb">\u6642\u7a7a\u88c2\u75d5\u9b54\u529b\u85e5\u6c34</span></label>'
        + '<div id="afk-food-sel-row" class="col-span-2 flex items-center gap-2 text-xs text-slate-400"><span>\u6599\u7406</span><select id="set-afk-food-sel" class="flex-1 bg-slate-900 border text-orange-200 px-2 py-1 rounded text-xs"></select></div>';
      box.insertBefore(old, arrow.closest('label'));
      old.addEventListener('change', function (ev) {
        var c = cfg(); if (!c) return;
        if (ev.target.id === 'set-afk-haste3') c.haste3 = !!ev.target.checked;
        if (ev.target.id === 'set-afk-food') c.food = !!ev.target.checked;
        if (ev.target.id === 'set-afk-food-sel') c.foodSel = ev.target.value || 'all';
        if (ev.target.id === 'set-afk-rift-haste') c.riftHaste = !!ev.target.checked;
        if (ev.target.id === 'set-afk-rift-blue') c.riftBlue = !!ev.target.checked;
        sync(); try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
      });
    }
    old.style.display = '';
    sync();
  };
  var lastSel = null;   
  var sync = function () {
    var p = P(); if (!p) return; var c = cfg(p);
    var h = document.getElementById('set-afk-haste3'), f = document.getElementById('set-afk-food'), s = document.getElementById('set-afk-food-sel'), row = document.getElementById('afk-food-sel-row');
    if (h) h.checked = !!c.haste3; if (f) f.checked = !!c.food;
    if (s) {
      var list = foods(), key = list.join(',');
      if (key !== lastSel) { lastSel = key; s.innerHTML = '<option value="all">\u5168\u90e8\u71df\u990a\u6599\u7406\uff08\u5404\u76e4\u758a\u52a0\uff09</option>' + list.map(function (id) { return '<option value="' + esc(id) + '">' + esc(DB.items[id].n) + '\uff08' + priceOf(id).toLocaleString() + ' \u91d1\u5e63\uff09</option>'; }).join(''); }
      s.value = (c.foodSel && list.indexOf(c.foodSel) >= 0) ? c.foodSel : 'all';
    }
    if (row) row.style.display = c.food ? '' : 'none';
    var rok = riftOutOk(), fee = (RS() && RS().OUT_FEE) || 10;
    [['afk-rift-haste', 'riftHaste', '\u6642\u7a7a\u88c2\u75d5\u52a0\u901f\u85e5\u6c34\uff081\uff5e3 \u6bb5\uff09'], ['afk-rift-blue', 'riftBlue', '\u6642\u7a7a\u88c2\u75d5\u9b54\u529b\u85e5\u6c34']].forEach(function (x) {
      var r0 = document.getElementById(x[0] + '-row'), cb = document.getElementById('set-' + x[0]), lb = document.getElementById(x[0] + '-lb');
      if (r0) { r0.style.display = rok ? '' : 'none'; r0.title = '\u6c92\u6709\u6548\u679c\u6642\u81ea\u52d5\u559d\uff1b\u80cc\u5305\u6c92\u6709\u5c31\u81ea\u52d5\u8cb7\uff08\u88c2\u75d5\u5167\u82b1\u6230\u52f3\u3001\u4e00\u822c\u5730\u5716\u82b1\u9f8d\u947d\uff09\uff0c\u4e0d\u5920\u5c31\u4e0d\u8cb7\u4e0d\u559d'; }
      if (cb) cb.checked = !!c[x[1]];
      if (lb) {
        var bp = x[1] === 'riftBlue' ? OUT_BUY.blue : OUT_BUY.h1, cc = (RS() && DB.items[RS().ids()[x[1] === 'riftBlue' ? 'blue' : 'h1']] || {}).ttmiCost || 0;
        var t = x[2] + '<br><small class="text-slate-400">\u6c92\u6709\u5c31\u81ea\u52d5\u8cb7\uff1a\u88c2\u75d5\u5167 ' + cc + ' \u6230\u52f3\uff0f\u74f6\u3001\u4e00\u822c\u5730\u5716 ' + bp + ' \u9f8d\u947d\uff0f\u74f6\uff1b\u4e00\u822c\u5730\u5716\u6bcf\u6b21\u559d\u53e6\u4ed8 ' + fee + ' \u9f8d\u947d\uff0b' + (fee * 10) + ' \u842c\u91d1\u5e63</small>';
        if (lb.innerHTML !== t) lb.innerHTML = t;
      }
    });
    var hl = h && h.closest('label'); if (hl) { var b = bestH3(); hl.title = b ? '\u6c92\u6709\u4e09\u6bb5\u52a0\u901f\u6642\u81ea\u52d5\u559d\uff1b\u80cc\u5305\u6c92\u6709\u5c31\u8cb7\u300c' + DB.items[b].n + '\u300d\uff08' + priceOf(b).toLocaleString() + ' \u91d1\u5e63\uff09' : '\u6d1b\u4f9d\u6c92\u6709\u8ce3\u4e09\u6bb5\u52a0\u901f\u85e5\u6c34'; }
  };

  var lastP = null;
  if (typeof W.autoActions === 'function') {
    var oAA = W.autoActions;
    W.autoActions = function () {
      var r = oAA.apply(this, arguments);
      try { var p = P(); if (p !== lastP) { lastP = p; ui(); } step(); } catch (e) { console.warn('[AFK-autosupply]', e); }
      return r;
    };
    try { (0, eval)('autoActions = window.autoActions'); } catch (e) {}
  }
  ['loadGame', 'renderTabs'].forEach(function (fn) {
    var o = W[fn]; if (typeof o !== 'function') return;
    W[fn] = function () { var r = o.apply(this, arguments); try { if (fn === 'loadGame' || !document.getElementById('afk-autosupply-rows')) ui(); } catch (e) {} return r; };
    try { (0, eval)(fn + ' = window.' + fn); } catch (e) {}
  });
  setTimeout(function () { try { ui(); } catch (e) {} }, 0);

  W.__afkAutoSupply = { OUT_BUY: OUT_BUY, step: step, riftOut: riftOut, ui: ui, sync: sync, cfg: cfg, bestH3: bestH3, foods: foods, stats: stats, isH3: isH3 };
})();

}catch(e){try{console.error("[pack] afk-autosupply.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'riftsupply', name: '\u88c2\u75d5\u88dc\u7d66\u589e\u5f37', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u88c2\u75d5\u5c08\u7528\u7684\u52a0\u901f\u85e5\u6c34\u6548\u679c 2 \u500d\u3001\u9b54\u529b\u85e5\u6c34 MP \u81ea\u7136\u6062\u5fa9 +50%\uff0c\u90fd\u53ef\u8ddf\u4e00\u822c\u7248\u758a\u52a0\uff1b\u6cbb\u7652\u85e5\u6c34\u6062\u5fa9 5000 HP\u3001\u77ac\u9593\u6cbb\u7652\u85e5\u6c34\u6062\u5fa9 30% HP\u3001\u9b54\u529b\u6062\u5fa9\u5291 200 MP\u3001\u89e3\u6bd2\u85e5\u6c34\u6e05\u9664\u6240\u6709\u8ca0\u9762\u72c0\u614b\u4e26\u514d\u75ab 5 \u79d2\uff1b\u65b0\u589e\u66b4\u8d70\u6291\u5236\u5291\u3001\u9ab8\u4e4b\u8b77\u7b26\uff1b\u88c2\u75d5\u88e1\u81ea\u52d5\u4f7f\u7528' });
  if (T && T.register) T.register({ id: 'riftout', name: '\u88c2\u75d5\u52a0\u901f\u8207\u9b54\u529b\u85e5\u6c34\u5e36\u51fa\u88c2\u75d5', group: '\u904a\u6232\u73a9\u6cd5', parent: 'riftsupply', seal: true,
    desc: '\u88c2\u75d5\u5c08\u7528\u7684 1\uff0f2\uff0f3 \u6bb5\u52a0\u901f\u85e5\u6c34\u8207\u9b54\u529b\u85e5\u6c34\u96e2\u958b\u88c2\u75d5\u4e0d\u6703\u6d88\u5931\uff0c\u5728\u4e00\u822c\u5730\u5716\u6bcf\u7528\u4e00\u6b21\u6536\u9f8d\u4e4b\u947d\u77f3 10' });
  var on = function () { return !T || (T.enabled('riftsupply') && T.enabled('ttmi-items')); };
  var outOn = function () { var p = P(); return !!(p && !p.classicMode && on() && (!T || T.enabled('riftout'))); };
  var OUT = { h1: 1, h2: 1, h3: 1, blue: 1 }, OUT_FEE = 10;   
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var A = function () { return W.AFK_TTMI_ITEMS || null; };
  var R = function (sid) { var a = A(); try { return a && a.resolve ? a.resolve(sid) : null; } catch (e) { return null; } };
  var inRift = function () { var a = A(); try { return !!(a && a.inRift && a.inRift()); } catch (e) { return false; } };
  var tk = function () { return (typeof state !== 'undefined' && state && Number(state.ticks)) || 0; };
  var say = function (h, silent) { try { if (!silent && typeof logSys === 'function' && !(state && state.ff)) logSys(h); } catch (e) {} };
  var active = function (p) { p = p || P(); return !!(p && on() && !p.classicMode && inRift()); };

  var HEAL = 5000, HEAL2_PCT = 0.30, MPV = 200, CD = 150, IMMUNE = 50;   
  var CDS = { heal: 150, heal2: 100, mp: 150, anti: 150, calm: 600 };
  var BONE_SEC = 60, BONE_CUT = 0.20, CALM_STACKS = 2;
  var BUFF = { h1: 'afk_rift_h1', h2: 'afk_rift_h2', h3: 'afk_rift_h3', blue: 'afk_rift_blue', bone: 'afk_rift_bone' };
  var BLUE_K = 1.5;
  var K1 = 1 + 0.33 * 2, K2 = 1 + 0.33 * 2, K3 = 1 + 0.15 * 2;
  var NAMES = {}; NAMES[BUFF.h1] = '\u88c2\u75d5\u52a0\u901f\uff081 \u6bb5×2\uff09'; NAMES[BUFF.h2] = '\u88c2\u75d5\u52a0\u901f\uff082 \u6bb5×2\uff09'; NAMES[BUFF.h3] = '\u88c2\u75d5\u52a0\u901f\uff083 \u6bb5×2\uff09'; NAMES[BUFF.blue] = '\u88c2\u75d5\u9b54\u529b\uff08+50%\uff09'; NAMES[BUFF.bone] = '\u9ab8\u4e4b\u8b77\u7b26';
  if (typeof BUFF_NAMES !== 'undefined') Object.keys(NAMES).forEach(function (k) { BUFF_NAMES[k] = NAMES[k]; });
  
  var CALM_ID = 'afk_rift_calm', BONE_ID = 'afk_rift_bone';
  (function defineNew() {
    if (typeof DB === 'undefined' || !DB.items) return;
    var img = function (sid, fb) { var id = R(sid), d = id && DB.items[id]; return (d && d.img) || fb || ''; };
    var amulet = ''; try { var k = Object.keys(DB.items).find(function (id) { var d = DB.items[id]; return d && d.img && /\u8b77\u7b26/.test(d.n || '') && d.type === 'acc'; }); amulet = k ? DB.items[k].img : ''; } catch (e) {}
    var lim = ' \u50c5\u9650\u6642\u7a7a\u88c2\u75d5\u5167\u4f7f\u7528\uff0c\u96e2\u5834\u5f8c\u6d88\u5931\u3002';
    if (!DB.items[CALM_ID]) DB.items[CALM_ID] = { n: '\u66b4\u8d70\u6291\u5236\u5291\uff08\u88c2\u75d5\u5c08\u7528\uff09', type: 'misc', req: 'all', gachaWeight: 0, p: 0, ttmiRiftOnly: true, noTrade: true, eff: 'ttmi_item', c: 'text-violet-300', img: img(12038),
      d: '\u628a\u982d\u76ee\u6642\u7a7a\u66b4\u8d70\u8d8a\u758a\u8d8a\u91cd\u7684\u90e8\u5206\u6b78\u96f6\uff08\u5f9e\u6bcf\u79d2 5% \u91cd\u65b0\u7b97\u8d77\uff09\u3002\u51b7\u537b 60 \u79d2\uff1b\u6c92\u6709\u982d\u76ee\u5728\u66b4\u8d70\u6642\u7528\u4e0d\u4e86\u3002' + lim };
    if (!DB.items[BONE_ID]) DB.items[BONE_ID] = { n: '\u9ab8\u4e4b\u8b77\u7b26\uff08\u88c2\u75d5\u5c08\u7528\uff09', type: 'misc', req: 'all', gachaWeight: 0, p: 0, ttmiRiftOnly: true, noTrade: true, eff: 'ttmi_item', c: 'text-violet-300', img: amulet || img(12035),
      d: '60 \u79d2\u5167\uff0c\u4f60\u8207\u50ad\u5175\u53d7\u5230\u7684\u771f\u5be6\u50b7\u5bb3\uff08\u6642\u7a7a\u66b4\u8d70\u3001\u88c2\u75d5\u5d29\u584c\u7b49\uff09\u221220%\u3002\u6548\u679c\u9084\u5728\u6642\u4e0d\u80fd\u518d\u7528\u3002' + lim };
    if (on()) { DB.items[CALM_ID].ttmiCost = 20; DB.items[BONE_ID].ttmiCost = 15; }
    var a = A(); if (a && typeof a.addRift === 'function') { a.addRift(CALM_ID); a.addRift(BONE_ID); }
  })();
  
  var ID = {};
  var ids = function () {
    if (ID.ok) return ID;
    var m = { heal1: 12029, heal2: 12030, h1: 12031, h2: 12032, h3: 12033, blue: 12034, mp: 12035, anti: 12038 };
    Object.keys(m).forEach(function (k) { ID[k] = R(m[k]); });
    ID.calm = CALM_ID; ID.bone = BONE_ID;
    ID.ok = !!ID.heal1; return ID;
  };
  var kindOf = function (id) { var I = ids(); for (var k in I) if (k !== 'ok' && I[k] === id) return k; return null; };

  
  var cdOf = function (k) { return CDS[k] || CD; };
  var cdLeft = function (p, k) { var c = p._afkRiftCd || {}; var v = (c[k] || 0) - tk(); if (v > cdOf(k)) { c[k] = 0; return 0; } return Math.max(0, v); };
  var setCd = function (p, k) { (p._afkRiftCd = p._afkRiftCd || {})[k] = tk() + cdOf(k); };
  var DEBUFF = ['stun', 'freeze', 'stone', 'paralyze', 'sleep', 'silence', 'magicseal', 'poison', 'venom', 'deadlyPoison', 'poisonDmg', 'poisonTick', 'poisonStacks',
    'burn', 'burnStacks', 'scald', 'evilAura', 'weaken', 'disease', 'blind', 'potionFrost', 'foulWater', 'slow', 'slowAtk', 'bind', 'bleed', 'bleedStacks', 'curse', 'fear', 'confuse', 'mrDown', 'acDown'];
  var HARD = ['stun', 'freeze', 'stone', 'paralyze', 'sleep', 'silence', 'magicseal'];
  var cleanse = function (p) {
    var st = p.statuses || {}, n = 0;
    DEBUFF.forEach(function (k) { if (st[k] > 0) { st[k] = 0; n++; } });
    if (PLAYER_DEBUFF_NAME_SAFE()) Object.keys(PLAYER_DEBUFF_NAME).forEach(function (k) { if (st[k] > 0) { st[k] = 0; n++; } });
    return n;
  };
  var PLAYER_DEBUFF_NAME_SAFE = function () { return typeof PLAYER_DEBUFF_NAME !== 'undefined' && PLAYER_DEBUFF_NAME; };
  var immune = function (p) { return !!(p && (p._afkRiftImmune || 0) > tk() && active(p)); };

  var consume = function (p, it) { it.cnt = (it.cnt || 1) - 1; if (it.cnt <= 0) p.inv.splice(p.inv.indexOf(it), 1); };
  var recalc = function () { try { if (typeof calcStats === 'function') calcStats(); } catch (e) {} };
  var DUR = function (id) { var d = DB.items[id]; return Number(d && d.dur) || 600; };
  
  var use = function (it, silent) {
    var p = P(); if (!p || !it) return null;
    var k = kindOf(it.id); if (!k) return null;
    var outside = !active(p) && OUT[k] && outOn() && !inRift();
    if (!active(p) && !outside) return null;
    if (p.dead || it.lock || !(it.cnt > 0)) return false;
    if (outside) {
      var DC = W.__afkDiaCost, miss = DC ? DC.check(OUT_FEE) : null;
      if (miss) { say('<span class="text-amber-300">\u5728\u88c2\u75d5\u5916\u4f7f\u7528\u8981' + DC.txt(OUT_FEE) + '\uff1a' + miss + '\u3002</span>', false); return false; }
      if (DC && !DC.pay(OUT_FEE)) { say('<span class="text-amber-300">\u9f8d\u4e4b\u947d\u77f3\u5e33\u6236\u66ab\u6642\u7121\u6cd5\u5beb\u5165\uff0c\u6c92\u6709\u4f7f\u7528\u3002</span>', false); return false; }
      p._afkRiftOut = p._afkRiftOut || {}; p._afkRiftOut[k] = 1;
    } else if (p._afkRiftOut) delete p._afkRiftOut[k];
    var d = DB.items[it.id];
    if (k === 'heal1') {
      if (cdLeft(p, 'heal') > 0) return false;
      p.hp = Math.min(p.mhp, (p.hp || 0) + Math.floor(HEAL * (typeof W.__afkGdHealMult === 'function' ? W.__afkGdHealMult() : 1))); setCd(p, 'heal');
    } else if (k === 'heal2') {
      if (cdLeft(p, 'heal2') > 0) return false;
      p.hp = Math.min(p.mhp, (p.hp || 0) + Math.floor((Number(p.mhp) || 0) * HEAL2_PCT * (typeof W.__afkGdHealMult === 'function' ? W.__afkGdHealMult() : 1))); setCd(p, 'heal2');
    } else if (k === 'calm') {
      var R2 = W.__afkRift2, en = R2 && R2.enrage ? R2.enrage() : null;
      if (cdLeft(p, 'calm') > 0) return false;
      if (!en || !(en.pct > 0)) { say('<span class="text-amber-300">\u73fe\u5728\u6c92\u6709\u982d\u76ee\u5728\u6642\u7a7a\u66b4\u8d70\u3002</span>', silent); return false; }
      R2.calm(); setCd(p, 'calm');
    } else if (k === 'bone') {
      if (p.buffs[BUFF.bone] > 0) { say('<span class="text-amber-300">\u9ab8\u4e4b\u8b77\u7b26\u7684\u6548\u679c\u9084\u5728\u3002</span>', silent); return false; }
      p.buffs[BUFF.bone] = BONE_SEC;
    } else if (k === 'mp') {
      if (cdLeft(p, 'mp') > 0) return false;
      p.mp = Math.min(p.mmp, (p.mp || 0) + MPV); setCd(p, 'mp');
    } else if (k === 'anti') {
      if (cdLeft(p, 'anti') > 0) return false;
      cleanse(p); p._afkRiftImmune = tk() + IMMUNE; setCd(p, 'anti');
    } else {
      p.buffs[BUFF[k]] = DUR(it.id); recalc();
    }
    consume(p, it);
    try { if (typeof renderTabs === 'function' && !silent) renderTabs(); } catch (e) {}
    say('\u4f7f\u7528\u4e86 ' + (d ? d.n : '\u88c2\u75d5\u88dc\u7d66') + '\u3002', silent);
    return true;
  };

  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uidv, silent) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uidv; });
      if (it) { var r = null; try { r = use(it, silent); } catch (e) { console.warn('[AFK-riftsupply]', e); } if (r !== null) return r; }
      return oUse.apply(this, arguments);
    };
    try { (0, eval)('useItem = window.useItem'); } catch (e) {}
  }

  
  
  if (typeof W.__afkDimRiftOn !== 'function') W.__afkDimRiftOn = function () { return false; };
  var dimOn = function () { try { return !!W.__afkDimRiftOn(); } catch (e) { return false; } };
  var leader = null;   
  var allyCalc = function () { try { return typeof _recomputingAlly !== 'undefined' && !!_recomputingAlly; } catch (e) { return false; } };
  
  var bf = function (p, k) { return !!(p && p.buffs && p.buffs[BUFF[k]] > 0 && (active(p) || (OUT[k] && outOn()))); };
  var anyOut = function (p) { return Object.keys(OUT).some(function (k) { return bf(p, k); }); };
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = P(), src = p;
        if (allyCalc()) { if (!dimOn() || !leader || leader === p) return r; src = leader; }   
        else if (p) leader = p;
        if (!p || !p.d || !src || !(active(src) || anyOut(src))) return r;
        var d = p.d, a = 1, c = 1;
        if (bf(src, 'h1')) a *= K1;
        if (bf(src, 'h2')) a *= K2;
        if (bf(src, 'h3')) { a *= K3; c *= K3; }
        if (a > 1 && d.aspd) d.aspd /= a;
        if (c > 1) { if (d.castLock) d.castLock /= c; if (d.supportCastLock) d.supportCastLock /= c; }
        if (bf(src, 'blue')) d.mpR = Math.ceil((Number(d.mpR) || 0) * BLUE_K);   
      } catch (e) {}
      return r;
    };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }
  if (typeof W.playerMoveDelayMultiplier === 'function') {
    var oMv = W.playerMoveDelayMultiplier;
    W.playerMoveDelayMultiplier = function () {
      var r = oMv.apply(this, arguments);
      try { var p = P(), m = 1; if (bf(p, 'h1')) m *= K1; if (bf(p, 'h3')) m *= K3; if (m > 1) r = r / m; } catch (e) {}
      return r;
    };
    try { (0, eval)('playerMoveDelayMultiplier = window.playerMoveDelayMultiplier'); } catch (e) {}
  }
  
  if (typeof W.playerStatusResisted === 'function') {
    var oRes = W.playerStatusResisted;
    W.playerStatusResisted = function () { if (immune(P())) return true; return oRes.apply(this, arguments); };
    try { (0, eval)('playerStatusResisted = window.playerStatusResisted'); } catch (e) {}
  }

  
  var boneOn = function () { var p = P(); return !!(p && p.buffs && p.buffs[BUFF.bone] > 0 && active(p)); };
  var party = function (t) { var p = P(); return !!(p && t && (t === p || (p.allies || []).indexOf(t) >= 0)); };
  var hookCut = function () {
    var o = W.__afkTrueCut; if (o && o.__afkBone) return;
    var f = function (t, dmg) {
      var v = typeof o === 'function' ? o.apply(this, arguments) : dmg;
      try { if (v > 0 && boneOn() && party(t)) v = Math.max(1, Math.floor(v * (1 - BONE_CUT))); } catch (e) {}
      return v;
    };
    f.__afkBone = true; W.__afkTrueCut = f;
  };
  hookCut();

  
  var find = function (p, k) { var id = ids()[k]; return id ? (p.inv || []).find(function (x) { return x && x.id === id && !x.lock && x.cnt > 0; }) : null; };
  var potThr = function () { try { var el = document.getElementById('set-hp-pot'); var v = el ? parseInt(el.value, 10) : NaN; return Number.isFinite(v) && v > 0 ? v : 60; } catch (e) { return 60; } };
  var auto = function () {
    var p = P(); if (!p || p.dead || !active(p)) return;
    var st = p.statuses || {};
    if (HARD.some(function (k) { return st[k] > 0; }) && cdLeft(p, 'anti') <= 0) { var a = find(p, 'anti'); if (a) use(a, true); }
    var low = function () { return p.hp / Math.max(1, p.mhp) * 100 <= potThr(); };
    if (low() && cdLeft(p, 'heal2') <= 0) { var h2 = find(p, 'heal2'); if (h2) use(h2, true); }
    if (low() && cdLeft(p, 'heal') <= 0) { var h1 = find(p, 'heal1'); if (h1) use(h1, true); }
    var R2 = W.__afkRift2, en = null; try { en = R2 && R2.enrage ? R2.enrage() : null; } catch (e) {}
    if (en && en.pct > 0 && en.stacks >= CALM_STACKS && cdLeft(p, 'calm') <= 0) { var c = find(p, 'calm'); if (c) use(c, true); }
    var wall = false; try { wall = !!(R2 && R2.rule && R2.rule() && R2.minutes() >= R2.TUNE.wallFrom); } catch (e) {}
    if (((en && en.pct > 0) || wall) && !(p.buffs[BUFF.bone] > 0)) { var b = find(p, 'bone'); if (b) use(b, true); }
    if (p.mp / Math.max(1, p.mmp) < 0.3 && cdLeft(p, 'mp') <= 0) { var m = find(p, 'mp'); if (m) use(m, true); }
    ['h1', 'h2', 'h3', 'blue'].forEach(function (k) { if (!(p.buffs[BUFF[k]] > 0)) { var b = find(p, k); if (b) use(b, true); } });
  };
  
  var wipe = function (p, keepOut) {
    var any = false, out = p._afkRiftOut || {};
    Object.keys(BUFF).forEach(function (k) { if (keepOut && OUT[k] && out[k] && outOn()) return; if (p.buffs && p.buffs[BUFF[k]] > 0) { p.buffs[BUFF[k]] = 0; any = true; } if (out[k]) delete out[k]; });
    delete p._afkRiftCd; delete p._afkRiftImmune;
    if (any) recalc();
  };
  
  var allySig = '';
  var allySync = function (p) {
    var sig = dimOn() ? ['h1', 'h2', 'h3', 'blue'].map(function (k) { return bf(p, k) ? 1 : 0; }).join('') : '';
    if (sig === allySig) return;
    var had = allySig; allySig = sig;
    if (!had && sig === '0000') return;
    if (typeof W._allyLevelRecompute !== 'function') return;
    (p.allies || []).forEach(function (a) { if (a) { try { W._allyLevelRecompute(a); } catch (e) {} } });
  };
  
  var keep = function (id) { var k = kindOf(id); return !!(k && OUT[k] && outOn()); };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var r = oTick.apply(this, arguments);
      try {
        var p = P(); if (!p) return r;
        if (!allyCalc()) leader = p;
        allySync(p);
        if (!inRift() || !on()) {
          var out = p._afkRiftOut || {}, stray = Object.keys(BUFF).some(function (k) { return p.buffs && p.buffs[BUFF[k]] > 0 && !(OUT[k] && out[k] && outOn()); });
          if (p._afkRiftCd || p._afkRiftImmune || stray) wipe(p, true);
          return r;
        }
        if (immune(p)) cleanse(p);
        auto();
      } catch (e) { console.warn('[AFK-riftsupply] tick', e); }
      return r;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }

  
  var texts = function () {
    var I = ids(); if (!I.ok) return;
    var outT = (!T || T.enabled('riftout')) ? ' \u96e2\u958b\u6642\u7a7a\u88c2\u75d5\u4e0d\u6703\u6d88\u5931\uff1b\u5728\u88c2\u75d5\u5916\u6bcf\u7528\u4e00\u6b21\u8981\u9f8d\u4e4b\u947d\u77f3 ' + OUT_FEE + '\uff08\uff0b\u91d1\u5e63 ' + (OUT_FEE * 100000).toLocaleString() + '\uff09\u3002' : ' \u50c5\u9650\u6642\u7a7a\u88c2\u75d5\u5167\u4f7f\u7528\uff0c\u96e2\u5834\u5f8c\u6d88\u5931\u3002';
    var put = function (k, t, out) { var d = I[k] && DB.items[I[k]]; if (!d) return; if (d._afkRiftOrig == null) d._afkRiftOrig = d.d; d.d = on() ? t + (out ? outT : ' \u50c5\u9650\u6642\u7a7a\u88c2\u75d5\u5167\u4f7f\u7528\uff0c\u96e2\u5834\u5f8c\u6d88\u5931\u3002') : d._afkRiftOrig; };
    put('heal1', '\u6062\u5fa9 5,000 HP\uff0c\u51b7\u537b 15 \u79d2\uff08\u4e0d\u4f54\u4e00\u822c\u85e5\u6c34\u51b7\u537b\uff09\u3002');
    put('heal2', '\u6062\u5fa9\u6700\u5927 HP \u7684 30%\uff0c\u51b7\u537b 10 \u79d2\uff08\u8ddf\u6cbb\u7652\u85e5\u6c34\u5206\u958b\u7b97\uff0c\u4e0d\u4f54\u4e00\u822c\u85e5\u6c34\u51b7\u537b\uff09\u3002');
    put('mp', '\u6062\u5fa9 200 MP\uff0c\u51b7\u537b 15 \u79d2\u3002');
    put('anti', '\u6e05\u9664\u8eab\u4e0a\u6240\u6709\u8ca0\u9762\u72c0\u614b\uff0c\u4e26\u5728 5 \u79d2\u5167\u514d\u75ab\u8ca0\u9762\u72c0\u614b\u3002\u51b7\u537b 15 \u79d2\u3002');
    put('h1', '\u653b\u64ca\u8207\u79fb\u52d5\u901f\u5ea6 +66%\uff08\u4e00\u822c\u52a0\u901f\u7684 2 \u500d\uff09\uff0c\u53ef\u4ee5\u8ddf\u4e00\u822c\u52a0\u901f\u758a\u52a0\u3002\u6301\u7e8c 1,800 \u79d2\u3002', true);
    put('h2', '\u653b\u64ca\u901f\u5ea6 +66%\uff08\u4e00\u822c\u52c7\u6562\u85e5\u6c34\u7684 2 \u500d\uff09\uff0c\u53ef\u4ee5\u8ddf\u4e00\u822c\u4e8c\u6bb5\u52a0\u901f\u758a\u52a0\u3002\u6301\u7e8c 600 \u79d2\u3002', true);
    put('h3', '\u653b\u64ca\u3001\u79fb\u52d5\u8207\u65bd\u6cd5\u901f\u5ea6 +30%\uff08\u4e00\u822c\u4e09\u6bb5\u52a0\u901f\u7684 2 \u500d\uff09\uff0c\u53ef\u4ee5\u8ddf\u4e00\u822c\u4e09\u6bb5\u52a0\u901f\u758a\u52a0\u3002\u6301\u7e8c 600 \u79d2\u3002', true);
    put('blue', 'MP \u81ea\u7136\u6062\u5fa9\u91cf +50%\uff0c\u53ef\u4ee5\u8ddf\u4e00\u822c\u9b54\u529b\u85e5\u6c34\u758a\u52a0\u3002\u6301\u7e8c 1,800 \u79d2\u3002', true);
  };
  texts(); W.addEventListener('load', texts);

  W.__afkRiftSupply = { dimOn: dimOn, allySync: allySync, use: use, ids: ids, BUFF: BUFF, CDS: CDS, HEAL2_PCT: HEAL2_PCT, BONE_SEC: BONE_SEC, BONE_CUT: BONE_CUT, CALM_STACKS: CALM_STACKS, boneOn: boneOn, K1: K1, K2: K2, K3: K3, HEAL: HEAL, MPV: MPV, CD: CD, IMMUNE: IMMUNE, cdLeft: cdLeft, immune: immune, auto: auto, wipe: wipe, NAMES: NAMES, keep: keep, OUT: OUT, OUT_FEE: OUT_FEE, outOn: outOn };
})();

}catch(e){try{console.error("[pack] afk-riftsupply.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'autocancel', name: '\u76f8\u6d88\u8853\u5377\u8ef8\u81ea\u52d5\u89e3\u63a7', group: '\u73a9\u6cd5\u9078\u9805',
    desc: '\u88ab\u6688\u7729\u3001\u51b0\u51cd\u3001\u77f3\u5316\u3001\u9ebb\u75fa\u3001\u6c89\u7761\u63a7\u4f4f\u6642\uff0c\u81ea\u52d5\u7528 1 \u5f35\u76f8\u6d88\u8853\u5377\u8ef8\uff1a\u6e05\u9664\u81ea\u5df1\u7684\u8ca0\u9762\u72c0\u614b\u30013 \u79d2\u5167\u514d\u75ab\uff0830 \u79d2\u4e00\u6b21\uff09' });
  if (typeof DB === 'undefined' || !DB.items) return;
  var ID = 'afk_cancel_scroll', CD = 300, IMM = 30;   
  var HARD = ['stun', 'freeze', 'stone', 'paralyze', 'sleep'];
  var DEBUFF = ['stun', 'freeze', 'stone', 'paralyze', 'sleep', 'silence', 'magicseal', 'poison', 'venom', 'deadlyPoison', 'poisonDmg', 'poisonTick', 'poisonStacks',
    'burn', 'burnDmg', 'burnTick', 'burnStacks', 'scald', 'scaldDmg', 'scaldTick', 'evilAura', 'weaken', 'disease', 'blind', 'potionFrost', 'foulWater', 'slow', 'slowAtk',
    'bind', 'bleed', 'bleedDmg', 'bleedTick', 'bleedStacks', 'curse', 'fear', 'confuse', 'mrDown', 'acDown'];
  var on = function () { return !T || T.enabled('autocancel'); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var tk = function () { return (typeof state !== 'undefined' && state && Number(state.ticks)) || 0; };
  var have = function () { try { return typeof questCountId === 'function' ? questCountId(ID) : 0; } catch (e) { return 0; } };
  var immune = function (p) { return !!(p && (p._afkCxImm || 0) > tk()); };
  var cleanse = function (p) {
    var st = p.statuses || {};
    DEBUFF.forEach(function (k) { if (st[k] > 0) st[k] = 0; });
    try { if (typeof PLAYER_DEBUFF_NAME !== 'undefined' && PLAYER_DEBUFF_NAME) Object.keys(PLAYER_DEBUFF_NAME).forEach(function (k) { if (st[k] > 0) st[k] = 0; }); } catch (e) {}
  };
  var check = function () {
    var p = P(); if (!p || p.dead || !on()) return;
    var st = p.statuses || {};
    if (!HARD.some(function (k) { return st[k] > 0; })) return;
    var t = tk(), cd = Number(p._afkCxCd) || 0;
    if (cd > t + CD) cd = 0;   
    if (cd > t || have() < 1) return;
    try { questConsumeId(ID, 1); } catch (e) { return; }
    cleanse(p); p._afkCxImm = t + IMM; p._afkCxCd = t + CD;
    try { if (typeof logSys === 'function' && !(state && state.ff)) logSys('<span style="color:#86efac">\u4f60\u6495\u958b\u4e00\u5f35\u76f8\u6d88\u8853\u5377\u8ef8\uff0c\u8eab\u4e0a\u7684\u8ca0\u9762\u72c0\u614b\u5168\u90e8\u6d88\u6563\u4e86\uff083 \u79d2\u5167\u514d\u75ab\uff1b\u5269 ' + have() + ' \u5f35\uff09\u3002</span>'); } catch (e) {}
    try { if (typeof updateUI === 'function' && !(state && state.ff)) updateUI(); } catch (e) {}
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var r = oTick.apply(this, arguments); try { check(); if (immune(P())) cleanse(P()); } catch (e) { console.warn('[AFK-autocancel]', e); } return r; };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }
  if (typeof W.playerStatusResisted === 'function') {
    var oRes = W.playerStatusResisted;
    W.playerStatusResisted = function () { if (immune(P())) return true; return oRes.apply(this, arguments); };
    try { (0, eval)('playerStatusResisted = window.playerStatusResisted'); } catch (e) {}
  }
  
  var d = DB.items[ID];
  if (d && !/\u63a7\u4f4f\u6642/.test(d.d || '')) d.d = (d.d || '') + '\u53e6\u5916\uff0c\u88ab\u6688\u7729\u3001\u51b0\u51cd\u3001\u77f3\u5316\u3001\u9ebb\u75fa\u3001\u6c89\u7761\u63a7\u4f4f\u6642\u4e5f\u6703\u81ea\u52d5\u7528 1 \u5f35\uff1a\u6e05\u9664\u81ea\u5df1\u8eab\u4e0a\u6240\u6709\u8ca0\u9762\u72c0\u614b\uff0c3 \u79d2\u5167\u514d\u75ab\uff0830 \u79d2\u4e00\u6b21\uff09\u3002';
  W.__afkAutoCancel = { check: check, CD: CD, IMM: IMM, HARD: HARD };
})();

}catch(e){try{console.error("[pack] afk-autocancel.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'bufficons', name: '\u6599\u7406\u8207\u4e09\u6bb5\u52a0\u901f\u7684\u72c0\u614b\u5716\u793a', group: '\u904a\u6232\u4ecb\u9762', seal: true,
    desc: '\u71df\u990a\u6599\u7406\u3001\u4e09\u6bb5\u52a0\u901f\u3001\u6230\u9b25\u88dc\u7d66\u3001\u88c2\u75d5\u88dc\u7d66\u7b49\u589e\u76ca\u5728\u6230\u9b25\u756b\u9762\u53f3\u4e0a\u986f\u793a\u5716\u793a\uff1b\u6ed1\u9f20\u79fb\u4e0a\u53bb\u6216\u9ede\u4e00\u4e0b\u770b\u8aaa\u660e\u8207\u5269\u9918\u6642\u9593' });
  var on = function () { return !T || T.enabled('bufficons'); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var A = function () { return W.AFK_TTMI_ITEMS || null; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var R = function (sid) { var a = A(); try { return a && a.resolve ? a.resolve(sid) : null; } catch (e) { return null; } };
  var icon = function (id) { var d = id && DB.items[id]; try { return d && typeof getIconUrl === 'function' ? getIconUrl(d) : ''; } catch (e) { return ''; } };
  var fmt = function (s) { s = Math.max(0, Math.ceil(s)); if (s >= 3600) return Math.floor(s / 3600) + 'h'; if (s >= 600) return Math.floor(s / 60) + 'm'; return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); };
  var clock = function (s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); };
  var fmtLong = function (s) { s = Math.max(0, Math.ceil(s)); var m = Math.floor(s / 60), x = s % 60; return (m ? m + ' \u5206 ' : '') + x + ' \u79d2'; };
  var plain = function (h) { return String(h || '').replace(/<[^>]*>/g, ''); };
  var h3Item = function () {
    var a = A(), s = W.__afkAutoSupply;
    try { var b = s && s.bestH3 && s.bestH3(); if (b) return b; } catch (e) {}
    try { var st = a && a.shopStock ? a.shopStock() : []; for (var i = 0; i < st.length; i++) { var id = typeof st[i] === 'string' ? st[i] : st[i] && st[i].id, d = DB.items[id]; if (d && (d.ttmiAction === 'thirdHaste' || (d.ttmiHaste || []).some(function (h) { return h && h.stage === 3; }))) return id; } } catch (e) {}
    return R(12033);
  };

  
  var rows = function (p) {
    var out = [], b = p.buffs || {};
    Object.keys(b).forEach(function (k) {
      if (!(b[k] > 0) || k.indexOf('ttmi_food:') !== 0) return;
      var id = k.slice(10), d = DB.items[id]; if (!d) return;
      out.push({ key: k, id: id, name: d.n, desc: plain(d.d), sec: b[k] });
    });
    var fam = p.ttmiBuffs || {};
    Object.keys(fam).forEach(function (f) {
      var k = 'ttmi_' + f, id = fam[f], d = DB.items[id]; if (!(b[k] > 0) || !d) return;
      out.push({ key: k, id: id, name: d.n, desc: plain(d.d), sec: b[k] });
    });
    if (b.ttmi_haste3 > 0) { var f3 = Number(p.ttmiHaste3Factor) || 1.15; out.push({ key: 'ttmi_haste3', id: h3Item(), name: '\u4e09\u6bb5\u52a0\u901f', desc: '\u653b\u64ca\u3001\u79fb\u52d5\u8207\u65bd\u6cd5\u901f\u5ea6 +' + Math.round((f3 - 1) * 100) + '%\u3002', sec: b.ttmi_haste3 }); }
    if (b.ttmi_blue > 0) out.push({ key: 'ttmi_blue', id: R(12034), name: '\u9b54\u529b\u6e67\u6cc9', desc: '\u63d0\u9ad8 MP \u81ea\u7136\u6062\u5fa9\uff1a\u7cbe\u795e\u672a\u6eff 12 \u6642 +1\uff1b\u7cbe\u795e\u9054 12 \u6642\u589e\u52a0\u300c\u7cbe\u795e\uff0d' + (p.ttmiBlueBase || 8) + '\u300d\u3002', sec: b.ttmi_blue });
    if (b.ttmi_walk2 > 0) out.push({ key: 'ttmi_walk2', id: R(12032), name: '\u75be\u884c\u52a0\u6301', desc: '\u79fb\u52d5\u901f\u5ea6\u63d0\u9ad8\uff08×' + (Number(p.ttmiWalkFactor) || 1) + '\uff09\u3002', sec: b.ttmi_walk2 });
    var S = W.__afkRiftSupply;
    if (S) {
      var map = { h1: 12031, h2: 12032, h3: 12033, blue: 12034 };
      Object.keys(map).forEach(function (k) {
        var key = S.BUFF[k]; if (!(b[key] > 0)) return;
        var id = R(map[k]), d = DB.items[id];
        out.push({ key: key, id: id, name: S.NAMES[key], desc: plain(d && d.d), sec: b[key] });
      });
      if (S.BUFF.bone && b[S.BUFF.bone] > 0) { var bid = S.ids().bone, bd = DB.items[bid]; out.push({ key: S.BUFF.bone, id: bid, name: S.NAMES[S.BUFF.bone], desc: plain(bd && bd.d), sec: b[S.BUFF.bone] }); }   
    }
    try { clothRows(p, out); } catch (e) {}
    return out;
  };
  
  var CLOTH_IMG = 'assets/icons/items/\u947d\u77f3\u5361.png', CLOTH_FIGHT = 18000;
  var clothRows = function (p, out) {
    var s = p.cardAscension; if (!s || p.classicMode) return;
    var cd = Math.max(0, (Number(s.samsaraCdUntil) || 0) - Date.now());
    if (cd > 0) out.push({ key: 'cloth_cd', img: CLOTH_IMG, name: '\u8056\u8863\u51b7\u537b\u4e2d', desc: '\u9023\u7e8c\u6230\u9b25\u4e09\u5341\u5206\u9418\u5f8c\u8056\u8863\u525d\u96e2\uff0c\u5012\u6578\u7d50\u675f\u624d\u80fd\u518d\u7a7f\u4e0a\uff1b\u9019\u6bb5\u6642\u9593\u53ef\u4ee5\u5148\u7528\u5176\u4ed6\u8b8a\u8eab\u3002\u4fee\u5fa9\u904e\u7684\u8056\u8863\u4e0d\u53d7\u5f71\u97ff\u3002', sec: cd / 1000, show: true });
    var f = p.poly; if (!(f && f.cardAscensionTier === 'samsara' && p.buffs && p.buffs.poly > 0)) return;
    var id = f.cardAscensionId, c = id && s.cloth && s.cloth[id], fixed = !!(c && (c.recoveredAt || c.grade || c.ex || c.special)), SC = W.__afkSaintCloth, glow = '', tag = '';
    try { if (id && SC && SC.usesOf && !(s.sealed || {})[id] && !(c && c.ex)) { if (SC.dim && SC.dim(id, p)) { glow = '\u5df2\u5931\u53bb\u5149\u8f1d\uff0c\u7528\u96c5\u5178\u5a1c\u795d\u798f\u53ef\u4ee5\u6062\u5fa9\u3002'; tag = '0\uff0f' + SC.USES; } else { var left = Math.max(0, SC.USES - SC.usesOf(id, p)); glow = '\u5149\u8f1d\u9084\u5269 ' + left + '\uff0f' + SC.USES + ' \u6b21\u3002'; tag = left + '\uff0f' + SC.USES; } } } catch (e) {}
    if (!fixed) out.push({ key: 'cloth_on', img: CLOTH_IMG, name: String(f.n || '\u8056\u8863'), desc: '\u6c92\u6709\u56de\u5b89\u5168\u5340\u3001\u9023\u7e8c\u6230\u9b25\u6eff\u4e09\u5341\u5206\u9418\uff0c\u8056\u8863\u6703\u525d\u96e2\u4e26\u51b7\u537b\u4e09\u5341\u5206\u9418\uff1b\u56de\u5230\u5b89\u5168\u5340\u5c31\u91cd\u65b0\u8a08\u7b97\u3002' + glow, sec: Math.max(0, CLOTH_FIGHT - (Number(s.samsaraFight) || 0)) / 10, show: true });
    else if (tag) out.push({ key: 'cloth_glow', img: CLOTH_IMG, name: String(f.n || '\u8056\u8863'), desc: '\u9019\u4ef6\u8056\u8863\u6c92\u6709\u9023\u7e8c\u6230\u9b25\u7684\u6642\u9593\u9650\u5236\u3002' + glow, sec: null, tag: tag });
  };

  var css = function () {
    if (document.getElementById('afk-bufficons-css')) return;
    var s = document.createElement('style'); s.id = 'afk-bufficons-css';
    s.textContent = '#afk-buff-extra{display:contents}'
      + '.afk-bi{cursor:pointer;position:relative}'
      + '.afk-bi .afk-bi-t{position:absolute;left:0;right:0;bottom:0;font:700 9px/11px sans-serif;text-align:center;color:#fef9c3;background:rgba(2,6,23,.72);text-shadow:0 0 2px #000;pointer-events:none}'
      + '#afk-bi-tip{position:fixed;z-index:10050;max-width:min(280px,86vw);background:#0f172a;border:1px solid #a78bfa;border-radius:8px;padding:8px 10px;color:#e2e8f0;font-size:12px;line-height:1.5;box-shadow:0 6px 18px rgba(0,0,0,.6)}'
      + '#afk-bi-tip b{color:#fde68a}#afk-bi-tip .t{color:#93c5fd}';
    document.head.appendChild(s);
  };
  var tipKey = null, tipTimer = 0;
  var hideTip = function () { var t = document.getElementById('afk-bi-tip'); if (t) t.remove(); tipKey = null; };
  var showTip = function (el, r) {
    hideTip(); tipKey = r.key;
    var t = document.createElement('div'); t.id = 'afk-bi-tip';
    t.innerHTML = '<b>' + esc(r.name) + '</b><div>' + esc(r.desc || '') + '</div>' + (r.sec == null ? '' : '<div class="t">\u5269\u9918 ' + fmtLong(r.sec) + '</div>');
    document.body.appendChild(t);
    var rc = el.getBoundingClientRect(), w = t.offsetWidth, x = Math.min(window.innerWidth - w - 8, Math.max(8, rc.left + rc.width / 2 - w / 2));
    t.style.left = x + 'px'; t.style.top = Math.min(window.innerHeight - t.offsetHeight - 8, rc.bottom + 6) + 'px';
    clearTimeout(tipTimer); tipTimer = setTimeout(hideTip, 5000);
  };
  var cur = [];
  var render = function () {
    var bar = document.getElementById('status-icon-bar'), p = P();
    var box = document.getElementById('afk-buff-extra');
    if (!bar || !p || !on() || p.classicMode) { if (box) box.innerHTML = ''; cur = []; return; }
    if (!box || box.parentNode !== bar) { if (box) box.remove(); box = document.createElement('div'); box.id = 'afk-buff-extra'; bar.appendChild(box); box.dataset.sig = ''; }
    css();
    cur = rows(p);
    var sig = cur.map(function (r) { return r.key + '|' + (r.id || r.img || ''); }).join(',');
    if (box.dataset.sig !== sig) {
      box.dataset.sig = sig;
      box.innerHTML = cur.map(function (r, i) {
        return '<button type="button" class="status-icon afk-bi" data-afk-bi="' + i + '"><img src="' + esc(r.img || icon(r.id)) + '" alt="' + esc(r.name) + '">' + (r.show || r.tag ? '<span class="afk-bi-t"></span>' : '') + '</button>';
      }).join('');
    }
    cur.forEach(function (r, i) {
      var el = box.querySelector('[data-afk-bi="' + i + '"]'); if (!el) return;
      var title = r.name + '\uff5c' + (r.desc || '') + (r.sec == null ? '' : '\uff5c\u5269\u9918 ' + fmtLong(r.sec)); if (el.title !== title) el.title = title;
      if (r.show || r.tag) { var lb = el.querySelector('.afk-bi-t'), tx = r.tag || clock(r.sec); if (lb && lb.textContent !== tx) lb.textContent = tx; }
      if (tipKey === r.key) { var tip = document.getElementById('afk-bi-tip'), tt = tip && tip.querySelector('.t'); if (tt) tt.textContent = '\u5269\u9918 ' + fmtLong(r.sec); }
    });
    if (tipKey && !cur.some(function (r) { return r.key === tipKey; })) hideTip();
  };
  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest && ev.target.closest('[data-afk-bi]');
    if (!el) { if (!(ev.target && ev.target.closest && ev.target.closest('#afk-bi-tip'))) hideTip(); return; }
    if (ev.defaultPrevented) { hideTip(); return; }
    var r = cur[Number(el.getAttribute('data-afk-bi'))]; if (!r) return;
    if (tipKey === r.key) hideTip(); else showTip(el, r);
  });
  if (typeof W.renderStatusIconBar === 'function') {
    var o = W.renderStatusIconBar;
    W.renderStatusIconBar = function () {
      var r = o.apply(this, arguments);
      try { if (!(typeof state !== 'undefined' && state.ff)) render(); } catch (e) { console.warn('[AFK-bufficons]', e); }
      return r;
    };
    try { (0, eval)('renderStatusIconBar = window.renderStatusIconBar'); } catch (e) {}
  }
  
  setInterval(function () { try { var p = P(), s = p && p.cardAscension; if (!s || (typeof state !== 'undefined' && state.ff)) return; if ((Number(s.samsaraCdUntil) || 0) > Date.now() || cur.some(function (r) { return r.key.indexOf('cloth_') === 0; })) render(); } catch (e) {} }, 1000);
  W.__afkBuffIcons = { rows: rows, render: render, fmt: fmt };
})();

}catch(e){try{console.error("[pack] afk-bufficons.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'questweapon', name: '\u65b0\u624b\u4efb\u52d9\u8207\u4efb\u52d9\u6b66\u5668\uff08\u8aaa\u8a71\u4e4b\u5cf6 \u8389\u5a1c\uff09', group: '\u904a\u6232\u5167\u5bb9', seal: true,
    desc: '\u8aaa\u8a71\u4e4b\u5cf6\u7684\u65b0\u624b\u6307\u5c0e\u54e1\uff1aLv50 \u4ee5\u4e0b\u63a5\u65b0\u624b\u4efb\u52d9\uff0c\u4ea4\u56de Lv40 \u4ee5\u4e0b\u7528\u7684 +7 \u8077\u696d\u6b66\u5668\uff1b\u5b8c\u6210 30 \u7d1a\u8077\u696d\u8a66\u7149\u6216\u7528 5 \u679a\u72e9\u7375\u5fbd\u7ae0\u63db Lv60 \u4ee5\u4e0b\u7528\u7684 +7 \u8077\u696d\u6b66\u5668\uff1b\u90fd\u4e0d\u80fd\u5f37\u5316\u3001\u6bcf\u500b\u89d2\u8272\u5404\u4e00\u628a' });
  if (T && !T.enabled('questweapon')) return;
  if (typeof DB === 'undefined' || !DB.items) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };   
  var ALT = { darkknight: 'knight' };   
  var FIX = { wpn_death_finger: 'wpn_blackflame_sword', afk_lion_dual: 'afk_lion_sword', wpn_aden_dual: 'wpn_aden_sword', wpn_saga_dark: 'wpn_saga_knight' };
  var right = function (id) { var p = P(); return p && p.cls === 'darkknight' && FIX[id] && DB.items[FIX[id]] ? FIX[id] : id; };
  var WC = function (p) { return p && ALT[p.cls] || QC(p); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var NPC_ID = 'npc_afk_novice', NPC_N = '\u65b0\u624b\u6307\u5c0e\u54e1 \u8389\u5a1c', TOWN = 'town_talking';
  var KILLS = 30, ACCEPT_MAX = 50, EN = 7, BADGE_COST = 5;
  var CLS_N = { royal: '\u738b\u65cf', knight: '\u9a0e\u58eb', mage: '\u6cd5\u5e2b', elf: '\u5996\u7cbe', dark: '\u9ed1\u6697\u5996\u7cbe', illusion: '\u5e7b\u8853\u58eb', warrior: '\u6230\u58eb', dragon: '\u9f8d\u9a0e\u58eb' };
  
  var BASE = {
    royal: ['wpn_longsword', '\u9577\u528d'], knight: ['wpn_2hsword', '\u96d9\u624b\u528d'], mage: ['wpn_crystalwand', '\u9b54\u6756'], elf: ['wpn_elfbow', '\u5f13'],
    dark: ['wpn_dual_silver', '\u96d9\u5200'], illusion: ['wpn_illu_wand', '\u9b54\u6756'], warrior: ['wpn_warrior_trial_axe', '\u6230\u65a7'], dragon: ['wpn_dragon_2h', '\u96d9\u624b\u528d']
  };
  var TIER = {
    40: { pre: '\u898b\u7fd2\u7684', st: { hit: 2, dmgBonus: 2 }, cast: { mdmg: 2, magicHit: 2 }, c: 'text-emerald-300' },
    60: { pre: '\u8a66\u7149\u7684', st: { hit: 4, dmgBonus: 4 }, cast: { mdmg: 4, magicHit: 3 }, c: 'text-sky-300' }
  };
  var idOf = function (cap, cls) { return 'afk_qw' + cap + '_' + cls; };
  var mk = function (cap, cls) {
    var b = BASE[cls], s = b && DB.items[b[0]], id = idOf(cap, cls); if (!s || DB.items[id]) return;
    var t = TIER[cap], d = JSON.parse(JSON.stringify(s));
    
    d.img = typeof getIconUrl === 'function' ? getIconUrl(s) : s.img;
    ['legend', 'relic', 'procSkill', 'procRate', 'procRateBase', 'procRatePerEn', 'spellProc', 'gachaWeight', 'set'].forEach(function (k) { delete d[k]; });
    Object.assign(d, { n: t.pre + b[1], req: cls, safe: 0, p: 1000, gachaWeight: 0, noTrade: true, noEnhance: true, ttmiMaxLevel: cap, afkQuestWpn: cap, c: t.c,
      d: (CLS_N[cls] + (cls === 'knight' ? '\u3001\u6697\u9ed1\u9a0e\u58eb' : '')) + '\u5c08\u7528\u3002' + (cap === 40 ? '\u8aaa\u8a71\u4e4b\u5cf6\u65b0\u624b\u4efb\u52d9\u7684\u734e\u52f5' : '\u5b8c\u6210 30 \u7d1a\u8077\u696d\u8a66\u7149\uff08\u6216\u7528\u72e9\u7375\u5fbd\u7ae0\u63db\uff09\u7684\u734e\u52f5') + '\uff0c\u62ff\u5230\u6642\u5c31\u662f +' + EN + '\uff0c\u4e0d\u80fd\u5f37\u5316\uff1bLv' + cap + ' \u4ee5\u4e0b\u624d\u80fd\u88dd\u5099\uff08\u7b49\u7d1a\u8d85\u904e\u6703\u81ea\u52d5\u5378\u4e0b\uff09\u3002\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u62ff\u4e00\u628a\u3002' });
    Object.keys(t.st).forEach(function (k) { d[k] = (Number(d[k]) || 0) + t.st[k]; });
    if (cls === 'mage' || cls === 'illusion') Object.keys(t.cast).forEach(function (k) { d[k] = (Number(d[k]) || 0) + t.cast[k]; });
    DB.items[id] = d;
    try { if (typeof WEAPON_TAGS !== 'undefined' && WEAPON_TAGS[b[0]] && !WEAPON_TAGS[id]) WEAPON_TAGS[id] = WEAPON_TAGS[b[0]].slice ? WEAPON_TAGS[b[0]].slice() : WEAPON_TAGS[b[0]]; } catch (e) {}
  };
  Object.keys(BASE).forEach(function (c) { mk(40, c); mk(60, c); });

  var store = function (p) { p = p || P(); if (!p) return null; if (!p.afkNovQ || typeof p.afkNovQ !== 'object') p.afkNovQ = { st: 0, kills: 0, w40: false, w60: false }; return p.afkNovQ; };
  var trial30 = function (p) {
    var role = QC(p);
    
    return [role + '15', role + '30', role + '45'].some(function (key) {
      var quest = TRIAL_Q[key];
      return quest && quest.lv === 30 && p.trialQ && p.trialQ[key] === 2;
    });
  };
  var give = function (p, cap) {
    var id = idOf(cap, WC(p)); if (!DB.items[id]) return false;
    var it = gainItem(id, 1, true, true); var got = (p.inv || []).filter(function (x) { return x && x.id === id; }).pop();
    if (got) got.en = EN;
    if (got && p === P() && W.__afkNoviceGuide) W.__afkNoviceGuide.equipNew(got);
    return !!(it || got);
  };
  
  
  var hasId = function (p, id) { var eq = p.eq || {}, wh = 0; try { wh = typeof whCountId === 'function' ? whCountId(id) : 0; } catch (e) {} return wh > 0 || (p.inv || []).some(function (x) { return x && x.id === id; }) || Object.keys(eq).some(function (k) { return eq[k] && eq[k].id === id; }); };
  var has40 = function (p) { return hasId(p, idOf(40, WC(p))) || hasId(p, idOf(40, QC(p))); };
  
  var oldOf = function (p, cap) { var id = idOf(cap, QC(p)); return id === idOf(cap, WC(p)) || hasId(p, idOf(cap, WC(p))) ? null : (p.inv || []).filter(function (x) { return x && x.id === id; })[0] || (p.eq && p.eq.wpn && p.eq.wpn.id === id ? p.eq.wpn : null); };
  var swap = function (cap) {
    var p = P(), o = p && !p.classicMode && oldOf(p, cap); if (!o) return false;
    if (p.eq.wpn === o) { unequipItem('wpn'); o = oldOf(p, cap); if (!o || p.eq.wpn === o) return false; }
    if (!give(p, cap)) return false;
    if ((o.cnt || 1) > 1) o.cnt--; else p.inv = p.inv.filter(function (x) { return x !== o; });
    sys('<span class="c-legend font-bold">' + NPC_N + '\uff1a</span><span class="text-amber-200">\u63db\u6210 ' + esc(DB.items[idOf(cap, WC(p))].n) + ' +' + EN + ' \u4e86\u3002</span>');
    try { saveGame(); renderTabs(); } catch (e) {} return true;
  };
  var again = function (p, q) { return q.st === 2 && (p.lv || 1) <= ACCEPT_MAX && !has40(p); };
  var accept = function () {
    var p = P(), q = store(p); if (!p || p.classicMode) return false;
    if (again(p, q)) q.st = 0;
    if (q.st) return false;
    if ((p.lv || 1) > ACCEPT_MAX) { sys('<span class="text-amber-300">' + NPC_N + '\uff1a\u9019\u662f\u7d66\u525b\u51fa\u767c\u7684\u5192\u96aa\u8005\u7684\u4efb\u52d9\uff0cLv' + ACCEPT_MAX + ' \u4ee5\u4e0b\u624d\u80fd\u63a5\u3002</span>'); return false; }
    q.st = 1; q.kills = 0; sys('<span class="text-amber-300 font-bold">' + NPC_N + '\uff1a</span>\u53bb\u5916\u9762\u6253\u5012 ' + KILLS + ' \u96bb\u602a\u7269\uff0c\u518d\u56de\u4f86\u627e\u6211\u3002'); try { saveGame(); } catch (e) {} return true;
  };
  var complete = function () {
    var p = P(), q = store(p); if (!p || q.st !== 1 || q.kills < KILLS) return false;
    if (!give(p, 40)) return false;
    q.st = 2; q.w40 = true;
    sys('<span class="c-legend font-bold">' + NPC_N + '\uff1a\u65b0\u624b\u4efb\u52d9\u5b8c\u6210\uff01</span><span class="text-amber-200">\u4f60\u7372\u5f97\u4e86 ' + esc(DB.items[idOf(40, WC(p))].n) + ' +' + EN + '\u3002</span>');
    try { saveGame(); renderTabs(); } catch (e) {} return true;
  };
  var claim60 = function (how) {
    var p = P(), q = store(p); if (!p || p.classicMode || q.w60) return false;
    if (how === 'trial') { if (!trial30(p)) { sys('\u9084\u6c92\u6709\u5b8c\u6210 30 \u7d1a\u8077\u696d\u8a66\u7149\u3002'); return false; } }
    else {
      var H = W.__afkHunter, h = H && H.store ? H.store(p) : null;
      if (!h || (h.badges || 0) < BADGE_COST) { sys('<span class="text-amber-300">\u72e9\u7375\u5fbd\u7ae0\u4e0d\u5920\uff08\u8981 ' + BADGE_COST + ' \u679a\uff09\u3002</span>'); return false; }
      h.badges -= BADGE_COST;
    }
    if (!give(p, 60)) return false;
    q.w60 = true;
    sys('<span class="c-legend font-bold">' + NPC_N + '\uff1a</span><span class="text-amber-200">\u4f60\u7372\u5f97\u4e86 ' + esc(DB.items[idOf(60, WC(p))].n) + ' +' + EN + '\u3002</span>');
    try { saveGame(); renderTabs(); } catch (e) {} return true;
  };
  
  if (typeof W.trialQComplete === 'function') {
    var oDone = W.trialQComplete;
    W.trialQComplete = function (key) {
      var p = P(), before = p && p.trialQ ? p.trialQ[key] : 0, r = oDone.apply(this, arguments);
      try { var c = typeof TRIAL_Q !== 'undefined' && TRIAL_Q[key]; if (p && c && c.lv === 30 && !c.afkSaga && before === 1 && p.trialQ[key] === 2 && !p.classicMode && !store(p).w60) claim60('trial'); } catch (e) {}
      return r;
    };
    try { (0, eval)('trialQComplete = window.trialQComplete'); } catch (e) {}
  }
  
  try {
    Object.keys(TRIAL_Q).forEach(function (k) { var c = TRIAL_Q[k], r = c && c.rewards; if (!c || c.cls !== 'dark' || !Array.isArray(r) || !r.some(function (id) { return FIX[id]; })) return;
      Object.defineProperty(c, 'rewards', { configurable: true, enumerable: true, get: function () { return r.map(right); } }); });
    var t50 = TRIAL_50_CFG.dark, r50 = t50.rewards;
    Object.defineProperty(t50, 'rewards', { configurable: true, enumerable: true, get: function () { return r50.map(function (x) { var id = right(x.id); return id === x.id ? x : { id: id, nm: DB.items[id].n }; }); } });
  } catch (e) { console.warn('[AFK-questweapon] \u734e\u52f5', e); }
  var fixList = function (p) { return p.cls !== 'darkknight' ? [] : (p.inv || []).filter(function (x) { return x && right(x.id) !== x.id; }); };
  var fixOne = function (uid) {   
    var p = P(), o = p && fixList(p).filter(function (x) { return String(x.uid) === uid; })[0]; if (!o) return false;
    o.id = right(o.id); try { registerEquipObtained(o.id); } catch (e) {}
    sys('<span class="c-legend font-bold">' + NPC_N + '\uff1a</span><span class="text-amber-200">\u63db\u6210 ' + esc(DB.items[o.id].n) + ' \u4e86\u3002</span>');
    try { saveGame(); renderTabs(); } catch (e) {} return true;
  };
  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mapState && mapState.mobs ? mapState.mobs[idx] : null, was = m && !m._dead, r = oKill.apply(this, arguments);
      try { var p = P(), q = p && p.afkNovQ; if (q && q.st === 1 && was && m._dead && m.race !== '\u5efa\u7bc9' && q.kills < KILLS) { q.kills++; if (q.kills === KILLS) sys('<span class="text-emerald-300">\u65b0\u624b\u4efb\u52d9\uff1a\u5df2\u7d93\u6253\u5012 ' + KILLS + ' \u96bb\u602a\u7269\uff0c\u56de\u8aaa\u8a71\u4e4b\u5cf6\u627e' + NPC_N + '\u3002</span>'); } } catch (e) {}
      return r;
    };
  }
  
  var tooHigh = function (p, d) { return !!(d && d.afkQuestWpn && (p.lv || 1) > d.afkQuestWpn); };
  if (typeof W.equipItem === 'function') {
    var oEq = W.equipItem;
    W.equipItem = function (item) {
      var p = P(), d = item && DB.items[item.id];
      if (p && tooHigh(p, d)) { sys('<span class="text-amber-300">\u300c' + esc(d.n) + '\u300d\u9650 Lv' + d.afkQuestWpn + ' \u4ee5\u4e0b\u624d\u80fd\u88dd\u5099\u3002</span>'); return; }
      return oEq.apply(this, arguments);
    };
    try { (0, eval)('equipItem = window.equipItem'); } catch (e) {}
  }
  var lastCheck = 0;
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var r = oTick.apply(this, arguments);
      try {
        var t = (typeof state !== 'undefined' && state.ticks) || 0; if (t - lastCheck < 50 && t >= lastCheck) return r; lastCheck = t;
        var p = P(); if (!p || !p.eq) return r;
        ['wpn', 'offwpn'].forEach(function (k) { var e = p.eq[k], d = e && DB.items[e.id]; if (tooHigh(p, d) && typeof unequipItem === 'function') { unequipItem(k); sys('<span class="text-amber-300">\u7b49\u7d1a\u8d85\u904e Lv' + d.afkQuestWpn + '\uff0c\u300c' + esc(d.n) + '\u300d\u5df2\u7d93\u5378\u4e0b\u3002</span>'); } });
      } catch (e) {}
      return r;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }

  
  try {
    var L = W.__afkLore;
    var def = { id: NPC_ID, n: NPC_N, title: '\u65b0\u624b\u4efb\u52d9', type: 'quest', classicHide: true, d: '\u5728\u8aaa\u8a71\u4e4b\u5cf6\u7167\u9867\u525b\u51fa\u767c\u7684\u5192\u96aa\u8005\u3002\u767c\u65b0\u624b\u4efb\u52d9\uff0c\u4e5f\u66ff\u5b8c\u6210\u8077\u696d\u8a66\u7149\u7684\u4eba\u6e96\u5099\u4efb\u52d9\u6b66\u5668\u3002' };
    if (L && L.addNpc) L.addNpc(TOWN, def, null, null); else if (DB.towns[TOWN]) DB.towns[TOWN].npcs.push(def);
  } catch (e) {}
  var render = function (div) {
    var p = P(); if (!p || !div) return;
    var q = store(p), w40 = DB.items[idOf(40, WC(p))], w60 = DB.items[idOf(60, WC(p))], H = W.__afkHunter, badges = H && H.store ? (H.store(p).badges || 0) : 0;
    var box = function (title, body) { return '<div style="margin:10px 0;padding:10px 12px;border:1px solid #6b4e36;border-radius:6px;background:rgba(40,39,48,.6)"><div style="font-weight:bold;color:#e7d2a7;margin-bottom:6px">' + title + '</div>' + body + '</div>'; };
    var btn = function (act, label, ok) { return '<button class="btn ' + (ok ? 'bg-amber-800 hover:bg-amber-700' : 'bg-slate-700 opacity-60') + ' py-1.5 px-3 font-bold" data-afk-nq="' + act + '"' + (ok ? '' : ' disabled') + '>' + label + '</button>'; };
    if (p.classicMode) { div.innerHTML = '<div class="p-4 text-slate-300">' + NPC_N + '\uff1a\u7d93\u5178\u6a21\u5f0f\u4e0d\u958b\u653e\u3002</div>'; return; }
    var h = '<div class="p-4 text-slate-300 leading-relaxed" id="afk-novq">';
    var s1 = '\u734e\u52f5\uff1a<b class="text-emerald-300">' + esc(w40 ? w40.n : '') + ' +' + EN + '</b>\uff08Lv40 \u4ee5\u4e0b\u7528\u3001\u4e0d\u80fd\u5f37\u5316\uff09\u3002';
    if (q.st === 2 && again(p, q)) s1 += '<div class="mt-1">\u4f60\u8eab\u4e0a\u5df2\u7d93\u6c92\u6709\u898b\u7fd2\u6b66\u5668\u4e86\uff0cLv' + ACCEPT_MAX + ' \u4ee5\u4e0b\u53ef\u4ee5\u518d\u63a5\u4e00\u6b21\u3002</div><div class="mt-2">' + btn('accept', '\u518d\u63a5\u4e00\u6b21\u65b0\u624b\u4efb\u52d9', true) + '</div>';
    else if (q.st === 2) s1 += '<div class="text-emerald-400 mt-1">\u2705 \u5df2\u5b8c\u6210\u3002</div>';
    else if (q.st === 1) s1 += '<div class="mt-1">\u6253\u5012\u602a\u7269\uff1a<b class="' + (q.kills >= KILLS ? 'text-emerald-300' : 'text-amber-200') + '">' + q.kills + '\uff0f' + KILLS + '</b></div><div class="mt-2">' + btn('done', '\u4ea4\u56de\u4efb\u52d9', q.kills >= KILLS) + '</div>';
    else s1 += '<div class="mt-1">\u6253\u5012 ' + KILLS + ' \u96bb\u602a\u7269\uff08\u54ea\u88e1\u7684\u90fd\u53ef\u4ee5\uff09\u3002Lv' + ACCEPT_MAX + ' \u4ee5\u4e0b\u624d\u80fd\u63a5\u3002</div><div class="mt-2">' + btn('accept', '\u63a5\u4e0b\u65b0\u624b\u4efb\u52d9', (p.lv || 1) <= ACCEPT_MAX) + '</div>';
    var sw = function (cap, w) { var o = oldOf(p, cap); return o ? '<div class="mt-2">' + btn('swap' + cap, '\u628a' + esc(DB.items[o.id].n) + '\u63db\u6210' + esc(w.n), true) + '</div>' : ''; };
    h += box('\ud83c\udf31 \u65b0\u624b\u4efb\u52d9', s1 + sw(40, w40));
    var s2 = '\u734e\u52f5\uff1a<b class="text-sky-300">' + esc(w60 ? w60.n : '') + ' +' + EN + '</b>\uff08Lv60 \u4ee5\u4e0b\u7528\u3001\u4e0d\u80fd\u5f37\u5316\uff09\uff0c\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u62ff\u4e00\u628a\u3002';
    if (q.w60) s2 += '<div class="text-emerald-400 mt-1">\u2705 \u5df2\u7d93\u9818\u904e\u3002</div>';
    else s2 += '<div class="mt-2" style="display:flex;gap:8px;flex-wrap:wrap">' + btn('trial', '\u5b8c\u6210 30 \u7d1a\u8077\u696d\u8a66\u7149\u7684\u734e\u52f5', trial30(p)) + btn('badge', '\u7528 ' + BADGE_COST + ' \u679a\u72e9\u7375\u5fbd\u7ae0\u63db\uff08\u6709 ' + badges + ' \u679a\uff09', badges >= BADGE_COST) + '</div>';
    h += box('\u2694\ufe0f \u4efb\u52d9\u6b66\u5668', s2 + sw(60, w60)) + (fixList(p).length ? box('\ud83d\udde1\ufe0f \u6697\u9ed1\u9a0e\u58eb\u7684\u6b66\u5668', fixList(p).map(function (x) { return '<div class="mt-2">' + btn('fix:' + esc(x.uid), '\u628a' + esc(DB.items[x.id].n) + (x.en ? ' +' + x.en : '') + '\u63db\u6210' + esc(DB.items[right(x.id)].n), true) + '</div>'; }).join('')) : '') + '</div>';
    div.innerHTML = h;
    div.querySelectorAll('[data-afk-nq]').forEach(function (b) { b.onclick = function () { var a = b.getAttribute('data-afk-nq'); if (a === 'accept') accept(); else if (a === 'done') complete(); else if (a.indexOf('fix:') === 0) fixOne(a.slice(4)); else if (a === 'swap40') swap(40); else if (a === 'swap60') swap(60); else claim60(a); render(div); }; });
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try { if (npcId === NPC_ID) render(document.getElementById('interaction-content')); } catch (e) { console.warn('[AFK-questweapon]', e); }
      return r;
    };
  }
  W.__afkQuestWeapon = { right: right, swap: swap, wpnCls: WC, NPC_ID: NPC_ID, KILLS: KILLS, ACCEPT_MAX: ACCEPT_MAX, EN: EN, BADGE_COST: BADGE_COST, idOf: idOf, store: store, accept: accept, complete: complete, claim60: claim60, render: render };
})();

}catch(e){try{console.error("[pack] afk-questweapon.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'expedition', name: '\u5192\u96aa\u8005\u9060\u5f81\u8207\u9060\u5f81\u5fbd\u8a18\uff08\u8f49\u751f\u6b04\u4f4d\uff09', group: '\u904a\u6232\u5167\u5bb9', seal: true,
    desc: '\u8f49\u751f\u5f8c\u958b\u8056\u7269\u3001\u624b\u74b0\u3001\u9060\u5f81\u5fbd\u8a18\u6b04\u4f4d\uff1b\u6253\u56db\u9f8d\u526f\u672c\u3001\u54c8\u6c40\u7684\u6642\u7a7a\u3001\u95c7\u9f8d\u7684\u4f4e\u8a9e\u7d66\u9060\u5f81\u9ede\u6578\uff0c\u5728\u9060\u5f81\u968a\u9577\u5347\u9060\u5f81\u4f4d\u968e\u3001\u62ff\u9060\u5f81\u5fbd\u8a18\uff08\u6253\u5973\u795e\u6642\u7684\u6e1b\u50b7\u3001\u589e\u50b7\u8207\u85e5\u6c34\u6062\u5fa9\u91cf\uff09' });
  var on = function () { return !T || T.enabled('expedition'); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var today = function () { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

  
  var SLOTS = { holy: '\u8056\u7269', bracelet: '\u624b\u74b0', bracelet2: '\u624b\u74b0', engrave: '\u9060\u5f81\u5fbd\u8a18' };
  var slotOn = function (p) { return !!(p && on() && !p.classicMode && (p.rebirth || 0) > 0); };
  W.__afkRebirthSlotOn = slotOn;
  
  W.__afkHolySlotOn = function (p) { if (!p || p.classicMode) return false; if (slotOn(p)) return true; try { return !!(W.__afkScarabOwns && W.__afkScarabOwns(p)); } catch (e) { return false; } };
  if (typeof W.equipItem === 'function') {
    var oEq = W.equipItem;
    W.equipItem = function (item) {
      var p = P(), d = item && DB.items[item.id];
      if (p && d && SLOTS[d.slot] && !d.afkScarab && !slotOn(p)) {   
        sys('<span class="text-amber-300">\u300c' + esc(d.n) + '\u300d\u8981\u88dd\u5728' + SLOTS[d.slot] + '\u6b04\u4f4d\uff0c\u8f49\u751f\u5f8c\u624d\u6703\u958b\u653e\u3002</span>'); return; }
      return oEq.apply(this, arguments);
    };
    try { (0, eval)('equipItem = window.equipItem'); } catch (e) {}
  }
  try {
    var css = document.createElement('style'); css.id = 'afk-reb-slot-css';
    css.textContent = '.equipment-slot-lbl{position:absolute;left:0;right:0;bottom:2px;text-align:center;font-size:10px;font-weight:bold;color:#c4b5fd;text-shadow:0 0 2px #000,0 0 2px #000;pointer-events:none}';
    document.head.appendChild(css);
  } catch (e) {}

  
  var RANKS = [
    { key: 'none', n: '\uff08\u5c1a\u672a\u5165\u968e\uff09' },
    { key: 'r1', n: '\u7121\u6bb5\u8005', cost: 100, stone: 'afk_engrave_1', pot: 5, fight: 'novice', fightN: '\u4e00\u8f49\u5973\u795e\uff08\u521d\u6b21\u8f2a\u8ff4\uff09', c: '#a3e635' },
    { key: 'r2', n: '\u521d\u6bb5', cost: 200, stone: 'afk_engrave_2', pot: 10, fight: 'first', fightN: '\u7d42\u7109\u7b2c\u4e00\u968e\u5c64\uff08\u5e2d\u7433\u5922\u5883\uff09', c: '#38bdf8' },
    { key: 'r3', n: '\u4e0b\u4f4d\u8005', cost: 300, stone: 'afk_engrave_3', pot: 15, fight: 'tier2', fightN: '\u7d42\u7109\u7b2c\u4e8c\u968e\u5c64\uff08\u5e2d\u7433\u5e7b\u5f71\uff09', c: '#c084fc' },
    { key: 'r4', n: '\u4e0a\u4f4d\u8005', cost: 500, stone: 'afk_engrave_4', pot: 20, fight: 'tier3', fightN: '\u7d42\u7109\u7b2c\u4e09\u968e\u5c64\uff08\u5e2d\u7433\u4f34\u8eab\uff09', c: '#fbbf24', debuff: 0.9, dreamOnly: 0.8 }
  ];
  var DMG = 0.05;
  RANKS.slice(1).forEach(function (r) {
    if (DB.items[r.stone]) return;
    DB.items[r.stone] = { n: r.n + '\u7684\u9060\u5f81\u5fbd\u8a18', type: 'acc', slot: 'engrave', req: 'all', safe: 0, p: 0, gachaWeight: 0, noTrade: true, noEnhance: true, noSell: true, c: 'text-violet-300',
      img: 'assets/icons/items/\u9748\u9b42\u4e4b\u7403.png', afkEngrave: RANKS.indexOf(r),
      d: '\u9060\u5f81\u4f4d\u968e\u300c' + r.n + '\u300d\u7684\u8b49\u660e\u3002\u88dd\u5728\u9060\u5f81\u5fbd\u8a18\u6b04\u4f4d\uff08\u8f49\u751f\u5f8c\u624d\u958b\u653e\uff09\u3002\u6253' + r.fightN + '\u6642\u53d7\u5230\u7684\u50b7\u5bb3 \u22125%\u3001\u9020\u6210\u7684\u50b7\u5bb3 +5%\uff1b\u85e5\u6c34\u6062\u5fa9\u91cf +' + r.pot + '%' + (r.debuff ? '\uff1b\u53d7\u5230\u7684\u7570\u5e38\u72c0\u614b\u6301\u7e8c\u6642\u9593 \u221210%' : '') + '\u3002' };
  });
  var stoneOf = function (a) { var e = a && a.eq && a.eq.engrave, d = e && DB.items[e.id]; return d && d.afkEngrave ? RANKS[d.afkEngrave] : null; };
  var fightNow = function () {
    var s = S(); if (!s._afkFinal) return null;
    var m = s._afkFinalMode || 'first';
    if (m === 'first') return s._afkFinalNovice ? 'novice' : 'first';
    return m;   
  };
  var godSide = function (m) { return !!(m && (m._afkFinal || m._afkApostle)); };
  var stoneActive = function (a) { var r = stoneOf(a); return !!(r && on() && slotOn(a) && fightNow() === r.fight); };
  var dmgOf = function (e) { try { return DMG + (W.__afkRaStone ? W.__afkRaStone(e) : 0); } catch (x) { return DMG; } };   
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) { return godSide(mob) && stoneActive(ent) ? 1 - dmgOf(ent) : 1; });
  var prevIn = W.__afkIncomingMod;
  W.__afkIncomingMod = function (t, dmg) { var v = typeof prevIn === 'function' ? prevIn.apply(this, arguments) : dmg; try { if (stoneActive(t)) v = v * (1 - dmgOf(t)); } catch (e) {} return v; };
  var hooked = false;
  var hook = function () {
    var C = W.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function' || C.damage.__afkEngrave) return; hooked = true;
    var o = C.damage;
    C.damage = function (actor, target) { var v = o.apply(this, arguments); try { if (v > 0 && godSide(target) && stoneActive(actor)) v = Math.floor(v * (1 + dmgOf(actor))); } catch (e) {} return v; };
    C.damage.__afkEngrave = true;
  };
  hook(); W.addEventListener('load', hook);
  if (typeof W.playerEquipPotionBonusPct === 'function') {
    var oPot = W.playerEquipPotionBonusPct;
    W.playerEquipPotionBonusPct = function () { var v = oPot.apply(this, arguments); try { var p = P(), r = stoneOf(p); if (r && on() && slotOn(p)) v += r.pot; } catch (e) {} return v; };
    try { (0, eval)('playerEquipPotionBonusPct = window.playerEquipPotionBonusPct'); } catch (e) {}
  }
  
  var DEBUFFS = ['stun', 'freeze', 'stone', 'poison', 'burn', 'scald', 'bleed', 'sleep', 'silence', 'paralyze', 'magicseal', 'armorBreak', 'slowAtk', 'bind',
    'blind', 'weaken', 'disease', 'potionFrost', 'foulWater', 'slow', 'broken', 'confuse', 'panic', 'terror', 'fragile', 'curse', 'decay', 'mrhalf'];
  var lastSt = new WeakMap();
  var debuffTick = function () {
    var p = P(); if (!p || p.classicMode || !on()) return;
    [p].concat(GiranPartyView.combatAllies(p)).forEach(function (a) {
      var r = stoneOf(a), st = a && a.statuses; if (!st || !r || !r.debuff || !slotOn(a)) { if (a) lastSt.delete(a); return; }
      var prev = lastSt.get(a) || {}, now = {};
      DEBUFFS.forEach(function (k) { var v = Number(st[k]) || 0; if (v > 0 && v > (Number(prev[k]) || 0)) { v = Math.max(Number(prev[k]) || 0, Math.max(1, Math.round(v * r.debuff))); st[k] = v; } now[k] = v; });
      lastSt.set(a, now);
    });
  };

  
  var DUNG = { ant_antharas_s7: '\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74', cr_fafurion_d7: '\u6cd5\u5229\u6602\u526f\u672c', cr_valakas_d7: '\u5df4\u62c9\u5361\u65af\u526f\u672c', cr_lindvior_d7: '\u6797\u5fb7\u62dc\u723e\u526f\u672c', afk_hd_hardin: '\u54c8\u6c40\u7684\u6642\u7a7a', afk_hp_halpas: '\u95c7\u9f8d\u7684\u4f4e\u8a9e' };
  var BASE = 10, DREAM_X = 1.5, NAMES = null;
  var byName = function () { if (!NAMES) { NAMES = {}; Object.keys(DUNG).forEach(function (k) { if (DB.mobs[k]) NAMES[DB.mobs[k].n] = k; }); } return NAMES; };
  var store = function (p) {
    p = p || P(); if (!p) return null;
    if (!p.afkExped || typeof p.afkExped !== 'object') p.afkExped = { pts: 0, rank: 0, day: '', got: {}, total: 0 };
    var x = p.afkExped; if (x.day !== today()) { x.day = today(); x.got = {}; x.src = {}; } if (!x.src || typeof x.src !== 'object') x.src = {}; return x;
  };
  var dream = function () { var p = P(); return !!(p && p.sherineDream && p.sherineMad); };
  var excluded = function () { var s = S(), cur = (typeof mapState !== 'undefined' && mapState && mapState.current) || ''; return !!(s.riftRun || s.dreamStar || cur === 'afk_soul_room' || cur === 'rift_battle'); };
  var award = function (mobId) {
    var p = P(); if (!p || p.classicMode || !on() || !DUNG[mobId] || excluded()) return 0;
    var x = store(p); if (x.got[mobId]) return 0;
    var pts;
    if (x.rank === 3) { if (!dream()) return 0; pts = Math.round(BASE * RANKS[4].dreamOnly); }   
    else pts = Math.round(BASE * (dream() ? DREAM_X : 1));
    try { if (W.__afkRaExpX) pts = Math.round(pts * W.__afkRaExpX()); } catch (e) {}   
    x.got[mobId] = pts; x.pts += pts; x.total = (x.total || 0) + pts;
    x.src[mobId] = 'dungeon';
    sys('<span class="text-violet-300 font-bold">\ud83e\udded \u9060\u5f81\uff1a\u6253\u5012' + esc(DUNG[mobId]) + '\u7684\u6700\u5f8c\u982d\u76ee\uff0c\u9060\u5f81\u9ede\u6578 +' + pts + '\uff08\u76ee\u524d ' + x.pts + ' \u9ede\uff09\u3002</span>');
    return pts;
  };
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mapState && mapState.mobs ? mapState.mobs[idx] : null, id = m && (DUNG[m.mobId] ? m.mobId : byName()[m.n]), was = m && !m._dead;
      var r = oKill.apply(this, arguments);
      try { if (was && m._dead && id && DUNG[id]) award(id); } catch (e) { console.warn('[AFK-expedition] award', e); }
      return r;
    };
  }
  var sReady = function (p) {
    var H = W.__afkHunter; if (!H || !H.isS || !H.isS(p)) return '\u8981\u5148\u6210\u70ba S \u7d1a\u5192\u96aa\u8005';
    var h = H.store(p), n = h && h.relics ? Object.keys(h.relics).filter(function (k) { return h.relics[k]; }).length : 0;
    return n >= 3 ? '' : 'S \u7d1a\u7684\u6b66\u5668\u3001\u9632\u5177\u3001\u98fe\u54c1\u4e09\u4ef6\u907a\u7269\u9084\u6c92\u63db\u5b8c\uff08' + n + '\uff0f3\uff09';
  };
  var whyNot = function (p) {
    var x = store(p); if (!p || p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u4e0d\u958b\u653e';
    if (x.rank >= 4) return '\u5df2\u7d93\u662f\u6700\u9ad8\u4f4d\u968e';
    var next = RANKS[x.rank + 1];
    if (x.rank === 0) { var w = sReady(p); if (w) return w; }
    if (x.pts < next.cost) return '\u9060\u5f81\u9ede\u6578\u4e0d\u5920\uff08' + x.pts + '\uff0f' + next.cost + '\uff09';
    return '';
  };
  var promote = function () {
    var p = P(), w = whyNot(p); if (w) { sys('<span class="text-amber-300">\u9060\u5f81\u968a\u9577\uff1a' + esc(w) + '\u3002</span>'); return false; }
    var x = store(p), next = RANKS[x.rank + 1];
    x.pts -= next.cost; x.rank++;
    try { gainItem(next.stone, 1, true, true); } catch (e) {}
    sys('<span class="c-legend font-bold">\ud83e\udded \u9060\u5f81\u4f4d\u968e\u5347\u70ba\u300c' + next.n + '\u300d\uff01</span><span class="text-violet-300">\u7372\u5f97 ' + esc(DB.items[next.stone].n) + '\u3002</span>');
    try { saveGame(); renderTabs(); } catch (e) {}
    return true;
  };

  
  var NPC_ID = 'npc_afk_exped', NPC_N = '\u9060\u5f81\u968a\u9577 \u6258\u723e';
  try {
    var L = W.__afkLore;
    ['town_talking', 'town_giran', 'town_aden', 'town_oren'].forEach(function (t) {
      var def = { id: NPC_ID, n: NPC_N, title: '\u5192\u96aa\u8005\u9060\u5f81', type: 'quest', classicHide: true, d: '\u5e36\u9818 S \u7d1a\u5192\u96aa\u8005\u9060\u5f81\u5404\u5927\u526f\u672c\u7684\u968a\u9577\u3002\u66ff\u9060\u5f81\u968a\u54e1\u8a55\u5b9a\u4f4d\u968e\uff0c\u9812\u767c\u9060\u5f81\u5fbd\u8a18\u3002' };
      if (L && L.addNpc) L.addNpc(t, def, '949', null); else if (DB.towns[t]) DB.towns[t].npcs.push(def);
    });
  } catch (e) {}
  var render = function (div) {
    var p = P(); if (!p || !div) return;
    if (p.classicMode || !on()) { div.innerHTML = '<div class="p-4 text-slate-300">' + NPC_N + '\uff1a\u7d93\u5178\u6a21\u5f0f\u4e0d\u958b\u653e\u3002</div>'; return; }
    var x = store(p), cur = RANKS[x.rank], next = RANKS[x.rank + 1], w = whyNot(p);
    var rows = Object.keys(DUNG).map(function (k) { var g = x.got[k]; return '<tr><td style="padding:3px 8px">' + esc(DUNG[k]) + '</td><td style="padding:3px 8px;color:' + (g ? '#4ade80' : '#94a3b8') + '">' + (g ? '\u4eca\u5929\u5df2\u62ff ' + g + ' \u9ede' : '\u4eca\u5929\u9084\u6c92\u62ff') + '</td></tr>'; }).join('');
    var h = '<div class="p-4 text-slate-300 leading-relaxed" id="afk-exped">'
      + '<div style="font-size:15px;font-weight:bold;color:#e7d2a7">\ud83e\udded \u5192\u96aa\u8005\u9060\u5f81</div>'
      + '<div class="mt-1">\u76ee\u524d\u4f4d\u968e\uff1a<b style="color:' + (cur.c || '#94a3b8') + '">' + cur.n + '</b>\u3000\u9060\u5f81\u9ede\u6578\uff1a<b class="text-amber-200">' + x.pts + '</b></div>'
      + '<div class="text-xs text-slate-400 mt-1">\u56db\u9f8d\u526f\u672c\u3001\u54c8\u6c40\u7684\u6642\u7a7a\u3001\u95c7\u9f8d\u7684\u4f4e\u8a9e\u7684\u6700\u5f8c\u982d\u76ee\uff1a\u6bcf\u500b\u526f\u672c\u6bcf\u5929\u7b2c\u4e00\u6b21 10 \u9ede\uff0c\u5e2d\u7433\u5922\u57df\u93e1 ×1.5' + (x.rank === 3 ? '\uff1b<b class="text-amber-300">\u5347\u4e0a\u4f4d\u8005\u9019\u4e00\u6bb5\u53ea\u6709\u5922\u57df\u93e1\u7d66\u9ede\uff0c\u800c\u4e14 ×0.8\uff08\u6bcf\u500b 8 \u9ede\uff09</b>' : '') + '\u3002</div>'
      + '<table style="margin:8px 0;font-size:13px">' + rows + '</table>';
    if (next) h += '<div style="margin:8px 0;padding:10px;border:1px solid #6b4e36;border-radius:6px">\u4e0b\u4e00\u968e\uff1a<b style="color:' + next.c + '">' + next.n + '</b>\uff08' + next.cost + ' \u9ede' + (x.rank === 0 ? '\uff0c\u8981 S \u7d1a\u5192\u96aa\u8005\u4e26\u63db\u5b8c\u4e09\u4ef6 S \u7d1a\u907a\u7269' : '') + '\uff09\u2192 \u734e\u52f5 ' + esc(DB.items[next.stone].n)
      + '<div class="text-xs text-slate-400 mt-1">' + esc(DB.items[next.stone].d) + '</div>'
      + '<div class="mt-2"><button class="btn ' + (w ? 'bg-slate-700 opacity-60' : 'bg-amber-800 hover:bg-amber-700') + ' py-1.5 px-3 font-bold" data-afk-ex="up"' + (w ? ' disabled' : '') + '>\u5347\u968e</button>' + (w ? ' <span class="text-xs text-red-300">' + esc(w) + '</span>' : '') + '</div></div>';
    else h += '<div class="text-emerald-400">\u5df2\u7d93\u662f\u6700\u9ad8\u4f4d\u968e\uff08\u4e0a\u4f4d\u8005\uff09\u3002</div>';
    h += '<div class="text-xs text-slate-400">\u9060\u5f81\u5fbd\u8a18\u88dd\u5728\u88dd\u5099\u8996\u7a97\u7b2c\u4e8c\u9801\u7684\u300c\u9060\u5f81\u5fbd\u8a18\u300d\u6b04\u4f4d\uff08\u8f49\u751f\u5f8c\u624d\u958b\u653e\uff09\uff0c\u4e00\u6b21\u53ea\u80fd\u88dd\u4e00\u9846\uff1b\u6bcf\u9846\u53ea\u5c0d\u81ea\u5df1\u90a3\u4e00\u5834\u5973\u795e\u6709\u6548\u3002</div></div>';
    div.innerHTML = h;
    var b = div.querySelector('[data-afk-ex="up"]'); if (b) b.onclick = function () { promote(); render(div); };
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try { if (npcId === NPC_ID) render(document.getElementById('interaction-content')); } catch (e) { console.warn('[AFK-expedition]', e); }
      return r;
    };
  }
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var r = oTick.apply(this, arguments); try { debuffTick(); } catch (e) {} return r; };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }
  W.__afkExpedition = { RANKS: RANKS, DUNG: DUNG, BASE: BASE, DREAM_X: DREAM_X, DMG: DMG, SLOTS: SLOTS, slotOn: slotOn, store: store, award: award, whyNot: whyNot, promote: promote, stoneOf: stoneOf, stoneActive: stoneActive, fightNow: fightNow, render: render, NPC_ID: NPC_ID };
})();

}catch(e){try{console.error("[pack] afk-expedition.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
