 
;try{ 


(function () {
  'use strict';
  var __T = window.AFK_TOGGLES;
  if (__T && __T.register) __T.register({ id: 'petinherit', name: '\u5bf5\u7269\u7e7c\u627f\u4e3b\u4eba\u80fd\u529b', desc: '\u5bf5\u7269\u7e7c\u627f\u4e3b\u4eba 30% \u7684\u9762\u677f\u80fd\u529b\u8207 HP\uff0fMP\uff1b\u5bf5\u7269\u6bcf\u6b21\u653b\u64ca\uff0c\u5168\u968a\u56de\u5fa9 5 MP', group: '\u904a\u6232\u73a9\u6cd5' });
  if (__T && !__T.enabled('petinherit')) { console.log('[AFK] \u5916\u639b\u958b\u95dc\u300c\u5bf5\u7269\u7e7c\u627f\u4e3b\u4eba\u80fd\u529b\u300d\u5df2\u95dc\u9589'); return; }
  var W = window, R0 = 0.30;
  if (typeof W.petDerive !== 'function') { console.warn('[AFK-petinherit] \u627e\u4e0d\u5230\u5bf5\u7269\u7cfb\u7d71\uff0c\u7565\u904e'); return; }
  var P = function () { return (typeof player !== 'undefined' && player && player.cls && player.d) ? player : null; };
  var n = function (v) { return Number(v) || 0; };
  var share = function () {
    var p = P(); if (!p) return null; var d = p.d;
    var R = R0; try { if (typeof W.__afkPetInheritRate === 'function') R = W.__afkPetInheritRate(R0); } catch (e) {}   
    return {
      hit: Math.floor(Math.max(n(d.meleeHit), n(d.rangedHit)) * R),
      dmg: Math.floor((Math.max(n(d.meleeDmg), n(d.rangedDmg)) + n(d.extraDmg)) * R),
      mdmg: Math.floor(n(d.magicDmg) * R),
      ac: Math.floor(Math.min(0, n(d.ac)) * R),
      dr: Math.floor(n(d.dr) * R), er: Math.floor(n(d.er) * R), mr: Math.floor(n(d.mr) * R),
      hp: Math.floor(n(p.mhp) * R), mp: Math.floor(n(p.mmp) * R)
    };
  };
  var oDerive = W.petDerive;
  W.petDerive = function (pet) {
    var d = oDerive.apply(this, arguments);
    try {
      var s = d && share(); if (!s) return d;
      d.hit += s.hit; d.flat += s.dmg; d.skillFlat += s.mdmg; d.ac += s.ac; d.dr += s.dr; d.er += s.er; d.mr += s.mr;
      d.mmpBonus = n(d.mmpBonus) + s.mp; d._afkInherit = s;
    } catch (e) {}
    return d;
  };
  if (typeof W.petMhpEff === 'function') {
    var oMhp = W.petMhpEff;
    W.petMhpEff = function (pet) { var v = oMhp.apply(this, arguments); try { var s = share(); if (s) v += s.hp; } catch (e) {} return v; };
  }
  
  var PET_MP = 5;
  if (typeof W.petAttackOnce === 'function') {
    var oAtk = W.petAttackOnce;
    W.petAttackOnce = function (pet, d, target) {
      if (W.GiranCombat && !W.GiranCombat.permits(pet,target,'basic')) return;
      var alive = target && target.curHp > 0, r = oAtk.apply(this, arguments);
      try { if (alive && typeof W.teamRecoverMp === 'function') W.teamRecoverMp(PET_MP); } catch (e) {}
      return r;
    };
  }
  W.__afkPetInherit = { rate: R0, share: share, petMp: PET_MP };
  console.log('[AFK-petinherit] \u5df2\u555f\u7528\uff1a\u5bf5\u7269\u7e7c\u627f\u4e3b\u4eba 30% \u9762\u677f\u8207 HP\uff0fMP');
})();

}catch(e){try{console.error("[pack] afk-petinherit.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'poly-codex', name: '\u8b8a\u8eab\u6536\u96c6\u518a', desc: '\u6253\u602a\u6389\u8b8a\u8eab\u5361\uff08\u9752\u9285\uff0f\u9285\uff0f\u9435\uff09\uff0c\u767b\u9304\u5f8c\u6c38\u4e45\u52a0\u80fd\u529b\uff1b\u9435\u5361\u53ef\u5408\u6210\u795e\u8a71\u8b8a\u8eab\u3002', group: '\u904a\u6232\u73a9\u6cd5', parent: 'card-ascension' });
  var enabled = function () { return !T || T.enabled('poly-codex'); };
  if (typeof POLY_TIERS === 'undefined' || typeof DB === 'undefined' || typeof window.killMob !== 'function') { console.warn('[AFK-poly-codex] \u7f3a\u5c11\u8b8a\u8eab\u6216\u6230\u9b25\u8cc7\u6599\uff0c\u7565\u904e'); return; }

  var TIER_N = ['\u9752\u9285', '\u9285', '\u9435'], TIER_IMG = ['assets/icons/items/\u666e\u5361.png', 'assets/icons/items/\u9280\u5361.png', 'assets/icons/items/\u91d1\u5361.png'];
  var TIER_C = ['c-pcard-bronze', 'c-pcard-copper', 'c-pcard-iron'], RATE = [0.003, 0.001, 0.0003];
  var STATS = [['extraHit', '\u984d\u5916\u547d\u4e2d'], ['extraDmg', '\u984d\u5916\u50b7\u5bb3'], ['mr', '\u9b54\u6cd5\u9632\u79a6'], ['hpR', 'HP \u81ea\u7136\u6062\u5fa9'], ['mpR', 'MP \u81ea\u7136\u6062\u5fa9'], ['ac', '\u9632\u79a6'], ['er', '\u9060\u8ddd\u96e2\u8ff4\u907f'], ['extraMp', '\u984d\u5916\u9b54\u6cd5\u9ede\u6578']];
  var hex = function (s) { return Array.from(s).map(function (c) { return c.codePointAt(0).toString(16); }).join('_'); };
  var itemId = function (name, t) { return 'afk_pcard_' + hex(name) + '_' + t; };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };

  
  var forms = [], byName = Object.create(null), series = [];
  POLY_TIERS.forEach(function (t, i) {
    var sr = { key: 's' + i, n: '\u8b8a\u8eab Lv' + t.min + (t.max >= 999 ? '+' : '\uff5e' + t.max), forms: [] }; series.push(sr);
    t.forms.forEach(function (f) { if (!f || byName[f.n]) return; var x = { n: f.n, lv: Number(f.lv) || 1, series: sr.key }; byName[f.n] = x; forms.push(x); sr.forms.push(f.n); });
  });
  var ctrl = { key: 'ctrl', n: '\u63a7\u5236\u6212\u6307\u8b8a\u8eab', forms: [] }; series.push(ctrl);
  (typeof CONTROL_ONLY_POLY_FORMS !== 'undefined' ? CONTROL_ONLY_POLY_FORMS : []).concat(window.__afkPolyCatalog || []).forEach(function (f) {
    if (!f || byName[f.n]) return; var x = { n: f.n, lv: Number(f.lv) || 1, series: 'ctrl' }; byName[f.n] = x; forms.push(x); ctrl.forms.push(f.n);
  });
  if (!ctrl.forms.length) series.pop();
  forms.forEach(function (f, i) { f.stat = STATS[i % STATS.length]; });

  
  var mobNames = Object.create(null);
  Object.keys(DB.mobs).forEach(function (k) { var m = DB.mobs[k]; if (m && m.n && !m.siegeEnemy && !m.pledgeEnemy && !m.trollPlayer) mobNames[m.n] = true; });
  forms.forEach(function (f) { f.hasMob = !!mobNames[f.n]; });
  var noMob = forms.filter(function (f) { return !f.hasMob; });

  
  forms.forEach(function (f) {
    for (var t = 1; t <= 3; t++) {
      var id = itemId(f.n, t);
      if (!DB.items[id]) DB.items[id] = { n: f.n + ' \u8b8a\u8eab' + TIER_N[t - 1] + '\u5361', type: 'misc', eff: 'afk_pcard', pcardTier: t, pcardForm: f.n, c: TIER_C[t - 1], img: TIER_IMG[t - 1], p: 0, gachaWeight: 0,
        d: ['\u8584\u8584\u4e00\u5f35\uff0c\u6620\u8457\u300c' + f.n + '\u300d\u6a21\u7cca\u7684\u8eab\u5f71\u3002', '\u7d05\u9285\u908a\u5361\u9762\u4e0a\uff0c\u300c' + f.n + '\u300d\u7684\u8f2a\u5ed3\u6e05\u6670\u4e86\u8d77\u4f86\u3002', '\u51b7\u9435\u7684\u5361\u9762\u88e1\uff0c\u300c' + f.n + '\u300d\u5f77\u5f7f\u96a8\u6642\u6703\u8d70\u51fa\u4f86\u3002'][t - 1] + '\u4f7f\u7528\u5f8c\u5728\u8b8a\u8eab\u6536\u96c6\u518a\u767b\u9304' + TIER_N[t - 1] + '\u968e\uff08\u8981\u5148\u767b\u9304\u524d\u4e00\u968e\uff09\u3002' + (t === 3 ? '\u591a\u51fa\u4f86\u7684\u9435\u5361\u53ef\u5728\u71c3\u67f3\u6751\u81f3\u5e7b\u8005\u5408\u6210\u795e\u8a71\u8b8a\u8eab\u5361\u3002' : '') };
      try { if (typeof MISC_BOOK_EXCLUDED !== 'undefined') MISC_BOOK_EXCLUDED[id] = true; } catch (e) {}
    }
  });

  
  var dex = function (p) { p = p || P(); if (!p) return {}; if (!p.polyDex || typeof p.polyDex !== 'object' || Array.isArray(p.polyDex)) p.polyDex = {}; return p.polyDex; };
  var tierOf = function (name, p) { var v = Math.floor(Number(dex(p)[name]) || 0); return Math.max(0, Math.min(3, v)); };
  var goldCount = function (p) { var d = dex(p), n = 0; forms.forEach(function (f) { if ((d[f.n] || 0) >= 3) n++; }); return n; };
  var log = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var recalc = function () { try { if (typeof calcStats === 'function') calcStats(); } catch (e) {} };

  function register(name, t, quiet) {
    var p = P(); if (!p || !byName[name]) return false;
    if (tierOf(name, p) !== t - 1) return false;
    dex(p)[name] = t; recalc();
    if (!quiet) log('<span class="text-pink-300 font-bold">\u6536\u96c6\u518a\u4e0a\uff0c\u300c' + name + '\u300d\u7684' + TIER_N[t - 1] + '\u5361\u4eae\u4e86\u8d77\u4f86\u3002</span>' + (t === 3 && goldCount(p) === 5 ? '<span class="text-amber-300">\uff08\u9435\u5361\u6eff 5 \u7a2e\uff0c\u958b\u653e\u67e5\u770b\u795e\u8a71\u8b8a\u8eab\u5361\u518a\uff09</span>' : ''));
    return true;
  }
  
  if (typeof window.useItem === 'function') {
    var oUse = window.useItem;
    window.useItem = function (uid) {
      var p = P(), it = p && (p.inv || []).find(function (i) { return i && i.uid === uid; }), d = it && DB.items[it.id];
      if (!d || d.eff !== 'afk_pcard') return oUse.apply(this, arguments);
      if (!enabled()) return;
      var cur = tierOf(d.pcardForm, p);
      if (d.pcardTier <= cur) { log('\u300c' + d.pcardForm + '\u300d\u5df2\u767b\u9304' + TIER_N[cur - 1] + '\u968e\uff0c\u9019\u5f35\u5361\u53ef\u7559\u8457\u7576\u5408\u6210\u6750\u6599\u3002'); return; }
      if (d.pcardTier > cur + 1) { log('\u8981\u5148\u767b\u9304\u300c' + d.pcardForm + '\u300d\u7684' + TIER_N[cur] + '\u5361\u3002'); return; }
      if (register(d.pcardForm, d.pcardTier)) {
        it.cnt = (Math.max(1, Math.floor(Number(it.cnt) || 1))) - 1;
        if (it.cnt <= 0) p.inv = p.inv.filter(function (x) { return x !== it; });
        try { if (typeof updateUI === 'function') updateUI(); if (typeof saveGame === 'function') saveGame(); } catch (e) {}
      }
    };
  }

  
  var partyMult = function () { var p = P(); if (!p) return 1; var n = 1 + (p.allies || []).filter(function (a) { return a && !a._downed; }).length; return Math.min(16, n); };
  
  
  var mobSilver = function (name) { try { return typeof cardDexTier === 'function' ? cardDexTier(name) >= 2 : true; } catch (e) { return true; } };
  function rollFor(f, mult, mobName) {
    if (mobName && !mobSilver(mobName)) return;
    var p = P(), cur = tierOf(f.n, p); var t = cur + 1;
    var goldDup = cur >= 3; if (goldDup) t = 3;   
    
    
    try { if (typeof window.__afkDropOddsAdd === 'function') window.__afkDropOddsAdd('pcard|' + f.n, RATE[0] * mult); } catch (e) {}
    if (Math.random() >= RATE[t - 1] * mult) return;
    if (!goldDup && register(f.n, t)) return;
    try { if (typeof gainItem === 'function') gainItem(itemId(f.n, t), 1, true, true); } catch (e) {}
    log('<span class="text-pink-200">\u9b54\u7269\u6d88\u6563\u524d\u7559\u4e0b\u4e86\u4e00\u7e37\u5f62\u8c8c\uff1a\u300c' + f.n + ' \u8b8a\u8eab' + TIER_N[t - 1] + '\u5361\u300d\u3002</span>');
  }
  function nearbyForms(m) {
    return noMob.filter(f => Math.abs(f.lv - (Number(m.lv) || 0)) <= 5);
  }
  function rollTwistedBatch(m, kills, sample, give) {
    if (!enabled() || !P() || !mobSilver(m.n) || kills < 1) return;
    function draw(form, attempts, factor) {
      let tier = tierOf(form.n);
      
      while (attempts > 0 && tier < 3) {
        const wait = 1 + Math.floor(Math.log1p(-Math.random()) / Math.log1p(-RATE[tier] * factor));
        if (wait > attempts || !register(form.n, tier + 1, true)) return;
        attempts -= wait;
        tier++;
      }
      const count = sample(attempts, RATE[2] * factor);
      if (count) give(itemId(form.n, 3), count);
    }
    if (byName[m.n]?.hasMob) draw(byName[m.n], kills, 1);
    const near = nearbyForms(m);
    let left = kills;
    near.forEach((form,i) => {
      const n = i === near.length - 1 ? left : sample(left, 1 / (near.length - i));
      draw(form, n, 0.5);
      left -= n;
    });
  }
  var oKill = window.killMob;
  window.killMob = function (idx) {
    var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null, was = !!(m && !m._dead);
    var r = oKill.apply(this, arguments);
    try {
      if (was && m._dead && enabled() && P() && !m.siegeEnemy && !m.pledgeEnemy && !m.trollPlayer && m.race !== '\u5efa\u7bc9') {
        var pm = partyMult();
        if (byName[m.n] && byName[m.n].hasMob) rollFor(byName[m.n], pm, m.n);
        var near = nearbyForms(m);
        if (near.length) rollFor(near[Math.floor(Math.random() * near.length)], pm * 0.5, m.n);
      }
    } catch (e) {}
    return r;
  };

  
  function totals(p) {
    var out = { hp: 0, mp: 0, stats: {} }, d = dex(p);
    forms.forEach(function (f) { var t = Math.min(3, d[f.n] || 0); if (!t) return; out.hp += 10 * t; var k = f.stat[0]; out.stats[k] = (out.stats[k] || 0) + (k === 'ac' ? -t : t); });
    series.forEach(function (sr) {
      if (!sr.forms.length) return;
      var minT = 3; sr.forms.forEach(function (n) { minT = Math.min(minT, d[n] || 0); });
      if (minT >= 1) { out.hp += 50; out.mp += 30; }
      if (minT >= 2) { out.stats.ac = (out.stats.ac || 0) - 2; out.stats.mr = (out.stats.mr || 0) + 2; }
      if (minT >= 3) ['extraDmg', 'extraHit', 'extraMp'].forEach(function (k) { out.stats[k] = (out.stats[k] || 0) + 2; });
    });
    return out;
  }
  if (typeof window.recomputeStats === 'function') {
    var oRe = window.recomputeStats;
    window.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try { var p = P(); if (p && p.d && enabled()) { var t = totals(p); Object.keys(t.stats).forEach(function (k) { p.d[k] = (Number(p.d[k]) || 0) + t.stats[k]; }); } } catch (e) {}
      return r;
    };
  }
  if (window.__afkMaxAdd && window.__afkMaxAdd.add) window.__afkMaxAdd.add(function (p) {
    if (!enabled() || !p || !p.polyDex) return; var t = totals(p); p.mhp = (p.mhp || 0) + t.hp; p.mmp = (p.mmp || 0) + t.mp;
  });

  
  var enc = function (x) { return encodeURIComponent(x); };
  window.__afkThumbErr = window.__afkThumbErr || function (img) {
    var l = (img.getAttribute('data-fb') || '').split('|').filter(Boolean);
    if (l.length) { img.src = l.shift(); img.setAttribute('data-fb', l.join('|')); } else { img.onerror = null; img.style.visibility = 'hidden'; }
  };
  
  
  var fitCache = Object.create(null);
  window.__afkThumbFit = window.__afkThumbFit || function (img) {
    var key = img.getAttribute('src'), W = 64, H = 66, bb = fitCache[key];
    if (!bb) {
      bb = { x: 0, y: 0, w: img.naturalWidth, h: img.naturalHeight };
      try {
        
        var w0 = img.naturalWidth, h0 = img.naturalHeight, k = Math.min(1, 96 / Math.max(w0, h0)), w = Math.max(1, Math.round(w0 * k)), h = Math.max(1, Math.round(h0 * k));
        var c = document.createElement('canvas'); c.width = w; c.height = h; var x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h);
        var d = x.getImageData(0, 0, w, h).data, l = w, r = -1, t = h, b = -1;
        for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) if (d[(yy * w + xx) * 4 + 3] > 40) { if (xx < l) l = xx; if (xx > r) r = xx; if (yy < t) t = yy; if (yy > b) b = yy; }
        if (r >= l && b >= t) bb = { x: l / k, y: t / k, w: (r - l + 1) / k, h: (b - t + 1) / k };
      } catch (e) {}
      fitCache[key] = bb;
    }
    var sc = Math.min(W / bb.w, H / bb.h, 2.5);
    img.style.cssText = 'position:absolute;max-width:none;transform:none;width:' + (img.naturalWidth * sc) + 'px;height:' + (img.naturalHeight * sc) + 'px;left:' + (W / 2 - (bb.x + bb.w / 2) * sc) + 'px;top:' + (H - (bb.y + bb.h) * sc) + 'px';
  };
  window.__afkFormThumb = window.__afkFormThumb || function (name, owned, extraCls) {
    var alias = (typeof MORPH_BATTLE_ALIAS !== 'undefined' && MORPH_BATTLE_ALIAS[name]) || name, pre = [];
    
    try {
      var pl = typeof player !== 'undefined' ? player : null, fd = typeof findPolyForm === 'function' ? findPolyForm(name) : null, form = fd && fd.form || { n: name };
      if (pl && typeof _actorBattleForm === 'function') {
        var fa = Object.create(pl); fa._faceD = 5; fa.buffs = { poly: 1 }; fa.poly = form; fa._setPoly = null; var bf = _actorBattleForm(fa, false);   
        if (bf && bf.base && (!/^class:/.test(bf.key || '') || form.classMorph || form.n === '\u590f\u7d0d')) { if (bf.wpn) pre.push(bf.base + bf.wpn + '_idle_0.png'); pre.push(bf.base + 'idle_0.png'); }
      }
    } catch (e) {}
    
    var ANIM = { '\u55ac': '\u55ac', '\u62c9\u66fc\u65af': '\u9577\u8001\uff0e\u62c9\u66fc\u65af', '\u5b89\u8fea\u65af': '\u9577\u8001\uff0e\u5b89\u8fea\u65af', '\u827e\u8fea\u723e': '\u9577\u8001\uff0e\u827e\u8fea\u723e', '\u6b50\u59c6\u88dd\u7532\u5175': '\u6b50\u59c6\u88dd\u7532\u5175', '\u58ae\u843d\u7684\u53f8\u796d': '\u58ae\u843d\u7684\u53f8\u796d(\u4e00\u968e)' };
    var post = [];
    if (ANIM[name]) post.push('assets/anim/' + enc(ANIM[name]) + '/idle_0.png', 'assets/anim/' + enc(ANIM[name]) + '/attack_0.png');
    post.push('assets/anim/' + enc(name) + '/idle_0.png');
    try {
      var pl2 = typeof player !== 'undefined' ? player : null;
      if (pl2 && typeof _classForm === 'function') { var cf = _classForm({ avatar: pl2.avatar, cls: pl2.cls, eq: pl2.eq, _faceD: 5 }, false); if (cf && cf.base) post.push(cf.base + (cf.wpn ? cf.wpn + '_idle_0.png' : 'idle_0.png')); }
    } catch (e) {}
    
    var mobDir = null; try { mobDir = typeof _animDir === 'function' ? _animDir(name) : name; } catch (e) { mobDir = name; }
    
    var renamedFoe = !!(window.__afkKnightNames && window.__afkKnightNames.isRenamed(name));
    var face = (!renamedFoe && (typeof MOB_ANIM_NAMES === 'undefined' || MOB_ANIM_NAMES.has(name))) ? ['assets/anim/' + enc(mobDir) + '/idle_0.png'] : [];
    if (typeof MOB_ANIM_NAMES !== 'undefined' && !face.length && MOB_ANIM_NAMES.has(alias)) face.push('assets/anim/' + enc(typeof _animDir === 'function' ? _animDir(alias) : alias) + '/idle_0.png');
    
    if (typeof MORPH_ANIM_3DIR !== 'undefined' && MORPH_ANIM_3DIR.has(alias)) face.push('assets/morphanim/' + enc(alias + '2') + '/idle_0.png');
    var list = face.concat(pre).concat(['assets/morphanim/' + enc(alias) + '/idle_0.png', 'assets/morphanim/' + enc(name) + '/idle_0.png', 'assets/morph/' + enc(name) + '.jpg', 'assets/morph/' + enc(alias) + '.jpg'], post);
    list = list.filter(function (x, i) { return list.indexOf(x) === i; });
    var first = list.shift();
    return '<span class="afk-th' + (extraCls ? ' ' + extraCls : '') + '"><img alt="" src="' + first + '" data-fb="' + list.join('|') + '" class="' + (owned ? '' : 'card-silhouette') + '" onload="__afkThumbFit(this)" onerror="__afkThumbErr(this)"></span>';
  };
  
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function render(host) {
    if (!host || !enabled()) return; var p = P(); if (!p) return;
    var old = host.querySelector('#afk-poly-codex'); if (old) old.remove();
    var d = dex(p), t = totals(p), reg = [0, 0, 0];
    forms.forEach(function (f) { var v = d[f.n] || 0; for (var i = 0; i < v; i++) reg[i]++; });
    var box = document.createElement('section'); box.id = 'afk-poly-codex'; box.className = 'afk-ca-panel';
    var statTxt = Object.keys(t.stats).map(function (k) { var nm = (STATS.find(function (s) { return s[0] === k; }) || [k, k])[1]; var v = t.stats[k]; return nm + ' ' + (k === 'ac' ? '+' + (-v) : (v > 0 ? '+' : '') + v); });
    var h = '<h3>\u8b8a\u8eab\u6536\u96c6\u518a</h3><p class="afk-lore">\u5012\u4e0b\u7684\u9b54\u7269\u6703\u7559\u4e0b\u4e00\u7e37\u5f62\u8c8c\u3002\u6536\u96c6\u5b83\u5011\uff0c\u6709\u4e00\u5929\u4f60\u4e5f\u80fd\u501f\u7528\u90a3\u4efd\u529b\u91cf\u3002</p><p>\u6253\u602a\u6703\u6389\u843d\u8b8a\u8eab\u5361\uff0c\u540c\u4e00\u6b3e\u4f9d\u9752\u9285 \u2192 \u9285 \u2192 \u9435\u767b\u9304\uff1b\u767b\u9304\u524d\u4e00\u968e\u624d\u6703\u6389\u4e0b\u4e00\u968e\uff0c\u4e0d\u5fc5\u7b49\u5176\u4ed6\u6b3e\u6536\u9f4a\u3002\u9435\u5361\u767b\u9304 5 \u7a2e\u5f8c\u958b\u653e\u795e\u8a71\u8b8a\u8eab\u5361\u518a\u3002</p>'
      + '<div>\u9752\u9285 <b>' + reg[0] + '</b>\uff0f\u9285 <b>' + reg[1] + '</b>\uff0f\u9435 <b>' + reg[2] + '</b>\uff08\u5171 ' + forms.length + ' \u7a2e\uff09</div>'
      + '<div style="color:#86efac">\u76ee\u524d\u52a0\u6210\uff1a\u6700\u5927 HP +' + t.hp + '\u3001\u6700\u5927 MP +' + t.mp + (statTxt.length ? '\u3001' + statTxt.join('\u3001') : '') + '</div>';
    series.forEach(function (sr) {
      var minT = 3; sr.forms.forEach(function (n) { minT = Math.min(minT, d[n] || 0); });
      h += '<details' + (sr.forms.some(function (n) { return d[n]; }) ? ' open' : '') + '><summary><b>' + esc(sr.n) + '</b>\u3000\u7cfb\u5217\uff1a' + (minT >= 3 ? '\u5168\u9435' : minT >= 2 ? '\u5168\u9285' : minT >= 1 ? '\u5168\u9752\u9285' : '\u672a\u5b8c\u6210') + '</summary><div class="afk-pc-grid">';
      sr.forms.forEach(function (n) {
        var v = d[n] || 0, f = byName[n];
        h += '<div class="afk-pc-tile t' + v + '" title="' + esc(n) + '\uff1a' + esc(f.stat[1]) + ' +' + v + '\u3001HP +' + (10 * v) + '">' + window.__afkFormThumb(n, v > 0)
          + '<b>' + (v ? esc(n) : '\uff1f\uff1f\uff1f') + '</b><small>' + (v ? TIER_N[v - 1] + '\u5361' : '\u672a\u767b\u9304') + '</small></div>';
      });
      h += '</div></details>';
    });
    h += '<p>\u7cfb\u5217\u52a0\u6210\uff1a\u5168\u90e8\u9752\u9285 HP +50\u3001MP +30\uff1b\u5168\u90e8\u9285 \u9632\u79a6 +2\u3001\u9b54\u9632 +2\uff1b\u5168\u90e8\u9435 \u984d\u5916\u50b7\u5bb3\u3001\u547d\u4e2d\u3001\u9b54\u6cd5\u9ede\u6578\u5404 +2\u3002</p>';
    box.innerHTML = h; host.appendChild(box);
  }
  var st = document.createElement('style'); st.textContent = '.afk-pc-grid{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;justify-content:flex-start}#afk-poly-codex details{margin:6px 0}#afk-poly-codex summary{cursor:pointer}'
    + '.afk-th{position:relative;display:block;width:64px;height:68px;overflow:hidden;margin:0 auto}.afk-th img{position:absolute;left:50%;top:50%;height:210%;max-width:none;transform:translate(-50%,-50%);image-rendering:pixelated}.afk-th img.fit{left:0;top:0;width:100%;height:100%;transform:none;object-fit:contain}'
    + '.afk-pc-tile,.afk-cb-tile{position:relative;width:88px;padding:4px 3px 5px;text-align:center;border:1px solid #4e3526;border-radius:.25rem;background:linear-gradient(180deg,#2b2830,#211f26)}'
    + '.afk-pc-tile b,.afk-cb-tile b{display:block;font-size:11.5px;line-height:1.25;color:#ece6dc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.afk-pc-tile small,.afk-cb-tile small{display:block;font-size:10.5px;color:#a39a8e}'
    + '.afk-pc-tile.t0 b{color:#6b645c}.afk-pc-tile.t1{border-color:#aa8353}.afk-pc-tile.t2{border-color:#bf8065}.afk-pc-tile.t2 small{color:#e3a083}.afk-pc-tile.t3{border-color:#8fa6b9;box-shadow:inset 0 0 8px rgba(164,189,211,.18)}.afk-pc-tile.t3 small{color:#c0d2df}';
  st.textContent += '.c-pcard-bronze{color:#c8a173}.c-pcard-copper{color:#e3a083}.c-pcard-iron{color:#c0d2df}.afk-pc-tile.t1 small{color:#c8a173}';
  document.head.appendChild(st);

  
  window.collectionOpenPoly = function () {
    try { if (typeof leaveCollectionPanelForBook === 'function') leaveCollectionPanelForBook(); else if (typeof closeCollectionPanel === 'function') closeCollectionPanel(); } catch (e) {}
    var ov = document.getElementById('afk-poly-book');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'afk-poly-book';
      ov.className = 'fixed inset-0 bg-black/70 flex items-center justify-center p-4'; ov.style.zIndex = '9000';
      ov.innerHTML = '<div class="w-full max-w-4xl flex flex-col bg-slate-900/95 rounded-2xl border-2 border-fuchsia-700/60 overflow-hidden" style="max-height:calc(100dvh - 32px)">'
        + '<div class="flex items-center justify-between px-5 py-3 border-b border-slate-700 bg-gradient-to-b from-[#3a1230] to-[#1e0b1a]"><h2 class="text-2xl font-bold text-fuchsia-200">\ud83e\udd8b \u8b8a\u8eab\u6536\u85cf</h2>'
        + '<button type="button" class="btn px-3 py-1.5 bg-slate-700 hover:bg-slate-600 border-slate-500 text-slate-200 font-bold" data-close>\u2715</button></div>'
        + '<div data-body class="p-4 overflow-y-auto" style="overscroll-behavior:contain"></div></div>';
      ov.addEventListener('click', function (e) { if (e.target === ov || e.target.hasAttribute('data-close')) ov.remove(); });
      document.body.appendChild(ov);
    }
    var body = ov.querySelector('[data-body]'); body.innerHTML = '';
    try { render(body); } catch (e) { body.insertAdjacentHTML('beforeend', '<p>\u8b8a\u8eab\u6536\u96c6\u518a\u8f09\u5165\u5931\u6557\u3002</p>'); }
    try { if (window.AFK_CARD_CODEX && window.AFK_CARD_CODEX.renderBook) window.AFK_CARD_CODEX.renderBook(body); } catch (e) {}
  };
  try {
    var cp = document.querySelector('#collection-panel .flex.flex-col.gap-3');
    if (cp && !document.getElementById('afk-coll-poly')) {
      var bt = document.createElement('button'); bt.id = 'afk-coll-poly'; bt.type = 'button'; bt.className = 'btn py-5 text-xl font-bold';
      bt.style.cssText = 'background: linear-gradient(135deg, #2e1065, #7c3aed); color: #ede9fe; border-color: #a78bfa;';
      bt.textContent = '\ud83e\udd8b \u8b8a\u8eab'; bt.onclick = function () { window.collectionOpenPoly(); };
      cp.appendChild(bt);
    }
  } catch (e) {}

  
  
  function polyCatchup(name, w) {
    var f = byName[name]; if (!enabled() || !P() || !f || !(w > 0)) return 0;
    var a = w / RATE[0], n = Math.floor(a); if (Math.random() < a - n) n++;
    if (!(n > 0)) return 0;
    var t0 = tierOf(f.n), tier = t0, got = 0;
    while (n > 0 && tier < 3) {
      var wait = 1 + Math.floor(Math.log1p(-Math.random()) / Math.log1p(-RATE[tier]));
      if (wait > n || !register(f.n, tier + 1, true)) { n = 0; break; }
      n -= wait; tier++;
    }
    if (n > 0 && tier >= 3) {
      var lam = n * RATE[2], k = 0;
      if (lam > 30) k = Math.round(lam + Math.sqrt(lam) * (Math.random() + Math.random() + Math.random() - 1.5) * 2); else { var L = Math.exp(-lam), pp = 1; do { k++; pp *= Math.random(); } while (pp > L); k--; }
      got = Math.max(0, Math.min(n, k));
      if (got > 0) { try { if (typeof gainItem === 'function') gainItem(itemId(f.n, 3), got, true); } catch (e) {} }   
    }
    if (tier > t0) log('<span class="text-pink-300 font-bold">\u639b\u6a5f\u671f\u9593\uff0c\u6536\u96c6\u518a\u4e0a\u300c' + f.n + '\u300d\u767b\u9304\u5230' + TIER_N[tier - 1] + '\u5361\u3002</span>');
    if (got > 0) log('<span class="text-pink-200">\u639b\u6a5f\u671f\u9593\u53e6\u5916\u62ff\u5230\u300c' + f.n + ' \u8b8a\u8eab\u9435\u5361\u300d×' + got + '\u3002</span>');
    return tier - t0 + got;
  }
  window.__afkPolyCatchup = polyCatchup;

  window.AFK_POLY_CODEX = { forms: forms, series: series, itemId: itemId, tierOf: tierOf, goldCount: goldCount, register: register, totals: totals, render: render, rollFor: rollFor, rollTwistedBatch: rollTwistedBatch, partyMult: partyMult, enabled: enabled };
  console.log('[AFK-poly-codex] \u5df2\u555f\u7528\uff1a\u8b8a\u8eab\u6536\u96c6\u518a ' + forms.length + ' \u7a2e\uff08' + noMob.length + ' \u7a2e\u7531\u540c\u7b49\u7d1a\u602a\u7269\u6389\u843d\uff09');
})();

}catch(e){try{console.error("[pack] afk-poly-codex.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  var A = function () { return window.AFK_CARD_ASCENSION; };
  var enabled = function () { return !!A() && (!T || T.enabled('card-ascension')); };
  if (!A()) { console.warn('[AFK-card-codex] \u627e\u4e0d\u5230\u9ad8\u968e\u8b8a\u8eab\u5361\u7cfb\u7d71\uff0c\u7565\u904e'); return; }
  var TIERS = ['mythic', 'celestial', 'spacetime'];
  var RES = ['resFire', 'resWater', 'resWind', 'resEarth', 'resNone'];
  var STAR_RES = 1, FULL_RES = 3, RES_CAP = 300;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  
  var bonusOf = function (p) {
    var a = A(); if (!a || !p) return { total: 0, lit: 0, full: 0, stars: 0 };
    var total = 0, lit = 0, full = 0, stars = 0;
    TIERS.forEach(function (t) { (a.catalog[t] || []).forEach(function (row) {
      if (!a.owned(row.id, p)) return;
      lit++; var s = Math.min(7, a.starsOf(row.id, p)); stars += s;
      total += s * STAR_RES + (s >= 7 ? FULL_RES : 0); if (s >= 7) full++;
    }); });
    
    var stats = {}, hp = 0, add = function (k, v) { stats[k] = (stats[k] || 0) + v; };
    var PER = { mythic: { hp: 20 }, celestial: { hp: 40, extraDmg: 1 }, spacetime: { hp: 60, extraDmg: 1, extraHit: 1 } };
    var HALF = { mythic: 2, celestial: 3, spacetime: 5 }, FULL = { mythic: 3, celestial: 5, spacetime: 8 };
    TIERS.forEach(function (t) {
      var rows = a.catalog[t] || [], n = rows.filter(function (row) { return a.owned(row.id, p); }).length;
      Object.keys(PER[t]).forEach(function (k) { if (k === 'hp') hp += PER[t].hp * n; else add(k, PER[t][k] * n); });
      if (rows.length && n >= Math.ceil(rows.length / 2)) { add('extraDmg', HALF[t]); add('extraHit', HALF[t]); }
      if (rows.length && n >= rows.length) { add('extraDmg', FULL[t]); add('extraHit', FULL[t]); add('extraMp', FULL[t]); }
    });
    var raw = total; total = Math.min(RES_CAP, total);
    return { total: total, raw: raw, cap: RES_CAP, lit: lit, full: full, stars: stars, stats: stats, hp: hp };
  };
  if (window.__afkMaxAdd && window.__afkMaxAdd.add) window.__afkMaxAdd.add(function (p) { if (!enabled() || !p || !p.cardAscension) return; var b = bonusOf(p); if (b.hp) p.mhp = (p.mhp || 0) + b.hp; });
  if (typeof window.recomputeStats === 'function') {
    var oRe = window.recomputeStats;
    window.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = P(); if (p && p.d && enabled()) { var bo = bonusOf(p), b = bo.total; if (b) RES.forEach(function (k) { p.d[k] = (Number(p.d[k]) || 0) + b; }); Object.keys(bo.stats).forEach(function (k) { p.d[k] = (Number(p.d[k]) || 0) + bo.stats[k]; }); }
      } catch (e) {}
      return r;
    };
  }
  
  var RULE_TXT = { mythic: '\u795e\u8a71', celestial: '\u5929\u4e0a', spacetime: '\u6642\u7a7a' };
  var COLOR = { mythic: '#fb923c', celestial: '#fde68a', spacetime: '#c4b5fd' };
  var starStr = function (n) { var s = ''; for (var i = 0; i < 7; i++) s += i < n ? '\u2605' : '\u2606'; return s; };
  function isOpen(p) {
    if (!p || !enabled()) return false;
    var a = A(), book = window.AFK_POLY_CODEX;
    return (!!book && book.goldCount(p) >= 5) || TIERS.some(function (tier) {
      return a.catalog[tier].some(function (row) { return a.owned(row.id, p); });
    });
  }
  function renderBook(host) {
    if (!host || !enabled()) return;
    var p = P(); if (!p) return;
    var old = host.querySelector('#afk-codex'); if (old) old.remove();
    var a = A(), b = bonusOf(p), all = 0; TIERS.forEach(function (t) { all += (a.catalog[t] || []).length; });
    var box = document.createElement('section'); box.id = 'afk-codex'; box.className = 'afk-ca-panel';
    if (!isOpen(p)) { var gold = window.AFK_POLY_CODEX ? window.AFK_POLY_CODEX.goldCount(p) : 0; box.innerHTML = '<h3>\u795e\u8a71\u8b8a\u8eab\u5361\u518a</h3><p class="afk-lore">\u5361\u518a\u7684\u5c01\u6263\u4ecd\u7dca\u9589\u8457\uff0c\u4f3c\u4e4e\u5728\u7b49\u5f85\u51b7\u9435\u7684\u9470\u5319\u3002</p><p>\u8b8a\u8eab\u6536\u96c6\u518a\u7684\u9435\u5361\u767b\u9304\u6eff 5 \u7a2e\u5f8c\u958b\u653e\u67e5\u770b\uff08\u76ee\u524d ' + gold + '/5\uff09\u3002</p>'; host.appendChild(box); return; }
    var h = '<h3>\u8b8a\u8eab\u5361\u518a</h3><p class="afk-lore">\u6bcf\u4e00\u9801\u90fd\u5c01\u8457\u4e00\u6bb5\u50b3\u8aaa\u3002\u7ffb\u958b\u5b83\u7684\u4eba\uff0c\u7d42\u5c07\u6210\u70ba\u50b3\u8aaa\u7684\u4e00\u90e8\u5206\u3002</p><p>\u53d6\u5f97\u9ad8\u968e\u8b8a\u8eab\u5361\u6703\u9ede\u4eae\u5361\u518a\uff1b\u540c\u4e00\u5f35\u518d\u53d6\u5f97\u53ef\u5347\u661f\uff08\u6700\u591a 7 \u661f\uff09\u3002\u6bcf\u9846\u661f\u4e94\u7a2e\u5c6c\u6027\u6297\u6027 +1\uff0c\u6eff 7 \u661f\u518d +3\uff1b\u6574\u672c\u5408\u8a08\u6700\u591a +300\u3002</p>'
      + '<div>\u9ede\u4eae <b>' + b.lit + '</b>/' + all + '\u3000\u7e3d\u661f\u6578 <b>' + b.stars + '</b>\u3000\u6eff\u661f ' + b.full + '\u3000\u76ee\u524d\u52a0\u6210\uff1a\u4e94\u7a2e\u5c6c\u6027\u6297\u6027\u5404 <b style="color:#86efac">+' + b.total + '</b>' + (b.raw > b.cap ? '\uff08\u5df2\u9054\u4e0a\u9650 ' + b.cap + '\uff09' : '') + '\u3001\u6700\u5927 HP +' + b.hp + Object.keys(b.stats).map(function (k) { return '\u3001' + ({ extraDmg: '\u984d\u5916\u50b7\u5bb3', extraHit: '\u984d\u5916\u547d\u4e2d', extraMp: '\u984d\u5916\u9b54\u6cd5\u9ede\u6578' }[k] || k) + ' +' + b.stats[k]; }).join('') + '</div>'
      + '<p>\u6536\u96c6\u52a0\u6210\uff1a\u6bcf\u5f35\u795e\u8a71 HP +20\uff1b\u5929\u4e0a HP +40\u3001\u984d\u5916\u50b7\u5bb3 +1\uff1b\u6642\u7a7a HP +60\u3001\u984d\u5916\u50b7\u5bb3 +1\u3001\u984d\u5916\u547d\u4e2d +1\u3002\u540c\u4e00\u968e\u6536\u96c6\u4e00\u534a\u3001\u5168\u90e8\u6536\u96c6\u518d\u5404\u52a0\u984d\u5916\u50b7\u5bb3\u8207\u547d\u4e2d\uff08\u795e\u8a71 +2\uff0f+3\u3001\u5929\u4e0a +3\uff0f+5\u3001\u6642\u7a7a +5\uff0f+8\uff1b\u5168\u6536\u53e6\u52a0\u540c\u503c\u984d\u5916\u9b54\u6cd5\u9ede\u6578\uff09\u3002</p>';
    TIERS.forEach(function (t) {
      var rows = a.catalog[t] || [], lit = rows.filter(function (row) { return a.owned(row.id, p); }).length;
      h += '<h3 style="color:' + COLOR[t] + '">' + RULE_TXT[t] + '\u5361 <small style="color:#a39a8e;font-weight:normal">' + lit + '\uff0f' + rows.length + '</small></h3><div class="afk-cb-grid">';
      rows.forEach(function (row) {
        var on = a.owned(row.id, p), s = on ? Math.min(7, a.starsOf(row.id, p)) : 0, se = on && a.sealed && a.sealed(row.id, p);
        var nm = row.n.replace(/^[^\u30fb]+\u30fb/, ''), base = row.n;   
        h += '<div class="afk-cb-tile ' + t + (on ? '' : ' off') + '" title="' + esc(row.n + '\n' + (row.desc || '')) + '">'
          + (window.__afkFormThumb ? window.__afkFormThumb(base, on) : '')
          + '<b>' + esc(nm) + '</b><small class="st">' + (on ? starStr(s).replace(/\u2606/g, '<i>\u2606</i>') : '\u672a\u9ede\u4eae') + '</small>'
          + (se ? '<small style="color:#f87171">\u5c01\u5370\u4e2d</small>' : '') + '</div>';
      });
      h += '</div>';
    });
    
    var zs = a.catalog.samsara || [];
    if (zs.length) {
      var st = a.status(p).tiers.filter(function (x) { return x.tier === 'samsara'; })[0];
      h += '<h3 style="color:#fcd34d">\u8056\u8863\uff08\u5341\u4e8c\u661f\u5ea7\uff09</h3><p class="afk-lore">\u7576\u5341\u56db\u6bb5\u6642\u7a7a\u90fd\u88ab\u6536\u9032\u5361\u518a\uff0c\u5929\u4e0a\u5341\u4e8c\u5bae\u7684\u661f\u5149\u4fbf\u6703\u964d\u81e8\uff0c\u5316\u70ba\u62ab\u5728\u8eab\u4e0a\u7684\u8056\u8863\u3002</p>';
      var anyCloth = zs.some(function (r0) { return a.owned(r0.id, p); });   
      if (!st || !st.unlocked) h += '<p>\u6536\u96c6\u5168\u90e8\u6642\u7a7a\u8b8a\u8eab\u5f8c\u958b\u653e\u5408\u6210\uff08\u5c01\u5370\u7684\u4e5f\u7b97\uff09\u3002' + (anyCloth ? '\u4f60\u5df2\u7d93\u6709\u5e2d\u7433\u7559\u4e0b\u7684\u8056\u8863\uff1a\u7528\u8b8a\u5f62\u5377\u8ef8\u6216\u8b8a\u5f62\u63a7\u5236\u6212\u6307\uff0c\u5728\u300c\u9078\u64c7\u8b8a\u8eab\u300d\u7684\u300c\u8056\u8863\u300d\u5206\u9801\u5c31\u80fd\u7a7f\u4e0a\u3002' : '') + '</p>';
      if ((st && st.unlocked) || anyCloth) { var cd = a.samsaraCd ? a.samsaraCd(p) : 0, ft = Math.floor(((p.cardAscension && p.cardAscension.samsaraFight) || 0) / 600);
        h += '<p>\u7f3a\u9ede\uff1a\u6c92\u56de\u5b89\u5168\u5340\uff08\u6751\u838a\uff09\u9023\u7e8c\u6230\u9b25 30 \u5206\u9418\u6703\u89e3\u9664\u8b8a\u8eab\uff0c\u51b7\u537b 30 \u5206\u9418\uff0c\u51b7\u537b\u4e2d\u4e0d\u80fd\u8b8a\u8eab\u8056\u8863\u3002' + (cd > 0 ? '<b style="color:#f87171">\u51b7\u537b\u4e2d\uff0c\u5269 ' + Math.floor(cd / 60000) + ' \u5206 ' + Math.ceil(cd % 60000 / 1000) + ' \u79d2</b>' : '\u76ee\u524d\u9023\u7e8c\u6230\u9b25 ' + ft + '/30 \u5206\u9418') + '</p>'; }
      if ((st && st.unlocked) || anyCloth) {
        h += '<div class="afk-cb-grid">';
        zs.forEach(function (row) {
          var on = a.owned(row.id, p), se = on && a.sealed(row.id, p), nm = row.n.replace(/^[^\u30fb]+\u30fb/, '');
          var cp=window.LineageClothProgression,clothLabel=on?(cp?cp.label(p,row.id)+(cp.canWear(row.id,p)?'\u30fb'+(se?'\u5c01\u5370\u4e2d':'\u5df2\u89e3\u9664\u5c01\u5370'):''):(se?'\u5c01\u5370\u4e2d':'\u5df2\u89e3\u9664\u5c01\u5370')):'\u672a\u53d6\u5f97';
          h += '<div class="afk-cb-tile samsara' + (on ? '' : ' off') + '" title="' + esc(row.n + '\n\u7279\u6b8a\u80fd\u529b\uff1a' + (row.special || '') + '\uff08\u89e3\u9664\u5c01\u5370\u5f8c\u751f\u6548\uff1b\u526f\u672c\u5167\u56de\u5230\u5c01\u5370\u578b\u614b\u3001\u6c92\u6709\u7279\u6b8a\u80fd\u529b\uff09') + '">'
            + (window.__afkClothThumb ? window.__afkClothThumb(row.n, on && !se, p) : window.__afkFormThumb ? window.__afkFormThumb(row.n, on) : '')   
            + '<b>' + esc(nm) + '</b><small style="color:' + (on ? (se ? '#fca5a5' : '#fde047') : '#7a7168') + '">' + esc(clothLabel) + '</small>'
            + (on && !se && window.__afkClothStarTxt ? '<small style="color:#fbbf24;letter-spacing:1px">' + window.__afkClothStarTxt(row.id, p) + '</small>' : '') + '</div>';   
        });
        h += '</div>';
      }
    }
    box.innerHTML = h; host.appendChild(box);
  }

  
  try {
    var town = DB.towns && DB.towns.town_gludio;
    if (town && Array.isArray(town.npcs) && !town.npcs.some(function (x) { return x.id === 'npc_zhihuan'; })) {
      town.npcs.push({ id: 'npc_zhihuan', n: '\u81f3\u5e7b\u8005', title: '\u8b8a\u8eab\u5361\u518a', type: 'cardcodex',
        d: '\u81ea\u7a31\u898b\u904e\u4e16\u9593\u4e00\u5207\u5f62\u8c8c\u7684\u5e7b\u8853\u58eb\u3002\u4ed6\u6536\u85cf\u8457\u8b8a\u8eab\u5361\u518a\uff0c\u4e5f\u80fd\u628a\u5361\u7247\u7684\u9b42\u5f71\u7194\u9444\u6210\u795e\u8a71\u3001\u5929\u4e0a\u3001\u6642\u7a7a\u8207\u8056\u8863\u4e4b\u5f62\u3002' });
    }
    if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED.npc_zhihuan) NPC_SPR_FIXED.npc_zhihuan = '902';
  } catch (e) {}
  function openNpc(host) {
    if (!host) return;
    
    Array.prototype.slice.call(host.children).forEach(function (c) { if (/\u7cfb\u7d71\u5efa\u7f6e\u4e2d/.test(c.textContent || '')) c.remove(); });
    if (!host.querySelector('#afk-zhihuan-intro')) host.insertAdjacentHTML('afterbegin', '<p id="afk-zhihuan-intro" class="afk-lore">\u300c\u4e16\u9593\u6bcf\u4e00\u7a2e\u5f62\u8c8c\uff0c\u6211\u90fd\u898b\u904e\uff1b\u4f60\u60f3\u501f\u7528\u54ea\u4e00\u7a2e\uff1f\u300d\u2014\u2014\u81f3\u5e7b\u8005</p>');
    var a = A();
    try { if (window.AFK_POLY_CODEX) window.AFK_POLY_CODEX.render(host); } catch (e) {}
    try { if (typeof a.renderSynth === 'function') a.renderSynth(host); } catch (e) {}
    var acts = document.createElement('div'); acts.className = 'afk-ca-actions'; acts.id = 'afk-codex-actions';
    var p = P(), choice = p && (p.inv || []).find(function (i) { return i && i.id === 'afk_card_celestial_choice' && !i.lock; });
    if (choice) { var cb = document.createElement('button'); cb.type = 'button'; cb.className = 'btn'; cb.textContent = '\u4f7f\u7528\u5929\u4e0a\u5361\u81ea\u9078\uff08\u9ede\u4eae\uff0f\u5347\u661f\uff09'; cb.onclick = function () { a.openChoice(choice.uid); }; acts.appendChild(cb); }
    var anyC = p && (p.inv || []).find(function (i) { return i && i.id === 'afk_card_mst_choice' && !i.lock; });
    if (anyC) { var cb2 = document.createElement('button'); cb2.type = 'button'; cb2.className = 'btn'; cb2.textContent = '\u4f7f\u7528\u8b8a\u8eab\u5361\u81ea\u9078\uff08\u795e\u8a71\uff0f\u6642\u7a7a\uff0f\u5929\u4e0a\uff09'; cb2.onclick = function () { a.openChoice(anyC.uid); }; acts.appendChild(cb2); }
    if (acts.children.length) host.appendChild(acts);
    renderBook(host);
  }
  if (typeof window.interactNPC === 'function') {
    var oNpc = window.interactNPC;
    window.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      if (enabled() && npcId === 'npc_zhihuan') { try { openNpc(document.getElementById('interaction-content')); } catch (e) { console.warn('[AFK-card-codex]', e); } }
      return r;
    };
  }
  var cbStyle = document.createElement('style');
  cbStyle.textContent = '.afk-cb-grid{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}.afk-cb-tile .st{color:#fde047;letter-spacing:-1px}.afk-cb-tile .st i{font-style:normal;color:#5c554e}'
    + '.afk-cb-tile.mythic{border-color:#9a651c}.afk-cb-tile.celestial{border-color:#c6a85d}.afk-cb-tile.spacetime{border-color:#6856d5}.afk-cb-tile.samsara{border-color:#f59e0b;box-shadow:inset 0 0 8px rgba(245,158,11,.18)}'
    + '.afk-cb-tile.off{border-color:#3a2c24;box-shadow:none}.afk-cb-tile.off b{color:#6b645c}';
  document.head.appendChild(cbStyle);
  window.AFK_CARD_CODEX = { bonusOf: bonusOf, isOpen: isOpen, renderBook: renderBook, openNpc: openNpc };
  console.log('[AFK-card-codex] \u5df2\u555f\u7528\uff1a\u8b8a\u8eab\u5361\u518a\uff08\u9ede\u4eae\uff0f\u5347\u661f\uff09\u3001\u71c3\u67f3\u6751\u81f3\u5e7b\u8005');
})();

}catch(e){try{console.error("[pack] afk-card-codex.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var PX = function () { return window.__afkClothPx || 3; };   
  var f = function (v) { return (Math.round(v * 10) / 10).toString(); };
  var GOLD = 'url(#ZZ-g)', GOLD2 = 'url(#ZZ-h)', LINE = '#6b3f08';
  var MIN = 0;   
  var defs = function () {
    return '<defs><linearGradient id="ZZ-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#f8cf55"/><stop offset="1" stop-color="#b9781a"/></linearGradient>'
      + '<linearGradient id="ZZ-h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#e2a92f"/></linearGradient>'
      + '<linearGradient id="ZZ-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf5"/><stop offset="1" stop-color="#cfc8b4"/></linearGradient>'
      + '<linearGradient id="ZZ-s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d1d5db"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#9ca3af"/></linearGradient>'
      + '<linearGradient id="ZZ-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0f7ff"/><stop offset="1" stop-color="#38bdf8"/></linearGradient></defs>';
  };
  var mirror = function (inner) { return '<g>' + inner + '</g><g transform="scale(-1 1)">' + inner + '</g>'; };
  var path = function (d, fill, sw, extra) { return '<path d="' + d + '" fill="' + (fill || GOLD) + '" stroke="' + LINE + '" stroke-width="' + f(Math.max(sw || 1, MIN * .3)) + '" stroke-linejoin="round"' + (extra || '') + '/>'; };
  var line = function (d, w, c) { return '<path d="' + d + '" fill="none" stroke="' + (c || GOLD) + '" stroke-width="' + f(Math.max(w, MIN)) + '" stroke-linecap="round"/>'; };
  
  var thick = function (d, w) { if (MIN) return line(d, Math.max(w * 1.3, MIN * 1.7), '#e8b545');     return line(d, w + 2.4, LINE) + line(d, w, GOLD2); };
  var ring = function (cx, cy, r, w, c, dash) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="' + f(Math.max(w, MIN)) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; };
  var rot = function (a, cx, cy) { return 'rotate(' + f(a) + ' ' + cx + ' ' + cy + ')'; };
  var wave = function (p) { return Math.sin(p * Math.PI * 2); };
  
  var cape = function (a, b, h, fill, p, trim) {
    var s = wave(p || 0) * 3;
    var d = 'M' + f(-a) + ' -2 Q0 -8 ' + f(a) + ' -2 L' + f(b + s) + ' ' + f(h) + ' Q' + f(b * .5) + ' ' + f(h + 6) + ' 0 ' + f(h - 2) + ' Q' + f(-b * .5) + ' ' + f(h + 6) + ' ' + f(-b + s) + ' ' + f(h) + 'Z';
    return path(d, fill || 'url(#ZZ-c)', 1) + (trim === false ? '' : line('M' + f(-b + s) + ' ' + f(h) + ' Q' + f(-b * .5) + ' ' + f(h + 6) + ' 0 ' + f(h - 2) + ' Q' + f(b * .5) + ' ' + f(h + 6) + ' ' + f(b + s) + ' ' + f(h), 2.2, GOLD2));
  };
  var spiral = function (cx, cy, r0, turns, dir) {
    var pts = [], n = 40; for (var i = 0; i <= n; i++) { var t = i / n, a = dir * (t * turns * Math.PI * 2) - Math.PI / 2, r = r0 * (1 - t * .78); pts.push(f(cx + Math.cos(a) * r) + ' ' + f(cy + Math.sin(a) * r)); }
    return 'M' + pts.join(' L');
  };
  var feathers = function () {   
    var P = function (t) { var u = 1 - t; return [2 * u * t * 34 + t * t * 78, 2 * u * t * -62 + t * t * -70]; }, out = '';
    var layer = function (n, lenA, lenB, angA, angB, w, grad, shift) {
      for (var i = n - 1; i >= 0; i--) {
        var t = shift + (1 - shift) * i / (n - 1), r = P(t), a = (angA + (angB - angA) * i / (n - 1)) * Math.PI / 180, len = lenA + (lenB - lenA) * i / (n - 1);
        var tx = r[0] + Math.cos(a) * len, ty = r[1] + Math.sin(a) * len, nx = -Math.sin(a) * w, ny = Math.cos(a) * w, mx = r[0] + Math.cos(a) * len * .55, my = r[1] + Math.sin(a) * len * .55;
        out += path('M' + f(r[0] - nx * .5) + ' ' + f(r[1] - ny * .5) + ' Q' + f(mx - nx) + ' ' + f(my - ny) + ' ' + f(tx - nx * .35) + ' ' + f(ty - ny * .35) + ' Q' + f(tx + Math.cos(a) * 3) + ' ' + f(ty + Math.sin(a) * 3) + ' ' + f(tx + nx * .35) + ' ' + f(ty + ny * .35) + ' Q' + f(mx + nx) + ' ' + f(my + ny) + ' ' + f(r[0] + nx * .5) + ' ' + f(r[1] + ny * .5) + 'Z', grad, .9);
      }
    };
    layer(11, 40, 88, 100, -22, 9.5, GOLD, .12); layer(8, 22, 38, 92, -5, 8, GOLD2, .08);
    return out + thick('M0 0 Q34 -62 78 -70', 4.5);
  };
  
  var wingOf = function (shape, layers, arm, armFill) {
    arm = arm || [34, -62, 78, -70];
    var P = function (t) { var u = 1 - t; return [2 * u * t * arm[0] + t * t * arm[2], 2 * u * t * arm[1] + t * t * arm[3]]; }, out = '';
    layers.forEach(function (L) {
      for (var i = L.n - 1; i >= 0; i--) {
        var k = L.n > 1 ? i / (L.n - 1) : 0, t = L.shift + (1 - L.shift) * k, r = P(t), a = (L.angA + (L.angB - L.angA) * k) * Math.PI / 180, len = L.lenA + (L.lenB - L.lenA) * k, w = L.w;
        var cx = Math.cos(a), sy = Math.sin(a), nx = -sy * w, ny = cx * w, tx = r[0] + cx * len, ty = r[1] + sy * len;
        var at = function (q, side) { return [r[0] + cx * len * q + nx * side, r[1] + sy * len * q + ny * side]; };
        var P2 = function (v) { return f(v[0]) + ' ' + f(v[1]); };
        var fill = typeof L.fill === 'function' ? L.fill(i) : L.fill;
        if (shape === 'blade') {   
          out += path('M' + P2(at(0, -.35)) + ' L' + P2(at(.78, -.55)) + ' L' + f(tx) + ' ' + f(ty) + ' L' + P2(at(.78, .55)) + ' L' + P2(at(0, .35)) + 'Z', fill, .9)
            + path('M' + P2(at(.08, -.75)) + ' L' + P2(at(.14, -.75)) + ' L' + P2(at(.14, .75)) + ' L' + P2(at(.08, .75)) + 'Z', GOLD2, .7);
        } else if (shape === 'fin') {   
          out += path('M' + P2(at(0, -.4)) + ' Q' + P2(at(.55, -1.25)) + ' ' + P2(at(1, -.5)) + ' Q' + f(tx + cx * 4) + ' ' + f(ty + sy * 4) + ' ' + P2(at(1, .5)) + ' Q' + P2(at(.55, 1.25)) + ' ' + P2(at(0, .4)) + 'Z', fill, .9)
            + line('M' + f(r[0]) + ' ' + f(r[1]) + ' L' + f(tx) + ' ' + f(ty), 1.2, LINE);
        } else {   
          out += path('M' + P2(at(0, -.5)) + ' Q' + P2(at(.55, -1)) + ' ' + P2(at(1, -.35)) + ' Q' + f(tx + cx * 3) + ' ' + f(ty + sy * 3) + ' ' + P2(at(1, .35)) + ' Q' + P2(at(.55, 1)) + ' ' + P2(at(0, .5)) + 'Z', fill, .9);
        }
      }
    });
    var d = 'M0 0 Q' + arm[0] + ' ' + arm[1] + ' ' + arm[2] + ' ' + arm[3];
    return out + (armFill ? (MIN ? line(d, Math.max(5.8, MIN * 1.7), armFill) : line(d, 6.9, LINE) + line(d, 4.5, armFill)) : thick(d, 4.5));
  };
  var flapPair = function (p, right, left, amp, sc) {   
    var a = -(amp || 10) * (1 - Math.cos(p * Math.PI * 2)) / 2; sc = sc || .82;
    return '<g transform="scale(' + sc + ') ' + rot(a, 0, 0) + '">' + right + '</g><g transform="scale(' + (-sc) + ' ' + sc + ') ' + rot(a, 0, 0) + '">' + (left || right) + '</g>';
  };
  
  var ART = {
    aries: { frames: 6, dur: 1.8, draw: function (p) {   
      var wing = wingOf('feather', [{ n: 9, lenA: 38, lenB: 82, angA: 100, angB: -24, w: 9.5, fill: GOLD, shift: .12 }, { n: 6, lenA: 22, lenB: 34, angA: 92, angB: -4, w: 8, fill: GOLD2, shift: .08 }]);
      
      return flapPair(p, wing, null, 9, .8) + mirror(line(spiral(22, -58, 13, 1.5, 1), 7, '#efe6cc') + path('M6 -40 Q10 -54 20 -66 L25 -61 Q15 -50 12 -38Z', '#efe6cc'));    
    } },
    taurus: { frames: 6, dur: 1.8, draw: function (p) {   
      var plates = wingOf('fin', [{ n: 5, lenA: 40, lenB: 76, angA: 98, angB: -20, w: 15, fill: function (i) { return i % 2 ? GOLD2 : GOLD; }, shift: .12 }]);
      
      return flapPair(p, plates, null, 5, .8) + mirror(path('M6 -42 Q24 -46 34 -62 Q40 -74 36 -90 Q50 -72 46 -56 Q38 -38 10 -34Z', '#f1e7cf', 1.2));    
    } },
    gemini: { frames: 8, dur: 2.4, draw: function (p) {   
      var a = p * Math.PI * 2, dx = Math.cos(a) * 9, dy = Math.sin(a) * 2.5;
      var gold = wingOf('feather', [{ n: 9, lenA: 38, lenB: 82, angA: 100, angB: -24, w: 9.5, fill: GOLD, shift: .12 }, { n: 6, lenA: 22, lenB: 34, angA: 92, angB: -4, w: 8, fill: GOLD2, shift: .08 }]);
      var night = wingOf('feather', [{ n: 9, lenA: 38, lenB: 82, angA: 100, angB: -24, w: 9.5, fill: '#16204a', shift: .12 }, { n: 6, lenA: 22, lenB: 34, angA: 92, angB: -4, w: 8, fill: '#2e3f86', shift: .08 }], null, '#475a9e');
      return flapPair(p, gold, night, 9, .8) + ring(f(-dx), f(-44 - dy), 14, 3.5, GOLD2) + ring(f(dx), f(-44 + dy), 14, 3.5, '#3b4f9a');
    } },
    cancer: { frames: 6, dur: 1.6, draw: function (p) {   
      var o = (wave(p) + 1) * 4;
      var shell = wingOf('fin', [{ n: 5, lenA: 38, lenB: 66, angA: 100, angB: -10, w: 12, fill: function (i) { return i % 2 ? '#f59e0b' : GOLD; }, shift: .12 }]);
      var claw = '<g transform="' + rot(-o, 78, -70) + '">' + path('M74 -66 Q70 -96 90 -108 Q86 -90 92 -78Z') + '</g><g transform="' + rot(o, 78, -70) + '">' + path('M80 -72 Q104 -84 112 -106 Q116 -82 92 -66Z', GOLD2) + '</g>';
      return flapPair(p, shell + claw, null, 6, .74);
    } },
    leo: { frames: 6, dur: 1.5, draw: function (p) {   
      var wing = wingOf('blade', [{ n: 9, lenA: 36, lenB: 84, angA: 100, angB: -24, w: 8, fill: function (i) { return i % 2 ? '#f97316' : GOLD; }, shift: .12 }]);
      var mane = '<g transform="' + rot(30 * p, 0, -36) + '">';
      for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2, r1 = 12, r2 = i % 2 ? 24 : 32, w = .22;
        mane += path('M' + f(Math.cos(a - w) * r1) + ' ' + f(-36 + Math.sin(a - w) * r1) + ' L' + f(Math.cos(a) * r2) + ' ' + f(-36 + Math.sin(a) * r2) + ' L' + f(Math.cos(a + w) * r1) + ' ' + f(-36 + Math.sin(a + w) * r1) + 'Z', i % 2 ? '#f97316' : GOLD, .8); }
      return mane + '</g>' + flapPair(p, wing, null, 9, .8);
    } },
    virgo: { frames: 6, dur: 2.4, draw: function (p) {   
      var wing = wingOf('feather', [{ n: 9, lenA: 38, lenB: 82, angA: 100, angB: -24, w: 9.5, fill: 'url(#ZZ-c)', shift: .12 }, { n: 6, lenA: 22, lenB: 34, angA: 92, angB: -4, w: 8, fill: GOLD2, shift: .08 }]);
      var lotus = '<g transform="' + rot(45 * p, 0, -38) + '">';
      for (var i = 0; i < 8; i++) lotus += '<g transform="' + rot(i * 45, 0, -38) + '">' + path('M0 -38 Q-7 -50 0 -62 Q7 -50 0 -38Z', i % 2 ? GOLD2 : GOLD, .8) + '</g>';
      return flapPair(p, wing, null, 8, .8) + lotus + '</g><circle cx="0" cy="-38" r="6" fill="' + GOLD + '" stroke="' + LINE + '"/>';
    } },
    libra: { frames: 8, dur: 3.2, draw: function (p) {   
      var sw = 6 * wave(p);
      var pan = '<g transform="' + rot(sw, 78, -70) + '">' + line('M78 -70 L68 -40 M78 -70 L88 -40', 1.4, LINE) + path('M62 -40 Q78 -28 94 -40Z') + '</g>';
      var wing = wingOf('blade', [{ n: 8, lenA: 36, lenB: 76, angA: 100, angB: -20, w: 7.5, fill: function (i) { return i % 2 ? GOLD2 : GOLD; }, shift: .12 }]);
      return flapPair(p, wing + pan, null, 5, .8) + path('M-7 -40 L0 -54 L7 -40 L0 -34Z');
    } },
    scorpio: { frames: 8, dur: 2.4, draw: function (p) {   
      var wing = wingOf('blade', [{ n: 8, lenA: 38, lenB: 80, angA: 100, angB: -22, w: 7.5, fill: function (i) { return i % 2 ? '#991b1b' : GOLD; }, shift: .12 }]);
      
      var tail = '<g transform="' + rot(6 * wave(p), 4, -20) + '">', pts = [[4, -20], [14, -34], [20, -50], [18, -66], [10, -80], [-2, -88], [-14, -90]];
      pts.forEach(function (q, i) { var r = 8 - i * .7; tail += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + f(r) + '" ry="' + f(r * .82) + '" fill="' + (i % 2 ? GOLD2 : GOLD) + '" stroke="' + LINE + '"/>'; });
      tail += path('M-16 -94 Q-32 -96 -36 -82 Q-28 -88 -16 -84Z', '#b91c1c') + '</g>';
      return flapPair(p, wing, null, 8, .8) + tail;
    } },
    sagittarius: { frames: 6, dur: 1.6, draw: function (p) {   
      var a = -10 * (1 - Math.cos(p * Math.PI * 2)) / 2;
      return '<g transform="scale(.82) ' + rot(a, 0, 0) + '">' + feathers() + '</g><g transform="scale(-.82 .82) ' + rot(a, 0, 0) + '">' + feathers() + '</g>';
    } },
    capricorn: { frames: 6, dur: 1.8, draw: function (p) {   
      var blades = wingOf('blade', [{ n: 7, lenA: 44, lenB: 86, angA: 96, angB: -26, w: 7, fill: 'url(#ZZ-s)', shift: .15 }], [30, -52, 70, -62]);
      
      return flapPair(p, blades, null, 6, .8) + mirror(path('M4 -44 Q18 -76 46 -78 Q66 -76 74 -56 Q58 -68 42 -66 Q24 -62 10 -38Z', '#7a4a22', 1.2));    
    } },
    aquarius: { frames: 8, dur: 2.4, draw: function (p) {   
      var ice = wingOf('feather', [{ n: 9, lenA: 36, lenB: 80, angA: 102, angB: -22, w: 9, fill: 'url(#ZZ-w)', shift: .12 }, { n: 6, lenA: 20, lenB: 32, angA: 92, angB: -4, w: 7.5, fill: '#e0f7ff', shift: .08 }], null, '#bae6fd');
      var tips = ''; for (var i = 0; i < 5; i++) { var a = (-22 + i * 22) * Math.PI / 180, x = 78 + Math.cos(a) * 72, y = -70 + Math.sin(a) * 72; tips += path('M' + f(x) + ' ' + f(y - 6) + ' L' + f(x + 4) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y + 6) + ' L' + f(x - 4) + ' ' + f(y) + 'Z', '#f0fbff', .8); }
      var star = ''; for (var j = 0; j < 6; j++) star += '<g transform="' + rot(j * 60, 0, -66) + '">' + line('M0 -66 L0 -80 M0 -75 L-4 -79 M0 -75 L4 -79', 2.4, '#e0f2fe') + '</g>';
      return flapPair(p, ice + tips, null, 7, .74) + '<g transform="' + rot(60 * p, 0, -66) + '">' + star + '<circle cx="0" cy="-66" r="3.5" fill="#fff"/></g>';
    } },
    pisces: { frames: 8, dur: 3.2, draw: function (p) {   
      var w = wave(p) * 4;
      var fins = wingOf('fin', [{ n: 5, lenA: 46, lenB: 80, angA: 96, angB: -18, w: 13, fill: function (i) { return i % 2 ? '#f9a8b8' : '#fb7185'; }, shift: .1 }], [30, -54, 70, -64 + w], GOLD2);
      var rose = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4.6" fill="#e11d48" stroke="#7f1d1d" stroke-width="1"/><circle cx="' + x + '" cy="' + y + '" r="2" fill="#fecdd3"/>'; };
      var fish = function (r, col) { return '<g transform="' + rot(r, 0, -40) + '">' + path('M0 -70 Q12 -76 22 -70 Q12 -64 0 -70Z', col, .9) + path('M22 -70 L30 -76 L28 -70 L30 -64Z', col, .9) + '</g>'; };
      return flapPair(p, fins + rose(30, -50) + rose(58, -62), null, 5, .78) + fish(180 * p, GOLD) + fish(180 * p + 180, GOLD2);
    } },
  };
  var BOX = { x: -110, y: -120, w: 220, h: 190 };   
  function frameSvg(z, p, minLine) {
    MIN = minLine || 0;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + BOX.x + ' ' + BOX.y + ' ' + BOX.w + ' ' + BOX.h + '" width="' + BOX.w + '" height="' + BOX.h + '">' + defs() + ART[z].draw(p) + '</svg>';
    MIN = 0;
    return s.replace(/ZZ-/g, 'cb' + z + '-');
  }
  
  function rgb2hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255; var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0;
    if (mx !== mn) { var d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; }
    return [h, s, l];
  }
  function hsl2rgb(h, s, l) {
    if (!s) { var v = Math.round(l * 255); return [v, v, v]; }
    var q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    var c = function (t) { if (t < 0) t += 1; if (t > 1) t -= 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    return [Math.round(c(h + 1 / 3) * 255), Math.round(c(h) * 255), Math.round(c(h - 1 / 3) * 255)];
  }
  var BANDS = [[.32, .24], [.5, .4], [.66, .56], [.82, .72], [2, .9]];
  function pixelize(ctx, w, h, sealed) {
    var img = ctx.getImageData(0, 0, w, h), d = img.data, solid = new Uint8Array(w * h);
    for (var q = 0; q < w * h; q++) {
      var i = q * 4; if (d[i + 3] < 110) { d[i + 3] = 0; continue; }
      solid[q] = 1;
      var hsl = rgb2hsl(d[i], d[i + 1], d[i + 2]), L = hsl[2], band = BANDS[BANDS.length - 1][1];
      for (var k = 0; k < BANDS.length; k++) if (L < BANDS[k][0]) { band = BANDS[k][1]; break; }
      var c = sealed ? hsl2rgb(0, 0, band * .78) : hsl2rgb(hsl[0], Math.min(.85, hsl[1]), band);
      d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255;
    }
    var oc = sealed ? [18, 18, 22] : [40, 20, 6];
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var n = y * w + x; if (solid[n]) continue;
      if ((x > 0 && solid[n - 1]) || (x < w - 1 && solid[n + 1]) || (y > 0 && solid[n - w]) || (y < h - 1 && solid[n + w])) { var j = n * 4; d[j] = oc[0]; d[j + 1] = oc[1]; d[j + 2] = oc[2]; d[j + 3] = 235; }
    }
    ctx.putImageData(img, 0, 0);
  }
  var cache = {};
  
  function strip(z, w, h, sealed, done) {
    if (!ART[z]) z = 'sagittarius';
    var px = PX(), cw = Math.max(8, Math.round(w / px)), ch = Math.max(8, Math.round(h / px)), def = ART[z];
    var frames = sealed ? 1 : def.frames, key = z + '|' + cw + 'x' + ch + '|' + px + (sealed ? 's' : '');
    var e = cache[key];
    if (e && e.ready) { done(e.out); return; }
    if (e) { e.wait.push(done); return; }
    e = cache[key] = { ready: false, wait: [done] };
    var c = document.createElement('canvas'); c.width = cw * frames; c.height = ch;
    var ctx = c.getContext('2d', { willReadFrequently: true }), left = frames, unit = BOX.w / cw;   
    var finish = function () {
      pixelize(ctx, c.width, c.height, sealed);
      var url = ''; try { url = c.toDataURL('image/png'); } catch (err) {}
      e.out = { url: url, frames: frames, dur: def.dur, cw: cw, ch: ch }; e.ready = true;
      e.wait.forEach(function (fn) { try { fn(e.out); } catch (err) {} }); e.wait = [];
    };
    for (var i = 0; i < frames; i++) (function (i) {
      var im = new Image();
      im.onload = function () {
        
        ctx.save(); ctx.translate(i * cw, ch * .06); ctx.scale(1, .94); ctx.drawImage(im, 0, 0, cw, ch); ctx.restore();
        if (--left === 0) finish();
      };
      im.onerror = function () { if (--left === 0) finish(); };
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(frameSvg(z, i / frames, unit * 1.15));
    })(i);
  }
  window.AFK_CLOTH_ART = { strip: strip, frameSvg: frameSvg, zodiacs: Object.keys(ART), box: { w: BOX.w, h: BOX.h, sx: -BOX.x, sy: -BOX.y, syFrac: .06 + .94 * (-BOX.y / BOX.h) } };
})();

}catch(e){try{console.error("[pack] afk-cloth-art.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(function () {
  'use strict';
  var MAP = {"wpn_23":"assets/icons/weapons/\u5927\u5320\u7684\u65a7\u982d.png","wpn_mailbreaker":"assets/icons/weapons/\u7d05\u9a0e\u58eb\u4e4b\u528d.png","wpn_37":"assets/icons/weapons/\u8d64\u7130\u4e4b\u528d.png","wpn_baless":"assets/icons/weapons/\u5931\u53bb\u9b54\u529b\u7684\u5df4\u5217\u65af\u9b54\u6756.png","wpn_giantaxe":"assets/icons/weapons/\u5927\u5320\u7684\u65a7\u982d.png","wpn_silveraxe":"assets/icons/weapons/\u5927\u5320\u7684\u65a7\u982d.png","acc_sima_ring":"assets/icons/items/\u897f\u746a\u6212\u6307.png","rng_earth":"assets/icons/accessories/\u6297\u9b54\u6212\u6307.png","rng_water":"assets/icons/accessories/\u6297\u9b54\u6212\u6307.png","rng_wind":"assets/icons/accessories/\u6ec5\u9b54\u6212\u6307.png","rng_fire":"assets/icons/accessories/\u6297\u9b54\u6212\u6307.png","mat_antharas_eye":"assets/icons/weapons/\u77f3\u5316\u96de\u86c7\u7684\u51dd\u8996.png","rng_mr":"assets/icons/accessories/\u6ec5\u9b54\u6212\u6307.png","item_carrot":"assets/icons/armors/\u73cd\u85cf\u7684\u5de8\u5927\u80e1\u863f\u8514.png","scroll_weapon":"assets/icons/items/\u53e4\u8001\u7684\u4ea4\u6613\u6587\u4ef6.png","scroll_armor":"assets/icons/items/\u53e4\u8001\u7684\u4ea4\u6613\u6587\u4ef6.png","scroll_attr_fire":"assets/icons/items/\u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8.png","scroll_attr_water":"assets/icons/items/\u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8.png","scroll_attr_wind":"assets/icons/items/\u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8.png","scroll_attr_earth":"assets/icons/items/\u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8.png","mat_demon_anklet_black":"assets/icons/items/\u60e1\u9b54\u7684\u7d05\u8272\u8173\u9410.png","wpn_chain_bloodthirst":"assets/icons/weapons/\u6bd2\u9d7a\u7684\u9ed1\u5c3e.png","armguard_dragonscale":"assets/icons/armors/\u5de8\u4eba\u7684\u6728\u68d2\u6b98\u7247.png","clk_royal_majesty":"assets/icons/armors/\u706b\u5c6c\u6027\u6597\u7bf7.png","item_wind_tear":"assets/icons/items/\u5b8c\u6210\u7684\u6642\u9593\u6c34\u6676\u7403.png","wpn_old_greatsword":"assets/icons/weapons/\u5c60\u9f8d\u528d.png","bk_dark_blind":"assets/icons/items/\u9b54\u6cd5\u66f8(\u5bd2\u51b7\u6230\u6144).png","bk_elf_summon2":"assets/icons/items/\u7cbe\u9748\u6c34\u6676(\u93e1\u53cd\u5c04).png","bk_elf_seal":"assets/icons/items/\u7cbe\u9748\u6c34\u6676(\u93e1\u53cd\u5c04).png","mat_fafurion_scale":"assets/icons/accessories/\u4e4b\u9c57.png","mat_fafurion_claw":"assets/icons/accessories/\u4e4b\u722a.png","mat_fafurion_blood":"assets/icons/accessories/\u4e4b\u8840.png","mat_fafurion_flesh":"assets/icons/accessories/\u4e4b\u8089.png","mat_fafurion_fang":"assets/icons/weapons/\u5287\u6bd2\u7684\u7360\u7259.png","mat_fafurion_eye":"assets/icons/weapons/\u90aa\u60e1\u8725\u8734\u7684\u773c\u77b3.png","mat_valakas_flesh":"assets/icons/armors/\u98df\u4eba\u5996\u7cbe\u7684\u7de9\u885d\u809a.png","mat_valakas_heart":"assets/icons/armors/\u9b45\u60d1\u4e4b\u5fc3.png","mat_lindvior_claw":"assets/icons/accessories/\u4e4b\u722a.png","mat_lindvior_fang":"assets/icons/weapons/\u5287\u6bd2\u7684\u7360\u7259.png","mat_lindvior_eye":"assets/icons/weapons/\u90aa\u60e1\u8725\u8734\u7684\u773c\u77b3.png","potion_heal_ttmi_123":"assets/icons/items/\u7d05\u8272\u85e5\u6c34.png","potion_heal_ttmi_125":"assets/icons/items/\u7d05\u8272\u85e5\u6c34.png","potion_heal_ttmi_127":"assets/icons/items/\u6a59\u8272\u85e5\u6c34.png","potion_heal_ttmi_129":"assets/icons/items/\u767d\u8272\u85e5\u6c34.png","potion_heal_ttmi_139":"assets/icons/items/\u98df\u4eba\u5de8\u9b54\u7684\u8840.png","ttmi_175":"assets/icons/armors/\u65bd\u6bd2\u8005\u7684\u5be6\u9a57\u74f6.png","ttmi_190":"assets/icons/items/\u7fe1\u7fe0\u85e5\u6c34.png","ttmi_452":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_473":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_497":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_608":"assets/icons/items/\u89e3\u9664\u8a5b\u5492\u7684\u5377\u8ef8.png","ttmi_610":"assets/icons/items/\u89e3\u9664\u8a5b\u5492\u7684\u5377\u8ef8.png","ttmi_622":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_624":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_626":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_628":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_630":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_710":"assets/icons/items/\u4e8c\u7d1a\u9ed1\u9b54\u77f3.png","ttmi_731":"assets/icons/armors/\u706b\u4e4b\u7259\u7684\u9918\u71fc.png","ttmi_733":"assets/icons/armors/\u6c34\u4e4b\u7259\u7684\u6dda\u6ef4.png","ttmi_735":"assets/icons/items/\u5e2d\u7433\u7d50\u6676.png","ttmi_737":"assets/icons/armors/\u98a8\u4e4b\u7259\u7684\u5fae\u98a8.png","ttmi_779":"assets/icons/items/\u8725\u8734\u7684\u89d2.png","ttmi_781":"assets/icons/armors/\u9ed1\u591c\u72fc\u4eba\u7684\u99ff\u817f.png","ttmi_1033":"assets/icons/items/\u9280\u7926\u77f3.png","ttmi_1454":"assets/icons/weapons/\u64c5\u81ea\u6539\u9020\u7684\u5341\u5b57\u5f13.png","ttmi_1481":"assets/icons/weapons/\u9280\u5149\u92fc\u722a.png","ttmi_1518":"assets/icons/weapons/\u6b50\u897f\u65af\u5315\u9996.png","ttmi_1543":"assets/icons/weapons/\u9ed1\u6697\u96d9\u5200.png","ttmi_1747":"assets/icons/weapons/\u5996\u9b54\u7684\u66ec\u8863\u687f.png","ttmi_1845":"assets/icons/weapons/\u7070\u71fc\u6230\u58eb\u7684\u706b\u7130\u9577\u528d.png","ttmi_1943":"assets/icons/weapons/\u54c8\u67cf\u54e5\u5e03\u6797\u7684\u7814\u78e8\u5200.png","ttmi_2158":"assets/icons/armors/\u76ae\u5e3d\u5b50.png","ttmi_2188":"assets/icons/armors/\u9ed1\u6697\u5996\u7cbe\u982d\u7b8d.png","ttmi_2190":"assets/icons/armors/\u4f8d\u5973\u7684\u8d08\u79ae.png","ttmi_2201":"assets/icons/armors/\u99ac\u6606\u65af\u6597\u7bf7.png","ttmi_2273":"assets/icons/armors/\u767e\u8b8a\u5316\u8eab.png","ttmi_2307":"assets/icons/armors/\u767e\u8b8a\u5316\u8eab.png","ttmi_2331":"assets/icons/armors/\u982d\u76d4.png","ttmi_2393":"assets/icons/armors/\u9280\u91d8\u76ae\u5e3d.png","ttmi_2497":"assets/icons/armors/\u99b4\u7378\u5e2b\u624b\u505a\u5bf5\u7269\u5c08\u7528\u76d4\u7532.png","ttmi_2548":"assets/icons/accessories/\u5b88\u8b77\u6212\u6307.png","ttmi_2789":"assets/icons/armors/\u83ab\u59ae\u4e9e\u7684\u75be\u901f\u6dbc\u978b.png","ttmi_4345":"assets/icons/items/\u5b8c\u6210\u7684\u6642\u9593\u6c34\u6676\u7403.png","ttmi_4508":"assets/icons/items/\u5931\u53bb\u5149\u660e\u7684\u9748\u9b42.png","ttmi_5077":"assets/icons/weapons/\u707c\u71b1\u8725\u8734\u9577\u820c.png","ttmi_5078":"assets/icons/armors/\u7e8f\u7e5e\u708e\u7403.png","ttmi_5080":"assets/icons/armors/\u706b\u7130\u5316\u8eab\u7684\u5916\u76ae.png","ttmi_5092":"assets/icons/weapons/\u86c7\u5996\u7684\u7121\u6148\u60b2\u5c3e\u523a.png","ttmi_5095":"assets/icons/weapons/\u86c7\u5996\u7684\u7121\u6148\u60b2\u5c3e\u523a.png","ttmi_5098":"assets/icons/weapons/\u675c\u8cd3\u7684\u5c16\u92b3\u72ac\u9f52.png","ttmi_5246":"assets/icons/items/\u6c61\u67d3\u7684\u7cbe\u9748\u6c34\u6676(\u6c34).png","ttmi_5247":"assets/icons/items/\u6c61\u67d3\u7684\u7cbe\u9748\u6c34\u6676(\u706b).png","ttmi_5248":"assets/icons/items/\u7cbe\u9748\u6c34\u6676(\u53ec\u559a\u5c6c\u6027\u7cbe\u9748).png","ttmi_5249":"assets/icons/items/\u6c61\u67d3\u7684\u7cbe\u9748\u6c34\u6676(\u5730).png","ttmi_5252":"assets/icons/items/\u7cbe\u9748\u6c34\u6676(\u93e1\u53cd\u5c04).png","ttmi_7149":"assets/icons/weapons/\u85a9\u5fb7\u63d0\u6b50\u7684\u73a9\u5177\u939a.png","ttmi_8026":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8029":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8030":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8032":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8033":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8035":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8037":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8038":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8040":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8041":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8042":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8047":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8050":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8058":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8059":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8060":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8069":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8071":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8072":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8073":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8074":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8079":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_8110":"assets/icons/armors/\u6f5b\u884c\u8005\u7684\u7955\u5bc6\u7bb1\u5b50.png","ttmi_8122":"assets/icons/items/\u5145\u6eff\u7834\u6ec5\u6c23\u606f\u7684\u86cb.png","ttmi_8134":"assets/icons/items/\u5145\u6eff\u8a5b\u5492\u6c23\u606f\u7684\u86cb.png","ttmi_9121":"assets/icons/armors/\u6f5b\u884c\u8005\u7684\u7955\u5bc6\u7bb1\u5b50.png","ttmi_9122":"assets/icons/armors/\u6f5b\u884c\u8005\u7684\u7955\u5bc6\u7bb1\u5b50.png","ttmi_9123":"assets/icons/armors/\u6f5b\u884c\u8005\u7684\u7955\u5bc6\u7bb1\u5b50.png","ttmi_9187":"assets/icons/armors/\u51b0\u7259\u864e\u81c2\u7532.png","ttmi_9197":"assets/icons/armors/\u718a\u8c93\u7684\u9ed1\u773c\u5708.png","ttmi_9215":"assets/icons/weapons/\u6709\u5f48\u6027\u7684\u808b\u9aa8.png","ttmi_9221":"assets/icons/items/\u6b50\u897f\u91cc\u65af\u9ad8\u7d1a\u5bf6\u7bb1\u788e\u7247(\u4e0b).png","ttmi_9324":"assets/icons/accessories/\u857e\u96c5\u6212\u6307.png","ttmi_9427":"assets/icons/armors/\u5bf5\u7269\u5341\u5b57\u76d4\u7532.png","ttmi_9519":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_9589":"assets/icons/accessories/\u99b4\u7378\u5e2b\u7684\u98fc\u6599\u888b.png","ttmi_9590":"assets/icons/accessories/\u99b4\u7378\u5e2b\u7684\u98fc\u6599\u888b.png","ttmi_9591":"assets/icons/accessories/\u99b4\u7378\u5e2b\u7684\u98fc\u6599\u888b.png","ttmi_9592":"assets/icons/accessories/\u99b4\u7378\u5e2b\u7684\u98fc\u6599\u888b.png","ttmi_9593":"assets/icons/accessories/\u99b4\u7378\u5e2b\u7684\u98fc\u6599\u888b.png","ttmi_9598":"assets/icons/armors/\u591a\u7f85\u7684\u751f\u547d\u80fd\u91cf.png","ttmi_9599":"assets/icons/items/\u8fd4\u751f\u85e5\u6c34.png","ttmi_9631":"assets/icons/armors/\u706b\u5c6c\u6027\u6597\u7bf7.png","ttmi_9636":"assets/icons/items/\u5e2d\u7433\u7d50\u6676.png","ttmi_9637":"assets/icons/armors/\u706b\u4e4b\u7259\u7684\u9918\u71fc.png","ttmi_9638":"assets/icons/armors/\u6c34\u4e4b\u7259\u7684\u6dda\u6ef4.png","ttmi_9639":"assets/icons/armors/\u98a8\u4e4b\u7259\u7684\u5fae\u98a8.png","ttmi_9675":"assets/icons/weapons/\u96b1\u85cf\u7684\u9b54\u65cf\u4e4b\u528d.png","ttmi_9704":"assets/icons/weapons/\u8840\u8272\u5de8\u528d.png","ttmi_9705":"assets/icons/weapons/\u6b7b\u4ea1\u9a0e\u58eb\u7684\u70c8\u708e\u4e4b\u528d.png","ttmi_9706":"assets/icons/weapons/\u64c5\u81ea\u6539\u9020\u7684\u5341\u5b57\u5f13.png","ttmi_9707":"assets/icons/weapons/\u9ec3\u91d1\u6b0a\u6756.png","ttmi_9729":"assets/icons/armors/\u91d1\u5c6c\u8708\u86a3\u76ae\u76d4\u7532.png","ttmi_9780":"assets/icons/accessories/\u6f54\u5c3c\u65af\u6212\u6307.png","potion_heal_ttmi_9958":"assets/icons/items/\u767d\u8272\u85e5\u6c34.png","ttmi_9964":"assets/icons/items/\u7fe1\u7fe0\u85e5\u6c34.png","ttmi_9965":"assets/icons/armors/\u65bd\u6bd2\u8005\u7684\u5be6\u9a57\u74f6.png","potion_heal_ttmi_10112":"assets/icons/items/\u6a59\u8272\u85e5\u6c34.png","potion_heal_ttmi_10113":"assets/icons/items/\u767d\u8272\u85e5\u6c34.png","potion_heal_ttmi_10114":"assets/icons/items/\u98df\u4eba\u5de8\u9b54\u7684\u8840.png","ttmi_10278":"assets/icons/weapons/\u6b7b\u4ea1\u9a0e\u58eb\u7684\u70c8\u708e\u4e4b\u528d.png","ttmi_10333":"assets/icons/armors/\u9b54\u529b\u6cc9\u6e90\u9577\u9774.png","ttmi_10389":"assets/icons/accessories/\u5403\u5269\u7684\u9b5a\u9aa8\u982d.png","ttmi_10514":"assets/icons/items/\u53e4\u8001\u7684\u4ea4\u6613\u6587\u4ef6.png","ttmi_10532":"assets/icons/items/\u7562\u514b\u65af\u7684\u6c99\u6f0f\u7bb1.png","ttmi_10598":"assets/icons/items/\u89e3\u9664\u5c01\u5370\u5377\u8ef8\u7bb1\u5b50.png","ttmi_10889":"assets/icons/armors/\u6b66\u5b98\u982d\u76d4.png","ttmi_10890":"assets/icons/armors/\u6b66\u5b98\u982d\u76d4.png","ttmi_10891":"assets/icons/armors/\u6b66\u5b98\u982d\u76d4.png","ttmi_10892":"assets/icons/armors/\u6b66\u5b98\u982d\u76d4.png","ttmi_10893":"assets/icons/armors/\u6b66\u5b98\u982d\u76d4.png","ttmi_10894":"assets/icons/armors/\u6b66\u5b98\u982d\u76d4.png","ttmi_10895":"assets/icons/armors/\u6b66\u5b98\u982d\u76d4.png","ttmi_10896":"assets/icons/armors/\u6b66\u5b98\u982d\u76d4.png","ttmi_10897":"assets/icons/armors/\u6b66\u5b98\u982d\u76d4.png","ttmi_10912":"assets/icons/items/\u7cbe\u901a\u4e4b\u8b49.png","ttmi_10914":"assets/icons/items/\u9ad8\u7d1a\u9b54\u6cd5\u5a03\u5a03\u7684\u76d2\u5b50.png","ttmi_10919":"assets/icons/items/\u7cbe\u901a\u4e4b\u8b49.png","ttmi_10955":"assets/icons/items/\u89e3\u9664\u5c01\u5370\u5377\u8ef8\u7bb1\u5b50.png","ttmi_10956":"assets/icons/items/\u89e3\u9664\u5c01\u5370\u5377\u8ef8\u7bb1\u5b50.png","ttmi_10957":"assets/icons/items/\u89e3\u9664\u5c01\u5370\u5377\u8ef8\u7bb1\u5b50.png","ttmi_10971":"assets/icons/items/\u8b8a\u5f62\u5377\u8ef8.png","ttmi_10972":"assets/icons/items/\u8b8a\u5f62\u5377\u8ef8.png","ttmi_10973":"assets/icons/items/\u8b8a\u5f62\u5377\u8ef8.png","ttmi_10974":"assets/icons/items/\u8b8a\u5f62\u5377\u8ef8.png","ttmi_11276":"assets/icons/items/\u842c\u80fd\u85e5(CON).png","ttmi_11277":"assets/icons/items/\u842c\u80fd\u85e5(STR).png","ttmi_11278":"assets/icons/items/\u842c\u80fd\u85e5(CHA).png","ttmi_11279":"assets/icons/items/\u842c\u80fd\u85e5(INT).png","ttmi_11425":"assets/icons/armors/\u5bd2\u51b7\u5316\u8eab\u7684\u5805\u8ec0.png","ttmi_11557":"assets/icons/weapons/\u7bad.png","ttmi_11561":"assets/icons/armors/\u9b54\u529b\u6cc9\u6e90\u9577\u9774.png","ttmi_11723":"assets/icons/weapons/\u6697\u9ed1\u5341\u5b57\u5f13.png","ttmi_11827":"assets/icons/items/\u5931\u53bb\u5149\u660e\u7684\u9748\u9b42.png","ttmi_11866":"assets/icons/armors/\u5df4\u862d\u5361\u624b\u5957.png","ttmi_11936":"assets/icons/accessories/\u7070\u71fc\u5de8\u7378\u7684\u675f\u93c8.png","ttmi_12038":"assets/icons/items/\u7fe1\u7fe0\u85e5\u6c34.png","ttmi_12059":"assets/icons/armors/\u60e1\u9b54\u982d\u76d4.png","ttmi_12061":"assets/icons/armors/\u51a5\u6cd5\u8ecd\u738b\u6597\u7bf7.png","ttmi_12062":"assets/icons/armors/\u92fc\u9435\u9577\u9774.png","ttmi_12064":"assets/icons/accessories/\u827e\u8389\u7d72\u9805\u934a.png","ttmi_12949":"assets/icons/accessories/\u4e4b\u9c57.png","ttmi_13039":"assets/icons/armors/\u65bd\u6bd2\u8005\u7684\u5be6\u9a57\u74f6.png","ttmi_13066":"assets/icons/armors/\u65bd\u6bd2\u8005\u7684\u5be6\u9a57\u74f6.png","ttmi_13327":"assets/icons/armors/\u6b66\u5b98\u982d\u76d4.png","ttmi_13328":"assets/icons/armors/\u6b66\u5b98\u982d\u76d4.png","ttmi_13360":"assets/icons/accessories/\u99b4\u7378\u5e2b\u7684\u98fc\u6599\u888b.png","ttmi_13373":"assets/icons/accessories/\u99b4\u7378\u5e2b\u7684\u98fc\u6599\u888b.png","ttmi_13374":"assets/icons/accessories/\u99b4\u7378\u5e2b\u7684\u98fc\u6599\u888b.png","ttmi_13379":"assets/icons/accessories/\u99b4\u7378\u5e2b\u7684\u98fc\u6599\u888b.png","ttmi_13380":"assets/icons/accessories/\u99b4\u7378\u5e2b\u7684\u98fc\u6599\u888b.png","ttmi_13391":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_13392":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_13393":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_13394":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_13395":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_13887":"assets/icons/armors/\u6697\u6bba\u8ecd\u738b\u624b\u5957.png","ttmi_13888":"assets/icons/armors/\u6697\u6bba\u8ecd\u738b\u624b\u5957.png","ttmi_13889":"assets/icons/armors/\u6697\u6bba\u8ecd\u738b\u624b\u5957.png","ttmi_13896":"assets/icons/items/\u897f\u746a\u6212\u6307.png","ttmi_13897":"assets/icons/items/\u897f\u746a\u6212\u6307.png","ttmi_13898":"assets/icons/items/\u897f\u746a\u6212\u6307.png","ttmi_14058":"assets/icons/armors/\u9752\u9b3c\u7684\u864e\u76ae\u886b.png","ttmi_14067":"assets/icons/items/\u89e3\u9664\u5c01\u5370\u5377\u8ef8.png","ttmi_14068":"assets/icons/items/\u89e3\u9664\u5c01\u5370\u5377\u8ef8.png","ttmi_14205":"assets/icons/items/\u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8.png","ttmi_14250":"assets/icons/items/\u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8.png","ttmi_14274":"assets/icons/armors/\u5996\u9b54\u7684\u515c\u8960\u5e03.png","ttmi_14455":"assets/icons/weapons/\u5de8\u4eba\u7684\u62cb\u6295\u77f3.png","ttmi_14460":"assets/icons/armors/\u6b50\u59c6\u7684\u7c97\u76ae\u8932.png","ttmi_14464":"assets/icons/armors/\u85a9\u5fb7\u63d0\u6b50\u7684\u7b28\u91cd\u8db3\u8de1.png","ttmi_14497":"assets/icons/armors/\u65bd\u6bd2\u8005\u7684\u5be6\u9a57\u74f6.png","ttmi_14501":"assets/icons/weapons/\u6709\u5f48\u6027\u7684\u808b\u9aa8.png","ttmi_14516":"assets/icons/items/\u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(61F).png","ttmi_9820":"assets/icons/items/\u6c61\u67d3\u7684\u7cbe\u9748\u6c34\u6676(\u706b).png","ttmi_9821":"assets/icons/items/\u6c61\u67d3\u7684\u7cbe\u9748\u6c34\u6676(\u98a8).png","ttmi_9822":"assets/icons/items/\u6c61\u67d3\u7684\u7cbe\u9748\u6c34\u6676(\u6c34).png","ttmi_9823":"assets/icons/items/\u6c61\u67d3\u7684\u7cbe\u9748\u6c34\u6676(\u5730).png"};
  var W = window;
  function apply() {
    if (typeof DB === 'undefined' || !DB.items) return 0;
    var n = 0, ids = Object.keys(DB.items);
    for (var i = 0; i < ids.length; i++) {
      var k = ids[i], base = k.indexOf('~') > 0 ? k.slice(0, k.indexOf('~')) : k, p = MAP[base];
      if (p && DB.items[k] && DB.items[k].img !== p) { DB.items[k].img = p; n++; }
    }
    return n;
  }
  var n = apply();
  W.__afkIconFix = { map: MAP, apply: apply };
  console.log('[AFK-icon-fix] \u5df2\u5c0d\u9f4a\u900f\u8996\u93e1\u5716\u793a ' + n + ' \u4ef6');
})();

}catch(e){try{console.error("[pack] afk-icon-fix.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(function () {
    'use strict';
    var T = window.AFK_TOGGLES;
    if (T) T.register({ id: 'readability', name: '\u6587\u5b57\u8207\u5c0d\u8a71\u6846\u6574\u7406', desc: '\u7d71\u4e00\u8aaa\u660e\u5b57\u7d1a\u3001\u52a0\u5927\u64cd\u4f5c\u5340\uff0c\u8b93\u9577\u8aaa\u660e\u8207\u5c0d\u8a71\u6846\u5728\u624b\u6a5f\u548c\u5e73\u677f\u5167\u5b8c\u6574\u6372\u52d5\u3002', group: '\u904a\u6232\u4ecb\u9762' });
    function apply() { if (document.body) document.body.classList.toggle('afk-readable', !T || T.enabled('readability')); }
    apply();
    if (T && T.set) {
        var oldSet = T.set;
        T.set = function (id) { var v = oldSet.apply(this, arguments); if (id === 'readability') apply(); return v; };
    }
    
    
    if (typeof window.buildItemDescHTML === 'function') {
        var oldDescription = window.buildItemDescHTML;
        window.buildItemDescHTML = function (item) {
            var html = oldDescription.apply(this, arguments);
            if (T && !T.enabled('readability')) return html;
            var d = item && typeof DB !== 'undefined' && DB.items[item.id];
            if (d && (d.relic || d.relicBase || d.gmOnly)) {
                var route = d.gmOnly ? 'GM \u6e2c\u8a66\u9053\u5177\uff0c\u56fa\u5b9a\u7d42\u968e\uff0c\u4e0d\u53ef\u5f37\u5316\u3002'
                    : !window.__afkRelicPlus ? '\u907a\u7269\u5f37\u5316\u5df2\u505c\u7528\uff1b\u5df2\u5f37\u5316\u904e\u7684\u4ecd\u6703\u4fdd\u7559\u3002'
                    : d.relicAsc != null && typeof window.__afkRelicNoUp === 'function' && window.__afkRelicNoUp(item.id) ? '\u6607\u83ef\u652f\u914d\u5df2\u9054\u7d42\u968e\u3002'
                    : d.relicEvo != null ? '\u5df2\u9054\u81f3\u9ad8\u7684\u652f\u914d\u3002'
                    : '\u8acb\u81f3\u71c3\u67f3\u6751\u627e\u54c8\u746a\u5927\u5e2b\u5408\u6210\uff1b\u4e00\u822c\u5f37\u5316\u5377\u8ef8\u4e0d\u9069\u7528\u3002';
                html = html.replace(/<span class="text-rose-300 font-bold">\u7121\u6cd5\u5f37\u5316<\/span>/g, '<span class="text-amber-300">' + route + '</span>');
            }
            return html.split(/(<[^>]*>)/g).map(function (part) {
                if (part.charAt(0) === '<') return part;
                return part.replace(/HP\u6062\u5fa9/g, '\u751f\u547d\u81ea\u7136\u6062\u5fa9').replace(/MP\u6062\u5fa9/g, '\u9b54\u529b\u81ea\u7136\u6062\u5fa9')
                    .replace(/\u9632\u79a6\(AC\):/g, '\u9632\u79a6\uff1a').replace(/\u9b54\u9632\(MR\):/g, '\u9b54\u6cd5\u9632\u79a6\uff1a')
                    .replace(/\u8ff4\u907f\(ER\)/g, '\u9060\u8ddd\u8ff4\u907f').replace(/([\u3400-\u9fff])([+\u2212-])(?=\d)/g, '$1 $2');
            }).join('');
        };
    }
    
    if (typeof window.tooltipItemDescription === 'function' && !window.tooltipItemDescription.__afkFix) {
        var oldTip = window.tooltipItemDescription;
        var fixTip = function (d, itemId) {
            if (!d || typeof d.d !== 'string' || !d.d) return oldTip.apply(this, arguments);
            var raw = d.d, cut = raw.indexOf('\u3010'), head = cut >= 0 ? raw.slice(0, cut) : raw, tail = cut >= 0 ? raw.slice(cut) : '';
            head = head.replace(/\u6700\u5927\s*(?=[HM]P\s*[+\uff0b])/g, '');
            if (d.ac) head = head.replace(new RegExp('(^|[\u3001\uff0c\uff1b;\u3002\\s])AC\\s*' + Math.abs(Number(d.ac)) + '(?!\\d)', 'g'), '$1AC +' + Math.abs(Number(d.ac)));
            var out = oldTip.call(this, Object.assign({}, d, { d: head }), itemId);
            return (out + tail).trim();
        };
        fixTip.__afkFix = true;
        window.tooltipItemDescription = fixTip;
        try { (0, eval)('tooltipItemDescription = window.tooltipItemDescription'); } catch (e) {}
    }
    var s = document.createElement('style'); s.id = 'afk-readability-style';
    s.textContent = `
body.afk-readable{--afk-text:14px;--afk-caption:13px;--afk-title:17px}
body.afk-readable :is(#m-wiki-modal,#m-dex-modal,#item-modal,#poly-modal,#town-interaction-container,#card-book,#equip-book,#misc-book,#relic-book,#collection-panel,#afk-card-ascension-modal,#ttmi-rift-supplies,#afk-ps-overlay,#afk-toggles-overlay){font-size:var(--afk-text);line-height:1.65;overflow-wrap:break-word}
body.afk-readable :is(.m-wiki-desc,.m-wiki-kv,.m-wiki-tbl,.m-wiki-stbl,.m-dex-drop,.afk-ca-dialog,.ttmi-rift-dialog,#modal-item-desc){font-size:var(--afk-text)!important;line-height:1.7}
body.afk-readable :is(.m-wiki-note,.m-wiki-msg,.m-wiki-cnt,.m-npc-town,.m-npc-tag,.m-dex-hint,.afk-ca-tier small,.afk-ca-dialog p,.afk-ca-dialog span,.afk-ca-panel p,.afk-guide-relic small){font-size:var(--afk-caption)!important;line-height:1.65}
body.afk-readable :is(.m-wiki-name,.m-wiki-sub,.afk-ca-panel h3,.afk-ca-dialog h3,.afk-ca-dialog header strong,.ttmi-rift-dialog header strong,#modal-item-name){font-size:var(--afk-title)!important;line-height:1.5}
body.afk-readable :is(#card-book,#equip-book,#misc-book,#relic-book,#collection-panel) h2{font-size:19px!important;line-height:1.5}
body.afk-readable :is(#m-wiki-modal,#m-dex-modal,#poly-modal,#item-modal,#afk-card-ascension-modal,#ttmi-rift-supplies,#afk-ps-overlay,#afk-toggles-overlay) button{font-family:inherit;font-size:14px;line-height:1.5;min-height:40px}
body.afk-readable :is(#m-wiki-modal,#m-dex-modal,#poly-modal,#afk-card-ascension-modal,#ttmi-rift-supplies,#afk-ps-overlay,#afk-toggles-overlay) :is(input:not([type=checkbox]):not([type=radio]),select){font-family:inherit;font-size:16px!important;min-height:40px;max-width:100%;box-sizing:border-box}
body.afk-readable :is(button,a,input,select,summary):focus-visible{outline:2px solid #7dd3fc;outline-offset:3px}
body.afk-readable #m-wiki-body{min-height:0;overscroll-behavior:contain}
body.afk-readable :is(.m-wiki-card,.m-wiki-note,.m-wiki-tblwrap,.m-wiki-stbl-wrap,.m-wiki-sub){flex-shrink:0;min-width:0}
body.afk-readable :is(.m-wiki-tblwrap,.m-wiki-stbl-wrap){max-width:100%;overflow-x:auto;overscroll-behavior-x:contain}
body.afk-readable :is(.m-wiki-tbl,.m-wiki-stbl) :is(th,td){padding:9px 10px;vertical-align:top}
body.afk-readable .m-wiki-tbl td{white-space:normal}
body.afk-readable .afk-guide-relic .m-wiki-tbl :is(th,td):first-child{min-width:7.5em;white-space:nowrap}
body.afk-readable :is(#m-wiki-close,#m-dex-close){min-width:40px;flex-shrink:0}
body.afk-readable :is(#m-wiki-clear,#m-dex-clear){min-height:28px;width:28px;height:28px}
body.afk-readable .afk-ca-overlay{box-sizing:border-box;padding:calc(var(--orig-bar-h,0px) + 12px) 12px calc(12px + env(safe-area-inset-bottom,0px));align-items:center}
body.afk-readable .afk-ca-dialog{box-sizing:border-box;display:flex;flex-direction:column;max-height:100%;width:min(680px,100%);padding:0;overflow:hidden}
body.afk-readable .afk-ca-dialog header{flex:none;padding:14px 16px;border-bottom:1px solid #334155;background:#111b2d}
body.afk-readable #afk-card-ascension-body{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:14px 16px}
body.afk-readable .afk-ca-form{line-height:1.65;min-height:48px;gap:3px}
body.afk-readable .afk-ca-search{width:100%}
body.afk-readable .afk-ca-actions button{padding:8px 12px}
body.afk-readable :is(#card-book,#equip-book,#misc-book,#relic-book,#collection-panel,#poly-modal){box-sizing:border-box;padding-top:calc(var(--orig-bar-h,0px) + 12px);padding-bottom:calc(12px + env(safe-area-inset-bottom,0px))}
body.afk-readable :is(#card-book,#equip-book,#misc-book,#relic-book,#collection-panel,#poly-modal)>div{max-height:100%;min-height:0}
body.afk-readable #poly-modal>.panel{box-sizing:border-box;width:min(560px,calc(100vw - 24px));max-width:calc(100vw - 24px);overflow:hidden}
body.afk-readable #poly-modal>.panel>:not(#poly-modal-list){flex-shrink:0}
body.afk-readable #poly-modal-list{min-height:0;overscroll-behavior:contain}
/* 2026-11-11 19:39 \u624b\u6a5f\uff1a\u4e0a\u9762\u7684\u8aaa\u660e\u3001\u641c\u5c0b\u3001\u5206\u9801\u4f54\u6389\u5927\u534a\uff0c\u53ea\u5269\u4e0b\u9762\u4e00\u5c0f\u584a\u80fd\u6ed1\uff0c\u6309\u5728\u4e0a\u9762\u6ed1\u6c92\u53cd\u61c9\uff1b\u6539\u6210\u6574\u500b\u9762\u677f\u4e00\u8d77\u6372\uff0c\u8b8a\u8eab\u683c\u5b50\u756b\u9762\u5916\u7684\u5148\u4e0d\u6392\u7248 */
@media (max-width:760px){
body #poly-modal>.panel{overflow-y:auto!important;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y}
body #poly-modal-list{overflow:visible!important;max-height:none!important;flex:none!important;min-height:auto!important}
body #poly-modal>.panel>button.btn.mt-4{position:sticky;bottom:0;z-index:2}
}
#poly-modal-list .afk-ca-tile{content-visibility:auto;contain-intrinsic-size:auto 110px}
/* 2026-11-12 \u624b\u6a5f\u5de1\u6aa2\uff1a\u6751\u838a\u5730\u5716\u53ea\u6709\u7d04 130px \u9ad8\uff0c\u540d\u724c\u592a\u5927\u6703\u758a\u6210\u4e00\u6392\uff1b\u624b\u6a5f\u4e0a\u540d\u724c\u7e2e\u5c0f\u3001\u8077\u7a31\u85cf\u8d77\u4f86\uff08\u9ede\u4e86\u9084\u662f\u540c\u4e00\u500b NPC\uff09 */
@media (max-width:760px){
#town-npc-map .town-npc .tn-label{padding:1px 5px;border-radius:5px;font-size:11px;line-height:1.15}
#town-npc-map .town-npc .tn-label .tn-name{font-size:11px}
#town-npc-map .town-npc .tn-label .tn-title{display:none}
}
/* 2026-11-12 \u624b\u6a5f\u5de1\u6aa2\uff1a\u9078\u89d2\u756b\u9762\u5de6\u4e0a\u300c\u4ecb\u9762\u300d\u300c\u96fb\u53f0\u300d\u84cb\u5230\u7b2c\u4e00\u5f35\u89d2\u8272\u5361\u7684\u300c\u64d4\u4efb\u50ad\u5175\u300d\u3001\u53f3\u4e0b\u300c\u5b58\u6a94\u8207\u4fee\u5fa9\u300d\u84cb\u5230\u80fd\u529b\u8868\uff1b\u4e0a\u4e0b\u5404\u7559\u51fa\u6309\u9215\u7684\u4f4d\u7f6e */
@media (max-width:760px){
#load-select-panel:not(.hidden){padding-top:calc(44px + env(safe-area-inset-top))!important;padding-bottom:calc(16px + env(safe-area-inset-bottom))!important;box-sizing:border-box}
}
/* iPhone \u700f\u6d77\u3001\u5e95\u90e8\u6a6b\u689d\uff1a\u6d6e\u52d5\u7684\u300c\u4ecb\u9762\u300d\u300c\u96fb\u53f0\u300d\u300c\u5b58\u6a94\u8207\u4fee\u5fa9\u300d\u907f\u958b\u5b89\u5168\u5340 */
#afk-toggles-entry,#afk-radio-btn{margin-top:env(safe-area-inset-top)}
/* Native dialogs must remain above the mobile log sheet (9500) and navigation
   (9600); confirmations keep their own higher layer. Do not close the log or
   change its scroll position merely because the user inspects an item. */
body.afk-readable :is(#item-modal,#poly-modal,#town-interaction-container,#card-book,#equip-book,#misc-book,#relic-book,#collection-panel):not(.hidden){z-index:9700!important}
/* \u5f9e\u6642\u7a7a\u88c2\u75d5\u7b49\u8996\u7a97\u9ede\u958b\u7684\u5c0f\u767e\u79d1\u3001\u6389\u843d\u67e5\u8a62\u8981\u758a\u5728\u90a3\u500b\u8996\u7a97\u4e0a\u9762\uff0812-25\uff1a\u96fb\u8166\u7248\u6703\u88ab\u8996\u7a97\u84cb\u4f4f\uff09 */
body.afk-readable:not(.m-mobile) :is(#m-wiki-modal,#m-dex-modal){z-index:9710!important}
/* The fixed app stage is itself a stacking context. Raise it only while a
   native dialog is open, so a child z-index can actually clear the log sheet. */
body.afk-readable.m-mobile #app-stage.afk-dialog-raised{z-index:9700}
body.afk-readable:not(.m-mobile) #item-modal:not(.hidden){position:fixed;top:calc(50% + var(--orig-bar-h,0px)/2);max-width:calc(100vw - 24px);max-height:calc(100dvh - var(--orig-bar-h,0px) - 24px);align-items:stretch}
body.afk-readable:not(.m-mobile) #item-modal>div{min-width:0;max-height:inherit;overflow-y:auto;overscroll-behavior:contain;width:min(420px,calc(100vw - 24px))}
body.afk-readable:not(.m-mobile) #item-modal>#modal-compare{width:320px;flex-shrink:1}
body.afk-readable #modal-item-name{align-items:flex-start;gap:10px}
body.afk-readable #modal-item-name>:first-child{min-width:0}
body.afk-readable #item-modal>.panel:not(#modal-compare)>*{flex-shrink:0}
body.afk-readable :is(#modal-item-desc,#modal-actions){flex:0 0 auto!important}
body.afk-readable #modal-actions button{white-space:normal;min-height:44px}
@media(max-width:900px){
 body.afk-readable:not(.m-mobile) #item-modal:not(.hidden){flex-direction:column-reverse;gap:10px;overflow-y:auto;overscroll-behavior:contain}
 body.afk-readable:not(.m-mobile) #item-modal>div,body.afk-readable:not(.m-mobile) #item-modal>#modal-compare{width:min(520px,calc(100vw - 24px));max-height:none;flex-shrink:0}
 body.afk-readable :is(.m-wiki-tbl,.m-wiki-stbl) :is(th,td){padding:8px}
}
@media(max-width:768px),(max-height:520px) and (pointer:coarse){
 body.afk-readable .afk-ca-dialog header,body.afk-readable #afk-card-ascension-body{padding:12px}
 body.afk-readable :is(#m-wiki-body,#m-dex-results){padding:10px}
 body.afk-readable .afk-guide-page{gap:6px;font-size:13px}
}
`;
    document.head.appendChild(s);
    
    var dialogs = { 'm-wiki-modal': '\u5192\u96aa\u5c0f\u767e\u79d1', 'm-dex-modal': '\u602a\u7269\u8207\u6389\u843d\u67e5\u8a62', 'item-modal': '\u7269\u54c1\u8aaa\u660e', 'poly-modal': '\u9078\u64c7\u8b8a\u8eab', 'afk-toggles-overlay': '\u5916\u639b\u958b\u95dc', 'afk-alert-card': '\u63d0\u793a', 'afk-confirm-card': '\u78ba\u8a8d' };
    function label(node) {
        if (!node || node.nodeType !== 1) return;
        if (dialogs[node.id]) { node.setAttribute('role','dialog'); node.setAttribute('aria-modal','true'); node.setAttribute('aria-label',dialogs[node.id]); }
    }
    Object.keys(dialogs).forEach(function (id) { label(document.getElementById(id)); });
    if (document.body && window.MutationObserver) new MutationObserver(function (list) { list.forEach(function (record) { record.addedNodes.forEach(label); }); }).observe(document.body,{childList:true});
    
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Tab' || T && !T.enabled('readability')) return;
        var d = document.activeElement && document.activeElement.closest('[role="dialog"]'); if (!d) return;
        var list = Array.from(d.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),summary,[tabindex="0"]')).filter(function (el) { return el.getClientRects().length > 0; });
        if (!list.length) return;
        if (e.shiftKey && document.activeElement === list[0]) { e.preventDefault(); list[list.length-1].focus(); }
        else if (!e.shiftKey && document.activeElement === list[list.length-1]) { e.preventDefault(); list[0].focus(); }
    });
})();

}catch(e){try{console.error("[pack] afk-readability.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'craftinfo', name: '\u88fd\u4f5c\u6e05\u55ae\u986f\u793a\u6210\u54c1\u80fd\u529b', group: '\u67e5\u8a62\u8207\u8cc7\u8a0a',
    desc: '\u88fd\u4f5c NPC \u7684\u6bcf\u4e00\u5217\u4e0b\u9762\u591a\u4e00\u884c\u300c\u6210\u54c1\u80fd\u529b\u300d\uff0c\u9ede\u958b\u5c31\u770b\u5f97\u5230\u505a\u51fa\u4f86\u7684\u6771\u897f\u6709\u4ec0\u9ebc\u80fd\u529b\uff08\u624b\u6a5f\u4e0d\u7528\u9577\u6309\u5716\u793a\uff09\uff1b\u624b\u6a5f\u7248\u7684\u88fd\u4f5c\u6309\u9215\u63db\u5230\u4e0b\u4e00\u884c\uff0c\u4e0d\u84cb\u4f4f\u6750\u6599' });
  
  
  
  if (T && T.register) T.register({ id: 'craftall', name: '\u88fd\u4f5c\uff1a\u5168\u90e8\u505a', group: '\u904a\u6232\u4ecb\u9762', seal: true,
    desc: '\u88fd\u4f5c\u6e05\u55ae\u6bcf\u4e00\u5217\u591a\u4e00\u500b\u300c\u5168\u90e8\u300d\u6309\u9215\uff0c\u6750\u6599\u5920\u505a\u5e7e\u500b\u5c31\u4e00\u6b21\u505a\u5b8c\uff08\u5148\u78ba\u8a8d\uff09' });
  (function () {
    if ((T && !T.enabled('craftall')) || typeof W.craftActionHtml !== 'function' || typeof W.doCraft !== 'function') return;
    var oAct = W.craftActionHtml;
    W.craftActionHtml = function (npcId, idx) {
      var h = oAct.apply(this, arguments);
      try {
        var btn = '<button type="button" class="btn bg-amber-800 hover:bg-amber-700 border-amber-500 py-2 px-3 font-bold shadow" title="\u6750\u6599\u5920\u505a\u5e7e\u500b\u5c31\u4e00\u6b21\u505a\u5b8c" onclick="event.stopPropagation();__afkCraftAll(\'' + String(npcId).replace(/[^\w-]/g, '') + '\',' + (Number(idx) || 0) + ')">\u5168\u90e8</button>';
        var i = h.lastIndexOf('</div>'); if (i < 0) return h;
        return h.slice(0, i) + btn + h.slice(i);
      } catch (e) { return h; }
    };
    try { (0, eval)('craftActionHtml = window.craftActionHtml'); } catch (e) {}
    W.__afkCraftAll = function (npcId, idx) {
      var r = (typeof CRAFT_RECIPES !== 'undefined' && CRAFT_RECIPES[npcId]) ? CRAFT_RECIPES[npcId][idx] : null; if (!r) return;
      var n = 0;
      try { if (typeof RECIPE_BY_RESULT !== 'undefined' && !RECIPE_BY_RESULT && typeof buildRecipeIndex === 'function') buildRecipeIndex(); n = maxMakeRecipe(r); } catch (e) { n = 0; }
      var inp = document.getElementById('craft-qty-' + npcId + '-' + idx);
      var go = function () { if (inp) inp.value = Math.max(1, n); W.doCraft(npcId, idx); };
      if (n < 2) { go(); return; }   
      var d = DB.items[r.result] || {}, out = n * (r.yield || 1);
      var msg = '\u6750\u6599\u5920\u505a ' + n.toLocaleString() + ' \u6b21\uff0c\u4e00\u5171\u5f97\u5230\u300c' + (d.n || r.result) + '\u300d×' + out.toLocaleString() + '\u3002\n\u9700\u8981\u7684\u4e2d\u9593\u6750\u6599\u6703\u81ea\u52d5\u5148\u505a\u597d\uff0c\u80cc\u5305\u4e0d\u5920\u7684\u6750\u6599\u5f9e\u5009\u5eab\u6263\u3002\n\n\u78ba\u5b9a\u5168\u90e8\u88fd\u4f5c\u55ce\uff1f';
      if (W.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u5168\u90e8\u88fd\u4f5c', message: msg, okText: '\u5168\u90e8\u88fd\u4f5c', cancelText: '\u53d6\u6d88', onOk: go });
      else if (W.confirm(msg)) go();
    };
  })();

  if (T && !T.enabled('craftinfo')) return;
  if (typeof W.renderUniversalCraft !== 'function' || typeof W.buildItemDescHTML !== 'function') return;

  var MQ = '(max-width: 768px), (max-height: 520px) and (pointer: coarse)';
  var css = function () {
    if (document.getElementById('afk-craftinfo-css')) return;
    var st = document.createElement('style'); st.id = 'afk-craftinfo-css';
    st.textContent = '.afk-craft-use{margin-top:2px;font-size:13px;color:#cbd5e1;max-width:100%}'
      + '.afk-craft-use>summary{cursor:pointer;color:#7dd3fc;font-weight:700;list-style:none;display:inline-flex;align-items:center;gap:4px;min-height:28px}'
      + '.afk-craft-use>summary::-webkit-details-marker{display:none}'
      + '.afk-craft-use>summary::before{content:"\u25b8";transition:transform .15s}'
      + '.afk-craft-use[open]>summary::before{transform:rotate(90deg)}'
      + '.afk-craft-use .afk-craft-body{margin-top:4px;padding:6px 8px;border:1px solid #334155;border-radius:6px;background:rgba(15,23,42,.7);line-height:1.55}'
      + '@media ' + MQ + '{'
      + '#interaction-content .afk-craft-row{flex-wrap:wrap !important;row-gap:8px}'
      + '#interaction-content .afk-craft-row>div:first-child{flex:1 1 100% !important}'
      + '#interaction-content .afk-craft-row>div:last-child{flex:1 1 100%;justify-content:flex-end}'
      + '.afk-craft-use{font-size:14px}'
      + '}';
    (document.head || document.documentElement).appendChild(st);
  };
  var decorate = function (div) {
    if (!div) return 0;
    css();
    var n = 0;
    div.querySelectorAll('.tip-host[data-tip-craft]').forEach(function (host) {
      var id = host.getAttribute('data-tip-id'), d = id && DB.items[id]; if (!d) return;
      var row = host.closest('.list-item'); if (row) row.classList.add('afk-craft-row');
      var col = host.nextElementSibling; if (!col || col.querySelector('.afk-craft-use')) return;
      var it = { id: id, uid: 'craft-info', cnt: 1, en: 0, bless: false, anc: false, attr: false, seteff: false };
      var body = '';
      try { body = W.buildItemDescHTML(it); } catch (e) { body = ''; }
      if (!body) return;
      var det = document.createElement('details'); det.className = 'afk-craft-use';
      det.innerHTML = '<summary>\u6210\u54c1\u80fd\u529b</summary><div class="afk-craft-body">' + body + '</div>';
      det.addEventListener('click', function (ev) { ev.stopPropagation(); });   
      col.appendChild(det); n++;
    });
    return n;
  };
  var o = W.renderUniversalCraft;
  W.renderUniversalCraft = function (div) {
    var r = o.apply(this, arguments);
    try { decorate(div); } catch (e) { console.warn('[AFK-craftinfo]', e); }
    return r;
  };
  W.__afkCraftInfo = { decorate: decorate };
})();

}catch(e){try{console.error("[pack] afk-craftinfo.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.mobs || !DB.maps) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var on = function () { var p = P(); return !!(p && p.classicMode); };
  
  var bugsOn = function () { return on() && era() === 0; };
  var sys = function (h) { try { if (typeof logSys === 'function' && !S().ff) logSys(h); } catch (e) {} };
  var hunting = function () { try { var c = mapState && mapState.current; return !!c && String(c).indexOf('town_') !== 0; } catch (e) { return false; } };

  
  var NET = { every: 600, rate: 0.05, dur: 100 };
  var net = { dc: 0, lagUntil: 0, lastRoll: null, shadowUntil: 0, orinUntil: 0, dogUid: null, dogUntil: 0 };
  var banner = function (txt) {
    var el = document.getElementById('afk-classic-net');
    if (!txt) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'afk-classic-net'; el.style.cssText = 'position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:9800;padding:10px 18px;border:1px solid #64748b;border-radius:6px;background:rgba(15,23,42,.92);color:#e2e8f0;font-size:15px;font-weight:700;pointer-events:none;text-shadow:0 1px 2px #000'; document.body.appendChild(el); }
    el.textContent = txt;
  };
  var lagging = function () { return bugsOn() && tk() < net.lagUntil; };
  var bugged = function (m) { return !!(m && m._afkBugUntil && tk() < m._afkBugUntil); };
  var rollNet = function () {
    var t = tk(); if (net.lastRoll == null) net.lastRoll = t;
    if (t - net.lastRoll < NET.every) return;
    net.lastRoll = t;
    if (Math.random() < NET.rate) {
      if (Math.random() < 0.5) { net.shadowUntil = t + NET.dur; sys('<span class="text-sky-300 font-bold">\ud83d\udc64 \u5f71\u5b50\u6253\u6cd5\uff01</span>\u64a5\u63a5\u65b7\u7dda\u3001\u602a\u7269\u9084\u5728\u6253\u4f60\u7559\u5728\u539f\u5730\u7684\u5f71\u5b50\u2014\u201410 \u79d2\u5167\u602a\u7269\u6253\u4e0d\u5230\u4f60\uff0c\u4f60\u7167\u6a23\u80fd\u653b\u64ca\u3002'); }
      else { net.dc = NET.dur; sys('<span class="text-slate-300 font-bold">\ud83d\udcde \u561f\u2014\u2014\u561f\u2014\u2014\u64a5\u63a5\u65b7\u7dda\u4e86\u2026\u2026</span>\u89d2\u8272\u8207\u602a\u7269\u5168\u90e8\u505c\u6b62 10 \u79d2\u3002'); }
    }
    if (Math.random() < NET.rate) { net.lagUntil = t + NET.dur; sys('<span class="text-amber-300 font-bold">\ud83d\udc22 LAG \u4e86\uff01</span>\u89d2\u8272 10 \u79d2\u52d5\u4e0d\u4e86\uff08\u4e0d\u80fd\u653b\u64ca\u3001\u65bd\u6cd5\u3001\u559d\u6c34\uff09\uff0c\u602a\u7269\u7167\u6253\u3002'); }
    if (Math.random() < NET.rate) {
      var alive = (mapState.mobs || []).filter(function (m) { return m && !m._dead && m.curHp > 0; });
      if (alive.length) { var m = alive[Math.floor(Math.random() * alive.length)]; m._afkBugUntil = t + NET.dur; m._afkBugHp = m.curHp; sys('<span class="text-fuchsia-300 font-bold">\ud83d\udc1b \u602a\u4e2d BUG\uff01</span>' + m.n + ' \u5361\u5728\u7246\u88e1\uff0c10 \u79d2\u5167\u6253\u4e0d\u6389\u8840\u3002'); }
    }
    if (Math.random() < NET.rate) rollDog(t);   
    if (floorOf(mapState.current) >= 0 && Math.random() < NET.rate) { net.orinUntil = t + NET.dur; sys('<span class="text-yellow-300 font-bold">\ud83d\udeaa \u6b50\u6797\u623f\u5b9a\u602a\uff01</span>\u628a\u602a\u5f15\u9032\u623f\u9593\uff0c\u7260\u5011\u5361\u5728\u9580\u53e3\u767c\u5446\u2014\u201410 \u79d2\u5167\u602a\u7269\u6253\u4e0d\u5230\u4f60\u3002'); }
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var c = bugsOn() && hunting() && P() && !P().dead;
      if (c && net.dc > 0) {   
        net.dc--; banner((net.crash ? '\ud83d\udca5 \u958b\u670d\u591c\u7206\u6a5f\uff0119 \u53f0\u4f3a\u670d\u5668 × 4,000 \u4eba\u64e0\u7206\u4e86\u2026\u2026\u6392\u968a\u91cd\u9023\u4e2d\uff08' : '\ud83d\udcde \u9023\u7dda\u4e2d\u65b7\u2026\u2026\u91cd\u65b0\u9023\u7dda\u4e2d\uff08') + Math.ceil(net.dc / 10) + ' \u79d2\uff09');
        if (net.dc <= 0 && net.crash) { net.crash = false; banner(null); sys('<span class="text-emerald-300">\u4f3a\u670d\u5668\u91cd\u958b\u5b8c\u6210\uff0c\u7d42\u65bc\u9023\u4e0a\u4e86\u3002\u6b61\u8fce\u4f86\u5230\u5929\u5802\u3002</span>'); return; }
        if (net.dc <= 0) { banner(null); sys('<span class="text-emerald-300">\u91cd\u65b0\u9023\u7dda\u6210\u529f\u3002</span>'); }
        return;
      }
      var snap = [];
      if (c) (mapState.mobs || []).forEach(function (m) { if (bugged(m)) snap.push([m, m.curHp]); });
      var r = oTick.apply(this, arguments);
      try {
        snap.forEach(function (x) { if (x[0].curHp < x[1]) x[0].curHp = x[1]; });
        if (c) { launchNight(); rollNet(); var t2 = tk(); banner(lagging() ? '\ud83d\udc22 LAG\u2026\u2026\uff08' + Math.ceil((net.lagUntil - t2) / 10) + ' \u79d2\uff09' : (t2 < net.shadowUntil ? '\ud83d\udc64 \u5f71\u5b50\u6253\u6cd5\u4e2d\uff08' + Math.ceil((net.shadowUntil - t2) / 10) + ' \u79d2\uff09' : (t2 < net.orinUntil ? '\ud83d\udeaa \u6b50\u6797\u623f\u5b9a\u602a\u4e2d\uff08' + Math.ceil((net.orinUntil - t2) / 10) + ' \u79d2\uff09' : null))); }
        else if (net.dc <= 0) banner(null);
      } catch (e) {}
      return r;
    };
  }
  
  ['playerAttack', 'castSkill'].forEach(function (fn) {
    var o = W[fn]; if (typeof o !== 'function') return;
    W[fn] = function () { if (lagging()) return false; return o.apply(this, arguments); };
  });
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (u) {
      if (lagging()) { var p = P(), it = p && (p.inv || []).find(function (i) { return i.uid === u; }), d = it && DB.items[it.id]; if (d && (d.type === 'pot' || d.type === 'potion' || /potion/.test(it.id))) return false; }
      return oUse.apply(this, arguments);
    };
  }
  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mapState && mapState.mobs ? mapState.mobs[idx] : null;
      if (bugsOn() && m && !m._dead && bugged(m)) { m.curHp = Math.max(1, m._afkBugHp || 1); return; }
      return oKill.apply(this, arguments);
    };
  }

  
  if (typeof W.mobHasTag === 'function') {
    var oTag = W.mobHasTag;
    W.mobHasTag = function (m, tag) { if (tag === 'undead' && on() && m && m.boss) return true; return oTag.apply(this, arguments); };
  }
  if (typeof W.tryInstakill === 'function') {
    var oIK = W.tryInstakill;
    W.tryInstakill = function (m, ik, skillName, idx, deferKill) {
      if (!(on() && m && m.boss && ik && ik.tag === 'undead')) return oIK.apply(this, arguments);
      if (typeof ik.p === 'number') { if (Math.random() >= ik.p) return false; }
      else if (typeof abnormalMagicHit === 'function' && !abnormalMagicHit(m, ik.cap)) return false;
      try { logCombat(skillName + ' \u4f7f <span class="' + getMobColor(m.lv) + '">' + m.n + '</span> \u5316\u70ba\u5875\u571f\uff01\uff08\u4e0d\u6b7b\u7cfb\u982d\u76ee\uff09', 'player-special'); } catch (e) {}
      m.curHp = 0;
      if (!deferKill) killMob(idx);
      return true;
    };
  }

  
  var FLOORS = ['zone_06', 'zone_07', 'zone_08', 'zone_09', 'zone_10', 'zone_11', 'zone_12'];
  var STAIRS = 'afk_gd_stairs';
  if (!DB.mobs[STAIRS]) {
    var st0 = DB.mobs.pride_stairs ? JSON.parse(JSON.stringify(DB.mobs.pride_stairs)) : { lv: 1, s: 'L', beh: '\u88ab\u52d5', race: '\u5efa\u7bc9', boss: true, noAutoTeleport: true, e: 'none', hp: 1, ac: 10, mr: 0, exp: 0, goldMin: 0, goldMax: 0, atkSpd: 60, dmg: [1, 1], db: 0, hit: 0 };
    st0.n = '\u5f80\u4e0a\u7684\u968e\u68af'; st0.afkGdStairs = true; st0.boss = false; st0.noAutoTeleport = true; st0.race = '\u5efa\u7bc9';
    DB.mobs[STAIRS] = st0;
    try { if (typeof MOB_ANIM_ALIAS !== 'undefined' && !MOB_ANIM_ALIAS['\u5f80\u4e0a\u7684\u968e\u68af']) MOB_ANIM_ALIAS['\u5f80\u4e0a\u7684\u968e\u68af'] = '\u5f80\u4e0a\u5c64\u7684\u6a13\u68af'; } catch (e) {}
  }
  var floorOf = function (map) { return FLOORS.indexOf(map); };
  var climbing = false;
  if (typeof W.mapOptDisabled === 'function') {
    var oDis = W.mapOptDisabled;
    W.mapOptDisabled = function (m) {
      if (m && on() && !climbing) { var f = floorOf(m.v); if (f >= 1 && !(mapState && mapState.current === m.v)) return true; }   
      return oDis.apply(this, arguments);
    };
  }
  var special = function () { return (mapState.mobs || []).some(function (m) { return m && !m._dead && m.curHp > 0 && (m.boss || m.afkGdStairs); }); };
  var mkMob = function (id) { var b = DB.mobs[id]; return Object.assign({}, b, { curHp: b.hp, uid: uid(), _born: ++_mobBornSeq, _bornMs: Date.now(), _magCd: {}, justHit: false, st: newMobStatus() }); };
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      var f = on() && mapState ? floorOf(mapState.current) : -1;
      if (f < 0) return oSpawn.apply(this, arguments);
      var pool = DB.maps[mapState.current] || [], bosses = pool.filter(function (id) { return DB.mobs[id] && DB.mobs[id].boss; }), normal = pool.filter(function (id) { return DB.mobs[id] && !DB.mobs[id].boss; });
      var r = Math.random(), want = special() ? null : (r < 0.05 && f < FLOORS.length - 1 ? 'stairs' : (r < 0.10 && bosses.length ? 'boss' : null));
      if (want === 'stairs') { mapState.mobs[idx] = mkMob(STAIRS); try { if (!S().ff) renderMobs(); } catch (e) {} return; }
      if (want === 'boss') { mapState.forceBoss = true; return oSpawn.apply(this, arguments); }
      mapState.forceBoss = false;
      var res = oSpawn.apply(this, arguments);
      var m = mapState.mobs[idx];
      if (m && m.boss && normal.length) {   
        mapState.mobs[idx] = mkMob(normal[Math.floor(Math.random() * normal.length)]);
        try { if (typeof applySherineBuff === 'function') applySherineBuff(idx); } catch (e) {}
        try { if (!S().ff) renderMobs(); } catch (e) {}
      }
      return res;
    };
  }
  var goFloor = function (f) {
    climbing = true;
    try { setMapSelectors(FLOORS[f]); changeMap(true); } finally { climbing = false; }
  };
  if (typeof W.killMob === 'function') {
    var oKill2 = W.killMob;
    W.killMob = function (idx) {
      var m = mapState && mapState.mobs ? mapState.mobs[idx] : null;
      if (m && m.afkGdStairs && !m._dead) {
        var f = floorOf(mapState.current);
        m._dead = true; m.curHp = 0; mapState.mobs[idx] = null;
        if (f >= 0 && f < FLOORS.length - 1) {
          sys('<span class="text-amber-300 font-bold">\u4f60\u627e\u5230\u4e86\u5f80\u4e0a\u7684\u968e\u68af\uff0c\u524d\u5f80\u53e4\u9b6f\u4e01\u5730\u76e3 ' + (f + 2) + ' \u6a13\u3002</span>');
          setTimeout(function () { try { if (mapState.current === FLOORS[f]) goFloor(f + 1); } catch (e) {} }, 300);
        }
        return;
      }
      return oKill2.apply(this, arguments);
    };
  }

  
  var ORIN = 'npc_afk_classic_orin', SHOP = { scroll_weapon: 1, scroll_armor: 1 };
  var orinOn = function () { var p = P(); return !!(p && p._afkOrin); };
  var syncOrin = function () {
    try {
      var town = DB.towns.town_gludin; if (!town) return;
      var has = town.npcs.some(function (n) { return n.id === ORIN; });
      if (orinOn() && !has) town.npcs.push({ id: ORIN, n: '\u6b50\u6797', title: '\u795e\u79d8\u5546\u4eba', type: 'craft', d: '\u525b\u5f9e\u53e4\u9b6f\u4e01\u5730\u76e3\u6df1\u8655\u56de\u4f86\u7684\u5192\u96aa\u8005\u624d\u9047\u5f97\u5230\u7684\u5546\u4eba\u3002\u4ed6\u58d3\u4f4e\u8072\u97f3\u8aaa\uff1a\u300c\u5225\u8072\u5f35\uff0c\u9019\u5169\u5f35\u5377\u8ef8\u662f\u6211\u5f9e 7 \u6a13\u5e36\u51fa\u4f86\u7684\u3002\u300d' });
      if (!orinOn() && has) town.npcs = town.npcs.filter(function (n) { return n.id !== ORIN; });
    } catch (e) {}
  };
  try { if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[ORIN]) NPC_SPR_FIXED[ORIN] = '1254'; } catch (e) {}
  if (typeof W.changeMap === 'function') {
    var oChange = W.changeMap;
    W.changeMap = function () {
      var from = mapState && mapState.current;
      try {
        var sel = document.getElementById('map-select'), tgt = sel && sel.value;
        if (on() && from && tgt !== from && (!tgt || sealedMap(tgt))) {   
          if (typeof syncMapSelectors === 'function') syncMapSelectors();
          sys('<span class="text-red-400">\u7d93\u5178\u4e16\u754c\u7684\u9019\u500b\u6642\u4ee3\u9084\u6c92\u6709\u90a3\u500b\u5730\u65b9\u3002</span>');
          return false;
        }
      } catch (e) {}
      var r = oChange.apply(this, arguments);
      try {
        var p = P(), to = mapState && mapState.current;
        if (p && on() && to !== from) {
          if (to === 'zone_12') p._afkGd7 = true;
          if (to && String(to).indexOf('town_') === 0) {
            if (p._afkGd7) { p._afkGd7 = false; p._afkOrin = { scroll_weapon: 1, scroll_armor: 1 }; sys('<span class="text-yellow-300">\u5f9e\u53e4\u9b6f\u4e01\u5730\u76e3 7 \u6a13\u5e73\u5b89\u6b78\u4f86\u2014\u2014\u807d\u8aaa\u53e4\u9b6f\u4e01\u6751\u838a\u4f86\u4e86\u4e00\u4f4d\u53eb\u300c\u6b50\u6797\u300d\u7684\u5546\u4eba\u3002</span>'); }
          } else if (p._afkOrin) { p._afkOrin = null; sys('<span class="text-slate-400">\u4f60\u51fa\u767c\u4e86\uff0c\u53e4\u9b6f\u4e01\u6751\u838a\u7684\u6b50\u6797\u4e5f\u4e0d\u898b\u4e86\u8e64\u5f71\u3002</span>'); }
        }
      } catch (e) {}
      syncOrin(); syncAncient();
      return r;
    };
  }
  var renderOrin = function (div) {
    var p = P(), st = (p && p._afkOrin) || {};
    var row = function (id) {
      var d = DB.items[id] || {}, left = st[id] || 0, price = Math.max(1, Number(d.p) || 0);
      return '<div class="flex items-center justify-between gap-2"><span>' + (d.n || id) + '\uff08\u5269 ' + left + ' \u5f35\u30fb' + price.toLocaleString() + ' \u91d1\u5e63\uff09</span><button type="button" class="btn" data-orin="' + id + '"' + (left > 0 ? '' : ' disabled') + '>\u8cfc\u8cb7</button></div>';
    };
    div.innerHTML = '<div class="text-sm space-y-2"><div class="text-slate-300">\u300c\u5225\u8072\u5f35\uff0c\u9019\u5169\u5f35\u5377\u8ef8\u662f\u6211\u5f9e 7 \u6a13\u5e36\u51fa\u4f86\u7684\u3002\u4f60\u4e00\u51fa\u767c\uff0c\u6211\u5c31\u5f97\u8d70\u4e86\u3002\u300d</div>' + Object.keys(SHOP).map(row).join('') + '</div>';
    div.onclick = function (e) {
      var b = e.target.closest('[data-orin]'); if (!b || b.disabled || !p || !p._afkOrin) return;
      var id = b.getAttribute('data-orin'), d = DB.items[id] || {}, price = Math.max(1, Number(d.p) || 0);
      if (!Object.prototype.hasOwnProperty.call(SHOP, id) || !(Number(p._afkOrin[id]) >= 1)) return;   
      if ((p.gold || 0) < price) { sys('<span class="text-red-400">\u91d1\u5e63\u4e0d\u8db3\u3002</span>'); return; }
      p.gold -= price; p._afkOrin[id]--; gainItem(id, 1, true);
      sys('<span class="text-amber-200">\u5411\u6b50\u6797\u8cb7\u4e86\u4e00\u5f35' + d.n + '\u3002</span>');
      try { updateUI(); renderTabs(true); saveGame(); } catch (e2) {}
      renderOrin(div);
    };
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try { var div = document.getElementById('interaction-content'); if (div && npcId === ORIN) renderOrin(div); if (div && npcId === 'npc_afk_trilogy') renderTrilogy(div); if (div && npcId === ANC) renderAncient(div);  } catch (e) {}
      return r;
    };
  }
  if (typeof W.loadGame === 'function') { var oLoad = W.loadGame; W.loadGame = function () { var r = oLoad.apply(this, arguments); try { if (pendingConvert) { var _tri = pendingConvert === 2; pendingConvert = false; convertToClassic(_tri); } syncProxy(); syncOrin(); syncAncient(); migrateAll(); sealAll(P()); } catch (e) {} return r; }; }

  
  var OPEN = { royal: 1, knight: 1, elf: 1, mage: 1 };
  var openCls = function (c) { return !!OPEN[c] || (c === 'dark' && trilogyUnlocked()); };
  var SEAL_ALL = ['dark', 'illusionist', 'Dknight', 'warrior', 'aw_berserker', 'aw_thunder', 'aw_paladin', 'aw_darkknight', 'aw_runeblade'];
  var sealBtns = function () { return SEAL_ALL.filter(function (k) { return !(k === 'dark' && trilogyUnlocked()); }); };
  var classicChecked = function () { var el = document.getElementById('create-classic-toggle'); return !!(el && el.checked); };
  var paintSeal = function () {
    var c = classicChecked();
    SEAL_ALL.forEach(function (k) { var b = document.getElementById('btn-class-base-' + k); if (!b) return; if (sealBtns().indexOf(k) < 0) { b.style.opacity = ''; b.style.filter = ''; b.title = b.getAttribute('data-afk-title') || b.title; return; } b.style.opacity = c ? '.3' : ''; b.style.filter = c ? 'grayscale(1)' : ''; b.title = c ? '\u7d93\u5178\u6a21\u5f0f\uff1a\u9ed1\u6697\u5996\u7cbe\u4e4b\u5f8c\u7684\u8077\u696d\u5c1a\u672a\u767b\u5834\uff08\u5c01\u5370\uff09' : (b.getAttribute('data-afk-title') || b.title); });
  };
  try { SEAL_ALL.forEach(function (k) { var b = document.getElementById('btn-class-base-' + k); if (b) b.setAttribute('data-afk-title', b.title); }); } catch (e) {}
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'create-classic-toggle') { paintSeal(); if (classicChecked() && typeof curCreate !== 'undefined' && curCreate.cls && !openCls(curCreate.cls) && typeof selectClass === 'function') selectClass('m_royal'); } });
  if (typeof W.selectClassBase === 'function') {
    var oSel = W.selectClassBase;
    W.selectClassBase = function (base) { if (classicChecked() && sealBtns().indexOf(base) >= 0) { alert(trilogyUnlocked() ? '\u7d93\u5178\u6a21\u5f0f\u53ea\u6709\u738b\u65cf\u3001\u9a0e\u58eb\u3001\u5996\u7cbe\u3001\u6cd5\u5e2b\u3001\u9ed1\u6697\u5996\u7cbe\u3002' : '\u7d93\u5178\u6a21\u5f0f\u4e00\u958b\u59cb\u662f\u5e8f\u7ae0\uff0c\u53ea\u6709\u738b\u65cf\u3001\u9a0e\u58eb\u3001\u5996\u7cbe\u3001\u6cd5\u5e2b\u3002\u8981\u6709\u7d93\u5178\u89d2\u8272\u5728\u5e2d\u7433\u795e\u6bbf\u9032\u5165\u9ed1\u5996\u4e09\u90e8\u66f2\uff0c\u624d\u80fd\u5275\u9ed1\u6697\u5996\u7cbe\u3002'); return; } return oSel.apply(this, arguments); };
  }
  if (typeof W.startGame === 'function') {
    var oStart = W.startGame;
    W.startGame = function () { if (classicChecked() && typeof curCreate !== 'undefined' && curCreate.cls && !openCls(curCreate.cls)) { alert('\u7d93\u5178\u6a21\u5f0f\u76ee\u524d\u7684\u6642\u4ee3\u4e0d\u80fd\u5275\u9019\u500b\u8077\u696d\u3002'); return; } var r = oStart.apply(this, arguments); try { syncProxy(); } catch (e) {} return r; };
  }
  if (typeof W.showCreation === 'function') { var oShow = W.showCreation; W.showCreation = function () { var r = oShow.apply(this, arguments); paintSeal(); return r; }; }


  
  var launchNight = function () {
    var p = P(); if (!p || p._afkLaunched) return;
    p._afkLaunched = true; net.dc = 300; net.crash = true;
    sys('<span class="text-red-300 font-bold">\ud83d\udca5 \u958b\u670d\u7576\u665a\uff0c\u4f3a\u670d\u5668\u7206\u4e86\uff01</span>19 \u53f0\u4f3a\u670d\u5668\u3001\u6bcf\u53f0 4,000 \u4eba\u540c\u6642\u6e67\u5165\u2014\u2014\u6392\u968a\u91cd\u9023 30 \u79d2\u3002');
  };

  
  var rollDog = function (t) {
    var pets = [];
    try { if (typeof petsOutList === 'function') pets = petsOutList().filter(function (x) { return x && (x.hp || 0) > 0; }); } catch (e) {}
    if (pets.length) { var d = pets[Math.floor(Math.random() * pets.length)]; net.dogUid = 'pet:' + d.uid; net.dogUntil = t + NET.dur; sys('<span class="text-orange-300 font-bold">\ud83d\udc15 \u7121\u6575\u72d7\uff01</span>\u4f60\u4e00\u76f4\u5c0d ' + (d.name || d.form) + ' \u4e0b\u300c\u505c\u7559\u300d\uff0c\u7260\u5361\u4f4f\u4e86\u2014\u201410 \u79d2\u5167\u4e0d\u6703\u53d7\u50b7\u3002'); return; }
    var al = ((P() && P().allies) || []).filter(function (a) { return a && (a.curHp || 0) > 0; });
    if (al.length) { var a = al[Math.floor(Math.random() * al.length)]; net.dogUid = 'ally:' + (a._allyName || a.n || ''); net.dogUntil = t + NET.dur; sys('<span class="text-orange-300 font-bold">\ud83d\udc15 \u7121\u6575\u72d7\uff01</span>' + (a._allyName || '\u50ad\u5175') + ' \u88ab\u4f60\u5361\u5728\u539f\u5730\u2014\u201410 \u79d2\u5167\u4e0d\u6703\u53d7\u50b7\u3002'); }
  };
  var dogOn = function (key) { return bugsOn() && net.dogUid === key && tk() < net.dogUntil; };
  if (typeof W.petDevotionGuardOn === 'function') {
    var oGuard = W.petDevotionGuardOn;
    W.petDevotionGuardOn = function (pt) { if (pt && dogOn('pet:' + pt.uid)) return true; return oGuard.apply(this, arguments); };
  }
  var mobsIdle = function () { var t = tk(); return bugsOn() && hunting() && (t < net.shadowUntil || t < net.orinUntil); };
  var oTaken = W.__afkTaken;
  W.__afkTaken = function (ent, dmg) {
    var v = typeof oTaken === 'function' ? oTaken.apply(this, arguments) : dmg;
    try {
      if (on() && ent) {
        var p = P(), isAlly = ent !== p && !!ent._allyName;
        if ((ent === p || isAlly) && mobsIdle()) return 0;
        if (isAlly && dogOn('ally:' + ent._allyName)) return 0;
      }
    } catch (e) {}
    return v;
  };

  
  
  
  var TRI_KEY = 'afk_classic_trilogy';
  try { var _old = Number(localStorage.getItem('afk_classic_era')); if (_old >= 1) localStorage.setItem(TRI_KEY, '1'); localStorage.removeItem('afk_classic_era'); } catch (e) {}
  var trilogyUnlocked = function () { try { return localStorage.getItem(TRI_KEY) === '1'; } catch (e) { return false; } };
  var era = function (p) { p = p || P(); return (p && (p.cls === 'dark' || p._afkEra >= 1)) ? 1 : 0; };
  var setEra = function (n, p) { p = p || P(); if (!p) return; p._afkEra = n >= 1 ? 1 : 0; if (n >= 1) { try { localStorage.setItem(TRI_KEY, '1'); } catch (e) {} } };
  var CHAPTERS = [
    { n: '\u5149\u8207\u5f71\uff08\ube5b\uacfc \uadf8\ub9bc\uc790\uff09', kr: '2003-08-06', tw: '2003-11', d: '\u9ed1\u6697\u5996\u7cbe\u767b\u5834\uff1b\u6545\u9109\u6c89\u9ed8\u6d1e\u7a74\uff1b\u5922\u5e7b\u4e4b\u5cf6\uff1b\u50b2\u6162\u4e4b\u5854 11\uff5e50 \u6a13\uff1b\u92fc\u722a\u7206\u64ca\u3001\u96d9\u5200\u96d9\u64ca' },
    { n: '\u5929\u8207\u5730\uff08\ud558\ub298\uacfc \ub545\uff09', kr: '2004-05-27', tw: '2004-07', d: '\u62c9\u65af\u5854\u5df4\u5fb7\u5f9e\u5730\u9053\u5165\u4fb5\u53e4\u9b6f\u4e01\u5468\u908a\uff1b\u5730\u4e0b\u6d1e\u7a74 1\uff5e3 \u6a13\uff1b\u53e4\u4ee3\u7269\u54c1\u5546\u4eba\uff1b\u50b2\u6162\u4e4b\u5854\u5230 100 \u6a13' },
    { n: '\u751f\u8207\u6b7b\uff08\uc0dd\uacfc \uc0ac\uff09', kr: '2004-12-16', tw: '2005-02', d: '\u4eba\u985e\u53cd\u653b\uff1a\u62c9\u65af\u5854\u5df4\u5fb7\u6b63\u9580\u3001\u6b50\u59c6\u7684\u5927\u6d1e\u7a74\u3001\u9b54\u7378\u8a13\u7df4\u5834\u3001\u9ed1\u9b54\u6cd5\u7814\u7a76\u5ba4\u3001\u53e4\u4ee3\u5de8\u4eba\u4e4b\u5893\u3001\u9b54\u7378\u541b\u738b\u4e4b\u5ba4\uff1b\u6cd5\u5e2b\u9ad8\u968e\u9b54\u6cd5\u958b\u653e' }
  ];
  var ERAS = [
    { key: 'part1', n: '\u5e8f\u7ae0', kr: '1998\uff5e2003', tw: '2000\uff5e2003', lvCap: 50, maps: [],
      d: '\u8aaa\u8a71\u4e4b\u5cf6\u5230\u4e9e\u4e01\u7684 12 \u500b\u7ae0\u7bc0\uff08\u50b2\u6162\u4e4b\u5854 1\uff5e10 \u6a13\uff09\uff1b\u738b\u65cf\u3001\u9a0e\u58eb\u3001\u5996\u7cbe\u3001\u6cd5\u5e2b\u56db\u500b\u8077\u696d\uff1b256K \u64a5\u63a5\u7684\u5404\u7a2e BUG\u3002' },
    { key: 'trilogy', n: '\u9ed1\u5996\u4e09\u90e8\u66f2', kr: '2003\uff5e2004', tw: '2003-11\uff5e2005-02', lvCap: 80,
      maps: ['town_silent', 'silent_outer', 'dream_island', 'pride_11_20', 'pride_21_30', 'pride_31_40', 'pride_41_50',
        'rastabad_cave1', 'rastabad_cave2', 'rastabad_cave3', 'pride_51_60', 'pride_61_70', 'pride_71_80', 'pride_81_90', 'pride_91_100',
        'rastabad_gate', 'hidden_cave', 'rastabad_beast', 'dark_magic_lab', 'giant_tomb', 'king_baranka_room'],
      d: CHAPTERS.map(function (c) { return c.n + '\uff1a' + c.d; }).join('\u3002') + '\u3002\u64a5\u63a5\u90a3\u4e00\u985e BUG \u5168\u90e8\u6d88\u5931\u3002' }
  ];
  var eraDef = function (n) { return ERAS[n == null ? era() : n] || { lvCap: 50, maps: [] }; };

  
  var oCap = W.__afkLvCap;
  W.__afkLvCap = function (p) {
    var base = typeof oCap === 'function' ? oCap(p) : 100;
    var cp = P();
    if (!(cp && cp.classicMode) || !p) return base;
    var cap = eraDef().lvCap || 50;
    if ((p.lv || 1) > cap && !(p._afkGrandLv >= p.lv)) p._afkGrandLv = p.lv;   
    return Math.min(base, Math.max(cap, p._afkGrandLv || 0));
  };

  
  var PART1 = ('town_silver_knight silver_knight training town_elf zone_01 zone_15 zone_16 zone_17 town_talking talking_island_port talking_island zone_13 zone_14 ' +
    'town_gludio elf_forest town_gludin gludio zone_06 zone_07 zone_08 zone_09 zone_10 zone_11 zone_12 kent ' +
    'windwood desert zone_22 zone_23 zone_24 zone_25 zone_32 zone_33 town_heine heine mirror_forest zone_34 zone_35 zone_36 eva_kingdom fafurion_lair ' +
    'town_giran giran zone_18 zone_19 zone_20 zone_21 dragon_valley zone_26 zone_27 zone_28 zone_29 zone_30 zone_31 antaras_lair ' +
    'town_witon fire_dragon valakas_lair town_oren zone_02 zone_03 zone_04 zone_05 town_ivory_tower zone_37 zone_38 zone_39 zone_40 zone_41 crystal_cave1 crystal_cave2 crystal_cave3 ' +
    'town_aden twilight_mt town_pride pride_2_10 town_sherine').split(' ');   
  var allowedSet = function () { var o = {}; PART1.forEach(function (k) { o[k] = 1; }); if (era() >= 1) (eraDef(1).maps || []).forEach(function (k) { o[k] = 1; }); return o; };
  var regionKeys = null;
  var staticMaps = function () { if (regionKeys) return regionKeys; regionKeys = {}; try { MAP_REGIONS.forEach(function (r) { r.maps.forEach(function (m) { regionKeys[m.v] = 1; }); }); } catch (e) {} return regionKeys; };
  var sealedMap = function (v) { if (!on() || !v) return false; if (!staticMaps()[v]) return false; return !allowedSet()[v]; };   
  if (typeof W.regionMapList === 'function') {
    var oRML = W.regionMapList;
    W.regionMapList = function () {
      var list = oRML.apply(this, arguments);
      if (!on()) return list;
      var cur = mapState && mapState.current;
      return list.filter(function (m) { return !sealedMap(m.v) || m.v === cur; }).map(function (m) { if (m.v === 'town_sherine' && m.classicHide) { m = Object.assign({}, m); delete m.classicHide; } return m; });
    };
  }
  if (typeof W.mapOptDisabled === 'function') {
    var oDis2 = W.mapOptDisabled;
    W.mapOptDisabled = function (m) {
      if (m && on()) {
        if (m.v === 'town_sherine') return false;   
        if (sealedMap(m.v) && !(mapState && mapState.current === m.v)) return true;
      }
      return oDis2.apply(this, arguments);
    };
  }
  
  try {
    var ts = DB.towns.town_sherine;
    ts.npcs.forEach(function (n) { if (n.id !== 'npc_afk_trilogy') n.classicHide = true; });
    if (!ts.npcs.some(function (n) { return n.id === 'npc_afk_trilogy'; }))
      ts.npcs.push({ id: 'npc_afk_trilogy', n: '\u5e2d\u7433\u7684\u5973\u796d\u53f8', title: '\u9ed1\u5996\u4e09\u90e8\u66f2', type: 'craft', classicOnly: true, d: '\u4f86\u81ea\u672a\u4f86\u6642\u4ee3\u3001\u4f8d\u5949\u6b7b\u4ea1\u5973\u795e \u5e2d\u7433\u7684\u9ed1\u6697\u5996\u7cbe\u796d\u53f8\u3002\u5979\u554f\uff1a\u300c\u8981\u9032\u5165\u9ed1\u5996\u7684\u4e09\u90e8\u66f2\u55ce\uff1f\u300d' });
    if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED.npc_afk_trilogy) NPC_SPR_FIXED.npc_afk_trilogy = NPC_SPR_FIXED.npc_sherine || '914';
  } catch (e) {}


  
  var renderTrilogy = function (div) {
    var p = P(), cur = era(p);
    var chap = '<div class="text-xs space-y-1">' + CHAPTERS.map(function (c) { return '<div class="p-2 rounded border border-slate-600"><b>' + c.n + '</b><div class="text-slate-400">\u97d3\u7248 ' + c.kr + '\u30fb\u53f0\u7248 ' + c.tw + '</div><div class="text-slate-300">' + c.d + '</div></div>'; }).join('') + '</div>';
    div.innerHTML = '<div class="text-sm space-y-2">' + (cur >= 1
      ? '<div class="text-amber-300">\u300c\u4f60\u5df2\u7d93\u8d70\u5728\u9ed1\u5996\u4e09\u90e8\u66f2\u7684\u6642\u4ee3\u88e1\u4e86\u3002\u300d</div>' + chap
      : '<div class="text-slate-300">\u300c\u8981\u9032\u5165\u9ed1\u5996\u7684\u4e09\u90e8\u66f2\u55ce\uff1f\u5149\u8207\u5f71\u3001\u5929\u8207\u5730\u3001\u751f\u8207\u6b7b\u6703\u4e00\u8d77\u5230\u4f86\u2014\u2014\u9ed1\u6697\u5996\u7cbe\u3001\u62c9\u65af\u5854\u5df4\u5fb7\u3001\u50b2\u6162\u4e4b\u5854\u5230 100 \u6a13\u3001\u7b49\u7d1a\u4e0a\u9650 80\u3002<b class=\"text-red-300\">\u9032\u53bb\u4e4b\u5f8c\u5c31\u56de\u4e0d\u5230\u5e8f\u7ae0\u4e86\u3002</b>\u300d</div>' + chap +
        '<button type="button" class="btn w-full" data-tri="1">\u9032\u5165\u9ed1\u5996\u4e09\u90e8\u66f2</button>') + '</div>';
    div.onclick = function (ev) {
      if (!ev.target.closest('[data-tri]') || era(p) >= 1) return;
      if (!confirm('\u8981\u9032\u5165\u9ed1\u5996\u7684\u4e09\u90e8\u66f2\u55ce\uff1f\n\u9032\u5165\u5f8c\u9019\u500b\u89d2\u8272\u5c31\u56de\u4e0d\u5230\u5e8f\u7ae0\u3002')) return;
      setEra(1, p); regionKeys = null;
      net.dc = 0; net.crash = false; net.lagUntil = 0; net.shadowUntil = 0; net.orinUntil = 0; net.dogUntil = 0; banner(null);
      sys('<span class="text-violet-300 font-bold">\ud83c\udf18 \u4f60\u9032\u5165\u4e86\u9ed1\u5996\u4e09\u90e8\u66f2\u7684\u6642\u4ee3\u3002</span>' + ERAS[1].d + '\u5e33\u865f\u5f9e\u6b64\u53ef\u4ee5\u5275\u9ed1\u6697\u5996\u7cbe\u3002');
      try { syncAncient(); rebuildMapCategoryOptions(); setMapSelectors(mapState.current); calcStats(); saveGame(); } catch (e) {}
      renderTrilogy(div);
    };
  };

  
  if (typeof W.spawnMob === 'function') {
    var oSpawn2 = W.spawnMob;
    W.spawnMob = function (idx) {
      var r = oSpawn2.apply(this, arguments);
      try {
        if (on() && era() >= 1 && mapState.current === 'gludio' && Math.random() < 0.10) {
          var pool = (DB.maps.rastabad_cave1 || []).filter(function (id) { return DB.mobs[id] && !DB.mobs[id].boss; });
          var m0 = mapState.mobs[idx];
          if (pool.length && m0 && !m0.boss) {
            var m = mkMob(pool[Math.floor(Math.random() * pool.length)]); m._afkRasta = true; mapState.mobs[idx] = m;
            if (!S().ff) { sys('<span class="text-red-300">\u2694\ufe0f \u62c9\u65af\u5854\u5df4\u5fb7\u7684\u90e8\u968a\u5f9e\u5730\u9053\u5192\u51fa\u4f86\u4e86\uff1a' + m.n + '</span>'); try { renderMobs(); } catch (e) {} }
          }
        }
      } catch (e) {}
      return r;
    };
  }

  
  var ANC = 'npc_afk_classic_ancient', ANC_TOWNS = ['town_gludin', 'town_oren', 'town_aden'];
  var ancOn = function () { return on() && era() >= 1; };
  var syncAncient = function () {
    ANC_TOWNS.forEach(function (tk2) {
      try {
        var town = DB.towns[tk2]; if (!town) return;
        var has = town.npcs.some(function (n) { return n.id === ANC; });
        if (ancOn() && !has) town.npcs.push({ id: ANC, n: '\u53e4\u4ee3\u7269\u54c1\u5546\u4eba', title: '\u53e4\u4ee3\u6b66\u5668', type: 'craft', classicOnly: true, d: '\u5f9e\u5ee2\u589f\u88e1\u6316\u51fa\u53e4\u4ee3\u6b66\u5668\u7684\u5546\u4eba\u3002\u6bcf\u628a\u7684\u5f37\u5316\u503c\u90fd\u4e0d\u4e00\u6a23\uff0c\u5f9e -2 \u5230 +7\u2014\u2014\u8cb7\u4e4b\u524d\u770b\u6e05\u695a\u3002' });
        if (!ancOn() && has) town.npcs = town.npcs.filter(function (n) { return n.id !== ANC; });
      } catch (e) {}
    });
  };
  try { if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[ANC]) NPC_SPR_FIXED[ANC] = '1254'; } catch (e) {}
  var wpnPool = null;
  var ancPool = function () {
    if (wpnPool) return wpnPool;
    wpnPool = Object.keys(DB.items).filter(function (id) { var d = DB.items[id]; return d && d.type === 'wpn' && !d.relic && !d.unique && !d.noEnhance && !/^relic_|^afk_|_hidden/.test(id) && (d.p || 0) >= 500 && (d.p || 0) <= 300000; });
    return wpnPool;
  };
  var today = function () { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  var ancStock = function (town) {
    var p = P(); if (!p) return [];
    if (!p._afkAnc || p._afkAnc.day !== today()) p._afkAnc = { day: today(), stock: {} };
    if (!p._afkAnc.stock[town]) {
      var pool = ancPool(), st = [];
      for (var i = 0; i < 3 && pool.length; i++) {
        var id = pool[Math.floor(Math.random() * pool.length)], en = Math.floor(Math.random() * 10) - 2, d = DB.items[id];
        st.push({ id: id, en: en, price: Math.max(100, Math.floor((d.p || 1000) * (en > 0 ? 1 + en * 0.6 : 1))), sold: false });
      }
      p._afkAnc.stock[town] = st;
    }
    return p._afkAnc.stock[town];
  };
  var renderAncient = function (div) {
    var p = P(), town = mapState.current, st = ancStock(town);
    var nm2 = function (x) { var d = DB.items[x.id] || {}; return (x.en > 0 ? '+' + x.en + ' ' : (x.en < 0 ? x.en + ' ' : '')) + (d.n || x.id); };
    div.innerHTML = '<div class="text-sm space-y-2"><div class="text-slate-300">\u300c\u90fd\u662f\u5f9e\u62c9\u65af\u5854\u5df4\u5fb7\u7684\u5ee2\u589f\u88e1\u6316\u51fa\u4f86\u7684\u3002\u597d\u58de\u770b\u904b\u6c23\uff0c\u4e00\u5929\u53ea\u6709\u4e09\u628a\u3002\u300d</div>' +
      st.map(function (x, i) { return '<div class="flex items-center justify-between gap-2"><span class="' + (x.en < 0 ? 'text-red-300' : (x.en >= 5 ? 'text-amber-300' : '')) + '">' + nm2(x) + '\uff08' + x.price.toLocaleString() + ' \u91d1\u5e63\uff09</span><button type="button" class="btn" data-anc="' + i + '"' + (x.sold ? ' disabled' : '') + '>' + (x.sold ? '\u5df2\u552e\u51fa' : '\u8cfc\u8cb7') + '</button></div>'; }).join('') + '</div>';
    div.onclick = function (e) {
      var b = e.target.closest('[data-anc]'); if (!b || b.disabled) return;
      var x = st[Number(b.getAttribute('data-anc'))]; if (!x || x.sold) return;
      if ((p.gold || 0) < x.price) { sys('<span class="text-red-400">\u91d1\u5e63\u4e0d\u8db3\u3002</span>'); return; }
      var had = {}; p.inv.forEach(function (i) { had[i.uid] = 1; });
      p.gold -= x.price; x.sold = true; gainItem(x.id, 1, true, true);
      var it = p.inv.find(function (i) { return i.id === x.id && !had[i.uid]; }); if (it) it.en = x.en;
      sys('<span class="text-amber-200">\u5411\u53e4\u4ee3\u7269\u54c1\u5546\u4eba\u8cb7\u4e86 ' + nm2(x) + '\u3002</span>');
      try { updateUI(); renderTabs(true); saveGame(); } catch (e2) {}
      renderAncient(div);
    };
  };


  
  W.__afkClassicDE = function () { return on() && era() >= 1; };
  if (typeof W.filterClassicEffLabels === 'function') {
    var oEff = W.filterClassicEffLabels;
    W.filterClassicEffLabels = function (effArr) {
      var r = oEff.apply(this, arguments);
      try { if (W.__afkClassicDE() && Array.isArray(effArr)) effArr.forEach(function (e) { if (typeof e === 'string' && e.indexOf('\u96d9\u5203') === 0 && r.indexOf(e) < 0) r.push(e); }); } catch (e2) {}
      return r;
    };
  }


  
  
  var EXP_ORIG = (typeof EXP_T !== 'undefined' && EXP_T.length >= 50) ? EXP_T.slice(0, 50) : null;
  var LV49 = 36065092;
  var expMul = function (lv) { return lv >= 80 ? 32 : lv >= 79 ? 16 : lv >= 75 ? 8 : lv >= 70 ? 4 : lv >= 65 ? 2 : 1; };
  var classicReq = function (lv) { if (lv >= 100) return Infinity; if (lv < 49) return EXP_ORIG[lv] || Infinity; return LV49 * expMul(lv); };
  var oReq = W.getExpReq;
  if (EXP_ORIG && typeof oReq === 'function') {
    W.getExpReq = function (lv) { return on() ? classicReq(lv) : oReq.apply(this, arguments); };
    if (typeof W.petExpReq === 'function') W.petExpReq = function (lv) { return Math.max(1, Math.floor(oReq(lv) / 10)); };   
  }
  
  var migrateExp = function (x) {
    if (!x || x._afkExpOrig || !EXP_ORIG) return;
    var lv = x.lv || 1, a = oReq(lv), b = classicReq(lv);
    if (isFinite(a) && isFinite(b) && a > 0) x.exp = Math.min(b - 1, Math.floor((x.exp || 0) / a * b));
    x._afkExpOrig = 1;
  };
  var migrateAll = function () { var p = P(); if (!p || !p.classicMode) return; migrateExp(p); (p.allies || []).forEach(migrateExp); };

  
  W.__afkExpShare = function (x) {
    var p = P(); if (!(p && p.classicMode) || !x) return 1;
    var mem = [p].concat(GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed; }));
    if (mem.length <= 1) return 1;
    var sum = mem.reduce(function (s2, m) { var l = m.lv || 1; return s2 + l * l; }, 0), l2 = (x.lv || 1) * (x.lv || 1);
    return sum > 0 ? l2 / sum : 1;
  };
  
  
  
  W.__afkExpCarry = function (x, raw) {
    raw = Number(raw) || 0; if (!(raw > 0)) return 0;
    if (!on() || !x) return Math.floor(raw);
    var t = raw + (Number(x._afkExpFrac) || 0), n = Math.floor(t);
    x._afkExpFrac = Math.round((t - n) * 1e6) / 1e6;
    return n;
  };
  if (typeof W.partyExpBonusPct === 'function') {
    var oPEB = W.partyExpBonusPct;
    W.partyExpBonusPct = function () {
      var p = P(); if (!(p && p.classicMode)) return oPEB.apply(this, arguments);
      var al = GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed; });
      if (!al.length) return 0;
      return al.length * 4 + ((p.cls === 'royal' || al.some(function (a) { return a.cls === 'royal'; })) ? 5.9 : 0);
    };
  }
  
  if (typeof W.partyRewardMult === 'function') { var oPRM = W.partyRewardMult; W.partyRewardMult = function () { return on() ? 1 : oPRM.apply(this, arguments); }; }
  
  W.__afkGoldRate = function () { return on() ? 1 : 0.7; };
  if (typeof W.monsterGoldRange === 'function') {
    var oGold = W.monsterGoldRange;
    W.monsterGoldRange = function (mob) {
      if (!on() || !mob || (mob.boss && Number(mob.goldMin) > 0 && Number(mob.goldMax) >= Number(mob.goldMin))) return oGold.apply(this, arguments);
      var L = Math.max(1, Number(mob.lv) || 1), lo = Math.max(1, Math.round(0.13 * L * L + 1.16 * L)), hi = Math.max(lo, Math.round(0.20 * L * L + 1.84 * L + 13));
      if (mob.hard && !mob.boss) { lo = Math.round(lo * 1.25); hi = Math.round(hi * 1.25); }
      return { min: lo, max: hi };
    };
  }

  
  var deathPct = function (lv) { if (lv <= 10) return 0; if (lv <= 44) return 0.10; if (lv <= 48) return 0.10 - (lv - 44) * 0.01; return 0.05 / expMul(lv); };
  var noPenaltyMap = function () { try { return mapState.current === 'dream_island'; } catch (e) { return false; } };
  W.__afkClassicDeath = function (p) {
    if (!p || noPenaltyMap()) return 0;
    var lv0 = p.lv || 1, loss = Math.floor(classicReq(lv0) * deathPct(lv0)); if (!(loss > 0) || !isFinite(loss)) return 0;
    var before = p.exp || 0; p.exp = before - loss;
    var down = 0;
    while (p.exp < 0 && (p.lv || 1) > 1) {
      if (p.lv >= 50) p._afkBonusDebt = (p._afkBonusDebt || 0) + 1;   
      p.lv--; down++; p.exp += classicReq(p.lv);
    }
    if (p.exp < 0) p.exp = 0;
    if (down) {
      try { calcStats(); } catch (e) {}
      sys('<span class="text-red-400 font-bold">\ud83d\udc80 \u7d93\u9a57\u503c\u4e0d\u5920\u6263\uff0c\u4f60\u6389\u5230\u4e86 Lv.' + p.lv + '\uff01</span>');
    }
    return loss;
  };
  if (typeof W.checkLvUp === 'function') {
    var oLvUp = W.checkLvUp;
    W.checkLvUp = function () {
      var p = P(), lv0 = p && p.lv;
      var r = oLvUp.apply(this, arguments);
      try {
        if (p && p._afkBonusDebt > 0 && p.lv > lv0) {
          var gained = 0; for (var l = lv0 + 1; l <= p.lv; l++) if (l >= 50) gained++;
          var take = Math.min(p._afkBonusDebt, gained, p.bonus || 0);
          if (take > 0) { p.bonus -= take; p._afkBonusDebt -= take; }
        }
      } catch (e) {}
      return r;
    };
  }
  
  W.__afkBuybackCost = function (r) {
    var lv = (r && r.lv) || 1, p = P();
    if (!(p && p.classicMode)) return lv * lv * 1000;
    var c = lv * lv * (lv < 45 ? 100 : 200);
    if ((Number(p.alignmentValue) || 0) >= 0) c = Math.floor(c / 2);
    return Math.max(1, c);
  };
  
  var dropRate = function (law) {   
    var rate = Math.floor(((law + 32768) / 1000 - 65) * 4);
    if (rate >= 0) return 0;
    rate = -rate; if (law < 0) rate *= 2;
    return rate;
  };
  var dropCount = function (law) { var n = law <= -30000 ? 4 : law <= -20000 ? 3 : law <= -10000 ? 2 : 1; return 1 + Math.floor(Math.random() * n); };
  if (typeof W.pvpChaoticDeathItemLoss === 'function') {
    var oLoss = W.pvpChaoticDeathItemLoss;
    W.pvpChaoticDeathItemLoss = function () {
      var p = P();
      if (!(p && p.classicMode)) return oLoss.apply(this, arguments);
      try { if (typeof isSiegeArea === 'function' && isSiegeArea(mapState.current)) return; } catch (e) {}
      if (noPenaltyMap()) return;
      var law = Math.max(-32768, Math.min(32767, Math.round(Number(p.alignmentValue) || 0)));
      if (Math.floor(Math.random() * 1000) + 1 > dropRate(law)) return;
      var n = dropCount(law), keep = p.alignmentValue, R = Math.random;
      for (var i = 0; i < n; i++) {
        var first = true;
        Math.random = function () { if (first) { first = false; return 0; } return R(); };   
        p.alignmentValue = -20000;
        try { oLoss.apply(this, arguments); } catch (e) {} finally { Math.random = R; p.alignmentValue = keep; }
      }
    };
  }


  
  
  
  var convertToClassic = function (toTrilogy) {
    var p = P(); if (!p || p.classicMode) return false;
    p._afkEra = (toTrilogy && trilogyUnlocked()) ? 1 : 0;
    (p.allies || []).forEach(function (a) { try { snapshotMercPrefs(a); var m = _settleAllyExp(a, 'dismiss'); if (m) sys(m); } catch (e) {} });
    p.allies = [];
    try { syncMercenaryEmploymentRegistry(true); } catch (e) {}
    p._afkPreClassic = { at: Date.now(), lv: p.lv, rebirth: p.rebirth || 0, base: p.base, alloc: p.alloc, panacea: p.panacea, panaceaUsed: p.panaceaUsed || 0, mastery: p.mastery || null };
    p.sherineWorld = false; p.sherineMad = false; p.sherineDream = false;
    p.bloodPledge = null;
    p.classicMode = true; syncProxy();
    p.rebirth = 0; delete p._afkGrandLv;
    p.mastery = null; p.masteryQuest = null;
    var cap = eraDef().lvCap || 50;
    p.lv = Math.max(1, Math.min(p.lv || 1, cap)); p.exp = 0; p._afkExpOrig = 1;
    p.base = { str: 18, dex: 18, con: 18, int: 18, wis: 18, cha: 18 };
    p.alloc = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
    var back = panaceaBack(p);
    p.panacea = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 }; p.panaceaUsed = 0;
    p.bonus = Math.max(0, p.lv - 50);
    p.rebirthHpKeep = 0; p.rebirthMpKeep = 0; p._afkPanaceaBack = 1; p._afkClassicMig = CLASSIC_MIG;
    p._afkBonusDebt = 0;
    try { sealAll(p); } catch (e) {}
    try { if (typeof clanSyncCurrentPlayer === 'function') clanSyncCurrentPlayer(); } catch (e) {}
    try { calcStats(); p.hp = p.mhp; p.mp = p.mmp; } catch (e) {}
    if (back) sys('<span class="text-violet-300">\u559d\u904e\u7684\u842c\u80fd\u85e5 ' + back + ' \u74f6\u5df2\u9000\u56de\u80cc\u5305\uff0c\u53ef\u4ee5\u91cd\u65b0\u559d\uff08\u7d93\u5178\u6a21\u5f0f\u6700\u591a 5 \u74f6\uff09\u3002</span>');
    sys('<span class="text-violet-300 font-bold">\ud83d\udd70\ufe0f \u4f60\u56de\u5230\u4e86\u5929\u5802\u6700\u521d\u7684\u6642\u4ee3\uff1aLv.' + p.lv + '\u3001\u516d\u5927\u5c6c\u6027\u5168\u90e8 18\uff0c\u9084\u6709 ' + p.bonus + ' \u9ede\u53ef\u4ee5\u5206\u914d\u3002\u9019\u500b\u89d2\u8272\u5f9e\u6b64\u662f\u7d93\u5178\u6a21\u5f0f\uff0c\u6c38\u9060\u4e0d\u80fd\u8f49\u56de\u4f86\u3002</span>');
    try { saveGame(); } catch (e) {}
    return true;
  };
  
  var CONV_ID = 'afk-classic-convert';
  var selSlotPlayer = function () { try { return typeof _roleReadSavePlayer === 'function' && typeof _loadSelectedSlot !== 'undefined' ? _roleReadSavePlayer(_loadSelectedSlot) : null; } catch (e) { return null; } };
  var paintConv = function () {
    var panel = document.getElementById('load-action-panel'); if (!panel) return;
    var box = document.getElementById(CONV_ID + '-wrap');
    if (!box) {
      box = document.createElement('label'); box.id = CONV_ID + '-wrap';
      box.style.cssText = 'display:flex;align-items:center;gap:6px;font-size:13px;color:#fca5a5;cursor:pointer;padding:4px 2px';
      box.innerHTML = '<input type="checkbox" id="' + CONV_ID + '"> \u8f49\u70ba\u7d93\u5178\u6a21\u5f0f\u9032\u5165\uff08\u4e0d\u53ef\u9006\uff09';
      var enter = document.getElementById('load-btn-enter');
      panel.insertBefore(box, enter || panel.firstChild);
    }
    var sp = selSlotPlayer(), show = !!(sp && !sp.classicMode);
    box.style.display = show ? 'flex' : 'none';
    if (!show) { var cb = document.getElementById(CONV_ID); if (cb) cb.checked = false; }
  };
  
  var pendingConvert = false;

  
  var REDEEM_CD = 12 * 3600 * 1000;
  var redeemLeft = function () { var p = P(); return p && p.classicMode ? Math.max(0, (p._afkRedeemAt || 0) + REDEEM_CD - Date.now()) : 0; };
  var fmtLeft = function (ms) { var m = Math.ceil(ms / 60000); return Math.floor(m / 60) + ' \u5c0f\u6642 ' + (m % 60) + ' \u5206'; };
  if (typeof W.arkataRedeemItem === 'function') {
    var oRedeem = W.arkataRedeemItem;
    W.arkataRedeemItem = function () {
      var p = P(), left = redeemLeft();
      if (left > 0) { sys('<span class="text-red-400">\u8056\u4f7f\u963f\u5361\u5854\u9084\u5728\u6062\u5fa9\u8056\u529b\uff1a' + fmtLeft(left) + '\u5f8c\u624d\u80fd\u518d\u8d16\u56de\u4e00\u4ef6\u3002</span>'); return; }
      var n0 = (p && Array.isArray(p.pvpLostItems)) ? p.pvpLostItems.length : 0;
      var r = oRedeem.apply(this, arguments);
      try { if (p && p.classicMode && Array.isArray(p.pvpLostItems) && p.pvpLostItems.length < n0 && (p.inv || []).length) { p._afkRedeemAt = Date.now(); saveGame(); var h = document.getElementById('interaction-content'); if (h) renderArkataBuyback(h); } } catch (e) {}
      return r;
    };
  }
  if (typeof W.renderArkataBuyback === 'function') {
    var oRAB = W.renderArkataBuyback;
    W.renderArkataBuyback = function (el) {
      var r = oRAB.apply(this, arguments);
      try { var p = P(); if (el && p && p.classicMode) { var d = document.createElement('div'); d.className = 'text-xs mt-2 ' + (redeemLeft() > 0 ? 'text-red-300' : 'text-emerald-300'); d.textContent = redeemLeft() > 0 ? '\u7d93\u5178\u6a21\u5f0f\uff1a\u88dd\u5099\u8d16\u56de\u51b7\u537b\u4e2d\uff08\u9084\u8981 ' + fmtLeft(redeemLeft()) + '\uff09\u3002\u6bcf\u6b21\u53ea\u80fd\u8d16\u56de\u4e00\u4ef6\uff0c\u51b7\u537b 12 \u5c0f\u6642\u3002' : '\u7d93\u5178\u6a21\u5f0f\uff1a\u88dd\u5099\u8d16\u56de\u6bcf\u6b21\u53ea\u80fd\u4e00\u4ef6\uff0c\u8d16\u56de\u5f8c\u51b7\u537b\u73fe\u5be6\u6642\u9593 12 \u5c0f\u6642\u3002'; el.appendChild(d); } } catch (e) {}
      return r;
    };
  }


  
  var CORE = W.__afkClassicCore || {};
  var HP_CONVERTED = 0.15;
  
  var STAT_KEYS = ['str', 'dex', 'con', 'int', 'wis', 'cha'], STAT_MAX = 35, ELIXIR_MAX = 5;
  var shrink = function (parts, allowed) {   
    var tot = 0; STAT_KEYS.forEach(function (k) { tot += parts[k]; });
    if (tot <= allowed) return parts;
    var out = {}, rem = [], used = 0;
    STAT_KEYS.forEach(function (k) { var v = parts[k] * allowed / tot; out[k] = Math.floor(v); used += out[k]; rem.push([v - out[k], k]); });
    rem.sort(function (x, y) { return y[0] - x[0]; });
    for (var i = 0; used < allowed && i < rem.length; i++, used++) out[rem[i][1]]++;
    return out;
  };
  var ownStats = function (p) {
    var b = p.base || {}, a = p.alloc || {}, pn = p.panacea || {}, elix = {};
    STAT_KEYS.forEach(function (k) { elix[k] = Math.max(0, Number(pn[k]) || 0); });
    elix = shrink(elix, ELIXIR_MAX);
    var out = {}; STAT_KEYS.forEach(function (k) { out[k] = Math.max(1, Math.min(STAT_MAX, (Number(b[k]) || 0) + (Number(a[k]) || 0) + elix[k])); });
    return out;
  };
  W.__afkOwnStats = function (p, d) {
    if (!(p && p.classicMode) || p !== P()) return;
    var o = ownStats(p); STAT_KEYS.forEach(function (k) { d[k] = o[k]; });
  };
  if (typeof W.__afkAttrBoost === 'function') {
    var oBoost = W.__afkAttrBoost;
    W.__afkAttrBoost = function (p) { if (p && p.classicMode && p === P()) return; return oBoost.apply(this, arguments); };
  }
  var oAllocCap = W.__afkAllocCap;
  W.__afkAllocCap = function () { if (on()) return STAT_MAX; return typeof oAllocCap === 'function' ? oAllocCap.apply(this, arguments) : 60; };
  
  var elixirBlocked = function (d) {
    var p = P(); if (!(p && p.classicMode) || !d || d.eff !== 'panacea') return false;
    if ((p.panaceaUsed || 0) >= ELIXIR_MAX) { sys('<span class="text-red-400">\u7d93\u5178\u6a21\u5f0f\u842c\u80fd\u85e5\u6bcf\u500b\u89d2\u8272\u6700\u591a\u53ea\u80fd\u559d 5 \u74f6\u3002</span>'); return true; }
    try { if (naturalStat(d.pstat) >= STAT_MAX) { sys('<span class="text-red-400">\u9019\u9805\u80fd\u529b\u503c\u5df2\u7d93 35\uff0c\u842c\u80fd\u85e5\u6c92\u6709\u6548\u679c\u3002</span>'); return true; } } catch (e) {}
    return false;
  };
  var defOfUid = function (u) { var p = P(), it = p && (p.inv || []).find(function (i) { return i.uid === u; }); return it ? DB.items[it.id] : null; };
  if (typeof W.useItem === 'function') { var oUse2 = W.useItem; W.useItem = function (u) { if (elixirBlocked(defOfUid(u))) return; return oUse2.apply(this, arguments); }; }
  if (typeof W.batchUseItem === 'function') {
    var oBatch = W.batchUseItem;
    W.batchUseItem = function (u) { var d = defOfUid(u); if (on() && d && d.eff === 'panacea') { if (!elixirBlocked(d)) W.useItem(u); return; } return oBatch.apply(this, arguments); };
  }

  
  var KEEP = {};
  ('n type p gachaWeight req d safe slot ac c img ttmiSourceId ttmiWeight noEnhance dmgS dmgL spd relic w2h legend ranged isBow isWand isArrow isThrowing oneHand maxEn ' +
   'noSell noJunk noTrade unique reqAvatar strictAvatar ttmiMinLevel ttmiMaxLevel classicOk animFam _spdFam remains mrPerEn dollTier ttmiTags batchUse noConsume').split(' ').forEach(function (k) { KEEP[k] = 1; });
  var isEquipDef = function (d) { return !!(d && typeof d === 'object' && (d.type === 'wpn' || d.slot)); };
  var sealCache = {};
  
  var SPECIAL_STATS = ['meleeDmg', 'meleeHit', 'rangedDmg', 'rangedHit', 'dmgBonus', 'hit', 'extraDmg', 'extraHit', 'mdmg', 'magicHit', 'er', 'dr'];
  var isSpecial = function (d) { return !!(d && (d.relic || d.legend)); };
  var stripDef = function (id, d) {
    var c = sealCache[id]; if (c && c.__src === d) return c;
    c = {}; for (var k in KEEP) if (k in d) c[k] = d[k];
    if (isSpecial(d)) {
      if (c.dmgS) c.dmgS = Math.max(1, Math.floor(c.dmgS * 0.5)); if (c.dmgL) c.dmgL = Math.max(1, Math.floor(c.dmgL * 0.5));
      SPECIAL_STATS.forEach(function (f) { if (typeof d[f] === 'number' && d[f]) c[f] = Math.trunc(d[f] * 0.3); });
    }
    Object.defineProperty(c, '__src', { value: d }); Object.defineProperty(c, '__sealed', { value: true });
    sealCache[id] = c; return c;
  };
  
  var RAW = DB.items, PROXY = null;
  try {
    PROXY = new Proxy(RAW, { get: function (t, k) {
      var v = t[k];
      if (k === '__afkSealProxy') return true;
      if (typeof k !== 'string' || !isEquipDef(v)) return v;
      return stripDef(k, v);
    } });
  } catch (e) { console.warn('[AFK-classic] \u88dd\u5099\u5c01\u5370\u4ee3\u7406\u5931\u6557', e); }
  var syncProxy = function () { var p = P(); var want = !!(p && p.classicMode && PROXY); if (want && DB.items !== PROXY) { sealCache = {}; DB.items = PROXY; } else if (!want && DB.items !== RAW) DB.items = RAW; };
  
  var SEAL_FIELDS = ['bless', 'anc', 'attr', 'attrMagic', 'attrMagicStar', 'seteff', 'gw', 'affixes'];
  var sealItem = function (it) {
    if (!it || !it.id) return;
    var d = RAW && RAW[it.id]; if (!isEquipDef(d)) return;
    SEAL_FIELDS.forEach(function (f) { if (it[f]) { it._afkSeal = it._afkSeal || {}; it._afkSeal[f] = it[f]; it[f] = (f === 'bless' ? false : (f === 'attr' ? false : null)); } });
  };
  var sealAll = function (p) {
    if (!(p && p.classicMode)) return;
    if (p.eq) Object.keys(p.eq).forEach(function (k) { sealItem(p.eq[k]); });
    (p.inv || []).forEach(sealItem);
  };
  
  if (typeof W.recomputeStats === 'function') {
    var oRecalc = W.recomputeStats;
    W.recomputeStats = function () {
      var p = P();
      if (p && p.classicMode && typeof CORE.recomputeStats === 'function') {
        try { if (p.eq) Object.keys(p.eq).forEach(function (k) { sealItem(p.eq[k]); }); } catch (e) {}
        var self = this, args = arguments;
        
        var spSlots = p.eq ? Object.keys(p.eq).filter(function (k) { var it = p.eq[k]; return it && isSpecial(RAW[it.id]); }) : [];
        var acBase = null;
        if (spSlots.length) {
          var keep = {}; spSlots.forEach(function (k) { keep[k] = p.eq[k]; p.eq[k] = null; });
          try { CORE.recomputeStats.apply(self, args); acBase = p.d.ac; } catch (e) {} finally { spSlots.forEach(function (k) { p.eq[k] = keep[k]; }); }
        }
        var r = CORE.recomputeStats.apply(self, args);
        try {
          if (acBase != null) p.d.ac = Math.round(acBase + (p.d.ac - acBase) * 0.3);
          if (p._afkPreClassic && !(p._afkClassicMig >= 1)) { p.mhp = Math.max(1, Math.floor(p.mhp * HP_CONVERTED)); if (p.hp > p.mhp) p.hp = p.mhp; }   
        } catch (e) {}
        return r;
      }
      return oRecalc.apply(this, arguments);
    };
  }
  
  if (typeof W.__afkPolyOverride === 'function') {
    var oPoly = W.__afkPolyOverride;
    W.__afkPolyOverride = function (p) { if (p && p.classicMode) return false; return oPoly.apply(this, arguments); };
  }
  
  var OWN_NPC = { npc_afk_trilogy: 1, npc_afk_classic_orin: 1, npc_afk_classic_ancient: 1 };
  var BASIC_NPC = /^(npc_wh_|npc_ally_|npc_esti$|npc_tros$)/;   
  var modNpc = function (id) { return !!(CORE.npcIds && id && !CORE.npcIds[id] && !OWN_NPC[id] && !BASIC_NPC.test(id)); };
  if (typeof W.interactNPC === 'function') {
    var oNpc2 = W.interactNPC;
    W.interactNPC = function (npcId) {
      if (on() && modNpc(npcId)) { sys('<span class="text-slate-400">\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u9019\u500b\u529f\u80fd\uff08\u5df2\u5c01\u5370\uff09\u3002</span>'); return; }
      return oNpc2.apply(this, arguments);
    };
  }
  if (typeof W.renderTownNPCMap === 'function') {
    var oTown = W.renderTownNPCMap;
    W.renderTownNPCMap = function (townId) {
      var r = oTown.apply(this, arguments);
      try {
        if (on()) {
          var names = {}; ((DB.towns[townId] && DB.towns[townId].npcs) || []).forEach(function (n) { if (modNpc(n.id)) names[n.n + '|' + n.title] = 1; });
          document.querySelectorAll('#town-npc-map .town-npc').forEach(function (el) {
            var nm = el.querySelector('.tn-name'), tt = el.querySelector('.tn-title');
            if (nm && names[nm.textContent + '|' + (tt ? tt.textContent : '')]) { el.style.filter = 'grayscale(1)'; el.style.opacity = '.45'; el.title = '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u9019\u500b\u529f\u80fd\uff08\u5df2\u5c01\u5370\uff09'; if (tt) tt.textContent = '\u5df2\u5c01\u5370'; }
          });
        }
      } catch (e) {}
      return r;
    };
  }


  
  if (typeof W.backSlotsActive === 'function') { var oBack = W.backSlotsActive; W.backSlotsActive = function () { return on() ? false : oBack.apply(this, arguments); }; }


  
  var LIFE_SPELLS = ['sk_berserk', 'sk_holy_dash', 'sk_fire_prison', 'sk_thunder_storm', 'sk_sleep_mist', 'sk_holy_barrier', 'sk_abs_barrier', 'sk_soul_up', 'sk_blizzard_storm'];
  var knightOnly = function (sk) { return !!(sk && sk.reqK && !sk.reqM && !sk.reqE && !sk.reqRoy && !sk.reqD && !sk.reqI && !sk.reqDk && !sk.reqW); };
  var skillLocked = function (id) {
    if (!on() || !id) return false;
    var sk = DB.skills[id]; if (!sk) return false;
    if (era() < 1 && LIFE_SPELLS.indexOf(id) >= 0) return true;
    return knightOnly(sk);
  };
  var skIdOf = function (sk) { if (!sk) return null; if (typeof sk === 'string') return sk; for (var k in DB.skills) if (DB.skills[k] === sk) return k; return null; };
  var lockMsg = function (id) { var sk = DB.skills[id] || {}; return '<span class="text-slate-400">\u7d93\u5178\u6a21\u5f0f\u9019\u500b\u6642\u4ee3\u9084\u6c92\u6709\u300c' + (sk.n || id) + '\u300d\u3002</span>'; };
  if (typeof W.castSkill === 'function') {
    var oCast3 = W.castSkill;
    W.castSkill = function (skId) { if (skillLocked(skId)) return false; return oCast3.apply(this, arguments); };
  }
  ['allyCastMagic', 'allyCastNonDamage', 'allyCastPhysicalSkill', 'allyCastCrush', 'allyCastFixedStatus', 'allyCastSlaughter', 'allyCastMpDmg', 'allyCastConvert'].forEach(function (fn) {
    var o = W[fn]; if (typeof o !== 'function') return;
    W[fn] = function (ally, sk) { if (on() && skillLocked(skIdOf(sk))) return false; return o.apply(this, arguments); };
  });
  if (typeof W.allySkillElementOk === 'function') {
    var oElOk = W.allySkillElementOk;
    W.allySkillElementOk = function (ally, sid) { if (skillLocked(sid)) return false; return oElOk.apply(this, arguments); };
  }
  if (typeof W.useItem === 'function') {
    var oUse3 = W.useItem;
    W.useItem = function (u) { var d = defOfUid(u); if (d && d.type === 'skillbk' && skillLocked(d.sk)) { sys(lockMsg(d.sk)); return; } return oUse3.apply(this, arguments); };
  }

  
  
  var itemOutOfEra = function (id) {
    var d = RAW && RAW[id]; if (!d) return false;
    if (d.relic || d.legend || d.ttmiSourceId || d.doll || d.dollTier || /^(relic_|ttmi_|afk_|doll_|rem_)/.test(id) || /~/.test(id)) return true;
    if (/\u9b54\u6cd5\u5a03\u5a03|\u9f8d\u4e4b\u947d\u77f3|\u5c6c\u6027.*\u5377\u8ef8|\u5e2d\u7433/.test(d.n || '')) return true;
    if (era() < 1) { try { var tg = getWeaponTags(id) || []; if (tg.indexOf('\u92fc\u722a') >= 0 || tg.indexOf('\u96d9\u5200') >= 0 || tg.indexOf('\u5341\u5b57\u5f13') >= 0) return true; } catch (e) {} if (/\u9ed1\u6697\u7cbe\u9748\u6c34\u6676|\u9ed1\u9b54\u77f3/.test(d.n || '')) return true; }
    return false;
  };
  var inKill = 0;
  if (typeof W.killMob === 'function') {
    var oKill4 = W.killMob;
    W.killMob = function () { inKill++; try { return oKill4.apply(this, arguments); } finally { inKill--; } };
  }
  if (typeof W.gainItem === 'function') {
    var oGain = W.gainItem;
    W.gainItem = function (id) { if (inKill > 0 && on() && itemOutOfEra(id)) return null; return oGain.apply(this, arguments); };
  }


  
  var shopBlocked = function (id) {
    if (!on()) return false;
    var d = RAW && RAW[id]; if (!d) return false;
    if (itemOutOfEra(id)) return true;
    if (d.type === 'skillbk' && d.sk && skillLocked(d.sk)) return true;
    return false;
  };
  if (typeof W.getShopItemsForNpc === 'function') {
    var oShop = W.getShopItemsForNpc;
    W.getShopItemsForNpc = function () { var list = oShop.apply(this, arguments); return on() ? list.filter(function (id) { return !shopBlocked(id); }) : list; };
  }
  if (typeof W.buyItem === 'function') {
    var oBuy = W.buyItem;
    W.buyItem = function (id) { if (shopBlocked(id)) { sys('<span class="text-slate-400">\u7d93\u5178\u6a21\u5f0f\u9019\u500b\u6642\u4ee3\u9084\u6c92\u6709\u9019\u6a23\u6771\u897f\u3002</span>'); return; } return oBuy.apply(this, arguments); };
  }

  
  
  
  var mapEra = function (v) {
    if (!v) return null;
    if (PART1.indexOf(v) >= 0) return 0;
    if ((ERAS[1].maps || []).indexOf(v) >= 0) return 1;
    return staticMaps()[v] ? -1 : null;
  };
  var itemEra = function (id) {
    var d = RAW && RAW[id]; if (!d) return -1;
    if (d.card || d.cardTier || /card/.test(String(d.eff || ''))) return -1;   
    if (d.relic || d.legend || d.ttmiSourceId || d.doll || d.dollTier || /^(relic_|ttmi_|afk_|doll_|rem_)/.test(id) || /~/.test(id)) return -1;
    if (/\u9b54\u6cd5\u5a03\u5a03|\u9f8d\u4e4b\u947d\u77f3|\u5c6c\u6027.*\u5377\u8ef8|\u5e2d\u7433/.test(d.n || '')) return -1;
    try { var tg = getWeaponTags(id) || []; if (tg.indexOf('\u92fc\u722a') >= 0 || tg.indexOf('\u96d9\u5200') >= 0 || tg.indexOf('\u5341\u5b57\u5f13') >= 0) return 1; } catch (e) {}
    if (/\u9ed1\u6697\u7cbe\u9748\u6c34\u6676|\u9ed1\u9b54\u77f3/.test(d.n || '')) return 1;
    return 0;
  };
  var ERA_TXT = { '0': '\u5e8f\u7ae0\u8d77', '1': '\u9ed1\u5996\u4e09\u90e8\u66f2\u8d77', '-1': '\u7d93\u5178\u6c92\u6709' };
  W.AFK_CLASSIC = { mapEra: mapEra, itemEra: itemEra, eraText: function (n) { return ERA_TXT[String(n)] || ''; }, shopBlocked: shopBlocked, trilogyUnlocked: trilogyUnlocked, CHAPTERS: CHAPTERS, skillLocked: skillLocked, itemOutOfEra: itemOutOfEra, ownStats: ownStats, convertToClassic: convertToClassic, redeemLeft: redeemLeft, classicReq: classicReq, deathPct: deathPct, dropRate: dropRate, migrateAll: migrateAll, rollDog: rollDog, era: era, setEra: setEra, ERAS: ERAS, part1: PART1, sealedMap: sealedMap, openCls: openCls, ancStock: ancStock, syncAncient: syncAncient, net: net, NET: NET, lagging: lagging, bugged: bugged, floors: FLOORS, stairs: STAIRS, orin: ORIN, syncOrin: syncOrin, open: OPEN, rollNet: rollNet, goFloor: goFloor };

  
  
  
  var CLASSIC_MIG = 1;
  var NUM = function (x) { return Number(x) || 0; };
  function panaceaBack(p, extra) {
    var n = 0;
    STAT_KEYS.forEach(function (k) {
      var c = Math.max(0, Math.floor(NUM(p.panacea && p.panacea[k]) + NUM(extra && extra[k])));
      if (c > 0 && typeof gainItem === 'function' && RAW && RAW['panacea_' + k]) { try { gainItem('panacea_' + k, c, true, false); n += c; } catch (e) {} }
    });
    return n;
  }
  var migrate = function () {
    var p = P(); if (!p || !p.classicMode || p._afkClassicMig >= CLASSIC_MIG || !state.running) return;
    var conv = !!(p._afkPreClassic || NUM(p.rebirth) > 0 || p._afkGrandLv);
    if (!conv) { p._afkClassicMig = CLASSIC_MIG; return; }
    var pre = p._afkPreClassic || {}, cap = eraDef(era(p)).lvCap || 50;
    var back = panaceaBack(p, p._afkPanaceaBack ? null : pre.panacea);
    p.rebirth = 0; delete p._afkGrandLv; p.rebirthHpKeep = 0; p.rebirthMpKeep = 0;
    p.mastery = null; p.masteryQuest = null;
    p.lv = cap; p.exp = 0;
    p.base = { str: 18, dex: 18, con: 18, int: 18, wis: 18, cha: 18 };
    p.alloc = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
    p.panacea = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 }; p.panaceaUsed = 0;
    p.bonus = Math.max(0, cap - 50); p._afkBonusDebt = 0;
    p._afkPanaceaBack = 1; p._afkClassicMig = CLASSIC_MIG;
    try { calcStats(); p.hp = p.mhp; p.mp = p.mmp; updateUI(); } catch (e) {}
    sys('<span class="text-violet-300 font-bold">\ud83d\udd70\ufe0f \u7d93\u5178\u6a21\u5f0f\u6574\u7406\uff1a\u8f49\u751f\u7d00\u9304\u5df2\u6d88\u9664\uff0c\u7b49\u7d1a ' + cap + '\uff0c\u516d\u5927\u5c6c\u6027\u56de\u5230 18\uff0c' + p.bonus + ' \u9ede\u53ef\u4ee5\u91cd\u65b0\u5206\u914d' + (back ? '\uff1b\u559d\u904e\u7684\u842c\u80fd\u85e5 ' + back + ' \u74f6\u5df2\u9000\u56de\u80cc\u5305' : '') + '\u3002HP\uff0fMP \u7167\u7d93\u5178\u7684\u7b97\u6cd5\u91cd\u7b97\u3002</span>');
    try { saveGame(); } catch (e) {}
  };
  setInterval(function () { try { migrate(); } catch (e) {} }, 2000);
  
  if (typeof W._afkM === 'function') {
    var oM = W._afkM;
    W._afkM = function (p, id) { if (p && p.classicMode) return p.mastery === id; return oM.apply(this, arguments); };
    try { (0, eval)('_afkM = window._afkM'); } catch (e) {}
  }
  
  if (typeof W.__afkMaxAdd === 'function') {
    var oMax = W.__afkMaxAdd, adds = oMax.add;
    W.__afkMaxAdd = function (p) { if (p && p.classicMode) return; return oMax.apply(this, arguments); };
    W.__afkMaxAdd.add = adds;
  }
  
  console.log('[AFK-classic] \u5df2\u555f\u7528\uff1a\u7d93\u5178\u6a21\u5f0f\u88dc\u6b63\uff08256K \u64a5\u63a5\u3001\u4e0d\u6b7b\u7cfb\u982d\u76ee\u3001\u53e4\u9b6f\u4e01\u5730\u76e3\u6500\u722c\u3001\u6b50\u6797\u3001\u8077\u696d\u5c01\u5370\uff09');
})();

}catch(e){try{console.error("[pack] afk-classic.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'hotbar', name: '\u9053\u5177\u71b1\u9375\u5217 F5\uff5eF12', desc: '\u5169\u7d44\u56db\u683c\u71b1\u9375\uff0c\u4efb\u4f55\u9053\u5177\u3001\u88dd\u5099\u3001\u9b54\u6cd5\u90fd\u80fd\u653e\uff0c\u9375\u76e4 F5\uff5eF12 \u53ef\u7528', group: '\u904a\u6232\u4ecb\u9762' });
  var on = function () { return !T || T.enabled('hotbar'); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var KEYS = ['F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'], N = 8;
  var pageIndex=0,pageOwner=null,dragging=false,touchBusy=false,suppressClickUntil=0;
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };

  
  var css = function () {
    if (document.getElementById('afk-hotbar-css')) return;
    var st = document.createElement('style'); st.id = 'afk-hotbar-css';
    st.textContent = [
      '#afk-hotbar{position:relative;border-radius:6px;padding:6px 8px 8px;background:linear-gradient(180deg,#2b2a30 0%,#1b1a1f 60%,#121115 100%);border:2px solid transparent;',
      'background-clip:padding-box;box-shadow:inset 0 0 0 1px rgba(0,0,0,.8),inset 0 1px rgba(220,177,116,.12),0 6px 14px rgba(0,0,0,.55);user-select:none}',
      '#afk-hotbar::before{content:"";position:absolute;inset:-2px;border-radius:7px;z-index:-1;background:linear-gradient(135deg,#6b4a2e,#95633f 25%,#3a2a22 50%,#8a5a3a 75%,#4a3024)}',
      '#afk-hotbar .hb-top{display:flex;align-items:center;justify-content:space-between;height:22px;margin-bottom:6px}',
      '#afk-hotbar .hb-emblem{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#f1d9a8,#8a5a2a 55%,#3a2415);box-shadow:0 0 0 1px #000,inset 0 0 4px #000;position:relative}',
      '#afk-hotbar .hb-emblem::after{content:"";position:absolute;left:7px;top:7px;width:8px;height:8px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#fff4,#7a1b1b 40%,#2a0606);box-shadow:0 0 4px #b91c1c}',
      '#afk-hotbar .hb-title{flex:1;text-align:center;font-size:12px;letter-spacing:2px;color:#d9c08c;text-shadow:1px 1px 0 #000}',
      '#afk-hotbar .hb-lock{width:22px;height:22px;border-radius:4px;border:1px solid #5b4632;background:linear-gradient(180deg,#3a3238,#1d1a1f);color:#cbb58a;font-size:12px;line-height:20px;text-align:center;cursor:pointer}',
      '#afk-hotbar .hb-moon{width:22px;height:22px;border-radius:4px;border:1px solid #5b4632;background:linear-gradient(180deg,#3a3238,#1d1a1f);font-size:12px;line-height:20px;text-align:center;cursor:pointer}',
      '#afk-hotbar .hb-lock.on{color:#f87171;border-color:#7f1d1d;box-shadow:0 0 6px #7f1d1d inset}',
      '#afk-hotbar .hb-row{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}',
      '#afk-hotbar .hb-pages{display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;touch-action:pan-x;overscroll-behavior-x:contain;min-width:0;width:100%}',
      '#afk-hotbar .hb-pages::-webkit-scrollbar{display:none}#afk-hotbar .hb-page{flex:0 0 100%;min-width:0;scroll-snap-align:start;scroll-snap-stop:always}',
      '#afk-hotbar .hb-pager{display:flex;justify-content:center;gap:2px;flex:1}#afk-hotbar .hb-pager button{display:grid;place-items:center;width:28px;height:28px;min-width:28px;padding:0;border:0;background:transparent;box-shadow:none;cursor:pointer}#afk-hotbar .hb-pager button::before{content:"";width:6px;height:6px;border-radius:50%;background:#5b6b60;box-shadow:0 0 0 1px #17221b}#afk-hotbar .hb-pager button[aria-selected=true]::before{background:#e4cf91;box-shadow:0 0 5px #d6bd6955}#afk-hotbar .hb-pager button:focus-visible{outline:1px solid #d0b56b;outline-offset:-3px}',
      '#afk-hotbar .hb-names{display:none}#afk-hotbar.hb-mobile{flex:0 0 auto;margin:0 2px}#afk-hotbar.hb-mobile .hb-row,#afk-hotbar.hb-mobile .hb-names{grid-template-columns:repeat(4,minmax(0,68px));justify-content:center;gap:10px 14px}',
      
      '#col-center.hb-host{flex:1 1 0!important;min-height:0!important}#col-center.hb-host>#map-view-panel{flex:1 1 0!important;min-height:0!important}#col-center.hb-host #battle-view{flex:0 1 auto!important;min-height:130px!important}#afk-hotbar.hb-mobile .hb-top{height:18px;margin-bottom:3px}',
      
      '@media (orientation:landscape) and (max-height:520px){#afk-hotbar.hb-mobile{display:flex;align-items:center;justify-content:center;gap:10px;padding:3px 8px}#afk-hotbar.hb-mobile .hb-top{height:auto;margin:0;gap:4px;flex-direction:column}#afk-hotbar.hb-mobile .hb-title,#afk-hotbar.hb-mobile .hb-names{display:none!important}#afk-hotbar.hb-mobile .hb-row{grid-template-columns:repeat(4,40px);gap:8px}#col-center.hb-host #battle-view{min-height:110px!important}}',
      '#afk-hotbar.hb-mobile .hb-names{display:grid;margin-top:4px}#afk-hotbar.hb-mobile .hb-names span{font-size:11px;line-height:1.25;color:#cbb58a;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-shadow:1px 1px 0 #000}',
      '#afk-hotbar .hb-slot{position:relative;aspect-ratio:1/1;border-radius:4px;background:linear-gradient(180deg,#141318,#0b0a0d);border:1px solid #3b3238;box-shadow:inset 0 0 0 1px #000,inset 0 2px 6px rgba(0,0,0,.9);cursor:pointer;overflow:hidden;display:flex;align-items:center;justify-content:center}',
      '#afk-hotbar .hb-slot:hover{border-color:#a67c52}',
      '#afk-hotbar .hb-slot.empty .hb-key{position:static;font-size:16px;color:#4b4650;text-shadow:none}',
      '#afk-hotbar .hb-slot img{width:72%;height:72%;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 1px 1px #000)}',
      '#afk-hotbar .hb-slot.none img{filter:grayscale(1) brightness(.4)}',
      '#afk-hotbar .hb-slot.worn{box-shadow:inset 0 0 0 1px #000,inset 0 0 0 2px #22c55e66}',
      '#afk-hotbar .hb-key{position:absolute;left:3px;top:1px;font-size:10px;color:#cbb58a;text-shadow:1px 1px 0 #000;font-weight:700}',
      '#afk-hotbar .hb-cnt{position:absolute;right:3px;bottom:1px;font-size:11px;color:#fde68a;text-shadow:1px 1px 0 #000;font-weight:700}',
      '#afk-hotbar .hb-slot.flash{animation:afkHbFlash .25s}',
      '#afk-hotbar .hb-auto{position:absolute;right:1px;top:1px;font-size:8px;letter-spacing:.2px;line-height:11px;padding:0 2px;border-radius:3px;background:#14532d;color:#bbf7d0;font-weight:700;box-shadow:0 0 0 1px #000}',
      '#afk-hotbar .hb-cdv{position:absolute;inset:0;background:#171222b8;z-index:2;transform-origin:bottom;transform:scaleY(0);transition:transform .1s linear;pointer-events:none}#afk-hotbar .hb-remaining{position:absolute;inset:0;z-index:3;display:grid;place-items:center;font:bold 13px/1 Arial;color:white;text-shadow:0 1px 3px black;pointer-events:none}#afk-hotbar :is(.hb-key,.hb-auto,.hb-cnt){z-index:4}',
      '#afk-hotbar .hb-slot.hb-q{border-color:#fbbf24;box-shadow:inset 0 0 0 1px #000,0 0 6px #fbbf24}',
      '#afk-hotbar-pick .hc{padding:8px 14px;border-bottom:1px solid #3b3238;display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:12px;color:#d9c08c}',
      '#afk-hotbar-pick .hc select{background:#0f0e12;border:1px solid #3b3238;border-radius:4px;color:#e5e7eb;padding:2px 6px;font-size:12px}',
      '#afk-hotbar-pick .hc small{flex-basis:100%;color:#8f877d}',
      '@keyframes afkHbFlash{0%{box-shadow:inset 0 0 0 2px #fde68a}100%{box-shadow:inset 0 0 0 1px #000}}',
      '#afk-hotbar-pick{position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:9900;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:12px}',
      '#afk-hotbar-pick .box{width:min(560px,100%);max-height:min(calc((100dvh - var(--orig-bar-h,0px)) * .85),640px);display:flex;flex-direction:column;background:#1b1a1f;border:1px solid #805839;border-radius:8px;box-shadow:0 10px 30px #000}',
      '#afk-hotbar-pick .hd{padding:10px 14px;border-bottom:1px solid #805839;font-weight:700;color:#ddd8d2;display:flex;align-items:center;gap:8px}',
      '#afk-hotbar-pick .hd input{flex:1;background:#0f0e12;border:1px solid #3b3238;border-radius:4px;color:#e5e7eb;padding:4px 8px;font-size:13px}',
      '#afk-hotbar-pick .ls{overflow:auto;padding:6px;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}',
      '#afk-hotbar-pick .it{display:flex;align-items:center;gap:6px;padding:4px 6px;border:1px solid #3b3238;border-radius:4px;background:#121115;cursor:pointer;font-size:12px;color:#e5e7eb;min-width:0}',
      '#afk-hotbar-pick .it:hover{border-color:#a67c52;background:#1f1b22}',
      '#afk-hotbar-pick .it img{width:28px;height:28px;object-fit:contain;image-rendering:pixelated;flex:none}',
      '#afk-hotbar-pick .it span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '#afk-hotbar-pick .grp{grid-column:1/-1;font-size:12px;color:#d9c08c;padding:4px 2px 0;border-bottom:1px solid #3b3238}',
      '#afk-hotbar-pick .ft{padding:8px 14px;border-top:1px solid #805839;display:flex;gap:8px;justify-content:flex-end}',
      '#afk-hotbar-pick .ft button{padding:4px 12px;border-radius:4px;border:1px solid #805839;background:#2b2a30;color:#ddd8d2;cursor:pointer}'
    ].join('\n');
    document.head.appendChild(st);
  };

  
  var slots=function(key,empty){var p=P();if(!p)return Array(N).fill(empty);if(!Array.isArray(p[key]))p[key]=[];while(p[key].length<N)p[key].push(empty);return p[key];};
  var bar = function () { return P()?slots('_afkHotbar',null):null; };
  var locked = function () { var p = P(); return !!(p && p._afkHotbarLock); };
  
  var autoArr = function () { return slots('_afkHotbarAuto',false); };
  var condArr = function () { return slots('_afkHotbarCond','all'); };
  var itemAuto=function(id){return W.AFK_HOTBAR_ITEMS&&W.AFK_HOTBAR_ITEMS.describe(id);};
  var autoLabels=function(id){var info=itemAuto(id);return info?W.AFK_HOTBAR_ITEMS.conditions(info):COND_N;};
  var findInv = function (id) { var p = P(); if (!p) return null; var list = (p.inv || []).filter(function (i) { return i && i.id === id; }); if (!list.length) return null; list.sort(function (a, b) { return (b.cnt || 1) - (a.cnt || 1); }); return list[0]; };
  var countOf = function (id) { var p = P(); return p ? (p.inv || []).reduce(function (s, i) { return s + ((i && i.id === id) ? (i.cnt || 1) : 0); }, 0) : 0; };
  var wornSlot = function (id) { var p = P(); if (!p || !p.eq) return null; for (var k in p.eq) if (p.eq[k] && p.eq[k].id === id) return k; return null; };
  var isEquip = function (d) { return !!d && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc'); };
  var skOf = function (id) { return (typeof id === 'string' && id.indexOf('sk:') === 0) ? (DB.skills[id.slice(3)] || null) : null; };
  var learned = function (skId) { var p = P(); return !!(p && (p.skills || []).indexOf(skId) >= 0); };
  var skIcon = function (sk) { try { return getIconUrl(sk, true); } catch (e) { return ''; } };
  var castable = function (id) { var sk = DB.skills[id]; return !!(sk && sk.type !== 'passive' && !sk.passive && sk.n); };

  
  var fire = function (i) {
    if (!on()||!Number.isInteger(i)||i<0||i>=N) return;
    var p = P(), b = bar(); if (!p || !b) return;
    var id = b[i]; if (!id) { pick(i); return; }
    var sk = skOf(id);
    if (sk) {   
      var skId = id.slice(3);
      if (!learned(skId)) { sys('<span class="text-slate-400">\u9084\u6c92\u5b78\u6703 ' + esc(sk.n) + '\u3002</span>'); return; }
      var el0 = document.querySelector('#afk-hotbar .hb-slot[data-i="' + i + '"]'); if (el0) { el0.classList.remove('flash'); void el0.offsetWidth; el0.classList.add('flash'); }
      if (HC.on() && HC.lane(sk)) { HC.press(skId); schedule(true); return; }   
      try { if (sk.type === 'manual') manualCast(skId); else if (typeof castSkill === 'function' && !castSkill(skId)) sys('<span class="text-slate-400">' + esc(sk.n) + ' \u73fe\u5728\u7121\u6cd5\u65bd\u653e\uff08MP\u3001\u51b7\u537b\u6216\u76ee\u6a19\uff09\u3002</span>'); } catch (e) { console.warn('[AFK-hotbar]', e); }
      try { if (typeof updateUI === 'function') updateUI(); } catch (e) {}
      schedule(true); return;
    }
    var d = DB.items[id]; if (!d) { b[i] = null; render(); return; }
    var el = document.querySelector('#afk-hotbar .hb-slot[data-i="' + i + '"]'); if (el) { if (el.classList.contains('flash')) { el.classList.remove('flash'); (window.requestAnimationFrame || setTimeout)((function (x) { return function () { x.classList.add('flash'); }; })(el)); } else el.classList.add('flash'); }
    if (isEquip(d)) {
      var ws = wornSlot(id);
      if (ws) { try { unequipItem(ws); } catch (e) {} }
      else { var it = findInv(id); if (!it) { sys('<span class="text-slate-400">\u80cc\u5305\u88e1\u6c92\u6709 ' + esc(d.n) + '\u3002</span>'); return; } try { equipItem(it); } catch (e) {} }
      try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    } else {
      var it2 = findInv(id); if (!it2) { sys('<span class="text-slate-400">\u80cc\u5305\u88e1\u6c92\u6709 ' + esc(d.n) + '\u3002</span>'); return; }
      try { useItem(it2.uid, false, true); } catch (e) { console.warn('[AFK-hotbar]', e); }
    }
    schedule(true);
  };

  
  var layer = null;
  var closePick = function () { var m = document.getElementById('afk-hotbar-pick'); if (m) m.remove(); if (layer && W.AFK_UI && AFK_UI.closeLayer) { var l = layer; layer = null; try { AFK_UI.closeLayer(l); } catch (e) {} } layer = null; };
  var groupOf = function (d) { if (d.type === 'wpn') return '\u6b66\u5668'; if (d.type === 'arm') return '\u9632\u5177'; if (d.type === 'acc') return '\u98fe\u54c1'; if (d.type === 'pot') return '\u85e5\u6c34'; if (d.type === 'scroll') return '\u5377\u8ef8'; if (d.type === 'skillbk') return '\u6280\u80fd\u66f8'; return '\u9053\u5177'; };
  var ORDER = ['\u9b54\u6cd5', '\u85e5\u6c34', '\u5377\u8ef8', '\u9053\u5177', '\u6b66\u5668', '\u9632\u5177', '\u98fe\u54c1', '\u6280\u80fd\u66f8'];
  var pick = function (i) {
    if(!Number.isInteger(i)||i<0||i>=N)return;
    if (locked()) { sys('<span class="text-amber-300">\u71b1\u9375\u5217\u5df2\u9396\u4f4f\uff0c\u5148\u89e3\u9396\u518d\u6539\u3002</span>'); return; }
    var p = P(); if (!p) return; css(); closePick();
    var m = document.createElement('div'); m.id = 'afk-hotbar-pick';
    m.innerHTML = '<div class="box"><div class="hd">F' + (5 + i) + ' \u8981\u653e\u4ec0\u9ebc\uff1f<input type="text" placeholder="\u8f38\u5165\u540d\u7a31\u7be9\u9078"></div><div class="ls"></div><div class="ft"><button type="button" data-clear="1">\u6e05\u7a7a\u9019\u683c</button><button type="button" data-close="1">\u53d6\u6d88</button></div></div>';
    document.body.appendChild(m);
    var curSk = skOf(bar()[i]), curLane = !!(curSk && HC.lane(curSk)), curItem=itemAuto(bar()[i]), hc = null;
    if (HC.on()) {   
      hc = document.createElement('div'); hc.className = 'hc';
      var labels=autoLabels(bar()[i]);
      hc.innerHTML = '<label><input type="checkbox" data-auto="1"' + ((curLane||curItem) && autoArr()[i] ? ' checked' : '') + '> \u81ea\u52d5\u4f7f\u7528\uff0f\u65bd\u653e</label>'
        + '<span>\u689d\u4ef6</span><select data-cond="1">' + Object.keys(labels).map(function (k) { return '<option value="' + k + '"' + (condArr()[i] === k ? ' selected' : '') + '>' + labels[k] + '</option>'; }).join('') + '</select>'
        + '<small>\u88dc\u8840\uff0f\u88dc\u9b54\u4f9d\u6bd4\u4f8b\uff0c\u589e\u76ca\u85e5\u6c34\u3001\u6599\u7406\u53ca\u8f14\u52a9\u5377\u8ef8\u5728\u6548\u679c\u7d50\u675f\u5f8c\u88dc\u7528\u3002\u52fe\u9078\u5f8c\u518d\u9078\u9053\u5177\u5373\u53ef\uff1b\u9577\u6309\u5df2\u914d\u7f6e\u683c\u53ef\u8abf\u6574\u3002\u53ea\u4f7f\u7528\u80cc\u5305\u672a\u9396\u5b9a\u7269\u54c1\u3001\u4e0d\u81ea\u52d5\u8cfc\u8cb7\uff1b\u6c92\u6709 AUTO \u7684\u9053\u5177\u4fdd\u6301\u624b\u52d5\u3002\u653b\u64ca\u9b54\u6cd5\u6cbf\u7528\u539f\u672c\u65bd\u6cd5\u9593\u9694\u8207 MP \u9580\u6abb\u3002</small>';
      m.querySelector('.box').insertBefore(hc, m.querySelector('.ls'));
      hc.addEventListener('change', function (ev) {
        var cs = skOf(bar()[i]); if (!(cs && HC.lane(cs))&&!itemAuto(bar()[i])) return;
        if (ev.target.matches('[data-auto]')) autoArr()[i] = !!ev.target.checked;
        if (ev.target.matches('[data-cond]')) condArr()[i] = ev.target.value;
        render(); save();
      });
    }
    var ls = m.querySelector('.ls'), inp = m.querySelector('input');
    var build = function (q) {
      q = (q || '').trim().toLowerCase();
      var seen = {}, rows = [];
      (p.inv || []).forEach(function (it) { if (!it || !it.id || seen[it.id]) return; var d = DB.items[it.id]; if (!d) return; seen[it.id] = 1; if (q && String(d.n).toLowerCase().indexOf(q) < 0) return; rows.push({ id: it.id, d: d, g: groupOf(d), cnt: countOf(it.id) }); });
      if (p.eq) Object.keys(p.eq).forEach(function (k) { var it = p.eq[k]; if (!it || !it.id || seen[it.id]) return; var d = DB.items[it.id]; if (!d) return; seen[it.id] = 1; if (q && String(d.n).toLowerCase().indexOf(q) < 0) return; rows.push({ id: it.id, d: d, g: groupOf(d), cnt: 0, worn: true }); });
      (p.skills || []).forEach(function (sid) { if (!castable(sid)) return; var sk = DB.skills[sid]; if (q && String(sk.n).toLowerCase().indexOf(q) < 0) return; rows.push({ id: 'sk:' + sid, d: sk, g: '\u9b54\u6cd5', sk: true }); });
      rows.sort(function (a, b) { return (ORDER.indexOf(a.g) - ORDER.indexOf(b.g)) || String(a.d.n).localeCompare(String(b.d.n), 'zh-Hant'); });
      var h = '', last = null;
      rows.forEach(function (r) {
        if (r.g !== last) { last = r.g; h += '<div class="grp">' + r.g + '</div>'; }
        h += '<div class="it" data-id="' + esc(r.id) + '" title="' + esc(r.d.n) + '"><img src="' + esc(r.sk ? skIcon(r.d) : getIconUrl(r.d)) + '" alt="" onerror="this.style.visibility=\'hidden\'"><span>' + esc(r.d.n) + (r.worn ? '\uff08\u88dd\u5099\u4e2d\uff09' : (r.cnt > 1 ? ' ×' + r.cnt : '')) + '</span></div>';
      });
      ls.innerHTML = h || '<div class="grp">\u80cc\u5305\u88e1\u6c92\u6709\u6771\u897f</div>';
    };
    build('');
    inp.addEventListener('input', function () { build(inp.value); });
    m.addEventListener('click', function (ev) {
      if (ev.target === m || ev.target.closest('[data-close]')) { closePick(); return; }
      if (ev.target.closest('[data-clear]')) { bar()[i] = null;autoArr()[i]=false;condArr()[i]='all'; closePick(); render(); save(); return; }
      var it = ev.target.closest('.it'); if (!it) return;
      var id = it.getAttribute('data-id'); var b = bar();
      for (var k = 0; k < N; k++) if (k !== i && b[k] === id) {b[k] = null;autoArr()[k]=false;condArr()[k]='all';}   
      var nsk = skOf(id), nLane = !!(nsk && HC.on() && HC.lane(nsk)), wantAuto = false, wantCond = 'all';
      var nItem=itemAuto(id),names=autoLabels(id);
      if ((nLane||nItem) && hc) { var cb = hc.querySelector('[data-auto]'), sl = hc.querySelector('[data-cond]'); wantAuto = !!(cb && cb.checked); wantCond = (sl && sl.value) || 'all'; }
      autoArr()[i] = !!((nLane||nItem) && wantAuto); condArr()[i] = Object.hasOwn(names,wantCond)?wantCond:(nItem?'smart':'all');
      b[i] = id; closePick(); render(); save();
      sys('<span class="text-emerald-300">F' + (5 + i) + ' \u8a2d\u70ba ' + esc((nsk || DB.items[id] || {}).n || id) + (autoArr()[i] ? '\uff08\u81ea\u52d5\uff1a'+esc(names[condArr()[i]])+'\uff09':'\uff08\u624b\u52d5\uff09') + '\u3002</span>');
    });
    layer = (W.AFK_UI && AFK_UI.openLayer) ? AFK_UI.openLayer(closePick) : null;
    try { inp.focus(); } catch (e) {}
  };
  var save = function () { try { if (typeof saveGame === 'function') saveGame(); } catch (e) {} };

  
  var MQ = '(max-width: 768px), (max-height: 520px) and (pointer: coarse)';
  var mobileGeom = function () { try { return document.body.classList.contains('m-unified') || (document.body.classList.contains('m-mobile') && W.matchMedia(MQ).matches); } catch (e) { return false; } };
  var lastHtml = '';
  var lockButton;
  function placeLock(host, isLocked) {
    if (!lockButton) {
      lockButton = document.createElement('button');
      lockButton.type = 'button';
      lockButton.className = 'hb-lock';
      lockButton.setAttribute('aria-label', '\u9396\u5b9a\u71b1\u9375\u914d\u7f6e');
      var icon = document.createElement('i');
      icon.setAttribute('aria-hidden', 'true');
      lockButton.appendChild(icon);
      lockButton.addEventListener('click', function () {
        var current = P();
        if (!current || !on()) return;
        current._afkHotbarLock = !current._afkHotbarLock;
        render();
        save();
      });
    }
    var vitals = document.body.classList.contains('m-unified') && document.body.classList.contains('giran-chrome') && document.getElementById('giran-vitals');
    var parent = vitals || host.firstElementChild;
    if (lockButton.parentElement !== parent) {
      parent.insertBefore(lockButton, vitals ? vitals.querySelector('.ga-mp') : null);
    }
    if (lockButton.getAttribute('aria-pressed') !== String(isLocked)) {
      lockButton.setAttribute('aria-pressed', String(isLocked));
      lockButton.classList.toggle('on', isLocked);
      lockButton.firstChild.textContent = isLocked ? '\ud83d\udd12' : '\ud83d\udd13';
      lockButton.title = isLocked ? '\u5df2\u9396\u4f4f\uff1aF5\uff5eF12 \u4ea4\u9084\u700f\u89bd\u5668\uff1b\u4ecd\u53ef\u9ede\u683c\u5b50\u4f7f\u7528\u53ca\u6ed1\u52d5\uff0c\u4f46\u4e0d\u80fd\u63db\u5167\u5bb9\u3002' : '\u53f3\u9375\u6216\u9577\u6309\u683c\u5b50\u53ef\u914d\u7f6e\uff1b\u9ede\u9396\u982d\u907f\u514d\u8aa4\u6539\u3002';
    }
  }
  
  var clsPages = function () { try { var U = W.LineageClassUI; return U && U.hotbarPages ? U.hotbarPages() : null; } catch (e) { return null; } };
  var nPages = function () { return clsPages() ? 4 : 2; };
  var pageTo=function(index,fresh){
    pageIndex=Math.max(0,Math.min(nPages()-1,index));
    var host=document.getElementById('afk-hotbar'),pages=host&&host.querySelector('.hb-pages');
    
    if(pages&&!(fresh&&pageIndex===0))pages.scrollLeft=pageIndex*pages.clientWidth;
    if(host)host.querySelectorAll('[data-hb-page]').forEach(function(b){b.setAttribute('aria-selected',String(Number(b.dataset.hbPage)===pageIndex));});
  };
  var render = function () {
    var host = document.getElementById('afk-hotbar'); var p = P();
    if (!on() || !p) { if (host) host.style.display = 'none'; if (lockButton) lockButton.remove(); return; }
    if(p!==pageOwner){pageOwner=p;pageIndex=0;lastHtml='';if(HC)HC.reset();}
    if(dragging||touchBusy)return;
    if (!host) {
      var col = document.getElementById('col-left'); if (!col) return; css();
      host = document.createElement('div'); host.id = 'afk-hotbar'; col.appendChild(host);
      host.addEventListener('click', function (ev) {
        if(Date.now()<suppressClickUntil&&ev.target.closest('.hb-pages')){ev.preventDefault();return;}
        var pg=ev.target.closest('[data-hb-page]');if(pg){pageTo(Number(pg.dataset.hbPage));return;}
        if (ev.target.closest('.hb-cls')) return;   
        if (ev.target.closest('.hb-moon')) { if (W.AFK_SCREEN) W.AFK_SCREEN.start(); return; }
        var s = ev.target.closest('.hb-slot'); if (!s) return; fire(Number(s.getAttribute('data-i')));
      });
      host.addEventListener('contextmenu', function (ev) { if (ev.target.closest('.hb-cls')) return; var s = ev.target.closest('.hb-slot'); if (!s) return; ev.preventDefault(); pick(Number(s.getAttribute('data-i'))); });
      var pressT = null, pressI = -1;
      host.addEventListener('touchstart', function (ev) { if (ev.target.closest('.hb-cls')) return; var s = ev.target.closest('.hb-slot'); if (!s) return;touchBusy=true; pressI = Number(s.getAttribute('data-i')); pressT = setTimeout(function () { pressT = null;suppressClickUntil=Date.now()+700; pick(pressI); }, 550); }, { passive: true });
      ['touchend', 'touchmove', 'touchcancel'].forEach(function (t) { host.addEventListener(t, function () { if (pressT) { clearTimeout(pressT); pressT = null; } }, { passive: true }); });
      ['touchend','touchcancel'].forEach(function(t){host.addEventListener(t,function(){touchBusy=false;schedule();},{passive:true});});
      var pointer=null;
      host.addEventListener('pointerdown',function(ev){
        var pages=ev.target.closest('.hb-pages');if(!pages||ev.button!==0||!ev.isPrimary)return;
        
        suppressClickUntil=0;pointer={x:ev.clientX,left:pages.scrollLeft,pages:pages,type:ev.pointerType};
      });
      W.addEventListener('pointermove',function(ev){if(!pointer)return;var dx=ev.clientX-pointer.x;if(Math.abs(dx)>10){dragging=true;suppressClickUntil=Date.now()+700;if(pressT){clearTimeout(pressT);pressT=null;}}if(dragging&&pointer.type==='mouse'){pointer.pages.scrollLeft=pointer.left-dx;ev.preventDefault();}},{passive:false});
      var endDrag=function(){if(!pointer)return;var was=dragging,type=pointer.type,left=pointer.pages.scrollLeft,width=pointer.pages.clientWidth;pointer=null;dragging=false;if(was){suppressClickUntil=Date.now()+400;if(type==='mouse')pageTo(Math.round(left/Math.max(1,width)));}schedule();};
      W.addEventListener('pointerup',endDrag);W.addEventListener('pointercancel',endDrag);
      host.addEventListener('wheel',function(ev){if(!ev.target.closest('.hb-pages')||ev.ctrlKey)return;var delta=Math.abs(ev.deltaX)>Math.abs(ev.deltaY)?ev.deltaX:ev.deltaY;if(Math.abs(delta)<8)return;var next=Math.max(0,Math.min(nPages()-1,pageIndex+(delta>0?1:-1)));if(next!==pageIndex){ev.preventDefault();pageTo(next);}},{passive:false});
    }
    host.style.display = '';
    
    var want = document.getElementById('ga-hot-dock') || (mobileGeom() ? document.getElementById('col-center') : document.getElementById('col-left'));
    if (want && host.parentElement !== want) { want.appendChild(host); host.classList.toggle('hb-mobile', want.id === 'col-center'); }
    try { var cc = document.getElementById('col-center'); if (cc) cc.classList.toggle('hb-host', host.parentElement === cc); } catch (e) {}
    var b = bar(), lk = locked();
    var cp = clsPages(); if (!cp && pageIndex > 1) pageIndex = 0;
    var h = '<div class="hb-top">' + (W.AFK_SCREEN ? '<button type="button" class="hb-moon" aria-label="\u4f11\u7720\u639b\u7db2" title="\u4f11\u7720\u639b\u7db2">\u263e</button>' : '<div style="width:22px"></div>') + '<div class="hb-pager" role="tablist" aria-label="\u5de6\u53f3\u6ed1\u52d5\u5207\u63db\u71b1\u9375"><button type="button" role="tab" data-hb-page="0" aria-label="\u7b2c\u4e00\u7d44\u71b1\u9375 F5 \u81f3 F8" title="\u7b2c\u4e00\u7d44 F5\u2013F8" aria-selected="'+(pageIndex===0)+'"></button><button type="button" role="tab" data-hb-page="1" aria-label="\u7b2c\u4e8c\u7d44\u71b1\u9375 F9 \u81f3 F12" title="\u7b2c\u4e8c\u7d44 F9\u2013F12" aria-selected="'+(pageIndex===1)+'"></button>'+(cp?'<button type="button" role="tab" data-hb-page="2" aria-label="\u6d41\u6d3e\u81ea\u52d5\u65bd\u653e 1 \u81f3 4" title="\u6d41\u6d3e 1\u20134" aria-selected="'+(pageIndex===2)+'"></button><button type="button" role="tab" data-hb-page="3" aria-label="\u6d41\u6d3e\u81ea\u52d5\u65bd\u653e 5 \u81f3 8" title="\u6d41\u6d3e 5\u20138" aria-selected="'+(pageIndex===3)+'"></button>':'')+'</div></div><div class="hb-pages"><div class="hb-page" aria-label="\u7b2c\u4e00\u7d44 F5 \u81f3 F8"><div class="hb-row">';
    for (var i = 0; i < N; i++) {
      if(i===4)h+='</div><div class="hb-names">'+b.slice(0,4).map(function(id){var d=id&&(skOf(id)||DB.items[id]);return '<span>'+(d?esc(d.n):'')+'</span>';}).join('')+'</div></div><div class="hb-page" aria-label="\u7b2c\u4e8c\u7d44 F9 \u81f3 F12"><div class="hb-row">';
      var id = b[i], skd = skOf(id);
      if (skd) {
        var lr = learned(id.slice(3)), mpc = 0; try { mpc = P().d && P().d.getMpCost ? P().d.getMpCost(skd.mp || 0, skd.tier) : (skd.mp || 0); } catch (e) { mpc = skd.mp || 0; }
        var au = HC.on() && HC.lane(skd) && autoArr()[i], qd = HC.on() && HC.queued() === id.slice(3);
        h += '<div class="hb-slot' + (lr ? '' : ' none') + (qd ? ' hb-q' : '') + '" data-i="' + i + '" data-sk="' + esc(id.slice(3)) + '" title="' + esc(skd.n) + '\uff08\u9b54\u6cd5' + (mpc ? '\uff0cMP ' + mpc : '') + (au ? '\uff0c\u81ea\u52d5\uff1a' + COND_N[condArr()[i]] : '') + '\uff09"><span class="hb-key">F' + (5 + i) + '</span>' + (au ? '<span class="hb-auto" title="\u81ea\u52d5\u4f7f\u7528"></span>' : '') + '<i class="hb-cdv"></i><span class="hb-remaining"></span><img src="' + esc(skIcon(skd)) + '" alt="" onerror="this.style.visibility=\'hidden\'">' + (mpc ? '<span class="hb-cnt">' + mpc + '</span>' : '') + '</div>';
        continue;
      }
      var d = id ? DB.items[id] : null;
      if (!d) { h += '<div class="hb-slot empty" data-i="' + i + '" title="\u9ede\u4e00\u4e0b\u653e\u6771\u897f"><span class="hb-key">F' + (5 + i) + '</span></div>'; continue; }
      var cnt = countOf(id), ws = wornSlot(id), none = !cnt && !ws;
      var ia=autoArr()[i]&&itemAuto(id);
      h += '<div class="hb-slot' + (none ? ' none' : '') + (ws ? ' worn' : '') + '" data-i="' + i + '" title="' + esc(d.n) + (ia?'\uff08\u81ea\u52d5\u4f7f\u7528\uff09':ws ? '\uff08\u88dd\u5099\u4e2d\uff0c\u6309\u4e00\u4e0b\u5378\u4e0b\uff09' : (isEquip(d) ? '\uff08\u6309\u4e00\u4e0b\u88dd\u5099\uff09' : '')) + '"><span class="hb-key">F' + (5 + i) + '</span>'+(ia?'<span class="hb-auto" title="\u81ea\u52d5\u4f7f\u7528"></span>':'')+'<img src="' + esc(getIconUrl(d)) + '" alt="" onerror="this.style.visibility=\'hidden\'">' + (isEquip(d) ? '' : '<span class="hb-cnt">' + cnt + '</span>') + '</div>';
    }
    h += '</div><div class="hb-names">' + b.slice(4,8).map(function (id) { var dd = id && (skOf(id) || DB.items[id]); return '<span>' + (dd ? esc(dd.n) : '') + '</span>'; }).join('') + '</div></div>' + (cp ? cp.pages.map(function (ph, k) { return '<div class="hb-page hb-cls-page" aria-label="\u6d41\u6d3e\u81ea\u52d5\u65bd\u653e\u7b2c ' + (k + 1) + ' \u7d44"><div class="hb-row">' + ph + '</div><div class="hb-names">' + cp.names[k].map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('') + '</div></div>'; }).join('') : '') + '</div>';
    if (h !== lastHtml) { host.innerHTML = h; lastHtml = h;
      host.querySelector('.hb-pages').addEventListener('scroll',function(){if(!this.clientWidth)return;pageIndex=Math.round(this.scrollLeft/this.clientWidth);host.querySelectorAll('[data-hb-page]').forEach(function(b){b.setAttribute('aria-selected',String(Number(b.dataset.hbPage)===pageIndex));});},{passive:true});
      pageTo(pageIndex,true);
    }
    placeLock(host, lk);
  };
  var pending = false;
  
  var lastRender = 0, timer = 0;
  var run = function () { pending = false; timer = 0; lastRender = performance.now(); try { render(); } catch (e) {} };
  var schedule = function (urgent) {
    if (urgent === true) { if (timer) { clearTimeout(timer); timer = 0; pending = false; } if (pending) return; pending = true; requestAnimationFrame(run); return; }
    if (pending) return; pending = true;
    var wait = 250 - (performance.now() - lastRender);
    if (wait > 0) timer = setTimeout(function () { requestAnimationFrame(run); }, wait); else requestAnimationFrame(run);
  };
  ['renderTabs', 'updateUI', 'loadGame'].forEach(function (fn) { var o = W[fn]; if (typeof o !== 'function') return; W[fn] = function () { var r = o.apply(this, arguments); schedule(); return r; }; });

  
  var COND_N = { all: '\u4e00\u5f8b', multi: '2 \u96bb\u4ee5\u4e0a', boss: '\u53ea\u5c0d\u982d\u76ee' };
  var HC = (function () {
    if (T && T.register) T.register({ id: 'hotcast', name: '\u71b1\u9375\u81ea\u52d5\u65bd\u6cd5', group: '\u904a\u6232\u73a9\u6cd5', seal: true, parent: 'hotbar',
      desc: '\u71b1\u9375\u4e0a\u7684\u653b\u64ca\u985e\u9b54\u6cd5\u53ef\u4ee5\u52fe\u300c\u81ea\u52d5\u300d\uff1a\u8ddf\u653b\u64ca\u6280\u80fd\u5171\u7528\u65bd\u6cd5\u9593\u9694\uff08\u6b21\u6578\u4e0d\u8b8a\uff09\uff0c\u6cd5\u7cfb\u8f38\u51fa\u5f9e\u71b1\u9375\u653e\u51fa\u5f8c\u5404\u81ea 1.5 \u79d2\u51b7\u537b\uff1b\u624b\u52d5\u6309\uff1d\u63d2\u968a\u5230\u4e0b\u4e00\u6b21\u65bd\u6cd5' });
    var hcOn = function () { return on() && (!T || T.enabled('hotcast')); };
    var CD = 15, QWAIT = 50;   
    var cdUntil = Object.create(null), queue = null, stats = { lane: 0, hot: 0, queued: 0 };
    var displayed = new Map(), previousSpell = '';
    var tk = function () { return (typeof state !== 'undefined' && state && Number(state.ticks)) || 0; };
    var lane = function (sk) { return !!(sk && sk.type === 'atk'); };
    var magic = function (sk) { return !!(sk && sk.type === 'atk' && sk.dmgType === 'magic'); };
    var BAL = function () { return W.__afkBalance1101 || null; };
    var cdLen = function (sid) { var b = BAL(), sk = DB.skills[sid]; return (b && (b.cdOn ? b.cdOn(sk, player) : (b.isAoe(sk) && b.aoeOn(player)))) ? (b.cdLen ? b.cdLen(sk, player) : b.AOE_CD) : CD; };   
    var cdLeft = function (sid) {
      var u = cdUntil[sid] || 0, t = tk(); if (u - t > cdLen(sid)) { delete cdUntil[sid]; u = 0; }
      var own = Math.max(0, u - t), b = BAL(), g = b ? b.aoeLeft(player, sid) : 0;   
      return Math.max(own, g);
    };
    function observed(sid) {
      var sk=DB.skills[sid], p=P();
      if(!p||!sk)return;
      var laneName={atk:'atkSk',heal:'healSk',convert:'convertSk',purify:'purifySk',buff:'buffSk'}[sk.type];
      var ticks=Math.max(p.manualCd?.[sid]||0,p.cds?.[laneName]||0,cdLeft(sid));
      if(ticks>0)displayed.set(sid,{end:tk()+ticks,duration:ticks});
    }
    var targetOk = function (sid, tg) {   
      var sk = DB.skills[sid]; if (!sk || !tg) return false;
      var ik = sk.instakill && sk.instakill.tag, need = sk.tagReq;
      if (sk.noRecastStatus && tg.st && tg.st[sk.noRecastStatus] > 0) return false;
      try { if (ik && (tg.boss || !mobHasTag(tg, ik))) return false; if (need && !mobHasTag(tg, need)) return false; } catch (e) { return false; }
      return true;
    };
    var condOk = function (c, tg) {
      if (c === 'boss') return !!(tg && tg.boss);
      if (c === 'multi') return (mapState.mobs || []).filter(function (m) { return m && !m._dead && m.curHp > 0; }).length >= 2;
      return true;
    };
    var cast = function (sid, auto) {
      var ok = false;
      try { (0, eval)('_autoCastNow = ' + (auto ? 'true' : 'false')); } catch (e) {}
      try { ok = !!castSkill(sid); } catch (e) { ok = false; }
      finally { try { (0, eval)('_autoCastNow = false'); } catch (e) {} }
      if (ok) {
        try { player.cds.castLock = getAutoCastInterval(player, false, player.cds.castLock); } catch (e) { player.cds.castLock = 10; }
        var _bf = BAL(); if (magic(DB.skills[sid]) && !(_bf && _bf.freeNow && _bf.freeNow(player, sid))) cdUntil[sid] = tk() + cdLen(sid);   
        observed(sid);stats.lane++; stats.hot++;
        var el = document.querySelector('#afk-hotbar .hb-slot[data-sk="' + sid + '"]'); if (el) { if (el.classList.contains('flash')) { el.classList.remove('flash'); (window.requestAnimationFrame || setTimeout)((function (x) { return function () { x.classList.add('flash'); }; })(el)); } else el.classList.add('flash'); }
      }
      return ok;
    };
    var laneFree = function () { return (player.cds.castLock || 0) <= 0; };
    var canAct = function () { return state.running && player && !player.dead && (player.d.loadTier || 0) < 2 && !(typeof inAbsBarrier === 'function' && inAbsBarrier()); };
    var step = function () {   
      if (!hcOn() || !canAct() || !laneFree()) return;
      var tg = null; try { tg = getTarget(); } catch (e) {}
      if (queue) {
        if (tk() > queue.until || !learned(queue.sk)) { queue = null; schedule(); }
        else if (tg && !cdLeft(queue.sk) && targetOk(queue.sk, tg)) { var qs = queue.sk; if (cast(qs, false)) { queue = null; schedule(); return; } }
        else return;   
      }
      if (!tg) return;
      var b = bar(), au = autoArr(), cd = condArr();
      if (!au.some(function (x, j) { return x && lane(skOf(b[j])); })) return;   
      var mpPct = (player.mp / Math.max(1, player.mmp)) * 100, thr = 0;
      try { thr = parseInt(document.getElementById('set-mp-atk').value, 10) || 0; } catch (e) {}
      if (mpPct < thr) return;
      var atk = ''; try { atk = document.getElementById('sel-atk-skill').value || ''; } catch (e) {}
      
      if(atk && lane(DB.skills[atk]) && learned(atk) && !cdLeft(atk) && targetOk(atk,tg) && cast(atk,true)){previousSpell=atk;return;}
      var choices=[];
      for(var i=0;i<N;i++){
        var id=b[i], sk=skOf(id);
        if(au[i]&&lane(sk)&&condOk(cd[i],tg)&&!choices.includes(id.slice(3)))choices.push(id.slice(3));
      }
      var start=choices.indexOf(previousSpell)+1;
      for(var offset=0;offset<choices.length;offset++){
        var sid=choices[(start+offset)%choices.length];
        if(learned(sid)&&!cdLeft(sid)&&targetOk(sid,tg)&&cast(sid,true)){
          previousSpell=sid;return;
        }
      }
    };
    var press = function (sid) {
      if (!learned(sid)) return;
      var tg = null; try { tg = getTarget(); } catch (e) {}
      if (canAct() && laneFree() && !cdLeft(sid) && tg && targetOk(sid, tg) && !queue) { if (cast(sid, false)) return; }
      queue = { sk: sid, until: tk() + QWAIT }; stats.queued++;
    };
    
    var CP = 'cp:';
    var cpList = function (p) {
      var C = W.LineageClasses && W.LineageClasses.C; if (!C || !C.skills || !p || !p.classPath) return [];
      var out = []; C.skills.forEach(function (s, id) { try { if ((s.type === '\u6cd5\u8853' || s.type === '\u9f8d\u9b54\u6cd5') && C.canUse(p, id)) out.push(s); } catch (e) {} });
      return out;
    };
    var cpStep = function () {
      var el = document.getElementById('sel-atk-skill'), v = el && el.value; if (!v || v.indexOf(CP) !== 0) return;
      if (!canAct() || !laneFree()) return;
      var tg = null; try { tg = getTarget(); } catch (e) {} if (!tg) return;
      var thr = 0; try { thr = parseInt(document.getElementById('set-mp-atk').value, 10) || 0; } catch (e) {}
      if ((player.mp / Math.max(1, player.mmp)) * 100 < thr) return;
      var CC = W.LineageClassCombat, C = W.LineageClasses && W.LineageClasses.C, id = v.slice(CP.length);
      if (!CC || !C || !player.classPath || !C.skills.get(id)) return;
      try { if (!C.canUse(player, id)) return; var r = CC.cast(id, tg); if (r && r.ok) { try { player.cds.castLock = getAutoCastInterval(player, false, player.cds.castLock); } catch (e) { player.cds.castLock = 10; } stats.lane++; } } catch (e) {}
    };
    var hookCpSel = function () {
      var o = W.renderSkillSelects; if (typeof o !== 'function' || o.__afkCp) return;
      var f = function () {
        var el = document.getElementById('sel-atk-skill'), prev = el ? el.value : '', p = P();
        if (el && el.__cpFor !== p) { el.__cpFor = p; var c = p && p.config && p.config.selAtkSkill; if (c && String(c).indexOf(CP) === 0) prev = c; }   
        var r = o.apply(this, arguments);
        try {
          el = document.getElementById('sel-atk-skill'); if (!el) return r;
          var old = el.querySelector('optgroup[data-cp]'); if (old) old.remove();
          var list = cpList(P());
          if (list.length) {
            var g = document.createElement('optgroup'); g.label = '\u6d41\u6d3e\u6280\u80fd'; g.setAttribute('data-cp', '1');
            list.forEach(function (s) { var op = document.createElement('option'); op.value = CP + s.id; op.textContent = s.name; g.appendChild(op); });
            el.appendChild(g);
          }
          if (prev && prev.indexOf(CP) === 0) el.value = el.querySelector('option[value="' + prev.replace(/"/g, '\\"') + '"]') ? prev : '';
        } catch (e) {}
        return r;
      };
      f.__afkCp = true; W.renderSkillSelects = f; try { (0, eval)('renderSkillSelects = window.renderSkillSelects'); } catch (e) {}
    };
    hookCpSel(); W.addEventListener('load', function () { hookCpSel(); try { if (P()) renderSkillSelects(); } catch (e) {} });
    if (typeof W.autoCastSpells === 'function') {
      var oACS = W.autoCastSpells;
      W.autoCastSpells = function () {
        try { cpStep(); } catch (e) {}
        try { step(); } catch (e) { console.warn('[AFK-hotcast]', e); }
        var el = document.getElementById('sel-atk-skill'), v = el && el.value;
        if (v && v.indexOf(CP) === 0) { el.value = ''; try { return oACS.apply(this, arguments); } finally { el.value = v; } }   
        return oACS.apply(this, arguments);
      };
      try { (0, eval)('autoCastSpells = window.autoCastSpells'); } catch (e) {}
    }
    setInterval(function () {   
      if (!hcOn()) return;
      document.querySelectorAll('#afk-hotbar .hb-slot[data-sk]').forEach(function (el) {
        var sid=el.dataset.sk, v=el.querySelector('.hb-cdv');if(!v)return;
        var record=displayed.get(sid), remaining=Math.max(0,cdLeft(sid),P()?.manualCd?.[sid]||0,(record?.end||0)-tk());
        var total=Math.max(remaining,record?.duration||cdLen(sid));
        var sc='scaleY('+(remaining/total).toFixed(3)+')';if(v._sc!==sc){v.style.transform=sc;v._sc=sc;}   
        var label=el.querySelector('.hb-remaining');
        var lt=remaining>0?String(remaining>=10?Math.ceil(remaining/10):(remaining/10).toFixed(1)):'';
        if(label&&label.textContent!==lt)label.textContent=lt;
        if(!remaining)displayed.delete(sid);
        var qq=!!(queue && queue.sk === el.getAttribute('data-sk'));if(el.classList.contains('hb-q')!==qq)el.classList.toggle('hb-q', qq);
      });
    }, 100);
    return { on: hcOn, lane: lane, magic: magic, press: press, step: step, queued: function () { return queue && queue.sk; }, cdLeft: cdLeft, stats: stats, CD: CD, observed: observed,
      reset: function () { cdUntil = Object.create(null); displayed.clear();previousSpell='';queue = null; } };
  })();
  W.__afkHotcast = HC;

  
  document.addEventListener('keydown', function (e) {
    if (!on()) return;
    var i = KEYS.indexOf(e.key); if (i < 0) return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    var gs = document.getElementById('game-screen'); if (!gs || gs.classList.contains('hidden') || !P()) return;
    var t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
    if (locked()) return;   
    e.preventDefault(); if(!e.repeat)fire(i);
  }, true);

  W.addEventListener('resize', schedule);
  W.addEventListener('giran-mobile-layout', schedule);
  W.AFK_HOTBAR = { fire: fire, pick: pick, render: render, bar: bar, page:pageTo };
  schedule();
  console.log('[AFK-hotbar] \u5df2\u555f\u7528\uff1a\u9053\u5177\u71b1\u9375\u5217 F5\uff5eF12');
})();

}catch(e){try{console.error("[pack] afk-hotbar.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(function () {
  'use strict';
  const W=window;
  function describe(id) {
    const d=DB.items[id];if(!d||d.noUse||d.gmOnly)return null;
    const info={kind:'buff',keys:[],label:'\u6548\u679c\u7d50\u675f\u5f8c\u88dc\u7528',manual:false};
    if(/potion_heal/.test(id)||['potion_strong','potion_ult'].includes(id)||d.ttmiHealPotion)return {...info,kind:'hp',label:'HP \u4f4e\u65bc\u8a2d\u5b9a\u6bd4\u4f8b'};
    if(d.ttmiAction==='mp')return {...info,kind:'mp',label:'MP \u4f4e\u65bc\u8a2d\u5b9a\u6bd4\u4f8b'};
    if(d.eff==='teleport_scroll'||d.ttmiAction==='returnTown')return {...info,kind:'escape',label:'HP \u904e\u4f4e\u6642\u812b\u96e2\u6230\u9b25',manual:d.ttmiAction==='returnTown'};
    if(d.ttmiAction==='antidote')return {...info,kind:'cleanse',label:'\u4e2d\u6bd2\u6642\u4f7f\u7528'};
    if(d.ttmiAction==='scroll'){
      const sk=DB.skills[d.ttmiSkill];if(!sk||sk.type!=='buff'||sk.summon||sk.awaken)return null;
      info.manual=true;info.keys=[sk.haste?'haste':d.ttmiSkill];return info;
    }
    if(d.ttmiAction&&!['buff','blue','thirdHaste','poly'].includes(d.ttmiAction))return null;
    if(d.ttmiBuff)info.keys.push(d.ttmiBuffFamily==='food'?'ttmi_food:'+id:'ttmi_'+(d.ttmiBuffFamily||'combat'));
    (d.ttmiHaste||[]).forEach(h=>info.keys.push(h.moveOnly?'ttmi_walk2':h.stage===1?'haste':h.stage===2?(h.mult>=1.3?'brave':'elfcookie'):'ttmi_haste3'));
    if(d.ttmiAction==='blue')info.keys.push('ttmi_blue');
    if(d.ttmiAction==='thirdHaste')info.keys.push('ttmi_haste3');
    if(d.ttmiAction==='poly'||d.eff==='poly')info.keys.push('poly');
    if(d.eff==='magicbarrier')info.keys.push('sk_magic_shield');
    if(d.type==='pot'&&d.dur>0&&['haste','brave','blue','cautious','elfcookie'].includes(d.eff))info.keys.push(d.eff);
    return info.keys.length?info:null;
  }
  function conditions(info){
    if(!info)return {};
    const base={smart:info.kind==='hp'?'HP \u2264 70%':info.kind==='mp'?'MP \u2264 50%':info.kind==='escape'?'HP \u2264 30%':info.label};
    if(['hp','mp','escape'].includes(info.kind))for(const n of [20,30,50,70,90])base[(info.kind==='mp'?'mp':'hp')+n]=(info.kind==='mp'?'MP':'HP')+' \u2264 '+n+'%';
    return base;
  }
  function active(p,key){
    if(key==='haste'&&p._equipHaste)return true;
    if(['brave','elfcookie'].includes(key))return (p.buffs.brave||0)>0||(p.buffs.elfcookie||0)>0;
    if(key==='blue'&&(p.buffs.ttmi_blue||0)>0)return true;
    return (p.buffs[key]||0)>0;
  }
  function ready(p,id,info,cond){
    const d=DB.items[id];
    if(typeof reqAllowsClass==='function'&&!reqAllowsClass(d,p.cls))return false;
    if((d.ttmiMinLevel&&p.lv<d.ttmiMinLevel)||(d.ttmiMaxLevel&&p.lv>d.ttmiMaxLevel))return false;
    if(d.ttmiRiftOnly&&!(W.AFK_TTMI_ITEMS?.inRift?.()))return false;
    if(['hp','mp'].includes(info.kind)){
      if((p.cds?.pot||0)>0||(p.ttmiPotionRemaining||0)>0)return false;
      if(info.kind==='hp'&&typeof pvpArenaPotionBlocked==='function'&&pvpArenaPotionBlocked())return false;
    }
    if(['hp','mp','escape'].includes(info.kind)){
      const mp=info.kind==='mp',v=mp?p.mp:p.hp,max=mp?p.mmp:p.mhp,threshold=/^(hp|mp)(20|30|50|70|90)$/.test(cond||'')?Number(cond.slice(2)):mp?50:info.kind==='escape'?30:70;
      if(!(max>0&&v<max&&v/max*100<=threshold))return false;
      if(info.kind==='escape'){
        if(!(mapState.mobs||[]).some(m=>m&&!m._dead&&m.curHp>0))return false;
        if(state.ticks<(state._manualTpUntil||0))return false;
      }
      return true;
    }
    if(info.kind==='cleanse')return ['poison','venom','deadlyPoison'].some(k=>(p.statuses?.[k]||0)>0);
    if(info.keys.includes('sk_magic_shield')&&(p.magicShieldCd||0)>0)return false;
    return info.keys.some(k=>!active(p,k));
  }
  let owner=null,next=0,lastTick=-1;
  function step(){
    const p=typeof player!=='undefined'?player:null,t=Number(typeof state!=='undefined'&&state.ticks)||0;
    if(owner!==p||t<lastTick){owner=p;next=0;}lastTick=t;
    if(!p||!p.cls||!state.running||p.dead||!(p.hp>0)||t<next||!W.AFK_HOTBAR)return;
    if(W.AFK_TOGGLES&&!W.AFK_TOGGLES.enabled('hotbar'))return;
    if(typeof inAbsBarrier==='function'&&inAbsBarrier())return;
    if(['stone','paralyze','freeze','stun','sleep'].some(k=>(p.statuses?.[k]||0)>0))return;
    const b=W.AFK_HOTBAR.bar(),au=p._afkHotbarAuto||[],cond=p._afkHotbarCond||[];
    for(let i=0;i<8;i++){
      if(!au[i])continue;
      const info=describe(b[i]);if(!info||!ready(p,b[i],info,cond[i]))continue;
      const it=(p.inv||[]).find(x=>x.id===b[i]&&!x.lock&&(x.cnt==null||x.cnt>0));if(!it)continue;
      
      const before=it.cnt==null?1:it.cnt;next=t+(info.kind==='escape'?50:10);
      useItem(it.uid,!info.manual,true);
      const left=p.inv.find(x=>x.uid===it.uid);
      if(!left||(left.cnt==null?1:left.cnt)<before)W.AFK_HOTBAR.render();
      return;
    }
  }
  const original=W.autoActions;
  if(typeof original==='function')W.autoActions=function(){const r=original.apply(this,arguments);step();return r;};
  W.AFK_HOTBAR_ITEMS={describe,conditions,ready,step};
})();

}catch(e){try{console.error("[pack] merged/hotbar-items.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'npcspace', name: '\u6751\u838a NPC \u4e0d\u64e0\u5728\u4e00\u8d77', desc: 'NPC \u540d\u724c\u91cd\u758a\u6642\u81ea\u52d5\u63db\u5230\u9644\u8fd1\u7684\u7a7a\u4f4d', group: '\u904a\u6232\u4ecb\u9762' });
  var on = function () { return !T || T.enabled('npcspace'); };

  
  var EXTRA = {
    
    town_gludio: [[62, 36], [30, 62], [44, 76], [60, 70], [22, 46], [66, 50]],
    
    town_elder_council: [[50, 38], [63, 60], [36, 62], [50, 76]],
    
    town_silent: null
  };
  try {
    if (typeof TOWN_NPC_SPOTS !== 'undefined') Object.keys(EXTRA).forEach(function (t) {
      var add = EXTRA[t]; if (!add) return;
      var cur = TOWN_NPC_SPOTS[t] || [];
      if (cur.length < add.length) TOWN_NPC_SPOTS[t] = add.map(function (p, i) { return cur[i] || p; }).concat(cur.slice(add.length));
    });
  } catch (e) {}

  
  var PIN = {
    town_giran: { npc_junk_scholar: [36, 47], npc_ttmi_workshop: [46, 24] },
    town_aden: { npc_ttmi_archive: [24, 82] }
  };
  try {
    if (typeof TOWN_NPC_POS_OVERRIDE !== 'undefined') Object.keys(PIN).forEach(function (t) {
      var o = TOWN_NPC_POS_OVERRIDE[t] = TOWN_NPC_POS_OVERRIDE[t] || {};
      Object.keys(PIN[t]).forEach(function (id) { if (!o[id]) o[id] = PIN[t][id]; });
    });
  } catch (e) {}

  
  
  var LAYOUT = {
    town_giran_castle: { npc_wh_giran: [20, 50], npc_ally_giranc: [42, 32], npc_giran_guard: [68, 46], npc_esti: [24, 80], npc_tros: [24, 80], npc_track_giran: [60, 86] },
    town_orc_fortress_castle: { npc_wh_orc_fortress: [24, 46], npc_ally_orc_fortressc: [56, 40], npc_orc_fortress_guard: [46, 62], npc_esti: [78, 50], npc_tros: [78, 50], npc_track_orc_fortress: [74, 80] },
    town_dwarf_castle_castle: { npc_wh_dwarf_castle: [76, 30], npc_ally_dwarf_castlec: [84, 62], npc_dwarf_castle_guard: [68, 80], npc_esti: [40, 88], npc_tros: [40, 88], npc_track_dwarf_castle: [90, 86] },
    town_aden_castle: { npc_wh_aden: [32, 44], npc_ally_adenc: [58, 36], npc_aden_guard: [48, 56], npc_esti: [56, 80], npc_tros: [56, 80], npc_track_aden: [32, 70], npc_traitor_ira: [80, 72] },
    
    town_sherine: { npc_sherine: [70, 46], npc_afk_riftgate: [90, 38], npc_afk_dimsmith: [86, 60], npc_afk_elena: [56, 54], npc_afk_trilogy: [66, 60], npc_afk_zal: [76, 68], npc_afk_storyteller: [60, 72],
      npc_afk_josda: [46, 64], npc_ally_sherine: [34, 76], npc_kyo_sigh: [26, 60], npc_afk_skillup: [36, 48], npc_io: [22, 40], npc_afk_brace: [30, 32] },
    town_aden: { npc_aden_leo: [40, 33], npc_dragon_lindvior: [64, 60], npc_zomg: [56, 68], npc_ttmi_archive: [28, 76], npc_ally_aden: [46, 76] }
  };
  try {
    if (typeof TOWN_NPC_POS_OVERRIDE !== 'undefined') Object.keys(LAYOUT).forEach(function (t) {
      var o = TOWN_NPC_POS_OVERRIDE[t] = TOWN_NPC_POS_OVERRIDE[t] || {};
      Object.keys(LAYOUT[t]).forEach(function (id) { o[id] = LAYOUT[t][id]; });
    });
  } catch (e) {}
  W.__afkNpcLayout = LAYOUT;

  
  var DX = 13, DY = 6;
  var clash = function (a, b) { return Math.abs(a.x - b.x) < DX && Math.abs(a.y - b.y) < DY; };
  var candidates = function (townId, p) {
    var out = [];
    try { (TOWN_NPC_SPOTS[townId] || []).forEach(function (s) { out.push({ x: s[0], y: s[1], spot: 1 }); }); } catch (e) {}
    for (var r = 1; r <= 6; r++) {
      for (var a = 0; a < 12; a++) {
        var ang = a / 12 * Math.PI * 2, x = p.x + Math.cos(ang) * r * 6, y = p.y + Math.sin(ang) * r * 4;
        if (x >= 10 && x <= 90 && y >= 28 && y <= 88) out.push({ x: Math.round(x), y: Math.round(y) });
      }
    }
    return out;
  };
  var spread = function (townId) {
    var map = document.getElementById('town-npc-map'); if (!map) return;
    var els = Array.prototype.slice.call(map.querySelectorAll('.town-npc'));
    if (els.length < 2) return;
    var placed = [];
    els.forEach(function (el) {
      var p = { x: parseFloat(el.style.left), y: parseFloat(el.style.top) };
      if (!isFinite(p.x) || !isFinite(p.y)) return;
      if (!placed.some(function (q) { return clash(p, q); })) { placed.push(p); return; }
      var best = null, bd = Infinity;
      candidates(townId, p).forEach(function (c) {
        if (placed.some(function (q) { return clash(c, q); })) return;
        var d = Math.hypot((c.x - p.x) * 16 / 9, c.y - p.y) - (c.spot ? 8 : 0);   
        if (d < bd) { bd = d; best = c; }
      });
      if (!best) { placed.push(p); return; }
      el.style.left = best.x + '%'; el.style.top = best.y + '%'; el.style.zIndex = Math.round(best.y * 10);
      placed.push(best);
    });
  };
  if (typeof W.renderTownNPCMap === 'function') {
    var o = W.renderTownNPCMap;
    W.renderTownNPCMap = function (townId) {
      var r = o.apply(this, arguments);
      try { if (on()) spread(townId || (typeof mapState !== 'undefined' && mapState.current)); } catch (e) {}
      return r;
    };
  }
  W.AFK_NPCSPACE = { spread: spread };
})();

}catch(e){try{console.error("[pack] afk-npcspace.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var X = W.AFK_DEX_EXTRA = W.AFK_DEX_EXTRA || { drops: {}, acquire: {}, shopLike: [], rev: 0 };
  X.drop = function (mob, id, pct, note, fixed) { (X.drops[mob] = X.drops[mob] || []).push([id, pct, note || null, !!fixed]); X.rev++; };
  X.acq = function (id, txt) { X.acquire[id] = txt; X.rev++; };
  X.sellLike = function (ids, like) { X.shopLike.push({ ids: ids, like: like }); X.rev++; };
  X.dropsOf = function (mob) { return (X.drops[mob] || []).filter(function (e) { return typeof DB !== 'undefined' && DB.items[e[0]]; }); };
  if (typeof DB === 'undefined' || !DB.items || !DB.mobs) return;
  var antFinal = function () { return W.__afkAntFinal || '\u88ab\u4fb5\u8755\u7684\u6642\u7a7a\u5b89\u5854\u745e\u65af'; };

  
  X.drop('\u5409\u723e\u5854\u65af', 'afk_gt_frag_up', 100, '\u53d7\u8a5b\u5492\u7684\u8056\u5730\u624d\u6389', true);
  X.drop('\u51a5\u7687\u4e39\u7279\u65af', 'afk_gt_frag_down', 100, '\u8b00\u53db\u8005\u7684\u4f4e\u8a9e', true);
  X.drop('\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af', 'afk_gt_orb', 100, '\u5d29\u58de\u7684\u9577\u8001\u6703\u8b70\u5ef3\u30fb\u8eab\u4e0a\u6c92\u6709\u624d\u6389', true);
  X.drop('\u771f\u2027\u5409\u723e\u5854\u65af', 'sherine_crystal', 100, '50\uff5e100 \u9846', true);
  X.drop('\u771f\u2027\u5409\u723e\u5854\u65af', 'afk_asc_shard', 100, '2\uff5e5 \u500b', true);
  X.drop('\u771f\u2027\u5409\u723e\u5854\u65af', 'wpn_gt_sword', 1, '\u552f\u4e00', true);
  X.drop('\u771f\u2027\u5409\u723e\u5854\u65af', 'afk_asc_card_spacetime_giltas', 1, '\u552f\u4e00', true);
  X.acq('afk_gt_frag_up', '\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u8056\u5730\u300c\u5409\u723e\u5854\u65af\u300d\u5fc5\u6389\u3002');
  X.acq('afk_gt_frag_down', '\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\uff08\u4e9e\u4e01\u57ce\u526f\u672c\uff09\u7b2c\u4e09\u5c64\u300c\u51a5\u7687\u4e39\u7279\u65af\u300d\u5fc5\u6389\u3002');
  
  var RG = '\u6b21\u5143\u88c2\u7e2b', GATE = '\u5e2d\u7433\u795e\u6bbf\u300c\u88c2\u7e2b\u4e4b\u9580\u300d';
  X.acq('afk_dim_crystal', RG + '\u88e1\u6253\u5012\u602a\u7269\u5076\u723e\u6703\u7559\u4e0b\u3002\u7528\u5728\u5b88\u8b77\u8005\u4e4b\u6212\u3001\u5e2d\u7433\u907a\u9ab8\u6dec\u934a\u3001\u6b21\u5143\u907a\u7269\u3002');
  X.acq('afk_rift_shard', RG + '\u7684\u982d\u76ee\u4e00\u5b9a\u6703\u7559\u4e0b\u5e7e\u500b\uff0c\u4e00\u822c\u602a\u5076\u723e\u6389\u3002\u7121\u76e1\u7684\u88c2\u7e2b\u5165\u5834\u3001\u5b88\u8b77\u8005\u4e4b\u6212\u90fd\u8981\u7528\u3002');
  X.acq('afk_star_dust', RG + '\u88e1\u7684\u602a\u5076\u723e\u6389\u3002\u5728\u5e2d\u7433\u795e\u6bbf\u300c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300d\u52a0\u4e0a\u8840\u9f8d\u947d\u5408\u6210\u7570\u5316\u661f\u5875\u3002');
  X.acq('afk_split_dust', RG + '\u88e1\u7684\u602a\u5076\u723e\u6389\u3002\u5728\u5e2d\u7433\u795e\u6bbf\u300c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300d\u52a0\u4e0a\u8840\u9f8d\u947d\u5408\u6210\u805a\u5408\u7684\u8511\u8996\u5875\u57c3\u3002');
  X.acq('afk_star_core', RG + '\u88e1\u7684\u602a\u5f88\u5c11\u6389\uff1b\u7121\u76e1\u7684\u88c2\u7e2b\u8d8a\u5f80\u6df1\u8655\u8d8a\u5e38\u898b\u3002\u7121\u76e1\u7684\u88c2\u7e2b\u5165\u5834\u8981\u7528\u3002');
  X.acq('afk_mio_dim', RG + '\u88e1\u6975\u5c11\u898b\uff0c\u982d\u76ee\u6bd4\u4e00\u822c\u602a\u5bb9\u6613\uff0c\u968a\u4f0d\u4eba\u8d8a\u591a\u8d8a\u5bb9\u6613\u3002\u5bc6\u5967\u4e4b\u5361\u5347\u5230\u7b2c\u4e94\u3001\u516d\u968e\uff0c\u4ee5\u53ca\u89e3\u653e\u8d77\u6e90\u3001\u89e3\u653e\u5275\u4e16\u8981\u7528\u3002');
  X.acq('afk_dim_xcrystal', GATE + '\u7684\u526f\u672c\u982d\u76ee\u5076\u723e\u7559\u4e0b\uff0c\u968a\u4f0d\u4eba\u8d8a\u591a\u8d8a\u5bb9\u6613\u9047\u5230\u3002\u88fd\u4f5c\u8207\u5f37\u5316\u6b21\u5143\u907a\u7269\u3001\u89ba\u9192\u795e\u8a71\u6280\u80fd\u66f8\u90fd\u8981\u7528\u3002');
  X.acq('afk_alien_dust', '\u5e2d\u7433\u795e\u6bbf\u300c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300d\uff1a\u7834\u788e\u661f\u5149\u5875\u57c3\u52a0\u4e0a\u8840\u9f8d\u947d\u5408\u6210\u3002\u5f37\u5316\u6b21\u5143\u907a\u7269\u8207\u6b21\u5143\u652f\u914d\uff08\u7e2b\u5929\u2605\uff09\u8981\u7528\u3002');
  X.acq('afk_merge_dust', '\u5e2d\u7433\u795e\u6bbf\u300c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300d\uff1a\u5206\u88c2\u7684\u8511\u8996\u5875\u57c3\u52a0\u4e0a\u8840\u9f8d\u947d\u5408\u6210\u3002\u523b\u5e7b\u8056\u7d0b\u8981\u7528\u3002');
  X.acq('afk_dimlib_stone', '\u5e2d\u7433\u795e\u6bbf\u300c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300d\uff1a\u7528\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3\u63db\u3002\u5f37\u5316\u963f\u7d0d\u91d1\u7684\u865f\u89d2\u8981\u7528\u3002');
  X.acq('afk_time_mirror', '\u4f69\u7279\u62c9\u5f8c\u88d4\u6751\u300c\u6642\u5149\u7684\u5f15\u8def\u4eba\u300d\uff1a\u7528\u5012\u5f71\u4e4b\u93e1\u63db\u3002\u958b\u555f\u6642\u5149\u526f\u672c\u3001\u5f37\u5316\u6b21\u5143\u907a\u7269\u3001\u91cd\u62bd\u6b21\u5143\u907a\u7269\u7684\u5957\u88dd\u90fd\u8981\u7528\u3002');
  X.acq('afk_rd_sand', GATE + '\u7684\u300c\u54c8\u6c40\u7684\u6642\u7a7a\u30fb\u88c2\u7e2b\u300d\u300c\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\u30fb\u88c2\u7e2b\u300d\u300c\u56de\u5230\u904e\u53bb\u7684\u6642\u5149\u30fb\u88c2\u7e2b\u300d\uff0c\u4ee5\u53ca\u6642\u5149\u526f\u672c\u3002\u5e2d\u7433\u907a\u9ab8\u6dec\u934a\u3001\u4e4b\u9b42\u61b6\u8d77\u8981\u7528\u3002');
  X.acq('afk_rd_water', GATE + '\u7684\u300c\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\u30fb\u88c2\u7e2b\u300d\u300c\u56de\u5230\u904e\u53bb\u7684\u6642\u5149\u30fb\u88c2\u7e2b\u300d\u5076\u723e\u64bf\u5230\uff0c\u6642\u5149\u526f\u672c\u4e5f\u6709\u6a5f\u6703\u3002\u5e2d\u7433\u907a\u9ab8\u6dec\u934a\u3001\u4e4b\u9b42\u61b6\u8d77\u8981\u7528\u3002');
  X.acq('afk_rd_scale', GATE + '\u7684\u300c\u56db\u9f8d\u526f\u672c\u30fb\u88c2\u7e2b\u300d\uff1a\u6253\u5012\u9f8d\u6642\u53d6\u5f97\u3002');
  X.acq('afk_rd_feather', RG + '\u958b\u8457\u6642\uff0c\u50b2\u6162\u4e4b\u5854 91\uff5e100 \u6a13\u7684\u602a\u5076\u723e\u6389\uff1b\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\u4e5f\u6703\u7559\u4e0b\u300210 \u7247\u53ef\u4ee5\u53ec\u559a\u963f\u7d0d\u91d1\u3002');
  X.acq('afk_rd_echo', GATE + '\u7684\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\u7b2c 3\uff5e5 \u5f62\u614b\u7559\u4e0b\u300250 \u500b\u53ef\u4ee5\u9032\u6b21\u5143\u85dd\u80fd\u300c\u865f\u89d2\u300d\u7684\u526f\u672c\u3002');
  X.acq('afk_rd_pick', GATE + '\u7684\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\u7559\u4e0b\u3002\u5728\u5e2d\u7433\u795e\u6bbf\u300c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300d\u63db\u6210\u6b66\u5668\u3001\u9632\u5177\u6216\u98fe\u54c1\u7528\u7684\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3\u3002');
  X.acq('afk_rd_mirror', GATE + '\u7684\u300c\u5012\u5f71\u8ff4\u5eca\u300d\uff0c\u6642\u5149\u526f\u672c\u4e5f\u6709\u6a5f\u6703\u3002\u6b21\u5143\u6642\u7a7a\u9032\u5316\u8981\u7528\uff1b\u5728\u4f69\u7279\u62c9\u5f8c\u88d4\u6751\u300c\u6642\u5149\u7684\u5f15\u8def\u4eba\u300d\u63db\u6642\u5149\u4e4b\u93e1\u3002');
  X.acq('afk_rd_ember', GATE + '\u7684\u300c\u71c3\u71fc\u7926\u5751\u300d\uff1a\u947d\u6a5f\u6490\u5f97\u8d8a\u4e45\u6316\u5f97\u8d8a\u591a\u300250 \u500b\u53ef\u4ee5\u9032\u6b21\u5143\u85dd\u80fd\u300c\u71be\u71fc\u300d\u7684\u526f\u672c\u3002');
  X.acq('afk_rd_ink', GATE + '\u7684\u300c\u6f02\u6d41\u7684\u5893\u8239\u300d\uff1a\u6df1\u6df5\u7684\u5927\u738b\u70cf\u8cca\u7559\u4e0b\uff0c\u6642\u5149\u526f\u672c\u4e5f\u6709\u6a5f\u6703\u300250 \u500b\u53ef\u4ee5\u9032\u6b21\u5143\u85dd\u80fd\u300c\u58a8\u300d\u7684\u526f\u672c\u3002');
  X.acq('afk_rd_neptune', GATE + '\u7684\u300c\u6f02\u6d41\u7684\u5893\u8239\u300d\u6df1\u8655\u64bf\u5230\uff0c\u6642\u5149\u526f\u672c\u4e5f\u6709\u6a5f\u6703\u300250 \u500b\u53ef\u4ee5\u9032\u6b21\u5143\u85dd\u80fd\u300c\u6d77\u300d\u7684\u526f\u672c\u3002');
  X.acq('afk_rd_eclipse', GATE + '\u7684\u300c\u661f\u589c\u7684\u796d\u58c7\u300d\uff1a\u661f\u8755\u8005\u7559\u4e0b\u3002\u9ec3\u9053\u661f\u5361\u5347\u5230\u6b78\u4e00\u8981\u7528\u3002');
  X.acq('afk_rd_hmark', GATE + '\u7684\u300c\u54c8\u6c40\u7684\u6642\u7a7a\u30fb\u88c2\u7e2b\u300d\uff0c\u6642\u5149\u526f\u672c\u4e5f\u6709\u6a5f\u6703\u300250 \u500b\u53ef\u4ee5\u9032\u6b21\u5143\u85dd\u80fd\u300c\u54c8\u6c40\u300d\u7684\u526f\u672c\u3002');
  X.acq('afk_rd_thread', GATE + '\u7684\u300c\u5c01\u5370\u6230\u300d\u8207\u300c\u7121\u76e1\u7684\u88c2\u7e2b\u300d\u7559\u4e0b\u3002');
  X.acq('afk_rd_remnant', GATE + '\u7684\u300c\u5c01\u5370\u6230\u300d\u8207\u300c\u7121\u76e1\u7684\u88c2\u7e2b\u300d\u6df1\u8655\u7559\u4e0b\uff0c\u6642\u5149\u526f\u672c\u4e5f\u6709\u6a5f\u6703\u300250 \u500b\u53ef\u4ee5\u9032\u6b21\u5143\u85dd\u80fd\u300c\u6b98\u5149\u300d\u7684\u526f\u672c\u3002');
  X.acq('afk_anakin_horn', GATE + '\uff1a\u7b2c\u4e00\u6b21\u6253\u5012\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\u7b2c 5 \u5f62\u614b\u6642\u53d6\u5f97\uff08\u6bcf\u500b\u89d2\u8272\u4e00\u652f\uff09\u3002');
  [['afk_guard_rift_glim', '\u88c2\u7e2b\u788e\u5149'], ['afk_guard_rift_memory', '\u5e2d\u7433\u7684\u6c34\u4e4b\u8a18\u61b6'], ['afk_guard_rift_thread', '\u5929\u7a7a\u7684\u7e2b\u7dda'], ['afk_guard_rift_sand', '\u51dd\u7d50\u7684\u6642\u4e4b\u6c99'], ['afk_guard_rift_scale', '\u4fb5\u8755\u9f8d\u9c57']].forEach(function (x) {
    X.acq(x[0], '\u958b\u4e86\u5b88\u8b77\u8005\u4e4b\u6212\u7684\u6b04\u4f4d\u5f8c\uff0c\u5728\u6b21\u5143\u88c2\u7e2b\u62ff\u5230\u300c' + x[1] + '\u300d\u6642\uff0c\u6703\u540c\u6642\u62ff\u5230\u4e00\u6a23\u591a\u7684\u9019\u500b\u3002\u53ea\u7528\u5728\u5b88\u8b77\u8005\u4e4b\u6212\u3002');
  });
  X.acq('afk_dim_essence', '\u5e2d\u7433\u795e\u6bbf\u300c\u85dd\u80fd\u7684\u5b88\u9580\u4eba\u300d\uff1a\u7528\u5730\u7344\u7cbe\u83ef\u63db\u3002\u89e3\u653e\u3001\u5347\u661f\u6b21\u5143\u85dd\u80fd\u8981\u7528\u3002');
  X.acq('afk_dim_stardust', '\u5e2d\u7433\u795e\u6bbf\u300c\u85dd\u80fd\u7684\u5b88\u9580\u4eba\u300d\uff1a\u7528\u81f3\u6697\u661f\u5875\u63db\u3002\u89e3\u653e\u3001\u5347\u661f\u6b21\u5143\u85dd\u80fd\u8981\u7528\u3002');
  ['horn', 'light', 'ember', 'ink', 'sea', 'hardin'].forEach(function (k) { X.acq('afk_art_' + k, '\u5e2d\u7433\u795e\u6bbf\u300c\u85dd\u80fd\u7684\u5b88\u9580\u4eba\u300d\u7684\u85dd\u80fd\u526f\u672c\uff1a\u6253\u5012\u4f60\u81ea\u5df1\u7684\u5012\u5f71\u6642\u7559\u4e0b\u3002\u89e3\u653e\u3001\u5347\u661f\u5c0d\u61c9\u7684\u6b21\u5143\u85dd\u80fd\u8981\u7528\u3002'); });
  X.acq('afk_rune_dim', 'GD\u4e4b\u5b50\u7684\u671f\u5f85\u7684\u982d\u76ee\u5f88\u5c11\u7559\u4e0b\uff1b\u4f69\u7279\u62c9\u5f8c\u88d4\u6751\u300c\u6642\u5149\u7684\u5f15\u8def\u4eba\u300d\u7684\u6642\u5149\u526f\u672c\u5076\u723e\u64bf\u5230\u3002\u7b26\u6587\u5347\u661f\u8981\u7528\u3002');
  ['afk_rune_dim2', 'afk_rune_dim3'].forEach(function (id) { X.acq(id, '\u4f69\u7279\u62c9\u5f8c\u88d4\u6751\u300c\u6642\u5149\u7684\u5f15\u8def\u4eba\u300d\u7684\u6642\u5149\u526f\u672c\u5076\u723e\u64bf\u5230\u3002\u7b26\u6587\u5347\u661f\u8981\u7528\u3002'); });
  X.acq('afk_eye_four', '\u5a01\u9813\u6751\u300c\u7c73\u7c73\u300d\uff1a\u56db\u7a2e\u6b21\u5143\u9b54\u773c\u5408\u6210\uff08\u6bcf\u500b\u89d2\u8272\u4e00\u9846\uff09\u3002');
  
  (function () {
    var H1 = '\u5287\u60c5\u4efb\u52d9\u300c\u541e\u566c\u5929\u7a7a\u7684\u5149\u300d\u9032\u884c\u5230\u8a72\u7ae0\u6642\uff0c', H2 = '\u5287\u60c5\u4efb\u52d9\u300c\u4f0a\u5a03\u7684\u6c34\u300d\u9032\u884c\u5230\u8a72\u7ae0\u6642\uff0c', T = '\u6536\u9f4a\u70ba\u6b62\u3002';
    X.acq('afk_rq_ero', H1 + '\u6b21\u5143\u88c2\u7e2b\u958b\u8457\u3001\u5728\u91ce\u5916\u6253\u5012\u4e00\u822c\u602a\u5fc5\u5b9a\u53d6\u5f97\uff0c' + T);
    X.acq('afk_rq_stay', H1 + '\u6b21\u5143\u88c2\u7e2b\u958b\u8457\u3001\u5728\u6751\u838a\u4ee5\u5916\u9023\u7e8c\u6490\u904e 10 \u5206\u9418\u53d6\u5f97\uff08\u56de\u6751\u3001\u5012\u4e0b\u3001\u95dc\u6389\u88c2\u7e2b\u6703\u91cd\u7b97\uff09\u3002');
    X.acq('afk_rq_root', H1 + '\u6b21\u5143\u88c2\u7e2b\u958b\u8457\u3001\u5728\u7cbe\u9748\u5893\u7a74\u6253\u5012\u4e00\u822c\u602a\u5fc5\u5b9a\u53d6\u5f97\uff0c' + T);
    X.acq('afk_rq_heart', H1 + '\u6b21\u5143\u88c2\u7e2b\u958b\u8457\u3001\u6253\u5012\u6df1\u6df5\u4e4b\u4e3b\u5fc5\u5b9a\u53d6\u5f97\uff0c' + T);
    X.acq('afk_rq_seed', H1 + '\u6b21\u5143\u88c2\u7e2b\u958b\u8457\u3001\u5728\u65e5\u51fa\u4e4b\u570b\u7684\u6771\u4e4b\u5730\u3001\u897f\u4e4b\u5730\u3001\u5317\u4e4b\u5730\u3001\u57ce\u588e\u5404\u6253\u5012\u4e00\u96bb\u602a\u53d6\u5f97\u4e00\u9846\u3002');
    X.acq('afk_rq_charm', H1 + '\u6b21\u5143\u88c2\u7e2b\u958b\u8457\u3001\u5728\u65e5\u51fa\u4e4b\u570b\u7684\u6771\u4e4b\u5730\u3001\u897f\u4e4b\u5730\u3001\u5317\u4e4b\u5730\u3001\u57ce\u588e\u6253\u5012\u4e00\u822c\u602a\u5fc5\u5b9a\u53d6\u5f97\uff0c' + T);
    X.acq('afk_rq_plume', H1 + '\u6b21\u5143\u88c2\u7e2b\u958b\u8457\u3001\u5728\u50b2\u6162\u4e4b\u5854 91\uff5e100 \u6a13\u6253\u5012\u4e00\u822c\u602a\u5fc5\u5b9a\u53d6\u5f97\uff0c' + T);
    X.acq('afk_rq_oracle', H1 + '\u6bcf\u6253\u5012\u4e00\u6b21\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\uff08\u4efb\u4e00\u5f62\u614b\uff09\u53d6\u5f97\u4e00\u4efd\uff0c' + T);
    X.acq('afk_rq_assent', H1 + '\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\u6253\u5012\u5b89\u5854\u745e\u65af\u3001\u6cd5\u5229\u6602\u3001\u5df4\u62c9\u5361\u65af\u3001\u6797\u5fb7\u62dc\u723e\uff08\u5de2\u7a74\u6216\u56db\u9f8d\u526f\u672c\u30fb\u88c2\u7e2b\u90fd\u7b97\uff09\uff0c\u6bcf\u689d\u9f8d\u4e00\u7247\u3002');
    X.acq('afk_rq_log', H1 + '\u5728\u300c\u6f02\u6d41\u7684\u5893\u8239\u300d\u6253\u5012\u6df1\u6df5\u7684\u5927\u738b\u70cf\u8cca\u53d6\u5f97\u3002');
    X.acq('afk_rq_page', H1 + '\u5728\u300c\u661f\u589c\u7684\u796d\u58c7\u300d\u6253\u5012\u661f\u8755\u8005 \u827e\u65af\u5d14\u4e9e\u53d6\u5f97\u3002');
    X.acq('afk_rq_evaw', H2 + '\u6b21\u5143\u88c2\u7e2b\u958b\u8457\u3001\u5728\u4f0a\u5a03\u738b\u570b\u6253\u5012\u4e00\u822c\u602a\u5fc5\u5b9a\u53d6\u5f97\uff0c' + T);
    X.acq('afk_rq_refl', H2 + '\u5728\u300c\u5012\u5f71\u8ff4\u5eca\u300d\u6253\u5012\u6620\u7167\u8005 \u7c73\u83c8\u53d6\u5f97\u3002');
    X.acq('afk_rq_oath', H2 + '\u6b21\u5143\u88c2\u7e2b\u958b\u8457\u3001\u5728\u50b2\u6162\u4e4b\u5854\u9802\u6253\u5012\u571f\u3001\u6c34\u3001\u98a8\u3001\u706b\u7cbe\u9748\u738b\uff0c\u6bcf\u4f4d\u4e00\u4efd\u3002');
    X.acq('afk_rq_tear', H2 + '\u6b21\u5143\u88c2\u7e2b\u958b\u8457\u3001\u5728\u4f0a\u5a03\u738b\u570b\u6253\u5012\u4e00\u822c\u602a\u5fc5\u5b9a\u53d6\u5f97\uff0c' + T);
    X.acq('afk_rq_word', H2 + '\u6253\u5012\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\uff08\u4efb\u4e00\u5f62\u614b\uff09\u53d6\u5f97\u3002');
  })();
  X.acq('afk_gt_key', '\u9577\u8001\u6703\u8b70\u5ef3 NPC\u300c\u6b21\u5143\u88c2\u9699\u300d\uff1a\u6b21\u5143\u6642\u7a7a\u9470\u5319\u788e\u7247(\u4e0a)\uff0b(\u4e0b) \u7d44\u6210\u3002\u4ea4\u51fa\u9470\u5319\u9032\u5165\u7570\u754c\u796d\u58c7\uff08\u5e2d\u7433\u5922\u57df\u93e1\u9650\u5b9a\u3001\u6bcf\u500b\u89d2\u8272\u6bcf\u5929\u901a\u95dc\u4e00\u6b21\uff09\u3002');
  X.acq('afk_gt_orb', '\u5d29\u58de\u7684\u9577\u8001\u6703\u8b70\u5ef3\u300c\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af\u300d\uff1a\u8eab\u4e0a\u6c92\u6709\u5bf6\u73e0\u6642\u5fc5\u6389\u3002\u5e36\u5728\u8eab\u4e0a\uff1d\u5168\u968a\u514d\u75ab\u771f\u2027\u5409\u723e\u5854\u65af\u7684\u81f4\u6b7b\u5713\u5f62\u7d50\u754c\u3002');
  X.acq('wpn_gt_sword', '\u5409\u723e\u5854\u65af\u526f\u672c\u30fb\u7570\u754c\u796d\u58c7\uff1a\u6253\u5012\u7b2c\u4e09\u5c64\u300c\u771f\u2027\u5409\u723e\u5854\u65af\u300d\u901a\u95dc\u6642\u5f88\u5c11\u898b\u5730\u51fa\u73fe\uff08\u552f\u4e00\uff09\u3002');

  
  ['\u51a5\u7687\u4e39\u7279\u65af', '\u53cd\u738b\u80af\u6069(\u8b00\u53db)', '\u9b54\u5973\u8cfd\u5c3c\u65af(\u8b00\u53db)'].forEach(function (n) {
    X.drop(n, 'sherine_crystal', 100, '20\uff5e40 \u9846', true);
    X.drop(n, 'afk_asc_shard', 30, '1\uff5e3 \u500b', true);
  });

  
  X.acq('afk_dream_crystal', '\u5e2d\u7433\u5922\u57df\u93e1\uff1a\u4e00\u822c\u602a\u6389\u843d\u6a5f\u7387\u8ddf\u5e2d\u7433\u7d50\u6676\u4e00\u6a23\uff0c\u602a\u7269\u7b49\u7d1a\u8d8a\u9ad8\u3001\u968a\u4f0d\u8d8a\u591a\u4eba\u8d8a\u5bb9\u6613\u6389\uff1b\u982d\u76ee\u4e00\u5b9a\u6389 1 \u9846\u3002\u6697\u5922\u661f\u8ff4\u7684\u982d\u76ee\u6709\u6642\u6703\u7559\u4e0b\u4e09\u500b\u96a8\u6a5f\u7684\u6607\u83ef\u652f\u914d\u6750\u6599\uff0c\u4e5f\u53ef\u80fd\u662f\u9019\u500b\u3002');
  X.acq('afk_hell_essence', '\u5e2d\u7433\u5922\u57df\u93e1\uff1a\u982d\u76ee\u4e00\u5b9a\u6389 1 \u500b\u3002\u6697\u5922\u661f\u8ff4\u7684\u982d\u76ee\u6709\u6642\u6703\u7559\u4e0b\u4e09\u500b\u96a8\u6a5f\u7684\u6607\u83ef\u652f\u914d\u6750\u6599\uff0c\u4e5f\u53ef\u80fd\u662f\u9019\u500b\u3002');
  ['earth', 'water', 'wind', 'fire'].forEach(function (k) {
    X.acq('afk_contempt_' + k, function () {
      return '\u5e2d\u7433\u5922\u57df\u93e1\uff1aLv80 \u4ee5\u4e0a\u982d\u76ee\u5fc5\u6389\u4e00\u9846\uff08\u56db\u5c6c\u6027\u96a8\u6a5f\uff09\uff1b\u6ec5\u9b54\u8511\u8996\u6c34\u6676\u788e\u7247 100 \u500b\u5408\u6210 1 \u9846\u3002' + (k === 'earth' ? '\u300c' + antFinal() + '\u300d\uff08\u4efb\u4f55\u6a21\u5f0f\uff09\u5fc5\u6389\u3002' : '') + '\u6697\u5922\u661f\u8ff4\u982d\u76ee\u7684\u96a8\u6a5f\u6750\u6599\u4e5f\u53ef\u80fd\u62bd\u5230\u3002';
    });
  });
  X.acq('afk_contempt_shard', '\u5e2d\u7433\u5922\u57df\u93e1\u7684\u4e00\u822c\u602a\u5076\u723e\u6389\u3002100 \u500b\u5408\u6210 1 \u9846\u6ec5\u9b54\u8511\u8996\u6c34\u6676\u3002');
  X.acq('afk_abyss_key', '\u56db\u5927\u9f8d\u526f\u672c\u88e1\u7684\u602a\u5076\u723e\u6389\uff08\u5e2d\u7433\u5922\u57df\u93e1\u6bd4\u8f03\u5e38\u898b\uff0c\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c\u6975\u5c11\uff09\u3002\u6697\u5922\u661f\u8ff4\u982d\u76ee\u7684\u96a8\u6a5f\u6750\u6599\u4e5f\u53ef\u80fd\u662f\u9019\u500b\u3002');
  X.acq('numeric_pass_shard', '\u5e2d\u7433\u4e16\u754c\uff08\u4e00\u822c\u3001\u760b\u72c2\u3001\u5922\u57df\u93e1\uff09\u7684\u9996\u9818 2% \u6389\u843d\uff1b\u71c3\u67f3\u6751\u300c\u54c8\u746a\u5927\u5e2b\u300d\u7528 1,000 \u679a\u72e9\u7375\u786c\u5e63\u63db 1 \u500b\u3002');
  X.acq('numeric_pass_stone', '\u71c3\u67f3\u6751\u300c\u54c8\u746a\u5927\u5e2b\u300d\uff1a\u5fc5\u904e\u77f3\u788e\u7247 30 \u500b\uff0b\u8840\u9f8d\u947d 1,000 \u5408\u6210\u3002');
  X.acq('afk_dark_stardust', '\u71c3\u67f3\u6751\u300c\u54c8\u746a\u5927\u5e2b\u300d\uff1a\u5730\u7344\u7cbe\u83ef 20 \u500b\u5408\u6210\uff08\u6709\u6a5f\u6703\u5931\u6557\uff09\u3002\u6697\u5922\u661f\u8ff4\u982d\u76ee\u7684\u96a8\u6a5f\u6750\u6599\u4e5f\u53ef\u80fd\u662f\u9019\u500b\u3002');
  X.acq('afk_dream_dust', '\u6697\u5922\u661f\u8ff4\u7684\u982d\u76ee\u6709\u6642\u6703\u7559\u4e0b\u4e09\u500b\u96a8\u6a5f\u7684\u6607\u83ef\u652f\u914d\u6750\u6599\uff0c\u9019\u662f\u5176\u4e2d\u6700\u96e3\u62bd\u5230\u7684\u5e7e\u7a2e\u4e4b\u4e00\u3002');
  ['wpn', 'arm', 'acc'].forEach(function (k) {
    X.acq('afk_asc_stone_' + k, '\u5e2d\u7433\u5922\u57df\u93e1\uff1a\u767d\u91d1\u5361\u5168\u90e8\u6536\u96c6\u6eff\u4ee5\u5f8c\uff0c\u6253\u602a\u6975\u5c11\u898b\u5730\u6389\uff08\u4e09\u7a2e\u96a8\u6a5f\u4e00\u7a2e\uff09\uff1b\u4e5f\u53ef\u4ee5\u5728\u840a\u5229\u7684\u8f14\u4f50\u5b98\u7528 500 \u7a4d\u5206\u6307\u5b9a\u514c\u63db\u3002');
  });
  X.acq('afk_asc_shard', '\u5e2d\u7433\u5922\u57df\u93e1\uff1a\u767d\u91d1\u5361\u5168\u90e8\u6536\u96c6\u6eff\u4ee5\u5f8c\uff0c\u6253\u602a\u5f88\u5c11\u898b\u5730\u6389\uff1b\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\uff08\u5e2d\u7433\u5922\u57df\u93e1\uff09\u7684\u4e3b\u8b00\u4e09\u4eba\u5e38\u5e38\u7559\u4e0b 1\uff5e3 \u500b\uff1b\u771f\u2027\u5409\u723e\u5854\u65af\u901a\u95dc\u4e00\u5b9a\u7d66 2\uff5e5 \u500b\u3002');
  X.acq('afk_cancel_scroll', '\u71c3\u67f3\u6751\u300c\u54c8\u746a\u5927\u5e2b\u300d\u8ca9\u552e\uff08\u6bcf\u5f35 10 \u9846\u9f8d\u4e4b\u947d\u77f3\uff09\u3002\u5e36\u5728\u8eab\u4e0a\u6642\uff0c\u6697\u5922\u661f\u8ff4\u982d\u76ee\u5f35\u958b\u8056\u7d50\u754c\u6703\u81ea\u52d5\u7528\u6389 1 \u5f35\uff1b\u968a\u4f0d\u88e1\u6709\u4eba\u6703\u9b54\u6cd5\u76f8\u6d88\u8853\u6642\u5148\u8b93\u4ed6\u653e\uff0c3 \u79d2\u5f8c\u8056\u7d50\u754c\u9084\u5728\u624d\u7528\u5377\u8ef8\u3002');
  X.acq('sherine_crystal', '\u5e2d\u7433\u7684\u4e16\u754c\uff1a\u88ab\u5e2d\u7433\u5316\u7684\u602a\u6703\u6389\uff1b\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\u7684\u4e3b\u8b00\u4e09\u4eba\u4e00\u5b9a\u6389\uff08\u5e2d\u7433\u5922\u57df\u93e1 20\uff5e40\u3001\u760b\u72c2\u5e2d\u7433 10\uff5e20\u3001\u5e2d\u7433\u7684\u4e16\u754c 5\uff5e10\u3001\u4e00\u822c 2\uff5e5 \u9846\uff09\uff1b\u771f\u2027\u5409\u723e\u5854\u65af\u901a\u95dc\u4e00\u5b9a\u7d66 50\uff5e100 \u9846\u3002');

  
  ['afk_ts_contempt_earth', 'afk_ts_contempt_water', 'afk_ts_contempt_wind', 'afk_ts_contempt_fire', 'afk_ts_dark_stardust', 'afk_ts_dream_dust'].forEach(function (id) {
    X.acq(id, '\u6697\u5922\u661f\u8ff4\u30fb\u661f\u8ff4\u8a66\u7149\uff08\u6642\u7a7a\u88c2\u75d5\u5165\u53e3\uff09\uff1a\u6253\u5012\u982d\u76ee\u624d\u6703\u6389\uff0c\u5fc5\u6389\u516d\u7a2e\u6642\u7a7a\u6750\u6599\u5176\u4e2d\u4e00\u7a2e\uff08\u96a8\u6a5f\uff09\uff1b15 \u5206\u9418\u81ea\u7206\u6216\u4e2d\u9014\u96e2\u958b\u90fd\u62ff\u4e0d\u5230\u3002\u516d\u7a2e\u96c6\u9f4a\uff0bLv100 \u2192 \u53ef\u9032\u5165\u6642\u7a7a\u88c2\u75d5-\u51a5\u738b\u57df\u8f49\u751f\u3002');
  });
  X.acq('afk_card_pick', '\u56db\u5927\u9f8d\u526f\u672c\u7684\u6700\u7d42\u738b\u6975\u5c11\u898b\u5730\u6389\u3002\u4f7f\u7528\u5f8c\u53ef\u81ea\u9078\u4efb\u4e00\u96bb\u602a\u7684\u947d\u77f3\u5361\u3002');

  
  Object.keys(DB.items).forEach(function (id) {
    if (!/^afk_lost_/.test(id)) return;
    var base = id.replace(/^afk_lost_/, 'afk_'), bn = (DB.items[base] || {}).n || '\u5c0d\u61c9\u6750\u6599';
    X.acq(id, '\u5e2d\u7433\u5922\u57df\u93e1\uff1a\u4e00\u822c\u602a\u5076\u723e\u6389 1 \u500b\uff0c\u982d\u76ee\u4e00\u5b9a\u6389 5 \u500b\uff08\u6bcf\u500b\u96a8\u6a5f\u4e00\u7a2e\uff09\uff1b\u6700\u7d42\u982d\u76ee\u6c7a\u6230\u4e0d\u6389\u3002\u5728\u71c3\u67f3\u6751\u300c\u54c8\u746a\u5927\u5e2b\u300d\u7528 100 \u500b\uff0c\u52a0\u4e0a\u9f8d\u4e4b\u947d\u77f3 500\u3001\u5e2d\u7433\u7d50\u6676 1,000\uff0c\u63db 1 \u500b\u300c' + bn + '\u300d\u3002');
  });

  
  X.acq('afk_dmark_shard', '\u71c3\u67f3\u6751\u300c\u9f8d\u7d0b\u5e2b \u827e\u683c\u5c3c\u7d72\u300d\uff1a\u540c\u4e00\u689d\u9f8d\u7684\u5fc3\u3001\u722a\u3001\u773c\u3001\u7259\u3001\u8089\u3001\u9aa8\u3001\u8840\u3001\u9c57\u5404 1 \u500b\u63db 1 \u500b\uff08\u9f8d\u7684\u6750\u6599\u5728\u56db\u5927\u9f8d\u526f\u672c\u6389\u843d\uff09\u3002');
  X.acq('afk_dmark_stone', '\u71c3\u67f3\u6751\u300c\u9f8d\u7d0b\u5e2b \u827e\u683c\u5c3c\u7d72\u300d\uff1a\u9f8d\u5370\u788e\u7247 20 \u500b\u63db 1 \u9846\u3002');
  ['wpn', 'arm'].forEach(function (k) { [[1, 100, '\u4e00'], [2, 500, '\u4e8c'], [3, 800, '\u4e09']].forEach(function (t) { X.acq('afk_bless_' + k + '_' + t[0], '\u71c3\u67f3\u6751\u300c\u9f8d\u7d0b\u5e2b \u827e\u683c\u5c3c\u7d72\u300d\uff1a' + t[1] + ' \u5f35\u300c\u795d\u798f\u7684 \u5c0d' + (k === 'wpn' ? '\u6b66\u5668' : '\u76d4\u7532') + '\u65bd\u6cd5\u7684\u5377\u8ef8\u300d\u63db 1 \u5f35\uff08' + t[2] + '\u968e\uff09\u3002'); }); });
  X.acq('afk_dres_shard', '\u5e2d\u7433\u5922\u57df\u93e1\uff1a\u4e00\u822c\u602a\u5f88\u5c11\u6389\uff0c\u982d\u76ee\u4e00\u5b9a\u6389 1 \u500b\u3002100 \u500b\u53ef\u4ee5\u5728\u71c3\u67f3\u6751\u300c\u9f8d\u7d0b\u5e2b \u827e\u683c\u5c3c\u7d72\u300d\u8ce6\u4e88\u300c\u95c7\u9f8d\u7684\u62b5\u6297\u8005\u300d\u3002');

  
  X.acq('afk_lament_dust', '\u6642\u7a7a\u88c2\u75d5\uff08\u5e2d\u7433\u6a21\u5f0f\uff09\uff1a\u4e00\u822c\u602a\u5076\u723e\u6389\uff0c\u982d\u76ee\u5e38\u5e38\u6389\uff08\u7b49\u7d1a\u8d8a\u9ad8\u8d8a\u5e38\u898b\uff09\uff0c\u6490\u5230\u7b2c 60 \u5206\u9418\u4ee5\u5f8c\u982d\u76ee\u4e00\u5b9a\u6389\u3002');
  X.acq('afk_lament_shard', '\u6642\u7a7a\u88c2\u75d5\uff08\u760b\u72c2\u5e2d\u7433\u6a21\u5f0f\uff09\uff1a\u4e00\u822c\u602a\u5076\u723e\u6389\uff0c\u982d\u76ee\u5e38\u5e38\u6389\uff08\u7b49\u7d1a\u8d8a\u9ad8\u8d8a\u5e38\u898b\uff09\uff0c\u6490\u5230\u7b2c 60 \u5206\u9418\u4ee5\u5f8c\u982d\u76ee\u4e00\u5b9a\u6389\u3002');
  X.acq('afk_lament_stone', '\u6642\u7a7a\u88c2\u75d5\uff08\u5922\u57df\u93e1\u5e2d\u7433\u6a21\u5f0f\uff09\uff1a\u4e00\u822c\u602a\u5076\u723e\u6389\uff0c\u982d\u76ee\u5e38\u5e38\u6389\uff08\u7b49\u7d1a\u8d8a\u9ad8\u8d8a\u5e38\u898b\uff09\uff0c\u6490\u5230\u7b2c 60 \u5206\u9418\u4ee5\u5f8c\u982d\u76ee\u4e00\u5b9a\u6389\u3002');
  X.acq('afk_lament_crystal', '\u71c3\u67f3\u6751\u300c\u7b26\u6587\u5e2b \u4f50\u723e\u9813\u300d\uff1a\u54c0\u77f3\u5875\u57c3 150 \u500b\u63db 1 \u500b\u3002');
  X.acq('afk_lament_essence', '\u71c3\u67f3\u6751\u300c\u7b26\u6587\u5e2b \u4f50\u723e\u9813\u300d\uff1a\u54c0\u77f3\u788e\u7247 150 \u500b\u63db 1 \u500b\u3002');
  X.acq('afk_lament_gem', '\u71c3\u67f3\u6751\u300c\u7b26\u6587\u5e2b \u4f50\u723e\u9813\u300d\uff1a\u54c0\u77f3 150 \u500b\u63db 1 \u500b\u3002');
  X.acq('afk_miasma_stone', '\u6642\u7a7a\u88c2\u75d5\uff08\u5e2d\u7433\u3001\u760b\u72c2\u5e2d\u7433\u3001\u5922\u57df\u93e1\u5e2d\u7433\u6a21\u5f0f\uff09\u6490\u6eff 60 \u5206\u9418\u5b8c\u5168\u901a\u95dc\uff1a100 \u500b\u3002');
  X.acq('afk_bone_stone', '\u6642\u7a7a\u88c2\u75d5\uff08\u760b\u72c2\u5e2d\u7433\u3001\u5922\u57df\u93e1\u5e2d\u7433\u6a21\u5f0f\uff09\u6490\u6eff 60 \u5206\u9418\u5b8c\u5168\u901a\u95dc\uff1a50 \u500b\u3002');
  X.acq('afk_void_stone', '\u6642\u7a7a\u88c2\u75d5\uff08\u5922\u57df\u93e1\u5e2d\u7433\u6a21\u5f0f\uff09\u6490\u6eff 60 \u5206\u9418\u5b8c\u5168\u901a\u95dc\uff1a10 \u500b\uff1b\u5922\u57df\u93e1\u6490\u904e 55 \u5206\u9418\u7684\u7d50\u7b97\u4e5f\u53ef\u80fd\u7d66\u3002');
  X.acq('afk_fate_unlock', '\u71c3\u67f3\u6751\u300c\u7b26\u6587\u5e2b \u4f50\u723e\u9813\u300d\uff1a\u7634\u6c23\u9b54\u77f3 1,000\u3001\u9ab8\u9aa8\u9b54\u77f3 500\u3001\u7834\u7a7a\u77f3 100 \u63db 1 \u500b\u3002');
  X.acq('afk_runebox_1', '\u6642\u7a7a\u88c2\u75d5\uff08\u5e2d\u7433\u6a21\u5f0f\uff09\u7684\u7d50\u7b97\u734e\u52f5\uff1b\u982d\u76ee\u4e5f\u6975\u5c11\u898b\u5730\u6389\u3002');
  X.acq('afk_runebox_2', '\u6642\u7a7a\u88c2\u75d5\u7684\u7d50\u7b97\u734e\u52f5\uff08\u760b\u72c2\u5e2d\u7433\u6490 9\uff5e55 \u5206\u3001\u5922\u57df\u93e1\u6490 9\uff5e35 \u5206\uff09\uff1b\u760b\u72c2\u5e2d\u7433\u6a21\u5f0f\u7684\u982d\u76ee\u4e5f\u6975\u5c11\u898b\u5730\u6389\u3002');
  X.acq('afk_runebox_3', '\u6642\u7a7a\u88c2\u75d5\u7684\u7d50\u7b97\u734e\u52f5\uff08\u760b\u72c2\u5e2d\u7433\u6490 55 \u5206\u4ee5\u4e0a\u6216\u5b8c\u5168\u901a\u95dc\u3001\u5922\u57df\u93e1\u6490 35\uff5e55 \u5206\uff09\uff1b\u5922\u57df\u93e1\u6a21\u5f0f\u7684\u982d\u76ee\u4e5f\u6975\u5c11\u898b\u5730\u6389\u3002');
  ((window.__afkRuneData || {}).list || []).forEach(function (r) { X.acq(r.id, '\u6253\u958b\u300c\u5931\u53bb\u5149\u8292\u7684\u7b26\u6587\u77f3\uff08' + window.__afkRuneData.STAGE_N[r.stage] + '\uff09\u300d\u96a8\u6a5f\u53d6\u5f97\u3002'); });

  
  X.acq('afk_reverie_incense', '\u5e2d\u7433\u5922\u57df\u93e1\u7684\u56db\u9f8d\u5de2\u7a74\uff1a\u5404\u5340\u982d\u76ee\u4e00\u5b9a\u6389 2 \u500b\u3001\u6700\u7d42\u9f8d\u4e00\u5b9a\u6389 5 \u500b\uff0c\u4e00\u822c\u602a\u5076\u723e\u6389 1 \u500b\u3002');
  X.acq('afk_reverie_crystal', '\u9280\u9a0e\u58eb\u6751\u300c\u827e\u5f7c\u8fea\u723e\u300d\uff1a\u56de\u5922\u9999\u5875 20 \u500b\u63db 1 \u500b\u3002\u7528\u4f86\u91cd\u6d17\u907a\u7269\u7684\u7b2c\u4e8c\u8a5e\u7db4\uff08\u53e6\u9700\u4e00\u4ef6 +10 \u907a\u7269\uff09\u3002');

  
  Object.keys(DB.items).forEach(function (id) {
    var d = DB.items[id]; if (!d || !/^afk_(set_vg_|acc_)/.test(id)) return;
    if (!/^afk_acc_(love|miracle|hope|luck|passion|truth|w11|b11|r11|tr|11)_/.test(id) && !/^afk_set_vg_/.test(id)) return;
    X.acq(id, '\u6d3b\u52d5\u54c1\uff1a\u6253\u5012\u4efb\u4f55\u982d\u76ee\u6642\u6975\u5c11\u898b\u5730\u6389\u4e00\u4ef6\u6d3b\u52d5\u98fe\u54c1\uff08\u71df\u990a\u6eff\u5206\u3001\u6148\u611b\u3001\u5947\u8e5f\u3001\u5e0c\u671b\u3001\u5e78\u904b\u3001\u71b1\u60c5\u3001\u771f\u5be6\u300111 \u9031\u5e74\u3001\u4fee\u7df4\u8005\u96a8\u6a5f\u4e00\u4ef6\uff09\u3002\u653b\u57ce\u7684\u6575\u4eba\u3001\u6697\u5922\u661f\u8ff4\u4e0d\u6703\u6389\u3002');
  });

  
  Object.keys(DB.items).forEach(function (id) {
    if (DB.items[id].n !== '\u751f\u547d\u4e4b\u8449') return;
    X.acq(id, '\u6240\u6709\u982d\u76ee\u3001\u540d\u5b57\u88e1\u6709\u300c\u9996\u9818\u300d\u7684\u602a\u5076\u723e\u6389\uff08\u7d44\u968a\u6216\u63db\u4e16\u754c\u90fd\u4e00\u6a23\uff0c\u4e0d\u6703\u8b8a\u591a\uff1b\u653b\u57ce\u5b88\u8ecd\u8207\u661f\u8ff4\u8a66\u7149\u4e0d\u6389\uff09\u3002\u5de5\u5320\u85a9\u514b\u5fa9\u539f\u5931\u53bb\u6c23\u606f\u7684\u53e4\u7269\u6642\u4f7f\u7528\u3002');
  });

  
  (function () {
    var mn = function (id) { try { return (W.AFK_EXTRA && W.AFK_EXTRA.mapName) ? W.AFK_EXTRA.mapName(id) : id; } catch (e) { return id; } };
    var HEAD = '\u5287\u60c5\u4efb\u52d9\u300c\u6c34\u9762\u4e0b\u7684\u8b49\u8a5e\u300d\u9032\u884c\u5230\u8a72\u7ae0\u6642\uff0c\u5728\u5e2d\u7433\u5922\u57df\u93e1\u4e16\u754c', TAIL = '\u5fc5\u5b9a\u53d6\u5f97\uff0c\u6536\u9f4a\u70ba\u6b62\u3002';
    var byMap = function (id, map, who) { X.acq(id, function () { return HEAD + '\u7684' + mn(map) + '\u6253\u5012' + who + TAIL; }); };
    var byMobs = function (id, mobs, note) { mobs.forEach(function (m) { X.drop(m, id, 100, '\u4efb\u52d9\u9032\u884c\u4e2d', true); }); X.acq(id, HEAD + '\u6253\u5012' + mobs.join('\u3001') + TAIL + (note || '')); };
    byMap('afk_dq_drop', 'eva_kingdom', '\u4efb\u4e00\u602a\u7269');
    byMap('afk_dq_grace', 'pride_91_100', '\u4e00\u822c\u602a');
    byMap('afk_dq_stair', 'pride_91_100', '\u4e00\u822c\u602a');
    byMap('afk_dq_plan', 'zone_41', '\u4efb\u4e00\u602a\u7269');
    byMap('afk_dq_dew', 'tikal_deep', '\u4efb\u4e00\u602a\u7269');
    byMobs('afk_dq_ledger', ['\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e', '\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e(\u652f\u914d)']);
    byMobs('afk_dq_note', ['\u54c8\u6c40\u4e4b\u5f71']);
    byMobs('afk_dq_book', ['\u63d0\u5361\u723e\u6770\u5f17\u96f7\u5eab(\u96c4)', '\u63d0\u5361\u723e\u6770\u5f17\u96f7\u5eab(\u96cc)'], '\u96c4\u3001\u96cc\u5404\u7b97 2 \u672c\u3002');
    byMobs('afk_dq_echo', ['\u771f\u2027\u5409\u723e\u5854\u65af']);
    byMobs('afk_dq_sutra', ['\u9577\u8001\uff0e\u742a\u5a1c', '\u9577\u8001\uff0e\u5b89\u8fea\u65af', '\u9577\u8001\uff0e\u5df4\u5854\u65af', '\u9577\u8001\uff0e\u5df4\u6d1b\u65af', '\u9577\u8001\uff0e\u5df4\u9678\u5fb7', '\u9577\u8001\uff0e\u62c9\u66fc\u65af', '\u9577\u8001\uff0e\u6cf0\u746a\u65af', '\u9577\u8001\uff0e\u827e\u8fea\u723e'], '\u6bcf\u4f4d\u9577\u8001\u53ea\u7b97\u4e00\u6b21\u3002');
    X.acq('afk_dq_scar', HEAD + '\u6253\u5012\u56db\u9f8d\uff08\u5b89\u5854\u745e\u65af\u3001\u6cd5\u5229\u6602\u3001\u5df4\u62c9\u5361\u65af\u3001\u6797\u5fb7\u62dc\u723e\uff09' + TAIL + '\u6bcf\u689d\u9f8d\u53ea\u7b97\u4e00\u6b21\u3002');
    X.acq('afk_dq_eye', HEAD + '\u6253\u5012\u6697\u5922\u661f\u8ff4\u7684\u5922\u5883\u8005\u6295\u5f71' + TAIL);
    X.acq('afk_dq_wedge', '\u5287\u60c5\u4efb\u52d9\u300c\u6c34\u9762\u4e0b\u7684\u8b49\u8a5e\u300d\u9032\u884c\u5230\u8a72\u7ae0\u6642\uff0c\u5728\u5e2d\u7433\u5922\u57df\u93e1\u7684\u6642\u7a7a\u88c2\u75d5\u6490\u904e 30 \u5206\u9418\uff0c\u7d50\u7b97\u6642\u53d6\u5f97\u3002');
    X.acq('afk_dq_lens', '\u5287\u60c5\u4efb\u52d9\u300c\u6c34\u9762\u4e0b\u7684\u8b49\u8a5e\u300d\u6700\u5f8c\u4e00\u7ae0\u300c\u76e3\u8996\u4e4b\u773c\u300d\u7b2c\u4e00\u6b21\u5b8c\u6210\u7684\u734e\u52f5\uff08\u4e0d\u6703\u6d88\u8017\uff09\u3002');
  })();
  
  X.acq('afk_kurt_order', '\u4e16\u754c\u4e8b\u4ef6\u300c\u514b\u7279\u7684\u8ffd\u6bba\u4ee4\u300d\uff1a\u6253\u5012\u524d\u4f86\u8ffd\u6bba\u738b\u65cf\u7684\u514b\u7279\u5fc5\u5b9a\u53d6\u5f97 1 \u5f35\u3002');

  
  var fillByPrefix = function () {
    var see = function (tab) { return '\u53d6\u5f97\u65b9\u5f0f\u8207\u7528\u9014\u898b\u5c0f\u767e\u79d1\u300c' + tab + '\u300d\u5206\u9801\u3002'; };
    var RULES = [
      [/^afk_qw40_/, '\u8aaa\u8a71\u4e4b\u5cf6\u300c\u65b0\u624b\u6307\u5c0e\u54e1 \u8389\u5a1c\u300d\u7684\u65b0\u624b\u4efb\u52d9\u734e\u52f5\uff1a\u63a5\u4e0b\u5f8c\u6253\u5012 30 \u96bb\u602a\u7269\u4ea4\u56de\uff08Lv50 \u4ee5\u4e0b\u624d\u80fd\u63a5\uff0c\u6bcf\u500b\u89d2\u8272\u4e00\u628a\uff0c\u53ef\u4ee5\u7528\u5230 Lv40\uff09\u3002'],
      [/^afk_qw60_/, '\u8aaa\u8a71\u4e4b\u5cf6\u300c\u65b0\u624b\u6307\u5c0e\u54e1 \u8389\u5a1c\u300d\uff1a\u5b8c\u6210 30 \u7d1a\u8077\u696d\u8a66\u7149\u5f8c\u9818\u53d6\uff0c\u6216\u7528 5 \u679a\u72e9\u7375\u5fbd\u7ae0\u4ea4\u63db\uff08\u6bcf\u500b\u89d2\u8272\u4e00\u628a\uff0c\u53ef\u4ee5\u7528\u5230 Lv60\uff09\u3002'],
      [/^afk_arw(bag)?_/, '\u6b50\u745e\u6751\u838a\u7684\u7bad\u77e2\u5de5\u5320\u300c\u9580\u8607\u300d\u88fd\u4f5c\u3002'],
      [/^afk_(soul|dull|brace|abyss|will|yin)_/, see('\u9748\u9b42\u77f3')],
      [/^afk_rune_/, see('\u7b26\u6587\u7cfb\u7d71')],
      [/^afk_(sigil|mio)_/, see('\u5bc6\u5967\u8207\u8056\u7d0b')],
      [/^afk_(zd|rd|dim|cloth)_/, see('\u6b21\u5143\u88c2\u7e2b')],
      [/^afk_blood_dia$/, '\u6f58\u6735\u62c9\u9ed1\u5e02\u7528\u9f8d\u4e4b\u947d\u77f3\u514c\u63db\u3002\u7528\u9014\u898b\u5c0f\u767e\u79d1\u300c\u6b21\u5143\u88c2\u7e2b\u300d\u5206\u9801\u3002'],
      [/^afk_guard_/, see('\u5b88\u8b77\u8005\u4e4b\u6212')],
      [/^afk_rift_/, see('\u6642\u7a7a\u88c2\u75d5')],
      [/^afk_(rb|we)_/, see('\u4e16\u754c\u4e8b\u4ef6\u8207\u5730\u5340\u9738\u4e3b')],
      [/^afk_kurt_helm$/, see('\u4e16\u754c\u4e8b\u4ef6\u8207\u5730\u5340\u9738\u4e3b')],
      [/^afk_engrave_/, see('\u661f\u9014\u9060\u5f81')],
      [/^afk_hunter_/, see('\u5192\u96aa\u8005')],
      [/^afk_set_/, see('\u5957\u88dd')],
      [/^afk_(hp|hd)_/, see('\u5287\u60c5\u4efb\u52d9')]
    ];
    try {
      Object.keys(DB.items).forEach(function (id) {
        if (id.charCodeAt(0) !== 97 || id.indexOf('afk_') !== 0 || id.indexOf('~') >= 0 || X.acquire[id]) return;
        for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(id)) { X.acquire[id] = RULES[i][1]; break; }
      });
      X.rev++;
    } catch (e) {}
  };
  if (document.readyState === 'complete') setTimeout(fillByPrefix, 0); else W.addEventListener('load', function () { setTimeout(fillByPrefix, 0); });

  
  X.sellLike(Object.keys(DB.items).filter(function (id) { return /^potion_(heal_anc|anc_pack)/.test(id); }), 'potion_ult');
})();

}catch(e){try{console.error("[pack] afk-dex-extra.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) {
    T.register({ id: 'clickaway', name: '\u9ede\u7a97\u5916\u95dc\u9589\u7269\u54c1\u8cc7\u8a0a', desc: '\u7269\u54c1\u8cc7\u8a0a\uff0f\u6bd4\u8f03\u7a97\u958b\u8457\u6642\uff0c\u9ede\u7a97\u5916\u4efb\u4f55\u5730\u65b9\u5c31\u95dc\u6389', group: '\u904a\u6232\u4ecb\u9762' });
    T.register({ id: 'staticglow', name: '\u7279\u6b8a\u7269\u54c1\u56fa\u5b9a\u6de1\u5149', desc: '\u907a\u7269\u3001\u50b3\u8aaa\u3001\u795d\u798f\u3001\u9060\u53e4\u3001\u5c6c\u6027\u7b49\u5716\u793a\u80cc\u5f8c\u591a\u4e00\u5c64\u975c\u614b\u6de1\u5149\uff08\u95dc\u5149\u6688\u6642\u4e5f\u770b\u5f97\u51fa\u4f86\uff09', group: '\u904a\u6232\u4ecb\u9762' });
  }
  var on = function (id) { return !T || T.enabled(id); };

  
  
  var KEEP = '#item-modal, [role="dialog"], [aria-modal="true"], [id$="-modal"], [id$="-overlay"], .afk-ui-confirm, .afk-ca-overlay, #rp-modal, #afk-hb-modal';
  var visible = function (el) { return !!(el && !el.classList.contains('hidden') && el.getClientRects().length); };   
  document.addEventListener('pointerdown', function (e) {
    if (!on('clickaway')) return;
    var m = document.getElementById('item-modal'); if (!visible(m)) return;
    var t = e.target; if (!t || !t.closest) return;
    if (t.closest(KEEP)) return;
    if (e.button !== undefined && e.button !== 0) return;   
    try { if (typeof W.closeModal === 'function') W.closeModal(); else m.classList.add('hidden'); } catch (err) {}
  }, true);

  
  var g = function (c, a) { return 'radial-gradient(circle at 50% 55%,rgba(' + c + ',' + a + ') 0%,rgba(' + c + ',' + (a * 0.4).toFixed(2) + ') 42%,transparent 72%)'; };
  var RULES = [
    ['relic-glow', g('76,201,240', 0.42)],
    ['legend-glow', g('245,180,60', 0.42)],
    ['mana-glow', g('96,165,250', 0.42)],
    ['bless-glow', g('250,215,90', 0.34)],
    ['bless-glow-strong', g('250,215,90', 0.46)],
    ['curse-glow', g('220,60,60', 0.38)],
    ['ancient-glow', g('170,110,240', 0.34)],
    ['ancient-glow-strong', g('170,110,240', 0.46)],
    ['anc-bless-glow', g('170,110,240', 0.34) + ',' + g('250,215,90', 0.22)],
    ['tri-glow', 'radial-gradient(circle at 35% 45%,rgba(250,215,90,.32),transparent 55%),radial-gradient(circle at 65% 45%,rgba(170,110,240,.32),transparent 55%),radial-gradient(circle at 50% 70%,rgba(76,201,240,.28),transparent 60%)'],
    ['sherine-glow-icon', g('110,231,140', 0.38)]
  ];
  var css = RULES.map(function (r) { return 'body.afk-static-glow img.' + r[0] + '{background-image:' + r[1] + ';border-radius:4px}'; });
  [['fr', '239,90,60'], ['wa', '70,150,240'], ['wi', '90,210,140'], ['ea', '214,160,80']].forEach(function (x) {
    for (var t = 1; t <= 5; t++) css.push('body.afk-static-glow img.attr-glow-' + x[0] + t + '{background-image:' + g(x[1], (0.18 + t * 0.05).toFixed(2)) + ';border-radius:4px}');
  });
  var st = document.createElement('style'); st.id = 'afk-itemui-css'; st.textContent = css.join('\n');
  var root = document.head || document.documentElement; if (root && root.appendChild) root.appendChild(st);
  var sync = function () { try { if (document.body) document.body.classList.toggle('afk-static-glow', on('staticglow')); } catch (e) {} };
  if (document.body) sync(); else if (document.addEventListener) document.addEventListener('DOMContentLoaded', sync);
  if (T && typeof T.set === 'function') { var oSet = T.set; T.set = function () { var r = oSet.apply(this, arguments); sync(); return r; }; }
  W.AFK_ITEMUI = { sync: sync };
})();

}catch(e){try{console.error("[pack] afk-itemui.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T) T.register({
    id: 'killlog', name: '\u64ca\u6bba\u6389\u843d\u5408\u4f75\u6210\u4e00\u884c', group: '\u904a\u6232\u4ecb\u9762', def: true,
    desc: '\u540c\u4e00\u96bb\u602a\u6389\u7684\u6771\u897f\u5728\u7cfb\u7d71\u65e5\u8a8c\u5408\u4f75\u6210\u4e00\u884c\u300c\u64ca\u6557 \u602a\u540d\uff1a\u7269\u54c1A ×2\u3001\u7269\u54c1B\u300d\uff0c\u4e0d\u518d\u4e00\u4ef6\u4e00\u884c\u6d17\u7248\uff1b\u53ea\u6539\u986f\u793a\u3002'
  });
  if (T && !T.enabled('killlog')) return;
  if (typeof window.killMob !== 'function' || typeof window.logSys !== 'function' || typeof window.logCombat !== 'function') {
    try { console.warn('[AFK-killlog] \u627e\u4e0d\u5230\u6838\u5fc3\u51fd\u5f0f\uff0c\u672a\u555f\u7528'); } catch (e) {}
    return;
  }
  if (window.killMob.__afkKillLog) return;   

  var on = function () { return !T || T.enabled('killlog'); };
  var inFF = function () { return typeof state !== 'undefined' && state && state.ff; };

  
  
  var DROP_RE = /^<span class="sys-item-gain"><span class="([^"]*)">([^<]*)<\/span> \u7d66\u4f60 ([\s\S]*) \u3002<\/span>$/;
  
  var MARK = '<span class="text-slate-400" title="\u5361\u9813\u6216\u80cc\u666f\u88dc\u8dd1\u671f\u9593\u767c\u751f">\u23e9</span> ';
  var RANK = { relic: 2, legend: 1 };

  var parse = function (msg) {
    if (typeof msg !== 'string') return null;
    var m = DROP_RE.exec(msg);
    return m ? { cls: m[1], n: m[2], item: m[3] } : null;
  };

  
  var bossByName = null;
  var isBoss = function (n) {
    try { if (typeof _lootMobInfo !== 'undefined' && _lootMobInfo && _lootMobInfo.n === n) return !!_lootMobInfo.boss || /\u9996\u9818/.test(n); } catch (e) {}
    if (!bossByName) { bossByName = {}; try { for (var k in DB.mobs) { var m = DB.mobs[k]; if (m && m.n && m.boss) bossByName[m.n] = 1; } } catch (e) {} }
    return !!bossByName[n] || /\u9996\u9818/.test(n);
  };

  
  var newBox = function () { return { groups: [], byKey: {} }; };
  var addTo = function (box, d, rare) {
    var key = d.cls + '|' + d.n;
    var g = box.byKey[key];
    if (!g) { g = box.byKey[key] = { cls: d.cls, n: d.n, boss: isBoss(d.n), items: [], byItem: {}, rare: '' }; box.groups.push(g); }
    var it = g.byItem[d.item];
    if (!it) { it = g.byItem[d.item] = { html: d.item, k: 0 }; g.items.push(it); }
    it.k++;
    if ((RANK[rare] || 0) > (RANK[g.rare] || 0)) g.rare = rare;
  };
  try { if (!document.getElementById('afk-killlog-css')) { var kcss = document.createElement('style'); kcss.id = 'afk-killlog-css'; kcss.textContent = '.sys-item-gain .afk-kl-mob{color:#7dd3fc!important;font-weight:700}.sys-item-gain .afk-kl-boss{color:#fbbf24!important}.sys-item-gain .afk-kl-kill{color:#f87171!important;font-weight:700}'; (document.head || document.documentElement).appendChild(kcss); } } catch (e) {}
  var emit = function (box, prefix) {
    var out = 0;
    for (var i = 0; i < box.groups.length; i++) {
      var g = box.groups[i];
      if (!g.items.length) continue;
      var list = g.items.map(function (it) { return it.html + (it.k > 1 ? ' ×' + it.k : ''); }).join('\u3001');
      
      var html = (prefix || '') + '<span class="sys-item-gain"><span class="afk-kl-kill" style="color:#f87171!important;font-weight:700">\u64ca\u6557</span> <span class="afk-kl-mob' + (g.boss ? ' afk-kl-boss' : '') + '" style="color:' + (g.boss ? '#fbbf24' : '#7dd3fc') + '!important;font-weight:700">' + g.n + '</span>\uff1a' + list + '</span>';
      try { if (g.rare) window.logSys(html, g.rare); else window.logSys(html); out++; } catch (e) {}
    }
    return out;
  };

  var stack = [];          
  var replayBox = null;    
  var inFinish = 0;        
  var st = { kills: 0, merged: 0, lines: 0, replayMerged: 0 };

  var flushReplay = function () {
    if (!replayBox) return;
    var b = replayBox; replayBox = null;
    st.replayMerged += emit(b, MARK);
  };

  
  var oSys = window.logSys;
  var wSys = function (msg, rare) {
    if (!inFF()) {
      if (stack.length) {
        var d = parse(msg);
        if (d) { addTo(stack[stack.length - 1], d, rare); st.lines++; return; }
      } else if (inFinish) {
        if (typeof msg === 'string' && msg.indexOf(MARK) === 0) {
          var d2 = parse(msg.slice(MARK.length));
          if (d2) {
            
            if (replayBox && !replayBox.byKey[d2.cls + '|' + d2.n]) flushReplay();
            if (!replayBox) replayBox = newBox();
            addTo(replayBox, d2, rare);
            return;
          }
          
        } else {
          flushReplay();   
        }
      }
    }
    return oSys.apply(this, arguments);
  };
  wSys.__afkKillLog = true;
  window.logSys = wSys;

  
  var oCom = window.logCombat;
  var wCom = function () {
    if (inFinish && replayBox && !inFF()) flushReplay();
    return oCom.apply(this, arguments);
  };
  wCom.__afkKillLog = true;
  window.logCombat = wCom;

  
  var oKill = window.killMob;
  var wKill = function (idx) {
    if (inFF() || !on()) return oKill.apply(this, arguments);
    var box = newBox();
    stack.push(box);
    try { return oKill.apply(this, arguments); }
    finally {
      var i = stack.lastIndexOf(box);
      if (i >= 0) stack.splice(i, 1);
      st.kills++;
      st.merged += emit(box, '');
    }
  };
  wKill.__afkKillLog = true;
  window.killMob = wKill;

  
  if (typeof window._ffFinishCatchup === 'function') {
    var oFinish = window._ffFinishCatchup;
    window._ffFinishCatchup = function () {
      if (!on()) return oFinish.apply(this, arguments);
      inFinish++;
      try { return oFinish.apply(this, arguments); }
      finally { inFinish--; if (!inFinish) flushReplay(); }
    };
  }

  window.__afkKillLog = { stats: function () { return Object.assign({ open: stack.length }, st); }, isBoss: isBoss };
  console.log('[AFK-killlog] \u5df2\u555f\u7528\uff1a\u540c\u4e00\u96bb\u602a\u7684\u6389\u843d\u5408\u4f75\u6210\u4e00\u884c');
})();

}catch(e){try{console.error("[pack] afk-killlog.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'sherinedream', name: '\u5922\u57df\u5e2d\u7433\u907a\u9ab8\u8207\u4e4b\u9b42', group: '\u904a\u6232\u73a9\u6cd5',
    desc: '\u5e2d\u7433\u5922\u57df\u93e1\u88e1\u53ef\u628a\u5e2d\u7433\u907a\u9ab8\u5922\u57df\u6dec\u934a\uff08\u7d05\u5b57\u3001\u6548\u679c\u5927\u5e45\u5f37\u5316\uff09\uff1b\u760b\u72c2\u5e2d\u7433\u7684\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\u982d\u76ee 5% \u6389\u300c\u4e4b\u9b42\u300d' });
  if (T && !T.enabled('sherinedream')) return;
  if (typeof SHERINE_REMAINS === 'undefined' || typeof SHERINE_SET_TEXT === 'undefined' || !DB || !DB.items) { console.warn('[AFK-sherine-dream] \u627e\u4e0d\u5230\u5e2d\u7433\u907a\u9ab8\uff0c\u7565\u904e'); return; }

  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var dreamOn = function () { var p = P(); return !!(p && p.sherineDream && p.sherineMad && !p.classicMode); };
  var SOUL = 'rem_soul', COST = { crystal: 50, dream: 10 }, SOUL_COST = { crystal: 500, dream: 500 }, SOUL_RATE = 0.05;   

  
  var DN = { '\u7d05\u7345': '\u8840\u7345', '\u767d\u9ce5': '\u51a5\u9d09', '\u9435\u885b': '\u51a5\u9435', '\u9e97\u4eba': '\u9b45\u59ec', '\u75be\u98a8': '\u72c2\u5d50', '\u6708\u5149': '\u8840\u6708', '\u5b78\u5f92': '\u796d\u53f8', '\u9b54\u5973': '\u5922\u9b54', '\u6697\u5f71': '\u6df1\u6df5', '\u5e7b\u89ba': '\u8ff7\u5922', '\u9f8d\u8840': '\u9f8d\u88d4', '\u72c2\u6012': '\u7672\u72c2' };
  var isDream = function (it) { return !!(it && typeof it.seteff === 'string' && it.seteff.length >= 3 && it.seteff.charAt(it.seteff.length - 1) === '\u5922'); };
  var grp = function (it) { return it && it.seteff ? String(it.seteff).slice(0, 2) : null; };

  
  var DREAM = {
    '\u7d05\u7345': { 2: { t: '\u984d\u5916\u50b7\u5bb3 +50\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +30', s: { extraDmg: 45, extraMp: 27 } }, 3: { t: '\u50b7\u5bb3\u6e1b\u514d +50', s: { dr: 40 } }, 5: { t: '\u6700\u7d42\u50b7\u5bb3 +30%\uff08\u666e\u653b\u8207\u6280\u80fd\u7686\u9069\u7528\uff09', out: { all: 1.30 / 1.10 } } },
    '\u767d\u9ce5': { 2: { t: '\u984d\u5916\u547d\u4e2d +50', s: { extraHit: 45 } }, 3: { t: '\u9b45\u529b +30', s: { cha: 20 } }, 5: { t: '\u4e00\u822c\u653b\u64ca\u547d\u4e2d\u6642\u4f7f\u76ee\u6a19\u300c\u8106\u5f31\u300d\uff0c\u53d7\u5230\u7684\u50b7\u5bb3 +30%', out: { all: 1.18 } } },
    '\u9435\u885b': { 2: { t: 'AC \u221230\u3001\u50b7\u5bb3\u6e1b\u514d +30', s: { ac: -27, dr: 25 } }, 3: { t: '\u53d7\u5230\u50b7\u5bb3\u6e1b\u5c11 30%', taken: 0.875 }, 5: { t: '\u5632\u8af7\uff0c\u53d7\u5632\u8af7\u76ee\u6a19\u7684\u4e00\u822c\u653b\u64ca\u50b7\u5bb3 \u221230%\uff1b\u53e6\u5916\u53d7\u5230\u7684\u50b7\u5bb3\u518d \u221215%', taken: 0.85 } },
    '\u9e97\u4eba': { 2: { t: '\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +30\u3001\u8fd1\u8ddd\u96e2\u547d\u4e2d +30', s: { meleeDmg: 27, meleeHit: 27 } }, 3: { t: '\u8fd1\u8ddd\u96e2\u7206\u64ca\u7387 +15%\u3001\u8fd1\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3 +30%', s: { meleeCrit: 12, meleeCritDmg: 30 } }, 5: { t: '\u88dd\u5099\u8fd1\u8ddd\u96e2\u6b66\u5668\u6642\uff0c\u653b\u64ca\u901f\u5ea6 +20%\uff1b\u8fd1\u8ddd\u96e2\u50b7\u5bb3 ×1.25', out: { melee: 1.25 } } },
    '\u75be\u98a8': { 2: { t: '\u9060\u8ddd\u96e2\u50b7\u5bb3 +30\u3001\u9060\u8ddd\u96e2\u547d\u4e2d +30', s: { rangedDmg: 27, rangedHit: 27 } }, 3: { t: '\u9060\u8ddd\u96e2\u7206\u64ca\u7387 +15%\u3001\u9060\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3 +30%', s: { rangedCrit: 12, rangedCritDmg: 30 } }, 5: { t: '\u9023\u5c04\u50b7\u5bb3\u63d0\u5347\u70ba 80%\uff1b\u9060\u8ddd\u96e2\u50b7\u5bb3 ×1.3', out: { ranged: 1.3 } } },
    '\u6708\u5149': { 2: { t: '\u984d\u5916\u50b7\u5bb3 +20\u3001\u984d\u5916\u547d\u4e2d +30', s: { extraDmg: 18, extraHit: 27 } }, 3: { t: '\u8ff4\u907f +20\u3001\u9b54\u9632 +100', s: { er: 15, mr: 90 } }, 5: { t: '\u9020\u6210\u50b7\u5bb3\u6642\u4f7f\u76ee\u6a19\u300c\u788e\u88c2\u300d3 \u79d2\uff08AC +10\uff0c\u66f4\u5bb9\u6613\u88ab\u547d\u4e2d\uff09\uff0c\u50b7\u5bb3 ×1.15', out: { all: 1.15 } } },
    '\u5b78\u5f92': { 2: { t: 'MP \u81ea\u7136\u6062\u5fa9 +50\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +60', s: { mpR: 45, extraMp: 54 } }, 3: { t: '\u9b54\u6cd5\u7206\u64ca\u7387 +15%', s: { magicCrit: 12 } }, 5: { t: 'MP \u4f4e\u65bc 30% \u6642\u6280\u80fd\u8017\u9b54\u6e1b\u534a\uff1b\u9b54\u6cd5\u50b7\u5bb3 ×1.2', out: { magic: 1.2 } } },
    '\u9b54\u5973': { 2: { t: '\u9b54\u6cd5\u50b7\u5bb3 +30', s: { magicDmg: 27 } }, 3: { t: '\u56db\u5c6c\u6027\u6297\u6027 +100\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +50', s: { resFire: 90, resWater: 90, resWind: 90, resEarth: 90, extraMp: 45 } }, 5: { t: '\u6bcf\u89f8\u767c 5 \u6b21\u5171\u9cf4\uff0c\u514d\u8cbb\u767c\u52d5\u4e00\u6b21\u51b0\u96ea\u66b4\uff1b\u9b54\u6cd5\u50b7\u5bb3 ×1.3', out: { magic: 1.3 } } },
    '\u6697\u5f71': { 2: { t: '\u984d\u5916\u50b7\u5bb3 +70', s: { extraDmg: 63 } }, 3: { t: '\u88dd\u5099\u92fc\u722a\u3001\u96d9\u5200\u6642\uff0c\u96d9\u64ca\u89f8\u767c\u6a5f\u7387 +20%\uff1b\u8fd1\u8ddd\u96e2\u7206\u64ca\u7387 +10%', s: { meleeCrit: 10 } }, 5: { t: '\u96d9\u64ca\u89f8\u767c\u7684\u984d\u5916\u4e00\u822c\u653b\u64ca\u50b7\u5bb3\u52a0\u500d\uff1b\u8fd1\u8ddd\u96e2\u50b7\u5bb3 ×1.3', out: { melee: 1.3 } } },
    '\u5e7b\u89ba': { 2: { t: '\u89f8\u767c\u9b54\u6cd5\u56de MP\uff1b\u9b54\u6cd5\u50b7\u5bb3 +20', s: { magicDmg: 20 } }, 3: { t: '\u8f14\u52a9\u6280\u80fd\u8017\u9b54\u6e1b\u534a\uff1b\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +50', s: { extraMp: 50 } }, 5: { t: '\u89f8\u767c\u9b54\u6cd5\u8ffd\u52a0\u50b7\u5bb3\uff1b\u9b54\u6cd5\u50b7\u5bb3 ×1.3', out: { magic: 1.3 } } },
    '\u9f8d\u8840': { 2: { t: '\u9020\u6210\u7269\u7406\u50b7\u5bb3\u6642\u6062\u5fa9 5% \u50b7\u5bb3\u7684 HP', leech: 0.04 }, 3: { t: '\u9f8d\u88d4\uff1a\u53d7\u5230\u7684\u50b7\u5bb3 \u221220%', taken: 0.8 }, 5: { t: '\u6d88\u8017 HP \u7684\u6280\u80fd\u50b7\u5bb3\u63d0\u5347\uff1b\u9020\u6210\u50b7\u5bb3 ×1.25', out: { all: 1.25 } } },
    '\u72c2\u6012': { 2: { t: '\u8ca0\u91cd\u4e0a\u9650 +500\u3001\u6700\u5927 HP +5000', hp: 5000 }, 3: { t: '\u6700\u5927 HP +50%', hpPct: 1.5 / 1.2 }, 5: { t: 'HP \u8d8a\u4f4e\u8d8a\u5f37\uff1b\u9020\u6210\u50b7\u5bb3 ×1.15\u3001\u53d7\u5230\u50b7\u5bb3 ×0.88', out: { all: 1.15 }, taken: 0.88 } }
  };

  
  var srcIcon = (DB.items.rem_heart && DB.items.rem_heart.img) || 'assets/icons/items/\u9748\u9b42\u4e4b\u7403.png';
  DB.items[SOUL] = { n: '\u4e4b\u9b42', type: 'acc', slot: SOUL, remains: true, noEnhance: true, noJunk: true, req: 'all', safe: 0, p: 0, gachaWeight: 0, img: srcIcon,
    d: '\u3010\u5e2d\u7433\u907a\u9ab8\u3011\u8b00\u53db\u8005\u81e8\u6b7b\u524d\u88ab\u760b\u72c2\u7684\u5e2d\u7433\u596a\u8d70\u7684\u9b42\u9b44\uff0c\u51dd\u6210\u4e00\u9846\u4ecd\u5728\u4f4e\u8a9e\u7684\u907a\u9ab8\u3002\u88dd\u5099\u65bc\u907a\u9ab8\u6b04\u7684\u7b2c 9 \u683c\u3002' };
  
  
  
  var SOUL_GROUP = function () { return (typeof SHERINE_EFFECTS !== 'undefined' && SHERINE_EFFECTS[0]) || '\u7d05\u7345'; };
  if (!SHERINE_REMAINS.some(function (r) { return r.id === SOUL; })) SHERINE_REMAINS.push({ id: SOUL, n: '\u4e4b\u9b42', eqSlot: null, soul: true });
  var withoutSoul = function (fn) {   
    var i = SHERINE_REMAINS.findIndex(function (r) { return r.id === SOUL; }), row = i >= 0 ? SHERINE_REMAINS.splice(i, 1)[0] : null;
    try { return fn(); } finally { if (row) SHERINE_REMAINS.push(row); }
  };
  ['renderIoExchange', 'doIoExchange'].forEach(function (k) {
    var o = W[k]; if (typeof o !== 'function') return;
    W[k] = function () { var self = this, args = arguments; return withoutSoul(function () { return o.apply(self, args); }); };
  });

  
  var soulOn = function (p) { var e = p && p.eq && p.eq[SOUL]; return !!(e && e.seteff); };   
  
  var setCut = function (p) { var n = soulOn(p) ? 1 : 0; try { if (typeof W.__afkRuneSetCut === 'function') n += W.__afkRuneSetCut(p) || 0; } catch (e) {} return Math.min(3, n); };
  if (W.AFK_RELIC_GM && typeof W.AFK_RELIC_GM.sherine === 'function') {
    var oSh = W.AFK_RELIC_GM.sherine;
    W.AFK_RELIC_GM.sherine = function (p, c) {
      var r = oSh.apply(this, arguments);
      try { var se = p && p.eq && p.eq[SOUL], sg = se && se.seteff ? grp(se) : null; if (sg && c[sg] > 0) { c[sg] -= 1; if (c[sg] <= 0) delete c[sg]; } } catch (e) {}   
      try { var cut = setCut(p); if (cut) Object.keys(c).forEach(function (g) { if (c[g] > 0) c[g] += cut; }); } catch (e) {}
      return r;
    };
  }

  
  var dreamTiers = function (p) {
    var dc = {}, out = {};
    SHERINE_REMAINS.forEach(function (r) { if (r.id === SOUL) return; var e = p.eq && p.eq[r.id]; if (e && isDream(e)) { var g = grp(e); dc[g] = (dc[g] || 0) + 1; } });   
    var cut = setCut(p);
    Object.keys(dc).forEach(function (g) { var n = dc[g] + cut, tot = (p._sherineSetCnt && p._sherineSetCnt[g]) || 0; out[g] = [2, 3, 5].filter(function (t) { return n >= t && tot >= t; }); });
    return out;
  };
  var add = function (d, k, v) { d[k] = (Number(d[k]) || 0) + v; };
  var RIFT_X = 1.2;
  var riftCnt = function (p) { var rc = {}; SHERINE_REMAINS.forEach(function (r) { if (r.id === SOUL) return; var e = p.eq && p.eq[r.id]; if (e && isDream(e) && e.riftRef) { var g = grp(e); rc[g] = (rc[g] || 0) + 1; } }); return rc; };
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = (typeof player !== 'undefined') ? player : null; if (!p || !p.d) return r;
        var tiers = dreamTiers(p), d = p.d, fx = { out: { all: 1, melee: 1, ranged: 1, magic: 1 }, taken: 1, leech: 0 }, any = false, rc = riftCnt(p);
        Object.keys(tiers).forEach(function (g) {
          (tiers[g] || []).forEach(function (t) {
            var e = DREAM[g] && DREAM[g][t]; if (!e) return; any = true;
            var rk = (rc[g] || 0) + setCut(p) >= t ? RIFT_X : 1;   
            if (e.s) Object.keys(e.s).forEach(function (k) { add(d, k, Math.round(e.s[k] * rk)); });
            if (e.out) Object.keys(e.out).forEach(function (k) { fx.out[k] *= 1 + (e.out[k] - 1) * rk; });
            if (e.taken) fx.taken *= 1 - (1 - e.taken) * rk;
            if (e.leech) fx.leech += e.leech * rk;
            
            
          });
        });
        p._sdreamFx = any ? fx : null;
        if (any) { if (p === W.player || p === player) { if (p.hp > p.mhp) p.hp = p.mhp; } if (p.curHp > p.mhp) p.curHp = p.mhp; }
      } catch (e) { console.warn('[AFK-sherine-dream] recompute', e); }
      return r;
    };
  }
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) {
    try {
      if (!p || p !== ((typeof player !== 'undefined') ? player : null)) return;
      var tiers = dreamTiers(p);
      Object.keys(tiers).forEach(function (g) {
        (tiers[g] || []).forEach(function (t) {
          var e = DREAM[g] && DREAM[g][t]; if (!e) return;
          if (e.hp) p.mhp = (p.mhp || 0) + e.hp;
          if (e.hpPct) p.mhp = Math.floor((p.mhp || 0) * e.hpPct);
        });
      });
    } catch (e) { console.warn('[AFK-sherine-dream] maxhp', e); }
  });
  
  var KIND = { melee: 'melee', phys: 'melee', physical: 'melee', ranged: 'ranged', magic: 'magic', mag: 'magic' };
  var C = W.AFK_CARD_COMBAT;
  if (C && typeof C.damage === 'function') {
    var oDmg = C.damage;
    C.damage = function (actor, target, amount, opt) {   
      var k = null;
      try {
        var fx = actor && actor._sdreamFx;
        if (fx && amount > 0 && !(opt && (opt.kind === 'true' || opt.kind === 'dot')) && target && !target.cls) {
          k = KIND[(opt && opt.kind) || ''] || null;
          amount = Math.max(1, Math.floor(amount * fx.out.all * (k ? fx.out[k] : 1)));
        } else fx = null;
      } catch (e) { fx = null; }
      var v = oDmg.call(this, actor, target, amount, opt);
      try {
        if (fx && fx.leech > 0 && v > 0 && (k === 'melee' || k === 'ranged')) {
          var p = P(), h = Math.floor(v * fx.leech);
          if (h > 0) { if (actor === p) p.hp = Math.min(p.mhp, (p.hp || 0) + h); else if (!actor._downed) actor.curHp = Math.min(actor.mhp, (actor.curHp || 0) + h); }
        }
      } catch (e) {}
      return v;
    };
  }
  
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent) { var fx = ent && ent._sdreamFx; return fx ? fx.taken : 1; });

  
  try {
    var st = document.createElement('style'); st.id = 'afk-sherine-dream-css';
    st.textContent = '.c-sherine-dream{color:#fb7185!important;text-shadow:0 0 6px rgba(244,63,94,.65);animation:sherineDreamName 2.2s ease-in-out infinite}'
      + '@keyframes sherineDreamName{0%,100%{text-shadow:0 0 4px rgba(244,63,94,.5)}50%{text-shadow:0 0 10px rgba(251,113,133,.95)}}'
      
      + '.sherine-dream-glow-icon{animation:sherineDreamIcon 2.2s ease-in-out infinite}'
      + '@keyframes sherineDreamIcon{0%,100%{filter:drop-shadow(0 0 4px rgba(244,63,94,.55))}50%{filter:drop-shadow(0 0 8px rgba(251,113,133,.95)) drop-shadow(0 0 16px rgba(225,29,72,.55))}}'
      + '.rem-slot-dim .sherine-dream-glow-icon{animation:sherineDreamIconDim 2.8s ease-in-out infinite}'
      + '@keyframes sherineDreamIconDim{0%,100%{filter:drop-shadow(0 0 1px rgba(244,63,94,.22))}50%{filter:drop-shadow(0 0 2.5px rgba(244,63,94,.38))}}'
      + '@media (prefers-reduced-motion: reduce){.sherine-dream-glow-icon,.rem-slot-dim .sherine-dream-glow-icon{animation:none;filter:drop-shadow(0 0 3px rgba(244,63,94,.6))!important}}';
    document.head.appendChild(st);
  } catch (e) {}
  if (typeof W.getItemColor === 'function') { var oCol = W.getItemColor; W.getItemColor = function (it) { if (isDream(it)) return 'c-sherine-dream'; return oCol.apply(this, arguments); }; }
  if (typeof W.getGlowClass === 'function') { var oGlow = W.getGlowClass; W.getGlowClass = function (it) { if (isDream(it)) return 'sherine-dream-glow-icon'; return oGlow.apply(this, arguments); }; try { (0, eval)('getGlowClass = window.getGlowClass'); } catch (e) {} }
  
  if (typeof W.renderStatusEffects === 'function') {
    var oRSE = W.renderStatusEffects;
    W.renderStatusEffects = function () {
      var r = oRSE.apply(this, arguments);
      try {
        var p = P(), el = (window.__afkBuffTextTarget || document.getElementById('dt-buffs')); if (!p || !el) return r;
        var tiers = dreamTiers(p);
        el.querySelectorAll('span.c-sherine').forEach(function (sp) {
          var m = /^(\S{2}) (\d)\/5$/.exec(sp.textContent || ''); if (!m || !DN[m[1]] || !(tiers[m[1]] && tiers[m[1]].length)) return;
          sp.className = sp.className.replace(/\bc-sherine\b/, 'c-sherine-dream'); sp.textContent = DN[m[1]] + ' ' + m[2] + '/5';
        });
      } catch (e) {}
      return r;
    };
    try { (0, eval)('renderStatusEffects = window.renderStatusEffects'); } catch (e) {}
  }
  if (typeof W.getItemFullName === 'function') {
    var oName = W.getItemFullName;
    W.getItemFullName = function (it) { if (it && it.id === SOUL) return '\u4e4b\u9b42' + ((Number(it.cnt) || 1) > 1 ? ' (' + Number(it.cnt).toLocaleString() + ')' : '');   
      var s = oName.apply(this, arguments); try { if (isDream(it)) { var g = grp(it); if (DN[g]) s = String(s).replace(g + DB.items[it.id].n, DN[g] + DB.items[it.id].n); } } catch (e) {} return s; };
  }
  var tierText = function (g) { var o = DREAM[g]; return [2, 3, 5].map(function (t) { return t + ' \u4ef6\uff1a' + o[t].t; }); };
  if (typeof W.buildItemDescHTML === 'function') {
    var oDesc = W.buildItemDescHTML;
    W.buildItemDescHTML = function (it) {
      var h = oDesc.apply(this, arguments);
      try {
        if (it && it.id === SOUL) {   
          return '<span class="text-slate-300">' + esc(DB.items[SOUL].d) + '</span><br>'
            + '<span class="c-sherine-dream font-bold">\u2726 \u6240\u6709\u5e2d\u7433\u5957\u88dd\u9700\u8981\u7684\u4ef6\u6578 \u22121</span>'
            + (isDream(it) ? '<br><span class="c-sherine-dream font-bold">\u2726 \u7cb9\u7149\uff1a\u53d7\u5230\u7684\u7570\u5e38\u72c0\u614b\u6301\u7e8c\u6642\u9593 \u221230%</span>' : '');
        }
        if (isDream(it)) {
          var g = grp(it);
          h = '<span class="c-sherine-dream font-bold">\u2726 \u5922\u57df\u5957\u88dd\uff1a' + esc(DN[g] || g) + '\uff08' + esc(g) + '\u7684\u5922\u57df\u6dec\u934a\uff09</span><br>'
            + tierText(g).map(function (t) { return '<span class="text-rose-200">\u30fb' + esc(t) + '</span>'; }).join('<br>')
            + '<br><span class="text-slate-400 text-sm">\u8ddf\u539f\u7248\u300c' + esc(g) + '\u300d\u7b97\u540c\u4e00\u7d44\uff1b\u67d0\u6bb5\u9580\u6abb\u7684\u5922\u57df\u907a\u9ab8\u4ef6\u6578\u4e5f\u9054\u5230\u6642\uff0c\u8a72\u6bb5\u6539\u7528\u4e0a\u9762\u7684\u5922\u57df\u6548\u679c\u3002</span>'
            + '<br>' + h.replace(/^<span class="c-sherine font-bold">\u2726 \u5e2d\u7433\u5957\u88dd\u6548\u679c\uff1a[^<]*<\/span><br>(<span class="text-green-200">[^<]*<\/span>(<br>)?)*/, '');
        }
      } catch (e) {}
      return h;
    };
  }

  
  
  
  var stackRemains = function (p) {
    if (!p || !Array.isArray(p.inv) || typeof itemSig !== 'function') return 0;
    var seen = {}, merged = 0;
    for (var i = 0; i < p.inv.length; i++) {
      var it = p.inv[i], d = it && DB.items[it.id];
      if (!d || !d.remains || it.gw) continue;
      var k = itemSig(it), first = seen[k];
      if (!first) { seen[k] = it; continue; }
      first.cnt = (Number(first.cnt) || 1) + (Number(it.cnt) || 1);
      if (it.lock) { first.lock = true; first.junk = false; }
      p.inv.splice(i, 1); i--; merged++;
    }
    return merged;
  };
  W.__afkStackRemains = stackRemains;
  if (typeof W.loadGame === 'function') {
    var oLoadSt = W.loadGame;
    W.loadGame = function () { var r = oLoadSt.apply(this, arguments); try { if (stackRemains(P())) { try { renderTabs(); } catch (e) {} } } catch (e) {} return r; };
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  }
  
  var listRemains = function (p) {
    var out = [];
    SHERINE_REMAINS.forEach(function (r) { var e = p.eq && p.eq[r.id]; if (e && e.seteff && !isDream(e)) out.push({ where: 'eq', key: r.id, it: e }); });
    (p.inv || []).forEach(function (it) { var d = DB.items[it.id]; if (d && d.remains && it.seteff && !isDream(it) && !it.lock) out.push({ where: 'inv', key: it.uid, it: it }); });
    return out;
  };
  var have = function (id) { try { return typeof questCountId === 'function' ? questCountId(id) : 0; } catch (e) { return 0; } };
  var take = function (id, n) { if (typeof questConsumeId === 'function') questConsumeId(id, n); };
  W.afkSherineRefine = function (where, key) {
    var p = P(); if (!p) return;
    var peek = where === 'eq' ? p.eq[key] : p.inv.find(function (x) { return x.uid === key; });
    var isSoul = !!(peek && peek.id === SOUL), cost = isSoul ? SOUL_COST : COST;
    if (!isSoul && !dreamOn()) { logSys('<span class="text-red-400">\u53ea\u6709\u5728\u5e2d\u7433\u5922\u57df\u93e1\u7684\u4e16\u754c\u88e1\u624d\u80fd\u5922\u57df\u6dec\u934a\u3002</span>'); return; }
    if (have('sherine_crystal') < cost.crystal || have('afk_dream_crystal') < cost.dream) { logSys('<span class="text-red-400 font-bold">\u6750\u6599\u4e0d\u8db3\uff1a\u9700\u8981\u5e2d\u7433\u7d50\u6676 ×' + cost.crystal + '\u3001\u5922\u8277\u7d50\u6676 ×' + cost.dream + '\u3002</span>'); return; }
    var it = null;
    if (where === 'eq') it = p.eq[key];
    else {
      var src = p.inv.find(function (x) { return x.uid === key; });
      if (src && (src.cnt || 1) > 1) { src.cnt -= 1; it = JSON.parse(JSON.stringify(src)); it.cnt = 1; it.uid = (typeof uid === 'function') ? uid() : String(Date.now()); p.inv.push(it); }
      else it = src;
    }
    if (!it || !it.seteff || isDream(it)) return;
    take('sherine_crystal', cost.crystal); take('afk_dream_crystal', cost.dream);
    it.seteff = grp(it) + '\u5922';
    if (where !== 'eq') { try { stackRemains(p); } catch (e) {} }   
    try { logSys(isSoul ? '<span class="c-sherine-dream font-bold">\u2726 \u4e4b\u9b42\u7cb9\u7149</span>\uff1a\u9b42\u9b44\u7684\u4f4e\u8a9e\u5b89\u975c\u4e86\u4e0b\u4f86\u2026\u2026\u597d\u50cf\u9084\u7f3a\u4e86\u4e9b\u4ec0\u9ebc\u3002\uff08\u6d88\u8017 \u5e2d\u7433\u7d50\u6676 ×' + cost.crystal + '\u3001\u5922\u8277\u7d50\u6676 ×' + cost.dream + '\uff09'
      : '<span class="c-sherine-dream font-bold">\u2726 \u5922\u57df\u6dec\u934a</span>\uff1a' + getItemFullName(it) + ' \u5728\u5e2d\u7433\u7684\u5922\u88e1\u7526\u9192\u4e86\u3002\uff08\u6d88\u8017 \u5e2d\u7433\u7d50\u6676 ×' + cost.crystal + '\u3001\u5922\u8277\u7d50\u6676 ×' + cost.dream + '\uff09'); } catch (e) {}
    try { if (typeof calcStats === 'function') calcStats(); renderTabs(); updateUI(); saveGame(); } catch (e) {}
    var c = document.getElementById('interaction-content'); if (c && typeof W.renderIoExchange === 'function') W.renderIoExchange(c);
  };
  
  var NEW_COST = 500;   
  var newSets = function () { try { var C = W.LineageSherineCore; return C && C.D && C.D.fresh ? C.D.fresh.map(function (x) { return x.name; }) : []; } catch (e) { return []; } };
  W.afkSherineNewDraw = function (remId) {
    var p = P(); if (!p || p.classicMode) return;
    var row = SHERINE_REMAINS.find(function (r) { return r.id === remId && !r.soul; }); if (!row) return;
    var sets = newSets(); if (!sets.length) return;
    var qi = document.getElementById('io-new-qty-' + remId), want = Math.max(1, Math.min(100, parseInt(qi && qi.value, 10) || 1));
    var n = Math.min(want, Math.floor(have('sherine_crystal') / NEW_COST));
    if (n < 1) { logSys('<span class="text-red-400 font-bold">\u6750\u6599\u4e0d\u8db3\uff1a\u62bd\u4e00\u4ef6\u8981\u5e2d\u7433\u7d50\u6676 ×' + NEW_COST + '\u3002</span>'); return; }
    var tally = {};
    for (var i = 0; i < n; i++) {
      take('sherine_crystal', NEW_COST);
      var r = typeof lootRng === 'function' ? lootRng('ionew') : Math.random();   
      var g = sets[Math.floor(r * sets.length) % sets.length];
      gainSherineRemains(remId, g + '\u5922', true);
      tally[g] = (tally[g] || 0) + 1;
    }
    try { stackRemains(p); } catch (e) {}
    logSys('<span class="c-sherine-dream font-bold">\u2726 \u4f0a\u5967\u7684\u65b0\u7cfb\u907a\u9ab8</span>\uff1a' + Object.keys(tally).map(function (g) { return g + DB.items[remId].n + (tally[g] > 1 ? ' ×' + tally[g] : ''); }).join('\u3001') + '\uff08\u6d88\u8017 \u5e2d\u7433\u7d50\u6676 ×' + (n * NEW_COST) + '\uff09');
    try { renderTabs(); updateUI(); saveGame(); } catch (e) {}
    var c = document.getElementById('interaction-content'); if (c && typeof W.renderIoExchange === 'function') W.renderIoExchange(c);
  };
  var newDrawHtml = function () {
    var p = P(); if (!p || p.classicMode || !newSets().length) return '';
    var h = '<div class="p-2 mt-2 border-t border-fuchsia-900"><div class="c-sherine-dream font-bold text-lg mb-1">\u2726 \u65b0\u7cfb\u907a\u9ab8</div>'
      + '<div class="text-slate-400 text-xs mb-2">\u4f0a\u5967\uff1a\u300c\u820a\u7684\u795d\u798f\u4e4b\u5916\uff0c\u5922\u88e1\u9084\u9577\u51fa\u4e86\u65b0\u7684\u3002\u300d\u6bcf\u62bd\u4e00\u4ef6\u6d88\u8017 <span class="c-sherine">\u5e2d\u7433\u7d50\u6676 ×' + NEW_COST + '</span>\uff08\u6301\u6709 ' + have('sherine_crystal').toLocaleString() + '\uff09\u3002\u90e8\u4f4d\u81ea\u5df1\u9078\uff0c\u5957\u88dd\u5f9e 12 \u5957\u65b0\u7cfb\u88e1\u96a8\u6a5f\uff0c\u76f4\u63a5\u662f\u5922\u57df\u7248\u3002</div>';
    SHERINE_REMAINS.filter(function (r) { return !r.soul && r.id !== SOUL; }).forEach(function (r) {
      var d = DB.items[r.id]; if (!d) return;
      h += '<div class="flex items-center justify-between bg-slate-800 rounded mb-1 border border-slate-700 px-3 py-2"><span class="c-sherine-dream font-bold">\u65b0\u7cfb' + esc(d.n) + '</span><span class="flex items-center gap-2">'
        + '<input type="number" min="1" max="100" value="1" id="io-new-qty-' + r.id + '" onclick="event.stopPropagation()" class="w-14 px-1 py-1 bg-slate-900 border border-slate-600 rounded text-center text-white font-bold">'
        + '<button type="button" class="btn bg-fuchsia-950 hover:bg-fuchsia-900 border-fuchsia-700 py-1 px-4 font-bold" onclick="afkSherineNewDraw(\'' + r.id + '\')"' + (have('sherine_crystal') >= NEW_COST ? '' : ' disabled') + '>\u62bd</button></span></div>';
    });
    return h + '</div>';
  };
  if (typeof W.renderIoExchange === 'function') {
    var oIo = W.renderIoExchange;
    W.renderIoExchange = function (div) {
      var r = oIo.apply(this, arguments);
      try {
        var p = P(); if (!p || !div) return r;
        var h = '<div class="p-2 mt-2 border-t border-rose-900">'
          + '<div class="c-sherine-dream font-bold text-lg mb-1">\u2726 \u5922\u57df\u6dec\u934a</div>'
          + '<div class="text-slate-400 text-xs mb-2">\u4f0a\u5967\uff1a\u300c\u5728\u5922\u7684\u6700\u6df1\u8655\uff0c\u907a\u9ab8\u6703\u60f3\u8d77\u81ea\u5df1\u539f\u672c\u7684\u6a21\u6a23\u3002\u300d\u2014\u2014\u5e2d\u7433\u5922\u57df\u93e1\u7684\u4e16\u754c\u88e1\uff0c\u53ef\u628a\u907a\u9ab8\u6dec\u934a\u6210\u5922\u57df\u7248\uff1a\u90e8\u4f4d\u8207\u5957\u88dd\u4e0d\u8b8a\uff0c\u540d\u5b57\u8207\u6548\u679c\u63db\u6210\u5922\u57df\u7248\uff08\u7d05\u5b57\uff09\u3002\u6bcf\u4ef6\u6d88\u8017 <span class="c-sherine">\u5e2d\u7433\u7d50\u6676 ×' + COST.crystal + '</span>\uff0b<span class="text-fuchsia-300">\u5922\u8277\u7d50\u6676 ×' + COST.dream + '</span>\uff08\u6301\u6709 ' + have('sherine_crystal').toLocaleString() + '\uff0f' + have('afk_dream_crystal').toLocaleString() + '\uff09\u3002</div>';
        var rows = listRemains(p).filter(function (x) { return dreamOn() || x.it.id === SOUL; });   
        if (!dreamOn()) h += '<div class="text-rose-300 text-sm">\u73fe\u5728\u4e0d\u662f\u5e2d\u7433\u5922\u57df\u93e1\u7684\u4e16\u754c\uff0c\u53ea\u80fd\u505a\u4e4b\u9b42\u7cb9\u7149\u3002</div>';
        {
          if (!rows.length) h += '<div class="text-slate-500 text-sm">\u6c92\u6709\u53ef\u4ee5\u6dec\u934a\u7684\u907a\u9ab8\u3002</div>';
          rows.slice(0, 40).forEach(function (x) {
            var soul = x.it.id === SOUL;
            h += '<div class="flex items-center justify-between bg-slate-800 rounded mb-1 border border-slate-700 px-3 py-2"><span>' + getItemFullName(x.it) + (x.where === 'eq' ? '<span class="text-slate-400 text-xs">\uff08\u88dd\u5099\u4e2d\uff09</span>' : '') + (soul ? '<span class="text-slate-400 text-xs">\uff08\u5e2d\u7433\u7d50\u6676 ×' + SOUL_COST.crystal + '\uff0b\u5922\u8277\u7d50\u6676 ×' + SOUL_COST.dream + '\uff09</span>' : '') + '</span>'
              + '<button type="button" class="btn bg-rose-950 hover:bg-rose-900 border-rose-700 py-1 px-4 font-bold" onclick="afkSherineRefine(\'' + x.where + '\',\'' + esc(x.key) + '\')"><span class="c-sherine-dream">' + (soul ? '\u4e4b\u9b42\u7cb9\u7149' : '\u6dec\u934a') + '</span></button></div>';
          });
        }
        h += '</div>';
        h = newDrawHtml() + h;   
        var box = div.querySelector('.p-2') || div; box.insertAdjacentHTML('beforeend', h);
      } catch (e) { console.warn('[AFK-sherine-dream] io', e); }
      return r;
    };
  }

  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null;
      var inMap = typeof mapState !== 'undefined' && mapState.current === 'afk_traitor_whisper';
      var r = oKill.apply(this, arguments);
      try {
        var mk = (W.AFK_TRAITOR && W.AFK_TRAITOR.modeKey) ? W.AFK_TRAITOR.modeKey() : '';
        if (m && m._dead && (m.boss || m.afkTraitor) && inMap && mk === 'mad' && !m._afkSoulRolled && P()) {   
          m._afkSoulRolled = true;
          if (Math.random() < SOUL_RATE) {
            var g = SOUL_GROUP();   
            if (typeof gainSherineRemains === 'function') gainSherineRemains(SOUL, g, true);
            logSys('<span class="c-sherine-dream font-bold">\u2726\u2726 ' + esc(m.n) + ' \u7684\u9b42\u9b44\u88ab\u5e2d\u7433\u652b\u8d70\uff0c\u843d\u4e0b\u4e86\u300c\u4e4b\u9b42\u300d\uff01\u2726\u2726</span>');
          }
        }
      } catch (e) { console.warn('[AFK-sherine-dream] soul', e); }
      return r;
    };
  }

  
  
  
  
  
  
  
  var ETCH_PER = 8, SOCKET_NAMES = ['\u589c\u8755·\u89e3', '\u523b\u89e3·\u9ab8', '\u7634\u9ab8·\u7834'], SOCKET_MAX_OPEN = 2;
  var PARTS = ['rem_claw', 'rem_eye', 'rem_blood', 'rem_flesh', 'rem_heart', 'rem_bone', 'rem_fang', 'rem_scale'];
  var invCount = function (p, id, seteff) { return (p.inv || []).filter(function (it) { return it && it.id === id && it.seteff === seteff && !it.lock; }).reduce(function (n, it) { return n + (it.cnt || 1); }, 0); };
  var etchReady = function (p, seteff) { return Math.min.apply(Math, PARTS.map(function (id) { return invCount(p, id, seteff); })); };
  var etchTake = function (p, seteff) {
    PARTS.forEach(function (id) {
      var need = ETCH_PER;
      for (var j = p.inv.length - 1; j >= 0 && need > 0; j--) { var it = p.inv[j]; if (!it || it.id !== id || it.seteff !== seteff || it.lock) continue; var q = Math.min(need, it.cnt || 1); it.cnt = (it.cnt || 1) - q; need -= q; if (it.cnt <= 0) p.inv.splice(j, 1); }
    });
  };
  var etchName = function (e) { if (!e) return ''; var g = String(e).slice(0, 2); return e.length > 2 ? (DN[g] || g) + '\uff08\u5922\u57df\uff09' : g; };
  
  var migrate = function (it) {
    if (!it || !it.etch || it._starV) return it;
    it._starV = 1;
    if (String(it.etch).length > 2) { it.etchD = it.etch; it.etch = String(it.etch).slice(0, 2); }
    var n = it.etchD ? 2 : 1, old = Array.isArray(it.sockets) ? it.sockets : [];
    it.sockets = old.slice(0, n); while (it.sockets.length < n) it.sockets.push(null);
    return it;
  };
  var mainW = function (p) { var w = p && p.eq && p.eq.wpn; return w ? migrate(w) : null; };
  var mainEtch = function (p) { var w = mainW(p); return w && w.etch ? w.etch : null; };
  
  var ETCH_SET_FULL = false;
  if (ETCH_SET_FULL && W.AFK_RELIC_GM && typeof W.AFK_RELIC_GM.sherine === 'function') {
    var oSh2 = W.AFK_RELIC_GM.sherine;
    W.AFK_RELIC_GM.sherine = function (p, c) {
      var r = oSh2.apply(this, arguments);
      try { var w = mainW(p); if (w) [w.etch, w.etchD].forEach(function (e) { if (!e) return; var g = String(e).slice(0, 2); c[g] = Math.max(c[g] || 0, 5); }); } catch (er) {}
      return r;
    };
  }
  var oTiers = dreamTiers;
  dreamTiers = function (p) {
    var out = oTiers(p);
    try { var w = ETCH_SET_FULL && mainW(p); if (w && w.etchD) out[String(w.etchD).slice(0, 2)] = [2, 3, 5]; } catch (er) {}
    return out;
  };
  
  if (typeof W.itemSig === 'function') { var oSig = W.itemSig; W.itemSig = function (it) { var s0 = oSig.apply(this, arguments); return (it && (it.etch || it.etchD)) ? s0 + '|ET' + (it.etch || '') + '/' + (it.etchD || '') + '/' + ((it.sockets || []).length) : s0; }; }
  var starText = function (it) {
    migrate(it);
    var parts = [];
    if (it.etch) parts.push('\u300c' + SOCKET_NAMES[0] + '\u300d' + esc(etchName(it.etch)));
    if (it.etchD) parts.push('\u300c' + SOCKET_NAMES[1] + '\u300d' + esc(etchName(it.etchD)));
    return parts.join('\u3001');
  };
  if (typeof W.buildItemDescHTML === 'function') {
    var oDesc2 = W.buildItemDescHTML;
    W.buildItemDescHTML = function (it) {
      var h = oDesc2.apply(this, arguments);
      try { if (ETCH_SET_FULL && it && (it.etch || it.etchD)) h = '<span class="' + (it.etchD ? 'c-sherine-dream' : 'c-sherine') + ' font-bold">\u2720 \u661f\u8755·\u89e3\uff1a' + starText(it) + '</span><br><span class="text-slate-300 text-sm">\u88dd\u5728\u4e3b\u624b\u6642\uff0c\u523b\u4e0a\u7684\u5957\u88dd\u76f4\u63a5\u7b97\u6eff 5 \u4ef6' + (it.etchD ? '\uff08\u5922\u57df\u7684\u90a3\u4e00\u7d44 2\uff0f3\uff0f5 \u6bb5\u90fd\u662f\u5922\u57df\u6548\u679c\uff09' : '') + '\u3002</span><br>' + h; } catch (e) {}
      return h;
    };
  }
  (W.__afkAxLines = W.__afkAxLines || []).push(function (it) { return ETCH_SET_FULL && it && (it.etch || it.etchD) ? '<span class="' + (it.etchD ? 'c-sherine-dream' : 'c-sherine') + '">\u661f\u8755·\u89e3\uff1a' + starText(it) + '</span>' : null; });

  
  
  
  var SOUL_CUT = 0.7;
  var DEBUFFS = ['stun', 'freeze', 'stone', 'poison', 'burn', 'scald', 'bleed', 'sleep', 'silence', 'paralyze', 'magicseal', 'armorBreak', 'slowAtk', 'bind',
    'blind', 'weaken', 'disease', 'potionFrost', 'foulWater', 'slow', 'broken', 'confuse', 'panic', 'terror', 'fragile', 'curse', 'decay', 'mrhalf'];
  var soulRefined = function (a) { var e = a && a.eq && a.eq[SOUL]; return !!(e && isDream(e)); };
  var lastSt = new WeakMap();
  var soulTick = function () {
    var p = P(); if (!p || p.classicMode) return;
    [p].concat(GiranPartyView.combatAllies(p)).forEach(function (a) {
      if (!a) return;
      var st = a.statuses; if (!st || typeof st !== 'object') return;
      if (!soulRefined(a)) { lastSt.delete(a); return; }
      var prev = lastSt.get(a) || {}, now = {};
      DEBUFFS.forEach(function (k) {
        var v = Number(st[k]) || 0;
        if (v > 0 && v > (Number(prev[k]) || 0)) { v = Math.max(Number(prev[k]) || 0, Math.max(1, Math.round(v * SOUL_CUT))); st[k] = v; }
        now[k] = v;
      });
      lastSt.set(a, now);
    });
  };
  if (typeof W.tick === 'function') {
    var oTickS = W.tick;
    W.tick = function () { var r = oTickS.apply(this, arguments); try { soulTick(); } catch (e) {} return r; };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }

  
  
  W.__afkIllu5Mult = 1.2;
  try {
    if (typeof SHERINE_SET_TEXT !== 'undefined' && SHERINE_SET_TEXT['\u5e7b\u89ba'] && SHERINE_SET_TEXT['\u5e7b\u89ba'][2]) {
      SHERINE_SET_TEXT['\u5e7b\u89ba'][2] = '5\u4ef6\uff1a\u4e0a\u8ff0\u9b54\u6cd5\u9020\u6210\u50b7\u5bb3\u6642\uff0c\u8ffd\u52a0\u8a72\u6b21\u50b7\u5bb3 20% \u7684\u984d\u5916\u50b7\u5bb3\uff08\u4e0d\u5305\u542b\u4e00\u822c\u50b7\u5bb3\u6cd5\u8853\u3001\u5171\u9cf4\u8207\u53cd\u5c04\uff1b\u984d\u5916\u50b7\u5bb3\u4e0d\u518d\u89f8\u767c\u5957\u88dd\u6548\u679c\uff09';
    }
  } catch (e) {}
  W.__afkSherineDream = { isDream: isDream, grp: grp, RIFT_X: RIFT_X, SOUL: SOUL, SOUL_CUT: SOUL_CUT, soulRefined: soulRefined, soulTick: soulTick, SOUL_COST: SOUL_COST, soulOn: soulOn, ETCH_PER: ETCH_PER, SOCKET_NAMES: SOCKET_NAMES, SOCKET_MAX_OPEN: SOCKET_MAX_OPEN, PARTS: PARTS, etchReady: etchReady, etchTake: etchTake, etchName: etchName, migrate: migrate, mainEtch: mainEtch, DREAM: DREAM, DN: DN, isDream: isDream, dreamTiers: dreamTiers, soulOn: soulOn, setCut: setCut, COST: COST, SOUL: SOUL, SOUL_RATE: SOUL_RATE };
  console.log('[AFK-sherine-dream] \u5df2\u8f09\u5165\uff1a\u5922\u57df\u5e2d\u7433\u907a\u9ab8\u8207\u4e4b\u9b42');
})();

}catch(e){try{console.error("[pack] afk-sherine-dream.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
