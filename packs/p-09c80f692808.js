 
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'runes', name: '\u7b26\u6587\u5e2b\u4f50\u723e\u9813\uff08\u661f\u8755·\u89e3\u8207\u7b26\u6587\u77f3\uff09', group: '\u904a\u6232\u73a9\u6cd5',
    desc: '\u71c3\u67f3\u6751\u7684\u7b26\u6587\u5e2b\u4f50\u723e\u9813\uff1a\u6b66\u5668\u3001\u9632\u5177\u3001\u98fe\u54c1\u3001\u8170\u5e36\u958b\u661f\u8755·\u89e3\u7b26\u6587\u5b54\uff0c\u9472\u5d4c\u6216\u62c6\u4e0b\u7b26\u6587\u77f3\uff0c\u54c0\u77f3\u514c\u63db\u8207\u89e3\u547d\u77f3' });
  if (T && !T.enabled('runes')) return;
  var K = W.__afkNpcKit, SD = W.__afkSherineDream, RD = W.__afkRuneData;
  if (!K || !SD || !RD || !DB || !DB.items) { console.warn('[AFK-runes] \u9700\u8981 afk-npc-kit\u3001afk-sherine-dream\u3001afk-runedata\uff0c\u7565\u904e'); return; }

  var NPC_ID = 'npc_zoldon', NPC_N = '\u4f50\u723e\u9813';
  var NAMES = SD.SOCKET_NAMES, PER = SD.ETCH_PER;
  var GROUPS = Object.keys(SD.DN);   
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = K.esc;
  var uid = function () { return 'RN' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 1e9).toString(36); };
  var sets = function (p, seteff) { return Math.floor(SD.etchReady(p, seteff) / PER); };
  var ARMOR_SLOTS = { armor: 1, shield: 1, helm: 1, cloak: 1, gloves: 1, boots: 1, shin: 1, tshirt: 1 };
  var kindOf = function (d) {
    if (!d || d.gmOnly) return null;
    if (d.type === 'wpn' && !d.isArrow) return 'weapon';
    if (d.slot === 'belt') return 'belt';
    if (d.slot === 'ring' || d.slot === 'ear' || d.slot === 'amulet') return 'acc';
    if (d.type === 'arm' && ARMOR_SLOTS[d.slot]) return 'armor';
    return null;
  };
  var KINDS = {
    weapon: { n: '\u6b66\u5668', max: 3, cats: RD.SLOT_CATS.weapon, names: NAMES },
    armor: { n: '\u9632\u5177', max: 2, cats: RD.SLOT_CATS.armor, names: [NAMES[0], NAMES[1]] },
    acc: { n: '\u98fe\u54c1', max: 1, cats: RD.SLOT_CATS.acc, names: [NAMES[0]] },
    belt: { n: '\u8170\u5e36', max: 3, cats: RD.SLOT_CATS.acc, names: [NAMES[2], NAMES[2], NAMES[2]] }
  };
  var COST = { armor1: 5, armor2: 3, acc: 5, fate: 1, reverie: 'afk_reverie_crystal' };
  
  
  
  
  
  var HOLE = {
    w2: [[RD.CUR[1], 1500], [RD.CUR[2], 1000], [RD.CUR[3], 500], ['afk_reverie_crystal', 100]],
    w3: [[RD.CUR[3], 1000], ['afk_reverie_crystal', 500], [RD.FATE.id, 10]],
    a2: [['afk_reverie_crystal', 500], [RD.FATE.id, 5]]
  };
  var holeOk = function (list) { return list.every(function (q) { return have(q[0]) >= q[1]; }); };
  var holeMiss = function (list) { var m = list.filter(function (q) { return have(q[0]) < q[1]; }).map(function (q) { return (DB.items[q[0]] || {}).n + ' ' + have(q[0]).toLocaleString() + '/' + q[1].toLocaleString(); }); return m.length ? '\u6750\u6599\u4e0d\u5920\uff1a' + m.join('\u3001') + '\u3002' : ''; };
  var holeTake = function (list) { list.forEach(function (q) { take(q[0], q[1]); }); };
  var holeReq = function (list) { return list.map(function (q) { return K.reqTxt(have(q[0]), q[1], (DB.items[q[0]] || {}).n || q[0]); }).join('\u3000'); };
  var holeTxt = function (list) { return list.map(function (q) { return ((DB.items[q[0]] || {}).n || q[0]) + ' ' + q[1].toLocaleString(); }).join('\u3001'); };
  var PARTS = SD.PARTS;
  var have = K.have, take = K.take;
  
  var partOf = function (cat) { return Object.keys(KINDS).filter(function (k) { return k !== 'belt' && KINDS[k].cats.indexOf(cat) >= 0; }).map(function (k) { return KINDS[k].n + (k === 'acc' ? '\u3001\u8170\u5e36' : ''); }).join('\u3001'); };
  var otherRunes = function () {
    var o = Object.keys(RD.byId).map(function (k) { return RD.byId[k]; }).filter(function (r) { return have(r.id) > 0; });
    var pl = P0(), locked = pl ? (pl.inv || []).filter(function (it) { return it && it.lock && RD.byId[it.id]; }) : [];
    var lockTxt = locked.length ? '\u3002\u53e6\u5916\u6709 ' + locked.length + ' \u7d44\u7b26\u6587\u4e0a\u4e86\u9396\uff08' + locked.slice(0, 4).map(function (it) { return nm(it.id); }).join('\u3001') + (locked.length > 4 ? '\u2026' : '') + '\uff09\uff0c\u4e0a\u9396\u7684\u4e0d\u80fd\u9472\uff0c\u8981\u5148\u89e3\u9396' : '';
    if (!o.length) return '\u3002\u80cc\u5305\u88e1\u6c92\u6709\u6c92\u4e0a\u9396\u7684\u7b26\u6587' + lockTxt;
    return '\u3002\u80cc\u5305\u88e1\u7684\u7b26\u6587\uff1a' + o.slice(0, 6).map(function (r) { return nm(r.id) + '×' + have(r.id) + '\uff08' + RD.CAT_N[r.cat] + '\u985e\uff0c\u9472\u5728' + partOf(r.cat) + '\uff09'; }).join('\u3001') + (o.length > 6 ? ' \u7b49 ' + o.length + ' \u7a2e' : '') + lockTxt;
  };
  var P0 = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var nm = function (id) { return (DB.items[id] || {}).n || id; };
  var EQ_N = { wpn: '\u4e3b\u624b', offwpn: '\u526f\u624b', shield: '\u76fe\u724c', armor: '\u76d4\u7532', helm: '\u982d\u76d4', cloak: '\u6597\u7bf7', tshirt: 'T\u6064', gloves: '\u624b\u5957', boots: '\u9577\u9774', shin: '\u811b\u7532', amulet: '\u9805\u934a', belt: '\u8170\u5e36', ring1: '\u6212\u63071', ring2: '\u6212\u63072', ring3: '\u6212\u63073', ring4: '\u6212\u63074', ear1: '\u8033\u74b01', ear2: '\u8033\u74b02' };

  
  var dreamPart = function (p, id) { return (p.inv || []).filter(function (it) { return it && it.id === id && SD.isDream(it) && !it.lock; }).reduce(function (n, it) { return n + (Number(it.cnt) || 1); }, 0); };
  var dreamAnySets = function (p) { return Math.min.apply(Math, PARTS.map(function (id) { return dreamPart(p, id); })); };
  var dreamAnyTake = function (p, per) {
    PARTS.forEach(function (id) {
      var need = per;
      var stacks = p.inv.filter(function (it) { return it && it.id === id && SD.isDream(it) && !it.lock; }).sort(function (a, b) { return (Number(b.cnt) || 1) - (Number(a.cnt) || 1); });
      stacks.forEach(function (it) { if (need <= 0) return; var q = Math.min(need, Number(it.cnt) || 1); it.cnt = (Number(it.cnt) || 1) - q; need -= q; if (it.cnt <= 0) p.inv.splice(p.inv.indexOf(it), 1); });
    });
  };

  
  var ui = { filter: 'all', sel: '', q: '', more: 0, g1: '', g2: '', slot: 0, rune: '', rm: 0, err: '', msg: '' }, PAGE = 60;
  var candidates = function () {
    var p = P(), out = []; if (!p) return out;
    Object.keys(p.eq || {}).forEach(function (k) { var it = p.eq[k], d = it && DB.items[it.id], kd = kindOf(d); if (kd && !it.lock) out.push({ ref: 'eq:' + k, it: kd === 'weapon' ? SD.migrate(it) : it, kind: kd, where: '\u88dd\u5099\u4e2d\u30fb' + (EQ_N[k] || k) }); });
    (p.inv || []).forEach(function (it) { var d = it && DB.items[it.id], kd = kindOf(d); if (kd && !it.lock) out.push({ ref: 'inv:' + it.uid, it: kd === 'weapon' ? SD.migrate(it) : it, kind: kd, where: '\u80cc\u5305' + ((Number(it.cnt) || 1) > 1 ? ' ×' + it.cnt : '') }); });
    var rank = function (c) { return (c.ref === 'eq:wpn' ? 100 : 0) + (c.ref.indexOf('eq:') === 0 ? 10 : 0) + (c.it.sockets || []).length; };
    return out.map(function (c, i) { c._i = i; return c; }).sort(function (a, b) { return (rank(b) - rank(a)) || (a._i - b._i); });
  };
  var plain = function (it) { try { return getItemFullName(it).replace(/<[^>]+>/g, ''); } catch (e) { return nm(it.id); } };
  var find = function (ref) { var c = candidates(); for (var i = 0; i < c.length; i++) if (c[i].ref === ref) return c[i]; return null; };
  var selOf = function () { return find(ui.sel); };
  var lastRef = '';
  var resolve = function (ref) {
    var p = P(); if (!p || !ref) return null;
    if (ref.indexOf('eq:') === 0) { lastRef = ref; return p.eq[ref.slice(3)] || null; }
    var u = ref.slice(4), it = p.inv.find(function (x) { return x && x.uid === u; });
    if (!it) return null;
    if ((Number(it.cnt) || 1) > 1) { it.cnt = (Number(it.cnt) || 1) - 1; var one = JSON.parse(JSON.stringify(it)); one.uid = uid(); one.cnt = 1; p.inv.push(one); it = one; }
    lastRef = 'inv:' + it.uid;
    return it;
  };
  var full = function (it) { try { return getItemFullName(it); } catch (e) { return esc(nm(it.id)); } };
  var done = function (msg) {
    try { if (W.__afkRuneFx) W.__afkRuneFx.bump(); } catch (e) {}
    try { logSys(msg); } catch (e) {}
    try { if (typeof recomputeStats === 'function') recomputeStats(); else calcStats(); } catch (e) {}
    try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    try { saveGame(); } catch (e) {} try { updateUI(); } catch (e) {}
  };
  var socks = function (it) { if (!Array.isArray(it.sockets)) it.sockets = []; return it.sockets; };

  
  
  
  
  var starPlan = function (loc, target, track) {
    var mm = /^sock:(.+):(\d+)$/.exec(String(loc || '')), rid = null;
    if (mm) { var c = find(mm[1]); if (!c) return { err: '\u627e\u4e0d\u5230\u9019\u4ef6\u88dd\u5099\u3002' }; rid = (c.it.sockets || [])[Number(mm[2])]; if (!rid) return { err: '\u9019\u500b\u5b54\u6c92\u6709\u7b26\u6587\u3002' }; }
    else if (String(loc || '').indexOf('inv:') === 0) rid = String(loc).slice(4);
    var r = rid && RD.byId[rid]; if (!r) return { err: '\u8acb\u9078\u4e00\u9846\u7b26\u6587\u3002' };
    var base = r.base ? RD.byId[r.base] : r;
    if (!RD.starOk(base)) return { err: RD.WIP_STAR[base.key] ? nm(base.id) + '\u76ee\u524d\u9084\u4e0d\u80fd\u5347\u661f\uff0c\u4e4b\u5f8c\u958b\u653e\u3002' : nm(base.id) + '\u4e0d\u80fd\u5347\u661f\u3002' };
    if (!(target >= 1 && target <= 3)) return { err: '\u8acb\u9078\u8981\u5347\u5230\u5e7e\u661f\u3002' };
    var cur = mm ? (Number(r.star) || 0) : 0;
    if (mm && cur > 0) track = r.dim ? 'd' : 'n';   
    var nrm = track !== 'd', sid = function (n) { return RD.starId(base.id, n, nrm); }, COST = nrm ? RD.STAR_COST_N : RD.STAR_COST;
    if (mm && target <= cur) return { err: '\u5df2\u7d93\u662f' + (RD.STARS[cur] || '') + '\u4e86\u3002' };
    var avail = [0, 1, 2, 3].map(function (n) { return have(sid(n)); });
    var use = {}, mats = {}, short = 0, steps = 0;
    var add = function (o, k, n) { o[k] = (o[k] || 0) + n; };
    var costOf = function (n) { var c = COST[n]; if (c) Object.keys(c).forEach(function (k) { add(mats, k, c[k]); }); };
    var craft, obtain = function (n) {   
      if (avail[n] > 0) { avail[n]--; add(use, sid(n), 1); return; }
      if (n === 0) { short++; return; }
      craft(n);
    };
    craft = function (n) { steps++; if (nrm && n === 3) { obtain(2); obtain(2); } else { obtain(n - 1); costOf(n); } };
    if (mm) { for (var k = cur + 1; k <= target; k++) { steps++; if (nrm && k === 3) obtain(2); else costOf(k); } }
    else craft(target);
    Object.keys(mats).forEach(function (k) { add(use, k, mats[k]); });
    var miss = [];
    if (short) miss.push(nm(base.id) + ' \u9084\u5dee ' + short + ' \u9846');
    Object.keys(use).forEach(function (k) { var h = have(k); if (h < use[k]) miss.push(nm(k) + ' ' + h + '/' + use[k]); });
    return { ok: !miss.length, miss: miss, use: use, short: short, steps: steps, base: base, cur: cur, target: target, from: rid, track: nrm ? 'n' : 'd', to: sid(target) };
  };

  
  
  var DIM_ID = 'afk_rune_dim';
  if (typeof DB !== 'undefined' && DB.items && !DB.items[DIM_ID]) DB.items[DIM_ID] = { n: '\u6b21\u5143\u7b26\u6587\u77f3\u26051', type: 'misc', req: 'all', gachaWeight: 0, p: 0, c: 'text-fuchsia-300', weight: 0,
    img: 'assets/icons/rift-supply/afk_rune_dim.webp',
    d: '\u6495\u958b\u6642\u7a7a\u7684\u7b26\u6587\u539f\u77f3\u3002\u4ea4\u7d66\u71c3\u67f3\u6751\u7684\u7b26\u6587\u5e2b\u4f50\u723e\u9813\uff1a\u958b\u555f\u9019\u500b\u89d2\u8272\u7684\u300c\u7b26\u6587\u6b21\u5143\u6a21\u5f0f\u300d\uff08\u7b26\u6587\u4e4b\u8a9e\u8ddf\u8457\u661f\u6578\u8b8a\u5f37\uff0c\u53d6\u7d44\u6210\u5b83\u7684\u7b26\u6587\u88e1\u6700\u4f4e\u7684\u661f\uff0c\u6bcf\u661f +10%\uff1b\u6bcf\u500b\u89d2\u8272\u7528\u4e00\u9846\uff09\uff1b\u7b26\u6587\u5347 \u26051 \u6bcf\u6b21\u7528 2 \u9846\u3002' };
  
  [['afk_rune_dim2', '\u6b21\u5143\u7b26\u6587\u77f3\u26052', '\u7b26\u6587\u5347 \u26052 \u6bcf\u6b21\u7528 5 \u9846\u3002'], ['afk_rune_dim3', '\u6b21\u5143\u7b26\u6587\u77f3\u26053', '\u7b26\u6587\u5347 \u26053 \u6bcf\u6b21\u7528 8 \u9846\u3002']].forEach(function (x) {
    if (typeof DB !== 'undefined' && DB.items && !DB.items[x[0]]) DB.items[x[0]] = { n: x[1], type: 'misc', req: 'all', gachaWeight: 0, p: 0, c: 'text-fuchsia-200', weight: 0,
      img: 'assets/icons/rift-supply/afk_rune_dim.webp', d: '\u88ab\u6642\u5149\u78e8\u4eae\u7684\u6b21\u5143\u7b26\u6587\u77f3\u3002\u4ea4\u7d66\u71c3\u67f3\u6751\u7684\u7b26\u6587\u5e2b\u4f50\u723e\u9813\uff0c' + x[2] + '\uff08\u6642\u5149\u526f\u672c\u6389\u843d\uff09' };
  });
  var dimOpen = function () {
    var p = P(); if (!p) return '\u627e\u4e0d\u5230\u89d2\u8272\u3002';
    if (p.afkRuneDim) return '\u9019\u500b\u89d2\u8272\u5df2\u7d93\u958b\u555f\u7b26\u6587\u6b21\u5143\u6a21\u5f0f\u4e86\u3002';
    if (have(DIM_ID) < 1) return '\u9700\u8981 1 \u9846\u6b21\u5143\u7b26\u6587\u77f3\u3002';
    if (!take(DIM_ID, 1)) return '\u6b21\u5143\u7b26\u6587\u77f3\u6263\u4e0d\u6389\uff0c\u6c92\u6709\u958b\u555f\u3002';
    p.afkRuneDim = { at: Date.now() };
    try { if (W.__afkRuneFx && W.__afkRuneFx.bump) W.__afkRuneFx.bump(); } catch (e) {}
    try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {}
    try { logSys('<span class="font-bold" style="color:#f0abfc;">\ud83c\udf00 \u4f50\u723e\u9813\u628a\u6b21\u5143\u7b26\u6587\u77f3\u6309\u9032\u4f60\u7684\u7b26\u6587\u88e1\u2014\u2014\u7b26\u6587\u4e4b\u8a9e\u958b\u59cb\u8ddf\u8457\u661f\u8fb0\u7684\u6578\u91cf\u767c\u5149\u3002\uff08\u7b26\u6587\u6b21\u5143\u6a21\u5f0f\u5df2\u958b\u555f\uff09</span>'); } catch (e) {}
    try { saveGame(); } catch (e) {}
    return null;
  };
  
  var DIM_UP = { 1: { afk_fate_unlock: 20 }, 2: { afk_fate_unlock: 30, afk_void_stone: 10 }, 3: { afk_rd_eclipse: 5 } }, DIM_PCT = [10, 13, 16, 20];
  var dimLv = function (p) { var d = p && p.afkRuneDim; return d ? Math.max(0, Math.min(3, Number(d.lv) || 0)) : 0; };
  var dimUp = function () {
    var p = P(); if (!p) return '\u627e\u4e0d\u5230\u89d2\u8272\u3002';
    if (!p.afkRuneDim) return '\u8981\u5148\u958b\u555f\u7b26\u6587\u6b21\u5143\u6a21\u5f0f\u3002';
    var lv = dimLv(p); if (lv >= 3) return '\u6b21\u5143\u7b26\u6587\u4e4b\u8a9e\u5df2\u7d93\u662f \u26053 \u4e86\u3002';
    var need = DIM_UP[lv + 1], miss = Object.keys(need).filter(function (k) { return have(k) < need[k]; });
    if (miss.length) return '\u6750\u6599\u4e0d\u8db3\uff1a' + miss.map(function (k) { return nm(k) + ' ' + have(k) + '/' + need[k]; }).join('\u3001');
    Object.keys(need).forEach(function (k) { take(k, need[k]); });
    p.afkRuneDim.lv = lv + 1;
    try { if (W.__afkRuneFx && W.__afkRuneFx.bump) W.__afkRuneFx.bump(); } catch (e) {}
    try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {}
    try { logSys('<span class="font-bold" style="color:#f0abfc;">\ud83c\udf00 \u4f50\u723e\u9813\u628a\u6b21\u5143\u7684\u523b\u75d5\u518d\u947f\u6df1\u4e00\u5c64\u2014\u2014\u6b21\u5143\u7b26\u6587\u4e4b\u8a9e ' + RD.STARS[lv + 1] + '\uff08\u7b26\u6587\u4e4b\u8a9e\u6bcf\u661f +' + DIM_PCT[lv + 1] + '%\uff09\u3002</span>'); } catch (e) {}
    try { saveGame(); } catch (e) {}
    return null;
  };
  var ACT = {
    open1: function (ref) {
      var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
      var c = find(ref); if (!c || c.kind !== 'weapon') return '\u5148\u9078\u4e00\u628a\u6b66\u5668\u3002';
      if (c.it.etch) return '\u7b2c\u4e00\u5b54\u5df2\u7d93\u958b\u4e86\u3002';
      if (dreamAnySets(p) < PER) return '\u9700\u8981\u5922\u57df\u6dec\u934a\u904e\u7684\u5e2d\u7433\u907a\u9ab8 8 \u5957\uff08\u722a\u3001\u773c\u3001\u8840\u3001\u8089\u3001\u5fc3\u3001\u9aa8\u3001\u7259\u3001\u9c57\u5404 ' + PER + ' \u4ef6\uff0c\u4e0d\u9650\u5957\u88dd\u7d44\uff0c\u672a\u4e0a\u9396\uff09\u3002';
      var it = resolve(ref); if (!it) return '\u627e\u4e0d\u5230\u9019\u628a\u6b66\u5668\u3002';
      SD.migrate(it); dreamAnyTake(p, PER);
      it.etch = '\u589c\u8755'; it._starV = 1;
      if (socks(it).length < 1) it.sockets.push(null);
      done('<span class="c-sherine-dream font-bold">' + NPC_N + '\u628a 8 \u5957\u5922\u57df\u907a\u9ab8\u78be\u6210\u661f\u5c51\uff0c\u947f\u958b\u4e86\u6b66\u5668\u7684\u7b2c\u4e00\u500b\u7b26\u6587\u5b54\u300c' + NAMES[0] + '\u300d</span>\u2192 ' + full(it) + '\u3002');
      return null;
    },
    open2: function (ref) {
      var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
      var c = find(ref); if (!c || c.kind !== 'weapon') return '\u5148\u9078\u4e00\u628a\u6b66\u5668\u3002';
      if (!c.it.etch) return '\u8981\u5148\u958b\u7b2c\u4e00\u5b54\u300c' + NAMES[0] + '\u300d\u3002';
      if (c.it.etchD) return '\u7b2c\u4e8c\u5b54\u5df2\u7d93\u958b\u4e86\u3002';
      var m = holeMiss(HOLE.w2); if (m) return m;
      var it = resolve(ref); if (!it) return '\u627e\u4e0d\u5230\u9019\u628a\u6b66\u5668\u3002';
      SD.migrate(it); holeTake(HOLE.w2);
      it.etchD = '\u523b\u89e3\u5922'; it._starV = 1;
      while (socks(it).length < 2) it.sockets.push(null);
      done('<span class="c-sherine-dream font-bold">\u54c0\u77f3\u5728' + NPC_N + '\u624b\u88e1\u767c\u51fa\u7d05\u5149\uff0c\u947f\u958b\u4e86\u7b2c\u4e8c\u500b\u7b26\u6587\u5b54\u300c' + NAMES[1] + '\u300d</span>\u2192 ' + full(it) + '\u3002');
      return null;
    },
    
    open: function (ref) {
      var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
      var c = find(ref); if (!c) return '\u5148\u9078\u4e00\u4ef6\u88dd\u5099\u3002';
      var n = (c.it.sockets || []).length, kd = c.kind, K2 = KINDS[kd];
      if (n >= K2.max) return '\u5b54\u5df2\u7d93\u5168\u90e8\u6253\u958b\u4e86\u3002';
      var pay = null, label = '';
      if (kd === 'weapon') {
        if (n < 2) return '\u6b66\u5668\u8981\u5148\u958b\u7b2c\u4e00\u3001\u4e8c\u5b54\u3002';
        var m3 = holeMiss(HOLE.w3); if (m3) return m3;
        pay = function () { holeTake(HOLE.w3); }; label = '\u7b2c\u4e09\u5b54\u300c' + NAMES[2] + '\u300d';
      } else if (kd === 'armor') {
        if (n === 0) { if (dreamAnySets(p) < COST.armor1) return '\u9700\u8981\u5922\u57df\u907a\u9ab8 ' + COST.armor1 + ' \u5957\uff08\u516b\u500b\u90e8\u4f4d\u5404 ' + COST.armor1 + ' \u4ef6\uff0c\u4e0d\u9650\u5957\u88dd\u7d44\uff0c\u672a\u4e0a\u9396\uff09\u3002'; pay = function () { dreamAnyTake(p, COST.armor1); }; label = '\u7b2c\u4e00\u5b54\u300c' + NAMES[0] + '\u300d'; }
        else { var m2 = holeMiss(HOLE.a2); if (m2) return m2; pay = function () { holeTake(HOLE.a2); }; label = '\u7b2c\u4e8c\u5b54\u300c' + NAMES[1] + '\u300d'; }
      } else if (kd === 'acc') {
        if (have(RD.CUR[3]) < COST.acc) return '\u9700\u8981\u54c0\u77f3\u7d50\u6676 ' + COST.acc + '\u3002';
        pay = function () { take(RD.CUR[3], COST.acc); }; label = '\u7b26\u6587\u5b54\u300c' + NAMES[0] + '\u300d';
      } else if (kd === 'belt') {
        if (have(RD.FATE.id) < COST.fate) return '\u9700\u8981\u89e3\u547d\u77f3 1\u3002';
        pay = function () { take(RD.FATE.id, COST.fate); }; label = '\u7b2c ' + (n + 1) + ' \u5b54\u300c' + NAMES[2] + '\u300d';
      }
      var it = resolve(ref); if (!it) return '\u627e\u4e0d\u5230\u9019\u4ef6\u88dd\u5099\u3002';
      pay(); socks(it).push(null);
      done('<span class="text-violet-300 font-bold">' + NPC_N + '\u66ff ' + full(it) + ' \u947f\u958b\u4e86' + label + '\u3002</span>');
      return null;
    },
    inlay: function (ref, idx, runeId) {
      var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
      var c = find(ref); if (!c) return '\u5148\u9078\u4e00\u4ef6\u88dd\u5099\u3002';
      var r = RD.byId[runeId]; if (!r) return '\u8acb\u9078\u4e00\u9846\u7b26\u6587\u3002';
      var s = c.it.sockets || [];
      if (!(idx >= 0 && idx < s.length)) return '\u9019\u500b\u5b54\u9084\u6c92\u6253\u958b\u3002';
      if (s[idx]) return '\u9019\u500b\u5b54\u5df2\u7d93\u6709\u7b26\u6587\u4e86\uff0c\u8981\u5148\u62c6\u4e0b\u4f86\u3002';
      if (KINDS[c.kind].cats.indexOf(r.cat) < 0) return KINDS[c.kind].n + '\u53ea\u80fd\u9472' + KINDS[c.kind].cats.map(function (k) { return RD.CAT_N[k]; }).join('\u3001') + '\u985e\u7684\u7b26\u6587\u3002';
      if (s.some(function (x) { var q = x && RD.byId[x]; return q && q.nk === r.nk; })) return '\u540c\u4e00\u4ef6\u88dd\u5099\u4e0d\u80fd\u9472\u5169\u9846\u540c\u540d\u7b26\u6587\u3002';   
      if (r.unique) { var eqd = Object.keys(p.eq || {}).some(function (k) { var e = p.eq[k]; return e && e !== c.it && Array.isArray(e.sockets) && e.sockets.indexOf(runeId) >= 0; }); if (eqd) return nm(runeId) + '\u5168\u8eab\u53ea\u80fd\u88dd\u4e00\u9846\uff08\u8eab\u4e0a\u5df2\u7d93\u6709\u4e86\uff09\u3002'; }
      if (have(runeId) < 1) return '\u80cc\u5305\u88e1\u6c92\u6709' + nm(runeId) + '\uff08\u4e0a\u9396\u7684\u4e0d\u7b97\uff09\u3002';
      var cur = RD.CUR[r.stage], cost = RD.INLAY[r.stage];
      if (have(cur) < cost) return '\u9700\u8981' + nm(cur) + ' ' + cost + '\u3002';
      var it = resolve(ref); if (!it) return '\u627e\u4e0d\u5230\u9019\u4ef6\u88dd\u5099\u3002';
      take(runeId, 1); take(cur, cost);
      socks(it)[idx] = runeId;
      done('<span class="' + RD.STAGE_C[r.stage] + ' font-bold">' + NPC_N + '\u628a' + nm(runeId) + '\u5d4c\u9032\u4e86 ' + full(it) + ' \u7684\u7b2c ' + (idx + 1) + ' \u5b54\u3002</span>');
      return null;
    },
    remove: function (ref, idx) {
      var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
      var c = find(ref); if (!c) return '\u5148\u9078\u4e00\u4ef6\u88dd\u5099\u3002';
      var s = c.it.sockets || [], rid = s[idx];
      if (!rid) return '\u9019\u500b\u5b54\u6c92\u6709\u7b26\u6587\u3002';
      if (have(RD.REMOVE[0]) < RD.REMOVE[1]) return '\u9700\u8981' + nm(RD.REMOVE[0]) + ' ' + RD.REMOVE[1] + '\u3002';
      var it = resolve(ref); if (!it) return '\u627e\u4e0d\u5230\u9019\u4ef6\u88dd\u5099\u3002';
      take(RD.REMOVE[0], RD.REMOVE[1]);
      it.sockets[idx] = null;
      gainItem(rid, 1, true, true);
      done('<span class="text-slate-200">' + NPC_N + '\u5c0f\u5fc3\u5730\u628a' + nm(rid) + '\u5f9e ' + full(it) + ' \u64ac\u4e86\u4e0b\u4f86\uff0c\u5b8c\u597d\u7121\u7f3a\u3002</span>');
      return null;
    },
    exchange: function (from, all) {
      var to = Object.prototype.hasOwnProperty.call(RD.EXCHANGE || {}, from) ? RD.EXCHANGE[from] : null; if (!to) return '\u4e0d\u80fd\u514c\u63db\u9019\u500b\u3002';   
      var n = Math.floor(have(from) / RD.EX_RATE); if (!all) n = Math.min(1, n);
      if (n < 1) return '\u9700\u8981' + nm(from) + ' ' + RD.EX_RATE + ' \u500b\u3002';
      take(from, n * RD.EX_RATE); gainItem(to, n, true, true);
      done('<span class="text-sky-200">' + NPC_N + '\u628a ' + (n * RD.EX_RATE).toLocaleString() + ' \u500b' + nm(from) + '\u51dd\u6210\u4e86 ' + n + ' \u500b' + nm(to) + '\u3002</span>');
      return null;
    },
    legend: function (id) {
      var need = Object.prototype.hasOwnProperty.call(RD.LEGEND || {}, id) ? RD.LEGEND[id] : null; if (!need) return '\u4e0d\u80fd\u514c\u63db\u9019\u500b\u3002';   
      var miss = Object.keys(need).filter(function (k) { return have(k) < need[k]; });
      if (miss.length) return '\u6750\u6599\u4e0d\u8db3\uff1a' + miss.map(function (k) { return nm(k) + ' ' + have(k) + '/' + need[k]; }).join('\u3001');
      Object.keys(need).forEach(function (k) { take(k, need[k]); });
      gainItem(id, 1, true, true);
      done('<span class="text-amber-300 font-bold">' + NPC_N + '\u628a\u89e3\u547d\u77f3\u8207\u54c0\u77f3\u7d50\u6676\u7194\u9032\u540c\u4e00\u584a\u77f3\u982d\u2014\u2014' + nm(id) + '\u4eae\u4e86\u8d77\u4f86\u3002</span>');
      return null;
    },
    
    combine: function (stage) {
      var CB = RD.COMBINE; stage = Number(stage);
      if (!CB || CB.from.indexOf(stage) < 0) return '\u9019\u500b\u968e\u6bb5\u4e0d\u80fd\u5408\u6210\u3002';
      var pool = RD.list.filter(function (r) { return r.stage === stage && !r.unique; });
      var cnt = pool.map(function (r) { return { id: r.id, n: have(r.id) }; }).filter(function (x) { return x.n > 0; });
      var tot = cnt.reduce(function (a, x) { return a + x.n; }, 0);
      if (tot < CB.n) return '\u9700\u8981' + RD.STAGE_N[stage] + '\u7684\u7b26\u6587 ' + CB.n + ' \u9846\uff08\u80cc\u5305\u88e1\u672a\u4e0a\u9396\u7684\u6709 ' + tot + ' \u9846\uff09\u3002';
      if (have(CB.cost[0]) < CB.cost[1]) return '\u9700\u8981' + nm(CB.cost[0]) + ' ' + CB.cost[1] + '\u3002';
      var used = [];
      for (var i = 0; i < CB.n; i++) { cnt.sort(function (a, b) { return b.n - a.n; }); cnt[0].n--; used.push(cnt[0].id); }
      used.forEach(function (id) { take(id, 1); }); take(CB.cost[0], CB.cost[1]);
      var up = RD.list.filter(function (r) { return r.stage === stage + 1 && !r.unique; }), got = up[Math.floor(Math.random() * up.length)];
      gainItem(got.id, 1, true, true);
      done('<span class="' + RD.STAGE_C[got.stage] + ' font-bold">' + NPC_N + '\u628a ' + used.map(nm).join('\u3001') + ' \u7194\u5728\u4e00\u8d77\u2014\u2014' + nm(got.id) + '\u4eae\u4e86\u8d77\u4f86\u3002</span>');
      return got.id;
    },
    
    star: function (loc) {
      var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
      var m = /^sock:(.+):(\d+)$/.exec(String(loc || '')), rid = null, idx = -1;
      if (m) { var c = find(m[1]); if (!c) return '\u627e\u4e0d\u5230\u9019\u4ef6\u88dd\u5099\u3002'; idx = Number(m[2]); rid = (c.it.sockets || [])[idx]; if (!rid) return '\u9019\u500b\u5b54\u6c92\u6709\u7b26\u6587\u3002'; }
      else if (String(loc || '').indexOf('inv:') === 0) { rid = String(loc).slice(4); if (have(rid) < 1) return '\u80cc\u5305\u88e1\u6c92\u6709' + nm(rid) + '\uff08\u4e0a\u9396\u7684\u4e0d\u7b97\uff09\u3002'; }
      var r = rid && RD.byId[rid]; if (!r) return '\u8acb\u9078\u4e00\u9846\u7b26\u6587\u3002';
      var base = r.base ? RD.byId[r.base] : r, cur = Number(r.star) || 0;
      if (!RD.starOk(base)) return RD.WIP_STAR[base.key] ? nm(base.id) + '\u76ee\u524d\u9084\u4e0d\u80fd\u5347\u661f\uff0c\u4e4b\u5f8c\u958b\u653e\u3002' : nm(base.id) + '\u4e0d\u80fd\u5347\u661f\u3002';
      if (cur >= 3) return '\u5df2\u7d93\u662f \u26053 \u4e86\u3002';
      var nrm1 = cur > 0 ? !r.dim : true;   
      if (nrm1 && cur + 1 === 3) return '\u4e00\u822c \u26053 \u8981\u5169\u9846\u540c\u540d \u26052\uff0c\u8acb\u7528\u4e0b\u9762\u7684\u300c\u5347\u5230 \u26053\u300d\u3002';
      var next = RD.starId(base.id, cur + 1, nrm1);
      { var cost = (nrm1 ? RD.STAR_COST_N : RD.STAR_COST)[cur + 1], miss = Object.keys(cost).filter(function (k) { return have(k) < cost[k]; });
        if (miss.length) return '\u6750\u6599\u4e0d\u8db3\uff1a' + miss.map(function (k) { return nm(k) + ' ' + have(k) + '/' + cost[k]; }).join('\u3001');
        Object.keys(cost).forEach(function (k) { take(k, cost[k]); }); }
      if (m) { var it = resolve(m[1]); if (!it) return '\u627e\u4e0d\u5230\u9019\u4ef6\u88dd\u5099\u3002'; socks(it)[idx] = next; }
      else { take(rid, 1); gainItem(next, 1, true, true); }
      done('<span class="' + RD.STAGE_C[r.stage] + ' font-bold">' + NPC_N + '\u5728' + nm(rid) + '\u4e0a\u523b\u4e0b\u65b0\u7684\u661f\u7d0b\u2014\u2014' + nm(next) + '\u3002</span>' + (m ? '\uff08\u9472\u8457\u76f4\u63a5\u5347\u661f\uff09' : ''));
      return null;
    },
    
    starTo: function (loc, target, track) {
      var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
      var pl = starPlan(loc, Number(target), track);
      if (pl.err) return pl.err;
      if (!pl.ok) return '\u6750\u6599\u4e0d\u8db3\uff1a' + pl.miss.join('\u3001');
      var DC = W.__afkDiaCost, fee = DC ? DC.COST.rune * pl.steps : 0, fm = DC && fee ? DC.check(fee) : null;
      if (fm) return '\u4f50\u723e\u9813\u6bcf\u6b21\u6536' + DC.txt(DC.COST.rune) + '\uff08\u9019\u6b21 ' + pl.steps + ' \u6b21\uff09\uff1a' + fm + '\u3002';
      var m = /^sock:(.+):(\d+)$/.exec(String(loc)), it = null;
      if (m) { it = resolve(m[1]); if (!it) return '\u627e\u4e0d\u5230\u9019\u4ef6\u88dd\u5099\u3002'; }
      Object.keys(pl.use).forEach(function (id) { if (pl.use[id] > 0) take(id, pl.use[id]); });
      var to = pl.to;
      if (m) socks(it)[Number(m[2])] = to; else gainItem(to, 1, true, true);
      if (DC && fee) DC.pay(fee);
      done('<span class="' + RD.STAGE_C[pl.base.stage] + ' font-bold">' + NPC_N + '\u5728' + nm(pl.from) + '\u4e0a\u523b\u4e0b\u65b0\u7684\u661f\u7d0b\u2014\u2014' + nm(to) + '\u3002</span>' + (m ? '\uff08\u9472\u8457\u76f4\u63a5\u5347\u661f\uff09' : ''));
      return null;
    },
    fate: function () {
      var need = RD.FATE.need, miss = Object.keys(need).filter(function (id) { return have(id) < need[id]; });
      if (miss.length) return '\u6750\u6599\u4e0d\u8db3\uff1a' + miss.map(function (id) { return nm(id) + ' ' + have(id) + '/' + need[id]; }).join('\u3001');
      Object.keys(need).forEach(function (id) { take(id, need[id]); });
      gainItem(RD.FATE.id, 1, true, true);
      done('<span class="text-yellow-300 font-bold">\u4e09\u7a2e\u9b54\u77f3\u5728' + NPC_N + '\u7684\u523b\u5200\u4e0b\u5408\u800c\u70ba\u4e00\u2014\u2014\u89e3\u547d\u77f3\u3002</span>');
      return null;
    }
  };

  
  var sockText = function (it) {
    var d = DB.items[it.id], kd = kindOf(d); if (!kd || !Array.isArray(it.sockets) || !it.sockets.length) return '';
    var names = KINDS[kd].names;
    return it.sockets.map(function (rid, i) { var r = rid && RD.byId[rid]; return '<span class="' + (r ? RD.STAGE_C[r.stage] : 'text-slate-400') + '">' + names[i] + '\uff1a' + (r ? esc(nm(rid)) : '\uff08\u7a7a\uff09') + '</span>'; }).join('\u3001');
  };
  if (typeof W.itemSig === 'function') { var oSig = W.itemSig; W.itemSig = function (it) { var s0 = oSig.apply(this, arguments); return (it && Array.isArray(it.sockets) && it.sockets.length) ? s0 + '|RS' + it.sockets.map(function (x) { return x || '-'; }).join(',') : s0; }; }
  if (typeof W.buildItemDescHTML === 'function') {
    var oDesc = W.buildItemDescHTML;
    W.buildItemDescHTML = function (it) {
      var h = oDesc.apply(this, arguments);
      try {
        var t = it && sockText(it);
        if (t) {
          var rs = it.sockets.filter(Boolean).map(function (rid) { var r = RD.byId[rid]; return r ? '<span class="' + RD.STAGE_C[r.stage] + '">' + esc(nm(rid)) + '</span>\uff1a' + esc(r.d) : ''; }).filter(Boolean);
          var ws = W.__afkRuneFx && W.__afkRuneFx.wordsOf ? W.__afkRuneFx.wordsOf(it) : [];
          var lw = [], pp = typeof player !== 'undefined' ? player : null;   
          if (pp && pp.eq && W.__afkRuneFx && W.__afkRuneFx.lineWords) {
            var slot = Object.keys(pp.eq).filter(function (k) { var e = pp.eq[k]; return e && (e === it || (it.uid != null && e.uid === it.uid)); })[0];
            if (slot) lw = W.__afkRuneFx.lineWords(pp).filter(function (x) { return x.slots.indexOf(slot) >= 0; });
          }
          h = '<span class="text-violet-300 font-bold">\u25c7 \u7b26\u6587\u5b54\uff1a</span>' + t + '<br>' + (rs.length ? '<span class="text-slate-300 text-sm">' + rs.join('<br>') + '</span><br>' : '')
            + (ws.length ? '<span class="text-amber-300 text-sm">' + ws.map(function (w) { return '\u7b26\u6587\u4e4b\u8a9e\u300c' + esc(w.n) + '\u300d\uff1a' + esc(w.d); }).join('<br>') + '</span><br>' : '')
            + (lw.length ? '<span class="text-amber-300 text-sm">' + lw.map(function (x) { return '\u8de8\u4ef6\u7b26\u6587\u4e4b\u8a9e\u300c' + esc(x.w.n) + '\u300d\uff08' + esc(x.names.join('\u2192')) + '\uff09\uff1a' + esc(x.w.d); }).join('<br>') + '</span><br>' : '') + h;
        }
      } catch (e) {}
      return h;
    };
  }
  (W.__afkAxLines = W.__afkAxLines || []).push(function (it) { var t = it && sockText(it); return t ? '<span class="text-violet-300">\u7b26\u6587\u5b54\uff1a</span>' + t : null; });

  
  var sockChips = function (c) {
    var it = c.it, n = (it.sockets || []).length, K2 = KINDS[c.kind];
    return '<div class="ax-socks">' + K2.names.map(function (name, i) {
      if (i >= n) return '<span class="ax-sock' + (c.kind === 'weapon' && i === 2 ? ' lock' : '') + '">\u25c7 ' + name + '\uff08\u672a\u958b\uff09</span>';
      var rid = it.sockets[i], extra = '';   
      return '<span class="ax-sock ' + (rid ? 'filled' : 'open') + '">' + (rid ? '\u25c6 ' : '\u25cb ') + name + extra + (rid ? '\uff1a' + esc(nm(rid)) : '\uff08\u7a7a\uff09') + '</span>';
    }).join('') + '</div>';
  };
  var groupSelect = function (id, dream, cur) {
    var p = P();
    var opts = GROUPS.map(function (g) { var n = sets(p, dream ? g + '\u5922' : g); return { g: g, n: n, t: (dream ? SD.DN[g] + '\uff08\u5922\u57df\u30fb' + g + '\uff09' : g) + '\u3000\u53ef\u505a ' + n + ' \u6b21' }; }).sort(function (a, b) { return b.n - a.n; });
    if (!cur || !opts.some(function (o) { return o.g === cur; })) cur = opts[0] && opts[0].n > 0 ? opts[0].g : (opts[0] || {}).g;
    return { cur: cur, html: '<select id="' + id + '" aria-label="\u9078\u64c7\u5957\u88dd">' + opts.map(function (o) { return '<option value="' + o.g + '"' + (o.g === cur ? ' selected' : '') + '>' + esc(o.t) + '</option>'; }).join('') + '</select>' };
  };
  var remIco = function () { return K.icoTag(K.iconUrl(DB.items.rem_heart || DB.items.rem_claw), '', false); };
  var FILTERS = { all: '\u5168\u90e8', weapon: '\u6b66\u5668', armor: '\u9632\u5177', acc: '\u98fe\u54c1', belt: '\u8170\u5e36' };
  var render = function (box) {
    var p = P(); if (!box || !p) return;
    var x = selOf(); if (!x) ui.sel = '';
    var DCr = W.__afkDiaCost, feeLine = DCr ? '<p class="ax-lore" style="color:' + (DCr.check(DCr.COST.rune) ? '#fca5a5' : '#fde68a') + '">\u6bcf\u9805\u670d\u52d9\u6536' + DCr.txt(DCr.COST.rune) + '\uff08\u54c0\u77f3\u514c\u63db\u4e0d\u6536\uff09' + (DCr.check(DCr.COST.rune) ? '\uff1a' + DCr.check(DCr.COST.rune) : '') + '\u3002</p>' : '';
    var h = feeLine + '<p class="ax-lore">\u300c\u661f\u8fb0\u589c\u843d\u6642\u6703\u5728\u5927\u5730\u523b\u4e0b\u50b7\u75d5\uff0c\u5e2d\u7433\u7684\u907a\u9ab8\u4e5f\u4e00\u6a23\u3002\u628a\u5b83\u5011\u4ea4\u7d66\u6211\uff0c\u6211\u66ff\u4f60\u7684\u88dd\u5099\u947f\u51fa\u80fd\u5bb9\u7d0d\u661f\u8755\u7684\u5b54\uff0c\u518d\u628a\u7b26\u6587\u5d4c\u9032\u53bb\u3002\u300d\u2014\u2014\u7b26\u6587\u5e2b ' + NPC_N + '</p>'
      + K.matBar([RD.CUR[1], RD.CUR[2], RD.CUR[3], RD.REMOVE[0], RD.FATE.id, COST.reverie])
      + (p.afkRuneDim ? (function () { var lv = dimLv(p), nx = DIM_UP[lv + 1];
          return '<div class="ax-note" style="color:#f0abfc">\ud83c\udf00 \u7b26\u6587\u6b21\u5143\u6a21\u5f0f\uff1a\u5df2\u958b\u555f' + (lv ? '\uff08\u6b21\u5143\u7b26\u6587\u4e4b\u8a9e ' + RD.STARS[lv] + '\uff09' : '') + '\u3002\u7b26\u6587\u4e4b\u8a9e\u8ddf\u8457\u661f\u6578\u8b8a\u5f37\uff08\u53d6\u7d44\u6210\u5b83\u7684\u7b26\u6587\u88e1\u6700\u4f4e\u7684\u661f\uff0c\u6bcf\u661f +' + DIM_PCT[lv] + '%\uff09\u3002'
            + (nx ? '<br>\u5347\u5230 ' + RD.STARS[lv + 1] + '\uff08\u6bcf\u661f +' + DIM_PCT[lv + 1] + '%\uff09\uff1a' + Object.keys(nx).map(function (k) { return K.reqTxt(have(k), nx[k], nm(k)); }).join('\u3000')
              + ' <button type="button" class="btn" data-zo="dimup" style="margin-left:6px"' + (Object.keys(nx).every(function (k) { return have(k) >= nx[k]; }) ? '' : ' disabled') + '>\u5347\u7d1a</button>' : '') + '</div>'; })()
        : (have(DIM_ID) > 0 ? '<div class="ax-note" style="color:#f0abfc">\ud83c\udf00 \u4f60\u5e36\u8457\u6b21\u5143\u7b26\u6587\u77f3\u3002<button type="button" class="btn" data-zo="dim" style="margin-left:6px">\u4ea4\u7d66\u4f50\u723e\u9813\uff0c\u958b\u555f\u7b26\u6587\u6b21\u5143\u6a21\u5f0f</button></div>' : ''))
      + '<div class="ax-h">\u2460 \u9078\u64c7\u88dd\u5099</div>'
      + '<div class="ax-filter">' + Object.keys(FILTERS).map(function (k) { return '<button type="button" data-zof="' + k + '"' + (ui.filter === k ? ' class="on"' : '') + '>' + FILTERS[k] + '</button>'; }).join('')
      + '<input id="afk-zo-q" type="search" placeholder="\u641c\u5c0b\u88dd\u5099\u540d\u7a31" aria-label="\u641c\u5c0b\u88dd\u5099\u540d\u7a31" value="' + esc(ui.q) + '" style="flex:1 1 140px;min-width:120px;background:#0f172a;color:#fff;border:1px solid #475569;border-radius:6px;padding:4px 8px;font-size:13px"></div>';
    var q = String(ui.q || '').trim(), all = candidates().filter(function (c) { return (ui.filter === 'all' || c.kind === ui.filter) && (!q || plain(c.it).indexOf(q) >= 0); });
    var lim = PAGE * (1 + ui.more), list = all.slice(0, lim);
    h += '<div class="ax-list">' + (list.length ? list.map(function (c) {
      var n = (c.it.sockets || []).length, f = (c.it.sockets || []).filter(Boolean).length;
      return '<div class="ax-eq' + (c.ref === ui.sel ? ' on' : '') + '" data-zosel="' + esc(c.ref) + '">' + K.invIco(c.it, c.ref.indexOf('eq:') === 0 ? 'eq' : 'inv')
        + '<div style="min-width:0"><div>' + K.fullName(c.it) + '</div><div class="ax-where">' + esc(c.where) + '\u30fb' + KINDS[c.kind].n + (n ? '\u3000\u30fb\u7b26\u6587\u5b54 ' + n + '\uff0f' + KINDS[c.kind].max + (f ? '\uff08\u5df2\u9472 ' + f + '\uff09' : '') : '') + '</div></div></div>';
    }).join('') + (all.length > lim ? '<div class="ax-eq ax-where" data-zomore="1" style="justify-content:center;color:#fde68a">\u9084\u6709 ' + (all.length - lim).toLocaleString() + ' \u4ef6\uff0c\u9ede\u9019\u88e1\u591a\u986f\u793a ' + PAGE + ' \u4ef6\uff0c\u6216\u7528\u641c\u5c0b\u7e2e\u5c0f\u7bc4\u570d</div>' : '') : '<div class="ax-eq ax-where">\u6c92\u6709\u53ef\u4ee5\u958b\u5b54\u7684\u88dd\u5099\uff08\u4e0a\u9396\u7684\u4e0d\u6703\u5217\u51fa\uff09\u3002</div>') + '</div>';
    if (x) {
      var ws = W.__afkRuneFx && W.__afkRuneFx.wordsOf ? W.__afkRuneFx.wordsOf(x.it) : [];
      h += '<div class="ax-h">\u5df2\u9078\u64c7</div><div class="ax-sel">' + K.invIco(x.it, x.ref.indexOf('eq:') === 0 ? 'eq' : 'inv') + '<div style="min-width:0"><div>' + K.fullName(x.it) + '</div><div class="ax-where">' + esc(x.where) + '\u30fb' + KINDS[x.kind].n + '\uff08\u53ef\u9472\uff1a' + KINDS[x.kind].cats.map(function (k) { return RD.CAT_N[k]; }).join('\u3001') + '\uff09</div>'
        + sockChips(x) + (ws.length ? '<div class="ax-note" style="color:#fcd34d">\u7b26\u6587\u4e4b\u8a9e\uff1a' + ws.map(function (w) { return '\u300c' + esc(w.n) + '\u300d' + esc(w.d); }).join('\uff1b') + '</div>' : '')
        + (x.kind === 'weapon' && x.ref !== 'eq:wpn' ? '<div class="ax-note">\u6b66\u5668\u8981\u88dd\u5728\u4e3b\u624b\uff0c\u7b26\u6587\u624d\u6703\u751f\u6548\u3002</div>' : '') + '</div></div>';
    }
    h += '<div class="ax-err">' + esc(ui.err) + '</div><div class="ax-msg">' + ui.msg + '</div>';
    h += '<div class="ax-h">\u2461 \u958b\u5b54\u8207\u9472\u5d4c</div>';
    var noSel = '\u5148\u5728\u4e0a\u9762\u9078\u4e00\u4ef6\u88dd\u5099', it = x && x.it, n = it ? (it.sockets || []).length : 0;
    if (!x || x.kind === 'weapon') {
      var dsW = dreamAnySets(p);
      h += K.rowHtml({ key: 'open1', ico: remIco(), name: '\u6b66\u5668\u7b2c\u4e00\u5b54\u300c' + NAMES[0] + '\u300d', color: '#fb7185',
        desc: '\u6d88\u8017\u5922\u57df\u6dec\u934a\u904e\u7684\u5e2d\u7433\u907a\u9ab8 8 \u5957\uff08\u722a\u3001\u773c\u3001\u8840\u3001\u8089\u3001\u5fc3\u3001\u9aa8\u3001\u7259\u3001\u9c57\u5404 ' + PER + ' \u4ef6\uff0c\u4e0d\u9650\u5957\u88dd\u7d44\uff0c\u53ef\u4ee5\u6df7\u8457\u7528\uff09\uff0c\u947f\u958b\u7b2c\u4e00\u500b\u7b26\u6587\u5b54\u3002',
        req: K.reqTxt(dsW, PER, '\u4ef6\uff08\u6bcf\u500b\u90e8\u4f4d\uff09'), why: !x ? noSel : (it.etch ? '\u5df2\u7d93\u958b\u4e86' : ''),
        btns: [['open1', '\u958b\u5b54', dsW >= PER && !(it && it.etch)]] }, 'data-zo');
      h += K.rowHtml({ key: 'open2', ico: K.itemIco(RD.CUR[1]), name: '\u6b66\u5668\u7b2c\u4e8c\u5b54\u300c' + NAMES[1] + '\u300d', color: '#c4b5fd',
        desc: '\u8981\u5148\u958b\u7b2c\u4e00\u5b54\u3002' + holeTxt(HOLE.w2) + '\uff0c\u947f\u958b\u7b2c\u4e8c\u500b\u7b26\u6587\u5b54\u3002',
        req: holeReq(HOLE.w2), why: !x ? noSel : !it.etch ? '\u8981\u5148\u958b\u7b2c\u4e00\u5b54\u300c' + NAMES[0] + '\u300d' : (it.etchD ? '\u5df2\u7d93\u958b\u4e86' : ''), off: !!(x && !it.etch),
        btns: [['open2', '\u958b\u5b54', holeOk(HOLE.w2) && !(it && it.etchD)]] }, 'data-zo');
      h += K.rowHtml({ key: 'open3', ico: K.itemIco(RD.FATE.id), name: '\u6b66\u5668\u7b2c\u4e09\u5b54\u300c' + NAMES[2] + '\u300d', color: '#facc15',
        desc: '\u8981\u5148\u958b\u7b2c\u4e00\u3001\u4e8c\u5b54\u3002' + holeTxt(HOLE.w3) + '\uff0c\u947f\u958b\u6700\u5f8c\u4e00\u500b\u5b54\u3002',
        req: holeReq(HOLE.w3), why: !x ? noSel : n < 2 ? '\u8981\u5148\u958b\u7b2c\u4e00\u3001\u4e8c\u5b54' : n >= 3 ? '\u5df2\u7d93\u6253\u958b\u4e86' : '', off: !!(x && n < 2), btns: [['open', '\u958b\u5b54', holeOk(HOLE.w3)]] }, 'data-zo');
    } else if (x.kind === 'armor') {
      var ds = dreamAnySets(p);
      h += K.rowHtml({ key: 'armor', ico: n === 0 ? remIco() : K.itemIco(COST.reverie), name: n === 0 ? '\u9632\u5177\u7b2c\u4e00\u5b54\u300c' + NAMES[0] + '\u300d' : '\u9632\u5177\u7b2c\u4e8c\u5b54\u300c' + NAMES[1] + '\u300d', color: '#c4b5fd',
        desc: '\u7b2c\u4e00\u5b54\uff1a\u5922\u57df\u907a\u9ab8 ' + COST.armor1 + ' \u5957\uff08\u516b\u500b\u90e8\u4f4d\u5404 ' + COST.armor1 + ' \u4ef6\uff0c\u4e0d\u9650\u5957\u88dd\u7d44\uff09\uff1b\u7b2c\u4e8c\u5b54\uff1a' + holeTxt(HOLE.a2) + '\u3002\u9632\u5177\u7684\u5b54\u53ea\u7528\u4f86\u9472\u6e1b\u50b7\u3001\u85e5\u6c34\u3001\u5bf5\u7269\u985e\u7b26\u6587\u3002',
        req: n === 0 ? K.reqTxt(ds, COST.armor1, '\u5957\u5922\u57df\u907a\u9ab8') : holeReq(HOLE.a2), why: n >= 2 ? '\u5169\u500b\u5b54\u90fd\u6253\u958b\u4e86' : '',
        btns: [['open', '\u958b\u5b54', n === 0 ? ds >= COST.armor1 : holeOk(HOLE.a2)]] }, 'data-zo');
    } else if (x.kind === 'acc') {
      h += K.rowHtml({ key: 'acc', ico: K.itemIco(RD.CUR[3]), name: '\u98fe\u54c1\u7b26\u6587\u5b54\u300c' + NAMES[0] + '\u300d', color: '#fda4af', desc: '\u6212\u6307\u3001\u9805\u934a\u3001\u8033\u74b0\u5404 1 \u5b54\uff0c\u54c0\u77f3\u7d50\u6676 ' + COST.acc + ' \u500b\u3002\u53ea\u80fd\u9472\u88dc\u52a9\u985e\u7b26\u6587\u3002',
        req: K.reqTxt(have(RD.CUR[3]), COST.acc, '\u54c0\u77f3\u7d50\u6676'), why: n >= 1 ? '\u5df2\u7d93\u6253\u958b\u4e86' : '', btns: [['open', '\u958b\u5b54', have(RD.CUR[3]) >= COST.acc]] }, 'data-zo');
    } else if (x.kind === 'belt') {
      h += K.rowHtml({ key: 'belt', ico: K.itemIco(RD.FATE.id), name: '\u8170\u5e36\u7b2c ' + Math.min(3, n + 1) + ' \u5b54\u300c' + NAMES[2] + '\u300d', color: '#facc15', desc: '\u8170\u5e36 3 \u5b54\uff0c\u6bcf\u5b54\u89e3\u547d\u77f3 1 \u9846\uff08\u4e09\u5b54\u90fd\u662f\u7634\u9ab8·\u7834\u7b49\u7d1a\uff09\u3002\u53ea\u80fd\u9472\u88dc\u52a9\u985e\u7b26\u6587\u3002',
        req: K.reqTxt(have(RD.FATE.id), 1, '\u89e3\u547d\u77f3'), why: n >= 3 ? '\u4e09\u500b\u5b54\u90fd\u6253\u958b\u4e86' : '', btns: [['open', '\u958b\u5b54', have(RD.FATE.id) >= 1]] }, 'data-zo');
    }
    
    var empties = it ? (it.sockets || []).map(function (r, i) { return r ? -1 : i; }).filter(function (i) { return i >= 0; }) : [];
    if (empties.indexOf(ui.slot) < 0) ui.slot = empties.length ? empties[0] : 0;
    var cats = x ? KINDS[x.kind].cats : [];
    var owned = Object.keys(RD.byId).map(function (k) { return RD.byId[k]; }).filter(function (r) { return (!x || cats.indexOf(r.cat) >= 0) && have(r.id) > 0; });   
    if (!owned.some(function (r) { return r.id === ui.rune; })) ui.rune = owned.length ? owned[0].id : '';
    var rr = RD.byId[ui.rune], cur = rr ? RD.CUR[rr.stage] : RD.CUR[1], cost = rr ? RD.INLAY[rr.stage] : 0;
    var pick = '<select id="afk-zo-slot" aria-label="\u9472\u5728\u7b2c\u5e7e\u5b54">' + (empties.length ? empties.map(function (i) { return '<option value="' + i + '"' + (i === ui.slot ? ' selected' : '') + '>\u7b2c ' + (i + 1) + ' \u5b54</option>'; }).join('') : '<option value="">\u6c92\u6709\u7a7a\u5b54</option>') + '</select>'
      + '<select id="afk-zo-rune" aria-label="\u9078\u64c7\u7b26\u6587">' + (owned.length ? owned.map(function (r) { return '<option value="' + r.id + '"' + (r.id === ui.rune ? ' selected' : '') + '>' + esc(nm(r.id)) + '\uff08' + RD.STAGE_N[r.stage] + '\u30fb' + RD.CAT_N[r.cat] + '\uff09×' + have(r.id) + '</option>'; }).join('') : '<option value="">\u6c92\u6709\u53ef\u9472\u7684\u7b26\u6587</option>') + '</select>';
    h += K.rowHtml({ key: 'inlay', ico: rr ? K.itemIco(rr.id) : K.icoTag('', '', false), name: '\u9472\u5d4c\u7b26\u6587', color: '#a78bfa',
      desc: (rr ? '<b>' + esc(nm(rr.id)) + '</b>\uff1a' + esc(rr.d) + '<br>' : '') + '\u8cbb\u7528\uff1a\u968e\u6bb5\u4e00 \u54c0\u77f3\u6c34\u6676 5\u3001\u968e\u6bb5\u4e8c \u54c0\u77f3\u7cbe\u83ef 10\u3001\u968e\u6bb5\u4e09 \u54c0\u77f3\u7d50\u6676 20\u3001\u50b3\u8aaa \u54c0\u77f3\u7d50\u6676 40\u3002\u540c\u4e00\u4ef6\u88dd\u5099\u4e0d\u80fd\u9472\u5169\u9846\u540c\u540d\u7b26\u6587\uff1b\u540c\u540d\u7b26\u6587\u5168\u8eab\u6700\u591a\u7b97 2 \u9846\uff08\u50b3\u8aaa\u7b26\u6587\u5168\u8eab\u53ea\u80fd 1 \u9846\uff09\u3002',
      req: rr ? K.reqTxt(have(cur), cost, nm(cur)) : '', why: !x ? noSel : !(it.sockets || []).length ? '\u9019\u4ef6\u9084\u6c92\u6709\u958b\u5b54' : !empties.length ? '\u6c92\u6709\u7a7a\u5b54\uff08\u8981\u5148\u62c6\u4e0b\u7b26\u6587\uff09' : !owned.length ? '\u80cc\u5305\u88e1\u6c92\u6709\u80fd\u9472\u5728' + KINDS[x.kind].n + '\u7684\u7b26\u6587\uff08' + KINDS[x.kind].n + '\u53ea\u80fd\u9472' + KINDS[x.kind].cats.map(function (k) { return RD.CAT_N[k]; }).join('\u3001') + '\u985e\uff09' + otherRunes() : '',
      pick: pick, btns: [['inlay', '\u9472\u5d4c', !!rr && have(cur) >= cost]] }, 'data-zo');
    
    var filled = it ? (it.sockets || []).map(function (r, i) { return r ? i : -1; }).filter(function (i) { return i >= 0; }) : [];
    if (filled.indexOf(ui.rm) < 0) ui.rm = filled.length ? filled[0] : 0;
    h += K.rowHtml({ key: 'remove', ico: K.itemIco(RD.REMOVE[0]), name: '\u62c6\u4e0b\u7b26\u6587', color: '#5eead4', desc: '\u54c0\u77f3 ' + RD.REMOVE[1] + ' \u500b\uff0c\u628a\u7b26\u6587\u5b8c\u6574\u62c6\u4e0b\u4f86\u653e\u56de\u80cc\u5305\u3002',
      req: K.reqTxt(have(RD.REMOVE[0]), RD.REMOVE[1], nm(RD.REMOVE[0])), why: !x ? noSel : !filled.length ? '\u9019\u4ef6\u6c92\u6709\u9472\u7b26\u6587' : '',
      pick: '<select id="afk-zo-rm" aria-label="\u62c6\u4e0b\u7b2c\u5e7e\u5b54">' + (filled.length ? filled.map(function (i) { return '<option value="' + i + '"' + (i === ui.rm ? ' selected' : '') + '>\u7b2c ' + (i + 1) + ' \u5b54\uff1a' + esc(nm(it.sockets[i])) + '</option>'; }).join('') : '<option value="">\u2014</option>') + '</select>',
      btns: [['remove', '\u62c6\u4e0b', have(RD.REMOVE[0]) >= RD.REMOVE[1]]] }, 'data-zo');
    
    h += '<div class="ax-h">\u2462 \u514c\u63db</div>';
    Object.keys(RD.EXCHANGE).forEach(function (from) {
      var to = RD.EXCHANGE[from], hv = have(from);
      h += K.rowHtml({ key: 'ex-' + from, ico: K.itemIco(to), name: nm(to), color: '#bae6fd', desc: nm(from) + ' ' + RD.EX_RATE + ' \u500b\u63db 1 \u500b\u3002' + (DB.items[from] ? '\uff08' + esc(String(DB.items[from].d).replace(/\u3002.*$/, '')) + '\uff09' : ''),
        req: K.reqTxt(hv, RD.EX_RATE, nm(from)), btns: [['ex1:' + from, '\u63db 1 \u500b', hv >= RD.EX_RATE], ['exAll:' + from, '\u5168\u90e8\u63db', hv >= RD.EX_RATE]] }, 'data-zo');
    });
    var need = RD.FATE.need, okF = Object.keys(need).every(function (id) { return have(id) >= need[id]; });
    h += K.rowHtml({ key: 'fate', ico: K.itemIco(RD.FATE.id), name: '\u89e3\u547d\u77f3', color: '#facc15', desc: '\u7634\u6c23\u9b54\u77f3\u3001\u9ab8\u9aa8\u9b54\u77f3\u3001\u7834\u7a7a\u77f3\u5408\u6210\u3002\u89e3\u547d\u77f3\u6253\u958b\u7634\u9ab8·\u7834\u7b49\u7d1a\u7684\u5b54\uff08\u6b66\u5668\u7b2c\u4e09\u5b54\u3001\u8170\u5e36\u4e09\u5b54\uff09\u3002',
      req: Object.keys(need).map(function (id) { return K.reqTxt(have(id), need[id], nm(id)); }).join('\u3000'), btns: [['fate', '\u5408\u6210', okF]] }, 'data-zo');
    if (RD.COMBINE) RD.COMBINE.from.forEach(function (st) {
      var CB = RD.COMBINE, tot = RD.list.filter(function (r) { return r.stage === st && !r.unique; }).reduce(function (a, r) { return a + have(r.id); }, 0);
      h += K.rowHtml({ key: 'cb-' + st, ico: K.itemIco(RD.BOX[st + 1] || RD.BOX[st]), name: '\u5408\u6210\uff1a' + RD.STAGE_N[st] + ' \u2192 ' + RD.STAGE_N[st + 1], color: '#c4b5fd',
        desc: RD.STAGE_N[st] + '\u7684\u7b26\u6587\u4efb\u610f ' + CB.n + ' \u9846\uff0b' + nm(CB.cost[0]) + ' ' + CB.cost[1] + ' \u2192 \u96a8\u6a5f\u4e00\u9846' + RD.STAGE_N[st + 1] + '\u7684\u7b26\u6587\u3002\u5148\u7528\u6389\u6578\u91cf\u6700\u591a\u7684\uff08\u91cd\u8907\u7684\uff09\uff0c\u76e1\u91cf\u7559\u4e0b\u53ea\u6709\u4e00\u9846\u7684\u3002',
        req: K.reqTxt(tot, CB.n, RD.STAGE_N[st] + '\u7b26\u6587') + '\u3000' + K.reqTxt(have(CB.cost[0]), CB.cost[1], nm(CB.cost[0])), btns: [['cb:' + st, '\u5408\u6210', tot >= CB.n && have(CB.cost[0]) >= CB.cost[1]]] }, 'data-zo');
    });
    Object.keys(RD.LEGEND || {}).forEach(function (id) {
      var nd = RD.LEGEND[id], ok = Object.keys(nd).every(function (k) { return have(k) >= nd[k]; }), r = RD.byId[id];
      h += K.rowHtml({ key: 'lg-' + id, ico: K.itemIco(id), name: nm(id), color: '#fcd34d', desc: '\u50b3\u8aaa\u7b26\u6587\uff1a' + esc(r ? r.d : ''),
        req: Object.keys(nd).map(function (k) { return K.reqTxt(have(k), nd[k], nm(k)); }).join('\u3000'), btns: [['lg:' + id, '\u514c\u63db', ok]] }, 'data-zo');
    });
    
    h += '<div class="ax-h">\u2463 \u7b26\u6587\u5347\u661f</div>';
    var stars = [], seenB = {};
    (p.inv || []).forEach(function (q) {
      var r = q && !q.lock && RD.byId[q.id]; if (!r) return; var bs = r.base ? RD.byId[r.base] : r;
      if (!RD.starOk(bs) || seenB[bs.id]) return; seenB[bs.id] = 1;
      var cnt = function (n, nrm) { return have(RD.starId(bs.id, n, nrm)); };
      var parts = []; if (cnt(0)) parts.push('\u7121\u661f ×' + cnt(0)); [1, 2, 3].forEach(function (n) { if (cnt(n, true)) parts.push(RD.STARS[n] + ' ×' + cnt(n, true)); if (cnt(n)) parts.push('\u6b21\u5143' + RD.STARS[n] + ' ×' + cnt(n)); });
      stars.push({ loc: 'inv:' + bs.id, key: 'i:' + bs.id, r: bs, bs: bs, inv: true, where: '\u80cc\u5305\uff1a' + parts.join('\u3001') });
    });
    candidates().forEach(function (c) { (c.it.sockets || []).forEach(function (rid, i) { var r = rid && RD.byId[rid]; if (!r) return; var bs = r.base ? RD.byId[r.base] : r; if (!RD.starOk(bs) || (r.star || 0) >= 3) return; stars.push({ loc: 'sock:' + c.ref + ':' + i, key: 's:' + c.ref + ':' + i, r: r, bs: bs, lo: Number(r.star) || 0, sock: true, where: c.where + '\u30fb' + plain(c.it) + ' \u7b2c ' + (i + 1) + ' \u5b54' }); }); });
    if (!stars.length) h += '<div class="ax-note">\u80cc\u5305\u548c\u88dd\u5099\u4e0a\u6c92\u6709\u53ef\u4ee5\u5347\u661f\u7684\u7b26\u6587\u3002</div>';
    ui.stT = ui.stT || {};
    stars.slice(0, 40).forEach(function (x) {
      ui.stK = ui.stK || {};
      var trk = x.sock && (Number(x.r.star) || 0) > 0 ? (x.r.dim ? 'd' : 'n') : (ui.stK[x.key] === 'd' ? 'd' : 'n');
      if (x.inv) { x.lo = 3; for (var n0 = 0; n0 <= 2; n0++) if (have(RD.starId(x.bs.id, n0, trk === 'n')) > 0) { x.lo = n0; break; } if (x.lo === 3 && have(RD.starId(x.bs.id, 3, trk === 'n')) > 0) x.lo = 3; }
      if (x.lo >= 3) return;
      var t = Number(ui.stT[x.key]) || 0; if (!(t > x.lo && t <= 3)) t = x.lo + 1;
      var pl = starPlan(x.loc, t, trk), req;
      if (pl.err) req = '<span class="no" style="font-size:12px">' + esc(pl.err) + '</span>';
      else req = (pl.short ? K.reqTxt(have(x.bs.id), (pl.use[x.bs.id] || 0) + pl.short, nm(x.bs.id)) + '\u3000' : '')
        + Object.keys(pl.use).filter(function (k) { return !(pl.short && k === x.bs.id); }).map(function (k) { return K.reqTxt(have(k), pl.use[k], nm(k)); }).join('\u3000');
      var canTrk = !(x.sock && (Number(x.r.star) || 0) > 0);
      var tk = '<span class="afk-zo-stk" style="display:inline-flex;gap:4px;margin-right:8px">' + [['n', '\u4e00\u822c'], ['d', '\u6b21\u5143']].map(function (q2) { var on = q2[0] === trk; return canTrk || on ? '<button type="button" data-zok="' + esc(x.key) + '|' + q2[0] + '" aria-pressed="' + (on ? 'true' : 'false') + '" style="padding:6px 10px;border-radius:6px;font-weight:700;font-size:13px;' + (on ? 'background:#7e22ce;color:#fff;border:1px solid #f0abfc' : 'background:#0f172a;color:#f0abfc;border:1px solid #6b21a8') + '"' + (canTrk ? '' : ' disabled') + '>' + q2[1] + '</button>' : ''; }).join('') + '</span>';
      var pick = tk + '<span class="afk-zo-stt" style="display:inline-flex;gap:4px">' + [1, 2, 3].filter(function (n) { return n > x.lo; }).map(function (n) {
        return '<button type="button" data-zot="' + esc(x.key) + '|' + n + '" aria-pressed="' + (n === t ? 'true' : 'false') + '" style="padding:6px 10px;border-radius:6px;font-weight:700;font-size:13px;' + (n === t ? 'background:#a16207;color:#fff;border:1px solid #fde68a' : 'background:#0f172a;color:#fde68a;border:1px solid #475569') + '">' + RD.STARS[n] + '</button>';
      }).join('') + '</span>';
      h += K.rowHtml({ key: 'st-' + x.key, ico: K.itemIco(x.sock ? x.r.id : x.bs.id), name: nm(x.sock ? x.r.id : x.bs.id) + ' \u2192 ' + (pl.to ? nm(pl.to) : RD.STARS[t]), color: '#fde68a',
        desc: esc(x.where) + '<br>' + esc(RD.STAR_TXT[x.bs.key][t - 1]), req: req, pick: pick, btns: [['sto:' + x.loc + '|' + t + '|' + trk, '\u5347\u5230 ' + RD.STARS[t], !!pl.ok]] }, 'data-zo');
    });
    if (stars.length > 40) h += '<div class="ax-note">\u9084\u6709 ' + (stars.length - 40) + ' \u9846\uff0c\u5148\u5347\u4e0a\u9762\u7684\u3002</div>';
    h += '<div class="ax-note">\u4e00\u822c\u5347\u661f\uff1a\u26051 \u54c0\u77f3\u7d50\u6676 50\u3001\u26052 \u89e3\u547d\u77f3 10\u3001\u26053 \u5169\u9846\u540c\u540d \u26052 \u5408\u6210 \u2192 X\u4e4b\u7b26\u6587 \u2605n\u3002\u6b21\u5143\u5347\u661f\uff1a\u26051 \u6b21\u5143\u7b26\u6587\u77f3\u26051 ×2\u3001\u26052 \u6b21\u5143\u7b26\u6587\u77f3\u26052 ×5\u3001\u26053 \u6b21\u5143\u7b26\u6587\u77f3\u26053 ×8 \u2192 \u6b21\u5143 X\u4e4b\u7b26\u6587 \u2605n\uff08\u7b26\u6587\u4e4b\u8a9e\u8ddf\u8457\u661f\u6578\u52a0\u6210\uff0c\u4e0d\u7528\u958b\u6b21\u5143\u6a21\u5f0f\uff09\u3002\u9078\u597d\u8def\u7dda\u8207\u661f\u6578\uff0c\u4e2d\u9593\u6bcf\u4e00\u6b65\u7684\u6750\u6599\u548c\u670d\u52d9\u8cbb\u4e00\u8d77\u6263\u3002\u9b42\u3001\u50b3\u8aaa\u7b26\u6587\u4e0d\u80fd\u5347\u661f\u3002\u9472\u8457\u7684\u7b26\u6587\u53ef\u4ee5\u76f4\u63a5\u5347\u661f\uff08\u5df2\u7d93\u6709\u661f\u7684\u6cbf\u7528\u539f\u672c\u8def\u7dda\uff1b\u4e00\u822c \u26053 \u53e6\u4e00\u9846 \u26052 \u5f9e\u80cc\u5305\u62ff\uff09\u3002</div>';
    
    var FX = W.__afkRuneFx, cr = FX && FX.classRune ? FX.classRune(p) : null, rs = FX && FX.skillsOf ? FX.skillsOf(p) : { main: '', cd: '' };
    var mySk = (p.skills || []).filter(function (id) { return DB.skills[id] && !DB.skills[id].passive; });
    var opt = function (cur) { return '<option value="">\uff08\u4e0d\u6307\u5b9a\uff09</option>' + mySk.map(function (id) { return '<option value="' + esc(id) + '"' + (id === cur ? ' selected' : '') + '>' + esc(DB.skills[id].n) + '</option>'; }).join(''); };
    h += '<div class="ax-h">\u2464 \u8077\u696d\u7b26\u6587\uff1a\u6307\u5b9a\u6280\u80fd</div>'
      + '<div class="ax-note">' + (cr ? '\u4e3b\u624b\u9472\u8457<b>' + esc(nm(cr.id)) + '</b>\uff1a' : '\u4e3b\u624b\u6b66\u5668\u9472\u4e0a\u81ea\u5df1\u8077\u696d\u7684\u8077\u696d\u7b26\u6587\u624d\u6709\u6548\u3002') + '\u50b7\u5bb3\u683c\uff1d\u8077\u696d\u7b26\u6587\u7684\u6280\u80fd\uff08\u589e\u76ca\u5230\u671f\u81ea\u52d5\u91cd\u653e\u3001\u653b\u64ca\u6bcf 8 \u79d2\u81ea\u52d5\u65bd\u653e\uff09\uff0c\u4e5f\u662f\u5c08\u7cbe\u3001\u6975\u610f\u3001\u738b\u9053\u7684\u6307\u5b9a\u6280\u80fd\uff1b\u51b7\u537b\u683c\uff1d\u89ba\u9192\u7684\u6307\u5b9a\u6280\u80fd\u3002</div>'
      + '<div class="ax-filter"><label style="font-size:13px">\u50b7\u5bb3\u683c <select id="afk-zo-skm" aria-label="\u50b7\u5bb3\u683c">' + opt(rs.main) + '</select></label>'
      + '<label style="font-size:13px">\u51b7\u537b\u683c <select id="afk-zo-skc" aria-label="\u51b7\u537b\u683c">' + opt(rs.cd) + '</select></label></div>';
    h += '<div class="ax-note">\u53ea\u7528\u80cc\u5305\u88e1\u672a\u4e0a\u9396\u7684\u6750\u6599\u3002\u6b66\u5668\u7684\u7b26\u6587\u53ea\u5728\u4e3b\u624b\u751f\u6548\uff1b\u9632\u5177\u3001\u98fe\u54c1\u3001\u8170\u5e36\u88dd\u5099\u5728\u8eab\u4e0a\u5c31\u751f\u6548\u3002</div>';
    K.repaint(box, h, '.ax-list');
  };
  
  ['open1', 'open2', 'open', 'inlay', 'remove', 'legend', 'combine', 'star', 'fate'].forEach(function (k) {
    var o = ACT[k]; if (typeof o !== 'function') return;
    ACT[k] = function () {
      var DC = W.__afkDiaCost, d = DC ? DC.COST.rune : 0, m = DC && d ? DC.check(d) : null;
      if (m) return '\u4f50\u723e\u9813\u6bcf\u6b21\u6536' + DC.txt(d) + '\uff1a' + m + '\u3002';
      var r = o.apply(this, arguments);
      if ((r == null || (k === 'combine' && RD.byId[r])) && DC) DC.pay(d);
      return r;
    };
  });
  var bind = function (host) {
    host.addEventListener('click', function (ev) {
      var f = ev.target.closest('[data-zof]'); if (f) { ui.filter = f.getAttribute('data-zof'); ui.more = 0; ui.err = ''; render(host); return; }
      if (ev.target.closest('[data-zomore]')) { ui.more++; render(host); return; }
      var zk = ev.target.closest('[data-zok]'); if (zk) { var v3 = zk.getAttribute('data-zok'), bk = v3.lastIndexOf('|'); ui.stK = ui.stK || {}; ui.stK[v3.slice(0, bk)] = v3.slice(bk + 1); ui.stT = ui.stT || {}; delete ui.stT[v3.slice(0, bk)]; ui.err = ''; ui.msg = ''; render(host); return; }
      var zt = ev.target.closest('[data-zot]'); if (zt) { var v2 = zt.getAttribute('data-zot'), bi = v2.lastIndexOf('|'); ui.stT = ui.stT || {}; ui.stT[v2.slice(0, bi)] = Number(v2.slice(bi + 1)); ui.err = ''; ui.msg = ''; render(host); return; }
      var s = ev.target.closest('[data-zosel]'); if (s) { ui.sel = s.getAttribute('data-zosel'); ui.err = ''; ui.msg = ''; render(host); return; }
      var b = ev.target.closest('button[data-zo]'); if (!b || b.disabled) return;
      var a = b.getAttribute('data-zo'), err = null; lastRef = '';
      if (a === 'open1') err = ACT.open1(ui.sel, ui.g1);
      else if (a === 'open2') err = ACT.open2(ui.sel, ui.g2);
      else if (a === 'open') err = ACT.open(ui.sel);
      else if (a === 'inlay') err = ACT.inlay(ui.sel, Number(ui.slot), ui.rune);
      else if (a === 'remove') err = ACT.remove(ui.sel, Number(ui.rm));
      else if (a === 'fate') err = ACT.fate();
      else if (a === 'dim') err = dimOpen();
      else if (a === 'dimup') err = dimUp();
      else if (a.indexOf('st:') === 0) err = ACT.star(a.slice(3));
      else if (a.indexOf('sto:') === 0) { var q2 = a.slice(4), bar2 = q2.lastIndexOf('|'), trk2 = q2.slice(bar2 + 1); q2 = q2.slice(0, bar2); var bar = q2.lastIndexOf('|'); err = ACT.starTo(q2.slice(0, bar), Number(q2.slice(bar + 1)), trk2); }
      else if (a.indexOf('lg:') === 0) err = ACT.legend(a.slice(3));
      else if (a.indexOf('cb:') === 0) { err = ACT.combine(a.slice(3)); if (err && RD.byId[err]) err = null; }
      else if (a.indexOf('ex1:') === 0) err = ACT.exchange(a.slice(4), false);
      else if (a.indexOf('exAll:') === 0) err = ACT.exchange(a.slice(6), true);
      ui.err = err || ''; ui.msg = err ? '' : '\u5b8c\u6210\u4e86\u3002';
      if (!err && lastRef) ui.sel = lastRef;
      render(host);
    });
    host.addEventListener('change', function (ev) {
      var id = ev.target.id, v = ev.target.value;
      if (id === 'afk-zo-skm' || id === 'afk-zo-skc') { var pp = P(), FXs = W.__afkRuneFx; if (pp && v && !((pp.skills || []).indexOf(v) >= 0 && DB.skills[v] && !DB.skills[v].passive)) { render(host); return; }   
        if (pp && FXs && FXs.skillsOf) { FXs.skillsOf(pp)[id === 'afk-zo-skm' ? 'main' : 'cd'] = v; try { saveGame(); } catch (e) {} } render(host); return; }
      if (id === 'afk-zo-g1') ui.g1 = v; else if (id === 'afk-zo-g2') ui.g2 = v; else if (id === 'afk-zo-slot') ui.slot = Number(v); else if (id === 'afk-zo-rune') ui.rune = v; else if (id === 'afk-zo-rm') ui.rm = Number(v); else return;
      render(host);
    });
    var t = 0;
    host.addEventListener('input', function (ev) {
      if (ev.target.id !== 'afk-zo-q') return;
      ui.q = ev.target.value; ui.more = 0; clearTimeout(t);
      t = setTimeout(function () { render(host); var q = host.querySelector('#afk-zo-q'); if (q) { q.focus(); try { q.setSelectionRange(q.value.length, q.value.length); } catch (e) {} } }, 250);
    });
  };
  var embed = function (div) {
    if (!div) return; K.css();
    var host = document.createElement('div'); host.className = 'afk-ax'; host.id = 'afk-zo-embed';
    div.innerHTML = ''; div.appendChild(host);
    ui.err = ''; ui.msg = '';
    if (!ui.sel) { var p = P(); if (p && p.eq && kindOf(p.eq.wpn && DB.items[p.eq.wpn.id]) === 'weapon') ui.sel = 'eq:wpn'; }
    render(host); bind(host);
  };
  K.addNpc('town_gludio', { id: NPC_ID, n: NPC_N, title: '\u7b26\u6587\u5e2b', type: 'runesmith',
    d: '\u6d41\u6d6a\u5230\u71c3\u67f3\u6751\u7684\u7b26\u6587\u5e2b\u4f50\u723e\u9813\uff0c\u80fd\u66ff\u6b66\u5668\u3001\u9632\u5177\u3001\u98fe\u54c1\u3001\u8170\u5e36\u947f\u51fa\u300c\u661f\u8755·\u89e3\u300d\u7b26\u6587\u5b54\uff0c\u9472\u5d4c\u3001\u62c6\u4e0b\u7b26\u6587\u77f3\uff0c\u4e5f\u80fd\u66ff\u7b26\u6587\u5347\u661f\u3002' });
  try { if (typeof TOWN_NPC_POS_OVERRIDE !== 'undefined') (TOWN_NPC_POS_OVERRIDE.town_gludio = TOWN_NPC_POS_OVERRIDE.town_gludio || {})[NPC_ID] = [46, 46]; } catch (e) {}   
  K.hookNpc(NPC_ID, NPC_N, '\u7b26\u6587\u5e2b', embed);
  W.__afkRunes = { NPC_ID: NPC_ID, act: ACT, ui: ui, embed: embed, render: render, candidates: candidates, kindOf: kindOf, KINDS: KINDS, COST: COST };
  console.log('[AFK-runes] \u5df2\u555f\u7528\uff1a\u71c3\u67f3\u6751\u7b26\u6587\u5e2b\u4f50\u723e\u9813\uff08\u661f\u8755·\u89e3\u3001\u7b26\u6587\u77f3\uff09');
})();

}catch(e){try{console.error("[pack] afk-runes.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'redguard', name: '\u907f\u514d\u7d05\u4eba\u6301\u7e8c\u8ffd\u6bba\uff08\u5973\u795e\u5606\u606f\u4fe1\u5f92 \u4eac\uff09', group: '\u904a\u6232\u73a9\u6cd5',
    desc: '\u5e2d\u7433\u795e\u6bbf\u7684\u300c\u5973\u795e\u5606\u606f\u4fe1\u5f92 \u4eac\u300d\uff1a\u82b1 10 \u9f8d\u4e4b\u947d\u77f3\u6216 100 \u842c\u91d1\u5e63\uff0c\u6b63\u7fa9\u503c\u6b78 0\u3001\u8ffd\u6bba\u4f60\u7684\u7d05\u4eba\u5168\u90e8\u6563\u53bb\uff0c\u800c\u4e14\u8ffd\u6bba\u6c38\u4e45\u89e3\u9664' });
  if (T && !T.enabled('redguard')) return;
  var K = W.__afkNpcKit; if (!K || typeof DB === 'undefined' || !DB.towns) return;
  var NPC_ID = 'npc_kyo_sigh', NPC_N = '\u5973\u795e\u5606\u606f\u4fe1\u5f92 \u4eac', TITLE = '\u6de8\u5316', TOWN = 'town_sherine';
  var COST = { dia: 10, gold: 1000000 }, H = 3600 * 1000, FOREVER = Number.MAX_SAFE_INTEGER;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = K.esc;
  var chasers = function (p) { return (p.trollPlayers || []).filter(function (t) { return t && (t.pvpRevenge || t.noExpire || t.until > Date.now()); }); };
  var protectedUntil = function (p) { return Number(p && p.afkRedGuardUntil) || 0; };
  var isProtected = function (p) { return protectedUntil(p) > Date.now(); };
  var dia = function () { try { return Math.floor(Number(W.pandoraGetSharedDiamonds()) || 0); } catch (e) { return 0; } };
  var say = function (h) { try { logSys(h); } catch (e) {} };

  
  if (typeof W.pvpMarkForChase === 'function') {
    var oMark = W.pvpMarkForChase;
    W.pvpMarkForChase = function (entry) {
      var p = P();
      if (p && isProtected(p)) { try { if (entry && entry.n && typeof pvpReleaseAlignLock === 'function' && !(p.trollPlayers || []).some(function (t) { return t && t.n === entry.n; })) pvpReleaseAlignLock(entry.n); } catch (e) {} return; }
      return oMark.apply(this, arguments);
    };
  }

  
  var sweep = function (p) {
    var gone = chasers(p).map(function (t) { return t.n; }); if (!gone.length) return 0;
    p.trollPlayers = (p.trollPlayers || []).filter(function (t) { return t && gone.indexOf(t.n) < 0; });
    gone.forEach(function (n) { try { if (typeof pvpReleaseAlignLock === 'function') pvpReleaseAlignLock(n); } catch (e) {} });
    return gone.length;
  };
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function () { try { var p = P(); if (p && isProtected(p) && p.trollPlayers && p.trollPlayers.length) sweep(p); } catch (e) {} return oSpawn.apply(this, arguments); };
  }

  var purify = function (pay) {
    var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
    if (pay === 'dia') {
      if (typeof W.pandoraAdjustSharedDiamonds !== 'function') return '\u9f8d\u4e4b\u947d\u77f3\u5e33\u6236\u66ab\u6642\u7121\u6cd5\u4f7f\u7528\u3002';
      if (dia() < COST.dia) return '\u9f8d\u4e4b\u947d\u77f3\u4e0d\u5920\uff08\u9700\u8981 ' + COST.dia + '\uff0c\u76ee\u524d ' + dia() + '\uff09\u3002';
      var r = {}; try { r = W.pandoraAdjustSharedDiamonds(-COST.dia) || {}; } catch (e) {}
      if (!r.ok) return '\u9f8d\u4e4b\u947d\u77f3\u6263\u6b3e\u5931\u6557\u3002';
    } else {
      if ((Number(p.gold) || 0) < COST.gold) return '\u91d1\u5e63\u4e0d\u5920\uff08\u9700\u8981 ' + COST.gold.toLocaleString() + '\uff09\u3002';
      p.gold -= COST.gold;
    }
    var before = Number(p.alignmentValue) || 0;
    p.alignmentValue = 0;
    var gone = chasers(p).map(function (t) { return t.n; });
    sweep(p);
    
    try { (mapState.mobs || []).forEach(function (m, i) { if (m && m.trollPlayer && gone.indexOf(m.n) >= 0) mapState.mobs[i] = null; }); } catch (e) {}
    
    (p.pvpKillWhispers || []).forEach(function (w) { if (w) { w.awaitingRevenge = false; w.revengeCount = 99; w.expiresAt = Date.now(); w.nextCheckAt = 0; } });
    p.afkRedGuardUntil = FOREVER;
    say('<span class="font-bold" style="color:#f9a8d4">\ud83d\udd4a ' + NPC_N + '\u70ba\u4f60\u5411\u5973\u795e\u7948\u79b1\uff1a\u6b63\u7fa9\u503c ' + before.toLocaleString() + ' \u2192 0' + (gone.length ? '\uff0c\u8ffd\u6bba\u4f60\u7684 ' + gone.length + ' \u540d\u7d05\u4eba\u6563\u53bb\u4e86' : '') + '\uff1b\u8ffd\u6bba\u6c38\u4e45\u89e3\u9664\uff0c\u4e4b\u5f8c\u4e0d\u6703\u518d\u88ab\u7d05\u4eba\u8ffd\u6bba\u3002</span>');
    try { if (typeof renderPvpTab === 'function') renderPvpTab(); } catch (e) {}
    try { renderMobs(); } catch (e) {} try { updateUI(); } catch (e) {} try { saveGame(); } catch (e) {}
    return null;
  };

  
  
  
  var WAR_COST = { dia: 100, gold: 10000000 };
  var CWa = function () { return W.__afkCastleWar || null; };
  
  var mode = function () { try { return typeof clanModeKey === 'function' ? clanModeKey(P()) : (P() && P().classicMode ? 'classic' : 'normal'); } catch (e) { return 'normal'; } };
  var world = function (st) { if (!st || !st.npcWorlds) return null; var w = st.npcWorlds[mode()]; if (w && Array.isArray(w.clans)) return w; var ks = Object.keys(st.npcWorlds); for (var i = 0; i < ks.length; i++) { var x = st.npcWorlds[ks[i]]; if (x && Array.isArray(x.clans) && x.clans.some(function (c) { return c && c.hostile; })) return x; } return null; };
  var forcedId = function () { try { var c = CWa(), f = c && c.data().forced; return f && f.until > Date.now() ? f.clanId : null; } catch (e) { return null; } };
  var hostileIds = function () {
    var ids = [];
    try {
      var c = CWa(); if (c) (c.data().warIds || []).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
      var st = typeof _clanReadState === 'function' ? _clanReadState() : null;
      var w = world(st), fid = forcedId();
      if (w) w.clans.forEach(function (cl) { if (cl && cl.hostile && cl.id !== fid && ids.indexOf(cl.id) < 0) ids.push(cl.id); });
    } catch (e) {}
    return ids;
  };
  var warN = function () { return hostileIds().length; };
  var truceOn = function () { try { var c = CWa(); if (!c) return false; var d = c.data(); return !!(d.truceN && d.truceN === c.held().length); } catch (e) { return false; } };
  var endWar = function (pay) {
    var p = P(), c = CWa(); if (!p || !c) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
    var d = c.data(), ids = hostileIds(), n = ids.length;
    if (!n) return '\u76ee\u524d\u6c92\u6709\u8840\u76df\u5c0d\u4f60\u5ba3\u6230\u3002';
    if (c.held().length >= 7 && !d.allWarDone) return '\u5929\u4e0b\u7d71\u4e00\u5f8c\u7684\u8085\u6e05\u53cd\u8cca\u4e4b\u6230\uff08\u9023\u7e8c\u64ca\u6bba\u4e00\u842c\u540d\uff09\u7121\u6cd5\u7528\u7948\u79b1\u505c\u6b62\uff0c\u8981\u9760\u4f60\u89aa\u624b\u5e73\u5b9a\u3002';   
    if (pay === 'dia') {
      var need = n * WAR_COST.dia;
      if (typeof W.pandoraAdjustSharedDiamonds !== 'function') return '\u9f8d\u4e4b\u947d\u77f3\u5e33\u6236\u66ab\u6642\u7121\u6cd5\u4f7f\u7528\u3002';
      if (dia() < need) return '\u9f8d\u4e4b\u947d\u77f3\u4e0d\u5920\uff08\u9700\u8981 ' + need.toLocaleString() + '\uff0c\u76ee\u524d ' + dia().toLocaleString() + '\uff09\u3002';
      var r = {}; try { r = W.pandoraAdjustSharedDiamonds(-need) || {}; } catch (e) {}
      if (!r.ok) return '\u9f8d\u4e4b\u947d\u77f3\u6263\u6b3e\u5931\u6557\u3002';
    } else {
      var g = n * WAR_COST.gold;
      if ((Number(p.gold) || 0) < g) return '\u91d1\u5e63\u4e0d\u5920\uff08\u9700\u8981 ' + g.toLocaleString() + '\uff09\u3002';
      p.gold -= g;
    }
    if ((d.warIds || []).length) { d.truceN = c.held().length; }
    c.save(d);
    try { c.syncWar(true); } catch (e) {}
    
    try {
      if (typeof _clanWithLock === 'function') _clanWithLock(function (st) {
        var w = world(st), ch = false; if (!w) return { commit: false };
        w.clans.forEach(function (cl) { if (cl && ids.indexOf(cl.id) >= 0 && cl.hostile) { cl.hostile = false; cl.hatred = 0; cl.counterWarChance = 0; if (cl.mercy && cl.mercy.pending) cl.mercy = null; ch = true; } });
        return ch ? {} : { commit: false };
      });
    } catch (e) {}
    try { (mapState.mobs || []).forEach(function (m, i) { if (m && m.trollPlayer && m._npcClanId && ids.indexOf(m._npcClanId) >= 0 && !m._afkForcedWar) mapState.mobs[i] = null; }); } catch (e) {}
    say('<span class="font-bold" style="color:#f9a8d4">\ud83d\udd4a ' + NPC_N + '\u70ba\u4f60\u5411\u5973\u795e\u7948\u79b1\uff1a' + n + ' \u500b\u8840\u76df\u64a4\u56de\u4e86\u5c0d\u4f60\u7684\u5ba3\u6230\u3002</span>');
    try { renderMobs(); } catch (e) {} try { updateUI(); } catch (e) {} try { saveGame(); } catch (e) {}
    return null;
  };

  var ui = { err: '' };
  var render = function (host) {
    var p = P(); if (!p) { host.innerHTML = '<div class="ax-note">\u8acb\u5148\u9032\u5165\u904a\u6232\u3002</div>'; return; }
    var cs = chasers(p), left = protectedUntil(p) - Date.now(), al = Number(p.alignmentValue) || 0;
    var h = '<div class="ax-h">\u5973\u795e\u5606\u606f\u4fe1\u5f92 \u4eac</div>'
      + '<div class="ax-note">\u300c\u5973\u795e\u70ba\u6bcf\u4e00\u500b\u88ab\u8ffd\u8d95\u7684\u4eba\u5606\u606f\u2026\u2026\u8b93\u6211\u66ff\u4f60\u628a\u90a3\u4e9b\u4ec7\u6068\u6d17\u53bb\u5427\u3002\u300d</div>'
      + '<div class="ax-note">\u76ee\u524d\u6b63\u7fa9\u503c\uff1a<b style="color:' + (typeof pvpAlignmentColor === 'function' ? pvpAlignmentColor(al) : '#fff') + '">' + al.toLocaleString() + '</b>\u3000\u8ffd\u6bba\u4f60\u7684\u7d05\u4eba\uff1a<b>' + cs.length + '</b> \u540d'
      + (cs.length ? '\uff08' + cs.slice(0, 6).map(function (t) { return esc(t.n); }).join('\u3001') + (cs.length > 6 ? '\u2026' : '') + '\uff09' : '')
      + (protectedUntil(p) >= FOREVER ? '<br><b style="color:#86efac">\u8ffd\u6bba\u5df2\u6c38\u4e45\u89e3\u9664</b>\uff08\u5df2\u7d93\u6de8\u5316\u904e\uff1b\u518d\u6de8\u5316\u4e00\u6b21\u53ea\u6703\u628a\u6b63\u7fa9\u503c\u6b78 0\uff09' : left > 0 ? '<br>\u4fdd\u8b77\u4e2d\uff1a\u9084\u6709 ' + Math.floor(left / H) + ' \u5c0f\u6642 ' + Math.floor((left % H) / 60000) + ' \u5206\u4e0d\u6703\u88ab\u8ffd\u6bba' : '') + '</div>';
    if (ui.err) h += '<div class="ax-note" style="color:#fca5a5">' + esc(ui.err) + '</div>';
    var desc = '\u6b63\u7fa9\u503c\u6b78 0\uff1b\u8ffd\u6bba\u4f60\u7684\u7d05\u4eba\u5168\u90e8\u6563\u53bb\u3001\u7b49\u8457\u5c0b\u4ec7\u7684\u5bc6\u8a9e\u4f5c\u5ee2\uff1b\u8ffd\u6bba\u6c38\u4e45\u89e3\u9664\uff0c\u4e4b\u5f8c\u4e0d\u6703\u518d\u88ab\u7d05\u4eba\u8ffd\u6bba\uff08\u8a18\u4ec7\u3001\u55c6\u8072\u3001\u5bc6\u8a9e\u5c0b\u4ec7\u3001\u4e16\u754c\u983b\u9053\u8a18\u4ec7\u90fd\u4e0d\u6703\u52a0\u9032\u8ffd\u6bba\u540d\u55ae\uff09\u3002\u81ea\u5df1\u6253\u958b\u7684 PVP \u6a21\u5f0f\u3001\u8840\u76df\u5ba3\u6230\u3001\u653b\u57ce\u4e0d\u53d7\u5f71\u97ff\u3002';
    h += K.rowHtml({ key: 'dia', ico: '', name: '\u7528\u9f8d\u4e4b\u947d\u77f3\u6de8\u5316', color: '#f9a8d4', desc: desc, req: K.reqTxt(dia(), COST.dia, '\u9f8d\u4e4b\u947d\u77f3'), btns: [['dia', '\u6de8\u5316', dia() >= COST.dia]] }, 'data-rg');
    h += K.rowHtml({ key: 'gold', ico: '', name: '\u7528\u91d1\u5e63\u6de8\u5316', color: '#fde68a', desc: '\u540c\u4e0a\u3002', req: K.reqTxt(Number(p.gold) || 0, COST.gold, '\u91d1\u5e63'), btns: [['gold', '\u6de8\u5316', (Number(p.gold) || 0) >= COST.gold]] }, 'data-rg');
    if (CWa()) {
      var wn = warN(), nd = wn * WAR_COST.dia, ng = wn * WAR_COST.gold;
      var wdesc = '\u76ee\u524d\u5c0d\u4f60\u5ba3\u6230\u7684\u8840\u76df\uff1a<b>' + wn + '</b> \u500b' + (truceOn() ? '\uff08\u57ce\u5821\u5e36\u4f86\u7684\u5ba3\u6230<b style="color:#86efac">\u505c\u6230\u4e2d</b>\uff0c\u57ce\u5821\u6578\u4e0d\u8b8a\u5c31\u4e0d\u6703\u518d\u4f86\uff09' : '') + '\u3002' +
        '<br>\u6d88\u9664\u5f8c\u9019\u4e9b\u8840\u76df\u5168\u90e8\u64a4\u56de\u5ba3\u6230\u3001\u4ec7\u6068\u6b78\u96f6\uff1a\u57ce\u5821\u5e36\u4f86\u7684\u5ba3\u6230\u4e00\u76f4\u5230\u4f60\u6301\u6709\u7684\u57ce\u5821\u6578\u518d\u8b8a\u52d5\u70ba\u6b62\uff1b\u56e0\u70ba\u4f60\u6bba\u4e86\u4ed6\u5011\u7684\u4eba\u800c\u5ba3\u6230\u7684\uff0c\u4e4b\u5f8c\u518d\u6bba\u4ed6\u5011\u7684\u4eba\u4ec7\u6068\u53c8\u6703\u7d2f\u7a4d\u3002\u6bcf\u500b\u8840\u76df ' + WAR_COST.dia + ' \u9f8d\u4e4b\u947d\u77f3\u6216 ' + WAR_COST.gold.toLocaleString() + ' \u91d1\u5e63\u3002\u5f37\u5236\u5ba3\u6230\u4e0d\u5728\u9019\u88e1\u3002';
      h += K.rowHtml({ key: 'wdia', ico: '', name: '\u6d88\u9664\u5ba3\u6230\uff08\u9f8d\u4e4b\u947d\u77f3\uff09', color: '#fca5a5', desc: wdesc, req: wn ? K.reqTxt(dia(), nd, '\u9f8d\u4e4b\u947d\u77f3') : '\u6c92\u6709\u5ba3\u6230\u4e2d\u7684\u8840\u76df', btns: [['wdia', '\u6d88\u9664', wn > 0 && dia() >= nd]] }, 'data-rg');
      h += K.rowHtml({ key: 'wgold', ico: '', name: '\u6d88\u9664\u5ba3\u6230\uff08\u91d1\u5e63\uff09', color: '#fde68a', desc: '\u540c\u4e0a\u3002', req: wn ? K.reqTxt(Number(p.gold) || 0, ng, '\u91d1\u5e63') : '\u6c92\u6709\u5ba3\u6230\u4e2d\u7684\u8840\u76df', btns: [['wgold', '\u6d88\u9664', wn > 0 && (Number(p.gold) || 0) >= ng]] }, 'data-rg');
    }
    K.repaint(host, h);
  };
  var embed = function (div) {
    if (!div) return; K.css();
    var host = document.createElement('div'); host.className = 'afk-ax'; host.id = 'afk-rg-embed';
    div.innerHTML = ''; div.appendChild(host); ui.err = '';
    host.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-rg]'); if (!b || b.disabled) return;
      var pay = b.getAttribute('data-rg'), p = P();
      if (pay === 'wdia' || pay === 'wgold') {
        var wn = warN(), cost = pay === 'wdia' ? (wn * WAR_COST.dia).toLocaleString() + ' \u9846\u9f8d\u4e4b\u947d\u77f3' : (wn * WAR_COST.gold).toLocaleString() + ' \u91d1\u5e63';
        if (typeof confirm === 'function' && !confirm('\u78ba\u5b9a\u8981\u82b1 ' + cost + '\uff0c\u8b93 ' + wn + ' \u500b\u8840\u76df\u64a4\u56de\u5ba3\u6230\u55ce\uff1f\n\u57ce\u5821\u6578\u4e00\u8b8a\u52d5\uff08\u6253\u56de\u3001\u653b\u4e0b\u65b0\u57ce\u6216\u53c8\u5931\u57ce\uff09\u5c31\u6703\u5931\u6548\u3002')) return;
        ui.err = endWar(pay === 'wdia' ? 'dia' : 'gold') || ''; render(host); return;
      }
      var msg = '\u78ba\u5b9a\u8981\u82b1 ' + (pay === 'dia' ? COST.dia + ' \u9846\u9f8d\u4e4b\u947d\u77f3' : COST.gold.toLocaleString() + ' \u91d1\u5e63') + '\uff0c\u8b93\u6b63\u7fa9\u503c\u6b78 0\u3001\u89e3\u9664\u7d05\u4eba\u8ffd\u6bba\u55ce\uff1f' + (p && Number(p.alignmentValue) > 0 ? '\n\uff08\u4f60\u73fe\u5728\u662f\u6b63\u7fa9\uff0c\u6b63\u7fa9\u503c\u4e5f\u6703\u6b78 0\u3002\uff09' : '');
      if (typeof confirm === 'function' && !confirm(msg)) return;
      ui.err = purify(pay) || ''; render(host);
    });
    render(host);
  };
  K.addNpc(TOWN, { id: NPC_ID, n: NPC_N, title: TITLE, type: 'quest',
    d: '\u5728\u5e2d\u7433\u795e\u6bbf\u70ba\u5973\u795e\u7684\u5606\u606f\u7948\u79b1\u7684\u4fe1\u5f92\u4eac\u3002\u82b1 10 \u9846\u9f8d\u4e4b\u947d\u77f3\u6216 100 \u842c\u91d1\u5e63\uff0c\u66ff\u4f60\u628a\u6b63\u7fa9\u503c\u6d17\u56de 0\u3001\u8b93\u8ffd\u6bba\u4f60\u7684\u7d05\u4eba\u6563\u53bb\uff0c\u800c\u4e14\u8ffd\u6bba\u6c38\u4e45\u89e3\u9664\uff1b\u4e5f\u80fd\u66ff\u4f60\u5411\u5c0d\u4f60\u5ba3\u6230\u7684\u8840\u76df\u6c42\u548c\u3002' });
  K.hookNpc(NPC_ID, NPC_N, TITLE, embed);
  W.__afkRedGuard = { endWar: endWar, warN: warN, truceOn: truceOn, NPC_ID: NPC_ID, COST: COST, FOREVER: FOREVER, purify: purify, chasers: chasers, isProtected: isProtected };
})();

}catch(e){try{console.error("[pack] afk-redguard.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  (function () {   
    if (document.getElementById('afk-ev-badges-css')) return;
    var st = document.createElement('style'); st.id = 'afk-ev-badges-css';
    st.textContent = '#afk-ev-badges{display:inline-flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;line-height:1.2;white-space:nowrap;font-size:13px;min-width:0}'
      + '#afk-ev-badges>span{margin-left:0!important}#afk-ev-badges:empty{display:none}'
      + '#map-view-panel>.panel-header>span:first-child{white-space:nowrap;min-width:0}';
    (document.head || document.documentElement).appendChild(st);
  })();
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'kurthunt', name: '\u4e16\u754c\u4e8b\u4ef6\uff1a\u514b\u7279\u7684\u8ffd\u6bba\u4ee4', group: '\u904a\u6232\u5167\u5bb9',
    desc: '\u968a\u4f0d\u88e1\u6709\u738b\u65cf\u3001Lv30 \u4ee5\u4e0a\u6642\uff0c\u91ce\u5916\uff0f\u5730\u76e3\uff0f\u50b2\u6162\u4e4b\u5854\u6bcf\u6b21\u51fa\u602a 5% \u88ab\u9ed1\u9a0e\u58eb\u968a\u9577\u514b\u7279\u8ffd\u6bba 10 \u5206\u9418\uff08\u51b7\u537b 15 \u5206\u9418\uff09\uff1b\u5f37\u5ea6\u8ddf\u8457\u5730\u5716\u7b49\u7d1a\uff0c\u526f\u672c\u88e1\u4e0d\u51fa\u73fe' });
  if (T && !T.enabled('kurthunt')) return;
  if (typeof DB === 'undefined' || !DB.mobs || !DB.mobs.kurt) return;

  var RATE = 0.05, CD_MS = 15 * 60 * 1000, DUR = 6000, LV_MIN = 30;   
  var TUNE = W.__afkKurtTune = W.__afkKurtTune || { lvAdd: 8, dmgMult: 1, royalMult: 1.3 };
  var MARK_EVERY = 450, MARK_DELAY = 50, SUMMON_AT = [0.7, 0.4];
  var ORDER = 'afk_kurt_order', SCROLL = 'afk_kurt_guard', HELM = 'afk_kurt_helm';
  var BOX = 'ttmi_13986', GEAR = ['hlm_kurt', 'amr_kurt', 'arm_97', 'arm_101'];
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var clog = function (h, c) { try { if (typeof logCombat === 'function' && !S().ff) logCombat(h, c || 'enemy'); } catch (e) {} };
  var rint = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };

  
  var ITEMS = {};
  ITEMS[ORDER] = { n: '\u9ed1\u9a0e\u58eb\u5718\u7684\u8ffd\u6bba\u4ee4', type: 'etc', c: 'text-red-300', img: 'assets/icons/items/\u6cd5\u4ee4\u8ecd\u5718\u5370\u8a18.png', noUse: true, p: 0,
    d: '\u9ed1\u9a0e\u58eb\u968a\u9577\u514b\u7279\u96a8\u8eab\u5e36\u8457\u7684\u8ffd\u6bba\u4ee4\uff0c\u4e0a\u9762\u5beb\u6eff\u4e9e\u4e01\u738b\u65cf\u7684\u540d\u5b57\u3002\u4ea4\u7d66\u8aaa\u8a71\u4e4b\u5cf6\u7684\u7518\u7279\uff1a10 \u5f35\u63db\u300c\u7d05\u7345\u738b\u7684\u5b88\u8b77\u300d\u300150 \u5f35\u63db\u300c\u514b\u7279\u7684\u725b\u89d2\u982d\u76d4\u300d\u3002' };
  ITEMS[SCROLL] = { n: '\u7d05\u7345\u738b\u7684\u5b88\u8b77', type: 'misc', eff: 'afk_kurt_guard', c: 'text-amber-300', img: 'assets/icons/items/\u53e4\u4ee3\u7684\u5377\u8ef8.png', p: 0,    
    d: '\u675c\u514b\u2027\u5fb7\u6bd4\u7684\u7d05\u7345\u7d0b\u7ae0\u5c01\u5728\u5377\u8ef8\u88e1\u3002\u4f7f\u7528\u5f8c 30 \u5206\u9418\u5167\uff0c\u5168\u968a\u53d7\u5230\u9ed1\u9a0e\u58eb\u968a\u9577\u514b\u7279\u7684\u50b7\u5bb3 \u221230%\u3002' };
  ITEMS[HELM] = { n: '\u514b\u7279\u7684\u725b\u89d2\u982d\u76d4', type: 'arm', slot: 'helm', c: 'text-red-300', img: 'assets/icons/armors/\u514b\u7279\u982d\u76d4.png', p: 0, req: 'royal',
    ac: 5, mhp: 100, mr: 10, extraDmg: 1, safe: 4,
    d: '\u514b\u7279\u90a3\u9802\u767d\u8272\u725b\u89d2\u982d\u76d4\u7684\u4eff\u54c1\uff0c\u88ab\u8ffd\u6bba\u904e\u7684\u738b\u65cf\u624d\u6709\u8cc7\u683c\u6234\u4e0a\u3002\u738b\u65cf\u5c08\u7528\uff1aAC 5\u3001\u6700\u5927 HP +100\u3001\u9b54\u9632 +10\u3001\u984d\u5916\u50b7\u5bb3 +1\u3002' };
  Object.keys(ITEMS).forEach(function (id) {
    if (DB.items[id]) return;
    var x = ITEMS[id], d = { gachaWeight: 0, weight: 0 };
    Object.keys(x).forEach(function (k) { d[k] = x[k]; });
    if (id === ORDER) { d.noSell = true; d.questItem = true; }
    DB.items[id] = d;
  });

  
  var catOf = function (id) {
    if (typeof MAP_CATEGORIES === 'undefined') return null;
    for (var k in MAP_CATEGORIES) if ((MAP_CATEGORIES[k] || []).some(function (m) { return m.v === id; })) return k;
    return null;
  };
  var NO = { training: 1, dream_island: 1, barlog_room: 1, town_pride: 1 };
  var okMap = function (id) {
    if (!id || id === 'rift_battle' || NO[id] || /^afk_|^dom_tower|^town_/.test(id)) return false;
    var c = catOf(id); if (c !== 'wild' && c !== 'dungeon' && c !== 'tower' && c !== 'pirate_island') return false;
    if (typeof PURE_BOSS_MAPS !== 'undefined' && PURE_BOSS_MAPS.indexOf(id) >= 0) return false;
    if (typeof KING_ROOMS !== 'undefined' && KING_ROOMS[id]) return false;
    if (typeof ANTHARAS_AREA_BOSS !== 'undefined' && ANTHARAS_AREA_BOSS[id]) return false;
    if ((W.__afkNoOfflineMaps || []).indexOf(id) >= 0) return false;
    try { if (typeof isSiegeArea === 'function' && isSiegeArea(id)) return false; } catch (e) {}
    return !!(DB.maps[id] && DB.maps[id].length);
  };
  var mapLv = function (id) {
    var ls = (DB.maps[id] || []).map(function (k) { return DB.mobs[k]; }).filter(function (m) { return m && !m.boss; }).map(function (m) { return Number(m.lv) || 1; });
    return ls.length ? Math.round(ls.reduce(function (a, b) { return a + b; }, 0) / ls.length) : 1;
  };
  var levelFor = function (id) { return Math.max(18, Math.min(115, mapLv(id) + TUNE.lvAdd)); };

  
  var royals = function (alive) {
    var p = P(); if (!p) return [];
    var out = [];
    if (p.cls === 'royal' && (!alive || !p.dead)) out.push(p);
    (p.allies || []).forEach(function (a) { if (a && a.cls === 'royal' && (!alive || (!a._downed && (a.curHp || 0) > 0))) out.push(a); });
    return out;
  };
  var allyCount = function () { var p = P(); return p ? (p.allies || []).filter(Boolean).length : 0; };
  var catching = function () { try { return typeof W.__afkOfflineNow === 'function' && !!W.__afkOfflineNow(); } catch (e) { return false; } };   

  
  var scaleMob = function (base, L, ref, hpMult) {
    var k = L / ref, m = JSON.parse(JSON.stringify(base));
    m.lv = L;
    m.hp = Math.max(1, Math.round(base.hp * Math.pow(k, 2.5) * (hpMult || 1)));
    if (Array.isArray(base.dmg)) m.dmg = [base.dmg[0], Math.max(2, Math.round(base.dmg[1] * k))];
    m.db = Math.max(0, Math.round((base.db || 0) * Math.pow(k, 1.3)));
    m.hit = Math.round((base.hit || 0) * k);
    m.ac = Math.round((base.ac || 0) * k);
    m.mr = Math.round((base.mr || 0) * k);
    ['mag', 'mag2', 'mag3'].forEach(function (f) { var s = m[f]; if (s && Array.isArray(s.dmg)) { s.dmg = [s.dmg[0], Math.max(2, Math.round(s.dmg[1] * k))]; s.db = Math.round((s.db || 0) * Math.pow(k, 1.3)); } });
    return m;
  };
  var place = function (idx, obj) {
    mapState.mobs[idx] = Object.assign(obj, { curHp: obj.hp, uid: uid(), _born: ++_mobBornSeq, _bornMs: Date.now(), _magCd: {}, justHit: false, st: newMobStatus() });
    try { if (typeof applySherineBuff === 'function') applySherineBuff(idx); } catch (e) {}
    var m = mapState.mobs[idx];
    try { if (m.hard && typeof initHardSkin === 'function') initHardSkin(m); } catch (e) {}
    return m;
  };
  var buildKurt = function (L) {
    var base = DB.mobs.kurt, m = scaleMob(base, L, base.lv || 65, 1 + 0.15 * allyCount());
    m.mobId = 'kurt'; m.hit += 10;
    m.exp = Math.round((base.exp || 0) * Math.pow(L / (base.lv || 65), 2) * 3);
    m.goldMin = Math.round((base.goldMin || 0) * (L / (base.lv || 65)) * 3); m.goldMax = Math.round((base.goldMax || 0) * (L / (base.lv || 65)) * 3);
    if (TUNE.dmgMult !== 1) { if (Array.isArray(m.dmg)) m.dmg = [m.dmg[0], Math.max(2, Math.round(m.dmg[1] * TUNE.dmgMult))]; m.db = Math.round(m.db * TUNE.dmgMult); ['mag', 'mag2', 'mag3'].forEach(function (f) { var s = m[f]; if (s && Array.isArray(s.dmg)) { s.dmg = [s.dmg[0], Math.max(2, Math.round(s.dmg[1] * TUNE.dmgMult))]; s.db = Math.round((s.db || 0) * TUNE.dmgMult); } }); }
    m._afkKurt = 'hunt'; m._kurtL = L; m.beh = '\u4e3b\u52d5';
    return m;
  };

  
  var hunt = null;
  var kurtOnField = function () { return (mapState.mobs || []).map(function (m, i) { return [m, i]; }).filter(function (x) { return x[0] && x[0]._afkKurt === 'hunt' && !x[0]._dead && x[0].curHp > 0; })[0] || null; };
  var freeSlot = function () {
    var ms = mapState.mobs || [], i;
    for (i = 0; i < ms.length; i++) if (!ms[i] || ms[i]._dead) return i;
    for (i = 0; i < ms.length; i++) if (ms[i] && !ms[i].boss && !ms[i]._afkKurt) return i;
    return -1;
  };
  var badge = function () {
    try {
      var el = document.getElementById('afk-kurt-badge');
      if (!hunt) { if (el) el.remove(); return; }
      var host = (function () {   
        var h = document.getElementById('afk-ev-badges'); if (h) return h;
        var sa = document.getElementById('status-alerts'); if (!sa || !sa.parentNode) return null;
        h = document.createElement('span'); h.id = 'afk-ev-badges'; h.className = 'text-sm'; h.style.cssText = 'font-weight:bold;font-variant-numeric:tabular-nums;white-space:nowrap';
        sa.parentNode.insertBefore(h, sa.nextSibling); return h;
      })(); if (!host) return;
      if (!el) { el = document.createElement('span'); el.id = 'afk-kurt-badge'; el.style.cssText = 'color:#fca5a5;font-weight:bold;margin-left:6px'; host.appendChild(el); }
      var s = Math.max(0, Math.ceil(hunt.left / 10)), mm = Math.floor(s / 60), ss = s % 60;
      var tx = '\u2694 \u514b\u7279\u8ffd\u6bba\u4e2d ' + (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss; if (el.textContent !== tx) el.textContent = tx;
    } catch (e) {}
  };
  var stats = function () { var p = P(); if (!p) return {}; var s = p.afkKurtStats || (p.afkKurtStats = { met: 0, kills: 0, fails: 0, escapes: 0 }); return s; };
  var end = function (why) {
    if (!hunt) return;
    var f = kurtOnField();
    if (f && why !== 'kill') { mapState.mobs[f[1]] = null; try { if (!S().ff) renderMobs(); } catch (e) {} }
    var st = stats();
    if (why === 'kill') { st.kills = (st.kills || 0) + 1; sys('<span class="font-bold" style="color:#fde68a">\u2694 \u9ed1\u9a0e\u58eb\u968a\u9577\u514b\u7279\u5012\u4e0b\u4e86\u2014\u2014\u9019\u4e00\u6b21\uff0c\u738b\u65cf\u7684\u8840\u6c92\u6709\u65b7\u3002</span>'); }
    else if (why === 'royal') { st.fails = (st.fails || 0) + 1; sys('<span class="font-bold" style="color:#f87171">\u2694 \u514b\u7279\u6536\u528d\uff1a\u300c\u738b\u65cf\u7684\u8840\uff0c\u5230\u6b64\u70ba\u6b62\u3002\u300d\u4ed6\u6d88\u5931\u5728\u9ed1\u9a0e\u58eb\u5718\u7684\u9663\u5217\u4e4b\u5f8c\u3002</span>'); }
    else { st.escapes = (st.escapes || 0) + 1; sys('<span class="font-bold" style="color:#fca5a5">\u2694 \u5341\u5206\u9418\u904e\u53bb\uff0c\u514b\u7279\u51b7\u7b11\u4e00\u8072\u96e2\u958b\u4e86\uff1a\u300c\u4e0b\u4e00\u6b21\uff0c\u4f60\u4e0d\u6703\u9019\u9ebc\u5e78\u904b\u3002\u300d</span>'); }
    hunt = null; badge();
    try { var pp = P(); if (pp) { if (!pp.afkWe || typeof pp.afkWe !== 'object') pp.afkWe = { cd: {}, gap: 0, stats: {} }; pp.afkWe.gap = Date.now() + ((W.__afkWorldEvents && W.__afkWorldEvents.GAP_MS) || 15 * 60 * 1000); } } catch (e) {}   
  };
  var start = function (idx) {
    var p = P(), cur = mapState.current, L = levelFor(cur);
    var m = place(idx, buildKurt(L));
    hunt = { left: DUR, map: cur, wait: 0, hpFrac: 1, L: L, summoned: 0, markAt: tk() + MARK_EVERY, mark: null };
    p.afkKurtCd = Date.now() + CD_MS;
    stats().met = (stats().met || 0) + 1;
    sys('<span class="font-bold" style="color:#ef4444;text-shadow:0 0 8px #7f1d1d">\u2694 \u9ed1\u9a0e\u58eb\u968a\u9577\u514b\u7279\u55c5\u5230\u4e86\u738b\u65cf\u7684\u8840\u2014\u2014\u8ffd\u6bba\u4ee4\u5df2\u767c\u51fa\uff01</span><span class="text-slate-300">\uff08Lv' + L + '\uff0c10 \u5206\u9418\u5167\u63db\u5730\u5716\u4e5f\u6703\u8ffd\u4f86\uff1b\u6253\u5012\u4ed6\u3001\u6490\u904e 10 \u5206\u9418\uff0c\u6216\u738b\u65cf\u5012\u4e0b\u624d\u6703\u7d50\u675f\uff09</span>');
    try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(m); } catch (e) {}
    badge();
    return m;
  };
  var canTrigger = function () {
    var p = P(); if (!p || hunt || p.dead) return false;
    if (p.classicMode) return false;   
    if (p.sherineWorld && !p.sherineMad && !p.classicMode) return false;   
    if ((Number(p.lv) || 0) < LV_MIN) return false;
    if (!royals(false).length) return false;
    if (Date.now() < (Number(p.afkKurtCd) || 0)) return false;
    try { if (W.__afkWorldEvents && W.__afkWorldEvents.active()) return false; if (p.afkWe && Date.now() < (Number(p.afkWe.gap) || 0)) return false; } catch (e) {}   
    if (catching()) return false;
    return okMap(mapState.current);
  };

  
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      var r = oSpawn.apply(this, arguments);
      try {
        var m = mapState.mobs && mapState.mobs[idx];
        if (m && !m.boss && !m._afkKurt && canTrigger() && Math.random() < RATE) { start(idx); try { if (!S().ff) renderMobs(); } catch (e) {} }
      } catch (e) { console.warn('[AFK-kurt-hunt] spawn', e); }
      return r;
    };
  }

  
  var hurt = function (t, dmg) {
    var p = P(); if (!t || !(dmg > 0)) return;
    if (W.__afkPetTank) { dmg = W.__afkPetTank.split(t, dmg); if (!(dmg > 0)) return; }   
    if (typeof W.__afkTrueCut === 'function') dmg = W.__afkTrueCut(t, dmg);
    if (t === p) { p.hp -= dmg; if (p.hp <= 0 && !p.dead) { try { killPlayer(); } catch (e) {} } }
    else { t.curHp -= dmg; if (t.curHp <= 0) { t.curHp = 0; t._downed = true; t._reviveCd = 150; } }
  };
  var nameOf = function (t) { var p = P(); return t === p ? '\u4f60' : (t._allyName || t.name || '\u738b\u65cf\u50ad\u5175'); };
  var summon = function (kurt, n) {
    var base = DB.mobs.b_knight; if (!base) return;
    var L = Math.max(10, (kurt._kurtL || kurt.lv || 30) - 10), got = 0;
    for (var i = 0; i < n; i++) {
      var ms = mapState.mobs, j = -1;
      for (var q = 0; q < ms.length; q++) if (!ms[q] || ms[q]._dead) { j = q; break; }
      if (j < 0) break;
      var b = scaleMob(base, L, base.lv || 16, 1); b.mobId = 'b_knight'; b.beh = '\u4e3b\u52d5'; b._afkKurtMinion = true; b.exp = Math.round((base.exp || 0) * L / (base.lv || 16));
      place(j, b); got++;
    }
    if (got) clog('<span class="font-bold" style="color:#f87171">\u3010\u9ed1\u9a0e\u58eb\u53ec\u96c6\u3011</span>\u514b\u7279\u8209\u8d77\u9577\u528d\u2014\u2014' + got + ' \u540d\u9ed1\u9a0e\u58eb\u5f9e\u9670\u5f71\u88e1\u8d70\u4e86\u51fa\u4f86\u3002');
  };
  var skills = function (kurt) {
    var t = tk(), hunting = kurt._afkKurt === 'hunt', ref = hunting ? hunt : kurt._kurtState || (kurt._kurtState = { summoned: 0 });
    if (W.__afkHalted && W.__afkHalted(kurt)) { if (hunting && hunt.markAt) hunt.markAt++; if (hunting && hunt.mark) hunt.mark.end++; return; }
    var frac = kurt.curHp / Math.max(1, kurt.hp);
    
    if (!kurt._armorBroken && frac <= 0.3) { kurt._armorBroken = true; clog('<span class="font-bold" style="color:#fbbf24">\u3010\u8cfd\u5c3c\u65af\u7684\u9ed1\u9b54\u6cd5\u93a7\u3011</span>\u514b\u7279\u7684\u767d\u8272\u93a7\u7532\u88c2\u958b\u4e86\u2014\u2014\u9ed1\u9b54\u6cd5\u7684\u5149\u5f9e\u88c2\u7e2b\u88e1\u6d29\u4e86\u51fa\u4f86\uff08\u9b54\u6cd5\u6253\u5f97\u9032\u53bb\u4e86\uff0c\u7269\u7406\u50b7\u5bb3 +20%\uff09\u3002', 'player'); }
    
    while (ref.summoned < SUMMON_AT.length && frac <= SUMMON_AT[ref.summoned]) { ref.summoned++; summon(kurt, 2); }
    if (!hunting) return;
    
    if (hunt.mark && t >= hunt.mark.end) {
      var mk = hunt.mark; hunt.mark = null;
      if (mk.hp0 - kurt.curHp >= kurt.hp * 0.05) clog('<span class="font-bold" style="color:#86efac">\u3010\u65ac\u9996\u5ba3\u544a\u3011</span>\u731b\u653b\u903c\u5f97\u514b\u7279\u6536\u56de\u4e86\u528d\u2014\u2014\u65ac\u9996\u5ba3\u544a\u88ab\u6253\u65b7\uff01', 'player');
      else if (mk.tgt && (mk.tgt === P() ? !P().dead : !mk.tgt._downed)) {
        var dmg = Math.floor((mk.tgt.mhp || mk.tgt.hp || 1) * 0.25);
        clog('<span class="font-bold" style="color:#ef4444">\u3010\u65ac\u9996\u5ba3\u544a\u3011</span>\u514b\u7279\u7684\u528d\u843d\u4e0b\u2014\u2014' + esc(nameOf(mk.tgt)) + ' \u53d7\u5230\u91cd\u5275\uff01');
        hurt(mk.tgt, dmg);
      }
    } else if (!hunt.mark && t >= hunt.markAt) {
      hunt.markAt = t + MARK_EVERY;
      var rs = royals(true);
      if (rs.length) { var tg = rs[0]; hunt.mark = { tgt: tg, end: t + MARK_DELAY, hp0: kurt.curHp }; clog('<span class="font-bold" style="color:#ef4444">\u3010\u65ac\u9996\u5ba3\u544a\u3011</span>\u514b\u7279\u7684\u528d\u6307\u5411 ' + esc(nameOf(tg)) + '\uff1a\u300c\u4e9e\u4e01\u738b\u65cf\u7684\u8840\u2014\u2014\u300d\uff085 \u79d2\u5167\u6253\u6389\u514b\u7279 5% HP \u53ef\u4ee5\u6253\u65b7\uff09'); }
    }
  };
  var step = function () {
    var p = P(); if (!p || !hunt) return;
    if (!royals(true).length) { end('royal'); return; }
    var cur = mapState.current;
    if (!okMap(cur)) { badge(); return; }   
    hunt.left--;
    if (hunt.left <= 0) { end('time'); return; }
    var f = kurtOnField();
    if (f) { hunt.hpFrac = f[0].curHp / Math.max(1, f[0].hp); hunt.map = cur; skills(f[0]); }
    else if (hunt.map !== cur) {
      hunt.map = cur; hunt.wait = tk() + rint(200, 400);
      sys('<span style="color:#fca5a5">\u2694 \u9060\u8655\u50b3\u4f86\u99ac\u8e44\u8072\u2014\u2014\u514b\u7279\u6b63\u5728\u8ffd\u904e\u4f86\u3002</span>');
    } else if (hunt.wait && tk() >= hunt.wait) {
      var i = freeSlot();
      if (i >= 0) {
        hunt.wait = 0;
        var m = place(i, buildKurt(levelFor(cur)));
        m.curHp = Math.max(1, Math.round(m.hp * hunt.hpFrac)); hunt.L = m._kurtL;
        clog('<span class="font-bold" style="color:#ef4444">\u2694 \u514b\u7279\u8ffd\u4e0a\u4f86\u4e86\uff01</span>');
        try { if (!S().ff) renderMobs(); } catch (e) {}
      }
    }
    if (tk() % 10 === 0) badge();
  };
  var stepNormal = function () {
    (mapState.mobs || []).forEach(function (m) { if (m && !m._dead && m.curHp > 0 && m.n === '\u514b\u7279' && !m._afkKurt) m._afkKurt = 'field'; if (m && m._afkKurt === 'field' && !m._dead && m.curHp > 0) skills(m); });
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var t0 = tk(), r = oTick.apply(this, arguments);
      if (tk() !== t0) { try { step(); stepNormal(); } catch (e) { console.warn('[AFK-kurt-hunt] tick', e); } }
      return r;
    };
  }

  
  if (typeof W.enemyAttackChooseVictim === 'function') {
    var oChoose = W.enemyAttackChooseVictim;
    W.enemyAttackChooseVictim = function (mob, idx) {
      try {
        if (mob && mob._afkKurt && Math.random() < 0.7) {
          var p = P(), rs = royals(true);
          if (rs.length) {
            var t = rs[Math.floor(Math.random() * rs.length)];
            try { if (typeof playMobAttack === 'function') playMobAttack(mob); } catch (e) {}
            if (t === p) { enemyPhysicalAttack(mob, idx, 0, null, null, true); return; }
            enemyAttackAlly(mob, t, true); return;
          }
        }
      } catch (e) {}
      return oChoose.apply(this, arguments);
    };
  }
  
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) {
    if (!mob || !mob._afkKurt || !ent) return 1;
    var m = ent.cls === 'royal' ? TUNE.royalMult : 1, p = P();
    if (p && Date.now() < (Number(p.afkKurtGuardUntil) || 0)) m *= 0.7;
    return m;
  });
  
  var hooked = false;
  var hookDmg = function () {
    var C = W.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function') return; hooked = true;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var v = o.apply(this, arguments);
      try {
        if (v > 0 && target && target._afkKurt) {
          var kind = opt && opt.kind;
          if (!target._armorBroken) { if (kind === 'magic') v = Math.floor(v * 0.6); }
          else if (kind === 'melee' || kind === 'ranged') v = Math.floor(v * 1.2);
        }
      } catch (e) {}
      return v;
    };
  };
  hookDmg(); W.addEventListener('load', hookDmg);

  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mapState.mobs ? mapState.mobs[idx] : null;
      var r = oKill.apply(this, arguments);
      try {
        if (m && m._dead && m._afkKurt === 'hunt' && !m._kurtPaid) {
          m._kurtPaid = true;
          var L = m._kurtL || 30, got = [];
          gainItem(ORDER, 1, true, true); got.push(DB.items[ORDER].n);
          var br = L < 40 ? 0.10 : L < 80 ? 0.25 : 0.5;
          if (DB.items[BOX] && Math.random() < br) { gainItem(BOX, 1, true, true); got.push(DB.items[BOX].n); }
          GEAR.forEach(function (id) { if (DB.items[id] && Math.random() < 0.02) { gainItem(id, 1, true, true); got.push(DB.items[id].n); } });
          sys('<span class="text-amber-300">\u514b\u7279\u7559\u4e0b\u4e86\uff1a' + got.join('\u3001') + '</span>');
          end('kill');
        }
      } catch (e) { console.warn('[AFK-kurt-hunt] kill', e); }
      return r;
    };
  }

  
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uid) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid; });
      if (it && it.id === SCROLL && !it.lock) {
        if ((Number(it.cnt) || 1) > 1) it.cnt = (Number(it.cnt) || 1) - 1; else p.inv.splice(p.inv.indexOf(it), 1);
        p.afkKurtGuardUntil = Date.now() + 30 * 60 * 1000;
        sys('<span class="text-amber-300 font-bold">\u7d05\u7345\u7d0b\u7ae0\u4eae\u4e86\u8d77\u4f86\u2014\u201430 \u5206\u9418\u5167\uff0c\u5168\u968a\u53d7\u5230\u514b\u7279\u7684\u50b7\u5bb3 \u221230%\u3002</span>');
        try { renderTabs(); updateUI(); saveGame(); } catch (e) {}
        try { if (typeof closeModal === 'function') closeModal(); } catch (e) {}
        return;
      }
      return oUse.apply(this, arguments);
    };
  }

  
  var cnt = function (id) { var p = P(); return p ? (p.inv || []).filter(function (x) { return x && x.id === id && !x.lock; }).reduce(function (n, x) { return n + (Number(x.cnt) || 1); }, 0) : 0; };
  var take = function (id, n) { var p = P(); (p.inv || []).filter(function (x) { return x && x.id === id && !x.lock; }).forEach(function (x) { if (n <= 0) return; var c = Number(x.cnt) || 1, q = Math.min(c, n); n -= q; if (c - q > 0) x.cnt = c - q; else p.inv.splice(p.inv.indexOf(x), 1); }); };
  var EXCH = { scroll: [10, SCROLL], helm: [50, HELM] };
  var exchange = function (k) {
    var x = Object.prototype.hasOwnProperty.call(EXCH, k) ? EXCH[k] : null; if (!x) return '\u4e0d\u80fd\u514c\u63db\u3002';   
    if (cnt(ORDER) < x[0]) return '\u9700\u8981\u9ed1\u9a0e\u58eb\u5718\u7684\u8ffd\u6bba\u4ee4 ' + x[0] + ' \u5f35\uff08\u76ee\u524d ' + cnt(ORDER) + ' \u5f35\uff09\u3002';
    take(ORDER, x[0]); gainItem(x[1], 1, true, true);
    sys('<span class="text-amber-300">\u7518\u7279\u6536\u4e0b\u4e86 ' + x[0] + ' \u5f35\u8ffd\u6bba\u4ee4\uff0c\u4ea4\u7d66\u4f60\u300c' + DB.items[x[1]].n + '\u300d\u3002</span>');
    try { renderTabs(); saveGame(); } catch (e) {}
    return null;
  };
  var gunterHtml = function () {
    var n = cnt(ORDER), st = stats(), p = P();
    var cd = p ? Math.max(0, (Number(p.afkKurtCd) || 0) - Date.now()) : 0;
    return '<div id="afk-kurt-gunter" class="mt-3 p-2 rounded border border-red-900 bg-slate-900/60 text-sm">'
      + '<div class="font-bold text-red-300">\u2694 \u514b\u7279\u7684\u8ffd\u6bba\u4ee4</div>'
      + '<div class="text-slate-300 text-xs mt-1">\u300c\u514b\u7279\u90a3\u50a2\u4f19\u9084\u5728\u8ffd\u6bba\u738b\u65cf\u7684\u8840\u8108\u2026\u2026\u628a\u4ed6\u8eab\u4e0a\u7684\u8ffd\u6bba\u4ee4\u5e36\u56de\u4f86\uff0c\u6211\u66ff\u4f60\u63db\u9ede\u6771\u897f\u3002\u300d</div>'
      + '<div class="text-xs text-slate-400 mt-1">\u6301\u6709\u8ffd\u6bba\u4ee4 ' + n + ' \u5f35\uff5c\u9047\u5230 ' + (st.met || 0) + ' \u6b21\u3001\u6253\u5012 ' + (st.kills || 0) + ' \u6b21\u3001\u738b\u65cf\u5012\u4e0b ' + (st.fails || 0) + ' \u6b21'
      + (hunt ? '\uff5c<span class="text-red-300">\u8ffd\u6bba\u4e2d</span>' : cd ? '\uff5c\u51b7\u537b\u9084\u6709 ' + Math.ceil(cd / 60000) + ' \u5206\u9418' : '') + '</div>'
      + '<div class="flex gap-2 mt-2"><button type="button" class="btn flex-1 text-xs" data-kurt="scroll"' + (n >= 10 ? '' : ' disabled') + '>10 \u5f35 \u2192 \u7d05\u7345\u738b\u7684\u5b88\u8b77</button>'
      + '<button type="button" class="btn flex-1 text-xs" data-kurt="helm"' + (n >= 50 ? '' : ' disabled') + '>50 \u5f35 \u2192 \u514b\u7279\u7684\u725b\u89d2\u982d\u76d4</button></div></div>';
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try {
        if (npcId === 'npc_gunter') {
          var div = document.getElementById('interaction-content'); if (!div) return r;
          var old = div.querySelector('#afk-kurt-gunter'); if (old) old.remove();
          var box = document.createElement('div'); box.innerHTML = gunterHtml(); div.appendChild(box.firstChild);
          if (!div.__afkKurtBound) {
            div.__afkKurtBound = true;
            div.addEventListener('click', function (ev) {
              var b = ev.target.closest('#afk-kurt-gunter [data-kurt]'); if (!b || b.disabled) return;
              var err = exchange(b.getAttribute('data-kurt')); if (err) sys('<span class="text-red-400">' + esc(err) + '</span>');
              var cur = div.querySelector('#afk-kurt-gunter'); if (cur) { var nb = document.createElement('div'); nb.innerHTML = gunterHtml(); cur.replaceWith(nb.firstChild); }
            });
          }
        }
      } catch (e) { console.warn('[AFK-kurt-hunt] gunter', e); }
      return r;
    };
  }

  W.__afkKurtHunt = { RATE: RATE, CD_MS: CD_MS, DUR: DUR, LV_MIN: LV_MIN, okMap: okMap, levelFor: levelFor, mapLv: mapLv, buildKurt: buildKurt, royals: royals,
    hunt: function () { return hunt; }, start: start, end: end, canTrigger: canTrigger, exchange: exchange, step: step, stats: stats, ORDER: ORDER, SCROLL: SCROLL, HELM: HELM };
})();

}catch(e){try{console.error("[pack] afk-kurt-hunt.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items || !DB.mobs || typeof TRIAL_Q === 'undefined') { console.warn('[AFK-lore-kit] \u7f3a\u5c11\u4efb\u52d9\u7cfb\u7d71\uff0c\u7565\u904e'); return; }
  var CLASSES = ['knight', 'mage', 'elf', 'dark', 'illusion', 'warrior', 'dragon', 'royal'];
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };   
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var clog = function (h, c) { try { if (typeof logCombat === 'function' && !S().ff) logCombat(h, c || 'enemy'); } catch (e) {} };

  
  var addItem = function (id, def) {
    if (DB.items[id]) return DB.items[id];
    var d = Object.assign({ p: 0, gachaWeight: 0, weight: 0 }, def);
    DB.items[id] = d;
    return d;
  };
  var GET = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
  var aliasAnim = function (n, src) {
    try {
      var names = GET('MOB_ANIM_NAMES'); if (!names || !names.has(src)) return false;
      var target = (typeof MOB_ANIM_ALIAS !== 'undefined' && MOB_ANIM_ALIAS[src]) || src;
      if (typeof MOB_ANIM_ALIAS !== 'undefined') MOB_ANIM_ALIAS[n] = target;
      ['MOB_ANIM_NAMES', 'MOB_ANIM_BAKED_SHADOW', 'MOB_SHADOW_TINT', 'MOB_ANIM_BIG', 'MOB_ANIM_SMALL', 'MOB_ANIM_SPRITE_SHADOW', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_8DIR'].map(GET).forEach(function (s) { if (s && s.has && s.has(src)) s.add(n); });
      ['MOB_ANIM_SKILL_FX', 'MOB_YLIFT', 'MOB_ANIM_DEATH_FX', 'BOSS_ENTRANCE_FX', 'MOB_HURT_SFX', 'MOB_KILL_SFX', 'MOB_ATTACK_SFX'].map(GET).forEach(function (o) { if (o && o[src] != null && o[n] == null) o[n] = o[src]; });
      return true;
    } catch (e) { return false; }
  };
  var addMob = function (id, def, animFrom) {
    if (!DB.mobs[id]) DB.mobs[id] = def;
    var src = animFrom && Object.keys(DB.mobs).map(function (k) { return DB.mobs[k]; }).filter(function (m) { return m && m.n === animFrom; })[0];
    if (src && !DB.mobs[id].img && src.img) DB.mobs[id].img = src.img;
    if (animFrom) aliasAnim(DB.mobs[id].n, animFrom);
    return DB.mobs[id];
  };

  
  var sets = [];
  var defineSet = function (s) { sets.push(s); };
  var countOf = function (p, ids) { var n = 0; Object.keys((p && p.eq) || {}).forEach(function (k) { var it = p.eq[k]; if (it && ids.indexOf(it.id) >= 0) n++; }); return n; };
  var bonusOf = function (p) {
    var out = {};
    sets.forEach(function (s) { var n = countOf(p, s.ids); s.tiers.forEach(function (t) { if (n >= t[0]) Object.keys(t[1]).forEach(function (k) { out[k] = (out[k] || 0) + t[1][k]; }); }); });
    return out;
  };
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) { var b = bonusOf(p); if (b.mhp) p.mhp = (p.mhp || 0) + b.mhp; if (b.mmp) p.mmp = (p.mmp || 0) + b.mmp; });
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try { var p = P(); if (p && p.d && sets.length) { var b = bonusOf(p); ['extraDmg', 'extraHit', 'mr', 'dr', 'er', 'hpR', 'mpR'].forEach(function (k) { if (b[k]) p.d[k] = (p.d[k] || 0) + b[k]; }); if (b.ac) p.d.ac = (p.d.ac || 0) - b.ac; if (b.mdmg) p.d.magicDmg = (p.d.magicDmg || 0) + b.mdmg; } } catch (e) {}
      return r;
    };
  }

  
  var LINES = {}, KEYS = {};   
  var keyOf = function (line, i, cls) { return 'afkL_' + line.id + '_' + (i + 1) + '_' + cls; };
  var prevDone = function (line, i, p) { return i === 0 || trialQStateFor(p, keyOf(line, i - 1, QC(p))) === 2; };
  var defineLine = function (line) {
    LINES[line.id] = line;
    line.chapters.forEach(function (ch, i) {
      ch.reqs.forEach(function (q) {
        addItem(q.id, { n: q.n, type: 'etc', c: 'text-amber-300', img: q.img || 'assets/icons/items/\u53e4\u4ee3\u7684\u5377\u8ef8.png', noUse: true, noSell: true, questItem: true,
          d: q.d + '\uff08\u5287\u60c5\u300c' + line.name + '\u300d\u7b2c ' + (i + 1) + ' \u7ae0\u4efb\u52d9\u9053\u5177\uff09' });
        try { if (typeof WH_NO_STORE !== 'undefined' && WH_NO_STORE.indexOf(q.id) < 0) WH_NO_STORE.push(q.id); } catch (e) {}
        try { if (typeof TRIAL_ITEM_CLASS !== 'undefined') TRIAL_ITEM_CLASS[q.id] = CLASSES.slice(); } catch (e) {}
        try { if (typeof MOB_DROPS !== 'undefined') (q.mobs || []).forEach(function (mn) { MOB_DROPS[mn] = MOB_DROPS[mn] || []; if (!MOB_DROPS[mn].some(function (x) { return x[0] === q.id; })) MOB_DROPS[mn].push([q.id, 1]); }); } catch (e) {}
      });
      CLASSES.forEach(function (cls) {
        var k = keyOf(line, i, cls); KEYS[k] = { line: line, i: i };
        if (TRIAL_Q[k]) return;
        var rw = ((ch.rewards && ch.rewards.all) || []).concat((ch.rewards && ch.rewards[cls]) || []).filter(function (id) { return !!DB.items[id]; });
        TRIAL_Q[k] = { cls: cls, lv: ch.lv, npc: line.hostN, reqs: ch.reqs.map(function (q) { return [q.id, q.need]; }), rewards: rw, afkLore: line.id };
        ch.reqs.forEach(function (q) { try { var L = (TRIAL_ITEM_Q[q.id] = TRIAL_ITEM_Q[q.id] || []); if (L.indexOf(k) < 0) L.push(k); } catch (e) {} });
      });
    });
    var rr = 'afkLoreRender_' + line.id;
    W[rr] = function (div) { render(line, div); };
    return line;
  };
  
  
  
  var CSS_ID = 'afk-lore-css';
  var ensureCss = function () {
    if (document.getElementById(CSS_ID)) return;
    var st = document.createElement('style'); st.id = CSS_ID;
    st.textContent = [
      '.alq{margin-top:12px;padding:12px 12px 4px;border:1px solid #6b4e36;border-radius:6px;background-image:linear-gradient(180deg,rgba(74,54,40,.45),rgba(40,39,48,0) 120px);box-shadow:inset 0 1px rgba(222,176,112,.12)}',
      '.alq-head{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;padding:0 2px 9px;margin-bottom:10px;border-bottom:1px solid #594638}',
      '.alq-title{font-size:15px;font-weight:bold;line-height:1.3;color:#e7d2a7;text-shadow:1px 1px 0 #000,0 0 6px rgba(177,132,84,.35)}',
      '.alq-sum{margin-left:auto;font-size:13px;font-weight:bold;color:#cdb991;padding:2px 10px;border:1px solid #6e5845;border-radius:999px;background:#1d1b20;white-space:nowrap}',
      '.alq-intro{font-size:14px;line-height:1.7;color:#dcd0bb;padding:8px 12px;margin-bottom:10px;border-left:3px solid #8d6846;border-radius:0 4px 4px 0;background:rgba(0,0,0,.2)}',
      '.alq-ch{margin-bottom:10px;padding:12px 14px;border:1px solid #514138;border-radius:6px;background-image:linear-gradient(180deg,#2e2c35,#222027);box-shadow:inset 3px 0 0 var(--alq-acc,#8d6846),inset 0 1px rgba(222,176,112,.06)}',
      '.alq-ch.s-done{--alq-acc:#3f8a5f}.alq-ch.s-ready{--alq-acc:#34d399;border-color:#2f6b4a}.alq-ch.s-active{--alq-acc:#d4943f}.alq-ch.s-lock{--alq-acc:#4b4540}.alq-ch.s-lv{--alq-acc:#9b2c2c}',
      '.alq-ch.s-lock .alq-cht{color:#a59a8c}.alq-ch.s-lock .alq-story{color:#b3a999}',
      '.alq-chh{display:flex;align-items:center;flex-wrap:wrap;gap:4px 10px}',
      '.alq-no{font-size:12px;font-weight:bold;color:#e7d2a7;padding:1px 8px;border:1px solid #8d6846;border-radius:3px;background:linear-gradient(180deg,#3a2e27,#211d20);white-space:nowrap}',
      '.alq-cht{font-size:14px;font-weight:bold;line-height:1.35;color:#f1d9a6;text-shadow:1px 1px 0 #000}',
      '.alq-lv{font-size:13px;font-weight:bold;color:#a8998a;white-space:nowrap}',
      '.alq-badge{margin-left:auto;font-size:13px;font-weight:bold;padding:2px 10px;border:1px solid;border-radius:999px;white-space:nowrap}',
      '.alq-badge.s-done{color:#7ee2a8;border-color:#2f6b4a;background:rgba(16,64,40,.5)}',
      '.alq-badge.s-ready{color:#bbf7d0;border-color:#34d399;background:rgba(6,95,70,.55);box-shadow:0 0 8px rgba(52,211,153,.35)}',
      '.alq-badge.s-active{color:#fcd38a;border-color:#a8742f;background:rgba(120,72,20,.4)}',
      '.alq-badge.s-new{color:#e7d2a7;border-color:#8d6846;background:rgba(80,58,40,.4)}',
      '.alq-badge.s-lock{color:#9c958c;border-color:#4b4540;background:rgba(30,29,33,.7)}',
      '.alq-badge.s-lv{color:#fca5a5;border-color:#7f1d1d;background:rgba(80,20,20,.4)}',
      '.alq-story{font-size:14px;line-height:1.7;color:#ddd3c3;margin:8px 0 8px}',
      '.alq-meta{font-size:13px;line-height:1.6;color:#a8998a;margin-bottom:4px}',
      '.alq-meta b{color:#cdb991;font-weight:bold}',
      '.alq-row{display:flex;align-items:flex-start;gap:8px;margin-top:8px}',
      '.alq-lab{flex:0 0 auto;font-size:13px;color:#a8998a;line-height:40px;white-space:nowrap}',
      '.alq-items{display:flex;flex-wrap:wrap;gap:6px 16px;min-width:0}',
      '.alq-it{display:flex;align-items:center;gap:8px;min-width:0}',
      '.alq-ic{width:40px;height:40px;flex:0 0 40px;display:flex;align-items:center;justify-content:center;background:#17161a;border:1px solid #6e5845;border-radius:4px;box-shadow:inset 0 0 0 1px #0d0c0f}',
      '.alq-ic img{width:34px;height:34px;object-fit:contain;pointer-events:none}',
      '.alq-itx{display:flex;flex-direction:column;min-width:0;line-height:1.3}',
      '.alq-in{font-size:14px;font-weight:bold}',
      '.alq-cnt{font-size:13px;font-weight:bold;color:#cfc6b8}',
      '.alq-cnt .ok{color:#4ade80}.alq-cnt .no{color:#f87171}',
      '.alq-sub{font-size:12px;color:#8f877d;font-weight:normal}',
      '.alq-act{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:12px;padding-top:10px;border-top:1px dashed #4a3c32}',
      '.alq-act .btn{font-size:14px}',
      '.alq-note{font-size:13px;line-height:1.6;color:#8f877d}',
      '.alq-warn{font-size:13px;line-height:1.6;color:#f87171}',
      '.alq-ext{margin-top:8px}',
      '.alq-ext>div{padding:8px 10px!important;background:rgba(0,0,0,.18)}',
      '.alq-ext .text-xs{font-size:13px;line-height:1.6}',
      '.alq-more{margin-top:6px}',
      '.alq-more>summary{cursor:pointer;list-style:none;display:inline-block;font-size:13px;color:#a8998a;padding:1px 0;user-select:none}',
      '.alq-more>summary::-webkit-details-marker{display:none}',
      '.alq-more>summary::before{content:"\u25b8 ";color:#8d6846}.alq-more[open]>summary::before{content:"\u25be "}',
      '.alq-more>summary:hover{color:#e7d2a7}',
      '.alq-outro{font-size:14px;line-height:1.7;color:#f0c4f5;padding:10px 12px;margin-bottom:10px;border:1px solid #6b3f6e;border-radius:6px;background:rgba(60,24,64,.25)}',
      '@media (max-width:640px){.alq{padding:10px 8px 2px}.alq-ch{padding:10px 10px}.alq-ic{width:36px;height:36px;flex-basis:36px}.alq-ic img{width:30px;height:30px}.alq-lab{line-height:36px}.alq-items{gap:6px 12px}.alq-badge{margin-left:0}}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  };
  var iconOf = function (id) { var d = DB.items[id]; if (!d) return ''; try { return typeof getIconUrl === 'function' ? getIconUrl(d) : (d.img || ''); } catch (e) { return d.img || ''; } };
  var colorOf = function (id) { try { return typeof getItemColor === 'function' ? getItemColor({ id: id }) : 'text-amber-200'; } catch (e) { return 'text-amber-200'; } };
  var chip = function (id, name, cls, cnt, sub, tag) {   
    var img = id === 'gold' ? 'assets/icons/items/\u91d1\u5e63.png' : iconOf(id);
    return '<div class="alq-it"><div class="alq-ic' + (id !== 'gold' && DB.items[id] ? ' tip-host" data-tip-id="' + esc(id) + '"' : '"') + '>'
      + (img ? '<img src="' + esc(img) + '" onerror="this.style.display=\'none\'" alt="">' : '') + '</div>'
      + '<div class="alq-itx"><span class="alq-in ' + cls + '">' + esc(name) + (tag || '') + '</span>' + (cnt ? '<span class="alq-cnt">' + cnt + '</span>' : '') + (sub ? '<span class="alq-sub">' + sub + '</span>' : '') + '</div></div>';
  };
  var row = function (lab, inner) { return inner ? '<div class="alq-row"><span class="alq-lab">' + lab + '</span><div class="alq-items">' + inner + '</div></div>' : ''; };
  
  var extOf = function (k, rr) {
    var out = { blocks: '', anc: {} };
    if (typeof trialQHTML !== 'function') return out;
    var raw = '';
    try { raw = trialQHTML(k, rr) || ''; } catch (e) { return out; }
    if (!raw) return out;
    try {
      var t = document.createElement('div'); t.innerHTML = raw;
      var root = t.firstElementChild; if (!root) return out;
      Array.prototype.forEach.call(root.querySelectorAll('b.text-sky-300'), function (b) { var n = b.nextElementSibling; if (n && n.classList.contains('c-ancient')) out.anc[b.textContent] = n.outerHTML; });
      Array.prototype.forEach.call(root.children, function (c) { if (/\u6279\u6b21\u514c\u63db|\u591a\u51fa\u4f86\u7684\u6750\u6599\u53ef\u4ee5\u518d\u63db/.test(c.textContent)) out.blocks += c.outerHTML.replace(/\u8a66\u7149/g, '\u4efb\u52d9'); });
    } catch (e) {}
    return out;
  };
  var STN = { done: '\u5df2\u5b8c\u6210', ready: '\u53ef\u4ea4\u4ed8', active: '\u9032\u884c\u4e2d', 'new': '\u672a\u63a5\u53d6', lock: '\u672a\u89e3\u9396', lv: '\u7b49\u7d1a\u4e0d\u8db3' };
  var html = function (line, p) {
    ensureCss();
    var rr = 'afkLoreRender_' + line.id, n = line.chapters.length;
    var done = line.chapters.filter(function (ch, i) { return trialQStateFor(p, keyOf(line, i, QC(p))) === 2; }).length;
    var h = '<div id="afk-lore-' + line.id + '" class="alq"><div class="alq-head"><span class="alq-title">\ud83d\udcdc \u5287\u60c5\u300c' + esc(line.name) + '\u300d</span><span class="alq-sum">\u5df2\u5b8c\u6210 ' + done + '\uff0f' + n + ' \u7ae0</span></div>'
      + (line.intro ? '<div class="alq-intro">' + line.intro + '</div>' : '');
    line.chapters.forEach(function (ch, i) {
      var k = keyOf(line, i, QC(p)), st = trialQStateFor(p, k), c = TRIAL_Q[k] || { reqs: [], rewards: [] };
      var reqs = c.reqs || [], have = function (id) { return typeof questCountId === 'function' ? questCountId(id) : 0; };
      var ok = reqs.every(function (r) { return have(r[0]) >= r[1]; });
      var s = st === 2 ? 'done' : !prevDone(line, i, p) ? 'lock' : (p.lv || 1) < ch.lv ? 'lv' : st === 0 ? 'new' : ok ? 'ready' : 'active';
      var ext = (s === 'done' || s === 'ready' || s === 'active') ? extOf(k, rr) : { blocks: '', anc: {} };
      var mobs = []; (ch.reqs || []).forEach(function (q) { (q.mobs || []).forEach(function (m) { if (mobs.indexOf(m) < 0) mobs.push(m); }); });
      var reqH = reqs.map(function (r) {
        var d = DB.items[r[0]] || {}, hv = have(r[0]), lk = 0;
        if (hv < r[1] && typeof lockedCountId === 'function') { try { lk = lockedCountId(r[0]); } catch (e) {} }
        return chip(r[0], d.n || r[0], 'text-amber-200', '<span class="' + (hv >= r[1] ? 'ok' : 'no') + '">' + Math.min(hv, r[1]) + '</span>/' + r[1], lk > 0 ? '\u53e6 ' + lk + ' \u500b\u5df2\u4e0a\u9396\u4e0d\u8a08' : '');
      }).join('');
      var rwH = (c.rewards || []).map(function (id) { var d = DB.items[id] || {}; return chip(id, d.n || id, colorOf(id), '', '', ext.anc[d.n] || ''); }).join('');
      var firstH = (ch.first || []).map(function (x) { return chip(x[0], x[0] === 'gold' ? '\u91d1\u5e63' : (DB.items[x[0]] || {}).n, x[0] === 'gold' ? 'text-yellow-300' : colorOf(x[0]), '×' + Number(x[1]).toLocaleString()); }).join('');
      var body = '<div class="alq-story">' + ch.story + '</div>'
        + '<div class="alq-meta">\u5730\u9ede\uff1a<b>' + esc(ch.map) + '</b>' + (mobs.length ? '\uff08' + mobs.map(esc).join('\u3001') + '\uff09' : '') + '</div>'
        + row('\u9700\u6c42\uff1a', reqH) + row('\u734e\u52f5\uff1a', rwH) + row('\u9996\u6b21\u53e6\u9001\uff1a', firstH);
      h += '<div class="alq-ch s-' + s + '"><div class="alq-chh"><span class="alq-no">' + esc(line.name) + ' ' + (i + 1) + '\uff0f' + n + '</span><span class="alq-cht">' + esc(ch.title) + '</span><span class="alq-lv">Lv' + ch.lv + '</span><span class="alq-badge s-' + s + '">' + STN[s] + '</span></div>';
      if (s === 'done') h += '<details class="alq-more"><summary>\u56de\u9867\u9019\u4e00\u7ae0</summary>' + body + '</details>' + (ext.blocks ? '<div class="alq-ext">' + ext.blocks + '</div>' : '');
      else {
        h += body + '<div class="alq-act">';
        if (s === 'lock') h += '<span class="alq-note">\u5b8c\u6210\u300c' + esc(line.chapters[i - 1].title) + '\u300d\u5f8c\u624d\u80fd\u63a5\u53d6\u3002</span>';
        else if (s === 'lv') h += '<span class="alq-warn">\u9700\u8981\u7b49\u7d1a ' + ch.lv + ' \u4ee5\u4e0a\u624d\u80fd\u63a5\u53d6\u6b64\u4efb\u52d9\u3002</span>';
        else if (s === 'new') h += '<button class="btn bg-amber-800 hover:bg-amber-700 py-2 px-4 font-bold" onclick="trialQAccept(\'' + k + '\',\'' + rr + '\')">\u63a5\u53d6\u4efb\u52d9</button><span class="alq-note">\u63a5\u53d6\u5f8c\u64ca\u6bba\u6307\u5b9a\u602a\u7269 100% \u6389\u843d\u30fb\u7121\u6cd5\u5b58\u5165\u5009\u5eab\u30fb\u9054\u9700\u6c42\u6578\u91cf\u5373\u505c\u6b62\u6389\u843d</span>';
        else if (s === 'ready') h += '<button class="btn bg-emerald-800 hover:bg-emerald-700 py-2 px-4 font-bold" onclick="trialQComplete(\'' + k + '\',\'' + rr + '\')">\u4ea4\u4ed8\u4efb\u52d9\uff08\u7372\u5f97\u5168\u90e8\u734e\u52f5\uff09</button>';
        else h += '<span class="alq-warn">\u5c1a\u672a\u5099\u9f4a\u3002</span><span class="alq-note">\u64ca\u6bba\u6307\u5b9a\u602a\u7269\u5fc5\u5b9a\u6389\u843d\uff0c\u96c6\u6eff\u70ba\u6b62' + (reqs.some(function (r) { return have(r[0]) < r[1] && typeof lockedCountId === 'function' && lockedCountId(r[0]) > 0; }) ? '\uff08\u6709\u9053\u5177\u5df2\u4e0a\u9396\u30fb\u89e3\u9396\u5f8c\u624d\u6703\u5217\u5165\u8a08\u6578\uff09' : '') + '</span>';
        h += '</div>' + (ext.blocks ? '<div class="alq-ext">' + ext.blocks + '</div>' : '');
      }
      h += '</div>';
    });
    if (line.outro && done === n) h += '<div class="alq-outro">' + line.outro + '</div>';
    return h + '</div>';
  };
  var render = function (line, div) {
    var p = P(); if (!p || !div) return;
    var old = div.querySelector('#afk-lore-' + line.id), box = document.createElement('div'); box.innerHTML = html(line, p);
    if (old) old.replaceWith(box.firstChild); else div.appendChild(box.firstChild);
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try {
        var div = document.getElementById('interaction-content'); if (!div) return r;
        Object.keys(LINES).forEach(function (id) { var L = LINES[id]; if ((L.hostIds || []).indexOf(npcId) >= 0) { if (L.own === npcId && !div.querySelector('#afk-lore-' + id)) div.innerHTML = ''; render(L, div); } });
      } catch (e) { console.warn('[AFK-lore-kit] ui', e); }
      return r;
    };
  }
  
  
  (W.__afkQGates = W.__afkQGates || []).push(function (key, p) { var x = KEYS[key]; return x && p && !prevDone(x.line, x.i, p) ? x.line.hostN + '\uff1a\u5148\u628a\u300c' + x.line.chapters[x.i - 1].title + '\u300d\u7684\u4e8b\u8fa6\u5b8c\u3002' : ''; });
  var allyWhy = function (list, slotN, key) {
    var ctx = null; try { ctx = typeof _allyManagerSource === 'function' ? _allyManagerSource(slotN, false) : null; } catch (e) {}
    if (!ctx || !ctx.source) return '';
    var name = (ctx.ally && (ctx.ally._allyName || ctx.ally.name)) || '\u968a\u54e1';
    for (var i = 0; i < (list || []).length; i++) { var r = ''; try { r = list[i](key, ctx.source) || ''; } catch (e) {} if (r) return name + '\uff1a' + r; }
    return '';
  };
  var wrapAlly = function (fn, listName) {
    var o = W[fn]; if (typeof o !== 'function' || o.__afkGate) return;
    var f = function (slotN, key) { var why = allyWhy(W[listName], slotN, key); if (why) { sys('<span class="text-amber-300">' + esc(why) + '</span>'); try { W.alert('\u9084\u4e0d\u80fd\u66ff\u968a\u54e1' + (listName === '__afkQGates' ? '\u63a5\u53d6' : '\u4ea4\u4ed8') + '\uff1a' + why); } catch (e) {} return; } return o.apply(this, arguments); };
    f.__afkGate = true; W[fn] = f; try { (0, eval)(fn + ' = window.' + fn); } catch (e) {}
  };
  var hookAlly = function () { wrapAlly('allyAcceptTrialQuest', '__afkQGates'); wrapAlly('allyCompleteTrialQuest', '__afkQDoneGates'); };
  hookAlly(); W.addEventListener('load', hookAlly);
  if (typeof W.trialQAccept === 'function') {
    var oAcc = W.trialQAccept;
    W.trialQAccept = function (key) {
      var x = KEYS[key], p = P();
      if (x && p && !prevDone(x.line, x.i, p)) { sys('<span class="text-amber-300">' + esc(x.line.hostN) + '\uff1a\u5148\u628a\u300c' + esc(x.line.chapters[x.i - 1].title) + '\u300d\u7684\u4e8b\u8fa6\u5b8c\u3002</span>'); return; }
      return oAcc.apply(this, arguments);
    };
  }
  if (typeof W.trialQComplete === 'function') {
    var oDone = W.trialQComplete;
    W.trialQComplete = function (key) {
      var x = KEYS[key], before = x ? trialQState(key) : 0;
      var r = oDone.apply(this, arguments);
      try {
        if (x && before === 1 && trialQState(key) === 2) {
          var ch = x.line.chapters[x.i], got = [];
          (ch.first || []).forEach(function (f) { if (f[0] === 'gold') { player.gold = (Number(player.gold) || 0) + f[1]; got.push('\u91d1\u5e63 ×' + Number(f[1]).toLocaleString()); } else if (DB.items[f[0]]) { gainItem(f[0], f[1], true, true); got.push(DB.items[f[0]].n + ' ×' + f[1]); } });
          if (got.length) sys('<span class="text-amber-200">' + esc(x.line.hostN) + '\u53e6\u5916\u4ea4\u7d66\u4f60\uff1a' + got.join('\u3001') + '</span>');
          if (typeof ch.onDone === 'function') ch.onDone(player);
          try { saveGame(); } catch (e) {}
        }
      } catch (e) { console.warn('[AFK-lore-kit] done', e); }
      return r;
    };
  }
  var addNpc = function (town, def, spr, pos) {
    try {
      var t = DB.towns[town]; if (!t) return;
      t.npcs = t.npcs || []; if (!t.npcs.some(function (n) { return n.id === def.id; })) t.npcs.push(def);
      if (spr && typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[def.id]) NPC_SPR_FIXED[def.id] = spr;
      if (pos && typeof TOWN_NPC_POS_OVERRIDE !== 'undefined') (TOWN_NPC_POS_OVERRIDE[town] = TOWN_NPC_POS_OVERRIDE[town] || {})[def.id] = pos;
    } catch (e) {}
  };

  
  var party = function () { var p = P(); if (!p) return []; var out = []; if (!p.dead) out.push(p); GiranPartyView.combatAllies(p).forEach(function (a) { if (a && !a._downed && (a.curHp || 0) > 0) out.push(a); }); return out; };
  var hurt = function (t, dmg, trueDmg, source) {
    var p = P(); if (!t || !(dmg > 0)) return 0;
    if (trueDmg !== false && typeof W.__afkTrueCut === 'function') dmg = W.__afkTrueCut(t, dmg);
    if (typeof W.__afkIncomingMod === 'function') { try { dmg = W.__afkIncomingMod(t, dmg); } catch (e) {} }   
    dmg = Math.max(1, Math.floor(dmg));
    if (t === p) { p.hp -= dmg; if (p.hp <= 0 && !p.dead) { try { killPlayer(); } catch (e) {} } }
    else { t.curHp -= dmg; if (t.curHp <= 0) { t.curHp = 0; t._downed = true; t._reviveCd = 150; } }
    return dmg;
  };
  var place = function (idx, base, extra) {
    var o = Object.assign(JSON.parse(JSON.stringify(base)), extra || {});
    mapState.mobs[idx] = Object.assign(o, { curHp: o.hp, uid: uid(), _born: ++_mobBornSeq, _bornMs: Date.now(), _magCd: {}, justHit: false, st: newMobStatus() });
    try { if (typeof applySherineBuff === 'function') applySherineBuff(idx); } catch (e) {}
    var m = mapState.mobs[idx];
    try { if (m.hard && typeof initHardSkin === 'function') initHardSkin(m); } catch (e) {}
    return m;
  };
  var summon = function (id, n, extra) {
    var base = DB.mobs[id]; if (!base) return 0;
    var got = 0;
    for (var i = 0; i < n; i++) {
      var ms = mapState.mobs, j = -1;
      for (var q = 0; q < ms.length; q++) if (!ms[q] || ms[q]._dead) { j = q; break; }
      if (j < 0) break;
      if (place(j, base, Object.assign({ mobId: id }, extra || {}))) got++;
    }
    try { if (got && !S().ff) renderMobs(); } catch (e) {}
    return got;
  };
  var halted = function (m) { return !!(W.__afkHalted && W.__afkHalted(m)); };

  W.__afkLore = { questUI: { ensureCss: ensureCss, chip: chip, row: row, extOf: extOf, STN: STN, colorOf: colorOf }, CLASSES: CLASSES, defineLine: defineLine, lines: LINES, keyOf: keyOf, addItem: addItem, addMob: addMob, aliasAnim: aliasAnim, addNpc: addNpc,
    defineSet: defineSet, setBonus: bonusOf, render: render, html: html, esc: esc, sys: sys, clog: clog,
    boss: { party: party, hurt: hurt, place: place, summon: summon, halted: halted } };
})();

}catch(e){try{console.error("[pack] afk-lore-kit.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore;
  if (T && T.register) T.register({ id: 'loremain', name: '\u4e3b\u7dda\u5287\u60c5\u300c\u7d05\u7345\u4e4b\u8a93\u300d\u8207\u901a\u7ddd\u72af\u5eab\u5091', group: '\u904a\u6232\u5167\u5bb9',
    desc: '\u8aaa\u8a71\u4e4b\u5cf6\u7518\u7279\u767c\u6d3e\u7684\u738b\u65cf\u4e3b\u7dda Lv10\uff5e55\uff087 \u7ae0\uff0c\u734e\u52f5\u7d05\u7345\u5957\u88dd\uff09\uff1b\u8aaa\u8a71\u4e4b\u5cf6\u5468\u908a\uff0f\u5317\u5cf6\u6bcf 30 \u5206\u9418\u51fa\u73fe\u901a\u7ddd\u72af\u5eab\u5091' });
  if (T && !T.enabled('loremain')) return;
  if (!L) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };   
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var IC = function (p) { return 'assets/icons/' + p + '.png'; };

  
  var SET_TXT = '\u3010\u7d05\u7345\u5957\u88dd\u30112 \u4ef6\uff1a\u6700\u5927 HP +60\uff1b3 \u4ef6\uff1a\u518d \u984d\u5916\u547d\u4e2d +2\u3001\u9b54\u9632 +5\uff1b4 \u4ef6\uff1a\u518d \u984d\u5916\u50b7\u5bb3 +2\u3001\u6700\u5927 HP +80\u3002';
  var gear = {
    afk_lion_cloak: { n: '\u7d05\u7345\u898b\u7fd2\u62ab\u98a8', type: 'arm', slot: 'cloak', ac: 4, mr: 8, hpR: 3, safe: 6, req: 'all', img: IC('armors/\u4fdd\u8b77\u8005\u6597\u7bf7'), d: '\u675c\u514b\u2027\u5fb7\u6bd4\u5e74\u8f15\u6642\u7a7f\u904e\u7684\u898b\u7fd2\u9a0e\u58eb\u62ab\u98a8\uff0c\u7e61\u8457\u7d05\u9aee\u7345\u5b50\u3002AC 4\u3001\u9b54\u9632 +8\u3001HP \u81ea\u7136\u6062\u5fa9 +3\u3002' },
    afk_lion_badge: { n: '\u8840\u76df\u5fbd\u8a18', type: 'acc', slot: 'amulet', ac: 2, mr: 6, mhp: 80, extraHit: 1, safe: 5, req: 'all', img: IC('accessories/\u5b88\u8b77\u9805\u934a'), d: '\u4e94\u540d\u8a93\u7d04\u9a0e\u58eb\u7acb\u4e0b\u8840\u7684\u8a93\u7d04\u6642\u4f69\u6234\u7684\u5fbd\u8a18\u3002AC 2\u3001\u9b54\u9632 +6\u3001\u6700\u5927 HP +80\u3001\u984d\u5916\u547d\u4e2d +1\u3002' },
    afk_lion_gloves: { n: '\u6708\u5149\u9a0e\u58eb\u624b\u5957', type: 'arm', slot: 'gloves', ac: 4, extraHit: 3, er: 2, safe: 6, req: 'all', img: IC('armors/\u5f71\u5b50\u624b\u5957'), d: '\u7d72\u8389\u5b89\u7559\u7d66\u7279\u7f85\u65af\u7684\u624b\u5957\uff0c\u6eff\u6708\u6642\u6703\u5fae\u5fae\u767c\u5149\u3002AC 4\u3001\u984d\u5916\u547d\u4e2d +3\u3001\u8ff4\u907f +2\u3002' },
    afk_lion_ring: { n: '\u7d05\u7345\u738b\u7684\u6307\u74b0', type: 'acc', slot: 'ring', ac: 2, mr: 5, mhp: 100, extraDmg: 2, extraHit: 2, safe: 5, req: 'all', img: IC('accessories/\u54c8\u7dad\u6212\u6307'), d: '\u675c\u514b\u2027\u5fb7\u6bd4\u7684\u738b\u8005\u6307\u74b0\uff0c\u7279\u7f85\u65af\u628a\u5b83\u4ea4\u7d66\u4e86\u4e00\u8def\u4fdd\u8b77\u4ed6\u7684\u4eba\u3002AC 2\u3001\u9b54\u9632 +5\u3001\u6700\u5927 HP +100\u3001\u984d\u5916\u50b7\u5bb3 +2\u3001\u984d\u5916\u547d\u4e2d +2\u3002' },
    afk_lion_crown: { n: '\u7d05\u7345\u738b\u51a0', type: 'arm', slot: 'helm', ac: 5, mr: 10, mhp: 120, extraHit: 2, safe: 4, req: 'royal', img: IC('armors/\u9a0e\u58eb\u9762\u7532'), d: '\u4e9e\u4e01\u738b\u65cf\u7684\u738b\u51a0\u2014\u2014\u53ea\u6709\u771f\u6b63\u7684\u738b\u65cf\u6234\u5f97\u4e0a\u3002\u738b\u65cf\u5c08\u7528\uff1aAC 5\u3001\u9b54\u9632 +10\u3001\u6700\u5927 HP +120\u3001\u984d\u5916\u547d\u4e2d +2\u3002' }
  };
  Object.keys(gear).forEach(function (id) { var g = gear[id]; g.c = 'text-red-300'; g.p = 50000; if (id !== 'afk_lion_crown') g.d += SET_TXT; L.addItem(id, g); });
  L.defineSet({ name: '\u7d05\u7345\u5957\u88dd', ids: ['afk_lion_cloak', 'afk_lion_badge', 'afk_lion_gloves', 'afk_lion_ring'], tiers: [[2, { mhp: 60 }], [3, { extraHit: 2, mr: 5 }], [4, { extraDmg: 2, mhp: 80 }]] });
  var GUARD = DB.items.afk_kurt_guard ? 'afk_kurt_guard' : null;
  
  var LW = {
    afk_lion_sword: { src: 'wpn_longsword', n: '\u7d05\u7345\u738b\u7684\u907a\u528d', req: 'royal,knight,dragon', img: IC('weapons/\u5fa9\u4ec7\u4e4b\u528d'), st: { dmgS: 12, dmgL: 14, hit: 3, dmgBonus: 2 }, txt: '\u55ae\u624b\u528d\uff0c\u5c0f\uff0f\u5927\u50b7 12\uff0f14\u3001\u547d\u4e2d +3\u3001\u984d\u5916\u50b7\u5bb3 +2' },
    afk_lion_axe: { src: 'wpn_warrior_trial_axe', n: '\u7d05\u7345\u738b\u7684\u907a\u65a7', req: 'warrior', img: IC('weapons/\u5927\u5320\u7684\u65a7\u982d'), st: { dmgS: 16, dmgL: 16, hit: 2, dmgBonus: 2 }, txt: '\u55ae\u624b\u65a7\uff08\u53ef\u96d9\u6301\uff09\uff0c\u5c0f\uff0f\u5927\u50b7 16\uff0f16\u3001\u547d\u4e2d +2\u3001\u984d\u5916\u50b7\u5bb3 +2' },
    afk_lion_bow: { src: 'wpn_elfbow', n: '\u7d05\u7345\u738b\u7684\u907a\u5f13', req: 'elf', img: IC('weapons/\u5f13'), st: { dmgS: 3, dmgL: 3, hit: 3, dmgBonus: 2 }, txt: '\u5f13\uff0c\u5c0f\uff0f\u5927\u50b7 3\uff0f3\u3001\u547d\u4e2d +3\u3001\u984d\u5916\u50b7\u5bb3 +2' },
    afk_lion_wand: { src: 'wpn_crystalwand', n: '\u7d05\u7345\u738b\u7684\u907a\u6756', req: 'mage,illusion', img: IC('weapons/\u6a61\u6728\u9b54\u6cd5\u6756'), st: { dmgS: 2, dmgL: 2, hit: 0, mdmg: 2, magicHit: 2, mpR: 4 }, txt: '\u9b54\u6756\uff0c\u9b54\u6cd5\u50b7\u5bb3 +2\u3001\u9b54\u6cd5\u547d\u4e2d +2\u3001MP \u81ea\u7136\u6062\u5fa9 +4' },
    afk_lion_dual: { src: 'wpn_dual_silver', n: '\u7d05\u7345\u738b\u7684\u907a\u5203', req: 'dark', img: IC('weapons/\u5c16\u523a\u96d9\u5200'), st: { dmgS: 13, dmgL: 11, hit: 3, dmgBonus: 2 }, txt: '\u96d9\u5200\uff0c\u5c0f\uff0f\u5927\u50b7 13\uff0f11\u3001\u547d\u4e2d +3\u3001\u984d\u5916\u50b7\u5bb3 +2' }
  };
  var LW_CLS = { royal: 'afk_lion_sword', knight: 'afk_lion_sword', dragon: 'afk_lion_sword', warrior: 'afk_lion_axe', elf: 'afk_lion_bow', mage: 'afk_lion_wand', illusion: 'afk_lion_wand', dark: 'afk_lion_dual' };
  Object.keys(LW).forEach(function (id) {
    var w = LW[id], src = DB.items[w.src]; if (DB.items[id] || !src) return;
    var d = JSON.parse(JSON.stringify(src));
    ['legend', 'relic', 'procSkill', 'procRate', 'procRateBase', 'procRatePerEn', 'spellProc', 'p', 'd', 'mpR', 'mpROverSafe', 'mdmg', 'int', 'str', 'dex', 'con', 'wis', 'cha', 'gachaWeight', 'dmgBonus'].forEach(function (k) { delete d[k]; });
    L.addItem(id, Object.assign(d, { n: w.n, req: w.req, safe: 6, p: 50000, gachaWeight: 0, img: w.img, c: 'text-red-300',
      d: '\u675c\u514b\u2027\u5fb7\u6bd4\u8207\u7d05\u7345\u9a0e\u58eb\u5718\u7559\u4e0b\u7684\u6b66\u5668\uff0c\u7279\u7f85\u65af\u5728\u738b\u5b50\u6b78\u4f86\u90a3\u5929\u4ea4\u7d66\u4f60\u3002' + w.txt + '\u3002' }, w.st));
    try { if (typeof WEAPON_TAGS !== 'undefined' && WEAPON_TAGS[w.src] && !WEAPON_TAGS[id]) WEAPON_TAGS[id] = WEAPON_TAGS[w.src].slice ? WEAPON_TAGS[w.src].slice() : WEAPON_TAGS[w.src]; } catch (e) {}
  });
  var lwRewards = { all: ['afk_lion_ring'] };
  L.CLASSES.forEach(function (c) { lwRewards[c] = (c === 'royal' ? ['afk_lion_crown'] : []).concat(DB.items[LW_CLS[c]] ? [LW_CLS[c]] : []); });

  
  L.defineLine({
    id: 'redlion', name: '\u7d05\u7345\u4e4b\u8a93', hostIds: ['npc_gunter'], hostN: '\u7518\u7279',
    intro: '\u300c\u675c\u514b\u2027\u5fb7\u6bd4\u2014\u2014\u7d05\u9aee\u7684\u7345\u5b50\u2014\u2014\u662f\u6211\u9019\u8f29\u5b50\u552f\u4e00\u7684\u738b\u3002\u4ed6\u6b7b\u5f8c\uff0c\u7be1\u4f4d\u8005\u596a\u8d70\u4e86\u4e00\u5207\uff0c\u9023\u4ed6\u7684\u8840\u8108\u90fd\u8981\u65ac\u76e1\u3002\u4f60\u9858\u610f\u807d\u5b8c\u9019\u500b\u6545\u4e8b\u55ce\uff1f\u300d',
    outro: '\u300c\u7279\u7f85\u65af\u5df2\u7d93\u56de\u5230\u4e9e\u4e01\u3002\u80af\u6069\u9003\u9032\u4e86\u738b\u57ce\u5730\u5e95\u7684\u5bc6\u5ba4\u2014\u2014\u4e9e\u4e01\u7684\u8fd1\u885b\u968a\u9577\u96f7\u6b50\u6b63\u5728\u8ffd\u67e5\u4ed6\uff0c\u53bb\u4e9e\u4e01\u627e\u96f7\u6b50\u5427\uff08\u4e9e\u4e01\u7684\u9670\u5f71\uff09\u3002\u300d\u7518\u7279\u4f4e\u8072\u8aaa\uff1a\u300c\u738b\u51a0\u53ef\u4ee5\u6436\u56de\u4f86\uff0c\u88ab\u6539\u5beb\u7684\u6545\u4e8b\u5c31\u96e3\u4e86\u3002\u300d',
    chapters: [
      { lv: 10, title: '\u7d05\u7345\u7684\u907a\u528d', map: '\u8aaa\u8a71\u4e4b\u5cf6\u5468\u908a\u3001\u5996\u9b54\u90e8\u843d', story: '\u7518\u7279\u8aaa\u8d77\u7d05\u9aee\u7684\u7345\u5b50\u675c\u514b\u2027\u5fb7\u6bd4\uff1a\u4ed6\u7d50\u675f\u4e86\u6230\u4e82\uff0c\u537b\u5728\u738b\u5b50\u7279\u7f85\u65af\u4e09\u6b72\u90a3\u5e74\u65e9\u901d\u3002\u5cf6\u4e0a\u7684\u5996\u9b54\u62fe\u8d70\u4e86\u7d05\u7345\u9a0e\u58eb\u5718\u7559\u4e0b\u7684\u7d0b\u7ae0\u2014\u2014\u5148\u628a\u5b83\u5011\u627e\u56de\u4f86\u3002',
        reqs: [{ id: 'afk_q_lion_crest', n: '\u751f\u93fd\u7684\u7d05\u7345\u7d0b\u7ae0', img: IC('items/\u6cd5\u4ee4\u8ecd\u5718\u5370\u8a18'), d: '\u675c\u514b\u2027\u5fb7\u6bd4\u7684\u7d05\u7345\u9a0e\u58eb\u5718\u7d0b\u7ae0\uff0c\u88ab\u5996\u9b54\u7576\u6210\u6230\u5229\u54c1\u639b\u5728\u8170\u4e0a\u3002', need: 5, mobs: ['\u5996\u9b54\u9b25\u58eb', '\u5996\u9b54\u6cd5\u5e2b', '\u5996\u9b54\u69cd\u5175'] }],
        rewards: { all: ['afk_lion_cloak'] }, first: [['scroll_armor_b', 1]] },
      { lv: 15, title: '\u8840\u7684\u8a93\u7d04', map: '\u5893\u5712', story: '\u675c\u514b\u8207\u4e94\u540d\u9a0e\u58eb\u7acb\u4e0b\u300c\u8840\u7684\u8a93\u7d04\u300d\u2014\u2014\u6d41\u76e1\u6700\u5f8c\u4e00\u6ef4\u8840\u624d\u7d50\u675f\u3002\u7be1\u4f4d\u4e4b\u5f8c\uff0c\u8a93\u7d04\u9a0e\u58eb\u4e00\u500b\u63a5\u4e00\u500b\u6b7b\u65bc\u9b54\u5973\u8cfd\u5c3c\u65af\u7684\u8a5b\u5492\u3002\u5893\u5712\u7684\u6028\u9748\u624b\u88e1\uff0c\u9084\u63e1\u8457\u4ed6\u5011\u6c92\u5bc4\u51fa\u7684\u907a\u66f8\u3002',
        reqs: [{ id: 'afk_q_lion_will', n: '\u8a93\u7d04\u9a0e\u58eb\u7684\u907a\u66f8', img: IC('items/\u5152\u5b50\u7684\u4fe1'), d: '\u8a93\u7d04\u9a0e\u58eb\u81e8\u6b7b\u524d\u5beb\u4e0b\u7684\u907a\u66f8\uff0c\u7d19\u4e0a\u7559\u8457\u4e7e\u6389\u7684\u8840\u3002', need: 6, mobs: ['\u58eb\u5175\u7684\u6028\u9748', '\u6028\u9748(\u7537)', '\u6028\u9748(\u5973)'] }],
        rewards: { all: GUARD ? [GUARD] : [] }, first: [['scroll_armor_b', 2]] },
      { lv: 20, title: '\u9ed1\u9a0e\u58eb\u7684\u5f71\u5b50', map: '\u9ed1\u9a0e\u58eb\u524d\u54e8\u57fa\u5730', story: '\u907a\u66f8\u88e1\u53cd\u8986\u51fa\u73fe\u540c\u4e00\u500b\u540d\u5b57\uff1a\u9ed1\u9a0e\u58eb\u968a\u9577\u514b\u7279\u3002\u4ed6\u5949\u53cd\u738b\u4e4b\u547d\uff0c\u8981\u628a\u4e9e\u4e01\u738b\u65cf\u7684\u8840\u8108\u65ac\u76e1\u3002\u9ed1\u9a0e\u58eb\u5011\u8eab\u4e0a\u5e36\u8457\u8655\u5211\u540d\u518a\u2014\u2014\u628a\u5b83\u6436\u56de\u4f86\uff0c\u770b\u770b\u9084\u6709\u8ab0\u5728\u540d\u55ae\u4e0a\u3002',
        reqs: [{ id: 'afk_q_lion_list', n: '\u9ed1\u9a0e\u58eb\u5718\u7684\u8655\u5211\u540d\u518a', img: IC('items/\u53e4\u8001\u7684\u4ea4\u6613\u6587\u4ef6'), d: '\u5beb\u6eff\u738b\u65cf\u8207\u5fe0\u81e3\u540d\u5b57\u7684\u8655\u5211\u540d\u518a\uff0c\u6700\u5f8c\u4e00\u884c\u662f\u514b\u7279\u7684\u7c3d\u540d\u3002', need: 5, mobs: ['\u9ed1\u9a0e\u58eb', '\u7cbe\u82f1\u9ed1\u9a0e\u58eb'] }],
        rewards: { all: GUARD ? [GUARD] : [] }, first: [['gold', 50000], ['scroll_weapon_b', 1]] },
      { lv: 25, title: '\u6e2f\u53e3\u7684\u5e7d\u9748\u8239', map: '\u8239\u8236\u4e4b\u5893\uff08\u8aaa\u8a71\u4e4b\u5cf6\u6e2f\u53e3\u5916\u6d77\uff09', story: '\u6bcf\u7576\u6709\u65b0\u7684\u738b\u65cf\u8a95\u751f\uff0c\u8aaa\u8a71\u4e4b\u5cf6\u6e2f\u53e3\u5916\u5c31\u6703\u51fa\u73fe\u4e00\u8258\u5e7d\u9748\u8239\u2014\u2014\u90a3\u662f\u514b\u7279\u7684\u8239\u3002\u6c89\u5728\u8239\u8236\u4e4b\u5893\u7684\u4ea1\u8005\uff0c\u9084\u7559\u8457\u5e7d\u9748\u8239\u7684\u822a\u6d77\u65e5\u8a8c\u3002',
        reqs: [{ id: 'afk_q_lion_log', n: '\u5e7d\u9748\u8239\u7684\u822a\u6d77\u65e5\u8a8c', img: IC('items/\u53e4\u4ee3\u7684\u5377\u8ef8'), d: '\u88ab\u6d77\u6c34\u6ce1\u721b\u7684\u822a\u6d77\u65e5\u8a8c\uff0c\u8a18\u8457\u5e7d\u9748\u8239\u6bcf\u6b21\u9760\u5cb8\u7684\u65e5\u671f\u2014\u2014\u6bcf\u4e00\u5929\u90fd\u6709\u4e00\u540d\u738b\u65cf\u5931\u8e64\u3002', need: 5, mobs: ['\u6df1\u6d77\u6bad\u5c4d', '\u8239\u8236\u4e4b\u5893\u6bad\u5c4d(\u7537)', '\u8239\u8236\u4e4b\u5893\u6bad\u5c4d(\u5973)', '\u60e1\u9748'] }],
        rewards: { all: ['afk_lion_badge'] }, first: [['scroll_armor_b', 2]] },
      { lv: 35, title: '\u6708\u5149\u9a0e\u58eb', map: '\u93e1\u5b50\u68ee\u6797', story: '\u4fdd\u8b77\u7279\u7f85\u65af\u9577\u5927\u7684\uff0c\u662f\u534a\u5996\u7cbe\u7684\u6708\u5149\u9a0e\u58eb\u7d72\u8389\u5b89\u3002\u53d7\u8a5b\u5492\u7684\u4ed6\u6703\u5728\u6708\u5713\u6642\u5316\u6210\u6708\u5149\u4ed9\u5b50\u6b50\u6587\u3002\u93e1\u5b50\u68ee\u6797\u7684\u9b54\u7269\u541e\u4e86\u6708\u5149\u82b1\u2014\u2014\u628a\u82b1\u74e3\u5e36\u56de\u4f86\uff0c\u89e3\u958b\u7d72\u8389\u5b89\u7684\u8a5b\u5492\u3002',
        reqs: [{ id: 'afk_q_lion_petal', n: '\u6708\u5149\u82b1\u74e3', img: IC('items/\u5149\u660e\u7684\u9c57\u7247'), d: '\u53ea\u5728\u6eff\u6708\u4e0b\u76db\u958b\u7684\u82b1\u74e3\uff0c\u6563\u767c\u8457\u6b50\u6587\u8eab\u4e0a\u7684\u6c23\u5473\u3002', need: 5, mobs: ['\u8b8a\u5f62\u602a', '\u591a\u773c\u602a', '\u86c7\u5973'] }],
        rewards: { all: ['afk_lion_gloves'] }, first: [['scroll_weapon_b', 1]] },
      { lv: 45, title: '\u738b\u540e\u7684\u773c\u6dda', map: '\u50b2\u6162\u4e4b\u5854 41\uff5e50 \u6a13', story: '\u738b\u540e\u4f73\u8482\u4e9e\u5ac1\u7d66\u4e86\u7be1\u4f4d\u8005\u3002\u53ef\u5979\u611b\u7684\u662f\u90a3\u500b\u53eb\u963f\u65af\u6cf0\u7684\u7537\u4eba\uff0c\u4e0d\u662f\u738b\u5ea7\u4e0a\u7684\u53cd\u738b\u3002\u80af\u6069\u628a\u5979\u7684\u66f8\u4fe1\u9396\u9032\u50b2\u6162\u4e4b\u5854\u2014\u2014\u5e36\u56de\u4f86\uff0c\u4ea4\u7d66\u5979\u7684\u5152\u5b50\u3002',
        reqs: [{ id: 'afk_q_lion_letter', n: '\u4f73\u8482\u4e9e\u7684\u66f8\u4fe1', img: IC('items/\u611f\u8b1d\u4fe1'), d: '\u738b\u540e\u5beb\u7d66\u963f\u65af\u6cf0\u3001\u5f9e\u672a\u5bc4\u51fa\u7684\u66f8\u4fe1\uff0c\u5b57\u8de1\u88ab\u6dda\u6c34\u6688\u958b\u3002', need: 5, mobs: ['\u706b\u7130\u4e4b\u9b54\u6cd5\u5e2b', '\u9aa8\u9f8d', '\u5e7c\u9f8d'] }],
        rewards: { all: GUARD ? [GUARD] : [] }, first: [['scroll_weapon_b', 2]] },
      { lv: 55, title: '\u738b\u5b50\u6b78\u4f86', map: '\u50b2\u6162\u4e4b\u5854 41\uff5e60 \u6a13\uff08\u53cd\u738b\u80af\u6069\uff09', story: '\u5341\u516d\u6b72\u7684\u7279\u7f85\u65af\u8868\u660e\u4e86\u8eab\u5206\uff0c\u7387\u9818\u8840\u76df\u56de\u5230\u4e9e\u4e01\u3002\u6700\u5f8c\u4e00\u6b65\uff1a\u5728\u50b2\u6162\u4e4b\u5854\u64ca\u5012\u53cd\u738b\u80af\u6069\uff0c\u596a\u56de\u4ed6\u982d\u4e0a\u7684\u738b\u51a0\u788e\u7247\u3002',
        reqs: [{ id: 'afk_q_lion_crown', n: '\u53cd\u738b\u7684\u738b\u51a0\u788e\u7247', img: IC('items/\u539f\u77f3\u788e\u7247'), d: '\u5f9e\u53cd\u738b\u80af\u6069\u982d\u4e0a\u6253\u843d\u7684\u738b\u51a0\u788e\u7247\u3002', need: 1, mobs: ['\u53cd\u738b\u80af\u6069'] }],
        rewards: lwRewards, first: [['scroll_armor_b', 3], ['scroll_weapon_b', 2]] }
    ]
  });

  
  var lwBackfill = function () {
    var p = P(); if (!p || typeof trialQStateFor !== 'function') return;
    var id = LW_CLS[QC(p)]; if (id && W.__afkQuestWeapon) id = W.__afkQuestWeapon.right(id); var k = 'afkL_redlion_7_' + QC(p);
    if (!id || !DB.items[id] || (p.afkLionWpn && p.afkLionWpn[QC(p)]) || trialQStateFor(p, k) !== 2) return;
    (p.afkLionWpn = p.afkLionWpn || {})[QC(p)] = 1;
    try { gainItem(id, 1, true); L.sys('<span class="text-amber-300">\ud83d\udcdc \u5287\u60c5\u300c\u7d05\u7345\u4e4b\u8a93\u300d\u65b0\u589e\u7b2c 7 \u7ae0\u734e\u52f5\uff1a\u88dc\u767c\u300c' + L.esc(DB.items[id].n) + '\u300d\u3002</span>'); } catch (e) { console.warn('[AFK-lore-main] backfill', e); }
  };
  if (typeof W.trialQComplete === 'function') {   
    var oDoneLW = W.trialQComplete;
    W.trialQComplete = function (key) { var r = oDoneLW.apply(this, arguments); try { var p = P(); if (p && key === 'afkL_redlion_7_' + QC(p) && trialQStateFor(p, key) === 2) (p.afkLionWpn = p.afkLionWpn || {})[QC(p)] = 1; } catch (e) {} return r; };
    try { (0, eval)('trialQComplete = window.trialQComplete'); } catch (e) {}
  }
  if (typeof W.loadGame === 'function') {
    var oLoadLW = W.loadGame;
    W.loadGame = function () { var r = oLoadLW.apply(this, arguments); try { setTimeout(lwBackfill, 0); } catch (e) {} return r; };
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  }
  if (P()) setTimeout(lwBackfill, 0);
  W.__afkLionWpn = { weapons: LW, byCls: LW_CLS, backfill: lwBackfill };

  
  var KUZE = 'afk_kuze', KUZE_N = '\u901a\u7ddd\u72af \u5eab\u5091', MAPS = ['talking_island', 'ti_north'], EVERY = 30 * 60 * 1000;
  var bb = DB.mobs.bandit_boss || {};
  L.addMob(KUZE, { n: KUZE_N, lv: 22, s: 'S', beh: '\u4e3b\u52d5', race: '\u4eba\u5f62', boss: true, e: 'none', hp: 4000, ac: -25, mr: 25, exp: 1800, goldMin: 300, goldMax: 900,
    atkSpd: 1, dmg: [2, 18], db: 12, hit: 30, img: bb.img, afkKuze: true,
    mag: { skn: '\u98db\u5200', cd: 60, chance: 0.4, dmg: [2, 25], db: 20, ele: 'none' } }, '\u5f37\u76dc\u982d\u76ee');
  L.addItem('afk_kuze_dagger', (function () {
    var s = DB.items.wpn_dagger_rasta || DB.items.wpn_dagger2 || {}, d = JSON.parse(JSON.stringify(s));
    ['legend', 'relic', 'p', 'd', 'gachaWeight'].forEach(function (k) { delete d[k]; });
    return Object.assign(d, { n: '\u5eab\u5091\u7684\u5315\u9996', type: 'wpn', dmgS: 9, dmgL: 8, hit: 4, extraDmg: 2, spd: 0.6, req: 'all', safe: 6, p: 20000, c: 'text-amber-300', img: IC('weapons/\u62c9\u65af\u5854\u5df4\u5fb7\u77ed\u528d'),
      d: '\u901a\u7ddd\u72af\u5eab\u5091\u7684\u611b\u5200\uff0c\u5200\u67c4\u4e0a\u523b\u8457\u9ed1\u9a0e\u58eb\u5718\u7684\u5fbd\u8a18\u2014\u2014\u4ed6\u679c\u7136\u662f\u9003\u5175\u3002\u5c0f\uff0f\u5927\u50b7 9\uff0f8\u3001\u547d\u4e2d +4\u3001\u984d\u5916\u50b7\u5bb3 +2\u3002' });
  })());
  try { if (typeof MOB_DROPS !== 'undefined' && !MOB_DROPS[KUZE_N]) MOB_DROPS[KUZE_N] = (MOB_DROPS['\u5f37\u76dc\u982d\u76ee'] || []).filter(function (x) { return !/^ttmi_/.test(x[0]) && !((W.AFK_TTMI_ITEMS && W.AFK_TTMI_ITEMS.items) || []).some(function (id) { return id === x[0]; }); }).map(function (x) { return [x[0], x[1]]; }); } catch (e) {}   
  try { if (typeof WEAPON_TAGS !== 'undefined' && WEAPON_TAGS.wpn_dagger_rasta && !WEAPON_TAGS.afk_kuze_dagger) WEAPON_TAGS.afk_kuze_dagger = WEAPON_TAGS.wpn_dagger_rasta.slice ? WEAPON_TAGS.wpn_dagger_rasta.slice() : WEAPON_TAGS.wpn_dagger_rasta; } catch (e) {}
  var kuzeOn = function () { return (mapState.mobs || []).some(function (m) { return m && m.afkKuze && !m._dead && m.curHp > 0; }); };
  var sched = function (p) { if (!p.afkKuze || typeof p.afkKuze !== 'object') p.afkKuze = { next: Date.now() + 5 * 60 * 1000, map: MAPS[Math.floor(Math.random() * MAPS.length)] }; return p.afkKuze; };
  var away = null;   
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      var r = oSpawn.apply(this, arguments);
      try {
        var p = P(), cur = mapState.current, m = mapState.mobs && mapState.mobs[idx];
        if (p && m && !m.boss && MAPS.indexOf(cur) >= 0 && !kuzeOn() && !away) {
          var s = sched(p);
          if (s.map === cur && Date.now() >= s.next) {
            s.next = Date.now() + EVERY; s.map = MAPS[Math.floor(Math.random() * MAPS.length)];
            var k = L.boss.place(idx, DB.mobs[KUZE], { mobId: KUZE, _kzBorn: tk(), _kzSmokeAt: tk() + 200 });
            L.sys('<span class="font-bold" style="color:#fbbf24">\ud83d\udcdc \u61f8\u8cde\u544a\u793a\u4e0a\u7684\u901a\u7ddd\u72af\u300c\u5eab\u5091\u300d\u51fa\u73fe\u4e86\uff01\uff08\u61f8\u8cde\u91d1 5 \u842c\u91d1\u5e63\uff09</span>');
            try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(k); } catch (e) {}
            try { if (!S().ff) renderMobs(); } catch (e) {}
          }
        }
      } catch (e) { console.warn('[AFK-lore-main] kuze', e); }
      return r;
    };
  }
  var kzTick = function () {
    var t = tk();
    if (away && t >= away.back) {
      if (MAPS.indexOf(mapState.current) >= 0) {
        var ms = mapState.mobs, j = -1, q; for (q = 0; q < ms.length; q++) if (!ms[q] || ms[q]._dead) { j = q; break; }
        if (j < 0) for (q = 0; q < ms.length; q++) if (ms[q] && !ms[q].boss) { j = q; break; }
        if (j >= 0) { var k = L.boss.place(j, DB.mobs[KUZE], { mobId: KUZE, _kzFled: true, _kzBorn: -999, _kzSmokeAt: t + 200 }); k.curHp = Math.min(k.hp, away.hp + Math.round(k.hp * 0.1)); L.clog('<span class="font-bold" style="color:#fbbf24">\u3010\u9003\u8dd1\u3011</span>\u5eab\u5091\u5f9e\u8349\u53e2\u88e1\u8df3\u4e86\u51fa\u4f86\uff1a\u300c\u61f8\u8cde\u91d1\uff1f\u60f3\u5f97\u7f8e\uff01\u300d'); try { if (!S().ff) renderMobs(); } catch (e) {} }
      }
      away = null;
    }
    (mapState.mobs || []).forEach(function (m, i) {
      if (!m || !m.afkKuze || m._dead || !(m.curHp > 0)) return;
      if (L.boss.halted(m)) { m._kzSmokeAt++; return; }
      if (t >= m._kzSmokeAt) { m._kzSmokeAt = t + 200; m._kzSmokeUntil = t + 50; L.clog('<span class="font-bold" style="color:#a3a3a3">\u3010\u7159\u9727\u5f48\u3011</span>\u5eab\u5091\u4e1f\u51fa\u7159\u9727\u5f48\u2014\u20145 \u79d2\u5167\u5f88\u96e3\u6253\u4e2d\u4ed6\uff08\u50b7\u5bb3 \u221230%\uff09\u3002'); }
      if (!m._kzFled && m.curHp <= m.hp * 0.3) { away = { hp: m.curHp, back: t + 100 }; mapState.mobs[i] = null; L.clog('<span class="font-bold" style="color:#fbbf24">\u3010\u9003\u8dd1\u3011</span>\u5eab\u5091\u4e00\u500b\u7ffb\u6efe\u947d\u9032\u4e86\u8349\u53e2\u2014\u201410 \u79d2\u5f8c\u4ed6\u6703\u56de\u4f86\u3002'); try { if (!S().ff) renderMobs(); } catch (e) {} }
    });
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var t0 = tk(), r = oTick.apply(this, arguments); if (tk() !== t0) { try { kzTick(); } catch (e) { console.warn('[AFK-lore-main] tick', e); } } return r; };
  }
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) { return (mob && mob.afkKuze && mob._kzBorn != null && tk() - mob._kzBorn <= 30) ? 2 : 1; });
  var hooked = false;
  var hookDmg = function () {
    var C = W.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function') return; hooked = true;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) { var v = o.apply(this, arguments); try { if (v > 0 && target && target.afkKuze && tk() < (target._kzSmokeUntil || 0)) v = Math.floor(v * 0.7); } catch (e) {} return v; };
  };
  hookDmg(); W.addEventListener('load', hookDmg);
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mapState.mobs ? mapState.mobs[idx] : null, r = oKill.apply(this, arguments);
      try {
        if (m && m._dead && m.afkKuze && !m._kzPaid) {
          m._kzPaid = true; var p = P(); p.gold = (Number(p.gold) || 0) + 50000;
          var got = ['\u61f8\u8cde\u91d1 50,000 \u91d1\u5e63'];
          if (Math.random() < 0.2) { gainItem('afk_kuze_dagger', 1, true, true); got.push(DB.items.afk_kuze_dagger.n); }
          L.sys('<span class="text-amber-300 font-bold">\u901a\u7ddd\u72af\u5eab\u5091\u843d\u7db2\uff01</span><span class="text-amber-200">' + got.join('\u3001') + '</span>');
        }
      } catch (e) { console.warn('[AFK-lore-main] kuze kill', e); }
      return r;
    };
  }
  W.__afkLoreMain = { KUZE: KUZE, MAPS: MAPS, sched: sched, tick: kzTick, away: function () { return away; } };
})();

}catch(e){try{console.error("[pack] afk-lore-main.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore, K = W.__afkNpcKit;
  if (T && T.register) T.register({ id: 'lorehardin', name: '\u652f\u7dda\u5287\u60c5\u300c\u77e5\u8b58\u8207\u80cc\u53db\u300d\u8207\u54c8\u6c40\u7684\u6642\u7a7a', group: '\u904a\u6232\u5167\u5bb9',
    desc: '\u8c61\u7259\u5854\u9b54\u6cd5\u5e2b\u55ac\u767c\u6d3e\u7684\u54c8\u6c40\u652f\u7dda Lv20\uff5e70\uff087 \u7ae0\uff0c\u734e\u52f5\u54c8\u6c40\u7684\u907a\u7522\u5957\u88dd\uff09\uff1b\u968a\u4f0d\u526f\u672c\u300c\u54c8\u6c40\u7684\u6642\u7a7a\u300d\uff1b\u5927\u9b54\u6cd5\u5e2b\u6b50\u6797\uff1b\u56db\u8272\u3001\u54c8\u6c40\u4e4b\u5f71\u6280\u80fd\u91cd\u505a' });
  if (T && !T.enabled('lorehardin')) return;
  if (!L || !K || typeof DB === 'undefined' || !DB.maps) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };   
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var IC = function (p) { return 'assets/icons/' + p + '.png'; };
  var esc = L.esc, sys = L.sys, clog = L.clog, B = L.boss;
  var dayKey = function () { return Math.floor((Date.now() + 8 * 3600000) / 86400000); };
  var CRYSTAL = (function () { try { return W.AFK_TTMI_ITEMS.resolve(7102) || null; } catch (e) { return null; } })();
  var alive = function (m) { return !!(m && !m._dead && m.curHp > 0); };
  var mobs = function () { return (typeof mapState !== 'undefined' && mapState.mobs) || []; };
  var NPC_ID = 'npc_afk_joe', NPC_N = '\u9b54\u6cd5\u5e2b \u55ac', TOWN = 'town_ivory_tower';
  var MAP = 'afk_hardin_time', MAP_N = '\u54c8\u6c40\u7684\u6642\u7a7a\uff0d\u5f9e\u524d\u7684\u8aaa\u8a71\u4e4b\u5cf6\u5730\u5e95';

  
  var SET_TXT = '\u3010\u54c8\u6c40\u7684\u907a\u7522\u30112 \u4ef6\uff1a\u6700\u5927 MP +50\u3001\u9b54\u9632 +5\uff1b3 \u4ef6\uff1a\u518d \u9b54\u6cd5\u50b7\u5bb3 +1\u3001\u984d\u5916\u547d\u4e2d +2\uff1b4 \u4ef6\uff1a\u518d \u984d\u5916\u50b7\u5bb3 +2\u3001\u6700\u5927 HP +100\u3001MP \u56de\u5fa9 +3\u3002';
  var SET = ['afk_hd_boots', 'afk_hd_belt', 'afk_hd_robe', 'afk_hd_cloak'];
  var gear = {
    afk_hd_boots: { n: '\u5c01\u5370\u5e2b\u7684\u9577\u9774', type: 'arm', slot: 'boots', ac: 4, er: 3, mr: 6, mpR: 2, safe: 6, img: IC('armors/\u5f71\u5b50\u9577\u9774'), d: '\u8aaa\u8a71\u4e4b\u5cf6\u5730\u5e95\u5c01\u5370\u9663\u65c1\u627e\u5230\u7684\u9577\u9774\uff0c\u978b\u5e95\u756b\u8457\u5c01\u5370\u7b26\u6587\u3002AC 4\u3001\u8ff4\u907f +3\u3001\u9b54\u9632 +6\u3001MP \u56de\u5fa9 +2\u3002' },
    afk_hd_belt: { n: '\u6b50\u6797\u7684\u7814\u7a76\u8170\u5e36', type: 'acc', slot: 'belt', ac: 2, mr: 5, mhp: 50, mmp: 50, safe: 5, img: IC('accessories/\u6c34\u7cbe\u9748\u7684\u76ae\u5e36'), d: '\u6b50\u6797\u639b\u6eff\u8a66\u7ba1\u8207\u7b46\u8a18\u7684\u8170\u5e36\u3002AC 2\u3001\u9b54\u9632 +5\u3001\u6700\u5927 HP +50\u3001\u6700\u5927 MP +50\u3002' },
    afk_hd_robe: { n: '\u54c8\u6c40\u7684\u9577\u888d', type: 'arm', slot: 'armor', ac: 9, mr: 12, dr: 3, mpR: 3, mdmg: 1, safe: 6, img: IC('armors/\u53e4\u8001\u7684\u9577\u888d'), d: '\u54c8\u6c40\u5e74\u8f15\u6642\u5728\u8c61\u7259\u5854\u7a7f\u7684\u9577\u888d\uff0c\u8896\u53e3\u9084\u6cbe\u8457\u7576\u5e74\u7684\u796d\u58c7\u7070\u3002AC 9\u3001\u9b54\u9632 +12\u3001\u50b7\u5bb3\u6e1b\u514d +3\u3001MP \u56de\u5fa9 +3\u3001\u9b54\u6cd5\u50b7\u5bb3 +1\u3002' },
    afk_hd_cloak: { n: '\u54c8\u6c40\u7684\u6597\u7bf7', type: 'arm', slot: 'cloak', ac: 4, mr: 10, er: 1, mdmg: 1, safe: 6, img: IC('armors/\u5e7b\u8853\u58eb\u6597\u7bf7'), d: '\u54c8\u6c40\u4e4b\u5f71\u6d88\u6563\u5f8c\u7559\u4e0b\u7684\u6597\u7bf7\uff0c\u6478\u8d77\u4f86\u50cf\u5f71\u5b50\u4e00\u6a23\u51b0\u51b7\u3002AC 4\u3001\u9b54\u9632 +10\u3001\u8ff4\u907f +1\u3001\u9b54\u6cd5\u50b7\u5bb3 +1\u3002' },
    afk_hd_tome: { n: '\u54c8\u6c40\u7684\u7981\u66f8', type: 'acc', slot: 'amulet', ac: 2, mr: 10, mmp: 60, mpR: 10, mdmg: 3, extraHit: 1, extraDmg: 1, safe: 5, c: 'text-fuchsia-300', img: IC('items/\u53d7\u8a5b\u5492\u7684\u7cbe\u9748\u66f8'),
      d: '\u5927\u9b54\u6cd5\u5e2b\u54c8\u6c40\u8ffd\u6c42\u6c38\u751f\u5beb\u4e0b\u7684\u7981\u66f8\uff0c\u7528\u9396\u93c8\u7d81\u5728\u8eab\u4e0a\u3002AC 2\u3001\u9b54\u9632 +10\u3001\u6700\u5927 MP +60\u3001MP \u56de\u5fa9 +10\u3001\u9b54\u6cd5\u50b7\u5bb3 +3\u3001\u984d\u5916\u547d\u4e2d +1\u3001\u984d\u5916\u50b7\u5bb3 +1\u3002' },
    afk_hd_tear: { n: '\u8cfd\u5c3c\u65af\u7684\u6dda\u6ef4\u8033\u74b0', type: 'acc', slot: 'ear', ac: 2, mr: 10, mhp: 80, mmp: 40, resWater: 10, safe: 5, c: 'text-sky-300', img: IC('accessories/\u53d7\u56f0\u5e7d\u9b42\u7684\u6dda\u6ef4'),
      d: '\u4f60\u963b\u6b62\u4e86\u90a3\u4e00\u665a\u7684\u5c01\u5370\u5100\u5f0f\u3002\u8cfd\u5c3c\u65af\u7684\u773c\u6dda\u51dd\u6210\u4e86\u4e00\u5c0d\u8033\u74b0\u3002AC 2\u3001\u9b54\u9632 +10\u3001\u6700\u5927 HP +80\u3001\u6700\u5927 MP +40\u3001\u6c34\u5c6c\u6027\u6297\u6027 +10\u3002' }
  };
  Object.keys(gear).forEach(function (id) { var g = gear[id]; g.c = g.c || 'text-violet-300'; g.p = 60000; g.req = 'all'; if (SET.indexOf(id) >= 0) g.d += SET_TXT; L.addItem(id, g); });
  L.defineSet({ name: '\u54c8\u6c40\u7684\u907a\u7522', ids: SET, tiers: [[2, { mmp: 50, mr: 5 }], [3, { mdmg: 1, extraHit: 2 }], [4, { extraDmg: 2, mhp: 100, mpR: 3 }]] });
  var MARK = 'afk_hd_mark';
  L.addItem(MARK, { n: '\u54c8\u6c40\u7684\u9b54\u6cd5\u5370\u8a18', type: 'etc', noUse: true, c: 'text-fuchsia-300', img: IC('items/\u51a5\u6cd5\u8ecd\u5718\u5370\u8a18'),
    d: '\u5f9e\u54c8\u6c40\u7684\u6642\u7a7a\u5e36\u56de\u4f86\u7684\u9b54\u6cd5\u5370\u8a18\uff0c\u6bcf\u5929\u7b2c\u4e00\u6b21\u901a\u95dc\u5f97\u5230 1 \u500b\u3002\u53ef\u4ee5\u4ea4\u7d66\u8c61\u7259\u5854\u7684\u9b54\u6cd5\u5e2b \u55ac \u4ea4\u63db\u7269\u54c1\u3002' });

  
  var mk = function (id, def, anim) { return L.addMob(id, Object.assign({ s: 'L', beh: '\u4e3b\u52d5', goldMin: 0, goldMax: 0 }, def), anim); };
  mk('afk_hd_orin', { n: '\u5927\u9b54\u6cd5\u5e2b \u6b50\u6797', lv: 58, boss: true, race: '\u6cd5\u5e2b', e: 'none', hp: 18000, ac: -55, mr: 90, exp: 4000, goldMin: 800, goldMax: 2000,
    atkSpd: 1.8, dmg: [3, 30], db: 40, hit: 65, afkHd: 'orin', mag: { skn: '\u5149\u7bad', cd: 40, chance: 0.5, dmg: [2, 60], db: 80, ele: 'none' } }, '\u9b54\u6cd5\u5e2b\u55ac');
  mk('afk_hd_senis', { n: '\u9ed1\u7ffc\u8cfd\u5c3c\u65af', lv: 72, boss: true, race: '\u4eba\u5f62', e: 'water', hp: 45000, ac: -60, mr: 100, exp: 9000, goldMin: 2000, goldMax: 5000,
    atkSpd: 1.5, dmg: [3, 35], db: 60, hit: 80, afkHd: 'senis',
    mag: { skn: '\u4f0a\u5a03\u7684\u6dda', cd: 150, dmg: [4, 40], db: 120, ele: 'water', alwaysHit: true },
    mag2: { skn: '\u9ed1\u7ffc\u51b0\u77db', cd: 60, chance: 0.5, dmg: [3, 60], db: 100, ele: 'water', sec: { type: 'freeze', pbase: 100 } } }, '\u9b54\u5973\u8cfd\u5c3c\u65af');
  mk('afk_hd_baph', { n: '\u5931\u63a7\u7684\u5df4\u98a8\u7279', lv: 72, boss: true, race: '\u60e1\u9b54', e: 'earth', hp: 60000, ac: -70, mr: 80, exp: 9000, goldMin: 2000, goldMax: 5000,
    atkSpd: 1.5, dmg: [4, 50], db: 90, hit: 80, afkHd: 'baph',
    mag: { skn: '\u5730\u88c2\u8853', cd: 50, chance: 0.5, dmg: [3, 153], db: 230, ele: 'earth' }, mag2: { skn: '\u9707\u88c2\u8853', cd: 60, chance: 0.4, dmg: [6, 76], db: 230, ele: 'earth' } }, '\u5df4\u98a8\u7279');
  mk('afk_hd_hardin', { n: '\u5927\u9b54\u6cd5\u5e2b \u54c8\u6c40', lv: 80, boss: true, race: '\u6cd5\u5e2b', e: 'none', hp: 90000, ac: -80, mr: 120, exp: 15000, goldMin: 3000, goldMax: 8000,
    atkSpd: 2, dmg: [3, 50], db: 100, hit: 90, afkHd: 'hardin',
    mag: { skn: '\u9ed1\u9b54\u6cd5\u9818\u57df', cd: 100, dmg: [3, 120], db: 150, ele: 'none', alwaysHit: true },
    mag2: { skn: '\u7981\u5fcc\u4e4b\u77e2', cd: 60, chance: 0.5, dmg: [3, 80], db: 160, ele: 'none' } }, '\u54c8\u6c40\u4e4b\u5f71');
  mk('afk_hd_skel', { n: '\u9b54\u754c\u7684\u9ab7\u9acf', lv: 60, race: '\u4e0d\u6b7b', un: true, e: 'earth', hp: 1500, ac: -30, mr: 30, exp: 600, atkSpd: 1.2, dmg: [2, 30], db: 40, hit: 60 }, '\u9ab7\u9acf\u65a7\u624b');
  var SHADOWS = [
    ['afk_hd_sh_fire', '\u5361\u58eb\u67cf\u4e4b\u5f71', '\u5361\u58eb\u67cf', 'fire', '\u71c3\u71d2\u7684\u706b\u7403'],
    ['afk_hd_sh_earth', '\u5df4\u571f\u745f\u4e4b\u5f71', '\u5df4\u571f\u745f', 'earth', '\u5730\u88c2\u8853'],
    ['afk_hd_sh_wind', '\u897f\u746a\u4e4b\u5f71', '\u897f\u746a', 'wind', '\u6975\u5149\u96f7\u96fb'],
    ['afk_hd_sh_water', '\u99ac\u5eab\u723e\u4e4b\u5f71', '\u99ac\u5eab\u723e', 'water', '\u51b0\u9310']
  ];
  SHADOWS.forEach(function (s) {
    mk(s[0], { n: s[1], lv: 60, race: '\u5e7b\u5f71', e: s[3], hp: 5000, ac: -40, mr: 80, exp: 1500, atkSpd: 2, dmg: [2, 40], db: 40, hit: 70, afkHdShadow: true,
      mag: { skn: s[4], cd: 50, chance: 0.5, dmg: [2, 80], db: 80, ele: s[3] } }, s[2]);
  });
  if (DB.mobs.iv_hatin) mk('afk_hd_clone', Object.assign(JSON.parse(JSON.stringify(DB.mobs.iv_hatin)), { n: '\u54c8\u6c40\u4e4b\u5f71\u7684\u5206\u8eab', exp: 500, afkHdClone: true }), '\u54c8\u6c40\u4e4b\u5f71');
  try { ['\u4f0a\u5a03\u7684\u6dda', '\u9ed1\u9b54\u6cd5\u9818\u57df', '\u77e5\u8b58\u7684\u4ee3\u50f9'].forEach(function (n) { MOB_PARTY_AOE_SKILLS.add(n); }); } catch (e) {}
  try {
    var TTMI = {}; try { (W.AFK_TTMI_ITEMS && W.AFK_TTMI_ITEMS.items || []).forEach(function (id) { TTMI[id] = 1; }); } catch (e) {}
    var cp = function (to, from) { if (typeof MOB_DROPS !== 'undefined' && !MOB_DROPS[to] && MOB_DROPS[from]) MOB_DROPS[to] = MOB_DROPS[from].filter(function (x) { return !TTMI[x[0]]; }).map(function (x) { return x.slice(); }); };   
    cp('\u9ed1\u7ffc\u8cfd\u5c3c\u65af', '\u8cfd\u5c3c\u65af(\u9996\u9818)'); cp('\u5931\u63a7\u7684\u5df4\u98a8\u7279', '\u5df4\u98a8\u7279'); cp('\u5927\u9b54\u6cd5\u5e2b \u54c8\u6c40', '\u54c8\u6c40\u4e4b\u5f71'); cp('\u5927\u9b54\u6cd5\u5e2b \u6b50\u6797', '\u98df\u4eba\u5996\u7cbe\u738b');
  } catch (e) {}

  
  var FOUR = { sema: ['\u66b4\u98a8\u4e4b\u5203', 'wind'], batus: ['\u5927\u5730\u5d29\u88c2', 'earth'], casper: ['\u70c8\u7130\u98a8\u66b4', 'fire'], marcus: ['\u51b0\u971c\u65b0\u661f', 'water'] };
  Object.keys(FOUR).forEach(function (id) {
    var m = DB.mobs[id]; if (!m || m.mag2) return;
    m.mag2 = { skn: FOUR[id][0], cd: 150, chance: 0.5, dmg: [2, 60], db: 60, ele: FOUR[id][1] };
    if (id === 'marcus') m.mag2.sec = { type: 'freeze', pbase: 100 };
    try { MOB_PARTY_AOE_SKILLS.add(FOUR[id][0]); } catch (e) {}
  });
  var isFour = function (m) { return !!(m && m.race === '\u56db\u8272' && !m.afkHdShadow); };

  
  var POOL = ['iv_reaper', 'iv_shadow', 'iv_spirit', 'iv_baless', 'iv_flameslave', 'iv_imp', 'iv_baphomet', 'iv_wing', 'iv_flameshadow', 'iv_demonshadow'].filter(function (id) { return !!DB.mobs[id]; });
  var ELITE = DB.mobs.flame_demon ? 'flame_demon' : POOL[0];
  DB.maps[MAP] = POOL.concat([ELITE, 'afk_hd_senis', 'afk_hd_baph', 'afk_hd_hardin']);
  try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/\u5730\u76e3\u6df1\u5c64.jpg'; } catch (e) {}
  try { if (typeof MAP_DESC !== 'undefined' && !MAP_DESC[MAP]) MAP_DESC[MAP] = '\u6578\u5341\u5e74\u524d\u7684\u8aaa\u8a71\u4e4b\u5cf6\u5730\u5e95\u3002\u54c8\u6c40\u6b63\u6e96\u5099\u7528\u8cfd\u5c3c\u65af\u7576\u6d3b\u796d\u54c1\uff0c\u5c01\u5370\u5931\u63a7\u7684\u5df4\u98a8\u7279\u3002'; } catch (e) {}
  try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = MAP_N; } catch (e) {}
  var WAVES = 12, CHOICE_AT = 6, CHOICE_WAIT = 300;

  
  var line = L.defineLine({
    id: 'hardin', name: '\u77e5\u8b58\u8207\u80cc\u53db', hostIds: [], hostN: NPC_N,
    intro: '\u300c\u6211\u662f\u55ac\uff0c\u66fe\u7d93\u662f\u54c8\u6c40\u8001\u5e2b\u7684\u5b78\u751f\u2026\u2026\u5f8c\u4f86\u6211\u8ddf\u4e86\u7279\u7f85\u65af\u6bbf\u4e0b\u3002\u8001\u5e2b\u7559\u4e0b\u7684\u6771\u897f\uff0c\u6bd4\u4f60\u60f3\u50cf\u7684\u9084\u8981\u53ef\u6015\u3002\u6211\u60f3\u77e5\u9053\u90a3\u4e00\u665a\uff0c\u8aaa\u8a71\u4e4b\u5cf6\u5730\u5e95\u5230\u5e95\u767c\u751f\u4e86\u4ec0\u9ebc\u4e8b\u3002\u300d',
    outro: '\u300c\u8001\u5e2b\u6c92\u6709\u6b7b\uff0c\u4ed6\u4e00\u76f4\u8eb2\u5728\u6642\u7a7a\u7684\u7e2b\u9699\u88e1\u3002\u81f3\u5c11\u73fe\u5728\u6211\u5011\u77e5\u9053\u771f\u76f8\u4e86\u2014\u2014\u8cfd\u5c3c\u65af\u6068\u7684\uff0c\u5f9e\u4f86\u4e0d\u53ea\u662f\u4e9e\u4e01\u3002\u300d\u55ac\u53c8\u88dc\u4e86\u4e00\u53e5\uff1a\u300c\u8c61\u7259\u5854\u9020\u904e\u4e00\u6247\u9580\uff0c\u901a\u5f80\u5225\u4eba\u7684\u5922\u3002\u6211\u5e0c\u671b\u5b83\u4e00\u76f4\u9396\u8457\u3002\u300d',
    chapters: [
      { lv: 20, title: '\u65e5\u8a18\u7684\u53e6\u4e00\u534a', map: '\u8aaa\u8a71\u4e4b\u5cf6\u5730\u76e3 1\uff5e2 \u6a13', story: '\u55ac\u62ff\u51fa\u4e00\u672c\u6b50\u6797\u7684\u65e5\u8a18\u672c\uff0c\u5f8c\u534a\u672c\u88ab\u6495\u6389\u4e86\u3002\u5730\u76e3\u88e1\u7684\u4e0d\u6b7b\u8005\u8eab\u4e0a\uff0c\u9084\u7559\u8457\u7576\u5e74\u71d2\u5269\u7684\u7814\u7a76\u7b46\u8a18\u3002',
        reqs: [{ id: 'afk_q_hd_note', n: '\u71d2\u7126\u7684\u7814\u7a76\u7b46\u8a18', img: IC('items/\u5c01\u5370\u7684\u6b77\u53f2\u66f8\u7b2c1\u9801'), d: '\u908a\u7de3\u71d2\u7126\u7684\u7814\u7a76\u7b46\u8a18\uff0c\u5b57\u8de1\u548c\u6b50\u6797\u7684\u65e5\u8a18\u672c\u4e00\u6a21\u4e00\u6a23\u3002', need: 5, mobs: ['\u9ab7\u9acf', '\u9ab7\u9acf\u5f13\u7bad\u624b', '\u9ab7\u9acf\u65a7\u624b', '\u9ab7\u9acf\u69cd\u5175', '\u4eba\u5f62\u6bad\u5c4d', '\u9577\u8001'] }],
        rewards: { all: ['afk_hd_boots'] }, first: CRYSTAL ? [[CRYSTAL, 50]] : [] },
      { lv: 25, title: '\u8aaa\u8a71\u4e4b\u5cf6\u7684\u5730\u5e95', map: '\u8aaa\u8a71\u4e4b\u5cf6\u5730\u76e3 2 \u6a13\uff08\u5df4\u98a8\u7279\uff09', story: '\u7b46\u8a18\u5beb\u8457\uff1a\u300c\u5c01\u5370\u5728\u5730\u5e95\uff0c\u8001\u5e2b\u8aaa\u4e0d\u80fd\u8b93\u4efb\u4f55\u4eba\u77e5\u9053\u3002\u300d\u5730\u76e3 2 \u6a13\u7684\u5df4\u98a8\u7279\u6bd4\u8a18\u8f09\u7684\u9084\u8981\u8e81\u52d5\u2014\u2014\u7260\u8eab\u4e0a\u7684\u5c01\u5370\u6b63\u5728\u9b06\u52d5\u3002',
        reqs: [{ id: 'afk_q_hd_seal', n: '\u5c01\u5370\u7684\u788e\u7247', img: IC('items/\u54c0\u77f3\u788e\u7247'), d: '\u5f9e\u5df4\u98a8\u7279\u8eab\u4e0a\u525d\u843d\u7684\u5c01\u5370\u788e\u7247\uff0c\u523b\u8457\u54c8\u6c40\u7684\u5370\u3002', need: 1, mobs: ['\u5df4\u98a8\u7279'] }],
        rewards: { all: ['scroll_armor_b'] }, first: [['scroll_armor_b', 2], ['gold', 100000]] },
      { lv: 30, title: '\u56db\u8272\u7684\u547d\u4ee4', map: '\u53e4\u9b6f\u4e01\u5730\u76e3 3\uff5e4 \u6a13\uff08\u56db\u8272\uff09', story: '\u706b\u4e4b\u5361\u58eb\u67cf\u3001\u5730\u4e4b\u5df4\u571f\u745f\u3001\u98a8\u4e4b\u897f\u746a\u3001\u51b0\u4e4b\u99ac\u5eab\u723e\u2014\u2014\u54c8\u6c40\u7684\u56db\u540d\u5f1f\u5b50\uff0c\u81f3\u4eca\u9084\u5b88\u5728\u53e4\u9b6f\u4e01\u5730\u76e3\u3002\u4ed6\u5011\u61f7\u88e1\u63e3\u8457\u8001\u5e2b\u7684\u547d\u4ee4\u66f8\u3002',
        reqs: [
          { id: 'afk_q_hd_ord_fire', n: '\u5361\u58eb\u67cf\u7684\u547d\u4ee4\u66f8', img: IC('items/\u5bc6\u5c01\u7684\u60c5\u5831\u66f8'), d: '\u84cb\u8457\u54c8\u6c40\u4e4b\u5370\u7684\u547d\u4ee4\u66f8\uff1a\u300c\u627e\u5230\u6b50\u6797\uff0c\u4e0d\u7559\u6d3b\u53e3\u3002\u300d', need: 1, mobs: ['\u5361\u58eb\u67cf'] },
          { id: 'afk_q_hd_ord_earth', n: '\u5df4\u571f\u745f\u7684\u547d\u4ee4\u66f8', img: IC('items/\u5bc6\u5c01\u7684\u60c5\u5831\u66f8'), d: '\u84cb\u8457\u54c8\u6c40\u4e4b\u5370\u7684\u547d\u4ee4\u66f8\uff1a\u300c\u627e\u5230\u6b50\u6797\uff0c\u4e0d\u7559\u6d3b\u53e3\u3002\u300d', need: 1, mobs: ['\u5df4\u571f\u745f'] },
          { id: 'afk_q_hd_ord_wind', n: '\u897f\u746a\u7684\u547d\u4ee4\u66f8', img: IC('items/\u5bc6\u5c01\u7684\u60c5\u5831\u66f8'), d: '\u84cb\u8457\u54c8\u6c40\u4e4b\u5370\u7684\u547d\u4ee4\u66f8\uff1a\u300c\u627e\u5230\u6b50\u6797\uff0c\u4e0d\u7559\u6d3b\u53e3\u3002\u300d', need: 1, mobs: ['\u897f\u746a'] },
          { id: 'afk_q_hd_ord_water', n: '\u99ac\u5eab\u723e\u7684\u547d\u4ee4\u66f8', img: IC('items/\u5bc6\u5c01\u7684\u60c5\u5831\u66f8'), d: '\u84cb\u8457\u54c8\u6c40\u4e4b\u5370\u7684\u547d\u4ee4\u66f8\uff1a\u300c\u627e\u5230\u6b50\u6797\uff0c\u4e0d\u7559\u6d3b\u53e3\u3002\u300d', need: 1, mobs: ['\u99ac\u5eab\u723e'] }],
        rewards: { all: ['afk_hd_belt'], mage: ['arm_57'] }, first: [['scroll_weapon_b', 1]] },
      { lv: 40, title: '\u4e03\u6a13\u7684\u96b1\u8005', map: '\u53e4\u9b6f\u4e01\u5730\u76e3 7 \u6a13', story: '\u56db\u8272\u8ffd\u6bba\u7684\u6b50\u6797\uff0c\u5c31\u8eb2\u5728\u53e4\u9b6f\u4e01\u5730\u76e3\u6700\u6df1\u8655\u3002\u4e03\u6a13\u7684\u9b54\u7269\u8eab\u4e0a\u6cbe\u8457\u4ed6\u7684\u934a\u91d1\u6b98\u6e23\u2014\u2014\u8ddf\u8457\u6b98\u6e23\u8d70\uff0c\u5c31\u80fd\u627e\u5230\u4ed6\u3002',
        reqs: [{ id: 'afk_q_hd_resid', n: '\u6b50\u6797\u7684\u934a\u91d1\u6b98\u6e23', img: IC('items/\u53ec\u559a\u7403\u788e\u7247'), d: '\u9084\u5728\u767c\u71b1\u7684\u934a\u91d1\u6b98\u6e23\uff0c\u6563\u767c\u8457\u6b50\u6797\u6163\u7528\u7684\u85e5\u8349\u5473\u3002', need: 6, mobs: ['\u98df\u4eba\u5996\u7cbe', '\u98df\u4eba\u5996\u7cbe\u738b', '\u5730\u7344\u72ac', '\u694a\u679c\u91cc\u6069', '\u98df\u5c4d\u9b3c', '\u53f2\u5df4\u6258'] }],
        rewards: { all: ['acc_orin_amulet', 'item_olin_diary'] }, first: CRYSTAL ? [[CRYSTAL, 100]] : [],
        onDone: function () { sys('<span class="text-amber-200">\u6b50\u6797\u628a\u65e5\u8a18\u7684\u5f8c\u534a\u672c\u4ea4\u7d66\u4f60\uff1a\u300c\u60f3\u77e5\u9053\u66f4\u591a\uff0c\u5c31\u5230\u4e03\u6a13\u4f86\u627e\u6211\u2014\u2014\u8b93\u6211\u770b\u770b\u4f60\u503c\u4e0d\u503c\u5f97\u3002\u300d\uff08\u5927\u9b54\u6cd5\u5e2b \u6b50\u6797 \u6bcf 30 \u5206\u9418\u6703\u5728\u53e4\u9b6f\u4e01\u5730\u76e3 7 \u6a13\u51fa\u73fe\u4e00\u6b21\uff09</span>'); } },
      { lv: 50, title: '\u6d3b\u796d\u54c1', map: '\u50b2\u6162\u4e4b\u5854 41\uff5e60 \u6a13\uff08\u8cfd\u5c3c\u65af\uff09', story: '\u65e5\u8a18\u7684\u5f8c\u534a\u672c\u5beb\u8457\uff1a\u53ec\u559a\u5931\u63a7\u7684\u90a3\u4e00\u665a\uff0c\u8001\u5e2b\u628a\u4e00\u540d\u6c34\u4e4b\u7cbe\u9748\u63a8\u4e0a\u4e86\u796d\u58c7\u3002\u5979\u53eb\u8cfd\u5c3c\u65af\u3002\u5979\u6d3b\u4e86\u4e0b\u4f86\uff0c\u5f9e\u6b64\u518d\u4e5f\u6c92\u6709\u539f\u8ad2\u904e\u4efb\u4f55\u4eba\u3002',
        reqs: [{ id: 'afk_q_hd_tear', n: '\u6c34\u4e4b\u7cbe\u9748\u7684\u6dda', img: IC('accessories/\u4eba\u9b5a\u7684\u6dda\u6ef4'), d: '\u8cfd\u5c3c\u65af\u843d\u4e0b\u7684\u773c\u6dda\uff0c\u51dd\u6210\u4e86\u51b0\u51b7\u7684\u6c34\u6676\u3002', need: 3, mobs: ['\u8cfd\u5c3c\u65af(\u9996\u9818)'] }],
        rewards: { all: ['afk_hd_robe'] }, first: [['scroll_weapon_b', 2]] },
      { lv: 60, title: '\u54c8\u6c40\u4e4b\u5f71', map: '\u8c61\u7259\u5854\u96b1\u85cf\u5c01\u5370\u5340\uff08\u54c8\u6c40\u4e4b\u5f71\uff09', story: '\u8c61\u7259\u5854\u7684\u5c01\u5370\u5340\u88e1\u5f98\u5f8a\u8457\u54c8\u6c40\u4e4b\u5f71\u3002\u55ac\u8aaa\uff1a\u90a3\u4e0d\u662f\u8001\u5e2b\u7684\u4ea1\u9b42\uff0c\u662f\u8001\u5e2b\u5206\u51fa\u53bb\u7684\u5f71\u5b50\u2014\u2014\u672c\u9ad4\u9084\u6d3b\u8457\u3002',
        reqs: [{ id: 'afk_q_hd_echo', n: '\u54c8\u6c40\u4e4b\u5f71\u7684\u6b98\u97ff', img: IC('items/\u5931\u53bb\u5149\u660e\u7684\u9748\u9b42'), d: '\u54c8\u6c40\u4e4b\u5f71\u6d88\u6563\u6642\u7559\u4e0b\u7684\u6b98\u97ff\uff0c\u88e1\u9762\u6709\u4e00\u500b\u4e0d\u5c6c\u65bc\u9019\u500b\u6642\u4ee3\u7684\u8072\u97f3\u3002', need: 3, mobs: ['\u54c8\u6c40\u4e4b\u5f71'] }],
        rewards: { all: ['afk_hd_cloak', 'item_hatin_diary'] }, first: [['scroll_armor_b', 3]] },
      { lv: 70, title: '\u54c8\u6c40\u7684\u6642\u7a7a', map: '\u54c8\u6c40\u7684\u6642\u7a7a\uff08\u968a\u4f0d\u526f\u672c\uff0c\u627e\u55ac\u9032\u5165\uff09', story: '\u6b98\u97ff\u6307\u5411\u6642\u7a7a\u7684\u7e2b\u9699\u3002\u55ac\u53ef\u4ee5\u9001\u4f60\u56de\u5230\u90a3\u4e00\u665a\u7684\u8aaa\u8a71\u4e4b\u5cf6\u5730\u5e95\u2014\u2014\u5b88\u4f4f 12 \u6ce2\u9b54\u754c\u602a\uff0c\u9078\u64c7\u8981\u4e0d\u8981\u963b\u6b62\u5c01\u5370\u5100\u5f0f\uff0c\u6700\u5f8c\u9762\u5c0d\u54c8\u6c40\u672c\u4eba\u3002',
        reqs: [{ id: 'afk_q_hd_glass', n: '\u788e\u88c2\u7684\u6642\u7a7a\u6c99\u6f0f', img: IC('items/\u6642\u7a7a\u88c2\u75d5\u788e\u7247'), d: '\u54c8\u6c40\u5012\u4e0b\u6642\u6454\u788e\u7684\u6c99\u6f0f\uff0c\u6c99\u5b50\u9084\u5728\u5012\u8457\u6d41\u3002', need: 1, mobs: ['\u5927\u9b54\u6cd5\u5e2b \u54c8\u6c40'] }],
        rewards: { all: ['afk_hd_tome'] }, first: [['gold', 500000]].concat(CRYSTAL ? [[CRYSTAL, 200]] : []) }
    ]
  });
  var chState = function (i) { var p = P(); return p ? trialQStateFor(p, L.keyOf(line, i, QC(p))) : 0; };

  
  var ORIN_MAP = 'zone_12', ORIN_EVERY = 30 * 60 * 1000;
  var orinOn = function () { return mobs().some(function (m) { return alive(m) && m.afkHd === 'orin'; }); };

  
  var run = null, lastMap = null;
  var partyN = function () { var p = P(); return 1 + ((p && p.allies) || []).filter(function (a) { return a && !a._downed && (a.curHp || 0) > 0; }).length; };
  var canEnter = function () {
    var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
    if ((p.lv || 1) < 70) return '\u9700\u8981 Lv70\u3002';
    if (chState(6) < 1) return '\u5148\u5411\u55ac\u63a5\u53d6\u7b2c 7 \u7ae0\u300c\u54c8\u6c40\u7684\u6642\u7a7a\u300d\u3002';
    return null;
  };
  var enter = function () {
    var p = P(), why = canEnter(); if (why) { sys('<span class="text-amber-300">' + esc(NPC_N) + '\uff1a' + esc(why) + '</span>'); return false; }
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(MAP)) return false;
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    try { if (typeof closeWarehouseWindow === 'function') closeWarehouseWindow(); } catch (e) {}
    try { if (typeof saveSiegeBossHp === 'function') saveSiegeBossHp(); } catch (e) {}
    mapState.current = MAP; p.lastBattleMap = MAP;
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null];
    mapState.targetIdx = -1; mapState.forceBoss = false;
    run = { stage: 'wave', wave: 1, queue: [], killed: 0, need: 0, choice: null, curse: 0, scale: 1 + 0.25 * (partyN() - 1), choiceAt: 0 };
    lastMap = MAP; startWave(1);
    sys('<span class="font-bold" style="color:#c084fc">\u55ac\u5ff5\u5b8c\u5492\u8a9e\uff0c\u56db\u5468\u7684\u7246\u58c1\u50cf\u6c99\u5b50\u4e00\u6a23\u5d29\u843d\u2014\u2014\u4f60\u7ad9\u5728\u6578\u5341\u5e74\u524d\u7684\u8aaa\u8a71\u4e4b\u5cf6\u5730\u5e95\u3002\uff08\u968a\u4f0d ' + partyN() + ' \u4eba\uff1a\u982d\u76ee\u8207\u9b54\u754c\u602a HP ×' + run.scale.toFixed(2) + '\uff09</span>');
    try { if (typeof _vfxClearAll === 'function') _vfxClearAll(); } catch (e) {}
    try { if (typeof auditReset === 'function') auditReset(); } catch (e) {}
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
  var startWave = function (w) {
    run.stage = 'wave'; run.wave = w; run.killed = 0;
    var n = 3 + Math.floor(w / 4), q = [];
    n = W.GiranRoam?.waveSize(n) ?? n;
    for (var i = 0; i < n; i++) q.push(POOL[Math.floor(Math.random() * POOL.length)]);
    if (w % 4 === 0) q.push(ELITE);
    run.queue = q; run.need = q.length;
    sys('<span style="color:#c084fc">\u3010' + MAP_N.split('\uff0d')[0] + '\u3011\u7b2c ' + w + '\uff0f' + WAVES + ' \u6ce2\uff1a\u9b54\u754c\u7684\u88c2\u7e2b\u6e67\u51fa ' + q.length + ' \u96bb\u9b54\u754c\u602a\u3002</span>');
  };
  var startBoss = function (stage) {
    run.stage = stage; run.killed = 0; run.need = 1;
    run.queue = [stage === 'hardin' ? 'afk_hd_hardin' : (run.choice === 'stop' ? 'afk_hd_senis' : 'afk_hd_baph')];
    if (stage === 'hardin') sys('<span class="font-bold" style="color:#e879f9">\u300c\u771f\u662f\u4ee4\u4eba\u5931\u671b\u7684\u5b78\u751f\u5011\u3002\u300d\u9ed1\u888d\u7684\u5927\u9b54\u6cd5\u5e2b\u5f9e\u796d\u58c7\u5f8c\u8d70\u51fa\u4f86\u2014\u2014\u5927\u9b54\u6cd5\u5e2b \u54c8\u6c40\u3002</span>');
    else if (run.choice === 'stop') sys('<span class="font-bold" style="color:#38bdf8">\u4f60\u6253\u65b7\u4e86\u5c01\u5370\u5100\u5f0f\u3002\u796d\u58c7\u4e0a\u7684\u8cfd\u5c3c\u65af\u775c\u958b\u773c\u775b\uff0c\u5df4\u98a8\u7279\u7684\u9b54\u529b\u628a\u5979\u7684\u7fc5\u8180\u67d3\u6210\u4e86\u9ed1\u8272\u2014\u2014\u9ed1\u7ffc\u8cfd\u5c3c\u65af\uff01</span>');
    else sys('<span class="font-bold" style="color:#f97316">\u5c01\u5370\u5100\u5f0f\u5b8c\u6210\u4e86\u4e00\u534a\uff0c\u5df4\u98a8\u7279\u6399\u812b\u4e86\u675f\u7e1b\u2014\u2014\u5931\u63a7\u7684\u5df4\u98a8\u7279\uff01</span>');
  };
  var choiceBox = function (show) {
    try {
      var el = document.getElementById('afk-hd-choice');
      if (!show) { if (el) el.remove(); return; }
      if (el) return;
      el = document.createElement('div'); el.id = 'afk-hd-choice';
      el.style.cssText = 'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:60;background:rgba(15,23,42,.95);border:1px solid #a855f7;border-radius:10px;padding:12px 14px;max-width:min(92vw,520px);color:#e2e8f0;font-size:14px;box-shadow:0 8px 30px rgba(0,0,0,.6)';
      el.innerHTML = '<div style="font-weight:700;color:#e9d5ff;margin-bottom:6px">\u796d\u58c7\u4e0a\u7684\u5c01\u5370\u5100\u5f0f\u958b\u59cb\u4e86</div>'
        + '<div style="font-size:13px;color:#cbd5e1;margin-bottom:8px">\u54c8\u6c40\u8981\u628a\u8cfd\u5c3c\u65af\u7576\u6210\u6d3b\u796d\u54c1\u5c01\u5370\u5df4\u98a8\u7279\u3002\u4f60\u8981\u600e\u9ebc\u505a\uff1f\uff0830 \u79d2\u5167\u6c92\u9078\uff0c\u5100\u5f0f\u6703\u81ea\u5df1\u5b8c\u6210\uff09</div>'
        + '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-hdc="stop" style="flex:1 1 200px;padding:8px;border-radius:6px;background:#0c4a6e;border:1px solid #38bdf8;color:#fff;font-weight:700">\u963b\u6b62\u5c01\u5370\u5100\u5f0f\uff08\u6253\u9ed1\u7ffc\u8cfd\u5c3c\u65af\uff0c\u96e3\uff1b\u7b2c\u4e00\u6b21\u901a\u95dc\u591a\u4e00\u4ef6\u8033\u74b0\uff09</button>'
        + '<button type="button" data-hdc="ritual" style="flex:1 1 200px;padding:8px;border-radius:6px;background:#7c2d12;border:1px solid #f97316;color:#fff;font-weight:700">\u8b93\u5100\u5f0f\u5b8c\u6210\uff08\u6253\u5931\u63a7\u7684\u5df4\u98a8\u7279\uff0c\u8f03\u7c21\u55ae\uff09</button></div>';
      el.addEventListener('click', function (ev) { var b = ev.target.closest('[data-hdc]'); if (b) choose(b.getAttribute('data-hdc')); });
      document.body.appendChild(el);
    } catch (e) {}
  };
  var choose = function (c) {
    if (!run || run.stage !== 'choice') return false;
    run.choice = c === 'stop' ? 'stop' : 'ritual'; choiceBox(false);
    sys(run.choice === 'stop' ? '<span class="text-sky-300 font-bold">\u4f60\u6c7a\u5b9a\u963b\u6b62\u5c01\u5370\u5100\u5f0f\u3002\u8cfd\u5c3c\u65af\u88ab\u7d81\u5728\u796d\u58c7\u4e0a\uff0c\u671b\u8457\u4f60\u3002</span>' : '<span class="text-orange-300 font-bold">\u4f60\u5225\u904e\u982d\uff0c\u8b93\u5100\u5f0f\u7e7c\u7e8c\u9032\u884c\u3002</span>');
    startWave(CHOICE_AT + 1);
    return true;
  };
  var watchMap = function () {
    var cur = (typeof mapState !== 'undefined') ? mapState.current : null;
    if (cur !== lastMap) { if (lastMap === MAP && run) { run = null; choiceBox(false); try { recomputeStats(); } catch (e) {} } lastMap = cur; }
  };
  var victory = function () {
    var p = P(), got = [];
    run.stage = 'done';
    p.afkHdStats = p.afkHdStats || { clears: 0, stop: 0, ritual: 0 };
    p.afkHdStats.clears++; p.afkHdStats[run.choice === 'stop' ? 'stop' : 'ritual']++;
    if (p._afkHdDay !== dayKey()) {
      p._afkHdDay = dayKey(); gainItem(MARK, 1, true); got.push(DB.items[MARK].n + ' ×1');
      if (CRYSTAL && DB.items[CRYSTAL]) { gainItem(CRYSTAL, 30, true); got.push(DB.items[CRYSTAL].n + ' ×30'); }
    }
    if (run.choice === 'stop' && !p._afkHdTear) { p._afkHdTear = true; gainItem('afk_hd_tear', 1, true); got.push('<span class="text-sky-300 font-bold">\u8cfd\u5c3c\u65af\u7684\u6dda\u6ef4\u8033\u74b0</span>'); }
    sys('<span class="text-yellow-300 font-bold">\ud83c\udfc6 \u54c8\u6c40\u7684\u8eab\u5f71\u788e\u6210\u4e86\u6c99\uff0c\u6642\u7a7a\u7684\u7e2b\u9699\u958b\u59cb\u5d29\u584c\u3002</span>' + (got.length ? '\u4f60\u5f97\u5230\u4e86\uff1a' + got.join('\u3001') + '\u3002' : '\uff08\u4eca\u5929\u7684\u5370\u8a18\u5df2\u7d93\u9818\u904e\u4e86\uff09'));
    var t0 = run;
    setTimeout(function () { try { if (mapState.current === MAP && run === t0) { setMapSelectors(TOWN); changeMap(true); try { saveGame(); } catch (e) {} } } catch (e) {} }, 1500);
  };

  
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      var cur = (typeof mapState !== 'undefined') ? mapState.current : null;
      if (cur === MAP) {
        var keep = function () { if (!mapState.mobs[idx] || mapState.mobs[idx]._dead) mapState.mobs[idx] = null; };
        if (!run || run.stage === 'choice' || run.stage === 'done' || !run.queue.length) return keep();
        if ((run.stage === 'boss' || run.stage === 'hardin') && idx !== 1) return keep();
        var id = run.queue.shift(), b = DB.mobs[id]; if (!b) return keep();
        var m = B.place(idx, b, { mobId: id, _hdRun: true });
        var mult = run.scale * (run.stage === 'wave' ? 1.5 + 0.1 * run.wave : 1);
        m.hp = Math.max(1, Math.round(m.hp * mult)); m.curHp = m.hp;
        try { if ((m.boss || run.stage !== 'wave') && typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(m); } catch (e) {}
        try { if (!S().ff) renderMobs(); } catch (e) {}
        return;
      }
      var r = oSpawn.apply(this, arguments);
      try {
        var p = P(), m2 = mapState.mobs && mapState.mobs[idx];
        if (p && cur === ORIN_MAP && m2 && !m2.boss && chState(3) === 2 && !orinOn() && Date.now() >= (Number(p.afkHdOrin) || 0)) {
          p.afkHdOrin = Date.now() + ORIN_EVERY;
          var o = B.place(idx, DB.mobs.afk_hd_orin, { mobId: 'afk_hd_orin' });
          sys('<span class="font-bold" style="color:#fde68a">\ud83d\udcd6 \u5927\u9b54\u6cd5\u5e2b \u6b50\u6797\u5f9e\u5806\u6eff\u66f8\u7684\u89d2\u843d\u7ad9\u4e86\u8d77\u4f86\uff1a\u300c\u60f3\u8acb\u6559\uff1f\u5148\u8b93\u6211\u770b\u770b\u4f60\u7684\u672c\u4e8b\u3002\u300d</span>');
          try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(o); } catch (e) {}
          try { if (!S().ff) renderMobs(); } catch (e) {}
        }
      } catch (e) { console.warn('[AFK-hardin] orin', e); }
      return r;
    };
  }

  
  var member = function () { return B.party(); };
  var maxHpOf = function (t) { return t === P() ? (Number(t.mhp) || 1) : (Number(t.mhp) || Number(t.curHp) || 1); };
  var freeze = function (mob, t, skn) {
    var sk = { skn: skn, type: 'freeze', pbase: 200, alwaysHit: true };
    try { if (t === P()) applyMobMagic(mob, sk); else if (typeof applyMobMagicToAlly === 'function') applyMobMagicToAlly(mob, sk, t); } catch (e) {}
  };
  var cast = function (mob, sk) { try { castMobMagic(mob, sk); } catch (e) {} };
  var placeFree = function (id, extra) {
    var ms = mobs(), j = -1, q;
    for (q = 0; q < ms.length; q++) if (!ms[q] || ms[q]._dead) { j = q; break; }
    if (j < 0) for (q = 0; q < ms.length; q++) if (ms[q] && !ms[q].boss && !ms[q].afkHd && !ms[q].afkHdClone && !ms[q].afkHdShadow && ms[q].n !== '\u54c8\u6c40\u4e4b\u5f71') { j = q; break; }
    if (j < 0) return null;
    var m = B.place(j, DB.mobs[id], Object.assign({ mobId: id }, extra || {}));
    try { if (!S().ff) renderMobs(); } catch (e) {}
    return m;
  };
  var cloneOf = function (m) { return m && m.n === '\u54c8\u6c40\u4e4b\u5f71' && !m.afkHdClone && mobs().find(function (x) { return alive(x) && x.afkHdClone && x._hdOwner === m.uid; }); };
  var shadowsUp = function () { return mobs().some(function (x) { return alive(x) && x.afkHdShadow; }); };
  var fourAlive = function (except) { return mobs().filter(function (x) { return alive(x) && isFour(x) && x !== except; }); };

  
  var ELEM = [['\u706b\u7403', 'fire'], ['\u5ca9\u77f3\u788e\u64ca', 'earth'], ['\u98a8\u5203', 'wind'], ['\u51b0\u9310', 'water']];
  var hdTick = function () {
    var t = tk(), p = P(); if (!p) return;
    if (run && mapState.current === MAP && run.stage === 'choice' && t >= run.choiceAt) choose('ritual');
    mobs().forEach(function (m, i) {
      if (!alive(m)) return;
      var hf = m.curHp / (m.hp || 1);
      if (m.n === '\u54c8\u6c40\u4e4b\u5f71' && !m.afkHdClone && !m._hdSplit && hf <= 0.5) {
        var c = placeFree('afk_hd_clone');
        if (c) { m._hdSplit = true; c.hp = c.curHp = Math.max(1, Math.round(m.hp * 0.3)); c._hdOwner = m.uid; clog('<span class="font-bold" style="color:#a78bfa">\u3010\u5f71\u5206\u8eab\u3011</span>\u54c8\u6c40\u4e4b\u5f71\u4e00\u5206\u70ba\u4e8c\u2014\u2014\u5f71\u5206\u8eab\u5012\u4e0b\u4e4b\u524d\uff0c\u672c\u9ad4\u4e0d\u6703\u53d7\u5230\u50b7\u5bb3\u3002'); }
        return;
      }
      if (!m.afkHd) return;
      if (B.halted(m)) { ['_hdA', '_hdB', '_hdC'].forEach(function (k) { if (m[k]) m[k]++; }); return; }
      if (m._hdA == null) { m._hdA = t + (m.afkHd === 'orin' ? 120 : m.afkHd === 'senis' ? 300 : m.afkHd === 'baph' ? 250 : 450); m._hdB = t + 400; }
      if (m.afkHd === 'orin') {
        if (t >= m._hdA) { m._hdA = t + 120; clog('<span class="font-bold" style="color:#fde68a">\u3010\u56db\u5143\u7d20\u9f4a\u5c04\u3011</span>\u6b50\u6797\u4f9d\u5e8f\u653e\u51fa\u706b\u3001\u5730\u3001\u98a8\u3001\u6c34\u56db\u9053\u9b54\u6cd5\u2014\u2014\u90a3\u662f\u56db\u8272\u7684\u62db\u5f0f\u3002'); ELEM.forEach(function (e) { if (m.curHp > 0) cast(m, { skn: e[0], dmg: [2, 45], db: 60, ele: e[1] }); }); }
        if (t >= m._hdB) {
          m._hdB = t + 400;
          var top = member().sort(function (a, b) { return (b === P() ? b.hp : b.curHp) - (a === P() ? a.hp : a.curHp); })[0];
          if (top) { freeze(m, top, '\u6642\u9593\u505c\u6b62'); clog('<span class="font-bold" style="color:#93c5fd">\u3010\u6642\u9593\u505c\u6b62\u3011</span>\u6b50\u6797\u8b93' + (top === p ? '\u4f60' : (top._allyName || '\u50ad\u5175')) + '\u7684\u6642\u9593\u505c\u4e86\u4e0b\u4f86\u3002'); }
        }
        [0.7, 0.35].forEach(function (th, k) { var f = '_hdW' + k; if (!m[f] && hf <= th) { m[f] = true; m._hdWallUntil = t + 100; clog('<span class="font-bold" style="color:#fbbf24">\u3010\u934a\u91d1\u8b77\u58c1\u3011</span>\u6b50\u6797\u7051\u51fa\u934a\u91d1\u85e5\u5291\u2014\u201410 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%\u3002'); } });
      } else if (m.afkHd === 'senis') {
        if (t >= m._hdA) {
          m._hdA = t + 300;
          var al = GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed && (a.curHp || 0) > 0 && !(a._hdCharm > t); });
          if (al.length) { var a = al[Math.floor(Math.random() * al.length)]; a._hdCharm = t + 50; a._hdCharmHit = t; clog('<span class="font-bold" style="color:#f0abfc">\u3010\u9b45\u60d1\u3011</span>\u9ed1\u7ffc\u8cfd\u5c3c\u65af\u770b\u4e86 ' + esc(a._allyName || '\u50ad\u5175') + ' \u4e00\u773c\u2014\u20145 \u79d2\u5167\uff0c\u4ed6\u6703\u653b\u64ca\u81ea\u5df1\u4eba\u3002'); }
        }
        var lost = Math.min(3, Math.floor((1 - hf) / 0.25));
        if (run && lost > run.curse) { run.curse = lost; try { recomputeStats(); if (p.hp > p.mhp) p.hp = p.mhp; updateUI(); } catch (e) {} clog('<span class="font-bold" style="color:#7dd3fc">\u3010\u6d3b\u796d\u54c1\u7684\u8a5b\u5492\u3011</span>\u8cfd\u5c3c\u65af\u7684\u8a5b\u5492\u7e8f\u4e0a\u4e86\u4f60\uff1a\u6700\u5927 HP \u2212' + (5 * lost) + '%\uff08\u6253\u5b8c\u70ba\u6b62\uff09\u3002'); }
        if (!m._hdFly && hf <= 0.3) { m._hdFly = true; m._hdFlyUntil = t + 60; clog('<span class="font-bold" style="color:#a5b4fc">\u3010\u9ed1\u7ffc\u3011</span>\u9ed1\u7ffc\u8cfd\u5c3c\u65af\u5c55\u7fc5\u98db\u8d77\u2014\u20146 \u79d2\u5167\u8fd1\u6230\u653b\u64ca\u6253\u4e0d\u5230\u5979\u3002'); }
      } else if (m.afkHd === 'baph') {
        if (t >= m._hdA) { m._hdA = t + 250; var got = B.summon('afk_hd_skel', 3, {}); mobs().forEach(function (x) { if (alive(x) && x.mobId === 'afk_hd_skel' && !x._hdScaled) { x._hdScaled = true; x.hp = x.curHp = Math.round(x.hp * (run ? run.scale : 1)); } }); if (got) clog('<span class="font-bold" style="color:#f97316">\u3010\u60e1\u9b54\u5951\u7d04\u3011</span>\u5df4\u98a8\u7279\u5f9e\u5730\u5e95\u53ec\u559a\u4e86 ' + got + ' \u96bb\u9b54\u754c\u7684\u9ab7\u9acf\u3002'); }
        if (!m._hdRage && hf <= 0.5) { m._hdRage = true; m.atkSpd = (Number(m.atkSpd) || 1.5) / 1.5; m._baseAtkSpd = m.atkSpd; clog('<span class="font-bold" style="color:#ef4444">\u3010\u5931\u63a7\u3011</span>\u5df4\u98a8\u7279\u5b8c\u5168\u5931\u53bb\u4e86\u7406\u667a\u2014\u2014\u653b\u64ca\u901f\u5ea6 +50%\uff0c\u53d7\u5230\u7684\u50b7\u5bb3 +20%\u3002'); }
      } else if (m.afkHd === 'hardin') {
        if (t >= m._hdA) {
          m._hdA = t + 450;
          clog('<span class="font-bold" style="color:#e879f9">\u3010\u77e5\u8b58\u7684\u4ee3\u50f9\u3011</span>\u54c8\u6c40\u7ffb\u958b\u7981\u66f8\uff1a\u300c\u77e5\u8b58\u662f\u8981\u4ed8\u51fa\u4ee3\u50f9\u7684\u3002\u300d\u2014\u2014\u5168\u968a\u88ab\u5c01\u5370\u9b54\u6cd5\uff0c\u4e26\u88ab\u5438\u8d70 10% MP\u3002');
          cast(m, { skn: '\u77e5\u8b58\u7684\u4ee3\u50f9', type: 'magicseal', pbase: 80, alwaysHit: true });
          member().forEach(function (x) { if (x === p) p.mp = Math.max(0, (Number(p.mp) || 0) - Math.round((Number(p.mmp) || 0) * 0.1)); else if (x.mp != null) x.mp = Math.max(0, (Number(x.mp) || 0) - Math.round((Number(x.mmp) || 0) * 0.1)); });
        }
        var steps = [[0.75, ['afk_hd_sh_fire']], [0.5, ['afk_hd_sh_earth', 'afk_hd_sh_wind']], [0.25, ['afk_hd_sh_water']]];
        steps.forEach(function (s, k) {
          var f = '_hdS' + k; if (m[f] || hf > s[0]) return; m[f] = true;
          var names = [];
          s[1].forEach(function (id) { var x = placeFree(id, { _hdShadowOf: m.uid }); if (x) { x.hp = x.curHp = Math.round(x.hp * (run ? run.scale : 1)); names.push(x.n); } });
          if (names.length) clog('<span class="font-bold" style="color:#c084fc">\u3010\u5f1f\u5b50\u7684\u5f71\u5b50\u3011</span>\u54c8\u6c40\u53ec\u559a\u4e86' + names.join('\u3001') + '\u2014\u2014\u5f71\u5b50\u6d3b\u8457\u7684\u6642\u5019\uff0c\u54c8\u6c40\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%\u3002');
        });
      }
    });
    
    GiranPartyView.combatAllies(p).forEach(function (a) {
      if (!a || !(a._hdCharm > t) || a._downed || t - (a._hdCharmHit || 0) < 10) return;
      a._hdCharmHit = t;
      var vs = member().filter(function (x) { return x !== a; }); if (!vs.length) return;
      var v = vs[Math.floor(Math.random() * vs.length)], d = B.hurt(v, maxHpOf(v) * 0.04);
      clog('<span style="color:#f0abfc">\u88ab\u9b45\u60d1\u7684 ' + esc(a._allyName || '\u50ad\u5175') + ' \u653b\u64ca\u4e86' + (v === p ? '\u4f60' : esc(v._allyName || '\u50ad\u5175')) + '\uff08' + d + '\uff09</span>');
    });
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      try { watchMap(); } catch (e) {}
      var t0 = tk(), r = oTick.apply(this, arguments);
      if (tk() !== t0) { try { hdTick(); } catch (e) { console.warn('[AFK-hardin] tick', e); } }
      return r;
    };
  }
  
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) { if (run && run.curse > 0 && mapState.current === MAP) p.mhp = Math.max(1, Math.round((p.mhp || 0) * (1 - 0.05 * run.curse))); });

  
  var mod = function (actor, target, v, kind) {
    var t = tk();
    if (actor && actor._hdCharm > t && target && target.afkHd === 'senis') return 0;
    if (!target) return v;
    if (target.n === '\u54c8\u6c40\u4e4b\u5f71' && !target.afkHdClone && cloneOf(target)) return 0;
    if (isFour(target) && fourAlive(target).length) v *= 0.8;
    if (target.afkHd === 'orin' && t < (target._hdWallUntil || 0)) v *= 0.5;
    if (target.afkHd === 'senis' && t < (target._hdFlyUntil || 0) && kind === 'melee') return 0;
    if (target.afkHd === 'baph' && target._hdRage) v *= 1.2;
    if (target.afkHd === 'hardin' && shadowsUp()) v *= 0.5;
    return v;
  };
  var hooked = false;
  var hookDmg = function () {
    var C = W.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function') return; hooked = true;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) { var v = o.apply(this, arguments); try { if (v > 0) { var w = mod(actor, target, v, opt && opt.kind); if (w !== v) v = Math.floor(w); } } catch (e) {} return v; };
  };
  hookDmg(); W.addEventListener('load', hookDmg);

  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mobs()[idx];
      if (m && !m._dead && m.afkHd === 'hardin' && !m._hdRevived) {
        m._hdRevived = true; m.curHp = Math.round(m.hp * 0.3);
        clog('<span class="font-bold" style="color:#e879f9;text-shadow:0 0 8px #701a75">\u3010\u7981\u5492\u30fb\u6c38\u751f\u3011</span>\u54c8\u6c40\u5012\u4e0b\u53c8\u7ad9\u4e86\u8d77\u4f86\uff1a\u300c\u6211\u8ffd\u6c42\u7684\uff0c\u5c31\u662f\u4e0d\u6703\u6b7b\u3002\u300d\u2014\u2014\u4ee5 30% HP \u5fa9\u6d3b\u3002');
        try { if (!S().ff) renderMobs(); } catch (e) {}
        return;
      }
      var r = oKill.apply(this, arguments);
      try {
        if (m && m._dead && !m._hdDone) {
          m._hdDone = true;
          if (isFour(m)) {
            var rest = fourAlive(m);
            if (rest.length === 1 && !rest[0]._hdEnraged) { var x = rest[0]; x._hdEnraged = true; x.atkSpd = (Number(x.atkSpd) || 2) / 1.3; x._baseAtkSpd = x.atkSpd; clog('<span class="font-bold" style="color:#ef4444">\u300c\u70ba\u4e86\u8001\u5e2b\u2026\u2026\uff01\u300d</span>' + esc(x.n) + ' \u72c2\u66b4\u4e86\u2014\u2014\u653b\u64ca\u901f\u5ea6 +30%\u3002'); }
          }
          if (m.afkHd === 'orin') {
            var got = [];
            if (CRYSTAL && DB.items[CRYSTAL]) { var c = 20 + Math.floor(Math.random() * 21); gainItem(CRYSTAL, c, true); got.push(DB.items[CRYSTAL].n + ' ×' + c); }
            if (Math.random() < 0.1) { gainItem('item_olin_diary', 1, true); got.push(DB.items.item_olin_diary.n); }
            if (DB.items.relic_orin_ring && Math.random() < 0.01) { gainItem('relic_orin_ring', 1, true); got.push('<span class="text-yellow-300 font-bold">' + DB.items.relic_orin_ring.n + '</span>'); }
            sys('<span class="text-amber-200">\u6b50\u6797\u653e\u4e0b\u6cd5\u6756\uff1a\u300c\u4e0d\u932f\u3002\u300d\u4ed6\u585e\u7d66\u4f60\uff1a' + (got.join('\u3001') || '\u4e00\u53e5\u7a31\u8b9a') + '</span>');
          }
          if (m._hdRun && run && mapState.current === MAP && run.stage !== 'done') {
            run.killed++;
            if (run.killed >= run.need) {
              if (run.stage === 'wave') {
                if (run.wave === CHOICE_AT) { run.stage = 'choice'; run.choiceAt = tk() + CHOICE_WAIT; choiceBox(true); sys('<span class="font-bold" style="color:#e9d5ff">\u796d\u58c7\u4eae\u4e86\u8d77\u4f86\u2014\u2014\u54c8\u6c40\u958b\u59cb\u4e86\u5c01\u5370\u5100\u5f0f\u3002<button type="button" class="btn px-2 py-0.5 ml-1" onclick="__afkHardin.choose(\'stop\')">\u963b\u6b62\u5c01\u5370\u5100\u5f0f</button><button type="button" class="btn px-2 py-0.5 ml-1" onclick="__afkHardin.choose(\'ritual\')">\u8b93\u5100\u5f0f\u5b8c\u6210</button></span>'); }
                else if (run.wave < WAVES) startWave(run.wave + 1);
                else startBoss('boss');
              } else if (run.stage === 'boss') startBoss('hardin');
              else if (run.stage === 'hardin') victory();
            }
          }
        }
      } catch (e) { console.warn('[AFK-hardin] kill', e); }
      return r;
    };
  }

  
  var EXCH = [
    { key: 'crystal', id: CRYSTAL, n: 50, cost: 1 },
    { key: 'hatin', id: 'item_hatin_diary', n: 1, cost: 3 },
    { key: 'olin', id: 'item_olin_diary', n: 1, cost: 3 },
    { key: 'tome', id: 'afk_hd_tome', n: 1, cost: 6 },
    { key: 'tear', id: 'afk_hd_tear', n: 1, cost: 6 }
  ].filter(function (x) { return x.id && DB.items[x.id]; });
  var exchange = function (key) {
    var x = EXCH.filter(function (e) { return e.key === key; })[0]; if (!x) return '\u6c92\u6709\u9019\u500b\u9078\u9805\u3002';
    if (!K.take(MARK, x.cost)) return DB.items[MARK].n + '\u4e0d\u5920\uff08\u9700\u8981 ' + x.cost + '\uff09\u3002';
    gainItem(x.id, x.n, true);
    sys('<span class="text-fuchsia-300">' + esc(NPC_N) + '\u6536\u4e0b ' + x.cost + ' \u500b' + esc(DB.items[MARK].n) + '\uff0c\u4ea4\u7d66\u4f60 ' + esc(DB.items[x.id].n) + ' ×' + x.n + '\u3002</span>');
    try { renderTabs(true); saveGame(); } catch (e) {}
    return null;
  };
  var ui = { err: '' };
  var paintJoe = function (div) {
    var box = div.querySelector('#afk-hd-joe'); if (!box) return;
    var p = P(); if (!p) return;
    var why = canEnter(), st = p.afkHdStats || { clears: 0, stop: 0, ritual: 0 }, today = p._afkHdDay === dayKey();
    var h = '<div class="ax-h">\u54c8\u6c40\u7684\u6642\u7a7a\uff08\u968a\u4f0d\u526f\u672c\uff09</div>'
      + '<div class="ax-note">\u56de\u5230\u6578\u5341\u5e74\u524d\u7684\u8aaa\u8a71\u4e4b\u5cf6\u5730\u5e95\uff1a\u5b88\u4f4f 12 \u6ce2\u9b54\u754c\u602a\uff0c\u7b2c 6 \u6ce2\u5f8c\u9078\u64c7\u8981\u4e0d\u8981\u963b\u6b62\u5c01\u5370\u5100\u5f0f\uff0c\u7b2c 12 \u6ce2\u5f8c\u6253\u5012\u9ed1\u7ffc\u8cfd\u5c3c\u65af\u6216\u5931\u63a7\u7684\u5df4\u98a8\u7279\uff0c\u6700\u5f8c\u662f\u5927\u9b54\u6cd5\u5e2b \u54c8\u6c40\u3002'
      + '\u982d\u76ee\u8207\u9b54\u754c\u602a\u7684 HP \u6703\u96a8\u968a\u4f0d\u4eba\u6578\u8b8a\u9ad8\uff08\u6bcf\u591a\u4e00\u540d\u6d3b\u8457\u7684\u50ad\u5175 +25%\uff09\u3002\u6b21\u6578\u4e0d\u9650\uff1b\u6bcf\u5929\u7b2c\u4e00\u6b21\u901a\u95dc\u5f97\u5230 \u54c8\u6c40\u7684\u9b54\u6cd5\u5370\u8a18 ×1\u3002\u4e2d\u9014\u96e2\u958b\u6216\u5012\u4e0b\u8981\u91cd\u4f86\u3002</div>'
      + '<div class="ax-note">\u901a\u95dc ' + st.clears + ' \u6b21\uff08\u963b\u6b62\u5100\u5f0f ' + st.stop + '\u3001\u8b93\u5100\u5f0f\u5b8c\u6210 ' + st.ritual + '\uff09\u3000\u4eca\u5929\u7684\u5370\u8a18\uff1a' + (today ? '<b style="color:#86efac">\u5df2\u9818</b>' : '<b style="color:#fde68a">\u9084\u6c92\u9818</b>') + '</div>';
    h += K.rowHtml({ key: 'enter', name: '\u9032\u5165\u54c8\u6c40\u7684\u6642\u7a7a', color: '#e9d5ff', desc: '\u9700\u8981 Lv70\uff0c\u4e26\u63a5\u53d6\u7b2c 7 \u7ae0\u300c\u54c8\u6c40\u7684\u6642\u7a7a\u300d\u3002', why: why || '', btns: [['enter', '\u9032\u5165', !why]] }, 'data-hd');
    h += '<div class="ax-h">\u7528\u54c8\u6c40\u7684\u9b54\u6cd5\u5370\u8a18\u4ea4\u63db</div>' + K.matBar([MARK]);
    EXCH.forEach(function (x) { var d = DB.items[x.id]; h += K.rowHtml({ key: x.key, ico: K.itemIco(x.id), name: esc(d.n) + (x.n > 1 ? ' ×' + x.n : ''), color: '#fde68a', req: K.reqTxt(K.have(MARK), x.cost, DB.items[MARK].n), btns: [['x:' + x.key, '\u4ea4\u63db', K.have(MARK) >= x.cost]] }, 'data-hd'); });
    if (ui.err) h += '<div class="ax-err">' + esc(ui.err) + '</div>';
    K.repaint(box, h);
  };
  var renderJoe = function (div) {
    if (!div) return; K.css(); ui.err = '';
    div.innerHTML = '<div class="afk-ax"><div class="ax-lore">\u300c\u8001\u5e2b\u6559\u6703\u6211\u7684\u7b2c\u4e00\u4ef6\u4e8b\uff0c\u662f\u77e5\u8b58\u6703\u5403\u4eba\u3002\u300d</div></div>';
    L.render(line, div);
    var box = document.createElement('div'); box.className = 'afk-ax'; box.id = 'afk-hd-joe'; div.appendChild(box);
    paintJoe(div);
    if (!div.__afkHdBound) {
      div.__afkHdBound = true;
      div.addEventListener('click', function (ev) {
        var b = ev.target.closest('button[data-hd]'); if (!b || b.disabled || !div.querySelector('#afk-hd-joe')) return;
        var a = b.getAttribute('data-hd');
        if (a === 'enter') { enter(); return; }
        if (a.indexOf('x:') === 0) { ui.err = exchange(a.slice(2)) || ''; paintJoe(div); }
      });
    }
  };
  K.addNpc(TOWN, { id: NPC_ID, n: NPC_N, title: '\u5360\u535c\u5e2b', type: 'quest',
    d: '\u54c8\u6c40\u7684\u5f1f\u5b50\u4e4b\u4e00\uff0c\u5f8c\u4f86\u6295\u5411\u7279\u7f85\u65af\u7684\u5360\u535c\u5e2b\u3002\u4ed6\u60f3\u77e5\u9053\u7576\u5e74\u8aaa\u8a71\u4e4b\u5cf6\u5730\u5e95\u767c\u751f\u4e86\u4ec0\u9ebc\u4e8b\u2014\u2014\u652f\u7dda\u300c\u77e5\u8b58\u8207\u80cc\u53db\u300d\u8207\u968a\u4f0d\u526f\u672c\u300c\u54c8\u6c40\u7684\u6642\u7a7a\u300d\u3002' }, '2767');
  K.hookNpc(NPC_ID, NPC_N, '\u5360\u535c\u5e2b', renderJoe);

  W.__afkHardin = { growthRestore:function(q){run=JSON.parse(JSON.stringify(q));lastMap=MAP;}, line: line, MAP: MAP, NPC_ID: NPC_ID, MARK: MARK, SET: SET, EXCH: EXCH, enter: enter, canEnter: canEnter, choose: choose, exchange: exchange,
    run: function () { return run; }, tick: hdTick, mod: mod, protectingClone: cloneOf, startWave: startWave, startBoss: startBoss, partyN: partyN, renderJoe: renderJoe, WAVES: WAVES };
})();

}catch(e){try{console.error("[pack] afk-hardin.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore, K = W.__afkNpcKit;
  if (T && T.register) T.register({ id: 'lorehalpas', name: '\u7d42\u7ae0\u5287\u60c5\u300c\u95c7\u9f8d\u7684\u4f4e\u8a9e\u300d\u8207\u95c7\u9f8d\u54c8\u723e\u5df4\u65af', group: '\u904a\u6232\u5167\u5bb9',
    desc: '\u71c3\u67f3\u6751\u5967\u62c9\u5947\u91cc\u4e9e\u767c\u6d3e\u7684\u7d42\u7ae0 Lv85\uff5e100\uff085 \u7ae0\uff0c\u734e\u52f5\u95c7\u9f8d\u7375\u4eba\u5957\u88dd\uff09\uff1b\u706b\u7130\u4e4b\u5f71\uff08\u771f\u8eab\uff09\u3001\u95c7\u9f8d \u54c8\u723e\u5df4\u65af\uff1b\u53cd\u738b\u80af\u6069\u3001\u6b7b\u4ea1\u9a0e\u58eb\u6280\u80fd\u91cd\u505a' });
  if (T && !T.enabled('lorehalpas')) return;
  if (!L || !K || typeof DB === 'undefined' || !DB.maps) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };   
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var IC = function (p) { return 'assets/icons/' + p + '.png'; };
  var esc = L.esc, sys = L.sys, clog = L.clog, B = L.boss;
  var dayKey = function () { return Math.floor((Date.now() + 8 * 3600000) / 86400000); };
  var CRYSTAL = (function () { try { return W.AFK_TTMI_ITEMS.resolve(7102) || null; } catch (e) { return null; } })();
  var alive = function (m) { return !!(m && !m._dead && m.curHp > 0); };
  var mobs = function () { return (typeof mapState !== 'undefined' && mapState.mobs) || []; };
  var NPC_ID = 'npc_orachilia', NPC_N = '\u5967\u62c9\u5947\u91cc\u4e9e', TOWN = 'town_gludio';
  var dia = function (n) { try { var r = W.pandoraAdjustSharedDiamonds(n) || {}; return !!r.ok; } catch (e) { return false; } };

  
  var SET_TXT = '\u3010\u95c7\u9f8d\u7375\u4eba\u30112 \u4ef6\uff1a\u984d\u5916\u50b7\u5bb3 +2\u3001\u6700\u5927 HP +100\uff1b3 \u4ef6\uff1a\u518d \u50b7\u5bb3\u6e1b\u514d +2\u3001\u9b54\u9632 +10\uff1b4 \u4ef6\uff1a\u518d \u984d\u5916\u50b7\u5bb3 +3\u3001\u984d\u5916\u547d\u4e2d +3\u3001\u6700\u5927 HP +200\u3001\u9b54\u6cd5\u50b7\u5bb3 +2\u3002';
  var SET = ['afk_hp_helm', 'afk_hp_gloves', 'afk_hp_boots', 'afk_hp_armor'];
  var gear = {
    afk_hp_helm: { n: '\u95c7\u9f8d\u7375\u4eba\u7684\u982d\u76d4', type: 'arm', slot: 'helm', ac: 6, mr: 10, mhp: 100, hpR: 5, safe: 6, img: IC('armors/\u9a0e\u58eb\u9762\u7532'), d: '\u5149\u9f8d\u70ba\u8ffd\u7375\u95c7\u9f8d\u7684\u4eba\u6253\u9020\u7684\u982d\u76d4\u3002AC 6\u3001\u9b54\u9632 +10\u3001\u6700\u5927 HP +100\u3001HP \u81ea\u7136\u6062\u5fa9 +5\u3002' },
    afk_hp_gloves: { n: '\u95c7\u9f8d\u7375\u4eba\u7684\u624b\u5957', type: 'arm', slot: 'gloves', ac: 5, extraHit: 4, extraDmg: 2, safe: 6, img: IC('armors/\u60e1\u9b54\u624b\u5957'), d: '\u6307\u7bc0\u5d4c\u8457\u9f8d\u9aa8\u7684\u624b\u5957\u3002AC 5\u3001\u984d\u5916\u547d\u4e2d +4\u3001\u984d\u5916\u50b7\u5bb3 +2\u3002' },
    afk_hp_boots: { n: '\u95c7\u9f8d\u7375\u4eba\u7684\u9577\u9774', type: 'arm', slot: 'boots', ac: 5, er: 4, mr: 8, mhp: 80, safe: 6, img: IC('armors/\u5f71\u5b50\u9577\u9774'), d: '\u8e29\u904e\u56db\u9f8d\u5de2\u7a74\u7684\u9577\u9774\u3002AC 5\u3001\u8ff4\u907f +4\u3001\u9b54\u9632 +8\u3001\u6700\u5927 HP +80\u3002' },
    afk_hp_armor: { n: '\u95c7\u9f8d\u7375\u4eba\u7684\u76d4\u7532', type: 'arm', slot: 'armor', ac: 14, dr: 4, mr: 10, mhp: 150, safe: 6, img: IC('armors/\u92fc\u9435\u91d1\u5c6c\u76d4\u7532'), d: '\u7528\u54c8\u723e\u5df4\u65af\u7684\u9006\u9c57\u88dc\u5f37\u7684\u93a7\u7532\u3002AC 14\u3001\u50b7\u5bb3\u6e1b\u514d +4\u3001\u9b54\u9632 +10\u3001\u6700\u5927 HP +150\u3002' },
    afk_hp_flame_cloak: { n: '\u706b\u7130\u4e4b\u5f71\u7684\u6597\u7bf7', type: 'arm', slot: 'cloak', ac: 5, mr: 15, resFire: 30, extraDmg: 2, mdmg: 2, safe: 6, c: 'text-orange-300', img: IC('armors/\u51a5\u6cd5\u8ecd\u738b\u6597\u7bf7'),
      d: '\u9b54\u65cf\u4e4b\u4e3b\u706b\u7130\u4e4b\u5f71\u5012\u4e0b\u5f8c\u7559\u4e0b\u7684\u6597\u7bf7\uff0c\u5230\u73fe\u5728\u9084\u5728\u60b6\u71d2\u3002AC 5\u3001\u9b54\u9632 +15\u3001\u706b\u5c6c\u6027\u6297\u6027 +30\u3001\u984d\u5916\u50b7\u5bb3 +2\u3001\u9b54\u6cd5\u50b7\u5bb3 +2\u3002' },
    afk_hp_eye: { n: '\u95c7\u9f8d\u4e4b\u773c', type: 'acc', slot: 'ear', ac: 3, mr: 15, mhp: 150, extraDmg: 3, extraHit: 3, mdmg: 3, safe: 5, c: 'text-fuchsia-300', img: IC('accessories/\u4e0d\u6b7b\u8033\u74b0'),
      d: '\u54c8\u723e\u5df4\u65af\u5931\u53bb\u7684\u8a18\u61b6\u51dd\u6210\u7684\u773c\u775b\u3002AC 3\u3001\u9b54\u9632 +15\u3001\u6700\u5927 HP +150\u3001\u984d\u5916\u50b7\u5bb3 +3\u3001\u984d\u5916\u547d\u4e2d +3\u3001\u9b54\u6cd5\u50b7\u5bb3 +3\u3002' }
  };
  Object.keys(gear).forEach(function (id) { var g = gear[id]; g.c = g.c || 'text-indigo-300'; g.p = 100000; g.req = 'all'; if (SET.indexOf(id) >= 0) g.d += SET_TXT; L.addItem(id, g); });
  L.defineSet({ name: '\u95c7\u9f8d\u7375\u4eba', ids: SET, tiers: [[2, { extraDmg: 2, mhp: 100 }], [3, { dr: 2, mr: 10 }], [4, { extraDmg: 3, extraHit: 3, mhp: 200, mdmg: 2 }]] });
  var SCALE = 'afk_hp_scale', HEART = 'afk_hp_heart', SEED = 'afk_hp_seed';
  L.addItem(SCALE, { n: '\u95c7\u9f8d\u7684\u9c57\u7247', type: 'etc', noUse: true, c: 'text-indigo-300', img: IC('items/\u5149\u660e\u7684\u9c57\u7247'), d: '\u95c7\u9f8d\u54c8\u723e\u5df4\u65af\u8eab\u4e0a\u525d\u843d\u7684\u9c57\u7247\uff0c\u9ed1\u5f97\u50cf\u6c92\u6709\u661f\u661f\u7684\u591c\u3002\u53ef\u4ee5\u4ea4\u7d66\u5967\u62c9\u5947\u91cc\u4e9e\u4ea4\u63db\u7269\u54c1\uff1b\u4e5f\u662f\u4e4b\u5f8c\u4e8c\u8f49\u88dd\u5099\u7684\u6750\u6599\u3002' });
  L.addItem(HEART, { n: '\u95c7\u9f8d\u4e4b\u5fc3', type: 'etc', noUse: true, c: 'text-fuchsia-300', img: IC('items/\u54c0\u77f3\u6c34\u6676'), d: '\u54c8\u723e\u5df4\u65af\u80f8\u53e3\u90a3\u9846\u9084\u5728\u8df3\u52d5\u7684\u5fc3\u3002\u53ef\u4ee5\u4ea4\u7d66\u5967\u62c9\u5947\u91cc\u4e9e\u505a\u6210\u95c7\u9f8d\u4e4b\u773c\uff1b\u4e5f\u662f\u4e4b\u5f8c\u4e8c\u8f49\u88dd\u5099\u7684\u6750\u6599\u3002' });
  L.addItem(SEED, { n: '\u751f\u547d\u4e4b\u6a39\u7684\u7a2e\u5b50', type: 'etc', noUse: true, c: 'text-emerald-300', img: IC('items/\u53ec\u559a\u7403\u788e\u7247'), d: '\u56db\u9f8d\u8a18\u61b6\u88e1\u5171\u540c\u6307\u5411\u7684\u7a2e\u5b50\u3002\u54c8\u723e\u5df4\u65af\u60f3\u8981\u7684\u5c31\u662f\u5b83\u3002\u4e4b\u5f8c\u4e8c\u8f49\u5167\u5bb9\u7684\u6750\u6599\u3002' });

  
  var mk = function (id, def, anim) { return L.addMob(id, Object.assign({ s: 'L', beh: '\u4e3b\u52d5', goldMin: 0, goldMax: 0 }, def), anim); };
  mk('afk_hp_flame', { n: '\u706b\u7130\u4e4b\u5f71\uff08\u771f\u8eab\uff09', lv: 96, boss: true, race: '\u60e1\u9b54', e: 'fire', hp: 400000, ac: -85, mr: 150, exp: 40000, goldMin: 20000, goldMax: 40000,
    atkSpd: 1.5, dmg: [4, 90], db: 180, hit: 130, afkHp: 'flame',
    mag: { skn: '\u5730\u7344\u706b', cd: 90, dmg: [3, 200], db: 300, ele: 'fire', alwaysHit: true }, mag2: { skn: '\u706b\u7130\u98a8\u66b4', cd: 120, chance: 0.5, dmg: [5, 80], db: 250, ele: 'fire' } }, '\u706b\u7130\u4e4b\u5f71');
  mk('afk_hp_halpas', { n: '\u95c7\u9f8d \u54c8\u723e\u5df4\u65af', lv: 105, boss: true, race: '\u9f8d', e: 'none', hp: 1500000, ac: -100, mr: 250, exp: 120000, goldMin: 50000, goldMax: 100000,
    atkSpd: 1.5, dmg: [5, 100], db: 280, hit: 160, afkHp: 'halpas',
    mag: { skn: '\u95c7\u9f8d\u7684\u722a\u64ca', cd: 60, chance: 0.5, dmg: [4, 150], db: 350, ele: 'none' } }, '\u5df4\u62c9\u5361\u65af');
  mk('afk_hp_kenn_guard', { n: '\u9ed1\u9a0e\u58eb\u89aa\u885b', lv: 70, race: '\u9ed1\u9a0e\u58eb', e: 'none', s: 'S', hp: 6000, ac: -50, mr: 50, exp: 1500, atkSpd: 1.2, dmg: [3, 30], db: 40, hit: 70 }, '\u6697\u9ed1\u9ed1\u9a0e\u58eb');
  var BREATH = { skn: '\u95c7\u4e4b\u5410\u606f', dmg: [6, 100], db: 300, ele: 'none', alwaysHit: true };
  var ECHO = [
    { skn: '\u95c7\u9f8d\u30fb\u5730\u9707', dmg: [5, 90], db: 280, ele: 'earth', alwaysHit: true, from: '\u5b89\u5854\u745e\u65af' },
    { skn: '\u95c7\u9f8d\u30fb\u8a5b\u5492\u4e4b\u6c34', dmg: [5, 90], db: 260, ele: 'water', alwaysHit: true, sec: { type: 'freeze', pbase: 120 }, from: '\u6cd5\u5229\u6602' },
    { skn: '\u95c7\u9f8d\u30fb\u696d\u706b', dmg: [5, 100], db: 300, ele: 'fire', alwaysHit: true, from: '\u5df4\u62c9\u5361\u65af' },
    { skn: '\u95c7\u9f8d\u30fb\u66b4\u98a8', dmg: [5, 90], db: 280, ele: 'wind', alwaysHit: true, from: '\u6797\u5fb7\u62dc\u723e' }
  ];
  try { [BREATH.skn].concat(ECHO.map(function (e) { return e.skn; })).forEach(function (n) { MOB_PARTY_AOE_SKILLS.add(n); }); } catch (e) {}
  var GUARDS = ['afk_ttmi_72', 'afk_ttmi_73', 'afk_ttmi_74', 'afk_ttmi_75', 'afk_ttmi_76', 'afk_ttmi_77', 'afk_ttmi_78', 'afk_ttmi_79'].filter(function (id) { return !!DB.mobs[id]; });
  var DK_SKEL = ['afk_ttmi_180', 'afk_ttmi_182'].filter(function (id) { return !!DB.mobs[id]; });
  if (!DK_SKEL.length && DB.mobs.skel_axe) DK_SKEL.push('skel_axe');
  try {
    var TTMI = {}; try { (W.AFK_TTMI_ITEMS && W.AFK_TTMI_ITEMS.items || []).forEach(function (id) { TTMI[id] = 1; }); } catch (e) {}
    var cp = function (to, from) { if (typeof MOB_DROPS !== 'undefined' && !MOB_DROPS[to] && MOB_DROPS[from]) MOB_DROPS[to] = MOB_DROPS[from].filter(function (x) { return !TTMI[x[0]]; }).map(function (x) { return x.slice(); }); };   
    cp('\u706b\u7130\u4e4b\u5f71\uff08\u771f\u8eab\uff09', '\u706b\u7130\u4e4b\u5f71'); cp('\u95c7\u9f8d \u54c8\u723e\u5df4\u65af', '\u5df4\u62c9\u5361\u65af'); cp('\u9ed1\u9a0e\u58eb\u89aa\u885b', '\u6697\u9ed1\u9ed1\u9a0e\u58eb');
  } catch (e) {}

  
  var ARENA = {
    flame: { map: 'afk_flame_depth', n: '\u6697\u5f71\u795e\u6bbf\u6700\u6df1\u8655', boss: 'afk_hp_flame', ch: 3, bg: 'assets/area/\u5730\u76e3\u6df1\u5c64.jpg', desc: '\u6697\u5f71\u795e\u6bbf\u6700\u6df1\u8655\u7684\u706b\u7130\u796d\u58c7\u3002\u9b54\u65cf\u4e4b\u4e3b\u706b\u7130\u4e4b\u5f71\u5728\u9019\u88e1\u6307\u63ee\u4e0d\u6b7b\u7684\u7279\u5225\u90e8\u968a\u3002' },
    halpas: { map: 'afk_halpas_nest', n: '\u6642\u7a7a\u88c2\u75d5\uff0d\u95c7\u9f8d\u7684\u5de2', boss: 'afk_hp_halpas', ch: 4, bg: 'assets/area/1920x1080/\u6642\u7a7a\u88c2\u75d5\u6230\u5834.jpg', desc: '\u6642\u7a7a\u88c2\u75d5\u7684\u76e1\u982d\uff0c\u88ab\u5409\u723e\u5854\u65af\u559a\u9192\u7684\u95c7\u9f8d\u54c8\u723e\u5df4\u65af\u5728\u9019\u88e1\u7b49\u5f85\u751f\u547d\u4e4b\u6a39\u3002' }
  };
  Object.keys(ARENA).forEach(function (k) {
    var a = ARENA[k];
    DB.maps[a.map] = k === 'flame' ? [a.boss].concat(GUARDS) : [a.boss];
    try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([a.map]); } catch (e) {}
    try { SPECIAL_AREA_BG[a.map] = a.bg; } catch (e) {}
    try { if (typeof MAP_DESC !== 'undefined' && !MAP_DESC[a.map]) MAP_DESC[a.map] = a.desc; } catch (e) {}
    try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[a.map] = a.n; } catch (e) {}
  });
  var HALPAS_LIMIT = 12000;   

  
  var dragonNames = function (key) { return Object.keys(DB.mobs).map(function (id) { return DB.mobs[id]; }).filter(function (m) { return m && m.boss && m.n && m.n.indexOf(key) >= 0; }).map(function (m) { return m.n; }).filter(function (n, i, a) { return a.indexOf(n) === i; }); };
  var GUARD_N = GUARDS.map(function (id) { return DB.mobs[id].n; });
  var mem = function (key, id) { return { id: id, n: key + '\u7684\u8a18\u61b6', img: IC('items/\u5149\u660e\u7684\u9c57\u7247'), d: key + '\u8eab\u4e0a\u6b98\u7559\u7684\u8a18\u61b6\u788e\u7247\uff0c\u88e1\u9762\u4e00\u76f4\u6709\u500b\u8072\u97f3\u5728\u547c\u559a\uff1a\u300c\u5b69\u5b50\u2026\u2026\u300d', need: 1, mobs: dragonNames(key) }; };
  var line = L.defineLine({
    id: 'halpas', name: '\u95c7\u9f8d\u7684\u4f4e\u8a9e', hostIds: [NPC_ID], hostN: NPC_N,
    intro: '\u300c\u6211\u7684\u5f1f\u5f1f\u2014\u2014\u95c7\u9f8d\u54c8\u723e\u5df4\u65af\u2014\u2014\u88ab\u5409\u723e\u5854\u65af\u559a\u9192\u4e86\u3002\u4ed6\u5fd8\u4e86\u81ea\u5df1\u662f\u9f8d\uff0c\u53ea\u8a18\u5f97\u98e2\u9913\u3002\u4ed6\u60f3\u8981\u751f\u547d\u4e4b\u6a39\u2026\u2026\u5982\u679c\u8b93\u4ed6\u5f97\u5230\uff0c\u4e9e\u4e01\u5c31\u6703\u5f9e\u5730\u5716\u4e0a\u6d88\u5931\u3002\u300d',
    outro: '\u300c\u54c8\u723e\u5df4\u65af\u6c89\u7761\u4e86\u3002\u4e5f\u8a31\u6709\u4e00\u5929\uff0c\u4ed6\u6703\u60f3\u8d77\u81ea\u5df1\u66fe\u7d93\u662f\u8ab0\u2026\u2026\u8b1d\u8b1d\u4f60\uff0c\u66ff\u6211\u5011\u516d\u9f8d\u5b88\u4f4f\u4e86\u9019\u500b\u4e16\u754c\u3002\u300d\u53ef\u662f\u6a39\u9084\u5728\u8b8a\u8f15\u2026\u2026\u5438\u8d70\u5b83\u7684\uff0c\u4e0d\u662f\u4ed6\u3002',
    chapters: [
      { lv: 85, title: '\u4e0d\u6b7b\u7684\u7279\u5225\u90e8\u968a', map: '\u6697\u5f71\u795e\u6bbf 3 \u6a13\uff08\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175\uff09', story: '\u9b54\u65cf\u4e4b\u4e3b\u706b\u7130\u4e4b\u5f71\u6d3e\u51fa\u4e0d\u6b7b\u7684\u7279\u5225\u90e8\u968a\uff0c\u5728\u4e9e\u4e01\u5404\u5730\u641c\u5c0b\u751f\u547d\u4e4b\u6a39\u3002\u5f9e\u89aa\u885b\u5175\u8eab\u4e0a\u628a\u4ed6\u5011\u7684\u5bc6\u4ee4\u6436\u904e\u4f86\u3002',
        reqs: [{ id: 'afk_q_hp_order', n: '\u9b54\u65cf\u7684\u5bc6\u4ee4', img: IC('items/\u5bc6\u5c01\u7684\u60c5\u5831\u66f8'), d: '\u7528\u9b54\u65cf\u6587\u5b57\u5beb\u7684\u5bc6\u4ee4\uff1a\u300c\u627e\u5230\u751f\u547d\u4e4b\u6a39\uff0c\u737b\u7d66\u95c7\u9f8d\u3002\u300d', need: 6, mobs: GUARD_N }],
        rewards: { all: ['afk_hp_helm'] }, onDone: function () { if (dia(20)) sys('<span class="text-cyan-300">\u5967\u62c9\u5947\u91cc\u4e9e\u53e6\u5916\u4ea4\u7d66\u4f60 \u9f8d\u4e4b\u947d\u77f3 ×20\u3002</span>'); } },
      { lv: 88, title: '\u53cd\u738b\u7684\u5bc6\u5831', map: '\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\uff08\u53cd\u738b\u80af\u6069(\u8b00\u53db)\uff09', story: '\u662f\u8ab0\u628a\u54c8\u723e\u5df4\u65af\u5fa9\u6d3b\u7684\u6d88\u606f\u8ce3\u7d66\u4e86\u9b54\u65cf\uff1f\u5bc6\u4ee4\u7684\u7b46\u8de1\u6307\u5411\u4e00\u500b\u4f60\u5f88\u719f\u6089\u7684\u540d\u5b57\u2014\u2014\u53cd\u738b\u80af\u6069\u3002',
        reqs: [{ id: 'afk_q_hp_letter', n: '\u80af\u6069\u7684\u5bc6\u4fe1', img: IC('items/\u53e4\u8001\u7684\u4ea4\u6613\u6587\u4ef6'), d: '\u80af\u6069\u5beb\u7d66\u706b\u7130\u4e4b\u5f71\u7684\u5bc6\u4fe1\uff1a\u300c\u751f\u547d\u4e4b\u6a39\u7684\u4f4d\u7f6e\uff0c\u63db\u6211\u7684\u738b\u5ea7\u3002\u300d', need: 1, mobs: ['\u53cd\u738b\u80af\u6069(\u8b00\u53db)'] }],
        rewards: { all: ['afk_hp_gloves'] }, first: DB.items.afk_reverie_crystal ? [['afk_reverie_crystal', 5]] : [] },
      { lv: 91, title: '\u751f\u547d\u4e4b\u6a39\u7684\u7a2e\u5b50', map: '\u56db\u9f8d\u5de2\u7a74\uff08\u4efb\u4e00\u968e\uff09', story: '\u56db\u9f8d\u7684\u8eab\u4e0a\u90fd\u7559\u8457\u54c8\u723e\u5df4\u65af\u7684\u547c\u559a\u3002\u628a\u56db\u9f8d\u7684\u8a18\u61b6\u5e36\u56de\u4f86\uff0c\u5967\u62c9\u5947\u91cc\u4e9e\u5c31\u80fd\u627e\u51fa\u751f\u547d\u4e4b\u6a39\u7684\u7a2e\u5b50\u85cf\u5728\u54ea\u88e1\u3002',
        reqs: [mem('\u5b89\u5854\u745e\u65af', 'afk_q_hp_m_ant'), mem('\u6cd5\u5229\u6602', 'afk_q_hp_m_faf'), mem('\u5df4\u62c9\u5361\u65af', 'afk_q_hp_m_val'), mem('\u6797\u5fb7\u62dc\u723e', 'afk_q_hp_m_lin')],
        rewards: { all: ['afk_hp_boots', SEED] },
        onDone: function () { sys('<span class="text-yellow-200">\u5967\u62c9\u5947\u91cc\u4e9e\u628a\u624b\u653e\u5728\u4f60\u7684\u984d\u982d\u4e0a\uff1a\u300c\u5e36\u8457\u6211\u7684\u795d\u798f\u53bb\u5427\u2014\u2014\u5b83\u80fd\u66ff\u4f60\u64cb\u4e0b\u4e00\u6b21\u54c8\u723e\u5df4\u65af\u7684\u541e\u566c\u3002\u300d</span>'); } },
      { lv: 95, title: '\u706b\u7130\u4e4b\u5f71', map: '\u6697\u5f71\u795e\u6bbf\u6700\u6df1\u8655\uff08\u627e\u5967\u62c9\u5947\u91cc\u4e9e\u524d\u5f80\uff09', story: '\u706b\u7130\u4e4b\u5f71\u8981\u6436\u5728\u4f60\u4e4b\u524d\u628a\u7a2e\u5b50\u737b\u7d66\u95c7\u9f8d\u3002\u5230\u6697\u5f71\u795e\u6bbf\u6700\u6df1\u8655\uff0c\u6253\u5012\u9b54\u65cf\u4e4b\u4e3b\u3002',
        reqs: [{ id: 'afk_q_hp_core', n: '\u706b\u7130\u4e4b\u5f71\u7684\u6838\u5fc3', img: IC('items/\u54c0\u77f3\u6c34\u6676'), d: '\u706b\u7130\u4e4b\u5f71\u80f8\u53e3\u7684\u6838\u5fc3\uff0c\u78b0\u5230\u7684\u77ac\u9593\u6703\u628a\u624b\u71d9\u50b7\u3002', need: 1, mobs: ['\u706b\u7130\u4e4b\u5f71\uff08\u771f\u8eab\uff09'] }],
        rewards: { all: ['afk_hp_flame_cloak'] }, first: [['gold', 1000000]] },
      { lv: 100, title: '\u95c7\u9f8d', map: '\u6642\u7a7a\u88c2\u75d5\uff0d\u95c7\u9f8d\u7684\u5de2\uff08\u627e\u5967\u62c9\u5947\u91cc\u4e9e\u524d\u5f80\uff09', story: '\u54c8\u723e\u5df4\u65af\u5df2\u7d93\u805e\u5230\u4e86\u7a2e\u5b50\u7684\u5473\u9053\u3002\u5728\u6642\u7a7a\u88c2\u75d5\u7684\u76e1\u982d\u64cb\u4e0b\u4ed6\u2014\u2014\u4e0d\u662f\u6bba\u6b7b\u4ed6\uff0c\u662f\u8b93\u4ed6\u518d\u4e00\u6b21\u6c89\u7761\u3002',
        reqs: [{ id: 'afk_q_hp_scale', n: '\u95c7\u9f8d\u7684\u9006\u9c57', img: IC('items/\u5149\u660e\u7684\u9c57\u7247'), d: '\u54c8\u723e\u5df4\u65af\u5589\u56a8\u4e0b\u552f\u4e00\u5012\u9577\u7684\u9c57\u7247\u3002', need: 1, mobs: ['\u95c7\u9f8d \u54c8\u723e\u5df4\u65af'] }],
        rewards: { all: ['afk_hp_armor'] }, first: [[SCALE, 10]] }
    ]
  });
  var chState = function (i) { var p = P(); return p ? trialQStateFor(p, L.keyOf(line, i, QC(p))) : 0; };

  
  var run = null, lastMap = null;
  var partyN = function () { var p = P(); return 1 + ((p && p.allies) || []).filter(function (a) { return a && !a._downed && (a.curHp || 0) > 0; }).length; };
  var hpScale = function (k, n) { return k === 'flame' ? Math.max(0.36, (1 + 0.25 * (n - 1)) / 2.75) : Math.max(4, n) / 16; };
  var canEnter = function (k) {
    var p = P(), a = ARENA[k]; if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
    if (chState(a.ch) < 1) return '\u5148\u63a5\u53d6\u7b2c ' + (a.ch + 1) + ' \u7ae0\u300c' + line.chapters[a.ch].title + '\u300d\u3002';
    return null;
  };
  var enter = function (k) {
    if (!Object.prototype.hasOwnProperty.call(ARENA, k)) return false;   
    var p = P(), a = ARENA[k], why = canEnter(k); if (!a) return false;
    if (why) { sys('<span class="text-amber-300">' + esc(NPC_N) + '\uff1a' + esc(why) + '</span>'); return false; }
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(a.map)) return false;
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    try { if (typeof closeWarehouseWindow === 'function') closeWarehouseWindow(); } catch (e) {}
    try { if (typeof saveSiegeBossHp === 'function') saveSiegeBossHp(); } catch (e) {}
    mapState.current = a.map; p.lastBattleMap = a.map;
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null];
    mapState.targetIdx = -1; mapState.forceBoss = false;
    var n = partyN();
    run = { k: k, queue: [a.boss], scale: hpScale(k, n), n: n, start: tk(), bless: (k === 'halpas' && chState(2) === 2) ? 1 : 0, done: false };
    lastMap = a.map;
    sys('<span class="font-bold" style="color:#fde68a">\u5967\u62c9\u5947\u91cc\u4e9e\u5f35\u958b\u5149\u4e4b\u7ffc\uff0c\u628a\u4f60\u9001\u5230\u4e86' + a.n + '\u3002\uff08\u968a\u4f0d ' + n + ' \u4eba\uff1a\u982d\u76ee HP ×' + run.scale.toFixed(2) + (run.bless ? '\uff1b\u5e36\u8457\u5967\u62c9\u5947\u91cc\u4e9e\u7684\u795d\u798f' : '') + '\uff09</span>');
    try { if (typeof _vfxClearAll === 'function') _vfxClearAll(); } catch (e) {}
    try { if (typeof auditReset === 'function') auditReset(); } catch (e) {}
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
  var arenaOf = function (map) { var r = null; Object.keys(ARENA).forEach(function (k) { if (ARENA[k].map === map) r = k; }); return r; };
  var leave = function () { setTimeout(function () { try { if (arenaOf(mapState.current)) { setMapSelectors(TOWN); changeMap(true); try { saveGame(); } catch (e) {} } } catch (e) {} }, 1500); };
  var watchMap = function () {
    var cur = (typeof mapState !== 'undefined') ? mapState.current : null;
    if (cur !== lastMap) { if (arenaOf(lastMap)) run = null; lastMap = cur; }
  };

  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      var cur = (typeof mapState !== 'undefined') ? mapState.current : null;
      if (!arenaOf(cur)) return oSpawn.apply(this, arguments);
      var keep = function () { if (!mapState.mobs[idx] || mapState.mobs[idx]._dead) mapState.mobs[idx] = null; };
      if (!run || run.done || !run.queue.length || idx !== 1) return keep();
      var id = run.queue.shift(), m = B.place(idx, DB.mobs[id], { mobId: id, _hpRun: true });
      var p = P(), dream = !!(p && p.sherineDream && p.sherineMad);
      m.hp = Math.max(1, Math.round(m.hp * run.scale * (dream && run.k === 'halpas' ? 0.6 : 1))); m.curHp = m.hp;   
      try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(m); } catch (e) {}
      try { if (!S().ff) renderMobs(); } catch (e) {}
    };
  }

  
  var member = function () { return B.party(); };
  var mhpOf = function (t) { return Number(t.mhp) || 1; };
  var cast = function (mob, sk) { try { castMobMagic(mob, sk); } catch (e) {} };
  var nameOf = function (t) { return t === P() ? '\u4f60' : esc(t._allyName || '\u50ad\u5175'); };
  var resFire = function (t) { var r = t === P() ? Number(t.d && t.d.resFire) || 0 : Number(t.resFire) || 0; return Math.max(0.3, 1 - r / 150); };
  var summonScaled = function (id, n, mult) {
    var got = 0;
    for (var i = 0; i < n; i++) {
      var ms = mobs(), j = -1;
      for (var q = 0; q < ms.length; q++) if (!ms[q] || ms[q]._dead) { j = q; break; }
      if (j < 0) break;
      var m = B.place(j, DB.mobs[typeof id === 'function' ? id(i) : id], { mobId: typeof id === 'function' ? id(i) : id });
      if (mult && mult !== 1) { m.hp = m.curHp = Math.round(m.hp * mult); }
      got++;
    }
    try { if (got && !S().ff) renderMobs(); } catch (e) {}
    return got;
  };
  var hpTick = function () {
    var t = tk(), p = P(); if (!p) return;
    if (run && !run.done && run.k === 'halpas' && arenaOf(mapState.current) === 'halpas' && t - run.start >= HALPAS_LIMIT) {
      run.done = true;
      sys('<span class="text-red-400 font-bold">20 \u5206\u9418\u904e\u53bb\u4e86\u2014\u2014\u54c8\u723e\u5df4\u65af\u54ac\u4f4f\u751f\u547d\u4e4b\u6a39\u7684\u6c23\u606f\uff0c\u947d\u9032\u4e86\u6642\u7a7a\u7684\u88c2\u7e2b\u3002\u6311\u6230\u5931\u6557\u3002</span>');
      leave(); return;
    }
    mobs().forEach(function (m) {
      if (!alive(m)) return;
      var hf = m.curHp / (m.hp || 1);
      
      if (m.n === '\u53cd\u738b\u80af\u6069' && !m._hpGuard && hf <= 0.5) { m._hpGuard = true; var g = summonScaled('afk_hp_kenn_guard', 2); if (g) clog('<span class="font-bold" style="color:#a3a3a3">\u3010\u9ed1\u9a0e\u58eb\u89aa\u885b\u3011</span>\u53cd\u738b\u80af\u6069\uff1a\u300c\u89aa\u885b\u968a\uff01\u300d\u2014\u2014' + g + ' \u540d\u9ed1\u9a0e\u58eb\u89aa\u885b\u885d\u4e86\u51fa\u4f86\u3002'); }
      if (m.n === '\u6b7b\u4ea1\u9a0e\u58eb' && !m._hpOath && hf <= 0.3 && DK_SKEL.length) { m._hpOath = true; var s = summonScaled(function (i) { return DK_SKEL[i % DK_SKEL.length]; }, 4); if (s) clog('<span class="font-bold" style="color:#94a3b8">\u3010\u6b7b\u4ea1\u9a0e\u58eb\u7684\u8a93\u7d04\u3011</span>\u6b7b\u4ea1\u9a0e\u58eb\u628a\u528d\u63d2\u9032\u5730\u9762\u2014\u2014' + s + ' \u96bb\u9ab7\u9acf\u722c\u4e86\u51fa\u4f86\u3002'); }
      if (!m.afkHp) return;
      if (B.halted(m)) { ['_hpA', '_hpB', '_hpC', '_hpMarkAt'].forEach(function (k) { if (m[k]) m[k]++; }); return; }
      if (m._hpA == null) { m._hpA = t + 200; m._hpB = t + 180; m._hpC = t + 300; m._hpFire = t; }
      if (m.afkHp === 'flame') {
        if (t - m._hpFire >= 10) { m._hpFire = t; member().forEach(function (x) { B.hurt(x, mhpOf(x) * 0.01 * resFire(x), false); }); }
        [0.8, 0.6, 0.4, 0.2].forEach(function (th, k) {
          var f = '_hpG' + k; if (m[f] || hf > th) return; m[f] = true;
          var got = summonScaled(function () { return GUARDS[Math.floor(Math.random() * GUARDS.length)]; }, 4, 3 * (run ? run.scale : 1));
          if (got) clog('<span class="font-bold" style="color:#fb923c">\u3010\u89aa\u885b\u968a\u53ec\u96c6\u3011</span>\u706b\u7130\u4e4b\u5f71\u53ec\u559a\u4e86 ' + got + ' \u540d\u89aa\u885b\u5175\u3002');
        });
        if (!m._hpMark && t >= m._hpA) {
          m._hpA = t + 200; var ms = member().slice().sort(function () { return Math.random() - 0.5; }).slice(0, 2);
          if (ms.length) { m._hpMark = ms; m._hpMarkAt = t + 30; clog('<span class="font-bold" style="color:#ef4444">\u3010\u7149\u7344\u706b\u67f1\u3011</span>\u706b\u7130\u4e4b\u5f71\u6a19\u8a18\u4e86' + ms.map(nameOf).join('\u3001') + '\u2014\u20143 \u79d2\u5f8c\u7206\u70b8\uff0c\u50b7\u5bb3\u7531\u5168\u968a\u5206\u6524\u3002'); }
        }
        if (m._hpMark && t >= m._hpMarkAt) {
          var tot = m._hpMark.reduce(function (s, x) { return s + mhpOf(x) * 0.3; }, 0), all = member(); m._hpMark = null;
          if (all.length) { var each = tot / all.length; all.forEach(function (x) { B.hurt(x, each * resFire(x), false); }); clog('<span class="font-bold" style="color:#ef4444">\u3010\u7149\u7344\u706b\u67f1\u3011</span>\u706b\u67f1\u70b8\u958b\u2014\u2014\u5168\u968a\u5404\u5206\u6524 ' + Math.round(each) + ' \u9ede\u50b7\u5bb3\u3002'); }
        }
        if (!m._hpUndying && hf <= 0.1) { m._hpUndying = t + 200; m._hpRegen = t; clog('<span class="font-bold" style="color:#fbbf24">\u3010\u4e0d\u6b7b\u4e4b\u7130\u3011</span>\u706b\u7130\u4e4b\u5f71\u71c3\u8d77\u4e0d\u6b7b\u4e4b\u7130\u2014\u201420 \u79d2\u5167\u6bcf\u79d2\u56de\u5fa9 1% HP\uff0c\u8981\u5728\u706b\u7184\u6ec5\u524d\u6253\u5012\u4ed6\uff01'); }
        if (m._hpUndying && t < m._hpUndying && t - m._hpRegen >= 10) { m._hpRegen = t; m.curHp = Math.min(m.hp, m.curHp + Math.round(m.hp * 0.01)); }
      } else if (m.afkHp === 'halpas') {
        var phase = hf > 0.7 ? 1 : hf > 0.35 ? 2 : 3;
        if (phase !== m._hpPhase) { m._hpPhase = phase; clog(['', '', '<span class="font-bold" style="color:#a78bfa">\u3010\u8a18\u61b6\u7684\u56de\u97f3\u3011</span>\u54c8\u723e\u5df4\u65af\u7684\u773c\u775b\u88e1\u9583\u904e\u56db\u7a2e\u984f\u8272\u2014\u2014\u4ed6\u958b\u59cb\u501f\u7528\u5144\u59ca\u5011\u7684\u62db\u5f0f\u3002', '<span class="font-bold" style="color:#e879f9">\u3010\u751f\u547d\u4e4b\u6a39\u7684\u98e2\u6e34\u3011</span>\u54c8\u723e\u5df4\u65af\u5f35\u958b\u5927\u53e3\uff0c\u7a7a\u6c23\u958b\u59cb\u88ab\u5438\u9032\u4ed6\u7684\u5589\u56a8\u3002'][phase]); }
        if (phase === 1 && t >= m._hpB) { m._hpB = t + 180; clog('<span class="font-bold" style="color:#818cf8">\u3010\u95c7\u4e4b\u5410\u606f\u3011</span>\u54c8\u723e\u5df4\u65af\u5410\u51fa\u6f06\u9ed1\u7684\u9f8d\u606f\u3002'); cast(m, BREATH); }
        if (phase === 2 && t >= m._hpB) { m._hpB = t + 200; var e = ECHO[(m._hpEcho = ((m._hpEcho == null ? -1 : m._hpEcho) + 1) % ECHO.length)]; clog('<span class="font-bold" style="color:#a78bfa">\u3010\u8a18\u61b6\u7684\u56de\u97f3\u3011</span>\u54c8\u723e\u5df4\u65af\u60f3\u8d77\u4e86' + e.from + '\u2014\u2014' + e.skn.split('\u30fb')[1] + '\uff01'); cast(m, e); }
        if (phase === 3 && t >= m._hpC) {
          m._hpC = t + 300;
          if (run && run.bless > 0) { run.bless--; clog('<span class="font-bold" style="color:#fde68a">\u3010\u5967\u62c9\u5947\u91cc\u4e9e\u7684\u795d\u798f\u3011</span>\u4e00\u9053\u91d1\u5149\u64cb\u5728\u968a\u4f0d\u524d\u9762\u2014\u2014\u541e\u566c\u88ab\u64cb\u4e0b\u4e86\u3002', 'player'); }
          else {
            var sum = 0; member().forEach(function (x) { sum += B.hurt(x, mhpOf(x) * 0.1); });
            var heal = Math.min(Math.round(m.hp * 0.03), sum * 10); m.curHp = Math.min(m.hp, m.curHp + heal);
            clog('<span class="font-bold" style="color:#e879f9">\u3010\u541e\u566c\u3011</span>\u54c8\u723e\u5df4\u65af\u5438\u8d70\u4e86\u5168\u968a 10% \u7684\u751f\u547d\uff08\u56de\u5fa9 ' + heal.toLocaleString() + ' HP\uff09\u3002');
          }
        }
      }
    });
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      try { watchMap(); } catch (e) {}
      var t0 = tk(), r = oTick.apply(this, arguments);
      if (tk() !== t0) { try { hpTick(); } catch (e) { console.warn('[AFK-halpas] tick', e); } }
      return r;
    };
  }
  
  if (typeof W.fragileMult === 'function') {
    var oFrag = W.fragileMult;
    W.fragileMult = function (t) {
      var r = oFrag.apply(this, arguments);
      try {
        if (t && t.n === '\u53cd\u738b\u80af\u6069' && alive(t)) {
          var p = P(), pp = null;
          if (p.buffs && p.buffs.sk_royal_precise > 0) pp = p;
          else GiranPartyView.combatAllies(p).forEach(function (a) { if (!pp && a && !a._downed && a.buffs && a.buffs.sk_royal_precise > 0) pp = a; });
          if (pp) { var b = (1 + (pp.lv || 1) / ((typeof _afkM === 'function' ? _afkM(pp, 'k_royal_pledge') : pp.mastery === 'k_royal_pledge') ? 10 : 15)) / 100; r = r / (1 + b) * (1 + b / 2); }
        }
      } catch (e) {}
      return r;
    };
  }

  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mobs()[idx], cur = mapState.current, r = oKill.apply(this, arguments);
      try {
        if (m && m._dead && m._hpRun && !m._hpDone && run && !run.done && arenaOf(cur) === run.k) {
          m._hpDone = true; run.done = true;
          var p = P(), got = [];
          if (run.k === 'flame') {
            if (CRYSTAL && DB.items[CRYSTAL]) { var c = 30 + Math.floor(Math.random() * 31); gainItem(CRYSTAL, c, true); got.push(DB.items[CRYSTAL].n + ' ×' + c); }
            if (Math.random() < 0.02) { gainItem('afk_hp_flame_cloak', 1, true); got.push('<span class="text-orange-300 font-bold">\u706b\u7130\u4e4b\u5f71\u7684\u6597\u7bf7</span>'); }
            p.afkHpStats = p.afkHpStats || {}; p.afkHpStats.flame = (p.afkHpStats.flame || 0) + 1;
            sys('<span class="text-yellow-300 font-bold">\ud83c\udfc6 \u706b\u7130\u4e4b\u5f71\u7684\u8eab\u8ec0\u5d29\u6210\u4e86\u7070\u71fc\u3002</span>' + (got.length ? '\u4f60\u5f97\u5230\u4e86\uff1a' + got.join('\u3001') + '\u3002' : ''));
          } else {
            p.afkHpStats = p.afkHpStats || {}; p.afkHpStats.halpas = (p.afkHpStats.halpas || 0) + 1;
            if (p._afkHpDay !== dayKey()) {
              p._afkHpDay = dayKey(); var s = 3 + Math.floor(Math.random() * 3); gainItem(SCALE, s, true); got.push(DB.items[SCALE].n + ' ×' + s);
              if (Math.random() < 0.1) { gainItem(HEART, 1, true); got.push('<span class="text-fuchsia-300 font-bold">' + DB.items[HEART].n + '</span>'); }
            }
            sys('<span class="text-yellow-300 font-bold">\ud83c\udfc6 \u54c8\u723e\u5df4\u65af\u767c\u51fa\u4e00\u8072\u9577\u9577\u7684\u9f8d\u541f\uff0c\u9589\u4e0a\u4e86\u773c\u775b\u2014\u2014\u4ed6\u53c8\u6c89\u7761\u4e86\u3002</span>' + (got.length ? '\u4f60\u5f97\u5230\u4e86\uff1a' + got.join('\u3001') + '\u3002' : '\uff08\u4eca\u5929\u7684\u9c57\u7247\u5df2\u7d93\u9818\u904e\u4e86\uff09'));
          }
          leave();
        }
      } catch (e) { console.warn('[AFK-halpas] kill', e); }
      return r;
    };
  }

  
  var EXCH = [
    { key: 'dia', n: '\u9f8d\u4e4b\u947d\u77f3 ×10', cost: 5, give: function () { return dia(10) ? null : '\u9f8d\u4e4b\u947d\u77f3\u5e33\u6236\u66ab\u6642\u7121\u6cd5\u4f7f\u7528\u3002'; } },
    { key: 'helm', id: 'afk_hp_helm', cost: 8 }, { key: 'gloves', id: 'afk_hp_gloves', cost: 8 }, { key: 'boots', id: 'afk_hp_boots', cost: 8 }, { key: 'armor', id: 'afk_hp_armor', cost: 12 },
    { key: 'eye', id: 'afk_hp_eye', cost: 20, heart: 1 }
  ];
  var exchange = function (key) {
    var x = EXCH.filter(function (e) { return e.key === key; })[0]; if (!x) return '\u6c92\u6709\u9019\u500b\u9078\u9805\u3002';
    if (K.have(SCALE) < x.cost) return DB.items[SCALE].n + '\u4e0d\u5920\uff08\u9700\u8981 ' + x.cost + '\uff09\u3002';
    if (x.heart && K.have(HEART) < x.heart) return '\u9700\u8981' + DB.items[HEART].n + '\u3002';
    if (x.give) { var err = x.give(); if (err) return err; }
    K.take(SCALE, x.cost); if (x.heart) K.take(HEART, x.heart);
    if (x.id) gainItem(x.id, 1, true);
    sys('<span class="text-indigo-300">' + esc(NPC_N) + '\u6536\u4e0b ' + x.cost + ' \u7247' + esc(DB.items[SCALE].n) + (x.heart ? '\u8207' + esc(DB.items[HEART].n) : '') + '\uff0c\u4ea4\u7d66\u4f60 ' + esc(x.id ? DB.items[x.id].n : x.n) + '\u3002</span>');
    try { renderTabs(true); saveGame(); } catch (e) {}
    return null;
  };
  var ui = { err: '' };
  var paint = function (div) {
    var box = div.querySelector('#afk-hp-panel'); if (!box) return;
    var p = P(); if (!p) return;
    var st = p.afkHpStats || {}, today = p._afkHpDay === dayKey();
    var h = '<div class="ax-h">\u95c7\u9f8d\u7684\u4f4e\u8a9e\u30fb\u6311\u6230</div>';
    h += K.rowHtml({ key: 'flame', name: '\u524d\u5f80\u6697\u5f71\u795e\u6bbf\u6700\u6df1\u8655\uff08\u706b\u7130\u4e4b\u5f71\uff08\u771f\u8eab\uff09\uff09', color: '#fdba74',
      desc: 'Lv96\u3001HP 40 \u842c\uff08\u4ee5 8 \u4eba\u968a\u70ba\u6e96\uff0c\u4eba\u5c11\u6703\u8b8a\u5c11\uff09\u3002\u696d\u706b\u9818\u57df\u3001\u89aa\u885b\u968a\u53ec\u96c6\u3001\u7149\u7344\u706b\u67f1\u3001\u4e0d\u6b7b\u4e4b\u7130\u3002\u6b21\u6578\u4e0d\u9650\u3002\u6253\u5012 ' + (st.flame || 0) + ' \u6b21\u3002', why: canEnter('flame') || '', btns: [['go:flame', '\u524d\u5f80', !canEnter('flame')]] }, 'data-hp');
    h += K.rowHtml({ key: 'halpas', name: '\u524d\u5f80\u6642\u7a7a\u88c2\u75d5\uff0d\u95c7\u9f8d\u7684\u5de2\uff08\u95c7\u9f8d \u54c8\u723e\u5df4\u65af\uff09', color: '#c4b5fd',
      desc: 'Lv105\u3001HP 150 \u842c ×\uff08\u968a\u4f0d\u4eba\u6578 ÷ 16\uff0c\u6700\u5c11 4 \u4eba\u4efd\uff09\u300120 \u5206\u9418\u9650\u6642\u3002\u95c7\u4e4b\u5410\u606f \u2192 \u56db\u9f8d\u7684\u62db\u5f0f \u2192 \u541e\u566c\u3002\u5b8c\u6210\u7b2c 3 \u7ae0\u7684\u4eba\u5e36\u8457\u5967\u62c9\u5947\u91cc\u4e9e\u7684\u795d\u798f\uff08\u64cb\u4e00\u6b21\u541e\u566c\uff09\u3002\u6b21\u6578\u4e0d\u9650\uff1b\u6bcf\u5929\u7b2c\u4e00\u6b21\u6253\u5012\u7d66\u95c7\u9f8d\u7684\u9c57\u7247\u3002\u6253\u5012 ' + (st.halpas || 0) + ' \u6b21\uff0c\u4eca\u5929\u7684\u9c57\u7247\uff1a' + (today ? '\u5df2\u9818' : '\u9084\u6c92\u9818') + '\u3002',
      why: canEnter('halpas') || '', btns: [['go:halpas', '\u524d\u5f80', !canEnter('halpas')]] }, 'data-hp');
    h += '<div class="ax-h">\u7528\u95c7\u9f8d\u7684\u9c57\u7247\u4ea4\u63db</div>' + K.matBar([SCALE, HEART]);
    EXCH.forEach(function (x) {
      var ok = K.have(SCALE) >= x.cost && (!x.heart || K.have(HEART) >= x.heart);
      h += K.rowHtml({ key: x.key, ico: x.id ? K.itemIco(x.id) : '', name: esc(x.id ? DB.items[x.id].n : x.n), color: '#c7d2fe',
        req: K.reqTxt(K.have(SCALE), x.cost, DB.items[SCALE].n) + (x.heart ? '\u3000' + K.reqTxt(K.have(HEART), x.heart, DB.items[HEART].n) : ''), btns: [['x:' + x.key, '\u4ea4\u63db', ok]] }, 'data-hp');
    });
    if (ui.err) h += '<div class="ax-err">' + esc(ui.err) + '</div>';
    K.repaint(box, h);
  };
  var renderPanel = function (div) {
    if (!div) return; K.css(); ui.err = '';
    var old = div.querySelector('#afk-hp-panel'); if (old) old.remove();
    var box = document.createElement('div'); box.className = 'afk-ax'; box.id = 'afk-hp-panel'; div.appendChild(box);
    paint(div);
    if (!div.__afkHpBound) {
      div.__afkHpBound = true;
      div.addEventListener('click', function (ev) {
        var b = ev.target.closest('button[data-hp]'); if (!b || b.disabled || !div.querySelector('#afk-hp-panel')) return;
        var a = b.getAttribute('data-hp');
        if (a.indexOf('go:') === 0) { enter(a.slice(3)); return; }
        if (a.indexOf('x:') === 0) { ui.err = exchange(a.slice(2)) || ''; paint(div); }
      });
    }
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try { if (npcId === NPC_ID) renderPanel(document.getElementById('interaction-content')); } catch (e) { console.warn('[AFK-halpas] ui', e); }
      return r;
    };
  }
  
  var rr = 'afkLoreRender_halpas', oRR = W[rr];
  if (typeof oRR === 'function') W[rr] = function (div) { oRR(div); try { renderPanel(div); } catch (e) {} };

  W.__afkHalpas = { growthRestore:function(q){run=JSON.parse(JSON.stringify(q));lastMap=ARENA[q.k].map;}, line: line, ARENA: ARENA, SET: SET, SCALE: SCALE, HEART: HEART, SEED: SEED, EXCH: EXCH, enter: enter, canEnter: canEnter, exchange: exchange,
    run: function () { return run; }, tick: hpTick, hpScale: hpScale, partyN: partyN, renderPanel: renderPanel, LIMIT: HALPAS_LIMIT };
})();

}catch(e){try{console.error("[pack] afk-halpas.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  (function () {   
    if (document.getElementById('afk-ev-badges-css')) return;
    var st = document.createElement('style'); st.id = 'afk-ev-badges-css';
    st.textContent = '#afk-ev-badges{display:inline-flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;line-height:1.2;white-space:nowrap;font-size:13px;min-width:0}'
      + '#afk-ev-badges>span{margin-left:0!important}#afk-ev-badges:empty{display:none}'
      + '#map-view-panel>.panel-header>span:first-child{white-space:nowrap;min-width:0}';
    (document.head || document.documentElement).appendChild(st);
  })();
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore;
  var EV = {
    senis: { tog: 'wesenis', n: '\u9b54\u5973\u8cfd\u5c3c\u65af\u300c\u8840\u7684\u8a93\u7d04\u8a5b\u5492\u300d', who: 'knight', whoN: '\u9a0e\u58eb', badge: '\u2620 \u8840\u7684\u8a93\u7d04\u8a5b\u5492', color: '#93c5fd',
      desc: '\u968a\u4f0d\u88e1\u6709\u9a0e\u58eb\u6642\uff0c\u91ce\u5916\uff0f\u5730\u76e3\uff0f\u50b2\u6162\u4e4b\u5854\u6bcf\u6b21\u51fa\u602a 5% \u88ab\u9b54\u5973\u8cfd\u5c3c\u65af\u7684\u8a5b\u5492\u8ffd\u4e0a 10 \u5206\u9418\uff1a\u8a5b\u5492\u7684\u5a92\u4ecb\u6d3b\u8457\u6642\u6bcf\u5206\u9418\u6700\u5927 HP \u22125%\uff0c\u6253\u5012\u5a92\u4ecb\u624d\u89e3\u9664' },
    slayer: { tog: 'weslayer', n: '\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b\u300c\u6697\u6bba\u8ecd\u5718\u7684\u523a\u6bba\u4ee4\u300d', who: 'dark', whoN: '\u9ed1\u6697\u5996\u7cbe', badge: '\ud83d\udde1 \u6697\u6bba\u8ecd\u5718\u7684\u523a\u6bba\u4ee4', color: '#c4b5fd',
      desc: '\u968a\u4f0d\u88e1\u6709\u9ed1\u6697\u5996\u7cbe\u6642\uff0c\u6bcf\u6b21\u51fa\u602a 5% \u88ab\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b\u8ffd\u6bba 10 \u5206\u9418\uff1a\u96b1\u8eab\u3001\u5077\u8972\u3001\u4e2d\u6bd2\uff0cHP \u4e00\u534a\u6703\u9041\u8d70\u3001\u63db\u5730\u5716\u518d\u4f86' },
    dragon: { tog: 'wedragon', n: '\u9b54\u65cf\u7684\u7375\u9f8d\u968a', who: 'dragon', whoN: '\u9f8d\u9a0e\u58eb', badge: '\ud83d\udc09 \u9b54\u65cf\u7684\u7375\u9f8d\u968a', color: '#fdba74',
      desc: '\u968a\u4f0d\u88e1\u6709\u9f8d\u9a0e\u58eb\u6642\uff0c\u6bcf\u6b21\u51fa\u602a 5% \u88ab\u706b\u7130\u4e4b\u5f71\u7684\u7375\u9f8d\u968a\uff08\u968a\u9577\uff0b3 \u540d\u968a\u54e1\uff09\u8ffd\u6bba 10 \u5206\u9418\uff1a\u968a\u9577\u6d3b\u8457\u6642\u968a\u54e1\u5f88\u786c\uff0c\u8981\u5148\u6253\u6389\u968a\u9577' },
    kenn: { tog: 'wekenn', n: '\u53cd\u738b\u80af\u6069\u300c\u7be1\u4f4d\u8005\u7684\u61f8\u8cde\u300d', who: 'lord', whoN: '\u57ce\u4e3b', badge: '\ud83d\udc51 \u7be1\u4f4d\u8005\u7684\u61f8\u8cde', color: '#fca5a5',
      desc: '\u4f60\u7684\u8840\u76df\u6709\u57ce\u5821\u6642\uff0c\u6bcf\u6b21\u51fa\u602a 5% \u88ab\u53cd\u738b\u80af\u6069\u6d3e\u4f86\u7684\u523a\u5ba2\u8ffd\u6bba 10 \u5206\u9418\uff1a\u61f8\u8cde\u4ee4\u6a19\u8a18\u57ce\u4e3b\uff0c\u6253\u5012\u523a\u5ba2\u982d\u76ee\u53e6\u5f97\u61f8\u8cde\u91d1' },
    winter: { tog: 'wewinter', n: '\u51b0\u4e4b\u5973\u738b\u300c\u5bd2\u51ac\u300d', who: 'all', whoN: '\u5168\u968a', badge: '\u2744 \u5bd2\u51ac', color: '#7dd3fc',
      desc: '\u4e0d\u6311\u8077\u696d\uff0c\u6bcf\u6b21\u51fa\u602a 5% \u51b0\u4e4b\u5973\u738b\u5e36\u8457\u4f8d\u5973\u964d\u4e0b\u5bd2\u51ac 10 \u5206\u9418\uff1a\u5168\u968a\u653b\u64ca\u8b8a\u6162\u3001\u6bcf 10 \u79d2\u51cd\u50b7\uff0c\u5148\u6253\u5012\u4f8d\u5973\u80fd\u6e1b\u8f15\uff0c\u6253\u5012\u5973\u738b\u5bd2\u51ac\u5c31\u7d50\u675f' }
  };
  var IDS = Object.keys(EV);
  IDS.forEach(function (id) { var e = EV[id]; if (T && T.register) T.register({ id: e.tog, name: '\u4e16\u754c\u4e8b\u4ef6\uff1a' + e.n, group: '\u904a\u6232\u5167\u5bb9', desc: e.desc }); });
  var on = function (id) { return !T || T.enabled(EV[id].tog); };
  if (!IDS.some(on)) return;
  if (!L || typeof DB === 'undefined' || !DB.mobs) return;

  var RATE = 0.05, CD_MS = 15 * 60 * 1000, GAP_MS = 15 * 60 * 1000,     DUR = 6000, LV_MIN = 30, REF = 65;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var esc = L.esc, sys = L.sys, clog = L.clog;
  var rint = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var IC = function (p) { return 'assets/icons/' + p + '.png'; };

  
  var mk = function (id, def, anim, from) {
    var base = from && DB.mobs[from] ? JSON.parse(JSON.stringify(DB.mobs[from])) : {};
    ['n', 'afkTtmi', 'hard', 'img'].forEach(function (k) { delete base[k]; });
    return L.addMob(id, Object.assign(base, { s: 'L', beh: '\u4e3b\u52d5', lv: REF }, def), anim);
  };
  mk('afk_we_senis', { n: '\u9b54\u5973\u8cfd\u5c3c\u65af\uff08\u8840\u7684\u8a93\u7d04\uff09', boss: true, race: '\u4eba\u5f62', e: 'water', hp: 26000, ac: -60, mr: 90, exp: 5200, goldMin: 4000, goldMax: 9000, atkSpd: 2.5, dmg: [2, 25], db: 30, hit: 70, afkWe: 'senis',
    mag: { skn: '\u8a93\u7d04\u7684\u51b0\u96ea\u98b6\u98a8', cd: 90, dmg: [4, 40], db: 120, ele: 'water', alwaysHit: true, sec: { type: 'freeze', pbase: 100 } },
    mag2: { skn: '\u8840\u7684\u8a93\u7d04', cd: 60, chance: 0.5, dmg: [3, 50], db: 140, ele: 'none', alwaysHit: true } }, '\u9b54\u5973\u8cfd\u5c3c\u65af');
  mk('afk_we_medium', { n: '\u8a5b\u5492\u7684\u5a92\u4ecb', race: '\u4e0d\u6b7b', e: 'none', hp: 2600, ac: -40, mr: 60, exp: 400, atkSpd: 30, dmg: [1, 2], db: 0, hit: 0, afkWe: 'senis', weMedium: true }, '\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u6cd5\u5e2b');
  mk('afk_we_slayer', { n: '\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b\uff08\u523a\u6bba\u4ee4\uff09', boss: true, race: '\u62c9\u65af\u5854\u5df4\u5fb7', e: 'none', hp: 24000, ac: -71, mr: 75, exp: 3722, goldMin: 1250, goldMax: 4000, atkSpd: 1, dmg: [3, 41], db: 62, hit: 89, afkWe: 'slayer',
    mag: { skn: '\u653e\u5c04\u65ac', cd: 50, chance: 0.2, dmg: [4, 114], db: 230, ele: 'none', alwaysHit: true },
    mag2: { skn: '\u6697\u6bba\u6bd2\u5203', cd: 80, chance: 0.5, type: 'poison', pbase: 250, d: 40, tick: 3, dur: 12 } }, '\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b', 'de_king_slayer');
  mk('afk_we_huntcap', { n: '\u9b54\u65cf\u7375\u9f8d\u968a\u9577', boss: true, race: '\u4e0d\u6b7b', e: 'fire', hp: 16000, ac: -70, mr: 100, exp: 4226, goldMin: 1500, goldMax: 3000, atkSpd: 1.5, dmg: [3, 68], db: 52, hit: 84, afkWe: 'dragon',
    mag: { skn: '\u5730\u88c2\u8853', cd: 70, dmg: [4, 100], db: 52, ele: 'earth', alwaysHit: true } }, '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)', 'flameshadow_guard_baphomet');
  mk('afk_we_hunter', { n: '\u9b54\u65cf\u7375\u9f8d\u968a\u54e1', race: '\u4e0d\u6b7b', e: 'fire', hp: 5000, ac: -66, mr: 97, exp: 1200, atkSpd: 2, dmg: [3, 60], db: 45, hit: 78, afkWe: 'dragon', weMinion: true,
    mag: { skn: '\u5730\u88c2\u8853', cd: 70, dmg: [4, 80], db: 45, ele: 'earth', alwaysHit: true } }, '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u5c0f\u60e1\u9b54)', 'afk_ttmi_72');
  mk('afk_we_kenncap', { n: '\u7be1\u4f4d\u8005\u7684\u523a\u5ba2\u982d\u76ee', boss: true, race: '\u4eba\u5f62', e: 'none', hp: 22000, ac: -78, mr: 50, exp: 5000, goldMin: 3000, goldMax: 6000, atkSpd: 1, dmg: [3, 40], db: 45, hit: 90, afkWe: 'kenn',
    mag: { skn: '\u528d\u6c23\u65ac', cd: 60, chance: 0.3, dmg: [4, 40], db: 80, ele: 'none', alwaysHit: true } }, '\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b');
  mk('afk_we_assassin', { n: '\u7be1\u4f4d\u8005\u7684\u523a\u5ba2', race: '\u4eba\u5f62', e: 'none', hp: 4000, ac: -58, mr: 70, exp: 900, atkSpd: 1.6, dmg: [2, 60], db: 38, hit: 70, afkWe: 'kenn', weMinion: true }, '\u9b54\u65cf\u6697\u6bba\u5718', 'demon_assassin');
  mk('afk_we_icequeen', { n: '\u51b0\u4e4b\u5973\u738b\uff08\u5bd2\u51ac\uff09', boss: true, race: '\u7cbe\u9748', e: 'water', hp: 28000, ac: -65, mr: 110, exp: 5600, goldMin: 4000, goldMax: 9000, atkSpd: 2, dmg: [3, 30], db: 35, hit: 75, afkWe: 'winter',
    mag: { skn: '\u5bd2\u51ac\u7684\u66b4\u98a8\u96ea', cd: 80, dmg: [4, 45], db: 110, ele: 'water', alwaysHit: true },
    mag2: { skn: '\u51b0\u4e4b\u5973\u738b\u7684\u5410\u606f', cd: 120, chance: 0.5, dmg: [3, 40], db: 90, ele: 'water', alwaysHit: true, sec: { type: 'freeze', pbase: 100 } } }, '\u51b0\u4e4b\u5973\u738b', 'ice_queen');
  mk('afk_we_icemaid', { n: '\u51b0\u4e4b\u5973\u738b\u7684\u4f8d\u5973\uff08\u5bd2\u51ac\uff09', race: '\u7cbe\u9748', e: 'water', hp: 4500, ac: -55, mr: 80, exp: 900, atkSpd: 2, dmg: [2, 40], db: 25, hit: 65, afkWe: 'winter', weMinion: true, weMaid: true,
    mag: { skn: '\u51b0\u9310', cd: 60, chance: 0.4, dmg: [3, 30], db: 40, ele: 'water', alwaysHit: true } }, '\u51b0\u4e4b\u5973\u738b\u4f8d\u5973', 'ice_maid');
  try { MOB_PARTY_AOE_SKILLS.add('\u8a93\u7d04\u7684\u51b0\u96ea\u98b6\u98a8'); MOB_PARTY_AOE_SKILLS.add('\u5bd2\u51ac\u7684\u66b4\u98a8\u96ea'); } catch (e) {}
  var BOSS = { senis: 'afk_we_senis', slayer: 'afk_we_slayer', dragon: 'afk_we_huntcap', kenn: 'afk_we_kenncap', winter: 'afk_we_icequeen' };
  var MINIONS = { senis: [['afk_we_medium', 2]], slayer: [], dragon: [['afk_we_hunter', 3]], kenn: [['afk_we_assassin', 2]], winter: [['afk_we_icemaid', 2]] };
  try {
    var TTMI = {}; ((W.AFK_TTMI_ITEMS && W.AFK_TTMI_ITEMS.items) || []).forEach(function (id) { TTMI[id] = 1; });
    var cp = function (to, from) { if (typeof MOB_DROPS !== 'undefined' && !MOB_DROPS[to] && MOB_DROPS[from]) MOB_DROPS[to] = MOB_DROPS[from].filter(function (x) { return !TTMI[x[0]]; }).map(function (x) { return x.slice(); }); };
    cp('\u9b54\u5973\u8cfd\u5c3c\u65af\uff08\u8840\u7684\u8a93\u7d04\uff09', '\u8cfd\u5c3c\u65af(\u9996\u9818)'); cp('\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b\uff08\u523a\u6bba\u4ee4\uff09', '\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b'); cp('\u9b54\u65cf\u7375\u9f8d\u968a\u9577', '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)'); cp('\u7be1\u4f4d\u8005\u7684\u523a\u5ba2\u982d\u76ee', '\u53cd\u738b\u80af\u6069'); cp('\u51b0\u4e4b\u5973\u738b\uff08\u5bd2\u51ac\uff09', '\u51b0\u4e4b\u5973\u738b');
  } catch (e) {}

  
  var BAG = 'afk_we_bag';
  L.addItem(BAG, { n: '\u4e16\u754c\u4e8b\u4ef6\u7684\u6230\u5229\u54c1\u888b', type: 'misc', eff: 'afk_we_bag', c: 'text-amber-300', img: IC('items/\u6230\u58eb\u7684\u5370\u8a18(\u4ea1\u547d\u4e4b\u5f92)'), p: 0, afkWeBag: true,    
    d: '\u6253\u5012\u4e16\u754c\u4e8b\u4ef6\u982d\u76ee\u5f97\u5230\u7684\u888b\u5b50\u3002\u6253\u958b\u96a8\u6a5f\u5f97\u5230\uff1a\u9b54\u6cd5\u7d50\u6676\u9ad4 30\uff5e60\uff0860%\uff09\u3001\u795d\u798f\u7684 \u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8\uff0820%\uff09\u3001\u795d\u798f\u7684 \u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8\uff0815%\uff09\u3001\u9f8d\u4e4b\u947d\u77f3 ×5\uff085%\uff09\u3002' });
  var CRYSTAL = function () { try { return W.AFK_TTMI_ITEMS.resolve(7102); } catch (e) { return null; } };
  var openBag = function (it) {
    var p = P(); if (!p || !it) return;
    if ((Number(it.cnt) || 1) > 1) it.cnt = (Number(it.cnt) || 1) - 1; else p.inv.splice(p.inv.indexOf(it), 1);
    var r = Math.random(), got = '';
    if (r < 0.6 && CRYSTAL() && DB.items[CRYSTAL()]) { var n = rint(30, 60); gainItem(CRYSTAL(), n, true, true); got = DB.items[CRYSTAL()].n + ' ×' + n; }
    else if (r < 0.8) { gainItem('scroll_armor_b', 1, true, true); got = DB.items.scroll_armor_b.n; }
    else if (r < 0.95) { gainItem('scroll_weapon_b', 1, true, true); got = DB.items.scroll_weapon_b.n; }
    else { var ok = false; try { ok = !!(W.pandoraAdjustSharedDiamonds(5) || {}).ok; } catch (e) {} if (ok) got = '\u9f8d\u4e4b\u947d\u77f3 ×5'; else { gainItem('scroll_weapon_b', 1, true, true); got = DB.items.scroll_weapon_b.n; } }
    sys('<span class="text-amber-300">\u6253\u958b\u4e16\u754c\u4e8b\u4ef6\u7684\u6230\u5229\u54c1\u888b\uff1a' + got + '</span>');
    try { renderTabs(); updateUI(); saveGame(); } catch (e) {}
  };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uid) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid; });
      if (it && it.id === BAG && !it.lock) { openBag(it); try { var left = p.inv.find(function (x) { return x.uid === uid; }); if (left && typeof openModal === 'function') openModal(left, false); else if (typeof closeModal === 'function') closeModal(); } catch (e) {} return; }
      return oUse.apply(this, arguments);
    };
  }

  
  var catOf = function (id) { if (typeof MAP_CATEGORIES === 'undefined') return null; for (var k in MAP_CATEGORIES) if ((MAP_CATEGORIES[k] || []).some(function (m) { return m.v === id; })) return k; return null; };
  var NO = { training: 1, dream_island: 1, barlog_room: 1, town_pride: 1 };
  var okMap = function (id) {
    if (W.__afkKurtHunt && W.__afkKurtHunt.okMap) return W.__afkKurtHunt.okMap(id);
    if (!id || id === 'rift_battle' || NO[id] || /^afk_|^dom_tower|^town_/.test(id)) return false;
    var c = catOf(id); if (c !== 'wild' && c !== 'dungeon' && c !== 'tower' && c !== 'pirate_island') return false;
    if (typeof PURE_BOSS_MAPS !== 'undefined' && PURE_BOSS_MAPS.indexOf(id) >= 0) return false;
    if (typeof KING_ROOMS !== 'undefined' && KING_ROOMS[id]) return false;
    if (typeof ANTHARAS_AREA_BOSS !== 'undefined' && ANTHARAS_AREA_BOSS[id]) return false;
    if ((W.__afkNoOfflineMaps || []).indexOf(id) >= 0) return false;
    try { if (typeof isSiegeArea === 'function' && isSiegeArea(id)) return false; } catch (e) {}
    return !!(DB.maps[id] && DB.maps[id].length);
  };
  var mapLv = function (id) { var ls = (DB.maps[id] || []).map(function (k) { return DB.mobs[k]; }).filter(function (m) { return m && !m.boss; }).map(function (m) { return Number(m.lv) || 1; }); return ls.length ? Math.round(ls.reduce(function (a, b) { return a + b; }, 0) / ls.length) : 1; };
  var levelFor = function (id) { return Math.max(18, Math.min(115, mapLv(id) + 8)); };
  var scale = function (base, Lv, hpMult) {
    var k = Lv / REF, m = JSON.parse(JSON.stringify(base));
    m.lv = Lv; m.hp = Math.max(1, Math.round(base.hp * Math.pow(k, 2.5) * (hpMult || 1)));
    if (Array.isArray(base.dmg)) m.dmg = [base.dmg[0], Math.max(2, Math.round(base.dmg[1] * k))];
    m.db = Math.max(0, Math.round((base.db || 0) * Math.pow(k, 1.3))); m.hit = Math.round((base.hit || 0) * k); m.ac = Math.round((base.ac || 0) * k); m.mr = Math.round((base.mr || 0) * k);
    ['mag', 'mag2', 'mag3'].forEach(function (f) { var s = m[f]; if (!s) return; if (Array.isArray(s.dmg)) { s.dmg = [s.dmg[0], Math.max(2, Math.round(s.dmg[1] * k))]; s.db = Math.round((s.db || 0) * Math.pow(k, 1.3)); } if (s.d) s.d = Math.max(1, Math.round(s.d * Math.pow(k, 1.3))); });
    m.exp = Math.round((base.exp || 0) * k * k * 3); m.goldMin = Math.round((base.goldMin || 0) * k * 3); m.goldMax = Math.round((base.goldMax || 0) * k * 3);
    return m;
  };

  
  var catching = function () { try { return typeof W.__afkOfflineNow === 'function' && !!W.__afkOfflineNow(); } catch (e) { return false; } };
  var lordCity = function () { var c = null; try { c = typeof castleOwnerCity === 'function' ? castleOwnerCity() : null; } catch (e) {} if (!c) { try { var h = W.__afkCastleWar && W.__afkCastleWar.held ? W.__afkCastleWar.held() : []; if (h.length) c = h[0]; } catch (e) {} } return c; };   
  var targets = function (id, alive) {
    var p = P(); if (!p) return [];
    var who = EV[id].who, out = [];
    if (who === 'lord') { if (lordCity() && (!alive || !p.dead)) out.push(p); return out; }
    if ((who === 'all' || p.cls === who) && (!alive || !p.dead)) out.push(p);
    GiranPartyView.combatAllies(p).forEach(function (a) { if (a && (who === 'all' || a.cls === who) && (!alive || (!a._downed && (a.curHp || 0) > 0))) out.push(a); });
    return out;
  };
  var allyCount = function () { var p = P(); return p ? (p.allies || []).filter(Boolean).length : 0; };
  var nameOf = function (t) { return t === P() ? '\u4f60' : esc(t._allyName || t.name || '\u50ad\u5175'); };
  var party = function () { return L.boss.party(); };

  
  var act = null;
  var store = function () { var p = P(); if (!p) return {}; if (!p.afkWe || typeof p.afkWe !== 'object') p.afkWe = { cd: {}, gap: 0, stats: {} }; p.afkWe.cd = p.afkWe.cd || {}; p.afkWe.stats = p.afkWe.stats || {}; return p.afkWe; };
  var stat = function (id) { var s = store().stats; return s[id] || (s[id] = { met: 0, kills: 0, fails: 0, escapes: 0 }); };
  var onField = function (role) { return (mapState.mobs || []).map(function (m, i) { return [m, i]; }).filter(function (x) { var m = x[0]; return m && act && m._afkWe === act.id && !m._dead && m.curHp > 0 && (role === 'boss' ? m._weBoss : role ? m['_we' + role] : true); }); };
  var freeSlot = function (replace) {
    var ms = mapState.mobs || [], i;
    for (i = 0; i < ms.length; i++) if (!ms[i] || ms[i]._dead) return i;
    if (replace) for (i = 0; i < ms.length; i++) if (ms[i] && !ms[i].boss && !ms[i]._afkWe && !ms[i]._afkKurt) return i;
    return -1;
  };
  var placeOne = function (id, Lv, extra, replace) {
    var i = freeSlot(replace); if (i < 0) return null;
    var base = DB.mobs[id], m = scale(base, Lv, base.boss ? 1 + 0.15 * allyCount() : 1);
    return L.boss.place(i, m, Object.assign({ mobId: id, _afkWe: base.afkWe, _weL: Lv }, extra || {}));
  };
  var placeMinions = function (id, Lv) {
    var n = 0; (MINIONS[id] || []).forEach(function (x) { for (var k = 0; k < x[1]; k++) { var m = placeOne(x[0], Lv, { _weMinion: !!DB.mobs[x[0]].weMinion, _weMedium: !!DB.mobs[x[0]].weMedium, _weMaid: !!DB.mobs[x[0]].weMaid }, false); if (m) n++; } });
    return n;
  };
  var placeGroup = function (Lv, frac, idx) {
    var b;
    if (idx != null && idx >= 0) { var base = DB.mobs[BOSS[act.id]]; b = L.boss.place(idx, scale(base, Lv, 1 + 0.15 * allyCount()), { mobId: BOSS[act.id], _afkWe: act.id, _weL: Lv, _weBoss: true }); }
    else b = placeOne(BOSS[act.id], Lv, { _weBoss: true }, true);
    if (!b) return null;
    if (frac != null) b.curHp = Math.max(1, Math.round(b.hp * frac));
    placeMinions(act.id, Lv);
    try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(b); } catch (e) {}
    try { if (!S().ff) renderMobs(); } catch (e) {}
    return b;
  };
  var badge = function () {
    try {
      var el = document.getElementById('afk-we-badge');
      if (!act) { if (el) el.remove(); return; }
      var host = (function () {   
        var h = document.getElementById('afk-ev-badges'); if (h) return h;
        var sa = document.getElementById('status-alerts'); if (!sa || !sa.parentNode) return null;
        h = document.createElement('span'); h.id = 'afk-ev-badges'; h.className = 'text-sm'; h.style.cssText = 'font-weight:bold;font-variant-numeric:tabular-nums;white-space:nowrap';
        sa.parentNode.insertBefore(h, sa.nextSibling); return h;
      })(); if (!host) return;
      if (!el) { el = document.createElement('span'); el.id = 'afk-we-badge'; el.style.cssText = 'font-weight:bold;margin-left:6px'; host.appendChild(el); }
      var s = Math.max(0, Math.ceil(act.left / 10)), mm = Math.floor(s / 60), ss = s % 60;
      el.style.color = EV[act.id].color; var tx = EV[act.id].badge + ' ' + (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss; if (el.textContent !== tx) el.textContent = tx;
    } catch (e) {}
  };
  var chillMult = function () { return act && act.id === 'winter' && act.chill > 0 ? (act.chill >= 2 ? 0.6 : 0.8) : 1; };
  var curseApply = function () { try { if (typeof recomputeStats === 'function') recomputeStats(); var p = P(); if (p && p.hp > p.mhp) p.hp = p.mhp; } catch (e) {} };
  var end = function (why) {
    if (!act) return;
    var id = act.id, st = stat(id), hadCurse = act.curse > 0 || act.chill > 0;
    onField().forEach(function (x) { if (why !== 'kill' || !x[0]._weBoss) mapState.mobs[x[1]] = null; });
    try { if (!S().ff) renderMobs(); } catch (e) {}
    var msg = {
      senis: { kill: '\u9b54\u5973\u8cfd\u5c3c\u65af\u7684\u8eab\u5f71\u788e\u6210\u4e86\u51b0\u5c51\u2014\u2014\u8a93\u7d04\u9a0e\u58eb\u7684\u8a5b\u5492\uff0c\u9019\u4e00\u6b21\u88ab\u4f60\u65ac\u65b7\u4e86\u3002', fail: '\u8cfd\u5c3c\u65af\u8f15\u8072\u7b11\u4e86\uff1a\u300c\u8a93\u7d04\uff0c\u5c31\u662f\u8981\u6d41\u76e1\u6700\u5f8c\u4e00\u6ef4\u8840\u3002\u300d\u5979\u6d88\u5931\u5728\u9727\u88e1\u3002', time: '\u5341\u5206\u9418\u904e\u53bb\uff0c\u8cfd\u5c3c\u65af\u7684\u8a5b\u5492\u6162\u6162\u6563\u53bb\u4e86\u3002' },
      slayer: { kill: '\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b\u5012\u4e0b\u4e86\uff0c\u523a\u6bba\u4ee4\u5728\u706b\u5149\u88e1\u71d2\u6210\u7070\u3002', fail: '\u53f2\u96f7\u4f5b\u6536\u8d77\u77ed\u5200\uff1a\u300c\u53db\u5f92\uff0c\u5c31\u8a72\u662f\u9019\u500b\u4e0b\u5834\u3002\u300d', time: '\u53f2\u96f7\u4f5b\u7684\u6c23\u606f\u6d88\u5931\u4e86\u2014\u2014\u4ed6\u9084\u6703\u518d\u4f86\u3002' },
      dragon: { kill: '\u7375\u9f8d\u968a\u9577\u5012\u4e0b\uff0c\u5269\u4e0b\u7684\u968a\u54e1\u56db\u6563\u9003\u8d70\u3002', fail: '\u7375\u9f8d\u968a\u5e36\u8457\u52dd\u5229\u7684\u865f\u89d2\u96e2\u958b\u4e86\u3002', time: '\u7375\u9f8d\u968a\u5439\u97ff\u64a4\u9000\u7684\u865f\u89d2\uff0c\u6d88\u5931\u5728\u5730\u5e73\u7dda\u3002' },
      kenn: { kill: '\u523a\u5ba2\u982d\u76ee\u5012\u4e0b\u4e86\uff0c\u4f60\u5f9e\u4ed6\u61f7\u88e1\u641c\u51fa\u53cd\u738b\u89aa\u7b46\u7684\u61f8\u8cde\u4ee4\u3002', fail: '\u523a\u5ba2\u5011\u5e36\u8457\u4f60\u7684\u6d88\u606f\u56de\u53bb\u9818\u8cde\u4e86\u3002', time: '\u523a\u5ba2\u5011\u6c92\u7b49\u5230\u6a5f\u6703\uff0c\u9000\u56de\u4e86\u9670\u5f71\u88e1\u3002' },
      winter: { kill: '\u51b0\u4e4b\u5973\u738b\u788e\u6210\u4e86\u6eff\u5730\u51b0\u6676\uff0c\u5bd2\u51ac\u9000\u53bb\uff0c\u967d\u5149\u7167\u4e86\u4e0b\u4f86\u3002', fail: '\u51b0\u4e4b\u5973\u738b\u4fef\u8996\u8457\u51cd\u50f5\u7684\u968a\u4f0d\uff1a\u300c\u5728\u6c38\u6046\u7684\u51ac\u5929\u88e1\u5b89\u7761\u5427\u3002\u300d', time: '\u98a8\u96ea\u6f38\u6f38\u505c\u4e86\uff0c\u51b0\u4e4b\u5973\u738b\u56de\u5230\u4e86\u5979\u7684\u57ce\u5821\u3002' }
    }[id];
    if (why === 'kill') st.kills++; else if (why === 'fail') st.fails++; else st.escapes++;
    sys('<span class="font-bold" style="color:' + EV[id].color + '">' + EV[id].badge.split(' ')[0] + ' ' + (msg[why] || msg.time) + '</span>');
    store().gap = Date.now() + GAP_MS;
    act = null; badge();
    if (hadCurse) curseApply();
  };
  var start = function (id, idx) {
    var p = P(), cur = mapState.current, Lv = levelFor(cur);
    act = { id: id, left: DUR, map: cur, wait: 0, hpFrac: 1, L: Lv, fled: false, curse: 0, curseAt: tk() + 600, freezeAt: tk() + 300, stealthAt: tk() + 300, callAt: tk() + 200, markAt: tk() + 450, mark: null, mediumAt: tk() + 1200, ambush: true, chill: 0, frostAt: tk() + 100, maidAt: tk() + 1200 };
    store().cd[id] = Date.now() + CD_MS; store().gap = Date.now() + GAP_MS;
    stat(id).met++;
    var intro = {
      senis: '\u2620 \u51b0\u51b7\u7684\u9727\u6c23\u6e67\u4e86\u4e0a\u4f86\u2014\u2014\u9b54\u5973\u8cfd\u5c3c\u65af\u627e\u5230\u4e86\u8a93\u7d04\u9a0e\u58eb\u7684\u5f8c\u4ee3\u3002\u8840\u7684\u8a93\u7d04\u8a5b\u5492\uff01',
      slayer: '\ud83d\udde1 \u4e00\u628a\u77ed\u5200\u5f9e\u80cc\u5f8c\u62b5\u4f4f\u4e86\u9ed1\u6697\u5996\u7cbe\u7684\u5589\u56a8\u2014\u2014\u6697\u6bba\u8ecd\u5718\u7684\u523a\u6bba\u4ee4\u5df2\u7d93\u767c\u51fa\uff01',
      dragon: '\ud83d\udc09 \u5730\u5e73\u7dda\u4e0a\u97ff\u8d77\u865f\u89d2\u2014\u2014\u706b\u7130\u4e4b\u5f71\u7684\u7375\u9f8d\u968a\u76ef\u4e0a\u4e86\u9f8d\u9a0e\u58eb\uff01',
      kenn: '\ud83d\udc51 \u300c\u57ce\u4e3b\u7684\u982d\uff0c\u503c\u4e00\u5ea7\u57ce\u3002\u300d\u2014\u2014\u53cd\u738b\u80af\u6069\u6d3e\u4f86\u7684\u523a\u5ba2\u627e\u4e0a\u9580\u4e86\uff01',
      winter: '\u2744 \u6c23\u6eab\u9a5f\u964d\uff0c\u98a8\u96ea\u5f9e\u56db\u9762\u516b\u65b9\u6372\u4f86\u2014\u2014\u51b0\u4e4b\u5973\u738b\u964d\u81e8\uff0c\u5bd2\u51ac\u958b\u59cb\u4e86\uff01'
    }[id];
    placeGroup(Lv, null, idx);
    sys('<span class="font-bold" style="color:' + EV[id].color + ';text-shadow:0 0 8px #000">' + intro + '</span><span class="text-slate-300">\uff08Lv' + Lv + '\uff0c10 \u5206\u9418\u5167\u63db\u5730\u5716\u4e5f\u6703\u8ffd\u4f86\uff09</span>');
    badge();
  };
  var kurtBusy = function () { try { return !!(W.__afkKurtHunt && W.__afkKurtHunt.hunt && W.__afkKurtHunt.hunt()); } catch (e) { return false; } };
  var canTrigger = function (id) {
    var p = P(); if (!p || act || p.dead || !on(id)) return false;
    if (p.classicMode) return false;   
    if (p.sherineWorld && !p.sherineMad && !p.classicMode) return false;   
    if ((Number(p.lv) || 0) < LV_MIN || kurtBusy() || catching()) return false;
    try { if (W.__afkRegionBoss && W.__afkRegionBoss.active()) return false; } catch (e) {}   
    var s = store(); if (Date.now() < (Number(s.gap) || 0) || Date.now() < (Number(s.cd[id]) || 0)) return false;
    if (!targets(id, false).length) return false;
    return okMap(mapState.current);
  };
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      var r = oSpawn.apply(this, arguments);
      try {
        var m = mapState.mobs && mapState.mobs[idx];
        if (m && !m.boss && !m._afkWe && !m._afkKurt && !act) {
          var ok = IDS.filter(canTrigger);
          if (ok.length && Math.random() < RATE * (typeof W.__afkEventRateMult === 'function' ? (Number(W.__afkEventRateMult(mapState.current)) || 1) : 1))     start(ok[Math.floor(Math.random() * ok.length)], idx);
        }
      } catch (e) { console.warn('[AFK-world-events] spawn', e); }
      return r;
    };
  }

  
  var freeze = function (mob, t, skn) {
    var sk = { skn: skn, type: 'freeze', pbase: 200, alwaysHit: true };
    try { if (t === P()) applyMobMagic(mob, sk); else if (typeof applyMobMagicToAlly === 'function') applyMobMagicToAlly(mob, sk, t); } catch (e) {}
  };
  var skills = function (b) {
    var t = tk(), id = act.id;
    if (L.boss.halted(b)) { ['curseAt', 'freezeAt', 'stealthAt', 'callAt', 'markAt', 'mediumAt', 'frostAt', 'maidAt'].forEach(function (k) { act[k]++; }); if (act.mark) act.mark.end++; return; }
    var frac = b.curHp / Math.max(1, b.hp);
    if (id === 'senis') {
      var meds = onField('Medium');
      if (!meds.length && act.curse > 0) { act.curse = 0; curseApply(); clog('<span class="font-bold" style="color:#86efac">\u3010\u8a5b\u5492\u7684\u5a92\u4ecb\u3011</span>\u5a92\u4ecb\u5168\u90e8\u788e\u88c2\u2014\u2014\u8840\u7684\u8a93\u7d04\u8a5b\u5492\u89e3\u9664\u4e86\uff08\u6700\u5927 HP \u6062\u5fa9\uff09\u3002', 'player'); }
      if (meds.length && t >= act.curseAt) { act.curseAt = t + 600; if (act.curse < 8) { act.curse++; curseApply(); clog('<span class="font-bold" style="color:#93c5fd">\u3010\u8840\u7684\u8a93\u7d04\u8a5b\u5492\u3011</span>\u5a92\u4ecb\u767c\u51fa\u4f4e\u8a9e\u2014\u2014\u5168\u968a\u6700\u5927 HP \u2212' + (act.curse * 5) + '%\uff08\u6253\u5012\u8a5b\u5492\u7684\u5a92\u4ecb\u624d\u80fd\u89e3\u9664\uff09\u3002'); } }
      if (!meds.length && t >= act.mediumAt) { act.mediumAt = t + 1200; var n = placeMinions('senis', act.L); if (n) clog('<span class="font-bold" style="color:#93c5fd">\u3010\u8a5b\u5492\u7684\u5a92\u4ecb\u3011</span>\u8cfd\u5c3c\u65af\u53c8\u53ec\u559a\u4e86 ' + n + ' \u500b\u8a5b\u5492\u7684\u5a92\u4ecb\u3002'); }
      if (t >= act.freezeAt) { act.freezeAt = t + 300; var ks = targets('senis', true); if (ks.length) { var k = ks[Math.floor(Math.random() * ks.length)]; freeze(b, k, '\u8a93\u7d04\u7684\u51b0\u5c01'); clog('<span class="font-bold" style="color:#93c5fd">\u3010\u8a93\u7d04\u7684\u51b0\u5c01\u3011</span>\u8cfd\u5c3c\u65af\u6307\u5411 ' + nameOf(k) + '\u2014\u2014\u51b0\u5c01 3 \u79d2\u3002'); } }
    } else if (id === 'slayer') {
      if (!act.fled && frac <= 0.5) {
        act.fled = true; act.hpFrac = frac;
        onField().forEach(function (x) { mapState.mobs[x[1]] = null; });
        try { if (!S().ff) renderMobs(); } catch (e) {}
        clog('<span class="font-bold" style="color:#c4b5fd">\u3010\u9041\u8d70\u3011</span>\u53f2\u96f7\u4f5b\u5316\u6210\u4e00\u9053\u9ed1\u5f71\u6d88\u5931\u4e86\u2014\u2014\u63db\u4e00\u5f35\u5730\u5716\uff0c\u4ed6\u6703\u518d\u8ffd\u4e0a\u4f86\u3002');
        return;
      }
      if (t >= act.stealthAt && !(b._weStealth > t)) { act.stealthAt = t + 300; b._weStealth = t + 50; clog('<span class="font-bold" style="color:#c4b5fd">\u3010\u96b1\u8eab\u3011</span>\u53f2\u96f7\u4f5b\u878d\u9032\u4e86\u9670\u5f71\u2014\u20145 \u79d2\u5167\u6253\u4e0d\u5230\u4ed6\uff0c\u63a5\u4e0b\u4f86\u7684\u7b2c\u4e00\u64ca\u6703\u5f88\u75db\u3002'); }
      if (b._weStealth && t >= b._weStealth) { b._weStealth = 0; act.ambush = true; }
    } else if (id === 'dragon') {
      if (t >= act.callAt) { act.callAt = t + 200; act.callUntil = t + 50; clog('<span class="font-bold" style="color:#fdba74">\u3010\u7375\u9f8d\u865f\u4ee4\u3011</span>\u968a\u9577\u5439\u97ff\u865f\u89d2\u2014\u20145 \u79d2\u5167\u7375\u9f8d\u968a\u5c0d\u9f8d\u9a0e\u58eb\u7684\u50b7\u5bb3 +50%\uff01'); }
    } else if (id === 'winter') {
      var maids = onField('Maid'), lvl = maids.length ? 2 : 1;
      if (act.chill !== lvl) { var was = act.chill; act.chill = lvl; curseApply(); if (was === 2 && lvl === 1) clog('<span class="font-bold" style="color:#86efac">\u3010\u5bd2\u51ac\u3011</span>\u4f8d\u5973\u5012\u4e0b\u4e86\uff0c\u98a8\u96ea\u8b8a\u5c0f\u4e86\u4e00\u4e9b\uff08\u653b\u64ca\u901f\u5ea6 \u221220%\u3001\u51cd\u50b7 2%\uff09\u3002', 'player'); }
      if (t >= act.frostAt) {
        act.frostAt = t + 100;
        party().forEach(function (m) { if (!m || m.dead || m._downed) return; var mx = m === P() ? (m.mhp || 1) : (m.mhp || m.curHp || 1); L.boss.hurt(m, mx * 0.02 * lvl, true, b); });
        if (t % 300 < 100) clog('<span class="font-bold" style="color:#7dd3fc">\u3010\u51cd\u50b7\u3011</span>\u5bd2\u98a8\u5272\u904e\u76ae\u819a\u2014\u2014\u5168\u968a\u53d7\u5230\u6700\u5927 HP ' + (2 * lvl) + '% \u7684\u50b7\u5bb3\u3002');
      }
      if (t >= act.freezeAt) { act.freezeAt = t + 300; var all = targets('winter', true); if (all.length) { var k2 = all[Math.floor(Math.random() * all.length)]; freeze(b, k2, '\u5973\u738b\u7684\u51b0\u5c01'); clog('<span class="font-bold" style="color:#7dd3fc">\u3010\u5973\u738b\u7684\u51b0\u5c01\u3011</span>\u51b0\u4e4b\u5973\u738b\u6307\u5411 ' + nameOf(k2) + '\u2014\u2014\u51b0\u5c01 3 \u79d2\u3002'); } }
      if (!maids.length && t >= act.maidAt) { act.maidAt = t + 1200; var n2 = placeMinions('winter', act.L); if (n2) clog('<span class="font-bold" style="color:#7dd3fc">\u3010\u5bd2\u51ac\u3011</span>\u51b0\u4e4b\u5973\u738b\u53c8\u559a\u4f86\u4e86 ' + n2 + ' \u540d\u4f8d\u5973\u2014\u2014\u98a8\u96ea\u8b8a\u5927\u4e86\u3002'); }
      else if (maids.length) act.maidAt = Math.max(act.maidAt, t + 1200);
    } else if (id === 'kenn') {
      if (act.mark && t >= act.mark.end) {
        var mk2 = act.mark; act.mark = null; var p = P();
        if (mk2.hp0 - b.curHp >= b.hp * 0.05) clog('<span class="font-bold" style="color:#86efac">\u3010\u61f8\u8cde\u4ee4\u3011</span>\u731b\u653b\u903c\u9000\u4e86\u523a\u5ba2\u982d\u76ee\u2014\u2014\u61f8\u8cde\u4ee4\u88ab\u6253\u65b7\uff01', 'player');
        else if (p && !p.dead) { clog('<span class="font-bold" style="color:#ef4444">\u3010\u61f8\u8cde\u4ee4\u3011</span>\u523a\u5ba2\u982d\u76ee\u7684\u5200\u843d\u4e0b\u2014\u2014\u4f60\u53d7\u5230\u91cd\u5275\uff01'); L.boss.hurt(p, (p.mhp || 1) * 0.3, true, b); }
      } else if (!act.mark && t >= act.markAt) {
        act.markAt = t + 450; act.mark = { end: t + 50, hp0: b.curHp };
        clog('<span class="font-bold" style="color:#ef4444">\u3010\u61f8\u8cde\u4ee4\u3011</span>\u523a\u5ba2\u982d\u76ee\u76ef\u4e0a\u4e86\u57ce\u4e3b\uff1a\u300c\u4f60\u7684\u982d\u503c\u4e00\u5ea7\u57ce\u3002\u300d\uff085 \u79d2\u5167\u6253\u6389\u4ed6 5% HP \u53ef\u4ee5\u6253\u65b7\uff09');
      }
    }
  };
  
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) {
    if (act && act.id === 'senis' && act.curse > 0) p.mhp = Math.max(1, Math.round((p.mhp || 0) * (1 - 0.05 * act.curse)));
    
    if (act && act.id === 'winter' && act.chill > 0 && p.d) { var f = 1 / chillMult(); if (p.d.aspd > 0) p.d.aspd *= f; if (p.d.aspdOff > 0) p.d.aspdOff *= f; }
  });
  var step = function () {
    var p = P(); if (!p || !act) return;
    if (!targets(act.id, true).length) { end('fail'); return; }
    var cur = mapState.current;
    if (!okMap(cur)) { badge(); return; }
    act.left--;
    if (act.left <= 0) { end('time'); return; }
    if (act.id === 'senis' && act.curse > 0) { var f2 = 1 - 0.05 * act.curse; GiranPartyView.combatAllies(p).forEach(function (a) { if (a && !a._downed && a.mhp && a.curHp > a.mhp * f2) a.curHp = Math.floor(a.mhp * f2); }); }
    var b = onField('boss')[0];
    if (b) { act.hpFrac = b[0].curHp / Math.max(1, b[0].hp); act.map = cur; skills(b[0]); }
    else if (act.map !== cur) { act.map = cur; act.wait = tk() + rint(200, 400); sys('<span style="color:' + EV[act.id].color + '">' + EV[act.id].badge.split(' ')[0] + ' \u4ed6\u5011\u6b63\u5728\u8ffd\u904e\u4f86\u2026\u2026</span>'); }
    else if (act.wait && tk() >= act.wait) {
      act.wait = 0; act.fled = act.id === 'slayer' ? act.fled : false;
      var nb = placeGroup(levelFor(cur), act.hpFrac);
      if (nb) { act.L = nb._weL; act.ambush = true; clog('<span class="font-bold" style="color:' + EV[act.id].color + '">' + EV[act.id].badge.split(' ')[0] + ' \u8ffd\u4e0a\u4f86\u4e86\uff01</span>'); }
    }
    if (tk() % 10 === 0) badge();
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var t0 = tk(), r = oTick.apply(this, arguments); if (tk() !== t0) { try { step(); } catch (e) { console.warn('[AFK-world-events] tick', e); } } return r; };
  }
  
  if (typeof W.enemyAttackChooseVictim === 'function') {
    var oChoose = W.enemyAttackChooseVictim;
    W.enemyAttackChooseVictim = function (mob, idx) {
      try {
        if (mob && mob._afkWe && act && mob._afkWe === act.id && !mob._weMedium && Math.random() < 0.7) {
          var ts = targets(act.id, true);
          if (ts.length) {
            var t = ts[Math.floor(Math.random() * ts.length)];
            try { if (typeof playMobAttack === 'function') playMobAttack(mob); } catch (e) {}
            if (t === P()) { enemyPhysicalAttack(mob, idx, 0, null, null, true); return; }
            enemyAttackAlly(mob, t, true); return;
          }
        }
      } catch (e) {}
      return oChoose.apply(this, arguments);
    };
  }
  
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) {
    if (!mob || !mob._afkWe || !act || mob._afkWe !== act.id || !ent) return 1;
    if (act.id === 'slayer' && mob._weBoss && act.ambush) { act.ambush = false; return 2.5; }
    if (act.id === 'dragon' && ent.cls === 'dragon' && tk() < (act.callUntil || 0)) return 1.5;
    return 1;
  });
  
  var mod = function (target, v) {
    if (!target || !target._afkWe || !act || target._afkWe !== act.id) return v;
    if (act.id === 'slayer' && target._weBoss && target._weStealth > tk()) return 0;
    if (act.id === 'dragon' && target._weMinion && onField('boss').length) return v * 0.2;
    return v;
  };
  var hooked = false;
  var hookDmg = function () {
    var C = W.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function') return; hooked = true;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var v = o.apply(this, arguments);
      try {
        if (v > 0 && target && target._afkWe) { var w = mod(target, v); if (w !== v) v = Math.floor(w); }
        if (v > 0 && actor && act && act.id === 'winter' && act.chill > 0 && actor !== P() && !actor._afkWe && target && !target.cls) { var w2 = Math.floor(v * chillMult()); if (w2 !== v) v = w2; }   
      } catch (e) {}
      return v;
    };
  };
  hookDmg(); W.addEventListener('load', hookDmg);
  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mapState.mobs ? mapState.mobs[idx] : null, r = oKill.apply(this, arguments);
      try {
        if (m && m._dead && m._weBoss && !m._wePaid && act && m._afkWe === act.id) {
          m._wePaid = true;
          var got = [];
          gainItem(BAG, 1, true, true); got.push(DB.items[BAG].n);
          if (act.id === 'kenn') { var g = (m._weL || 30) * 2000, p = P(); p.gold = (Number(p.gold) || 0) + g; got.push('\u61f8\u8cde\u91d1 ' + g.toLocaleString() + ' \u91d1\u5e63'); }
          if (got.length) sys('<span class="text-amber-300">' + esc(m.n) + ' \u7559\u4e0b\u4e86\uff1a' + got.join('\u3001') + '</span>');
          end('kill');
        }
      } catch (e) { console.warn('[AFK-world-events] kill', e); }
      return r;
    };
  }

  W.__afkWorldEvents = { EV: EV, IDS: IDS, RATE: RATE, CD_MS: CD_MS, GAP_MS: GAP_MS, DUR: DUR, LV_MIN: LV_MIN, BAG: BAG,
    active: function () { return act; }, start: function (id) { var i = freeSlot(true); if (i < 0) return false; start(id, i); return true; }, end: end, step: step,
    canTrigger: canTrigger, targets: targets, okMap: okMap, levelFor: levelFor, stats: stat, openBag: openBag, mod: mod, chillMult: chillMult, scale: scale };
})();

}catch(e){try{console.error("[pack] afk-world-events.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  (function () {   
    if (document.getElementById('afk-ev-badges-css')) return;
    var st = document.createElement('style'); st.id = 'afk-ev-badges-css';
    st.textContent = '#afk-ev-badges{display:inline-flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;line-height:1.2;white-space:nowrap;font-size:13px;min-width:0}'
      + '#afk-ev-badges>span{margin-left:0!important}#afk-ev-badges:empty{display:none}'
      + '#map-view-panel>.panel-header>span:first-child{white-space:nowrap;min-width:0}';
    (document.head || document.documentElement).appendChild(st);
  })();
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore, K = W.__afkNpcKit;
  if (T && T.register) T.register({ id: 'ghostship', name: '\u5e7d\u9748\u8239\u51fa\u822a\uff08\u8aaa\u8a71\u4e4b\u5cf6\uff0c\u6bcf\u5c0f\u6642\uff09', group: '\u904a\u6232\u5167\u5bb9',
    desc: '\u6bcf\u500b\u6574\u9ede\u5e7d\u9748\u8239\u9760\u4e0a\u8aaa\u8a71\u4e4b\u5cf6\u6e2f\u53e3\uff0c3 \u5206\u9418\u5167\u53ef\u4ee5\u767b\u8239\u300115 \u5206\u9418\u5f8c\u6c89\u8239\uff1b\u7532\u677f\u4e0a\u6253\u5012 30 \u540d\u8239\u54e1\uff0c\u5e7d\u9748\u8239\u9577\u73fe\u8eab\uff0c\u6253\u5012\u5f97\u5230\u5e7d\u9748\u8239\u7684\u5bf6\u85cf' });
  if (T && !T.enabled('ghostship')) return;
  if (!L || !K || typeof DB === 'undefined' || !DB.maps || !DB.mobs) return;

  var MAP = 'afk_ghostship', MAP_N = '\u5e7d\u9748\u8239\uff0d\u7532\u677f', TOWN = 'town_talking', NPC_ID = 'afk_npc_ghostship', NPC_N = '\u5e7d\u9748\u8239\u7684\u5f15\u8def\u4eba';
  var EVERY = 60 * 60 * 1000, BOARD = 3 * 60 * 1000, VOYAGE = 15 * 60 * 1000, NEED = 30, LV_MIN = 30, REF = 65;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var esc = L.esc, sys = L.sys, clog = L.clog, B = L.boss;
  var rint = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };

  
  var now = function () { return (W.__afkGsNow ? W.__afkGsNow() : Date.now()); };
  var slot = function (t) { var d = new Date(t); d.setSeconds(0, 0); d.setMinutes(0); return d.getTime(); };   
  var docked = function (t) { t = t == null ? now() : t; return t - slot(t) < BOARD; };
  var sailing = function (t) { t = t == null ? now() : t; return t - slot(t) < VOYAGE; };
  var nextDock = function (t) { t = t == null ? now() : t; return slot(t) + EVERY; };
  var mmss = function (ms) { var s = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s / 60); s %= 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; };
  var hhmm = function (t) { var d = new Date(t); return (d.getHours() < 10 ? '0' : '') + d.getHours() + ':' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes(); };

  
  var mk = function (id, def, anim, from) {
    var base = from && DB.mobs[from] ? JSON.parse(JSON.stringify(DB.mobs[from])) : {};
    ['n', 'afkTtmi', 'hard', 'img', 'boss'].forEach(function (k) { delete base[k]; });
    return L.addMob(id, Object.assign(base, { s: 'M', beh: '\u4e3b\u52d5', lv: REF, afkGs: true }, def), anim);
  };
  mk('afk_gs_skel', { n: '\u5e7d\u9748\u8239\u7684\u6d77\u8cca\u9ab7\u9acf', race: '\u4e0d\u6b7b', e: 'water', hp: 2400, ac: -45, mr: 50, exp: 700, goldMin: 200, goldMax: 400, atkSpd: 1.6, dmg: [2, 40], db: 22, hit: 60 }, '\u6d77\u8cca\u9ab7\u9acf', 'pirate_skeleton');
  mk('afk_gs_blade', { n: '\u5e7d\u9748\u8239\u7684\u9ab7\u9acf\u5200\u624b', race: '\u4e0d\u6b7b', e: 'water', hp: 2800, ac: -50, mr: 55, exp: 800, goldMin: 220, goldMax: 450, atkSpd: 1.4, dmg: [2, 46], db: 26, hit: 66 }, '\u6d77\u8cca\u9ab7\u9acf\u5200\u624b', 'pirate_skelblade');
  mk('afk_gs_zombie', { n: '\u8239\u8236\u4e4b\u5893\u7684\u6eba\u6b7b\u8005', race: '\u4e0d\u6b7b', e: 'water', hp: 3200, ac: -40, mr: 60, exp: 850, goldMin: 200, goldMax: 400, atkSpd: 2, dmg: [3, 36], db: 20, hit: 56,
    mag: { skn: '\u6d77\u6c34\u7684\u8a5b\u5492', cd: 80, chance: 0.3, dmg: [3, 30], db: 40, ele: 'water', alwaysHit: true } }, '\u8239\u8236\u4e4b\u5893\u6bad\u5c4d(\u7537)');
  mk('afk_gs_sailor', { n: '\u6eba\u6b7b\u7684\u6c34\u624b', race: '\u4e0d\u6b7b', e: 'water', hp: 1800, ac: -40, mr: 40, exp: 300, atkSpd: 1.6, dmg: [2, 34], db: 18, hit: 58 }, '\u8239\u8236\u4e4b\u5893\u6bad\u5c4d(\u5973)');
  mk('afk_gs_captain', { n: '\u5e7d\u9748\u8239\u9577', boss: true, s: 'L', race: '\u4e0d\u6b7b', e: 'water', hp: 30000, ac: -70, mr: 100, exp: 6000, goldMin: 5000, goldMax: 10000, atkSpd: 1.5, dmg: [3, 60], db: 50, hit: 85,
    mag: { skn: '\u5e7d\u9748\u7832\u64ca', cd: 150, dmg: [4, 50], db: 120, ele: 'water', alwaysHit: true } }, '\u5fb7\u96f7\u514b', 'pirate_drake');
  try { MOB_PARTY_AOE_SKILLS.add('\u5e7d\u9748\u7832\u64ca'); } catch (e) {}
  var CREW = ['afk_gs_skel', 'afk_gs_blade', 'afk_gs_zombie'];
  try {
    var TTMI = {}; ((W.AFK_TTMI_ITEMS && W.AFK_TTMI_ITEMS.items) || []).forEach(function (id) { TTMI[id] = 1; });
    var cp = function (to, from) { if (typeof MOB_DROPS !== 'undefined' && !MOB_DROPS[to] && MOB_DROPS[from]) MOB_DROPS[to] = MOB_DROPS[from].filter(function (x) { return !TTMI[x[0]]; }).map(function (x) { return x.slice(); }); };
    cp('\u5e7d\u9748\u8239\u9577', '\u5fb7\u96f7\u514b'); cp('\u5e7d\u9748\u8239\u7684\u6d77\u8cca\u9ab7\u9acf', '\u6d77\u8cca\u9ab7\u9acf'); cp('\u5e7d\u9748\u8239\u7684\u9ab7\u9acf\u5200\u624b', '\u6d77\u8cca\u9ab7\u9acf\u5200\u624b');
  } catch (e) {}

  
  DB.maps[MAP] = CREW.concat(['afk_gs_captain']);
  try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/1920x1080/\u6d77\u8cca\u5cf6.jpg'; } catch (e) {}
  try { if (typeof MAP_DESC !== 'undefined' && !MAP_DESC[MAP]) MAP_DESC[MAP] = '\u6bcf\u500b\u6574\u9ede\u5f9e\u9727\u88e1\u99db\u9032\u8aaa\u8a71\u4e4b\u5cf6\u6e2f\u53e3\u7684\u5e7d\u9748\u8239\u3002\u7532\u677f\u4e0a\u7684\u8239\u54e1\u65e9\u5c31\u4e0d\u662f\u6d3b\u4eba\u4e86\u3002'; } catch (e) {}
  try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = MAP_N; } catch (e) {}

  var Lv = function () { var p = P(); return Math.max(LV_MIN, Math.min(115, Number(p && p.lv) || LV_MIN)); };
  var scale = function (base, lv, hpMult) {
    var k = lv / REF, m = JSON.parse(JSON.stringify(base));
    m.lv = lv; m._gsL = lv;   
    m.hp = Math.max(1, Math.round(base.hp * Math.pow(k, 2.5) * (hpMult || 1)));
    if (Array.isArray(base.dmg)) m.dmg = [base.dmg[0], Math.max(2, Math.round(base.dmg[1] * k))];
    m.db = Math.max(0, Math.round((base.db || 0) * Math.pow(k, 1.3))); m.hit = Math.round((base.hit || 0) * k); m.ac = Math.round((base.ac || 0) * k); m.mr = Math.round((base.mr || 0) * k);
    ['mag', 'mag2'].forEach(function (f) { var sk = m[f]; if (sk && Array.isArray(sk.dmg)) { sk.dmg = [sk.dmg[0], Math.max(2, Math.round(sk.dmg[1] * k))]; sk.db = Math.round((sk.db || 0) * Math.pow(k, 1.3)); } });
    m.exp = Math.round((base.exp || 0) * k * k); m.goldMin = Math.round((base.goldMin || 0) * k); m.goldMax = Math.round((base.goldMax || 0) * k);
    return m;
  };
  var allyN = function () { var p = P(); return p ? (p.allies || []).filter(Boolean).length : 0; };

  
  var run = null;   
  var store = function () { var p = P(); if (!p) return {}; if (!p.afkGs || typeof p.afkGs !== 'object') p.afkGs = { voy: 0, kills: 0, captains: 0, rides: 0 }; return p.afkGs; };
  var newRun = function (sl) { run = { slot: sl, L: Lv(), kills: 0, captain: 0, curseOn: false, cannonAt: 0, callAt: 0, curseAt: 0 }; return run; };

  var showBattle = function () {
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
  };
  var canBoard = function () {
    var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
    if (p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u5e7d\u9748\u8239\u3002';   
    if ((Number(p.lv) || 1) < LV_MIN) return '\u9700\u8981 Lv' + LV_MIN + '\u3002';
    if (p.dead) return '\u5148\u5fa9\u6d3b\u518d\u767b\u8239\u3002';
    if (!docked()) return '\u5e7d\u9748\u8239\u9084\u6c92\u9760\u5cb8\u3002\u4e0b\u4e00\u73ed ' + hhmm(nextDock()) + '\uff08' + mmss(nextDock() - now()) + ' \u5f8c\uff09\u3002';
    return null;
  };
  var board = function () {
    var p = P(), why = canBoard(); if (why) { sys('<span class="text-amber-300">' + esc(NPC_N) + '\uff1a' + esc(why) + '</span>'); return false; }
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(MAP)) return false;
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    try { if (typeof closeTownFloatWindow === 'function') closeTownFloatWindow(); } catch (e) {}
    try { if (typeof closeWarehouseWindow === 'function') closeWarehouseWindow(); } catch (e) {}
    try { if (typeof saveSiegeBossHp === 'function') saveSiegeBossHp(); } catch (e) {}
    var sl = slot(now()), st = store();
    if (!run || run.slot !== sl) newRun(sl);
    if (st.voy !== sl) { st.voy = sl; st.rides = (st.rides || 0) + 1; }
    mapState.current = MAP; p.lastBattleMap = MAP;
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null];
    mapState.targetIdx = -1; mapState.forceBoss = false;
    sys('<span class="font-bold" style="color:#5eead4">\u26f5 \u4f60\u8e0f\u4e0a\u6fd5\u6ed1\u7684\u7532\u677f\uff0c\u8eab\u5f8c\u7684\u8df3\u677f\u6c89\u9032\u4e86\u9727\u88e1\u2014\u2014\u5e7d\u9748\u8239\u51fa\u822a\u4e86\u3002</span><span class="text-slate-300">\uff08Lv' + run.L + '\uff1b\u6253\u5012 ' + NEED + ' \u540d\u8239\u54e1\uff0c\u5e7d\u9748\u8239\u9577\u5c31\u6703\u73fe\u8eab\uff1b' + hhmm(sl + VOYAGE) + ' \u8239\u6703\u6c89\u56de\u9727\u88e1\uff09</span>');
    try { if (typeof _vfxClearAll === 'function') _vfxClearAll(); } catch (e) {}
    try { if (typeof auditReset === 'function') auditReset(); } catch (e) {}
    showBattle();
    return true;
  };
  var leave = function (why) {
    if (typeof mapState === 'undefined' || mapState.current !== MAP) { run = null; return; }
    var p = P();
    sys(why === 'sink' ? '<span class="font-bold" style="color:#5eead4">\u26f5 \u9727\u8d8a\u4f86\u8d8a\u6fc3\uff0c\u5e7d\u9748\u8239\u6162\u6162\u6c89\u4e86\u4e0b\u53bb\u2014\u2014\u7b49\u4f60\u56de\u904e\u795e\u4f86\uff0c\u5df2\u7d93\u7ad9\u5728\u8aaa\u8a71\u4e4b\u5cf6\u7684\u6e2f\u53e3\u3002</span>'
      : '<span class="font-bold" style="color:#5eead4">\u26f5 \u4f60\u56de\u5230\u4e86\u8aaa\u8a71\u4e4b\u5cf6\u7684\u6e2f\u53e3\u3002</span>');
    run = null;
    try { if (p && p.dead) return; setMapSelectors(TOWN); changeMap(true); saveGame(); } catch (e) { console.warn('[AFK-ghostship] leave', e); }
  };

  
  var place = function (idx, id, extra) {
    var base = DB.mobs[id], m = scale(base, base.boss ? run.L + 5 : run.L, base.boss ? 1 + 0.15 * allyN() : 1);
    var mob = B.place(idx, m, Object.assign({ mobId: id, _gs: true }, extra || {}));
    return mob;
  };
  var captainOn = function () { return (mapState.mobs || []).some(function (m) { return m && m._gsCaptain && !m._dead && m.curHp > 0; }); };
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      if (typeof mapState === 'undefined' || mapState.current !== MAP) return oSpawn.apply(this, arguments);
      var keep = function () { if (!mapState.mobs[idx] || mapState.mobs[idx]._dead) mapState.mobs[idx] = null; };
      if (!run) return keep();
      try {
        if (run.captain === 0 && run.kills >= NEED) {
          run.captain = 1; var t = tk(); run.cannonAt = t + 150; run.callAt = t + 250; run.curseAt = 0;
          var c = place(idx, 'afk_gs_captain', { _gsCaptain: true });
          sys('<span class="font-bold" style="color:#5eead4;text-shadow:0 0 8px #000">\u26f5 \u8239\u8259\u7684\u9580\u88ab\u4e00\u8173\u8e39\u958b\u2014\u2014\u300c\u8ab0\u51c6\u4f60\u5011\u4e0a\u6211\u7684\u8239\uff1f\u300d\u5e7d\u9748\u8239\u9577\u73fe\u8eab\u4e86\uff01</span>');
          try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(c); } catch (e) {}
        } else place(idx, CREW[Math.floor(Math.random() * CREW.length)]);
        try { if (!S().ff) renderMobs(); } catch (e) {}
      } catch (e) { console.warn('[AFK-ghostship] spawn', e); keep(); }
    };
  }
  var treasure = function (m) {
    var p = P(), got = [], CR = null;
    try { CR = W.AFK_TTMI_ITEMS.resolve(7102); } catch (e) {}
    if (CR && DB.items[CR]) { var n = rint(40, 80); gainItem(CR, n, true, true); got.push(DB.items[CR].n + ' ×' + n); }
    var g = (m._gsL || run.L) * 1500; p.gold = (Number(p.gold) || 0) + g; got.push(g.toLocaleString() + ' \u91d1\u5e63');
    if (Math.random() < 0.3) { var sc = Math.random() < 0.5 ? 'scroll_armor_b' : 'scroll_weapon_b'; if (DB.items[sc]) { gainItem(sc, 1, true, true); got.push(DB.items[sc].n); } }
    if (Math.random() < 0.05) { var ok = false; try { ok = !!(W.pandoraAdjustSharedDiamonds(5) || {}).ok; } catch (e) {} if (ok) got.push('\u9f8d\u4e4b\u947d\u77f3 ×5'); }
    sys('<span class="text-amber-300">\u26f5 \u8239\u9577\u7684\u5bf6\u7bb1\u88e1\u6709\uff1a' + got.join('\u3001') + '</span>');
    try { updateUI(); saveGame(); } catch (e) {}
  };
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mapState.mobs ? mapState.mobs[idx] : null, r = oKill.apply(this, arguments);
      try {
        if (m && m._dead && m._gs && !m._gsPaid && run && mapState.current === MAP) {
          m._gsPaid = true; var st = store();
          if (m._gsCaptain) {
            run.captain = 2; run.curseOn = false; st.captains = (st.captains || 0) + 1;
            sys('<span class="font-bold" style="color:#fde68a">\u26f5 \u5e7d\u9748\u8239\u9577\u8dea\u5012\u5728\u7532\u677f\u4e0a\uff0c\u5316\u6210\u4e00\u7058\u6d77\u6c34\u3002\u8239\u8eab\u958b\u59cb\u50be\u659c\u2014\u2014\u9019\u8258\u8239\u6490\u4e0d\u4e86\u591a\u4e45\u4e86\u3002</span>');
            treasure(m);
          } else if (!m._gsSummon) {
            run.kills++; st.kills = (st.kills || 0) + 1;
            if (run.captain === 0 && (run.kills === 10 || run.kills === 20)) clog('<span style="color:#5eead4">\u26f5 \u8239\u8259\u6df1\u8655\u50b3\u4f86\u6c89\u91cd\u7684\u8173\u6b65\u8072\u2026\u2026\uff08\u8239\u54e1 ' + run.kills + '\uff0f' + NEED + '\uff09</span>');
          }
        }
      } catch (e) { console.warn('[AFK-ghostship] kill', e); }
      return r;
    };
  }

  
  var cast = function (mob, sk) { try { castMobMagic(mob, sk); } catch (e) {} };
  var captainTick = function () {
    var c = (mapState.mobs || []).find(function (m) { return m && m._gsCaptain && !m._dead && m.curHp > 0; });
    if (!c) return;
    var t = tk();
    if (B.halted(c)) { run.cannonAt++; run.callAt++; if (run.curseAt) run.curseAt++; return; }
    if (t >= run.cannonAt) { run.cannonAt = t + 150; clog('<span class="font-bold" style="color:#5eead4">\u3010\u5e7d\u9748\u7832\u64ca\u3011</span>\u8239\u8237\u7684\u7832\u53e3\u4e00\u9f4a\u5674\u51fa\u51b0\u51b7\u7684\u6d77\u6c34\uff01'); cast(c, c.mag); }
    if (t >= run.callAt) {
      run.callAt = t + 250; var n = 0;
      for (var i = 0; i < mapState.mobs.length && n < 2; i++) { var x = mapState.mobs[i]; if (!x || x._dead) { place(i, 'afk_gs_sailor', { _gsSummon: true }); n++; } }
      if (n) { clog('<span class="font-bold" style="color:#5eead4">\u3010\u6df1\u6d77\u7684\u53ec\u559a\u3011</span>\u8239\u9577\u6572\u97ff\u8239\u9418\uff0c' + n + ' \u540d\u6eba\u6b7b\u7684\u6c34\u624b\u5f9e\u6d77\u88e1\u722c\u4e0a\u7532\u677f\u3002'); try { if (!S().ff) renderMobs(); } catch (e) {} }
    }
    if (!run.curseOn && c.curHp <= c.hp * 0.5) { run.curseOn = true; run.curseAt = t + 100; clog('<span class="font-bold" style="color:#ef4444">\u3010\u6c89\u8239\u7684\u8a5b\u5492\u3011</span>\u300c\u9019\u8258\u8239\u6c89\u4e86\u4e00\u767e\u5e74\uff0c\u4f60\u5011\u4e5f\u4e00\u8d77\u4e0b\u4f86\u5427\uff01\u300d\u2014\u2014\u5168\u968a\u6bcf 10 \u79d2\u53d7\u5230\u6700\u5927 HP 3% \u7684\u50b7\u5bb3\u3002'); }
    if (run.curseOn && t >= run.curseAt) { run.curseAt = t + 100; B.party().forEach(function (m) { if (!m || m.dead || m._downed) return; var mx = m === P() ? (m.mhp || 1) : (m.mhp || m.curHp || 1); B.hurt(m, mx * 0.03); }); }
  };

  
  var lastNote = 0;
  var badge = function () {
    try {
      var el = document.getElementById('afk-gs-badge'), p = P(), t = now(), txt = '';
      var onShip = typeof mapState !== 'undefined' && mapState.current === MAP;
      if (p && onShip && sailing(t)) txt = '\u26f5 \u5e7d\u9748\u8239 ' + mmss(slot(t) + VOYAGE - t) + (run && run.captain === 0 ? '\uff08\u8239\u54e1 ' + run.kills + '\uff0f' + NEED + '\uff09' : '');
      else if (p && (Number(p.lv) || 0) >= LV_MIN && docked(t)) txt = '\u26f5 \u5e7d\u9748\u8239\u9760\u5cb8 ' + mmss(slot(t) + BOARD - t);
      if (!txt) { if (el) el.remove(); return; }
      var host = (function () {   
        var h = document.getElementById('afk-ev-badges'); if (h) return h;
        var sa = document.getElementById('status-alerts'); if (!sa || !sa.parentNode) return null;
        h = document.createElement('span'); h.id = 'afk-ev-badges'; h.className = 'text-sm'; h.style.cssText = 'font-weight:bold;font-variant-numeric:tabular-nums;white-space:nowrap';
        sa.parentNode.insertBefore(h, sa.nextSibling); return h;
      })(); if (!host) return;
      if (!el) { el = document.createElement('span'); el.id = 'afk-gs-badge'; el.style.cssText = 'font-weight:bold;margin-left:6px;color:#5eead4'; host.appendChild(el); }
      if (el.textContent !== txt) el.textContent = txt;
    } catch (e) {}
  };
  var catching = function () { try { return typeof W.__afkOfflineNow === 'function' && !!W.__afkOfflineNow(); } catch (e) { return false; } };
  var clock = function () {
    var p = P(); if (!p) return;
    var t = now(), sl = slot(t), onShip = typeof mapState !== 'undefined' && mapState.current === MAP;
    if (onShip) {
      if (!sailing(t) || (store().voy && store().voy !== sl)) { leave('sink'); badge(); return; }
      if (!run || run.slot !== sl) newRun(sl);
      captainTick();
    } else if (run) run = null;
    if (docked(t) && lastNote !== sl && !catching() && !p.classicMode && (Number(p.lv) || 0) >= LV_MIN) {
      lastNote = sl;
      if (!onShip) sys('<span class="font-bold" style="color:#5eead4">\u26f5 \u9727\u88e1\u50b3\u4f86\u8239\u9418\u8072\u2014\u2014\u5e7d\u9748\u8239\u9760\u4e0a\u4e86\u8aaa\u8a71\u4e4b\u5cf6\u7684\u6e2f\u53e3\uff01' + hhmm(sl + BOARD) + ' \u524d\u53ef\u4ee5\u627e\u6e2f\u53e3\u7684\u300c' + NPC_N + '\u300d\u767b\u8239\u3002</span>');
    }
    if (tk() % 10 === 0) badge();
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var t0 = tk(), r = oTick.apply(this, arguments); if (tk() !== t0) { try { clock(); } catch (e) { console.warn('[AFK-ghostship] tick', e); } } return r; };
  }
  
  setInterval(function () { try { liveCd(); } catch (e) {} }, 1000);
  setInterval(function () { try { if (!S().running || (typeof mapState !== 'undefined' && mapState.current !== MAP)) { var p = P(); if (p) { var t = now(), sl = slot(t); if (docked(t) && lastNote !== sl && (Number(p.lv) || 0) >= LV_MIN && !catching()) { lastNote = sl; sys('<span class="font-bold" style="color:#5eead4">\u26f5 \u9727\u88e1\u50b3\u4f86\u8239\u9418\u8072\u2014\u2014\u5e7d\u9748\u8239\u9760\u4e0a\u4e86\u8aaa\u8a71\u4e4b\u5cf6\u7684\u6e2f\u53e3\uff01' + hhmm(sl + BOARD) + ' \u524d\u53ef\u4ee5\u627e\u6e2f\u53e3\u7684\u300c' + NPC_N + '\u300d\u767b\u8239\u3002</span>'); } } } badge(); } catch (e) {} }, 1000);

  
  K.addNpc(TOWN, { id: NPC_ID, n: NPC_N, title: '\u6e2f\u53e3', type: 'travel', classicHide: true,
    d: '\u7ad9\u5728\u8aaa\u8a71\u4e4b\u5cf6\u6e2f\u53e3\u9727\u88e1\u7684\u8001\u6c34\u624b\u3002\u6bcf\u500b\u6574\u9ede\uff0c\u5e7d\u9748\u8239\u6703\u9760\u5cb8 3 \u5206\u9418\uff0c\u4ed6\u6703\u5e36\u4f60\u767b\u8239\u3002' }, '1045');
  var ui = { err: '' };
  var cdHtml = function (t) {
    var st = store();
    return (docked(t) ? '<b style="color:#5eead4">\u5e7d\u9748\u8239\u6b63\u5728\u9760\u5cb8</b>\uff1a\u9084\u53ef\u4ee5\u767b\u8239 ' + mmss(slot(t) + BOARD - t) + '\uff0c' + hhmm(slot(t) + VOYAGE) + ' \u958b\u8d70\u3002'
      : '\u4e0b\u4e00\u73ed <b>' + hhmm(nextDock(t)) + '</b>\uff08' + mmss(nextDock(t) - t) + ' \u5f8c\uff09\u3002') + '\u3000\u642d\u904e ' + (st.rides || 0) + ' \u8d9f\u3001\u6253\u5012\u8239\u9577 ' + (st.captains || 0) + ' \u6b21\u3002';
  };
  
  var liveCd = function () {
    var el = document.getElementById('afk-gs-cd'); if (!el || !P()) return;
    var t = now(), d = docked(t) ? '1' : '0';
    if (el.getAttribute('data-docked') !== d) { var box = document.getElementById('afk-gs-npc'); if (box && box.parentNode) paint(box.parentNode); return; }
    var h = cdHtml(t); if (el.innerHTML !== h) el.innerHTML = h;
  };
  var paint = function (div) {
    var box = div.querySelector('#afk-gs-npc'); if (!box) return;
    var p = P(); if (!p) return;
    var t = now(), why = canBoard(), st = store(), d = docked(t);
    var h = '<div class="ax-h">\u5e7d\u9748\u8239\u51fa\u822a</div>'
      + '<div class="ax-note">\u6bcf\u500b<b>\u6574\u9ede</b>\uff08\u7167\u4f60\u96fb\u8166\u7684\u6642\u9418\uff09\uff0c\u5e7d\u9748\u8239\u6703\u5f9e\u9727\u88e1\u9760\u4e0a\u9019\u5ea7\u6e2f\u53e3\uff0c<b>\u505c 3 \u5206\u9418</b>\u8b93\u4eba\u767b\u8239\uff0c\u9760\u5cb8 <b>15 \u5206\u9418</b>\u5f8c\u6c89\u56de\u9727\u88e1\u3001\u8239\u4e0a\u7684\u4eba\u56de\u5230\u9019\u88e1\u3002'
      + '\u7532\u677f\u4e0a\u7684\u8239\u54e1\u6703\u4e00\u76f4\u6e67\u51fa\u4f86\uff08\u5f37\u5ea6\u8ddf\u8457\u4f60\u7684\u7b49\u7d1a\uff09\uff1b\u9019\u4e00\u8d9f\u6253\u5012 ' + NEED + ' \u540d\u8239\u54e1\uff0c<b>\u5e7d\u9748\u8239\u9577</b>\u5c31\u6703\u73fe\u8eab\uff1a\u5e7d\u9748\u7832\u64ca\u3001\u6df1\u6d77\u7684\u53ec\u559a\u3001HP \u4e00\u534a\u4ee5\u4e0b\u7684\u6c89\u8239\u7684\u8a5b\u5492\u3002\u6253\u5012\u4ed6\u5f97\u5230\u8239\u9577\u7684\u5bf6\u7bb1\uff08\u9b54\u6cd5\u7d50\u6676\u9ad4\u3001\u91d1\u5e63\u3001\u6a5f\u7387\u795d\u798f\u5377\u8ef8\u8207\u9f8d\u4e4b\u947d\u77f3\uff09\u3002</div>'
      + '<div class="ax-note" id="afk-gs-cd" data-docked="' + (d ? 1 : 0) + '">' + cdHtml(t) + '</div>';
    h += K.rowHtml({ key: 'board', name: '\u767b\u8239', color: '#99f6e4', desc: '\u9700\u8981 Lv' + LV_MIN + '\u3002\u767b\u8239\u5f8c\u7532\u677f\u4e0a\u7684\u8239\u54e1\u4f9d\u4f60\u7684\u7b49\u7d1a\u8b8a\u5f37\u3002', why: why || '', btns: [['board', '\u767b\u8239', !why]] }, 'data-gs');
    if (ui.err) h += '<div class="ax-err">' + esc(ui.err) + '</div>';
    K.repaint(box, h);
  };
  var render = function (div) {
    if (!div) return; K.css(); ui.err = '';
    div.innerHTML = '<div class="afk-ax"><div class="ax-lore">\u300c\u807d\u898b\u8239\u9418\u4e86\u55ce\uff1f\u90a3\u8258\u8239\u4e00\u767e\u5e74\u524d\u5c31\u6c89\u4e86\uff0c\u53ef\u662f\u5b83\u6bcf\u534a\u500b\u6642\u8fb0\u5c31\u56de\u4f86\u4e00\u6b21\u2026\u2026\u300d</div></div>';
    var box = document.createElement('div'); box.className = 'afk-ax'; box.id = 'afk-gs-npc'; div.appendChild(box);
    paint(div);
    if (!div.__afkGsBound) {
      div.__afkGsBound = true;
      div.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-gs]'); if (!b || b.disabled || !div.querySelector('#afk-gs-npc')) return; if (b.getAttribute('data-gs') === 'board') board(); });
    }
  };
  K.hookNpc(NPC_ID, NPC_N, '\u6e2f\u53e3', render);

  W.__afkGhostShip = { MAP: MAP, TOWN: TOWN, NPC_ID: NPC_ID, NEED: NEED, EVERY: EVERY, BOARD: BOARD, VOYAGE: VOYAGE, LV_MIN: LV_MIN,
    slot: slot, docked: docked, sailing: sailing, nextDock: nextDock, canBoard: canBoard, board: board, leave: leave, clock: clock, render: render, liveCd: liveCd,
    run: function () { return run; }, stats: store };
})();

}catch(e){try{console.error("[pack] afk-ghostship.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
