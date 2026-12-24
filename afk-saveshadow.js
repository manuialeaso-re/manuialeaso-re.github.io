

(function () {
  'use strict';
  var W = window;
  if (W.__afkSaveShadow) return;
  var LS; try { LS = W.localStorage; } catch (e) { return; }
  if (!LS || W.fableStore || typeof indexedDB === 'undefined' || typeof Storage === 'undefined') return;

  var IDX = 'fb5_saveshadow_idx_v1';
  
  var WATCH = /^(lineage_idle_save_\d+|lineage_idle_warehouse(?:_classic)?(?:_rm)?|fb5_pet_roster(?:_classic)?(?:_rm)?|lineage_idle_(?:card|equip|misc|relic)dex(?:_classic)?|lineage_idle_antharas_points(?:_classic)?|lineage_idle_autosell_global_v1|fb5_clan_state_v1|fb5_merc_exp_ledger|fb5_pandora_relic_market_v1|lineage_reload_ledger_v1)$/;
  var SLOT = /^lineage_idle_save_(\d+)$/;
  var DBN = 'lineage-save-shadow', DBV = 1;
  var GOOD_A = 10 * 60000, GOOD_B = 6 * 3600000;
  var proto = Storage.prototype;
  var oSet = proto.setItem, oRemove = proto.removeItem, oClear = proto.clear, oGet = proto.getItem;
  var stat = { mirrored: 0, restored: [], broken: [], errors: [] };
  var note = function (e) { try { stat.errors.push(String(e && e.message || e).slice(0, 160)); if (stat.errors.length > 20) stat.errors.shift(); } catch (x) {} };

  
  var opening = null, dbFails = 0, dbDead = false;
  function db() {
    if (dbDead) return Promise.reject(Error('save shadow db unavailable'));
    if (opening) return opening;
    opening = new Promise(function (resolve, reject) {
      var q; try { q = indexedDB.open(DBN, DBV); } catch (e) { reject(e); return; }
      q.onupgradeneeded = function () {
        var d = q.result;
        if (!d.objectStoreNames.contains('m')) d.createObjectStore('m');        
        if (!d.objectStoreNames.contains('good')) d.createObjectStore('good');  
        if (!d.objectStoreNames.contains('bad')) d.createObjectStore('bad');    
      };
      q.onsuccess = function () { var d = q.result; d.onversionchange = function () { try { d.close(); } catch (e) {} opening = null; }; resolve(d); };
      q.onerror = function () { reject(q.error); };
      q.onblocked = function () { reject(Error('save shadow db blocked')); };
      setTimeout(function () { reject(Error('save shadow db open timeout')); }, 8000);   
    }).catch(function (e) { opening = null; if (++dbFails >= 3) dbDead = true; throw e; });
    return opening;
  }
  function tx(store, mode, fn) {
    return db().then(function (d) {
      return new Promise(function (resolve, reject) {
        var t = d.transaction(store, mode), s = t.objectStore(store), out;
        try { out = fn(s); } catch (e) { try { t.abort(); } catch (x) {} reject(e); return; }
        t.oncomplete = function () { resolve(out && out.__r ? out.__r.result : out); };
        t.onerror = function () { reject(t.error); };
        t.onabort = function () { reject(t.error || Error('abort')); };
      });
    });
  }
  function getAll(store) {
    return db().then(function (d) {
      return new Promise(function (resolve, reject) {
        var t = d.transaction(store, 'readonly'), s = t.objectStore(store), out = {};
        var cur = s.openCursor();
        cur.onsuccess = function () { var c = cur.result; if (c) { out[c.key] = c.value; c.continue(); } };
        t.oncomplete = function () { resolve(out); };
        t.onerror = function () { reject(t.error); };
      });
    });
  }

  
  function readIdx() {
    try { var o = JSON.parse(oGet.call(LS, IDX) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; }
  }
  function writeIdx(o) { try { oSet.call(LS, IDX, JSON.stringify(o)); return true; } catch (e) { return false; } }

  
  function putShadow(key, c, v) {
    var rec = { c: c, v: v, ts: Date.now() };
    return tx('m', 'readwrite', function (s) {
      var g = s.get(key);
      g.onsuccess = function () { var old = g.result; if (!old || !(old.c >= c)) s.put(rec, key); };
    }).then(function () { stat.mirrored++; }, note);
  }
  
  function vfp(v) {
    if (v == null) return 'x';
    var n = v.length, step = Math.max(1, Math.floor(n / 256)), h = 0x811c9dc5;
    for (var i = 0; i < n; i += step) { h ^= v.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    for (var j = Math.max(0, n - 64); j < n; j++) { h ^= v.charCodeAt(j); h = Math.imul(h, 16777619) >>> 0; }
    return n.toString(36) + ':' + h.toString(36);
  }
  function bump(key, v) {
    var idx = readIdx(), c = (Number(idx[key]) || 0) + 1;
    idx[key] = c; idx['#' + key] = vfp(v);
    writeIdx(idx);   
    putShadow(key, c, v);
    var m = SLOT.exec(key);
    if (m && v != null) queueGood(Number(m[1]), v);
  }

  
  
  var lastW = {};
  try {
    W.addEventListener('storage', function (e) {
      try {
        if (!e.isTrusted || e.storageArea !== LS || !e.key || !SLOT.test(e.key)) return;
        var u = String(e.url || ''); if (!/\/(index|dimension)\.html(\?|#|$)|\/(\?|#|$)/.test(u.replace(/^[a-z]+:\/\/[^/]+/i, ''))) return;   
        lastW[e.key] = e.newValue;
      } catch (x) {}
    });
  } catch (e) {}
  function checkSlot(slot) {   
    var k = 'lineage_idle_save_' + slot;
    if (!(k in lastW)) return 'ok';
    var cur = oGet.call(LS, k), mine = lastW[k];
    if (cur === mine) return 'ok';
    if (cur !== conW[k]) {   
      var cd = decode(cur, k), md = mine == null ? null : decode(mine);
      if (cd.ok && md && md.ok && (Number(cd.p._saveSeq) || 0) > (Number(md.p._saveSeq) || 0)) { lastW[k] = cur; return 'ok'; }
      if (cd.ok && !md) { lastW[k] = cur; return 'ok'; }
    }
    try { if (mine == null) oRemove.call(LS, k); else oSet.call(LS, k, mine); } catch (e) { note(e); return 'ok'; }
    delete conW[k];
    return 'reverted';
  }

  
  
  
  
  var conW = {};
  
  var CONW = 'fb5_saveshadow_conw_v1';
  function readConW() { try { var o = JSON.parse(oGet.call(LS, CONW) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
  function markConW(k, v) { try { var o = readConW(), a = Array.isArray(o[k]) ? o[k] : []; a.push(vfp(v)); o[k] = a.slice(-5); oSet.call(LS, CONW, JSON.stringify(o)); } catch (e) {} }
  var fromConsole = function (k) {
    try { if (!SLOT.test(k) || typeof W.__afkAcGate !== 'function' || !W.__afkAcGate()) return false; } catch (e) { return false; }
    try { if (W.__afkAcNoteTamper) W.__afkAcNoteTamper('lsWrite', k); } catch (e) {}
    return true;
  };
  
  var BLOCK_KEYS = /^(lineage_character_souls_v1|afk_evo_used_v1|lineage_idle_warehouse(?:_classic)?(?:_rm)?|fb5_pet_roster(?:_classic)?(?:_rm)?)$/;
  var consoleBlock = function (k) {
    try { if (!BLOCK_KEYS.test(k) || typeof W.__afkAcGate !== 'function' || !W.__afkAcGate()) return false; } catch (e) { return false; }
    try { if (W.__afkAcNoteTamper) W.__afkAcNoteTamper('lsWrite', k); } catch (e) {}
    try { console.warn('\u70b8\u96de\u52c7\u8005'); } catch (e) {}
    return true;
  };

  
  proto.setItem = function (k, v) {
    if (this !== LS) return oSet.apply(this, arguments);
    k = String(k);
    if (k === IDX) return;                          
    if (fromConsole(k)) { var rc = oSet.apply(this, arguments); conW[k] = String(v); markConW(k, String(v)); return rc; }
    if (consoleBlock(k)) return;
    var r = oSet.apply(this, arguments);            
    if (SLOT.test(k)) { lastW[k] = String(v); delete conW[k]; }
    if (WATCH.test(k)) { try { bump(k, String(v)); } catch (e) { note(e); } }
    return r;
  };
  proto.removeItem = function (k) {
    if (this !== LS) return oRemove.apply(this, arguments);
    k = String(k);
    if (k === IDX) return;
    var had = WATCH.test(k) && oGet.call(LS, k) != null;
    var r = oRemove.apply(this, arguments);
    if (SLOT.test(k)) lastW[k] = null;
    if (had) { try { bump(k, null); } catch (e) { note(e); } }
    return r;
  };
  proto.clear = function () {
    if (this !== LS) return oClear.apply(this, arguments);
    var idx = readIdx();
    var r = oClear.apply(this, arguments);
    
    try {
      var nidx = {};
      Object.keys(idx).forEach(function (k) { if (WATCH.test(k)) { nidx[k] = (Number(idx[k]) || 0) + 1; nidx['#' + k] = 'x'; } });
      if (Object.keys(nidx).length && writeIdx(nidx)) Object.keys(nidx).forEach(function (k) { if (k.charAt(0) !== '#') putShadow(k, nidx[k], null); });
    } catch (e) { note(e); }
    return r;
  };

  
  function decode(raw, key) {
    
    if (raw == null) return { ok: false, why: 'missing' };
    try {
      var s = raw;
      if (s.slice(0, 4) === 'LZ1:') {
        if (typeof LZString === 'undefined') return { ok: false, why: 'nolz', soft: true };
        s = (key && typeof _lzGet === 'function' && oGet.call(LS, key) === raw) ? _lzGet(key) : LZString.decompressFromUTF16(s.slice(4));   
        if (s == null || s === '') return { ok: false, why: '\u89e3\u58d3\u5931\u6557' };
      }
      if (typeof _saveUnwrap !== 'function') return { ok: false, why: 'nocodec', soft: true };
      var u = _saveUnwrap(s);
      if (u.signed && !u.ok) return { ok: false, why: '\u7c3d\u7ae0\u4e0d\u7b26' };
      var d = JSON.parse(u.payload);
      if (!d || !d.p || !d.p.cls) return { ok: false, why: '\u5167\u5bb9\u4e0d\u5b8c\u6574' };
      return { ok: true, p: d.p };
    } catch (e) { return { ok: false, why: '\u5167\u5bb9\u640d\u58de' }; }
  }
  function fp(p) { try { return typeof _roleFingerprint === 'function' ? _roleFingerprint(p) : String(p.enSeed || '') + '|' + (p._roleEpoch || ''); } catch (e) { return ''; } }

  
  var goodPending = {}, goodTimer = 0, goodLast = {};
  function queueGood(slot, v) {
    goodPending[slot] = v;
    if (goodTimer) return;
    goodTimer = setTimeout(flushGood, 4000);
  }
  function flushGood() {
    goodTimer = 0;
    var slots = Object.keys(goodPending); if (!slots.length) return;
    var idle = W.requestIdleCallback || function (f) { return setTimeout(f, 50); };
    idle(function () {
      slots.forEach(function (sl) {
        var v = goodPending[sl]; delete goodPending[sl];
        var now = Date.now();
        if (goodLast[sl] && now - goodLast[sl] < GOOD_A) return;
        tx('good', 'readonly', function (s) { return { __r: s.get(sl + '|a') }; }).then(function (a) {
          if (a && now - a.ts < GOOD_A) { goodLast[sl] = a.ts; return; }
          var d = decode(v); if (!d.ok) return;   
          var rec = { slot: Number(sl), ts: now, raw: v, seq: Number(d.p._saveSeq) || 0, fp: fp(d.p), lv: d.p.lv || 1, name: d.p.name || '', rebirth: d.p.rebirth || 0, wh: Number(d.p.afkWhPut) || 0 };
          goodLast[sl] = now;
          return tx('good', 'readwrite', function (s) {
            if (a) {
              var gb = s.get(sl + '|b');
              gb.onsuccess = function () { var b = gb.result; if (!b || a.ts - b.ts >= GOOD_B || b.fp !== a.fp) s.put(a, sl + '|b'); };
            }
            s.put(rec, sl + '|a');
          });
        }).catch(note);
      });
    });
  }

  
  var TOAST_KEY = 'fb5_saveshadow_msg';
  function toast(html) {
    try {
      var el = document.createElement('div');
      el.setAttribute('role', 'status');
      el.style.cssText = 'position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147483000;max-width:92vw;background:rgba(15,23,42,.96);color:#e2e8f0;border:1px solid #f59e0b;border-radius:8px;padding:10px 14px;font-size:14px;line-height:1.5;box-shadow:0 6px 24px rgba(0,0,0,.5)';
      el.innerHTML = html;
      var close = function () { if (el.parentNode) el.parentNode.removeChild(el); };
      el.onclick = close; setTimeout(close, 15000);
      (document.body || document.documentElement).appendChild(el);
    } catch (e) {}
  }
  function showPendingToast() {
    var m = null; try { m = sessionStorage.getItem(TOAST_KEY); sessionStorage.removeItem(TOAST_KEY); } catch (e) {}
    if (m) toast(m);
  }

  var tampered = [], TAMPER_LOG = 'fb5_save_tamper_v1';
  
  function reconcile() {
    return getAll('m').then(function (shadow) {
      var idx = readIdx(), fixed = [], idxChanged = false, suspects = []; tampered = [];
      Object.keys(shadow).forEach(function (k) {
        if (!WATCH.test(k)) return;
        var rec = shadow[k], lc = Number(idx[k]) || 0, mc = Number(rec && rec.c) || 0;
        var cur = oGet.call(LS, k), f = idx['#' + k];
        if (f && vfp(cur) !== f && cur !== rec.v) {
          
          if (SLOT.test(k) && rec.v != null && !decode(rec.v, null).ok && !decode(rec.v, null).soft) return;
          suspects.push({ k: k, rec: rec, lc: lc, mc: mc, cur: cur, f: f });   
          return;
        }
        if (mc < lc) return;                                    
        if (mc === lc) {
          
          
          if (cur === rec.v) return;
          if (SLOT.test(k) && rec.v != null && !decode(rec.v, null).ok && !decode(rec.v, null).soft) return;   
          suspects.push({ k: k, rec: rec, lc: lc, mc: mc, cur: cur, f: f });
          return;
        }
        if (cur === rec.v) { idx[k] = mc; idx['#' + k] = vfp(cur); idxChanged = true; return; }   
        try {
          if (rec.v == null) oRemove.call(LS, k); else oSet.call(LS, k, rec.v);
          idx[k] = mc; idx['#' + k] = vfp(rec.v); idxChanged = true; fixed.push(k);
        } catch (e) { note(e); }
      });
      
      Object.keys(idx).forEach(function (k) {
        if (!WATCH.test(k)) return;   
        var rec = shadow[k];
        if (!rec || (Number(rec.c) || 0) < (Number(idx[k]) || 0)) putShadow(k, Number(idx[k]) || 0, oGet.call(LS, k));
      });
      if (idxChanged) writeIdx(idx);
      if (!suspects.length) return finish();
      return judge(suspects, fixed).then(finish);
      function finish() {
      stat.restored = fixed; stat.tampered = tampered.slice();
      if (tampered.length) {
        try { var L = JSON.parse(oGet.call(LS, TAMPER_LOG) || '[]'); if (!Array.isArray(L)) L = []; L.unshift({ t: Date.now(), keys: tampered.slice(0, 20) }); oSet.call(LS, TAMPER_LOG, JSON.stringify(L.slice(0, 20))); } catch (e) {}
      }
      return fixed;
      }
    });
  }

  
  
  
  
  
  
  
  var LOWVAL = /^lineage_idle_(?:card|equip|misc|relic)dex(?:_classic)?$|^lineage_idle_autosell_global_v1$/;
  function codecReady() { return typeof _saveUnwrap === 'function' && typeof LZString !== 'undefined'; }
  function waitCodec() {
    return new Promise(function (res) {
      var t0 = Date.now();
      (function poll() { if (codecReady() || Date.now() - t0 > 20000) res(codecReady()); else setTimeout(poll, 150); })();
    });
  }
  function judge(list, fixed) {
    return waitCodec().then(function (ok) {
      var idx = readIdx(), con = readConW();
      list.forEach(function (x) {
        var k = x.k, rec = x.rec, cur = oGet.call(LS, k);
        if (cur !== x.cur) return;                                           
        var nc = Math.max(x.lc, x.mc, Number(idx[k]) || 0) + 1, fpCur = vfp(cur);
        var isCon = !!(con[k] && con[k].indexOf(fpCur) >= 0);
        var adopt = function () { idx[k] = nc; idx['#' + k] = fpCur; putShadow(k, nc, cur); stat.adopted = (stat.adopted || []).concat(k); };
        var restore = function (isTamper) {
          try {
            if (rec.v == null) oRemove.call(LS, k); else oSet.call(LS, k, rec.v);
            idx[k] = nc; idx['#' + k] = vfp(rec.v); putShadow(k, nc, rec.v);
            fixed.push(k); if (isTamper) tampered.push(k);
          } catch (e) { note(e); }
        };
        if (isCon) { restore(true); return; }
        var good = LOWVAL.test(k) || (ok && signedOk(cur));
        if (SLOT.test(k) && rec.v != null && ok) {   
          var dc = decode(cur, null), dr = decode(rec.v, null);
          if (dc.ok && dr.ok) {
            if ((Number(dr.p._saveSeq) || 0) > (Number(dc.p._saveSeq) || 0)) { restore(false); stat.halfWrite = (stat.halfWrite || []).concat(k); return; }   
            if (good) { adopt(); return; }
          }
        }
        if (!good) { restore(true); return; }                                 
        if (!SLOT.test(k) && x.f && rec.v !== undefined && vfp(rec.v) === x.f) { restore(false); stat.halfWrite = (stat.halfWrite || []).concat(k); return; }   
        adopt();
      });
      writeIdx(idx);
    });
  }

  
  function ledgerOk(p) {
    try { var L = W.__afkReloadLedger; if (!L) return true; return (Number(p.afkWhPut) || 0) >= L.wh(p); } catch (e) { return true; }
  }
  function scanBroken() {
    var max = (typeof SAVE_SLOT_MAX === 'number' ? SAVE_SLOT_MAX : 16), bad = [];
    var idle = W.requestIdleCallback ? function (f) { W.requestIdleCallback(f, { timeout: 1500 }); } : function (f) { setTimeout(f, 30); };
    var n = 0;
    return new Promise(function (resolve) {
      var step = function () {   
        while (++n <= max) {
          var raw = oGet.call(LS, 'lineage_idle_save_' + n);
          if (raw == null) continue;
          var d = decode(raw, 'lineage_idle_save_' + n);
          if (!d.ok && !d.soft) bad.push({ slot: n, why: d.why, raw: raw });
          idle(step); return;
        }
        resolve();
      };
      idle(step);
    }).then(function () {
    stat.broken = bad.map(function (b) { return { slot: b.slot, why: b.why }; });
    if (!bad.length) return;
    return getAll('good').then(function (good) {
      var chain = Promise.resolve();
      bad.forEach(function (b) {
        chain = chain.then(function () {
          
          return tx('bad', 'readwrite', function (s) {
            s.put({ slot: b.slot, ts: Date.now(), why: b.why, raw: b.raw }, b.slot + '|' + Date.now());
            var ks = s.getAllKeys();
            ks.onsuccess = function () { ks.result.filter(function (k) { return String(k).split('|')[0] === String(b.slot); }).sort().slice(0, -3).forEach(function (k) { s.delete(k); }); };
          }).catch(note).then(function () {
            var cands = [good[b.slot + '|a'], good[b.slot + '|b']].filter(function (g) { return g && decode(g.raw).ok; });
            var pick = null, blocked = false;
            for (var i = 0; i < cands.length; i++) { var p = decode(cands[i].raw).p; if (ledgerOk(p)) { pick = cands[i]; break; } blocked = true; }
            if (!pick) {
              toast('\u26a0 \u5b58\u6a94 ' + b.slot + ' \u8b80\u4e0d\u51fa\u4f86\uff08' + b.why + '\uff09' + (blocked ? '\uff0c\u81ea\u52d5\u5099\u4efd\u4e4b\u5f8c\u6709\u5b58\u904e\u5009\u5eab\uff0c\u4e0d\u80fd\u7528\u81ea\u52d5\u5099\u4efd\u9084\u539f\u3002' : '\uff0c\u4e5f\u6c92\u6709\u53ef\u7528\u7684\u81ea\u52d5\u5099\u4efd\u3002') + '\u8acb\u7528\u5148\u524d\u300c\u532f\u51fa\u9032\u5ea6\u300d\u7684\u6a94\u6848\u532f\u5165\u9084\u539f\u3002');
              return;
            }
            var when = new Date(pick.ts), hh = ('0' + when.getHours()).slice(-2), mm = ('0' + when.getMinutes()).slice(-2);
            var msg = '\u5b58\u6a94 ' + b.slot + ' \u8b80\u4e0d\u51fa\u4f86\uff08' + b.why + '\uff09\u3002\n\n\u627e\u5230\u9019\u500b\u89d2\u8272\u7684\u81ea\u52d5\u5099\u4efd\uff1a\n' + (pick.name || '\u672a\u547d\u540d') + '\u3000Lv.' + pick.lv + '\uff08' + (when.getMonth() + 1) + '/' + when.getDate() + ' ' + hh + ':' + mm + ' \u5b58\u7684\uff09\n\n\u8981\u7528\u9019\u4efd\u81ea\u52d5\u5099\u4efd\u9084\u539f\u55ce\uff1f\n\uff08\u8b80\u4e0d\u51fa\u4f86\u7684\u539f\u6a94\u6703\u53e6\u5916\u6536\u8457\uff0c\u4e0d\u6703\u522a\u6389\uff09';
            var yes = false; try { yes = W.confirm(msg); } catch (e) {}
            if (!yes) return;
            if (oGet.call(LS, 'lineage_idle_save_' + b.slot) !== b.raw) { toast('\u5b58\u6a94 ' + b.slot + ' \u5728\u9019\u6bb5\u671f\u9593\u88ab\u6539\u904e\uff0c\u6c92\u6709\u9084\u539f\u3002'); return; }
            try {
              var put = pick.raw;
              if (put.slice(0, 4) !== 'LZ1:' && typeof LZString !== 'undefined') { try { put = 'LZ1:' + LZString.compressToUTF16(put); } catch (e) { put = pick.raw; } }
              if (typeof _lzSetStoredRaw === 'function') { if (_lzSetStoredRaw('lineage_idle_save_' + b.slot, put) === false) throw Error('\u5132\u5b58\u7a7a\u9593\u4e0d\u8db3'); }
              else LS.setItem('lineage_idle_save_' + b.slot, put);
              try { if (W.__afkReloadLedger) W.__afkReloadLedger.bump(decode(pick.raw).p); } catch (e) {}
              stat.restored.push('lineage_idle_save_' + b.slot + '(\u5099\u4efd)');
              try { sessionStorage.setItem(TOAST_KEY, '\u2705 \u5b58\u6a94 ' + b.slot + ' \u5df2\u7528 ' + hh + ':' + mm + ' \u7684\u81ea\u52d5\u5099\u4efd\u9084\u539f\u3002'); } catch (e) {}
              needReload = true;
            } catch (e) { note(e); toast('\u26a0 \u9084\u539f\u5931\u6557\uff1a' + (e && e.message || e)); }
          });
        });
      });
      return chain;
    });
    }).catch(note);
  }

  var needReload = false, ready = false, waiters = [];
  var RELOAD_GUARD = 'fb5_saveshadow_reloaded';
  function done() { ready = true; waiters.splice(0).forEach(function (f) { try { f(); } catch (e) {} }); }
  function reloadOnce(msg) {
    var again = false; try { again = sessionStorage.getItem(RELOAD_GUARD) === '1'; } catch (e) {}
    if (again) { toast(msg); return false; }
    try { sessionStorage.setItem(RELOAD_GUARD, '1'); if (!sessionStorage.getItem(TOAST_KEY)) sessionStorage.setItem(TOAST_KEY, msg); } catch (e) {}
    try { W.__fb5ShadowReloading = true; location.reload(); } catch (e) {}
    return true;
  }

  
  var p1 = reconcile().then(function (fixed) {
    if (fixed.length && tampered.length) {
      if (reloadOnce('\u26a0 \u5075\u6e2c\u5230\u5b58\u6a94\u8cc7\u6599\u5728\u904a\u6232\u5916\u88ab\u76f4\u63a5\u4fee\u6539\u904e\uff0c\u5df2\u6539\u56de\u904a\u6232\u6700\u5f8c\u5b58\u4e0b\u7684\u5167\u5bb9\u3002')) return 'reload';
    } else if (fixed.length) {
      var n = fixed.filter(function (k) { return SLOT.test(k); }).length;
      if (reloadOnce('\u2705 \u5075\u6e2c\u5230\u700f\u89bd\u5668\u4e0a\u6b21\u6c92\u6709\u6b63\u5e38\u5b58\u5b8c\uff08\u7576\u6389\u3001\u88ab\u7cfb\u7d71\u95dc\u6389\u6216\u65b7\u96fb\uff09\uff0c\u5df2\u5f9e\u5099\u4efd\u88dc\u56de\u6700\u65b0\u9032\u5ea6' + (n ? '\uff08' + n + ' \u500b\u89d2\u8272\u5b58\u6a94\uff09' : '') + '\u3002')) return 'reload';
    }
  }).catch(function (e) { note(e); });
  p1.then(function (r) {
    if (r === 'reload') return;
    try { sessionStorage.removeItem(RELOAD_GUARD); } catch (e) {}
    
    var go = function () {
      setTimeout(function () {
        scanBroken().then(function () {
          if (needReload && !(typeof player !== 'undefined' && player && player.cls)) reloadOnce('\u2705 \u5b58\u6a94\u5df2\u7528\u81ea\u52d5\u5099\u4efd\u9084\u539f\u3002');
          else if (needReload) toast('\u2705 \u5b58\u6a94\u5df2\u7528\u81ea\u52d5\u5099\u4efd\u9084\u539f\uff0c\u8acb\u91cd\u65b0\u6574\u7406\u9801\u9762\u518d\u9032\u904a\u6232\u3002');
        }).then(done, function (e) { note(e); done(); });
      }, 600);
    };
    if (document.readyState === 'complete') go(); else W.addEventListener('load', go, { once: true });
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showPendingToast, { once: true }); else showPendingToast();

  
  
  
  var pendEdit = {};
  
  function signedOk(v) {
    try {
      if (v == null || typeof _saveUnwrap !== 'function') return false;
      var t = String(v);
      if (t.slice(0, 4) === 'LZ1:') { if (typeof LZString === 'undefined') return false; t = LZString.decompressFromUTF16(t.slice(4)); if (!t) return false; }
      var u = _saveUnwrap(t);
      return !!(u && u.signed && u.ok);
    } catch (x) { return false; }
  }
  var parseIdx = function (v) { try { var o = JSON.parse(v || '{}'); return o && typeof o === 'object' ? o : {}; } catch (x) { return {}; } };
  W.addEventListener('storage', function (e) {
    try {
      if (e.storageArea !== LS) return;
      if (e.key === IDX) {   
        var a = parseIdx(e.oldValue), b = parseIdx(e.newValue);
        
        Object.keys(pendEdit).forEach(function (k) { var r = pendEdit[k]; if ((Number(a[k]) || 0) !== (Number(b[k]) || 0) || (b['#' + k] && b['#' + k] === vfp(r.newV))) r.ok = true; });
        return;
      }
      if (e.key == null) { reconcile().then(function (f) { if (f && f.length) reloadOnce('\u26a0 \u5075\u6e2c\u5230\u5b58\u6a94\u8cc7\u6599\u5728\u904a\u6232\u5916\u88ab\u6e05\u9664\uff0c\u5df2\u5f9e\u5099\u4efd\u88dc\u56de\u3002'); }).catch(note); return; }
      if (!WATCH.test(e.key)) return;
      var k = e.key, rec = { oldV: e.oldValue, newV: e.newValue, ok: false };
      if (pendEdit[k]) rec.oldV = pendEdit[k].oldV;   
      pendEdit[k] = rec;
      setTimeout(function () {
        if (pendEdit[k] !== rec) return;
        delete pendEdit[k];
        if (rec.ok) return;                                       
        if (oGet.call(LS, k) !== rec.newV) return;                
        try { var ix = readIdx(); if (ix['#' + k] && ix['#' + k] === vfp(rec.newV)) return; } catch (x) {}   
        if (signedOk(rec.newV)) { try { bump(k, rec.newV); } catch (x) { note(x); } oldTabHint(); return; }   
        try {
          if (rec.oldV == null) oRemove.call(LS, k); else oSet.call(LS, k, rec.oldV);
          try { bump(k, rec.oldV); } catch (x) {}               
          try { var L = JSON.parse(oGet.call(LS, TAMPER_LOG) || '[]'); if (!Array.isArray(L)) L = []; L.unshift({ t: Date.now(), keys: [k], live: 1 }); oSet.call(LS, TAMPER_LOG, JSON.stringify(L.slice(0, 20))); } catch (x) {}
          (stat.tampered = stat.tampered || []).push(k);
          toast('\u26a0 \u5075\u6e2c\u5230\u5b58\u6a94\u8cc7\u6599\u5728\u904a\u6232\u5916\u88ab\u76f4\u63a5\u4fee\u6539\uff08' + k + '\uff09\uff0c\u5df2\u6539\u56de\u539f\u672c\u7684\u5167\u5bb9\u3002');
        } catch (x) { note(x); }
      }, 400);
    } catch (x) { note(x); }
  });

  
  
  
  
  var TABV = 'fb5_tab_ver_v1', TAB_TTL = 5 * 60000, HINT_GAP = 30 * 60000;
  var tabId = 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), myVer = null, hintAt = 0;
  function oldTabHint() {
    var now = Date.now(); if (now - hintAt < HINT_GAP) return; hintAt = now;
    stat.oldTab = (stat.oldTab || 0) + 1;
    toast('\ud83d\udd04 \u5075\u6e2c\u5230\u4f60\u9084\u958b\u8457\u5225\u7684\u904a\u6232\u5206\u9801\u6216\u8996\u7a97\uff0c\u800c\u4e14\u90a3\u908a\u9084\u662f<b>\u820a\u7248</b>\u3002\u8acb\u628a\u5176\u4ed6\u904a\u6232\u5206\u9801<b>\u91cd\u65b0\u6574\u7406</b>\u4e00\u6b21\uff08\u6216\u95dc\u6389\uff09\uff0c\u5169\u908a\u7684\u5b58\u6a94\u624d\u4e0d\u6703\u4e92\u76f8\u6253\u67b6\u3002<br><small>\uff08\u9ede\u4e00\u4e0b\u95dc\u9589\uff09</small>');
  }
  function readTabs() { try { var o = JSON.parse(oGet.call(LS, TABV) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
  function beat() {
    if (!myVer) return;
    try {
      var o = readTabs(), now = Date.now(), older = false, newer = false;
      Object.keys(o).forEach(function (id) {
        var r = o[id];
        if (!r || typeof r.t !== 'number' || now - r.t > TAB_TTL) { delete o[id]; return; }
        if (id === tabId || !r.b || r.c === myVer.c) return;
        if (String(r.b) < myVer.b) older = true; else if (String(r.b) > myVer.b) newer = true;
      });
      o[tabId] = { c: myVer.c, b: myVer.b, t: now };
      oSet.call(LS, TABV, JSON.stringify(o));
      if (older) oldTabHint();
      if (newer) { try { if (W.AFK_UPDATE && W.AFK_UPDATE.check) W.AFK_UPDATE.check(); } catch (e) {} }
    } catch (e) {}
  }
  try {
    var startBeat = function () {
      if (typeof fetch !== 'function') return;
      fetch('version.json?tv=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (!j || !j.code || !(j.buildAt || j.build)) return;
        myVer = { c: String(j.code), b: String(j.buildAt || j.build) };
        beat(); setInterval(beat, 60000);
        document.addEventListener('visibilitychange', function () { if (!document.hidden) beat(); });
      }).catch(function () {});
    };
    W.addEventListener('pagehide', function () { try { var o = readTabs(); if (o[tabId]) { delete o[tabId]; oSet.call(LS, TABV, JSON.stringify(o)); } } catch (e) {} });
    setTimeout(startBeat, 5000);
  } catch (e) {}

  W.__afkSaveShadow = {
    checkSlot: checkSlot,
    status: function () { return JSON.parse(JSON.stringify(stat)); },
    ready: function () { return ready; },
    whenReady: function (f) { if (ready) f(); else waiters.push(f); },
    idx: readIdx,
    shadow: function () { return getAll('m'); },
    good: function () { return getAll('good').then(function (g) { var o = {}; Object.keys(g).forEach(function (k) { var r = g[k]; o[k] = { ts: r.ts, lv: r.lv, name: r.name, seq: r.seq, bytes: r.raw.length }; }); return o; }); },
    bad: function () { return getAll('bad'); },
    _flushGood: flushGood,
    _beat: beat, _tabs: readTabs,
    _goodLast: goodLast
  };
})();
