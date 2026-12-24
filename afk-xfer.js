

(function () {
  'use strict';
  var API = 'https://re-save-transfer.manuialeaso.workers.dev', SITE = 'https://manuialeaso-re.github.io/', MAX = 8 * 1024 * 1024, ID = 'xfer', LIVE = true;
  var T = window.AFK_TOGGLES;
  if (T && T.register) T.register({ id: ID, parent: 'fullsave', name: '\u8f49\u79fb\u78bc', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', def: true, desc: '\u7528 6 \u4f4d\u6578\u5b57\u6216 QR \u78bc\uff0c\u628a\u6574\u53f0\u7684\u9032\u5ea6\u642c\u5230\u53e6\u4e00\u53f0\u88dd\u7f6e' });
  function on() { try { return !T || T.enabled(ID); } catch (e) { return true; } }
  function can() { return LIVE && on() && location.href.indexOf(SITE) === 0 && typeof fetch === 'function' && window.crypto && crypto.subtle && typeof CompressionStream === 'function' && typeof DecompressionStream === 'function' && !!window.AFK_FULLSAVE; }

  
  function b64(u) { var s = ''; for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64(s) { var t = atob(s.replace(/-/g, '+').replace(/_/g, '/')), u = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u; }
  function hexBytes(h) { var u = new Uint8Array(h.length / 2); for (var i = 0; i < u.length; i++) u[i] = parseInt(h.substr(i * 2, 2), 16); return u; }
  function toHex(u) { return Array.from(u, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  function pipe(data, st) { return new Response(new Blob([data]).stream().pipeThrough(st)).arrayBuffer(); }
  function call(path, opt) {
    var ac = new AbortController(), t = setTimeout(function () { ac.abort(); }, 90000);
    return fetch(API + path, Object.assign({ method: 'POST', cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: ac.signal }, opt)).catch(function () {
      throw new Error('\u9023\u4e0d\u4e0a\u8f49\u79fb\u670d\u52d9\uff0c\u8acb\u78ba\u8a8d\u7db2\u8def\u5f8c\u518d\u8a66\uff0c\u6216\u6539\u7528\u300c\u532f\u51fa\u5099\u4efd\u300d\u3002');
    }).then(function (r) {
      if (r.ok) return path === '/put' ? r.json() : r.arrayBuffer().then(function (b) { return { buf: b, k: r.headers.get('x-key') }; });
      return r.json().catch(function () { return {}; }).then(function (d) { throw new Error(d.error || '\u8f49\u79fb\u670d\u52d9\u66ab\u6642\u4e0d\u80fd\u7528\uff0c\u8acb\u7a0d\u5f8c\u518d\u8a66\u3002'); });
    }).finally(function () { clearTimeout(t); });
  }
  function upload() {
    var raw = crypto.getRandomValues(new Uint8Array(32)), iv = crypto.getRandomValues(new Uint8Array(12));
    return pipe(new TextEncoder().encode(JSON.stringify(AFK_FULLSAVE.build())), new CompressionStream('gzip')).then(function (z) {
      return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt']).then(function (k) { return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, z); });
    }).then(function (enc) {
      if (enc.byteLength + 12 > MAX) throw new Error('\u5b58\u6a94\u592a\u5927\uff0c\u8acb\u6539\u7528\u300c\u532f\u51fa\u5099\u4efd\u300d\u3002');
      return call('/put', { headers: { 'content-type': 'application/octet-stream', 'x-key': b64(raw) }, body: new Blob([iv, enc]) });
    }).then(function (d) { return { code: d.code, exp: Date.now() + 600000, url: SITE + '#x=' + b64(hexBytes(d.id)) + '.' + b64(raw) }; });
  }
  
  var got = {};
  function download(what, key) {
    var id = what.code || what.id;
    if (got[id]) return Promise.resolve(got[id]);
    return call('/take', { headers: { 'content-type': 'text/plain' }, body: JSON.stringify(what) }).then(function (r) {
      var u = new Uint8Array(r.buf);
      return crypto.subtle.importKey('raw', unb64(key || r.k || ''), 'AES-GCM', false, ['decrypt']).then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.subarray(0, 12) }, k, u.subarray(12)); })
        .then(function (z) { return pipe(z, new DecompressionStream('gzip')); }).then(function (b) { return got[id] = new TextDecoder().decode(b); })
        .catch(function (e) { console.warn('[xfer]', e); throw new Error('\u6536\u5230\u7684\u5b58\u6a94\u4e0d\u5b8c\u6574\uff0c\u8acb\u5728\u820a\u88dd\u7f6e\u91cd\u65b0\u7522\u751f\u3002'); });
    });
  }
  function restore(text) { var v = AFK_FULLSAVE.validate(text); if (!v.ok) throw new Error(v.err); AFK_FULLSAVE.note(''); AFK_FULLSAVE.confirm(v); }

  
  function qr(text) {
    var N = 41, data = new TextEncoder().encode(text); if (data.length > 106) throw new Error('QR \u592a\u9577');
    var bits = []; function put(v, n) { for (var i = n - 1; i >= 0; i--) bits.push(v >> i & 1); }
    put(4, 4); put(data.length, 8); data.forEach(function (b) { put(b, 8); }); put(0, Math.min(4, 864 - bits.length)); while (bits.length % 8) bits.push(0);
    var cw = []; for (var i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (var p = 0; cw.length < 108; p++) cw.push(p % 2 ? 17 : 236);
    var ex = [], lg = []; for (var x = 1, j = 0; j < 255; j++) { ex[j] = x; lg[x] = j; x <<= 1; if (x > 255) x ^= 285; } function mul(a, b) { return a && b ? ex[(lg[a] + lg[b]) % 255] : 0; }
    var gen = [1]; for (var d = 0; d < 16; d++) { var g = gen.concat(0); for (var q = 0; q < gen.length; q++) g[q + 1] ^= mul(gen[q], ex[d]); gen = g; }
    var B = [0, 1, 2, 3].map(function (b) { return cw.slice(b * 27, b * 27 + 27); }), E = B.map(function (b) { var r = b.concat(new Array(16).fill(0)); for (var i = 0; i < 27; i++) { var c = r[i]; if (c) for (var k = 0; k < 17; k++) r[i + k] ^= mul(gen[k], c); } return r.slice(27); });
    var out = []; for (i = 0; i < 27; i++) B.forEach(function (b) { out.push(b[i]); }); for (i = 0; i < 16; i++) E.forEach(function (b) { out.push(b[i]); });
    var M = [], F = []; for (i = 0; i < N; i++) { M.push(new Array(N).fill(0)); F.push(new Array(N).fill(0)); } function set(r, c, v) { if (r >= 0 && c >= 0 && r < N && c < N) { M[r][c] = v ? 1 : 0; F[r][c] = 1; } }
    [[3, 3], [3, N - 4], [N - 4, 3]].forEach(function (o) { for (var r = -4; r <= 4; r++) for (var c = -4; c <= 4; c++) { var m = Math.max(Math.abs(r), Math.abs(c)); set(o[0] + r, o[1] + c, m !== 2 && m !== 4); } });
    for (i = 8; i < N - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    for (var r = -2; r <= 2; r++) for (var c = -2; c <= 2; c++) set(34 + r, 34 + c, Math.max(Math.abs(r), Math.abs(c)) !== 1);
    function fmt(mask) { var v = mask, e = v; for (var i = 0; i < 10; i++) e = e << 1 ^ (e >> 9) * 1335; var f = (v << 10 | e) ^ 21522, b = function (i) { return f >> i & 1; };
      for (i = 0; i < 6; i++) set(i, 8, b(i)); set(7, 8, b(6)); set(8, 8, b(7)); set(8, 7, b(8)); for (i = 9; i < 15; i++) set(8, 14 - i, b(i)); for (i = 0; i < 8; i++) set(8, N - 1 - i, b(i)); for (i = 8; i < 15; i++) set(N - 15 + i, 8, b(i)); set(N - 8, 8, 1); }
    fmt(0); var n = 0; for (var right = N - 1; right > 0; right -= 2) { if (right === 6) right = 5; for (var v = 0; v < N; v++) for (var h = 0; h < 2; h++) { var cc = right - h, rr = (right + 1 & 2) === 0 ? N - 1 - v : v; if (!F[rr][cc]) { M[rr][cc] = n < 1376 ? out[n >> 3] >> 7 - (n & 7) & 1 : 0; n++; } } }
    var R = [function (r, c) { return (r + c) % 2; }, function (r) { return r % 2; }, function (r, c) { return c % 3; }, function (r, c) { return (r + c) % 3; }, function (r, c) { return ((r >> 1) + Math.floor(c / 3)) % 2; }, function (r, c) { return r * c % 2 + r * c % 3; }, function (r, c) { return (r * c % 2 + r * c % 3) % 2; }, function (r, c) { return ((r + c) % 2 + r * c % 3) % 2; }];
    function flip(k) { for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (!F[r][c] && R[k](r, c) === 0) M[r][c] ^= 1; }
    function score() { var s = 0, dark = 0; for (var r = 0; r < N; r++) for (var c = 0, a = 0, b = 0; c < N; c++) { dark += M[r][c]; a = c && M[r][c] === M[r][c - 1] ? a + 1 : 1; b = c && M[c][r] === M[c - 1][r] ? b + 1 : 1; s += (a === 5 ? 3 : a > 5 ? 1 : 0) + (b === 5 ? 3 : b > 5 ? 1 : 0); if (r && c && M[r][c] === M[r - 1][c] && M[r][c] === M[r][c - 1] && M[r][c] === M[r - 1][c - 1]) s += 3; } return s + Math.floor(Math.abs(dark / N / N - .5) * 20) * 10; }
    var best = 0, low = 1e9; for (var k = 0; k < 8; k++) { flip(k); fmt(k); var sc = score(); if (sc < low) { low = sc; best = k; } flip(k); } flip(best); fmt(best); return M;
  }
  function drawQR(cv, text) { var M = qr(text), S = 8, Q = 4, W = (M.length + Q * 2) * S, g = cv.getContext('2d'); cv.width = cv.height = W; g.fillStyle = '#fff'; g.fillRect(0, 0, W, W); g.fillStyle = '#000'; M.forEach(function (r, y) { r.forEach(function (v, x) { if (v) g.fillRect((x + Q) * S, (y + Q) * S, S, S); }); }); }

  
  var tick = 0;
  function mount(el) {
    if (!el || !can()) return;
    el.innerHTML = '<div class="fsv-sep">\u642c\u5230\u53e6\u4e00\u53f0\u88dd\u7f6e</div><button type="button" id="m-xf-make" class="fsv-b fsv-go" style="width:100%">\ud83d\udcf2 \u7522\u751f\u8f49\u79fb\u78bc</button>'
      + '<div id="m-xf-out" hidden style="margin-top:10px;text-align:center"><canvas id="m-xf-qr" role="img" aria-label="\u8f49\u79fb\u7528\u7684 QR \u78bc" style="width:min(236px,70vw);height:auto;display:block;margin:0 auto;border-radius:8px;image-rendering:pixelated"></canvas>'
      + '<div id="m-xf-code" class="fsv-code" style="margin-top:6px"></div><div id="m-xf-left" style="color:#94a3b8;font-size:12px"></div></div>'
      + '<div class="fsv-sep">\u5f9e\u53e6\u4e00\u53f0\u88dd\u7f6e\u642c\u904e\u4f86</div><div class="fsv-row"><input id="m-xf-in" class="fsv-input" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="6 \u4f4d\u6578\u5b57" aria-label="\u8f49\u79fb\u78bc"><button type="button" id="m-xf-get" class="fsv-b fsv-mini fsv-go">\u53d6\u56de</button></div>';
    var $ = function (s) { return el.querySelector(s); }, note = AFK_FULLSAVE.note, mk = $('#m-xf-make'), gt = $('#m-xf-get'), inp = $('#m-xf-in');
    mk.onclick = function () {
      mk.disabled = true; $('#m-xf-out').hidden = true; note('\u7522\u751f\u4e2d\u2026');
      upload().then(function (r) {
        drawQR($('#m-xf-qr'), r.url); $('#m-xf-code').textContent = r.code.slice(0, 3) + ' ' + r.code.slice(3); $('#m-xf-out').hidden = false; note(''); mk.textContent = '\ud83d\udcf2 \u91cd\u65b0\u7522\u751f'; clearInterval(tick);
        var draw = function () { if (!el.isConnected) { clearInterval(tick); return; } var s = Math.max(0, Math.ceil((r.exp - Date.now()) / 1000)); $('#m-xf-left').textContent = s ? '\u5728\u65b0\u88dd\u7f6e\u8f38\u5165\u6578\u5b57\u6216\u7528\u76f8\u6a5f\u6383\u78bc\uff0c\u7528\u904e\u5c31\u5931\u6548\u3002\u5269 ' + Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2) : ''; if (!s) { clearInterval(tick); $('#m-xf-out').hidden = true; note('\u8f49\u79fb\u78bc\u904e\u671f\u4e86\uff0c\u8acb\u91cd\u65b0\u7522\u751f\u3002', true); } };
        draw(); tick = setInterval(draw, 1000); $('#m-xf-out').scrollIntoView({ block: 'nearest' });
      }).catch(function (e) { note('\u274c ' + e.message, true); }).finally(function () { mk.disabled = false; });
    };
    gt.onclick = function () {
      var c = inp.value.replace(/[\uff10-\uff19]/g, function (x) { return String.fromCharCode(x.charCodeAt(0) - 65248); }).replace(/\D/g, ''); if (c.length !== 6) { note('\u8acb\u8f38\u5165 6 \u4f4d\u6578\u5b57\u3002', true); return; }
      gt.disabled = true; note('\u53d6\u56de\u4e2d\u2026'); download({ code: c }).then(restore).catch(function (e) { note('\u274c ' + e.message, true); }).finally(function () { gt.disabled = false; });
    };
    inp.onkeydown = function (e) { if (e.key === 'Enter') gt.click(); };
  }

  
  function fromLink() {
    var m = /^#x=([\w-]{22})\.([\w-]{43})$/.exec(location.hash); if (!m || !can()) return;
    history.replaceState(history.state, '', location.pathname + location.search);
    var n = 0, wait = setInterval(function () {
      if (++n > 240) { clearInterval(wait); return; }
      if (!(window.LineageSaveGate && window.AFK_UI && AFK_UI.confirm && document.getElementById('main-menu')) || document.getElementById('lineage-loading')) return;
      clearInterval(wait);
      AFK_UI.confirm({ title: '\ud83d\udcf2 \u6536\u5230\u53e6\u4e00\u53f0\u88dd\u7f6e\u7684\u5b58\u6a94', message: '\u8981\u642c\u5230\u9019\u53f0\u88dd\u7f6e\u55ce\uff1f', okText: '\u642c\u904e\u4f86', cancelText: '\u53d6\u6d88', onOk: function () {
        AFK_FULLSAVE.open(); AFK_FULLSAVE.note('\u53d6\u56de\u4e2d\u2026'); download({ id: toHex(unb64(m[1])) }, m[2]).then(restore).catch(function (e) { AFK_FULLSAVE.note('\u274c ' + e.message, true); });
      } });
    }, 250);
  }
  window.AFK_XFER = { mount: mount, qr: qr };
  if (document.readyState === 'complete') fromLink(); else window.addEventListener('load', fromLink);
  window.addEventListener('hashchange', function () { try { if (typeof state !== 'undefined' && state.running) return; } catch (e) {} fromLink(); });
})();
