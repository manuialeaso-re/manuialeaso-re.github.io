 
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.mobs || !DB.items) { console.warn('[AFK-knightnames] \u627e\u4e0d\u5230 DB\uff0c\u505c\u7528'); return; }

  var WORDS = [['\u4f9d\u8a69\u8482', '\u4f0a\u5e2d\u863f\u8482'], ['\u6731\u5229\u5b89', '\u7d72\u8389\u5b89'], ['\u6b50\u8587', '\u6b50\u6587']];
  var MOBS = {
    esti_enemy: ['\u4f9d\u8a69\u8482', '\u4f0a\u5e2d\u863f\u8482'], siege_esti: ['\u4f9d\u8a69\u8482\u516c\u4e3b', '\u4f0a\u5e2d\u863f\u8482\u516c\u4e3b'],
    julian_enemy: ['\u6731\u5229\u5b89', '\u7d72\u8389\u5b89'], siege_julian: ['\u6708\u5149\u6731\u5229\u5b89', '\u6708\u5149\u7d72\u8389\u5b89'],
    ovi_enemy: ['\u6b50\u8587', '\u6b50\u6587'], siege_ovi: ['\u6708\u4e4b\u7cbe\u9748\u6b50\u8587', '\u6708\u4e4b\u7cbe\u9748\u6b50\u6587']
  };
  var OLD_RE = /\u4f9d\u8a69\u8482|\u6731\u5229\u5b89|\u6b50\u8587/;
  var NEW_OF = Object.create(null), OLD_OF = Object.create(null);
  Object.keys(MOBS).forEach(function (id) { NEW_OF[MOBS[id][0]] = MOBS[id][1]; OLD_OF[MOBS[id][1]] = MOBS[id][0]; });
  var tx = function (s) {
    if (typeof s !== 'string' || !OLD_RE.test(s)) return s;
    WORDS.forEach(function (w) { s = s.split(w[0]).join(w[1]); });
    return s;
  };
  var GET = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };

  
  var isFormName = function (n) {
    try {
      if (typeof MORPH_BATTLE_ALIAS !== 'undefined' && Object.prototype.hasOwnProperty.call(MORPH_BATTLE_ALIAS, n)) return true;
      if (typeof MORPH_BATTLE_ANIM !== 'undefined' && MORPH_BATTLE_ANIM.has && MORPH_BATTLE_ANIM.has(n)) return true;
      if (typeof RANGED_POLY_FORMS !== 'undefined' && RANGED_POLY_FORMS.has && RANGED_POLY_FORMS.has(n)) return true;
      if (typeof POLY_TIERS !== 'undefined') for (var i = 0; i < POLY_TIERS.length; i++) {
        var fs = (POLY_TIERS[i] && POLY_TIERS[i].forms) || [];
        for (var j = 0; j < fs.length; j++) if (fs[j] && fs[j].n === n) return true;
      }
    } catch (e) {}
    return false;
  };

  function renameMobs() {
    Object.keys(MOBS).forEach(function (id) { var d = DB.mobs[id]; if (d && d.n === MOBS[id][0]) d.n = MOBS[id][1]; });
  }

  var SETS = ['MOB_ANIM_NAMES', 'MOB_ANIM_BAKED_SHADOW', 'MOB_SHADOW_TINT', 'MOB_ANIM_BIG', 'MOB_ANIM_SMALL', 'MOB_ANIM_SPRITE_SHADOW', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_8DIR'];
  var OBJS = ['MOB_ANIM_SKILL_FX', 'MOB_YLIFT', 'MOB_ANIM_DEATH_FX', 'BOSS_ENTRANCE_FX', 'SIEGE_BUILD_POS'];
  var SFX = ['MOB_HURT_SFX', 'MOB_KILL_SFX', 'MOB_ATTACK_SFX', 'MOB_SKILL_SFX', 'MOB_ATTACK_SWING'];
  function aliasAssets() {
    Object.keys(NEW_OF).forEach(function (o) {
      var n = NEW_OF[o];
      try {
        var names = GET('MOB_ANIM_NAMES');
        if (names && names.has && names.has(o) && typeof MOB_ANIM_ALIAS !== 'undefined') {
          var dir = MOB_ANIM_ALIAS[o] || o;   
          if (MOB_ANIM_ALIAS[n] !== dir) { MOB_ANIM_ALIAS[n] = dir; try { if (typeof _mobAnimCache !== 'undefined') delete _mobAnimCache[n]; } catch (e) {} }
        }
        SETS.map(GET).forEach(function (s) {
          if (!s) return;
          if (s.has && s.add) { if (s.has(o)) s.add(n); }
          else if (typeof s === 'object' && s[o] != null && s[n] == null) s[n] = s[o];
        });
        OBJS.map(GET).forEach(function (t) { if (t && t[o] != null && t[n] == null) t[n] = t[o]; });
        if (!isFormName(n)) SFX.map(GET).forEach(function (t) { if (t && t[o] != null && t[n] == null) t[n] = t[o]; });
      } catch (e) { console.warn('[AFK-knightnames] \u7d20\u6750\u5225\u540d\u5931\u6557', o, e); }
    });
  }

  
  function renameItems() {
    Object.keys(DB.items).forEach(function (id) {
      var d = DB.items[id]; if (!d) return;
      var on = d.n, nn = tx(on);
      if (nn !== on) {
        d.n = nn;
        try { if (typeof ITEM_WEIGHTS !== 'undefined' && ITEM_WEIGHTS[on] != null && ITEM_WEIGHTS[nn] == null) ITEM_WEIGHTS[nn] = ITEM_WEIGHTS[on]; } catch (e) {}
        try { var ic = W.__AFK_TTMI_ICONS; if (ic && ic[on] && !ic[nn]) ic[nn] = ic[on]; } catch (e) {}
      }
      if (typeof d.d === 'string') d.d = tx(d.d);
    });
  }

  function renameNpcs() {
    Object.keys(DB.towns || {}).forEach(function (t) {
      ((DB.towns[t] && DB.towns[t].npcs) || []).forEach(function (x) {
        if (!x) return;
        if (typeof x.n === 'string') x.n = tx(x.n);
        if (typeof x.d === 'string') x.d = tx(x.d);
        if (typeof x.title === 'string') x.title = tx(x.title);
      });
    });
  }

  function applyAll() {
    try { renameMobs(); } catch (e) { console.warn('[AFK-knightnames] \u602a\u7269\u6539\u540d\u5931\u6557', e); }
    try { aliasAssets(); } catch (e) {}
    try { renameItems(); } catch (e) { console.warn('[AFK-knightnames] \u7269\u54c1\u6539\u540d\u5931\u6557', e); }
    try { renameNpcs(); } catch (e) { console.warn('[AFK-knightnames] NPC \u6539\u540d\u5931\u6557', e); }
  }
  applyAll();

  
  ['playMobHurt', 'playMobKill', 'playMobAttack', 'playMobSkill'].forEach(function (fn) {
    var orig = W[fn]; if (typeof orig !== 'function') return;
    W[fn] = function (mob) {
      if (mob && typeof mob === 'object' && OLD_OF[mob.n] && mob.race === '\u8840\u76df') {
        var a = Array.prototype.slice.call(arguments);
        try { a[0] = Object.create(mob, { n: { value: OLD_OF[mob.n], enumerable: true } }); } catch (e) {}
        return orig.apply(this, a);
      }
      return orig.apply(this, arguments);
    };
  });

  
  var fixLoadInfo = function () {
    try {
      var el = document.getElementById('load-info-pledge'); if (!el) return;
      var t = el.innerText != null ? el.innerText : el.textContent;
      if (t && NEW_OF[t]) { if (el.innerText != null) el.innerText = NEW_OF[t]; else el.textContent = NEW_OF[t]; }   
    } catch (e) {}
  };
  if (typeof W.updateLoadInfo === 'function') {
    var oInfo = W.updateLoadInfo;
    W.updateLoadInfo = function () { var r = oInfo.apply(this, arguments); fixLoadInfo(); return r; };
  }
  fixLoadInfo();

  
  
  
  
  
  
  
  
  
  
  
  
  
  
  var POLY_OLD = '\u4f0a\u8a69\u8482', POLY_NEW = '\u4f0a\u5e2d\u863f\u8482';
  var ptx = function (s) { return (typeof s === 'string' && s.indexOf(POLY_OLD) >= 0) ? s.split(POLY_OLD).join(POLY_NEW) : s; };
  function renamePolyItems() {
    var changed = 0;
    Object.keys(DB.items).forEach(function (id) {
      var d = DB.items[id]; if (!d) return;
      var on = d.n, nn = ptx(on);
      if (nn !== on) {
        d.n = nn; changed++;
        try { if (typeof ITEM_WEIGHTS !== 'undefined' && ITEM_WEIGHTS[on] != null && ITEM_WEIGHTS[nn] == null) ITEM_WEIGHTS[nn] = ITEM_WEIGHTS[on]; } catch (e) {}
        try { var ic = W.__AFK_TTMI_ICONS; if (ic && ic[on] && !ic[nn]) ic[nn] = ic[on]; } catch (e) {}
      }
      if (typeof d.d === 'string') d.d = ptx(d.d);
    });
    return changed;
  }
  try { renamePolyItems(); } catch (e) { console.warn('[AFK-knightnames] \u8b8a\u8eab\u7269\u54c1\u6539\u540d\u5931\u6557', e); }

  var SKIP_TAG = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, NOSCRIPT: 1, PRE: 1, TEMPLATE: 1 };
  var ATTRS = ['title', 'placeholder', 'aria-label'];
  var skipEl = function (el) {
    for (var e = el; e && e.nodeType === 1; e = e.parentNode) { if (SKIP_TAG[e.nodeName] || e.isContentEditable) return true; }
    return false;
  };
  var fixText = function (t) {
    var v = t.nodeValue;
    if (v && v.indexOf(POLY_OLD) >= 0 && !skipEl(t.parentNode)) t.nodeValue = v.split(POLY_OLD).join(POLY_NEW);
  };
  var fixAttr = function (el) {
    for (var i = 0; i < ATTRS.length; i++) { var a = el.getAttribute(ATTRS[i]); if (a && a.indexOf(POLY_OLD) >= 0) el.setAttribute(ATTRS[i], a.split(POLY_OLD).join(POLY_NEW)); }
  };
  var ATTR_SEL = ATTRS.map(function (a) { return '[' + a + '*="' + POLY_OLD + '"]'; }).join(',');
  function fixTree(root) {
    if (!root) return;
    if (root.nodeType === 3) { fixText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) { if (skipEl(root)) return; fixAttr(root); }
    if (!root.firstChild) return;
    var as = root.firstElementChild ? root.querySelectorAll(ATTR_SEL) : [];  for (var i = 0; i < as.length; i++) if (!skipEl(as[i])) fixAttr(as[i]);
    var tc = root.textContent; if (!tc || tc.indexOf(POLY_OLD) < 0) return;
    var w = document.createTreeWalker(root, 4  ), n, list = [];
    while ((n = w.nextNode())) if (n.nodeValue.indexOf(POLY_OLD) >= 0) list.push(n);
    list.forEach(fixText);
  }
  var polyObserver = null;
  function watchDom() {
    if (polyObserver || !document.body || typeof MutationObserver === 'undefined') return;
    fixTree(document.body);
    
    polyObserver = new MutationObserver(function (recs) {
      for (var i = 0; i < recs.length; i++) {
        var r = recs[i];
        if (r.type === 'characterData') fixText(r.target);
        else if (r.type === 'attributes') { if (!skipEl(r.target)) fixAttr(r.target); }
        else for (var j = 0; j < r.addedNodes.length; j++) fixTree(r.addedNodes[j]);
      }
    });
    polyObserver.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  watchDom();
  if (!polyObserver) document.addEventListener('DOMContentLoaded', watchDom);
  ['alert', 'confirm', 'prompt'].forEach(function (fn) {
    var orig = W[fn]; if (typeof orig !== 'function') return;
    W[fn] = function (msg) { var a = Array.prototype.slice.call(arguments); a[0] = ptx(msg); return orig.apply(this, a); };
  });

  W.addEventListener('load', function () {
    applyAll(); fixLoadInfo();
    
    try { if (renamePolyItems() && W.AFK_DEX_API && typeof W.AFK_DEX_API.refresh === 'function') W.AFK_DEX_API.refresh(); } catch (e) {}
    watchDom(); fixTree(document.body);
  });

  W.__afkKnightNames = {
    newOf: function (n) { return NEW_OF[n] || null; },
    oldOf: function (n) { return OLD_OF[n] || null; },
    isRenamed: function (n) { return !!OLD_OF[n]; },
    words: WORDS.slice(), mobs: MOBS,
    
    poly: { old: POLY_OLD, shown: POLY_NEW, text: ptx, fixTree: fixTree, observer: function () { return polyObserver; } }
  };
})();

}catch(e){try{console.error("[pack] afk-knightnames.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, X = W.AFK_TTMI_ITEMS;
  if (T && T.register) T.register({ id: 'junkquest', name: '\u53e4\u7269\u5b78\u8005\u7684\u59d4\u8a17', desc: '\u5947\u5ca9\u7684\u53e4\u7269\u5b78\u8005\u7528\u96dc\u9805\u7d20\u6750\u63db\u88dd\u5099\uff0c\u5206\u65b0\u624b\uff0f\u4e2d\u968e\uff0f\u9ad8\u968e\u4e09\u6bb5\u5287\u60c5\u8207\u5e38\u99d0\u59d4\u8a17', group: '\u904a\u6232\u5167\u5bb9' });
  var on = function () { return (!T || T.enabled('junkquest')) && !!X && (!X.enabled || X.enabled()); };
  if (!X || typeof DB === 'undefined' || !DB.towns) return;
  var NPC = 'npc_junk_scholar', NAME = '\u53e4\u7269\u5b78\u8005 \u585e\u52d2\u65af', TITLE = '\u96dc\u9805\u59d4\u8a17', TOWN = DB.towns.town_giran ? 'town_giran' : Object.keys(DB.towns)[0];
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var num = function (v) { return Number(v) || 0; };

  var TIER = [null,
    { n: '\u65b0\u624b', lv: 0, story: 5, bounty: [2, 10], c: '#86efac' },
    { n: '\u4e2d\u968e', lv: 60, story: 10, bounty: [3, 15], c: '#7dd3fc' },
    { n: '\u9ad8\u968e', lv: 80, story: 20, bounty: [3, 25], c: '#fca5a5' }];
  var STORY = [null, {
    t: '\u65b0\u624b\u7bc7\u30fb\u820a\u7269\u7684\u4f4e\u8a9e', ch: [
      ['\u5b78\u8005\u7684\u8acb\u8a17', '\u300c\u65c5\u4eba\uff0c\u4f60\u77e5\u9053\u5192\u96aa\u8005\u4e1f\u5728\u8def\u908a\u7684\u7834\u5e03\u3001\u7a7a\u74f6\uff0c\u5176\u5be6\u90fd\u8a18\u8457\u4ed6\u5011\u8d70\u904e\u7684\u8def\u55ce\uff1f\u300d\u585e\u52d2\u65af\u63a8\u4e86\u63a8\u773c\u93e1\u3002\u300c\u6211\u5728\u5beb\u4e00\u672c\u300a\u4e9e\u4e01\u62fe\u907a\u9304\u300b\uff0c\u7f3a\u7684\u6b63\u662f\u9019\u4e9b\u6c92\u4eba\u8981\u7684\u6771\u897f\u3002\u66ff\u6211\u64bf\u4e00\u4e9b\u56de\u4f86\u5427\u3002\u300d'],
      ['\u5e33\u672c\u88e1\u7684\u540d\u5b57', '\u585e\u52d2\u65af\u628a\u4f60\u5e36\u56de\u7684\u6771\u897f\u4e00\u4ef6\u4ef6\u6524\u5728\u684c\u4e0a\uff0c\u5f9e\u5e03\u6599\u7684\u7e96\u7dad\u88e1\u6311\u51fa\u4e00\u6839\u91d1\u7dda\u3002\u300c\u9019\u662f\u53e4\u9b6f\u4e01\u6751\u88c1\u7e2b\u7684\u624b\u6cd5\u2026\u2026\u4e09\u5341\u5e74\u524d\u5979\u70ba\u4e00\u652f\u9060\u5f81\u968a\u7e2b\u904e\u62ab\u98a8\uff0c\u90a3\u652f\u968a\u4f0d\u518d\u4e5f\u6c92\u6709\u56de\u4f86\u3002\u300d\u4ed6\u7ffb\u958b\u4e00\u672c\u6cdb\u9ec3\u7684\u5e33\u672c\uff0c\u300c\u518d\u591a\u5e36\u4e00\u4e9b\uff0c\u6211\u60f3\u77e5\u9053\u4ed6\u5011\u8d70\u5230\u4e86\u54ea\u88e1\u3002\u300d'],
      ['\u7b2c\u4e00\u4efd\u7814\u7a76\u7b46\u8a18', '\u300c\u627e\u5230\u4e86\u3002\u300d\u585e\u52d2\u65af\u6307\u8457\u5730\u5716\u4e0a\u4e00\u8655\u88ab\u58a8\u6c34\u5857\u6389\u7684\u5730\u65b9\u3002\u300c\u9060\u5f81\u968a\u6700\u5f8c\u4e00\u6b21\u88dc\u7d66\uff0c\u5c31\u5728\u8aaa\u8a71\u4e4b\u5cf6\u5317\u908a\u7684\u6d1e\u7a9f\u3002\u300d\u4ed6\u628a\u4e00\u4ef6\u4fdd\u5b58\u5b8c\u597d\u7684\u88dd\u5099\u4ea4\u7d66\u4f60\uff0c\u300c\u9019\u662f\u4ed6\u5011\u7559\u4e0b\u7684\uff0c\u73fe\u5728\u5b83\u8a72\u5c6c\u65bc\u9084\u5728\u8def\u4e0a\u7684\u4eba\u3002\u300d']
    ] }, {
    t: '\u4e2d\u968e\u7bc7\u30fb\u5931\u843d\u7684\u5de5\u574a', ch: [
      ['\u7194\u7210\u7684\u7070', '\u300c\u9060\u5f81\u968a\u7684\u9435\u5320\u53eb\u505a\u5df4\u723e\u591a\uff0c\u300d\u585e\u52d2\u65af\u6524\u958b\u4e00\u5f35\u71d2\u7126\u7684\u8a2d\u8a08\u5716\uff0c\u300c\u4ed6\u5728\u9f8d\u4e4b\u8c37\u9644\u8fd1\u6709\u4e00\u5ea7\u5de5\u574a\uff0c\u5f8c\u4f86\u6574\u5ea7\u5c71\u8c37\u88ab\u71d2\u6210\u4e86\u7126\u571f\u3002\u300d\u4ed6\u9700\u8981\u66f4\u6df1\u8655\u7684\u7d20\u6750\uff0c\u624d\u80fd\u62fc\u6e4a\u51fa\u90a3\u5ea7\u5de5\u574a\u7684\u4f4d\u7f6e\u3002'],
      ['\u5de5\u5320\u7684\u5370\u8a18', '\u6bcf\u4e00\u4ef6\u4f60\u5e36\u56de\u7684\u7d20\u6750\u4e0a\uff0c\u90fd\u6709\u4e00\u500b\u88ab\u523b\u610f\u78e8\u6389\u7684\u5370\u8a18\u3002\u585e\u52d2\u65af\u7528\u70ad\u7b46\u62d3\u4e0b\u4f86\uff0c\u62fc\u6210\u4e00\u679a\u5b8c\u6574\u7684\u5fbd\u7ae0\u2014\u2014\u90a3\u4e0d\u662f\u9435\u5320\u7684\u8a18\u865f\uff0c\u800c\u662f\u67d0\u500b\u9a0e\u58eb\u5718\u7684\u7d0b\u7ae0\u3002\u300c\u5df4\u723e\u591a\u4e0d\u662f\u666e\u901a\u7684\u9435\u5320\u3002\u4ed6\u5728\u66ff\u8ab0\u6253\u9020\u6b66\u5668\uff1f\u300d'],
      ['\u91cd\u71c3\u7684\u7210\u706b', '\u5de5\u574a\u7684\u4f4d\u7f6e\u7d42\u65bc\u78ba\u5b9a\u4e86\uff0c\u4f46\u88e1\u9762\u7a7a\u7121\u4e00\u7269\u2014\u2014\u9664\u4e86\u4e00\u5ea7\u4ecd\u6709\u9918\u6eab\u7684\u7194\u7210\u3002\u300c\u6709\u4eba\u5728\u4f60\u4e4b\u524d\u4f86\u904e\uff0c\u300d\u585e\u52d2\u65af\u4f4e\u8072\u8aaa\uff0c\u300c\u800c\u4e14\u5e36\u8d70\u4e86\u6700\u91cd\u8981\u7684\u6771\u897f\u3002\u300d\u4ed6\u628a\u5f9e\u907a\u5740\u627e\u5230\u7684\u88dd\u5099\u4ea4\u7d66\u4f60\uff0c\u300c\u62ff\u8457\u5b83\uff0c\u63a5\u4e0b\u4f86\u7684\u8def\u6703\u66f4\u5371\u96aa\u3002\u300d']
    ] }, {
    t: '\u9ad8\u968e\u7bc7\u30fb\u738b\u8005\u7684\u907a\u9ab8', ch: [
      ['\u9f8d\u606f\u7684\u9918\u71fc', '\u9a0e\u58eb\u5718\u7684\u7d0b\u7ae0\u5c6c\u65bc\u4e00\u652f\u65e9\u5df2\u9664\u540d\u7684\u90e8\u968a\uff1a\u4ed6\u5011\u5949\u547d\u8a0e\u4f10\u56db\u5927\u9f8d\uff0c\u5168\u8ecd\u8986\u6c92\u3002\u300c\u5df4\u723e\u591a\u66ff\u4ed6\u5011\u6253\u9020\u4e86\u80fd\u5f12\u9f8d\u7684\u6b66\u5668\uff0c\u300d\u585e\u52d2\u65af\u7684\u624b\u5728\u767c\u6296\uff0c\u300c\u5982\u679c\u90a3\u4e9b\u6b66\u5668\u9084\u5728\uff0c\u4e00\u5b9a\u5728\u9f8d\u7684\u5de2\u7a74\u6df1\u8655\u3002\u300d'],
      ['\u738b\u5ea7\u4e0b\u7684\u788e\u7247', '\u4f60\u5e36\u56de\u7684\u7d20\u6750\u88e1\u593e\u8457\u4e00\u7247\u9ed1\u8272\u7684\u9c57\uff0c\u9c57\u4e0b\u523b\u8457\u5df4\u723e\u591a\u7684\u540d\u5b57\u3002\u585e\u52d2\u65af\u6c89\u9ed8\u4e86\u5f88\u4e45\u3002\u300c\u4ed6\u6c92\u6709\u6b7b\u5728\u5de5\u574a\u3002\u4ed6\u8ddf\u8457\u9a0e\u58eb\u5718\u9032\u4e86\u5de2\u7a74\uff0c\u89aa\u624b\u628a\u6b66\u5668\u4ea4\u7d66\u4e86\u4ed6\u5011\u7684\u738b\u3002\u300d'],
      ['\u53e4\u7269\u5b78\u8005\u7684\u7b54\u6848', '\u300a\u4e9e\u4e01\u62fe\u907a\u9304\u300b\u7684\u6700\u5f8c\u4e00\u9801\uff0c\u585e\u52d2\u65af\u5beb\u4e0b\u4e86\u9060\u5f81\u968a\u6bcf\u4e00\u500b\u4eba\u7684\u540d\u5b57\u3002\u300c\u9019\u4e9b\u6771\u897f\u6c92\u6709\u4eba\u8981\uff0c\u662f\u56e0\u70ba\u5927\u5bb6\u90fd\u5fd8\u4e86\u5b83\u5011\u5f9e\u54ea\u88e1\u4f86\u3002\u300d\u4ed6\u628a\u6700\u5f8c\u4e00\u4ef6\u88dd\u5099\u653e\u5728\u4f60\u624b\u4e0a\uff0c\u300c\u8a18\u5f97\u5b83\u5011\u7684\u4eba\u9084\u5728\uff0c\u6545\u4e8b\u5c31\u6c92\u6709\u7d50\u675f\u3002\u300d']
    ] }];

  
  var tiers = null;
  var loadTiers = function () {
    if (tiers) return tiers;
    tiers = [null, [], [], []];
    (X.junk ? X.junk() : []).forEach(function (x) { if (DB.items[x.id] && tiers[x.tier]) tiers[x.tier].push(x.id); });
    for (var t = 1; t <= 3; t++) {
      tiers[t].sort();
      tiers[t].forEach(function (id) { var d = DB.items[id]; var tag = '\u3010\u53e4\u7269\u5b78\u8005\u59d4\u8a17\u30fb' + TIER[t].n + '\u6750\u6599\u3011'; if (d && String(d.d || '').indexOf(tag) < 0) d.d = (d.d ? d.d + '\n' : '') + tag + '\u5947\u5ca9\u7684\u53e4\u7269\u5b78\u8005 \u585e\u52d2\u65af\u6536\u9019\u500b\uff0c\u4ea4\u4ed8\u5f8c\u63db\u88dd\u5099\u3002'; });
    }
    return tiers;
  };
  
  var pools = null;
  var loadPools = function () {
    if (pools) return pools;
    var mx = X.gearMax ? X.gearMax() : 51800;
    pools = [null, [], [], []];
    (X.items || []).forEach(function (id) {
      var d = DB.items[id]; if (!d || d.gmOnly || d.ttmiRiftOnly || d.ttmiEvent || ['wpn', 'arm', 'acc'].indexOf(d.type) < 0) return;
      if (['pet', 'petwpn', 'petarm', 'doll'].indexOf(d.slot) >= 0) return;
      var v = num(d.p); pools[v <= mx ? 1 : v <= 500000 ? 2 : 3].push(id);
    });
    return pools;
  };
  
  var KEEP_NUM = { p: 0, safe: 1, ttmiWeight: 1, ttmiSourceId: 1, gachaWeight: 1, weight: 1, lv: 1, minLv: 1, ttmiCost: 1, spd: 1, aspd: 1, atkSpd: 1, dollTier: 1 };
  var half = function (v) { return v > 0 ? Math.floor(v / 2) : -Math.floor(-v / 2); };
  var halfObj = function (o) { if (!o || typeof o !== 'object') return o; Object.keys(o).forEach(function (k) { if (typeof o[k] === 'number' && !KEEP_NUM[k]) o[k] = half(o[k]); else if (o[k] && typeof o[k] === 'object') halfObj(o[k]); }); return o; };
  var weakId = function (id) { return 'jq_weak_' + id; };
  var makeWeak = function (id) {
    var b = DB.items[id], wid = weakId(id); if (!b) return null; if (DB.items[wid]) return wid;
    var d = JSON.parse(JSON.stringify(b));
    Object.keys(d).forEach(function (k) { if (typeof d[k] === 'number' && !KEEP_NUM[k]) d[k] = half(d[k]); });
    ['ttmiConditional', 'ttmiPeriodic'].forEach(function (k) { if (d[k]) halfObj(d[k]); });
    d.p = Math.floor(num(b.p) / 2); d.n = '\u6b98\u7f3a\u7684 ' + b.n; d.jqWeakOf = id; d.gachaWeight = 0;
    d.d = (b.d ? b.d + '\n' : '') + '\u3010\u6b98\u7f3a\u3011\u53e4\u7269\u5b78\u8005\u5f9e\u907a\u8de1\u62fc\u6e4a\u56de\u4f86\u7684\u4eff\u54c1\uff0c\u80fd\u529b\u53ea\u6709\u539f\u54c1\u7684\u4e00\u534a\u3002';
    delete d._spdFam;   
    DB.items[wid] = d;
    try { if (typeof WEAPON_TAGS !== 'undefined' && WEAPON_TAGS[id] && !WEAPON_TAGS[wid]) WEAPON_TAGS[wid] = WEAPON_TAGS[id].slice(); } catch (e) {}   
    try { if (typeof ITEM_WEIGHTS !== 'undefined' && ITEM_WEIGHTS[b.n] !== undefined && ITEM_WEIGHTS[d.n] === undefined) ITEM_WEIGHTS[d.n] = ITEM_WEIGHTS[b.n]; } catch (e) {}   
    return wid;
  };
  var canWear = function (d, p) { var r = String(d.req || 'all'); return r === 'all' || r.split(',').indexOf(p.cls) >= 0; };
  var availableItem = function (id) { var d = DB.items[id]; return !!(d && !d.afkDeleted && !d.ttmiRetired && !d.ttmiEvent && !d.ttmiDragonOnly); };
  
  var availablePools = function () { return loadPools().map(function (list) { return list && list.filter(availableItem); }); };
  var rollGear = function (t) {
    var p = P(), pool = availablePools()[t], list = pool.filter(function (id) { return canWear(DB.items[id], p); });
    if (!list.length) list = pool;
    var g = list.length ? list[Math.floor(Math.random() * list.length)] : null;
    return g && t === 3 ? makeWeak(g) : g;
  };

  
  var st = function () {
    var p = P(); if (!p) return null;
    var s = p._afkJunkQ = p._afkJunkQ || {};
    s.story = s.story || { 1: 0, 2: 0, 3: 0 }; s.bounty = s.bounty || {}; s.done = s.done || { 1: 0, 2: 0, 3: 0 };
    return s;
  };
  var count = function (id) { var p = P(); return p ? (p.inv || []).reduce(function (n, it) { return n + (it && it.id === id && !it.lock ? Math.max(1, Math.floor(num(it.cnt) || 1)) : 0); }, 0) : 0; };
  var take = function (id, k) {
    var p = P();
    for (var i = p.inv.length - 1; i >= 0 && k > 0; i--) {
      var it = p.inv[i]; if (!it || it.id !== id || it.lock) continue;
      var c = Math.max(1, Math.floor(num(it.cnt) || 1)), use = Math.min(c, k);
      k -= use; if (c - use <= 0) p.inv.splice(i, 1); else it.cnt = c - use;
    }
    return k <= 0;
  };
  var storyReq = function (t, c) {
    var list = loadTiers()[t]; if (!list.length) return [];
    var out = []; for (var k = 0; k < 3; k++) { var id = list[(c * 3 + k) % list.length]; if (out.indexOf(id) < 0) out.push(id); }
    return out.map(function (id) { return { id: id, cnt: TIER[t].story }; });
  };
  var unlocked = function (t) {
    var s = st(), p = P(); if (!s || !p) return false;
    if (t === 1) return true;
    return s.story[t - 1] >= 3 && num(p.lv) >= TIER[t].lv;
  };
  var newBounty = function (t) {
    var skip = window.__afkBountySkip, list = loadTiers()[t].filter(function (id) { if (!availableItem(id)) return false; try { return !(typeof skip === 'function' && skip(id)); } catch (e) { return true; } }), k = Math.min(TIER[t].bounty[0], list.length), pick = [];   
    while (pick.length < k) { var i = Math.floor(Math.random() * list.length); pick.push(list.splice(i, 1)[0]); }
    return { req: pick.map(function (id) { return { id: id, cnt: TIER[t].bounty[1] }; }), at: Date.now() };
  };
  var skipNow = function (id) { var f = window.__afkBountySkip; try { return !availableItem(id) || (typeof f === 'function' && !!f(id)); } catch (e) { return false; } };
  
  var bounty = function (t) { var s = st(); if (!s.bounty[t] || !s.bounty[t].req || !s.bounty[t].req.every(function (q) { return DB.items[q.id] && !skipNow(q.id); })) s.bounty[t] = newBounty(t); return s.bounty[t]; };
  var enough = function (req) { return req.length > 0 && req.every(function (q) { return count(q.id) >= q.cnt; }); };
  var save = function () { try { if (typeof saveGame === 'function') saveGame(); } catch (e) {} };
  var refresh = function () { try { if (typeof renderTabs === 'function') renderTabs(true); if (typeof updateUI === 'function') updateUI(); } catch (e) {} };
  var payAndGive = function (req, t, why) {
    var p = P(), snap = p.inv.slice(), cnts = p.inv.map(function (x) { return x && x.cnt; });
    if (!req.every(function (q) { return take(q.id, q.cnt); })) { p.inv = snap; snap.forEach(function (x, j) { if (x) x.cnt = cnts[j]; }); return null; }
    var g = rollGear(t); if (!g) { p.inv = snap; snap.forEach(function (x, j) { if (x) x.cnt = cnts[j]; }); return null; }
    try { gainItem(g, 1, true, true); } catch (e) { p.inv = snap; return null; }
    sys('<span style="color:' + TIER[t].c + ';font-weight:700">\u3010\u53e4\u7269\u5b78\u8005\u3011</span>' + esc(why) + '\uff1a\u7372\u5f97 <b>' + esc(DB.items[g].n) + '</b>\u3002');
    return g;
  };
  function turnStory(t) {
    var s = st(); if (!on() || !s || !unlocked(t)) return false;
    var c = s.story[t]; if (c >= 3) return false;
    var req = storyReq(t, c); if (!enough(req)) { sys('<span class="text-red-400">\u59d4\u8a17\u6750\u6599\u9084\u4e0d\u5920\u3002</span>'); return false; }
    var g = payAndGive(req, t, STORY[t].t + '\u30fb\u7b2c ' + (c + 1) + ' \u7ae0\u300c' + STORY[t].ch[c][0] + '\u300d\u5b8c\u6210'); if (!g) return false;
    s.story[t] = c + 1;
    if (s.story[t] >= 3) sys('<span style="color:' + TIER[t].c + '">\u3010\u53e4\u7269\u5b78\u8005\u3011' + esc(STORY[t].t) + ' \u8b80\u5b8c\u4e86\u3002' + TIER[t].n + '\u5e38\u99d0\u59d4\u8a17\u958b\u653e' + (t < 3 ? '\uff1b\u4e0b\u4e00\u7bc7\u9700\u8981 Lv' + TIER[t + 1].lv + '\u3002' : '\u3002') + '</span>');
    save(); refresh(); redraw(); return true;
  }
  function turnBounty(t) {
    var s = st(); if (!on() || !s || s.story[t] < 3) return false;
    var b = bounty(t); if (!enough(b.req)) { sys('<span class="text-red-400">\u59d4\u8a17\u6750\u6599\u9084\u4e0d\u5920\u3002</span>'); return false; }
    var g = payAndGive(b.req, t, TIER[t].n + '\u5e38\u99d0\u59d4\u8a17\u4ea4\u4ed8'); if (!g) return false;
    s.done[t] = (s.done[t] || 0) + 1; s.bounty[t] = newBounty(t);
    save(); refresh(); redraw(); return true;
  }
  var REROLL_MS = 5 * 60 * 1000;
  function reroll(t) {
    var s = st(); if (!on() || !s || s.story[t] < 3) return false;
    var b = bounty(t); if (Date.now() - num(b.rerollAt) < REROLL_MS) { sys('<span class="text-slate-400">\u585e\u52d2\u65af\uff1a\u300c\u59d4\u8a17\u55ae\u4e0d\u662f\u5929\u5929\u90fd\u6709\u65b0\u7684\uff0c\u665a\u9ede\u518d\u4f86\u770b\u770b\u3002\u300d</span>'); return false; }
    s.bounty[t] = newBounty(t); s.bounty[t].rerollAt = Date.now(); save(); redraw(); return true;
  }

  
  var view = 1;
  var whereFrom = function (id) {
    var out = []; try { Object.keys(MOB_DROPS).forEach(function (n) { if (out.length < 3 && (MOB_DROPS[n] || []).some(function (e) { return e[0] === id; })) out.push(n); }); } catch (e) {}
    return out;
  };
  var icon = function (id) { var d = DB.items[id], u = ''; try { u = getIconUrl(d); } catch (e) {} return '<div class="w-10 h-10 bg-slate-900 rounded border border-slate-600 flex items-center justify-center shrink-0 tip-host" data-tip-id="' + esc(id) + '"><img src="' + esc(u) + '" alt="" onerror="this.style.display=\'none\'" class="w-8 h-8 object-contain pointer-events-none"></div>'; };
  var reqList = function (req) {
    return '<div class="flex flex-col gap-2" style="margin:8px 0">' + req.map(function (q) {
      var h = count(q.id), ok = h >= q.cnt, from = whereFrom(q.id);
      return '<div class="flex items-center gap-3">' + icon(q.id) + '<div class="min-w-0"><div class="font-bold"><span class="' + (ok ? 'text-green-400' : 'text-red-400') + '">' + h.toLocaleString() + '</span>/' + q.cnt + ' ' + esc(DB.items[q.id].n) + '</div>'
        + '<div class="text-xs text-slate-400">' + (from.length ? '\u6389\u843d\uff1a' + esc(from.join('\u3001')) + (from.length >= 3 ? '\u2026' : '') : '') + '</div></div></div>';
    }).join('') + '</div>';
  };
  
  
  var NOVICE_RATE = 0.05;
  var noviceNeed = function () {   
    var s = st(); if (!s || !on()) return [];
    var out = [];
    for (var t = 1; t <= 3; t++) {
      if (!unlocked(t)) continue;
      var req = s.story[t] < 3 ? storyReq(t, s.story[t]) : (bounty(t).req || []);
      req.forEach(function (q) { if (DB.items[q.id] && count(q.id) < q.cnt && !out.some(function (x) { return x.id === q.id; })) out.push(q); });
    }
    return out;
  };
  var noviceDrop = function (m) {
    var p = P(); if (!p || !m || m.boss || m.race === '\u5efa\u7bc9' || m._train || m._rd || m._solo) return;
    var map = (typeof mapState !== 'undefined' && mapState) ? String(mapState.current || '') : '';
    try { if (W.__afkDimRiftOn && W.__afkDimRiftOn()) return; } catch (e) {}   
    if (!map || /^town_/.test(map) || map === 'time_room' || map === 'growth_mushroom' || (DB.towns && DB.towns[map])) return;   
    if (Math.random() >= NOVICE_RATE) return;
    var need = noviceNeed(); if (!need.length) return;
    var q = need[Math.floor(Math.random() * need.length)];
    var c0 = count(q.id);
    try { gainItem(q.id, 1, true, true); } catch (e) { return; }
    if (count(q.id) <= c0) return;   
    sys('<span style="color:#86efac">\u3010\u53e4\u7269\u5b78\u8005\u59d4\u8a17\u3011\u64bf\u5230\u4e86 ' + esc(DB.items[q.id].n) + '\uff08' + Math.min(count(q.id), q.cnt) + '\uff0f' + q.cnt + '\uff09</span>');
  };
  if (typeof W.killMob === 'function') {
    var oKillJ = W.killMob;
    W.killMob = function (idx) {
      var m = null; try { m = mapState.mobs[idx]; } catch (e) {}
      var was = !!(m && m._dead), r = oKillJ.apply(this, arguments);
      try { if (m && !was && m._dead) noviceDrop(m); } catch (e) {}
      return r;
    };
    try { (0, eval)('killMob = window.killMob'); } catch (e) {}
  }
  var BOX = 'list-item bg-slate-800 rounded mb-3 border border-slate-700 p-3';
  function render(div) {
    if (!div) return; var s = st(), p = P(); if (!s || !p) return;
    loadTiers();
    var h = '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">';
    for (var t = 1; t <= 3; t++) h += '<button class="btn" onclick="AFK_JUNKQ.view(' + t + ')"' + (view === t ? ' style="color:#fcd34d"' : '') + '>' + TIER[t].n + (t > 1 ? '\uff08Lv' + TIER[t].lv + ' \u4ee5\u4e0a\uff09' : '\uff08Lv60 \u4ee5\u4e0b\uff09') + (unlocked(t) ? '' : ' \ud83d\udd12') + '</button>';
    h += '</div>';
    var tv = view, tierList = tiers[tv];
    h += '<p class="text-slate-400 text-sm" style="margin-bottom:10px">\u96dc\u9805\u7d20\u6750\u5206\u4e09\u968e\uff0c\u53ea\u80fd\u6253\u602a\u53d6\u5f97\uff08\u4e0d\u80fd\u8cb7\uff09\u3002\u5287\u60c5\u59d4\u8a17\u6bcf\u7ae0\u7d66\u4e00\u4ef6' + TIER[tv].n + '\u88dd\u5099\uff1b\u6b63\u5728\u6536\u7684\u59d4\u8a17\u7d20\u6750\uff0c\u4efb\u4f55\u5730\u65b9\u7684\u4e00\u822c\u602a\u90fd\u6709\u6a5f\u6703\u6389\uff08\u6536\u9f4a\u5c31\u4e0d\u518d\u6389\uff09\u3002\u8b80\u5b8c\u8a72\u7bc7\u5f8c\u958b\u653e\u5e38\u99d0\u59d4\u8a17\uff0c\u53ef\u4ee5\u4e00\u76f4\u63db\u3002\u734e\u52f5\u53ea\u62bd\u4f60\u7684\u8077\u696d\u80fd\u7a7f\u7684\u3002' + (tv === 3 ? '\u9ad8\u968e\u734e\u52f5\u662f\u300c\u6b98\u7f3a\u7684\u300d\u738b\u88dd\u4eff\u54c1\uff0c\u80fd\u529b\u53ea\u6709\u539f\u54c1\u7684\u4e00\u534a\u3002' : '') + '</p>';
    if (!unlocked(tv)) {
      h += '<div class="' + BOX + '"><b>' + esc(STORY[tv].t) + '</b><p class="text-slate-400 text-sm" style="margin-top:6px">\u8981\u5148\u8b80\u5b8c' + TIER[tv - 1].n + '\u7bc7' + (num(p.lv) < TIER[tv].lv ? '\uff0c\u4e26\u9054\u5230 Lv' + TIER[tv].lv + '\uff08\u76ee\u524d Lv' + num(p.lv) + '\uff09' : '') + '\u3002</p></div>';
    } else {
      var c = s.story[tv];
      if (c < 3) {
        var req = storyReq(tv, c), ok = enough(req);
        h += '<div class="' + BOX + '"><div class="text-amber-300 font-bold">' + esc(STORY[tv].t) + '\u3000\u7b2c ' + (c + 1) + '\uff0f3 \u7ae0\u300c' + esc(STORY[tv].ch[c][0]) + '\u300d</div>'
          + '<p class="text-sm" style="color:#e2d6bd;line-height:1.7;margin:8px 0">' + esc(STORY[tv].ch[c][1]) + '</p>' + reqList(req)
          + '<button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-5 font-bold" onclick="AFK_JUNKQ.story(' + tv + ')"' + (ok ? '' : ' disabled') + '>\u4ea4\u4ed8\uff08\u7372\u5f97\u4e00\u4ef6' + TIER[tv].n + '\u88dd\u5099\uff09</button></div>';
      } else {
        var b = bounty(tv), okb = enough(b.req), wait = Math.max(0, REROLL_MS - (Date.now() - num(b.rerollAt)));
        h += '<div class="' + BOX + '"><div class="text-amber-300 font-bold">' + TIER[tv].n + '\u5e38\u99d0\u59d4\u8a17\u3000<span class="text-slate-400 text-sm">\u5df2\u5b8c\u6210 ' + num(s.done[tv]) + ' \u6b21</span></div>'
          + '<p class="text-sm text-slate-400" style="margin:6px 0">' + esc(STORY[tv].t) + ' \u5df2\u8b80\u5b8c\u3002\u585e\u52d2\u65af\u9084\u5728\u6574\u7406\u300a\u4e9e\u4e01\u62fe\u907a\u9304\u300b\uff0c\u9700\u8981\u66f4\u591a\u540c\u968e\u7684\u7d20\u6750\u3002</p>' + reqList(b.req)
          + '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-5 font-bold" onclick="AFK_JUNKQ.bounty(' + tv + ')"' + (okb ? '' : ' disabled') + '>\u4ea4\u4ed8\uff08\u96a8\u6a5f\u4e00\u4ef6' + TIER[tv].n + '\u88dd\u5099\uff09</button>'
          + '<button class="btn" onclick="AFK_JUNKQ.reroll(' + tv + ')"' + (wait ? ' disabled title="' + Math.ceil(wait / 60000) + ' \u5206\u9418\u5f8c\u53ef\u4ee5\u63db"' : '') + '>\u63db\u4e00\u5f35\u59d4\u8a17' + (wait ? '\uff08' + Math.ceil(wait / 60000) + ' \u5206\uff09' : '') + '</button></div></div>';
      }
    }
    
    var have = tierList.filter(function (id) { return count(id) > 0; }).length;
    h += '<details class="' + BOX + '"><summary class="cursor-pointer font-bold">' + TIER[tv].n + '\u7d20\u6750\u6536\u96c6\u9032\u5ea6\u3000<span class="text-slate-400 text-sm">' + have + '\uff0f' + tierList.length + ' \u7a2e</span></summary><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin-top:8px">'
      + tierList.map(function (id) { var n = count(id); return '<div class="flex items-center gap-2 text-sm" style="opacity:' + (n ? 1 : .55) + '">' + icon(id) + '<span class="min-w-0" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(DB.items[id].n) + ' <b class="' + (n ? 'text-green-400' : 'text-slate-500') + '">' + n.toLocaleString() + '</b></span></div>'; }).join('')
      + '</div></details>';
    div.innerHTML = h;
  }
  var redraw = function () { var c = document.getElementById('interaction-content'), nm = document.getElementById('interaction-npc-name'); if (c && nm && nm.innerText === NAME) render(c); };
  var open = function () { if (!on()) return; if (typeof openTownFloatWindow === 'function') openTownFloatWindow(NAME, TITLE, render); };

  
  var addNpc = function () { var town = DB.towns[TOWN]; if (!town) return; town.npcs = town.npcs || []; if (!town.npcs.some(function (x) { return x.id === NPC; })) town.npcs.push({ id: NPC, n: NAME, title: TITLE, type: 'shop', d: '\u6234\u8457\u539a\u773c\u93e1\u7684\u5b78\u8005\uff0c\u6b63\u5728\u5beb\u4e00\u672c\u8a18\u9304\u5192\u96aa\u8005\u907a\u7269\u7684\u66f8\u3002\u7528\u96dc\u9805\u7d20\u6750\u63db\u88dd\u5099\uff0c\u9084\u6709\u4e00\u6bb5\u6c92\u8aaa\u5b8c\u7684\u6545\u4e8b\u3002' }); };
  var removeNpc = function () { var town = DB.towns[TOWN]; if (town && town.npcs) town.npcs = town.npcs.filter(function (x) { return x.id !== NPC; }); };
  if (on()) addNpc();
  if (typeof W.interactNPC === 'function') {
    var oI = W.interactNPC;
    W.interactNPC = function (id) { if (id === NPC) { if (on()) open(); return; } return oI.apply(this, arguments); };
  }
  if (T && typeof T.set === 'function') { var oSet = T.set; T.set = function (id) { var r = oSet.apply(this, arguments); if (id === 'junkquest' || id === 'ttmi-items') { if (on()) addNpc(); else removeNpc(); } return r; }; }
  try { loadTiers(); loadPools()[3].forEach(makeWeak); } catch (e) {}

  W.AFK_JUNKQ = { view: function (t) { view = Math.max(1, Math.min(3, Number(t) || 1)); redraw(); }, story: turnStory, bounty: turnBounty, reroll: reroll, open: open,
    tiers: function () { return loadTiers(); }, pools: availablePools, storyReq: storyReq, state: st };
})();

}catch(e){try{console.error("[pack] afk-junkquest.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, physical = [], allyFlagsByActor = new WeakMap(), earlyFlags = new WeakMap(), qiguFlagsByActor = new WeakMap();
  function enabled() { return !!W.AFK_RELIC_RUNTIME && (!W.AFK_TOGGLES || W.AFK_TOGGLES.enabled('relicfx')); }
  function runtime() { return W.AFK_RELIC_RUNTIME; }
  function owner() { return typeof player !== 'undefined' ? player : null; }
  function number(v, fallback) { return Number.isFinite(Number(v)) ? Number(v) : (fallback || 0); }
  function hp(x) { return x ? Math.max(0, number(x.curHp == null ? x.hp : x.curHp)) : 0; }
  function alive(x) { return !!x && hp(x) > 0 && !x._dead && !x.dead; }
  function mainWeapon(a) { a = a || owner(); return a && a.eq && a.eq.wpn && DB.items[a.eq.wpn.id]; }
  function key(d) { return d && (d.relicSourceId || d.relicBase); }
  function equipped(d) { return !!(d && d.relicCatalogId && d.relicCatalogId <= 131); }
  function mastery(k, a) { return a && a !== owner() && typeof allyHasMastery === 'function' ? allyHasMastery(a,k) : typeof hasMastery === 'function' && hasMastery(k); }
  function current() { return physical[physical.length - 1] || null; }
  
  function allyEleMult(a, ele, t) { var m = elementCounterMult(ele, t.e); return typeof W.wpnEleMult === 'function' ? W.wpnEleMult(m, a, a && a.eq && a.eq.wpn, t.e) : m; }
  function source(d, a) {
    a = a || owner(); var k = key(d), r = runtime();
    var found = r && r.sources(a).find(function (s) { return s.key === k; });
    return found || { key: k, sourceId: k, catalogId: d.relicCatalogId, def: d, item: d,
      stage: number(d.relicWeaponStage), n: number(d.relicPlus), asc: d.relicAsc == null ? null : d.relicAsc };
  }
  function context(d, target, origin, extra) {
    d=d||{};
    var a = extra && extra.actor || owner(), s = source(d, a), r = runtime(), act = r.action();
    return Object.assign({ actor: a, target: target, item: d, source: d, weapon: d,
      sourceId: s.key, catalogId: s.catalogId, stage: s.stage, n: s.n, asc: s.asc,
      channelKey: s.key, origin: origin, actionId: act && act.id, targetHpBefore: hp(target),
      hpBefore: hp(a), element: d.ele || 'none', kind: d.ranged ? 'ranged' : 'melee',
      damageType: 'physical', main: origin === 'normal' || origin === 'auto', direct: true }, extra || {});
  }
  function weaponEvent(event, c) {
    var r = runtime();
    if (r.weaponEvent) return r.weaponEvent(event, c);
    return r.dispatch(event, c, source(c.weapon || c.item, c.actor));
  }
  function withAction(d, target, origin, fn, actor) {
    var r = runtime(), previous = r.action(), c = context(d, target, origin, {actor:actor||owner()});
    var a = r.nextAction(actor||owner(), origin); a.context = c; a.source = key(d); c.actionId = a.id;
    a.gm = !!(previous && previous.gm); a.gmSources = previous && previous.gmSources; a.gmOriginalEquipment=previous&&previous.gmOriginalEquipment; a.gmRoot=previous&&(previous.gmRoot||previous);a.gmArmor=previous&&previous.gmArmor; if(a.gm&&previous.seen)a.seen=previous.seen;
    a.generated = origin !== 'normal' && origin !== 'auto';a.reflection=!!(previous&&previous.reflection||r.context()&&r.context().origin==='reflection');if(a.reflection)c.origin='reflection';
    r.setAction(a);
    try { return fn(c, a); } finally { r.finishAction(a); r.setAction(previous); }
  }
  function runDamage(target, amount, d, origin, extra) {
    if (!enabled() || !alive(target) || !alive(extra && extra.actor || owner())) return 0;
    var r = runtime();
    return r.api.damage(target, Math.max(0, number(amount)), Object.assign({ actor: owner(),
      source: key(d), ascended: d.relicAsc != null, origin: origin, element: d.ele || 'none',
      type: 'physical', reflect: true, react: true, snapshot: true, settle: true }, extra || {}));
  }
  function targets() { return runtime().api.targets().filter(alive); }
  function pick(t) { return alive(t) ? t : targets()[0]; }
  function log(label, t, n) {
    if (typeof logCombat === 'function' && n > 0) logCombat('\u3010' + label + '\u3011\u5c0d ' + (t.n || '\u6575\u4eba') + ' \u9020\u6210 ' + Math.floor(n) + ' \u9ede\u50b7\u5bb3\u3002', 'player-special');
  }
  function wrap(name, make) {
    if (typeof W[name] !== 'function') return;
    var original = W[name]; W[name] = make(original); W[name]._relicWeaponBridge = true;
  }
  function procHeal(a,n,d) {
    if(enabled()&&equipped(d))return runtime().procHeal(a,n,key(d));
    if(!alive(a))return 0;var field=a.curHp==null?'hp':'curHp',got=Math.max(0,Math.min(n,(a.mhp||a.hp)-hp(a)));a[field]+=got;return got;
  }
  function healingSpell(a,d,hit) {
    if(!enabled()||!equipped(d)||!d.procHealSkill)return false;
    if(!hit||!alive(a)||Math.random()*100>=(d.procHealSkill.rate||5))return true;
    var sk=DB.skills[d.procHealSkill.skId];if(!sk)return true;
    var rows=(typeof healBeneficiaries==='function'?healBeneficiaries():runtime().api.team()).filter(alive).map(function(x){return {actor:x,amount:rollHealingSpell(sk,a.d,a,x)};});
    runtime().api.healGroup(rows,{owner:a,source:key(d),cd:10});return true;
  }
  
  function spellMr(a,d,skillId,value) {
    if(!enabled()||!equipped(d))return value;
    var act=runtime().action();
    return d.relicSpellIgnoreMr&&skillId==='sk_vampire'||d.qiguIgnoreMr&&skillId==='@qigu'||act&&act.context&&act.context.ignoreMr?0:value;
  }
  function spellFlatReduction(a,d,skillId,value) {
    if(!enabled()||!equipped(d))return value;
    if(d.relicMainTrue&&skillId==='@qigu')return 0;
    if(d.relicCatalogId===123&&skillId==='sk_hell_fang')return value*(1-[0,.25,.5,.5,1][d.relicWeaponStage||0]);
    return value;
  }
  function qiguCoef(a,d,t,ele) {
    if(enabled()&&d&&d.relicMainTrue)return magicDamageCoef(a.d,0,weaponMagicTier(d));
    return weaponMagicDamageCoef(a.d,d,t,ele);
  }
  function qiguFlags(a,t,d) {
    var act=runtime().action(),old=qiguFlagsByActor.get(a);
    if(old&&old.target===t&&old.weapon===d&&old.action===(act&&act.id))return old.flags;
    var c=physicalFlags(a,t,d,'normal',false);c.kind='magic';c.damageType=d.relicMainTrue?'true':'magic';c.main=true;c.critical=!!c.forceCritical;c.heavy=!!c.forceHeavy;
    qiguFlagsByActor.set(a,{target:t,weapon:d,action:act&&act.id,flags:c});return c;
  }
  function qiguCritMult(a,t,d) {
    if(!enabled()||!runtime().sources(a).length)return 1;
    return qiguFlags(a,t,d).forceCritical?1+number(a.d.magicCritDmg)/100:1;
  }
  function qiguRoll(a,t,d,dice) {
    if(!enabled()||!runtime().sources(a).length)return roll(1,dice);
    var c=qiguFlags(a,t,d);return c.forceHeavy?weaponRoll(dice,true,d):roll(1,dice);
  }
  function qiguBefore(a,t,amount,d) {
    if(!enabled()||!equipped(d))return amount;
    var c=qiguFlags(a,t,d),r=runtime();c.damage=amount;c.snapshot=amount;c.now=typeof state!=='undefined'?state.ticks/10:0;
    
    return r.beforeHit(a,t,amount,d,{relicFlags:c,element:c.element,damageType:c.damageType,main:true,ranged:false,origin:'normal'});
  }
  function magicStrikeChance(a,d) {
    return enabled()&&d&&d.relicMagicStrikeRate!=null?d.relicMagicStrikeRate/100:number(a.d&&a.d.str)/60;
  }
  function combo(a,t,full) {
    var d=mainWeapon(a);if(!alive(a)||!alive(t))return 0;
    return withAction(d,t,'combo',function(c){
      var r=a===owner()?getPhysicalDmg(t.s==='L'?d.dmgL:d.dmgS,t,d,null,false,false,false,full&&!!d.comboForceCrit):allyStrikeRoll(a,t,{forceCrit:full&&!!d.comboForceCrit});
      if(!r.hit)return 0;
      var n=r.dmg;
      if(a===owner()){
        if(a.buffs&&a.buffs.sk_dark_burn>0&&Math.random()<.3)n*=1.5;
        if(a.buffs&&a.buffs.sk_dark_double>0){var tags=getWeaponTags(a.eq.wpn.id);if((tags.indexOf('\u96d9\u5200')>=0||tags.indexOf('\u92fc\u722a')>=0)&&Math.random()*100<10+(a.lv>=45?Math.floor((a.lv-45)/5):0))n*=2;}
      }else n*=allyEleMult(a,r.element||d.ele||'none',t)*royalAllyMult();
      n=Math.max(1,Math.floor(n*(full?(a._setShadow5?2:1):(a._setShadow5?1:.5))));
      c.damage=c.snapshot=n;c.critical=!!r.crit;c.heavy=!!r.heavy;c.main=false;c.element=r.element||d.ele||'none';
      c.actualDamage=runDamage(t,n,d,'combo',{actor:a,element:c.element});
      if(!alive(a))return c.actualDamage;
      if(r.crit&&typeof grantCritFuryHaste==='function')grantCritFuryHaste(a,d);
      if(alive(t)&&typeof wearHardSkin==='function')wearHardSkin(t,a.eq.wpn.id,r.heavy,false,true,a.classicMode);
      if(full&&d.mpOnComboHit)runtime().api.mp(a,d.mpOnComboHit);
      weaponEvent('combo',c);log('\u96d9\u64ca',t,c.actualDamage);return c.actualDamage;
    },a);
  }
  wrap('procCombo',function(native){return function(t,full){return enabled()&&equipped(mainWeapon())?combo(owner(),t,full):native.apply(this,arguments);};});
  wrap('allyComboAttack',function(native){return function(a,t,full){return enabled()&&equipped(mainWeapon(a))?combo(a,t,full):native.apply(this,arguments);};});

  
  function hitRoll(first, d) {
    var c = current(); if (!enabled() || !c || c.probe || c.forced) return first;
    var rolls = Math.max(1, number(c.flags.heavyRolls || d && d.relicHeavyRolls, 1));
    var threshold = d && d.eff === 'crush' ? 19 - Math.round(number(d.heavyRatePct) / 5) : 20;
    for (var i = 1; i < Math.min(10, rolls); i++) if (roll(1, 20) >= threshold) return 20;
    return first;
  }
  function grazeHeavy(graze, d) {
    if (!enabled() || !graze || !d || !d.relicGrazeCanHeavy) return false;
    return roll(1, 20) >= (d.eff === 'crush' ? 19 - Math.round(number(d.heavyRatePct) / 5) : 20);
  }
  function weaponRoll(value, heavy, d) {
    return enabled() && heavy && d && d.relicHeavyWeaponMult ? value * d.relicHeavyWeaponMult : value;
  }
  function flatReduction(target, d, value) {
    if(!enabled())return value;
    value=Math.max(0,value-(runtime().statusValue?runtime().statusValue(target,'flatReductionDown'):0));
    var c = current(); if (!c) return value;
    return c.ignoreFlat || c.flags.ignoreFlatReduction || c.flags.damageType === 'true' ? 0 : value;
  }
  function counterElementMult(d, target, value) {
    if (enabled() && d && d.relicCounterElementMult && d.counterEles && d.counterEles.indexOf(target.e) >= 0) return Math.max(value, d.relicCounterElementMult);
    return value;
  }
  function affix(original) {
    var c = current(); return enabled() && c && c.flags.element ? Object.assign({}, original || {}, { ele: c.flags.element }) : original;
  }
  function physicalFlags(a, t, d, origin, probe) {
    d=d||{};var r = runtime(), act = r.action(), c, early=earlyFlags.get(a);
    if(!probe&&early&&early.target===t&&early.weapon===d&&early.action===(act&&act.id)){c=early.flags;earlyFlags.delete(a);}
    else if (!probe && (origin === 'normal' || origin === 'auto') && !(act && (act.noProc || act.context && act.context.skillId))) c = r.attackFlags(a, t, d, origin);
    else c = context(d, t, origin, { actor:a, main: false });
    c.forceHit = !!(c.forceHit || d.relicAlwaysHit);
    c.forceHeavy = !!(c.forceHeavy || d.relicForceHeavy);
    if (d.relicMainTrue && c.main) c.damageType = 'true';
    if (d.relicHeavyWeaponElement && c.forceHeavy) c.element = d.relicHeavyWeaponElement;
    if (d.relicCatalogId === 53 && d.relicWeaponStage >= 3 && number(r.state(t, key(d)).sharpen) >= 10) c.ignoreFlatReduction = true;
    if (act && act.context && act.context.ignoreFlatReduction) c.ignoreFlatReduction = true;
    if (c.element === (d.ele || 'none') && typeof getWpnEle === 'function') c.element = getWpnEle(a.eq && a.eq.wpn,d,a) || c.element;
    return c;
  }
  function earlySureHit(a,t) {
    if(!enabled()||!runtime().sources(a).length)return false;
    var d=mainWeapon(a)||{},act=runtime().action(),c=physicalFlags(a,t,d,'normal',false);
    earlyFlags.set(a,{target:t,weapon:d,action:act&&act.id,flags:c});return !!(c.forceHit||c.forceHeavy);
  }
  wrap('playerAttack',function(native){return function(){
    var a=owner(),d=mainWeapon(a)||{};if(!enabled()||!runtime().sources(a).length)return native.apply(this,arguments);
    var self=this,args=arguments,act=runtime().action();
    try{return act?native.apply(self,args):withAction(d,null,'normal',function(){return native.apply(self,args);},a);}
    finally{earlyFlags.delete(a);}
  };});
  function physicalResult(result, c, d) {
    if (!result) return result;
    result.relicFlags = Object.assign({}, c); result.relicGuaranteed = !!c.relicGuaranteed;
    result.targetHpBefore = c.targetHpBefore; result.element = c.element || d.ele || 'none';
    result.damageType = c.damageType || 'physical'; result.origin = c.origin;
    result.main = c.main; result.doubleBlade = !!result.dualx2;
    if (result.dualx2 && d.relicDoubleBladeMult) result.dmg = Math.max(1, result.dmg / 2 * d.relicDoubleBladeMult);
    return result;
  }
  wrap('getPhysicalDmg', function (native) { return function () {
    var args = Array.prototype.slice.call(arguments), d = args[2]||{}, a = owner();
    if (!enabled() || !a || !runtime().sources(a).length) return native.apply(this, args);
    var r = runtime(), previousAction = r.action(), temporaryAction = !previousAction;
    if (temporaryAction) r.setAction(r.nextAction(a, 'normal'));
    var act = r.action(), origin = act.nativeOrigin || act.origin || 'normal', probe = !!args[10];
    var c = physicalFlags(a, args[1], d, origin, probe), oldExtraHit = a.d.extraHit;
    var oldCalc = act.calculatingPhysical, wasForced = !!(args[4] || args[5] || args[6]);
    var stack = { flags: c, weapon: d, target: args[1], probe: probe, forced: wasForced,
      ignoreFlat: !!(act.context && (act.context.damageType === 'true' || act.context.ignoreFlatReduction)) };
    if (!probe) {
      if (origin !== 'counter') args[4] = args[4] || c.forceHeavy;
      args[6] = args[6] || c.forceHit; args[7] = args[7] || c.forceCritical;
      a.d.extraHit = number(oldExtraHit) + number(c.hitBonus) + Math.floor(number(a.lv, 1) / number(d.relicLevelDiv, 1)) * number(d.relicLevelHit);
      if (a.buffs && a.buffs.haste > 0 && d.hasteStrike && d.relicHasteStrikeHit) a.d.extraHit += d.relicHasteStrikeHit - 30;
    }
    physical.push(stack); act.calculatingPhysical = true;
    try { return physicalResult(native.apply(this, args), c, d); }
    finally { physical.pop(); a.d.extraHit = oldExtraHit; act.calculatingPhysical = oldCalc; if (temporaryAction) r.setAction(previousAction); }
  }; });

  function allyFlags(a,t,d) {
    if (!enabled() || !runtime().sources(a).length) return {};
    var c=physicalFlags(a,t,d,'normal',false); allyFlagsByActor.set(a,{target:t,weapon:d,flags:c}); return c;
  }
  function allyResultFlags(a,t,d) {
    var old=allyFlagsByActor.get(a); return old&&old.target===t&&old.weapon===d?old.flags:{};
  }
  function allyHitBonus(a,d,flags) {
    if(!enabled()||!d)return 0;
    var n=number(flags&&flags.hitBonus)+Math.floor(number(a.lv,1)/number(d.relicLevelDiv,1))*number(d.relicLevelHit);
    if(a.buffs&&a.buffs.haste>0&&d.hasteStrike&&d.relicHasteStrikeHit)n+=d.relicHasteStrikeHit-30;
    return n;
  }
  function allyHitRoll(first,d,flags) {
    if(!enabled())return first;
    var c={flags:flags||{},weapon:d,probe:false,forced:false}; physical.push(c);
    try{return hitRoll(first,d);}finally{physical.pop();}
  }
  function allyFlatReduction(a,t,d,value) {
    if(!enabled())return value;var c=allyResultFlags(a,t,d),act=runtime().action();
    if(c.ignoreFlatReduction||c.damageType==='true'||d&&d.relicMainTrue||act&&act.context&&(act.context.ignoreFlatReduction||act.context.damageType==='true'))return 0;
    return flatReduction(t,d,value);
  }
  function allyDoubleDamage(amount,d,yes) { return enabled()&&yes&&d&&d.relicDoubleBladeMult?amount*d.relicDoubleBladeMult/2:amount; }
  function allyMiss(a,t,d) { if(enabled())runtime().dispatch('miss',Object.assign({},allyResultFlags(a,t,d),{actor:a,target:t,weapon:d,channelKey:key(d),main:true,origin:'normal',damage:0})); }
  function deferPhysicalMark(a,t,element) { return enabled()?1:consumeWetMult(t,element); }
  wrap('allyAttackOnce',function(native){return function(a){
    var d=mainWeapon(a)||{};if(!enabled()||!runtime().sources(a).length)return native.apply(this,arguments);
    var self=this,args=arguments,old=allyFlagsByActor.get(a);
    try{return withAction(d,null,'normal',function(){return native.apply(self,args);},a);}
    finally{if(old)allyFlagsByActor.set(a,old);else allyFlagsByActor.delete(a);}
  };});
  wrap('allyStrikeRoll',function(native){return function(a,t,opts){
    var d=opts&&opts.wpnInst?DB.items[opts.wpnInst.id]:mainWeapon(a);if(!enabled()||!equipped(d))return native.apply(this,arguments);
    var act=runtime().action(),origin=act&&act.origin||'proc',c=physicalFlags(a,t,d,origin,!!(opts&&opts.probe)),old=a.d.extraHit;
    opts=Object.assign({},opts||{});if(!opts.noHeavy)opts.forceHeavy=opts.forceHeavy||c.forceHeavy;
    opts.forceHit=opts.forceHit||c.forceHit;opts.forceCrit=opts.forceCrit||c.forceCritical;
    var stack={flags:c,weapon:d,target:t,probe:!!opts.probe,forced:!!(opts.forceHeavy||opts.forceHit),ignoreFlat:!!(act&&act.context&&(act.context.ignoreFlatReduction||act.context.damageType==='true'))};
    a.d.extraHit=number(old)+allyHitBonus(a,d,c);physical.push(stack);
    try{return physicalResult(native.call(this,a,t,opts),c,d);}finally{physical.pop();a.d.extraHit=old;}
  };});

  function counterChance(a, kind, fallback) {
    var d = mainWeapon(a); if (!enabled() || !d) return fallback == null ? .5 : fallback;
    if (d.relicNoCounter) return 0;
    var value = kind === 'iai' ? d.relicIaiRate : d.relicCounterRate;
    return value == null ? (fallback == null ? .5 : fallback) : Math.max(0, Math.min(1, value / 100));
  }
  function counterReady(a, kind, blocked) {
    var d = mainWeapon(a); if (enabled() && d && d.relicNoCounter) return false;
    return !!blocked || mastery('k_counter',a) || Math.random() < counterChance(a, kind, .5);
  }
  function counter(t, isIai, actor) {
    var a = actor || owner(), d = mainWeapon(a), r = runtime(), origin = isIai ? 'iai' : 'counter';
    if (!alive(a) || a.classicMode || !alive(t) || d.relicNoCounter) return;
    return withAction(d, t, origin, function (c, act) {
      var count = Math.max(1, Math.min(10, number(isIai ? d.relicIaiCount : d.relicCounterCount, 1))), dealt = 0;
      for (var i = 0; i < count && alive(a) && alive(t); i++) {
        var flags = context(d, t, origin, { actor:a, damage: 1, snapshot: 1, main: false, barrier: !!(a.buffs && a.buffs.sk_counter_barrier > 0) });
        if (isIai && d.relicIaiIgnoreFlat) flags.ignoreFlatReduction = true;
        if (!isIai && d.relicCounterTrue) flags.damageType = 'true';
        weaponEvent('beforeCounter', flags); act.context = flags;
        var dice = t.s === 'L' ? d.dmgL : d.dmgS;
        var crit=mastery('k_counter',a)||!!(isIai&&d.iaiCrit);
        var res = a===owner()?getPhysicalDmg(dice,t,d,null,false,!isIai,isIai,crit):_allyStrikeWithIllu(a,t,{forceHit:true,noHeavy:!isIai,forceCrit:crit});
        var ratio = isIai ? (mastery('k_counter',a) ? 1.3 : 1) : (mastery('k_counter',a) ? .65 : .5);
        var tags = typeof getWeaponTags === 'function' ? getWeaponTags(a.eq.wpn.id) : [];
        if (flags.barrier && (isIai ? tags.indexOf('\u6b66\u58eb\u5200') >= 0 : tags.indexOf('\u55ae\u624b\u528d') >= 0 || d.counterBarrierX2 || d.relicCounterBarrierMult)) ratio *= d.relicCounterBarrierMult || 2;
        ratio *= number(isIai ? d.relicIaiDamageMult : d.relicCounterDamageMult, 1);
        if (!isIai && d.relicCounterStepAdd) ratio *= 1 + i * d.relicCounterStepAdd;
        var amount = Math.max(1, Math.floor(res.dmg * ratio * flags.damage));
        c = Object.assign(flags, { damage: amount, snapshot: amount, critical: !!res.crit, heavy: !!res.heavy, element: res.element || d.ele || 'none' });
        c.actualDamage = runDamage(t, amount, d, origin, { actor:a, type: c.damageType, element: c.element });
        dealt += c.actualDamage;
        if (!alive(a)) break;
        if (alive(t) && typeof wearHardSkin === 'function') wearHardSkin(t, null, !!(isIai && res.heavy), false, mastery('k_counter',a));
        weaponEvent('counter', c); log(isIai ? '\u5c45\u5408' : '\u53cd\u64ca', t, c.actualDamage);
      }
      return dealt;
    },a);
  }
  ['procCounter', 'procIai'].forEach(function (name) { wrap(name, function (native) { return function (t) {
    if (!enabled() || !equipped(mainWeapon())) return native.apply(this, arguments);
    return counter(t, name === 'procIai');
  }; }); });
  ['allyReactCounter','allyReactIai'].forEach(function(name){wrap(name,function(native){return function(t,blocked){
    if(!enabled()||!owner()||!owner().allies)return native.apply(this,arguments);
    var allies=GiranPartyView.combatAllies(owner()),selected=allies.filter(function(x){return equipped(mainWeapon(x));}),isIai=name==='allyReactIai';
    if(!selected.length)return native.apply(this,arguments);
    native.call(this,t,blocked,allies.filter(function(x){return !equipped(mainWeapon(x));}));
    selected.forEach(function(x){
      if(!alive(x)||x._downed||x.classicMode||!alive(t))return;
      var d=mainWeapon(x),tags=getWeaponTags(x.eq.wpn.id),shield=x.eq.shield&&!(typeof _isArmguard==='function'&&_isArmguard(x.eq.shield));
      if(isIai){if(shield||tags.indexOf('\u6b66\u58eb\u5200')<0)return;}
      else{if(!(tags.indexOf('\u55ae\u624b\u528d')>=0||x.buffs&&x.buffs.sk_counter_barrier>0&&d.w2h))return;if(tags.indexOf('\u6b66\u58eb\u5200')>=0&&!shield)return;}
      if(counterReady(x,isIai?'iai':'counter',!isIai&&blocked))counter(t,isIai,x);
    });
  };});});

  function magicStrike(t, spread, actor) {
    var a = actor || owner(), d = mainWeapon(a); if (!alive(a) || !alive(t)) return 0;
    return withAction(d, t, 'magicStrike', function (c) {
      var res = a===owner()?getPhysicalDmg(t.s === 'L' ? d.dmgL : d.dmgS, t, d, null, true):_allyStrikeWithIllu(a,t,{forceHeavy:true});
      if(a!==owner())res.dmg*=allyEleMult(a,res.element||d.ele||'none',t)*royalAllyMult();
      c.damage = c.snapshot = res.dmg; c.critical = !!res.crit; c.heavy = true; c.main = false;
      weaponEvent('beforeSkill', c); c.snapshot = c.damage;
      c.actualDamage = runDamage(t, c.damage, d, 'magicStrike', { actor:a, element: res.element });
      if (alive(a)) weaponEvent('magicStrike', c); log(spread ? '\u64f4\u6563\u9b54\u64ca' : '\u9b54\u64ca', t, c.actualDamage);
      if (!spread && alive(a) && mastery('m_strike',a)) targets().forEach(function (x) { if (alive(a)) magicStrike(x, true,a); });
      return c.actualDamage;
    },a);
  }
  wrap('_allyMagicStrikeHit',function(native){return function(a,t,inst,d){return enabled()&&equipped(d)?magicStrike(t,false,a):native.apply(this,arguments);};});
  wrap('procMagicStrike', function (native) { return function (t, spread) {
    return enabled() && equipped(mainWeapon()) ? magicStrike(t, spread) : native.apply(this, arguments);
  }; });
  wrap('magicStrikeProc', function (native) { return function (t) {
    var a = owner(), d = mainWeapon(a); if (!enabled() || !equipped(d)) return native.apply(this, arguments);
    if (!a || a.classicMode || !(d.eff === 'magicstrike' || d.relicMagicStrike)) return;
    var chance = d.relicMagicStrikeRate == null ? number(a.d.str) / 60 : d.relicMagicStrikeRate / 100;
    if (Math.random() < chance) { var x = pick(t); if (x) return magicStrike(x, false); }
  }; });

  function boneLayers(target, d, add) {
    var cap = enabled() && d && d.relicBoneCap || 10;
    target._bonespike = Math.min(cap, number(target._bonespike) + number(add, 1)); return target._bonespike;
  }
  function boneBurst(target, result, d, actor) {
    if (!enabled() || !d || !d.bonespike || !alive(target) || !target._bonespike) return false;
    var count = target._bonespike, cap = d.relicBoneCap || 10;
    if (d.relicBoneCritOrFull && !result.crit && count < cap) return true;
    target._bonespike = 0;
    var n = runDamage(target, count * (d.relicBoneUnit || 20), d, 'bone', { actor:actor||owner(), type: d.relicBoneTrue ? 'true' : 'physical', element: 'none', react: false, settle: false });
    log('\u9aa8\u523a\u7206\u88c2', target, n); return true;
  }
  function rapidfire(a,arrowData,forced,classicOk) {
    var d=mainWeapon(a);if(!alive(a)||a.classicMode&&!classicOk||!d.rapidfire||!forced&&roll(1,100)>d.rapidfire)return 0;
    var baseMax=mastery('e_rapid',a)?5:3,count=d.rapidCount?(d.rapidFixed?d.rapidCount:roll(1,Math.max(baseMax,d.rapidCount))):d.rapidMax?baseMax:roll(1,baseMax);
    return withAction(d,null,'rapidfire',function(c){
      if(d.rapidTrue)c.damageType='true';var total=0;
      for(var i=0;i<Math.min(50,count)&&alive(a);i++){
        var pool=targets();if(!pool.length)break;var t=pool[Math.floor(Math.random()*pool.length)],dice=t.s==='L'?d.dmgL:d.dmgS;
        if(arrowData)dice+=t.s==='L'?arrowData.dmgL||0:arrowData.dmgS||0;
        var res=a===owner()?getPhysicalDmg(dice,t,d,arrowData):allyStrikeRoll(a,t,{});if(!res.hit)continue;
        var ratio=a._setGale5?(mastery('e_rapid',a)?1:.8):mastery('e_rapid',a)?.5:.3;if(d.rapidArrowPct)ratio=Math.max(ratio,d.rapidArrowPct/100);
        var amount=Math.max(1,Math.floor(res.dmg*ratio));if(a!==owner())amount=Math.max(1,Math.floor(amount*allyEleMult(a,res.element||d.ele||'none',t)*royalAllyMult()));
        var actual=runDamage(t,amount,d,'rapidfire',{actor:a,type:d.rapidTrue?'true':'ranged',element:res.element,kind:'ranged'});total+=actual;
        if(!alive(a))break;if(d.bonespike&&alive(t))boneLayers(t,d,1);log('\u9023\u5c04',t,actual);
        if(a===owner()&&typeof moonburstProc==='function')moonburstProc(t);else if(d.eff==='moonburst'&&Math.random()<.08&&typeof allyProcMoonburst==='function')allyProcMoonburst(a,pick(t));
      }return total;
    },a);
  }
  wrap('rapidfireProc',function(native){return function(arrow,forced,classicOk){return enabled()&&equipped(mainWeapon())?rapidfire(owner(),arrow,forced,classicOk):native.apply(this,arguments);};});
  wrap('allyRapidfire',function(native){return function(a,forced,classicOk){return enabled()&&equipped(mainWeapon(a))?rapidfire(a,null,forced,classicOk):native.apply(this,arguments);};});

  function pierceTargets(indices, d, target, result, actor) {
    if (!enabled()) return indices;
    var count = result && result.relicFlags && result.relicFlags.pierceCount || d && d.relicPierceCount;
    if (!count) count = mastery('k_pierce',actor) ? indices.length : 1;
    var pool = indices.slice(), out = [];
    while (pool.length && out.length < count) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    return out;
  }
  function pierceDamage(amount, d, result) {
    if (!enabled()) return amount;
    var base = result && number(result.relicSnapshot || result.snapshot);
    if (base > 0 && result.dmg > 0) amount *= base / result.dmg;
    return Math.max(1, Math.floor(amount * number(d && d.relicPierceMult, 1)));
  }
  function pierceHit(target, amount, d, result, actor) {
    actor=actor||owner();
    return withAction(d, target, 'pierce', function (c) {
      c.snapshot = c.damage = amount; c.heavy = !!result.heavy; c.critical = !!result.crit;
      c.actualDamage = runDamage(target, amount, d, 'pierce', { actor:actor, settle: false });
      if (alive(actor)) weaponEvent('pierce', c); return c.actualDamage;
    },actor);
  }
  function cleaveDuration(d, fallback) { return enabled() && d && d.relicCleaveDuration ? d.relicCleaveDuration * 10 : fallback; }
  function cleaveSpeed(d, fallback) { return enabled() && d && d.relicCleavePct ? 1 / (1 + d.relicCleavePct / 100) : fallback; }
  function bluntTicks(d) { return enabled() && d && d.relicBluntSeconds ? d.relicBluntSeconds * 10 : 10; }
  function keepExpose(d) { return enabled() && !!(d && d.relicSlaughterKeepExpose); }
  function keepHaste(d) { return enabled() && !!(d && d.relicKeepHaste); }
  function hasStatus(target,kind) {
    return !!(target&&(enabled()?runtime().api.hasStatus(target,kind):target.st&&target.st[kind]>0));
  }
  wrap('magicAttrDefense',function(native){return function(target,ele){
    if(!enabled()||!target||!runtime().statusValue)return native.apply(this,arguments);
    var down=runtime().statusValue(target,ele+'ResistanceDown');if(!down)return native.apply(this,arguments);
    var field={earth:'resEarth',fire:'resFire',water:'resWater',wind:'resWind'}[ele];if(!field)return native.apply(this,arguments);
    var view=Object.assign({},target),stats=target.d?Object.assign({},target.d):view;stats[field]=number(stats[field])-down;if(target.d)view.d=stats;
    return native.call(this,view,ele);
  };});
  wrap('applyPlayerWeakExpose', function (native) { return function (target) {
    var d = mainWeapon(); if (!enabled() || !d || d.relicExposeChance == null) return native.apply(this, arguments);
    if (!alive(target) || !playerCanWeakExpose()) return;
    if (!(mastery('k_chainblade') || mastery('k_weakness')) && Math.random() * 100 >= d.relicExposeChance) return;
    target.weakExpose = Math.min(weakExposeMaxLayers(), number(target.weakExpose) + number(d.relicExposeLayers, 1));
  }; });
  wrap('effTwoHanded', function (native) { return function (d) { return enabled() && d && d.relicMandatoryTwoHand ? true : native.apply(this, arguments); }; });
  wrap('warriorDualWieldWpnOk', function (native) { return function (id) { return enabled() && DB.items[id] && DB.items[id].relicMandatoryTwoHand ? false : native.apply(this, arguments); }; });
  wrap('allyWarriorDualWieldWpnOk', function(native){return function(a,id){return enabled()&&DB.items[id]&&DB.items[id].relicMandatoryTwoHand?false:native.apply(this,arguments);};});
  wrap('playerAttackIntervalTicks', function (native) { return function () {
    var d = mainWeapon(); return enabled() && d && d.relicFixedAttackInterval ? Math.max(1, d.relicFixedAttackInterval * 10) : native.apply(this, arguments);
  }; });
  wrap('allyAttackIntervalTicks',function(native){return function(a){var d=mainWeapon(a);return enabled()&&d&&d.relicFixedAttackInterval?Math.max(1,d.relicFixedAttackInterval*10):native.apply(this,arguments);};});

  
  
  
  var weaponViews = new WeakMap(), teamView = null, NO_SOURCES = [];
  function weaponSources(a) {
    var list = runtime().sources(a); if (!list.length) return NO_SOURCES;
    var v = weaponViews.get(list);
    if (!v) { v = list.filter(function (s) { return s.catalogId <= 131; }); weaponViews.set(list, v); }
    return v;
  }
  
  var teamTick = { t: -1, out: null };
  function teamSources() {
    var live = typeof state !== 'undefined' && state && (state.inTick || state.ff), tk = live ? state.ticks : -1;
    if (live && teamTick.out && teamTick.t === tk) return teamTick.out;
    var out = teamSourcesNow();
    if (live) { teamTick.t = tk; teamTick.out = out; } else teamTick.out = null;
    return out;
  }
  function teamSourcesNow() {
    var r = runtime(), members = r.api.team(), n = members.length, lists = new Array(n), same = !!teamView && teamView.members.length === n;
    for (var i = 0; i < n; i++) { lists[i] = weaponSources(members[i]); if (same && (teamView.members[i] !== members[i] || teamView.lists[i] !== lists[i])) same = false; }
    if (same) return teamView.out;
    var out = []; for (var j = 0; j < n; j++) { var a = members[j]; lists[j].forEach(function (s) { out.push({ owner: a, source: s, def: s.def }); }); }
    teamView = { members: members, lists: lists, out: out }; return out;
  }
  function petBonus(p, field, team) {
    if (!enabled()) return 0; var n = 0, form = (p.form || '').replace(/^\u9ad8\u7b49/, '');
    (team || teamSources()).forEach(function (x) {
      var d = x.def, generic = d.relicPetStats, specific = d.relicPartnerStats && (d.relicPartnerStats[p.form] || d.relicPartnerStats[form]);
      n += number(generic && generic[field]);
      
      if (specific) n += field === 'hit' && x.owner === owner() ? 0 : number(specific[field]);
      else if (field === 'dmg' && d.partnerDmg) n += number(d.partnerDmg[p.form] || d.partnerDmg[form]);
    }); return n;
  }
  function companionDamageMult(a, companion) {
    if (!enabled()) return 1; var n = 1;
    var best = {}; teamSources().forEach(function (x) { var k=x.source.key; best[k]=Math.max(best[k]||1,number(x.def.relicCompanionDamageMult,1)); });
    Object.keys(best).forEach(function(k){n*=best[k];}); return n;
  }
  function companionIncoming(entity, damage, attacker, kind) {
    if (!enabled() || !entity || !(damage > 0)) return damage;
    var amount = damage, r = runtime();
    teamSources().forEach(function (x) {
      if (!x.def.relicCompanionDeathGuard) return;
      var st = r.state(x.owner, x.source.key), guards = st.bridgeCompanionGuards || (st.bridgeCompanionGuards = new WeakSet());
      if (guards.has(entity)) amount = 0;
      else if (amount >= hp(entity)) { guards.add(entity); amount = Math.max(0, hp(entity) - 1); }
    });
    return amount;
  }
  wrap('petGearBonus', function (native) { return function (p) {
    var d = native.apply(this, arguments); if (!enabled() || !d) return d;
    var team = teamSources();   
    d.dmg += petBonus(p, 'dmg', team); d.hit += petBonus(p, 'hit', team); return d;
  }; });
  wrap('petDerive', function (native) { return function (p) {
    var d = native.apply(this, arguments); if (!enabled() || !d) return d;
    d.dr += petBonus(p, 'dr'); var speed = 0;
    weaponSources(owner()).forEach(function (x) { speed += number(x.def.relicCompanionAttackSpeed); });
    if (speed) d.atkItv = Math.max(1, d.atkItv / (1 + speed / 100)); return d;
  }; });
  wrap('petMhpEff', function (native) { return function (p) { return native.apply(this, arguments) + (enabled() ? petBonus(p, 'mhp') : 0); }; });
  function magicBurst(d, burst, skill, spellTargets, actor) {
    if (!enabled() || !equipped(d) || d.relicMagicBurstRatio == null) return false;
    var a = actor || owner(); if (!alive(a) || a.classicMode || !(burst > 0)) return true;
    var ms = mastery('m_strike',a), aoe = skill.target === 'all' || spellTargets.length > 1;
    var chance = d.relicMagicBurstAlways ? 1 : ms ? number(a.d.str) / 60 : number(a.d.int) / (aoe ? 60 : 100);
    if (Math.random() >= chance) return true;
    if (ms) { var t = pick(spellTargets[0]); if (t) magicStrike(t, false,a); return true; }
    withAction(d, spellTargets[0], 'magicBurst', function () {
      var pool = targets(), portion = burst * d.relicMagicBurstRatio / (d.relicMagicBurstAll ? 1 : Math.max(1, pool.length));
      pool.forEach(function (t, i) {
        if (!alive(a)) return; var n = Math.max(1, Math.floor(portion * (typeof fragileMult === 'function' ? fragileMult(t) : 1)));
        if(a!==owner()){n*=royalAllyMult();if(typeof _allyIllusionMagicDmg==='function')n=_allyIllusionMagicDmg(a,n,i===0);}else if(typeof illusionMagicDmg==='function')n=illusionMagicDmg(n,true,i===0);
        log('\u9b54\u7206', t, runDamage(t, n, d, 'magicBurst', { actor:a, type: 'magic', element: 'none', react: false }));
      });
    },a); return true;
  }
  function dualSpell(target, d, parts, multiplier, generated, actor) {
    var a=actor||owner();if (!enabled() || !alive(target)||!alive(a)) return 0;
    return withAction(d, target, 'proc', function (c) {
      c.skillName = '\u71be\u7130\u5730\u88c2\u8853'; c.dualSpell = true; c.generated = !!generated; c.damageType = 'magic'; c.kind = 'magic'; c.main = false;
      var total = 0;
      (parts || (d.procDualSkill && d.procDualSkill.parts) || []).forEach(function (part) {
        if (!alive(target) || !alive(a)) return;
        var ele = part[2] || 'none', mr = target.st && target.st.mrhalf > 0 ? target.mr / 2 : target.mr;
        var amount = Math.max(1, Math.floor(roll(part[0], part[1]) * weaponMagicDamageCoef(a.d, d, target, ele) * mrMult(mr)));
        amount = Math.max(1, Math.floor(amount * elementCounterMult(ele, target.e) * number(multiplier, d.relicDualSpellMult || 1)));
        if(a!==owner()){amount*=royalAllyMult();if(typeof W.__afkIlluWpnFix==='function'&&W.__afkIlluWpnFix())amount=_allyIllusionMagicDmg(a,amount);}else if(typeof W.__afkIlluWpnFix==='function'&&W.__afkIlluWpnFix())amount=illusionMagicDmg(amount,true);
        total += runDamage(target, amount, d, 'proc', { actor:a, type: 'magic', element: ele, settle: false });
      });
      c.actualDamage = c.damage = c.snapshot = total;
      if (alive(a)) weaponEvent('skill', c);
      if (!alive(target) && !target._dead && alive(a) && typeof killMob === 'function') { var idx = mapState.mobs.indexOf(target); if (idx >= 0) killMob(idx); }
      log('\u71be\u7130\u5730\u88c2\u8853', target, total); return total;
    },a);
  }
  function nativeSpellHit(target, amount, skill, extra) {
    if (!enabled()) return amount; return runtime().spellDamage(owner(), target, amount, skill, extra);
  }
  function nativeSpellAfter(target, amount, kind) {
    if (!enabled()) return;
    var r=runtime(),act=r.action(),relic=equipped(mainWeapon())||act&&r.byKey&&r.byKey[act.source];
    if (relic&&act&&act.reflection){if(typeof terrorVisageOnDamage==='function')terrorVisageOnDamage(target,amount,kind||'magic');}
    else if (relic&&typeof reflectWallOnDamage === 'function') reflectWallOnDamage(target, amount, kind || 'magic', null);
    if (r.flushSpellHits) r.flushSpellHits(act);
  }
  function allySpellHit(a,t,amount,sk,d,extra) {
    if(!enabled()||!equipped(d))return false;
    amount=Math.max(1,Math.floor(amount*royalAllyMult()));
    amount=runtime().spellDamage(a,t,amount,sk,extra||{});
    runDamage(t,amount,d,extra&&extra.origin||'proc',{actor:a,type:'magic',element:sk&&sk.ele||'none',react:false,settle:false});
    runtime().flushSpellHits(runtime().action());
    if(alive(a)&&!alive(t)&&!t._dead){var idx=mapState.mobs.indexOf(t);if(idx>=0)killMob(idx);}
    return true;
  }
  
  
  [['procFreeMagicSkill',0,4,1],['_procWeaponSpellHit',0,-1,-1],['allyProcFreeMagicSkill',1,5,2],['_allyProcWeaponSpellHit',1,-1,-1],['allyProcLightArrow',1,-1,-2],['allyProcMoonburst',1,-1,-3]].forEach(function(spec){
    wrap(spec[0],function(native){return function(){
      var args=arguments,a=spec[0].indexOf('ally')>=0||spec[0].indexOf('_ally')>=0?args[0]:owner(),d=spec[2]>=0?args[spec[2]]:mainWeapon(a);
      if(!enabled()||!equipped(d))return native.apply(this,args);
      var self=this,previous=runtime().action(),target=args[spec[1]],origin=spec[3]===-2?'resonance':'proc';
      var area=spec[0]==='procFreeMagicSkill'?args[3]:spec[0]==='allyProcFreeMagicSkill'?args[4]:spec[3]===-1;
      if(area&&previous&&previous._relicCastFn===spec[0]&&previous.source===key(d))return native.apply(self,args);
      return withAction(d,target,origin,function(c,act){
        act.calculatingSpell=true;act._relicCastFn=spec[0];c.ignoreMr=!!(previous&&previous.context&&previous.context.ignoreMr);
        if(spec[3]>=0)c.skillId=args[spec[3]];else if(spec[3]===-2)c.skillId='sk_lightarrow';
        return native.apply(self,args);
      },a);
    };});
  });
  [['procWeaponSpell','_procWeaponSpellHit'],['allyProcWeaponSpell','_allyProcWeaponSpellHit']].forEach(function(names){
    wrap(names[0],function(native){return function(){var args=arguments,a=names[0]==='procWeaponSpell'?owner():args[0],d=mainWeapon(a);if(!enabled()||!equipped(d))return native.apply(this,args);var self=this,previous=runtime().action();return withAction(d,args[a===owner()?0:1],'proc',function(c,act){act.calculatingSpell=true;act._relicCastFn=names[1];c.ignoreMr=!!(previous&&previous.context&&previous.context.ignoreMr);return native.apply(self,args);},a);};});
  });
  function elementalDamage(a,t,amount,ele,d) {
    if(!enabled()||!equipped(d))return false;
    if(a===owner()&&typeof W.__afkFixedMagic==='function')amount=W.__afkFixedMagic(a,amount);   
    runDamage(t,amount,d,'element',{actor:a,type:'magic',element:ele,settle:false});return true;
  }
  wrap('procLightArrow', function (native) { return function (t) {
    var d = mainWeapon(); if (!enabled() || !equipped(d)) return native.apply(this, arguments);
    var self = this, args = arguments; return withAction(d, t, 'resonance', function (c) { c.skillId = 'sk_lightarrow'; return native.apply(self, args); });
  }; });
  wrap('_relicOnHurtCast', function (native) { return function () {
    var d = mainWeapon(); if (!enabled() || !equipped(d) || !d.relicCastMult) return native.apply(this, arguments);
    
    var self = this, args = arguments; return withAction(d, args[0], 'proc', function () { return native.apply(self, args); });
  }; });

  function nativeExecute(a,t,d,res) {
    var p=d.procInstakill, idx=mapState.mobs.indexOf(t), yes=false;
    if(idx<0||!alive(t)||t.boss||t.trollPlayer)return false;
    if(p&&(!p.maxLv||t.lv<=p.maxLv)&&(!p.hardOnly||number(t.hardSkinMax)>0)&&(!p.hpBelow||hp(t)<=Math.max(1,Math.floor(t.hp*p.hpBelow)))) {
      if(typeof tryInstakill==='function')yes=tryInstakill(t,{p:p.p,tag:p.tag||null},d.n,idx);
      if(yes){if(p.healPct)procHeal(a,Math.max(1,Math.floor(t.hp*p.healPct)),d);if(p.hasteSec)a._crushFuryTicks=p.hasteSec*10;return true;}
    }
    if(d.stoneInstakill&&t.st&&t.st.stone>0&&typeof tryInstakill==='function')return tryInstakill(t,{p:1,tag:null},d.n,idx);
    if(d.crushInstakill&&res.heavy&&t.lv<a.lv&&runtime().api.cooldown(a,key(d),'nativeExecute',d.crushInstakill.cdSec||3)&&typeof tryInstakill==='function'){
      yes=tryInstakill(t,{p:1,tag:null},d.n,idx);if(yes&&d.crushInstakill.healHp)procHeal(a,d.crushInstakill.healHp,d);return yes;
    }
    return false;
  }
  function nativeHitTails(a,t,d,res,ref,arrow) {
    var r=runtime(),tags=getWeaponTags(ref.id),en=capWpnEn(ref.en||0),actual=res.actualDamage||0;
    if(d.eff==='mp_drain'||d.mpOnHit)r.api.mp(a,mpOnHitAmount(d,en));
    if(d.vampPct)procHeal(a,Math.floor(actual*d.vampPct),d);
    if(d.hpOnHit)procHeal(a,d.hpOnHit,d);
    if(d.procHealFlat&&Math.random()*100<d.procHealFlat.rate)procHeal(a,d.procHealFlat.hp,d);
    if(d.hasteStrike&&!keepHaste(d)&&a.buffs)a.buffs.haste=0;
    if(res.crit&&typeof grantCritFuryHaste==='function')grantCritFuryHaste(a,d);
    if(res.heavy&&d.eff==='cleave'&&!a.classicMode){var ticks=cleaveDuration(d,mastery('k_cleave',a)?40:20);if(a===owner()){a.statuses=a.statuses||{};a.statuses.cleave=ticks;}else a._cleaveTicks=ticks;}
    if(alive(t)) {
      var blunt=!a.classicMode&&tags.indexOf('\u55ae\u624b\u920d\u5668')>=0;
      if(blunt&&!t._bluntDelayed){t._atkCd=number(t._atkCd,Math.max(1,number(t.atkSpd,2)*10))+bluntTicks(d);t._bluntDelayed=true;t._bluntShow=state.ticks+30;}
      if(typeof wearHardSkin==='function')wearHardSkin(t,ref.id,res.heavy,blunt,true,a.classicMode);
      boneBurst(t,res,d,a);
      if(a===owner()&&!d.ranged&&typeof applyPlayerWeakExpose==='function')applyPlayerWeakExpose(t);
      else if(d.weakExpose&&!d.ranged&&Math.random()*100<(d.relicExposeChance||12))t.weakExpose=Math.min(mastery('k_chainblade',a)?5:3,number(t.weakExpose)+number(d.relicExposeLayers,1));
      if(!d.relicOwnsBleed&&!a.classicMode&&typeof weaponHasBleed==='function'&&weaponHasBleed(ref.id)&&Math.random()<(d.relicPlus>=10?1:number(a.d.str)/60))r.api.dot(t,'bleed',{owner:a,source:key(d),ascended:d.relicAsc!=null,layers:1,damage:(res.relicSnapshot||res.dmg)*(.2+number(d.relicBleedBonus)/100),duration:8,cap:50});
      if(d.onHitEleDmg&&(!d.onHitEleDmg.rate||Math.random()*100<d.onHitEleDmg.rate))runDamage(t,a===owner()&&typeof W.__afkFixedMagic==='function'?W.__afkFixedMagic(a,d.onHitEleDmg.dmg):d.onHitEleDmg.dmg,d,'element',{actor:a,type:'magic',element:d.onHitEleDmg.ele,react:true});
      if(d.procBurn&&Math.random()*100<d.procBurn.rate)r.api.dot(t,'burn',{owner:a,source:key(d),ascended:d.relicAsc!=null,layers:1,damage:d.procBurn.dmg||10,duration:d.procBurn.dur||5,element:'fire'});
      if(d.procPoisonPct&&Math.random()*100<d.procPoisonPct.rate)r.api.dot(t,'poison',{owner:a,source:key(d),ascended:d.relicAsc!=null,layers:1,damage:(res.relicSnapshot||res.dmg)*(d.procPoisonPct.pct||.2),duration:d.procPoisonPct.dur||10,cap:50});
      if(d.onHitCastSkill&&r.api.cooldown(a,key(d),'nativeOnHitCast',d.onHitCastSkill.cdSec||5)){
        if(a===owner())procFreeMagicSkill(t,d.onHitCastSkill.skId,en,false,d);else allyProcFreeMagicSkill(a,t,d.onHitCastSkill.skId,en,false,d);
      }
      if(d.meleeHitSpell&&!d.ranged){if(a===owner()&&typeof laiaWandHitProc==='function')laiaWandHitProc(t);else if(a!==owner()&&typeof allyLaiaWandHitProc==='function')allyLaiaWandHitProc(a,t);}
      if(d.traumaProc&&Math.random()*100<d.traumaProc.pct){var tp=d.traumaProc,old=t._trauma&&t._trauma.until>state.ticks?t._trauma.s:0;t._trauma={s:Math.min(tp.maxStacks||2,old+1),dmg:tp.dmg||5,until:state.ticks+(tp.dur||6)*10};}
    }
    if((d.eff==='pierce'||d.alsoPierce)&&(!a.classicMode||d.classicOk)&&Math.random()*100<number(d.pierceChance,100)){
      var pool=targets().filter(function(x){return x!==t;}),chosen=pierceTargets(pool,d,t,res,a),amount=(res.relicSnapshot||res.dmg)*number(d.pierceSubMult,1)*number(d.relicPierceMult,1);
      chosen.forEach(function(x){if(!alive(a))return;var pr=a===owner()?getPhysicalDmg(x.s==='L'?d.dmgL:d.dmgS,x,d,arrow,false,false,false,false,ref,false,true):allyStrikeRoll(a,x,{probe:true});if(pr.hit)pierceHit(x,Math.floor(amount),d,res,a);});
    }
  }
  
  
  function nativeSegment(target,d,inst,options) {
    options=options||{};var a=options.actor||owner();
    if(!enabled()||!d||!alive(target)||!alive(a))return 0;
    var r=runtime(),k=key(d)||inst&&inst.id,oldRef=a.eq.wpn,oldDef=DB.items[k],previous=r.action(),origin=options.origin||'normal';
    var ref=Object.assign({},inst||{},{id:k,_relicProjection:true}),localStats={},hitField=d.ranged?'rangedHit':'meleeHit',damageField=d.ranged?'rangedDmg':'meleeDmg';
    [hitField,damageField].forEach(function(f){localStats[f]=a.d[f];});
    if(previous&&previous.gm){a.d[hitField]=number(a.d[hitField])+number(d.hit)+(d.ranged?number(d.bowHit):0)+(d.lvHitDiv?Math.floor(number(a.lv,1)/d.lvHitDiv):0);a.d[damageField]=number(a.d[damageField])+number(d.dmgBonus)+(d.ranged?number(d.bowDmg):0)+(d.lvDmgDiv?Math.floor(number(a.lv,1)/d.lvDmgDiv):0);}
    DB.items[k]=d;a.eq.wpn=ref;
    try{return withAction(d,target,origin,function(c,action){
      action.channelKey=k;action.noProc=!!options.noProc;action.weapon=d;
      var arrow=d.ranged&&a.eq.arrow?DB.items[a.eq.arrow.id]:null,dice=target.s==='L'?d.dmgL:d.dmgS,res;
      if(d.qigu){
        var flags=options.noProc?context(d,target,origin,{actor:a,main:false}):qiguFlags(a,target,d),ele=flags.element||d.ele||'none',mr=target.st&&target.st.mrhalf>0?target.mr/2:target.mr;
        var raw=magicBaseDamage(roll(1,dice),a.d,a.d.extraDmg||0,true)*qiguCoef(a,d,target,ele);if(typeof W.__afkQiguFlat==='function')raw=W.__afkQiguFlat(raw,a,d,target,ele);    
        var crit=!!(flags.forceCritical||options.critical);if(crit)raw*=1+number(a.d.magicCritDmg)/100;
        var n=raw*(mastery('i_qigu',a)?1:mrMult(spellMr(a,d,'@qigu',mr)))*elementCounterMult(ele,target.e)*wpnEnFinalMult(ref)*(a===owner()?rlFuryMult():allyRlFuryMult(a))*fragileMult(target)*illuLvMult(a);
        if(a!==owner())n*=royalAllyMult();
        res={hit:true,dmg:Math.max(1,Math.floor(n)),crit:crit,heavy:false,ranged:false,kind:'magic',damageType:d.relicMainTrue?'true':'magic',element:ele,relicFlags:flags};
      }else{
        if(arrow)dice+=target.s==='L'?arrow.dmgL||0:arrow.dmgS||0;
        res=a===owner()?getPhysicalDmg(dice,target,d,arrow,!!options.heavy,!!options.forceHit,false,!!options.critical,ref):allyStrikeRoll(a,target,{forceHeavy:!!options.heavy,forceHit:!!options.forceHit,forceCrit:!!options.critical});
        if(a!==owner())res.dmg*=allyEleMult(a,res.element||d.ele||'none',target)*royalAllyMult();
        if(!res.hit&&d.missGrazeRate&&Math.random()*100<d.missGrazeRate&&a===owner())res=getPhysicalDmg(dice,target,d,arrow,false,false,false,false,ref,true);
      }
      if(!res.hit){if(!options.noProc)r.dispatch('miss',context(d,target,origin,{actor:a}));return 0;}
      if(!options.noProc&&nativeExecute(a,target,d,res))return 0;
      var hard=typeof mobHardSkin==='function'?mobHardSkin(target):0;res.hardSkinBefore=hard;
      if(d.hardSkinMult&&hard>0)res.dmg*=d.hardSkinMult;
      if(d.softMult&&hard<=0)res.dmg*=d.softMult;
      if(d.fullHpMult&&target.curHp===target.hp)res.dmg*=d.fullHpMult;
      if(d.raceBonus&&d.raceBonus.race===target.race)res.dmg*=d.raceBonus.mult;
      if(d.raceFlat&&d.raceFlat.race===target.race)res.dmg+=d.raceFlat.add;
      if(d.eleBonusDmg&&d.eleBonusDmg.ele===target.e)res.dmg+=d.eleBonusDmg.add;
      if(d.silencedBonusDmg&&target.st&&target.st.magicseal>0)res.dmg+=d.silencedBonusDmg;
      if(d.poisonedBonusDmg&&hasStatus(target,'poison'))res.dmg+=d.poisonedBonusDmg;
      if(d.slowedBonusDmg&&target.st&&target.st.slow>0)res.dmg+=d.slowedBonusDmg;
      if(d.pierceMainMult)res.dmg*=d.pierceMainMult;
      res.dmg*=number(options.mult,1);res.origin=origin;res.main=!options.noProc;
      if(!options.noProc)res.dmg=r.beforeHit(a,target,res.dmg,d,res);
      var actual=runDamage(target,res.dmg,d,origin,{actor:a,source:options.source||key(d),type:res.damageType==='true'?'true':d.qigu?'magic':d.ranged?'ranged':'physical',element:res.element,react:!!options.noProc,settle:false});res.actualDamage=actual;
      if(!alive(a))return actual;
      if(!options.noProc){
        r.afterHit(a,target,res.dmg,d);
        nativeHitTails(a,target,d,res,ref,arrow);
        if(alive(a)){
          if(a===owner()){
            if(typeof weaponSpellProc==='function')weaponSpellProc(target,true,ref);
            if(d.rapidfire)rapidfireProc(arrow);
            if(typeof magicStrikeProc==='function')magicStrikeProc(target);
            if(typeof wandLightArrowProc==='function')wandLightArrowProc(target);
            if(d.qigu&&typeof qiguWeaponProc==='function')qiguWeaponProc(target,d);
            if(d.dragonStrike&&typeof dragonStrikeProc==='function')dragonStrikeProc();
            if(d.dragonSlayStrike&&typeof dragonSlayStrikeProc==='function')dragonSlayStrikeProc();
          }else{
            if(typeof allyWeaponProcs==='function')allyWeaponProcs(a,target,{hit:true,dmg:res.dmg},ref);
            if(d.rapidfire&&typeof allyRapidfire==='function')allyRapidfire(a);
          }
          if(alive(target)&&Math.random()*100<comboTriggerChance(a,d,ref))combo(a,target,true);
        }
      }
      if(alive(a)&&!alive(target)&&!target._dead&&typeof killMob==='function'){var index=mapState.mobs.indexOf(target);if(index>=0)killMob(index);}
      return actual;
    },a);}finally{a.eq.wpn=oldRef;DB.items[k]=oldDef;Object.keys(localStats).forEach(function(f){a.d[f]=localStats[f];});r.setAction(previous);}
  }
  W.AFK_RELIC_WEAPON_BRIDGE = {
    version: 1, enabled: enabled, procHeal:procHeal,healingSpell:healingSpell,spellMr:spellMr,spellFlatReduction:spellFlatReduction,qiguCoef:qiguCoef,qiguFlags:qiguFlags,qiguCritMult:qiguCritMult,qiguRoll:qiguRoll,elementalDamage:elementalDamage,allySpellHit:allySpellHit,qiguBefore:qiguBefore,magicStrikeChance:magicStrikeChance,earlySureHit:earlySureHit, hasStatus:hasStatus, physicalFlags: physicalFlags, physicalResult: physicalResult,
    hitRoll: hitRoll, grazeHeavy: grazeHeavy, weaponRoll: weaponRoll, flatReduction: flatReduction,
    allyFlags:allyFlags,allyResultFlags:allyResultFlags,allyHitBonus:allyHitBonus,allyHitRoll:allyHitRoll,allyFlatReduction:allyFlatReduction,allyDoubleDamage:allyDoubleDamage,allyMiss:allyMiss,deferPhysicalMark:deferPhysicalMark,
    counterElementMult: counterElementMult, affix: affix, counterChance: counterChance, counterReady: counterReady,
    boneLayers: boneLayers, boneBurst: boneBurst, pierceTargets: pierceTargets, pierceDamage: pierceDamage, pierceHit: pierceHit,
    cleaveDuration: cleaveDuration, cleaveSpeed: cleaveSpeed, bluntTicks: bluntTicks, keepExpose: keepExpose, keepHaste: keepHaste,
    companionDamageMult: companionDamageMult, companionIncoming: companionIncoming, magicBurst: magicBurst,
    dualSpell: dualSpell, nativeSpellHit: nativeSpellHit, nativeSpellAfter: nativeSpellAfter, nativeSegment: nativeSegment
  };
})();

}catch(e){try{console.error("[pack] afk-relic-weapon-bridge.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function (W) {
  'use strict';
  var R=W.AFK_RELIC_RUNTIME;if(!R)return;
  var native={},extraKings=new WeakMap(),summonHp=new WeakMap(),contexts=[],necroKills=new WeakMap();
  var enabled=function(){return !W.AFK_TOGGLES||W.AFK_TOGGLES.enabled('relicfx');};
  var num=function(x){return Number.isFinite(Number(x))?Number(x):0;};
  var playerNow=function(){return typeof player!=='undefined'?player:null;};
  var now=function(){return R.api.now?R.api.now():typeof state!=='undefined'?num(state.ticks)/10:0;};
  var hp=function(e){return e?Math.max(0,num(e.curHp!=null?e.curHp:e.hp)):0;};
  var live=function(e){return !!(e&&!e.dead&&!e._downed&&hp(e)>0);};
  var uniq=function(a){return a.filter(function(e,i){return e&&a.indexOf(e)===i;});};
  var context=function(){return contexts[contexts.length-1]||null;};
  var active=function(){return R.api.activeContext?R.api.activeContext():R.context?R.context():null;};
  var inheritedFields={189:'summonCtrl',196:'necroBook',212:'polyAtkSpdPct',232:'autoReviveScroll',245:'petReviveBuff'};
  function source(owner,id){return R.sources(owner).find(function(x){return x.catalogId===id;})||(inheritedFields[id]&&R.inheritedSource?R.inheritedSource(owner,id,inheritedFields[id]):null)||null;}
  function teamSource(id){var best=null;characters().forEach(function(owner){var s=source(owner,id);if(s&&(!best||s.stage>best.source.stage||s.stage===best.source.stage&&num(s.n)>num(best.source.n)))best={owner:owner,source:s};});return best;}
  
  function characters(includeDown){var p=playerNow();if(!p)return [];var out=[],keep=includeDown?Boolean:live;if(keep(p))out.push(p);var al=GiranPartyView.combatAllies(p);for(var i=0;i<al.length;i++){if(!(i in al))continue;var a=al[i];if(keep(a))out.push(a);}return out;}
  function team(){var out=characters(),n=out.length,dup=false;for(var i=1;i<n&&!dup;i++)if(out.lastIndexOf(out[i],i-1)>=0)dup=true;if(dup)out=uniq(out);if(typeof W.guardAliveList==='function'){var g=W.guardAliveList();for(var j=0;j<g.length;j++){var e=g[j];if(e&&out.indexOf(e)<0)out.push(e);}}return out;}
  function pets(owner,includeDown){
    var p=playerNow();owner=owner||p;if(!p||owner!==p)return [];
    var a=typeof W.petsOutList==='function'?W.petsOutList():p.pets||[];
    return a.filter(includeDown?Boolean:live);
  }
  function necroSkeletons(includeDown){return typeof W.necroSkeletonList==='function'?W.necroSkeletonList().filter(includeDown?Boolean:live):[];}
  function ownerOf(e){
    var p=playerNow();if(!e)return p;
    if(e._relicOwner)return e._relicOwner;
    if(e._necroOwnerKey&&typeof W._necroOwnerByKey==='function')return W._necroOwnerByKey(e._necroOwnerKey)||p;
    if(p&&(p.allies||[]).some(function(a){return a&&a.summon===e;}))return (p.allies||[]).find(function(a){return a&&a.summon===e;});
    return p;
  }
  
  function isOutPet(e){var p=playerNow();if(!p)return false;var a=typeof W.petsOutList==='function'?W.petsOutList():p.pets||[];return a.indexOf(e)>=0;}
  function kindOf(e){if(!e)return 'summon';if(e.skId==='sk_elf_summon'||e.skId==='sk_elf_summon2')return 'spirit';if(isOutPet(e))return 'pet';return 'summon';}
  
  function teamSummonHp(){var list=characters(),n=0;for(var i=0;i<list.length;i++){var ss=R.sources(list[i]);for(var j=0;j<ss.length;j++){var s=ss[j];if(s.catalogId===18)n=n+num(s.def.relicSummonHp);}}return n;}
  function summons(owner,includeDown){
    var p=playerNow();owner=owner||p;if(!owner)return [];
    var a=owner===p?(p.summonsV2||[]).slice():[];
    if(owner.summon&&num(owner.summon.mhp)>0)a.push(owner.summon);
    a=a.concat(necroSkeletons(true).filter(function(e){return ownerOf(e)===owner;}),extraKings.get(owner)||[]);
    return uniq(a).filter(includeDown?Boolean:live);
  }
  function beneficiaries(){return uniq(team().concat(pets(),characters().flatMap(function(a){return summons(a);})));}
  function stamp(e,k,v){if(!e)return;Object.defineProperty(e,k,{value:v,writable:true,configurable:true,enumerable:false});}
  function dispatchCompanion(event,owner,e,more){
    var c=Object.assign({actor:owner,owner:owner,companion:e,pet:e,companionKind:kindOf(e),main:false,direct:true},more||{});
    R.dispatch(event,c);return c;
  }
  function companionStats(owner,e,stats){
    var k=kindOf(e),c=dispatchCompanion('onCompanionStats',owner,e,{stats:stats||{},maxHpMult:1,directDamageMult:1});
    
    c.maxHpAdd=k==='pet'?0:teamSummonHp();
    var B=W.AFK_RELIC_WEAPON_BRIDGE;if(B&&B.companionDamageMult)c.directDamageMult*=B.companionDamageMult(owner,e);
    var speed=k==='pet'?0:R.sources(owner).reduce(function(n,s){return Math.max(n,num(s.def.relicCompanionAttackSpeed));},0);c.attackSpeedPct=speed+num(c.attackSpeedPct);
    var buffs=R.state(e,'_buffs');Object.keys(buffs).forEach(function(k){var b=buffs[k];if(b.until>now()&&b.values&&b.values.directDamageMult)c.directDamageMult*=b.values.directDamageMult;});
    return c;
  }
  function maxHp(e){
    if(!e)return 1;
    if(kindOf(e)==='pet'&&native.petMhpEff){var c=companionStats(playerNow(),e,{});return Math.max(1,Math.floor(native.petMhpEff(e)*(c.maxHpMult||1)));}
    var meta=summonHp.get(e);return Math.max(1,num(meta?meta.effective:e.mhp!=null?e.mhp:e.hp));
  }
  
  
  function reviveMaxHp(e){return kindOf(e)==='pet'&&typeof W.petMhpEff==='function'?W.petMhpEff(e):maxHp(e);}
  function syncSummonHp(e,owner,fill){
    if(!e||!(num(e.mhp)>0))return;
    var meta=summonHp.get(e);
    if(!meta){meta={base:num(e.mhp),effective:num(e.mhp)};summonHp.set(e,meta);}
    else if(num(e.mhp)!==meta.effective)meta.base=num(e.mhp);
    var c=companionStats(owner||ownerOf(e),e,{}),amount=Math.max(1,Math.floor((meta.base+(c.maxHpAdd||0))*(c.maxHpMult||1)));
    meta.effective=amount;e.mhp=amount;e.hp=fill?amount:Math.min(hp(e),amount);
  }
  function damageMult(owner,e){return enabled()?companionStats(owner||ownerOf(e),e,{}).directDamageMult||1:1;}
  function companionContext(owner,e,meta){
    var current=context(),k=kindOf(e),c=Object.assign({owner:owner||ownerOf(e),companion:e,companionKind:k,petElement:e&&e.ele||'none',origin:k==='pet'?'pet':'summon',mult:1},meta||{});
    if(current&&current.companion===e){c.origin=current.origin==='relic'?'relic':k==='pet'?'pet':'summon';c.mult=current.mult||1;c.skillId=c.skillId||current.skillId;c.actionFirstHit=!current.hitSeen;current.hitSeen=true;}
    if(k==='pet'){var trainer=teamSource(188);if(trainer){c.petTrainingOwner=trainer.owner;c.petTrainingSource=trainer.source.key;}}
    return c;
  }
  function withContext(c,fn){contexts.push(c);try{return fn();}finally{
    if(typeof R.flushCompanionHits==='function'){
      var hits=(R.state(c.owner,'_companions').hits||[]).slice();R.flushCompanionHits(c.owner);
      hits.forEach(function(h){if(h.petTrainingOwner&&h.petTrainingOwner!==h.actor){var s=source(h.petTrainingOwner,188);if(s)R.dispatch('petHit',Object.assign({},h,{actor:h.petTrainingOwner}),s);}});
    }contexts.pop();}}
  function wrap(name,make){var old=W[name];if(typeof old!=='function'||old._relicCompanionWrapper)return;native[name]=old;var next=make(old);next._relicCompanionWrapper=true;W[name]=next;}

  function summonSkeleton(owner,opt){
    opt=opt||{};if(!enabled()||!owner||typeof W.necroBookPassiveEnabled!=='function'||!W.necroBookPassiveEnabled(owner))return 0;
    var ac=active(),corpse=ac&&ac.target;
    if(corpse&&corpse.race==='\u5efa\u7bc9')return 0;
    
    if(corpse&&necroKills.has(corpse))return 0;
    var holders=characters().filter(function(a){return W.necroBookPassiveEnabled(a);}),best=null;
    holders.forEach(function(a){var s=source(a,196);if(s&&(!best||s.stage>best.source.stage))best={owner:a,source:s};});
    if(!best)return 0;
    var cfg=best.source.def.relicNecro||{cap:6,count:1,hpMult:1,damageMult:1},cap=Math.min(20,Math.max(6,num(cfg.cap||opt.cap))),count=Math.max(1,num(cfg.count||opt.count));
    var list=W.necroSkeletonList(),added=0;
    if(corpse)necroKills.set(corpse,true);
    for(var i=0;i<count&&necroSkeletons().length<cap;i++){
      var legal=holders.filter(function(a){return W._necroTierForOwner(a)&&W._necroOwnerKey(a);});if(!legal.length)break;
      legal.sort(function(a,b){return necroSkeletons().filter(function(x){return ownerOf(x)===a;}).length-necroSkeletons().filter(function(x){return ownerOf(x)===b;}).length;});
      var own=legal[0],s=source(own,196),sc=s.def.relicNecro||{hpMult:1,damageMult:1},tier=W._necroTierForOwner(own),baseHp=tier.hp*(sc.hpMult||1);
      var ent={uid:typeof W.uid==='function'?W.uid():'relic-skeleton-'+now()+'-'+i,skId:'sk_zombie',form:'\u9ab7\u9acf',formGfx:'\u9ab7\u9acf\u53ec\u559a\u7269',lv:tier.lv,hp:baseHp,mhp:baseHp,_atkCd:5,_necroSkeleton:true,_noHeal:true,_necroOwnerKey:W._necroOwnerKey(own)};
      stamp(ent,'_relicOwner',own);stamp(ent,'_relicNecroSource',s.key);stamp(ent,'_relicNecroDamage',sc.damageMult||1);syncSummonHp(ent,own,true);list.push(ent);added++;
    }
    if(added&&typeof W.renderSummonPanel==='function')W.renderSummonPanel(true);return added;
  }
  function summonKing(element,count,opt){
    opt=opt||{};var ac=active(),owner=opt.owner||ac&&ac.actor||playerNow();
    if(!enabled()||!live(owner)||typeof W._spiritSpec!=='function'||!['fire','water','wind','earth'].includes(element))return [];
    var key=opt.source||ac&&ac.sourceId,src=R.sources(owner).find(function(s){return s.key===key&&s.def.relicExtraKings;});if(!src)return [];
    var list=extraKings.get(owner)||[],existing=list.filter(function(e){return e._relicKingSource===key&&live(e);});
    count=Math.min(2,Math.max(0,Math.floor(count||1)));
    existing.slice(count).forEach(function(e){list=list.filter(function(x){return x!==e;});});
    for(var i=existing.length;i<count;i++){
      var spec=W._spiritSpec('sk_elf_summon2',element,true),zh={fire:'\u706b',water:'\u6c34',wind:'\u98a8',earth:'\u5730'}[element];
      var e={uid:typeof W.uid==='function'?W.uid():'relic-king-'+element+'-'+now()+'-'+i,skId:'sk_elf_summon2',ele:element,_king:true,lv:spec.lv,form:zh+'\u4e4b\u7cbe\u9748\u738b',formGfx:'\u5f37\u529b'+zh+'\u5c6c\u6027\u7cbe\u9748',hp:spec.hp,mhp:spec.hp,_atkCd:5};
      stamp(e,'_relicOwner',owner);stamp(e,'_relicKingSource',key);stamp(e,'_relicExtraKing',true);syncSummonHp(e,owner,true);list.push(e);
    }
    extraKings.set(owner,list);return list.filter(function(e){return e._relicKingSource===key;});
  }
  function commandKings(element,target,seconds,opt){var ac=active(),owner=opt&&opt.owner||ac&&ac.actor||playerNow(),src=opt&&opt.source;var count=0;(extraKings.get(owner)||[]).forEach(function(e){if(e.ele===element&&(!src||e._relicKingSource===src)){stamp(e,'_relicCommand',{target:target,until:now()+seconds});count++;}});return count;}
  function companionAttack(owner,e,target,opt){
    opt=opt||{};if(!enabled()||!live(owner)||!live(e)||!target||hp(target)<=0)return 0;
    var count=Math.max(1,Math.min(5,Math.floor(opt.count||1))),done=0;
    for(var i=0;i<count&&live(e)&&hp(target)>0;i++){
      var c={owner:owner,companion:e,origin:'relic',mult:opt.mult||1,free:!!opt.free,skillId:opt.skill?'pet-skill':null,hitSeen:false};
      withContext(c,function(){
        var run=function(){if(kindOf(e)==='pet'){var d=W.petDerive(e);if(opt.skill){if(W.petCastSkill(e,d,target))done++;}else{W.petAttackOnce(e,d,target);done++;}}
          else if(kindOf(e)==='spirit'){W.spiritAttackOnce(e,target,owner);done++;}
          else {var d=W._sumDeriveAny(e,owner);W.summonV2AttackOnce(e,d,target,owner);done++;}};
        if(typeof W.threatWrap==='function')W.threatWrap(e,run);else run();
      });
    }return done;
  }
  function petSkillCost(e,amount){
    if(!enabled())return Math.max(0,num(amount));var current=context();if(current&&current.companion===e&&current.free)return 0;
    var c={actor:playerNow(),companion:e,mpCost:num(amount),main:false},trainer=teamSource(188);
    if(trainer)R.dispatch('beforePetSkillCost',Object.assign(c,{actor:trainer.owner}),trainer.source);
    return Math.max(0,Math.ceil(c.mpCost));
  }
  function nextPetSkillWait(e,base){var m=e&&e._relicNextSkillWait||1;if(e)delete e._relicNextSkillWait;return Math.max(0,base*m);}
  function downedCompanions(owner){var p=playerNow();if(!p||owner&&owner!==p)return [];return GiranPartyView.combatAllies(p).concat(pets(p,true)).filter(function(e){return e&&e._downed;});}
  function hasReviveScroll(){var p=playerNow();return !!(p&&(p.inv||[]).some(function(x){return x.id==='scroll_revive'&&num(x.cnt)>0;}));}
  function revive(e,opt){
    opt=opt||{};if(!e||!e._downed)return false;var p=playerNow();if(!p)return false;
    var DC=W.__afkDreamCost;if(DC&&DC.onCd&&DC.onCd())return false;
    if(e._afkCharmDoom&&typeof mapState!=='undefined'&&!/^town_/.test(mapState.current||''))return false;
    if(opt.consumeScroll&&!opt.free){var scroll=(p.inv||[]).find(function(x){return x.id==='scroll_revive'&&num(x.cnt)>0;});if(!scroll)return false;scroll.cnt--;if(scroll.cnt<=0)p.inv=p.inv.filter(function(x){return x!==scroll;});}
    var isPet=kindOf(e)==='pet';e._downed=false;e._reviveCd=0;e._animAct=null;
    if(isPet){e._statuses=typeof W.newMobStatus==='function'?W.newMobStatus():{};e.hp=Math.max(1,Math.floor(reviveMaxHp(e)*(opt.hpPct||.5)));e.mp=num(e.mmp)+(W.petDerive(e).mmpBonus||0);W.petDevotionGrant(e);e.hp=Math.max(1,Math.floor(reviveMaxHp(e)*(opt.hpPct||.5)));if(typeof W.petMarkDirty==='function')W.petMarkDirty();}
    else {e.statuses={};e.curHp=Math.max(1,Math.floor(maxHp(e)*(opt.hpPct||.5)));e.mp=num(e.mmp);}
    if(opt.invulnerable)R.api.buff(e,(opt.source||'relic')+':reviveGuard',{invulnerable:true},opt.invulnerable);
    if(typeof W.renderSquadPanel==='function')W.renderSquadPanel();return true;
  }
  function incoming(e,amount,enemy,opt){
    if(!enabled())return amount;opt=opt||{};
    if(opt.kind==='magic'&&!opt.skill?.fixedDmg&&['fire','water','wind','earth'].includes(opt.element)){
      const resist=W.LineageClassCombat?.value(e,'resist')||0;
      if(resist)amount*=Math.max(0,1-effResistPct(resist)/100);
    }
    var value=R.incoming(e,amount,enemy,opt);
    var B=W.AFK_RELIC_WEAPON_BRIDGE;if(B&&B.companionIncoming)value=B.companionIncoming(e,value,enemy,opt.kind);
    return value;
  }
  function afterIncoming(e,amount,enemy){
    if(!enabled())return;var result=R.afterIncoming(e,amount,enemy),owner=ownerOf(e);
    dispatchCompanion('petHurt',owner,e,Object.assign({},result,{actor:owner,companion:e,recipient:e,attacker:enemy,target:enemy,actualDamage:Math.min(result.hpBefore||amount,amount)}));
  }
  function petSlots(base){if(!enabled())return base;var c=R.dispatch('petSlots',{actor:playerNow(),value:base,main:false});return Math.max(base,Math.floor(c.value));}
  function trackingChance(base){if(!enabled())return base;return Math.max(0,Math.min(1,R.dispatch('trackingChance',{actor:playerNow(),value:base,main:false}).value));}
  function isTracked(owner,target){return !!(owner&&target&&owner.tracking&&owner.tracking.until>Date.now()&&typeof mapState!=='undefined'&&owner.tracking.map===mapState.current&&(target.id===owner.tracking.mob||target._id===owner.tracking.mob||target.mobId===owner.tracking.mob));}
  function trackingHit(owner,target,value){return enabled()?R.dispatch('trackingHit',{actor:owner,target:target,trackedTarget:isTracked(owner,target),value:value,main:false}).value:value;}
  function regenAmount(owner,value,kind){return enabled()?R.dispatch('regen',{actor:owner,value:value,regenKind:kind,blockedByWeight:!!(owner.d&&owner.d.loadTier>0),main:false}).value:value;}
  function knockback(owner,value){return enabled()?R.dispatch('knockback',{actor:owner,value:value,main:false}).value:value;}
  function realEquipment(owner){var G=W.AFK_RELIC_GM;return G&&G.realEquipment?G.realEquipment(owner):owner&&owner.eq||{};}
  function weightSlots(){return typeof WEIGHT_COUNT_SLOTS!=='undefined'?WEIGHT_COUNT_SLOTS:['wpn','offwpn','shield','helm','armor','shin','tshirt','cloak','gloves','boots','amulet','ear1','ear2','ring1','ring2','ring3','ring4','belt','eye','pet','doll'];}
  function itemWeight(def){
    if(!def||def.relicProjected)return 0;if(def.weight!=null)return Math.max(0,num(def.weight));
    var base=def.relicBase&&typeof DB!=='undefined'?DB.items[def.relicBase]:null,n=base&&base.n||def.n;
    return typeof ITEM_WEIGHTS!=='undefined'?Math.max(0,num(ITEM_WEIGHTS[n])):0;
  }
  function equipmentWeight(owner){var eq=realEquipment(owner);return weightSlots().reduce(function(sum,k){var e=eq[k];return sum+(e&&!e._relicVirtual?itemWeight(DB.items[e.id]):0);},0);}
  function equipmentCapacity(owner,fallback){
    if(!enabled())return fallback;var eq=realEquipment(owner),sources=R.sources(owner),seen={},cap=0;
    weightSlots().forEach(function(k){var e=eq[k],d=e&&DB.items[e.id];if(!d||e._relicVirtual)return;var key=d.relicBase||e.id,s=sources.find(function(x){return x.key===key;});
      if(!s)cap+=num(d.weightCap);else if(!seen[key]){cap+=num(s.def.weightCap);seen[key]=true;}
      if(d.slot==='belt')cap+=Math.min(num(e.en),5)*20;
    });
    sources.forEach(function(s){if(!seen[s.key])cap+=num(s.def.weightCap);});return cap;
  }
  function weightInfo(owner,d){d=d||owner.d||{};return {equippedWeight:equipmentWeight(owner),weightCapacity:num(d.weightCapacity)};}
  function threat(owner,mult){if(!owner||typeof W.threatKey!=='function')return;var k=W.threatKey(owner);R.api.targets().forEach(function(m){if(typeof W._threatDecayMob==='function')W._threatDecayMob(m);if(m._threat&&m._threat[k]!=null)m._threat[k]*=Math.max(0,mult);});}
  function healSpellAmount(target,skillId,caster){
    var sk=typeof DB!=='undefined'&&DB.skills[skillId];if(!sk||typeof W.rollHealingSpell!=='function')return 0;
    
    var proxy=Object.create(target||{});proxy.statuses=Object.assign({},target&&target.statuses,{foulWater:0});proxy._statuses=Object.assign({},target&&target._statuses,{foulWater:0});
    return W.rollHealingSpell(sk,caster&&caster.d,caster,proxy);
  }
  function extraTick(){
    if(!enabled())return;var p=playerNow();if(!p)return;
    characters(true).forEach(function(owner){
      var list=extraKings.get(owner)||[];
      if(!live(owner)||typeof W._petInWild==='function'&&!W._petInWild()){if(list.length)extraKings.set(owner,[]);return;}
      list=list.filter(function(e){return live(e)&&R.sources(owner).some(function(s){return s.key===e._relicKingSource&&s.def.relicExtraKings;});});extraKings.set(owner,list);
      list.forEach(function(e){syncSummonHp(e,owner,false);e._atkCd=num(e._atkCd)-1;if(e._atkCd>0)return;var d=W._sumDeriveAny(e,owner);e._atkCd=d.aspd;var t=W._petPickTarget(e);if(t)companionAttack(owner,e,t,{count:1,mult:1,free:true});});
    });
  }

  wrap('necroBookEquipped',function(old){return function(owner){return enabled()?!!source(owner,196):old.apply(this,arguments);};});
  wrap('necroBookOnKill',function(old){return function(mob){
    if(!enabled())return old.apply(this,arguments);if(!mob||mob.race==='\u5efa\u7bc9')return;
    var holders=characters().filter(function(a){return !!source(a,196);}),enhanced=holders.some(function(a){return source(a,196).stage>0;});
    if(enhanced)return;var before=necroSkeletons();if(holders.length)summonSkeleton(holders[0],{count:1,cap:6});
    holders.forEach(function(owner){var s=source(owner,196);if(R.api.cooldown(owner,s.key,'heal',10)){beneficiaries().forEach(function(e){R.api.heal(e,maxHp(e)*.01,{owner:owner,source:s.key,prepaid:true,cd:10});});if(before.length>=6){var weakest=before.slice().sort(function(a,b){return hp(a)-hp(b);})[0];if(weakest)R.api.heal(weakest,maxHp(weakest),{owner:owner,source:s.key,prepaid:true,cd:10});}}});
  };});
  wrap('_necroSkeletonDerive',function(old){return function(e,owner){var d=old.apply(this,arguments);if(enabled()&&e._relicNecroDamage)d.dmgMult*=e._relicNecroDamage;return d;};});
  wrap('hasSummonCtrlRing',function(old){return function(owner){owner=owner||playerNow();return old.apply(this,arguments)||(enabled()&&!!source(owner,189));};});
  
  
  wrap('hasPolyRing',function(old){return function(){return old.apply(this,arguments)||(enabled()&&!!source(playerNow(),212));};});
  wrap('_sumCountFor',function(old){return function(name,owner){owner=owner||playerNow();if(!enabled())return old.apply(this,arguments);var e=W._sumTierOf(name);if(!e)return 0;var original=old.apply(this,arguments),src=source(owner,189);if(!src)return original;var cap=W.hasSummonCtrlRing(owner)?e.tier.ringCap:e.tier.cap,c=R.dispatch('summonLimit',{actor:owner,value:cap,main:false},src);if(e.tier.fixedCount)return Math.max(1,Math.floor(c.value));return Math.max(0,Math.min(Math.floor(c.value),Math.floor((num(owner.d&&owner.d.cha)+6)/e.tier.div)));};});
  wrap('_sumDeriveAny',function(old){return function(e,owner){owner=owner||ownerOf(e);if(enabled())syncSummonHp(e,owner,false);var d=old.call(this,e,owner);if(enabled()){var c=companionStats(owner,e,{});d=Object.assign({},d);if(c.attackSpeedPct)d.aspd/=1+c.attackSpeedPct/100;}return d;};});
  wrap('petDerive',function(old){return function(e){var d=old.apply(this,arguments);if(!enabled()||!d)return d;var c=companionStats(playerNow(),e,d);d._relicCritChance=c.stats.critChance||0;if(c.attackSpeedPct)d.atkItv/=1+c.attackSpeedPct/100;return d;};});
  wrap('petMhpEff',function(old){return function(e){return enabled()?maxHp(e):old.apply(this,arguments);};});
  wrap('petAttackOnce',function(old){return function(e,d,target,forceCrit,addDmg,skName){if(!enabled())return old.apply(this,arguments);var self=this,args=Array.prototype.slice.call(arguments),cur=context();if(!forceCrit&&d&&Math.random()<(d._relicCritChance||0))args[3]=true;var c=cur&&cur.companion===e?cur:{owner:playerNow(),companion:e,origin:'normal',mult:1,skillId:skName||null,hitSeen:false};return withContext(c,function(){return old.apply(self,args);});};});
  wrap('petCastSkill',function(old){return function(e,d,target){if(!enabled())return old.apply(this,arguments);var self=this,args=arguments,cur=context(),c=cur&&cur.companion===e?cur:{owner:playerNow(),companion:e,origin:'normal',mult:1,skillId:'pet-skill',hitSeen:false};return withContext(c,function(){return old.apply(self,args);});};});
  ['summonV2AttackOnce','spiritAttackOnce'].forEach(function(name){wrap(name,function(old){return function(e){if(!enabled())return old.apply(this,arguments);var self=this,args=arguments,owner=(name==='spiritAttackOnce'?args[2]:args[3])||ownerOf(e),cur=context(),c=cur&&cur.companion===e?cur:{owner:owner,companion:e,origin:'normal',mult:1,skillId:null,hitSeen:false};return withContext(c,function(){return old.apply(self,args);});};});});
  wrap('summonV2CastFor',function(old){return function(){var before=(playerNow().summonsV2||[]).slice(),result=old.apply(this,arguments);if(enabled()&&result)(playerNow().summonsV2||[]).forEach(function(e){if(before.indexOf(e)<0)syncSummonHp(e,playerNow(),true);});return result;};});
  wrap('buildSummon',function(old){return function(sk,def,duration,owner){var e=old.apply(this,arguments);if(enabled())syncSummonHp(e,owner||playerNow(),true);return e;};});
  wrap('summonV2List',function(old){return function(){var list=old.apply(this,arguments);return enabled()?list.concat(extraKings.get(playerNow())||[]):list;};});
  wrap('summonRenderList',function(old){return function(){var list=old.apply(this,arguments);return enabled()?uniq(list.concat(characters().flatMap(function(a){return extraKings.get(a)||[];}))):list;};});
  wrap('_petPickTarget',function(old){return function(e){var c=e&&e._relicCommand;return enabled()&&c&&c.until>now()&&live(c.target)?c.target:old.apply(this,arguments);};});
  wrap('summonV2Tick',function(old){return function(){var result=old.apply(this,arguments);extraTick();return result;};});
  wrap('petDevotionGrant',function(old){return function(e){var before=maxHp(e),ratio=hp(e)/before,result=old.apply(this,arguments);if(enabled()){var owner=playerNow(),s=source(owner,245);if(s){e._reviveGuardUntil=Math.max(e._reviveGuardUntil||0,Math.round(now()*10)+80);dispatchCompanion('petRevive',owner,e,{});e.hp=Math.min(maxHp(e),Math.max(hp(e),Math.floor(maxHp(e)*ratio)));}}return result;};});
  
  
  
  function djinnSource(){var p=playerNow();return enabled()&&p?source(p,232):null;}
  function djinnBonus(e,s){
    if(!e||e._downed||!s)return;var pct=s.stage>=2?1:s.stage>=1?.8:0;
    if(pct){var m=reviveMaxHp(e),want=Math.max(1,Math.floor(m*pct));if(e.curHp!=null&&kindOf(e)!=='pet')e.curHp=Math.max(num(e.curHp),want);else e.hp=Math.max(num(e.hp),want);}
    if(s.stage>=2)R.api.buff(e,s.key+':reviveGuard',{invulnerable:true},5);
    if(s.stage>=4)R.api.buff(e,s.key+':renewed',{directDamageMult:2},10);
  }
  function djinnFree(){
    var s=djinnSource();if(!s||s.stage<3)return;var p=playerNow(),DC=W.__afkDreamCost,mercCd=!!(DC&&DC.onCd&&DC.onCd());
    var wild=typeof W._petInWild!=='function'||W._petInWild();
    var fallen=downedCompanions(p).filter(function(e){var pet=kindOf(e)==='pet';return !mercCd&&!e._afkCharmDoom&&(pet?wild:!p.dead);});
    if(!fallen.length||!R.api.cooldown(p,s.key,'heal',10,true))return;
    (s.stage>=4?fallen:fallen.slice(0,1)).forEach(function(e){if(revive(e,{owner:p,source:s.key,hpPct:1,free:true})){djinnBonus(e,s);try{W.logSys('<span class="text-emerald-300 font-bold">\u3010\u5de8\u9748\u7684\u627f\u8afe\u3011\u514d\u8cbb\u6551\u56de '+(e._allyName||e.form||'\u540c\u4f34')+'\u3002</span>');}catch(_){}}});
  }
  wrap('playerHasAutoReviveEarring',function(old){return function(){return enabled()&&source(playerNow(),232)?true:old.apply(this,arguments);};});
  wrap('tryAutoReviveMercScroll',function(old){return function(ally){var was=!!(ally&&ally._downed),r=old.apply(this,arguments);if(was&&ally&&!ally._downed)djinnBonus(ally,djinnSource());return r;};});
  wrap('_petReviveDone',function(old){return function(e,via){var r=old.apply(this,arguments);if(/\u81ea\u52d5/.test(String(via||'')))djinnBonus(e,djinnSource());return r;};});
  wrap('alliesTick',function(old){return function(){try{djinnFree();}catch(e){}return old.apply(this,arguments);};});
  wrap('petsTick',function(old){return function(){try{djinnFree();}catch(e){}return old.apply(this,arguments);};});
  wrap('hasLoadFreeRegen',function(old){return function(){var s=source(playerNow(),239);return old.apply(this,arguments)||(enabled()&&s&&s.stage>=3);};});
  wrap('computeThreatMult',function(old){return function(owner){var value=old.apply(this,arguments);return enabled()&&owner&&owner.eq?R.dispatch('threat',{actor:owner,value:value,main:false}).value:value;};});

  Object.assign(R.api,{team:team,pets:pets,summons:summons,mhp:maxHp,necroSkeletons:necroSkeletons,healBeneficiaries:beneficiaries,
    summonSkeleton:summonSkeleton,summonKing:summonKing,commandKings:commandKings,companionAttack:companionAttack,
    downedCompanions:downedCompanions,hasReviveScroll:hasReviveScroll,revive:revive,threat:threat,healSpellAmount:healSpellAmount,
    healSpell:function(target,skillId,opt){opt=opt||{};var ac=active(),owner=opt.owner||ac&&ac.actor||playerNow();return R.api.heal(target,healSpellAmount(target,skillId,owner)*(opt.mult||1),opt);},
    reduceCompanionSkillCooldown:function(e,mult){if(e._castCd>0)e._castCd*=mult;else stamp(e,'_relicNextSkillWait',mult);},
    payHp:function(e,amount){var key=e.curHp!=null?'curHp':'hp',paid=Math.min(Math.max(0,hp(e)-1),Math.max(0,amount));e[key]-=paid;return paid;}
  });
  W.AFK_RELIC_COMPANIONS={context:context,companionContext:companionContext,companionStats:companionStats,damageMult:damageMult,maxHp:maxHp,ownerOf:ownerOf,kindOf:kindOf,
    petSkillCost:petSkillCost,nextPetSkillWait:nextPetSkillWait,incoming:incoming,afterIncoming:afterIncoming,petSlots:petSlots,trackingChance:trackingChance,trackingHit:trackingHit,isTracked:isTracked,
    regenAmount:regenAmount,knockback:knockback,weightInfo:weightInfo,itemWeight:itemWeight,equipmentCapacity:equipmentCapacity,tick:extraTick,summonSkeleton:summonSkeleton,summonKing:summonKing,commandKings:commandKings,
    companionAttack:companionAttack,revive:revive,extraKings:function(owner){return (extraKings.get(owner||playerNow())||[]).slice();}};
})(window);

}catch(e){try{console.error("[pack] afk-relic-companions.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function(W){
  'use strict';
  var R=W.AFK_RELIC_RUNTIME;if(!R)return;
  var pending=new WeakMap(),originals={},seq=0,counterContext=null;
  var enabled=function(){return R.enabled?R.enabled():!W.AFK_TOGGLES||W.AFK_TOGGLES.enabled('relicfx');};
  var playerNow=function(){return typeof player!=='undefined'?player:null;};
  var now=function(){return R.api.now?R.api.now():typeof state!=='undefined'?Number(state.ticks||0)/10:0;};
  var num=function(n){return Number.isFinite(Number(n))?Number(n):0;};
  var canonical=function(k){return {slowAtk:'slow',slowatk:'slow',bind:'root',potionfrost:'potionFrost',foulwater:'foulWater'}[k]||k;};
  var nativeKey=function(k){return {slow:'slowAtk',root:'bind'}[k]||k;};
  var IMM={freeze:'immFreeze',stun:'immStun',stone:'immStone',paralyze:'immParalyze',sleep:'immSleep',slow:'immSlow',root:'immBind',poison:'immPoison',burn:'immBurn',blind:'immBlind',silence:'immSilence',fear:'immFear'};
  var RES={freeze:'freezeResist',stun:'stunResist',paralyze:'paralyzeResist',sleep:'sleepResist',slow:'slowResist',poison:'poisonResist'};
  var STATUS_KEYS=['freeze','stun','stone','sleep','paralyze','poison','burn','scald','bleed','blind','weaken','disease','silence','magicseal','slow','slowAtk','bind','fear','potionFrost','foulWater','armorBreak','evilAura','cleave','broken'];
  function slots(){return typeof WEIGHT_COUNT_SLOTS!=='undefined'?WEIGHT_COUNT_SLOTS:['wpn','offwpn','shield','helm','armor','shin','tshirt','cloak','gloves','boots','amulet','ear1','ear2','ring1','ring2','ring3','ring4','belt','eye','pet','doll'];}
  function definitions(actor){
    var G=W.AFK_RELIC_GM,eq=G&&G.realEquipment?G.realEquipment(actor):actor&&actor.eq||{},src=R.sources(actor),keys={};
    src.forEach(function(s){keys[s.key]=true;});
    var out=slots().map(function(k){var e=eq[k],d=e&&DB.items[e.id];return d&&!keys[d.relicBase||e.id]?d:null;}).filter(Boolean);
    return out.concat(src.map(function(s){return s.def;}));
  }
  function inferredAttacker(attacker){var c=R.context&&R.context();return attacker||c&&c.attacker||null;}
  function teamStatus(actor,kind){
    var out={immune:false,resist:0},members=R.api.team?R.api.team():[actor];if(members.indexOf(actor)<0)return out;
    members.forEach(function(a){var c=R.state(a,'_derived').context;if(!c)return;if((c.teamImmunities||[]).indexOf(kind)>=0)out.immune=true;out.resist+=num(c.teamAbnormalResist);});
    return out;
  }
  function immunity(actor,kind,roll){
    var field=IMM[kind],resField=RES[kind],imm=!!(actor&&field&&actor[field]),pct=0,d=actor&&actor.d||{};
    definitions(actor).forEach(function(def){if(field&&def[field])imm=true;if(resField)pct+=num(def[resField]);pct+=num(def.abnormalResist);});
    if(field&&d[field])imm=true;
    if((kind==='poison'||kind==='paralyze')&&d.immPoison)imm=true;
    if(kind==='stun'&&(actor.skills||[]).indexOf('sk_royal_kingguard')>=0)pct+=20;
    var team=teamStatus(actor,kind);imm=imm||team.immune;pct+=team.resist;
    var derived=R.state(actor,'_derived').context;if(kind==='fear'&&derived&&derived.immuneFear)imm=true;
    var buffs=R.state(actor,'_buffs');Object.keys(buffs).forEach(function(k){var b=buffs[k],v=b.values&&b.values.immune;if(b.until>now()&&(v===kind||Array.isArray(v)&&v.indexOf(kind)>=0))imm=true;});
    return {immune:imm||!!(roll&&pct>0&&Math.random()*100<Math.min(100,pct)),nativeImmune:imm,resistPct:Math.min(100,pct)};
  }
  function prepare(actor,kind,duration,attacker,opt){
    opt=opt||{};kind=canonical(kind);var check=enabled()?immunity(actor,kind,!!opt.roll):{immune:false};
    var c={actor:actor,recipient:actor,target:inferredAttacker(attacker),attacker:inferredAttacker(attacker),statusKind:kind,duration:Math.max(0,num(duration)),
      immune:!!(opt.immune||check.immune),blocked:false,applied:false,main:false,direct:false,statusAttemptId:++seq,native:true};
    if(enabled())R.dispatch('beforeStatus',c);c.blocked=!!c.immune;return c;
  }
  function report(c){
    if(!c||c._statusReported||!enabled())return c;c._statusReported=true;c.resolved=true;c.blocked=!!c.immune;
    R.dispatch('onStatusAttempt',c);return c;
  }
  function resisted(actor,kind,attacker){
    if(!actor)return false;var k=canonical(kind),c=prepare(actor,k,0,attacker,{roll:true});
    var all=pending.get(actor)||{};pending.set(actor,all);all[k]={context:c,at:now()};
    if(c.immune){delete all[k];report(c);}return !!c.immune;
  }
  function knownImmune(actor,kind,flag,attacker){
    if(!flag)return false;if(!enabled())return true;
    var c=prepare(actor,kind,0,attacker,{immune:true});report(c);return true;
  }
  function ended(actor,key,reason){
    if(!enabled()||!actor||STATUS_KEYS.indexOf(key)<0)return;
    R.dispatch('onStatusEnd',{actor:actor,recipient:actor,statusKind:canonical(key),removed:reason!=='natural',natural:reason==='natural',reason:reason||'cleanse',main:false,direct:false});
  }
  function setStatus(actor,key,ticks,attacker){
    if(!actor)return 0;var st=actor.statuses||actor._statuses||actor.st||(actor.statuses={}),old=num(st[key]);ticks=Math.max(0,num(ticks));
    if(!enabled()){st[key]=ticks;return ticks;}
    if(ticks<=0){st[key]=0;if(old>0)ended(actor,key,'cleanse');return 0;}
    var k=canonical(key),all=pending.get(actor),saved=all&&all[k],c;
    if(saved&&saved.at===now()&&(!attacker||!saved.context.attacker||saved.context.attacker===attacker)){
      c=saved.context;delete all[k];c.duration=ticks/10;c.attacker=inferredAttacker(attacker)||c.attacker;c.target=c.attacker;
      R.dispatch('beforeStatus',c);c.blocked=!!c.immune;
    }else c=prepare(actor,k,ticks/10,attacker,{roll:false});
    if(c.immune){report(c);return old;}
    st[key]=Math.max(1,Math.round(c.duration*10));c.applied=true;c.duration=st[key]/10;report(c);
    return st[key];
  }
  function shortenStatus(actor,key,ticks){var st=actor&&(actor.statuses||actor._statuses||actor.st);if(!st)return 0;var old=num(st[key]);st[key]=Math.max(0,num(ticks));if(old>0&&st[key]===0)ended(actor,key,'hit');return st[key];}
  function legacyStatusHeal(actor,before){
    if(!before||!actor||actor.dead||actor._downed||R.api.hp(actor)<=0)return;
    var st=actor.statuses||actor._statuses||{};if(!STATUS_KEYS.some(function(k){return st[k]>0&&!before[k];}))return;
    R.sources(actor).filter(function(s){return s.def.statusHealHp;}).forEach(function(s){var actual=R.procHeal(actor,num(s.def.statusHealHp),s.key);if(actual>0&&typeof W.logCombat==='function')W.logCombat('\u3010'+s.def.n+'\u3011\u7570\u5e38\u72c0\u614b\u6fc0\u767c\u751f\u6a5f\uff0c\u6062\u5fa9 '+actual+' \u9ede HP\u3002','heal',actor===playerNow()?undefined:'mercenary');});
  }
  function legacyDamageHeal(actor,old,args,receiver){
    if(!enabled())return old.apply(receiver,args);
    if(!actor||actor.dead||actor._downed||R.api.hp(actor)<=0)return;
    var d=actor.d||{};if(!d.onDmgHeal)return old.apply(receiver,args);var s=R.sources(actor).find(function(x){return x.def.onDmgHeal===d.onDmgHeal;});if(!s)return old.apply(receiver,args);
    var skill=s.def.onDmgHeal,amount=R.api.healSpellAmount?R.api.healSpellAmount(actor,skill,actor):0;
    var actual=R.api.heal(actor,amount,{owner:actor,source:s.key,cd:Math.max(10,num(s.def.onDmgHealCd))});
    if(actual>0){actor._shellHealCd=Math.round((now()+Math.max(10,num(s.def.onDmgHealCd)))*10);if(typeof W.logCombat==='function')W.logCombat('\u3010'+s.def.n+'\u3011\u53d7\u64ca\u81ea\u7652\uff0c\u6062\u5fa9 '+actual+' \u9ede HP\u3002','heal',actor===playerNow()?undefined:'mercenary');if(typeof W.updateUI==='function')W.updateUI();}
    return actual;
  }
  
  
  
  
  function syncMovement(){
    if(!enabled()||typeof state==='undefined'||typeof mapState==='undefined')return;
    var map=mapState.current,p=playerNow(),time=now(),rows=mapState.mobs||[];
    var fixed=typeof PURE_BOSS_MAPS!=='undefined'&&PURE_BOSS_MAPS.indexOf(map)>=0||typeof KING_ROOMS!=='undefined'&&!!KING_ROOMS[map]||map==='antharas_lair';
    var alive=rows.some(function(m){return m&&!m._dead&&R.api.hp(m)>0;});
    var queued=(mapState.spawnAt||[]).some(function(t){return t!=null&&Number.isFinite(Number(t))&&Number(t)>=Number(state.ticks);});
    var walking=!!(state.running&&p&&!p.dead&&!/^town_/.test(map||'')&&!fixed&&!alive&&queued);
    (R.api.team?R.api.team():[p]).filter(Boolean).forEach(function(actor){
      var m=R.state(actor,'_movement');
      if(m.map!==map){m.map=map;m.last=time;m.moving=false;m.movingSince=null;m.movingFor=0;}
      var buffs=R.state(actor,'_buffs'),blocked=Object.keys(buffs).some(function(k){return buffs[k].until>time&&(buffs[k].values.immobilized||buffs[k].values.cannotAct);});
      var moving=walking&&!blocked&&!actor.dead&&!actor._downed&&R.api.hp(actor)>0,started=moving&&!m.moving;
      if(started){m.movingSince=time;m.last=time;}
      else if(!moving&&m.moving){m.last=time;m.movingSince=null;}
      m.moving=moving;m.movingFor=moving?Math.max(0,time-m.movingSince):0;
      if(moving)m.last=time;
      if(started)R.dispatch('move',{actor:actor,main:false,direct:false,reason:'encounter-travel'});
    });
  }
  function wrap(name,make){var old=W[name];if(typeof old!=='function'||old._relicDefenseBridge)return;originals[name]=old;var next=make(old);next._relicDefenseBridge=true;W[name]=next;}
  
  
  
  wrap('trollCounterBarrierOnDamage',function(old){return function(mob,damage,ally){
    if(!enabled())return old.apply(this,arguments);
    var previous=counterContext;counterContext={actor:ally||playerNow(),attacker:mob};
    try{return old.apply(this,arguments);}finally{counterContext=previous;}
  };});
  var incoming=R.incoming;
  R.incoming=function(actor,amount,attacker,options){
    if(counterContext&&counterContext.actor===actor&&counterContext.attacker===attacker)
      options=Object.assign({},options||{},{origin:'reflection',main:false});
    return incoming.call(this,actor,amount,attacker,options);
  };
  
  
  
  var B=W.AFK_RELIC_WEAPON_BRIDGE,allySpellHit=B&&B.allySpellHit;
  if(allySpellHit)B.allySpellHit=function(actor,target,amount,skill,def,extra){
    if(!enabled()||!def||def.relicCatalogId<132||def.relicCatalogId>250||!def.relicBase)return allySpellHit.apply(this,arguments);
    var act=R.action&&R.action(),mult=Number(W.__afkSpellMult)||1;
    amount=Math.max(0,Math.floor(amount*mult*(typeof W.royalAllyMult==='function'?W.royalAllyMult():1)));
    amount=R.spellDamage(actor,target,amount,skill,extra||{});
    R.api.damage(target,amount,{actor:actor,source:def.relicBase,ascended:def.relicAsc!=null,type:'magic',element:skill&&skill.ele||'none',origin:act&&act.reflection?'reflection':'proc',react:false,snapshot:true,reflect:!(act&&act.reflection),settle:false});
    R.flushSpellHits(act);
    if(R.api.hp(actor)>0&&!actor.dead&&!actor._downed&&R.api.hp(target)<=0&&!target._dead&&typeof W.killMob==='function'){var ix=mapState.mobs.indexOf(target);if(ix>=0)W.killMob(ix);}
    return true;
  };
  wrap('maybeSpawnMobs',function(old){return function(){if(enabled())syncMovement();try{return old.apply(this,arguments);}finally{if(enabled())syncMovement();}};});
  wrap('playerStatusResisted',function(old){return function(kind,attacker){return enabled()?resisted(playerNow(),kind,attacker):old.apply(this,arguments);};});
  wrap('allyStatusResisted',function(old){return function(actor,kind,attacker){return enabled()?resisted(actor,kind,attacker):old.apply(this,arguments);};});
  wrap('_statusInflictHeal',function(old){return function(before){return enabled()?legacyStatusHeal(playerNow(),before):old.apply(this,arguments);};});
  wrap('_allyStatusInflictHeal',function(old){return function(actor,before){return enabled()?legacyStatusHeal(actor,before):old.apply(this,arguments);};});
  wrap('_relicOnDamageHeal',function(old){return function(){return legacyDamageHeal(playerNow(),old,arguments,this);};});
  wrap('_allyRelicOnDamageHeal',function(old){return function(actor){return legacyDamageHeal(actor,old,arguments,this);};});
  W.AFK_RELIC_DEFENSE_BRIDGE={prepareStatus:prepare,reportStatus:report,resisted:resisted,knownImmune:knownImmune,setStatus:setStatus,shortenStatus:shortenStatus,statusEnded:ended,canonicalStatus:canonical,legacyStatusHeal:legacyStatusHeal,syncMovement:syncMovement};
})(window);

}catch(e){try{console.error("[pack] afk-relic-defense-bridge.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(function(){
  'use strict';
  var W=window,R=W.AFK_RELIC_RUNTIME;if(!R)return;
  var originals=new WeakMap(),CORE=['leather','bone','dk','silver','oasis','gnome','mage','kurt','steel','mr','guard','kinglord','demon','darkelf','orin','icequeen_charm','frost','bluepirate','emperor','priest'];
  var SHERINE=['\u7d05\u7345','\u767d\u9ce5','\u9435\u885b','\u9e97\u4eba','\u75be\u98a8','\u6708\u5149','\u5b78\u5f92','\u9b54\u5973','\u6697\u5f71','\u5e7b\u89ba','\u9f8d\u8840','\u72c2\u6012'];
  function eqOf(p){var a=R.action();return originals.get(p)||a&&a.gm&&a.actor===p&&a.gmOriginalEquipment||p&&p.eq||{};}
  function armor(p){return R.enabled()&&Object.values(eqOf(p)).some(function(e){return e&&String(e.id)==='99998'&&!!W.LineageOwnerGuard?.allowed(p,e);});}
  function gm(p){return R.enabled()&&Object.values(eqOf(p)).some(function(e){return e&&['99999','99998'].indexOf(String(e.id))>=0&&!!W.LineageOwnerGuard?.allowed(p,e);});}
  function install(id,type,name,slot){
    var d={n:name,type:type,slot:slot,req:'all',gmOnly:true,noEnhance:true,noAscUp:true,noTrade:true,noSell:true,noUse:true,gachaWeight:0,p:0,weight:0,relicAsc:5,relicPlus:0,relicFixed:true,c:'text-fuchsia-200',img:type==='wpn'?'assets/icons/weapons/\u771f\uff0e\u51a5\u7687\u57f7\u884c\u528d.png':'assets/icons/armors/\u771f\uff0e\u51a5\u7687\u93a7\u7532.png',d:'\u3010GM \u5c08\u5c6c\u30fb\u6607\u83ef\u652f\u914d\uff0b5\u3011\n'+(type==='wpn'?'\u842c\u5175\u540c\u9cf4\uff0c\u842c\u8c61\u6b78\u4e00\u3002':'\u5343\u91cd\u7532\u5191\uff0c\u773e\u795e\u4e4b\u5951\u3002')+'\n\u540c\u6642\u5177\u5099\u5168\u90e8 250 \u4ef6\u907a\u7269\u7684\u7d42\u968e\u6548\u679c\uff1b\u539f\u6709\u89f8\u767c\u689d\u4ef6\u8207\u5404\u81ea\u51b7\u537b\u7167\u5e38\u751f\u6548\u3002'+(type==='arm'?'\u53e6\u555f\u7528\u5168\u90e8 57 \u7d44\u5957\u88dd\u6548\u679c\u3002':'')+'\n\u540c\u6e90\u6548\u679c\u53ea\u751f\u6548\u4e00\u6b21\u3002\u72c0\u614b\u56fa\u5b9a\uff0c\u4e0d\u53ef\u5f37\u5316\u3001\u5408\u6210\u6216\u9032\u5316\u3002'};
    if(type==='wpn'){d.dmgS=1;d.dmgL=1;d.oneHand=true;}
    Object.defineProperty(DB.items,String(id),{value:d,writable:true,configurable:true,enumerable:false});
  }
  install(99999,'wpn','\u842c\u8c61\u652f\u914d\u8005\u30fbGM \u6b66\u5668','wpn');install(99998,'arm','\u842c\u8c61\u652f\u914d\u8005\u30fbGM \u795e\u7532','armor');
  function setCount(p,out){if(!armor(p))return out;CORE.forEach(function(k){out[k]=Math.max(out[k]||0,99);});return out;}
  W.__afkGmSetCount=setCount;
  var oldSet=W.__afkSetBoost;W.__afkSetBoost=function(p,c){if(oldSet)oldSet.apply(this,arguments);setCount(p,c);};
  function pluginSets(p,c,seen){if(!armor(p))return;var I=W.__afkSets&&W.__afkSets.items||{};Object.keys(I).forEach(function(k){seen[k]=1;if(I[k].set)c[I[k].set]=99;});}
  function sherine(p,c){if(armor(p))SHERINE.forEach(function(k){c[k]=5;});}
  function hasMember(p,id){return armor(p)&&/^acc_(purify_earring|curse_(red|blue|green))$/.test(id)||Object.values(eqOf(p)).some(function(e){return e&&e.id===id;});}
  function mergeForms(p){
    if(!armor(p))return;
    var forms=[];if(typeof SET_POLY_FORMS!=='undefined')['dk','kurt','demon','darkelf'].forEach(function(k){if(SET_POLY_FORMS[k])forms.push(SET_POLY_FORMS[k]);});
    if(typeof findPolyForm==='function'&&typeof makePolyState==='function')['\u53cd\u738b\u80af\u6069','\u8cfd\u5c3c\u65af'].forEach(function(n){var f=findPolyForm(n);if(f)forms.push(makePolyState(f.form,f.color));});
    if(!forms.length)return;
    var f=Object.assign({},forms[0]),stats=['md','mh','rd','rh','ed','eh','mgd','sp','mpr','ac','er','mr'];stats.forEach(function(k){f[k]=forms.reduce(function(s,x){return s+(Number(x[k])||0);},0);});
    ['atk','wlk','cast','stun'].forEach(function(k){var ns=forms.map(function(x){return Number(x[k]);}).filter(function(n){return n>0;});if(ns.length)f[k]=Math.min.apply(Math,ns);});
    f.n='\u842c\u8c61\u652f\u914d\u8005';p._setPoly=f;
  }
  var re=W.recomputeStats;
  if(typeof re==='function')W.recomputeStats=function(){
    var p=player;if(!gm(p)||originals.has(p))return re.apply(this,arguments);
    var real=p.eq,projection={};Object.keys(real).forEach(function(k){var e=real[k],d=e&&DB.items[e.id];if(!d||!R.byKey[d.relicBase||e.id]||d.gmOnly)projection[k]=e;});
    R.sources(p).forEach(function(s){var id='gm_source_'+s.catalogId,d=Object.assign({},s.def);d.relicProjected=true;d.weight=0;delete d.set;Object.defineProperty(DB.items,id,{value:d,writable:true,configurable:true,enumerable:false});projection['_gm_'+s.catalogId]={id:id,en:0,_relicVirtual:true};});
    originals.set(p,real);p.eq=projection;
    try{return re.apply(this,arguments);}finally{p.eq=real;originals.delete(p);}
  };
  function packet(actor,target){
    var B=W.AFK_RELIC_WEAPON_BRIDGE;if(!B||!B.nativeSegment||!target)return false;
    var current=R.action();if(current&&current.gm)return false;
    var sources=R.sources(actor).slice(),a=R.nextAction(actor,'normal'),before=R.setAction(a),total=0,segments=0;
    a.gm=true;a.gmSources=sources;a.gmOriginalEquipment=Object.assign({},eqOf(actor));a.gmRoot=a;a.gmArmor=armor(actor);a.context={actor:actor,target:target,main:true,direct:true,origin:'normal'};
    try{sources.filter(function(s){return s.catalogId<=131;}).forEach(function(s){
      if(actor.dead||actor._downed||R.api.hp(actor)<=0)return;
      if(!target||target._dead||R.api.hp(target)<=0)target=R.api.targets()[0];if(!target)return;
      a.context={actor:actor,target:target,sourceId:s.key,item:s.def,source:s.def,asc:s.asc,stage:s.stage,channelKey:s.key,main:true,direct:true,origin:'normal'};a.source=s.key;
      total+=Number(B.nativeSegment(target,s.def,{id:s.key,en:0,_relicProjection:true},{actor:actor}))||0;segments++;
    });}finally{try{R.finishAction(a);}finally{R.setAction(before);if(a.gmRecalc)R.recalc(actor);}}
    return {segments:segments,damage:total};
  }
  function grant(){throw new Error('GM \u88dd\u5099\u4e0d\u958b\u653e\u767c\u653e\uff0c\u53ea\u4fdd\u7559\u5e33\u865f\u5df2\u7d81\u5b9a\u7684\u539f\u6709\u88dd\u5099\u3002');}
  W.AFK_RELIC_GM={active:gm,armorActive:armor,realEquipment:eqOf,setCount:setCount,pluginSets:pluginSets,sherine:sherine,hasMember:hasMember,mergeForms:mergeForms,packet:packet,grant:grant,setConfigurations:57};
  W.__afkGM=W.AFK_RELIC_GM;
})();

}catch(e){try{console.error("[pack] afk-relic-gm.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, GM_WPN = '99999';
  var LEARN_KEYS = ['reqM', 'reqE', 'reqK', 'reqI', 'reqDk', 'reqD', 'reqW', 'reqRoy'];
  var learnable = null;
  var allSkills = function () {
    if (learnable) return learnable;
    learnable = Object.keys(DB.skills || {}).filter(function (id) { var sk = DB.skills[id]; return sk && LEARN_KEYS.some(function (k) { return sk[k] != null; }); });
    return learnable;
  };
  var check = function () {
    var p = (typeof player !== 'undefined') ? player : null;
    if (!p || !p.cls || p.classicMode) return;
    if (typeof _recomputingAlly !== 'undefined' && _recomputingAlly) return;
    p.skills = p.skills || [];
    
    if (Array.isArray(p._afkGmLearned) && p._afkGmLearned.length) {
      var hv = {}; p.skills.forEach(function (s) { hv[s] = 1; });
      p._afkGmLearned.forEach(function (id) { if (!hv[id] && DB.skills[id]) p.skills.push(id); });
    }
    if (!p.eq || !p.eq.wpn || String(p.eq.wpn.id) !== GM_WPN) return;
    if (!Array.isArray(p._afkGmLearned) || p._afkGmLearned.length < allSkills().length) p._afkGmLearned = allSkills().slice();
    var have = {}; p.skills.forEach(function (s) { have[s] = 1; });
    var add = allSkills().filter(function (id) { return !have[id]; });
    if (!add.length) return;
    Array.prototype.push.apply(p.skills, add);
    try { if (typeof logSys === 'function') logSys('<span class="text-fuchsia-300 font-bold">\u842c\u8c61\u652f\u914d\u8005\u7684\u529b\u91cf\u6e67\u5165\u8166\u6d77\u2014\u2014\u4f60\u5b78\u6703\u4e86 ' + add.length + ' \u7a2e\u9b54\u6cd5\u8207\u6280\u80fd\uff08\u5378\u4e0b\u6b66\u5668\u4e5f\u4e0d\u6703\u907a\u5fd8\uff09\u3002</span>'); } catch (e) {}
    try { if (typeof saveGame === 'function') setTimeout(function () { try { saveGame(); } catch (e) {} }, 0); } catch (e) {}
  };
  if (typeof W.recomputeStats === 'function') {
    var o = W.recomputeStats;
    W.recomputeStats = function () { var r = o.apply(this, arguments); try { check(); } catch (e) {} return r; };
  }
  W.AFK_GM_SKILLS = { check: check, list: allSkills };
  console.log('[AFK-gm-skills] \u5df2\u555f\u7528\uff1a\u88dd\u5099 GM \u5c08\u5c6c\u6b66\u5668\u81ea\u52d5\u5b78\u6703\u5168\u90e8\u9b54\u6cd5\u8207\u6280\u80fd');
})();

}catch(e){try{console.error("[pack] afk-gm-skills.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W=window,R=W.AFK_RELIC_RUNTIME;
  if(!R||typeof DB==='undefined')return;
  var api=R.api,native={},procDepth=0;
  function enabled(){return R.enabled();}
  function weapon(a){return a&&a.eq&&a.eq.wpn&&DB.items[a.eq.wpn.id];}
  function live(a){return !!(a&&!a.dead&&!a._downed&&api.hp(a)>0);}
  function wrap(name,make){var old=W[name];if(typeof old!=='function'||old._fullRelicIntegration)return;native[name]=old;var next=make(old);next._fullRelicIntegration=true;W[name]=next;}
  function locked(a){var b=R.state(a,'_buffs'),now=api.now();return Object.keys(b).some(function(k){return b[k].until>now&&(b[k].values.cannotAct||b[k].values.immobilized);});}
  function settle(){if(typeof mapState==='undefined'||typeof W.killMob!=='function')return;mapState.mobs.slice().forEach(function(m){if(m&&!m._dead&&api.hp(m)<=0){var i=mapState.mobs.indexOf(m);if(i>=0)W.killMob(i);}});}
  function attackAction(a,fn,self,args){
    if(!enabled())return fn.apply(self,args);
    if(!live(a)||locked(a))return;
    var prev=R.action(),w=weapon(a),act=R.nextAction(a,'normal');
    act.weapon=w;act.source=w&&w.relicBase;act.context={actor:a,weapon:w,sourceId:act.source,main:true,direct:true,origin:'normal'};
    if(W.AFK_RELIC_GM&&W.AFK_RELIC_GM.active(a)&&!(prev&&prev.gm)){
      var t=typeof getTarget==='function'?getTarget():api.targets()[0];
      var packet=W.AFK_RELIC_GM.packet(a,t);settle();return packet;
    }
    R.setAction(act);
    try{return fn.apply(self,args);}finally{R.finishAction(act);settle();R.setAction(prev);}
  }
  wrap('playerAttack',function(old){return function(){return attackAction(player,old,this,arguments);};});
  wrap('allyAttackOnce',function(old){return function(a){return attackAction(a,old,this,arguments);};});
  wrap('castSkill',function(old){return function(id){
    if(!enabled())return old.apply(this,arguments);
    if(!live(player)||locked(player))return false;
    var prev=R.action(),act=R.nextAction(player,typeof _autoCastNow!=='undefined'&&_autoCastNow?'auto':'normal'),sk=DB.skills[id],a=player;
    act.weapon=weapon(a);act.calculatingSpell=true;act.context={actor:a,skillId:id,skill:sk,main:false,direct:true,origin:act.origin};
    R.setAction(act);var result=false;
    try {result=old.apply(this,arguments);return result;}
    finally {
      R.finishAction(act);
      if(result){var c=Object.assign({},act.costContext||act.context,{actor:a,skillId:id,skill:sk,success:true,paidMp:act.paidMp||0,damage:act.damage||0,snapshot:act.snapshot||0,main:false,origin:act.origin});R.defenseEvent('onCast',c);}
      settle();R.setAction(prev);
    }
  };});
  function procAction(old,self,args,sourceItem){
    if(!enabled())return old.apply(self,args);
    var a=player;if(!live(a)||locked(a))return;
    var prev=R.action(),ctx=R.context(),w=sourceItem||ctx&&ctx.item||weapon(a);
    var reuse=prev&&prev.calculatingSpell&&prev.origin==='proc'&&prev.actor===a;
    var act=reuse?prev:R.nextAction(a,'proc');
    if(!reuse){act.weapon=w;act.source=w&&w.relicBase||ctx&&ctx.sourceId;act.context=Object.assign({},ctx||{},{actor:a,sourceId:act.source,item:w,asc:w&&w.relicAsc,main:false,direct:true,origin:'proc'});act.generated=true;act.calculatingSpell=true;act.reflection=!!(ctx&&ctx.origin==='reflection'||prev&&prev.reflection);R.setAction(act);}
    procDepth++;
    try{return old.apply(self,args);}finally{procDepth--;if(!reuse||procDepth===0)R.flushSpellHits(act);if(!reuse){settle();R.setAction(prev);}}
  }
  wrap('procFreeMagicSkill',function(old){return function(t,id,en,area,item){if(W.AFK_RELIC_WEAPON_BRIDGE&&item&&item.relicCatalogId<=131)return old.apply(this,arguments);return procAction(old,this,arguments,item);};});
  wrap('_procWeaponSpellHit',function(old){return function(){var w=weapon(player);if(W.AFK_RELIC_WEAPON_BRIDGE&&w&&w.relicCatalogId<=131)return old.apply(this,arguments);return procAction(old,this,arguments,null);};});
  wrap('rollHealingSpell',function(old){return function(sk,stats,caster,target){var v=old.apply(this,arguments),a=R.action();return enabled()&&a&&a.actor===caster&&a.healMult?Math.floor(v*a.healMult):v;};});
  wrap('_supHeal',function(old){return function(target,amount){
    if(target?._noHeal)return 0;
    if(!enabled()||!target)return old.apply(this,arguments);
    var c=R.context();if(c&&c.sourceId&&R.byKey[c.sourceId])return api.heal(target,amount,{owner:c.actor,source:c.sourceId});
    var n=R.foreignHeal(target,amount,'spell',{healer:(R.action()&&R.action().actor)||player});
    if(W.AFK_RELIC_DEFENSE&&W.AFK_RELIC_DEFENSE.healingReduction)n*=1-Math.min(.75,W.AFK_RELIC_DEFENSE.healingReduction(target,api.now())||0);
    var result=old.call(this,target,n);R.foreignHealDone(target,n);return result;
  };});
  wrap('tryInstakill',function(old){return function(target){var a=R.action(),prev=a&&a.executionTarget;if(a)a.executionTarget=target;try{return old.apply(this,arguments);}finally{if(a)a.executionTarget=prev;}};});
  wrap('killMob',function(old){return function(idx){
    var m=mapState.mobs[idx];if(!enabled()||!m||m._dead)return old.apply(this,arguments);
    var a=R.action(),src=m._relicLastSource||{},killer=src.actor||a&&a.actor||player;
    var c={actor:killer,target:m,main:false,direct:false,origin:src.origin||a&&a.origin||'normal',wasStone:api.hasStatus(m,'stone'),wasBurning:api.hasStatus(m,'burn'),executed:!!(src.executed||a&&a.executionTarget===m),damage:a&&a.damage||0,snapshot:a&&a.snapshot||0};
    var result=old.apply(this,arguments);
    if(m._dead&&!m._relicKillDispatched&&m.race!=='\u5efa\u7bc9'){
      R.transient(m,'_relicKillDispatched',true);
      if(live(killer))R.dispatch('onKill',c);
      
      
      api.team().forEach(function(owner){if(owner===killer||!live(owner))return;var s=R.sources(owner).find(function(x){return x.catalogId===196;});if(s)R.dispatch('onKill',Object.assign({},c,{actor:owner}),s);});
    }
    return result;
  };});
  wrap('changeMap',function(old){return function(){var before=mapState.current,result=old.apply(this,arguments);if(enabled()&&before!==mapState.current)api.team().forEach(function(a){var s=R.state(a,'_movement');s.last=api.now();s.movingFor=0;R.dispatch('move',{actor:a,main:false});});return result;};});
  var attr=W.__afkAttrBoost;W.__afkAttrBoost=function(a,d){if(attr)attr.apply(this,arguments);R.earlyStats(a,d);};
  
  
  R.init();
  W.__afkRelicTier=R.configure;W.__afkRelicDmg=R.beforeHit;W.__afkRelicHit=R.afterHit;
  W.AFK_RELIC_INTEGRATION={version:1,settle:settle,native:native,locked:locked};
})();

}catch(e){try{console.error("[pack] afk-relic-integration.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof CARD_MOB_INFO === 'undefined' || typeof DB === 'undefined' || typeof findPolyForm !== 'function') return;
  var copy = function (v) { return JSON.parse(JSON.stringify(v)); };
  var nativeFind = W.findPolyForm, cache = Object.create(null);
  var T=W.AFK_TOGGLES;
  if(T)T.register({id:'card-aura',name:'\u8b8a\u8eab\u5149\u74b0',desc:'\u986f\u793a\u947d\u77f3\u3001\u795e\u8a71\u3001\u5929\u4e0a\u8207\u6642\u7a7a\u8b8a\u8eab\u7684\u5149\u74b0\uff1b\u95dc\u9589\u5f8c\u4fdd\u7559\u5168\u90e8\u80fd\u529b\u3002',group:'\u904a\u6232\u4ecb\u9762',parent:'card-ascension'});
  
  
  var CEL_LORE = {"\u66d9\u5149\u8056\u9a0e": "\u66fe\u58ae\u5165\u696d\u706b\u7684\u9a0e\u58eb\uff0c\u5728\u7b2c\u4e00\u9053\u66d9\u5149\u4e2d\u91cd\u62ab\u8056\u93a7\u3002", "\u6708\u7fbd\u795e\u5f13": "\u4ee5\u6708\u5149\u7e54\u6210\u7fbd\u7bad\u7684\u795e\u5c04\u624b\uff0c\u7bad\u96e2\u5f26\u4fbf\u5316\u4f5c\u6d41\u661f\u3002", "\u71be\u5149\u8056\u8ce2": "\u7528\u71be\u767d\u8056\u5149\u66f8\u5beb\u5492\u6587\u7684\u8ce2\u8005\uff0c\u5b57\u5b57\u7686\u662f\u5be9\u5224\u3002", "\u5929\u7a79\u528d\u8056": "\u4e00\u528d\u5283\u958b\u96f2\u5c64\u7684\u528d\u8056\uff0c\u90a3\u9053\u528d\u75d5\u81f3\u4eca\u4ecd\u61f8\u5728\u5929\u7a79\u3002", "\u96f7\u9706\u5929\u5c07": "\u7d71\u5fa1\u5929\u96f7\u7684\u795e\u5c07\uff0c\u6bcf\u4e00\u6b65\u90fd\u5728\u96f2\u7aef\u843d\u4e0b\u96f7\u9cf4\u3002", "\u91d1\u8f1d\u5b88\u8b77": "\u62ab\u8457\u91d1\u8f1d\u7684\u5b88\u9580\u8005\uff0c\u8a93\u8a00\u4e0d\u8b93\u4efb\u4f55\u9ed1\u6697\u8d8a\u904e\u8eab\u5f8c\u3002", "\u711a\u5929\u6230\u795e": "\u9ede\u71c3\u5929\u7a7a\u7684\u6230\u795e\uff0c\u6240\u904e\u4e4b\u8655\u53ea\u5269\u71be\u7d05\u7684\u7126\u571f\u3002", "\u591c\u5e55\u5929\u5203": "\u85cf\u8eab\u591c\u5e55\u7684\u5929\u4e4b\u5203\uff0c\u5200\u5149\u4eae\u8d77\u6642\uff0c\u6575\u4eba\u624d\u77e5\u9577\u591c\u5df2\u81f3\u3002", "\u5929\u5f8b\u88c1\u6c7a": "\u57f7\u638c\u5929\u5f8b\u7684\u88c1\u6c7a\u8005\uff0c\u5224\u8a9e\u4e00\u51fa\uff0c\u842c\u7f6a\u7121\u6240\u9041\u5f62\u3002", "\u661f\u6d77\u9b54\u5c0e": "\u5728\u661f\u6d77\u6c72\u53d6\u9b54\u529b\u7684\u5c0e\u5e2b\uff0c\u6307\u5c16\u8f15\u9ede\u4fbf\u6709\u661f\u8fb0\u589c\u843d\u3002", "\u96f2\u7aef\u528d\u8c6a": "\u8e0f\u96f2\u800c\u884c\u7684\u528d\u8c6a\uff0c\u5200\u672a\u51fa\u9798\uff0c\u98a8\u5df2\u5148\u65b7\u3002", "\u5929\u7fbd\u7375\u661f": "\u8ffd\u7375\u661f\u8fb0\u7684\u5929\u7fbd\u5c04\u624b\uff0c\u7bad\u77e2\u5f9e\u4e0d\u843d\u7a7a\u3002", "\u5929\u5f71\u5fcd\u795e": "\u884c\u65bc\u5929\u5f71\u4e4b\u9593\u7684\u5fcd\u795e\uff0c\u9023\u6708\u5149\u4e5f\u6620\u4e0d\u51fa\u7942\u7684\u8eab\u5f62\u3002", "\u5929\u547d\u9670\u967d": "\u63a8\u6f14\u5929\u547d\u7684\u9670\u967d\u5e2b\uff0c\u7b26\u5492\u4e00\u5c55\u4fbf\u80fd\u626d\u8f49\u5409\u51f6\u3002", "\u66e6\u5149\u5c04\u624b": "\u8fce\u8457\u6668\u66e6\u62c9\u5f13\u7684\u5c04\u624b\uff0c\u7b2c\u4e00\u9053\u5149\u4fbf\u662f\u7942\u7684\u7bad\u3002", "\u5929\u7c5f\u6cd5\u5e2b": "\u4ee5\u5929\u7c5f\u70ba\u5492\u7684\u6cd5\u5e2b\uff0c\u8a60\u5531\u8072\u4e2d\u842c\u7269\u4fef\u9996\u3002", "\u5929\u96f7\u6b66\u58eb": "\u5200\u8eab\u7e8f\u7e5e\u5929\u96f7\u7684\u6b66\u58eb\uff0c\u62d4\u5200\u5373\u662f\u843d\u96f7\u3002", "\u5929\u5a01\u5927\u540d": "\u5750\u64c1\u5929\u5a01\u7684\u5927\u540d\uff0c\u4e00\u8072\u865f\u4ee4\u5343\u8ecd\u4ff1\u52d5\u3002", "\u5929\u5f13\u59ec\u6b66": "\u57f7\u638c\u5929\u5f13\u7684\u59ec\u6b66\u8005\uff0c\u512a\u96c5\u4e00\u5c04\u4fbf\u8cab\u7a7f\u96f2\u9704\u3002", "\u84bc\u7a79\u62f3\u8056": "\u4ee5\u62f3\u64bc\u52d5\u84bc\u7a79\u7684\u8056\u8005\uff0c\u62f3\u98a8\u6240\u81f3\u5c71\u5cb3\u5d29\u88c2\u3002", "\u5929\u72fc\u738b": "\u6614\u65e5\u7684\u53cd\u738b\u5316\u8eab\u5929\u72fc\uff0c\u5728\u6708\u4e0b\u91cd\u65b0\u865f\u4ee4\u7fa4\u96c4\u3002"};
  var ST_LORE = {"\u6c38\u52ab\u9a0e\u58eb": "\u5728\u7121\u76e1\u6642\u5149\u4e2d\u53cd\u8986\u6230\u6b7b\u53c8\u5fa9\u751f\u7684\u9a0e\u58eb\uff0c\u528d\u4e0a\u523b\u8457\u6c38\u52ab\u7684\u5e74\u8f2a\u3002", "\u88c2\u661f\u7375\u624b": "\u4e00\u7bad\u5c04\u7a7f\u661f\u8fb0\u7684\u7375\u624b\uff0c\u88c2\u958b\u7684\u661f\u5149\u81f3\u4eca\u4ecd\u5728\u589c\u843d\u3002", "\u842c\u8c61\u5148\u77e5": "\u770b\u76e1\u842c\u8c61\u751f\u6ec5\u7684\u5148\u77e5\uff0c\u7942\u7684\u9810\u8a00\u5c31\u662f\u672a\u4f86\u672c\u8eab\u3002", "\u865b\u7a7a\u528d\u5e1d": "\u7acb\u65bc\u865b\u7a7a\u7684\u528d\u5e1d\uff0c\u65ac\u4e0b\u7684\u4e0d\u662f\u8840\u8089\uff0c\u800c\u662f\u5b58\u5728\u3002", "\u9006\u6642\u96f7\u9706": "\u9006\u8457\u6642\u9593\u5954\u6d41\u7684\u96f7\u9706\uff0c\u7e3d\u5728\u6575\u4eba\u51fa\u624b\u4e4b\u524d\u843d\u4e0b\u3002", "\u7d42\u7109\u5b88\u9580": "\u770b\u5b88\u4e16\u754c\u7d42\u7109\u4e4b\u9580\u7684\u5de8\u4eba\uff0c\u7942\u9000\u4e00\u6b65\uff0c\u4fbf\u662f\u672b\u65e5\u3002", "\u6642\u7802\u66b4\u541b": "\u4ee5\u6642\u4e4b\u7802\u70ba\u93a7\u7684\u66b4\u541b\uff0c\u88ab\u7942\u76ef\u4e0a\u7684\u4eba\u53ea\u5269\u6700\u5f8c\u4e00\u523b\u3002", "\u8f2a\u8ff4\u528d\u9b3c": "\u56f0\u5728\u8f2a\u8ff4\u88e1\u7684\u528d\u9b3c\uff0c\u6bcf\u4e00\u4e16\u90fd\u53ea\u70ba\u4e86\u540c\u4e00\u5834\u6c7a\u9b25\u3002", "\u6b21\u5143\u88c1\u5224": "\u7a7f\u68ad\u6b21\u5143\u7684\u5be9\u5224\u8005\uff0c\u7f6a\u4eba\u9003\u5230\u54ea\u500b\u4e16\u754c\u90fd\u6703\u88ab\u627e\u5230\u3002", "\u6df7\u6c8c\u9b54\u5c0a": "\u81ea\u6df7\u6c8c\u4e2d\u8a95\u751f\u7684\u9b54\u5c0a\uff0c\u79e9\u5e8f\u5728\u7942\u9762\u524d\u53ea\u662f\u5e7b\u5f71\u3002", "\u6642\u7a7a\u528d\u8c6a": "\u65ac\u65b7\u6642\u7a7a\u7684\u528d\u8c6a\uff0c\u5200\u5149\u904e\u8655\uff0c\u6628\u65e5\u8207\u660e\u65e5\u540c\u6642\u88c2\u958b\u3002", "\u661f\u754c\u5f13\u795e": "\u5728\u661f\u754c\u4e4b\u9593\u62c9\u5f13\u7684\u795e\u7947\uff0c\u5f26\u97ff\u4e4b\u6642\u7fa4\u661f\u6539\u9053\u3002", "\u6c38\u591c\u5fcd\u7687": "\u7d71\u5fa1\u6c38\u591c\u7684\u5fcd\u7687\uff0c\u7942\u6240\u5728\u4e4b\u8655\u9ece\u660e\u6c38\u4e0d\u5230\u4f86\u3002", "\u6642\u4e4b\u5deb\u5973": "\u4f8d\u5949\u6642\u9593\u7684\u5deb\u5973\uff0c\u9234\u97f3\u4e00\u97ff\uff0c\u842c\u7269\u975c\u6b62\u3002"};
  var ZD_LORE = {"aries": "\u4ee5\u91d1\u7f8a\u6bdb\u935b\u6210\u7684\u8056\u8863\uff0c\u50b3\u8aaa\u66fe\u8f09\u8457\u738b\u5b50\u98db\u8d8a\u6012\u6d77\u3002", "taurus": "\u5316\u8eab\u767d\u725b\u7684\u5929\u795e\u6240\u907a\uff0c\u4e00\u89d2\u4fbf\u80fd\u649e\u958b\u57ce\u9580\u3002", "gemini": "\u540c\u751f\u5171\u6b7b\u7684\u96d9\u5b50\uff0c\u4e00\u4eba\u5728\u5929\u3001\u4e00\u4eba\u5728\u51a5\uff0c\u8056\u8863\u4e5f\u4e00\u5206\u70ba\u4e8c\u3002", "cancer": "\u88ab\u82f1\u96c4\u8e0f\u788e\u537b\u70ba\u5929\u540e\u9298\u8a18\u7684\u5de8\u87f9\uff0c\u7532\u6bbc\u5316\u70ba\u4e0d\u788e\u7684\u8056\u8863\u3002", "leo": "\u4ee5\u5200\u528d\u4e0d\u5165\u7684\u7345\u76ae\u88fd\u6210\uff0c\u8056\u8863\u4e0a\u4ecd\u8ff4\u76ea\u8457\u767e\u7378\u4e4b\u738b\u7684\u5486\u54ee\u3002", "virgo": "\u6b63\u7fa9\u5973\u795e\u96e2\u958b\u4eba\u9593\u6642\u7559\u4e0b\u7684\u8056\u8863\uff0c\u7d14\u767d\u4e4b\u4e2d\u4e0d\u5bb9\u534a\u9ede\u6c59\u7a62\u3002", "libra": "\u6b63\u7fa9\u5973\u795e\u624b\u4e2d\u7684\u5929\u79e4\u5316\u70ba\u8056\u8863\uff0c\u8861\u91cf\u4e16\u9593\u6bcf\u4e00\u4efd\u5584\u8207\u60e1\u3002", "scorpio": "\u5949\u547d\u523a\u6bba\u72c2\u5984\u7375\u4eba\u7684\u5929\u880d\uff0c\u6bd2\u91dd\u81f3\u4eca\u4ecd\u61f8\u5728\u590f\u591c\u7684\u5929\u7a7a\u3002", "sagittarius": "\u534a\u4eba\u99ac\u8ce2\u8005\u4ee5\u661f\u70ba\u5f13\uff0c\u8056\u8863\u7684\u91d1\u7ffc\u6703\u6307\u5f15\u8ff7\u9014\u8005\u56de\u5bb6\u3002", "capricorn": "\u7267\u795e\u70ba\u8eb2\u907f\u5de8\u7378\u800c\u5316\u8eab\u7684\u7f8a\u9996\u4e4b\u5f62\uff0c\u89d2\u5982\u65b0\u6708\uff0c\u7ffc\u5982\u5229\u5203\u3002", "aquarius": "\u70ba\u773e\u795e\u659f\u9152\u7684\u5c11\u5e74\u6240\u6301\u5bf6\u74f6\uff0c\u50be\u51fa\u7684\u6c34\u6d41\u51cd\u6210\u6c38\u6046\u7684\u51b0\u6676\u3002", "pisces": "\u4ee5\u7d72\u5e36\u76f8\u7e6b\u3001\u9003\u96e2\u5de8\u602a\u7684\u6bcd\u5b50\u96d9\u9b5a\uff0c\u8056\u8863\u4e0a\u958b\u6eff\u4e0d\u51cb\u7684\u73ab\u7470\u3002"};
  var prototypes = [
    { key:'knight', name:'\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58eb', role:'\u91cd\u7532\u9a0e\u58eb', celestial:'\u66d9\u5149\u8056\u9a0e', spacetime:'\u6c38\u52ab\u9a0e\u58eb' },
    { key:'ranger', name:'\u8389\u7d72\u5b89', role:'\u7cbe\u9748\u5f13\u624b', celestial:'\u6708\u7fbd\u795e\u5f13', spacetime:'\u88c2\u661f\u7375\u624b' },
    { key:'sage', name:'\u771f\u590f\u7d0d', role:'\u79d8\u6cd5\u8ce2\u8005', celestial:'\u71be\u5149\u8056\u8ce2', spacetime:'\u842c\u8c61\u5148\u77e5' },
    { key:'blade', name:'\u683c\u5229\u7279', role:'\u528d\u8056', celestial:'\u5929\u7a79\u528d\u8056', spacetime:'\u865b\u7a7a\u528d\u5e1d' },
    { key:'thunder', name:'\u96f7\u9706\u6b7b\u4ea1\u9a0e\u58eb', role:'\u96f7\u9706\u9a0e\u58eb', celestial:'\u96f7\u9706\u5929\u5c07', spacetime:'\u9006\u6642\u96f7\u9706' },
    { key:'golden', name:'\u9ec3\u91d1\u6b7b\u4ea1\u9a0e\u58eb', role:'\u5b88\u8b77\u9a0e\u58eb', celestial:'\u91d1\u8f1d\u5b88\u8b77', spacetime:'\u7d42\u7109\u5b88\u9580' },
    { key:'blaze', name:'\u711a\u7130\u6b7b\u4ea1\u9a0e\u58eb', role:'\u70c8\u7130\u6230\u795e', celestial:'\u711a\u5929\u6230\u795e', spacetime:'\u6642\u7802\u66b4\u541b' },
    { key:'night', name:'\u95c7\u9ed1\u6b7b\u4ea1\u9a0e\u58eb', role:'\u6697\u5f71\u528d\u58eb', celestial:'\u591c\u5e55\u5929\u5203', spacetime:'\u8f2a\u8ff4\u528d\u9b3c' },
    { key:'judge', name:'\u7279\u7f85\u65af', role:'\u5be9\u5224\u8005', celestial:'\u5929\u5f8b\u88c1\u6c7a', spacetime:'\u6b21\u5143\u88c1\u5224' },
    { key:'arcana', name:'\u4f0a\u8a69\u8482', role:'\u661f\u8853\u5e2b', celestial:'\u661f\u6d77\u9b54\u5c0e', spacetime:'\u6df7\u6c8c\u9b54\u5c0a' },
    { key:'sword', name:'\u55ac', role:'\u528d\u8c6a', celestial:'\u96f2\u7aef\u528d\u8c6a', spacetime:'\u6642\u7a7a\u528d\u8c6a' },
    { key:'star', name:'\u7d72\u8389\u5b89', role:'\u661f\u5f13\u624b', celestial:'\u5929\u7fbd\u7375\u661f', spacetime:'\u661f\u754c\u5f13\u795e' },
    { key:'shinobi', name:'\u5fcd\u8005', role:'\u5fcd\u8005', celestial:'\u5929\u5f71\u5fcd\u795e', spacetime:'\u6c38\u591c\u5fcd\u7687' },
    { key:'onmyo', name:'\u9670\u967d\u5e2b', role:'\u9670\u967d\u5e2b', celestial:'\u5929\u547d\u9670\u967d', spacetime:'\u6642\u4e4b\u5deb\u5973' },
    { key:'dawnbow', name:'\u5b89\u8fea\u65af', role:'\u5c04\u624b', celestial:'\u66e6\u5149\u5c04\u624b' },
    { key:'chant', name:'\u827e\u8fea\u723e', role:'\u6cd5\u5e2b', celestial:'\u5929\u7c5f\u6cd5\u5e2b' },
    { key:'samurai', name:'\u4f8d', role:'\u6b66\u58eb', celestial:'\u5929\u96f7\u6b66\u58eb' },
    { key:'daimyo', name:'\u5927\u540d', role:'\u5c07\u8ecd', celestial:'\u5929\u5a01\u5927\u540d' },
    { key:'hime', name:'\u59ec\u6b66\u8005', role:'\u59ec\u6b66\u8005', celestial:'\u5929\u5f13\u59ec\u6b66' },
    { key:'fist', name:'\u62c9\u66fc\u65af', role:'\u9b25\u58eb', celestial:'\u84bc\u7a79\u62f3\u8056' },
    { key:'wolf', name:'\u53cd\u738b\u80af\u6069', role:'\u738b\u8005', celestial:'\u5929\u72fc\u738b' }
  ];
  
  var MAGIC_FORMS = /\u6cd5\u5e2b|\u8ce2|\u590f\u7d0d|\u4f0a\u8a69\u8482|\u9670\u967d|\u827e\u8fea\u723e|\u5deb|\u9b54/;
  var roleOf = function (name) { if (typeof RANGED_POLY_FORMS !== 'undefined' && RANGED_POLY_FORMS.has(name)) return 'ranged'; return MAGIC_FORMS.test(name) ? 'magic' : 'melee'; };
  var SECOND = [['hpR','HP \u81ea\u7136\u6062\u5fa9'],['mpR','MP \u81ea\u7136\u6062\u5fa9'],['mr','\u9b54\u6cd5\u9632\u79a6'],['dr','\u50b7\u5bb3\u6e1b\u514d'],['er','\u9060\u8ddd\u96e2\u8ff4\u907f'],['extraMp','\u984d\u5916\u9b54\u6cd5\u9ede\u6578'],['hitstunReduce','\u53d7\u64ca\u786c\u76f4\u6e1b\u5c11 %'],['moveSpeedPct','\u79fb\u52d5\u901f\u5ea6 %']];
  var SECOND_VAL = { hpR: 5, mpR: 3, mr: 5, dr: 2, er: 3, extraMp: 3, hitstunReduce: 5, moveSpeedPct: 5 };
  var MAIN = { melee: [['meleeDmg','\u8fd1\u8ddd\u96e2\u50b7\u5bb3'],['meleeHit','\u8fd1\u8ddd\u96e2\u547d\u4e2d']], ranged: [['rangedDmg','\u9060\u8ddd\u96e2\u50b7\u5bb3'],['rangedHit','\u9060\u8ddd\u96e2\u547d\u4e2d']], magic: [['magicDmg','\u9b54\u6cd5\u50b7\u5bb3'],['magicHit','\u9b54\u6cd5\u547d\u4e2d']] };
  var TIER_SCALE = { mythic: 1, celestial: 2, spacetime: 3 };
  function bonusFor(tier, baseName, index) {
    var k = TIER_SCALE[tier] || 1, role = roleOf(baseName), out = {}, txt = [];
    MAIN[role].forEach(function (m) { out[m[0]] = 3 * k; txt.push(m[1] + ' +' + (3 * k)); });
    
    var pairs = []; for (var x = 0; x < SECOND.length; x++) for (var y = x + 1; y < SECOND.length; y++) pairs.push([x, y]);
    var pick = pairs[index % pairs.length].slice(); if (index >= pairs.length) pick.push((index - pairs.length) % SECOND.length);
    pick.forEach(function (si) { var sec = SECOND[si]; out[sec[0]] = (out[sec[0]] || 0) + SECOND_VAL[sec[0]] * k; txt.push(sec[1] + ' +' + SECOND_VAL[sec[0]] * k); });
    return { stats: out, text: '\u5c08\u5c6c\u6548\u679c\uff1a' + txt.join('\u3001').replace(/ %/g, '%').replace(/% \+(\d+)/g, ' +$1%') + '\u3002' };
  }
  var tiers = {
    mythic:{name:'\u795e\u8a71',stat:20,resist:100,mult:5,crit:0,critDamage:0,color:'#f6c766',className:'afk-card-mythic',lore:'\u91d1\u7130\u5b88\u4f4f\u4e0d\u6ec5\u7684\u8f2a\u5ed3\uff0c\u53e4\u8001\u50b3\u8aaa\u5728\u7b2c\u4e00\u64ca\u7526\u9192\u3002'},
    celestial:{name:'\u5929\u4e0a',stat:30,resist:150,mult:10,crit:10,critDamage:0,color:'#fff0b8',className:'afk-card-celestial',lore:'\u7fbd\u5149\u5c55\u958b\uff0c\u661f\u51a0\u5782\u843d\uff1b\u4e00\u64ca\u5982\u6668\u66e6\u7a7f\u900f\u9577\u591c\u3002'},
    spacetime:{name:'\u6642\u7a7a',stat:50,resist:200,mult:15,crit:15,critDamage:50,color:'#9ceaff',className:'afk-card-spacetime',lore:'\u661f\u74b0\u9006\u8f49\uff0c\u88c2\u9699\u7121\u8072\uff1b\u842c\u8c61\u5728\u540c\u4e00\u77ac\u9593\u8fce\u4f86\u7d42\u5c40\u3002'},
    samsara:{name:'\u8056\u8863',stat:100,resist:500,mult:15,crit:15,critDamage:50,color:'#fcd34d',className:'afk-card-samsara',lore:'\u9ec3\u91d1\u8056\u8863\u8986\u8eab\uff0c\u5341\u4e8c\u5bae\u7684\u661f\u5149\u5728\u6b64\u8f2a\u8ff4\u3002'}
  };
  var catalog = {mythic:[],celestial:[],spacetime:[],samsara:[]};
  
  var ZODIAC = [
    { key:'aries', z:'\u767d\u7f8a\u5ea7', base:'\u771f\u590f\u7d0d', sp:'\u661f\u5c51\u8b77\u58c1\uff1a\u53d7\u5230\u653b\u64ca\u6642 15% \u6a5f\u7387\u5b8c\u5168\u62b5\u92b7\u8a72\u6b21\u50b7\u5bb3\uff0c\u4e4b\u5f8c 10 \u79d2\u9b54\u6cd5\u9632\u79a6 +50\u3001AC -50\u3001\u8ff4\u907f +10', bonus:{} },
    { key:'taurus', z:'\u91d1\u725b\u5ea7', base:'\u9ec3\u91d1\u6b7b\u4ea1\u9a0e\u58eb', sp:'\u5de8\u89d2\u4e4b\u93a7\uff1aAC -50\u3001\u9b54\u6cd5\u9632\u79a6 +50\u3001\u4e94\u5c6c\u6027\u6297\u6027\u5404 +50\u3001\u50b7\u5bb3\u6e1b\u514d +30', bonus:{ac:-50,mr:50,resFire:50,resWater:50,resWind:50,resEarth:50,resNone:50,dr:30} },
    { key:'gemini', z:'\u96d9\u5b50\u5ea7', base:'\u95c7\u9ed1\u6b7b\u4ea1\u9a0e\u58eb', sp:'\u7570\u6b21\u5143\uff1a\u6bcf 50 \u79d2\u4e00\u6b21\uff0c\u51b7\u537b\u597d\u5f8c\u7684\u4e0b\u4e00\u64ca\u50b7\u5bb3 ×30\uff08\u512a\u5148\u65bc\u9996\u64ca\u52a0\u500d\uff0c\u4e0d\u5f71\u97ff\u9996\u64ca\u52a0\u500d\u7684\u51b7\u537b\uff09', bonus:{} },
    { key:'cancer', z:'\u5de8\u87f9\u5ea7', base:'\u7279\u7f85\u65af', sp:'\u51a5\u754c\u4e4b\u606f\uff1a\u9020\u6210\u50b7\u5bb3\u7684 3% \u8f49\u70ba\u81ea\u5df1\u7684 HP', bonus:{} },
    { key:'leo', z:'\u7345\u5b50\u5ea7', base:'\u96f7\u9706\u6b7b\u4ea1\u9a0e\u58eb', sp:'\u5149\u901f\u9023\u64ca\uff1a\u6bcf\u6b21\u9020\u6210\u50b7\u5bb3 10% \u6a5f\u7387\u8b8a\u6210 3 \u500d', bonus:{} },
    { key:'virgo', z:'\u8655\u5973\u5ea7', base:'\u4f0a\u8a69\u8482', sp:'\u5929\u821e\uff1a\u9b54\u6cd5\u50b7\u5bb3 +30\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +30\u3001\u9b54\u6cd5\u7206\u64ca\u7387 +5%\u3001\u9b54\u6cd5\u7206\u64ca\u50b7\u5bb3 +50%', bonus:{magicDmg:30,extraMp:30,magicCrit:5,magicCritDmg:50} },
    { key:'libra', z:'\u5929\u79e4\u5ea7', base:'\u55ac', sp:'\u5341\u4e8c\u6b66\u5668\uff1a\u8fd1\u8ddd\u96e2\u3001\u9060\u8ddd\u96e2\u3001\u9b54\u6cd5\u7684\u50b7\u5bb3\u3001\u547d\u4e2d\u8207\u7206\u64ca\u50b7\u5bb3\u5404 +50', bonus:{meleeDmg:50,rangedDmg:50,magicDmg:50,meleeHit:50,rangedHit:50,magicHit:50,meleeCritDmg:50,rangedCritDmg:50,magicCritDmg:50} },
    { key:'scorpio', z:'\u5929\u880d\u5ea7', base:'\u5fcd\u8005', sp:'\u8d64\u91dd\uff1a\u5c0d\u540c\u4e00\u96bb\u602a\u7269\u6bcf\u7b2c 15 \u6b21\u547d\u4e2d\uff0c\u50b7\u5bb3 ×15', bonus:{} },
    { key:'sagittarius', z:'\u5c04\u624b\u5ea7', base:'\u8389\u7d72\u5b89', sp:'\u9ec3\u91d1\u4e4b\u7bad\uff1a\u9060\u8ddd\u96e2\u50b7\u5bb3 +30\u3001\u9060\u8ddd\u96e2\u7206\u64ca\u7387 +20%', bonus:{rangedDmg:30,rangedCrit:20} },
    { key:'capricorn', z:'\u6469\u7faf\u5ea7', base:'\u683c\u5229\u7279', sp:'\u8056\u528d\uff1a\u8fd1\u8ddd\u96e2\u7206\u64ca\u7387 +20%\u3001\u8fd1\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3 +100%', bonus:{meleeCrit:20,meleeCritDmg:100} },
    { key:'aquarius', z:'\u6c34\u74f6\u5ea7', base:'\u9670\u967d\u5e2b', sp:'\u7d55\u5c0d\u96f6\u5ea6\uff1a\u76f4\u63a5\u64ca\u6bba HP \u4f4e\u65bc 20% \u7684\u975e\u9996\u9818\u602a\u7269', bonus:{} },
    { key:'pisces', z:'\u96d9\u9b5a\u5ea7', base:'\u7d72\u8389\u5b89', sp:'\u73ab\u7470\u4e4b\u7652\uff1a\u6bcf\u79d2\u6062\u5fa9\u81ea\u5df1 2% \u6700\u5927 HP\uff1b\u6bcf 10 \u79d2\u5168\u9ad4\u968a\u53cb\uff08\u50ad\u5175\u3001\u5bf5\u7269\u3001\u53ec\u559a\u7269\uff09\u6062\u5fa9 2% \u6700\u5927 HP', bonus:{} },
  ];
  function description(tier) {
    var t=tiers[tier],s='\u521d\u64ca\u4e4b\u529b\uff1a\u5c0d\u6bcf\u96bb\u602a\u7269\u7684\u9996\u6b21\u50b7\u5bb3 ×'+t.mult+'\u3002\u516d\u9805\u80fd\u529b\u5404 +'+t.stat+'\uff0c\u706b\u3001\u6c34\u3001\u98a8\u3001\u5730\u3001\u7121\u5c6c\u6027\u6297\u6027\u5404 +'+t.resist+'\u3002';
    if(tier==='spacetime')s='\u521d\u64ca\u4e4b\u529b\uff1a\u5c0d\u6bcf\u96bb\u602a\u7269\u7684\u9996\u6b21\u50b7\u5bb3 ×15\uff08\u5171\u7528\u51b7\u537b 30 \u79d2\uff09\u3002\u516d\u9805\u80fd\u529b\u5404 +50\uff0c\u4e94\u5c6c\u6027\u6297\u6027\u5404 +200\u3002';
    if(t.crit)s+=' \u8fd1\u8ddd\u96e2\u3001\u9060\u8ddd\u96e2\u3001\u9b54\u6cd5\u7206\u64ca\u7387\u5404 +'+t.crit+'%\u3002';
    if(t.critDamage)s+=' \u4e09\u7a2e\u7206\u64ca\u50b7\u5bb3\u5404 +'+t.critDamage+'%\u3002\u6642\u4e4b\u9918\u6ce2\uff1a\u526f\u672c\u4e2d\u6bcf\u79d2\u5c0d\u6240\u6709\u6575\u4eba\u9020\u6210 500 \u9ede\u771f\u5be6\u50b7\u5bb3\u3002';
    return s;
  }
  
  
  
  var highForms=[],seenHigh=Object.create(null),pool=[];
  function addHigh(f){if(!f||!(Number(f.lv)>0)||seenHigh[f.n])return;seenHigh[f.n]=true;pool.push(copy(f));}
  if(typeof POLY_TIERS!=='undefined')POLY_TIERS.forEach(function(t){t.forms.forEach(addHigh);});
  if(typeof CONTROL_ONLY_POLY_FORMS!=='undefined')CONTROL_ONLY_POLY_FORMS.forEach(addHigh);
  (W.__afkPolyCatalog||[]).forEach(addHigh);
  pool.sort(function(a,b){return b.lv-a.lv||a.n.localeCompare(b.n,'zh-Hant');});
  highForms=pool.slice(0,32);
  highForms.sort(function(a,b){return a.lv-b.lv||a.n.localeCompare(b.n,'zh-Hant');});
  highForms.forEach(function(base,hi){
    var id='mythic_'+Array.from(base.n).map(function(c){return c.codePointAt(0).toString(16);}).join('_');
    var f=copy(base),n='\u795e\u8a71\u30fb'+base.n;
    f.n=n;f.c=tiers.mythic.className;f.cardAscensionId=id;f.cardAscensionTier='mythic';f.cardVisualBase=base.n;f.cardNativeLevel=base.lv;
    delete f.controlOnly;
    var bm=bonusFor('mythic',base.n,hi);
    var ml='\u300c'+base.n+'\u300d\u7684\u82f1\u9748\u88ab\u91d1\u7130\u91cd\u65b0\u935b\u5165\u5361\u4e2d\uff0c\u7b2c\u4e00\u64ca\u4fbf\u559a\u9192\u53e4\u8001\u7684\u50b3\u8aaa\u3002';
    catalog.mythic.push({id:id,n:n,tier:'mythic',form:f,prototype:base.n,level:base.lv,role:'\u9ad8\u968e\u8b8a\u8eab',lore:ml,bonus:bm.stats,desc:ml+' '+description('mythic')+' '+bm.text});
    if(typeof MORPH_BATTLE_ALIAS!=='undefined')MORPH_BATTLE_ALIAS[n]=MORPH_BATTLE_ALIAS[base.n]||base.n;
  });
  prototypes.forEach(function (p,pi) {
    var found=nativeFind(p.name);
    if(!found){console.warn('[AFK-card-forms] \u627e\u4e0d\u5230\u8b8a\u8eab\u539f\u578b\uff1a'+p.name);return;}
    ['celestial','spacetime'].forEach(function (key) {
      if(!p[key])return;
      var t=tiers[key],id=key+'_'+p.key,n=t.name+'\u30fb'+p[key],form=copy(found.form),bb=bonusFor(key,p.name,pi);
      form.n=n;form.c=t.className;form.cardAscensionId=id;form.cardAscensionTier=key;form.cardVisualBase=p.name;form.cardNativeLevel=found.form.lv;
      delete form.controlOnly;
      var pl=(key==='celestial'?CEL_LORE:ST_LORE)[p[key]]||t.lore;
      catalog[key].push({id:id,n:n,tier:key,form:form,prototype:p.name,role:p.role,lore:pl,bonus:bb.stats,desc:pl+' '+description(key)+' '+bb.text});
      if(typeof MORPH_BATTLE_ALIAS!=='undefined')MORPH_BATTLE_ALIAS[n]=MORPH_BATTLE_ALIAS[p.name]||p.name;
    });
  });
  ZODIAC.forEach(function (z) {
    var found=nativeFind(z.base);
    if(!found){console.warn('[AFK-card-forms] \u627e\u4e0d\u5230\u8056\u8863\u5916\u578b\uff1a'+z.base);return;}
    var t=tiers.samsara,id='samsara_'+z.key,n=z.z+'\u8056\u8863',form=copy(found.form);
    form.n=n;form.c=t.className;form.cardAscensionId=id;form.cardAscensionTier='samsara';form.cardVisualBase=z.base;form.cardNativeLevel=found.form.lv;
    delete form.controlOnly;
    var zl=ZD_LORE[z.key]||t.lore;
    catalog.samsara.push({id:id,n:n,tier:'samsara',form:form,prototype:z.base,role:'\u661f\u5ea7\u8056\u8863',lore:zl,zodiac:z.key,special:z.sp,specialBonus:copy(z.bonus),
      desc:zl+' \u5c01\u5370\u578b\u614b\uff08\u6c92\u6709\u7fc5\u8180\uff09\uff1a\u6548\u679c\u540c\u6642\u7a7a\u8b8a\u8eab\uff0c\u53e6\u6709\u6700\u7d42\u6e1b\u50b7 +100\u3002\u89e3\u9664\u5c01\u5370\uff08\u7b2c\u4e8c\u6b21\u53d6\u5f97\uff0c\u6709\u7fc5\u8180\uff09\uff1a\u516d\u9805\u80fd\u529b\u5404 +75\u3001\u4e94\u5c6c\u6027\u6297\u6027\u5404 +250\u3001\u7206\u64ca\u50b7\u5bb3 +100%\u3001\u6700\u7d42\u6e1b\u50b7 +500\uff0c\u4e26\u5f97\u5230\u7279\u6b8a\u80fd\u529b\u300c'+z.sp+'\u300d\u3002\u4ee5\u89e3\u9664\u5c01\u5370\u7684\u6a23\u5b50\u7a7f\u4e0a 5 \u6b21\u5f8c\u5931\u53bb\u5149\u8f1d\u3001\u56de\u5230\u5c01\u5370\u578b\u614b\uff0c\u8981\u7528\u96c5\u5178\u5a1c\u795d\u798f\u6062\u5fa9\u3002\u526f\u672c\u5167\u4e00\u5f8b\u56de\u5230\u5c01\u5370\u578b\u614b\u3001\u6c92\u6709\u7279\u6b8a\u80fd\u529b\u3002\u7f3a\u9ede\uff1a\u6c92\u56de\u5b89\u5168\u5340\u9023\u7e8c\u6230\u9b25 30 \u5206\u9418\u6703\u89e3\u9664\u8b8a\u8eab\uff0c\u51b7\u537b 30 \u5206\u9418\uff08\u671f\u9593\u4e0d\u80fd\u8b8a\u8eab\u8056\u8863\uff09\u3002'});
    if(typeof MORPH_BATTLE_ALIAS!=='undefined')MORPH_BATTLE_ALIAS[n]=MORPH_BATTLE_ALIAS['\u8f2a\u8ff4\u30fb'+n]=MORPH_BATTLE_ALIAS[z.base]||z.base;   
  });
  function monsterForm(name) {
    var info=CARD_MOB_INFO[name],mob=info&&DB.mobs[info.id]||info&&info.mob;
    if(!mob||!(Number(mob.atkSpd)>0))return null;
    
    
    var attackTicks=Math.max(1,Math.floor(Number(mob.atkSpd)*10));
    var sig=[attackTicks,mob.castSpd,mob.hitstun].join('|');
    if(!cache[name]||cache[name].sig!==sig){
      cache[name]={sig:sig,form:{n:name,lv:1,c:'c-card-diamond',atkApm:600/attackTicks,cast:mob.castSpd==null?0:Math.max(0,Number(mob.castSpd)*10),stun:Number(mob.hitstun)>0?Number(mob.hitstun):10,wlk:16,cardMonster:name,cardMobId:info.id,cardNativeAttackTicks:attackTicks}};
    }
    return copy(cache[name].form);
  }
  var F=W.AFK_CARD_FORMS={
    catalog:catalog,tiers:tiers,zodiac:ZODIAC,description:description,monsterForm:monsterForm,highForms:highForms,
    monsterNames:function(){return Object.keys(CARD_MOB_INFO);},
    isMonsterName:function(name){return Object.prototype.hasOwnProperty.call(CARD_MOB_INFO,name);},
    references:[
      'https://tw.beanfun.com/lineagenew/events/2019remastered/index.html',
      'https://tw-event.beanfun.com/LineageM/EventAD/EventAD.aspx?EventADID=468',
      'https://tw-event.beanfun.com/LineageM/EventAD/EventAD.aspx?EventADID=2647',
      'https://lineagew.plaync.com/tw/board/update/view?articleId=50162501'
    ]
  };
  function activeForm(actor) {
    var A=W.AFK_CARD_ASCENSION;
    if(!A||(T&&!T.enabled('card-ascension'))||!actor||actor._setPoly||!actor.buffs||!(actor.buffs.poly>0))return null;
    var f=actor.poly;if(!f)return null;
    if(f.cardAscensionId)return A.active(actor)?f:null;
    if(f.cardMonster&&A.canUseForm&&A.canUseForm(f,actor))return f;
    return null;
  }
  
  
  var oldBattle=W._actorBattleForm;
  if(typeof oldBattle==='function')W._actorBattleForm=function(actor,allyGroup){
    var f=activeForm(actor);
    if(f&&f.cardAscensionId&&f.classMorph&&typeof _classForm==='function')return _classForm(actor,!!allyGroup,f.cardVisualBase)||oldBattle.apply(this,arguments);
    if(!f||!f.cardMonster||(window.LineageArtRevert&&f.cardAscensionId==='spacetime_giltas'))return oldBattle.apply(this,arguments); 
    if(typeof MORPH_BATTLE_ANIM!=='undefined'&&MORPH_BATTLE_ANIM.has(f.cardMonster))return oldBattle.apply(this,arguments);
    var name=f.cardMonster,dir=typeof _animDir==='function'?_animDir(name):name;
    if(typeof MOB_ANIM_NAMES!=='undefined'&&MOB_ANIM_NAMES.has(name)){
      var eight=typeof MOB_ANIM_8DIR!=='undefined'&&MOB_ANIM_8DIR.has(name),face=Math.max(0,Math.min(7,Number(actor._faceD)||2));
      return{key:'diamond:'+name+(eight?':'+face:''),domKey:'diamond:'+name,base:'assets/anim/'+encodeURIComponent(dir)+'/'+(eight?'d'+face+'/':''),wpn:null};
    }
    var info=CARD_MOB_INFO[name],mob=info&&DB.mobs[info.id]||{},fallback=oldBattle.apply(this,arguments);
    return{key:'diamond-static:'+name,domKey:'diamond-static:'+name,base:'',wpn:null,cardStaticUrl:mob.img||'assets/icons/monsters/'+encodeURIComponent(name)+'.png',cardFallbackForm:fallback};
  };
  var oldProbe=W._battleSpriteProbe;
  if(typeof oldProbe==='function')W._battleSpriteProbe=function(form){
    if(!form||!form.cardStaticUrl)return oldProbe.apply(this,arguments);
    if(typeof _morphBattleCache==='undefined')return;
    _morphBattleCache[form.key]='probing';var im=new Image();
    im.onload=function(){_morphBattleCache[form.key]={idle:[im,im],shadow:{},weapon:{}};};
    im.onerror=function(){
      if(form.cardFallbackForm){var fb=Object.assign({},form.cardFallbackForm,{key:form.key,domKey:form.domKey});oldProbe.call(W,fb);}
      else _morphBattleCache[form.key]={idle:null,shadow:{},weapon:{}};
    };
    im.src=form.cardStaticUrl;
  };
  var style=document.createElement('style');style.id='afk-card-aura-style';
  style.textContent=`
.afk-card-mythic{color:#f6c766;text-shadow:0 0 8px #9a651c}
.afk-card-celestial{color:#fff0b8;text-shadow:0 0 9px #c6a85d}
.afk-card-spacetime{color:#9ceaff;text-shadow:0 0 10px #6856d5}
.afk-card-samsara{color:#fcd34d;text-shadow:0 0 10px #f59e0b}
.afk-cloth-back{position:absolute;pointer-events:none;z-index:0;filter:drop-shadow(0 0 2px #fbbf2455)}
.afk-cloth-back i{position:absolute;inset:0;display:block;background-repeat:no-repeat;background-position:0 0;image-rendering:pixelated}
.afk-cloth-back.is-sealed{filter:none;opacity:.7}
.afk-cloth-back.is-sealed i{animation:none!important}
.afk-cloth-back[data-face="back"]{filter:brightness(.92)}
.afk-card-aura-downed .afk-cloth-back{opacity:.15}
body.afk-no-glow .afk-cloth-back{filter:none}
body.afk-no-animation .afk-cloth-back i,body.afk-card-background .afk-cloth-back i{animation-play-state:paused}
@media(prefers-reduced-motion:reduce){.afk-cloth-back i{animation:none!important}}
@keyframes cb-frames{to{background-position-x:calc(var(--cbw) * -1 * var(--cbn))}}
[data-card-aura="samsara"]{--ca-gold:#fcd34d;--ca-light:#fffbeb;--ca-shadow:#f59e0b90}
[data-card-aura]{--ca-gold:#f6c766;--ca-light:#ffedb4;--ca-shadow:#d07a2570}
[data-card-aura="diamond"]{--ca-gold:#67e8f9;--ca-light:#e0fcff;--ca-shadow:#0891b250}
[data-card-aura="celestial"]{--ca-gold:#fff0b8;--ca-light:#ffffff;--ca-shadow:#f0c56a60}
[data-card-aura="spacetime"]{--ca-gold:#7de8ff;--ca-light:#e4dcff;--ca-shadow:#7c3aed80}
.afk-trans-aura,.afk-cfx,.afk-cloth-back{translate:var(--afk-fx-dx,0px) var(--afk-fx-dy,0px);transition:translate .2s ease-out}
.afk-trans-aura{position:absolute;left:50%;bottom:12px;width:84px;height:100px;transform:translateX(-50%);pointer-events:none;z-index:0;overflow:visible;opacity:.9}
.afk-trans-aura .ca-ring{position:absolute;left:7%;bottom:-8%;width:86%;height:48%;border:2px solid var(--ca-gold);border-radius:50%;box-shadow:0 0 8px var(--ca-gold),inset 0 0 12px var(--ca-shadow);background:radial-gradient(ellipse,transparent 38%,var(--ca-shadow) 65%,transparent 72%);transform:scaleY(.42);animation:ca-breathe 3.8s ease-in-out infinite}
.afk-trans-aura .ca-crown{position:absolute;left:28%;top:9%;width:44%;height:18%;border-top:2px solid var(--ca-light);border-radius:50%;opacity:.6;box-shadow:0 -2px 7px var(--ca-shadow);animation:ca-rise 3.8s ease-in-out infinite}
.afk-trans-aura .ca-wings{position:absolute;inset:5% -12% 12%;background:radial-gradient(ellipse at 50% 90%,transparent 18%,var(--ca-shadow) 40%,transparent 65%);opacity:.6;clip-path:polygon(50% 70%,12% 8%,6% 45%,28% 70%,4% 65%,30% 91%,50% 100%,70% 91%,96% 65%,72% 70%,94% 45%,88% 8%);animation:ca-breathe 4.6s ease-in-out infinite}
[data-card-aura="diamond"] .ca-wings,[data-card-aura="diamond"] .ca-crown{display:none}
[data-card-aura="mythic"] .ca-wings{opacity:.34}
[data-card-aura="celestial"] .ca-crown{top:2%;width:54%;left:23%;box-shadow:0 -3px 12px var(--ca-shadow)}
[data-card-aura="spacetime"] .ca-wings{clip-path:none;inset:5% 12%;border:1px solid #bca8ff;border-radius:50%;background:transparent;box-shadow:inset 0 0 12px #7c3aed40,0 0 10px #67e8f950;transform:rotate(-35deg);animation:ca-orbit 9s linear infinite}
[data-card-aura="spacetime"] .ca-crown{inset:12% 4%;width:auto;height:auto;border:1px solid #67e8f9;border-radius:50%;transform:rotate(35deg);animation:ca-orbit 12s linear infinite reverse;opacity:.55}
[data-card-aura].afk-card-aura-downed .afk-trans-aura{opacity:.15;animation:none}
body.afk-no-glow .afk-trans-aura{display:none}
body.afk-no-animation .afk-trans-aura *,body.afk-card-background .afk-trans-aura *{animation-play-state:paused}
@keyframes ca-breathe{0%,100%{opacity:.5}50%{opacity:1}}
@keyframes ca-rise{0%,100%{transform:translateY(0);opacity:.4}50%{transform:translateY(-4px);opacity:.8}}
@keyframes ca-orbit{0%{transform:rotate(0deg);opacity:.4}50%{opacity:.8}100%{transform:rotate(360deg);opacity:.4}}
@media(prefers-reduced-motion:reduce){.afk-trans-aura *{animation:none!important}}
`;
  document.head.appendChild(style);
  function visibility(){if(document.body)document.body.classList.toggle('afk-card-background',document.hidden);}
  document.addEventListener('visibilitychange',visibility);visibility();
  var decorationState=new WeakMap(),geometryCache=Object.create(null);
  
  
  function torsoXs(data,w,l,r,t,b){
    var xs=[],h=b-t,y1=t+Math.round(h*.12),y2=Math.min(b,t+Math.max(6,Math.round(h*.55)));
    for(var yy=y1;yy<=y2;yy++)for(var xx=l;xx<=r;xx++)if(data[(yy*w+xx)*4+3]>32)xs.push(xx);
    return xs;
  }
  function auraGeometry(body,key){
    if(geometryCache[key])return geometryCache[key];
    if(!body||!body.complete||!body.naturalWidth||!body.naturalHeight)return null;
    var w=body.naturalWidth,h=body.naturalHeight,box={left:w*.25,right:w*.75,top:h*.25,bottom:h*.9};
    
    
    
    try{
      if(w*h<=1048576){
        var c=document.createElement('canvas');c.width=w;c.height=h;
        var ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(body,0,0);
        var data=ctx.getImageData(0,0,w,h).data,l=w,r=-1,t=h,b=-1;
        for(var y=0;y<h;y++)for(var x=0;x<w;x++)if(data[(y*w+x)*4+3]>32){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y;}
        if(r>=l&&b>=t){box={left:l,right:r+1,top:t,bottom:b+1};
          
          var xs=torsoXs(data,w,l,r,t,b);
          if(xs.length){xs.sort(function(p,q){return p-q;});box.hx=xs[xs.length>>1]+.5;}
        }
      }
    }catch(e){} 
    var bh=box.bottom-box.top,bw=box.right-box.left;
    return geometryCache[key]={rawHx:box.hx!=null?box.hx:(box.left+box.right)/2,rawBottom:h-box.bottom,hx:box.hx!=null?box.hx:(box.left+box.right)/2,left:box.hx!=null?box.hx:(box.left+box.right)/2,bottom:h-box.bottom+Math.max(3,bh*.04),width:Math.max(64,Math.min(180,bw*1.6)),height:Math.max(70,Math.min(220,bh*1.35))};
  }
  
  
  var frameCache=Object.create(null),frameN=0;
  
  var geoQueue=[],geoQueued=Object.create(null),geoSched=false,idle=typeof requestIdleCallback==='function'?requestIdleCallback:function(f){return setTimeout(function(){f({timeRemaining:function(){return 8;}});},50);};
  function geoRun(dl){
    geoSched=false;
    while(geoQueue.length&&(!dl||dl.timeRemaining()>2)){var x=geoQueue.shift();delete geoQueued[x.k];var im=x.img;if(im&&im.complete&&im.naturalWidth&&(im.currentSrc||im.src)===x.k&&frameCache[x.k]===undefined)frameGeoNow(im,x.k);}
    if(geoQueue.length&&!geoSched){geoSched=true;idle(geoRun,{timeout:1000});}
  }
  function frameGeo(img){
    if(!img||!img.complete||!img.naturalWidth)return null;
    var k=img.currentSrc||img.src;if(!k)return null;if(frameCache[k]!==undefined)return frameCache[k];
    if(!geoQueued[k]&&geoQueue.length<200){geoQueued[k]=1;geoQueue.push({k:k,img:img});}
    if(!geoSched){geoSched=true;idle(geoRun,{timeout:1000});}
    return null;
  }
  function frameGeoNow(img,k){
    var out=null,w=img.naturalWidth,h=img.naturalHeight;
    try{
      if(w*h<=1048576){
        var c=document.createElement('canvas');c.width=w;c.height=h;var ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);
        var data=ctx.getImageData(0,0,w,h).data,l=w,r=-1,t=h,b=-1;
        for(var y=0;y<h;y++)for(var x=0;x<w;x++)if(data[(y*w+x)*4+3]>32){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y;}
        if(r>=l&&b>=t){var xs=torsoXs(data,w,l,r,t,b);
          xs.sort(function(p,q){return p-q;});out={hx:xs.length?xs[xs.length>>1]+.5:(l+r+1)/2,bottom:h-(b+1)};}
      }
    }catch(e){}
    if(++frameN>1500){frameCache=Object.create(null);frameN=0;}
    return frameCache[k]=out;
  }
  function follow(el){
    if(!el)return;var base=el._afkFxBase;if(!base||!el.getAttribute('data-card-aura')){if(el._afkFxDx!==0||el._afkFxDy!==0){el.style.setProperty('--afk-fx-dx','0px');el.style.setProperty('--afk-fx-dy','0px');el._afkFxDx=el._afkFxDy=0;}return;}
    var g=frameGeo(el.querySelector('.pm-body'));if(!g)return;
    var tx=Math.max(-40,Math.min(40,g.hx-base.rawHx)),ty=Math.max(-40,Math.min(40,base.rawBottom-g.bottom));
    
    var px=el._afkFxPx==null?tx:el._afkFxPx,py=el._afkFxPy==null?ty:el._afkFxPy;px+=(tx-px)*.5;py+=(ty-py)*.5;el._afkFxPx=px;el._afkFxPy=py;
    var dx=Math.round(px),dy=Math.round(py);
    if(el._afkFxDx!=null&&Math.abs(dx-el._afkFxDx)<3&&Math.abs(dy-el._afkFxDy)<3)return;
    if(dx===el._afkFxDx&&dy===el._afkFxDy)return;el._afkFxDx=dx;el._afkFxDy=dy;
    el.style.setProperty('--afk-fx-dx',dx+'px');el.style.setProperty('--afk-fx-dy',dy+'px');
  }
  
  function clothWings(el,actor,tier,geometry){
    var w=el.querySelector(':scope > .afk-cloth-back'),P=typeof player!=='undefined'?player:null,ART=W.AFK_CLOTH_ART;
    var row=tier==='samsara'&&W.AFK_CARD_ASCENSION&&actor&&actor.poly&&W.AFK_CARD_ASCENSION.catalog.samsara.filter(function(r){return r.id===actor.poly.cardAscensionId;})[0];
    if(!row||!ART||!ART.strip||!P||actor!==P||el.id!=='player-morph-sprite'||W.__afkClothBaked){if(w)w.remove();return;}   
    var A=W.AFK_CARD_ASCENSION,C=W.AFK_CARD_COMBAT,sealed=!!(A.sealed&&A.sealed(row.id,actor))||!!(C&&C.inDungeon&&C.inDungeon());
    if(!w||w.getAttribute('data-zodiac')!==row.zodiac){if(w)w.remove();w=document.createElement('span');w.className='afk-cloth-back is-pixel';w.setAttribute('aria-hidden','true');w.setAttribute('data-zodiac',row.zodiac);w.innerHTML='<i></i>';el.prepend(w);}
    w.classList.toggle('is-sealed',sealed);
    if(!geometry)return;
    
    var bh=geometry.height/1.35,u=bh/100,B=ART.box,ww=Math.round(B.w*u),hh=Math.round(B.h*u),cx=geometry.hx!=null?geometry.hx:geometry.left;
    w.style.width=ww+'px';w.style.height=hh+'px';
    w.style.left=Math.round(cx-B.sx*u)+'px';w.style.bottom=Math.round(geometry.bottom+bh*.66-hh*(1-B.syFrac))+'px';
    var key=row.zodiac+'|'+ww+'x'+hh+'|'+(sealed?'s':'o')+'|'+(W.__afkClothPx||3);
    if(w.getAttribute('data-key')===key)return;
    w.setAttribute('data-key',key);
    ART.strip(row.zodiac,ww,hh,sealed,function(o){
      if(w.getAttribute('data-key')!==key||!o.url)return;
      var i=w.querySelector('i');if(!i)return;
      i.style.backgroundImage='url("'+o.url+'")';i.style.backgroundSize=(o.frames*100)+'% 100%';
      i.style.setProperty('--cbw',ww+'px');i.style.setProperty('--cbn',o.frames);
      i.style.animation=o.frames>1?'cb-frames '+o.dur+'s steps('+o.frames+') infinite':'none';
    });
  }
  
  function pixelFacing(el,actor){
    var w=el&&el.querySelector(':scope > .afk-cloth-back.is-pixel');if(!w)return;
    
    var d=actor&&actor._faceD!=null?actor._faceD:5,nm=typeof W._playerMorphName==='function'?W._playerMorphName():'',dir3=typeof MORPH_ANIM_3DIR!=='undefined'&&nm&&MORPH_ANIM_3DIR.has(nm);
    var mode=dir3&&d===1?'back':'front';
    if(w.getAttribute('data-face')!==mode){w.setAttribute('data-face',mode);if(mode==='back')el.appendChild(w);else el.prepend(w);}
  }
  function decorate(el,actor) {
    if(!el)return;var f=(!T||T.enabled('card-aura'))&&activeForm(actor),tier=f&&(f.cardAscensionTier||'diamond');
    var down=!!(actor&&(actor.dead||actor._downed||(actor.curHp==null?actor.hp:actor.curHp)<=0));
    var visual=f&&(f.cardVisualBase||f.cardMonster||f.n)+'|'+(actor&&actor.avatar||''),body=tier&&el.querySelector('.pm-body');
    
    var fresh=true;if(tier&&body&&typeof W._actorBattleForm==='function'){try{var bf=W._actorBattleForm(actor,el.id!=='player-morph-sprite'),base=bf&&bf.base;if(base){var src=body.getAttribute('src')||'';try{src=decodeURIComponent(src);base=decodeURIComponent(base);}catch(e){}fresh=src.indexOf(base)>=0;}}catch(e){}}
    var geometry=tier&&fresh&&auraGeometry(body,visual);
    var sealKey='';if(tier==='samsara'){var A0=W.AFK_CARD_ASCENSION,C0=W.AFK_CARD_COMBAT;sealKey=((A0&&A0.sealed&&A0.sealed(f.cardAscensionId,actor))?'s':'o')+((C0&&C0.inDungeon&&C0.inDungeon())?'d':'');}
    var signature=(tier||'')+'|'+(down?1:0)+'|'+(visual||'')+'|'+(geometry?'ready':'pending')+'|'+sealKey,previous=decorationState.get(el);
    if(previous&&previous.signature===signature&&(!tier||previous.aura&&previous.aura.parentNode===el))return;
    var aura=previous&&previous.aura&&previous.aura.parentNode===el?previous.aura:el.querySelector(':scope > .afk-trans-aura');
    decorationState.set(el,{signature:signature,aura:aura});
    clothWings(el,actor,tier,geometry);
    try{if(W.__afkCardFx)W.__afkCardFx(el,actor,f,tier,geometry,down);}catch(e){}
    if(!tier){el.removeAttribute('data-card-aura');el.classList.remove('afk-card-aura-downed');if(aura)aura.remove();return;}
    el.setAttribute('data-card-aura',tier);el.classList.toggle('afk-card-aura-downed',down);
    if(!aura){aura=document.createElement('span');aura.className='afk-trans-aura';aura.setAttribute('aria-hidden','true');['ca-ring','ca-wings','ca-crown'].forEach(function(c){var x=document.createElement('i');x.className=c;aura.appendChild(x);});el.prepend(aura);}
    if(geometry&&geometry.rawHx!=null)el._afkFxBase=geometry;
    if(geometry){aura.style.left=geometry.left+'px';aura.style.bottom=geometry.bottom+'px';aura.style.width=geometry.width+'px';aura.style.height=geometry.height+'px';}
    decorationState.get(el).aura=aura;
  }
  var oldPlayer=W._playerMorphApply;
  if(typeof oldPlayer==='function')W._playerMorphApply=function(){var v=oldPlayer.apply(this,arguments);var pel=document.getElementById('player-morph-sprite'),pp=typeof player!=='undefined'?player:null;decorate(pel,pp);pixelFacing(pel,pp);follow(pel);return v;};
  var oldParty=W._allySpritesApply;
  if(typeof oldParty==='function')W._allySpritesApply=function(){var v=oldParty.apply(this,arguments);if(typeof _allySpriteStates!=='undefined'&&typeof player!=='undefined'&&player)(player.allies||[]).forEach(function(a){var s=_allySpriteStates[String(a._slot)];if(s){decorate(s.el,a);follow(s.el);}});return v;};
  F.decorate=decorate;F.activeForm=activeForm;
})();

}catch(e){try{console.error("[pack] afk-card-forms.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  var MAP = {"\u795e\u8a71\u30fb\u5df4\u5217\u65af": {"t": "mythic", "k": "\u70c8\u7130", "look": "\u70c8\u7130\u30fb\u5df4\u5217\u65af"}, "\u795e\u8a71\u30fb\u827e\u8389\u7d72": {"t": "mythic", "k": "\u6697\u9ed1", "look": "\u6697\u9ed1\u30fb\u827e\u8389\u7d72"}, "\u795e\u8a71\u30fb\u5438\u8840\u9b3c": {"t": "mythic", "k": "\u96f7\u795e", "look": "\u96f7\u795e\u30fb\u5438\u8840\u9b3c"}, "\u795e\u8a71\u30fb\u708e\u9b54": {"t": "mythic", "k": "\u51b0\u971c", "look": "\u51b0\u971c\u30fb\u708e\u9b54"}, "\u795e\u8a71\u30fb\u9ed1\u6697\u5de1\u5b88": {"t": "mythic", "k": "\u7fe0\u7389", "look": "\u7fe0\u7389\u30fb\u9ed1\u6697\u5de1\u5b88"}, "\u795e\u8a71\u30fb\u9ed1\u6697\u6cd5\u5e2b": {"t": "mythic", "k": "\u8840\u6708", "look": "\u8840\u6708\u30fb\u9ed1\u6697\u6cd5\u5e2b"}, "\u795e\u8a71\u30fb\u9ed1\u6697\u9a0e\u58eb": {"t": "mythic", "k": "\u9ec3\u91d1", "look": "\u9ec3\u91d1\u30fb\u9ed1\u6697\u9a0e\u58eb"}, "\u795e\u8a71\u30fb\u9280\u5149\u5de1\u5b88": {"t": "mythic", "k": "\u6708\u9280", "look": "\u6708\u9280\u30fb\u9280\u5149\u5de1\u5b88"}, "\u795e\u8a71\u30fb\u9280\u5149\u6cd5\u5e2b": {"t": "mythic", "k": "\u70c8\u7130", "look": "\u70c8\u7130\u30fb\u9280\u5149\u6cd5\u5e2b"}, "\u795e\u8a71\u30fb\u9280\u5149\u9a0e\u58eb": {"t": "mythic", "k": "\u6697\u9ed1", "look": "\u6697\u9ed1\u30fb\u9280\u5149\u9a0e\u58eb"}, "\u795e\u8a71\u30fb\u9a0e\u58eb\u8303\u5fb7": {"t": "mythic", "k": "\u96f7\u795e", "look": "\u96f7\u795e\u30fb\u9a0e\u58eb\u8303\u5fb7"}, "\u795e\u8a71\u30fb\u60e1\u9b54": {"t": "mythic", "k": "\u51b0\u971c", "look": "\u51b0\u971c\u30fb\u60e1\u9b54"}, "\u795e\u8a71\u30fb\u9ec3\u91d1\u5de1\u5b88": {"t": "mythic", "k": "\u8840\u6708", "look": "\u8840\u6708\u30fb\u9ec3\u91d1\u5de1\u5b88"}, "\u795e\u8a71\u30fb\u9ec3\u91d1\u6cd5\u5e2b": {"t": "mythic", "k": "\u7fe0\u7389", "look": "\u7fe0\u7389\u30fb\u9ec3\u91d1\u6cd5\u5e2b"}, "\u795e\u8a71\u30fb\u9ec3\u91d1\u9a0e\u58eb": {"t": "mythic", "k": "\u6708\u9280", "look": "\u6708\u9280\u30fb\u9ec3\u91d1\u9a0e\u58eb"}, "\u795e\u8a71\u30fb\u767d\u91d1\u5de1\u5b88": {"t": "mythic", "k": "\u9ec3\u91d1", "look": "\u9ec3\u91d1\u30fb\u767d\u91d1\u5de1\u5b88"}, "\u795e\u8a71\u30fb\u767d\u91d1\u6cd5\u5e2b": {"t": "mythic", "k": "\u6697\u9ed1", "look": "\u6697\u9ed1\u30fb\u767d\u91d1\u6cd5\u5e2b"}, "\u795e\u8a71\u30fb\u767d\u91d1\u9a0e\u58eb": {"t": "mythic", "k": "\u70c8\u7130", "look": "\u70c8\u7130\u30fb\u767d\u91d1\u9a0e\u58eb"}, "\u795e\u8a71\u30fb\u6b7b\u4ea1": {"t": "mythic", "k": "\u96f7\u795e", "look": "\u96f7\u795e\u30fb\u6b7b\u4ea1"}, "\u795e\u8a71\u30fb\u53cd\u738b\u80af\u6069": {"t": "mythic", "k": "\u51b0\u971c", "look": "\u51b0\u971c\u30fb\u53cd\u738b\u80af\u6069"}, "\u795e\u8a71\u30fb\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58eb": {"t": "mythic", "k": "\u7fe0\u7389", "look": "\u7fe0\u7389\u30fb\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58eb"}, "\u795e\u8a71\u30fb\u8389\u7d72\u5b89": {"t": "mythic", "k": "\u8840\u6708", "look": "\u8840\u6708\u30fb\u8389\u7d72\u5b89"}, "\u795e\u8a71\u30fb\u711a\u7130\u6b7b\u4ea1\u9a0e\u58eb": {"t": "mythic", "k": "\u96f7\u795e", "look": "\u96f7\u795e\u30fb\u711a\u7130\u6b7b\u4ea1\u9a0e\u58eb"}, "\u795e\u8a71\u30fb\u9ec3\u91d1\u6b7b\u4ea1\u9a0e\u58eb": {"t": "mythic", "k": "\u51b0\u971c", "look": "\u51b0\u971c\u30fb\u9ec3\u91d1\u6b7b\u4ea1\u9a0e\u58eb"}, "\u795e\u8a71\u30fb\u96f7\u9706\u6b7b\u4ea1\u9a0e\u58eb": {"t": "mythic", "k": "\u8840\u6708", "look": "\u8840\u6708\u30fb\u96f7\u9706\u6b7b\u4ea1\u9a0e\u58eb"}, "\u795e\u8a71\u30fb\u95c7\u9ed1\u6b7b\u4ea1\u9a0e\u58eb": {"t": "mythic", "k": "\u9ec3\u91d1", "look": "\u9ec3\u91d1\u30fb\u95c7\u9ed1\u6b7b\u4ea1\u9a0e\u58eb"}, "\u795e\u8a71\u30fb\u771f\u590f\u7d0d": {"t": "mythic", "k": "\u6708\u9280", "look": "\u6708\u9280\u30fb\u771f\u590f\u7d0d"}, "\u795e\u8a71\u30fb\u4f0a\u8a69\u8482": {"t": "mythic", "k": "\u70c8\u7130", "look": "\u70c8\u7130\u30fb\u4f0a\u8a69\u8482"}, "\u795e\u8a71\u30fb\u683c\u5229\u7279": {"t": "mythic", "k": "\u6697\u9ed1", "look": "\u6697\u9ed1\u30fb\u683c\u5229\u7279"}, "\u795e\u8a71\u30fb\u7279\u7f85\u65af": {"t": "mythic", "k": "\u7fe0\u7389", "look": "\u7fe0\u7389\u30fb\u7279\u7f85\u65af"}, "\u795e\u8a71\u30fb\u55ac": {"t": "mythic", "k": "\u9ec3\u91d1", "look": "\u9ec3\u91d1\u30fb\u55ac"}, "\u795e\u8a71\u30fb\u7d72\u8389\u5b89": {"t": "mythic", "k": "\u6708\u9280", "look": "\u6708\u9280\u30fb\u7d72\u8389\u5b89"}, "\u5929\u4e0a\u30fb\u66d9\u5149\u8056\u9a0e": {"t": "celestial", "h": 48}, "\u5929\u4e0a\u30fb\u6708\u7fbd\u795e\u5f13": {"t": "celestial", "h": 220}, "\u5929\u4e0a\u30fb\u71be\u5149\u8056\u8ce2": {"t": "celestial", "h": 32}, "\u5929\u4e0a\u30fb\u5929\u7a79\u528d\u8056": {"t": "celestial", "h": 200}, "\u5929\u4e0a\u30fb\u96f7\u9706\u5929\u5c07": {"t": "celestial", "h": 210}, "\u5929\u4e0a\u30fb\u91d1\u8f1d\u5b88\u8b77": {"t": "celestial", "h": 45}, "\u5929\u4e0a\u30fb\u711a\u5929\u6230\u795e": {"t": "celestial", "h": 12}, "\u5929\u4e0a\u30fb\u591c\u5e55\u5929\u5203": {"t": "celestial", "h": 272}, "\u5929\u4e0a\u30fb\u5929\u5f8b\u88c1\u6c7a": {"t": "celestial", "h": 52}, "\u5929\u4e0a\u30fb\u661f\u6d77\u9b54\u5c0e": {"t": "celestial", "h": 250}, "\u5929\u4e0a\u30fb\u96f2\u7aef\u528d\u8c6a": {"t": "celestial", "h": 178}, "\u5929\u4e0a\u30fb\u5929\u7fbd\u7375\u661f": {"t": "celestial", "h": 125}, "\u5929\u4e0a\u30fb\u5929\u5f71\u5fcd\u795e": {"t": "celestial", "h": 300}, "\u5929\u4e0a\u30fb\u5929\u547d\u9670\u967d": {"t": "celestial", "h": 285}, "\u5929\u4e0a\u30fb\u66e6\u5149\u5c04\u624b": {"t": "celestial", "h": 15}, "\u5929\u4e0a\u30fb\u5929\u7c5f\u6cd5\u5e2b": {"t": "celestial", "h": 330}, "\u5929\u4e0a\u30fb\u5929\u96f7\u6b66\u58eb": {"t": "celestial", "h": 200}, "\u5929\u4e0a\u30fb\u5929\u5a01\u5927\u540d": {"t": "celestial", "h": 0}, "\u5929\u4e0a\u30fb\u5929\u5f13\u59ec\u6b66": {"t": "celestial", "h": 340}, "\u5929\u4e0a\u30fb\u84bc\u7a79\u62f3\u8056": {"t": "celestial", "h": 195}, "\u5929\u4e0a\u30fb\u5929\u72fc\u738b": {"t": "celestial", "h": 30}, "\u6642\u7a7a\u30fb\u6c38\u52ab\u9a0e\u58eb": {"t": "spacetime", "h": 0}, "\u6642\u7a7a\u30fb\u88c2\u661f\u7375\u624b": {"t": "spacetime", "h": 212}, "\u6642\u7a7a\u30fb\u842c\u8c61\u5148\u77e5": {"t": "spacetime", "h": 280}, "\u6642\u7a7a\u30fb\u865b\u7a7a\u528d\u5e1d": {"t": "spacetime", "h": 15}, "\u6642\u7a7a\u30fb\u9006\u6642\u96f7\u9706": {"t": "spacetime", "h": 190}, "\u6642\u7a7a\u30fb\u7d42\u7109\u5b88\u9580": {"t": "spacetime", "h": 45}, "\u6642\u7a7a\u30fb\u6642\u7802\u66b4\u541b": {"t": "spacetime", "h": 25}, "\u6642\u7a7a\u30fb\u8f2a\u8ff4\u528d\u9b3c": {"t": "spacetime", "h": 262}, "\u6642\u7a7a\u30fb\u6b21\u5143\u88c1\u5224": {"t": "spacetime", "h": 55}, "\u6642\u7a7a\u30fb\u6df7\u6c8c\u9b54\u5c0a": {"t": "spacetime", "h": 300}, "\u6642\u7a7a\u30fb\u6642\u7a7a\u528d\u8c6a": {"t": "spacetime", "h": 220}, "\u6642\u7a7a\u30fb\u661f\u754c\u5f13\u795e": {"t": "spacetime", "h": 185}, "\u6642\u7a7a\u30fb\u6c38\u591c\u5fcd\u7687": {"t": "spacetime", "h": 265}, "\u6642\u7a7a\u30fb\u6642\u4e4b\u5deb\u5973": {"t": "spacetime", "h": 320}, "\u767d\u7f8a\u5ea7\u8056\u8863": {"t": "samsara", "h": 5}, "\u91d1\u725b\u5ea7\u8056\u8863": {"t": "samsara", "h": 120}, "\u96d9\u5b50\u5ea7\u8056\u8863": {"t": "samsara", "h": 200}, "\u5de8\u87f9\u5ea7\u8056\u8863": {"t": "samsara", "h": 185}, "\u7345\u5b50\u5ea7\u8056\u8863": {"t": "samsara", "h": 30}, "\u8655\u5973\u5ea7\u8056\u8863": {"t": "samsara", "h": 300}, "\u5929\u79e4\u5ea7\u8056\u8863": {"t": "samsara", "h": 160}, "\u5929\u880d\u5ea7\u8056\u8863": {"t": "samsara", "h": 340}, "\u5c04\u624b\u5ea7\u8056\u8863": {"t": "samsara", "h": 15}, "\u6469\u7faf\u5ea7\u8056\u8863": {"t": "samsara", "h": 260}, "\u6c34\u74f6\u5ea7\u8056\u8863": {"t": "samsara", "h": 195}, "\u96d9\u9b5a\u5ea7\u8056\u8863": {"t": "samsara", "h": 220}};
  var NS = 'http://www.w3.org/2000/svg';
  var hsl = function (h, s, l, a) { return 'hsla(' + h + ',' + s + '%,' + l + '%,' + (a == null ? 1 : a) + ')'; };
  var THEME_HUE = { '\u70c8\u7130': 22, '\u6697\u9ed1': 275, '\u96f7\u795e': 205, '\u51b0\u971c': 190, '\u7fe0\u7389': 145, '\u8840\u6708': 355, '\u9ec3\u91d1': 45, '\u6708\u9280': 225 };
  function wings(c1, c2, edge, span, cls) {
    var out = '';
    ['L', 'R'].forEach(function (sd) {
      var sg = sd === 'L' ? -1 : 1, g = '<g class="cf-wing cf-wing-' + sd + (cls ? ' ' + cls : '') + '">';
      for (var f = 0; f < 6; f++) { var ang = -70 + f * 22, len = (42 - f * 3) * span; g += '<path d="M50 52 q' + (sg * len * 0.5) + ' ' + (-len * 0.35 + ang * 0.1) + ' ' + (sg * len) + ' ' + (ang * 0.32) + ' q' + (-sg * 6) + ' 5 ' + (-sg * len) + ' ' + (-ang * 0.32 + 6) + 'Z" fill="' + (f % 2 ? c1 : c2) + '" stroke="' + edge + '" stroke-width=".4"/>'; }
      out += g + '</g>';
    });
    return out;
  }
  
  function kit(info) {
    var t = info.t, k = info.k, h = info.h != null ? info.h : THEME_HUE[k] || 45, back = '', front = '', i;
    if (t === 'mythic') {
      back += wings(hsl(h, 85, 60, 0.45), hsl(h, 90, 75, 0.35), hsl(h, 100, 80, 0.8), 0.8, 'cf-wing-small');
      if (k === '\u70c8\u7130') {
        back += '<ellipse cx="50" cy="70" rx="30" ry="42" fill="url(#cfg-heat)" class="cf-pulse"/><g style="filter:blur(.5px)">';
        var FL = [[30, 66], [36, 50], [43, 40], [50, 34], [57, 42], [64, 52], [70, 68], [26, 84], [74, 82]];
        FL.forEach(function (q, j) { var x = q[0], top = q[1], wd = 4 + (j % 3); back += '<path class="cf-flame" style="animation-delay:' + (-j * 0.13) + 's;animation-duration:' + (0.55 + (j % 4) * 0.12) + 's" d="M' + (x - wd) + ' 108 C' + (x - wd - 2) + ' ' + (top + 30) + ' ' + (x - 2) + ' ' + (top + 12) + ' ' + (x + (j % 2 ? 2 : -2)) + ' ' + top + ' C' + (x + 3) + ' ' + (top + 14) + ' ' + (x + wd + 2) + ' ' + (top + 28) + ' ' + (x + wd) + ' 108Z" fill="url(#cfg-fire)"/>'; });
        back += '</g>';
        for (i = 0; i < 9; i++) front += '<circle class="cf-rise" style="animation-delay:' + (-i * 0.37) + 's" cx="' + (28 + (i * 37) % 46) + '" cy="104" r="' + (0.9 + (i % 3) * 0.4) + '" fill="#ffd27a"/>';
      } else if (k === '\u6697\u9ed1') {
        for (i = 0; i < 5; i++) back += '<ellipse class="cf-spin" style="animation-duration:' + (6 + i) + 's;animation-delay:' + (-i) + 's" cx="50" cy="' + (60 + i * 9) + '" rx="' + (26 + i * 2) + '" ry="7" fill="none" stroke="url(#cfg-dark)" stroke-width="' + (5 - i * 0.6) + '"/>';
        back += '<ellipse cx="50" cy="106" rx="30" ry="6" fill="' + hsl(275, 70, 18, 0.7) + '" class="cf-pulse"/>';
        front += '<circle class="cf-blink" cx="45" cy="34" r="0.9" fill="#d8b4fe"/><circle class="cf-blink" cx="55" cy="34" r="0.9" fill="#d8b4fe"/>';
      } else if (k === '\u96f7\u795e') {
        back += '<ellipse cx="50" cy="70" rx="30" ry="44" fill="url(#cfg-glow)" class="cf-pulse"/>';
        var bolts = ['M30 20 L38 44 L31 46 L42 74', 'M70 28 L62 52 L69 54 L58 86', 'M24 70 L36 82 L30 86 L40 104', 'M76 66 L64 80 L71 83 L60 102'];
        bolts.forEach(function (d, j) { front += '<path class="cf-bolt" style="animation-delay:' + (j * 0.31) + 's" d="' + d + '" fill="none" stroke="#e0f2fe" stroke-width="1.6" stroke-linejoin="bevel"/>'; });
      } else if (k === '\u51b0\u971c') {
        back += '<ellipse cx="50" cy="106" rx="32" ry="7" fill="' + hsl(190, 90, 85, 0.35) + '" class="cf-pulse"/>';
        front += '<g class="cf-orbit">';
        for (i = 0; i < 6; i++) { var a = i * 60 * Math.PI / 180, cx = 50 + Math.cos(a) * 30, cy = 66 + Math.sin(a) * 10; front += '<path d="M' + cx + ' ' + (cy - 4) + ' L' + (cx + 2) + ' ' + cy + ' L' + cx + ' ' + (cy + 4) + ' L' + (cx - 2) + ' ' + cy + 'Z" fill="#e0fbff" stroke="#67e8f9" stroke-width=".5"/>'; }
        front += '</g>';
      } else if (k === '\u7fe0\u7389') {
        front += '<g class="cf-orbit" style="animation-duration:5s">';
        for (i = 0; i < 7; i++) { var b = i * 51 * Math.PI / 180, lx = 50 + Math.cos(b) * 28, ly = 72 + Math.sin(b) * 12 - i * 3; front += '<ellipse cx="' + lx + '" cy="' + ly + '" rx="2.6" ry="1.1" fill="' + hsl(140, 70, 55, 0.9) + '" transform="rotate(' + (i * 40) + ' ' + lx + ' ' + ly + ')"/>'; }
        front += '</g>'; back += '<ellipse cx="50" cy="106" rx="30" ry="6" fill="none" stroke="' + hsl(145, 80, 55, 0.6) + '" stroke-width="1.5" class="cf-pulse"/>';
      } else if (k === '\u8840\u6708') {
        back += '<circle cx="50" cy="34" r="24" fill="url(#cfg-moon)" class="cf-pulse"/><ellipse cx="50" cy="106" rx="34" ry="7" fill="' + hsl(355, 80, 30, 0.45) + '" class="cf-pulse"/>';
        for (i = 0; i < 5; i++) front += '<ellipse class="cf-fall" style="animation-delay:' + (-i * 0.5) + 's" cx="' + (32 + i * 9) + '" cy="40" rx=".7" ry="1.4" fill="#ef4444"/>';
      } else if (k === '\u9ec3\u91d1') {
        back += '<g class="cf-spin" style="animation-duration:14s">';
        for (i = 0; i < 12; i++) back += '<polygon points="50,62 ' + (50 + 4) + ',' + 4 + ' ' + (50 - 4) + ',' + 4 + '" fill="' + hsl(45, 100, 70, 0.22) + '" transform="rotate(' + (i * 30) + ' 50 62)"/>';
        back += '</g>';
        for (i = 0; i < 8; i++) front += '<path class="cf-twinkle" style="animation-delay:' + (-i * 0.4) + 's" d="M' + (26 + (i * 29) % 50) + ' ' + (30 + (i * 23) % 70) + ' l1 -3 l1 3 l3 1 l-3 1 l-1 3 l-1 -3 l-3 -1z" fill="#fff4c2"/>';
      } else {   
        back += '<path d="M62 14 A20 20 0 1 0 62 54 A15 15 0 1 1 62 14Z" fill="' + hsl(225, 60, 88, 0.55) + '" class="cf-pulse"/>';
        for (i = 0; i < 8; i++) front += '<circle class="cf-rise" style="animation-delay:' + (-i * 0.45) + 's" cx="' + (27 + (i * 31) % 48) + '" cy="104" r="1" fill="#eef2ff"/>';
      }
    } else if (t === 'celestial') {
      var c1 = hsl(h, 70, 85, 0.75), c2 = hsl(48, 100, 92, 0.85);
      back += '<rect x="40" y="-40" width="20" height="150" fill="url(#cfg-pillar)" class="cf-pulse"/>';
      back += wings(c1, c2, hsl(48, 100, 80, 0.9), 1);
      front += '<ellipse cx="50" cy="12" rx="11" ry="3" fill="none" stroke="#fff3c4" stroke-width="1.4" class="cf-pulse"/>';
      for (i = 0; i < 6; i++) front += '<ellipse class="cf-fall" style="animation-delay:' + (-i * 0.6) + 's" cx="' + (26 + (i * 37) % 48) + '" cy="30" rx="1.6" ry=".7" fill="' + c1 + '"/>';
    } else if (t === 'spacetime') {
      var cc = hsl(h, 90, 70, 0.85);
      back += wings(hsl(h, 90, 70, 0.28), hsl((h + 40) % 360, 90, 80, 0.22), hsl(h, 100, 85, 0.9), 0.95, 'cf-wing-crystal');
      back += '<g transform="translate(50 106) scale(1 .32)"><g class="cf-spin" style="animation-duration:9s"><circle r="34" fill="none" stroke="' + cc + '" stroke-width="1.6"/><circle r="27" fill="none" stroke="' + cc + '" stroke-width=".8" stroke-dasharray="2 3"/>';
      for (i = 0; i < 12; i++) back += '<rect x="-.8" y="-34" width="1.6" height="' + (i % 3 ? 4 : 8) + '" fill="' + cc + '" transform="rotate(' + (i * 30) + ')"/>';
      back += '<line x1="0" y1="0" x2="0" y2="-24" stroke="#fff" stroke-width="1.4"/><line x1="0" y1="0" x2="16" y2="0" stroke="#fff" stroke-width="1.2"/></g></g>';
      for (i = 0; i < 6; i++) front += '<polygon class="cf-float" style="animation-delay:' + (-i * 0.7) + 's" points="' + (24 + (i * 41) % 52) + ',' + (30 + (i * 17) % 60) + ' ' + (27 + (i * 41) % 52) + ',' + (27 + (i * 17) % 60) + ' ' + (29 + (i * 41) % 52) + ',' + (32 + (i * 17) % 60) + '" fill="' + hsl(h, 80, 80, 0.8) + '" stroke="#fff" stroke-width=".3"/>';
    } else if (t === 'samsara') {
      var zc = hsl(h, 85, 65, 0.9);
      back += '<g transform="translate(50 106) scale(1 .3)"><g class="cf-spin" style="animation-duration:16s"><circle r="36" fill="none" stroke="#fcd34d" stroke-width="1.8"/><circle r="30" fill="none" stroke="' + zc + '" stroke-width="1"/>';
      for (i = 0; i < 12; i++) back += '<circle cx="0" cy="-33" r="2" fill="' + (i % 2 ? '#fde68a' : zc) + '" transform="rotate(' + (i * 30) + ')"/>';
      back += '</g></g><ellipse cx="50" cy="66" rx="34" ry="48" fill="url(#cfg-gold)" class="cf-pulse"/>';
      var pts = [[30, 30], [38, 22], [50, 26], [60, 18], [70, 28]];
      front += '<polyline class="cf-pulse" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="none" stroke="' + zc + '" stroke-width=".5"/>';
      pts.forEach(function (p, j) { front += '<circle class="cf-twinkle" style="animation-delay:' + (-j * 0.5) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="1.3" fill="#fffbe6"/>'; });
    }
    return { back: back, front: front, hue: h };
  }
  var DEFS = function (h) {
    return '<defs>' +
      '<linearGradient id="cfg-fire" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#b91c1c" stop-opacity=".0"/><stop offset=".12" stop-color="#ff4d1a" stop-opacity=".75"/><stop offset=".55" stop-color="#ffa53a" stop-opacity=".6"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="cfg-heat"><stop offset="0" stop-color="#ff8a3d" stop-opacity=".28"/><stop offset="1" stop-color="#ff4d1a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="cfg-dark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1e0538" stop-opacity="0"/><stop offset=".5" stop-color="#7e22ce" stop-opacity=".75"/><stop offset="1" stop-color="#1e0538" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="cfg-glow"><stop offset="0" stop-color="#bae6fd" stop-opacity=".35"/><stop offset="1" stop-color="#0ea5e9" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="cfg-moon"><stop offset="0" stop-color="#fca5a5" stop-opacity=".85"/><stop offset=".7" stop-color="#b91c1c" stop-opacity=".55"/><stop offset="1" stop-color="#7f1d1d" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="cfg-gold"><stop offset="0" stop-color="#fde68a" stop-opacity=".22"/><stop offset="1" stop-color="#f59e0b" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="cfg-pillar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffbeb" stop-opacity="0"/><stop offset=".5" stop-color="#fffbeb" stop-opacity=".35"/><stop offset="1" stop-color="#fffbeb" stop-opacity="0"/></linearGradient>' +
      '</defs>';
  };
  var css = document.createElement('style'); css.id = 'afk-card-fx-style';
  css.textContent = [
    '.afk-cfx{position:absolute;pointer-events:none;overflow:visible}',
    '.afk-cfx svg{width:100%;height:100%;overflow:visible;display:block}',
    '.afk-cfx-back{z-index:0}.afk-cfx-front{z-index:4}',
    '.afk-cfx *{transform-box:fill-box;transform-origin:center}',
    '.cf-flame{transform-origin:bottom;animation:cf-flick .7s ease-in-out infinite alternate}',
    '@keyframes cf-flick{0%{transform:scaleY(.75) skewX(-4deg);opacity:.65}100%{transform:scaleY(1.12) skewX(4deg);opacity:1}}',
    '.cf-rise{animation:cf-rise 2.4s linear infinite}@keyframes cf-rise{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(-80px);opacity:0}}',
    '.cf-fall{animation:cf-fall 3s linear infinite}@keyframes cf-fall{0%{transform:translateY(-10px) rotate(0);opacity:0}20%{opacity:1}100%{transform:translateY(70px) rotate(160deg);opacity:0}}',
    '.cf-spin{transform-box:view-box;transform-origin:50px 62px;animation:cf-spin 8s linear infinite}g[transform] > .cf-spin{transform-origin:0 0;transform-box:view-box}',
    '@keyframes cf-spin{to{transform:rotate(360deg)}}',
    '.cf-orbit{transform-box:view-box;transform-origin:50px 68px;animation:cf-orbit 4s linear infinite}@keyframes cf-orbit{0%{transform:rotateY(0) rotate(0)}100%{transform:rotate(360deg)}}',
    '.cf-pulse{animation:cf-pulse 2.6s ease-in-out infinite}@keyframes cf-pulse{0%,100%{opacity:.55}50%{opacity:1}}',
    '.cf-blink{animation:cf-blink 3s steps(1) infinite}@keyframes cf-blink{0%,90%{opacity:1}95%{opacity:0}}',
    '.cf-bolt{opacity:0;filter:drop-shadow(0 0 2px #38bdf8);animation:cf-bolt 1.3s steps(1) infinite}@keyframes cf-bolt{0%{opacity:1}8%{opacity:.2}12%{opacity:1}20%,100%{opacity:0}}',
    '.cf-twinkle{animation:cf-tw 1.8s ease-in-out infinite}@keyframes cf-tw{0%,100%{opacity:.2;transform:scale(.6)}50%{opacity:1;transform:scale(1.2)}}',
    '.cf-float{animation:cf-float 3.2s ease-in-out infinite}@keyframes cf-float{0%,100%{transform:translateY(0) rotate(0);opacity:.5}50%{transform:translateY(-6px) rotate(180deg);opacity:1}}',
    '.cf-wing{transform-box:view-box;animation:cf-flap 2.4s ease-in-out infinite}.cf-wing-crystal{animation-duration:3.4s;filter:drop-shadow(0 0 2px rgba(255,255,255,.5))}.cf-wing-small{animation-duration:1.8s}.cf-wing-L{transform-origin:50px 52px}.cf-wing-R{transform-origin:50px 52px;animation-delay:0s}',
    '@keyframes cf-flap{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.82) translateY(2px)}}',
    '.afk-card-aura-downed .afk-cfx{opacity:.15}.afk-card-aura-downed .afk-cfx *{animation:none!important}',
    'body.afk-no-glow .afk-cfx{display:none}',
    'body.afk-no-animation .afk-cfx *,body.afk-card-background .afk-cfx *{animation-play-state:paused!important}',
    '@media(prefers-reduced-motion:reduce){.afk-cfx *{animation:none!important}}'
  ].join('\n');
  document.head.appendChild(css);
  function clear(el) { el.querySelectorAll(':scope > .afk-cfx').forEach(function (n) { n.remove(); }); el.removeAttribute('data-cfx'); }
  W.__afkCardFx = function (el, actor, f, tier, geometry, down) {
    if (!el) return;
    if (!tier || tier === 'diamond' || tier === 'mythic' || (T && !T.enabled('card-aura'))) { clear(el); return; }   
    var info = MAP[f && f.n] || MAP[f && f.n && f.n.replace(/^\u8f2a\u8ff4\u30fb/, '')];
    if (!info) { clear(el); return; }
    if (!geometry) return;
    var bh = geometry.height / 1.35, w = Math.round(bh * 1.25), hgt = Math.round(bh * 1.5);
    
    var casket = false; try { casket = tier === 'samsara' && !!(W.__afkT3Opened && W.__afkT3Opened(actor) && W.__afkHolyClothForm && W.__afkHolyClothForm(actor, f.n)); } catch (e) {}
    var key = f.n + '|' + w + 'x' + hgt + (casket ? '|casket' : '');
    if (el.getAttribute('data-cfx') !== key) {
      clear(el); el.setAttribute('data-cfx', key);
      var k = kit(info);
      if (casket) {
        k.back = '<ellipse cx="50" cy="62" rx="44" ry="58" fill="url(#cfg-gold)" class="cf-pulse"/><ellipse cx="50" cy="62" rx="40" ry="54" fill="url(#cfg-gold)" class="cf-pulse" style="animation-delay:-1s"/>'
          + '<g transform="translate(50 106) scale(1 .3)"><g class="cf-spin" style="animation-duration:11s;animation-direction:reverse"><circle r="44" fill="none" stroke="#fbbf24" stroke-width="2.4"/><circle r="40" fill="none" stroke="#fde68a" stroke-width=".8" stroke-dasharray="3 3"/></g></g>' + k.back;
        for (var ci = 0; ci < 10; ci++) k.front += '<circle class="cf-float" style="animation-delay:' + (-ci * 0.45) + 's" cx="' + (22 + (ci * 37) % 56) + '" cy="' + (40 + (ci * 23) % 60) + '" r="' + (ci % 3 ? 1 : 1.6) + '" fill="#fde68a"/>';
      }
      ['back', 'front'].forEach(function (layer) {
        if (!k[layer]) return;
        var span = document.createElement('span'); span.className = 'afk-cfx afk-cfx-' + layer; span.setAttribute('aria-hidden', 'true');
        span.innerHTML = '<svg xmlns="' + NS + '" viewBox="0 0 100 120" preserveAspectRatio="none">' + DEFS(k.hue) + k[layer] + '</svg>';
        if (layer === 'back') el.prepend(span); else el.appendChild(span);
      });
    }
    var cx = geometry.hx != null ? geometry.hx : geometry.left;
    el.querySelectorAll(':scope > .afk-cfx').forEach(function (s) {
      s.style.width = w + 'px'; s.style.height = hgt + 'px';
      s.style.left = Math.round(cx - w / 2) + 'px';
      s.style.bottom = Math.round(geometry.bottom - hgt * (12 / 120)) + 'px';
    });
  };
  
  var addLook = function () { try {
    var A = W.AFK_CARD_ASCENSION;
    if (A && A.catalog) ['mythic', 'celestial', 'spacetime', 'samsara'].forEach(function (t) { (A.catalog[t] || []).forEach(function (row) { var info = MAP[row.n]; if (info && info.look && row.desc && row.desc.indexOf('\u5916\u89c0\u9020\u578b\uff1a') < 0) row.desc += ' \u5916\u89c0\u9020\u578b\uff1a' + info.look + '\u3002'; }); });
  } catch (e) {} };
  addLook(); W.addEventListener('load', addLook);
  W.__afkClothBaked = true;   
  W.__afkCardFxMap = MAP;
  console.log('[AFK-card-fx] \u5df2\u555f\u7528\uff1a\u9ad8\u968e\u8b8a\u8eab\u52d5\u614b\u7279\u6548 ' + Object.keys(MAP).length + ' \u7a2e');
})();

}catch(e){try{console.error("[pack] afk-card-fx.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (typeof window.buildQuickHeader !== 'function' || typeof quickJunk === 'undefined') { console.warn('[AFK-quickjunk] \u627e\u4e0d\u5230\u5feb\u901f\u5ee2\u54c1\uff0c\u7565\u904e'); return; }
  var CATS = (typeof EQUIP_CATEGORIES !== 'undefined') ? EQUIP_CATEGORIES : [];
  var GROUP_OPTS = {
    wpn: [['all', '\u5168\u90e8\u6b66\u5668']].concat(CATS.filter(function (c) { return c.group === '\u6b66\u5668'; }).map(function (c) { return ['cat:' + c.key, c.name]; })),
    arm: [['all', '\u5168\u90e8\u9632\u5177\uff0b\u98fe\u54c1'], ['g:\u9632\u5177', '\u5168\u90e8\u9632\u5177'], ['g:\u98fe\u54c1', '\u5168\u90e8\u98fe\u54c1']].concat(CATS.filter(function (c) { return c.group !== '\u6b66\u5668' && c.key !== 'pet' && c.key !== 'doll'; }).map(function (c) { return ['cat:' + c.key, c.name]; }))
  };
  
  var ICAT = [['card', '\u5361\u7247'], ['mat', '\u6750\u6599'], ['pot', '\u85e5\u6c34'], ['buff', '\u589e\u76ca\u9053\u5177'], ['scroll', '\u5377\u8ef8'], ['book', '\u6280\u80fd\u66f8'], ['quest', '\u4efb\u52d9\u7269\u54c1'], ['other', '\u5176\u4ed6']];
  GROUP_OPTS.item = [['all', '\u5168\u90e8\u9053\u5177']].concat(ICAT.map(function (c) { return ['ic:' + c[0], c[1]]; }));
  var itemCat = function (d, id) {
    var n = String(d.n || ''), e = String(d.eff || ''), t = d.type; id = String(id || '');
    if (d.card || /pcard|card/.test(e) || /(\u767d\u91d1|\u91d1|\u9280|\u9285)?\u5361(\u7247)?$|\u5361\u788e\u7247/.test(n)) return 'card';
    if (t === 'quest' || d.quest || d.questItem || /^quest_/.test(id) || /\u6212\u6307$|\u9470\u5319|\u65e5\u8a18|\u652f\u914d\u7b26|\u8b77\u8eab\u7b26|\u5716\u9a30|\u722a\u5b50|\u7684\u89d2$|\u5fbd\u5370|\u8ecd\u5718\u5370\u8a18|\u6c34\u6676\u7403/.test(n)) return 'quest';
    if (/^(mat_|new_item_)/.test(id) && !/\u85e5\u6c34|\u5377\u8ef8/.test(n)) return 'mat';
    if (d.ttmiBuff || d.ttmiAction === 'buff' || d.ttmiHaste || /\u6599\u7406|\u9905\u4e7e|\u86cb\u7cd5|\u52a0\u901f|\u52c7\u6562|\u614e\u91cd|\u5f37\u5316\u85e5\u6c34|\u7d93\u9a57/.test(n) && t !== 'scroll') return 'buff';
    if (t === 'pot' || d.ttmiAction === 'heal' || /\u85e5\u6c34|\u9ad4\u529b\u6062\u5fa9\u5291|\u6c41$|\u5999\u85e5/.test(n)) return 'pot';
    if (t === 'scroll' || /\u5377\u8ef8|\u6372\u8ef8|\u50b3\u9001\u7b26/.test(n)) return 'scroll';
    if (t === 'skillbk' || t === 'book' || /\u9b54\u6cd5\u66f8|\u6280\u80fd\u66f8|\u8a18\u61b6\u6c34\u6676|\u7cbe\u9748\u6c34\u6676|\u4e4b\u66f8$/.test(n)) return 'book';
    if (t === 'etc' || t === 'mat' || t === 'gem' || d.ttmiJunk || /\u4e4b\u9aa8|\u4e4b\u76ae|\u4e4b\u7259|\u4e4b\u89d2|\u4e4b\u5fc3|\u4e4b\u8840|\u788e\u7247|\u7926\u77f3|\u5bf6\u77f3|\u7d50\u6676|\u91d1\u5c6c|\u76ae\u9769|\u6728\u6750|\u5e03\u6599|\u9c57|\u7fbd\u6bdb|\u6c23\u606f|\u947d\u77f3|\u9b54\u77f3|\u7c73\u7d22\u8389|\u7c89\u672b|\u7070\u71fc|\u4e4b\u6838|\u7cbe\u9748\u7389/.test(n)) return 'mat';
    return 'other';
  };
  var GROUP_OF = {}; CATS.forEach(function (c) { GROUP_OF[c.key] = c.group; });
  var filt = function (type) {
    var p = player; p.qjFilter = p.qjFilter || {};
    var f = p.qjFilter[type] || (p.qjFilter[type] = { part: 'all', en: -1, relic: true, rare: true });
    
    if (!f.keep) { var all = f.rare !== false; f.keep = {}; KEEP.forEach(function (k) { f.keep[k[0]] = all; }); }
    KEEP.forEach(function (k) { if (f.keep[k[0]] === undefined) f.keep[k[0]] = true; });   
    return f;
  };
  var KEEP = [['anc', '\u9060\u53e4', 'c-ancient'], ['eternal', '\u6c38\u6046', 'c-eternal'], ['immortal', '\u4e0d\u673d', 'c-immortal'], ['primordial', '\u592a\u521d', 'c-primordial'], ['anc2', '\u89ba\u9192\u7684\uff08\u9060\u53e4\u7cfb\u4e8c\u968e\uff09', 'c-ancient'], ['anc3', '\u5275\u4e16\u7684\uff08\u9060\u53e4\u7cfb\u4e09\u968e\uff09', 'c-ancient'],
    ['bless1', '\u795d\u798f\u7684', 'c-blessed'], ['bless2', '\u6607\u83ef\u7684\u795d\u798f', ''], ['bless3', '\u81f3\u9ad8\u7684\u795d\u798f', ''], ['attr', '\u5c6c\u6027', ''],
    
    ['will', '\u4e0d\u5c48\u8005\u610f\u5fd7', 'text-rose-300'], ['dmark', '\u9f8d\u7684\u5370\u8a18', 'text-amber-300'], ['dscar', '\u9f8d\u7684\u50b7\u75d5', 'text-amber-300'], ['tree', '\u795e\u6a39\u8005\u7684\u8b9a\u79ae', 'text-green-300'], ['dres', '\u95c7\u9f8d\u7684\u62b5\u6297\u8005', 'text-violet-300']];
  var kept = function (f, i) {
    var k = f.keep || {};
    if (i.anc && k[i.anc === true ? 'anc' : i.anc] !== false && k[i.anc === true ? 'anc' : i.anc] !== undefined) return true;
    if (i.anc && i.ancLv > 1 && k['anc' + Math.min(3, Number(i.ancLv) || 1)]) return true;
    if (i.bless === true && k['bless' + Math.max(1, Math.min(3, Number(i.blessLv) || 1))]) return true;
    if (i.attr && k.attr) return true;
    if ((i.will && k.will) || (i.dmark && k.dmark) || (i.dscar && k.dscar) || (i.tree && k.tree) || (i.dres && k.dres)) return true;
    return false;
  };
  var catOf = function (i, d) { try { return equipCatKey(i.id, d); } catch (e) { return ''; } };
  var match = function (type, i) {
    var d = DB.items[i.id], f = filt(type);
    if (!_qjCanSelect(d, i, type)) return false;
    if (type === 'item') return f.part === 'all' || f.part === 'ic:' + itemCat(d, i.id);
    if (f.en >= 0 && (Number(i.en) || 0) > f.en) return false;
    if (f.relic && (d.relic || (typeof isRelic === 'function' && isRelic(d)))) return false;
    if (kept(f, i)) return false;
    if (f.part === 'all') return true;
    var ck = catOf(i, d);
    if (f.part.indexOf('g:') === 0) return GROUP_OF[ck] === f.part.slice(2);
    if (f.part.indexOf('cat:') === 0) return ck === f.part.slice(4);
    return true;
  };
  window.qjFilterSet = function (type, key, val) {
    var f = filt(type);
    if (key === 'en') f.en = Number(val); else if (key === 'part') f.part = String(val); else if (key.indexOf('keep:') === 0) { f.keep[key.slice(5)] = !!val; keepOpen[type] = true; window.qjFilterApply(type, true); return; }   
    else f[key] = !!val;   
    var n = _qjEligibleItems(type).filter(function (i) { return match(type, i); }).length;
    var el = document.getElementById('qjf-count-' + type); if (el) el.textContent = '\u7b26\u5408 ' + n + ' \u4ef6';
  };
  window.qjFilterApply = function (type, only) {
    var st = quickJunk[type]; if (!st || !st.active) return;
    if (only) st.sel = {};
    var n = 0;
    _qjEligibleItems(type).forEach(function (i) { if (match(type, i)) { if (!st.sel[i.uid]) n++; st.sel[i.uid] = true; } });
    try { logSys('<span class="text-amber-300">\u5feb\u901f\u5ee2\u54c1\uff1a\u4f9d\u689d\u4ef6\u52fe\u9078 ' + n + ' \u4ef6' + (only ? '\uff08\u53ea\u7559\u7b26\u5408\u7684\uff09' : '') + '\uff0c\u6309\u300c\u78ba\u8a8d\u300d\u624d\u6703\u6a19\u6210\u5ee2\u54c1\u3002</span>'); } catch (e) {}
    renderTabs(true);
  };
  var keepOpen = {};
  var keepSum = function (f) { var on = KEEP.filter(function (k) { return f.keep[k[0]]; }); return on.length === KEEP.length ? '\u5168\u90e8' : on.length ? on.map(function (k) { return k[1]; }).join('\u3001') : '\u4e0d\u4fdd\u8b77'; };
  var oHdr = window.buildQuickHeader;
  window.buildQuickHeader = function (type) {
    var hdr = oHdr.apply(this, arguments);
    try {
      if ((type !== 'wpn' && type !== 'arm' && type !== 'item') || !quickJunk[type] || !quickJunk[type].active || (quickEnh && quickEnh[type] && quickEnh[type].active)) return hdr;
      var f = filt(type), opts = GROUP_OPTS[type] || [['all', '\u5168\u90e8']];
      var n = _qjEligibleItems(type).filter(function (i) { return match(type, i); }).length;
      var enOpts = '<option value="-1"' + (f.en < 0 ? ' selected' : '') + '>\u5f37\u5316\u4e0d\u9650</option>';
      for (var k = 0; k <= 15; k++) enOpts += '<option value="' + k + '"' + (f.en === k ? ' selected' : '') + '>+' + k + ' \u4ee5\u4e0b</option>';
      var sel = 'class="bg-slate-900 border border-slate-600 rounded px-1 py-1 text-xs text-slate-100"';
      var row = document.createElement('div');
      row.className = 'afk-qj-row mt-1 flex flex-wrap items-center gap-1 bg-slate-900/70 border border-amber-900/60 rounded p-1 text-xs text-slate-200';
      var partSel = '<select ' + sel + ' onchange="qjFilterSet(\'' + type + '\',\'part\',this.value)">' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (f.part === o[0] ? ' selected' : '') + '>' + o[1] + (type === 'item' && o[0] !== 'all' ? '\uff08' + _qjEligibleItems(type).filter(function (i) { return 'ic:' + itemCat(DB.items[i.id], i.id) === o[0]; }).length + '\uff09' : '') + '</option>'; }).join('') + '</select>';
      var btns = '<span id="qjf-count-' + type + '" class="text-amber-300 ml-auto whitespace-nowrap">\u7b26\u5408 ' + n + ' \u4ef6</span>'
        + '<button onclick="qjFilterApply(\'' + type + '\',false)" class="btn border-amber-600 bg-amber-800 hover:bg-amber-700 px-2 py-1 text-xs font-bold text-amber-100 rounded">\u52fe\u9078\u7b26\u5408</button>'
        + '<button onclick="qjFilterApply(\'' + type + '\',true)" class="btn border-amber-700 bg-amber-900 hover:bg-amber-800 px-2 py-1 text-xs font-bold text-amber-100 rounded">\u53ea\u52fe\u7b26\u5408</button>';
      if (type === 'item') { if (f.part !== 'all' && f.part.indexOf('ic:') !== 0) f.part = 'all'; row.innerHTML = partSel + btns; hdr.appendChild(row); return hdr; }
      row.innerHTML = partSel
        + '<select ' + sel + ' onchange="qjFilterSet(\'' + type + '\',\'en\',this.value)">' + enOpts + '</select>'
        + '<label class="flex items-center gap-1 whitespace-nowrap"><input type="checkbox"' + (f.relic ? ' checked' : '') + ' onchange="qjFilterSet(\'' + type + '\',\'relic\',this.checked)">\u4fdd\u8b77\u907a\u7269</label>'
        + '<details class="relative" style="max-width:100%;min-width:0"' + (keepOpen[type] ? ' open' : '') + ' ontoggle="window.__qjKeepToggle(\'' + type + '\',this.open)"><summary class="cursor-pointer select-none bg-slate-800 border border-slate-600 rounded px-2 py-1 whitespace-nowrap" style="overflow:hidden;text-overflow:ellipsis;max-width:100%">\u4fdd\u8b77\u8a5e\u7db4\uff1a<span id="qjf-keepsum-' + type + '">' + keepSum(f) + '</span> \u25be</summary>'
        + '<div class="mt-1 p-2 bg-slate-900 border border-amber-800 rounded shadow-lg grid gap-1" style="grid-template-columns:repeat(2,minmax(0,max-content));column-gap:14px;max-width:100%">'
        + KEEP.map(function (k) { return '<label class="flex items-center gap-1 whitespace-nowrap"><input type="checkbox"' + (f.keep[k[0]] ? ' checked' : '') + ' onchange="qjFilterSet(\'' + type + '\',\'keep:' + k[0] + '\',this.checked)"><span class="' + k[2] + '"' + (k[0] === 'bless2' ? ' style="color:#fbbf24"' : k[0] === 'bless3' ? ' style="color:#fde047"' : '') + '>' + k[1] + '</span></label>'; }).join('')
        + '<div class="col-span-2 text-slate-400" style="grid-column:1/-1;white-space:normal">\u6253\u52fe\uff1d\u6709\u9019\u500b\u8a5e\u7db4\u7684\u4e0d\u6703\u88ab\u52fe\u6210\u5ee2\u54c1\uff1b\u6539\u4e86\u6703\u7acb\u523b\u91cd\u65b0\u52fe\u9078\uff08\u53ea\u52fe\u7b26\u5408\u7684\uff09</div></div></details>'
        + btns;
      hdr.appendChild(row);
    } catch (e) {}
    return hdr;
  };
  window.__qjKeepToggle = function (type, open) { keepOpen[type] = !!open; };
  window.__afkQuickJunk = { match: match, filt: filt, itemCat: itemCat, itemCats: ICAT };
  console.log('[AFK-quickjunk] \u5df2\u555f\u7528\uff1a\u5feb\u901f\u5ee2\u54c1\u4f9d\u90e8\u4f4d\uff0f\u5f37\u5316\u503c\u52fe\u9078');
})();

}catch(e){try{console.error("[pack] afk-quickjunk.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'itemguard', name: '\u7269\u54c1\u4fdd\u8b77\uff08\u4f9d\u8a5e\u689d\u4e0d\u80fd\u8ce3\uff0f\u4e0d\u80fd\u5b58\uff09', group: '\u904a\u6232\u4ecb\u9762',
    desc: '\u4f9d\u8a5e\u689d\uff08\u795d\u798f\u3001\u9060\u53e4\u7cfb\u3001\u9f8d\u7d0b\u3001\u5957\u88dd\u3001\u50b3\u8aaa\u3001\u907a\u7269\u3001\u7b26\u6587\u5b54\u2026\uff09\u6216\u5f37\u5316\u503c\uff0c\u8a2d\u5b9a\u54ea\u4e9b\u7269\u54c1\u4e0d\u80fd\u8ce3\u3001\u4e0d\u80fd\u5b58\u5009\u5eab\uff1b\u81ea\u52d5\u8ca9\u8ce3\u4e5f\u80fd\u53ea\u8ce3\u6307\u5b9a\u90e8\u4f4d' });
  if (T && !T.enabled('itemguard')) return;
  if (typeof DB === 'undefined' || !DB.items) return;

  var AFFIX = [
    ['bless', '\u795d\u798f\u7684\uff08\u4efb\u4e00\u968e\uff09', '#fcd34d'], ['bless2', '\u6607\u83ef\u7684\u795d\u798f', '#fbbf24'], ['bless3', '\u81f3\u9ad8\u7684\u795d\u798f', '#fde047'], ['attr', '\u5c6c\u6027', '#7dd3fc'],
    ['anc', '\u9060\u53e4\u7cfb\uff08\u4efb\u4e00\uff09', '#c4b5fd'], ['eternal', '\u6c38\u6046', '#a5b4fc'], ['immortal', '\u4e0d\u673d', '#f0abfc'], ['primordial', '\u592a\u521d', '#fda4af'], ['anc2', '\u89ba\u9192\u7684\uff08\u9060\u53e4\u7cfb\u4e8c\u968e\uff09', '#c4b5fd'], ['anc3', '\u5275\u4e16\u7684\uff08\u9060\u53e4\u7cfb\u4e09\u968e\uff09', '#ddd6fe'],
    ['will', '\u4e0d\u5c48\u8005\u610f\u5fd7', '#fda4af'], ['dmark', '\u9f8d\u7684\u5370\u8a18', '#fcd34d'], ['dscar', '\u9f8d\u7684\u50b7\u75d5', '#fcd34d'], ['tree', '\u795e\u6a39\u8005\u7684\u8b9a\u79ae', '#86efac'], ['dres', '\u95c7\u9f8d\u7684\u62b5\u6297\u8005', '#c4b5fd'],
    ['set', '\u5957\u88dd\u6548\u679c', '#5eead4'], ['legend', '\u50b3\u8aaa', '#fb923c'], ['relic', '\u907a\u7269', '#facc15'], ['socket', '\u7b26\u6587\u5b54', '#a78bfa'], ['rune', '\u5df2\u9472\u7b26\u6587', '#e9d5ff'], ['carve', '\u523b\u5370\uff0f\u5370\u8a18', '#fdba74'], ['arrow', '\u7bad\u77e2\u8207\u7bad\u77e2\u888b', '#fde68a']
  ];
  var has = function (i, k) {
    if (!i) return false;
    var d = DB.items[i.id] || {};
    switch (k) {
      case 'bless': return i.bless === true;
      case 'bless2': return i.bless === true && Number(i.blessLv) === 2;
      case 'bless3': return i.bless === true && Number(i.blessLv) === 3;
      case 'attr': return !!i.attr;
      case 'anc': return !!i.anc;
      case 'eternal': case 'immortal': case 'primordial': return i.anc === k;
      case 'anc2': return !!i.anc && Number(i.ancLv) === 2;
      case 'anc3': return !!i.anc && Number(i.ancLv) === 3;
      case 'will': case 'dmark': case 'dscar': case 'tree': case 'dres': return !!i[k];
      case 'set': return !!i.seteff;
      case 'legend': return !!d.legend;
      case 'relic': return !!(d.relic || (typeof isRelic === 'function' && isRelic(d)));
      case 'socket': return Array.isArray(i.sockets) && i.sockets.length > 0;
      case 'rune': return Array.isArray(i.sockets) && i.sockets.some(Boolean);
      case 'carve': return !!(i.afkCarve && i.afkCarve.k);
      case 'arrow': return !!(d.isArrow || d.eff === 'afk_arrowbag' || /^afk_arw/.test(String(i.id)));
    }
    return false;
  };
  
  var GRADES = 11;   
  var GG = function () { return W.LineageGrade || null; };
  var gradeName = function (g) { var G = GG(); return G ? G.LADDER[g] : String(g); };
  var gradeColor = function (g) { var G = GG(); return G ? G.COLOR[g] : '#e2e8f0'; };
  var gradeOf = function (i) {
    var d = i && DB.items[i.id]; if (!d || d.xv || d.isArrow || (d.type !== 'wpn' && d.type !== 'arm' && d.type !== 'acc')) return -1;
    var G = GG(); return G ? Math.max(0, Math.min(GRADES - 1, Number(G.of(i)) || 0)) : 0;
  };
  
  var gradeOff = function (r, g) { if (g < 0) return false; if (r.grades) return r.grades[g] === false; var k = r.protectGrade == null ? 3 : Number(r.protectGrade) || 0; return k > 0 && g >= k; };
  var relicOf = function (i) { var d = i && DB.items[i.id]; return !!(d && (d.relic || (typeof isRelic === 'function' && isRelic(d)))); };
  var relicSafe = function () { try { return getAutoSellRules().protectRelic !== false; } catch (e) { return true; } };
  
  var gradeHit = function (map, i) { var g = gradeOf(i); return g >= 0 && !!(map && map[g]) && !(relicOf(i) && relicSafe()) && !(W.AfkBagTidy && W.AfkBagTidy.kept(i)); };
  var relicAsk = function (g) { return g < 5 || relicSafe() || W.confirm('\u907a\u7269\u4e5f\u7b97\u300c' + gradeName(g) + '\u300d\uff0c\u6703\u4e00\u8d77\u8b8a\u6210\u5ee2\u54c1\u3002\u8981\u52fe\u9078\u55ce\uff1f'); };
  var gradeBoxes = function (attr, on) { var h = ''; for (var g = 0; g < GRADES; g++) h += '<label style="white-space:nowrap;cursor:pointer;color:' + gradeColor(g) + '"><input type="checkbox" ' + attr + '="' + g + '"' + (on(g) ? ' checked' : '') + '> ' + gradeName(g) + '</label> '; return h; };
  var NAME = {}, ORDER = {}; AFFIX.forEach(function (a, n) { NAME[a[0]] = a[1]; ORDER[a[0]] = n; });
  var P = function () { return (typeof player !== 'undefined' && player && Array.isArray(player.inv)) ? player : null; };
  var cfg = function () {
    var p = P(); if (!p) return { sell: {}, store: {}, junk: {}, sellEn: -1, storeEn: -1, junkEn: -1, sellG: -1, storeG: {}, junkG: {}, quickG: {} };
    var g = p.itemGuard || (p.itemGuard = {});
    if (!g.sell || typeof g.sell !== 'object') g.sell = {};
    if (!g.store || typeof g.store !== 'object') g.store = {};
    if (!g.junk || typeof g.junk !== 'object') g.junk = {};   
    if (g.sellEn == null) g.sellEn = -1; if (g.storeEn == null) g.storeEn = -1; if (g.junkEn == null) g.junkEn = -1;
    if (g.sellG == null) g.sellG = -1;   
    ['storeG', 'junkG', 'quickG'].forEach(function (k) { if (!g[k] || typeof g[k] !== 'object') g[k] = {}; });
    if (!g.arrowInit) { g.arrowInit = 1; g.sell.arrow = true; g.store.arrow = true; }
    if (!g.carveInit) { g.carveInit = 1; g.sell.carve = true; }   
    return g;
  };
  
  var why = function (i, kind) {
    if (!i || !DB.items[i.id]) return '';
    var g = cfg(), set = kind === 'store' ? g.store : kind === 'junk' ? g.junk : g.sell, en = Number(kind === 'store' ? g.storeEn : kind === 'junk' ? g.junkEn : g.sellEn);
    
    var hit = AFFIX.length; for (var k in set) if (set[k] && ORDER[k] < hit && has(i, k)) hit = ORDER[k];
    if (hit < AFFIX.length) return AFFIX[hit][1];
    var gr = kind !== 'store' && kind !== 'junk' && !(Number(g.sellG) >= 0) ? -1 : gradeOf(i);
    if (gr >= 0 && (kind === 'store' ? g.storeG[gr] : kind === 'junk' ? gradeHit(g.junkG, i) : gr >= Number(g.sellG))) return '\u54c1\u968e ' + gradeName(gr);
    var d = DB.items[i.id];
    if (en >= 0 && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') && (kind === 'junk' ? (Number(i.en) || 0) <= en : (Number(i.en) || 0) >= en)) return (kind === 'junk' ? '+' + en + ' \u4ee5\u4e0b' : '+' + en + ' \u4ee5\u4e0a');
    return '';
  };
  var blocked = function (i, kind) { return !!why(i, kind); };
  var count = function (kind) { var g = cfg(), set = kind === 'store' ? g.store : kind === 'junk' ? g.junk : g.sell; return Object.keys(set).filter(function (k) { return set[k]; }).length + (kind === 'store' ? Object.keys(g.storeG).filter(function (k) { return g.storeG[k]; }).length : kind === 'junk' ? Object.keys(g.junkG).filter(function (k) { return g.junkG[k]; }).length : Number(g.sellG) >= 0 ? 1 : 0) + (Number(kind === 'store' ? g.storeEn : kind === 'junk' ? g.junkEn : g.sellEn) >= 0 ? 1 : 0); };
  
  var autoJunk = function (i, clear) { var d = i && DB.items[i.id]; return !!(d && !i.lock && !d.noSell && !d.noJunk && !i._userKeep && (clear || !blocked(i, 'sell')) && why(i, 'junk')); };   

  
  var tmp = [];
  var lockOn = function (kind, list) {
    (list || (P() ? P().inv : [])).forEach(function (i) { if (i && !i.lock && blocked(i, kind)) { i.lock = true; i._igTmp = 1; if (kind === 'sell' && i.junk) { i._igJunk = 1; } tmp.push(i); } });
  };
  var unTmp = function (i) { if (i && i._igTmp) { i.lock = false; delete i._igTmp; } if (i && i._igJunk) delete i._igJunk; };
  
  var lockOff = function () { var a = tmp; tmp = []; a.forEach(unTmp); var p = P(); if (p) p.inv.forEach(unTmp); };
  var guarded = function (kind, fn, listFn) {
    return function () {
      if (tmp.length) return fn.apply(this, arguments);   
      lockOn(kind, listFn ? listFn() : null);
      try { return fn.apply(this, arguments); } finally { lockOff(); }
    };
  };
  
  if (typeof W.saveGame === 'function') {
    var oSave = W.saveGame;
    W.saveGame = function () {
      if (!tmp.length) return oSave.apply(this, arguments);
      var p = P(), a = (p ? p.inv : []).filter(function (i) { return i && i._igTmp; }).concat(tmp);
      a.forEach(function (i) { if (i._igTmp) { i.lock = false; delete i._igTmp; i._igRe = 1; } });
      try { return oSave.apply(this, arguments); } finally { a.forEach(function (i) { if (i._igRe) { delete i._igRe; i.lock = true; i._igTmp = 1; } }); }
    };
  }

  
  var say = function (h) { try { logSys(h); } catch (e) {} };
  if (typeof W.sellItem === 'function') {
    var oSell = W.sellItem;
    W.sellItem = function (uid) {
      var p = P(), it = p && p.inv.find(function (x) { return x.uid === uid; }), w = it && why(it, 'sell');
      if (w) { say('<span class="text-amber-300">\ud83d\udee1 \u7269\u54c1\u4fdd\u8b77\uff1a\u9019\u4ef6\u6709\u300c' + w + '\u300d\uff0c\u8a2d\u5b9a\u6210\u4e0d\u80fd\u8ce3\uff08\u8981\u8ce3\u8acb\u5148\u5230 \ud83d\udee1 \u7269\u54c1\u4fdd\u8b77 \u53d6\u6d88\u52fe\u9078\uff09\u3002</span>'); return; }
      return oSell.apply(this, arguments);
    };
  }
  if (typeof W._qjCanSelect === 'function') {
    var oCan = W._qjCanSelect;
    W._qjCanSelect = function (d, i) { return oCan.apply(this, arguments) && !blocked(i, 'sell'); };
  }
  if (typeof W.toggleJunk === 'function') {
    var oTJ = W.toggleJunk;
    W.toggleJunk = function (uid) {
      var p = P(), it = p && p.inv.find(function (x) { return x.uid === uid; }), w = it && !it.junk && why(it, 'sell');
      if (w) { say('<span class="text-amber-300">\ud83d\udee1 \u7269\u54c1\u4fdd\u8b77\uff1a\u9019\u4ef6\u6709\u300c' + w + '\u300d\uff0c\u8a2d\u5b9a\u6210\u4e0d\u80fd\u8ce3\uff0c\u4e0d\u80fd\u6a19\u6210\u5ee2\u54c1\u3002</span>'); return; }
      return oTJ.apply(this, arguments);
    };
  }
  if (typeof W._autoSellDecision === 'function') {
    var oDec = W._autoSellDecision;
    W._autoSellDecision = function (i, r) {
      var d = i && DB.items[i.id];
      if (!d || i.lock || d.noSell || d.noJunk || i._userKeep || blocked(i, 'sell')) return { sell: false };   
      var rr = r || (typeof getAutoSellRules === 'function' ? getAutoSellRules() : null);
      if (rr && gradeOff(rr, gradeOf(i)) && !(!rr.grades && (rr.overrides || {})[i.id])) return { sell: false };   
      if (rr && rr.overrides && rr.overrides[i.id] !== 'keep' && autoJunk(i, true)) return { sell: true, qty: Number(i.cnt) || 1 };
      if (rr && rr.parts && d && typeof _asEquipType === 'function' && _asEquipType(d)) {
        var ck = ''; try { ck = equipCatKey(i.id, d); } catch (e) {}
        if (ck && rr.parts[ck] === false) return { sell: false };
      }
      return oDec.call(this, i, rr || r, arguments[2]);   
    };
  }
  if (typeof W.autoSellJunk === 'function') W.autoSellJunk = guarded('sell', W.autoSellJunk);
  
  var clearJunk = function () { var p = P(); if (!p) return 0; var n = 0; p.inv.forEach(function (i) { if (i.junk && blocked(i, 'sell')) { i.junk = false; delete i.junkSince; delete i._autoSellQty; i._ruleJunk = false; n++; } }); return n; };

  
  if (typeof W.whDeposit === 'function') {
    var oDep = W.whDeposit;
    W.whDeposit = function (uid) {
      var p = P(), it = p && p.inv.find(function (x) { return x.uid === uid; }), w = it && why(it, 'store');
      if (w === '\u7bad\u77e2\u8207\u7bad\u77e2\u888b') w = '';   
      if (w) { say('<span class="text-amber-300">\ud83d\udee1 \u7269\u54c1\u4fdd\u8b77\uff1a\u9019\u4ef6\u6709\u300c' + w + '\u300d\uff0c\u8a2d\u5b9a\u6210\u4e0d\u80fd\u5b58\u5009\u5eab\u3002</span>'); return; }
      return oDep.apply(this, arguments);
    };
  }
  ['whOneClickDeposit', 'whDepositShown'].forEach(function (fn) { if (typeof W[fn] === 'function') W[fn] = guarded('store', W[fn]); });

  
  var CATS = (typeof EQUIP_CATEGORIES !== 'undefined') ? EQUIP_CATEGORIES.filter(function (c) { return c.key !== 'pet' && c.key !== 'doll'; }) : [];
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  if (typeof W.openAutoSellRules === 'function') {
    var oOpen = W.openAutoSellRules;
    W.openAutoSellRules = function () {
      var r0 = oOpen.apply(this, arguments);
      try {
        var box = document.querySelector('#autosell-rule-modal .as-box'), secs = box && box.querySelectorAll('.as-sec');
        if (box && secs && secs.length >= 2 && !document.getElementById('as-ig-sec')) {
          var r = getAutoSellRules(), parts = r.parts || {};
          var groups = {}; CATS.forEach(function (c) { (groups[c.group] = groups[c.group] || []).push(c); });
          var html = '<div class="as-title">\u90e8\u4f4d\uff08\u6bd4\u7167\u5feb\u901f\u5ee2\u54c1\uff09\u8207\u7269\u54c1\u4fdd\u8b77</div>'
            + '<div class="as-help">\u88dd\u5099\u53ea\u6703\u8ce3\u52fe\u9078\u7684\u90e8\u4f4d\uff08\u4e0a\u9762\u7684\u6b66\u5668\uff0f\u9632\u5177\uff0f\u98fe\u54c1\u9084\u662f\u8981\u5148\u6253\u958b\uff09\u3002</div>'
            + Object.keys(groups).map(function (g) {
              return '<div style="margin:4px 0"><b style="color:#fbbf24">' + esc(g) + '</b>\u3000<button type="button" data-ig-all="' + esc(g) + '" style="font-size:12px">\u5168\u9078</button> <button type="button" data-ig-none="' + esc(g) + '" style="font-size:12px">\u5168\u4e0d\u9078</button><div style="display:flex;flex-wrap:wrap;gap:4px 12px;margin-top:2px">'
                + groups[g].map(function (c) { return '<label style="white-space:nowrap"><input type="checkbox" class="as-ig-part" data-g="' + esc(g) + '" data-cat="' + esc(c.key) + '"' + (parts[c.key] === false ? '' : ' checked') + '> ' + esc(c.name) + '</label>'; }).join('') + '</div></div>';
            }).join('')
            + '<div style="margin:4px 0"><b style="color:#fbbf24">\u54c1\u968e</b>\u3000' + gradeBoxes('class="as-ig-grade" data-g', function (n) { return !gradeOff(r, n); }) + '</div>'
            + '<div class="as-row" style="margin-top:8px"><button type="button" id="as-ig-open">\ud83d\udee1 \u7269\u54c1\u4fdd\u8b77\uff08\u4e0d\u80fd\u8ce3 ' + count('sell') + ' \u9805\uff09</button><span class="as-muted">\u4f9d\u8a5e\u689d\uff0f\u5f37\u5316\u503c\u8a2d\u5b9a\u4e0d\u80fd\u8ce3\u7684\u7269\u54c1\uff0c\u624b\u52d5\u8ca9\u8ce3\u8207\u5feb\u901f\u5ee2\u54c1\u4e5f\u4e00\u8d77\u64cb\u3002</span></div>';
          var sec = document.createElement('div'); sec.className = 'as-sec'; sec.id = 'as-ig-sec'; sec.innerHTML = html;
          secs[1].parentNode.insertBefore(sec, secs[1].nextSibling);
          sec.addEventListener('click', function (ev) {
            var a = ev.target.closest('[data-ig-all],[data-ig-none]');
            if (a) { var g = a.getAttribute('data-ig-all') || a.getAttribute('data-ig-none'), on = a.hasAttribute('data-ig-all'); sec.querySelectorAll('.as-ig-part').forEach(function (x) { if (x.getAttribute('data-g') === g) x.checked = on; }); return; }
            if (ev.target.closest('#as-ig-open')) openGuard();
          });
        }
      } catch (e) { console.warn('[AFK-itemguard] autosell ui', e); }
      return r0;
    };
  }
  if (typeof W._readAutoSellForm === 'function') {
    var oRead = W._readAutoSellForm;
    W._readAutoSellForm = function () {
      var r = oRead.apply(this, arguments);
      try {
        var xs = document.querySelectorAll('#autosell-rule-modal .as-ig-part');
        if (r && xs.length) { var parts = {}; xs.forEach(function (x) { if (!x.checked) parts[x.getAttribute('data-cat')] = false; }); r.parts = parts; }
        var gs = document.querySelectorAll('#autosell-rule-modal .as-ig-grade');
        if (r && gs.length) { var gm = {}; gs.forEach(function (x) { if (!x.checked) gm[x.getAttribute('data-g')] = false; }); r.grades = gm; }
      } catch (e) {}
      return r;
    };
  }

  
  var openGuard = function () {
    var old = document.getElementById('afk-ig-modal'); if (old) { if (old.__close) old.__close(); else old.remove(); }
    var g = cfg();
    var ov = document.createElement('div'); ov.id = 'afk-ig-modal';
    ov.style.cssText = 'position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:10070;background:#020617aa;display:flex;align-items:center;justify-content:center;color:#e2e8f0';
    var enSel = function (kind, v) {
      var s = '<select data-ig-en="' + kind + '" style="background:#0f172a;border:1px solid #475569;border-radius:4px;color:#e2e8f0;padding:2px 4px"><option value="-1"' + (v < 0 ? ' selected' : '') + '>\u4e0d\u9650</option>';
      for (var k = (kind === 'junk' ? 0 : 1); k <= 15; k++) s += '<option value="' + k + '"' + (v === k ? ' selected' : '') + '>+' + k + (kind === 'junk' ? ' \u4ee5\u4e0b' : ' \u4ee5\u4e0a') + '</option>';
      return s + '</select>';
    };
    var rows = AFFIX.map(function (a) {
      return '<tr><td style="padding:3px 8px;color:' + a[2] + '">' + esc(a[1]) + '</td>'
        + '<td style="text-align:center"><input type="checkbox" data-ig="sell" data-k="' + a[0] + '"' + (g.sell[a[0]] ? ' checked' : '') + ' aria-label="' + esc(a[1]) + ' \u4e0d\u80fd\u8ce3"></td>'
        + '<td style="text-align:center"><input type="checkbox" data-ig="store" data-k="' + a[0] + '"' + (g.store[a[0]] ? ' checked' : '') + ' aria-label="' + esc(a[1]) + ' \u4e0d\u80fd\u5b58"></td>'
        + '<td style="text-align:center"><input type="checkbox" data-ig="junk" data-k="' + a[0] + '"' + (g.junk[a[0]] ? ' checked' : '') + ' aria-label="' + esc(a[1]) + ' \u81ea\u52d5\u5ee2\u54c1"></td></tr>';
    }).join('');
    var gradeOn = function (kind, n) { return kind === 'sell' ? Number(g.sellG) >= 0 && n >= Number(g.sellG) : !!g[kind + 'G'][n]; };
    var gradeRows = ''; for (var gi = 0; gi < GRADES; gi++) gradeRows += '<tr><td style="padding:3px 8px;white-space:nowrap;font-weight:bold;color:' + gradeColor(gi) + '">\u54c1\u968e ' + gradeName(gi) + '</td>' + [['sell', '\u4e0d\u80fd\u8ce3'], ['store', '\u4e0d\u80fd\u5b58'], ['junk', '\u81ea\u52d5\u5ee2\u54c1']].map(function (k) { return '<td style="text-align:center"><input type="checkbox" data-ig-grade="' + k[0] + '" data-g="' + gi + '"' + (gradeOn(k[0], gi) ? ' checked' : '') + ' aria-label="\u54c1\u968e ' + gradeName(gi) + ' ' + k[1] + '"></td>'; }).join('') + '</tr>';
    ov.innerHTML = '<div role="dialog" aria-modal="true" aria-label="\u7269\u54c1\u4fdd\u8b77" style="width:min(520px,94vw);max-height:calc((100dvh - var(--orig-bar-h,0px)) * .92);overflow:auto;background:#172033;border:2px solid #b7791f;border-radius:14px;padding:16px;box-shadow:0 18px 60px #000">'
      + '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:20px;color:#fde68a">\ud83d\udee1 \u7269\u54c1\u4fdd\u8b77</b><button type="button" data-ig-close style="background:#334155;border:1px solid #64748b;border-radius:6px;padding:4px 12px;color:#fff">\u95dc\u9589</button></div>'
      + '<div style="color:#94a3b8;font-size:13px;margin:6px 0 8px">\u540c\u6642\u52fe\u5230\u6642\uff0c\u300c\u4e0d\u80fd\u8ce3\u300d\u512a\u5148\u3002</div>'
      + '<table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr style="color:#fbbf24"><th style="text-align:left;padding:3px 8px">\u8a5e\u689d</th><th>\u4e0d\u80fd\u8ce3</th><th>\u4e0d\u80fd\u5b58</th><th>\u81ea\u52d5<br>\u5ee2\u54c1</th></tr></thead><tbody>' + gradeRows + rows
      + '<tr><td style="padding:6px 8px">\u5f37\u5316\u503c\uff08\u6b66\u5668\u3001\u9632\u5177\u3001\u98fe\u54c1\uff09</td><td style="text-align:center">' + enSel('sell', Number(g.sellEn)) + '</td><td style="text-align:center">' + enSel('store', Number(g.storeEn)) + '</td><td style="text-align:center">' + enSel('junk', Number(g.junkEn)) + '</td></tr></tbody></table>'
      + '<div id="afk-ig-sum" style="margin-top:8px;color:#fcd34d;font-size:13px"></div></div>';
    document.body.appendChild(ov);
    var sum = function () {
      var p = P(), s = 0, t = 0, j = 0; if (p) p.inv.forEach(function (i) { if (blocked(i, 'sell')) s++; if (blocked(i, 'store')) t++; if (autoJunk(i)) j++; });
      var el = ov.querySelector('#afk-ig-sum'); if (el) el.textContent = '\u80cc\u5305\u88e1\u76ee\u524d\uff1a\u4e0d\u80fd\u8ce3 ' + s + ' \u4ef6\u3001\u4e0d\u80fd\u5b58 ' + t + ' \u4ef6\u3001\u81ea\u52d5\u5ee2\u54c1 ' + j + ' \u4ef6' + (p && p.autoSellOn === false ? '\uff08\u81ea\u52d5\u8ca9\u8ce3\u76ee\u524d\u662f\u505c\u6b62\u7684\uff0c\u81ea\u52d5\u5ee2\u54c1\u4e0d\u6703\u6a19\uff09' : '') + '\u3002';
    };
    var changed = function () {
      var n = clearJunk(); sum();
      try { if (typeof applyAutoSellRules === 'function') applyAutoSellRules(); } catch (e) {}   
      try { renderTabs(true); } catch (e) {}
      try { var b = document.getElementById('as-ig-open'); if (b) b.textContent = '\ud83d\udee1 \u7269\u54c1\u4fdd\u8b77\uff08\u4e0d\u80fd\u8ce3 ' + count('sell') + ' \u9805\uff09'; } catch (e) {}
      try { if (document.getElementById('interaction-content') && document.querySelector('#afk-whfilter')) W.renderWarehouseNPC(document.getElementById('interaction-content')); } catch (e) {}
      try { saveGame(); } catch (e) {}
      if (n) say('<span class="text-amber-300">\ud83d\udee1 \u7269\u54c1\u4fdd\u8b77\uff1a\u53d6\u6d88\u4e86 ' + n + ' \u4ef6\u53d7\u4fdd\u8b77\u7269\u54c1\u7684\u5ee2\u54c1\u6a19\u8a18\u3002</span>');
    };
    ov.addEventListener('change', function (ev) {
      var x = ev.target, gg = cfg();
      if (x.matches('[data-ig]')) { var kd = x.getAttribute('data-ig'), set = kd === 'store' ? gg.store : kd === 'junk' ? gg.junk : gg.sell; if (x.checked) set[x.getAttribute('data-k')] = true; else delete set[x.getAttribute('data-k')]; changed(); }
      else if (x.matches('[data-ig-grade]')) {
        var gk = x.getAttribute('data-ig-grade'), n = Number(x.getAttribute('data-g'));
        if (gk === 'junk' && x.checked && !relicAsk(n)) { x.checked = false; return; }
        if (gk === 'sell') { gg.sellG = x.checked ? n : n + 1 < GRADES ? n + 1 : -1; ov.querySelectorAll('[data-ig-grade="sell"]').forEach(function (b) { b.checked = gg.sellG >= 0 && Number(b.getAttribute('data-g')) >= gg.sellG; }); }   
        else if (x.checked) gg[gk + 'G'][n] = true; else delete gg[gk + 'G'][n];
        changed();
      }
      else if (x.matches('[data-ig-en]')) { var ke = x.getAttribute('data-ig-en'); gg[ke === 'store' ? 'storeEn' : ke === 'junk' ? 'junkEn' : 'sellEn'] = Number(x.value); changed(); }
    });
    
    var nav = null; try { if (W.AFK_NAV) nav = W.AFK_NAV.push(function () { nav = null; ov.remove(); }); } catch (e) {}
    var close = function () { if (nav && W.AFK_NAV) { var h = nav; nav = null; try { W.AFK_NAV.pop(h); } catch (e) {} } ov.remove(); };
    ov.__close = close;
    ov.addEventListener('click', function (ev) { if (ev.target === ov || ev.target.closest('[data-ig-close]')) close(); });
    sum();
  };
  W.openItemGuard = openGuard;
  
  if (typeof W.loadGame === 'function') { var oLoad = W.loadGame; W.loadGame = function () { var r = oLoad.apply(this, arguments); try { var p = P(); if (p) p.inv.forEach(unTmp); } catch (e) {} return r; }; }

  
  if (typeof W.buildQuickHeader === 'function') {
    var oHdr = W.buildQuickHeader;
    W.buildQuickHeader = function (type) {
      var hdr = oHdr.apply(this, arguments);
      try {
        if (hdr && typeof quickJunk !== 'undefined' && quickJunk[type] && quickJunk[type].active) {
          var b = document.createElement('button'); b.type = 'button';
          b.className = 'btn border-amber-700 bg-slate-800 hover:bg-slate-700 px-2 py-1 text-xs font-bold text-amber-200 rounded mt-1';
          b.textContent = '\ud83d\udee1 \u7269\u54c1\u4fdd\u8b77\uff08\u4e0d\u80fd\u8ce3 ' + count('sell') + ' \u9805\uff09'; b.onclick = openGuard;
          hdr.appendChild(b);
          if (type !== 'item') {
            var gb = document.createElement('div'); gb.className = 'afk-qj-grades'; gb.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px 10px;padding:4px 2px 0;font-size:14px;font-weight:bold';
            gb.innerHTML = gradeBoxes('data-qj-grade', function (n) { return !!cfg().quickG[n]; });
            gb.addEventListener('change', function (ev) {
              var n = Number(ev.target.getAttribute('data-qj-grade')), on = ev.target.checked, q = cfg().quickG;
              if (on && !relicAsk(n)) { ev.target.checked = false; return; }
              if (on) q[n] = true; else delete q[n];
              var one = {}; one[n] = true;
              _qjEligibleItems(type).forEach(function (i) { if (gradeHit(one, i)) { if (on) quickJunk[type].sel[i.uid] = true; else delete quickJunk[type].sel[i.uid]; } });
              renderTabs(true);
            });
            hdr.appendChild(gb);
          }
        }
      } catch (e) {}
      return hdr;
    };
  }

  
  if (typeof W.toggleQuickJunk === 'function') {
    var oTQ = W.toggleQuickJunk;
    W.toggleQuickJunk = function (type) {
      var r = oTQ.apply(this, arguments);
      try { var q = cfg().quickG, st = quickJunk[type], n = 0; if (st.active && type !== 'item' && Object.keys(q).length) { _qjEligibleItems(type).forEach(function (i) { if (!st.sel[i.uid] && gradeHit(q, i)) { st.sel[i.uid] = true; n++; } }); if (n) renderTabs(true); } } catch (e) {}
      return r;
    };
    try { (0, eval)('toggleQuickJunk = window.toggleQuickJunk'); } catch (e) {}
  }

  W.__afkItemGuard = { gradeOf: gradeOf, AFFIX: AFFIX, has: has, why: why, blocked: blocked, autoJunk: autoJunk, cfg: cfg, open: openGuard, clearJunk: clearJunk, lockOn: lockOn, lockOff: lockOff };
})();

}catch(e){try{console.error("[pack] afk-itemguard.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var LIST = ["\u5fcd\u8005", "\u4f8d", "\u5927\u540d", "\u59ec\u6b66\u8005", "\u9670\u967d\u5e2b", "\u683c\u5229\u7279", "\u4f0a\u8a69\u8482", "\u7279\u7f85\u65af", "\u55ac", "\u62c9\u66fc\u65af", "\u5b89\u8fea\u65af", "\u827e\u8fea\u723e", "\u4e9e\u514b\u9a0e\u58eb", "\u58ae\u843d\u7684\u53f8\u796d", "\u6b50\u59c6\u88dd\u7532\u5175", "\u751f\u65e5\u6176\u795d\u5996\u7cbe(\u8fd1\u653b\u578b)", "\u751f\u65e5\u6176\u795d\u5996\u7cbe(\u9060\u653b\u578b)", "\u751f\u65e5\u6176\u795d\u5996\u7cbe(\u9b54\u6cd5\u578b)", "\u95c7\u9ed1\u6b7b\u4ea1\u9a0e\u58eb", "\u96f7\u9706\u6b7b\u4ea1\u9a0e\u58eb", "\u9ec3\u91d1\u6b7b\u4ea1\u9a0e\u58eb", "\u711a\u7130\u6b7b\u4ea1\u9a0e\u58eb", "\u7d72\u8389\u5b89", "\u795e\u8a71\u30fb\u5df4\u5217\u65af", "\u795e\u8a71\u30fb\u827e\u8389\u7d72", "\u795e\u8a71\u30fb\u5438\u8840\u9b3c", "\u795e\u8a71\u30fb\u708e\u9b54", "\u795e\u8a71\u30fb\u9ed1\u6697\u5de1\u5b88", "\u795e\u8a71\u30fb\u9ed1\u6697\u6cd5\u5e2b", "\u795e\u8a71\u30fb\u9ed1\u6697\u9a0e\u58eb", "\u795e\u8a71\u30fb\u9280\u5149\u5de1\u5b88", "\u795e\u8a71\u30fb\u9280\u5149\u6cd5\u5e2b", "\u795e\u8a71\u30fb\u9280\u5149\u9a0e\u58eb", "\u795e\u8a71\u30fb\u9a0e\u58eb\u8303\u5fb7", "\u795e\u8a71\u30fb\u60e1\u9b54", "\u795e\u8a71\u30fb\u9ec3\u91d1\u5de1\u5b88", "\u795e\u8a71\u30fb\u9ec3\u91d1\u6cd5\u5e2b", "\u795e\u8a71\u30fb\u9ec3\u91d1\u9a0e\u58eb", "\u795e\u8a71\u30fb\u767d\u91d1\u5de1\u5b88", "\u795e\u8a71\u30fb\u767d\u91d1\u6cd5\u5e2b", "\u795e\u8a71\u30fb\u767d\u91d1\u9a0e\u58eb", "\u795e\u8a71\u30fb\u6b7b\u4ea1", "\u795e\u8a71\u30fb\u53cd\u738b\u80af\u6069", "\u795e\u8a71\u30fb\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58eb", "\u795e\u8a71\u30fb\u8389\u7d72\u5b89", "\u795e\u8a71\u30fb\u711a\u7130\u6b7b\u4ea1\u9a0e\u58eb", "\u795e\u8a71\u30fb\u9ec3\u91d1\u6b7b\u4ea1\u9a0e\u58eb", "\u795e\u8a71\u30fb\u96f7\u9706\u6b7b\u4ea1\u9a0e\u58eb", "\u795e\u8a71\u30fb\u95c7\u9ed1\u6b7b\u4ea1\u9a0e\u58eb", "\u795e\u8a71\u30fb\u771f\u590f\u7d0d", "\u795e\u8a71\u30fb\u4f0a\u8a69\u8482", "\u795e\u8a71\u30fb\u683c\u5229\u7279", "\u795e\u8a71\u30fb\u7279\u7f85\u65af", "\u795e\u8a71\u30fb\u55ac", "\u795e\u8a71\u30fb\u7d72\u8389\u5b89", "\u5929\u4e0a\u30fb\u66d9\u5149\u8056\u9a0e", "\u5929\u4e0a\u30fb\u6708\u7fbd\u795e\u5f13", "\u5929\u4e0a\u30fb\u71be\u5149\u8056\u8ce2", "\u5929\u4e0a\u30fb\u5929\u7a79\u528d\u8056", "\u5929\u4e0a\u30fb\u96f7\u9706\u5929\u5c07", "\u5929\u4e0a\u30fb\u91d1\u8f1d\u5b88\u8b77", "\u5929\u4e0a\u30fb\u711a\u5929\u6230\u795e", "\u5929\u4e0a\u30fb\u591c\u5e55\u5929\u5203", "\u5929\u4e0a\u30fb\u5929\u5f8b\u88c1\u6c7a", "\u5929\u4e0a\u30fb\u661f\u6d77\u9b54\u5c0e", "\u5929\u4e0a\u30fb\u96f2\u7aef\u528d\u8c6a", "\u5929\u4e0a\u30fb\u5929\u7fbd\u7375\u661f", "\u5929\u4e0a\u30fb\u5929\u5f71\u5fcd\u795e", "\u5929\u4e0a\u30fb\u5929\u547d\u9670\u967d", "\u5929\u4e0a\u30fb\u66e6\u5149\u5c04\u624b", "\u5929\u4e0a\u30fb\u5929\u7c5f\u6cd5\u5e2b", "\u5929\u4e0a\u30fb\u5929\u96f7\u6b66\u58eb", "\u5929\u4e0a\u30fb\u5929\u5a01\u5927\u540d", "\u5929\u4e0a\u30fb\u5929\u5f13\u59ec\u6b66", "\u5929\u4e0a\u30fb\u84bc\u7a79\u62f3\u8056", "\u5929\u4e0a\u30fb\u5929\u72fc\u738b", "\u6642\u7a7a\u30fb\u6c38\u52ab\u9a0e\u58eb", "\u6642\u7a7a\u30fb\u88c2\u661f\u7375\u624b", "\u6642\u7a7a\u30fb\u842c\u8c61\u5148\u77e5", "\u6642\u7a7a\u30fb\u865b\u7a7a\u528d\u5e1d", "\u6642\u7a7a\u30fb\u9006\u6642\u96f7\u9706", "\u6642\u7a7a\u30fb\u7d42\u7109\u5b88\u9580", "\u6642\u7a7a\u30fb\u6642\u7802\u66b4\u541b", "\u6642\u7a7a\u30fb\u8f2a\u8ff4\u528d\u9b3c", "\u6642\u7a7a\u30fb\u6b21\u5143\u88c1\u5224", "\u6642\u7a7a\u30fb\u6df7\u6c8c\u9b54\u5c0a", "\u6642\u7a7a\u30fb\u6642\u7a7a\u528d\u8c6a", "\u6642\u7a7a\u30fb\u661f\u754c\u5f13\u795e", "\u6642\u7a7a\u30fb\u6c38\u591c\u5fcd\u7687", "\u6642\u7a7a\u30fb\u6642\u4e4b\u5deb\u5973", "\u767d\u7f8a\u5ea7\u8056\u8863", "\u91d1\u725b\u5ea7\u8056\u8863", "\u96d9\u5b50\u5ea7\u8056\u8863", "\u5de8\u87f9\u5ea7\u8056\u8863", "\u7345\u5b50\u5ea7\u8056\u8863", "\u8655\u5973\u5ea7\u8056\u8863", "\u5929\u79e4\u5ea7\u8056\u8863", "\u5929\u880d\u5ea7\u8056\u8863", "\u5c04\u624b\u5ea7\u8056\u8863", "\u6469\u7faf\u5ea7\u8056\u8863", "\u6c34\u74f6\u5ea7\u8056\u8863", "\u96d9\u9b5a\u5ea7\u8056\u8863"];
  if (typeof MORPH_BATTLE_ANIM === 'undefined' || typeof MORPH_ANIM_3DIR === 'undefined') return;
  LIST.forEach(function (name) {
    MORPH_BATTLE_ANIM.add(name); MORPH_ANIM_3DIR.add(name);
    if (typeof MORPH_BATTLE_ALIAS !== 'undefined') { MORPH_BATTLE_ALIAS[name] = name; if (/\u5ea7\u8056\u8863$/.test(name)) MORPH_BATTLE_ALIAS['\u8f2a\u8ff4\u30fb' + name] = name; }
  });
  
  var SET = new Set(LIST);
  if (typeof window._actorBattleForm === 'function') {
    var oABF = window._actorBattleForm;
    window._actorBattleForm = function (actor, allyGrp) {
      try {
        var pf = actor && (actor._setPoly || ((actor.buffs && actor.buffs.poly > 0 && actor.poly) ? actor.poly : null));
        if (pf && pf.classMorph && SET.has(pf.n)) { var m = pf.n, folder = m + _animDirSfx((actor._faceD != null) ? actor._faceD : 2, false);
          return { key: 'morph:' + folder, domKey: 'morph:' + m, base: 'assets/morphanim/' + encodeURIComponent(folder) + '/', wpn: null }; }
      } catch (e) {}
      return oABF.apply(this, arguments);
    };
  }
  window.__afkForgedSprites = LIST;
  console.log('[AFK-forged-sprites] \u5df2\u767b\u9304\u81ea\u88fd\u8b8a\u8eab\u5716 ' + LIST.length + ' \u7a2e');
})();

}catch(e){try{console.error("[pack] afk-forged-sprites.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
