 
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'poker', name: '\u5fb7\u5dde\u64b2\u514b\uff08\u6b50\u745e\u6751\u838a\uff09', group: '\u904a\u6232\u5167\u5bb9', def: true, seal: true,
    desc: '\u6b50\u745e\u6751\u838a\u7684\u8377\u5b98\u6d1b\u8482\u958b\u5fb7\u5dde\u64b2\u514b\u684c\uff1a\u7528\u91d1\u5e63\u3001\u9f8d\u4e4b\u947d\u77f3\u6216\u8840\u9f8d\u947d\u8cb7\u7c4c\u78bc\uff0c\u8ddf 3\uff5e5 \u4f4d NPC \u5c0d\u8ced\uff1b\u8a2d\u5b9a\u5206\u9801\u300c\ud83d\udd0c \u5916\u639b\u300d\u5217\u4e5f\u80fd\u76f4\u63a5\u958b\u724c\u684c' });
  var on = function () { return !T || T.enabled('poker'); };
  if (typeof DB === 'undefined' || !DB.items) return;

  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = function (n) { return Number(n || 0).toLocaleString(); };
  var fmtS = function (n) {   
    n = Number(n || 0);
    if (n >= 1e12) return (Math.floor(n / 1e11) / 10) + '\u5146';
    if (n >= 1e8) return (Math.floor(n / 1e7) / 10) + '\u5104';
    if (n >= 1e5) return (Math.floor(n / 1e3) / 10) + '\u842c';
    return n.toLocaleString();
  };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };

  
  
  var SUIT = ['\u2660\ufe0e', '\u2665\ufe0e', '\u2666\ufe0e', '\u2663\ufe0e'];
  var RANK_TXT = { 11: 'J', 12: 'Q', 13: 'K', 14: 'A' };
  var cRank = function (c) { return (c >> 2) + 2; };
  var cSuit = function (c) { return c & 3; };
  var cardTxt = function (c) { var r = cRank(c); return (RANK_TXT[r] || String(r)) + SUIT[cSuit(c)]; };
  var CAT_N = ['\u9ad8\u724c', '\u4e00\u5c0d', '\u5169\u5c0d', '\u4e09\u689d', '\u9806\u5b50', '\u540c\u82b1', '\u846b\u8606', '\u56db\u689d', '\u540c\u82b1\u9806'];
  var B5 = 1048576, B4 = 65536;   
  function straightHigh(mask) {
    if (mask & (1 << 14)) mask |= 2;   
    for (var h = 14; h >= 5; h--) { var need = 31 << (h - 4); if ((mask & need) === need) return h; }
    return 0;
  }
  function score(cat, ks) { var s = cat; for (var i = 0; i < 5; i++) s = s * 16 + (ks[i] || 0); return s; }
  
  function evaluate(cards) {
    var cnt = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], sm = [0, 0, 0, 0], sc = [0, 0, 0, 0], mask = 0, i, r;
    for (i = 0; i < cards.length; i++) { var c = cards[i]; r = cRank(c); var s = cSuit(c); cnt[r]++; sm[s] |= 1 << r; sc[s]++; mask |= 1 << r; }
    var fs = -1; for (i = 0; i < 4; i++) if (sc[i] >= 5) fs = i;
    if (fs >= 0) { var sf = straightHigh(sm[fs]); if (sf) return score(8, [sf]); }
    var quads = [], trips = [], pairs = [], singles = [];
    for (r = 14; r >= 2; r--) { if (cnt[r] === 4) quads.push(r); else if (cnt[r] === 3) trips.push(r); else if (cnt[r] === 2) pairs.push(r); else if (cnt[r] === 1) singles.push(r); }
    if (quads.length) { var q = quads[0], k = 0; for (r = 14; r >= 2; r--) if (r !== q && cnt[r]) { k = r; break; } return score(7, [q, k]); }
    if (trips.length && (trips.length > 1 || pairs.length)) return score(6, [trips[0], Math.max(trips[1] || 0, pairs[0] || 0)]);
    if (fs >= 0) { var fl = []; for (r = 14; r >= 2 && fl.length < 5; r--) if (sm[fs] & (1 << r)) fl.push(r); return score(5, fl); }
    var st = straightHigh(mask); if (st) return score(4, [st]);
    if (trips.length) return score(3, [trips[0], singles[0], singles[1]]);
    if (pairs.length >= 2) return score(2, [pairs[0], pairs[1], Math.max(pairs[2] || 0, singles[0] || 0)]);
    if (pairs.length === 1) return score(1, [pairs[0], singles[0], singles[1], singles[2]]);
    return score(0, singles.slice(0, 5));
  }
  var catOf = function (s) { return Math.floor(s / B5); };
  var handName = function (s) { var c = catOf(s); return (c === 8 && Math.floor(s / B4) % 16 === 14) ? '\u7687\u5bb6\u540c\u82b1\u9806' : CAT_N[c]; };
  function shuffled(rng) { var d = [], i; for (i = 0; i < 52; i++) d.push(i); for (i = 51; i > 0; i--) { var j = Math.floor(rng() * (i + 1)), t = d[i]; d[i] = d[j]; d[j] = t; } return d; }

  
  var BLOOD = 'afk_blood_dia';
  var CURS = { gold: '\u91d1\u5e63', dia: '\u9f8d\u4e4b\u947d\u77f3', blood: '\u8840\u9f8d\u947d' };
  
  
  
  var STACK_CAP = 1e14;
  var TABLES = [
    { id: 'g1', cur: 'gold', n: '\u91d1\u5e63\u5c0f\u684c', sb: 1000, bb: 2000, min: 40000, max: 200000 },
    { id: 'g2', cur: 'gold', n: '\u91d1\u5e63\u5927\u684c', sb: 100000, bb: 200000, min: 4000000, max: 20000000 },
    
    { id: 'g3', cur: 'gold', n: '\u91d1\u5e63\u7121\u4e0a\u9650\u684c', sb: 250000, bb: 500000, min: 5000000, max: STACK_CAP, nomax: true },
    { id: 'd1', cur: 'dia', n: '\u9f8d\u947d\u684c', sb: 1, bb: 2, min: 40, max: 200 },
    { id: 'd2', cur: 'dia', n: '\u9f8d\u947d\u7121\u4e0a\u9650\u684c', sb: 10, bb: 20, min: 1000, max: STACK_CAP, nomax: true },
    { id: 'b1', cur: 'blood', n: '\u8840\u9f8d\u947d\u684c', sb: 1, bb: 2, min: 40, max: 200 },
    { id: 'b2', cur: 'blood', n: '\u8840\u9f8d\u947d\u7121\u4e0a\u9650\u684c', sb: 1, bb: 2, min: 100, max: STACK_CAP, nomax: true }
  ];
  var TBL = {}; TABLES.forEach(function (t) { TBL[t.id] = t; });
  
  var PERS = {
    rock: { tag: '\u8b39\u614e', tight: 1.25, aggr: 0.3, bluff: 0.02, callMul: 1.3 },
    std: { tag: '\u7a69\u5065', tight: 1.0, aggr: 0.45, bluff: 0.06, callMul: 1.05 },
    tag: { tag: '\u5147\u72e0', tight: 1.12, aggr: 0.75, bluff: 0.1, callMul: 1.1 },
    lag: { tag: '\u83bd\u649e', tight: 0.85, aggr: 0.7, bluff: 0.2, callMul: 0.9 },
    fish: { tag: '\u611b\u8ddf', tight: 0.75, aggr: 0.15, bluff: 0.03, callMul: 0.7 }
  };
  var NPCS = [
    { n: '\u683c\u502b', p: 'rock' }, { n: '\u8001\u7926\u5de5 \u5e03\u9b6f', p: 'fish' }, { n: '\u50ad\u5175 \u5361\u723e', p: 'lag' }, { n: '\u9ed1\u5996 \u8587\u62c9', p: 'tag' },
    { n: '\u9a0e\u58eb \u96f7\u6069', p: 'std' }, { n: '\u6cd5\u5e2b \u827e\u7433', p: 'tag' }, { n: '\u9189\u6f22 \u591a\u5e03', p: 'fish' }, { n: '\u6d77\u8cca \u5091\u514b', p: 'lag' },
    { n: '\u5546\u4eba \u6f22\u65af', p: 'rock' }, { n: '\u5996\u7cbe \u83f2\u8389', p: 'std' }
  ];
  
  PERS.hard = { tag: '\u8d85\u96e3', tight: 1, aggr: 0.6, bluff: 0.1, callMul: 1 };
  var HARD_NPCS = [{ n: '\u8ced\u795e \u7dad\u514b\u591a', p: 'hard' }, { n: '\u51b7\u9762 \u8cfd\u7433', p: 'hard' }, { n: '\u8077\u696d\u724c\u624b \u5967\u65af\u5361', p: 'hard' }, { n: '\u9435\u9762 \u5361\u73ca', p: 'hard' },
    { n: '\u72d0\u72f8 \u96f7\u6587', p: 'hard' }, { n: '\u838a\u5bb6\u4e4b\u5b50 \u6d1b\u514b', p: 'hard' }, { n: '\u7b97\u724c\u5e2b \u4f0a\u8299', p: 'hard' }];
  
  PERS.legend = { tag: '\u50b3\u5947', tight: 1, aggr: 0.6, bluff: 0.1, callMul: 1 };
  var LEGEND_NPCS = [{ n: '\u724c\u738b \u4e9e\u723e\u5fb7', p: 'legend' }, { n: '\u7121\u9762\u8005 \u8afe\u514b\u65af', p: 'legend' }, { n: '\u5973\u5e1d \u745f\u857e\u5a1c', p: 'legend' }, { n: '\u5f71\u8ced\u5e2b \u5361\u8332', p: 'legend' },
    { n: '\u8001\u72d0 \u8c9d\u723e\u8499', p: 'legend' }, { n: '\u8a08\u7b97\u8005 \u6b50\u7c73\u52a0', p: 'legend' }, { n: '\u7d55\u5c0d\u96f6\u5ea6 \u83f2\u96c5', p: 'legend' }];
  var LEGEND_BONUS = 0.05;
  
  
  
  PERS.dream = { tag: '\u5922\u8277', tight: 1, aggr: 0.6, bluff: 0.1, callMul: 1 };
  var DREAM_NPCS = [{ n: '\u5922\u9b58\u724c\u624b \u4f0a\u745f', p: 'dream' }, { n: '\u8277\u540e \u8389\u8389\u7d72', p: 'dream' }, { n: '\u7e54\u5922\u8005 \u58a8\u83f2', p: 'dream' }, { n: '\u7121\u7720 \u8cfd\u502b', p: 'dream' },
    { n: '\u93e1\u4e2d\u4eba \u8587\u723e', p: 'dream' }, { n: '\u9b58\u4e3b \u5361\u620e', p: 'dream' }, { n: '\u767d\u591c \u827e\u8afe', p: 'dream' }];
  var DREAM_BONUS = 0.10;
  
  var TUNE = { def: { it: 1, pfM: 0.04, callM: 0.02, vb: 0.55, thin: 0.55, bl: 1, rz: 0.3 }, dream: { it: 6, pfM: 0.04, callM: 0.05, vb: 0.52, thin: 0.7, bl: 0.5, rz: 0.45 } };   
  var tuneOf = function (pe) { return TUNE[pe] || TUNE.def; };
  var RAKE = 0.03;   
  
  
  function rakeOf(amt) { amt = Math.floor(amt); var q = Math.floor(amt / 100), r = amt - q * 100; return q * 3 + Math.floor(r * 3 / 100); }

  
  function newSeat(o) { return Object.assign({ stack: 0, bet: 0, total: 0, folded: false, allIn: false, out: false, hole: [], acted: false, actedAt: -1, last: '', won: 0 }, o); }
  function nextIdx(tb, from, pred) { var n = tb.seats.length; for (var k = 1; k <= n; k++) { var i = ((from + k) % n + n) % n; if (pred(tb.seats[i], i)) return i; } return -1; }
  var inHand = function (s) { return !s.out && !s.folded; };
  var canAct = function (s) { return !s.out && !s.folded && !s.allIn; };
  function needsAction(tb, s) { return canAct(s) && (!s.acted || s.bet < tb.hand.cur); }
  function potTotal(tb) { var t = 0; tb.seats.forEach(function (s) { t += s.total; }); return t; }
  function put(s, amt) { amt = Math.max(0, Math.min(s.stack, Math.floor(amt))); s.stack -= amt; s.bet += amt; s.total += amt; if (s.stack === 0) s.allIn = true; return amt; }
  function startHand(tb) {
    var live = tb.seats.filter(function (s) { return s.stack > 0; });
    if (live.length < 2) return null;
    tb.seats.forEach(function (s) { s.bet = 0; s.total = 0; s.allIn = false; s.hole = []; s.acted = false; s.actedAt = -1; s.last = ''; s.won = 0; s.out = s.stack <= 0; s.folded = s.out; s.score = 0; });
    tb.button = nextIdx(tb, tb.button < 0 ? -1 : tb.button, function (s) { return !s.out; });
    var H = tb.hand = { no: ++tb.handNo, deck: shuffled(tb.rng), board: [], street: 0, cur: 0, minRaise: tb.def.bb, fr: 0, toAct: -1, done: false, result: null, log: [],
      hist: tb.seats.map(function () { return { vp: false, pr: false, agg: [0, 0, 0, 0], call: [0, 0, 0, 0] }; }) };
    tb.seats.forEach(function (s) { if (!s.out) modelOf(tb, s).h++; });
    var heads = live.length === 2;
    var sbI = heads ? tb.button : nextIdx(tb, tb.button, function (s) { return !s.out; });
    var bbI = nextIdx(tb, sbI, function (s) { return !s.out; });
    H.sbI = sbI; H.bbI = bbI;
    put(tb.seats[sbI], tb.def.sb); tb.seats[sbI].last = '\u5c0f\u76f2 ' + fmtS(tb.seats[sbI].bet);
    put(tb.seats[bbI], tb.def.bb); tb.seats[bbI].last = '\u5927\u76f2 ' + fmtS(tb.seats[bbI].bet);
    H.cur = Math.max(tb.def.bb, tb.seats[sbI].bet, tb.seats[bbI].bet);
    for (var round = 0; round < 2; round++) {
      var i = tb.button;
      for (var k = 0; k < tb.seats.length; k++) { i = (i + 1) % tb.seats.length; if (!tb.seats[i].out) tb.seats[i].hole.push(H.deck.pop()); }
    }
    H.toAct = nextIdx(tb, bbI, function (s) { return needsAction(tb, s); });
    if (H.toAct < 0) advance(tb);
    return H;
  }
  function legal(tb, i) {
    var H = tb.hand, s = tb.seats[i];
    var toCall = Math.max(0, H.cur - s.bet), maxTo = s.bet + s.stack;
    var others = tb.seats.filter(function (o, j) { return j !== i && canAct(o); }).length;
    
    var canRaise = s.stack > toCall && others > 0 && !(s.acted && s.actedAt === H.fr);
    return { toCall: toCall, callAmt: Math.min(toCall, s.stack), canCheck: toCall === 0, canRaise: canRaise, minTo: Math.min(H.cur + H.minRaise, maxTo), maxTo: maxTo, cur: H.cur };
  }
  function act(tb, i, type, to) {
    var H = tb.hand; if (!H || H.done) return { ok: false, err: '\u9019\u624b\u5df2\u7d93\u7d50\u675f' };
    if (i !== H.toAct) return { ok: false, err: '\u9084\u6c92\u8f2a\u5230' };
    var s = tb.seats[i], L = legal(tb, i), lbl = '';
    if (type === 'allin') {
      if (L.canRaise && L.maxTo > H.cur) { type = 'raise'; to = L.maxTo; }
      else if (L.toCall > 0) type = 'call'; else type = 'check';
    }

    if (type === 'fold') { s.folded = true; lbl = '\u68c4\u724c'; }
    else if (type === 'check') { if (!L.canCheck) return { ok: false, err: '\u8981\u8ddf\u6ce8\u624d\u80fd\u7e7c\u7e8c' }; lbl = '\u904e\u724c'; }
    else if (type === 'call') { if (L.toCall <= 0) return { ok: false, err: '\u4e0d\u7528\u8ddf\u6ce8' }; put(s, L.callAmt); lbl = s.allIn ? '\u5168\u4e0b ' + fmtS(s.bet) : '\u8ddf\u6ce8 ' + fmtS(s.bet); }
    else if (type === 'raise') {
      to = Math.floor(Number(to));
      if (!L.canRaise) return { ok: false, err: '\u73fe\u5728\u4e0d\u80fd\u52a0\u6ce8' };
      if (!(to > H.cur) || to > L.maxTo || (to < L.minTo && to !== L.maxTo)) return { ok: false, err: '\u52a0\u6ce8\u91d1\u984d\u4e0d\u5c0d' };
      var wasBet = H.cur === 0;
      put(s, to - s.bet);
      var size = to - H.cur;
      if (size >= H.minRaise) {
        H.minRaise = size; H.fr++;
        tb.seats.forEach(function (o, j) { if (j !== i && canAct(o)) o.acted = false; });
      }
      H.cur = to;
      lbl = s.allIn ? '\u5168\u4e0b ' + fmtS(s.bet) : (wasBet ? '\u4e0b\u6ce8 ' : '\u52a0\u6ce8\u5230 ') + fmtS(s.bet);
    } else return { ok: false, err: '\u4e0d\u8a8d\u5f97\u7684\u52d5\u4f5c' };
    observe(tb, i, type, L);
    s.acted = true; s.actedAt = H.fr; s.last = lbl;
    H.log.push(s.name + ' ' + lbl);
    advance(tb);
    return { ok: true };
  }
  function advance(tb) {
    var H = tb.hand;
    for (var guard = 0; guard < 10; guard++) {
      var alive = tb.seats.filter(inHand);
      if (alive.length === 1) return finish(tb, false);
      var nxt = nextIdx(tb, H.toAct < 0 ? H.bbI : H.toAct, function (s) { return needsAction(tb, s); });
      if (nxt >= 0) { H.toAct = nxt; return; }
      if (H.street >= 3) return finish(tb, true);
      
      H.street++;
      tb.seats.forEach(function (s) { s.bet = 0; s.acted = false; if (inHand(s) && !s.allIn) s.last = ''; });
      H.cur = 0; H.minRaise = tb.def.bb; H.fr++;
      H.deck.pop();   
      var n = H.street === 1 ? 3 : 1;
      for (var k = 0; k < n; k++) H.board.push(H.deck.pop());
      if (tb.seats.filter(canAct).length <= 1) tb.seats.forEach(function (s) { if (canAct(s)) s.acted = true; });   
      H.toAct = -1;
      var first = nextIdx(tb, tb.button, function (s) { return needsAction(tb, s); });
      if (first >= 0) { H.toAct = first; return; }
    }
  }
  
  function buildPots(seats) {
    var levels = [];
    seats.forEach(function (s) { if (inHand(s) && s.total > 0 && levels.indexOf(s.total) < 0) levels.push(s.total); });
    levels.sort(function (a, b) { return a - b; });
    var pots = [], prev = 0;
    levels.forEach(function (L) {
      var amt = 0; seats.forEach(function (s) { amt += Math.max(0, Math.min(s.total, L) - Math.min(s.total, prev)); });
      var el = []; seats.forEach(function (s, i) { if (inHand(s) && s.total >= L) el.push(i); });
      var cn = seats.filter(function (s) { return s.total > prev; }).length;
      if (amt > 0) {
        var last = pots[pots.length - 1];
        if (last && last.el.join() === el.join()) { last.amt += amt; last.n = Math.max(last.n, cn); } else pots.push({ amt: amt, el: el, n: cn });
      }
      prev = L;
    });
    var all = 0; seats.forEach(function (s) { all += s.total; });
    var sum = pots.reduce(function (a, p) { return a + p.amt; }, 0);
    if (all > sum && pots.length) pots[pots.length - 1].amt += all - sum;   
    return pots;
  }
  function finish(tb, showdown) {
    var H = tb.hand, seats = tb.seats, res = { showdown: showdown, pots: [], rake: 0, returned: 0, retTo: -1 };
    var flopped = H.board.length >= 3 || showdown;   
    if (showdown) {
      while (H.board.length < 5) { H.deck.pop(); H.board.push(H.deck.pop()); }
      seats.forEach(function (s) { if (inHand(s)) s.score = evaluate(s.hole.concat(H.board)); });
      learnShowdown(tb);
    }
    
    var tops = seats.map(function (s) { return s.total; }).sort(function (a, b) { return b - a; });
    if (tops[0] > (tops[1] || 0)) {
      var ti = seats.findIndex(function (s) { return s.total === tops[0]; }), ex = tops[0] - (tops[1] || 0);
      seats[ti].total -= ex; seats[ti].stack += ex; res.returned = ex; res.retTo = ti;
    }
    var pots;
    if (showdown) pots = buildPots(seats);
    else {   
      var w = seats.findIndex(inHand);
      pots = [{ amt: potTotal(tb), el: [w], n: seats.filter(function (s) { return s.total > 0; }).length }];
    }
    var n = seats.length;
    pots.forEach(function (p) {
      if (!(p.amt > 0)) return;
      var win = p.el;
      if (p.el.length > 1) {
        var best = -1; p.el.forEach(function (i) { if (seats[i].score > best) best = seats[i].score; });
        win = p.el.filter(function (i) { return seats[i].score === best; });
      }
      var rk = flopped && p.n >= 2 ? rakeOf(p.amt) : 0, net = p.amt - rk;
      res.rake += rk;
      
      var order = win.slice().sort(function (a, b) { return ((a - tb.button - 1 + n) % n) - ((b - tb.button - 1 + n) % n); });
      var share = Math.floor(net / win.length), rem = net - share * win.length;
      order.forEach(function (i, k) { var g = share + (k < rem ? 1 : 0); if (tb.legend && seats[i].human && g > 0 && p.el.length > 1) { var bn = Math.floor(g * (tb.dream ? DREAM_BONUS : LEGEND_BONUS)); g += bn; res.legendBonus = (res.legendBonus || 0) + bn; try { var hd = W.__afkGameHall && W.__afkGameHall.hallData(); if (hd) hd.legend = Object.assign({}, hd.legend, { poker: ((hd.legend && hd.legend.poker) || 0) + 1 }); } catch (e) {} } seats[i].stack += g; seats[i].won += g; });
      res.pots.push({ amt: p.amt, net: net, rake: rk, el: p.el.slice(), win: order, hand: showdown && p.el.length > 1 ? handName(seats[win[0]].score) : '' });
    });
    seats.forEach(function (s) { s.bet = 0; });
    H.done = true; H.toAct = -1; H.result = res;
    try { if (tb && tb.hand === H && W.__afkGameHall && W.__afkGameHall.statAdd) W.__afkGameHall.statAdd('poker', tb.def.cur, 0, 0, 0, true); } catch (e) {}   
    return res;
  }

  
  function equity(hole, board, nOpp, iters, rng) {
    var used = {}, rest = [], i;
    hole.concat(board).forEach(function (c) { used[c] = 1; });
    for (i = 0; i < 52; i++) if (!used[i]) rest.push(i);
    var needB = 5 - board.length, need = needB + nOpp * 2, win = 0, R = rest.length;
    for (var it = 0; it < iters; it++) {
      for (i = 0; i < need; i++) { var j = i + Math.floor(rng() * (R - i)), t = rest[i]; rest[i] = rest[j]; rest[j] = t; }
      var b = board.concat(rest.slice(0, needB));
      var me = evaluate(hole.concat(b)), best = 0, ties = 0, lose = false;
      for (var o = 0; o < nOpp; o++) {
        var sc = evaluate([rest[needB + o * 2], rest[needB + o * 2 + 1]].concat(b));
        if (sc > me) { lose = true; break; }
        if (sc === me) ties++;
        if (sc > best) best = sc;
      }
      if (!lose) win += 1 / (ties + 1);
    }
    return win / iters;
  }
  function roundTo(tb, v) { var u = tb.def.sb; return Math.max(u, Math.round(v / u) * u); }
  function sizeTo(tb, i, frac) {
    var H = tb.hand, L = legal(tb, i), pot = potTotal(tb);
    var to = H.cur + Math.max(H.minRaise, roundTo(tb, (pot + L.toCall) * frac));
    to = Math.max(L.minTo, Math.min(L.maxTo, to));
    if (L.maxTo - to < (L.maxTo - tb.seats[i].bet) * 0.3) to = L.maxTo;   
    return { t: 'raise', to: to };
  }
  function npcDecide(tb, i) {
    var H = tb.hand, s = tb.seats[i], pr = PERS[s.pers] || PERS.std, rng = tb.rng, L = legal(tb, i);
    var opp = tb.seats.filter(function (o, j) { return j !== i && inHand(o); }).length;
    var e = equity(s.hole, H.board, Math.max(1, opp), H.street === 0 ? 120 : 180, rng);
    var rel = e * (opp + 1) * (1 + (rng() - 0.5) * 0.3);   
    var strong = rel / pr.tight, pot = potTotal(tb);
    if (L.canCheck) {
      if (L.canRaise && strong > 1.35 && rng() < 0.3 + pr.aggr) return sizeTo(tb, i, strong > 2.2 ? 0.75 + rng() * 0.4 : 0.45 + rng() * 0.3);
      if (L.canRaise && rng() < pr.bluff) return sizeTo(tb, i, 0.5);
      return { t: 'check' };
    }
    var potOdds = L.callAmt / (pot + L.callAmt);
    if (L.canRaise && strong > 1.6 && rng() < pr.aggr) return sizeTo(tb, i, strong > 2.4 ? 0.9 + rng() * 0.5 : 0.6 + rng() * 0.3);
    var need = potOdds * pr.callMul;
    if (L.callAmt >= s.stack * 0.5) need *= 1.15;   
    if (e >= need || (H.street === 0 && L.toCall <= tb.def.bb && strong > 0.85)) return { t: 'call' };
    if (L.canRaise && H.street > 0 && rng() < pr.bluff * 0.4) return sizeTo(tb, i, 0.7);
    return { t: 'fold' };
  }
  
  function modelOf(tb, s) { if (tb.legend && s && s.human) { var pp = P(); if (pp) { var pm = pp.afkPkModel; if (!pm || typeof pm !== 'object') pm = pp.afkPkModel = { h: 0, vpip: 0, pfr: 0, agg: 0, calls: 0, checks: 0, fb: 0, ftb: 0, pfb: 0, pftb: 0, sdAgg: 0, sdBluff: 0 }; return pm; } } var m = tb.model || (tb.model = {}); return m[s.name] || (m[s.name] = { h: 0, vpip: 0, pfr: 0, agg: 0, calls: 0, checks: 0, fb: 0, ftb: 0, pfb: 0, pftb: 0, sdAgg: 0, sdBluff: 0 }); }
  
  function learnShowdown(tb) {
    var H = tb.hand; if (!H || !H.hist || H.board.length < 5) return;
    tb.seats.forEach(function (s, j) { var h = H.hist[j]; if (!h || !inHand(s) || !(h.agg[1] + h.agg[2] + h.agg[3])) return; var m = modelOf(tb, s); m.sdAgg++; if (strength(s.hole, H.board) < 2) m.sdBluff++; });
  }
  function observe(tb, i, type, L) {
    var H = tb.hand, s = tb.seats[i], m = modelOf(tb, s), h = H.hist && H.hist[i]; if (!h) return;
    if (H.street === 0) {
      if ((type === 'call' || type === 'raise') && !h.vp) { h.vp = true; m.vpip++; }
      if (type === 'raise') { if (!h.pr) m.pfr++; h.pr = (h.pr || 0) + 1; }
      if (H.cur > tb.def.bb) { m.pfb++; if (type === 'fold') m.pftb++; }   
    } else {
      if (type === 'raise') { m.agg++; h.agg[H.street]++; if (L.toCall > 0) h.rz = (h.rz || 0) + 1; }
      else if (type === 'call') { m.calls++; h.call[H.street]++; }
      else if (type === 'check') m.checks++;
      if (L.toCall > 0) { m.fb++; if (type === 'fold') m.ftb++; }
    }
  }
  var rate = function (x, n, prior, w) { return (x + prior * w) / (n + w); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function lcg(seed) { var n = seed >>> 0; return function () { n = (n * 1664525 + 1013904223) >>> 0; return n / 4294967296; }; }
  var PF = null;   
  var pfKey = function (c1, c2) { var a = cRank(c1), b = cRank(c2); if (b > a) { var t = a; a = b; b = t; } return a * 16 + b + (a !== b && cSuit(c1) === cSuit(c2) ? 256 : 0); };
  function pfTable() {
    if (PF) return PF;
    var rng = lcg(20261104), cls = [], a, b;
    for (a = 14; a >= 2; a--) for (b = a; b >= 2; b--) for (var su = 0; su < (a === b ? 1 : 2); su++) {
      var c1 = (a - 2) * 4, c2 = (b - 2) * 4 + (su ? 0 : 1);
      cls.push({ k: pfKey(c1, c2), e: equity([c1, c2], [], 2, 260, rng), n: a === b ? 6 : (su ? 4 : 12) });
    }
    cls.sort(function (x, y) { return y.e - x.e; });
    PF = {}; var cum = 0;
    cls.forEach(function (c) { PF[c.k] = (cum + c.n / 2) / 1326; cum += c.n; });
    return PF;
  }
  var pfPct = function (h) { return pfTable()[pfKey(h[0], h[1])]; };
  
  function strength(hole, board) {
    if (board.length < 3) return 0;
    var all = catOf(evaluate(hole.concat(board))), bd = catOf(evaluate(board));
    if (all > bd) {
      if (all >= 2) return all >= 3 || bd === 0 ? 3 : 2;
      var top = 0; board.forEach(function (c) { top = Math.max(top, cRank(c)); });
      var r0 = cRank(hole[0]), r1 = cRank(hole[1]);
      var pr = r0 === r1 ? r0 : (board.some(function (c) { return cRank(c) === r0; }) ? r0 : r1);
      return pr >= top ? 2 : 1;
    }
    if (board.length >= 5) return 0;
    var cards = hole.concat(board), sc = [0, 0, 0, 0], mask = 0;
    cards.forEach(function (c) { sc[cSuit(c)]++; mask |= 1 << cRank(c); });
    for (var q = 0; q < 4; q++) if (sc[q] >= 4 && (cSuit(hole[0]) === q || cSuit(hole[1]) === q)) return 1;
    if (mask & (1 << 14)) mask |= 2;
    for (var lo = 1; lo <= 10; lo++) if (((mask >> lo) & 15) === 15) return 1;   
    return 0;
  }
  function oppParams(tb, j) {
    var H = tb.hand, m = modelOf(tb, tb.seats[j]), h = H.hist[j];
    var range = 1;
    if (h.pr >= 2) range = clamp(rate(m.pfr, m.h, 0.15, 8) * 0.4, 0.03, 0.25);
    else if (h.pr) range = clamp(rate(m.pfr, m.h, 0.15, 8) * 1.1, 0.05, 0.6);
    else if (h.vp) range = clamp(rate(m.vpip, m.h, 0.3, 8), 0.12, 0.95);
    var af = rate(m.agg, m.agg + m.calls + m.checks, 0.3, 10);
    var bl = rate(m.sdBluff, m.sdAgg, clamp(af * 0.5, 0.05, 0.3), 5);
    return { j: j, range: range, aggN: h.agg[1] + h.agg[2] + h.agg[3], rz: h.rz || 0, callN: h.call[1] + h.call[2] + h.call[3], bluff: clamp(bl, 0.03, 0.6) };
  }
  
  
  function rangeEquity(tb, i, iters, ifCalled) {
    var H = tb.hand, me = tb.seats[i], board = H.board, rng = tb.rng, pf = pfTable();
    if (me.pers === 'legend') iters *= 4; else if (me.pers === 'dream') iters *= tuneOf('dream').it;
    var ps = []; tb.seats.forEach(function (o, j) { if (j !== i && inHand(o)) { var q = oppParams(tb, j), m = modelOf(tb, o); q.fold = rate(m.ftb, m.fb, 0.4, 6); ps.push(q); } });
    if (!ps.length) return 1;
    var used = new Uint8Array(52), deck = [], c;
    me.hole.concat(board).forEach(function (x) { used[x] = 1; });
    for (c = 0; c < 52; c++) if (!used[c]) deck.push(c);
    var D = deck.length, cache = {}, win = 0, taken = new Uint8Array(52);
    var stOf = function (c1, c2) { var k = c1 * 52 + c2; if (!(k in cache)) cache[k] = strength([c1, c2], board); return cache[k]; };
    var accept = function (p, c1, c2) {
      if (pf[pfKey(c1, c2)] > p.range && rng() > 0.03) return false;
      if (ifCalled && board.length >= 3) {
        var s2 = stOf(c1, c2);
        if (p.fold > 0.45 ? (s2 < 2 && !(s2 === 1 && rng() < 0.3)) : (s2 < 1 && rng() > 0.4)) return false;
      }
      if (board.length >= 3 && (p.aggN || p.callN)) {
        var st = stOf(c1, c2);
        if (p.rz) return st >= 3 || rng() < p.bluff * 0.5;   
        if (p.aggN) return st >= 2 || rng() < (st === 1 ? Math.max(p.bluff, 0.35) : p.bluff);
        return st >= 1 || rng() < 0.3;
      }
      return true;
    };
    for (var it = 0; it < iters; it++) {
      taken.fill(0);
      var hands = [];
      for (var q = 0; q < ps.length; q++) {
        var c1 = -1, c2 = -1;
        for (var t = 0; t < 30; t++) {
          var a = deck[Math.floor(rng() * D)], b = deck[Math.floor(rng() * D)];
          if (a === b || taken[a] || taken[b]) { t--; continue; }
          c1 = a; c2 = b;
          if (accept(ps[q], a, b)) break;
        }
        taken[c1] = taken[c2] = 1; hands.push([c1, c2]);
      }
      var bd = board.slice();
      while (bd.length < 5) { var x = deck[Math.floor(rng() * D)]; if (taken[x]) continue; taken[x] = 1; bd.push(x); }
      var mine = evaluate(me.hole.concat(bd)), lose = false, ties = 0;
      for (q = 0; q < hands.length; q++) { var sc = evaluate(hands[q].concat(bd)); if (sc > mine) { lose = true; break; } if (sc === mine) ties++; }
      if (!lose) win += 1 / (ties + 1);
    }
    return win / iters;
  }
  function allIn(tb, i) { var L = legal(tb, i); return L.canRaise ? { t: 'raise', to: L.maxTo } : (L.toCall > 0 ? { t: 'call' } : { t: 'check' }); }
  function hardDecide(tb, i) {
    var H = tb.hand, s = tb.seats[i], L = legal(tb, i), rng = tb.rng, bb = tb.def.bb, pot = potTotal(tb), n = tb.seats.length, Q = tuneOf(s.pers);
    var opps = []; tb.seats.forEach(function (o, j) { if (j !== i && inHand(o)) opps.push(j); });
    var maxOpp = 0; opps.forEach(function (j) { maxOpp = Math.max(maxOpp, tb.seats[j].stack + tb.seats[j].bet); });
    var effBB = Math.min(s.stack + s.bet, maxOpp) / bb;
    var dist = function (j) { return (j - tb.button - 1 + n) % n; };
    var actLeft = tb.seats.filter(function (o, j) { return j !== i && canAct(o) && dist(j) > dist(i); }).length;   
    var inPos = actLeft === 0;
    var foldR = 0, cnt = 0; opps.forEach(function (j) { var m = modelOf(tb, tb.seats[j]); foldR += H.street === 0 ? rate(m.pftb, m.pfb, 0.55, 6) : rate(m.ftb, m.fb, 0.4, 6); cnt++; });
    foldR = cnt ? foldR / cnt : 0.4;
    var shortOpp = opps.some(function (j) { return tb.seats[j].stack + tb.seats[j].bet <= 18 * bb; });
    var potOdds = L.callAmt / (pot + L.callAmt);
    if (H.street === 0) {
      var pct = pfPct(s.hole), raised = H.cur > bb;
      var after = tb.seats.filter(function (o, j) { return j !== i && !o.out && !o.folded && dist(j) > dist(i); }).length;   
      if (!raised) {
        var limpers = tb.seats.filter(function (o, j) { return j !== i && H.hist[j].vp; }).length;
        var open = [0.45, 0.36, 0.26, 0.19, 0.15, 0.13][Math.min(5, after)] + (foldR > 0.6 ? 0.08 : 0) - limpers * 0.03;

        if (pct <= open && L.canRaise) {
          if (effBB <= 15 || (shortOpp && pct <= open * 0.7 && effBB <= 25)) return allIn(tb, i);
          return { t: 'raise', to: Math.max(L.minTo, Math.min(L.maxTo, roundTo(tb, bb * (2.5 + limpers)))) };
        }
        if (L.canCheck) return { t: 'check' };
        if (H.sbI === i && pct <= 0.45 && limpers === 0 && rng() < 0.3) return { t: 'call' };
        return { t: 'fold' };
      }
      var rj = -1, best = -1; tb.seats.forEach(function (o, j) { if (j !== i && inHand(o) && o.bet === H.cur) rj = j; });
      var rm = rj >= 0 ? modelOf(tb, tb.seats[rj]) : null, rRange = rm ? clamp(rate(rm.pfr, rm.h, 0.15, 8), 0.05, 0.6) : 0.15;
      var e0 = rangeEquity(tb, i, 220);
      var reraised = rj >= 0 && H.hist[rj].pr >= 2;
      if (L.canRaise && (pct <= rRange * (reraised ? 0.25 : 0.4) || pct <= 0.025)) {
        if (effBB <= 35 || reraised) return allIn(tb, i);
        return { t: 'raise', to: Math.max(L.minTo, Math.min(L.maxTo, roundTo(tb, H.cur * (inPos ? 3 : 3.6)))) };
      }
      if (L.canRaise && !reraised && pct <= rRange * 1.1 && pct > rRange * 0.4 && rng() < 0.12 + (foldR > 0.6 ? 0.1 : 0)) {
        if (effBB <= 30) return allIn(tb, i);
        return { t: 'raise', to: Math.max(L.minTo, Math.min(L.maxTo, roundTo(tb, H.cur * 3.2))) };
      }
      if (effBB <= 20) return e0 > potOdds + 0.08 ? allIn(tb, i) : { t: 'fold' };
      var setMine = cRank(s.hole[0]) === cRank(s.hole[1]) && L.callAmt <= (s.stack + s.bet) / 15;
      if ((e0 >= potOdds + Q.pfM && L.callAmt <= s.stack * 0.3) || setMine) return { t: 'call' };
      return { t: 'fold' };
    }
    var e = rangeEquity(tb, i, 320), st = strength(s.hole, H.board), spr = s.stack / Math.max(1, pot);
    var draw = st === 1 && H.street < 3 && e > 0.28;
    if (L.canCheck) {
      var eC = L.canRaise ? rangeEquity(tb, i, 240, true) : 0;   
      if (eC > Q.vb && L.canRaise) {
        if (spr < 1.2 || (shortOpp && e > 0.7)) return allIn(tb, i);
        var f = foldR < 0.35 ? 0.85 + rng() * 0.4 : (eC > 0.7 ? 0.7 : 0.5) + rng() * 0.25;
        if (!inPos && e < 0.85 && opps.length === 1 && modelOf(tb, tb.seats[opps[0]]).agg > 3 && rng() < 0.2) return { t: 'check' };   
        return sizeTo(tb, i, f);
      }
      if (e > 0.5 && eC > 0.45 && L.canRaise && (inPos || opps.length === 1) && rng() < Q.thin) return sizeTo(tb, i, 0.45);
      
      var bf = foldR > 0.5 ? 0.9 : 0.75, need = bf / (1 + 2 * bf);
      var pB = foldR > need + 0.12 ? 0.9 : foldR > need + 0.04 ? 0.6 : 0.2;
      if (draw) pB = Math.max(pB, 0.55);
      if (!inPos) pB *= 0.7;
      if (opps.length === 2) pB *= foldR > 0.55 ? 0.7 : 0.35;
      pB *= Q.bl;
      if (L.canRaise && opps.length <= 2 && rng() < pB) return sizeTo(tb, i, bf);
      return { t: 'check' };
    }
    if (e > 0.75 && L.canRaise) { if (spr < 2.5 || shortOpp) return allIn(tb, i); return sizeTo(tb, i, 0.8 + rng() * 0.4); }
    var implied = draw ? 0.06 : 0;
    if (e + implied >= potOdds + Q.callM) {
      if (e > 0.62 && L.canRaise && rng() < Q.rz) return sizeTo(tb, i, 0.9);
      return { t: 'call' };
    }
    if (L.canRaise && H.street < 3 && opps.length === 1 && foldR > 0.55 && (draw || rng() < 0.08)) return sizeTo(tb, i, 1);
    return { t: 'fold' };
  }
  
  
  function legendDecide(tb, i) { return hardDecide(tb, i); }
  function npcAct(tb, i) {
    var pe = tb.seats[i].pers, d = (pe === 'legend' || pe === 'dream') ? legendDecide(tb, i) : pe === 'hard' ? hardDecide(tb, i) : npcDecide(tb, i), r = act(tb, i, d.t, d.to);
    if (!r.ok) { tb.illegal = (tb.illegal || 0) + 1; console.warn('[AFK-poker] NPC \u52d5\u4f5c\u4e0d\u5408\u6cd5', d, r.err); r = act(tb, i, legal(tb, i).canCheck ? 'check' : 'fold'); }
    return d;
  }
  var npcUsed = function (tb) { return tb.seats.map(function (s) { return s.name; }); };
  function newNpc(tb) {
    var src = tb.dream ? DREAM_NPCS : tb.legend ? LEGEND_NPCS : tb.hard ? HARD_NPCS : NPCS, pool = src.filter(function (x) { return npcUsed(tb).indexOf(x.n) < 0; });
    var d = pool[Math.floor(tb.rng() * pool.length)] || src[0];
    var bbs = 60 + Math.floor(tb.rng() * 91);   
    
    
    var st = tb.def.nomax ? Math.max(tb.def.bb, Math.round(tb.def.min * bbs / 50 / tb.def.bb) * tb.def.bb) : tb.def.bb * bbs;
    
    var me = tb.seats[0], hs = me && me.human ? me.stack : 0;
    if (tb.def.nomax && hs > 0) st = Math.max(st, Math.min(STACK_CAP, Math.round(hs * (0.6 + tb.rng() * 0.9) / tb.def.bb) * tb.def.bb));
    return newSeat({ name: d.n, pers: d.p, stack: st, human: false });
  }
  function newTable(def, humanStack, nNpc, rng, hard) {
    var tb = { def: def, seats: [], button: -1, handNo: 0, hand: null, rng: rng || Math.random, hard: !!hard, legend: hard === 2 || hard === 3, dream: hard === 3, model: {} };
    tb.seats.push(newSeat({ name: '\u4f60', human: true, stack: humanStack }));
    for (var k = 0; k < nNpc; k++) tb.seats.push(newNpc(tb));
    tb.button = Math.floor(tb.rng() * tb.seats.length) - 1;
    return tb;
  }
  
  function refillNpcs(tb) {
    var msgs = [];
    tb.seats.forEach(function (s, i) {
      if (s.human || s.stack > 0) return;
      var nn = newNpc(tb); msgs.push(s.name + ' \u8f38\u5149\u96e2\u684c\uff0c' + nn.name + ' \u5750\u4e86\u4e0b\u4f86');
      tb.seats[i] = nn;
    });
    return msgs;
  }

  
  function diaReady() { return typeof W.pandoraGetSharedDiamonds === 'function' && typeof W.pandoraAdjustSharedDiamonds === 'function'; }
  function bloodHave() { var p = P(); return p ? (p.inv || []).filter(function (x) { return x && x.id === BLOOD && !x.lock; }).reduce(function (n, x) { return n + (Number(x.cnt) || 1); }, 0) : 0; }
  function balance(cur) {
    var p = P(); if (!p) return 0;
    if (cur === 'gold') return Math.max(0, Math.floor(Number(p.gold) || 0));
    if (cur === 'dia') { if (!diaReady()) return 0; try { return Math.max(0, Math.floor(Number(W.pandoraGetSharedDiamonds()) || 0)); } catch (e) { return 0; } }
    if (cur === 'blood') return bloodHave();
    return 0;
  }
  function curReady(cur) { return cur === 'gold' || (cur === 'dia' && diaReady()) || (cur === 'blood' && !!DB.items[BLOOD] && typeof W.gainItem === 'function'); }
  
  function casinoDo(fn) { W.__afkCasinoDepth = (W.__afkCasinoDepth || 0) + 1; try { return fn(); } finally { W.__afkCasinoDepth = Math.max(0, (W.__afkCasinoDepth || 1) - 1); } }
  function diaAdjust(n) { return casinoDo(function () { var r = null; try { r = W.pandoraAdjustSharedDiamonds(n) || {}; } catch (e) { r = {}; } return !!r.ok; }); }
  function debit(cur, n) {
    var p = P(); if (!p || !(n > 0) || balance(cur) < n) return false;
    if (cur === 'gold') { p.gold = Math.floor(Number(p.gold) || 0) - n; return true; }
    if (cur === 'dia') { var okD = diaAdjust(-n); if (okD) try { if (W.__afkGam) W.__afkGam.move(cur, -n, p); } catch (e) {} return okD; }
    if (cur === 'blood') {
      try { if (W.__afkGam) W.__afkGam.move(cur, -n, p); } catch (e) {} 
      for (var j = p.inv.length - 1; j >= 0 && n > 0; j--) { var it = p.inv[j]; if (!it || it.id !== BLOOD || it.lock) continue; var q = Math.min(n, Number(it.cnt) || 1); it.cnt = (Number(it.cnt) || 1) - q; n -= q; if (it.cnt <= 0) p.inv.splice(j, 1); }
      return true;
    }
    return false;
  }
  function credit(cur, n, p) { return casinoDo(function () { return credit0(cur, n, p); }); }
  function credit0(cur, n, p) {
    p = p || P(); if (!(n > 0)) return true; if (!p) return false;
    if (cur === 'gold') { p.gold = Math.floor(Number(p.gold) || 0) + n; return true; }
    if (cur === 'dia') { var okC = diaAdjust(n); if (okC) try { if (W.__afkGam) W.__afkGam.move(cur, n, p); } catch (e) {} return okC; }
    if (cur === 'blood') { if (!DB.items[BLOOD] || p !== P()) return false; gainItem(BLOOD, n, true, true); try { if (W.__afkGam) W.__afkGam.move(cur, n, p); } catch (e) {} return true; }
    return false;
  }
  function amtTxt(cur, n) { return CURS[cur] + ' ' + fmt(n) + (cur === 'gold' ? '' : ' \u9846'); }

  
  var DIA_KEY = 'afk_poker_dia', STALE_MS = 120000;
  var TAB_ID = (function () { var k = 'afk_poker_tab'; try { var t = sessionStorage.getItem(k); if (!t) { t = Math.random().toString(36).slice(2, 10); sessionStorage.setItem(k, t); } return t; } catch (e) { return Math.random().toString(36).slice(2, 10); } })();
  function readDia() { try { var s = localStorage.getItem(DIA_KEY); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
  function writeDia(o) { try { if (o) localStorage.setItem(DIA_KEY, JSON.stringify(o)); else localStorage.removeItem(DIA_KEY); return true; } catch (e) { return false; } }
  function safeSave() { try { return typeof saveGame === 'function' && saveGame() === true; } catch (e) { console.warn('[AFK-poker] saveGame', e); return false; } }
  var tb = null;   
  function persist() {
    if (!tb) return;
    var rec = { t: tb.def.id, stack: tb.seats[0].stack, hb: Date.now(), tab: TAB_ID };
    if (tb.def.cur === 'blood' && tb.owner) rec.gid = (tb.owner.afkPoker && tb.owner.afkPoker.gid) || (W.__afkGam ? W.__afkGam.id() : undefined);   
    if (tb.def.cur === 'dia') { if (!writeDia(rec)) console.warn('[AFK-poker] \u7c4c\u78bc\u7d00\u9304\u5beb\u4e0d\u9032\u53bb'); }
    else if (tb.owner) { tb.owner.afkPoker = rec; if (tb.owner === P()) safeSave(); }
  }
  var hbTimer = null;
  function heartbeat(onOff) {
    if (hbTimer) { clearInterval(hbTimer); hbTimer = null; }
    if (onOff) hbTimer = setInterval(function () { if (tb && tb.def.cur === 'dia') { var d = readDia(); if (d && d.tab === TAB_ID) { d.hb = Date.now(); writeDia(d); } } }, 30000);
  }
  
  function refundStale() {
    var out = [], p = P();
    if (p && p.afkPoker && !(tb && tb.owner === p && tb.def.cur !== 'dia')) {
      var r = p.afkPoker, def = TBL[r.t], n = Math.max(0, Math.floor(Number(r.stack) || 0));
      if (r.gid && W.__afkGam && W.__afkGam.isDone(r.gid)) { delete p.afkPoker; safeSave(); }   
      else if (def && def.cur !== 'dia' && (r.gid && W.__afkGam ? (W.__afkGam.done(r.gid), true) : true) && credit(def.cur, n, p)) { delete p.afkPoker; safeSave(); if (n > 0) out.push(amtTxt(def.cur, n)); }
      else if (!def || def.cur === 'dia') delete p.afkPoker;
    }
    var d = readDia();
    if (d && !(tb && tb.def.cur === 'dia') && (d.tab === TAB_ID || Date.now() - (Number(d.hb) || 0) > STALE_MS) && diaReady()) {
      var m = Math.max(0, Math.floor(Number(d.stack) || 0));
      if (!m || diaAdjust(m)) { writeDia(null); if (m > 0) out.push(amtTxt('dia', m)); }
    }
    if (out.length) { sys('<span class="text-amber-300">\ud83c\udccf \u4e0a\u6b21\u96e2\u958b\u724c\u684c\u6642\u6c92\u6709\u96e2\u5ea7\uff0c\u9019\u624b\u7b97\u68c4\u724c\uff1b\u684c\u4e0a\u5269\u4e0b\u7684\u7c4c\u78bc\u5df2\u63db\u56de\uff1a' + out.join('\u3001') + '\u3002</span>'); try { if (typeof updateUI === 'function') updateUI(); } catch (e) {} }
    return out;
  }
  
  function pendMsg() {
    var d = readDia();
    if (d && !(tb && tb.def.cur === 'dia')) {
      var left = Math.ceil((STALE_MS - (Date.now() - (Number(d.hb) || 0))) / 1000);
      if (d.tab !== TAB_ID && left > 0) return '\u9f8d\u4e4b\u947d\u77f3\u724c\u684c\u9084\u958b\u5728\u53e6\u4e00\u500b\u5206\u9801\u6216\u8996\u7a97\uff1a\u5230\u90a3\u908a\u6309\u300c\u96e2\u5ea7\u300d\uff1b\u6216\u628a\u90a3\u908a\u95dc\u6389\uff0c\u7d04 ' + left + ' \u79d2\u5f8c\u6703\u81ea\u52d5\u9000\u56de';
      return '\u9f8d\u4e4b\u947d\u77f3\u5e33\u6236\u66ab\u6642\u5fd9\u788c\uff0c\u7c4c\u78bc\u6703\u81ea\u52d5\u9000\u56de\uff0c\u8acb\u7a0d\u5019';
    }
    return '\u4e0a\u4e00\u684c\u7684\u7c4c\u78bc\u9084\u5728\u63db\u56de\uff0c\u8acb\u7a0d\u5019';
  }
  function hasPending() { var p = P(); var d = readDia(); return !!((p && p.afkPoker && !(tb && tb.owner === p)) || (d && !(tb && tb.def.cur === 'dia'))); }

  var cfg = { delay: 750, next: 3500, nNpc: null };   
  function whyNotSit(def, amt) {
    var p = P();
    if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232';
    if (p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u4e0d\u958b\u653e';
    if (!on()) return '\u724c\u684c\u4eca\u5929\u4e0d\u958b';
    if (tb) return '\u4f60\u5df2\u7d93\u5750\u5728' + tb.def.n;
    if (!curReady(def.cur)) return CURS[def.cur] + '\u66ab\u6642\u4e0d\u80fd\u7528';
    if (hasPending()) { refundStale(); if (hasPending()) return pendMsg(); }
    amt = Math.floor(Number(amt));
    if (def.nomax) { if (!(amt >= def.min)) return '\u8cb7\u5165\u81f3\u5c11 ' + fmt(def.min); if (amt > def.max) return '\u8cb7\u5165\u6700\u591a ' + fmt(def.max); }
    else if (!(amt >= def.min && amt <= def.max)) return '\u8cb7\u5165\u8981\u5728 ' + fmt(def.min) + '\uff5e' + fmt(def.max) + ' \u4e4b\u9593';
    if (balance(def.cur) < amt) return CURS[def.cur] + '\u4e0d\u5920\uff08\u4f60\u6709 ' + fmt(balance(def.cur)) + '\uff09';
    return '';
  }
  function buyIn(tableId, amt, opt) {
    var def = TBL[tableId]; if (!def) return { ok: false, msg: '\u6c92\u6709\u9019\u4e00\u684c' };
    var why = whyNotSit(def, amt); if (why) return { ok: false, msg: why };
    amt = Math.floor(Number(amt));
    var p = P();
    if (!debit(def.cur, amt)) return { ok: false, msg: CURS[def.cur] + '\u6263\u4e0d\u4e0b\u4f86\uff0c\u6c92\u6709\u5165\u5ea7' };
    var nNpc = (opt && opt.nNpc) || cfg.nNpc || (3 + Math.floor(Math.random() * 3));
    tb = newTable(def, amt, nNpc, opt && opt.rng, opt && (opt.hard === 2 || opt.hard === 3) ? opt.hard : !!(opt && opt.hard));
    tb.owner = p; tb.p3In = amt;   
    try { if (W.__afkGameHall) W.__afkGameHall.statAdd('poker', def.cur, amt, 0, 0, false); } catch (e) {}   
    if (def.cur === 'dia') {
      if (!writeDia({ t: def.id, stack: amt, hb: Date.now(), tab: TAB_ID })) { diaAdjust(amt); tb = null; return { ok: false, msg: '\u7c4c\u78bc\u7d00\u9304\u5beb\u4e0d\u9032\u53bb\uff0c\u9f8d\u4e4b\u947d\u77f3\u5df2\u9000\u56de' }; }
      heartbeat(true);
    } else { p.afkPoker = { t: def.id, stack: amt, hb: Date.now(), tab: TAB_ID, gid: (def.cur === 'blood' && W.__afkGam) ? W.__afkGam.id() : undefined }; safeSave(); }
    sys('<span class="text-emerald-300">\ud83c\udccf \u5728' + esc(tblName()) + '\u7528' + esc(amtTxt(def.cur, amt)) + '\u63db\u4e86\u7c4c\u78bc\u5165\u5ea7\u3002</span>');
    try { if (typeof updateUI === 'function') updateUI(); } catch (e) {}
    return { ok: true, table: tb };
  }
  
  function topUp(amt) {
    if (!tb || (tb.hand && !tb.hand.done)) return { ok: false, msg: '\u9019\u624b\u6253\u5b8c\u624d\u80fd\u88dc' };
    var def = tb.def, s = tb.seats[0], p = P();
    amt = Math.floor(Number(amt));
    if (!p || tb.owner !== p) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232' };
    if (!(amt > 0) || s.stack + amt > def.max) return { ok: false, msg: '\u684c\u4e0a\u6700\u591a ' + fmt(def.max) };
    if (balance(def.cur) < amt) return { ok: false, msg: CURS[def.cur] + '\u4e0d\u5920' };
    if (!debit(def.cur, amt)) return { ok: false, msg: CURS[def.cur] + '\u6263\u4e0d\u4e0b\u4f86' };
    s.stack += amt; if (tb.p3In > 0) tb.p3In += amt;
    try { if (W.__afkGameHall) W.__afkGameHall.statAdd('poker', def.cur, amt, 0, 0, false); } catch (e) {}
    if (def.cur === 'dia' && !writeDia({ t: def.id, stack: s.stack, hb: Date.now(), tab: TAB_ID })) { s.stack -= amt; diaAdjust(amt); return { ok: false, msg: '\u7c4c\u78bc\u7d00\u9304\u5beb\u4e0d\u9032\u53bb\uff0c\u9f8d\u4e4b\u947d\u77f3\u5df2\u9000\u56de' }; }
    persist();
    return { ok: true };
  }
  
  function cashOut() {
    if (!tb) return { ok: false, msg: '\u4f60\u6c92\u6709\u5750\u5728\u724c\u684c' };
    var p = P(), def = tb.def, s = tb.seats[0];
    if (!p || tb.owner !== p) { closeTable(); return { ok: false, msg: '\u89d2\u8272\u5df2\u7d93\u63db\u4e86\uff0c\u7c4c\u78bc\u6703\u5728\u8b80\u6a94\u6642\u63db\u56de' }; }
    stopTimer();
    if (tb.hand && !tb.hand.done && inHand(s)) { s.folded = true; s.last = '\u68c4\u724c'; }
    if (tb.hand && !tb.hand.done) tb.hand.abandoned = true;
    var n = s.stack;
    if (def.cur === 'dia') {
      if (!credit('dia', n)) { persist(); return { ok: false, msg: '\u9f8d\u4e4b\u947d\u77f3\u5e33\u6236\u5fd9\u788c\u4e2d\uff0c\u8acb\u518d\u6309\u4e00\u6b21\u96e2\u5ea7' }; }
      writeDia(null); heartbeat(false);
    } else {
      if (!credit(def.cur, n, p)) { persist(); return { ok: false, msg: CURS[def.cur] + '\u66ab\u6642\u63db\u4e0d\u56de\u4f86\uff0c\u8acb\u518d\u6309\u4e00\u6b21\u96e2\u5ea7' }; }
      if (p.afkPoker && p.afkPoker.gid && W.__afkGam) W.__afkGam.done(p.afkPoker.gid);
      delete p.afkPoker; safeSave();
    }
    try { if (W.__afkGameHall) W.__afkGameHall.statAdd('poker', def.cur, 0, n, 0, false); } catch (e) {}   
    try { if (def.cur === 'dia' && tb.p3In > 0 && n - tb.p3In > 10000000 && typeof W.__afkPet3DreamWin === 'function') W.__afkPet3DreamWin('poker', n - tb.p3In); } catch (e) {}    
    sys('<span class="text-emerald-300">\ud83c\udccf \u96e2\u958b' + esc(def.n) + '\uff0c\u7c4c\u78bc\u63db\u56de' + esc(amtTxt(def.cur, n)) + '\u3002</span>');
    try { if (typeof updateUI === 'function') updateUI(); if (typeof renderTabs === 'function' && def.cur === 'blood') renderTabs(); } catch (e) {}
    closeTable();
    return { ok: true, n: n };
  }
  
  function topTarget(def) { return def.nomax ? def.min : def.max; }
  function tblName() { return tb ? tb.def.n + (tb.dream ? '\u30fb\u5922\u8277' : tb.legend ? '\u30fb\u50b3\u5947' : tb.hard ? '\u30fb\u8d85\u96e3' : '') : ''; }
  function closeTable() { stopTimer(); heartbeat(false); tb = null; hideWin(); }

  
  var timer = null;
  function stopTimer() { if (timer) { clearTimeout(timer); timer = null; } }
  function later(fn, ms) { stopTimer(); timer = setTimeout(function () { timer = null; try { fn(); } catch (e) { console.warn('[AFK-poker]', e); } }, ms); }
  var ui = { raise: false, to: 0, msg: '', min: false, autoNext: 0 };
  function ownerOk() { if (tb && tb.owner !== P()) { closeTable(); return false; } return !!tb; }
  function dealNext() {
    if (!ownerOk()) return;
    if (tb.hand && !tb.hand.done) return;
    var me = tb.seats[0];
    if (me.stack <= 0) { render(); return; }
    ui.raise = false; ui.msg = '';
    if (!startHand(tb)) { render(); return; }
    persist();   
    render(); pump();
  }
  function pump() {
    if (!ownerOk() || !tb.hand) return;
    var H = tb.hand;
    if (H.done) return handEnd();
    var s = tb.seats[H.toAct];
    if (!s) return;
    if (s.human) { render(); return; }
    later(function () { if (!ownerOk() || tb.hand !== H || H.done) return; npcAct(tb, H.toAct); render(); pump(); }, cfg.delay);
  }
  function handEnd() {
    var H = tb.hand, res = H.result, lines = [];
    res.pots.forEach(function (pt, k) {
      var names = pt.win.map(function (i) { return tb.seats[i].name; }).join('\u3001');
      if (pt.el.length === 1) lines.push(names + (k === 0 ? ' \u8d0f\u5f97\u5e95\u6c60 ' : ' \u62ff\u4e0b\u908a\u6c60 ') + fmt(pt.net));
      else lines.push(names + (pt.win.length > 1 ? ' \u4ee5' + pt.hand + '\u5e73\u5206' : ' \u4ee5' + pt.hand + '\u8d0f\u5f97') + (k === 0 ? '\u5e95\u6c60 ' : '\u908a\u6c60 ') + fmt(pt.net));
    });
    if (res.rake > 0) lines.push('\u62bd\u6c34 ' + fmt(res.rake));
    if (res.legendBonus > 0) lines.push((tb && tb.dream ? '\u64ca\u6557\u5922\u8277\u52a0\u8d08 ' : '\u64ca\u6557\u50b3\u5947\u52a0\u8d08 ') + fmt(res.legendBonus));
    var fresh = refillNpcs(tb);
    ui.msg = lines.concat(fresh).join('\uff1b');
    persist();
    render();
    if (tb.seats[0].stack > 0 && cfg.next >= 0) later(dealNext, cfg.next);
  }
  function humanAct(type, to) {
    if (!ownerOk() || !tb.hand || tb.hand.done || tb.hand.toAct !== 0) return { ok: false };
    var r = act(tb, 0, type, to);
    if (!r.ok) { ui.msg = r.err; render(); return r; }
    ui.raise = false;
    persist();
    render(); pump();
    return r;
  }

  
  function css() {
    if (document.getElementById('afk-poker-css')) return;
    var s = document.createElement('style'); s.id = 'afk-poker-css';
    s.textContent = ''
      + '.pk-win{position:fixed;z-index:75;left:50%;transform:translateX(-50%);top:calc(var(--orig-bar-h,0px) + 6px);width:min(96vw,440px);'
      + 'max-height:calc(100vh - var(--orig-bar-h,0px) - var(--m-nav-h,0px) - 12px);max-height:calc(100dvh - var(--orig-bar-h,0px) - var(--m-nav-h,0px) - 12px);'
      + 'overflow-y:auto;overscroll-behavior:contain;background:radial-gradient(ellipse at 50% 35%,#14532d,#052e16 75%);border:2px solid #a16207;border-radius:12px;box-shadow:0 18px 40px #000c;'
      + 'color:#e2e8f0;font-family:Arial,"Microsoft JhengHei",sans-serif;font-size:13px;touch-action:manipulation;box-sizing:border-box}'
      + '.pk-win *{box-sizing:border-box}'
      + '.pk-head{display:flex;align-items:center;gap:6px;padding:6px 8px;background:#1c1206e6;border-bottom:1px solid #a16207;position:sticky;top:0;z-index:2}'
      + '.pk-head{cursor:move;touch-action:none;user-select:none;-webkit-user-select:none}.pk-head .pk-hb{cursor:pointer}.pk-ball{touch-action:none}'
      + '.pk-title{flex:1;min-width:0;font-weight:800;color:#fde68a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
      + '.pk-title small{color:#d6d3d1;font-weight:600;margin-left:4px}'
      + '.pk-hb{min-width:34px;height:30px;border:1px solid #d9bd70;border-radius:6px;background:#151b25;color:#fff3cf;font-size:13px;font-weight:700;padding:0 8px;cursor:pointer}'
      + '.pk-opps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;padding:7px}'
      + '.pk-seat{position:relative;background:#0b1a12d9;border:1px solid #365314;border-radius:8px;padding:4px 5px;min-height:74px}'
      + '.pk-seat.turn{border-color:#facc15;box-shadow:0 0 0 1px #facc15,0 0 10px #facc1588}'
      + '.pk-seat.fold{opacity:.45}.pk-seat.win{border-color:#f59e0b;background:#422006d9}'
      + '.pk-nm{font-weight:800;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:16px}'
      + '.pk-tag{font-size:10px;color:#a3e635;font-weight:700;margin-left:3px}'
      + '.pk-stk{font-size:11.5px;color:#fde68a}'
      + '.pk-last{font-size:11px;color:#cbd5e1;min-height:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
      + '.pk-hn{font-size:11px;color:#fbbf24;font-weight:700}'
      + '.pk-d{position:absolute;top:3px;right:3px;width:16px;height:16px;border-radius:50%;background:#f8fafc;color:#0f172a;font-size:10px;font-weight:900;display:flex;align-items:center;justify-content:center}'
      + '.pk-cards{display:flex;gap:2px;margin:2px 0}'
      + '.pk-c{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:40px;height:56px;border-radius:5px;background:#f8fafc;color:#0f172a;border:1px solid #94a3b8;font-weight:800;line-height:1;box-shadow:0 1px 2px #0008;flex:0 0 auto}'
      + '.pk-c b{font-size:17px}.pk-c i{font-style:normal;font-size:18px;margin-top:1px}.pk-c.r{color:#dc2626}'
      + '.pk-c.bk{background:repeating-linear-gradient(45deg,#7f1d1d 0 4px,#991b1b 4px 8px);border-color:#fca5a5}'
      + '.pk-c.em{background:#ffffff0d;border:1px dashed #ffffff40;box-shadow:none}'
      + '.pk-c.sm{width:24px;height:33px;border-radius:4px}.pk-c.sm b{font-size:11px}.pk-c.sm i{font-size:11px}'
      + '.pk-c.lg{width:50px;height:70px}.pk-c.lg b{font-size:21px}.pk-c.lg i{font-size:22px}'
      + '.pk-mid{text-align:center;padding:4px 6px 6px}'
      + '.pk-board{display:flex;justify-content:center;gap:4px}'
      + '.pk-pot{margin-top:5px;font-weight:800;color:#fde68a}'
      + '.pk-msg{margin:4px 8px;min-height:18px;padding:4px 7px;border-radius:6px;background:#0008;color:#fef3c7;font-size:12.5px;line-height:1.45}'
      + '.pk-me{display:flex;align-items:center;gap:8px;margin:0 7px 6px;padding:6px 8px;border-radius:9px;background:#0b1a12e6;border:1px solid #4d7c0f}'
      + '.pk-me.turn{border-color:#facc15;box-shadow:0 0 0 1px #facc15}.pk-me.win{border-color:#f59e0b;background:#422006e6}'
      + '.pk-me .pk-info{flex:1;min-width:0}'
      + '.pk-acts{display:flex;gap:6px;padding:0 7px 8px;flex-wrap:wrap}'
      + '.pk-acts button,.pk-rz button{flex:1 1 0;min-height:42px;border-radius:8px;border:1px solid #64748b;background:#1e293b;color:#f1f5f9;font-weight:800;font-size:14px;cursor:pointer;padding:0 6px}'
      + '.pk-acts button.f{background:#450a0a;border-color:#b91c1c;color:#fecaca}'
      + '.pk-acts button.c{background:#14532d;border-color:#22c55e;color:#dcfce7}'
      + '.pk-acts button.r{background:#713f12;border-color:#f59e0b;color:#fef3c7}'
      + '.pk-acts button[disabled]{opacity:.4;cursor:not-allowed}'
      + '.pk-rz{padding:0 7px 8px}.pk-rz .row{display:flex;gap:5px;margin-bottom:6px}.pk-rz .row button{min-height:36px;font-size:12.5px}'
      + '.pk-rz input[type=range]{width:100%;margin:2px 0 6px}'
      + '.pk-rz .amt{text-align:center;font-weight:800;color:#fde68a;font-size:15px}'
      + '.pk-ball{position:fixed;z-index:75;right:12px;bottom:calc(var(--m-nav-h,0px) + 140px);width:54px;height:54px;border-radius:50%;border:2px solid #d9bd70;'
      + 'background:radial-gradient(circle at 40% 35%,#166534,#052e16);color:#fde68a;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 16px #000b;user-select:none}'
      + '.pk-ball b{font-size:20px;line-height:1}.pk-ball span{font-size:10px;font-weight:800;margin-top:1px}'
      + '.pk-ball.turn{border-color:#facc15;box-shadow:0 0 12px #facc15cc;animation:pk-pulse .9s ease-in-out infinite}'
      + '@keyframes pk-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}'
      + '.pk-lobby{background:#0f172af7}.pk-lobby-body{padding:8px}'
      + '#afk-pk-lobby .afk-ax.pk-tbl .pk-lv button{background:#1e293b;border-color:#475569;color:#cbd5e1;padding:6px 10px}#afk-pk-lobby .afk-ax.pk-tbl .pk-lv button.on{background:#7f1d1d;border-color:#f87171;color:#fff}#afk-pk-lobby .afk-ax.pk-tbl .pk-lv button.n.on{background:#166534;border-color:#4ade80}'
      + '.afk-ax.pk-tbl .pk-lv{display:inline-flex;align-items:center;gap:4px;font-size:13px;color:#cbd5e1}#interaction-content .afk-ax.pk-tbl .pk-lv button{background:#1e293b;border-color:#475569;color:#cbd5e1;padding:6px 10px}#interaction-content .afk-ax.pk-tbl .pk-lv button.on{background:#7f1d1d;border-color:#f87171;color:#fff}#interaction-content .afk-ax.pk-tbl .pk-lv button.n.on{background:#166534;border-color:#4ade80}'
      + '.afk-ax.pk-tbl input{width:110px;background:#0f172a;color:#fde68a;border:1px solid #475569;border-radius:6px;padding:6px 8px;font-size:14px}';
    document.head.appendChild(s);
  }
  function cardHtml(c, cls) {
    if (c == null) return '<span class="pk-c em ' + (cls || '') + '"></span>';
    if (c === 'back') return '<span class="pk-c bk ' + (cls || '') + '"></span>';
    var r = cRank(c), su = cSuit(c);
    return '<span class="pk-c ' + (su === 1 || su === 2 ? 'r ' : '') + (cls || '') + '" aria-label="' + esc(cardTxt(c)) + '"><b>' + (RANK_TXT[r] || r) + '</b><i>' + SUIT[su] + '</i></span>';
  }
  var el = function (id) { return document.getElementById(id); };
  function isMobileHidden() {
    var b = document.body;
    if (!b.classList.contains('m-mobile') || b.classList.contains('m-unified')) return false;   
    return !b.classList.contains('mview-center') || b.classList.contains('mlog-open');
  }
  var visObs = null;
  function updateVis() {
    var hide = isMobileHidden(), w = el('afk-pk-win'), b = el('afk-pk-ball'), l = el('afk-pk-lobby');
    if (w) w.style.visibility = hide ? 'hidden' : '';
    if (b) b.style.visibility = hide ? 'hidden' : '';
    if (l) l.style.visibility = hide ? 'hidden' : '';
  }
  function watchVis() { if (!visObs && typeof MutationObserver === 'function') { visObs = new MutationObserver(updateVis); visObs.observe(document.body, { attributes: true, attributeFilter: ['class'] }); } }
  
  var POS_KEY = { win: 'afk_pk_winpos', ball: 'afk_pk_ballpos' };
  function barTop() { try { var b = el('_orig_pbar'); if (b) { var h = b.getBoundingClientRect().height; if (h > 0) return Math.ceil(h) + 6; } } catch (e) {} return 0; }
  function usableBottom() { try { var n = el('m-nav'); if (n && getComputedStyle(n).display !== 'none') return n.getBoundingClientRect().top; } catch (e) {} return innerHeight; }
  function clampPos(node, x, y) {
    var bt = barTop(), w = node.offsetWidth || 60, h = node.offsetHeight || 40;
    return { x: Math.max(0, Math.min(Math.max(0, innerWidth - w), x)), y: Math.max(bt, Math.min(Math.max(bt, usableBottom() - Math.min(h, 80)), y)) };
  }
  function setPos(node, x, y) { node.style.left = x + 'px'; node.style.top = y + 'px'; node.style.right = 'auto'; node.style.bottom = 'auto'; node.style.transform = 'none'; }
  function savePos(node, key) { try { localStorage.setItem(key, JSON.stringify({ left: parseInt(node.style.left, 10), top: parseInt(node.style.top, 10) })); } catch (e) {} }
  function restorePos(node, key) {
    var p = null; try { p = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
    if (!p || typeof p.left !== 'number' || typeof p.top !== 'number') return;
    var c = clampPos(node, p.left, p.top); setPos(node, c.x, c.y);
  }
  function resetPos(node, key) {
    try { localStorage.removeItem(key); } catch (e) {}
    node.style.left = ''; node.style.top = ''; node.style.right = ''; node.style.bottom = ''; node.style.transform = '';
  }
  
  function makeDraggable(node, handleSel, key) {
    if (node._pkDrag) return; node._pkDrag = true;
    var drag = null;
    node.addEventListener('pointerdown', function (e) {
      if (e.button != null && e.button !== 0) return;
      if (handleSel && !(e.target.closest && e.target.closest(handleSel))) return;
      if (e.target.closest && e.target.closest('button,input,select,a')) return;
      var r = node.getBoundingClientRect();
      drag = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top, sx: e.clientX, sy: e.clientY, moved: false };
      try { node.setPointerCapture(e.pointerId); } catch (er) {}
    });
    node.addEventListener('pointermove', function (e) {
      if (!drag || drag.id !== e.pointerId) return;
      if (!drag.moved && Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) < 5) return;   
      drag.moved = true;
      var c = clampPos(node, e.clientX - drag.dx, e.clientY - drag.dy); setPos(node, c.x, c.y);
      e.preventDefault();
    });
    function end(e) {
      if (!drag || drag.id !== e.pointerId) return;
      try { node.releasePointerCapture(e.pointerId); } catch (er) {}
      if (drag.moved) { savePos(node, key); node._pkDragged = Date.now(); }
      drag = null;
    }
    node.addEventListener('pointerup', end);
    node.addEventListener('pointercancel', end);
    if (handleSel) node.addEventListener('dblclick', function (e) {
      if (!(e.target.closest && e.target.closest(handleSel)) || e.target.closest('button')) return;
      resetPos(node, key);
    });
  }
  
  function justDragged(node) { return node && node._pkDragged && Date.now() - node._pkDragged < 350; }
  var pkResizeT = 0;
  W.addEventListener('resize', function () {
    clearTimeout(pkResizeT);
    pkResizeT = setTimeout(function () {
      ['afk-pk-win', 'afk-pk-lobby', 'afk-pk-ball'].forEach(function (id) {
        var n = el(id); if (!n || n.style.display === 'none' || n.style.transform !== 'none') return;
        var c = clampPos(n, parseInt(n.style.left, 10) || 0, parseInt(n.style.top, 10) || 0); setPos(n, c.x, c.y);
      });
    }, 150);
  });
  function ensureWin() {
    css();
    var w = el('afk-pk-win');
    if (!w) {
      w = document.createElement('div'); w.id = 'afk-pk-win'; w.className = 'pk-win';
      w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', '\u5fb7\u5dde\u64b2\u514b');
      document.body.appendChild(w);
      makeDraggable(w, '.pk-head', POS_KEY.win);
      w.addEventListener('click', onClick);
      w.addEventListener('input', function (ev) {
        if (ev.target.id !== 'pk-rz-range') return;
        ui.to = Math.floor(Number(ev.target.value)); var L = tb && tb.hand && legal(tb, 0);
        if (L && ui.to > L.maxTo - tb.def.sb) ui.to = L.maxTo;
        var a = el('pk-rz-amt'); if (a && L) a.textContent = rzLabel(L, ui.to);
      });
    }
    watchVis();
    return w;
  }
  function rzLabel(L, to) { return (to >= L.maxTo ? '\u5168\u4e0b ' : (L.cur === 0 ? '\u4e0b\u6ce8 ' : '\u52a0\u6ce8\u5230 ')) + fmt(to); }
  function hideWin() { var w = el('afk-pk-win'), b = el('afk-pk-ball'); if (w) w.style.display = 'none'; if (b) b.style.display = 'none'; ui.min = false; }
  function openWin() {
    if (!tb) return;
    closeLobby();
    try { if (document.body.classList.contains('m-mobile') && W.__afkm && typeof W.__afkm.setView === 'function') W.__afkm.setView('center'); } catch (e) {}
    try { var tic = el('town-interaction-container'); if (tic && !tic.classList.contains('hidden') && tic.querySelector('.pk-tbl') && typeof W.closeNpcInteraction === 'function') W.closeNpcInteraction(); } catch (e) {}
    ui.min = false; var w = ensureWin(); w.style.display = ''; var b = el('afk-pk-ball'); if (b) b.style.display = 'none';
    render(); restorePos(w, POS_KEY.win); updateVis();
  }
  function toBall() {
    ui.min = true; var w = el('afk-pk-win'); if (w) w.style.display = 'none';
    var b = el('afk-pk-ball');
    if (!b) { css(); b = document.createElement('div'); b.id = 'afk-pk-ball'; b.className = 'pk-ball'; b.setAttribute('role', 'button'); b.setAttribute('aria-label', '\u6253\u958b\u724c\u684c'); document.body.appendChild(b); makeDraggable(b, null, POS_KEY.ball); b.addEventListener('click', function () { if (justDragged(b)) return; openWin(); }); }
    b.style.display = ''; render(); restorePos(b, POS_KEY.ball); updateVis();
  }
  function seatHtml(i) {
    var H = tb.hand, s = tb.seats[i], res = H && H.done && H.result, show = res && res.showdown && inHand(s);
    var cls = 'pk-seat' + (H && !H.done && H.toAct === i ? ' turn' : '') + (s.folded || s.out ? ' fold' : '') + (s.won > 0 && H && H.done ? ' win' : '');
    var cards = '';
    if (H && !s.out && s.hole.length) cards = s.hole.map(function (c) { return cardHtml(show ? c : (s.folded ? null : 'back'), 'sm'); }).join('');
    var last = H && H.done ? (s.won > 0 ? '\u8d0f\u5f97 ' + fmtS(s.won) : (s.folded ? '\u68c4\u724c' : '')) : (s.last || '');
    return '<div class="' + cls + '">' + (tb.button === i ? '<span class="pk-d">D</span>' : '')
      + '<div class="pk-nm">' + esc(s.name) + '<span class="pk-tag">' + esc((PERS[s.pers] || {}).tag || '') + '</span></div>'
      + '<div class="pk-stk">' + fmtS(s.stack) + '</div>'
      + '<div class="pk-cards">' + cards + '</div>'
      + '<div class="pk-last">' + esc(last) + '</div>'
      + (show ? '<div class="pk-hn">' + esc(handName(s.score)) + '</div>' : '') + '</div>';
  }
  function render() {
    if (!tb) return;
    var b = el('afk-pk-ball');
    if (ui.min) {
      if (b) { var turn = tb.hand && !tb.hand.done && tb.hand.toAct === 0; b.className = 'pk-ball' + (turn ? ' turn' : ''); b.innerHTML = '<b>\u2660\ufe0e</b><span>' + (turn ? '\u8f2a\u5230\u4f60' : fmtS(tb.seats[0].stack)) + '</span>'; }
      return;
    }
    var w = el('afk-pk-win'); if (!w || w.style.display === 'none') return;
    var def = tb.def, H = tb.hand, me = tb.seats[0], i;
    var h = '<div class="pk-head"><div class="pk-title">\u2660\ufe0e ' + esc(tblName()) + '<small>\u76f2\u6ce8 ' + fmtS(def.sb) + '\uff0f' + fmtS(def.bb) + '\u30fb\u62bd\u6c34 3%</small></div>'
      + '<button type="button" class="pk-hb" data-pk="min" aria-label="\u7e2e\u5c0f">\uff0d</button><button type="button" class="pk-hb" data-pk="leave">\u96e2\u5ea7</button></div>';
    h += '<div class="pk-opps">'; for (i = 1; i < tb.seats.length; i++) h += seatHtml(i); h += '</div>';
    var board = []; for (i = 0; i < 5; i++) board.push(cardHtml(H ? H.board[i] : null));
    h += '<div class="pk-mid"><div class="pk-board">' + board.join('') + '</div><div class="pk-pot">\u5e95\u6c60 ' + fmt(H ? potTotal(tb) : 0) + '</div></div>';
    h += '<div class="pk-msg" id="pk-msg">' + esc(ui.msg || (H && H.log.length ? H.log[H.log.length - 1] : '')) + '</div>';
    var myTurn = H && !H.done && H.toAct === 0, won = H && H.done && me.won > 0;
    var myHand = H && me.hole.length && !me.out ? (H.board.length >= 3 ? handName(evaluate(me.hole.concat(H.board))) : (cRank(me.hole[0]) === cRank(me.hole[1]) ? '\u4e00\u5c0d' : '')) : '';
    h += '<div class="pk-me' + (myTurn ? ' turn' : '') + (won ? ' win' : '') + '"><div class="pk-cards">' + (H && me.hole.length ? me.hole.map(function (c) { return cardHtml(c, 'lg'); }).join('') : cardHtml(null, 'lg') + cardHtml(null, 'lg')) + '</div>'
      + '<div class="pk-info"><div class="pk-nm">\u4f60' + (tb.button === 0 ? '\u3000(D)' : '') + '</div><div class="pk-stk">\u7c4c\u78bc ' + fmt(me.stack) + '</div>'
      + '<div class="pk-last">' + esc(H && H.done ? (won ? '\u8d0f\u5f97 ' + fmt(me.won) : (me.folded ? '\u68c4\u724c' : '')) : (me.last || '')) + '</div>'
      + (myHand ? '<div class="pk-hn">' + esc(myHand) + '</div>' : '') + '</div></div>';
    if (myTurn) {
      var L = legal(tb, 0);
      if (ui.raise && L.canRaise) {
        var pot = potTotal(tb), pre = function (f) { return Math.max(L.minTo, Math.min(L.maxTo, H.cur + Math.max(H.minRaise, roundTo(tb, (pot + L.toCall) * f)))); };
        if (!(ui.to >= L.minTo && ui.to <= L.maxTo)) ui.to = L.minTo;
        h += '<div class="pk-rz"><div class="amt" id="pk-rz-amt">' + rzLabel(L, ui.to) + '</div>'
          + '<input type="range" id="pk-rz-range" min="' + L.minTo + '" max="' + L.maxTo + '" step="' + def.sb + '" value="' + ui.to + '" aria-label="\u52a0\u6ce8\u91d1\u984d">'
          + '<div class="row"><button type="button" data-pk="to:' + L.minTo + '">\u6700\u5c0f</button><button type="button" data-pk="to:' + pre(0.5) + '">\u534a\u6c60</button><button type="button" data-pk="to:' + pre(1) + '">\u4e00\u6c60</button><button type="button" data-pk="to:' + L.maxTo + '">\u5168\u4e0b</button></div>'
          + '<div class="row"><button type="button" data-pk="rzno">\u53d6\u6d88</button><button type="button" class="r" data-pk="rzok" style="background:#713f12;border-color:#f59e0b;color:#fef3c7">\u78ba\u5b9a</button></div></div>';
      } else {
        h += '<div class="pk-acts"><button type="button" class="f" data-pk="fold">\u68c4\u724c</button>'
          + (L.canCheck ? '<button type="button" class="c" data-pk="check">\u904e\u724c</button>' : '<button type="button" class="c" data-pk="call">' + (L.callAmt >= me.stack ? '\u5168\u4e0b ' : '\u8ddf\u6ce8 ') + fmtS(L.callAmt) + '</button>')
          + (L.canRaise ? '<button type="button" class="r" data-pk="raise">' + (L.canCheck ? '\u4e0b\u6ce8' : '\u52a0\u6ce8') + '</button>' : '') + '</div>';
      }
    } else if (!H || H.done) {
      if (me.stack <= 0 || me.stack < def.min) {
        var room = topTarget(def) - me.stack, can = Math.min(room, balance(def.cur));
        h += '<div class="pk-acts">' + (can > 0 && me.stack + can >= def.min ? '<button type="button" class="c" data-pk="topup">\u88dc\u5230 ' + fmtS(me.stack + can) + '</button>' : '')
          + (me.stack > 0 ? '<button type="button" data-pk="next">\u4e0b\u4e00\u624b</button>' : '') + '<button type="button" class="f" data-pk="leave">\u96e2\u5ea7</button></div>';
      } else h += '<div class="pk-acts"><button type="button" class="c" data-pk="next">\u4e0b\u4e00\u624b</button></div>';
    }
    w.innerHTML = h;
  }
  function onClick(ev) {
    var b = ev.target.closest('[data-pk]'); if (!b || b.disabled) return;
    var a = b.getAttribute('data-pk');
    if (a === 'min') return toBall();
    if (a === 'leave') {
      var mid = tb && tb.hand && !tb.hand.done && inHand(tb.seats[0]);
      if (mid && !b.hasAttribute('data-sure')) { b.setAttribute('data-sure', '1'); b.textContent = '\u78ba\u5b9a\u96e2\u5ea7'; ui.msg = '\u9019\u624b\u9084\u6c92\u6253\u5b8c\uff0c\u73fe\u5728\u96e2\u5ea7\u5c31\u7b97\u68c4\u724c\u3002'; var m = el('pk-msg'); if (m) m.textContent = ui.msg; return; }
      var r = cashOut(); if (!r.ok) { ui.msg = r.msg; render(); } return;
    }
    if (a === 'next') { stopTimer(); return dealNext(); }
    if (a === 'topup') { var def = tb.def, amt = Math.min(topTarget(def) - tb.seats[0].stack, balance(def.cur)); var t = topUp(amt); ui.msg = t.ok ? '\u88dc\u597d\u4e86\u7c4c\u78bc\u3002' : t.msg; render(); if (t.ok && cfg.next >= 0) later(dealNext, cfg.next); return; }
    if (a === 'fold' || a === 'check' || a === 'call') return humanAct(a);
    if (a === 'raise') { ui.raise = true; ui.to = legal(tb, 0).minTo; return render(); }
    if (a === 'rzno') { ui.raise = false; return render(); }
    if (a.indexOf('to:') === 0) { ui.to = Math.floor(Number(a.slice(3))); return render(); }
    if (a === 'rzok') return humanAct('raise', ui.to);
  }

  
  function closeLobby() { var l = el('afk-pk-lobby'); if (l) l.style.display = 'none'; }
  
  function syncNav() { var b = el('m-afk-nav-poker'), p = P(); if (b) b.style.display = (p && p.classicMode) ? 'none' : ''; }
  function openLobby() {
    var p = P();
    if (!p || p.classicMode || !on()) return false;
    
    try { if (document.body.classList.contains('m-mobile') && W.__afkm && typeof W.__afkm.setView === 'function') W.__afkm.setView('center'); } catch (e) {}
    css();
    var l = el('afk-pk-lobby');
    if (!l) {
      l = document.createElement('div'); l.id = 'afk-pk-lobby'; l.className = 'pk-win pk-lobby';
      l.setAttribute('role', 'dialog'); l.setAttribute('aria-label', '\u5fb7\u5dde\u64b2\u514b\u724c\u684c');
      l.innerHTML = '<div class="pk-head"><div class="pk-title">\u2660\ufe0e \u5fb7\u5dde\u64b2\u514b<small>\u8377\u5b98\u6d1b\u8482\u7684\u724c\u684c</small></div><button type="button" class="pk-hb" data-pkl="close" aria-label="\u95dc\u9589">\u2715</button></div><div class="pk-lobby-body" id="afk-pk-lobby-body"></div>';
      l.querySelector('[data-pkl="close"]').addEventListener('click', closeLobby);
      document.body.appendChild(l);
      makeDraggable(l, '.pk-head', POS_KEY.win);
    }
    watchVis();
    l.style.display = '';
    panel(el('afk-pk-lobby-body'));
    restorePos(l, POS_KEY.win);
    updateVis();
    return true;
  }

  
  var NPC_ID = 'npc_afk_poker', NPC_N = '\u6d1b\u8482', NPC_T = '\u5fb7\u5dde\u64b2\u514b';
  var sel = {}, selHard = {};   
  var lastPanel = null;
  function panel(div) {
    if (!div) return;
    lastPanel = div;
    var K = W.__afkNpcKit; if (K && K.css) K.css();
    css();
    var p = P();
    if (!p || p.classicMode || !on()) { div.innerHTML = '<div class="afk-ax"><p class="ax-lore">\u300c\u4eca\u5929\u4e0d\u958b\u684c\u3002\u300d</p></div>'; return; }
    refundStale();
    var h = '<div class="afk-ax pk-tbl"><p class="ax-lore">\u6d1b\u8482\u4fd0\u843d\u5730\u6d17\u8457\u724c\uff1a\u300c\u7121\u9650\u6ce8\u5fb7\u5dde\u64b2\u514b\uff0c\u8f38\u8d0f\u90fd\u7b97\u4f60\u81ea\u5df1\u7684\u3002\u7c4c\u78bc\u5728\u96e2\u5ea7\u6642\u63db\u56de\u4f86\uff1b\u724c\u6253\u5230\u4e00\u534a\u8d70\u4eba\uff0c\u90a3\u624b\u5c31\u7576\u4f60\u68c4\u724c\u3002\u300d</p>';
    var GH = W.__afkGameHall;
    if (GH && GH.on && GH.on()) h += '<div class="ax-row"><div class="ax-main"><div><div class="ax-name">\ud83c\udfb0 \u904a\u6232\u5ef3</div><div class="ax-desc">\u767e\u5bb6\u6a02\u3001' + esc(GH.SLOT_NAME) + '\uff08\u57c3\u53ca\u62c9\u9738\uff09\u3001' + esc(GH.MARY_NAME || '\u5c0f\u746a\u8389') + '\u3001\u8cfd\u72d7\u5834</div></div></div><div class="ax-act"><button type="button" data-pkn="gh:bac">\u767e\u5bb6\u6a02</button><button type="button" data-pkn="gh:slot">\u62c9\u9738</button><button type="button" data-pkn="gh:mary">\u5c0f\u746a\u8389</button><button type="button" data-pkn="gh:home">\u904a\u6232\u5ef3</button></div></div>';
    if (tb) h += '<div class="ax-row"><div class="ax-main"><div><div class="ax-name">\u4f60\u6b63\u5750\u5728' + esc(tblName()) + '</div><div class="ax-desc">\u7c4c\u78bc ' + fmt(tb.seats[0].stack) + '</div></div></div><div class="ax-act"><button type="button" data-pkn="open">\u56de\u5230\u724c\u684c</button></div></div>';
    TABLES.forEach(function (t) {
      if (!curReady(t.cur)) return;
      var bal = balance(t.cur), v = sel[t.id] != null ? sel[t.id] : (t.nomax ? t.min : Math.max(t.min, Math.min(t.max, bal)));   
      var why = tb ? '' : whyNotSit(t, v);
      h += '<div class="ax-row" data-row="' + t.id + '"><div class="ax-main"><div style="min-width:0"><div class="ax-name">' + esc(t.n) + '</div>'
        + '<div class="ax-desc">\u76f2\u6ce8 ' + fmt(t.sb) + '\uff0f' + fmt(t.bb) + '\u3000\u8cb7\u5165 ' + (t.nomax ? fmt(t.min) + ' \u8d77\uff0c\u7121\u4e0a\u9650' : fmt(t.min) + '\uff5e' + fmt(t.max)) + '\u3000\u62bd\u6c34 3%</div>'
        + '<div class="ax-note">\u4f60\u6709' + esc(amtTxt(t.cur, bal)) + '</div>'
        + (why && !tb ? '<div class="ax-req"><span class="no" style="font-size:12px">' + esc(why) + '</span></div>' : '') + '</div></div>'
        + (tb ? '' : '<div class="ax-act"><span class="pk-lv" role="group" aria-label="\u5c0d\u624b">\u5c0d\u624b\uff1a<button type="button" data-pkn="lv:' + t.id + ':0" class="n' + (selHard[t.id] ? '' : ' on') + '">\u4e00\u822c</button><button type="button" data-pkn="lv:' + t.id + ':1"' + (selHard[t.id] === 1 ? ' class="on"' : '') + '>\u8d85\u96e3</button><button type="button" data-pkn="lv:' + t.id + ':2"' + (selHard[t.id] === 2 ? ' class="on"' : '') + '>\u50b3\u5947</button><button type="button" data-pkn="lv:' + t.id + ':3"' + (selHard[t.id] === 3 ? ' class="on"' : '') + '>\u5922\u8277</button></span><input type="number" inputmode="numeric" min="' + t.min + '"' + (t.nomax ? '' : ' max="' + t.max + '"') + ' step="' + t.bb + '" value="' + v + '" data-pkin="' + t.id + '" aria-label="' + esc(t.n) + '\u8cb7\u5165\u91d1\u984d">'
          + '<button type="button" data-pkn="set:' + t.id + ':min">\u6700\u5c11</button><button type="button" data-pkn="set:' + t.id + ':max">\u6700\u591a</button>'
          + '<button type="button" data-pkn="sit:' + t.id + '"' + (why ? ' disabled' : '') + '>\u5165\u5ea7</button></div>') + '</div>';
    });
    h += '<div class="ax-err" id="pk-npc-err"></div></div>';
    div.innerHTML = h;
    div.oninput = function (ev) { var id = ev.target.getAttribute && ev.target.getAttribute('data-pkin'); if (!id) return; sel[id] = ev.target.value; var t = TBL[id], btn = div.querySelector('[data-pkn="sit:' + id + '"]'); if (btn) btn.disabled = !!whyNotSit(t, sel[id]); };
    div.onclick = function (ev) {
      var bt = ev.target.closest('[data-pkn]'); if (!bt || bt.disabled) return;
      var a = bt.getAttribute('data-pkn').split(':');
      if (a[0] === 'open') return openWin();
      if (a[0] === 'gh') { try { if (typeof W.closeNpcInteraction === 'function') W.closeNpcInteraction(); } catch (e) {} try { W.__afkGameHall.open(a[1]); } catch (e) {} return; }
      if (a[0] === 'set') { var t = TBL[a[1]], bal = balance(t.cur); sel[a[1]] = a[2] === 'min' ? t.min : Math.max(t.min, Math.min(t.max, bal)); return panel(div); }
      if (a[0] === 'lv') { selHard[a[1]] = Number(a[2]) || 0; return panel(div); }
      if (a[0] === 'sit') {
        var r = buyIn(a[1], sel[a[1]] != null ? sel[a[1]] : (div.querySelector('[data-pkin="' + a[1] + '"]') || {}).value, { hard: selHard[a[1]] >= 2 ? selHard[a[1]] : !!selHard[a[1]] });
        if (!r.ok) { var e = div.querySelector('#pk-npc-err'); if (e) e.textContent = r.msg; return; }
        panel(div); openWin(); dealNext();
      }
    };
  }

  
  if (typeof W.loadGame === 'function') {
    var oLoad = W.loadGame;
    W.loadGame = function () {
      try { if (tb) closeTable(); } catch (e) {}
      var r = oLoad.apply(this, arguments);
      setTimeout(function () { try { refundStale(); } catch (e) { console.warn('[AFK-poker] refund', e); } try { closeLobby(); syncNav(); } catch (e) {} }, 800);
      return r;
    };
  }
  W.__afkPoker = {
    TABLES: TABLES, TBL: TBL, PERS: PERS, NPCS: NPCS, CURS: CURS, DIA_KEY: DIA_KEY, BLOOD: BLOOD, NPC_ID: NPC_ID, cfg: cfg,
    evaluate: evaluate, handName: handName, catOf: catOf, cardTxt: cardTxt,
    newTable: newTable, newSeat: newSeat, startHand: startHand, act: act, legal: legal, buildPots: buildPots, potTotal: potTotal,
    equity: equity, npcDecide: npcDecide, npcAct: npcAct, refillNpcs: refillNpcs,
    hardDecide: hardDecide, TUNE: TUNE, DREAM_NPCS: DREAM_NPCS, rangeEquity: rangeEquity, pfPct: pfPct, strength: strength, modelOf: modelOf, RAKE: RAKE, rakeOf: rakeOf, STACK_CAP: STACK_CAP, HARD_NPCS: HARD_NPCS,
    balance: balance, buyIn: buyIn, cashOut: cashOut, topUp: topUp, refundStale: refundStale, humanAct: humanAct, dealNext: dealNext,
    table: function () { return tb; }, openWin: openWin, toBall: toBall, panel: panel, render: render, on: on, openLobby: openLobby, closeLobby: closeLobby
  };
  setTimeout(function () { try { if (P()) refundStale(); } catch (e) {} }, 3000);
  
  setInterval(function () {
    try {
      if (tb || !P() || !hasPending()) return;
      refundStale();
      if (lastPanel && lastPanel.isConnected && !(lastPanel.contains && lastPanel.contains(document.activeElement) && document.activeElement && document.activeElement.tagName === 'INPUT')) panel(lastPanel);
    } catch (e) {}
  }, 5000);
  if (!on()) return;   

  
  
  var navTries = 0;
  function injectNav() {
    if (!el('tab-automation')) return false;
    if (T && T.enabled && T.enabled('gamehall')) return true;   
    if (el('m-afk-nav-poker')) return true;
    var dg = el('m-afk-nav-dograce');
    if (!dg && T && T.enabled && T.enabled('dograce') && navTries < 20) return false;   
    var row = el('m-afk-navrow');
    if (!row) {
      row = document.createElement('div'); row.id = 'm-afk-navrow'; row.className = 'bg-slate-800 p-3 rounded-lg border border-slate-700';
      row.innerHTML = '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">\ud83d\udd0c \u5916\u639b</div><div id="m-afk-navrow-btns" style="display:flex;gap:8px;flex-wrap:wrap;"></div>';
      el('tab-automation').appendChild(row);
    }
    var b = document.createElement('button');
    b.id = 'm-afk-nav-poker'; b.type = 'button';
    b.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500';
    b.style.width = '100%'; b.style.marginTop = '8px';
    b.textContent = '\u2660\ufe0e \u5fb7\u5dde\u64b2\u514b';
    b.addEventListener('click', function () { openLobby(); });
    if (dg && dg.parentNode) dg.parentNode.insertBefore(b, dg.nextSibling); else row.appendChild(b);
    syncNav();
    return true;
  }
  (function tryNav() { if (injectNav()) return; if (++navTries < 40) setTimeout(tryNav, 500); })();
  console.log('[AFK-poker] \u5df2\u555f\u7528\uff1a\u6b50\u745e\u6751\u838a \u5fb7\u5dde\u64b2\u514b');
})();

}catch(e){try{console.error("[pack] afk-poker.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function (root, factory) {
  var E = factory();
  if (typeof module === 'object' && module.exports) module.exports = E;
  else root.__afkSlotSG = E;
})(typeof window !== 'undefined' ? window : this, function () {
  'use strict';
  var COLS = 6, ROWS = 5, CAP_X = 25000, BUY_X = 100, ANTE = 1.25, FS_N = 15, FS_ADD = 5;
  var NAME = '\u6c99\u66b4\u4e4b\u795e\u7684\u796d\u58c7';
  
  var SYMS = [
    { k: 'mask', n: '\u795e\u7684\u9762\u5177', pay: [1000, 2500, 5000] },
    { k: 'scepter', n: '\u96f7\u9706\u6b0a\u6756', pay: [250, 1000, 2500] },
    { k: 'scarab', n: '\u9752\u91d1\u8056\u7532\u87f2', pay: [200, 500, 1500] },
    { k: 'hourglass', n: '\u91d1\u6c99\u6f0f', pay: [150, 200, 1200] },
    { k: 'gem_p', n: '\u7d2b\u5bf6\u77f3', pay: [100, 150, 1000] },
    { k: 'gem_g', n: '\u7da0\u5bf6\u77f3', pay: [80, 120, 800] },
    { k: 'gem_y', n: '\u9ec3\u5bf6\u77f3', pay: [50, 100, 500] },
    { k: 'gem_o', n: '\u6a59\u5bf6\u77f3', pay: [40, 90, 400] },
    { k: 'gem_r', n: '\u7d05\u5bf6\u77f3', pay: [5, 10, 20] }   
  ];
  
  
  
  var K = {
    off: 2.29,     
    offF: 2.0,     
    sc: 0.5,     
    scA: 0.70,    
    scF: 0.75,     
    mu: 0.252,     
    muF: 0.27,     
    dom: 23.5,     
    domF: 23.5,    
    ps: 0.0385     
  };
  var SCAT_PAY = { 4: 300, 5: 500, 6: 10000 };
  
  var CHAIN_Q = [0.95, 0.925, 0.90, 0.875, 0.85, 0.75, 0.63, 0.57, 0.43, 0.31, 0.22, 0.16, 0.03, 0.015, 0.009];
  
  var CHAIN_X = function (j) { return j >= 8 ? 5 : j >= 5 ? 3 : j >= 3 ? 2 : 1; };
  var GIFT = function (w) { return w >= 10 ? 5 : w >= 6 ? 2 : 0; }, GIFT_CAP = 20;
  
  var MV = [[2, 300, 260], [3, 250, 230], [4, 200, 200], [5, 180, 180], [6, 150, 150], [8, 120, 130], [10, 100, 110], [12, 60, 70], [15, 50, 60],
    [20, 40, 50], [25, 25, 32], [50, 12, 16], [100, 5, 7], [250, 1.5, 2.2], [500, 0.5, 0.8], [5000, 0.012, 0.03], [10000, 0.004, 0.012]];
  var mvTot = [0, 0];
  function tables() {
    mvTot = [MV.reduce(function (s, x) { return s + x[1]; }, 0), MV.reduce(function (s, x) { return s + x[2]; }, 0)];
  }
  tables();
  function orbTier(v) { return v >= 500 ? 5 : v >= 100 ? 4 : v >= 20 ? 3 : v >= 8 ? 2 : 1; }
  function pickMv(rng, free) {
    var j = free ? 2 : 1, r = rng() * mvTot[free ? 1 : 0];
    for (var i = 0; i < MV.length; i++) { r -= MV[i][j]; if (r < 0) return MV[i][0]; }
    return 2;
  }
  
  function cell(rng, mode) {
    var free = mode === 'f', off = free ? K.offF : K.off, sc = free ? K.scF : mode === 'a' ? K.scA : K.sc, mu = free ? K.muF : K.mu, dom = free ? K.domF : K.dom;
    var n1 = SYMS.length - 1, symTot = n1 * off + 0.5 * n1 * (n1 - 1) / 2 + dom;
    var r = rng() * (symTot + sc + mu);
    for (var i = 0; i < n1; i++) { r -= off + i * 0.5; if (r < 0) return { s: i }; }
    r -= dom; if (r < 0) return { s: n1 };
    r -= sc; if (r < 0) return { s: 'S' };
    return { s: 'M', v: pickMv(rng, free) };
  }
  function cloneGrid(g) { return g.map(function (col) { return col.map(function (x) { return x.s === 'M' ? { s: 'M', v: x.v } : { s: x.s }; }); }); }
  
  function hasWin(g) {
    var cnt = {};
    for (var c = 0; c < COLS; c++) for (var r = 0; r < ROWS; r++) { var s = g[c][r].s; if (typeof s === 'number') { cnt[s] = (cnt[s] || 0) + 1; if (cnt[s] >= 8) return true; } }
    return false;
  }
  function spin(rng, mode, forceScat) {
    var g, c, r, tries;
    var want = rng() < CHAIN_Q[0];
    for (tries = 0; tries < 40; tries++) {
      g = []; for (c = 0; c < COLS; c++) { g.push([]); for (r = 0; r < ROWS; r++) g[c].push(cell(rng, mode)); }
      if (hasWin(g) === want) break;
    }
    if (forceScat) {
      var n0 = 0; for (c = 0; c < COLS; c++) for (r = 0; r < ROWS; r++) if (g[c][r].s === 'S') n0++;
      for (var t = 0; n0 < forceScat && t < 200; t++) {
        c = Math.floor(rng() * COLS); r = Math.floor(rng() * ROWS);
        if (g[c][r].s !== 'S') { g[c][r] = { s: 'S' }; n0++; }
      }
    }
    var steps = [], pay100 = 0, nWin = 0;
    for (var guard = 0; guard < 60; guard++) {
      var cnt = {}, wins = [];
      for (c = 0; c < COLS; c++) for (r = 0; r < ROWS; r++) { var s = g[c][r].s; if (typeof s === 'number') cnt[s] = (cnt[s] || 0) + 1; }
      var hitAny = false; for (var k0 in cnt) if (cnt[k0] >= 8) hitAny = true;
      if (hitAny) nWin++;
      var cx = CHAIN_X(nWin);
      for (var k in cnt) if (cnt[k] >= 8) { var sy = SYMS[k], n = cnt[k], p = n >= 12 ? sy.pay[2] : n >= 10 ? sy.pay[1] : sy.pay[0]; p = Math.round(p * K.ps * cx * 100) / 100; wins.push({ sym: +k, n: n, pay100: p }); pay100 += p; }
      steps.push({ grid: cloneGrid(g), wins: wins, chain: hitAny ? nWin : 0, cx: hitAny ? cx : 1 });
      if (!wins.length) break;
      var hit = {}; wins.forEach(function (w) { hit[w.sym] = 1; });
      var keeps = [];
      for (c = 0; c < COLS; c++) keeps.push(g[c].filter(function (x) { return !(typeof x.s === 'number' && hit[x.s]); }));
      var again = nWin < CHAIN_Q.length && rng() < CHAIN_Q[nWin], ng;
      for (tries = 0; tries < 40; tries++) {
        ng = [];
        for (c = 0; c < COLS; c++) { var add = []; while (add.length + keeps[c].length < ROWS) add.push(cell(rng, mode)); ng.push(add.concat(keeps[c])); }
        if (hasWin(ng) === again) break;
      }
      g = ng;
    }
    var last = steps[steps.length - 1].grid, mults = [], scat = 0;
    for (c = 0; c < COLS; c++) for (r = 0; r < ROWS; r++) { if (last[c][r].s === 'M') mults.push(last[c][r].v); if (last[c][r].s === 'S') scat++; }
    return { steps: steps, pay100: pay100, mults: mults, scat: scat, nWin: nWin };
  }
  function sum(a) { var s = 0; for (var i = 0; i < a.length; i++) s += a[i]; return s; }
  
  
  function play(rng, opt) {
    opt = opt || {};
    var buy = !!opt.buy, ante = !buy && !!opt.ante, CAP = CAP_X * 100;
    var b = spin(rng, ante ? 'a' : 'b', buy ? 4 : 0), ms = sum(b.mults);
    var basePay = b.pay100 * (b.pay100 > 0 && ms > 0 ? ms : 1);
    var sc = b.scat >= 4 ? SCAT_PAY[Math.min(6, b.scat)] : 0;
    var res = { base: b, baseWin: basePay, scatWin: sc, fs: null, gift: null, total: basePay + sc, capped: false, buy: buy, ante: ante, cost: buy ? BUY_X : ante ? ANTE : 1 };
    
    var owe = GIFT(b.nWin), gl = [];
    while (owe > 0 && gl.length < GIFT_CAP && res.total < CAP) {
      owe--;
      var gs = spin(rng, ante ? 'a' : 'b', 0), gm = sum(gs.mults), gp = gs.pay100 * (gs.pay100 > 0 && gm > 0 ? gm : 1);
      owe += GIFT(gs.nWin);
      gl.push({ spin: gs, pay: gp, more: GIFT(gs.nWin) }); res.total += gp;
    }
    if (gl.length) res.gift = gl;
    if (b.scat >= 4 && res.total < CAP) {
      var left = FS_N, tm = 0, fs = [], fsPay = 0;
      while (left > 0 && res.total + fsPay < CAP) {
        left--;
        var f = spin(rng, 'f', 0), m2 = sum(f.mults);
        if (f.pay100 > 0) tm += m2;
        var pay = f.pay100 * (f.pay100 > 0 && tm > 0 ? tm : 1);
        var add = f.scat >= 3 ? FS_ADD : 0; left += add;
        fs.push({ spin: f, totMult: tm, pay: pay, add: add, left: left });
        fsPay += pay;
      }
      res.fs = fs; res.total += fsPay;
    }
    if (res.total >= CAP) { res.total = CAP; res.capped = true; }
    return res;
  }
  function lastGrid(res) { var s = res.fs && res.fs.length ? res.fs[res.fs.length - 1].spin : res.gift && res.gift.length ? res.gift[res.gift.length - 1].spin : res.base; return s.steps[s.steps.length - 1].grid; }
  return {
    NAME: NAME, COLS: COLS, ROWS: ROWS, CAP_X: CAP_X, BUY_X: BUY_X, ANTE: ANTE, FS_N: FS_N, FS_ADD: FS_ADD, SYMS: SYMS, MV: MV, SCAT_PAY: SCAT_PAY, K: K,
    tables: tables, orbTier: orbTier, cell: cell, spin: spin, play: play, lastGrid: lastGrid
  };
});

}catch(e){try{console.error("[pack] afk-slot-sg.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'gamehall', name: '\u904a\u6232\u5ef3\uff08\u767e\u5bb6\u6a02\u3001\u6c99\u6d77\u6cd5\u8001\u7684\u5bf6\u5eab\uff09', group: '\u904a\u6232\u5167\u5bb9', def: true, seal: true,
    desc: '\u8a2d\u5b9a\u5206\u9801\u300c\ud83d\udd0c \u5916\u639b\u300d\u5217\u7684\u300c\ud83c\udfb0 \u904a\u6232\u5ef3\u300d\uff1a\u5fb7\u5dde\u64b2\u514b\u3001\u767e\u5bb6\u6a02\u3001\u6c99\u6d77\u6cd5\u8001\u7684\u5bf6\u5eab\uff08\u57c3\u53ca\u62c9\u9738\uff09\u3001\u8cfd\u72d7\u5834\u96c6\u4e2d\u5728\u4e00\u8d77\uff1b\u7528\u91d1\u5e63\u3001\u9f8d\u4e4b\u947d\u77f3\u6216\u8840\u9f8d\u947d\u4e0b\u6ce8' });
  var on = function () { return !T || T.enabled('gamehall'); };
  if (typeof DB === 'undefined' || !DB.items) return;

  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var el = function (id) { return document.getElementById(id); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = function (n) { return Number(n || 0).toLocaleString(); };
  var fmtS = function (n) {
    n = Number(n || 0);
    if (n >= 1e8) return (Math.floor(n / 1e7) / 10) + '\u5104';
    if (n >= 1e4) return (Math.floor(n / 1e3) / 10) + '\u842c';
    return n.toLocaleString();
  };
  var LS = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };

  
  var BLOOD = 'afk_blood_dia';
  var CURS = { gold: '\u91d1\u5e63', dia: '\u9f8d\u4e4b\u947d\u77f3', blood: '\u8840\u9f8d\u947d' };
  var CUR_ICON = { gold: '\ud83d\udcb0', dia: '\ud83d\udc8e', blood: '\ud83e\ude78' };
  var LIM = {
    bac: { gold: [50000, 100000000], dia: [10, 5000], blood: [1, 1000] },
    duel: { gold: [50000, 10000000], dia: [10, 1000], blood: [1, 100] },
    slot: { gold: [50000, 5000000], dia: [10, 500], blood: [1, 50] },
    mary: { gold: [50000, 5000000], dia: [1, 500], blood: [1, 50] },
    sg: { dia: [100, 10000], blood: [10, 1000] }   
  };
  var CHIPS = { gold: [50000, 100000, 500000, 1000000, 5000000, 10000000], dia: [10, 50, 100, 500, 1000], blood: [1, 5, 10, 50, 100] };
  var SG_STEPS = { dia: [100, 200, 500, 1000, 2000, 5000, 10000], blood: [10, 20, 50, 100, 200, 500, 1000] };
  var STEPS = { gold: [50000, 100000, 200000, 500000, 1000000, 2000000, 5000000], dia: [10, 20, 50, 100, 200, 500], blood: [1, 2, 5, 10, 20, 50] };
  function diaReady() { return typeof W.pandoraGetSharedDiamonds === 'function' && typeof W.pandoraAdjustSharedDiamonds === 'function'; }
  function bloodHave() { var p = P(); return p ? (p.inv || []).filter(function (x) { return x && x.id === BLOOD && !x.lock; }).reduce(function (n, x) { return n + (Number(x.cnt) || 1); }, 0) : 0; }
  function curReady(cur) { return cur === 'gold' || (cur === 'dia' && diaReady()) || (cur === 'blood' && !!DB.items[BLOOD] && typeof W.gainItem === 'function'); }
  function balance(cur) {
    var p = P(); if (!p) return 0;
    if (cur === 'gold') return Math.max(0, Math.floor(Number(p.gold) || 0));
    if (cur === 'dia') { if (!diaReady()) return 0; try { return Math.max(0, Math.floor(Number(W.pandoraGetSharedDiamonds()) || 0)); } catch (e) { return 0; } }
    if (cur === 'blood') return bloodHave();
    return 0;
  }
  
  function casinoDo(fn) { W.__afkCasinoDepth = (W.__afkCasinoDepth || 0) + 1; try { return fn(); } finally { W.__afkCasinoDepth = Math.max(0, (W.__afkCasinoDepth || 1) - 1); } }
  function diaAdjust(n) { return casinoDo(function () { var r = null; try { r = W.pandoraAdjustSharedDiamonds(n) || {}; } catch (e) { r = {}; } return !!r.ok; }); }
  function debit(cur, n) {
    var p = P(); if (!p || !(n > 0) || balance(cur) < n) return false;
    if (cur === 'gold') { p.gold = Math.floor(Number(p.gold) || 0) - n; return true; }
    if (cur === 'dia') { var okD = diaAdjust(-n); if (okD) try { if (W.__afkGam) W.__afkGam.move(cur, -n, p); } catch (e) {} return okD; }
    if (cur === 'blood') {
      try { if (W.__afkGam) W.__afkGam.move(cur, -n, p); } catch (e) {}   
      for (var j = p.inv.length - 1; j >= 0 && n > 0; j--) { var it = p.inv[j]; if (!it || it.id !== BLOOD || it.lock) continue; var q = Math.min(n, Number(it.cnt) || 1); it.cnt = (Number(it.cnt) || 1) - q; n -= q; if (it.cnt <= 0) p.inv.splice(j, 1); }
      return true;
    }
    return false;
  }
  function credit(cur, n) { return casinoDo(function () { return credit0(cur, n); }); }
  function credit0(cur, n) {
    var p = P(); if (!(n > 0)) return true; if (!p) return false;
    if (cur === 'gold') { p.gold = Math.floor(Number(p.gold) || 0) + n; return true; }
    if (cur === 'dia') { var okC = diaAdjust(n); if (okC) try { if (W.__afkGam) W.__afkGam.move(cur, n, p); } catch (e) {} return okC; }
    if (cur === 'blood') { if (!DB.items[BLOOD]) return false; W.gainItem(BLOOD, n, true, true); try { if (W.__afkGam) W.__afkGam.move(cur, n, p); } catch (e) {} return true; }
    return false;
  }
  function amtTxt(cur, n) { return CURS[cur] + ' ' + fmt(n) + (cur === 'gold' ? '' : ' \u9846'); }
  function safeSave() { try { if (typeof saveGame === 'function') saveGame(); } catch (e) { console.warn('[AFK-gamehall] saveGame', e); } }
  function hallData() {
    var p = P(); if (!p) return null;
    var d = p.afkHall; if (!d || typeof d !== 'object') d = p.afkHall = {};
    if (!d.frac) d.frac = { gold: 0, dia: 0, blood: 0 };
    if (!d.st) d.st = {};
    return d;
  }
  function today() { var t = new Date(Date.now() + 8 * 3600000); return t.toISOString().slice(0, 10); }   
  
  function settle(game, cur, bet, ret100, multX, opt) {   
    var d = hallData(); if (!d) return 0;
    var whole = Math.floor(ret100 / 100), rem = ret100 - whole * 100;
    d.frac[cur] = (Number(d.frac[cur]) || 0) + rem;
    if (d.frac[cur] >= 100) { var extra = Math.floor(d.frac[cur] / 100); whole += extra; d.frac[cur] -= extra * 100; }
    if (whole > 0 && !credit(cur, whole)) { console.warn('[AFK-gamehall] \u5165\u5e33\u5931\u6557', cur, whole); }
    statAdd(game, cur, bet, whole, multX, !(opt && opt.noRound));
    try { if (cur === 'dia' && whole - bet > 10000000 && typeof W.__afkPet3DreamWin === 'function') W.__afkPet3DreamWin(game, whole - bet); } catch (e) {}    
    if (!(opt && opt.noSave)) safeSave();
    return whole;
  }
  function statAdd(game, cur, bet, won, multX, round) {
    var d = hallData(); if (!d) return;
    var key = game + ':' + cur, s = d.st[key] || (d.st[key] = { n: 0, bet: 0, won: 0, best: 0, day: '', tBet: 0, tWon: 0 });
    var td = today(); if (s.day !== td) { s.day = td; s.tBet = 0; s.tWon = 0; }
    if (round) s.n++;
    s.bet += bet; s.won += won; s.tBet += bet; s.tWon += won;
    if (multX && multX > (s.best || 0)) s.best = multX;
  }

  
  var SUIT = ['\u2660\ufe0e', '\u2665\ufe0e', '\u2666\ufe0e', '\u2663\ufe0e'], RTXT = { 1: 'A', 11: 'J', 12: 'Q', 13: 'K' };
  var cR = function (c) { return (c >> 2) + 1; }, cS = function (c) { return c & 3; };
  var cV = function (c) { var r = cR(c); return r >= 10 ? 0 : r; };
  var DECKS = 8, CUT = 16;
  var SPOTS = [
    { id: 'P', n: '\u9592', pay: '1 \u8ce0 1' }, { id: 'T', n: '\u548c', pay: '1 \u8ce0 8' }, { id: 'B', n: '\u838a', pay: '1 \u8ce0 1\uff08\u62bd 5%\uff09' },
    { id: 'PP', n: '\u9592\u5c0d', pay: '1 \u8ce0 11' }, { id: 'BP', n: '\u838a\u5c0d', pay: '1 \u8ce0 11' }
  ];
  function newShoe(rng) {
    var s = [], i, j, t;
    for (i = 0; i < DECKS; i++) for (j = 0; j < 52; j++) s.push(j);
    for (i = s.length - 1; i > 0; i--) { j = Math.floor(rng() * (i + 1)); t = s[i]; s[i] = s[j]; s[j] = t; }
    return { cards: s, pos: 0, road: [] };
  }
  
  function bacDeal(shoe) {
    var d = function () { return shoe.cards[shoe.pos++]; };
    var p = [d()], b = [d()]; p.push(d()); b.push(d());
    var sum = function (h) { return h.reduce(function (s, c) { return s + cV(c); }, 0) % 10; };
    var pv = sum(p), bv = sum(b), p3 = null;
    if (pv < 8 && bv < 8) {
      if (pv <= 5) { p3 = d(); p.push(p3); }
      var bd;
      if (p3 == null) bd = bv <= 5;
      else {
        var x = cV(p3);
        bd = bv <= 2 || (bv === 3 && x !== 8) || (bv === 4 && x >= 2 && x <= 7) || (bv === 5 && x >= 4 && x <= 7) || (bv === 6 && (x === 6 || x === 7));
      }
      if (bd) b.push(d());
      pv = sum(p); bv = sum(b);
    }
    return { p: p, b: b, pv: pv, bv: bv, win: pv > bv ? 'P' : bv > pv ? 'B' : 'T', pp: cR(p[0]) === cR(p[1]), bp: cR(b[0]) === cR(b[1]) };
  }
  
  function bacReturn(bets, r) {
    var ret = 0;
    if (bets.P) ret += r.win === 'P' ? bets.P * 200 : r.win === 'T' ? bets.P * 100 : 0;
    if (bets.B) ret += r.win === 'B' ? bets.B * 195 : r.win === 'T' ? bets.B * 100 : 0;
    if (bets.T) ret += r.win === 'T' ? bets.T * 900 : 0;
    if (bets.PP) ret += r.pp ? bets.PP * 1200 : 0;
    if (bets.BP) ret += r.bp ? bets.BP * 1200 : 0;
    return ret;
  }
  function betTotal(bets) { return SPOTS.reduce(function (s, x) { return s + (bets[x.id] || 0); }, 0); }
  
  function bigRoad(road) {
    var cells = {}, last = null, col = -1, row = 0, startCol = -1, maxC = 0, pendingTies = 0;
    road.forEach(function (w) {
      if (w === 'T') { if (last) cells[last].t++; else pendingTies++; return; }
      var prev = last ? cells[last].w : null;
      if (prev === w) {
        if (row + 1 < 6 && !cells[col + ',' + (row + 1)]) row++;
        else col++;
      } else { startCol++; col = startCol; row = 0; while (cells[col + ',' + row]) { startCol++; col = startCol; } }
      last = col + ',' + row; cells[last] = { w: w, t: pendingTies }; pendingTies = 0;
      if (col > maxC) maxC = col;
    });
    return { cells: cells, cols: maxC + 1 };
  }

  
  var COLS = 6, ROWS = 5, SLOT_CAP = 5000;
  var SLOT_NAME = '\u6c99\u6d77\u6cd5\u8001\u7684\u5bf6\u5eab';
  var SG = W.__afkSlotSG || null;   
  
  var SYMS = [
    { k: 'pharaoh', n: '\u6cd5\u8001\u9762\u5177', pay: [1000, 2500, 5000] },
    { k: 'eye', n: '\u8377\u9b6f\u65af\u4e4b\u773c', pay: [250, 1000, 2500] },
    { k: 'ankh', n: '\u5b89\u5361', pay: [200, 500, 1500] },
    { k: 'scarab', n: '\u8056\u7532\u87f2', pay: [150, 200, 1200] },
    { k: 'jar', n: '\u8056\u6cb9\u58fa', pay: [100, 150, 1000] },
    { k: 'gy', n: '\u9ec3\u5bf6\u77f3', pay: [80, 120, 800] },
    { k: 'gb', n: '\u85cd\u5bf6\u77f3', pay: [50, 100, 500] },
    { k: 'gg', n: '\u7da0\u5bf6\u77f3', pay: [40, 90, 400] },
    { k: 'gr', n: '\u7d05\u5bf6\u77f3', pay: [25, 75, 200] }
  ];
  
  var SW_OFF = 2.044;
  SYMS.forEach(function (s, i) { s.w = SW_OFF + i * 0.5; });
  var SC_W = 0.75, MU_W = 0.45, MU_WF = 0.7;
  var MV = [[2, 300], [3, 250], [4, 200], [5, 180], [6, 150], [8, 120], [10, 100], [12, 60], [15, 50], [20, 40], [25, 25], [50, 12], [100, 5], [250, 1.5], [500, 0.5]];
  var MV_TOT = MV.reduce(function (s, x) { return s + x[1]; }, 0);
  var SYM_TOT = SYMS.reduce(function (s, x) { return s + x.w; }, 0);
  var SCAT_PAY = { 4: 300, 5: 500, 6: 10000 };
  function pickMv(rng) { var r = rng() * MV_TOT; for (var i = 0; i < MV.length; i++) { r -= MV[i][1]; if (r < 0) return MV[i][0]; } return 2; }
  function cell(rng, free) {
    var tot = SYM_TOT + SC_W + (free ? MU_WF : MU_W), r = rng() * tot;
    for (var i = 0; i < SYMS.length; i++) { r -= SYMS[i].w; if (r < 0) return { s: i }; }
    r -= SC_W; if (r < 0) return { s: 'S' };
    return { s: 'M', v: pickMv(rng) };
  }
  function cloneGrid(g) { return g.map(function (col) { return col.map(function (x) { return x.s === 'M' ? { s: 'M', v: x.v } : { s: x.s }; }); }); }
  function slotSpin(rng, free) {
    var g = [], c, r;
    for (c = 0; c < COLS; c++) { g.push([]); for (r = 0; r < ROWS; r++) g[c].push(cell(rng, free)); }
    var steps = [], pay100 = 0;
    for (var guard = 0; guard < 60; guard++) {
      var cnt = {}, wins = [];
      for (c = 0; c < COLS; c++) for (r = 0; r < ROWS; r++) { var s = g[c][r].s; if (typeof s === 'number') cnt[s] = (cnt[s] || 0) + 1; }
      for (var k in cnt) if (cnt[k] >= 8) { var sy = SYMS[k], n = cnt[k], p = n >= 12 ? sy.pay[2] : n >= 10 ? sy.pay[1] : sy.pay[0]; wins.push({ sym: +k, n: n, pay100: p }); pay100 += p; }
      steps.push({ grid: cloneGrid(g), wins: wins });
      if (!wins.length) break;
      var hit = {}; wins.forEach(function (w) { hit[w.sym] = 1; });
      for (c = 0; c < COLS; c++) {
        var keep = g[c].filter(function (x) { return !(typeof x.s === 'number' && hit[x.s]); });
        var add = []; while (add.length + keep.length < ROWS) add.push(cell(rng, free));
        g[c] = add.concat(keep);
      }
    }
    var last = steps[steps.length - 1].grid, mults = [], scat = 0;
    for (c = 0; c < COLS; c++) for (r = 0; r < ROWS; r++) { if (last[c][r].s === 'M') mults.push(last[c][r].v); if (last[c][r].s === 'S') scat++; }
    return { steps: steps, pay100: pay100, mults: mults, scat: scat };
  }
  
  function slotPlay(rng) {
    var CAP = SLOT_CAP * 100;
    var b = slotSpin(rng, false), ms = b.mults.reduce(function (s, x) { return s + x; }, 0);
    var basePay = b.pay100 * (b.pay100 > 0 && ms > 0 ? ms : 1);
    var sc = b.scat >= 4 ? SCAT_PAY[Math.min(6, b.scat)] : 0;
    var res = { base: b, baseWin: basePay, scatWin: sc, fs: null, total: basePay + sc, capped: false };
    if (b.scat >= 4 && res.total < CAP) {
      var left = 15, tm = 0, fs = [], fsPay = 0;
      while (left > 0 && res.total + fsPay < CAP) {
        left--;
        var f = slotSpin(rng, true), m2 = f.mults.reduce(function (s, x) { return s + x; }, 0);
        if (f.pay100 > 0) tm += m2;
        var pay = f.pay100 * (f.pay100 > 0 && tm > 0 ? tm : 1);
        var add = f.scat >= 3 ? 5 : 0; left += add;
        fs.push({ spin: f, totMult: tm, pay: pay, add: add, left: left });
        fsPay += pay;
      }
      res.fs = fs; res.total += fsPay;
    }
    if (res.total >= CAP) { res.total = CAP; res.capped = true; }
    return res;
  }
  
  var MARY_NAME = '\u4e9e\u4e01\u5c0f\u746a\u8389';
  
  var MF = [
    { k: 'f_bar', n: 'BAR', odds: 50 }, { k: 'f_77', n: '77', odds: 40 }, { k: 'f_star', n: '\u661f\u661f', odds: 30 }, { k: 'f_melon', n: '\u897f\u74dc', odds: 20 },
    { k: 'f_bell', n: '\u9234\u943a', odds: 20 }, { k: 'f_lemon', n: '\u6ab8\u6aac', odds: 15 }, { k: 'f_orange', n: '\u67f3\u4e01', odds: 10 }, { k: 'f_apple', n: '\u860b\u679c', odds: 5 }, { k: 'f_cherry', n: '\u6afb\u6843', odds: 2 }
  ];
  
  var RING = [[6, 0], [4, 0], [0, 0], [0, 1], [7, 0], [3, 1], [3, 0], 'O', [7, 0], [5, 1], [5, 0], [2, 1], [2, 0], [7, 0], [8, 0], [1, 1], [1, 0], [4, 0], [6, 0], 'O', [7, 0], [4, 1], [5, 0], [8, 0]];
  
  var RING_P = [0.038497,0.016441,0.015207,0.010138,0.037692,0.019581,0.036365,0.052278,0.037692,0.020608,0.019136,0.014071,0.021107,0.037692,0.206217,0.011725,0.017588,0.016441,0.038497,0.052278,0.037692,0.017705,0.019136,0.206217];
  var JP_CELL = 2, MARY_UNIT = { gold: 50000, dia: 1, blood: 1 }, MARY_MAXPT = 99, JP_RATE = 150  , JP_SEED = { gold: 1000000, dia: 100, blood: 10 };
  var MEV = [['none', 30, '\u69d3\u9f9c'], ['re1', 35, '\u518d\u9001\u4e00\u71c8'], ['reN', 18, '\u9001\u71c8'], ['train', 9, '\u958b\u706b\u8eca'], ['san', 4, '\u5c0f\u4e09\u5143'], ['da', 2.5, '\u5927\u4e09\u5143'], ['si', 1.5, '\u5927\u56db\u559c']];
  var MEV_CELLS = { san: [0, 10, 1], da: [6, 12, 16], si: [4, 8, 13, 20] };
  var DBL_MAX = 5, JP_WIN = 777;
  function cellPay(i, bets) { var c = RING[i]; if (c === 'O') return 0; return (bets[c[0]] || 0) * (c[1] ? 3 : MF[c[0]].odds); }
  function pickCell(rng, noOnce) {
    var tot = 0, i; for (i = 0; i < 24; i++) if (!(noOnce && RING[i] === 'O')) tot += RING_P[i];
    var r = rng() * tot;
    for (i = 0; i < 24; i++) { if (noOnce && RING[i] === 'O') continue; r -= RING_P[i]; if (r < 0) return i; }
    return 23;
  }
  
  function maryPlay(rng, bets) {
    var main = pickCell(rng, false), res = { main: main, ev: null, extra: [], pts: 0, jp: false };
    if (RING[main] === 'O') {
      var tot = MEV.reduce(function (a, x) { return a + x[1]; }, 0), r = rng() * tot, ev = MEV[0];
      for (var k = 0; k < MEV.length; k++) { r -= MEV[k][1]; if (r < 0) { ev = MEV[k]; break; } }
      res.ev = ev[0];
      if (ev[0] === 're1') res.extra = [pickCell(rng, true)];
      else if (ev[0] === 'reN') { var n = 2 + Math.floor(rng() * 3); for (var j = 0; j < n; j++) res.extra.push(pickCell(rng, true)); }
      else if (ev[0] === 'train') { var L = 3 + Math.floor(rng() * 5); for (var t = 1; t <= L; t++) res.extra.push((main + t) % 24); }
      else if (MEV_CELLS[ev[0]]) res.extra = MEV_CELLS[ev[0]].slice();
    }
    var lit = [main].concat(res.extra);
    lit.forEach(function (i) { res.pts += cellPay(i, bets); });
    var all = MF.every(function (f, i) { return (bets[i] || 0) > 0; });
    
    res.jpNum = null; res.jp = false;
    if (all && lit.indexOf(JP_CELL) >= 0) { res.jpNum = Math.floor(rng() * 1000); res.jp = res.jpNum === JP_WIN; }
    res.lit = lit;
    return res;
  }
  var rng = function () {
    try { var a = new Uint32Array(1); W.crypto.getRandomValues(a); return a[0] / 4294967296; } catch (e) { return Math.random(); }
  };

  
  var PAL = { k: '#1a1008', y: '#f5c542', Y: '#a8741a', b: '#2f5fd0', B: '#18306e', w: '#fff6d8', s: '#c98a5a', r: '#d23a2a', R: '#7a1712',
    g: '#38b24a', G: '#16602a', o: '#ff9a2a', O: '#b4530f' };
  var GEM = { gy: ['#ffd84a', '#b8860b'], gb: ['#3d8bff', '#16408f'], gg: ['#2fd46a', '#0f6b33'], gr: ['#ff4a5a', '#8f1020'],
    sg_gem_p: ['#b46bff', '#5b2196'], sg_gem_g: ['#2fd46a', '#0f6b33'], sg_gem_y: ['#ffd84a', '#b8860b'], sg_gem_o: ['#ff9a2a', '#a4500c'], sg_gem_r: ['#ff4a5a', '#8f1020'] };
  var ART = {
    pharaoh: ['...kkkkkk...', '..kyYyyYyk..', '.kybyyyybyk.', '.kyyssssyyk.', 'kbyskssksybk', 'kyyssssssyyk', 'kbyssrrssybk', 'kyyksssskyyk', 'kbyykssyyybk', 'kyyyyssyyyyk', '.kbyykkyybk.', '..kkk..kkk..'],
    eye: ['............', '..BBBBBBB...', '.kkkkkkkkkk.', 'kwwwkkkkwwwk', 'kwwkkbbkkwwk', 'kwwkbwbbkwwk', '.kwwkkkkwwk.', '..kkkkkkkk..', '....kb..kk..', '....kb..kbk.', '...kbk..kbk.', '...kk....k..'],
    ankh: ['....kkkk....', '...kyyyyk...', '..kyk..kyk..', '..kyk..kyk..', '...kyyyyk...', 'kkkkkyykkkkk', 'kyyyyyyyyyyk', 'kkkkkyykkkkk', '....kyyk....', '....kyyk....', '....kYYk....', '....kkkk....'],
    scarab: ['...k....k...', '....kkkk....', '...kGGGGk...', '..kgggggGk..', 'kkgwggggggkk', '..kggkkggk..', 'kkgggkkgggkk', '..kggkkggk..', 'kkkggkkggkkk', '..kGGkkGGk..', '...kkkkkk...', '............'],
    jar: ['....kkkk....', '...kssssk...', '...kskksk...', '....kssk....', '..kkkkkkkk..', '.kooooooook.', 'kowooooooook', 'kowoRRRRoook', 'koooRooRoook', '.koooooooRk.', '..kRRRRRRk..', '...kkkkkk...'],
    gy: ['............', '...kkkkkk...', '..kwxxxxxk..', '.kwxxxxxxxk.', 'kkkkkkkkkkkk', '.kxxXxxXxxk.', '..kxXxxXxk..', '...kxxxxk...', '....kXXk....', '.....kk.....', '............', '............'],
    gb: ['............', '...kkkkkk...', '..kwwxxxxk..', '.kwxxxxxxXk.', '.kwxxxxxxXk.', '.kxxxxxxxXk.', '.kxxxxxxxXk.', '.kxxxxxxXXk.', '..kxXXXXXk..', '...kkkkkk...', '............', '............'],
    gg: ['....kkkk....', '...kwxxxk...', '..kwxxxxxk..', '.kwxxxxxxxk.', '.kxxxxxxxxk.', '.kxxxxxxxXk.', '.kxxxxxxxXk.', '.kxxxxxxXXk.', '..kxxxxXXk..', '...kxXXXk...', '....kkkk....', '............'],
    gr: ['............', '..kkk..kkk..', '.kwxxkkxxxk.', 'kwxxxxxxxxXk', 'kxxxxxxxxxXk', 'kxxxxxxxxxXk', '.kxxxxxxxXk.', '..kxxxxxXk..', '...kxxxXk...', '....kxXk....', '.....kk.....', '............'],
    f_bar: ['............', '.kkkkkkkkkk.', '.kwwwwwwwwk.', '.kkkkkkkkkk.', '............', '.kkkkkkkkkk.', '.kwwwwwwwwk.', '.kkkkkkkkkk.', '............', '.kkkkkkkkkk.', '.kwwwwwwwwk.', '.kkkkkkkkkk.'],
    f_77: ['............', 'kkkkkk.kkkkk', 'krrrrrkkrrrk', 'kkkkrrkkkrrk', '...krrk.krrk', '...krk..krk.', '..krrk.krrk.', '..krk..krk..', '.krrk.krrk..', '.krk..krk...', '.kkk..kkk...', '............'],
    f_star: ['.....kk.....', '.....kyk....', '....kyyk....', 'kkkkkywykkkk', 'kyyyyyyyyyyk', '.kyyyyyyyyk.', '..kyyyyyyk..', '..kyyYYyyk..', '.kyyYkkYyyk.', '.kyYk..kYyk.', '.kYk....kYk.', '.kk......kk.'],
    f_melon: ['............', '............', 'kkkkkkkkkkkk', 'krrwrrrrrrrk', '.krkrrrkrrk.', '.krrrrrrrrk.', '..krrkrrrk..', '...krrrrk...', '...kwwwwk...', '....kggk....', '.....kk.....', '............'],
    f_bell: ['.....kk.....', '....kyyk....', '...kywyyk...', '..kywyyyyk..', '..kywyyyyk..', '..kyyyyyyk..', '.kyyyyyyyyk.', '.kyyyyyyyYk.', 'kyyyyyyyyYYk', 'kkkkkkkkkkkk', '.....kYk....', '......k.....'],
    f_lemon: ['............', '.......kk...', '.....kkGGk..', '...kkyyykk..', '..kywyyyyyk.', '.kywyyyyyyk.', '.kyyyyyyyyk.', '.kyyyyyyyYk.', '..kyyyyyYk..', '...kkyyYk...', '.....kkk....', '............'],
    f_orange: ['......kk....', '.....kGGk...', '...kkkGkkk..', '..kowooooOk.', '.kowoooooOk.', '.kooooooooOk', '.koooooooOOk', '.kooooooOOk.', '..koooooOOk.', '..kkOOOOkk..', '....kkkk....', '............'],
    f_apple: ['.....kk.....', '......kGk...', '..kkkkGkkk..', '.krrwrrrrrk.', 'krrwrrrrrrRk', 'krwrrrrrrrRk', 'krrrrrrrrrRk', 'krrrrrrrrRRk', '.krrrrrrRRk.', '..krRRrRRk..', '...kk..kk...', '............'],
    f_cherry: ['.......kk...', '......kGk...', '.....kGk....', '....kG.kk...', '...kG...kG..', '..kkk...kGk.', '.krwrk.kkkk.', '.krrrkkrwrrk', '.krrRkkrrrrk', '..kkk.krrRk.', '.......kkk..', '............'],
    S: ['.....kk.....', '....kwYk....', '....kyYk....', '...kwyYYk...', '...kyyYYk...', '..kwyyYYYk..', '..kyyyYYYk..', '.kwyyyYYYYk.', '.kyyyyYYYYk.', 'kwyyyyYYYYYk', 'kkkkkkkkkkkk', '............'],
    M: ['....kkkk....', '..kkoyyokk..', '.koyyyyyyok.', '.kyywyyyyyk.', 'kywwyyyyyyok', 'kyyyyyyyyyok', 'kyyyyyyyyyok', 'koyyyyyyyook', '.koyyyyyook.', '.kooyyyoook.', '..kkooookk..', '....kkkk....']
  };
  
  (function () {
    var al = { sg_mask: 'pharaoh', sg_scepter: 'ankh', sg_scarab: 'scarab', sg_hourglass: 'jar', sg_gem_p: 'gb', sg_gem_g: 'gg', sg_gem_y: 'gy', sg_gem_o: 'gg', sg_gem_r: 'gr', sg_S: 'S', sg_M: 'M' };
    Object.keys(al).forEach(function (k) { if (ART[al[k]]) ART[k] = ART[al[k]]; });
  })();
  var IMG = null;
  function art() {
    if (IMG) return IMG;
    IMG = {};
    Object.keys(ART).forEach(function (k) {
      var rows = ART[k], cv = document.createElement('canvas'), Z = 4; cv.width = 12 * Z; cv.height = 12 * Z;
      var x = cv.getContext('2d'), gem = GEM[k];
      for (var r = 0; r < 12; r++) for (var c = 0; c < 12; c++) {
        var ch = (rows[r] || '')[c] || '.'; if (ch === '.') continue;
        var col = ch === 'x' && gem ? gem[0] : ch === 'X' && gem ? gem[1] : PAL[ch];
        if (!col) continue; x.fillStyle = col; x.fillRect(c * Z, r * Z, Z, Z);
      }
      try { IMG[k] = cv.toDataURL('image/png'); } catch (e) { IMG[k] = ''; }
    });
    return IMG;
  }
  function symKey(cellv) { return cellv.s === 'S' ? 'S' : cellv.s === 'M' ? 'M' : SYMS[cellv.s].k; }

  
  function css() {
    if (el('afk-gh-css')) return;
    var s = document.createElement('style'); s.id = 'afk-gh-css';
    s.textContent = ''
      + '.gh-win{position:fixed;z-index:75;left:50%;transform:translateX(-50%);top:calc(var(--orig-bar-h,0px) + 6px);width:min(96vw,460px);'
      + 'max-height:calc(100vh - var(--orig-bar-h,0px) - var(--m-nav-h,0px) - 12px);max-height:calc(100dvh - var(--orig-bar-h,0px) - var(--m-nav-h,0px) - 12px);'
      + 'overflow-y:auto;overscroll-behavior:contain;background:#0f172af7;border:2px solid #a16207;border-radius:12px;box-shadow:0 18px 40px #000c;'
      + 'color:#e2e8f0;font-family:Arial,"Microsoft JhengHei",sans-serif;font-size:13px;touch-action:manipulation;box-sizing:border-box}'
      + '.gh-win *{box-sizing:border-box}.gh-win.bac{background:radial-gradient(ellipse at 50% 30%,#14532d,#052e16 80%)}.gh-win.slot{background:radial-gradient(ellipse at 50% 20%,#3b2a10,#120b04 80%)}'
      + '.gh-head{display:flex;align-items:center;gap:6px;padding:6px 8px;background:#1c1206ee;border-bottom:1px solid #a16207;position:sticky;top:0;z-index:3;cursor:move;touch-action:none;user-select:none;-webkit-user-select:none}'
      + '.gh-title{flex:1;min-width:0;font-weight:800;color:#fde68a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gh-title small{color:#d6d3d1;font-weight:600;margin-left:4px}'
      + '.gh-hb{min-width:34px;height:30px;border:1px solid #d9bd70;border-radius:6px;background:#151b25;color:#fff3cf;font-size:13px;font-weight:700;padding:0 8px;cursor:pointer}'
      + '.gh-body{padding:8px}'
      + '.gh-cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
      + '.gh-card{border:1px solid #a16207;border-radius:10px;background:linear-gradient(160deg,#1e293b,#0b1220);padding:10px;cursor:pointer;text-align:left;color:#e2e8f0;min-height:92px}'
      + '.gh-card:hover{filter:brightness(1.15)}.gh-card b{display:block;font-size:16px;color:#fde68a;margin-bottom:3px}.gh-card span{font-size:12px;color:#cbd5e1;line-height:1.4}'
      + '.gh-card .ico{font-size:24px;float:right}'
      + '.gh-cur{display:flex;gap:5px;margin-bottom:7px}.gh-cur button{flex:1;min-height:34px;border:1px solid #475569;border-radius:7px;background:#141c28;color:#cbd5e1;font-size:12px;font-weight:800;cursor:pointer;padding:2px 4px;line-height:1.2}'
      + '.gh-cur button.on{border-color:#facc15;background:#3a2f0c;color:#fde68a}.gh-cur button[disabled]{opacity:.35}'
      + '.gh-msg{min-height:20px;margin:6px 0;padding:5px 8px;border-radius:6px;background:#0009;color:#fef3c7;font-size:12.5px;line-height:1.45}'
      + '.gh-btns{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.gh-btns button{flex:1 1 0;min-height:40px;border-radius:8px;border:1px solid #64748b;background:#1e293b;color:#f1f5f9;font-weight:800;font-size:13.5px;cursor:pointer;padding:0 6px}'
      + '.gh-btns button.go{background:#14532d;border-color:#22c55e;color:#dcfce7}.gh-btns button.stop{background:#450a0a;border-color:#ef4444;color:#fecaca}'
      + '.gh-btns button[disabled]{opacity:.4;cursor:not-allowed}'
      + '.gh-sm{font-size:11.5px;color:#94a3b8}'
      + '.gh-tog{display:inline-flex;align-items:center;gap:4px;font-size:12px;color:#cbd5e1;cursor:pointer}'
      
      + '.bc-table{display:grid;grid-template-columns:1fr 1fr;gap:6px}'
      + '.bc-side{border-radius:9px;padding:6px;text-align:center;background:#0b1a12d9;border:1px solid #365314;min-height:104px}'
      + '.bc-side.P{border-color:#3b82f6}.bc-side.B{border-color:#ef4444}.bc-side.win{box-shadow:0 0 0 2px #facc15,0 0 14px #facc1588}'
      + '.bc-side h4{margin:0 0 3px;font-size:14px}.bc-side.P h4{color:#93c5fd}.bc-side.B h4{color:#fca5a5}'
      + '.bc-pts{font-size:20px;font-weight:900;color:#fde68a}'
      + '.bc-hand{display:flex;justify-content:center;gap:3px;min-height:54px}'
      + '.bc-c{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:36px;height:52px;border-radius:5px;background:#f8fafc;color:#0f172a;border:1px solid #94a3b8;font-weight:800;line-height:1;box-shadow:0 1px 2px #0008}'
      + '.bc-c b{font-size:15px}.bc-c i{font-style:normal;font-size:16px}.bc-c.r{color:#dc2626}.bc-c.side{margin-left:6px;box-shadow:0 0 0 2px #facc1599}'
      + '.bc-c.in{animation:bc-in .3s ease-out}@keyframes bc-in{from{transform:translateY(-14px) scale(.8);opacity:0}to{opacity:1}}'
      + '.bc-spots{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:7px}'
      + '.bc-spot{position:relative;min-height:56px;border-radius:9px;border:1px solid #64748b;background:#0b1a12e6;color:#e2e8f0;cursor:pointer;padding:4px;text-align:center}'
      + '.bc-spot b{display:block;font-size:15px}.bc-spot small{display:block;font-size:10.5px;color:#a3a3a3}.bc-spot em{display:block;font-style:normal;font-size:12px;color:#fde68a;font-weight:800;min-height:15px}'
      + '.bc-spot.P{border-color:#3b82f6}.bc-spot.B{border-color:#ef4444}.bc-spot.T{border-color:#22c55e}.bc-spot.hit{box-shadow:0 0 0 2px #facc15}'
      + '.bc-spots .bc-spot.PP,.bc-spots .bc-spot.BP{min-height:44px}'
      + '.bc-chips{display:flex;gap:4px;flex-wrap:wrap;margin-top:7px}.bc-chips button{min-width:46px;height:32px;border-radius:16px;border:2px dashed #d9bd70;background:#3a2f0c;color:#fde68a;font-size:11.5px;font-weight:800;cursor:pointer;padding:0 6px}'
      + '.bc-chips button.on{background:#d9bd70;color:#1c1206;border-style:solid}'
      + '.bc-road{margin-top:8px;display:flex;gap:6px;align-items:flex-start;overflow-x:auto}'
      + '.bc-grid{display:grid;grid-auto-flow:column;grid-template-rows:repeat(6,15px);grid-auto-columns:15px;gap:1px;background:#ffffff14;padding:2px;border-radius:5px;background-color:#f8fafc}'
      + '.bc-grid i{display:block;width:15px;height:15px;border-radius:50%;font-style:normal;font-size:9px;font-weight:900;color:#fff;text-align:center;line-height:15px;position:relative}'
      + '.bc-grid i.P{background:#2563eb}.bc-grid i.B{background:#dc2626}.bc-grid i.T{background:#16a34a}'
      + '.bc-grid.big i{background:transparent;border:2.5px solid transparent;line-height:10px}.bc-grid.big i.P{border-color:#2563eb;background:transparent}.bc-grid.big i.B{border-color:#dc2626;background:transparent}'
      + '.bc-grid.big i u{position:absolute;left:1px;top:5px;width:9px;height:2px;background:#16a34a;transform:rotate(-45deg);text-decoration:none}'
      + '.bc-cnt{font-size:11.5px;line-height:1.6;white-space:nowrap}'
      
      + '.sl-top{display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:5px;color:#fde68a;font-weight:800;min-height:18px}'
      + '.sl-grid{position:relative;display:grid;grid-template-columns:repeat(6,1fr);gap:3px;padding:5px;border-radius:10px;background:#2a1c08;border:2px solid #d9bd70;box-shadow:inset 0 0 18px #000}'
      + '.sl-cell{position:relative;aspect-ratio:1/1;border-radius:6px;background:#0f0a04;display:flex;align-items:center;justify-content:center;overflow:hidden}'
      + '.sl-cell img{width:82%;height:82%;image-rendering:pixelated;image-rendering:crisp-edges}'
      + '.sl-cell.hit{background:#5a3d0a;box-shadow:inset 0 0 0 2px #facc15;animation:sl-hit .45s ease-in-out}'
      + '.sl-cell.drop img{animation:sl-drop .28s ease-out}'
      + '.sl-cell .mv{position:absolute;bottom:1px;left:0;right:0;text-align:center;font-size:11px;font-weight:900;color:#fff;text-shadow:0 0 3px #000,0 1px 0 #000}'
      + '@keyframes sl-hit{50%{transform:scale(1.12)}}@keyframes sl-drop{from{transform:translateY(-60%);opacity:.2}}'
      + '.sl-ov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;text-align:center;border-radius:10px}'
      + '.sl-ov b{font-size:26px;font-weight:900;color:#fde047;text-shadow:0 2px 0 #7c2d12,0 0 12px #000}.sl-ov span{font-size:16px;font-weight:800;color:#fff;text-shadow:0 1px 3px #000}'
      + '.sl-ov.big{background:#0008;animation:sl-pop .5s ease-out}@keyframes sl-pop{from{transform:scale(.6);opacity:0}}'
      + '.sl-bet{display:flex;align-items:center;gap:6px;margin-top:7px}.sl-bet button{min-width:40px;height:36px;border-radius:8px;border:1px solid #d9bd70;background:#3a2f0c;color:#fde68a;font-size:18px;font-weight:900;cursor:pointer}'
      + '.sl-bet .amt{flex:1;text-align:center;font-weight:900;color:#fde68a;font-size:15px}'
      + '.sl-pay{width:100%;border-collapse:collapse;font-size:11.5px;margin-top:6px}.sl-pay td,.sl-pay th{border:1px solid #3f3f46;padding:2px 4px;text-align:center}.sl-pay img{width:22px;height:22px;image-rendering:pixelated;vertical-align:middle}'
      
      + '.gh-win.sg{background:linear-gradient(#0b1220d0,#0b1220f2),url(assets/gamehall/sg/slot_bg.webp) center top/cover no-repeat,#0b1220;border-color:#e5c76b}'
      + '.gh-win.sg .sl-cell img{width:90%;height:90%;image-rendering:auto;object-fit:contain}.sg-pay img{image-rendering:auto!important}'
      + '.gh-win.sg .sg-lines{position:absolute;left:5px;top:5px;width:calc(100% - 10px);height:calc(100% - 10px);pointer-events:none;filter:drop-shadow(0 0 4px #000);animation:sg-line .45s ease-out}@keyframes sg-line{from{opacity:0}}'
      + '.gh-win.sg .sl-grid{background:#050a14e6}.gh-win.sg .sl-cell .mv{font-size:13px;bottom:2px}'
      + '.gh-win.sg .sl-grid{background:#0c1a2e;border-color:#e5c76b}.gh-win.sg .sl-cell{background:#08111f}'
      + '.gh-win.sg .sl-cell.orb{background:radial-gradient(circle,#0e7490,#08111f 70%)}.gh-win.sg .sl-cell.orb.t2{background:radial-gradient(circle,#15803d,#08111f 70%)}.gh-win.sg .sl-cell.orb.t3{background:radial-gradient(circle,#7e22ce,#08111f 70%)}'
      + '.gh-win.sg .sl-cell.orb.t4{background:radial-gradient(circle,#b91c1c,#08111f 70%)}.gh-win.sg .sl-cell.orb.t5{background:radial-gradient(circle,#eab308,#08111f 70%);box-shadow:0 0 10px #facc15}'
      + '.sg-god{display:flex;align-items:center;gap:8px;margin-bottom:5px;min-height:72px}.sg-god .fig{flex:0 0 72px;width:72px;height:72px;background:url(assets/gamehall/sg/god_idle.webp) 0 0/288px 144px no-repeat;animation:sg-idle 1.2s steps(1) infinite}'
      + '@keyframes sg-idle{0%{background-position:0 0}12.5%{background-position:-72px 0}25%{background-position:-144px 0}37.5%{background-position:-216px 0}50%{background-position:0 -72px}62.5%{background-position:-72px -72px}75%{background-position:-144px -72px}87.5%{background-position:-216px -72px}}'
      + '.sg-god .fig.cast{background-image:url(assets/gamehall/sg/god_cast.webp);animation:sg-idle .8s steps(1) infinite}.sg-god .fig.win{background-image:url(assets/gamehall/sg/god_win.webp);animation:sg-idle .8s steps(1) infinite}'
      + '.gh-win.sg.fs{background:linear-gradient(#0b1220c0,#0b1220ee),url(assets/gamehall/sg/slot_bg_free.webp) center top/cover no-repeat,#0b1220}'
      + '.sg-god .say{flex:1;font-size:12px;color:#bae6fd;font-weight:700}'
      + '@keyframes sg-cast{50%{transform:translateX(6px) scale(1.15);filter:drop-shadow(0 0 8px #22d3ee)}}@keyframes sg-win{50%{transform:translateY(-6px) scale(1.2);filter:drop-shadow(0 0 10px #facc15)}}'
      + '.sg-opt{display:flex;gap:6px;margin-top:6px}.sg-opt button,.sg-opt label{flex:1}.sg-opt .buy{border-radius:8px;border:1px solid #e5c76b;background:#3a2f0c;color:#fde68a;font-weight:900;padding:6px 4px;cursor:pointer}'
      + '.sg-opt .buy.ask{background:#b45309;color:#fff}.sg-opt label{display:flex;align-items:center;justify-content:center;gap:4px;border-radius:8px;border:1px solid #38bdf8;background:#0c4a6e;color:#e0f2fe;font-weight:800;font-size:12px;padding:4px;cursor:pointer}'
      
      + '.gh-win.mary{background:linear-gradient(#5b3a1e,#3b2412);border-color:#d9bd70}'
      + '.my-led{display:flex;gap:8px;justify-content:center;margin-bottom:6px}.my-led div{flex:1;text-align:center;background:#2a0a0a;border:2px solid #f97316;border-radius:8px;padding:2px 4px}'
      + '.my-led small{display:block;font-size:11px;font-weight:900;color:#fdba74;letter-spacing:2px}.my-led b{display:block;font-family:"Courier New",monospace;font-size:20px;color:#ef4444;text-shadow:0 0 6px #ef4444;letter-spacing:2px;line-height:1.1}'
      + '.my-board{display:grid;grid-template-columns:repeat(7,1fr);grid-template-rows:repeat(7,1fr);gap:2px;padding:4px;background:#f5deb3;border:3px solid #7c4a1e;border-radius:6px;aspect-ratio:1/1}'
      + '.my-cell{position:relative;background:#fff8e7;border:1px solid #c8a26a;border-radius:3px;display:flex;align-items:center;justify-content:center;overflow:hidden}'
      + '.my-cell img{width:80%;height:80%;image-rendering:pixelated}.my-cell.sm img{width:52%;height:52%}.my-cell.sm i{position:absolute;right:1px;bottom:0;font-style:normal;font-size:9px;font-weight:900;color:#b91c1c}'
      + '.my-cell.once{background:#fde68a;font-size:9px;font-weight:900;color:#b91c1c;text-align:center;line-height:1.05}'
      + '.my-cell::after{content:"";position:absolute;top:2px;left:2px;width:6px;height:6px;border-radius:50%;background:#7f1d1d}'
      + '.my-cell.on{background:#fff;box-shadow:inset 0 0 0 3px #ef4444}.my-cell.on::after{background:#ff2d2d;box-shadow:0 0 6px #ff2d2d}'
      + '.my-cell.fl{background:#ecfeff;box-shadow:inset 0 0 0 3px #22d3ee,0 0 10px #22d3ee}.my-cell.fl::after{background:#22d3ee;box-shadow:0 0 6px #22d3ee}.my-cell.lit{background:#fef08a;box-shadow:inset 0 0 0 3px #f59e0b}.my-cell.lit::after{background:#facc15;box-shadow:0 0 6px #facc15}'
      + '.my-center{grid-column:2/7;grid-row:2/7;position:relative;background:linear-gradient(#7dd3fc,#bae6fd 60%,#86efac 60%,#4ade80);border:2px solid #7c4a1e;border-radius:4px;overflow:hidden}'
      + '.my-center img{position:absolute;image-rendering:pixelated;pointer-events:none}'
      + '.my-kn{left:-26%;bottom:-8%;width:112%}.my-sl{right:2%;bottom:10%;width:40%;transform:scaleX(-1)}'
      + '.my-jp{position:absolute;left:0;right:0;top:4%;text-align:center}.my-jp b{display:inline-block;font-size:20px;font-weight:900;color:#dc2626;text-shadow:2px 2px 0 #fde047,-1px -1px 0 #7f1d1d;font-style:italic}'
      + '.my-jp span{display:block;margin:2px auto 0;width:max-content;min-width:60%;background:#2a0a0a;border:2px solid #f97316;border-radius:5px;font-family:"Courier New",monospace;font-size:14px;color:#ef4444;text-shadow:0 0 6px #ef4444;padding:0 6px}'
      + '.my-dig{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);min-width:54px;padding:0 6px;height:54px;background:#2a0a0a;border:3px solid #f97316;border-radius:8px;font-family:"Courier New",monospace;font-size:40px;font-weight:900;color:#ef4444;text-shadow:0 0 8px #ef4444;display:flex;align-items:center;justify-content:center}'
      + '.my-ev{position:absolute;left:0;right:0;top:40%;text-align:center;font-size:22px;font-weight:900;color:#fde047;text-shadow:0 2px 0 #7c2d12,0 0 10px #000;animation:sl-pop .4s ease-out}'
      + '.my-pay{display:grid;grid-template-columns:repeat(9,1fr);gap:2px;margin-top:6px}.my-pay div{text-align:center;background:#1c1917;border:1px solid #78350f;border-radius:4px;padding:1px 0}'
      + '.my-pay small{display:block;font-size:11px;font-weight:900;color:#fde68a;background:#c2410c;border-radius:3px 3px 0 0}.my-pay img{width:22px;height:22px;image-rendering:pixelated;display:block;margin:1px auto}'
      + '.my-pay b{display:block;font-family:"Courier New",monospace;font-size:14px;color:#ef4444;text-shadow:0 0 4px #ef4444}'
      + '.my-keys{display:grid;grid-template-columns:repeat(9,1fr);gap:2px;margin-top:4px}.my-keys button{height:40px;border-radius:6px;border:2px solid #a8a29e;background:linear-gradient(#fafaf9,#d6d3d1);cursor:pointer;padding:0;touch-action:manipulation}'
      + '.my-keys button img{width:24px;height:24px;image-rendering:pixelated}.my-keys button:active{transform:translateY(1px)}.my-keys button[disabled]{opacity:.5}'
      + '.my-ctl{display:grid;grid-template-columns:repeat(6,1fr);gap:3px;margin-top:6px}.my-ctl button{min-height:40px;border-radius:7px;border:2px solid #78350f;background:linear-gradient(#fde68a,#f59e0b);color:#431407;font-weight:900;font-size:12px;cursor:pointer;padding:0 2px;line-height:1.1}'
      + '.my-ctl button.go{background:linear-gradient(#bae6fd,#3b82f6);color:#0c1a3a}.my-ctl button.out{background:linear-gradient(#fecaca,#ef4444);color:#450a0a}.my-ctl button[disabled]{opacity:.4;cursor:not-allowed}'
      + '.gh-stat{width:100%;border-collapse:collapse;font-size:12px;margin-top:4px}.gh-stat td,.gh-stat th{border:1px solid #334155;padding:3px 5px;text-align:right}.gh-stat td:first-child,.gh-stat th:first-child{text-align:left}'
      + '.gh-ball{position:fixed;z-index:75;right:12px;bottom:calc(var(--m-nav-h,0px) + 200px);width:54px;height:54px;border-radius:50%;border:2px solid #d9bd70;'
      + 'background:radial-gradient(circle at 40% 35%,#7c2d12,#1c1206);color:#fde68a;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 16px #000b;user-select:none;touch-action:none}'
      + '.gh-ball b{font-size:20px;line-height:1}.gh-ball span{font-size:10px;font-weight:800;margin-top:1px}';
    document.head.appendChild(s);
  }

  
  var POS = { win: 'afk_gh_winpos', ball: 'afk_gh_ballpos' };
  function barTop() { try { var b = el('_orig_pbar'); if (b) { var h = b.getBoundingClientRect().height; if (h > 0) return Math.ceil(h) + 6; } } catch (e) {} return 0; }
  function usableBottom() { try { var n = el('m-nav'); if (n && getComputedStyle(n).display !== 'none') return n.getBoundingClientRect().top; } catch (e) {} return innerHeight; }
  function clampPos(node, x, y) { var bt = barTop(), w = node.offsetWidth || 60, h = node.offsetHeight || 40; return { x: Math.max(0, Math.min(Math.max(0, innerWidth - w), x)), y: Math.max(bt, Math.min(Math.max(bt, usableBottom() - Math.min(h, 80)), y)) }; }
  function setPos(node, x, y) { node.style.left = x + 'px'; node.style.top = y + 'px'; node.style.right = 'auto'; node.style.bottom = 'auto'; node.style.transform = 'none'; }
  function restorePos(node, key) { var p = null; try { p = JSON.parse(LS(key) || 'null'); } catch (e) {} if (!p || typeof p.left !== 'number') return; var c = clampPos(node, p.left, p.top); setPos(node, c.x, c.y); }
  function makeDraggable(node, sel, key) {
    var drag = null;
    node.addEventListener('pointerdown', function (e) {
      if (e.button != null && e.button !== 0) return;
      if (sel && !(e.target.closest && e.target.closest(sel))) return;
      if (e.target.closest && e.target.closest('button,input,select,a,label')) return;
      var r = node.getBoundingClientRect(); drag = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top, sx: e.clientX, sy: e.clientY, moved: false };
      try { node.setPointerCapture(e.pointerId); } catch (er) {}
    });
    node.addEventListener('pointermove', function (e) {
      if (!drag || drag.id !== e.pointerId) return;
      if (!drag.moved && Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) < 5) return;
      drag.moved = true; var c = clampPos(node, e.clientX - drag.dx, e.clientY - drag.dy); setPos(node, c.x, c.y); e.preventDefault();
    });
    var end = function (e) { if (!drag || drag.id !== e.pointerId) return; try { node.releasePointerCapture(e.pointerId); } catch (er) {} if (drag.moved) { LS(key, JSON.stringify({ left: parseInt(node.style.left, 10), top: parseInt(node.style.top, 10) })); node._ghDragged = Date.now(); } drag = null; };
    node.addEventListener('pointerup', end); node.addEventListener('pointercancel', end);
    if (sel) node.addEventListener('dblclick', function (e) {
      if (!(e.target.closest && e.target.closest(sel)) || e.target.closest('button')) return;
      try { localStorage.removeItem(key); } catch (er) {} node.style.left = node.style.top = node.style.right = node.style.bottom = node.style.transform = '';
    });
  }
  W.addEventListener('resize', function () {
    ['afk-gh-win', 'afk-gh-ball'].forEach(function (id) { var n = el(id); if (!n || n.style.display === 'none' || n.style.transform !== 'none') return; var c = clampPos(n, parseInt(n.style.left, 10) || 0, parseInt(n.style.top, 10) || 0); setPos(n, c.x, c.y); });
  });
  function isMobileHidden() { var b = document.body; if (b.classList.contains('m-unified') || !b.classList.contains('m-mobile')) return false; return !b.classList.contains('mview-center') || b.classList.contains('mlog-open'); }
  var visObs = null;
  function updateVis() { var h = isMobileHidden(); ['afk-gh-win', 'afk-gh-ball'].forEach(function (id) { var n = el(id); if (n) n.style.visibility = h ? 'hidden' : ''; }); }
  function toCenter() { try { if (document.body.classList.contains('m-mobile') && W.__afkm && typeof W.__afkm.setView === 'function') W.__afkm.setView('center'); } catch (e) {} }

  var ui = { view: 'home', cur: LS('afk_gh_cur') || 'gold', quick: LS('afk_gh_quick') === '1', msg: '', busy: false, auto: 0, autoLeft: 0, min: false };
  var bac = { shoe: null, bets: {}, last: null, chip: {}, res: null, reveal: 0, hist: [] };
  var sl = { bet: {}, res: null, show: null, fsInfo: '', ov: '' };
  var timers = [], TESTQ = [];   
  function later(fn, ms) { var t = setTimeout(function () { timers = timers.filter(function (x) { return x !== t; }); fn(); }, ms); timers.push(t); return t; }
  function stopAnims() { timers.forEach(clearTimeout); timers = []; }

  function win() {
    css();
    var w = el('afk-gh-win');
    if (!w) {
      w = document.createElement('div'); w.id = 'afk-gh-win'; w.className = 'gh-win'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', '\u904a\u6232\u5ef3');
      document.body.appendChild(w);
      makeDraggable(w, '.gh-head', POS.win);
      w.addEventListener('click', onClick);
      if (!visObs && typeof MutationObserver === 'function') { visObs = new MutationObserver(updateVis); visObs.observe(document.body, { attributes: true, attributeFilter: ['class'] }); }
    }
    return w;
  }
  function open(view) {
    if (!P()) return false;
    toCenter();
    try { if (W.__afkPoker && W.__afkPoker.closeLobby) W.__afkPoker.closeLobby(); } catch (e) {}
    try { var pw = el('afk-pk-win'); if (pw && pw.style.display !== 'none' && W.__afkPoker && W.__afkPoker.toBall) W.__afkPoker.toBall(); } catch (e) {}   
    try { var tic = el('town-interaction-container'); if (tic && !tic.classList.contains('hidden') && (tic.querySelector('.pk-tbl')) && typeof W.closeNpcInteraction === 'function') W.closeNpcInteraction(); } catch (e) {}
    var w = win(); w.style.display = ''; ui.min = false; var b = el('afk-gh-ball'); if (b) b.style.display = 'none';
    if (view) go(view); else render();
    restorePos(w, POS.win); updateVis();
    return true;
  }
  function close() {
    if(W.LineageArcadeEntry)W.LineageArcadeEntry.cancel();
    if(W.LineageArcade)W.LineageArcade.suspend();
    stopAuto(); stopAnims(); finishShow(); if (sg.tell) sgFinish(); ui.busy = false; maryCollect(true);
    var w = el('afk-gh-win'), b = el('afk-gh-ball'); if (w) w.style.display = 'none'; if (b) b.style.display = 'none'; ui.min = false;
  }
  function toBall() {
    stopAuto(); stopAnims(); finishShow(); if (sg.tell) sgFinish(); ui.busy = false; maryCollect(true);
    var w = el('afk-gh-win'); if (w) w.style.display = 'none'; ui.min = true;
    var b = el('afk-gh-ball');
    if (!b) { css(); b = document.createElement('div'); b.id = 'afk-gh-ball'; b.className = 'gh-ball'; b.setAttribute('role', 'button'); b.setAttribute('aria-label', '\u6253\u958b\u904a\u6232\u5ef3'); b.innerHTML = '<b>\ud83c\udfb0</b><span>\u904a\u6232\u5ef3</span>'; document.body.appendChild(b); makeDraggable(b, null, POS.ball); b.addEventListener('click', function () { if (b._ghDragged && Date.now() - b._ghDragged < 350) return; open(); }); }
    b.style.display = ''; restorePos(b, POS.ball); updateVis();
  }
  function go(view) {
    if (ui.busy) return;
    if(W.LineageArcade)W.LineageArcade.suspend();
    if (ui.view === 'mary' && view !== 'mary') maryCollect(true);
    stopAuto(); ui.view = view; ui.msg = '';
    var w = win(); w.className = 'gh-win' + (view === 'bac' ? ' bac' : (view === 'slot' || view === 'sg') ? ' slot' + (view === 'sg' ? ' sg' : '') : view === 'mary' ? ' mary' : '') + (w.classList.contains('lm-surface') ? ' lm-surface' : '');
    render();
  }
  function classic() { var p = P(); return !!(p && p.classicMode); }
  function head(title, sub, back) {
    return '<div class="gh-head">' + (back ? '<button type="button" class="gh-hb" data-gh="home" aria-label="\u56de\u904a\u6232\u5ef3">\u25c0</button>' : '')
      + '<div class="gh-title">' + title + (sub ? '<small>' + sub + '</small>' : '') + '</div>'
      + '<button type="button" class="gh-hb" data-gh="min" aria-label="\u7e2e\u5c0f">\uff0d</button><button type="button" class="gh-hb" data-gh="close" aria-label="\u95dc\u9589">\u2715</button></div>';
  }
  
  function shownBal(c) { return (ui.busy && ui.hold && ui.hold.cur === c) ? ui.hold.v : balance(c); }
  function curBar(game) {
    var lim = LIM[game];
    return '<div class="gh-cur" role="group" aria-label="\u5e63\u5225">' + ['gold', 'dia', 'blood'].filter(function (c) { return !!lim[c]; }).map(function (c) {
      var ok = curReady(c);
      return '<button type="button" data-gh="cur:' + c + '"' + (ui.cur === c ? ' class="on"' : '') + (ok && !ui.busy ? '' : ' disabled') + '>' + CUR_ICON[c] + ' ' + CURS[c] + '<br><span class="gh-sm">' + (ok ? fmtS(shownBal(c)) : '\u2014') + '</span></button>';
    }).join('') + '</div><div class="gh-sm">' + (game === 'bac' ? '\u6bcf\u5c40\u4e0b\u6ce8' : game === 'duel' ? '\u6ce8\u91d1' : '\u6bcf\u8f49\u6ce8\u984d') + '\uff1a' + fmt(lim[ui.cur][0]) + '\uff5e' + fmt(lim[ui.cur][1]) + (ui.cur === 'gold' ? ' \u91d1\u5e63' : ' \u9846') + '</div>';
  }
  function render() {
    var w = el('afk-gh-win'); if (!w || w.style.display === 'none') return;
    if (!curReady(ui.cur)) ui.cur = 'gold';
    if (ui.view === 'sg' && !LIM.sg[ui.cur]) ui.cur = curReady('dia') ? 'dia' : 'blood';
    var h;
    if (ui.view === 'bac' && !classic()) h = renderBac();
    else if (ui.view === 'slot' && !classic()) h = renderSlot();
    else if (ui.view === 'sg' && !classic() && SG) h = renderSg();
    else if (ui.view === 'mary' && !classic()) h = renderMary();
    else if (ui.view === 'duel' && !classic()) h = renderDuel();
    else if (ui.view === 'stats') h = renderStats();
    else h = renderHome();
    w.innerHTML = h;
  }
  function renderHome() {
    var cl = classic(), h = head('\ud83c\udfb0 \u904a\u6232\u5ef3', '\u8377\u5b98\u6d1b\u8482\u7684\u904a\u6232\u5ef3', false) + '<div class="gh-body">';
    h += '<div class="gh-cards">';
    if (!cl && W.__afkPoker && W.__afkPoker.on && W.__afkPoker.on()) h += '<button type="button" class="gh-card" data-gh="poker"><span class="ico">\u2660\ufe0e</span><b>\u5fb7\u5dde\u64b2\u514b</b><span>\u7121\u9650\u6ce8\uff0c\u5c0d 3\uff5e5 \u4f4d NPC\uff1b\u6709\u8d85\u96e3\u3001\u50b3\u5947\u3001\u5922\u8277\u684c</span></button>';
    if (!cl) h += '<button type="button" class="gh-card" data-gh="go:bac"><span class="ico">\ud83c\udccf</span><b>\u767e\u5bb6\u6a02</b><span>\u62bc\u838a\u3001\u9592\u3001\u548c\u3001\u5c0d\u5b50\uff1b8 \u526f\u724c</span></button>';
    if (!cl) h += '<button type="button" class="gh-card" data-gh="go:duel"><span class="ico">\u2694\ufe0f</span><b>\u767e\u5bb6\u6a02\u5c0d\u8ced\uff08\u50b3\u5947\uff0f\u5922\u8277\uff09</b><span>\u8ddf\u50b3\u5947\u6216\u5922\u8277\u8ced\u5ba2\u5404\u62ff 1,000 \u5206\u6253 20 \u5c40\uff0c\u6700\u5f8c\u5206\u6578\u9ad8\u7684\u8d0f</span></button>';
    if (!cl) h += '<button type="button" class="gh-card" data-gh="go:slot"><span class="ico">\ud83d\udd3a</span><b>' + SLOT_NAME + '</b><span>\u57c3\u53ca\u62c9\u9738\uff1a\u6d88\u9664\u9023\u9396\u3001\u592a\u967d\u500d\u6578\u3001\u514d\u8cbb\u904a\u6232</span></button>';
    if (!cl && SG) h += '<button type="button" class="gh-card" data-gh="go:sg"><span class="ico">\u26a1</span><b>' + SG.NAME + '</b><span>\u6c99\u66b4\u4e4b\u795e\uff1a\u9023\u9396\u8d8a\u591a\u500d\u6578\u8d8a\u9ad8\u30016 \u9023\u7dda\u9001\u514d\u8cbb\u8f49\u3001\u500d\u6578\u7403\u6700\u9ad8 ×10,000</span></button>';
    if (!cl && W.__afkFish && W.__afkFish.on()) h += '<button type="button" class="gh-card" data-gh="fish"><span class="ico">\ud83d\udc1f</span><b>' + W.__afkFish.NAME + '</b><span>\u6355\u9b5a\u6a5f\uff1a\u6cd5\u5229\u6602\u3001\u5e7d\u9748\u8239\u9577\u3001\u7279\u6b8a\u6b66\u5668\u3001JP \u8f49\u76e4</span></button>';
    if (!cl) h += '<button type="button" class="gh-card" data-gh="go:mary"><span class="ico">\ud83c\udf52</span><b>' + MARY_NAME + '</b><span>\u6c34\u679c\u76e4\u8dd1\u71c8\u3001ONCE MORE \u9001\u71c8\u3001\u6bd4\u500d\u3001JP</span></button>';
    if (typeof W.openRaceWindow === 'function') h += '<button type="button" class="gh-card" data-gh="dog"><span class="ico">\ud83d\udc15</span><b>\u8cfd\u72d7\u5834</b><span>\u5947\u5ca9\u8cfd\u72d7\uff0c\u62bc\u51a0\u8ecd</span></button>';
    if (!cl && W.LineageArcadeEntry) h += '<button type="button" class="gh-card" data-gh="arcade:tian"><span class="ico">\ud83c\udc04</span><b>\u56db\u4eba\u6253\u5929\u4e5d</b><span>\u50b3\u7d71\u6587\u6b66\u724c\u7d44\u30fb\u4e00\u822c\uff0f\u8d85\u5f37 AI \u684c</span></button><button type="button" class="gh-card" data-gh="arcade:bj"><span class="ico">\u2660</span><b>21 \u9ede</b><span>\u8981\u724c\u3001\u505c\u724c\u3001\u52a0\u500d\u30fb\u8d85\u5f37 AI \u64c2\u53f0</span></button><button type="button" class="gh-card" data-gh="arcade:pin"><span class="ico">\u25cf</span><b>\u67cf\u9752\u54e5</b><span>\u4e09\u53f0\u6a5f\u5668\u30fb\u5165\u8cde\u62bd\u9078\u30fb\u5927\u7576\u8207 ST</span></button>';
    h += '</div>';
    if (!cl) h += '<div class="gh-btns"><button type="button" data-gh="go:stats">\ud83d\udcca \u6230\u7e3e</button></div>';
    else h += '<div class="gh-msg">\u7d93\u5178\u6a21\u5f0f\u53ea\u958b\u653e\u8cfd\u72d7\u5834\u3002</div>';
    return h + '</div>';
  }
  function renderStats() {
    
    var d = hallData() || { st: {} }, td = today(), h = head('\ud83d\udcca \u904a\u6232\u5ef3\u6230\u7e3e', '', true) + '<div class="gh-body">';
    var games = [['poker', '\u2660\ufe0e \u5fb7\u5dde\u64b2\u514b'], ['bac', '\ud83c\udccf \u767e\u5bb6\u6a02'], ['slot', '\ud83d\udd3a ' + SLOT_NAME]].concat(SG ? [['sg', '\u26a1 ' + SG.NAME]] : [])
      .concat([['fish', '\ud83d\udc1f ' + ((W.__afkFish && W.__afkFish.NAME) || '\u6355\u9b5a\u6a5f')], ['mary', '\ud83c\udf52 ' + MARY_NAME], ['dog', '\ud83d\udc15 \u8cfd\u72d7\u5834'],
        ['arcade-tian-normal', '\ud83c\udc04 \u56db\u4eba\u6253\u5929\u4e5d\uff08\u4e00\u822c\u684c\uff09'], ['arcade-tian-expert', '\ud83c\udc04 \u56db\u4eba\u6253\u5929\u4e5d\uff08\u8d85\u5f37 AI\uff09'], ['arcade-bj-normal', '\u2660 21 \u9ede\uff08\u4e00\u822c\u684c\uff09'], ['arcade-bj-expert', '\u2660 21 \u9ede\uff08\u8d85\u5f37 AI \u64c2\u53f0\uff09'], ['bacduel', '\u2694\ufe0f \u767e\u5bb6\u6a02\u5c0d\u8ced\uff08\u50b3\u5947\uff09'], ['arcade-tian-legend', '\ud83c\udc04 \u56db\u4eba\u6253\u5929\u4e5d\uff08\u50b3\u5947\u684c\uff09'], ['arcade-bj-legend', '\u2660 21 \u9ede\uff08\u50b3\u5947\u64c2\u53f0\uff09']]);
    var PIN = { p99: 1, p199: 1, p319: 1 }, PIN_N = { p99: '\u7fe0\u7389\u7269\u8a9e', p199: '\u9ec3\u91d1\u9a0e\u58eb', p319: '\u8d64\u9f8d\u964d\u81e8' }; Object.keys(d.st).forEach(function (k) { var m = /^arcade-pin-(.+):/.exec(k); if (m) PIN[m[1]] = 1; });
    var pinName = function (id) { try { var M = W.LineagePachinkoCore && W.LineagePachinkoCore.MACHINES[id]; return (M && (M.name || M.n)) || PIN_N[id] || id; } catch (e) { return PIN_N[id] || id; } };
    var pins = Object.keys(PIN); games = games.concat(pins.length ? pins.map(function (id) { return ['arcade-pin-' + id, '\u25cf \u67cf\u9752\u54e5\uff08' + pinName(id) + '\uff09']; }) : [['arcade-pin-', '\u25cf \u67cf\u9752\u54e5']]);
    var col = function (n) { return '<span style="color:' + (n > 0 ? '#4ade80' : n < 0 ? '#f87171' : '#cbd5e1') + '">' + (n > 0 ? '+' : '') + fmt(n) + '</span>'; };
    var tot = {};
    games.forEach(function (g) {
      var rows = ['gold', 'dia', 'blood'].map(function (c) { return [c, d.st[g[0] + ':' + c]]; }).filter(function (x) { return x[1]; });
      h += '<div style="font-weight:800;color:#fde68a;margin:6px 0 2px">' + g[1] + '</div>';
      if (!rows.length) { h += '<div class="gh-sm" style="margin:0 0 4px 4px">\u9084\u6c92\u73a9\u904e</div>'; return; }
      h += '<table class="gh-stat"><tr><th>\u5e63\u5225</th><th>\u5c40\u6578</th><th>\u4eca\u65e5\u6de8\u8f38\u8d0f</th><th>\u7d2f\u8a08\u6de8\u8f38\u8d0f</th><th>\u6700\u5927\u4e00\u7b46</th></tr>';
      rows.forEach(function (x) {
        var c = x[0], s = x[1], tn = s.day === td ? s.tWon - s.tBet : 0, an = s.won - s.bet;
        var t = tot[c] || (tot[c] = { n: 0, t: 0, a: 0 }); t.n += s.n; t.t += tn; t.a += an;
        h += '<tr><td>' + CURS[c] + '</td><td>' + fmt(s.n) + '</td><td>' + col(tn) + '</td><td>' + col(an) + '</td><td>' + (s.best ? '×' + fmt(Math.round(s.best * 100) / 100) : '\u2014') + '</td></tr>';
      });
      h += '</table>';
    });
    var tk = Object.keys(tot);
    if (tk.length) {
      h += '<div style="font-weight:800;color:#fde68a;margin:10px 0 2px">\ud83d\udcca \u5168\u90e8\u5408\u8a08</div><table class="gh-stat"><tr><th>\u5e63\u5225</th><th>\u5c40\u6578</th><th>\u4eca\u65e5\u6de8\u8f38\u8d0f</th><th>\u7d2f\u8a08\u6de8\u8f38\u8d0f</th></tr>';
      ['gold', 'dia', 'blood'].forEach(function (c) { var t = tot[c]; if (t) h += '<tr><td>' + CURS[c] + '</td><td>' + fmt(t.n) + '</td><td>' + col(t.t) + '</td><td>' + col(t.a) + '</td></tr>'; });
      h += '</table>';
    }
    return h + '<div class="gh-sm" style="margin-top:6px">\u300c\u6700\u5927\u4e00\u7b46\u300d\uff1d\u8d0f\u56de\u91d1\u984d\u662f\u7576\u5c40\u6ce8\u984d\u7684\u5e7e\u500d\u3002\u5fb7\u5dde\u64b2\u514b\uff1a\u6bcf\u624b\u7b97\u4e00\u5c40\uff0c\u63db\u7c4c\u78bc\u7b97\u6295\u5165\u3001\u96e2\u5ea7\u63db\u56de\u7b97\u8d0f\u56de\u3002\u8cfd\u72d7\u5834\uff1a\u6bcf\u5f35\u6ce8\u55ae\u7b97\u4e00\u5c40\u3002\u4eca\u65e5\u4ee5\u53f0\u7063\u6642\u9593 00:00 \u63db\u65e5\uff1b\u5fb7\u5dde\u64b2\u514b\u8207\u8cfd\u72d7\u5834\u5f9e\u9019\u6b21\u66f4\u65b0\u958b\u59cb\u8a18\u9304\u3002</div></div>';
  }

  
  function chipOf(cur) { var c = bac.chip[cur]; return CHIPS[cur].indexOf(c) >= 0 ? c : CHIPS[cur][0]; }
  function bacCardHtml(c, extra) { var r = cR(c), s = cS(c); return '<span class="bc-c' + (s === 1 || s === 2 ? ' r' : '') + (extra || '') + '"><b>' + (RTXT[r] || r) + '</b><i>' + SUIT[s] + '</i></span>'; }
  function renderBac() {
    if (!bac.shoe) bac.shoe = newShoe(rng);
    var bets = bac.bets, res = bac.res, n = bac.reveal, h = head('\ud83c\udccf \u767e\u5bb6\u6a02', '\u838a\u62bd 5%\u30fb\u5269 ' + (bac.shoe.cards.length - bac.shoe.pos) + ' \u5f35', true) + '<div class="gh-body">';
    h += curBar('bac');
    
    var order = res ? [['p', 0], ['b', 0], ['p', 1], ['b', 1]].concat(res.p.length > 2 ? [['p', 2]] : []).concat(res.b.length > 2 ? [['b', 2]] : []) : [];
    var shown = { p: 0, b: 0 }; for (var i = 0; i < Math.min(n, order.length); i++) shown[order[i][0]]++;
    var done = res && n >= order.length;
    var side = function (k, nm) {
      var cards = res ? res[k].slice(0, shown[k]) : [], pts = cards.reduce(function (s, c) { return s + cV(c); }, 0) % 10;
      var w = done && res.win === k.toUpperCase();
      return '<div class="bc-side ' + k.toUpperCase() + (w ? ' win' : '') + '"><h4>' + nm + '</h4><div class="bc-hand">' + cards.map(function (c, j) { return bacCardHtml(c, (j === 2 ? ' side' : '') + (j === shown[k] - 1 && !done ? ' in' : '')); }).join('') + '</div><div class="bc-pts">' + (cards.length ? pts + ' \u9ede' : '&nbsp;') + '</div></div>';
    };
    h += '<div class="bc-table">' + side('p', '\u9592 PLAYER') + side('b', '\u838a BANKER') + '</div>';
    h += '<div class="gh-msg" id="gh-msg">' + esc(ui.msg || '\u9078\u597d\u7c4c\u78bc\uff0c\u9ede\u4e0b\u6ce8\u683c\u62bc\u6ce8\uff0c\u518d\u6309\u300c\u767c\u724c\u300d\u3002') + '</div>';
    
    var hit = function (id) { if (!done) return false; return (id === res.win) || (id === 'PP' && res.pp) || (id === 'BP' && res.bp); };
    h += '<div class="bc-spots">' + SPOTS.map(function (s) {
      return '<button type="button" class="bc-spot ' + s.id + (hit(s.id) ? ' hit' : '') + '" data-gh="bet:' + s.id + '"' + (ui.busy ? ' disabled' : '') + '><b>' + s.n + '</b><small>' + s.pay + '</small><em>' + (bets[s.id] ? fmtS(bets[s.id]) : '') + '</em></button>';
    }).join('') + '</div>';
    var ch = chipOf(ui.cur);
    h += '<div class="bc-chips" role="group" aria-label="\u7c4c\u78bc">' + CHIPS[ui.cur].map(function (c) { return '<button type="button" data-gh="chip:' + c + '"' + (c === ch ? ' class="on"' : '') + '>' + fmtS(c) + '</button>'; }).join('') + '</div>';
    var tot = betTotal(bets);
    h += '<div class="gh-sm" style="margin-top:5px">\u9019\u5c40\u62bc ' + fmt(tot) + '\u30fb\u4f60\u6709' + esc(amtTxt(ui.cur, shownBal(ui.cur))) + '</div>';
    if (ui.auto) h += '<div class="gh-btns"><button type="button" class="stop" data-gh="stop">\u505c\u6b62\u81ea\u52d5\uff08\u5269 ' + ui.autoLeft + ' \u5c40\uff09</button></div>';
    else h += '<div class="gh-btns"><button type="button" class="go" data-gh="deal"' + (ui.busy ? ' disabled' : '') + '>\u767c\u724c</button><button type="button" data-gh="rebet"' + (ui.busy || !bac.last ? ' disabled' : '') + '>\u91cd\u8907\u4e0a\u4e00\u6ce8</button><button type="button" data-gh="dbl"' + (ui.busy || !tot ? ' disabled' : '') + '>\u52a0\u500d</button><button type="button" data-gh="clear"' + (ui.busy || !tot ? ' disabled' : '') + '>\u6e05\u9664</button></div>'
      + '<div class="gh-btns"><button type="button" data-gh="auto:10"' + (ui.busy ? ' disabled' : '') + '>\u81ea\u52d5 10 \u5c40</button><button type="button" data-gh="auto:25"' + (ui.busy ? ' disabled' : '') + '>25 \u5c40</button><button type="button" data-gh="auto:50"' + (ui.busy ? ' disabled' : '') + '>50 \u5c40</button></div>';
    h += '<div style="margin-top:6px"><label class="gh-tog"><input type="checkbox" data-gh="quick"' + (ui.quick ? ' checked' : '') + '> \u5feb\u901f\uff08\u4e0d\u64ad\u7ffb\u724c\u52d5\u756b\uff09</label></div>';
    
    var road = bac.shoe.road, bead = road.slice(-60), br = bigRoad(road), cnt = { P: 0, B: 0, T: 0 };
    road.forEach(function (x) { cnt[x]++; });
    var beadH = '<div class="bc-grid" aria-label="\u73e0\u76e4\u8def">' + bead.map(function (x) { return '<i class="' + x + '">' + ({ P: '\u9592', B: '\u838a', T: '\u548c' })[x] + '</i>'; }).join('') + '</div>';
    var c0 = Math.max(0, br.cols - 24), big = '';
    for (var c = c0; c < Math.max(br.cols, c0 + 12); c++) for (var r = 0; r < 6; r++) { var x = br.cells[c + ',' + r]; big += x ? '<i class="' + x.w + '">' + (x.t ? '<u></u>' + (x.t > 1 ? x.t : '') : '') + '</i>' : '<i></i>'; }
    h += '<div class="bc-road">' + beadH + '<div class="bc-cnt"><span style="color:#f87171">\u838a ' + cnt.B + '</span><br><span style="color:#60a5fa">\u9592 ' + cnt.P + '</span><br><span style="color:#4ade80">\u548c ' + cnt.T + '</span></div></div>';
    h += '<div class="bc-road"><div class="bc-grid big" aria-label="\u5927\u8def">' + big + '</div></div>';
    return h + '</div>';
  }
  function bacAdd(id) {
    if (ui.busy) return;
    var lim = LIM.bac[ui.cur], c = chipOf(ui.cur), tot = betTotal(bac.bets);
    if (bac.res && bac.reveal >= 99) { bac.res = null; }
    if (tot + c > lim[1]) { ui.msg = '\u9019\u5c40\u6700\u591a\u62bc ' + fmt(lim[1]) + '\u3002'; return render(); }
    bac.bets[id] = (bac.bets[id] || 0) + c; ui.msg = ''; render();
  }
  function bacDealRound(isAuto) {
    if (ui.busy) return false;
    var bets = bac.bets, tot = betTotal(bets), lim = LIM.bac[ui.cur], cur = ui.cur;
    if (!tot) { ui.msg = '\u5148\u62bc\u6ce8\u518d\u767c\u724c\u3002'; render(); return false; }
    if (tot < lim[0]) { ui.msg = '\u9019\u5c40\u81f3\u5c11\u8981\u62bc ' + fmt(lim[0]) + '\u3002'; render(); return false; }
    if (tot > lim[1]) { ui.msg = '\u9019\u5c40\u6700\u591a\u62bc ' + fmt(lim[1]) + '\u3002'; render(); return false; }
    if (balance(cur) < tot) { ui.msg = CURS[cur] + '\u4e0d\u5920\uff08\u9019\u5c40\u8981 ' + fmt(tot) + '\uff09\u3002'; stopAuto(); render(); return false; }
    if (!bac.shoe || bac.shoe.cards.length - bac.shoe.pos < CUT) { bac.shoe = newShoe(rng); ui.msg = '\u6d1b\u8482\u63db\u4e86\u4e00\u526f\u65b0\u724c\u9774\u3002'; }
    if (!debit(cur, tot)) { ui.msg = '\u6263\u6b3e\u5931\u6557\uff0c\u9019\u5c40\u6c92\u6709\u958b\u3002'; stopAuto(); render(); return false; }
    ui.hold = { cur: cur, v: balance(cur) };
    var r = bacDeal(bac.shoe), ret = bacReturn(bets, r);
    var got = settle('bac', cur, tot, ret, ret / 100 / tot);
    bac.shoe.road.push(r.win);
    bac.last = { cur: cur, bets: JSON.parse(JSON.stringify(bets)) };
    bac.res = r; bac.result = { tot: tot, got: got, cur: cur };
    var steps = 4 + (r.p.length > 2 ? 1 : 0) + (r.b.length > 2 ? 1 : 0);
    var fin = function () {
      bac.reveal = 99; ui.busy = false;
      var net = got - tot, wn = ({ P: '\u9592\u8d0f', B: '\u838a\u8d0f', T: '\u548c\u5c40' })[r.win];
      ui.msg = '\u9592 ' + r.pv + ' \u9ede\u3001\u838a ' + r.bv + ' \u9ede\uff1a' + wn + (r.pp ? '\u30fb\u9592\u5c0d' : '') + (r.bp ? '\u30fb\u838a\u5c0d' : '') + '\u3002' + (net > 0 ? '\u4f60\u8d0f\u4e86 ' + fmt(net) + '\uff01' : net < 0 ? (got > 0 ? '\u62ff\u56de ' + fmt(got) + '\uff0c' : '') + '\u8f38\u4e86 ' + fmt(-net) + '\u3002' : '\u4e0d\u8f38\u4e0d\u8d0f\u3002');
      bac.bets = {};
      render();
      if (ui.auto) {
        if (got >= tot * 50) { ui.msg += '\uff08\u8d0f\u5230 50 \u500d\u4ee5\u4e0a\uff0c\u81ea\u52d5\u505c\u4e0b\uff09'; stopAuto(); return render(); }
        if (--ui.autoLeft <= 0) { stopAuto(); return render(); }
        later(function () { if (!ui.auto) return; bac.bets = JSON.parse(JSON.stringify(bac.last.bets)); bacDealRound(true); }, ui.quick ? 350 : 900);
      }
    };
    if (ui.quick) { bac.reveal = 99; fin(); return true; }
    ui.busy = true; bac.reveal = 0; render();
    var step = function () { bac.reveal++; render(); if (bac.reveal >= steps) later(fin, 450); else later(step, 420); };
    later(step, 200);
    return true;
  }
  function stopAuto() { ui.auto = 0; ui.autoLeft = 0; }

  
  
  
  
  var DU_N = 20, DU_PTS = 1000, DU_AMT = [50, 100, 200, 500], DU_PAY = 1.95;
  
  
  
  var DU_PAY_DREAM = 2.2;
  var duName = function (D) { return D && D.dream ? '\u4f0a\u745f' : '\u8389\u4e9e'; };
  var duPay = function (D) { return D && D.dream ? DU_PAY_DREAM : DU_PAY; };
  var du = { side: 'B', amt: 100, stake: {}, lv: 0 };
  function duelData() { var d = hallData(); if (d && d.duel && d.duel.gid && W.__afkGam && W.__afkGam.isDone(d.duel.gid)) { delete d.duel; safeSave(); }   
    return d ? d.duel : null; }
  function aiBet(D, my) {
    var left = DU_N - D.r, diff = D.ai - D.me;
    if (diff > 0) { var a = Math.min(D.ai, my.amt); return { side: my.side, amt: Math.max(50, a) }; }   
    var opp = my.side === 'B' ? 'P' : 'B';
    var need = -diff + 50, per = Math.ceil(need / Math.max(1, left) / 50) * 50;
    var amt = Math.min(D.ai, Math.max(100, left <= 3 ? Math.ceil(need / 50) * 50 : per * 2), 500);
    if (diff === 0) return { side: 'B', amt: Math.min(D.ai, 100) };
    return { side: opp, amt: Math.max(50, amt) };
  }
  function dreamBet(D, my) {
    var left = DU_N - D.r, diff = D.ai - D.me, h = D.hist || [], ah = D.aiHist || [];
    var r50 = function (x) { return Math.max(50, Math.min(500, Math.ceil(x / 50) * 50)); };
    var preds = [
      function (k) { var rec = h.slice(Math.max(0, k - 6), k), c = { B: 0, P: 0, T: 0 }; rec.forEach(function (x) { c[x.side]++; }); return rec.length ? (c.B >= c.P && c.B >= c.T ? 'B' : c.P >= c.T ? 'P' : 'T') : 'B'; },
      function (k) { return k ? h[k - 1].side : 'B'; },
      function (k) { var a = k ? ah[k - 1] : null; return a ? (a.side === 'B' ? 'P' : 'B') : 'B'; },
      function (k) { var a = k ? ah[k - 1] : null; return a && a.side !== 'T' ? a.side : 'B'; },
      function (k) { return k > 1 ? h[k - 2].side : 'B'; }];
    var best = 0, bs = -1; preds.forEach(function (f, pi) { var sc = 0; for (var k = Math.max(1, h.length - 8); k < h.length; k++) if (f(k) === h[k].side) sc += 1 + (k - h.length + 8) * 0.1; if (sc > bs) { bs = sc; best = pi; } });
    var pSide = preds[best](h.length);
    var rec = h.slice(-4), sum = 0; rec.forEach(function (x) { sum += x.amt; }); var pAmt = rec.length ? Math.round(sum / rec.length / 50) * 50 : my.amt;
    if (diff > 0) {
      if (left <= 2 && diff > 500 + pAmt && diff <= 4000) return { side: 'T', amt: Math.min(D.ai, r50((diff + 50) / 8)) };
      if (diff > left * 4000) return { side: 'B', amt: 50 };
      var guess = Math.max(pAmt, Math.min(500, r50((diff + 50) / Math.max(1, Math.min(left, 3)))));
      return { side: pSide === 'T' ? 'B' : pSide, amt: Math.min(D.ai, Math.min(guess, Math.max(50, D.me))) };
    }
    if (diff === 0) return { side: 'B', amt: 50 };
    var need = -diff + 50, opp = pSide === 'B' ? 'P' : 'B';
    if (left <= 2 && need > (opp === 'B' ? 475 : 500) + pAmt) return { side: 'T', amt: Math.min(D.ai, r50(need / 8)) };
    var gain = opp === 'B' ? 0.95 : 1, amt = r50((need - pAmt * 0.5) / gain);
    if (left > 6) amt = Math.min(amt, 200);
    return { side: opp, amt: Math.min(D.ai, amt) };
  }
  function duelPay(bet, r) { if (!bet || !bet.amt) return 0; if (r.win === 'T') return bet.side === 'T' ? bet.amt * 8 : 0; if (bet.side === 'T') return -bet.amt; if (bet.side === r.win) return bet.side === 'B' ? Math.floor(bet.amt * 0.95) : bet.amt; return -bet.amt; }
  function renderDuel() {
    var D = duelData(), cur = ui.cur, dr = D ? !!D.dream : du.lv === 1, NM = dr ? '\u4f0a\u745f' : '\u8389\u4e9e', h = head('\u2694\ufe0f \u767e\u5bb6\u6a02\u5c0d\u8ced\uff08' + (dr ? '\u5922\u8277' : '\u50b3\u5947') + '\uff09', '\u5c0d\u624b\uff1a' + (dr ? '\u5922\u8277\u8ced\u5ba2 \u4f0a\u745f' : '\u50b3\u5947\u8ced\u5ba2 \u8389\u4e9e'), true) + '<div class="gh-body">';
    if (!D) {
      h += curBar('duel');
      var st = du.stake[cur] || CHIPS[cur][1] || CHIPS[cur][0];
      h += '<div class="bc-chips" role="group" aria-label="\u5c0d\u624b"><button type="button" data-gh="du:lv:0"' + (du.lv === 1 ? '' : ' class="on"') + '>\u50b3\u5947 \u8389\u4e9e</button><button type="button" data-gh="du:lv:1"' + (du.lv === 1 ? ' class="on"' : '') + '>\u5922\u8277 \u4f0a\u745f</button></div>';
      h += '<div class="gh-msg">' + esc(ui.msg || '\u4f60\u548c' + NM + '\u5404\u62ff ' + fmt(DU_PTS) + ' \u5206\uff0c\u540c\u4e00\u526f\u724c\u6253 ' + DU_N + ' \u5c40\u3002\u6bcf\u5c40\u5404\u81ea\u62bc\u838a\u3001\u9592\u6216\u548c\uff0850\uff5e500 \u5206\uff09\uff1b20 \u5c40\u5f8c\u5206\u6578\u9ad8\u7684\u8d0f\uff1a\u62ff\u56de\u6ce8\u91d1 ×' + (dr ? DU_PAY_DREAM : DU_PAY) + '\uff0c\u5e73\u624b\u9000\u56de\u6ce8\u91d1\u3002' + (dr ? '\u4f0a\u745f\u6bd4\u8389\u4e9e\u96e3\u7e8f\u5f97\u591a\u3002' : '')) + '</div>';
      h += '<div class="bc-chips" role="group" aria-label="\u6ce8\u91d1">' + CHIPS[cur].map(function (c) { return '<button type="button" data-gh="du:stake:' + c + '"' + (c === st ? ' class="on"' : '') + '>' + fmtS(c) + '</button>'; }).join('') + '</div>';
      h += '<div class="gh-btns"><button type="button" class="go" data-gh="du:start">\u4ed8 ' + esc(amtTxt(cur, st)) + ' \u958b\u59cb\u5c0d\u8ced</button></div>';
      return h + '</div>';
    }
    var last = D.log[D.log.length - 1];
    h += '<div style="display:flex;gap:8px;justify-content:space-around;font-weight:800;margin:4px 0"><div style="color:#93c5fd">\u4f60 ' + fmt(D.me) + ' \u5206</div><div style="color:#fde68a">\u7b2c ' + Math.min(DU_N, D.r + 1) + '\uff0f' + DU_N + ' \u5c40</div><div style="color:#fca5a5">' + NM + ' ' + fmt(D.ai) + ' \u5206</div></div>';
    if (last) h += '<div class="gh-sm" style="text-align:center">\u4e0a\u4e00\u5c40\uff1a\u9592 ' + last.pv + '\u30fb\u838a ' + last.bv + '\uff08' + ({ P: '\u9592\u8d0f', B: '\u838a\u8d0f', T: '\u548c\u5c40' })[last.w] + '\uff09\u3000\u4f60\u62bc' + ({ P: '\u9592', B: '\u838a', T: '\u548c' })[last.ms] + ' ' + last.ma + ' \u2192 ' + (last.md >= 0 ? '+' : '') + last.md + '\u3000' + NM + '\u62bc' + ({ P: '\u9592', B: '\u838a', T: '\u548c' })[last.as] + ' ' + last.aa + ' \u2192 ' + (last.ad >= 0 ? '+' : '') + last.ad + '</div>';
    if (D.r >= DU_N) {
      h += '<div class="gh-msg">' + esc(ui.msg || '') + '</div><div class="gh-btns"><button type="button" class="go" data-gh="du:end">\u7d50\u7b97</button></div>';
      return h + '</div>';
    }
    h += '<div class="gh-msg">' + esc(ui.msg || '\u9078\u597d\u62bc\u54ea\u908a\u548c\u5206\u6578\uff0c\u6309\u300c\u958b\u724c\u300d\u3002' + NM + '\u6703\u540c\u6642\u4e0b\u6ce8\uff0c\u770b\u4e0d\u5230\u4f60\u9019\u4e00\u5c40\u62bc\u4ec0\u9ebc\u3002') + '</div>';
    h += '<div class="bc-chips" role="group" aria-label="\u62bc\u54ea\u908a">' + [['P', '\u9592 1:1'], ['B', '\u838a 0.95:1'], ['T', '\u548c 8:1']].map(function (x) { return '<button type="button" data-gh="du:side:' + x[0] + '"' + (du.side === x[0] ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>';
    h += '<div class="bc-chips" role="group" aria-label="\u5206\u6578">' + DU_AMT.map(function (a) { return '<button type="button" data-gh="du:amt:' + a + '"' + (du.amt === a ? ' class="on"' : '') + (a > D.me ? ' disabled' : '') + '>' + a + ' \u5206</button>'; }).join('') + '</div>';
    h += '<div class="gh-btns"><button type="button" class="go" data-gh="du:deal"' + (D.me <= 0 ? ' disabled' : '') + '>\u958b\u724c</button></div>';
    h += '<div class="gh-sm">\u6ce8\u91d1\uff1a' + esc(amtTxt(D.cur, D.stake)) + '\u3000\u8d0f\u4e86\u62ff\u56de ' + esc(amtTxt(D.cur, Math.floor(D.stake * duPay(D)))) + '</div>';
    return h + '</div>';
  }
  function duelClick(p) {
    var D = duelData(), cur = ui.cur;
    
    if (p[1] === 'stake') { var sv = Number(p[2]); if (CHIPS[cur] && CHIPS[cur].indexOf(sv) >= 0) du.stake[cur] = sv; return render(); }
    if (p[1] === 'lv') { if (!D) du.lv = Number(p[2]) === 1 ? 1 : 0; return render(); }
    if (p[1] === 'side') { if (['P', 'B', 'T'].indexOf(p[2]) >= 0) du.side = p[2]; return render(); }
    if (p[1] === 'amt') { var av = Number(p[2]); if (DU_AMT.indexOf(av) >= 0) du.amt = av; return render(); }
    if (p[1] === 'start') {
      if (D) return render();
      var st = du.stake[cur] || CHIPS[cur][1] || CHIPS[cur][0];
      if (CHIPS[cur].indexOf(st) < 0) st = CHIPS[cur][1] || CHIPS[cur][0];   
      if (balance(cur) < st) { ui.msg = CURS[cur] + '\u4e0d\u5920\u3002'; return render(); }
      if (!debit(cur, st)) { ui.msg = '\u6263\u6b3e\u5931\u6557\u3002'; return render(); }
      hallData().duel = { gid: (cur !== 'gold' && W.__afkGam) ? W.__afkGam.id() : undefined, cur: cur, stake: st, me: DU_PTS, ai: DU_PTS, r: 0, shoe: newShoe(rng), log: [], dream: du.lv === 1 ? 1 : undefined, hist: [], aiHist: [] };
      statAdd('bacduel', cur, st, 0, 0, false); ui.msg = ''; safeSave(); return render();
    }
    if (!D) return render();
    if (p[1] === 'deal') {
      if (D.r >= DU_N) return render();
      var my = { side: du.side, amt: Math.min(du.amt, D.me) }; if (my.amt <= 0) { ui.msg = '\u4f60\u5df2\u7d93\u6c92\u6709\u5206\u6578\u4e86\uff0c\u6309\u7d50\u7b97\u3002'; D.r = DU_N; return render(); }
      var ai = (D.dream ? dreamBet : aiBet)(D, D.lastMy || { side: 'B', amt: 100 }); ai.amt = Math.min(ai.amt, D.ai);
      if (D.dream) { (D.hist = D.hist || []).push({ side: my.side, amt: my.amt }); (D.aiHist = D.aiHist || []).push({ side: ai.side, amt: ai.amt }); }   
      D.lastMy = my;
      if (!D.shoe || D.shoe.cards.length - D.shoe.pos < 10) D.shoe = newShoe(rng);
      var r = bacDeal(D.shoe), md = duelPay(my, r), ad = duelPay(ai, r);
      D.me = Math.max(0, D.me + md); D.ai = Math.max(0, D.ai + ad); D.r++;
      D.log.push({ w: r.win, pv: r.pv, bv: r.bv, ms: my.side, ma: my.amt, md: md, as: ai.side, aa: ai.amt, ad: ad }); if (D.log.length > DU_N) D.log.shift();
      if (D.me <= 0 || D.ai <= 0) D.r = DU_N;
      ui.msg = D.r >= DU_N ? '20 \u5c40\u6253\u5b8c\u4e86\uff0c\u6309\u7d50\u7b97\u3002' : ''; safeSave(); return render();
    }
    if (p[1] === 'end') {
      if (D.r < DU_N) return render();
      var win = D.me > D.ai, tie = D.me === D.ai, back = win ? Math.floor(D.stake * duPay(D)) : tie ? D.stake : 0;
      delete hallData().duel;
      if (D.gid && W.__afkGam) W.__afkGam.done(D.gid);
      if (back > 0 && !credit(D.cur, back)) console.warn('[AFK-gamehall] \u5c0d\u8ced\u5165\u5e33\u5931\u6557');
      try { if (D.cur === 'dia' && (back - D.stake) > 10000000 && typeof W.__afkPet3DreamWin === 'function') W.__afkPet3DreamWin('bacduel', back - D.stake); } catch (e) {}    
      statAdd('bacduel', D.cur, 0, back, back / D.stake, true);
      if (win) { var hd = hallData(), dk = D.dream ? 'duelDream' : 'duel', add = {}; add[dk] = ((hd.legend && hd.legend[dk]) || 0) + 1; hd.legend = Object.assign({}, hd.legend, add); }
      ui.msg = '\u4f60 ' + fmt(D.me) + ' \u5206\u3001' + duName(D) + ' ' + fmt(D.ai) + ' \u5206\uff1a' + (win ? '\u4f60\u8d0f\u4e86\uff01\u62ff\u56de ' + amtTxt(D.cur, back) + '\u3002' : tie ? '\u5e73\u624b\uff0c\u6ce8\u91d1\u9000\u56de\u3002' : duName(D) + '\u8d0f\u4e86\u3002');
      safeSave(); return render();
    }
    return render();
  }

  
  function slBet(cur) { var b = sl.bet[cur]; return STEPS[cur].indexOf(b) >= 0 ? b : STEPS[cur][0]; }
  function cellHtml(cv, hit, drop) {
    var I = art(), k = symKey(cv);
    return '<div class="sl-cell' + (hit ? ' hit' : '') + (drop ? ' drop' : '') + '"><img alt="" src="' + I[k] + '">' + (cv.s === 'M' ? '<span class="mv">×' + cv.v + '</span>' : '') + '</div>';
  }
  function gridHtml(grid, hitSyms, drop) {
    var h = '';
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) { var cv = grid[c][r]; h += cellHtml(cv, hitSyms && typeof cv.s === 'number' && hitSyms[cv.s], drop); }
    return h;
  }
  var idleGrid = null;
  function renderSlot() {
    var bet = slBet(ui.cur), h = head('\ud83d\udd3a ' + SLOT_NAME, '6×5\u30fb8 \u500b\u4ee5\u4e0a\u4e2d\u734e', true) + '<div class="gh-body">';
    h += curBar('slot');
    var sh = sl.show;
    if (!idleGrid) { idleGrid = slotSpin(rng, false).steps[0].grid; }
    var grid = sh ? sh.grid : idleGrid;
    h += '<div class="sl-top"><span id="sl-info">' + esc(sl.fsInfo || '') + '</span><span id="sl-win">' + (sh && sh.win ? '\u8d0f ' + fmt(sh.win) : '') + '</span></div>';
    h += '<div class="sl-grid" id="sl-grid">' + gridHtml(grid, sh && sh.hit, sh && sh.drop) + (sl.ov ? '<div class="sl-ov' + (sl.ovBig ? ' big' : '') + '">' + sl.ov + '</div>' : '') + '</div>';
    h += '<div class="gh-msg" id="gh-msg">' + esc(ui.msg || '\u540c\u4e00\u7a2e\u5716\u793a\u5168\u76e4 8 \u500b\u4ee5\u4e0a\u5c31\u4e2d\u734e\uff1b\u4e2d\u734e\u7684\u6703\u6d88\u6389\uff0c\u4e0a\u9762\u7684\u6389\u4e0b\u4f86\u7e7c\u7e8c\u9023\u9396\u3002') + '</div>';
    h += '<div class="sl-bet"><button type="button" data-gh="bet-"' + (ui.busy || ui.auto ? ' disabled' : '') + ' aria-label="\u964d\u4f4e\u6ce8\u984d">\uff0d</button><div class="amt">\u6bcf\u8f49 ' + esc(amtTxt(ui.cur, bet)) + '</div><button type="button" data-gh="bet+"' + (ui.busy || ui.auto ? ' disabled' : '') + ' aria-label="\u63d0\u9ad8\u6ce8\u984d">\uff0b</button></div>';
    h += '<div class="gh-sm" style="margin-top:4px;text-align:center">\u4f60\u6709' + esc(amtTxt(ui.cur, shownBal(ui.cur))) + '</div>';
    if (ui.auto) h += '<div class="gh-btns"><button type="button" class="stop" data-gh="stop">\u505c\u6b62\u81ea\u52d5\uff08\u5269 ' + ui.autoLeft + ' \u8f49\uff09</button></div>';
    else h += '<div class="gh-btns"><button type="button" class="go" data-gh="spin"' + (ui.busy ? ' disabled' : '') + ' style="font-size:16px">\u8f49\uff01</button></div>'
      + '<div class="gh-btns"><button type="button" data-gh="sauto:10"' + (ui.busy ? ' disabled' : '') + '>\u81ea\u52d5 10</button><button type="button" data-gh="sauto:25"' + (ui.busy ? ' disabled' : '') + '>25</button><button type="button" data-gh="sauto:50"' + (ui.busy ? ' disabled' : '') + '>50</button><button type="button" data-gh="sauto:100"' + (ui.busy ? ' disabled' : '') + '>100</button></div>';
    h += '<div style="margin-top:6px"><label class="gh-tog"><input type="checkbox" data-gh="quick"' + (ui.quick ? ' checked' : '') + '> \u5feb\u8f49\uff08\u8df3\u904e\u6d88\u9664\u52d5\u756b\uff09</label></div>';
    
    var I = art();
    h += '<details style="margin-top:6px"><summary class="gh-sm" style="cursor:pointer">\u8ce0\u7387\u8868\uff08× \u6bcf\u8f49\u6ce8\u984d\uff09</summary><table class="sl-pay"><tr><th>\u5716\u793a</th><th>8\uff5e9</th><th>10\uff5e11</th><th>12+</th></tr>'
      + SYMS.map(function (s) { return '<tr><td style="text-align:left"><img alt="" src="' + I[s.k] + '"> ' + s.n + '</td><td>' + s.pay[0] / 100 + '</td><td>' + s.pay[1] / 100 + '</td><td>' + s.pay[2] / 100 + '</td></tr>'; }).join('')
      + '<tr><td style="text-align:left"><img alt="" src="' + I.S + '"> \u91d1\u5b57\u5854</td><td colspan="3">4\uff0f5\uff0f6 \u500b\uff1d3\uff0f5\uff0f100 \u500d\uff0c\u4e26\u9032\u5165\u514d\u8cbb\u904a\u6232 15 \u8f49</td></tr>'
      + '<tr><td style="text-align:left"><img alt="" src="' + I.M + '"> \u592a\u967d\u5713\u76e4</td><td colspan="3">\u5e36 ×2\uff5e×500\uff1b\u9019\u4e00\u8f49\u6709\u4e2d\u734e\u6642\uff0c\u5168\u90e8\u500d\u6578\u76f8\u52a0\u518d\u4e58\u4e0a\u734e\u91d1</td></tr></table>'
      + '<div class="gh-sm" style="margin-top:4px;line-height:1.5">\u514d\u8cbb\u904a\u6232\uff1a3 \u500b\u4ee5\u4e0a\u91d1\u5b57\u5854\u518d +5 \u8f49\uff1b\u6709\u4e2d\u734e\u6642\u592a\u967d\u500d\u6578\u6703\u52a0\u9032\u300c\u7e3d\u500d\u6578\u300d\u4e00\u76f4\u7d2f\u7a4d\u3002\u6bcf\u6b21\u4e0b\u6ce8\uff08\u542b\u6574\u6bb5\u514d\u8cbb\u904a\u6232\uff09\u6700\u591a\u8d0f ' + fmt(SLOT_CAP) + ' \u500d\u6ce8\u984d\u3002</div></details>';
    return h + '</div>';
  }
  function finishShow() { if (sl.tell) { try { sl.tell(); } catch (e) {} sl.tell = null; } if (sl.res && sl.show) { sl.show = { grid: lastGrid(sl.res), win: sl.res.got }; } sl.ov = ''; sl.fsInfo = ''; ui.busy = false; }
  function lastGrid(res) { var s = res.fs && res.fs.length ? res.fs[res.fs.length - 1].spin : res.base; return s.steps[s.steps.length - 1].grid; }
  function tierOf(x) { return x >= 500 ? '\u50b3\u8aaa\u5927\u734e' : x >= 100 ? '\u8d85\u7d1a\u5927\u734e' : x >= 20 ? '\u5927\u734e' : ''; }
  function announce(x, got, cur) {
    if (x < 500) return;
    try {
      var p = P(), nm = esc((p && p.name) || '\u5192\u96aa\u8005');
      if (typeof W.logWorld === 'function') W.logWorld('<span class="wc-answer">\ud83d\udd3a\u3010\u904a\u6232\u5ef3\u3011<b style="color:#fde047">' + nm + '</b> \u5728' + SLOT_NAME + '\u62c9\u5230<b style="color:#f59e0b">\u50b3\u8aaa\u5927\u734e</b>\uff1a' + fmt(Math.floor(x)) + ' \u500d\uff0c\u8d0f\u5f97 ' + esc(amtTxt(cur, got)) + '\uff01</span>');
    } catch (e) {}
  }
  function slotRound() {
    if (ui.busy) return false;
    var cur = ui.cur, bet = slBet(cur), lim = LIM.slot[cur];
    if (bet < lim[0] || bet > lim[1]) { ui.msg = '\u6ce8\u984d\u8d85\u51fa\u7bc4\u570d\u3002'; render(); return false; }
    if (balance(cur) < bet) { ui.msg = CURS[cur] + '\u4e0d\u5920\uff08\u6bcf\u8f49\u8981 ' + fmt(bet) + '\uff09\u3002'; stopAuto(); render(); return false; }
    if (!debit(cur, bet)) { ui.msg = '\u6263\u6b3e\u5931\u6557\uff0c\u9019\u4e00\u8f49\u6c92\u6709\u958b\u3002'; stopAuto(); render(); return false; }
    ui.hold = { cur: cur, v: balance(cur) };
    var res = (TESTQ.length ? TESTQ.shift() : null) || slotPlay(rng), x = res.total / 100;
    var got = settle('slot', cur, bet, res.total * bet, x);
    res.got = got; res.bet = bet; res.cur = cur; sl.res = res;
    var told = false, tell = function () { if (!told) { told = true; announce(x, got, cur); } };
    sl.tell = tell;
    var endMsg = function () {
      var t = tierOf(x);
      ui.msg = got > 0 ? (t ? '\ud83c\udf89 ' + t + '\uff01' : '') + '\u8d0f\u5f97 ' + amtTxt(cur, got) + '\uff08' + (Math.round(x * 100) / 100) + ' \u500d\uff09' + (res.capped ? '\u30fb\u5df2\u9054 ' + fmt(SLOT_CAP) + ' \u500d\u4e0a\u9650' : '') : '\u6c92\u6709\u4e2d\u734e\u3002';
    };
    var fin = function () {
      tell(); ui.busy = false; sl.fsInfo = res.fs ? '\u514d\u8cbb\u904a\u6232\u7d50\u675f\u30fb\u5171 ' + res.fs.length + ' \u8f49' : ''; endMsg();
      var t = tierOf(x); sl.ov = t ? '<b>' + t + '</b><span>' + esc(amtTxt(cur, got)) + '</span>' : ''; sl.ovBig = !!t;
      sl.show = { grid: lastGrid(res), win: got };
      render();
      if (t) later(function () { sl.ov = ''; render(); }, ui.quick ? 900 : 1800);
      if (ui.auto) {
        if (x >= 100) { ui.msg += '\uff08\u8d0f\u5230 100 \u500d\u4ee5\u4e0a\uff0c\u81ea\u52d5\u505c\u4e0b\uff09'; stopAuto(); return render(); }
        if (res.fs) { ui.msg += '\uff08\u9032\u4e86\u514d\u8cbb\u904a\u6232\uff0c\u81ea\u52d5\u505c\u4e0b\uff09'; stopAuto(); return render(); }
        if (--ui.autoLeft <= 0) { stopAuto(); return render(); }
        later(function () { if (ui.auto) slotRound(); }, t ? 1900 : (ui.quick ? 250 : 600));
      }
    };
    if (ui.quick) { fin(); return true; }
    ui.busy = true; ui.msg = ''; sl.ov = ''; sl.fsInfo = '';
    
    var seq = [];
    var addSpin = function (sp, info, payTxt) {
      sp.steps.forEach(function (st, i) {
        seq.push({ grid: st.grid, drop: true, info: info, win: payTxt ? payTxt(i, false) : 0, wait: 380 });
        if (st.wins.length) { var hs = {}; st.wins.forEach(function (w) { hs[w.sym] = 1; }); seq.push({ grid: st.grid, hit: hs, info: info, win: payTxt ? payTxt(i, true) : 0, wait: 520 }); }
      });
    };
    var acc = function (sp, upto, hitNow) { var s = 0; for (var i = 0; i <= upto && i < sp.steps.length; i++) if (i < upto || hitNow) sp.steps[i].wins.forEach(function (w) { s += w.pay100; }); return s; };
    addSpin(res.base, '', function (i, hn) { return Math.floor(acc(res.base, i, hn) * bet / 100); });
    if (res.base.mults.length && res.base.pay100 > 0) seq.push({ grid: lastGrid({ base: res.base }), info: '\u592a\u967d\u500d\u6578 ×' + res.base.mults.reduce(function (a, b) { return a + b; }, 0), win: Math.floor(res.baseWin * bet / 100), wait: 800 });
    if (res.fs) {
      seq.push({ grid: lastGrid({ base: res.base }), info: '\ud83d\udd3a ' + res.base.scat + ' \u500b\u91d1\u5b57\u5854\uff01', ov: '<b>\u514d\u8cbb\u904a\u6232</b><span>15 \u8f49</span>', win: Math.floor((res.baseWin + res.scatWin) * bet / 100), wait: 1500 });
      var run = res.baseWin + res.scatWin;
      res.fs.forEach(function (f, k) {
        var info = '\u514d\u8cbb\u904a\u6232 \u7b2c ' + (k + 1) + ' \u8f49\u30fb\u5269 ' + f.left + '\u30fb\u7e3d\u500d\u6578 ×' + (f.totMult || 0) + (f.add ? '\u30fb\uff0b5 \u8f49\uff01' : '');
        var base = run;
        addSpin(f.spin, info, function (i, hn) { return Math.floor((base + acc(f.spin, i, hn)) * bet / 100); });
        run += f.pay;
        if (f.pay > 0 && f.totMult > 0) seq.push({ grid: f.spin.steps[f.spin.steps.length - 1].grid, info: info, win: Math.floor(run * bet / 100), wait: 600 });
      });
    }
    var i = 0;
    var tick = function () {
      if (i >= seq.length) return fin();
      var s = seq[i++]; sl.show = { grid: s.grid, hit: s.hit, drop: s.drop, win: s.win }; sl.fsInfo = s.info || ''; sl.ov = s.ov || ''; sl.ovBig = !!s.ov;
      render(); later(tick, s.wait);
    };
    tick();
    return true;
  }

  
  
  var sg = { bet: {}, ante: LS('afk_gh_sg_ante') === '1', res: null, show: null, fsInfo: '', ov: '', ovBig: false, god: 'idle', say: '', askBuy: false, tell: null };
  var SG_TESTQ = [];
  function sgBet(cur) { var st = SG_STEPS[cur] || SG_STEPS.dia, b = sg.bet[cur]; return st.indexOf(b) >= 0 ? b : st[0]; }
  function sgCost(cur, bet, buy) { return buy ? bet * SG.BUY_X : sg.ante ? Math.ceil(bet * SG.ANTE) : bet; }
  function sgKey(cv) { return 'sg_' + (cv.s === 'S' ? 'S' : cv.s === 'M' ? 'M' : SG.SYMS[cv.s].k); }
  
  var SG_DIR = 'assets/gamehall/sg/';
  function sgImg(cv) { return SG_DIR + (cv.s === 'S' ? 'sym_scatter' : cv.s === 'M' ? 'orb_' + SG.orbTier(cv.v) : 'sym_' + SG.SYMS[cv.s].k) + '.webp'; }
  function sgSymImg(k) { return SG_DIR + (k === 'S' ? 'sym_scatter' : k === 'M' ? 'orb_5' : 'sym_' + k) + '.webp'; }
  function sgCell(cv, hit, drop) {
    var orb = cv.s === 'M';
    return '<div class="sl-cell' + (hit ? ' hit' : '') + (drop ? ' drop' : '') + (orb ? ' orb t' + SG.orbTier(cv.v) : '') + '"><img alt="" src="' + sgImg(cv) + '">' + (orb ? '<span class="mv">×' + fmt(cv.v) + '</span>' : '') + '</div>';
  }
  W.__afkSgImg = sgSymImg;
  
  var SG_LINE_COL = ['#facc15', '#38bdf8', '#f472b6', '#4ade80', '#fb923c', '#a78bfa', '#f87171', '#2dd4bf', '#e2e8f0'];
  function sgLines(grid, hitSyms) {
    if (!hitSyms) return '';
    var h = '', k = 0;
    Object.keys(hitSyms).forEach(function (sym) {
      var pts = [];
      for (var c = 0; c < SG.COLS; c++) for (var r = 0; r < SG.ROWS; r++) if (grid[c][r].s === +sym) pts.push(((c + 0.5) * 100) + ',' + ((r + 0.5) * 100));
      if (pts.length < 2) return;
      var col = SG_LINE_COL[k++ % SG_LINE_COL.length];
      h += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + col + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>'
        + pts.map(function (q) { var xy = q.split(','); return '<circle cx="' + xy[0] + '" cy="' + xy[1] + '" r="12" fill="' + col + '"/>'; }).join('');
    });
    return h ? '<svg class="sg-lines" viewBox="0 0 ' + (SG.COLS * 100) + ' ' + (SG.ROWS * 100) + '" preserveAspectRatio="none" aria-hidden="true">' + h + '</svg>' : '';
  }
  function sgGrid(grid, hitSyms, drop) {
    var h = '';
    for (var r = 0; r < SG.ROWS; r++) for (var c = 0; c < SG.COLS; c++) { var cv = grid[c][r]; h += sgCell(cv, hitSyms && typeof cv.s === 'number' && hitSyms[cv.s], drop); }
    return h + sgLines(grid, hitSyms);
  }
  var sgIdle = null;
  function renderSg() {
    try { var gw = el('afk-gh-win'); if (gw) gw.classList.toggle('fs', !!sg.inFs); } catch (e) {}
    var cur = ui.cur, bet = sgBet(cur), h = head('\u26a1 ' + SG.NAME, '6×5\u30fb8 \u500b\u4ee5\u4e0a\u4e2d\u734e\u30fb\u500d\u6578\u7403\u6700\u9ad8 ×10,000', true) + '<div class="gh-body">';
    h += curBar('sg');
    var sh = sg.show;
    if (!sgIdle) sgIdle = SG.spin(rng, 'b', 0).steps[0].grid;
    var grid = sh ? sh.grid : sgIdle;
    h += '<div class="sg-god"><div class="fig ' + esc(sg.god) + '" aria-hidden="true"></div><div class="say">' + esc(sg.say || '\u6c99\u66b4\u4e4b\u795e\u975c\u975c\u770b\u8457\u796d\u58c7\u3002') + '</div></div>';
    h += '<div class="sl-top"><span>' + esc(sg.fsInfo || '') + '</span><span>' + (sh && sh.win ? '\u8d0f ' + fmt(sh.win) : '') + '</span></div>';
    h += '<div class="sl-grid">' + sgGrid(grid, sh && sh.hit, sh && sh.drop) + (sg.ov ? '<div class="sl-ov' + (sg.ovBig ? ' big' : '') + '">' + sg.ov + '</div>' : '') + '</div>';
    h += '<div class="gh-msg">' + esc(ui.msg || '\u540c\u4e00\u7a2e\u5716\u793a\u5168\u76e4 8 \u500b\u4ee5\u4e0a\u5c31\u4e2d\u734e\uff1b\u4e2d\u734e\u7684\u6703\u6d88\u6389\uff0c\u4e0a\u9762\u7684\u6389\u4e0b\u4f86\u7e7c\u7e8c\u9023\u9396\u3002') + '</div>';
    var lock = ui.busy || ui.auto;
    h += '<div class="sl-bet"><button type="button" data-gh="sgbet-"' + (lock ? ' disabled' : '') + ' aria-label="\u964d\u4f4e\u6ce8\u984d">\uff0d</button><div class="amt">\u6bcf\u8f49 ' + esc(amtTxt(cur, bet)) + (sg.ante ? '<br><span class="gh-sm">\u52a0\u500d\u4e0b\u6ce8\uff1a\u5be6\u4ed8 ' + fmt(sgCost(cur, bet)) + '</span>' : '') + '</div><button type="button" data-gh="sgbet+"' + (lock ? ' disabled' : '') + ' aria-label="\u63d0\u9ad8\u6ce8\u984d">\uff0b</button></div>';
    h += '<div class="sg-opt"><label><input type="checkbox" data-gh="sgante"' + (sg.ante ? ' checked' : '') + (lock ? ' disabled' : '') + '> \u52a0\u500d\u4e0b\u6ce8 +25%\uff08\u514d\u8cbb\u904a\u6232\u6a5f\u7387 ×2\uff09</label>'
      + '</div>';
    h += '<div class="gh-sm" style="margin-top:4px;text-align:center">\u4f60\u6709' + esc(amtTxt(cur, shownBal(cur))) + '</div>';
    if (ui.auto) h += '<div class="gh-btns"><button type="button" class="stop" data-gh="stop">\u505c\u6b62\u81ea\u52d5\uff08\u5269 ' + ui.autoLeft + ' \u8f49\uff09</button></div>';
    else h += '<div class="gh-btns"><button type="button" class="go" data-gh="sgspin"' + (ui.busy ? ' disabled' : '') + ' style="font-size:16px">\u8f49\uff01</button></div>'
      + '<div class="gh-btns">' + [10, 50, 100, 200, 500].map(function (n, i) { return '<button type="button" data-gh="sgauto:' + n + '"' + (ui.busy ? ' disabled' : '') + '>' + (i ? n : '\u81ea\u52d5 ' + n) + '</button>'; }).join('') + '</div>';
    h += '<div style="margin-top:6px"><label class="gh-tog"><input type="checkbox" data-gh="quick"' + (ui.quick ? ' checked' : '') + '> \u5feb\u8f49\uff08\u9023\u9396\u6f14\u5f97\u5feb\u4e00\u9ede\uff09</label></div>';
    h += '<details style="margin-top:6px"><summary class="gh-sm" style="cursor:pointer">\u8ce0\u7387\u8868\uff08× \u6bcf\u8f49\u6ce8\u984d\uff09</summary><table class="sl-pay sg-pay"><tr><th>\u5716\u793a</th><th>8\uff5e9</th><th>10\uff5e11</th><th>12+</th></tr>'
      + SG.SYMS.map(function (s) { var px = function (v) { var x = v * (SG.K.ps || 1) / 100; return x >= 1 ? Math.round(x * 100) / 100 : +x.toPrecision(2); }; return '<tr><td style="text-align:left"><img alt="" src="' + sgSymImg(s.k) + '"> ' + s.n + '</td><td>' + px(s.pay[0]) + '</td><td>' + px(s.pay[1]) + '</td><td>' + px(s.pay[2]) + '</td></tr>'; }).join('')
      + '<tr><td style="text-align:left"><img alt="" src="' + sgSymImg('S') + '"> \u96f7\u5288\u91d1\u5b57\u5854</td><td colspan="3">4\uff0f5\uff0f6 \u500b\uff1d3\uff0f5\uff0f100 \u500d\uff0c\u4e26\u9032\u5165\u514d\u8cbb\u904a\u6232 15 \u8f49</td></tr>'
      + '<tr><td style="text-align:left"><img alt="" src="' + sgSymImg('M') + '"> \u500d\u6578\u7403</td><td colspan="3">×2\uff5e×10,000\uff1b\u9019\u4e00\u8f49\u6709\u4e2d\u734e\u6642\uff0c\u5168\u90e8\u500d\u6578\u76f8\u52a0\u518d\u4e58\u4e0a\u734e\u91d1</td></tr></table>'
      + '<div class="gh-sm" style="margin-top:4px;line-height:1.6">\u514d\u8cbb\u904a\u6232\uff1a3 \u500b\u4ee5\u4e0a\u91d1\u5b57\u5854\u518d +5 \u8f49\uff1b\u500d\u6578\u7403\u51fa\u73fe\u5f97\u66f4\u591a\uff0c\u6709\u4e2d\u734e\u6642\u500d\u6578\u52a0\u9032\u300c\u7e3d\u500d\u6578\u300d\u4e00\u76f4\u7d2f\u7a4d\u5230\u7d50\u675f\u3002<br>'
      + '\u52a0\u500d\u4e0b\u6ce8\uff1a\u6bcf\u8f49\u591a\u4ed8 25%\uff0c\u9032\u514d\u8cbb\u904a\u6232\u7684\u6a5f\u6703\u7d04\u5169\u500d\u3002<br>\u4e2d\u734e\u6642\u540c\u4e00\u7a2e\u5716\u793a\u6703\u9023\u6210\u7dda\uff0c\u6d88\u6389\u5f8c\u4e0a\u9762\u7684\u6389\u4e0b\u4f86\uff0c\u4e00\u76f4\u9023\u9396\u5230\u6c92\u6709\u65b0\u7684\u4e2d\u734e\u624d\u7d50\u675f\u9019\u4e00\u8f49\u3002<br>\u9023\u9396\u500d\u6578\uff1a\u9019\u4e00\u8f49\u7b2c 3\uff5e4 \u6b21\u9023\u7dda\u734e\u91d1 ×2\u3001\u7b2c 5\uff5e7 \u6b21 ×3\u3001\u7b2c 8 \u6b21\u8d77 ×5\u3002<br>\u9001\u514d\u8cbb\u8f49\uff1a\u4e00\u8f49\u9023\u7dda 6 \u6b21\u4ee5\u4e0a\u9001 2 \u8f49\u300110 \u6b21\u4ee5\u4e0a\u9001 5 \u8f49\uff08\u4e0d\u6263\u6ce8\u984d\uff1b\u9001\u7684\u8f49\u6c92\u6709\u91d1\u5b57\u5854\u734e\u8207\u514d\u8cbb\u904a\u6232\uff09\u3002<br>'
      + '\u6bcf\u6b21\u4e0b\u6ce8\uff08\u542b\u6574\u6bb5\u514d\u8cbb\u904a\u6232\uff09\u6700\u591a\u8d0f ' + fmt(SG.CAP_X) + ' \u500d\u6ce8\u984d\u3002</div></details>';
    return h + '</div>';
  }
  function sgFinish() { sg.inFs = false; try { var gw = el('afk-gh-win'); if (gw) gw.classList.remove('fs'); } catch (e) {} if (sg.tell) { try { sg.tell(); } catch (e) {} sg.tell = null; } if (sg.res) sg.show = { grid: SG.lastGrid(sg.res), win: sg.res.got }; sg.ov = ''; sg.fsInfo = ''; sg.god = 'idle'; ui.busy = false; }
  function sgAnnounce(x, got, cur) {
    if (x < 500) return;
    try { var p = P(), nm = esc((p && p.name) || '\u5192\u96aa\u8005'); if (typeof W.logWorld === 'function') W.logWorld('<span class="wc-answer">\u26a1\u3010\u904a\u6232\u5ef3\u3011<b style="color:#fde047">' + nm + '</b> \u5728' + SG.NAME + '\u62c9\u5230<b style="color:#f59e0b">\u50b3\u8aaa\u5927\u734e</b>\uff1a' + fmt(Math.floor(x)) + ' \u500d\uff0c\u8d0f\u5f97 ' + esc(amtTxt(cur, got)) + '\uff01</span>'); } catch (e) {}
  }
  function sgRound(buy) {
    if (ui.busy || !SG) return false;
    var cur = ui.cur, lim = LIM.sg[cur]; if (!lim) { ui.msg = '\u9019\u53f0\u53ea\u6536\u9f8d\u4e4b\u947d\u77f3\u3001\u8840\u9f8d\u947d\u3002'; render(); return false; }
    if (buy && sg.ante) { ui.msg = '\u52a0\u500d\u4e0b\u6ce8\u958b\u8457\u6642\u4e0d\u80fd\u8cfc\u8cb7\u514d\u8cbb\u904a\u6232\u3002'; render(); return false; }
    var bet = sgBet(cur), cost = sgCost(cur, bet, buy);
    if (bet < lim[0] || bet > lim[1]) { ui.msg = '\u6ce8\u984d\u8d85\u51fa\u7bc4\u570d\u3002'; render(); return false; }
    if (balance(cur) < cost) { ui.msg = CURS[cur] + '\u4e0d\u5920\uff08\u9019\u4e00\u8f49\u8981 ' + fmt(cost) + '\uff09\u3002'; stopAuto(); render(); return false; }
    if (!debit(cur, cost)) { ui.msg = '\u6263\u6b3e\u5931\u6557\uff0c\u9019\u4e00\u8f49\u6c92\u6709\u958b\u3002'; stopAuto(); render(); return false; }
    ui.hold = { cur: cur, v: balance(cur) };
    var res = (SG_TESTQ.length ? SG_TESTQ.shift() : null) || SG.play(rng, { ante: sg.ante, buy: !!buy }), x = res.total / 100;
    var got = settle('sg', cur, cost, res.total * bet, x);
    res.got = got; res.bet = bet; res.cur = cur; sg.res = res;
    var told = false, tell = function () { if (!told) { told = true; sgAnnounce(x, got, cur); } };
    sg.tell = tell;
    var fin = function () {
      tell(); ui.busy = false; sg.fsInfo = res.fs ? '\u514d\u8cbb\u904a\u6232\u7d50\u675f\u30fb\u5171 ' + res.fs.length + ' \u8f49' : '';
      var t = tierOf(x / res.cost);   
      ui.msg = got > 0 ? (t ? '\ud83c\udf89 ' + t + '\uff01' : '') + '\u8d0f\u5f97 ' + amtTxt(cur, got) + '\uff08' + (Math.round(x * 100) / 100) + ' \u500d\uff09' + (res.capped ? '\u30fb\u5df2\u9054 ' + fmt(SG.CAP_X) + ' \u500d\u4e0a\u9650' : '') : '\u6c92\u6709\u4e2d\u734e\u3002';
      sg.ov = t ? '<b>' + t + '</b><span>' + esc(amtTxt(cur, got)) + '</span>' : ''; sg.ovBig = !!t;
      sg.god = t ? 'win' : 'idle'; sg.say = t ? '\u6c99\u66b4\u4e4b\u795e\u9ad8\u8209\u96d9\u624b\uff0c\u6c99\u66b4\u5728\u796d\u58c7\u5f8c\u65b9\u6372\u8d77\uff01' : (got > 0 ? '\u6c99\u66b4\u4e4b\u795e\u9ede\u4e86\u9ede\u982d\u3002' : '');
      sg.show = { grid: SG.lastGrid(res), win: got };
      render();
      if (t) later(function () { sg.ov = ''; sg.god = 'idle'; render(); }, ui.quick ? 900 : 1800);
      if (ui.auto) {
        if (x >= 100) { ui.msg += '\uff08\u8d0f\u5230 100 \u500d\u4ee5\u4e0a\uff0c\u81ea\u52d5\u505c\u4e0b\uff09'; stopAuto(); return render(); }
        if (res.fs) { ui.msg += '\uff08\u9032\u4e86\u514d\u8cbb\u904a\u6232\uff0c\u81ea\u52d5\u505c\u4e0b\uff09'; stopAuto(); return render(); }
        if (--ui.autoLeft <= 0) { stopAuto(); return render(); }
        later(function () { if (ui.auto) sgRound(false); }, t ? 1900 : (ui.quick ? 250 : 600));
      }
    };
    var anyWin = res.total > 0, qk = ui.quick ? 0.35 : 1;   
    if (ui.quick && !anyWin) { fin(); return true; }
    ui.busy = true; ui.msg = ''; sg.ov = ''; sg.fsInfo = ''; sg.say = buy ? '\u4f60\u737b\u4e0a\u4f9b\u54c1\uff0c\u6c99\u66b4\u4e4b\u795e\u775c\u958b\u4e86\u773c\u775b\u3002' : '';
    var seq = [], sumv = function (a) { return a.reduce(function (s, v) { return s + v; }, 0); };
    var addSpin = function (sp, info, payTxt) {
      sp.steps.forEach(function (st, i) {
        seq.push({ grid: st.grid, drop: true, info: info, win: payTxt(i, false), wait: 380 });
        if (st.wins.length) { var hs = {}; st.wins.forEach(function (w) { hs[w.sym] = 1; }); seq.push({ grid: st.grid, hit: hs, info: (info ? info + '\u30fb' : '') + st.chain + ' \u9023\u7dda' + (st.cx > 1 ? '\u30fb\u734e\u91d1 ×' + st.cx : ''), win: payTxt(i, true), wait: 520 }); }
      });
    };
    var acc = function (sp, upto, hitNow) { var s = 0; for (var i = 0; i <= upto && i < sp.steps.length; i++) if (i < upto || hitNow) sp.steps[i].wins.forEach(function (w) { s += w.pay100; }); return s; };
    var lastOf = function (sp) { return sp.steps[sp.steps.length - 1].grid; };
    addSpin(res.base, '', function (i, hn) { return Math.floor(acc(res.base, i, hn) * bet / 100); });
    if (res.base.mults.length && res.base.pay100 > 0) seq.push({ grid: lastOf(res.base), info: '\u500d\u6578\u7403 ×' + fmt(sumv(res.base.mults)), win: Math.floor(res.baseWin * bet / 100), wait: 900, god: 'cast', say: '\u6c99\u66b4\u4e4b\u795e\u8209\u8d77\u6b0a\u6756\uff0c\u96f7\u5149\u6253\u9032\u500d\u6578\u7403\uff01' });
    
    var giftRun = res.baseWin;
    if (res.gift) {
      seq.push({ grid: lastOf(res.base), info: res.base.nWin + ' \u9023\u7dda\uff01\u9001 ' + (res.base.nWin >= 10 ? 5 : 2) + ' \u6b21\u514d\u8cbb\u8f49', ov: '<b>' + res.base.nWin + ' \u9023\u7dda</b><span>\u9001 ' + (res.base.nWin >= 10 ? 5 : 2) + ' \u6b21\u514d\u8cbb\u8f49</span>', win: Math.floor(giftRun * bet / 100), wait: 1100, god: 'win', say: '\u6c99\u66b4\u4e4b\u795e\u7b11\u4e86\uff1a\u518d\u4f86\uff01' });
      res.gift.forEach(function (gf, k) {
        var info = '\u9001\u7684\u514d\u8cbb\u8f49 \u7b2c ' + (k + 1) + '\uff0f' + res.gift.length + ' \u8f49' + (gf.more ? '\u30fb\u518d\u9001 ' + gf.more + ' \u8f49\uff01' : ''), b0 = giftRun;
        addSpin(gf.spin, info, function (i2, hn) { return Math.floor((b0 + acc(gf.spin, i2, hn)) * bet / 100); });
        giftRun += gf.pay;
        if (gf.pay > 0 && gf.spin.mults.length) seq.push({ grid: lastOf(gf.spin), info: info + '\u30fb\u500d\u6578\u7403 ×' + fmt(sumv(gf.spin.mults)), win: Math.floor(giftRun * bet / 100), wait: 700, god: 'cast' });
      });
    }
    if (res.fs) {
      seq.push({ grid: lastOf(res.base), info: '\u26a1 ' + res.base.scat + ' \u500b\u91d1\u5b57\u5854\uff01', ov: '<b>\u514d\u8cbb\u904a\u6232</b><span>15 \u8f49</span>', win: Math.floor((res.baseWin + res.scatWin) * bet / 100), wait: 1500, god: 'win', say: '\u6c99\u66b4\u964d\u81e8\uff01', fs: true });
      var fsFrom = seq.length;
      var run = giftRun + res.scatWin;
      res.fs.forEach(function (f, k) {
        var info = '\u514d\u8cbb\u904a\u6232 \u7b2c ' + (k + 1) + ' \u8f49\u30fb\u5269 ' + f.left + '\u30fb\u7e3d\u500d\u6578 ×' + fmt(f.totMult || 0) + (f.add ? '\u30fb\uff0b5 \u8f49\uff01' : '');
        var base = run;
        addSpin(f.spin, info, function (i, hn) { return Math.floor((base + acc(f.spin, i, hn)) * bet / 100); });
        run += f.pay;
        if (f.pay > 0 && f.spin.mults.length) seq.push({ grid: lastOf(f.spin), info: info, win: Math.floor(run * bet / 100), wait: 700, god: 'cast', say: '\u96f7\u5149\u843d\u4e0b\uff1a\u7e3d\u500d\u6578 ×' + fmt(f.totMult) });
      });
    }
    if (res.fs) for (var q = fsFrom; q < seq.length; q++) seq[q].fs = true;
    var i = 0;
    var tick = function () {
      if (i >= seq.length) { sg.inFs = false; return fin(); }
      var s = seq[i++]; sg.inFs = !!s.fs; sg.show = { grid: s.grid, hit: s.hit, drop: s.drop, win: s.win }; sg.fsInfo = s.info || ''; sg.ov = s.ov || ''; sg.ovBig = !!s.ov;
      sg.god = s.god || 'idle'; if (s.say) sg.say = s.say;
      render(); later(tick, Math.max(80, Math.round(s.wait * qk)));
    };
    tick();
    return true;
  }

  
  var my = { bets: [0, 0, 0, 0, 0, 0, 0, 0, 0], last: null, pos: 0, on: -1, lit: [], ev: '', dig: '', knF: 0, slF: 0, slKind: 'idle', anim: null };
  var KN = 'assets/classanim/' + encodeURIComponent('\u7537\u9a0e\u58ebd6') + '/', SL = 'assets/anim/' + encodeURIComponent('\u8c61\u7259\u5854\u679c\u51cd\u602a') + '/';
  var KN_ATK = 7;
  var fr = function (base, kind, i) { return base + kind + '_' + i + (i === 0 ? '.png' : '.webp'); };
  function maryUnit(cur) { return MARY_UNIT[cur]; }
  function maryPts(bets) { return bets.reduce(function (a, b) { return a + b; }, 0); }
  function maryPend() { var d = hallData(); return d && d.mary && d.mary.win > 0 ? d.mary : null; }
  function jpGet(cur) {
    if (cur === 'dia') { var v = Number(LS('afk_gh_jp_dia')); return v > 0 ? v : JP_SEED.dia * 100; }
    var d = hallData(); if (!d) return JP_SEED[cur] * 100; d.jp = d.jp || {}; return d.jp[cur] > 0 ? d.jp[cur] : JP_SEED[cur] * 100;
  }
  function jpSet(cur, v100) { if (cur === 'dia') LS('afk_gh_jp_dia', String(v100)); else { var d = hallData(); if (d) { d.jp = d.jp || {}; d.jp[cur] = v100; } } }
  
  
  function maryCollect(quiet, part) {
    var m = maryPend(); if (!m) return 0;
    var cur = m.cur, unit = maryUnit(cur), amt = m.win;
    if (part === 'half') { amt = Math.floor(m.win / unit / 2) * unit; if (amt <= 0 || amt >= m.win) amt = m.win; }
    if (!credit(cur, amt)) return 0;
    m.got = (m.got || 0) + amt;
    try { if (cur === 'dia' && (m.got) > 10000000 && typeof W.__afkPet3DreamWin === 'function') W.__afkPet3DreamWin('mary', m.got); } catch (e) {}
    var all = amt >= m.win;
    statAdd('mary', cur, 0, amt, all && m.cost ? m.got / m.cost : 0, false);
    var d = hallData();
    if (all) d.mary = null; else m.win -= amt;
    safeSave();
    if (!quiet) ui.msg = '\u6536\u5206 ' + amtTxt(cur, amt) + '\u3002' + (all ? '' : '\u5269\u4e0b ' + fmt(Math.floor(m.win / unit)) + ' \u5206\u7559\u5728 WIN\uff0c\u53ef\u4ee5\u7e7c\u7e8c\u6bd4\u500d\u6216\u6536\u5206\u3002');
    return amt;
  }
  function renderMary() {
    var cur = ui.cur, unit = maryUnit(cur), pend = maryPend(), I = art();
    if (pend && pend.cur !== cur) cur = ui.cur = pend.cur;
    var credit_ = Math.floor(shownBal(cur) / unit), win = pend ? Math.floor(pend.win / unit) : 0;
    if (ui.busy && my.showWin != null) win = my.showWin;
    var h = head('\ud83c\udf52 ' + MARY_NAME, '1 \u5206\uff1d' + fmt(unit) + (cur === 'gold' ? ' \u91d1\u5e63' : ' \u9846'), true) + '<div class="gh-body">';
    h += curBar('mary');
    h += '<div class="my-led"><div><small>WIN</small><b>' + String(win).padStart(6, '0').slice(-8) + '</b></div><div><small>CREDIT</small><b>' + String(credit_).padStart(6, '0').slice(-8) + '</b></div></div>';
    
    var pos = function (i) { if (i <= 6) return [1, i + 1]; if (i <= 11) return [i - 5, 7]; if (i <= 18) return [7, 7 - (i - 12)]; return [7 - (i - 18), 1]; };
    h += '<div class="my-board">';
    for (var i = 0; i < 24; i++) {
      var c = RING[i], rc = pos(i), cls = 'my-cell' + (my.on === i ? ' on' : '') + (my.lit.indexOf(i) >= 0 ? ' lit' : '') + (my.fl && my.fl[i] ? ' fl' : '');
      if (c === 'O') h += '<div class="' + cls + ' once" style="grid-row:' + rc[0] + ';grid-column:' + rc[1] + '">ONCE<br>MORE</div>';
      else h += '<div class="' + cls + (c[1] ? ' sm' : '') + '" style="grid-row:' + rc[0] + ';grid-column:' + rc[1] + '"><img alt="' + MF[c[0]].n + '" src="' + I[MF[c[0]].k] + '">' + (c[1] ? '<i>×3</i>' : '') + '</div>';
    }
    var jp = Math.floor(jpGet(cur) / 100);
    h += '<div class="my-center"><div class="my-jp"><b>JP</b><span>' + fmt(jp) + '</span></div>'
      + '<img class="my-kn" alt="" src="' + fr(KN, my.knAtk ? 'sword2_attack' : 'sword2_idle', my.knF) + '">'
      + (my.slKind !== 'gone' ? '<img class="my-sl" alt="" src="' + fr(SL, my.slKind, my.slF) + '">' : '')
      + (my.dig !== '' ? '<div class="my-dig">' + my.dig + '</div>' : '')
      + (my.ev ? '<div class="my-ev">' + esc(my.ev) + '</div>' : '') + '</div>';
    h += '</div>';
    
    h += '<div class="my-pay">' + MF.map(function (f, i) { return '<div><small>' + f.odds + '</small><img alt="" src="' + I[f.k] + '"><b>' + String(my.bets[i]).padStart(2, '0') + '</b></div>'; }).join('') + '</div>';
    var lock = ui.busy || !!pend || !!ui.auto;
    h += '<div class="my-keys">' + MF.map(function (f, i) { return '<button type="button" data-gh="mb:' + i + '" aria-label="\u62bc' + f.n + '"' + (lock ? ' disabled' : '') + '><img alt="" src="' + I[f.k] + '"></button>'; }).join('') + '</div>';
    var dbl = pend && !ui.busy && !ui.auto && (pend.n || 0) < DBL_MAX;
    h += '<div class="my-ctl">'
      + '<button type="button" class="out" data-gh="home">\u96e2\u958b</button>'
      + '<button type="button" data-gh="mcol"' + (pend && !ui.busy ? '' : ' disabled') + '>WIN\u2192<br>CREDIT</button>'
      + '<button type="button" data-gh="mcolh"' + (pend && !ui.busy && Math.floor(pend.win / unit) >= 2 ? '' : ' disabled') + '>\u6536\u4e00\u534a</button>'
      + '<button type="button" data-gh="mdbl:s"' + (dbl ? '' : ' disabled') + '>\u6bd4\u500d<br>\u5c0f 1-4</button>'
      + '<button type="button" data-gh="mdbl:b"' + (dbl ? '' : ' disabled') + '>\u6bd4\u500d<br>\u5927 6-9</button>'
      + (ui.auto ? '<button type="button" class="out" data-gh="stop">\u505c\u6b62<br>' + ui.autoLeft + '</button>' : '<button type="button" class="go" data-gh="mgo"' + (ui.busy ? ' disabled' : '') + '>\u958b\u59cb</button>')
      + '</div>';
    h += '<div class="gh-msg" id="gh-msg">' + esc(ui.msg || (pend ? '\u8d0f\u5206 ' + fmt(Math.floor(pend.win / unit)) + ' \u5206\uff1a\u53ef\u4ee5\u6bd4\u500d\uff08\u731c\u5c0f 1-4\uff0f\u5927 6-9\uff0c\u958b 5 \u838a\u5bb6\u901a\u6bba\uff09\uff0c\u6216\u6309 WIN\u2192CREDIT \u6536\u5206\u3002' : '\u9ede\u4e0b\u9762\u7684\u6c34\u679c\u62bc\u5206\uff08\u6bcf\u7a2e 0\uff5e99 \u5206\uff09\uff0c\u6309\u300c\u958b\u59cb\u300d\u30029 \u7a2e\u5168\u62bc\u3001\u5927 BAR \u4eae\u8d77\u6642\u958b\u51fa 777 \u5c31\u4e2d JP\u3002')) + '</div>';
    var tot = maryPts(my.bets);
    h += '<div class="gh-sm">\u9019\u5c40\u62bc ' + tot + ' \u5206\uff1d' + esc(amtTxt(cur, tot * unit)) + '</div>';
    h += '<div class="gh-btns"><button type="button" data-gh="mall"' + (lock ? ' disabled' : '') + '>\u5168\u62bc +1</button><button type="button" data-gh="mclr"' + (lock ? ' disabled' : '') + '>\u6e05\u9664</button><button type="button" data-gh="mre"' + (lock || !my.last ? ' disabled' : '') + '>\u91cd\u8907\u4e0a\u4e00\u5c40</button>'
      + '<button type="button" data-gh="mauto:10"' + (lock ? ' disabled' : '') + '>\u81ea\u52d5 10</button><button type="button" data-gh="mauto:25"' + (lock ? ' disabled' : '') + '>25</button><button type="button" data-gh="mauto:50"' + (lock ? ' disabled' : '') + '>50</button></div>';
    h += '<div style="margin-top:6px"><label class="gh-tog"><input type="checkbox" data-gh="quick"' + (ui.quick ? ' checked' : '') + '> \u5feb\u901f\uff08\u7e2e\u77ed\u8dd1\u71c8\uff09</label></div>';
    h += '<details style="margin-top:6px"><summary class="gh-sm" style="cursor:pointer">\u898f\u5247</summary><div class="gh-sm" style="line-height:1.6">'
      + '\u71c8\u505c\u5728\u54ea\u4e00\u683c\uff0c\u5c31\u8ce0\u90a3\u7a2e\u6c34\u679c\u62bc\u7684\u5206\u6578 × \u8ce0\u7387\uff1b\u756b\u5c0f\u4e00\u865f\u3001\u6a19 ×3 \u7684\u683c\u5b50\u56fa\u5b9a\u8ce0 3 \u500d\u3002<br>'
      + 'ONCE MORE\uff1a\u96a8\u6a5f\u9001\u71c8\u2014\u2014\u518d\u9001\u4e00\u71c8\u3001\u9001 2\uff5e4 \u71c8\u3001\u958b\u706b\u8eca\uff08\u5f8c\u9762 3\uff5e7 \u683c\u4e00\u8d77\u4eae\uff09\u3001\u5c0f\u4e09\u5143\uff08\u67f3\u4e01\u3001\u6ab8\u6aac\u3001\u9234\u943a\uff09\u3001\u5927\u4e09\u5143\uff08\u897f\u74dc\u3001\u661f\u661f\u300177\uff09\u3001\u5927\u56db\u559c\uff084 \u500b\u860b\u679c\uff09\uff0c\u4e5f\u53ef\u80fd\u69d3\u9f9c\u3002<br>'
      + 'JP\uff1a\u6bcf\u5c40\u62bc\u6ce8\u7684 1.5% \u9032\u734e\u6c60\uff1b9 \u7a2e\u5168\u62bc\u3001\u800c\u4e14\u5927 BAR \u90a3\u683c\u4eae\u8d77\u6642\uff0c\u4e2d\u9593\u6703\u8df3\u4e00\u7d44 000\uff5e999 \u7684\u865f\u78bc\uff0c\u958b\u51fa 777 \u5c31\u6574\u6c60\u7d66\u4f60\uff08\u4e0d\u80fd\u6bd4\u500d\uff09\u3002<br>'
      + '\u6bd4\u500d\uff1a\u958b 1\uff5e9\uff0c\u731c\u4e2d\u5c0f\uff081\uff5e4\uff09\u6216\u5927\uff086\uff5e9\uff09\u8d0f\u5206\u7ffb\u500d\uff0c\u731c\u932f\u6216\u958b 5 \u6b78\u96f6\uff1b\u6700\u591a\u6bd4 ' + DBL_MAX + ' \u6b21\u3002\u6bd4\u4e4b\u524d\u53ef\u4ee5\u5148\u6309\u300c\u6536\u4e00\u534a\u300d\u628a\u4e00\u534a\u6536\u9032\u4f86\uff0c\u53ea\u62ff\u5269\u4e0b\u7684\u53bb\u6bd4\u3002<br>\u4e2d\u738b\u724c\uff08\u5927\u683c BAR\u300177\u3001\u661f\u661f\uff09\u6216\u982d\u734e\uff08JP\uff09\u6642\u6703\u8df3\u71c8\u3002</div></details>';
    return h + '</div>';
  }
  function maryAnimSprites(kind) {   
    var kt = 0, st = 0;
    my.knAtk = true; my.knF = 0; my.slKind = kind === 'big' ? 'death' : 'hurt'; my.slF = 0;
    var n = kind === 'big' ? 11 : 2;
    var step = function () {
      if (my.knF < KN_ATK - 1) my.knF++; else { my.knAtk = false; my.knF = 0; }
      if (my.slF < n - 1) my.slF++; else if (my.slKind === 'death') my.slKind = 'gone';
      render();
      if (++kt < 12) later(step, 90); else { my.slKind = 'idle'; my.slF = 0; my.knAtk = false; my.knF = 0; render(); }
    };
    later(step, 90);
  }
  function maryRound() {
    if (ui.busy) return false;
    if (maryPend()) { ui.msg = '\u5148\u6536\u5206\u6216\u6bd4\u500d\u3002'; render(); return false; }
    var cur = ui.cur, unit = maryUnit(cur), pts = maryPts(my.bets), cost = pts * unit, lim = LIM.mary[cur];
    if (!pts) { ui.msg = '\u5148\u62bc\u5206\u3002'; stopAuto(); render(); return false; }
    if (cost < lim[0]) { ui.msg = '\u9019\u5c40\u81f3\u5c11\u8981\u62bc ' + fmt(Math.ceil(lim[0] / unit)) + ' \u5206\uff08' + amtTxt(cur, lim[0]) + '\uff09\u3002'; stopAuto(); render(); return false; }
    if (cost > lim[1]) { ui.msg = '\u9019\u5c40\u6700\u591a\u62bc ' + fmt(Math.floor(lim[1] / unit)) + ' \u5206\uff08' + amtTxt(cur, lim[1]) + '\uff09\u3002'; stopAuto(); render(); return false; }
    if (balance(cur) < cost) { ui.msg = CURS[cur] + '\u4e0d\u5920\uff08\u9019\u5c40\u8981 ' + fmt(cost) + '\uff09\u3002'; stopAuto(); render(); return false; }
    if (!debit(cur, cost)) { ui.msg = '\u6263\u6b3e\u5931\u6557\uff0c\u9019\u5c40\u6c92\u6709\u958b\u3002'; stopAuto(); render(); return false; }
    ui.hold = { cur: cur, v: balance(cur) };
    var bets = my.bets.slice(), r = maryPlay(rng, bets), winAmt = r.pts * unit, jpAmt = 0;
    
    var pool = jpGet(cur) + cost * JP_RATE / 100;
    if (r.jp) { jpAmt = Math.floor(pool / 100); pool = JP_SEED[cur] * 100 + (pool - jpAmt * 100); }
    jpSet(cur, pool);
    settle('mary', cur, cost, jpAmt * 100, null);
    var d = hallData();
    if (winAmt > 0) d.mary = { cur: cur, win: winAmt, base: winAmt, cost: cost, n: 0 };
    safeSave();
    if (ui.auto && winAmt > 0) maryCollect(true);
    my.last = bets; ui.msg = '';
    var evName = r.ev ? (MEV.filter(function (x) { return x[0] === r.ev; })[0] || [0, 0, ''])[2] : '';
    
    var trump = r.lit.some(function (i) { var c = RING[i]; return c !== 'O' && !c[1] && c[0] <= 2 && bets[c[0]] > 0; });
    var fin = function () {
      if (!fin.shown && (r.jp || trump)) {
        fin.shown = true; ui.busy = true;
        var laps = r.jp ? 4 : 2, flashes = r.jp ? 12 : 6, k = 0, keepLit = my.lit.slice(), start = my.pos || 0;
        my.ev = r.jp ? '\ud83c\udfb0 \u982d\u734e JP\uff01' : '\ud83d\udc51 \u738b\u724c\uff01';
        var chase = function () {
          my.on = (start + k) % 24; my.fl = {}; for (var q = 0; q < 4; q++) my.fl[(start + k - q * 6 + 240) % 24] = 1;
          render();
          if (++k < laps * 24) later(chase, r.jp ? 28 : 36); else { k = 0; my.on = -1; later(flash, 60); }
        };
        var flash = function () {
          my.fl = {}; for (var q = 0; q < 24; q++) if ((q + k) % 2 === 0) my.fl[q] = 1;
          my.lit = k % 2 ? keepLit.slice() : [];
          render();
          if (++k < flashes) later(flash, 150); else { my.fl = null; my.lit = keepLit; fin(); }
        };
        chase();
        return;
      }
      ui.busy = false; my.showWin = null; my.ev = ''; my.on = -1; my.fl = null;
      var big = r.jp || r.pts >= pts * 20;
      if (r.jp) { ui.msg = '\ud83c\udfb0 JP\uff01\u62ff\u8d70\u6574\u500b\u734e\u6c60 ' + amtTxt(cur, jpAmt) + '\uff01' + (winAmt ? '\u53e6\u5916\u8d0f\u5206 ' + fmt(r.pts) + ' \u5206\u3002' : ''); announceJp(cur, jpAmt); }
      else if (winAmt > 0) ui.msg = (evName && r.ev !== 'none' ? evName + '\uff01' : '') + '\u8d0f\u5206 ' + fmt(r.pts) + ' \u5206\uff08' + amtTxt(cur, winAmt) + '\uff09' + (ui.auto ? '\uff0c\u5df2\u6536\u5206\u3002' : '\uff1a\u53ef\u4ee5\u6bd4\u500d\u6216\u6536\u5206\u3002');
      else ui.msg = r.ev === 'none' ? 'ONCE MORE\u2026\u2026\u69d3\u9f9c\u3002' : '\u6c92\u4e2d\u3002';
      if (r.jpNum != null && !r.jp) ui.msg += '\uff08JP \u865f\u78bc\u958b\u51fa ' + String(r.jpNum).padStart(3, '0') + '\uff0c\u5dee\u4e00\u9ede\uff09';
      if (winAmt > 0 || r.jp) maryAnimSprites(big ? 'big' : 'hit');
      render();
      if (ui.auto) {
        if (r.jp || (r.ev && r.ev !== 'none' && r.ev !== 're1')) { ui.msg += '\uff08\u4e2d\u4e86\u5927\u734e\uff0c\u81ea\u52d5\u505c\u4e0b\uff09'; stopAuto(); return render(); }
        if (--ui.autoLeft <= 0) { stopAuto(); return render(); }
        later(function () { if (ui.auto) maryRound(); }, ui.quick ? 300 : 900);
      }
    };
    my.lit = []; my.ev = ''; my.dig = '';
    if (ui.quick) { my.on = r.main; my.lit = r.lit.slice(); my.pos = r.main; fin(); return true; }
    ui.busy = true; my.showWin = 0;
    
    var path = function (from, to, laps) { var n = laps * 24 + ((to - from + 24) % 24), a = []; for (var k = 1; k <= n; k++) a.push((from + k) % 24); return a; };
    var seq = [], main = path(my.pos, r.main, 2);
    main.forEach(function (c, k) { var t = k / main.length; seq.push({ on: c, wait: 30 + Math.round(220 * t * t * t) }); });
    seq.push({ lit: r.main, wait: 350 });
    if (r.ev) {
      seq.push({ ev: evName, wait: 900 });
      var at = r.main;
      if (r.ev === 're1' || r.ev === 'reN') r.extra.forEach(function (c) { var pa = path(at, c, 1); pa.forEach(function (x, k) { var t = k / pa.length; seq.push({ on: x, wait: 25 + Math.round(160 * t * t * t) }); }); seq.push({ lit: c, wait: 300 }); at = c; });
      else if (r.ev === 'train') r.extra.forEach(function (c) { seq.push({ on: c, lit: c, wait: 220 }); });
      else r.extra.forEach(function (c) { seq.push({ lit: c, wait: 260 }); });
      seq.push({ ev: '', wait: 10 });
    }
    if (r.jpNum != null) {
      seq.push({ ev: 'JP \u865f\u78bc', wait: 700 });
      for (var q = 0; q < 14; q++) seq.push({ dig: String(Math.floor(Math.random() * 1000)).padStart(3, '0'), wait: 60 + q * 10 });
      seq.push({ dig: String(r.jpNum).padStart(3, '0'), ev: r.jp ? 'JP\uff01777\uff01' : '\u6c92\u958b\u5230 777', wait: 1300 });
      seq.push({ ev: '', dig: '', wait: 10 });
    }
    var shown = 0;
    var tick = function () {
      var x = seq.shift(); if (!x) { my.pos = r.lit[r.lit.length - 1]; if (r.ev === 'train' || MEV_CELLS[r.ev]) my.pos = r.main; return fin(); }
      if (x.on != null) my.on = x.on;
      if (x.lit != null) { if (RING[x.lit] !== 'O') { my.lit.push(x.lit); shown += cellPay(x.lit, bets); my.showWin = shown; } else my.lit.push(x.lit); }
      if (x.ev != null) my.ev = x.ev;
      if (x.dig != null) my.dig = x.dig;
      render(); later(tick, x.wait);
    };
    tick();
    return true;
  }
  function announceJp(cur, amt) {
    try { var p = P(), nm = esc((p && p.name) || '\u5192\u96aa\u8005'); if (typeof W.logWorld === 'function') W.logWorld('<span class="wc-answer">\ud83c\udf52\u3010\u904a\u6232\u5ef3\u3011<b style="color:#fde047">' + nm + '</b> \u5728' + MARY_NAME + '\u4e2d\u4e86 <b style="color:#ef4444">JP</b>\uff0c\u62ff\u8d70 ' + esc(amtTxt(cur, amt)) + '\uff01</span>'); } catch (e) {}
  }
  function maryDouble(side) {
    var m = maryPend(); if (!m || ui.busy || (m.n || 0) >= DBL_MAX) return;
    var dg = 1 + Math.floor(rng() * 9), ok = side === 's' ? dg <= 4 : dg >= 6;
    var unit = maryUnit(m.cur), cap = LIM.mary[m.cur][1] * 100;
    
    var before = m.win;
    if (ok) { m.win *= 2; m.n = (m.n || 0) + 1; } else { statAdd('mary', m.cur, 0, 0, 0, false); hallData().mary = null; }
    if (ok && (m.n >= DBL_MAX || m.win >= cap)) { safeSave(); } else safeSave();
    var fin = function () {
      ui.busy = false; my.showWin = null;
      if (ok) {
        ui.msg = '\u958b ' + dg + '\uff0c\u731c\u4e2d\uff01\u8d0f\u5206\u7ffb\u500d\u6210 ' + fmt(Math.floor(m.win / unit)) + ' \u5206\u3002';
        if (m.n >= DBL_MAX || m.win >= cap) { var got = maryCollect(true); ui.msg += '\u5df2\u7d93\u6bd4\u5230\u4e0a\u9650\uff0c\u81ea\u52d5\u6536\u5206 ' + amtTxt(m.cur, got) + '\u3002'; }
        maryAnimSprites(m.n >= 3 ? 'big' : 'hit');
      } else ui.msg = '\u958b ' + dg + (dg === 5 ? '\uff0c\u838a\u5bb6\u901a\u6bba' : '\uff0c\u731c\u932f\u4e86') + '\u2026\u2026\u8d0f\u5206\u6b78\u96f6\u3002';
      render();
    };
    if (ui.quick) { my.dig = String(dg); fin(); return; }
    ui.busy = true; my.showWin = Math.floor(before / unit); var k = 0;
    var spin = function () { my.dig = String(1 + Math.floor(Math.random() * 9)); render(); if (++k < 12) later(spin, 60 + k * 8); else { my.dig = String(dg); render(); later(fin, 400); } };
    spin();
  }
  function onClick(ev) {
    var t = ev.target.closest('[data-gh]'); if (!t || t.disabled) return;
    var a = t.getAttribute('data-gh'), p = a.split(':');
    if (a === 'close') return close();
    if (a === 'min') return toBall();
    if (a === 'home') { if (ui.busy) { stopAnims(); if (ui.view === 'sg') sgFinish(); else finishShow(); ui.busy = false; } stopAuto(); return go('home'); }
    if (a === 'quick') { ui.quick = !!t.checked; LS('afk_gh_quick', ui.quick ? '1' : '0'); return; }
    if (a === 'poker') { close(); try { if (W.__afkPoker.table && W.__afkPoker.table()) W.__afkPoker.openWin(); else W.__afkPoker.openLobby(); } catch (e) {} return; }   
    if (a === 'fish') { close(); try { W.__afkFish.open(); } catch (e) { console.warn(e); } return; }
    if (a === 'dog') { close(); toCenter(); try { W.openRaceWindow(); } catch (e) {} return; }
    if (p[0] === 'arcade' && W.LineageArcadeEntry) return W.LineageArcadeEntry.open(p[1]);
    if (p[0] === 'go') return go(p[1]);
    if (ui.busy && a !== 'stop') return;
    if (p[0] === 'cur') { if (ui.auto) return; maryCollect(true); ui.cur = p[1]; LS('afk_gh_cur', ui.cur); bac.bets = {}; ui.msg = ''; return render(); }
    if (a === 'stop') { stopAuto(); return render(); }
    
    if (p[0] === 'chip') { bac.chip[ui.cur] = Number(p[1]); return render(); }
    if (p[0] === 'bet') return bacAdd(p[1]);
    if (a === 'clear') { bac.bets = {}; ui.msg = ''; return render(); }
    if (a === 'dbl') { var tot = betTotal(bac.bets), lim = LIM.bac[ui.cur]; if (tot * 2 > lim[1]) { ui.msg = '\u52a0\u500d\u5f8c\u8d85\u904e\u9019\u5c40\u4e0a\u9650 ' + fmt(lim[1]) + '\u3002'; return render(); } SPOTS.forEach(function (s) { if (bac.bets[s.id]) bac.bets[s.id] *= 2; }); return render(); }
    if (a === 'rebet') { if (!bac.last) return; if (bac.last.cur !== ui.cur) { ui.msg = '\u4e0a\u4e00\u6ce8\u662f\u7528' + CURS[bac.last.cur] + '\u62bc\u7684\uff0c\u5148\u5207\u63db\u5e63\u5225\u3002'; return render(); } bac.bets = JSON.parse(JSON.stringify(bac.last.bets)); return render(); }
    if (a === 'deal') return bacDealRound(false);
    if (p[0] === 'du') return duelClick(p);
    if (p[0] === 'auto') {
      var tt = betTotal(bac.bets);
      if (!tt && bac.last && bac.last.cur === ui.cur) bac.bets = JSON.parse(JSON.stringify(bac.last.bets));
      if (!betTotal(bac.bets)) { ui.msg = '\u5148\u62bc\u597d\u4e00\u6ce8\uff0c\u81ea\u52d5\u6703\u4e00\u76f4\u7528\u540c\u4e00\u6ce8\u3002'; return render(); }
      ui.auto = 1; ui.autoLeft = Number(p[1]);
      if (!bacDealRound(true)) stopAuto();
      return;
    }
    
    if (p[0] === 'mb') { var mi = Number(p[1]); if (my.bets[mi] < MARY_MAXPT) my.bets[mi]++; ui.msg = ''; return render(); }
    if (a === 'mall') { for (var q = 0; q < 9; q++) if (my.bets[q] < MARY_MAXPT) my.bets[q]++; ui.msg = ''; return render(); }
    if (a === 'mclr') { my.bets = [0, 0, 0, 0, 0, 0, 0, 0, 0]; ui.msg = ''; return render(); }
    if (a === 'mre') { if (my.last) my.bets = my.last.slice(); return render(); }
    if (a === 'mgo') return maryRound();
    if (a === 'mcol') { maryCollect(false); return render(); }
    if (a === 'mcolh') { maryCollect(false, 'half'); return render(); }
    if (p[0] === 'mdbl') return maryDouble(p[1]);
    if (p[0] === 'mauto') { if (!maryPts(my.bets) && my.last) my.bets = my.last.slice(); ui.auto = 1; ui.autoLeft = Number(p[1]); if (!maryRound()) stopAuto(); return; }
    
    if (a === 'sgbet-' || a === 'sgbet+') { var sst = SG_STEPS[ui.cur] || SG_STEPS.dia, si = sst.indexOf(sgBet(ui.cur)); si = Math.max(0, Math.min(sst.length - 1, si + (a === 'sgbet+' ? 1 : -1))); sg.bet[ui.cur] = sst[si]; sg.askBuy = false; return render(); }
    if (a === 'sgante') { sg.ante = !!t.checked; LS('afk_gh_sg_ante', sg.ante ? '1' : '0'); sg.askBuy = false; return render(); }
    if (a === 'sgbuy') { return; }   
    if (a === 'sgbuy_old') { return; }   
    
    if (a === 'sgspin') { sg.askBuy = false; return sgRound(false); }
    if (p[0] === 'sgauto') { sg.askBuy = false; ui.auto = 1; ui.autoLeft = Number(p[1]); if (!sgRound(false)) stopAuto(); return; }
    
    if (a === 'bet-' || a === 'bet+') { var st = STEPS[ui.cur], i = st.indexOf(slBet(ui.cur)); i = Math.max(0, Math.min(st.length - 1, i + (a === 'bet+' ? 1 : -1))); sl.bet[ui.cur] = st[i]; return render(); }
    if (a === 'spin') return slotRound();
    if (p[0] === 'sauto') { ui.auto = 1; ui.autoLeft = Number(p[1]); if (!slotRound()) stopAuto(); return; }
  }

  
  W.__afkGameHall = {
    on: on, open: open, close: close, go: go, debit: debit, credit: credit, statAdd: statAdd, hallData: hallData, safeSave: safeSave, curReady: curReady, amtTxt: amtTxt, rng: rng, settle: settle, CURS: CURS, LIM: LIM, CHIPS: CHIPS, STEPS: STEPS, SPOTS: SPOTS, SYMS: SYMS, MV: MV, SCAT_PAY: SCAT_PAY,
    SLOT_NAME: SLOT_NAME, SLOT_CAP: SLOT_CAP, SG: SG, sg: sg, sgRound: sgRound, _sgTestQ: SG_TESTQ, LIM: LIM, DECKS: DECKS, CUT: CUT,
    newShoe: newShoe, bacDeal: bacDeal, bacReturn: bacReturn, bigRoad: bigRoad, slotSpin: slotSpin, slotPlay: slotPlay, settle: settle, balance: balance, art: art, _testQ: TESTQ, MF: MF, RING: RING, RING_P: RING_P, MEV: MEV, maryPlay: maryPlay, MARY_NAME: MARY_NAME, MARY_UNIT: MARY_UNIT, JP_SEED: JP_SEED, JP_WIN: JP_WIN, JP_RATE: JP_RATE, DBL_MAX: DBL_MAX, maryCollect: maryCollect
  };
  if (!on()) return;

  var navTries = 0;
  function injectNav() {
    if (!el('tab-automation')) return false;
    var old = ['m-afk-nav-poker', 'm-afk-nav-dograce']; old.forEach(function (id) { var b = el(id); if (b) b.style.display = 'none'; });
    if (el('m-afk-nav-gamehall')) return true;
    var row = el('m-afk-navrow');
    if (!row) {
      row = document.createElement('div'); row.id = 'm-afk-navrow'; row.className = 'bg-slate-800 p-3 rounded-lg border border-slate-700';
      row.innerHTML = '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">\ud83d\udd0c \u5916\u639b</div><div id="m-afk-navrow-btns" style="display:flex;gap:8px;flex-wrap:wrap;"></div>';
      el('tab-automation').appendChild(row);
    }
    var b = document.createElement('button');
    b.id = 'm-afk-nav-gamehall'; b.type = 'button';
    b.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500';
    b.style.width = '100%'; b.style.marginTop = '8px';
    b.textContent = '\ud83c\udfb0 \u904a\u6232\u5ef3';
    b.addEventListener('click', function () { open('home'); });
    row.appendChild(b);
    return true;
  }
  (function tryNav() { if (injectNav() && navTries > 6) return; if (++navTries < 40) setTimeout(tryNav, 500); })();   
  
  if (typeof W.loadGame === 'function' && !W.loadGame._afkGh) {
    var oLoad = W.loadGame;
    W.loadGame = function () { try { close(); } catch (e) {} var r = oLoad.apply(this, arguments); setTimeout(function () { try { maryCollect(true); } catch (e) {} }, 1200); return r; };
    W.loadGame._afkGh = true;
  }
  setTimeout(function () { try { if (P()) maryCollect(true); } catch (e) {} }, 3000);
  console.log('[AFK-gamehall] \u5df2\u555f\u7528\uff1a\u904a\u6232\u5ef3\uff08\u767e\u5bb6\u6a02\u3001' + SLOT_NAME + '\u3001' + MARY_NAME + '\uff09');
})();

}catch(e){try{console.error("[pack] afk-gamehall.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'fishing', name: '\u6d77\u97f3\u6df1\u6d77\u7375\u5834\uff08\u6355\u9b5a\u6a5f\uff09', group: '\u904a\u6232\u5167\u5bb9', def: true, seal: true,
    desc: '\u904a\u6232\u5ef3\u88e1\u7684\u6355\u9b5a\u6a5f\uff1a\u7528\u91d1\u5e63\u3001\u9f8d\u4e4b\u947d\u77f3\u6216\u8840\u9f8d\u947d\u5c04\u5929\u5802\u7684\u6c34\u4e2d\u602a\u7269\uff0c\u6709\u7279\u6b8a\u6b66\u5668\u3001Boss\uff08\u6cd5\u5229\u6602\u3001\u5e7d\u9748\u8239\u9577\u3001\u6d77\u8cca\u738b\u5fb7\u96f7\u514b\uff09\u8207 JP \u8f49\u76e4' });
  var on = function () { return !T || T.enabled('fishing'); };
  var NAME = '\u6d77\u97f3\u6df1\u6d77\u7375\u5834';
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var el = function (id) { return document.getElementById(id); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = function (n) { return Number(n || 0).toLocaleString(); };
  var fmtS = function (n) { n = Number(n || 0); if (n >= 1e8) return (Math.floor(n / 1e7) / 10) + '\u5104'; if (n >= 1e4) return (Math.floor(n / 1e3) / 10) + '\u842c'; return n.toLocaleString(); };
  var LS = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  var G = function () { return W.__afkGameHall; };

  
  var R0 = 0.85, JP_RATE = 0.015;   
  var CURS = { gold: '\u91d1\u5e63', dia: '\u9f8d\u4e4b\u947d\u77f3', blood: '\u8840\u9f8d\u947d' }, ICON = { gold: '\ud83d\udcb0', dia: '\ud83d\udc8e', blood: '\ud83e\ude78' };
  var LEVELS = { gold: [50000, 100000, 200000, 300000, 500000, 1000000], dia: [100, 200, 300, 500, 800, 1000], blood: [10, 20, 30, 50, 80, 100] };
  var BULLET_LOOK = [['#e2e8f0', 4], ['#7dd3fc', 5], ['#4ade80', 5], ['#facc15', 6], ['#f472b6', 6], ['#f97316', 7]];   
  var JP_SEED = { gold: 1000000, dia: 2000, blood: 200 };   
  var WHEEL = [['\u8ff7\u4f60', 0.05, 60], ['\u5c0f\u734e', 0.15, 25], ['\u5927\u734e', 0.40, 12], ['\u8d85\u7d1a JP', 1.00, 3]];
  var FIRE_MS = 200, BULLET_LIFE = 12000, BULLET_SPEED = 520, MAX_FISH = 100, MAX_BULLETS = 60, MAX_NPC_BULLETS = 40, FISH_TARGET = 65;
  
  var FISH = [
    { id: 'star', n: '\u6d77\u661f', img: '\u6d77\u661f', fr: 8, df: 8, m: [2, 2], sz: 38, sp: 55, w: 22 },
    { id: 'crab', n: '\u87f9\u4eba', img: '\u87f9\u4eba', fr: 6, df: 11, m: [3, 3], sz: 44, sp: 52, w: 18 },
    { id: 'croc', n: '\u9c77\u9b5a', img: '\u9c77\u9b5a', fr: 10, df: 8, m: [4, 4], sz: 40, sp: 60, w: 15 },
    { id: 'sailor', n: '\u6eba\u6b7b\u7684\u6c34\u624b', img: '\u6eba\u6b7b\u7684\u6c34\u624b', fr: 12, df: 12, m: [5, 5], sz: 52, sp: 48, w: 12 },
    { id: 'mermaid', n: '\u4eba\u9b5a', img: '\u4eba\u9b5a', fr: 10, df: 13, m: [8, 8], sz: 62, sp: 46, w: 8 },
    { id: 'lamia', n: '\u86c7\u5973', img: '\u86c7\u5973', fr: 14, df: 10, m: [10, 10], sz: 66, sp: 42, w: 6 },
    { id: 'spirit', n: '\u6c34\u5c6c\u6027\u7cbe\u9748', img: '\u6c34\u5c6c\u6027\u7cbe\u9748', sub: 'd2/', fr: 10, df: 10, m: [12, 12], sz: 56, sp: 50, w: 5 },
    { id: 'turtle', n: '\u9f8d\u9f9c', img: '\u9f8d\u9f9c', fr: 11, df: 8, m: [15, 15], sz: 66, sp: 36, w: 4 },
    { id: 'abyss', n: '\u6df1\u6df5\u6c34\u9748', img: '\u6df1\u6df5\u6c34\u9748', fr: 19, df: 16, m: [20, 20], sz: 76, sp: 40, w: 3 },
    { id: 'shark', n: '\u9bca\u9b5a', img: '\u9bca\u9b5a', fr: 8, df: 16, m: [25, 25], sz: 96, sp: 44, w: 2 },
    { id: 'gcroc', n: '\u5de8\u5927\u9c77\u9b5a', img: '\u5de8\u5927\u9c77\u9b5a', fr: 10, df: 8, m: [30, 30], sz: 82, sp: 34, w: 1.2 },
    { id: 'gturtle', n: '\u9ec3\u91d1\u9f8d\u9f9c', img: '\u9f8d\u9f9c', fr: 11, df: 8, m: [30, 30], sz: 84, sp: 32, w: 0.5, tint: 'rgba(255,200,40,.55)', glow: '#facc15' },
    { id: 'gshark', n: '\u9ec3\u91d1\u9bca\u9b5a', img: '\u9bca\u9b5a', fr: 8, df: 16, m: [40, 40], sz: 112, sp: 38, w: 0.3, tint: 'rgba(255,200,40,.55)', glow: '#facc15' },
    
    { id: 'bolt', n: '\u96f7\u96fb\u6c34\u7cbe\u9748', img: '\u5f37\u529b\u6c34\u5c6c\u6027\u7cbe\u9748', sub: 'd2/', fr: 10, df: 9, m: [15, 15], sz: 62, sp: 46, w: 0.45, sp2: 'bolt', badge: '\u26a1', glow: '#60a5fa' },
    { id: 'bomb', n: '\u70b8\u5f48\u87f9\u4eba', img: '\u87f9\u4eba', fr: 6, df: 11, m: [10, 10], sz: 54, sp: 46, w: 0.45, sp2: 'bomb', badge: '\ud83d\udca3', tint: 'rgba(255,40,40,.45)', glow: '#ef4444' },
    { id: 'laser', n: '\u96f7\u5c04\u6d77\u661f', img: '\u6d77\u661f', fr: 8, df: 8, m: [8, 8], sz: 48, sp: 50, w: 0.4, sp2: 'laser', badge: '\ud83d\udd2b', tint: 'rgba(170,80,255,.5)', glow: '#c084fc' },
    { id: 'drill', n: '\u947d\u982d\u9f8d\u9f9c', img: '\u9f8d\u9f9c', fr: 11, df: 8, m: [10, 10], sz: 70, sp: 36, w: 0.4, sp2: 'drill', badge: '\ud83c\udf00', tint: 'rgba(40,220,230,.5)', glow: '#22d3ee' },
    
    { id: 'ghost', n: '\u5e7d\u9748\u8239\u9577', img: '\u5e7d\u9748\u8239\u9577', fr: 12, df: 12, m: [20, 40], sz: 150, sp: 22, boss: 300, glow: '#a78bfa' },
    { id: 'drake', n: '\u6c89\u6c92\u7684\u6d77\u8cca\u738b \u5fb7\u96f7\u514b', img: '\u6c89\u6c92\u7684\u6d77\u8cca\u738b \u5fb7\u96f7\u514b', fr: 12, df: 12, m: [25, 50], sz: 160, sp: 20, boss: 480, glow: '#34d399' },
    { id: 'fafu', n: '\u6c34\u9f8d \u6cd5\u5229\u6602', img: '\u6cd5\u5229\u6602', fr: 16, df: 27, m: [40, 60], sz: 250, sp: 16, boss: 900, glow: '#38bdf8', jp: true }
  ];
  var FBY = {}; FISH.forEach(function (f) { FBY[f.id] = f; f.avg = (f.m[0] + f.m[1]) / 2; });
  var NORMAL = FISH.filter(function (f) { return !f.boss; }), NW = NORMAL.reduce(function (a, f) { return a + f.w; }, 0);
  var LASER_N = 6, DRILL_N = 8, BOMB_R = 110, BOLT_MAX = 8;

  
  var imgCache = {};
  function frameUrl(f, kind, i) { return 'assets/anim/' + encodeURIComponent(f.img) + '/' + (f.sub || '') + kind + '_' + i + (i === 0 ? '.png' : '.webp'); }
  function getImg(url) {
    var o = imgCache[url]; if (o) return o;
    o = imgCache[url] = { im: new Image(), ok: false, bb: null };
    o.im.onload = function () { o.ok = true; }; o.im.src = url;
    return o;
  }
  
  var bbCache = {};
  function bbox(f) {
    var k = f.img + (f.sub || ''); if (bbCache[k]) return bbCache[k];
    var o = getImg(frameUrl(f, 'idle', 0)); if (!o.ok) return null;
    var w = o.im.naturalWidth, h = o.im.naturalHeight, b = { x: 0, y: 0, w: w, h: h };
    try {
      var c = document.createElement('canvas'); c.width = w; c.height = h; var x = c.getContext('2d'); x.drawImage(o.im, 0, 0);
      var d = x.getImageData(0, 0, w, h).data, x0 = w, y0 = h, x1 = 0, y1 = 0;
      for (var yy = 0; yy < h; yy += 2) for (var xx = 0; xx < w; xx += 2) if (d[(yy * w + xx) * 4 + 3] > 40) { if (xx < x0) x0 = xx; if (yy < y0) y0 = yy; if (xx > x1) x1 = xx; if (yy > y1) y1 = yy; }
      if (x1 > x0 && y1 > y0) b = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    } catch (e) {}
    return (bbCache[k] = b);
  }
  var tintCache = {};
  function tinted(f, o, key) {
    if (!f.tint) return o.im;
    var t = tintCache[key]; if (t) return t;
    var c = document.createElement('canvas'); c.width = o.im.naturalWidth; c.height = o.im.naturalHeight;
    var x = c.getContext('2d'); x.drawImage(o.im, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = f.tint; x.fillRect(0, 0, c.width, c.height);
    return (tintCache[key] = c);
  }
  function preload() { FISH.forEach(function (f) { for (var i = 0; i < f.fr; i++) getImg(frameUrl(f, 'idle', i)); }); }

  
  var VW = 800, VH = 500;
  var st = null;
  function newState() {
    return { fish: [], bullets: [], fx: [], npc: [{ x: 110, top: 0, n: '\u963f\u5fb7' }, { x: 255, top: 0, n: '\u8309\u8389' }, { x: 545, top: 0, n: '\u8001\u5f7c\u5f97' }, { x: 690, top: 0, n: '\u5c0f\u7fe0' }, { x: 110, top: 1, n: '\u6d77\u97f3\u6f01\u592b \u5361\u6d1b' }, { x: 300, top: 1, n: '\u6f01\u5bb6\u5973 \u84ee' }, { x: 500, top: 1, n: '\u8001\u8239\u9577 \u845b\u96f7' }, { x: 690, top: 1, n: '\u5b78\u5f92 \u5c0f\u5947' }].map(function (n) { n.ang = n.top ? Math.PI / 2 : -Math.PI / 2; n.cd = Math.random() * 1500; return n; }), t: 0, nextSpawn: 0, nextWave: 60000,
      boss: { ghost: 120000, drake: 300000, fafu: 600000 }, aim: -Math.PI / 2, firing: false, lastShot: 0, auto: false, lock: null, lockMode: false,
      lv: 0, cur: 'gold', won: 0, spent: 0, uid: 1, wheel: null, weapon: null, msg: '', dirty: 0 };
  }
  function hall() { var g = G(); return g && g.hallData ? g.hallData() : null; }
  function balance(cur) { var g = G(); return g ? g.balance(cur) : 0; }
  function bet() { return LEVELS[st.cur][st.lv]; }
  function jpGet(cur) {
    if (cur === 'dia') { var v = Number(LS('afk_fish_jp_dia')); return v > 0 ? v : JP_SEED.dia * 100; }
    var d = hall(); if (!d) return JP_SEED[cur] * 100; d.fjp = d.fjp || {}; return d.fjp[cur] > 0 ? d.fjp[cur] : JP_SEED[cur] * 100;
  }
  function jpSet(cur, v) { if (cur === 'dia') LS('afk_fish_jp_dia', String(Math.floor(v))); else { var d = hall(); if (d) { d.fjp = d.fjp || {}; d.fjp[cur] = Math.floor(v); } } }
  function weapons() { var d = hall(); if (!d) return []; if (!Array.isArray(d.fishW)) d.fishW = []; return d.fishW; }
  var saveT = 0;
  function markSave(now) { st.dirty = 1; if (!saveT) saveT = setTimeout(flushSave, 2000); if (now) flushSave(); }
  function flushSave() { if (saveT) { clearTimeout(saveT); saveT = 0; } if (st && st.dirty) { st.dirty = 0; var g = G(); if (g) g.safeSave(); } }
  function pay(cur, amount100, multX) {   
    var g = G(); if (!g) return 0;
    var got = g.settle('fish', cur, 0, amount100, multX, { noRound: true, noSave: true });
    return got;
  }

  
  function spawnFish(def, opts) {
    if (st.fish.length >= MAX_FISH && !def.boss) return null;
    opts = opts || {};
    var sp = def.sp * (0.85 + Math.random() * 0.3), f;
    
    var side = opts.side || (def.boss || opts.fromLeft != null ? 'h' : (Math.random() < 0.3 ? 'v' : 'h'));
    if (side === 'v') {
      var fromTop = opts.fromTop != null ? opts.fromTop : Math.random() < 0.5, x = opts.x != null ? opts.x : 60 + Math.random() * (VW - 120);
      f = { uid: st.uid++, d: def, x: x, y: fromTop ? -def.sz * 0.6 : VH + def.sz * 0.6, vx: (Math.random() - 0.5) * sp * 0.8, vy: (fromTop ? 1 : -1) * sp * 0.8, vert: true,
        ph: Math.random() * 6, fi: Math.random() * def.fr, dead: 0, disp: def.m[0] };
    } else {
      var fromLeft = opts.fromLeft != null ? opts.fromLeft : Math.random() < 0.5;
      var y = opts.y != null ? opts.y : 50 + Math.random() * (VH - 120);
      f = { uid: st.uid++, d: def, x: fromLeft ? -def.sz : VW + def.sz, y: y, vx: fromLeft ? sp : -sp, vy: (Math.random() - 0.5) * 12,
        ph: Math.random() * 6, fi: Math.random() * def.fr, dead: 0, disp: def.m[0] };
    }
    st.fish.push(f); return f;
  }
  
  function cap() { return Math.round(FISH_TARGET * (st.wave ? st.wave.k : 1) * (st.perf || 1)); }
  function pickNormal() { var r = Math.random() * NW; for (var i = 0; i < NORMAL.length; i++) { r -= NORMAL[i].w; if (r < 0) return NORMAL[i]; } return NORMAL[0]; }
  function spawnTick(dt) {
    st.nextSpawn -= dt;
    if (st.nextSpawn <= 0) {
      var live = st.fish.filter(function (f) { return !f.dead; }).length;
      st.nextSpawn = live < cap() * 0.85 ? 50 + Math.random() * 70 : 110 + Math.random() * 160;   
      if (live < cap()) {
        var d = pickNormal(), n = d.m[0] <= 5 ? 2 + Math.floor(Math.random() * 5) : d.m[0] <= 12 ? 1 + Math.floor(Math.random() * 2) : 1;
        if (Math.random() < 0.3) { var top = Math.random() < 0.5, x0 = 80 + Math.random() * (VW - 160); for (var i = 0; i < n; i++) { var fv = spawnFish(d, { side: 'v', fromTop: top, x: x0 + (i % 2) * 24 }); if (fv) fv.y += (top ? -1 : 1) * i * 36; } }
        else { var left = Math.random() < 0.5, y = 50 + Math.random() * (VH - 120); for (var j = 0; j < n; j++) { var fh = spawnFish(d, { fromLeft: left, y: y + (j % 2) * 22 }); if (fh) fh.x += (left ? -1 : 1) * j * 40; } }
      }
    }
    st.nextWave -= dt;
    if (st.wave) { st.wave.left -= dt; if (st.wave.left <= 0) st.wave = null; }
    if (st.nextWave <= 0) {   
      
      st.nextWave = 90000; st.wave = { k: 1.2 + Math.random() * 0.3, left: 20000 }; st.banner = { t: '\ud83c\udf0a \u9b5a\u6f6e\u4f86\u4e86\uff01', life: 2200 };
      var lf = Math.random() < 0.5, extra = Math.round(FISH_TARGET * (st.wave.k - 1));
      for (var k = 0; k < extra; k++) { var w = spawnFish(NORMAL[k % 4], { fromLeft: lf, y: 50 + (k % 8) * 42 }); if (w) w.x += (lf ? -1 : 1) * Math.floor(k / 8) * 70; }
    }
    ['ghost', 'drake', 'fafu'].forEach(function (id) {
      st.boss[id] -= dt;
      if (st.boss[id] <= 0) {
        var def = FBY[id]; st.boss[id] = def.boss * 1000 * (0.85 + Math.random() * 0.3);
        if (st.fish.some(function (f) { return f.d.boss && !f.dead; })) { st.boss[id] = 30000; return; }   
        spawnFish(def, { y: 60 + Math.random() * (VH - 320) });
        st.banner = { t: (id === 'fafu' ? '\u26a0\ufe0f \u8b66\u5831\uff01' : '\ud83d\udc51 ') + def.n + ' \u51fa\u73fe\u4e86\uff01', life: 2800, big: id === 'fafu' };
      }
    });
  }
  function moveFish(dt) {
    var s = dt / 1000;
    st.fish.forEach(function (f) {
      if (f.dead) { f.dead += dt; return; }
      f.ph += s * 1.6;
      if (f.vert) { f.x += (f.vx + Math.sin(f.ph) * 14) * s; f.y += f.vy * s; if (f.x < 30) f.vx = Math.abs(f.vx); if (f.x > VW - 30) f.vx = -Math.abs(f.vx); }
      else { f.x += f.vx * s; f.y += (f.vy + Math.sin(f.ph) * 14) * s; if (f.y < 30) f.vy = Math.abs(f.vy); if (f.y > VH - 70) f.vy = -Math.abs(f.vy); }
      f.fi = (f.fi + s * 10) % f.d.fr;
      if (f.d.boss && Math.random() < 0.08) f.disp = f.d.m[0] + Math.floor(Math.random() * (f.d.m[1] - f.d.m[0] + 1) / 5) * 5;
    });
    st.fish = st.fish.filter(function (f) {
      if (f.dead) return f.dead < 900;
      if (f.vert) return f.y > -f.d.sz * 1.2 && f.y < VH + f.d.sz * 1.2;
      return f.x > -f.d.sz * 1.5 && f.x < VW + f.d.sz * 1.5;
    });
  }
  function hitR(f) { return f.d.sz * 0.36; }

  
  var CANNON = { x: VW / 2, y: VH - 18 };
  function fire(now) {
    var g = G(); if (!g || st.wheel) return false;
    if (st.bullets.filter(function (x) { return x.own; }).length >= MAX_BULLETS) return false;
    var b = bet(), cur = st.cur;
    if (balance(cur) < b) { st.msg = CURS[cur] + '\u4e0d\u5920\uff08\u6bcf\u767c ' + fmt(b) + '\uff09\u3002'; st.auto = false; st.firing = false; hud(); return false; }
    if (!g.debit(cur, b)) return false;
    jpSet(cur, jpGet(cur) + b * JP_RATE * 100);
    g.statAdd('fish', cur, b, 0, 0, true);
    st.spent += b;
    var ang = st.aim;
    if (st.lockMode && st.lock && !lockFish()) retarget();
    var tf = st.lock ? lockFish() : null;
    if (tf) { ang = Math.atan2(tf.y - CANNON.y, tf.x - CANNON.x); st.aim = Math.min(-0.08, Math.max(-Math.PI + 0.08, ang)); }
    else if (st.lock) st.lock = null;
    st.bullets.push({ x: CANNON.x + Math.cos(ang) * 30, y: CANNON.y + Math.sin(ang) * 30, vx: Math.cos(ang) * BULLET_SPEED, vy: Math.sin(ang) * BULLET_SPEED, b: b, cur: cur, lv: st.lv, born: now, lock: st.lock, own: true });
    st.lastShot = now; markSave(false);
    return true;
  }
  function lockFish() { var u = st.lock; if (!u) return null; for (var i = 0; i < st.fish.length; i++) { var f = st.fish[i]; if (f.uid === u) return alive(f) ? f : null; } return null; }
  
  function retarget() {
    var old = st.lockKind, cand = st.fish.filter(function (f) { return alive(f) && f.y < VH - 60; });
    var same = cand.filter(function (f) { return f.d.id === old; });
    var pool = same.length ? same : cand; if (!pool.length) { st.lock = null; return; }
    pool.sort(function (a, b) { return same.length ? Math.hypot(a.x - CANNON.x, a.y - CANNON.y) - Math.hypot(b.x - CANNON.x, b.y - CANNON.y) : (b.d.avg - a.d.avg); });
    st.lock = pool[0].uid; st.lockKind = pool[0].d.id;
  }
  function lockBest() {
    var cand = st.fish.filter(function (f) { return alive(f) && f.y < VH - 60; }); if (!cand.length) return;
    cand.sort(function (a, b) { return b.d.avg - a.d.avg; });
    st.lockMode = true; st.lock = cand[0].uid; st.lockKind = cand[0].d.id; st.auto = true; st.msg = '\u9396\u5b9a\u756b\u9762\u4e0a\u6700\u5927\u7684\u300c' + cand[0].d.n + '\u300d\u3002'; hud();
  }
  
  function specialE(f) {
    var sp = f.d.sp2; if (!sp) return 0;
    if (sp === 'bolt') return targetsBolt(f).length * R0;
    if (sp === 'bomb') return targetsBomb(f).length * R0;
    if (sp === 'laser') return LASER_N * R0;
    if (sp === 'drill') return DRILL_N * R0;
    return 0;
  }
  function alive(f, ex) { return !f.dead && f !== ex && f.x > 0 && f.x < VW && f.y > 0 && f.y < VH; }
  function targetsBolt(f) {   
    var cnt = {}; st.fish.forEach(function (x) { if (alive(x, f) && !x.d.boss && !x.d.sp2) cnt[x.d.id] = (cnt[x.d.id] || 0) + 1; });
    var best = null; for (var k in cnt) if (!best || cnt[k] > cnt[best]) best = k;
    return best ? st.fish.filter(function (x) { return alive(x, f) && x.d.id === best; }).slice(0, BOLT_MAX) : [];
  }
  function targetsBomb(f) { return st.fish.filter(function (x) { return alive(x, f) && !x.d.sp2 && Math.hypot(x.x - f.x, x.y - f.y) < BOMB_R; }); }
  
  function trial(f, b, cur, src) {
    var d = f.d, p, mult;
    if (d.boss) { p = R0 / d.avg; mult = d.m[0] + Math.floor(Math.random() * (d.m[1] - d.m[0] + 1)); }
    else if (d.sp2) { p = R0 / (d.m[0] + specialE(f)); mult = d.m[0]; }
    else { p = R0 / d.m[0]; mult = d.m[0]; }
    var rr = G().rng();
    if (rr >= p) { st.fx.push({ k: 'net', x: f.x, y: f.y, r: 26, life: 300, c: BULLET_LOOK[src.lv || 0][0] }); return 0; }
    capture(f, b, cur, mult, src);
    return mult;
  }
  function capture(f, b, cur, mult, src) {
    f.dead = 1;
    var got = pay(cur, mult * b * 100, mult);
    st.won += got;
    st.fx.push({ k: 'coin', x: f.x, y: f.y - 20, t: '+' + fmtS(got), life: 1300, big: mult >= 30 });
    if (mult >= 50) st.banner = { t: f.d.n + ' ×' + mult + '\uff01' + amtTxt(cur, got), life: 2200, big: mult >= 100 };
    markSave(mult >= 30);
    var sp = f.d.sp2;
    if (sp === 'bolt') { var ts = targetsBolt(f); st.fx.push({ k: 'bolt', x: f.x, y: f.y, ts: ts.map(function (t) { return [t.x, t.y]; }), life: 600 }); ts.forEach(function (t) { trial(t, b, cur, src); }); st.banner = { t: '\u26a1 \u96f7\u96fb\uff01' + ts.length + ' \u96bb\u4e00\u8d77\u5224\u5b9a', life: 1800 }; }
    else if (sp === 'bomb') { var tb = targetsBomb(f); st.fx.push({ k: 'boom', x: f.x, y: f.y, r: BOMB_R, life: 600 }); tb.forEach(function (t) { trial(t, b, cur, src); }); st.banner = { t: '\ud83d\udca3 \u7206\u70b8\uff01' + tb.length + ' \u96bb\u4e00\u8d77\u5224\u5b9a', life: 1800 }; }
    else if (sp === 'laser' || sp === 'drill') { weapons().push({ k: sp, b: b, cur: cur, lv: src.lv || 0 }); markSave(true); st.banner = { t: (sp === 'laser' ? '\ud83d\udd2b \u62ff\u5230\u96f7\u5c04\u7832\uff01' : '\ud83c\udf00 \u62ff\u5230\u947d\u982d\u7832\uff01') + '\uff08\u4e0b\u65b9\u6309\u9215\u767c\u5c04\uff09', life: 2200 }; hud(); }
    if (f.d.jp) startWheel(cur);
  }
  function amtTxt(cur, n) { return CURS[cur] + ' ' + fmt(n) + (cur === 'gold' ? '' : ' \u9846'); }
  
  function startWheel(cur) {
    var tot = WHEEL.reduce(function (a, x) { return a + x[2]; }, 0), r = G().rng() * tot, k = 0;
    for (; k < WHEEL.length; k++) { r -= WHEEL[k][2]; if (r < 0) break; }
    if (k >= WHEEL.length) k = 0;
    var pool = jpGet(cur), take = Math.floor(pool * WHEEL[k][1] / 100) * 100;
    var rest = pool - take; if (k === 3) rest = JP_SEED[cur] * 100 + rest;
    jpSet(cur, rest);
    var got = pay(cur, take, 0); st.won += got; markSave(true);
    st.wheel = { k: k, got: got, cur: cur, t: 0, spin: 2600 };
    if (k === 3) { try { var p = P(); if (typeof W.logWorld === 'function') W.logWorld('<span class="wc-answer">\ud83d\udc1f\u3010\u904a\u6232\u5ef3\u3011<b style="color:#fde047">' + esc((p && p.name) || '\u5192\u96aa\u8005') + '</b> \u5728' + NAME + '\u6253\u5012\u6c34\u9f8d\u6cd5\u5229\u6602\uff0c\u8f49\u51fa<b style="color:#ef4444">\u8d85\u7d1a JP</b>\uff1a' + esc(amtTxt(cur, got)) + '\uff01</span>'); } catch (e) {} }
  }
  
  function fireWeapon(i, angIn) {
    var ws = weapons(), w = ws[i]; if (!w || st.weapon || st.wheel) return;
    ws.splice(i, 1); markSave(true); st.aimW = null;
    var ang = angIn != null ? angIn : st.aim;
    if (w.k === 'laser') {
      var hit = st.fish.filter(function (f) { return alive(f); }).map(function (f) {
        var dx = f.x - CANNON.x, dy = f.y - CANNON.y, along = dx * Math.cos(ang) + dy * Math.sin(ang), perp = Math.abs(-dx * Math.sin(ang) + dy * Math.cos(ang));
        return { f: f, along: along, perp: perp };
      }).filter(function (o) { return o.along > 0 && o.perp < hitR(o.f) + 14; }).sort(function (a, b) { return a.along - b.along; });
      var n = 0;
      hit.forEach(function (o) { if (n < LASER_N) { n++; trial(o.f, w.b, w.cur, w); } });
      var rest = st.fish.filter(function (f) { return alive(f); });
      while (n < LASER_N && rest.length) { var t = rest[Math.floor(Math.random() * rest.length)]; n++; trial(t, w.b, w.cur, w); rest = rest.filter(function (x) { return alive(x); }); }   
      st.fx.push({ k: 'laser', ang: ang, life: 700 });
      st.banner = { t: '\ud83d\udd2b \u96f7\u5c04\u7832\uff01', life: 1200 };
    } else {
      st.weapon = { k: 'drill', x: CANNON.x, y: CANNON.y - 30, vx: Math.cos(ang) * 420, vy: Math.sin(ang) * 420, left: DRILL_N, b: w.b, cur: w.cur, lv: w.lv, t: 0, hitSet: {} };
      st.banner = { t: '\ud83c\udf00 \u947d\u982d\u7832\uff01', life: 1200 };
    }
    hud();
  }
  function stepBullets(dt, now) {
    var s = dt / 1000;
    st.bullets = st.bullets.filter(function (bl) {
      if (bl.lock) { var tf = st.fish.filter(function (f) { return f.uid === bl.lock && !f.dead; })[0]; if (tf) { var a = Math.atan2(tf.y - bl.y, tf.x - bl.x); bl.vx = Math.cos(a) * BULLET_SPEED; bl.vy = Math.sin(a) * BULLET_SPEED; } else bl.lock = null; }
      bl.x += bl.vx * s; bl.y += bl.vy * s;
      if (bl.x < 4) { bl.x = 4; bl.vx = Math.abs(bl.vx); } if (bl.x > VW - 4) { bl.x = VW - 4; bl.vx = -Math.abs(bl.vx); }
      if (bl.y < 4) { bl.y = 4; bl.vy = Math.abs(bl.vy); } if (bl.y > VH - 4) { bl.y = VH - 4; bl.vy = -Math.abs(bl.vy); }
      for (var i = 0; i < st.fish.length; i++) {
        var f = st.fish[i]; if (f.dead) continue;
        if (bl.lock && f.uid !== bl.lock) continue;
        if (Math.hypot(f.x - bl.x, f.y - bl.y) < hitR(f)) {
          if (bl.own) trial(f, bl.b, bl.cur, bl);
          else if (f.d.m[0] <= 5 && Math.random() < 0.25 / f.d.m[0]) { f.dead = 1; st.fx.push({ k: 'coin', x: f.x, y: f.y - 20, t: 'NPC', life: 900, npc: true }); }
          else st.fx.push({ k: 'net', x: f.x, y: f.y, r: 20, life: 250, c: '#94a3b8' });
          return false;
        }
      }
      if (now - bl.born > BULLET_LIFE) {   
        if (bl.own) { G().credit(bl.cur, bl.b); G().statAdd('fish', bl.cur, -bl.b, 0, 0, false); st.spent -= bl.b; markSave(false); }
        return false;
      }
      return true;
    });
    var wp = st.weapon;
    if (wp) {
      wp.t += dt; wp.x += wp.vx * s; wp.y += wp.vy * s;
      if (wp.x < 20 || wp.x > VW - 20) wp.vx = -wp.vx; if (wp.y < 20 || wp.y > VH - 20) wp.vy = -wp.vy;
      for (var j = 0; j < st.fish.length && wp.left > 0; j++) {
        var ff = st.fish[j]; if (ff.dead || wp.hitSet[ff.uid]) continue;
        if (Math.hypot(ff.x - wp.x, ff.y - wp.y) < hitR(ff) + 16) { wp.hitSet[ff.uid] = 1; wp.left--; trial(ff, wp.b, wp.cur, wp); }
      }
      if (wp.left <= 0 || wp.t > 8000) {
        var rest2 = st.fish.filter(function (f) { return alive(f); });
        while (wp.left > 0 && rest2.length) { var t2 = rest2[Math.floor(Math.random() * rest2.length)]; wp.left--; trial(t2, wp.b, wp.cur, wp); rest2 = rest2.filter(function (x) { return alive(x); }); }
        if (wp.left > 0) { G().credit(wp.cur, Math.round(wp.b * R0 * wp.left)); }   
        st.fx.push({ k: 'boom', x: wp.x, y: wp.y, r: 90, life: 500 }); st.weapon = null; hud();
      }
    }
    
    st.npc.forEach(function (n) {
      n.cd -= dt; if (n.cd > 0) return; n.cd = 700 + Math.random() * 1100;
      if (st.bullets.length - st.bullets.filter(function (x) { return x.own; }).length >= MAX_NPC_BULLETS) return;
      var small = st.fish.filter(function (f) { return alive(f) && f.d.m[0] <= 5; }); if (!small.length) return;
      var cy = n.top ? 18 : VH - 18, t = small[Math.floor(Math.random() * small.length)], a = Math.atan2(t.y - cy, t.x - n.x); n.ang = a;
      st.bullets.push({ x: n.x + Math.cos(a) * 24, y: cy + Math.sin(a) * 24, vx: Math.cos(a) * BULLET_SPEED, vy: Math.sin(a) * BULLET_SPEED, born: now, own: false, lv: 0 });
    });
  }

  
  var cv = null, ctx = null, raf = 0, lastT = 0, acc = 0;
  function drawFish(f, now) {
    var d = f.d, b = bbox(d); if (!b) return;
    var kind = f.dead ? 'death' : 'idle', i = f.dead ? Math.min(d.df - 1, Math.floor(f.dead / 900 * d.df)) : Math.floor(f.fi);
    var o = getImg(frameUrl(d, kind, i)); if (!o.ok) { o = getImg(frameUrl(d, 'idle', 0)); if (!o.ok) return; }
    var sc = d.sz / Math.max(b.h, b.w * 0.6), w = o.im.naturalWidth * sc, h = o.im.naturalHeight * sc;
    var ox = (b.x + b.w / 2) * sc, oy = (b.y + b.h / 2) * sc;
    var img = tinted(d, o, d.id + kind + i);
    ctx.save(); ctx.translate(f.x, f.y);
    if (d.glow && !f.dead && (!st.lowFx || d.boss)) { ctx.shadowColor = d.glow; ctx.shadowBlur = d.boss ? 26 : 14; }
    if (f.vx > 0) ctx.scale(-1, 1);
    if (f.dead) ctx.globalAlpha = Math.max(0, 1 - f.dead / 900);
    ctx.drawImage(img, -ox, -oy, w, h);
    ctx.restore();
    if (!f.dead && (d.m[0] >= 20 || d.sp2 || d.boss)) {
      ctx.font = 'bold ' + (d.boss ? 15 : 12) + 'px Arial,"Microsoft JhengHei",sans-serif'; ctx.textAlign = 'center';
      var lab = (d.badge ? d.badge + ' ' : '') + (d.boss ? d.n + ' ×' + f.disp : '×' + d.m[0]);
      ctx.lineWidth = 3; ctx.strokeStyle = '#000'; ctx.strokeText(lab, f.x, f.y - d.sz * 0.55); ctx.fillStyle = d.boss ? '#fde047' : '#fff'; ctx.fillText(lab, f.x, f.y - d.sz * 0.55);
    }
    if (st.lock === f.uid && !f.dead) { ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(f.x, f.y, hitR(f) + 8, 0, 6.29); ctx.stroke(); ctx.beginPath(); ctx.moveTo(f.x - hitR(f) - 14, f.y); ctx.lineTo(f.x + hitR(f) + 14, f.y); ctx.moveTo(f.x, f.y - hitR(f) - 14); ctx.lineTo(f.x, f.y + hitR(f) + 14); ctx.stroke(); }
  }
  function draw(now) {
    var g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, '#0e4f7a'); g.addColorStop(0.6, '#08304f'); g.addColorStop(1, '#041a2c');
    ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    ctx.globalAlpha = 0.07; ctx.fillStyle = '#bae6fd';   
    for (var k = 0; k < 4; k++) { var x0 = 120 + k * 190 + Math.sin(now / 3000 + k) * 30; ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0 + 60, 0); ctx.lineTo(x0 + 140, VH); ctx.lineTo(x0 + 40, VH); ctx.fill(); }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#c2a36b'; ctx.beginPath(); ctx.moveTo(0, VH); for (var sx = 0; sx <= VW; sx += 40) ctx.lineTo(sx, VH - 22 - Math.sin(sx / 70) * 8); ctx.lineTo(VW, VH); ctx.fill();
    st.fish.forEach(function (f) { if (f.d.boss) drawFish(f, now); });
    st.fish.forEach(function (f) { if (!f.d.boss) drawFish(f, now); });
    st.bullets.forEach(function (bl) { var L = BULLET_LOOK[bl.lv || 0]; ctx.fillStyle = bl.own ? L[0] : '#94a3b8'; ctx.shadowColor = L[0]; ctx.shadowBlur = bl.own ? 8 : 0; ctx.beginPath(); ctx.arc(bl.x, bl.y, bl.own ? L[1] : 3, 0, 6.29); ctx.fill(); });
    ctx.shadowBlur = 0;
    if (st.weapon) { var wp = st.weapon; ctx.save(); ctx.translate(wp.x, wp.y); ctx.rotate(now / 80); ctx.fillStyle = '#22d3ee'; ctx.shadowColor = '#22d3ee'; ctx.shadowBlur = 16; ctx.beginPath(); for (var q = 0; q < 6; q++) { var a = q * Math.PI / 3; ctx.lineTo(Math.cos(a) * 18, Math.sin(a) * 18); ctx.lineTo(Math.cos(a + 0.5) * 7, Math.sin(a + 0.5) * 7); } ctx.fill(); ctx.restore(); ctx.shadowBlur = 0; }
    
    st.fx = st.fx.filter(function (e) {
      e.age = (e.age || 0) + 33; var t = e.age / e.life; if (t >= 1) return false;
      if (e.k === 'net') { ctx.strokeStyle = e.c; ctx.globalAlpha = 1 - t; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(e.x, e.y, e.r * (0.6 + t * 0.6), 0, 6.29); ctx.stroke(); for (var a = 0; a < 6; a++) { ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.lineTo(e.x + Math.cos(a) * e.r * (0.6 + t * 0.6), e.y + Math.sin(a) * e.r * (0.6 + t * 0.6)); ctx.stroke(); } }
      else if (e.k === 'coin') { ctx.globalAlpha = 1 - t * t; ctx.font = 'bold ' + (e.big ? 22 : 15) + 'px Arial,sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 3; ctx.strokeStyle = '#000'; ctx.strokeText(e.t, e.x, e.y - t * 40); ctx.fillStyle = e.npc ? '#cbd5e1' : '#fde047'; ctx.fillText(e.t, e.x, e.y - t * 40); }
      else if (e.k === 'boom') { ctx.globalAlpha = (1 - t) * 0.7; var rg = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * (0.4 + t)); rg.addColorStop(0, '#fff7ae'); rg.addColorStop(0.5, '#f97316'); rg.addColorStop(1, 'rgba(239,68,68,0)'); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(e.x, e.y, e.r * (0.4 + t), 0, 6.29); ctx.fill(); }
      else if (e.k === 'bolt') { ctx.globalAlpha = 1 - t; ctx.strokeStyle = '#bfdbfe'; ctx.lineWidth = 3; ctx.shadowColor = '#60a5fa'; ctx.shadowBlur = 12; e.ts.forEach(function (p) { ctx.beginPath(); ctx.moveTo(e.x, e.y); var mx = (e.x + p[0]) / 2 + (Math.random() - 0.5) * 40, my = (e.y + p[1]) / 2 + (Math.random() - 0.5) * 40; ctx.lineTo(mx, my); ctx.lineTo(p[0], p[1]); ctx.stroke(); }); ctx.shadowBlur = 0; }
      else if (e.k === 'laser') { ctx.globalAlpha = 1 - t; ctx.strokeStyle = '#e9d5ff'; ctx.lineWidth = 10 * (1 - t) + 2; ctx.shadowColor = '#a855f7'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(CANNON.x, CANNON.y); ctx.lineTo(CANNON.x + Math.cos(e.ang) * 1200, CANNON.y + Math.sin(e.ang) * 1200); ctx.stroke(); ctx.shadowBlur = 0; }
      ctx.globalAlpha = 1; return true;
    });
    
    var drawCannon = function (x, ang, lv, me, top) { ctx.save(); ctx.translate(x, top ? 18 : VH - 18); ctx.fillStyle = me ? '#1e293b' : '#334155'; ctx.beginPath(); if (top) ctx.arc(0, 0, 18, 0, Math.PI); else ctx.arc(0, 0, me ? 26 : 18, Math.PI, 0); ctx.fill(); ctx.rotate(ang + Math.PI / 2); ctx.fillStyle = me ? BULLET_LOOK[lv][0] : '#64748b'; ctx.fillRect(-(me ? 7 + lv : 5), -(me ? 44 : 30), (me ? 14 + lv * 2 : 10), me ? 40 : 26); ctx.restore(); };
    st.npc.forEach(function (n) { drawCannon(n.x, n.ang, 0, false, n.top); });
    var lf = st.lock ? lockFish() : null;
    if (lf) { ctx.save(); ctx.strokeStyle = 'rgba(239,68,68,.55)'; ctx.lineWidth = 1.5; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(CANNON.x, CANNON.y); ctx.lineTo(lf.x, lf.y); ctx.stroke(); ctx.restore(); }
    if (st.aimW != null) { var aw = weapons()[st.aimW]; ctx.save(); ctx.strokeStyle = aw && aw.k === 'laser' ? 'rgba(216,180,254,.9)' : 'rgba(103,232,249,.9)'; ctx.lineWidth = 3; ctx.setLineDash([12, 8]); ctx.beginPath(); ctx.moveTo(CANNON.x, CANNON.y); ctx.lineTo(CANNON.x + Math.cos(st.aim) * 900, CANNON.y + Math.sin(st.aim) * 900); ctx.stroke(); ctx.restore();
      ctx.textAlign = 'center'; ctx.font = 'bold 18px Arial,"Microsoft JhengHei",sans-serif'; ctx.lineWidth = 4; ctx.strokeStyle = '#000'; var tt = (aw && aw.k === 'laser' ? '\ud83d\udd2b \u96f7\u5c04\u7832' : '\ud83c\udf00 \u947d\u982d\u7832') + '\uff1a\u9ede\u756b\u9762\u9078\u65b9\u5411\u767c\u5c04'; ctx.strokeText(tt, VW / 2, VH - 70); ctx.fillStyle = '#fde68a'; ctx.fillText(tt, VW / 2, VH - 70); }
    drawCannon(CANNON.x, st.aim, st.lv, true);
    ctx.font = 'bold 12px Arial,"Microsoft JhengHei",sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#cbd5e1';
    st.npc.forEach(function (n) { ctx.fillText(n.n, n.x, n.top ? 46 : VH - 2); });
    ctx.fillStyle = '#fde68a'; ctx.fillText(fmtS(bet()) + (st.cur === 'gold' ? '' : ' \u9846') + '\uff0f\u767c', CANNON.x, VH - 2);
    
    ctx.textAlign = 'left'; ctx.font = 'bold 14px Arial,"Microsoft JhengHei",sans-serif'; ctx.fillStyle = '#fca5a5'; ctx.fillText('JP ' + fmt(Math.floor(jpGet(st.cur) / 100)), 10, 20);
    ctx.textAlign = 'right'; ctx.fillStyle = '#86efac'; ctx.fillText('\u672c\u5834 ' + (st.won - st.spent >= 0 ? '+' : '') + fmtS(st.won - st.spent), VW - 10, 20);
    if (st.banner && !st.wheel) {
      st.banner.life -= 33; if (st.banner.life <= 0) st.banner = null;
      else { ctx.textAlign = 'center'; ctx.font = 'bold ' + (st.banner.big ? 30 : 22) + 'px Arial,"Microsoft JhengHei",sans-serif'; ctx.lineWidth = 5; ctx.strokeStyle = '#000'; ctx.strokeText(st.banner.t, VW / 2, 70); ctx.fillStyle = st.banner.big ? '#f87171' : '#fde047'; ctx.fillText(st.banner.t, VW / 2, 70); }
    }
    if (st.wheel) drawWheel();
  }
  function drawWheel() {
    var w = st.wheel; w.t += 33;
    ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(0, 0, VW, VH);
    var cx = VW / 2, cy = VH / 2 - 10, R = 130, n = WHEEL.length, cols = ['#2563eb', '#16a34a', '#f59e0b', '#dc2626'];
    var target = -Math.PI / 2 - (w.k + 0.5) * (Math.PI * 2 / n), prog = Math.min(1, w.t / w.spin), ease = 1 - Math.pow(1 - prog, 3), rot = target - Math.PI * 2 * 5 * (1 - ease);
    for (var i = 0; i < n; i++) { ctx.fillStyle = cols[i]; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, rot + i * Math.PI * 2 / n, rot + (i + 1) * Math.PI * 2 / n); ctx.fill();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot + (i + 0.5) * Math.PI * 2 / n); ctx.fillStyle = '#fff'; ctx.font = 'bold 18px Arial,"Microsoft JhengHei",sans-serif'; ctx.textAlign = 'center'; ctx.fillText(WHEEL[i][0], R * 0.62, 6); ctx.restore(); }
    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.moveTo(cx - 12, cy - R - 16); ctx.lineTo(cx + 12, cy - R - 16); ctx.lineTo(cx, cy - R + 8); ctx.fill();
    ctx.textAlign = 'center'; ctx.font = 'bold 22px Arial,"Microsoft JhengHei",sans-serif'; ctx.fillStyle = '#fde047'; ctx.fillText('\ud83d\udc09 \u6cd5\u5229\u6602 JP \u8f49\u76e4', cx, 40);
    if (prog >= 1) { ctx.font = 'bold 26px Arial,"Microsoft JhengHei",sans-serif'; ctx.fillStyle = w.k === 3 ? '#f87171' : '#fff'; ctx.fillText(WHEEL[w.k][0] + '\uff01' + amtTxt(w.cur, w.got), cx, cy + R + 44); }
    if (w.t > w.spin + 2600) { st.wheel = null; hud(); }
  }
  function loop(now) {
    raf = 0;
    if (!visible()) { lastT = 0; return; }
    raf = requestAnimationFrame(loop);
    if (!lastT) lastT = now;
    var dt = now - lastT; acc += dt; lastT = now;
    if (acc < 33) return;
    var step = Math.min(acc, 100); acc = 0;
    var t0 = performance.now();
    if (!st.wheel) {
      spawnTick(step); moveFish(step); stepBullets(step, now);
      if ((st.firing || st.auto) && now - st.lastShot >= FIRE_MS) fire(now);
    }
    draw(now);
    perfGuard(performance.now() - t0, now);
    if (now - (st.hudT || 0) > 500) { st.hudT = now; hudBal(); }
  }
  
  function perfGuard(ms, now) {
    st.pAvg = st.pAvg == null ? ms : st.pAvg * 0.9 + ms * 0.1;
    if (now - (st.pT || 0) < 2000) return; st.pT = now;
    if (!st.perf) st.perf = 1;
    if (st.pAvg > 20) { st.lowFx = true; st.perf = Math.max(0.55, st.perf - 0.1); }
    else if (st.pAvg < 11) { st.perf = Math.min(1, st.perf + 0.05); if (st.perf >= 1) st.lowFx = false; }
  }
  function visible() {
    var w = el('afk-fish-win'); if (!w || w.style.display === 'none' || document.hidden) return false;
    var b = document.body; if (b.classList.contains('m-mobile') && !b.classList.contains('m-unified') && (!b.classList.contains('mview-center') || b.classList.contains('mlog-open'))) return false;
    return true;
  }
  function kick() { if (!raf && visible()) { lastT = 0; raf = requestAnimationFrame(loop); } }

  
  function css() {
    if (el('afk-fish-css')) return;
    var s = document.createElement('style'); s.id = 'afk-fish-css';
    s.textContent = '.fh-win{position:fixed;z-index:76;left:50%;transform:translateX(-50%);top:calc(var(--orig-bar-h,0px) + 6px);width:min(98vw,820px);max-height:calc(100dvh - var(--orig-bar-h,0px) - var(--m-nav-h,0px) - 12px);overflow-y:auto;'
      + 'background:#06243b;border:2px solid #38bdf8;border-radius:12px;box-shadow:0 18px 40px #000c;color:#e2e8f0;font-family:Arial,"Microsoft JhengHei",sans-serif;font-size:13px;box-sizing:border-box}'
      + '.fh-win *{box-sizing:border-box}.fh-head{display:flex;align-items:center;gap:6px;padding:6px 8px;background:#0c3553;border-bottom:1px solid #38bdf8;cursor:move;touch-action:none;user-select:none;-webkit-user-select:none}'
      + '.fh-title{flex:1;font-weight:800;color:#bae6fd;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fh-hb{min-width:34px;height:30px;border:1px solid #7dd3fc;border-radius:6px;background:#0f172a;color:#e0f2fe;font-weight:700;cursor:pointer}'
      + '.fh-cv{display:block;width:100%;aspect-ratio:16/10;touch-action:none;cursor:crosshair;background:#041a2c}'
      + '.fh-bar{display:flex;flex-wrap:wrap;gap:5px;padding:6px}.fh-bar button{min-height:36px;border-radius:7px;border:1px solid #475569;background:#0f172a;color:#e2e8f0;font-weight:800;font-size:12.5px;cursor:pointer;padding:0 9px}'
      + '.fh-bar button.on{border-color:#facc15;background:#3a2f0c;color:#fde68a}.fh-bar button[disabled]{opacity:.4}.fh-bar .lv{display:flex;align-items:center;gap:4px;font-weight:900;color:#fde68a}'
      + '.fh-bar .sp{flex:1}.fh-msg{padding:0 8px 6px;color:#fde68a;font-size:12px;min-height:16px}.fh-w{background:#3b0764!important;border-color:#c084fc!important}';
    document.head.appendChild(s);
  }
  function win() {
    css();
    var w = el('afk-fish-win');
    if (!w) {
      w = document.createElement('div'); w.id = 'afk-fish-win'; w.className = 'fh-win'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', NAME);
      w.innerHTML = '<div class="fh-head"><button type="button" class="fh-hb" data-fh="hall" aria-label="\u56de\u904a\u6232\u5ef3">\u25c0</button><div class="fh-title">\ud83d\udc1f ' + NAME + '<span style="color:#94a3b8;font-weight:600;font-size:12px">\u3000\u9ede\u756b\u9762\u5c04\u64ca\u30fb\u6309\u4f4f\u9023\u767c</span></div><button type="button" class="fh-hb" data-fh="close" aria-label="\u95dc\u9589">\u2715</button></div>'
        + '<canvas class="fh-cv" id="afk-fish-cv" width="800" height="500"></canvas><div class="fh-bar" id="afk-fish-bar"></div><div class="fh-msg" id="afk-fish-msg"></div>';
      document.body.appendChild(w);
      cv = el('afk-fish-cv'); ctx = cv.getContext('2d');
      var pt = function (e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * VW, y: (e.clientY - r.top) / r.height * VH }; };
      cv.addEventListener('pointerdown', function (e) {
        var p = pt(e); st.aim = Math.min(-0.08, Math.max(-Math.PI + 0.08, Math.atan2(p.y - CANNON.y, p.x - CANNON.x)));
        if (st.aimW != null) { fireWeapon(st.aimW, st.aim); return; }   
        if (st.lockMode) {   
          var best = null, bd = 1e9; st.fish.forEach(function (f) { if (!alive(f)) return; var d = Math.hypot(f.x - p.x, f.y - p.y) - hitR(f); if (d < 80 && d < bd) { bd = d; best = f; } });
          if (best) { st.lock = best.uid; st.lockKind = best.d.id; st.auto = true; st.msg = '\u9396\u5b9a\u300c' + best.d.n + '\u300d\uff0c\u5b50\u5f48\u6703\u8ffd\u8457\u6253\uff1b\u7260\u6c92\u4e86\u6703\u81ea\u52d5\u63db\u4e0b\u4e00\u96bb\u3002'; hud(); }
          return;
        }
        st.firing = true; try { cv.setPointerCapture(e.pointerId); } catch (er) {}
        if (performance.now() - st.lastShot >= FIRE_MS) fire(performance.now());
      });
      cv.addEventListener('pointermove', function (e) { var p = pt(e); if (st.firing || st.aimW != null || e.pointerType === 'mouse') st.aim = Math.min(-0.08, Math.max(-Math.PI + 0.08, Math.atan2(p.y - CANNON.y, p.x - CANNON.x))); });
      var up = function () { st.firing = false; };
      cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', up);
      w.addEventListener('click', onClick);
      drag(w);
      if (typeof MutationObserver === 'function') new MutationObserver(function () { kick(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
      document.addEventListener('visibilitychange', function () { if (document.hidden) flushSave(); else kick(); });
    }
    return w;
  }
  function drag(w) {
    var d = null;
    w.addEventListener('pointerdown', function (e) { if (!e.target.closest('.fh-head') || e.target.closest('button')) return; var r = w.getBoundingClientRect(); d = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top }; try { w.setPointerCapture(e.pointerId); } catch (er) {} });
    w.addEventListener('pointermove', function (e) { if (!d || d.id !== e.pointerId) return; var x = Math.max(0, Math.min(innerWidth - w.offsetWidth, e.clientX - d.dx)), y = Math.max(0, Math.min(innerHeight - 60, e.clientY - d.dy)); w.style.left = x + 'px'; w.style.top = y + 'px'; w.style.transform = 'none'; });
    var end = function (e) { if (!d || d.id !== e.pointerId) return; d = null; LS('afk_fish_pos', JSON.stringify({ l: parseInt(w.style.left, 10), t: parseInt(w.style.top, 10) })); };
    w.addEventListener('pointerup', end); w.addEventListener('pointercancel', end);
    w.addEventListener('dblclick', function (e) { if (!e.target.closest('.fh-head') || e.target.closest('button')) return; try { localStorage.removeItem('afk_fish_pos'); } catch (er) {} w.style.left = w.style.top = w.style.transform = ''; });
  }
  function hudBal() { var b = el('afk-fish-bal'); if (b) b.textContent = ICON[st.cur] + ' ' + fmtS(balance(st.cur)); }
  function hud() {
    var bar = el('afk-fish-bar'); if (!bar) return;
    var g = G(), ws = weapons(), h = '';
    h += ['gold', 'dia', 'blood'].map(function (c) { var ok = g && g.curReady(c); return '<button type="button" data-fh="cur:' + c + '"' + (st.cur === c ? ' class="on"' : '') + (ok ? '' : ' disabled') + '>' + ICON[c] + ' ' + CURS[c] + '</button>'; }).join('');
    h += '<span class="lv"><button type="button" data-fh="lv-" aria-label="\u964d\u4f4e\u7832\u53f0\u7b49\u7d1a">\uff0d</button>Lv' + (st.lv + 1) + '\u30fb' + fmtS(bet()) + '<button type="button" data-fh="lv+" aria-label="\u63d0\u9ad8\u7832\u53f0\u7b49\u7d1a">\uff0b</button></span>';
    h += '<button type="button" data-fh="auto"' + (st.auto ? ' class="on"' : '') + '>' + (st.auto ? '\u23f8 \u505c\u6b62\u81ea\u52d5' : '\u25b6 \u81ea\u52d5\u5c04\u64ca') + '</button>';
    h += '<button type="button" data-fh="lock"' + (st.lockMode ? ' class="on"' : '') + '>\ud83c\udfaf \u9396\u5b9a' + (st.lockMode ? '\uff08\u9ede\u9b5a\u63db\u76ee\u6a19\u30fb\u518d\u6309\u95dc\u9589\uff09' : '') + '</button>';
    h += '<button type="button" data-fh="lockbest">\ud83d\udc51 \u9396\u6700\u5927\u96bb</button>';
    ws.forEach(function (w, i) { h += '<button type="button" class="fh-w' + (st.aimW === i ? ' on' : '') + '" data-fh="wp:' + i + '"' + (st.weapon || st.wheel ? ' disabled' : '') + '>' + (st.aimW === i ? '\u2716 \u53d6\u6d88\u7784\u6e96' : (w.k === 'laser' ? '\ud83d\udd2b \u96f7\u5c04\u7832' : '\ud83c\udf00 \u947d\u982d\u7832')) + '\uff08' + fmtS(w.b) + (w.cur === 'gold' ? '' : '\u9846') + '\uff09</button>'; });
    h += '<span class="sp"></span><span id="afk-fish-bal" style="align-self:center;font-weight:800;color:#fde68a"></span>';
    bar.innerHTML = h; hudBal();
    var m = el('afk-fish-msg'); if (m) m.textContent = st.msg || '\u6bcf\u767c ' + amtTxt(st.cur, bet()) + '\uff1b\u500d\u6578\u8d8a\u9ad8\u8d8a\u96e3\u6293\u3002\u6293\u5230\u6c34\u9f8d\u6cd5\u5229\u6602\u6703\u8f49 JP \u8f49\u76e4\u3002';
  }
  function onClick(e) {
    var t = e.target.closest('[data-fh]'); if (!t || t.disabled) return;
    var a = t.getAttribute('data-fh'), p = a.split(':');
    if (a === 'close') return close();
    if (a === 'hall') { close(); try { G().open('home'); } catch (er) {} return; }
    if (p[0] === 'cur') { st.cur = p[1]; st.lv = 0; LS('afk_fish_cur', st.cur); st.msg = ''; return hud(); }
    if (a === 'lv-' || a === 'lv+') { st.lv = Math.max(0, Math.min(LEVELS[st.cur].length - 1, st.lv + (a === 'lv+' ? 1 : -1))); st.msg = ''; return hud(); }
    if (a === 'auto') { st.auto = !st.auto; if (!st.auto) st.lock = null; st.msg = ''; return hud(); }
    if (a === 'lock') { st.lockMode = !st.lockMode; if (!st.lockMode) { st.lock = null; st.auto = false; st.msg = ''; } else st.msg = '\u9ede\u4e00\u96bb\u9b5a\u9396\u5b9a\uff08\u9ede\u7a7a\u767d\u8655\u9644\u8fd1\u4e5f\u6703\u6293\u6700\u8fd1\u7684\u90a3\u96bb\uff09\u3002'; return hud(); }
    if (a === 'lockbest') return lockBest();
    if (p[0] === 'wp') { var wi = Number(p[1]); st.aimW = st.aimW === wi ? null : wi; st.msg = st.aimW != null ? '\u79fb\u52d5\u6ed1\u9f20\uff0f\u624b\u6307\u7784\u6e96\uff0c\u9ede\u756b\u9762\u767c\u5c04\u3002' : ''; return hud(); }
  }
  function open() {
    var p = P(); if (!p || p.classicMode || !on() || !G()) return false;
    try { if (document.body.classList.contains('m-mobile') && W.__afkm && typeof W.__afkm.setView === 'function') W.__afkm.setView('center'); } catch (e) {}
    if (!st) { st = newState(); var c = LS('afk_fish_cur'); if (c && CURS[c] && G().curReady(c)) st.cur = c; }
    st.msg = '';
    var w = win(); w.style.display = '';
    var pos = null; try { pos = JSON.parse(LS('afk_fish_pos') || 'null'); } catch (e) {}
    if (pos && typeof pos.l === 'number') { w.style.left = Math.max(0, Math.min(innerWidth - 100, pos.l)) + 'px'; w.style.top = Math.max(0, Math.min(innerHeight - 100, pos.t)) + 'px'; w.style.transform = 'none'; }
    preload();
    if (!st.fish.length) for (var k = 0; k < 50; k++) { var f = spawnFish(pickNormal()); if (f) { f.x = 60 + Math.random() * (VW - 120); f.y = 60 + Math.random() * (VH - 140); } }   
    hud(); kick();
    return true;
  }
  function close() { var w = el('afk-fish-win'); if (w) w.style.display = 'none'; if (st) { st.firing = false; st.auto = false; } flushSave(); }

  W.__afkFish = { on: on, open: open, close: close, NAME: NAME, FISH: FISH, LEVELS: LEVELS, R0: R0, JP_RATE: JP_RATE, WHEEL: WHEEL, JP_SEED: JP_SEED, LASER_N: LASER_N, DRILL_N: DRILL_N,
    _st: function () { return st; }, _trial: function (id, b, cur) { var f = { d: FBY[id], x: 400, y: 200, uid: -1 }; return trial(f, b, cur || 'gold', { lv: 0 }); } };
  if (!on()) return;
  if (typeof W.loadGame === 'function' && !W.loadGame._afkFish) {
    var oLoad = W.loadGame;
    W.loadGame = function () { try { close(); st = null; } catch (e) {} return oLoad.apply(this, arguments); };
    W.loadGame._afkFish = true;
  }
  W.addEventListener('pagehide', function () { try { flushSave(); } catch (e) {} });
  console.log('[AFK-fishing] \u5df2\u555f\u7528\uff1a' + NAME);
})();

}catch(e){try{console.error("[pack] afk-fishing.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
