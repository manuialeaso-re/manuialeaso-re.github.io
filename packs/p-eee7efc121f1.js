 
;try{ 


(function () {
  'use strict';
  var W = window, A = W.__afkAwaken, E = W.__afkAwakenExt, TR = W.__afkAwakenTransfer;
  if (!A || !A.api || !E || !E.ROUTES || !TR || W.__afkAwakenV2) return;
  var X = A.api, N = function (v) { return Number(v) || 0; }, st = A.st, ms = A.ms, now = X.now, P = X.P, alive = X.alive;
  var SK = A.SK, CLS = A.CLS;
  var R = function () { return W.AFK_RELIC_RUNTIME && W.AFK_RELIC_RUNTIME.api; };
  var ERR = function (e) { try { var l = W.__afkCoreErr || (W.__afkCoreErr = []); if (l.length < 50) l.push('afk-awaken-v2.js: ' + String(e && e.stack || e).slice(0, 300)); } catch (x) {} };
  var chance = function (x) { return Math.random() < x; };

  
  var G = function () { return W.GiranCombat; };
  var FREE = function () { try { var g = G(); return !!(g && g.inWorld() && g.field && g.field.ready && g.field.ready()); } catch (e) { return false; } };
  var pt = function (x) { try { return x ? G().field.point(x) : null; } catch (e) { return null; } };
  var dPt = function (p, q) { return p && q ? Math.max(Math.abs(p.x - q.x), Math.abs(p.y - q.y)) : 99; };
  var dist = function (a, b) { return dPt(pt(a), pt(b)); };
  var foes = function () { return ((typeof mapState !== 'undefined' && mapState.mobs) || []).filter(alive); };
  var me = function () { return P(); };
  var team = function () { var p = me(); if (!p) return []; var al = []; try { al = GiranPartyView.combatAllies(p) || []; } catch (e) { al = p.allies || []; } return [p].concat(al.filter(function (a) { return a && !a._downed && !a.dead; })); };
  var isFront = function (a) { var t = team(), i = t.indexOf(a); return i >= 0 && i < Math.ceil(t.length / 2); };
  var comps = function () { try { var C = W.LineageClassCombat; return C && C.companions ? C.companions(me()) || [] : []; } catch (e) { return []; } };
  var isParty = function (a) { return !!a && (X.mine(a) || comps().indexOf(a) >= 0); };
  
  var zone = function (p, t) {
    if (FREE() && typeof W.giranArea === 'function') { try { var l = W.giranArea(p || me(), foes(), 'magic') || []; if (t && alive(t) && l.indexOf(t) < 0) l = [t].concat(l); return l.slice(0, 8); } catch (e) {} }
    return X.near(t, 8);
  };
  var within = function (pos, r) { return pos ? foes().filter(function (m) { return dPt(pt(m), pos) <= r; }) : []; };
  
  var others = function (t, n) {
    var l = foes().filter(function (m) { return m !== t; });
    if (FREE() && t) { var q = pt(t); l = l.filter(function (m) { return dPt(pt(m), q) <= 2; }).sort(function (a, b) { return dPt(pt(a), q) - dPt(pt(b), q); }); }
    return l.slice(0, n);
  };
  
  var line = function (t, n) {
    var a = pt(me()), b = pt(t); if (!a || !b) return [];
    var dx = Math.sign(b.x - a.x), dy = Math.sign(b.y - a.y), out = [];
    foes().forEach(function (m) { if (m === t) return; var q = pt(m); if (!q) return; for (var k = 1; k <= n; k++) if (q.x === b.x + dx * k && q.y === b.y + dy * k) { out.push(m); break; } });
    return out;
  };
  
  var behind = function (t, r) { var a = pt(me()), b = pt(t); if (!a || !b) return []; var d0 = dPt(a, b); return foes().filter(function (m) { if (m === t) return false; var q = pt(m); return q && dPt(q, b) <= r && dPt(q, a) > d0; }); };
  var dense = function () { var l = foes(); if (!FREE()) return l.slice(0, 8); var best = null, bn = -1; l.forEach(function (c) { var n = l.filter(function (m) { return dist(c, m) <= 1; }).length; if (n > bn) { bn = n; best = c; } }); return best ? l.filter(function (m) { return dist(best, m) <= 1; }) : []; };
  var DIRS = function () { return (W.GiranGeometry && W.GiranGeometry.directions) || [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]]; };
  
  var shove = function (m, dx, dy, n) {
    try {
      if (!FREE() || !alive(m) || m.boss || (!dx && !dy)) return false;
      var f = G().field, a = pt(m); if (!a) return false;
      if (a.step) { a.x = a.step[0]; a.y = a.step[1]; if ('fx' in a) a.fx = a.x; if ('fy' in a) a.fy = a.y; a.step = null; a.progress = 0; a.path = []; }   
      var h = DIRS().findIndex(function (d) { return d[0] === dx && d[1] === dy; }); if (h < 0) return false;
      var w = f.terrain && f.terrain.world, occ = function (x, y) { return f.board.occupied(a, x, y); };
      var path = [], x = a.x, y = a.y;
      for (var k = 0; k < n; k++) { if (!w || !w.canStep || !w.canStep(x, y, h, occ)) break; x += dx; y += dy; path.push(h); }
      if (!path.length) return false;
      a.path = []; a.step = null; a.progress = 0; a.heading = h; a.x = x; a.y = y; if ('fx' in a) a.fx = x; if ('fy' in a) a.fy = y; a.goalX = x; a.goalY = y; return true;   
    } catch (e) { ERR(e); return false; }
  };
  var push = function (m, from, n) { var a = pt(m); if (!a || !from) return false; return shove(m, Math.sign(a.x - from.x), Math.sign(a.y - from.y), n); };
  var pull = function (m, to, n) { var a = pt(m); if (!a || !to) return false; if (dPt(a, to) <= 1) return false; return shove(m, Math.sign(to.x - a.x), Math.sign(to.y - a.y), Math.min(n, dPt(a, to) - 1)); };
  
  var blink = function (cellOf, away) {
    try {
      if (!FREE()) return false; var f = G().field, L = pt(me()), c = cellOf; if (!L || !c) return false;
      var w = f.terrain && f.terrain.world, best = null, bd = away ? -1 : 99;
      DIRS().forEach(function (d, h) { var x = c.x + d[0], y = c.y + d[1]; if (f.board.occupied(L, x, y)) return; if (w && w.canStep && !w.canStep(c.x, c.y, h)) return; var dd = dPt({ x: x, y: y }, L); if (away ? dd > bd : dd < bd) { bd = dd; best = [x, y]; } });
      if (!best) return false;
      L.path = []; L.step = null; L.x = L.fx = best[0]; L.y = L.fy = best[1]; L.goalX = best[0]; L.goalY = best[1]; return true;
    } catch (e) { ERR(e); return false; }
  };

  
  var hop = function (dx, dy, n) {
    try {
      if (!FREE()) return false; var f = G().field, L = pt(me()); if (!L) return false;
      var h = DIRS().findIndex(function (d) { return d[0] === dx && d[1] === dy; }), w = f.terrain && f.terrain.world, x = L.x, y = L.y, ok = 0;
      for (var k = 0; k < n; k++) { if (h < 0 || f.board.occupied(L, x + dx, y + dy) || (w && w.canStep && !w.canStep(x, y, h))) break; x += dx; y += dy; ok++; }
      if (!ok) return false; L.path = []; L.step = null; L.x = L.fx = x; L.y = L.fy = y; L.goalX = x; L.goalY = y; return true;
    } catch (e) { ERR(e); return false; }
  };

  
  var S = function (p) { return st(p); }, SE = function (p) { return E.st(p); };   
  var Wn = function (p, k, sec, v) { S(p)['v2_' + k] = { u: now() + sec, v: v == null ? 1 : v }; return S(p)['v2_' + k]; };
  var Wv = function (p, k) { var b = S(p)['v2_' + k]; return b && b.u > now() ? b.v : 0; };
  var Bt = function (p, k, sec, v) { SE(p)['t_' + k] = { u: now() + sec, v: v == null ? 1 : v }; };
  var Bv = function (p, k) { var b = SE(p)['t_' + k]; return b && b.u > now() ? b.v : 0; };
  var MV = new WeakMap(); var mv = function (m) { var s = MV.get(m); if (!s) { s = {}; MV.set(m, s); } return s; };
  var mOn = function (m, k, sec, v) { if (alive(m)) mv(m)[k] = { u: now() + sec, v: v == null ? 1 : v }; };
  var mV = function (m, k) { var s = m && MV.get(m), b = s && s[k]; return b && b.u > now() ? b.v : 0; };
  var status = function (t, kind, sec, val) { var a = R(); if (a && alive(t)) try { a.status(t, kind, sec, val); } catch (e) {} };
  var slowT = function (t, pct, sec) { sec = sec || 8; if (t && t.boss) pct /= 2; status(t, 'slow', sec, pct * 100); status(t, 'moveSlow', sec, pct); };
  var aspdT = function (t, pct, sec) { status(t, 'attackSlow', sec || 8, pct); };
  var weakT = function (t, pct, sec) { if (!alive(t)) return; var cur = X.debV(t, 'weak'); if (pct >= cur) X.deb(t, 'weak', pct, sec || 8); };
  var vuln10 = function (t) { mOn(t, 'v10', 1, 0.10); };
  var stunned = function (t) { try { var a = R(); return !!(a && a.hasStatus && a.hasStatus(t, 'stun')) || N(ms(t).vuln) > now(); } catch (e) { return false; } };
  var shocked = function (t) { try { return N(ms(t).shockUntil) > now() || N(E.st(t).shockUntil) > now(); } catch (e) { return false; } };
  var healTo = function (a, n) { if (a && n > 0 && !a._downed && !a.dead) return X.heal(a, n); return 0; };
  var shieldTo = function (a, n, cap, sec) { var r = R(); if (r && a && n > 0) try { r.shield(a, Math.floor(n), { source: 'awk:v2', cap: cap, duration: sec || 10 }); } catch (e) {} };
  var lowest = function (ex) { return team().filter(function (a) { return a !== ex; }).sort(function (a, b) { return N(a.hp) / Math.max(1, N(a.mhp)) - N(b.hp) / Math.max(1, N(b.mhp)); })[0] || null; };
  var cleanse1 = function (a) { var z = a.statuses || a._statuses; if (!z) return 0; var ks = ['poison', 'blind', 'curse', 'slow', 'silence', 'magicseal', 'burn', 'stun', 'freeze', 'stone', 'sleep', 'paralyze']; for (var i = 0; i < ks.length; i++) if (N(z[ks[i]]) > 0) { z[ks[i]] = 0; return 1; } return 0; };
  var cleanseAll = function (a) { var n = 0; while (cleanse1(a) && n < 12) n++; return n; };
  var taunt = function (m, sec) { if (!alive(m) || m.boss || typeof W.ironGuardTaunt !== 'function') return; try { W.ironGuardTaunt(m, me()); if (m._ironGuardTaunt) m._ironGuardTaunt.until = state.ticks + sec * 10; } catch (e) {} };
  var raw = function (p, t, v, src, magic) { var a = R(); if (!a || !alive(t) || !(v > 0)) return 0; return a.damage(t, Math.floor(v), { actor: p, source: 'awk:' + (src || 'v2'), type: magic ? 'magic' : 'physical', range: 'ranged', origin: 'class', generated: true, direct: true, settle: true }) || 0; };

  
  
  var oPress = SK.sk_aw_berserker_pressure && SK.sk_aw_berserker_pressure.taken;
  var pressFire = function (p, amt, mob) {
    var s = S(p), t = alive(s.v2aim) ? s.v2aim : (alive(mob) ? mob : X.target()); s.v2aim = null;
    var ts = t ? [t] : [];
    if (Wv(p, 'press15')) ts = FREE() ? within(pt(me() === p ? p : p), 3) : (t ? [t].concat(others(t, 2)) : []);
    if (s.v2echoMob && alive(s.v2echoMob) && N(s.v2echoCd) <= now() && ts.indexOf(s.v2echoMob) < 0) { ts.push(s.v2echoMob); s.v2echoCd = now() + 10; } s.v2echoMob = null;
    ts.forEach(function (x) { raw(p, x, amt, 'press'); if (routeKey(p) === 'berserker.dragon') mOn(x, 'leech', 8, 0.02); });
    s.v2pressAt = now(); X.pop(p, 'press', '\u58d3\u529b\u53cd\u64ca', '#fca5a5');
  };
  var addPress = function (p, v, mob) {
    if (!p || p.cls !== 'berserker' || !X.has(p, 'berserker', 'pressure') || !(v > 0)) return;
    var s = S(p); s.cnt.press = N(s.cnt.press) + v;
    if (s.cnt.press >= N(p.mhp) * (Wv(p, 'press15') ? 0.15 : X.mast(p, 'awb_titan') ? 0.2 : 0.3)) { var amt = Math.min(s.cnt.press, N(p.mhp) * 0.3); s.cnt.press = 0; pressFire(p, amt, mob);   }
  };
  if (SK.sk_aw_berserker_pressure) SK.sk_aw_berserker_pressure.taken = function (p, dmg, mob) { addPress(p, dmg, mob); return dmg; };
  
  var addMark = function (p, t, n) {
    if (!alive(t) || !p || p.cls !== 'thunder') return; var s = ms(t), Sp = S(p);
    if (now() - N(s.markAt) > 12) s.mark = 0;
    s.mark = N(s.mark) + (n || 1); s.markAt = now(); Sp.cnt.marks = N(Sp.cnt.marks) + (n || 1);
    if (s.mark >= (X.mast(p, 'awt_mark') ? 2 : 3)) {
      s.mark = 0; X.deal(p, t, 1.0, { magic: true, ele: 'wind', src: 'shock', show: false });
      var shk = (X.has(p, 'thunder', 'mark2') ? 2 : 1.5) + (X.mast(p, 'awt_mark') ? 1 : 0) + N(W.__awkShockAdd && W.__awkShockAdd(p)); s.shockUntil = now() + shk; X.stun(p, t, shk);
    }
  };
  
  var RAID = SK.sk_aw_paladin_raid, oRaid = RAID && RAID.hit;
  if (RAID) RAID.hit = function (p, t, v, o, S0) {
    var s = S(p);
    if (s.v2raidSure || N(s.v2raidAdd) > 0) {
      var sure = !!s.v2raidSure; s.v2raidSure = false; var add = N(s.v2raidAdd);
      var n = X.has(p, 'paladin', 'raid2') ? 2 : X.mast(p, 'awp_raid') ? 5 : 7; s.cnt.raid = N(s.cnt.raid) + 1;
      if (sure || s.cnt.raid >= n) {
        s.cnt.raid = 0;
        if (sure || chance(X.has(p, 'paladin', 'raid2') ? 0.5 : 0.8)) { s.v2raidAdd = 0; X.deal(p, t, 1.5 * (X.mast(p, 'awp_raid') ? 1.5 : 1) * (1 + add), { src: 'raid', color: '#fef08a' }); if (sure) raidGround(p, t); }
      }
      return;
    }
    if (oRaid) return oRaid.apply(this, arguments);
  };
  var raidGround = function (p, t) {
    if (FREE()) { var q = pt(t); if (q) S(p).v2ground = { u: now() + 3, pos: { x: q.x, y: q.y }, next: now() }; }
    else mOn(t, 'raidV', 3, 0.08);
  };
  
  var wave = function (p, x) { X.deal(p, x, 0.45 * (X.mast(p, 'awk_wave') ? 1.3 : 1), { src: 'swordwave', show: false }); };
  var addImp = function (p) {
    var s = S(p), cap = X.has(p, 'darkknight', 'soul2') ? 3 : 2; s.cnt.imp = N(s.cnt.imp) + 1; if (X.mast(p, 'awk_imp')) p.mp = Math.min(N(p.mmp), N(p.mp) + N(p.mmp) * 0.05);
    if (s.cnt.imp >= cap) { s.cnt.imp = 0; var t = X.target(); X.near(t, 6).forEach(function (x) { X.deal(p, x, X.mast(p, 'awk_imp') ? 3.0 : 2.0, { magic: true, src: 'imp' }); }); X.pop(p, 'imp', '\u865b\u7a7a\u7684\u4f7f\u9b54', '#c084fc'); }
  };
  
  W.__awkCleave = function (t) { var l = foes().filter(function (m) { return m !== t; }); if (FREE() && t) { var q = pt(t); l = l.filter(function (m) { return dPt(pt(m), q) <= 1; }); } return l[0] || null; };
  
  var WEAP = SK.sk_aw_runeblade_weapon, oWeap = WEAP && WEAP.hit;
  var adaptMax = function (p) { var l = X.LV(p); return (l >= 70 ? 7 : l >= 45 ? 5 : 3) + N(W.__awkAdaptAdd && W.__awkAdaptAdd(p)); };
  var adaptAdd = function (p, k) { var s = S(p), per = X.mast(p, 'awr_adapt') ? 2 : 3; s.cnt.adHits = N(s.cnt.adHits) + k * per; var lv = Math.min(adaptMax(p), Math.floor(s.cnt.adHits / per)); if (lv !== s.cnt.adapt) { s.cnt.adapt = lv; s.dirty = true; } };
  if (WEAP) WEAP.hit = function (p, t) { var s = S(p); if (Wv(p, 'adKeep') && s.cnt.adT !== t) s.cnt.adT = t; return oWeap.apply(this, arguments); };

  
  var routeKey = function (p) { try { var e = E.evo(p); if (!e) return ''; var R0 = e.transfer ? TR.ROUTES[p.cls] : E.ROUTES[p.cls]; for (var k in R0) if (R0[k] === e.route) return p.cls + '.' + k; } catch (er) {} return ''; };
  var srcOf = function (p) { try { var e = E.evo(p); return e && e.transfer ? 'transfer' : 'evo'; } catch (er) { return 'evo'; } };
  var link = function (p, t) {
    var c = p.cls, m = 0;
    if (c === 'berserker' && now() < N(S(p).v2pressAt) + 5) m += 0.2;
    if (c === 'thunder' && shocked(t)) m += 0.2;
    if (c === 'paladin' && (stunned(t) || X.debV(t, 'vuln') > 0 || X.debV(t, 'noHeal') > 0)) m += 0.2;
    if (c === 'runeblade' && S(p).v2inUlt) m += 0.03 * N(S(p).cnt.adapt);
    return m;
  };
  
  var D = function (p, t, sc, o) {
    if (!alive(t)) return 0; o = o || {};
    var v = X.deal(p, t, sc * (1 + link(p, t) + N(o.add)), Object.assign({ src: srcOf(p) }, o, { add: undefined }));
    if (p.cls === 'thunder') { addMark(p, t, 1); if (shocked(t)) { var sp = FREE() ? foes().filter(function (m) { return m !== t && dist(m, t) <= 2; }) : others(t, 8).sort(function (a, b) { return N(ms(a).mark) - N(ms(b).mark); }).slice(0, 1); sp.forEach(function (m) { addMark(p, m, 1); }); } }
    if (p.cls === 'darkknight') { if (FREE()) { wave(p, t); line(t, 3).forEach(function (m) { wave(p, m); }); } else { wave(p, t); others(t, 2).forEach(function (m) { wave(p, m); }); } }
    return v;
  };
  var pre = function (p, t) {
    var s = S(p); s.v2inUlt = true;
    if (p.cls === 'berserker') addPress(p, N(p.mhp) * 0.10, t);
    if (p.cls === 'darkknight') addImp(p);
    if (p.cls === 'runeblade') { adaptAdd(p, 2); Wn(p, 'adKeep', 5); if (alive(t)) { if (FREE()) blink(pt(t)); else vuln10(t); } }
  };
  var post = function (p, t) {
    var s = S(p); s.v2inUlt = false;
    if (p.cls === 'berserker' && now() < N(s.v2pressAt) + 5) { if (FREE()) { var L = pt(p); within(L, 2).forEach(function (m) { push(m, L, 1); }); } else if (t) [t].concat(others(t, 2)).forEach(vuln10); }
    if (p.cls === 'paladin') s.v2raidSure = true;
  };
  var LINK_TXT = {
    berserker: '\u65bd\u653e\u6642\u58d3\u529b\u76f4\u63a5\u7d2f\u7a4d 10% \u6700\u5927 HP\uff1b\u58d3\u529b\u53cd\u64ca\u5f8c 5 \u79d2\u5167\u653e\u7684\u5927\u7d55 +20%\uff0c\u4e26\u628a\u4f60\u5468\u570d 2 \u683c\u7684\u602a\u64ca\u9000 1 \u683c\uff08\u6b21\u5143\uff1a\u6539\u6210\u4e3b\u76ee\u6a19\u548c\u53e6\u5916 2 \u96bb 1 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +10%\uff09',
    thunder: '\u5927\u7d55\u6253\u4e2d\u7684\u76ee\u6a19 +1 \u5c64\u9583\u96fb\u6a19\u8a8c\uff1b\u6253\u5df2\u89f8\u96fb\u7684\u76ee\u6a19 +20%\uff1b\u89f8\u96fb\u76ee\u6a19 2 \u683c\u5167\u7684\u602a\u4e5f +1 \u5c64\uff08\u6b21\u5143\uff1a\u6539\u6210\u5834\u4e0a\u53e6\u5916 1 \u96bb\uff0c\u6c92\u6709\u6a19\u8a8c\u7684\u512a\u5148\uff09',
    paladin: '\u5c0d\u660f\u8ff7\u4e2d\u6216\u88ab\u5be9\u5224\u7684\u76ee\u6a19 +20%\uff1b\u65bd\u653e\u5f8c\u4e0b\u4e00\u64ca\u5fc5\u5b9a\u89f8\u767c\u795e\u8056\u72c2\u8972\uff0c\u5728\u76ee\u6a19\u8173\u4e0b\u7559 3 \u79d2\u8056\u5149\u5730\u9762\uff0c\u8e29\u5230\u7684\u602a\u6bcf\u79d2 30%\uff08\u6b21\u5143\uff1a\u6539\u6210\u88ab\u72c2\u8972\u6253\u4e2d\u7684\u602a 3 \u79d2\u5167\u53d7\u5230\u5168\u968a\u50b7\u5bb3 +8%\uff09',
    darkknight: '\u5927\u7d55\u6bcf\u6253\u4e2d 1 \u96bb\u591a\u780d\u4e00\u9053\u528d\u6c23\uff0845%\uff09\uff0c\u528d\u6c23\u4e00\u76f4\u7dda\u7a7f\u900f\uff08\u6b21\u5143\uff1a\u6253\u5834\u4e0a\u53e6\u5916 2 \u96bb\uff09\uff1b\u65bd\u653e\u6642\u5f97\u5230 1 \u96bb\u865b\u7a7a\u7684\u4f7f\u9b54',
    runeblade: '\u65bd\u653e\u6642\u9583\u8eab\u5230\u76ee\u6a19\u65c1\u908a\uff08\u6b21\u5143\uff1a\u6539\u6210\u76ee\u6a19 1 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +10%\uff09\uff0c\u653b\u64ca\u9069\u61c9 +2 \u968e\uff085 \u79d2\u5167\u63db\u76ee\u6a19\u4e0d\u6389\uff09\uff1b\u6bcf\u968e\u8b93\u9019\u4e00\u62db +3%'
  };

  
  
  var ZD = function (p, t, sc, o) { var tot = 0; zone(p, t).forEach(function (x, i) { tot += D(p, x, sc, Object.assign({ show: i === 0 }, o || {})); }); return tot; };
  var healParty = function (frac) { team().forEach(function (a) { healTo(a, N(a.mhp) * frac); }); };
  var V2 = {
    berserker: {
      titan: { aura: [['\u5de8\u4eba\u4e4b\u5f71', '\u7ad9\u5728\u4f60 3 \u683c\u5167\u7684\u968a\u53cb\u53d7\u5230\u7684\u50b7\u5bb3\u6709 15% \u6539\u7531\u4f60\u627f\u53d7\uff0c\u7b97\u9032\u4f60\u7684\u58d3\u529b\uff08\u6b21\u5143\uff1a\u524d\u6392\u968a\u53cb 15%\u3001\u5f8c\u6392 10%\uff09'], ['\u77f3\u819a\u56de\u8072', '\u968a\u53cb\u88ab\u6253\u6642\uff0c\u4f60\u7684\u58d3\u529b\u53cd\u64ca\u591a\u6253 1 \u96bb\u6253\u4ed6\u7684\u602a\uff0810 \u79d2\u4e00\u6b21\uff09']],
        s: [['\u6cf0\u5766\u4e4b\u6012\uff1a400% \u4e26\u660f\u8ff7 3 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\uff1b\u9707\u6ce2\u8b93\u4e3b\u76ee\u6a19\u5468\u570d 3×3 \u7684\u5176\u4ed6\u602a\u7de9\u901f 20%\uff08\u6b21\u5143\uff1a\u53e6\u5916 2 \u96bb\uff09', function (p, t) { D(p, t, 4); X.stun(p, t, 3); (FREE() ? zone(p, t).filter(function (m) { return m !== t; }) : others(t, 2)).forEach(function (m) { slowT(m, 0.2, 8); }); }],
          ['\u9ec3\u91d1\u58c1\u58d8\uff1a10 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%\uff1b\u6253\u4f60\u7684\u602a\u653b\u64ca\u529b \u221215%\uff088 \u79d2\uff09\uff1b\u8eab\u908a 1 \u683c\u7684\u968a\u53cb\u4e5f\u5403\u4e00\u534a\u6e1b\u50b7\uff08\u6b21\u5143\uff1a\u524d\u6392\u968a\u53cb\uff09', function (p) { SE(p).evoBuf = now() + 10; Wn(p, 'gold', 10, pt(p)); }],
          ['\u6cf0\u5766\u89ba\u9192\uff1a15 \u79d2\u5167\u53cd\u5c04 50% \u8fd1\u8ddd\u96e2\u50b7\u5bb3\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u221230%\uff1b\u671f\u9593\u4f60\u6bcf\u8d70 1 \u683c\u8e29\u4e00\u4e0b\u5730\uff0c\u5468\u570d 1 \u683c\u7684\u602a 100%\uff08\u6b21\u5143\uff1a\u6539\u6210\u6bcf 2 \u79d2\u6253\u4e3b\u76ee\u6a19\u548c\u53e6\u5916 1 \u96bb 100%\uff09', function (p) { SE(p).evoBuf = now() + 15; SE(p).evoReflect = now() + 15; Wn(p, 'stomp', 15); var q = pt(p); S(p).v2lastCell = q ? q.x + ',' + q.y : ''; }]] },
      rage: { aura: [['\u8840\u8165\u6c23\u5473', '\u4f60 4 \u683c\u5167\u7684\u968a\u53cb\uff08\u542b\u4f60\uff09\u6253 HP \u4f4e\u65bc 50% \u7684\u602a +8%\uff08\u6b21\u5143\uff1a\u5168\u968a\uff09'], ['\u6bba\u610f\u50b3\u67d3', '\u968a\u53cb\u6bcf\u6253\u5012\u4e00\u96bb\u602a\uff0c\u4f60\u7684\u58d3\u529b\u7d2f\u7a4d 3% \u6700\u5927 HP']],
        s: [['\u4ea1\u547d\u4e00\u64ca\uff1a\u55ae\u9ad4 500%\uff1b\u76ee\u6a19 HP \u4f4e\u65bc 30% \u6642 ×1.5', function (p, t) { if (FREE()) blink(pt(t)); D(p, t, 5, { add: N(t.curHp) < N(t.mhp || t.hp) * 0.3 ? 2.5 : 0 }); }],
          ['\u72c2\u66b4\u65cb\u98a8\uff1a\u5168\u5834 400%\uff1b\u6253\u4e2d\u7684\u602a 8 \u79d2\u653b\u901f \u221215%\uff1b\u628a\u5468\u570d\u7684\u602a\u5f80\u4f60\u8eab\u908a\u62c9 1 \u683c\uff08\u6b21\u5143\uff1a\u6539\u6210 1 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +10%\uff09', function (p, t) { var L = pt(p); zone(p, t).forEach(function (x, i) { D(p, x, 4, { show: i === 0 }); aspdT(x, 0.15, 8); if (FREE()) pull(x, L, 1); else vuln10(x); }); }],
          ['\u6d77\u514b\u529b\u65af\u4e4b\u6012\uff1a10 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 ×1.5\uff1b\u671f\u9593\u6bcf\u6b21\u653b\u64ca 15% \u9023\u6253 2 \u4e0b\uff0c\u6253\u5012\u602a\u5ef6\u9577 1 \u79d2\uff08\u6700\u591a +5 \u79d2\uff09', function (p) { SE(p).evoRage = now() + 10; Wn(p, 'herc', 10); S(p).v2hercExt = 0; }]] },
      iron: { aura: [['\u57ce\u9580\u5b88\u885b', '\u4f60\u8eab\u5f8c 2 \u683c\u5167\u7684\u968a\u53cb\u53d7\u5230\u7684\u8fd1\u8ddd\u96e2\u50b7\u5bb3 \u221210%\uff08\u6b21\u5143\uff1a\u5f8c\u6392\u968a\u53cb\uff09'], ['\u78da\u77f3\u56de\u586b', '\u968a\u53cb\u8209\u76fe\u64cb\u4e0b\u8fd1\u8ddd\u96e2\u653b\u64ca\u6642\uff0c\u90a3\u4e00\u4e0b\u7684 50% \u7b97\u9032\u4f60\u7684\u58d3\u529b']],
        s: [['\u57ce\u7246\u7c89\u788e\uff1a\u5168\u5834 400%\uff0c\u660f\u8ff7 2 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\uff1b\u6253\u4e2d\u7684\u602a\u5f80\u5916\u63a8 1 \u683c\uff0c\u649e\u5230\u7246\u6216\u5225\u7684\u602a\u518d 100%\uff08\u6b21\u5143\uff1a\u4e3b\u76ee\u6a19\u653b\u64ca\u529b \u221220%\u3001\u5176\u4ed6 \u221210%\uff0c8 \u79d2\uff09', function (p, t) { var c = pt(t); zone(p, t).forEach(function (x, i) { D(p, x, 4, { show: i === 0 }); X.stun(p, x, 2); if (FREE()) { var ok = x === t ? push(x, pt(p), 1) : push(x, c, 1); if (!ok) D(p, x, 1, { show: false }); } else weakT(x, x === t ? 0.2 : 0.1, 8); }); }],
          ['\u9435\u8840\u58c1\u58d8\uff1a12 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221240%\uff0c\u88ab\u6253\u5c31\u53cd\u64ca 100%\uff1b\u53cd\u64ca\u6253\u5230\u7684\u602a\u7de9\u901f 15%', function (p) { Bt(p, 'taken', 12, 0.4); Bt(p, 'counter', 12, 1); Wn(p, 'ironSlow', 12); }],
          ['\u7834\u57ce\u8005\uff1a\u55ae\u9ad4 800%\uff0c\u76ee\u6a19 10 \u79d2\u5167\u53d7\u5230\u7684\u7269\u7406\u50b7\u5bb3 +20%\uff1b\u76ee\u6a19\u8eab\u5f8c\u4e00\u76f4\u7dda 3 \u683c\u7684\u602a\u5404 50%\uff08\u6b21\u5143\uff1a\u53e6\u5916 1 \u96bb 50%\uff09', function (p, t) { D(p, t, 8); X.deb(t, 'drDown', 0.2, 10); (FREE() ? line(t, 3) : others(t, 1)).forEach(function (m) { D(p, m, 4, { show: false }); }); }]] },
      banner: { aura: [['\u8840\u65d7\u540c\u64d4', '\u4f60 8 \u683c\u5167\u7684\u968a\u53cb\u53d7\u5230\u7684\u50b7\u5bb3\u6709 20% \u4e5f\u7b97\u9032\u4f60\u7684\u58d3\u529b\uff1b\u58d3\u529b\u53cd\u64ca\u6253\u5411\u525b\u6253\u50b7\u968a\u53cb\u7684\u90a3\u4e00\u96bb\uff08\u6b21\u5143\uff1a\u5168\u968a\u90fd\u7b97\uff0c\u5f8c\u6392\u968a\u53cb 30%\uff09'], ['\u65d7\u4e0b\u5831\u4ec7', '\u968a\u53cb HP \u4f4e\u65bc 50% \u6642\uff0c\u4ed6\u9020\u6210\u7684\u50b7\u5bb3 10% \u66ff\u4f60\u7d2f\u7a4d\u58d3\u529b\uff1b\u7ad9\u5728\u4f60 4 \u683c\u5167\u6539\u6210 15%\uff08\u6b21\u5143\uff1a\u5168\u968a 10%\uff09']],
        s: [['\u8840\u65d7\u885d\u92d2\uff1a\u5168\u5834 350%\uff0c\u5168\u968a 10 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 +15%\uff1b\u885d\u5411\u76ee\u6a19\uff0c\u6253\u4e2d\u7684\u6575\u4eba 8 \u79d2\u653b\u64ca\u529b \u221215%\uff08\u6b21\u5143\uff1a\u4e3b\u76ee\u6a19\u653b\u64ca\u529b \u221215% \u518d\u52a0\u7de9\u901f 15%\uff09', function (p, t) { if (FREE()) blink(pt(t)); zone(p, t).forEach(function (x, i) { D(p, x, 3.5, { show: i === 0 }); weakT(x, 0.15, 8); if (!FREE() && x === t) slowT(x, 0.15, 8); }); Bt(p, 'pdmg', 10, 0.15); }],
          ['\u6230\u65d7\u9ad8\u8209\uff1a15 \u79d2\u5167\u5168\u968a\u9020\u6210\u7684\u50b7\u5bb3 +25%\uff1b\u6230\u65d7\u63d2\u5728\u4f60\u8173\u4e0b\u4e0d\u8ddf\u8457\u8d70\uff0c\u65d7\u5b50 8×8 \u5167\u7684\u968a\u53cb\u624d\u5403\uff0c\u65d7\u4e0b\u968a\u53cb\u53d7\u5230\u7684\u50b7\u5bb3\u5168\u90e8\u7b97\u9032\u4f60\u7684\u58d3\u529b\uff08\u6b21\u5143\uff1a\u5168\u968a\uff09', function (p) { Wn(p, 'flag', 15, pt(p)); }],
          ['\u738b\u7684\u8840\u8a93\uff1a\u5168\u968a\u56de\u5fa9\u6700\u5927 HP 30%\uff0c10 \u79d2\u5167\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 \u221220%\uff1b\u9019 10 \u79d2\u58d3\u529b\u7d2f\u7a4d\u5230 15% \u5c31\u53cd\u64ca\uff0c\u53cd\u64ca\u6253\u4f60\u5468\u570d 3 \u683c\u6240\u6709\u602a\uff08\u6b21\u5143\uff1a\u4e3b\u76ee\u6a19\u548c\u53e6\u5916 2 \u96bb\uff09', function (p) { healParty(0.3); Bt(p, 'ptaken', 10, 0.2); Wn(p, 'press15', 10); }]] },
      dragon: { aura: [['\u9f8d\u8840\u6ef4\u843d', '\u88ab\u4f60\u58d3\u529b\u53cd\u64ca\u6253\u4e2d\u7684\u602a\uff0c8 \u79d2\u5167\u5168\u968a\u6253\u5b83\u5438\u8840 +2%'], ['\u9c57\u4e0b\u6012\u706b', '\u968a\u53cb\u6253\u9f8d\u7cfb\u602a\u6642\uff0c\u4ed6\u50b7\u5bb3\u7684 5% \u7b97\u9032\u4f60\u7684\u58d3\u529b\uff1b\u4ed6\u5728\u4f60 6 \u683c\u5167\u6539\u6210 10%\uff08\u6b21\u5143\uff1a\u5168\u968a 5%\uff09']],
        s: [['\u9f8d\u8840\u65cb\u98a8\uff1a\u5168\u5834 400%\uff0c\u50b7\u5bb3\u7684 20% \u8f49\u6210 HP\uff1b\u5438\u8840\u6ea2\u51fa\u7684\u91cf\u5206\u7d66 HP \u6700\u4f4e\u7684\u968a\u53cb', function (p, t) { var v = ZD(p, t, 4), h = v * 0.2, room = N(p.mhp) - N(p.hp); healTo(p, h); var over = h - room; if (over > 0) { var lo = team().filter(function (a) { return a !== p && (!FREE() || dist(a, p) <= 3); }).sort(function (a, b) { return N(a.hp) / N(a.mhp) - N(b.hp) / N(b.mhp); })[0]; if (lo) healTo(lo, over); } }],
          ['\u9f8d\u8840\u6cb8\u9a30\uff1a10 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 ×1.6\uff0c\u6bcf\u79d2\u5931\u53bb\u6700\u5927 HP 3%\uff1b\u5931\u53bb\u7684 HP \u5168\u90e8\u7b97\u9032\u58d3\u529b\uff1b\u671f\u9593\u6253\u4e2d\u7684\u602a 8 \u79d2\u653b\u64ca\u529b \u221210%', function (p) { Bt(p, 'dmg', 10, 0.6); Bt(p, 'drain', 10, 0.03); Wn(p, 'boil', 10); }],
          ['\u5c60\u9f8d\u65a7\uff1a\u55ae\u9ad4 800%\uff0c\u5c0d\u9f8d\u7cfb\u518d ×1.5\uff1b\u65a7\u5203\u843d\u5730\u88c2\u958b\uff0c\u76ee\u6a19\u8eab\u5f8c 2 \u683c\u7684\u602a\u5404 40%\uff08\u6b21\u5143\uff1a\u53e6\u5916 2 \u96bb\uff09', function (p, t) { var dr = isDragon(t); D(p, t, dr ? 12 : 8); (FREE() ? behind(t, 2) : others(t, 2)).forEach(function (m) { D(p, m, (dr ? 12 : 8) * 0.4, { show: false }); }); }]] }
    },
    thunder: {
      storm: { aura: [['\u96f7\u96f2\u540c\u884c', '\u968a\u53cb\u6bcf\u6b21\u653b\u64ca 3% \u6a5f\u7387\u843d\u4e00\u9053\u4f60\u7684\u843d\u96f7\uff08100% \u96f7\u64ca\uff09\uff0c\u6253\u90a3\u96bb\u602a\u5468\u570d 3×3\uff08\u6b21\u5143\uff1a\u843d\u5728\u90a3\u96bb\u602a\u8eab\u4e0a\uff0c\u53e6\u5916 1 \u96bb\u5403\u4e00\u534a\uff09'], ['\u5c0e\u96fb', '\u96e2\u4f60 6 \u683c\u5167\u7684\u968a\u53cb\u9023\u6253\u540c\u4e00\u96bb\u602a 5 \u4e0b\uff0c\u66ff\u5b83\u758a 1 \u5c64\u9583\u96fb\u6a19\u8a8c\uff0c\u6bcf\u96bb\u602a\u6bcf 2 \u79d2\u6700\u591a 1 \u5c64\uff08\u6b21\u5143\uff1a\u5168\u968a\u90fd\u7b97\uff09']],
        s: [['\u66b4\u96f7\uff1a\u5168\u5834 300% \u96f7\u64ca 3 \u6b21\uff1b\u7b2c\u4e09\u4e0b\u6253\u5728\u5df2\u89f8\u96fb\u7684\u76ee\u6a19\u4e0a\u6642\uff0c\u5f9e\u5b83\u8eab\u4e0a\u518d\u8df3\u4e00\u6b21\u9396\u93c8\u9583\u5149\uff08\u6b21\u5143\uff1a\u512a\u5148\u8df3\u9084\u6c92\u89f8\u96fb\u7684\u602a\uff09', function (p, t) { var l = zone(p, t); for (var i = 0; i < 3; i++) l.forEach(function (x, k) { var sh = shocked(x); D(p, x, 3, { magic: true, ele: 'wind', show: i === 0 && k === 0 }); if (i === 2 && sh) { var to = FREE() ? foes().filter(function (m) { return m !== x; }).sort(function (a, b) { return dist(a, x) - dist(b, x); })[0] : (others(x, 8).filter(function (m) { return !shocked(m); })[0] || others(x, 1)[0]); if (to) X.deal(p, to, 0.6, { magic: true, ele: 'wind', src: 'chain', show: false }); } }); }],
          ['\u96f7\u9706\u9818\u57df\uff1a10 \u79d2\u5167\u6bcf\u79d2 100% \u96f7\u64ca\uff1b\u9818\u57df\u5728\u76ee\u6a19\u8173\u4e0b 6×6\u3001\u56fa\u5b9a\u5728\u5730\u4e0a\uff0c\u88e1\u9762\u7684\u6575\u4eba\u7de9\u901f 15%\uff0c\u4f60\u7ad9\u5728\u9818\u57df\u88e1\u6642\u843d\u96f7\u6a5f\u7387 ×2\uff08\u6b21\u5143\uff1a\u5168\u5834\u6bcf\u79d2 70%\uff0c\u843d\u96f7 ×2 \u6574\u6bb5\u90fd\u6709\uff09', function (p, t) { var q = pt(t); Wn(p, 'field', 10, q ? { x: q.x, y: q.y } : null); S(p).v2fieldAt = now(); }],
          ['\u8af8\u795e\u9ec3\u660f\u30fb\u6975\uff1a\u5168\u5834 800% \u96f7\u64ca\u4e26\u660f\u8ff7\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\uff1b\u76ee\u6a19\u8eab\u4e0a\u6bcf\u5c64\u9583\u96fb\u6a19\u8a8c\u8b93\u9019\u4e00\u4e0b +15% \u4e26\u6e05\u7a7a\uff1b\u4e3b\u76ee\u6a19 2\uff5e4 \u683c\u5916\u7684\u602a\u5f80\u4e2d\u5fc3\u62c9 2 \u683c\uff08\u6b21\u5143\uff1a\u6539\u6210 1 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +10%\uff09\uff1b\u738b\u53e6\u5916 8 \u79d2\u653b\u64ca\u529b \u221215%', function (p, t) { var c = pt(t); zone(p, t).forEach(function (x, i) { var mk = N(ms(x).mark); ms(x).mark = 0; D(p, x, 8, { magic: true, ele: 'wind', show: i === 0, add: 0.15 * mk }); X.stun(p, x, 2); if (x.boss) weakT(x, 0.15, 8); if (x !== t && !FREE()) vuln10(x); }); if (FREE() && c) within(c, 4).filter(function (m) { return m !== t && dPt(pt(m), c) >= 2; }).forEach(function (m) { pull(m, c, 2); }); }]] },
      valk: { aura: [['\u6230\u5834\u9ede\u540d', '\u4f60\u6253\u4e2d\u7684\u4e3b\u76ee\u6a19\uff0c5 \u79d2\u5167\u5168\u968a\u5c0d\u5b83\u50b7\u5bb3 +6%\uff1b\u63db\u76ee\u6a19\u5c31\u8f49\u79fb'], ['\u82f1\u9748\u8ffd\u96a8', '\u968a\u53cb\u6253\u4f60\u7684\u4e3b\u76ee\u6a19\u6642 10% \u66ff\u5b83\u758a 1 \u5c64\u9583\u96fb\u6a19\u8a8c\uff1b\u4ed6\u5728\u4f60 3 \u683c\u5167\u6539\u6210 15%\uff08\u6b21\u5143\uff1a\u5168\u968a 10%\uff09']],
        s: [['\u96f7\u795e\u4e4b\u69cd\uff1a\u55ae\u9ad4 600% \u96f7\u64ca\uff1b\u5f9e\u9060\u8655\u64f2\u51fa\uff0c\u96e2\u76ee\u6a19\u6bcf 1 \u683c +5%\uff08\u6700\u591a +30%\uff09\uff08\u6b21\u5143\uff1a\u56fa\u5b9a +15%\uff09', function (p, t) { D(p, t, 6, { magic: true, ele: 'wind', add: FREE() ? Math.min(0.3, 0.05 * Math.max(0, dist(p, t) - 1)) : 0.15 }); }],
          ['\u7b49\u96e2\u5b50\u8b77\u8eab\uff1a\u56de\u5fa9 40% HP\u3001\u89e3\u9664\u63a7\u5236\uff1b\u540c\u6642\u5f80\u5f8c\u8df3 2 \u683c\uff08\u6b21\u5143\uff1a\u6539\u6210\u518d\u6e05\u6389\u4f60\u8eab\u4e0a 1 \u500b\u6e1b\u76ca\uff09', function (p, t) { X.heal(p, N(p.mhp) * 0.4); var z = p.statuses || {}; ['stun', 'freeze', 'stone', 'sleep'].forEach(function (k) { if (z[k]) z[k] = 0; }); if (FREE() && t) { var L = pt(p), q = pt(t); if (L && q) hop(Math.sign(L.x - q.x) || 1, Math.sign(L.y - q.y), 2); } else cleanse1(p); }],
          ['\u5973\u6b66\u795e\u5be9\u5224\uff1a\u55ae\u9ad4 1500% \u96f7\u64ca\uff1b\u76ee\u6a19\u6bcf\u5c64\u9583\u96fb\u6a19\u8a8c +10%\uff08\u6700\u591a +30%\uff09\uff1b\u738b\u53e6\u5916 8 \u79d2\u653b\u901f \u221220%', function (p, t) { D(p, t, 15, { magic: true, ele: 'wind', add: Math.min(0.3, 0.1 * N(ms(t).mark)) }); if (t.boss) aspdT(t, 0.2, 8); }]] },
      wind: { aura: [['\u9806\u98a8\u96f7', '\u96e2\u76ee\u6a19 4 \u683c\u4ee5\u4e0a\u7684\u968a\u53cb\uff0c\u9060\u8ddd\u653b\u64ca 5% \u5e36\u4e00\u9053 80% \u96f7\u64ca\uff08\u6b21\u5143\uff1a\u5f8c\u6392\u968a\u53cb\uff09'], ['\u98a8\u5411\u6307\u5f15', '\u968a\u53cb\u6bcf\u6253\u51fa\u4e00\u6b21\u98a8\u5c6c\u6027\u50b7\u5bb3\uff0c\u4f60\u7684\u9396\u93c8\u9583\u5149\u4e0b\u6b21\u6a5f\u7387 +5%\uff08\u6700\u591a +20%\uff0c\u89f8\u767c\u5f8c\u6e05\u7a7a\uff09']],
        s: [['\u5929\u96f7\u4e4b\u77e2\uff1a\u55ae\u9ad4 600% \u98a8\u5c6c\u6027\uff1b\u4e00\u76f4\u7dda\u7a7f\u900f\uff0c\u8def\u4e0a\u7684\u602a\u5404 50%\uff08\u6b21\u5143\uff1a\u53e6\u5916 1 \u96bb 50%\uff09', function (p, t) { D(p, t, 6, { magic: true, ele: 'wind' }); (FREE() ? line(t, 3) : others(t, 1)).forEach(function (m) { D(p, m, 3, { magic: true, ele: 'wind', show: false }); }); }],
          ['\u75be\u98a8\u9023\u5c04\uff1a5 \u79d2\u5167\u6bcf\u79d2\u5c0d\u96a8\u6a5f 3 \u96bb 150%\uff0c\u5c04\u4e2d\u7684\u7de9\u901f 10%\uff1b\u53ea\u5c04\u4f60 6 \u683c\u5167\u7684\u602a\uff08\u6b21\u5143\uff1a\u5168\u5834\u96a8\u6a5f\uff09', function (p) { Wn(p, 'volley', 5); }],
          ['\u98a8\u795e\u4e4b\u6012\uff1a\u5168\u5834 500%\uff0c\u6253\u4e2d\u7684\u76ee\u6a19\u98a8\u5c6c\u6027\u5f31\u9ede 5 \u79d2\uff1b\u628a\u5916\u5708\u7684\u602a\u5f80\u5916\u63a8 1 \u683c\uff08\u6b21\u5143\uff1a\u6539\u6210 8 \u79d2\u653b\u901f \u221215%\uff09', function (p, t) { var c = pt(t); zone(p, t).forEach(function (x, i) { D(p, x, 5, { magic: true, ele: 'wind', show: i === 0 }); weakEle(x, 'wind', 5); if (FREE()) { if (x !== t) push(x, c, 1); } else aspdT(x, 0.15, 8); }); }]] },
      sage: { aura: [['\u96fb\u6f3f\u5171\u9cf4', '\u4f60\u7684\u96f7\u7cfb\u6280\u80fd\u6253\u4e2d\u7684\u602a\uff0c5 \u79d2\u5167\u5168\u968a\u5c0d\u5b83\u9b54\u6cd5\u50b7\u5bb3 +8%'], ['\u975c\u96fb\u7d2f\u7a4d', '\u4f60 3 \u683c\u5167\u7684\u968a\u53cb\u6bcf\u65bd\u653e\u4e00\u6b21\u6cd5\u8853\uff0c\u4f60\u7684\u4e0b\u4e00\u6b21\u96f7\u7cfb\u6280\u80fd +5%\uff08\u6700\u591a +25%\uff09\uff08\u6b21\u5143\uff1a\u5168\u968a\u90fd\u7b97\uff09']],
        s: [['\u842c\u96f7\u5be9\u5224\uff1a\u5168\u5834 400% \u96f7\u64ca 2 \u6b21\uff1b\u7b2c\u4e8c\u6ce2\u843d\u5728\u602a\u6700\u5bc6\u96c6\u7684 3×3\uff08\u6b21\u5143\uff1a\u7b2c\u4e8c\u6ce2\u53ea\u6253\u89f8\u96fb\u7684\u602a ×1.3\uff09', function (p, t) { ZD(p, t, 4, { magic: true, ele: 'wind' }); (FREE() ? dense() : foes().filter(shocked)).forEach(function (x) { D(p, x, FREE() ? 4 : 5.2, { magic: true, ele: 'wind', show: false }); }); }],
          ['\u96f7\u4e4b\u9b54\u5c0e\uff1a12 \u79d2\u5167\u6280\u80fd\u51b7\u537b \u221250%\uff1b\u671f\u9593\u6bcf\u6b21\u65bd\u6cd5 20% \u514d\u8cbb\u518d\u653e\u4e00\u6b21', function (p) { Bt(p, 'cdhalf', 12, 1); Wn(p, 'magus', 12); }],
          ['\u5929\u8b74\uff1a\u5168\u5834 800%\uff0c\u89f8\u96fb\u7684\u76ee\u6a19\u518d ×1.5\uff1b\u539f\u5730\u7559 4 \u79d2\u96f7\u5834\uff0c\u6bcf\u79d2 80%\uff08\u6b21\u5143\uff1a\u6539\u6210\u6253\u4e2d\u7684\u602a 4 \u79d2\u5167\u6bcf\u79d2 56%\uff09', function (p, t) { var l = zone(p, t), q = pt(t); l.forEach(function (x, i) { D(p, x, shocked(x) ? 12 : 8, { magic: true, ele: 'wind', show: i === 0 }); }); if (FREE()) Wn(p, 'storm', 4, q ? { x: q.x, y: q.y } : null); else Wn(p, 'stormDot', 4, l); S(p).v2stormAt = now(); }]] },
      phantom: { aura: [['\u96f7\u5f71', '\u4f60\u7684\u5206\u8eab\u5728\u5834\u6642\uff0c\u5168\u968a\u53d7\u5230\u7684\u55ae\u9ad4\u653b\u64ca \u22126%'], ['\u865b\u5be6\u4ea4\u932f', '\u4f60 4 \u683c\u5167\u7684\u968a\u53cb\u8ff4\u907f\u6210\u529f\u6642\uff0c\u66ff\u6253\u4ed6\u7684\u602a\u758a 1 \u5c64\u9583\u96fb\u6a19\u8a8c\uff08\u6b21\u5143\uff1a\u5168\u968a\u90fd\u7b97\uff09']],
        s: [['\u96f7\u5e7b\u5206\u8eab\uff1a\u53ec\u559a 2 \u500b\u5206\u8eab 15 \u79d2\uff0c\u5404\u8907\u88fd\u4f60\u4e00\u822c\u653b\u64ca\u7684 50%\uff1b\u5206\u8eab\u7ad9\u5728\u76ee\u6a19\u5169\u5074\uff0c\u5f15\u8d70\u4e3b\u76ee\u6a19\u5468\u570d 2 \u96bb\u602a\uff08\u6bcf\u96bb\u66ff\u4f60\u64cb 3 \u4e0b\uff09\uff08\u6b21\u5143\uff1a\u5206\u8eab\u5404\u66ff\u4e00\u4f4d\u524d\u6392\u968a\u53cb\u64cb 1 \u6b21\u653b\u64ca\uff09', function (p, t) { Bt(p, 'clone', 15, 0.5); lure(p, t, 15); }],
          ['\u5e7b\u96f7\u8ff4\u97ff\uff1a\u5168\u5834 350%\uff0c3 \u79d2\u5f8c\u5728\u4e3b\u76ee\u6a19\u6240\u5728\u7684\u4f4d\u7f6e\u518d\u6253\u4e00\u6b21\uff08\u6b21\u5143\uff1a\u8ff4\u97ff\u53ea\u6253\u89f8\u96fb\u7684\u602a ×1.3\uff09', function (p, t) { ZD(p, t, 3.5, { magic: true, ele: 'wind' }); S(p).v2echoAt = now() + 3; }],
          ['\u93e1\u96f7\uff1a12 \u79d2\u5167\u96f7\u7cfb\u6280\u80fd\u50b7\u5bb3 ×1.5\uff1b\u671f\u9593\u5206\u8eab\u4e5f\u6703\u653e\u843d\u96f7\uff08\u4f60\u7684 50%\uff09\uff0c\u6253\u4e2d\u7684\u602a 8 \u79d2\u653b\u64ca\u529b \u221210%', function (p) { Bt(p, 'mirror', 12, 0.5); Wn(p, 'mirrorBolt', 12); }]] }
    },
    paladin: {
      judge: { aura: [['\u5be9\u5224\u4e4b\u5370', '\u88ab\u4f60\u660f\u8ff7\u6216\u5be9\u5224\u7684\u602a\uff0c\u5168\u968a\u6253\u5b83\u50b7\u5bb3 +6%'], ['\u4fe1\u5f92\u7684\u7948\u79b1', '\u4f60 4 \u683c\u5167\u7684\u968a\u53cb\u56de\u5fa9 HP \u6642\uff0c\u4f60\u7684\u795e\u8056\u72c2\u8972\u8a08\u6578 +1\uff08\u6bcf 2 \u79d2\u6700\u591a 1 \u6b21\uff09\uff08\u6b21\u5143\uff1a\u5168\u968a\u90fd\u7b97\uff09']],
        s: [['\u795e\u8056\u5236\u88c1\u30fb\u9663\uff1a\u5168\u5834 300%\uff0c\u5168\u968a\u56de\u5fa9 10% HP\uff1b\u5728\u4f60\u8173\u4e0b\u756b\u9663 5 \u79d2\uff0c\u7ad9\u5728\u9663\u88e1\uff08\u4f60 2 \u683c\u5167\uff09\u7684\u968a\u53cb\u6bcf\u79d2\u56de 2%\uff08\u6b21\u5143\uff1a\u5168\u968a\u6bcf\u79d2 1.4%\uff09', function (p, t) { ZD(p, t, 3, { magic: true }); X.areaHeal(p, 0.1); Wn(p, 'circle', 5, pt(p)); }],
          ['\u61f2\u7f70\uff1a400% \u4e26\u660f\u8ff7 3 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff0c\u53e6\u5916 8 \u79d2\u653b\u901f \u221215%\uff09\uff1b\u4e3b\u76ee\u6a19\u5468\u570d 1 \u683c\u7684\u602a\u7de9\u901f 20%\uff08\u6b21\u5143\uff1a\u53e6\u5916 2 \u96bb\uff09', function (p, t) { D(p, t, 4, { magic: true }); X.stun(p, t, 3); if (t.boss) aspdT(t, 0.15, 8); (FREE() ? foes().filter(function (m) { return m !== t && dist(m, t) <= 1; }) : others(t, 2)).forEach(function (m) { slowT(m, 0.2, 8); }); }],
          ['\u5be9\u5224\u4e4b\u5149\uff1a\u5168\u5834 800%\uff1b\u4e3b\u76ee\u6a19 +20%\u3001\u96e2\u4e3b\u76ee\u6a19 2 \u683c\u4ee5\u4e0a\u7684 \u221220%\uff08\u6b21\u5143\uff1a\u88ab\u660f\u8ff7\u6216\u5be9\u5224\u7684\u602a +20%\uff09', function (p, t) { zone(p, t).forEach(function (x, i) { var a = 0; if (FREE()) { var d = dist(x, t); a = x === t ? 0.2 : d >= 2 ? -0.2 : 0; } else if (stunned(x) || X.debV(x, 'vuln') > 0) a = 0.2; D(p, x, 8, { magic: true, show: i === 0, add: a }); }); }]] },
      guard: { aura: [['\u8056\u76fe\u5e87\u852d', '\u7ad9\u5728\u4f60 3 \u683c\u5167\u7684\u968a\u53cb\u50b7\u5bb3\u6e1b\u514d +3\uff08\u6b21\u5143\uff1a\u524d\u6392 +3\u3001\u5f8c\u6392 +2\uff09'], ['\u4ee3\u79b1', '\u968a\u53cb\u55ae\u4e0b\u53d7\u5230\u8d85\u904e\u6700\u5927 HP 15% \u7684\u50b7\u5bb3\u6642\uff0c\u4f60\u5f97\u5230 5% \u6700\u5927 HP \u7684\u8b77\u76fe\uff088 \u79d2\u4e00\u6b21\uff09']],
        s: [['\u795e\u8056\u6069\u5178\u30fb\u7fa4\uff1a\u5168\u968a\u56de\u5fa9 25% HP\uff0c\u56de\u6eff\u7684\u4eba\u6ea2\u51fa\u7684\u91cf\u8b8a\u6210\u8b77\u76fe\uff1b\u96e2\u4f60\u6bcf 1 \u683c\u5c11\u56de 2%\uff0c\u6700\u4f4e 15%\uff08\u6b21\u5143\uff1a\u524d\u6392 25%\u3001\u5f8c\u6392 20%\uff09', function (p) { team().forEach(function (a) { var f = FREE() ? Math.max(0.15, 0.25 - 0.02 * Math.max(0, dist(a, p))) : (isFront(a) ? 0.25 : 0.2), amt = N(a.mhp) * f, room = N(a.mhp) - N(a.hp); healTo(a, amt); if (amt > room) shieldTo(a, amt - room, N(a.mhp) * 0.25, 10); }); }],
          ['\u795e\u8056\u5c4f\u969c\uff1a8 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221240%\uff1b\u4f60\u5468\u570d 4×4 \u7684\u5149\u7f69\u88e1\u7684\u968a\u53cb\u5403\u4e00\u534a\uff0c\u6253\u9032\u5149\u7f69\u7684\u602a 8 \u79d2\u653b\u901f \u221215%\uff08\u6b21\u5143\uff1a\u5168\u968a\u5403\u4e00\u534a\uff0c\u6253\u4f60\u7684\u602a\u653b\u901f \u221215%\uff09', function (p) { SE(p).evoBuf = now() + 8; Wn(p, 'aegis', 8, pt(p)); }],
          ['\u5316\u8eab\u964d\u81e8\uff1a15 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 ×1.5\u3001\u6bcf\u79d2\u56de 3% HP\uff1b\u671f\u9593\u795e\u8056\u5341\u5b57\u67b6\u50b7\u5bb3 +50%\uff0c\u6bcf\u79d2\u56de\u5fa9\u4e5f\u5206\u7d66 HP \u6700\u4f4e\u7684\u968a\u53cb', function (p) { SE(p).evoRage = now() + 15; SE(p).evoRegen = now() + 15; Wn(p, 'avatar', 15); }]] },
      oath: { aura: [['\u8056\u8a93\u4e4b\u65d7', '\u4f60\u6bcf\u660f\u8ff7\u4e00\u96bb\u602a\uff0c\u5728\u7260\u8173\u4e0b\u63d2\u4e00\u9762 4 \u79d2\u5c0f\u8056\u65d7\uff0c\u65d7\u5b50 3×3 \u5167\u7684\u968a\u53cb\u53d7\u5230\u7684\u50b7\u5bb3 \u22128%\uff08\u6b21\u5143\uff1a\u5168\u968a 4 \u79d2\u53d7\u50b7 \u22125%\uff09'], ['\u8a93\u8a00\u56de\u61c9', '\u968a\u53cb\u6bcf\u6b21\u6cbb\u7642\u5225\u4eba\uff0c\u4f60\u4e0b\u4e00\u6b21\u795e\u8056\u72c2\u8972 +20%\uff08\u6700\u591a +60%\uff09']],
        s: [['\u8056\u8a93\u4e4b\u9663\uff1a12 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221235%\uff1b\u9663\u5728\u4f60\u8173\u4e0b 8×8\uff0c\u7ad9\u51fa\u53bb\u5c31\u6c92\u6709\uff1b\u9663\u88e1\u7684\u6575\u4eba\u653b\u64ca\u529b \u221210%\uff08\u6b21\u5143\uff1a\u5168\u968a\uff0c\u4e3b\u76ee\u6a19\u653b\u64ca\u529b \u221210%\uff09', function (p, t) { var q = pt(p); Wn(p, 'oathZone', 12, q ? { x: q.x, y: q.y } : null); if (!FREE() && t) weakT(t, 0.1, 12); }],
          ['\u8056\u5149\u865f\u4ee4\uff1a\u5168\u968a\u56de\u5fa9\u6700\u5927 HP 25%\uff0c\u89e3\u9664\u8ca0\u9762\u72c0\u614b\uff1b\u6bcf\u89e3\u9664\u4e00\u500b\uff0c\u90a3\u4f4d\u968a\u53cb\u591a 3% \u6700\u5927 HP \u7684\u8b77\u76fe', function (p) { team().forEach(function (a) { healTo(a, N(a.mhp) * 0.25); var n = cleanseAll(a); if (n) shieldTo(a, N(a.mhp) * 0.03 * n, N(a.mhp) * 0.3, 10); }); }],
          ['\u5929\u4f7f\u964d\u81e8\uff1a15 \u79d2\u5167\u5168\u968a\u9020\u6210\u7684\u50b7\u5bb3 +20%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u221220%\uff1b\u5929\u4f7f\u8ddf\u8457\u4f60\uff0c\u96e2\u4f60 8 \u683c\u5916\u7684\u968a\u53cb\u6548\u679c\u6e1b\u534a\uff08\u6b21\u5143\uff1a\u5168\u968a\u6eff\u984d\uff0c\u5f8c\u6392\u968a\u53cb\u53e6\u5916 +5% \u50b7\u5bb3\uff09', function (p) { Wn(p, 'angel', 15); }]] },
      spirit: { aura: [['\u5143\u7d20\u795d\u8056', '\u4f60\u8b93\u602a\u9677\u5165\u7684\u5c6c\u6027\u5f31\u9ede\uff0c\u5168\u968a\u6253\u90a3\u500b\u5c6c\u6027 +10%'], ['\u7cbe\u9748\u7684\u56de\u79ae', '\u4f60 4 \u683c\u5167\u7684\u968a\u53cb\u6253\u51fa\u5c6c\u6027\u50b7\u5bb3\u6642 8% \u8b93\u76ee\u6a19\u9677\u5165\u8a72\u5c6c\u6027\u5f31\u9ede 3 \u79d2\uff08\u6b21\u5143\uff1a\u5168\u968a 6%\uff09']],
        s: [['\u56db\u5143\u8056\u528d\uff1a\u55ae\u9ad4\u56db\u5c6c\u6027\u5404 200%\uff1b\u76ee\u6a19\u539f\u672c\u6709\u90a3\u500b\u5c6c\u6027\u5f31\u9ede\u6642\uff0c\u90a3\u4e00\u6bb5 ×1.5 \u4e26\u5ef6\u9577\u5f31\u9ede 3 \u79d2', function (p, t) { WEAKS.forEach(function (e, i) { var w = hasWeakE(t, e); D(p, t, 2, { magic: true, ele: e, show: i === 0, add: w ? 0.5 : 0 }); if (w) weakEle(t, e, 3 + 3); }); }],
          ['\u5143\u7d20\u5be9\u5224\uff1a\u5168\u5834 400%\uff0c\u6bcf\u96bb\u9677\u5165\u4e00\u7a2e\u5c6c\u6027\u5f31\u9ede 5 \u79d2\uff1b\u4e3b\u76ee\u6a19\u4e00\u7a2e\u3001\u5468\u570d\u7684\u53e6\u4e00\u7a2e\uff08\u6b21\u5143\uff1a\u7167\u8f2a\u66ff\u5206\u914d\uff0c\u4e0d\u91cd\u8907\uff09', function (p, t) { var k = Math.floor(Math.random() * 4); zone(p, t).forEach(function (x, i) { D(p, x, 4, { magic: true, show: i === 0 }); var e = FREE() ? WEAKS[(k + (x === t ? 0 : 1)) % 4] : WEAKS[(k + i) % 4]; weakEle(x, e, 5); }); }],
          ['\u7cbe\u9748\u738b\u4e4b\u528d\uff1a15 \u79d2\u5167\u4e00\u822c\u653b\u64ca\u5168\u90e8\u7b97\u5c6c\u6027\u5f31\u9ede\uff1b\u6bcf\u7b2c 5 \u4e0b\u4e00\u822c\u653b\u64ca\u653e\u51fa\u4e00\u9053\u5143\u7d20\u528d\u6c23\uff0c\u4e00\u76f4\u7dda 3 \u683c\u5404 80%\uff08\u6b21\u5143\uff1a\u53e6\u5916 1 \u96bb 80%\uff09', function (p) { Bt(p, 'elem', 15, 1); Wn(p, 'kingSword', 15); S(p).v2ksN = 0; }]] },
      radiant: { aura: [['\u8056\u5149\u6298\u5c04', '\u4f60\u7684\u5be9\u5224\u6253\u4e2d\u7684\u602a\uff0c5 \u79d2\u5167\u5168\u968a\u9b54\u6cd5\u50b7\u5bb3 +8%'], ['\u4fe1\u4ef0\u4e4b\u706b', '\u4f60 4 \u683c\u5167\u7684\u968a\u53cb\u6bcf\u65bd\u653e\u4e00\u6b21\u6cd5\u8853\uff0c\u4f60\u7684\u5be9\u5224\u51b7\u537b \u22120.5 \u79d2\uff08\u6b21\u5143\uff1a\u5168\u968a\uff0c\u22120.3 \u79d2\uff09']],
        s: [['\u5929\u5149\u5be9\u5224\uff1a\u5168\u5834 450% \u9b54\u6cd5\uff1b\u6253\u4e2d\u7684\u4e0d\u6b7b\u3001\u60e1\u9b54\u7cfb 8 \u79d2\u653b\u64ca\u529b \u221220%\uff0c\u5176\u4ed6 \u221210%', function (p, t) { zone(p, t).forEach(function (x, i) { D(p, x, 4.5, { magic: true, show: i === 0 }); weakT(x, /\u4e0d\u6b7b|\u60e1\u9b54/.test(String(x.race || '')) ? 0.2 : 0.1, 8); }); }],
          ['\u8056\u5149\u4e4b\u96e8\uff1a8 \u79d2\u5167\u6bcf\u79d2 120% \u9b54\u6cd5\uff1b\u96e8\u843d\u5728\u4e3b\u76ee\u6a19\u6240\u5728\u7684 4×4\u3001\u56fa\u5b9a\u5728\u5730\u4e0a\uff0c\u7ad9\u5728\u96e8\u88e1\u7684\u968a\u53cb\u6bcf\u79d2\u56de 1%\uff08\u6b21\u5143\uff1a\u5168\u5834\u6bcf\u79d2 84%\uff0c\u5168\u968a\u6bcf\u79d2\u56de 0.7%\uff09', function (p, t) { var q = pt(t); Wn(p, 'rain', 8, q ? { x: q.x, y: q.y } : null); S(p).v2rainAt = now(); }],
          ['\u795e\u7f70\uff1a\u55ae\u9ad4 900% \u9b54\u6cd5\uff0c\u660f\u8ff7 2 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\uff1b\u885d\u64ca\u628a\u5468\u570d 1 \u683c\u7684\u602a\u5f80\u5916\u63a8 1 \u683c\uff08\u6b21\u5143\uff1a\u53e6\u5916 2 \u96bb 1 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +10%\uff09', function (p, t) { D(p, t, 9, { magic: true }); X.stun(p, t, 2); var c = pt(t); if (FREE()) foes().filter(function (m) { return m !== t && dist(m, t) <= 1; }).forEach(function (m) { push(m, c, 1); }); else others(t, 2).forEach(vuln10); }]] }
    },
    darkknight: {
      avenger: { aura: [['\u5fa9\u4ec7\u5951\u7d04', '\u968a\u53cb\u88ab\u6253\u6642\uff0c\u6253\u4ed6\u7684\u90a3\u96bb\u602a 5 \u79d2\u5167\u53d7\u5230\u4f60\u7684\u528d\u6c23 +30%'], ['\u82e6\u75db\u56de\u994b', '\u4f60 4 \u683c\u5167\u7684\u968a\u53cb\u55ae\u4e0b\u53d7\u5230\u8d85\u904e\u6700\u5927 HP 10% \u7684\u50b7\u5bb3\u6642\uff0c\u4f60\u5f97\u5230 1 \u96bb\u865b\u7a7a\u7684\u4f7f\u9b54\uff0815 \u79d2\u4e00\u6b21\uff09\uff08\u6b21\u5143\uff1a\u5168\u968a\u90fd\u7b97\uff0c20 \u79d2\u4e00\u6b21\uff09']],
        s: [['\u5fa9\u4ec7\u660f\u8ff7\uff1a300% \u4e26\u660f\u8ff7 2 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\uff1b\u512a\u5148\u6253\u6700\u5f8c\u4e00\u96bb\u6253\u4f60\u7684\u602a\uff0c\u7260\u660f\u8ff7\u671f\u9593\u653b\u64ca\u529b \u221215%', function (p, t) { var x = alive(S(p).v2lastMob) ? S(p).v2lastMob : t; D(p, x, 3); X.stun(p, x, 2); weakT(x, 0.15, 2); }],
          ['\u5e7b\u5f71\u8ff4\u907f\uff1a10 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%\uff1b\u671f\u9593\u6bcf\u6b21\u8ff4\u907f\uff0c\u4e0b\u4e00\u5200 +30%\uff0c\u4e26\u9583\u5230\u6253\u4f60\u7684\u90a3\u96bb\u602a\u80cc\u5f8c\uff08\u6b21\u5143\uff1a\u53ea\u6709\u4e0b\u4e00\u5200 +30%\uff09', function (p) { SE(p).evoBuf = now() + 10; Wn(p, 'phantom', 10); }],
          ['\u5361\u5442\u666e\u7d22\u30fb\u589c\uff1a\u5168\u5834 900%\uff1b\u6700\u8fd1 60 \u79d2\u4f60\u6bcf\u53d7\u5230 10% \u6700\u5927 HP \u7684\u50b7\u5bb3\uff0c\u9019\u4e00\u62db +5%\uff08\u6700\u591a +30%\uff09', function (p, t) { var hurt = painSum(p), a = Math.min(0.3, 0.05 * Math.floor(hurt / Math.max(1, N(p.mhp) * 0.1))); ZD(p, t, 9, { magic: true, add: a }); }]] },
      demon: { aura: [['\u8840\u4e4b\u76db\u5bb4', '\u4f60\u5438\u5230\u7684 HP \u6709 10% \u5206\u7d66 HP \u6700\u4f4e\u7684\u968a\u53cb'], ['\u737b\u796d', '\u4f60 4 \u683c\u5167\u7684\u968a\u53cb\u6253\u5012\u602a\u6642\uff0c\u4f60\u4e0b\u4e00\u6b21\u653b\u64ca\u7684\u5438\u8840 ×2\uff08\u6b21\u5143\uff1a\u5168\u968a\u90fd\u7b97\uff09']],
        s: [['\u6df1\u6df5\u9ed1\u624b\uff1a\u76ee\u6a19 15 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +20%\uff0c8 \u79d2\u7de9\u901f 15%\uff1b\u9ed1\u624b\u628a\u76ee\u6a19\u62c9\u5230\u4f60\u9762\u524d\uff08\u6b21\u5143\uff1a\u6539\u6210 1 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3\u518d +10%\uff09', function (p, t) { X.deb(t, 'vuln', 0.2, 15); slowT(t, 0.15, 8); if (FREE()) pull(t, pt(p), 8); else vuln10(t); }],
          ['\u8b8a\u5f62\u602a\u738b\u30fb\u9192\uff1a15 \u79d2\u5167\u6bcf\u6b21\u653b\u64ca 20% \u9023\u6253 2 \u4e0b\u3001\u5438\u8840 5%\uff1b\u671f\u9593\u6253\u5012\u602a\u7acb\u523b\u5f97\u5230 1 \u96bb\u865b\u7a7a\u7684\u4f7f\u9b54', function (p) { SE(p).evoLeech = now() + 15; Wn(p, 'morph', 15); }],
          ['\u865b\u7a7a\u541e\u566c\uff1a\u55ae\u9ad4 1200% \u9b54\u6cd5\uff0c\u56de\u5fa9\u9020\u6210\u50b7\u5bb3\u7684 30%\uff1b\u56de\u5fa9\u6ea2\u51fa\u7684\u91cf\u8b8a\u6210\u8b77\u76fe\uff08\u6700\u591a 20% \u6700\u5927 HP\uff0c10 \u79d2\uff09', function (p, t) { var v = D(p, t, 12, { magic: true }), h = v * 0.3, room = N(p.mhp) - N(p.hp); X.heal(p, h); if (h > room) shieldTo(p, h - room, N(p.mhp) * 0.2, 10); }]] },
      steel: { aura: [['\u9ed1\u92fc\u4e4b\u58c1', '\u7ad9\u5728\u4f60\u8eab\u5f8c 2 \u683c\u5167\u7684\u968a\u53cb\u53d7\u5230\u7684\u50b7\u5bb3 \u22128%\uff08\u6b21\u5143\uff1a\u5f8c\u6392\u968a\u53cb\uff09'], ['\u92fc\u9435\u8a93\u7d04', '\u968a\u53cb\u88ab\u6253\u6642\uff0c\u4f60 5% \u6a5f\u7387\u5c0d\u6253\u4ed6\u7684\u602a\u53cd\u64ca 100%\uff08\u6bcf\u79d2\u6700\u591a 1 \u6b21\uff09']],
        s: [['\u9ed1\u92fc\u53cd\u64ca\uff1a10 \u79d2\u5167\u88ab\u6253\u5c31\u53cd\u64ca 200%\uff1b\u53cd\u64ca\u6253\u4e2d\u7684\u602a 8 \u79d2\u653b\u901f \u221215%', function (p) { Bt(p, 'counter', 10, 2); Wn(p, 'steelSlow', 10); }],
          ['\u92fc\u4e4b\u610f\u5fd7\uff1a12 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221240%\uff1b\u4f60\u5468\u570d 2 \u683c\u7684\u602a\u88ab\u5632\u8af7\u4f86\u6253\u4f60\uff08\u6b21\u5143\uff1a\u4e3b\u76ee\u6a19\u548c\u53e6\u5916 1 \u96bb\uff09', function (p, t) { Bt(p, 'taken', 12, 0.4); (FREE() ? within(pt(p), 2) : (t ? [t].concat(others(t, 1)) : [])).forEach(function (m) { taunt(m, 12); }); }],
          ['\u9ed1\u92fc\u65b7\u7f6a\uff1a\u55ae\u9ad4 700%\uff0c\u5c0d\u525b\u6253\u904e\u4f60\u7684\u76ee\u6a19\u518d ×1.5\uff1b\u65ac\u64ca\u5f80\u524d\u4e00\u76f4\u7dda 3 \u683c\u5404 50%\uff08\u6b21\u5143\uff1a\u53e6\u5916 1 \u96bb 50%\uff09', function (p, t) { var sc = S(p).v2lastMob === t ? 10.5 : 7; D(p, t, sc); (FREE() ? line(t, 3) : others(t, 1)).forEach(function (m) { D(p, m, sc * 0.5, { show: false }); }); }]] },
      curse: { aura: [['\u95c7\u5492\u8513\u5ef6', '\u4f60\u7684\u528d\u6c23\u6253\u4e2d\u7684\u602a\uff0c5 \u79d2\u5167\u5168\u968a\u9b54\u6cd5\u50b7\u5bb3 +6%'], ['\u5492\u529b\u56de\u6536', '\u4f60 4 \u683c\u5167\u7684\u968a\u53cb\u6253\u4e2d\u88ab\u8a5b\u5492\u7684\u602a\uff0c\u4f60\u7684\u4e0b\u4e00\u9053\u528d\u6c23 +10%\uff08\u6700\u591a +30%\uff09\uff08\u6b21\u5143\uff1a\u5168\u968a\u90fd\u7b97\uff09']],
        s: [['\u6df1\u6df5\u528d\u96e8\uff1a\u5168\u5834 400% \u9b54\u6cd5\uff1b\u528d\u96e8\u5728\u4e3b\u76ee\u6a19\u5468\u570d\u7559\u4e0b 3 \u79d2\u95c7\u6cbc\uff0c\u88e1\u9762\u7684\u602a\u7de9\u901f 15%\uff08\u6b21\u5143\uff1a\u5168\u5834\u7de9\u901f 15%\uff0c3 \u79d2\uff09', function (p, t) { ZD(p, t, 4, { magic: true }); if (FREE()) { var q = pt(t); Wn(p, 'bog', 3, q ? { x: q.x, y: q.y } : null); } else foes().forEach(function (m) { slowT(m, 0.15, 3); }); }],
          ['\u95c7\u4e4b\u8a5b\u5492\uff1a\u5168\u5834 10 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +20%\u3001\u653b\u64ca\u529b \u221210%\uff088 \u79d2\uff09\uff1b\u8a5b\u5492\u671f\u9593\u88ab\u6253\u5012\u7684\u602a\u70b8\u958b\uff0c\u5468\u570d 1 \u683c\u518d 100%\uff08\u6b21\u5143\uff1a\u53e6\u5916 1 \u96bb\uff09', function (p, t) { zone(p, t).forEach(function (x) { X.deb(x, 'vuln', 0.2, 10); mOn(x, 'curse', 10, p); weakT(x, 0.1, 8); }); }],
          ['\u7d42\u7109\u528d\uff1a\u5168\u5834 700% \u9b54\u6cd5\uff1b\u8eab\u4e0a\u6709\u8a5b\u5492\u7684\u602a +25%\uff0c\u6253\u5b8c\u6e05\u6389\u8a5b\u5492', function (p, t) { zone(p, t).forEach(function (x, i) { var c = mV(x, 'curse'); D(p, x, 7, { magic: true, show: i === 0, add: c ? 0.25 : 0 }); if (c) { mv(x).curse = null; X.deb(x, 'vuln', 0, 0); } }); }]] },
      drake: { aura: [['\u9f8d\u9b42\u5171\u9cf4', '\u4f60\u5438\u8840\u6642\uff0c\u5168\u968a 3 \u79d2\u5167\u5c0d\u9f8d\u7cfb\u602a\u50b7\u5bb3 +8%'], ['\u95c7\u9c57', '\u4f60 4 \u683c\u5167\u7684\u968a\u53cb\u6bcf\u547d\u4e2d 8 \u4e0b\uff0c\u4f60\u7684\u4e0b\u4e00\u9053\u528d\u6c23 +20%\uff08\u6b21\u5143\uff1a\u5168\u968a\u90fd\u7b97\uff0c+15%\uff09']],
        s: [['\u95c7\u9f8d\u5410\u606f\uff1a\u5168\u5834 400% \u9b54\u6cd5\uff0c\u50b7\u5bb3\u7684 15% \u8f49\u6210 HP\uff1b\u6253\u4e2d\u7684\u602a 8 \u79d2\u653b\u901f \u221210%', function (p, t) { var v = 0; zone(p, t).forEach(function (x, i) { v += D(p, x, 4, { magic: true, show: i === 0 }); aspdT(x, 0.1, 8); }); X.heal(p, v * 0.15); }],
          ['\u9f8d\u9b42\u9644\u8eab\uff1a12 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 ×1.5\u3001\u5438\u8840 ×2\uff1b\u671f\u9593\u6bcf\u9053\u528d\u6c23\u90fd\u5438 4% \u7684\u8840', function (p) { Bt(p, 'dmg', 12, 0.5); Bt(p, 'leech2', 12, 1); Wn(p, 'drakeWave', 12); }],
          ['\u95c7\u9f8d\u5929\u964d\uff1a\u55ae\u9ad4 900%\uff1b\u843d\u5730\u6642\u5468\u570d 1 \u683c\u7684\u602a\u5404 200%\uff08\u6b21\u5143\uff1a\u53e6\u5916 2 \u96bb\u5404 200%\uff09', function (p, t) { D(p, t, 9); (FREE() ? foes().filter(function (m) { return m !== t && dist(m, t) <= 1; }) : others(t, 2)).forEach(function (m) { D(p, m, 2, { show: false }); }); }]] }
    },
    runeblade: {
      ace: { aura: [['\u7bc0\u594f', '\u4f60\u7684\u653b\u64ca\u9069\u61c9\u6bcf 2 \u968e\uff0c\u5168\u968a\u6253\u4f60\u6b63\u5728\u6253\u7684\u90a3\u96bb\u602a\u50b7\u5bb3 +1%\uff08\u6700\u591a +3%\uff09'], ['\u63a5\u529b', '\u4f60 4 \u683c\u5167\u7684\u968a\u53cb\u6253\u4e2d\u4f60\u7684\u4e3b\u76ee\u6a19\u6642\uff0c\u4f60\u7684\u653b\u64ca\u9069\u61c9 15% \u518d +1 \u968e\uff08\u6b21\u5143\uff1a\u5168\u968a 10%\uff09']],
        s: [['\u7b26\u77f3\u9663\uff1a\u5168\u5834 300% \u4e26\u660f\u8ff7 1 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09\uff1b\u7b26\u77f3\u9663\u56fa\u5b9a\u5728\u5730\u4e0a 3 \u79d2\uff0c\u88e1\u9762\u7684\u602a\u653b\u901f \u221215%\uff08\u6b21\u5143\uff1a\u5168\u5834\uff09', function (p, t) { zone(p, t).forEach(function (x, i) { D(p, x, 3, { magic: true, show: i === 0 }); X.stun(p, x, 1); aspdT(x, 0.15, 3); }); }],
          ['\u5200\u528d\u4e82\u821e\uff1a\u55ae\u9ad4\u9023\u65ac 8 \u4e0b\u5404 120%\uff1b\u7b2c 8 \u4e0b\u628a\u76ee\u6a19\u64ca\u9000 1 \u683c\uff08\u6b21\u5143\uff1a\u6539\u6210 1 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +10%\uff0c\u653b\u64ca\u9069\u61c9 +1 \u968e\uff09', function (p, t) { for (var i = 0; i < 8; i++) D(p, t, 1.2, { show: i === 0 }); if (FREE()) push(t, pt(p), 1); else { vuln10(t); adaptAdd(p, 1); } }],
          ['\u4e09\u4f4d\u4e00\u9ad4\u30fb\u6975\uff1a\u55ae\u9ad4 1000%\uff1b\u653b\u64ca\u9069\u61c9\u6eff\u968e\u6642\u65bd\u653e\uff0c\u9019\u4e00\u62db\u7b97 3 \u6b21\u547d\u4e2d\uff08\u5404\u758a\u9069\u61c9\u3001\u5404\u89f8\u767c\u7b26\u77f3\u6253\u64ca\u9019\u985e\u88ab\u52d5\uff09', function (p, t) { var full = N(S(p).cnt.adapt) >= adaptMax(p), v = D(p, t, 10); if (full) { adaptAdd(p, 1); for (var k = 0; k < 3; k++) (p.skills || []).forEach(function (id) { var s = SK[id]; if (s && s.hit && s.cls === 'runeblade' && id !== 'sk_aw_runeblade_weapon') try { s.hit(p, t, v / 3, { kind: 'melee' }, S(p)); } catch (e) {} }); } }]] },
      life: { aura: [['\u751f\u547d\u4e4b\u6cc9', '\u7ad9\u5728\u4f60 4 \u683c\u5167\u7684\u968a\u53cb\u6bcf 5 \u79d2\u56de 1% HP\uff08\u6b21\u5143\uff1a\u5168\u968a 0.7%\uff09'], ['\u751f\u751f\u4e0d\u606f', '\u968a\u53cb\u88ab\u6cbb\u7642\u6642\uff0c\u4f60\u7684 LFE +5\uff0c10 \u79d2\uff08\u6700\u591a +25\uff09']],
        s: [['\u751f\u547d\u6d41\u30fb\u6e67\uff1a\u5168\u968a\u56de\u5fa9 20% HP\uff1b\u4f60 4 \u683c\u5167\u7684\u968a\u53cb\u591a\u56de 5%\uff08\u6b21\u5143\uff1a\u524d\u6392\u968a\u53cb\u591a\u56de 5%\uff09', function (p) { team().forEach(function (a) { var x = FREE() ? (dist(a, p) <= 4 ? 0.25 : 0.2) : (isFront(a) ? 0.25 : 0.2); healTo(a, N(a.mhp) * x); }); }],
          ['\u751f\u547d\u8b77\u76fe\uff1a10 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221240%\uff1b\u4f60\u6bcf\u88ab\u6253\u4e00\u4e0b\uff0cHP \u6700\u4f4e\u7684\u968a\u53cb\u56de 1%', function (p) { SE(p).evoBuf = now() + 10; Wn(p, 'lifeShield', 10); }],
          ['\u4e16\u754c\u6a39\u4e4b\u606f\uff1a\u5168\u968a\u56de\u6eff HP\uff0c10 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221230%\uff1b\u8173\u4e0b\u9577\u51fa\u4e16\u754c\u6a39 10 \u79d2\uff0c\u6a39 6×6 \u5167\u7684\u968a\u53cb\u6b7b\u4ea1\u6703\u4fdd\u7559 1 HP \u4e00\u6b21\uff08\u6b21\u5143\uff1a\u5168\u968a\u5404\u4e00\u6b21\uff09', function (p) { X.areaHeal(p, 1); SE(p).evoBuf = now() + 10; var q = pt(p); Wn(p, 'tree', 10, q ? { x: q.x, y: q.y } : null); S(p).v2treeUsed = new WeakSet(); }]] },
      rune: { aura: [['\u7b26\u6587\u5171\u632f', '\u4f60\u7684\u7b26\u77f3\u7206\u88c2\u6253\u4e2d\u7684\u602a\uff0c5 \u79d2\u5167\u5168\u968a\u9b54\u6cd5\u50b7\u5bb3 +8%'], ['\u523b\u6587', '\u4f60 4 \u683c\u5167\u7684\u968a\u53cb\u65bd\u653e\u6cd5\u8853\u6642\uff0c\u4f60\u7684\u4e0b\u4e00\u6b21\u7b26\u77f3\u7206\u88c2 +10%\uff08\u6700\u591a +30%\uff09\uff08\u6b21\u5143\uff1a\u5168\u968a\u90fd\u7b97\uff09']],
        s: [['\u7b26\u6587\u98a8\u66b4\uff1a\u5168\u5834 400% \u9b54\u6cd5\uff1b\u6253\u4e2d\u7684\u602a 8 \u79d2\u653b\u64ca\u529b \u221210%\u3001\u7de9\u901f 10%', function (p, t) { zone(p, t).forEach(function (x, i) { D(p, x, 4, { magic: true, show: i === 0 }); weakT(x, 0.1, 8); slowT(x, 0.1, 8); }); }],
          ['\u7b26\u6587\u523b\u5370\uff1a\u5168\u5834 10 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +20%\uff1b\u523b\u5370\u523b\u5728\u4e3b\u76ee\u6a19\u5468\u570d 3×3 \u7684\u5730\u4e0a\uff0c\u602a\u8d70\u51fa\u53bb\u5c31\u6c92\u6709\uff08\u6b21\u5143\uff1a\u5168\u5834\uff0c\u523b\u5370\u671f\u9593\u88ab\u6253\u5012\u7684\u602a\u628a\u523b\u5370\u50b3\u7d66\u53e6\u5916 1 \u96bb\uff09', function (p, t) { var q = pt(t); zone(p, t).forEach(function (x) { X.deb(x, 'vuln', 0.2, 10); mOn(x, 'rune', 10, p); }); Wn(p, 'runeGround', 10, q ? { x: q.x, y: q.y } : null); }],
          ['\u53e4\u7b26\u89e3\u653e\uff1a\u7b26\u77f3\u7206\u88c2\u7acb\u523b\u9023\u653e 5 \u6b21\uff0c\u8f2a\u6d41\u6253\u4e0d\u540c\u7684\u602a', function (p, t) { var sc = 1 + X.LFE(p) * 3 / Math.max(1, X.base(p)), l = zone(p, t); if (!l.length) l = [t]; for (var i = 0; i < 5; i++) D(p, l[i % l.length], sc, { magic: true, src: 'rburst', show: i === 0 }); }]] },
      shadow: { aura: [['\u5f71\u6b65\u5171\u4eab', '\u4f60\u8ff4\u907f\u6210\u529f\u6642\uff0c\u5168\u968a 3 \u79d2\u5167\u6253\u90a3\u96bb\u602a\u50b7\u5bb3 +6%'], ['\u5f71\u5b50\u56de\u8072', '\u4f60 4 \u683c\u5167\u7684\u968a\u53cb\u8ff4\u907f\u6210\u529f\uff0c\u4f60\u7684\u4e0b\u4e00\u64ca +25%\uff088 \u79d2\u4e00\u6b21\uff09\uff08\u6b21\u5143\uff1a\u5168\u968a\uff0c10 \u79d2\u4e00\u6b21\uff09']],
        s: [['\u5f71\u5203\u5343\u65ac\uff1a\u55ae\u9ad4 10 \u6bb5\u5404 70%\uff1b\u6bcf\u4e00\u4e0b\u90fd\u5f9e\u80cc\u5f8c\u780d\uff0c\u5404 +25%\uff08\u6b21\u5143\uff1a\u6bcf 3 \u4e0b\u7b97 1 \u6b21\uff09', function (p, t) { for (var i = 0; i < 10; i++) D(p, t, 0.7, { show: i === 0, add: (FREE() || i % 3 === 2) ? 0.25 : 0 }); }],
          ['\u5f71\u9041\uff1a5 \u79d2\u5167\u5fc5\u5b9a\u8ff4\u907f\u4e00\u822c\u653b\u64ca\uff1b\u6bcf\u8ff4\u907f\u4e00\u6b21\uff0c\u6253\u4f60\u7684\u602a 8 \u79d2\u653b\u64ca\u529b \u22125%\uff08\u6700\u591a \u221220%\uff09', function (p) { Bt(p, 'dodge', 5, 1); }],
          ['\u5f71\u821e\uff1a\u5168\u5834 500%\uff0c\u6bcf\u96bb 30% \u6a5f\u7387\u518d\u6253\u4e00\u6b21\uff1b\u6253\u5b8c\u505c\u5728\u4e3b\u76ee\u6a19\u80cc\u5f8c\uff0c\u4e0b\u4e00\u64ca +25%\uff08\u6b21\u5143\uff1a\u53ea\u6709\u4e0b\u4e00\u64ca +25%\uff09', function (p, t) { zone(p, t).forEach(function (x, i) { D(p, x, 5, { show: i === 0 }); if (chance(0.3)) D(p, x, 5, { show: false }); }); if (FREE() && t) { var L = pt(p), q = pt(t); if (L && q) blink({ x: q.x + Math.sign(q.x - L.x), y: q.y + Math.sign(q.y - L.y) }); } S(p).v2next = 0.25; }]] },
      mirror: { aura: [['\u93e1\u50cf\u63a9\u8b77', '\u4f60\u7684\u5e7b\u5f71\u5728\u5834\u6642\uff0c\u5168\u968a\u53d7\u5230\u7684\u55ae\u9ad4\u653b\u64ca \u22126%'], ['\u865b\u5f71\u63a5\u66ff', '\u4f60 4 \u683c\u5167\u7684\u968a\u53cb HP \u4f4e\u65bc 30% \u6642\uff0c\u4f60\u7684\u4e00\u500b\u5e7b\u5f71\u8dd1\u904e\u53bb\u66ff\u4ed6\u64cb 1 \u6b21\uff0815 \u79d2\u4e00\u6b21\uff09\uff08\u6b21\u5143\uff1a\u5168\u968a\uff0c20 \u79d2\u4e00\u6b21\uff09']],
        s: [['\u93e1\u82b1\u528d\u821e\uff1a\u53ec\u559a 2 \u500b\u5e7b\u5f71 15 \u79d2\uff0c\u5404\u6253\u4f60\u4e00\u822c\u653b\u64ca\u7684 40%\uff1b\u5e7b\u5f71\u7ad9\u5728\u4e3b\u76ee\u6a19\u5169\u5074\uff0c\u5404\u5438\u5f15 1 \u96bb\u5468\u570d\u7684\u602a\uff08\u6bcf\u96bb\u66ff\u4f60\u64cb 3 \u4e0b\uff09\uff08\u6b21\u5143\uff1a\u5e7b\u5f71\u5404\u66ff\u4e00\u4f4d\u524d\u6392\u968a\u53cb\u64cb 1 \u6b21\u653b\u64ca\uff09', function (p, t) { Bt(p, 'clone', 15, 0.4); lure(p, t, 15); }],
          ['\u5e7b\u5883\uff1a\u5168\u5834 10 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 \u221230%\u3001\u7de9\u901f 10%\uff1b\u671f\u9593\u6253\u4f60\u7684\u602a 10% \u6253\u5230\u5e7b\u5f71', function (p, t) { zone(p, t).forEach(function (x) { X.deb(x, 'weak', 0.3, 10); slowT(x, 0.1, 10); }); Wn(p, 'illusion', 10); }],
          ['\u5343\u5f71\u528d\uff1a\u5168\u5834 600%\uff1b\u5834\u4e0a\u6bcf\u500b\u5e7b\u5f71\u8b93\u9019\u4e00\u62db +15%\uff0c\u6253\u5b8c\u5e7b\u5f71\u6642\u9593\u91cd\u7f6e\u6210 15 \u79d2', function (p, t) { var c = Bv(p, 'clone'); ZD(p, t, 6, { add: c ? 0.3 : 0 }); if (c) Bt(p, 'clone', 15, c); }]] }
    }
  };
  var WEAKS = ['fire', 'water', 'wind', 'earth'];
  var weakEle = function (m, e, sec) { status(m, e + 'Vulnerability', sec || 5, 0.2); };
  var hasWeakE = function (m, e) { try { var a = R(); return !!(a && a.hasStatus(m, e + 'Vulnerability')); } catch (er) { return false; } };
  var isDragon = function (m) { return !!(m && (/\u5b89\u5854\u745e\u65af|\u6cd5\u5229\u6602|\u6797\u5fb7\u62dc\u723e|\u5df4\u62c9\u5361\u65af/.test(m.n || '') || /^(\u9f8d|\u98db\u9f8d|\u9f8d\u9f9c)$/.test(m.race || ''))); };
  
  var LURE = new WeakMap(), BLOCK = new WeakMap();
  var lure = function (p, t, sec) {
    if (FREE()) others(t, 2).forEach(function (m) { LURE.set(m, { n: 3, u: now() + sec }); });
    else team().filter(isFront).forEach(function (a) { BLOCK.set(a, 1); });
  };
  
  var pain = function (p, v) { var s = S(p), l = s.v2pain || (s.v2pain = []); l.push([now(), v]); while (l.length && l[0][0] < now() - 60) l.shift(); };
  var painSum = function (p) { var l = S(p).v2pain || []; return l.reduce(function (a, x) { return x[0] >= now() - 60 ? a + x[1] : a; }, 0); };

  
  var PAS = {
    'berserker.rage.1': ['\u6bcf\u6b21\u653b\u64ca 10% \u9023\u6253 2 \u4e0b', { chain: 0.10 }],
    'berserker.rage.2': ['\u6bba\u7d05\u773c\uff1a\u9023\u7e8c\u6253\u540c\u4e00\u96bb\uff0c\u6bcf 5 \u4e0b\u50b7\u5bb3 +2%\uff08\u6700\u591a +10%\uff0c\u63db\u76ee\u6a19\u6b78\u96f6\uff09', { redeye: 1 }],
    'thunder.valk.2': ['\u5973\u6b66\u795e\u4e4b\u773c\uff1a\u6253\u89f8\u96fb\u4e2d\u7684\u76ee\u6a19\u50b7\u5bb3 +8%', { dealt: function (p, t) { return shocked(t) ? 1.08 : 1; } }],
    'thunder.wind.2': ['\u6bcf\u6b21\u653b\u64ca 10% \u9023\u6253 2 \u4e0b\uff0c\u7b2c\u4e8c\u4e0b\u662f\u98a8\u5c6c\u6027', { chain: 0.10, chainWind: 1 }],
    'thunder.sage.1': ['\u96f7\u7cfb\u4e3b\u52d5\u6280\u80fd 10% \u514d\u8cbb\u518d\u653e\u4e00\u6b21', { recastThunder: 0.10 }],
    'thunder.sage.2': ['\u6bcf\u6b21\u65bd\u6cd5 10% \u514d\u8cbb\u518d\u653e\u4e00\u6b21', { recast: 0.10 }],
    'runeblade.rune.2': ['\u7b26\u77f3\u7206\u88c2 10% \u514d\u8cbb\u518d\u653e\u4e00\u6b21', { recastBurst: 0.10 }],
    'runeblade.shadow.2': ['\u5f71\u821e\u6b65\uff1a\u6bcf\u6b21\u8ff4\u907f\u758a 1 \u5c64\uff0c\u6bcf\u5c64\u50b7\u5bb3 +2%\uff08\u6700\u591a 5 \u5c64\uff0c\u88ab\u6253\u4e2d\u6b78\u96f6\uff09', { shadowStep: 1 }]
  };
  var THUNDER_SRC = /^(chain|bolt|shock|arrow|static|flash|tempest|ragnarok|potential|storm|transfer)$/;
  var TH_KEYS = /^(chain|bolt|shock|arrow|static|flash|tempest|ragnarok|potential|storm)$/;

  
  var applied = 0;
  var applyAll = function () {
    [['evo', E.ROUTES], ['transfer', TR.ROUTES]].forEach(function (pair) {
      var RS = pair[1];
      Object.keys(V2).forEach(function (c) {
        Object.keys(V2[c]).forEach(function (k) {
          var r = RS[c] && RS[c][k], d = V2[c][k]; if (!r || r.__v2) return; r.__v2 = true; applied++;
          r.aura = d.aura.map(function (a) { return { n: a[0], d: a[1] }; });
          r.s.forEach(function (s, i) {
            var u = d.s[i]; if (!u) return; s.u = u[0];
            var f = u[1]; s.ult = function (p, t) { REACH++; try { pre(p, t); f(p, t); post(p, t); } catch (e) { ERR(e); } finally { REACH--; } };
            var pk = c + '.' + k + '.' + i, pp = PAS[pk];
            if (pp) { s.p = pp[0]; delete s.stat; delete s.cast; if (pp[1].dealt) s.dealt = pp[1].dealt; s.v2 = pp[1]; }
            
            
            if (pair[0] === 'transfer' && pk === 'darkknight.curse.2') s.hit = function (p, t) { try { var o = others(t, 1)[0]; if (o && alive(o)) { REACH++; try { X.deal(p, o, 0.45, { src: 'swordwave', show: false }); } finally { REACH--; } } } catch (e) { ERR(e); } };
          });
        });
      });
    });
  };
  applyAll();
  
  var demonMorph = function (p) { return routeKey(p) === 'darkknight.demon' && N(SE(p).evoLeech) > now(); };
  var stagesOf = function (p) { try { return E.stages(p) || []; } catch (e) { return []; } };
  var pv = function (p, k) { var v = 0; stagesOf(p).forEach(function (s) { if (s.v2 && s.v2[k]) v += N(s.v2[k]); }); return v; };

  
  
  var owners = function () { return team().filter(function (a) { return a && E.evo(a); }); };
  var auraOf = function (rk) { return owners().filter(function (o) { return routeKey(o) === rk; }); };
  var LAST = new WeakMap();   
  var HITS = new WeakMap();   
  var ALLY_CAST = new WeakMap();
  var castThrottle = function (a) { var t = ALLY_CAST.get(a) || 0; if (now() - t < 1) return false; ALLY_CAST.set(a, now()); return true; };
  var applyBonus = function (actor, t, v, o) {
    var m = 1, kind = o && o.kind, magic = kind === 'magic';
    var v10 = mV(t, 'v10'); if (v10) m *= 1 + v10;
    if (mV(t, 'raidV')) m *= 1.08;
    owners().forEach(function (o2) {
      var rk = routeKey(o2), S2 = S(o2);
      if (rk === 'berserker.rage' && N(t.curHp) < N(t.mhp || t.hp) * 0.5 && (!FREE() || dist(actor, o2) <= 4)) m *= 1.08;
      if (rk === 'berserker.banner') { var fl = Wv(o2, 'flag'); if (fl && (!FREE() || dPt(pt(actor), fl) <= 4)) m *= 1.25; }
      if (rk === 'thunder.valk' && mV(t, 'call') === o2) m *= 1.06;
      if (rk === 'thunder.sage' && magic && mV(t, 'plasma')) m *= 1.08;
      if (rk === 'paladin.judge' && (stunned(t) || X.debV(t, 'vuln') > 0 || X.debV(t, 'noHeal') > 0)) m *= 1.06;
      if (rk === 'paladin.oath') { if (Wv(o2, 'angel')) { var full = !FREE() || dist(actor, o2) <= 8; m *= 1 + (full ? 0.2 : 0.1) + (!FREE() && !isFront(actor) && team().indexOf(actor) >= 0 ? 0.05 : 0); } }
      if (rk === 'paladin.spirit' && o && o.element && o.element !== 'none' && hasWeakE(t, o.element)) m *= 1.10;
      if (rk === 'paladin.radiant' && magic && mV(t, 'refr')) m *= 1.08;
      if (rk === 'darkknight.curse' && magic && mV(t, 'spread')) m *= 1.06;
      if (rk === 'darkknight.drake' && Wv(o2, 'drakeRes') && isDragon(t)) m *= 1.08;
      if (rk === 'runeblade.ace' && S2.cnt && S2.cnt.adT === t) m *= 1 + Math.min(0.03, Math.floor(N(S2.cnt.adapt) / 2) * 0.01);
      if (rk === 'runeblade.rune' && magic && mV(t, 'runeRes')) m *= 1.08;
      if (rk === 'runeblade.shadow' && mV(t, 'shadowMark')) m *= 1.06;
    });
    return m;
  };
  
  var CUR = null, hookedD = false, REACH = 0;   
  var hookDmg = function () { var a = R(); if (!a || hookedD || typeof a.damage !== 'function') return; hookedD = true; var oD = a.damage; a.damage = function (t, amt, opt) { if (REACH && opt && opt.type === 'physical' && !opt.range) opt.range = 'ranged'; var pr = CUR; CUR = opt || {}; try { return oD.apply(this, arguments); } finally { CUR = pr; } }; };
  hookDmg(); W.addEventListener('load', hookDmg);
  var hooked = false;
  var hook = function () {
    var H = W.__afkProc; if (!H || hooked) return; hooked = true;
    var on = function (ev, f) { H.on(ev, function () { REACH++; try { return f.apply(this, arguments); } finally { REACH--; } }); };
    on('dealt', function (actor, t, v, o) {
      try {
        if (!(v > 0) || !t || !isParty(actor)) return v;
        o = o || {}; var cur = CUR, src = String(cur && cur.source || o.source || ''), ele = cur && cur.element || o.element, normal = !cur && (o.kind === 'melee' || o.kind === 'ranged'); o = Object.assign({}, o, { element: ele }); var out = v * applyBonus(actor, t, v, o);
        LAST.set(t, actor);
        var ally = actor !== me() || false;
        
        owners().forEach(function (o2) {
          var rk = routeKey(o2), S2 = S(o2), isO = actor === o2, other = !isO && X.mine(actor);
          if (isO) {
            if (rk === 'thunder.valk' && t === X.target()) { var prev = S2.v2call; if (prev && prev !== t && mv(prev).call) mv(prev).call = null; S2.v2call = t; mOn(t, 'call', 5, o2); }
            if (rk === 'thunder.sage' && /^awk:/.test(src) && THUNDER_SRC.test(src.slice(4))) mOn(t, 'plasma', 5);
            if (rk === 'paladin.radiant' && src === 'awk:judge') mOn(t, 'refr', 5);
            if (rk === 'darkknight.curse' && src === 'awk:swordwave') mOn(t, 'spread', 5);
            if (rk === 'runeblade.rune' && src === 'awk:rburst') mOn(t, 'runeRes', 5);
            if (src === 'awk:swordwave') {
              if (mV(t, 'contract')) out *= 1.3;
              var add = N(S2.v2waveAdd); if (add) { out *= 1 + add; S2.v2waveAdd = 0; }
              if (Wv(o2, 'drakeWave')) X.heal(o2, out * 0.04);
            }
            if (Wv(o2, 'boil') || Wv(o2, 'mirrorBolt')) weakT(t, 0.1, 8);
            if (mV(t, 'leech')) X.heal(o2, out * 0.02);
          } else if (other) {
            if (mV(t, 'leech')) X.heal(actor, out * 0.02);
            if (rk === 'berserker.banner' && N(actor.hp) < N(actor.mhp) * 0.5) addPress(o2, out * (FREE() && dist(actor, o2) <= 4 ? 0.15 : 0.10), null);
            if (rk === 'berserker.dragon' && isDragon(t)) addPress(o2, out * (FREE() && dist(actor, o2) <= 6 ? 0.10 : 0.05), null);
            if (rk === 'thunder.storm' && chance(0.03)) { var ls = FREE() ? foes().filter(function (m) { return dist(m, t) <= 1; }) : [t]; ls.forEach(function (m) { X.deal(o2, m, 1, { magic: true, ele: 'wind', src: 'bolt', show: false }); addMark(o2, m, 1); }); if (!FREE()) others(t, 1).forEach(function (m) { X.deal(o2, m, 0.5, { magic: true, ele: 'wind', src: 'bolt', show: false }); }); }
            if (rk === 'thunder.storm' && (!FREE() || dist(actor, o2) <= 6)) { var h = HITS.get(actor) || { t: null, n: 0 }; if (h.t !== t) { h.t = t; h.n = 0; } h.n++; HITS.set(actor, h); if (h.n >= 5 && now() - N(mv(t).cond) >= 2) { h.n = 0; mv(t).cond = now(); addMark(o2, t, 1); } }
            if (rk === 'thunder.valk' && t === S2.v2call && chance(FREE() && dist(actor, o2) <= 3 ? 0.15 : 0.10)) addMark(o2, t, 1);
            if (rk === 'thunder.wind') { var far = FREE() ? dist(actor, t) >= 4 && o.kind === 'ranged' : !isFront(actor); if (far && chance(0.05)) X.deal(o2, t, 0.8, { magic: true, ele: 'wind', src: 'bolt', show: false }); }
            if (rk === 'thunder.wind' && o.element === 'wind') S2.v2chainAdd = Math.min(0.2, N(S2.v2chainAdd) + 0.05);
            if (rk === 'thunder.sage' && o.kind === 'magic' && (!FREE() || dist(actor, o2) <= 3) && castThrottle(actor)) S2.v2static = Math.min(0.25, N(S2.v2static) + 0.05);
            if (rk === 'paladin.spirit' && o.element && o.element !== 'none' && chance(FREE() ? (dist(actor, o2) <= 4 ? 0.08 : 0) : 0.06)) weakEle(t, o.element, 3);
            if (rk === 'paladin.radiant' && o.kind === 'magic' && castThrottle(actor)) { var cid = 'sk_aw_paladin_judge'; if (S2.cd && N(S2.cd[cid]) > now()) S2.cd[cid] -= FREE() ? (dist(actor, o2) <= 4 ? 0.5 : 0) : 0.3; }
            if (rk === 'darkknight.curse' && mV(t, 'curse') && (!FREE() || dist(actor, o2) <= 4)) S2.v2waveAdd = Math.min(0.3, N(S2.v2waveAdd) + 0.1);
            if (rk === 'darkknight.drake' && (!FREE() || dist(actor, o2) <= 4)) { S2.v2drakeN = N(S2.v2drakeN) + 1; if (S2.v2drakeN >= 8) { S2.v2drakeN = 0; S2.v2waveAdd = Math.max(N(S2.v2waveAdd), FREE() ? 0.2 : 0.15); } }
            if (rk === 'runeblade.ace' && S2.cnt && S2.cnt.adT === t && chance(FREE() ? (dist(actor, o2) <= 4 ? 0.15 : 0) : 0.10)) adaptAdd(o2, 1);
            if (rk === 'runeblade.rune' && o.kind === 'magic' && (!FREE() || dist(actor, o2) <= 4) && castThrottle(actor)) S2.v2runeAdd = Math.min(0.3, N(S2.v2runeAdd) + 0.1);
          }
        });
        
        var p = actor;
        if (A.isAw(p) && X.mine(p) && normal) {
          var Sp = S(p);
          if (N(Sp.v2next) > 0) { out *= 1 + Sp.v2next; Sp.v2next = 0; }
          if (pv(p, 'redeye')) { if (Sp.v2reT !== t) { Sp.v2reT = t; Sp.v2reN = 0; } Sp.v2reN = N(Sp.v2reN) + 1; out *= 1 + Math.min(0.1, Math.floor(Sp.v2reN / 5) * 0.02); }
          if (pv(p, 'shadowStep')) out *= 1 + 0.02 * Math.min(5, N(Sp.v2step));
          var ch = pv(p, 'chain') + (Wv(p, 'herc') ? 0.15 : 0) + (demonMorph(p) ? 0.2 : 0);
          if (ch > 0 && chance(ch)) raw(p, t, out, 'chain', !!pv(p, 'chainWind'));
          if (Wv(p, 'kingSword')) { Sp.v2ksN = N(Sp.v2ksN) + 1; if (Sp.v2ksN >= 5) { Sp.v2ksN = 0; var e = WEAKS[Math.floor(Math.random() * 4)]; (FREE() ? [t].concat(line(t, 3)) : [t].concat(others(t, 1))).forEach(function (m, i) { if (i > 0 || !FREE()) X.deal(p, m, 0.8, { magic: true, ele: e, src: 'kingsword', show: false }); }); } }
          if (routeKey(p) === 'thunder.wind' && N(Sp.v2chainAdd) > 0 && chance(Sp.v2chainAdd)) { Sp.v2chainAdd = 0; X.near(t, 3).forEach(function (x) { X.deal(p, x, 0.6, { magic: true, ele: 'wind', src: 'chain', show: false }); }); }
          if (N(Sp.v2leechX2) > 0 && routeKey(p) === 'darkknight.demon') { Sp.v2leechX2 = 0; X.heal(p, out * 0.02); }
        }
        return out;
      } catch (e) { ERR(e); return v; }
    });
    on('taken', function (ent, v, mob, kind) {
      try {
        if (!(v > 0) || !ent || !X.mine(ent)) return v;
        
        var lu = mob && LURE.get(mob); if (lu && lu.u > now() && lu.n > 0) { lu.n--; return 0; }
        var bl = BLOCK.get(ent); if (bl) { BLOCK.delete(ent); return 0; }
        var out = v;
        owners().forEach(function (o2) {
          var rk = routeKey(o2), S2 = S(o2), isO = ent === o2, single = kind !== 'aoe';
          if ((rk === 'thunder.phantom' || rk === 'runeblade.mirror') && Bv(o2, 'clone') && single) out *= 0.94;
          if (isO) {
            if (alive(mob)) S2.v2lastMob = mob;
            pain(o2, out);
            if (Wv(o2, 'gold') && alive(mob)) weakT(mob, 0.15, 8);
            if (Wv(o2, 'ironSlow') && Bv(o2, 'counter') && alive(mob)) slowT(mob, 0.15, 8);
            if (Wv(o2, 'steelSlow') && Bv(o2, 'counter') && alive(mob)) aspdT(mob, 0.15, 8);
            if (Wv(o2, 'aegis') && alive(mob) && !FREE()) aspdT(mob, 0.15, 8);
            if (Wv(o2, 'lifeShield')) { var lo = lowest(o2); if (lo) healTo(lo, N(lo.mhp) * 0.01); }
            if (Wv(o2, 'illusion') && Bv(o2, 'clone') && chance(0.1)) out = 0;
            if (Bv(o2, 'dodge') && kind !== 'magic' && alive(mob)) { var cur = X.debV(mob, 'weak'); X.deb(mob, 'weak', Math.min(0.2, cur + 0.05), 8); }
            if (pv(o2, 'shadowStep') && out > 0) S2.v2step = 0;
          } else {
            
            if (rk === 'berserker.titan') { var r = FREE() ? (dist(ent, o2) <= 3 ? 0.15 : 0) : (isFront(ent) ? 0.15 : 0.10); if (r) { var sh = out * r; out -= sh; o2.hp = Math.max(1, N(o2.hp) - Math.floor(sh)); addPress(o2, sh, mob); } if (alive(mob)) S2.v2echoMob = mob; }
            if (rk === 'berserker.iron') { var back = FREE() ? (dist(ent, o2) <= 2 && alive(mob) && dist(ent, mob) > dist(o2, mob)) : !isFront(ent); if (back && kind !== 'magic' && kind !== 'ranged') out *= 0.9; if (ent.eq && ent.eq.shield && kind !== 'magic' && kind !== 'ranged') addPress(o2, out * 0.5, mob); }
            if (rk === 'berserker.banner') { var fl = Wv(o2, 'flag'), inF = fl && (!FREE() || dPt(pt(ent), fl) <= 4); var r2 = inF ? 1 : FREE() ? (dist(ent, o2) <= 8 ? 0.2 : 0) : (isFront(ent) ? 0.2 : 0.3); if (r2) { if (alive(mob)) S2.v2aim = mob; addPress(o2, out * r2, mob); } }
            if (rk === 'paladin.guard') { var drr = FREE() ? (dist(ent, o2) <= 3 ? 3 : 0) : (isFront(ent) ? 3 : 2); out = Math.max(0, out - drr); if (out > N(ent.mhp) * 0.15 && N(S2.v2prayCd) <= now()) { S2.v2prayCd = now() + 8; shieldTo(o2, N(o2.mhp) * 0.05, N(o2.mhp) * 0.05, 10); } }
            if (rk === 'darkknight.avenger') { if (alive(mob)) mOn(mob, 'contract', 5); if (out > N(ent.mhp) * 0.1 && (!FREE() || dist(ent, o2) <= 4) && N(S2.v2painCd) <= now()) { S2.v2painCd = now() + (FREE() ? 15 : 20); addImp(o2); } }
            if (rk === 'darkknight.steel') { var bk = FREE() ? (dist(ent, o2) <= 2 && alive(mob) && dist(ent, mob) > dist(o2, mob)) : !isFront(ent); if (bk) out *= 0.92; if (alive(mob) && N(S2.v2steelCd) <= now() && chance(0.05)) { S2.v2steelCd = now() + 1; X.deal(o2, mob, 1, { src: 'transfer', show: false }); } }
            if (rk === 'runeblade.mirror' && Bv(o2, 'clone') && N(ent.hp) - out < N(ent.mhp) * 0.3 && (!FREE() || dist(ent, o2) <= 4) && N(S2.v2mirCd) <= now()) { S2.v2mirCd = now() + (FREE() ? 15 : 20); out = 0; }
          }
          
          if (rk === 'berserker.titan' && Wv(o2, 'gold') && ent !== o2) { var near1 = FREE() ? dist(ent, o2) <= 1 : isFront(ent); if (near1) out *= 0.75; }
          if (rk === 'paladin.guard' && Wv(o2, 'aegis') && ent !== o2) { var pos = Wv(o2, 'aegis'), inA = !FREE() || (pos && dPt(pt(ent), pos) <= 2); if (inA) { out *= 0.8; if (FREE() && alive(mob)) aspdT(mob, 0.15, 8); } }
          if (rk === 'paladin.oath') { var oz = Wv(o2, 'oathZone'); if (oz && (!FREE() || dPt(pt(ent), oz) <= 4)) out *= 0.65; if (Wv(o2, 'angel')) out *= 1 - ((!FREE() || dist(ent, o2) <= 8) ? 0.2 : 0.1); var fs = S2.v2flags || []; for (var i = 0; i < fs.length; i++) if (fs[i].u > now() && (!FREE() || dPt(pt(ent), fs[i].pos) <= 1)) { out *= FREE() ? 0.92 : 0.95; break; } }
          if (rk === 'runeblade.life') { var tr = Wv(o2, 'tree'); if (tr && out >= N(ent.hp) && (!FREE() || dPt(pt(ent), tr) <= 3) && S2.v2treeUsed && !S2.v2treeUsed.has(ent)) { S2.v2treeUsed.add(ent); out = Math.max(0, N(ent.hp) - 1); } }
        });
        return out;
      } catch (e) { ERR(e); return v; }
    });
    on('kill', function (m) {
      try {
        var k = LAST.get(m);
        owners().forEach(function (o2) {
          var rk = routeKey(o2), S2 = S(o2);
          if (k && k !== o2 && X.mine(k)) {
            if (rk === 'berserker.rage') addPress(o2, N(o2.mhp) * 0.03, null);
            if (rk === 'darkknight.demon' && (!FREE() || dist(k, o2) <= 4)) S2.v2leechX2 = 1;
          }
          if (k === o2) {
            if (Wv(o2, 'herc') && N(S2.v2hercExt) < 5) { S2.v2hercExt = N(S2.v2hercExt) + 1; SE(o2).evoRage = N(SE(o2).evoRage) + 1; Wn(o2, 'herc', Math.max(0, SE(o2).evoRage - now())); }
            if (Wv(o2, 'morph')) addImp(o2);
          }
          var cu = mV(m, 'curse'); if (cu && cu === o2) { var q = mv(m).pos; (FREE() && q ? within(q, 1) : others(m, 1)).forEach(function (x) { if (x !== m) X.deal(o2, x, 1, { magic: true, src: 'transfer', show: false }); }); }
          if (mV(m, 'rune') && !FREE()) { var to = foes().filter(function (x) { return x !== m && !mV(x, 'rune'); })[0]; if (to) { var left = mv(m).rune.u - now(); X.deb(to, 'vuln', 0.2, left); mOn(to, 'rune', left, mv(m).rune.v); } }
        });
      } catch (e) { ERR(e); }
    });
    
    var oEv = W.__afkOnEvade;
    W.__afkOnEvade = function (ent, mob) {
      if (typeof oEv === 'function') oEv.apply(this, arguments);
      try {
        owners().forEach(function (o2) {
          var rk = routeKey(o2), S2 = S(o2);
          if (ent === o2) {
            if (rk === 'runeblade.shadow' && alive(mob)) mOn(mob, 'shadowMark', 3);
            if (pv(o2, 'shadowStep')) S2.v2step = Math.min(5, N(S2.v2step) + 1);
            if (Wv(o2, 'phantom')) { S2.v2next = Math.max(N(S2.v2next), 0.3); if (FREE() && alive(mob)) { var L = pt(o2), q = pt(mob); if (L && q) blink({ x: q.x + Math.sign(q.x - L.x), y: q.y + Math.sign(q.y - L.y) }); } }
          } else if (ent && X.mine(ent)) {
            if (rk === 'thunder.phantom' && alive(mob) && (!FREE() || dist(ent, o2) <= 4)) addMark(o2, mob, 1);
            if (rk === 'runeblade.shadow' && N(S2.v2echoCd2) <= now() && (!FREE() || dist(ent, o2) <= 4)) { S2.v2echoCd2 = now() + (FREE() ? 8 : 10); S2.v2next = Math.max(N(S2.v2next), 0.25); }
          }
        });
      } catch (e) { ERR(e); }
    };
  };
  hook(); W.addEventListener('load', hook);
  
  var hookedHeal = false;
  var hookHeal = function () {
    var a = R(); if (!a || hookedHeal || typeof a.heal !== 'function') return; hookedHeal = true;
    var oH = a.heal;
    a.heal = function (target, amount, opt) {
      var r = oH.apply(this, arguments);
      try {
        if (r > 0 && target) {
          var by = opt && opt.owner;
          owners().forEach(function (o2) {
            var rk = routeKey(o2), S2 = S(o2);
            if (target !== o2 && X.mine(target)) {
              if (rk === 'paladin.judge' && (!FREE() || dist(target, o2) <= 4) && now() - N(S2.v2prayAt) >= 2) { S2.v2prayAt = now(); S2.cnt.raid = N(S2.cnt.raid) + 1; }
              if (rk === 'runeblade.life') { S2.v2lfe = (S2.v2lfe || []).filter(function (x) { return x > now(); }); if (S2.v2lfe.length < 5) S2.v2lfe.push(now() + 10); }
              if (rk === 'paladin.oath' && by && by !== target && X.mine(by) && by !== o2) S2.v2raidAdd = Math.min(0.6, N(S2.v2raidAdd) + 0.2);
            }
            if (target === o2 && /^awk:/.test(String(opt && opt.source || ''))) {
              if (rk === 'darkknight.demon' && !S2.v2sharing) { var lo = lowest(o2); if (lo) { S2.v2sharing = true; try { healTo(lo, r * 0.1); } finally { S2.v2sharing = false; } } }
              if (rk === 'darkknight.drake') Wn(o2, 'drakeRes', 3);
            }
          });
        }
      } catch (e) { ERR(e); }
      return r;
    };
  };
  hookHeal(); W.addEventListener('load', hookHeal);

  
  var MOD = {
    skillMult: function (p, src) {
      var m = 1, s = S(p);
      if (THUNDER_SRC.test(src) && N(s.v2static) > 0) m *= 1 + s.v2static;
      if (src === 'rburst' && N(s.v2runeAdd) > 0) m *= 1 + s.v2runeAdd;
      if (src === 'cross' && Wv(p, 'avatar')) m *= 1.5;
      return m;
    },
    lfeMult: function (p) { var l = (S(p).v2lfe || []).filter(function (x) { return x > now(); }).length; if (!l || routeKey(p) !== 'runeblade.life') return 1; var b = Math.max(1, X.LFE(p) / 1); return 1 + (5 * l) / Math.max(1, b); },
    stat: function (p, d) { if (demonMorph(p)) d.atkSpdPct -= 20; return 0; },
    
    cd: function (p, s, cd) {
      try {
        var S0 = S(p);
        if (TH_KEYS.test(s.key)) S0.v2static = 0;
        if (s.key === 'burst') S0.v2runeAdd = 0;
        if (S0.v2recasting) return cd;
        var c = pv(p, 'recast') + (Wv(p, 'magus') ? 0.2 : 0) + (TH_KEYS.test(s.key) ? pv(p, 'recastThunder') : 0) + (s.key === 'burst' ? pv(p, 'recastBurst') : 0);
        if (c > 0 && chance(c) && s.run) { S0.v2recasting = true; try { s.run(p, X.target(), S0); X.pop(p, 'recast', s.n + '\uff08\u514d\u8cbb\u518d\u653e\uff09', '#a5f3fc'); } finally { S0.v2recasting = false; } }
      } catch (e) { ERR(e); }
      return cd;
    },
    tick: function (p) { REACH++; try { tickV2(p); } catch (e) { ERR(e); } finally { REACH--; } }
  };
  var tickV2 = function (p) {
      var S0 = S(p), n = now(), t = X.target();
      if (N(S0.v2sec) > n) return; S0.v2sec = n + 1;   
      var inFight = W.__afkProc && W.__afkProc.inCombat ? W.__afkProc.inCombat() : true;
      
      var g = S0.v2ground; if (g && g.u > n) within(g.pos, 1).forEach(function (m) { X.deal(p, m, 0.3, { magic: true, src: 'raid', show: false }); });
      if (!t || !inFight) return;
      var rk = routeKey(p);
      
      var fd = Wv(p, 'field'); if (fd) { var ls = FREE() ? within(fd, 3) : foes(); ls.forEach(function (m) { X.deal(p, m, FREE() ? 1 : 0.7, { magic: true, ele: 'wind', src: 'evo', show: false }); slowT(m, 0.15, 2); }); }
      
      if (Wv(p, 'volley')) { var pool = FREE() ? foes().filter(function (m) { return dist(m, p) <= 6; }) : foes(); for (var j = 0; j < 3 && pool.length; j++) { var m = pool[Math.floor(Math.random() * pool.length)]; X.deal(p, m, 1.5, { magic: true, ele: 'wind', src: 'transfer', show: false }); slowT(m, 0.1, 3); } }
      
      var sf = Wv(p, 'storm'); if (sf) within(sf, 1).forEach(function (m) { X.deal(p, m, 0.8, { magic: true, ele: 'wind', src: 'transfer', show: false }); });
      var sd = Wv(p, 'stormDot'); if (sd && sd.forEach) sd.forEach(function (m) { if (alive(m)) X.deal(p, m, 0.56, { magic: true, ele: 'wind', src: 'transfer', show: false }); });
      
      if (S0.v2echoAt && S0.v2echoAt <= n) { S0.v2echoAt = 0; (FREE() ? zone(p, t) : foes().filter(shocked)).forEach(function (m) { D(p, m, FREE() ? 3.5 : 4.55, { magic: true, ele: 'wind', show: false }); }); }
      
      if (Wv(p, 'mirrorBolt') && Bv(p, 'clone') && chance(0.15)) X.deal(p, t, 0.75, { magic: true, ele: 'wind', src: 'bolt', show: false });
      
      if (Wv(p, 'stomp')) { if (FREE()) { var q = pt(p), key = q ? q.x + ',' + q.y : ''; if (key && key !== S0.v2lastCell) { S0.v2lastCell = key; within(q, 1).forEach(function (x) { D(p, x, 1, { show: false }); }); } } else if (N(S0.v2stompAt) <= n) { S0.v2stompAt = n + 2; [t].concat(others(t, 1)).forEach(function (x) { D(p, x, 1, { show: false }); }); } }
      
      if (Wv(p, 'boil') && Bv(p, 'drain')) addPress(p, N(p.mhp) * 0.03, null);
      
      var cc = Wv(p, 'circle'); if (cc) team().forEach(function (a) { if (!FREE()) healTo(a, N(a.mhp) * 0.014); else if (dPt(pt(a), cc) <= 2) healTo(a, N(a.mhp) * 0.02); });
      
      if (Wv(p, 'avatar')) { var lo = lowest(p); if (lo) healTo(lo, N(lo.mhp) * 0.03); }
      
      var rn = Wv(p, 'rain'); if (rn) { (FREE() ? within(rn, 2) : foes()).forEach(function (m) { X.deal(p, m, FREE() ? 1.2 : 0.84, { magic: true, src: 'transfer', show: false }); }); team().forEach(function (a) { if (!FREE()) healTo(a, N(a.mhp) * 0.007); else if (dPt(pt(a), rn) <= 2) healTo(a, N(a.mhp) * 0.01); }); }
      
      var oz = Wv(p, 'oathZone'); if (oz && FREE()) within(oz, 4).forEach(function (m) { weakT(m, 0.1, 2); });
      
      if (rk === 'paladin.oath') { foes().forEach(function (m) { var s0 = stunned(m), w = mv(m).wasStun; if (s0 && !w) { var q2 = pt(m); (S0.v2flags || (S0.v2flags = [])).push({ u: n + 4, pos: q2 ? { x: q2.x, y: q2.y } : null }); } mv(m).wasStun = s0; }); S0.v2flags = (S0.v2flags || []).filter(function (f) { return f.u > n; }); }
      
      var bg = Wv(p, 'bog'); if (bg) within(bg, 1).forEach(function (m) { slowT(m, 0.15, 2); });
      
      foes().forEach(function (m) { if (mV(m, 'curse')) { var q3 = pt(m); if (q3) mv(m).pos = { x: q3.x, y: q3.y }; } });
      
      var rg = Wv(p, 'runeGround'); if (rg && FREE()) foes().forEach(function (m) { if (mV(m, 'rune') && dPt(pt(m), rg) > 1) { mv(m).rune = null; X.deb(m, 'vuln', 0, 0); } });
      
      if (rk === 'runeblade.life' && N(S0.v2springAt) <= n) { S0.v2springAt = n + 5; team().forEach(function (a) { if (!FREE()) healTo(a, N(a.mhp) * 0.007); else if (dist(a, p) <= 4) healTo(a, N(a.mhp) * 0.01); }); }
  };
  A.MODS.push(MOD);
  
  var BOLT = SK.sk_aw_thunder_bolt, oBolt = BOLT && BOLT.hit;
  if (BOLT && oBolt) BOLT.hit = function (p, t) { oBolt.apply(this, arguments); var fd = Wv(p, 'field'); if (fd && (!FREE() || dPt(pt(p), fd) <= 3)) oBolt.apply(this, arguments); };

  
  
  var auraHtml = function (p, which) {
    var esc = X.esc, R0 = which === 'evo' ? E.ROUTES[p.cls] : TR.ROUTES[p.cls]; if (!R0) return '';
    var h = '<div class="ax-note">\u3010\u5927\u7d55\u9023\u52d5\u3011' + esc(LINK_TXT[p.cls] || '') + '\u3002</div>';
    Object.keys(R0).forEach(function (k) { var r = R0[k]; if (r.aura) h += '<div class="ax-desc"><b>' + esc(r.n) + '\u7684\u5149\u74b0</b>\uff1a' + r.aura.map(function (a) { return esc(a.n) + '\uff08' + esc(a.d) + '\uff09'; }).join('\uff1b') + '</div>'; });
    return h;
  };
  var wrapTabs = function () {
    (A.tabs || []).forEach(function (tb) {
      if ((tb.id === 'evo' || tb.id === 'transfer') && !tb.__v2) { tb.__v2 = true; var o = tb.render; tb.render = function (p) { var h = o.apply(this, arguments); try { h += auraHtml(p, tb.id); } catch (e) { ERR(e); } return h; }; }
    });
  };
  wrapTabs(); W.addEventListener('load', wrapTabs);
  
  var wrapWiki = function () {
    var o = W.__afkAwakenWiki; if (typeof o !== 'function' || o.__v2) return;
    var f = function (H) {
      var h = o.apply(this, arguments);
      try {
        var esc = X.esc, ORD = ['berserker', 'thunder', 'paladin', 'darkknight', 'runeblade'];
        var li = function (x) { return '<div class="m-wiki-desc" style="margin-top:4px;">\u30fb' + x + '</div>'; };
        var rows = [];
        ORD.forEach(function (c) { if (!CLS[c]) return; [E.ROUTES[c] || {}, TR.ROUTES[c] || {}].forEach(function (R0) { Object.keys(R0).forEach(function (k) { var r = R0[k]; if (r.aura) rows.push([esc(CLS[c].n), '<b>' + esc(r.n) + '</b>', r.aura.map(function (a) { return '<b>' + esc(a.n) + '</b>\uff1a' + esc(a.d); }).join('<br>')]); }); }); });
        var tb = (H && H.tbl) ? H.tbl(['\u8077\u696d', '\u6d41\u6d3e', '\u5149\u74b0'], rows) : '<table class="m-wiki-tbl"><tr><th>\u8077\u696d</th><th>\u6d41\u6d3e</th><th>\u5149\u74b0</th></tr>' + rows.map(function (r) { return '<tr><td>' + r.join('</td><td>') + '</td></tr>'; }).join('') + '</table>';
        var body = li('\u9078\u4e86\u89ba\u9192\u9032\u5316\u6216\u89ba\u9192\u8f49\u8077\u7684\u6d41\u6d3e\uff08\u7b2c\u4e00\u6bb5\u8d77\uff09\uff0c\u5c31\u5e36\u8457\u9019\u689d\u6d41\u6d3e\u7684\u5169\u500b\u5149\u74b0\uff1b\u50ad\u5175\u5e36\u7684\u4e5f\u7b97\uff0c\u6548\u679c\u7d66\u5168\u968a\u3002') +
          li('\u8aaa\u660e\u88e1\u5beb\u5230\u5e7e\u683c\u5167\u3001\u8eab\u5f8c\u3001\u4e00\u76f4\u7dda\u3001\u5730\u9762\u7684\uff0c\u6539\u7528\u62ec\u865f\u88e1\u300c\u6b21\u5143\uff1a\u300d\u7684\u6548\u679c\uff1b\u300c\u5168\u5834\u300d\u662f\u5834\u4e0a\u6700\u591a 8 \u96bb\uff1b\u6211\u65b9\u7167\u968a\u4f0d\u9806\u5e8f\u5206\u524d\u6392\u3001\u5f8c\u6392\uff08\u524d\u4e00\u534a\u662f\u524d\u6392\uff09\u3002') +
          li('\u5927\u7d55\u9023\u52d5\uff08\u6bcf\u500b\u89ba\u9192\u8077\u696d\u4e0d\u7ba1\u9078\u54ea\u689d\u6d41\u6d3e\u90fd\u6709\uff09\uff1a') + ORD.filter(function (c) { return CLS[c]; }).map(function (c) { return li('<b>' + esc(CLS[c].n) + '</b>\uff1a' + esc(LINK_TXT[c]) + '\u3002'); }).join('') + tb;
        h += '<div class="m-wiki-card"><div class="m-wiki-name">\u6d41\u6d3e\u5149\u74b0\u8207\u5927\u7d55\u9023\u52d5</div>' + body + '</div>';
      } catch (e) { ERR(e); }
      return h;
    };
    f.__v2 = true; W.__afkAwakenWiki = f;
  };
  wrapWiki(); W.addEventListener('DOMContentLoaded', wrapWiki); W.addEventListener('load', wrapWiki);
  W.__afkAwakenV2 = { V2: V2, LINK_TXT: LINK_TXT, routeKey: routeKey, zone: zone, applied: function () { return applied; }, addPress: addPress, addMark: addMark, FREE: FREE, MOD: MOD, S: S, SE: SE, mV: mV, Wv: Wv, link: link, applyBonus: applyBonus };
})();

}catch(e){try{console.error("[pack] afk-awaken-v2.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function (W) {
  'use strict';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var card = function (t, body) { return '<div class="m-wiki-card"><div class="m-wiki-name">' + esc(t) + '</div>' + body + '</div>'; };
  var li = function (x) { return '<div class="m-wiki-desc" style="margin-top:4px;">\u30fb' + x + '</div>'; };
  var BASE_N = { knight: '\u9a0e\u58eb', mage: '\u6cd5\u5e2b', elf: '\u5996\u7cbe', dark: '\u9ed1\u6697\u5996\u7cbe', illusion: '\u5e7b\u8853\u58eb', dragon: '\u9f8d\u9a0e\u58eb', warrior: '\u6230\u58eb', royal: '\u738b\u65cf' };
  var WEAPONS = { berserker: '\u96d9\u624b\u920d\u5668\u3001\u96d9\u624b\u77db\u3001\u55ae\u624b\u920d\u5668\u3001\u96d9\u65a7\uff08\u62ff\u9019\u4e9b\u4e5f\u80fd\u5e36\u76fe\uff09', thunder: '\u55ae\u624b\u528d\u3001\u55ae\u624b\u77db\u3001\u96d9\u624b\u77db', paladin: '\u55ae\u624b\u528d\u3001\u96d9\u624b\u528d', darkknight: '\u55ae\u624b\u528d\u3001\u96d9\u624b\u528d\uff08\u4e0d\u80fd\u62ff\u96d9\u5200\u3001\u92fc\u722a\uff09', runeblade: '\u55ae\u624b\u528d\uff08\u4efb\u4f55\u55ae\u624b\u528d\u90fd\u7b97\u7b26\u77f3\u528d\uff09' };
  var ORDER = ['berserker', 'thunder', 'paladin', 'darkknight', 'runeblade'];

  W.__afkAwakenWiki = function (H) {
    var A = W.__afkAwaken, E = W.__afkAwakenExt, T = W.__afkAwakenTransfer; if (!A) return '<div class="m-wiki-note">\u9084\u6c92\u958b\u653e\u3002</div>';
    var tbl = (H && H.tbl) || function (head, rows) { return '<table class="m-wiki-tbl"><tr>' + head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; };
    var CLS = A.CLS, cls = ORDER.filter(function (c) { return CLS[c]; });
    var h = '<div class="m-wiki-note">\u4e94\u500b\u672c\u8077\u53ef\u4ee5\u89ba\u9192\u6210\u5168\u65b0\u7684\u8077\u696d\u3002\u89ba\u9192\u4e4b\u5f8c\u7b49\u65bc\u4e00\u500b\u65b0\u8077\u696d\uff0c\u8981\u5f9e Lv1 \u91cd\u65b0\u7df4\u8d77\uff0c\u6709\u81ea\u5df1\u7684\u6280\u80fd\u3001\u7cbe\u901a\u3001\u6280\u85dd\u3001\u6280\u80fd\u5f37\u5316\u3001\u89ba\u9192\u9032\u5316\u8207\u89ba\u9192\u8f49\u8077\u3002</div>';

    h += card('\u600e\u9ebc\u89ba\u9192',
      li('\u5230\u5e2d\u7433\u795e\u6bbf\u627e\u300c<b>\u89ba\u9192\u5c0e\u5e2b \u4f0a\u745f\u62c9</b>\u300d\uff0c\u4ea4\u51fa<b>\u539f\u8077\u696d 0 \u8f49 Lv100 \u7684\u89d2\u8272\u9b42\u9b44 5 \u9846</b>\uff08\u9b42\u9b44\u5728\u624e\u723e\u90a3\u88e1\u5c01\u5b58\uff0c\u9b42\u9b44\u7c3f\u5171\u7528\uff09\u3002') +
      li('\u8981\u5728\u6751\u838a\u6216\u5e2d\u7433\u795e\u6bbf\u3001\u89d2\u8272\u6c92\u6709\u6b7b\u4ea1\u3001\u800c\u4e14\u5148\u89e3\u9664\u6240\u6709\u50ad\u5175\u50f1\u7528\u3002') +
      li('\u89ba\u9192\u5f8c\u56de\u5230 <b>Lv1\u30010 \u8f49</b>\uff1b\u672c\u8077\u7684\u6280\u80fd\u3001\u9b54\u6cd5\u3001\u8077\u696d\u9032\u5316\u3001\u878d\u5408\u8f49\u8077\u3001\u5927\u7d55\u3001\u8077\u696d\u7cbe\u901a\u3001\u6280\u80fd\u5f37\u5316\uff08\u8587\u723e\u5a1c\u7684\u4e09\u500b\u968e\u6bb5\uff09\u90fd\u6703\u62ff\u6389\uff0c\u5929\u8ce6\u8207\u5dd4\u5cf0\u4e5f\u8ddf\u8457\u91cd\u65b0\u7d2f\u7a4d\u3002\u9019\u662f\u6c38\u4e45\u7684\uff0c\u4e0d\u80fd\u8b8a\u56de\u672c\u8077\u3002') +
      li('\u672c\u8077\u7684\u88dd\u5099\u7167\u6a23\u80fd\u7a7f\uff0c\u53e6\u5916\u591a\u4e86\u89ba\u9192\u8077\u696d\u7684\u6b66\u5668\uff08\u898b\u4e0b\u8868\uff09\u3002\u81c2\u7532\u3001\u76fe\u90fd\u80fd\u7528\u3002') +
      li('\u89ba\u9192\u5f8c\u5973\u795e\u6311\u6230\u91cd\u65b0\u4f86\u904e\uff1a\u8981\u518d\u6253\u4e00\u6b21\u4e00\u8f49\u5973\u795e\u624d\u80fd\u8f49\u751f\u3002\u89ba\u9192\u8077\u696d\u7684\u80fd\u529b\u914d\u9ede\u4e0a\u9650\u662f 200\uff08\u4e0d\u7528\u7b49\u8f49\u751f\uff09\u3002') +
      li('\u89ba\u9192\u8077\u696d\u6709\u81ea\u5df1\u7684\u516b\u65b9\u5411\u6230\u9b25\u52d5\u756b\u8207\u7acb\u7e6a\uff1b\u5728\u6230\u5834\u4e0a\u5e73\u5e38\u986f\u793a\u89ba\u9192\u8077\u696d\u7684\u6a23\u5b50\uff0c\u8b8a\u8eab\u6642\u6539\u986f\u793a\u8b8a\u8eab\u5916\u89c0\uff08\u6709\u8b8a\u8eab\u52d5\u756b\u7684\u624d\u63db\uff09\u3002') +
      li('\u89ba\u9192\u8077\u696d\u7684\u660f\u8ff7\u6280\u80fd\u5c0d\u738b\u4e0d\u6703\u660f\u8ff7\uff0c\u6539\u6210<b>\u738b\u53d7\u5230\u7684\u50b7\u5bb3 ×1.65\uff0c\u6301\u7e8c 3 \u79d2</b>\uff08\u540c\u4e00\u96bb\u738b\u6bcf 12 \u79d2\u6700\u591a\u4e00\u6b21\uff09\u3002') +
      li('\u89ba\u9192\u8077\u696d\u7576\u50ad\u5175\u6642\uff0c\u6280\u80fd\u3001\u7cbe\u901a\u3001\u6280\u85dd\u3001\u6280\u80fd\u5f37\u5316\u3001\u89ba\u9192\u9032\u5316\u3001\u89ba\u9192\u8f49\u8077\u5168\u90e8\u6709\u6548\u3002'));

    h += card('\u4e94\u500b\u89ba\u9192\u8077\u696d', tbl(['\u672c\u8077', '\u89ba\u9192\u8077\u696d', '\u4e3b\u8981\u80fd\u529b', '\u53e6\u5916\u80fd\u62ff\u7684\u6b66\u5668'], cls.map(function (c) { return [esc(BASE_N[CLS[c].base] || CLS[c].base), '<b>' + esc(CLS[c].n) + '</b>', esc(CLS[c].main || ''), esc(WEAPONS[c] || '')]; }))
      + li('\u9b54\u528d\u58eb\u7684 LFE\uff08\u751f\u547d\uff09\uff1d\u9ad4\u8cea\uff0b\u7b49\u7d1a÷5\uff0c\u5f88\u591a\u6280\u80fd\u7684\u50b7\u5bb3\u8ddf\u5b83\u6709\u95dc\u3002\u96f7\u795e\u62ff\u77db\u6642\u9396\u93c8\u9583\u5149\u591a\u6253 1 \u96bb\u3002'));

    h += card('\u6280\u80fd\u8207\u6280\u80fd\u66f8', li('\u6bcf\u500b\u89ba\u9192\u8077\u696d\u7684\u6280\u80fd\uff08\u6548\u679c\u3001\u5b78\u7fd2\u7b49\u7d1a\u3001\u6280\u80fd\u66f8\u600e\u9ebc\u53d6\u5f97\uff09\u5728\u300c<b>\u8077\u696d\u9b54\u6cd5</b>\u300d\u5206\u9801\uff0c\u9078\u4e0a\u9762\u7684\u8077\u696d\u5c31\u770b\u5f97\u5230\u3002') + li('\u4e00\u822c\uff1a\u89ba\u9192\u5c0e\u5e2b\u7528\u91d1\u5e63\u8cb7\u3002\u82f1\u96c4\uff1aLv50\uff5e80 \u7684\u738b 2%\u3002\u50b3\u8aaa\uff1aLv80 \u4ee5\u4e0a\u7684\u738b 1%\uff08Lv80 \u5b78\uff09\u3002\u795e\u8a71\uff1a\u6b21\u5143\u88c2\u7e2b\u96e3\u5ea6\u7684\u526f\u672c\uff08\u6b21\u5143\u88c2\u7e2b\u7684\u591a\u4eba\u526f\u672c\u3001\u55ae\u4eba\u526f\u672c\u7684\u6b21\u5143\u88c2\u7e2b\u96e3\u5ea6\uff09\uff0c\u89ba\u9192\u8077\u696d\u6389\u81ea\u5df1\u8077\u696d\u7684\u66f8\uff08Lv90 \u5b78\uff09\u3002')
      + li('\u89ba\u9192\u5c0e\u5e2b\u300c\u795e\u8a71\u6cd5\u8853\u66f8\u300d\u5206\u9801\uff1a\u89ba\u9192\u8077\u696d \u795e\u8a71\u6cd5\u8853\u66f8\u788e\u7247 ×100 \u2192 \u5931\u53bb\u5149\u8292\u7684\u89ba\u9192\u8077\u696d \u795e\u8a71\u6cd5\u8853\u66f8 ×1\uff1b\u5931\u53bb\u5149\u8292\u7684\u6cd5\u8853\u66f8 ×10\uff0b\u795e\u8a71\u6280\u80fd\u79d8\u7b08\uff08\u6216\u50b3\u8aaa\u6280\u80fd\u79d8\u7b08\uff09×1 \u2192 \u81ea\u5df1\u8077\u696d\u7684\u4e00\u672c\u795e\u8a71\uff08\u6216\u50b3\u8aaa\uff09\u6cd5\u8853\u66f8\u3002')
      + li('\u788e\u7247\u3001\u50b3\u8aaa\u6280\u80fd\u79d8\u7b08\uff1a\u55ae\u4eba\u526f\u672c\uff08\u5922\u57df\u93e1\u96e3\u5ea6\uff09\u7684\u738b\u5404 0.1%\u3002\u5931\u53bb\u5149\u8292\u7684\u6cd5\u8853\u66f8 0.01%\u3001\u795e\u8a71\u6280\u80fd\u79d8\u7b08 0.1%\uff1a\u55ae\u4eba\u526f\u672c\uff08\u6b21\u5143\u88c2\u7e2b\u96e3\u5ea6\uff09\u7684\u738b\u3001\u6b21\u5143\u88c2\u7e2b\u7684\u591a\u4eba\u526f\u672c\u738b\u3002'));

    h += card('\u8077\u696d\u7cbe\u901a\u3001\u6280\u85dd\u7cbe\u901a', li('\u8077\u696d\u7cbe\u901a\uff08Lv50 \u6253\u98db\u9f8d\u5f8c\uff0c\u5a01\u9813\u6751 \u6f22\uff0c\u56db\u9078\u4e00\uff09\u770b\u300c<b>\u8077\u696d\u5c08\u7cbe</b>\u300d\u5206\u9801\uff1b\u6280\u85dd\u7cbe\u901a\uff081 \u8f49\u5f8c\uff0c\u71c3\u67f3\u6751 \u5967\u62c9\u5947\u91cc\u4e9e\uff0c\u4e8c\u9078\u4e00\uff09\u770b\u300c<b>\u8f49\u751f\u6280\u85dd</b>\u300d\u5206\u9801\u3002\u5169\u500b\u5206\u9801\u4e0a\u9762\u90fd\u53ef\u4ee5\u9078\u89ba\u9192\u8077\u696d\u3002'));
    
    if (E && E.SIGS) h += card('\u6280\u80fd\u5f37\u5316\uff08\u5e2d\u7433\u795e\u6bbf \u8587\u723e\u5a1c\u300c\u6280\u80fd\u5f37\u5316\u300d\uff09', li('\u8587\u723e\u5a1c\u7684\u4e09\u968e\u6bb5\u5f37\u5316\u5c0d\u89ba\u9192\u6280\u80fd\u4e5f\u6709\u6548\u3002\u6bcf\u500b\u89ba\u9192\u8077\u696d\u53e6\u6709 3 \u500b\u62db\u724c\u6280\u80fd\uff0c\u6bcf\u968e\u6bb5\u50b7\u5bb3\u518d +15%\uff0f+30%\uff0f+50%\uff0c\u7b2c\u4e09\u968e\u6bb5\u62db\u724c\u4e3b\u52d5\u6280\u80fd\u51b7\u537b \u221220%\u3002')
      + tbl(['\u8077\u696d', '\u62db\u724c\u6280\u80fd'], cls.map(function (c) { var s = E.SIGS[c] || []; return [esc(CLS[c].n), esc(s.slice(3).join('\u3001'))]; })));
    
    var routeTbl = function (R, donor) {
      return [].concat.apply([], cls.map(function (c) { var rs = R[c] || {}; return Object.keys(rs).map(function (k) { var r = rs[k];
        return [esc(CLS[c].n), '<b>' + esc(r.n) + '</b>\uff08' + esc(r.d || '') + '\uff09' + (donor && r.donor ? '<br>\u878d\u5408\uff1a' + esc(BASE_N[r.donor] || r.donor) : ''),
          (r.s || []).map(function (s, i) { return '\u7b2c' + '\u4e00\u4e8c\u4e09'.charAt(i) + '\u6bb5\uff1a' + esc(s.p || '') + '<br>\u3000\u5927\u7d55\u300c' + esc(s.u || '') + '\u300d'; }).join('<br>')]; }); }));
    };
    if (E && E.ROUTES) h += card('\u89ba\u9192\u9032\u5316\uff08\u89ba\u9192\u5c0e\u5e2b\u300c\u89ba\u9192\u9032\u5316\u300d\u5206\u9801\uff09',
      li('\u6bcf\u500b\u89ba\u9192\u8077\u696d\u5169\u689d\u6d41\u6d3e\u9078\u4e00\u689d\uff0c\u5206\u4e09\u6bb5\uff1b\u6bcf\u6bb5\u4e00\u500b\u88ab\u52d5\uff0b\u4e00\u62db\u5927\u7d55\uff08\u6230\u9b25\u4e2d\u81ea\u52d5\u65bd\u653e\uff0c\u51b7\u537b 60 \u79d2\uff09\u3002') +
      li('\u539f\u8077\u696d\u5c0d\u7167\uff1a\u72c2\u6230\u58eb\uff1d\u6230\u58eb\u3001\u96f7\u795e\uff1d\u6cd5\u5e2b\u3001\u795e\u8056\u528d\u58eb\uff1d\u9a0e\u58eb\u3001\u6697\u9ed1\u9a0e\u58eb\uff1d\u9ed1\u6697\u5996\u7cbe\u3001\u9b54\u528d\u58eb\uff1d\u9f8d\u9a0e\u58eb\u3002') +
      li('\u689d\u4ef6\uff1a\u7b2c\u4e00\u6bb5 Lv50\u3001\u7b2c\u4e8c\u6bb5 1 \u8f49\u3001\u7b2c\u4e09\u6bb5 2 \u8f49\u3002\u6bcf\u6bb5\u8981 3 \u9846 Lv100 \u9b42\u9b44\uff1a<b>\u89ba\u9192\u524d\u7684\u539f\u8077\u696d</b> 0 \u8f49\u30011 \u8f49\u30012 \u8f49\u5404 1 \u9846\uff08\u4f8b\u5982\u96f7\u795e\u4ea4\u6cd5\u5e2b\u9b42\u9b44\uff09\uff0c\u4e0d\u7528\u89ba\u9192\u8077\u696d\u7684\u9b42\u9b44\u3002\u4e09\u6bb5\u5171 9 \u9846\u3002') +
      li('\u8ddf\u300c\u89ba\u9192\u8f49\u8077\u300d\u53ea\u80fd\u4e8c\u9078\u4e00\uff0c\u9078\u5b9a\u5f8c\u6c38\u4e45\u56fa\u5b9a\u3002') + tbl(['\u8077\u696d', '\u6d41\u6d3e', '\u4e09\u6bb5\u7684\u88ab\u52d5\u8207\u5927\u7d55'], routeTbl(E.ROUTES, false)));
    if (T && T.ROUTES) h += card('\u89ba\u9192\u8f49\u8077\uff08\u89ba\u9192\u5c0e\u5e2b\u300c\u89ba\u9192\u8f49\u8077\u300d\u5206\u9801\uff09',
      li('\u6bcf\u500b\u89ba\u9192\u8077\u696d 3 \u689d\u878d\u5408\u6d41\u6d3e\uff0c\u5206\u4e09\u6bb5\uff1b\u6bcf\u6bb5\u4e00\u500b\u88ab\u52d5\uff0b\u4e00\u62db\u5927\u7d55\u3002') +
      li('\u689d\u4ef6\u540c\u89ba\u9192\u9032\u5316\uff08Lv50\uff0f1 \u8f49\uff0f2 \u8f49\uff09\u3002\u6bcf\u6bb5\u8981 4 \u9846 Lv100 \u9b42\u9b44\uff1a<b>\u89ba\u9192\u524d\u7684\u539f\u8077\u696d</b> 0 \u8f49\u30011 \u8f49\u30012 \u8f49\u5404 1 \u9846\uff0c\u518d\u52a0 <b>\u89ba\u9192\u8077\u696d\u672c\u8eab</b> 1 \u9846\uff08\u7b2c\u4e00\u6bb5\u4ea4 0 \u8f49\u3001\u7b2c\u4e8c\u6bb5\u4ea4 1 \u8f49\u3001\u7b2c\u4e09\u6bb5\u4ea4 2 \u8f49\uff09\u3002\u4e09\u6bb5\u5171 12 \u9846\u3002') +
      li('\u4f8b\uff1a\u96f7\u795e\u8f49\u98a8\u96f7\u5c04\u624b\uff0c\u7b2c\u4e00\u6bb5\u4ea4\u6cd5\u5e2b 0\uff0f1\uff0f2 \u8f49\u5404 1 \u9846\uff0b\u96f7\u795e 0 \u8f49 1 \u9846\uff1b\u7b2c\u4e8c\u6bb5\u540c\u6a23\u7684\u6cd5\u5e2b\u9b42\u9b44\uff0b\u96f7\u795e 1 \u8f49\uff1b\u7b2c\u4e09\u6bb5\uff0b\u96f7\u795e 2 \u8f49\u3002') +
      li('\u89ba\u9192\u8077\u696d\u53ef\u4ee5\u5c01\u9b42\uff0c\u4f46\u5b83\u7684\u9b42\u9b44\u53ea\u80fd\u62ff\u4f86\u505a\u89ba\u9192\u8f49\u8077\u3002\u8ddf\u300c\u89ba\u9192\u9032\u5316\u300d\u53ea\u80fd\u4e8c\u9078\u4e00\u3002') + tbl(['\u8077\u696d', '\u6d41\u6d3e', '\u4e09\u6bb5\u7684\u88ab\u52d5\u8207\u5927\u7d55'], routeTbl(T.ROUTES, true)));
    return h;
  };
})(window);

}catch(e){try{console.error("[pack] afk-awaken-wiki.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items || !DB.mobs || !DB.maps || !W.__afkAwaken) { console.warn('[AFK-awaken-road] \u7f3a\u5c11\u89ba\u9192\u7cfb\u7d71\uff0c\u7565\u904e'); return; }
  var A = W.__afkAwaken, CLS = A.CLS, SK = A.SK;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var N = function (v) { v = Number(v); return isFinite(v) ? v : 0; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function' && !S().ff) logSys(h); } catch (e) {} };
  var dayKey = function () { return Math.floor((Date.now() + 8 * 3600000) / 86400000); };
  var mapN = function (id) { try { return (typeof mapDisplayName === 'function' && mapDisplayName(id)) || id; } catch (e) { return id; } };
  var isAw = function (p) { return !!(p && CLS[p.cls]); };

  
  var LV = [15, 30, 45, 60, 80];
  var CH_N = ['\u9192\u4f86\u7684\u7b2c\u4e00\u5929', '\u820a\u7684\u6b66\u5668', '\u8072\u97f3', '\u5169\u500b\u540d\u5b57', '\u672c\u8077\u7684\u6b98\u5f71'];
  var ROAD = {
    berserker: { guide: { id: 'npc_awq_berserker', n: '\u65b7\u65a7\u7684\u74e6\u723e\u683c', town: 'town_heine', near: 'npc_duwen' }, baseN: '\u6230\u58eb', echo: '\u6230\u58eb\u7684\u6b98\u5f71', main: 'str', mainN: '\u529b\u91cf',
      line: '\u300c\u65a7\u982d\u65b7\u4e86\uff0c\u4eba\u9084\u5728\uff0c\u90a3\u5c31\u7e7c\u7e8c\u780d\u3002\u300d',
      c1: ['elf_forest'], c2: '\u5df4\u571f\u745f', c3: ['rastabad_beast'], c4: ['\u5df4\u98a8\u7279', '\u53e4\u4ee3\u5de8\u4eba'],
      wpn: { src: 'wpn_giantaxe', n: '\u89ba\u9192\u7684\u88c2\u5730\u5de8\u65a7' },
      story: [
        '\u4f60\u9192\u4f86\u7684\u6642\u5019\u624b\u88e1\u662f\u7a7a\u7684\u3002\u7576\u6230\u58eb\u90a3\u5e7e\u4e16\u7684\u56de\u61b6\u788e\u6210\u4e86\u7247\uff0c\u6563\u5728\u5996\u9b54\u68ee\u6797\u2014\u2014\u5996\u9b54\u805e\u5f97\u5230\u4f60\u8eab\u4e0a\u7684\u820a\u8840\uff0c\u6436\u8457\u628a\u5b83\u5011\u541e\u4e0b\u53bb\u3002\u6253\u5012\u7260\u5011\uff0c\u628a\u788e\u7247\u64bf\u56de\u4f86\u3002',
        '\u4f60\u7576\u6230\u58eb\u6642\u7528\u7684\u90a3\u628a\u65a7\u982d\uff0c\u88ab\u53e4\u9b6f\u4e01\u5730\u76e3\u7684\u5df4\u571f\u745f\u64bf\u8d70\uff0c\u639b\u5728\u7260\u7684\u738b\u5ea7\u4e0a\u7576\u6230\u5229\u54c1\u3002\u53bb\u62ff\u56de\u4f86\u3002\u4e0d\u662f\u70ba\u4e86\u518d\u7528\u5b83\uff0c\u662f\u70ba\u4e86\u8ddf\u5b83\u9053\u5225\u3002',
        '\u9b54\u7378\u8a13\u7df4\u5834\u7684\u543c\u8072\u88e1\u6df7\u8457\u5225\u7684\u8072\u97f3\uff1a\u524d\u4e09\u4e16\u7684\u4f60\u5728\u558a\u3002\u6536\u96c6\u4e8c\u5341\u8072\uff0c\u4f60\u6703\u807d\u61c2\u81ea\u5df1\u7576\u521d\u70ba\u4ec0\u9ebc\u8981\u62ff\u8d77\u65a7\u982d\u3002',
        '\u5df4\u98a8\u7279\u8a18\u5f97\u4f60\u7576\u6230\u58eb\u6642\u7684\u540d\u5b57\uff0c\u53e4\u4ee3\u5de8\u4eba\u8a18\u5f97\u4f60\u73fe\u5728\u7684\u540d\u5b57\u3002\u5169\u500b\u90fd\u6253\u5012\uff0c\u5169\u500b\u540d\u5b57\u624d\u6703\u5408\u6210\u4e00\u500b\u3002',
        '\u6700\u5f8c\u4e00\u500b\u64cb\u5728\u4f60\u9762\u524d\u7684\uff0c\u662f\u7576\u5e74\u90a3\u500b\u6230\u58eb\u3002\u4ed6\u4e0d\u6703\u8b93\u8def\u2014\u2014\u56e0\u70ba\u4ed6\u5c31\u662f\u4f60\u3002'
      ], end: '\u74e6\u723e\u683c\u628a\u65b7\u65a7\u63d2\u9032\u571f\u88e1\uff1a\u300c\u597d\u4e86\uff0c\u4f60\u73fe\u5728\u53ea\u662f\u4f60\u81ea\u5df1\u3002\u300d' },
    thunder: { guide: { id: 'npc_awq_thunder', n: '\u96f7\u9cf4\u7684\u4f0a\u683c\u6d85', town: 'town_ivory_tower', near: 'npc_taras', pos: [27, 32] }, baseN: '\u6cd5\u5e2b', echo: '\u6cd5\u5e2b\u7684\u6b98\u5f71', main: 'int', mainN: '\u667a\u529b',
      line: '\u300c\u6cd5\u8853\u662f\u501f\u4f86\u7684\uff0c\u96f7\u662f\u4f60\u81ea\u5df1\u7684\u3002\u300d',
      c1: ['windwood'], c2: '\u4f0a\u5f17\u5229\u7279', c3: ['zone_39', 'zone_40', 'zone_41'], c4: ['\u51b0\u9b54', '\u98a8\u9f8d\u7684\u8b1d\u6258\u96f7'],
      wpn: { src: 'wpn_spear_rasta', n: '\u89ba\u9192\u7684\u843d\u96f7\u4e4b\u77db', cast: true },
      story: [
        '\u89ba\u9192\u90a3\u4e00\u523b\uff0c\u4f60\u7576\u6cd5\u5e2b\u6642\u80cc\u4e0b\u7684\u5492\u6587\u5168\u6563\u4e86\uff0c\u88ab\u98a8\u6728\u7684\u98a8\u6372\u8d70\uff0c\u843d\u5728\u90a3\u88e1\u7684\u602a\u7269\u8eab\u4e0a\u3002\u628a\u90a3\u4e9b\u5492\u6587\u7684\u788e\u7247\u627e\u56de\u4f86\u2014\u2014\u4f60\u4e0d\u6703\u518d\u7528\u5b83\u5011\uff0c\u4f46\u4f60\u5f97\u8a18\u5f97\u81ea\u5df1\u662f\u5f9e\u54ea\u88e1\u8d70\u4f86\u7684\u3002',
        '\u706b\u9f8d\u7a9f\u7684\u4f0a\u5f17\u5229\u7279\u541e\u904e\u4e00\u6839\u6cd5\u6756\uff0c\u90a3\u662f\u4f60\u7576\u6cd5\u5e2b\u6642\u7684\u6cd5\u6756\u3002\u6253\u5012\u7260\uff0c\u8b93\u90a3\u6839\u6cd5\u6756\u71d2\u4e7e\u6de8\u3002',
        '\u8c61\u7259\u5854\u7684\u9ad8\u6a13\u5c64\uff0c\u5230\u8655\u90fd\u662f\u4f60\u524d\u5e7e\u4e16\u7559\u4e0b\u7684\u4f4e\u8a9e\u3002\u6536\u96c6\u4e8c\u5341\u8072\uff0c\u4f60\u6703\u807d\u898b\u7b2c\u4e00\u9053\u96f7\u662f\u600e\u9ebc\u843d\u4e0b\u7684\u3002',
        '\u51b0\u9b54\u8b93\u4f60\u60f3\u8d77\u6cd5\u5e2b\u6642\u7684\u51b7\u975c\uff0c\u98a8\u9f8d\u7684\u8b1d\u6258\u96f7\u8b93\u4f60\u60f3\u8d77\u96f7\u795e\u7684\u66b4\u70c8\u3002\u5169\u500b\u90fd\u6253\u5012\uff0c\u4f60\u624d\u4e0d\u5fc5\u518d\u9078\u3002',
        '\u6700\u5f8c\u64cb\u5728\u4f60\u9762\u524d\u7684\uff0c\u662f\u7576\u5e74\u90a3\u500b\u6cd5\u5e2b\u3002\u4ed6\u6703\u7528\u4f60\u6700\u719f\u7684\u6cd5\u8853\u5c0d\u4ed8\u4f60\u3002'
      ], end: '\u4f0a\u683c\u6d85\u4ef0\u982d\u770b\u8457\u5854\u9802\u7684\u96f7\u96f2\uff1a\u300c\u807d\u5230\u4e86\u55ce\uff1f\u90a3\u662f\u4f60\u7684\u8072\u97f3\u3002\u300d' },
    paladin: { guide: { id: 'npc_awq_paladin', n: '\u5b88\u8a93\u8005 \u5361\u897f\u5b89', town: 'town_silver_knight', near: 'npc_ricky' }, baseN: '\u9a0e\u58eb', echo: '\u9a0e\u58eb\u7684\u6b98\u5f71', main: 'str', mainN: '\u529b\u91cf',
      line: '\u300c\u528d\u662f\u8a93\u8a00\uff0c\u76fe\u662f\u8a93\u8a00\u88ab\u9075\u5b88\u7684\u8b49\u660e\u3002\u300d',
      c1: ['gludio'], c2: '\u5361\u58eb\u67cf', c3: ['zone_08', 'zone_09', 'zone_10'], c4: ['\u6b7b\u4ea1\u9a0e\u58eb', '\u6df1\u6df5\u4e4b\u4e3b'],
      wpn: { src: 'wpn_2hsword', n: '\u89ba\u9192\u7684\u5b88\u8a93\u5927\u528d' },
      story: [
        '\u4f60\u7576\u9a0e\u58eb\u6642\u7acb\u904e\u5f88\u591a\u8a93\uff0c\u89ba\u9192\u6642\u5b83\u5011\u4e00\u53e5\u4e00\u53e5\u6563\u4e86\uff0c\u843d\u5728\u53e4\u9b6f\u4e01\u7684\u602a\u7269\u8eab\u4e0a\u3002\u53bb\u628a\u90a3\u4e9b\u8a93\u8a00\u7684\u788e\u7247\u64bf\u56de\u4f86\u2014\u2014\u5b88\u4e0d\u4f4f\u7684\u8a93\uff0c\u4e5f\u8a72\u89aa\u624b\u653e\u4e0b\u3002',
        '\u5361\u58eb\u67cf\u62ff\u8457\u4e00\u628a\u9a0e\u58eb\u528d\uff0c\u528d\u67c4\u4e0a\u523b\u8457\u4f60\u5f9e\u524d\u7684\u540d\u5b57\u3002\u6253\u5012\u7260\uff0c\u628a\u528d\u5f9e\u7260\u624b\u4e0a\u62ff\u56de\u4f86\u3002',
        '\u53e4\u9b6f\u4e01\u5730\u76e3\u6df1\u8655\uff0c\u56de\u97f3\u88e1\u6709\u4f60\u524d\u5e7e\u4e16\u7acb\u8a93\u7684\u8072\u97f3\u3002\u6536\u96c6\u4e8c\u5341\u8072\uff0c\u4f60\u6703\u60f3\u8d77\u7b2c\u4e00\u500b\u8a93\u662f\u5c0d\u8ab0\u7acb\u7684\u3002',
        '\u6b7b\u4ea1\u9a0e\u58eb\u662f\u9a0e\u58eb\u5b88\u4e0d\u4f4f\u8a93\u7684\u6a23\u5b50\uff0c\u6df1\u6df5\u4e4b\u4e3b\u662f\u795e\u8056\u528d\u58eb\u6700\u6015\u6210\u70ba\u7684\u6a23\u5b50\u3002\u5169\u500b\u90fd\u6253\u5012\uff0c\u4f60\u5c31\u77e5\u9053\u81ea\u5df1\u7ad9\u5728\u54ea\u4e00\u908a\u3002',
        '\u6700\u5f8c\u64cb\u5728\u4f60\u9762\u524d\u7684\uff0c\u662f\u7576\u5e74\u90a3\u500b\u9a0e\u58eb\u3002\u4ed6\u7acb\u904e\u7684\u8a93\uff0c\u4f60\u90fd\u9084\u8a18\u5f97\u3002'
      ], end: '\u5361\u897f\u5b89\u628a\u76fe\u653e\u5728\u4f60\u8173\u908a\uff1a\u300c\u5f9e\u4eca\u5929\u8d77\uff0c\u4f60\u4e0d\u5fc5\u518d\u5411\u8ab0\u8b49\u660e\u4e86\u3002\u300d' },
    darkknight: { guide: { id: 'npc_awq_darkknight', n: '\u5f71\u7e2b\u7684\u8389\u745f', town: 'town_silent', near: 'npc_runde' }, baseN: '\u9ed1\u6697\u5996\u7cbe', echo: '\u9ed1\u6697\u5996\u7cbe\u7684\u6b98\u5f71', main: 'str', mainN: '\u529b\u91cf',
      line: '\u300c\u9ed1\u6697\u4e0d\u662f\u85cf\u8eab\u8655\uff0c\u662f\u6230\u5834\u3002\u300d',
      c1: ['silent_outer'], c2: '\u99ac\u5eab\u723e', c3: ['demon_temple'], c4: ['\u6df7\u6c8c', '\u6b7b\u4ea1'],
      wpn: { src: 'wpn_greatsword', n: '\u89ba\u9192\u7684\u5f71\u7e2b\u5927\u528d' },
      story: [
        '\u4f60\u7576\u9ed1\u6697\u5996\u7cbe\u6642\u85cf\u5728\u5f71\u5b50\u88e1\u7684\u90a3\u4e9b\u8a18\u61b6\uff0c\u89ba\u9192\u6642\u5168\u88ab\u626f\u4e86\u51fa\u4f86\uff0c\u6563\u5728\u6c89\u9ed8\u6d1e\u7a74\u5916\u9762\u3002\u628a\u5b83\u5011\u64bf\u56de\u4f86\u2014\u2014\u5f9e\u4eca\u4ee5\u5f8c\uff0c\u4f60\u4e0d\u518d\u8eb2\u3002',
        '\u99ac\u5eab\u723e\u624b\u4e0a\u90a3\u5c0d\u96d9\u5200\uff0c\u662f\u4f60\u7576\u9ed1\u6697\u5996\u7cbe\u6642\u7684\u6b66\u5668\u3002\u6253\u5012\u7260\uff0c\u8b93\u90a3\u5c0d\u5200\u56de\u5230\u5f71\u5b50\u88e1\u3002',
        '\u9b54\u65cf\u795e\u6bbf\u88e1\u6709\u5f88\u591a\u8072\u97f3\u5728\u558a\u4f60\u7684\u820a\u540d\u5b57\u3002\u6536\u96c6\u4e8c\u5341\u8072\uff0c\u4f60\u6703\u660e\u767d\u5f71\u5b50\u70ba\u4ec0\u9ebc\u4e00\u76f4\u8ddf\u8457\u4f60\u3002',
        '\u6df7\u6c8c\u8207\u6b7b\u4ea1\u662f\u6697\u5f71\u795e\u6bbf\u7684\u5169\u4f4d\u4e3b\u4eba\u3002\u4e00\u4f4d\u77e5\u9053\u4f60\u904e\u53bb\u8eb2\u5728\u54ea\u88e1\uff0c\u4e00\u4f4d\u77e5\u9053\u4f60\u672a\u4f86\u6703\u8d70\u5230\u54ea\u88e1\u3002\u5169\u500b\u90fd\u6253\u5012\u3002',
        '\u6700\u5f8c\u64cb\u5728\u4f60\u9762\u524d\u7684\uff0c\u662f\u7576\u5e74\u90a3\u500b\u9ed1\u6697\u5996\u7cbe\u3002\u4ed6\u5f9e\u4f86\u4e0d\u6b63\u9762\u51fa\u624b\u2014\u2014\u9019\u4e00\u6b21\u4f60\u8981\u903c\u4ed6\u73fe\u8eab\u3002'
      ], end: '\u8389\u745f\u5f9e\u5f71\u5b50\u88e1\u8d70\u51fa\u4f86\uff1a\u300c\u4f60\u770b\uff0c\u5149\u7167\u5230\u4f60\u4e86\uff0c\u5f71\u5b50\u9084\u5728\u3002\u300d' },
    runeblade: { guide: { id: 'npc_awq_runeblade', n: '\u7b26\u77f3\u5320 \u6b50\u5766', town: 'town_behemoth', near: 'npc_procel' }, baseN: '\u9f8d\u9a0e\u58eb', echo: '\u9f8d\u9a0e\u58eb\u7684\u6b98\u5f71', main: 'str', mainN: '\u529b\u91cf',
      line: '\u300c\u9f8d\u7d66\u4f60\u529b\u91cf\uff0c\u7b26\u77f3\u8b93\u4f60\u8a18\u5f97\u600e\u9ebc\u7528\u5b83\u3002\u300d',
      c1: ['dragon_valley'], c2: '\u98db\u9f8d', c3: ['zone_30', 'zone_31'], c4: ['\u706b\u7130\u4e4b\u5f71', '\u4e0d\u6b7b\u9ce5'],
      wpn: { src: 'wpn_longsword', n: '\u89ba\u9192\u7684\u7b26\u6587\u9577\u528d', cast: true },
      story: [
        '\u89ba\u9192\u6642\uff0c\u4f60\u8eab\u4e0a\u7684\u9f8d\u8840\u9000\u4e86\u4e00\u534a\uff0c\u9000\u6389\u7684\u90a3\u4e00\u534a\u6210\u4e86\u788e\u7247\uff0c\u6563\u5728\u9f8d\u4e4b\u8c37\u3002\u628a\u788e\u7247\u64bf\u56de\u4f86\uff0c\u6211\u66ff\u4f60\u523b\u9032\u7b26\u77f3\u3002',
        '\u9f8d\u4e4b\u8c37\u7684\u98db\u9f8d\u53fc\u8d70\u4e86\u4f60\u7576\u9f8d\u9a0e\u58eb\u6642\u7684\u528d\u3002\u6253\u5012\u7260\uff0c\u628a\u528d\u62ff\u56de\u4f86\uff0c\u90a3\u4e0a\u9762\u7684\u9f8d\u9c57\u7d0b\u8def\u9084\u7528\u5f97\u5230\u3002',
        '\u9f8d\u4e4b\u8c37\u5730\u76e3\u6df1\u8655\u7684\u9f8d\u543c\u88e1\u6709\u4f60\u524d\u5e7e\u4e16\u7684\u8072\u97f3\u3002\u6536\u96c6\u4e8c\u5341\u8072\uff0c\u7b26\u77f3\u624d\u6703\u8a18\u5f97\u5b83\u8a72\u8a18\u7684\u4e8b\u3002',
        '\u706b\u7130\u4e4b\u5f71\u71d2\u904e\u9f8d\u9a0e\u58eb\u7684\u8840\uff0c\u4e0d\u6b7b\u9ce5\u71d2\u4e0d\u6b7b\u3002\u5169\u500b\u90fd\u6253\u5012\uff0c\u4f60\u7684\u8840\u548c\u7b26\u77f3\u624d\u6703\u5408\u5728\u4e00\u8d77\u3002',
        '\u6700\u5f8c\u64cb\u5728\u4f60\u9762\u524d\u7684\uff0c\u662f\u7576\u5e74\u90a3\u500b\u9f8d\u9a0e\u58eb\u3002\u4ed6\u8eab\u4e0a\u6709\u5b8c\u6574\u7684\u9f8d\u8840\u2014\u2014\u4f60\u6c92\u6709\uff0c\u4f46\u4f60\u6709\u7b26\u77f3\u3002'
      ], end: '\u6b50\u5766\u628a\u6700\u5f8c\u4e00\u9846\u7b26\u77f3\u6309\u9032\u4f60\u7684\u528d\u67c4\uff1a\u300c\u523b\u597d\u4e86\u3002\u9019\u4e00\u9846\uff0c\u523b\u7684\u662f\u4f60\u81ea\u5df1\u3002\u300d' }
  };
  var ORDER = ['berserker', 'thunder', 'paladin', 'darkknight', 'runeblade'];
  var C1_KILLS = 100, C1_ITEMS = 10, C1_RATE = 0.12, C3_KILLS = 300, C3_ITEMS = 20, C3_RATE = 0.08, GOLD1 = 500000, DIA3 = 300, EN1 = 7, BOOK_GOLD = 100000;
  var itemN1 = function (r) { return r.baseN + '\u7684\u56de\u61b6\u788e\u7247'; };
  var ITEM3 = '\u8f2a\u8ff4\u7684\u8072\u97f3';

  
  var wpnId = function (cls) { return 'afk_awq_wpn_' + cls; };
  var cloakId = function (cls, t) { return 'afk_awq_cloak' + t + '_' + cls; };
  ORDER.forEach(function (cls) {
    var r = ROAD[cls], w = r.wpn, s = DB.items[w.src], id = wpnId(cls);
    if (s && !DB.items[id]) {
      var d = JSON.parse(JSON.stringify(s));
      d.img = typeof getIconUrl === 'function' ? getIconUrl(s) : s.img;
      ['legend', 'relic', 'procSkill', 'procRate', 'procRateBase', 'procRatePerEn', 'spellProc', 'gachaWeight', 'set'].forEach(function (k) { delete d[k]; });
      Object.assign(d, { n: w.n, req: cls, safe: 0, p: 1000, gachaWeight: 0, noTrade: true, noSell: true, noEnhance: true, ttmiMaxLevel: 60, afkQuestWpn: 60, c: 'text-sky-300',
        d: CLS[cls].n + '\u5c08\u7528\u3002\u89ba\u9192\u4e4b\u8def\u7b2c 1 \u7ae0\u7684\u734e\u52f5\uff0c\u62ff\u5230\u6642\u5c31\u662f +' + EN1 + '\uff0c\u4e0d\u80fd\u5f37\u5316\uff1bLv60 \u4ee5\u4e0b\u624d\u80fd\u88dd\u5099\uff08\u7b49\u7d1a\u8d85\u904e\u6703\u81ea\u52d5\u5378\u4e0b\uff09\u3002\u4e0d\u80fd\u8ce3\uff0c\u4e0d\u9700\u8981\u6642\u53ef\u4ee5\u5728\u80cc\u5305\u88e1\u522a\u9664\u3002' });
      d.hit = N(d.hit) + 4; d.dmgBonus = N(d.dmgBonus) + 4;
      if (w.cast) { d.mdmg = N(d.mdmg) + 4; d.magicHit = N(d.magicHit) + 3; }
      DB.items[id] = d;
      try { if (typeof WEAPON_TAGS !== 'undefined' && WEAPON_TAGS[w.src] && !WEAPON_TAGS[id]) WEAPON_TAGS[id] = WEAPON_TAGS[w.src].slice ? WEAPON_TAGS[w.src].slice() : WEAPON_TAGS[w.src]; } catch (e) {}
    }
    var src1 = DB.items.arm_official_cloak, img1 = src1 && typeof getIconUrl === 'function' ? getIconUrl(src1) : (src1 && src1.img);
    [[1, 3, 1, 0, '\u89ba\u9192\u62ab\u98a8', '\u7b2c 2 \u7ae0'], [2, 5, 2, 300, '\u89ba\u9192\u62ab\u98a8\u30fb\u771f', '\u7b2c 4 \u7ae0\uff08\u5347\u7d1a\uff09']].forEach(function (t) {
      var cid = cloakId(cls, t[0]); if (DB.items[cid]) return;
      var o = { n: t[4], type: 'arm', slot: 'cloak', req: cls, safe: 4, p: 1000, gachaWeight: 0, noTrade: true, noSell: true, ac: t[1], c: t[0] === 2 ? 'text-amber-300' : 'text-sky-300', img: img1,
        d: CLS[cls].n + '\u5c08\u7528\u3002\u89ba\u9192\u4e4b\u8def' + t[5] + '\u7684\u734e\u52f5\u3002AC \u2212' + t[1] + '\u3001' + r.mainN + ' +' + t[2] + (t[3] ? '\u3001\u6700\u5927 HP +' + t[3] : '') + '\u3002\u4e0d\u80fd\u8ce3\uff0c\u4e0d\u9700\u8981\u6642\u53ef\u4ee5\u5728\u80cc\u5305\u88e1\u522a\u9664\u3002' };
      o[r.main] = t[2]; if (t[3]) o.mhp = t[3];
      DB.items[cid] = o;
    });
  });

  
  
  var store = function (p) {
    p = p || P(); if (!p) return null;
    var q = p.awkRoad;
    if (!q || typeof q !== 'object' || q.cls !== p.cls) { q = p.awkRoad = { cls: p.cls, s: [0, 0, 0, 0, 0], k: 0, i: 0, b: {}, f5: 0, t: false }; }
    if (!Array.isArray(q.s) || q.s.length !== 5) q.s = [0, 0, 0, 0, 0];
    if (!q.b || typeof q.b !== 'object') q.b = {};
    return q;
  };
  var cur = function (q) { for (var i = 0; i < 5; i++) if (q.s[i] !== 2) return i; return 5; };
  var need = function (r, i) {
    if (i === 0) return { maps: r.c1, kills: C1_KILLS, items: C1_ITEMS, itemN: itemN1(r) };
    if (i === 1) return { boss: [r.c2] };
    if (i === 2) return { maps: r.c3, kills: C3_KILLS, items: C3_ITEMS, itemN: ITEM3 };
    if (i === 3) return { boss: r.c4 };
    return { echo: true };
  };
  var ready = function (p, q, i) {
    var r = ROAD[p.cls], n = need(r, i);
    if (n.kills) return q.k >= n.kills && q.i >= n.items;
    if (n.boss) return n.boss.every(function (b) { return !!q.b[b]; });
    return false;
  };
  var bossWhere = function (name) {
    var ids = Object.keys(DB.mobs).filter(function (k) { return DB.mobs[k] && DB.mobs[k].n === name; }), out = [];
    Object.keys(DB.maps).forEach(function (m) { if (/^afk_|^town_/.test(m)) return; try { if (W.AFK_EXTRA && AFK_EXTRA.floorHidden && AFK_EXTRA.floorHidden(m)) return; } catch (e) {}   var L = DB.maps[m]; if (Array.isArray(L) && ids.some(function (x) { return L.indexOf(x) >= 0; })) { var t = mapN(m); if (t && t !== m && out.indexOf(t) < 0) out.push(t); } });
    return out.slice(0, 3).join('\uff0f');
  };

  
  var give = function (id, n) { try { return gainItem(id, n || 1, true, true); } catch (e) { return null; } };
  var lastOf = function (p, id) { return (p.inv || []).filter(function (x) { return x && x.id === id; }).pop(); };
  var dia = function (n) { try { var r = W.pandoraAdjustSharedDiamonds(n) || {}; return !!r.ok; } catch (e) { return false; } };
  var hasBook = function (p, book) { return (p.inv || []).some(function (x) { return x && x.id === book; }); };
  var bookList = function (p, tier) {
    return Object.keys(SK).filter(function (id) { var s = SK[id]; return s.cls === p.cls && s.tier === tier && s.book && DB.items[s.book]; })
      .sort(function (a, b) { return (N(DB.items[SK[a].book].p) - N(DB.items[SK[b].book].p)) || (SK[a].lv - SK[b].lv); });
  };
  var learned = function (p, id) { return !!(p.skills && p.skills.indexOf(id) >= 0); };
  var reward = function (p, q, i, arg) {
    var r = ROAD[p.cls], got = [];
    if (i === 0) {
      give(wpnId(p.cls), 1); var w = lastOf(p, wpnId(p.cls)); if (w) w.en = EN1;
      p.gold = N(p.gold) + GOLD1;
      got.push(DB.items[wpnId(p.cls)].n + ' +' + EN1, '\u91d1\u5e63 ' + GOLD1.toLocaleString());
    } else if (i === 1) {
      var pick = bookList(p, '\u4e00\u822c').filter(function (id) { return !learned(p, id) && !hasBook(p, SK[id].book); }).slice(0, 3);
      pick.forEach(function (id) { give(SK[id].book, 1); got.push(DB.items[SK[id].book].n); });
      if (pick.length < 3) { var g = (3 - pick.length) * BOOK_GOLD; p.gold = N(p.gold) + g; got.push('\u91d1\u5e63 ' + g.toLocaleString() + '\uff08\u6280\u80fd\u66f8\u5df2\u7d93\u90fd\u6709\u4e86\uff09'); }
      give(cloakId(p.cls, 1), 1); got.push(DB.items[cloakId(p.cls, 1)].n);
    } else if (i === 2) {
      var s = SK[arg]; if (!s || s.cls !== p.cls || s.tier !== '\u82f1\u96c4' || !DB.items[s.book]) return null;
      give(s.book, 1); got.push(DB.items[s.book].n);
      if (dia(DIA3)) got.push('\u9f8d\u4e4b\u947d\u77f3 ' + DIA3); else { p.gold = N(p.gold) + DIA3 * 1000; got.push('\u91d1\u5e63 ' + (DIA3 * 1000).toLocaleString() + '\uff08\u9f8d\u4e4b\u947d\u77f3\u5e33\u6236\u66ab\u6642\u7121\u6cd5\u4f7f\u7528\uff09'); }
    } else if (i === 3) {
      var c1 = cloakId(p.cls, 1), c2 = cloakId(p.cls, 2), done = false, eq = p.eq || {};
      Object.keys(eq).forEach(function (k) { var e = eq[k]; if (!done && e && e.id === c1) { e.id = c2; done = true; } });
      if (!done) (p.inv || []).forEach(function (x) { if (!done && x && x.id === c1) { x.id = c2; done = true; } });
      if (!done) give(c2, 1);
      got.push(DB.items[c2].n + (done ? '\uff08\u539f\u672c\u7684\u62ab\u98a8\u76f4\u63a5\u5347\u7d1a\uff0c\u5f37\u5316\u503c\u4fdd\u7559\uff09' : ''));
      try { calcStats(); } catch (e) {}
    } else if (i === 4) {
      q.t = true; got.push('\u7a31\u865f\u300c\u9192\u4f86\u7684' + CLS[p.cls].n + '\u300d');
    }
    return got;
  };

  
  var accept = function (i) {
    var p = P(); if (!isAw(p)) return '\u89ba\u9192\u4ee5\u5f8c\u624d\u80fd\u8d70\u9019\u689d\u8def\u3002';
    var q = store(p); if (cur(q) !== i || q.s[i] !== 0) return '';
    if (N(p.lv) < LV[i]) return '\u9700\u8981 Lv' + LV[i] + '\u3002';
    q.s[i] = 1; q.k = 0; q.i = 0; q.b = {};
    sys('<span class="text-amber-300 font-bold">' + esc(ROAD[p.cls].guide.n) + '\uff1a</span>' + esc(ROAD[p.cls].story[i]));
    try { saveGame(); } catch (e) {}
    return '\u63a5\u4e0b\u4e86\u7b2c ' + (i + 1) + ' \u7ae0\u300c' + CH_N[i] + '\u300d\u3002';
  };
  var complete = function (i, arg) {
    var p = P(); if (!isAw(p)) return '';
    var q = store(p); if (q.s[i] !== 1 || !ready(p, q, i)) return '';
    var got = reward(p, q, i, arg); if (!got) return { err: '\u8acb\u9078\u4e00\u672c\u82f1\u96c4\u6280\u80fd\u66f8\u3002' };
    q.s[i] = 2; q.k = 0; q.i = 0; q.b = {};
    sys('<span class="c-legend font-bold">\u89ba\u9192\u4e4b\u8def\u7b2c ' + (i + 1) + ' \u7ae0\u300c' + CH_N[i] + '\u300d\u5b8c\u6210\uff01</span><span class="text-amber-200">\u7372\u5f97\uff1a' + got.map(esc).join('\u3001') + '\u3002</span>');
    try { updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    return '\u7b2c ' + (i + 1) + ' \u7ae0\u5b8c\u6210\uff1a' + got.join('\u3001') + '\u3002';
  };

  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var ms = (typeof mapState !== 'undefined') ? mapState : null, m = ms && ms.mobs ? ms.mobs[idx] : null, was = !!(m && !m._dead), at = ms && ms.current;
      var r = oKill.apply(this, arguments);
      try {
        var p = P(); if (!was || !m || !m._dead || !isAw(p) || m._awqSeen) return r;
        m._awqSeen = true;
        var q = p.awkRoad; if (!q || q.cls !== p.cls) return r;
        var i = cur(q); if (i > 3 || q.s[i] !== 1) return r;
        var R0 = ROAD[p.cls], n = need(R0, i);
        if (n.kills && n.maps.indexOf(at) >= 0 && m.race !== '\u5efa\u7bc9') {
          if (q.k < n.kills) q.k++;
          var rate = i === 0 ? C1_RATE : C3_RATE;
          if (q.i < n.items && Math.random() < rate) { q.i++; sys('<span class="text-amber-200">\u89ba\u9192\u4e4b\u8def\uff1a\u62ff\u5230\u300c' + esc(n.itemN) + '\u300d\uff08' + q.i + '\uff0f' + n.items + '\uff09\u3002</span>'); }
          if (q.k === n.kills && q.i >= n.items) sys('<span class="text-emerald-300">\u89ba\u9192\u4e4b\u8def\u7b2c ' + (i + 1) + ' \u7ae0\u7684\u76ee\u6a19\u90fd\u5b8c\u6210\u4e86\uff0c\u56de\u53bb\u627e' + esc(R0.guide.n) + '\u3002</span>');
        } else if (n.boss && n.boss.indexOf(m.n) >= 0 && !q.b[m.n]) {
          q.b[m.n] = 1;
          sys('<span class="text-emerald-300">\u89ba\u9192\u4e4b\u8def\uff1a\u6253\u5012\u4e86\u300c' + esc(m.n) + '\u300d\u3002' + (ready(p, q, i) ? '\u56de\u53bb\u627e' + esc(R0.guide.n) + '\u3002' : '') + '</span>');
        }
      } catch (e) { console.warn('[AFK-awaken-road] kill', e); }
      return r;
    };
  }

  
  var MAP = 'afk_awq_echo', MAPN = '\u8f2a\u8ff4\u7684\u8ff4\u5eca';
  DB.maps[MAP] = [];
  try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/1920x1080/\u6642\u7a7a\u88c2\u75d5\u6230\u5834.jpg'; } catch (e) {}
  try { if (typeof MAP_DESC !== 'undefined' && !MAP_DESC[MAP]) MAP_DESC[MAP] = '\u4e09\u6bb5\u8f2a\u8ff4\u758a\u5728\u4e00\u8d77\u7684\u5730\u65b9\uff0c\u672c\u8077\u6642\u7684\u81ea\u5df1\u5728\u9019\u88e1\u7b49\u4f60\u3002'; } catch (e) {}
  try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = MAPN; } catch (e) {}
  var ECHO = { hp: 180000, ac: -70, mr: 70, dmg: [5, 60], db: 130, hit: 120, exp: 20000 };
  var TROLL = { berserker: 'troll_warrior', thunder: 'troll_mage', paladin: 'troll_knight', darkknight: 'troll_dark', runeblade: 'troll_dragon' };
  var AVB = { berserker: '\u6230\u58eb', thunder: '\u6cd5\u5e2b', paladin: '\u9a0e\u58eb', darkknight: '\u9ed1\u6697\u5996\u7cbe', runeblade: '\u9f8d\u9a0e\u58eb' };
  var hasArt = function (name) { try { return typeof ANIM_MANIFEST !== 'undefined' && !!ANIM_MANIFEST['assets/anim/' + name]; } catch (e) { return false; } };
  var buildEcho = function (p) {
    var r = ROAD[p.cls], t = DB.mobs[TROLL[p.cls]] || DB.mobs.troll_warrior, m = JSON.parse(JSON.stringify(t));
    ['trollPlayer', 'scale', 'wild', 'regenFix'].forEach(function (k) { delete m[k]; });
    var fem = /\u5973|\u516c\u4e3b/.test(String(p.awkAvatar || p.avatar || ''));
    Object.assign(m, { n: r.echo, lv: 80, race: '\u4e0d\u6b7b', beh: '\u4e3b\u52d5', boss: true, e: 'none', hp: ECHO.hp, ac: ECHO.ac, mr: ECHO.mr, dmg: ECHO.dmg.slice(), db: ECHO.db, hit: ECHO.hit,
      exp: ECHO.exp, goldMin: 0, goldMax: 0, noCharm: true, afkAwqEcho: 1 });
    m.atkSpd = Math.max(0.5, Math.min(1.5, N(t.atkSpd) * 3 || 1));
    ['mag', 'mag2', 'mag3', 'mag4', 'mag5'].forEach(function (k) { var g = m[k]; if (!g) return; if (g.dmg) { g.dmg = [5, 60]; g.db = 100 + 40 * (N(g.dbLvMult) || 1); delete g.dbLv; delete g.dbLvMult; } });
    if (m.onHitPoison) m.onHitPoison.d = 120;
    var av = (fem ? '\u5973' : '\u7537') + AVB[p.cls];
    m._pvpAvatar = av; m.img = 'assets/classanim/' + av + 'F/unarmed_idle_0.png';
    try {
      if (typeof MOB_ANIM_NAMES !== 'undefined' && typeof MOB_ANIM_ALIAS !== 'undefined') {
        if (hasArt(m.n)) { if (MOB_ANIM_ALIAS[m.n]) { delete MOB_ANIM_ALIAS[m.n]; try { delete _mobAnimCache[m.n]; } catch (e) {} } MOB_ANIM_NAMES.add(m.n); }
        else {
          var dir = '\u73a9\u5bb6' + av;
          if (MOB_ANIM_ALIAS[m.n] !== dir) { MOB_ANIM_ALIAS[m.n] = dir; try { if (typeof _mobAnimCache !== 'undefined') delete _mobAnimCache[m.n]; } catch (e) {} }
          MOB_ANIM_NAMES.add(m.n); if (typeof MOB_ANIM_SPRITE_SHADOW !== 'undefined') MOB_ANIM_SPRITE_SHADOW.add(m.n);
        }
      }
    } catch (e) {}
    return m;
  };
  
  (function () {
    try {
      var names = ORDER.map(function (c) { return ROAD[c].echo; }).filter(function (n) { return !hasArt(n); });
      if (!names.length) return;
      var css = names.map(function (n) { return '#battle-view .mob-img-inner img[alt="' + n + '"]'; }).join(',') + '{filter:brightness(.55) saturate(.35) hue-rotate(200deg) drop-shadow(0 0 6px rgba(139,92,246,.85))!important}';
      var st = document.createElement('style'); st.id = 'afk-awq-echo-css'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  })();
  (function () {   
    try {
      var st = document.createElement('style'); st.id = 'afk-awq-solo-css';
      st.textContent = 'body.afk-awq-solo .party-sprite{display:none!important}body.afk-awq-solo #squad-tab-team>div{display:none!important}'
        + 'body.afk-awq-solo #squad-tab-team::before{content:"\u968a\u54e1\u5728\u9580\u5916\u7b49\u4f60\u3002";display:block;padding:8px;color:#c4b5fd;font-size:13px}';
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  })();

  
  var bench = function (p) { (p.allies || []).forEach(function (a) { if (!a || a._awqBench) return; a._awqBench = 1; a.curHp = 0; a._downed = true; a._reviveCd = 99999; }); };
  var unbench = function (p) { (p && p.allies || []).forEach(function (a) { if (!a || !a._awqBench) return; delete a._awqBench; a._downed = false; a._reviveCd = 0; a.curHp = N(a.mhp) || N(a.hp) || 1; if (N(a.mmp)) a.mp = a.mmp; }); };
  var lastMap = null, echoRun = null;
  var watch = function () {
    var c = (typeof mapState !== 'undefined') ? mapState.current : null, p = P();
    if (c !== lastMap) { if (lastMap === MAP && c !== MAP) { unbench(p); echoRun = null; } lastMap = c; }
    try { if (document.body) document.body.classList.toggle('afk-awq-solo', c === MAP); } catch (e) {}
    if (c === MAP && p) (p.allies || []).forEach(function (a) { if (a && a._awqBench) { a._downed = true; a.curHp = 0; a._reviveCd = 99999; } });
    else if (p && (p.allies || []).some(function (a) { return a && a._awqBench; })) unbench(p);
  };
  var goTown = function (p) { try { setMapSelectors(ROAD[p.cls] ? ROAD[p.cls].guide.town : 'town_silver_knight'); changeMap(true); } catch (e) {} };
  var enterEcho = function () {
    var p = P(); if (!isAw(p)) return '\u89ba\u9192\u4ee5\u5f8c\u624d\u80fd\u8d70\u9019\u689d\u8def\u3002';
    var q = store(p);
    if (q.s[4] !== 1) return '';
    if (q.f5 === dayKey()) return '\u4eca\u5929\u5df2\u7d93\u8ddf\u6b98\u5f71\u4ea4\u624b\u904e\u4e86\uff0c\u660e\u5929\uff08\u53f0\u7063\u6642\u9593 00:00 \u4ee5\u5f8c\uff09\u518d\u4f86\u3002';
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(MAP)) return '';
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    try { if (typeof closeTownFloatWindow === 'function') closeTownFloatWindow(); } catch (e) {}
    try { if (typeof closeWarehouseWindow === 'function') closeWarehouseWindow(); } catch (e) {}
    try { if (typeof saveSiegeBossHp === 'function') saveSiegeBossHp(); } catch (e) {}
    mapState.current = MAP; p.lastBattleMap = MAP; lastMap = MAP;
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null];
    mapState.targetIdx = -1; mapState.forceBoss = false;
    S()._kbRespawnAt = null; S()._kbVictory = false;
    echoRun = { spawned: false, done: false };
    bench(p);
    try { calcStats(); p.hp = p.mhp; p.mp = p.mmp; } catch (e) {}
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
    sys('<span class="font-bold" style="color:#c4b5fd">\u3010' + MAPN + '\u3011</span>\u968a\u54e1\u505c\u5728\u9580\u5916\u3002\u8ff4\u5eca\u76e1\u982d\u7ad9\u8457\u4e00\u500b\u719f\u6089\u7684\u8eab\u5f71\u2014\u2014' + esc(ROAD[p.cls].echo) + '\u3002');
    try { renderMobs(); syncMapSelectors(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    return true;
  };
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      if (typeof mapState === 'undefined' || mapState.current !== MAP) return oSpawn.apply(this, arguments);
      var p = P();
      if (!echoRun) echoRun = { spawned: false, done: false };
      if (idx !== 1 || echoRun.spawned || !p || !ROAD[p.cls]) { if (!mapState.mobs[idx] || mapState.mobs[idx]._dead) mapState.mobs[idx] = null; return; }
      var m = buildEcho(p);
      mapState.mobs[idx] = Object.assign(m, { curHp: m.hp, uid: uid(), _born: ++_mobBornSeq, _bornMs: Date.now(), _magCd: {}, justHit: false, st: newMobStatus() });
      echoRun.spawned = true;
      try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(mapState.mobs[idx]); } catch (e) {}
      try { if (!S().ff) renderMobs(); } catch (e) {}
    };
  }
  if (typeof W.killMob === 'function') {   
    var oKill2 = W.killMob;
    W.killMob = function (idx) {
      var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null, was = !!(m && !m._dead);
      var r = oKill2.apply(this, arguments);
      try {
        var p = P();
        if (was && m && m._dead && m.afkAwqEcho && mapState.current === MAP && isAw(p) && echoRun && !echoRun.done) {
          echoRun.done = true;
          var q = store(p);
          if (q.s[4] === 1) {
            var got = reward(p, q, 4); q.s[4] = 2;
            sys('<span class="c-legend font-bold">\u89ba\u9192\u4e4b\u8def\u7b2c 5 \u7ae0\u300c' + CH_N[4] + '\u300d\u5b8c\u6210\uff01</span><span class="text-amber-200">' + esc(ROAD[p.cls].echo) + '\u6563\u6210\u5149\u9ede\uff0c\u843d\u56de\u4f60\u8eab\u4e0a\u3002\u7372\u5f97\uff1a' + got.map(esc).join('\u3001') + '\u3002</span>');
            sys('<span class="text-amber-200">' + esc(ROAD[p.cls].end) + '</span>');
            sys('<span style="color:#f0c4f5">\u4f0a\u745f\u62c9\u7684\u8072\u97f3\u5f9e\u5f88\u9060\u7684\u5730\u65b9\u50b3\u4f86\uff1a\u300c\u4e09\u6bb5\u8f2a\u8ff4\u7684\u9b42\u9b44\uff0c\u7d42\u65bc\u53ea\u5269\u4e0b\u4e00\u500b\u4f60\u3002\u6b61\u8fce\u9192\u4f86\u3002\u300d</span>');
          }
          setTimeout(function () { try { if (mapState.current === MAP) { goTown(P()); saveGame(); } } catch (e) {} }, 1500);
        }
      } catch (e) { console.warn('[AFK-awaken-road] echo', e); }
      return r;
    };
  }
  
  var hookDeath = function () {
    if (typeof W.killPlayer !== 'function' || W.killPlayer.__awq) return;
    var oDie = W.killPlayer;
    W.killPlayer = function () {
      var p = P();
      if (!p || typeof mapState === 'undefined' || mapState.current !== MAP) return oDie.apply(this, arguments);
      try {
        var q = store(p); q.f5 = dayKey();
        p.dead = false;
        if (p.statuses) Object.keys(p.statuses).forEach(function (k) { if (typeof p.statuses[k] === 'number') p.statuses[k] = 0; });
        try { document.getElementById('btn-revive').classList.add('hidden'); var ip = document.getElementById('btn-revive-inplace'); if (ip) ip.classList.add('hidden'); } catch (e) {}
        sys('<span class="text-red-400 font-bold">\u4f60\u88ab' + esc(ROAD[p.cls].echo) + '\u6253\u5012\u4e86\u2026\u2026</span><span class="text-slate-300">\uff08\u89ba\u9192\u4e4b\u8def\uff1a\u4e0d\u640d\u5931\u7d93\u9a57\uff0c\u660e\u5929\u53ef\u4ee5\u518d\u6311\u6230\uff09</span>');
        echoRun = null; goTown(p);
        try { calcStats(); p.hp = p.mhp; p.mp = p.mmp; updateUI(); saveGame(); } catch (e) {}
      } catch (e) { console.warn('[AFK-awaken-road] death', e); }
    };
    W.killPlayer.__awq = true;
    try { (0, eval)('killPlayer = window.killPlayer'); } catch (e) {}
  };
  hookDeath();
  if (typeof W.reviveMercenary === 'function') {   
    var oRev = W.reviveMercenary;
    W.reviveMercenary = function () { if (typeof mapState !== 'undefined' && mapState.current === MAP) return false; return oRev.apply(this, arguments); };
    try { (0, eval)('reviveMercenary = window.reviveMercenary'); } catch (e) {}
  }
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { try { watch(); } catch (e) {} return oTick.apply(this, arguments); };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }

  
  var titled = function (p) { return !!(isAw(p) && p.awkRoad && p.awkRoad.cls === p.cls && p.awkRoad.t); };
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent) { var p = P(); return (ent && ent === p && titled(p)) ? 0.97 : 1; });
  var hookDmg = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.damage.__awq) return;
    var o = C.damage;
    C.damage = function (actor, target, amount) {
      var r = o.apply(this, arguments);
      try { var p = P(); if (r > 0 && actor && actor === p && titled(p)) r = Math.max(1, Math.floor(r * 1.03)); } catch (e) {}
      return r;
    };
    C.damage.__awq = true;
  };
  hookDmg(); W.addEventListener('load', hookDmg);

  
  var spotOf = function (town, id) {
    try {
      var ov = (typeof TOWN_NPC_POS_OVERRIDE !== 'undefined' && TOWN_NPC_POS_OVERRIDE[town]) || {};
      if (ov[id]) return { x: ov[id][0], y: ov[id][1] };
      var t = DB.towns[town], i = t ? (t.npcs || []).findIndex(function (n) { return n && n.id === id; }) : -1;
      var sp = (typeof TOWN_NPC_SPOTS !== 'undefined' && TOWN_NPC_SPOTS[town]) || null;
      if (i < 0 || !sp || !sp.length) return null;
      var s = sp[i % sp.length], wrap = Math.floor(i / sp.length);
      return { x: Math.min(92, s[0] + wrap * 3), y: Math.min(90, s[1] + wrap * 2) };
    } catch (e) { return null; }
  };
  var placed = {};
  var placeGuides = function (only) {
    ORDER.forEach(function (cls) {
      if (only && ROAD[cls].guide.town !== only) return;
      var g = ROAD[cls].guide, t = DB.towns[g.town]; if (!t) return;
      t.npcs = t.npcs || [];
      if (!t.npcs.some(function (n) { return n.id === g.id; })) t.npcs.push({ id: g.id, n: g.n, title: '\u89ba\u9192\u4e4b\u8def', type: 'quest', d: CLS[cls].n + '\u7684\u5f15\u8def\u4eba\u3002' + ROAD[cls].line });
      try {
        if (typeof TOWN_NPC_POS_OVERRIDE === 'undefined') return;
        var ov = TOWN_NPC_POS_OVERRIDE[g.town] || (TOWN_NPC_POS_OVERRIDE[g.town] = {});
        if (g.pos) { ov[g.id] = g.pos.slice(); return; }
        if (ov[g.id] && !placed[g.id]) return;
        var b = spotOf(g.town, g.near); if (!b) return;
        var others = t.npcs.filter(function (n) { return n.id !== g.id && n.id !== g.near; }).map(function (n) { return spotOf(g.town, n.id); }).filter(Boolean);
        var best = null, bestD = -1, pick = null;
        [[8, 0], [-8, 0], [0, 9], [6, 7], [-6, 7], [6, -7], [-6, -7], [11, 3], [-11, 3], [0, -10]].forEach(function (o) {
          if (pick) return;
          var c = { x: b.x + o[0], y: b.y + o[1] }; if (c.x < 6 || c.x > 94 || c.y < 24 || c.y > 90) return;
          var d = others.reduce(function (m, s) { return Math.min(m, Math.hypot((s.x - c.x) * 16 / 9, s.y - c.y)); }, 999);
          if (d >= 9) pick = c; else if (d > bestD) { best = c; bestD = d; }
        });
        best = pick || best;
        if (best) { ov[g.id] = [Math.round(best.x), Math.round(best.y)]; placed[g.id] = 1; }
      } catch (e) {}
    });
  };
  placeGuides();
  if (typeof W.renderTownNPCMap === 'function') {   
    var oTown = W.renderTownNPCMap;
    W.renderTownNPCMap = function (townId) { try { placeGuides(townId); } catch (e) {} return oTown.apply(this, arguments); };
    try { (0, eval)('renderTownNPCMap = window.renderTownNPCMap'); } catch (e) {}
  }

  
  var STN = ['\u672a\u63a5\u53d6', '\u9032\u884c\u4e2d', '\u5df2\u5b8c\u6210'];
  var cnt = function (a, b) { return '<b style="color:' + (a >= b ? '#4ade80' : '#fca5a5') + '">' + Math.min(a, b) + '</b>\uff0f' + b; };
  var html = function (p, attr, inGuide) {
    var K = W.__afkNpcKit; if (K && K.css) K.css();
    var h = '';
    if (!isAw(p)) {
      h += '<div class="ax-h">\u89ba\u9192\u4e4b\u8def</div><div class="ax-desc">\u89ba\u9192\u4ee5\u5f8c\uff0c\u5f15\u8def\u4eba\u624d\u6703\u70ba\u4f60\u5e36\u8def\u3002\u4e94\u500b\u89ba\u9192\u8077\u696d\u7684\u5f15\u8def\u4eba\uff1a</div>';
      ORDER.forEach(function (c) { var g = ROAD[c].guide; h += '<div class="ax-note">' + esc(CLS[c].n) + '\uff1a' + esc(g.n) + '\uff08' + esc(mapN(g.town)) + '\uff09</div>'; });
      return h;
    }
    var r = ROAD[p.cls], q = store(p), ci = cur(q), btn = function (act, label, ok, arg) { return '<button type="button" ' + attr + '="' + act + '"' + (arg != null ? ' data-aw-arg="' + esc(arg) + '"' : '') + (ok ? '' : ' disabled') + '>' + label + '</button>'; };
    h += '<div class="ax-h">\u89ba\u9192\u4e4b\u8def\u30fb' + esc(CLS[p.cls].n) + '\uff08' + q.s.filter(function (x) { return x === 2; }).length + '\uff0f5 \u7ae0\uff09</div>';
    if (!inGuide) h += '<div class="ax-note">\u5f15\u8def\u4eba\uff1a' + esc(r.guide.n) + '\uff08' + esc(mapN(r.guide.town)) + '\uff09' + esc(r.line) + '</div>';
    if (q.t) h += '<div class="ax-desc" style="color:#fde68a">\u7a31\u865f\u300c\u9192\u4f86\u7684' + esc(CLS[p.cls].n) + '\u300d\uff1a\u9020\u6210\u7684\u50b7\u5bb3 +3%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22123%\u3002</div>';
    if (!inGuide) h += '<div class="ax-act" style="margin:6px 0">' + btn('go', '\u524d\u5f80' + esc(mapN(r.guide.town)) + '\u627e' + esc(r.guide.n), true) + '</div>';
    for (var i = 0; i < 5; i++) {
      var s = q.s[i], n = need(r, i), lock = i > ci, lvOk = N(p.lv) >= LV[i];
      var body = '<div class="ax-desc">' + esc(r.story[i]) + '</div>', goal = '';
      if (n.kills) goal = '\u5728' + n.maps.map(mapN).map(esc).join('\u3001') + '\u6253\u5012\u602a\u7269 ' + (s === 1 ? cnt(q.k, n.kills) : n.kills + ' \u96bb') + '\uff0c\u6536\u96c6\u300c' + esc(n.itemN) + '\u300d' + (s === 1 ? cnt(q.i, n.items) : n.items + ' \u500b');
      else if (n.boss) goal = '\u6253\u5012 ' + n.boss.map(function (b) { return (s === 1 ? (q.b[b] ? '\u2705' : '\u2b1c') : '') + '<b>' + esc(b) + '</b><span class="ax-note">\uff08' + esc(bossWhere(b)) + '\uff09</span>'; }).join('\u3001');
      else goal = '\u55ae\u4eba\u6311\u6230\u300c' + esc(r.echo) + '\u300d\uff08\u968a\u54e1\u5728\u9580\u5916\u7b49\uff1b\u6253\u8f38\u4e0d\u6263\u7d93\u9a57\uff0c\u9694\u5929\u53ef\u4ee5\u518d\u6253\uff09' + (s === 1 && q.f5 === dayKey() ? '<span class="no">\u3000\u4eca\u5929\u5df2\u7d93\u6311\u6230\u904e\u4e86</span>' : '');
      var rw = ['', '', '', '', ''];
      rw[0] = esc((DB.items[wpnId(p.cls)] || {}).n) + ' +' + EN1 + '\uff08\u4e0d\u80fd\u5f37\u5316\uff0cLv60 \u4ee5\u4e0b\u7528\uff09\u3001\u91d1\u5e63 ' + GOLD1.toLocaleString();
      rw[1] = '\u4e00\u822c\u6280\u80fd\u66f8 3 \u672c\uff08\u9084\u6c92\u5b78\u7684\uff0c\u5f9e\u4fbf\u5b9c\u7684\u958b\u59cb\uff09\u3001' + esc((DB.items[cloakId(p.cls, 1)] || {}).n) + '\uff08AC \u22123\u3001' + esc(r.mainN) + ' +1\uff09';
      rw[2] = '\u82f1\u96c4\u6280\u80fd\u66f8 1 \u672c\uff08\u81ea\u5df1\u9078\uff09\u3001\u9f8d\u4e4b\u947d\u77f3 ' + DIA3;
      rw[3] = '\u89ba\u9192\u62ab\u98a8\u5347\u7d1a\u6210\u300c' + esc((DB.items[cloakId(p.cls, 2)] || {}).n) + '\u300d\uff08AC \u22125\u3001' + esc(r.mainN) + ' +2\u3001\u6700\u5927 HP +300\uff09';
      rw[4] = '\u7a31\u865f\u300c\u9192\u4f86\u7684' + esc(CLS[p.cls].n) + '\u300d\uff08\u9020\u6210\u7684\u50b7\u5bb3 +3%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22123%\uff09';
      var act = '';
      if (s === 2) act = '<span class="ok">\u5df2\u5b8c\u6210</span>';
      else if (lock) act = '<span class="ax-note">\u5148\u5b8c\u6210\u524d\u4e00\u7ae0</span>';
      else if (!lvOk) act = '<span class="no">\u9700\u8981 Lv' + LV[i] + '</span>';
      else if (!inGuide) act = s === 0 ? '<span class="ax-note">\u5230' + esc(r.guide.n) + '\u90a3\u88e1\u63a5\u53d6</span>' : (i === 4 ? '<span class="ax-note">\u5230' + esc(r.guide.n) + '\u90a3\u88e1\u6311\u6230</span>' : (ready(p, q, i) ? '<span class="ok">\u56de' + esc(r.guide.n) + '\u90a3\u88e1\u4ea4\u4ed8</span>' : '<span class="ax-note">\u9032\u884c\u4e2d</span>'));
      else if (s === 0) act = btn('accept', '\u63a5\u53d6', true, i);
      else if (i === 4) act = btn('echo', '\u9032\u5165' + MAPN, q.f5 !== dayKey());
      else if (i === 2 && ready(p, q, i)) act = '<div class="ax-note" style="width:100%">\u9078\u4e00\u672c\u82f1\u96c4\u6280\u80fd\u66f8\uff1a</div>' + bookList(p, '\u82f1\u96c4').map(function (id) { return btn('done', esc(SK[id].n) + (learned(p, id) ? '\uff08\u5df2\u5b78\uff09' : ''), true, i + ':' + id); }).join('');
      else act = btn('done', '\u4ea4\u4ed8', ready(p, q, i), i);
      h += '<div class="ax-row' + (s === 2 || lock ? ' off' : '') + '" style="display:block"><div class="ax-name">\u7b2c ' + (i + 1) + ' \u7ae0\u3000' + esc(CH_N[i]) + '\u3000<span class="ax-note">Lv' + LV[i] + '\u30fb' + (lock ? '\u672a\u89e3\u9396' : STN[s]) + '</span></div>'
        + (s === 2 ? '' : body + '<div class="ax-desc">\u76ee\u6a19\uff1a' + goal + '</div>')
        + '<div class="ax-note">\u734e\u52f5\uff1a' + rw[i] + '</div><div class="ax-act" style="margin-top:6px;flex-wrap:wrap;gap:6px">' + act + '</div></div>';
    }
    if (q.s[4] === 2) h += '<div class="ax-desc" style="color:#f0c4f5;margin-top:8px">' + esc(r.end) + '</div>';
    return h;
  };
  var click = function (act, arg) {
    var p = P(); if (!p) return '';
    if (act === 'go') { if (!ROAD[p.cls]) return ''; try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {} goTown(p); return '\u5df2\u7d93\u56de\u5230' + mapN(ROAD[p.cls].guide.town) + '\uff0c' + ROAD[p.cls].guide.n + '\u5c31\u5728\u9644\u8fd1\u3002'; }
    if (act === 'accept') return accept(N(arg));
    if (act === 'done') { var sp = String(arg || '').split(':'); return complete(N(sp[0]), sp[1]); }
    if (act === 'echo') { var r = enterEcho(); return r === true ? '' : r; }
    return '';
  };
  
  try { (A.tabs = A.tabs || []).push({ id: 'road', label: '\u89ba\u9192\u4e4b\u8def', show: function (p) { return isAw(p); }, render: function (p) { return html(p, 'data-aw-x', false); }, click: function (a, g) { return click(a, g); } }); } catch (e) {}
  
  var gui = { box: null, msg: '', err: '' };
  var renderGuide = function (cls, box) {
    if (!box) return; var p = P(), r = ROAD[cls];
    var h = '<div class="afk-ax" id="afk-awq"><p class="ax-lore">' + esc(r.line) + '</p>';
    if (!p || p.cls !== cls) h += '<div class="ax-desc">' + esc(r.guide.n) + '\u770b\u4e86\u4f60\u4e00\u773c\uff1a\u300c\u7b49\u4f60\u89ba\u9192\u6210' + esc(CLS[cls].n) + '\u518d\u4f86\u3002\u300d</div>';
    else h += html(p, 'data-awq', true);
    h += '<div class="ax-err">' + esc(gui.err) + '</div><div class="ax-msg">' + esc(gui.msg) + '</div></div>';
    box.innerHTML = h; gui.box = box; gui.cls = cls; gui.msg = ''; gui.err = '';
  };
  var hookGuides = function () {
    var K = W.__afkNpcKit; if (!K || !K.hookNpc) return;
    ORDER.forEach(function (cls) { var g = ROAD[cls].guide; K.hookNpc(g.id, g.n, '\u89ba\u9192\u4e4b\u8def', function (box) { renderGuide(cls, box); }); });
  };
  if (W.__afkNpcKit) hookGuides(); else W.addEventListener('load', hookGuides);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-awq]'); if (!b || !gui.box || !gui.box.contains(b) || b.disabled) return;
    e.preventDefault();
    var m = click(b.getAttribute('data-awq'), b.getAttribute('data-aw-arg'));
    if (m && m.err) gui.err = m.err; else gui.msg = m || '';
    if (document.body.contains(gui.box)) renderGuide(gui.cls, gui.box);
  }, true);

  W.__afkAwakenRoad = { ROAD: ROAD, LV: LV, CH_N: CH_N, MAP: MAP, store: store, cur: cur, ready: ready, accept: accept, complete: complete, enterEcho: enterEcho, buildEcho: buildEcho, wpnId: wpnId, cloakId: cloakId, titled: titled, html: html };
  
  try {
    Object.keys(DB.towns || {}).forEach(function (tid) {
      (DB.towns[tid].npcs || []).forEach(function (n) {
        if (!n || !n.darkOnly || n.__afkDarkVis) return;
        Object.defineProperty(n, '__afkDarkVis', { value: true });
        Object.defineProperty(n, 'darkOnly', { configurable: true, enumerable: true,
          get: function () { try { var p = P(); if (p && p.cls !== 'dark' && typeof questCls === 'function' && questCls(p) === 'dark') return false; } catch (e) {} return true; },
          set: function () {} });
      });
    });
  } catch (e) {}

  
  var CAN_DEL = /^afk_awq_(wpn|cloak)/;
  W.__afkDelNovice = function (uid) {
    var p = P(); if (!p) return;
    var it = (p.inv || []).find(function (x) { return x && String(x.uid) === String(uid); }), d = it && DB.items[it.id];
    if (!it || !CAN_DEL.test(it.id)) return;
    if (it.lock) { try { logSys('<span class="text-amber-300">\u9019\u4ef6\u9396\u5b9a\u4e2d\uff0c\u5148\u89e3\u9396\u624d\u80fd\u522a\u9664\u3002</span>'); } catch (e) {} return; }
    var go = function () {
      p.inv = p.inv.filter(function (x) { return x !== it; });
      try { if (typeof closeModal === 'function') closeModal(); } catch (e) {}
      try { logSys('<span class="text-slate-300">\u522a\u9664\u4e86\u300c' + esc(d ? d.n : it.id) + '\u300d\u3002</span>'); } catch (e) {}
      try { if (typeof updateUI === 'function') updateUI(); if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
      try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
    };
    var msg = '\u78ba\u5b9a\u8981\u522a\u9664\u300c' + (d ? d.n : it.id) + '\u300d\u55ce\uff1f\u522a\u9664\u5f8c\u4e0d\u6703\u9000\u56de\u4efb\u4f55\u6771\u897f\uff0c\u4e5f\u62ff\u4e0d\u56de\u4f86\u3002';
    if (W.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u522a\u9664\u9053\u5177', message: msg, okText: '\u522a\u9664', cancelText: '\u53d6\u6d88', onOk: go }); else if (confirm(msg)) go();
  };
  if (typeof W.openModal === 'function' && !W.openModal.__afkDelNov) {
    var oOpen = W.openModal;
    W.openModal = function (item, isEq) {
      var r = oOpen.apply(this, arguments);
      try {
        if (item && !isEq && CAN_DEL.test(item.id || '')) {
          var box = document.getElementById('modal-actions');
          if (box && !box.querySelector('[data-afk-delnov]')) {
            box.insertAdjacentHTML('beforeend', '<button type="button" data-afk-delnov="' + esc(item.uid) + '" class="col-span-2 w-full btn border-rose-800 bg-rose-950 hover:bg-rose-900 py-2 text-base font-bold text-rose-200">\ud83d\uddd1 \u522a\u9664\uff08\u4e0d\u80fd\u8ce3\u7684\u65b0\u624b\u734e\u52f5\uff09</button>');
          }
        }
      } catch (e) {}
      return r;
    };
    W.openModal.__afkDelNov = true;
    document.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest && ev.target.closest('[data-afk-delnov]'); if (!b) return; ev.preventDefault(); W.__afkDelNovice(b.getAttribute('data-afk-delnov')); }, true);   
    try { (0, eval)('openModal = window.openModal'); } catch (e) {}
  }
  console.log('[AFK-awaken-road] \u5df2\u555f\u7528\uff1a\u89ba\u9192\u4e4b\u8def\uff08\u4e94\u500b\u89ba\u9192\u8077\u696d × 5 \u7ae0\uff09');
})();

}catch(e){try{console.error("[pack] afk-awaken-road.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var NPC = 'npc_afk_storyteller';
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var qcls = function (p) { try { return typeof questCls === 'function' ? questCls(p) : p.cls; } catch (e) { return p.cls; } };
  var done = function (p, key) { return !!(p && p.trialQ && p.trialQ[key] === 2); };
  var BASE = ['royal', 'knight', 'mage', 'elf', 'dark', 'illusion', 'warrior', 'dragon'];
  var BASE_N = { royal: '\u738b\u65cf', knight: '\u9a0e\u58eb', mage: '\u6cd5\u5e2b', elf: '\u5996\u7cbe', dark: '\u9ed1\u6697\u5996\u7cbe', illusion: '\u5e7b\u8853\u58eb', warrior: '\u6230\u58eb', dragon: '\u9f8d\u9a0e\u58eb' };
  var AWK = ['berserker', 'thunder', 'paladin', 'darkknight', 'runeblade'];
  var LINES = ['redlion', 'aden', 'dreamq', 'riftq', 'evaq', 'halpas', 'hardin'];
  var view = { tab: null, open: {} };

  var awkName = function (c) { try { return (W.__awkName && W.__awkName(c)) || c; } catch (e) { return c; } };

  
  var sagaArcs = function (p, cls) {
    var S = W.AFK_CLASS_SAGA; if (!S || !S.saga || !S.saga[cls]) return [];
    var mine = qcls(p) === cls, s = S.saga[cls];
    var ch = (S.chapters || []).filter(function (c) { return c.cls === cls; }).map(function (c) {
      return { t: c.title, lv: c.lv, story: c.story, ok: mine && done(p, c.key) };
    });
    return [{ arc: '\u8077\u696d\u5287\u60c5\u300c' + (s.arc || '') + '\u300d', chapters: ch, note: mine ? '' : '\u8981\u7528' + BASE_N[cls] + '\uff08\u6216\u5b83\u89ba\u9192\u5f8c\u7684\u8077\u696d\uff09\u7684\u89d2\u8272\u505a\u5b8c\uff0c\u624d\u770b\u5f97\u5230\u5167\u5bb9\u3002' }];
  };
  var roadArcs = function (p, cls) {
    var R = W.__afkAwakenRoad; if (!R || !R.ROAD || !R.ROAD[cls]) return [];
    var r = R.ROAD[cls], q = p.awkRoad, mine = p.cls === cls && q && q.cls === cls;
    var ch = (r.story || []).map(function (txt, i) { return { t: (R.CH_N && R.CH_N[i]) || ('\u7b2c ' + (i + 1) + ' \u7ae0'), lv: R.LV ? R.LV[i] : '', story: txt, ok: !!(mine && Array.isArray(q.s) && q.s[i] === 2) }; });
    return [{ arc: '\u89ba\u9192\u4e4b\u8def' + (r.line ? '\u3000' + r.line : ''), chapters: ch, note: mine ? '' : '\u8981\u7528' + awkName(cls) + '\u7684\u89d2\u8272\u505a\u5b8c\uff0c\u624d\u770b\u5f97\u5230\u5167\u5bb9\u3002' }];
  };
  var lineArc = function (p, id) {
    if (id === 'aden') {
      var A = W.AFK_ADEN_QUESTS; if (!A || !A.quests) return null;
      var c0 = qcls(p), kf = function (q) { return A.keyOf ? A.keyOf(q, p) : q.key + '_' + c0; };
      return { arc: '\u4e9e\u4e01\u7684\u9670\u5f71', chapters: A.quests.map(function (q) { return { t: q.title, lv: q.lv, story: q.story, ok: done(p, kf(q)) }; }) };
    }
    var L = W.__afkLore, line = L && L.lines && L.lines[id]; if (!line) return null;
    var c = qcls(p), ch = (line.chapters || []).map(function (x, i) { return { t: x.title, lv: x.lv, story: x.story, ok: done(p, L.keyOf(line, i, c)) }; });
    var all = ch.length && ch.every(function (x) { return x.ok; });
    return { arc: line.name, chapters: ch, intro: ch.length && ch[0].ok ? line.intro : '', outro: all ? line.outro : '' };
  };
  var arcsOf = function (p, tab) {
    if (tab === 'common') return LINES.map(function (id) { return lineArc(p, id); }).filter(Boolean);
    if (AWK.indexOf(tab) >= 0) return roadArcs(p, tab);
    return sagaArcs(p, tab);
  };

  var css = function () {
    if (document.getElementById('afk-sb-css')) return;
    var s = document.createElement('style'); s.id = 'afk-sb-css';
    s.textContent = '#afk-sb{font-size:14px;color:#e5e7eb}#afk-sb .sb-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}'
      + '#afk-sb .sb-tabs button{padding:4px 10px;border:1px solid #475569;border-radius:6px;background:#1e293b;color:#cbd5e1;cursor:pointer}'
      + '#afk-sb .sb-tabs button.on{background:#7c2d12;border-color:#f59e0b;color:#fef3c7;font-weight:700}'
      + '#afk-sb .sb-grp{color:#94a3b8;font-size:12px;width:100%;margin-top:2px}'
      + '#afk-sb .sb-arc{border:1px solid #334155;border-radius:8px;padding:8px 10px;margin-bottom:10px;background:#0f172a}'
      + '#afk-sb .sb-arc h4{margin:0 0 6px;color:#fde68a;font-size:15px}'
      + '#afk-sb .sb-ch{border-top:1px solid #1e293b;padding:6px 0}#afk-sb .sb-ch:first-of-type{border-top:0}'
      + '#afk-sb .sb-t{display:flex;justify-content:space-between;gap:8px;cursor:pointer}#afk-sb .sb-t b{color:#fca5a5}'
      + '#afk-sb .sb-t.off{cursor:default;color:#64748b}#afk-sb .sb-t.off b{color:#64748b}'
      + '#afk-sb .sb-body{margin-top:6px;line-height:1.75;color:#e2e8f0;white-space:pre-wrap}'
      + '#afk-sb .sb-io{line-height:1.7;color:#f0c4f5;margin:4px 0 8px;padding:6px 10px;border-left:3px solid #a855f7}'
      + '#afk-sb .sb-note{color:#94a3b8;font-size:12px;margin-bottom:4px}';
    document.head.appendChild(s);
  };

  var render = function (div) {
    var p = P(); if (!div || !p) return;
    css();
    if (!view.tab) view.tab = BASE.indexOf(p.cls) >= 0 ? p.cls : AWK.indexOf(p.cls) >= 0 ? p.cls : 'common';
    var btn = function (k, n) { return '<button type="button" data-sb="tab:' + k + '"' + (view.tab === k ? ' class="on"' : '') + '>' + esc(n) + '</button>'; };
    var h = '<div id="afk-sb"><div class="sb-note">\u8aaa\u66f8\u4eba\uff1a\u300c\u6545\u4e8b\u53ea\u8b1b\u7d66\u8d70\u904e\u90a3\u6bb5\u8def\u7684\u4eba\u807d\u3002\u300d\u2014\u2014\u9019\u88e1\u6536\u8457\u4f60\u9019\u500b\u89d2\u8272\u505a\u5b8c\u7684\u6bcf\u4e00\u7ae0\u5287\u60c5\u3002</div>'
      + '<div class="sb-tabs">' + btn('common', '\u5171\u901a\u5287\u60c5') + '<span class="sb-grp">\u8077\u696d\u5287\u60c5</span>' + BASE.map(function (c) { return btn(c, BASE_N[c]); }).join('')
      + '<span class="sb-grp">\u89ba\u9192\u4e4b\u8def</span>' + AWK.map(function (c) { return btn(c, awkName(c)); }).join('') + '</div>';
    arcsOf(p, view.tab).forEach(function (a, ai) {
      var n = a.chapters.filter(function (c) { return c.ok; }).length;
      h += '<div class="sb-arc"><h4>' + esc(a.arc) + '\u3000<small style="color:#94a3b8">' + n + '\uff0f' + a.chapters.length + ' \u7ae0</small></h4>';
      if (a.note) h += '<div class="sb-note">' + esc(a.note) + '</div>';
      if (a.intro) h += '<div class="sb-io">' + esc(a.intro) + '</div>';
      a.chapters.forEach(function (c, i) {
        var k = view.tab + ':' + ai + ':' + i, open = !!view.open[k];
        h += '<div class="sb-ch"><div class="sb-t' + (c.ok ? '' : ' off') + '"' + (c.ok ? ' data-sb="ch:' + esc(k) + '"' : '') + '><span><b>\u7b2c ' + (i + 1) + ' \u7ae0</b>\u3000' + esc(c.t) + '</span><span>' + (c.lv ? 'Lv' + esc(c.lv) + '\u3000' : '') + (c.ok ? (open ? '\u6536\u8d77 \u25b2' : '\u95b1\u8b80 \u25bc') : '\u9084\u6c92\u7d93\u6b77') + '</span></div>'
          + (c.ok && open ? '<div class="sb-body">' + esc(c.story) + '</div>' : '') + '</div>';
      });
      if (a.outro) h += '<div class="sb-io">' + esc(a.outro) + '</div>';
      h += '</div>';
    });
    div.innerHTML = h + '</div>';
    if (!div.__sbBound) {
      div.__sbBound = true;
      div.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-sb]'); if (!b) return;
        var k = b.getAttribute('data-sb'), i = k.indexOf(':'), a = k.slice(0, i), v = k.slice(i + 1);
        if (a === 'tab') { view.tab = v; view.open = {}; } else if (a === 'ch') view.open[v] = !view.open[v];
        render(div);
      });
    }
  };
  var openBook = function () {
    if (typeof W.openTownFloatWindow === 'function') { try { W.openTownFloatWindow('\u7121\u540d\u7684\u8aaa\u66f8\u4eba', '\u6545\u4e8b\u96c6', render); return; } catch (e) {} }
    var c = document.getElementById('interaction-content'); if (c) render(c);
  };
  W.__afkStorybook = { open: openBook, render: render, arcsOf: arcsOf };

  
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try {
        if (npcId === NPC) {
          var div = document.getElementById('interaction-content');
          if (div && !div.querySelector('#afk-sb-host')) {
            Array.prototype.slice.call(div.children).forEach(function (c) { if (/\u7cfb\u7d71\u5efa\u7f6e\u4e2d/.test(c.textContent || '')) c.remove(); });
            var host = document.createElement('div'); host.id = 'afk-sb-host'; host.style.marginTop = '10px';
            div.appendChild(host); render(host);
          }
        }
      } catch (e) {}
      return r;
    };
  }
})();

}catch(e){try{console.error("[pack] afk-storybook.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'newzones', name: '\u65b0\u5730\u5716\u8207\u55ae\u4eba\u526f\u672c', group: '\u904a\u6232\u5167\u5bb9', def: true, desc: '\u4f69\u7279\u62c9\u3001\u96ea\u58c1\u71df\u5730\u3001\u4fe1\u5ff5\u4e4b\u5854\u3001\u7834\u6ec5\u7684\u5947\u5ca9\u5730\u76e3\u3001\u57ce\u5821\u5730\u76e3\uff0c\u4ee5\u53ca\u51b0\u4e4b\u5973\u738b\u7684\u5bae\u6bbf\u3001\u4e2d\u592e\u5bfa\u9662\u3001\u706b\u9f8d\u5de2\u7a74\u3001\u5c4d\u9b42\u5854\u56db\u500b\u55ae\u4eba\u526f\u672c' });
  if (T && !T.enabled('newzones')) return;
  if (typeof DB === 'undefined' || !DB.maps || !DB.mobs || !DB.towns) return;
  var L = W.__afkLore, K = W.__afkNpcKit;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var N = function (x) { return Number(x) || 0; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { logSys(h); } catch (e) {} };
  var cur = function () { return (typeof mapState !== 'undefined' && mapState.current) || ''; };
  var mobs = function () { return (typeof mapState !== 'undefined' && mapState.mobs) || []; };
  var GET = function (n) { try { return (0, eval)('typeof ' + n + ' !== "undefined" ? ' + n + ' : null'); } catch (e) { return null; } };
  var WEAK = { fire: 'earth', wind: 'water', water: 'fire', earth: 'wind', none: 'none' };   

  
  var clone = function (src, lv, weak, tag) {
    var b = DB.mobs[src]; if (!b) return null;
    var id = 'afk_nz_' + src + '_' + lv + (weak ? '_' + weak : '') + (tag || '');
    if (DB.mobs[id]) return id;
    var m = JSON.parse(JSON.stringify(b)), k = Math.max(1, lv / Math.max(1, N(b.lv)));
    m.lv = Math.max(N(b.lv), lv);
    m.hp = Math.max(1, Math.round(N(b.hp || 100) * Math.pow(k, 2.2)));
    var sd = function (o) { if (o && Array.isArray(o.dmg)) o.dmg = [o.dmg[0], Math.max(2, Math.round(o.dmg[1] * k))]; };
    sd(m); sd(m.mag); sd(m.mag2); sd(m.mag3);
    m.db = Math.round(N(b.db) * Math.pow(k, 1.3)); m.hit = Math.round(N(b.hit) * k);
    m.exp = Math.round(N(b.exp) * k * k); m.goldMin = Math.round(N(b.goldMin) * k); m.goldMax = Math.round(N(b.goldMax) * k);
    if (weak && WEAK[weak]) m.e = WEAK[weak];
    m._nzSrc = src;
    DB.mobs[id] = m;
    return id;
  };
  var pool = function (list, lv, weak) { return list.map(function (s) { return clone(s, lv, weak); }).filter(Boolean); };

  
  
  var PAN = ['panacea_white', 0.5];   
  var NEWM = {
    
    p_beetle: ['\u7532\u87f2', 'thebes_scarab', [PAN]], p_bug: ['\u6bd2\u87f2', 'afk_ttmi_147', [PAN]], p_wingspider: ['\u7ffc\u8718\u86db', 'afk_ttmi_148', [PAN]],
    p_hippogriff: ['\u9df9\u7345', 'griffon', [PAN]], p_armadillo: ['\u72b0\u72f3', 'armadillo', [PAN]], p_desertlizard: ['\u6c99\u6f20\u8725\u8734', 'evil_lizard', [PAN]],
    
    p_cactus: ['\u760b\u72c2\u4ed9\u4eba\u638c', 'thebes_mandra', [PAN, ['arm_69', 0.1]]], p_spore: ['\u5b62\u5b50\u4eba', 'nm_038', [PAN, ['arm_69', 0.1]]], p_cactusdog: ['\u4ed9\u4eba\u638c\u72d7', 'doberman', [PAN, ['arm_69', 0.1]]],
    
    p_sandfin: ['\u6c99\u9c2d', 'cr_fafurion_m2', [PAN, ['acc_134', 0.1]]], p_sabertooth: ['\u528d\u9f52\u864e', 'afk_ttmi_2', [PAN, ['acc_134', 0.1]]], p_bluetongue: ['\u85cd\u820c', 'obli_evillizard', [PAN, ['acc_134', 0.1]]],
    
    p_thief_war: ['\u76dc\u8cca\u5718\u6230\u58eb', 'afk_ttmi_24', [PAN, ['acc_120', 0.1]]], p_thief_mage: ['\u76dc\u8cca\u5718\u9b54\u6cd5\u5e2b', 'pride_flamemage', [PAN, ['acc_120', 0.1]]], p_thief_bow: ['\u76dc\u8cca\u5718\u5f13\u624b', 'afk_ttmi_23', [PAN, ['acc_120', 0.1]]],
    
    p_rockwar: ['\u5ca9\u77f3\u6230\u58eb', 'afk_ttmi_46', [PAN, ['amu_str', 0.1]]], p_sandman: ['\u6c99\u4eba', 'thebes_obelisk', [PAN, ['amu_str', 0.1]]], p_rockbeast: ['\u5ca9\u77f3\u91ce\u7378', 'iv_stone_golem', [PAN, ['amu_str', 0.1]]],
    
    p_earthgolem: ['\u4f69\u7279\u62c9\u5927\u5730\u9b54\u50cf', 'afk_ttmi_47', [PAN, ['wpn_damascus', 0.1]]], p_golem: ['\u4f69\u7279\u62c9\u9b54\u50cf', 'afk_ttmi_48', [PAN, ['wpn_damascus', 0.1]]],
    p_guardian: ['\u4f69\u7279\u62c9\u5b88\u8b77\u8005', 'afk_ttmi_49', [PAN, ['wpn_damascus', 0.1], ['bk_aw_runeblade_illusion2', 0.01]]],
    
    r_evil: ['\u90aa\u60e1\u7684\u7f6a\u72af', 'bandit', 'earth'], r_cruel: ['\u6b98\u5fcd\u7684\u7f6a\u72af', 'bandit', 'earth'], r_violent: ['\u66b4\u529b\u7684\u7f6a\u72af', 'afk_ttmi_25', 'earth'], r_hungry: ['\u98e2\u9913\u7684\u7f6a\u72af', 'ghoul', 'fire']
  };
  var CRIM = [['glv_official', 0.05], ['bot_official', 0.05], ['shd_official', 0.05], ['arm_official_cloak', 0.05], ['wpn_thunder_sword', 0.05], ['scroll_armor', 1], ['scroll_weapon', 0.5]];
  var NMID = {};
  var NM_ART = {};   
  ["\u4ed9\u4eba\u638c\u72d7", "\u4f69\u7279\u62c9\u5927\u5730\u9b54\u50cf", "\u4f69\u7279\u62c9\u5b88\u8b77\u8005", "\u4f69\u7279\u62c9\u9b54\u50cf", "\u528d\u9f52\u864e", "\u5b62\u5b50\u4eba", "\u5ca9\u77f3\u6230\u58eb", "\u5ca9\u77f3\u91ce\u7378", "\u66b4\u529b\u7684\u7f6a\u72af", "\u6b98\u5fcd\u7684\u7f6a\u72af", "\u6bd2\u87f2", "\u6c99\u4eba", "\u6c99\u6f20\u8725\u8734", "\u6c99\u9c2d", "\u72b0\u72f3", "\u7532\u87f2", "\u760b\u72c2\u4ed9\u4eba\u638c", "\u76dc\u8cca\u5718\u5f13\u624b", "\u76dc\u8cca\u5718\u6230\u58eb", "\u76dc\u8cca\u5718\u9b54\u6cd5\u5e2b", "\u7ffc\u8718\u86db", "\u85cd\u820c", "\u90aa\u60e1\u7684\u7f6a\u72af", "\u98e2\u9913\u7684\u7f6a\u72af", "\u9df9\u7345"].forEach(function (n) { NM_ART[n] = 1; });
  Object.keys(NEWM).forEach(function (k) {
    var x = NEWM[k], src = DB.mobs[x[1]]; if (!src) return;
    var id = 'afk_nzm_' + k, m = JSON.parse(JSON.stringify(src));
    m.n = x[0]; delete m.boss; delete m.afkTtmi;
    var weak = /^p_/.test(k) ? 'fire' : x[2]; if (weak && WEAK[weak]) m.e = WEAK[weak];   
    if (k === 'r_hungry') m.race = '\u4e0d\u6b7b';
    DB.mobs[id] = m; NMID[k] = id;
    try { if (NM_ART[x[0]]) { var nms = GET('MOB_ANIM_NAMES'), al = GET('MOB_ANIM_ALIAS'); if (nms) nms.add(x[0]); if (al) delete al[x[0]]; } else if (L && L.aliasAnim) L.aliasAnim(x[0], src.n); } catch (e) {}
    try { var MD = GET('MOB_DROPS'); if (MD) MD[x[0]] = (/^p_/.test(k) ? x[2] : CRIM).map(function (e) { return e.slice(); }).filter(function (e) { return DB.items[e[0]]; }); } catch (e) {}
  });
  var nm = function (keys) { return keys.map(function (k) { return NMID[k]; }).filter(Boolean); };
  
  var BG = 'assets/area/1920x1080/';
  var ZONES = [
    
    { id: 'petra_baobab', n: '\u7334\u9eb5\u5305\u6a39\u68ee\u6797', region: 'petra', cat: 'wild', lv: 82, bg: '', mobs: nm(['p_cactus', 'p_spore', 'p_cactusdog']), drops: 'gem' },
    { id: 'petra_oasis', n: '\u4f69\u7279\u62c9\u7da0\u6d32', region: 'petra', cat: 'wild', lv: 83, bg: '', mobs: nm(['p_beetle', 'p_bug', 'p_wingspider', 'p_hippogriff', 'p_armadillo', 'p_desertlizard']), drops: 'gem' },
    { id: 'petra_canyon', n: '\u7802\u4e4b\u6c99\u6f20\u5cfd\u8c37', region: 'petra', cat: 'wild', lv: 84, bg: '', mobs: nm(['p_sandfin', 'p_sabertooth', 'p_bluetongue']), drops: 'gem' },
    { id: 'petra_dry', n: '\u4e7e\u67af\u7684\u6c99\u6f20\u5730\u5e36', region: 'petra', cat: 'wild', lv: 84, bg: '', mobs: nm(['p_rockwar', 'p_sandman', 'p_rockbeast']), drops: 'gem' },
    { id: 'petra_bandit', n: '\u76dc\u8cca\u5718\u71df\u5730', region: 'petra', cat: 'wild', lv: 85, weak: 'fire', bg: '', mobs: nm(['p_thief_war', 'p_thief_mage', 'p_thief_bow']).concat(['afk_mb_bandit']), drops: 'gem' },
    { id: 'petra_nemesis', n: '\u53e4\u4ee3\u5175\u5668\u6d85\u9ed8\u897f\u65af\u99d0\u7d2e\u5730', region: 'petra', cat: 'wild', lv: 87, bg: '', mobs: ['afk_ttmi_44', 'afk_ttmi_45', 'afk_ttmi_46', 'afk_ttmi_47', 'afk_ttmi_48', 'afk_ttmi_49', 'afk_ttmi_50'], drops: 'gem' },
    { id: 'petra_ruins', n: '\u5ee2\u589f\u90fd\u5e02\u5165\u53e3', region: 'petra', cat: 'wild', lv: 86, weak: 'fire', bg: '', mobs: nm(['p_earthgolem', 'p_golem', 'p_guardian']), drops: 'gem' },
    { id: 'petra_sandhell', n: '\u6c99\u5730\u7344', region: 'petra', cat: 'dungeon', lv: 90, weak: 'fire', bg: '', mobs: ['afk_ttmi_144', 'afk_ttmi_145', 'afk_ttmi_146', 'afk_ttmi_147', 'afk_ttmi_148', 'afk_ttmi_149', 'afk_ttmi_150', 'afk_ttmi_151'], drops: 'gem2', sandhell: true },
    
    { id: 'snow_sanctum', n: '\u53e4\u9f8d\u7684\u8056\u5730', region: 'oren', cat: 'wild', lv: 80, bg: '', mobs: ['afk_ttmi_189', 'afk_ttmi_190', 'afk_ttmi_30', 'wyvern'] },
    { id: 'snow_lava', n: '\u51dd\u56fa\u7684\u7194\u5ca9\u5730\u5e36', region: 'oren', cat: 'wild', lv: 78, bg: '', mobs: ['lava_golem', 'fire_beast', 'fire_egg', 'salamander', 'afk_ttmi_200', 'afk_ttmi_202'] },
    { id: 'snow_collapse', n: '\u5d29\u584c\u7684\u96ea\u58c1', region: 'oren', cat: 'wild', lv: 76, bg: '', mobs: ['afk_ttmi_199', 'afk_ttmi_59', 'afk_ttmi_60', 'afk_ttmi_61', 'nm_020', 'nm_022', 'nm_012'] },
    
    { id: 'cd_kent_1', n: '\u80af\u7279\u5730\u76e31\u6a13', region: 'kent', cat: 'dungeon', lv: 62, weak: 'fire', gate: { castle: 'kent' }, bg: '', mobs: ['zombie', 'skeleton', 'skel_archer', 'ghoul'], drops: 'red' },
    { id: 'cd_kent_2', n: '\u80af\u7279\u5730\u76e32\u6a13', region: 'kent', cat: 'dungeon', lv: 65, weak: 'fire', gate: { castle: 'kent' }, bg: '', mobs: ['skel_axe', 'skel_spear', 'sparto', 'ungoliant'], drops: 'red' },
    { id: 'cd_kent_3', n: '\u80af\u7279\u5730\u76e33\u6a13', region: 'kent', cat: 'dungeon', lv: 68, weak: 'fire', gate: { castle: 'kent' }, bg: '', mobs: ['ogre', 'cerberus', 'lycan', 'ogre_warrior'], drops: 'red' },
    { id: 'cd_kent_4', n: '\u80af\u7279\u5730\u76e34\u6a13', region: 'kent', cat: 'dungeon', lv: 72, weak: 'fire', gate: { castle: 'kent' }, bg: '', mobs: ['ogre_king', 'b_knight', 'cerberus', 'ogre_warrior'], drops: 'red' },
    { id: 'cd_orc', n: '\u5996\u9b54\u57ce\u5821\u5730\u76e3\uff08\u6c61\u6fc1\u4e4b\u5730\uff09', region: 'burningwillow', cat: 'dungeon', lv: 68, weak: 'wind', gate: { castle: 'orc_fortress' }, bg: '', mobs: ['nm_007', 'spider', 'afk_ttmi_23', 'bandit', 'dark_spirit_king', 'pride_fire_king', 'fighter', 'afk_ttmi_87'], drops: 'red' },
    { id: 'cd_windwood', n: '\u98a8\u6728\u57ce\u5821\u5730\u76e3', region: 'windwood', cat: 'dungeon', lv: 64, weak: 'fire', gate: { castle: 'windwood' }, bg: '', mobs: ['zombie', 'skeleton', 'skel_archer', 'skel_axe', 'skel_spear', 'sparto', 'ghoul', 'ungoliant', 'ogre', 'cerberus', 'ogre_king'], drops: 'red' }
  ];
  
  var DROPS = {
    gem: [['new_item_151', 0.3], ['new_item_160', 0.3], ['new_item_157', 0.3], ['new_item_154', 0.3]],          
    gem2: [['new_item_151', 0.6], ['new_item_160', 0.6], ['new_item_157', 0.6], ['new_item_154', 0.6]],
    red: [['new_item_188', 0.5]]                                   
  };
  var ZBY = {};
  ZONES.forEach(function (z) { ZBY[z.id] = z; if (!z.bg) z.bg = BG + z.n + '.jpg'; DB.maps[z.id] = pool(z.mobs, z.lv, z.weak); });

  
  var TOWNS = {
    town_petra: { n: '\u4f69\u7279\u62c9\u5f8c\u88d4\u6751', region: 'petra', bg: '\u4f69\u7279\u62c9\u5f8c\u88d4\u6751', npcs: [
      { id: 'npc_nz_petra_shop', n: '\u6c99\u6f20\u5546\u4eba \u54c8\u8fea', title: '\u96dc\u8ca8\u5546\u4eba', type: 'shop', d: '\u4f69\u7279\u62c9\u5f8c\u88d4\u6751\u7684\u5546\u4eba\uff0c\u8ce3\u7684\u662f\u65c5\u4eba\u5728\u6c99\u6f20\u88e1\u7528\u5f97\u5230\u7684\u6771\u897f\u3002' },
      { id: 'npc_nz_petra_wh', n: '\u5009\u5eab\u7ba1\u7406\u54e1 \u85a9\u4f0a\u5fb7', title: '\u5009\u5eab', type: 'warehouse', d: '\u5b58\u653e\u7269\u54c1\u8207\u91d1\u5e63\uff0c\u56db\u500b\u5b58\u6a94\u89d2\u8272\u5171\u7528\u3002' },
      { id: 'npc_nz_petra_ally', n: '\u50ad\u5175\u516c\u6703', title: '\u5354\u529b', type: 'ally', d: '\u50ad\u5175\u516c\u6703\u66ff\u4f60\u727d\u8d77\u547d\u904b\u7684\u7d72\u7dda\uff0c\u53ec\u559a\u5176\u4ed6\u5b58\u6a94\u4f4d\u7684\u89d2\u8272\u4e00\u8d77\u4f5c\u6230\u3002' }
    ] },
    town_snowwall: { n: '\u96ea\u58c1\u71df\u5730', region: 'oren', bg: '\u6b50\u745e\u96ea\u58c1', npcs: [
      { id: 'npc_nz_salin', n: '\u6c99\u6797', title: '\u96dc\u8ca8\u5546\u4eba', type: 'shop', d: '\u96ea\u58c1\u71df\u5730\u7684\u96dc\u8ca8\u5546\u4eba\u6c99\u6797\u3002' },
      { id: 'npc_nz_tyler', n: '\u6cf0\u52d2', title: '\u5377\u8ef8\u5546\u4eba', type: 'shop', d: '\u96ea\u58c1\u71df\u5730\u7684\u5377\u8ef8\u5546\u4eba\u6cf0\u52d2\u3002' },
      { id: 'npc_nz_dorin', n: '\u6735\u7433', title: '\u5009\u5eab', type: 'warehouse', d: '\u5009\u5eab\u7ba1\u7406\u54e1\u6735\u7433\uff0c\u5b58\u653e\u7269\u54c1\u8207\u91d1\u5e63\uff0c\u56db\u500b\u5b58\u6a94\u89d2\u8272\u5171\u7528\u3002' },
      { id: 'npc_nz_kesen', n: '\u51f1\u68ee', title: '\u6b66\u5668\u9632\u5177\u5546\u4eba', type: 'shop', d: '\u96ea\u58c1\u71df\u5730\u7684\u6b66\u5668\u9632\u5177\u5546\u4eba\u51f1\u68ee\u3002' },
      { id: 'npc_nz_snow_ally', n: '\u50ad\u5175\u516c\u6703', title: '\u5354\u529b', type: 'ally', d: '\u50ad\u5175\u516c\u6703\u66ff\u4f60\u727d\u8d77\u547d\u904b\u7684\u7d72\u7dda\uff0c\u53ec\u559a\u5176\u4ed6\u5b58\u6a94\u4f4d\u7684\u89d2\u8272\u4e00\u8d77\u4f5c\u6230\u3002' }
    ] }
  };
  Object.keys(TOWNS).forEach(function (t) { if (!DB.towns[t]) DB.towns[t] = { n: TOWNS[t].n, npcs: TOWNS[t].npcs.slice() }; });
  try { var A19 = GET('AREA_1920'); var TB = GET('TOWN_BG_1920'); Object.keys(TOWNS).forEach(function (t) { if (A19 && A19.add) A19.add(TOWNS[t].bg); if (TB) TB[t] = TOWNS[t].bg; }); } catch (e) {}
  try { var SPR = GET('NPC_SPR_FIXED'); if (SPR) { var cp = { npc_nz_petra_shop: 'npc_piwood', npc_nz_petra_wh: 'npc_wh_oren', npc_nz_petra_ally: 'npc_ally_oren', npc_nz_salin: 'npc_piwood', npc_nz_tyler: 'npc_lawen', npc_nz_dorin: 'npc_wh_oren', npc_nz_kesen: 'npc_piwood', npc_nz_snow_ally: 'npc_ally_oren' }; Object.keys(cp).forEach(function (k) { if (!SPR[k] && SPR[cp[k]]) SPR[k] = SPR[cp[k]]; }); } } catch (e) {}

  
  try {
    var MC = GET('MAP_CATEGORIES'), MR = GET('MAP_REGIONS'), SAB = GET('SPECIAL_AREA_BG');
    var addCat = function (cat, v, t, c) { if (MC && MC[cat] && !MC[cat].some(function (x) { return x.v === v; })) MC[cat].push(c ? { v: v, t: t, c: c } : { v: v, t: t }); };
    var region = function (key) { return MR && MR.filter(function (r) { return r.key === key; })[0]; };
    if (MR && !region('petra')) { var ai = MR.map(function (r) { return r.key; }).indexOf('aden'); MR.splice(ai >= 0 ? ai + 1 : MR.length, 0, { key: 'petra', label: '\u4f69\u7279\u62c9', maps: [] }); }
    var addReg = function (key, v, t) { var r = region(key); if (r && !r.maps.some(function (x) { return x.v === v; })) r.maps.push({ v: v, t: t }); };
    Object.keys(TOWNS).forEach(function (t) { addCat('village', t, TOWNS[t].n, '#fcd34d'); addReg(TOWNS[t].region, t, TOWNS[t].n); });
    ZONES.forEach(function (z) {
      addCat(z.cat, z.id, z.n, z.gate ? '#fca5a5' : (z.sandhell ? '#f59e0b' : '#fde68a'));
      addReg(z.region, z.id, z.n);
      if (SAB) SAB[z.id] = z.bg;
    });
  } catch (e) { console.warn('[AFK-newzones] \u9078\u55ae', e); }
  
  W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat(ZONES.filter(function (z) { return z.gate || z.sandhell; }).map(function (z) { return z.id; }));

  
  var hourKey = function () { return Math.floor((Date.now() + 8 * 3600000) / 3600000); };
  var sandOpen = function () {
    var hk = hourKey(), x = Math.sin(hk * 12.9898) * 43758.5453; x = x - Math.floor(x);
    var min = new Date(Date.now() + 8 * 3600000).getUTCMinutes();
    return x < 0.35 && min < 20;
  };

  
  
  
  var ICO = 'assets/icons/newzones/';
  var itemIcon = function (id) { var x = DB.items[id]; return x && x.img; };
  var NEWI = {
    
    afk_aw_myth_frag: { n: '\u89ba\u9192\u8077\u696d \u795e\u8a71\u6cd5\u8853\u66f8\u788e\u7247', type: 'etc', c: 'text-fuchsia-300', img: ICO + '\u89ba\u9192\u8077\u696d\u795e\u8a71\u6cd5\u8853\u66f8\u788e\u7247.webp', d: '\u55ae\u4eba\u526f\u672c\uff08\u5922\u57df\u93e1\u96e3\u5ea6\uff09\u7684\u982d\u76ee\u5076\u723e\u7559\u4e0b\u7684\u788e\u7247\u3002100 \u7247\u53ef\u5728\u89ba\u9192\u5c0e\u5e2b\u5408\u6210\u300c\u5931\u53bb\u5149\u8292\u7684\u89ba\u9192\u8077\u696d \u795e\u8a71\u6cd5\u8853\u66f8\u300d\u3002' },
    afk_aw_myth_lost: { n: '\u5931\u53bb\u5149\u8292\u7684\u89ba\u9192\u8077\u696d \u795e\u8a71\u6cd5\u8853\u66f8', type: 'etc', c: 'text-fuchsia-300', img: ICO + '\u5931\u53bb\u5149\u8292\u7684\u89ba\u9192\u8077\u696d\u795e\u8a71\u6cd5\u8853\u66f8.webp', d: '\u5931\u53bb\u5149\u8292\u7684\u6cd5\u8853\u66f8\u300210 \u672c\u52a0\u4e0a\u795e\u8a71\u6280\u80fd\u79d8\u7b08\uff08\u6216\u50b3\u8aaa\u6280\u80fd\u79d8\u7b08\uff09\uff0c\u53ef\u5728\u89ba\u9192\u5c0e\u5e2b\u63db\u4e00\u672c\u89ba\u9192\u8077\u696d\u7684\u795e\u8a71\uff08\u6216\u50b3\u8aaa\uff09\u6cd5\u8853\u66f8\u3002' },
    afk_myth_codex: { n: '\u795e\u8a71\u6280\u80fd\u79d8\u7b08', type: 'etc', c: 'text-fuchsia-300', img: ICO + '\u795e\u8a71\u6280\u80fd\u79d8\u7b08.webp', d: '\u6b21\u5143\u88c2\u7e2b\u96e3\u5ea6\u7684\u526f\u672c\u982d\u76ee\u5076\u723e\u7559\u4e0b\u7684\u79d8\u7b08\u3002\u89ba\u9192\u5c0e\u5e2b\u514c\u63db\u795e\u8a71\u6cd5\u8853\u66f8\u6642\u9700\u8981\u3002' },
    afk_legend_codex: { n: '\u50b3\u8aaa\u6280\u80fd\u79d8\u7b08', type: 'etc', c: 'text-amber-300', img: ICO + '\u50b3\u8aaa\u6280\u80fd\u79d8\u7b08.webp', d: '\u55ae\u4eba\u526f\u672c\uff08\u5922\u57df\u93e1\u96e3\u5ea6\uff09\u7684\u982d\u76ee\u5076\u723e\u7559\u4e0b\u7684\u79d8\u7b08\u3002\u89ba\u9192\u5c0e\u5e2b\u514c\u63db\u50b3\u8aaa\u6cd5\u8853\u66f8\u6642\u9700\u8981\u3002' },
    
    bk_dark_shadowstun: { n: '\u9ed1\u6697\u7cbe\u9748\u6c34\u6676(\u6697\u5f71\u885d\u64ca)', type: 'skillbk', sk: 'sk_dark_shadowstun', p: 30000, img: ICO + '\u6697\u5f71\u885d\u64ca.webp' },
    bk_elf_spiritstun: { n: '\u7cbe\u9748\u6c34\u6676(\u7cbe\u9748\u4e4b\u6688)', type: 'skillbk', sk: 'sk_elf_spiritstun', p: 30000, img: ICO + '\u7cbe\u9748\u4e4b\u6688.webp' },
    
    relic_worldtree_ring: { noRiftRelic: true, n: '\u4e16\u754c\u6a39\u6212\u6307', type: 'acc', slot: 'ring', relic: true, noEnhance: true, ac: 1, mhp: 60, mmp: 30, hpR: 4, mpR: 2, mr: 5, req: 'all', p: 10000, img: ICO + '\u4e16\u754c\u6a39\u6212\u6307.webp', d: '\u3010\u907a\u7269\u3011\u4f69\u7279\u62c9\u4e16\u754c\u6a39\u7684\u679d\u689d\u7e8f\u6210\u7684\u6212\u6307\uff0c\u6234\u8457\u80fd\u611f\u89ba\u5230\u751f\u547d\u5728\u6307\u9593\u6d41\u52d5\u3002' },
    relic_true_dk_flameblade: { noRiftRelic: true, n: '\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb\u70c8\u708e\u4e4b\u528d', type: 'wpn', relic: true, noEnhance: true, dmgS: 18, dmgL: 12, hit: 7, dmgBonus: 5, spd: 0.8, req: 'knight', p: 10000, img: ICO + '\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb\u70c8\u708e\u4e4b\u528d.webp', spellProc: { skn: '\u5730\u7344\u706b', dice: [16, 5], flat: 60, ele: 'fire', aoe: true }, procRateBase: 6, procRatePerEn: 0, d: '\u3010\u907a\u7269\u3011\u706b\u9f8d\u5de2\u7a74\u6df1\u8655\u627e\u5230\u7684\u70c8\u708e\u4e4b\u528d\uff0c\u528d\u5203\u4e0a\u7684\u696d\u706b\u6bd4\u6b7b\u4ea1\u9a0e\u58eb\u624b\u4e2d\u7684\u9084\u8981\u65fa\u76db\u3002' },
    relic_soul_helm: { noRiftRelic: true, n: '\u5c4d\u9b42\u4e4b\u982d\u76d4', type: 'arm', slot: 'helm', relic: true, noEnhance: true, ac: 5, mr: 5, req: 'all', p: 10000, img: ICO + '\u5c4d\u9b42\u4e4b\u982d\u76d4.webp', d: '\u3010\u907a\u7269\u3011\u60e1\u9748\u5b88\u9580\u4eba\u907a\u4e0b\u7684\u982d\u76d4\uff0c\u51b0\u51b7\u7684\u6028\u6c23\u9084\u7e5e\u5728\u4e0a\u982d\u3002' },
    relic_soul_gloves: { noRiftRelic: true, n: '\u5c4d\u9b42\u4e4b\u624b\u5957', type: 'arm', slot: 'gloves', relic: true, noEnhance: true, ac: 3, meleeHit: 2, rangedHit: 2, req: 'all', p: 10000, img: ICO + '\u5c4d\u9b42\u4e4b\u624b\u5957.webp', d: '\u3010\u907a\u7269\u3011\u57f7\u884c\u8005\u5df4\u7f85\u5361\u52d2\u884c\u5211\u6642\u6234\u7684\u624b\u5957\u3002' },
    relic_soul_boots: { noRiftRelic: true, n: '\u5c4d\u9b42\u4e4b\u9774', type: 'arm', slot: 'boots', relic: true, noEnhance: true, ac: 3, hpR: 3, req: 'all', p: 10000, img: ICO + '\u5c4d\u9b42\u4e4b\u9774.webp', d: '\u3010\u907a\u7269\u3011\u6df7\u4e82\u7684\u5a01\u91cc\u8afe\u8e0f\u904e\u5c4d\u9b42\u5854\u7684\u9774\u5b50\u3002' },
    relic_soul_armor: { noRiftRelic: true, n: '\u5c4d\u9b42\u4e4b\u76d4\u7532', type: 'arm', slot: 'armor', relic: true, noEnhance: true, ac: 8, mhp: 50, req: 'all', p: 10000, img: ICO + '\u5c4d\u9b42\u4e4b\u76d4\u7532.webp', d: '\u3010\u907a\u7269\u3011\u767e\u7378\u738b\u5361\u8afe\u5716\u8eab\u4e0a\u525d\u4e0b\u7684\u76d4\u7532\u3002' },
    relic_soul_cloak: { noRiftRelic: true, n: '\u5c4d\u9b42\u4e4b\u62ab\u98a8', type: 'arm', slot: 'cloak', relic: true, noEnhance: true, ac: 3, mr: 5, req: 'all', p: 10000, img: ICO + '\u5c4d\u9b42\u4e4b\u62ab\u98a8.webp', d: '\u3010\u907a\u7269\u3011\u9b54\u738b\u5b89\u5fb7\u96f7\u4e9e\u7684\u62ab\u98a8\uff0c\u908a\u7de3\u71c3\u8457\u7d2b\u9ed1\u8272\u7684\u9748\u9b42\u706b\u3002' },
    
    afk_nz_guard_helm: { n: '\u5b88\u8b77\u8005\u9762\u7532', legend: true, type: 'arm', slot: 'helm', ac: 4, str: 2, dr: 1, req: 'all', safe: 4, maxEn: 14, p: 150000, img: ICO + '\u5b88\u8b77\u8005\u9762\u7532.webp', d: '\u53e4\u9f8d\u8056\u5730\u7684\u5b88\u8b77\u8005\u6234\u904e\u7684\u9762\u7532\u3002' },
    afk_nz_dragon_boots: { n: '\u53e4\u9f8d\u76ae\u9577\u9774', type: 'arm', slot: 'boots', ac: 4, dex: 1, rangedHit: 1, req: 'elf', safe: 4, maxEn: 14, p: 80000, c: 'text-purple-300', img: ICO + '\u53e4\u9f8d\u76ae\u9577\u9774.webp', d: '\u3010\u82f1\u96c4\u3011\u7528\u53e4\u9f8d\u7684\u76ae\u7e2b\u6210\u7684\u9577\u9774\uff0c\u8010\u5f97\u4f4f\u7194\u5ca9\u5730\u5e36\u7684\u9ad8\u6eab\u3002' },
    afk_nz_wyvern_gloves: { n: '\u98db\u9f8d\u76ae\u624b\u5957', type: 'arm', slot: 'gloves', ac: 2, int: 1, mdmg: 1, magicHit: 1, req: 'mage,knight', nzReq: ['mage', 'paladin'], safe: 4, maxEn: 14, p: 80000, c: 'text-purple-300', img: ICO + '\u98db\u9f8d\u76ae\u624b\u5957.webp', d: '\u3010\u82f1\u96c4\u3011\u98db\u9f8d\u76ae\u505a\u7684\u624b\u5957\uff0c\u53c8\u8f15\u53c8\u97cc\u3002' },
    relic_nz_sanct_ring: { noRiftRelic: true, n: '\u8056\u5730\u6212\u6307', type: 'acc', slot: 'ring', relic: true, noEnhance: true, ac: 1, str: 1, int: 1, mpR: 1, req: 'all', p: 10000, img: ICO + '\u8056\u5730\u6212\u6307.webp', d: '\u3010\u907a\u7269\u3011\u53e4\u9f8d\u8056\u5730\u7684\u796d\u53f8\u7559\u4e0b\u7684\u6212\u6307\uff0c\u5e36\u8457\u8056\u5730\u7684\u5b88\u8b77\u3002' },
    
    afk_nz_deos_pants: { n: '\u6234\u6b50\u65af\u7684\u8932\u5b50', legend: true, type: 'arm', slot: 'shin', ac: 8, mhp: 200, nzIgn: 2, req: 'all', nzReq: ['royal', 'dark', 'dragon', 'darkknight', 'paladin'], safe: 4, maxEn: 14, weight: 100, p: 300000, img: ICO + '\u6234\u6b50\u65af\u7684\u8932\u5b50.webp', d: '\u9ed1\u6697\u738b\u5b50\u6234\u6b50\u65af\u7684\u8932\u5b50\u3002\u9020\u6210\u7684\u50b7\u5bb3 +2%\uff08\u7121\u8996\u50b7\u5bb3\u6e1b\u5c11\uff09\u3002\u5f37\u5316 +5 \u8d77\u6bcf +1 \u529b\u91cf +1\uff0c+14 \u6642\u529b\u91cf +10\u3002' },
    afk_nz_deos_boots: { n: '\u6234\u6b50\u65af\u7684\u9577\u9774', legend: true, type: 'arm', slot: 'boots', ac: 8, mhp: 100, nzIgn: 2, req: 'elf', nzReq: ['elf'], safe: 4, maxEn: 14, p: 300000, img: ICO + '\u6234\u6b50\u65af\u7684\u9577\u9774.webp', d: '\u9ed1\u6697\u738b\u5b50\u6234\u6b50\u65af\u7684\u9577\u9774\u3002\u9020\u6210\u7684\u50b7\u5bb3 +2%\uff08\u7121\u8996\u50b7\u5bb3\u6e1b\u5c11\uff09\u3002\u5f37\u5316 +5 \u8d77\u6bcf +1 \u654f\u6377 +1\uff0c+14 \u6642\u654f\u6377 +10\u3002' },
    afk_nz_belial_black: { n: '\u8c9d\u5229\u4e9e\u723e\u7684\u9ed1\u8272\u7fc5\u8180', legend: true, type: 'arm', slot: 'cloak', ac: 7, mhp: 150, meleeDmg: 5, meleeHit: 3, nzStunHit: 2, req: 'all', nzReq: ['royal', 'knight', 'dark', 'dragon', 'warrior', 'berserker', 'thunder', 'paladin', 'darkknight', 'runeblade'], safe: 4, maxEn: 14, p: 300000, img: ICO + '\u8c9d\u5229\u4e9e\u723e\u7684\u9ed1\u8272\u7fc5\u8180.webp', d: '\u8caa\u5a6a\u7684\u8c9d\u5229\u4e9e\u723e\u7684\u9ed1\u8272\u7fc5\u8180\uff0c\u8fd1\u6230\u8077\u696d\u7528\u3002\u5f37\u5316 +5 \u8d77\u6bcf +1 \u529b\u91cf +1\uff0c+14 \u6642\u529b\u91cf +10\u3002\u660f\u8ff7\u547d\u4e2d +2\uff08\u885d\u64ca\u4e4b\u6688\u9019\u985e\u660f\u8ff7\u6280\u80fd\u6bd4\u8f03\u5bb9\u6613\u6210\u529f\uff09\u3002' },
    afk_nz_belial_purple: { n: '\u8c9d\u5229\u4e9e\u723e\u7684\u7d2b\u8272\u7fc5\u8180', legend: true, type: 'arm', slot: 'cloak', ac: 5, mhp: 100, mdmg: 5, magicHit: 3, nzCastSpd: 3, req: 'mage,knight', nzReq: ['mage', 'paladin'], safe: 4, maxEn: 14, p: 300000, img: ICO + '\u8c9d\u5229\u4e9e\u723e\u7684\u7d2b\u8272\u7fc5\u8180.webp', d: '\u8caa\u5a6a\u7684\u8c9d\u5229\u4e9e\u723e\u7684\u7d2b\u8272\u7fc5\u8180\uff0c\u6cd5\u5e2b\u3001\u795e\u8056\u528d\u58eb\u7528\u3002\u5f37\u5316 +5 \u8d77\u6bcf +1 \u667a\u529b +1\uff0c+14 \u6642\u667a\u529b +10\u3002\u65bd\u6cd5\u901f\u5ea6 +3%\u3002' },
    afk_nz_belial_ring: { n: '\u8c9d\u5229\u4e9e\u723e\u7684\u6212\u6307', legend: true, type: 'acc', slot: 'ring', ac: 3, stunResist: 5, req: 'all', safe: 0, maxEn: 8, p: 300000, img: ICO + '\u8c9d\u5229\u4e9e\u723e\u7684\u6212\u6307.webp', d: '\u8caa\u5a6a\u7684\u8c9d\u5229\u4e9e\u723e\u7684\u6212\u6307\u3002\u660f\u8ff7\u6297\u6027 +5%\u3002\u5f37\u5316 +1\uff5e+4 \u6bcf\u968e HP +20\uff1b+5\uff5e+8 \u6bcf\u968e\u8fd1\u8ddd\u96e2\uff0f\u9060\u8ddd\u96e2\u547d\u4e2d\u3001\u8fd1\u8ddd\u96e2\uff0f\u9060\u8ddd\u96e2\u50b7\u5bb3\u3001\u9b54\u653b\u5404 +1\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +1%\u3002' },
    afk_nz_isabe_ear: { n: '\u4f0a\u838e\u8c9d\u7684\u8033\u74b0', legend: true, type: 'acc', slot: 'ear', ac: 5, nzIgn: 3, nzEnvy: 3, req: 'all', safe: 0, maxEn: 8, p: 300000, img: ICO + '\u4f0a\u838e\u8c9d\u7684\u8033\u74b0.webp', d: '\u5ac9\u5992\u7684\u516c\u4e3b\u4f0a\u838e\u8c9d\u7684\u8033\u74b0\u3002\u9020\u6210\u7684\u50b7\u5bb3 +3%\uff08\u7121\u8996\u50b7\u5bb3\u6e1b\u514d\uff09\u3002\u5f37\u5316 +1\uff5e+4 \u6bcf\u968e HP +20\uff1b+5\uff5e+8 \u6bcf\u968e\u9020\u6210\u7684\u50b7\u5bb3 +1%\u3001\u85e5\u6c34\u6062\u5fa9\u91cf +2%\u3002\u300c\u5ac9\u5992\u300d\uff1a\u653b\u64ca\u547d\u4e2d\u6642 3% \u6a5f\u7387\u8b93\u76ee\u6a19 5 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +10%\u3002' },
    afk_nz_isabe_brace: { n: '\u4f0a\u838e\u8c9d\u7684\u624b\u74b0', legend: true, type: 'acc', slot: 'bracelet', ac: 4, str: 2, meleeHit: 4, moveSpeedPct: 7, nzDoubt: 3, req: 'all', safe: 0, maxEn: 8, p: 300000, img: ICO + '\u4f0a\u838e\u8c9d\u7684\u624b\u74b0.webp', d: '\u5ac9\u5992\u7684\u516c\u4e3b\u4f0a\u838e\u8c9d\u7684\u624b\u74b0\uff08\u8f49\u751f\u5f8c\u7684\u624b\u74b0\u6b04\u4f4d\uff09\u3002\u8fd1\u8ddd\u96e2\u547d\u4e2d +4\uff08\u7121\u8996\u8fd1\u8ddd\u96e2\u8ff4\u907f\uff09\u3001\u79fb\u52d5\u901f\u5ea6 +7%\u3002\u5f37\u5316 +5\uff5e+8 \u6bcf\u968e\u8fd1\u8ddd\u96e2\u7206\u64ca +1\u3001\u653b\u64ca\u901f\u5ea6 +1%\u3002\u300c\u731c\u5fcc\u300d\uff1a\u53d7\u5230\u653b\u64ca\u6642 3% \u6a5f\u7387\u8b93\u653b\u64ca\u8005 2 \u79d2\u5167\u7121\u6cd5\u653b\u64ca\u3002' },
    afk_nz_lazel_str: { n: '\u62c9\u6fa4\u723e\u7684\u529b\u91cf\u9805\u934a', legend: true, type: 'acc', slot: 'amulet', ac: 4, str: 3, meleeHit: 3, stunResist: 7, paralyzeResist: 5, sleepResist: 5, req: 'all', safe: 0, maxEn: 8, p: 300000, img: ICO + '\u62c9\u6fa4\u723e\u7684\u529b\u91cf\u9805\u934a.webp', d: '\u76e3\u8996\u8005\u62c9\u6fa4\u723e\u7684\u9805\u934a\u3002\u529b\u91cf +3\u3001\u8fd1\u8ddd\u96e2\u547d\u4e2d +3\uff08\u7121\u8996\u8fd1\u8ddd\u96e2\u8ff4\u907f\uff09\u3001\u660f\u8ff7\u6297\u6027 +7%\u3002\u6050\u6016\u6297\u6027 +5%\uff08\u904a\u6232\u6c92\u6709\u6050\u6016\uff0c\u7b97\u6210\u9ebb\u75fa\u3001\u7761\u7720\u62b5\u6297 +5%\uff09\u3002' },
    afk_nz_lazel_dex: { n: '\u62c9\u6fa4\u723e\u7684\u654f\u6377\u9805\u934a', legend: true, type: 'acc', slot: 'amulet', ac: 4, dex: 3, rangedHit: 3, stunResist: 7, paralyzeResist: 5, sleepResist: 5, req: 'all', safe: 0, maxEn: 8, p: 300000, img: ICO + '\u62c9\u6fa4\u723e\u7684\u654f\u6377\u9805\u934a.webp', d: '\u76e3\u8996\u8005\u62c9\u6fa4\u723e\u7684\u9805\u934a\u3002\u654f\u6377 +3\u3001\u9060\u8ddd\u96e2\u547d\u4e2d +3\u3001\u660f\u8ff7\u6297\u6027 +7%\uff08\u654f\u6377\u7248\u7684\u6578\u503c\u5b98\u65b9\u8cc7\u6599\u4e0d\u5b8c\u6574\uff0c\u7167\u529b\u91cf\u7248\u5c0d\u7a31\uff09\u3002\u6050\u6016\u6297\u6027 +5%\uff08\u904a\u6232\u6c92\u6709\u6050\u6016\uff0c\u7b97\u6210\u9ebb\u75fa\u3001\u7761\u7720\u62b5\u6297 +5%\uff09\u3002' },
    afk_nz_belief_guard: { n: '\u4fe1\u5ff5\u7684\u81c2\u7532', legend: true, type: 'arm', slot: 'shield', ac: 5, meleeDmg: 3, armguard: { stat: 'none', base: 0, th: [0, 0, 0] }, nzRangedDR: 5, nzFaith: 2, req: 'all', safe: 4, maxEn: 14, p: 300000, img: ICO + '\u4fe1\u5ff5\u7684\u81c2\u7532.webp', d: '\u4fe1\u5ff5\u4e4b\u5854\u7684\u738b\u6389\u843d\u7684\u81c2\u7532\uff08\u88dd\u5728\u526f\u624b\uff0c\u53ef\u4ee5\u8ddf\u96d9\u624b\u6b66\u5668\u4e00\u8d77\u7528\uff09\u3002\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +3\u3002\u5f37\u5316\u5230 +14\uff0c\u6bcf +1 AC \u22121\u3002\u53d7\u5230\u7684\u9060\u8ddd\u96e2\u50b7\u5bb3 \u22125%\uff08\u5f37\u5316 +10 \u8d77\u6bcf +1 \u518d \u22121%\uff0c+14 \u6642 \u221210%\uff09\u3002\u300c\u4fe1\u5ff5\u300d\uff1a\u53d7\u5230\u653b\u64ca\u6642 2% \u6a5f\u7387\uff0c3 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221230%\u3002' },
    
    relic_icequeen_ear: { noRiftRelic: true, n: '\u51b0\u4e4b\u5973\u738b\u7684\u8033\u74b0', type: 'acc', slot: 'ear', relic: true, noEnhance: true, ac: 1, mhp: 20, mmp: 10, hpR: 4, mpR: 2, str: 1, dex: 1, int: 1, req: 'all', p: 10000, img: ICO + '\u51b0\u4e4b\u5973\u738b\u7684\u8033\u74b0.webp', d: '\u3010\u907a\u7269\u3011\u51b0\u4e4b\u5973\u738b\u4e00\u76f4\u6234\u8457\u7684\u8033\u74b0\uff0c\u51b0\u6676\u88e1\u5c01\u8457\u5979\u7684\u5bd2\u6c23\u3002\u53ea\u6709\u5728\u51b0\u4e4b\u5973\u738b\u7684\u5bae\u6bbf\u6253\u5012\u51b0\u9b54\u624d\u62ff\u5f97\u5230\u3002' },
  };
  Object.keys(NEWI).forEach(function (id) {
    if (DB.items[id]) return; var x = Object.assign({ gachaWeight: 0 }, NEWI[id]);
    if (x.type === 'etc') { x.p = x.p || 0; x.noUse = true; x.noSell = true; x.weight = 0; }
    if (!x.img) delete x.img;
    DB.items[id] = x;
  });
  
  
  if (typeof W.checkCanEquip === 'function') {
    var oCanNz = W.checkCanEquip;
    W.checkCanEquip = function (item) {
      var p = player, d = item && DB.items[item.id];
      if (d && d.nzReq) return !!(p && d.nzReq.indexOf(p.cls) >= 0);
      return oCanNz.apply(this, arguments);
    };
  }
  var clampN = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
  
  var NZ_EN = {
    afk_nz_deos_pants: function (en) { return { str: clampN(en - 4, 0, 10) }; },
    afk_nz_deos_boots: function (en) { return { dex: clampN(en - 4, 0, 10) }; },
    afk_nz_belial_black: function (en) { return { str: clampN(en - 4, 0, 10) }; },
    afk_nz_belial_purple: function (en) { return { int: clampN(en - 4, 0, 10) }; },
    afk_nz_belial_ring: function (en) { var a = clampN(en, 0, 4), b = clampN(en - 4, 0, 4); return { mhp: a * 20, meleeHit: b, rangedHit: b, meleeDmg: b, rangedDmg: b, mdmg: b, nzIgn: b }; },
    afk_nz_isabe_ear: function (en) { var a = clampN(en, 0, 4), b = clampN(en - 4, 0, 4); return { mhp: a * 20, nzIgn: b, potionBonus: b * 2 }; },
    afk_nz_isabe_brace: function (en) { var b = clampN(en - 4, 0, 4); return { meleeCrit: b, atkSpdPct: b }; },
    afk_nz_belief_guard: function (en) { var e = clampN(en, 0, 14); return { ac: e, mhp: -e * 10, nzRangedDR: clampN(en - 9, 0, 5) }; }   
  };
  var enBonus = function (it) { var f = it && NZ_EN[it.id]; return f ? f(Math.max(0, Number(it.en) || 0)) : null; };
  var vdef = {};
  var withEnDefs = function (p, fn) {
    var swaps = [];
    try {
      Object.keys((p && p.eq) || {}).forEach(function (k) {
        var it = p.eq[k], b = enBonus(it); if (!b) return;
        var vid = it.id + '~nzen' + (Number(it.en) || 0);
        if (!vdef[vid]) { var d = JSON.parse(JSON.stringify(DB.items[it.id])); Object.keys(b).forEach(function (f) { if (f !== 'nzIgn' && f !== 'potionBonus' && !/^nz/.test(f)) d[f] = (Number(d[f]) || 0) + b[f]; }); vdef[vid] = d; }
        Object.defineProperty(DB.items, vid, { value: vdef[vid], writable: true, configurable: true, enumerable: false });
        swaps.push([it, it.id]); it.id = vid;
      });
      return fn();
    } finally { swaps.forEach(function (s) { s[0].id = s[1]; }); }
  };
  if (typeof W.recomputeStats === 'function') {
    var oRecNz = W.recomputeStats;
    W.recomputeStats = function () { var p = player, self = this, a = arguments; return withEnDefs(p, function () { return oRecNz.apply(self, a); }); };
  }
  var sumNz = function (p, f) { var v = 0; Object.keys((p && p.eq) || {}).forEach(function (k) { var it = p.eq[k], d = it && DB.items[it.id]; if (!d) return; v += Number(d[f]) || 0; var b = enBonus(it); if (b && b[f]) v += b[f]; }); return v; };
  if (typeof W.playerEquipPotionBonusPct === 'function') {
    var oPotNz = W.playerEquipPotionBonusPct;
    W.playerEquipPotionBonusPct = function () { var v = oPotNz.apply(this, arguments); try { var p = player; Object.keys(p.eq || {}).forEach(function (k) { var b = enBonus(p.eq[k]); if (b && b.potionBonus) v += b.potionBonus; }); } catch (e) {} return v; };
  }
  var hookNzDmg = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.__afkNzIgn) return;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var r = o.apply(this, arguments);
      try { if (r > 0 && actor === player) { var v = sumNz(player, 'nzIgn'); if (v > 0) r = Math.max(1, Math.floor(r * (1 + v / 100))); } } catch (e) {}
      return r;
    };
    C.__afkNzIgn = true;
  };
  hookNzDmg(); W.addEventListener('load', hookNzDmg);
  
  var nzNow = function () { return Date.now(); };
  var nzMobOk = function (m) { return !!(m && !m._dead && m.curHp > 0); };
  var nzRanged = function (m) { return !!(m && /\u5f13|\u5c04\u624b|\u5f29|\u6295\u64f2|\u72d9\u64ca|\u69cd\u624b/.test(m.n || '')); };
  var nzLog = function (h) { try { if (typeof logCombat === 'function' && !(typeof state !== 'undefined' && state.ff)) logCombat(h, 'player-special'); } catch (e) {} };
  var hookNzEv = function () {
    var g = W.LineageGrowth; if (!g || typeof g.event !== 'function' || g.__afkNzEv) return; var o = g.event;
    g.event = function (name, c) {
      try { if (name === 'beforeHit' && c && c.target && (c.target._nzEnvy || 0) > nzNow()) c.damage = Number(c.damage) * 1.1; } catch (e) {}
      var r = o.apply(this, arguments);
      try {
        if (name === 'afterHit' && c && c.actor && nzMobOk(c.target) && c.actor.eq) {
          var v = sumNz(c.actor, 'nzEnvy'); if (v > 0 && Math.random() * 100 < v) { if (!((c.target._nzEnvy || 0) > nzNow())) nzLog('<span class="font-bold" style="color:#4ade80">\u3010\u5ac9\u5992\u3011</span>' + (c.target.n || '') + '\u53d7\u5230\u7684\u50b7\u5bb3 +10%\uff085 \u79d2\uff09\u3002'); c.target._nzEnvy = nzNow() + 5000; }
        }
      } catch (e) {}
      return r;
    };
    g.__afkNzEv = true;
  };
  hookNzEv(); W.addEventListener('load', hookNzEv);
  var hookNzTaken = function () {
    var o = W.__afkTaken; if (typeof o !== 'function' || W.__afkNzTaken) return; W.__afkNzTaken = true;
    W.__afkTaken = function (ent, dmg, mob, kind) {
      var v = o.apply(this, arguments);
      try {
        if (!(v > 0) || !ent || !ent.eq) return v;
        if ((ent._nzFaith || 0) > nzNow()) v = Math.floor(v * 0.7);
        if (nzRanged(mob)) { var dr = sumNz(ent, 'nzRangedDR'); if (dr > 0) v = Math.floor(v * (1 - dr / 100)); }
        var fa = sumNz(ent, 'nzFaith'); if (fa > 0 && Math.random() * 100 < fa && !((ent._nzFaith || 0) > nzNow())) { ent._nzFaith = nzNow() + 3000; nzLog('<span class="font-bold" style="color:#fde68a">\u3010\u4fe1\u5ff5\u3011</span>3 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221230%\u3002'); }
        var dt = sumNz(ent, 'nzDoubt'); if (dt > 0 && nzMobOk(mob) && Math.random() * 100 < dt) { mob._atkCd = Math.max(Number(mob._atkCd) || 0, 20); try { var api = W.AFK_RELIC_RUNTIME && W.AFK_RELIC_RUNTIME.api; if (api && api.status) api.status(mob, 'attackDelay', 2, 1); } catch (e2) {} nzLog('<span class="font-bold" style="color:#86efac">\u3010\u731c\u5fcc\u3011</span>' + (mob.n || '') + ' 2 \u79d2\u5167\u7121\u6cd5\u653b\u64ca\u3002'); }
      } catch (e) {}
      return v;
    };
  };
  hookNzTaken(); W.addEventListener('load', hookNzTaken);
  if (typeof W.applyMobStatus === 'function') {   
    var oAms = W.applyMobStatus;
    W.applyMobStatus = function (m, st) {
      try { if (st && st.kind === 'stun' && !st.force) { var h = sumNz(player, 'nzStunHit'); if (h > 0) arguments[1] = Object.assign({}, st, { hitOff: (Number(st.hitOff) || 0) + h }); } } catch (e) {}
      return oAms.apply(this, arguments);
    };
  }
  if (typeof W.getAutoCastInterval === 'function') {   
    var oAci = W.getAutoCastInterval;
    W.getAutoCastInterval = function (actor) { var v = oAci.apply(this, arguments); try { var c = sumNz(actor || player, 'nzCastSpd'); if (c > 0 && v > 0) v = v * (1 - c / 100); } catch (e) {} return v; };
  }
  
  try {
    var ECI = GET('EQUIP_CAT_ITEMS'), EIC = GET('EQUIP_ITEM_CAT'), RCI = GET('RELIC_CAT_ITEMS'), RIC = GET('RELIC_ITEM_CAT');
    Object.keys(NEWI).forEach(function (id) {
      var d = DB.items[id]; if (!d || !/^(wpn|arm|acc)$/.test(d.type) || typeof equipCatKey !== 'function') return;
      var ck = equipCatKey(id, d), rel = !!d.relic, C = rel ? RCI : ECI, I = rel ? RIC : EIC;
      if (!ck || !C || !C[ck] || C[ck].indexOf(id) >= 0) return;
      C[ck].push(id); if (I) I[id] = ck;
    });
  } catch (e) {}
  try { if (typeof WEAPON_TAGS !== 'undefined' && !WEAPON_TAGS.relic_true_dk_flameblade) WEAPON_TAGS.relic_true_dk_flameblade = ['\u55ae\u624b\u528d']; } catch (e) {}   
  
  if (DB.skills) {
    if (!DB.skills.sk_dark_shadowstun) DB.skills.sk_dark_shadowstun = { n: '\u6697\u5f71\u885d\u64ca', type: 'atk', tier: 1, reqD: 60, mp: 12, dmgType: 'physical', skillAddDmg: 10, stunChance: 0.1, stun: 150, img: ICO + '\u6697\u5f71\u885d\u64ca.webp', d: '\u9ed1\u6697\u5996\u7cbe\u7248\u7684\u885d\u64ca\u4e4b\u6688\uff1a\u4e00\u64ca\u4e4b\u5f8c\u6709\u6a5f\u6703\u8b93\u76ee\u6a19\u660f\u8ff7\u3002' };
    if (!DB.skills.sk_elf_spiritstun) DB.skills.sk_elf_spiritstun = { n: '\u7cbe\u9748\u4e4b\u6688', type: 'atk', tier: 1, reqE: 60, mp: 12, dmgType: 'physical', ranged: true, reqWpn: 'bow', skillAddDmg: 10, stunChance: 0.1, stun: 150, img: ICO + '\u7cbe\u9748\u4e4b\u6688.webp', d: '\u5996\u7cbe\u7248\u7684\u885d\u64ca\u4e4b\u6688\uff08\u8981\u62ff\u5f13\uff09\uff1a\u4e00\u7bad\u4e4b\u5f8c\u6709\u6a5f\u6703\u8b93\u76ee\u6a19\u660f\u8ff7\u3002' };
  }
  
  DROPS.snow1 = [['afk_nz_guard_helm', 0.02], ['relic_nz_sanct_ring', 0.01]];
  DROPS.snow2 = [['afk_nz_dragon_boots', 0.02], ['relic_nz_sanct_ring', 0.01]];
  DROPS.snow3 = [['afk_nz_wyvern_gloves', 0.02], ['relic_nz_sanct_ring', 0.01]];
  [['snow_sanctum', 'snow1'], ['snow_lava', 'snow2'], ['snow_collapse', 'snow3']].forEach(function (x) { if (ZBY[x[0]]) ZBY[x[0]].drops = x[1]; });
  
  var BOSS = {
    deos: ['\u9ed1\u6697\u738b\u5b50\u6234\u6b50\u65af', 'pride_vander_boss', '\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7', 86], belial: ['\u8caa\u5a6a\u7684\u8c9d\u5229\u4e9e\u723e', 'nm_034', '\u60e1\u9b54', 88], isabe: ['\u5ac9\u5992\u7684\u516c\u4e3b\u4f0a\u838e\u8c9d', 'afk_ttmi_207', '\u601d\u514b\u5df4\u5973\u7687', 90], lazel: ['\u76e3\u8996\u8005\u62c9\u6fa4\u723e', 'pride_reaper_boss', '\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e', 92],
    klein: ['\u7206\u8d70\u7684\u514b\u840a\u6069', 'afk_ttmi_100', '\u6f06\u9ed1\u7684\u98df\u4eba\u5996\u7cbe\u738b', 86], talos: ['\u6697\u9ed1\u9818\u4e3b\u5854\u6d1b\u65af', 'dark_spirit_king', '\u95c7\u7cbe\u9748\u738b', 88], gorogus: ['\u5b88\u9580\u5c07\u54e5\u6d1b\u53e4\u65af', 'pride_irongolem', '\u6050\u6016\u7684\u92fc\u9435\u9ad8\u5d19', 90], dektos: ['\u6559\u7236\u6234\u514b\u6258\u65af', 'afk_traitor_dantes', '\u51a5\u7687\u4e39\u7279\u65af', 92],
    leo1: ['\u706b\u9f8d\u7684\u96f7\u6b50', 'afk_ttmi_30', '\u6df1\u7d05\u98db\u9f8d', 68], leo2: ['\u706b\u9f8d\u7684\u706b\u71d2\u96f7\u6b50', 'cr_lindvior_m2', '\u707d\u5384\u7684\u98db\u9f8d', 70], leo3: ['\u706b\u9f8d\u7684\u7d05\u96f7\u6b50', 'sanct_wyvern', '\u7ffc\u9f8d', 72],
    dreamlord: ['\u5922\u5e7b\u7684\u652f\u914d\u8005', 'de_king_heruby', '\u51a5\u6cd5\u8ecd\u738b\u6d77\u9732\u62dc', 68],
    s_gate: ['\u60e1\u9748\u5b88\u9580\u4eba', 'iv_spirit', '\u8c61\u7259\u5854\u60e1\u9748', 72], s_exec: ['\u57f7\u884c\u8005\u5df4\u7f85\u5361\u52d2', 'de_train_soulknight', '\u9b42\u9a0e\u58eb', 75], s_chaos: ['\u6df7\u4e82\u7684\u5a01\u91cc\u8afe', 'chaos_priest_beast', '\u6df7\u6c8c\u7684\u53f8\u796d(\u91ce\u7378)', 78], s_mammon: ['\u5c4d\u9b42\u7684\u66fc\u5b5f', 'afk_ttmi_41', '\u54c8\u8499\u5c07\u8ecd\u7684\u6028\u9748', 80], s_beast: ['\u767e\u7378\u738b\u5361\u8afe\u5716', 'de_king_baranka', '\u9b54\u7378\u8ecd\u738b\u5df4\u862d\u5361', 82], s_andrea: ['\u9b54\u738b\u5b89\u5fb7\u96f7\u4e9e', 'afk_ttmi_114', '\u708e\u9b54', 86],
    nemesis: ['\u5c01\u5370\u7684\u6d85\u9ed8\u897f\u65af', 'afk_ttmi_50', '\u6cf0\u5766\u9ad8\u5d19', 90]
  };
  var BID = {};
  
  var OWN_ART = {};
  ['\u9ed1\u6697\u738b\u5b50\u6234\u6b50\u65af', '\u8caa\u5a6a\u7684\u8c9d\u5229\u4e9e\u723e', '\u5ac9\u5992\u7684\u516c\u4e3b\u4f0a\u838e\u8c9d', '\u76e3\u8996\u8005\u62c9\u6fa4\u723e', '\u7206\u8d70\u7684\u514b\u840a\u6069', '\u6697\u9ed1\u9818\u4e3b\u5854\u6d1b\u65af', '\u5b88\u9580\u5c07\u54e5\u6d1b\u53e4\u65af', '\u6559\u7236\u6234\u514b\u6258\u65af',
   '\u706b\u9f8d\u7684\u96f7\u6b50', '\u706b\u9f8d\u7684\u706b\u71d2\u96f7\u6b50', '\u706b\u9f8d\u7684\u7d05\u96f7\u6b50', '\u5922\u5e7b\u7684\u652f\u914d\u8005', '\u60e1\u9748\u5b88\u9580\u4eba', '\u57f7\u884c\u8005\u5df4\u7f85\u5361\u52d2', '\u6df7\u4e82\u7684\u5a01\u91cc\u8afe', '\u5c4d\u9b42\u7684\u66fc\u5b5f', '\u767e\u7378\u738b\u5361\u8afe\u5716', '\u9b54\u738b\u5b89\u5fb7\u96f7\u4e9e', '\u5c01\u5370\u7684\u6d85\u9ed8\u897f\u65af']
    .forEach(function (n) { OWN_ART[n] = 1; });
  var GETG = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
  var ownArt = function (n) {
    var names = GETG('MOB_ANIM_NAMES'), alias = GETG('MOB_ANIM_ALIAS'); if (!names) return;
    names.add(n); if (alias) delete alias[n];
  };
  Object.keys(BOSS).forEach(function (k) {
    var b = BOSS[k], src = DB.mobs[b[1]]; if (!src) return;
    var id = 'afk_nzb_' + k, m = DB.mobs[clone(b[1], b[3], null, '_b_' + k)];
    m = JSON.parse(JSON.stringify(m)); m.n = b[0]; m.boss = true; m.hp = Math.round(m.hp * 8); m.exp = Math.round(m.exp * 5); m._nzBoss = true;
    DB.mobs[id] = m; BID[k] = id;
    try { if (OWN_ART[b[0]]) ownArt(b[0]); else if (L && L.aliasAnim) L.aliasAnim(b[0], b[2]); } catch (e) {}
  });

  
  var CASTLE_N = { kent: '\u80af\u7279\u57ce', orc_fortress: '\u5996\u9b54\u5821', windwood: '\u98a8\u6728\u57ce' };
  var holds = function (c) { try { var CW = W.__afkCastleWar; return !!(CW && CW.held && CW.held().indexOf(c) >= 0); } catch (e) { return false; } };

  var gateWhy = function (p, z) {
    if (!p) return '\u6c92\u6709\u89d2\u8272';
    if (p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u9019\u5f35\u5730\u5716';
    if (z.sandhell && !sandOpen()) return '\u6c99\u5730\u7344\u73fe\u5728\u6c92\u6709\u958b';
    var g = z.gate; if (!g) return '';
    if (g.castle && !holds(g.castle)) return '\u8981\u64c1\u6709' + CASTLE_N[g.castle] + '\u624d\u80fd\u9032\u53bb';
    return '';
  };
  if (typeof W.changeMap === 'function') {
    var oCM = W.changeMap;
    W.changeMap = function (force) {
      var p = P(), el = document.getElementById('map-select'), tgt = el ? el.value : '', z = ZBY[tgt];
      if (!force && z && tgt !== cur()) {
        var why = gateWhy(p, z);
        if (why) { try { syncMapSelectors(); } catch (e) {} sys('<span class="text-red-400">' + esc(z.n) + '\uff1a' + esc(why) + '\u3002</span>'); return; }
      }
      return oCM.apply(this, arguments);
    };
    try { (0, eval)('changeMap = window.changeMap'); } catch (e) {}
  }
  if (typeof W.mapOptDisabled === 'function') {
    var oDis = W.mapOptDisabled;
    W.mapOptDisabled = function (def) { var z = def && ZBY[def.v]; if (z && def.v !== cur() && gateWhy(P(), z)) return true; return oDis.apply(this, arguments); };
    try { (0, eval)('mapOptDisabled = window.mapOptDisabled'); } catch (e) {}
  }
  setInterval(function () {
    var z = ZBY[cur()]; if (!z || !P()) return;
    if (z.sandhell && !sandOpen()) { sys('<span class="text-amber-300">\u6c99\u5730\u7344\u7684\u5165\u53e3\u95dc\u4e0a\u4e86\uff0c\u4f60\u88ab\u6c99\u5b50\u63a8\u56de\u5730\u9762\u3002</span>'); try { setMapSelectors('petra_oasis'); changeMap(true); saveGame(); } catch (e) {} }
  }, 1000);

  
  var nemRec = function (p) { p.afkNz = p.afkNz || {}; p.afkNz.nem = p.afkNz.nem || { k: 0, life: 0, roll: 0, lucky: 0 }; return p.afkNz.nem; };
  var nemOn = function () { return mobs().some(function (m) { return m && !m._dead && m.curHp > 0 && m._nzNem; }); };

  
  
  
  var COST = { dream: { n: '\u5922\u57df\u93e1', amt: 1000, cur: '\u9f8d\u947d' }, rift: { n: '\u6b21\u5143\u88c2\u7e2b', amt: 500, cur: '\u8840\u9f8d\u947d' } };
  var mode = function () { var p = P(); if (!p) return null; try { if (W.__afkDimRiftOn && W.__afkDimRiftOn()) return 'rift'; } catch (e) {} return (p.sherineDream && p.sherineMad) ? 'dream' : null; };
  var dayKey = function () { return Math.floor((Date.now() + 8 * 3600000) / 86400000); };
  var waves = function (mobsList, lv, weak, n, k) { var a = []; for (var i = 1; i <= n; i++) a.push({ n: '\u7b2c ' + i + ' \u6ce2', mobs: mobsList, lv: lv, weak: weak, k: k }); return a; };
  var BELIEF = [
    [1, 72, null, ['pride_earth_king', 'pride_water_king', 'pride_wind_king', 'pride_fire_king', 'afk_ttmi_103', 'afk_ttmi_104', 'afk_ttmi_105', 'afk_ttmi_106'], 'deos'],
    [2, 78, 'wind', ['afk_ttmi_18', 'afk_ttmi_19', 'afk_ttmi_20', 'afk_ttmi_21'], 'belial'],
    [3, 81, 'none', ['afk_ttmi_162', 'afk_ttmi_163', 'afk_ttmi_164', 'afk_ttmi_165', 'afk_ttmi_166'], 'isabe'],
    [4, 84, 'water', ['afk_ttmi_169', 'afk_ttmi_170', 'afk_ttmi_171', 'afk_ttmi_172', 'afk_ttmi_173', 'afk_ttmi_175'], 'lazel']
  ];
  var RUIN = [
    [1, 80, 'earth', nm(['r_evil', 'r_cruel', 'r_violent', 'r_hungry']).concat(['afk_ttmi_177', 'afk_ttmi_179']), 'klein'],
    [2, 82, null, ['afk_ttmi_204', 'afk_ttmi_205', 'afk_ttmi_206', 'afk_ttmi_207'], 'talos'],
    [3, 85, 'fire', ['afk_ttmi_181', 'afk_ttmi_210', 'afk_ttmi_211', 'afk_ttmi_212'], 'gorogus'],
    [4, 87, 'fire', ['afk_ttmi_181', 'afk_ttmi_211', 'afk_ttmi_212', 'afk_ttmi_214', 'afk_ttmi_192'], 'dektos']
  ];
  var SOLO = [];
  BELIEF.forEach(function (f) { SOLO.push({ id: 'belief' + f[0], group: 'belief', n: '\u4fe1\u5ff5\u4e4b\u5854' + f[0] + '\u6a13', town: 'town_pride', lv: 68, rooms: waves(f[3], f[1], f[2], 10, 30), final: [f[4]] }); });
  RUIN.forEach(function (f) { SOLO.push({ id: 'ruin' + f[0], group: 'ruin', n: '\u7834\u6ec5\u7684\u5947\u5ca9\u5730\u76e3' + f[0] + '\u6a13', town: 'town_giran', lv: 80, rooms: waves(f[3], f[1], f[2], 10, 30), final: [f[4]] }); });
  SOLO.push(
    { id: 'ice', group: 'ice', n: '\u51b0\u4e4b\u5973\u738b\u7684\u5bae\u6bbf', town: 'town_oren', lv: 52, pick: [['ice_demon', '\u51b0\u9b54'], ['ice_queen', '\u51b0\u4e4b\u5973\u738b']],
      rooms: [{ n: '\u4f8d\u5973\u7684\u5ef3', lv: 60, mobs: ['ice_maid', 'afk_ttmi_59', 'afk_ttmi_61'], k: 8 }, { n: '\u7981\u885b\u5175\u7684\u8ff4\u5eca', lv: 62, mobs: ['afk_ttmi_57', 'afk_ttmi_58', 'afk_ttmi_60'], k: 8 }, { n: '\u96ea\u602a\u7684\u51b0\u7a9f', lv: 64, mobs: ['nm_020', 'afk_ttmi_59', 'afk_ttmi_60'], k: 6 }],
      reward: function (r) { var a = []; if (r.pick === 'ice_demon') { a.push(give('mat_ice_crystal', 1)); if (Math.random() < 0.05) a.push(give('relic_icequeen_ear', 1)); } return a; } },
    { id: 'central', group: 'central', n: '\u4e2d\u592e\u5bfa\u9662', town: 'town_aden', lv: 50, unicorn: true,
      rooms: [{ n: '\u7b2c\u4e00\u56de\u5408', lv: 58, mobs: ['pride_medusa', 'pride_earth_king'], k: 10 }, { n: '\u7b2c\u4e8c\u56de\u5408', lv: 60, mobs: ['pride_medusa', 'pride_water_king', 'pride_wind_king'], k: 10 }, { n: '\u7b2c\u4e09\u56de\u5408', lv: 62, mobs: ['pride_medusa', 'pride_fire_king'], k: 10 }],
      final: ['dreamlord'],
      reward: function () { var a = []; if (Math.random() < 0.3) a.push(give('mat_unicorn_horn', 1)); if (Math.random() < 0.1) a.push(give(['ttmi_14388', 'ttmi_14389', 'ttmi_14390', 'ttmi_14391'][Math.floor(Math.random() * 4)], 1)); return a; } },
    { id: 'firedragon', group: 'firedragon', n: '\u706b\u9f8d\u5de2\u7a74', town: 'town_witon', lv: 60,
      rooms: [{ n: '\u7b2c\u4e00\u5340', lv: 65, mobs: ['fire_archer', 'fire_warrior', 'salamander', 'fire_egg'], k: 10, boss: ['leo1'] }, { n: '\u7b2c\u4e8c\u5340', lv: 68, mobs: ['lava_golem', 'ashitakio', 'fire_beast'], k: 10, boss: ['leo2'] }, { n: '\u7b2c\u4e09\u5340', lv: 70, mobs: ['fire_warrior', 'lava_golem', 'fire_beast', 'ashitakio'], k: 10, boss: ['leo3'] }],
      finalRand: ['ifrit', 'phoenix', 'valakas'] },
    { id: 'soul', group: 'soul', n: '\u5c4d\u9b42\u5854', town: 'town_gludio', lv: 1,
      rooms: [{ n: '\u7b2c\u4e00\u5c64', lv: 70, mobs: ['afk_ttmi_184', 'afk_ttmi_185', 'afk_ttmi_142'], k: 8, boss: ['s_gate'] }, { n: '\u7b2c\u4e8c\u5c64', lv: 73, mobs: ['afk_ttmi_187', 'afk_ttmi_188'], k: 8, boss: ['s_exec'] }, { n: '\u7b2c\u4e09\u5c64', lv: 76, mobs: ['afk_ttmi_66', 'afk_ttmi_67', 'afk_ttmi_68'], k: 8, boss: ['s_chaos'] }, { n: '\u96b1\u85cf\u7684\u623f\u9593', lv: 78, mobs: ['afk_ttmi_224', 'afk_ttmi_142'], k: 6, boss: ['s_mammon'], chance: 0.3 }, { n: '\u7b2c\u56db\u5c64', lv: 79, mobs: ['afk_ttmi_198', 'afk_ttmi_199', 'afk_ttmi_200', 'afk_ttmi_98'], k: 8, boss: ['s_beast'] }],
      final: ['s_andrea'] }
  );
  var NPCS = {
    belief: ['npc_nz_belief', '\u4fe1\u5ff5\u4e4b\u5854\u7684\u5b88\u9580\u4eba', '\u4fe1\u5ff5\u4e4b\u5854', '\u50b2\u6162\u4e4b\u5854\u65c1\u7684\u53e6\u4e00\u5ea7\u5854\u3002\u6bcf\u4e00\u5c64\u8981\u5148\u6490\u904e 10 \u6ce2\u3001\u6bcf\u6ce2 30 \u96bb\u602a\uff0c\u624d\u6703\u898b\u5230\u90a3\u4e00\u5c64\u7684\u738b\u3002\u6bcf\u5c64\u6bcf\u5929\u53ea\u80fd\u6311\u6230\u4e00\u6b21\u3002', ''],
    ruin: ['npc_nz_ruin', '\u7834\u6ec5\u7684\u5947\u5ca9\u5730\u76e3 \u5f15\u8def\u4eba', '\u7834\u6ec5\u7684\u5947\u5ca9\u5730\u76e3', '\u88ab\u7834\u58de\u7684\u5947\u5ca9\u5730\u76e3\u3002\u6bcf\u4e00\u5c64\u8981\u5148\u6490\u904e 10 \u6ce2\u3001\u6bcf\u6ce2 30 \u96bb\u602a\uff0c\u624d\u6703\u898b\u5230\u90a3\u4e00\u5c64\u7684\u738b\u3002\u6bcf\u5c64\u6bcf\u5929\u53ea\u80fd\u6311\u6230\u4e00\u6b21\u3002', ''],
    ice: ['npc_nz_brand', '\u5e03\u6717\u5fb7', '\u51b0\u4e4b\u5973\u738b\u7684\u5bae\u6bbf', '\u5e03\u6717\u5fb7\u5b88\u8457\u901a\u5f80\u51b0\u4e4b\u5973\u738b\u5bae\u6bbf\u7684\u51b0\u9580\u3002\u9032\u53bb\u4e4b\u5f8c\u53ea\u80fd\u4e8c\u9078\u4e00\uff1a\u6253\u51b0\u9b54\uff0c\u6216\u6253\u51b0\u4e4b\u5973\u738b\u3002', '\u5e03\u6717\u5fb7'],
    central: ['npc_nz_central', '\u4e2d\u592e\u5bfa\u9662\u7684\u5b88\u9580\u4eba', '\u4e2d\u592e\u5bfa\u9662', '\u4e9e\u4e01\u5730\u5e95\u7684\u4e2d\u592e\u5bfa\u9662\u3002\u5b88\u8b77\u7368\u89d2\u7378\u6490\u904e\u4e09\u56de\u5408\uff08\u7368\u89d2\u7378\u5012\u4e0b\u5c31\u5931\u6557\uff09\uff0c\u5c31\u6703\u898b\u5230\u5bfa\u9662\u6df1\u8655\u7684\u5922\u5e7b\u7684\u652f\u914d\u8005\u3002', '\u4e2d\u592e\u5bfa\u9662\u7684\u5b88\u9580\u4eba'],
    firedragon: ['npc_nz_edenas', '\u611b\u5fb7\u90a3\u65af', '\u706b\u9f8d\u5de2\u7a74', '\u706b\u9f8d\u7a9f\u6df1\u8655\u7684\u5de2\u7a74\u3002\u5206\u4e09\u5340\u63a8\u9032\uff0c\u6bcf\u4e00\u5340\u90fd\u6703\u78b0\u5230\u4e00\u6b21\u706b\u9f8d\u7684\u96f7\u6b50\uff1b\u6700\u6df1\u8655\u662f\u4f0a\u5f17\u5229\u7279\u3001\u4e0d\u6b7b\u9ce5\u3001\u5df4\u62c9\u5361\u65af\u5176\u4e2d\u4e00\u96bb\u3002', '\u611b\u5fb7\u90a3\u65af'],
    soul: ['npc_nz_ezekiel', '\u5929\u4f7f\u827e\u6fa4\u5947\u723e', '\u5c4d\u9b42\u5854', '\u5996\u9b54\u68ee\u6797\u90aa\u60e1\u795e\u6bbf\u88e1\u7684\u5c4d\u9b42\u5854\u3002\u4e00\u5c64\u4e00\u5c64\u5f80\u4e0a\u6253\uff0c\u6bcf\u5c64\u90fd\u6709\u5b88\u5c64\u7684\u738b\uff0c\u6700\u9802\u7aef\u662f\u9b54\u738b\u5b89\u5fb7\u96f7\u4e9e\u3002', '\u5929\u4f7f\u827e\u6fa4\u5947\u723e']
  };
  var SBY = {};
  SOLO.forEach(function (d) {
    SBY[d.id] = d; d.map = 'afk_solo_' + d.id;
    d.bg = BG + (d.group === 'belief' || d.group === 'ruin' ? d.n : d.n) + '.jpg';
    d.rooms.forEach(function (rm) { rm.pool = pool(rm.mobs, rm.lv, rm.weak); if (rm.boss) rm.bossIds = rm.boss.map(function (k) { return BID[k]; }).filter(Boolean); });
    if (d.final) d.finalIds = d.final.map(function (k) { return BID[k]; }).filter(Boolean);
    DB.maps[d.map] = d.rooms[0].pool.slice();
    try { var SAB2 = GET('SPECIAL_AREA_BG'); if (SAB2) SAB2[d.map] = d.bg; } catch (e) {}
    try { var SMN = GET('SANCTUARY_MAP_NAMES'); if (SMN) SMN[d.map] = d.n; } catch (e) {}
    W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([d.map]);
  });
  var give = function (id, n) { if (n > 0 && DB.items[id]) { try { gainItem(id, n, true, true); } catch (e) {} return (DB.items[id].n || id) + (n > 1 ? ' ×' + n : ''); } return ''; };
  var nzRec = function (p) { p.afkNz = p.afkNz || {}; p.afkNz.day = p.afkNz.day || {}; return p.afkNz; };
  var doneToday = function (p, d) { return nzRec(p).day[d.id] === dayKey(); };
  var soloWhy = function (d, anyTown) {
    var p = P(); if (!p) return '\u6c92\u6709\u89d2\u8272';
    if (p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u9019\u500b\u526f\u672c';
    if (!anyTown && cur() !== d.town) return '\u8981\u5728' + ((DB.towns[d.town] || {}).n || '\u6751\u838a');
    if (N(p.lv) < d.lv && N(p.rebirth) < 1) return '\u9700\u8981\u7b49\u7d1a ' + d.lv;
    if (doneToday(p, d)) return '\u4eca\u5929\u5df2\u7d93\u6311\u6230\u904e\u4e86\uff08\u6bcf\u5929\u4e00\u6b21\uff09';
    var md = mode(); if (!md) return '\u8981\u5148\u958b\u555f\u5922\u57df\u93e1\u6216\u6b21\u5143\u88c2\u7e2b\uff08\u96e3\u5ea6\u8ddf\u8457\u76ee\u524d\u7684\u4e16\u754c\u6a21\u5f0f\uff09';
    var c = COST[md];
    if (md === 'dream') { var have = 0; try { have = N(W.pandoraGetSharedDiamonds()); } catch (e) {} if (have < c.amt) return '\u9f8d\u947d\u4e0d\u8db3\uff0c\u9700\u8981 ' + c.amt.toLocaleString(); }
    else { var G = W.LineageGrowth; if (!G || G.blood() < c.amt) return '\u8840\u9f8d\u947d\u4e0d\u8db3\uff0c\u9700\u8981 ' + c.amt.toLocaleString(); }
    return '';
  };
  var pay = function (md) {
    var c = COST[md];
    if (md === 'dream') { var res = {}; try { res = W.pandoraAdjustSharedDiamonds(-c.amt) || {}; } catch (e) { res = { ok: false }; } return !!res.ok; }
    var G = W.LineageGrowth;
    
    try { G.spendBlood(c.amt); return true; } catch (e0) {}
    try { G.transaction('\u55ae\u4eba\u526f\u672c\u5165\u5834', function () { G.spendBlood(c.amt); }); return true; } catch (e) { return false; }
  };
  
  var stashAllies = function (p) { var r = nzRec(p); if (!r.stash && (p.allies || []).length) { r.stash = p.allies; p.allies = []; } };
  var restoreAllies = function (p) { var r = nzRec(p); if (r.stash) { p.allies = (p.allies || []).concat(r.stash); delete r.stash; try { updateUI(); } catch (e) {} } };
  var run = null;
  var showBattle = function () {
    try {
      var mapPanel = document.getElementById('town-view').parentElement;
      document.getElementById('battle-view').classList.remove('hidden'); document.getElementById('combat-log-panel').classList.remove('hidden');
      document.getElementById('town-view').classList.add('hidden'); document.getElementById('town-view').classList.remove('flex'); mapPanel.classList.remove('flex-1', 'overflow-hidden');
    } catch (e) {}
    try { if (typeof applyAreaBackground === 'function') applyAreaBackground(); } catch (e) {}
    try { renderMobs(); syncMapSelectors(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
  };
  
  var uniEl = null;
  var uniShow = function () {
    if (!run || !run.D.unicorn || run.phase === 'final') { if (uniEl) { uniEl.remove(); uniEl = null; } return; }
    var bv = document.getElementById('battle-view'); if (!bv) return;
    if (!uniEl || uniEl.parentElement !== bv) { uniEl = document.createElement('div'); uniEl.style.cssText = 'position:absolute;left:50%;top:6px;transform:translateX(-50%);z-index:30;background:rgba(15,23,42,.85);border:1px solid #fcd34d;border-radius:8px;padding:4px 12px;color:#fde68a;font-size:13px;pointer-events:none'; bv.appendChild(uniEl); }
    var hp = Math.max(0, run.uni);
    uniEl.innerHTML = '\ud83e\udd84 \u5b88\u8b77\u7368\u89d2\u7378 <b>' + Math.ceil(hp) + '%</b><div style="height:5px;background:#334155;border-radius:3px;margin-top:2px"><div style="height:5px;width:' + hp + '%;background:' + (hp > 30 ? '#fbbf24' : '#ef4444') + ';border-radius:3px"></div></div>';
  };
  var enter = function (id, pick) {
    var d = Object.prototype.hasOwnProperty.call(SBY, id) ? SBY[id] : null, p = P(); if (!d) return;
    
    if (d.pick) { if (!d.pick.some(function (x) { return x[0] === pick; })) return; } else pick = null;
    var why = soloWhy(d);
    if (why) { sys('<span class="text-amber-300">' + esc(d.n) + '\uff1a' + esc(why) + '</span>'); return; }
    var md = mode(); if (!pay(md)) { sys('<span class="text-red-400">' + esc(d.n) + '\uff1a\u5165\u5834\u8cbb\u6263\u6b3e\u5931\u6557\u3002</span>'); return; }
    nzRec(p).day[d.id] = dayKey();
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    try { if (typeof closeTownFloatWindow === 'function') closeTownFloatWindow(); } catch (e) {}
    stashAllies(p);
    mapState.current = d.map; p.lastBattleMap = d.map;
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null]; mapState.targetIdx = -1; mapState.forceBoss = false;
    run = { id: id, D: d, md: md, pick: pick || null, ri: 0, spawned: 0, killed: 0, phase: 'room', bossSpawned: false, uni: 100 };
    sys('<span class="font-bold" style="color:#93c5fd">\u4f60\u8d70\u9032\u4e86\u300c' + esc(d.n) + '\u300d\uff08' + COST[md].n + '\u96e3\u5ea6\uff0c' + COST[md].amt.toLocaleString() + ' ' + COST[md].cur + '\uff09\u3002\u3010' + esc(d.rooms[0].n) + '\u3011</span>');
    showBattle(); uniShow();
  };
  var leave = function (msg) {
    var d = run && run.D; run = null; uniShow(); if (msg) sys(msg);
    setTimeout(function () { var p = P(); try { if (d && cur() === d.map) { setMapSelectors(d.town); changeMap(true); } } catch (e) {} if (p) restoreAllies(p); try { saveGame(); } catch (e) {} }, 1500);
  };
  var finish = function () {
    try { var pc = nzRec(P()); pc.clears = pc.clears || {}; pc.clears[run.id] = N(pc.clears[run.id]) + 1; } catch (e) {}   
    var d = run.D, got = (d.reward ? d.reward(run) : []).filter(Boolean);
    leave('<span class="font-bold" style="color:#93c5fd">\ud83c\udfc6 \u300c' + esc(d.n) + '\u300d\u901a\u95dc\u3002</span>' + (got.length ? '<span class="text-amber-200">\u5f97\u5230\uff1a' + got.map(esc).join('\u3001') + '</span>' : ''));
  };
  var oSpawn = W.spawnMob;
  var spawnInto = function (idx, ids, extra) {
    var d = run.D, keep = DB.maps[d.map];
    DB.maps[d.map] = ids;
    try { mobs()[idx] = null; oSpawn(idx); } catch (e) {}
    DB.maps[d.map] = keep;
    var m = mobs()[idx]; if (m && !m._dead) Object.assign(m, { _solo: true, noAutoTeleport: true }, extra || {});
    return m;
  };
  var bossesNow = function () {
    var d = run.D, rm = d.rooms[run.ri];
    if (run.phase === 'roomBoss') return rm.bossIds || [];
    if (d.pick) return [run.pick];
    if (d.finalRand) return [d.finalRand[Math.floor(Math.random() * d.finalRand.length)]];
    return d.finalIds || [];
  };
  if (typeof oSpawn === 'function') {
    W.spawnMob = function (idx) {
      var d = null; for (var k in SBY) if (SBY[k].map === cur()) d = SBY[k];
      if (!d) {
        
        var p0 = P();
        if (cur() === 'petra_nemesis' && p0 && !p0.classicMode && BID.nemesis) { var nr = nemRec(p0); if (nr.lucky && !nemOn() && idx === 1) { nr.lucky = 0; var keep = DB.maps.petra_nemesis; DB.maps.petra_nemesis = [BID.nemesis]; try { oSpawn.apply(this, arguments); } catch (e) {} DB.maps.petra_nemesis = keep; var nm = mobs()[idx]; if (nm) { nm._nzNem = true; nm._nzBoss = true; sys('<span class="font-bold" style="color:#fca5a5">\ud83d\udc51 \u5c01\u5370\u7684\u6d85\u9ed8\u897f\u65af\u7526\u9192\u4e86\uff01</span>'); } return; } }
        return oSpawn.apply(this, arguments);
      }
      var ms = mobs(); if (ms[idx] && ms[idx]._dead) ms[idx] = null;
      if (!run || run.D !== d) { if (!run) leave(); return; }
      if (run.phase === 'roomBoss' || run.phase === 'final') {
        if (!run.bossSpawned && idx === 0) {
          run.bossSpawned = true; var bl = bossesNow();
          bl.forEach(function (bid, i) { var m = spawnInto([1, 0, 2, 3, 4][i], [bid], { boss: true, _nzBoss: true }); if (m) { try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(m); } catch (e) {} } });
          sys('<span class="font-bold" style="color:#fca5a5">' + bl.map(function (b) { return esc((DB.mobs[b] || {}).n || b); }).join('\u3001') + ' \u73fe\u8eab\u4e86\u3002</span>');
        }
        try { if (!S().ff) renderMobs(); } catch (e) {}
        return;
      }
      var rm = d.rooms[run.ri];
      if (run.spawned < rm.k) { if (spawnInto(idx, rm.pool)) run.spawned++; }
      try { if (!S().ff) renderMobs(); } catch (e) {}
    };
    try { (0, eval)('spawnMob = window.spawnMob'); } catch (e) {}
  }
  var alive = function () { return mobs().filter(function (x) { return x && !x._dead && x.curHp > 0 && x._solo; }); };
  var nextRoom = function () {
    var d = run.D;
    run.ri++; run.spawned = 0; run.killed = 0; run.bossSpawned = false; run.phase = 'room';
    while (run.ri < d.rooms.length && d.rooms[run.ri].chance && Math.random() >= d.rooms[run.ri].chance) run.ri++;   
    if (run.ri >= d.rooms.length) {
      if (d.pick || d.finalRand || (d.finalIds && d.finalIds.length)) { run.phase = 'final'; sys('<span style="color:#fca5a5">\u6700\u6df1\u8655\u2026\u2026</span>'); }
      else { finish(); return; }
    } else sys('<span style="color:#93c5fd">\u3010' + esc(d.rooms[run.ri].n) + '\u3011</span>');
    var t0 = N(S().ticks); mapState.spawnAt = [t0 + 20, t0 + 25, t0 + 30, t0 + 35, t0 + 40];
    uniShow();
  };
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mobs()[idx], was = !!(m && m._dead), r = oKill.apply(this, arguments);
      try {
        if (m && !was && m._dead) {
          var p = P();
          
          if (cur() === 'petra_nemesis' && p && !m.boss && !m._nzNem) {
            var nr = nemRec(p); nr.life++;
            if (nr.life > 3000) { if (!nemOn() && !nr.lucky && ++nr.roll >= 100) { nr.roll = 0; if (Math.random() < 0.01) nr.lucky = 1; } }
            else if (++nr.k >= 300) { nr.k = 0; nr.lucky = 1; }
          }
          if (m._solo && run && cur() === run.D.map) {
            if (run.phase === 'roomBoss' || run.phase === 'final') {
              if (!alive().length) { if (run.phase === 'final') finish(); else nextRoom(); }
            } else {
              run.killed++;
              var rm = run.D.rooms[run.ri];
              if (run.killed >= rm.k && !alive().length) {
                if (rm.bossIds && rm.bossIds.length) { run.phase = 'roomBoss'; run.bossSpawned = false; var t1 = N(S().ticks); mapState.spawnAt = [t1 + 20, t1 + 25, t1 + 30, t1 + 35, t1 + 40]; }
                else nextRoom();
              }
            }
          }
        }
      } catch (e) { console.warn('[AFK-newzones] kill', e); }
      return r;
    };
    try { (0, eval)('killMob = window.killMob'); } catch (e) {}
  }
  
  setInterval(function () {
    if (!run || !run.D.unicorn || run.phase === 'final' || cur() !== run.D.map) return;
    var n = alive().length; if (n) { run.uni -= n * 0.5; uniShow(); }
    if (run.uni <= 0) leave('<span class="text-red-400 font-bold">\u5b88\u8b77\u7368\u89d2\u7378\u5012\u4e0b\u4e86\u2026\u2026\u4e2d\u592e\u5bfa\u9662\u7684\u6311\u6230\u5931\u6557\u3002</span>');
  }, 1000);
  
  setInterval(function () {
    var p = P(); if (!p) return;
    if (run && cur() !== run.D.map) { sys('<span class="text-slate-400">\u4f60\u96e2\u958b\u4e86\u300c' + esc(run.D.n) + '\u300d\u3002</span>'); run = null; uniShow(); }
    if (!run && p.afkNz && p.afkNz.stash) { var inSolo = false; for (var k in SBY) if (cur() === SBY[k].map) inSolo = true; if (!inSolo) restoreAllies(p); }
  }, 1000);
  if (typeof W.loadGame === 'function') { var oLoad = W.loadGame; W.loadGame = function () { var r = oLoad.apply(this, arguments); setTimeout(function () { var p = P(); for (var k in SBY) if (cur() === SBY[k].map && !run) { try { setMapSelectors(SBY[k].town); changeMap(true); } catch (e) {} } if (p) restoreAllies(p); }, 300); return r; }; }

  
  var BOSS_DROP = {
    dream: [['afk_aw_myth_frag', 0.1], ['afk_legend_codex', 0.1]],   
    rift: [['afk_aw_myth_lost', 0.01], ['afk_myth_codex', 0.1]],
    all: [['bk_dark_shadowstun', 1], ['bk_elf_spiritstun', 1]]
  };
  var SPECIAL = {   
    '\u60e1\u9748\u5b88\u9580\u4eba': [['relic_soul_helm', 1]], '\u57f7\u884c\u8005\u5df4\u7f85\u5361\u52d2': [['relic_soul_gloves', 1]], '\u6df7\u4e82\u7684\u5a01\u91cc\u8afe': [['relic_soul_boots', 1]], '\u767e\u7378\u738b\u5361\u8afe\u5716': [['relic_soul_armor', 1]], '\u9b54\u738b\u5b89\u5fb7\u96f7\u4e9e': [['relic_soul_cloak', 1]],
    '\u4f0a\u5f17\u5229\u7279': [['relic_true_dk_flameblade', 1]], '\u4e0d\u6b7b\u9ce5': [['relic_true_dk_flameblade', 1]], '\u5df4\u62c9\u5361\u65af': [['relic_true_dk_flameblade', 1]],
    '\u9ed1\u6697\u738b\u5b50\u6234\u6b50\u65af': [['afk_nz_deos_pants', 1], ['afk_nz_deos_boots', 1], ['afk_nz_belief_guard', 1]],
    '\u8caa\u5a6a\u7684\u8c9d\u5229\u4e9e\u723e': [['afk_nz_belial_black', 1], ['afk_nz_belial_purple', 1], ['afk_nz_belial_ring', 1], ['afk_nz_belief_guard', 1]],
    '\u5ac9\u5992\u7684\u516c\u4e3b\u4f0a\u838e\u8c9d': [['afk_nz_isabe_ear', 1], ['afk_nz_isabe_brace', 1], ['afk_nz_belief_guard', 1]],
    '\u76e3\u8996\u8005\u62c9\u6fa4\u723e': [['afk_nz_lazel_str', 1], ['afk_nz_lazel_dex', 1], ['afk_nz_belief_guard', 1]],
    '\u5c01\u5370\u7684\u6d85\u9ed8\u897f\u65af': [['relic_worldtree_ring', 1], ['bk_aw_runeblade_trinity', 1], ['bk_aw_runeblade_illusion2', 1]]
  };
  var oFilt = W.__afkDropListFilter;
  W.__afkDropListFilter = function (mob, list) {
    var l = list;
    if (typeof oFilt === 'function') { try { l = oFilt.apply(this, arguments) || list; } catch (e) {} }
    if (!mob) return l;
    var add = [];
    var z = ZBY[cur()]; if (z && z.drops && DROPS[z.drops] && !mob._solo) add = add.concat(DROPS[z.drops]);
    if (mob._solo && (mob._nzBoss || mob.boss) && run) { add = add.concat(BOSS_DROP[run.md] || [], BOSS_DROP.all); if (SPECIAL[mob.n]) add = add.concat(SPECIAL[mob.n]); }
    if (mob._nzNem) add = add.concat(SPECIAL['\u5c01\u5370\u7684\u6d85\u9ed8\u897f\u65af']);
    if (mob._rdBoss && cur() === 'afk_riftdg') add = add.concat(BOSS_DROP.rift, BOSS_DROP.all);   
    add = add.filter(function (e) { return DB.items[e[0]]; });
    return add.length ? l.concat(add) : l;
  };
  
  var dexReg = function () {
    var X = W.AFK_DEX_EXTRA; if (!X || !X.drop || X.__nz) return; X.__nz = true;
    var nm = function (id) { return (DB.items[id] && DB.items[id].n) || id; };
    var soloBoss = Object.keys(BOSS).filter(function (k) { return k !== 'nemesis'; }).map(function (k) { return BOSS[k][0]; }).concat(['\u4f0a\u5f17\u5229\u7279', '\u4e0d\u6b7b\u9ce5', '\u5df4\u62c9\u5361\u65af', '\u51b0\u9b54', '\u51b0\u4e4b\u5973\u738b']);
    soloBoss.forEach(function (n) {
      BOSS_DROP.dream.forEach(function (e) { X.drop(n, e[0], e[1], '\u55ae\u4eba\u526f\u672c\u30fb\u5922\u57df\u93e1\u96e3\u5ea6', true); });
      BOSS_DROP.rift.forEach(function (e) { X.drop(n, e[0], e[1], '\u55ae\u4eba\u526f\u672c\u30fb\u6b21\u5143\u88c2\u7e2b\u96e3\u5ea6', true); });
      BOSS_DROP.all.forEach(function (e) { X.drop(n, e[0], e[1], '\u55ae\u4eba\u526f\u672c', true); });
    });
    Object.keys(SPECIAL).forEach(function (n) { SPECIAL[n].forEach(function (e) { X.drop(n, e[0], e[1], n === '\u5c01\u5370\u7684\u6d85\u9ed8\u897f\u65af' ? '\u53e4\u4ee3\u5175\u5668\u6d85\u9ed8\u897f\u65af\u99d0\u7d2e\u5730' : '\u55ae\u4eba\u526f\u672c', true); }); });
    X.drop('\u51b0\u9b54', 'relic_icequeen_ear', 5, '\u51b0\u4e4b\u5973\u738b\u7684\u5bae\u6bbf', true);
    var by = {};
    var add = function (id, t) { (by[id] = by[id] || []).push(t); };
    
    var how = function (v) { v = Number(v) || 0; return v >= 100 ? '\u4e00\u5b9a\u6389' : v >= 20 ? '\u5e38\u5e38\u6389' : v >= 3 ? '\u5076\u723e\u6389' : v >= 0.5 ? '\u4e0d\u5e38\u6389' : v >= 0.05 ? '\u5f88\u5c11\u6389' : '\u6975\u5c11\u6389'; };
    Object.keys(SPECIAL).forEach(function (n) { SPECIAL[n].forEach(function (e) { add(e[0], n + '\uff08' + (n === '\u5c01\u5370\u7684\u6d85\u9ed8\u897f\u65af' ? '\u53e4\u4ee3\u5175\u5668\u6d85\u9ed8\u897f\u65af\u99d0\u7d2e\u5730\u7684\u5730\u5716\u738b' : '\u55ae\u4eba\u526f\u672c\u7684\u738b') + '\uff09' + how(e[1])); }); });
    add('relic_icequeen_ear', '\u51b0\u4e4b\u5973\u738b\u7684\u5bae\u6bbf\uff08\u55ae\u4eba\u526f\u672c\uff09\u6253\u5012\u51b0\u9b54\u6642\u5076\u723e\u6389');
    add('afk_aw_myth_frag', '\u55ae\u4eba\u526f\u672c\uff08\u5922\u57df\u93e1\u96e3\u5ea6\uff09\u7684\u738b\u5f88\u5c11\u6389\uff1b100 \u7247\u5728\u89ba\u9192\u5c0e\u5e2b\u5408\u6210\u5931\u53bb\u5149\u8292\u7684\u89ba\u9192\u8077\u696d \u795e\u8a71\u6cd5\u8853\u66f8');
    add('afk_legend_codex', '\u55ae\u4eba\u526f\u672c\uff08\u5922\u57df\u93e1\u96e3\u5ea6\uff09\u7684\u738b\u5f88\u5c11\u6389');
    add('afk_aw_myth_lost', '\u55ae\u4eba\u526f\u672c\uff08\u6b21\u5143\u88c2\u7e2b\u96e3\u5ea6\uff09\u7684\u738b\u3001\u6b21\u5143\u88c2\u7e2b\u7684\u591a\u4eba\u526f\u672c\u738b\u6975\u5c11\u6389\uff1b\u4e5f\u53ef\u4ee5\u5728\u89ba\u9192\u5c0e\u5e2b\u7528\u788e\u7247 100 \u7247\u5408\u6210');
    add('afk_myth_codex', '\u55ae\u4eba\u526f\u672c\uff08\u6b21\u5143\u88c2\u7e2b\u96e3\u5ea6\uff09\u7684\u738b\u3001\u6b21\u5143\u88c2\u7e2b\u7684\u591a\u4eba\u526f\u672c\u738b\u5f88\u5c11\u6389');
    ['bk_dark_shadowstun', 'bk_elf_spiritstun'].forEach(function (id) { add(id, '\u55ae\u4eba\u526f\u672c\u7684\u738b\u3001\u6b21\u5143\u88c2\u7e2b\u7684\u591a\u4eba\u526f\u672c\u738b\u4e0d\u5e38\u6389'); });
    Object.keys(DROPS).forEach(function (k) {
      var zs = Object.keys(ZBY).filter(function (zid) { return ZBY[zid].drops === k; }).map(function (zid) { return ZBY[zid].n; });
      if (!zs.length) return;
      DROPS[k].forEach(function (e) { if (DB.items[e[0]] && !/^relic_|^afk_nz_|^bk_/.test(e[0]) ) return; add(e[0], zs.join('\u3001') + '\u7684\u602a' + how(e[1])); });
    });
    Object.keys(by).forEach(function (id) { if (DB.items[id] && !X.acquire[id]) X.acq(id, by[id].join('\uff1b') + '\u3002'); });
  };
  if (document.readyState === 'complete') setTimeout(dexReg, 0); else W.addEventListener('load', dexReg);
  
  try {
    var OM = GET('OBTAINABLE_MISC'), all = [];
    Object.keys(DROPS).forEach(function (k) { all = all.concat(DROPS[k]); }); all = all.concat(BOSS_DROP.dream, BOSS_DROP.rift, BOSS_DROP.all); Object.keys(SPECIAL).forEach(function (k) { all = all.concat(SPECIAL[k]); });
    all.forEach(function (e) { if (OM && DB.items[e[0]] && /^(etc|skillbk|misc)$/.test(DB.items[e[0]].type || '')) OM[e[0]] = true; });
    var MCI = GET('MISC_CAT_ITEMS'); if (MCI && typeof MCI === 'object') ['afk_aw_myth_frag', 'afk_aw_myth_lost', 'afk_myth_codex', 'afk_legend_codex', 'bk_dark_shadowstun', 'bk_elf_spiritstun'].forEach(function (id) { var cat = DB.items[id].type === 'skillbk' ? (MCI.skillbk ? 'skillbk' : null) : (MCI.etc ? 'etc' : null); if (cat && Array.isArray(MCI[cat]) && MCI[cat].indexOf(id) < 0) MCI[cat].push(id); });
  } catch (e) {}

  
  try {
    var SL = GET('SHOP_LISTS');
    if (SL) {
      SL.npc_nz_salin = ['potion_heal', 'potion_strong', 'potion_ult', 'potion_blue', 'potion_haste', 'potion_brave', 'new_item_140', 'new_item_139', 'wpn_5', 'wpn_22', 'candle'];
      SL.npc_nz_tyler = ['scroll_teleport', 'scroll_revive', 'scroll_poly', 'scroll_magicbarrier'];
      SL.npc_nz_kesen = (SL.npc_wino || []).concat(SL.npc_vangil || []);
    }
  } catch (e) {}
  
  
  var renderNpc = function (g) {
    return function (box) {
      if (!box) return; try { if (K && K.css) K.css(); } catch (e) {}
      var info = NPCS[g], p = P(), md = mode(), list = SOLO.filter(function (d) { return d.group === g; });
      var h = '<div class="afk-ax"><p class="ax-lore">' + esc(info[3]) + '</p>'
        + '<div class="ax-h">\u5165\u5834</div>'
        + '<div class="ax-note">\u96e3\u5ea6\u8ddf\u8457\u76ee\u524d\u7684\u4e16\u754c\u6a21\u5f0f\uff1a<b>\u5922\u57df\u93e1</b> \u5165\u5834 1,000 \u9f8d\u947d\uff1b<b>\u6b21\u5143\u88c2\u7e2b</b> \u5165\u5834 500 \u8840\u9f8d\u947d\u3002\u76ee\u524d\uff1a' + (md ? '<b style="color:#fde68a">' + COST[md].n + '</b>' : '<span class="no">\u6c92\u6709\u958b\u555f\u5922\u57df\u93e1\u6216\u6b21\u5143\u88c2\u7e2b</span>') + '</div>'
        + '<div class="ax-note">\u55ae\u4eba\u526f\u672c\uff1a\u53ea\u6709\u4f60\u81ea\u5df1\u9032\u53bb\uff0c\u50ad\u5175\u7559\u5728\u968a\u4f0d\u88e1\u3001\u96e2\u958b\u526f\u672c\u5c31\u56de\u4f86\u3002\u6b7b\u4ea1\u3001\u63db\u5730\u5716\u5c31\u7d50\u675f\u3002\u6bcf\u500b\u526f\u672c\uff08\u6bcf\u5c64\uff09\u6bcf\u5929\u4e00\u6b21\u3002</div>'
        + '<div class="ax-h">\u526f\u672c</div>';
      list.forEach(function (d) {
        var why = soloWhy(d), flow = d.rooms.filter(function (r) { return !r.chance; }).length + ' \u6bb5';
        if (d.group === 'belief' || d.group === 'ruin') flow = '10 \u6ce2 × 30 \u96bb \u2192 ' + esc((DB.mobs[d.finalIds && d.finalIds[0]] || {}).n || '\u738b');
        h += '<div class="ax-row"><div class="ax-main"><div><div class="ax-name">' + esc(d.n) + '</div><div class="ax-desc">' + (d.lv > 1 ? 'Lv' + d.lv + ' \u4ee5\u4e0a\u3000' : '') + flow + (why ? '\u3000<span class="no">' + esc(why) + '</span>' : '') + '</div></div></div>'
          + '<div class="ax-act">' + (d.pick ? d.pick.map(function (x) { return '<button type="button" data-nz-go="' + d.id + '" data-nz-pick="' + x[0] + '"' + (why ? ' disabled' : '') + '>\u6311\u6230' + esc(x[1]) + '</button>'; }).join('') : '<button type="button" data-nz-go="' + d.id + '"' + (why ? ' disabled' : '') + '>\u9032\u5165</button>')
          + '</div></div>';
      });
      box.innerHTML = h + '</div>';
    };
  };
  Object.keys(NPCS).forEach(function (g) {
    var info = NPCS[g], d0 = SOLO.filter(function (d) { return d.group === g; })[0]; if (!d0) return;
    var def = { id: info[0], n: info[1], title: info[2], type: 'quest', classicHide: true, d: info[3] };
    if (L && L.addNpc) L.addNpc(d0.town, def, null); else if (K && K.addNpc) K.addNpc(d0.town, def, null);
    try { var SPR2 = GET('NPC_SPR_FIXED'); if (SPR2 && !SPR2[info[0]] && SPR2.npc_dragon_valakas) SPR2[info[0]] = SPR2.npc_dragon_valakas; } catch (e) {}
    if (K && K.hookNpc) K.hookNpc(info[0], info[1], info[2], renderNpc(g));
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-nz-go]'); if (!b) return;
    e.preventDefault(); enter(b.getAttribute('data-nz-go'), b.getAttribute('data-nz-pick'));
  });

  
  var AW = W.__afkAwaken;
  if (AW && AW.tabs) {
    var cnt = function (id) { try { return questCountId(id); } catch (e) { return 0; } };
    var take = function (id, n) { try { questConsumeId(id, n); return true; } catch (e) { return false; } };
    var books = function (p, tier) { return Object.keys(AW.SK).map(function (k) { return AW.SK[k]; }).filter(function (s) { return s.tier === tier && s.cls === p.cls; }).map(function (s) { return { bk: 'bk_aw_' + s.cls + '_' + s.key, n: s.n }; }).filter(function (b) { return DB.items[b.bk]; }); };
    AW.tabs.push({ id: 'mythbook', label: '\u795e\u8a71\u6cd5\u8853\u66f8', show: function () { return true; }, render: function (p) {
      
      var K = W.__afkNpcKit, ico = function (id) { return K && K.itemIco ? K.itemIco(id) : ''; };
      var row = function (id, name, desc, btn) { return '<div class="ax-row"><div class="ax-main">' + ico(id) + '<div><div class="ax-name">' + name + '</div><div class="ax-desc">' + desc + '</div></div></div><div class="ax-act">' + btn + '</div></div>'; };
      var fr = cnt('afk_aw_myth_frag'), lost = cnt('afk_aw_myth_lost');
      var h = '<div class="ax-h">\u795e\u8a71\u6cd5\u8853\u66f8</div><div class="ax-note">\u788e\u7247\u5408\u6210\u5931\u53bb\u5149\u8292\u7684\u6cd5\u8853\u66f8\uff0c\u518d\u52a0\u4e0a\u6280\u80fd\u79d8\u7b08\u514c\u63db\u81ea\u5df1\u8077\u696d\u7684\u795e\u8a71\u6216\u50b3\u8aaa\u6cd5\u8853\u66f8\u3002\u5b78\u7fd2\u6642\u53e6\u5916\u9700\u8981\u539f\u672c\u7684\u5b78\u7fd2\u6750\u6599\u3002</div>';
      if (K && K.matBar) h += '<div style="margin:6px 0 10px">' + K.matBar(['afk_aw_myth_frag', 'afk_aw_myth_lost', 'afk_myth_codex', 'afk_legend_codex']) + '</div>';
      h += row('afk_aw_myth_lost', esc(DB.items.afk_aw_myth_lost.n), '\u89ba\u9192\u8077\u696d \u795e\u8a71\u6cd5\u8853\u66f8\u788e\u7247 ×100 \u2192 1 \u672c\u3000<span class="ax-req"><span class="' + (fr >= 100 ? 'ok' : 'no') + '">' + fr + '</span>/100</span>',
        '<button type="button" data-aw-x="mbfuse"' + (fr < 100 ? ' disabled' : '') + '>\u5408\u6210 1 \u672c</button>');
      if (!AW.isAw(p)) return h + '<div class="ax-note" style="margin-top:8px">\u89ba\u9192\u4e4b\u5f8c\u624d\u80fd\u514c\u63db\u81ea\u5df1\u8077\u696d\u7684\u6cd5\u8853\u66f8\u3002</div>';
      [['\u795e\u8a71', 'afk_myth_codex'], ['\u50b3\u8aaa', 'afk_legend_codex']].forEach(function (t) {
        var ok = lost >= 10 && cnt(t[1]) >= 1;
        h += '<div class="ax-h" style="margin-top:12px">' + t[0] + '\u6cd5\u8853\u66f8</div><div class="ax-note">\u5931\u53bb\u5149\u8292\u7684\u6cd5\u8853\u66f8 ×10\uff0b' + esc(DB.items[t[1]].n) + ' ×1 \u63db\u4e00\u672c\uff08\u81ea\u5df1\u9078\uff09\u3002</div>';
        books(p, t[0]).forEach(function (b) { h += row(b.bk, esc(b.n), '\u5931\u53bb\u5149\u8292\u7684\u6cd5\u8853\u66f8 <span class="' + (lost >= 10 ? 'ok' : 'no') + '">' + lost + '</span>/10\u3001' + esc(DB.items[t[1]].n) + ' <span class="' + (cnt(t[1]) >= 1 ? 'ok' : 'no') + '">' + cnt(t[1]) + '</span>/1',
          '<button type="button" data-aw-x="mbswap" data-aw-arg="' + b.bk + '|' + t[1] + '"' + (ok ? '' : ' disabled') + '>\u514c\u63db</button>'); });
      });
      return h;
    }, click: function (x, arg) {
      if (x === 'mbfuse') { if (cnt('afk_aw_myth_frag') < 100) return '\u788e\u7247\u4e0d\u8db3 100'; take('afk_aw_myth_frag', 100); give('afk_aw_myth_lost', 1); try { saveGame(); } catch (e) {} return '\u5408\u6210\u4e86 1 \u672c\u5931\u53bb\u5149\u8292\u7684\u89ba\u9192\u8077\u696d \u795e\u8a71\u6cd5\u8853\u66f8\u3002'; }
      if (x === 'mbswap') { var a = String(arg || '').split('|'), bk = a[0], cx = a[1]; if (!DB.items[bk] || !DB.items[cx]) return '\u627e\u4e0d\u5230\u6cd5\u8853\u66f8';
        
        var p9 = P(), tier9 = cx === 'afk_myth_codex' ? '\u795e\u8a71' : cx === 'afk_legend_codex' ? '\u50b3\u8aaa' : null;
        if (!p9 || !AW.isAw(p9) || !tier9 || !books(p9, tier9).some(function (b) { return b.bk === bk; })) return '\u627e\u4e0d\u5230\u6cd5\u8853\u66f8'; if (cnt('afk_aw_myth_lost') < 10 || cnt(cx) < 1) return '\u6750\u6599\u4e0d\u8db3'; take('afk_aw_myth_lost', 10); take(cx, 1); give(bk, 1); try { saveGame(); } catch (e) {} return '\u63db\u5230\u4e86 ' + DB.items[bk].n + '\u3002'; }
    } });
  }

  
  var NZ_CARD = {}, NZ_WHERE = { deos: '\u4fe1\u5ff5\u4e4b\u5854 1 \u6a13', belial: '\u4fe1\u5ff5\u4e4b\u5854 2 \u6a13', isabe: '\u4fe1\u5ff5\u4e4b\u5854 3 \u6a13', lazel: '\u4fe1\u5ff5\u4e4b\u5854 4 \u6a13', klein: '\u7834\u6ec5\u7684\u5947\u5ca9\u5730\u76e3 1 \u6a13', talos: '\u7834\u6ec5\u7684\u5947\u5ca9\u5730\u76e3 2 \u6a13', gorogus: '\u7834\u6ec5\u7684\u5947\u5ca9\u5730\u76e3 3 \u6a13', dektos: '\u7834\u6ec5\u7684\u5947\u5ca9\u5730\u76e3 4 \u6a13',
    leo1: '\u706b\u9f8d\u5de2\u7a74 \u7b2c\u4e00\u5340', leo2: '\u706b\u9f8d\u5de2\u7a74 \u7b2c\u4e8c\u5340', leo3: '\u706b\u9f8d\u5de2\u7a74 \u7b2c\u4e09\u5340', dreamlord: '\u4e2d\u592e\u5bfa\u9662', s_gate: '\u5c4d\u9b42\u5854 \u7b2c\u4e00\u5c64', s_exec: '\u5c4d\u9b42\u5854 \u7b2c\u4e8c\u5c64', s_chaos: '\u5c4d\u9b42\u5854 \u7b2c\u4e09\u5c64', s_mammon: '\u5c4d\u9b42\u5854 \u96b1\u85cf\u623f\u9593\uff0830%\uff09', s_beast: '\u5c4d\u9b42\u5854 \u7b2c\u56db\u5c64', s_andrea: '\u5c4d\u9b42\u5854 \u9802\u7aef', nemesis: '\u53e4\u4ee3\u5175\u5668\u6d85\u9ed8\u897f\u65af\u99d0\u7d2e\u5730\uff08\u8ddf\u5730\u5716\u738b\u4e00\u6a23\u7684\u51fa\u73fe\u898f\u5247\uff09' };
  Object.keys(BOSS).forEach(function (k) { NZ_CARD[BOSS[k][0]] = { id: 'nz_' + k, n: BOSS[k][0], type: 'nz', maps: [], where: NZ_WHERE[k] || '', card: 'assets/bosscard/nz_' + k + '.png', sil: 'assets/bosscard/nz_' + k + '_sil.png' }; });   
  try { if (W.__afkBossCard && W.__afkBossCard.register) W.__afkBossCard.register(Object.keys(NZ_CARD).map(function (n) { return NZ_CARD[n]; })); } catch (e) {}
  if (typeof W.killMob === 'function') {
    var oKillBc = W.killMob;
    W.killMob = function (idx) {
      var m = mobs()[idx], was = !!(m && m._dead), r = oKillBc.apply(this, arguments);
      try { if (m && !was && m._dead && (m._nzBoss || m._nzNem) && NZ_CARD[m.n] && W.__afkBossCardKill) W.__afkBossCardKill(NZ_CARD[m.n], m); } catch (e) {}
      return r;
    };
    try { (0, eval)('killMob = window.killMob'); } catch (e) {}
  }

  
  var wEsc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var wTbl = function (h, rows) { return '<div style="overflow-x:auto"><table class="m-wiki-tbl"><thead><tr>' + h.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; };
  var wCard = function (t, body) { return '<div class="m-wiki-card"><div class="m-wiki-name">' + wEsc(t) + '</div>' + body + '</div>'; };
  var wLi = function (x) { return '<div class="m-wiki-desc" style="margin-top:4px;">\u30fb' + x + '</div>'; };
  var ELE_N = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730', none: '\u7121' };
  var mobN = function (id) { var b = Object.keys(BOSS).filter(function (k) { return k === id; })[0]; if (b) return BOSS[b][0]; var m = DB.mobs[id]; return m ? m.n : id; };
  var itemN = function (id) { var d = DB.items[id]; return d ? d.n : id; };
  var uniq = function (a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); };
  var dropTxt = function (list) { return (list || []).filter(function (e) { return DB.items[e[0]]; }).map(function (e) { return wEsc(itemN(e[0])) + ' ' + e[1] + '%'; }).join('\u3001'); };
  var mapN = function (k) { var t = TOWNS[k]; if (t) return t.n; var m = DB.maps && DB.maps[k]; return (m && m.n) || ({ town_pride: '\u50b2\u6162\u4e4b\u5854', town_giran: '\u5947\u5ca9\u6751', town_oren: '\u6b50\u745e\u6751', town_aden: '\u4e9e\u4e01\u57ce\u93ae', town_witon: '\u5a01\u9813\u6751', town_gludio: '\u53e4\u9b6f\u4e01\u6751' })[k] || k; };
  var wiki = function (H) {
    if (H && typeof H.tbl === 'function') wTbl = H.tbl;
    var h = '<div class="m-wiki-note">\u4f69\u7279\u62c9\u3001\u96ea\u58c1\u71df\u5730\u3001\u57ce\u5821\u5730\u76e3\uff0c\u4ee5\u53ca\u4fe1\u5ff5\u4e4b\u5854\u3001\u7834\u6ec5\u7684\u5947\u5ca9\u5730\u76e3\u3001\u51b0\u4e4b\u5973\u738b\u7684\u5bae\u6bbf\u3001\u4e2d\u592e\u5bfa\u9662\u3001\u706b\u9f8d\u5de2\u7a74\u3001\u5c4d\u9b42\u5854\u516d\u500b\u55ae\u4eba\u526f\u672c\u3002\u5730\u5716\u5f9e\u300c\u79fb\u52d5\u300d\u9078\u55ae\u9078\uff0c\u55ae\u4eba\u526f\u672c\u627e\u5165\u53e3\u7684 NPC\u3002</div>';
    
    var rows = ZONES.map(function (z) {
      var gate = z.gate && z.gate.castle ? '\u8981\u64c1\u6709' + ({ kent: '\u80af\u7279\u57ce', orc_fortress: '\u5996\u9b54\u5821', windwood: '\u98a8\u6728\u57ce' }[z.gate.castle] || z.gate.castle) : '';
      return [wEsc(z.n), z.cat === 'dungeon' ? '\u5730\u76e3' : '\u91ce\u5916', 'Lv' + z.lv, z.weak ? '\u5f31' + (ELE_N[z.weak] || z.weak) : '\u2014', wEsc(uniq(z.mobs.map(mobN)).join('\u3001')), gate ? '<b>' + gate + '</b>' : '\u2014'];   
    });
    h += wCard('\u5730\u5716\u4e00\u89bd', wTbl(['\u5730\u5716', '\u985e\u578b', '\u602a\u7269\u7b49\u7d1a', '\u5f31\u9ede', '\u602a\u7269', '\u9032\u5165\u689d\u4ef6'], rows) + wLi('\u57ce\u5821\u5730\u76e3\u6c92\u6709\u6642\u6578\u9650\u5236\uff0c\u8981\u64c1\u6709\u90a3\u5ea7\u57ce\u624d\u80fd\u9032\u53bb\u3002') + wLi('\u300c\u5c01\u5370\u7684\u6d85\u9ed8\u897f\u65af\u300d\u5728\u53e4\u4ee3\u5175\u5668\u6d85\u9ed8\u897f\u65af\u99d0\u7d2e\u5730\uff1a\u6253\u5012 300 \u96bb\u4e00\u822c\u602a\u51fa\u73fe\uff1b\u7d2f\u8a08 3,000 \u96bb\u4ee5\u5f8c\u6539\u6210\u6bcf 100 \u96bb 1%\u3002'));
    
    h += wCard('\u6751\u838a', wTbl(['\u6751\u838a', 'NPC'], Object.keys(TOWNS).map(function (k) { var t = TOWNS[k]; return [wEsc(t.n), wEsc((t.npcs || []).map(function (n) { return n.n + (n.title ? '\uff08' + n.title + '\uff09' : ''); }).join('\u3001'))]; })));
    
    h += wCard('\u55ae\u4eba\u526f\u672c\uff1a\u5171\u901a\u898f\u5247', [
      '\u96e3\u5ea6\u8ddf\u8457\u76ee\u524d\u7684\u4e16\u754c\u6a21\u5f0f\uff1a<b>\u5922\u57df\u93e1</b>\u5165\u5834 ' + COST.dream.amt.toLocaleString() + ' \u9f8d\u947d\u3001<b>\u6b21\u5143\u88c2\u7e2b</b>\u5165\u5834 ' + COST.rift.amt.toLocaleString() + ' \u8840\u9f8d\u947d\uff1b\u5169\u7a2e\u90fd\u6c92\u958b\u5c31\u4e0d\u80fd\u9032\u3002',
      '\u6bcf\u500b\u526f\u672c\u6bcf\u5929\u4e00\u6b21\uff1b\u4fe1\u5ff5\u4e4b\u5854\u3001\u7834\u6ec5\u7684\u5947\u5ca9\u5730\u76e3\u662f\u6bcf\u4e00\u5c64\u5404\u4e00\u6b21\u3002',
      '\u50ad\u5175\u4e0d\u7528\u89e3\u6563\uff1a\u9032\u526f\u672c\u6642\u7559\u5728\u968a\u4f0d\u88e1\u3001\u66ab\u6642\u4e0d\u51fa\u5834\uff0c\u96e2\u958b\u526f\u672c\u5c31\u56de\u4f86\u3002'
    ].map(wLi).join(''));
    
    var groups = {}; SOLO.forEach(function (d) { (groups[d.group] = groups[d.group] || []).push(d); });
    Object.keys(NPCS).forEach(function (g) {
      var info = NPCS[g], list = groups[g] || []; if (!list.length) return;
      var body = wLi('\u5165\u53e3\uff1a' + wEsc(mapN(list[0].town)) + '\u7684\u300c' + wEsc(info[1]) + '\u300d\u3002') + wLi(wEsc(info[3]));
      var r2 = [];
      list.forEach(function (d) {
        var rooms = d.rooms || [], bosses = [];
        rooms.forEach(function (rm) { (rm.boss || []).forEach(function (b) { bosses.push(BOSS[b] ? BOSS[b][0] : mobN(b)); }); });
        var fin = (d.final || []).map(function (b) { return BOSS[b] ? BOSS[b][0] : mobN(b); }).concat((d.finalRand || []).length ? [(d.finalRand || []).map(mobN).join('\uff0f') + '\uff08\u4e09\u9078\u4e00\uff09'] : []).concat((d.pick || []).length ? [d.pick.map(function (x) { return x[1]; }).join('\u6216') + '\uff08\u9032\u53bb\u5f8c\u4e8c\u9078\u4e00\uff09'] : []);
        var mobsAll = uniq([].concat.apply([], rooms.map(function (rm) { return rm.mobs || []; })).map(mobN));
        r2.push([wEsc(d.n), rooms.length + (d.group === 'belief' || d.group === 'ruin' ? ' \u6ce2\uff08\u6bcf\u6ce2 ' + (rooms[0] && rooms[0].k) + ' \u96bb\uff09' : ' \u5340'), wEsc(mobsAll.join('\u3001')), wEsc(bosses.concat(fin).join('\u3001'))]);
      });
      body += wTbl(['\u526f\u672c', '\u9032\u5ea6', '\u602a\u7269', '\u738b'], r2);
      h += wCard(info[2], body);
    });
    
    var eq = Object.keys(NEWI).filter(function (id) { var d = DB.items[id]; return d && /^(wpn|arm|acc)$/.test(d.type); });
    h += wCard('\u65b0\u88dd\u5099\u8207\u907a\u7269', '<div class="m-wiki-desc">' + uniq(eq.map(function (id) { return wEsc(DB.items[id].n); })).join('\u3001') + '</div>' + wLi('\u80fd\u529b\u8acb\u770b\u7269\u54c1\u8aaa\u660e\u3002'));
    return h;
  };

  W.__afkNewZones = { gateWhy: gateWhy, soloWhy: soloWhy, leave: leave, wiki: wiki, NZ_CARD: NZ_CARD, ZONES: ZONES, ZBY: ZBY, TOWNS: TOWNS, SOLO: SOLO, SBY: SBY, DROPS: DROPS, BOSS_DROP: BOSS_DROP, BID: BID, clone: clone, sandOpen: sandOpen, mode: mode, enter: enter, run: function () { return run; }, nemRec: nemRec,
    
    exped: {
      check: function (id, md) { var d = SBY[id]; if (!d) return '\u672a\u77e5\u526f\u672c'; var m = mode(); if (m !== md) return md === 'rift' ? '\u9700\u8981\u958b\u555f\u6b21\u5143\u88c2\u7e2b\u6a21\u5f0f' : '\u9700\u8981\u958b\u555f\u5922\u57df\u93e1\u6a21\u5f0f\uff08\u4e0d\u662f\u6b21\u5143\u88c2\u7e2b\uff09'; return soloWhy(d, !/^afk_solo_/.test(String(cur() || ''))); },
      enter: function (id) { var d = SBY[id]; enter(id, d && d.pick ? d.pick[0][0] : null); },
      clears: function (id) { var p = P(); return p ? N(((nzRec(p).clears) || {})[id]) : 0; },
      growthCheckpoint: function () { if (!run) return null; var c = {}; Object.keys(run).forEach(function (k) { if (k !== 'D') c[k] = run[k]; }); return JSON.parse(JSON.stringify(c)); },
      growthRestore: function (q) { if (!q) { run = null; uniShow(); return; } var d = SBY[q.id]; if (!d || cur() !== d.map) throw Error('\u55ae\u4eba\u526f\u672c\u9032\u5ea6\u4e0d\u76f8\u5bb9\uff0c\u8acb\u7d50\u675f\u672c\u8f2a'); run = JSON.parse(JSON.stringify(q)); run.D = d; uniShow(); },
      run: function () { return run; }
    }, holds: holds };
})();

}catch(e){try{console.error("[pack] afk-newzones.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items || typeof TRIAL_Q === 'undefined') { console.warn('[AFK-questhub] \u7f3a\u5c11\u4efb\u52d9\u7cfb\u7d71\uff0c\u7565\u904e'); return; }
  var NPC = 'npc_afk_storyteller', NPC_N = '\u7121\u540d\u7684\u8aaa\u66f8\u4eba', NPC_TOWN = 'town_sherine', NOVICE = 'npc_afk_novice', RR = 'afkQuestHubRR';
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { try { return typeof questCls === 'function' ? questCls(p) : p.cls; } catch (e) { return p && p.cls; } };
  var st = function (p, k) { return (p && p.trialQ && p.trialQ[k]) || 0; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var N = function (v) { v = Number(v); return isFinite(v) ? v : 0; };
  var have = function (id) { try { return typeof questCountId === 'function' ? questCountId(id) : 0; } catch (e) { return 0; } };
  var itemN = function (id) { var d = DB.items[id]; return d && d.n ? d.n : id; };
  var mapN = function (id) { try { return (typeof mapDisplayName === 'function' && mapDisplayName(id)) || ''; } catch (e) { return ''; } };

  
  var townOfNpc = null;
  var npcTown = function (name) {
    if (!townOfNpc) {
      townOfNpc = {};
      Object.keys(DB.towns || {}).forEach(function (t) { var T = DB.towns[t], tn = T.n || T.name || t; (T.npcs || []).forEach(function (n) { if (n && n.n && !townOfNpc[n.n]) townOfNpc[n.n] = tn; }); });
    }
    return townOfNpc[name] || '';
  };
  var who = function (name) { var t = npcTown(name); return t ? t + ' ' + name : name; };

  
  var mobMaps = null;
  var EXTRA_MAP_N = { oblivion_island: '\u907a\u5fd8\u4e4b\u5cf6' };   
  var buildMobMaps = function () {
    mobMaps = {};
    Object.keys(DB.maps || {}).forEach(function (m) {
      var L = DB.maps[m]; if (!Array.isArray(L) || /^afk_|^town_/.test(m)) return;
      var t = mapN(m) || EXTRA_MAP_N[m]; if (!t || t === m) return;
      L.forEach(function (x) { var d = DB.mobs[x]; if (!d || !d.n) return; var a = (mobMaps[d.n] = mobMaps[d.n] || []); if (a.indexOf(t) < 0) a.push(t); });
    });
  };
  var whereCache = {};
  var whereOfItem = function (id) {
    if (whereCache[id]) return whereCache[id];
    if (!mobMaps) buildMobMaps();
    var mobs = [], maps = [];
    try {
      
      var tabs = []; try { tabs.push(MOB_DROPS); } catch (e) {} try { tabs.push(DRAGON_DROPS); } catch (e) {} try { tabs.push(WARRIOR_DROPS); } catch (e) {}
      var hit = {};
      tabs.forEach(function (T) { if (!T || typeof T !== 'object') return; Object.keys(T).forEach(function (mn) { if (!hit[mn] && Array.isArray(T[mn]) && T[mn].some(function (x) { return x && x[0] === id; })) hit[mn] = 1; }); });
      Object.keys(hit).forEach(function (mn) {
        var ms = mobMaps[mn]; if (!ms || !ms.length) return;
        if (mobs.length < 4) mobs.push(mn);
        ms.forEach(function (t) { if (maps.length < 3 && maps.indexOf(t) < 0) maps.push(t); });
      });
    } catch (e) {}
    return (whereCache[id] = { map: maps.join('\u3001'), mobs: mobs });
  };

  
  var gateWhy = function (key, p) {
    var L = W.__afkQGates || [];
    for (var i = 0; i < L.length; i++) { var r = ''; try { r = L[i](key, p) || ''; } catch (e) {} if (r) return r; }
    return '';
  };
  var splitGiver = function (s) { var m = /^(.*?)\u30fb\u63a5\u53d6\uff1a(.*)$/.exec(String(s || '')); return m ? { map: m[1], giver: m[2] } : { map: String(s || ''), giver: '' }; };

  
  
  var tqChapter = function (p, key, o) {
    var c = TRIAL_Q[key]; if (!c) return null;
    var s = st(p, key), reqs = c.reqs || [], ok = reqs.every(function (r) { return have(r[0]) >= r[1]; });
    var why = '';
    if (s === 0) { why = gateWhy(key, p); }
    var state = s === 2 ? 'done' : s === 1 ? (ok ? 'ready' : 'active') : (o.prevOk === false ? 'lock' : N(p.lv) < c.lv ? 'lv' : why ? 'gate' : 'new');
    return {
      kind: 'tq', key: key, lv: c.lv, title: o.title, map: o.map || '', mobs: o.mobs || [], giver: o.giver || who(c.npc), story: o.story || '', why: why,
      s: state, prog: reqs.map(function (r) { return { n: itemN(r[0]), h: Math.min(have(r[0]), r[1]), need: r[1] }; }),
      rw: (c.rewards || []).map(itemN).concat(o.extra || []), prevTitle: o.prevTitle || ''
    };
  };
  var seqLine = function (p, list) {   
    var out = [];
    list.forEach(function (o, i) {
      o.prevOk = i === 0 ? true : st(p, list[i - 1].key) === 2;
      o.prevTitle = i ? list[i - 1].title : '';
      var c = tqChapter(p, o.key, o); if (c) out.push(c);
    });
    return out;
  };

  
  var TRIAL_T = { 15: '\u7b2c\u4e00\u500b\u8a66\u7149', 30: '\u7b2c\u4e8c\u500b\u8a66\u7149', 45: '\u7b2c\u4e09\u500b\u8a66\u7149' };
  var coreTrials = function (p) {
    var qc = QC(p), keys = Object.keys(TRIAL_Q).filter(function (k) { var c = TRIAL_Q[k]; return c && c.cls === qc && /^[a-z]+(15|30|45)$/.test(k) && !c.afkLore; });
    keys.sort(function (a, b) { return TRIAL_Q[a].lv - TRIAL_Q[b].lv; });
    var ch = keys.map(function (k) {
      var c = TRIAL_Q[k], per = (c.reqs || []).map(function (r) { var w = whereOfItem(r[0]); return { n: itemN(r[0]), map: w.map, mobs: w.mobs.slice(0, 2) }; });
      var x = tqChapter(p, k, { title: c.lv + ' \u7d1a\u8a66\u7149', prevOk: true }); if (x) x.per = per; return x;
    }).filter(Boolean);
    var c50 = typeof TRIAL_50_CFG !== 'undefined' && TRIAL_50_CFG[qc];
    if (c50) {
      var s50 = N(p.trialStage), nS = c50.stages.length, stg = s50 >= 1 && s50 <= nS ? c50.stages[s50 - 1] : null;
      var state = s50 >= nS + 2 ? 'done' : N(p.lv) < 50 ? 'lv' : s50 === 0 ? 'new' : 'active';
      var prog = [], map = '', mobs = [], btn = '';
      if (stg) { var hv = have(stg.id); prog.push({ n: stg.nm, h: Math.min(hv, stg.cnt), need: stg.cnt }); map = stg.hint || ''; if (hv >= stg.cnt) { state = 'ready'; btn = 'turn'; } }
      else if (s50 === nS + 1) { var need = c50.exMatCnt || 1, hx = have(c50.exMat), w = whereOfItem(c50.exMat); prog.push({ n: c50.exMatNm, h: Math.min(hx, need), need: need }); map = w.map ? w.map + '\uff08\u9b54\u65cf\u795e\u6bbf\u5df2\u958b\u653e\uff09' : '\u9b54\u65cf\u795e\u6bbf'; mobs = w.mobs; if (hx >= need) { state = 'ready'; btn = 'done'; } }
      else if (s50 === 0) map = c50.stages.map(function (x) { return x.nm + '\uff1a' + (x.hint || ''); }).join('\uff1b') + '\uff1b\u6700\u5f8c\u4ea4 ' + c50.exMatNm;
      ch.push({ kind: 't50', key: 't50', lv: 50, title: '50 \u7d1a\u8a66\u7149' + (stg ? '\uff08\u7b2c ' + s50 + '\uff0f' + nS + ' \u968e\u6bb5\uff09' : s50 === nS + 1 ? '\uff08\u6700\u7d42\u514c\u63db\uff09' : ''), map: map, mobs: mobs, giver: who(c50.npc), s: state, prog: prog,
        rw: (c50.rewards || []).map(function (r) { return r.nm; }), btn: btn, note: '\u5b8c\u6210\u5f8c\u9b54\u65cf\u795e\u6bbf\u6c38\u4e45\u958b\u653e\u3002' });
    }
    return ch;
  };
  var sagaLine = function (p) {
    var S = W.AFK_CLASS_SAGA, qc = QC(p); if (!S || !S.saga || !S.saga[qc]) return null;
    var s = S.saga[qc];
    
    var sc = function (i) { return i === 5 ? [itemN('scroll_weapon_b') + ' ×2', itemN('scroll_armor_b') + ' ×2'] : [itemN(i % 2 === 0 ? 'scroll_armor_b' : 'scroll_weapon_b') + ' ×1']; };
    var list = (S.chapters || []).filter(function (c) { return c.cls === qc; }).map(function (c, i) { return { key: c.key, title: c.title, map: c.map, mobs: c.mobs || [], giver: s.town + ' ' + s.hostN, story: c.story, extra: ['\u7d93\u9a57'].concat(sc(i)) }; });
    return { name: '\u8077\u696d\u5287\u60c5\u300c' + s.arc + '\u300d', ch: seqLine(p, list) };
  };
  var adenLine = function (p) {
    var A = W.AFK_ADEN_QUESTS; if (!A || !A.quests) return [];
    return seqLine(p, A.quests.map(function (q) { return { key: A.keyOf(q, p), title: q.title, map: q.map, mobs: q.mobs || [], giver: '\u4e9e\u4e01 \u8fd1\u885b\u968a\u9577 \u96f7\u6b50', story: q.story, extra: (q.scrolls || []).map(function (x) { return itemN(x[0]) + ' ×' + x[1]; }) }; }));
  };
  var loreLine = function (p, id) {
    var L = W.__afkLore, line = L && L.lines && L.lines[id]; if (!line) return [];
    var qc = QC(p);
    return seqLine(p, line.chapters.map(function (c, i) {
      var sg = splitGiver(c.map), mobs = [];
      (c.reqs || []).forEach(function (r) { (r.mobs || []).forEach(function (m) { if (mobs.indexOf(m) < 0) mobs.push(m); }); });
      
      var extra = (c.first || []).map(function (f) { return (f[0] === 'gold' ? '\u91d1\u5e63' : itemN(f[0])) + ' ×' + Number(f[1]).toLocaleString(); });
      if (c.dia) extra.push('\u9f8d\u4e4b\u947d\u77f3 ×' + c.dia);
      return { key: L.keyOf(line, i, qc), title: c.title, map: sg.map, mobs: mobs, giver: sg.giver || who(line.hostN), story: c.story, extra: extra };
    }));
  };

  
  
  var recRow = function (p, name) { var DR = W.__afkDimRift, x = DR && (DR.RECOVER || []).filter(function (r) { return r[0] === name; })[0]; try { return x ? N(x[1](p)) : 0; } catch (e) { return 0; } };
  var recTotal = function (p) { var DR = W.__afkDimRift; if (!DR) return { v: 0, cap: 40 }; var cap = 40 + (W.__afkHorn && W.__afkHorn.lv(p) >= 4 ? 5 : 0), v = 0; (DR.RECOVER || []).forEach(function (r) { if (r[0] === 'test') return; try { v += N(r[1](p)); } catch (e) {} }); return { v: Math.min(cap, v), raw: v, cap: cap }; };
  var yes = function (n, ok) { return { n: n, h: ok ? 1 : 0, need: 1 }; };
  var recoverLine = function (p) {
    var DR = W.__afkDimRift; if (!DR) return [];
    var r = (p && p.afkDimRift) || {}, x = p && p.afkExped && typeof p.afkExped === 'object' ? p.afkExped : {}, why = '';
    try { why = DR.canOpen(p) || ''; } catch (e) {}
    var horn = W.__afkHorn ? N(W.__afkHorn.lv(p)) : 0, tot = recTotal(p), sh = '\u5e2d\u7433\u795e\u6bbf';
    var steps = [
      { title: '\u8e0f\u9032\u6b21\u5143\u88c2\u7e2b', done: !why && !!(r.ever || r.on), map: sh + '\uff1a\u5411\u5e2d\u7433\u7948\u79b1\u300c\u8e0f\u9032\u6b21\u5143\u88c2\u7e2b\u300d',
        prog: [yes('\u4e8c\u6b21\u8f49\u751f', N(p.rebirth) >= 2), yes('\u6253\u8d0f\u7d42\u7109\u7b2c\u4e09\u968e\u5c64', !!(p.afkFinalTier && p.afkFinalTier.t3 === 'win')), yes('\u8e0f\u9032\u904e\u6b21\u5143\u88c2\u7e2b', !!(r.ever || r.on))],
      },
      { title: '\u53d6\u56de\u7e41\u661f\u4e4b\u529b ×3\uff0815%\uff09', done: recRow(p, '\u53d6\u56de\u7e41\u661f\u4e4b\u529b') >= 15, map: sh + ' \u55ac\u65af\u9054\uff1a\u661f\u9014\u9060\u5f81\u300c\u6b21\u5143\u88c2\u7e2b\u300d\u4e16\u754c\uff08\u6bcf\u5929 1 \u6b21\uff09',
        prog: [{ n: '\u901a\u95dc\u6b21\u6578', h: Math.min(3, N(r.stars)), need: 3 }] },
      { title: '\u6b21\u5143\u63a2\u96aa\u8005\uff085%\uff09', done: recRow(p, '\u6b21\u5143\u63a2\u96aa\u8005') > 0, map: sh + ' \u88c2\u7e2b\u4e4b\u9580\u5347\u968e',
        prog: [yes('\u9060\u5f81\u4f4d\u968e\u300c\u4e0a\u4f4d\u8005\u300d', N(x.rank) >= 4), { n: '\u9060\u5f81\u9ede\u6578', h: Math.min(N(x.pts), 1000), need: 1000 }] },
      { title: '\u9060\u5f81\u661f\u9014\u8005\uff085%\uff09', done: recRow(p, '\u9060\u5f81\u661f\u9014\u8005') > 0, map: sh + ' \u88c2\u7e2b\u4e4b\u9580\uff1a\u518d\u5347\u4e00\u968e',
        prog: [{ n: '\u88c2\u7e2b\u9ede\u6578', h: Math.min(N(r.pts), 100), need: 100 }] },
      { title: '\u7e54\u7fbd\u624b\u74b0\uff085%\uff09', done: recRow(p, '\u7e54\u7fbd\u624b\u74b0') > 0, map: sh + ' \u8d6b\u83f2\uff1a\u516d\u7a2e\u624b\u74b0\u5404\u4e00\u500b 3 \u968e\u5408\u6210\uff0c\u8981\u88dd\u8457',
        prog: [] },
      { title: '\u4e4b\u9b42\u61b6\u8d77\uff0b\u592a\u967d\u795e\u51f1\u5e03\u5229\uff085%\uff09', done: recRow(p, '\u4e4b\u9b42\u61b6\u8d77\uff0b\u592a\u967d\u795e\u51f1\u5e03\u5229') > 0, map: '\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300c\u4e4b\u9b42\u61b6\u8d77\u300d\uff0b\u8056\u7532\u87f2 Lv100 \u627e\u8389\u5a1c\u63db\u51f1\u5e03\u5229',
        prog: [yes('\u4e4b\u9b42\u61b6\u8d77', !!r.soulMem), yes('\u592a\u967d\u795e\u51f1\u5e03\u5229\uff08\u88dd\u8457\uff09', !!r.khepri)] },
      { title: '\u963f\u7d0d\u91d1\u7684\u865f\u89d2 4 \u7d1a\uff085%\uff0c\u4e0a\u9650 +5%\uff09', done: horn >= 4, map: '\u6253\u5012\u963f\u7d0d\u91d1\u7b2c 5 \u5f62\u614b\u62ff\u865f\u89d2\uff0c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u5f37\u5316',
        prog: [{ n: '\u865f\u89d2\u7b49\u7d1a', h: Math.min(horn, 4), need: 4 }] },
      { title: '\u53d6\u56de\u5230\u4e0a\u9650 45%', done: tot.cap >= 45 && tot.v >= 45, map: '\u4efb\u9078\u4e00\u9805\uff1a\u6b21\u5143\u624b\u74b0 10%\u3001\u9b44\u5370\u3001\u5e87\u8b77\u8005\u4e4b\u6212\u3001\u5360\u661f\u8005\u2026\uff08\u898b\u5c0f\u767e\u79d1\u300c\u6b21\u5143\u88c2\u7e2b\u300d\uff09',
        prog: [{ n: '\u53d6\u56de\u529b\u91cf', h: tot.v, need: 45 }] }
    ];
    var cur = -1;
    return steps.map(function (o, i) {
      var s = o.done ? 'done' : 'todo';
      if (!o.done && cur < 0 && (i === 0 || steps[0].done)) { cur = i; s = 'active'; }
      if (!o.done && i > 0 && !steps[0].done) s = 'gate';
      return { kind: 'goal', key: 'rec' + i, lv: 1, title: '\u7b2c ' + (i + 1) + ' \u6b65\uff1a' + o.title, map: o.map, mobs: [], giver: '', s: s, prog: o.prog, rw: [], note: o.note || '',
        why: s === 'gate' ? '\u5148\u5b8c\u6210\u7b2c 1 \u6b65\uff1a' + (why || '\u8e0f\u9032\u6b21\u5143\u88c2\u7e2b') + (why ? '' : '\u3002') : '' };
    });
  };

  
  var LINES = [
    { id: 'novice', icon: '\ud83c\udf31', name: '\u65b0\u624b\u4efb\u52d9', range: 'Lv1\uff5e50', about: '\u525b\u51fa\u767c\u7684\u7b2c\u4e00\u4ef6\u4e8b\uff1a\u5728\u8aaa\u8a71\u4e4b\u5cf6\u627e\u65b0\u624b\u6307\u5c0e\u54e1 \u8389\u5a1c\uff0c\u6253 30 \u96bb\u602a\u63db\u4e00\u628a\u8077\u696d\u6b66\u5668\u3002' },
    { id: 'trial', icon: '\u2694\ufe0f', name: '\u8077\u696d\u8a66\u7149', range: 'Lv15\uff5e50', about: '\u6bcf\u500b\u8077\u696d\u7684\u5c0e\u5e2b\u5404\u7d66\u56db\u6b21\u8a66\u7149\uff0c\u904e\u95dc\u62ff\u8077\u696d\u88dd\u5099\u8207\u6280\u80fd\u66f8\uff1b50 \u7d1a\u8a66\u7149\u901a\u904e\u5f8c\u9b54\u65cf\u795e\u6bbf\u958b\u653e\u3002' },
    { id: 'redlion', icon: '\ud83e\udd81', name: '\u4e3b\u7dda\u300c\u7d05\u7345\u4e4b\u8a93\u300d', range: 'Lv10\uff5e55', about: '\u4e9e\u4e01\u738b\u65cf\u6700\u5f8c\u7684\u8840\u8108\u8207\u7d05\u7345\u9a0e\u58eb\u5718\u7684\u6545\u4e8b\uff0c\u5f9e\u8aaa\u8a71\u4e4b\u5cf6\u4e00\u8def\u8ffd\u5230\u50b2\u6162\u4e4b\u5854\u7684\u53cd\u738b\u80af\u6069\u3002' },
    { id: 'hardin', icon: '\ud83d\udcd8', name: '\u652f\u7dda\u300c\u77e5\u8b58\u8207\u80cc\u53db\u300d', range: 'Lv20\uff5e70', about: '\u5927\u9b54\u6cd5\u5e2b\u54c8\u6c40\u7684\u5f1f\u5b50\u5011\u5728\u8aaa\u8a71\u4e4b\u5cf6\u8207\u8c61\u7259\u5854\u4e4b\u9593\u7559\u4e0b\u7684\u7955\u5bc6\uff0c\u6700\u5f8c\u9032\u5165\u54c8\u6c40\u7684\u6642\u7a7a\u3002' },
    { id: 'saga', icon: '\ud83d\udde1\ufe0f', name: '\u8077\u696d\u5287\u60c5', range: 'Lv55\uff5e80', about: '\u63a5\u5728\u8077\u696d\u8a66\u7149\u4e4b\u5f8c\uff0c\u5404\u8077\u696d\u81ea\u5df1\u7684\u516d\u7ae0\u6545\u4e8b\uff1b\u6700\u5f8c\u4e00\u7ae0\u7d66\u50b3\u627f\u8170\u5e36\u8207\u50b3\u627f\u6b66\u5668\u3002' },
    { id: 'aden', icon: '\ud83c\udff0', name: '\u300c\u4e9e\u4e01\u7684\u9670\u5f71\u300d', range: 'Lv55\uff5e80', about: '\u53cd\u738b\u80af\u6069\u88ab\u9010\u51fa\u4e9e\u4e01\u5f8c\u6697\u4e2d\u7d50\u76df\uff0c\u8fd1\u885b\u968a\u9577\u96f7\u6b50\u8981\u4f60\u8ffd\u67e5\uff1b\u5168\u5957\u4e9e\u4e01\u8fd1\u885b\u88dd\u5099\u3002' },
    { id: 'halpas', icon: '\ud83d\udc09', name: '\u7d42\u7ae0\u300c\u95c7\u9f8d\u7684\u4f4e\u8a9e\u300d', range: 'Lv85\uff5e100', about: '\u5149\u9f8d\u5967\u62c9\u5947\u91cc\u4e9e\u8ffd\u67e5\u95c7\u9f8d\u54c8\u723e\u5df4\u65af\u7684\u5fa9\u6d3b\uff0c\u6700\u5f8c\u5728\u6642\u7a7a\u88c2\u75d5\u7684\u95c7\u9f8d\u4e4b\u5de2\u6c7a\u6230\u3002' },
    { id: 'dreamq', icon: '\ud83c\udf19', name: '\u300c\u6c34\u9762\u4e0b\u7684\u8b49\u8a5e\u300d', range: '\u7d42\u7109\u4e4b\u5f8c', about: '\u5e2d\u7433\u5922\u57df\u93e1\u4e16\u754c\u3001\u6311\u6230\u904e\u7d42\u7109\u7b2c\u4e00\u968e\u5c64\u624d\u958b\u59cb\uff1a\u6b7b\u4ea1\u4e4b\u6d77\u7684\u771f\u76f8\uff0c\u4e03\u500b NPC \u5404\u8b1b\u4e00\u6bb5\u3002' },
    { id: 'riftq', icon: '\ud83c\udf00', name: '\u300c\u541e\u566c\u5929\u7a7a\u7684\u5149\u300d', range: '\u4e8c\u8f49\u4e4b\u5f8c', about: '\u4e8c\u6b21\u8f49\u751f\u3001\u6253\u8d0f\u7d42\u7109\u7b2c\u4e09\u968e\u5c64\u3001\u9032\u904e\u6b21\u5143\u88c2\u7e2b\u624d\u958b\u59cb\uff1a\u5929\u4e0a\u90a3\u9053\u5149\u7a76\u7adf\u662f\u4ec0\u9ebc\u3002' },
    { id: 'evaq', icon: '\ud83d\udca7', name: '\u300c\u4f0a\u5a03\u7684\u6c34\u300d', range: '\u4e8c\u8f49\u4e4b\u5f8c', about: '\u63a5\u5728\u300c\u541e\u566c\u5929\u7a7a\u7684\u5149\u300d\u7b2c 3 \u7ae0\u4e4b\u5f8c\uff0c\u6d77\u97f3\u7684\u7409\u7c73\u57c3\u723e\u8b1b\u4f0a\u5a03\u5973\u795e\u81ea\u5df1\u7684\u6545\u4e8b\u3002' },
    { id: 'recover', icon: '\ud83d\udcaa', name: '\u53d6\u56de\u529b\u91cf\u4e4b\u8def', range: '\u4e8c\u8f49\u4e4b\u5f8c', about: '\u88c2\u7e2b\u88e1\u9762\u677f\u53ea\u5269 50%\uff0c\u7167\u9019\u5e7e\u6b65\u53d6\u56de\uff08\u4e0a\u9650 40%\uff0c\u865f\u89d2 4 \u7d1a\u5f8c 45%\uff09\u3002\u505a\u5230\u81ea\u52d5\u6253\u52fe\uff0c\u53ef\u8df3\u8457\u505a\u3002' },
    { id: 'road', icon: '\u2728', name: '\u89ba\u9192\u4e4b\u8def', range: 'Lv15\uff5e80', about: '\u89ba\u9192\u8077\u696d\u5c08\u5c6c\u7684\u4e94\u7ae0\uff0c\u5f15\u8def\u4eba\u7ad9\u5728\u672c\u8077\u8a66\u7149\u5c0e\u5e2b\u65c1\u908a\u3002' }
  ];
  var chaptersOf = function (p, id) {
    if (id === 'trial') return coreTrials(p);
    if (id === 'saga') { var s = sagaLine(p); return s ? s.ch : []; }
    if (id === 'aden') return adenLine(p);
    if (id === 'recover') return recoverLine(p);
    if (id === 'novice' || id === 'road') return null;   
    return loreLine(p, id);
  };
  var lineName = function (p, d) { if (d.id === 'saga') { var s = sagaLine(p); return s ? s.name : d.name; } return d.name; };
  var visibleLine = function (p, d) {
    if (d.id === 'novice') return !!W.__afkQuestWeapon && !p.classicMode;
    if (d.id === 'road') { var A = W.__afkAwaken; return !!(W.__afkAwakenRoad && A && A.CLS && A.CLS[p.cls]); }
    if (d.id === 'saga') return !!sagaLine(p);
    if (d.id === 'trial' || d.id === 'aden') return true;
    if (d.id === 'recover') return !!W.__afkDimRift && !p.classicMode && N(p.rebirth) >= 2;
    var L = W.__afkLore; if (!(L && L.lines && L.lines[d.id])) return false;
    if (p.classicMode && /^(dreamq|riftq|evaq)$/.test(d.id)) return false;
    return true;
  };
  
  var novChapter = function (p) {
    var Q = W.__afkQuestWeapon; if (!Q || p.classicMode) return null;
    var q = p.afkNovQ || {}, s0 = N(q.st), k = N(q.kills), max = Q.ACCEPT_MAX || 50, need = Q.KILLS || 30;
    if (s0 === 2 || (s0 === 0 && N(p.lv) > max)) return null;
    return { kind: 'nov', key: 'nov', lv: 1, title: '\u65b0\u624b\u4efb\u52d9', map: '\u6253\u5012 ' + need + ' \u96bb\u602a\u7269\uff0c\u54ea\u88e1\u7684\u90fd\u53ef\u4ee5', mobs: [], giver: '\u8aaa\u8a71\u4e4b\u5cf6 \u65b0\u624b\u6307\u5c0e\u54e1 \u8389\u5a1c', s: s0 === 1 ? (k >= need ? 'ready' : 'active') : 'new',
      prog: s0 === 1 ? [{ n: '\u6253\u5012\u602a\u7269', h: Math.min(k, need), need: need }] : [], rw: [itemN(Q.idOf(40, Q.wpnCls(p))) + ' +' + (Q.EN || 7)], line: '\u65b0\u624b\u4efb\u52d9', li: 0 };
  };
  
  var roadChapter = function (p) {
    var R = W.__afkAwakenRoad, A = W.__afkAwaken; if (!R || !A || !A.CLS || !A.CLS[p.cls] || !R.ROAD[p.cls]) return null;
    var q = p.awkRoad && p.awkRoad.cls === p.cls && Array.isArray(p.awkRoad.s) ? p.awkRoad : { cls: p.cls, s: [0, 0, 0, 0, 0], k: 0, i: 0, b: {} };
    var i = R.cur(q); if (i >= 5) return null;
    var g = R.ROAD[p.cls].guide, s0 = q.s[i], ok = false; try { ok = s0 === 1 && R.ready(p, q, i); } catch (e) {}
    return { kind: 'road', key: 'road' + i, lv: R.LV[i], title: '\u89ba\u9192\u4e4b\u8def \u7b2c ' + (i + 1) + ' \u7ae0\u300c' + R.CH_N[i] + '\u300d', map: '', mobs: [], giver: mapN(g.town) + ' ' + g.n, prog: [], rw: [],
      s: s0 === 1 ? (ok ? 'ready' : 'active') : N(p.lv) < R.LV[i] ? 'lv' : 'new', note: '\u8a73\u7d30\u548c\u6309\u9215\u5728\u4e0b\u9762\u7684\u300c\u89ba\u9192\u4e4b\u8def\u300d\u3002', line: '\u89ba\u9192\u4e4b\u8def', li: LINES.length - 1 };
  };
  var allChapters = function (p) {
    var out = [], nv = novChapter(p), rd = roadChapter(p); if (nv) out.push(nv); if (rd) out.push(rd);
    LINES.forEach(function (d, li) { if (!visibleLine(p, d)) return; var ch = chaptersOf(p, d.id); (ch || []).forEach(function (c) { c.line = lineName(p, d); c.li = li; out.push(c); }); });
    return out;
  };

  
  var RANK = { ready: 0, active: 1, 'new': 2 };
  var nextSteps = function (p, skipKind) {
    var all = allChapters(p).filter(function (c) { return !skipKind || c.kind !== skipKind; }), pick = [];
    var by = function (s) { return all.filter(function (c) { return c.s === s; }).sort(function (a, b) { return (a.lv - b.lv) || (a.li - b.li); }); };
    by('ready').forEach(function (c) { pick.push(c); });
    by('active').forEach(function (c) { if (pick.length < 3) pick.push(c); });
    var nw = by('new'), used = {};   
    nw.forEach(function (c) { if (pick.length < 4 && !used[c.li] && Object.keys(used).length < 3) { used[c.li] = 1; pick.push(c); } });
    if (!pick.length) { var lv = by('lv'); if (lv.length) pick.push(lv[0]); }
    return pick;
  };

  
  var CSS = '#afk-qh{font-size:14px;color:#e5e7eb}'
    + '#afk-qh .qh-tabs{display:flex;gap:6px;margin-bottom:10px}#afk-qh .qh-tabs button{padding:5px 14px;border:1px solid #5b4632;border-radius:6px;background:#1d1a1f;color:#a8936c;font-weight:700;cursor:pointer}'
    + '#afk-qh .qh-tabs button.on{background:linear-gradient(180deg,#8a5f32,#4a3220);border-color:#e0ad62;color:#fff4d6}'
    + '#afk-qh .qh-next{border:1px solid #34d399;border-radius:8px;padding:8px 10px;margin-bottom:12px;background:rgba(6,78,59,.25)}'
    + '#afk-qh .qh-next h4{margin:0 0 6px;color:#a7f3d0;font-size:15px}'
    + '#afk-qh .qh-line{border:1px solid #514138;border-radius:8px;margin-bottom:8px;background:#1f1d23}'
    + '#afk-qh .qh-line>summary{list-style:none;cursor:pointer;padding:8px 10px;display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px}'
    + '#afk-qh .qh-line>summary::-webkit-details-marker{display:none}#afk-qh .qh-line>summary::before{content:"\u25b8";color:#8d6846}#afk-qh .qh-line[open]>summary::before{content:"\u25be"}'
    + '#afk-qh .qh-ln{font-weight:700;color:#f1d9a6;font-size:15px}#afk-qh .qh-rg{color:#a8998a;font-size:13px}'
    + '#afk-qh .qh-cnt{margin-left:auto;font-size:13px;color:#cdb991}'
    + '#afk-qh .qh-body{padding:0 10px 8px}#afk-qh .qh-about{color:#cbbfa9;font-size:13px;line-height:1.6;margin-bottom:6px}'
    + '#afk-qh .qh-ch{border-top:1px solid #34303a;padding:7px 0}'
    + '#afk-qh .qh-h{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}#afk-qh .qh-t{font-weight:700;color:#f1d9a6}#afk-qh .qh-lv{color:#a8998a;font-size:13px}'
    + '#afk-qh .qh-b{margin-left:auto;font-size:12px;font-weight:700;padding:1px 9px;border:1px solid;border-radius:999px;white-space:nowrap}'
    + '#afk-qh .b-done{color:#7ee2a8;border-color:#2f6b4a}#afk-qh .b-ready{color:#bbf7d0;border-color:#34d399;background:rgba(6,95,70,.55)}#afk-qh .b-active{color:#fcd38a;border-color:#a8742f}'
    + '#afk-qh .b-new{color:#e7d2a7;border-color:#8d6846}#afk-qh .b-todo,#afk-qh .b-lv,#afk-qh .b-lock,#afk-qh .b-gate{color:#9c958c;border-color:#4b4540}'
    + '#afk-qh .qh-m{font-size:13px;line-height:1.6;color:#b8ad9c}#afk-qh .qh-m b{color:#e7d2a7;font-weight:700}#afk-qh .qh-ok{color:#4ade80}#afk-qh .qh-no{color:#f87171}'
    + '#afk-qh .qh-act{margin-top:5px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}#afk-qh .qh-act .btn{font-size:14px;padding:5px 14px}'
    + '#afk-qh .qh-why{font-size:13px;color:#fca5a5}#afk-qh .qh-story{font-size:13px;line-height:1.7;color:#d6cbb8;margin:4px 0}'
    + '#afk-qh .qh-emb{margin-top:4px}';
  var css = function () { if (document.getElementById('afk-qh-css')) return; var s = document.createElement('style'); s.id = 'afk-qh-css'; s.textContent = CSS; document.head.appendChild(s); };
  var BADGE = { done: '\u5df2\u5b8c\u6210', ready: '\u53ef\u4ea4\u4ed8', active: '\u9032\u884c\u4e2d', 'new': '\u53ef\u4ee5\u63a5', lv: '\u7b49\u7d1a\u4e0d\u8db3', lock: '\u672a\u89e3\u9396', gate: '\u689d\u4ef6\u672a\u9054', todo: '\u9084\u6c92\u505a' };
  var where = function (c) { var m = (c.mobs || []).filter(function (x) { return String(c.map || '').indexOf(x) < 0; }); return (c.map ? '<b>' + esc(c.map) + '</b>' : '') + (m.length ? '\uff08' + m.slice(0, 4).map(esc).join('\u3001') + (m.length > 4 ? '\u2026' : '') + '\uff09' : ''); };
  var progH = function (c) { return c.prog.map(function (x) { return esc(x.n) + ' <span class="' + (x.h >= x.need ? 'qh-ok' : 'qh-no') + '">' + x.h + '\uff0f' + x.need + '</span>'; }).join('\u3001'); };
  var actH = function (c) {
    if (c.kind === 'goal') return c.s === 'gate' ? '<span class="qh-why">' + esc(c.why) + '</span>' : '';
    if (c.kind === 'road') return c.s === 'lv' ? '<span class="qh-why">Lv' + c.lv + ' \u624d\u80fd\u63a5\u3002</span>' : '';
    if (c.kind === 'nov') {
      if (c.s === 'new') return '<button class="btn bg-amber-800 hover:bg-amber-700 font-bold" data-qh="nov:acc">\u63a5\u53d6</button>';
      if (c.s === 'ready') return '<button class="btn bg-emerald-800 hover:bg-emerald-700 font-bold" data-qh="nov:done">\u4ea4\u4ed8</button>';
      return '';
    }
    if (c.kind === 't50') {
      if (c.s === 'new') return '<button class="btn bg-amber-800 hover:bg-amber-700 font-bold" data-qh="t50:acc">\u63a5\u53d6</button>';
      if (c.s === 'ready') return '<button class="btn bg-emerald-800 hover:bg-emerald-700 font-bold" data-qh="t50:' + c.btn + '">\u4ea4\u4ed8</button>';
    } else {
      if (c.s === 'new') return '<button class="btn bg-amber-800 hover:bg-amber-700 font-bold" data-qh="acc:' + esc(c.key) + '">\u63a5\u53d6</button>';
      if (c.s === 'ready') return '<button class="btn bg-emerald-800 hover:bg-emerald-700 font-bold" data-qh="done:' + esc(c.key) + '">\u4ea4\u4ed8</button>';
    }
    if (c.s === 'lv') return '<span class="qh-why">Lv' + c.lv + ' \u624d\u80fd\u63a5\u3002</span>';
    if (c.s === 'lock') return '<span class="qh-why">\u5148\u5b8c\u6210\u300c' + esc(c.prevTitle) + '\u300d\u3002</span>';
    if (c.s === 'gate') return '<span class="qh-why">' + esc(c.why) + '</span>';
    if (c.s === 'active') return '<span class="qh-m">\u6253\u5012\u6307\u5b9a\u602a\u7269\u5fc5\u5b9a\u6389\u843d\uff0c\u96c6\u6eff\u70ba\u6b62\u3002</span>';
    return '';
  };
  var chH = function (c, withLine) {
    var h = '<div class="qh-ch"><div class="qh-h">' + (withLine && c.line !== c.title ? '<span class="qh-rg">' + esc(c.line) + '</span>' : '') + '<span class="qh-t">' + esc(c.title) + '</span>' + (c.kind === 'goal' ? '' : '<span class="qh-lv">Lv' + c.lv + '</span>') + '<span class="qh-b b-' + c.s + '">' + BADGE[c.s] + '</span></div>';
    if (c.s === 'lock') h += '<div class="qh-act">' + actH(c) + '</div>';
    else if (c.s !== 'done') {
      if (c.per) c.per.forEach(function (x) { h += '<div class="qh-m">' + esc(x.n) + '\uff1a' + (x.mobs.length ? '\u6253' + x.mobs.map(esc).join('\u3001') : '') + (x.map ? '\uff08<b>' + esc(x.map) + '</b>\uff09' : '') + '</div>'; });
      else if (c.map || (c.mobs && c.mobs.length)) h += '<div class="qh-m">\u53bb\u54ea\u88e1\uff1a' + where(c) + '</div>';
      if (c.prog.length && (c.s === 'active' || c.s === 'ready' || c.kind === 't50' || c.kind === 'goal')) h += '<div class="qh-m">\u9032\u5ea6\uff1a' + progH(c) + '</div>';
      else if (c.prog.length && !c.per) h += '<div class="qh-m">\u8981\u6536\u96c6\uff1a' + c.prog.map(function (x) { return esc(x.n) + '×' + x.need; }).join('\u3001') + '</div>';
      if (c.rw.length) h += '<div class="qh-m">\u734e\u52f5\uff1a' + c.rw.map(esc).join('\u3001') + '</div>';
      if (c.giver) h += '<div class="qh-m">\u539f\u672c\u627e\uff1a' + esc(c.giver) + '</div>';
      if (!withLine && c.story && (c.s === 'new' || c.s === 'active' || c.s === 'ready')) h += '<div class="qh-story">' + esc(c.story) + '</div>';
      if (c.note) h += '<div class="qh-m">' + esc(c.note) + '</div>';
      h += '<div class="qh-act">' + actH(c) + '</div>';
    }
    return h + '</div>';
  };
  var view = { tab: 'quest', open: {} };
  var lineH = function (p, d) {
    var ch = chaptersOf(p, d.id), name = lineName(p, d), cnt = '', hot = false;
    if (ch) {
      var dn = ch.filter(function (c) { return c.s === 'done'; }).length;
      hot = ch.some(function (c) { return c.s === 'ready' || c.s === 'active' || c.s === 'new'; });
      cnt = dn + '\uff0f' + ch.length + (ch.some(function (c) { return c.s === 'ready'; }) ? '\u3000<span class="qh-ok">\u6709\u53ef\u4ea4\u4ed8</span>' : '');
    }
    var open = view.open[d.id] != null ? view.open[d.id] : false;
    var h = '<details class="qh-line" data-qh-line="' + d.id + '"' + (open ? ' open' : '') + '><summary><span>' + d.icon + '</span><span class="qh-ln">' + esc(name) + '</span><span class="qh-rg">' + esc(d.range) + '</span><span class="qh-cnt">' + cnt + '</span></summary><div class="qh-body">'
      + '<div class="qh-about">' + esc(d.about) + '</div>';
    if (d.id === 'novice' || d.id === 'road') h += '<div class="qh-emb" id="afk-qh-emb-' + d.id + '"></div>';
    else if (!ch.length) h += '<div class="qh-m">\u9019\u500b\u8077\u696d\u6c92\u6709\u9019\u689d\u4efb\u52d9\u3002</div>';
    else ch.forEach(function (c) { h += chH(c, false); });
    return h + '</div></details>';
  };
  var questH = function (p) {
    var h = '', nx = nextSteps(p);
    h += '<div class="qh-next"><h4>\u4e0b\u4e00\u6b65</h4>' + (nx.length ? nx.map(function (c) { return chH(c, true); }).join('') : '<div class="qh-m">\u76ee\u524d\u6240\u6709\u4efb\u52d9\u90fd\u505a\u5b8c\u4e86\u3002</div>') + '</div>';
    LINES.forEach(function (d) { if (visibleLine(p, d)) h += lineH(p, d); });
    return h;
  };
  var fillEmbeds = function (root, p) {
    var nv = root.querySelector('#afk-qh-emb-novice');
    if (nv && W.__afkQuestWeapon && W.__afkQuestWeapon.render) { try { W.__afkQuestWeapon.render(nv); } catch (e) {} }
    var rd = root.querySelector('#afk-qh-emb-road'), R = W.__afkAwakenRoad;
    if (rd && R && R.html) { try { rd.innerHTML = '<div class="afk-ax">' + R.html(p, 'data-qh-aw', true) + '<div class="ax-msg" id="afk-qh-awmsg"></div></div>'; } catch (e) {} }
  };
  var render = function (div) {
    var p = P(); if (!div || !p) return;
    css();
    var sc = div.scrollTop;
    var h = '<div id="afk-qh"><div class="qh-tabs"><button type="button" data-qh="tab:quest"' + (view.tab === 'quest' ? ' class="on"' : '') + '>\ud83d\udccb \u4efb\u52d9</button><button type="button" data-qh="tab:story"' + (view.tab === 'story' ? ' class="on"' : '') + '>\ud83d\udcd6 \u6545\u4e8b\u96c6</button></div>';
    h += view.tab === 'quest' ? questH(p) : '<div id="afk-qh-story"></div>';
    div.innerHTML = h + '</div>';
    if (view.tab === 'quest') fillEmbeds(div, p);
    else { var sb = div.querySelector('#afk-qh-story'); if (W.__afkStorybook && W.__afkStorybook.render) try { W.__afkStorybook.render(sb); } catch (e) {} }
    div.scrollTop = sc;
  };
  var refresh = function (c) {
    if (!c) return;
    var nv = c.querySelector('#afk-qh-nov');
    if (nv) { nv.remove(); noviceNext(c); } else if (c.querySelector('#afk-qh')) render(c);
  };
  W[RR] = function () { refresh(document.getElementById('interaction-content')); };
  var redraw = function () { refresh(document.getElementById('interaction-content')); };
  
  var keepOpen = function (fn) {
    var o = W.closeNpcInteraction, had = typeof o === 'function';
    if (had) { W.closeNpcInteraction = function () {}; try { (0, eval)('closeNpcInteraction = window.closeNpcInteraction'); } catch (e) {} }
    try { fn(); } finally { if (had) { W.closeNpcInteraction = o; try { (0, eval)('closeNpcInteraction = window.closeNpcInteraction'); } catch (e) {} } }
  };
  var act = function (a, v) {
    if (a === 'acc') W.trialQAccept(v, RR);
    else if (a === 'done') W.trialQComplete(v, RR);
    else if (a === 'nov') { var Q = W.__afkQuestWeapon; if (Q) { if (v === 'acc') Q.accept(); else if (v === 'done') Q.complete(); } }
    else if (a === 't50') keepOpen(function () { if (v === 'acc') W.trial50Accept(); else if (v === 'turn') W.trial50TurnIn(); else if (v === 'done') W.trial50Complete(); });
    redraw();
  };
  document.addEventListener('click', function (ev) {
    var t = ev.target; if (!t || !t.closest) return;
    var root = t.closest('#afk-qh'); if (!root) return;
    var aw = t.closest('[data-qh-aw]');
    if (aw && !aw.disabled) {   
      ev.preventDefault();
      var R = W.__afkAwakenRoad, a = aw.getAttribute('data-qh-aw'), g = aw.getAttribute('data-aw-arg'), m = '';
      try {
        if (a === 'accept') m = R.accept(N(g));
        else if (a === 'done') { var sp = String(g || '').split(':'); m = R.complete(N(sp[0]), sp[1]); }
        else if (a === 'echo') { var r = R.enterEcho(); m = r === true ? '' : r; }
      } catch (e) {}
      if (a !== 'echo' || m) { redraw(); var mb = document.getElementById('afk-qh-awmsg'); if (mb && m) mb.textContent = m.err || m; }
      return;
    }
    var b = t.closest('[data-qh]'); if (!b || b.disabled) return;
    var k = b.getAttribute('data-qh'), i = k.indexOf(':'), a2 = k.slice(0, i), v = k.slice(i + 1);
    if (a2 === 'tab') { view.tab = v; redraw(); return; }
    ev.preventDefault(); act(a2, v);
  }, true);
  document.addEventListener('toggle', function (ev) { var d = ev.target; if (d && d.matches && d.matches('#afk-qh details[data-qh-line]')) view.open[d.getAttribute('data-qh-line')] = d.open; }, true);

  
  var SPLIT = ['dreamq', 'riftq'];
  var trimShared = function (npcId, div) {
    var L = W.__afkLore; if (!L || !L.lines || npcId === NPC) return;
    var me = null; try { Object.keys(DB.towns).some(function (t) { var n = (DB.towns[t].npcs || []).find(function (x) { return x.id === npcId; }); if (n) { me = n.n; return true; } return false; }); } catch (e) {}
    if (!me) return;
    SPLIT.forEach(function (id) {
      var line = L.lines[id], card = div.querySelector('#afk-lore-' + id); if (!line) return;
      
      if (!card && (line.hostIds || []).indexOf(npcId) >= 0 && typeof W['afkLoreRender_' + id] === 'function' && !(P() && P().classicMode && /^(dreamq|riftq)$/.test(id))) {
        try { W['afkLoreRender_' + id](div); } catch (e) {}
        card = div.querySelector('#afk-lore-' + id);
      }
      if (!card) return;
      var chs = card.querySelectorAll(':scope > .alq-ch'), mine = 0;
      
      Array.prototype.forEach.call(chs, function (el, i) {
        var g = splitGiver((line.chapters[i] || {}).map).giver, ok = g && g.indexOf(me) >= 0;
        if (ok) { mine++; return; }
        if (el.classList.contains('qh-mini')) return;
        var head = el.querySelector(':scope > .alq-chh'), done = el.classList.contains('s-done');
        Array.prototype.slice.call(el.children).forEach(function (c) { if (c !== head) c.remove(); });
        el.classList.add('qh-mini'); el.style.padding = '8px 14px';
        if (!done && g) { var t = document.createElement('div'); t.className = 'alq-note'; t.style.marginTop = '4px'; t.textContent = '\u9019\u4e00\u7ae0\u627e' + g + (g.indexOf(NPC_N) >= 0 ? '' : '\uff08\u7121\u540d\u7684\u8aaa\u66f8\u4eba\u90a3\u88e1\u4e5f\u80fd\u63a5\uff09') + '\u3002'; el.appendChild(t); }
      });
      if (!mine) { card.remove(); return; }
      var intro = card.querySelector(':scope > .alq-intro'); if (intro) intro.remove();
      var outro = card.querySelector(':scope > .alq-outro'); if (outro) outro.remove();
      if (!P() || !P().classicMode) { var n = document.createElement('div'); n.className = 'alq-note'; n.style.margin = '0 0 10px'; n.textContent = '\u6574\u689d\u5287\u60c5\u5728\u5e2d\u7433\u795e\u6bbf\u7684\u7121\u540d\u7684\u8aaa\u66f8\u4eba\u90a3\u88e1\u770b\u3002'; card.appendChild(n); }
    });
  };

  
  var lastNpc = null;
  var hookSplitRR = function () {
    SPLIT.forEach(function (id) {
      var k = 'afkLoreRender_' + id, f = W[k]; if (typeof f !== 'function' || f.__qhTrim) return;
      var g = function (div) { var r = f.apply(this, arguments); try { if (div && lastNpc && lastNpc !== NPC) trimShared(lastNpc, div); } catch (e) {} return r; };
      g.__qhTrim = true; W[k] = g;
    });
  };

  
  var noviceNext = function (div) {
    var p = P(); if (!p || p.classicMode || !div || div.querySelector('#afk-qh-nov')) return;
    css();
    var nx = nextSteps(p, 'nov');   
    var box = document.createElement('div'); box.id = 'afk-qh-nov'; box.className = 'p-4';
    box.innerHTML = '<div id="afk-qh"><div class="qh-next"><h4>\u4e0b\u4e00\u6b65</h4>' + (nx.length ? nx.map(function (c) { return chH(c, true); }).join('') : '<div class="qh-m">\u76ee\u524d\u6c92\u6709\u53ef\u4ee5\u63a5\u7684\u4efb\u52d9\u3002</div>')
      + '<div class="qh-m" style="margin-top:6px">\u6240\u6709\u4efb\u52d9\u90fd\u53ef\u4ee5\u5728\u5e2d\u7433\u795e\u6bbf\u7684\u7121\u540d\u7684\u8aaa\u66f8\u4eba\u90a3\u88e1\u63a5\u3001\u4ea4\u3002</div></div></div>';
    div.appendChild(box);
  };

  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try {
        var div = document.getElementById('interaction-content'), p = P();
        if (div && p) {
          if (npcId === NPC && !p.classicMode) { lastNpc = NPC; view.tab = 'quest'; render(div); }
          else if (npcId === NOVICE) noviceNext(div);
          else { lastNpc = npcId; hookSplitRR(); trimShared(npcId, div); }
        }
      } catch (e) { console.warn('[AFK-questhub]', e); }
      return r;
    };
    try { (0, eval)('interactNPC = window.interactNPC'); } catch (e) {}
  }
  
  if (W.__afkQuestWeapon && typeof W.__afkQuestWeapon.render === 'function') {
    var oNv = W.__afkQuestWeapon.render;
    W.__afkQuestWeapon.render = function (div) {
      var r = oNv.apply(this, arguments);
      try { if (div && div.id === 'interaction-content') noviceNext(div); } catch (e) {}
      return r;
    };
  }

  
  var seen = { p: null, lv: 0, keys: null };
  var avail = function (p) { var o = {}; allChapters(p).forEach(function (c) { if (c.s === 'new') o[c.key] = c; }); return o; };
  var where1 = function (p, c) { return c.kind === 'nov' ? '\u53bb' + c.giver : p.classicMode ? '\u627e' + c.giver : '\u53bb\u5e2d\u7433\u795e\u6bbf\u627e\u7121\u540d\u7684\u8aaa\u66f8\u4eba\uff08\u6216' + c.giver + '\uff09'; };
  var check = function () {
    var p = P(); if (!p) return;
    if (seen.p !== p) {
      seen.p = p; seen.lv = N(p.lv); seen.keys = avail(p);
      var ks = Object.keys(seen.keys);
      if (N(p.lv) <= 30 && ks.length) { var c0 = seen.keys[ks.sort(function (a, b) { return seen.keys[a].lv - seen.keys[b].lv; })[0]]; sys('<span class="text-amber-300">\ud83d\udccb \u53ef\u4ee5\u63a5\u4efb\u52d9\u300c' + esc(c0.title) + '\u300d\uff1a' + esc(where1(p, c0)) + '\u3002</span>'); }
      return;
    }
    if (N(p.lv) === seen.lv) return;
    var lvUp = N(p.lv) > seen.lv; seen.lv = N(p.lv);
    var now = avail(p), fresh = Object.keys(now).filter(function (k) { return !seen.keys[k]; });
    seen.keys = now;
    if (!lvUp || !fresh.length) return;
    fresh.sort(function (a, b) { return now[a].lv - now[b].lv; });
    var c = now[fresh[0]], more = fresh.length > 1 ? '\u7b49 ' + fresh.length + ' \u500b\u4efb\u52d9' : '';
    sys('<span class="text-amber-300 font-bold">\ud83d\udccb \u65b0\u4efb\u52d9\uff1a</span><span class="text-amber-200">\u300c' + esc(c.title) + '\u300d' + more + '\u53ef\u4ee5\u63a5\u4e86\uff0c' + esc(where1(p, c)) + '\u3002</span>');
  };
  
  var lastRun = 0, pending = false;
  var later = function () {
    if (pending) return; pending = true;
    var wait = Math.max(0, 15000 - (Date.now() - lastRun));
    setTimeout(function () {
      var go = function () { pending = false; lastRun = Date.now(); try { if (!(typeof state !== 'undefined' && state && state.ff)) check(); } catch (e) {} };
      if (W.requestIdleCallback) W.requestIdleCallback(go, { timeout: 3000 }); else go();
    }, wait);
  };
  setInterval(function () { try { var p = P(); if (p && (p !== seen.p || N(p.lv) !== seen.lv)) later(); } catch (e) {} }, 2000);

  
  var recSeen = { p: null, done: null };
  var recCheck = function () {
    var p = P(); if (!p || p.classicMode || N(p.rebirth) < 2 || !W.__afkDimRift) { recSeen.p = p; recSeen.done = null; return; }
    if (typeof state !== 'undefined' && state && state.ff) return;
    var ch = recoverLine(p), done = ch.map(function (c) { return c.s === 'done'; });
    if (recSeen.p !== p || !recSeen.done) { recSeen.p = p; recSeen.done = done; return; }
    var fresh = -1; done.forEach(function (d, i) { if (d && !recSeen.done[i] && fresh < 0) fresh = i; });
    recSeen.done = done; if (fresh < 0) return;
    var nx = ch.filter(function (c) { return c.s === 'active'; })[0];
    sys('<span class="font-bold" style="color:#fde68a">\ud83d\udcaa \u53d6\u56de\u529b\u91cf\u4e4b\u8def\uff1a\u5b8c\u6210\u300c' + esc(ch[fresh].title.replace(/^\u7b2c \d+ \u6b65\uff1a/, '')) + '\u300d\u3002</span>'
      + (nx ? '<span class="text-amber-200">\u4e0b\u4e00\u6b65\uff1a' + esc(nx.title.replace(/^\u7b2c \d+ \u6b65\uff1a/, '')) + '\uff08' + esc(nx.map) + '\uff09\u3002</span>' : '<span class="text-amber-200">\u6574\u689d\u8def\u90fd\u8d70\u5b8c\u4e86\u3002</span>'));
  };
  setInterval(function () { try { recCheck(); } catch (e) {} }, 10000);

  W.__afkQuestHub = { render: render, recoverLine: recoverLine, nextSteps: nextSteps, allChapters: allChapters, lines: LINES, whereOfItem: whereOfItem };
  console.log('[AFK-questhub] \u5df2\u555f\u7528\uff1a\u8aaa\u66f8\u4eba\u4efb\u52d9\u7e3d\u7a97\u53e3');
})();

}catch(e){try{console.error("[pack] afk-questhub.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
