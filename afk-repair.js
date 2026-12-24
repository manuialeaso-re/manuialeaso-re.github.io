

(function () {
  'use strict';
  var API = 'https://re-save-repair.manuialeaso.workers.dev', SITE = 'https://manuialeaso-re.github.io/', ID = 'repair', LIVE = false  , ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', T = window.AFK_TOGGLES;
  if (T && T.register) T.register({ id: ID, name: '\u9001\u4fee', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', def: true, desc: '\u9047\u5230\u554f\u984c\u6642\uff0c\u628a\u5b58\u6a94\u9001\u7d66\u7dad\u8b77\u8005\u67e5\u770b' });
  if (T && !T.enabled(ID)) return;
  if (!LIVE || location.href.indexOf(SITE) !== 0 || !window.crypto || !crypto.subtle || typeof CompressionStream !== 'function') return;

  function item(x) {
    try { return getItemFullName(x).replace(/<[^>]*>/g, ''); }
    catch (e) { var d = DB.items[x.id]; return (d ? d.n : x.id) + (x.en ? ' +' + x.en : '') + (x.cnt > 1 ? ' (' + x.cnt + ')' : ''); }
  }
  function view() {
    var v = { at: Date.now(), roles: [], wh: {}, money: {}, off: [], ua: navigator.userAgent, screen: innerWidth + '×' + innerHeight };
    var n = function (f) { try { return Number(f()) || 0; } catch (e) { return 0; } };
    for (var i = 1; i <= 16; i++) {
      if (localStorage.getItem('lineage_idle_save_' + i) == null) continue;
      var p = _roleReadSavePlayer(i); if (!p) { v.roles.push({ slot: i, bad: 1 }); continue; }
      var mk = 0; try { mk = LineageTrace.audit(p).count; } catch (e) {}
      v.roles.push({
        slot: i, name: p.name, cls: p.cls, lv: p.lv, rb: Math.floor(Number(p.rebirth) || 0), gold: p.gold, coin: p.huntCoin ? p.huntCoin.n : 0, saved: p._savedAt || 0,
        marks: mk, list: mk ? p.afkAc.tr.slice(-60) : [], inv: (p.inv || []).filter(Boolean).map(item),
        eq: Object.keys(p.eq || {}).filter(function (k) { return p.eq[k]; }).map(function (k) { return [k, item(p.eq[k])]; })
      });
    }
    Object.keys(localStorage).filter(function (k) { return /^lineage_idle_warehouse(_[a-z]+)*$/.test(k) && !/_(rm|bak)$/.test(k); }).forEach(function (k) {
      try { var w = JSON.parse(_lzGet(k)); v.wh[k.replace('lineage_idle_warehouse', '') || '\u4e00\u822c'] = { gold: w.gold || 0, items: (w.items || []).filter(Boolean).map(item) }; } catch (e) { v.wh[k] = { bad: 1 }; }
    });
    v.money = { \u9f8d\u947d: n(function () { return pandoraGetSharedDiamonds(); }), \u8840\u9f8d\u947d: n(function () { return __afkBloodAcct.get(); }) };
    try { v.off = T.list().filter(function (x) { return !T.enabled(x.id); }).map(function (x) { return x.name || x.id; }); } catch (e) {}
    return v;
  }
  function pick(n) { return Array.from(crypto.getRandomValues(new Uint8Array(n)), function (b) { return ABC[b & 31]; }).join(''); }
  function pack() {
    return (window.AFK_DAYLOG ? AFK_DAYLOG.read() : Promise.resolve([])).then(function (log) { return { v: 1, view: view(), log: log, pack: AFK_FULLSAVE.build() }; });
  }
  function send() {
    var secret = pick(10), iv = crypto.getRandomValues(new Uint8Array(12)), salt = crypto.getRandomValues(new Uint8Array(16)), z;
    try { if (typeof player !== 'undefined' && player && player.cls) saveGame(); } catch (e) {}
    return pack().then(function (d) {
      return new Response(new Blob([JSON.stringify(d)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();
    }).then(function (b) {
      z = b; return crypto.subtle.importKey('raw', new TextEncoder().encode(secret), 'PBKDF2', false, ['deriveKey']);
    }).then(function (k) {
      return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: 300000 }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
    }).then(function (k) { return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, z); }).then(function (c) {
      var ac = new AbortController(), t = setTimeout(function () { ac.abort(); }, 90000);
      return fetch(API + '/put', { method: 'POST', body: new Blob([salt, iv, c]), headers: { 'content-type': 'application/octet-stream' }, credentials: 'omit', referrerPolicy: 'no-referrer', signal: ac.signal })
        .catch(function () { throw Error('\u9023\u4e0d\u4e0a\u7dad\u4fee\u670d\u52d9\uff0c\u8acb\u78ba\u8a8d\u7db2\u8def\u5f8c\u518d\u8a66\u3002'); })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) throw Error(d.error || '\u73fe\u5728\u9001\u4e0d\u51fa\u53bb\uff0c\u8acb\u7a0d\u5f8c\u518d\u8a66\u3002'); return d.id + '-' + secret.slice(0, 5) + '-' + secret.slice(5); });
        }).finally(function () { clearTimeout(t); });
    });
  }
  var busy = false;
  function box(title, message, okText, onOk) { AFK_UI.confirm({ title: title, message: message, okText: okText, cancelText: '\u95dc\u9589', onOk: onOk || function () {} }); }
  function open() {
    if (busy || !window.AFK_FULLSAVE) return;
    AFK_UI.confirm({ title: '\ud83d\udd27 \u9001\u4fee', message: '\u6703\u628a\u9019\u53f0\u7684\u5b58\u6a94\u548c\u6700\u8fd1\u4e00\u5929\u7684\u7d00\u9304\u9001\u7d66\u7dad\u8b77\u8005\u67e5\u770b\uff0c\u8981\u9001\u51fa\u55ce\uff1f', okText: '\u9001\u51fa', cancelText: '\u53d6\u6d88', onOk: function () {
      busy = true; var b = document.getElementById('m-afk-nav-repair'); if (b) { b.disabled = true; b.textContent = '\u9001\u51fa\u4e2d\u2026'; }
      send().then(function (code) {
        box('\u2705 \u5df2\u9001\u51fa', '\u7dad\u4fee\u78bc\uff1a' + code + '\n\u8acb\u628a\u9019\u7d44\u78bc\u50b3\u7d66\u7dad\u8b77\u8005\uff0c7 \u5929\u5167\u6709\u6548\u3002', '\u8907\u88fd', function () { try { navigator.clipboard.writeText(code).catch(function () {}); } catch (e) {} });
      }).catch(function (e) { console.warn('[repair]', e); box('\u274c \u6c92\u6709\u9001\u51fa', e.message, '\u77e5\u9053\u4e86'); }).finally(function () { busy = false; if (b) { b.disabled = false; b.textContent = '\ud83d\udd27 \u9001\u4fee'; } });
    } });
  }
  function mount() {
    var row = document.getElementById('m-afk-navrow-btns'); if (!row || document.getElementById('m-afk-nav-repair')) return;
    var b = document.createElement('button'); b.id = 'm-afk-nav-repair'; b.type = 'button'; b.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500'; b.style.flex = '1'; b.textContent = '\ud83d\udd27 \u9001\u4fee'; b.addEventListener('click', open);
    var w = document.getElementById('m-afk-nav-wiki'); if (w && w.parentNode === row) w.after(b); else row.appendChild(b);
    
    var mw = document.querySelector('#lm-more [data-action="m-afk-nav-wiki"]'); if (!mw) return;
    var m = document.createElement('button'); m.type = 'button'; m.dataset.action = 'm-afk-nav-repair';
    m.innerHTML = '<span class="lm-menu-icon has-art"><img src="assets/icons/items/\u78e8\u5200\u77f3.png" alt=""></span><strong>\u9001\u4fee</strong><span>\u9047\u5230\u554f\u984c\u6642\u9001\u7d66\u7dad\u8b77\u8005\u67e5\u770b</span>';
    m.addEventListener('click', open); mw.after(m);
  }
  if (document.readyState === 'complete') mount(); else window.addEventListener('load', function () { setTimeout(mount, 0); });
  window.AFK_REPAIR = { open: open, pack: pack, send: send };
})();
