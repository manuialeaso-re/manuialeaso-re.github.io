 
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('skin')) return;   

  
  
  var FRAME_ORDER = ['#afk-syncinfo', '.m-dex-entry-row', '.m-wiki-entry-row', '#afk-syncinfo-links', '#afk-stg-wrap'];

  
  
  
  
  function isMobileNow() {
    if (document.body.classList.contains('m-mobile')) return true;
    try {
      if (window.__afkm && typeof window.__afkm.isMobile === 'boolean') return window.__afkm.isMobile;
      return (window.matchMedia && matchMedia('(pointer:coarse)').matches) || (window.innerWidth || 9999) <= 820;
    } catch (e) { return false; }
  }

  
  var CSS = [
     
     
    '#afk-brand-badge{position:absolute;left:50%;bottom:-34px;transform:translateX(-50%);z-index:6;pointer-events:none;}',
    '#afk-brand-badge .afk-brand-inner{position:relative;display:inline-block;padding:9px 26px 7px;animation:afkBrandFloat 3.2s ease-in-out infinite;}',
    '#afk-brand-badge .afk-brand-text{position:relative;z-index:1;font-size:15px;font-weight:800;letter-spacing:2px;color:#fde68a;text-shadow:0 1px 2px rgba(0,0,0,.75),0 0 6px rgba(0,0,0,.4);white-space:nowrap;}',
     
    '#afk-brand-badge .afk-cloud{position:absolute;left:0;right:0;top:30%;bottom:10%;opacity:.5;filter:drop-shadow(0 2px 5px rgba(0,0,0,.4));}',
    '#afk-brand-badge .afk-cloud,#afk-brand-badge .afk-cloud::before,#afk-brand-badge .afk-cloud::after{background:#e6ecf7;border-radius:999px;}',
    '#afk-brand-badge .afk-cloud::before{content:"";position:absolute;width:38%;height:155%;left:11%;top:-82%;border-radius:50%;}',
    '#afk-brand-badge .afk-cloud::after{content:"";position:absolute;width:50%;height:180%;right:7%;top:-100%;border-radius:50%;}',
    '@keyframes afkBrandFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}',
    

    'body:not(.m-mobile) #afk-brand-badge{position:static;left:auto;bottom:auto;transform:none;display:block;margin:6px auto 0;text-align:center;}',
     
    'body.m-mobile #afk-brand-badge .afk-brand-text{font-size:13px;letter-spacing:1px;}',

    

    '#main-menu .m-dex-entry-row > button,#main-menu .m-wiki-entry-row > button,#main-menu #afk-stg-gear,',
    '#afk-plugin-panel .m-dex-entry-row > button,#afk-plugin-panel .m-wiki-entry-row > button,#afk-plugin-panel #afk-stg-gear{',
      'border-color:#b68a39;background:linear-gradient(180deg,rgba(35,55,83,.94),rgba(10,22,42,.96));',
      'color:#f8e7bb;text-shadow:0 1px 2px #000;box-shadow:inset 0 0 9px rgba(116,165,219,.35),0 2px 5px #000;}',
    '#main-menu .m-dex-entry-row > button:hover,#main-menu .m-wiki-entry-row > button:hover,#main-menu #afk-stg-gear:hover,',
    '#afk-plugin-panel .m-dex-entry-row > button:hover,#afk-plugin-panel .m-wiki-entry-row > button:hover,#afk-plugin-panel #afk-stg-gear:hover{filter:brightness(1.18);}',
     
    '#main-menu .m-dex-entry-main,#main-menu .m-wiki-entry-main{',
      'padding:clamp(5px,.72vw,11px) 4px;font-size:clamp(9px,1.03vw,16px);line-height:1.1;}',
     
    'body.m-mobile #main-menu .m-dex-entry-main,body.m-mobile #main-menu .m-wiki-entry-main{',
      'font-size:16px;padding:14px 12px;}',
     
    '#main-menu .m-dex-entry-newtab,#main-menu .m-wiki-entry-newtab{padding-top:0;padding-bottom:0;}',
     
    'body.m-mobile #main-menu .m-dex-entry-row,body.m-mobile #main-menu .m-wiki-entry-row{display:flex !important;gap:8px;align-items:stretch;width:100% !important;max-width:none !important;margin:0 auto 12px !important;}',
    'body.m-mobile #main-menu .m-dex-entry-main,body.m-mobile #main-menu .m-wiki-entry-main{flex:1 1 auto !important;width:auto !important;max-width:none !important;margin:0 !important;}',
    'body.m-mobile #main-menu .m-dex-entry-newtab,body.m-mobile #main-menu .m-wiki-entry-newtab{flex:0 0 64px !important;width:64px !important;max-width:none !important;margin:0 !important;font-size:20px;}',

    

    '#afk-plugin-panel{position:absolute;z-index:5;left:5.8%;width:25.4%;top:21.8%;bottom:59.8%;',
      'display:flex;flex-direction:column;align-items:center;justify-content:flex-end;',
      'gap:.3em;font-size:clamp(8px,min(1.25vh,.94vw),16px);}',
    

    '#main-menu.hidden ~ #afk-plugin-panel{display:none;}',
    

    '#afk-plugin-panel .m-dex-entry-row,#afk-plugin-panel .m-wiki-entry-row{display:flex;gap:.45em;align-items:stretch;justify-content:center;width:100%;}',
    '#afk-plugin-panel .m-dex-entry-row > button,#afk-plugin-panel .m-wiki-entry-row > button{width:auto !important;max-width:none !important;}',
    '#afk-plugin-panel .m-dex-entry-main,#afk-plugin-panel .m-wiki-entry-main{flex:1 1 auto;padding:.36em .3em;font-size:.95em;line-height:1.12;}',
    '#afk-plugin-panel .m-dex-entry-newtab,#afk-plugin-panel .m-wiki-entry-newtab{flex:0 0 auto;padding:0 .7em;font-size:1.05em;line-height:1;}',
    '#afk-plugin-panel #afk-syncinfo,#afk-plugin-panel #afk-syncinfo-links{font-size:.86em;line-height:1.42;}',
    '#afk-plugin-panel #afk-stg-wrap{margin-top:0;}',
    '#afk-plugin-panel #afk-stg-gear{font-size:.86em;padding:.24em 1em;border-radius:.55em;}',
    

    '#afk-plugin-panel #afk-stg-menu{top:100%;bottom:auto;margin:.6em 0 0;max-height:min(56vh,42vw);overflow-y:auto;box-shadow:0 8px 30px rgba(0,0,0,.55);}',

    

    

    '#afk-marquee{position:relative;flex:0 0 auto;width:100%;max-width:34rem;min-height:30px;margin:0 auto;overflow:hidden;border-radius:8px;border:1px solid rgba(230,110,110,.5);background:linear-gradient(180deg,rgba(96,16,16,.82),rgba(58,8,8,.82));padding:6px 0;box-shadow:inset 0 0 14px rgba(0,0,0,.35);}',
    

    '#afk-marquee{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 26px,#000 calc(100% - 26px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 26px,#000 calc(100% - 26px),transparent 100%);}',
    

    '#afk-marquee .afk-mq-track{display:flex;width:max-content;animation:afkMq 26s linear infinite;}',
    '#afk-marquee .afk-mq-seg{flex:0 0 auto;white-space:nowrap;padding:0 1.8rem;font-size:13px;font-weight:700;letter-spacing:1px;color:#fff2f2;text-shadow:0 1px 2px #000,0 0 4px rgba(0,0,0,.8);}',
    '#afk-marquee:hover .afk-mq-track{animation-play-state:paused;}',
    '@keyframes afkMq{from{transform:translateX(0)}to{transform:translateX(-50%)}}',
    'body.m-mobile #afk-marquee{max-width:94%;}',
    'body.m-mobile #afk-marquee .afk-mq-seg{font-size:12px;letter-spacing:.5px;padding:0 1.3rem;}',
    ''
  ].join('');

  
  var MARQUEE_TEXT = '\u4f3a\u670d\u5668\u6c38\u4e45\u958b\u653e\uff0c\u4f46\u4e0d\u518d\u8ddf\u9032\u539f\u4f5c\u8005\u7248\u672c';

  function injectCss() {
    if (document.getElementById('afk-skin-css')) return;
    var s = document.createElement('style'); s.id = 'afk-skin-css'; s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  
  function ensureBadge() {
    var cs = document.getElementById('creation-screen'); if (!cs) return;
    if (document.querySelector('#login-version[data-giran-release]') || document.getElementById('afk-brand-badge')) return;
    
    var h1 = cs.querySelector('h1');
    var header = h1 ? h1.parentElement : cs;
    header.style.position = 'relative';   
    var b = document.createElement('div'); b.id = 'afk-brand-badge';
    b.innerHTML = '<span class="afk-brand-inner"><span class="afk-cloud"></span><span class="afk-brand-text">\u52a0\u639b\u7248</span></span>';
    header.appendChild(b);
  }

  
  
  
  
  function ensureMarquee() {
    if (document.getElementById('afk-marquee')) return;
    var menu = document.getElementById('main-menu'); if (!menu) return;
    var mq = document.createElement('div'); mq.id = 'afk-marquee';
    var track = document.createElement('div'); track.className = 'afk-mq-track';
    for (var i = 0; i < 2; i++) {   
      var seg = document.createElement('span'); seg.className = 'afk-mq-seg';
      if (i === 1) seg.setAttribute('aria-hidden', 'true');
      seg.textContent = MARQUEE_TEXT;
      track.appendChild(seg);
    }
    mq.appendChild(track);
    menu.insertBefore(mq, menu.firstChild);
  }

  
  
  var _busy = false;
  function entries() {
    var els = [];
    FRAME_ORDER.forEach(function (s) { var el = document.querySelector(s); if (el) els.push(el); });
    return els;
  }
  function orderInto(host, els) {
    var ok = true;
    for (var i = 0; i < els.length; i++) {
      if (els[i].parentElement !== host) { ok = false; break; }
      if (i && !(els[i - 1].compareDocumentPosition(els[i]) & Node.DOCUMENT_POSITION_FOLLOWING)) { ok = false; break; }
    }
    if (!ok) els.forEach(function (el) { host.appendChild(el); });
  }

  
  function ensureInline(menu) {
    var els = entries();
    if (els.length) orderInto(menu, els);
  }

  
  function ensurePanel(menu) {
    var stage = document.getElementById('login-art-stage');
    if (!stage) { ensureInline(menu); return; }   
    var els = entries();
    if (!els.length) return;   
    var panel = document.getElementById('afk-plugin-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'afk-plugin-panel';
      stage.appendChild(panel);   
    }
    orderInto(panel, els);
  }

  
  function teardownPanel(menu) {
    var panel = document.getElementById('afk-plugin-panel');
    if (!panel) return;
    while (panel.firstChild) menu.appendChild(panel.firstChild);
    panel.remove();
  }

  function apply() {
    if (_busy) return; _busy = true;
    try {
      injectCss();   
      var menu = document.getElementById('main-menu');
      if (menu) {
        if (isMobileNow()) { teardownPanel(menu); ensureInline(menu); }
        else ensurePanel(menu);
      }
    } catch (e) {   }
    _busy = false;
  }

  
  function start() {
    apply();
    var menu = document.getElementById('main-menu');
    if (menu && window.MutationObserver) {
      var obs = new MutationObserver(function () { apply(); });
      obs.observe(menu, { childList: true });
    }
    
    var n = 0, iv = setInterval(function () { apply(); if (++n > 20) clearInterval(iv); }, 300);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  console.log('[AFK-skin] hooks OK');
})();

}catch(e){try{console.error("[pack] afk-skin.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('sets')) return;
  if (typeof DB === 'undefined' || !DB.items || typeof MOB_DROPS === 'undefined') { console.warn('[AFK-sets] \u627e\u4e0d\u5230\u8cc7\u6599\u5eab\uff0c\u7565\u904e'); return; }

  
  var I = {};   
  var add = function (id, o) { o.gachaWeight = 0; if (o.safe == null) o.safe = 4; if (!o.req) o.req = 'all'; I[id] = o; if (!DB.items[id]) DB.items[id] = o; return id; };
  var arm = function (slot) { return { type: 'arm', slot: slot }; };
  var mk = function (id, n, slot, ac, extra, set, d) {
    var isAcc = slot === 'ring' || slot === 'amulet' || slot === 'belt' || slot === 'ear';
    var o = Object.assign({ n: n, type: isAcc ? 'acc' : 'arm', slot: slot, ac: ac, p: 20000 }, extra || {});
    o.set = set; o.d = (d ? d + '\u3000' : '') + '\u3010' + SETNAME[set] + '\u3011';
    return add(id, o);
  };
  var SETNAME = {
    kenrauhel: '\u53cd\u738b\u5957\u88dd', cerenis: '\u8cfd\u5c3c\u65af\u5957\u88dd', yahee: '\u706b\u7130\u4e4b\u5f71\u5957\u88dd', wet: '\u6ce1\u6c34\u5957\u88dd', mutation: '\u66b4\u8d70\u7684\u8b8a\u7570\u5957\u88dd', sihon: '\u5c4d\u9b42\u5957\u88dd',
    vigor: '\u71df\u990a\u6eff\u5206\u5957\u88dd', old_bone: '\u61f7\u5ff5\u7684\u9ab7\u9acf\u5957\u88dd', old_gnome: '\u61f7\u5ff5\u7684\u4f8f\u5112\u5957\u88dd', old_oasis: '\u61f7\u5ff5\u7684\u6b50\u897f\u65af\u5957\u88dd',
    love: '\u6148\u611b\u98fe\u54c1', miracle: '\u5947\u8e5f\u98fe\u54c1', hope: '\u5e0c\u671b\u98fe\u54c1', luck: '\u5e78\u904b\u98fe\u54c1', passion: '\u71b1\u60c5\u98fe\u54c1', truth: '\u771f\u5be6\u98fe\u54c1',
    w11: '11\u9031\u5e74\u767d\u8272\u98fe\u54c1', b11: '11\u9031\u5e74\u9ed1\u8272\u98fe\u54c1', r11: '11\u9031\u5e74\u7d05\u8272\u98fe\u54c1', trainee: '\u4fee\u7df4\u8005\u5957\u88dd'
  };
  
  mk('afk_set_kr_helm', '\u53cd\u738b\u982d\u76d4', 'helm', 3, { req: 'royal', p: 60000, legend: true }, 'kenrauhel', '\u53cd\u738b\u80af\u6069\u7684\u982d\u76d4\u3002');
  mk('afk_set_kr_armor', '\u53cd\u738b\u76d4\u7532', 'armor', 8, { req: 'royal', p: 150000, legend: true }, 'kenrauhel', '\u53cd\u738b\u80af\u6069\u7684\u76d4\u7532\u3002');
  mk('afk_set_kr_gloves', '\u53cd\u738b\u624b\u5957', 'gloves', 2, { req: 'royal', p: 40000, legend: true }, 'kenrauhel', '\u53cd\u738b\u80af\u6069\u7684\u624b\u5957\u3002');
  mk('afk_set_kr_boots', '\u53cd\u738b\u9577\u9774', 'boots', 3, { req: 'royal', p: 50000, legend: true }, 'kenrauhel', '\u53cd\u738b\u80af\u6069\u7684\u9577\u9774\u3002');
  
  mk('afk_set_ce_circlet', '\u8cfd\u5c3c\u65af\u982d\u7b8d', 'helm', 3, { req: 'mage', p: 60000, legend: true }, 'cerenis', '\u9b54\u5973\u8cfd\u5c3c\u65af\u7684\u982d\u7b8d\u3002');
  mk('afk_set_ce_robe', '\u8cfd\u5c3c\u65af\u6597\u7bf7', 'armor', 5, { req: 'mage', p: 120000, legend: true }, 'cerenis', '\u9b54\u5973\u8cfd\u5c3c\u65af\u7684\u9577\u888d\u3002');
  mk('afk_set_ce_gloves', '\u8cfd\u5c3c\u65af\u624b\u5957', 'gloves', 1, { req: 'mage', p: 40000, legend: true }, 'cerenis', '\u9b54\u5973\u8cfd\u5c3c\u65af\u7684\u624b\u5957\u3002');
  mk('afk_set_ce_boots', '\u8cfd\u5c3c\u65af\u9577\u9774', 'boots', 2, { req: 'mage', p: 50000, legend: true }, 'cerenis', '\u9b54\u5973\u8cfd\u5c3c\u65af\u7684\u9577\u9774\u3002');
  
  var YH = { safe: 0, p: 100000, legend: true, noTrade: true };
  mk('afk_set_yh_shirt', '\u706b\u7130\u4e4b\u5f71\u896f\u886b', 'tshirt', 0, YH, 'yahee', '\u708e\u9b54\u9435\u5320\u4ee5\u706b\u7130\u4e4b\u5f71\u7684\u907a\u9ab8\u935b\u9020\u3002');
  mk('afk_set_yh_helm', '\u706b\u7130\u4e4b\u5f71\u982d\u76d4', 'helm', 0, YH, 'yahee', '\u708e\u9b54\u9435\u5320\u4ee5\u706b\u7130\u4e4b\u5f71\u7684\u907a\u9ab8\u935b\u9020\u3002');
  mk('afk_set_yh_armor', '\u706b\u7130\u4e4b\u5f71\u76d4\u7532', 'armor', 0, YH, 'yahee', '\u708e\u9b54\u9435\u5320\u4ee5\u706b\u7130\u4e4b\u5f71\u7684\u907a\u9ab8\u935b\u9020\u3002');
  mk('afk_set_yh_cloak', '\u706b\u7130\u4e4b\u5f71\u6597\u7bf7', 'cloak', 0, YH, 'yahee', '\u708e\u9b54\u9435\u5320\u4ee5\u706b\u7130\u4e4b\u5f71\u7684\u907a\u9ab8\u935b\u9020\u3002');
  mk('afk_set_yh_boots', '\u706b\u7130\u4e4b\u5f71\u9577\u9774', 'boots', 0, YH, 'yahee', '\u708e\u9b54\u9435\u5320\u4ee5\u706b\u7130\u4e4b\u5f71\u7684\u907a\u9ab8\u935b\u9020\u3002');
  mk('afk_set_yh_gloves', '\u706b\u7130\u4e4b\u5f71\u624b\u5957', 'gloves', 0, YH, 'yahee', '\u708e\u9b54\u9435\u5320\u4ee5\u706b\u7130\u4e4b\u5f71\u7684\u907a\u9ab8\u935b\u9020\u3002');
  mk('afk_set_yh_ring', '\u706b\u7130\u4e4b\u5f71\u6212\u6307', 'ring', 0, YH, 'yahee', '\u708e\u9b54\u9435\u5320\u4ee5\u706b\u7130\u4e4b\u5f71\u7684\u907a\u9ab8\u935b\u9020\u3002');
  mk('afk_set_yh_amulet', '\u706b\u7130\u4e4b\u5f71\u9805\u934a', 'amulet', 0, YH, 'yahee', '\u708e\u9b54\u9435\u5320\u4ee5\u706b\u7130\u4e4b\u5f71\u7684\u907a\u9ab8\u935b\u9020\u3002');
  
  var MAT = function (id, n) { add(id, { n: n, type: 'etc', p: 100, c: 'text-orange-300', noUse: true, safe: 0, d: '\u706b\u7130\u4e4b\u5f71\u7684\u907a\u9ab8\u3002\u708e\u9b54\u9435\u5320\u7684\u88fd\u4f5c\u6750\u6599\u3002' }); };
  MAT('afk_mat_yh_head', '\u706b\u7130\u4e4b\u5f71\u9996\u7d1a'); MAT('afk_mat_yh_rib', '\u706b\u7130\u4e4b\u5f71\u808b\u9aa8'); MAT('afk_mat_yh_spine', '\u706b\u7130\u4e4b\u5f71\u810a\u690e');
  MAT('afk_mat_yh_wing', '\u706b\u7130\u4e4b\u5f71\u9aa8\u7ffc'); MAT('afk_mat_yh_nail', '\u706b\u7130\u4e4b\u5f71\u6307\u7532'); MAT('afk_mat_yh_tail', '\u706b\u7130\u4e4b\u5f71\u5c3e\u5df4');
  
  mk('afk_set_wet_headgear', '\u6ce1\u6c34\u7684\u982d\u5177', 'helm', 2, { p: 8000 }, 'wet', '\u6ce1\u904e\u6c34\u7684\u982d\u5177\u3002\u642d\u914d\u6ce1\u6c34\u7684\u6597\u7bf7\u3001\u76d4\u7532\u3001\u624b\u5957\u3001\u9774\u5b50\u3002');
  mk('afk_set_wet_hat', '\u6ce1\u6c34\u7684\u5e3d\u5b50', 'helm', 1, { p: 8000 }, 'wet', '\u6ce1\u904e\u6c34\u7684\u5e3d\u5b50\u3002\u642d\u914d\u6ce1\u6c34\u7684\u6597\u7bf7\u3001\u76d4\u7532\u3001\u624b\u5957\u3001\u9774\u5b50\u3002');
  mk('afk_set_wet_hood', '\u6ce1\u6c34\u7684\u982d\u5dfe', 'helm', 1, { p: 8000 }, 'wet', '\u6ce1\u904e\u6c34\u7684\u982d\u5dfe\u3002\u642d\u914d\u6ce1\u6c34\u7684\u6597\u7bf7\u3001\u76d4\u7532\u3001\u624b\u5957\u3001\u9774\u5b50\u3002');
  mk('afk_set_wet_cloak', '\u6ce1\u6c34\u7684\u6597\u7bf7', 'cloak', 2, { p: 8000 }, 'wet');
  mk('afk_set_wet_armor', '\u6ce1\u6c34\u7684\u76d4\u7532', 'armor', 4, { p: 12000 }, 'wet');
  mk('afk_set_wet_gloves', '\u6ce1\u6c34\u7684\u624b\u5957', 'gloves', 1, { p: 6000 }, 'wet');
  mk('afk_set_wet_boots', '\u6ce1\u6c34\u7684\u9774\u5b50', 'boots', 2, { p: 6000 }, 'wet');
  
  mk('afk_set_mu_cloak', '\u66b4\u8d70\u7684\u8b8a\u7570\u62ab\u98a8', 'cloak', 3, { mhp: 40, mmp: 20, mr: 2, p: 90000, legend: true }, 'mutation', '\u8b8a\u7570\u5be6\u9a57\u9ad4\u8eab\u4e0a\u525d\u4e0b\u7684\u62ab\u98a8\u3002');
  mk('afk_set_mu_helm', '\u66b4\u8d70\u7684\u8b8a\u7570\u982d\u76d4', 'helm', 4, { mmp: 25, mpR: 2, mr: 3, p: 90000, legend: true }, 'mutation', '\u8b8a\u7570\u5be6\u9a57\u9ad4\u8eab\u4e0a\u525d\u4e0b\u7684\u982d\u76d4\u3002');
  mk('afk_set_mu_gloves', '\u66b4\u8d70\u7684\u8b8a\u7570\u624b\u5957', 'gloves', 2, { str: 1, dr: 1, p: 90000, legend: true }, 'mutation', '\u8b8a\u7570\u5be6\u9a57\u9ad4\u8eab\u4e0a\u525d\u4e0b\u7684\u624b\u5957\u3002');
  mk('afk_set_mu_armor', '\u66b4\u8d70\u7684\u8b8a\u7570\u76d4\u7532', 'armor', 7, { hpR: 10, mpR: 10, p: 150000, legend: true }, 'mutation', '\u8b8a\u7570\u5be6\u9a57\u9ad4\u8eab\u4e0a\u525d\u4e0b\u7684\u76d4\u7532\u3002');
  mk('afk_set_mu_boots', '\u66b4\u8d70\u7684\u8b8a\u7570\u9577\u9774', 'boots', 3, { hpR: 3, mr: 1, p: 90000, legend: true }, 'mutation', '\u8b8a\u7570\u5be6\u9a57\u9ad4\u8eab\u4e0a\u525d\u4e0b\u7684\u9577\u9774\u3002');
  
  mk('afk_set_sh_helm', '\u5c4d\u9b42\u982d\u76d4', 'helm', 5, { p: 120000, legend: true }, 'sihon', '\u5c4d\u9b42\u5854\u6df1\u8655\u7684\u907a\u7269\u3002');
  mk('afk_set_sh_gloves', '\u5c4d\u9b42\u624b\u5957', 'gloves', 3, { p: 120000, legend: true }, 'sihon', '\u5c4d\u9b42\u5854\u6df1\u8655\u7684\u907a\u7269\u3002');
  mk('afk_set_sh_boots', '\u5c4d\u9b42\u9774\u5b50', 'boots', 3, { p: 120000, legend: true }, 'sihon', '\u5c4d\u9b42\u5854\u6df1\u8655\u7684\u907a\u7269\u3002');
  mk('afk_set_sh_armor', '\u5c4d\u9b42\u76d4\u7532', 'armor', 8, { p: 200000, legend: true }, 'sihon', '\u5c4d\u9b42\u5854\u6df1\u8655\u7684\u907a\u7269\u3002');
  mk('afk_set_sh_cloak', '\u5c4d\u9b42\u62ab\u98a8', 'cloak', 1, { p: 120000, legend: true }, 'sihon', '\u5c4d\u9b42\u5854\u6df1\u8655\u7684\u907a\u7269\u3002');
  
  mk('afk_set_vg_ring', '\u71df\u990a\u6eff\u5206\u91d1\u6212\u6307', 'ring', 0, { safe: 0, p: 5000 }, 'vigor', '\u6d3b\u52d5\u300c\u71df\u990a\u6eff\u5206\uff0c\u5929\u5802\u51fa\u5947\u86cb\u300d\u7684\u734e\u54c1\u3002');
  mk('afk_set_vg_belt', '\u71df\u990a\u6eff\u5206\u91d1\u8170\u5e36', 'belt', 0, { safe: 0, p: 5000 }, 'vigor', '\u6d3b\u52d5\u300c\u71df\u990a\u6eff\u5206\uff0c\u5929\u5802\u51fa\u5947\u86cb\u300d\u7684\u734e\u54c1\u3002');
  mk('afk_set_vg_amulet', '\u71df\u990a\u6eff\u5206\u91d1\u9805\u934a', 'amulet', 0, { safe: 0, p: 5000 }, 'vigor', '\u6d3b\u52d5\u300c\u71df\u990a\u6eff\u5206\uff0c\u5929\u5802\u51fa\u5947\u86cb\u300d\u7684\u734e\u54c1\u3002');
  
  var OLD = [['hlm_bone', 'afk_set_old_bone_helm', '\u61f7\u5ff5\u7684\u9ab7\u9acf\u982d\u76d4', 'old_bone'], ['amr_bone', 'afk_set_old_bone_armor', '\u61f7\u5ff5\u7684\u9ab7\u9acf\u76d4\u7532', 'old_bone'], ['shd_bone', 'afk_set_old_bone_shield', '\u61f7\u5ff5\u7684\u9ab7\u9acf\u76fe\u724c', 'old_bone'],
             ['hlm_gnome', 'afk_set_old_gnome_helm', '\u61f7\u5ff5\u7684\u4f8f\u5112\u9435\u76d4', 'old_gnome'], ['arm_86', 'afk_set_old_gnome_cloak', '\u61f7\u5ff5\u7684\u4f8f\u5112\u6597\u7bf7', 'old_gnome'], ['shd_gnome', 'afk_set_old_gnome_shield', '\u61f7\u5ff5\u7684\u4f8f\u5112\u5713\u76fe', 'old_gnome'],
             ['hlm_oasis', 'afk_set_old_oasis_helm', '\u61f7\u5ff5\u7684\u6b50\u897f\u65af\u982d\u76d4', 'old_oasis'], ['amr_oasis', 'afk_set_old_oasis_armor', '\u61f7\u5ff5\u7684\u6b50\u897f\u65af\u74b0\u7532', 'old_oasis'], ['clk_oasis', 'afk_set_old_oasis_cloak', '\u61f7\u5ff5\u7684\u6b50\u897f\u65af\u6597\u7bf7', 'old_oasis'], ['arm_104', 'afk_set_old_oasis_shield', '\u61f7\u5ff5\u7684\u963f\u514b\u6d77\u76fe\u724c', 'old_oasis']];
  OLD.forEach(function (r) {
    var src = DB.items[r[0]]; if (!src) return;
    var o = Object.assign({}, src); delete o.set; delete o.img; o.n = r[2]; o.p = Math.max(1000, (src.p || 0) * 2);
    o.d = '\u6d3b\u52d5\u7d00\u5ff5\u54c1\uff0c\u548c\u539f\u7248\u4e00\u6a23\u8010\u7528\u3002\u3000\u3010' + SETNAME[r[3]] + '\u3011'; o.set = r[3]; add(r[1], o);
  });
  
  var ACC = [['love', [['afk_acc_love_amulet', '\u6148\u611b\u9805\u934a', 'amulet'], ['afk_acc_love_ring', '\u52c7\u6c23\u6212\u6307', 'ring']]],
             ['miracle', [['afk_acc_miracle_amulet', '\u5947\u8e5f\u9805\u934a', 'amulet'], ['afk_acc_miracle_ring', '\u5947\u8e5f\u6212\u6307', 'ring']]],
             ['hope', [['afk_acc_hope_amulet', '\u5e0c\u671b\u9805\u934a', 'amulet'], ['afk_acc_hope_ring', '\u5e78\u904b\u6212\u6307', 'ring']]],
             ['luck', [['afk_acc_luck_amulet', '\u5e78\u904b\u9805\u934a', 'amulet'], ['afk_acc_luck_ring', '\u5e0c\u671b\u6212\u6307', 'ring']]],
             ['passion', [['afk_acc_passion_amulet', '\u71b1\u60c5\u9805\u934a', 'amulet'], ['afk_acc_passion_ring', '\u71b1\u60c5\u6212\u6307', 'ring']]],
             ['truth', [['afk_acc_truth_amulet', '\u771f\u5be6\u9805\u934a', 'amulet'], ['afk_acc_truth_ring', '\u771f\u5be6\u6212\u6307', 'ring']]],
             ['w11', [['afk_acc_w11_amulet', '11\u9031\u5e74\u767d\u8272\u9805\u934a', 'amulet']]], ['b11', [['afk_acc_b11_amulet', '11\u9031\u5e74\u9ed1\u8272\u9805\u934a', 'amulet']]], ['r11', [['afk_acc_r11_amulet', '11\u9031\u5e74\u7d05\u8272\u9805\u934a', 'amulet']]],
             ['trainee', [['afk_acc_tr_amulet', '\u4fee\u7df4\u8005\u7684\u9805\u934a', 'amulet'], ['afk_acc_tr_ring', '\u4fee\u7df4\u8005\u7684\u6212\u6307', 'ring'], ['afk_acc_tr_belt', '\u4fee\u7df4\u8005\u7684\u8170\u5e36', 'belt']]]];
  ACC.forEach(function (g) { g[1].forEach(function (r) { mk(r[0], r[1], r[2], 0, { safe: 0, p: 3000 }, g[0], '\u6d3b\u52d5\u7d00\u5ff5\u98fe\u54c1\u3002'); }); });
  mk('afk_acc_11_earring', '11\u9031\u5e74\u7d00\u5ff5\u8033\u74b0', 'ear', 0, { safe: 0, p: 3000 }, 'w11', '\u6d3b\u52d5\u7d00\u5ff5\u98fe\u54c1\uff0c\u53ef\u642d\u914d 11 \u9031\u5e74\u767d\uff0f\u9ed1\uff0f\u7d05\u8272\u9805\u934a\u3002');
  
  var ICON_FALLBACK = { amulet: 'assets/icons/accessories/\u5b88\u8b77\u9805\u934a.png', ring: 'assets/icons/accessories/\u529b\u91cf\u6212\u6307.png', belt: 'assets/icons/accessories/\u5b88\u8b77\u76ae\u5e36.png', ear: 'assets/icons/accessories/\u5b88\u8b77\u9805\u934a.png' };
  ['love', 'miracle', 'hope', 'luck', 'passion', 'truth', 'w11', 'b11', 'r11', 'trainee'].forEach(function (s) { Object.keys(I).forEach(function (id) { var d = I[id]; if (d.set === s && !d.img) d.img = ICON_FALLBACK[d.slot]; }); });

  
  var nextSet = Object.keys(DB.sets || {}).length;
  Object.keys(SETNAME).forEach(function (s) {
    var items = Object.keys(I).filter(function (id) { return I[id].set === s; });
    if (s === 'b11' || s === 'r11') items = items.concat(['afk_acc_11_earring']);   
    if (items.length) DB.sets['set_afk_' + s] = { n: SETNAME[s], items: items };
  });

  
  var count = function (p) {
    var c = {}, seen = {};
    try { for (var k in p.eq) { var e = p.eq[k]; if (!e || k === 'wpn' || k === 'offwpn') continue; if (seen[e.id]) continue; seen[e.id] = 1; var d = DB.items[e.id]; if (d && d.set && I[e.id]) c[d.set] = (c[d.set] || 0) + 1; } } catch (e) {}
    if (window.AFK_RELIC_GM) window.AFK_RELIC_GM.pluginSets(p,c,seen);
    var has = function (id) { return !!seen[id]; };
    var wet4 = has('afk_set_wet_cloak') && has('afk_set_wet_armor') && has('afk_set_wet_gloves') && has('afk_set_wet_boots');
    return {
      c: c, has: has,
      kr: (c.kenrauhel || 0) >= 4, ce: (c.cerenis || 0) >= 4, yh: (c.yahee || 0) >= 8, mu: (c.mutation || 0) >= 5, sh: (c.sihon || 0) >= 5, vg: (c.vigor || 0) >= 3,
      wetHead: wet4 && has('afk_set_wet_headgear'), wetHat: wet4 && has('afk_set_wet_hat'), wetHood: wet4 && has('afk_set_wet_hood'),
      oldBone: (c.old_bone || 0) >= 3, oldGnome: (c.old_gnome || 0) >= 3, oldOasis: (c.old_oasis || 0) >= 4,
      love: (c.love || 0) >= 2, miracle: (c.miracle || 0) >= 2, hope: (c.hope || 0) >= 2, luck: (c.luck || 0) >= 2, passion: (c.passion || 0) >= 2, truth: (c.truth || 0) >= 2,
      w11: has('afk_acc_w11_amulet') && has('afk_acc_11_earring'), b11: has('afk_acc_b11_amulet') && has('afk_acc_11_earring'), r11: has('afk_acc_r11_amulet') && has('afk_acc_11_earring'),
      trainee: (c.trainee || 0) >= 3
    };
  };
  
  var oBoost = window.__afkAttrBoost;
  window.__afkAttrBoost = function (p, d) {
    try {
      var s = count(p);
      var all = function (n) { d.str += n; d.dex += n; d.con += n; d.int += n; d.wis += n; d.cha += n; };
      if (s.kr) { d.str += 1; d.dex += 1; }
      if (s.ce) d.int += 2;
      if (s.yh) all(1);
      if (s.wetHat) d.dex += 1;
      if (s.mu) { d.str += 2; d.dex += 2; d.int += 2; }
      if (s.sh) all(1);
      if (s.vg) { d.con += 1; d.wis += 1; d.cha += 1; }
    } catch (e) {}
    if (typeof oBoost === 'function') return oBoost.apply(this, arguments);
  };
  
  var findForm = function (n) { try { var f = findPolyForm(n); return f ? makePolyState(f.form, f.color) : null; } catch (e) { return null; } };
  window.__afkSetLate = function (p, setCheck, d) {
    var s = count(p);
    if (s.kr) { d.ac -= 7; d.meleeDmg += 2; d.mpR += 6; var f1 = findForm('\u53cd\u738b\u80af\u6069'); if (f1) p._setPoly = f1; }
    if (s.ce) { p.mmp += 100; d.mpR += 18; var f2 = findForm('\u8cfd\u5c3c\u65af'); if (f2) { f2.wlk = Math.max(8, Math.round((f2.wlk || 16) * 0.75)); f2.n = '\u8cfd\u5c3c\u65af'; p._setPoly = f2; } }
    if (s.yh) { d.ac -= 8; p.mhp += 100; p.mmp += 100; d.hpR += 15; d.mpR += 15; }
    if (s.wetHead) { d.ac -= 10; p.mhp += 100; d.resFire += 10; }
    if (s.wetHat) { d.rangedDmg += 1; d.rangedHit += 2; }
    if (s.wetHood) { d.mr += 5; p.mmp += 50; d.magicDmg += 1; }
    if (s.mu) { d.ac -= 12; p.mhp += 50; p.mmp += 30; d.resFire += 30; d.resWater += 30; d.resEarth += 30; d.resWind += 30; }
    if (s.sh) { d.ac -= 20; p.mhp += 150; p.mmp += 70; d.mr += 25; d.dr += 15; }
    if (s.vg) { d.ac -= 3; d.mr += 10; p.mhp += 20; p.mmp += 10; d.hpR += 5; d.mpR += 3; }
    if (s.oldBone) d.mpR += 4;
    if (s.oldGnome) d.hpR += 6;
    if (s.oldOasis) d.ac -= 5;
    if (s.love) { d.hpR += 2; d.mpR += 2; }
    if (s.miracle) { p.mhp += 15; p.mmp += 10; }
    if (s.hope) p.mmp += 5;
    if (s.luck) p.mmp += 10;
    if (s.passion) p.mhp += 10;
    if (s.truth) p.mhp += 15;
    if (s.w11) { d.magicDmg += 1; p.mmp += 33; d.mpR += 2; }
    if (s.b11) { p.mhp += 55; d.hpR += 5; }
    if (s.r11) { d.extraHit += 2; d.extraDmg += 2; }
    if (s.trainee) { d.hpR += 4; d.mpR += 1; }
  };
  
  var SET_TXT = {
    kenrauhel: '4 \u4ef6\uff1a\u9632\u79a6-7\u3001\u529b\u91cf+1\u3001\u654f\u6377+1\u3001\u8fd1\u8ddd\u96e2\u653b\u64ca+2\u3001MP \u56de\u5fa9+6\uff0c\u4e26\u81ea\u52d5\u8b8a\u8eab\u6210\u53cd\u738b\u80af\u6069',
    cerenis: '4 \u4ef6\uff1a\u667a\u529b+2\u3001MP+100\u3001MP \u56de\u5fa9+18\uff0c\u4e26\u81ea\u52d5\u8b8a\u8eab\u6210\u8cfd\u5c3c\u65af\uff08\u79fb\u52d5\u6bd4\u4e00\u822c\u7684\u8cfd\u5c3c\u65af\u8b8a\u8eab\u66f4\u5feb\uff09',
    yahee: '8 \u4ef6\uff1a\u5168\u5c6c\u6027+1\u3001HP+100\u3001MP+100\u3001HP\uff0fMP \u56de\u5fa9+15\u3001\u9632\u79a6-8',
    wet: '\u6597\u7bf7\uff0b\u76d4\u7532\uff0b\u624b\u5957\uff0b\u9774\u5b50\uff0c\u518d\u914d\u982d\u5177\uff1a\u9632\u79a6-10\u3001HP+100\u3001\u706b\u6297+10\uff0f\u914d\u5e3d\u5b50\uff1a\u654f\u6377+1\u3001\u9060\u8ddd\u96e2\u653b\u64ca+1\u3001\u9060\u8ddd\u96e2\u547d\u4e2d+2\uff0f\u914d\u982d\u5dfe\uff1a\u9b54\u9632+5\u3001MP+50\u3001\u9b54\u6cd5\u50b7\u5bb3+1',
    mutation: '5 \u4ef6\uff1a\u9632\u79a6-12\u3001HP+50\u3001MP+30\u3001\u529b\u91cf\uff0f\u654f\u6377\uff0f\u667a\u529b+2\u3001\u56db\u5c6c\u6027\u6297\u6027+30',
    sihon: '5 \u4ef6\uff1a\u9632\u79a6-20\u3001HP+150\u3001MP+70\u3001\u9b54\u9632+25\u3001\u50b7\u5bb3\u6e1b\u514d+15\u3001\u5168\u5c6c\u6027+1',
    vigor: '3 \u4ef6\uff1a\u9632\u79a6-3\u3001\u9ad4\u8cea\uff0f\u7cbe\u795e\uff0f\u9b45\u529b+1\u3001\u9b54\u9632+10\u3001HP+20\u3001MP+10\u3001HP \u56de\u5fa9+5\u3001MP \u56de\u5fa9+3',
    old_bone: '3 \u4ef6\uff1aMP \u56de\u5fa9+4', old_gnome: '3 \u4ef6\uff1aHP \u56de\u5fa9+6', old_oasis: '4 \u4ef6\uff1a\u9632\u79a6-5',
    love: '2 \u4ef6\uff1aHP\uff0fMP \u56de\u5fa9+2', miracle: '2 \u4ef6\uff1aHP+15\u3001MP+10', hope: '2 \u4ef6\uff1aMP+5', luck: '2 \u4ef6\uff1aMP+10', passion: '2 \u4ef6\uff1aHP+10', truth: '2 \u4ef6\uff1aHP+15',
    w11: '2 \u4ef6\uff0811\u9031\u5e74\u767d\u8272\u9805\u934a\uff0b11\u9031\u5e74\u7d00\u5ff5\u8033\u74b0\uff09\uff1a\u9b54\u6cd5\u50b7\u5bb3+1\u3001MP+33\u3001MP \u56de\u5fa9+2', b11: '2 \u4ef6\uff0811\u9031\u5e74\u9ed1\u8272\u9805\u934a\uff0b11\u9031\u5e74\u7d00\u5ff5\u8033\u74b0\uff09\uff1aHP+55\u3001HP \u56de\u5fa9+5', r11: '2 \u4ef6\uff0811\u9031\u5e74\u7d05\u8272\u9805\u934a\uff0b11\u9031\u5e74\u7d00\u5ff5\u8033\u74b0\uff09\uff1a\u984d\u5916\u547d\u4e2d+2\u3001\u984d\u5916\u50b7\u5bb3+2',
    trainee: '3 \u4ef6\uff1aHP \u56de\u5fa9+4\u3001MP \u56de\u5fa9+1'
  };
  Object.keys(I).forEach(function (id) { var d = I[id]; if (d.set && SET_TXT[d.set] && d.d && d.d.indexOf('\u4ef6') < 0) d.d += SET_TXT[d.set]; });
  try { var e11 = DB.items.afk_acc_11_earring; if (e11) e11.d = '\u6d3b\u52d5\u7d00\u5ff5\u98fe\u54c1\u3002\u301011\u9031\u5e74\u98fe\u54c1\u3011\u914d\u767d\u8272\u9805\u934a\uff1a\u9b54\u6cd5\u50b7\u5bb3+1\u3001MP+33\u3001MP \u56de\u5fa9+2\uff0f\u9ed1\u8272\uff1aHP+55\u3001HP \u56de\u5fa9+5\uff0f\u7d05\u8272\uff1a\u984d\u5916\u547d\u4e2d+2\u3001\u984d\u5916\u50b7\u5bb3+2'; } catch (e) {}

  
  var MOBS = {
    afk_boss_kenrauhel: { n: '\u53cd\u738b\u80af\u6069', lv: 75, s: 'S', beh: '\u4e3b\u52d5', race: '\u4eba\u5f62', boss: true, hard: true, e: 'none', hp: 14000, ac: -78, mr: 50, exp: 5626, goldMin: 8000, goldMax: 16000,
      atkSpd: 1, dmg: [3, 40], db: 45, hit: 90, regenHp: 300, regenEvery: 50, seeInsight: true,
      mag: { skn: '\u528d\u6c23\u65ac', cd: 60, chance: 0.3, dmg: [4, 40], db: 80, ele: 'none', alwaysHit: true } },
    afk_boss_cerenis: { n: '\u8cfd\u5c3c\u65af(\u9996\u9818)', lv: 72, s: 'S', beh: '\u4e3b\u52d5', race: '\u4eba\u5f62', boss: true, hard: true, e: 'none', hp: 9000, ac: -60, mr: 90, exp: 5200, goldMin: 8000, goldMax: 16000,
      atkSpd: 1.2, dmg: [2, 30], db: 30, hit: 70,
      mag: { skn: '\u6d41\u661f\u96e8', cd: 60, chance: 0.35, dmg: [5, 40], db: 100, ele: 'fire', alwaysHit: true },
      mag2: { skn: '\u51b0\u96ea\u98b6\u98a8', cd: 90, dmg: [4, 40], db: 90, ele: 'water', alwaysHit: true, sec: { type: 'freeze', pbase: 120 } } },
    afk_boss_mutant: { n: '\u8b8a\u7570\u5be6\u9a57\u9ad4', lv: 89, s: 'L', beh: '\u4e3b\u52d5', race: '\u9b54\u65cf', boss: true, hard: true, e: 'none', hp: 40000, ac: -85, mr: 80, exp: 9000, goldMin: 15000, goldMax: 30000,
      atkSpd: 1, dmg: [4, 45], db: 80, hit: 110,
      mag: { skn: '\u66b4\u8d70\u6bd2\u6db2', cd: 70, chance: 0.3, dmg: [5, 50], db: 150, ele: 'earth', alwaysHit: true, sec: { type: 'poison', pbase: 150 } } }
  };
  Object.keys(MOBS).forEach(function (id) { if (!DB.mobs[id]) DB.mobs[id] = MOBS[id]; });
  
  var spawnAt = function (map, id) { try { if (DB.maps[map] && DB.maps[map].indexOf(id) < 0) DB.maps[map].push(id); } catch (e) {} };
  spawnAt('pride_41_50', 'afk_boss_kenrauhel'); spawnAt('pride_51_60', 'afk_boss_kenrauhel');
  spawnAt('pride_41_50', 'afk_boss_cerenis'); spawnAt('pride_51_60', 'afk_boss_cerenis');
  spawnAt('dark_magic_lab', 'afk_boss_mutant');
  
  try {
    var ALIAS = { '\u53cd\u738b\u80af\u6069': '\u7279\u7f85\u65af\u738b\u5b50', '\u8cfd\u5c3c\u65af(\u9996\u9818)': '\u8cfd\u5c3c\u65af', '\u8b8a\u7570\u5be6\u9a57\u9ad4': '\u8c61\u7259\u5854\u5947\u7f8e\u62c9' };   
    Object.keys(ALIAS).forEach(function (n) {
      var t = ALIAS[n];
      MOB_ANIM_ALIAS[n] = (MOB_ANIM_ALIAS && MOB_ANIM_ALIAS[t]) || t;
      [MOB_ANIM_NAMES, MOB_ANIM_BAKED_SHADOW, MOB_SHADOW_TINT, MOB_ANIM_BIG, MOB_ANIM_SMALL, MOB_ANIM_SPRITE_SHADOW, MOB_ANIM_WEAPON_FX, MOB_ANIM_WEAPON_FX2, MOB_ANIM_8DIR].forEach(function (S) { try { if (S && S.has(t)) S.add(n); } catch (e) {} });
      [MOB_YLIFT, MOB_ANIM_DEATH_FX].forEach(function (O) { try { if (O && O[t] != null && O[n] == null) O[n] = O[t]; } catch (e) {} });
    });
  } catch (e) {}

  
  var drop = function (mob, id, pct) { if (!DB.items[id]) return; var a = MOB_DROPS[mob] = MOB_DROPS[mob] || []; if (!a.some(function (x) { return x[0] === id; })) a.push([id, pct]); };
  var byName = function (n) { for (var k in DB.items) if (DB.items[k].n === n) return k; return null; };
  
  [['wpn_siruge', 5], ['arm_59', 3], ['blt_body', 2], ['arm_87', 5], ['glv_glove', 10], ['arm_45', 2], ['arm_46', 2], ['arm_47', 2], ['amu_str', 0.5], ['acc_121', 0.5], ['arm_108', 5], ['tsh_tshirt', 5], ['arm_90', 10],
   ['afk_set_kr_helm', 3], ['afk_set_kr_armor', 2], ['afk_set_kr_boots', 3], ['afk_set_ce_boots', 3]].forEach(function (r) { drop('\u53cd\u738b\u80af\u6069', r[0], r[1]); });
  ['\u6280\u8853\u66f8(\u885d\u64ca\u4e4b\u6688)', '\u6280\u8853\u66f8(\u589e\u5e45\u9632\u79a6)', '\u6280\u8853\u66f8(\u5c16\u523a\u76d4\u7532)'].forEach(function (n) { var id = byName(n); if (id) drop('\u53cd\u738b\u80af\u6069', id, 1); });
  
  [['afk_set_ce_circlet', 3], ['afk_set_ce_robe', 2], ['afk_set_ce_gloves', 3], ['afk_set_kr_gloves', 3], ['hlm_mage', 10], ['amr_magerobe', 10], ['amu_int', 0.5], ['arm_87', 5]].forEach(function (r) { drop('\u8cfd\u5c3c\u65af(\u9996\u9818)', r[0], r[1]); });
  
  [['afk_set_mu_cloak', 2], ['afk_set_mu_helm', 2], ['afk_set_mu_gloves', 2], ['afk_set_mu_armor', 1], ['afk_set_mu_boots', 2]].forEach(function (r) { drop('\u8b8a\u7570\u5be6\u9a57\u9ad4', r[0], r[1]); });
  
  var mobsOf = function (maps) { var out = []; maps.forEach(function (m) { (DB.maps[m] || []).forEach(function (id) { var x = DB.mobs[id]; if (x && out.indexOf(x.n) < 0) out.push(x.n); }); }); return out; };
  mobsOf(['zone_37', 'zone_38', 'zone_39', 'zone_40', 'zone_41']).forEach(function (n) {
    drop(n, 'afk_mat_yh_rib', 2); drop(n, 'afk_mat_yh_wing', 1.5); drop(n, 'afk_mat_yh_nail', 1); drop(n, 'afk_mat_yh_spine', 0.3);
  });
  ['\u8c61\u7259\u5854\u708e\u9b54\u4e4b\u5f71', '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)', '\u708e\u9b54\u7684\u5206\u8eab'].forEach(function (n) { drop(n, 'afk_mat_yh_head', 3); drop(n, 'afk_mat_yh_tail', 3); drop(n, 'afk_mat_yh_spine', 5); });
  
  var WET = ['afk_set_wet_headgear', 'afk_set_wet_hat', 'afk_set_wet_hood', 'afk_set_wet_cloak', 'afk_set_wet_armor', 'afk_set_wet_gloves', 'afk_set_wet_boots'];
  mobsOf(['eva_kingdom', 'pirate_dungeon']).concat(['\u9c77\u9b5a', '\u5de8\u5927\u9c77\u9b5a', '\u8725\u8734\u4eba', '\u9ad8\u7b49\u8725\u8734\u4eba', '\u85cd\u5c3e\u8725\u8734']).forEach(function (n) { WET.forEach(function (id) { drop(n, id, 0.3); }); });
  
  var SH = ['afk_set_sh_helm', 'afk_set_sh_gloves', 'afk_set_sh_boots', 'afk_set_sh_armor', 'afk_set_sh_cloak'];
  ['\u4e0d\u6ec5\u7684\u5deb\u5996', '\u6050\u6016\u7684\u5438\u8840\u9b3c', '\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b', '\u6b7b\u4ea1', '\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e'].forEach(function (n) { SH.forEach(function (id) { drop(n, id, 0.5); }); });
  
  var OLDMAP = {}; OLD.forEach(function (r) { OLDMAP[r[0]] = r[1]; });
  Object.keys(MOB_DROPS).forEach(function (mob) {
    var arr = MOB_DROPS[mob]; if (!Array.isArray(arr)) return;
    arr.slice().forEach(function (x) { var nid = OLDMAP[x[0]]; if (nid) drop(mob, nid, Math.max(0.001, x[1] / 5)); });
  });
  
  OLD.forEach(function (r) {
    var mine = Object.keys(MOB_DROPS).some(function (mob) { return (MOB_DROPS[mob] || []).some(function (x) { return x[0] === r[1]; }); });
    if (mine) return;
    OLD.forEach(function (o) {
      if (o[3] !== r[3] || o[1] === r[1]) return;
      Object.keys(MOB_DROPS).forEach(function (mob) { (MOB_DROPS[mob] || []).forEach(function (x) { if (x[0] === o[1]) drop(mob, r[1], x[1]); }); });
    });
  });
  
  var EVENT = Object.keys(I).filter(function (id) { var s = I[id].set; return s === 'vigor' || ['love', 'miracle', 'hope', 'luck', 'passion', 'truth', 'w11', 'b11', 'r11', 'trainee'].indexOf(s) >= 0; });
  if (typeof window.killMob === 'function') {
    var oKill = window.killMob;
    window.killMob = function (idx) {
      var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null;
      var boss = !!(m && m.boss && !m._dead && !m.siegeEnemy && !m._dreamStar && m.race !== '\u5efa\u7bc9');   
      var r = oKill.apply(this, arguments);
      try { if (boss && m._dead && !m._afkEventDrop) { m._afkEventDrop = true; if (Math.random() < 0.0005) { var id = EVENT[Math.floor(Math.random() * EVENT.length)]; if (!window.LineageDropPolicy || window.LineageDropPolicy.allowEvent(m, id)) gainItem(id, 1); } } } catch (e) {}
      return r;
    };
  }

  
  try {
    var R = CRAFT_RECIPES.npc_flame_smith = CRAFT_RECIPES.npc_flame_smith || [];
    var S = 'mat_soulstone_shard';
    [['afk_set_yh_shirt', [[S, 100], ['afk_mat_yh_rib', 50], ['amr_chaos', 1]]],
     ['afk_set_yh_helm', [[S, 25000], ['afk_mat_yh_head', 1], ['mat_chaos_head', 1]]],
     ['afk_set_yh_armor', [[S, 200], ['afk_mat_yh_spine', 5], ['amr_death', 1]]],
     ['afk_set_yh_cloak', [[S, 400], ['afk_mat_yh_wing', 50], ['clk_death', 1]]],
     ['afk_set_yh_boots', [[S, 5000], ['afk_mat_yh_nail', 40], ['glv_chaos', 1]]],
     ['afk_set_yh_gloves', [[S, 2000], ['afk_mat_yh_nail', 20], ['glv_death', 1]]],
     ['afk_set_yh_ring', [[S, 7500], ['afk_mat_yh_nail', 10], ['clk_chaos', 1]]],
     ['afk_set_yh_amulet', [[S, 10000], ['afk_mat_yh_tail', 1], ['clk_chaos', 1]]]].forEach(function (r) {
      if (R.some(function (x) { return x.result === r[0]; })) return;
      R.push({ result: r[0], req: r[1].filter(function (q) { return DB.items[q[0]]; }).map(function (q) { return { id: q[0], cnt: q[1] }; }) });
    });
  } catch (e) {}

  var PARTS = {}; Object.keys(SETNAME).forEach(function (k) { var x = DB.sets['set_afk_' + k]; if (x) PARTS[k] = x.items.slice(); });   
  window.__afkSets = { count: count, items: I, SETNAME: SETNAME, SET_TXT: SET_TXT, PARTS: PARTS };
  console.log('[AFK-sets] \u5df2\u555f\u7528\uff1a\u88dc\u9f4a ' + Object.keys(SETNAME).length + ' \u7d44\u5957\u88dd\u3001' + Object.keys(I).length + ' \u4ef6\u7269\u54c1\u30013 \u96bb\u9996\u9818');
})();

}catch(e){try{console.error("[pack] afk-sets.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (typeof POLY_TIERS === 'undefined') { console.warn('[AFK-polys] \u627e\u4e0d\u5230\u8b8a\u8eab\u8868\uff0c\u7565\u904e'); return; }

  
  var COLS = [['\u55ae\u624b\u528d'], ['\u55ae\u624b\u920d\u5668', '\u96d9\u624b\u920d\u5668'], ['\u5f13', '\u5341\u5b57\u5f13'], ['\u55ae\u624b\u77db', '\u96d9\u624b\u77db'], ['\u9b54\u6756'], ['\u5315\u9996'], ['\u96d9\u624b\u528d'], ['\u96d9\u5200'], ['\u92fc\u722a', '\u5947\u53e4\u7378'], ['\u9396\u93c8\u528d'], ['\u96d9\u65a7']];
  var form = function (n, lv, atk, walk, castDir, stunSec, extra) {
    var apm = {};
    atk.forEach(function (v, i) { if (v > 0) COLS[i].forEach(function (f) { apm[f] = v; }); });
    var o = { n: n, lv: lv, apm: apm, wlk: Math.max(6, Math.round(1440 / (walk || 90))), cast: castDir > 0 ? Math.round(600 / castDir * 10) / 10 : 12, stun: Math.max(1, Math.round(stunSec * 10)) };
    return Object.assign(o, extra || {});
  };
  var DK = [120, 96, 0, 110, 120, 130, 102, 120, 120, 110, 96];
  var LV52 = [
    form('\u62c9\u66fc\u65af', 52, [96, 84, 0, 96, 96, 102, 84, 96, 96, 0, 84], 90, 75, 0.58),
    form('\u5b89\u8fea\u65af', 52, [0, 0, 75, 0, 0, 0, 0, 0, 0, 0, 0], 90, 75, 0.58),
    form('\u827e\u8fea\u723e', 52, [0, 0, 0, 0, 96, 0, 0, 0, 0, 0, 0], 90, 90, 0.58),
    form('\u4f8d', 52, [96, 84, 0, 90, 0, 102, 84, 0, 0, 0, 96], 90, 65, 0.33),
    form('\u9670\u967d\u5e2b', 52, [96, 84, 0, 0, 96, 102, 84, 0, 96, 0, 96], 90, 90, 0.33),
    form('\u5927\u540d', 52, [96, 84, 0, 90, 0, 102, 84, 0, 0, 0, 96], 90, 65, 0.33),
    form('\u59ec\u6b66\u8005', 52, [0, 0, 80, 0, 0, 0, 0, 0, 0, 0, 0], 90, 65, 0.42),
    form('\u5fcd\u8005', 52, [96, 0, 0, 0, 0, 102, 0, 96, 96, 0, 0], 90, 51, 0.33)
  ];
  var LV80 = [
    form('\u95c7\u9ed1\u6b7b\u4ea1\u9a0e\u58eb', 80, DK, 90, 90, 0.25), form('\u96f7\u9706\u6b7b\u4ea1\u9a0e\u58eb', 80, DK, 90, 90, 0.25),
    form('\u9ec3\u91d1\u6b7b\u4ea1\u9a0e\u58eb', 80, DK, 90, 90, 0.25), form('\u711a\u7130\u6b7b\u4ea1\u9a0e\u58eb', 80, DK, 90, 90, 0.25),
    form('\u683c\u5229\u7279', 90, [130, 102, 0, 0, 130, 144, 110, 120, 120, 0, 0], 90, 90, 0.21),
    form('\u7279\u7f85\u65af', 90, [130, 102, 0, 0, 120, 144, 110, 120, 120, 0, 0], 90, 90, 0.25),
    form('\u4f0a\u8a69\u8482', 90, [120, 96, 0, 0, 120, 130, 102, 110, 110, 0, 0], 90, 96, 0.25),
    form('\u55ac', 90, [120, 96, 0, 0, 120, 130, 102, 110, 110, 0, 0], 90, 96, 0.25),
    form('\u7d72\u8389\u5b89', 90, [0, 0, 96, 0, 0, 0, 0, 0, 0, 0, 0], 90, 90, 0.08)
  ];
  var CTRL = [
    form('\u58ae\u843d\u7684\u53f8\u796d', 52, [72, 72, 55, 72, 72, 72, 60, 72, 72, 72, 72], 60, 60, 0.58, { controlOnly: true }),
    form('\u6b50\u59c6\u88dd\u7532\u5175', 30, [32, 32, 0, 0, 32, 32, 32, 32, 32, 0, 32], 36, 30, 0.58, { controlOnly: true }),
    form('\u4e9e\u514b\u9a0e\u58eb', 52, [65, 65, 60, 65, 65, 65, 65, 65, 65, 65, 65], 90, 60, 0.58, { controlOnly: true }),
    form('\u751f\u65e5\u6176\u795d\u5996\u7cbe(\u8fd1\u653b\u578b)', 52, [102, 90, 72, 80, 102, 110, 90, 102, 102, 80, 90], 96, 72, 0.25, { controlOnly: true }),
    form('\u751f\u65e5\u6176\u795d\u5996\u7cbe(\u9060\u653b\u578b)', 52, [90, 80, 80, 72, 90, 96, 80, 90, 90, 72, 80], 84, 72, 0.25, { controlOnly: true }),
    form('\u751f\u65e5\u6176\u795d\u5996\u7cbe(\u9b54\u6cd5\u578b)', 52, [90, 80, 72, 72, 90, 96, 80, 90, 90, 72, 80], 84, 80, 0.25, { controlOnly: true })
  ];
  
  
  window.__afkPolyCatalog = LV52.concat(LV80, CTRL);
  if (T && !T.enabled('polys')) return;
  var exists = function (n) { return POLY_TIERS.some(function (t) { return t.forms.some(function (f) { return f.n === n; }); }); };
  var tierFor = function (lv) { for (var i = 0; i < POLY_TIERS.length; i++) if (lv >= POLY_TIERS[i].min && lv <= POLY_TIERS[i].max) return POLY_TIERS[i]; return POLY_TIERS[POLY_TIERS.length - 1]; };
  var added = [];
  LV52.concat(LV80).forEach(function (f) { if (exists(f.n)) return; tierFor(f.lv).forms.push(f); added.push(f.n); });
  try { CTRL.forEach(function (f) { if (CONTROL_ONLY_POLY_FORMS.some(function (x) { return x.n === f.n; })) return; f.c = 'text-pink-300'; CONTROL_ONLY_POLY_FORMS.push(f); added.push(f.n); }); } catch (e) {}
  try { ['\u5b89\u8fea\u65af', '\u59ec\u6b66\u8005', '\u7d72\u8389\u5b89'].forEach(function (n) { RANGED_POLY_FORMS.add(n); }); } catch (e) {}
  
  try {
    MORPH_BATTLE_ALIAS['\u95c7\u9ed1\u6b7b\u4ea1\u9a0e\u58eb'] = MORPH_BATTLE_ALIAS['\u96f7\u9706\u6b7b\u4ea1\u9a0e\u58eb'] = MORPH_BATTLE_ALIAS['\u9ec3\u91d1\u6b7b\u4ea1\u9a0e\u58eb'] = MORPH_BATTLE_ALIAS['\u711a\u7130\u6b7b\u4ea1\u9a0e\u58eb'] = '\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58eb';
    MORPH_BATTLE_ALIAS['\u7d72\u8389\u5b89'] = '\u8389\u7d72\u5b89';
  } catch (e) {}
  
  
  
  var BORROW = {
    '\u4f8d': '\u9ed1\u6697\u9a0e\u58eb', '\u5927\u540d': '\u9a0e\u58eb\u8303\u5fb7', '\u59ec\u6b66\u8005': '\u827e\u8389\u7d72', '\u9670\u967d\u5e2b': '\u897f\u746a',
    '\u683c\u5229\u7279': '\u767d\u91d1\u9a0e\u58eb', '\u7279\u7f85\u65af': '\u514b\u7279', '\u4f0a\u8a69\u8482': '\u8cfd\u5c3c\u65af', '\u55ac': '\u99ac\u5eab\u723e',
    '\u62c9\u66fc\u65af': '\u9577\u8001', '\u5b89\u8fea\u65af': '\u9ed1\u6697\u5de1\u5b88', '\u827e\u8fea\u723e': '\u9ed1\u9577\u8005',
    '\u4e9e\u514b\u9a0e\u58eb': '\u9ed1\u9a0e\u58eb', '\u58ae\u843d\u7684\u53f8\u796d': '\u5361\u58eb\u67cf', '\u6b50\u59c6\u88dd\u7532\u5175': '\u91cd\u88dd\u6b50\u59c6',
    '\u751f\u65e5\u6176\u795d\u5996\u7cbe(\u8fd1\u653b\u578b)': '\u9ec3\u91d1\u9a0e\u58eb', '\u751f\u65e5\u6176\u795d\u5996\u7cbe(\u9060\u653b\u578b)': '\u9ec3\u91d1\u5de1\u5b88', '\u751f\u65e5\u6176\u795d\u5996\u7cbe(\u9b54\u6cd5\u578b)': '\u9ec3\u91d1\u6cd5\u5e2b'
  };
  
  var FORGED = { '\u5fcd\u8005': '\u9ed1\u6697\u5996\u7cbe\u523a\u5ba2' };
  try { Object.keys(FORGED).forEach(function (n) { MORPH_BATTLE_ANIM.add(n); if (MORPH_ANIM_3DIR.has(FORGED[n])) MORPH_ANIM_3DIR.add(n); }); } catch (e) {}
  var borrowed = [];
  try { Object.keys(BORROW).forEach(function (n) { if (!MORPH_BATTLE_ALIAS[n] && MORPH_BATTLE_ANIM.has(BORROW[n])) { MORPH_BATTLE_ALIAS[n] = BORROW[n]; borrowed.push(n); } }); } catch (e) {}
  
  try {
    if (typeof window._actorBattleForm === 'function' && typeof TRUE_SHANNA_ANIM_SETS !== 'undefined') {
      var oABF = window._actorBattleForm;
      window._actorBattleForm = function (actor, allyGrp) {
        try {
          var pf = actor && (actor._setPoly || ((actor.buffs && actor.buffs.poly > 0 && actor.poly) ? actor.poly : null));
          if (pf && pf.n === '\u590f\u7d0d' && actor.avatar && TRUE_SHANNA_ANIM_SETS[actor.avatar]) { var cf = _classForm(actor, !!allyGrp, '\u771f\u590f\u7d0d'); if (cf) return cf; }
        } catch (e) {}
        return oABF.apply(this, arguments);
      };
    }
  } catch (e) {}

  window.__afkPolys = { added: added, borrowed: borrowed, BORROW: BORROW, FORGED: FORGED };
  console.log('[AFK-polys] \u5df2\u555f\u7528\uff1a\u65b0\u589e ' + added.length + ' \u7a2e\u8b8a\u8eab');
})();

}catch(e){try{console.error("[pack] afk-polys.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (typeof POLY_TIERS === 'undefined' || typeof window.findPolyForm !== 'function') { console.warn('[AFK-polys-item] \u627e\u4e0d\u5230\u8b8a\u8eab\u8868\uff0c\u7565\u904e'); return; }
  var COLS = [['\u55ae\u624b\u528d'], ['\u55ae\u624b\u920d\u5668', '\u96d9\u624b\u920d\u5668'], ['\u5f13', '\u5341\u5b57\u5f13'], ['\u55ae\u624b\u77db', '\u96d9\u624b\u77db'], ['\u9b54\u6756'], ['\u5315\u9996'], ['\u96d9\u624b\u528d'], ['\u96d9\u5200'], ['\u92fc\u722a', '\u5947\u53e4\u7378'], ['\u9396\u93c8\u528d'], ['\u96d9\u65a7']];
  var form = function (n, lv, atk, walk, castDir, stunSec, look) {
    var apm = {};
    atk.forEach(function (v, i) { if (v > 0) COLS[i].forEach(function (f) { apm[f] = v; }); });
    return { n: n, lv: lv, apm: apm, wlk: Math.max(6, Math.round(1440 / (walk || 90))), cast: castDir > 0 ? Math.round(600 / castDir * 10) / 10 : 12, stun: Math.max(1, Math.round(stunSec * 10)), itemOnly: true, c: 'text-teal-300', look: look || n };
  };
  
  var K55 = [110, 90, 0, 96, 110, 111, 90, 110, 110, 96, 110], K75 = [110, 96, 0, 103, 110, 120, 96, 110, 110, 103, 110];
  var K80 = [120, 103, 0, 111, 120, 131, 103, 120, 120, 111, 120], K82 = [122, 105, 0, 113, 122, 133, 105, 122, 122, 113, 122];
  var bow = function (v) { return [0, 0, v, 0, 0, 0, 0, 0, 0, 0, 0]; };
  var M55 = [103, 85, 0, 90, 103, 103, 85, 103, 103, 90, 103], M75 = [103, 90, 0, 97, 103, 112, 90, 103, 103, 97, 103];
  var EV = [60, 55, 55, 57, 60, 62, 55, 60, 60, 57, 60];
  var LIST = [
    form('\u72c2\u66b4\u5c07\u8ecd', 52, K55, 90, 80, 0.33), form('\u72c2\u66b4\u5c07\u8ecd(Lv65)', 65, K55, 90, 80, 0.25, '\u72c2\u66b4\u5c07\u8ecd'),
    form('\u72c2\u66b4\u5c07\u8ecd(Lv75)', 75, K75, 90, 85, 0.21, '\u72c2\u66b4\u5c07\u8ecd'), form('\u72c2\u66b4\u5c07\u8ecd(Lv80)', 80, K80, 90, 85, 0.21, '\u72c2\u66b4\u5c07\u8ecd'),
    form('\u6b7b\u4ea1\u9a0e\u58eb(Lv65)', 65, K55, 90, 80, 0.25, '\u6b7b\u4ea1\u9a0e\u58eb'), form('\u6b7b\u4ea1\u9a0e\u58eb(Lv75)', 75, K75, 90, 85, 0.21, '\u6b7b\u4ea1\u9a0e\u58eb'), form('\u6b7b\u4ea1\u9a0e\u58eb(Lv80)', 80, K80, 90, 85, 0.21, '\u6b7b\u4ea1\u9a0e\u58eb'),
    form('\u9ed1\u6697\u7cbe\u9748(Lv55)', 55, bow(80), 90, 80, 0.33, '\u9ed1\u6697\u7cbe\u9748'), form('\u9ed1\u6697\u7cbe\u9748(Lv75)', 75, bow(84), 90, 85, 0.21, '\u9ed1\u6697\u7cbe\u9748'), form('\u9ed1\u6697\u7cbe\u9748(Lv80)', 80, bow(90), 90, 85, 0.21, '\u9ed1\u6697\u7cbe\u9748'),
    form('\u9ed1\u6697\u6cd5\u5e2b(Lv75)', 75, M75, 90, 90, 0.24, '\u9ed1\u6697\u6cd5\u5e2b'),
    form('\u7518\u7279', 80, K80, 90, 85, 0.21), form('\u5e03\u9b6f\u8fea\u5361', 80, K80, 90, 85, 0.21),
    form('\u4e39\u7279\u65af', 75, K75, 90, 85, 0.21), form('\u6d77\u9732\u62dc', 75, bow(84), 90, 85, 0.21),
    form('\u9ec3\u91d1\u53f2\u96f7\u4f5b', 65, K55, 90, 80, 0.25), form('\u7d05\u8272\u6d77\u97f3\u8b66\u885b', 82, K82, 90, 85, 0.21),
    form('\u9280\u5149\u523a\u5ba2', 60, K55, 90, 80, 0.29), form('\u9ec3\u91d1\u523a\u5ba2', 65, K55, 90, 80, 0.25),
    form('\u8001\u864e', 80, K80, 90, 85, 0.21),
    form('\u706b\u7130\u5f13\u7bad\u624b', 55, bow(80), 90, 80, 0.33), form('\u9ed1\u6cd5\u5e2b', 55, M55, 90, 84, 0.38), form('\u9b54\u5973', 52, M55, 90, 84, 0.38),
    form('\u5c11\u5973\u8cfd\u5c3c\u65af', 52, M55, 90, 84, 0.38), form('\u9ed1\u7ffc\u8cfd\u5c3c\u65af', 75, M75, 90, 90, 0.24),
    form('\u6b7b\u795e', 55, K55, 90, 80, 0.33), form('\u5fb7\u96f7\u514b', 55, K55, 90, 80, 0.33), form('\u4e9e\u4e01\u8fd1\u885b\u968a', 55, K55, 90, 80, 0.33),
    form('\u54c8\u7dad', 30, EV, 90, 58, 0.69), form('\u571f\u7cbe\u9748\u738b', 45, EV, 90, 58, 0.69), form('\u827e\u5eab\u963f\u8332\u7279', 45, EV, 90, 58, 0.69),
    form('\u66fc\u6ce2\u5154', 15, EV, 90, 58, 0.69), form('\u80e1\u863f\u8514\u66fc\u6ce2\u5154', 15, EV, 90, 58, 0.69), form('\u9ed1\u8c93', 15, EV, 90, 58, 0.69), form('\u62db\u8ca1\u8c93', 15, EV, 90, 58, 0.69),
    form('\u5357\u74dc\u7a3b\u8349\u4eba', 15, EV, 90, 58, 0.69), form('\u6dd8\u6c23\u5c0f\u5b69', 15, EV, 90, 58, 0.69),
    form('\u9ad8\u7b49\u67ef\u5229', 30, EV, 90, 58, 0.69), form('\u9ad8\u7b49\u6d63\u718a', 30, EV, 90, 58, 0.69), form('\u9ad8\u7b49\u718a', 30, EV, 90, 58, 0.69), form('\u718a\u8c93', 30, EV, 90, 58, 0.69)
  ];
  window.__afkItemPolyForms = LIST;
  var BY = Object.create(null); LIST.forEach(function (f) { BY[f.n] = f; });
  var oFind = window.findPolyForm;
  window.findPolyForm = function (name) { var r = oFind.apply(this, arguments); if (r) return r; var f = BY[name]; return f ? { form: f, color: f.c } : null; };
  
  window.__afkEquipPoly = function (p) {
    if (!p || !p.eq || p._setPoly) return;
    for (var k in p.eq) {
      var it = p.eq[k], d = it && DB.items[it.id];
      if (!d || !d.ttmiEquipPoly) continue;
      var r = window.findPolyForm(d.ttmiEquipPoly);
      if (r && typeof makePolyState === 'function') { p._setPoly = makePolyState(r.form, r.color); p._setPoly.equipPoly = it.id; return; }
    }
  };
  
  try {
    LIST.forEach(function (f) {
      var look = f.look;
      if (look === f.n || !MORPH_BATTLE_ANIM.has(look)) { MORPH_BATTLE_ANIM.add(look); MORPH_ANIM_3DIR.add(look); }
      if (look !== f.n) MORPH_BATTLE_ALIAS[f.n] = (typeof MORPH_BATTLE_ALIAS[look] === 'string' ? MORPH_BATTLE_ALIAS[look] : look);
      else MORPH_BATTLE_ALIAS[f.n] = f.n;
    });
    ['\u9ed1\u6697\u7cbe\u9748(Lv55)', '\u9ed1\u6697\u7cbe\u9748(Lv75)', '\u9ed1\u6697\u7cbe\u9748(Lv80)', '\u6d77\u9732\u62dc', '\u706b\u7130\u5f13\u7bad\u624b'].forEach(function (n) { RANGED_POLY_FORMS.add(n); });
  } catch (e) {}
  console.log('[AFK-polys-item] \u5df2\u767b\u9304\u9053\u5177\u5c08\u7528\u8b8a\u8eab ' + LIST.length + ' \u7a2e');
})();

}catch(e){try{console.error("[pack] afk-polys-item.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
window.__AFK_TTMI_MAPS = {"_note":"\u5929\u5802\u900f\u8996\u93e1\uff08www.ttmi.me\uff09\u5730\u9ede\u602a\u7269\u6e05\u55ae\uff0c2026-10-22 \u8b80\u53d6\u3002\u540d\u7a31\u5df2\u8f49\u7e41\u9ad4\u3002[\u540d\u7a31, \u7b49\u7d1a, \u9996\u9818]","aden_field":{"t":"\u4e9e\u4e01\u5730\u5340","region":"aden","src":248,"mobs":[["\u5947\u7570\u9e1a\u9d61",65],["\u8725\u8734",65],["\u68ee\u6797\u8001\u864e",70],["\u8725\u8734\u4eba\u528d\u58eb",74],["\u8725\u8734\u4eba\u6230\u58eb",74],["\u8725\u8734\u4eba\u9b54\u6cd5\u5e2b",76],["\u5361\u723e\u514b",78,1]],"k":0.75,"cat":"wild","bg":"\u9ec3\u660f\u5c71\u8108"},"wind_dragon_lair":{"t":"\u98a8\u9f8d\u68f2\u606f\u5730","region":"aden","src":560,"mobs":[["\u51b0\u539f\u72fc\u4eba",78],["\u54c8\u7dad",82],["\u6bd2\u6bba\u4eba\u8702",82],["\u4f69\u5229\u514b",83],["\u83f2\u723e\u83f2\u723e",83],["\u6ce5\u9f8d(\u98a8)",85],["\u85cd\u54c8\u7dad",85],["\u746a\u4f9d\u5974",86],["\u7ffc\u9f8d",88],["\u8352\u9f8d(\u98a8)",88],["\u98a8\u9f8d\u7684\u8b1d\u6258\u96f7",74,1],["\u98a8\u9f8d\u7684\u5b88\u8b77\u8005",84,1],["\u746a\u4f9d\u5974\u590f\u9580",89,1],["\u6050\u6016\u7684\u6797\u5fb7\u62dc\u723e",94,1]],"k":1,"cat":"dungeon","bg":"\u707d\u5384\u7684\u6797\u5fb7\u62dc\u723e\u68f2\u606f\u5730"},"dv_dungeon_7":{"t":"\u9f8d\u4e4b\u8c37\u5730\u76e37\u6a13","region":"dragonvalley","src":385,"mobs":[["\u5730\u9f8d\u7684\u83ab\u59ae\u4e9e",85],["\u6ce5\u9f8d(\u5730)",85],["\u5730\u9f8d\u7684\u7cbe\u82f1\u5175",86],["\u8352\u9f8d(\u5730)",88],["\u6050\u6016\u7684\u5b89\u5854\u745e\u65af",92,1]],"k":1,"cat":"dungeon","bg":"\u9f8d\u4e4b\u8c37\u5730\u76e3\u6df1\u5c64"},"bandit_area":{"t":"\u5f37\u76dc\u51fa\u6c92\u5730","region":"giran","src":580,"mobs":[["\u5f37\u76dc\u72d9\u64ca\u624b",66],["\u5f37\u76dc(\u5200)",67],["\u5f37\u76dc(\u91d8\u9318)",67],["\u5f37\u76dc\u6e38\u64ca\u968a\u9577",68],["\u5f37\u76dc\u982d\u76ee",76,1]],"k":0.6,"cat":"wild","bg":"\u8352\u91ce"},"cyclops_area":{"t":"\u7368\u773c\u5de8\u4eba\u51fa\u6c92\u5730","region":"giran","src":581,"mobs":[["\u827e\u591a\u502b",58],["\u5b89\u666e",64],["\u6b50\u718a",64],["\u5b89\u666e\u9577\u8001",65],["\u9f20\u4eba",65],["\u68ee\u6797\u8001\u864e",70],["\u9ed1\u6697\u7cbe\u9748",72],["\u7368\u773c\u5de8\u4eba",73]],"k":0.6,"cat":"wild","bg":"\u68ee\u6797"},"dark_dragon_scar":{"t":"\u95c7\u9f8d\u7684\u50b7\u75d5","region":"giran","src":557,"mobs":[["\u6df1\u6df5\u4e4b\u82b1",70],["\u91d1\u5c6c\u8708\u86a3",70],["\u5730\u7344\u675f\u7e1b\u72ac",77],["\u8840\u9a0e\u58eb",77],["\u98df\u8150\u7378",77],["\u9ed1\u6697\u5fa9\u4ec7\u8005",77],["\u9ed1\u6697\u68f2\u6797\u8005",77],["\u9ed1\u864e",77],["\u5730\u7344\u5974\u96b8",78],["\u6df1\u7d05\u98db\u9f8d",78],["\u7279\u63d0\u65af",78],["\u95c7\u9ed1\u541b\u738b",78,1]],"k":0.65,"cat":"wild","bg":"\u9ed1\u6697\u5996\u7cbe\u8056\u5730"},"giran_jungle":{"t":"\u5bc6\u6797\u5730\u5e36","region":"giran","src":556,"mobs":[["\u90aa\u60e1\u7684\u590f\u6d1b\u4f2f",63],["\u5947\u7570\u9e1a\u9d61",65],["\u8725\u8734",65],["\u512a\u5361",68],["\u7c73\u5361",68],["\u90aa\u60e1\u7684\u694a\u679c\u91cc\u6069",68],["\u5361\u4f0a\u62c9",70],["\u8b8a\u5f62\u602a",70],["\u5e03\u840a\u5fb7",72],["\u827e\u6258",74]],"k":0.65,"cat":"wild","bg":"\u68ee\u6797"},"gludin_cemetery":{"t":"\u5893\u5712","region":"gludin","src":481,"mobs":[["\u58eb\u5175\u7684\u6028\u9748",20],["\u6028\u9748(\u7537)",22],["\u6028\u9748(\u5973)",25],["\u54c8\u8499\u5c07\u8ecd\u7684\u6028\u9748",35,1]],"k":0.6,"cat":"wild","bg":"\u53e4\u9b6f\u4e01"},"underworld_path":{"t":"\u6d77\u5e95\u96a7\u9053","region":"gludin","src":14,"mobs":[["\u4eba\u5f62\u6bad\u5c4d",57],["\u602a\u624b",78]],"k":0.35,"cat":"dungeon","bg":"\u5730\u4e0b\u901a\u90531\u6a13"},"death_ruin":{"t":"\u6b7b\u4ea1\u5ee2\u589f","region":"gludin","src":558,"mobs":[["\u4eba\u5f62\u6bad\u5c4d",57],["\u9ab7\u9acf\u5f13\u7bad\u624b",58],["\u9ab7\u9acf\u65a7\u624b",58],["\u9ab7\u9acf\u69cd\u5175",58],["\u53f2\u5df4\u6258",59],["\u98df\u5c4d\u9b3c",59],["\u98df\u4eba\u5996\u7cbe",60],["\u98df\u4eba\u5996\u7cbe\u738b",62],["\u4ea1\u8005\u7684\u76e3\u7763\u5b98",83,1]],"k":0.27,"cat":"wild","bg":"\u827e\u723e\u6469"},"deceased_tomb":{"t":"\u4ea1\u8005\u4e4b\u5893","region":"gludin","src":559,"mobs":[["\u4eba\u5f62\u6bad\u5c4d",57],["\u9ab7\u9acf\u5f13\u7bad\u624b",58],["\u9ab7\u9acf\u65a7\u624b",58],["\u9ab7\u9acf\u69cd\u5175",58],["\u53f2\u5df4\u6258",59],["\u98df\u5c4d\u9b3c",59],["\u6b7b\u795e",60],["\u9ed1\u9a0e\u58eb",63],["\u9ed1\u9a0e\u58eb\u968a\u9577",83,1]],"k":0.27,"cat":"dungeon","bg":"\u53e4\u4ee3\u5de8\u4eba\u4e4b\u5893"},"golem_lab":{"t":"\u9ad8\u5d19\u7814\u7a76\u6240","region":"heine","src":555,"mobs":[["\u602a\u624b(\u9ad8\u5d19\u7814\u7a76\u6240)",85],["\u725b\u4eba\u9ad8\u5d19",85],["\u9ad8\u5d19\u5b88\u8b77\u8005(\u77f3\u982d)",85],["\u9ad8\u5d19\u5b88\u8b77\u8005(\u7d05)",85],["\u9ad8\u5d19\u5b88\u8b77\u8005(\u85cd)",85],["\u9ad8\u5d19\u5b88\u8b77\u8005(\u9ec3)",85],["\u6cf0\u5766\u9ad8\u5d19",93,1]],"k":0.8,"cat":"dungeon","bg":"\u9ed1\u9b54\u6cd5\u7814\u7a76\u5ba4"},"oren_dwarf_village":{"t":"\u4f8f\u5112\u90e8\u843d","region":"oren","src":246,"mobs":[["\u7cbe\u92b3 \u4f8f\u5112\u5f13\u624b",70],["\u7cbe\u92b3 \u4f8f\u5112\u528d\u58eb",72],["\u7cbe\u92b3 \u4f8f\u5112\u69cd\u5175",72],["\u7cbe\u92b3 \u4f8f\u5112\u65a7\u982d\u5175",73],["\u7cbe\u92b3 \u4f8f\u5112\u5492\u8853\u5e2b",74],["\u7cbe\u92b3 \u4f8f\u5112\u5c07\u8ecd",75]],"k":0.7,"cat":"wild","bg":"\u6b50\u745e\u96ea\u539f"},"icequeen_palace":{"t":"\u51b0\u4e4b\u5973\u738b\u7684\u5bae\u6bbf","region":"oren","src":570,"mobs":[["\u51b0\u4e4b\u5973\u738b\u7981\u885b\u5175(\u5f13)",60],["\u51b0\u4e4b\u5973\u738b\u7981\u885b\u5175(\u77db)",60],["\u51b7\u51bd\u7684 \u51b0\u4eba",60],["\u51b7\u51bd\u7684 \u51b0\u77f3\u9ad8\u5d19",60],["\u51b7\u51bd\u7684 \u6bd2\u880d",60],["\u51b0\u9b54",55,1],["\u51b0\u4e4b\u5973\u738b",70,1]],"k":0.9,"cat":"dungeon","bg":"\u6c34\u6676\u6d1e\u7a74"},"ivory_yahee":{"t":"\u8c61\u7259\u5854(\u706b\u7130\u4e4b\u5f71)","region":"oren","src":549,"mobs":[["\u5bc6\u5bc6",60],["\u6d3b\u93a7\u7532(\u528d)",60],["\u7d19\u4eba",60],["\u9583\u96fb\u7403",61],["\u679c\u51cd\u602a",62],["\u6b7b\u4ea1\u4e4b\u528d",62],["\u6d3b\u93a7\u7532(\u76fe\u724c)",62],["\u77f3\u982d\u9ad8\u5d19",62],["\u8c61\u7259\u5854\u92fc\u9435\u9ad8\u5d19",65]],"k":0.85,"cat":"dungeon","bg":"\u8c61\u7259\u5854\u6df1\u5c64"},"shadow_temple_1":{"t":"\u6697\u5f71\u795e\u6bbf1\u6a13","region":"oren","src":369,"mobs":[["\u6df7\u6c8c\u7684\u53f8\u796d(\u69cd\u5175)",74],["\u6df7\u6c8c\u7684\u53f8\u796d(\u7a7a\u5175)",78],["\u6df7\u6c8c\u7684\u53f8\u796d(\u9a0e\u5175)",79],["\u6df7\u6c8c",78,1]],"k":0.7,"cat":"dungeon","bg":"\u6697\u5f71\u795e\u6bbf"},"shadow_temple_2":{"t":"\u6697\u5f71\u795e\u6bbf2\u6a13","region":"oren","src":370,"mobs":[["\u6df7\u6c8c\u7684\u53f8\u796d(\u69cd\u5175)",74],["\u6b7b\u4ea1\u7684\u53f8\u796d(\u5c0f\u60e1\u9b54)",80],["\u6b7b\u4ea1\u7684\u53f8\u796d(\u5df4\u5217\u65af)",80],["\u6b7b\u4ea1\u7684\u53f8\u796d(\u5df4\u98a8\u7279)",80],["\u6b7b\u4ea1\u7684\u53f8\u796d(\u601d\u514b\u5df4)",80],["\u6b7b\u4ea1\u7684\u53f8\u796d(\u60e1\u9b54)",80],["\u6b7b\u4ea1",79,1]],"k":0.7,"cat":"dungeon","bg":"\u6697\u5f71\u795e\u6bbf"},"shadow_temple_3":{"t":"\u6697\u5f71\u795e\u6bbf3\u6a13","region":"oren","src":371,"mobs":[["\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u5c0f\u60e1\u9b54)",85],["\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u5df4\u5217\u65af)",85],["\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u5df4\u98a8\u7279)",85],["\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u601d\u514b\u5df4)",85],["\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u60e1\u9b54)",85],["\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u69cd\u5175)",85],["\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u7a7a\u5175)",85],["\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u9a0e\u5175)",85],["\u706b\u7130\u4e4b\u5f71",89,1]],"k":0.7,"cat":"dungeon","bg":"\u6697\u5f71\u795e\u6bbf"},"ti_north":{"t":"\u5317\u5cf6","region":"talkingisland","src":562,"mobs":[["\u72fc\u4eba",50],["\u4f8f\u5112\u5f13\u624b",51],["\u4f8f\u5112\u528d\u58eb",52],["\u4f8f\u5112\u69cd\u5175",53],["\u904a\u8d70\u7684\u5e7d\u9748(\u7d05)",53],["\u904a\u8d70\u7684\u5e7d\u9748(\u7da0)",53],["\u4f8f\u5112\u5492\u8853\u5e2b",54],["\u840a\u80af",55],["\u77f3\u982d\u9ad8\u5d19",57]],"k":0.25,"cat":"wild","bg":"\u8aaa\u8a71\u4e4b\u5cf6\u5468\u908a"},"ti_orc_village":{"t":"\u5996\u9b54\u90e8\u843d","region":"talkingisland","src":563,"mobs":[["\u5996\u9b54",53],["\u5996\u9b54\u5f13\u7bad\u624b",53],["\u5996\u9b54\u69cd\u5175",55],["\u5996\u9b54\u6bad\u5c4d",55],["\u5996\u9b54\u9b25\u58eb",55],["\u6f02\u6d6e\u4e4b\u773c",55],["\u5996\u9b54\u6cd5\u5e2b",56],["\u77f3\u982d\u9ad8\u5d19",57],["\u9577\u8005",60]],"k":0.25,"cat":"wild","bg":"\u8aaa\u8a71\u4e4b\u5cf6\u5468\u908a"},"spider_forest":{"t":"\u8718\u86db\u68ee\u6797","region":"talkingisland","src":564,"mobs":[["\u5996\u9b54",53],["\u5996\u9b54\u5f13\u7bad\u624b",53],["\u904a\u8d70\u7684\u5e7d\u9748(\u7d05)",53],["\u904a\u8d70\u7684\u5e7d\u9748(\u7da0)",53],["\u5996\u9b54\u69cd\u5175",55],["\u5996\u9b54\u9b25\u58eb",55],["\u5996\u9b54\u6cd5\u5e2b",56],["\u590f\u6d1b\u4f2f",58],["\u694a\u679c\u91cc\u6069",63],["\u963f\u52d2\u5c3c\u4e9e",85,1]],"k":0.3,"cat":"wild","bg":"\u8aaa\u8a71\u4e4b\u5cf6\u5468\u908a"},"bk_outpost":{"t":"\u9ed1\u9a0e\u58eb\u524d\u54e8\u57fa\u5730","region":"talkingisland","src":565,"mobs":[["\u6f02\u6d6e\u4e4b\u773c",55],["\u9577\u8005",60],["\u9b54\u72fc",60],["\u53db\u5f92 \u9577\u8005",62],["\u9ed1\u9a0e\u58eb",63],["\u7cbe\u82f1\u9ed1\u9a0e\u58eb",82],["\u514b\u7279",88,1]],"k":0.4,"cat":"wild","bg":"\u8aaa\u8a71\u4e4b\u5cf6\u5468\u908a"},"windwood_wasteland":{"t":"\u8352\u5730","region":"windwood","src":566,"mobs":[["\u6f02\u6d6e\u4e4b\u773c",55],["\u77f3\u982d\u9ad8\u5d19",57],["\u8725\u8734\u4eba",62],["\u683c\u5229\u82ac",63]],"k":0.5,"cat":"wild","bg":"\u6c99\u6f20"},"training_dg1":{"t":"\u4fee\u7df4\u5730\u76e31\u6a13","region":"windwood","src":25,"mobs":[["\u72fc\u4eba",50],["\u840a\u80af",55],["\u8725\u8734\u4eba",62],["\u90aa\u60e1\u7684\u9ad8\u5d19",66],["\u7ffc\u9b54",75]],"k":0.7,"cat":"dungeon","bg":"\u5730\u76e3"},"training_dg2":{"t":"\u4fee\u7df4\u5730\u76e32\u6a13","region":"windwood","src":26,"mobs":[["\u90aa\u60e1\u7684\u9ad8\u5d19",66],["\u90aa\u60e1\u7684\u98df\u4eba\u5996\u7cbe",68],["\u90aa\u60e1\u7684\u98df\u4eba\u5996\u7cbe\u9996\u9818",72],["\u5730\u7344\u72ac",75],["\u7ffc\u9b54",75]],"k":0.7,"cat":"dungeon","bg":"\u5730\u76e3"},"training_dg3":{"t":"\u4fee\u7df4\u5730\u76e33\u6a13","region":"windwood","src":27,"mobs":[["\u90aa\u60e1\u7684\u98df\u4eba\u5996\u7cbe\u9996\u9818",72],["\u7ffc\u9b54",75],["\u90aa\u60e1\u7684\u9ed1\u9a0e\u58eb",75],["\u6f06\u9ed1\u7684\u98df\u4eba\u5996\u7cbe",76],["\u6f06\u9ed1\u7684\u5730\u7344\u72ac",79],["\u5b89\u666e\u6cd5\u5e2b",63,1],["\u9ed1\u9a0e\u58eb\u968a\u9577",83,1]],"k":0.7,"cat":"dungeon","bg":"\u5730\u76e3\u6df1\u5c64"},"training_dg4":{"t":"\u4fee\u7df4\u5730\u76e34\u6a13","region":"windwood","src":28,"mobs":[["\u7ffc\u9b54",75],["\u90aa\u60e1\u7684\u9ed1\u9a0e\u58eb",75],["\u6f06\u9ed1\u7684\u98df\u4eba\u5996\u7cbe",76],["\u6f06\u9ed1\u7684\u5730\u7344\u72ac",79],["\u6f06\u9ed1\u7684\u98df\u4eba\u5996\u7cbe\u738b",82],["\u5b89\u666e\u6cd5\u5e2b",63,1],["\u5c3f\u5c3f\u5c0f\u7ae5",75,1],["\u5947\u7f8e\u62c9\u723e\u5fb7",83,1]],"k":0.7,"cat":"dungeon","bg":"\u5730\u76e3\u6df1\u5c64"},"desire_cave":{"t":"\u617e\u671b\u6d1e\u7a74","region":"windwood","src":450,"mobs":[["\u5c0f\u60e1\u9b54",74],["\u571f\u4e4b\u5b88\u8b77\u8005",76],["\u6c34\u4e4b\u5b88\u8b77\u8005",76],["\u706b\u4e4b\u5b88\u8b77\u8005",76],["\u98a8\u4e4b\u5b88\u8b77\u8005",76]],"k":0.75,"cat":"dungeon","bg":"\u6d1e\u7a9f"},"desire_water":{"t":"\u6c34\u4e4b\u9818\u57df","region":"windwood","src":397,"mobs":[["\u6c34\u4e4b\u5b88\u8b77\u8005",76],["\u5c0f\u72c4\u9ad8",77],["\u72c4\u9ad8",80,1]],"k":0.75,"cat":"dungeon","bg":"\u6d1e\u7a9f"},"desire_fire":{"t":"\u706b\u4e4b\u9818\u57df","region":"windwood","src":398,"mobs":[["\u706b\u4e4b\u5b88\u8b77\u8005",76],["\u5c0f\u5b89\u52a0\u65af",77],["\u5b89\u52a0\u65af",80,1]],"k":0.75,"cat":"dungeon","bg":"\u6d1e\u7a9f"},"desire_earth":{"t":"\u5730\u4e4b\u9818\u57df","region":"windwood","src":399,"mobs":[["\u571f\u4e4b\u5b88\u8b77\u8005",76],["\u8afe\u7d0d",79,1]],"k":0.75,"cat":"dungeon","bg":"\u6d1e\u7a9f"},"desire_wind":{"t":"\u98a8\u4e4b\u9818\u57df","region":"windwood","src":400,"mobs":[["\u98a8\u4e4b\u5b88\u8b77\u8005",76],["\u5c0f\u5df4\u85a9\u65af",77],["\u5df4\u85a9\u65af",80,1]],"k":0.75,"cat":"dungeon","bg":"\u6d1e\u7a9f"},"barlog_room":{"t":"\u708e\u9b54\u623f\u9593","region":"windwood","src":401,"mobs":[["\u708e\u9b54",89,1]],"k":0.9,"cat":"dungeon","bg":"\u708e\u9b54\u8b01\u898b\u6240"},"demon_lab_1":{"t":"\u9b54\u65cf\u5be6\u9a57\u5ba4","region":"windwood","src":578,"mobs":[["\u60e1\u9b54\u5be6\u9a57\u9ad4(\u9ed1\u6697\u5b89\u7279)",35],["\u60e1\u9b54\u5be6\u9a57\u9ad4(\u7194\u5ca9\u9ad8\u5d19)",40],["\u60e1\u9b54\u5be6\u9a57\u9ad4(\u98df\u8150\u7378)",40],["\u60e1\u9b54\u5be6\u9a57\u9ad4(\u9b54\u72fc)",40],["\u60e1\u9b54\u5be6\u9a57\u9ad4(\u53f2\u840a\u59c6)",45],["\u60e1\u9b54\u5be6\u9a57\u9ad4(\u6df1\u6df5\u4e4b\u82b1)",45],["\u60e1\u9b54\u5be6\u9a57\u9ad4(\u63d0\u5361\u723e \u85a9\u5fb7\u6ce5\u5076)",50],["\u60e1\u9b54\u5be6\u9a57\u9ad4(\u6df1\u6df5\u706b\u9748)",55],["\u60e1\u9b54\u5be6\u9a57\u9ad4(\u5c0f\u60e1\u9b54)",60],["\u79d8\u5bc6\u5be6\u9a57\u5ba4\u8b66\u5099\u968a(\u69cd\u5175)",75],["\u79d8\u5bc6\u5be6\u9a57\u5ba4\u8b66\u5099\u968a(\u7a7a\u5175)",76],["\u79d8\u5bc6\u5be6\u9a57\u5ba4\u9a0e\u5175",77]],"k":0.8,"cat":"dungeon","bg":"\u9ed1\u9b54\u6cd5\u7814\u7a76\u5ba4"},"demon_lab_2":{"t":"\u9b54\u65cf\u5be6\u9a57\u5ba42\u6a13","region":"windwood","src":579,"mobs":[["\u8b8a\u7570\u6d77\u661f",80],["\u8b8a\u7570\u8725\u8734",80],["\u8b8a\u7570\u89f8\u9b1a\u4eba",80],["\u5be6\u9a57\u8b8a\u7570\u602a(\u5486\u54ee\u7ffc\u9b54)",85],["\u5be6\u9a57\u8b8a\u7570\u602a(\u6c34\u6676\u60e1\u9b54)",85],["\u5be6\u9a57\u8b8a\u7570\u602a(\u8766\u87f9\u7570\u9b54)",85],["\u53ef\u7591\u7684\u9b54\u65cf\u53f2\u52d2\u592b",85,1],["\u8b8a\u7570\u5be6\u9a57\u9ad4",89,1]],"k":0.85,"cat":"dungeon","bg":"\u9ed1\u9b54\u6cd5\u7814\u7a76\u5ba4"},"ship_grave":{"t":"\u8239\u8236\u4e4b\u5893","region":"burningwillow","src":392,"mobs":[["\u60e1\u9748\u53ec\u559a\u7269",30],["\u6df1\u6d77\u6bad\u5c4d",32],["\u6df1\u6d77\u7a74\u5c45\u4eba",32],["\u96b1\u85cf\u7684\u6df1\u6d77\u7a74\u5c45\u4eba",32],["\u6df1\u6d77\u98df\u5c4d\u9b3c",36],["\u6df1\u6d77\u5de8\u5927\u9c77\u9b5a",38],["\u8239\u8236\u4e4b\u5893\u6bad\u5c4d(\u7537)",38],["\u8239\u8236\u4e4b\u5893\u6bad\u5c4d(\u5973)",40],["\u60e1\u9748",45],["\u96b1\u85cf\u7684\u534a\u9b5a\u4eba",45]],"k":0.9,"cat":"wild","bg":"\u6d77\u8cca\u5cf6"},"abyss_lake":{"t":"\u5730\u5e95\u6e56","region":"burningwillow","src":285,"mobs":[["\u5730\u5e95\u87f9\u4eba",30],["\u5730\u5e95\u5de8\u738b\u87f2",34],["\u5730\u5e95\u8725\u8734\u4eba",35],["\u5730\u5e95\u86c7\u880d",36],["\u5730\u5e95\u9b54\u880d",36],["\u5730\u5e95\u591a\u773c\u602a",40],["\u5730\u5e95\u5de8\u738b\u9f9c",40],["\u5730\u5e95\u4f0a\u840a\u514b\u9813",44],["\u9a0e\u58eb\u54c8\u9054",50],["\u9808\u66fc",80,1]],"k":0.9,"cat":"dungeon","bg":"\u6d1e\u7a9f"},"dom_tower_1":{"t":"\u652f\u914d\u8005\u50b2\u6162\u4e4b\u58541\u6a13","region":"domtower","dom":true,"src":95,"mobs":[["\u6b6a\u66f2\u7684\u4e9e\u529b\u5b89",70],["\u6b6a\u66f2\u7684\u694a\u679c\u91cc\u6069",70],["\u6b6a\u66f2\u7684\u5947\u7f8e\u62c9",71],["\u6b6a\u66f2\u7684\u6885\u675c\u838e",72],["\u6b6a\u66f2\u7684\u86c7\u5973",72],["\u6b6a\u66f2\u7684\u5409\u5b89\u5c3c",75,1],["\u942e\u5200\u6b7b\u795e\u7684\u76e3\u8996\u8005",76,1],["\u6b6a\u66f2\u7684\u6f54\u5c3c\u65af\u5973\u738b",77,1]],"k":1,"cat":"dungeon","bg":"\u50b2\u6162\u4e4b\u5854"},"dom_tower_2":{"t":"\u652f\u914d\u8005\u50b2\u6162\u4e4b\u58542\u6a13","region":"domtower","dom":true,"src":96,"mobs":[["\u4e0d\u5e78\u7684\u5bc6\u5bc6",71],["\u4e0d\u5e78\u7684\u9b54\u72fc",71],["\u4e0d\u5e78\u7684\u591a\u773c\u602a",72],["\u4e0d\u5e78\u7684\u6b7b\u4ea1\u4e4b\u528d",72],["\u4e0d\u5e78\u7684\u601d\u514b\u5df4",73],["\u4e0d\u5e78\u7684\u53f2\u5854\u4f2f\u6d1b",75,1],["\u942e\u5200\u6b7b\u795e\u7684\u76e3\u8996\u8005",76,1],["\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54",78,1]],"k":1,"cat":"dungeon","bg":"\u50b2\u6162\u4e4b\u5854"},"dom_tower_3":{"t":"\u652f\u914d\u8005\u50b2\u6162\u4e4b\u58543\u6a13","region":"domtower","dom":true,"src":97,"mobs":[["\u6050\u6016\u7684\u706b\u708e\u86cb",71],["\u6050\u6016\u7684\u5730\u7344\u72ac",72],["\u6050\u6016\u7684\u5922\u9b58",73],["\u6050\u6016\u7684\u5c0f\u60e1\u9b54",73],["\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279",75],["\u6050\u6016\u7684\u963f\u5361\u6797",76,1],["\u6050\u6016\u7684\u963f\u845b\u59ae",76],["\u942e\u5200\u6b7b\u795e\u7684\u76e3\u8996\u8005",76,1],["\u6050\u6016\u7684\u5438\u8840\u9b3c",79,1]],"k":1,"cat":"dungeon","bg":"\u50b2\u6162\u4e4b\u5854"},"dom_tower_4":{"t":"\u652f\u914d\u8005\u50b2\u6162\u4e4b\u58544\u6a13","region":"domtower","dom":true,"src":98,"mobs":[["\u6b7b\u4ea1\u7684\u4eba\u5f62\u6bad\u5c4d",71],["\u6b7b\u4ea1\u7684\u9b6f\u80af",71,1],["\u6b7b\u4ea1\u7684\u53f2\u5df4\u6258",72],["\u6b7b\u4ea1\u7684\u9ab7\u9acf\u65a7\u624b",73],["\u6b7b\u4ea1\u7684\u9ab7\u9acf\u795e\u5c04\u624b",73],["\u6b7b\u4ea1\u7684\u9ab7\u9acf\u8fd1\u885b\u5175",73],["\u942e\u5200\u6b7b\u795e\u7684\u76e3\u8996\u8005",76,1],["\u6b7b\u4ea1\u7684\u6bad\u5c4d\u738b",80,1]],"k":1,"cat":"dungeon","bg":"\u50b2\u6162\u4e4b\u5854"},"dom_tower_5":{"t":"\u652f\u914d\u8005\u50b2\u6162\u4e4b\u58545\u6a13","region":"domtower","dom":true,"src":99,"mobs":[["\u5730\u7344\u7684\u9748\u9b42",73],["\u5730\u7344\u7684\u9748\u9b42(\u5927\u578b)",73],["\u5730\u7344\u7684\u5df4\u535a\u4e9e",74,1],["\u5730\u7344\u7684\u9b54\u6cd5\u5e2b",74],["\u5730\u7344\u7684\u92fc\u9435\u9ad8\u5d19",75],["\u942e\u5200\u6b7b\u795e\u7684\u76e3\u8996\u8005",76,1],["\u5730\u7344\u7684\u5e7c\u9f8d",77],["\u5730\u7344\u7684\u9aa8\u9f8d",77],["\u5730\u7344\u7684\u9ed1\u8c79",81,1]],"k":1,"cat":"dungeon","bg":"\u50b2\u6162\u4e4b\u5854"},"dom_tower_6":{"t":"\u652f\u914d\u8005\u50b2\u6162\u4e4b\u58546\u6a13","region":"domtower","dom":true,"src":100,"mobs":[["\u4e0d\u6b7b\u7684\u98df\u5c4d\u9b3c",74],["\u4e0d\u6b7b\u7684\u827e\u723e\u6469\u5175\u58eb",76],["\u942e\u5200\u6b7b\u795e\u7684\u76e3\u8996\u8005",76,1],["\u4e0d\u6b7b\u7684\u827e\u723e\u6469\u9b54\u6cd5\u5e2b",77],["\u4e0d\u6b7b\u7684\u51f1\u4f0a\u745f",78,1],["\u4e0d\u6b7b\u7684\u827e\u723e\u6469\u5c07\u8ecd",78],["\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b",82,1]],"k":1,"cat":"dungeon","bg":"\u50b2\u6162\u4e4b\u5854"},"dom_tower_7":{"t":"\u652f\u914d\u8005\u50b2\u6162\u4e4b\u58547\u6a13","region":"domtower","dom":true,"src":101,"mobs":[["\u6b98\u5fcd\u7684\u840a\u80af",75],["\u6b98\u5fcd\u7684\u51b0\u539f\u8001\u864e",76],["\u942e\u5200\u6b7b\u795e\u7684\u76e3\u8996\u8005",76,1],["\u6b98\u5fcd\u7684\u70c8\u708e\u7378",77],["\u6b98\u5fcd\u7684\u5eb7\u6069\u5fb7",78,1],["\u6b98\u5fcd\u7684\u963f\u897f\u5854\u57fa\u5967",78],["\u6b98\u5fcd\u7684\u827e\u8389\u7d72",83,1]],"k":1,"cat":"dungeon","bg":"\u50b2\u6162\u4e4b\u5854"},"dom_tower_8":{"t":"\u652f\u914d\u8005\u50b2\u6162\u4e4b\u58548\u6a13","region":"domtower","dom":true,"src":102,"mobs":[["\u942e\u5200\u6b7b\u795e\u7684\u76e3\u8996\u8005",76,1],["\u9ed1\u6697\u7684\u706b\u7130\u5f13\u7bad\u624b",77],["\u9ed1\u6697\u7684\u706b\u7130\u6230\u58eb",77],["\u9ed1\u6697\u7684\u9ed1\u9a0e\u58eb",78],["\u9ed1\u6697\u7684\u601d\u514b\u5df4\u5973\u7687",79],["\u9ed1\u6697\u7684\u6f54\u897f",79,1],["\u9ed1\u6697\u7684\u9a0e\u58eb\u8303\u5fb7",83,1]],"k":1,"cat":"dungeon","bg":"\u50b2\u6162\u4e4b\u5854"},"dom_tower_9":{"t":"\u652f\u914d\u8005\u50b2\u6162\u4e4b\u58549\u6a13","region":"domtower","dom":true,"src":103,"mobs":[["\u942e\u5200\u6b7b\u795e\u7684\u76e3\u8996\u8005",76,1],["\u4e0d\u6ec5\u7684\u9ab7\u9acf\u5f13\u7bad\u624b",79],["\u4e0d\u6ec5\u7684\u9ab7\u9acf\u6230\u58eb",80],["\u4e0d\u6ec5\u7684\u9ab7\u9acf\u8fd1\u885b\u5175",81],["\u4e0d\u6ec5\u7684\u62c9\u5eab\u5361",83,1],["\u4e0d\u6ec5\u7684\u9ab7\u9acf\u9a0e\u58eb",83],["\u4e0d\u6ec5\u7684\u5deb\u5996",84,1]],"k":1,"cat":"dungeon","bg":"\u50b2\u6162\u4e4b\u5854"},"dom_tower_10":{"t":"\u652f\u914d\u8005\u50b2\u6162\u4e4b\u585410\u6a13","region":"domtower","dom":true,"src":104,"mobs":[["\u942e\u5200\u6b7b\u795e\u7684\u76e3\u8996\u8005",76,1],["\u50b2\u6162\u7684\u963f\u897f\u5854\u57fa\u5967",82],["\u50b2\u6162\u7684\u601d\u514b\u5df4\u5973\u7687",83],["\u50b2\u6162\u7684\u5229\u7dad\u5766",84],["\u50b2\u6162\u7684\u5967\u99ac\u723e",84,1],["\u50b2\u6162\u7684\u70cf\u683c\u5974\u65af",84,1],["\u50b2\u6162\u7684\u963f\u65af\u6469\u592a",84]],"k":1,"cat":"dungeon","bg":"\u50b2\u6162\u4e4b\u5854"},"dom_tower_top":{"t":"\u652f\u914d\u8005\u50b2\u6162\u4e4b\u5854\u9802\u6a13","region":"domtower","dom":true,"src":105,"mobs":[["\u942e\u5200\u6b7b\u795e\u7684\u76e3\u8996\u8005",76,1],["\u6f54\u5c3c\u65af\u5973\u738b",83],["\u5e7b\u8c61\u773c\u9b54",84],["\u5438\u8840\u9b3c",85],["\u6bad\u5c4d\u738b",86],["\u9ed1\u8c79",86],["\u6728\u4e43\u4f0a\u738b",87],["\u827e\u8389\u7d72",87],["\u9a0e\u58eb\u8303\u5fb7",88],["\u5deb\u5996",89],["\u70cf\u683c\u5974\u65af",89],["\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e",89,1]],"k":1,"cat":"dungeon","bg":"\u50b2\u6162\u4e4b\u5854"}};

}catch(e){try{console.error("[pack] afk-maps-data.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var HD_ONLY = { '\u9ed1\u6697\u5996\u7cbe\u8056\u5730': 1 };   
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('maps')) return;
  var DATA = window.__AFK_TTMI_MAPS;
  if (!DATA || typeof DB === 'undefined' || typeof MAP_CATEGORIES === 'undefined' || typeof MAP_REGIONS === 'undefined') { console.warn('[AFK-maps] \u7f3a\u8cc7\u6599\uff0c\u7565\u904e'); return; }

  
  var TPL = {
    '\u8725\u8734': '\u90aa\u60e1\u8725\u8734', '\u68ee\u6797\u8001\u864e': '\u51b0\u539f\u8001\u864e', '\u8725\u8734\u4eba\u528d\u58eb': '\u8725\u8734\u4eba', '\u8725\u8734\u4eba\u6230\u58eb': '\u8725\u8734\u4eba', '\u8725\u8734\u4eba\u9b54\u6cd5\u5e2b': '\u90aa\u60e1\u8725\u8734', '\u5361\u723e\u514b': '\u7368\u773c\u5de8\u4eba',
    '\u6bd2\u6bba\u4eba\u8702': '\u5922\u5e7b\u4e4b\u5cf6\u6bba\u4eba\u8702', '\u4f69\u5229\u514b': '\u683c\u5229\u82ac', '\u83f2\u723e\u83f2\u723e': '\u54c8\u7dad', '\u6ce5\u9f8d(\u98a8)': '\u5927\u5730\u8352\u9f8d', '\u8352\u9f8d(\u98a8)': '\u5927\u5730\u8352\u9f8d', '\u85cd\u54c8\u7dad': '\u54c8\u7dad', '\u746a\u4f9d\u5974': '\u8725\u8734\u4eba',
    '\u98a8\u9f8d\u7684\u8b1d\u6258\u96f7': '\u98db\u9f8d', '\u98a8\u9f8d\u7684\u5b88\u8b77\u8005': '\u7ffc\u9f8d', '\u746a\u4f9d\u5974\u590f\u9580': '\u90aa\u60e1\u8725\u8734', '\u6050\u6016\u7684\u6797\u5fb7\u62dc\u723e': '\u6797\u5fb7\u62dc\u723e',
    '\u5730\u9f8d\u7684\u83ab\u59ae\u4e9e': '\u83ab\u59ae\u4e9e', '\u6ce5\u9f8d(\u5730)': '\u5927\u5730\u8352\u9f8d', '\u8352\u9f8d(\u5730)': '\u5927\u5730\u8352\u9f8d', '\u5730\u9f8d\u7684\u7cbe\u82f1\u5175': '\u5de8\u4eba\u6230\u58eb', '\u6050\u6016\u7684\u5b89\u5854\u745e\u65af': '\u5b89\u5854\u745e\u65af',
    '\u5f37\u76dc\u72d9\u64ca\u624b': '\u5f37\u76dc', '\u5f37\u76dc(\u5200)': '\u5f37\u76dc', '\u5f37\u76dc(\u91d8\u9318)': '\u5f37\u76dc', '\u5f37\u76dc\u6e38\u64ca\u968a\u9577': '\u5f37\u76dc',
    '\u827e\u591a\u502b': '\u5de8\u4eba', '\u5b89\u666e': '\u5b89\u666e\u9577\u8001', '\u6df1\u6df5\u4e4b\u82b1': '\u7206\u5f48\u82b1', '\u6df1\u7d05\u98db\u9f8d': '\u98db\u9f8d',
    '\u90aa\u60e1\u7684\u590f\u6d1b\u4f2f': '\u590f\u6d1b\u4f2f', '\u512a\u5361': '\u63d0\u5361\u723e\u827e\u5eab\u5c24\u5361(\u85cd)', '\u7c73\u5361': '\u63d0\u5361\u723e\u827e\u5eab\u5c24\u5361(\u767d)', '\u90aa\u60e1\u7684\u694a\u679c\u91cc\u6069': '\u8b8a\u7a2e\u694a\u679c\u91cc\u6069', '\u5361\u4f0a\u62c9': '\u63d0\u5361\u723e\u827e\u5eab\u5361\u4f0a\u62c9(\u85cd)', '\u5e03\u840a\u5fb7': '\u63d0\u5361\u723e\u827e\u5eab\u5df4\u62c9', '\u827e\u6258': '\u63d0\u5361\u723e\u827e\u5eab\u827e\u6258',
    '\u58eb\u5175\u7684\u6028\u9748': '\u9b3c\u9b42', '\u6028\u9748(\u7537)': '\u9b3c\u9b42', '\u6028\u9748(\u5973)': '\u7d05\u9b3c\u9b42', '\u54c8\u8499\u5c07\u8ecd\u7684\u6028\u9748': '\u8c61\u7259\u5854\u60e1\u9748',
    '\u4ea1\u8005\u7684\u76e3\u7763\u5b98': '\u6b7b\u795e', '\u9ed1\u9a0e\u58eb\u968a\u9577': '\u6697\u9ed1\u9ed1\u9a0e\u58eb',
    '\u602a\u624b(\u9ad8\u5d19\u7814\u7a76\u6240)': '\u602a\u624b', '\u725b\u4eba\u9ad8\u5d19': '\u92fc\u9435\u9ad8\u5d19', '\u9ad8\u5d19\u5b88\u8b77\u8005(\u77f3\u982d)': '\u77f3\u982d\u9ad8\u5d19', '\u9ad8\u5d19\u5b88\u8b77\u8005(\u7d05)': '\u7194\u5ca9\u9ad8\u5d19', '\u9ad8\u5d19\u5b88\u8b77\u8005(\u85cd)': '\u51b0\u77f3\u9ad8\u5d19', '\u9ad8\u5d19\u5b88\u8b77\u8005(\u9ec3)': '\u92fc\u9435\u9ad8\u5d19', '\u6cf0\u5766\u9ad8\u5d19': '\u6050\u6016\u7684\u92fc\u9435\u9ad8\u5d19',
    '\u7cbe\u92b3 \u4f8f\u5112\u5f13\u624b': '\u4f8f\u5112\u6230\u58eb', '\u7cbe\u92b3 \u4f8f\u5112\u528d\u58eb': '\u4f8f\u5112\u6230\u58eb', '\u7cbe\u92b3 \u4f8f\u5112\u69cd\u5175': '\u4f8f\u5112\u6230\u58eb', '\u7cbe\u92b3 \u4f8f\u5112\u65a7\u982d\u5175': '\u4f8f\u5112\u6230\u58eb', '\u7cbe\u92b3 \u4f8f\u5112\u5492\u8853\u5e2b': '\u4f8f\u5112', '\u7cbe\u92b3 \u4f8f\u5112\u5c07\u8ecd': '\u4f8f\u5112\u6230\u58eb',
    '\u51b0\u4e4b\u5973\u738b\u7981\u885b\u5175(\u5f13)': '\u51b0\u4eba', '\u51b0\u4e4b\u5973\u738b\u7981\u885b\u5175(\u77db)': '\u51b0\u4eba', '\u51b7\u51bd\u7684 \u51b0\u4eba': '\u51b0\u4eba', '\u51b7\u51bd\u7684 \u51b0\u77f3\u9ad8\u5d19': '\u51b0\u77f3\u9ad8\u5d19', '\u51b7\u51bd\u7684 \u6bd2\u880d': '\u6bd2\u880d',
    '\u6d3b\u93a7\u7532(\u528d)': '\u6d3b\u93a7\u7532', '\u6d3b\u93a7\u7532(\u76fe\u724c)': '\u6d3b\u93a7\u7532', '\u9583\u96fb\u7403': '\u8c61\u7259\u5854\u9583\u96fb\u7403', '\u679c\u51cd\u602a': '\u8c61\u7259\u5854\u679c\u51cd\u602a',
    '\u6df7\u6c8c\u7684\u53f8\u796d(\u69cd\u5175)': '\u6df7\u6c8c\u7684\u53f8\u796d(\u91ce\u7378)', '\u6df7\u6c8c\u7684\u53f8\u796d(\u7a7a\u5175)': '\u6df7\u6c8c\u7684\u53f8\u796d(\u98db\u7ffc)', '\u6df7\u6c8c\u7684\u53f8\u796d(\u9a0e\u5175)': '\u6df7\u6c8c\u7684\u53f8\u796d(\u91ce\u7378)',
    '\u6b7b\u4ea1\u7684\u53f8\u796d(\u5c0f\u60e1\u9b54)': '\u6b7b\u4ea1\u7684\u53f8\u796d(\u601d\u514b\u5df4)', '\u6b7b\u4ea1\u7684\u53f8\u796d(\u5df4\u5217\u65af)': '\u6b7b\u4ea1\u7684\u53f8\u796d(\u5df4\u98a8\u7279)', '\u6b7b\u4ea1\u7684\u53f8\u796d(\u60e1\u9b54)': '\u6b7b\u4ea1\u7684\u53f8\u796d(\u5df4\u98a8\u7279)',
    '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u5c0f\u60e1\u9b54)': '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)', '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u5df4\u5217\u65af)': '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)', '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u5df4\u98a8\u7279)': '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)', '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u601d\u514b\u5df4)': '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)',
    '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u60e1\u9b54)': '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)', '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u69cd\u5175)': '\u6df7\u6c8c\u7684\u53f8\u796d(\u91ce\u7378)', '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u7a7a\u5175)': '\u6df7\u6c8c\u7684\u53f8\u796d(\u98db\u7ffc)', '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u9a0e\u5175)': '\u6df7\u6c8c\u7684\u53f8\u796d(\u91ce\u7378)', '\u706b\u7130\u4e4b\u5f71': '\u8c61\u7259\u5854\u708e\u9b54\u4e4b\u5f71',
    '\u4f8f\u5112\u5f13\u624b': '\u4f8f\u5112', '\u4f8f\u5112\u528d\u58eb': '\u4f8f\u5112\u6230\u58eb', '\u4f8f\u5112\u69cd\u5175': '\u4f8f\u5112\u6230\u58eb', '\u4f8f\u5112\u5492\u8853\u5e2b': '\u4f8f\u5112', '\u904a\u8d70\u7684\u5e7d\u9748(\u7d05)': '\u7d05\u9b3c\u9b42', '\u904a\u8d70\u7684\u5e7d\u9748(\u7da0)': '\u9b3c\u9b42',
    '\u5996\u9b54\u69cd\u5175': '\u5996\u9b54\u9b25\u58eb', '\u9577\u8005': '\u9577\u8001', '\u963f\u52d2\u5c3c\u4e9e': '\u590f\u6d1b\u4f2f', '\u53db\u5f92 \u9577\u8005': '\u9577\u8001', '\u7cbe\u82f1\u9ed1\u9a0e\u58eb': '\u6697\u9ed1\u9ed1\u9a0e\u58eb',
    '\u90aa\u60e1\u7684\u9ad8\u5d19': '\u7194\u5ca9\u9ad8\u5d19', '\u7ffc\u9b54': '\u8c61\u7259\u5854\u7ffc\u9b54', '\u90aa\u60e1\u7684\u98df\u4eba\u5996\u7cbe': '\u98df\u4eba\u5996\u7cbe', '\u90aa\u60e1\u7684\u98df\u4eba\u5996\u7cbe\u9996\u9818': '\u98df\u4eba\u5996\u7cbe\u738b', '\u90aa\u60e1\u7684\u9ed1\u9a0e\u58eb': '\u6697\u9ed1\u9ed1\u9a0e\u58eb', '\u6f06\u9ed1\u7684\u98df\u4eba\u5996\u7cbe': '\u98df\u4eba\u5996\u7cbe',
    '\u6f06\u9ed1\u7684\u5730\u7344\u72ac': '\u6050\u6016\u7684\u5730\u7344\u72ac', '\u5b89\u666e\u6cd5\u5e2b': '\u5deb\u5e2b', '\u6f06\u9ed1\u7684\u98df\u4eba\u5996\u7cbe\u738b': '\u98df\u4eba\u5996\u7cbe\u738b', '\u5c3f\u5c3f\u5c0f\u7ae5': '\u5c0f\u60e1\u9b54', '\u5947\u7f8e\u62c9\u723e\u5fb7': '\u5947\u7f8e\u62c9',
    '\u571f\u4e4b\u5b88\u8b77\u8005': '\u5730\u5143\u7d20\u5b88\u8b77\u8005', '\u6c34\u4e4b\u5b88\u8b77\u8005': '\u6c34\u5143\u7d20\u5b88\u8b77\u8005', '\u706b\u4e4b\u5b88\u8b77\u8005': '\u706b\u5143\u7d20\u5b88\u8b77\u8005', '\u98a8\u4e4b\u5b88\u8b77\u8005': '\u98a8\u5143\u7d20\u5b88\u8b77\u8005',
    '\u5c0f\u72c4\u9ad8': '\u6c34\u9748\u4e4b\u4e3b', '\u72c4\u9ad8': '\u6df1\u6df5\u6c34\u9748', '\u5c0f\u5b89\u52a0\u65af': '\u706b\u9748\u4e4b\u4e3b', '\u5b89\u52a0\u65af': '\u6df1\u6df5\u706b\u9748', '\u8afe\u7d0d': '\u6df1\u6df5\u5730\u9748', '\u5c0f\u5df4\u85a9\u65af': '\u98a8\u9748\u4e4b\u4e3b', '\u5df4\u85a9\u65af': '\u6df1\u6df5\u98a8\u9748', '\u708e\u9b54': '\u708e\u9b54\u7684\u5206\u8eab',
    '\u60e1\u9b54\u5be6\u9a57\u9ad4(\u9ed1\u6697\u5b89\u7279)': '\u6c61\u67d3\u7684\u5b89\u7279', '\u60e1\u9b54\u5be6\u9a57\u9ad4(\u7194\u5ca9\u9ad8\u5d19)': '\u7194\u5ca9\u9ad8\u5d19', '\u60e1\u9b54\u5be6\u9a57\u9ad4(\u98df\u8150\u7378)': '\u98df\u8150\u7378', '\u60e1\u9b54\u5be6\u9a57\u9ad4(\u9b54\u72fc)': '\u9b54\u72fc', '\u60e1\u9b54\u5be6\u9a57\u9ad4(\u53f2\u840a\u59c6)': '\u8c61\u7259\u5854\u679c\u51cd\u602a',
    '\u60e1\u9b54\u5be6\u9a57\u9ad4(\u6df1\u6df5\u4e4b\u82b1)': '\u7206\u5f48\u82b1', '\u60e1\u9b54\u5be6\u9a57\u9ad4(\u63d0\u5361\u723e \u85a9\u5fb7\u6ce5\u5076)': '\u63d0\u5361\u723e\u85a9\u5fb7\u6ce5\u5076', '\u60e1\u9b54\u5be6\u9a57\u9ad4(\u6df1\u6df5\u706b\u9748)': '\u6df1\u6df5\u706b\u9748', '\u60e1\u9b54\u5be6\u9a57\u9ad4(\u5c0f\u60e1\u9b54)': '\u5c0f\u60e1\u9b54',
    '\u79d8\u5bc6\u5be6\u9a57\u5ba4\u8b66\u5099\u968a(\u69cd\u5175)': '\u62c9\u65af\u5854\u5df4\u5fb7\u8fd1\u885b\u968a', '\u79d8\u5bc6\u5be6\u9a57\u5ba4\u8b66\u5099\u968a(\u7a7a\u5175)': '\u6df7\u6c8c\u7684\u53f8\u796d(\u98db\u7ffc)', '\u79d8\u5bc6\u5be6\u9a57\u5ba4\u9a0e\u5175': '\u9b42\u9a0e\u58eb',
    '\u8b8a\u7570\u6d77\u661f': '\u6d77\u661f', '\u8b8a\u7570\u8725\u8734': '\u90aa\u60e1\u8725\u8734', '\u8b8a\u7570\u89f8\u9b1a\u4eba': '\u7a74\u5c45\u4eba', '\u5be6\u9a57\u8b8a\u7570\u602a(\u5486\u54ee\u7ffc\u9b54)': '\u8c61\u7259\u5854\u7ffc\u9b54', '\u5be6\u9a57\u8b8a\u7570\u602a(\u6c34\u6676\u60e1\u9b54)': '\u8c61\u7259\u5854\u60e1\u9b54\u4e4b\u5f71', '\u5be6\u9a57\u8b8a\u7570\u602a(\u8766\u87f9\u7570\u9b54)': '\u87f9\u4eba', '\u53ef\u7591\u7684\u9b54\u65cf\u53f2\u52d2\u592b': '\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b',
    '\u60e1\u9748\u53ec\u559a\u7269': '\u9b3c\u9b42', '\u6df1\u6d77\u6bad\u5c4d': '\u4eba\u5f62\u6bad\u5c4d', '\u6df1\u6d77\u7a74\u5c45\u4eba': '\u7a74\u5c45\u4eba', '\u96b1\u85cf\u7684\u6df1\u6d77\u7a74\u5c45\u4eba': '\u7a74\u5c45\u4eba', '\u6df1\u6d77\u98df\u5c4d\u9b3c': '\u98df\u5c4d\u9b3c', '\u6df1\u6d77\u5de8\u5927\u9c77\u9b5a': '\u5de8\u5927\u9c77\u9b5a',
    '\u8239\u8236\u4e4b\u5893\u6bad\u5c4d(\u7537)': '\u4eba\u5f62\u6bad\u5c4d', '\u8239\u8236\u4e4b\u5893\u6bad\u5c4d(\u5973)': '\u4eba\u5f62\u6bad\u5c4d', '\u60e1\u9748': '\u8c61\u7259\u5854\u60e1\u9748', '\u96b1\u85cf\u7684\u534a\u9b5a\u4eba': '\u4eba\u9b5a',
    '\u5730\u5e95\u87f9\u4eba': '\u87f9\u4eba', '\u5730\u5e95\u5de8\u738b\u87f2': '\u5de8\u87fb', '\u5730\u5e95\u8725\u8734\u4eba': '\u8725\u8734\u4eba', '\u5730\u5e95\u86c7\u880d': '\u6bd2\u880d', '\u5730\u5e95\u9b54\u880d': '\u6bd2\u880d', '\u5730\u5e95\u591a\u773c\u602a': '\u591a\u773c\u602a', '\u5730\u5e95\u5de8\u738b\u9f9c': '\u9f8d\u9f9c', '\u5730\u5e95\u4f0a\u840a\u514b\u9813': '\u4f0a\u840a\u514b\u9813', '\u9a0e\u58eb\u54c8\u9054': '\u9b42\u9a0e\u58eb', '\u9808\u66fc': '\u6df1\u6df5\u4e4b\u4e3b'
  };
  
  var TPL_DOM = {
    '\u942e\u5200\u6b7b\u795e\u7684\u76e3\u8996\u8005': '\u6b7b\u795e', '\u6b6a\u66f2\u7684\u4e9e\u529b\u5b89': '\u4e9e\u529b\u5b89', '\u6b6a\u66f2\u7684\u694a\u679c\u91cc\u6069': '\u8b8a\u7a2e\u694a\u679c\u91cc\u6069', '\u6b6a\u66f2\u7684\u5947\u7f8e\u62c9': '\u5947\u7f8e\u62c9', '\u6b6a\u66f2\u7684\u6885\u675c\u838e': '\u6885\u675c\u838e', '\u6b6a\u66f2\u7684\u86c7\u5973': '\u8b8a\u7a2e\u86c7\u5973', '\u6b6a\u66f2\u7684\u5409\u5b89\u5c3c': '\u5947\u7f8e\u62c9', '\u6b6a\u66f2\u7684\u6f54\u5c3c\u65af\u5973\u738b': '\u626d\u66f2\u7684\u6f54\u5c3c\u65af\u5973\u738b',
    '\u4e0d\u5e78\u7684\u5bc6\u5bc6': '\u90aa\u60e1\u5bc6\u5bc6', '\u4e0d\u5e78\u7684\u9b54\u72fc': '\u9b54\u72fc', '\u4e0d\u5e78\u7684\u591a\u773c\u602a': '\u90aa\u60e1\u591a\u773c\u602a', '\u4e0d\u5e78\u7684\u6b7b\u4ea1\u4e4b\u528d': '\u6b7b\u4ea1\u4e4b\u528d', '\u4e0d\u5e78\u7684\u601d\u514b\u5df4': '\u601d\u514b\u5df4', '\u4e0d\u5e78\u7684\u53f2\u5854\u4f2f\u6d1b': '\u5c0f\u5e7b\u8c61\u773c\u9b54', '\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54': '\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54',
    '\u6050\u6016\u7684\u706b\u708e\u86cb': '\u706b\u708e\u86cb', '\u6050\u6016\u7684\u5730\u7344\u72ac': '\u6050\u6016\u7684\u5730\u7344\u72ac', '\u6050\u6016\u7684\u5922\u9b58': '\u6050\u6016\u5922\u9b58', '\u6050\u6016\u7684\u5c0f\u60e1\u9b54': '\u5c0f\u60e1\u9b54', '\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279': '\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279', '\u6050\u6016\u7684\u963f\u5361\u6797': '\u4f0a\u5f17\u5229\u7279', '\u6050\u6016\u7684\u963f\u845b\u59ae': '\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279', '\u6050\u6016\u7684\u5438\u8840\u9b3c': '\u6050\u6016\u7684\u5438\u8840\u9b3c',
    '\u6b7b\u4ea1\u7684\u4eba\u5f62\u6bad\u5c4d': '\u4eba\u5f62\u6bad\u5c4d', '\u6b7b\u4ea1\u7684\u9b6f\u80af': '\u6b98\u66b4\u7684\u53f2\u5df4\u6258', '\u6b7b\u4ea1\u7684\u53f2\u5df4\u6258': '\u6b98\u66b4\u7684\u53f2\u5df4\u6258', '\u6b7b\u4ea1\u7684\u9ab7\u9acf\u65a7\u624b': '\u9ab7\u9acf\u65a7\u624b', '\u6b7b\u4ea1\u7684\u9ab7\u9acf\u795e\u5c04\u624b': '\u6b98\u66b4\u7684\u9ab7\u9acf\u795e\u5c04\u624b', '\u6b7b\u4ea1\u7684\u9ab7\u9acf\u8fd1\u885b\u5175': '\u9ab7\u9acf\u65a7\u624b', '\u6b7b\u4ea1\u7684\u6bad\u5c4d\u738b': '\u6b7b\u4ea1\u7684\u6bad\u5c4d\u738b',
    '\u5730\u7344\u7684\u9748\u9b42': '\u706b\u7130\u4e4b\u9748\u9b42(\u7d05)', '\u5730\u7344\u7684\u9748\u9b42(\u5927\u578b)': '\u706b\u7130\u4e4b\u9748\u9b42(\u85cd)', '\u5730\u7344\u7684\u5df4\u535a\u4e9e': '\u9aa8\u9f8d', '\u5730\u7344\u7684\u9b54\u6cd5\u5e2b': '\u706b\u7130\u4e4b\u9b54\u6cd5\u5e2b', '\u5730\u7344\u7684\u92fc\u9435\u9ad8\u5d19': '\u6050\u6016\u7684\u92fc\u9435\u9ad8\u5d19', '\u5730\u7344\u7684\u5e7c\u9f8d': '\u5e7c\u9f8d', '\u5730\u7344\u7684\u9aa8\u9f8d': '\u9aa8\u9f8d', '\u5730\u7344\u7684\u9ed1\u8c79': '\u5730\u7344\u7684\u9ed1\u8c79',
    '\u4e0d\u6b7b\u7684\u98df\u5c4d\u9b3c': '\u6b98\u66b4\u7684\u98df\u5c4d\u9b3c', '\u4e0d\u6b7b\u7684\u827e\u723e\u6469\u5175\u58eb': '\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u5c07\u8ecd', '\u4e0d\u6b7b\u7684\u827e\u723e\u6469\u9b54\u6cd5\u5e2b': '\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u5c07\u8ecd', '\u4e0d\u6b7b\u7684\u51f1\u4f0a\u745f': '\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u5c07\u8ecd', '\u4e0d\u6b7b\u7684\u827e\u723e\u6469\u5c07\u8ecd': '\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u5c07\u8ecd', '\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b': '\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b',
    '\u6b98\u5fcd\u7684\u840a\u80af': '\u6697\u9ed1\u840a\u80af', '\u6b98\u5fcd\u7684\u51b0\u539f\u8001\u864e': '\u51b7\u9177\u51b0\u539f\u8001\u864e', '\u6b98\u5fcd\u7684\u70c8\u708e\u7378': '\u706b\u7130\u70c8\u708e\u7378', '\u6b98\u5fcd\u7684\u5eb7\u6069\u5fb7': '\u51b7\u9177\u51b0\u539f\u8001\u864e', '\u6b98\u5fcd\u7684\u963f\u897f\u5854\u57fa\u5967': '\u706b\u7130\u963f\u897f\u5854\u57fa\u5967', '\u6b98\u5fcd\u7684\u827e\u8389\u7d72': '\u51b7\u9177\u7684\u827e\u8389\u7d72',
    '\u9ed1\u6697\u7684\u706b\u7130\u5f13\u7bad\u624b': '\u6697\u9ed1\u706b\u7130\u5f13\u7bad\u624b', '\u9ed1\u6697\u7684\u706b\u7130\u6230\u58eb': '\u6697\u9ed1\u706b\u7130\u6230\u58eb', '\u9ed1\u6697\u7684\u9ed1\u9a0e\u58eb': '\u6697\u9ed1\u9ed1\u9a0e\u58eb', '\u9ed1\u6697\u7684\u601d\u514b\u5df4\u5973\u7687': '\u6697\u9ed1\u601d\u514b\u5df4\u5973\u7687', '\u9ed1\u6697\u7684\u6f54\u897f': '\u6697\u9ed1\u601d\u514b\u5df4\u5973\u7687', '\u9ed1\u6697\u7684\u9a0e\u58eb\u8303\u5fb7': '\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7',
    '\u4e0d\u6ec5\u7684\u9ab7\u9acf\u5f13\u7bad\u624b': '\u6b98\u66b4\u7684\u9ab7\u9acf\u795e\u5c04\u624b', '\u4e0d\u6ec5\u7684\u9ab7\u9acf\u6230\u58eb': '\u9ab7\u9acf\u65a7\u624b', '\u4e0d\u6ec5\u7684\u9ab7\u9acf\u8fd1\u885b\u5175': '\u9ab7\u9acf\u65a7\u624b', '\u4e0d\u6ec5\u7684\u62c9\u5eab\u5361': '\u6b98\u66b4\u7684\u53f2\u5df4\u6258', '\u4e0d\u6ec5\u7684\u9ab7\u9acf\u9a0e\u58eb': '\u6697\u9ed1\u9ed1\u9a0e\u58eb', '\u4e0d\u6ec5\u7684\u5deb\u5996': '\u4e0d\u6ec5\u7684\u5deb\u5996',
    '\u50b2\u6162\u7684\u963f\u897f\u5854\u57fa\u5967': '\u706b\u7130\u963f\u897f\u5854\u57fa\u5967', '\u50b2\u6162\u7684\u601d\u514b\u5df4\u5973\u7687': '\u6697\u9ed1\u601d\u514b\u5df4\u5973\u7687', '\u50b2\u6162\u7684\u5229\u7dad\u5766': '\u9aa8\u9f8d', '\u50b2\u6162\u7684\u5967\u99ac\u723e': '\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7', '\u50b2\u6162\u7684\u70cf\u683c\u5974\u65af': '\u4e0d\u6ec5\u7684\u5deb\u5996', '\u50b2\u6162\u7684\u963f\u65af\u6469\u592a': '\u6697\u9ed1\u601d\u514b\u5df4\u5973\u7687',
    '\u6f54\u5c3c\u65af\u5973\u738b': '\u626d\u66f2\u7684\u6f54\u5c3c\u65af\u5973\u738b', '\u5e7b\u8c61\u773c\u9b54': '\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54', '\u5438\u8840\u9b3c': '\u6050\u6016\u7684\u5438\u8840\u9b3c', '\u6bad\u5c4d\u738b': '\u6b7b\u4ea1\u7684\u6bad\u5c4d\u738b', '\u9ed1\u8c79': '\u5730\u7344\u7684\u9ed1\u8c79', '\u6728\u4e43\u4f0a\u738b': '\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b', '\u827e\u8389\u7d72': '\u51b7\u9177\u7684\u827e\u8389\u7d72', '\u9a0e\u58eb\u8303\u5fb7': '\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7', '\u5deb\u5996': '\u4e0d\u6ec5\u7684\u5deb\u5996', '\u70cf\u683c\u5974\u65af': '\u4e0d\u6ec5\u7684\u5deb\u5996', '\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e': '\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e'
  };
  var byName = {};   
  Object.keys(DB.mobs).forEach(function (id) { var m = DB.mobs[id]; if (!m || m.siegeEnemy || m.pledgeEnemy) return; if (!byName[m.n]) byName[m.n] = id; });
  var round = function (x) { return Math.max(1, Math.round(x)); };
  var made = 0, missingTpl = [];
  var animCopy = function (n, t) {
    try {
      var target = (MOB_ANIM_ALIAS && MOB_ANIM_ALIAS[t]) || t;
      MOB_ANIM_ALIAS[n] = target;
      [MOB_ANIM_NAMES, MOB_ANIM_BAKED_SHADOW, MOB_SHADOW_TINT, MOB_ANIM_BIG, MOB_ANIM_SMALL, MOB_ANIM_SPRITE_SHADOW, MOB_ANIM_WEAPON_FX, MOB_ANIM_WEAPON_FX2, MOB_ANIM_8DIR].forEach(function (S) { try { if (S && S.has(t)) S.add(n); } catch (e) {} });
      [MOB_YLIFT, MOB_ANIM_DEATH_FX, MOB_ANIM_SKILL_FX].forEach(function (O) { try { if (O && O[t] != null && O[n] == null) O[n] = O[t]; } catch (e) {} });
    } catch (e) {}
  };
  var scaleMag = function (g, f) { if (!g) return g; var o = JSON.parse(JSON.stringify(g)); if (o.db != null) o.db = round(o.db * f); return o; };
  var newMob = function (name, lv, boss, tplName) {
    var tName = tplName || TPL[name], tid = tName && byName[tName], t = tid && DB.mobs[tid];
    if (!t) { missingTpl.push(name); return null; }
    var f = lv / Math.max(1, t.lv || 1), g = Math.pow(f, 1.6);
    var m = JSON.parse(JSON.stringify(t));
    delete m.img; m.n = name; m.lv = lv;
    m.hp = round((t.hp || 10) * g); m.exp = round((t.exp || 1) * g);
    m.goldMin = round((t.goldMin || 1) * f); m.goldMax = round((t.goldMax || 2) * f);
    m.db = round((t.db || 0) * f); m.hit = round((t.hit || 0) + (lv - (t.lv || 1)));
    m.ac = Math.round((t.ac || 0) - (lv - (t.lv || 1)) * 0.6); m.mr = Math.min(100, Math.max(0, Math.round((t.mr || 0) + (lv - (t.lv || 1)) * 0.5)));
    if (m.mag) m.mag = scaleMag(m.mag, f); if (m.mag2) m.mag2 = scaleMag(m.mag2, f);
    if (boss && !t.boss) { m.boss = true; m.hard = true; m.hp *= 6; m.exp *= 6; m.goldMin *= 5; m.goldMax *= 5; }
    if (!boss && t.boss) { m.boss = false; m.hard = false; m.hp = round(m.hp / 6); m.exp = round(m.exp / 6); }
    m.afkTtmi = true;
    var id = 'afk_ttmi_' + (++made);
    DB.mobs[id] = m; byName[name] = id;
    animCopy(name, tName);
    
    try { if (MOB_DROPS[tName] && !MOB_DROPS[name]) MOB_DROPS[name] = MOB_DROPS[tName].map(function (x) { return x.slice(); }); } catch (e) {}
    return id;
  };

  
  if (!MAP_REGIONS.some(function (r) { return r.key === 'domtower'; })) {
    var ti = MAP_REGIONS.findIndex(function (r) { return r.key === 'tower'; });
    MAP_REGIONS.splice(ti >= 0 ? ti + 1 : MAP_REGIONS.length, 0, { key: 'domtower', label: '\u652f\u914d\u8005\u50b2\u6162\u4e4b\u5854', maps: [] });
  }
  var REG = {}; MAP_REGIONS.forEach(function (r) { REG[r.key] = r; });
  var domIds = {};   
  var addedMaps = [];
  Object.keys(DATA).forEach(function (mapId) {
    if (mapId[0] === '_' || DB.maps[mapId]) return;
    var info = DATA[mapId], k = info.k || 1, ids = [];
    info.mobs.forEach(function (row) {
      var name = row[0], boss = !!row[2], id;
      if (info.dom) {
        id = domIds[name];
        if (!id) { var shown = byName[name] ? name + '(\u652f\u914d)' : name; id = newMob(shown, round(row[1] * k), boss, TPL_DOM[name]); if (id) { domIds[name] = id; DB.mobs[id].afkDomTower = true; } }
      } else {
        id = byName[name];
        if (!id) id = newMob(name, round(row[1] * k), boss);
      }
      if (id && ids.indexOf(id) < 0) ids.push(id);
    });
    if (!ids.length) return;
    DB.maps[mapId] = ids;
    var entry = { v: mapId, t: info.t, c: '#93c5fd' };
    (MAP_CATEGORIES[info.cat === 'dungeon' ? 'dungeon' : 'wild']).push(entry);
    if (REG[info.region]) {
      
      var rm = REG[info.region].maps, fm = /^(.*?)(\d+)\u6a13$/.exec(info.t), at = -1;
      if (fm) rm.forEach(function (x, i) { var m2 = /^(.*?)(\d+)\u6a13$/.exec(x.t || ''); if (m2 && m2[1] === fm[1] && Number(m2[2]) < Number(fm[2])) at = i; });
      if (at >= 0) rm.splice(at + 1, 0, { v: mapId, t: info.t }); else rm.push({ v: mapId, t: info.t });
    }
    
    try { if (info.bg) SPECIAL_AREA_BG[mapId] = HD_ONLY[info.bg] ? 'assets/area/1920x1080/' + info.bg + '.jpg' : 'assets/area/' + info.bg + '.jpg'; } catch (e) {}
    addedMaps.push(info.t);
  });
  
  try { if (DB.maps.demon_lab_2 && DB.maps.dark_magic_lab) DB.maps.dark_magic_lab = DB.maps.dark_magic_lab.filter(function (id) { return id !== 'afk_boss_mutant'; }); } catch (e) {}
  
  try { [['afk_mat_yh_head', 20], ['afk_mat_yh_tail', 20], ['afk_mat_yh_spine', 30], ['afk_mat_yh_wing', 50], ['afk_mat_yh_nail', 50]].forEach(function (r) { if (!DB.items[r[0]]) return; var a = MOB_DROPS['\u706b\u7130\u4e4b\u5f71'] = MOB_DROPS['\u706b\u7130\u4e4b\u5f71'] || []; if (!a.some(function (x) { return x[0] === r[0]; })) a.push(r); }); } catch (e) {}

  
  
  
  
  var cardRegions = [];
  try {
    if (typeof CARD_REGIONS !== 'undefined' && typeof CARD_MOB_INFO !== 'undefined' && typeof cardId === 'function') {
      var byRegion = {};
      Object.keys(DATA).forEach(function (mapId) { if (mapId[0] === '_' || !DB.maps[mapId] || !DATA[mapId].region) return; (byRegion[DATA[mapId].region] = byRegion[DATA[mapId].region] || []).push(mapId); });
      var extra = { tower: ['afk_boss_kenrauhel', 'afk_boss_cerenis'] };
      var regByKey = {}; CARD_REGIONS.forEach(function (r) { regByKey[r.key] = r; });
      
      if (byRegion.domtower && !regByKey.domtower) {
        var dr = { key: 'domtower', name: '\u652f\u914d\u8005\u50b2\u6162\u4e4b\u5854', stat: 'extraDmg', maps: byRegion.domtower.slice() };
        (function (b) { Object.defineProperty(dr, 'vals', { enumerable: true, get: function () { return (b && b.vals) || [1, 2, 3, 4, 5]; } }); })(regByKey.tower);
        var ti2 = CARD_REGIONS.findIndex(function (r) { return r.key === 'tower'; });
        CARD_REGIONS.splice(ti2 >= 0 ? ti2 + 1 : CARD_REGIONS.length, 0, dr); regByKey.domtower = dr;
        CARD_REGION_MOBS.domtower = [];
      }
      var lvOf = function (n) { var x = CARD_MOB_INFO[n]; return (x && x.mob && x.mob.lv) || 0; };
      Object.keys(byRegion).concat(Object.keys(extra)).forEach(function (rk) {
        var reg0 = regByKey[rk]; if (!reg0) return;
        var maps = byRegion[rk] || [], list = CARD_REGION_MOBS[rk] = CARD_REGION_MOBS[rk] || [], added = 0;
        var mapFor = rk === 'tower' ? 'pride_41_50' : null;
        var reg = function (id, mk) {
          var mob = DB.mobs[id]; if (!mob || !mob.n || mob.race === '\u8840\u76df' || mob.race === '\u5efa\u7bc9') return; var n = mob.n;
          if (!CARD_MOB_INFO[n]) CARD_MOB_INFO[n] = { id: id, mob: mob };
          if (list.indexOf(n) < 0) { list.push(n); added++; }
          (CARD_MOB_REGIONS[n] = CARD_MOB_REGIONS[n] || []); if (CARD_MOB_REGIONS[n].indexOf(rk) < 0) CARD_MOB_REGIONS[n].push(rk);
          (CARD_MOB_MAPS[n] = CARD_MOB_MAPS[n] || []); if (CARD_MOB_MAPS[n].indexOf(mk) < 0) CARD_MOB_MAPS[n].push(mk);
          CARD_TIERS.forEach(function (ct) {
            var cid = cardId(n, ct.t); if (DB.items[cid]) return;
            DB.items[cid] = { n: n + ' \u7684' + ct.sfx, type: 'misc', eff: 'card', cardTier: ct.t, cardMob: n, c: ct.col, img: ct.img, p: ct.price, gachaWeight: ct.weight,
              d: '\u602a\u7269\u5361\u7247\u3002\u4f7f\u7528\u4ee5\u5728\u5361\u7247\u6536\u96c6\u518a\u4e2d\u767b\u9304\u300c' + n + '\u300d\uff08' + ct.sfx + '\u6548\u679c\uff09\u3002' };
          });
        };
        maps.forEach(function (mk) {
          (DB.maps[mk] || []).forEach(function (id) { reg(id, mk); });
          try { _CARD_MAP_NAMES[mk] = DATA[mk].t; } catch (e) {}
          if (Array.isArray(reg0.maps) && reg0.maps.indexOf(mk) < 0) reg0.maps.push(mk);
        });
        (extra[rk] || []).forEach(function (id) { if (DB.mobs[id]) reg(id, mapFor); });
        list.sort(function (a, b) { return lvOf(a) - lvOf(b); });
        cardRegions.push(rk + ':+' + added);
      });
    }
  } catch (e) { console.warn('[AFK-maps] \u5361\u7247', e); }

  window.__afkMaps = { cardRegions: cardRegions, maps: addedMaps, newMobs: made, missingTpl: missingTpl };
  if (missingTpl.length) console.warn('[AFK-maps] \u627e\u4e0d\u5230\u6a23\u677f\uff1a', missingTpl.join('\u3001'));
  console.log('[AFK-maps] \u5df2\u555f\u7528\uff1a\u65b0\u589e ' + addedMaps.length + ' \u5f35\u5730\u5716\u3001' + made + ' \u7a2e\u602a\u7269');
})();

}catch(e){try{console.error("[pack] afk-maps.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('hitstun')) return;
  if (typeof window.applyPlayerHitstun !== 'function') { console.warn('[AFK-hitstun] \u627e\u4e0d\u5230 applyPlayerHitstun\uff0c\u7565\u904e'); return; }

  var CAP = 0.4;
  var S = function () { return (typeof state !== 'undefined' && state) ? state : null; };
  var capped = function (hs, interval) { return (interval > 0) ? Math.min(hs, interval * CAP) : hs; };

  window.applyPlayerHitstun = function () {
    var s = S(); if (!s || !player || player.dead) return;
    var hs = (player.d && player.d.hitstun) || 0;
    if (hs <= 0) return;
    
    if (!s._pStunCycle) {
      var iv = 0; try { iv = playerAttackIntervalTicks(true); } catch (e) {}
      s.pDmgTick = (s.pDmgTick || 0) - capped(hs, iv);
      s._pStunCycle = true;
    }
    
    if (!s._afkOffStun) {
      var ov = 0; try { ov = (typeof playerOffhandIntervalTicks === 'function') ? playerOffhandIntervalTicks(true) : 0; } catch (e) {}
      if (ov > 0) { s.pOffDmgTick = (Number(s.pOffDmgTick) || 0) - capped(hs, ov); s._afkOffStun = true; }
    }
    
    if (!s._afkCastStun && player.cds) {
      var cv = 0; try { cv = (typeof castIntervalTicks === 'function') ? castIntervalTicks(player, false) : 0; } catch (e) {}
      player.cds.atkSk = Math.max(0, Number(player.cds.atkSk) || 0) + capped(hs, cv);
      s._afkCastStun = true;
    }
  };
  if (typeof window.dualWieldOffhandAttack === 'function') {
    var oOff = window.dualWieldOffhandAttack;
    window.dualWieldOffhandAttack = function () { var s = S(); if (s) s._afkOffStun = false; return oOff.apply(this, arguments); };
  }
  if (typeof window.castSkill === 'function') {
    var oCast = window.castSkill;
    window.castSkill = function () { var r = oCast.apply(this, arguments); if (r) { var s = S(); if (s) s._afkCastStun = false; } return r; };
  }
  
  window.__afkHitstunFor = function (ally) {
    var hs = (ally && ally.d && ally.d.hitstun) || 0; if (hs <= 0) return 0;
    var iv = 0; try { iv = allyAttackIntervalTicks(ally, ally.statuses || {}); } catch (e) {}
    return capped(hs, iv);
  };

  window.__afkHitstun = { CAP: CAP };
  console.log('[AFK-hitstun] \u5df2\u555f\u7528\uff1a\u4e3b\u624b\uff0f\u526f\u624b\uff0f\u653b\u64ca\u65bd\u6cd5\u4e00\u81f4\u5403\u786c\u76f4\uff0c\u6bcf\u6b21\u6700\u591a\u5ef6\u5f8c\u52d5\u4f5c\u9593\u9694\u7684 40%');
})();

}catch(e){try{console.error("[pack] afk-hitstun.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('ringany')) return;

  var cache = { at: 0, key: '', raw: '' };
  var whRaw = function () {
    try {
      var k = (typeof whKey === 'function') ? whKey() : null; if (!k) return '';
      var now = Date.now();
      if (cache.key === k && now - cache.at < 3000) return cache.raw;
      var raw = (typeof _lzGet === 'function') ? _lzGet(k) : localStorage.getItem(k);
      cache = { at: now, key: k, raw: raw || '' };
      return cache.raw;
    } catch (e) { return ''; }
  };
  var inWh = function (id) { var r = whRaw(); return !!r && r.indexOf('"' + id + '"') >= 0; };
  var inInv = function (id) { try { return !!(player && player.inv && player.inv.some(function (i) { return i && i.id === id && (i.cnt || 0) > 0; })); } catch (e) { return false; } };
  var has = function (id) { return inInv(id) || inWh(id); };
  window.__afkRingHas = has;

  
  ['whDeposit', 'whWithdraw', 'whDepositAll', 'whWithdrawAll', 'saveWarehouse', '_whWrite'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function () { cache.at = 0; try { return o.apply(this, arguments); } finally { cache.at = 0; } };
  });

  if (typeof window.hasPolyRing === 'function') {
    var oPoly = window.hasPolyRing;
    window.hasPolyRing = function () { return oPoly.apply(this, arguments) || has('acc_117'); };
  }
  if (typeof window.hasTeleportRing === 'function') {
    var oTp = window.hasTeleportRing;
    window.hasTeleportRing = function () { return oTp.apply(this, arguments) || has('acc_116'); };
  }
  if (typeof window.hasSummonCtrlRing === 'function') {
    var oSum = window.hasSummonCtrlRing;
    window.hasSummonCtrlRing = function () { return oSum.apply(this, arguments) || has('acc_summon_ctrl'); };
  }
  
  try {
    ['acc_116', 'acc_117', 'acc_summon_ctrl'].forEach(function (id) { var d = DB.items[id]; if (d && d.d && d.d.indexOf('\u4e0d\u7528\u88dd\u5099') < 0) d.d += '\uff08\u4e0d\u7528\u88dd\u5099\uff1a\u653e\u5728\u80cc\u5305\u6216\u5009\u5eab\u5c31\u6709\u6548\u679c\uff09'; });
  } catch (e) {}

  console.log('[AFK-ringany] \u5df2\u555f\u7528\uff1a\u53ec\u559a\uff0f\u50b3\u9001\uff0f\u8b8a\u5f62\u63a7\u5236\u6212\u6307\u653e\u80cc\u5305\u6216\u5009\u5eab\u5373\u751f\u6548');
})();

}catch(e){try{console.error("[pack] afk-ringany.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var lerp = function (pts, x) {
    x = Number(x) || 0;
    if (x <= pts[0][0]) return pts[0][1];
    for (var i = 1; i < pts.length; i++) if (x <= pts[i][0]) { var a = pts[i - 1], b = pts[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }
    return pts[pts.length - 1][1];
  };
  var step = function (pts, x) { x = Number(x) || 0; var v = pts[0][1]; for (var i = 0; i < pts.length; i++) if (x >= pts[i][0]) v = pts[i][1]; return v; };
  var C = W.AFK_CURVES = {
    lerp: lerp, step: step,
    MR: [[0, 1], [100, 0.5], [200, 0.4], [400, 0.25], [600, 0.13], [800, 0.05], [1000, 0.01]],
    ELE_PCT: [[0, 0], [50, 50], [300, 100]],
    ELE_DREAM: [[0, 1.5], [50, 1.0], [100, 0.8], [150, 0.7], [200, 0.6], [250, 0.5], [300, 0.4], [400, 0.3], [500, 0.2], [600, 0.15], [700, 0.10], [800, 0.01]],
    NONE_DREAM: [[0, 1], [100, 0.99], [200, 0.97], [300, 0.95], [400, 0.93], [500, 0.90], [600, 0.85], [700, 0.80], [800, 0.75], [900, 0.70], [1000, 0.64]]
  };
  W.mrMult = function (mr) { return lerp(C.MR, Math.max(0, Number(mr) || 0)); };
  
  C.MR_TAKEN = C.MR.map(function (pt) { return [pt[0] * 2, pt[1]]; });
  W.mrMultTaken = function (mr) { return lerp(C.MR_TAKEN, Math.max(0, Number(mr) || 0)); };
  W.effResistPct = function (v) { return lerp(C.ELE_PCT, Math.max(0, Number(v) || 0)); };
  console.log('[AFK-curves] \u5df2\u555f\u7528\uff1a\u9b54\u9632\uff0f\u5c6c\u6027\u6297\u6027\u66f2\u7dda\u7d71\u4e00\uff08\u4e00\u4efd\u8868\u3001\u4e00\u500b\u5167\u63d2\u51fd\u5f0f\uff09');
})();

}catch(e){try{console.error("[pack] afk-curves.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'res1000', parent: 'dreamhell', name: '\u5c6c\u6027\u6297\u6027\u4e0a\u9650 1000\uff08\u6eff\u6297\u8f49\u7269\u7406\uff09', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u706b\u6c34\u98a8\u5730\u6297\u6027\u4e0a\u9650\u5f9e 800 \u63d0\u9ad8\u5230 1000\uff1b\u6297\u6027\u6eff 1000 \u6642\uff0c\u90a3\u500b\u5c6c\u6027\u7684\u50b7\u5bb3\u6539\u7576\u7269\u7406\u3001\u53ea\u53d7\u4e00\u534a\uff0c\u53e6\u5916\u56de\u5fa9 10%' });
  if (T && !T.enabled('resist')) return;
  
  var lastReal = null;
  var realP = function () {
    try { if (typeof _recomputingAlly !== 'undefined' && _recomputingAlly && lastReal) return lastReal; } catch (e) {}
    var p = typeof player !== 'undefined' ? player : null;
    if (p && p.cls && !p._allyName) lastReal = p;
    return p;
  };
  var fullOn = function () { if (T && !T.enabled('res1000')) return false; var p = realP(); return !(p && p.classicMode); };

  var CAP = 500, IMMUNE = 1000;
  
  var riftOn = function () { try { return !!(window.__afkDimRiftOn && window.__afkDimRiftOn()); } catch (e) { return false; } };
  var IMM = function () { return riftOn() ? 2000 : IMMUNE; };
  var RIFT_K = 2;   
  var CONV = { take: 0.5, heal: 0.1 };   
  var ELE_KEY = { fire: 'resFire', water: 'resWater', wind: 'resWind', earth: 'resEarth' };
  
  var PTS = [[0, 1.5], [50, 1.0], [100, 0.8], [150, 0.7], [200, 0.6], [250, 0.5], [300, 0.4], [400, 0.3], [500, 0.2], [600, 0.15], [700, 0.10], [800, 0.01]];
  var eleFactor = function (v) {
    v = Math.max(0, Number(v) || 0);
    if (v >= PTS[PTS.length - 1][0]) return PTS[PTS.length - 1][1];
    for (var i = 1; i < PTS.length; i++) {
      if (v <= PTS[i][0]) { var a = PTS[i - 1], b = PTS[i]; return a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]); }
    }
    return 1;
  };
  
  var nonePctMult = function (v) {
    v = Math.max(0, Number(v) || 0);
    if (v >= 1000) return 0.8 * 0.8;
    var tbl = [[900, 0.30], [800, 0.25], [700, 0.20], [600, 0.15], [500, 0.10], [400, 0.07], [300, 0.05], [200, 0.03], [100, 0.01]];
    for (var i = 0; i < tbl.length; i++) if (v >= tbl[i][0]) return 1 - tbl[i][1];
    return 1;
  };
  
  if (window.AFK_CURVES) {
    var CV = window.AFK_CURVES;
    eleFactor = function (v) { return CV.lerp(CV.ELE_DREAM, Math.max(0, Number(v) || 0)); };
    nonePctMult = function (v) { return CV.step(CV.NONE_DREAM, Math.max(0, Number(v) || 0)); };
  }
  window.__afkEleFactor = eleFactor;
  window.__afkResFull = { on: function () { return fullOn(); }, IMMUNE: IMMUNE, CAP4_OLD: 800, CAP4_NEW: 1000, CONV: CONV, last: null };
  
  var dreamOn = function () { try { return !!(typeof player !== 'undefined' && player && player.sherineDream && player.sherineMad); } catch (e) { return false; } };
  
  var pend = null;
  var conv = function (d, isPhys, base, direct) {
    if (direct) return base * (CONV.take - CONV.heal);
    pend = { d: d, kind: isPhys ? 'phys' : 'magic', t: (typeof state !== 'undefined' && state) ? state.ticks : 0 };
    return base;
  };
  var eleMult = function (d, ele, isPhys, direct) {
    var key = ELE_KEY[ele]; if (!key || !d) return 1;
    var v = Number(d[key]) || 0;
    if (v >= IMM()) return conv(d, isPhys, isPhys ? 1 : nonePctMult(d.resNone), direct);   
    return eleFactor(riftOn() ? v / (window.__afkRiftResK || RIFT_K) : v);
  };
  var noneRes = function (d, dmg) {
    if (!dreamOn()) return dmg;   
    if (!(dmg > 0) || !d) return dmg;
    var v = Number(d.resNone) || 0; if (v <= 0) return dmg;
    var out = Math.floor(dmg * nonePctMult(v)) - Math.min(CAP, Math.floor(v));
    return Math.max(1, out);
  };

  
  var eleMultOrig = function (d, ele, isPhys, direct) {
    var key = ELE_KEY[ele]; if (!key || !d) return 1;
    var v = Number(d[key]) || 0;
    if (v >= IMMUNE) return conv(d, isPhys, 1, direct);
    if (!v) return 1;
    var pct = typeof effResistPct === 'function' ? effResistPct(v) : v;
    return Math.max(0, Math.min(1, 1 - pct / 100));
  };
  Object.defineProperty(window, '__afkEleMult', { configurable: true, get: function () { return dreamOn() ? eleMult : (fullOn() ? eleMultOrig : undefined); }, set: function () {} });
  
  var installConv = function () {
    var o = window.__afkTaken; if (typeof o !== 'function' || o.__afkResConv) return;
    var w = function (ent, dmg, mob, kind) {
      var v = o.apply(this, arguments), p = pend; pend = null;
      try {
        if (!p || !ent || !(v > 0) || p.d !== ent.d || p.kind !== kind || p.t !== ((typeof state !== 'undefined' && state) ? state.ticks : 0)) return v;
        var take = Math.floor(v * CONV.take), heal = Math.floor(v * CONV.heal);
        if (heal > 0) { if (ent === player) player.hp += heal; else ent.curHp = (ent.curHp || 0) + heal; }   
        window.__afkResFull.last = { raw: v, take: take, heal: heal };
        return take;
      } catch (e) { return v; }
    };
    w.__afkResConv = true; window.__afkTaken = w;
  };
  window.addEventListener('load', installConv);
  Object.defineProperty(window, '__afkNoneRes', { configurable: true, get: function () { return noneRes; }, set: function () {} });

  
  
  
  if (typeof window.magicAttrDefense === 'function') {
    var oMAD = window.magicAttrDefense;
    window.magicAttrDefense = function (target, ele) {
      var key = ELE_KEY[ele]; if (!key || !target || !dreamOn()) return oMAD.apply(this, arguments);
      var d = target.d || target, v = Number(d[key]) || 0;
      var fr = target === player || (player && (player.allies || []).indexOf(target) >= 0), rk = riftOn() && fr;
      var f = v >= (rk ? 2000 : IMMUNE) ? nonePctMult(d.resNone) : eleFactor(rk ? v / (window.__afkRiftResK || RIFT_K) : v);
      return 1 - f;
    };
  }
  if (typeof window.magicDamageCoef === 'function') {
    var oMDC = window.magicDamageCoef;
    window.magicDamageCoef = function (dStats, attrDefense, spellTier) {
      var r = oMDC.apply(this, arguments), a = Number(attrDefense) || 0;
      if (a < 0) r += (-a) * (spellTier == null ? 1 : (typeof magicTierMult === 'function' ? magicTierMult(spellTier) : 1));
      return r;
    };
  }

  
  if (typeof window._updateUIImpl === 'function') {
    var oUI = window._updateUIImpl;
    window._updateUIImpl = function () {
      var r = oUI.apply(this, arguments);
      try {
        var d = player && player.d; if (!d || !dreamOn()) return r;
        [['dt-resfire', 'resFire'], ['dt-reswater', 'resWater'], ['dt-reswind', 'resWind'], ['dt-researth', 'resEarth'], ['dt-resnone', 'resNone']].forEach(function (a) {
          var el = document.getElementById(a[0]), v = Math.round(d[a[1]] || 0); if (!el || v <= CAP) return;
          var t = CAP + '(+' + (v - CAP) + ')'; if (el.textContent !== t) el.textContent = t;
        });
      } catch (e) {}
      return r;
    };
  }

  
  
  
  var ELE4 = ['resFire', 'resWater', 'resWind', 'resEarth'], CAP4_OLD = 800, CAP4_NEW = 1000;
  var TOTAL_CAP = { resFire: CAP4_OLD, resWater: CAP4_OLD, resWind: CAP4_OLD, resEarth: CAP4_OLD, resNone: CAP4_OLD };
  window.__afkResCap = TOTAL_CAP;
  var clampRes = function () {
    try {
      var c4 = fullOn() ? CAP4_NEW : CAP4_OLD; ELE4.forEach(function (k) { TOTAL_CAP[k] = riftOn() ? 2000 : c4; }); TOTAL_CAP.resNone = c4;
      var d = typeof player !== 'undefined' && player && player.d; if (!d) return;
      for (var k in TOTAL_CAP) if ((Number(d[k]) || 0) > TOTAL_CAP[k]) { d['_raw_' + k] = d[k]; d[k] = TOTAL_CAP[k]; } else d['_raw_' + k] = d[k];
    } catch (e) {}
  };
  var installCap = function () {
    if (typeof window.recomputeStats !== 'function' || window.recomputeStats.__afkResCap) return;
    var oR = window.recomputeStats;
    window.recomputeStats = function () { var r = oR.apply(this, arguments); clampRes(); return r; };
    window.recomputeStats.__afkResCap = true;
  };
  installCap();
  window.addEventListener('load', function () { window.recomputeStats && (window.recomputeStats.__afkResCap = false); installCap(); });
  console.log('[AFK-resist] \u5df2\u555f\u7528\uff1a\u5c6c\u6027\u6297\u6027\u67e5\u8868\uff080\uff1d+50%\u3001500\uff1d-80%\u3001\u6ea2\u51fa +500 \u514d\u75ab\uff09\u3001\u7121\u5c6c\u6027\u6297\u6027\u6e1b\u7269\u7406\u50b7\u5bb3');
})();

}catch(e){try{console.error("[pack] afk-resist.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('dreamhell')) return;
  if (typeof DB === 'undefined' || typeof window.killMob !== 'function') return;

  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var dreamOn = function () { try { return !!(player && player.sherineDream && player.sherineMad); } catch (e) { return false; } };
  var reborn = function () { try { return !!(player && player.rebirth > 0); } catch (e) { return false; } };
  var active = function () { return dreamOn() && reborn(); };
  
  var instanceMap = function () {
    try {
      var st = S(), c = (typeof mapState !== 'undefined' && mapState) ? String(mapState.current || '') : '';
      if (!c || /^town_/.test(c)) return false;
      if (st.riftRun || st.dreamStar || st._afkFinal) return true;
      var cat = typeof mapCategoryOf === 'function' ? mapCategoryOf(c) : '';
      if (cat === 'siege' || cat === 'special' || cat === 'rift') return true;
      return /^afk_|_nest|_lair$|^antharas_|^fafurion_|^valakas_|^lindvior_|king_.*room$/.test(c);
    } catch (e) { return false; }
  };
  var limitOn = function () { return dreamOn() || instanceMap(); };
  var clog = function (h, k) { try { if (!S().ff) logCombat(h, k || 'enemy'); } catch (e) {} };

  
  var teamHit = function (pct, why) {
    var hit = [];
    try {
      if (!player.dead) {
        var d0 = Math.floor(Math.max(0, player.hp || 0) * pct); if (d0 > 0) { player.hp -= d0; hit.push('\u4f60 ' + d0); }
        if (player.hp <= 0 && typeof killPlayer === 'function') killPlayer();
      }
      GiranPartyView.combatAllies().forEach(function (x) {
        if (!x || x._downed || !(x.curHp > 0)) return;
        var d = Math.floor(Math.max(0, x.curHp || 0) * pct); if (d <= 0) return; x.curHp -= d; hit.push((x._allyName || '\u50ad\u5175') + ' ' + d);
        if (x.curHp <= 0) { x.curHp = 0; x._downed = true; x._reviveCd = 150; }
      });
      try {
        (typeof petsOutList === 'function' ? petsOutList() : []).forEach(function (pt) {
          if (!pt || pt._downed || !(pt.hp > 0)) return;
          var mh = typeof petMhpEff === 'function' ? petMhpEff(pt) : (pt.mhp || pt.hp);
          var d = Math.floor(Math.max(0, pt.hp || 0) * pct); if (d <= 0) return; pt.hp -= d; hit.push('\u5bf5\u7269' + pt.form + ' ' + d);
          if (pt.hp <= 0 && typeof _petDown === 'function') _petDown(pt, why);
        });
        if (typeof petMarkDirty === 'function') petMarkDirty();
      } catch (e) {}
      try {
        (player.summonsV2 || []).forEach(function (sm) {
          if (!sm || sm._downed || !(sm.hp > 0)) return;
          var d = Math.floor(Math.max(0, sm.hp || 0) * pct); if (d <= 0) return; sm.hp -= d; hit.push('\u53ec\u559a' + sm.form + ' ' + d);
          if (sm.hp <= 0) { sm.hp = 0; sm._downed = true; sm._diedAt = Date.now(); }
        });
      } catch (e) {}
    } catch (e) {}
    return hit;
  };

  
  var shielded = function (x) { return !!(x && x.buffs && (x.buffs.sk_magic_shield || 0) > 0); };
  var mobCurse = function () {
    try {
      var eat = function (e, d) { return typeof window.__afkShieldEat === 'function' ? window.__afkShieldEat(e, d) : d; };   
      if (!player.dead && !shielded(player)) { var d0 = eat(player, Math.max(1, Math.floor((player.mhp || 0) * 0.01))); if (d0 > 0) player.hp -= d0; if (player.hp <= 0 && typeof killPlayer === 'function') killPlayer(); }
      GiranPartyView.combatAllies().forEach(function (x) {
        if (!x || x._downed || !(x.curHp > 0) || shielded(x)) return;
        x.curHp -= eat(x, Math.max(1, Math.floor((x.mhp || 0) * 0.01)));
        if (x.curHp <= 0) { x.curHp = 0; x._downed = true; x._reviveCd = 150; }
      });
    } catch (e) {}
  };
  
  var oKill = window.killMob;
  window.killMob = function (idx) {
    var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null;
    var was = !!(m && !m._dead);
    var r = oKill.apply(this, arguments);
    try {
      if (was && m._dead && dreamOn() && m.race !== '\u5efa\u7bc9' && !m._dsBlast) {   
        
        if (!m.boss && (typeof window.__afkRiftOnce !== 'function' || window.__afkRiftOnce('mobCurse'))) mobCurse();
        if (m.boss && (typeof window.__afkRiftOnce !== 'function' || window.__afkRiftOnce('bossCurse'))) {
          var hit = teamHit(0.10, m.n + '\u7684\u6b7b\u4ea1\u8a5b\u5492'), mp = [];
          var d0 = Math.floor((player.mp || 0) * 0.1); if (d0 > 0 && !player.dead) { player.mp -= d0; mp.push('\u4f60 ' + d0); }
          GiranPartyView.combatAllies().forEach(function (x) { if (!x || x._downed) return; var d = Math.floor((x.mp || 0) * 0.1); if (d > 0) { x.mp -= d; mp.push((x._allyName || '\u50ad\u5175') + ' ' + d); } });
          clog('<span class="text-fuchsia-300 font-bold">' + m.n + ' \u5012\u4e0b\u6642\u5410\u51fa\u6700\u5f8c\u7684\u8a5b\u5492\u3002</span>\u5168\u968a\u7576\u524d HP 10% \u771f\u5be6\u50b7\u5bb3\uff08' + hit.join('\u3001') + '\uff09' + (mp.length ? '\uff0c\u4e26\u5438\u8d70 MP 10%\uff08' + mp.join('\u3001') + '\uff09' : ''));
        }
      }
    } catch (e) {}
    return r;
  };

  
  var deaths = 0, mapAt = null, cdUntil = 0, STEPS = [20, 50, 60, 80, 100];
  var reviveMult = function () { var k = 1; STEPS.forEach(function (s) { if (deaths >= s) k *= 2; }); return 2 * k; };
  var LIMIT = 100, LIMIT_FINAL = 30;
  
  
  var finalTight = function () {
    try {
      var FB = window.__afkFinalBoss; if (!FB || !FB.on || !FB.on()) return false;
      var md = FB.mode();
      return md === 'tier2' || (md === 'first' && player.rebirth > 0);
    } catch (e) { return false; }
  };
  var limitNow = function () { return finalTight() ? LIMIT_FINAL : LIMIT; };
  var onCd = function () { return limitOn() && deaths >= limitNow(); };   
  var setCd = function () {};
  var countDeath = function (who) {
    if (!limitOn()) return;
    deaths++;
    if (deaths === limitNow()) clog('<span class="text-red-500 font-bold">\u6b7b\u8005\u4e4b\u9580\u95dc\u4e0a\u4e86\uff1a\u9019\u5834\u6230\u9b25\u5df2\u7d93\u5012\u4e0b ' + limitNow() + ' \u6b21\uff0c\u4e4b\u5f8c\u4e0d\u80fd\u518d\u5fa9\u6d3b\u3002</span>', 'system');
    if (!active()) return;
    if (STEPS.indexOf(deaths) >= 0) {
      clog('<span class="text-red-400 font-bold">\u9019\u5834\u6230\u9b25\u5df2\u6709 ' + deaths + ' \u6b21\u5012\u4e0b\u3002</span>\u6b7b\u8005\u6b78\u4f86\u7684\u4ee3\u50f9\u66f4\u6c89\u91cd\u4e86\uff1a ×' + reviveMult() + '\uff08\u5fa9\u6d3b\u5377\u8ef8 ' + reviveMult() + ' \u5f35\uff09' + (deaths >= 100 ? '\uff0c\u6bcf\u6b21\u5fa9\u6d3b\u5f8c 10 \u79d2\u5167\u4e0d\u80fd\u518d\u5fa9\u6d3b\uff08\u5bf5\u7269\u9664\u5916\uff09' : '') + '\u3002', 'enemy');
    }
  };
  var resetIfMoved = function () {
    var c = (typeof mapState !== 'undefined' && mapState) ? mapState.current : null;
    if (c !== mapAt || !limitOn()) { if (deaths) deaths = 0; mapAt = c; cdUntil = 0; }
  };

  if (typeof window.killPlayer === 'function') {
    var oKP = window.killPlayer;
    window.killPlayer = function () { var was = !player.dead; var r = oKP.apply(this, arguments); if (was && player.dead && limitOn() && deaths) { deaths = 0; cdUntil = 0; applyCost(); } return r; };   
  }
  
  var seen = typeof WeakSet === 'function' ? new WeakSet() : null;
  var scanDowns = function () {
    if (!seen) return;
    var all = [].concat(GiranPartyView.combatAllies(), player.summonsV2 || [], player.guardsV2 || []);
    try { all = all.concat(typeof petsOutList === 'function' ? petsOutList() : []); } catch (e) {}
    all.forEach(function (x) {
      if (!x) return;
      if (x._downed) { if (!seen.has(x)) { seen.add(x); countDeath(); } }
      else if (seen.has(x)) seen.delete(x);
    });
  };

  
  var REVIVE_SK = { sk_resurrection: 1, sk_summon: 1, sk_zombie: 1, sk_elf_summon: 1, sk_elf_summon2: 1 };
  var base = null, applied = 0;   
  var applyCost = function () {
    var want = active() ? reviveMult() : 0;
    if (want === applied) return;
    if (!base) { base = {}; Object.keys(DB.skills).forEach(function (k) { var s = DB.skills[k]; if (s && (s.mp || s.hpCost)) base[k] = { mp: s.mp, hp: s.hpCost }; }); }
    Object.keys(base).forEach(function (k) {
      var s = DB.skills[k], b = base[k]; if (!s) return;
      var mul = want ? 2 * (REVIVE_SK[k] ? want : 1) : 1;
      if (b.mp) { var v = Number(b.mp) * mul; if (b.mp._afkDmg) { v = Object(v); v._afkDmg = true; } s.mp = v; }   
      if (b.hp) s.hpCost = b.hp * mul;
    });
    applied = want;
  };
  window.__afkDreamCost = { LIMIT: 100, LIMIT_FINAL: LIMIT_FINAL, limit: limitNow, finalTight: finalTight, limitOn: limitOn, instanceMap: instanceMap, deaths: function () { return deaths; }, mult: reviveMult, setDeaths: function (n) { deaths = n; applyCost(); }, active: active, onCd: onCd, applyCost: applyCost };

  if (typeof window.tick === 'function') {
    var oTick = window.tick;
    window.tick = function () {
      try { return oTick.apply(this, arguments); } finally { try {
        resetIfMoved();
        if (limitOn()) scanDowns();
        applyCost();
      } catch (e) {} }
    };
  }

  
  var scrollCount = function () { var inv = player.inv || [], s = 0; for (var k = 0; k < inv.length; k++) { var i = inv[k]; if (i && i.id === 'scroll_revive') s = s + (i.cnt || 0); } return s; };   
  var takeScrolls = function (n) {
    for (var i = 0; i < (player.inv || []).length && n > 0; i++) {
      var it = player.inv[i]; if (!it || it.id !== 'scroll_revive') continue;
      var t = Math.min(n, it.cnt || 0); it.cnt -= t; n -= t;
    }
    player.inv = player.inv.filter(function (i) { return !(i && i.id === 'scroll_revive' && !(i.cnt > 0)); });
  };
  var withScrolls = function (fn, opt) {
    return function () {
      if (opt && opt.cd && onCd()) {
        if (opt.say) clog('<span class="text-slate-400">\u6b7b\u8005\u4e4b\u9580\u5df2\u7d93\u95dc\u4e0a\uff1a\u9019\u5834\u6230\u9b25\u5012\u4e0b\u6eff ' + limitNow() + ' \u6b21\uff0c\u4e0d\u80fd\u518d\u5fa9\u6d3b\u3002</span>', 'system');
        return false;
      }
      if (!active()) return fn.apply(this, arguments);
      var need = reviveMult(), have = scrollCount(), hidden = [];
      if (have < need) { (player.inv || []).forEach(function (i) { if (i && i.id === 'scroll_revive') { i.id = '__afk_hidden_scroll'; hidden.push(i); } }); }
      var mp0 = player.mp, r;
      try { r = fn.apply(this, arguments); }
      finally { hidden.forEach(function (i) { i.id = 'scroll_revive'; }); }
      var used = hidden.length ? 0 : have - scrollCount();
      if (used > 0) takeScrolls(used * (need - 1));
      if (opt && opt.cd && (used > 0 || player.mp < mp0)) setCd();
      return r;
    };
  };
  if (typeof window.reviveMercenary === 'function') window.reviveMercenary = withScrolls(window.reviveMercenary, { cd: true, say: true });
  if (typeof window.tryAutoReviveMercScroll === 'function') window.tryAutoReviveMercScroll = withScrolls(window.tryAutoReviveMercScroll, { cd: true });
  if (typeof window.petRevive === 'function') window.petRevive = withScrolls(window.petRevive, { cd: true });
  if (typeof window.petsTick === 'function') {
    
    var oPT = window.petsTick, wPT = withScrolls(oPT);
    window.petsTick = function () {
      var outs = []; try { outs = (typeof petsOutList === 'function' ? petsOutList() : []) || []; } catch (e) { return wPT.apply(this, arguments); }
      for (var i = 0; i < outs.length; i++) if (outs[i] && outs[i]._downed) return wPT.apply(this, arguments);
      return oPT.apply(this, arguments);
    };
  }

  
  ['castSkillInner', 'manualCast'].forEach(function (fnName) {
    var o = window[fnName]; if (typeof o !== 'function') return;
    window[fnName] = function (skId) {
      if (REVIVE_SK[skId] && skId !== 'sk_resurrection' && onCd()) return false;
      var mp0 = player.mp, r = o.apply(this, arguments);
      if (active() && REVIVE_SK[skId] && skId !== 'sk_resurrection' && player.mp < mp0) setCd();
      return r;
    };
  });

  
  if (typeof window.reviveInPlace === 'function') {
    var oRIP = window.reviveInPlace;
    window.reviveInPlace = function () {
      var wasDead = player.dead, sc0 = scrollCount(), mp0 = player.mp;
      
      var rk = DB.skills.sk_resurrection, keep = rk && rk.mp, r;
      if (rk && applied && base && base.sk_resurrection) rk.mp = base.sk_resurrection.mp * 2;
      try { r = oRIP.apply(this, arguments); } finally { if (rk && keep != null) rk.mp = keep; }
      try {
        if (active() && wasDead && !player.dead && scrollCount() < sc0) {
          player.hp = player.mhp; var d = Math.floor((player.mp || 0) * 0.1); player.mp -= d;
          clog('<span class="text-yellow-300">\u5377\u8ef8\u71c3\u76e1\uff0c\u751f\u547d\u91cd\u65b0\u704c\u6eff\u2014\u2014\u5922\u9b58\u53d6\u8d70\u4e86 ' + d + ' MP \u4f5c\u70ba\u4ee3\u50f9\u3002</span>', 'heal');
          try { updateUI(); } catch (e) {}
        }
      } catch (e) {}
      return r;
    };
  }
  if (typeof window._reviveAllyDone === 'function') {
    var oRAD = window._reviveAllyDone;
    window._reviveAllyDone = function (ally, via) {
      
      try { if (ally && limitOn() && seen && !seen.has(ally)) countDeath(); if (ally && seen) seen.delete(ally); } catch (e) {}
      var r = oRAD.apply(this, arguments);
      try {
        if (active() && ally && String(via || '').indexOf('\u5fa9\u6d3b\u5377\u8ef8') >= 0) {
          ally.curHp = ally.mhp || ally.curHp; var d = Math.floor((ally.mp || 0) * 0.1); ally.mp -= d;
        }
      } catch (e) {}
      return r;
    };
  }

  
  var petHooked = false;
  var petRegenHook = function () {
    if (petHooked || typeof window.petDerive !== 'function') return;
    petHooked = true;
    var oPD = window.petDerive;
    window.petDerive = function (p) {
      var d = oPD.apply(this, arguments);
      try {
        if (d && p && typeof PET_BOOK !== 'undefined' && PET_BOOK[p.form]) {
          var own = PET_BOOK[p.form].mpReg || 0, mine = Math.floor(Number(player && player.d && player.d.mpR) || 0);
          if (mine > own) d.mpRegBonus = (d.mpRegBonus || 0) + (mine - own);
        }
      } catch (e) {}
      return d;
    };
  };
  petRegenHook(); setTimeout(petRegenHook, 0);


  
  
  
  var curAlly = null;
  if (typeof window.processAllyStatusTick === 'function') {
    var oPAS = window.processAllyStatusTick;
    window.processAllyStatusTick = function (ally) { curAlly = ally || null; return oPAS.apply(this, arguments); };
  }
  if (typeof window.reflectWallOnDamage === 'function') {
    var oRWD = window.reflectWallOnDamage;
    window.reflectWallOnDamage = function (mob, dmg, kind, ally) {
      try {
        if (!ally && curAlly && !curAlly._downed && typeof _dpsAllyTurn !== 'undefined' && _dpsAllyTurn) {
          var a = Array.prototype.slice.call(arguments); a[3] = curAlly; return oRWD.apply(this, a);
        }
      } catch (e) {}
      return oRWD.apply(this, arguments);
    };
  }

  console.log('[AFK-dreamcost] \u5df2\u555f\u7528\uff1a\u5e2d\u7433\u5922\u57df\u93e1\u6b7b\u4ea1\u8a5b\u5492\u3001\u8f49\u751f\u5922\u57df\u6280\u80fd\u8207\u5fa9\u6d3b\u4ee3\u50f9\u3001\u5bf5\u7269 MP \u6062\u5fa9\u5403\u73a9\u5bb6\u9762\u677f');
})();

}catch(e){try{console.error("[pack] afk-dreamcost.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var REC = { player: 0, allies: {}, pet: 0, summon: 0 };
  var reset = function () { REC = { player: 0, allies: {}, pet: 0, summon: 0 }; };
  if (typeof window._dpsReset === 'function') {
    var oR = window._dpsReset;
    window._dpsReset = function () { var r = oR.apply(this, arguments); reset(); return r; };
  }
  var keyOf = function (a) { return a._slot != null ? String(a._slot) : (a._allyName || '?'); };
  var snapshot = function () {
    var o = { p: (player && !player.dead) ? player.hp : null, a: [], pet: [], sm: [] };
    (player.allies || []).forEach(function (a) { if (a) o.a.push([a, a._downed ? null : a.curHp]); });
    try { (typeof petsOutList === 'function' ? petsOutList() : []).forEach(function (x) { if (x) o.pet.push([x, x._downed ? null : x.hp]); }); } catch (e) {}
    (player.summonsV2 || []).forEach(function (x) { if (x) o.sm.push([x, x._downed ? null : x.hp]); });
    return o;
  };
  var gain = function (before, now) { return (before != null && now != null && now > before) ? now - before : 0; };
  if (typeof window.tick === 'function') {
    var oTick = window.tick;
    window.tick = function () {
      var s0 = null; try { if (typeof player !== 'undefined' && player) s0 = snapshot(); } catch (e) {}
      try { return oTick.apply(this, arguments); }
      finally {
        try {
          if (s0) {
            if (!player.dead) REC.player += gain(s0.p, player.hp);
            s0.a.forEach(function (x) { var a = x[0]; if (!a._downed) { var k = keyOf(a); REC.allies[k] = (REC.allies[k] || 0) + gain(x[1], a.curHp); } });
            s0.pet.forEach(function (x) { if (!x[0]._downed) REC.pet += gain(x[1], x[0].hp); });
            s0.sm.forEach(function (x) { if (!x[0]._downed) REC.summon += gain(x[1], x[0].hp); });
          }
        } catch (e) {}
      }
    };
  }

  
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var render = function () {
    var el = document.getElementById('tab-audit'); if (!el || el.classList.contains('hidden')) return;
    if (typeof _auditView !== 'undefined' && _auditView === 'drops') return;
    var box = el.firstElementChild; if (!box) return;
    var old = document.getElementById('afk-healstat'); if (old) old.remove();
    var secs = Math.max(0.001, (Date.now() - ((typeof _audit !== 'undefined' && _audit.start) || Date.now())) / 1000);
    var rows = [{ n: '\u73a9\u5bb6', v: REC.player / secs, c: '#34d399' }];
    (player.allies || []).forEach(function (a) { if (a) rows.push({ n: '\u50ad\u5175·' + (a._allyName || '\u50ad\u5175'), v: (REC.allies[keyOf(a)] || 0) / secs, c: '#a3e635' }); });
    if (REC.pet > 0) rows.push({ n: '\u5925\u4f34', v: REC.pet / secs, c: '#4ade80' });
    if (REC.summon > 0) rows.push({ n: '\u53ec\u559a', v: REC.summon / secs, c: '#5eead4' });
    var mx = Math.max(1, Math.max.apply(null, rows.map(function (r) { return r.v; })));
    var html = rows.map(function (r) {
      var pct = Math.max(2, Math.round(r.v / mx * 100));
      return '<div class="flex items-center gap-2"><span class="shrink-0 text-slate-300 text-xs" style="width:88px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="' + esc(r.n) + '">' + esc(r.n) + '</span>'
        + '<div class="flex-1 bg-slate-900 rounded h-4 overflow-hidden"><div style="width:' + pct + '%;height:100%;background:' + r.c + ';transition:width .3s;"></div></div>'
        + '<span class="shrink-0 font-bold text-right text-xs" style="width:60px;color:' + r.c + ';">' + Math.round(r.v).toLocaleString() + '</span></div>';
    }).join('');
    var sec = document.createElement('div');
    sec.id = 'afk-healstat'; sec.className = 'border-t border-slate-700 pt-2';
    sec.innerHTML = '<div class="text-emerald-300 font-bold mb-2">\u6062\u5fa9\u7d71\u8a08 <span class="text-slate-500 text-xs font-normal">\uff08\u672c\u5716\u6bcf\u79d2\u6062\u5fa9 HP·\u81ea\u7136\u6062\u5fa9\u3001\u85e5\u6c34\u3001\u6cbb\u7652\u3001\u5438\u8840\u90fd\u7b97\uff09</span></div><div class="flex flex-col gap-1.5">' + html + '</div>';
    
    var kids = Array.prototype.slice.call(box.children), dps = null;
    kids.forEach(function (k) { if (!dps && k.textContent && k.textContent.indexOf('DPS \u7d71\u8a08') >= 0) dps = k; });
    if (dps && dps.nextSibling) box.insertBefore(sec, dps.nextSibling); else box.appendChild(sec);
  };
  if (typeof window.renderAuditTab === 'function') {
    var oRA = window.renderAuditTab;
    window.renderAuditTab = function () { var r = oRA.apply(this, arguments); try { render(); } catch (e) {} return r; };
  }

  
  var regenText = function () {
    var d = player && player.d; if (!d) return null;
    var mx = Number(d.hpRegenMax) || 0, add = Math.floor(Number(d.hpR) || 0);
    var mult = 1; try { if (window.__afkArts && typeof window.__afkArts.healMult === 'function') mult = window.__afkArts.healMult(player, true) || 1; } catch (e) {}
    var iv = Math.max(30, 160 - 10 * (Number(d.hpRegenFaster) || 0));
    if (player.buffs && (player.buffs.sk_heal_energy_storm || 0) > 0) iv = Math.min(iv, (DB.skills.sk_heal_energy_storm && DB.skills.sk_heal_energy_storm.hpRegenIv) || 30);
    var t = (mx > 0 ? '1~' + mx : '0') + (add ? (add > 0 ? '+' : '') + add : '');
    if (mult !== 1) t += ' ×' + (Math.round(mult * 100) / 100);
    t += '\uff0f' + (iv / 10) + '\u79d2';
    if (player.buffs && (player.buffs.sk_berserk || 0) > 0) t += '\uff08\u72c2\u66b4\u4e2d\u505c\u6b62\uff09';
    return t;
  };
  if (typeof window._updateUIImpl === 'function') {
    var oU = window._updateUIImpl;
    window._updateUIImpl = function () {
      var r = oU.apply(this, arguments);
      
      try { var el = document.getElementById('dt-hpr'); if (el) { var t = regenText(); if (t && el.textContent !== t) { el.textContent = t; el.title = '\u6bcf\u6b21\u81ea\u7136\u6062\u5fa9\uff1a1~\u9ad4\u8cea\u4e0a\u9650 \u96a8\u6a5f\uff0b\u88dd\u5099 HP \u6062\u5fa9\u91cf\uff0c\u518d\u4e58\u6280\u85dd\u7b49\u500d\u7387'; } } } catch (e) {}
      return r;
    };
  }
  window.__afkHealStat = { rec: function () { return REC; }, regenText: regenText, render: render };
  console.log('[AFK-healstat] \u5df2\u555f\u7528\uff1a\u6062\u5fa9\u7d71\u8a08\u3001HP \u6062\u5fa9\u91cf\u5b8c\u6574\u7b97\u5f0f');
})();

}catch(e){try{console.error("[pack] afk-healstat.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var F = function () { return W.__afkBrkField || null; };
  var open = {};   
  var anyOpen = function () { return Object.keys(open).some(function (k) { return open[k]; }); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = function (n) { n = Math.round(Number(n) || 0); return n.toLocaleString(); };

  
  var keysOfRows = function (n) {
    var out = ['\u4f60']; (player.allies || []).forEach(function (a) { if (a) out.push(String(a._allyName || a.n || a.name || a.nick || '\u50ad\u5175')); });
    return out;
  };
  var match = function (key, who) {
    if (key === '\u53ec\u559a') return /^\u53ec\u559a\u7269/.test(who);
    if (key === '\u5925\u4f34') return /^\u5bf5\u7269/.test(who);
    return who === key;
  };
  var detailHtml = function (key) {
    var f = F(); if (!f) return '';
    var rows = f.rows(), secs = Math.max(1, (Date.now() - f.since()) / 1000), list = [], tot = 0;
    Object.keys(rows).forEach(function (k) { var r = rows[k]; if (!(r.dmg > 0) || !match(key, r.who)) return; tot += r.dmg; var hit = list.filter(function (x) { return x.what === r.what; })[0]; if (hit) { hit.dmg += r.dmg; hit.hits += r.hits; } else list.push({ what: r.what, dmg: r.dmg, hits: r.hits }); });
    if (!(tot > 0)) return '<div class="text-slate-500 text-xs pl-6 py-1">\u8a18\u9304\u4e2d\u2026\u6253\u4e00\u9663\u5b50\u5c31\u6703\u51fa\u73fe\u3002</div>';
    list.sort(function (a, b) { return b.dmg - a.dmg; });
    return '<div class="flex flex-col gap-0.5 pl-6 pr-1 py-1">' + list.map(function (x) {
      var pc = x.dmg / tot * 100;
      return '<div class="flex items-center gap-2 text-xs" title="' + esc(x.what) + '\uff1a\u5171 ' + fmt(x.dmg) + '\u3001' + x.hits + ' \u4e0b\uff0c\u5e73\u5747\u6bcf\u4e0b ' + fmt(x.hits ? x.dmg / x.hits : 0) + '">'
        + '<span class="shrink-0 text-slate-300" style="width:118px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(x.what) + '</span>'
        + '<div class="flex-1 bg-slate-900 rounded h-2 overflow-hidden"><div style="width:' + Math.max(1, Math.round(pc)) + '%;height:100%;background:#64748b;"></div></div>'
        + '<span class="shrink-0 text-right text-slate-200" style="width:84px;">' + fmt(x.dmg / secs) + ' <small class="text-slate-500">' + pc.toFixed(1) + '%</small></span></div>';
    }).join('') + '</div>';
  };
  var otherHtml = function () {
    var f = F(); if (!f) return '';
    var rows = f.rows(), secs = Math.max(1, (Date.now() - f.since()) / 1000), dot = 0, oth = 0;
    Object.keys(rows).forEach(function (k) { var r = rows[k]; if (!(r.dmg > 0)) return; if (r.who === '\u5168\u968a') dot += r.dmg; else if (r.who === '\u5176\u4ed6') oth += r.dmg; });
    var mins = (Date.now() - f.since()) / 60000;
    return '<div class="text-slate-500 text-xs mt-1">\u7d30\u9805\u5f9e\u9ede\u958b\u6642\u958b\u59cb\u8a18\uff08\u5df2\u8a18 ' + mins.toFixed(1) + ' \u5206\u9418\uff09\uff1b\u5168\u90e8\u6536\u8d77\u5c31\u505c\u6b62\uff0c\u63db\u5730\u5716\u6216\u91cd\u7f6e\u6703\u6b78\u96f6\u3002'
      + (dot > 0 ? '\u3000\u6301\u7e8c\u50b7\u5bb3\uff08\u6bd2\u3001\u707c\u71d2\u3001\u6d41\u8840\uff09' + fmt(dot / secs) + '\uff0f\u79d2' : '') + (oth > 0 ? '\u3000\u5176\u4ed6 ' + fmt(oth / secs) + '\uff0f\u79d2' : '') + '</div>';
  };

  var decorate = function () {
    var el = document.getElementById('tab-audit'); if (!el || el.classList.contains('hidden')) return;
    if (typeof _auditView !== 'undefined' && _auditView === 'drops') return;
    var box = el.firstElementChild; if (!box) return;
    var sec = null; Array.prototype.forEach.call(box.children, function (k) { if (!sec && k.id !== 'afk-healstat' && k.textContent && k.textContent.indexOf('DPS \u7d71\u8a08') >= 0) sec = k; });
    if (!sec) return;
    var wrap = sec.querySelector('.flex.flex-col'); if (!wrap) return;
    var keys = keysOfRows(), rowEls = Array.prototype.slice.call(wrap.children);
    rowEls.forEach(function (rowEl, i) {
      var label = rowEl.querySelector('span'), name = label ? label.textContent : '';
      var key = i < keys.length ? keys[i] : (name === '\u53ec\u559a' ? '\u53ec\u559a' : name === '\u5925\u4f34' ? '\u5925\u4f34' : null);
      if (!key) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'afk-dpsd-btn'; b.setAttribute('data-dpsd', key);
      b.setAttribute('aria-expanded', open[key] ? 'true' : 'false'); b.title = open[key] ? '\u6536\u8d77\u7d30\u9805' : '\u770b\u50b7\u5bb3\u7d30\u9805';
      b.textContent = open[key] ? '\u25be' : '\u25b8';
      b.style.cssText = 'width:18px;flex:0 0 18px;color:#94a3b8;font-size:12px;line-height:1;background:none;border:0;padding:0;cursor:pointer;';
      rowEl.insertBefore(b, rowEl.firstChild);
      if (open[key]) { var d = document.createElement('div'); d.className = 'afk-dpsd-detail'; d.innerHTML = detailHtml(key); rowEl.parentNode.insertBefore(d, rowEl.nextSibling); }
    });
    if (anyOpen()) { var n = document.createElement('div'); n.className = 'afk-dpsd-note'; n.innerHTML = otherHtml(); wrap.parentNode.appendChild(n); }
  };

  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('[data-dpsd]'); if (!b) return;
    var k = b.getAttribute('data-dpsd'), f = F(); if (!f) return;
    open[k] = !open[k];
    if (anyOpen()) f.start(); else f.stop();
    try { renderAuditTab(); } catch (e2) {}
  });

  var hook = function () {
    if (typeof W.renderAuditTab === 'function' && !W.renderAuditTab.__afkDpsd) {
      var o = W.renderAuditTab;
      var f = function () { var r = o.apply(this, arguments); try { decorate(); } catch (e) {} return r; };
      f.__afkDpsd = true; W.renderAuditTab = f; try { (0, eval)('renderAuditTab = window.renderAuditTab'); } catch (e) {}
    }
    if (typeof W._dpsReset === 'function' && !W._dpsReset.__afkDpsd) {   
      var o2 = W._dpsReset;
      var g = function () { var r = o2.apply(this, arguments); try { var f2 = F(); if (f2) f2.reset(); } catch (e) {} return r; };
      g.__afkDpsd = true; W._dpsReset = g; try { (0, eval)('_dpsReset = window._dpsReset'); } catch (e) {}
    }
  };
  hook(); W.addEventListener('load', function () { setTimeout(hook, 1500); });
  W.__afkDpsDetail = { open: open, decorate: decorate };
})();

}catch(e){try{console.error("[pack] afk-dpsdetail.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('stunfix')) { window.__afkHalted = function () { return false; }; return; }
  if (typeof window.tick !== 'function') { console.warn('[AFK-stun] \u627e\u4e0d\u5230 tick\uff0c\u7565\u904e'); return; }

  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var RUN_NEED = 100, HALT = 150, BLUNT = 10;   
  var clog = function (h) { try { if (!S().ff && typeof logCombat === 'function') logCombat(h, 'magic'); } catch (e) {} };
  var nm = function (m) { try { return '<span class="' + getMobColor(m.lv) + '">' + m.n + '</span>'; } catch (e) { return m.n; } };

  var halted = function (m) { return !!(m && m._afkHaltUntil && (S().ticks || 0) < m._afkHaltUntil); };
  window.__afkHalted = halted;

  
  var bluntStun = function (m) {
    if (!m.st && typeof newMobStatus === 'function') m.st = newMobStatus();
    if (!m.st) return;
    var dur = (typeof window.__afkBluntTicks === 'function' && window.__afkBluntTicks()) || BLUNT;   
    if (typeof window.__afkDebuffResist === 'function' && !window.__afkDebuffResist(m)) return;   
    if (m.boss) {                                     
      if (Math.random() < 0.5) return;               
      if (Math.random() < 0.5) dur *= 0.5;          
      if (Math.random() < 0.5) dur *= 0.7;          
      dur = Math.max(1, Math.round(dur));
    }
    if ((m.st.stun || 0) < dur) m.st.stun = dur;
  };

  var snap = [];
  var oTick = window.tick;
  window.tick = function () {
    var s = S(), t0 = s.ticks, mobs = (typeof mapState !== 'undefined' && mapState && mapState.mobs) || [];
    snap.length = 0;
    for (var i = 0; i < mobs.length; i++) {
      var m = mobs[i]; if (!m) continue;
      if (halted(m)) {
        snap.push([m, m.curHp]);
        if (m.regenHp && m._afkRegenSave == null) { m._afkRegenSave = m.regenHp; m.regenHp = 0; }
        if (!m.st && typeof newMobStatus === 'function') m.st = newMobStatus();
        if (m.st) m.st.stun = Math.max(m.st.stun || 0, m._afkHaltUntil - (t0 || 0));
      }
    }
    try { return oTick.apply(this, arguments); }
    finally {
      try {
        var t = s.ticks;
        
        for (var j = 0; j < snap.length; j++) { var a = snap[j]; if (a[0]._train) continue; if (a[0].curHp > a[1] && a[0].curHp > 0) a[0].curHp = a[1]; }   
        if (t !== t0) {
          mobs = (typeof mapState !== 'undefined' && mapState && mapState.mobs) || [];
          for (var k = 0; k < mobs.length; k++) {
            var m2 = mobs[k]; if (!m2 || m2._dead || !(m2.curHp > 0)) continue;
            if (m2._bluntShow && m2._bluntShow !== m2._afkBluntSeen) { m2._afkBluntSeen = m2._bluntShow; if (!halted(m2)) bluntStun(m2); }
            if (halted(m2)) continue;
            if (m2._afkHaltUntil) {   
              m2._afkHaltUntil = 0; m2._afkStunRun = 0;
              if (m2._afkRegenSave != null) { m2.regenHp = m2._afkRegenSave; m2._afkRegenSave = null; }
              if (m2.st) m2.st.stun = 0;
              continue;
            }
            if (m2.st && m2.st.stun > 0) {
              m2._afkStunRun = (m2._afkStunRun || 0) + 1;
              if (m2._afkStunRun >= RUN_NEED) {
                m2._afkHaltUntil = t + HALT; m2._afkStunRun = 0; m2.st.stun = HALT;
                clog('\ud83d\udcab ' + nm(m2) + ' \u9023\u7e8c\u6688\u7729 10 \u79d2\uff0c\u9677\u5165 <span class="text-yellow-300 font-bold">\u5b8c\u5168\u505c\u64fa</span>\uff0815 \u79d2\uff1a\u7121\u6cd5\u884c\u52d5\u3001\u4e0d\u56de\u8840\u3001\u4e0d\u653e\u4efb\u4f55\u6280\u80fd\uff09\uff01');
              }
            } else m2._afkStunRun = 0;
          }
        }
      } catch (e) {}
    }
  };

  console.log('[AFK-stun] \u5df2\u555f\u7528\uff1a\u920d\u64ca\u6688\u7729\u3001\u982d\u76ee\u6297\u6027\u3001\u9023\u6688 10 \u79d2\u5b8c\u5168\u505c\u64fa');
})();

}catch(e){try{console.error("[pack] afk-stun.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
