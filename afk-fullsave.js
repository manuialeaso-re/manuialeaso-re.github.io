

(function () {
  'use strict';
  var VER = ((document.currentScript && /[?&]v=([\w]+)/.exec(document.currentScript.src)) || [])[1] || '';   

  if (window.AFK_TOGGLES) AFK_TOGGLES.register({
    id: 'fullsave', parent: 'storage', name: '\u5b8c\u6574\u8cc7\u6599\u5099\u4efd\u8207\u9084\u539f', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', def: true,
    desc: '\u628a\u6574\u53f0\u88dd\u7f6e\u7684\u904a\u6232\u8cc7\u6599\u5b58\u6210\u4e00\u500b\u6a94\u6848\uff0c\u63db\u624b\u6a5f\u6642\u4e00\u6b21\u642c\u5b8c\uff0c\u4e5f\u53ef\u4ee5\u50b3\u7d66\u4f5c\u8005\u67e5\u554f\u984c'
  });
  function on() { try { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('fullsave'); } catch (e) { return true; } }

  if (typeof window._lzSetStoredRaw !== 'function') {
    try { console.warn('[AFK-fullsave] \u7f3a\u6838\u5fc3 _lzSetStoredRaw,\u5b8c\u6574\u8cc7\u6599\u5099\u4efd\u8207\u9084\u539f\u505c\u7528\u3002'); } catch (e) {}
    return;
  }

  var FORMAT = 'idle-lineage-full';
  var SCHEMA = 1;

  function lsKeys() {
    var out = [];
    for (var k in localStorage) { if (Object.prototype.hasOwnProperty.call(localStorage, k)) out.push(k); }
    return out;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function stamp() {
    var d = new Date(), p = function (n) { return ('0' + n).slice(-2); };
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
  }

  
  
  
  function packVal(k, v) {
    if (typeof LZString === 'undefined' || typeof v !== 'string' || v.length < 20000 || v.slice(0, 4) === 'LZ1:') return v;
    if (!/^lineage_idle_save(?:_\d+)?$/.test(k) && !/^lineage_idle_warehouse(?:_[a-z]+)*$/.test(k)) return v;
    try { var z = 'LZ1:' + LZString.compressToUTF16(v); return LZString.decompressFromUTF16(z.slice(4)) === v ? z : v; } catch (e) { return v; }
  }
  function buildPack() {
    var keys = {};
    lsKeys().forEach(function (k) { if (k === 'lineage_growth_transaction_backup_v1' || k === 'afk_clock_v1' || k === 'fb5_saveshadow_idx_v1') return; var v = localStorage.getItem(k); if (v != null) keys[k] = packVal(k, v); });   
    var log = window.LineageImportLog, meta = {}; try { if (log) meta = log.meta(keys); } catch (e) { console.warn('[fullsave] \u7248\u672c\u6a19\u8a18', e); }
    return { format: FORMAT, schema: SCHEMA, app: meta.app, roles: meta.roles, imports: meta.imports, audit: meta.audit, exportedAt: new Date().toISOString(), keyCount: Object.keys(keys).length, keys: keys };
  }

  
  
  
  
  
  function download(text, fname) {
    if (typeof window.showSaveFilePicker === 'function') {
      return window.showSaveFilePicker({
        suggestedName: fname,
        types: [{ description: '\u5099\u4efd\u6a94', accept: { 'application/json': ['.json'] } }]
      }).then(function (handle) {
        return handle.createWritable().then(function (w) {
          return w.write(text).then(function () { return w.close(); }).then(function () { return 'saved'; });
        });
      }).catch(function (e) {
        if (e && e.name === 'AbortError') return 'cancel';   
        return downloadFallback(text, fname);                
      });
    }
    return Promise.resolve(downloadFallback(text, fname));
  }
  function downloadFallback(text, fname) {
    try {
      var blob = new Blob([text], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = fname;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      return 'saved';
    } catch (e) { return 'fail'; }
  }

  function doExport() {
    var fname = 'idle-lineage-backup-' + stamp() + '.json';
    var text;
    try { text = JSON.stringify(buildPack()); }
    catch (e) { note('\u274c \u6253\u5305\u5931\u6557\uff1a' + (e && e.message || e), true); return Promise.resolve(null); }
    return download(text, fname).then(function (r) {
      if (r === 'cancel') return null;
      if (r !== 'saved') { note('\u274c \u5b58\u6a94\u5931\u6557\uff08\u700f\u89bd\u5668\u53ef\u80fd\u64cb\u4f4f\u4e86\u4e0b\u8f09\uff09\u3002', true); return null; }
      return { fname: fname };
    });
  }

  
  function shareFile(text) { return new File([text], 'idle-lineage-backup-' + stamp() + '.txt', { type: 'text/plain' }); }
  function canShare() { try { return matchMedia('(pointer:coarse)').matches && !!navigator.canShare && navigator.canShare({ files: [shareFile('1')] }); } catch (e) { return false; } }
  function doShare() {
    var f; try { f = shareFile(JSON.stringify(buildPack())); } catch (e) { note('\u274c \u6253\u5305\u5931\u6557\uff0c\u8acb\u6539\u7528\u300c\u532f\u51fa\u5099\u4efd\u300d\u3002', true); return; }
    navigator.share({ files: [f] }).catch(function (e) { if (e && e.name !== 'AbortError') note('\u274c \u9019\u53f0\u88dd\u7f6e\u50b3\u4e0d\u51fa\u53bb\uff0c\u8acb\u6539\u7528\u300c\u532f\u51fa\u5099\u4efd\u300d\u3002', true); });
  }

  function validate(text) {
    var d;
    try { d = JSON.parse(String(text || "").replace(/^\ufeff/, "")); } catch (e) { d = null; }   
    
    if (!d || typeof d !== 'object' || d.format !== FORMAT) return { ok: false, err: '\u9019\u4e0d\u662f\u5099\u4efd\u6a94\uff0c\u6216\u6a94\u6848\u662f\u7a7a\u7684\u3002\u8acb\u9078\u4f60\u7528\u300c\ud83d\udce4 \u532f\u51fa\u5099\u4efd\u300d\u5b58\u51fa\u4f86\u7684\u6a94\u6848\u3002' };
    if (!(d.schema <= SCHEMA)) return { ok: false, err: '\u9019\u500b\u5099\u4efd\u6a94\u662f\u6bd4\u8f03\u65b0\u7684\u7248\u672c\u5b58\u7684\uff0c\u8acb\u5148\u66f4\u65b0\u904a\u6232\u518d\u9084\u539f\u3002' };
    var keys = d.keys;
    if (!keys || typeof keys !== 'object' || Array.isArray(keys)) return { ok: false, err: '\u5099\u4efd\u6a94\u4e0d\u5b8c\u6574\uff0c\u8acb\u91cd\u65b0\u532f\u51fa\u4e00\u4efd\u3002' };
    var names = Object.keys(keys);
    if (!names.length || (d.keyCount != null && d.keyCount !== names.length)) return { ok: false, err: '\u5099\u4efd\u6a94\u4e0d\u5b8c\u6574\uff0c\u8acb\u91cd\u65b0\u532f\u51fa\u4e00\u4efd\u3002' };
    for (var i = 0; i < names.length; i++) if (typeof keys[names[i]] !== 'string') return { ok: false, err: '\u5099\u4efd\u6a94\u4e0d\u5b8c\u6574\uff0c\u8acb\u91cd\u65b0\u532f\u51fa\u4e00\u4efd\u3002' };
    return { ok: true, pack: d };
  }

  
  function applyPack(pack) {
    var names = Object.keys(pack.keys);
    try { localStorage.clear(); }
    catch (e) { return { ok: false, done: 0, err: '\u6e05\u9664\u820a\u8cc7\u6599\u6642\u5931\u6557\uff1a' + (e && e.message || e) }; }
    for (var i = 0; i < names.length; i++) {
      var k = names[i], okw = false;
      if (k === 'fb5_saveshadow_idx_v1') continue;   
      try { okw = _lzSetStoredRaw(k, pack.keys[k]) !== false; } catch (e) { okw = false; }
      if (!okw) return { ok: false, err: '\u5132\u5b58\u7a7a\u9593\u4e0d\u8db3' };
    }
    return { ok: true, done: names.length };
  }

  function startRestore() {
    
    var old = document.getElementById('afk-fsv-file'); if (old) old.remove();
    var input = document.createElement('input');
    input.id = 'afk-fsv-file'; input.style.display = 'none'; document.body.appendChild(input);
    input.type = 'file';
    input.accept = '.json,.txt,application/json,text/plain';
    input.onchange = function () {
      var f = input.files && input.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onerror = function () { note('\u274c \u8b80\u53d6\u6a94\u6848\u5931\u6557\u3002', true); };
      reader.onload = function () {
        var v = validate(String(reader.result || ''));
        if (!v.ok) { note('\u274c ' + v.err, true); return; }
        confirmAndApply(v);
      };
      reader.readAsText(f);
    };
    input.click();
  }

  function confirmAndApply(v) {
    var pack = v.pack, when = pack.exportedAt || '?';
    try { when = new Date(pack.exportedAt).toLocaleString('zh-TW'); } catch (e) {}
    
    
    
    
    var G = window.LineageSaveGate;
    
    if (window.LineageBoot && G && G.mergePreview) {
      G.mergePreview(pack).then(function (pv) {
        if (!pv || !pv.deviceHas) { ask('\u5099\u4efd\u6a94\uff1a' + when + '\n\n1. \u8acb\u78ba\u8a8d\u5df2\u95dc\u9589\u5176\u4ed6\u904a\u6232\u5206\u9801\u3002\n2. \u9019\u53f0\u88dd\u7f6e\u539f\u672c\u7684\u7d00\u9304\u5c07\u88ab\u8986\u84cb\u3002', function () { runApply(pack); }); return; }
        chooseMode(pack, pv, when);
      }).catch(function () { ask('\u5099\u4efd\u6a94\uff1a' + when + '\n\n1. \u8acb\u78ba\u8a8d\u5df2\u95dc\u9589\u5176\u4ed6\u904a\u6232\u5206\u9801\u3002\n2. \u9019\u53f0\u88dd\u7f6e\u539f\u672c\u7684\u7d00\u9304\u5c07\u88ab\u8986\u84cb\u3002', function () { runApply(pack); }); });
      return;
    }
    ask('\u5099\u4efd\u6a94\uff1a' + when + '\n\n1. \u8acb\u78ba\u8a8d\u5df2\u95dc\u9589\u5176\u4ed6\u904a\u6232\u5206\u9801\u3002\n2. \u9019\u53f0\u88dd\u7f6e\u539f\u672c\u7684\u7d00\u9304\u5c07\u88ab\u8986\u84cb\u3002',
      function () { runApply(pack); });
  }

  
  var CLSN = { royal: '\u738b\u65cf', knight: '\u9a0e\u58eb', elf: '\u5996\u7cbe', mage: '\u6cd5\u5e2b', dark: '\u9ed1\u6697\u5996\u7cbe', dragon: '\u9f8d\u9a0e\u58eb', illusion: '\u5e7b\u8853\u58eb', warrior: '\u6230\u58eb' };
  function fmtAt(t) { if (!t) return '\u4e0d\u660e\uff08\u820a\u5b58\u6a94\uff09'; try { var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); } catch (e) { return '\u4e0d\u660e'; } }
  function sumTxt(x) { return x ? (CLSN[x.cls] || x.cls || '') + ' Lv' + x.lv + '\u30fb' + x.rb + ' \u8f49' : ''; }
  function nm(x) { return x && x.name ? x.name : '\uff08\u672a\u547d\u540d\uff09'; }
  function modal(html, bind) {
    var old = document.getElementById('m-fsv-choose'); if (old) old.remove();
    var o = document.createElement('div'); o.id = 'm-fsv-choose';
    o.style.cssText = 'position:fixed;inset:0;z-index:100200;background:rgba(2,6,23,.82);display:flex;align-items:center;justify-content:center;padding:12px';
    o.innerHTML = '<div style="background:#0f172a;border:1px solid #334155;border-radius:14px;max-width:560px;width:100%;max-height:92vh;overflow-y:auto;padding:16px;color:#e2e8f0;font-size:14px;line-height:1.6">' + html + '</div>';
    document.body.appendChild(o);
    var close = function () { o.remove(); };
    o.addEventListener('click', function (e) { var b = e.target.closest('[data-fsv]'); if (!b) return; bind(b.getAttribute('data-fsv'), o, close); });
    return o;
  }
  var BTN = 'display:block;width:100%;text-align:left;margin:8px 0;padding:10px 12px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#e2e8f0;font-size:14px';
  function chooseMode(pack, pv, when) {
    var div = pv.roles.filter(function (r) { return r.rel === 'diverged'; });
    var h = '<div style="font-size:17px;font-weight:bold;color:#fde68a;margin-bottom:4px">\u9019\u53f0\u88dd\u7f6e\u5df2\u7d93\u6709\u89d2\u8272</div>'
      + '<div style="color:#94a3b8;font-size:12px">\u5099\u4efd\u6a94\uff1a' + esc(when) + '\u3002\u4e0d\u7ba1\u9078\u54ea\u4e00\u500b\uff0c\u9019\u53f0\u76ee\u524d\u7684\u8cc7\u6599\u90fd\u6703\u5148\u81ea\u52d5\u5099\u4efd\u4e00\u4efd\u3002\u8acb\u5148\u95dc\u9589\u5176\u4ed6\u904a\u6232\u5206\u9801\u3002</div>'
      + '<button type="button" data-fsv="replace" style="' + BTN + ';border-color:#ca8a04;background:linear-gradient(180deg,rgba(113,63,18,.45),#1e293b)"><b style="color:#fde68a">\ud83d\udcf2 \u6574\u53f0\u63db\u6210\u9019\u4efd\u5099\u4efd</b>\uff08\u63db\u88dd\u7f6e\u5efa\u8b70\u7528\u9019\u500b\uff09<br><span style="color:#cbd5e1;font-size:13px">\u89d2\u8272\u3001\u5009\u5eab\u3001\u5bf5\u7269\u3001\u8840\u76df\u3001\u9f8d\u4e4b\u947d\u77f3\u3001\u6536\u96c6\u518a\u5168\u90e8\u63db\u6210\u5099\u4efd\u7684\u5167\u5bb9\u3002\u9019\u53f0\u7368\u6709\u7684\u89d2\u8272\u6703\u4e0d\u898b'
      + (pv.deviceOnly ? '\uff08\u9019\u53f0\u6709 ' + pv.deviceOnly + ' \u500b\u89d2\u8272\u5099\u4efd\u88e1\u6c92\u6709\uff09' : '') + '\u3002</span></button>'
      + '<button type="button" data-fsv="merge" style="' + BTN + '"><b style="color:#c4b5fd">\ud83d\udd00 \u5408\u4f75</b><br><span style="color:#cbd5e1;font-size:13px">\u6bcf\u500b\u89d2\u8272\u5404\u81ea\u6bd4\u8f03\uff0c\u770b\u5f97\u51fa\u54ea\u908a\u662f\u63a5\u8457\u73a9\u4e0b\u53bb\u7684\u5c31\u7528\u90a3\u908a\uff1b\u5206\u4e0d\u51fa\u4f86\u7684' + (div.length ? '\uff08' + div.length + ' \u500b\uff09' : '') + '\u8b93\u4f60\u9078\u3002'
      + (pv.shared.length ? '\u5169\u53f0\u90fd\u52d5\u904e\u7684\u300c' + esc(pv.shared.join('\u3001')) + '\u300d\u4e5f\u8b93\u4f60\u9078\u3002' : '') + '</span></button>'
      + '<button type="button" data-fsv="cancel" style="' + BTN + ';text-align:center;color:#94a3b8">\u53d6\u6d88</button>';
    modal(h, function (a, o, close) {
      if (a === 'cancel') { close(); return; }
      if (a === 'replace') { close(); runApply(pack, { mode: 'replace' }); return; }
      if (a === 'merge') { if (!div.length && !pv.shared.length) { close(); runApply(pack, { mode: 'merge' }); return; } pickRoles(pack, pv, div); }
    });
  }
  function pickRoles(pack, pv, div) {
    var pick = {}, shared = 'device';
    div.forEach(function (r) { pick[r.id] = (r.bak.at || 0) >= (r.dev.at || 0) ? 'backup' : 'device'; });
    var card = function (r, side) {
      var x = side === 'backup' ? r.bak : r.dev, on = pick[r.id] === side;
      return '<button type="button" data-fsv="p|' + r.id + '|' + side + '" style="flex:1;text-align:left;padding:8px 10px;border-radius:10px;border:1px solid ' + (on ? '#a78bfa' : '#334155') + ';background:' + (on ? 'rgba(76,29,149,.45)' : '#1e293b') + ';color:#e2e8f0;font-size:13px">'
        + (on ? '\u25c9 ' : '\u25cb ') + '<b>' + (side === 'backup' ? '\u5099\u4efd\u7684' : '\u9019\u53f0\u7684') + '</b><br>' + esc(sumTxt(x)) + '<br><span style="color:#94a3b8">\u6700\u5f8c\u5b58\u6a94\uff1a' + esc(fmtAt(x.at)) + '</span></button>';
    };
    var draw = function (o) {
      var h = '<div style="font-size:17px;font-weight:bold;color:#fde68a">\u8981\u7559\u54ea\u4e00\u908a\uff1f</div><div style="color:#94a3b8;font-size:12px;margin-bottom:6px">\u9019\u4e9b\u89d2\u8272\u5169\u53f0\u90fd\u5404\u81ea\u73a9\u904e\uff0c\u5206\u4e0d\u51fa\u54ea\u4e00\u908a\u6bd4\u8f03\u65b0\uff0c\u8acb\u81ea\u5df1\u9078\u3002\u6c92\u9078\u5230\u7684\u90a3\u4e00\u908a\u6703\u88ab\u84cb\u6389\uff08\u9084\u539f\u524d\u6703\u81ea\u52d5\u5099\u4efd\uff09\u3002</div>';
      div.forEach(function (r) { h += '<div style="margin:10px 0 4px;color:#c4b5fd;font-weight:bold">\u7b2c ' + r.slot + ' \u683c\u300c' + esc(nm(r.dev)) + '\u300d</div><div style="display:flex;gap:8px">' + card(r, 'device') + card(r, 'backup') + '</div>'; });
      if (pv.shared.length) {
        var sb = function (side, label) { var on = shared === side; return '<button type="button" data-fsv="s|' + side + '" style="flex:1;padding:8px 10px;border-radius:10px;border:1px solid ' + (on ? '#a78bfa' : '#334155') + ';background:' + (on ? 'rgba(76,29,149,.45)' : '#1e293b') + ';color:#e2e8f0;font-size:13px">' + (on ? '\u25c9 ' : '\u25cb ') + label + '</button>'; };
        h += '<div style="margin:12px 0 4px;color:#c4b5fd;font-weight:bold">' + esc(pv.shared.join('\u3001')) + '</div><div style="color:#94a3b8;font-size:12px">\u5169\u53f0\u90fd\u6709\u8b8a\u52d5\uff0c\u9078\u4e00\u908a\uff1a</div><div style="display:flex;gap:8px;margin-top:4px">' + sb('device', '\u9019\u53f0\u7684') + sb('backup', '\u5099\u4efd\u7684') + '</div>';
      }
      h += '<div style="display:flex;gap:8px;margin-top:14px"><button type="button" data-fsv="back" style="flex:1;padding:10px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#cbd5e1">\u8fd4\u56de</button><button type="button" data-fsv="go" style="flex:2;padding:10px;border-radius:10px;border:1px solid #a78bfa;background:linear-gradient(180deg,#7c3aed,#5b21b6);color:#fff;font-weight:bold">\u7167\u9019\u6a23\u5408\u4f75</button></div>';
      o.firstChild.innerHTML = h;
    };
    var o = modal('', function (a, o2, close) {
      if (a === 'back') { close(); chooseMode(pack, pv, ''); return; }
      if (a === 'go') { close(); runApply(pack, { mode: 'merge', pick: pick, shared: shared }); return; }
      var t = a.split('|'); if (t[0] === 'p') pick[t[1]] = t[2]; else if (t[0] === 's') shared = t[1]; draw(o2);
    });
    draw(o);
  }

  function runApply(pack, opt) {
    
    if (window.LineageBoot) {
      if (!window.LineageSaveGate) { note('\u5b58\u6a94\u4fdd\u8b77\u5de5\u5177\u5c1a\u672a\u8f09\u5165\uff0c\u8acb\u91cd\u65b0\u958b\u555f\u5408\u4f75\u7248\u3002', true); return; }
      note('\u6b63\u5728\u5099\u4efd\u76ee\u524d\u8cc7\u6599\u4e26\u9084\u539f\u2026');
      window.LineageSaveGate.restoreFull(pack, opt).then(function () {
        try { localStorage.setItem('afk_mkt_restore', String(Date.now())); } catch (e) {}   
        note('\u2705 \u5df2\u9084\u539f\uff0c\u64cd\u4f5c\u524d\u8cc7\u6599\u5df2\u4fdd\u7559\uff0c\u91cd\u65b0\u8f09\u5165\u4e2d\u2026');
        setTimeout(function () { location.reload(); }, 900);
      }).catch(function (e) { note('\u274c \u9084\u539f\u672a\u5b8c\u6210\uff1a' + String(e.message || '').replace(/\u3002$/, '') + (e.causeCode ? '\uff08' + ({ QuotaExceededError: '\u9019\u53f0\u88dd\u7f6e\u7684\u700f\u89bd\u5668\u7a7a\u9593\u4e0d\u5920', 22: '\u9019\u53f0\u88dd\u7f6e\u7684\u700f\u89bd\u5668\u7a7a\u9593\u4e0d\u5920', VERIFY: '\u5beb\u5165\u5f8c\u8b80\u56de\u4e0d\u4e00\u81f4', CONFLICT: '\u9084\u539f\u6642\u8cc7\u6599\u88ab\u5176\u4ed6\u5206\u9801\u6539\u52d5' }[e.causeCode] || e.causeCode) + (e.failKey ? '\uff1b\u5361\u5728 ' + e.failKey + '\uff0c' + Math.round((e.failSize || 0) / 1024) + 'K \u5b57' : '') + (e.used ? '\uff1b\u76ee\u524d\u5df2\u7528 ' + Math.round(e.used / 1024) + 'K \u5b57' : '') + '\uff09' : '') + '\u3002' + (VER ? '\uff08\u7a0b\u5f0f\u7248\u672c ' + VER.slice(0, 6) + '\uff09' : '') + '\u53ef\u5230\u300c\u5b58\u6a94\u8207\u4fee\u5fa9\u300d\u67e5\u770b\u64cd\u4f5c\u524d\u5099\u4efd\u3002', true); });
      return;
    }
    note('\u9084\u539f\u4e2d\u2026\u8acb\u4e0d\u8981\u95dc\u6389\u9801\u9762\u3002');
    var r = applyPack(pack);
    if (!r.ok) {
      note('\u274c \u9084\u539f\u6c92\u6709\u5b8c\u6210\uff08' + r.err + '\uff09\u3002\u9019\u53f0\u88dd\u7f6e\u7684\u8cc7\u6599\u73fe\u5728\u662f\u4e0d\u5b8c\u6574\u7684\uff0c\u8acb\u91cd\u65b0\u532f\u5165\u4e00\u6b21\u5099\u4efd\u6a94\uff0c\u6216\u6539\u7528\u7a7a\u9593\u6bd4\u8f03\u5920\u7684\u88dd\u7f6e\u3002', true);
      return;
    }
    try { localStorage.setItem('afk_mkt_restore', String(Date.now())); } catch (e) {}   
    note('\u2705 \u5df2\u9084\u539f\uff0c\u91cd\u65b0\u8f09\u5165\u4e2d\u2026');
    setTimeout(function () { try { location.reload(); } catch (e) {} }, 900);
  }

  function ask(message, onOk) {
    if (window.AFK_UI && AFK_UI.confirm) {
      AFK_UI.confirm({ title: '\u26a0\ufe0f \u9084\u539f\u5b8c\u6574\u8cc7\u6599\u5099\u4efd', message: message, align: 'left', okText: '\u6211\u4e86\u89e3\uff0c\u7e7c\u7e8c', cancelText: '\u53d6\u6d88', danger: true, onOk: onOk });
    } else if (window.confirm(message)) { onOk(); }
  }

  
  var _layer = null;
  function note(html, bad) {
    var el = document.getElementById('m-fsv-note');
    if (!el) return;
    el.className = bad ? 'fsv-note fsv-bad' : 'fsv-note';
    el.innerHTML = esc(html).replace(/\n/g, '<br>');
  }
  
  function renderBody() {
    
    return '<div class="fsv-warn">\u9032\u5ea6\u53ea\u5b58\u5728\u9019\u53f0\u88dd\u7f6e\u7684\u700f\u89bd\u5668\u88e1\uff0c\u6e05\u9664\u700f\u89bd\u5668\u8cc7\u6599\u6216\u63db\u624b\u6a5f\u5c31\u6703\u4e0d\u898b\uff0c\u8a18\u5f97\u5b9a\u671f\u532f\u51fa\u5099\u4efd\u7559\u4e00\u4efd\u3002</div>'
      + '<div class="fsv-desc">\u628a\u5168\u90e8\u89d2\u8272\u7684\u9032\u5ea6\u5b58\u6210\u4e00\u500b\u6a94\u6848\uff0c\u63db\u624b\u6a5f\u6642\u4e00\u6b21\u642c\u5b8c\uff0c\u4e5f\u53ef\u4ee5\u50b3\u7d66\u4f5c\u8005\u67e5\u554f\u984c\u3002</div>'
      + '<div class="fsv-btns">'
      + '<button id="m-fsv-exp" class="fsv-b fsv-go">\ud83d\udce4 \u532f\u51fa\u5099\u4efd</button>'
      + (canShare() ? '<button id="m-fsv-share" class="fsv-b fsv-go">\ud83d\udce8 \u50b3\u5230\u5176\u4ed6 App</button>' : '')
      + '<button id="m-fsv-imp" class="fsv-b fsv-danger">\ud83d\udce5 \u9084\u539f\u5099\u4efd</button>'
      + '</div>'
      + '<div id="m-fsv-xfer"></div><div id="m-fsv-note" class="fsv-note"></div>';
  }

  function openModal() {
    if (!on()) return;
    buildModal();
    if (_layer) return;
    var m = document.getElementById('m-fsv-modal'); if (!m) return;
    document.getElementById('m-fsv-body').innerHTML = renderBody();
    var e1 = document.getElementById('m-fsv-exp');
    if (e1) e1.addEventListener('click', function () {
      doExport().then(function (b) { if (b) note('\u2705 \u5df2\u532f\u51fa\uff1a' + b.fname); });
    });
    var es = document.getElementById('m-fsv-share');
    if (es) es.addEventListener('click', doShare);
    var e2 = document.getElementById('m-fsv-imp');
    if (e2) e2.addEventListener('click', startRestore);
    if (window.AFK_XFER) AFK_XFER.mount(document.getElementById('m-fsv-xfer'));   
    m.classList.add('open');
    _layer = window.AFK_UI ? AFK_UI.openLayer(hideModal) : null;
  }
  function hideModal() { var m = document.getElementById('m-fsv-modal'); if (m) m.classList.remove('open'); _layer = null; }
  function closeModal() { if (_layer && window.AFK_UI) AFK_UI.closeLayer(_layer); else hideModal(); }

  function buildModal() {
    injectCSS();
    if (document.getElementById('m-fsv-modal')) return;
    var modal = document.createElement('div');
    modal.id = 'm-fsv-modal';
    modal.innerHTML = '<div id="m-fsv-card">'
      + '<div id="m-fsv-head"><span id="m-fsv-title">\ud83d\udcbe \u5b8c\u6574\u8cc7\u6599\u5099\u4efd\u8207\u9084\u539f</span><button id="m-fsv-close" title="\u95dc\u9589">\u2715</button></div>'
      + '<div id="m-fsv-body"></div></div>';
    document.body.appendChild(modal);
    document.getElementById('m-fsv-close').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  }

  
  function injectCSS() {
    if (document.getElementById('m-fsv-style')) return;
    var s = document.createElement('style'); s.id = 'm-fsv-style';
    s.textContent = [
      '#m-fsv-modal{display:none;position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:1000;background:rgba(2,6,23,.82);align-items:flex-start;justify-content:center;padding:24px 12px;font-family:system-ui,"Segoe UI",sans-serif;}',
      '#m-fsv-modal.open{display:flex;}',
      '#m-fsv-card{background:#0f172a;border:1px solid #334155;border-radius:12px;max-width:520px;width:100%;max-height:86vh;display:flex;flex-direction:column;box-shadow:0 12px 40px rgba(0,0,0,.6);}',
      '#m-fsv-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid #334155;}',
      '#m-fsv-title{color:#fcd34d;font-weight:700;}',
      '#m-fsv-close{color:#94a3b8;background:none;border:0;font-size:18px;cursor:pointer;padding:2px 6px;}',
      '#m-fsv-body{padding:14px;overflow:auto;color:#e2e8f0;font-size:13px;line-height:1.7;}',
      '.fsv-sum{margin-bottom:6px;}',
      '.fsv-desc{color:#94a3b8;font-size:12px;margin-bottom:12px;}',
      '.fsv-btns{display:flex;flex-direction:column;gap:8px;}',
      '.fsv-b{border-radius:8px;padding:10px 12px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;border:1px solid transparent;}',
      '.fsv-go{background:#0e7490;border-color:#0891b2;color:#cffafe;}',
      '.fsv-go:hover{background:#0891b2;}',
      '.fsv-danger{background:#7f1d1d;border-color:#b91c1c;color:#fecaca;}',
      '.fsv-danger:hover{background:#991b1b;}',
      '.fsv-sep{margin:16px 0 8px;padding-top:12px;border-top:1px solid #334155;color:#94a3b8;font-size:12px;}',
      '.fsv-mini{padding:8px 12px;font-size:13px;flex:0 0 auto;}',
      '.fsv-row{display:flex;gap:8px;}',
      
      '.fsv-input{flex:1 1 auto;min-width:0;background:#020617;border:1px solid #475569;border-radius:8px;color:#e2e8f0;padding:10px 12px;font-size:18px;font-family:ui-monospace,"Cascadia Mono",Consolas,monospace;letter-spacing:.18em;text-align:center;}',
      '.fsv-input:focus{outline:none;border-color:#0891b2;}',
      '.fsv-codebox{display:none;align-items:center;gap:10px;justify-content:center;background:#020617;border:1px solid #475569;border-radius:8px;padding:10px;}',
      '.fsv-codebox.show{display:flex;}',
      '.fsv-code{font-family:ui-monospace,"Cascadia Mono",Consolas,monospace;font-size:30px;font-weight:700;letter-spacing:.22em;color:#fcd34d;user-select:all;}',
      '.fsv-note{margin-top:10px;font-size:12.5px;color:#a7f3d0;min-height:1em;}',
      '.fsv-note.fsv-bad{color:#fca5a5;}',
      '.fsv-warn{margin:0 0 12px;padding:8px 10px;border:1px solid #78350f;background:rgba(120,53,15,.28);border-radius:8px;color:#fcd34d;font-size:12px;}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(s);
  }

  function init() {
    window.AFK_SETTINGS = window.AFK_SETTINGS || { _items: [], add: function (it) { this._items.push(it); } };
    AFK_SETTINGS.add({ label: '\ud83d\udcbe \u5b8c\u6574\u8cc7\u6599\u5099\u4efd\u8207\u9084\u539f', onClick: openModal });
    window.__afkFullSaveOpen = openModal;
    window.AFK_FULLSAVE = { build: buildPack, validate: validate, confirm: confirmAndApply, open: openModal, note: note };
    try { console.log('[AFK-fullsave] hooks OK'); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
