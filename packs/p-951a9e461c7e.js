 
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
    s.v2pressAt = now(); X.pop(p, 'press', '壓力反擊', '#fca5a5');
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
    if (s.cnt.imp >= cap) { s.cnt.imp = 0; var t = X.target(); X.near(t, 6).forEach(function (x) { X.deal(p, x, X.mast(p, 'awk_imp') ? 3.0 : 2.0, { magic: true, src: 'imp' }); }); X.pop(p, 'imp', '虛空的使魔', '#c084fc'); }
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
    berserker: '施放時壓力直接累積 10% 最大 HP；壓力反擊後 5 秒內放的大絕 +20%，並把你周圍 2 格的怪擊退 1 格（次元：改成主目標和另外 2 隻 1 秒內受到的傷害 +10%）',
    thunder: '大絕打中的目標 +1 層閃電標誌；打已觸電的目標 +20%；觸電目標 2 格內的怪也 +1 層（次元：改成場上另外 1 隻，沒有標誌的優先）',
    paladin: '對昏迷中或被審判的目標 +20%；施放後下一擊必定觸發神聖狂襲，在目標腳下留 3 秒聖光地面，踩到的怪每秒 30%（次元：改成被狂襲打中的怪 3 秒內受到全隊傷害 +8%）',
    darkknight: '大絕每打中 1 隻多砍一道劍氣（45%），劍氣一直線穿透（次元：打場上另外 2 隻）；施放時得到 1 隻虛空的使魔',
    runeblade: '施放時閃身到目標旁邊（次元：改成目標 1 秒內受到的傷害 +10%），攻擊適應 +2 階（5 秒內換目標不掉）；每階讓這一招 +3%'
  };

  
  
  var ZD = function (p, t, sc, o) { var tot = 0; zone(p, t).forEach(function (x, i) { tot += D(p, x, sc, Object.assign({ show: i === 0 }, o || {})); }); return tot; };
  var healParty = function (frac) { team().forEach(function (a) { healTo(a, N(a.mhp) * frac); }); };
  var V2 = {
    berserker: {
      titan: { aura: [['巨人之影', '站在你 3 格內的隊友受到的傷害有 15% 改由你承受，算進你的壓力（次元：前排隊友 15%、後排 10%）'], ['石膚回聲', '隊友被打時，你的壓力反擊多打 1 隻打他的怪（10 秒一次）']],
        s: [['泰坦之怒：400% 並昏迷 3 秒（王改成易傷）；震波讓主目標周圍 3×3 的其他怪緩速 20%（次元：另外 2 隻）', function (p, t) { D(p, t, 4); X.stun(p, t, 3); (FREE() ? zone(p, t).filter(function (m) { return m !== t; }) : others(t, 2)).forEach(function (m) { slowT(m, 0.2, 8); }); }],
          ['黃金壁壘：10 秒內受到的傷害 −50%；打你的怪攻擊力 −15%（8 秒）；身邊 1 格的隊友也吃一半減傷（次元：前排隊友）', function (p) { SE(p).evoBuf = now() + 10; Wn(p, 'gold', 10, pt(p)); }],
          ['泰坦覺醒：15 秒內反射 50% 近距離傷害、受到的傷害 −30%；期間你每走 1 格踩一下地，周圍 1 格的怪 100%（次元：改成每 2 秒打主目標和另外 1 隻 100%）', function (p) { SE(p).evoBuf = now() + 15; SE(p).evoReflect = now() + 15; Wn(p, 'stomp', 15); var q = pt(p); S(p).v2lastCell = q ? q.x + ',' + q.y : ''; }]] },
      rage: { aura: [['血腥氣味', '你 4 格內的隊友（含你）打 HP 低於 50% 的怪 +8%（次元：全隊）'], ['殺意傳染', '隊友每打倒一隻怪，你的壓力累積 3% 最大 HP']],
        s: [['亡命一擊：單體 500%；目標 HP 低於 30% 時 ×1.5', function (p, t) { if (FREE()) blink(pt(t)); D(p, t, 5, { add: N(t.curHp) < N(t.mhp || t.hp) * 0.3 ? 2.5 : 0 }); }],
          ['狂暴旋風：全場 400%；打中的怪 8 秒攻速 −15%；把周圍的怪往你身邊拉 1 格（次元：改成 1 秒內受到的傷害 +10%）', function (p, t) { var L = pt(p); zone(p, t).forEach(function (x, i) { D(p, x, 4, { show: i === 0 }); aspdT(x, 0.15, 8); if (FREE()) pull(x, L, 1); else vuln10(x); }); }],
          ['海克力斯之怒：10 秒內造成的傷害 ×1.5；期間每次攻擊 15% 連打 2 下，打倒怪延長 1 秒（最多 +5 秒）', function (p) { SE(p).evoRage = now() + 10; Wn(p, 'herc', 10); S(p).v2hercExt = 0; }]] },
      iron: { aura: [['城門守衛', '你身後 2 格內的隊友受到的近距離傷害 −10%（次元：後排隊友）'], ['磚石回填', '隊友舉盾擋下近距離攻擊時，那一下的 50% 算進你的壓力']],
        s: [['城牆粉碎：全場 400%，昏迷 2 秒（王改成易傷）；打中的怪往外推 1 格，撞到牆或別的怪再 100%（次元：主目標攻擊力 −20%、其他 −10%，8 秒）', function (p, t) { var c = pt(t); zone(p, t).forEach(function (x, i) { D(p, x, 4, { show: i === 0 }); X.stun(p, x, 2); if (FREE()) { var ok = x === t ? push(x, pt(p), 1) : push(x, c, 1); if (!ok) D(p, x, 1, { show: false }); } else weakT(x, x === t ? 0.2 : 0.1, 8); }); }],
          ['鐵血壁壘：12 秒內受到的傷害 −40%，被打就反擊 100%；反擊打到的怪緩速 15%', function (p) { Bt(p, 'taken', 12, 0.4); Bt(p, 'counter', 12, 1); Wn(p, 'ironSlow', 12); }],
          ['破城者：單體 800%，目標 10 秒內受到的物理傷害 +20%；目標身後一直線 3 格的怪各 50%（次元：另外 1 隻 50%）', function (p, t) { D(p, t, 8); X.deb(t, 'drDown', 0.2, 10); (FREE() ? line(t, 3) : others(t, 1)).forEach(function (m) { D(p, m, 4, { show: false }); }); }]] },
      banner: { aura: [['血旗同擔', '你 8 格內的隊友受到的傷害有 20% 也算進你的壓力；壓力反擊打向剛打傷隊友的那一隻（次元：全隊都算，後排隊友 30%）'], ['旗下報仇', '隊友 HP 低於 50% 時，他造成的傷害 10% 替你累積壓力；站在你 4 格內改成 15%（次元：全隊 10%）']],
        s: [['血旗衝鋒：全場 350%，全隊 10 秒內造成的傷害 +15%；衝向目標，打中的敵人 8 秒攻擊力 −15%（次元：主目標攻擊力 −15% 再加緩速 15%）', function (p, t) { if (FREE()) blink(pt(t)); zone(p, t).forEach(function (x, i) { D(p, x, 3.5, { show: i === 0 }); weakT(x, 0.15, 8); if (!FREE() && x === t) slowT(x, 0.15, 8); }); Bt(p, 'pdmg', 10, 0.15); }],
          ['戰旗高舉：15 秒內全隊造成的傷害 +25%；戰旗插在你腳下不跟著走，旗子 8×8 內的隊友才吃，旗下隊友受到的傷害全部算進你的壓力（次元：全隊）', function (p) { Wn(p, 'flag', 15, pt(p)); }],
          ['王的血誓：全隊回復最大 HP 30%，10 秒內全隊受到的傷害 −20%；這 10 秒壓力累積到 15% 就反擊，反擊打你周圍 3 格所有怪（次元：主目標和另外 2 隻）', function (p) { healParty(0.3); Bt(p, 'ptaken', 10, 0.2); Wn(p, 'press15', 10); }]] },
      dragon: { aura: [['龍血滴落', '被你壓力反擊打中的怪，8 秒內全隊打它吸血 +2%'], ['鱗下怒火', '隊友打龍系怪時，他傷害的 5% 算進你的壓力；他在你 6 格內改成 10%（次元：全隊 5%）']],
        s: [['龍血旋風：全場 400%，傷害的 20% 轉成 HP；吸血溢出的量分給 HP 最低的隊友', function (p, t) { var v = ZD(p, t, 4), h = v * 0.2, room = N(p.mhp) - N(p.hp); healTo(p, h); var over = h - room; if (over > 0) { var lo = team().filter(function (a) { return a !== p && (!FREE() || dist(a, p) <= 3); }).sort(function (a, b) { return N(a.hp) / N(a.mhp) - N(b.hp) / N(b.mhp); })[0]; if (lo) healTo(lo, over); } }],
          ['龍血沸騰：10 秒內造成的傷害 ×1.6，每秒失去最大 HP 3%；失去的 HP 全部算進壓力；期間打中的怪 8 秒攻擊力 −10%', function (p) { Bt(p, 'dmg', 10, 0.6); Bt(p, 'drain', 10, 0.03); Wn(p, 'boil', 10); }],
          ['屠龍斧：單體 800%，對龍系再 ×1.5；斧刃落地裂開，目標身後 2 格的怪各 40%（次元：另外 2 隻）', function (p, t) { var dr = isDragon(t); D(p, t, dr ? 12 : 8); (FREE() ? behind(t, 2) : others(t, 2)).forEach(function (m) { D(p, m, (dr ? 12 : 8) * 0.4, { show: false }); }); }]] }
    },
    thunder: {
      storm: { aura: [['雷雲同行', '隊友每次攻擊 3% 機率落一道你的落雷（100% 雷擊），打那隻怪周圍 3×3（次元：落在那隻怪身上，另外 1 隻吃一半）'], ['導電', '離你 6 格內的隊友連打同一隻怪 5 下，替它疊 1 層閃電標誌，每隻怪每 2 秒最多 1 層（次元：全隊都算）']],
        s: [['暴雷：全場 300% 雷擊 3 次；第三下打在已觸電的目標上時，從它身上再跳一次鎖鏈閃光（次元：優先跳還沒觸電的怪）', function (p, t) { var l = zone(p, t); for (var i = 0; i < 3; i++) l.forEach(function (x, k) { var sh = shocked(x); D(p, x, 3, { magic: true, ele: 'wind', show: i === 0 && k === 0 }); if (i === 2 && sh) { var to = FREE() ? foes().filter(function (m) { return m !== x; }).sort(function (a, b) { return dist(a, x) - dist(b, x); })[0] : (others(x, 8).filter(function (m) { return !shocked(m); })[0] || others(x, 1)[0]); if (to) X.deal(p, to, 0.6, { magic: true, ele: 'wind', src: 'chain', show: false }); } }); }],
          ['雷霆領域：10 秒內每秒 100% 雷擊；領域在目標腳下 6×6、固定在地上，裡面的敵人緩速 15%，你站在領域裡時落雷機率 ×2（次元：全場每秒 70%，落雷 ×2 整段都有）', function (p, t) { var q = pt(t); Wn(p, 'field', 10, q ? { x: q.x, y: q.y } : null); S(p).v2fieldAt = now(); }],
          ['諸神黃昏・極：全場 800% 雷擊並昏迷（王改成易傷）；目標身上每層閃電標誌讓這一下 +15% 並清空；主目標 2～4 格外的怪往中心拉 2 格（次元：改成 1 秒內受到的傷害 +10%）；王另外 8 秒攻擊力 −15%', function (p, t) { var c = pt(t); zone(p, t).forEach(function (x, i) { var mk = N(ms(x).mark); ms(x).mark = 0; D(p, x, 8, { magic: true, ele: 'wind', show: i === 0, add: 0.15 * mk }); X.stun(p, x, 2); if (x.boss) weakT(x, 0.15, 8); if (x !== t && !FREE()) vuln10(x); }); if (FREE() && c) within(c, 4).filter(function (m) { return m !== t && dPt(pt(m), c) >= 2; }).forEach(function (m) { pull(m, c, 2); }); }]] },
      valk: { aura: [['戰場點名', '你打中的主目標，5 秒內全隊對它傷害 +6%；換目標就轉移'], ['英靈追隨', '隊友打你的主目標時 10% 替它疊 1 層閃電標誌；他在你 3 格內改成 15%（次元：全隊 10%）']],
        s: [['雷神之槍：單體 600% 雷擊；從遠處擲出，離目標每 1 格 +5%（最多 +30%）（次元：固定 +15%）', function (p, t) { D(p, t, 6, { magic: true, ele: 'wind', add: FREE() ? Math.min(0.3, 0.05 * Math.max(0, dist(p, t) - 1)) : 0.15 }); }],
          ['等離子護身：回復 40% HP、解除控制；同時往後跳 2 格（次元：改成再清掉你身上 1 個減益）', function (p, t) { X.heal(p, N(p.mhp) * 0.4); var z = p.statuses || {}; ['stun', 'freeze', 'stone', 'sleep'].forEach(function (k) { if (z[k]) z[k] = 0; }); if (FREE() && t) { var L = pt(p), q = pt(t); if (L && q) hop(Math.sign(L.x - q.x) || 1, Math.sign(L.y - q.y), 2); } else cleanse1(p); }],
          ['女武神審判：單體 1500% 雷擊；目標每層閃電標誌 +10%（最多 +30%）；王另外 8 秒攻速 −20%', function (p, t) { D(p, t, 15, { magic: true, ele: 'wind', add: Math.min(0.3, 0.1 * N(ms(t).mark)) }); if (t.boss) aspdT(t, 0.2, 8); }]] },
      wind: { aura: [['順風雷', '離目標 4 格以上的隊友，遠距攻擊 5% 帶一道 80% 雷擊（次元：後排隊友）'], ['風向指引', '隊友每打出一次風屬性傷害，你的鎖鏈閃光下次機率 +5%（最多 +20%，觸發後清空）']],
        s: [['天雷之矢：單體 600% 風屬性；一直線穿透，路上的怪各 50%（次元：另外 1 隻 50%）', function (p, t) { D(p, t, 6, { magic: true, ele: 'wind' }); (FREE() ? line(t, 3) : others(t, 1)).forEach(function (m) { D(p, m, 3, { magic: true, ele: 'wind', show: false }); }); }],
          ['疾風連射：5 秒內每秒對隨機 3 隻 150%，射中的緩速 10%；只射你 6 格內的怪（次元：全場隨機）', function (p) { Wn(p, 'volley', 5); }],
          ['風神之怒：全場 500%，打中的目標風屬性弱點 5 秒；把外圈的怪往外推 1 格（次元：改成 8 秒攻速 −15%）', function (p, t) { var c = pt(t); zone(p, t).forEach(function (x, i) { D(p, x, 5, { magic: true, ele: 'wind', show: i === 0 }); weakEle(x, 'wind', 5); if (FREE()) { if (x !== t) push(x, c, 1); } else aspdT(x, 0.15, 8); }); }]] },
      sage: { aura: [['電漿共鳴', '你的雷系技能打中的怪，5 秒內全隊對它魔法傷害 +8%'], ['靜電累積', '你 3 格內的隊友每施放一次法術，你的下一次雷系技能 +5%（最多 +25%）（次元：全隊都算）']],
        s: [['萬雷審判：全場 400% 雷擊 2 次；第二波落在怪最密集的 3×3（次元：第二波只打觸電的怪 ×1.3）', function (p, t) { ZD(p, t, 4, { magic: true, ele: 'wind' }); (FREE() ? dense() : foes().filter(shocked)).forEach(function (x) { D(p, x, FREE() ? 4 : 5.2, { magic: true, ele: 'wind', show: false }); }); }],
          ['雷之魔導：12 秒內技能冷卻 −50%；期間每次施法 20% 免費再放一次', function (p) { Bt(p, 'cdhalf', 12, 1); Wn(p, 'magus', 12); }],
          ['天譴：全場 800%，觸電的目標再 ×1.5；原地留 4 秒雷場，每秒 80%（次元：改成打中的怪 4 秒內每秒 56%）', function (p, t) { var l = zone(p, t), q = pt(t); l.forEach(function (x, i) { D(p, x, shocked(x) ? 12 : 8, { magic: true, ele: 'wind', show: i === 0 }); }); if (FREE()) Wn(p, 'storm', 4, q ? { x: q.x, y: q.y } : null); else Wn(p, 'stormDot', 4, l); S(p).v2stormAt = now(); }]] },
      phantom: { aura: [['雷影', '你的分身在場時，全隊受到的單體攻擊 −6%'], ['虛實交錯', '你 4 格內的隊友迴避成功時，替打他的怪疊 1 層閃電標誌（次元：全隊都算）']],
        s: [['雷幻分身：召喚 2 個分身 15 秒，各複製你一般攻擊的 50%；分身站在目標兩側，引走主目標周圍 2 隻怪（每隻替你擋 3 下）（次元：分身各替一位前排隊友擋 1 次攻擊）', function (p, t) { Bt(p, 'clone', 15, 0.5); lure(p, t, 15); }],
          ['幻雷迴響：全場 350%，3 秒後在主目標所在的位置再打一次（次元：迴響只打觸電的怪 ×1.3）', function (p, t) { ZD(p, t, 3.5, { magic: true, ele: 'wind' }); S(p).v2echoAt = now() + 3; }],
          ['鏡雷：12 秒內雷系技能傷害 ×1.5；期間分身也會放落雷（你的 50%），打中的怪 8 秒攻擊力 −10%', function (p) { Bt(p, 'mirror', 12, 0.5); Wn(p, 'mirrorBolt', 12); }]] }
    },
    paladin: {
      judge: { aura: [['審判之印', '被你昏迷或審判的怪，全隊打它傷害 +6%'], ['信徒的祈禱', '你 4 格內的隊友回復 HP 時，你的神聖狂襲計數 +1（每 2 秒最多 1 次）（次元：全隊都算）']],
        s: [['神聖制裁・陣：全場 300%，全隊回復 10% HP；在你腳下畫陣 5 秒，站在陣裡（你 2 格內）的隊友每秒回 2%（次元：全隊每秒 1.4%）', function (p, t) { ZD(p, t, 3, { magic: true }); X.areaHeal(p, 0.1); Wn(p, 'circle', 5, pt(p)); }],
          ['懲罰：400% 並昏迷 3 秒（王改成易傷，另外 8 秒攻速 −15%）；主目標周圍 1 格的怪緩速 20%（次元：另外 2 隻）', function (p, t) { D(p, t, 4, { magic: true }); X.stun(p, t, 3); if (t.boss) aspdT(t, 0.15, 8); (FREE() ? foes().filter(function (m) { return m !== t && dist(m, t) <= 1; }) : others(t, 2)).forEach(function (m) { slowT(m, 0.2, 8); }); }],
          ['審判之光：全場 800%；主目標 +20%、離主目標 2 格以上的 −20%（次元：被昏迷或審判的怪 +20%）', function (p, t) { zone(p, t).forEach(function (x, i) { var a = 0; if (FREE()) { var d = dist(x, t); a = x === t ? 0.2 : d >= 2 ? -0.2 : 0; } else if (stunned(x) || X.debV(x, 'vuln') > 0) a = 0.2; D(p, x, 8, { magic: true, show: i === 0, add: a }); }); }]] },
      guard: { aura: [['聖盾庇蔭', '站在你 3 格內的隊友傷害減免 +3（次元：前排 +3、後排 +2）'], ['代禱', '隊友單下受到超過最大 HP 15% 的傷害時，你得到 5% 最大 HP 的護盾（8 秒一次）']],
        s: [['神聖恩典・群：全隊回復 25% HP，回滿的人溢出的量變成護盾；離你每 1 格少回 2%，最低 15%（次元：前排 25%、後排 20%）', function (p) { team().forEach(function (a) { var f = FREE() ? Math.max(0.15, 0.25 - 0.02 * Math.max(0, dist(a, p))) : (isFront(a) ? 0.25 : 0.2), amt = N(a.mhp) * f, room = N(a.mhp) - N(a.hp); healTo(a, amt); if (amt > room) shieldTo(a, amt - room, N(a.mhp) * 0.25, 10); }); }],
          ['神聖屏障：8 秒內受到的傷害 −40%；你周圍 4×4 的光罩裡的隊友吃一半，打進光罩的怪 8 秒攻速 −15%（次元：全隊吃一半，打你的怪攻速 −15%）', function (p) { SE(p).evoBuf = now() + 8; Wn(p, 'aegis', 8, pt(p)); }],
          ['化身降臨：15 秒內造成的傷害 ×1.5、每秒回 3% HP；期間神聖十字架傷害 +50%，每秒回復也分給 HP 最低的隊友', function (p) { SE(p).evoRage = now() + 15; SE(p).evoRegen = now() + 15; Wn(p, 'avatar', 15); }]] },
      oath: { aura: [['聖誓之旗', '你每昏迷一隻怪，在牠腳下插一面 4 秒小聖旗，旗子 3×3 內的隊友受到的傷害 −8%（次元：全隊 4 秒受傷 −5%）'], ['誓言回應', '隊友每次治療別人，你下一次神聖狂襲 +20%（最多 +60%）']],
        s: [['聖誓之陣：12 秒內受到的傷害 −35%；陣在你腳下 8×8，站出去就沒有；陣裡的敵人攻擊力 −10%（次元：全隊，主目標攻擊力 −10%）', function (p, t) { var q = pt(p); Wn(p, 'oathZone', 12, q ? { x: q.x, y: q.y } : null); if (!FREE() && t) weakT(t, 0.1, 12); }],
          ['聖光號令：全隊回復最大 HP 25%，解除負面狀態；每解除一個，那位隊友多 3% 最大 HP 的護盾', function (p) { team().forEach(function (a) { healTo(a, N(a.mhp) * 0.25); var n = cleanseAll(a); if (n) shieldTo(a, N(a.mhp) * 0.03 * n, N(a.mhp) * 0.3, 10); }); }],
          ['天使降臨：15 秒內全隊造成的傷害 +20%、受到的傷害 −20%；天使跟著你，離你 8 格外的隊友效果減半（次元：全隊滿額，後排隊友另外 +5% 傷害）', function (p) { Wn(p, 'angel', 15); }]] },
      spirit: { aura: [['元素祝聖', '你讓怪陷入的屬性弱點，全隊打那個屬性 +10%'], ['精靈的回禮', '你 4 格內的隊友打出屬性傷害時 8% 讓目標陷入該屬性弱點 3 秒（次元：全隊 6%）']],
        s: [['四元聖劍：單體四屬性各 200%；目標原本有那個屬性弱點時，那一段 ×1.5 並延長弱點 3 秒', function (p, t) { WEAKS.forEach(function (e, i) { var w = hasWeakE(t, e); D(p, t, 2, { magic: true, ele: e, show: i === 0, add: w ? 0.5 : 0 }); if (w) weakEle(t, e, 3 + 3); }); }],
          ['元素審判：全場 400%，每隻陷入一種屬性弱點 5 秒；主目標一種、周圍的另一種（次元：照輪替分配，不重複）', function (p, t) { var k = Math.floor(Math.random() * 4); zone(p, t).forEach(function (x, i) { D(p, x, 4, { magic: true, show: i === 0 }); var e = FREE() ? WEAKS[(k + (x === t ? 0 : 1)) % 4] : WEAKS[(k + i) % 4]; weakEle(x, e, 5); }); }],
          ['精靈王之劍：15 秒內一般攻擊全部算屬性弱點；每第 5 下一般攻擊放出一道元素劍氣，一直線 3 格各 80%（次元：另外 1 隻 80%）', function (p) { Bt(p, 'elem', 15, 1); Wn(p, 'kingSword', 15); S(p).v2ksN = 0; }]] },
      radiant: { aura: [['聖光折射', '你的審判打中的怪，5 秒內全隊魔法傷害 +8%'], ['信仰之火', '你 4 格內的隊友每施放一次法術，你的審判冷卻 −0.5 秒（次元：全隊，−0.3 秒）']],
        s: [['天光審判：全場 450% 魔法；打中的不死、惡魔系 8 秒攻擊力 −20%，其他 −10%', function (p, t) { zone(p, t).forEach(function (x, i) { D(p, x, 4.5, { magic: true, show: i === 0 }); weakT(x, /不死|惡魔/.test(String(x.race || '')) ? 0.2 : 0.1, 8); }); }],
          ['聖光之雨：8 秒內每秒 120% 魔法；雨落在主目標所在的 4×4、固定在地上，站在雨裡的隊友每秒回 1%（次元：全場每秒 84%，全隊每秒回 0.7%）', function (p, t) { var q = pt(t); Wn(p, 'rain', 8, q ? { x: q.x, y: q.y } : null); S(p).v2rainAt = now(); }],
          ['神罰：單體 900% 魔法，昏迷 2 秒（王改成易傷）；衝擊把周圍 1 格的怪往外推 1 格（次元：另外 2 隻 1 秒內受到的傷害 +10%）', function (p, t) { D(p, t, 9, { magic: true }); X.stun(p, t, 2); var c = pt(t); if (FREE()) foes().filter(function (m) { return m !== t && dist(m, t) <= 1; }).forEach(function (m) { push(m, c, 1); }); else others(t, 2).forEach(vuln10); }]] }
    },
    darkknight: {
      avenger: { aura: [['復仇契約', '隊友被打時，打他的那隻怪 5 秒內受到你的劍氣 +30%'], ['苦痛回饋', '你 4 格內的隊友單下受到超過最大 HP 10% 的傷害時，你得到 1 隻虛空的使魔（15 秒一次）（次元：全隊都算，20 秒一次）']],
        s: [['復仇昏迷：300% 並昏迷 2 秒（王改成易傷）；優先打最後一隻打你的怪，牠昏迷期間攻擊力 −15%', function (p, t) { var x = alive(S(p).v2lastMob) ? S(p).v2lastMob : t; D(p, x, 3); X.stun(p, x, 2); weakT(x, 0.15, 2); }],
          ['幻影迴避：10 秒內受到的傷害 −50%；期間每次迴避，下一刀 +30%，並閃到打你的那隻怪背後（次元：只有下一刀 +30%）', function (p) { SE(p).evoBuf = now() + 10; Wn(p, 'phantom', 10); }],
          ['卡呂普索・墜：全場 900%；最近 60 秒你每受到 10% 最大 HP 的傷害，這一招 +5%（最多 +30%）', function (p, t) { var hurt = painSum(p), a = Math.min(0.3, 0.05 * Math.floor(hurt / Math.max(1, N(p.mhp) * 0.1))); ZD(p, t, 9, { magic: true, add: a }); }]] },
      demon: { aura: [['血之盛宴', '你吸到的 HP 有 10% 分給 HP 最低的隊友'], ['獻祭', '你 4 格內的隊友打倒怪時，你下一次攻擊的吸血 ×2（次元：全隊都算）']],
        s: [['深淵黑手：目標 15 秒內受到的傷害 +20%，8 秒緩速 15%；黑手把目標拉到你面前（次元：改成 1 秒內受到的傷害再 +10%）', function (p, t) { X.deb(t, 'vuln', 0.2, 15); slowT(t, 0.15, 8); if (FREE()) pull(t, pt(p), 8); else vuln10(t); }],
          ['變形怪王・醒：15 秒內每次攻擊 20% 連打 2 下、吸血 5%；期間打倒怪立刻得到 1 隻虛空的使魔', function (p) { SE(p).evoLeech = now() + 15; Wn(p, 'morph', 15); }],
          ['虛空吞噬：單體 1200% 魔法，回復造成傷害的 30%；回復溢出的量變成護盾（最多 20% 最大 HP，10 秒）', function (p, t) { var v = D(p, t, 12, { magic: true }), h = v * 0.3, room = N(p.mhp) - N(p.hp); X.heal(p, h); if (h > room) shieldTo(p, h - room, N(p.mhp) * 0.2, 10); }]] },
      steel: { aura: [['黑鋼之壁', '站在你身後 2 格內的隊友受到的傷害 −8%（次元：後排隊友）'], ['鋼鐵誓約', '隊友被打時，你 5% 機率對打他的怪反擊 100%（每秒最多 1 次）']],
        s: [['黑鋼反擊：10 秒內被打就反擊 200%；反擊打中的怪 8 秒攻速 −15%', function (p) { Bt(p, 'counter', 10, 2); Wn(p, 'steelSlow', 10); }],
          ['鋼之意志：12 秒內受到的傷害 −40%；你周圍 2 格的怪被嘲諷來打你（次元：主目標和另外 1 隻）', function (p, t) { Bt(p, 'taken', 12, 0.4); (FREE() ? within(pt(p), 2) : (t ? [t].concat(others(t, 1)) : [])).forEach(function (m) { taunt(m, 12); }); }],
          ['黑鋼斷罪：單體 700%，對剛打過你的目標再 ×1.5；斬擊往前一直線 3 格各 50%（次元：另外 1 隻 50%）', function (p, t) { var sc = S(p).v2lastMob === t ? 10.5 : 7; D(p, t, sc); (FREE() ? line(t, 3) : others(t, 1)).forEach(function (m) { D(p, m, sc * 0.5, { show: false }); }); }]] },
      curse: { aura: [['闇咒蔓延', '你的劍氣打中的怪，5 秒內全隊魔法傷害 +6%'], ['咒力回收', '你 4 格內的隊友打中被詛咒的怪，你的下一道劍氣 +10%（最多 +30%）（次元：全隊都算）']],
        s: [['深淵劍雨：全場 400% 魔法；劍雨在主目標周圍留下 3 秒闇沼，裡面的怪緩速 15%（次元：全場緩速 15%，3 秒）', function (p, t) { ZD(p, t, 4, { magic: true }); if (FREE()) { var q = pt(t); Wn(p, 'bog', 3, q ? { x: q.x, y: q.y } : null); } else foes().forEach(function (m) { slowT(m, 0.15, 3); }); }],
          ['闇之詛咒：全場 10 秒內受到的傷害 +20%、攻擊力 −10%（8 秒）；詛咒期間被打倒的怪炸開，周圍 1 格再 100%（次元：另外 1 隻）', function (p, t) { zone(p, t).forEach(function (x) { X.deb(x, 'vuln', 0.2, 10); mOn(x, 'curse', 10, p); weakT(x, 0.1, 8); }); }],
          ['終焉劍：全場 700% 魔法；身上有詛咒的怪 +25%，打完清掉詛咒', function (p, t) { zone(p, t).forEach(function (x, i) { var c = mV(x, 'curse'); D(p, x, 7, { magic: true, show: i === 0, add: c ? 0.25 : 0 }); if (c) { mv(x).curse = null; X.deb(x, 'vuln', 0, 0); } }); }]] },
      drake: { aura: [['龍魂共鳴', '你吸血時，全隊 3 秒內對龍系怪傷害 +8%'], ['闇鱗', '你 4 格內的隊友每命中 8 下，你的下一道劍氣 +20%（次元：全隊都算，+15%）']],
        s: [['闇龍吐息：全場 400% 魔法，傷害的 15% 轉成 HP；打中的怪 8 秒攻速 −10%', function (p, t) { var v = 0; zone(p, t).forEach(function (x, i) { v += D(p, x, 4, { magic: true, show: i === 0 }); aspdT(x, 0.1, 8); }); X.heal(p, v * 0.15); }],
          ['龍魂附身：12 秒內造成的傷害 ×1.5、吸血 ×2；期間每道劍氣都吸 4% 的血', function (p) { Bt(p, 'dmg', 12, 0.5); Bt(p, 'leech2', 12, 1); Wn(p, 'drakeWave', 12); }],
          ['闇龍天降：單體 900%；落地時周圍 1 格的怪各 200%（次元：另外 2 隻各 200%）', function (p, t) { D(p, t, 9); (FREE() ? foes().filter(function (m) { return m !== t && dist(m, t) <= 1; }) : others(t, 2)).forEach(function (m) { D(p, m, 2, { show: false }); }); }]] }
    },
    runeblade: {
      ace: { aura: [['節奏', '你的攻擊適應每 2 階，全隊打你正在打的那隻怪傷害 +1%（最多 +3%）'], ['接力', '你 4 格內的隊友打中你的主目標時，你的攻擊適應 15% 再 +1 階（次元：全隊 10%）']],
        s: [['符石陣：全場 300% 並昏迷 1 秒（王改成易傷）；符石陣固定在地上 3 秒，裡面的怪攻速 −15%（次元：全場）', function (p, t) { zone(p, t).forEach(function (x, i) { D(p, x, 3, { magic: true, show: i === 0 }); X.stun(p, x, 1); aspdT(x, 0.15, 3); }); }],
          ['刀劍亂舞：單體連斬 8 下各 120%；第 8 下把目標擊退 1 格（次元：改成 1 秒內受到的傷害 +10%，攻擊適應 +1 階）', function (p, t) { for (var i = 0; i < 8; i++) D(p, t, 1.2, { show: i === 0 }); if (FREE()) push(t, pt(p), 1); else { vuln10(t); adaptAdd(p, 1); } }],
          ['三位一體・極：單體 1000%；攻擊適應滿階時施放，這一招算 3 次命中（各疊適應、各觸發符石打擊這類被動）', function (p, t) { var full = N(S(p).cnt.adapt) >= adaptMax(p), v = D(p, t, 10); if (full) { adaptAdd(p, 1); for (var k = 0; k < 3; k++) (p.skills || []).forEach(function (id) { var s = SK[id]; if (s && s.hit && s.cls === 'runeblade' && id !== 'sk_aw_runeblade_weapon') try { s.hit(p, t, v / 3, { kind: 'melee' }, S(p)); } catch (e) {} }); } }]] },
      life: { aura: [['生命之泉', '站在你 4 格內的隊友每 5 秒回 1% HP（次元：全隊 0.7%）'], ['生生不息', '隊友被治療時，你的 LFE +5，10 秒（最多 +25）']],
        s: [['生命流・湧：全隊回復 20% HP；你 4 格內的隊友多回 5%（次元：前排隊友多回 5%）', function (p) { team().forEach(function (a) { var x = FREE() ? (dist(a, p) <= 4 ? 0.25 : 0.2) : (isFront(a) ? 0.25 : 0.2); healTo(a, N(a.mhp) * x); }); }],
          ['生命護盾：10 秒內受到的傷害 −40%；你每被打一下，HP 最低的隊友回 1%', function (p) { SE(p).evoBuf = now() + 10; Wn(p, 'lifeShield', 10); }],
          ['世界樹之息：全隊回滿 HP，10 秒內受到的傷害 −30%；腳下長出世界樹 10 秒，樹 6×6 內的隊友死亡會保留 1 HP 一次（次元：全隊各一次）', function (p) { X.areaHeal(p, 1); SE(p).evoBuf = now() + 10; var q = pt(p); Wn(p, 'tree', 10, q ? { x: q.x, y: q.y } : null); S(p).v2treeUsed = new WeakSet(); }]] },
      rune: { aura: [['符文共振', '你的符石爆裂打中的怪，5 秒內全隊魔法傷害 +8%'], ['刻文', '你 4 格內的隊友施放法術時，你的下一次符石爆裂 +10%（最多 +30%）（次元：全隊都算）']],
        s: [['符文風暴：全場 400% 魔法；打中的怪 8 秒攻擊力 −10%、緩速 10%', function (p, t) { zone(p, t).forEach(function (x, i) { D(p, x, 4, { magic: true, show: i === 0 }); weakT(x, 0.1, 8); slowT(x, 0.1, 8); }); }],
          ['符文刻印：全場 10 秒內受到的傷害 +20%；刻印刻在主目標周圍 3×3 的地上，怪走出去就沒有（次元：全場，刻印期間被打倒的怪把刻印傳給另外 1 隻）', function (p, t) { var q = pt(t); zone(p, t).forEach(function (x) { X.deb(x, 'vuln', 0.2, 10); mOn(x, 'rune', 10, p); }); Wn(p, 'runeGround', 10, q ? { x: q.x, y: q.y } : null); }],
          ['古符解放：符石爆裂立刻連放 5 次，輪流打不同的怪', function (p, t) { var sc = 1 + X.LFE(p) * 3 / Math.max(1, X.base(p)), l = zone(p, t); if (!l.length) l = [t]; for (var i = 0; i < 5; i++) D(p, l[i % l.length], sc, { magic: true, src: 'rburst', show: i === 0 }); }]] },
      shadow: { aura: [['影步共享', '你迴避成功時，全隊 3 秒內打那隻怪傷害 +6%'], ['影子回聲', '你 4 格內的隊友迴避成功，你的下一擊 +25%（8 秒一次）（次元：全隊，10 秒一次）']],
        s: [['影刃千斬：單體 10 段各 70%；每一下都從背後砍，各 +25%（次元：每 3 下算 1 次）', function (p, t) { for (var i = 0; i < 10; i++) D(p, t, 0.7, { show: i === 0, add: (FREE() || i % 3 === 2) ? 0.25 : 0 }); }],
          ['影遁：5 秒內必定迴避一般攻擊；每迴避一次，打你的怪 8 秒攻擊力 −5%（最多 −20%）', function (p) { Bt(p, 'dodge', 5, 1); }],
          ['影舞：全場 500%，每隻 30% 機率再打一次；打完停在主目標背後，下一擊 +25%（次元：只有下一擊 +25%）', function (p, t) { zone(p, t).forEach(function (x, i) { D(p, x, 5, { show: i === 0 }); if (chance(0.3)) D(p, x, 5, { show: false }); }); if (FREE() && t) { var L = pt(p), q = pt(t); if (L && q) blink({ x: q.x + Math.sign(q.x - L.x), y: q.y + Math.sign(q.y - L.y) }); } S(p).v2next = 0.25; }]] },
      mirror: { aura: [['鏡像掩護', '你的幻影在場時，全隊受到的單體攻擊 −6%'], ['虛影接替', '你 4 格內的隊友 HP 低於 30% 時，你的一個幻影跑過去替他擋 1 次（15 秒一次）（次元：全隊，20 秒一次）']],
        s: [['鏡花劍舞：召喚 2 個幻影 15 秒，各打你一般攻擊的 40%；幻影站在主目標兩側，各吸引 1 隻周圍的怪（每隻替你擋 3 下）（次元：幻影各替一位前排隊友擋 1 次攻擊）', function (p, t) { Bt(p, 'clone', 15, 0.4); lure(p, t, 15); }],
          ['幻境：全場 10 秒內造成的傷害 −30%、緩速 10%；期間打你的怪 10% 打到幻影', function (p, t) { zone(p, t).forEach(function (x) { X.deb(x, 'weak', 0.3, 10); slowT(x, 0.1, 10); }); Wn(p, 'illusion', 10); }],
          ['千影劍：全場 600%；場上每個幻影讓這一招 +15%，打完幻影時間重置成 15 秒', function (p, t) { var c = Bv(p, 'clone'); ZD(p, t, 6, { add: c ? 0.3 : 0 }); if (c) Bt(p, 'clone', 15, c); }]] }
    }
  };
  var WEAKS = ['fire', 'water', 'wind', 'earth'];
  var weakEle = function (m, e, sec) { status(m, e + 'Vulnerability', sec || 5, 0.2); };
  var hasWeakE = function (m, e) { try { var a = R(); return !!(a && a.hasStatus(m, e + 'Vulnerability')); } catch (er) { return false; } };
  var isDragon = function (m) { return !!(m && (/安塔瑞斯|法利昂|林德拜爾|巴拉卡斯/.test(m.n || '') || /^(龍|飛龍|龍龜)$/.test(m.race || ''))); };
  
  var LURE = new WeakMap(), BLOCK = new WeakMap();
  var lure = function (p, t, sec) {
    if (FREE()) others(t, 2).forEach(function (m) { LURE.set(m, { n: 3, u: now() + sec }); });
    else team().filter(isFront).forEach(function (a) { BLOCK.set(a, 1); });
  };
  
  var pain = function (p, v) { var s = S(p), l = s.v2pain || (s.v2pain = []); l.push([now(), v]); while (l.length && l[0][0] < now() - 60) l.shift(); };
  var painSum = function (p) { var l = S(p).v2pain || []; return l.reduce(function (a, x) { return x[0] >= now() - 60 ? a + x[1] : a; }, 0); };

  
  var PAS = {
    'berserker.rage.1': ['每次攻擊 10% 連打 2 下', { chain: 0.10 }],
    'berserker.rage.2': ['殺紅眼：連續打同一隻，每 5 下傷害 +2%（最多 +10%，換目標歸零）', { redeye: 1 }],
    'thunder.valk.2': ['女武神之眼：打觸電中的目標傷害 +8%', { dealt: function (p, t) { return shocked(t) ? 1.08 : 1; } }],
    'thunder.wind.2': ['每次攻擊 10% 連打 2 下，第二下是風屬性', { chain: 0.10, chainWind: 1 }],
    'thunder.sage.1': ['雷系主動技能 10% 免費再放一次', { recastThunder: 0.10 }],
    'thunder.sage.2': ['每次施法 10% 免費再放一次', { recast: 0.10 }],
    'runeblade.rune.2': ['符石爆裂 10% 免費再放一次', { recastBurst: 0.10 }],
    'runeblade.shadow.2': ['影舞步：每次迴避疊 1 層，每層傷害 +2%（最多 5 層，被打中歸零）', { shadowStep: 1 }]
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
        if (c > 0 && chance(c) && s.run) { S0.v2recasting = true; try { s.run(p, X.target(), S0); X.pop(p, 'recast', s.n + '（免費再放）', '#a5f3fc'); } finally { S0.v2recasting = false; } }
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
    var h = '<div class="ax-note">【大絕連動】' + esc(LINK_TXT[p.cls] || '') + '。</div>';
    Object.keys(R0).forEach(function (k) { var r = R0[k]; if (r.aura) h += '<div class="ax-desc"><b>' + esc(r.n) + '的光環</b>：' + r.aura.map(function (a) { return esc(a.n) + '（' + esc(a.d) + '）'; }).join('；') + '</div>'; });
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
        var li = function (x) { return '<div class="m-wiki-desc" style="margin-top:4px;">・' + x + '</div>'; };
        var rows = [];
        ORD.forEach(function (c) { if (!CLS[c]) return; [E.ROUTES[c] || {}, TR.ROUTES[c] || {}].forEach(function (R0) { Object.keys(R0).forEach(function (k) { var r = R0[k]; if (r.aura) rows.push([esc(CLS[c].n), '<b>' + esc(r.n) + '</b>', r.aura.map(function (a) { return '<b>' + esc(a.n) + '</b>：' + esc(a.d); }).join('<br>')]); }); }); });
        var tb = (H && H.tbl) ? H.tbl(['職業', '流派', '光環'], rows) : '<table class="m-wiki-tbl"><tr><th>職業</th><th>流派</th><th>光環</th></tr>' + rows.map(function (r) { return '<tr><td>' + r.join('</td><td>') + '</td></tr>'; }).join('') + '</table>';
        var body = li('選了覺醒進化或覺醒轉職的流派（第一段起），就帶著這條流派的兩個光環；傭兵帶的也算，效果給全隊。') +
          li('說明裡寫到幾格內、身後、一直線、地面的，改用括號裡「次元：」的效果；「全場」是場上最多 8 隻；我方照隊伍順序分前排、後排（前一半是前排）。') +
          li('大絕連動（每個覺醒職業不管選哪條流派都有）：') + ORD.filter(function (c) { return CLS[c]; }).map(function (c) { return li('<b>' + esc(CLS[c].n) + '</b>：' + esc(LINK_TXT[c]) + '。'); }).join('') + tb;
        h += '<div class="m-wiki-card"><div class="m-wiki-name">流派光環與大絕連動</div>' + body + '</div>';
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
  var li = function (x) { return '<div class="m-wiki-desc" style="margin-top:4px;">・' + x + '</div>'; };
  var BASE_N = { knight: '騎士', mage: '法師', elf: '妖精', dark: '黑暗妖精', illusion: '幻術士', dragon: '龍騎士', warrior: '戰士', royal: '王族' };
  var WEAPONS = { berserker: '雙手鈍器、雙手矛、單手鈍器、雙斧（拿這些也能帶盾）', thunder: '單手劍、單手矛、雙手矛', paladin: '單手劍、雙手劍', darkknight: '單手劍、雙手劍（不能拿雙刀、鋼爪）', runeblade: '單手劍（任何單手劍都算符石劍）' };
  var ORDER = ['berserker', 'thunder', 'paladin', 'darkknight', 'runeblade'];

  W.__afkAwakenWiki = function (H) {
    var A = W.__afkAwaken, E = W.__afkAwakenExt, T = W.__afkAwakenTransfer; if (!A) return '<div class="m-wiki-note">還沒開放。</div>';
    var tbl = (H && H.tbl) || function (head, rows) { return '<table class="m-wiki-tbl"><tr>' + head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; };
    var CLS = A.CLS, cls = ORDER.filter(function (c) { return CLS[c]; });
    var h = '<div class="m-wiki-note">五個本職可以覺醒成全新的職業。覺醒之後等於一個新職業，要從 Lv1 重新練起，有自己的技能、精通、技藝、技能強化、覺醒進化與覺醒轉職。</div>';

    h += card('怎麼覺醒',
      li('到席琳神殿找「<b>覺醒導師 伊瑟拉</b>」，交出<b>原職業 0 轉 Lv100 的角色魂魄 5 顆</b>（魂魄在扎爾那裡封存，魂魄簿共用）。') +
      li('要在村莊或席琳神殿、角色沒有死亡、而且先解除所有傭兵僱用。') +
      li('覺醒後回到 <b>Lv1、0 轉</b>；本職的技能、魔法、職業進化、融合轉職、大絕、職業精通、技能強化（薇爾娜的三個階段）都會拿掉，天賦與巔峰也跟著重新累積。這是永久的，不能變回本職。') +
      li('本職的裝備照樣能穿，另外多了覺醒職業的武器（見下表）。臂甲、盾都能用。') +
      li('覺醒後女神挑戰重新來過：要再打一次一轉女神才能轉生。覺醒職業的能力配點上限是 200（不用等轉生）。') +
      li('覺醒職業有自己的八方向戰鬥動畫與立繪；在戰場上平常顯示覺醒職業的樣子，變身時改顯示變身外觀（有變身動畫的才換）。') +
      li('覺醒職業的昏迷技能對王不會昏迷，改成<b>王受到的傷害 ×1.65，持續 3 秒</b>（同一隻王每 12 秒最多一次）。') +
      li('覺醒職業當傭兵時，技能、精通、技藝、技能強化、覺醒進化、覺醒轉職全部有效。'));

    h += card('五個覺醒職業', tbl(['本職', '覺醒職業', '主要能力', '另外能拿的武器'], cls.map(function (c) { return [esc(BASE_N[CLS[c].base] || CLS[c].base), '<b>' + esc(CLS[c].n) + '</b>', esc(CLS[c].main || ''), esc(WEAPONS[c] || '')]; }))
      + li('魔劍士的 LFE（生命）＝體質＋等級÷5，很多技能的傷害跟它有關。雷神拿矛時鎖鏈閃光多打 1 隻。'));

    h += card('技能與技能書', li('每個覺醒職業的技能（效果、學習等級、技能書怎麼取得）在「<b>職業魔法</b>」分頁，選上面的職業就看得到。') + li('一般：覺醒導師用金幣買。英雄：Lv50～80 的王 2%。傳說：Lv80 以上的王 1%（Lv80 學）。神話：次元裂縫難度的副本（次元裂縫的多人副本、單人副本的次元裂縫難度），覺醒職業掉自己職業的書（Lv90 學）。')
      + li('覺醒導師「神話法術書」分頁：覺醒職業 神話法術書碎片 ×100 → 失去光芒的覺醒職業 神話法術書 ×1；失去光芒的法術書 ×10＋神話技能秘笈（或傳說技能秘笈）×1 → 自己職業的一本神話（或傳說）法術書。')
      + li('碎片、傳說技能秘笈：單人副本（夢域鏡難度）的王各 0.1%。失去光芒的法術書 0.01%、神話技能秘笈 0.1%：單人副本（次元裂縫難度）的王、次元裂縫的多人副本王。'));

    h += card('職業精通、技藝精通', li('職業精通（Lv50 打飛龍後，威頓村 漢，四選一）看「<b>職業專精</b>」分頁；技藝精通（1 轉後，燃柳村 奧拉奇里亞，二選一）看「<b>轉生技藝</b>」分頁。兩個分頁上面都可以選覺醒職業。'));
    
    if (E && E.SIGS) h += card('技能強化（席琳神殿 薇爾娜「技能強化」）', li('薇爾娜的三階段強化對覺醒技能也有效。每個覺醒職業另有 3 個招牌技能，每階段傷害再 +15%／+30%／+50%，第三階段招牌主動技能冷卻 −20%。')
      + tbl(['職業', '招牌技能'], cls.map(function (c) { var s = E.SIGS[c] || []; return [esc(CLS[c].n), esc(s.slice(3).join('、'))]; })));
    
    var routeTbl = function (R, donor) {
      return [].concat.apply([], cls.map(function (c) { var rs = R[c] || {}; return Object.keys(rs).map(function (k) { var r = rs[k];
        return [esc(CLS[c].n), '<b>' + esc(r.n) + '</b>（' + esc(r.d || '') + '）' + (donor && r.donor ? '<br>融合：' + esc(BASE_N[r.donor] || r.donor) : ''),
          (r.s || []).map(function (s, i) { return '第' + '一二三'.charAt(i) + '段：' + esc(s.p || '') + '<br>　大絕「' + esc(s.u || '') + '」'; }).join('<br>')]; }); }));
    };
    if (E && E.ROUTES) h += card('覺醒進化（覺醒導師「覺醒進化」分頁）',
      li('每個覺醒職業兩條流派選一條，分三段；每段一個被動＋一招大絕（戰鬥中自動施放，冷卻 60 秒）。') +
      li('原職業對照：狂戰士＝戰士、雷神＝法師、神聖劍士＝騎士、暗黑騎士＝黑暗妖精、魔劍士＝龍騎士。') +
      li('條件：第一段 Lv50、第二段 1 轉、第三段 2 轉。每段要 3 顆 Lv100 魂魄：<b>覺醒前的原職業</b> 0 轉、1 轉、2 轉各 1 顆（例如雷神交法師魂魄），不用覺醒職業的魂魄。三段共 9 顆。') +
      li('跟「覺醒轉職」只能二選一，選定後永久固定。') + tbl(['職業', '流派', '三段的被動與大絕'], routeTbl(E.ROUTES, false)));
    if (T && T.ROUTES) h += card('覺醒轉職（覺醒導師「覺醒轉職」分頁）',
      li('每個覺醒職業 3 條融合流派，分三段；每段一個被動＋一招大絕。') +
      li('條件同覺醒進化（Lv50／1 轉／2 轉）。每段要 4 顆 Lv100 魂魄：<b>覺醒前的原職業</b> 0 轉、1 轉、2 轉各 1 顆，再加 <b>覺醒職業本身</b> 1 顆（第一段交 0 轉、第二段交 1 轉、第三段交 2 轉）。三段共 12 顆。') +
      li('例：雷神轉風雷射手，第一段交法師 0／1／2 轉各 1 顆＋雷神 0 轉 1 顆；第二段同樣的法師魂魄＋雷神 1 轉；第三段＋雷神 2 轉。') +
      li('覺醒職業可以封魂，但它的魂魄只能拿來做覺醒轉職。跟「覺醒進化」只能二選一。') + tbl(['職業', '流派', '三段的被動與大絕'], routeTbl(T.ROUTES, true)));
    return h;
  };
})(window);

}catch(e){try{console.error("[pack] afk-awaken-wiki.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items || !DB.mobs || !DB.maps || !W.__afkAwaken) { console.warn('[AFK-awaken-road] 缺少覺醒系統，略過'); return; }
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
  var CH_N = ['醒來的第一天', '舊的武器', '聲音', '兩個名字', '本職的殘影'];
  var ROAD = {
    berserker: { guide: { id: 'npc_awq_berserker', n: '斷斧的瓦爾格', town: 'town_heine', near: 'npc_duwen' }, baseN: '戰士', echo: '戰士的殘影', main: 'str', mainN: '力量',
      line: '「斧頭斷了，人還在，那就繼續砍。」',
      c1: ['elf_forest'], c2: '巴土瑟', c3: ['rastabad_beast'], c4: ['巴風特', '古代巨人'],
      wpn: { src: 'wpn_giantaxe', n: '覺醒的裂地巨斧' },
      story: [
        '你醒來的時候手裡是空的。當戰士那幾世的回憶碎成了片，散在妖魔森林——妖魔聞得到你身上的舊血，搶著把它們吞下去。打倒牠們，把碎片撿回來。',
        '你當戰士時用的那把斧頭，被古魯丁地監的巴土瑟撿走，掛在牠的王座上當戰利品。去拿回來。不是為了再用它，是為了跟它道別。',
        '魔獸訓練場的吼聲裡混著別的聲音：前三世的你在喊。收集二十聲，你會聽懂自己當初為什麼要拿起斧頭。',
        '巴風特記得你當戰士時的名字，古代巨人記得你現在的名字。兩個都打倒，兩個名字才會合成一個。',
        '最後一個擋在你面前的，是當年那個戰士。他不會讓路——因為他就是你。'
      ], end: '瓦爾格把斷斧插進土裡：「好了，你現在只是你自己。」' },
    thunder: { guide: { id: 'npc_awq_thunder', n: '雷鳴的伊格涅', town: 'town_ivory_tower', near: 'npc_taras', pos: [27, 32] }, baseN: '法師', echo: '法師的殘影', main: 'int', mainN: '智力',
      line: '「法術是借來的，雷是你自己的。」',
      c1: ['windwood'], c2: '伊弗利特', c3: ['zone_39', 'zone_40', 'zone_41'], c4: ['冰魔', '風龍的謝托雷'],
      wpn: { src: 'wpn_spear_rasta', n: '覺醒的落雷之矛', cast: true },
      story: [
        '覺醒那一刻，你當法師時背下的咒文全散了，被風木的風捲走，落在那裡的怪物身上。把那些咒文的碎片找回來——你不會再用它們，但你得記得自己是從哪裡走來的。',
        '火龍窟的伊弗利特吞過一根法杖，那是你當法師時的法杖。打倒牠，讓那根法杖燒乾淨。',
        '象牙塔的高樓層，到處都是你前幾世留下的低語。收集二十聲，你會聽見第一道雷是怎麼落下的。',
        '冰魔讓你想起法師時的冷靜，風龍的謝托雷讓你想起雷神的暴烈。兩個都打倒，你才不必再選。',
        '最後擋在你面前的，是當年那個法師。他會用你最熟的法術對付你。'
      ], end: '伊格涅仰頭看著塔頂的雷雲：「聽到了嗎？那是你的聲音。」' },
    paladin: { guide: { id: 'npc_awq_paladin', n: '守誓者 卡西安', town: 'town_silver_knight', near: 'npc_ricky' }, baseN: '騎士', echo: '騎士的殘影', main: 'str', mainN: '力量',
      line: '「劍是誓言，盾是誓言被遵守的證明。」',
      c1: ['gludio'], c2: '卡士柏', c3: ['zone_08', 'zone_09', 'zone_10'], c4: ['死亡騎士', '深淵之主'],
      wpn: { src: 'wpn_2hsword', n: '覺醒的守誓大劍' },
      story: [
        '你當騎士時立過很多誓，覺醒時它們一句一句散了，落在古魯丁的怪物身上。去把那些誓言的碎片撿回來——守不住的誓，也該親手放下。',
        '卡士柏拿著一把騎士劍，劍柄上刻著你從前的名字。打倒牠，把劍從牠手上拿回來。',
        '古魯丁地監深處，回音裡有你前幾世立誓的聲音。收集二十聲，你會想起第一個誓是對誰立的。',
        '死亡騎士是騎士守不住誓的樣子，深淵之主是神聖劍士最怕成為的樣子。兩個都打倒，你就知道自己站在哪一邊。',
        '最後擋在你面前的，是當年那個騎士。他立過的誓，你都還記得。'
      ], end: '卡西安把盾放在你腳邊：「從今天起，你不必再向誰證明了。」' },
    darkknight: { guide: { id: 'npc_awq_darkknight', n: '影縫的莉瑟', town: 'town_silent', near: 'npc_runde' }, baseN: '黑暗妖精', echo: '黑暗妖精的殘影', main: 'str', mainN: '力量',
      line: '「黑暗不是藏身處，是戰場。」',
      c1: ['silent_outer'], c2: '馬庫爾', c3: ['demon_temple'], c4: ['混沌', '死亡'],
      wpn: { src: 'wpn_greatsword', n: '覺醒的影縫大劍' },
      story: [
        '你當黑暗妖精時藏在影子裡的那些記憶，覺醒時全被扯了出來，散在沉默洞穴外面。把它們撿回來——從今以後，你不再躲。',
        '馬庫爾手上那對雙刀，是你當黑暗妖精時的武器。打倒牠，讓那對刀回到影子裡。',
        '魔族神殿裡有很多聲音在喊你的舊名字。收集二十聲，你會明白影子為什麼一直跟著你。',
        '混沌與死亡是暗影神殿的兩位主人。一位知道你過去躲在哪裡，一位知道你未來會走到哪裡。兩個都打倒。',
        '最後擋在你面前的，是當年那個黑暗妖精。他從來不正面出手——這一次你要逼他現身。'
      ], end: '莉瑟從影子裡走出來：「你看，光照到你了，影子還在。」' },
    runeblade: { guide: { id: 'npc_awq_runeblade', n: '符石匠 歐坦', town: 'town_behemoth', near: 'npc_procel' }, baseN: '龍騎士', echo: '龍騎士的殘影', main: 'str', mainN: '力量',
      line: '「龍給你力量，符石讓你記得怎麼用它。」',
      c1: ['dragon_valley'], c2: '飛龍', c3: ['zone_30', 'zone_31'], c4: ['火焰之影', '不死鳥'],
      wpn: { src: 'wpn_longsword', n: '覺醒的符文長劍', cast: true },
      story: [
        '覺醒時，你身上的龍血退了一半，退掉的那一半成了碎片，散在龍之谷。把碎片撿回來，我替你刻進符石。',
        '龍之谷的飛龍叼走了你當龍騎士時的劍。打倒牠，把劍拿回來，那上面的龍鱗紋路還用得到。',
        '龍之谷地監深處的龍吼裡有你前幾世的聲音。收集二十聲，符石才會記得它該記的事。',
        '火焰之影燒過龍騎士的血，不死鳥燒不死。兩個都打倒，你的血和符石才會合在一起。',
        '最後擋在你面前的，是當年那個龍騎士。他身上有完整的龍血——你沒有，但你有符石。'
      ], end: '歐坦把最後一顆符石按進你的劍柄：「刻好了。這一顆，刻的是你自己。」' }
  };
  var ORDER = ['berserker', 'thunder', 'paladin', 'darkknight', 'runeblade'];
  var C1_KILLS = 100, C1_ITEMS = 10, C1_RATE = 0.12, C3_KILLS = 300, C3_ITEMS = 20, C3_RATE = 0.08, GOLD1 = 500000, DIA3 = 300, EN1 = 7, BOOK_GOLD = 100000;
  var itemN1 = function (r) { return r.baseN + '的回憶碎片'; };
  var ITEM3 = '輪迴的聲音';

  
  var wpnId = function (cls) { return 'afk_awq_wpn_' + cls; };
  var cloakId = function (cls, t) { return 'afk_awq_cloak' + t + '_' + cls; };
  ORDER.forEach(function (cls) {
    var r = ROAD[cls], w = r.wpn, s = DB.items[w.src], id = wpnId(cls);
    if (s && !DB.items[id]) {
      var d = JSON.parse(JSON.stringify(s));
      d.img = typeof getIconUrl === 'function' ? getIconUrl(s) : s.img;
      ['legend', 'relic', 'procSkill', 'procRate', 'procRateBase', 'procRatePerEn', 'spellProc', 'gachaWeight', 'set'].forEach(function (k) { delete d[k]; });
      Object.assign(d, { n: w.n, req: cls, safe: 0, p: 1000, gachaWeight: 0, noTrade: true, noSell: true, noEnhance: true, ttmiMaxLevel: 60, afkQuestWpn: 60, c: 'text-sky-300',
        d: CLS[cls].n + '專用。覺醒之路第 1 章的獎勵，拿到時就是 +' + EN1 + '，不能強化；Lv60 以下才能裝備（等級超過會自動卸下）。不能賣，不需要時可以在背包裡刪除。' });
      d.hit = N(d.hit) + 4; d.dmgBonus = N(d.dmgBonus) + 4;
      if (w.cast) { d.mdmg = N(d.mdmg) + 4; d.magicHit = N(d.magicHit) + 3; }
      DB.items[id] = d;
      try { if (typeof WEAPON_TAGS !== 'undefined' && WEAPON_TAGS[w.src] && !WEAPON_TAGS[id]) WEAPON_TAGS[id] = WEAPON_TAGS[w.src].slice ? WEAPON_TAGS[w.src].slice() : WEAPON_TAGS[w.src]; } catch (e) {}
    }
    var src1 = DB.items.arm_official_cloak, img1 = src1 && typeof getIconUrl === 'function' ? getIconUrl(src1) : (src1 && src1.img);
    [[1, 3, 1, 0, '覺醒披風', '第 2 章'], [2, 5, 2, 300, '覺醒披風・真', '第 4 章（升級）']].forEach(function (t) {
      var cid = cloakId(cls, t[0]); if (DB.items[cid]) return;
      var o = { n: t[4], type: 'arm', slot: 'cloak', req: cls, safe: 4, p: 1000, gachaWeight: 0, noTrade: true, noSell: true, ac: t[1], c: t[0] === 2 ? 'text-amber-300' : 'text-sky-300', img: img1,
        d: CLS[cls].n + '專用。覺醒之路' + t[5] + '的獎勵。AC −' + t[1] + '、' + r.mainN + ' +' + t[2] + (t[3] ? '、最大 HP +' + t[3] : '') + '。不能賣，不需要時可以在背包裡刪除。' };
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
    return out.slice(0, 3).join('／');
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
      got.push(DB.items[wpnId(p.cls)].n + ' +' + EN1, '金幣 ' + GOLD1.toLocaleString());
    } else if (i === 1) {
      var pick = bookList(p, '一般').filter(function (id) { return !learned(p, id) && !hasBook(p, SK[id].book); }).slice(0, 3);
      pick.forEach(function (id) { give(SK[id].book, 1); got.push(DB.items[SK[id].book].n); });
      if (pick.length < 3) { var g = (3 - pick.length) * BOOK_GOLD; p.gold = N(p.gold) + g; got.push('金幣 ' + g.toLocaleString() + '（技能書已經都有了）'); }
      give(cloakId(p.cls, 1), 1); got.push(DB.items[cloakId(p.cls, 1)].n);
    } else if (i === 2) {
      var s = SK[arg]; if (!s || s.cls !== p.cls || s.tier !== '英雄' || !DB.items[s.book]) return null;
      give(s.book, 1); got.push(DB.items[s.book].n);
      if (dia(DIA3)) got.push('龍之鑽石 ' + DIA3); else { p.gold = N(p.gold) + DIA3 * 1000; got.push('金幣 ' + (DIA3 * 1000).toLocaleString() + '（龍之鑽石帳戶暫時無法使用）'); }
    } else if (i === 3) {
      var c1 = cloakId(p.cls, 1), c2 = cloakId(p.cls, 2), done = false, eq = p.eq || {};
      Object.keys(eq).forEach(function (k) { var e = eq[k]; if (!done && e && e.id === c1) { e.id = c2; done = true; } });
      if (!done) (p.inv || []).forEach(function (x) { if (!done && x && x.id === c1) { x.id = c2; done = true; } });
      if (!done) give(c2, 1);
      got.push(DB.items[c2].n + (done ? '（原本的披風直接升級，強化值保留）' : ''));
      try { calcStats(); } catch (e) {}
    } else if (i === 4) {
      q.t = true; got.push('稱號「醒來的' + CLS[p.cls].n + '」');
    }
    return got;
  };

  
  var accept = function (i) {
    var p = P(); if (!isAw(p)) return '覺醒以後才能走這條路。';
    var q = store(p); if (cur(q) !== i || q.s[i] !== 0) return '';
    if (N(p.lv) < LV[i]) return '需要 Lv' + LV[i] + '。';
    q.s[i] = 1; q.k = 0; q.i = 0; q.b = {};
    sys('<span class="text-amber-300 font-bold">' + esc(ROAD[p.cls].guide.n) + '：</span>' + esc(ROAD[p.cls].story[i]));
    try { saveGame(); } catch (e) {}
    return '接下了第 ' + (i + 1) + ' 章「' + CH_N[i] + '」。';
  };
  var complete = function (i, arg) {
    var p = P(); if (!isAw(p)) return '';
    var q = store(p); if (q.s[i] !== 1 || !ready(p, q, i)) return '';
    var got = reward(p, q, i, arg); if (!got) return { err: '請選一本英雄技能書。' };
    q.s[i] = 2; q.k = 0; q.i = 0; q.b = {};
    sys('<span class="c-legend font-bold">覺醒之路第 ' + (i + 1) + ' 章「' + CH_N[i] + '」完成！</span><span class="text-amber-200">獲得：' + got.map(esc).join('、') + '。</span>');
    try { updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    return '第 ' + (i + 1) + ' 章完成：' + got.join('、') + '。';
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
        if (n.kills && n.maps.indexOf(at) >= 0 && m.race !== '建築') {
          if (q.k < n.kills) q.k++;
          var rate = i === 0 ? C1_RATE : C3_RATE;
          if (q.i < n.items && Math.random() < rate) { q.i++; sys('<span class="text-amber-200">覺醒之路：拿到「' + esc(n.itemN) + '」（' + q.i + '／' + n.items + '）。</span>'); }
          if (q.k === n.kills && q.i >= n.items) sys('<span class="text-emerald-300">覺醒之路第 ' + (i + 1) + ' 章的目標都完成了，回去找' + esc(R0.guide.n) + '。</span>');
        } else if (n.boss && n.boss.indexOf(m.n) >= 0 && !q.b[m.n]) {
          q.b[m.n] = 1;
          sys('<span class="text-emerald-300">覺醒之路：打倒了「' + esc(m.n) + '」。' + (ready(p, q, i) ? '回去找' + esc(R0.guide.n) + '。' : '') + '</span>');
        }
      } catch (e) { console.warn('[AFK-awaken-road] kill', e); }
      return r;
    };
  }

  
  var MAP = 'afk_awq_echo', MAPN = '輪迴的迴廊';
  DB.maps[MAP] = [];
  try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/1920x1080/時空裂痕戰場.jpg'; } catch (e) {}
  try { if (typeof MAP_DESC !== 'undefined' && !MAP_DESC[MAP]) MAP_DESC[MAP] = '三段輪迴疊在一起的地方，本職時的自己在這裡等你。'; } catch (e) {}
  try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = MAPN; } catch (e) {}
  var ECHO = { hp: 180000, ac: -70, mr: 70, dmg: [5, 60], db: 130, hit: 120, exp: 20000 };
  var TROLL = { berserker: 'troll_warrior', thunder: 'troll_mage', paladin: 'troll_knight', darkknight: 'troll_dark', runeblade: 'troll_dragon' };
  var AVB = { berserker: '戰士', thunder: '法師', paladin: '騎士', darkknight: '黑暗妖精', runeblade: '龍騎士' };
  var hasArt = function (name) { try { return typeof ANIM_MANIFEST !== 'undefined' && !!ANIM_MANIFEST['assets/anim/' + name]; } catch (e) { return false; } };
  var buildEcho = function (p) {
    var r = ROAD[p.cls], t = DB.mobs[TROLL[p.cls]] || DB.mobs.troll_warrior, m = JSON.parse(JSON.stringify(t));
    ['trollPlayer', 'scale', 'wild', 'regenFix'].forEach(function (k) { delete m[k]; });
    var fem = /女|公主/.test(String(p.awkAvatar || p.avatar || ''));
    Object.assign(m, { n: r.echo, lv: 80, race: '不死', beh: '主動', boss: true, e: 'none', hp: ECHO.hp, ac: ECHO.ac, mr: ECHO.mr, dmg: ECHO.dmg.slice(), db: ECHO.db, hit: ECHO.hit,
      exp: ECHO.exp, goldMin: 0, goldMax: 0, noCharm: true, afkAwqEcho: 1 });
    m.atkSpd = Math.max(0.5, Math.min(1.5, N(t.atkSpd) * 3 || 1));
    ['mag', 'mag2', 'mag3', 'mag4', 'mag5'].forEach(function (k) { var g = m[k]; if (!g) return; if (g.dmg) { g.dmg = [5, 60]; g.db = 100 + 40 * (N(g.dbLvMult) || 1); delete g.dbLv; delete g.dbLvMult; } });
    if (m.onHitPoison) m.onHitPoison.d = 120;
    var av = (fem ? '女' : '男') + AVB[p.cls];
    m._pvpAvatar = av; m.img = 'assets/classanim/' + av + 'F/unarmed_idle_0.png';
    try {
      if (typeof MOB_ANIM_NAMES !== 'undefined' && typeof MOB_ANIM_ALIAS !== 'undefined') {
        if (hasArt(m.n)) { if (MOB_ANIM_ALIAS[m.n]) { delete MOB_ANIM_ALIAS[m.n]; try { delete _mobAnimCache[m.n]; } catch (e) {} } MOB_ANIM_NAMES.add(m.n); }
        else {
          var dir = '玩家' + av;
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
        + 'body.afk-awq-solo #squad-tab-team::before{content:"隊員在門外等你。";display:block;padding:8px;color:#c4b5fd;font-size:13px}';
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
    var p = P(); if (!isAw(p)) return '覺醒以後才能走這條路。';
    var q = store(p);
    if (q.s[4] !== 1) return '';
    if (q.f5 === dayKey()) return '今天已經跟殘影交手過了，明天（台灣時間 00:00 以後）再來。';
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
    sys('<span class="font-bold" style="color:#c4b5fd">【' + MAPN + '】</span>隊員停在門外。迴廊盡頭站著一個熟悉的身影——' + esc(ROAD[p.cls].echo) + '。');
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
            sys('<span class="c-legend font-bold">覺醒之路第 5 章「' + CH_N[4] + '」完成！</span><span class="text-amber-200">' + esc(ROAD[p.cls].echo) + '散成光點，落回你身上。獲得：' + got.map(esc).join('、') + '。</span>');
            sys('<span class="text-amber-200">' + esc(ROAD[p.cls].end) + '</span>');
            sys('<span style="color:#f0c4f5">伊瑟拉的聲音從很遠的地方傳來：「三段輪迴的魂魄，終於只剩下一個你。歡迎醒來。」</span>');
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
        sys('<span class="text-red-400 font-bold">你被' + esc(ROAD[p.cls].echo) + '打倒了……</span><span class="text-slate-300">（覺醒之路：不損失經驗，明天可以再挑戰）</span>');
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
      if (!t.npcs.some(function (n) { return n.id === g.id; })) t.npcs.push({ id: g.id, n: g.n, title: '覺醒之路', type: 'quest', d: CLS[cls].n + '的引路人。' + ROAD[cls].line });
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

  
  var STN = ['未接取', '進行中', '已完成'];
  var cnt = function (a, b) { return '<b style="color:' + (a >= b ? '#4ade80' : '#fca5a5') + '">' + Math.min(a, b) + '</b>／' + b; };
  var html = function (p, attr, inGuide) {
    var K = W.__afkNpcKit; if (K && K.css) K.css();
    var h = '';
    if (!isAw(p)) {
      h += '<div class="ax-h">覺醒之路</div><div class="ax-desc">覺醒以後，引路人才會為你帶路。五個覺醒職業的引路人：</div>';
      ORDER.forEach(function (c) { var g = ROAD[c].guide; h += '<div class="ax-note">' + esc(CLS[c].n) + '：' + esc(g.n) + '（' + esc(mapN(g.town)) + '）</div>'; });
      return h;
    }
    var r = ROAD[p.cls], q = store(p), ci = cur(q), btn = function (act, label, ok, arg) { return '<button type="button" ' + attr + '="' + act + '"' + (arg != null ? ' data-aw-arg="' + esc(arg) + '"' : '') + (ok ? '' : ' disabled') + '>' + label + '</button>'; };
    h += '<div class="ax-h">覺醒之路・' + esc(CLS[p.cls].n) + '（' + q.s.filter(function (x) { return x === 2; }).length + '／5 章）</div>';
    if (!inGuide) h += '<div class="ax-note">引路人：' + esc(r.guide.n) + '（' + esc(mapN(r.guide.town)) + '）' + esc(r.line) + '</div>';
    if (q.t) h += '<div class="ax-desc" style="color:#fde68a">稱號「醒來的' + esc(CLS[p.cls].n) + '」：造成的傷害 +3%、受到的傷害 −3%。</div>';
    if (!inGuide) h += '<div class="ax-act" style="margin:6px 0">' + btn('go', '前往' + esc(mapN(r.guide.town)) + '找' + esc(r.guide.n), true) + '</div>';
    for (var i = 0; i < 5; i++) {
      var s = q.s[i], n = need(r, i), lock = i > ci, lvOk = N(p.lv) >= LV[i];
      var body = '<div class="ax-desc">' + esc(r.story[i]) + '</div>', goal = '';
      if (n.kills) goal = '在' + n.maps.map(mapN).map(esc).join('、') + '打倒怪物 ' + (s === 1 ? cnt(q.k, n.kills) : n.kills + ' 隻') + '，收集「' + esc(n.itemN) + '」' + (s === 1 ? cnt(q.i, n.items) : n.items + ' 個');
      else if (n.boss) goal = '打倒 ' + n.boss.map(function (b) { return (s === 1 ? (q.b[b] ? '✅' : '⬜') : '') + '<b>' + esc(b) + '</b><span class="ax-note">（' + esc(bossWhere(b)) + '）</span>'; }).join('、');
      else goal = '單人挑戰「' + esc(r.echo) + '」（隊員在門外等；打輸不扣經驗，隔天可以再打）' + (s === 1 && q.f5 === dayKey() ? '<span class="no">　今天已經挑戰過了</span>' : '');
      var rw = ['', '', '', '', ''];
      rw[0] = esc((DB.items[wpnId(p.cls)] || {}).n) + ' +' + EN1 + '（不能強化，Lv60 以下用）、金幣 ' + GOLD1.toLocaleString();
      rw[1] = '一般技能書 3 本（還沒學的，從便宜的開始）、' + esc((DB.items[cloakId(p.cls, 1)] || {}).n) + '（AC −3、' + esc(r.mainN) + ' +1）';
      rw[2] = '英雄技能書 1 本（自己選）、龍之鑽石 ' + DIA3;
      rw[3] = '覺醒披風升級成「' + esc((DB.items[cloakId(p.cls, 2)] || {}).n) + '」（AC −5、' + esc(r.mainN) + ' +2、最大 HP +300）';
      rw[4] = '稱號「醒來的' + esc(CLS[p.cls].n) + '」（造成的傷害 +3%、受到的傷害 −3%）';
      var act = '';
      if (s === 2) act = '<span class="ok">已完成</span>';
      else if (lock) act = '<span class="ax-note">先完成前一章</span>';
      else if (!lvOk) act = '<span class="no">需要 Lv' + LV[i] + '</span>';
      else if (!inGuide) act = s === 0 ? '<span class="ax-note">到' + esc(r.guide.n) + '那裡接取</span>' : (i === 4 ? '<span class="ax-note">到' + esc(r.guide.n) + '那裡挑戰</span>' : (ready(p, q, i) ? '<span class="ok">回' + esc(r.guide.n) + '那裡交付</span>' : '<span class="ax-note">進行中</span>'));
      else if (s === 0) act = btn('accept', '接取', true, i);
      else if (i === 4) act = btn('echo', '進入' + MAPN, q.f5 !== dayKey());
      else if (i === 2 && ready(p, q, i)) act = '<div class="ax-note" style="width:100%">選一本英雄技能書：</div>' + bookList(p, '英雄').map(function (id) { return btn('done', esc(SK[id].n) + (learned(p, id) ? '（已學）' : ''), true, i + ':' + id); }).join('');
      else act = btn('done', '交付', ready(p, q, i), i);
      h += '<div class="ax-row' + (s === 2 || lock ? ' off' : '') + '" style="display:block"><div class="ax-name">第 ' + (i + 1) + ' 章　' + esc(CH_N[i]) + '　<span class="ax-note">Lv' + LV[i] + '・' + (lock ? '未解鎖' : STN[s]) + '</span></div>'
        + (s === 2 ? '' : body + '<div class="ax-desc">目標：' + goal + '</div>')
        + '<div class="ax-note">獎勵：' + rw[i] + '</div><div class="ax-act" style="margin-top:6px;flex-wrap:wrap;gap:6px">' + act + '</div></div>';
    }
    if (q.s[4] === 2) h += '<div class="ax-desc" style="color:#f0c4f5;margin-top:8px">' + esc(r.end) + '</div>';
    return h;
  };
  var click = function (act, arg) {
    var p = P(); if (!p) return '';
    if (act === 'go') { if (!ROAD[p.cls]) return ''; try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {} goTown(p); return '已經回到' + mapN(ROAD[p.cls].guide.town) + '，' + ROAD[p.cls].guide.n + '就在附近。'; }
    if (act === 'accept') return accept(N(arg));
    if (act === 'done') { var sp = String(arg || '').split(':'); return complete(N(sp[0]), sp[1]); }
    if (act === 'echo') { var r = enterEcho(); return r === true ? '' : r; }
    return '';
  };
  
  try { (A.tabs = A.tabs || []).push({ id: 'road', label: '覺醒之路', show: function (p) { return isAw(p); }, render: function (p) { return html(p, 'data-aw-x', false); }, click: function (a, g) { return click(a, g); } }); } catch (e) {}
  
  var gui = { box: null, msg: '', err: '' };
  var renderGuide = function (cls, box) {
    if (!box) return; var p = P(), r = ROAD[cls];
    var h = '<div class="afk-ax" id="afk-awq"><p class="ax-lore">' + esc(r.line) + '</p>';
    if (!p || p.cls !== cls) h += '<div class="ax-desc">' + esc(r.guide.n) + '看了你一眼：「等你覺醒成' + esc(CLS[cls].n) + '再來。」</div>';
    else h += html(p, 'data-awq', true);
    h += '<div class="ax-err">' + esc(gui.err) + '</div><div class="ax-msg">' + esc(gui.msg) + '</div></div>';
    box.innerHTML = h; gui.box = box; gui.cls = cls; gui.msg = ''; gui.err = '';
  };
  var hookGuides = function () {
    var K = W.__afkNpcKit; if (!K || !K.hookNpc) return;
    ORDER.forEach(function (cls) { var g = ROAD[cls].guide; K.hookNpc(g.id, g.n, '覺醒之路', function (box) { renderGuide(cls, box); }); });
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
    if (it.lock) { try { logSys('<span class="text-amber-300">這件鎖定中，先解鎖才能刪除。</span>'); } catch (e) {} return; }
    var go = function () {
      p.inv = p.inv.filter(function (x) { return x !== it; });
      try { if (typeof closeModal === 'function') closeModal(); } catch (e) {}
      try { logSys('<span class="text-slate-300">刪除了「' + esc(d ? d.n : it.id) + '」。</span>'); } catch (e) {}
      try { if (typeof updateUI === 'function') updateUI(); if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
      try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
    };
    var msg = '確定要刪除「' + (d ? d.n : it.id) + '」嗎？刪除後不會退回任何東西，也拿不回來。';
    if (W.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '刪除道具', message: msg, okText: '刪除', cancelText: '取消', onOk: go }); else if (confirm(msg)) go();
  };
  if (typeof W.openModal === 'function' && !W.openModal.__afkDelNov) {
    var oOpen = W.openModal;
    W.openModal = function (item, isEq) {
      var r = oOpen.apply(this, arguments);
      try {
        if (item && !isEq && CAN_DEL.test(item.id || '')) {
          var box = document.getElementById('modal-actions');
          if (box && !box.querySelector('[data-afk-delnov]')) {
            box.insertAdjacentHTML('beforeend', '<button type="button" data-afk-delnov="' + esc(item.uid) + '" class="col-span-2 w-full btn border-rose-800 bg-rose-950 hover:bg-rose-900 py-2 text-base font-bold text-rose-200">🗑 刪除（不能賣的新手獎勵）</button>');
          }
        }
      } catch (e) {}
      return r;
    };
    W.openModal.__afkDelNov = true;
    document.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest && ev.target.closest('[data-afk-delnov]'); if (!b) return; ev.preventDefault(); W.__afkDelNovice(b.getAttribute('data-afk-delnov')); }, true);   
    try { (0, eval)('openModal = window.openModal'); } catch (e) {}
  }
  console.log('[AFK-awaken-road] 已啟用：覺醒之路（五個覺醒職業 × 5 章）');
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
  var BASE_N = { royal: '王族', knight: '騎士', mage: '法師', elf: '妖精', dark: '黑暗妖精', illusion: '幻術士', warrior: '戰士', dragon: '龍騎士' };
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
    return [{ arc: '職業劇情「' + (s.arc || '') + '」', chapters: ch, note: mine ? '' : '要用' + BASE_N[cls] + '（或它覺醒後的職業）的角色做完，才看得到內容。' }];
  };
  var roadArcs = function (p, cls) {
    var R = W.__afkAwakenRoad; if (!R || !R.ROAD || !R.ROAD[cls]) return [];
    var r = R.ROAD[cls], q = p.awkRoad, mine = p.cls === cls && q && q.cls === cls;
    var ch = (r.story || []).map(function (txt, i) { return { t: (R.CH_N && R.CH_N[i]) || ('第 ' + (i + 1) + ' 章'), lv: R.LV ? R.LV[i] : '', story: txt, ok: !!(mine && Array.isArray(q.s) && q.s[i] === 2) }; });
    return [{ arc: '覺醒之路' + (r.line ? '　' + r.line : ''), chapters: ch, note: mine ? '' : '要用' + awkName(cls) + '的角色做完，才看得到內容。' }];
  };
  var lineArc = function (p, id) {
    if (id === 'aden') {
      var A = W.AFK_ADEN_QUESTS; if (!A || !A.quests) return null;
      var c0 = qcls(p), kf = function (q) { return A.keyOf ? A.keyOf(q, p) : q.key + '_' + c0; };
      return { arc: '亞丁的陰影', chapters: A.quests.map(function (q) { return { t: q.title, lv: q.lv, story: q.story, ok: done(p, kf(q)) }; }) };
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
    var h = '<div id="afk-sb"><div class="sb-note">說書人：「故事只講給走過那段路的人聽。」——這裡收著你這個角色做完的每一章劇情。</div>'
      + '<div class="sb-tabs">' + btn('common', '共通劇情') + '<span class="sb-grp">職業劇情</span>' + BASE.map(function (c) { return btn(c, BASE_N[c]); }).join('')
      + '<span class="sb-grp">覺醒之路</span>' + AWK.map(function (c) { return btn(c, awkName(c)); }).join('') + '</div>';
    arcsOf(p, view.tab).forEach(function (a, ai) {
      var n = a.chapters.filter(function (c) { return c.ok; }).length;
      h += '<div class="sb-arc"><h4>' + esc(a.arc) + '　<small style="color:#94a3b8">' + n + '／' + a.chapters.length + ' 章</small></h4>';
      if (a.note) h += '<div class="sb-note">' + esc(a.note) + '</div>';
      if (a.intro) h += '<div class="sb-io">' + esc(a.intro) + '</div>';
      a.chapters.forEach(function (c, i) {
        var k = view.tab + ':' + ai + ':' + i, open = !!view.open[k];
        h += '<div class="sb-ch"><div class="sb-t' + (c.ok ? '' : ' off') + '"' + (c.ok ? ' data-sb="ch:' + esc(k) + '"' : '') + '><span><b>第 ' + (i + 1) + ' 章</b>　' + esc(c.t) + '</span><span>' + (c.lv ? 'Lv' + esc(c.lv) + '　' : '') + (c.ok ? (open ? '收起 ▲' : '閱讀 ▼') : '還沒經歷') + '</span></div>'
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
    if (typeof W.openTownFloatWindow === 'function') { try { W.openTownFloatWindow('無名的說書人', '故事集', render); return; } catch (e) {} }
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
            Array.prototype.slice.call(div.children).forEach(function (c) { if (/系統建置中/.test(c.textContent || '')) c.remove(); });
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
  if (T && T.register) T.register({ id: 'newzones', name: '新地圖與單人副本', group: '遊戲內容', def: true, desc: '佩特拉、雪壁營地、信念之塔、破滅的奇岩地監、城堡地監，以及冰之女王的宮殿、中央寺院、火龍巢穴、屍魂塔四個單人副本' });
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
    
    p_beetle: ['甲蟲', 'thebes_scarab', [PAN]], p_bug: ['毒蟲', 'afk_ttmi_147', [PAN]], p_wingspider: ['翼蜘蛛', 'afk_ttmi_148', [PAN]],
    p_hippogriff: ['鷹獅', 'griffon', [PAN]], p_armadillo: ['犰狳', 'armadillo', [PAN]], p_desertlizard: ['沙漠蜥蜴', 'evil_lizard', [PAN]],
    
    p_cactus: ['瘋狂仙人掌', 'thebes_mandra', [PAN, ['arm_69', 0.1]]], p_spore: ['孢子人', 'nm_038', [PAN, ['arm_69', 0.1]]], p_cactusdog: ['仙人掌狗', 'doberman', [PAN, ['arm_69', 0.1]]],
    
    p_sandfin: ['沙鰭', 'cr_fafurion_m2', [PAN, ['acc_134', 0.1]]], p_sabertooth: ['劍齒虎', 'afk_ttmi_2', [PAN, ['acc_134', 0.1]]], p_bluetongue: ['藍舌', 'obli_evillizard', [PAN, ['acc_134', 0.1]]],
    
    p_thief_war: ['盜賊團戰士', 'afk_ttmi_24', [PAN, ['acc_120', 0.1]]], p_thief_mage: ['盜賊團魔法師', 'pride_flamemage', [PAN, ['acc_120', 0.1]]], p_thief_bow: ['盜賊團弓手', 'afk_ttmi_23', [PAN, ['acc_120', 0.1]]],
    
    p_rockwar: ['岩石戰士', 'afk_ttmi_46', [PAN, ['amu_str', 0.1]]], p_sandman: ['沙人', 'thebes_obelisk', [PAN, ['amu_str', 0.1]]], p_rockbeast: ['岩石野獸', 'iv_stone_golem', [PAN, ['amu_str', 0.1]]],
    
    p_earthgolem: ['佩特拉大地魔像', 'afk_ttmi_47', [PAN, ['wpn_damascus', 0.1]]], p_golem: ['佩特拉魔像', 'afk_ttmi_48', [PAN, ['wpn_damascus', 0.1]]],
    p_guardian: ['佩特拉守護者', 'afk_ttmi_49', [PAN, ['wpn_damascus', 0.1], ['bk_aw_runeblade_illusion2', 0.01]]],
    
    r_evil: ['邪惡的罪犯', 'bandit', 'earth'], r_cruel: ['殘忍的罪犯', 'bandit', 'earth'], r_violent: ['暴力的罪犯', 'afk_ttmi_25', 'earth'], r_hungry: ['飢餓的罪犯', 'ghoul', 'fire']
  };
  var CRIM = [['glv_official', 0.05], ['bot_official', 0.05], ['shd_official', 0.05], ['arm_official_cloak', 0.05], ['wpn_thunder_sword', 0.05], ['scroll_armor', 1], ['scroll_weapon', 0.5]];
  var NMID = {};
  var NM_ART = {};   
  ["仙人掌狗", "佩特拉大地魔像", "佩特拉守護者", "佩特拉魔像", "劍齒虎", "孢子人", "岩石戰士", "岩石野獸", "暴力的罪犯", "殘忍的罪犯", "毒蟲", "沙人", "沙漠蜥蜴", "沙鰭", "犰狳", "甲蟲", "瘋狂仙人掌", "盜賊團弓手", "盜賊團戰士", "盜賊團魔法師", "翼蜘蛛", "藍舌", "邪惡的罪犯", "飢餓的罪犯", "鷹獅"].forEach(function (n) { NM_ART[n] = 1; });
  Object.keys(NEWM).forEach(function (k) {
    var x = NEWM[k], src = DB.mobs[x[1]]; if (!src) return;
    var id = 'afk_nzm_' + k, m = JSON.parse(JSON.stringify(src));
    m.n = x[0]; delete m.boss; delete m.afkTtmi;
    var weak = /^p_/.test(k) ? 'fire' : x[2]; if (weak && WEAK[weak]) m.e = WEAK[weak];   
    if (k === 'r_hungry') m.race = '不死';
    DB.mobs[id] = m; NMID[k] = id;
    try { if (NM_ART[x[0]]) { var nms = GET('MOB_ANIM_NAMES'), al = GET('MOB_ANIM_ALIAS'); if (nms) nms.add(x[0]); if (al) delete al[x[0]]; } else if (L && L.aliasAnim) L.aliasAnim(x[0], src.n); } catch (e) {}
    try { var MD = GET('MOB_DROPS'); if (MD) MD[x[0]] = (/^p_/.test(k) ? x[2] : CRIM).map(function (e) { return e.slice(); }).filter(function (e) { return DB.items[e[0]]; }); } catch (e) {}
  });
  var nm = function (keys) { return keys.map(function (k) { return NMID[k]; }).filter(Boolean); };
  
  var BG = 'assets/area/1920x1080/';
  var ZONES = [
    
    { id: 'petra_baobab', n: '猴麵包樹森林', region: 'petra', cat: 'wild', lv: 82, bg: '', mobs: nm(['p_cactus', 'p_spore', 'p_cactusdog']), drops: 'gem' },
    { id: 'petra_oasis', n: '佩特拉綠洲', region: 'petra', cat: 'wild', lv: 83, bg: '', mobs: nm(['p_beetle', 'p_bug', 'p_wingspider', 'p_hippogriff', 'p_armadillo', 'p_desertlizard']), drops: 'gem' },
    { id: 'petra_canyon', n: '砂之沙漠峽谷', region: 'petra', cat: 'wild', lv: 84, bg: '', mobs: nm(['p_sandfin', 'p_sabertooth', 'p_bluetongue']), drops: 'gem' },
    { id: 'petra_dry', n: '乾枯的沙漠地帶', region: 'petra', cat: 'wild', lv: 84, bg: '', mobs: nm(['p_rockwar', 'p_sandman', 'p_rockbeast']), drops: 'gem' },
    { id: 'petra_bandit', n: '盜賊團營地', region: 'petra', cat: 'wild', lv: 85, weak: 'fire', bg: '', mobs: nm(['p_thief_war', 'p_thief_mage', 'p_thief_bow']).concat(['afk_mb_bandit']), drops: 'gem' },
    { id: 'petra_nemesis', n: '古代兵器涅默西斯駐紮地', region: 'petra', cat: 'wild', lv: 87, bg: '', mobs: ['afk_ttmi_44', 'afk_ttmi_45', 'afk_ttmi_46', 'afk_ttmi_47', 'afk_ttmi_48', 'afk_ttmi_49', 'afk_ttmi_50'], drops: 'gem' },
    { id: 'petra_ruins', n: '廢墟都市入口', region: 'petra', cat: 'wild', lv: 86, weak: 'fire', bg: '', mobs: nm(['p_earthgolem', 'p_golem', 'p_guardian']), drops: 'gem' },
    { id: 'petra_sandhell', n: '沙地獄', region: 'petra', cat: 'dungeon', lv: 90, weak: 'fire', bg: '', mobs: ['afk_ttmi_144', 'afk_ttmi_145', 'afk_ttmi_146', 'afk_ttmi_147', 'afk_ttmi_148', 'afk_ttmi_149', 'afk_ttmi_150', 'afk_ttmi_151'], drops: 'gem2', sandhell: true },
    
    { id: 'snow_sanctum', n: '古龍的聖地', region: 'oren', cat: 'wild', lv: 80, bg: '', mobs: ['afk_ttmi_189', 'afk_ttmi_190', 'afk_ttmi_30', 'wyvern'] },
    { id: 'snow_lava', n: '凝固的熔岩地帶', region: 'oren', cat: 'wild', lv: 78, bg: '', mobs: ['lava_golem', 'fire_beast', 'fire_egg', 'salamander', 'afk_ttmi_200', 'afk_ttmi_202'] },
    { id: 'snow_collapse', n: '崩塌的雪壁', region: 'oren', cat: 'wild', lv: 76, bg: '', mobs: ['afk_ttmi_199', 'afk_ttmi_59', 'afk_ttmi_60', 'afk_ttmi_61', 'nm_020', 'nm_022', 'nm_012'] },
    
    { id: 'cd_kent_1', n: '肯特地監1樓', region: 'kent', cat: 'dungeon', lv: 62, weak: 'fire', gate: { castle: 'kent' }, bg: '', mobs: ['zombie', 'skeleton', 'skel_archer', 'ghoul'], drops: 'red' },
    { id: 'cd_kent_2', n: '肯特地監2樓', region: 'kent', cat: 'dungeon', lv: 65, weak: 'fire', gate: { castle: 'kent' }, bg: '', mobs: ['skel_axe', 'skel_spear', 'sparto', 'ungoliant'], drops: 'red' },
    { id: 'cd_kent_3', n: '肯特地監3樓', region: 'kent', cat: 'dungeon', lv: 68, weak: 'fire', gate: { castle: 'kent' }, bg: '', mobs: ['ogre', 'cerberus', 'lycan', 'ogre_warrior'], drops: 'red' },
    { id: 'cd_kent_4', n: '肯特地監4樓', region: 'kent', cat: 'dungeon', lv: 72, weak: 'fire', gate: { castle: 'kent' }, bg: '', mobs: ['ogre_king', 'b_knight', 'cerberus', 'ogre_warrior'], drops: 'red' },
    { id: 'cd_orc', n: '妖魔城堡地監（污濁之地）', region: 'burningwillow', cat: 'dungeon', lv: 68, weak: 'wind', gate: { castle: 'orc_fortress' }, bg: '', mobs: ['nm_007', 'spider', 'afk_ttmi_23', 'bandit', 'dark_spirit_king', 'pride_fire_king', 'fighter', 'afk_ttmi_87'], drops: 'red' },
    { id: 'cd_windwood', n: '風木城堡地監', region: 'windwood', cat: 'dungeon', lv: 64, weak: 'fire', gate: { castle: 'windwood' }, bg: '', mobs: ['zombie', 'skeleton', 'skel_archer', 'skel_axe', 'skel_spear', 'sparto', 'ghoul', 'ungoliant', 'ogre', 'cerberus', 'ogre_king'], drops: 'red' }
  ];
  
  var DROPS = {
    gem: [['new_item_151', 0.3], ['new_item_160', 0.3], ['new_item_157', 0.3], ['new_item_154', 0.3]],          
    gem2: [['new_item_151', 0.6], ['new_item_160', 0.6], ['new_item_157', 0.6], ['new_item_154', 0.6]],
    red: [['new_item_188', 0.5]]                                   
  };
  var ZBY = {};
  ZONES.forEach(function (z) { ZBY[z.id] = z; if (!z.bg) z.bg = BG + z.n + '.jpg'; DB.maps[z.id] = pool(z.mobs, z.lv, z.weak); });

  
  var TOWNS = {
    town_petra: { n: '佩特拉後裔村', region: 'petra', bg: '佩特拉後裔村', npcs: [
      { id: 'npc_nz_petra_shop', n: '沙漠商人 哈迪', title: '雜貨商人', type: 'shop', d: '佩特拉後裔村的商人，賣的是旅人在沙漠裡用得到的東西。' },
      { id: 'npc_nz_petra_wh', n: '倉庫管理員 薩伊德', title: '倉庫', type: 'warehouse', d: '存放物品與金幣，四個存檔角色共用。' },
      { id: 'npc_nz_petra_ally', n: '傭兵公會', title: '協力', type: 'ally', d: '傭兵公會替你牽起命運的絲線，召喚其他存檔位的角色一起作戰。' }
    ] },
    town_snowwall: { n: '雪壁營地', region: 'oren', bg: '歐瑞雪壁', npcs: [
      { id: 'npc_nz_salin', n: '沙林', title: '雜貨商人', type: 'shop', d: '雪壁營地的雜貨商人沙林。' },
      { id: 'npc_nz_tyler', n: '泰勒', title: '卷軸商人', type: 'shop', d: '雪壁營地的卷軸商人泰勒。' },
      { id: 'npc_nz_dorin', n: '朵琳', title: '倉庫', type: 'warehouse', d: '倉庫管理員朵琳，存放物品與金幣，四個存檔角色共用。' },
      { id: 'npc_nz_kesen', n: '凱森', title: '武器防具商人', type: 'shop', d: '雪壁營地的武器防具商人凱森。' },
      { id: 'npc_nz_snow_ally', n: '傭兵公會', title: '協力', type: 'ally', d: '傭兵公會替你牽起命運的絲線，召喚其他存檔位的角色一起作戰。' }
    ] }
  };
  Object.keys(TOWNS).forEach(function (t) { if (!DB.towns[t]) DB.towns[t] = { n: TOWNS[t].n, npcs: TOWNS[t].npcs.slice() }; });
  try { var A19 = GET('AREA_1920'); var TB = GET('TOWN_BG_1920'); Object.keys(TOWNS).forEach(function (t) { if (A19 && A19.add) A19.add(TOWNS[t].bg); if (TB) TB[t] = TOWNS[t].bg; }); } catch (e) {}
  try { var SPR = GET('NPC_SPR_FIXED'); if (SPR) { var cp = { npc_nz_petra_shop: 'npc_piwood', npc_nz_petra_wh: 'npc_wh_oren', npc_nz_petra_ally: 'npc_ally_oren', npc_nz_salin: 'npc_piwood', npc_nz_tyler: 'npc_lawen', npc_nz_dorin: 'npc_wh_oren', npc_nz_kesen: 'npc_piwood', npc_nz_snow_ally: 'npc_ally_oren' }; Object.keys(cp).forEach(function (k) { if (!SPR[k] && SPR[cp[k]]) SPR[k] = SPR[cp[k]]; }); } } catch (e) {}

  
  try {
    var MC = GET('MAP_CATEGORIES'), MR = GET('MAP_REGIONS'), SAB = GET('SPECIAL_AREA_BG');
    var addCat = function (cat, v, t, c) { if (MC && MC[cat] && !MC[cat].some(function (x) { return x.v === v; })) MC[cat].push(c ? { v: v, t: t, c: c } : { v: v, t: t }); };
    var region = function (key) { return MR && MR.filter(function (r) { return r.key === key; })[0]; };
    if (MR && !region('petra')) { var ai = MR.map(function (r) { return r.key; }).indexOf('aden'); MR.splice(ai >= 0 ? ai + 1 : MR.length, 0, { key: 'petra', label: '佩特拉', maps: [] }); }
    var addReg = function (key, v, t) { var r = region(key); if (r && !r.maps.some(function (x) { return x.v === v; })) r.maps.push({ v: v, t: t }); };
    Object.keys(TOWNS).forEach(function (t) { addCat('village', t, TOWNS[t].n, '#fcd34d'); addReg(TOWNS[t].region, t, TOWNS[t].n); });
    ZONES.forEach(function (z) {
      addCat(z.cat, z.id, z.n, z.gate ? '#fca5a5' : (z.sandhell ? '#f59e0b' : '#fde68a'));
      addReg(z.region, z.id, z.n);
      if (SAB) SAB[z.id] = z.bg;
    });
  } catch (e) { console.warn('[AFK-newzones] 選單', e); }
  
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
    
    afk_aw_myth_frag: { n: '覺醒職業 神話法術書碎片', type: 'etc', c: 'text-fuchsia-300', img: ICO + '覺醒職業神話法術書碎片.webp', d: '單人副本（夢域鏡難度）的頭目偶爾留下的碎片。100 片可在覺醒導師合成「失去光芒的覺醒職業 神話法術書」。' },
    afk_aw_myth_lost: { n: '失去光芒的覺醒職業 神話法術書', type: 'etc', c: 'text-fuchsia-300', img: ICO + '失去光芒的覺醒職業神話法術書.webp', d: '失去光芒的法術書。10 本加上神話技能秘笈（或傳說技能秘笈），可在覺醒導師換一本覺醒職業的神話（或傳說）法術書。' },
    afk_myth_codex: { n: '神話技能秘笈', type: 'etc', c: 'text-fuchsia-300', img: ICO + '神話技能秘笈.webp', d: '次元裂縫難度的副本頭目偶爾留下的秘笈。覺醒導師兌換神話法術書時需要。' },
    afk_legend_codex: { n: '傳說技能秘笈', type: 'etc', c: 'text-amber-300', img: ICO + '傳說技能秘笈.webp', d: '單人副本（夢域鏡難度）的頭目偶爾留下的秘笈。覺醒導師兌換傳說法術書時需要。' },
    
    bk_dark_shadowstun: { n: '黑暗精靈水晶(暗影衝擊)', type: 'skillbk', sk: 'sk_dark_shadowstun', p: 30000, img: ICO + '暗影衝擊.webp' },
    bk_elf_spiritstun: { n: '精靈水晶(精靈之暈)', type: 'skillbk', sk: 'sk_elf_spiritstun', p: 30000, img: ICO + '精靈之暈.webp' },
    
    relic_worldtree_ring: { noRiftRelic: true, n: '世界樹戒指', type: 'acc', slot: 'ring', relic: true, noEnhance: true, ac: 1, mhp: 60, mmp: 30, hpR: 4, mpR: 2, mr: 5, req: 'all', p: 10000, img: ICO + '世界樹戒指.webp', d: '【遺物】佩特拉世界樹的枝條纏成的戒指，戴著能感覺到生命在指間流動。' },
    relic_true_dk_flameblade: { noRiftRelic: true, n: '真‧死亡騎士烈炎之劍', type: 'wpn', relic: true, noEnhance: true, dmgS: 18, dmgL: 12, hit: 7, dmgBonus: 5, spd: 0.8, req: 'knight', p: 10000, img: ICO + '真‧死亡騎士烈炎之劍.webp', spellProc: { skn: '地獄火', dice: [16, 5], flat: 60, ele: 'fire', aoe: true }, procRateBase: 6, procRatePerEn: 0, d: '【遺物】火龍巢穴深處找到的烈炎之劍，劍刃上的業火比死亡騎士手中的還要旺盛。' },
    relic_soul_helm: { noRiftRelic: true, n: '屍魂之頭盔', type: 'arm', slot: 'helm', relic: true, noEnhance: true, ac: 5, mr: 5, req: 'all', p: 10000, img: ICO + '屍魂之頭盔.webp', d: '【遺物】惡靈守門人遺下的頭盔，冰冷的怨氣還繞在上頭。' },
    relic_soul_gloves: { noRiftRelic: true, n: '屍魂之手套', type: 'arm', slot: 'gloves', relic: true, noEnhance: true, ac: 3, meleeHit: 2, rangedHit: 2, req: 'all', p: 10000, img: ICO + '屍魂之手套.webp', d: '【遺物】執行者巴羅卡勒行刑時戴的手套。' },
    relic_soul_boots: { noRiftRelic: true, n: '屍魂之靴', type: 'arm', slot: 'boots', relic: true, noEnhance: true, ac: 3, hpR: 3, req: 'all', p: 10000, img: ICO + '屍魂之靴.webp', d: '【遺物】混亂的威里諾踏過屍魂塔的靴子。' },
    relic_soul_armor: { noRiftRelic: true, n: '屍魂之盔甲', type: 'arm', slot: 'armor', relic: true, noEnhance: true, ac: 8, mhp: 50, req: 'all', p: 10000, img: ICO + '屍魂之盔甲.webp', d: '【遺物】百獸王卡諾圖身上剝下的盔甲。' },
    relic_soul_cloak: { noRiftRelic: true, n: '屍魂之披風', type: 'arm', slot: 'cloak', relic: true, noEnhance: true, ac: 3, mr: 5, req: 'all', p: 10000, img: ICO + '屍魂之披風.webp', d: '【遺物】魔王安德雷亞的披風，邊緣燃著紫黑色的靈魂火。' },
    
    afk_nz_guard_helm: { n: '守護者面甲', legend: true, type: 'arm', slot: 'helm', ac: 4, str: 2, dr: 1, req: 'all', safe: 4, maxEn: 14, p: 150000, img: ICO + '守護者面甲.webp', d: '古龍聖地的守護者戴過的面甲。' },
    afk_nz_dragon_boots: { n: '古龍皮長靴', type: 'arm', slot: 'boots', ac: 4, dex: 1, rangedHit: 1, req: 'elf', safe: 4, maxEn: 14, p: 80000, c: 'text-purple-300', img: ICO + '古龍皮長靴.webp', d: '【英雄】用古龍的皮縫成的長靴，耐得住熔岩地帶的高溫。' },
    afk_nz_wyvern_gloves: { n: '飛龍皮手套', type: 'arm', slot: 'gloves', ac: 2, int: 1, mdmg: 1, magicHit: 1, req: 'mage,knight', nzReq: ['mage', 'paladin'], safe: 4, maxEn: 14, p: 80000, c: 'text-purple-300', img: ICO + '飛龍皮手套.webp', d: '【英雄】飛龍皮做的手套，又輕又韌。' },
    relic_nz_sanct_ring: { noRiftRelic: true, n: '聖地戒指', type: 'acc', slot: 'ring', relic: true, noEnhance: true, ac: 1, str: 1, int: 1, mpR: 1, req: 'all', p: 10000, img: ICO + '聖地戒指.webp', d: '【遺物】古龍聖地的祭司留下的戒指，帶著聖地的守護。' },
    
    afk_nz_deos_pants: { n: '戴歐斯的褲子', legend: true, type: 'arm', slot: 'shin', ac: 8, mhp: 200, nzIgn: 2, req: 'all', nzReq: ['royal', 'dark', 'dragon', 'darkknight', 'paladin'], safe: 4, maxEn: 14, weight: 100, p: 300000, img: ICO + '戴歐斯的褲子.webp', d: '黑暗王子戴歐斯的褲子。造成的傷害 +2%（無視傷害減少）。強化 +5 起每 +1 力量 +1，+14 時力量 +10。' },
    afk_nz_deos_boots: { n: '戴歐斯的長靴', legend: true, type: 'arm', slot: 'boots', ac: 8, mhp: 100, nzIgn: 2, req: 'elf', nzReq: ['elf'], safe: 4, maxEn: 14, p: 300000, img: ICO + '戴歐斯的長靴.webp', d: '黑暗王子戴歐斯的長靴。造成的傷害 +2%（無視傷害減少）。強化 +5 起每 +1 敏捷 +1，+14 時敏捷 +10。' },
    afk_nz_belial_black: { n: '貝利亞爾的黑色翅膀', legend: true, type: 'arm', slot: 'cloak', ac: 7, mhp: 150, meleeDmg: 5, meleeHit: 3, nzStunHit: 2, req: 'all', nzReq: ['royal', 'knight', 'dark', 'dragon', 'warrior', 'berserker', 'thunder', 'paladin', 'darkknight', 'runeblade'], safe: 4, maxEn: 14, p: 300000, img: ICO + '貝利亞爾的黑色翅膀.webp', d: '貪婪的貝利亞爾的黑色翅膀，近戰職業用。強化 +5 起每 +1 力量 +1，+14 時力量 +10。昏迷命中 +2（衝擊之暈這類昏迷技能比較容易成功）。' },
    afk_nz_belial_purple: { n: '貝利亞爾的紫色翅膀', legend: true, type: 'arm', slot: 'cloak', ac: 5, mhp: 100, mdmg: 5, magicHit: 3, nzCastSpd: 3, req: 'mage,knight', nzReq: ['mage', 'paladin'], safe: 4, maxEn: 14, p: 300000, img: ICO + '貝利亞爾的紫色翅膀.webp', d: '貪婪的貝利亞爾的紫色翅膀，法師、神聖劍士用。強化 +5 起每 +1 智力 +1，+14 時智力 +10。施法速度 +3%。' },
    afk_nz_belial_ring: { n: '貝利亞爾的戒指', legend: true, type: 'acc', slot: 'ring', ac: 3, stunResist: 5, req: 'all', safe: 0, maxEn: 8, p: 300000, img: ICO + '貝利亞爾的戒指.webp', d: '貪婪的貝利亞爾的戒指。昏迷抗性 +5%。強化 +1～+4 每階 HP +20；+5～+8 每階近距離／遠距離命中、近距離／遠距離傷害、魔攻各 +1，造成的傷害 +1%。' },
    afk_nz_isabe_ear: { n: '伊莎貝的耳環', legend: true, type: 'acc', slot: 'ear', ac: 5, nzIgn: 3, nzEnvy: 3, req: 'all', safe: 0, maxEn: 8, p: 300000, img: ICO + '伊莎貝的耳環.webp', d: '嫉妒的公主伊莎貝的耳環。造成的傷害 +3%（無視傷害減免）。強化 +1～+4 每階 HP +20；+5～+8 每階造成的傷害 +1%、藥水恢復量 +2%。「嫉妒」：攻擊命中時 3% 機率讓目標 5 秒內受到的傷害 +10%。' },
    afk_nz_isabe_brace: { n: '伊莎貝的手環', legend: true, type: 'acc', slot: 'bracelet', ac: 4, str: 2, meleeHit: 4, moveSpeedPct: 7, nzDoubt: 3, req: 'all', safe: 0, maxEn: 8, p: 300000, img: ICO + '伊莎貝的手環.webp', d: '嫉妒的公主伊莎貝的手環（轉生後的手環欄位）。近距離命中 +4（無視近距離迴避）、移動速度 +7%。強化 +5～+8 每階近距離爆擊 +1、攻擊速度 +1%。「猜忌」：受到攻擊時 3% 機率讓攻擊者 2 秒內無法攻擊。' },
    afk_nz_lazel_str: { n: '拉澤爾的力量項鍊', legend: true, type: 'acc', slot: 'amulet', ac: 4, str: 3, meleeHit: 3, stunResist: 7, paralyzeResist: 5, sleepResist: 5, req: 'all', safe: 0, maxEn: 8, p: 300000, img: ICO + '拉澤爾的力量項鍊.webp', d: '監視者拉澤爾的項鍊。力量 +3、近距離命中 +3（無視近距離迴避）、昏迷抗性 +7%。恐怖抗性 +5%（遊戲沒有恐怖，算成麻痺、睡眠抵抗 +5%）。' },
    afk_nz_lazel_dex: { n: '拉澤爾的敏捷項鍊', legend: true, type: 'acc', slot: 'amulet', ac: 4, dex: 3, rangedHit: 3, stunResist: 7, paralyzeResist: 5, sleepResist: 5, req: 'all', safe: 0, maxEn: 8, p: 300000, img: ICO + '拉澤爾的敏捷項鍊.webp', d: '監視者拉澤爾的項鍊。敏捷 +3、遠距離命中 +3、昏迷抗性 +7%（敏捷版的數值官方資料不完整，照力量版對稱）。恐怖抗性 +5%（遊戲沒有恐怖，算成麻痺、睡眠抵抗 +5%）。' },
    afk_nz_belief_guard: { n: '信念的臂甲', legend: true, type: 'arm', slot: 'shield', ac: 5, meleeDmg: 3, armguard: { stat: 'none', base: 0, th: [0, 0, 0] }, nzRangedDR: 5, nzFaith: 2, req: 'all', safe: 4, maxEn: 14, p: 300000, img: ICO + '信念的臂甲.webp', d: '信念之塔的王掉落的臂甲（裝在副手，可以跟雙手武器一起用）。近距離傷害 +3。強化到 +14，每 +1 AC −1。受到的遠距離傷害 −5%（強化 +10 起每 +1 再 −1%，+14 時 −10%）。「信念」：受到攻擊時 2% 機率，3 秒內受到的傷害 −30%。' },
    
    relic_icequeen_ear: { noRiftRelic: true, n: '冰之女王的耳環', type: 'acc', slot: 'ear', relic: true, noEnhance: true, ac: 1, mhp: 20, mmp: 10, hpR: 4, mpR: 2, str: 1, dex: 1, int: 1, req: 'all', p: 10000, img: ICO + '冰之女王的耳環.webp', d: '【遺物】冰之女王一直戴著的耳環，冰晶裡封著她的寒氣。只有在冰之女王的宮殿打倒冰魔才拿得到。' },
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
  var nzRanged = function (m) { return !!(m && /弓|射手|弩|投擲|狙擊|槍手/.test(m.n || '')); };
  var nzLog = function (h) { try { if (typeof logCombat === 'function' && !(typeof state !== 'undefined' && state.ff)) logCombat(h, 'player-special'); } catch (e) {} };
  var hookNzEv = function () {
    var g = W.LineageGrowth; if (!g || typeof g.event !== 'function' || g.__afkNzEv) return; var o = g.event;
    g.event = function (name, c) {
      try { if (name === 'beforeHit' && c && c.target && (c.target._nzEnvy || 0) > nzNow()) c.damage = Number(c.damage) * 1.1; } catch (e) {}
      var r = o.apply(this, arguments);
      try {
        if (name === 'afterHit' && c && c.actor && nzMobOk(c.target) && c.actor.eq) {
          var v = sumNz(c.actor, 'nzEnvy'); if (v > 0 && Math.random() * 100 < v) { if (!((c.target._nzEnvy || 0) > nzNow())) nzLog('<span class="font-bold" style="color:#4ade80">【嫉妒】</span>' + (c.target.n || '') + '受到的傷害 +10%（5 秒）。'); c.target._nzEnvy = nzNow() + 5000; }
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
        var fa = sumNz(ent, 'nzFaith'); if (fa > 0 && Math.random() * 100 < fa && !((ent._nzFaith || 0) > nzNow())) { ent._nzFaith = nzNow() + 3000; nzLog('<span class="font-bold" style="color:#fde68a">【信念】</span>3 秒內受到的傷害 −30%。'); }
        var dt = sumNz(ent, 'nzDoubt'); if (dt > 0 && nzMobOk(mob) && Math.random() * 100 < dt) { mob._atkCd = Math.max(Number(mob._atkCd) || 0, 20); try { var api = W.AFK_RELIC_RUNTIME && W.AFK_RELIC_RUNTIME.api; if (api && api.status) api.status(mob, 'attackDelay', 2, 1); } catch (e2) {} nzLog('<span class="font-bold" style="color:#86efac">【猜忌】</span>' + (mob.n || '') + ' 2 秒內無法攻擊。'); }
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
  try { if (typeof WEAPON_TAGS !== 'undefined' && !WEAPON_TAGS.relic_true_dk_flameblade) WEAPON_TAGS.relic_true_dk_flameblade = ['單手劍']; } catch (e) {}   
  
  if (DB.skills) {
    if (!DB.skills.sk_dark_shadowstun) DB.skills.sk_dark_shadowstun = { n: '暗影衝擊', type: 'atk', tier: 1, reqD: 60, mp: 12, dmgType: 'physical', skillAddDmg: 10, stunChance: 0.1, stun: 150, img: ICO + '暗影衝擊.webp', d: '黑暗妖精版的衝擊之暈：一擊之後有機會讓目標昏迷。' };
    if (!DB.skills.sk_elf_spiritstun) DB.skills.sk_elf_spiritstun = { n: '精靈之暈', type: 'atk', tier: 1, reqE: 60, mp: 12, dmgType: 'physical', ranged: true, reqWpn: 'bow', skillAddDmg: 10, stunChance: 0.1, stun: 150, img: ICO + '精靈之暈.webp', d: '妖精版的衝擊之暈（要拿弓）：一箭之後有機會讓目標昏迷。' };
  }
  
  DROPS.snow1 = [['afk_nz_guard_helm', 0.02], ['relic_nz_sanct_ring', 0.01]];
  DROPS.snow2 = [['afk_nz_dragon_boots', 0.02], ['relic_nz_sanct_ring', 0.01]];
  DROPS.snow3 = [['afk_nz_wyvern_gloves', 0.02], ['relic_nz_sanct_ring', 0.01]];
  [['snow_sanctum', 'snow1'], ['snow_lava', 'snow2'], ['snow_collapse', 'snow3']].forEach(function (x) { if (ZBY[x[0]]) ZBY[x[0]].drops = x[1]; });
  
  var BOSS = {
    deos: ['黑暗王子戴歐斯', 'pride_vander_boss', '闇黑的騎士范德', 86], belial: ['貪婪的貝利亞爾', 'nm_034', '惡魔', 88], isabe: ['嫉妒的公主伊莎貝', 'afk_ttmi_207', '思克巴女皇', 90], lazel: ['監視者拉澤爾', 'pride_reaper_boss', '邪惡的鐮刀死神', 92],
    klein: ['爆走的克萊恩', 'afk_ttmi_100', '漆黑的食人妖精王', 86], talos: ['暗黑領主塔洛斯', 'dark_spirit_king', '闇精靈王', 88], gorogus: ['守門將哥洛古斯', 'pride_irongolem', '恐怖的鋼鐵高崙', 90], dektos: ['教父戴克托斯', 'afk_traitor_dantes', '冥皇丹特斯', 92],
    leo1: ['火龍的雷歐', 'afk_ttmi_30', '深紅飛龍', 68], leo2: ['火龍的火燒雷歐', 'cr_lindvior_m2', '災厄的飛龍', 70], leo3: ['火龍的紅雷歐', 'sanct_wyvern', '翼龍', 72],
    dreamlord: ['夢幻的支配者', 'de_king_heruby', '冥法軍王海露拜', 68],
    s_gate: ['惡靈守門人', 'iv_spirit', '象牙塔惡靈', 72], s_exec: ['執行者巴羅卡勒', 'de_train_soulknight', '魂騎士', 75], s_chaos: ['混亂的威里諾', 'chaos_priest_beast', '混沌的司祭(野獸)', 78], s_mammon: ['屍魂的曼孟', 'afk_ttmi_41', '哈蒙將軍的怨靈', 80], s_beast: ['百獸王卡諾圖', 'de_king_baranka', '魔獸軍王巴蘭卡', 82], s_andrea: ['魔王安德雷亞', 'afk_ttmi_114', '炎魔', 86],
    nemesis: ['封印的涅默西斯', 'afk_ttmi_50', '泰坦高崙', 90]
  };
  var BID = {};
  
  var OWN_ART = {};
  ['黑暗王子戴歐斯', '貪婪的貝利亞爾', '嫉妒的公主伊莎貝', '監視者拉澤爾', '爆走的克萊恩', '暗黑領主塔洛斯', '守門將哥洛古斯', '教父戴克托斯',
   '火龍的雷歐', '火龍的火燒雷歐', '火龍的紅雷歐', '夢幻的支配者', '惡靈守門人', '執行者巴羅卡勒', '混亂的威里諾', '屍魂的曼孟', '百獸王卡諾圖', '魔王安德雷亞', '封印的涅默西斯']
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

  
  var CASTLE_N = { kent: '肯特城', orc_fortress: '妖魔堡', windwood: '風木城' };
  var holds = function (c) { try { var CW = W.__afkCastleWar; return !!(CW && CW.held && CW.held().indexOf(c) >= 0); } catch (e) { return false; } };

  var gateWhy = function (p, z) {
    if (!p) return '沒有角色';
    if (p.classicMode) return '經典模式沒有這張地圖';
    if (z.sandhell && !sandOpen()) return '沙地獄現在沒有開';
    var g = z.gate; if (!g) return '';
    if (g.castle && !holds(g.castle)) return '要擁有' + CASTLE_N[g.castle] + '才能進去';
    return '';
  };
  if (typeof W.changeMap === 'function') {
    var oCM = W.changeMap;
    W.changeMap = function (force) {
      var p = P(), el = document.getElementById('map-select'), tgt = el ? el.value : '', z = ZBY[tgt];
      if (!force && z && tgt !== cur()) {
        var why = gateWhy(p, z);
        if (why) { try { syncMapSelectors(); } catch (e) {} sys('<span class="text-red-400">' + esc(z.n) + '：' + esc(why) + '。</span>'); return; }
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
    if (z.sandhell && !sandOpen()) { sys('<span class="text-amber-300">沙地獄的入口關上了，你被沙子推回地面。</span>'); try { setMapSelectors('petra_oasis'); changeMap(true); saveGame(); } catch (e) {} }
  }, 1000);

  
  var nemRec = function (p) { p.afkNz = p.afkNz || {}; p.afkNz.nem = p.afkNz.nem || { k: 0, life: 0, roll: 0, lucky: 0 }; return p.afkNz.nem; };
  var nemOn = function () { return mobs().some(function (m) { return m && !m._dead && m.curHp > 0 && m._nzNem; }); };

  
  
  
  var COST = { dream: { n: '夢域鏡', amt: 1000, cur: '龍鑽' }, rift: { n: '次元裂縫', amt: 500, cur: '血龍鑽' } };
  var mode = function () { var p = P(); if (!p) return null; try { if (W.__afkDimRiftOn && W.__afkDimRiftOn()) return 'rift'; } catch (e) {} return (p.sherineDream && p.sherineMad) ? 'dream' : null; };
  var dayKey = function () { return Math.floor((Date.now() + 8 * 3600000) / 86400000); };
  var waves = function (mobsList, lv, weak, n, k) { var a = []; for (var i = 1; i <= n; i++) a.push({ n: '第 ' + i + ' 波', mobs: mobsList, lv: lv, weak: weak, k: k }); return a; };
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
  BELIEF.forEach(function (f) { SOLO.push({ id: 'belief' + f[0], group: 'belief', n: '信念之塔' + f[0] + '樓', town: 'town_pride', lv: 68, rooms: waves(f[3], f[1], f[2], 10, 30), final: [f[4]] }); });
  RUIN.forEach(function (f) { SOLO.push({ id: 'ruin' + f[0], group: 'ruin', n: '破滅的奇岩地監' + f[0] + '樓', town: 'town_giran', lv: 80, rooms: waves(f[3], f[1], f[2], 10, 30), final: [f[4]] }); });
  SOLO.push(
    { id: 'ice', group: 'ice', n: '冰之女王的宮殿', town: 'town_oren', lv: 52, pick: [['ice_demon', '冰魔'], ['ice_queen', '冰之女王']],
      rooms: [{ n: '侍女的廳', lv: 60, mobs: ['ice_maid', 'afk_ttmi_59', 'afk_ttmi_61'], k: 8 }, { n: '禁衛兵的迴廊', lv: 62, mobs: ['afk_ttmi_57', 'afk_ttmi_58', 'afk_ttmi_60'], k: 8 }, { n: '雪怪的冰窟', lv: 64, mobs: ['nm_020', 'afk_ttmi_59', 'afk_ttmi_60'], k: 6 }],
      reward: function (r) { var a = []; if (r.pick === 'ice_demon') { a.push(give('mat_ice_crystal', 1)); if (Math.random() < 0.05) a.push(give('relic_icequeen_ear', 1)); } return a; } },
    { id: 'central', group: 'central', n: '中央寺院', town: 'town_aden', lv: 50, unicorn: true,
      rooms: [{ n: '第一回合', lv: 58, mobs: ['pride_medusa', 'pride_earth_king'], k: 10 }, { n: '第二回合', lv: 60, mobs: ['pride_medusa', 'pride_water_king', 'pride_wind_king'], k: 10 }, { n: '第三回合', lv: 62, mobs: ['pride_medusa', 'pride_fire_king'], k: 10 }],
      final: ['dreamlord'],
      reward: function () { var a = []; if (Math.random() < 0.3) a.push(give('mat_unicorn_horn', 1)); if (Math.random() < 0.1) a.push(give(['ttmi_14388', 'ttmi_14389', 'ttmi_14390', 'ttmi_14391'][Math.floor(Math.random() * 4)], 1)); return a; } },
    { id: 'firedragon', group: 'firedragon', n: '火龍巢穴', town: 'town_witon', lv: 60,
      rooms: [{ n: '第一區', lv: 65, mobs: ['fire_archer', 'fire_warrior', 'salamander', 'fire_egg'], k: 10, boss: ['leo1'] }, { n: '第二區', lv: 68, mobs: ['lava_golem', 'ashitakio', 'fire_beast'], k: 10, boss: ['leo2'] }, { n: '第三區', lv: 70, mobs: ['fire_warrior', 'lava_golem', 'fire_beast', 'ashitakio'], k: 10, boss: ['leo3'] }],
      finalRand: ['ifrit', 'phoenix', 'valakas'] },
    { id: 'soul', group: 'soul', n: '屍魂塔', town: 'town_gludio', lv: 1,
      rooms: [{ n: '第一層', lv: 70, mobs: ['afk_ttmi_184', 'afk_ttmi_185', 'afk_ttmi_142'], k: 8, boss: ['s_gate'] }, { n: '第二層', lv: 73, mobs: ['afk_ttmi_187', 'afk_ttmi_188'], k: 8, boss: ['s_exec'] }, { n: '第三層', lv: 76, mobs: ['afk_ttmi_66', 'afk_ttmi_67', 'afk_ttmi_68'], k: 8, boss: ['s_chaos'] }, { n: '隱藏的房間', lv: 78, mobs: ['afk_ttmi_224', 'afk_ttmi_142'], k: 6, boss: ['s_mammon'], chance: 0.3 }, { n: '第四層', lv: 79, mobs: ['afk_ttmi_198', 'afk_ttmi_199', 'afk_ttmi_200', 'afk_ttmi_98'], k: 8, boss: ['s_beast'] }],
      final: ['s_andrea'] }
  );
  var NPCS = {
    belief: ['npc_nz_belief', '信念之塔的守門人', '信念之塔', '傲慢之塔旁的另一座塔。每一層要先撐過 10 波、每波 30 隻怪，才會見到那一層的王。每層每天只能挑戰一次。', ''],
    ruin: ['npc_nz_ruin', '破滅的奇岩地監 引路人', '破滅的奇岩地監', '被破壞的奇岩地監。每一層要先撐過 10 波、每波 30 隻怪，才會見到那一層的王。每層每天只能挑戰一次。', ''],
    ice: ['npc_nz_brand', '布朗德', '冰之女王的宮殿', '布朗德守著通往冰之女王宮殿的冰門。進去之後只能二選一：打冰魔，或打冰之女王。', '布朗德'],
    central: ['npc_nz_central', '中央寺院的守門人', '中央寺院', '亞丁地底的中央寺院。守護獨角獸撐過三回合（獨角獸倒下就失敗），就會見到寺院深處的夢幻的支配者。', '中央寺院的守門人'],
    firedragon: ['npc_nz_edenas', '愛德那斯', '火龍巢穴', '火龍窟深處的巢穴。分三區推進，每一區都會碰到一次火龍的雷歐；最深處是伊弗利特、不死鳥、巴拉卡斯其中一隻。', '愛德那斯'],
    soul: ['npc_nz_ezekiel', '天使艾澤奇爾', '屍魂塔', '妖魔森林邪惡神殿裡的屍魂塔。一層一層往上打，每層都有守層的王，最頂端是魔王安德雷亞。', '天使艾澤奇爾']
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
    var p = P(); if (!p) return '沒有角色';
    if (p.classicMode) return '經典模式沒有這個副本';
    if (!anyTown && cur() !== d.town) return '要在' + ((DB.towns[d.town] || {}).n || '村莊');
    if (N(p.lv) < d.lv && N(p.rebirth) < 1) return '需要等級 ' + d.lv;
    if (doneToday(p, d)) return '今天已經挑戰過了（每天一次）';
    var md = mode(); if (!md) return '要先開啟夢域鏡或次元裂縫（難度跟著目前的世界模式）';
    var c = COST[md];
    if (md === 'dream') { var have = 0; try { have = N(W.pandoraGetSharedDiamonds()); } catch (e) {} if (have < c.amt) return '龍鑽不足，需要 ' + c.amt.toLocaleString(); }
    else { var G = W.LineageGrowth; if (!G || G.blood() < c.amt) return '血龍鑽不足，需要 ' + c.amt.toLocaleString(); }
    return '';
  };
  var pay = function (md) {
    var c = COST[md];
    if (md === 'dream') { var res = {}; try { res = W.pandoraAdjustSharedDiamonds(-c.amt) || {}; } catch (e) { res = { ok: false }; } return !!res.ok; }
    var G = W.LineageGrowth;
    
    try { G.spendBlood(c.amt); return true; } catch (e0) {}
    try { G.transaction('單人副本入場', function () { G.spendBlood(c.amt); }); return true; } catch (e) { return false; }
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
    uniEl.innerHTML = '🦄 守護獨角獸 <b>' + Math.ceil(hp) + '%</b><div style="height:5px;background:#334155;border-radius:3px;margin-top:2px"><div style="height:5px;width:' + hp + '%;background:' + (hp > 30 ? '#fbbf24' : '#ef4444') + ';border-radius:3px"></div></div>';
  };
  var enter = function (id, pick) {
    var d = Object.prototype.hasOwnProperty.call(SBY, id) ? SBY[id] : null, p = P(); if (!d) return;
    
    if (d.pick) { if (!d.pick.some(function (x) { return x[0] === pick; })) return; } else pick = null;
    var why = soloWhy(d);
    if (why) { sys('<span class="text-amber-300">' + esc(d.n) + '：' + esc(why) + '</span>'); return; }
    var md = mode(); if (!pay(md)) { sys('<span class="text-red-400">' + esc(d.n) + '：入場費扣款失敗。</span>'); return; }
    nzRec(p).day[d.id] = dayKey();
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    try { if (typeof closeTownFloatWindow === 'function') closeTownFloatWindow(); } catch (e) {}
    stashAllies(p);
    mapState.current = d.map; p.lastBattleMap = d.map;
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null]; mapState.targetIdx = -1; mapState.forceBoss = false;
    run = { id: id, D: d, md: md, pick: pick || null, ri: 0, spawned: 0, killed: 0, phase: 'room', bossSpawned: false, uni: 100 };
    sys('<span class="font-bold" style="color:#93c5fd">你走進了「' + esc(d.n) + '」（' + COST[md].n + '難度，' + COST[md].amt.toLocaleString() + ' ' + COST[md].cur + '）。【' + esc(d.rooms[0].n) + '】</span>');
    showBattle(); uniShow();
  };
  var leave = function (msg) {
    var d = run && run.D; run = null; uniShow(); if (msg) sys(msg);
    setTimeout(function () { var p = P(); try { if (d && cur() === d.map) { setMapSelectors(d.town); changeMap(true); } } catch (e) {} if (p) restoreAllies(p); try { saveGame(); } catch (e) {} }, 1500);
  };
  var finish = function () {
    try { var pc = nzRec(P()); pc.clears = pc.clears || {}; pc.clears[run.id] = N(pc.clears[run.id]) + 1; } catch (e) {}   
    var d = run.D, got = (d.reward ? d.reward(run) : []).filter(Boolean);
    leave('<span class="font-bold" style="color:#93c5fd">🏆 「' + esc(d.n) + '」通關。</span>' + (got.length ? '<span class="text-amber-200">得到：' + got.map(esc).join('、') + '</span>' : ''));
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
        if (cur() === 'petra_nemesis' && p0 && !p0.classicMode && BID.nemesis) { var nr = nemRec(p0); if (nr.lucky && !nemOn() && idx === 1) { nr.lucky = 0; var keep = DB.maps.petra_nemesis; DB.maps.petra_nemesis = [BID.nemesis]; try { oSpawn.apply(this, arguments); } catch (e) {} DB.maps.petra_nemesis = keep; var nm = mobs()[idx]; if (nm) { nm._nzNem = true; nm._nzBoss = true; sys('<span class="font-bold" style="color:#fca5a5">👑 封印的涅默西斯甦醒了！</span>'); } return; } }
        return oSpawn.apply(this, arguments);
      }
      var ms = mobs(); if (ms[idx] && ms[idx]._dead) ms[idx] = null;
      if (!run || run.D !== d) { if (!run) leave(); return; }
      if (run.phase === 'roomBoss' || run.phase === 'final') {
        if (!run.bossSpawned && idx === 0) {
          run.bossSpawned = true; var bl = bossesNow();
          bl.forEach(function (bid, i) { var m = spawnInto([1, 0, 2, 3, 4][i], [bid], { boss: true, _nzBoss: true }); if (m) { try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(m); } catch (e) {} } });
          sys('<span class="font-bold" style="color:#fca5a5">' + bl.map(function (b) { return esc((DB.mobs[b] || {}).n || b); }).join('、') + ' 現身了。</span>');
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
      if (d.pick || d.finalRand || (d.finalIds && d.finalIds.length)) { run.phase = 'final'; sys('<span style="color:#fca5a5">最深處……</span>'); }
      else { finish(); return; }
    } else sys('<span style="color:#93c5fd">【' + esc(d.rooms[run.ri].n) + '】</span>');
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
    if (run.uni <= 0) leave('<span class="text-red-400 font-bold">守護獨角獸倒下了……中央寺院的挑戰失敗。</span>');
  }, 1000);
  
  setInterval(function () {
    var p = P(); if (!p) return;
    if (run && cur() !== run.D.map) { sys('<span class="text-slate-400">你離開了「' + esc(run.D.n) + '」。</span>'); run = null; uniShow(); }
    if (!run && p.afkNz && p.afkNz.stash) { var inSolo = false; for (var k in SBY) if (cur() === SBY[k].map) inSolo = true; if (!inSolo) restoreAllies(p); }
  }, 1000);
  if (typeof W.loadGame === 'function') { var oLoad = W.loadGame; W.loadGame = function () { var r = oLoad.apply(this, arguments); setTimeout(function () { var p = P(); for (var k in SBY) if (cur() === SBY[k].map && !run) { try { setMapSelectors(SBY[k].town); changeMap(true); } catch (e) {} } if (p) restoreAllies(p); }, 300); return r; }; }

  
  var BOSS_DROP = {
    dream: [['afk_aw_myth_frag', 0.1], ['afk_legend_codex', 0.1]],   
    rift: [['afk_aw_myth_lost', 0.01], ['afk_myth_codex', 0.1]],
    all: [['bk_dark_shadowstun', 1], ['bk_elf_spiritstun', 1]]
  };
  var SPECIAL = {   
    '惡靈守門人': [['relic_soul_helm', 1]], '執行者巴羅卡勒': [['relic_soul_gloves', 1]], '混亂的威里諾': [['relic_soul_boots', 1]], '百獸王卡諾圖': [['relic_soul_armor', 1]], '魔王安德雷亞': [['relic_soul_cloak', 1]],
    '伊弗利特': [['relic_true_dk_flameblade', 1]], '不死鳥': [['relic_true_dk_flameblade', 1]], '巴拉卡斯': [['relic_true_dk_flameblade', 1]],
    '黑暗王子戴歐斯': [['afk_nz_deos_pants', 1], ['afk_nz_deos_boots', 1], ['afk_nz_belief_guard', 1]],
    '貪婪的貝利亞爾': [['afk_nz_belial_black', 1], ['afk_nz_belial_purple', 1], ['afk_nz_belial_ring', 1], ['afk_nz_belief_guard', 1]],
    '嫉妒的公主伊莎貝': [['afk_nz_isabe_ear', 1], ['afk_nz_isabe_brace', 1], ['afk_nz_belief_guard', 1]],
    '監視者拉澤爾': [['afk_nz_lazel_str', 1], ['afk_nz_lazel_dex', 1], ['afk_nz_belief_guard', 1]],
    '封印的涅默西斯': [['relic_worldtree_ring', 1], ['bk_aw_runeblade_trinity', 1], ['bk_aw_runeblade_illusion2', 1]]
  };
  var oFilt = W.__afkDropListFilter;
  W.__afkDropListFilter = function (mob, list) {
    var l = list;
    if (typeof oFilt === 'function') { try { l = oFilt.apply(this, arguments) || list; } catch (e) {} }
    if (!mob) return l;
    var add = [];
    var z = ZBY[cur()]; if (z && z.drops && DROPS[z.drops] && !mob._solo) add = add.concat(DROPS[z.drops]);
    if (mob._solo && (mob._nzBoss || mob.boss) && run) { add = add.concat(BOSS_DROP[run.md] || [], BOSS_DROP.all); if (SPECIAL[mob.n]) add = add.concat(SPECIAL[mob.n]); }
    if (mob._nzNem) add = add.concat(SPECIAL['封印的涅默西斯']);
    if (mob._rdBoss && cur() === 'afk_riftdg') add = add.concat(BOSS_DROP.rift, BOSS_DROP.all);   
    add = add.filter(function (e) { return DB.items[e[0]]; });
    return add.length ? l.concat(add) : l;
  };
  
  var dexReg = function () {
    var X = W.AFK_DEX_EXTRA; if (!X || !X.drop || X.__nz) return; X.__nz = true;
    var nm = function (id) { return (DB.items[id] && DB.items[id].n) || id; };
    var soloBoss = Object.keys(BOSS).filter(function (k) { return k !== 'nemesis'; }).map(function (k) { return BOSS[k][0]; }).concat(['伊弗利特', '不死鳥', '巴拉卡斯', '冰魔', '冰之女王']);
    soloBoss.forEach(function (n) {
      BOSS_DROP.dream.forEach(function (e) { X.drop(n, e[0], e[1], '單人副本・夢域鏡難度', true); });
      BOSS_DROP.rift.forEach(function (e) { X.drop(n, e[0], e[1], '單人副本・次元裂縫難度', true); });
      BOSS_DROP.all.forEach(function (e) { X.drop(n, e[0], e[1], '單人副本', true); });
    });
    Object.keys(SPECIAL).forEach(function (n) { SPECIAL[n].forEach(function (e) { X.drop(n, e[0], e[1], n === '封印的涅默西斯' ? '古代兵器涅默西斯駐紮地' : '單人副本', true); }); });
    X.drop('冰魔', 'relic_icequeen_ear', 5, '冰之女王的宮殿', true);
    var by = {};
    var add = function (id, t) { (by[id] = by[id] || []).push(t); };
    
    var how = function (v) { v = Number(v) || 0; return v >= 100 ? '一定掉' : v >= 20 ? '常常掉' : v >= 3 ? '偶爾掉' : v >= 0.5 ? '不常掉' : v >= 0.05 ? '很少掉' : '極少掉'; };
    Object.keys(SPECIAL).forEach(function (n) { SPECIAL[n].forEach(function (e) { add(e[0], n + '（' + (n === '封印的涅默西斯' ? '古代兵器涅默西斯駐紮地的地圖王' : '單人副本的王') + '）' + how(e[1])); }); });
    add('relic_icequeen_ear', '冰之女王的宮殿（單人副本）打倒冰魔時偶爾掉');
    add('afk_aw_myth_frag', '單人副本（夢域鏡難度）的王很少掉；100 片在覺醒導師合成失去光芒的覺醒職業 神話法術書');
    add('afk_legend_codex', '單人副本（夢域鏡難度）的王很少掉');
    add('afk_aw_myth_lost', '單人副本（次元裂縫難度）的王、次元裂縫的多人副本王極少掉；也可以在覺醒導師用碎片 100 片合成');
    add('afk_myth_codex', '單人副本（次元裂縫難度）的王、次元裂縫的多人副本王很少掉');
    ['bk_dark_shadowstun', 'bk_elf_spiritstun'].forEach(function (id) { add(id, '單人副本的王、次元裂縫的多人副本王不常掉'); });
    Object.keys(DROPS).forEach(function (k) {
      var zs = Object.keys(ZBY).filter(function (zid) { return ZBY[zid].drops === k; }).map(function (zid) { return ZBY[zid].n; });
      if (!zs.length) return;
      DROPS[k].forEach(function (e) { if (DB.items[e[0]] && !/^relic_|^afk_nz_|^bk_/.test(e[0]) ) return; add(e[0], zs.join('、') + '的怪' + how(e[1])); });
    });
    Object.keys(by).forEach(function (id) { if (DB.items[id] && !X.acquire[id]) X.acq(id, by[id].join('；') + '。'); });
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
        + '<div class="ax-h">入場</div>'
        + '<div class="ax-note">難度跟著目前的世界模式：<b>夢域鏡</b> 入場 1,000 龍鑽；<b>次元裂縫</b> 入場 500 血龍鑽。目前：' + (md ? '<b style="color:#fde68a">' + COST[md].n + '</b>' : '<span class="no">沒有開啟夢域鏡或次元裂縫</span>') + '</div>'
        + '<div class="ax-note">單人副本：只有你自己進去，傭兵留在隊伍裡、離開副本就回來。死亡、換地圖就結束。每個副本（每層）每天一次。</div>'
        + '<div class="ax-h">副本</div>';
      list.forEach(function (d) {
        var why = soloWhy(d), flow = d.rooms.filter(function (r) { return !r.chance; }).length + ' 段';
        if (d.group === 'belief' || d.group === 'ruin') flow = '10 波 × 30 隻 → ' + esc((DB.mobs[d.finalIds && d.finalIds[0]] || {}).n || '王');
        h += '<div class="ax-row"><div class="ax-main"><div><div class="ax-name">' + esc(d.n) + '</div><div class="ax-desc">' + (d.lv > 1 ? 'Lv' + d.lv + ' 以上　' : '') + flow + (why ? '　<span class="no">' + esc(why) + '</span>' : '') + '</div></div></div>'
          + '<div class="ax-act">' + (d.pick ? d.pick.map(function (x) { return '<button type="button" data-nz-go="' + d.id + '" data-nz-pick="' + x[0] + '"' + (why ? ' disabled' : '') + '>挑戰' + esc(x[1]) + '</button>'; }).join('') : '<button type="button" data-nz-go="' + d.id + '"' + (why ? ' disabled' : '') + '>進入</button>')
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
    AW.tabs.push({ id: 'mythbook', label: '神話法術書', show: function () { return true; }, render: function (p) {
      
      var K = W.__afkNpcKit, ico = function (id) { return K && K.itemIco ? K.itemIco(id) : ''; };
      var row = function (id, name, desc, btn) { return '<div class="ax-row"><div class="ax-main">' + ico(id) + '<div><div class="ax-name">' + name + '</div><div class="ax-desc">' + desc + '</div></div></div><div class="ax-act">' + btn + '</div></div>'; };
      var fr = cnt('afk_aw_myth_frag'), lost = cnt('afk_aw_myth_lost');
      var h = '<div class="ax-h">神話法術書</div><div class="ax-note">碎片合成失去光芒的法術書，再加上技能秘笈兌換自己職業的神話或傳說法術書。學習時另外需要原本的學習材料。</div>';
      if (K && K.matBar) h += '<div style="margin:6px 0 10px">' + K.matBar(['afk_aw_myth_frag', 'afk_aw_myth_lost', 'afk_myth_codex', 'afk_legend_codex']) + '</div>';
      h += row('afk_aw_myth_lost', esc(DB.items.afk_aw_myth_lost.n), '覺醒職業 神話法術書碎片 ×100 → 1 本　<span class="ax-req"><span class="' + (fr >= 100 ? 'ok' : 'no') + '">' + fr + '</span>/100</span>',
        '<button type="button" data-aw-x="mbfuse"' + (fr < 100 ? ' disabled' : '') + '>合成 1 本</button>');
      if (!AW.isAw(p)) return h + '<div class="ax-note" style="margin-top:8px">覺醒之後才能兌換自己職業的法術書。</div>';
      [['神話', 'afk_myth_codex'], ['傳說', 'afk_legend_codex']].forEach(function (t) {
        var ok = lost >= 10 && cnt(t[1]) >= 1;
        h += '<div class="ax-h" style="margin-top:12px">' + t[0] + '法術書</div><div class="ax-note">失去光芒的法術書 ×10＋' + esc(DB.items[t[1]].n) + ' ×1 換一本（自己選）。</div>';
        books(p, t[0]).forEach(function (b) { h += row(b.bk, esc(b.n), '失去光芒的法術書 <span class="' + (lost >= 10 ? 'ok' : 'no') + '">' + lost + '</span>/10、' + esc(DB.items[t[1]].n) + ' <span class="' + (cnt(t[1]) >= 1 ? 'ok' : 'no') + '">' + cnt(t[1]) + '</span>/1',
          '<button type="button" data-aw-x="mbswap" data-aw-arg="' + b.bk + '|' + t[1] + '"' + (ok ? '' : ' disabled') + '>兌換</button>'); });
      });
      return h;
    }, click: function (x, arg) {
      if (x === 'mbfuse') { if (cnt('afk_aw_myth_frag') < 100) return '碎片不足 100'; take('afk_aw_myth_frag', 100); give('afk_aw_myth_lost', 1); try { saveGame(); } catch (e) {} return '合成了 1 本失去光芒的覺醒職業 神話法術書。'; }
      if (x === 'mbswap') { var a = String(arg || '').split('|'), bk = a[0], cx = a[1]; if (!DB.items[bk] || !DB.items[cx]) return '找不到法術書';
        
        var p9 = P(), tier9 = cx === 'afk_myth_codex' ? '神話' : cx === 'afk_legend_codex' ? '傳說' : null;
        if (!p9 || !AW.isAw(p9) || !tier9 || !books(p9, tier9).some(function (b) { return b.bk === bk; })) return '找不到法術書'; if (cnt('afk_aw_myth_lost') < 10 || cnt(cx) < 1) return '材料不足'; take('afk_aw_myth_lost', 10); take(cx, 1); give(bk, 1); try { saveGame(); } catch (e) {} return '換到了 ' + DB.items[bk].n + '。'; }
    } });
  }

  
  var NZ_CARD = {}, NZ_WHERE = { deos: '信念之塔 1 樓', belial: '信念之塔 2 樓', isabe: '信念之塔 3 樓', lazel: '信念之塔 4 樓', klein: '破滅的奇岩地監 1 樓', talos: '破滅的奇岩地監 2 樓', gorogus: '破滅的奇岩地監 3 樓', dektos: '破滅的奇岩地監 4 樓',
    leo1: '火龍巢穴 第一區', leo2: '火龍巢穴 第二區', leo3: '火龍巢穴 第三區', dreamlord: '中央寺院', s_gate: '屍魂塔 第一層', s_exec: '屍魂塔 第二層', s_chaos: '屍魂塔 第三層', s_mammon: '屍魂塔 隱藏房間（30%）', s_beast: '屍魂塔 第四層', s_andrea: '屍魂塔 頂端', nemesis: '古代兵器涅默西斯駐紮地（跟地圖王一樣的出現規則）' };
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
  var wLi = function (x) { return '<div class="m-wiki-desc" style="margin-top:4px;">・' + x + '</div>'; };
  var ELE_N = { fire: '火', water: '水', wind: '風', earth: '地', none: '無' };
  var mobN = function (id) { var b = Object.keys(BOSS).filter(function (k) { return k === id; })[0]; if (b) return BOSS[b][0]; var m = DB.mobs[id]; return m ? m.n : id; };
  var itemN = function (id) { var d = DB.items[id]; return d ? d.n : id; };
  var uniq = function (a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); };
  var dropTxt = function (list) { return (list || []).filter(function (e) { return DB.items[e[0]]; }).map(function (e) { return wEsc(itemN(e[0])) + ' ' + e[1] + '%'; }).join('、'); };
  var mapN = function (k) { var t = TOWNS[k]; if (t) return t.n; var m = DB.maps && DB.maps[k]; return (m && m.n) || ({ town_pride: '傲慢之塔', town_giran: '奇岩村', town_oren: '歐瑞村', town_aden: '亞丁城鎮', town_witon: '威頓村', town_gludio: '古魯丁村' })[k] || k; };
  var wiki = function (H) {
    if (H && typeof H.tbl === 'function') wTbl = H.tbl;
    var h = '<div class="m-wiki-note">佩特拉、雪壁營地、城堡地監，以及信念之塔、破滅的奇岩地監、冰之女王的宮殿、中央寺院、火龍巢穴、屍魂塔六個單人副本。地圖從「移動」選單選，單人副本找入口的 NPC。</div>';
    
    var rows = ZONES.map(function (z) {
      var gate = z.gate && z.gate.castle ? '要擁有' + ({ kent: '肯特城', orc_fortress: '妖魔堡', windwood: '風木城' }[z.gate.castle] || z.gate.castle) : '';
      return [wEsc(z.n), z.cat === 'dungeon' ? '地監' : '野外', 'Lv' + z.lv, z.weak ? '弱' + (ELE_N[z.weak] || z.weak) : '—', wEsc(uniq(z.mobs.map(mobN)).join('、')), gate ? '<b>' + gate + '</b>' : '—'];   
    });
    h += wCard('地圖一覽', wTbl(['地圖', '類型', '怪物等級', '弱點', '怪物', '進入條件'], rows) + wLi('城堡地監沒有時數限制，要擁有那座城才能進去。') + wLi('「封印的涅默西斯」在古代兵器涅默西斯駐紮地：打倒 300 隻一般怪出現；累計 3,000 隻以後改成每 100 隻 1%。'));
    
    h += wCard('村莊', wTbl(['村莊', 'NPC'], Object.keys(TOWNS).map(function (k) { var t = TOWNS[k]; return [wEsc(t.n), wEsc((t.npcs || []).map(function (n) { return n.n + (n.title ? '（' + n.title + '）' : ''); }).join('、'))]; })));
    
    h += wCard('單人副本：共通規則', [
      '難度跟著目前的世界模式：<b>夢域鏡</b>入場 ' + COST.dream.amt.toLocaleString() + ' 龍鑽、<b>次元裂縫</b>入場 ' + COST.rift.amt.toLocaleString() + ' 血龍鑽；兩種都沒開就不能進。',
      '每個副本每天一次；信念之塔、破滅的奇岩地監是每一層各一次。',
      '傭兵不用解散：進副本時留在隊伍裡、暫時不出場，離開副本就回來。'
    ].map(wLi).join(''));
    
    var groups = {}; SOLO.forEach(function (d) { (groups[d.group] = groups[d.group] || []).push(d); });
    Object.keys(NPCS).forEach(function (g) {
      var info = NPCS[g], list = groups[g] || []; if (!list.length) return;
      var body = wLi('入口：' + wEsc(mapN(list[0].town)) + '的「' + wEsc(info[1]) + '」。') + wLi(wEsc(info[3]));
      var r2 = [];
      list.forEach(function (d) {
        var rooms = d.rooms || [], bosses = [];
        rooms.forEach(function (rm) { (rm.boss || []).forEach(function (b) { bosses.push(BOSS[b] ? BOSS[b][0] : mobN(b)); }); });
        var fin = (d.final || []).map(function (b) { return BOSS[b] ? BOSS[b][0] : mobN(b); }).concat((d.finalRand || []).length ? [(d.finalRand || []).map(mobN).join('／') + '（三選一）'] : []).concat((d.pick || []).length ? [d.pick.map(function (x) { return x[1]; }).join('或') + '（進去後二選一）'] : []);
        var mobsAll = uniq([].concat.apply([], rooms.map(function (rm) { return rm.mobs || []; })).map(mobN));
        r2.push([wEsc(d.n), rooms.length + (d.group === 'belief' || d.group === 'ruin' ? ' 波（每波 ' + (rooms[0] && rooms[0].k) + ' 隻）' : ' 區'), wEsc(mobsAll.join('、')), wEsc(bosses.concat(fin).join('、'))]);
      });
      body += wTbl(['副本', '進度', '怪物', '王'], r2);
      h += wCard(info[2], body);
    });
    
    var eq = Object.keys(NEWI).filter(function (id) { var d = DB.items[id]; return d && /^(wpn|arm|acc)$/.test(d.type); });
    h += wCard('新裝備與遺物', '<div class="m-wiki-desc">' + uniq(eq.map(function (id) { return wEsc(DB.items[id].n); })).join('、') + '</div>' + wLi('能力請看物品說明。'));
    return h;
  };

  W.__afkNewZones = { gateWhy: gateWhy, soloWhy: soloWhy, leave: leave, wiki: wiki, NZ_CARD: NZ_CARD, ZONES: ZONES, ZBY: ZBY, TOWNS: TOWNS, SOLO: SOLO, SBY: SBY, DROPS: DROPS, BOSS_DROP: BOSS_DROP, BID: BID, clone: clone, sandOpen: sandOpen, mode: mode, enter: enter, run: function () { return run; }, nemRec: nemRec,
    
    exped: {
      check: function (id, md) { var d = SBY[id]; if (!d) return '未知副本'; var m = mode(); if (m !== md) return md === 'rift' ? '需要開啟次元裂縫模式' : '需要開啟夢域鏡模式（不是次元裂縫）'; return soloWhy(d, !/^afk_solo_/.test(String(cur() || ''))); },
      enter: function (id) { var d = SBY[id]; enter(id, d && d.pick ? d.pick[0][0] : null); },
      clears: function (id) { var p = P(); return p ? N(((nzRec(p).clears) || {})[id]) : 0; },
      growthCheckpoint: function () { if (!run) return null; var c = {}; Object.keys(run).forEach(function (k) { if (k !== 'D') c[k] = run[k]; }); return JSON.parse(JSON.stringify(c)); },
      growthRestore: function (q) { if (!q) { run = null; uniShow(); return; } var d = SBY[q.id]; if (!d || cur() !== d.map) throw Error('單人副本進度不相容，請結束本輪'); run = JSON.parse(JSON.stringify(q)); run.D = d; uniShow(); },
      run: function () { return run; }
    }, holds: holds };
})();

}catch(e){try{console.error("[pack] afk-newzones.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items || typeof TRIAL_Q === 'undefined') { console.warn('[AFK-questhub] 缺少任務系統，略過'); return; }
  var NPC = 'npc_afk_storyteller', NPC_N = '無名的說書人', NPC_TOWN = 'town_sherine', NOVICE = 'npc_afk_novice', RR = 'afkQuestHubRR';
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
  var EXTRA_MAP_N = { oblivion_island: '遺忘之島' };   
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
    return (whereCache[id] = { map: maps.join('、'), mobs: mobs });
  };

  
  var gateWhy = function (key, p) {
    var L = W.__afkQGates || [];
    for (var i = 0; i < L.length; i++) { var r = ''; try { r = L[i](key, p) || ''; } catch (e) {} if (r) return r; }
    return '';
  };
  var splitGiver = function (s) { var m = /^(.*?)・接取：(.*)$/.exec(String(s || '')); return m ? { map: m[1], giver: m[2] } : { map: String(s || ''), giver: '' }; };

  
  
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

  
  var TRIAL_T = { 15: '第一個試煉', 30: '第二個試煉', 45: '第三個試煉' };
  var coreTrials = function (p) {
    var qc = QC(p), keys = Object.keys(TRIAL_Q).filter(function (k) { var c = TRIAL_Q[k]; return c && c.cls === qc && /^[a-z]+(15|30|45)$/.test(k) && !c.afkLore; });
    keys.sort(function (a, b) { return TRIAL_Q[a].lv - TRIAL_Q[b].lv; });
    var ch = keys.map(function (k) {
      var c = TRIAL_Q[k], per = (c.reqs || []).map(function (r) { var w = whereOfItem(r[0]); return { n: itemN(r[0]), map: w.map, mobs: w.mobs.slice(0, 2) }; });
      var x = tqChapter(p, k, { title: c.lv + ' 級試煉', prevOk: true }); if (x) x.per = per; return x;
    }).filter(Boolean);
    var c50 = typeof TRIAL_50_CFG !== 'undefined' && TRIAL_50_CFG[qc];
    if (c50) {
      var s50 = N(p.trialStage), nS = c50.stages.length, stg = s50 >= 1 && s50 <= nS ? c50.stages[s50 - 1] : null;
      var state = s50 >= nS + 2 ? 'done' : N(p.lv) < 50 ? 'lv' : s50 === 0 ? 'new' : 'active';
      var prog = [], map = '', mobs = [], btn = '';
      if (stg) { var hv = have(stg.id); prog.push({ n: stg.nm, h: Math.min(hv, stg.cnt), need: stg.cnt }); map = stg.hint || ''; if (hv >= stg.cnt) { state = 'ready'; btn = 'turn'; } }
      else if (s50 === nS + 1) { var need = c50.exMatCnt || 1, hx = have(c50.exMat), w = whereOfItem(c50.exMat); prog.push({ n: c50.exMatNm, h: Math.min(hx, need), need: need }); map = w.map ? w.map + '（魔族神殿已開放）' : '魔族神殿'; mobs = w.mobs; if (hx >= need) { state = 'ready'; btn = 'done'; } }
      else if (s50 === 0) map = c50.stages.map(function (x) { return x.nm + '：' + (x.hint || ''); }).join('；') + '；最後交 ' + c50.exMatNm;
      ch.push({ kind: 't50', key: 't50', lv: 50, title: '50 級試煉' + (stg ? '（第 ' + s50 + '／' + nS + ' 階段）' : s50 === nS + 1 ? '（最終兌換）' : ''), map: map, mobs: mobs, giver: who(c50.npc), s: state, prog: prog,
        rw: (c50.rewards || []).map(function (r) { return r.nm; }), btn: btn, note: '完成後魔族神殿永久開放。' });
    }
    return ch;
  };
  var sagaLine = function (p) {
    var S = W.AFK_CLASS_SAGA, qc = QC(p); if (!S || !S.saga || !S.saga[qc]) return null;
    var s = S.saga[qc];
    
    var sc = function (i) { return i === 5 ? [itemN('scroll_weapon_b') + ' ×2', itemN('scroll_armor_b') + ' ×2'] : [itemN(i % 2 === 0 ? 'scroll_armor_b' : 'scroll_weapon_b') + ' ×1']; };
    var list = (S.chapters || []).filter(function (c) { return c.cls === qc; }).map(function (c, i) { return { key: c.key, title: c.title, map: c.map, mobs: c.mobs || [], giver: s.town + ' ' + s.hostN, story: c.story, extra: ['經驗'].concat(sc(i)) }; });
    return { name: '職業劇情「' + s.arc + '」', ch: seqLine(p, list) };
  };
  var adenLine = function (p) {
    var A = W.AFK_ADEN_QUESTS; if (!A || !A.quests) return [];
    return seqLine(p, A.quests.map(function (q) { return { key: A.keyOf(q, p), title: q.title, map: q.map, mobs: q.mobs || [], giver: '亞丁 近衛隊長 雷歐', story: q.story, extra: (q.scrolls || []).map(function (x) { return itemN(x[0]) + ' ×' + x[1]; }) }; }));
  };
  var loreLine = function (p, id) {
    var L = W.__afkLore, line = L && L.lines && L.lines[id]; if (!line) return [];
    var qc = QC(p);
    return seqLine(p, line.chapters.map(function (c, i) {
      var sg = splitGiver(c.map), mobs = [];
      (c.reqs || []).forEach(function (r) { (r.mobs || []).forEach(function (m) { if (mobs.indexOf(m) < 0) mobs.push(m); }); });
      
      var extra = (c.first || []).map(function (f) { return (f[0] === 'gold' ? '金幣' : itemN(f[0])) + ' ×' + Number(f[1]).toLocaleString(); });
      if (c.dia) extra.push('龍之鑽石 ×' + c.dia);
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
    var horn = W.__afkHorn ? N(W.__afkHorn.lv(p)) : 0, tot = recTotal(p), sh = '席琳神殿';
    var steps = [
      { title: '踏進次元裂縫', done: !why && !!(r.ever || r.on), map: sh + '：向席琳祈禱「踏進次元裂縫」',
        prog: [yes('二次轉生', N(p.rebirth) >= 2), yes('打贏終焉第三階層', !!(p.afkFinalTier && p.afkFinalTier.t3 === 'win')), yes('踏進過次元裂縫', !!(r.ever || r.on))],
      },
      { title: '取回繁星之力 ×3（15%）', done: recRow(p, '取回繁星之力') >= 15, map: sh + ' 喬斯達：星途遠征「次元裂縫」世界（每天 1 次）',
        prog: [{ n: '通關次數', h: Math.min(3, N(r.stars)), need: 3 }] },
      { title: '次元探險者（5%）', done: recRow(p, '次元探險者') > 0, map: sh + ' 裂縫之門升階',
        prog: [yes('遠征位階「上位者」', N(x.rank) >= 4), { n: '遠征點數', h: Math.min(N(x.pts), 1000), need: 1000 }] },
      { title: '遠征星途者（5%）', done: recRow(p, '遠征星途者') > 0, map: sh + ' 裂縫之門：再升一階',
        prog: [{ n: '裂縫點數', h: Math.min(N(r.pts), 100), need: 100 }] },
      { title: '織羽手環（5%）', done: recRow(p, '織羽手環') > 0, map: sh + ' 赫菲：六種手環各一個 3 階合成，要裝著',
        prog: [] },
      { title: '之魂憶起＋太陽神凱布利（5%）', done: recRow(p, '之魂憶起＋太陽神凱布利') > 0, map: '次元的鍛造師「之魂憶起」＋聖甲蟲 Lv100 找莉娜換凱布利',
        prog: [yes('之魂憶起', !!r.soulMem), yes('太陽神凱布利（裝著）', !!r.khepri)] },
      { title: '阿納金的號角 4 級（5%，上限 +5%）', done: horn >= 4, map: '打倒阿納金第 5 形態拿號角，次元的鍛造師強化',
        prog: [{ n: '號角等級', h: Math.min(horn, 4), need: 4 }] },
      { title: '取回到上限 45%', done: tot.cap >= 45 && tot.v >= 45, map: '任選一項：次元手環 10%、魄印、庇護者之戒、占星者…（見小百科「次元裂縫」）',
        prog: [{ n: '取回力量', h: tot.v, need: 45 }] }
    ];
    var cur = -1;
    return steps.map(function (o, i) {
      var s = o.done ? 'done' : 'todo';
      if (!o.done && cur < 0 && (i === 0 || steps[0].done)) { cur = i; s = 'active'; }
      if (!o.done && i > 0 && !steps[0].done) s = 'gate';
      return { kind: 'goal', key: 'rec' + i, lv: 1, title: '第 ' + (i + 1) + ' 步：' + o.title, map: o.map, mobs: [], giver: '', s: s, prog: o.prog, rw: [], note: o.note || '',
        why: s === 'gate' ? '先完成第 1 步：' + (why || '踏進次元裂縫') + (why ? '' : '。') : '' };
    });
  };

  
  var LINES = [
    { id: 'novice', icon: '🌱', name: '新手任務', range: 'Lv1～50', about: '剛出發的第一件事：在說話之島找新手指導員 莉娜，打 30 隻怪換一把職業武器。' },
    { id: 'trial', icon: '⚔️', name: '職業試煉', range: 'Lv15～50', about: '每個職業的導師各給四次試煉，過關拿職業裝備與技能書；50 級試煉通過後魔族神殿開放。' },
    { id: 'redlion', icon: '🦁', name: '主線「紅獅之誓」', range: 'Lv10～55', about: '亞丁王族最後的血脈與紅獅騎士團的故事，從說話之島一路追到傲慢之塔的反王肯恩。' },
    { id: 'hardin', icon: '📘', name: '支線「知識與背叛」', range: 'Lv20～70', about: '大魔法師哈汀的弟子們在說話之島與象牙塔之間留下的祕密，最後進入哈汀的時空。' },
    { id: 'saga', icon: '🗡️', name: '職業劇情', range: 'Lv55～80', about: '接在職業試煉之後，各職業自己的六章故事；最後一章給傳承腰帶與傳承武器。' },
    { id: 'aden', icon: '🏰', name: '「亞丁的陰影」', range: 'Lv55～80', about: '反王肯恩被逐出亞丁後暗中結盟，近衛隊長雷歐要你追查；全套亞丁近衛裝備。' },
    { id: 'halpas', icon: '🐉', name: '終章「闇龍的低語」', range: 'Lv85～100', about: '光龍奧拉奇里亞追查闇龍哈爾巴斯的復活，最後在時空裂痕的闇龍之巢決戰。' },
    { id: 'dreamq', icon: '🌙', name: '「水面下的證詞」', range: '終焉之後', about: '席琳夢域鏡世界、挑戰過終焉第一階層才開始：死亡之海的真相，七個 NPC 各講一段。' },
    { id: 'riftq', icon: '🌀', name: '「吞噬天空的光」', range: '二轉之後', about: '二次轉生、打贏終焉第三階層、進過次元裂縫才開始：天上那道光究竟是什麼。' },
    { id: 'evaq', icon: '💧', name: '「伊娃的水」', range: '二轉之後', about: '接在「吞噬天空的光」第 3 章之後，海音的琉米埃爾講伊娃女神自己的故事。' },
    { id: 'recover', icon: '💪', name: '取回力量之路', range: '二轉之後', about: '裂縫裡面板只剩 50%，照這幾步取回（上限 40%，號角 4 級後 45%）。做到自動打勾，可跳著做。' },
    { id: 'road', icon: '✨', name: '覺醒之路', range: 'Lv15～80', about: '覺醒職業專屬的五章，引路人站在本職試煉導師旁邊。' }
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
    return { kind: 'nov', key: 'nov', lv: 1, title: '新手任務', map: '打倒 ' + need + ' 隻怪物，哪裡的都可以', mobs: [], giver: '說話之島 新手指導員 莉娜', s: s0 === 1 ? (k >= need ? 'ready' : 'active') : 'new',
      prog: s0 === 1 ? [{ n: '打倒怪物', h: Math.min(k, need), need: need }] : [], rw: [itemN(Q.idOf(40, QC(p))) + ' +' + (Q.EN || 7)], line: '新手任務', li: 0 };
  };
  
  var roadChapter = function (p) {
    var R = W.__afkAwakenRoad, A = W.__afkAwaken; if (!R || !A || !A.CLS || !A.CLS[p.cls] || !R.ROAD[p.cls]) return null;
    var q = p.awkRoad && p.awkRoad.cls === p.cls && Array.isArray(p.awkRoad.s) ? p.awkRoad : { cls: p.cls, s: [0, 0, 0, 0, 0], k: 0, i: 0, b: {} };
    var i = R.cur(q); if (i >= 5) return null;
    var g = R.ROAD[p.cls].guide, s0 = q.s[i], ok = false; try { ok = s0 === 1 && R.ready(p, q, i); } catch (e) {}
    return { kind: 'road', key: 'road' + i, lv: R.LV[i], title: '覺醒之路 第 ' + (i + 1) + ' 章「' + R.CH_N[i] + '」', map: '', mobs: [], giver: mapN(g.town) + ' ' + g.n, prog: [], rw: [],
      s: s0 === 1 ? (ok ? 'ready' : 'active') : N(p.lv) < R.LV[i] ? 'lv' : 'new', note: '詳細和按鈕在下面的「覺醒之路」。', line: '覺醒之路', li: LINES.length - 1 };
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
    + '#afk-qh .qh-line>summary::-webkit-details-marker{display:none}#afk-qh .qh-line>summary::before{content:"▸";color:#8d6846}#afk-qh .qh-line[open]>summary::before{content:"▾"}'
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
  var BADGE = { done: '已完成', ready: '可交付', active: '進行中', 'new': '可以接', lv: '等級不足', lock: '未解鎖', gate: '條件未達', todo: '還沒做' };
  var where = function (c) { var m = (c.mobs || []).filter(function (x) { return String(c.map || '').indexOf(x) < 0; }); return (c.map ? '<b>' + esc(c.map) + '</b>' : '') + (m.length ? '（' + m.slice(0, 4).map(esc).join('、') + (m.length > 4 ? '…' : '') + '）' : ''); };
  var progH = function (c) { return c.prog.map(function (x) { return esc(x.n) + ' <span class="' + (x.h >= x.need ? 'qh-ok' : 'qh-no') + '">' + x.h + '／' + x.need + '</span>'; }).join('、'); };
  var actH = function (c) {
    if (c.kind === 'goal') return c.s === 'gate' ? '<span class="qh-why">' + esc(c.why) + '</span>' : '';
    if (c.kind === 'road') return c.s === 'lv' ? '<span class="qh-why">Lv' + c.lv + ' 才能接。</span>' : '';
    if (c.kind === 'nov') {
      if (c.s === 'new') return '<button class="btn bg-amber-800 hover:bg-amber-700 font-bold" data-qh="nov:acc">接取</button>';
      if (c.s === 'ready') return '<button class="btn bg-emerald-800 hover:bg-emerald-700 font-bold" data-qh="nov:done">交付</button>';
      return '';
    }
    if (c.kind === 't50') {
      if (c.s === 'new') return '<button class="btn bg-amber-800 hover:bg-amber-700 font-bold" data-qh="t50:acc">接取</button>';
      if (c.s === 'ready') return '<button class="btn bg-emerald-800 hover:bg-emerald-700 font-bold" data-qh="t50:' + c.btn + '">交付</button>';
    } else {
      if (c.s === 'new') return '<button class="btn bg-amber-800 hover:bg-amber-700 font-bold" data-qh="acc:' + esc(c.key) + '">接取</button>';
      if (c.s === 'ready') return '<button class="btn bg-emerald-800 hover:bg-emerald-700 font-bold" data-qh="done:' + esc(c.key) + '">交付</button>';
    }
    if (c.s === 'lv') return '<span class="qh-why">Lv' + c.lv + ' 才能接。</span>';
    if (c.s === 'lock') return '<span class="qh-why">先完成「' + esc(c.prevTitle) + '」。</span>';
    if (c.s === 'gate') return '<span class="qh-why">' + esc(c.why) + '</span>';
    if (c.s === 'active') return '<span class="qh-m">打倒指定怪物必定掉落，集滿為止。</span>';
    return '';
  };
  var chH = function (c, withLine) {
    var h = '<div class="qh-ch"><div class="qh-h">' + (withLine && c.line !== c.title ? '<span class="qh-rg">' + esc(c.line) + '</span>' : '') + '<span class="qh-t">' + esc(c.title) + '</span>' + (c.kind === 'goal' ? '' : '<span class="qh-lv">Lv' + c.lv + '</span>') + '<span class="qh-b b-' + c.s + '">' + BADGE[c.s] + '</span></div>';
    if (c.s === 'lock') h += '<div class="qh-act">' + actH(c) + '</div>';
    else if (c.s !== 'done') {
      if (c.per) c.per.forEach(function (x) { h += '<div class="qh-m">' + esc(x.n) + '：' + (x.mobs.length ? '打' + x.mobs.map(esc).join('、') : '') + (x.map ? '（<b>' + esc(x.map) + '</b>）' : '') + '</div>'; });
      else if (c.map || (c.mobs && c.mobs.length)) h += '<div class="qh-m">去哪裡：' + where(c) + '</div>';
      if (c.prog.length && (c.s === 'active' || c.s === 'ready' || c.kind === 't50' || c.kind === 'goal')) h += '<div class="qh-m">進度：' + progH(c) + '</div>';
      else if (c.prog.length && !c.per) h += '<div class="qh-m">要收集：' + c.prog.map(function (x) { return esc(x.n) + '×' + x.need; }).join('、') + '</div>';
      if (c.rw.length) h += '<div class="qh-m">獎勵：' + c.rw.map(esc).join('、') + '</div>';
      if (c.giver) h += '<div class="qh-m">原本找：' + esc(c.giver) + '</div>';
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
      cnt = dn + '／' + ch.length + (ch.some(function (c) { return c.s === 'ready'; }) ? '　<span class="qh-ok">有可交付</span>' : '');
    }
    var open = view.open[d.id] != null ? view.open[d.id] : false;
    var h = '<details class="qh-line" data-qh-line="' + d.id + '"' + (open ? ' open' : '') + '><summary><span>' + d.icon + '</span><span class="qh-ln">' + esc(name) + '</span><span class="qh-rg">' + esc(d.range) + '</span><span class="qh-cnt">' + cnt + '</span></summary><div class="qh-body">'
      + '<div class="qh-about">' + esc(d.about) + '</div>';
    if (d.id === 'novice' || d.id === 'road') h += '<div class="qh-emb" id="afk-qh-emb-' + d.id + '"></div>';
    else if (!ch.length) h += '<div class="qh-m">這個職業沒有這條任務。</div>';
    else ch.forEach(function (c) { h += chH(c, false); });
    return h + '</div></details>';
  };
  var questH = function (p) {
    var h = '', nx = nextSteps(p);
    h += '<div class="qh-next"><h4>下一步</h4>' + (nx.length ? nx.map(function (c) { return chH(c, true); }).join('') : '<div class="qh-m">目前所有任務都做完了。</div>') + '</div>';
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
    var h = '<div id="afk-qh"><div class="qh-tabs"><button type="button" data-qh="tab:quest"' + (view.tab === 'quest' ? ' class="on"' : '') + '>📋 任務</button><button type="button" data-qh="tab:story"' + (view.tab === 'story' ? ' class="on"' : '') + '>📖 故事集</button></div>';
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
        if (!done && g) { var t = document.createElement('div'); t.className = 'alq-note'; t.style.marginTop = '4px'; t.textContent = '這一章找' + g + (g.indexOf(NPC_N) >= 0 ? '' : '（無名的說書人那裡也能接）') + '。'; el.appendChild(t); }
      });
      if (!mine) { card.remove(); return; }
      var intro = card.querySelector(':scope > .alq-intro'); if (intro) intro.remove();
      var outro = card.querySelector(':scope > .alq-outro'); if (outro) outro.remove();
      if (!P() || !P().classicMode) { var n = document.createElement('div'); n.className = 'alq-note'; n.style.margin = '0 0 10px'; n.textContent = '整條劇情在席琳神殿的無名的說書人那裡看。'; card.appendChild(n); }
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
    box.innerHTML = '<div id="afk-qh"><div class="qh-next"><h4>下一步</h4>' + (nx.length ? nx.map(function (c) { return chH(c, true); }).join('') : '<div class="qh-m">目前沒有可以接的任務。</div>')
      + '<div class="qh-m" style="margin-top:6px">所有任務都可以在席琳神殿的無名的說書人那裡接、交。</div></div></div>';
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
  var where1 = function (p, c) { return c.kind === 'nov' ? '去' + c.giver : p.classicMode ? '找' + c.giver : '去席琳神殿找無名的說書人（或' + c.giver + '）'; };
  var check = function () {
    var p = P(); if (!p) return;
    if (seen.p !== p) {
      seen.p = p; seen.lv = N(p.lv); seen.keys = avail(p);
      var ks = Object.keys(seen.keys);
      if (N(p.lv) <= 30 && ks.length) { var c0 = seen.keys[ks.sort(function (a, b) { return seen.keys[a].lv - seen.keys[b].lv; })[0]]; sys('<span class="text-amber-300">📋 可以接任務「' + esc(c0.title) + '」：' + esc(where1(p, c0)) + '。</span>'); }
      return;
    }
    if (N(p.lv) === seen.lv) return;
    var lvUp = N(p.lv) > seen.lv; seen.lv = N(p.lv);
    var now = avail(p), fresh = Object.keys(now).filter(function (k) { return !seen.keys[k]; });
    seen.keys = now;
    if (!lvUp || !fresh.length) return;
    fresh.sort(function (a, b) { return now[a].lv - now[b].lv; });
    var c = now[fresh[0]], more = fresh.length > 1 ? '等 ' + fresh.length + ' 個任務' : '';
    sys('<span class="text-amber-300 font-bold">📋 新任務：</span><span class="text-amber-200">「' + esc(c.title) + '」' + more + '可以接了，' + esc(where1(p, c)) + '。</span>');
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
    sys('<span class="font-bold" style="color:#fde68a">💪 取回力量之路：完成「' + esc(ch[fresh].title.replace(/^第 \d+ 步：/, '')) + '」。</span>'
      + (nx ? '<span class="text-amber-200">下一步：' + esc(nx.title.replace(/^第 \d+ 步：/, '')) + '（' + esc(nx.map) + '）。</span>' : '<span class="text-amber-200">整條路都走完了。</span>'));
  };
  setInterval(function () { try { recCheck(); } catch (e) {} }, 10000);

  W.__afkQuestHub = { render: render, recoverLine: recoverLine, nextSteps: nextSteps, allChapters: allChapters, lines: LINES, whereOfItem: whereOfItem };
  console.log('[AFK-questhub] 已啟用：說書人任務總窗口');
})();

}catch(e){try{console.error("[pack] afk-questhub.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
