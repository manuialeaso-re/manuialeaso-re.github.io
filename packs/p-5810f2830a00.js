 
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'runes', name: '符文師佐爾頓（星蝕·解與符文石）', group: '遊戲玩法',
    desc: '燃柳村的符文師佐爾頓：武器、防具、飾品、腰帶開星蝕·解符文孔，鑲嵌或拆下符文石，哀石兌換與解命石' });
  if (T && !T.enabled('runes')) return;
  var K = W.__afkNpcKit, SD = W.__afkSherineDream, RD = W.__afkRuneData;
  if (!K || !SD || !RD || !DB || !DB.items) { console.warn('[AFK-runes] 需要 afk-npc-kit、afk-sherine-dream、afk-runedata，略過'); return; }

  var NPC_ID = 'npc_zoldon', NPC_N = '佐爾頓';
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
    weapon: { n: '武器', max: 3, cats: RD.SLOT_CATS.weapon, names: NAMES },
    armor: { n: '防具', max: 2, cats: RD.SLOT_CATS.armor, names: [NAMES[0], NAMES[1]] },
    acc: { n: '飾品', max: 1, cats: RD.SLOT_CATS.acc, names: [NAMES[0]] },
    belt: { n: '腰帶', max: 3, cats: RD.SLOT_CATS.acc, names: [NAMES[2], NAMES[2], NAMES[2]] }
  };
  var COST = { armor1: 5, armor2: 3, acc: 5, fate: 1, reverie: 'afk_reverie_crystal' };
  
  
  
  
  
  var HOLE = {
    w2: [[RD.CUR[1], 1500], [RD.CUR[2], 1000], [RD.CUR[3], 500], ['afk_reverie_crystal', 100]],
    w3: [[RD.CUR[3], 1000], ['afk_reverie_crystal', 500], [RD.FATE.id, 10]],
    a2: [['afk_reverie_crystal', 500], [RD.FATE.id, 5]]
  };
  var holeOk = function (list) { return list.every(function (q) { return have(q[0]) >= q[1]; }); };
  var holeMiss = function (list) { var m = list.filter(function (q) { return have(q[0]) < q[1]; }).map(function (q) { return (DB.items[q[0]] || {}).n + ' ' + have(q[0]).toLocaleString() + '/' + q[1].toLocaleString(); }); return m.length ? '材料不夠：' + m.join('、') + '。' : ''; };
  var holeTake = function (list) { list.forEach(function (q) { take(q[0], q[1]); }); };
  var holeReq = function (list) { return list.map(function (q) { return K.reqTxt(have(q[0]), q[1], (DB.items[q[0]] || {}).n || q[0]); }).join('　'); };
  var holeTxt = function (list) { return list.map(function (q) { return ((DB.items[q[0]] || {}).n || q[0]) + ' ' + q[1].toLocaleString(); }).join('、'); };
  var PARTS = SD.PARTS;
  var have = K.have, take = K.take;
  
  var partOf = function (cat) { return Object.keys(KINDS).filter(function (k) { return k !== 'belt' && KINDS[k].cats.indexOf(cat) >= 0; }).map(function (k) { return KINDS[k].n + (k === 'acc' ? '、腰帶' : ''); }).join('、'); };
  var otherRunes = function () {
    var o = Object.keys(RD.byId).map(function (k) { return RD.byId[k]; }).filter(function (r) { return have(r.id) > 0; });
    var pl = P0(), locked = pl ? (pl.inv || []).filter(function (it) { return it && it.lock && RD.byId[it.id]; }) : [];
    var lockTxt = locked.length ? '。另外有 ' + locked.length + ' 組符文上了鎖（' + locked.slice(0, 4).map(function (it) { return nm(it.id); }).join('、') + (locked.length > 4 ? '…' : '') + '），上鎖的不能鑲，要先解鎖' : '';
    if (!o.length) return '。背包裡沒有沒上鎖的符文' + lockTxt;
    return '。背包裡的符文：' + o.slice(0, 6).map(function (r) { return nm(r.id) + '×' + have(r.id) + '（' + RD.CAT_N[r.cat] + '類，鑲在' + partOf(r.cat) + '）'; }).join('、') + (o.length > 6 ? ' 等 ' + o.length + ' 種' : '') + lockTxt;
  };
  var P0 = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var nm = function (id) { return (DB.items[id] || {}).n || id; };
  var EQ_N = { wpn: '主手', offwpn: '副手', shield: '盾牌', armor: '盔甲', helm: '頭盔', cloak: '斗篷', tshirt: 'T恤', gloves: '手套', boots: '長靴', shin: '脛甲', amulet: '項鍊', belt: '腰帶', ring1: '戒指1', ring2: '戒指2', ring3: '戒指3', ring4: '戒指4', ear1: '耳環1', ear2: '耳環2' };

  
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
    Object.keys(p.eq || {}).forEach(function (k) { var it = p.eq[k], d = it && DB.items[it.id], kd = kindOf(d); if (kd && !it.lock) out.push({ ref: 'eq:' + k, it: kd === 'weapon' ? SD.migrate(it) : it, kind: kd, where: '裝備中・' + (EQ_N[k] || k) }); });
    (p.inv || []).forEach(function (it) { var d = it && DB.items[it.id], kd = kindOf(d); if (kd && !it.lock) out.push({ ref: 'inv:' + it.uid, it: kd === 'weapon' ? SD.migrate(it) : it, kind: kd, where: '背包' + ((Number(it.cnt) || 1) > 1 ? ' ×' + it.cnt : '') }); });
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
    if (mm) { var c = find(mm[1]); if (!c) return { err: '找不到這件裝備。' }; rid = (c.it.sockets || [])[Number(mm[2])]; if (!rid) return { err: '這個孔沒有符文。' }; }
    else if (String(loc || '').indexOf('inv:') === 0) rid = String(loc).slice(4);
    var r = rid && RD.byId[rid]; if (!r) return { err: '請選一顆符文。' };
    var base = r.base ? RD.byId[r.base] : r;
    if (!RD.starOk(base)) return { err: RD.WIP_STAR[base.key] ? nm(base.id) + '目前還不能升星，之後開放。' : nm(base.id) + '不能升星。' };
    if (!(target >= 1 && target <= 3)) return { err: '請選要升到幾星。' };
    var cur = mm ? (Number(r.star) || 0) : 0;
    if (mm && cur > 0) track = r.dim ? 'd' : 'n';   
    var nrm = track !== 'd', sid = function (n) { return RD.starId(base.id, n, nrm); }, COST = nrm ? RD.STAR_COST_N : RD.STAR_COST;
    if (mm && target <= cur) return { err: '已經是' + (RD.STARS[cur] || '') + '了。' };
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
    if (short) miss.push(nm(base.id) + ' 還差 ' + short + ' 顆');
    Object.keys(use).forEach(function (k) { var h = have(k); if (h < use[k]) miss.push(nm(k) + ' ' + h + '/' + use[k]); });
    return { ok: !miss.length, miss: miss, use: use, short: short, steps: steps, base: base, cur: cur, target: target, from: rid, track: nrm ? 'n' : 'd', to: sid(target) };
  };

  
  
  var DIM_ID = 'afk_rune_dim';
  if (typeof DB !== 'undefined' && DB.items && !DB.items[DIM_ID]) DB.items[DIM_ID] = { n: '次元符文石★1', type: 'misc', req: 'all', gachaWeight: 0, p: 0, c: 'text-fuchsia-300', weight: 0,
    img: 'assets/icons/rift-supply/afk_rune_dim.webp',
    d: '撕開時空的符文原石。交給燃柳村的符文師佐爾頓：開啟這個角色的「符文次元模式」（符文之語跟著星數變強，取組成它的符文裡最低的星，每星 +10%；每個角色用一顆）；符文升 ★1 每次用 2 顆。' };
  
  [['afk_rune_dim2', '次元符文石★2', '符文升 ★2 每次用 5 顆。'], ['afk_rune_dim3', '次元符文石★3', '符文升 ★3 每次用 8 顆。']].forEach(function (x) {
    if (typeof DB !== 'undefined' && DB.items && !DB.items[x[0]]) DB.items[x[0]] = { n: x[1], type: 'misc', req: 'all', gachaWeight: 0, p: 0, c: 'text-fuchsia-200', weight: 0,
      img: 'assets/icons/rift-supply/afk_rune_dim.webp', d: '被時光磨亮的次元符文石。交給燃柳村的符文師佐爾頓，' + x[2] + '（時光副本掉落）' };
  });
  var dimOpen = function () {
    var p = P(); if (!p) return '找不到角色。';
    if (p.afkRuneDim) return '這個角色已經開啟符文次元模式了。';
    if (have(DIM_ID) < 1) return '需要 1 顆次元符文石。';
    if (!take(DIM_ID, 1)) return '次元符文石扣不掉，沒有開啟。';
    p.afkRuneDim = { at: Date.now() };
    try { if (W.__afkRuneFx && W.__afkRuneFx.bump) W.__afkRuneFx.bump(); } catch (e) {}
    try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {}
    try { logSys('<span class="font-bold" style="color:#f0abfc;">🌀 佐爾頓把次元符文石按進你的符文裡——符文之語開始跟著星辰的數量發光。（符文次元模式已開啟）</span>'); } catch (e) {}
    try { saveGame(); } catch (e) {}
    return null;
  };
  
  var DIM_UP = { 1: { afk_fate_unlock: 20 }, 2: { afk_fate_unlock: 30, afk_void_stone: 10 }, 3: { afk_rd_eclipse: 5 } }, DIM_PCT = [10, 13, 16, 20];
  var dimLv = function (p) { var d = p && p.afkRuneDim; return d ? Math.max(0, Math.min(3, Number(d.lv) || 0)) : 0; };
  var dimUp = function () {
    var p = P(); if (!p) return '找不到角色。';
    if (!p.afkRuneDim) return '要先開啟符文次元模式。';
    var lv = dimLv(p); if (lv >= 3) return '次元符文之語已經是 ★3 了。';
    var need = DIM_UP[lv + 1], miss = Object.keys(need).filter(function (k) { return have(k) < need[k]; });
    if (miss.length) return '材料不足：' + miss.map(function (k) { return nm(k) + ' ' + have(k) + '/' + need[k]; }).join('、');
    Object.keys(need).forEach(function (k) { take(k, need[k]); });
    p.afkRuneDim.lv = lv + 1;
    try { if (W.__afkRuneFx && W.__afkRuneFx.bump) W.__afkRuneFx.bump(); } catch (e) {}
    try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {}
    try { logSys('<span class="font-bold" style="color:#f0abfc;">🌀 佐爾頓把次元的刻痕再鑿深一層——次元符文之語 ' + RD.STARS[lv + 1] + '（符文之語每星 +' + DIM_PCT[lv + 1] + '%）。</span>'); } catch (e) {}
    try { saveGame(); } catch (e) {}
    return null;
  };
  var ACT = {
    open1: function (ref) {
      var p = P(); if (!p) return '請先進入遊戲。';
      var c = find(ref); if (!c || c.kind !== 'weapon') return '先選一把武器。';
      if (c.it.etch) return '第一孔已經開了。';
      if (dreamAnySets(p) < PER) return '需要夢域淬鍊過的席琳遺骸 8 套（爪、眼、血、肉、心、骨、牙、鱗各 ' + PER + ' 件，不限套裝組，未上鎖）。';
      var it = resolve(ref); if (!it) return '找不到這把武器。';
      SD.migrate(it); dreamAnyTake(p, PER);
      it.etch = '墜蝕'; it._starV = 1;
      if (socks(it).length < 1) it.sockets.push(null);
      done('<span class="c-sherine-dream font-bold">' + NPC_N + '把 8 套夢域遺骸碾成星屑，鑿開了武器的第一個符文孔「' + NAMES[0] + '」</span>→ ' + full(it) + '。');
      return null;
    },
    open2: function (ref) {
      var p = P(); if (!p) return '請先進入遊戲。';
      var c = find(ref); if (!c || c.kind !== 'weapon') return '先選一把武器。';
      if (!c.it.etch) return '要先開第一孔「' + NAMES[0] + '」。';
      if (c.it.etchD) return '第二孔已經開了。';
      var m = holeMiss(HOLE.w2); if (m) return m;
      var it = resolve(ref); if (!it) return '找不到這把武器。';
      SD.migrate(it); holeTake(HOLE.w2);
      it.etchD = '刻解夢'; it._starV = 1;
      while (socks(it).length < 2) it.sockets.push(null);
      done('<span class="c-sherine-dream font-bold">哀石在' + NPC_N + '手裡發出紅光，鑿開了第二個符文孔「' + NAMES[1] + '」</span>→ ' + full(it) + '。');
      return null;
    },
    
    open: function (ref) {
      var p = P(); if (!p) return '請先進入遊戲。';
      var c = find(ref); if (!c) return '先選一件裝備。';
      var n = (c.it.sockets || []).length, kd = c.kind, K2 = KINDS[kd];
      if (n >= K2.max) return '孔已經全部打開了。';
      var pay = null, label = '';
      if (kd === 'weapon') {
        if (n < 2) return '武器要先開第一、二孔。';
        var m3 = holeMiss(HOLE.w3); if (m3) return m3;
        pay = function () { holeTake(HOLE.w3); }; label = '第三孔「' + NAMES[2] + '」';
      } else if (kd === 'armor') {
        if (n === 0) { if (dreamAnySets(p) < COST.armor1) return '需要夢域遺骸 ' + COST.armor1 + ' 套（八個部位各 ' + COST.armor1 + ' 件，不限套裝組，未上鎖）。'; pay = function () { dreamAnyTake(p, COST.armor1); }; label = '第一孔「' + NAMES[0] + '」'; }
        else { var m2 = holeMiss(HOLE.a2); if (m2) return m2; pay = function () { holeTake(HOLE.a2); }; label = '第二孔「' + NAMES[1] + '」'; }
      } else if (kd === 'acc') {
        if (have(RD.CUR[3]) < COST.acc) return '需要哀石結晶 ' + COST.acc + '。';
        pay = function () { take(RD.CUR[3], COST.acc); }; label = '符文孔「' + NAMES[0] + '」';
      } else if (kd === 'belt') {
        if (have(RD.FATE.id) < COST.fate) return '需要解命石 1。';
        pay = function () { take(RD.FATE.id, COST.fate); }; label = '第 ' + (n + 1) + ' 孔「' + NAMES[2] + '」';
      }
      var it = resolve(ref); if (!it) return '找不到這件裝備。';
      pay(); socks(it).push(null);
      done('<span class="text-violet-300 font-bold">' + NPC_N + '替 ' + full(it) + ' 鑿開了' + label + '。</span>');
      return null;
    },
    inlay: function (ref, idx, runeId) {
      var p = P(); if (!p) return '請先進入遊戲。';
      var c = find(ref); if (!c) return '先選一件裝備。';
      var r = RD.byId[runeId]; if (!r) return '請選一顆符文。';
      var s = c.it.sockets || [];
      if (!(idx >= 0 && idx < s.length)) return '這個孔還沒打開。';
      if (s[idx]) return '這個孔已經有符文了，要先拆下來。';
      if (KINDS[c.kind].cats.indexOf(r.cat) < 0) return KINDS[c.kind].n + '只能鑲' + KINDS[c.kind].cats.map(function (k) { return RD.CAT_N[k]; }).join('、') + '類的符文。';
      if (s.some(function (x) { var q = x && RD.byId[x]; return q && q.nk === r.nk; })) return '同一件裝備不能鑲兩顆同名符文。';   
      if (r.unique) { var eqd = Object.keys(p.eq || {}).some(function (k) { var e = p.eq[k]; return e && e !== c.it && Array.isArray(e.sockets) && e.sockets.indexOf(runeId) >= 0; }); if (eqd) return nm(runeId) + '全身只能裝一顆（身上已經有了）。'; }
      if (have(runeId) < 1) return '背包裡沒有' + nm(runeId) + '（上鎖的不算）。';
      var cur = RD.CUR[r.stage], cost = RD.INLAY[r.stage];
      if (have(cur) < cost) return '需要' + nm(cur) + ' ' + cost + '。';
      var it = resolve(ref); if (!it) return '找不到這件裝備。';
      take(runeId, 1); take(cur, cost);
      socks(it)[idx] = runeId;
      done('<span class="' + RD.STAGE_C[r.stage] + ' font-bold">' + NPC_N + '把' + nm(runeId) + '嵌進了 ' + full(it) + ' 的第 ' + (idx + 1) + ' 孔。</span>');
      return null;
    },
    remove: function (ref, idx) {
      var p = P(); if (!p) return '請先進入遊戲。';
      var c = find(ref); if (!c) return '先選一件裝備。';
      var s = c.it.sockets || [], rid = s[idx];
      if (!rid) return '這個孔沒有符文。';
      if (have(RD.REMOVE[0]) < RD.REMOVE[1]) return '需要' + nm(RD.REMOVE[0]) + ' ' + RD.REMOVE[1] + '。';
      var it = resolve(ref); if (!it) return '找不到這件裝備。';
      take(RD.REMOVE[0], RD.REMOVE[1]);
      it.sockets[idx] = null;
      gainItem(rid, 1, true, true);
      done('<span class="text-slate-200">' + NPC_N + '小心地把' + nm(rid) + '從 ' + full(it) + ' 撬了下來，完好無缺。</span>');
      return null;
    },
    exchange: function (from, all) {
      var to = Object.prototype.hasOwnProperty.call(RD.EXCHANGE || {}, from) ? RD.EXCHANGE[from] : null; if (!to) return '不能兌換這個。';   
      var n = Math.floor(have(from) / RD.EX_RATE); if (!all) n = Math.min(1, n);
      if (n < 1) return '需要' + nm(from) + ' ' + RD.EX_RATE + ' 個。';
      take(from, n * RD.EX_RATE); gainItem(to, n, true, true);
      done('<span class="text-sky-200">' + NPC_N + '把 ' + (n * RD.EX_RATE).toLocaleString() + ' 個' + nm(from) + '凝成了 ' + n + ' 個' + nm(to) + '。</span>');
      return null;
    },
    legend: function (id) {
      var need = Object.prototype.hasOwnProperty.call(RD.LEGEND || {}, id) ? RD.LEGEND[id] : null; if (!need) return '不能兌換這個。';   
      var miss = Object.keys(need).filter(function (k) { return have(k) < need[k]; });
      if (miss.length) return '材料不足：' + miss.map(function (k) { return nm(k) + ' ' + have(k) + '/' + need[k]; }).join('、');
      Object.keys(need).forEach(function (k) { take(k, need[k]); });
      gainItem(id, 1, true, true);
      done('<span class="text-amber-300 font-bold">' + NPC_N + '把解命石與哀石結晶熔進同一塊石頭——' + nm(id) + '亮了起來。</span>');
      return null;
    },
    
    combine: function (stage) {
      var CB = RD.COMBINE; stage = Number(stage);
      if (!CB || CB.from.indexOf(stage) < 0) return '這個階段不能合成。';
      var pool = RD.list.filter(function (r) { return r.stage === stage && !r.unique; });
      var cnt = pool.map(function (r) { return { id: r.id, n: have(r.id) }; }).filter(function (x) { return x.n > 0; });
      var tot = cnt.reduce(function (a, x) { return a + x.n; }, 0);
      if (tot < CB.n) return '需要' + RD.STAGE_N[stage] + '的符文 ' + CB.n + ' 顆（背包裡未上鎖的有 ' + tot + ' 顆）。';
      if (have(CB.cost[0]) < CB.cost[1]) return '需要' + nm(CB.cost[0]) + ' ' + CB.cost[1] + '。';
      var used = [];
      for (var i = 0; i < CB.n; i++) { cnt.sort(function (a, b) { return b.n - a.n; }); cnt[0].n--; used.push(cnt[0].id); }
      used.forEach(function (id) { take(id, 1); }); take(CB.cost[0], CB.cost[1]);
      var up = RD.list.filter(function (r) { return r.stage === stage + 1 && !r.unique; }), got = up[Math.floor(Math.random() * up.length)];
      gainItem(got.id, 1, true, true);
      done('<span class="' + RD.STAGE_C[got.stage] + ' font-bold">' + NPC_N + '把 ' + used.map(nm).join('、') + ' 熔在一起——' + nm(got.id) + '亮了起來。</span>');
      return got.id;
    },
    
    star: function (loc) {
      var p = P(); if (!p) return '請先進入遊戲。';
      var m = /^sock:(.+):(\d+)$/.exec(String(loc || '')), rid = null, idx = -1;
      if (m) { var c = find(m[1]); if (!c) return '找不到這件裝備。'; idx = Number(m[2]); rid = (c.it.sockets || [])[idx]; if (!rid) return '這個孔沒有符文。'; }
      else if (String(loc || '').indexOf('inv:') === 0) { rid = String(loc).slice(4); if (have(rid) < 1) return '背包裡沒有' + nm(rid) + '（上鎖的不算）。'; }
      var r = rid && RD.byId[rid]; if (!r) return '請選一顆符文。';
      var base = r.base ? RD.byId[r.base] : r, cur = Number(r.star) || 0;
      if (!RD.starOk(base)) return RD.WIP_STAR[base.key] ? nm(base.id) + '目前還不能升星，之後開放。' : nm(base.id) + '不能升星。';
      if (cur >= 3) return '已經是 ★3 了。';
      var nrm1 = cur > 0 ? !r.dim : true;   
      if (nrm1 && cur + 1 === 3) return '一般 ★3 要兩顆同名 ★2，請用下面的「升到 ★3」。';
      var next = RD.starId(base.id, cur + 1, nrm1);
      { var cost = (nrm1 ? RD.STAR_COST_N : RD.STAR_COST)[cur + 1], miss = Object.keys(cost).filter(function (k) { return have(k) < cost[k]; });
        if (miss.length) return '材料不足：' + miss.map(function (k) { return nm(k) + ' ' + have(k) + '/' + cost[k]; }).join('、');
        Object.keys(cost).forEach(function (k) { take(k, cost[k]); }); }
      if (m) { var it = resolve(m[1]); if (!it) return '找不到這件裝備。'; socks(it)[idx] = next; }
      else { take(rid, 1); gainItem(next, 1, true, true); }
      done('<span class="' + RD.STAGE_C[r.stage] + ' font-bold">' + NPC_N + '在' + nm(rid) + '上刻下新的星紋——' + nm(next) + '。</span>' + (m ? '（鑲著直接升星）' : ''));
      return null;
    },
    
    starTo: function (loc, target, track) {
      var p = P(); if (!p) return '請先進入遊戲。';
      var pl = starPlan(loc, Number(target), track);
      if (pl.err) return pl.err;
      if (!pl.ok) return '材料不足：' + pl.miss.join('、');
      var DC = W.__afkDiaCost, fee = DC ? DC.COST.rune * pl.steps : 0, fm = DC && fee ? DC.check(fee) : null;
      if (fm) return '佐爾頓每次收' + DC.txt(DC.COST.rune) + '（這次 ' + pl.steps + ' 次）：' + fm + '。';
      var m = /^sock:(.+):(\d+)$/.exec(String(loc)), it = null;
      if (m) { it = resolve(m[1]); if (!it) return '找不到這件裝備。'; }
      Object.keys(pl.use).forEach(function (id) { if (pl.use[id] > 0) take(id, pl.use[id]); });
      var to = pl.to;
      if (m) socks(it)[Number(m[2])] = to; else gainItem(to, 1, true, true);
      if (DC && fee) DC.pay(fee);
      done('<span class="' + RD.STAGE_C[pl.base.stage] + ' font-bold">' + NPC_N + '在' + nm(pl.from) + '上刻下新的星紋——' + nm(to) + '。</span>' + (m ? '（鑲著直接升星）' : ''));
      return null;
    },
    fate: function () {
      var need = RD.FATE.need, miss = Object.keys(need).filter(function (id) { return have(id) < need[id]; });
      if (miss.length) return '材料不足：' + miss.map(function (id) { return nm(id) + ' ' + have(id) + '/' + need[id]; }).join('、');
      Object.keys(need).forEach(function (id) { take(id, need[id]); });
      gainItem(RD.FATE.id, 1, true, true);
      done('<span class="text-yellow-300 font-bold">三種魔石在' + NPC_N + '的刻刀下合而為一——解命石。</span>');
      return null;
    }
  };

  
  var sockText = function (it) {
    var d = DB.items[it.id], kd = kindOf(d); if (!kd || !Array.isArray(it.sockets) || !it.sockets.length) return '';
    var names = KINDS[kd].names;
    return it.sockets.map(function (rid, i) { var r = rid && RD.byId[rid]; return '<span class="' + (r ? RD.STAGE_C[r.stage] : 'text-slate-400') + '">' + names[i] + '：' + (r ? esc(nm(rid)) : '（空）') + '</span>'; }).join('、');
  };
  if (typeof W.itemSig === 'function') { var oSig = W.itemSig; W.itemSig = function (it) { var s0 = oSig.apply(this, arguments); return (it && Array.isArray(it.sockets) && it.sockets.length) ? s0 + '|RS' + it.sockets.map(function (x) { return x || '-'; }).join(',') : s0; }; }
  if (typeof W.buildItemDescHTML === 'function') {
    var oDesc = W.buildItemDescHTML;
    W.buildItemDescHTML = function (it) {
      var h = oDesc.apply(this, arguments);
      try {
        var t = it && sockText(it);
        if (t) {
          var rs = it.sockets.filter(Boolean).map(function (rid) { var r = RD.byId[rid]; return r ? '<span class="' + RD.STAGE_C[r.stage] + '">' + esc(nm(rid)) + '</span>：' + esc(r.d) : ''; }).filter(Boolean);
          var ws = W.__afkRuneFx && W.__afkRuneFx.wordsOf ? W.__afkRuneFx.wordsOf(it) : [];
          var lw = [], pp = typeof player !== 'undefined' ? player : null;   
          if (pp && pp.eq && W.__afkRuneFx && W.__afkRuneFx.lineWords) {
            var slot = Object.keys(pp.eq).filter(function (k) { var e = pp.eq[k]; return e && (e === it || (it.uid != null && e.uid === it.uid)); })[0];
            if (slot) lw = W.__afkRuneFx.lineWords(pp).filter(function (x) { return x.slots.indexOf(slot) >= 0; });
          }
          h = '<span class="text-violet-300 font-bold">◇ 符文孔：</span>' + t + '<br>' + (rs.length ? '<span class="text-slate-300 text-sm">' + rs.join('<br>') + '</span><br>' : '')
            + (ws.length ? '<span class="text-amber-300 text-sm">' + ws.map(function (w) { return '符文之語「' + esc(w.n) + '」：' + esc(w.d); }).join('<br>') + '</span><br>' : '')
            + (lw.length ? '<span class="text-amber-300 text-sm">' + lw.map(function (x) { return '跨件符文之語「' + esc(x.w.n) + '」（' + esc(x.names.join('→')) + '）：' + esc(x.w.d); }).join('<br>') + '</span><br>' : '') + h;
        }
      } catch (e) {}
      return h;
    };
  }
  (W.__afkAxLines = W.__afkAxLines || []).push(function (it) { var t = it && sockText(it); return t ? '<span class="text-violet-300">符文孔：</span>' + t : null; });

  
  var sockChips = function (c) {
    var it = c.it, n = (it.sockets || []).length, K2 = KINDS[c.kind];
    return '<div class="ax-socks">' + K2.names.map(function (name, i) {
      if (i >= n) return '<span class="ax-sock' + (c.kind === 'weapon' && i === 2 ? ' lock' : '') + '">◇ ' + name + '（未開）</span>';
      var rid = it.sockets[i], extra = '';   
      return '<span class="ax-sock ' + (rid ? 'filled' : 'open') + '">' + (rid ? '◆ ' : '○ ') + name + extra + (rid ? '：' + esc(nm(rid)) : '（空）') + '</span>';
    }).join('') + '</div>';
  };
  var groupSelect = function (id, dream, cur) {
    var p = P();
    var opts = GROUPS.map(function (g) { var n = sets(p, dream ? g + '夢' : g); return { g: g, n: n, t: (dream ? SD.DN[g] + '（夢域・' + g + '）' : g) + '　可做 ' + n + ' 次' }; }).sort(function (a, b) { return b.n - a.n; });
    if (!cur || !opts.some(function (o) { return o.g === cur; })) cur = opts[0] && opts[0].n > 0 ? opts[0].g : (opts[0] || {}).g;
    return { cur: cur, html: '<select id="' + id + '" aria-label="選擇套裝">' + opts.map(function (o) { return '<option value="' + o.g + '"' + (o.g === cur ? ' selected' : '') + '>' + esc(o.t) + '</option>'; }).join('') + '</select>' };
  };
  var remIco = function () { return K.icoTag(K.iconUrl(DB.items.rem_heart || DB.items.rem_claw), '', false); };
  var FILTERS = { all: '全部', weapon: '武器', armor: '防具', acc: '飾品', belt: '腰帶' };
  var render = function (box) {
    var p = P(); if (!box || !p) return;
    var x = selOf(); if (!x) ui.sel = '';
    var DCr = W.__afkDiaCost, feeLine = DCr ? '<p class="ax-lore" style="color:' + (DCr.check(DCr.COST.rune) ? '#fca5a5' : '#fde68a') + '">每項服務收' + DCr.txt(DCr.COST.rune) + '（哀石兌換不收）' + (DCr.check(DCr.COST.rune) ? '：' + DCr.check(DCr.COST.rune) : '') + '。</p>' : '';
    var h = feeLine + '<p class="ax-lore">「星辰墜落時會在大地刻下傷痕，席琳的遺骸也一樣。把它們交給我，我替你的裝備鑿出能容納星蝕的孔，再把符文嵌進去。」——符文師 ' + NPC_N + '</p>'
      + K.matBar([RD.CUR[1], RD.CUR[2], RD.CUR[3], RD.REMOVE[0], RD.FATE.id, COST.reverie])
      + (p.afkRuneDim ? (function () { var lv = dimLv(p), nx = DIM_UP[lv + 1];
          return '<div class="ax-note" style="color:#f0abfc">🌀 符文次元模式：已開啟' + (lv ? '（次元符文之語 ' + RD.STARS[lv] + '）' : '') + '。符文之語跟著星數變強（取組成它的符文裡最低的星，每星 +' + DIM_PCT[lv] + '%）。'
            + (nx ? '<br>升到 ' + RD.STARS[lv + 1] + '（每星 +' + DIM_PCT[lv + 1] + '%）：' + Object.keys(nx).map(function (k) { return K.reqTxt(have(k), nx[k], nm(k)); }).join('　')
              + ' <button type="button" class="btn" data-zo="dimup" style="margin-left:6px"' + (Object.keys(nx).every(function (k) { return have(k) >= nx[k]; }) ? '' : ' disabled') + '>升級</button>' : '') + '</div>'; })()
        : (have(DIM_ID) > 0 ? '<div class="ax-note" style="color:#f0abfc">🌀 你帶著次元符文石。<button type="button" class="btn" data-zo="dim" style="margin-left:6px">交給佐爾頓，開啟符文次元模式</button></div>' : ''))
      + '<div class="ax-h">① 選擇裝備</div>'
      + '<div class="ax-filter">' + Object.keys(FILTERS).map(function (k) { return '<button type="button" data-zof="' + k + '"' + (ui.filter === k ? ' class="on"' : '') + '>' + FILTERS[k] + '</button>'; }).join('')
      + '<input id="afk-zo-q" type="search" placeholder="搜尋裝備名稱" aria-label="搜尋裝備名稱" value="' + esc(ui.q) + '" style="flex:1 1 140px;min-width:120px;background:#0f172a;color:#fff;border:1px solid #475569;border-radius:6px;padding:4px 8px;font-size:13px"></div>';
    var q = String(ui.q || '').trim(), all = candidates().filter(function (c) { return (ui.filter === 'all' || c.kind === ui.filter) && (!q || plain(c.it).indexOf(q) >= 0); });
    var lim = PAGE * (1 + ui.more), list = all.slice(0, lim);
    h += '<div class="ax-list">' + (list.length ? list.map(function (c) {
      var n = (c.it.sockets || []).length, f = (c.it.sockets || []).filter(Boolean).length;
      return '<div class="ax-eq' + (c.ref === ui.sel ? ' on' : '') + '" data-zosel="' + esc(c.ref) + '">' + K.invIco(c.it, c.ref.indexOf('eq:') === 0 ? 'eq' : 'inv')
        + '<div style="min-width:0"><div>' + K.fullName(c.it) + '</div><div class="ax-where">' + esc(c.where) + '・' + KINDS[c.kind].n + (n ? '　・符文孔 ' + n + '／' + KINDS[c.kind].max + (f ? '（已鑲 ' + f + '）' : '') : '') + '</div></div></div>';
    }).join('') + (all.length > lim ? '<div class="ax-eq ax-where" data-zomore="1" style="justify-content:center;color:#fde68a">還有 ' + (all.length - lim).toLocaleString() + ' 件，點這裡多顯示 ' + PAGE + ' 件，或用搜尋縮小範圍</div>' : '') : '<div class="ax-eq ax-where">沒有可以開孔的裝備（上鎖的不會列出）。</div>') + '</div>';
    if (x) {
      var ws = W.__afkRuneFx && W.__afkRuneFx.wordsOf ? W.__afkRuneFx.wordsOf(x.it) : [];
      h += '<div class="ax-h">已選擇</div><div class="ax-sel">' + K.invIco(x.it, x.ref.indexOf('eq:') === 0 ? 'eq' : 'inv') + '<div style="min-width:0"><div>' + K.fullName(x.it) + '</div><div class="ax-where">' + esc(x.where) + '・' + KINDS[x.kind].n + '（可鑲：' + KINDS[x.kind].cats.map(function (k) { return RD.CAT_N[k]; }).join('、') + '）</div>'
        + sockChips(x) + (ws.length ? '<div class="ax-note" style="color:#fcd34d">符文之語：' + ws.map(function (w) { return '「' + esc(w.n) + '」' + esc(w.d); }).join('；') + '</div>' : '')
        + (x.kind === 'weapon' && x.ref !== 'eq:wpn' ? '<div class="ax-note">武器要裝在主手，符文才會生效。</div>' : '') + '</div></div>';
    }
    h += '<div class="ax-err">' + esc(ui.err) + '</div><div class="ax-msg">' + ui.msg + '</div>';
    h += '<div class="ax-h">② 開孔與鑲嵌</div>';
    var noSel = '先在上面選一件裝備', it = x && x.it, n = it ? (it.sockets || []).length : 0;
    if (!x || x.kind === 'weapon') {
      var dsW = dreamAnySets(p);
      h += K.rowHtml({ key: 'open1', ico: remIco(), name: '武器第一孔「' + NAMES[0] + '」', color: '#fb7185',
        desc: '消耗夢域淬鍊過的席琳遺骸 8 套（爪、眼、血、肉、心、骨、牙、鱗各 ' + PER + ' 件，不限套裝組，可以混著用），鑿開第一個符文孔。',
        req: K.reqTxt(dsW, PER, '件（每個部位）'), why: !x ? noSel : (it.etch ? '已經開了' : ''),
        btns: [['open1', '開孔', dsW >= PER && !(it && it.etch)]] }, 'data-zo');
      h += K.rowHtml({ key: 'open2', ico: K.itemIco(RD.CUR[1]), name: '武器第二孔「' + NAMES[1] + '」', color: '#c4b5fd',
        desc: '要先開第一孔。' + holeTxt(HOLE.w2) + '，鑿開第二個符文孔。',
        req: holeReq(HOLE.w2), why: !x ? noSel : !it.etch ? '要先開第一孔「' + NAMES[0] + '」' : (it.etchD ? '已經開了' : ''), off: !!(x && !it.etch),
        btns: [['open2', '開孔', holeOk(HOLE.w2) && !(it && it.etchD)]] }, 'data-zo');
      h += K.rowHtml({ key: 'open3', ico: K.itemIco(RD.FATE.id), name: '武器第三孔「' + NAMES[2] + '」', color: '#facc15',
        desc: '要先開第一、二孔。' + holeTxt(HOLE.w3) + '，鑿開最後一個孔。',
        req: holeReq(HOLE.w3), why: !x ? noSel : n < 2 ? '要先開第一、二孔' : n >= 3 ? '已經打開了' : '', off: !!(x && n < 2), btns: [['open', '開孔', holeOk(HOLE.w3)]] }, 'data-zo');
    } else if (x.kind === 'armor') {
      var ds = dreamAnySets(p);
      h += K.rowHtml({ key: 'armor', ico: n === 0 ? remIco() : K.itemIco(COST.reverie), name: n === 0 ? '防具第一孔「' + NAMES[0] + '」' : '防具第二孔「' + NAMES[1] + '」', color: '#c4b5fd',
        desc: '第一孔：夢域遺骸 ' + COST.armor1 + ' 套（八個部位各 ' + COST.armor1 + ' 件，不限套裝組）；第二孔：' + holeTxt(HOLE.a2) + '。防具的孔只用來鑲減傷、藥水、寵物類符文。',
        req: n === 0 ? K.reqTxt(ds, COST.armor1, '套夢域遺骸') : holeReq(HOLE.a2), why: n >= 2 ? '兩個孔都打開了' : '',
        btns: [['open', '開孔', n === 0 ? ds >= COST.armor1 : holeOk(HOLE.a2)]] }, 'data-zo');
    } else if (x.kind === 'acc') {
      h += K.rowHtml({ key: 'acc', ico: K.itemIco(RD.CUR[3]), name: '飾品符文孔「' + NAMES[0] + '」', color: '#fda4af', desc: '戒指、項鍊、耳環各 1 孔，哀石結晶 ' + COST.acc + ' 個。只能鑲補助類符文。',
        req: K.reqTxt(have(RD.CUR[3]), COST.acc, '哀石結晶'), why: n >= 1 ? '已經打開了' : '', btns: [['open', '開孔', have(RD.CUR[3]) >= COST.acc]] }, 'data-zo');
    } else if (x.kind === 'belt') {
      h += K.rowHtml({ key: 'belt', ico: K.itemIco(RD.FATE.id), name: '腰帶第 ' + Math.min(3, n + 1) + ' 孔「' + NAMES[2] + '」', color: '#facc15', desc: '腰帶 3 孔，每孔解命石 1 顆（三孔都是瘴骸·破等級）。只能鑲補助類符文。',
        req: K.reqTxt(have(RD.FATE.id), 1, '解命石'), why: n >= 3 ? '三個孔都打開了' : '', btns: [['open', '開孔', have(RD.FATE.id) >= 1]] }, 'data-zo');
    }
    
    var empties = it ? (it.sockets || []).map(function (r, i) { return r ? -1 : i; }).filter(function (i) { return i >= 0; }) : [];
    if (empties.indexOf(ui.slot) < 0) ui.slot = empties.length ? empties[0] : 0;
    var cats = x ? KINDS[x.kind].cats : [];
    var owned = Object.keys(RD.byId).map(function (k) { return RD.byId[k]; }).filter(function (r) { return (!x || cats.indexOf(r.cat) >= 0) && have(r.id) > 0; });   
    if (!owned.some(function (r) { return r.id === ui.rune; })) ui.rune = owned.length ? owned[0].id : '';
    var rr = RD.byId[ui.rune], cur = rr ? RD.CUR[rr.stage] : RD.CUR[1], cost = rr ? RD.INLAY[rr.stage] : 0;
    var pick = '<select id="afk-zo-slot" aria-label="鑲在第幾孔">' + (empties.length ? empties.map(function (i) { return '<option value="' + i + '"' + (i === ui.slot ? ' selected' : '') + '>第 ' + (i + 1) + ' 孔</option>'; }).join('') : '<option value="">沒有空孔</option>') + '</select>'
      + '<select id="afk-zo-rune" aria-label="選擇符文">' + (owned.length ? owned.map(function (r) { return '<option value="' + r.id + '"' + (r.id === ui.rune ? ' selected' : '') + '>' + esc(nm(r.id)) + '（' + RD.STAGE_N[r.stage] + '・' + RD.CAT_N[r.cat] + '）×' + have(r.id) + '</option>'; }).join('') : '<option value="">沒有可鑲的符文</option>') + '</select>';
    h += K.rowHtml({ key: 'inlay', ico: rr ? K.itemIco(rr.id) : K.icoTag('', '', false), name: '鑲嵌符文', color: '#a78bfa',
      desc: (rr ? '<b>' + esc(nm(rr.id)) + '</b>：' + esc(rr.d) + '<br>' : '') + '費用：階段一 哀石水晶 5、階段二 哀石精華 10、階段三 哀石結晶 20、傳說 哀石結晶 40。同一件裝備不能鑲兩顆同名符文；同名符文全身最多算 2 顆（傳說符文全身只能 1 顆）。',
      req: rr ? K.reqTxt(have(cur), cost, nm(cur)) : '', why: !x ? noSel : !(it.sockets || []).length ? '這件還沒有開孔' : !empties.length ? '沒有空孔（要先拆下符文）' : !owned.length ? '背包裡沒有能鑲在' + KINDS[x.kind].n + '的符文（' + KINDS[x.kind].n + '只能鑲' + KINDS[x.kind].cats.map(function (k) { return RD.CAT_N[k]; }).join('、') + '類）' + otherRunes() : '',
      pick: pick, btns: [['inlay', '鑲嵌', !!rr && have(cur) >= cost]] }, 'data-zo');
    
    var filled = it ? (it.sockets || []).map(function (r, i) { return r ? i : -1; }).filter(function (i) { return i >= 0; }) : [];
    if (filled.indexOf(ui.rm) < 0) ui.rm = filled.length ? filled[0] : 0;
    h += K.rowHtml({ key: 'remove', ico: K.itemIco(RD.REMOVE[0]), name: '拆下符文', color: '#5eead4', desc: '哀石 ' + RD.REMOVE[1] + ' 個，把符文完整拆下來放回背包。',
      req: K.reqTxt(have(RD.REMOVE[0]), RD.REMOVE[1], nm(RD.REMOVE[0])), why: !x ? noSel : !filled.length ? '這件沒有鑲符文' : '',
      pick: '<select id="afk-zo-rm" aria-label="拆下第幾孔">' + (filled.length ? filled.map(function (i) { return '<option value="' + i + '"' + (i === ui.rm ? ' selected' : '') + '>第 ' + (i + 1) + ' 孔：' + esc(nm(it.sockets[i])) + '</option>'; }).join('') : '<option value="">—</option>') + '</select>',
      btns: [['remove', '拆下', have(RD.REMOVE[0]) >= RD.REMOVE[1]]] }, 'data-zo');
    
    h += '<div class="ax-h">③ 兌換</div>';
    Object.keys(RD.EXCHANGE).forEach(function (from) {
      var to = RD.EXCHANGE[from], hv = have(from);
      h += K.rowHtml({ key: 'ex-' + from, ico: K.itemIco(to), name: nm(to), color: '#bae6fd', desc: nm(from) + ' ' + RD.EX_RATE + ' 個換 1 個。' + (DB.items[from] ? '（' + esc(String(DB.items[from].d).replace(/。.*$/, '')) + '）' : ''),
        req: K.reqTxt(hv, RD.EX_RATE, nm(from)), btns: [['ex1:' + from, '換 1 個', hv >= RD.EX_RATE], ['exAll:' + from, '全部換', hv >= RD.EX_RATE]] }, 'data-zo');
    });
    var need = RD.FATE.need, okF = Object.keys(need).every(function (id) { return have(id) >= need[id]; });
    h += K.rowHtml({ key: 'fate', ico: K.itemIco(RD.FATE.id), name: '解命石', color: '#facc15', desc: '瘴氣魔石、骸骨魔石、破空石合成。解命石打開瘴骸·破等級的孔（武器第三孔、腰帶三孔）。',
      req: Object.keys(need).map(function (id) { return K.reqTxt(have(id), need[id], nm(id)); }).join('　'), btns: [['fate', '合成', okF]] }, 'data-zo');
    if (RD.COMBINE) RD.COMBINE.from.forEach(function (st) {
      var CB = RD.COMBINE, tot = RD.list.filter(function (r) { return r.stage === st && !r.unique; }).reduce(function (a, r) { return a + have(r.id); }, 0);
      h += K.rowHtml({ key: 'cb-' + st, ico: K.itemIco(RD.BOX[st + 1] || RD.BOX[st]), name: '合成：' + RD.STAGE_N[st] + ' → ' + RD.STAGE_N[st + 1], color: '#c4b5fd',
        desc: RD.STAGE_N[st] + '的符文任意 ' + CB.n + ' 顆＋' + nm(CB.cost[0]) + ' ' + CB.cost[1] + ' → 隨機一顆' + RD.STAGE_N[st + 1] + '的符文。先用掉數量最多的（重複的），盡量留下只有一顆的。',
        req: K.reqTxt(tot, CB.n, RD.STAGE_N[st] + '符文') + '　' + K.reqTxt(have(CB.cost[0]), CB.cost[1], nm(CB.cost[0])), btns: [['cb:' + st, '合成', tot >= CB.n && have(CB.cost[0]) >= CB.cost[1]]] }, 'data-zo');
    });
    Object.keys(RD.LEGEND || {}).forEach(function (id) {
      var nd = RD.LEGEND[id], ok = Object.keys(nd).every(function (k) { return have(k) >= nd[k]; }), r = RD.byId[id];
      h += K.rowHtml({ key: 'lg-' + id, ico: K.itemIco(id), name: nm(id), color: '#fcd34d', desc: '傳說符文：' + esc(r ? r.d : ''),
        req: Object.keys(nd).map(function (k) { return K.reqTxt(have(k), nd[k], nm(k)); }).join('　'), btns: [['lg:' + id, '兌換', ok]] }, 'data-zo');
    });
    
    h += '<div class="ax-h">④ 符文升星</div>';
    var stars = [], seenB = {};
    (p.inv || []).forEach(function (q) {
      var r = q && !q.lock && RD.byId[q.id]; if (!r) return; var bs = r.base ? RD.byId[r.base] : r;
      if (!RD.starOk(bs) || seenB[bs.id]) return; seenB[bs.id] = 1;
      var cnt = function (n, nrm) { return have(RD.starId(bs.id, n, nrm)); };
      var parts = []; if (cnt(0)) parts.push('無星 ×' + cnt(0)); [1, 2, 3].forEach(function (n) { if (cnt(n, true)) parts.push(RD.STARS[n] + ' ×' + cnt(n, true)); if (cnt(n)) parts.push('次元' + RD.STARS[n] + ' ×' + cnt(n)); });
      stars.push({ loc: 'inv:' + bs.id, key: 'i:' + bs.id, r: bs, bs: bs, inv: true, where: '背包：' + parts.join('、') });
    });
    candidates().forEach(function (c) { (c.it.sockets || []).forEach(function (rid, i) { var r = rid && RD.byId[rid]; if (!r) return; var bs = r.base ? RD.byId[r.base] : r; if (!RD.starOk(bs) || (r.star || 0) >= 3) return; stars.push({ loc: 'sock:' + c.ref + ':' + i, key: 's:' + c.ref + ':' + i, r: r, bs: bs, lo: Number(r.star) || 0, sock: true, where: c.where + '・' + plain(c.it) + ' 第 ' + (i + 1) + ' 孔' }); }); });
    if (!stars.length) h += '<div class="ax-note">背包和裝備上沒有可以升星的符文。</div>';
    ui.stT = ui.stT || {};
    stars.slice(0, 40).forEach(function (x) {
      ui.stK = ui.stK || {};
      var trk = x.sock && (Number(x.r.star) || 0) > 0 ? (x.r.dim ? 'd' : 'n') : (ui.stK[x.key] === 'd' ? 'd' : 'n');
      if (x.inv) { x.lo = 3; for (var n0 = 0; n0 <= 2; n0++) if (have(RD.starId(x.bs.id, n0, trk === 'n')) > 0) { x.lo = n0; break; } if (x.lo === 3 && have(RD.starId(x.bs.id, 3, trk === 'n')) > 0) x.lo = 3; }
      if (x.lo >= 3) return;
      var t = Number(ui.stT[x.key]) || 0; if (!(t > x.lo && t <= 3)) t = x.lo + 1;
      var pl = starPlan(x.loc, t, trk), req;
      if (pl.err) req = '<span class="no" style="font-size:12px">' + esc(pl.err) + '</span>';
      else req = (pl.short ? K.reqTxt(have(x.bs.id), (pl.use[x.bs.id] || 0) + pl.short, nm(x.bs.id)) + '　' : '')
        + Object.keys(pl.use).filter(function (k) { return !(pl.short && k === x.bs.id); }).map(function (k) { return K.reqTxt(have(k), pl.use[k], nm(k)); }).join('　');
      var canTrk = !(x.sock && (Number(x.r.star) || 0) > 0);
      var tk = '<span class="afk-zo-stk" style="display:inline-flex;gap:4px;margin-right:8px">' + [['n', '一般'], ['d', '次元']].map(function (q2) { var on = q2[0] === trk; return canTrk || on ? '<button type="button" data-zok="' + esc(x.key) + '|' + q2[0] + '" aria-pressed="' + (on ? 'true' : 'false') + '" style="padding:6px 10px;border-radius:6px;font-weight:700;font-size:13px;' + (on ? 'background:#7e22ce;color:#fff;border:1px solid #f0abfc' : 'background:#0f172a;color:#f0abfc;border:1px solid #6b21a8') + '"' + (canTrk ? '' : ' disabled') + '>' + q2[1] + '</button>' : ''; }).join('') + '</span>';
      var pick = tk + '<span class="afk-zo-stt" style="display:inline-flex;gap:4px">' + [1, 2, 3].filter(function (n) { return n > x.lo; }).map(function (n) {
        return '<button type="button" data-zot="' + esc(x.key) + '|' + n + '" aria-pressed="' + (n === t ? 'true' : 'false') + '" style="padding:6px 10px;border-radius:6px;font-weight:700;font-size:13px;' + (n === t ? 'background:#a16207;color:#fff;border:1px solid #fde68a' : 'background:#0f172a;color:#fde68a;border:1px solid #475569') + '">' + RD.STARS[n] + '</button>';
      }).join('') + '</span>';
      h += K.rowHtml({ key: 'st-' + x.key, ico: K.itemIco(x.sock ? x.r.id : x.bs.id), name: nm(x.sock ? x.r.id : x.bs.id) + ' → ' + (pl.to ? nm(pl.to) : RD.STARS[t]), color: '#fde68a',
        desc: esc(x.where) + '<br>' + esc(RD.STAR_TXT[x.bs.key][t - 1]), req: req, pick: pick, btns: [['sto:' + x.loc + '|' + t + '|' + trk, '升到 ' + RD.STARS[t], !!pl.ok]] }, 'data-zo');
    });
    if (stars.length > 40) h += '<div class="ax-note">還有 ' + (stars.length - 40) + ' 顆，先升上面的。</div>';
    h += '<div class="ax-note">一般升星：★1 哀石結晶 50、★2 解命石 10、★3 兩顆同名 ★2 合成 → X之符文 ★n。次元升星：★1 次元符文石★1 ×2、★2 次元符文石★2 ×5、★3 次元符文石★3 ×8 → 次元 X之符文 ★n（符文之語跟著星數加成，不用開次元模式）。選好路線與星數，中間每一步的材料和服務費一起扣。魂、傳說符文不能升星。鑲著的符文可以直接升星（已經有星的沿用原本路線；一般 ★3 另一顆 ★2 從背包拿）。</div>';
    
    var FX = W.__afkRuneFx, cr = FX && FX.classRune ? FX.classRune(p) : null, rs = FX && FX.skillsOf ? FX.skillsOf(p) : { main: '', cd: '' };
    var mySk = (p.skills || []).filter(function (id) { return DB.skills[id] && !DB.skills[id].passive; });
    var opt = function (cur) { return '<option value="">（不指定）</option>' + mySk.map(function (id) { return '<option value="' + esc(id) + '"' + (id === cur ? ' selected' : '') + '>' + esc(DB.skills[id].n) + '</option>'; }).join(''); };
    h += '<div class="ax-h">⑤ 職業符文：指定技能</div>'
      + '<div class="ax-note">' + (cr ? '主手鑲著<b>' + esc(nm(cr.id)) + '</b>：' : '主手武器鑲上自己職業的職業符文才有效。') + '傷害格＝職業符文的技能（增益到期自動重放、攻擊每 8 秒自動施放），也是專精、極意、王道的指定技能；冷卻格＝覺醒的指定技能。</div>'
      + '<div class="ax-filter"><label style="font-size:13px">傷害格 <select id="afk-zo-skm" aria-label="傷害格">' + opt(rs.main) + '</select></label>'
      + '<label style="font-size:13px">冷卻格 <select id="afk-zo-skc" aria-label="冷卻格">' + opt(rs.cd) + '</select></label></div>';
    h += '<div class="ax-note">只用背包裡未上鎖的材料。武器的符文只在主手生效；防具、飾品、腰帶裝備在身上就生效。</div>';
    K.repaint(box, h, '.ax-list');
  };
  
  ['open1', 'open2', 'open', 'inlay', 'remove', 'legend', 'combine', 'star', 'fate'].forEach(function (k) {
    var o = ACT[k]; if (typeof o !== 'function') return;
    ACT[k] = function () {
      var DC = W.__afkDiaCost, d = DC ? DC.COST.rune : 0, m = DC && d ? DC.check(d) : null;
      if (m) return '佐爾頓每次收' + DC.txt(d) + '：' + m + '。';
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
      ui.err = err || ''; ui.msg = err ? '' : '完成了。';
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
  K.addNpc('town_gludio', { id: NPC_ID, n: NPC_N, title: '符文師', type: 'runesmith',
    d: '流浪到燃柳村的符文師佐爾頓，能替武器、防具、飾品、腰帶鑿出「星蝕·解」符文孔，鑲嵌、拆下符文石，也能替符文升星。' });
  try { if (typeof TOWN_NPC_POS_OVERRIDE !== 'undefined') (TOWN_NPC_POS_OVERRIDE.town_gludio = TOWN_NPC_POS_OVERRIDE.town_gludio || {})[NPC_ID] = [46, 46]; } catch (e) {}   
  K.hookNpc(NPC_ID, NPC_N, '符文師', embed);
  W.__afkRunes = { NPC_ID: NPC_ID, act: ACT, ui: ui, embed: embed, render: render, candidates: candidates, kindOf: kindOf, KINDS: KINDS, COST: COST };
  console.log('[AFK-runes] 已啟用：燃柳村符文師佐爾頓（星蝕·解、符文石）');
})();

}catch(e){try{console.error("[pack] afk-runes.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'redguard', name: '避免紅人持續追殺（女神嘆息信徒 京）', group: '遊戲玩法',
    desc: '席琳神殿的「女神嘆息信徒 京」：花 10 龍之鑽石或 100 萬金幣，正義值歸 0、追殺你的紅人全部散去，而且追殺永久解除' });
  if (T && !T.enabled('redguard')) return;
  var K = W.__afkNpcKit; if (!K || typeof DB === 'undefined' || !DB.towns) return;
  var NPC_ID = 'npc_kyo_sigh', NPC_N = '女神嘆息信徒 京', TITLE = '淨化', TOWN = 'town_sherine';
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
    var p = P(); if (!p) return '請先進入遊戲。';
    if (pay === 'dia') {
      if (typeof W.pandoraAdjustSharedDiamonds !== 'function') return '龍之鑽石帳戶暫時無法使用。';
      if (dia() < COST.dia) return '龍之鑽石不夠（需要 ' + COST.dia + '，目前 ' + dia() + '）。';
      var r = {}; try { r = W.pandoraAdjustSharedDiamonds(-COST.dia) || {}; } catch (e) {}
      if (!r.ok) return '龍之鑽石扣款失敗。';
    } else {
      if ((Number(p.gold) || 0) < COST.gold) return '金幣不夠（需要 ' + COST.gold.toLocaleString() + '）。';
      p.gold -= COST.gold;
    }
    var before = Number(p.alignmentValue) || 0;
    p.alignmentValue = 0;
    var gone = chasers(p).map(function (t) { return t.n; });
    sweep(p);
    
    try { (mapState.mobs || []).forEach(function (m, i) { if (m && m.trollPlayer && gone.indexOf(m.n) >= 0) mapState.mobs[i] = null; }); } catch (e) {}
    
    (p.pvpKillWhispers || []).forEach(function (w) { if (w) { w.awaitingRevenge = false; w.revengeCount = 99; w.expiresAt = Date.now(); w.nextCheckAt = 0; } });
    p.afkRedGuardUntil = FOREVER;
    say('<span class="font-bold" style="color:#f9a8d4">🕊 ' + NPC_N + '為你向女神祈禱：正義值 ' + before.toLocaleString() + ' → 0' + (gone.length ? '，追殺你的 ' + gone.length + ' 名紅人散去了' : '') + '；追殺永久解除，之後不會再被紅人追殺。</span>');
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
    var p = P(), c = CWa(); if (!p || !c) return '請先進入遊戲。';
    var d = c.data(), ids = hostileIds(), n = ids.length;
    if (!n) return '目前沒有血盟對你宣戰。';
    if (c.held().length >= 7 && !d.allWarDone) return '天下統一後的肅清反賊之戰（連續擊殺一萬名）無法用祈禱停止，要靠你親手平定。';   
    if (pay === 'dia') {
      var need = n * WAR_COST.dia;
      if (typeof W.pandoraAdjustSharedDiamonds !== 'function') return '龍之鑽石帳戶暫時無法使用。';
      if (dia() < need) return '龍之鑽石不夠（需要 ' + need.toLocaleString() + '，目前 ' + dia().toLocaleString() + '）。';
      var r = {}; try { r = W.pandoraAdjustSharedDiamonds(-need) || {}; } catch (e) {}
      if (!r.ok) return '龍之鑽石扣款失敗。';
    } else {
      var g = n * WAR_COST.gold;
      if ((Number(p.gold) || 0) < g) return '金幣不夠（需要 ' + g.toLocaleString() + '）。';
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
    say('<span class="font-bold" style="color:#f9a8d4">🕊 ' + NPC_N + '為你向女神祈禱：' + n + ' 個血盟撤回了對你的宣戰。</span>');
    try { renderMobs(); } catch (e) {} try { updateUI(); } catch (e) {} try { saveGame(); } catch (e) {}
    return null;
  };

  var ui = { err: '' };
  var render = function (host) {
    var p = P(); if (!p) { host.innerHTML = '<div class="ax-note">請先進入遊戲。</div>'; return; }
    var cs = chasers(p), left = protectedUntil(p) - Date.now(), al = Number(p.alignmentValue) || 0;
    var h = '<div class="ax-h">女神嘆息信徒 京</div>'
      + '<div class="ax-note">「女神為每一個被追趕的人嘆息……讓我替你把那些仇恨洗去吧。」</div>'
      + '<div class="ax-note">目前正義值：<b style="color:' + (typeof pvpAlignmentColor === 'function' ? pvpAlignmentColor(al) : '#fff') + '">' + al.toLocaleString() + '</b>　追殺你的紅人：<b>' + cs.length + '</b> 名'
      + (cs.length ? '（' + cs.slice(0, 6).map(function (t) { return esc(t.n); }).join('、') + (cs.length > 6 ? '…' : '') + '）' : '')
      + (protectedUntil(p) >= FOREVER ? '<br><b style="color:#86efac">追殺已永久解除</b>（已經淨化過；再淨化一次只會把正義值歸 0）' : left > 0 ? '<br>保護中：還有 ' + Math.floor(left / H) + ' 小時 ' + Math.floor((left % H) / 60000) + ' 分不會被追殺' : '') + '</div>';
    if (ui.err) h += '<div class="ax-note" style="color:#fca5a5">' + esc(ui.err) + '</div>';
    var desc = '正義值歸 0；追殺你的紅人全部散去、等著尋仇的密語作廢；追殺永久解除，之後不會再被紅人追殺（記仇、嗆聲、密語尋仇、世界頻道記仇都不會加進追殺名單）。自己打開的 PVP 模式、血盟宣戰、攻城不受影響。';
    h += K.rowHtml({ key: 'dia', ico: '', name: '用龍之鑽石淨化', color: '#f9a8d4', desc: desc, req: K.reqTxt(dia(), COST.dia, '龍之鑽石'), btns: [['dia', '淨化', dia() >= COST.dia]] }, 'data-rg');
    h += K.rowHtml({ key: 'gold', ico: '', name: '用金幣淨化', color: '#fde68a', desc: '同上。', req: K.reqTxt(Number(p.gold) || 0, COST.gold, '金幣'), btns: [['gold', '淨化', (Number(p.gold) || 0) >= COST.gold]] }, 'data-rg');
    if (CWa()) {
      var wn = warN(), nd = wn * WAR_COST.dia, ng = wn * WAR_COST.gold;
      var wdesc = '目前對你宣戰的血盟：<b>' + wn + '</b> 個' + (truceOn() ? '（城堡帶來的宣戰<b style="color:#86efac">停戰中</b>，城堡數不變就不會再來）' : '') + '。' +
        '<br>消除後這些血盟全部撤回宣戰、仇恨歸零：城堡帶來的宣戰一直到你持有的城堡數再變動為止；因為你殺了他們的人而宣戰的，之後再殺他們的人仇恨又會累積。每個血盟 ' + WAR_COST.dia + ' 龍之鑽石或 ' + WAR_COST.gold.toLocaleString() + ' 金幣。強制宣戰不在這裡。';
      h += K.rowHtml({ key: 'wdia', ico: '', name: '消除宣戰（龍之鑽石）', color: '#fca5a5', desc: wdesc, req: wn ? K.reqTxt(dia(), nd, '龍之鑽石') : '沒有宣戰中的血盟', btns: [['wdia', '消除', wn > 0 && dia() >= nd]] }, 'data-rg');
      h += K.rowHtml({ key: 'wgold', ico: '', name: '消除宣戰（金幣）', color: '#fde68a', desc: '同上。', req: wn ? K.reqTxt(Number(p.gold) || 0, ng, '金幣') : '沒有宣戰中的血盟', btns: [['wgold', '消除', wn > 0 && (Number(p.gold) || 0) >= ng]] }, 'data-rg');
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
        var wn = warN(), cost = pay === 'wdia' ? (wn * WAR_COST.dia).toLocaleString() + ' 顆龍之鑽石' : (wn * WAR_COST.gold).toLocaleString() + ' 金幣';
        if (typeof confirm === 'function' && !confirm('確定要花 ' + cost + '，讓 ' + wn + ' 個血盟撤回宣戰嗎？\n城堡數一變動（打回、攻下新城或又失城）就會失效。')) return;
        ui.err = endWar(pay === 'wdia' ? 'dia' : 'gold') || ''; render(host); return;
      }
      var msg = '確定要花 ' + (pay === 'dia' ? COST.dia + ' 顆龍之鑽石' : COST.gold.toLocaleString() + ' 金幣') + '，讓正義值歸 0、解除紅人追殺嗎？' + (p && Number(p.alignmentValue) > 0 ? '\n（你現在是正義，正義值也會歸 0。）' : '');
      if (typeof confirm === 'function' && !confirm(msg)) return;
      ui.err = purify(pay) || ''; render(host);
    });
    render(host);
  };
  K.addNpc(TOWN, { id: NPC_ID, n: NPC_N, title: TITLE, type: 'quest',
    d: '在席琳神殿為女神的嘆息祈禱的信徒京。花 10 顆龍之鑽石或 100 萬金幣，替你把正義值洗回 0、讓追殺你的紅人散去，而且追殺永久解除；也能替你向對你宣戰的血盟求和。' });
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
  if (T && T.register) T.register({ id: 'kurthunt', name: '世界事件：克特的追殺令', group: '遊戲內容',
    desc: '隊伍裡有王族、Lv30 以上時，野外／地監／傲慢之塔每次出怪 5% 被黑騎士隊長克特追殺 10 分鐘（冷卻 15 分鐘）；強度跟著地圖等級，副本裡不出現' });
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
  ITEMS[ORDER] = { n: '黑騎士團的追殺令', type: 'etc', c: 'text-red-300', img: 'assets/icons/items/法令軍團印記.png', noUse: true, p: 0,
    d: '黑騎士隊長克特隨身帶著的追殺令，上面寫滿亞丁王族的名字。交給說話之島的甘特：10 張換「紅獅王的守護」、50 張換「克特的牛角頭盔」。' };
  ITEMS[SCROLL] = { n: '紅獅王的守護', type: 'misc', eff: 'afk_kurt_guard', c: 'text-amber-300', img: 'assets/icons/items/古代的卷軸.png', p: 0,    
    d: '杜克‧德比的紅獅紋章封在卷軸裡。使用後 30 分鐘內，全隊受到黑騎士隊長克特的傷害 −30%。' };
  ITEMS[HELM] = { n: '克特的牛角頭盔', type: 'arm', slot: 'helm', c: 'text-red-300', img: 'assets/icons/armors/克特頭盔.png', p: 0, req: 'royal',
    ac: 5, mhp: 100, mr: 10, extraDmg: 1, safe: 4,
    d: '克特那頂白色牛角頭盔的仿品，被追殺過的王族才有資格戴上。王族專用：AC 5、最大 HP +100、魔防 +10、額外傷害 +1。' };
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
    m._afkKurt = 'hunt'; m._kurtL = L; m.beh = '主動';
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
      var tx = '⚔ 克特追殺中 ' + (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss; if (el.textContent !== tx) el.textContent = tx;
    } catch (e) {}
  };
  var stats = function () { var p = P(); if (!p) return {}; var s = p.afkKurtStats || (p.afkKurtStats = { met: 0, kills: 0, fails: 0, escapes: 0 }); return s; };
  var end = function (why) {
    if (!hunt) return;
    var f = kurtOnField();
    if (f && why !== 'kill') { mapState.mobs[f[1]] = null; try { if (!S().ff) renderMobs(); } catch (e) {} }
    var st = stats();
    if (why === 'kill') { st.kills = (st.kills || 0) + 1; sys('<span class="font-bold" style="color:#fde68a">⚔ 黑騎士隊長克特倒下了——這一次，王族的血沒有斷。</span>'); }
    else if (why === 'royal') { st.fails = (st.fails || 0) + 1; sys('<span class="font-bold" style="color:#f87171">⚔ 克特收劍：「王族的血，到此為止。」他消失在黑騎士團的陣列之後。</span>'); }
    else { st.escapes = (st.escapes || 0) + 1; sys('<span class="font-bold" style="color:#fca5a5">⚔ 十分鐘過去，克特冷笑一聲離開了：「下一次，你不會這麼幸運。」</span>'); }
    hunt = null; badge();
    try { var pp = P(); if (pp) { if (!pp.afkWe || typeof pp.afkWe !== 'object') pp.afkWe = { cd: {}, gap: 0, stats: {} }; pp.afkWe.gap = Date.now() + ((W.__afkWorldEvents && W.__afkWorldEvents.GAP_MS) || 15 * 60 * 1000); } } catch (e) {}   
  };
  var start = function (idx) {
    var p = P(), cur = mapState.current, L = levelFor(cur);
    var m = place(idx, buildKurt(L));
    hunt = { left: DUR, map: cur, wait: 0, hpFrac: 1, L: L, summoned: 0, markAt: tk() + MARK_EVERY, mark: null };
    p.afkKurtCd = Date.now() + CD_MS;
    stats().met = (stats().met || 0) + 1;
    sys('<span class="font-bold" style="color:#ef4444;text-shadow:0 0 8px #7f1d1d">⚔ 黑騎士隊長克特嗅到了王族的血——追殺令已發出！</span><span class="text-slate-300">（Lv' + L + '，10 分鐘內換地圖也會追來；打倒他、撐過 10 分鐘，或王族倒下才會結束）</span>');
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
  var nameOf = function (t) { var p = P(); return t === p ? '你' : (t._allyName || t.name || '王族傭兵'); };
  var summon = function (kurt, n) {
    var base = DB.mobs.b_knight; if (!base) return;
    var L = Math.max(10, (kurt._kurtL || kurt.lv || 30) - 10), got = 0;
    for (var i = 0; i < n; i++) {
      var ms = mapState.mobs, j = -1;
      for (var q = 0; q < ms.length; q++) if (!ms[q] || ms[q]._dead) { j = q; break; }
      if (j < 0) break;
      var b = scaleMob(base, L, base.lv || 16, 1); b.mobId = 'b_knight'; b.beh = '主動'; b._afkKurtMinion = true; b.exp = Math.round((base.exp || 0) * L / (base.lv || 16));
      place(j, b); got++;
    }
    if (got) clog('<span class="font-bold" style="color:#f87171">【黑騎士召集】</span>克特舉起長劍——' + got + ' 名黑騎士從陰影裡走了出來。');
  };
  var skills = function (kurt) {
    var t = tk(), hunting = kurt._afkKurt === 'hunt', ref = hunting ? hunt : kurt._kurtState || (kurt._kurtState = { summoned: 0 });
    if (W.__afkHalted && W.__afkHalted(kurt)) { if (hunting && hunt.markAt) hunt.markAt++; if (hunting && hunt.mark) hunt.mark.end++; return; }
    var frac = kurt.curHp / Math.max(1, kurt.hp);
    
    if (!kurt._armorBroken && frac <= 0.3) { kurt._armorBroken = true; clog('<span class="font-bold" style="color:#fbbf24">【賽尼斯的黑魔法鎧】</span>克特的白色鎧甲裂開了——黑魔法的光從裂縫裡洩了出來（魔法打得進去了，物理傷害 +20%）。', 'player'); }
    
    while (ref.summoned < SUMMON_AT.length && frac <= SUMMON_AT[ref.summoned]) { ref.summoned++; summon(kurt, 2); }
    if (!hunting) return;
    
    if (hunt.mark && t >= hunt.mark.end) {
      var mk = hunt.mark; hunt.mark = null;
      if (mk.hp0 - kurt.curHp >= kurt.hp * 0.05) clog('<span class="font-bold" style="color:#86efac">【斬首宣告】</span>猛攻逼得克特收回了劍——斬首宣告被打斷！', 'player');
      else if (mk.tgt && (mk.tgt === P() ? !P().dead : !mk.tgt._downed)) {
        var dmg = Math.floor((mk.tgt.mhp || mk.tgt.hp || 1) * 0.25);
        clog('<span class="font-bold" style="color:#ef4444">【斬首宣告】</span>克特的劍落下——' + esc(nameOf(mk.tgt)) + ' 受到重創！');
        hurt(mk.tgt, dmg);
      }
    } else if (!hunt.mark && t >= hunt.markAt) {
      hunt.markAt = t + MARK_EVERY;
      var rs = royals(true);
      if (rs.length) { var tg = rs[0]; hunt.mark = { tgt: tg, end: t + MARK_DELAY, hp0: kurt.curHp }; clog('<span class="font-bold" style="color:#ef4444">【斬首宣告】</span>克特的劍指向 ' + esc(nameOf(tg)) + '：「亞丁王族的血——」（5 秒內打掉克特 5% HP 可以打斷）'); }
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
      sys('<span style="color:#fca5a5">⚔ 遠處傳來馬蹄聲——克特正在追過來。</span>');
    } else if (hunt.wait && tk() >= hunt.wait) {
      var i = freeSlot();
      if (i >= 0) {
        hunt.wait = 0;
        var m = place(i, buildKurt(levelFor(cur)));
        m.curHp = Math.max(1, Math.round(m.hp * hunt.hpFrac)); hunt.L = m._kurtL;
        clog('<span class="font-bold" style="color:#ef4444">⚔ 克特追上來了！</span>');
        try { if (!S().ff) renderMobs(); } catch (e) {}
      }
    }
    if (tk() % 10 === 0) badge();
  };
  var stepNormal = function () {
    (mapState.mobs || []).forEach(function (m) { if (m && !m._dead && m.curHp > 0 && m.n === '克特' && !m._afkKurt) m._afkKurt = 'field'; if (m && m._afkKurt === 'field' && !m._dead && m.curHp > 0) skills(m); });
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
          sys('<span class="text-amber-300">克特留下了：' + got.join('、') + '</span>');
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
        sys('<span class="text-amber-300 font-bold">紅獅紋章亮了起來——30 分鐘內，全隊受到克特的傷害 −30%。</span>');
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
    var x = Object.prototype.hasOwnProperty.call(EXCH, k) ? EXCH[k] : null; if (!x) return '不能兌換。';   
    if (cnt(ORDER) < x[0]) return '需要黑騎士團的追殺令 ' + x[0] + ' 張（目前 ' + cnt(ORDER) + ' 張）。';
    take(ORDER, x[0]); gainItem(x[1], 1, true, true);
    sys('<span class="text-amber-300">甘特收下了 ' + x[0] + ' 張追殺令，交給你「' + DB.items[x[1]].n + '」。</span>');
    try { renderTabs(); saveGame(); } catch (e) {}
    return null;
  };
  var gunterHtml = function () {
    var n = cnt(ORDER), st = stats(), p = P();
    var cd = p ? Math.max(0, (Number(p.afkKurtCd) || 0) - Date.now()) : 0;
    return '<div id="afk-kurt-gunter" class="mt-3 p-2 rounded border border-red-900 bg-slate-900/60 text-sm">'
      + '<div class="font-bold text-red-300">⚔ 克特的追殺令</div>'
      + '<div class="text-slate-300 text-xs mt-1">「克特那傢伙還在追殺王族的血脈……把他身上的追殺令帶回來，我替你換點東西。」</div>'
      + '<div class="text-xs text-slate-400 mt-1">持有追殺令 ' + n + ' 張｜遇到 ' + (st.met || 0) + ' 次、打倒 ' + (st.kills || 0) + ' 次、王族倒下 ' + (st.fails || 0) + ' 次'
      + (hunt ? '｜<span class="text-red-300">追殺中</span>' : cd ? '｜冷卻還有 ' + Math.ceil(cd / 60000) + ' 分鐘' : '') + '</div>'
      + '<div class="flex gap-2 mt-2"><button type="button" class="btn flex-1 text-xs" data-kurt="scroll"' + (n >= 10 ? '' : ' disabled') + '>10 張 → 紅獅王的守護</button>'
      + '<button type="button" class="btn flex-1 text-xs" data-kurt="helm"' + (n >= 50 ? '' : ' disabled') + '>50 張 → 克特的牛角頭盔</button></div></div>';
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
  if (typeof DB === 'undefined' || !DB.items || !DB.mobs || typeof TRIAL_Q === 'undefined') { console.warn('[AFK-lore-kit] 缺少任務系統，略過'); return; }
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
        addItem(q.id, { n: q.n, type: 'etc', c: 'text-amber-300', img: q.img || 'assets/icons/items/古代的卷軸.png', noUse: true, noSell: true, questItem: true,
          d: q.d + '（劇情「' + line.name + '」第 ' + (i + 1) + ' 章任務道具）' });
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
      '.alq-more>summary::before{content:"▸ ";color:#8d6846}.alq-more[open]>summary::before{content:"▾ "}',
      '.alq-more>summary:hover{color:#e7d2a7}',
      '.alq-outro{font-size:14px;line-height:1.7;color:#f0c4f5;padding:10px 12px;margin-bottom:10px;border:1px solid #6b3f6e;border-radius:6px;background:rgba(60,24,64,.25)}',
      '@media (max-width:640px){.alq{padding:10px 8px 2px}.alq-ch{padding:10px 10px}.alq-ic{width:36px;height:36px;flex-basis:36px}.alq-ic img{width:30px;height:30px}.alq-lab{line-height:36px}.alq-items{gap:6px 12px}.alq-badge{margin-left:0}}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  };
  var iconOf = function (id) { var d = DB.items[id]; if (!d) return ''; try { return typeof getIconUrl === 'function' ? getIconUrl(d) : (d.img || ''); } catch (e) { return d.img || ''; } };
  var colorOf = function (id) { try { return typeof getItemColor === 'function' ? getItemColor({ id: id }) : 'text-amber-200'; } catch (e) { return 'text-amber-200'; } };
  var chip = function (id, name, cls, cnt, sub, tag) {   
    var img = id === 'gold' ? 'assets/icons/items/金幣.png' : iconOf(id);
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
      Array.prototype.forEach.call(root.children, function (c) { if (/批次兌換|多出來的材料可以再換/.test(c.textContent)) out.blocks += c.outerHTML.replace(/試煉/g, '任務'); });
    } catch (e) {}
    return out;
  };
  var STN = { done: '已完成', ready: '可交付', active: '進行中', 'new': '未接取', lock: '未解鎖', lv: '等級不足' };
  var html = function (line, p) {
    ensureCss();
    var rr = 'afkLoreRender_' + line.id, n = line.chapters.length;
    var done = line.chapters.filter(function (ch, i) { return trialQStateFor(p, keyOf(line, i, QC(p))) === 2; }).length;
    var h = '<div id="afk-lore-' + line.id + '" class="alq"><div class="alq-head"><span class="alq-title">📜 劇情「' + esc(line.name) + '」</span><span class="alq-sum">已完成 ' + done + '／' + n + ' 章</span></div>'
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
        return chip(r[0], d.n || r[0], 'text-amber-200', '<span class="' + (hv >= r[1] ? 'ok' : 'no') + '">' + Math.min(hv, r[1]) + '</span>/' + r[1], lk > 0 ? '另 ' + lk + ' 個已上鎖不計' : '');
      }).join('');
      var rwH = (c.rewards || []).map(function (id) { var d = DB.items[id] || {}; return chip(id, d.n || id, colorOf(id), '', '', ext.anc[d.n] || ''); }).join('');
      var firstH = (ch.first || []).map(function (x) { return chip(x[0], x[0] === 'gold' ? '金幣' : (DB.items[x[0]] || {}).n, x[0] === 'gold' ? 'text-yellow-300' : colorOf(x[0]), '×' + Number(x[1]).toLocaleString()); }).join('');
      var body = '<div class="alq-story">' + ch.story + '</div>'
        + '<div class="alq-meta">地點：<b>' + esc(ch.map) + '</b>' + (mobs.length ? '（' + mobs.map(esc).join('、') + '）' : '') + '</div>'
        + row('需求：', reqH) + row('獎勵：', rwH) + row('首次另送：', firstH);
      h += '<div class="alq-ch s-' + s + '"><div class="alq-chh"><span class="alq-no">' + esc(line.name) + ' ' + (i + 1) + '／' + n + '</span><span class="alq-cht">' + esc(ch.title) + '</span><span class="alq-lv">Lv' + ch.lv + '</span><span class="alq-badge s-' + s + '">' + STN[s] + '</span></div>';
      if (s === 'done') h += '<details class="alq-more"><summary>回顧這一章</summary>' + body + '</details>' + (ext.blocks ? '<div class="alq-ext">' + ext.blocks + '</div>' : '');
      else {
        h += body + '<div class="alq-act">';
        if (s === 'lock') h += '<span class="alq-note">完成「' + esc(line.chapters[i - 1].title) + '」後才能接取。</span>';
        else if (s === 'lv') h += '<span class="alq-warn">需要等級 ' + ch.lv + ' 以上才能接取此任務。</span>';
        else if (s === 'new') h += '<button class="btn bg-amber-800 hover:bg-amber-700 py-2 px-4 font-bold" onclick="trialQAccept(\'' + k + '\',\'' + rr + '\')">接取任務</button><span class="alq-note">接取後擊殺指定怪物 100% 掉落・無法存入倉庫・達需求數量即停止掉落</span>';
        else if (s === 'ready') h += '<button class="btn bg-emerald-800 hover:bg-emerald-700 py-2 px-4 font-bold" onclick="trialQComplete(\'' + k + '\',\'' + rr + '\')">交付任務（獲得全部獎勵）</button>';
        else h += '<span class="alq-warn">尚未備齊。</span><span class="alq-note">擊殺指定怪物必定掉落，集滿為止' + (reqs.some(function (r) { return have(r[0]) < r[1] && typeof lockedCountId === 'function' && lockedCountId(r[0]) > 0; }) ? '（有道具已上鎖・解鎖後才會列入計數）' : '') + '</span>';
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
  
  
  (W.__afkQGates = W.__afkQGates || []).push(function (key, p) { var x = KEYS[key]; return x && p && !prevDone(x.line, x.i, p) ? x.line.hostN + '：先把「' + x.line.chapters[x.i - 1].title + '」的事辦完。' : ''; });
  var allyWhy = function (list, slotN, key) {
    var ctx = null; try { ctx = typeof _allyManagerSource === 'function' ? _allyManagerSource(slotN, false) : null; } catch (e) {}
    if (!ctx || !ctx.source) return '';
    var name = (ctx.ally && (ctx.ally._allyName || ctx.ally.name)) || '隊員';
    for (var i = 0; i < (list || []).length; i++) { var r = ''; try { r = list[i](key, ctx.source) || ''; } catch (e) {} if (r) return name + '：' + r; }
    return '';
  };
  var wrapAlly = function (fn, listName) {
    var o = W[fn]; if (typeof o !== 'function' || o.__afkGate) return;
    var f = function (slotN, key) { var why = allyWhy(W[listName], slotN, key); if (why) { sys('<span class="text-amber-300">' + esc(why) + '</span>'); try { W.alert('還不能替隊員' + (listName === '__afkQGates' ? '接取' : '交付') + '：' + why); } catch (e) {} return; } return o.apply(this, arguments); };
    f.__afkGate = true; W[fn] = f; try { (0, eval)(fn + ' = window.' + fn); } catch (e) {}
  };
  var hookAlly = function () { wrapAlly('allyAcceptTrialQuest', '__afkQGates'); wrapAlly('allyCompleteTrialQuest', '__afkQDoneGates'); };
  hookAlly(); W.addEventListener('load', hookAlly);
  if (typeof W.trialQAccept === 'function') {
    var oAcc = W.trialQAccept;
    W.trialQAccept = function (key) {
      var x = KEYS[key], p = P();
      if (x && p && !prevDone(x.line, x.i, p)) { sys('<span class="text-amber-300">' + esc(x.line.hostN) + '：先把「' + esc(x.line.chapters[x.i - 1].title) + '」的事辦完。</span>'); return; }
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
          (ch.first || []).forEach(function (f) { if (f[0] === 'gold') { player.gold = (Number(player.gold) || 0) + f[1]; got.push('金幣 ×' + Number(f[1]).toLocaleString()); } else if (DB.items[f[0]]) { gainItem(f[0], f[1], true, true); got.push(DB.items[f[0]].n + ' ×' + f[1]); } });
          if (got.length) sys('<span class="text-amber-200">' + esc(x.line.hostN) + '另外交給你：' + got.join('、') + '</span>');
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
  if (T && T.register) T.register({ id: 'loremain', name: '主線劇情「紅獅之誓」與通緝犯庫傑', group: '遊戲內容',
    desc: '說話之島甘特發派的王族主線 Lv10～55（7 章，獎勵紅獅套裝）；說話之島周邊／北島每 30 分鐘出現通緝犯庫傑' });
  if (T && !T.enabled('loremain')) return;
  if (!L) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };   
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var IC = function (p) { return 'assets/icons/' + p + '.png'; };

  
  var SET_TXT = '【紅獅套裝】2 件：最大 HP +60；3 件：再 額外命中 +2、魔防 +5；4 件：再 額外傷害 +2、最大 HP +80。';
  var gear = {
    afk_lion_cloak: { n: '紅獅見習披風', type: 'arm', slot: 'cloak', ac: 4, mr: 8, hpR: 3, safe: 6, req: 'all', img: IC('armors/保護者斗篷'), d: '杜克‧德比年輕時穿過的見習騎士披風，繡著紅髮獅子。AC 4、魔防 +8、HP 自然恢復 +3。' },
    afk_lion_badge: { n: '血盟徽記', type: 'acc', slot: 'amulet', ac: 2, mr: 6, mhp: 80, extraHit: 1, safe: 5, req: 'all', img: IC('accessories/守護項鍊'), d: '五名誓約騎士立下血的誓約時佩戴的徽記。AC 2、魔防 +6、最大 HP +80、額外命中 +1。' },
    afk_lion_gloves: { n: '月光騎士手套', type: 'arm', slot: 'gloves', ac: 4, extraHit: 3, er: 2, safe: 6, req: 'all', img: IC('armors/影子手套'), d: '絲莉安留給特羅斯的手套，滿月時會微微發光。AC 4、額外命中 +3、迴避 +2。' },
    afk_lion_ring: { n: '紅獅王的指環', type: 'acc', slot: 'ring', ac: 2, mr: 5, mhp: 100, extraDmg: 2, extraHit: 2, safe: 5, req: 'all', img: IC('accessories/哈維戒指'), d: '杜克‧德比的王者指環，特羅斯把它交給了一路保護他的人。AC 2、魔防 +5、最大 HP +100、額外傷害 +2、額外命中 +2。' },
    afk_lion_crown: { n: '紅獅王冠', type: 'arm', slot: 'helm', ac: 5, mr: 10, mhp: 120, extraHit: 2, safe: 4, req: 'royal', img: IC('armors/騎士面甲'), d: '亞丁王族的王冠——只有真正的王族戴得上。王族專用：AC 5、魔防 +10、最大 HP +120、額外命中 +2。' }
  };
  Object.keys(gear).forEach(function (id) { var g = gear[id]; g.c = 'text-red-300'; g.p = 50000; if (id !== 'afk_lion_crown') g.d += SET_TXT; L.addItem(id, g); });
  L.defineSet({ name: '紅獅套裝', ids: ['afk_lion_cloak', 'afk_lion_badge', 'afk_lion_gloves', 'afk_lion_ring'], tiers: [[2, { mhp: 60 }], [3, { extraHit: 2, mr: 5 }], [4, { extraDmg: 2, mhp: 80 }]] });
  var GUARD = DB.items.afk_kurt_guard ? 'afk_kurt_guard' : null;
  
  var LW = {
    afk_lion_sword: { src: 'wpn_longsword', n: '紅獅王的遺劍', req: 'royal,knight,dragon', img: IC('weapons/復仇之劍'), st: { dmgS: 12, dmgL: 14, hit: 3, dmgBonus: 2 }, txt: '單手劍，小／大傷 12／14、命中 +3、額外傷害 +2' },
    afk_lion_axe: { src: 'wpn_warrior_trial_axe', n: '紅獅王的遺斧', req: 'warrior', img: IC('weapons/大匠的斧頭'), st: { dmgS: 16, dmgL: 16, hit: 2, dmgBonus: 2 }, txt: '單手斧（可雙持），小／大傷 16／16、命中 +2、額外傷害 +2' },
    afk_lion_bow: { src: 'wpn_elfbow', n: '紅獅王的遺弓', req: 'elf', img: IC('weapons/弓'), st: { dmgS: 3, dmgL: 3, hit: 3, dmgBonus: 2 }, txt: '弓，小／大傷 3／3、命中 +3、額外傷害 +2' },
    afk_lion_wand: { src: 'wpn_crystalwand', n: '紅獅王的遺杖', req: 'mage,illusion', img: IC('weapons/橡木魔法杖'), st: { dmgS: 2, dmgL: 2, hit: 0, mdmg: 2, magicHit: 2, mpR: 4 }, txt: '魔杖，魔法傷害 +2、魔法命中 +2、MP 自然恢復 +4' },
    afk_lion_dual: { src: 'wpn_dual_silver', n: '紅獅王的遺刃', req: 'dark', img: IC('weapons/尖刺雙刀'), st: { dmgS: 13, dmgL: 11, hit: 3, dmgBonus: 2 }, txt: '雙刀，小／大傷 13／11、命中 +3、額外傷害 +2' }
  };
  var LW_CLS = { royal: 'afk_lion_sword', knight: 'afk_lion_sword', dragon: 'afk_lion_sword', warrior: 'afk_lion_axe', elf: 'afk_lion_bow', mage: 'afk_lion_wand', illusion: 'afk_lion_wand', dark: 'afk_lion_dual' };
  Object.keys(LW).forEach(function (id) {
    var w = LW[id], src = DB.items[w.src]; if (DB.items[id] || !src) return;
    var d = JSON.parse(JSON.stringify(src));
    ['legend', 'relic', 'procSkill', 'procRate', 'procRateBase', 'procRatePerEn', 'spellProc', 'p', 'd', 'mpR', 'mpROverSafe', 'mdmg', 'int', 'str', 'dex', 'con', 'wis', 'cha', 'gachaWeight', 'dmgBonus'].forEach(function (k) { delete d[k]; });
    L.addItem(id, Object.assign(d, { n: w.n, req: w.req, safe: 6, p: 50000, gachaWeight: 0, img: w.img, c: 'text-red-300',
      d: '杜克‧德比與紅獅騎士團留下的武器，特羅斯在王子歸來那天交給你。' + w.txt + '。' }, w.st));
    try { if (typeof WEAPON_TAGS !== 'undefined' && WEAPON_TAGS[w.src] && !WEAPON_TAGS[id]) WEAPON_TAGS[id] = WEAPON_TAGS[w.src].slice ? WEAPON_TAGS[w.src].slice() : WEAPON_TAGS[w.src]; } catch (e) {}
  });
  var lwRewards = { all: ['afk_lion_ring'] };
  L.CLASSES.forEach(function (c) { lwRewards[c] = (c === 'royal' ? ['afk_lion_crown'] : []).concat(DB.items[LW_CLS[c]] ? [LW_CLS[c]] : []); });

  
  L.defineLine({
    id: 'redlion', name: '紅獅之誓', hostIds: ['npc_gunter'], hostN: '甘特',
    intro: '「杜克‧德比——紅髮的獅子——是我這輩子唯一的王。他死後，篡位者奪走了一切，連他的血脈都要斬盡。你願意聽完這個故事嗎？」',
    outro: '「特羅斯已經回到亞丁。肯恩逃進了王城地底的密室——亞丁的近衛隊長雷歐正在追查他，去亞丁找雷歐吧（亞丁的陰影）。」甘特低聲說：「王冠可以搶回來，被改寫的故事就難了。」',
    chapters: [
      { lv: 10, title: '紅獅的遺劍', map: '說話之島周邊、妖魔部落', story: '甘特說起紅髮的獅子杜克‧德比：他結束了戰亂，卻在王子特羅斯三歲那年早逝。島上的妖魔拾走了紅獅騎士團留下的紋章——先把它們找回來。',
        reqs: [{ id: 'afk_q_lion_crest', n: '生鏽的紅獅紋章', img: IC('items/法令軍團印記'), d: '杜克‧德比的紅獅騎士團紋章，被妖魔當成戰利品掛在腰上。', need: 5, mobs: ['妖魔鬥士', '妖魔法師', '妖魔槍兵'] }],
        rewards: { all: ['afk_lion_cloak'] }, first: [['scroll_armor_b', 1]] },
      { lv: 15, title: '血的誓約', map: '墓園', story: '杜克與五名騎士立下「血的誓約」——流盡最後一滴血才結束。篡位之後，誓約騎士一個接一個死於魔女賽尼斯的詛咒。墓園的怨靈手裡，還握著他們沒寄出的遺書。',
        reqs: [{ id: 'afk_q_lion_will', n: '誓約騎士的遺書', img: IC('items/兒子的信'), d: '誓約騎士臨死前寫下的遺書，紙上留著乾掉的血。', need: 6, mobs: ['士兵的怨靈', '怨靈(男)', '怨靈(女)'] }],
        rewards: { all: GUARD ? [GUARD] : [] }, first: [['scroll_armor_b', 2]] },
      { lv: 20, title: '黑騎士的影子', map: '黑騎士前哨基地', story: '遺書裡反覆出現同一個名字：黑騎士隊長克特。他奉反王之命，要把亞丁王族的血脈斬盡。黑騎士們身上帶著處刑名冊——把它搶回來，看看還有誰在名單上。',
        reqs: [{ id: 'afk_q_lion_list', n: '黑騎士團的處刑名冊', img: IC('items/古老的交易文件'), d: '寫滿王族與忠臣名字的處刑名冊，最後一行是克特的簽名。', need: 5, mobs: ['黑騎士', '精英黑騎士'] }],
        rewards: { all: GUARD ? [GUARD] : [] }, first: [['gold', 50000], ['scroll_weapon_b', 1]] },
      { lv: 25, title: '港口的幽靈船', map: '船舶之墓（說話之島港口外海）', story: '每當有新的王族誕生，說話之島港口外就會出現一艘幽靈船——那是克特的船。沉在船舶之墓的亡者，還留著幽靈船的航海日誌。',
        reqs: [{ id: 'afk_q_lion_log', n: '幽靈船的航海日誌', img: IC('items/古代的卷軸'), d: '被海水泡爛的航海日誌，記著幽靈船每次靠岸的日期——每一天都有一名王族失蹤。', need: 5, mobs: ['深海殭屍', '船舶之墓殭屍(男)', '船舶之墓殭屍(女)', '惡靈'] }],
        rewards: { all: ['afk_lion_badge'] }, first: [['scroll_armor_b', 2]] },
      { lv: 35, title: '月光騎士', map: '鏡子森林', story: '保護特羅斯長大的，是半妖精的月光騎士絲莉安。受詛咒的他會在月圓時化成月光仙子歐文。鏡子森林的魔物吞了月光花——把花瓣帶回來，解開絲莉安的詛咒。',
        reqs: [{ id: 'afk_q_lion_petal', n: '月光花瓣', img: IC('items/光明的鱗片'), d: '只在滿月下盛開的花瓣，散發著歐文身上的氣味。', need: 5, mobs: ['變形怪', '多眼怪', '蛇女'] }],
        rewards: { all: ['afk_lion_gloves'] }, first: [['scroll_weapon_b', 1]] },
      { lv: 45, title: '王后的眼淚', map: '傲慢之塔 41～50 樓', story: '王后佳蒂亞嫁給了篡位者。可她愛的是那個叫阿斯泰的男人，不是王座上的反王。肯恩把她的書信鎖進傲慢之塔——帶回來，交給她的兒子。',
        reqs: [{ id: 'afk_q_lion_letter', n: '佳蒂亞的書信', img: IC('items/感謝信'), d: '王后寫給阿斯泰、從未寄出的書信，字跡被淚水暈開。', need: 5, mobs: ['火焰之魔法師', '骨龍', '幼龍'] }],
        rewards: { all: GUARD ? [GUARD] : [] }, first: [['scroll_weapon_b', 2]] },
      { lv: 55, title: '王子歸來', map: '傲慢之塔 41～60 樓（反王肯恩）', story: '十六歲的特羅斯表明了身分，率領血盟回到亞丁。最後一步：在傲慢之塔擊倒反王肯恩，奪回他頭上的王冠碎片。',
        reqs: [{ id: 'afk_q_lion_crown', n: '反王的王冠碎片', img: IC('items/原石碎片'), d: '從反王肯恩頭上打落的王冠碎片。', need: 1, mobs: ['反王肯恩'] }],
        rewards: lwRewards, first: [['scroll_armor_b', 3], ['scroll_weapon_b', 2]] }
    ]
  });

  
  var lwBackfill = function () {
    var p = P(); if (!p || typeof trialQStateFor !== 'function') return;
    var id = LW_CLS[QC(p)], k = 'afkL_redlion_7_' + QC(p);
    if (!id || !DB.items[id] || (p.afkLionWpn && p.afkLionWpn[QC(p)]) || trialQStateFor(p, k) !== 2) return;
    (p.afkLionWpn = p.afkLionWpn || {})[QC(p)] = 1;
    try { gainItem(id, 1, true); L.sys('<span class="text-amber-300">📜 劇情「紅獅之誓」新增第 7 章獎勵：補發「' + L.esc(DB.items[id].n) + '」。</span>'); } catch (e) { console.warn('[AFK-lore-main] backfill', e); }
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

  
  var KUZE = 'afk_kuze', KUZE_N = '通緝犯 庫傑', MAPS = ['talking_island', 'ti_north'], EVERY = 30 * 60 * 1000;
  var bb = DB.mobs.bandit_boss || {};
  L.addMob(KUZE, { n: KUZE_N, lv: 22, s: 'S', beh: '主動', race: '人形', boss: true, e: 'none', hp: 4000, ac: -25, mr: 25, exp: 1800, goldMin: 300, goldMax: 900,
    atkSpd: 1, dmg: [2, 18], db: 12, hit: 30, img: bb.img, afkKuze: true,
    mag: { skn: '飛刀', cd: 60, chance: 0.4, dmg: [2, 25], db: 20, ele: 'none' } }, '強盜頭目');
  L.addItem('afk_kuze_dagger', (function () {
    var s = DB.items.wpn_dagger_rasta || DB.items.wpn_dagger2 || {}, d = JSON.parse(JSON.stringify(s));
    ['legend', 'relic', 'p', 'd', 'gachaWeight'].forEach(function (k) { delete d[k]; });
    return Object.assign(d, { n: '庫傑的匕首', type: 'wpn', dmgS: 9, dmgL: 8, hit: 4, extraDmg: 2, spd: 0.6, req: 'all', safe: 6, p: 20000, c: 'text-amber-300', img: IC('weapons/拉斯塔巴德短劍'),
      d: '通緝犯庫傑的愛刀，刀柄上刻著黑騎士團的徽記——他果然是逃兵。小／大傷 9／8、命中 +4、額外傷害 +2。' });
  })());
  try { if (typeof MOB_DROPS !== 'undefined' && !MOB_DROPS[KUZE_N]) MOB_DROPS[KUZE_N] = (MOB_DROPS['強盜頭目'] || []).filter(function (x) { return !/^ttmi_/.test(x[0]) && !((W.AFK_TTMI_ITEMS && W.AFK_TTMI_ITEMS.items) || []).some(function (id) { return id === x[0]; }); }).map(function (x) { return [x[0], x[1]]; }); } catch (e) {}   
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
            L.sys('<span class="font-bold" style="color:#fbbf24">📜 懸賞告示上的通緝犯「庫傑」出現了！（懸賞金 5 萬金幣）</span>');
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
        if (j >= 0) { var k = L.boss.place(j, DB.mobs[KUZE], { mobId: KUZE, _kzFled: true, _kzBorn: -999, _kzSmokeAt: t + 200 }); k.curHp = Math.min(k.hp, away.hp + Math.round(k.hp * 0.1)); L.clog('<span class="font-bold" style="color:#fbbf24">【逃跑】</span>庫傑從草叢裡跳了出來：「懸賞金？想得美！」'); try { if (!S().ff) renderMobs(); } catch (e) {} }
      }
      away = null;
    }
    (mapState.mobs || []).forEach(function (m, i) {
      if (!m || !m.afkKuze || m._dead || !(m.curHp > 0)) return;
      if (L.boss.halted(m)) { m._kzSmokeAt++; return; }
      if (t >= m._kzSmokeAt) { m._kzSmokeAt = t + 200; m._kzSmokeUntil = t + 50; L.clog('<span class="font-bold" style="color:#a3a3a3">【煙霧彈】</span>庫傑丟出煙霧彈——5 秒內很難打中他（傷害 −30%）。'); }
      if (!m._kzFled && m.curHp <= m.hp * 0.3) { away = { hp: m.curHp, back: t + 100 }; mapState.mobs[i] = null; L.clog('<span class="font-bold" style="color:#fbbf24">【逃跑】</span>庫傑一個翻滾鑽進了草叢——10 秒後他會回來。'); try { if (!S().ff) renderMobs(); } catch (e) {} }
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
          var got = ['懸賞金 50,000 金幣'];
          if (Math.random() < 0.2) { gainItem('afk_kuze_dagger', 1, true, true); got.push(DB.items.afk_kuze_dagger.n); }
          L.sys('<span class="text-amber-300 font-bold">通緝犯庫傑落網！</span><span class="text-amber-200">' + got.join('、') + '</span>');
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
  if (T && T.register) T.register({ id: 'lorehardin', name: '支線劇情「知識與背叛」與哈汀的時空', group: '遊戲內容',
    desc: '象牙塔魔法師喬發派的哈汀支線 Lv20～70（7 章，獎勵哈汀的遺產套裝）；隊伍副本「哈汀的時空」；大魔法師歐林；四色、哈汀之影技能重做' });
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
  var NPC_ID = 'npc_afk_joe', NPC_N = '魔法師 喬', TOWN = 'town_ivory_tower';
  var MAP = 'afk_hardin_time', MAP_N = '哈汀的時空－從前的說話之島地底';

  
  var SET_TXT = '【哈汀的遺產】2 件：最大 MP +50、魔防 +5；3 件：再 魔法傷害 +1、額外命中 +2；4 件：再 額外傷害 +2、最大 HP +100、MP 回復 +3。';
  var SET = ['afk_hd_boots', 'afk_hd_belt', 'afk_hd_robe', 'afk_hd_cloak'];
  var gear = {
    afk_hd_boots: { n: '封印師的長靴', type: 'arm', slot: 'boots', ac: 4, er: 3, mr: 6, mpR: 2, safe: 6, img: IC('armors/影子長靴'), d: '說話之島地底封印陣旁找到的長靴，鞋底畫著封印符文。AC 4、迴避 +3、魔防 +6、MP 回復 +2。' },
    afk_hd_belt: { n: '歐林的研究腰帶', type: 'acc', slot: 'belt', ac: 2, mr: 5, mhp: 50, mmp: 50, safe: 5, img: IC('accessories/水精靈的皮帶'), d: '歐林掛滿試管與筆記的腰帶。AC 2、魔防 +5、最大 HP +50、最大 MP +50。' },
    afk_hd_robe: { n: '哈汀的長袍', type: 'arm', slot: 'armor', ac: 9, mr: 12, dr: 3, mpR: 3, mdmg: 1, safe: 6, img: IC('armors/古老的長袍'), d: '哈汀年輕時在象牙塔穿的長袍，袖口還沾著當年的祭壇灰。AC 9、魔防 +12、傷害減免 +3、MP 回復 +3、魔法傷害 +1。' },
    afk_hd_cloak: { n: '哈汀的斗篷', type: 'arm', slot: 'cloak', ac: 4, mr: 10, er: 1, mdmg: 1, safe: 6, img: IC('armors/幻術士斗篷'), d: '哈汀之影消散後留下的斗篷，摸起來像影子一樣冰冷。AC 4、魔防 +10、迴避 +1、魔法傷害 +1。' },
    afk_hd_tome: { n: '哈汀的禁書', type: 'acc', slot: 'amulet', ac: 2, mr: 10, mmp: 60, mpR: 10, mdmg: 3, extraHit: 1, extraDmg: 1, safe: 5, c: 'text-fuchsia-300', img: IC('items/受詛咒的精靈書'),
      d: '大魔法師哈汀追求永生寫下的禁書，用鎖鏈綁在身上。AC 2、魔防 +10、最大 MP +60、MP 回復 +10、魔法傷害 +3、額外命中 +1、額外傷害 +1。' },
    afk_hd_tear: { n: '賽尼斯的淚滴耳環', type: 'acc', slot: 'ear', ac: 2, mr: 10, mhp: 80, mmp: 40, resWater: 10, safe: 5, c: 'text-sky-300', img: IC('accessories/受困幽魂的淚滴'),
      d: '你阻止了那一晚的封印儀式。賽尼斯的眼淚凝成了一對耳環。AC 2、魔防 +10、最大 HP +80、最大 MP +40、水屬性抗性 +10。' }
  };
  Object.keys(gear).forEach(function (id) { var g = gear[id]; g.c = g.c || 'text-violet-300'; g.p = 60000; g.req = 'all'; if (SET.indexOf(id) >= 0) g.d += SET_TXT; L.addItem(id, g); });
  L.defineSet({ name: '哈汀的遺產', ids: SET, tiers: [[2, { mmp: 50, mr: 5 }], [3, { mdmg: 1, extraHit: 2 }], [4, { extraDmg: 2, mhp: 100, mpR: 3 }]] });
  var MARK = 'afk_hd_mark';
  L.addItem(MARK, { n: '哈汀的魔法印記', type: 'etc', noUse: true, c: 'text-fuchsia-300', img: IC('items/冥法軍團印記'),
    d: '從哈汀的時空帶回來的魔法印記，每天第一次通關得到 1 個。可以交給象牙塔的魔法師 喬 交換物品。' });

  
  var mk = function (id, def, anim) { return L.addMob(id, Object.assign({ s: 'L', beh: '主動', goldMin: 0, goldMax: 0 }, def), anim); };
  mk('afk_hd_orin', { n: '大魔法師 歐林', lv: 58, boss: true, race: '法師', e: 'none', hp: 18000, ac: -55, mr: 90, exp: 4000, goldMin: 800, goldMax: 2000,
    atkSpd: 1.8, dmg: [3, 30], db: 40, hit: 65, afkHd: 'orin', mag: { skn: '光箭', cd: 40, chance: 0.5, dmg: [2, 60], db: 80, ele: 'none' } }, '魔法師喬');
  mk('afk_hd_senis', { n: '黑翼賽尼斯', lv: 72, boss: true, race: '人形', e: 'water', hp: 45000, ac: -60, mr: 100, exp: 9000, goldMin: 2000, goldMax: 5000,
    atkSpd: 1.5, dmg: [3, 35], db: 60, hit: 80, afkHd: 'senis',
    mag: { skn: '伊娃的淚', cd: 150, dmg: [4, 40], db: 120, ele: 'water', alwaysHit: true },
    mag2: { skn: '黑翼冰矛', cd: 60, chance: 0.5, dmg: [3, 60], db: 100, ele: 'water', sec: { type: 'freeze', pbase: 100 } } }, '魔女賽尼斯');
  mk('afk_hd_baph', { n: '失控的巴風特', lv: 72, boss: true, race: '惡魔', e: 'earth', hp: 60000, ac: -70, mr: 80, exp: 9000, goldMin: 2000, goldMax: 5000,
    atkSpd: 1.5, dmg: [4, 50], db: 90, hit: 80, afkHd: 'baph',
    mag: { skn: '地裂術', cd: 50, chance: 0.5, dmg: [3, 153], db: 230, ele: 'earth' }, mag2: { skn: '震裂術', cd: 60, chance: 0.4, dmg: [6, 76], db: 230, ele: 'earth' } }, '巴風特');
  mk('afk_hd_hardin', { n: '大魔法師 哈汀', lv: 80, boss: true, race: '法師', e: 'none', hp: 90000, ac: -80, mr: 120, exp: 15000, goldMin: 3000, goldMax: 8000,
    atkSpd: 2, dmg: [3, 50], db: 100, hit: 90, afkHd: 'hardin',
    mag: { skn: '黑魔法領域', cd: 100, dmg: [3, 120], db: 150, ele: 'none', alwaysHit: true },
    mag2: { skn: '禁忌之矢', cd: 60, chance: 0.5, dmg: [3, 80], db: 160, ele: 'none' } }, '哈汀之影');
  mk('afk_hd_skel', { n: '魔界的骷髏', lv: 60, race: '不死', un: true, e: 'earth', hp: 1500, ac: -30, mr: 30, exp: 600, atkSpd: 1.2, dmg: [2, 30], db: 40, hit: 60 }, '骷髏斧手');
  var SHADOWS = [
    ['afk_hd_sh_fire', '卡士柏之影', '卡士柏', 'fire', '燃燒的火球'],
    ['afk_hd_sh_earth', '巴土瑟之影', '巴土瑟', 'earth', '地裂術'],
    ['afk_hd_sh_wind', '西瑪之影', '西瑪', 'wind', '極光雷電'],
    ['afk_hd_sh_water', '馬庫爾之影', '馬庫爾', 'water', '冰錐']
  ];
  SHADOWS.forEach(function (s) {
    mk(s[0], { n: s[1], lv: 60, race: '幻影', e: s[3], hp: 5000, ac: -40, mr: 80, exp: 1500, atkSpd: 2, dmg: [2, 40], db: 40, hit: 70, afkHdShadow: true,
      mag: { skn: s[4], cd: 50, chance: 0.5, dmg: [2, 80], db: 80, ele: s[3] } }, s[2]);
  });
  if (DB.mobs.iv_hatin) mk('afk_hd_clone', Object.assign(JSON.parse(JSON.stringify(DB.mobs.iv_hatin)), { n: '哈汀之影的分身', exp: 500, afkHdClone: true }), '哈汀之影');
  try { ['伊娃的淚', '黑魔法領域', '知識的代價'].forEach(function (n) { MOB_PARTY_AOE_SKILLS.add(n); }); } catch (e) {}
  try {
    var TTMI = {}; try { (W.AFK_TTMI_ITEMS && W.AFK_TTMI_ITEMS.items || []).forEach(function (id) { TTMI[id] = 1; }); } catch (e) {}
    var cp = function (to, from) { if (typeof MOB_DROPS !== 'undefined' && !MOB_DROPS[to] && MOB_DROPS[from]) MOB_DROPS[to] = MOB_DROPS[from].filter(function (x) { return !TTMI[x[0]]; }).map(function (x) { return x.slice(); }); };   
    cp('黑翼賽尼斯', '賽尼斯(首領)'); cp('失控的巴風特', '巴風特'); cp('大魔法師 哈汀', '哈汀之影'); cp('大魔法師 歐林', '食人妖精王');
  } catch (e) {}

  
  var FOUR = { sema: ['暴風之刃', 'wind'], batus: ['大地崩裂', 'earth'], casper: ['烈焰風暴', 'fire'], marcus: ['冰霜新星', 'water'] };
  Object.keys(FOUR).forEach(function (id) {
    var m = DB.mobs[id]; if (!m || m.mag2) return;
    m.mag2 = { skn: FOUR[id][0], cd: 150, chance: 0.5, dmg: [2, 60], db: 60, ele: FOUR[id][1] };
    if (id === 'marcus') m.mag2.sec = { type: 'freeze', pbase: 100 };
    try { MOB_PARTY_AOE_SKILLS.add(FOUR[id][0]); } catch (e) {}
  });
  var isFour = function (m) { return !!(m && m.race === '四色' && !m.afkHdShadow); };

  
  var POOL = ['iv_reaper', 'iv_shadow', 'iv_spirit', 'iv_baless', 'iv_flameslave', 'iv_imp', 'iv_baphomet', 'iv_wing', 'iv_flameshadow', 'iv_demonshadow'].filter(function (id) { return !!DB.mobs[id]; });
  var ELITE = DB.mobs.flame_demon ? 'flame_demon' : POOL[0];
  DB.maps[MAP] = POOL.concat([ELITE, 'afk_hd_senis', 'afk_hd_baph', 'afk_hd_hardin']);
  try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/地監深層.jpg'; } catch (e) {}
  try { if (typeof MAP_DESC !== 'undefined' && !MAP_DESC[MAP]) MAP_DESC[MAP] = '數十年前的說話之島地底。哈汀正準備用賽尼斯當活祭品，封印失控的巴風特。'; } catch (e) {}
  try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = MAP_N; } catch (e) {}
  var WAVES = 12, CHOICE_AT = 6, CHOICE_WAIT = 300;

  
  var line = L.defineLine({
    id: 'hardin', name: '知識與背叛', hostIds: [], hostN: NPC_N,
    intro: '「我是喬，曾經是哈汀老師的學生……後來我跟了特羅斯殿下。老師留下的東西，比你想像的還要可怕。我想知道那一晚，說話之島地底到底發生了什麼事。」',
    outro: '「老師沒有死，他一直躲在時空的縫隙裡。至少現在我們知道真相了——賽尼斯恨的，從來不只是亞丁。」喬又補了一句：「象牙塔造過一扇門，通往別人的夢。我希望它一直鎖著。」',
    chapters: [
      { lv: 20, title: '日記的另一半', map: '說話之島地監 1～2 樓', story: '喬拿出一本歐林的日記本，後半本被撕掉了。地監裡的不死者身上，還留著當年燒剩的研究筆記。',
        reqs: [{ id: 'afk_q_hd_note', n: '燒焦的研究筆記', img: IC('items/封印的歷史書第1頁'), d: '邊緣燒焦的研究筆記，字跡和歐林的日記本一模一樣。', need: 5, mobs: ['骷髏', '骷髏弓箭手', '骷髏斧手', '骷髏槍兵', '人形殭屍', '長老'] }],
        rewards: { all: ['afk_hd_boots'] }, first: CRYSTAL ? [[CRYSTAL, 50]] : [] },
      { lv: 25, title: '說話之島的地底', map: '說話之島地監 2 樓（巴風特）', story: '筆記寫著：「封印在地底，老師說不能讓任何人知道。」地監 2 樓的巴風特比記載的還要躁動——牠身上的封印正在鬆動。',
        reqs: [{ id: 'afk_q_hd_seal', n: '封印的碎片', img: IC('items/哀石碎片'), d: '從巴風特身上剝落的封印碎片，刻著哈汀的印。', need: 1, mobs: ['巴風特'] }],
        rewards: { all: ['scroll_armor_b'] }, first: [['scroll_armor_b', 2], ['gold', 100000]] },
      { lv: 30, title: '四色的命令', map: '古魯丁地監 3～4 樓（四色）', story: '火之卡士柏、地之巴土瑟、風之西瑪、冰之馬庫爾——哈汀的四名弟子，至今還守在古魯丁地監。他們懷裡揣著老師的命令書。',
        reqs: [
          { id: 'afk_q_hd_ord_fire', n: '卡士柏的命令書', img: IC('items/密封的情報書'), d: '蓋著哈汀之印的命令書：「找到歐林，不留活口。」', need: 1, mobs: ['卡士柏'] },
          { id: 'afk_q_hd_ord_earth', n: '巴土瑟的命令書', img: IC('items/密封的情報書'), d: '蓋著哈汀之印的命令書：「找到歐林，不留活口。」', need: 1, mobs: ['巴土瑟'] },
          { id: 'afk_q_hd_ord_wind', n: '西瑪的命令書', img: IC('items/密封的情報書'), d: '蓋著哈汀之印的命令書：「找到歐林，不留活口。」', need: 1, mobs: ['西瑪'] },
          { id: 'afk_q_hd_ord_water', n: '馬庫爾的命令書', img: IC('items/密封的情報書'), d: '蓋著哈汀之印的命令書：「找到歐林，不留活口。」', need: 1, mobs: ['馬庫爾'] }],
        rewards: { all: ['afk_hd_belt'], mage: ['arm_57'] }, first: [['scroll_weapon_b', 1]] },
      { lv: 40, title: '七樓的隱者', map: '古魯丁地監 7 樓', story: '四色追殺的歐林，就躲在古魯丁地監最深處。七樓的魔物身上沾著他的鍊金殘渣——跟著殘渣走，就能找到他。',
        reqs: [{ id: 'afk_q_hd_resid', n: '歐林的鍊金殘渣', img: IC('items/召喚球碎片'), d: '還在發熱的鍊金殘渣，散發著歐林慣用的藥草味。', need: 6, mobs: ['食人妖精', '食人妖精王', '地獄犬', '楊果里恩', '食屍鬼', '史巴托'] }],
        rewards: { all: ['acc_orin_amulet', 'item_olin_diary'] }, first: CRYSTAL ? [[CRYSTAL, 100]] : [],
        onDone: function () { sys('<span class="text-amber-200">歐林把日記的後半本交給你：「想知道更多，就到七樓來找我——讓我看看你值不值得。」（大魔法師 歐林 每 30 分鐘會在古魯丁地監 7 樓出現一次）</span>'); } },
      { lv: 50, title: '活祭品', map: '傲慢之塔 41～60 樓（賽尼斯）', story: '日記的後半本寫著：召喚失控的那一晚，老師把一名水之精靈推上了祭壇。她叫賽尼斯。她活了下來，從此再也沒有原諒過任何人。',
        reqs: [{ id: 'afk_q_hd_tear', n: '水之精靈的淚', img: IC('accessories/人魚的淚滴'), d: '賽尼斯落下的眼淚，凝成了冰冷的水晶。', need: 3, mobs: ['賽尼斯(首領)'] }],
        rewards: { all: ['afk_hd_robe'] }, first: [['scroll_weapon_b', 2]] },
      { lv: 60, title: '哈汀之影', map: '象牙塔隱藏封印區（哈汀之影）', story: '象牙塔的封印區裡徘徊著哈汀之影。喬說：那不是老師的亡魂，是老師分出去的影子——本體還活著。',
        reqs: [{ id: 'afk_q_hd_echo', n: '哈汀之影的殘響', img: IC('items/失去光明的靈魂'), d: '哈汀之影消散時留下的殘響，裡面有一個不屬於這個時代的聲音。', need: 3, mobs: ['哈汀之影'] }],
        rewards: { all: ['afk_hd_cloak', 'item_hatin_diary'] }, first: [['scroll_armor_b', 3]] },
      { lv: 70, title: '哈汀的時空', map: '哈汀的時空（隊伍副本，找喬進入）', story: '殘響指向時空的縫隙。喬可以送你回到那一晚的說話之島地底——守住 12 波魔界怪，選擇要不要阻止封印儀式，最後面對哈汀本人。',
        reqs: [{ id: 'afk_q_hd_glass', n: '碎裂的時空沙漏', img: IC('items/時空裂痕碎片'), d: '哈汀倒下時摔碎的沙漏，沙子還在倒著流。', need: 1, mobs: ['大魔法師 哈汀'] }],
        rewards: { all: ['afk_hd_tome'] }, first: [['gold', 500000]].concat(CRYSTAL ? [[CRYSTAL, 200]] : []) }
    ]
  });
  var chState = function (i) { var p = P(); return p ? trialQStateFor(p, L.keyOf(line, i, QC(p))) : 0; };

  
  var ORIN_MAP = 'zone_12', ORIN_EVERY = 30 * 60 * 1000;
  var orinOn = function () { return mobs().some(function (m) { return alive(m) && m.afkHd === 'orin'; }); };

  
  var run = null, lastMap = null;
  var partyN = function () { var p = P(); return 1 + ((p && p.allies) || []).filter(function (a) { return a && !a._downed && (a.curHp || 0) > 0; }).length; };
  var canEnter = function () {
    var p = P(); if (!p) return '請先進入遊戲。';
    if ((p.lv || 1) < 70) return '需要 Lv70。';
    if (chState(6) < 1) return '先向喬接取第 7 章「哈汀的時空」。';
    return null;
  };
  var enter = function () {
    var p = P(), why = canEnter(); if (why) { sys('<span class="text-amber-300">' + esc(NPC_N) + '：' + esc(why) + '</span>'); return false; }
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(MAP)) return false;
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    try { if (typeof closeWarehouseWindow === 'function') closeWarehouseWindow(); } catch (e) {}
    try { if (typeof saveSiegeBossHp === 'function') saveSiegeBossHp(); } catch (e) {}
    mapState.current = MAP; p.lastBattleMap = MAP;
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null];
    mapState.targetIdx = -1; mapState.forceBoss = false;
    run = { stage: 'wave', wave: 1, queue: [], killed: 0, need: 0, choice: null, curse: 0, scale: 1 + 0.25 * (partyN() - 1), choiceAt: 0 };
    lastMap = MAP; startWave(1);
    sys('<span class="font-bold" style="color:#c084fc">喬念完咒語，四周的牆壁像沙子一樣崩落——你站在數十年前的說話之島地底。（隊伍 ' + partyN() + ' 人：頭目與魔界怪 HP ×' + run.scale.toFixed(2) + '）</span>');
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
    sys('<span style="color:#c084fc">【' + MAP_N.split('－')[0] + '】第 ' + w + '／' + WAVES + ' 波：魔界的裂縫湧出 ' + q.length + ' 隻魔界怪。</span>');
  };
  var startBoss = function (stage) {
    run.stage = stage; run.killed = 0; run.need = 1;
    run.queue = [stage === 'hardin' ? 'afk_hd_hardin' : (run.choice === 'stop' ? 'afk_hd_senis' : 'afk_hd_baph')];
    if (stage === 'hardin') sys('<span class="font-bold" style="color:#e879f9">「真是令人失望的學生們。」黑袍的大魔法師從祭壇後走出來——大魔法師 哈汀。</span>');
    else if (run.choice === 'stop') sys('<span class="font-bold" style="color:#38bdf8">你打斷了封印儀式。祭壇上的賽尼斯睜開眼睛，巴風特的魔力把她的翅膀染成了黑色——黑翼賽尼斯！</span>');
    else sys('<span class="font-bold" style="color:#f97316">封印儀式完成了一半，巴風特掙脫了束縛——失控的巴風特！</span>');
  };
  var choiceBox = function (show) {
    try {
      var el = document.getElementById('afk-hd-choice');
      if (!show) { if (el) el.remove(); return; }
      if (el) return;
      el = document.createElement('div'); el.id = 'afk-hd-choice';
      el.style.cssText = 'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:60;background:rgba(15,23,42,.95);border:1px solid #a855f7;border-radius:10px;padding:12px 14px;max-width:min(92vw,520px);color:#e2e8f0;font-size:14px;box-shadow:0 8px 30px rgba(0,0,0,.6)';
      el.innerHTML = '<div style="font-weight:700;color:#e9d5ff;margin-bottom:6px">祭壇上的封印儀式開始了</div>'
        + '<div style="font-size:13px;color:#cbd5e1;margin-bottom:8px">哈汀要把賽尼斯當成活祭品封印巴風特。你要怎麼做？（30 秒內沒選，儀式會自己完成）</div>'
        + '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-hdc="stop" style="flex:1 1 200px;padding:8px;border-radius:6px;background:#0c4a6e;border:1px solid #38bdf8;color:#fff;font-weight:700">阻止封印儀式（打黑翼賽尼斯，難；第一次通關多一件耳環）</button>'
        + '<button type="button" data-hdc="ritual" style="flex:1 1 200px;padding:8px;border-radius:6px;background:#7c2d12;border:1px solid #f97316;color:#fff;font-weight:700">讓儀式完成（打失控的巴風特，較簡單）</button></div>';
      el.addEventListener('click', function (ev) { var b = ev.target.closest('[data-hdc]'); if (b) choose(b.getAttribute('data-hdc')); });
      document.body.appendChild(el);
    } catch (e) {}
  };
  var choose = function (c) {
    if (!run || run.stage !== 'choice') return false;
    run.choice = c === 'stop' ? 'stop' : 'ritual'; choiceBox(false);
    sys(run.choice === 'stop' ? '<span class="text-sky-300 font-bold">你決定阻止封印儀式。賽尼斯被綁在祭壇上，望著你。</span>' : '<span class="text-orange-300 font-bold">你別過頭，讓儀式繼續進行。</span>');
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
    if (run.choice === 'stop' && !p._afkHdTear) { p._afkHdTear = true; gainItem('afk_hd_tear', 1, true); got.push('<span class="text-sky-300 font-bold">賽尼斯的淚滴耳環</span>'); }
    sys('<span class="text-yellow-300 font-bold">🏆 哈汀的身影碎成了沙，時空的縫隙開始崩塌。</span>' + (got.length ? '你得到了：' + got.join('、') + '。' : '（今天的印記已經領過了）'));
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
          sys('<span class="font-bold" style="color:#fde68a">📖 大魔法師 歐林從堆滿書的角落站了起來：「想請教？先讓我看看你的本事。」</span>');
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
    if (j < 0) for (q = 0; q < ms.length; q++) if (ms[q] && !ms[q].boss && !ms[q].afkHd && !ms[q].afkHdClone && !ms[q].afkHdShadow && ms[q].n !== '哈汀之影') { j = q; break; }
    if (j < 0) return null;
    var m = B.place(j, DB.mobs[id], Object.assign({ mobId: id }, extra || {}));
    try { if (!S().ff) renderMobs(); } catch (e) {}
    return m;
  };
  var cloneOf = function (m) { return m && m.n === '哈汀之影' && !m.afkHdClone && mobs().find(function (x) { return alive(x) && x.afkHdClone && x._hdOwner === m.uid; }); };
  var shadowsUp = function () { return mobs().some(function (x) { return alive(x) && x.afkHdShadow; }); };
  var fourAlive = function (except) { return mobs().filter(function (x) { return alive(x) && isFour(x) && x !== except; }); };

  
  var ELEM = [['火球', 'fire'], ['岩石碎擊', 'earth'], ['風刃', 'wind'], ['冰錐', 'water']];
  var hdTick = function () {
    var t = tk(), p = P(); if (!p) return;
    if (run && mapState.current === MAP && run.stage === 'choice' && t >= run.choiceAt) choose('ritual');
    mobs().forEach(function (m, i) {
      if (!alive(m)) return;
      var hf = m.curHp / (m.hp || 1);
      if (m.n === '哈汀之影' && !m.afkHdClone && !m._hdSplit && hf <= 0.5) {
        var c = placeFree('afk_hd_clone');
        if (c) { m._hdSplit = true; c.hp = c.curHp = Math.max(1, Math.round(m.hp * 0.3)); c._hdOwner = m.uid; clog('<span class="font-bold" style="color:#a78bfa">【影分身】</span>哈汀之影一分為二——影分身倒下之前，本體不會受到傷害。'); }
        return;
      }
      if (!m.afkHd) return;
      if (B.halted(m)) { ['_hdA', '_hdB', '_hdC'].forEach(function (k) { if (m[k]) m[k]++; }); return; }
      if (m._hdA == null) { m._hdA = t + (m.afkHd === 'orin' ? 120 : m.afkHd === 'senis' ? 300 : m.afkHd === 'baph' ? 250 : 450); m._hdB = t + 400; }
      if (m.afkHd === 'orin') {
        if (t >= m._hdA) { m._hdA = t + 120; clog('<span class="font-bold" style="color:#fde68a">【四元素齊射】</span>歐林依序放出火、地、風、水四道魔法——那是四色的招式。'); ELEM.forEach(function (e) { if (m.curHp > 0) cast(m, { skn: e[0], dmg: [2, 45], db: 60, ele: e[1] }); }); }
        if (t >= m._hdB) {
          m._hdB = t + 400;
          var top = member().sort(function (a, b) { return (b === P() ? b.hp : b.curHp) - (a === P() ? a.hp : a.curHp); })[0];
          if (top) { freeze(m, top, '時間停止'); clog('<span class="font-bold" style="color:#93c5fd">【時間停止】</span>歐林讓' + (top === p ? '你' : (top._allyName || '傭兵')) + '的時間停了下來。'); }
        }
        [0.7, 0.35].forEach(function (th, k) { var f = '_hdW' + k; if (!m[f] && hf <= th) { m[f] = true; m._hdWallUntil = t + 100; clog('<span class="font-bold" style="color:#fbbf24">【鍊金護壁】</span>歐林灑出鍊金藥劑——10 秒內受到的傷害 −50%。'); } });
      } else if (m.afkHd === 'senis') {
        if (t >= m._hdA) {
          m._hdA = t + 300;
          var al = GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed && (a.curHp || 0) > 0 && !(a._hdCharm > t); });
          if (al.length) { var a = al[Math.floor(Math.random() * al.length)]; a._hdCharm = t + 50; a._hdCharmHit = t; clog('<span class="font-bold" style="color:#f0abfc">【魅惑】</span>黑翼賽尼斯看了 ' + esc(a._allyName || '傭兵') + ' 一眼——5 秒內，他會攻擊自己人。'); }
        }
        var lost = Math.min(3, Math.floor((1 - hf) / 0.25));
        if (run && lost > run.curse) { run.curse = lost; try { recomputeStats(); if (p.hp > p.mhp) p.hp = p.mhp; updateUI(); } catch (e) {} clog('<span class="font-bold" style="color:#7dd3fc">【活祭品的詛咒】</span>賽尼斯的詛咒纏上了你：最大 HP −' + (5 * lost) + '%（打完為止）。'); }
        if (!m._hdFly && hf <= 0.3) { m._hdFly = true; m._hdFlyUntil = t + 60; clog('<span class="font-bold" style="color:#a5b4fc">【黑翼】</span>黑翼賽尼斯展翅飛起——6 秒內近戰攻擊打不到她。'); }
      } else if (m.afkHd === 'baph') {
        if (t >= m._hdA) { m._hdA = t + 250; var got = B.summon('afk_hd_skel', 3, {}); mobs().forEach(function (x) { if (alive(x) && x.mobId === 'afk_hd_skel' && !x._hdScaled) { x._hdScaled = true; x.hp = x.curHp = Math.round(x.hp * (run ? run.scale : 1)); } }); if (got) clog('<span class="font-bold" style="color:#f97316">【惡魔契約】</span>巴風特從地底召喚了 ' + got + ' 隻魔界的骷髏。'); }
        if (!m._hdRage && hf <= 0.5) { m._hdRage = true; m.atkSpd = (Number(m.atkSpd) || 1.5) / 1.5; m._baseAtkSpd = m.atkSpd; clog('<span class="font-bold" style="color:#ef4444">【失控】</span>巴風特完全失去了理智——攻擊速度 +50%，受到的傷害 +20%。'); }
      } else if (m.afkHd === 'hardin') {
        if (t >= m._hdA) {
          m._hdA = t + 450;
          clog('<span class="font-bold" style="color:#e879f9">【知識的代價】</span>哈汀翻開禁書：「知識是要付出代價的。」——全隊被封印魔法，並被吸走 10% MP。');
          cast(m, { skn: '知識的代價', type: 'magicseal', pbase: 80, alwaysHit: true });
          member().forEach(function (x) { if (x === p) p.mp = Math.max(0, (Number(p.mp) || 0) - Math.round((Number(p.mmp) || 0) * 0.1)); else if (x.mp != null) x.mp = Math.max(0, (Number(x.mp) || 0) - Math.round((Number(x.mmp) || 0) * 0.1)); });
        }
        var steps = [[0.75, ['afk_hd_sh_fire']], [0.5, ['afk_hd_sh_earth', 'afk_hd_sh_wind']], [0.25, ['afk_hd_sh_water']]];
        steps.forEach(function (s, k) {
          var f = '_hdS' + k; if (m[f] || hf > s[0]) return; m[f] = true;
          var names = [];
          s[1].forEach(function (id) { var x = placeFree(id, { _hdShadowOf: m.uid }); if (x) { x.hp = x.curHp = Math.round(x.hp * (run ? run.scale : 1)); names.push(x.n); } });
          if (names.length) clog('<span class="font-bold" style="color:#c084fc">【弟子的影子】</span>哈汀召喚了' + names.join('、') + '——影子活著的時候，哈汀受到的傷害 −50%。');
        });
      }
    });
    
    GiranPartyView.combatAllies(p).forEach(function (a) {
      if (!a || !(a._hdCharm > t) || a._downed || t - (a._hdCharmHit || 0) < 10) return;
      a._hdCharmHit = t;
      var vs = member().filter(function (x) { return x !== a; }); if (!vs.length) return;
      var v = vs[Math.floor(Math.random() * vs.length)], d = B.hurt(v, maxHpOf(v) * 0.04);
      clog('<span style="color:#f0abfc">被魅惑的 ' + esc(a._allyName || '傭兵') + ' 攻擊了' + (v === p ? '你' : esc(v._allyName || '傭兵')) + '（' + d + '）</span>');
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
    if (target.n === '哈汀之影' && !target.afkHdClone && cloneOf(target)) return 0;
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
        clog('<span class="font-bold" style="color:#e879f9;text-shadow:0 0 8px #701a75">【禁咒・永生】</span>哈汀倒下又站了起來：「我追求的，就是不會死。」——以 30% HP 復活。');
        try { if (!S().ff) renderMobs(); } catch (e) {}
        return;
      }
      var r = oKill.apply(this, arguments);
      try {
        if (m && m._dead && !m._hdDone) {
          m._hdDone = true;
          if (isFour(m)) {
            var rest = fourAlive(m);
            if (rest.length === 1 && !rest[0]._hdEnraged) { var x = rest[0]; x._hdEnraged = true; x.atkSpd = (Number(x.atkSpd) || 2) / 1.3; x._baseAtkSpd = x.atkSpd; clog('<span class="font-bold" style="color:#ef4444">「為了老師……！」</span>' + esc(x.n) + ' 狂暴了——攻擊速度 +30%。'); }
          }
          if (m.afkHd === 'orin') {
            var got = [];
            if (CRYSTAL && DB.items[CRYSTAL]) { var c = 20 + Math.floor(Math.random() * 21); gainItem(CRYSTAL, c, true); got.push(DB.items[CRYSTAL].n + ' ×' + c); }
            if (Math.random() < 0.1) { gainItem('item_olin_diary', 1, true); got.push(DB.items.item_olin_diary.n); }
            if (DB.items.relic_orin_ring && Math.random() < 0.01) { gainItem('relic_orin_ring', 1, true); got.push('<span class="text-yellow-300 font-bold">' + DB.items.relic_orin_ring.n + '</span>'); }
            sys('<span class="text-amber-200">歐林放下法杖：「不錯。」他塞給你：' + (got.join('、') || '一句稱讚') + '</span>');
          }
          if (m._hdRun && run && mapState.current === MAP && run.stage !== 'done') {
            run.killed++;
            if (run.killed >= run.need) {
              if (run.stage === 'wave') {
                if (run.wave === CHOICE_AT) { run.stage = 'choice'; run.choiceAt = tk() + CHOICE_WAIT; choiceBox(true); sys('<span class="font-bold" style="color:#e9d5ff">祭壇亮了起來——哈汀開始了封印儀式。<button type="button" class="btn px-2 py-0.5 ml-1" onclick="__afkHardin.choose(\'stop\')">阻止封印儀式</button><button type="button" class="btn px-2 py-0.5 ml-1" onclick="__afkHardin.choose(\'ritual\')">讓儀式完成</button></span>'); }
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
    var x = EXCH.filter(function (e) { return e.key === key; })[0]; if (!x) return '沒有這個選項。';
    if (!K.take(MARK, x.cost)) return DB.items[MARK].n + '不夠（需要 ' + x.cost + '）。';
    gainItem(x.id, x.n, true);
    sys('<span class="text-fuchsia-300">' + esc(NPC_N) + '收下 ' + x.cost + ' 個' + esc(DB.items[MARK].n) + '，交給你 ' + esc(DB.items[x.id].n) + ' ×' + x.n + '。</span>');
    try { renderTabs(true); saveGame(); } catch (e) {}
    return null;
  };
  var ui = { err: '' };
  var paintJoe = function (div) {
    var box = div.querySelector('#afk-hd-joe'); if (!box) return;
    var p = P(); if (!p) return;
    var why = canEnter(), st = p.afkHdStats || { clears: 0, stop: 0, ritual: 0 }, today = p._afkHdDay === dayKey();
    var h = '<div class="ax-h">哈汀的時空（隊伍副本）</div>'
      + '<div class="ax-note">回到數十年前的說話之島地底：守住 12 波魔界怪，第 6 波後選擇要不要阻止封印儀式，第 12 波後打倒黑翼賽尼斯或失控的巴風特，最後是大魔法師 哈汀。'
      + '頭目與魔界怪的 HP 會隨隊伍人數變高（每多一名活著的傭兵 +25%）。次數不限；每天第一次通關得到 哈汀的魔法印記 ×1。中途離開或倒下要重來。</div>'
      + '<div class="ax-note">通關 ' + st.clears + ' 次（阻止儀式 ' + st.stop + '、讓儀式完成 ' + st.ritual + '）　今天的印記：' + (today ? '<b style="color:#86efac">已領</b>' : '<b style="color:#fde68a">還沒領</b>') + '</div>';
    h += K.rowHtml({ key: 'enter', name: '進入哈汀的時空', color: '#e9d5ff', desc: '需要 Lv70，並接取第 7 章「哈汀的時空」。', why: why || '', btns: [['enter', '進入', !why]] }, 'data-hd');
    h += '<div class="ax-h">用哈汀的魔法印記交換</div>' + K.matBar([MARK]);
    EXCH.forEach(function (x) { var d = DB.items[x.id]; h += K.rowHtml({ key: x.key, ico: K.itemIco(x.id), name: esc(d.n) + (x.n > 1 ? ' ×' + x.n : ''), color: '#fde68a', req: K.reqTxt(K.have(MARK), x.cost, DB.items[MARK].n), btns: [['x:' + x.key, '交換', K.have(MARK) >= x.cost]] }, 'data-hd'); });
    if (ui.err) h += '<div class="ax-err">' + esc(ui.err) + '</div>';
    K.repaint(box, h);
  };
  var renderJoe = function (div) {
    if (!div) return; K.css(); ui.err = '';
    div.innerHTML = '<div class="afk-ax"><div class="ax-lore">「老師教會我的第一件事，是知識會吃人。」</div></div>';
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
  K.addNpc(TOWN, { id: NPC_ID, n: NPC_N, title: '占卜師', type: 'quest',
    d: '哈汀的弟子之一，後來投向特羅斯的占卜師。他想知道當年說話之島地底發生了什麼事——支線「知識與背叛」與隊伍副本「哈汀的時空」。' }, '2767');
  K.hookNpc(NPC_ID, NPC_N, '占卜師', renderJoe);

  W.__afkHardin = { growthRestore:function(q){run=JSON.parse(JSON.stringify(q));lastMap=MAP;}, line: line, MAP: MAP, NPC_ID: NPC_ID, MARK: MARK, SET: SET, EXCH: EXCH, enter: enter, canEnter: canEnter, choose: choose, exchange: exchange,
    run: function () { return run; }, tick: hdTick, mod: mod, protectingClone: cloneOf, startWave: startWave, startBoss: startBoss, partyN: partyN, renderJoe: renderJoe, WAVES: WAVES };
})();

}catch(e){try{console.error("[pack] afk-hardin.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore, K = W.__afkNpcKit;
  if (T && T.register) T.register({ id: 'lorehalpas', name: '終章劇情「闇龍的低語」與闇龍哈爾巴斯', group: '遊戲內容',
    desc: '燃柳村奧拉奇里亞發派的終章 Lv85～100（5 章，獎勵闇龍獵人套裝）；火焰之影（真身）、闇龍 哈爾巴斯；反王肯恩、死亡騎士技能重做' });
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
  var NPC_ID = 'npc_orachilia', NPC_N = '奧拉奇里亞', TOWN = 'town_gludio';
  var dia = function (n) { try { var r = W.pandoraAdjustSharedDiamonds(n) || {}; return !!r.ok; } catch (e) { return false; } };

  
  var SET_TXT = '【闇龍獵人】2 件：額外傷害 +2、最大 HP +100；3 件：再 傷害減免 +2、魔防 +10；4 件：再 額外傷害 +3、額外命中 +3、最大 HP +200、魔法傷害 +2。';
  var SET = ['afk_hp_helm', 'afk_hp_gloves', 'afk_hp_boots', 'afk_hp_armor'];
  var gear = {
    afk_hp_helm: { n: '闇龍獵人的頭盔', type: 'arm', slot: 'helm', ac: 6, mr: 10, mhp: 100, hpR: 5, safe: 6, img: IC('armors/騎士面甲'), d: '光龍為追獵闇龍的人打造的頭盔。AC 6、魔防 +10、最大 HP +100、HP 自然恢復 +5。' },
    afk_hp_gloves: { n: '闇龍獵人的手套', type: 'arm', slot: 'gloves', ac: 5, extraHit: 4, extraDmg: 2, safe: 6, img: IC('armors/惡魔手套'), d: '指節嵌著龍骨的手套。AC 5、額外命中 +4、額外傷害 +2。' },
    afk_hp_boots: { n: '闇龍獵人的長靴', type: 'arm', slot: 'boots', ac: 5, er: 4, mr: 8, mhp: 80, safe: 6, img: IC('armors/影子長靴'), d: '踩過四龍巢穴的長靴。AC 5、迴避 +4、魔防 +8、最大 HP +80。' },
    afk_hp_armor: { n: '闇龍獵人的盔甲', type: 'arm', slot: 'armor', ac: 14, dr: 4, mr: 10, mhp: 150, safe: 6, img: IC('armors/鋼鐵金屬盔甲'), d: '用哈爾巴斯的逆鱗補強的鎧甲。AC 14、傷害減免 +4、魔防 +10、最大 HP +150。' },
    afk_hp_flame_cloak: { n: '火焰之影的斗篷', type: 'arm', slot: 'cloak', ac: 5, mr: 15, resFire: 30, extraDmg: 2, mdmg: 2, safe: 6, c: 'text-orange-300', img: IC('armors/冥法軍王斗篷'),
      d: '魔族之主火焰之影倒下後留下的斗篷，到現在還在悶燒。AC 5、魔防 +15、火屬性抗性 +30、額外傷害 +2、魔法傷害 +2。' },
    afk_hp_eye: { n: '闇龍之眼', type: 'acc', slot: 'ear', ac: 3, mr: 15, mhp: 150, extraDmg: 3, extraHit: 3, mdmg: 3, safe: 5, c: 'text-fuchsia-300', img: IC('accessories/不死耳環'),
      d: '哈爾巴斯失去的記憶凝成的眼睛。AC 3、魔防 +15、最大 HP +150、額外傷害 +3、額外命中 +3、魔法傷害 +3。' }
  };
  Object.keys(gear).forEach(function (id) { var g = gear[id]; g.c = g.c || 'text-indigo-300'; g.p = 100000; g.req = 'all'; if (SET.indexOf(id) >= 0) g.d += SET_TXT; L.addItem(id, g); });
  L.defineSet({ name: '闇龍獵人', ids: SET, tiers: [[2, { extraDmg: 2, mhp: 100 }], [3, { dr: 2, mr: 10 }], [4, { extraDmg: 3, extraHit: 3, mhp: 200, mdmg: 2 }]] });
  var SCALE = 'afk_hp_scale', HEART = 'afk_hp_heart', SEED = 'afk_hp_seed';
  L.addItem(SCALE, { n: '闇龍的鱗片', type: 'etc', noUse: true, c: 'text-indigo-300', img: IC('items/光明的鱗片'), d: '闇龍哈爾巴斯身上剝落的鱗片，黑得像沒有星星的夜。可以交給奧拉奇里亞交換物品；也是之後二轉裝備的材料。' });
  L.addItem(HEART, { n: '闇龍之心', type: 'etc', noUse: true, c: 'text-fuchsia-300', img: IC('items/哀石水晶'), d: '哈爾巴斯胸口那顆還在跳動的心。可以交給奧拉奇里亞做成闇龍之眼；也是之後二轉裝備的材料。' });
  L.addItem(SEED, { n: '生命之樹的種子', type: 'etc', noUse: true, c: 'text-emerald-300', img: IC('items/召喚球碎片'), d: '四龍記憶裡共同指向的種子。哈爾巴斯想要的就是它。之後二轉內容的材料。' });

  
  var mk = function (id, def, anim) { return L.addMob(id, Object.assign({ s: 'L', beh: '主動', goldMin: 0, goldMax: 0 }, def), anim); };
  mk('afk_hp_flame', { n: '火焰之影（真身）', lv: 96, boss: true, race: '惡魔', e: 'fire', hp: 400000, ac: -85, mr: 150, exp: 40000, goldMin: 20000, goldMax: 40000,
    atkSpd: 1.5, dmg: [4, 90], db: 180, hit: 130, afkHp: 'flame',
    mag: { skn: '地獄火', cd: 90, dmg: [3, 200], db: 300, ele: 'fire', alwaysHit: true }, mag2: { skn: '火焰風暴', cd: 120, chance: 0.5, dmg: [5, 80], db: 250, ele: 'fire' } }, '火焰之影');
  mk('afk_hp_halpas', { n: '闇龍 哈爾巴斯', lv: 105, boss: true, race: '龍', e: 'none', hp: 1500000, ac: -100, mr: 250, exp: 120000, goldMin: 50000, goldMax: 100000,
    atkSpd: 1.5, dmg: [5, 100], db: 280, hit: 160, afkHp: 'halpas',
    mag: { skn: '闇龍的爪擊', cd: 60, chance: 0.5, dmg: [4, 150], db: 350, ele: 'none' } }, '巴拉卡斯');
  mk('afk_hp_kenn_guard', { n: '黑騎士親衛', lv: 70, race: '黑騎士', e: 'none', s: 'S', hp: 6000, ac: -50, mr: 50, exp: 1500, atkSpd: 1.2, dmg: [3, 30], db: 40, hit: 70 }, '暗黑黑騎士');
  var BREATH = { skn: '闇之吐息', dmg: [6, 100], db: 300, ele: 'none', alwaysHit: true };
  var ECHO = [
    { skn: '闇龍・地震', dmg: [5, 90], db: 280, ele: 'earth', alwaysHit: true, from: '安塔瑞斯' },
    { skn: '闇龍・詛咒之水', dmg: [5, 90], db: 260, ele: 'water', alwaysHit: true, sec: { type: 'freeze', pbase: 120 }, from: '法利昂' },
    { skn: '闇龍・業火', dmg: [5, 100], db: 300, ele: 'fire', alwaysHit: true, from: '巴拉卡斯' },
    { skn: '闇龍・暴風', dmg: [5, 90], db: 280, ele: 'wind', alwaysHit: true, from: '林德拜爾' }
  ];
  try { [BREATH.skn].concat(ECHO.map(function (e) { return e.skn; })).forEach(function (n) { MOB_PARTY_AOE_SKILLS.add(n); }); } catch (e) {}
  var GUARDS = ['afk_ttmi_72', 'afk_ttmi_73', 'afk_ttmi_74', 'afk_ttmi_75', 'afk_ttmi_76', 'afk_ttmi_77', 'afk_ttmi_78', 'afk_ttmi_79'].filter(function (id) { return !!DB.mobs[id]; });
  var DK_SKEL = ['afk_ttmi_180', 'afk_ttmi_182'].filter(function (id) { return !!DB.mobs[id]; });
  if (!DK_SKEL.length && DB.mobs.skel_axe) DK_SKEL.push('skel_axe');
  try {
    var TTMI = {}; try { (W.AFK_TTMI_ITEMS && W.AFK_TTMI_ITEMS.items || []).forEach(function (id) { TTMI[id] = 1; }); } catch (e) {}
    var cp = function (to, from) { if (typeof MOB_DROPS !== 'undefined' && !MOB_DROPS[to] && MOB_DROPS[from]) MOB_DROPS[to] = MOB_DROPS[from].filter(function (x) { return !TTMI[x[0]]; }).map(function (x) { return x.slice(); }); };   
    cp('火焰之影（真身）', '火焰之影'); cp('闇龍 哈爾巴斯', '巴拉卡斯'); cp('黑騎士親衛', '暗黑黑騎士');
  } catch (e) {}

  
  var ARENA = {
    flame: { map: 'afk_flame_depth', n: '暗影神殿最深處', boss: 'afk_hp_flame', ch: 3, bg: 'assets/area/地監深層.jpg', desc: '暗影神殿最深處的火焰祭壇。魔族之主火焰之影在這裡指揮不死的特別部隊。' },
    halpas: { map: 'afk_halpas_nest', n: '時空裂痕－闇龍的巢', boss: 'afk_hp_halpas', ch: 4, bg: 'assets/area/1920x1080/時空裂痕戰場.jpg', desc: '時空裂痕的盡頭，被吉爾塔斯喚醒的闇龍哈爾巴斯在這裡等待生命之樹。' }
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
  var mem = function (key, id) { return { id: id, n: key + '的記憶', img: IC('items/光明的鱗片'), d: key + '身上殘留的記憶碎片，裡面一直有個聲音在呼喚：「孩子……」', need: 1, mobs: dragonNames(key) }; };
  var line = L.defineLine({
    id: 'halpas', name: '闇龍的低語', hostIds: [NPC_ID], hostN: NPC_N,
    intro: '「我的弟弟——闇龍哈爾巴斯——被吉爾塔斯喚醒了。他忘了自己是龍，只記得飢餓。他想要生命之樹……如果讓他得到，亞丁就會從地圖上消失。」',
    outro: '「哈爾巴斯沉睡了。也許有一天，他會想起自己曾經是誰……謝謝你，替我們六龍守住了這個世界。」可是樹還在變輕……吸走它的，不是他。',
    chapters: [
      { lv: 85, title: '不死的特別部隊', map: '暗影神殿 3 樓（火焰之影親衛兵）', story: '魔族之主火焰之影派出不死的特別部隊，在亞丁各地搜尋生命之樹。從親衛兵身上把他們的密令搶過來。',
        reqs: [{ id: 'afk_q_hp_order', n: '魔族的密令', img: IC('items/密封的情報書'), d: '用魔族文字寫的密令：「找到生命之樹，獻給闇龍。」', need: 6, mobs: GUARD_N }],
        rewards: { all: ['afk_hp_helm'] }, onDone: function () { if (dia(20)) sys('<span class="text-cyan-300">奧拉奇里亞另外交給你 龍之鑽石 ×20。</span>'); } },
      { lv: 88, title: '反王的密報', map: '謀叛者的低語（反王肯恩(謀叛)）', story: '是誰把哈爾巴斯復活的消息賣給了魔族？密令的筆跡指向一個你很熟悉的名字——反王肯恩。',
        reqs: [{ id: 'afk_q_hp_letter', n: '肯恩的密信', img: IC('items/古老的交易文件'), d: '肯恩寫給火焰之影的密信：「生命之樹的位置，換我的王座。」', need: 1, mobs: ['反王肯恩(謀叛)'] }],
        rewards: { all: ['afk_hp_gloves'] }, first: DB.items.afk_reverie_crystal ? [['afk_reverie_crystal', 5]] : [] },
      { lv: 91, title: '生命之樹的種子', map: '四龍巢穴（任一階）', story: '四龍的身上都留著哈爾巴斯的呼喚。把四龍的記憶帶回來，奧拉奇里亞就能找出生命之樹的種子藏在哪裡。',
        reqs: [mem('安塔瑞斯', 'afk_q_hp_m_ant'), mem('法利昂', 'afk_q_hp_m_faf'), mem('巴拉卡斯', 'afk_q_hp_m_val'), mem('林德拜爾', 'afk_q_hp_m_lin')],
        rewards: { all: ['afk_hp_boots', SEED] },
        onDone: function () { sys('<span class="text-yellow-200">奧拉奇里亞把手放在你的額頭上：「帶著我的祝福去吧——它能替你擋下一次哈爾巴斯的吞噬。」</span>'); } },
      { lv: 95, title: '火焰之影', map: '暗影神殿最深處（找奧拉奇里亞前往）', story: '火焰之影要搶在你之前把種子獻給闇龍。到暗影神殿最深處，打倒魔族之主。',
        reqs: [{ id: 'afk_q_hp_core', n: '火焰之影的核心', img: IC('items/哀石水晶'), d: '火焰之影胸口的核心，碰到的瞬間會把手燙傷。', need: 1, mobs: ['火焰之影（真身）'] }],
        rewards: { all: ['afk_hp_flame_cloak'] }, first: [['gold', 1000000]] },
      { lv: 100, title: '闇龍', map: '時空裂痕－闇龍的巢（找奧拉奇里亞前往）', story: '哈爾巴斯已經聞到了種子的味道。在時空裂痕的盡頭擋下他——不是殺死他，是讓他再一次沉睡。',
        reqs: [{ id: 'afk_q_hp_scale', n: '闇龍的逆鱗', img: IC('items/光明的鱗片'), d: '哈爾巴斯喉嚨下唯一倒長的鱗片。', need: 1, mobs: ['闇龍 哈爾巴斯'] }],
        rewards: { all: ['afk_hp_armor'] }, first: [[SCALE, 10]] }
    ]
  });
  var chState = function (i) { var p = P(); return p ? trialQStateFor(p, L.keyOf(line, i, QC(p))) : 0; };

  
  var run = null, lastMap = null;
  var partyN = function () { var p = P(); return 1 + ((p && p.allies) || []).filter(function (a) { return a && !a._downed && (a.curHp || 0) > 0; }).length; };
  var hpScale = function (k, n) { return k === 'flame' ? Math.max(0.36, (1 + 0.25 * (n - 1)) / 2.75) : Math.max(4, n) / 16; };
  var canEnter = function (k) {
    var p = P(), a = ARENA[k]; if (!p) return '請先進入遊戲。';
    if (chState(a.ch) < 1) return '先接取第 ' + (a.ch + 1) + ' 章「' + line.chapters[a.ch].title + '」。';
    return null;
  };
  var enter = function (k) {
    if (!Object.prototype.hasOwnProperty.call(ARENA, k)) return false;   
    var p = P(), a = ARENA[k], why = canEnter(k); if (!a) return false;
    if (why) { sys('<span class="text-amber-300">' + esc(NPC_N) + '：' + esc(why) + '</span>'); return false; }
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
    sys('<span class="font-bold" style="color:#fde68a">奧拉奇里亞張開光之翼，把你送到了' + a.n + '。（隊伍 ' + n + ' 人：頭目 HP ×' + run.scale.toFixed(2) + (run.bless ? '；帶著奧拉奇里亞的祝福' : '') + '）</span>');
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
  var nameOf = function (t) { return t === P() ? '你' : esc(t._allyName || '傭兵'); };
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
      sys('<span class="text-red-400 font-bold">20 分鐘過去了——哈爾巴斯咬住生命之樹的氣息，鑽進了時空的裂縫。挑戰失敗。</span>');
      leave(); return;
    }
    mobs().forEach(function (m) {
      if (!alive(m)) return;
      var hf = m.curHp / (m.hp || 1);
      
      if (m.n === '反王肯恩' && !m._hpGuard && hf <= 0.5) { m._hpGuard = true; var g = summonScaled('afk_hp_kenn_guard', 2); if (g) clog('<span class="font-bold" style="color:#a3a3a3">【黑騎士親衛】</span>反王肯恩：「親衛隊！」——' + g + ' 名黑騎士親衛衝了出來。'); }
      if (m.n === '死亡騎士' && !m._hpOath && hf <= 0.3 && DK_SKEL.length) { m._hpOath = true; var s = summonScaled(function (i) { return DK_SKEL[i % DK_SKEL.length]; }, 4); if (s) clog('<span class="font-bold" style="color:#94a3b8">【死亡騎士的誓約】</span>死亡騎士把劍插進地面——' + s + ' 隻骷髏爬了出來。'); }
      if (!m.afkHp) return;
      if (B.halted(m)) { ['_hpA', '_hpB', '_hpC', '_hpMarkAt'].forEach(function (k) { if (m[k]) m[k]++; }); return; }
      if (m._hpA == null) { m._hpA = t + 200; m._hpB = t + 180; m._hpC = t + 300; m._hpFire = t; }
      if (m.afkHp === 'flame') {
        if (t - m._hpFire >= 10) { m._hpFire = t; member().forEach(function (x) { B.hurt(x, mhpOf(x) * 0.01 * resFire(x), false); }); }
        [0.8, 0.6, 0.4, 0.2].forEach(function (th, k) {
          var f = '_hpG' + k; if (m[f] || hf > th) return; m[f] = true;
          var got = summonScaled(function () { return GUARDS[Math.floor(Math.random() * GUARDS.length)]; }, 4, 3 * (run ? run.scale : 1));
          if (got) clog('<span class="font-bold" style="color:#fb923c">【親衛隊召集】</span>火焰之影召喚了 ' + got + ' 名親衛兵。');
        });
        if (!m._hpMark && t >= m._hpA) {
          m._hpA = t + 200; var ms = member().slice().sort(function () { return Math.random() - 0.5; }).slice(0, 2);
          if (ms.length) { m._hpMark = ms; m._hpMarkAt = t + 30; clog('<span class="font-bold" style="color:#ef4444">【煉獄火柱】</span>火焰之影標記了' + ms.map(nameOf).join('、') + '——3 秒後爆炸，傷害由全隊分攤。'); }
        }
        if (m._hpMark && t >= m._hpMarkAt) {
          var tot = m._hpMark.reduce(function (s, x) { return s + mhpOf(x) * 0.3; }, 0), all = member(); m._hpMark = null;
          if (all.length) { var each = tot / all.length; all.forEach(function (x) { B.hurt(x, each * resFire(x), false); }); clog('<span class="font-bold" style="color:#ef4444">【煉獄火柱】</span>火柱炸開——全隊各分攤 ' + Math.round(each) + ' 點傷害。'); }
        }
        if (!m._hpUndying && hf <= 0.1) { m._hpUndying = t + 200; m._hpRegen = t; clog('<span class="font-bold" style="color:#fbbf24">【不死之焰】</span>火焰之影燃起不死之焰——20 秒內每秒回復 1% HP，要在火熄滅前打倒他！'); }
        if (m._hpUndying && t < m._hpUndying && t - m._hpRegen >= 10) { m._hpRegen = t; m.curHp = Math.min(m.hp, m.curHp + Math.round(m.hp * 0.01)); }
      } else if (m.afkHp === 'halpas') {
        var phase = hf > 0.7 ? 1 : hf > 0.35 ? 2 : 3;
        if (phase !== m._hpPhase) { m._hpPhase = phase; clog(['', '', '<span class="font-bold" style="color:#a78bfa">【記憶的回音】</span>哈爾巴斯的眼睛裡閃過四種顏色——他開始借用兄姊們的招式。', '<span class="font-bold" style="color:#e879f9">【生命之樹的飢渴】</span>哈爾巴斯張開大口，空氣開始被吸進他的喉嚨。'][phase]); }
        if (phase === 1 && t >= m._hpB) { m._hpB = t + 180; clog('<span class="font-bold" style="color:#818cf8">【闇之吐息】</span>哈爾巴斯吐出漆黑的龍息。'); cast(m, BREATH); }
        if (phase === 2 && t >= m._hpB) { m._hpB = t + 200; var e = ECHO[(m._hpEcho = ((m._hpEcho == null ? -1 : m._hpEcho) + 1) % ECHO.length)]; clog('<span class="font-bold" style="color:#a78bfa">【記憶的回音】</span>哈爾巴斯想起了' + e.from + '——' + e.skn.split('・')[1] + '！'); cast(m, e); }
        if (phase === 3 && t >= m._hpC) {
          m._hpC = t + 300;
          if (run && run.bless > 0) { run.bless--; clog('<span class="font-bold" style="color:#fde68a">【奧拉奇里亞的祝福】</span>一道金光擋在隊伍前面——吞噬被擋下了。', 'player'); }
          else {
            var sum = 0; member().forEach(function (x) { sum += B.hurt(x, mhpOf(x) * 0.1); });
            var heal = Math.min(Math.round(m.hp * 0.03), sum * 10); m.curHp = Math.min(m.hp, m.curHp + heal);
            clog('<span class="font-bold" style="color:#e879f9">【吞噬】</span>哈爾巴斯吸走了全隊 10% 的生命（回復 ' + heal.toLocaleString() + ' HP）。');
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
        if (t && t.n === '反王肯恩' && alive(t)) {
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
            if (Math.random() < 0.02) { gainItem('afk_hp_flame_cloak', 1, true); got.push('<span class="text-orange-300 font-bold">火焰之影的斗篷</span>'); }
            p.afkHpStats = p.afkHpStats || {}; p.afkHpStats.flame = (p.afkHpStats.flame || 0) + 1;
            sys('<span class="text-yellow-300 font-bold">🏆 火焰之影的身軀崩成了灰燼。</span>' + (got.length ? '你得到了：' + got.join('、') + '。' : ''));
          } else {
            p.afkHpStats = p.afkHpStats || {}; p.afkHpStats.halpas = (p.afkHpStats.halpas || 0) + 1;
            if (p._afkHpDay !== dayKey()) {
              p._afkHpDay = dayKey(); var s = 3 + Math.floor(Math.random() * 3); gainItem(SCALE, s, true); got.push(DB.items[SCALE].n + ' ×' + s);
              if (Math.random() < 0.1) { gainItem(HEART, 1, true); got.push('<span class="text-fuchsia-300 font-bold">' + DB.items[HEART].n + '</span>'); }
            }
            sys('<span class="text-yellow-300 font-bold">🏆 哈爾巴斯發出一聲長長的龍吟，閉上了眼睛——他又沉睡了。</span>' + (got.length ? '你得到了：' + got.join('、') + '。' : '（今天的鱗片已經領過了）'));
          }
          leave();
        }
      } catch (e) { console.warn('[AFK-halpas] kill', e); }
      return r;
    };
  }

  
  var EXCH = [
    { key: 'dia', n: '龍之鑽石 ×10', cost: 5, give: function () { return dia(10) ? null : '龍之鑽石帳戶暫時無法使用。'; } },
    { key: 'helm', id: 'afk_hp_helm', cost: 8 }, { key: 'gloves', id: 'afk_hp_gloves', cost: 8 }, { key: 'boots', id: 'afk_hp_boots', cost: 8 }, { key: 'armor', id: 'afk_hp_armor', cost: 12 },
    { key: 'eye', id: 'afk_hp_eye', cost: 20, heart: 1 }
  ];
  var exchange = function (key) {
    var x = EXCH.filter(function (e) { return e.key === key; })[0]; if (!x) return '沒有這個選項。';
    if (K.have(SCALE) < x.cost) return DB.items[SCALE].n + '不夠（需要 ' + x.cost + '）。';
    if (x.heart && K.have(HEART) < x.heart) return '需要' + DB.items[HEART].n + '。';
    if (x.give) { var err = x.give(); if (err) return err; }
    K.take(SCALE, x.cost); if (x.heart) K.take(HEART, x.heart);
    if (x.id) gainItem(x.id, 1, true);
    sys('<span class="text-indigo-300">' + esc(NPC_N) + '收下 ' + x.cost + ' 片' + esc(DB.items[SCALE].n) + (x.heart ? '與' + esc(DB.items[HEART].n) : '') + '，交給你 ' + esc(x.id ? DB.items[x.id].n : x.n) + '。</span>');
    try { renderTabs(true); saveGame(); } catch (e) {}
    return null;
  };
  var ui = { err: '' };
  var paint = function (div) {
    var box = div.querySelector('#afk-hp-panel'); if (!box) return;
    var p = P(); if (!p) return;
    var st = p.afkHpStats || {}, today = p._afkHpDay === dayKey();
    var h = '<div class="ax-h">闇龍的低語・挑戰</div>';
    h += K.rowHtml({ key: 'flame', name: '前往暗影神殿最深處（火焰之影（真身））', color: '#fdba74',
      desc: 'Lv96、HP 40 萬（以 8 人隊為準，人少會變少）。業火領域、親衛隊召集、煉獄火柱、不死之焰。次數不限。打倒 ' + (st.flame || 0) + ' 次。', why: canEnter('flame') || '', btns: [['go:flame', '前往', !canEnter('flame')]] }, 'data-hp');
    h += K.rowHtml({ key: 'halpas', name: '前往時空裂痕－闇龍的巢（闇龍 哈爾巴斯）', color: '#c4b5fd',
      desc: 'Lv105、HP 150 萬 ×（隊伍人數 ÷ 16，最少 4 人份）、20 分鐘限時。闇之吐息 → 四龍的招式 → 吞噬。完成第 3 章的人帶著奧拉奇里亞的祝福（擋一次吞噬）。次數不限；每天第一次打倒給闇龍的鱗片。打倒 ' + (st.halpas || 0) + ' 次，今天的鱗片：' + (today ? '已領' : '還沒領') + '。',
      why: canEnter('halpas') || '', btns: [['go:halpas', '前往', !canEnter('halpas')]] }, 'data-hp');
    h += '<div class="ax-h">用闇龍的鱗片交換</div>' + K.matBar([SCALE, HEART]);
    EXCH.forEach(function (x) {
      var ok = K.have(SCALE) >= x.cost && (!x.heart || K.have(HEART) >= x.heart);
      h += K.rowHtml({ key: x.key, ico: x.id ? K.itemIco(x.id) : '', name: esc(x.id ? DB.items[x.id].n : x.n), color: '#c7d2fe',
        req: K.reqTxt(K.have(SCALE), x.cost, DB.items[SCALE].n) + (x.heart ? '　' + K.reqTxt(K.have(HEART), x.heart, DB.items[HEART].n) : ''), btns: [['x:' + x.key, '交換', ok]] }, 'data-hp');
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
    senis: { tog: 'wesenis', n: '魔女賽尼斯「血的誓約詛咒」', who: 'knight', whoN: '騎士', badge: '☠ 血的誓約詛咒', color: '#93c5fd',
      desc: '隊伍裡有騎士時，野外／地監／傲慢之塔每次出怪 5% 被魔女賽尼斯的詛咒追上 10 分鐘：詛咒的媒介活著時每分鐘最大 HP −5%，打倒媒介才解除' },
    slayer: { tog: 'weslayer', n: '暗殺軍王史雷佛「暗殺軍團的刺殺令」', who: 'dark', whoN: '黑暗妖精', badge: '🗡 暗殺軍團的刺殺令', color: '#c4b5fd',
      desc: '隊伍裡有黑暗妖精時，每次出怪 5% 被暗殺軍王史雷佛追殺 10 分鐘：隱身、偷襲、中毒，HP 一半會遁走、換地圖再來' },
    dragon: { tog: 'wedragon', n: '魔族的獵龍隊', who: 'dragon', whoN: '龍騎士', badge: '🐉 魔族的獵龍隊', color: '#fdba74',
      desc: '隊伍裡有龍騎士時，每次出怪 5% 被火焰之影的獵龍隊（隊長＋3 名隊員）追殺 10 分鐘：隊長活著時隊員很硬，要先打掉隊長' },
    kenn: { tog: 'wekenn', n: '反王肯恩「篡位者的懸賞」', who: 'lord', whoN: '城主', badge: '👑 篡位者的懸賞', color: '#fca5a5',
      desc: '你的血盟有城堡時，每次出怪 5% 被反王肯恩派來的刺客追殺 10 分鐘：懸賞令標記城主，打倒刺客頭目另得懸賞金' },
    winter: { tog: 'wewinter', n: '冰之女王「寒冬」', who: 'all', whoN: '全隊', badge: '❄ 寒冬', color: '#7dd3fc',
      desc: '不挑職業，每次出怪 5% 冰之女王帶著侍女降下寒冬 10 分鐘：全隊攻擊變慢、每 10 秒凍傷，先打倒侍女能減輕，打倒女王寒冬就結束' }
  };
  var IDS = Object.keys(EV);
  IDS.forEach(function (id) { var e = EV[id]; if (T && T.register) T.register({ id: e.tog, name: '世界事件：' + e.n, group: '遊戲內容', desc: e.desc }); });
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
    return L.addMob(id, Object.assign(base, { s: 'L', beh: '主動', lv: REF }, def), anim);
  };
  mk('afk_we_senis', { n: '魔女賽尼斯（血的誓約）', boss: true, race: '人形', e: 'water', hp: 26000, ac: -60, mr: 90, exp: 5200, goldMin: 4000, goldMax: 9000, atkSpd: 2.5, dmg: [2, 25], db: 30, hit: 70, afkWe: 'senis',
    mag: { skn: '誓約的冰雪颶風', cd: 90, dmg: [4, 40], db: 120, ele: 'water', alwaysHit: true, sec: { type: 'freeze', pbase: 100 } },
    mag2: { skn: '血的誓約', cd: 60, chance: 0.5, dmg: [3, 50], db: 140, ele: 'none', alwaysHit: true } }, '魔女賽尼斯');
  mk('afk_we_medium', { n: '詛咒的媒介', race: '不死', e: 'none', hp: 2600, ac: -40, mr: 60, exp: 400, atkSpd: 30, dmg: [1, 2], db: 0, hit: 0, afkWe: 'senis', weMedium: true }, '受詛咒的艾爾摩法師');
  mk('afk_we_slayer', { n: '暗殺軍王史雷佛（刺殺令）', boss: true, race: '拉斯塔巴德', e: 'none', hp: 24000, ac: -71, mr: 75, exp: 3722, goldMin: 1250, goldMax: 4000, atkSpd: 1, dmg: [3, 41], db: 62, hit: 89, afkWe: 'slayer',
    mag: { skn: '放射斬', cd: 50, chance: 0.2, dmg: [4, 114], db: 230, ele: 'none', alwaysHit: true },
    mag2: { skn: '暗殺毒刃', cd: 80, chance: 0.5, type: 'poison', pbase: 250, d: 40, tick: 3, dur: 12 } }, '暗殺軍王史雷佛', 'de_king_slayer');
  mk('afk_we_huntcap', { n: '魔族獵龍隊長', boss: true, race: '不死', e: 'fire', hp: 16000, ac: -70, mr: 100, exp: 4226, goldMin: 1500, goldMax: 3000, atkSpd: 1.5, dmg: [3, 68], db: 52, hit: 84, afkWe: 'dragon',
    mag: { skn: '地裂術', cd: 70, dmg: [4, 100], db: 52, ele: 'earth', alwaysHit: true } }, '火焰之影親衛隊(巴風特)', 'flameshadow_guard_baphomet');
  mk('afk_we_hunter', { n: '魔族獵龍隊員', race: '不死', e: 'fire', hp: 5000, ac: -66, mr: 97, exp: 1200, atkSpd: 2, dmg: [3, 60], db: 45, hit: 78, afkWe: 'dragon', weMinion: true,
    mag: { skn: '地裂術', cd: 70, dmg: [4, 80], db: 45, ele: 'earth', alwaysHit: true } }, '火焰之影親衛兵(小惡魔)', 'afk_ttmi_72');
  mk('afk_we_kenncap', { n: '篡位者的刺客頭目', boss: true, race: '人形', e: 'none', hp: 22000, ac: -78, mr: 50, exp: 5000, goldMin: 3000, goldMax: 6000, atkSpd: 1, dmg: [3, 40], db: 45, hit: 90, afkWe: 'kenn',
    mag: { skn: '劍氣斬', cd: 60, chance: 0.3, dmg: [4, 40], db: 80, ele: 'none', alwaysHit: true } }, '暗殺軍王史雷佛');
  mk('afk_we_assassin', { n: '篡位者的刺客', race: '人形', e: 'none', hp: 4000, ac: -58, mr: 70, exp: 900, atkSpd: 1.6, dmg: [2, 60], db: 38, hit: 70, afkWe: 'kenn', weMinion: true }, '魔族暗殺團', 'demon_assassin');
  mk('afk_we_icequeen', { n: '冰之女王（寒冬）', boss: true, race: '精靈', e: 'water', hp: 28000, ac: -65, mr: 110, exp: 5600, goldMin: 4000, goldMax: 9000, atkSpd: 2, dmg: [3, 30], db: 35, hit: 75, afkWe: 'winter',
    mag: { skn: '寒冬的暴風雪', cd: 80, dmg: [4, 45], db: 110, ele: 'water', alwaysHit: true },
    mag2: { skn: '冰之女王的吐息', cd: 120, chance: 0.5, dmg: [3, 40], db: 90, ele: 'water', alwaysHit: true, sec: { type: 'freeze', pbase: 100 } } }, '冰之女王', 'ice_queen');
  mk('afk_we_icemaid', { n: '冰之女王的侍女（寒冬）', race: '精靈', e: 'water', hp: 4500, ac: -55, mr: 80, exp: 900, atkSpd: 2, dmg: [2, 40], db: 25, hit: 65, afkWe: 'winter', weMinion: true, weMaid: true,
    mag: { skn: '冰錐', cd: 60, chance: 0.4, dmg: [3, 30], db: 40, ele: 'water', alwaysHit: true } }, '冰之女王侍女', 'ice_maid');
  try { MOB_PARTY_AOE_SKILLS.add('誓約的冰雪颶風'); MOB_PARTY_AOE_SKILLS.add('寒冬的暴風雪'); } catch (e) {}
  var BOSS = { senis: 'afk_we_senis', slayer: 'afk_we_slayer', dragon: 'afk_we_huntcap', kenn: 'afk_we_kenncap', winter: 'afk_we_icequeen' };
  var MINIONS = { senis: [['afk_we_medium', 2]], slayer: [], dragon: [['afk_we_hunter', 3]], kenn: [['afk_we_assassin', 2]], winter: [['afk_we_icemaid', 2]] };
  try {
    var TTMI = {}; ((W.AFK_TTMI_ITEMS && W.AFK_TTMI_ITEMS.items) || []).forEach(function (id) { TTMI[id] = 1; });
    var cp = function (to, from) { if (typeof MOB_DROPS !== 'undefined' && !MOB_DROPS[to] && MOB_DROPS[from]) MOB_DROPS[to] = MOB_DROPS[from].filter(function (x) { return !TTMI[x[0]]; }).map(function (x) { return x.slice(); }); };
    cp('魔女賽尼斯（血的誓約）', '賽尼斯(首領)'); cp('暗殺軍王史雷佛（刺殺令）', '暗殺軍王史雷佛'); cp('魔族獵龍隊長', '火焰之影親衛隊(巴風特)'); cp('篡位者的刺客頭目', '反王肯恩'); cp('冰之女王（寒冬）', '冰之女王');
  } catch (e) {}

  
  var BAG = 'afk_we_bag';
  L.addItem(BAG, { n: '世界事件的戰利品袋', type: 'misc', eff: 'afk_we_bag', c: 'text-amber-300', img: IC('items/戰士的印記(亡命之徒)'), p: 0, afkWeBag: true,    
    d: '打倒世界事件頭目得到的袋子。打開隨機得到：魔法結晶體 30～60（60%）、祝福的 對盔甲施法的卷軸（20%）、祝福的 對武器施法的卷軸（15%）、龍之鑽石 ×5（5%）。' });
  var CRYSTAL = function () { try { return W.AFK_TTMI_ITEMS.resolve(7102); } catch (e) { return null; } };
  var openBag = function (it) {
    var p = P(); if (!p || !it) return;
    if ((Number(it.cnt) || 1) > 1) it.cnt = (Number(it.cnt) || 1) - 1; else p.inv.splice(p.inv.indexOf(it), 1);
    var r = Math.random(), got = '';
    if (r < 0.6 && CRYSTAL() && DB.items[CRYSTAL()]) { var n = rint(30, 60); gainItem(CRYSTAL(), n, true, true); got = DB.items[CRYSTAL()].n + ' ×' + n; }
    else if (r < 0.8) { gainItem('scroll_armor_b', 1, true, true); got = DB.items.scroll_armor_b.n; }
    else if (r < 0.95) { gainItem('scroll_weapon_b', 1, true, true); got = DB.items.scroll_weapon_b.n; }
    else { var ok = false; try { ok = !!(W.pandoraAdjustSharedDiamonds(5) || {}).ok; } catch (e) {} if (ok) got = '龍之鑽石 ×5'; else { gainItem('scroll_weapon_b', 1, true, true); got = DB.items.scroll_weapon_b.n; } }
    sys('<span class="text-amber-300">打開世界事件的戰利品袋：' + got + '</span>');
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
  var nameOf = function (t) { return t === P() ? '你' : esc(t._allyName || t.name || '傭兵'); };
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
      senis: { kill: '魔女賽尼斯的身影碎成了冰屑——誓約騎士的詛咒，這一次被你斬斷了。', fail: '賽尼斯輕聲笑了：「誓約，就是要流盡最後一滴血。」她消失在霧裡。', time: '十分鐘過去，賽尼斯的詛咒慢慢散去了。' },
      slayer: { kill: '暗殺軍王史雷佛倒下了，刺殺令在火光裡燒成灰。', fail: '史雷佛收起短刀：「叛徒，就該是這個下場。」', time: '史雷佛的氣息消失了——他還會再來。' },
      dragon: { kill: '獵龍隊長倒下，剩下的隊員四散逃走。', fail: '獵龍隊帶著勝利的號角離開了。', time: '獵龍隊吹響撤退的號角，消失在地平線。' },
      kenn: { kill: '刺客頭目倒下了，你從他懷裡搜出反王親筆的懸賞令。', fail: '刺客們帶著你的消息回去領賞了。', time: '刺客們沒等到機會，退回了陰影裡。' },
      winter: { kill: '冰之女王碎成了滿地冰晶，寒冬退去，陽光照了下來。', fail: '冰之女王俯視著凍僵的隊伍：「在永恆的冬天裡安睡吧。」', time: '風雪漸漸停了，冰之女王回到了她的城堡。' }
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
      senis: '☠ 冰冷的霧氣湧了上來——魔女賽尼斯找到了誓約騎士的後代。血的誓約詛咒！',
      slayer: '🗡 一把短刀從背後抵住了黑暗妖精的喉嚨——暗殺軍團的刺殺令已經發出！',
      dragon: '🐉 地平線上響起號角——火焰之影的獵龍隊盯上了龍騎士！',
      kenn: '👑 「城主的頭，值一座城。」——反王肯恩派來的刺客找上門了！',
      winter: '❄ 氣溫驟降，風雪從四面八方捲來——冰之女王降臨，寒冬開始了！'
    }[id];
    placeGroup(Lv, null, idx);
    sys('<span class="font-bold" style="color:' + EV[id].color + ';text-shadow:0 0 8px #000">' + intro + '</span><span class="text-slate-300">（Lv' + Lv + '，10 分鐘內換地圖也會追來）</span>');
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
      if (!meds.length && act.curse > 0) { act.curse = 0; curseApply(); clog('<span class="font-bold" style="color:#86efac">【詛咒的媒介】</span>媒介全部碎裂——血的誓約詛咒解除了（最大 HP 恢復）。', 'player'); }
      if (meds.length && t >= act.curseAt) { act.curseAt = t + 600; if (act.curse < 8) { act.curse++; curseApply(); clog('<span class="font-bold" style="color:#93c5fd">【血的誓約詛咒】</span>媒介發出低語——全隊最大 HP −' + (act.curse * 5) + '%（打倒詛咒的媒介才能解除）。'); } }
      if (!meds.length && t >= act.mediumAt) { act.mediumAt = t + 1200; var n = placeMinions('senis', act.L); if (n) clog('<span class="font-bold" style="color:#93c5fd">【詛咒的媒介】</span>賽尼斯又召喚了 ' + n + ' 個詛咒的媒介。'); }
      if (t >= act.freezeAt) { act.freezeAt = t + 300; var ks = targets('senis', true); if (ks.length) { var k = ks[Math.floor(Math.random() * ks.length)]; freeze(b, k, '誓約的冰封'); clog('<span class="font-bold" style="color:#93c5fd">【誓約的冰封】</span>賽尼斯指向 ' + nameOf(k) + '——冰封 3 秒。'); } }
    } else if (id === 'slayer') {
      if (!act.fled && frac <= 0.5) {
        act.fled = true; act.hpFrac = frac;
        onField().forEach(function (x) { mapState.mobs[x[1]] = null; });
        try { if (!S().ff) renderMobs(); } catch (e) {}
        clog('<span class="font-bold" style="color:#c4b5fd">【遁走】</span>史雷佛化成一道黑影消失了——換一張地圖，他會再追上來。');
        return;
      }
      if (t >= act.stealthAt && !(b._weStealth > t)) { act.stealthAt = t + 300; b._weStealth = t + 50; clog('<span class="font-bold" style="color:#c4b5fd">【隱身】</span>史雷佛融進了陰影——5 秒內打不到他，接下來的第一擊會很痛。'); }
      if (b._weStealth && t >= b._weStealth) { b._weStealth = 0; act.ambush = true; }
    } else if (id === 'dragon') {
      if (t >= act.callAt) { act.callAt = t + 200; act.callUntil = t + 50; clog('<span class="font-bold" style="color:#fdba74">【獵龍號令】</span>隊長吹響號角——5 秒內獵龍隊對龍騎士的傷害 +50%！'); }
    } else if (id === 'winter') {
      var maids = onField('Maid'), lvl = maids.length ? 2 : 1;
      if (act.chill !== lvl) { var was = act.chill; act.chill = lvl; curseApply(); if (was === 2 && lvl === 1) clog('<span class="font-bold" style="color:#86efac">【寒冬】</span>侍女倒下了，風雪變小了一些（攻擊速度 −20%、凍傷 2%）。', 'player'); }
      if (t >= act.frostAt) {
        act.frostAt = t + 100;
        party().forEach(function (m) { if (!m || m.dead || m._downed) return; var mx = m === P() ? (m.mhp || 1) : (m.mhp || m.curHp || 1); L.boss.hurt(m, mx * 0.02 * lvl, true, b); });
        if (t % 300 < 100) clog('<span class="font-bold" style="color:#7dd3fc">【凍傷】</span>寒風割過皮膚——全隊受到最大 HP ' + (2 * lvl) + '% 的傷害。');
      }
      if (t >= act.freezeAt) { act.freezeAt = t + 300; var all = targets('winter', true); if (all.length) { var k2 = all[Math.floor(Math.random() * all.length)]; freeze(b, k2, '女王的冰封'); clog('<span class="font-bold" style="color:#7dd3fc">【女王的冰封】</span>冰之女王指向 ' + nameOf(k2) + '——冰封 3 秒。'); } }
      if (!maids.length && t >= act.maidAt) { act.maidAt = t + 1200; var n2 = placeMinions('winter', act.L); if (n2) clog('<span class="font-bold" style="color:#7dd3fc">【寒冬】</span>冰之女王又喚來了 ' + n2 + ' 名侍女——風雪變大了。'); }
      else if (maids.length) act.maidAt = Math.max(act.maidAt, t + 1200);
    } else if (id === 'kenn') {
      if (act.mark && t >= act.mark.end) {
        var mk2 = act.mark; act.mark = null; var p = P();
        if (mk2.hp0 - b.curHp >= b.hp * 0.05) clog('<span class="font-bold" style="color:#86efac">【懸賞令】</span>猛攻逼退了刺客頭目——懸賞令被打斷！', 'player');
        else if (p && !p.dead) { clog('<span class="font-bold" style="color:#ef4444">【懸賞令】</span>刺客頭目的刀落下——你受到重創！'); L.boss.hurt(p, (p.mhp || 1) * 0.3, true, b); }
      } else if (!act.mark && t >= act.markAt) {
        act.markAt = t + 450; act.mark = { end: t + 50, hp0: b.curHp };
        clog('<span class="font-bold" style="color:#ef4444">【懸賞令】</span>刺客頭目盯上了城主：「你的頭值一座城。」（5 秒內打掉他 5% HP 可以打斷）');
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
    else if (act.map !== cur) { act.map = cur; act.wait = tk() + rint(200, 400); sys('<span style="color:' + EV[act.id].color + '">' + EV[act.id].badge.split(' ')[0] + ' 他們正在追過來……</span>'); }
    else if (act.wait && tk() >= act.wait) {
      act.wait = 0; act.fled = act.id === 'slayer' ? act.fled : false;
      var nb = placeGroup(levelFor(cur), act.hpFrac);
      if (nb) { act.L = nb._weL; act.ambush = true; clog('<span class="font-bold" style="color:' + EV[act.id].color + '">' + EV[act.id].badge.split(' ')[0] + ' 追上來了！</span>'); }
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
          if (act.id === 'kenn') { var g = (m._weL || 30) * 2000, p = P(); p.gold = (Number(p.gold) || 0) + g; got.push('懸賞金 ' + g.toLocaleString() + ' 金幣'); }
          if (got.length) sys('<span class="text-amber-300">' + esc(m.n) + ' 留下了：' + got.join('、') + '</span>');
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
  if (T && T.register) T.register({ id: 'ghostship', name: '幽靈船出航（說話之島，每小時）', group: '遊戲內容',
    desc: '每個整點幽靈船靠上說話之島港口，3 分鐘內可以登船、15 分鐘後沉船；甲板上打倒 30 名船員，幽靈船長現身，打倒得到幽靈船的寶藏' });
  if (T && !T.enabled('ghostship')) return;
  if (!L || !K || typeof DB === 'undefined' || !DB.maps || !DB.mobs) return;

  var MAP = 'afk_ghostship', MAP_N = '幽靈船－甲板', TOWN = 'town_talking', NPC_ID = 'afk_npc_ghostship', NPC_N = '幽靈船的引路人';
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
    return L.addMob(id, Object.assign(base, { s: 'M', beh: '主動', lv: REF, afkGs: true }, def), anim);
  };
  mk('afk_gs_skel', { n: '幽靈船的海賊骷髏', race: '不死', e: 'water', hp: 2400, ac: -45, mr: 50, exp: 700, goldMin: 200, goldMax: 400, atkSpd: 1.6, dmg: [2, 40], db: 22, hit: 60 }, '海賊骷髏', 'pirate_skeleton');
  mk('afk_gs_blade', { n: '幽靈船的骷髏刀手', race: '不死', e: 'water', hp: 2800, ac: -50, mr: 55, exp: 800, goldMin: 220, goldMax: 450, atkSpd: 1.4, dmg: [2, 46], db: 26, hit: 66 }, '海賊骷髏刀手', 'pirate_skelblade');
  mk('afk_gs_zombie', { n: '船舶之墓的溺死者', race: '不死', e: 'water', hp: 3200, ac: -40, mr: 60, exp: 850, goldMin: 200, goldMax: 400, atkSpd: 2, dmg: [3, 36], db: 20, hit: 56,
    mag: { skn: '海水的詛咒', cd: 80, chance: 0.3, dmg: [3, 30], db: 40, ele: 'water', alwaysHit: true } }, '船舶之墓殭屍(男)');
  mk('afk_gs_sailor', { n: '溺死的水手', race: '不死', e: 'water', hp: 1800, ac: -40, mr: 40, exp: 300, atkSpd: 1.6, dmg: [2, 34], db: 18, hit: 58 }, '船舶之墓殭屍(女)');
  mk('afk_gs_captain', { n: '幽靈船長', boss: true, s: 'L', race: '不死', e: 'water', hp: 30000, ac: -70, mr: 100, exp: 6000, goldMin: 5000, goldMax: 10000, atkSpd: 1.5, dmg: [3, 60], db: 50, hit: 85,
    mag: { skn: '幽靈砲擊', cd: 150, dmg: [4, 50], db: 120, ele: 'water', alwaysHit: true } }, '德雷克', 'pirate_drake');
  try { MOB_PARTY_AOE_SKILLS.add('幽靈砲擊'); } catch (e) {}
  var CREW = ['afk_gs_skel', 'afk_gs_blade', 'afk_gs_zombie'];
  try {
    var TTMI = {}; ((W.AFK_TTMI_ITEMS && W.AFK_TTMI_ITEMS.items) || []).forEach(function (id) { TTMI[id] = 1; });
    var cp = function (to, from) { if (typeof MOB_DROPS !== 'undefined' && !MOB_DROPS[to] && MOB_DROPS[from]) MOB_DROPS[to] = MOB_DROPS[from].filter(function (x) { return !TTMI[x[0]]; }).map(function (x) { return x.slice(); }); };
    cp('幽靈船長', '德雷克'); cp('幽靈船的海賊骷髏', '海賊骷髏'); cp('幽靈船的骷髏刀手', '海賊骷髏刀手');
  } catch (e) {}

  
  DB.maps[MAP] = CREW.concat(['afk_gs_captain']);
  try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/1920x1080/海賊島.jpg'; } catch (e) {}
  try { if (typeof MAP_DESC !== 'undefined' && !MAP_DESC[MAP]) MAP_DESC[MAP] = '每個整點從霧裡駛進說話之島港口的幽靈船。甲板上的船員早就不是活人了。'; } catch (e) {}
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
    var p = P(); if (!p) return '請先進入遊戲。';
    if (p.classicMode) return '經典模式沒有幽靈船。';   
    if ((Number(p.lv) || 1) < LV_MIN) return '需要 Lv' + LV_MIN + '。';
    if (p.dead) return '先復活再登船。';
    if (!docked()) return '幽靈船還沒靠岸。下一班 ' + hhmm(nextDock()) + '（' + mmss(nextDock() - now()) + ' 後）。';
    return null;
  };
  var board = function () {
    var p = P(), why = canBoard(); if (why) { sys('<span class="text-amber-300">' + esc(NPC_N) + '：' + esc(why) + '</span>'); return false; }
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
    sys('<span class="font-bold" style="color:#5eead4">⛵ 你踏上濕滑的甲板，身後的跳板沉進了霧裡——幽靈船出航了。</span><span class="text-slate-300">（Lv' + run.L + '；打倒 ' + NEED + ' 名船員，幽靈船長就會現身；' + hhmm(sl + VOYAGE) + ' 船會沉回霧裡）</span>');
    try { if (typeof _vfxClearAll === 'function') _vfxClearAll(); } catch (e) {}
    try { if (typeof auditReset === 'function') auditReset(); } catch (e) {}
    showBattle();
    return true;
  };
  var leave = function (why) {
    if (typeof mapState === 'undefined' || mapState.current !== MAP) { run = null; return; }
    var p = P();
    sys(why === 'sink' ? '<span class="font-bold" style="color:#5eead4">⛵ 霧越來越濃，幽靈船慢慢沉了下去——等你回過神來，已經站在說話之島的港口。</span>'
      : '<span class="font-bold" style="color:#5eead4">⛵ 你回到了說話之島的港口。</span>');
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
          sys('<span class="font-bold" style="color:#5eead4;text-shadow:0 0 8px #000">⛵ 船艙的門被一腳踹開——「誰准你們上我的船？」幽靈船長現身了！</span>');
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
    var g = (m._gsL || run.L) * 1500; p.gold = (Number(p.gold) || 0) + g; got.push(g.toLocaleString() + ' 金幣');
    if (Math.random() < 0.3) { var sc = Math.random() < 0.5 ? 'scroll_armor_b' : 'scroll_weapon_b'; if (DB.items[sc]) { gainItem(sc, 1, true, true); got.push(DB.items[sc].n); } }
    if (Math.random() < 0.05) { var ok = false; try { ok = !!(W.pandoraAdjustSharedDiamonds(5) || {}).ok; } catch (e) {} if (ok) got.push('龍之鑽石 ×5'); }
    sys('<span class="text-amber-300">⛵ 船長的寶箱裡有：' + got.join('、') + '</span>');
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
            sys('<span class="font-bold" style="color:#fde68a">⛵ 幽靈船長跪倒在甲板上，化成一灘海水。船身開始傾斜——這艘船撐不了多久了。</span>');
            treasure(m);
          } else if (!m._gsSummon) {
            run.kills++; st.kills = (st.kills || 0) + 1;
            if (run.captain === 0 && (run.kills === 10 || run.kills === 20)) clog('<span style="color:#5eead4">⛵ 船艙深處傳來沉重的腳步聲……（船員 ' + run.kills + '／' + NEED + '）</span>');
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
    if (t >= run.cannonAt) { run.cannonAt = t + 150; clog('<span class="font-bold" style="color:#5eead4">【幽靈砲擊】</span>船舷的砲口一齊噴出冰冷的海水！'); cast(c, c.mag); }
    if (t >= run.callAt) {
      run.callAt = t + 250; var n = 0;
      for (var i = 0; i < mapState.mobs.length && n < 2; i++) { var x = mapState.mobs[i]; if (!x || x._dead) { place(i, 'afk_gs_sailor', { _gsSummon: true }); n++; } }
      if (n) { clog('<span class="font-bold" style="color:#5eead4">【深海的召喚】</span>船長敲響船鐘，' + n + ' 名溺死的水手從海裡爬上甲板。'); try { if (!S().ff) renderMobs(); } catch (e) {} }
    }
    if (!run.curseOn && c.curHp <= c.hp * 0.5) { run.curseOn = true; run.curseAt = t + 100; clog('<span class="font-bold" style="color:#ef4444">【沉船的詛咒】</span>「這艘船沉了一百年，你們也一起下來吧！」——全隊每 10 秒受到最大 HP 3% 的傷害。'); }
    if (run.curseOn && t >= run.curseAt) { run.curseAt = t + 100; B.party().forEach(function (m) { if (!m || m.dead || m._downed) return; var mx = m === P() ? (m.mhp || 1) : (m.mhp || m.curHp || 1); B.hurt(m, mx * 0.03); }); }
  };

  
  var lastNote = 0;
  var badge = function () {
    try {
      var el = document.getElementById('afk-gs-badge'), p = P(), t = now(), txt = '';
      var onShip = typeof mapState !== 'undefined' && mapState.current === MAP;
      if (p && onShip && sailing(t)) txt = '⛵ 幽靈船 ' + mmss(slot(t) + VOYAGE - t) + (run && run.captain === 0 ? '（船員 ' + run.kills + '／' + NEED + '）' : '');
      else if (p && (Number(p.lv) || 0) >= LV_MIN && docked(t)) txt = '⛵ 幽靈船靠岸 ' + mmss(slot(t) + BOARD - t);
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
      if (!onShip) sys('<span class="font-bold" style="color:#5eead4">⛵ 霧裡傳來船鐘聲——幽靈船靠上了說話之島的港口！' + hhmm(sl + BOARD) + ' 前可以找港口的「' + NPC_N + '」登船。</span>');
    }
    if (tk() % 10 === 0) badge();
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var t0 = tk(), r = oTick.apply(this, arguments); if (tk() !== t0) { try { clock(); } catch (e) { console.warn('[AFK-ghostship] tick', e); } } return r; };
  }
  
  setInterval(function () { try { liveCd(); } catch (e) {} }, 1000);
  setInterval(function () { try { if (!S().running || (typeof mapState !== 'undefined' && mapState.current !== MAP)) { var p = P(); if (p) { var t = now(), sl = slot(t); if (docked(t) && lastNote !== sl && (Number(p.lv) || 0) >= LV_MIN && !catching()) { lastNote = sl; sys('<span class="font-bold" style="color:#5eead4">⛵ 霧裡傳來船鐘聲——幽靈船靠上了說話之島的港口！' + hhmm(sl + BOARD) + ' 前可以找港口的「' + NPC_N + '」登船。</span>'); } } } badge(); } catch (e) {} }, 1000);

  
  K.addNpc(TOWN, { id: NPC_ID, n: NPC_N, title: '港口', type: 'travel', classicHide: true,
    d: '站在說話之島港口霧裡的老水手。每個整點，幽靈船會靠岸 3 分鐘，他會帶你登船。' }, '1045');
  var ui = { err: '' };
  var cdHtml = function (t) {
    var st = store();
    return (docked(t) ? '<b style="color:#5eead4">幽靈船正在靠岸</b>：還可以登船 ' + mmss(slot(t) + BOARD - t) + '，' + hhmm(slot(t) + VOYAGE) + ' 開走。'
      : '下一班 <b>' + hhmm(nextDock(t)) + '</b>（' + mmss(nextDock(t) - t) + ' 後）。') + '　搭過 ' + (st.rides || 0) + ' 趟、打倒船長 ' + (st.captains || 0) + ' 次。';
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
    var h = '<div class="ax-h">幽靈船出航</div>'
      + '<div class="ax-note">每個<b>整點</b>（照你電腦的時鐘），幽靈船會從霧裡靠上這座港口，<b>停 3 分鐘</b>讓人登船，靠岸 <b>15 分鐘</b>後沉回霧裡、船上的人回到這裡。'
      + '甲板上的船員會一直湧出來（強度跟著你的等級）；這一趟打倒 ' + NEED + ' 名船員，<b>幽靈船長</b>就會現身：幽靈砲擊、深海的召喚、HP 一半以下的沉船的詛咒。打倒他得到船長的寶箱（魔法結晶體、金幣、機率祝福卷軸與龍之鑽石）。</div>'
      + '<div class="ax-note" id="afk-gs-cd" data-docked="' + (d ? 1 : 0) + '">' + cdHtml(t) + '</div>';
    h += K.rowHtml({ key: 'board', name: '登船', color: '#99f6e4', desc: '需要 Lv' + LV_MIN + '。登船後甲板上的船員依你的等級變強。', why: why || '', btns: [['board', '登船', !why]] }, 'data-gs');
    if (ui.err) h += '<div class="ax-err">' + esc(ui.err) + '</div>';
    K.repaint(box, h);
  };
  var render = function (div) {
    if (!div) return; K.css(); ui.err = '';
    div.innerHTML = '<div class="afk-ax"><div class="ax-lore">「聽見船鐘了嗎？那艘船一百年前就沉了，可是它每半個時辰就回來一次……」</div></div>';
    var box = document.createElement('div'); box.className = 'afk-ax'; box.id = 'afk-gs-npc'; div.appendChild(box);
    paint(div);
    if (!div.__afkGsBound) {
      div.__afkGsBound = true;
      div.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-gs]'); if (!b || b.disabled || !div.querySelector('#afk-gs-npc')) return; if (b.getAttribute('data-gs') === 'board') board(); });
    }
  };
  K.hookNpc(NPC_ID, NPC_N, '港口', render);

  W.__afkGhostShip = { MAP: MAP, TOWN: TOWN, NPC_ID: NPC_ID, NEED: NEED, EVERY: EVERY, BOARD: BOARD, VOYAGE: VOYAGE, LV_MIN: LV_MIN,
    slot: slot, docked: docked, sailing: sailing, nextDock: nextDock, canBoard: canBoard, board: board, leave: leave, clock: clock, render: render, liveCd: liveCd,
    run: function () { return run; }, stats: store };
})();

}catch(e){try{console.error("[pack] afk-ghostship.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
