

(function () {
  'use strict';
  var W = window;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return typeof state !== 'undefined' ? state : null; };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var slotKey = function (n) { return 'lineage_idle_save_' + n; };
  var IC = function () { return W.LineageIntegrityCore; };
  var ident = function (p) { try { var q = Object.assign({}, p); q.enSeed = IC().seed(p); return IC().identity(q); } catch (e) { return ''; } };
  var rnd = function (n) { var a = new Uint8Array(n), s = ''; try { crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < n; i++) a[i] = (Date.now() * (i + 7)) & 255; } for (var j = 0; j < n; j++) s += 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'.charAt(a[j] % 32); return s; };
  var decodeP = function (raw) { try { var v = W.LineageSaveBridge.decode(raw).value; return v && v.p ? v.p : null; } catch (e) { return null; } };

  
  var ACC = 'lineage_account_v1';
  var account = function () {
    var a = null; try { a = JSON.parse(localStorage.getItem(ACC) || 'null'); } catch (e) {}
    if (!a || typeof a.id !== 'string' || !/^C[A-Z0-9]{8}$/.test(a.id)) { a = { id: 'C' + rnd(8), at: Date.now() }; try { localStorage.setItem(ACC, JSON.stringify(a)); } catch (e) {} }
    return a;
  };
  W.__afkAccount = { id: function () { return account().id; } };
  var mirror = null;
  var refresh = function () { try { if (W.LineageIntegrityStore) W.LineageIntegrityStore.read().then(function (s) { mirror = s && s.ledger; }).catch(function () {}); } catch (e) {} };
  refresh(); setInterval(refresh, 30000);
  var stampAcct = function (p) {
    if (!p || !mirror) return;
    var seq = {}, n = 0;
    if (mirror.seq) Object.keys(mirror.seq).forEach(function (k) { if (n < 300) { seq[k] = Number(mirror.seq[k]) || 0; n++; } });
    p._acct = { id: account().id, seq: seq, retired: Object.keys(mirror.retired || {}).slice(0, 300) };
  };

  
  var chainAt = 0, chainTimer = null;
  var chainNow = function () { if (!P()) return; chainAt = Date.now(); try { if (W.LineageSharedChain) W.LineageSharedChain.record(); } catch (e) {} };   
  
  var chainRec = function () { if (Date.now() - chainAt >= 5000) { chainNow(); return; } if (!chainTimer) chainTimer = setTimeout(function () { chainTimer = null; chainNow(); }, 5000); };
  setTimeout(chainNow, 3000); setInterval(chainRec, 30000);
  
  try {
    var mr = sessionStorage.getItem('lineage_merge_report');
    if (mr) {
      sessionStorage.removeItem('lineage_merge_report');
      var R0 = JSON.parse(mr), lines = [];
      if (R0.replaced.length) lines.push('\u63db\u6210\u5099\u4efd\uff1a' + R0.replaced.join('\u3001'));
      if (R0.kept.length) lines.push('\u4fdd\u7559\u9019\u53f0\uff1a' + R0.kept.join('\u3001'));
      if (R0.added.length) lines.push('\u65b0\u52a0\u5165\uff1a' + R0.added.join('\u3001'));
      if (R0.skipped.length) lines.push('\u7565\u904e\uff1a' + R0.skipped.join('\u3001'));
      var SN = { backup: '\u7528\u5099\u4efd\u7684\uff08\u5099\u4efd\u662f\u63a5\u8457\u9019\u53f0\u52d5\u4e0b\u53bb\u7684\uff09', same: '\u5169\u908a\u4e00\u6a23', 'device-newer': '\u4fdd\u7559\u9019\u53f0\u7684\uff08\u9019\u53f0\u6bd4\u8f03\u65b0\uff09', both: '\u5169\u53f0\u90fd\u6709\u8b8a\u52d5\uff0c\u4f60\u9078\u4e86\u4fdd\u7559\u9019\u53f0\u7684', 'both-backup': '\u5169\u53f0\u90fd\u6709\u8b8a\u52d5\uff0c\u4f60\u9078\u4e86\u7528\u5099\u4efd\u7684' };
      var sh = R0.shared && typeof R0.shared === 'object' ? R0.shared : {};
      Object.keys(sh).forEach(function (k) { lines.push(k + '\uff1a' + (SN[sh[k]] || '\u4fdd\u7559\u9019\u53f0\u7684')); });
      if (R0.mode === 'replace') lines.push('\u5009\u5eab\u3001\u5bf5\u7269\u3001\u8840\u76df\u3001\u6536\u96c6\u518a\u7b49\u5171\u7528\u8cc7\u6599\uff1a\u5168\u90e8\u63db\u6210\u5099\u4efd\u7684'); else lines.push('\u6536\u96c6\u518a\uff1a\u5169\u908a\u5408\u8d77\u4f86');
      setTimeout(function () { var msg = '\u5408\u4f75\u9084\u539f\u5b8c\u6210\n\n' + lines.join('\n'); if (W.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u5408\u4f75\u9084\u539f\u5b8c\u6210', message: lines.join('\n'), okText: '\u77e5\u9053\u4e86', cancelText: '\u95dc\u9589' }); else alert(msg); }, 2000);
    }
  } catch (e) {}

  
  var restoring = false;
  if (typeof W.saveGame === 'function' && !W.saveGame.__afkAntiSL) {
    var oSave = W.saveGame;
    W.saveGame = function () {
      if (restoring) return false;
      try { stampAcct(P()); } catch (e) {}
      try {   
        var p0 = P(), LD = W.LineageDevice;
        if (p0 && LD) { var dm = (p0._devSeq && typeof p0._devSeq === 'object') ? p0._devSeq : (p0._devSeq = {}); dm[LD.id()] = (Number(p0._saveSeq) || 0) + 1; p0._savedAt = Date.now(); }
      } catch (e) {}
      chainRec();
      return oSave.apply(this, arguments);
    };
    W.saveGame.__afkAntiSL = true;
    try { (0, eval)('saveGame = window.saveGame'); } catch (e) {}
  }

  
  var orig = Math.random, ctx = null;
  
  if (typeof W.uid === 'function' && !W.uid.__afkAntiSL) {
    W.uid = function () { var r = Math.random === fateRandom ? orig : Math.random; return r().toString(36).substr(2, 9); };
    W.uid.__afkAntiSL = true;
    try { (0, eval)('uid = window.uid'); } catch (e) {}
  }
  var sf = function (s) { try { if (typeof _seededFloat === 'function') return _seededFloat(s); } catch (e) {} return orig(); };
  var draw = function (key) {
    var p = P(); if (!p) return orig();
    var f = p._fate && typeof p._fate === 'object' ? p._fate : (p._fate = {});
    var n = f[key] | 0; f[key] = n + 1; ctx.used = true;
    return sf((p.enSeed || 'nseed') + '|fate|' + key + '|' + n);
  };
  var fateRandom = function () {
    if (ctx && (W.event === undefined || W.event === ctx.evt)) return draw(ctx.key);
    return ((ctx && ctx.prev) || orig).apply(Math, arguments);
  };
  
  var norm = function (v) { return String(v || '').replace(/\b(?=[a-z0-9]*\d)(?=[a-z0-9]*[a-z])[a-z0-9]{7,}\b/gi, '#').replace(/\d+/g, '#').replace(/\s+/g, ' ').trim(); };
  var keyOf = function (t) {
    var el = t && t.closest ? t.closest('button,a,[onclick],[role="button"],input[type=button],input[type=submit],label') : null;
    if (!el) el = t && t.nodeType === 1 ? t : null;
    if (!el) return 'c|?';
    var parts = [el.tagName];
    if (el.id) parts.push('#' + norm(el.id));
    for (var i = 0; i < el.attributes.length; i++) { var a = el.attributes[i]; if (/^data-|^onclick$/.test(a.name)) parts.push(a.name + '=' + norm(a.value)); }
    if (parts.length <= 2) parts.push('t=' + norm(el.textContent).slice(0, 16));
    return 'c|' + parts.join('|').slice(0, 96);
  };
  var onCap = function (e) {
    if (!e.isTrusted || !P()) return;
    var s = S(); if (!s || !s.running || s.ff) return;
    ctx = { evt: e, key: keyOf(e.target), used: false, prev: Math.random === fateRandom ? orig : Math.random };
    Math.random = fateRandom;
    setTimeout(function () { if (ctx && ctx.evt === e) end(); }, 0);
  };
  var end = function () {
    var c = ctx; ctx = null;
    if (Math.random === fateRandom) Math.random = (c && c.prev) || orig;
    return c;
  };
  var onBub = function (e) {
    if (!ctx || ctx.evt !== e) return;
    var c = end();
    if (c && c.used) { var s = S(); if (s && s.running && !s.ff) { try { W.saveGame(); } catch (er) {} } }   
  };
  ['click', 'dblclick'].forEach(function (t) { W.addEventListener(t, onCap, true); W.addEventListener(t, onBub, false); });
  W.__afkClickFate = { keyOf: keyOf, active: function () { return !!ctx; }, draw: function (k) { var o = ctx; ctx = { key: k, used: false }; try { return draw(k); } finally { ctx = o; } } };

  
  var CK = 'lineage_goddess_ckpt_v1';
  var ckRead = function () { try { var m = JSON.parse(localStorage.getItem(CK) || '{}'); return m && typeof m === 'object' ? m : {}; } catch (e) { return {}; } };
  
  var IDBN = 'lineage-goddess-ckpt';
  var idb = function () { return new Promise(function (res, rej) { setTimeout(function () { rej(Error('\u903e\u6642')); }, 8000); var r = indexedDB.open(IDBN, 1); r.onupgradeneeded = function () { r.result.createObjectStore('ckpt'); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; }); };
  var idbOp = function (mode, fn) { return idb().then(function (db) { return new Promise(function (res, rej) { var t = db.transaction('ckpt', mode), q = fn(t.objectStore('ckpt')), out; if (q) q.onsuccess = function () { out = q.result; }; t.oncomplete = function () { res(out); }; t.onerror = function () { rej(t.error); }; t.onabort = function () { rej(t.error || Error('\u7d00\u9304\u9ede\u5beb\u5165\u4e2d\u6b62')); }; }); }); };
  var rawPut = function (k, v) { return idbOp('readwrite', function (st) { return st.put(v, k); }); };
  var rawGet = function (k) { return idbOp('readonly', function (st) { return st.get(k); }); };
  var rawDel = function (k) { return idbOp('readwrite', function (st) { return st.delete(k); }).catch(function () {}); };
  var ckWrite = function (m) { try { localStorage.setItem(CK, JSON.stringify(m)); return true; } catch (e) { sys('<span class="text-red-400">\u6311\u6230\u524d\u7d00\u9304\u9ede\u5b58\u4e0d\u4e0b\uff08\u700f\u89bd\u5668\u7a7a\u9593\u4e0d\u8db3\uff09\uff0c\u9019\u4e00\u5834\u4e0d\u80fd\u56de\u5230\u6311\u6230\u524d\u3002</span>'); return false; } };
  var FIGHTS = {
    first: { n: '\u6700\u7d42\u6c7a\u6230\uff08\u4e00\u8f49\u5973\u795e\uff09', won: function (p) { var r = p.afkFinal; return !!(r && r.result === 'win' && !r.pending); } },
    second: { n: '\u4e8c\u8f49\u6c7a\u6230', won: function (p) { var r = p.afkFinal2; return !!(r && r.result === 'win' && !r.pending); } },
    solo: { n: '\u55ae\u4eba\u8a66\u7149', won: function (p) { var r = p.afkFinal2 && p.afkFinal2.solo; return !!(r && r.result === 'win' && !r.pending); } },
    tier2: { n: '\u7d42\u7109\u7b2c\u4e8c\u968e\u5c64', won: function (p) { return !!(p.afkFinalTier && p.afkFinalTier.t2 === 'win'); } },
    tier3: { n: '\u7d42\u7109\u7b2c\u4e09\u968e\u5c64', won: function (p) { return !!(p.afkFinalTier && p.afkFinalTier.t3 === 'win'); } }
  };
  var cand = null;
  var prep = function (fight) {
    var p = P(), s = S(); if (!p || !s || s._afkFinal) return;
    try { W.saveGame(); } catch (e) {}
    var raw = null; try { raw = localStorage.getItem(slotKey(currentSlot)); } catch (e) {}
    if (!raw) return;
    cand = { slot: currentSlot, fight: fight, at: Date.now(), raw: raw, seq: Number(p._saveSeq) || 0, ident: ident(p), name: p.name || '', rb: Number(p.rebirth) || 0 };
  };
  var wrapEnter = function (fn, fightOf) {
    var o = W[fn]; if (typeof o !== 'function' || o.__afkCk) return;
    W[fn] = function () { try { prep(fightOf.apply(null, arguments)); } catch (e) {} return o.apply(this, arguments); };
    W[fn].__afkCk = true;
  };
  var wrapAll = function () {
    wrapEnter('afkFinalEnter', function () { return 'first'; });
    wrapEnter('afkFinalEnter2', function () { return 'second'; });
    wrapEnter('afkFinalSolo', function () { return 'solo'; });
    wrapEnter('afkFinalTierEnter', function (t) { return Number(t) === 3 ? 'tier3' : 'tier2'; });
  };
  wrapAll(); W.addEventListener('load', wrapAll);
  
  var activate = function () {
    var s = S(); if (!cand || !s || cand.slot !== currentSlot) return;
    var c0 = cand; cand = null;
    var k = String(c0.slot), meta = { slot: c0.slot, fight: c0.fight, at: c0.at, seq: c0.seq, ident: c0.ident, name: c0.name, rb: c0.rb, active: true, bytes: c0.raw.length };
    var m = ckRead(); m[k] = meta; ckWrite(m);   
    rawPut(k, c0.raw).then(function () { sys('<span class="text-sky-300">\u5df2\u5b58\u4e0b\u300c\u6311\u6230\u524d\u7d00\u9304\u9ede\u300d\uff1a\u9019\u4e00\u5834' + FIGHTS[meta.fight].n + '\u6253\u8f38\u7684\u8a71\uff0c\u53ef\u4ee5\u56de\u5230\u9032\u5834\u524d\u91cd\u65b0\u6311\u6230\u3002</span>'); })
      .catch(function (e) { var m2 = ckRead(); delete m2[k]; ckWrite(m2); sys('<span class="text-red-400">\u6311\u6230\u524d\u7d00\u9304\u9ede\u5b58\u4e0d\u4e0b\uff08' + (e && e.message || e) + '\uff09\uff0c\u9019\u4e00\u5834\u4e0d\u80fd\u56de\u5230\u6311\u6230\u524d\u3002</span>'); });
  };
  var wrapOb = function () {
    var o = W.enterOblivionMap; if (typeof o !== 'function' || o.__afkCk) return;
    W.enterOblivionMap = function (map) { try { var FB = W.__afkFinalBoss; if (cand && FB && map === FB.MAP) activate(); } catch (e) {} return o.apply(this, arguments); };
    W.enterOblivionMap.__afkCk = true;
    try { (0, eval)('enterOblivionMap = window.enterOblivionMap'); } catch (e) {}
  };
  wrapOb(); W.addEventListener('load', wrapOb);

  var offered = {};
  var watch = function () {
    var p = P(), s = S(); if (!p || !s || typeof currentSlot === 'undefined') return;
    var m = ckRead(), k = String(currentSlot), ck = m[k];
    if (cand && Date.now() - cand.at > 10 * 60 * 1000) cand = null;
    if (!ck || !ck.active || s._afkFinal) return;
    if (ck.ident && ck.ident !== ident(p)) return;
    var F = FIGHTS[ck.fight]; if (!F) return;
    
    if (ck.rb == null) { rbOf(k, ck); return; }
    if ((Number(p.rebirth) || 0) > ck.rb) { delete m[k]; ckWrite(m); rawDel(k); sys('<span class="text-slate-400">\u4f60\u5df2\u7d93\u8f49\u751f\uff0c' + F.n + '\u7684\u6311\u6230\u524d\u7d00\u9304\u9ede\u5df2\u4f5c\u5ee2\u3002</span>'); return; }
    if (F.won(p)) { delete m[k]; ckWrite(m); rawDel(k); sys('<span class="text-amber-300">\u6253\u8d0f\u4e86\uff01' + F.n + '\u7684\u6311\u6230\u524d\u7d00\u9304\u9ede\u5df2\u4f5c\u5ee2\u3002</span>'); return; }
    if (!ck.lost) { ck.lost = Date.now(); ckWrite(m); }
    if (!offered[k]) { offered[k] = 1; offer(ck); }
  };
  
  var rbBusy = {};
  var rbOf = function (k, ck) {
    if (rbBusy[k]) return; rbBusy[k] = 1;
    rawGet(k).then(function (raw) {
      var rb = 0;
      try { var txt = String(raw || ''); if (txt.slice(0, 4) === 'LZ1:' && W.LZString) txt = LZString.decompressFromUTF16(txt.slice(4)); if (/^SIG\d:/.test(txt) && typeof _saveUnwrap === 'function') txt = _saveUnwrap(txt).payload; var o = JSON.parse(txt); var pl = o && (o.player || o); rb = Number(pl && pl.rebirth) || 0; } catch (e) { rb = 0; }
      var m = ckRead(); if (m[k]) { m[k].rb = rb; ckWrite(m); }
    }).catch(function () { var m = ckRead(); if (m[k]) { m[k].rb = 0; ckWrite(m); } }).then(function () { rbBusy[k] = 0; });
  };
  setInterval(watch, 700);
  var offer = function (ck) {
    var F = FIGHTS[ck.fight] || { n: '\u5973\u795e\u6230' };
    sys('<span class="text-fuchsia-300 font-bold">' + F.n + '\u6c92\u6709\u6253\u8d0f\u3002</span><button class="btn px-2 py-0.5 ml-1 bg-fuchsia-900 border-fuchsia-500 text-fuchsia-100 text-xs" onclick="__afkGoddessCkpt.restore()">\u56de\u5230\u6311\u6230\u524d</button><button class="btn px-2 py-0.5 ml-1 bg-slate-800 border-slate-600 text-slate-300 text-xs" onclick="__afkGoddessCkpt.drop()">\u653e\u68c4\u7d00\u9304\u9ede</button>');
    var msg = F.n + '\u6c92\u6709\u6253\u8d0f\u3002\n\n\u8981\u56de\u5230\u6311\u6230\u524d\u55ce\uff1f\u89d2\u8272\u6703\u56de\u5230\u9032\u5834\u524d\u7684\u6a23\u5b50\uff0c\u53ef\u4ee5\u91cd\u65b0\u6311\u6230\uff1b\u9032\u5834\u4e4b\u5f8c\u62ff\u5230\u7684\u7d93\u9a57\u3001\u9053\u5177\u4e5f\u6703\u4e00\u8d77\u56de\u5230\u9032\u5834\u524d\u3002\n\n\uff08\u4e4b\u5f8c\u4e5f\u53ef\u4ee5\u6309\u7cfb\u7d71\u8a0a\u606f\u88e1\u7684\u300c\u56de\u5230\u6311\u6230\u524d\u300d\u3002\uff09';
    if (W.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u56de\u5230\u6311\u6230\u524d', message: msg, okText: '\u56de\u5230\u6311\u6230\u524d', cancelText: '\u5148\u4e0d\u8981', onOk: restore });
  };
  var drop = function () {
    var m = ckRead(), k = String(currentSlot); if (!m[k]) return;
    if (!confirm('\u653e\u68c4\u9019\u4e00\u5834\u7684\u6311\u6230\u524d\u7d00\u9304\u9ede\uff1f\u653e\u68c4\u5f8c\u5c31\u4e0d\u80fd\u56de\u5230\u6311\u6230\u524d\u4e86\u3002')) return;
    delete m[k]; ckWrite(m); rawDel(k); sys('<span class="text-slate-400">\u5df2\u653e\u68c4\u6311\u6230\u524d\u7d00\u9304\u9ede\u3002</span>');
  };
  var busy = false;
  var restore = async function () {
    if (busy) return; var p = P(), s = S(); if (!p || !s) return;
    var m = ckRead(), k = String(currentSlot), ck = m[k];
    if (!ck) { alert('\u6c92\u6709\u53ef\u4ee5\u56de\u53bb\u7684\u6311\u6230\u524d\u7d00\u9304\u9ede\u3002'); return; }
    var raw = null; try { raw = await rawGet(k); } catch (e) {}
    if (!raw) { alert('\u6311\u6230\u524d\u7d00\u9304\u9ede\u7684\u5b58\u6a94\u4e0d\u898b\u4e86\uff08\u700f\u89bd\u5668\u8cc7\u6599\u53ef\u80fd\u88ab\u6e05\u6389\uff09\uff0c\u4e0d\u80fd\u56de\u5230\u6311\u6230\u524d\u3002'); return; }
    if (s._afkFinal) { alert('\u6230\u9b25\u9084\u5728\u9032\u884c\u4e2d\uff0c\u6253\u5b8c\u624d\u80fd\u56de\u5230\u6311\u6230\u524d\u3002'); return; }
    if (ck.ident && ck.ident !== ident(p)) { alert('\u9019\u500b\u7d00\u9304\u9ede\u4e0d\u662f\u76ee\u524d\u9019\u500b\u89d2\u8272\u7684\u3002'); return; }
    var F = FIGHTS[ck.fight]; if (F && F.won(p)) { delete m[k]; ckWrite(m); rawDel(k); alert('\u9019\u4e00\u5834\u5df2\u7d93\u6253\u8d0f\u4e86\uff0c\u7d00\u9304\u9ede\u5df2\u4f5c\u5ee2\u3002'); return; }
    var key = slotKey(currentSlot), slot = currentSlot;
    busy = true; restoring = true;
    try {
      s.running = false; try { if (typeof stopGameTimers === 'function') stopGameTimers(); } catch (e) {}
      var cur = localStorage.getItem(key);
      var change = { key: key, before: cur, after: raw, reason: 'GODDESS_CHECKPOINT' };
      var run = function () { return W.LineageRecovery.transact(localStorage, [change], function (snap) { return W.LineageBackups.save(Object.assign({}, snap, { slot: slot }), 'goddess-checkpoint'); }, { integrity: 'checkpoint', canWrite: function () { return true; } }); };
      await (navigator.locks ? navigator.locks.request('lineage-merged-save-write', { mode: 'exclusive' }, run) : run());
      var m2 = ckRead(); delete m2[k]; ckWrite(m2); await rawDel(k);
      try { var oldP = decodeP(raw); if (oldP && W.__afkAcctNet) W.__afkAcctNet.onReload(p, oldP); } catch (e) {}   
      try { sessionStorage.setItem('afk_autoreload_resume', JSON.stringify({ slot: slot, at: Date.now(), hours: 0, update: false })); } catch (e) {}
      try { sessionStorage.setItem('afk_ckpt_restored', String(slot)); } catch (e) {}
      location.reload();
    } catch (e) {
      restoring = false; busy = false;
      alert('\u56de\u5230\u6311\u6230\u524d\u5931\u6557\uff1a' + (e && e.message || e) + '\n\n\u904a\u6232\u6c92\u6709\u88ab\u4fee\u6539\uff0c\u8acb\u91cd\u65b0\u6574\u7406\u5f8c\u518d\u8a66\u3002');
    }
  };
  try { var rs = sessionStorage.getItem('afk_ckpt_restored'); if (rs) { sessionStorage.removeItem('afk_ckpt_restored'); setTimeout(function () { sys('<span class="text-sky-300 font-bold">\u5df2\u56de\u5230\u6311\u6230\u524d\uff0c\u53ef\u4ee5\u91cd\u65b0\u6311\u6230\u3002</span>'); }, 4000); } } catch (e) {}
  W.__afkGoddessCkpt = { restore: restore, drop: drop, read: ckRead, FIGHTS: FIGHTS, cand: function () { return cand; }, watch: watch };

  
  var OWN = 'lineage_uid_owner_v1';
  var guarded = function (it) {
    var d = it && DB.items[it.id]; if (!d || !it.uid) return false;
    
    return !!(d.dimRelic || d.dimDragon != null || d.relicEvo != null || (d.relicAsc != null && d.type === 'acc') || d.gmOnly || String(it.id) === '99999' || String(it.id) === '99998');
  };
  
  
  var itemsOf = function (p) {
    var out = [], eqOf = function (e, slot) { Object.keys(e || {}).forEach(function (k) { if (e[k] && typeof e[k] === 'object' && e[k].id) out.push([e[k], slot]); }); };
    (p.inv || []).forEach(function (it) { if (it) out.push([it, null]); }); eqOf(p.eq, null);
    (p.allies || []).forEach(function (a) { if (a) eqOf(a.eq, a._slot != null ? Number(a._slot) : null); });
    return out;
  };
  var scanUids = function () {
    var p = P(); if (!p || typeof DB === 'undefined') return null;
    var locs = {}, objs = {}, flagged = 0, unflagged = 0, whDirty = false;
    var add = function (it, loc, live) { if (!guarded(it)) { if (live && it && it.afkDup) { delete it.afkDup; delete it.afkDupAt; unflagged++; if (loc === 'wh') whDirty = true; } return; } var L = locs[it.uid] || (locs[it.uid] = []); if (L.indexOf(loc) < 0) L.push(loc); if (live) (objs[it.uid] = objs[it.uid] || []).push({ loc: loc, it: it }); };
    var me = 'r:' + ident(p), slotLocs = {};
    var slotLoc = function (n, self) {
      if (n == null || !isFinite(n)) return self;
      if (n === Number(currentSlot)) return me;
      if (slotLocs[n] == null) { var rq = null; try { rq = decodeP(localStorage.getItem(slotKey(n))); } catch (e) {} slotLocs[n] = rq && rq.cls ? 'r:' + ident(rq) : 'ally:' + n; }
      return slotLocs[n];
    };
    itemsOf(p).forEach(function (x) { add(x[0], slotLoc(x[1], me), true); });
    try { if (typeof petRoster === 'function') (petRoster() || []).forEach(function (pt) { var e = pt && pt.eq; if (e) Object.keys(e).forEach(function (k) { if (e[k] && typeof e[k] === 'object') add(e[k], 'pets', true); }); }); } catch (e) {}   
    for (var n = 1; n <= 40; n++) {
      if (n === Number(currentSlot)) continue;
      var raw = null; try { raw = localStorage.getItem(slotKey(n)); } catch (e) {}
      if (!raw) continue;
      var q = decodeP(raw); if (!q || !q.cls) continue;
      var loc = 'r:' + ident(q); if (loc === me) continue;
      itemsOf(q).forEach(function (x) { add(x[0], slotLoc(x[1], loc), false); });
    }
    var wh = null; try { wh = typeof loadWarehouse === 'function' ? loadWarehouse() : null; } catch (e) {}
    if (wh && Array.isArray(wh.items)) wh.items.forEach(function (it) { if (it) add(it, 'wh', true); });
    var own = {}; try { own = JSON.parse(localStorage.getItem(OWN) || '{}') || {}; } catch (e) {}
    var IMP = 'lineage_uid_imported_v1', imported = {}; try { imported = JSON.parse(localStorage.getItem(IMP) || '{}') || {}; } catch (e) {}
    Object.keys(locs).forEach(function (uid) {
      var L = locs[uid];
      if (L.length === 1) {
        own[uid] = L[0];
        
        (objs[uid] || []).forEach(function (o) { if (o.it.afkDup) { delete o.it.afkDup; delete o.it.afkDupAt; unflagged++; if (o.loc === 'wh') whDirty = true; } });
        return;
      }
      
      
      var imp = L.filter(function (l) { return l.indexOf('r:') === 0 && imported[l.slice(2)]; }).sort(function (a, b) { return (imported[b.slice(2)] || 0) - (imported[a.slice(2)] || 0); })[0];
      var owner = imp || (L.indexOf(own[uid]) >= 0 ? own[uid] : (L.indexOf('wh') >= 0 ? 'wh' : L[0]));
      own[uid] = owner;
      (objs[uid] || []).forEach(function (o) {
        if (o.loc !== owner && !o.it.afkDup) { o.it.afkDup = true; o.it.afkDupAt = owner; flagged++; if (o.loc === 'wh') whDirty = true; }
        else if (o.loc === owner && o.it.afkDup) { delete o.it.afkDup; delete o.it.afkDupAt; unflagged++; if (o.loc === 'wh') whDirty = true; }   
      });
    });
    var keys = Object.keys(own); if (keys.length > 5000) keys.slice(0, keys.length - 5000).forEach(function (k) { delete own[k]; });
    try { localStorage.setItem(OWN, JSON.stringify(own)); } catch (e) {}
    
    try { var keep = {}, cut = Date.now() - 14 * 86400000; Object.keys(imported).forEach(function (k) { if (Number(imported[k]) > cut) keep[k] = imported[k]; }); if (Object.keys(keep).length) localStorage.setItem(IMP, JSON.stringify(keep)); else localStorage.removeItem(IMP); } catch (e) {}
    if (whDirty) { try { if (typeof saveWarehouse === 'function') saveWarehouse(wh); } catch (e) {} }
    if (unflagged) { sys('<span class="text-emerald-300 font-bold">' + unflagged + ' \u4ef6\u4e4b\u524d\u88ab\u7576\u6210\u8907\u88fd\u54c1\u7684\u907a\u7269\u5df2\u7d93\u89e3\u9664\u5c01\u5370\uff08\u53e6\u4e00\u4efd\u5df2\u7d93\u4e0d\u5728\uff0c\u6216\u9019\u4ef6\u624d\u662f\u6b63\u672c\uff09\u3002</span>'); if (!flagged) { try { W.saveGame(); } catch (e) {} } }
    if (flagged) { sys('<span class="text-red-400 font-bold">\u767c\u73fe ' + flagged + ' \u4ef6\u907a\u7269\u540c\u6642\u51fa\u73fe\u5728\u5169\u500b\u5730\u65b9\uff08\u8907\u88fd\u54c1\uff09\uff0c\u8907\u672c\u5df2\u5c01\u5370\u3002</span>'); try { W.saveGame(); } catch (e) {} }
    return { flagged: flagged, unflagged: unflagged, dup: Object.keys(locs).filter(function (u) { return locs[u].length > 1; }).length };
  };
  
  var FIX = 'lineage_dupfix_1118_v1';
  var unflagAll = function () {
    var p = P(); if (!p) return 0; var n = 0, clr = function (it) { if (it && it.afkDup) { delete it.afkDup; n++; } };
    itemsOf(p).forEach(function (x) { clr(x[0]); });
    try { if (typeof petRoster === 'function') (petRoster() || []).forEach(function (pt) { var e = pt && pt.eq; if (e) Object.keys(e).forEach(function (k) { if (e[k] && typeof e[k] === 'object') clr(e[k]); }); }); } catch (e) {}
    try { var wh = typeof loadWarehouse === 'function' ? loadWarehouse() : null, wn = n; if (wh && Array.isArray(wh.items)) wh.items.forEach(clr); if (n > wn && typeof saveWarehouse === 'function') saveWarehouse(wh); } catch (e) {}
    return n;
  };
  var fixOnce = function () {
    var p = P(); if (!p) return; var id = ident(p) || String(currentSlot), done = {};
    try { done = JSON.parse(localStorage.getItem(FIX) || '{}') || {}; } catch (e) {}
    if (done[id]) return;
    var n = unflagAll(); done[id] = 1;
    try { localStorage.setItem(FIX, JSON.stringify(done)); } catch (e) {}
    if (n) { sys('<span class="text-emerald-300 font-bold">\u4e4b\u524d\u8aa4\u5224\u6210\u8907\u88fd\u54c1\u7684 ' + n + ' \u4ef6\u9053\u5177\u5df2\u7d93\u89e3\u9664\u5c01\u5370\uff08\u50ad\u5175\u8eab\u4e0a\u7684\u88dd\u5099\u88ab\u91cd\u8907\u8a08\u7b97\uff09\u3002</span>'); }
  };
  W.__afkUidScan = function () { return scanUids(); };
  var lastScanSlot = null;
  setInterval(function () { var p = P(), s = S(); if (!p || !s || !s.running || s.ff) return; if (lastScanSlot !== currentSlot) { lastScanSlot = currentSlot; setTimeout(function () { try { fixOnce(); } catch (e) {} scanUids(); }, 3000); } }, 2000);
  setInterval(function () { var s = S(); if (P() && s && s.running && !s.ff) scanUids(); }, 5 * 60 * 1000);
  W.__afkUidGuard = { scan: scanUids, guarded: guarded };
})();
