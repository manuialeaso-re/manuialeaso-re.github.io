

(function () {
  'use strict';
  var VER = ((document.currentScript && /[?&]v=([\w]+)/.exec(document.currentScript.src)) || [])[1] || '';   

  if (window.AFK_TOGGLES) AFK_TOGGLES.register({
    id: 'fullsave', parent: 'storage', name: '完整資料備份與還原', group: '系統與其他', def: true,
    desc: '把整台裝置的遊戲資料存成一個檔案，換手機時一次搬完，也可以傳給作者查問題'
  });
  function on() { try { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('fullsave'); } catch (e) { return true; } }

  if (typeof window._lzSetStoredRaw !== 'function') {
    try { console.warn('[AFK-fullsave] 缺核心 _lzSetStoredRaw,完整資料備份與還原停用。'); } catch (e) {}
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
    var log = window.LineageImportLog, meta = {}; try { if (log) meta = log.meta(keys); } catch (e) { console.warn('[fullsave] 版本標記', e); }
    return { format: FORMAT, schema: SCHEMA, app: meta.app, roles: meta.roles, imports: meta.imports, audit: meta.audit, exportedAt: new Date().toISOString(), keyCount: Object.keys(keys).length, keys: keys };
  }

  
  
  
  
  
  function download(text, fname) {
    if (typeof window.showSaveFilePicker === 'function') {
      return window.showSaveFilePicker({
        suggestedName: fname,
        types: [{ description: '備份檔', accept: { 'application/json': ['.json'] } }]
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
    catch (e) { note('❌ 打包失敗：' + (e && e.message || e), true); return Promise.resolve(null); }
    return download(text, fname).then(function (r) {
      if (r === 'cancel') return null;
      if (r !== 'saved') { note('❌ 存檔失敗（瀏覽器可能擋住了下載）。', true); return null; }
      return { fname: fname };
    });
  }

  function validate(text) {
    var d;
    try { d = JSON.parse(String(text || "").replace(/^\ufeff/, "")); } catch (e) { d = null; }   
    
    if (!d || typeof d !== 'object' || d.format !== FORMAT) return { ok: false, err: '這不是備份檔，或檔案是空的。請選你用「📤 匯出備份」存出來的檔案。' };
    if (!(d.schema <= SCHEMA)) return { ok: false, err: '這個備份檔是比較新的版本存的，請先更新遊戲再還原。' };
    var keys = d.keys;
    if (!keys || typeof keys !== 'object' || Array.isArray(keys)) return { ok: false, err: '備份檔不完整，請重新匯出一份。' };
    var names = Object.keys(keys);
    if (!names.length || (d.keyCount != null && d.keyCount !== names.length)) return { ok: false, err: '備份檔不完整，請重新匯出一份。' };
    for (var i = 0; i < names.length; i++) if (typeof keys[names[i]] !== 'string') return { ok: false, err: '備份檔不完整，請重新匯出一份。' };
    return { ok: true, pack: d };
  }

  
  function applyPack(pack) {
    var names = Object.keys(pack.keys);
    try { localStorage.clear(); }
    catch (e) { return { ok: false, done: 0, err: '清除舊資料時失敗：' + (e && e.message || e) }; }
    for (var i = 0; i < names.length; i++) {
      var k = names[i], okw = false;
      if (k === 'fb5_saveshadow_idx_v1') continue;   
      try { okw = _lzSetStoredRaw(k, pack.keys[k]) !== false; } catch (e) { okw = false; }
      if (!okw) return { ok: false, err: '儲存空間不足' };
    }
    return { ok: true, done: names.length };
  }

  function startRestore() {
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = function () {
      var f = input.files && input.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onerror = function () { note('❌ 讀取檔案失敗。', true); };
      reader.onload = function () {
        var v = validate(String(reader.result || ''));
        if (!v.ok) { note('❌ ' + v.err, true); return; }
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
        if (!pv || !pv.deviceHas) { ask('備份檔：' + when + '\n\n1. 請確認已關閉其他遊戲分頁。\n2. 這台裝置原本的紀錄將被覆蓋。', function () { runApply(pack); }); return; }
        chooseMode(pack, pv, when);
      }).catch(function () { ask('備份檔：' + when + '\n\n1. 請確認已關閉其他遊戲分頁。\n2. 這台裝置原本的紀錄將被覆蓋。', function () { runApply(pack); }); });
      return;
    }
    ask('備份檔：' + when + '\n\n1. 請確認已關閉其他遊戲分頁。\n2. 這台裝置原本的紀錄將被覆蓋。',
      function () { runApply(pack); });
  }

  
  var CLSN = { royal: '王族', knight: '騎士', elf: '妖精', mage: '法師', dark: '黑暗妖精', dragon: '龍騎士', illusion: '幻術士', warrior: '戰士' };
  function fmtAt(t) { if (!t) return '不明（舊存檔）'; try { var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); } catch (e) { return '不明'; } }
  function sumTxt(x) { return x ? (CLSN[x.cls] || x.cls || '') + ' Lv' + x.lv + '・' + x.rb + ' 轉' : ''; }
  function nm(x) { return x && x.name ? x.name : '（未命名）'; }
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
    var h = '<div style="font-size:17px;font-weight:bold;color:#fde68a;margin-bottom:4px">這台裝置已經有角色</div>'
      + '<div style="color:#94a3b8;font-size:12px">備份檔：' + esc(when) + '。不管選哪一個，這台目前的資料都會先自動備份一份。請先關閉其他遊戲分頁。</div>'
      + '<button type="button" data-fsv="replace" style="' + BTN + ';border-color:#ca8a04;background:linear-gradient(180deg,rgba(113,63,18,.45),#1e293b)"><b style="color:#fde68a">📲 整台換成這份備份</b>（換裝置建議用這個）<br><span style="color:#cbd5e1;font-size:13px">角色、倉庫、寵物、血盟、龍之鑽石、收集冊全部換成備份的內容。這台獨有的角色會不見'
      + (pv.deviceOnly ? '（這台有 ' + pv.deviceOnly + ' 個角色備份裡沒有）' : '') + '。</span></button>'
      + '<button type="button" data-fsv="merge" style="' + BTN + '"><b style="color:#c4b5fd">🔀 合併</b><br><span style="color:#cbd5e1;font-size:13px">每個角色各自比較，看得出哪邊是接著玩下去的就用那邊；分不出來的' + (div.length ? '（' + div.length + ' 個）' : '') + '讓你選。'
      + (pv.shared.length ? '兩台都動過的「' + esc(pv.shared.join('、')) + '」也讓你選。' : '') + '</span></button>'
      + '<button type="button" data-fsv="cancel" style="' + BTN + ';text-align:center;color:#94a3b8">取消</button>';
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
        + (on ? '◉ ' : '○ ') + '<b>' + (side === 'backup' ? '備份的' : '這台的') + '</b><br>' + esc(sumTxt(x)) + '<br><span style="color:#94a3b8">最後存檔：' + esc(fmtAt(x.at)) + '</span></button>';
    };
    var draw = function (o) {
      var h = '<div style="font-size:17px;font-weight:bold;color:#fde68a">要留哪一邊？</div><div style="color:#94a3b8;font-size:12px;margin-bottom:6px">這些角色兩台都各自玩過，分不出哪一邊比較新，請自己選。沒選到的那一邊會被蓋掉（還原前會自動備份）。</div>';
      div.forEach(function (r) { h += '<div style="margin:10px 0 4px;color:#c4b5fd;font-weight:bold">第 ' + r.slot + ' 格「' + esc(nm(r.dev)) + '」</div><div style="display:flex;gap:8px">' + card(r, 'device') + card(r, 'backup') + '</div>'; });
      if (pv.shared.length) {
        var sb = function (side, label) { var on = shared === side; return '<button type="button" data-fsv="s|' + side + '" style="flex:1;padding:8px 10px;border-radius:10px;border:1px solid ' + (on ? '#a78bfa' : '#334155') + ';background:' + (on ? 'rgba(76,29,149,.45)' : '#1e293b') + ';color:#e2e8f0;font-size:13px">' + (on ? '◉ ' : '○ ') + label + '</button>'; };
        h += '<div style="margin:12px 0 4px;color:#c4b5fd;font-weight:bold">' + esc(pv.shared.join('、')) + '</div><div style="color:#94a3b8;font-size:12px">兩台都有變動，選一邊：</div><div style="display:flex;gap:8px;margin-top:4px">' + sb('device', '這台的') + sb('backup', '備份的') + '</div>';
      }
      h += '<div style="display:flex;gap:8px;margin-top:14px"><button type="button" data-fsv="back" style="flex:1;padding:10px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#cbd5e1">返回</button><button type="button" data-fsv="go" style="flex:2;padding:10px;border-radius:10px;border:1px solid #a78bfa;background:linear-gradient(180deg,#7c3aed,#5b21b6);color:#fff;font-weight:bold">照這樣合併</button></div>';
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
      if (!window.LineageSaveGate) { note('存檔保護工具尚未載入，請重新開啟合併版。', true); return; }
      note('正在備份目前資料並還原…');
      window.LineageSaveGate.restoreFull(pack, opt).then(function () {
        try { localStorage.setItem('afk_mkt_restore', String(Date.now())); } catch (e) {}   
        note('✅ 已還原，操作前資料已保留，重新載入中…');
        setTimeout(function () { location.reload(); }, 900);
      }).catch(function (e) { note('❌ 還原未完成：' + String(e.message || '').replace(/。$/, '') + (e.causeCode ? '（' + ({ QuotaExceededError: '這台裝置的瀏覽器空間不夠', 22: '這台裝置的瀏覽器空間不夠', VERIFY: '寫入後讀回不一致', CONFLICT: '還原時資料被其他分頁改動' }[e.causeCode] || e.causeCode) + (e.failKey ? '；卡在 ' + e.failKey + '，' + Math.round((e.failSize || 0) / 1024) + 'K 字' : '') + (e.used ? '；目前已用 ' + Math.round(e.used / 1024) + 'K 字' : '') + '）' : '') + '。' + (VER ? '（程式版本 ' + VER.slice(0, 6) + '）' : '') + '可到「存檔與修復」查看操作前備份。', true); });
      return;
    }
    note('還原中…請不要關掉頁面。');
    var r = applyPack(pack);
    if (!r.ok) {
      note('❌ 還原沒有完成（' + r.err + '）。這台裝置的資料現在是不完整的，請重新匯入一次備份檔，或改用空間比較夠的裝置。', true);
      return;
    }
    try { localStorage.setItem('afk_mkt_restore', String(Date.now())); } catch (e) {}   
    note('✅ 已還原，重新載入中…');
    setTimeout(function () { try { location.reload(); } catch (e) {} }, 900);
  }

  function ask(message, onOk) {
    if (window.AFK_UI && AFK_UI.confirm) {
      AFK_UI.confirm({ title: '⚠️ 還原完整資料備份', message: message, align: 'left', okText: '我了解，繼續', cancelText: '取消', danger: true, onOk: onOk });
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
    
    return '<div class="fsv-warn">進度只存在這台裝置的瀏覽器裡，清除瀏覽器資料或換手機就會不見，記得定期匯出備份留一份。</div>'
      + '<div class="fsv-desc">把全部角色的進度存成一個檔案，換手機時一次搬完，也可以傳給作者查問題。</div>'
      + '<div class="fsv-btns">'
      + '<button id="m-fsv-exp" class="fsv-b fsv-go">📤 匯出備份</button>'
      + '<button id="m-fsv-imp" class="fsv-b fsv-danger">📥 還原備份</button>'
      + '</div>'
      + '<div id="m-fsv-note" class="fsv-note"></div>';
  }

  function openModal() {
    if (!on()) return;
    buildModal();
    if (_layer) return;
    var m = document.getElementById('m-fsv-modal'); if (!m) return;
    document.getElementById('m-fsv-body').innerHTML = renderBody();
    var e1 = document.getElementById('m-fsv-exp');
    if (e1) e1.addEventListener('click', function () {
      doExport().then(function (b) { if (b) note('✅ 已匯出：' + b.fname); });
    });
    var e2 = document.getElementById('m-fsv-imp');
    if (e2) e2.addEventListener('click', startRestore);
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
      + '<div id="m-fsv-head"><span id="m-fsv-title">💾 完整資料備份與還原</span><button id="m-fsv-close" title="關閉">✕</button></div>'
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
    AFK_SETTINGS.add({ label: '💾 完整資料備份與還原', onClick: openModal });
    window.__afkFullSaveOpen = openModal;
    try { console.log('[AFK-fullsave] hooks OK'); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
