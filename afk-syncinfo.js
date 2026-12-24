

(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('skin')) return;   

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  
  
  function fmtUpdTime(buildAt, build) {
    if (buildAt && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(buildAt)) return buildAt;
    var m = /^(\d{2})(\d{2})-(\d{2})(\d{2})$/.exec(build || '');
    return m ? (m[1] + '/' + m[2] + ' ' + m[3] + ':' + m[4]) : '';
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
    if (!menu) { console.warn('[AFK-syncinfo] 找不到 #main-menu,原作者/最後同步資訊不顯示。'); return; }
    if (document.getElementById('afk-syncinfo')) return;
    injectCSS();
    
    var foot = document.createElement('div');
    foot.id = 'afk-syncinfo';
    foot.innerHTML =
      '<div class="afk-si-row"><span class="afk-si-author">原作者：<span class="afk-si-name">秋玥</span></span>' +
      '（<a class="afk-si-link" href="https://shines871.github.io/idle-lineage-class/" target="_blank" rel="noopener">原版連結</a>）</div>' +
      '<div class="afk-si-row afk-si-linerow"><a class="afk-si-link afk-si-line" href="https://line.me/ti/g2/RRXPx6rMc8ZhxiuNSSziKtcjnhc2AXEPuIOpVA?utm_source=invitation&amp;utm_medium=link_copy&amp;utm_campaign=default" target="_blank" rel="noopener">加入 LINE 群討論</a></div>' +
      '<div class="afk-si-row afk-si-verrow"><span class="afk-si-ver"></span></div>' +
      '<div class="afk-si-row afk-si-updrow"><span class="afk-si-upd"></span></div>';
    menu.appendChild(foot);
    
    var links = document.createElement('div');
    links.id = 'afk-syncinfo-links';
    links.innerHTML =
      '<div class="afk-si-row"><a class="afk-si-link" href="https://forum.gamer.com.tw/C.php?bsn=84452&amp;snA=8362" target="_blank" rel="noopener">巴哈討論串</a>（本加掛版發布在 <a class="afk-si-link" href="https://forum.gamer.com.tw/Co.php?bsn=84452&amp;sn=37297" target="_blank" rel="noopener">301</a> 樓）</div>';
    menu.appendChild(links);
    console.log('[AFK-syncinfo] hooks OK — 首頁顯示原作者與加掛版版本號。');

    var verRow = foot.querySelector('.afk-si-verrow'), verEl = foot.querySelector('.afk-si-ver');
    var updRow = foot.querySelector('.afk-si-updrow'), updEl = foot.querySelector('.afk-si-upd');
    verRow.style.display = 'none'; updRow.style.display = 'none';   
    
    
    
    
    if (!/^https?:$/.test(location.protocol)) return;
    fetch('version.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j) return;
        if (j.ver) {    
          var lv = document.getElementById('login-version');
          if (lv) { lv.dataset.giranRelease = String(j.ver).replace(/^v/i, ''); lv.textContent = j.ver; }
          else if (verEl) { verEl.textContent = '版本 ' + j.ver; verRow.style.display = ''; }
        }   
        var t = fmtUpdTime(j.upstreamAt || j.buildAt, j.build);
        if (t) { updEl.innerHTML = '最後同步原版 ' + t; updRow.style.display = ''; }
      })
      .catch(function () {   });
  }

  ready(init);
})();
