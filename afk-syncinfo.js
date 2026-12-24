

(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('skin')) return;   

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  function injectCSS() {
    if (document.getElementById('afk-syncinfo-style')) return;
    var s = document.createElement('style');
    s.id = 'afk-syncinfo-style';
    s.textContent =
      '#afk-syncinfo,#afk-syncinfo-links{color:#64748b;font-size:12px;text-align:center;letter-spacing:.3px;line-height:1.6;}' +
      '.afk-si-row{margin-top:1px;}' +
      '.afk-si-link{color:#7dd3fc;text-decoration:underline;}' +
      '.afk-si-line{display:inline-block;margin-top:4px;padding:6px 14px;border-radius:8px;background:#06c755;color:#fff !important;font-size:1.25em;font-weight:700;text-decoration:none !important;line-height:1.3;}' +
      '.afk-si-dot{color:#475569;margin:0 5px;}' +
      
      '.afk-si-name{font-weight:bold;background:linear-gradient(90deg,#f472b6,#fb923c,#fde047,#34d399,#22d3ee,#a78bfa,#f472b6);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:afk-si-flow 6s linear infinite;}' +
      '@keyframes afk-si-flow{to{background-position:220% 0;}}';
    document.head.appendChild(s);
  }

  function init() {
    var menu = document.getElementById('main-menu');
    if (!menu) { console.warn('[AFK-syncinfo] \u627e\u4e0d\u5230 #main-menu,\u539f\u4f5c\u8005/\u6700\u5f8c\u540c\u6b65\u8cc7\u8a0a\u4e0d\u986f\u793a\u3002'); return; }
    if (document.getElementById('afk-syncinfo')) return;
    injectCSS();
    
    var foot = document.createElement('div');
    foot.id = 'afk-syncinfo';
    foot.innerHTML =
      '<div class="afk-si-row"><span class="afk-si-author">\u539f\u4f5c\u8005\uff1a<span class="afk-si-name">\u79cb\u73a5</span></span>' +
      '\uff08<a class="afk-si-link" href="https://shines871.github.io/idle-lineage-class/" target="_blank" rel="noopener">\u539f\u7248\u9023\u7d50</a>\uff09</div>' +
      '<div class="afk-si-row afk-si-linerow"><a class="afk-si-link afk-si-line" href="https://line.me/ti/g2/RRXPx6rMc8ZhxiuNSSziKtcjnhc2AXEPuIOpVA?utm_source=invitation&amp;utm_medium=link_copy&amp;utm_campaign=default" target="_blank" rel="noopener">\u52a0\u5165 LINE \u7fa4\u8a0e\u8ad6</a></div>' +
      '<div class="afk-si-row afk-si-verrow"><span class="afk-si-ver"></span></div>';
    menu.appendChild(foot);
    
    var links = document.createElement('div');
    links.id = 'afk-syncinfo-links';
    links.innerHTML =
      '<div class="afk-si-row"><a class="afk-si-link" href="https://forum.gamer.com.tw/C.php?bsn=84452&amp;snA=8362" target="_blank" rel="noopener">\u5df4\u54c8\u8a0e\u8ad6\u4e32</a>\uff08\u672c\u52a0\u639b\u7248\u767c\u5e03\u5728 <a class="afk-si-link" href="https://forum.gamer.com.tw/Co.php?bsn=84452&amp;sn=37297" target="_blank" rel="noopener">301</a> \u6a13\uff09</div>';
    menu.appendChild(links);
    console.log('[AFK-syncinfo] hooks OK \u2014 \u9996\u9801\u986f\u793a\u539f\u4f5c\u8005\u8207\u52a0\u639b\u7248\u7248\u672c\u865f\u3002');

    var verRow = foot.querySelector('.afk-si-verrow'), verEl = foot.querySelector('.afk-si-ver');
    
    var note = document.getElementById('login-server-note'), home = note && note.parentNode, mq = window.matchMedia('(max-width:600px),(pointer:coarse)');
    var place = function () { if (!note) return; if (mq.matches) foot.querySelector('.afk-si-linerow').after(note); else home.appendChild(note); };
    place(); if (mq.addEventListener) mq.addEventListener('change', place);
    verRow.style.display = 'none';   
    
    if (!/^https?:$/.test(location.protocol)) return;
    fetch('version.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j) return;
        if (j.ver) {    
          var lv = document.getElementById('login-version');
          if (lv) { lv.dataset.giranRelease = String(j.ver).replace(/^v/i, ''); lv.textContent = j.ver; }
          else if (verEl) { verEl.textContent = '\u7248\u672c ' + j.ver; verRow.style.display = ''; }
        }   
      })
      .catch(function () {   });
  }

  ready(init);
})();
