

(function (W) {
  'use strict';
  
  
  var NE = W.Error, RA = Reflect.apply, S_IDX = String.prototype.indexOf, S_SPLIT = String.prototype.split, S_CC = String.prototype.charCodeAt;
  var tamperPend = [];
  var tamperLast = {};
  var noteTamper = function (k, v) { var dk = String(k) + '|' + String(v == null ? '' : v).slice(0, 80); if (tamperLast[dk] && Date.now() - tamperLast[dk] < 600000) return; tamperLast[dk] = Date.now(); try { if (W.LineageTrace) W.LineageTrace.note(k === 'lsEdit' || k === 'unsignedSave' ? 'edit' : k === 'prepareStackTrace' ? 'tool' : 'f12', k, v); } catch (e) {} tamperPend.push([String(k), v == null ? '' : String(v).slice(0, 80), Date.now()]); if (tamperPend.length > 30) tamperPend.shift(); try { if (W.__afkAcFlushTamper) W.__afkAcFlushTamper(); } catch (e) {} };
  try { Object.defineProperty(NE, 'prepareStackTrace', { configurable: false, enumerable: false, get: function () { return undefined; }, set: function (v) { if (v) noteTamper('prepareStackTrace'); } }); } catch (e) {}
  try { var lim0 = NE.stackTraceLimit; Object.defineProperty(NE, 'stackTraceLimit', { value: typeof lim0 === 'number' ? lim0 : 10, writable: true, configurable: false, enumerable: true }); } catch (e) {}
  var fnv = function (s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };
  var ACCT_SALT = 'lgacct:7d1:';
  var stSig = function (x) { return fnv(ACCT_SALT + 'st|' + x.t + '|' + x.n + '|' + x.f + '|' + (x.c || 0) + (x.a ? '|A' : '')); };   
  var stampOk = function (x) { return !!(x && x.k === stSig(x) && !x.f); };
  var ONCE = { afk_fate_unlock: 20, afk_runebox_3: 20 };
  var sealKind = function (id, d) { if (!d) return ''; if (String(id) === '99998' || String(id) === '99999' || d.gmOnly) return 'gm'; if (d.dimRelic || d.dimDragon != null) return 'dim'; if (d.relicEvo != null) return 'supreme'; if (d.relicAsc != null && d.type === 'acc') return 'ascacc'; return ''; };
  W.LineageItemAudit = Object.freeze({validStamp: stampOk, item: function (it, d) {
    var kind = sealKind(it.id, d);
    return { high: !!kind || !!(d && !it.acx && (ONCE[it.id] || d.relicAsc >= 1)), sealed: !!it.acm || (!!kind && (!!it.afkDup || !stampOk(it.acs))) };   
  }});
  if (typeof DB === 'undefined' || !DB.items) return;
  var SALT = 'lgac:5b1e9c:', PWH = '49462dbd53447d0f175d972fef88c1ff48831462d2245c343bbc2eb84b5aa5d0';
  var OB_KEY = 'lineage_ob_v1', OB_SALT = 'lgob:91c2:';
  var LAUNCH = Date.UTC(2026, 10, 10, 16, 36);   
  var QDAYS = 3, FACTOR = 3, GRACE_H = 5, HONEY_DAYS = 3, TICK = 100;
  var dg = function (s) { try { return W.LineageIdentityDigest(String(s)); } catch (e) { return ''; } };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var unlocked = false, adminLog = [], inTick = 0, importAllowUntil = 0, swapOk = false;
  
  
  
  var LOCAL = function () { try { return W.__afkDevLocal === true && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && !W.__afkAcTest; } catch (e) { return false; } };
  var INIT_KEY = 'lineage_ac_init_v1';
  var initRec = function (id, set) { try { var m = JSON.parse(localStorage.getItem(INIT_KEY) || '{}'); if (set && !m[id]) { m[id] = Date.now(); localStorage.setItem(INIT_KEY, JSON.stringify(m)); } return m[id] || 0; } catch (e) { return 0; } };

  
  var GL = '\u0337\u0338\u0335\u0334\u2591\u2592\u2593\u2588\u2599\u259b\u259c\u259f\u25c8\u25c7\u2307\u2301\u235c\u2349\u2394\u23c3\u23da';
  var garble = function (n) { var s = ''; for (var i = 0; i < n; i++) s += GL.charAt(Math.floor(Math.random() * GL.length)); return s; };
  DB.items.afk_glitch = { n: garble(6), type: 'misc', p: 0, gachaWeight: 0, noSell: true, noTrade: true, c: 'text-slate-500', img: 'assets/icons/items/\u539f\u77f3\u788e\u7247.png', d: garble(18) };

  
  var policy = W.LineageOwnerPolicy || { roles: [] };
  var roles = {}; (policy.roles || []).forEach(function (r) { roles[r] = 1; });
  var ident = function (p) { try { return W.LineageIntegrityCore.identity(p); } catch (e) { return ''; } };
  var ownerCache = new WeakMap();
  var browserOwner = function () {
    var v = ''; try { v = localStorage.getItem(OB_KEY) || ''; } catch (e) { return false; }
    if (!v) return false;
    return (policy.roles || []).some(function (r) { return dg(OB_SALT + r) === v; });
  };
  var isOwner = function (p) {
    if (!p) return false;
    if (W.__afkAcTest && W.__afkAcTest.notOwner) return false;
    if (srvGm && srvGm.e > Date.now()) return true;   
    if (ownerCache.has(p)) return ownerCache.get(p);
    var r = dg(ident(p)), own = !!roles[r];
    
    try { if (localStorage.getItem(OB_KEY)) localStorage.removeItem(OB_KEY); } catch (e) {}
    ownerCache.set(p, own); return own;
  };

  
  
  
  
  var GM_PUB = { kty: 'EC', crv: 'P-256', x: 'pPBxVyyP4S6OSDQ-M5ReMr-_0OsDiGs4uHiOkfz2XnQ', y: 'TeSBM4FTIBQ0F41GeWg_uQSgZBH5me7XduVMbDcCcvU' };
  var GMP_KEY = 'fb5_gm_proof_v1', srvGm = null;
  var SUB = (W.crypto && W.crypto.subtle) || null;
  var S_VERIFY = SUB && SUB.verify, S_IMPORT = SUB && SUB.importKey, S_DIGEST = SUB && SUB.digest;
  var J_PARSE = JSON.parse, O_FETCH = W.fetch, TE = W.TextEncoder, TD = W.TextDecoder, A2B = W.atob;
  var gmIdent = function () { try { var o = J_PARSE(localStorage.getItem('afk_hb_id') || 'null'); return o && typeof o.uid === 'string' && typeof o.token === 'string' ? o : null; } catch (e) { return null; } };
  var b64u = function (t) { t = String(t).replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; var b = A2B(t), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
  var hex = function (buf) { var a = new Uint8Array(buf), s = ''; for (var i = 0; i < a.length; i++) s += (a[i] < 16 ? '0' : '') + a[i].toString(16); return s; };
  var gmVerify = function (proof, id) {
    if (!SUB || !S_VERIFY || typeof proof !== 'string' || !id) return Promise.resolve(null);
    var parts = proof.split('.'); if (parts.length !== 2) return Promise.resolve(null);
    var bodyB, sig, d;
    try { bodyB = b64u(parts[0]); sig = b64u(parts[1]); d = J_PARSE(new TD().decode(bodyB)); } catch (e) { return Promise.resolve(null); }
    if (!d || d.v !== 1 || d.u !== id.uid || !(Number(d.e) > Date.now())) return Promise.resolve(null);
    return S_IMPORT.call(SUB, 'jwk', GM_PUB, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])
      .then(function (k) { return S_VERIFY.call(SUB, { name: 'ECDSA', hash: 'SHA-256' }, k, sig, bodyB); })
      .then(function (ok) { if (!ok) return null; return S_DIGEST.call(SUB, 'SHA-256', new TE().encode('gmtok:' + id.token)).then(function (h) { return hex(h).slice(0, 32) === d.th ? { u: d.u, e: Number(d.e) } : null; }); })
      .catch(function () { return null; });
  };
  var gmBusy = false;
  var gmRefresh = function (force) {
    if (gmBusy) return; gmBusy = true;
    var id = gmIdent(), done = function () { gmBusy = false; };
    if (!id) { srvGm = null; done(); return; }
    var cached = null; try { cached = localStorage.getItem(GMP_KEY); } catch (e) {}
    gmVerify(cached, id).then(function (g) {
      if (g) { srvGm = g; ownerCache = new WeakMap(); }
      if (g && !force && g.e - Date.now() > 2 * 3600000) return;
      var base = ''; try { base = W.LineageSite && W.LineageSite.traveler; } catch (e) {}
      if (W.__afkOnlineClosed) return;   
      if (!base || typeof O_FETCH !== 'function') return;
      return O_FETCH.call(W, base + '/gm/proof', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ uid: id.uid, token: id.token }) })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j) return;
          if (!j.gm) { srvGm = null; ownerCache = new WeakMap(); try { localStorage.removeItem(GMP_KEY); } catch (e) {} return; }
          return gmVerify(j.p, id).then(function (g2) { if (g2) { srvGm = g2; ownerCache = new WeakMap(); try { localStorage.setItem(GMP_KEY, j.p); } catch (e) {} } });
        });
    }).catch(function () {}).then(done, done);
  };
  try { gmRefresh(false); setInterval(function () { gmRefresh(false); }, 30 * 60000); } catch (e) {}
  try { Object.defineProperty(W, '__afkAcGm', { value: function () { return srvGm ? { gm: true, until: srvGm.e } : { gm: false }; }, writable: false, configurable: false }); } catch (e) {}

  
  var signOf = function (p, x) { return fnv(SALT + x.ms + '|' + x.since + '|' + ident(p)); };
  var play = function (p) {
    var x = p.afkPlay;
    if (!x || typeof x !== 'object') { x = p.afkPlay = { ms: 0, since: Date.now() }; x.sig = signOf(p, x); }
    return x;
  };
  var checkPlay = function (p) { var x = play(p); if (x.sig !== signOf(p, x)) { x.ms = 0; x.since = Date.now(); x.bad = (x.bad || 0) + 1; x.sig = signOf(p, x); } };
  var hours = function (p) { return (play(p).ms || 0) / 3600000; };

  
  var DIM_H = [0.1, 10, 25, 45, 70, 120], DRG_H = [5, 15, 30, 50];
  var costOf = function (it) {
    var d = it && DB.items[it.id]; if (!d || it.acx) return 0;
    if (ONCE[it.id]) return ONCE[it.id];
    if (d.dimDragon != null) return DRG_H[d.dimDragon] || 0;
    if (d.dimRelic) return DIM_H[Math.min(5, Number(it.dimEn) || 0)];
    if (d.relicEvo != null) return 15 + 10;
    if (d.relicAsc != null && d.relicAsc >= 1) return d.relicAsc * 2;
    return 0;
  };
  
  var credit = function (p) {
    var c = function (id) { try { return typeof questCountId === 'function' ? questCountId(id) : 0; } catch (e) { return 0; } };
    return c('afk_alien_dust') + c('afk_star_dust') / 100 + (c('afk_rd_mirror') + c('afk_rd_dfrag') + c('afk_rd_pick')) * 5 + c('afk_dim_crystal') / 5000;
  };
  var store = function (p) {
    if (!p.afkAc || typeof p.afkAc !== 'object') {
      
      var key = dg('ac|' + ident(p)), had = initRec(key);
      p.afkAc = { v: 1, init: Date.now(), seen: {}, sp: [], q: [] };
      if (!had && !(p.afkPlay && p.afkPlay.ms > 0)) p.afkAc.fresh = 1;
      initRec(key, true);
    }
    var a = p.afkAc; a.seen = a.seen || {}; a.sp = a.sp || []; a.q = a.q || []; return a;
  };
  var allItems = function (p) {
    var out = []; (p.inv || []).forEach(function (it, i) { if (it) out.push({ it: it, where: 'inv', i: i }); });
    var eq = p.eq || {}; Object.keys(eq).forEach(function (k) { if (eq[k]) out.push({ it: eq[k], where: 'eq', k: k }); });
    return out;
  };
  var quarantine = function (p, ref, why) {
    var a = store(p), it = ref.it;
    if (ref.where === 'inv') { var i = p.inv.indexOf(it); if (i < 0) return; p.inv.splice(i, 1); }
    else { if (p.eq[ref.k] !== it) return; p.eq[ref.k] = null; }
    a.q.push({ it: it, at: Date.now(), why: why });
    var d = DB.items[it.id];
    sys('<span class="text-red-300 font-bold">\u26a0 \u300c' + (d ? d.n : '\uff1f') + '\u300d\u7684\u53d6\u5f97\u7d00\u9304\u7570\u5e38\uff0c\u5df2\u79fb\u5230\u9694\u96e2\u5340\uff0c3 \u5929\u5f8c\u522a\u9664\u3002</span>');
    return true;
  };

  
  
  
  var S_FROM = Date.UTC(2026, 10, 14, 16, 0);   
  
  var S_TIER = function (id) { var d = DB.items[id]; return !!d && (String(id) === '99998' || String(id) === '99999' || !!d.gmOnly); };
  var scan = function (force) {
    var p = P(); if (!p || p.classicMode) return;
    var a = store(p), changed = false;
    var back = a.q.filter(function (x) { return x && x.it && x.it.id !== 'afk_glitch'; });
    if (back.length) { back.forEach(function (x) { p.inv.push(x.it); }); sys('<span class="text-emerald-300">\u5148\u524d\u79fb\u5230\u9694\u96e2\u5340\u7684 ' + back.length + ' \u4ef6\u9053\u5177\u5df2\u653e\u56de\u80cc\u5305\u3002</span>'); changed = true; }
    if (a.q.length) { a.q = []; changed = true; }
    a.sp = []; delete a.honey;
    allItems(p).forEach(function (r) { if (r.it.id === 'afk_glitch' && r.where === 'inv') { var i = p.inv.indexOf(r.it); if (i >= 0) { p.inv.splice(i, 1); changed = true; } } });
    
    if (Date.now() < S_FROM) allItems(p).forEach(function (r) { if (sKind(r.it.id) && !r.it.acPre) { r.it.acPre = 1; changed = true; } });
    if (changed) { try { if (typeof calcStats === 'function') calcStats(); if (typeof updateUI === 'function') updateUI(); } catch (e) {} }
  };
  
  
  
  
  
  
  
  
  
  var SEAL_H = { supreme: 500, genesis: 500, ascacc: 300 }    , DIM_SEAL = [1, 20, 50, 90, 140, 240], DRG_SEAL = [1, 15, 30, 50];
  var sKind = function (id) { return sealKind(id, DB.items[id]); };
  var ACCT_KEY = 'lineage_ac_acct_v1';
  var acctSig = function (a) { return fnv(ACCT_SALT + a.ms + '|' + a.sh); };
  var acct = function () { var a = null; try { a = JSON.parse(localStorage.getItem(ACCT_KEY) || 'null'); } catch (e) {} if (!a || a.k !== acctSig(a)) a = { ms: 0, sh: 0 }; return a; };
  
  var charCache = { t: 0, v: 0 };
  var charSumH = function () {
    if (Date.now() - charCache.t < 60000) return charCache.v;
    var sum = 0, seen = {};
    var add = function (q) { try { if (!q || !q.cls) return; var x = q.afkPlay; if (!x || x.sig !== signOf(q, x)) return; var id = ident(q) || ('#' + (q.name || '') + '|' + q.cls + '|' + (x.since || 0)); if (seen[id]) return; seen[id] = 1; sum += (Number(x.ms) || 0) / 3600000; } catch (e) {} };
    try { add(P()); } catch (e) {}
    try { var mx = typeof SAVE_SLOT_MAX !== 'undefined' ? SAVE_SLOT_MAX : 16; for (var s = 1; s <= mx; s++) add(typeof _roleReadSavePlayer === 'function' ? _roleReadSavePlayer(s) : null); } catch (e) {}
    charCache = { t: Date.now(), v: sum }; return sum;
  };
  var availH = function (a) { return Math.max((a || acct()).ms / 3600000, charSumH()); };
  
  
  
  
  var ONCE_DUE = Date.UTC(2026, 10, 30, 16, 0), ONCE_H = 400;
  var acctSave = function (a) { a.k = acctSig(a); try { localStorage.setItem(ACCT_KEY, JSON.stringify(a)); } catch (e) {} };
  var acctMs = 0;
  var costNow = function (it) {
    var k = it && sKind(it.id), d = it && DB.items[it.id]; if (!k || k === 'gm') return 0;
    if (k === 'dim') return d && d.dimDragon != null ? (DRG_SEAL[d.dimDragon] || 50) : DIM_SEAL[Math.min(5, Number(it.dimEn) || 0)];
    return SEAL_H[k] || 0;
  };
  
  var charge = function (x, cost) {
    if (x.a && x.k === stSig(x)) { x.c = Math.max(Number(x.c) || 0, cost); x.f = 0; x.k = stSig(x); return x; }   
    var need = cost - (Number(x.c) || 0); if (need <= 0 || x.f) return x;
    var a = acct(); if (availH(a) >= ONCE_H) { x.c = cost; x.f = 0; } else if (a.sh + need > availH(a)) x.f = 1; else { a.sh += need; x.c = cost; acctSave(a); }
    x.k = stSig(x); return x;
  };
  var mkStamp = function (cost, free) {
    var x = { t: Date.now(), n: Math.floor(Math.random() * 1e9).toString(36), f: 0, c: free ? cost : 0 };
    x.k = stSig(x); return free ? x : charge(x, cost);
  };
  var stamp = function (it, free) {
    try {
      var k = it && sKind(it.id); if (!k || k === 'gm' && !free) return;
      if (it.acs && it.acs.k === stSig(it.acs)) { if (!free) charge(it.acs, costNow(it)); }   
      else if (!it.acs) it.acs = mkStamp(costNow(it), free);
      sealCache = new WeakMap();
    } catch (e) {}
  };
  W.__afkAcStamp = function (it) { stamp(it, false); };
  
  
  var unsealOne = function (it) {
    if (!it || it.afkDup || !sKind(it.id) || stampOk(it.acs)) return false;
    var cost = costNow(it);
    if (!it.acs) { it.acs = mkStamp(cost, true); return stampOk(it.acs); }   
    var x = it.acs; if (x.k !== stSig(x)) return false;
    var need = cost - (Number(x.c) || 0), a = acct();
    if (need > 0 && a.sh + need > availH(a)) return false;
    if (need > 0) { a.sh += need; acctSave(a); }
    x.c = Math.max(Number(x.c) || 0, cost); x.f = 0; x.k = stSig(x); return true;
  };
  var petGear = function () {
    var out = [], ro = null;
    try { ro = typeof petRoster === 'function' ? petRoster() : null; } catch (e) {}
    (Array.isArray(ro) ? ro : []).forEach(function (pt) { if (pt && pt.eq) ['wpn', 'arm'].forEach(function (k) { if (pt.eq[k] && typeof pt.eq[k] === 'object') out.push(pt.eq[k]); }); });
    return out;
  };
  
  
  var whCache = { t: 0, w: null };
  var whLoad = function (fresh) {
    if (!fresh && whCache.w && Date.now() - whCache.t < 5000) return whCache.w;
    var w = null; try { w = typeof loadWarehouse === 'function' ? loadWarehouse() : null; } catch (e) { w = null; }
    if (!w || !Array.isArray(w.items)) w = null;
    whCache = { t: Date.now(), w: w }; return w;
  };
  var whSealed = function (w) { return w ? w.items.filter(function (it) { return it && typeof it === 'object' && sKind(it.id) && !it.afkDup && !stampOk(it.acs); }) : []; };
  
  
  
  
  
  var OLD_KEY = 'lineage_ac_old_v1', DUE_KEY = 'lineage_ac_due_v1', SS_H = 400, OLD_DUE = LAUNCH + SS_H * 3600000;
  var kSig = function (tag, v) { return fnv(ACCT_SALT + tag + '|' + v); };
  var kGet = function (key, tag) { var o = null; try { o = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {} return (o && o.v > 0 && o.k === kSig(tag, o.v)) ? Number(o.v) : 0; };
  var kSet = function (key, tag, v) { try { localStorage.setItem(key, JSON.stringify({ v: v, k: kSig(tag, v) })); } catch (e) {} };
  var oldSeen = function (q) { var x = q && q.afkPlay; return !!(x && x.since > 0 && x.since < S_FROM && x.sig === signOf(q, x)); };
  var isOldAcct = function () {
    if (kGet(OLD_KEY, 'old')) return true;
    var hit = false;
    try { if (oldSeen(P())) hit = true; } catch (e) {}
    try { var mx = typeof SAVE_SLOT_MAX !== 'undefined' ? SAVE_SLOT_MAX : 16; for (var s = 1; !hit && s <= mx; s++) { var q = typeof _roleReadSavePlayer === 'function' ? _roleReadSavePlayer(s) : null; if (q && q.cls && oldSeen(q)) hit = true; } } catch (e) {}
    if (hit) kSet(OLD_KEY, 'old', 1);
    return hit;
  };
  var acctH = function () { return availH(); };
  var dueAt = function () {   
    if (isOldAcct()) return OLD_DUE;
    var d = kGet(DUE_KEY, 'due'); if (d) return d;
    if (acctH() >= SS_H) { d = Date.now(); kSet(DUE_KEY, 'due', d); return d; }
    return 0;
  };
  var sealedStamp = function (x) { return !!(x && x.k === stSig(x) && !stampOk(x)); };
  var dueCache = { t: 0, v: null };
  W.__afkAcSealDue = function () {   
    if (dueCache.v && Date.now() - dueCache.t < 5000) return dueCache.v;
    var v; try { var d = dueAt(); v = d ? { at: d } : { h: Math.max(0, SS_H - acctH()) }; } catch (e) { v = null; }
    dueCache = { t: Date.now(), v: v }; return v;
  };
  
  
  
  var allySnap = function (p) {
    var m = {};
    (p.allies || []).forEach(function (al) {
      if (!al || al._slot == null) return; var o = { it: {}, mio: null };
      Object.keys(al.eq || {}).forEach(function (k) { var it = al.eq[k]; if (it && typeof it === 'object' && it.uid) o.it[it.uid] = JSON.stringify(it.acs || null); });
      try { o.mio = JSON.stringify((al.afkMio && al.afkMio.acg) || null); } catch (e) {}
      m[String(al._slot)] = o;
    });
    return m;
  };
  var allySrcSync = function (p, before) {
    (p.allies || []).forEach(function (al) {
      if (!al || al._slot == null) return; var b = before[String(al._slot)]; if (!b) return;
      var ch = {}, any = false;
      Object.keys(al.eq || {}).forEach(function (k) { var it = al.eq[k]; if (it && typeof it === 'object' && it.uid && it.acs && b.it[it.uid] !== undefined && b.it[it.uid] !== JSON.stringify(it.acs)) { ch[it.uid] = it.acs; any = true; } });
      var mio = null; try { var mj = JSON.stringify((al.afkMio && al.afkMio.acg) || null); if (mj !== b.mio && al.afkMio && al.afkMio.acg) { mio = al.afkMio.acg; any = true; } } catch (e) {}
      if (!any || typeof _lzGet !== 'function' || typeof _lzSet !== 'function' || typeof _saveUnwrap !== 'function' || typeof _saveWrap !== 'function') return;
      var key = 'lineage_idle_save_' + al._slot, u = _saveUnwrap(_lzGet(key)); if (!u || !u.payload) return;
      var doc = JSON.parse(u.payload), sp = doc && doc.p; if (!sp || !sp.cls) return;
      if (al.enSeed && sp.enSeed && al.enSeed !== sp.enSeed) return;   
      var w = 0;
      Object.keys(sp.eq || {}).forEach(function (k) { var it = sp.eq[k]; if (it && typeof it === 'object' && it.uid && ch[it.uid]) { it.acs = JSON.parse(JSON.stringify(ch[it.uid])); w++; } });
      if (mio && sp.afkMio && sp.afkMio.cards) { sp.afkMio.acg = JSON.parse(JSON.stringify(mio)); w++; }
      if (w) _lzSet(key, _saveWrap(JSON.stringify(doc)));
    });
  };
  var unsealTick = function () {
    try {
      var p = P(); if (!p || p.classicMode) return;
      var list = [], push = function (it) { if (it && typeof it === 'object') list.push(it); };
      var fixed = 0;
      Object.keys(p.eq || {}).forEach(function (k) { push(p.eq[k]); });
      (p.inv || []).forEach(push);
      (p.allies || []).forEach(function (al) { if (al && al.eq) Object.keys(al.eq).forEach(function (k) { push(al.eq[k]); }); });
      
      [p].concat((p.allies || []).filter(Boolean)).forEach(function (ac) {
        var m = ac && ac.afkMio; if (!m || !m.cards) return;
        Object.keys(m.cards).forEach(function (i) {
          if (!(Number(m.cards[i]) >= 6)) return;
          m.acg = m.acg || {}; var x = m.acg[i], cost = SEAL_H.genesis;
          if (stampOk(x)) return;
          if (!x) { m.acg[i] = mkStamp(cost, true); fixed++; return; }
          if (x.k !== stSig(x)) return;
          var need = cost - (Number(x.c) || 0), a = acct();
          if (need > 0 && a.sh + need > availH(a)) return;
          if (need > 0) { a.sh += need; acctSave(a); }
          x.c = Math.max(Number(x.c) || 0, cost); x.f = 0; x.k = stSig(x); fixed++;
          try { sys('<span class="text-emerald-300">\u5bc6\u5967\u5361\u7684\u5c01\u5370\u89e3\u9664\u4e86\u3002</span>'); } catch (e) {}
        });
      });
      
      var allyBefore = allySnap(p);
      var petN = list.length; petGear().forEach(push); petN = list.length - petN;
      var petList = petN ? list.slice(list.length - petN) : [];
      var wh = whLoad(true), whList = whSealed(wh), whBefore = whList.map(function (it) { return JSON.stringify(it.acs || null); });
      whList.forEach(push);
      var mioXs = []; [p].concat((p.allies || []).filter(Boolean)).forEach(function (ac) { var m = ac && ac.afkMio; if (m && m.cards && m.acg) Object.keys(m.cards).forEach(function (i) { if (Number(m.cards[i]) >= 6 && m.acg[i]) mioXs.push(m.acg[i]); }); });
      var due = 0, freed = 0; try { due = dueAt(); } catch (e) {}
      if (due && Date.now() >= due) {
        var free = function (x, cost) { if (!(Number(x.t) < due)) return; x.c = Math.max(Number(x.c) || 0, cost); x.f = 0; x.k = stSig(x); freed++; };
        list.forEach(function (it) { if (it && !it.afkDup && sKind(it.id) && it.acs && sealedStamp(it.acs)) free(it.acs, costNow(it)); });
        mioXs.forEach(function (x) { if (sealedStamp(x)) free(x, SEAL_H.genesis); });
        if (freed) { fixed += freed; dueCache.v = null; try { sys('<span class="text-emerald-300 font-bold">\u5c01\u5370\u671f\u6eff\uff0c\u5c01\u5370\u4e2d\u7684\u9053\u5177\uff08' + freed + ' \u4ef6\uff09\u5168\u90e8\u89e3\u9664\u4e86\u3002</span>'); } catch (e) {} }
      }
      if (availH() >= ONCE_H || Date.now() >= ONCE_DUE) {
        var all400 = availH() >= ONCE_H;
        var freed2 = 0, free2 = function (x, cost) { if (!all400 && !(Number(x.t) < ONCE_DUE)) return; x.c = Math.max(Number(x.c) || 0, cost); x.f = 0; x.k = stSig(x); freed2++; };
        list.forEach(function (it) { if (it && !it.afkDup && sKind(it.id) && it.acs && sealedStamp(it.acs)) free2(it.acs, costNow(it)); });
        mioXs.forEach(function (x) { if (sealedStamp(x)) free2(x, SEAL_H.genesis); });
        if (freed2) { fixed += freed2; dueCache.v = null; try { sys('<span class="text-emerald-300 font-bold">\u5c01\u5370\u89e3\u9664\uff1a' + (all400 ? '\u5e33\u865f\u904a\u73a9\u6eff 400 \u5c0f\u6642\uff0c' : '12/1 \u4e4b\u524d\u5c01\u5370\u7684') + '\u9053\u5177\uff08' + freed2 + ' \u4ef6\uff09\u5168\u90e8\u89e3\u9664\u4e86\u3002</span>'); } catch (e) {} }
      }
      var n = 0; list.forEach(function (it) { if (unsealOne(it)) { n++; try { sys('<span class="text-emerald-300">\u300c' + (DB.items[it.id] ? DB.items[it.id].n : it.id) + '\u300d\u7684\u5c01\u5370\u89e3\u9664\u4e86\u3002</span>'); } catch (e) {} } });
      if (n || fixed) { sealCache = new WeakMap(); try { if (typeof saveGame === 'function') saveGame(); } catch (e) {} }
      if (n || fixed) { try { allySrcSync(p, allyBefore); } catch (e) {} }
      if (wh && whList.some(function (it, i) { return JSON.stringify(it.acs || null) !== whBefore[i]; })) { try { if (typeof saveWarehouse === 'function') saveWarehouse(wh); } catch (e) {} whCache.t = 0; }
      if (petList.some(function (it) { return it.acs; })) try { (0, eval)('_petRosterDirty = true'); if (typeof petRosterSave === 'function') petRosterSave(); } catch (e) {}
    } catch (e) {}
  };
  setInterval(unsealTick, 60000); setTimeout(unsealTick, 8000);
  W.__afkAcUnseal = unsealTick;
  
  W.__afkAcStampFree = function (it) { try { if (!it || !sKind(it.id)) return; delete it.acs; delete it.afkDup; stamp(it, true); } catch (e) {} };
  
  W.__afkAcAdminFree = function (it) {
    try {
      if (!it || typeof it !== 'object') return false;
      if (it.acm && !sKind(it.id)) { delete it.acm; sealCache = new WeakMap(); return true; }
      if (!sKind(it.id)) return false;
      var was = !!it.acm || !!it.afkDup || !stampOk(it.acs) || !(it.acs && it.acs.a);
      var x = { t: Date.now(), n: Math.floor(Math.random() * 1e9).toString(36), f: 0, c: costNow(it), a: 1 }; x.k = stSig(x);
      it.acs = x; delete it.acm; delete it.afkDup; delete it.afkDupAt; sealCache = new WeakMap(); return was;
    } catch (e) { return false; }
  };
  
  W.__afkAcAdminSeal = function (it, oid) { try { if (!it || typeof it !== 'object' || it.acm) return false; it.acm = { t: Date.now(), o: oid || 0 }; sealCache = new WeakMap(); return true; } catch (e) { return false; } };
  W.__afkAcAdminFreeMio = function (actor, i) {
    try {
      var m = actor && actor.afkMio; if (!m || !m.cards || !(Number(m.cards[i]) >= 6)) return false;
      m.acg = m.acg || {}; var was = !stampOk(m.acg[i]);
      var x = { t: Date.now(), n: Math.floor(Math.random() * 1e9).toString(36), f: 0, c: SEAL_H.genesis, a: 1 }; x.k = stSig(x);
      m.acg[i] = x; sealCache = new WeakMap(); return was;
    } catch (e) { return false; }
  };
  W.__afkAcAdminHeld = function (it) { return !!(it && it.acm); };
  W.__afkAcIsS = function (id) { try { return !!sKind(id); } catch (e) { return false; } };
  W.__afkAcStampMio = function (p, i) { try { var m = p && p.afkMio; if (!m) return; m.acg = m.acg || {}; m.acg[i] = mkStamp(SEAL_H.genesis, false); sealCache = new WeakMap(); } catch (e) {} };
  var sealCache = new WeakMap();
  var exempt = function () { var p = P(); return !p || p.classicMode || !!W.__afkOnlineClosed || isOwner(p); };   
  var sealOf = function (actor) {
    if (!actor || !actor.eq || exempt()) return null;
    var c = sealCache.get(actor); if (c && c.t > Date.now() - 2000) return c.v;
    var n = 0, w = 0, keys = {}, hn = 0, hw = 0;
    Object.keys(actor.eq).forEach(function (k) {
      var it = actor.eq[k]; if (!it) return;
      if (k === 'mio') { var m = actor.afkMio, i = /^afk_mio_(\d\d)$/.exec(it.id || ''); if (m && i && Number((m.cards || {})[Number(i[1])]) >= 6 && !stampOk((m.acg || {})[Number(i[1])])) n++; return; }
      if (it.afkDup && sKind(it.id)) { n++; if (k === 'weapon' || k === 'wpn') w = 1; var dd = DB.items[it.id]; keys[(dd && dd.relicBase) || String(it.id).split('~')[0]] = 1; return; }   
      if (it.acm) { n++; hn++; if (k === 'weapon' || k === 'wpn') { w = 1; hw = 1; } var da = DB.items[it.id]; keys[(da && da.relicBase) || String(it.id).split('~')[0]] = 1; return; }   
      if (!sKind(it.id) || stampOk(it.acs)) return;
      n++; if (k === 'weapon' || k === 'wpn') w = 1;    
      var d = DB.items[it.id]; keys[(d && d.relicBase) || String(it.id).split('~')[0]] = 1;
    });
    var v = n ? { out: Math.min(0.8, 0.15 * (n - w) + 0.35 * w), inn: Math.min(0.8, 0.15 * n), keys: keys, n: n } : null;
    
    if (v) { var vn = n - hn, vw = w && !hw ? 1 : 0; v.vis = vn ? { out: Math.min(0.8, 0.15 * (vn - vw) + 0.35 * vw), inn: Math.min(0.8, 0.15 * vn), n: vn } : null; }
    sealCache.set(actor, { t: Date.now(), v: v }); return v;
  };
  
  W.__afkSealedEq = function (actor) { try { var v = sealOf(actor); return v && v.vis ? v.vis.n : 0; } catch (e) { return 0; } };
  var hookSeal = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.__afkSeal) return;
    var o = C.damage;
    C.damage = function (actor, target, amount) {
      var r = o.apply(this, arguments);
      try { if (r > 0 && actor && actor.cls) { var v = sealOf(actor); if (v && target && (target._train || target._afkBrk)) v = v.vis; if (v) { var r0 = r; r = Math.max(1, Math.floor(r * (1 - v.out))); if (typeof W.__afkSealTap === 'function') try { W.__afkSealTap(actor, r0 - r, target); } catch (e2) {} } } } catch (e) {}    
      return r;
    };
    C.__afkSeal = true;
  };
  
  var hookPetSeal = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.companionDamage !== 'function' || R.__afkSealPet) return; R.__afkSealPet = true;
    var o = R.companionDamage;
    R.companionDamage = function (owner, pet, target, dmg, extra) {
      var r = o.apply(this, arguments);
      try { if (r > 0 && pet && !pet.cls && pet.eq && target && !target._isAlly) { var v = sealOf(pet); if (v && (target._train || target._afkBrk)) v = v.vis; if (v) { var r0 = r; r = Math.max(1, Math.floor(r * (1 - v.out))); if (typeof W.__afkSealTap === 'function') try { W.__afkSealTap(pet, r0 - r, target); } catch (e2) {} } } } catch (e) {}
      return r;
    };
  };
  hookSeal(); hookPetSeal(); W.addEventListener('load', function () { hookSeal(); hookPetSeal(); });
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent) { var v = ent && ent.cls ? sealOf(ent) : null; return v ? 1 + v.inn : 1; });
  W.__afkAcSealInfo = function (actor) { var v = sealOf(actor); v = v && v.vis; return v ? { out: v.out, inn: v.inn, n: v.n } : null; };   
  W.__afkAcSealedItem = function (it) { try { if (!it || exempt()) return false; if (it.acm) return false;   if (it.afkDup && sKind(it.id)) return true; return !!(sKind(it.id) && !stampOk(it.acs));     } catch (e) { return false; } };   
  
  var mioIdx = function (it) { var m = /^afk_mio_(\d\d)$/.exec((it && it.id) || ''); return m ? Number(m[1]) : -1; };
  var mioSealed = function (it) { var p = P(), i = mioIdx(it); if (i < 0 || !p || exempt()) return false; var m = p.afkMio; return !!(m && m.cards && Number(m.cards[i]) >= 6 && !stampOk((m.acg || {})[i])); };
  var sealLeft = function (target, mioI) {   
    var p = P(); if (!p) return null;
    var a = acct(), have = availH(a) - a.sh, acc = 0, found = null;
    var step = function (x, cost, isT) {
      if (found) return;
      if (!x) { if (isT) found = { h: 0 }; return; }
      if (x.k !== stSig(x)) { if (isT) found = { never: '\u5370\u8a18\u4e0d\u7b26' }; return; }
      if (!x.f) return;
      var need = Math.max(0, cost - (Number(x.c) || 0)); acc += need;
      if (isT) found = { h: Math.max(0, acc - have) };
    };
    [p].concat((p.allies || []).filter(Boolean)).forEach(function (ac) { var m = ac && ac.afkMio; if (!m || !m.cards) return; Object.keys(m.cards).forEach(function (i) { if (Number(m.cards[i]) >= 6) step((m.acg || {})[i], SEAL_H.genesis, ac === p && mioI === Number(i)); }); });
    var list = []; Object.keys(p.eq || {}).forEach(function (k) { list.push(p.eq[k]); }); (p.inv || []).forEach(function (x) { list.push(x); });
    (p.allies || []).forEach(function (al) { if (al && al.eq) Object.keys(al.eq).forEach(function (k) { list.push(al.eq[k]); }); });
    petGear().forEach(function (x) { list.push(x); });
    whSealed(whLoad(false)).forEach(function (x) { list.push(x); });
    list.forEach(function (it) { if (!it || typeof it !== 'object' || it.afkDup || !sKind(it.id) || stampOk(it.acs)) return; step(it.acs, costNow(it), it === target || !!(target && it.uid != null && it.uid === target.uid && it.id === target.id)); });    
    if (!found && target && target.afkDup) found = { never: '\u8907\u672c' };
    try {
      var D = W.__afkAcSealDue(), tx = target ? target.acs : (mioI >= 0 && p.afkMio && p.afkMio.acg ? p.afkMio.acg[mioI] : null);
      if (found && !found.never) { if (tx && Number(tx.t) < ONCE_DUE) return { h: 0 }; var ah = availH(); return { h: Math.max(0, ONCE_H - ah), acct: ah }; }
      if (found && !found.never && D) {
        if (D.at && (!tx || Number(tx.t) < D.at)) { var hh = Math.max(0, (D.at - Date.now()) / 3600000); if (hh < found.h) found = { h: found.h, t: hh, due: D.at }; }
        else if (D.h != null && D.h < found.h) found = { h: D.h };
      }
    } catch (e) {}
    return found;
  };
  var sealTagHTML = function (item) {
    var mi = mioIdx(item), on = mi >= 0 ? mioSealed(item) : (W.__afkAcSealedItem && W.__afkAcSealedItem(item));
    if (!on) return '';
    var L = null; try { L = mi >= 0 ? sealLeft(null, mi) : sealLeft(item, -1); } catch (e) {}
    var t = !L ? '' : (L.acct != null && L.h > 0) ? '\u5e33\u865f\u76ee\u524d ' + Math.floor(L.acct).toLocaleString() + '\uff0f400 \u5c0f\u6642\uff0c\u6eff 400 \u5c0f\u6642\u81ea\u52d5\u89e3\u9664' : L.never ? (L.never === '\u8907\u672c' ? '\u540c\u4e00\u4ef6\u9053\u5177\u51fa\u73fe\u5728\u5169\u8655\uff0c\u4e0d\u6703\u81ea\u52d5\u89e3\u9664' : '\u4e0d\u6703\u81ea\u52d5\u89e3\u9664') : L.due != null ? (L.t > 0 ? '\u7d04 ' + Math.ceil(L.t).toLocaleString() + ' \u5c0f\u6642\u5f8c\uff08' + (new Date(L.due).getMonth() + 1) + '/' + new Date(L.due).getDate() + ' ' + ('0' + new Date(L.due).getHours()).slice(-2) + ':' + ('0' + new Date(L.due).getMinutes()).slice(-2) + '\uff09\u81ea\u52d5\u89e3\u9664' : '\u4e00\u5206\u9418\u5167\u81ea\u52d5\u89e3\u9664') : L.h > 0 ? '\u518d\u904a\u73a9\u7d04 ' + Math.ceil(L.h).toLocaleString() + ' \u5c0f\u6642\u81ea\u52d5\u89e3\u9664' : '\u4e00\u5206\u9418\u5167\u81ea\u52d5\u89e3\u9664';
    return '<span class="font-bold" style="color:#f87171;border:1px solid #f87171;border-radius:4px;padding:0 6px;margin-right:4px">\u5c01\u5370</span>' + (t ? '<span style="color:#fca5a5;font-size:12px">' + t + '</span>' : '') + '<br>';
  };
  W.__afkAcSealTag = sealTagHTML;
  var tagHook = function () {
    var o = W.buildItemDescHTML; if (typeof o !== 'function' || o.__afkSealTag) return;
    var f = function (item) { var r = o.apply(this, arguments); try { if (item) r = sealTagHTML(item) + r; } catch (e) {} return r; };
    f.__afkSealTag = true; W.buildItemDescHTML = f; try { (0, eval)('buildItemDescHTML = window.buildItemDescHTML'); } catch (e) {}
  };
  try { W.addEventListener('load', function () { setTimeout(tagHook, 3500); }); } catch (e) {}
  W.__afkAcSealedOn = function (actor) { var v = sealOf(actor); return v && v.vis ? v.vis.n : 0; };   
  W.__afkAcHealMult = function (owner, source) { var v = sealOf(owner); return v && source && v.keys[source] ? 0.5 : 1; };

  
  var external = function () {
    try {
      var lim = NE.stackTraceLimit; NE.stackTraceLimit = 80; var s = new NE().stack; NE.stackTraceLimit = lim;
      if (typeof s !== 'string') return false;
      var has = function (l, sub) { return RA(S_IDX, l, [sub]) >= 0; };
      var url = function (l) { return has(l, 'https://') || has(l, 'http://') || has(l, 'file://'); };
      var raw = RA(S_SPLIT, s, ['\n']), ls = [];
      for (var q = 0; q < raw.length; q++) { var t = raw[q]; if (!t || RA(S_IDX, t, ['Error']) === 0) continue; if (has(t, 'at ') || has(t, '@')) ls.push(t); }
      if (ls.length < 2) return false;
      var lastL = ls[ls.length - 1];
      if (!url(lastL)) return true;
      
      if (has(lastL, '__afkMoneyEntry')) return true;
      
      if (has(lastL, '__afkItemEntry')) return true;
      for (var i = 0; i < ls.length; i++) {
        var l = ls[i];
        if (has(l, 'blob:')) return true;                       
        if (has(l, '__afkConsoleTask')) return true;            
        if (i > 0 && has(l, 'debugger eval code')) return true; 
        if (i > 0 && !url(l)) { var k = RA(S_IDX, l, ['<anonymous>:']); if (k >= 0) { var c = RA(S_CC, l, [k + 12]); if (c >= 48 && c <= 57) return true; } }   
      }
      return false;
    } catch (e) { return false; }
  };
  var giveGlitch = function (p) {
    DB.items.afk_glitch.n = garble(6); DB.items.afk_glitch.d = garble(18);
    try { var r = oGain('afk_glitch', 1, true, true); if (r && typeof r === 'object') r.glitch = 1; return r; } catch (e) { return null; }
  };
  
  var markMade = function (p, pre, id, n) {
    if (!p || !W.LineageTrace) return; var hit = 0;
    (p.inv || []).slice().forEach(function (x) { var was = pre.get(x) || 0, now = Number(x && x.cnt) || 1; if (!x || now <= was) return; var it = x; if (was) { x.cnt = was; it = JSON.parse(JSON.stringify(x)); it.uid = uid(); it.cnt = now - was; p.inv.push(it); } hit++; W.LineageTrace.tag(it, W.LineageTrace.note('pwd', it.uid, id + ' ×' + n)); });
    if (!hit) W.LineageTrace.note('pwd', id, '×' + n);
    try { resetCatchupGainItemIndex(); } catch (e) {}
  };
  var oGain = W.gainItem;
  if (typeof oGain === 'function') {
    W.gainItem = function (id) {
      var st = (typeof state !== 'undefined' && state) || {};
      if (!inTick && !LOCAL() && external()) {   
        var p = P();
        if (!unlocked && !isOwner(p)) { try { W.LineageTrace.note('f12', id, '×' + (Number(arguments[1]) || 1)); } catch (e) {} if (S_TIER(id) && Date.now() >= S_FROM) return giveGlitch(p); try { console.warn('\u70b8\u96de\u52c7\u8005'); } catch (e) {} return false; }   
        adminLog.push({ id: id, n: arguments[1], at: Date.now() });
        var pre1 = new Map(); (p && p.inv || []).forEach(function (x) { if (x) pre1.set(x, Number(x.cnt) || 1); });
        var r = oGain.apply(this, arguments);
        try { if (r && typeof r === 'object') stamp(r, true); } catch (e) {}
        try { markMade(p, pre1, String(id), Number(arguments[1]) || 1); } catch (e) {}
        try { if (p) { var a = store(p); if (r && r.uid != null) a.seen[r.uid] = costOf(r); (a.admin = a.admin || []).push([String(id), Number(arguments[1]) || 1, Date.now()]); if (a.admin.length > 200) a.admin.splice(0, a.admin.length - 200); } } catch (e) {}
        return r;
      }
      var pre = null; try { if (sKind(id)) { var pp0 = P(); pre = new Set(); (pp0 && pp0.inv || []).forEach(function (x) { if (x && x.id === id) pre.add(x); }); } } catch (e) {}
      var r2 = oGain.apply(this, arguments);
      try { if (r2 && typeof r2 === 'object' && sKind(r2.id)) stamp(r2, true); } catch (e) {}
      
      try { if (pre) { var pp1 = P(); (pp1 && pp1.inv || []).forEach(function (x) { if (x && x.id === id && !pre.has(x) && !x.acs) stamp(x, true); }); } } catch (e) {}   
      
      try { var R = W.__afkDimRift; if (r2 && r2.uid != null && R && typeof R.on === 'function' && R.on()) { var pp = P(); (pp && pp.inv || []).forEach(function (x) { if (x && x.uid === r2.uid) x.acx = 1; }); } } catch (e) {}
      return r2;
    };
    try { (0, eval)('gainItem = window.gainItem'); } catch (e) {}
  }
  
  
  
  var entries = new WeakSet();
  var itemEntry = function () {
    try {
      var cur = W.gainItem; if (typeof cur !== 'function' || entries.has(cur)) return;
      var f = function __afkItemEntry() { return cur.apply(this, arguments); };
      Object.keys(cur).forEach(function (k) { if (!(k in f)) f[k] = cur[k]; });
      entries.add(f); W.gainItem = f; try { (0, eval)('gainItem = window.gainItem'); } catch (e) {}
    } catch (e) {}
  };
  try { W.addEventListener('load', function () { setTimeout(itemEntry, 3000); setInterval(itemEntry, 10000); }); } catch (e) {}

  
  
  
  var CT = new WeakSet();
  var taint = function (fn) {
    if (typeof fn !== 'function' || CT.has(fn)) return fn;
    var t = function __afkConsoleTask() { return RA(fn, this, arguments); };
    CT.add(t); return t;
  };
  
  
  
  
  var schedOrigin = function () {
    if (inTick) return false;
    try {
      var lim = NE.stackTraceLimit; NE.stackTraceLimit = 16; var s = new NE().stack; NE.stackTraceLimit = lim;
      if (typeof s !== 'string') return false;
      var has = function (l, sub) { return RA(S_IDX, l, [sub]) >= 0; };
      var url = function (l) { return has(l, 'https://') || has(l, 'http://') || has(l, 'file://'); };
      var raw = RA(S_SPLIT, s, ['\n']), ls = [];
      for (var q = 0; q < raw.length; q++) { var t = raw[q]; if (!t || RA(S_IDX, t, ['Error']) === 0) continue; if (has(t, 'at ') || has(t, '@')) ls.push(t); }
      if (ls.length < 2) return false;
      var siteSeen = false;
      for (var i = 0; i < ls.length; i++) {
        var l = ls[i];
        if (has(l, '__afkConsoleTask') || has(l, 'blob:')) return true;
        if (i > 1 && url(l)) siteSeen = true;
        if (i > 0 && has(l, 'debugger eval code')) return true;
        if (i > 0 && !url(l)) { var k = RA(S_IDX, l, ['<anonymous>:']); if (k >= 0) { var c = RA(S_CC, l, [k + 12]); if (c >= 48 && c <= 57) return true; } }
      }
      if (ls.length >= 15) return !siteSeen;   
      return !url(ls[ls.length - 1]);
    } catch (e) { return false; }
  };
  var taintSched = function (obj, key, self) {
    try {
      var o = obj && obj[key]; if (typeof o !== 'function' || o.__afkTaint) return;
      var f = function () {
        if (typeof arguments[0] === 'function' && schedOrigin()) { var a = Array.prototype.slice.call(arguments); a[0] = taint(a[0]); return RA(o, self || this, a); }
        return RA(o, self || this, arguments);
      };
      f.__afkTaint = true; obj[key] = f;
    } catch (e) {}
  };
  var taintRealm = function (w) {
    try {
      if (!w || w.__afkTaintRealm) return; w.__afkTaintRealm = true;
      taintSched(w, 'setTimeout', w); taintSched(w, 'setInterval', w);   
      var PT = w.Promise && w.Promise.prototype, oThen = PT && PT.then;
      if (oThen && !oThen.__afkTaint) { var th = function (a, b) { if ((typeof a === 'function' || typeof b === 'function') && schedOrigin()) { a = taint(a); b = taint(b); } return RA(oThen, this, [a, b]); }; th.__afkTaint = true; PT.then = th; }
      var FP = w.Function && w.Function.prototype, oBind = FP && FP.bind;
      if (oBind && !oBind.__afkTaint) { var bd = function () { var r = RA(oBind, this, arguments); return schedOrigin() ? taint(r) : r; }; bd.__afkTaint = true; FP.bind = bd; }
    } catch (e) {}
  };
  taintRealm(W);
  
  try {
    var cwD = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'contentWindow');
    if (cwD && cwD.get) Object.defineProperty(HTMLIFrameElement.prototype, 'contentWindow', { configurable: true, enumerable: cwD.enumerable, get: function () { var w = RA(cwD.get, this, []); try { taintRealm(w); } catch (e) {} return w; } });
    var oOpen = W.open; if (typeof oOpen === 'function') W.open = function () { var w = RA(oOpen, W, arguments); try { taintRealm(w); } catch (e) {} return w; };
  } catch (e) {}

  
  var flushTamper = function () {
    var p = P(); if (!p || p.classicMode) return;
    var pend = []; try { pend = JSON.parse(localStorage.getItem('fb5_ac_tamper_v1') || '[]'); if (!Array.isArray(pend)) pend = []; } catch (e) { pend = []; }
    if (!tamperPend.length && !pend.length) return;
    if (unlocked || isOwner(p)) { tamperPend = []; try { localStorage.removeItem('fb5_ac_tamper_v1'); } catch (e) {} return; }
    var a = store(p); a.tam = a.tam || [];
    var add = pend.concat(tamperPend).filter(Array.isArray).map(function (x) { return [String(x[0]).slice(0, 40), String(x[1] == null ? '' : x[1]).slice(0, 80), Number(x[2]) || Date.now()]; });
    add.forEach(function (x) { a.tam.push(x); });
    if (a.tam.length > 30) a.tam.splice(0, a.tam.length - 30);
    
    try { var lg = JSON.parse(localStorage.getItem('fb5_ac_tamlog_v1') || '[]'); if (!Array.isArray(lg)) lg = []; lg = lg.concat(add).slice(-30); localStorage.setItem('fb5_ac_tamlog_v1', JSON.stringify(lg)); } catch (e) {}
    tamperPend = []; try { localStorage.removeItem('fb5_ac_tamper_v1'); } catch (e) {}
  };
  
  var gate = function () { try { return !inTick && !LOCAL() && !unlocked && external() && !isOwner(P()); } catch (e) { return false; } };
  try {
    Object.defineProperty(W, '__afkAcFlushTamper', { value: flushTamper, writable: false, configurable: false });
    Object.defineProperty(W, '__afkAcGate', { value: gate, writable: false, configurable: false });
    Object.defineProperty(W, '__afkAcNoteTamper', { value: noteTamper, writable: false, configurable: false });
    Object.defineProperty(W, '__afkAcAdminOk', { value: function () { try { return !!(unlocked || LOCAL() || isOwner(P())); } catch (e) { return false; } }, writable: false, configurable: false });
  } catch (e) {}

  
  
  var gateClanGive = function () {
    try {
      var C = W.LineageClanRewards; if (!C || typeof C.give !== 'function' || C.give.__afkGate) return;
      var mk = function (o, tag) { var f = function (x) { var st = null; try { st = C.status(); } catch (e) {} if (!st || !st.busy) { noteTamper(tag, x); throw Error('\u734e\u52f5\u53ea\u80fd\u5728\u7d50\u7b97\u6642\u767c\u653e'); } return RA(o, this, arguments); }; f.__afkGate = true; return f; };
      var g = mk(C.give, 'clanGive'), d = typeof C.diamonds === 'function' ? mk(C.diamonds, 'clanDia') : C.diamonds;
      try { C.give = g; C.diamonds = d; } catch (e) {}
      if (C.give !== g) { var C2 = {}; Object.keys(C).forEach(function (k) { C2[k] = C[k]; }); C2.give = g; C2.diamonds = d; W.LineageClanRewards = C2; }
    } catch (e) {}
  };
  gateClanGive(); try { W.addEventListener('load', function () { setTimeout(gateClanGive, 2000); }); } catch (e) {}

  
  
  
  var GUARD_KEYS = ['gold', 'exp', 'lv', 'rebirth'], guarded = new WeakSet();   
  var guardFields = function (p) {
    if (!p || typeof p !== 'object' || !p.cls || guarded.has(p)) return;
    guarded.add(p);
    try { guardObjs(p); } catch (e) {}
    GUARD_KEYS.forEach(function (k) {
      try {
        var d0 = Object.getOwnPropertyDescriptor(p, k); if (d0 && (d0.get || d0.set || d0.configurable === false)) return;
        var cur = p[k]; if (cur === undefined && k === 'rebirth') cur = 0;   
        if (cur === undefined) return;
        Object.defineProperty(p, k, {
          enumerable: true, configurable: false,
          get: function () { return cur; },
          set: function (v) {
            if (!inTick && typeof v === 'number' && v > (typeof cur === 'number' ? cur : 0) && !LOCAL() && !unlocked && external() && !p.classicMode && !isOwner(p)) {
              try { console.warn('\u70b8\u96de\u52c7\u8005'); } catch (e) {}
              try { var a = store(p); (a.tam = a.tam || []).push([k, Math.min(v, 9e15), Date.now()]); if (a.tam.length > 30) a.tam.splice(0, a.tam.length - 30); W.LineageTrace.note('f12', k, Math.min(v, 9e15), p); } catch (e) {}
              return;
            }
            if (!inTick && unlocked && typeof v === 'number' && v > (Number(cur) || 0) && external()) try { W.LineageTrace.note('pwd', k, Math.min(v, 9e15), p); } catch (e) {}
            cur = v;
          }
        });
      } catch (e) {}
    });
  };

  
  
  
  var OBJ_KEYS = ['awkTransfer', 'awkEvo'];
  var guardObjs = function (p) {
    OBJ_KEYS.forEach(function (k) {
      try {
        var d0 = Object.getOwnPropertyDescriptor(p, k); if (d0 && (d0.get || d0.set || d0.configurable === false)) return;
        var cur = p[k]; if (cur === undefined) cur = null;   
        if (cur && typeof cur === 'object') { try { Object.freeze(cur); } catch (e) {} }
        Object.defineProperty(p, k, {
          enumerable: true, configurable: false,
          get: function () { return cur; },
          set: function (v) {
            if (!inTick && !LOCAL() && !unlocked && external() && !p.classicMode && !isOwner(p)) { noteTamper(k, JSON.stringify(v == null ? null : v).slice(0, 60)); try { console.warn('\u70b8\u96de\u52c7\u8005'); } catch (e) {} return; }
            if (v && typeof v === 'object') { try { Object.freeze(v); } catch (e) {} }
            cur = v;
          }
        });
      } catch (e) {}
    });
  };

  
  var honey = function () {
    var p = P();
    return p && !unlocked ? giveGlitch(p) : null;
  };
  var trap = function () { try { W.LineageTrace.note('honey', '\u5047\u5165\u53e3', ''); } catch (e) {} var r = honey(); return r ? { ok: true, item: r } : { ok: true }; };
  ['giveItem', 'gmSpawn', 'addItem', 'cheatItem', 'addGold', 'setGold', 'addDiamond', 'setLevel', 'godMode', 'unlockAll', 'createItem', 'spawnItem', 'gmCommand', 'devTools', 'giveRelic'].forEach(function (k) { if (!(k in W)) W[k] = trap; });
  if (!W.DEBUG) W.DEBUG = { addItem: trap, giveGold: trap, spawn: trap };

  
  var old = W.LineageAdmin || {};
  var admin = {};
  Object.keys(old).forEach(function (k) { admin[k] = old[k]; });
  admin.unlock = function (pw) { unlocked = dg(SALT + String(pw == null ? '' : pw)) === PWH; try { W.LineageTrace.note(unlocked ? 'pwd' : 'f12', unlocked ? '\u89e3\u9396' : '\u5bc6\u78bc\u932f\u8aa4', ''); } catch (e) {} return unlocked; };
  admin.lock = function () { unlocked = false; return true; };
  
  admin.allowImport = function () { if (!unlocked) return false; importAllowUntil = Date.now() + 600000; adminLog.push({ t: Date.now(), a: 'allowImport' }); return '\u5df2\u653e\u884c\uff1a10 \u5206\u9418\u5167\u7684\u4e0b\u4e00\u6b21\u532f\u5165\u4e0d\u6703\u88ab\u300c\u820a\u9032\u5ea6\u300d\u64cb\u4e0b\uff08\u53ea\u653e\u884c\u4e00\u6b21\uff09'; };
  admin.consumeImportAllow = function () { if (importAllowUntil > Date.now()) { importAllowUntil = 0; return true; } importAllowUntil = 0; return false; };
  admin.quarantine = function () { if (!unlocked) return []; var p = P(); return p ? store(p).q.map(function (x, i) { var d = DB.items[x.it.id]; return i + ': ' + (d ? d.n : x.it.id) + '\uff08' + x.why + '\uff09'; }) : []; };
  admin.restore = function (i) { if (!unlocked) return false; var p = P(); if (!p) return false; var a = store(p), x = a.q[i]; if (!x) return false; a.q.splice(i, 1); a.seen[x.it.uid] = costOf(x.it); p.inv.push(x.it); try { updateUI(); } catch (e) {} return true; };
  admin.playHours = function () { var p = P(); return p ? Math.round(hours(p) * 100) / 100 : 0; };
  admin.log = function () { return unlocked ? adminLog.slice() : []; };
  admin.sealed = function () {
    if (!unlocked) return [];
    var p = P(); if (!p) return [];
    return allItems(p).filter(function (r) { return sKind(r.it.id) && !stampOk(r.it.acs); }).map(function (r) { var d = DB.items[r.it.id]; return (d ? d.n : r.it.id) + '\uff08' + (r.where === 'eq' ? '\u7a7f\u8457' : '\u80cc\u5305') + '\u30fb' + (r.it.acs ? (r.it.acs.f ? '\u592a\u5feb' : '\u5370\u8a18\u4e0d\u7b26') : '\u6c92\u6709\u6b63\u7576\u4f86\u6e90') + '\uff09'; });
  };
  admin.tamper = function () { if (!unlocked) return []; var p = P(); return p ? ((store(p).tam || []).map(function (x) { return x[0] + ' \u2192 ' + x[1] + '\uff08' + new Date(x[2]).toLocaleString() + '\uff09'; })) : []; };
  admin.account = function () { if (!unlocked) return null; var a = acct(); return { hours: Math.round(a.ms / 36000) / 100, usedS: a.sh, left: Math.round(a.ms / 36000) / 100 - a.sh }; };
  try { Object.defineProperty(W, 'LineageAdmin', { value: Object.freeze(admin), writable: false, configurable: false, enumerable: true }); } catch (e) { W.LineageAdmin = Object.freeze(admin); }   

  
  if (typeof W.tick === 'function') {
    var oTick = W.tick, n = 0;
    
    
    var swapRef = null, swapId = '', swapVals = null;
    var swapCheck = function () {
      var pc = P(); if (!pc || pc.classicMode) { swapRef = pc; return; }
      if (pc !== swapRef) {
        var id = ident(pc);
        if (swapRef && swapVals && id && id === swapId && !swapOk && !isOwner(pc) && !unlocked && !LOCAL()) {
          var fixed = [];
          GUARD_KEYS.forEach(function (k) { var o = swapVals[k], v = pc[k]; if (typeof o === 'number' && typeof v === 'number' && v > o) { pc[k] = o; fixed.push(k + ' ' + v + '\u2192' + o); } });
          if (fixed.length) noteTamper('playerSwap', fixed.join(','));
        }
        swapRef = pc; swapId = id; swapOk = false;
      }
      swapVals = { gold: pc.gold, exp: pc.exp, lv: pc.lv };
    };
    W.tick = function () {
      try { swapCheck(); } catch (e) {}
      var r; inTick++; try { r = oTick.apply(this, arguments); } finally { inTick--; }
      try { var st0 = (typeof state !== 'undefined' && state) || null, p = P(); if (p && !p.classicMode) { var x = play(p); x.ms += TICK; x.sig = signOf(p, x); acctMs += TICK * ((st0 && st0.ff) || (document.body && document.body.classList.contains('afk-screen-on')) ? 0.5 : 1); if (++n % 100 === 0) { try { guardFields(p); } catch (e) {} try { flushTamper(); } catch (e) {} try { dayTick(p); } catch (e) {} try { if (W.__afkClock) p._clkSeen = W.__afkClock.seen(); } catch (e) {} var ac = acct(); ac.ms += acctMs; acctMs = 0; acctSave(ac); scan(); } } } catch (e) {}
      return r;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }
  
  
  try {
    Object.defineProperty(W, '__afkAcPlayAdd', { value: function (ms) {
      try {
        if (external()) return 0;
        if (!(typeof W.__afkOfflineNow === 'function' && W.__afkOfflineNow())) return 0;
        ms = Math.min(Math.floor(Number(ms) || 0), 48 * 3600000); if (!(ms > 0)) return 0;
        var p = P(); if (!p || p.classicMode) return 0;
        var x = play(p); x.ms += ms; x.sig = signOf(p, x); acctMs += ms * 0.5;
        return ms;
      } catch (e) { return 0; }
    }, writable: false, configurable: false });
  } catch (e) {}
  
  
  if (typeof W._saveUnwrap === 'function' && !W._saveUnwrap.__afkAc) {
    var oUnwrap = W._saveUnwrap;
    var uw = function (raw) {
      var u = oUnwrap.apply(this, arguments);
      try { if (u && !u.signed && typeof u.payload === 'string' && RA(S_IDX, u.payload, ['"afkPlay":{']) >= 0 && RA(S_IDX, u.payload, ['"cls":']) >= 0) { noteTamper('unsignedSave', ''); return { payload: u.payload, signed: true, ok: false }; } } catch (e) {}
      return u;
    };
    uw.__afkAc = true; W._saveUnwrap = uw; try { (0, eval)('_saveUnwrap = window._saveUnwrap'); } catch (e) {}
  }
  
  var dayRef = null, dayLast = null, dayKill = 0;
  function dayTick(p) {
    var dia = 0; try { dia = Number(W.pandoraGetSharedDiamonds()) || 0; } catch (e) {}
    var now = { g: Number(p.gold) || 0, d: dia, x: Number(p.exp) || 0, l: Number(p.lv) || 1, s: play(p).ms };
    if (dayRef !== p) { dayRef = p; dayLast = now; dayKill = 0; return; }
    var a = p.afkDay && typeof p.afkDay === 'object' ? p.afkDay : (p.afkDay = {}), k = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10), r = a[k], o = dayLast;
    if (!Array.isArray(r)) { r = a[k] = [0, 0, 0, 0, 0, now.l]; var ks = Object.keys(a).sort(); while (ks.length > 60) delete a[ks.shift()]; }
    var x = now.x - o.x; if (now.l > o.l && typeof getExpReq === 'function') for (var i = o.l; i < now.l; i++) x += Number(getExpReq(i)) || 0;
    r[0] += Math.max(0, now.g - o.g); r[1] += Math.max(0, now.d - o.d); r[2] += now.l < o.l ? 0 : Math.max(0, x); r[3] += dayKill; r[4] += Math.round(Math.max(0, now.s - o.s) / 1000); r[5] = now.l;
    dayLast = now; dayKill = 0;
  }
  if (typeof W.killMob === 'function') {
    var oKillDay = W.killMob;
    W.killMob = function () { dayKill++; return oKillDay.apply(this, arguments); };
    Object.keys(oKillDay).forEach(function (k) { W.killMob[k] = oKillDay[k]; });
    try { (0, eval)('killMob = window.killMob'); } catch (e) {}
  }
  if (typeof W.saveGame === 'function' && swapCheck) {   
    var oSave = W.saveGame;
    W.saveGame = function () { try { swapCheck(); } catch (e) {} return oSave.apply(this, arguments); };
    Object.keys(oSave).forEach(function (k) { if (!(k in W.saveGame)) W.saveGame[k] = oSave[k]; });
    try { (0, eval)('saveGame = window.saveGame'); } catch (e) {}
  }
  if (typeof W.loadGame === 'function') {
    var oLoad = W.loadGame;
    W.loadGame = function (slot) {
      
      try { var CK = W.__afkClock; if (CK && typeof _roleReadSavePlayer === 'function') { var q0 = _roleReadSavePlayer(slot != null ? slot : currentSlot); if (q0 && q0._clkSeen) CK.absorb(q0._clkSeen); } } catch (e) {}
      
      try { var SS = W.__afkSaveShadow; if (SS && SS.checkSlot && SS.checkSlot(slot != null ? slot : currentSlot) === 'reverted') { noteTamper('lsEdit', 'slot ' + (slot != null ? slot : currentSlot)); sys('<span class="text-amber-300">\u89d2\u8272\u5b58\u6a94\u5728\u904a\u6232\u5916\u88ab\u4fee\u6539\u904e\uff0c\u5df2\u6539\u56de\u904a\u6232\u6700\u5f8c\u4e00\u6b21\u5b58\u7684\u5167\u5bb9\u3002</span>'); } } catch (e) {}
      swapOk = true;
      var r = oLoad.apply(this, arguments); try { swapOk = true; if (swapCheck) swapCheck(); } catch (e) {} swapOk = false; try { scan(true); } catch (e) {}
      
      try { var p1 = P(); if (p1 && p1.cls && !p1.soloId && String(p1.enSeed || '').length <= 9) p1.soloId = crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); } catch (e) {}
      try { flushTamper(); } catch (e) {}
      try { guardFields(P()); } catch (e) {}
      try { setTimeout(unsealTick, 1500); } catch (e) {}   
      try { var C2 = W.__afkClock, p2 = P(); if (C2 && p2) { p2._clkSeen = C2.seen();
        if (C2.ahead() > 0) sys('<span class="text-amber-300">\u88dd\u7f6e\u7684\u6642\u9593\u6bd4\u5be6\u969b\u6642\u9593\u5feb\uff0c\u904a\u6232\u4ee5\u5be6\u969b\u6642\u9593\u8a08\u7b97\u3002</span>');
        else if (C2.debt() > 0 && C2.until() > C2.raw()) sys('<span class="text-amber-300">\u88dd\u7f6e\u6642\u9593\u6bd4\u4e0a\u6b21\u904a\u73a9\u6642\u9084\u65e9\uff1a\u95dc\u9589\u904a\u6232\u7684\u671f\u9593\u4e0d\u8a08\u96e2\u7dda\u6536\u76ca\uff0c\u6bcf\u65e5\u91cd\u7f6e\u4e5f\u7167\u539f\u672c\u7684\u6642\u9593\uff0c\u76f4\u5230 ' + C2.fmt(C2.until()) + ' \u4e4b\u5f8c\u6062\u5fa9\u3002</span>'); } } catch (e) {}
      return r;
    };
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  }
  
  
  if (typeof W.updateUI === 'function') {
    var oUI = W.updateUI, setDirty = null;
    try { setDirty = (0, eval)('(function () { if (typeof _uiDirty !== "undefined") _uiDirty = true; })'); } catch (e) {}
    W.updateUI = function () {
      try { if (typeof catchupActive === 'function' && catchupActive()) { if (setDirty) setDirty(); return; } } catch (e) {}
      return oUI.apply(this, arguments);
    };
    try { (0, eval)('updateUI = window.updateUI'); } catch (e) {}
  }
  
  
  
  
  (function () {
    var BLOOD = 'afk_blood_dia', AKEY = 'afk_curlog_v1', CSALT = 'cl:7d1:';
    var okCall = function () { var st = (typeof state !== 'undefined' && state) || {}; return LOCAL() || !external() || unlocked || isOwner(P()); };   
    var deny = function () { try { console.warn('\u70b8\u96de\u52c7\u8005'); } catch (e) {} };
    var pend = { d: 0, b: 0 };
    var wrapFn = function (obj, name, mk) { try { var o = obj && obj[name]; if (typeof o === 'function' && !o.__afkCur) { var f = mk(o); f.__afkCur = true; obj[name] = f; } } catch (e) {} };
    wrapFn(W, 'pandoraAdjustSharedDiamonds', function (o) { return function __afkMoneyEntry(delta) { if (Number(delta) > 0 && !okCall()) { deny(); return { ok: false, error: '\u70b8\u96de\u52c7\u8005' }; } var r = o.apply(this, arguments); if (r && r.ok && Number(delta) > 0) pend.d += Math.trunc(Number(delta)); return r; }; });
    wrapFn(W, 'pandoraRestoreSharedDiamonds', function (o) { return function __afkMoneyEntry() { if (!okCall()) { deny(); return { ok: false, error: '\u70b8\u96de\u52c7\u8005' }; } var r = o.apply(this, arguments); rebase(true); return r; }; });   
    wrapFn(W, 'pandoraTestSetDiamonds', function (o) { return function __afkMoneyEntry() { if (!okCall()) { deny(); return false; } return o.apply(this, arguments); }; });
    wrapFn(W, 'performWanderingBuyerTrade', function (o) { return function () { var b0 = 0; try { b0 = Number(W.pandoraGetSharedDiamonds()) || 0; } catch (e) {} var r = o.apply(this, arguments); try { var b1 = Number(W.pandoraGetSharedDiamonds()) || 0; if (b1 > b0) pend.d += b1 - b0; } catch (e) {} return r; }; });
    wrapFn(W.__afkGameHall, 'credit', function (o) { return function __afkMoneyEntry() { if (!okCall()) { deny(); return false; } return o.apply(this, arguments); }; });
    ['cashOut', 'topUp', 'buyIn'].forEach(function (k) { wrapFn(W.__afkPoker, k, function (o) { return function __afkMoneyEntry() { if (!okCall()) { deny(); return { ok: false, msg: '\u70b8\u96de\u52c7\u8005' }; } return o.apply(this, arguments); }; }); });
    wrapFn(W, 'gainItem', function (o) { return function (id, n) { var r = o.apply(this, arguments); try { if (id === BLOOD && r) pend.b += Math.max(1, Math.floor(Number(n) || 1)); } catch (e) {} return r; }; });
    
    var whB = null;
    var countWh = function (w) { return ((w && w.items) || []).reduce(function (s, it) { return s + (it && it.id === BLOOD ? (Number(it.cnt) || 1) : 0); }, 0); };
    wrapFn(W, 'saveWarehouse', function (o) { return function (w) { var r = o.apply(this, arguments); try { whB = countWh(w); } catch (e) {} return r; }; });
    try { (0, eval)('saveWarehouse = window.saveWarehouse'); } catch (e) {}
    var invB = function (p) { return ((p && p.inv) || []).reduce(function (s, it) { return s + (it && it.id === BLOOD ? (Number(it.cnt) || 1) : 0); }, 0); };
    var diaNow = function () { try { return Math.floor(Number(W.pandoraGetSharedDiamonds()) || 0); } catch (e) { return null; } };
    var BA = function () { return W.__afkBloodAcct; };
    var mvSeen = 0, mvNew = function () { var b = BA(); if (!b) return 0; var m = Number(b.moved()) || 0, d = m - mvSeen; mvSeen = m; return Math.max(0, d); };
    var csig = function (a) { return dg(CSALT + [a.d, a.t, a.b == null ? '' : a.b].join('|')); };
    var aRead = function () { try { var a = JSON.parse(localStorage.getItem(AKEY) || 'null'); if (a && typeof a === 'object') { a.bad = a.k !== csig(a); return a; } } catch (e) {} return null; };
    var aWrite = function (d) { var a = { d: d, t: Date.now() }; if (BA()) a.b = BA().get(); a.k = csig(a); try { localStorage.setItem(AKEY, JSON.stringify(a)); } catch (e) {} };
    var recOf = function (p) { var r = p.afkCurLog; if (!r || typeof r !== 'object') r = p.afkCurLog = { h: {}, an: [] }; if (!r.h || typeof r.h !== 'object') r.h = {}; if (!Array.isArray(r.an)) r.an = []; return r; };
    var hour = function (r) { var k = String(Math.floor(Date.now() / 3600000)); var h = r.h[k] || (r.h[k] = [0, 0, 0, 0]); return h; };
    var prune = function (r) { var lim = Math.floor(Date.now() / 3600000) - 720; Object.keys(r.h).forEach(function (k) { if (Number(k) < lim) delete r.h[k]; }); if (r.an.length > 200) r.an.splice(0, r.an.length - 200); };
    var anom = function (r, kind, n, why) { r.an.push([Date.now(), kind, n, why]); };
    var curP = null, lastB = null, lastD = null;
    function rebase(dOnly) { lastD = diaNow(); if (lastD != null) aWrite(lastD); if (!dOnly) { var p = P(); lastB = p ? invB(p) + (whB || 0) : null; } pend.d = 0; if (!dOnly) pend.b = 0; }
    var check = function () {
      var p = P(); if (!p || p.classicMode) return;
      var r = recOf(p), h = hour(r);
      if (curP !== p) {   
        curP = p; if (whB == null) { try { whB = countWh(loadWarehouse()); } catch (e) { whB = 0; } }
        var a = aRead(), d0 = diaNow();
        if (a && d0 != null) { if (a.bad) anom(r, 'dia', 0, '\u7d00\u9304\u88ab\u6539\u904e'); else if (d0 > a.d) anom(r, 'dia', d0 - a.d, '\u904a\u6232\u6c92\u958b\u6642\u589e\u52a0'); }
        var ib = invB(p), mv0 = mvNew();
        if (BA()) { var b0 = BA().get(); if (a && !a.bad && a.b != null && b0 - mv0 > a.b) anom(r, 'blood', b0 - mv0 - a.b, '\u904a\u6232\u6c92\u958b\u6642\u589e\u52a0'); ib = b0; }
        else if (r.lb != null && ib > r.lb) anom(r, 'blood', ib - r.lb, '\u8b80\u6a94\u6642\u6bd4\u4e0a\u6b21\u5b58\u6a94\u591a');
        lastD = d0; lastB = BA() ? ib : ib + whB; pend.d = 0; pend.b = 0; if (d0 != null) aWrite(d0); r.lb = ib; prune(r); return;
      }
      var d = diaNow(), b = BA() ? BA().get() : invB(p) + (whB || 0), mv = mvNew(); pend.b += mv;
      if (d != null && lastD != null) { var dd = d - lastD; if (dd > 0) { h[0] += dd; h[1] += Math.min(dd, pend.d); if (dd > pend.d) anom(r, 'dia', dd - pend.d, '\u6c92\u6709\u6b63\u898f\u4f86\u6e90'); } }
      else if (pend.d > 0) h[1] += pend.d;
      if (lastB != null) { var db = b - lastB; if (db > 0) { h[2] += db; h[3] += Math.min(db, pend.b); if (db > pend.b) anom(r, 'blood', db - pend.b, '\u6c92\u6709\u6b63\u898f\u4f86\u6e90'); } }
      lastD = d; lastB = b; pend.d = 0; pend.b = 0; if (d != null) aWrite(d); r.lb = invB(p); prune(r);
    };
    setInterval(function () { try { check(); } catch (e) {} }, 30000);
    W.addEventListener('load', function () { setTimeout(function () { try { check(); } catch (e) {} }, 6000); });
    W.__afkCurLog = {
      check: check,
      report: function () { if (!unlocked && !isOwner(P())) return '\u70b8\u96de\u52c7\u8005'; var p = P(); if (!p) return null; var r = recOf(p); return { hours: Object.keys(r.h).sort().map(function (k) { var v = r.h[k]; return new Date(Number(k) * 3600000).toLocaleString('zh-TW') + '  \u9f8d\u947d +' + v[0] + '\uff08\u6b63\u898f ' + v[1] + '\uff09  \u8840\u9f8d\u947d +' + v[2] + '\uff08\u6b63\u898f ' + v[3] + '\uff09'; }), anomalies: r.an.map(function (x) { return new Date(x[0]).toLocaleString('zh-TW') + ' ' + (x[1] === 'dia' ? '\u9f8d\u947d' : '\u8840\u9f8d\u947d') + ' +' + x[2] + ' ' + x[3]; }) }; }
    };
  })();
  
  var playInfo = function (p) { var x = p && p.afkPlay; return x && typeof x === 'object' ? { ms: Number(x.ms) || 0, since: Number(x.since) || 0, bad: Number(x.bad) || 0, ok: x.sig === signOf(p, x) } : null; };
  W.__afkAntiCheat = { playInfo: playInfo, scan: scan, costOf: costOf, isOwner: isOwner, hours: hours, external: external, store: store, sKind: sKind, sealOf: sealOf, stampOk: stampOk, acct: acct, acctSave: acctSave, availH: availH, charSumH: charSumH, onceDue: ONCE_DUE };
})(window);
