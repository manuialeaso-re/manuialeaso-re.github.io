

(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('storage')) return;   

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  
  var CAP_CHARS = 5 * 1024 * 1024;   
  function fmtKB(chars) { return (chars / 1024).toFixed(chars < 102.4 ? 2 : 1) + ' KB'; }

  
  var FORM_BADGE = { lz: '\u58d3\u7e2e', raw: '\u672a\u58d3\u7e2e', plain: '\u660e\u6587', empty: '' };

  
  function friendlyLabel(key) {
    var m, sfx = /_trad$/.test(key) ? '\uff08\u50b3\u7d71\u6a21\u5f0f\uff09' : (/_classic$/.test(key) ? '\uff08\u7d93\u5178\u6a21\u5f0f\uff09' : '');   
    if ((m = /^lineage_idle_save_(\d+)_bak$/.exec(key))) return '\u5b58\u6a94 ' + m[1] + ' \u7684\u532f\u5165\u524d\u5099\u4efd';
    if ((m = /^lineage_idle_save_(\d+)$/.exec(key))) return '\u5b58\u6a94 ' + m[1];
    if (/warehouse/i.test(key)) return '\u5171\u7528\u5009\u5eab' + sfx;
    if (/carddex/i.test(key)) return '\u5361\u7247\u6536\u96c6\u518a\uff08\u602a\u7269\u5361\u6536\u96c6\u9032\u5ea6\uff09' + sfx;       
    if (/equipdex/i.test(key)) return '\u88dd\u5099\u6536\u96c6\u518a\uff08\u88dd\u5099\u6536\u96c6\u9032\u5ea6\uff09' + sfx;         
    if (/mob_hp/i.test(key)) return '\u5834\u4e0a\u602a\u7269 HP\uff08\u6230\u9b25\u66ab\u5b58\uff09';
    if (/mob_status/i.test(key)) return '\u5834\u4e0a\u602a\u7269\u7570\u5e38\u72c0\u614b\uff08\u6230\u9b25\u66ab\u5b58\uff09';
    if (/vfx_off/i.test(key)) return '\u7279\u6548\u958b\u95dc\u8a2d\u5b9a';
    if (/combat_filter/i.test(key)) return '\u6230\u9b25\u8a0a\u606f\u904e\u6ffe\u8a2d\u5b9a';
    if (/audit_watch/i.test(key)) return '\u7d71\u8a08\u8ffd\u8e64\u6e05\u55ae';
    if (/^afk[-_]/i.test(key)) return '\u5916\u639b\u8a2d\u5b9a';
    return '';
  }

  
  
  
  
  
  function classifyForm(v) {
    if (!v) return 'empty';
    if (v.slice(0, 4) === 'LZ1:') return 'lz';
    if (v.slice(0, 5) === 'SIG1:') return 'raw';
    return 'plain';
  }

  function collect() {
    var rows = [], total = 0, rawChars = 0;
    for (var k in localStorage) {
      if (!Object.prototype.hasOwnProperty.call(localStorage, k)) continue;
      var v;
      try { v = localStorage.getItem(k); } catch (e) { v = ''; }
      var n = (k.length + (v ? v.length : 0));   
      var form = classifyForm(v);
      rows.push({ key: k, chars: n, form: form });
      total += n;
      if (form === 'raw') rawChars += n;   
    }
    rows.sort(function (a, b) { return b.chars - a.chars; });
    return { rows: rows, total: total, rawChars: rawChars };
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  function renderBody() {
    var data = collect();
    var maxChars = data.rows.length ? data.rows[0].chars : 1;
    var pctCap = (data.total / CAP_CHARS * 100);

    var html = '';
    html += '<div class="m-stg-total">' +
      '\u76ee\u524d\u5171\u7528 <b>' + fmtKB(data.total) + '</b>' +
      '<span class="m-stg-cap">\uff08\u7d04\u4f54 ~5 MB \u4e0a\u9650\u7684 ' + pctCap.toFixed(1) + '%\uff09</span>' +
      '<div class="m-stg-capbar"><div class="m-stg-capbar-fill" style="width:' + Math.min(100, pctCap).toFixed(1) + '%"></div></div>' +
      '</div>';

    
    
    if (data.rawChars > 0) {
      html += '<div class="m-stg-warn">\u26a0 \u5176\u4e2d <b>' + fmtKB(data.rawChars) + '</b> \u7684\u5b58\u6a94\u662f\u300c<b>\u672a\u58d3\u7e2e</b>\u300d\u72c0\u614b' +
        '\uff08\u4e0b\u65b9\u6a19\u7d05 <span class="m-stg-form m-stg-form-raw">\u672a\u58d3\u7e2e</span> \u7684\u9805\u76ee\uff09\u3002\u6b63\u5e38\u6703\u81ea\u52d5\u58d3\u7e2e\u6210\u539f\u672c\u7684\u7d04 1/10,' +
        '\u58d3\u7e2e\u6c92\u751f\u6548\u6642\u7a7a\u9593\u6703\u88ab\u704c\u7206\u3002\u53ef\u5230\u9996\u9801\u5de6\u4e0a\u89d2 <b>\ud83c\udf9a\ufe0f \u4ecb\u9762</b> \u6253\u958b <b>\u300c\u5b58\u6a94\u5373\u6642\u58d3\u7e2e\u300d</b>,'
        + '\u4e4b\u5f8c\u6bcf\u6b21\u5b58\u6a94\u90fd\u6703\u7576\u5834\u58d3\u597d(\u4e0d\u518d\u7559\u672a\u58d3\u7e2e),\u4f54\u7528\u7e2e\u5230\u7d04 1/10\u3002<br>'
        + '<b>\u7f3a\u9ede</b>:\u58d3\u7e2e\u6539\u6210\u5b58\u6a94\u7684\u7576\u4e0b\u505a,\u6bcf\u6b21\u5b58\u6a94\u6703\u591a\u82b1\u4e00\u9ede\u6642\u9593'
        + '(\u684c\u6a5f\u7d04 0.02~0.1 \u79d2\u5e7e\u4e4e\u7121\u611f;\u624b\u6a5f\u5927\u5b58\u6a94\u53ef\u80fd\u5230 0.4 \u79d2,\u5b58\u6a94\u77ac\u9593\u5076\u723e\u6703\u5c0f\u5361\u4e00\u4e0b)\u3002'
        + '\u7a7a\u9593\u6c92\u554f\u984c\u7684\u4eba\u4e0d\u7528\u958b\u3002</div>';
    }

    if (data.rows.length) html += '<button id="m-stg-copy" class="m-stg-copybtn">\ud83d\udccb \u8907\u88fd\u5b8c\u6574\u6e05\u55ae</button>';

    if (!data.rows.length) {
      html += '<div class="m-stg-empty">localStorage \u76ee\u524d\u662f\u7a7a\u7684\uff08\u6c92\u6709\u4efb\u4f55\u5b58\u6a94\uff09\u3002</div>';
    } else {
      html += '<div class="m-stg-list">';
      data.rows.forEach(function (r) {
        var lbl = friendlyLabel(r.key);
        var share = r.chars / data.total * 100;
        var barW = r.chars / maxChars * 100;
        var badge = FORM_BADGE[r.form];
        var badgeHtml = badge ? '<span class="m-stg-form m-stg-form-' + r.form + '">' + badge + '</span>' : '';
        html += '<div class="m-stg-item">' +
          '<div class="m-stg-item-head">' +
            '<span class="m-stg-key" title="' + esc(r.key) + '">' + badgeHtml + esc(r.key) + (lbl ? ' <span class="m-stg-lbl">' + esc(lbl) + '</span>' : '') + '</span>' +
            '<span class="m-stg-size">' + fmtKB(r.chars) + '</span>' +
          '</div>' +
          '<div class="m-stg-bar"><div class="m-stg-bar-fill" style="width:' + barW.toFixed(1) + '%"></div></div>' +
          '<div class="m-stg-share">' + share.toFixed(1) + '% of \u5df2\u7528</div>' +
        '</div>';
      });
      html += '</div>';
    }
    html += '<div class="m-stg-foot">\u7d14\u6aa2\u67e5\u3001\u4e0d\u6703\u66f4\u52d5\u4efb\u4f55\u8cc7\u6599\u3002\u5b58\u6a94\u7531\u539f\u4f5c\u8005\u7ba1\u7406,\u672c\u9801\u53ea\u662f\u8b93\u4f60\u770b\u7528\u91cf\u3002</div>';
    return html;
  }

  
  function buildReportText(data) {
    var lines = [];
    lines.push('\u5b58\u6a94\u7a7a\u9593\u7528\u91cf  \u7e3d\u8a08 ' + fmtKB(data.total) + '\uff08' + (data.total / CAP_CHARS * 100).toFixed(1) + '% of ~5MB\uff09'
      + (data.rawChars > 0 ? '  \u672a\u58d3\u7e2e ' + fmtKB(data.rawChars) : ''));
    lines.push('----');
    data.rows.forEach(function (r) {
      var tag = FORM_BADGE[r.form] || r.form || '?';
      var lbl = friendlyLabel(r.key);
      lines.push('[' + tag + '] ' + fmtKB(r.chars) + '  ' + r.key + (lbl ? '  (' + lbl + ')' : ''));
    });
    return lines.join('\n');
  }
  function _copyFallback(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.focus(); ta.select();
      document.execCommand('copy'); ta.remove();
      return true;
    } catch (e) { return false; }
  }
  function copyReport() {
    var text = buildReportText(collect());
    var btn = document.getElementById('m-stg-copy');
    var flash = function (msg) { if (btn) { btn.textContent = msg; setTimeout(function () { btn.textContent = '\ud83d\udccb \u8907\u88fd\u5b8c\u6574\u6e05\u55ae'; }, 1600); } };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { flash('\u2713 \u5df2\u8907\u88fd'); },
        function () { flash(_copyFallback(text) ? '\u2713 \u5df2\u8907\u88fd' : '\u8907\u88fd\u5931\u6557,\u8acb\u624b\u52d5\u9078\u53d6'); });
    } else {
      flash(_copyFallback(text) ? '\u2713 \u5df2\u8907\u88fd' : '\u8907\u88fd\u5931\u6557,\u8acb\u624b\u52d5\u9078\u53d6');
    }
  }

  var _layer = null;
  function openModal() {
    var m = document.getElementById('m-stg-modal'); if (!m) return;
    if (_layer) return;   
    document.getElementById('m-stg-body').innerHTML = renderBody();
    var cb = document.getElementById('m-stg-copy'); if (cb) cb.addEventListener('click', copyReport);
    m.classList.add('open');
    _layer = window.AFK_UI ? AFK_UI.openLayer(hideModal) : null;   
  }
  function hideModal() { var m = document.getElementById('m-stg-modal'); if (m) m.classList.remove('open'); _layer = null; }   
  function closeModal() { if (_layer && window.AFK_UI) AFK_UI.closeLayer(_layer); else hideModal(); }   

  
  var MENU_ITEMS = [
    { label: '\ud83d\udd0d \u6aa2\u67e5\u5b58\u6a94\u5927\u5c0f', onClick: openModal }
  ];

  function buildModal() {
    if (document.getElementById('m-stg-modal')) return;
    var modal = document.createElement('div');
    modal.id = 'm-stg-modal';
    modal.innerHTML =
      '<div id="m-stg-card">' +
        '<div id="m-stg-head">' +
          '<span id="m-stg-title">\ud83d\udce6 \u5b58\u6a94\u7a7a\u9593\u7528\u91cf</span>' +
          '<button id="m-stg-close" title="\u95dc\u9589">\u2715</button>' +
        '</div>' +
        '<div id="m-stg-body"></div>' +
      '</div>';
    document.body.appendChild(modal);
    document.getElementById('m-stg-close').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    
  }

  function injectCSS() {
    if (document.getElementById('m-stg-style')) return;
    var s = document.createElement('style');
    s.id = 'm-stg-style';
    s.textContent = [
       
      '#afk-stg-wrap{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;margin-top:-6px;}',
      '#afk-stg-gear{background:#1e293b;border:1px solid #334155;color:#cbd5e1;border-radius:8px;font-size:13px;font-weight:bold;padding:5px 14px;cursor:pointer;font-family:inherit;line-height:1.2;}',
      '#afk-stg-gear:hover{background:#273449;color:#e2e8f0;}',
      '#afk-stg-gear.on{background:#273449;color:#fcd34d;border-color:#475569;}',
       
      '#afk-stg-menu{display:none;position:absolute;bottom:100%;left:50%;transform:translateX(-50%);margin-bottom:8px;z-index:1001;flex-direction:column;gap:4px;background:#0f172a;border:1px solid #334155;border-radius:10px;padding:6px;box-shadow:0 -8px 30px rgba(0,0,0,.55);min-width:200px;}',
      '#afk-stg-menu.open{display:flex;}',
      '#afk-stg-menu button{background:transparent;border:1px solid transparent;color:#e2e8f0;border-radius:7px;padding:8px 12px;font-size:14px;text-align:left;cursor:pointer;font-family:inherit;}',
      '#afk-stg-menu button:hover{background:#1e293b;border-color:#334155;}',
       
      '#m-stg-modal{display:none;position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:1000;background:rgba(2,6,23,0.82);align-items:flex-start;justify-content:center;padding:24px 12px;font-family:system-ui,"Segoe UI",sans-serif;}',
      '#m-stg-modal.open{display:flex;}',
      '#m-stg-card{width:min(560px,96vw);max-height:calc(100dvh - var(--orig-bar-h,0px) - 48px);display:flex;flex-direction:column;background:#0f172a;border:1px solid #334155;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.6);overflow:hidden;}',
      '#m-stg-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid #1e293b;flex:0 0 auto;}',
      '#m-stg-title{font-size:16px;font-weight:bold;color:#fff;}',
      '#m-stg-close{width:34px;height:34px;border:1px solid #334155;background:#1e293b;color:#e2e8f0;border-radius:8px;font-size:15px;cursor:pointer;line-height:1;}',
      '#m-stg-close:active{background:#334155;}',
      '#m-stg-body{flex:1 1 auto;overflow-y:auto;padding:14px;}',
      '.m-stg-total{color:#cbd5e1;font-size:14px;margin-bottom:12px;}',
      '.m-stg-total b{color:#fcd34d;font-size:16px;}',
      '.m-stg-cap{color:#94a3b8;font-size:12.5px;margin-left:4px;}',
      '.m-stg-capbar{height:8px;background:#1e293b;border-radius:5px;overflow:hidden;margin-top:7px;}',
      '.m-stg-capbar-fill{height:100%;background:linear-gradient(90deg,#22c55e,#eab308,#ef4444);}',
      '.m-stg-warn{margin-top:10px;padding:9px 11px;background:#450a0a;border:1px solid #b91c1c;border-radius:8px;color:#fecaca;font-size:12.5px;line-height:1.7;}',
      '.m-stg-warn b{color:#fca5a5;}',
       
      '.m-stg-form{display:inline-block;font-family:system-ui,"Segoe UI",sans-serif;font-size:10.5px;font-weight:bold;padding:1px 6px;border-radius:6px;margin-right:6px;white-space:nowrap;vertical-align:1px;}',
      '.m-stg-form-lz{background:#064e3b;color:#6ee7b7;}',
      '.m-stg-form-raw{background:#7f1d1d;color:#fecaca;}',
      '.m-stg-form-plain{background:#1e293b;color:#94a3b8;}',
      '.m-stg-copybtn{display:block;width:100%;margin:0 0 12px;padding:9px 12px;background:#1e293b;border:1px solid #334155;color:#93c5fd;border-radius:8px;font-size:13px;font-weight:bold;cursor:pointer;font-family:inherit;}',
      '.m-stg-copybtn:hover{background:#273449;color:#bfdbfe;}',
      '.m-stg-copybtn:active{background:#334155;}',
      '.m-stg-list{display:flex;flex-direction:column;gap:9px;}',
      '.m-stg-item{background:#111c30;border:1px solid #1e293b;border-radius:9px;padding:9px 11px;}',
      '.m-stg-item-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;}',
      '.m-stg-key{font-size:13px;color:#e2e8f0;word-break:break-all;font-family:ui-monospace,Menlo,Consolas,monospace;}',
      '.m-stg-lbl{font-family:system-ui,"Segoe UI",sans-serif;color:#7dd3fc;font-size:12px;}',
      '.m-stg-size{flex:0 0 auto;font-size:14px;font-weight:bold;color:#fcd34d;white-space:nowrap;}',
      '.m-stg-bar{height:6px;background:#1e293b;border-radius:4px;overflow:hidden;margin:7px 0 3px;}',
      '.m-stg-bar-fill{height:100%;background:#38bdf8;}',
      '.m-stg-share{font-size:11.5px;color:#64748b;}',
      '.m-stg-empty{color:#94a3b8;text-align:center;padding:20px 8px;font-size:14px;}',
      '.m-stg-foot{color:#64748b;font-size:12px;text-align:center;margin-top:14px;line-height:1.6;}'
    ].join('');
    document.head.appendChild(s);
  }

  function init() {
    var menu = document.getElementById('main-menu');
    if (!menu) { console.warn('[AFK-storage] \u627e\u4e0d\u5230 #main-menu,\u8a2d\u5b9a\u9215\u505c\u7528\u3002'); return; }
    if (document.getElementById('afk-stg-wrap')) return;
    injectCSS();
    buildModal();

    var wrap = document.createElement('div');
    wrap.id = 'afk-stg-wrap';
    var gear = document.createElement('button');
    gear.id = 'afk-stg-gear';
    gear.type = 'button';
    gear.textContent = '\u2699 \u5176\u4ed6\u529f\u80fd';
    var list = document.createElement('div');
    list.id = 'afk-stg-menu';
    wrap.appendChild(gear);
    wrap.appendChild(list);
    menu.appendChild(wrap);

    
    
    function renderMenu() {
      var ext = (window.AFK_SETTINGS && AFK_SETTINGS._items) || [];
      list.innerHTML = '';
      ext.concat(MENU_ITEMS).forEach(function (it) {
        if (it.visible && !it.visible()) return;
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = it.label;
        b.addEventListener('click', function () { closeMenu(); it.onClick(); });
        list.appendChild(b);
      });
    }
    var menuLayer = null;
    function dismissMenu() { menuLayer = null; list.classList.remove('open'); gear.classList.remove('on'); wrap.appendChild(list); }
    function closeMenu() { if (menuLayer && window.AFK_UI) AFK_UI.closeLayer(menuLayer); else dismissMenu(); }
    function openMenu() {
      renderMenu();
      var closeButton = document.createElement('button'); closeButton.id = 'afk-stg-close'; closeButton.type = 'button'; closeButton.textContent = '\u95dc\u9589\u9078\u55ae'; closeButton.addEventListener('click', closeMenu); list.appendChild(closeButton);
      
      document.body.appendChild(list); list.classList.add('open'); gear.classList.add('on');
      if (window.AFK_UI && AFK_UI.openLayer) menuLayer = AFK_UI.openLayer(dismissMenu);
    }
    gear.addEventListener('click', function (e) {
      e.stopPropagation();
      if (list.classList.contains('open')) closeMenu(); else openMenu();
    });
    
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target) && !list.contains(e.target)) closeMenu(); });

    console.log('[AFK-storage] hooks OK \u2014 \u9996\u9801\u8a2d\u5b9a\u9215(\u6aa2\u67e5\u5b58\u6a94\u5927\u5c0f)\u5df2\u555f\u7528\u3002');
  }

  ready(init);
})();
