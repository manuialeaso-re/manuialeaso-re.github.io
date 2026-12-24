 
;try{ 


(function () {
  'use strict';
  
  try {
    var _st = document.createElement('style'); _st.id = 'afkp3-css';
    _st.textContent = '.afkp3-btn{display:inline-flex!important;align-items:center;justify-content:center;height:22px!important;min-height:0!important;min-width:0!important;padding:0 8px!important;margin:1px 2px!important;line-height:1!important;vertical-align:middle!important;font-size:12px!important;font-weight:700;border:1px solid;border-radius:6px;background:rgba(15,23,42,.75)!important;box-shadow:none!important;position:static!important;transform:none!important;cursor:pointer;white-space:nowrap;user-select:none}.afkp3-btn:hover{filter:brightness(1.25)}';
    (document.head || document.documentElement).appendChild(_st);
  } catch (e) {}
  var W = window;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var on = function () { var p = P(); return !!(p && !p.classicMode); };
  var tk = function () { return (typeof state !== 'undefined' && state && Number(state.ticks)) || 0; };
  var num = function (v) { return Number(v) || 0; };
  var on2 = function () { return on(); };   

  
  
  
  var BASE = {
    '\u7267\u7f8a\u72ac': ['phys', ['taunt'], ['inh']], '\u8c93': ['mag', ['mdM'], ['mp']], '\u718a': ['phys', ['inh'], ['ref']],
    '\u675c\u8cd3\u72d7': ['fast', ['pdM'], ['pdH']], '\u72fc': ['fast', ['pdH'], ['weak']], '\u6d63\u718a': ['mag', ['ddL'], ['rAll']],
    '\u5c0f\u7375\u72ac': ['ele:earth', ['rE'], ['weak']], '\u8056\u4f2f\u7d0d\u72ac': ['ele:wind', ['rA'], ['weak']], '\u72d0\u72f8': ['ele:fire', ['rF'], ['weak']],
    '\u66b4\u8d70\u5154': ['ele:water', ['rW'], ['weak']], '\u54c8\u58eb\u5947': ['phys', ['ref'], ['taunt']], '\u67ef\u5229': ['phys', ['mp'], ['pdM']],
    '\u864e\u7537': ['fast', ['pdH'], ['ddL']], '\u9ad8\u9e97\u5e7c\u72ac': ['mix', ['ddL'], ['rAll']], '\u888b\u9f20': ['fast', ['pdM'], ['weak']],
    '\u718a\u8c93': ['spec', ['inh'], ['ref']], '\u7334\u5b50': ['mix', ['mdM'], ['ddL']], '\u9811\u76ae\u9f8d': ['ele:fire', ['rAll'], ['mdM']],
    '\u6dd8\u6c23\u9f8d': ['phys', ['taunt'], ['inh']]
  };
  var SOLO = {
    '\u9ec3\u91d1\u9f8d': ['mix', ['rAll']], '\u5384\u904b\u8725\u8734': ['mix', ['ddL', 'rAll']], '\u707d\u5384\u8725\u8734': ['phys', ['taunt', 'ref']],
    '\u7834\u6ec5\u8725\u8734': ['fast', ['pdH']], '\u8a5b\u5492\u8725\u8734': ['mag', ['mdH']]
  };
  var FORM = {};   
  var mk = function (t, riders) { var a = String(t).split(':'); return { type: a[0], ele: a[1] || null, riders: riders }; };
  var merge = function (a, b) {   
    var out = a.slice();
    b.forEach(function (k) {
      if (k === 'pdH') out = out.filter(function (x) { return x !== 'pdM'; });
      if (k === 'mdH') out = out.filter(function (x) { return x !== 'mdM'; });
      if (out.indexOf(k) < 0) out.push(k);
    });
    return out;
  };
  (function () {
    var book = (typeof PET_BOOK !== 'undefined') ? PET_BOOK : null;
    Object.keys(BASE).forEach(function (f) {
      var b = BASE[f]; FORM[f] = mk(b[0], b[1]);
      var evo = book && book[f] && book[f].evo; if (evo) FORM[evo] = mk(b[0], merge(b[1], b[2]));
    });
    Object.keys(SOLO).forEach(function (f) { FORM[f] = mk(SOLO[f][0], SOLO[f][1]); });
  })();
  var info = function (p) { return (p && FORM[p.form]) || null; };
  var HOOK = {};   
  var RD = function (pet, f) { var r = f.riders; try { if (HOOK.riders && on2()) r = HOOK.riders(pet, r) || r; } catch (e) {} return r; };
  var has = function (p, k) { var f = on() && info(p); return !!(f && RD(p, f).indexOf(k) >= 0); };

   
  var DUR = 50, CAP = 10;
  var RES = { rF: ['resFire'], rW: ['resWater'], rA: ['resWind'], rE: ['resEarth'], rAll: ['resFire', 'resWater', 'resWind', 'resEarth'] };
  var SHRED = {   
    pdH: ['pd', 5, ['ac', 'dr']], pdM: ['pd', 3, ['ac', 'dr']],
    mdH: ['md', 5, ['mr']], mdM: ['md', 3, ['mr']],
    ddL: ['dd', 2, ['ac', 'dr', 'mr']]
  };
  var capN = function () { var k = 0; try { k = W.__afkPet3CapAdd ? num(W.__afkPet3CapAdd()) : 0; } catch (e) {} return CAP + Math.max(0, k); };
  var setCut = function (m, key, e, want) {   
    var d = want - num(e.cut[key]); if (!d) return;
    if (key === 'ac') m.ac = num(m.ac) + d; else m[key] = num(m[key]) - d;
    e.cut[key] = want;
  };
  var addShred = function (m, code, dur) {
    var s = SHRED[code], w = m._afkP3 || (m._afkP3 = {}), e = w[s[0]];
    if (!e) {
      e = w[s[0]] = { n: 0, pct: 0, until: 0, keys: s[2], cut: {},
        base: { ac: Math.max(0, -num(m.ac)), dr: Math.max(0, num(m.dr)), mr: Math.max(0, num(m.mr)) } };
    }
    e.until = Math.max(num(e.until), tk() + (dur || DUR));
    var ch = false;
    if (e.n < capN()) { e.n++; ch = true; }
    if (s[1] > e.pct) { e.pct = s[1]; ch = true; }
    if (ch) e.keys.forEach(function (k) { setCut(m, k, e, Math.round(e.base[k] * e.pct * e.n / 100)); });
  };
  var addRes = function (m, code, dur) {
    var w = m._afkP3 || (m._afkP3 = {}), per = code === 'rAll' ? 5 : 10, e = w[code];
    if (!e) e = w[code] = { n: 0, until: 0, res: RES[code], per: per };
    e.until = Math.max(num(e.until), tk() + (dur || DUR));
    if (e.n >= capN()) return;
    e.n++;
    e.res.forEach(function (k) { m[k] = num(m[k]) - per; });
  };
  var expire = function (m, force) {
    var w = m && m._afkP3; if (!w) return;
    var left = 0, now = tk();
    Object.keys(w).forEach(function (f) {
      var e = w[f]; if (!e) return;
      if (!force && now <= e.until) { left++; return; }
      if (e.res) e.res.forEach(function (k) { m[k] = num(m[k]) + e.per * e.n; });
      else e.keys.forEach(function (k) { setCut(m, k, e, 0); });
      delete w[f];
    });
    if (!left) m._afkP3 = null;
  };
   
  var ELES = ['fire', 'water', 'wind', 'earth'], BEATS = { fire: 'earth', earth: 'wind', wind: 'water', water: 'fire' };
  var RESK = { fire: 'resFire', water: 'resWater', wind: 'resWind', earth: 'resEarth' };
  var ELE_LABEL = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730' };
  var petEle = function (pet, f) {
    if (f && f.ele) return f.ele;
    var u = String((pet && pet.uid) || ''), h = 0; for (var i = 0; i < u.length; i++) h = (h * 31 + u.charCodeAt(i)) >>> 0;
    return ELES[h % 4];
  };
  var addWeak = function (pet, f, m) {
    if (m.afkWorldBoss || m._wb || m.afkWbRaid || m._wr) return;
    var want = BEATS[petEle(pet, f)], w = m._afkP3Weak;
    if (!w) w = m._afkP3Weak = { orig: m.e, set: want, until: 0 };
    w.until = tk() + DUR; w.set = want; m.e = want;
  };
  var expireWeak = function (m, force) {
    var w = m && m._afkP3Weak; if (!w || (!force && tk() <= w.until)) return;
    if (m.e === w.set) m.e = w.orig;
    m._afkP3Weak = null;
  };
  
  var OWN_WEAK = 1.2;
  var ownWeak = function (f, m) {
    var w = m && m._afkP3Weak;
    return !!(f && f.type === 'ele' && f.ele && f.riders.indexOf('weak') >= 0 && w && tk() <= w.until && m.e === w.set && w.set === BEATS[f.ele] && w.orig !== w.set);
  };
   
  var afterBasic = function (pet, m, dealt) {
    var f = info(pet); if (!f || !(dealt > 0) || !m || m._dead || !(m.curHp > 0)) return;
    var extra = 0;
    if (f.type === 'mix' && typeof W.mrMult === 'function') {
      var mr = (m.st && m.st.mrhalf > 0) ? Math.floor(num(m.mr) / 2) : num(m.mr);
      extra = Math.floor(dealt / 2 + (dealt + Math.max(0, num(m.dr))) / 2 * W.mrMult(mr)) - dealt;
    } else if (f.type === 'ele' && f.ele) {
      var k = (typeof W.elementCounterMult === 'function') ? W.elementCounterMult(f.ele, m.e) : 1;
      if (ownWeak(f, m)) k = OWN_WEAK;   
      var res = num(m[RESK[f.ele]]);
      k *= 1 - Math.max(-0.5, Math.min(0.85, res * 0.005));
      extra = Math.floor(dealt * (k - 1));
    }
    if (!extra) return;
    extra = Math.max(extra, -(dealt - 1));
    m.curHp -= extra;
    try { if (typeof _dps !== 'undefined' && _dps) _dps.pet = num(_dps.pet) + extra; } catch (e) {}
    if (m.curHp <= 0) { try { W._petAfterDamage(m); } catch (e) {} }
  };
  var applyRiders = function (pet, m, basic) {
    var f = info(pet); if (!f || !m || m._dead || !(m.curHp > 0)) return;
    var rd = RD(pet, f), dur = 0, times = 1, mpK = 1;
    try { if (on2()) { if (HOOK.dur) dur = num(HOOK.dur(pet)); if (HOOK.stackTimes) times = Math.max(1, num(HOOK.stackTimes(pet))); if (HOOK.mpMult) mpK = num(HOOK.mpMult(pet)) || 1; } } catch (e) {}
    for (var n = 0; n < times; n++) for (var i = 0; i < rd.length; i++) {
      var k = rd[i];
      if (SHRED[k]) addShred(m, k, dur); else if (RES[k]) addRes(m, k, dur);
    }
    if (on2() && rd.indexOf('weak') >= 0) addWeak(pet, f, m);
    if (basic && rd.indexOf('mp') >= 0) {
      try { var o = P(), amt = Math.min(Math.floor(500 * mpK), Math.floor(num(o && o.mmp) * 0.02 * mpK)); if (amt > 0 && typeof W.teamRecoverMp === 'function') W.teamRecoverMp(amt); } catch (e) {}
    }
  };

   
  var cur = null, spell = [];
  if (typeof W.petAttackOnce === 'function') {
    var oA = W.petAttackOnce;
    W.petAttackOnce = function (p, d, target, forceCrit, addDmg, skName) {
      var prev = cur; cur = (!skName && on()) ? { p: p, t: target } : null;
      var hp0 = (target && on2()) ? num(target.curHp) : 0;
      try { return oA.apply(this, arguments); } finally {
        cur = prev;
        try { if (hp0 > 0 && !skName) { var dl0 = hp0 - num(target.curHp); afterBasic(p, target, dl0); if (HOOK.afterBasic) HOOK.afterBasic(p, target, dl0, d); } } catch (e) {}
      }
    };
    try { (0, eval)('petAttackOnce = window.petAttackOnce'); } catch (e) {}
  }
  if (typeof W.petCastSkill === 'function') {
    var oS = W.petCastSkill;
    W.petCastSkill = function (p) {
      var pushed = on(); if (pushed) spell.push(p);
      var tg = arguments[2], f2 = on2() ? info(p) : null, own = !!(f2 && tg && ownWeak(f2, tg)), h0 = own ? num(tg.curHp) : 0, up = 1;
      try { if (own && typeof W.elementCounterMult === 'function') up = W.elementCounterMult(f2.ele, tg.e); } catch (e) {}
      try { return oS.apply(this, arguments); } finally {
        if (pushed) spell.pop();
        
        try { if (own && up > OWN_WEAK && tg.curHp > 0) { var dl = h0 - num(tg.curHp); if (dl > 0) tg.curHp += Math.floor(dl * (1 - OWN_WEAK / up)); } } catch (e) {}
      }
    };
    try { (0, eval)('petCastSkill = window.petCastSkill'); } catch (e) {}
  }
  if (typeof W._petAfterDamage === 'function') {
    var oAf = W._petAfterDamage;
    W._petAfterDamage = function (m) {
      try {
        if (cur && m && m === cur.t) { var c = cur; cur = null; applyRiders(c.p, m, true); }
        else if (spell.length && m) applyRiders(spell[spell.length - 1], m, false);
      } catch (e) {}
      return oAf.apply(this, arguments);
    };
    try { (0, eval)('_petAfterDamage = window._petAfterDamage'); } catch (e) {}
  }
  if (typeof W.tick === 'function') {
    var oT = W.tick;
    W.tick = function () {
      var r = oT.apply(this, arguments);
      try {
        var ms = (typeof mapState !== 'undefined' && mapState.mobs) || [];
        for (var i = 0; i < ms.length; i++) { var m = ms[i]; if (!m) continue; if (m._afkP3) expire(m, !on()); if (m._afkP3Weak) expireWeak(m, !on2()); }
        if (on2()) { tauntTick(ms); bondTick(); }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }

   
  var tauntTick = function (ms) {
    if (typeof petsOutList !== 'function') return;
    var outs = petsOutList(), now = tk(), tgt = null;
    for (var i = 0; i < outs.length; i++) {
      var p = outs[i]; if (!p || p._downed || !(p.hp > 0) || !has(p, 'taunt') || now < num(p._p3TauntAt)) continue;
      if (!tgt) { var t = ms[(typeof mapState !== 'undefined' && num(mapState.targetIdx)) || 0]; tgt = (t && !t._dead && t.curHp > 0) ? t : null; if (!tgt) for (var j = 0; j < ms.length; j++) if (ms[j] && !ms[j]._dead && ms[j].curHp > 0) { tgt = ms[j]; break; } }
      if (!tgt) return;
      tgt._afkP3Taunt = { uid: p.uid, until: now + 30 }; p._p3TauntAt = now + 80;
    }
  };
  if (typeof W.enemyAttackChooseVictim === 'function') {
    var oCV = W.enemyAttackChooseVictim;
    W.enemyAttackChooseVictim = function (mob) {
      try {
        var t = mob && mob._afkP3Taunt;
        if (t) {
          if (!on2() || tk() > t.until) mob._afkP3Taunt = null;
          else {
            var pet = null, outs = petsOutList();
            for (var i = 0; i < outs.length; i++) if (outs[i].uid === t.uid) { pet = outs[i]; break; }
            if (pet && !pet._downed && pet.hp > 0 && typeof W.enemyAttackPet === 'function') { W.enemyAttackPet(mob, pet); return; }
            mob._afkP3Taunt = null;
          }
        }
      } catch (e) {}
      return oCV.apply(this, arguments);
    };
    try { (0, eval)('enemyAttackChooseVictim = window.enemyAttackChooseVictim'); } catch (e) {}
  }

   
  var PHYS_K = 2.5;
  if (typeof W.petDerive === 'function') {
    var oD = W.petDerive;
    W.petDerive = function (pet) {
      var d = oD.apply(this, arguments);
      try {
        var f = d && on() && info(pet); if (!f) return d;
        
        if (f.type === 'phys') d.damageMult = (d.damageMult || 1) * PHYS_K;
        if (f.type === 'fast') {
          d.atkItv = Math.max(3, Math.round(d.atkItv * 0.7));
          d.dice = Math.max(1, Math.round(d.dice * 0.7)); d.flat = Math.floor(d.flat * 0.7);
        }
        var rdd = RD(pet, f);
        if (rdd.indexOf('mp') >= 0) d.atkItv = Math.max(3, Math.round(d.atkItv * 1.5));
        if (rdd.indexOf('inh') >= 0 && d._afkInherit) {
          var s = d._afkInherit, k = 20 / 30;
          d.ac += Math.floor(num(s.ac) * k); d.dr += Math.floor(num(s.dr) * k); d.mr += Math.floor(num(s.mr) * k);
        }
        if (on2()) {
          var st = starOf(pet); if (st > 0) d.damageMult = (d.damageMult || 1) * (1 + STAR_PCT * st / 100);
          var steps = Math.floor(bondOf(pet) / 20), sb = d._afkInherit;
          if (steps > 0 && sb) {
            var kb = steps * 0.02 / 0.30;
            d.hit += Math.floor(num(sb.hit) * kb); d.flat += Math.floor(num(sb.dmg) * kb); d.skillFlat += Math.floor(num(sb.mdmg) * kb);
            d.ac += Math.floor(num(sb.ac) * kb); d.dr += Math.floor(num(sb.dr) * kb); d.er += Math.floor(num(sb.er) * kb); d.mr += Math.floor(num(sb.mr) * kb);
            d.mmpBonus = num(d.mmpBonus) + Math.floor(num(sb.mp) * kb);
          }
        }
        d._afkPet3 = f;
      } catch (e) {}
      return d;
    };
    try { (0, eval)('petDerive = window.petDerive'); } catch (e) {}
  }
  if (typeof W.petMhpEff === 'function') {
    var oM = W.petMhpEff;
    W.petMhpEff = function (pet) {
      var v = oM.apply(this, arguments);
      try { if (has(pet, 'inh') && W.__afkPetInherit) { var s = W.__afkPetInherit.share(); if (s) v += Math.floor(num(s.hp) * 20 / 30); } } catch (e) {}
      try {
        if (on2()) {
          var steps = Math.floor(bondOf(pet) / 20);
          if (steps > 0 && W.__afkPetInherit) { var s2 = W.__afkPetInherit.share(); if (s2) v += Math.floor(num(s2.hp) * steps * 0.02 / 0.30); }
          var st = starOf(pet); if (st > 0) v = Math.floor(v * (1 + STAR_PCT * st / 100));
        }
      } catch (e) {}
      return v;
    };
    try { (0, eval)('petMhpEff = window.petMhpEff'); } catch (e) {}
  }

   
  var reflectWrap = function (name, mobArg, petArg) {
    if (typeof W[name] !== 'function') return;
    var o = W[name];
    W[name] = function () {
      var mob = arguments[mobArg], pet = arguments[petArg], hp0 = pet ? num(pet.hp) : 0;
      var r = o.apply(this, arguments);
      try {
        if (pet && on2() && HOOK.taken) HOOK.taken(pet, mob, hp0);   
        if (pet && mob && mob.curHp > 1 && on()) {
          var rk = has(pet, 'ref') ? 0.2 : 0;
          if (on2() && HOOK.reflect) rk = num(HOOK.reflect(pet, rk));
          var lost = hp0 - Math.max(0, num(pet.hp));
          if (rk > 0 && lost > 0) mob.curHp = Math.max(1, mob.curHp - Math.floor(lost * rk));
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)(name + ' = window.' + name); } catch (e) {}
  };
  reflectWrap('enemyAttackPet', 0, 1);
  reflectWrap('applyMobMagicToPet', 0, 2);

   
  var ITEM = { soul: 'afk_pet_soul', pack: 'afk_pet_pack', branch: 'afk_pet_branch', rebirth: 'afk_pet_rebirth' };
  (function () {
    var L = W.__afkLore; if (!L || !L.addItem || typeof DB === 'undefined') return;
    var img = 'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png';
    L.addItem(ITEM.soul, { n: '\u5bf5\u7269\u9b42\u6676', type: 'misc', c: 'text-emerald-300', img: img, noUse: true, d: '\u51dd\u8457\u7378\u9b42\u7684\u7d50\u6676\u3002\u5728\u5bf5\u7269\u4fdd\u7ba1\u8655\u66ff\u5bf5\u7269\u5347\u661f\u6642\u4f7f\u7528\u3002' });
    L.addItem(ITEM.pack, { n: '\u5bf5\u7269\u6750\u6599\u5305', type: 'misc', c: 'text-emerald-300', img: img, d: '\u4e16\u754c\u738b\u55ae\u4eba\u6311\u6230\u7684\u6230\u5229\u54c1\uff0c\u6253\u958b\u5f8c\u5f97\u5230\u5bf5\u7269\u9b42\u6676\u3002' });
    L.addItem(ITEM.branch, { n: '\u5206\u652f\u4e4b\u8b49', type: 'misc', c: 'text-amber-300', img: img, noUse: true, d: '\u591a\u4eba\u8a0e\u4f10\u7684\u8b49\u660e\u3002Lv60 \u4ee5\u4e0a\u7684\u5bf5\u7269\u53ef\u4ee5\u7528\u5b83\u9078\u64c7\u5206\u652f\u3002' });
    L.addItem(ITEM.rebirth, { n: '\u8f49\u751f\u7b26\u77f3', type: 'misc', c: 'text-violet-300', img: img, noUse: true, d: '\u523b\u8457\u4e16\u754c\u738b\u6b98\u97ff\u7684\u7b26\u77f3\u3002Lv100 \u7684\u5bf5\u7269\u53ef\u4ee5\u7528\u5b83\u8f49\u751f\u3002' });
    DB.items[ITEM.pack].noUse = false; DB.items[ITEM.pack].eff = 'afk_pet_pack';
  })();
  var rollPack = function () { var r = Math.random(); return r < 0.05 ? 20 : r < 0.30 ? 8 : 2 + Math.floor(Math.random() * 4); };
  var take = function (id, n) { try { return !!(W.__afkNpcKit && W.__afkNpcKit.take(id, n)); } catch (e) { return false; } };
  var haveN = function (id) { var p = P(), n = 0; if (p) (p.inv || []).forEach(function (x) { if (x && x.id === id) n += num(x.cnt) || 1; }); return n; };
  var say = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  W.__afkBatchMsg = W.__afkBatchMsg || {};
  var packSum = 0;
  W.__afkBatchMsg.afk_pet_pack = function (n) { var g = packSum; packSum = 0; return '<span class="text-emerald-300 font-bold">\u6253\u958b\u5bf5\u7269\u6750\u6599\u5305 ×' + Number(n).toLocaleString() + '\uff0c\u5f97\u5230\u5bf5\u7269\u9b42\u6676 ×' + g.toLocaleString() + '\u3002</span>'; };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uid, _a, batch) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid; }), d = it && DB.items[it.id];
      if (d && d.eff === 'afk_pet_pack') {
        if (!take(it.id, 1)) return;   
        var g = rollPack(); try { gainItem(ITEM.soul, g, true, true); } catch (e) {}
        if (batch) { packSum += g; return; }
        say('<span class="text-emerald-300">\u6253\u958b\u5bf5\u7269\u6750\u6599\u5305\uff1a\u5bf5\u7269\u9b42\u6676 ×' + g + '\u3002</span>');
        try { saveGame(); if (typeof closeModal === 'function') closeModal(); } catch (e) {}
        return;
      }
      return oUse.apply(this, arguments);
    };
    Object.keys(oUse).forEach(function (k) { if (!(k in W.useItem)) W.useItem[k] = oUse[k]; });
    try { (0, eval)('useItem = window.useItem'); } catch (e) {}
  }

   
  var STAR_COST = [10, 20, 40, 80, 160], STAR_PCT = 8, BOND_MAX = 100, BOND_DAY = 30;
  var v3 = function (pet, make) { if (!pet) return null; if (!pet.v3 && make) pet.v3 = {}; return pet.v3 || null; };
  var starOf = function (pet) { var v = on2() && v3(pet); return v ? Math.max(0, Math.min(5, Math.floor(num(v.star)))) : 0; };
  var bondMax = function (pet) { var m = BOND_MAX; try { if (HOOK.bondMax) m = num(HOOK.bondMax(pet)) || m; } catch (e) {} return m; };
  var bondOf = function (pet) { var v = on2() && v3(pet); return v ? Math.max(0, Math.min(bondMax(pet), Math.floor(num(v.bond)))) : 0; };
  var touch = function (pet) {
    try { pet.v3V = (typeof _petNowStamp === 'function') ? _petNowStamp() : Date.now(); } catch (e) { pet.v3V = Date.now(); }
    try { if (typeof petMarkDirty === 'function') petMarkDirty(); } catch (e) {}
  };
  var dayKey = function () { var t = new Date(Date.now() + 8 * 3600e3); return t.getUTCFullYear() * 10000 + (t.getUTCMonth() + 1) * 100 + t.getUTCDate(); };
  var starUp = function (uid) {
    if (!on2()) return '\u9084\u6c92\u958b\u653e';
    var pet = (typeof _petFindFresh === 'function') ? _petFindFresh(uid) : null; if (!pet) return '\u627e\u4e0d\u5230\u9019\u96bb\u5bf5\u7269';
    try { if (typeof _petRejectForeignMutation === 'function' && _petRejectForeignMutation(pet)) return '\u9019\u96bb\u5bf5\u7269\u6b63\u7531\u5176\u4ed6\u89d2\u8272\u5e36\u8457'; } catch (e) {}
    var st = starOf(pet); if (st >= 5) return '\u5df2\u7d93\u662f 5 \u661f';
    var cost = STAR_COST[st];
    if (haveN(ITEM.soul) < cost || !take(ITEM.soul, cost)) return '\u5bf5\u7269\u9b42\u6676\u4e0d\u5920\uff08\u9700\u8981 ' + cost + ' \u9846\uff09';
    v3(pet, true).star = st + 1; touch(pet);
    try { if (HOOK.sync) HOOK.sync(pet); } catch (e) {}
    try { if (typeof petRosterSave === 'function') petRosterSave(); saveGame(); } catch (e) {}
    say('<span class="text-emerald-300 font-bold">' + pet.form + ' \u5347\u5230 ' + (st + 1) + ' \u661f\u3002</span>');
    return '';
  };
  var bondTick = function () {
    if (tk() % 600 !== 0 || typeof petsOutList !== 'function') return;
    try { if (W.__afk && W.__afk.busy && W.__afk.busy()) return; } catch (e) {}
    try { if (typeof _petInWild === 'function' && !_petInWild()) return; } catch (e) {}
    var outs = petsOutList(), dk = dayKey();
    for (var i = 0; i < outs.length; i++) {
      var pet = outs[i]; if (!pet || pet._downed) continue;
      var v = v3(pet, true); if (v.bd !== dk) { v.bd = dk; v.bn = 0; }
      var bday = BOND_DAY; try { if (HOOK.bondDay) bday = num(HOOK.bondDay(pet)) || bday; } catch (e) {}
      if (num(v.bn) >= bday || num(v.bond) >= bondMax(pet)) continue;
      v.bond = Math.min(bondMax(pet), num(v.bond) + 1); v.bn = num(v.bn) + 1; touch(pet);
    }
  };
  if (typeof W._petDown === 'function') {
    var oDown = W._petDown;
    W._petDown = function (pet) {
      try { if (on2() && pet && !pet._downed) { var busy = false; try { busy = !!(W.__afk && W.__afk.busy && W.__afk.busy()); } catch (e) {} var v = v3(pet); if (!busy && v && num(v.bond) > 0) { v.bond = Math.max(0, num(v.bond) - 2); touch(pet); } } } catch (e) {}
      return oDown.apply(this, arguments);
    };
    try { (0, eval)('_petDown = window._petDown'); } catch (e) {}
  }
  var starClick = function (uid) {
    var w = starUp(uid);
    if (w) say('<span class="text-red-400">' + w + '\u3002</span>');
    try { var d = document.getElementById('interaction-content'); if (d && typeof renderPetStorageNPC === 'function') renderPetStorageNPC(d); } catch (e) {}
  };
  var rowHtml = function (pet, otherOut) {   
    if (!on2() || !pet) return '';
    var st = starOf(pet), bd = bondOf(pet), stars = '', i;
    for (i = 0; i < 5; i++) stars += i < st ? '\u2605' : '\u2606';
    var h = '<br><span class="text-xs" style="color:#fcd34d">' + stars + '</span><span class="text-xs text-slate-400">\u3000\u89aa\u5bc6\u5ea6 ' + bd + '\uff08\u591a\u7e7c\u627f ' + (Math.floor(bd / 20) * 2) + '%\uff09</span>';
    if (st < 5 && !otherOut) h += ' <span role="button" tabindex="0" onclick="window.__afkPet3.starClick(\'' + pet.uid + '\')" class="afkp3-btn" style="border-color:#eab308;color:#fde68a">\u5347\u661f\uff08\u9b42\u6676 ' + STAR_COST[st] + '\uff09</span>';
    try { if (HOOK.rowExtra) h += HOOK.rowExtra(pet, otherOut) || ''; } catch (e) {}
    return h;
  };

  var TYPE_LABEL = { phys: '\u7269\u7406\u578b', mag: '\u9b54\u6cd5\u578b', spec: '\u7279\u6b8a\u578b', fast: '\u5feb\u653b\u578b', mix: '\u6df7\u50b7\u578b', ele: '\u5c6c\u6027\u578b', sup: '\u8f14\u52a9\u578b' };
  var RIDER_LABEL = { pdH: '\u524a\u7269\u9632\uff08\u9ad8\uff09', pdM: '\u524a\u7269\u9632\uff08\u4e2d\uff09', mdH: '\u524a\u9b54\u9632\uff08\u9ad8\uff09', mdM: '\u524a\u9b54\u9632\uff08\u4e2d\uff09', ddL: '\u524a\u96d9\u9632\uff08\u4f4e\uff09',
    rF: '\u524a\u706b\u6297', rW: '\u524a\u6c34\u6297', rA: '\u524a\u98a8\u6297', rE: '\u524a\u5730\u6297', rAll: '\u524a\u5168\u5c6c\u6027', mp: '\u56de MP', ref: '\u53cd\u5f48', inh: '\u7e7c\u627f\u4e3b\u4eba\u8840\u9632', taunt: '\u5632\u8af7', weak: '\u76f8\u524b\u5c6c\u6027\u5f31\u9ede' };
  W.__afkPet3 = { on: on, FORM: FORM, info: info, addShred: addShred, addRes: addRes, expire: expire, applyRiders: applyRiders,
    TYPE_LABEL: TYPE_LABEL, RIDER_LABEL: RIDER_LABEL, on2: on2, HOOK: HOOK, RD: RD, v3: v3, touch: touch, take: take, haveN: haveN, say: say, spell: spell, tk: tk, ITEM: ITEM, STAR_COST: STAR_COST, starOf: starOf, bondOf: bondOf, starUp: starUp, starClick: starClick, rowHtml: rowHtml, rollPack: rollPack, petEle: petEle, afterBasic: afterBasic, addWeak: addWeak, expireWeak: expireWeak,
    label: function (pet) {   
      var f = on2() && info(pet); if (!f) return null;
      var t = TYPE_LABEL[f.type] || ''; if (f.type === 'ele' && f.ele) t = ELE_LABEL[f.ele] + '\u5c6c\u6027\u578b';
      var r = RD(pet, f).map(function (k) { return k === 'weak' ? '\u76f8\u524b\u5c6c\u6027\u5f31\u9ede\uff08' + ELE_LABEL[petEle(pet, f)] + '\uff09' : (RIDER_LABEL[k] || k); });
      return t + (r.length ? '·' + r.join('\u3001') : '');
    },
    describe: function (form) { var f = FORM[form]; return f ? { type: TYPE_LABEL[f.type] || '', riders: f.riders.map(function (k) { return RIDER_LABEL[k] || k; }) } : null; } };
})();

}catch(e){try{console.error("[pack] afk-pet3.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, A = W.__afkPet3; if (!A || !A.HOOK) return;
  var H = A.HOOK, on2 = A.on2, v3 = A.v3, touch = A.touch, tk = A.tk, say = A.say, ITEM = A.ITEM;
  var num = function (v) { return Number(v) || 0; };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var outs = function () { try { return (typeof petsOutList === 'function') ? petsOutList() : []; } catch (e) { return []; } };
  var ELES = ['fire', 'water', 'wind', 'earth'], ELE_N = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730' };
  var RESK = { fire: 'resFire', water: 'resWater', wind: 'resWind', earth: 'resEarth' };

  var ABIL = {
    a1: '\u50b7\u5bb3 +12%', a2: '\u6280\u80fd\u50b7\u5bb3 +20%', a3: '\u6700\u5927 HP +30%', a4: '\u53d7\u5230\u7684\u50b7\u5bb3 \u221212%', a5: '\u653b\u64ca\u9644\u52a0\u5c64\u6578\u4e0a\u9650 +2', a6: '\u653b\u64ca\u9644\u52a0\u6bcf\u6b21\u758a 2 \u5c64',
    a7: '\u6495\u54ac\u4e0a\u9650 +1 \u5c64', a8: '\u9811\u5f37\u62b5\u6297 +5%', a9: '\u6bcf\u6b21\u653b\u64ca 15% \u9023\u6253 2 \u4e0b', a10: '\u91cd\u64ca\u50b7\u5bb3 +30%', a11: '\u666e\u653b\u8ffd\u52a0 20% \u5c6c\u6027\u50b7\u5bb3',
    a12: '\u5c0d\u982d\u76ee\u50b7\u5bb3 +15%', a13: '\u5c0d\u4e16\u754c\u738b\u50b7\u5bb3 +8%', a14: '\u5438\u8840 3%', a15: '\u56de MP \u7684\u91cf +50%', a16: '\u53cd\u5f48\u7684\u91cf +50%', a17: '\u5632\u8af7\u6642\u81ea\u5df1\u53d7\u50b7 \u221220%',
    a18: '\u5012\u4e0b\u6642\u5168\u968a\u56de 10% HP', a19: '\u5012\u4e0b\u5f8c 15 \u79d2\u81ea\u5df1\u5fa9\u6d3b', a20: '\u591a\u7e7c\u627f\u4e3b\u4eba\u9762\u677f 5%', a21: '\u5bf5\u7269\u5149\u74b0\u6548\u679c +20%', a22: '\u6253\u5012\u602a\u6642\u4e3b\u4eba\u56de 1% HP',
    a23: '\u9b45\u529b\u9700\u6c42\u964d\u4f4e', a24: '\u81ea\u5df1\u7684\u7d93\u9a57 +30%', a25: '\u666e\u653b 5% \u6688\u7729 0.5 \u79d2', a26: '\u6280\u80fd\u51b7\u537b \u221215%', a27: '\u89aa\u5bc6\u5ea6\u4e0a\u9650 120', a28: '\u51fa\u5834\u524d 10 \u79d2\u50b7\u5bb3 +40%'
  };
  var SK = {   
    s1: ['\u731b\u64ca', 8, '\u55ae\u9ad4 300%'], s2: ['\u9023\u722a', 10, '3 \u4e0b\u5404 120%\uff0c\u6bcf\u4e0b\u90fd\u758a\u653b\u64ca\u9644\u52a0'], s3: ['\u6a6b\u6383', 12, '\u5168\u5834 150%'], s4: ['\u5410\u606f', 15, '\u5168\u5834 200% \u5c6c\u6027\u50b7\u5bb3'],
    s5: ['\u64b2\u6bba', 12, 'HP 30% \u4ee5\u4e0b\u7684\u76ee\u6a19 500%\uff0c\u5176\u4ed6 200%'], s6: ['\u7834\u7532\u885d\u649e', 12, '250%\uff0c\u7acb\u523b\u591a\u758a 3 \u5c64\u653b\u64ca\u9644\u52a0'], s7: ['\u6bd2\u7259', 10, '150%\uff0b\u4e2d\u6bd2\u6bcf\u79d2 40%\u30016 \u79d2'],
    s8: ['\u96f7\u64ca', 10, '\u9b54\u6cd5 280%\uff0b\u7de9\u901f 3 \u79d2'], s9: ['\u6d41\u661f\u589c', 18, '\u5168\u5834\u9b54\u6cd5 180%\uff0b\u6688\u7729 1 \u79d2'], s10: ['\u6688\u64ca', 12, '200%\uff0b\u6688\u7729 2 \u79d2'],
    s11: ['\u5f31\u9ede\u6a19\u8a18', 15, '\u76ee\u6a19\u53d7\u5230\u5bf5\u7269\u7684\u50b7\u5bb3 +20%\u30016 \u79d2'], s12: ['\u5c6c\u6027\u7206\u88c2', 14, '\u76ee\u6a19\u8eab\u4e0a\u6bcf\u5c64\u653b\u64ca\u9644\u52a0\u9020\u6210 60% \u5c6c\u6027\u50b7\u5bb3'],
    s13: ['\u5b88\u8b77\u5486\u54ee', 16, '\u5632\u8af7\u5168\u5834 4 \u79d2\uff0c\u81ea\u5df1\u6e1b\u50b7 30%'], s14: ['\u9435\u58c1', 14, '\u6700\u5927 HP 20% \u7684\u8b77\u76fe\u30016 \u79d2'], s15: ['\u4ee3\u50b7', 18, '6 \u79d2\u5167\u4e3b\u4eba\u53d7\u5230\u7684\u50b7\u5bb3 \u221220%\uff0c\u5c11\u6389\u7684\u90e8\u5206\u7531\u9019\u96bb\u5bf5\u7269\u627f\u53d7'],
    s16: ['\u834a\u68d8', 15, '6 \u79d2\u5167\u53cd\u5f48 40%'], s17: ['\u4e0d\u5c48', 0, '\u81f4\u6b7b\u6642\u7559 1 HP \u4e26\u7121\u6575 2 \u79d2\uff08\u6bcf\u5f35\u5730\u5716\u4e00\u6b21\uff09'],
    s18: ['\u8214\u8210', 12, '\u4e3b\u4eba\u56de\u5fa9\u6700\u5927 HP 8%'], s19: ['\u7fa4\u9ad4\u6cbb\u7652', 15, '\u5168\u968a\u56de\u5fa9\u6700\u5927 HP 5%'], s20: ['\u9b54\u529b\u6cc9', 12, '\u5168\u968a\u56de MP 300'], s21: ['\u6de8\u5316', 15, '\u89e3\u9664\u4e3b\u4eba 1 \u500b\u8ca0\u9762\u72c0\u614b'],
    s22: ['\u6230\u543c', 18, '\u5168\u968a\u50b7\u5bb3 +8%\u30016 \u79d2'], s23: ['\u9f13\u821e', 18, '\u5168\u968a 6 \u79d2\u5167\u6bcf\u6b21\u653b\u64ca 10% \u9023\u6253 2 \u4e0b'], s24: ['\u8b77\u4e3b\u7d50\u754c', 20, '\u5168\u968a\u6e1b\u50b7 8%\u30015 \u79d2'], s25: ['\u5fa9\u7526', 60, '\u5fa9\u6d3b 1 \u96bb\u5012\u4e0b\u7684\u5bf5\u7269\uff0cHP 30%'],
    s26: ['\u675f\u7e1b', 14, '\u76ee\u6a19\u7de9\u901f 4 \u79d2'], s27: ['\u6050\u61fc\u568e\u53eb', 18, '\u5168\u5834\u6575\u4eba\u653b\u64ca\u529b \u221210%\u30015 \u79d2'], s28: ['\u8ffd\u7375\u5370\u8a18', 12, '\u6a19\u8a18 1 \u96bb\u602a 8 \u79d2\uff0c\u7260\u5012\u4e0b\u6642\u9019\u62db\u7acb\u523b\u51b7\u537b\u5b8c\u7562\uff0c\u4e0b\u4e00\u64ca +100%'],
    s29: ['\u6a21\u4eff', 16, '\u518d\u653e\u4e00\u6b21\u81ea\u5df1\u4e0a\u4e00\u62db\uff0c\u6548\u679c 60%'], s30: ['\u4e3b\u50d5\u5408\u64ca', 20, '\u4e3b\u4eba\u653e\u5927\u7d55\u6642\u8ffd\u52a0\u4e00\u64ca 400%']
  };
  var SK_OFF = {};
  var BR = { spec: '\u7279\u6b8a', phys: '\u7269\u7406\u52a0\u5f37', mag: '\u9b54\u6cd5\u52a0\u5f37', sup: '\u88dc\u52a9', tank: '\u5766\u578b' };
  var BR_DESC = { spec: '\u653b\u64ca\u9644\u52a0\u4e0a\u9650 +2\u3001\u6301\u7e8c 8 \u79d2\uff0c\u6495\u54ac +2 \u5c64', phys: '\u666e\u653b\u50b7\u5bb3 +35%', mag: '\u6280\u80fd\u50b7\u5bb3 +35%\u3001\u65bd\u6cd5\u9593\u9694 \u221220%', sup: '\u8f38\u51fa \u221230%\uff0c\u53ef\u4ee5\u737b\u5165\u9b54\u8853\u5e03', tank: '\u6700\u5927 HP +50%\u3001\u9811\u5f37\u62b5\u6297 +8%' };
  var GIFT = { spec: ['ddL'], phys: ['pdM'], mag: ['mdM'], sup: ['mp'], tank: ['taunt', 'ref'] };

  var VV = function (pet) { return (on2() && pet && pet.v3) || null; };
  var aid = function (x) { return x ? String(x).split(':')[0] : ''; };
  var hasA = function (pet, id) { var v = VV(pet); if (!v || !v.abil) return null; for (var i = 0; i < v.abil.length; i++) if (aid(v.abil[i]) === id) return v.abil[i]; return null; };
  var hasS = function (pet, id) { var v = VV(pet); return !!(v && v.skl && v.skl.indexOf(id) >= 0); };
  var brOf = function (pet) { var v = VV(pet); return (v && BR[v.br]) ? v.br : ''; };
  var def = function (pet) { return (typeof PET_BOOK !== 'undefined' && pet) ? PET_BOOK[pet.form] : null; };
  var evolved = function (pet) { var d = def(pet), v = pet && pet.v3; return !!(d && ((d.tier || 0) >= 1 || (v && v.awake))); };
  var canAwaken = function (pet) { var d = def(pet), v = pet && pet.v3; return !!(d && !(d.tier > 0) && !d.evo && !(v && v.awake)); };

  var pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
  var rollAbil = function (v, except) {
    var own = {}; (v.abil || []).forEach(function (x) { if (x) own[aid(x)] = 1; }); if (except) own[aid(except)] = 1;
    var id = pick(Object.keys(ABIL).filter(function (k) { return !own[k]; }));
    return id === 'a11' ? id + ':' + pick(ELES) : id === 'a23' ? id + ':' + pick([10, 15, 20]) : id;
  };
  var rollSkill = function (v, except) {
    var own = {}; (v.skl || []).forEach(function (x) { if (x) own[x] = 1; }); if (except) own[except] = 1;
    return pick(Object.keys(SK).filter(function (k) { return !own[k] && !SK_OFF[k]; }));
  };
  
  var sync = function (pet) {
    if (!on2() || !pet || !def(pet)) return false;
    var st = A.starOf(pet), ev = evolved(pet), v0 = pet.v3 || {};
    var needA = [ev, st >= 3, !!BR[v0.br], !!v0.reb], needS = [ev, st >= 2, !!v0.reb], ch = false, i;
    if (!needA.some(Boolean) && !needS.some(Boolean)) return false;
    var v = v3(pet, true); if (!Array.isArray(v.abil)) v.abil = [null, null, null, null]; if (!Array.isArray(v.skl)) v.skl = [null, null, null];
    for (i = 0; i < 4; i++) if (needA[i] && !v.abil[i]) { v.abil[i] = rollAbil(v); ch = true; }
    for (i = 0; i < 3; i++) if (needS[i] && !v.skl[i]) { v.skl[i] = rollSkill(v); ch = true; }
    if (ch) { touch(pet); cacheBust(); }
    return ch;
  };
  H.sync = sync;

   
  var rdCache = new WeakMap(), outCache = { t: -1 };
  var cacheBust = function () { rdCache = new WeakMap(); outCache.t = -1; };
  var giftMerge = function (base, br) {
    var out = base.slice(), dup = 0;
    (GIFT[br] || []).forEach(function (g) {
      var hi = g === 'pdM' ? 'pdH' : g === 'mdM' ? 'mdH' : null;
      if (hi && out.indexOf(hi) >= 0) { dup++; return; }
      if (out.indexOf(g) >= 0) { if (hi) out[out.indexOf(g)] = hi; else dup++; return; }
      out.push(g);
    });
    return { r: out, dup: dup };
  };
  H.riders = function (pet, base) {
    var br = brOf(pet); if (!br) return base;
    var c = rdCache.get(pet); if (c && c.k === pet.form + '|' + br) return c.r;
    var g = giftMerge(base, br); rdCache.set(pet, { k: pet.form + '|' + br, r: g.r, dup: g.dup });
    return g.r;
  };
  H.dur = function (pet) { var d = brOf(pet) === 'spec' ? 80 : 0; if (colHas('c34')) d = (d || 50) + 10; return d; };
  H.stackTimes = function (pet) { return hasA(pet, 'a6') ? 2 : 1; };
  H.mpMult = function (pet) { return hasA(pet, 'a15') ? 1.5 : 1; };
  H.bondMax = function (pet) { return hasA(pet, 'a27') ? 120 : 100; };
  H.bondDay = function () { return colHas('c37') ? 40 : 30; };
  var outAgg = function () {   
    var t = tk(); if (outCache.t === t) return outCache;
    var o = { t: t, cap: 0, bite: 0, aura: 0 };
    outs().forEach(function (p) {
      if (!p || p._downed) return;
      if (!VV(p)) { o.cap = Math.max(o.cap, 1); return; }
      var c = 0, br = brOf(p); if (br === 'spec') c += 2; if (hasA(p, 'a5')) c += 2;
      var rc = rdCache.get(p); if (rc && rc.dup) c += 1;
      o.cap = Math.max(o.cap, c + 1);    
      o.bite = Math.max(o.bite, (br === 'spec' ? 2 : 0) + (hasA(p, 'a7') ? 1 : 0));
      if (hasA(p, 'a21')) o.aura = 1;
    });
    outCache = o; return o;
  };
  W.__afkPet3CapAdd = function () { return on2() ? outAgg().cap : 0; };
  W.__afkBiteCapAdd = function () { return on2() ? outAgg().bite : 0; };
  W.__afkPetTankAdd = function (pet) { return on2() ? 0.02 + (brOf(pet) === 'tank' ? 0.08 : 0) + (hasA(pet, 'a8') ? 0.05 : 0) : 0; };

   
  if (typeof W.petDerive === 'function') {
    var oD = W.petDerive;
    W.petDerive = function (pet) {
      var d = oD.apply(this, arguments);
      try {
        var v = d && VV(pet); if (!v) return d;
        var br = brOf(pet);
        if (hasA(pet, 'a1')) d.damageMult = (d.damageMult || 1) * 1.12;
        if (hasA(pet, 'a2')) d.magicMult = (d.magicMult || 1) * 1.2;
        if (br === 'phys') { d.dice = Math.max(1, Math.round(d.dice * 1.35)); d.flat = Math.floor(d.flat * 1.35); }
        if (br === 'mag') { d.magicMult = (d.magicMult || 1) * 1.35; if (d.castItv > 0) d.castItv = Math.max(5, Math.round(d.castItv * 0.8)); }
        if (br === 'sup') d.damageMult = (d.damageMult || 1) * 0.7;
        if (hasA(pet, 'a26') && d.castItv > 0) d.castItv = Math.max(5, Math.round(d.castItv * 0.85));
        if (hasA(pet, 'a28') && tk() < num(pet._p3OutAt) + 100) d.damageMult = (d.damageMult || 1) * 1.4;
        var s = d._afkInherit;
        if (s && hasA(pet, 'a20')) {
          var k = 0.05 / 0.30;
          d.hit += Math.floor(num(s.hit) * k); d.flat += Math.floor(num(s.dmg) * k); d.skillFlat += Math.floor(num(s.mdmg) * k);
          d.ac += Math.floor(num(s.ac) * k); d.dr += Math.floor(num(s.dr) * k); d.er += Math.floor(num(s.er) * k); d.mr += Math.floor(num(s.mr) * k);
        }
      } catch (e) {}
      return d;
    };
    try { (0, eval)('petDerive = window.petDerive'); } catch (e) {}
  }
  if (typeof W.petMhpEff === 'function') {
    var oM = W.petMhpEff;
    W.petMhpEff = function (pet) {
      var v = oM.apply(this, arguments);
      try {
        if (VV(pet)) {
          if (hasA(pet, 'a20') && W.__afkPetInherit) { var s = W.__afkPetInherit.share(); if (s) v += Math.floor(num(s.hp) * 0.05 / 0.30); }
          if (hasA(pet, 'a3')) v = Math.floor(v * 1.3);
          if (brOf(pet) === 'tank') v = Math.floor(v * 1.5);
        }
        if (on2() && colHas('c32')) v = Math.floor(v * 1.1);
      } catch (e) {}
      return v;
    };
    try { (0, eval)('petMhpEff = window.petMhpEff'); } catch (e) {}
  }
  
  var chaCut = function (pet) { var a = hasA(pet, 'a23'); if (!a) return 0; var x = Number(String(a).split(':')[1]); return x > 0 ? x : 15; };
  W.__afkPetChaCut = function (pet) { try { return on2() ? chaCut(pet) : 0; } catch (e) { return 0; } };
  var chaCutSum = function () { var s = 0; try { outs().forEach(function (p) { if (p && !p._downed) s += chaCut(p); else if (p) s += chaCut(p); }); } catch (e) {} return s; };
  var slotBusy = false;
  var hookSlots = function () {
    var RC = W.AFK_RELIC_COMPANIONS; if (!RC || typeof RC.petSlots !== 'function' || RC.petSlots.__afkPet3) return;
    var o = RC.petSlots;
    RC.petSlots = function () {
      if (slotBusy) return o.apply(this, arguments);   
      slotBusy = true; var v; try { v = o.apply(this, arguments); } finally { slotBusy = false; }
      try { if (on2() && chaCutSum() >= 60) v = num(v) + 1; } catch (e) {}
      return v;
    };
    RC.petSlots.__afkPet3 = 1;
  };
  hookSlots(); try { W.addEventListener('load', hookSlots); } catch (e) {}
  var oExp = W.__afkTtmiPetExpMult;
  W.__afkTtmiPetExpMult = function (pet) { var k = 1; try { if (typeof oExp === 'function') k = num(oExp.apply(this, arguments)) || 1; } catch (e) {} return (on2() && hasA(pet, 'a24')) ? k * 1.3 : k; };
  if (typeof W.petChaUsed === 'function') {
    var oCha = W.petChaUsed;
    W.petChaUsed = function () {
      var v = oCha.apply(this, arguments);
      try { if (on2()) outs().forEach(function (p) { var x = chaCut(p); if (x) v -= Math.min(x, Math.max(0, num((def(p) || {}).cha || 6) - 1)); }); } catch (e) {}
      return Math.max(0, v);
    };
    try { (0, eval)('petChaUsed = window.petChaUsed'); } catch (e) {}
  }
  if (typeof W.petAuraSum === 'function') {
    var oAura = W.petAuraSum;
    W.petAuraSum = function () { var v = oAura.apply(this, arguments); try { if (v && on2() && outAgg().aura) v = Math.round(v * 1.2); } catch (e) {} return v; };
    try { (0, eval)('petAuraSum = window.petAuraSum'); } catch (e) {}
  }

   
  var ctx = [], buff = { war: 0, insp: 0, ward: 0, cover: 0 }, heavy = false;
  if (typeof W.petAttackOnce === 'function') {
    var oAtk = W.petAttackOnce;
    W.petAttackOnce = function (p) { ctx.push(p); try { return oAtk.apply(this, arguments); } finally { ctx.pop(); } };
    try { (0, eval)('petAttackOnce = window.petAttackOnce'); } catch (e) {}
  }
  if (typeof W.petCastSkill === 'function') {
    var oCast = W.petCastSkill;
    W.petCastSkill = function (p) { ctx.push(p); try { return oCast.apply(this, arguments); } finally { ctx.pop(); } };
    try { (0, eval)('petCastSkill = window.petCastSkill'); } catch (e) {}
  }
  var dealtMult = function (target) {
    var k = 1, t = tk(), pet = ctx.length ? ctx[ctx.length - 1] : null;
    if (pet && target) {
      if (target.boss && hasA(pet, 'a12')) k *= 1.15;
      if ((target.afkWorldBoss || target.afkWbRaid) && hasA(pet, 'a13')) k *= 1.08;
      if (num(target._p3Mark) > t) k *= 1.2;
      if (pet._p3Hunt) { k *= 2; pet._p3Hunt = 0; }
    }
    if (t < buff.war) k *= 1.08;
    if ((t < buff.insp || buff.auraInsp) && Math.random() < 0.10) k *= 2;   
    return k;
  };
  if (W.AFK_CARD_COMBAT && typeof W.AFK_CARD_COMBAT.damage === 'function') {
    var oDmg = W.AFK_CARD_COMBAT.damage;
    W.AFK_CARD_COMBAT.damage = function (actor, target, amount, opt) {
      try { if (on2() && amount > 0) { var k = dealtMult(target) * colDealt(target, Object.assign({ __actor: actor }, opt || {})); if (k !== 1) arguments[2] = Math.max(1, Math.floor(amount * k)); } } catch (e) {}
      return oDmg.apply(this, arguments);
    };
  }
  if (typeof W.logCombat === 'function') {   
    var oLog = W.logCombat;
    W.logCombat = function (msg) { try { if (ctx.length && typeof msg === 'string' && msg.indexOf('\uff08\u91cd\u64ca\uff09') >= 0) heavy = true; } catch (e) {} return oLog.apply(this, arguments); };
    try { (0, eval)('logCombat = window.logCombat'); } catch (e) {}
  }
  var healPct = function (pct, team) {
    var p = P(); if (!p) return;
    if (!p.dead) p.hp = Math.min(num(p.mhp), num(p.hp) + Math.ceil(num(p.mhp) * pct));
    if (!team) return;
    try { GiranPartyView.combatAllies().forEach(function (a) { if (a && !a._downed && a.curHp > 0) a.curHp = Math.min(num(a.mhp), num(a.curHp) + Math.ceil(num(a.mhp) * pct)); }); } catch (e) {}
    outs().forEach(function (q) { if (q && !q._downed && q.hp > 0) { var m = W.petMhpEff(q); q.hp = Math.min(m, num(q.hp) + Math.ceil(m * pct)); } });
  };
  var eleK = function (ele, m) {
    var k = (typeof W.elementCounterMult === 'function') ? W.elementCounterMult(ele, m.e) : 1;
    return k * (1 - Math.max(-0.5, Math.min(0.85, num(m[RESK[ele]]) * 0.005)));
  };
  var inDouble = false;
  H.afterBasic = function (pet, m, dealt, d) {
    var wasHeavy = heavy; heavy = false;
    if (!VV(pet) || !(dealt > 0) || !m) return;
    var alive = !m._dead && m.curHp > 0, extra = 0, a11 = hasA(pet, 'a11');
    if (alive) {
      if (wasHeavy && hasA(pet, 'a10')) extra += Math.floor(dealt * 0.3);
      if (a11) extra += Math.floor(dealt * 0.2 * eleK(String(a11).split(':')[1] || 'fire', m));
      if (extra > 0) { m.curHp -= extra; try { if (typeof _dps !== 'undefined' && _dps) _dps.pet = num(_dps.pet) + extra; } catch (e) {} if (m.curHp <= 0) { try { W._petAfterDamage(m); } catch (e) {} alive = false; } }
    }
    if (hasA(pet, 'a14')) pet.hp = Math.min(W.petMhpEff(pet), num(pet.hp) + Math.ceil((dealt + extra) * 0.03));
    if (!alive && hasA(pet, 'a22')) healPct(0.01, false);
    if (alive && hasA(pet, 'a25') && Math.random() < 0.05) stun(m, 5, 3);
    if (alive && !inDouble && hasA(pet, 'a9') && Math.random() < 0.15) { inDouble = true; try { W.petAttackOnce(pet, d, m); } finally { inDouble = false; } }
  };
  H.reflect = function (pet, base) {
    var k = base; if (!VV(pet)) return k;
    if (hasA(pet, 'a16')) k *= 1.5;
    if (num(pet._p3Thorn) > tk()) k = Math.max(k, 0.4);
    return k;
  };
  
  var takenCut = function (pet, mob, dmg) {
    if (!VV(pet) || !(dmg > 0)) return dmg;
    var k = 1, t = tk();
    if (hasA(pet, 'a4')) k *= 0.88;
    if (hasA(pet, 'a17') && mob && mob._afkP3Taunt && mob._afkP3Taunt.uid === pet.uid) k *= 0.8;
    if (num(pet._p3Guard) > t) k *= 0.7;
    if (mob && num(mob._p3Fear) > t) k *= 0.9;   
    var v = Math.max(1, Math.floor(dmg * k));
    if (num(pet._p3Shield) > 0 && t <= num(pet._p3ShieldUntil)) { var ab = Math.min(pet._p3Shield, v); pet._p3Shield -= ab; v -= ab; }
    return v;
  };
  (function () {
    var rc = W.AFK_RELIC_COMPANIONS; if (!rc || typeof rc.incoming !== 'function') return;
    var oIn = rc.incoming;
    rc.incoming = function (e, amount) {
      var v = oIn.apply(this, arguments);
      try { if (on2() && e && e.form && e.v3 && outs().indexOf(e) >= 0) v = takenCut(e, arguments[2], v); } catch (x) {}
      return v;
    };
  })();
  
  if (typeof W.teamDmgReduceMult === 'function') {
    var oTeam = W.teamDmgReduceMult;
    W.teamDmgReduceMult = function () { var v = oTeam.apply(this, arguments); try { if (on2()) { if (buff.auraWard) v *= 0.90; else if (tk() < buff.ward) v *= 0.92; } } catch (e) {} return v; };    
    try { (0, eval)('teamDmgReduceMult = window.teamDmgReduceMult'); } catch (e) {}
  }
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) {
    if (!on2()) return 1;
    var k = 1, t = tk(), p = P();
    if (mob && num(mob._p3Fear) > t) k *= 0.9;
    if (ent && ent === p) { if (buff.auraWard) k *= 0.90; else if (t < buff.ward) k *= 0.92; if (t < buff.cover) k *= 0.8; }
    return k;
  });

   
  var field = function () { return (typeof mapState !== 'undefined' && mapState.current) || ''; };
  if (typeof W._petDown === 'function') {
    var oDown = W._petDown;
    W._petDown = function (pet) {
      try {
        if (VV(pet) && !pet._downed) {
          var f = field();
          if (hasS(pet, 's17') && pet._p3Unyield !== f) {
            pet._p3Unyield = f; pet.hp = 1; pet._reviveGuardUntil = tk() + 20;
            try { logCombat('\u5bf5\u7269 [' + pet.form + '] <span class="text-pink-300 font-bold">\u4e0d\u5c48</span>\uff1a\u6490\u4f4f\u4e86\u9019\u4e00\u4e0b\uff01', 'player-special'); } catch (e) {}
            return;
          }
          if (hasA(pet, 'a18') && pet._p3DownHeal !== f) { pet._p3DownHeal = f; healPct(0.10, true); }
          if (hasA(pet, 'a19') && pet._p3SelfRezF !== f) { pet._p3SelfRezF = f; pet._p3SelfRez = tk() + 150; }
          if (pet.form === '\u661f\u71fc\u9ce5' && pet._p3EmberF !== f) { pet._p3EmberF = f; var te = tk() + 100; pet._p3SelfRez = pet._p3SelfRez ? Math.min(pet._p3SelfRez, te) : te; }   
        }
      } catch (e) {}
      var rD = oDown.apply(this, arguments);
      try { if (on2() && pet && pet._downed && colHas('c36') && num(pet._reviveCd) > 30) pet._reviveCd = 30; } catch (e) {}
      return rD;
    };
    try { (0, eval)('_petDown = window._petDown'); } catch (e) {}
  }

   
  var mobsAlive = function () { return ((typeof mapState !== 'undefined' && mapState.mobs) || []).filter(function (m) { return m && !m._dead && m.curHp > 0; }); };
  var atkOf = function (d) { return (num(d.dice) / 2 + num(d.flat)) * (d.damageMult || 1); };
  
  var hit = function (pet, d, m, pct, kind, e) {
    if (!m || m._dead || !(m.curHp > 0)) return 0;
    var dmg;
    if (kind === 'mag') { var mr = (m.st && m.st.mrhalf > 0) ? Math.floor(num(m.mr) / 2) : num(m.mr); dmg = atkOf(d) * (d.magicMult || 1) * pct * ((typeof W.mrMult === 'function') ? W.mrMult(mr) : 1); }
    else if (kind === 'ele') dmg = atkOf(d) * pct * eleK(e, m);
    else dmg = atkOf(d) * (d.attackMult || 1) * pct - Math.max(0, num(m.dr));
    
    if (kind !== 'mag') dmg *= (hasA(pet, 'a2') ? 1.2 : 1) * (brOf(pet) === 'mag' ? 1.35 : 1);
    dmg = Math.max(1, Math.floor(dmg));
    ctx.push(pet); A.spell.push(pet);
    try {
      
      
      try {
        var ck = kind === 'phys' ? 'melee' : 'magic';
        var v0 = (W.AFK_CARD_COMBAT && typeof W.AFK_CARD_COMBAT.damage === 'function') ? W.AFK_CARD_COMBAT.damage(pet, m, dmg, { nativeRefund: null, kind: ck }) : null;
        
        dmg = (v0 != null && isFinite(v0) && v0 >= 0) ? Math.floor(v0 / globalK(pet, ck)) : Math.max(1, Math.floor(dmg * dealtMult(m) * colDealt(m, { kind: ck })));
      } catch (e1) {}
      if (!(dmg > 0)) { return 0; }
      m.curHp -= dmg;
      try { if (typeof _dps !== 'undefined' && _dps) _dps.pet = num(_dps.pet) + dmg; } catch (e2) {}
      try { W._petAfterDamage(m); } catch (e3) {}
    } finally { A.spell.pop(); ctx.pop(); }
    return dmg;
  };
  var gkCache = { t: -1, melee: 1, magic: 1 }, gkBusy = false, GK_DUMMY = null;
  var globalK = function (pet, ck) {
    var t = tk();
    if (gkCache.t !== t || gkCache.pet !== pet) {
      gkCache = { t: t, pet: pet, melee: 1, magic: 1 };
      if (!gkBusy) {
        gkBusy = true;
        try {
          ['melee', 'magic'].forEach(function (k) {
            GK_DUMMY = { uid: '__p3gk', n: '', lv: 1, curHp: 1e15, hp: 1e15, mhp: 1e15, ac: 10, dr: 0, mr: 0, e: 'none', st: {} };
            var sv = ctx.slice(); ctx.length = 0;   
            var wB = buff.war, iB = buff.insp; buff.war = 0; buff.insp = 0;
            var v = 0; try { v = Number(W.AFK_CARD_COMBAT.damage(pet, GK_DUMMY, 1000000, { nativeRefund: null, kind: k, __p3gk: 1 })); } catch (e) {}
            buff.war = wB; buff.insp = iB; Array.prototype.push.apply(ctx, sv);
            if (isFinite(v) && v > 0) gkCache[k] = Math.max(0.2, Math.min(50, v / 1000000));
          });
        } catch (e) {}
        gkBusy = false;
      }
    }
    return gkCache[ck] || 1;
  };
  var st = function (m) { return m.st || (m.st = newMobStatus()); };
  var hitstun = function (m, ticks) { if (m._atkCd === undefined) m._atkCd = Math.max(1, Math.floor((num(m.atkSpd) || 2) * 10)); m._atkCd += ticks; };
  var stun = function (m, ticks, bossTicks) { if (!m || !(m.curHp > 0)) return; if (m.boss) { hitstun(m, bossTicks || 3); return; } st(m).stun = Math.max(num(m.st.stun), ticks); };
  var slow = function (m, ticks) { if (!m || !(m.curHp > 0)) return; st(m).slow = Math.max(num(m.st.slow), m.boss ? Math.floor(ticks / 2) : ticks); };
  var petEle = function (pet) { return A.petEle(pet, A.info(pet)); };
  var NEG = ['poison', 'slow', 'curse', 'blind', 'weaken', 'disease', 'silence', 'paralyze', 'stun', 'freeze', 'sleep', 'stone', 'slowAtk', 'magicseal'];
  var cast = function (pet, id, sc) {
    var d = W.petDerive(pet); if (!d) return false;
    var k = sc || 1, t = tk(), p = P(), ms = mobsAlive(), tg = null, n = 0, i;
    try { tg = (typeof _petPickTarget === 'function') ? _petPickTarget(pet) : null; } catch (e) {}
    if (!tg) tg = ms[0] || null;
    var needT = { s1: 1, s2: 1, s3: 1, s4: 1, s5: 1, s6: 1, s7: 1, s8: 1, s9: 1, s10: 1, s11: 1, s12: 1, s13: 1, s26: 1, s27: 1, s28: 1 };
    if (needT[id] && !tg) return false;
    switch (id) {
      case 's1': hit(pet, d, tg, 3 * k, 'phys'); break;
      case 's2': for (i = 0; i < 3; i++) hit(pet, d, tg, 1.2 * k, 'phys'); break;
      case 's3': ms.forEach(function (m) { hit(pet, d, m, 1.5 * k, 'phys'); }); break;
      case 's4': var e4 = petEle(pet); ms.forEach(function (m) { hit(pet, d, m, 2 * k, 'ele', e4); }); break;
      case 's5': hit(pet, d, tg, (tg.curHp <= num(tg.hp || tg.mhp) * 0.3 ? 5 : 2) * k, 'phys'); break;
      case 's6': hit(pet, d, tg, 2.5 * k, 'phys'); for (i = 0; i < 3; i++) A.applyRiders(pet, tg, false); break;
      case 's7':
        hit(pet, d, tg, 1.5 * k, 'phys');
        if (tg.curHp > 0) { var s7 = st(tg), dm = Math.max(1, Math.floor(atkOf(d) * 0.4 * k)); s7.poison = Math.max(num(s7.poison), 60); s7.poisonTick = Math.min(num(s7.poisonTick) || 999, 10); s7.poisonStacks = Math.max(1, num(s7.poisonStacks)); s7.poisonUnit = Math.max(num(s7.poisonUnit), dm); s7.poisonDmg = s7.poisonUnit * s7.poisonStacks; s7.poisonSrc = 'pet'; }
        break;
      case 's8': hit(pet, d, tg, 2.8 * k, 'mag'); slow(tg, 30); break;
      case 's9': ms.forEach(function (m) { hit(pet, d, m, 1.8 * k, 'mag'); stun(m, 10, 3); }); break;
      case 's10': hit(pet, d, tg, 2 * k, 'phys'); stun(tg, 20, 5); break;
      case 's11': tg._p3Mark = t + 60; break;
      case 's12':
        var w = tg._afkP3 || {}; Object.keys(w).forEach(function (f) { n += num(w[f] && w[f].n); });
        if (!n) return false;
        hit(pet, d, tg, 0.6 * n * k, 'ele', petEle(pet)); break;
      case 's13': ms.forEach(function (m) { m._afkP3Taunt = { uid: pet.uid, until: t + 40 }; }); pet._p3Guard = t + 40; break;
      case 's14': if (num(pet.hp) >= W.petMhpEff(pet) * 0.8) return false; pet._p3Shield = Math.floor(W.petMhpEff(pet) * 0.2 * k); pet._p3ShieldUntil = t + 60; break;
      case 's15': if (!ms.length || num(pet.hp) < W.petMhpEff(pet) * 0.3) return false; buff.cover = t + 60; buff.coverPet = pet; buff.coverHp = num(p && p.hp); break;
      case 's16': if (!ms.length) return false; pet._p3Thorn = t + 60; break;
      case 's18': if (!p || p.dead || num(p.hp) >= num(p.mhp) * 0.9) return false; healPct(0.08 * k, false); break;
      case 's19':
        var low = p && !p.dead && num(p.hp) < num(p.mhp) * 0.9;
        if (!low) outs().forEach(function (q) { if (q && !q._downed && num(q.hp) < W.petMhpEff(q) * 0.9) low = true; });
        if (!low) return false; healPct(0.05 * k, true); break;
      case 's20': if (!p || num(p.mp) >= num(p.mmp) * 0.8) return false; try { W.teamRecoverMp(Math.floor(300 * k)); } catch (e) {} break;
      case 's21':
        var ss = p && p.statuses, hitK = null; if (!ss) return false;
        for (i = 0; i < NEG.length; i++) if (num(ss[NEG[i]]) > 0) { hitK = NEG[i]; break; }
        if (!hitK) return false; ss[hitK] = 0; break;
      case 's22': if (!ms.length) return false; buff.war = t + 60; break;
      case 's23': if (!ms.length) return false; buff.insp = t + 60; break;
      case 's24': if (!ms.length) return false; buff.ward = t + 50; break;
      case 's25':
        var dn = null; outs().forEach(function (q) { if (!dn && q && q !== pet && q._downed) dn = q; });
        if (!dn || typeof W._petReviveDone !== 'function') return false;
        W._petReviveDone(dn, '\u5fa9\u7526'); dn.hp = Math.max(1, Math.floor(W.petMhpEff(dn) * 0.3)); break;
      case 's26': slow(tg, 40); break;
      case 's27': ms.forEach(function (m) { m._p3Fear = t + 50; }); break;
      case 's28': pet._p3HuntMob = tg; pet._p3HuntUntil = t + 80; break;
      case 's29':
        var last = pet._p3Last; if (!last || last === 's29' || last === 's17' || !SK[last]) return false;
        return cast(pet, last, 0.6);
      default: return false;
    }
    if (!sc) { try { logCombat('\u5bf5\u7269 [' + pet.form + '] \u65bd\u653e <span class="text-pink-300 font-bold">' + SK[id][0] + '</span>\uff01', 'player-special'); } catch (e) {} try { if (typeof _petAnimAct === 'function') _petAnimAct(pet, 'skill', tg && tg.uid); } catch (e) {} }
    return true;
  };
   
  var SUP_SK = { s15: 1, s18: 1, s19: 1, s20: 1, s21: 1, s22: 1, s23: 1, s24: 1, s25: 1 };
  var wildNow = function () { try { return (typeof _petInWild === 'function') ? _petInWild() : true; } catch (e) { return true; } };
  var lowest = function () {   
    var best = null, bp = 1, p = P();
    var see = function (o, hp, mhp, set) { if (!(mhp > 0) || !(hp > 0)) return; var r = hp / mhp; if (r < bp) { bp = r; best = { o: o, mhp: mhp, set: set }; } };
    if (p && !p.dead) see(p, num(p.hp), num(p.mhp), function (v) { p.hp = Math.min(num(p.mhp), num(p.hp) + v); });
    try { GiranPartyView.combatAllies().forEach(function (a) { if (a && !a._downed) see(a, num(a.curHp), num(a.mhp), function (v) { a.curHp = Math.min(num(a.mhp), num(a.curHp) + v); }); }); } catch (e) {}
    outs().forEach(function (q) { if (q && !q._downed) { var m = W.petMhpEff(q); see(q, num(q.hp), m, function (v) { q.hp = Math.min(m, num(q.hp) + v); }); } });
    return bp < 0.98 ? best : null;
  };
  var supHeal = function (pet, d, sk) {
    var tgt = lowest(); if (!tgt) return false;
    var avg = (num(sk.d[0]) * (1 + num(sk.d[1])) / 2) + num(d.skillFlat);
    var v = Math.max(Math.floor(avg * (d.damageMult || 1) * (d.magicMult || 1) * 0.5), Math.ceil(tgt.mhp * 0.02));
    tgt.set(v);
    try { logCombat('\u5bf5\u7269 [' + pet.form + '] \u65bd\u653e <span class="text-pink-300 font-bold">' + sk.n + '</span>\uff0c\u56de\u5fa9 ' + v + ' \u9ede HP\u3002', 'heal'); } catch (e) {}
    return true;
  };
  var magicSk = function (pet) { var df = def(pet), a = (df && df.sk || []).filter(function (x) { return x && x.kind === 'magic' && x.d; }); return a.length ? a : null; };
  
  var supInnate = function (pet, t) {
    var sks = magicSk(pet); if (!sks || t < num(pet._p3SupAt)) return;
    var d = W.petDerive(pet); if (!d) return;
    pet._p3SupAt = t + (supHeal(pet, d, sks[0]) ? Math.max(20, num(d.castItv) || 50) : 10);
  };
  if (typeof W.petCastSkill === 'function') {
    var oCast2 = W.petCastSkill;
    W.petCastSkill = function (p, d) {
      try {
        if (VV(p) && brOf(p) === 'sup') {
          var sks = magicSk(p);
          if (sks) { var sk = sks[0]; if (num(p.mp) < num(sk.mp)) return false; if (!supHeal(p, d, sk)) return false; p.mp -= num(sk.mp); try { if (typeof _petAnimAct === 'function') _petAnimAct(p, 'skill'); } catch (e) {} return true; }
        }
      } catch (e) {}
      return oCast2.apply(this, arguments);
    };
    try { (0, eval)('petCastSkill = window.petCastSkill'); } catch (e) {}
  }
  var AURA_FORM = { '\u8a60\u5531\u5996\u7cbe': 'heal', '\u7368\u89d2\u7378': 'heal', '\u6642\u7802\u9f20': 'insp', '\u5922\u8277\u9cf3\u8776': 'ward' }, AURA_N = { heal: '\u6cbb\u7642\u5149\u74b0\uff08\u5168\u968a\u6bcf 10 \u79d2\u56de 3% HP\uff09', insp: '\u9023\u6253\u5149\u74b0\uff08\u5168\u968a\u6bcf\u6b21\u653b\u64ca 10% \u9023\u6253 2 \u4e0b\uff09', ward: '\u6e1b\u50b7\u5149\u74b0\uff08\u5168\u968a\u53d7\u50b7 \u221210%\uff09' };
  var OFFER_MAX = 4;
  var clothOn = function () { try { return !!(W.__afkSummonCloth && W.__afkSummonCloth.stage(P()) >= 0); } catch (e) { return false; } };
  var ownerKey = function () { try { return (typeof _petCurrentOwnerKey === 'function') ? String(_petCurrentOwnerKey() || '') : ''; } catch (e) { return ''; } };
  var canOffer = function (pet) { var f = A.info(pet); return !!(brOf(pet) === 'sup' || (f && f.type === 'sup')); };
  var isOffered = function (pet) { var v = pet && pet.v3; return !!(v && v.offer && v.offer === ownerKey()); };
  var offCache = { t: -1, r: [] };
  var offeredList = function () {
    var t = tk(); if (offCache.t === t) return offCache.r;
    var r = [];
    try { if (on2() && clothOn() && typeof petRoster === 'function') { var ok = ownerKey(), outL = outs(); petRoster().forEach(function (q) { if (q && q.v3 && q.v3.offer && q.v3.offer === ok && outL.indexOf(q) < 0 && r.length < OFFER_MAX) r.push(q); }); } } catch (e) {}
    offCache = { t: t, r: r }; return r;
  };
  var offer = function (uid) {
    if (!on2()) return '\u9084\u6c92\u958b\u653e';
    var pet = find(uid); if (!pet) return '\u627e\u4e0d\u5230\u9019\u96bb\u5bf5\u7269';
    var v = v3(pet, true);
    if (v.offer) { delete v.offer; commit(pet); offCache.t = -1; say('<span class="text-amber-200">' + pet.form + ' \u5f9e\u53ec\u559a\u5100\u5f0f\u53d6\u56de\u4e86\u3002</span>'); return ''; }
    if (!canOffer(pet)) return '\u53ea\u6709\u88dc\u52a9\u5206\u652f\u6216\u8f14\u52a9\u578b\u7684\u5bf5\u7269\u53ef\u4ee5\u737b\u5165';
    if (!clothOn()) return '\u8981\u5148\u7a7f\u4e0a\u53ec\u559a\u5100\u5f0f\u7684\u9b54\u8853\u5e03';
    if (outs().indexOf(pet) >= 0 || pet.outOwner) return '\u51fa\u6230\u4e2d\u7684\u5bf5\u7269\u8981\u5148\u6536\u56de';
    var ok = ownerKey(), n = 0; petRoster().forEach(function (q) { if (q && q.v3 && q.v3.offer === ok) n++; });
    if (n >= OFFER_MAX) return '\u6700\u591a\u737b\u5165 ' + OFFER_MAX + ' \u96bb';
    v.offer = ok; commit(pet); offCache.t = -1;
    say('<span class="text-amber-300 font-bold">' + pet.form + ' \u737b\u5165\u4e86\u53ec\u559a\u5100\u5f0f\uff1a\u4e0d\u4e0a\u5834\uff0c\u6cbb\u7642\u8207\u8f14\u52a9\u7167\u5e38\u751f\u6548\u3002</span>');
    return '';
  };
  
  if (typeof W.petDeployToggle === 'function') {
    var oDep = W.petDeployToggle;
    W.petDeployToggle = function (uid) { try { var q = (typeof _petFind === 'function') ? _petFind(uid) : null; if (q && q.v3 && q.v3.offer) { delete q.v3.offer; touch(q); offCache.t = -1; } } catch (e) {} return oDep.apply(this, arguments); };
    try { (0, eval)('petDeployToggle = window.petDeployToggle'); } catch (e) {}
  }

   
  var comboOn = false;
  var combo = function (target) {
    if (comboOn || !target || !(target.curHp > 0)) return;
    var t = tk(), list = outs();
    comboOn = true;
    try {
      for (var i = 0; i < list.length; i++) {
        var pet = list[i]; if (!pet || pet._downed || !hasS(pet, 's30')) continue;
        var cd = pet._p3cd || (pet._p3cd = {}); if (t < num(cd.s30)) continue;
        var d = W.petDerive(pet); if (!d) continue;
        cd.s30 = t + Math.round(200 * (hasA(pet, 'a26') ? 0.85 : 1));
        hit(pet, d, target, 4, 'phys');
        try { logCombat('\u5bf5\u7269 [' + pet.form + '] <span class="text-pink-300 font-bold">\u4e3b\u50d5\u5408\u64ca</span>\uff01', 'player-special'); } catch (e) {}
      }
    } finally { comboOn = false; }
  };
  
  var hookUltCast = function () {
    try {
      var c = W.LineageClassCombat; if (!c || typeof c.cast !== 'function' || c.cast.__afkPet3) return;
      var oc = c.cast;
      var f = function (id, target, sel, p) {
        var r = oc.apply(this, arguments);
        try {
          if (on2() && r && r.ok && (!p || p === P())) {
            var sk = W.LineageClassCore && W.LineageClassCore.skills && W.LineageClassCore.skills.get(String(id || ''));
            if (sk && sk.type === '\u5927\u7d55') { var tg = (target && target.curHp > 0) ? target : mobsAlive()[0]; if (tg) combo(tg); }
          }
        } catch (e) {}
        return r;
      };
      Object.keys(oc).forEach(function (k) { f[k] = oc[k]; }); f.__afkPet3 = 1;
      c.cast = f;
    } catch (e) {}
  };
  var hookUlt = function () {
    try {
      var Rt = W.AFK_RELIC_RUNTIME, api = Rt && Rt.api; if (!api || typeof api.damage !== 'function' || api.damage.__afkPet3) return;
      var o = api.damage;
      var f = function (target, amount, opt) {
        try {
          if (on2() && opt && opt.actor === P() && opt.origin === 'class' && amount > 0) {
            var sk = W.LineageClassCore && W.LineageClassCore.skills && W.LineageClassCore.skills.get(String(opt.source || ''));
            if (sk && sk.type === '\u5927\u7d55') { combo(target); if (colHas('c50')) arguments[1] = amount * 1.03; }
          }
        } catch (e) {}
        return o.apply(this, arguments);
      };
      Object.keys(o).forEach(function (k) { f[k] = o[k]; }); f.__afkPet3 = 1;
      api.damage = f;
    } catch (e) {}
  };
  hookUlt(); try { W.addEventListener('load', function () { var late = function () { hookUlt(); hookUltCast(); try { hookCdr(); } catch (e) {} }; late(); setTimeout(late, 3000); }); } catch (e) {}

   
  var catching = function () { try { return !!(W.__afk && W.__afk.busy && W.__afk.busy()); } catch (e) { return false; } };
  if (typeof W.petsOutList === 'function') {
    var oOut = W.petsOutList, NONE = [];
    W.petsOutList = function () { if (on2() && catching()) { NONE.length = 0; return NONE; } return oOut.apply(this, arguments); };
    try { (0, eval)('petsOutList = window.petsOutList'); } catch (e) {}
  }

  
  var ultWatch = { last: 0, init: false, pend: 0 };
  var ultPoll = function () {
    if (ultWatch.pend) { if (tk() > ultWatch.pend) ultWatch.pend = 0; else { var t1 = mobsAlive()[0]; if (t1) { ultWatch.pend = 0; combo(t1); } } }   
    if (tk() % 5) return;
    var list = outs(), has = false, i;
    for (i = 0; i < list.length; i++) if (list[i] && !list[i]._downed && hasS(list[i], 's30')) { has = true; break; }
    if (!has) { ultWatch.init = false; return; }
    var p = P(), c = W.LineageClassCombat, L = W.LineageClassCore, u = p && p.classPath && p.classPath.ultimates;
    if (!u || !c || !L || typeof c.cooldown !== 'function') return;
    var id = u[1] || u[2] || u[3], sk = id && L.skills.get(id); if (!sk) return;
    var rem = num(c.cooldown(p, sk));
    if (ultWatch.init && rem > ultWatch.last + 3) { var tg = mobsAlive()[0]; if (tg) combo(tg); else ultWatch.pend = tk() + 30; }
    ultWatch.last = rem; ultWatch.init = true;
  };
  var skillTick = function () {
    try { ultPoll(); } catch (e0) {}
    var p = P(); if (!p || p.dead || catching()) return;
    try { if (W.__afkPetBite && W.__afkPetBite.CFG) W.__afkPetBite.CFG.dur = colHas('c35') ? 60 : 50; } catch (e) {}
    try { ignTick(); } catch (e) {}
    
    try {
      var au = { heal: 0, insp: 0, ward: 0 };
      outs().concat(offeredList()).forEach(function (q) { if (q && !q._downed && AURA_FORM[q.form]) au[AURA_FORM[q.form]] = 1; });
      buff.auraInsp = !!au.insp; buff.auraWard = !!au.ward;
      if (au.heal && tk() % 100 === 0 && wildNow()) healPct(0.03, true);
    } catch (e) {}
    
    if (buff.coverPet) {
      var cp = buff.coverPet, hpNow = num(p.hp);
      if (tk() >= buff.cover || cp._downed || !(cp.hp > 0)) { buff.coverPet = null; buff.cover = 0; }
      else {
        var lostP = num(buff.coverHp) - hpNow;
        if (lostP > 0) { var share = Math.floor(lostP * 0.25), mh = W.petMhpEff(cp); cp.hp = Math.max(1, num(cp.hp) - share); if (cp.hp < mh * 0.1) { buff.coverPet = null; buff.cover = 0; } }
      }
      buff.coverHp = hpNow;
    }
    var list = outs().concat(offeredList()), t = tk(), wild = true;
    try { if (typeof _petInWild === 'function') wild = _petInWild(); } catch (e) {}
    for (var i = 0; i < list.length; i++) {
      var pet = list[i]; if (!pet) continue;
      var offered = isOffered(pet);
      if (offered) { if (wildNow() && t % 10 === 0) supInnate(pet, t); }
      if (pet._p3OutAt == null || pet._p3OutField !== field()) { pet._p3OutAt = t; pet._p3OutField = field(); }
      if (pet._downed) { if (num(pet._p3SelfRez) > 0 && t >= pet._p3SelfRez) { pet._p3SelfRez = 0; try { W._petReviveDone(pet, '\u81ea\u5df1\u5fa9\u6d3b'); } catch (e) {} } continue; }
      if (t % 50 === 0) sync(pet);
      var v = VV(pet); if (!v || !v.skl || !wild) continue;
      
      if (pet._p3HuntMob) { var hm = pet._p3HuntMob; if (hm._dead || !(hm.curHp > 0)) { if (t <= num(pet._p3HuntUntil)) { pet._p3Hunt = 1; if (pet._p3cd) pet._p3cd.s28 = t; } pet._p3HuntMob = null; } else if (t > num(pet._p3HuntUntil)) pet._p3HuntMob = null; }
      var ps = pet._statuses || {};
      if (num(ps.freeze) > 0 || num(ps.stun) > 0 || num(ps.stone) > 0 || num(ps.sleep) > 0 || num(ps.paralyze) > 0 || num(ps.silence) > 0 || num(ps.magicseal) > 0) continue;
      if (t < num(pet._p3Lock)) continue;
      var cd = pet._p3cd || (pet._p3cd = {});
      for (var j = 0; j < v.skl.length; j++) {
        var id = v.skl[j]; if (!id || !SK[id] || id === 's17' || id === 's30' || SK_OFF[id]) continue;
        if (offered && !SUP_SK[id]) continue;
        if (cd[id] == null) cd[id] = t + 20 + Math.floor(Math.random() * 30);
        if (t < cd[id]) continue;
        var ok = false; try { ok = cast(pet, id); } catch (e) { ok = false; }
        if (ok) { cd[id] = t + Math.round(SK[id][1] * 10 * (hasA(pet, 'a26') ? 0.85 : 1) * (colHas('c33') ? 0.95 : 1)); pet._p3Lock = t + 10; if (id !== 's29') pet._p3Last = id; break; }
        cd[id] = t + 10;   
      }
    }
  };
  if (typeof W.tick === 'function') {
    var oT = W.tick;
    W.tick = function () { var r = oT.apply(this, arguments); try { if (on2()) skillTick(); } catch (e) {} return r; };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }


  

  var COL = {
    c1: ['\u4e3b\u4eba\u7d93\u9a57 +5%', 1], c2: ['\u5bf5\u7269\u7d93\u9a57 +15%', 1], c3: ['\u91d1\u5e63\u7372\u5f97 +5%', 1], c4: ['\u6389\u5bf6\u7387 +3%', 1], c5: ['\u8ca0\u91cd\u4e0a\u9650 +10%', 1],
    c6: ['HP \u81ea\u7136\u6062\u5fa9 +20', 1], c7: ['MP \u81ea\u7136\u6062\u5fa9 +10', 1], c8: ['\u85e5\u6c34\u56de\u5fa9\u91cf +10%', 1], c9: ['\u6700\u5927 HP +3%', 1], c10: ['\u6700\u5927 MP +3%', 1],
    c11: ['\u7570\u5e38\u72c0\u614b\u62b5\u6297 +5%', 1], c12: ['\u6688\u7729\u62b5\u6297 +8%', 1], c13: ['\u77f3\u5316\u3001\u51b0\u51cd\u62b5\u6297 +8%', 1], c14: ['\u9b54\u9632 +15', 1], c15: ['AC \u22125', 1],
    c16: ['\u50b7\u5bb3\u6e1b\u514d +5', 1], c17: ['\u8ff4\u907f +5', 1], c18: ['\u53d7\u5230\u982d\u76ee\u7684\u50b7\u5bb3 \u22123%', 1], c19: ['\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 \u22123%', 1], c20: ['\u706b\u6c34\u98a8\u5730\u6297\u6027\u5404 +10', 1],
    c21: ['\u5c0d\u982d\u76ee\u50b7\u5bb3 +3%', 1], c22: ['\u5c0d\u4e16\u754c\u738b\u50b7\u5bb3 +2%', 1], c23: ['\u706b\u5c6c\u6027\u50b7\u5bb3 +4%', 1], c24: ['\u6c34\u5c6c\u6027\u50b7\u5bb3 +4%', 1], c25: ['\u98a8\u5c6c\u6027\u50b7\u5bb3 +4%', 1],
    c26: ['\u5730\u5c6c\u6027\u50b7\u5bb3 +4%', 1], c27: ['\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +3%', 1], c28: ['\u9060\u8ddd\u96e2\u50b7\u5bb3 +3%', 1], c29: ['\u9b54\u6cd5\u50b7\u5bb3 +3%', 1], c30: ['\u547d\u4e2d +5', 1],
    c31: ['\u5bf5\u7269\u50b7\u5bb3 +5%', 1], c32: ['\u5bf5\u7269\u6700\u5927 HP +10%', 1], c33: ['\u5bf5\u7269\u6280\u80fd\u51b7\u537b \u22125%', 1], c34: ['\u653b\u64ca\u9644\u52a0\u6301\u7e8c +1 \u79d2', 1], c35: ['\u6495\u54ac\u6301\u7e8c +1 \u79d2', 1],
    c36: ['\u5bf5\u7269\u5012\u4e0b\u5f8c\u5fa9\u6d3b\u7b49\u5f85 \u22122 \u79d2', 1], c37: ['\u89aa\u5bc6\u5ea6\u6bcf\u5929\u4e0a\u9650 +10', 1], c38: ['\u5bf5\u7269\u559d\u85e5\u6c34\u7684\u56de\u5fa9\u91cf +30%', 1], c39: ['\u53ec\u559a\u7269\u50b7\u5bb3 +5%', 1], c40: ['\u50ad\u5175\u50b7\u5bb3 +3%', 1],
    c41: ['\u6b21\u5143\u88c2\u7e2b\u88e1\u50b7\u5bb3 +3%', 1], c42: ['\u6b21\u5143\u88c2\u7e2b\u88e1\u53d7\u5230\u7684\u50b7\u5bb3 \u22123%', 1], c43: ['\u5922\u57df\u93e1\u88e1\u50b7\u5bb3 +3%', 1], c44: ['\u5922\u57df\u93e1\u88e1\u53d7\u5230\u7684\u50b7\u5bb3 \u22123%', 1], c45: ['\u5c0d\u738b\u7684\u9b54\u6cd5\u5c4f\u969c\u50b7\u5bb3 +5%', 1],
    c46: ['\u5c6c\u6027\u76f8\u524b\u500d\u7387 +5%', 1], c47: ['\u7121\u8996\u76ee\u6a19\u9b54\u9632 5%', 1], c48: ['\u7121\u8996\u76ee\u6a19\u50b7\u5bb3\u6e1b\u514d 5%', 1], c49: ['\u6280\u80fd\u51b7\u537b \u22122%', 1], c50: ['\u5927\u7d55\u50b7\u5bb3 +3%', 1]
  };
  var COL_COST = [30, 60, 120], COL_REROLL = 10;
  var colOf = function (pet) { var v = VV(pet), c = v && v.col; return (c && Array.isArray(c.ab)) ? c : null; };
  var colAgg = { t: -1, has: {}, any: false };
  var colNow = function () {
    var t = tk(); if (colAgg.t === t) return colAgg;
    var o = { t: t, has: {}, any: false };
    if (on2() && !catching()) outs().concat(offeredList()).forEach(function (q) {
      if (!q || q._downed) return; o.any = true;
      var c = colOf(q); if (c) c.ab.forEach(function (id) { if (id) o.has[id] = 1; });
    });
    colAgg = o; return o;
  };
  var colHas = function (id) { return !!colNow().has[id]; };
  var rollCol = function (c, except) {
    var own = {}; c.ab.forEach(function (x) { if (x) own[x] = 1; }); if (except) own[except] = 1;
    return pick(Object.keys(COL).filter(function (k) { return COL[k][1] && !own[k]; }));
  };
  var colUp = function (uid) {
    if (!on2()) return '\u9084\u6c92\u958b\u653e';
    var pet = find(uid); if (!pet) return '\u627e\u4e0d\u5230\u9019\u96bb\u5bf5\u7269';
    var v = v3(pet, true), c = v.col || (v.col = { st: 0, ab: [] }), st = Math.max(0, Math.min(3, Math.floor(num(c.st))));
    if (st >= 3) return '\u9805\u5708\u5df2\u7d93\u662f\u4e09\u968e';
    var cost = COL_COST[st];
    if (A.haveN(ITEM.soul) < cost || !A.take(ITEM.soul, cost)) return '\u5bf5\u7269\u9b42\u6676\u4e0d\u5920\uff08\u9700\u8981 ' + cost + ' \u9846\uff09';
    c.ab[st] = rollCol(c); c.st = st + 1; commit(pet); colAgg.t = -1; try { calcStats(); } catch (e) {}
    say('<span class="text-emerald-300 font-bold">' + pet.form + ' \u7684\u9805\u5708\u5347\u5230 ' + (st + 1) + ' \u968e\uff1a' + COL[c.ab[st]][0] + '\u3002</span>');
    return '';
  };
  var colReroll = function (uid, idx) {
    if (!on2()) return '\u9084\u6c92\u958b\u653e';
    var pet = find(uid); if (!pet) return '\u627e\u4e0d\u5230\u9019\u96bb\u5bf5\u7269';
    var c = pet.v3 && pet.v3.col; idx = Math.floor(num(idx));
    if (!c || !c.ab || !c.ab[idx]) return '\u9019\u4e00\u683c\u9084\u6c92\u958b';
    if (A.haveN(ITEM.soul) < COL_REROLL || !A.take(ITEM.soul, COL_REROLL)) return '\u5bf5\u7269\u9b42\u6676\u4e0d\u5920\uff08\u9700\u8981 ' + COL_REROLL + ' \u9846\uff09';
    var old = c.ab[idx]; c.ab[idx] = rollCol(c, old); commit(pet); colAgg.t = -1; try { calcStats(); } catch (e) {}
    say('<span class="text-emerald-300">' + pet.form + ' \u7684\u9805\u5708\u91cd\u62bd\uff1a' + COL[old][0] + ' \u2192 ' + COL[c.ab[idx]][0] + '\u3002</span>');
    return '';
  };
  
  var oBoost = W.__afkAttrBoost;
  W.__afkAttrBoost = function (p, d) {
    try {
      if (p && p === P() && d && on2()) {
        var h = colNow().has;
        if (h.c15) d.ac = num(d.ac) - 5; if (h.c16) d.dr = num(d.dr) + 5; if (h.c17) d.er = num(d.er) + 5;
        if (h.c20) ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (k) { d[k] = num(d[k]) + 10; });
        if (h.c30) ['meleeHit', 'rangedHit', 'magicHit'].forEach(function (k) { d[k] = num(d[k]) + 5; });
      }
    } catch (e) {}
    if (typeof oBoost === 'function') return oBoost.apply(this, arguments);
  };
  
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = P(), d = p && p.d;
        if (d && on2()) {
          var h = colNow().has;
          if (h.c5 && d.weightCapacity) d.weightCapacity = Math.floor(d.weightCapacity * 1.1);
          if (h.c6) d.hpR = num(d.hpR) + 20; if (h.c7) d.mpR = num(d.mpR) + 10; if (h.c14) d.mr = num(d.mr) + 15;
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }
  if (typeof W.__afkMaxAdd === 'function' && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) {
    try { if (p && p === P() && on2()) { var h = colNow().has; if (h.c9) p.mhp = Math.floor(num(p.mhp) * 1.03); if (h.c10) p.mmp = Math.floor(num(p.mmp) * 1.03); } } catch (e) {}
  });
  var oPExp = W.__afkTtmiExpMult;
  W.__afkTtmiExpMult = function (p) {
    var k = 1; try { if (typeof oPExp === 'function') k = num(oPExp.apply(this, arguments)) || 1; } catch (e) {}
    try { if (on2() && p && p === P()) { var c = colNow(); if (c.any) k *= 1.15; if (c.has.c1) k *= 1.05; } } catch (e) {}
    return k;
  };
  var oPetExp2 = W.__afkTtmiPetExpMult;
  W.__afkTtmiPetExpMult = function (pet) {
    var k = 1; try { if (typeof oPetExp2 === 'function') k = num(oPetExp2.apply(this, arguments)) || 1; } catch (e) {}
    try { if (on2()) { k *= 1.3; if (colHas('c2')) k *= 1.15; } } catch (e) {}
    return k;
  };
  var dimOn = function () { try { return !!(typeof W.__afkDimRiftOn === 'function' && W.__afkDimRiftOn()); } catch (e) { return false; } };
  var dreamOn = function () { var p = P(); return !!(p && p.sherineDream); };
  var colDealt = function (target, opt) {
    if (opt && opt.__p3gk) return 1;
    var h = colNow().has, k = 1, pet = ctx.length ? ctx[ctx.length - 1] : null, kind = opt && opt.kind;
    if (target) { if (h.c21 && target.boss) k *= 1.03; if (h.c22 && (target.afkWorldBoss || target.afkWbRaid)) k *= 1.02; }
    if (pet) { if (h.c31) k *= 1.05; }
    else if (sumCtx > 0) { if (h.c39) k *= 1.05; }
    else if (opt && opt.__actor && opt.__actor !== P()) { if (h.c40) k *= 1.03; }
    else { if (h.c27 && kind === 'melee') k *= 1.03; if (h.c28 && kind === 'ranged') k *= 1.03; if (h.c29 && kind === 'magic') k *= 1.03; }
    if (h.c41 && dimOn()) k *= 1.03; if (h.c43 && dreamOn()) k *= 1.03;
    if (h.c45 && target && num(target._rrShield) > 0) k *= 1.05;
    return k;
  };
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob, kind) {
    if (!on2() || !ent || ent !== P()) return 1;
    var h = colNow().has, k = 1;
    if (h.c18 && mob && mob.boss) k *= 0.97; if (h.c19 && kind === 'magic') k *= 0.97;
    if (h.c42 && dimOn()) k *= 0.97; if (h.c44 && dreamOn()) k *= 0.97;
    return k;
  });
  
  var sumCtx = 0, petPot = 0;
  ['summonV2AttackOnce', 'spiritAttackOnce', 'summonAttack'].forEach(function (n) {
    if (typeof W[n] !== 'function') return; var o = W[n];
    W[n] = function () { sumCtx++; try { return o.apply(this, arguments); } finally { sumCtx--; } };
    try { (0, eval)(n + ' = window.' + n); } catch (e) {}
  });
  
  
  
  if (typeof W.playerStatusResisted === 'function') {
    var oRes = W.playerStatusResisted, resStat = {};
    W.playerStatusResisted = function (kind) {
      var r = oRes.apply(this, arguments);
      try {
        var st = resStat[kind] || (resStat[kind] = { n: 0, s: 0 }); st.n++; if (r) st.s++;
        if (st.n > 4000) { st.n /= 2; st.s /= 2; }
        if (!r && on2()) {
          var h = colNow().has, add = (h.c11 ? 5 : 0) + (h.c12 && kind === 'stun' ? 8 : 0) + (h.c13 && (kind === 'freeze' || kind === 'stone') ? 8 : 0);
          if (add > 0) { var base = (st.s + 1) / (st.n + 4); if (Math.random() < Math.min(1, (add / 100) / Math.max(0.05, 1 - base))) return true; }
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('playerStatusResisted = window.playerStatusResisted'); } catch (e) {}
  }
  if (typeof W.petTryPotion === 'function') {
    var oPot = W.petTryPotion;
    W.petTryPotion = function () { petPot++; try { return oPot.apply(this, arguments); } finally { petPot--; } };
    try { (0, eval)('petTryPotion = window.petTryPotion'); } catch (e) {}
  }
  if (typeof W.potionHealBase === 'function') {
    var oHeal = W.potionHealBase;
    W.potionHealBase = function () {
      var v = oHeal.apply(this, arguments);
      try { if (v > 0 && on2()) { var h = colNow().has; if (petPot > 0) { if (h.c38) v = Math.floor(v * 1.3); } else if (h.c8) v = Math.floor(v * 1.1); } } catch (e) {}
      return v;
    };
    try { (0, eval)('potionHealBase = window.potionHealBase'); } catch (e) {}
  }
  if (typeof W.dollFieldVal === 'function') {   
    var oDoll = W.dollFieldVal;
    W.dollFieldVal = function (field) { var v = oDoll.apply(this, arguments); try { if (field === 'goldBonus' && on2() && colHas('c3')) v = (Number(v) || 0) + 5; } catch (e) {} return v; };
    try { (0, eval)('dollFieldVal = window.dollFieldVal'); } catch (e) {}
  }
  
  var rawColHas = function (id) {
    try {
      var list = (typeof oOut === 'function') ? oOut.call(W) : [];
      for (var i = 0; i < list.length; i++) { var c = list[i] && list[i].v3 && list[i].v3.col; if (c && Array.isArray(c.ab) && c.ab.indexOf(id) >= 0) return true; }
    } catch (e) {}
    return false;
  };
  var oDropM = W.__afkDropRateMult;
  W.__afkDropRateMult = function () { var k = 1; try { if (typeof oDropM === 'function') k = Number(oDropM.apply(this, arguments)) || 1; } catch (e) {} try { if (on2() && (colHas('c4') || (catching() && rawColHas('c4')))) k *= 1.03; } catch (e) {} return k; };
  
  if (typeof W.elementCounterMult === 'function') {
    var oEle = W.elementCounterMult, ELE_C = { fire: 'c23', water: 'c24', wind: 'c25', earth: 'c26' };
    W.elementCounterMult = function (atkEle, defEle) {
      var v = oEle.apply(this, arguments);
      try {
        if (on2() && ELE_C[atkEle]) {
          var p = P(), we = p && p.d && p.d.wearerEle;
          if (!(we && defEle === we)) { var h = colNow().has; if (h.c46 && v > 1) v += 0.05; if (h[ELE_C[atkEle]]) v *= 1.04; }
        }
      } catch (e) {}
      return v;
    };
    try { (0, eval)('elementCounterMult = window.elementCounterMult'); } catch (e) {}
  }
  
  var ignTick = function () {
    var h = colNow().has, ms = (typeof mapState !== 'undefined' && mapState.mobs) || [];
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i]; if (!m || m._dead || !(m.curHp > 0)) continue;
      var g = m._p3Ign; if (!g && !h.c47 && !h.c48) continue;
      if (!g) g = m._p3Ign = { mr0: Math.max(0, num(m.mr)), dr0: Math.max(0, num(m.dr)), mr: 0, dr: 0 };
      var wm = h.c47 ? Math.round(g.mr0 * 0.05) : 0, wd = h.c48 ? Math.round(g.dr0 * 0.05) : 0;
      if (wm !== g.mr) { m.mr = num(m.mr) - (wm - g.mr); g.mr = wm; }
      if (wd !== g.dr) { m.dr = num(m.dr) - (wd - g.dr); g.dr = wd; }
    }
  };
  
  var hookCdr = function () {
    var cur = W.__afkCdrMult; if (typeof cur !== 'function' || cur.__afkPet3) return;
    var f = function (p, s) {
      var m = cur.apply(this, arguments);
      try { if (on2() && p === P() && !(s && s.type === '\u5927\u7d55') && colHas('c49')) m = Math.max(0.001, m * 0.98); } catch (e) {}
      return m;
    };
    f.__afkPet3 = 1; W.__afkCdrMult = f;
  };
  var colRow = function (pet, otherOut) {
    var v = pet.v3 || {}, c = v.col || { st: 0, ab: [] }, st = Math.max(0, Math.min(3, Math.floor(num(c.st)))), u = "'" + pet.uid + "'", souls = A.haveN(ITEM.soul);
    var ab = (c.ab || []).map(function (x, k) { return (x && COL[x]) ? COL[x][0] + ((!otherOut && souls >= COL_REROLL) ? btn('\u63db', "'colReroll'," + u + ',' + k, '#6ee7b7', '\u7528 ' + COL_REROLL + ' \u9846\u5bf5\u7269\u9b42\u6676\u91cd\u62bd') : '') : ''; }).filter(Boolean);
    var h = '<br><span class="text-xs text-emerald-300" title="\u56fa\u5b9a\uff1a\u5bf5\u7269\u7d93\u9a57 +30%\u3001\u4e3b\u4eba\u7d93\u9a57 +15%\uff1b\u653b\u64ca\u9644\u52a0\u5c64\u6578\u4e0a\u9650 +1\uff1b\u9811\u5f37\u62b5\u6297 +2%">\u9805\u5708 ' + st + ' \u968e' + (ab.length ? '\uff1a' + ab.join('\u3001') : '') + '</span>';
    if (!otherOut && st < 3) h += btn('\u9805\u5708\u5347\u968e\uff08\u9b42\u6676 ' + COL_COST[st] + '\uff09', "'colUp'," + u, '#6ee7b7', '\u591a\u4e00\u500b\u96a8\u6a5f\u80fd\u529b');
    return h;
  };

  

  var BR_GLOW = { spec: '#c084fc', phys: '#f87171', mag: '#60a5fa', sup: '#4ade80', tank: '#fbbf24' };
  var lookOf = function (pet) {
    var v = VV(pet); if (!v) return { k: '', tf: '', fl: '' };
    var art = (pet.formGfx && /\uff20/.test(pet.formGfx)) ? 1 : 0;   
    var st = A.starOf(pet), br = art ? '' : brOf(pet), reb = (!art && v.reb) ? 1 : 0, k = st + '|' + br + '|' + reb + '|' + art;
    var fl = [];
    if (reb) fl.push('hue-rotate(35deg) saturate(1.35) brightness(1.12)');
    if (br) fl.push('drop-shadow(0 0 ' + (reb ? 5 : 3) + 'px ' + BR_GLOW[br] + ')'); else if (reb) fl.push('drop-shadow(0 0 4px #e9d5ff)');
    return { k: k, tf: st > 0 ? 'scale(' + (1 + 0.03 * st).toFixed(2) + ')' : '', fl: fl.join(' ') };
  };
  if (typeof W._petSpriteEl === 'function') {
    var oSpr = W._petSpriteEl;
    W._petSpriteEl = function (layer, pet) {
      var el = oSpr.apply(this, arguments);
      try {
        var L = on2() ? lookOf(pet) : { k: '', tf: '', fl: '' };
        if (el && el.__p3look !== L.k) {
          el.__p3look = L.k;
          var im = el.querySelector('.pet-body');
          if (im) { im.style.transformOrigin = '50% 100%'; im.style.transform = L.tf; im.style.filter = L.fl; }
        }
      } catch (e) {}
      return el;
    };
    try { (0, eval)('_petSpriteEl = window._petSpriteEl'); } catch (e) {}
  }

   
  var find = function (uid) {
    var pet = (typeof _petFindFresh === 'function') ? _petFindFresh(uid) : null; if (!pet) return null;
    try { if (typeof _petRejectForeignMutation === 'function' && _petRejectForeignMutation(pet)) return null; } catch (e) {}
    return pet;
  };
  var commit = function (pet) { touch(pet); cacheBust(); try { if (typeof petRosterSave === 'function') petRosterSave(); saveGame(); } catch (e) {} };
  var FRUITS = ['item_evo_fruit', 'item_victory_fruit'];
  var awaken = function (uid) {
    if (!on2()) return '\u9084\u6c92\u958b\u653e';
    var pet = find(uid); if (!pet) return '\u627e\u4e0d\u5230\u9019\u96bb\u5bf5\u7269';
    if (!canAwaken(pet)) return '\u9019\u96bb\u5bf5\u7269\u4e0d\u9700\u8981\u89ba\u9192';
    if (num(pet.lv) < 30) return '\u5bf5\u7269\u7b49\u7d1a 30 \u4ee5\u4e0a\u624d\u80fd\u89ba\u9192';
    var f = FRUITS.filter(function (id) { return A.haveN(id) > 0; })[0];
    if (!f || !A.take(f, 1)) return '\u9700\u8981\u9032\u5316\u679c\u5be6\u6216\u52dd\u5229\u679c\u5be6';
    v3(pet, true).awake = 1; sync(pet); commit(pet);
    say('<span class="text-amber-300 font-bold">' + pet.form + ' \u89ba\u9192\u4e86\uff0c\u5f97\u5230\u4e00\u500b\u80fd\u529b\u548c\u4e00\u500b\u6280\u80fd\u3002</span>');
    return '';
  };
  var branch = function (uid, br) {
    if (!on2()) return '\u9084\u6c92\u958b\u653e';
    var pet = find(uid); if (!pet) return '\u627e\u4e0d\u5230\u9019\u96bb\u5bf5\u7269';
    if (!BR[br]) return '\u6c92\u6709\u9019\u7a2e\u5206\u652f';
    if (brOf(pet)) return '\u5df2\u7d93\u9078\u904e\u5206\u652f';
    if (!evolved(pet)) return '\u8981\u5148\u9032\u5316\uff08\u6c92\u6709\u9032\u5316\u578b\u7684\u8981\u5148\u89ba\u9192\uff09';
    if (num(pet.lv) < 60) return '\u5bf5\u7269\u7b49\u7d1a 60 \u4ee5\u4e0a\u624d\u80fd\u9078\u5206\u652f';
    if (!A.take(ITEM.branch, 1)) return '\u9700\u8981\u5206\u652f\u4e4b\u8b49';
    v3(pet, true).br = br; sync(pet); commit(pet);
    say('<span class="text-amber-300 font-bold">' + pet.form + ' \u8d70\u4e0a\u300c' + BR[br] + '\u300d\u5206\u652f\uff1a' + BR_DESC[br] + '\u3002</span>');
    return '';
  };
  var REBRANCH = 100000;
  var blood = function () { try { return W.__afkBloodAcct ? num(W.__afkBloodAcct.get()) : 0; } catch (e) { return 0; } };
  var rebranch = function (uid, br) {
    if (!on2()) return '\u9084\u6c92\u958b\u653e';
    var pet = find(uid); if (!pet) return '\u627e\u4e0d\u5230\u9019\u96bb\u5bf5\u7269';
    if (!BR[br]) return '\u6c92\u6709\u9019\u7a2e\u5206\u652f';
    var cur = brOf(pet); if (!cur) return '\u9084\u6c92\u9078\u904e\u5206\u652f'; if (cur === br) return '\u5df2\u7d93\u662f\u9019\u500b\u5206\u652f';
    if (blood() < REBRANCH || !W.__afkBloodAcct) return '\u8840\u9f8d\u947d\u4e0d\u5920\uff08\u9700\u8981 ' + REBRANCH.toLocaleString() + ' \u9846\uff09';
    W.__afkBloodAcct.adjust(-REBRANCH);
    var v = v3(pet, true); v.br = br; if (br !== 'sup' && v.offer && !(A.info(pet) && A.info(pet).type === 'sup')) delete v.offer;
    commit(pet);
    say('<span class="text-amber-300 font-bold">' + pet.form + ' \u6539\u8d70\u300c' + BR[br] + '\u300d\u5206\u652f\uff08\u82b1\u8cbb\u8840\u9f8d\u947d ' + REBRANCH.toLocaleString() + '\uff09\u3002</span>');
    return '';
  };
  var rebirth = function (uid) {
    if (!on2()) return '\u9084\u6c92\u958b\u653e';
    var pet = find(uid); if (!pet) return '\u627e\u4e0d\u5230\u9019\u96bb\u5bf5\u7269';
    if (pet.v3 && pet.v3.reb) return '\u5df2\u7d93\u8f49\u751f\u904e';
    if (!evolved(pet)) return '\u8981\u5148\u9032\u5316\uff08\u6c92\u6709\u9032\u5316\u578b\u7684\u8981\u5148\u89ba\u9192\uff09';
    if (num(pet.lv) < 100) return '\u5bf5\u7269\u7b49\u7d1a 100 \u624d\u80fd\u8f49\u751f';
    if (!A.take(ITEM.rebirth, 1)) return '\u9700\u8981\u8f49\u751f\u7b26\u77f3';
    pet.lv = 1; pet.exp = 0;
    pet.mhp = Math.max(1, Math.floor(num(pet.mhp) * 0.5)); pet.mmp = Math.max(0, Math.floor(num(pet.mmp) * 0.5));
    pet.hp = pet.mhp; pet.mp = pet.mmp;
    v3(pet, true).reb = 1; sync(pet); commit(pet);
    say('<span class="text-violet-300 font-bold">' + pet.form + ' \u8f49\u751f\u4e86\uff1a\u7b49\u7d1a\u56de\u5230 1\uff0c\u591a\u4e00\u500b\u80fd\u529b\u548c\u4e00\u500b\u6280\u80fd\u3002</span>');
    return '';
  };
  var reroll = function (uid, kind, idx) {
    if (!on2()) return '\u9084\u6c92\u958b\u653e';
    var pet = find(uid); if (!pet) return '\u627e\u4e0d\u5230\u9019\u96bb\u5bf5\u7269';
    var v = pet.v3, arr = v && (kind === 'a' ? v.abil : v.skl); idx = Math.floor(num(idx));
    if (!arr || !arr[idx]) return '\u9019\u4e00\u683c\u9084\u6c92\u958b';
    if (!A.take(ITEM.rebirth, 1)) return '\u9700\u8981\u8f49\u751f\u7b26\u77f3';
    var old = arr[idx]; arr[idx] = kind === 'a' ? rollAbil(v, old) : rollSkill(v, old);
    if (pet._p3cd) pet._p3cd = {};
    commit(pet);
    say('<span class="text-violet-300">' + pet.form + ' \u91cd\u62bd\uff1a' + nameOf(kind, old) + ' \u2192 ' + nameOf(kind, arr[idx]) + '\u3002</span>');
    return '';
  };
  var nameOf = function (kind, x) {
    if (!x) return '';
    if (kind === 'a') { var id = aid(x), e = String(x).split(':')[1]; return id === 'a11' ? '\u666e\u653b\u8ffd\u52a0 20% ' + (ELE_N[e] || '') + '\u5c6c\u6027\u50b7\u5bb3' : id === 'a23' ? '\u9b45\u529b\u9700\u6c42 \u2212' + (Number(e) > 0 ? Number(e) : 15) + '\uff08\u51fa\u6230\u5bf5\u7269\u5408\u8a08 60 \u53ef\u591a\u5e36\u4e00\u96bb\uff09' : (ABIL[id] || id); }
    return SK[x] ? SK[x][0] : x;
  };
  var act = function (fn, a, b, c) {
    var w = ''; try { w = ({ awaken: awaken, branch: branch, rebirth: rebirth, reroll: reroll, rebranch: rebranch, offer: offer, colUp: colUp, colReroll: colReroll })[fn](a, b, c); } catch (e) { w = '\u6c92\u6709\u6210\u529f'; }
    if (w) say('<span class="text-red-400">' + w + '\u3002</span>');
    try { var dv = document.getElementById('interaction-content'); if (dv && typeof renderPetStorageNPC === 'function') renderPetStorageNPC(dv); } catch (e) {}
  };
  var btn = function (label, call, color, title) { return ' <span role="button" tabindex="0" onclick="window.__afkPet3b.act(' + call + ')" class="afkp3-btn" style="border-color:' + color + ';color:' + color + '"' + (title ? ' title="' + title + '"' : '') + '>' + label + '</span>'; };
  H.rowExtra = function (pet, otherOut) {
    sync(pet);
    var v = pet.v3 || {}, h = '', u = "'" + pet.uid + "'", lv = num(pet.lv), stones = A.haveN(ITEM.rebirth), i;
    var br = BR[v.br] ? v.br : '';
    if (br) h += '<span class="text-xs" style="color:#fbbf24">\u3000' + BR[br] + '\u5206\u652f' + (v.offer ? '\u30fb\u5df2\u737b\u5165' : '') + '</span>';
    if (AURA_FORM[pet.form]) h += '<br><span class="text-xs" style="color:#86efac">' + AURA_N[AURA_FORM[pet.form]] + '</span>';
    var ab = (v.abil || []).map(function (x, k) { return x ? nameOf('a', x) + ((!otherOut && stones > 0) ? btn('\u63db', "'reroll'," + u + ",'a'," + k, '#a78bfa', '\u7528 1 \u9846\u8f49\u751f\u7b26\u77f3\u91cd\u62bd') : '') : ''; }).filter(Boolean);
    var sk = (v.skl || []).map(function (x, k) { return x ? '<span title="' + (SK[x] ? SK[x][2] + (SK[x][1] ? '\uff08\u51b7\u537b ' + SK[x][1] + ' \u79d2\uff09' : '') : '') + '">' + nameOf('s', x) + '</span>' + ((!otherOut && stones > 0) ? btn('\u63db', "'reroll'," + u + ",'s'," + k, '#a78bfa', '\u7528 1 \u9846\u8f49\u751f\u7b26\u77f3\u91cd\u62bd') : '') : ''; }).filter(Boolean);
    if (ab.length) h += '<br><span class="text-xs text-sky-300">\u80fd\u529b\uff1a' + ab.join('\u3001') + '</span>';
    if (sk.length) h += '<br><span class="text-xs text-pink-300">\u6280\u80fd\uff1a' + sk.join('\u3001') + '</span>';
    if (otherOut) return h + colRow(pet, true);
    var b = '';
    if (canAwaken(pet) && lv >= 30) b += btn('\u89ba\u9192', "'awaken'," + u, '#fbbf24', '\u7528 1 \u9846\u9032\u5316\u679c\u5be6\u6216\u52dd\u5229\u679c\u5be6\uff0c\u5f97\u5230\u4e00\u500b\u80fd\u529b\u548c\u4e00\u500b\u6280\u80fd');
    if (!br && evolved(pet) && lv >= 60 && A.haveN(ITEM.branch) > 0) for (i in BR) b += btn(BR[i], "'branch'," + u + ",'" + i + "'", '#fbbf24', '\u5206\u652f\uff1a' + BR_DESC[i]);
    if (!v.reb && evolved(pet) && lv >= 100 && stones > 0) b += btn('\u8f49\u751f', "'rebirth'," + u, '#c4b5fd', '\u7b49\u7d1a\u56de\u5230 1\uff0c\u591a\u4e00\u500b\u80fd\u529b\u548c\u4e00\u500b\u6280\u80fd');
    if (br && blood() >= REBRANCH) for (i in BR) if (i !== br) b += btn('\u6539' + BR[i], "'rebranch'," + u + ",'" + i + "'", '#f87171', '\u91cd\u9078\u5206\u652f\uff1a\u8840\u9f8d\u947d ' + REBRANCH.toLocaleString() + ' \u9846\u3002' + BR_DESC[i]);
    if (v.offer) b += btn('\u53d6\u56de', "'offer'," + u, '#fbbf24', '\u5f9e\u53ec\u559a\u5100\u5f0f\u53d6\u56de');
    else if (canOffer(pet) && clothOn() && !pet.outOwner) b += btn('\u737b\u5165\u9b54\u8853\u5e03', "'offer'," + u, '#fbbf24', '\u4e0d\u4e0a\u5834\u3001\u4e0d\u4f54\u51fa\u6230\u683c\uff0c\u6cbb\u7642\u8207\u8f14\u52a9\u7167\u5e38\u751f\u6548\uff08\u6700\u591a ' + OFFER_MAX + ' \u96bb\uff09');
    if (b) h += '<br>' + b;
    h += colRow(pet, otherOut);
    return h;
  };

  W.__afkPet3b = { ABIL: ABIL, SK: SK, BR: BR, BR_DESC: BR_DESC, COL_COST: COL_COST, GIFT: GIFT, hasA: hasA, hasS: hasS, sync: sync, cast: cast, act: act, awaken: awaken, branch: branch, rebirth: rebirth, reroll: reroll, rebranch: rebranch, offer: offer, offeredList: offeredList, combo: combo, healPct: healPct, chaCutSum: chaCutSum, AURA_FORM: AURA_FORM, COL: COL, colUp: colUp, colReroll: colReroll, colNow: colNow, nameOf: nameOf, buff: buff, giftMerge: giftMerge, skillTick: skillTick };
})();

}catch(e){try{console.error("[pack] afk-pet3b.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(function(){var F={"\u5730\u88c2\u9f8d\uff20\u7279\u6b8a":[92,88],"\u5730\u88c2\u9f8d\uff20\u7269\u7406":[92,88],"\u5730\u88c2\u9f8d\uff20\u9b54\u6cd5":[92,88],"\u5730\u88c2\u9f8d\uff20\u88dc\u52a9":[92,88],"\u5730\u88c2\u9f8d\uff20\u5766\u578b":[92,88],"\u5730\u88c2\u9f8d\uff20\u8f49\u751f":[92,88],"\u6c34\u6df5\u9f8d\uff20\u7279\u6b8a":[92,88],"\u6c34\u6df5\u9f8d\uff20\u7269\u7406":[92,88],"\u6c34\u6df5\u9f8d\uff20\u9b54\u6cd5":[92,88],"\u6c34\u6df5\u9f8d\uff20\u88dc\u52a9":[92,88],"\u6c34\u6df5\u9f8d\uff20\u5766\u578b":[92,88],"\u6c34\u6df5\u9f8d\uff20\u8f49\u751f":[92,88],"\u98a8\u562f\u9f8d\uff20\u7279\u6b8a":[92,88],"\u98a8\u562f\u9f8d\uff20\u7269\u7406":[92,88],"\u98a8\u562f\u9f8d\uff20\u9b54\u6cd5":[92,88],"\u98a8\u562f\u9f8d\uff20\u88dc\u52a9":[92,88],"\u98a8\u562f\u9f8d\uff20\u5766\u578b":[92,88],"\u98a8\u562f\u9f8d\uff20\u8f49\u751f":[92,88],"\u708e\u7344\u9f8d\uff20\u7279\u6b8a":[92,88],"\u708e\u7344\u9f8d\uff20\u7269\u7406":[92,88],"\u708e\u7344\u9f8d\uff20\u9b54\u6cd5":[92,88],"\u708e\u7344\u9f8d\uff20\u88dc\u52a9":[92,88],"\u708e\u7344\u9f8d\uff20\u5766\u578b":[92,88],"\u708e\u7344\u9f8d\uff20\u8f49\u751f":[92,88],"\u5de8\u87fb\u885b\u58eb\uff20\u7279\u6b8a":[109,98],"\u5de8\u87fb\u885b\u58eb\uff20\u7269\u7406":[109,98],"\u5de8\u87fb\u885b\u58eb\uff20\u9b54\u6cd5":[109,98],"\u5de8\u87fb\u885b\u58eb\uff20\u88dc\u52a9":[109,98],"\u5de8\u87fb\u885b\u58eb\uff20\u5766\u578b":[109,98],"\u5de8\u87fb\u885b\u58eb\uff20\u8f49\u751f":[109,98],"\u51a5\u5e9c\u8c93\uff20\u7279\u6b8a":[92,82],"\u51a5\u5e9c\u8c93\uff20\u7269\u7406":[92,82],"\u51a5\u5e9c\u8c93\uff20\u9b54\u6cd5":[92,82],"\u51a5\u5e9c\u8c93\uff20\u88dc\u52a9":[92,82],"\u51a5\u5e9c\u8c93\uff20\u5766\u578b":[92,82],"\u51a5\u5e9c\u8c93\uff20\u8f49\u751f":[92,82],"\u7384\u7532\u6d77\u9f9c\uff20\u7279\u6b8a":[109,98],"\u7384\u7532\u6d77\u9f9c\uff20\u7269\u7406":[109,98],"\u7384\u7532\u6d77\u9f9c\uff20\u9b54\u6cd5":[109,98],"\u7384\u7532\u6d77\u9f9c\uff20\u88dc\u52a9":[109,98],"\u7384\u7532\u6d77\u9f9c\uff20\u5766\u578b":[109,98],"\u7384\u7532\u6d77\u9f9c\uff20\u8f49\u751f":[109,98],"\u8a60\u5531\u5996\u7cbe\uff20\u7279\u6b8a":[96,108],"\u8a60\u5531\u5996\u7cbe\uff20\u7269\u7406":[96,108],"\u8a60\u5531\u5996\u7cbe\uff20\u9b54\u6cd5":[96,108],"\u8a60\u5531\u5996\u7cbe\uff20\u88dc\u52a9":[96,108],"\u8a60\u5531\u5996\u7cbe\uff20\u5766\u578b":[96,108],"\u8a60\u5531\u5996\u7cbe\uff20\u8f49\u751f":[96,108],"\u6642\u7802\u9f20\uff20\u7279\u6b8a":[77,68],"\u6642\u7802\u9f20\uff20\u7269\u7406":[77,68],"\u6642\u7802\u9f20\uff20\u9b54\u6cd5":[77,68],"\u6642\u7802\u9f20\uff20\u88dc\u52a9":[77,68],"\u6642\u7802\u9f20\uff20\u5766\u578b":[77,68],"\u6642\u7802\u9f20\uff20\u8f49\u751f":[77,68],"\u6b21\u5143\u72d0\uff20\u7279\u6b8a":[92,82],"\u6b21\u5143\u72d0\uff20\u7269\u7406":[92,82],"\u6b21\u5143\u72d0\uff20\u9b54\u6cd5":[92,82],"\u6b21\u5143\u72d0\uff20\u88dc\u52a9":[92,82],"\u6b21\u5143\u72d0\uff20\u5766\u578b":[92,82],"\u6b21\u5143\u72d0\uff20\u8f49\u751f":[92,82],"\u5de8\u4eba\u5c11\u5e74\uff20\u7279\u6b8a":[96,108],"\u5de8\u4eba\u5c11\u5e74\uff20\u7269\u7406":[96,108],"\u5de8\u4eba\u5c11\u5e74\uff20\u9b54\u6cd5":[96,108],"\u5de8\u4eba\u5c11\u5e74\uff20\u88dc\u52a9":[96,108],"\u5de8\u4eba\u5c11\u5e74\uff20\u5766\u578b":[96,108],"\u5de8\u4eba\u5c11\u5e74\uff20\u8f49\u751f":[96,108],"\u84bc\u7a79\u4e4b\u9df9\uff20\u7279\u6b8a":[95,100],"\u84bc\u7a79\u4e4b\u9df9\uff20\u7269\u7406":[95,100],"\u84bc\u7a79\u4e4b\u9df9\uff20\u9b54\u6cd5":[95,100],"\u84bc\u7a79\u4e4b\u9df9\uff20\u88dc\u52a9":[95,100],"\u84bc\u7a79\u4e4b\u9df9\uff20\u5766\u578b":[95,100],"\u84bc\u7a79\u4e4b\u9df9\uff20\u8f49\u751f":[95,100],"\u738b\u8005\u53f2\u840a\u59c6\uff20\u7279\u6b8a":[78,77],"\u738b\u8005\u53f2\u840a\u59c6\uff20\u7269\u7406":[78,77],"\u738b\u8005\u53f2\u840a\u59c6\uff20\u9b54\u6cd5":[78,77],"\u738b\u8005\u53f2\u840a\u59c6\uff20\u88dc\u52a9":[78,77],"\u738b\u8005\u53f2\u840a\u59c6\uff20\u5766\u578b":[78,77],"\u738b\u8005\u53f2\u840a\u59c6\uff20\u8f49\u751f":[78,77],"\u6bd2\u6cbc\u87fe\u870d\uff20\u7279\u6b8a":[76,70],"\u6bd2\u6cbc\u87fe\u870d\uff20\u7269\u7406":[76,70],"\u6bd2\u6cbc\u87fe\u870d\uff20\u9b54\u6cd5":[76,70],"\u6bd2\u6cbc\u87fe\u870d\uff20\u88dc\u52a9":[76,70],"\u6bd2\u6cbc\u87fe\u870d\uff20\u5766\u578b":[76,70],"\u6bd2\u6cbc\u87fe\u870d\uff20\u8f49\u751f":[76,70],"\u5f71\u8c79\uff20\u7279\u6b8a":[92,82],"\u5f71\u8c79\uff20\u7269\u7406":[92,82],"\u5f71\u8c79\uff20\u9b54\u6cd5":[92,82],"\u5f71\u8c79\uff20\u88dc\u52a9":[92,82],"\u5f71\u8c79\uff20\u5766\u578b":[92,82],"\u5f71\u8c79\uff20\u8f49\u751f":[92,82],"\u683c\u5229\u82ac\uff20\u7279\u6b8a":[98,96],"\u683c\u5229\u82ac\uff20\u7269\u7406":[98,96],"\u683c\u5229\u82ac\uff20\u9b54\u6cd5":[98,96],"\u683c\u5229\u82ac\uff20\u88dc\u52a9":[98,96],"\u683c\u5229\u82ac\uff20\u5766\u578b":[98,96],"\u683c\u5229\u82ac\uff20\u8f49\u751f":[98,96],"\u98a8\u66b4\u54c8\u7dad\uff20\u7279\u6b8a":[98,96],"\u98a8\u66b4\u54c8\u7dad\uff20\u7269\u7406":[98,96],"\u98a8\u66b4\u54c8\u7dad\uff20\u9b54\u6cd5":[98,96],"\u98a8\u66b4\u54c8\u7dad\uff20\u88dc\u52a9":[98,96],"\u98a8\u66b4\u54c8\u7dad\uff20\u5766\u578b":[98,96],"\u98a8\u66b4\u54c8\u7dad\uff20\u8f49\u751f":[98,96],"\u96ea\u539f\u5de8\u602a\uff20\u7279\u6b8a":[96,108],"\u96ea\u539f\u5de8\u602a\uff20\u7269\u7406":[96,108],"\u96ea\u539f\u5de8\u602a\uff20\u9b54\u6cd5":[96,108],"\u96ea\u539f\u5de8\u602a\uff20\u88dc\u52a9":[96,108],"\u96ea\u539f\u5de8\u602a\uff20\u5766\u578b":[96,108],"\u96ea\u539f\u5de8\u602a\uff20\u8f49\u751f":[96,108],"\u6b50\u5409\u52c7\u58eb\uff20\u7279\u6b8a":[96,108],"\u6b50\u5409\u52c7\u58eb\uff20\u7269\u7406":[96,108],"\u6b50\u5409\u52c7\u58eb\uff20\u9b54\u6cd5":[96,108],"\u6b50\u5409\u52c7\u58eb\uff20\u88dc\u52a9":[96,108],"\u6b50\u5409\u52c7\u58eb\uff20\u5766\u578b":[96,108],"\u6b50\u5409\u52c7\u58eb\uff20\u8f49\u751f":[96,108],"\u8725\u8734\u4eba\u6230\u58eb\uff20\u7279\u6b8a":[96,108],"\u8725\u8734\u4eba\u6230\u58eb\uff20\u7269\u7406":[96,108],"\u8725\u8734\u4eba\u6230\u58eb\uff20\u9b54\u6cd5":[96,108],"\u8725\u8734\u4eba\u6230\u58eb\uff20\u88dc\u52a9":[96,108],"\u8725\u8734\u4eba\u6230\u58eb\uff20\u5766\u578b":[96,108],"\u8725\u8734\u4eba\u6230\u58eb\uff20\u8f49\u751f":[96,108],"\u5287\u6bd2\u86db\u540e\uff20\u7279\u6b8a":[109,98],"\u5287\u6bd2\u86db\u540e\uff20\u7269\u7406":[109,98],"\u5287\u6bd2\u86db\u540e\uff20\u9b54\u6cd5":[109,98],"\u5287\u6bd2\u86db\u540e\uff20\u88dc\u52a9":[109,98],"\u5287\u6bd2\u86db\u540e\uff20\u5766\u578b":[109,98],"\u5287\u6bd2\u86db\u540e\uff20\u8f49\u751f":[109,98],"\u7368\u89d2\u7378\uff20\u7279\u6b8a":[92,82],"\u7368\u89d2\u7378\uff20\u7269\u7406":[92,82],"\u7368\u89d2\u7378\uff20\u9b54\u6cd5":[92,82],"\u7368\u89d2\u7378\uff20\u88dc\u52a9":[92,82],"\u7368\u89d2\u7378\uff20\u5766\u578b":[92,82],"\u7368\u89d2\u7378\uff20\u8f49\u751f":[92,82],"\u5df4\u98a8\u7279\u4e4b\u5b50\uff20\u7279\u6b8a":[96,108],"\u5df4\u98a8\u7279\u4e4b\u5b50\uff20\u7269\u7406":[96,108],"\u5df4\u98a8\u7279\u4e4b\u5b50\uff20\u9b54\u6cd5":[96,108],"\u5df4\u98a8\u7279\u4e4b\u5b50\uff20\u88dc\u52a9":[96,108],"\u5df4\u98a8\u7279\u4e4b\u5b50\uff20\u5766\u578b":[96,108],"\u5df4\u98a8\u7279\u4e4b\u5b50\uff20\u8f49\u751f":[96,108],"\u6b7b\u4ea1\u9a0e\u58eb\u4f8d\u5f9e\uff20\u7279\u6b8a":[96,108],"\u6b7b\u4ea1\u9a0e\u58eb\u4f8d\u5f9e\uff20\u7269\u7406":[96,108],"\u6b7b\u4ea1\u9a0e\u58eb\u4f8d\u5f9e\uff20\u9b54\u6cd5":[96,108],"\u6b7b\u4ea1\u9a0e\u58eb\u4f8d\u5f9e\uff20\u88dc\u52a9":[96,108],"\u6b7b\u4ea1\u9a0e\u58eb\u4f8d\u5f9e\uff20\u5766\u578b":[96,108],"\u6b7b\u4ea1\u9a0e\u58eb\u4f8d\u5f9e\uff20\u8f49\u751f":[96,108],"\u661f\u71fc\u9ce5\uff20\u7279\u6b8a":[95,100],"\u661f\u71fc\u9ce5\uff20\u7269\u7406":[95,100],"\u661f\u71fc\u9ce5\uff20\u9b54\u6cd5":[95,100],"\u661f\u71fc\u9ce5\uff20\u88dc\u52a9":[95,100],"\u661f\u71fc\u9ce5\uff20\u5766\u578b":[95,100],"\u661f\u71fc\u9ce5\uff20\u8f49\u751f":[95,100],"\u6c38\u591c\u96ea\u9748\uff20\u7279\u6b8a":[96,108],"\u6c38\u591c\u96ea\u9748\uff20\u7269\u7406":[96,108],"\u6c38\u591c\u96ea\u9748\uff20\u9b54\u6cd5":[96,108],"\u6c38\u591c\u96ea\u9748\uff20\u88dc\u52a9":[96,108],"\u6c38\u591c\u96ea\u9748\uff20\u5766\u578b":[96,108],"\u6c38\u591c\u96ea\u9748\uff20\u8f49\u751f":[96,108],"\u4f0a\u5f17\u5229\u7279\uff20\u7279\u6b8a":[96,108],"\u4f0a\u5f17\u5229\u7279\uff20\u7269\u7406":[96,108],"\u4f0a\u5f17\u5229\u7279\uff20\u9b54\u6cd5":[96,108],"\u4f0a\u5f17\u5229\u7279\uff20\u88dc\u52a9":[96,108],"\u4f0a\u5f17\u5229\u7279\uff20\u5766\u578b":[96,108],"\u4f0a\u5f17\u5229\u7279\uff20\u8f49\u751f":[96,108],"\u5361\u53f8\u7279\u5de8\u9c77\uff20\u7279\u6b8a":[109,98],"\u5361\u53f8\u7279\u5de8\u9c77\uff20\u7269\u7406":[109,98],"\u5361\u53f8\u7279\u5de8\u9c77\uff20\u9b54\u6cd5":[109,98],"\u5361\u53f8\u7279\u5de8\u9c77\uff20\u88dc\u52a9":[109,98],"\u5361\u53f8\u7279\u5de8\u9c77\uff20\u5766\u578b":[109,98],"\u5361\u53f8\u7279\u5de8\u9c77\uff20\u8f49\u751f":[109,98],"\u5922\u8277\u9cf3\u8776\uff20\u7279\u6b8a":[95,100],"\u5922\u8277\u9cf3\u8776\uff20\u7269\u7406":[95,100],"\u5922\u8277\u9cf3\u8776\uff20\u9b54\u6cd5":[95,100],"\u5922\u8277\u9cf3\u8776\uff20\u88dc\u52a9":[95,100],"\u5922\u8277\u9cf3\u8776\uff20\u5766\u578b":[95,100],"\u5922\u8277\u9cf3\u8776\uff20\u8f49\u751f":[95,100],"\u9ec3\u9053\u8056\u7378\uff20\u7279\u6b8a":[92,82],"\u9ec3\u9053\u8056\u7378\uff20\u7269\u7406":[92,82],"\u9ec3\u9053\u8056\u7378\uff20\u9b54\u6cd5":[92,82],"\u9ec3\u9053\u8056\u7378\uff20\u88dc\u52a9":[92,82],"\u9ec3\u9053\u8056\u7378\uff20\u5766\u578b":[92,82],"\u9ec3\u9053\u8056\u7378\uff20\u8f49\u751f":[92,82],"\u9ec3\u91d1\u9f8d\uff20\u7279\u6b8a":[78,100],"\u9ec3\u91d1\u9f8d\uff20\u7269\u7406":[78,100],"\u9ec3\u91d1\u9f8d\uff20\u9b54\u6cd5":[78,100],"\u9ec3\u91d1\u9f8d\uff20\u88dc\u52a9":[78,100],"\u9ec3\u91d1\u9f8d\uff20\u5766\u578b":[78,100],"\u9ec3\u91d1\u9f8d\uff20\u8f49\u751f":[78,100],"\u708e\u91d1\u9f8d\uff20\u7279\u6b8a":[78,97],"\u708e\u91d1\u9f8d\uff20\u7269\u7406":[78,97],"\u708e\u91d1\u9f8d\uff20\u9b54\u6cd5":[78,97],"\u708e\u91d1\u9f8d\uff20\u88dc\u52a9":[78,97],"\u708e\u91d1\u9f8d\uff20\u5766\u578b":[78,97],"\u708e\u91d1\u9f8d\uff20\u8f49\u751f":[78,97],"\u6c34\u91d1\u9f8d\uff20\u7279\u6b8a":[78,97],"\u6c34\u91d1\u9f8d\uff20\u7269\u7406":[78,97],"\u6c34\u91d1\u9f8d\uff20\u9b54\u6cd5":[78,97],"\u6c34\u91d1\u9f8d\uff20\u88dc\u52a9":[78,97],"\u6c34\u91d1\u9f8d\uff20\u5766\u578b":[78,97],"\u6c34\u91d1\u9f8d\uff20\u8f49\u751f":[78,97],"\u98a8\u91d1\u9f8d\uff20\u7279\u6b8a":[78,97],"\u98a8\u91d1\u9f8d\uff20\u7269\u7406":[78,97],"\u98a8\u91d1\u9f8d\uff20\u9b54\u6cd5":[78,97],"\u98a8\u91d1\u9f8d\uff20\u88dc\u52a9":[78,97],"\u98a8\u91d1\u9f8d\uff20\u5766\u578b":[78,97],"\u98a8\u91d1\u9f8d\uff20\u8f49\u751f":[78,97],"\u5730\u91d1\u9f8d\uff20\u7279\u6b8a":[78,97],"\u5730\u91d1\u9f8d\uff20\u7269\u7406":[78,97],"\u5730\u91d1\u9f8d\uff20\u9b54\u6cd5":[78,97],"\u5730\u91d1\u9f8d\uff20\u88dc\u52a9":[78,97],"\u5730\u91d1\u9f8d\uff20\u5766\u578b":[78,97],"\u5730\u91d1\u9f8d\uff20\u8f49\u751f":[78,97],"\u5384\u904b\u8725\u8734\uff20\u7279\u6b8a":[132,97],"\u5384\u904b\u8725\u8734\uff20\u7269\u7406":[132,97],"\u5384\u904b\u8725\u8734\uff20\u9b54\u6cd5":[132,97],"\u5384\u904b\u8725\u8734\uff20\u88dc\u52a9":[132,97],"\u5384\u904b\u8725\u8734\uff20\u5766\u578b":[132,97],"\u5384\u904b\u8725\u8734\uff20\u8f49\u751f":[132,97],"\u707d\u5384\u8725\u8734\uff20\u7279\u6b8a":[132,97],"\u707d\u5384\u8725\u8734\uff20\u7269\u7406":[132,97],"\u707d\u5384\u8725\u8734\uff20\u9b54\u6cd5":[132,97],"\u707d\u5384\u8725\u8734\uff20\u88dc\u52a9":[132,97],"\u707d\u5384\u8725\u8734\uff20\u5766\u578b":[132,97],"\u707d\u5384\u8725\u8734\uff20\u8f49\u751f":[132,97],"\u7834\u6ec5\u8725\u8734\uff20\u7279\u6b8a":[132,97],"\u7834\u6ec5\u8725\u8734\uff20\u7269\u7406":[132,97],"\u7834\u6ec5\u8725\u8734\uff20\u9b54\u6cd5":[132,97],"\u7834\u6ec5\u8725\u8734\uff20\u88dc\u52a9":[132,97],"\u7834\u6ec5\u8725\u8734\uff20\u5766\u578b":[132,97],"\u7834\u6ec5\u8725\u8734\uff20\u8f49\u751f":[132,97],"\u8a5b\u5492\u8725\u8734\uff20\u7279\u6b8a":[132,97],"\u8a5b\u5492\u8725\u8734\uff20\u7269\u7406":[132,97],"\u8a5b\u5492\u8725\u8734\uff20\u9b54\u6cd5":[132,97],"\u8a5b\u5492\u8725\u8734\uff20\u88dc\u52a9":[132,97],"\u8a5b\u5492\u8725\u8734\uff20\u5766\u578b":[132,97],"\u8a5b\u5492\u8725\u8734\uff20\u8f49\u751f":[132,97],"\u88c2\u7e2b\u9f8d\u738b\u5e7c\u9ad4\uff20\u7279\u6b8a":[86,98],"\u88c2\u7e2b\u9f8d\u738b\u5e7c\u9ad4\uff20\u7269\u7406":[86,98],"\u88c2\u7e2b\u9f8d\u738b\u5e7c\u9ad4\uff20\u9b54\u6cd5":[86,98],"\u88c2\u7e2b\u9f8d\u738b\u5e7c\u9ad4\uff20\u88dc\u52a9":[86,98],"\u88c2\u7e2b\u9f8d\u738b\u5e7c\u9ad4\uff20\u5766\u578b":[86,98],"\u88c2\u7e2b\u9f8d\u738b\u5e7c\u9ad4\uff20\u8f49\u751f":[86,98],"\u9ad8\u7b49\u7267\u7f8a\u72ac\uff20\u7279\u6b8a":[76,80],"\u9ad8\u7b49\u7267\u7f8a\u72ac\uff20\u7269\u7406":[76,80],"\u9ad8\u7b49\u7267\u7f8a\u72ac\uff20\u9b54\u6cd5":[76,80],"\u9ad8\u7b49\u7267\u7f8a\u72ac\uff20\u88dc\u52a9":[76,80],"\u9ad8\u7b49\u7267\u7f8a\u72ac\uff20\u5766\u578b":[76,80],"\u9ad8\u7b49\u7267\u7f8a\u72ac\uff20\u8f49\u751f":[76,80],"\u9ad8\u7b49\u8c93\uff20\u7279\u6b8a":[61,58],"\u9ad8\u7b49\u8c93\uff20\u7269\u7406":[61,58],"\u9ad8\u7b49\u8c93\uff20\u9b54\u6cd5":[61,58],"\u9ad8\u7b49\u8c93\uff20\u88dc\u52a9":[61,58],"\u9ad8\u7b49\u8c93\uff20\u5766\u578b":[61,58],"\u9ad8\u7b49\u8c93\uff20\u8f49\u751f":[61,58],"\u9ad8\u7b49\u718a\uff20\u7279\u6b8a":[79,89],"\u9ad8\u7b49\u718a\uff20\u7269\u7406":[79,89],"\u9ad8\u7b49\u718a\uff20\u9b54\u6cd5":[79,89],"\u9ad8\u7b49\u718a\uff20\u88dc\u52a9":[79,89],"\u9ad8\u7b49\u718a\uff20\u5766\u578b":[79,89],"\u9ad8\u7b49\u718a\uff20\u8f49\u751f":[79,89],"\u9ad8\u7b49\u675c\u8cd3\u72d7\uff20\u7279\u6b8a":[75,82],"\u9ad8\u7b49\u675c\u8cd3\u72d7\uff20\u7269\u7406":[75,82],"\u9ad8\u7b49\u675c\u8cd3\u72d7\uff20\u9b54\u6cd5":[75,82],"\u9ad8\u7b49\u675c\u8cd3\u72d7\uff20\u88dc\u52a9":[75,82],"\u9ad8\u7b49\u675c\u8cd3\u72d7\uff20\u5766\u578b":[75,82],"\u9ad8\u7b49\u675c\u8cd3\u72d7\uff20\u8f49\u751f":[75,82],"\u9ad8\u7b49\u72fc\uff20\u7279\u6b8a":[121,80],"\u9ad8\u7b49\u72fc\uff20\u7269\u7406":[121,80],"\u9ad8\u7b49\u72fc\uff20\u9b54\u6cd5":[121,80],"\u9ad8\u7b49\u72fc\uff20\u88dc\u52a9":[121,80],"\u9ad8\u7b49\u72fc\uff20\u5766\u578b":[121,80],"\u9ad8\u7b49\u72fc\uff20\u8f49\u751f":[121,80],"\u9ad8\u7b49\u6d63\u718a\uff20\u7279\u6b8a":[58,78],"\u9ad8\u7b49\u6d63\u718a\uff20\u7269\u7406":[58,78],"\u9ad8\u7b49\u6d63\u718a\uff20\u9b54\u6cd5":[58,78],"\u9ad8\u7b49\u6d63\u718a\uff20\u88dc\u52a9":[58,78],"\u9ad8\u7b49\u6d63\u718a\uff20\u5766\u578b":[58,78],"\u9ad8\u7b49\u6d63\u718a\uff20\u8f49\u751f":[58,78],"\u9ad8\u7b49\u5c0f\u7375\u72ac\uff20\u7279\u6b8a":[71,78],"\u9ad8\u7b49\u5c0f\u7375\u72ac\uff20\u7269\u7406":[71,78],"\u9ad8\u7b49\u5c0f\u7375\u72ac\uff20\u9b54\u6cd5":[71,78],"\u9ad8\u7b49\u5c0f\u7375\u72ac\uff20\u88dc\u52a9":[71,78],"\u9ad8\u7b49\u5c0f\u7375\u72ac\uff20\u5766\u578b":[71,78],"\u9ad8\u7b49\u5c0f\u7375\u72ac\uff20\u8f49\u751f":[71,78],"\u9ad8\u7b49\u8056\u4f2f\u7d0d\u72ac\uff20\u7279\u6b8a":[75,76],"\u9ad8\u7b49\u8056\u4f2f\u7d0d\u72ac\uff20\u7269\u7406":[75,76],"\u9ad8\u7b49\u8056\u4f2f\u7d0d\u72ac\uff20\u9b54\u6cd5":[75,76],"\u9ad8\u7b49\u8056\u4f2f\u7d0d\u72ac\uff20\u88dc\u52a9":[75,76],"\u9ad8\u7b49\u8056\u4f2f\u7d0d\u72ac\uff20\u5766\u578b":[75,76],"\u9ad8\u7b49\u8056\u4f2f\u7d0d\u72ac\uff20\u8f49\u751f":[75,76],"\u9ad8\u7b49\u72d0\u72f8\uff20\u7279\u6b8a":[73,89],"\u9ad8\u7b49\u72d0\u72f8\uff20\u7269\u7406":[73,89],"\u9ad8\u7b49\u72d0\u72f8\uff20\u9b54\u6cd5":[73,89],"\u9ad8\u7b49\u72d0\u72f8\uff20\u88dc\u52a9":[73,89],"\u9ad8\u7b49\u72d0\u72f8\uff20\u5766\u578b":[73,89],"\u9ad8\u7b49\u72d0\u72f8\uff20\u8f49\u751f":[73,89],"\u9ad8\u7b49\u66b4\u8d70\u5154\uff20\u7279\u6b8a":[71,73],"\u9ad8\u7b49\u66b4\u8d70\u5154\uff20\u7269\u7406":[71,73],"\u9ad8\u7b49\u66b4\u8d70\u5154\uff20\u9b54\u6cd5":[71,73],"\u9ad8\u7b49\u66b4\u8d70\u5154\uff20\u88dc\u52a9":[71,73],"\u9ad8\u7b49\u66b4\u8d70\u5154\uff20\u5766\u578b":[71,73],"\u9ad8\u7b49\u66b4\u8d70\u5154\uff20\u8f49\u751f":[71,73],"\u9ad8\u7b49\u54c8\u58eb\u5947\uff20\u7279\u6b8a":[124,77],"\u9ad8\u7b49\u54c8\u58eb\u5947\uff20\u7269\u7406":[124,77],"\u9ad8\u7b49\u54c8\u58eb\u5947\uff20\u9b54\u6cd5":[124,77],"\u9ad8\u7b49\u54c8\u58eb\u5947\uff20\u88dc\u52a9":[124,77],"\u9ad8\u7b49\u54c8\u58eb\u5947\uff20\u5766\u578b":[124,77],"\u9ad8\u7b49\u54c8\u58eb\u5947\uff20\u8f49\u751f":[124,77],"\u9ad8\u7b49\u67ef\u5229\uff20\u7279\u6b8a":[71,68],"\u9ad8\u7b49\u67ef\u5229\uff20\u7269\u7406":[71,68],"\u9ad8\u7b49\u67ef\u5229\uff20\u9b54\u6cd5":[71,68],"\u9ad8\u7b49\u67ef\u5229\uff20\u88dc\u52a9":[71,68],"\u9ad8\u7b49\u67ef\u5229\uff20\u5766\u578b":[71,68],"\u9ad8\u7b49\u67ef\u5229\uff20\u8f49\u751f":[71,68],"\u771f\u2027\u864e\u7537\uff20\u7279\u6b8a":[92,124],"\u771f\u2027\u864e\u7537\uff20\u7269\u7406":[92,124],"\u771f\u2027\u864e\u7537\uff20\u9b54\u6cd5":[92,124],"\u771f\u2027\u864e\u7537\uff20\u88dc\u52a9":[92,124],"\u771f\u2027\u864e\u7537\uff20\u5766\u578b":[92,124],"\u771f\u2027\u864e\u7537\uff20\u8f49\u751f":[92,124],"\u9ad8\u9e97\u72ac\uff20\u7279\u6b8a":[72,73],"\u9ad8\u9e97\u72ac\uff20\u7269\u7406":[72,73],"\u9ad8\u9e97\u72ac\uff20\u9b54\u6cd5":[72,73],"\u9ad8\u9e97\u72ac\uff20\u88dc\u52a9":[72,73],"\u9ad8\u9e97\u72ac\uff20\u5766\u578b":[72,73],"\u9ad8\u9e97\u72ac\uff20\u8f49\u751f":[72,73],"\u9ad8\u7b49\u888b\u9f20\uff20\u7279\u6b8a":[117,82],"\u9ad8\u7b49\u888b\u9f20\uff20\u7269\u7406":[117,82],"\u9ad8\u7b49\u888b\u9f20\uff20\u9b54\u6cd5":[117,82],"\u9ad8\u7b49\u888b\u9f20\uff20\u88dc\u52a9":[117,82],"\u9ad8\u7b49\u888b\u9f20\uff20\u5766\u578b":[117,82],"\u9ad8\u7b49\u888b\u9f20\uff20\u8f49\u751f":[117,82],"\u9ad8\u7b49\u718a\u8c93\uff20\u7279\u6b8a":[94,88],"\u9ad8\u7b49\u718a\u8c93\uff20\u7269\u7406":[94,88],"\u9ad8\u7b49\u718a\u8c93\uff20\u9b54\u6cd5":[94,88],"\u9ad8\u7b49\u718a\u8c93\uff20\u88dc\u52a9":[94,88],"\u9ad8\u7b49\u718a\u8c93\uff20\u5766\u578b":[94,88],"\u9ad8\u7b49\u718a\u8c93\uff20\u8f49\u751f":[94,88],"\u8d85\u7d1a\u7334\u5b50\uff20\u7279\u6b8a":[96,71],"\u8d85\u7d1a\u7334\u5b50\uff20\u7269\u7406":[96,71],"\u8d85\u7d1a\u7334\u5b50\uff20\u9b54\u6cd5":[96,71],"\u8d85\u7d1a\u7334\u5b50\uff20\u88dc\u52a9":[96,71],"\u8d85\u7d1a\u7334\u5b50\uff20\u5766\u578b":[96,71],"\u8d85\u7d1a\u7334\u5b50\uff20\u8f49\u751f":[96,71],"\u9ad8\u7b49\u9811\u76ae\u9f8d\uff20\u7279\u6b8a":[72,70],"\u9ad8\u7b49\u9811\u76ae\u9f8d\uff20\u7269\u7406":[72,70],"\u9ad8\u7b49\u9811\u76ae\u9f8d\uff20\u9b54\u6cd5":[72,70],"\u9ad8\u7b49\u9811\u76ae\u9f8d\uff20\u88dc\u52a9":[72,70],"\u9ad8\u7b49\u9811\u76ae\u9f8d\uff20\u5766\u578b":[72,70],"\u9ad8\u7b49\u9811\u76ae\u9f8d\uff20\u8f49\u751f":[72,70],"\u9ad8\u7b49\u6dd8\u6c23\u9f8d\uff20\u7279\u6b8a":[72,81],"\u9ad8\u7b49\u6dd8\u6c23\u9f8d\uff20\u7269\u7406":[72,81],"\u9ad8\u7b49\u6dd8\u6c23\u9f8d\uff20\u9b54\u6cd5":[72,81],"\u9ad8\u7b49\u6dd8\u6c23\u9f8d\uff20\u88dc\u52a9":[72,81],"\u9ad8\u7b49\u6dd8\u6c23\u9f8d\uff20\u5766\u578b":[72,81],"\u9ad8\u7b49\u6dd8\u6c23\u9f8d\uff20\u8f49\u751f":[72,81],"\u5c0f\u5df4\u98a8\u7279":[74,83],"\u6c34\u6df5\u9f8d":[92,88],"\u5922\u8277\u8776":[73,77],"\u6c99\u6f0f\u9f20":[59,52],"\u98a8\u562f\u5e7c\u9f8d":[71,68],"\u5929\u7a7a\u96db\u9ce5":[73,77],"\u5361\u53f8\u7279\u5de8\u9c77":[109,98],"\u7384\u7532\u6d77\u9f9c":[109,98],"\u708e\u91d1\u9f8d":[78,97],"\u98a8\u66b4\u54c8\u7dad":[98,96],"\u53f2\u840a\u59c6":[60,59],"\u96ea\u602a\u5e7c\u9ad4":[74,83],"\u5bf5\u7269\u30fb\u7368\u89d2\u7378":[92,82],"\u96ea\u539f\u5de8\u602a":[96,108],"\u8a60\u5531\u5996\u7cbe":[96,108],"\u6b21\u5143\u72d0":[92,82],"\u87fe\u870d":[58,54],"\u84bc\u7a79\u4e4b\u9df9":[95,100],"\u5922\u8277\u9cf3\u8776":[95,100],"\u98a8\u562f\u9f8d":[92,88],"\u5de8\u4eba\u5c11\u5e74":[96,108],"\u51a5\u5e9c\u8c93":[92,82],"\u98a8\u91d1\u9f8d":[78,97],"\u5287\u6bd2\u86db\u540e":[109,98],"\u6642\u7802\u9f20":[77,68],"\u5de8\u5927\u8718\u86db\u5e7c\u9ad4":[84,75],"\u5df4\u98a8\u7279\u4e4b\u5b50":[96,108],"\u6b50\u5409\u52c7\u58eb":[96,108],"\u683c\u5229\u82ac\u96db":[75,74],"\u708e\u7344\u5e7c\u9f8d":[71,68],"\u5730\u88c2\u5e7c\u9f8d":[71,68],"\u5de8\u87fb\u885b\u58eb":[109,98],"\u898b\u7fd2\u6b7b\u4ea1\u9a0e\u58eb":[74,83],"\u7368\u89d2\u7378\u5e7c\u99d2":[71,63],"\u5de8\u87fb\u5175":[84,75],"\u8725\u8734\u4eba\u6230\u58eb":[96,108],"\u738b\u8005\u53f2\u840a\u59c6":[78,77],"\u4e0d\u6b7b\u9ce5\u96db":[73,77],"\u4f0a\u5f17\u5229\u7279\u706b\u9748":[74,83],"\u6bd2\u6cbc\u87fe\u870d":[76,70],"\u5de8\u4eba\u5e7c\u9ad4":[74,83],"\u5c0f\u6b50\u5409":[74,83],"\u9ec3\u9053\u8056\u7378":[92,82],"\u5bf5\u7269\u30fb\u9ed1\u8c79":[71,63],"\u5bf5\u7269\u30fb\u54c8\u7dad":[75,74],"\u5f71\u8c79":[92,82],"\u6c34\u6df5\u5e7c\u9f8d":[71,68],"\u5361\u53f8\u7279\u5e7c\u9c77":[84,75],"\u6c38\u591c\u96ea\u9748":[96,108],"\u88c2\u7e2b\u9f8d\u738b\u5e7c\u9ad4":[86,98],"\u5bf5\u7269\u30fb\u683c\u5229\u82ac":[98,96],"\u6b7b\u4ea1\u9a0e\u58eb\u4f8d\u5f9e":[96,108],"\u8725\u8734\u4eba\u5e7c\u5175":[74,83],"\u6b4c\u5531\u4e4b\u5cf6\u5996\u7cbe":[74,83],"\u5bf5\u7269\u30fb\u4f0a\u5f17\u5229\u7279":[96,108],"\u5730\u91d1\u9f8d":[78,97],"\u661f\u71fc\u9ce5":[95,100],"\u9ec3\u9053\u661f\u7378":[71,63],"\u5730\u88c2\u9f8d":[92,88],"\u88c2\u9699\u72d0":[71,63],"\u708e\u7344\u9f8d":[92,88],"\u907a\u5fd8\u4e4b\u5cf6\u6d77\u9f9c":[84,75],"\u96ea\u7cbe":[74,83],"\u5e7d\u9748\u8c93":[71,63],"\u6c34\u91d1\u9f8d":[78,97]};
  var G=function(n){try{return (0,eval)(n);}catch(e){return null;}};
  var FR={idle:4,attack:4,hurt:2,death:4,skill:8,walk:8};
  try{var man=G('ANIM_MANIFEST');if(man)Object.keys(F).forEach(function(name){var e={};for(var d=0;d<8;d++)for(var a in FR)e['d'+d+'/'+a+'_']=FR[a];man['assets/anim/'+name]=e;});}catch(e){}
  try{var L=window.GiranLocalArt=window.GiranLocalArt||{};Object.keys(F).forEach(function(name){var w=['0'];for(var i=1;i<FR.walk;i++)w.push(i+'w');L[name]={origin:F[name],walk:[w,[],[]]};});}catch(e){}
  window.__afkPet3Art=F;
})();

}catch(e){try{console.error("[pack] afk-pet3-art.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
window.__afkPetStageArt = {"\u4f0a\u5f17\u5229\u7279": 1, "\u51a5\u5e9c\u8c93": 1, "\u5287\u6bd2\u86db\u540e": 1, "\u5361\u53f8\u7279\u5de8\u9c77": 1, "\u5384\u904b\u8725\u8734": 1, "\u5730\u88c2\u9f8d": 1, "\u5730\u91d1\u9f8d": 1, "\u5922\u8277\u9cf3\u8776": 1, "\u5de8\u4eba\u5c11\u5e74": 1, "\u5de8\u87fb\u885b\u58eb": 1, "\u5df4\u98a8\u7279\u4e4b\u5b50": 1, "\u5f71\u8c79": 1, "\u661f\u71fc\u9ce5": 1, "\u6642\u7802\u9f20": 1, "\u683c\u5229\u82ac": 1, "\u6b21\u5143\u72d0": 1, "\u6b50\u5409\u52c7\u58eb": 1, "\u6b7b\u4ea1\u9a0e\u58eb\u4f8d\u5f9e": 1, "\u6bd2\u6cbc\u87fe\u870d": 1, "\u6c34\u6df5\u9f8d": 1, "\u6c34\u91d1\u9f8d": 1, "\u6c38\u591c\u96ea\u9748": 1, "\u707d\u5384\u8725\u8734": 1, "\u708e\u7344\u9f8d": 1, "\u708e\u91d1\u9f8d": 1, "\u7368\u89d2\u7378": 1, "\u7384\u7532\u6d77\u9f9c": 1, "\u738b\u8005\u53f2\u840a\u59c6": 1, "\u771f\u2027\u864e\u7537": 1, "\u7834\u6ec5\u8725\u8734": 1, "\u84bc\u7a79\u4e4b\u9df9": 1, "\u8725\u8734\u4eba\u6230\u58eb": 1, "\u88c2\u7e2b\u9f8d\u738b\u5e7c\u9ad4": 1, "\u8a5b\u5492\u8725\u8734": 1, "\u8a60\u5531\u5996\u7cbe": 1, "\u8d85\u7d1a\u7334\u5b50": 1, "\u96ea\u539f\u5de8\u602a": 1, "\u98a8\u562f\u9f8d": 1, "\u98a8\u66b4\u54c8\u7dad": 1, "\u98a8\u91d1\u9f8d": 1, "\u9ad8\u7b49\u54c8\u58eb\u5947": 1, "\u9ad8\u7b49\u5c0f\u7375\u72ac": 1, "\u9ad8\u7b49\u66b4\u8d70\u5154": 1, "\u9ad8\u7b49\u675c\u8cd3\u72d7": 1, "\u9ad8\u7b49\u67ef\u5229": 1, "\u9ad8\u7b49\u6d63\u718a": 1, "\u9ad8\u7b49\u6dd8\u6c23\u9f8d": 1, "\u9ad8\u7b49\u718a": 1, "\u9ad8\u7b49\u718a\u8c93": 1, "\u9ad8\u7b49\u7267\u7f8a\u72ac": 1, "\u9ad8\u7b49\u72d0\u72f8": 1, "\u9ad8\u7b49\u72fc": 1, "\u9ad8\u7b49\u8056\u4f2f\u7d0d\u72ac": 1, "\u9ad8\u7b49\u888b\u9f20": 1, "\u9ad8\u7b49\u8c93": 1, "\u9ad8\u7b49\u9811\u76ae\u9f8d": 1, "\u9ad8\u9e97\u72ac": 1, "\u9ec3\u9053\u8056\u7378": 1, "\u9ec3\u91d1\u9f8d": 1};

}catch(e){try{console.error("[pack] afk-pet3-stageart.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, A = W.__afkPet3; if (!A || typeof PET_BOOK === 'undefined') return;
  var on2 = A.on2, say = A.say;
  var num = function (v) { return Number(v) || 0; };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };

  
  var NEW = [
    ['\u5730\u88c2\u5e7c\u9f8d', '\u5730\u88c2\u9f8d', 'ele:earth', ['weak'], ['rE'], 20, 'rift'], ['\u6c34\u6df5\u5e7c\u9f8d', '\u6c34\u6df5\u9f8d', 'ele:water', ['weak'], ['rW'], 20, 'rift'],
    ['\u98a8\u562f\u5e7c\u9f8d', '\u98a8\u562f\u9f8d', 'ele:wind', ['weak'], ['rA'], 20, 'rift'], ['\u708e\u7344\u5e7c\u9f8d', '\u708e\u7344\u9f8d', 'ele:fire', ['weak'], ['rF'], 20, 'rift'],
    ['\u5de8\u87fb\u5175', '\u5de8\u87fb\u885b\u58eb', 'phys', ['taunt'], ['inh'], 12, 'under'], ['\u5e7d\u9748\u8c93', '\u51a5\u5e9c\u8c93', 'mag', ['mdH'], ['rAll'], 12, 'under'],
    ['\u907a\u5fd8\u4e4b\u5cf6\u6d77\u9f9c', '\u7384\u7532\u6d77\u9f9c', 'phys', ['ref'], ['taunt'], 12, 'under'], ['\u6b4c\u5531\u4e4b\u5cf6\u5996\u7cbe', '\u8a60\u5531\u5996\u7cbe', 'sup', ['mp'], [], 12, 'under'],
    ['\u6c99\u6f0f\u9f20', '\u6642\u7802\u9f20', 'sup', ['mp'], [], 15, 'time'], ['\u88c2\u9699\u72d0', '\u6b21\u5143\u72d0', 'mix', ['ddL'], ['mdM'], 15, 'time'],
    ['\u5de8\u4eba\u5e7c\u9ad4', '\u5de8\u4eba\u5c11\u5e74', 'phys', ['pdH'], ['taunt'], 15, 'raid'], ['\u5929\u7a7a\u96db\u9ce5', '\u84bc\u7a79\u4e4b\u9df9', 'fast', ['pdM'], ['weak'], 15, 'raid'],
    ['\u53f2\u840a\u59c6', '\u738b\u8005\u53f2\u840a\u59c6', 'spec', ['inh'], ['ref'], 6, 'wild'], ['\u87fe\u870d', '\u6bd2\u6cbc\u87fe\u870d', 'mag', ['mdM'], ['rW'], 6, 'wild'],
    ['\u9ed1\u8c79', '\u5f71\u8c79', 'fast', ['pdH'], ['ddL'], 12, 'wild'], ['\u683c\u5229\u82ac\u96db', '\u683c\u5229\u82ac', 'fast', ['pdM'], ['rA'], 12, 'wild'],
    ['\u54c8\u7dad', '\u98a8\u66b4\u54c8\u7dad', 'ele:wind', ['rA'], ['mp'], 6, 'wild'], ['\u96ea\u602a\u5e7c\u9ad4', '\u96ea\u539f\u5de8\u602a', 'phys', ['taunt'], ['rW'], 12, 'wild'],
    ['\u5c0f\u6b50\u5409', '\u6b50\u5409\u52c7\u58eb', 'phys', ['pdH'], ['ref'], 12, 'wild'], ['\u8725\u8734\u4eba\u5e7c\u5175', '\u8725\u8734\u4eba\u6230\u58eb', 'mix', ['ddL'], ['pdM'], 6, 'wild'],
    ['\u5de8\u5927\u8718\u86db\u5e7c\u9ad4', '\u5287\u6bd2\u86db\u540e', 'mix', ['mdM'], ['rAll'], 12, 'wild'], ['\u7368\u89d2\u7378\u5e7c\u99d2', '\u7368\u89d2\u7378', 'sup', ['mp'], [], 15, 'wild'],
    ['\u5c0f\u5df4\u98a8\u7279', '\u5df4\u98a8\u7279\u4e4b\u5b50', 'mix', ['mdH'], ['rAll'], 15, 'boss'], ['\u898b\u7fd2\u6b7b\u4ea1\u9a0e\u58eb', '\u6b7b\u4ea1\u9a0e\u58eb\u4f8d\u5f9e', 'phys', ['pdH'], ['inh'], 15, 'boss'],
    ['\u4e0d\u6b7b\u9ce5\u96db', '\u661f\u71fc\u9ce5', 'ele:fire', ['rF'], [], 15, 'boss'], ['\u96ea\u7cbe', '\u6c38\u591c\u96ea\u9748', 'ele:water', ['rW'], ['mdM'], 15, 'boss'],
    ['\u4f0a\u5f17\u5229\u7279\u706b\u9748', '\u4f0a\u5f17\u5229\u7279', 'ele:fire', ['rAll'], ['weak'], 15, 'boss'], ['\u5361\u53f8\u7279\u5e7c\u9c77', '\u5361\u53f8\u7279\u5de8\u9c77', 'phys', ['ref'], ['taunt'], 15, 'boss'],
    ['\u5922\u8277\u8776', '\u5922\u8277\u9cf3\u8776', 'sup', ['mp'], [], 12, null], ['\u9ec3\u9053\u661f\u7378', '\u9ec3\u9053\u8056\u7378', 'mix', ['weak'], ['ddL'], 20, null]
  ];
  var GOLD = { fire: '\u708e\u91d1\u9f8d', water: '\u6c34\u91d1\u9f8d', wind: '\u98a8\u91d1\u9f8d', earth: '\u5730\u91d1\u9f8d' }, ELE_N = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730' };
  var RK = { fire: 'rF', water: 'rW', wind: 'rA', earth: 'rE' };
  
  var KIND = { phys: 'phys', fast: 'phys', mag: 'mag', ele: 'mag', sup: 'mag', mix: 'spec', spec: 'spec' };
  var BASE = {   
    phys: { hp0: 45, mp0: 5, hpUp: [8, 13], mpUp: [1, 2], hpReg: 6, mpReg: 0, apm: 50, capm: 0 },
    fast: { hp0: 28, mp0: 5, hpUp: [3, 8], mpUp: [1, 2], hpReg: 5, mpReg: 0, apm: 62, capm: 0 },
    mag: { hp0: 22, mp0: 30, hpUp: [3, 7], mpUp: [3, 5], hpReg: 2, mpReg: 5, apm: 52, capm: 50 },
    ele: { hp0: 25, mp0: 30, hpUp: [3, 8], mpUp: [2, 5], hpReg: 2, mpReg: 5, apm: 50, capm: 45 },
    sup: { hp0: 25, mp0: 35, hpUp: [4, 8], mpUp: [3, 5], hpReg: 3, mpReg: 6, apm: 45, capm: 45 },
    mix: { hp0: 32, mp0: 25, hpUp: [4, 8], mpUp: [3, 5], hpReg: 4, mpReg: 5, apm: 52, capm: 51.43 },
    spec: { hp0: 40, mp0: 10, hpUp: [8, 12], mpUp: [2, 4], hpReg: 4, mpReg: 3, apm: 60, capm: 0 }
  };
  var EVO = {   
    phys: { hpUp: [10, 15], mpUp: [1, 2], hpReg: 9, mpReg: 0, apm: 55.38, capm: 0 },
    fast: { hpUp: [4, 8], mpUp: [1, 2], hpReg: 8, mpReg: 0, apm: 67, capm: 0 },
    mag: { hpUp: [3, 7], mpUp: [3, 5], hpReg: 2, mpReg: 10, apm: 57.6, capm: 51.43 },
    ele: { hpUp: [4, 9], mpUp: [2, 5], hpReg: 2, mpReg: 9, apm: 55.38, capm: 50 },
    sup: { hpUp: [5, 9], mpUp: [3, 5], hpReg: 4, mpReg: 10, apm: 50, capm: 50 },
    mix: { hpUp: [4, 9], mpUp: [3, 5], hpReg: 3, mpReg: 9, apm: 60, capm: 51.43 },
    spec: { hpUp: [9, 15], mpUp: [2, 4], hpReg: 5, mpReg: 5, apm: 65, capm: 55 }
  };
  var skillOf = function (name, type, ele, evo) {
    if (type === 'phys' || type === 'fast' || (type === 'spec' && !evo)) return [];
    var e = ele || 'none', word = type === 'ele' ? '\u5410\u606f' : type === 'sup' ? '\u7948\u5149' : type === 'mag' ? '\u5492\u64ca' : '\u6df7\u6c8c\u64ca';
    return [{ n: name + word, mp: evo ? 10 : 7, kind: 'magic', d: evo ? [2, 15] : [1, 15], ele: e }];
  };
  var EGG_POOL = { rift: [], under: [], time: [], raid: [], wild: [], boss: [], dream: ['\u5922\u8277\u8776'], zodiac: ['\u9ec3\u9053\u661f\u7378'], king: ['\u88c2\u7e2b\u9f8d\u738b\u5e7c\u9ad4'] };
  NEW.forEach(function (r) {
    var t = String(r[2]).split(':'), type = t[0], ele = t[1] || null, kind = KIND[type];
    if (!PET_BOOK[r[0]]) PET_BOOK[r[0]] = Object.assign({ kind: kind, tier: 0, lv0: 5, stun: 0.58, cha: r[5], evo: r[1], sk: skillOf(r[0], type, ele, false) }, BASE[type]);
    if (!PET_BOOK[r[1]]) PET_BOOK[r[1]] = Object.assign({ kind: kind, tier: 1, lv0: 1, stun: 0.58, cha: r[5], evo: null, sk: skillOf(r[1], type, ele, true) }, EVO[type]);
    A.FORM[r[0]] = { type: type, ele: ele, riders: r[3].slice() };
    var ev = r[3].slice(); r[4].forEach(function (k) { if (k === 'pdH') ev = ev.filter(function (x) { return x !== 'pdM'; }); if (k === 'mdH') ev = ev.filter(function (x) { return x !== 'mdM'; }); if (ev.indexOf(k) < 0) ev.push(k); });
    A.FORM[r[1]] = { type: type, ele: ele, riders: ev };
    if (r[6] && EGG_POOL[r[6]]) EGG_POOL[r[6]].push(r[0]);
  });
  var gd = PET_BOOK['\u9ec3\u91d1\u9f8d'];
  if (gd) {
    Object.keys(GOLD).forEach(function (e) {
      var n = GOLD[e];
      if (!PET_BOOK[n]) PET_BOOK[n] = Object.assign({}, gd, { sk: [{ n: ELE_N[e] + '\u9f8d\u5410\u606f', mp: 15, kind: 'magic', d: [1, 15], ele: e, aoe: true, w: 50 }, { n: ELE_N[e] + '\u9f8d\u5f48', mp: 10, kind: 'magic', d: [2, 10], ele: e, w: 50 }] });
      A.FORM[n] = { type: 'ele', ele: e, riders: ['weak', RK[e]] };
    });
    if (!PET_BOOK['\u88c2\u7e2b\u9f8d\u738b\u5e7c\u9ad4']) PET_BOOK['\u88c2\u7e2b\u9f8d\u738b\u5e7c\u9ad4'] = Object.assign({}, gd, { goldenAtk: 1.6, goldenMagic: 1.6, cha: 20, sk: gd.sk.map(function (s) { return Object.assign({}, s, { n: '\u88c2\u7e2b' + s.n }); }) });
    A.FORM['\u88c2\u7e2b\u9f8d\u738b\u5e7c\u9ad4'] = { type: 'mix', ele: null, riders: ['rAll', 'ddL'] };
  }

   
  var EGG = { wild: ['afk_egg_wild', '\u91ce\u751f\u5bf5\u7269\u86cb', '\u91ce\u751f'], under: ['afk_egg_under', '\u5730\u754c\u5bf5\u7269\u86cb', '\u5730\u754c'], time: ['afk_egg_time', '\u6642\u7a7a\u5bf5\u7269\u86cb', '\u6642\u7a7a'], boss: ['afk_egg_boss', '\u982d\u76ee\u5bf5\u7269\u86cb', '\u982d\u76ee'], rift: ['afk_egg_rift', '\u88c2\u7e2b\u9f8d\u86cb', '\u88c2\u7e2b\u9f8d'], raid: ['afk_egg_raid', '\u8a0e\u4f10\u5bf5\u7269\u86cb', '\u982d\u76ee'],
    dream: ['afk_egg_dream', '\u5922\u8277\u8776\u7684\u86cb', '\u6642\u7a7a'], zodiac: ['afk_egg_zodiac', '\u9ec3\u9053\u661f\u7378\u7684\u86cb', '\u88c2\u7e2b\u9f8d'], king: ['afk_egg_king', '\u88c2\u7e2b\u9f8d\u738b\u7684\u86cb', '\u88c2\u7e2b\u9f8d'] };
  var ICON = function (n) { return 'assets/icons/items/afkpet_' + n + '.png'; };
  (function () {
    var L = W.__afkLore; if (!L || !L.addItem) return;
    Object.keys(EGG).forEach(function (k) {
      var e = EGG[k];
      L.addItem(e[0], { n: e[1], type: 'misc', c: 'text-amber-200', img: ICON(e[2] + (e[2] === '\u88c2\u7e2b\u9f8d' ? '\u86cb' : '\u5bf5\u7269\u86cb')), d: '\u4f7f\u7528\u5f8c\u5b75\u51fa\u4e00\u96bb\u5bf5\u7269\uff0c\u76f4\u63a5\u9001\u5230\u5bf5\u7269\u4fdd\u7ba1\uff1a' + EGG_POOL[k].join('\u3001') + '\uff08\u96a8\u6a5f\u4e00\u96bb\uff09\u3002' });
      DB.items[e[0]].noUse = false; DB.items[e[0]].eff = 'afk_pet_egg'; DB.items[e[0]].eggKind = k;
    });
    
    EGG_POOL.wild.forEach(function (form, i) {
      var id = 'afk_egg_wild_' + i;
      L.addItem(id, { n: '\u91ce\u751f\u5bf5\u7269\u86cb\uff08' + form + '\uff09', type: 'misc', c: 'text-amber-200', img: ICON('\u91ce\u751f\u5bf5\u7269\u86cb'), d: '\u4f7f\u7528\u5f8c\u5b75\u51fa' + form + '\uff0c\u76f4\u63a5\u9001\u5230\u5bf5\u7269\u4fdd\u7ba1\u3002' });
      DB.items[id].noUse = false; DB.items[id].eff = 'afk_pet_egg'; DB.items[id].eggForm = form;
    });
    var I = A.ITEM, set = function (id, n) { if (DB.items[id]) DB.items[id].img = ICON(n); };
    set(I.soul, '\u5bf5\u7269\u9b42\u6676'); set(I.pack, '\u5bf5\u7269\u6750\u6599\u5305'); set(I.branch, '\u5206\u652f\u4e4b\u8b49'); set(I.rebirth, '\u8f49\u751f\u7b26\u77f3');
  })();
  var hatch = function (it) {
    var d = DB.items[it.id], pool = d && (d.eggForm ? [d.eggForm] : EGG_POOL[d.eggKind]); if (!pool || !pool.length) return '\u9019\u9846\u86cb\u5b75\u4e0d\u51fa\u6771\u897f';
    if (!on2()) return '\u9019\u9846\u86cb\u9084\u6c92\u5230\u5b75\u5316\u7684\u6642\u5019';
    if (typeof petRoster === 'function' && typeof PET_STORAGE_MAX !== 'undefined' && petRoster().length >= PET_STORAGE_MAX) return '\u5bf5\u7269\u4fdd\u7ba1\u5df2\u6eff\uff08\u4e0a\u9650 ' + PET_STORAGE_MAX + ' \u96bb\uff09\uff0c\u7121\u6cd5\u5b75\u5316';
    if (!A.take(it.id, 1)) return '\u8eab\u4e0a\u6c92\u6709\u9019\u9846\u86cb';
    var form = pool[Math.floor(Math.random() * pool.length)], added = null;
    try { added = petStoreAdd(form, null); } catch (e) {}
    if (!added) { try { gainItem(it.id, 1, true, true); } catch (e2) {} return '\u5b75\u5316\u6c92\u6709\u6210\u529f'; }
    say('<span class="text-green-300 font-bold">\ud83d\udc3e \u5b75\u5316\u6210\u529f\uff01' + form + ' \u5df2\u9001\u5f80\u5bf5\u7269\u4fdd\u7ba1\u3002</span>');
    try { saveGame(); renderTabs(); } catch (e3) {}
    return '';
  };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uid) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid; }), d = it && DB.items[it.id];
      if (d && d.eff === 'afk_pet_egg') { var w = hatch(it); if (w) say('<span class="text-red-400">' + w + '\u3002</span>'); try { if (typeof closeModal === 'function') closeModal(); } catch (e) {} return; }
      return oUse.apply(this, arguments);
    };
    Object.keys(oUse).forEach(function (k) { if (!(k in W.useItem)) W.useItem[k] = oUse[k]; });
    try { (0, eval)('useItem = window.useItem'); } catch (e) {}
  }

   
  var RATE = { wild: 0.0002, under: 0.0005, time: 0.0005, boss: 0.01 };
  var catching = function () { try { return !!(W.__afk && W.__afk.busy && W.__afk.busy()); } catch (e) { return false; } };
  var eggKindFor = function (mob) {
    if (!mob || mob._train || mob.afkWorldBoss || mob.afkWbRaid) return null;
    var cur = (typeof mapState !== 'undefined' && mapState.current) || '';
    if (/^town_/.test(cur) || cur === 'training' || cur === 'afk_dummy') return null;
    if (mob.boss) return 'boss';
    if (/^giran_floor_/.test(cur)) return 'under';
    if (/twisted|spacetime|timehouse|time_house|time_room/.test(cur)) return 'time';
    return 'wild';
  };
  var wildEggId = function () {
    var cur = String((typeof mapState !== 'undefined' && mapState.current) || ''), h = 0;
    for (var i = 0; i < cur.length; i++) h = (h * 31 + cur.charCodeAt(i)) >>> 0;
    return 'afk_egg_wild_' + (h % EGG_POOL.wild.length);
  };
  
  W.__afkPet3DreamWin = function (game, net) {
    var p = P(); if (!p || !on2() || !DB.items.afk_egg_dream) return;
    var t = new Date(Date.now() + 8 * 3600e3), dk = t.getUTCFullYear() * 10000 + (t.getUTCMonth() + 1) * 100 + t.getUTCDate();
    if (p.afkPet3DreamDay === dk) return;
    p.afkPet3DreamDay = dk; gainItem('afk_egg_dream', 1, true, true);
    say('<span class="text-pink-300 font-bold">\u9019\u4e00\u5c40\u8d0f\u4e86 ' + Number(net).toLocaleString() + ' \u9846\u9f8d\u4e4b\u947d\u77f3\u2014\u2014\u5922\u8277\u8776\u5faa\u8457\u5149\u4f86\u4e86\uff0c\u7559\u4e0b\u4e00\u9846\u86cb\uff01</span>');
  };
  
  var zodiacCheck = function () {
    var p = P(), Z = W.__afkZodiac; if (!p || p.afkPet3ZodEgg || !Z || !Z.H || !DB.items.afk_egg_zodiac) return;
    var seals = Z.H.map(function (h) { return h.seal; }).filter(Boolean); if (seals.length < 12) return;
    for (var i = 0; i < seals.length; i++) if (!(A.haveN(seals[i]) > 0)) return;
    p.afkPet3ZodEgg = 1; gainItem('afk_egg_zodiac', 1, true, true);
    say('<span class="text-amber-300 font-bold">\u5341\u4e8c\u5bae\u4e4b\u5370\u96c6\u9f4a\uff0c\u5f97\u5230\u4e00\u9846\u9ec3\u9053\u661f\u7378\u7684\u86cb\uff01</span>'); try { saveGame(); } catch (e) {}
  };
  if (typeof W.tick === 'function') {
    var oT = W.tick;
    W.tick = function () { var r = oT.apply(this, arguments); try { if (on2() && A.tk() % 300 === 0 && !catching()) zodiacCheck(); } catch (e) {} return r; };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }
   
  
  
  var TIERK = { 6: [80, 1.00, 1.00], 12: [120, 1.10, 1.10], 15: [160, 1.18, 1.15], 20: [200, 1.30, 1.25] }, TIER_N = { 6: '\u4e00', 12: '\u4e8c', 15: '\u4e09', 20: '\u56db' };
  var NEWK = {}; NEW.forEach(function (r) { NEWK[r[0]] = NEWK[r[1]] = TIERK[r[5]] || TIERK[6]; });
  var ownerCha = function () { var p = P(); return num(p && p.d && p.d.cha); };
  var tierOn = function (k) { return !!(k && on2() && ownerCha() >= k[0]); };
  if (typeof W.petDerive === 'function') {
    var oD = W.petDerive;
    W.petDerive = function (pet) { var d = oD.apply(this, arguments); try { var k = d && pet && NEWK[pet.form]; if (k && k[1] !== 1 && tierOn(k)) d.damageMult = (d.damageMult || 1) * k[1]; } catch (e) {} return d; };
    try { (0, eval)('petDerive = window.petDerive'); } catch (e) {}
  }
  if (typeof W.petMhpEff === 'function') {
    var oM = W.petMhpEff;
    W.petMhpEff = function (pet) { var v = oM.apply(this, arguments); try { var k = pet && NEWK[pet.form]; if (k && k[2] !== 1 && tierOn(k)) v = Math.floor(v * k[2]); } catch (e) {} return v; };
    try { (0, eval)('petMhpEff = window.petMhpEff'); } catch (e) {}
  }
  if (typeof W.petCaptureOnKill === 'function') {
    var oCap = W.petCaptureOnKill;
    W.petCaptureOnKill = function (mob) {
      try { if (typeof W.__afkCjMap === 'function' && W.__afkCjMap()) return; } catch (e) {}   
      try {
        if (on2() && !catching()) {
          var k = eggKindFor(mob);
          if (k && Math.random() < RATE[k]) { var eid = k === 'wild' ? wildEggId() : EGG[k][0]; if (gainItem(eid, 1, true, true) !== null) say('<span class="text-amber-200 font-bold">' + (mob.n || '\u602a\u7269') + ' \u6389\u4e86\u4e00\u9846' + DB.items[eid].n + '\uff01</span>'); }
        }
      } catch (e) {}
      return oCap.apply(this, arguments);
    };
    try { (0, eval)('petCaptureOnKill = window.petCaptureOnKill'); } catch (e) {}
  }

   
  var goldEle = function (uid, ele) {
    if (!on2()) return '\u9084\u6c92\u958b\u653e';
    var pet = (typeof _petFindFresh === 'function') ? _petFindFresh(uid) : null; if (!pet) return '\u627e\u4e0d\u5230\u9019\u96bb\u5bf5\u7269';
    try { if (typeof _petRejectForeignMutation === 'function' && _petRejectForeignMutation(pet)) return '\u9019\u96bb\u5bf5\u7269\u6b63\u7531\u5176\u4ed6\u89d2\u8272\u5e36\u8457'; } catch (e) {}
    if (pet.form !== '\u9ec3\u91d1\u9f8d') return '\u53ea\u6709\u9ec3\u91d1\u9f8d\u53ef\u4ee5\u9078\u5c6c\u6027';
    if (!GOLD[ele]) return '\u6c92\u6709\u9019\u7a2e\u5c6c\u6027';
    if (!(pet.v3 && pet.v3.br)) return '\u8981\u5148\u9078\u5206\u652f';
    pet.form = GOLD[ele]; A.touch(pet);
    try { if (typeof petRosterSave === 'function') petRosterSave(); saveGame(); } catch (e) {}
    say('<span class="text-amber-300 font-bold">\u9ec3\u91d1\u9f8d\u5316\u70ba' + GOLD[ele] + '\u3002</span>');
    return '';
  };
  var act = function (fn, a, b) {
    var w = ''; try { w = ({ goldEle: goldEle })[fn](a, b); } catch (e) { w = '\u6c92\u6709\u6210\u529f'; }
    if (w) say('<span class="text-red-400">' + w + '\u3002</span>');
    try { var dv = document.getElementById('interaction-content'); if (dv && typeof renderPetStorageNPC === 'function') renderPetStorageNPC(dv); } catch (e) {}
  };
  var oRow = A.HOOK.rowExtra;
  A.HOOK.rowExtra = function (pet, otherOut) {
    var h = oRow ? (oRow.apply(this, arguments) || '') : '';
    try { var kk = pet && NEWK[pet.form], df = pet && PET_BOOK[pet.form]; if (kk && df && on2()) h += '<br><span class="text-xs" style="color:' + (tierOn(kk) ? '#fde68a' : '#94a3b8') + '">' + TIER_N[df.cha] + '\u968e\u5bf5\u7269\uff1a\u4e3b\u4eba\u9b45\u529b ' + kk[0] + ' \u4ee5\u4e0a\u6642' + (kk[1] === 1 ? '\u6c92\u6709\u984d\u5916\u52a0\u5f37' : '\u50b7\u5bb3 +' + Math.round((kk[1] - 1) * 100) + '%\u3001HP +' + Math.round((kk[2] - 1) * 100) + '%') + (tierOn(kk) ? '\uff08\u751f\u6548\u4e2d\uff09' : '\uff08\u4e3b\u4eba\u9b45\u529b ' + ownerCha() + '\uff0c\u9084\u6c92\u5230\uff09') + '</span>'; } catch (e0) {}
    try {
      if (!otherOut && pet && pet.form === '\u9ec3\u91d1\u9f8d' && pet.v3 && pet.v3.br) Object.keys(GOLD).forEach(function (e) {
        h += ' <span role="button" tabindex="0" onclick="window.__afkPet3c.act(\'goldEle\',\'' + pet.uid + '\',\'' + e + '\')" class="afkp3-btn" style="border-color:#fbbf24;color:#fde68a" title="\u9ec3\u91d1\u9f8d\u5316\u70ba' + GOLD[e] + '\uff08\u5c6c\u6027\u578b\uff0c\u53ea\u80fd\u9078\u4e00\u6b21\uff09">\u5316\u70ba' + GOLD[e] + '</span>';
      });
    } catch (e) {}
    return h;
  };

   
  var STAGE_ART = W.__afkPetStageArt || {};   
  var BR_ART = { spec: '\u7279\u6b8a', phys: '\u7269\u7406', mag: '\u9b54\u6cd5', sup: '\u88dc\u52a9', tank: '\u5766\u578b' };
  
  var BASE_ART = { '\u4f0a\u5f17\u5229\u7279': '\u5bf5\u7269\u30fb\u4f0a\u5f17\u5229\u7279', '\u54c8\u7dad': '\u5bf5\u7269\u30fb\u54c8\u7dad', '\u683c\u5229\u82ac': '\u5bf5\u7269\u30fb\u683c\u5229\u82ac', '\u7368\u89d2\u7378': '\u5bf5\u7269\u30fb\u7368\u89d2\u7378', '\u9ed1\u8c79': '\u5bf5\u7269\u30fb\u9ed1\u8c79' };
  
  var isPet = function (o) { try { return !!(o && !o.skId && typeof petsOutList === 'function' && petsOutList().indexOf(o) >= 0); } catch (e) { return false; } };
  var artForm = function (pet) {
    if (!on2() || !pet || !STAGE_ART[pet.form]) return null;
    var v = pet.v3; if (!v) return null;
    if (v.reb) return pet.form + '\uff20\u8f49\u751f';
    if (BR_ART[v.br]) return pet.form + '\uff20' + BR_ART[v.br];
    return null;
  };
  if (typeof W._petSpriteEl === 'function') {
    var oSpr = W._petSpriteEl;
    W._petSpriteEl = function (layer, pet) {
      try { var f = artForm(pet) || (pet && on2() && BASE_ART[pet.form] && isPet(pet) && BASE_ART[pet.form]) || null; if (f) pet.formGfx = f; else if (pet && pet.formGfx && /\uff20|^\u5bf5\u7269\u30fb/.test(pet.formGfx)) delete pet.formGfx; } catch (e) {}
      return oSpr.apply(this, arguments);
    };
    try { (0, eval)('_petSpriteEl = window._petSpriteEl'); } catch (e) {}
  }

  W.__afkPet3c = { NEW: NEW, EGG: EGG, EGG_POOL: EGG_POOL, RATE: RATE, hatch: hatch, goldEle: goldEle, act: act, artForm: artForm, STAGE_ART: STAGE_ART };
})();

}catch(e){try{console.error("[pack] afk-pet3c.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
