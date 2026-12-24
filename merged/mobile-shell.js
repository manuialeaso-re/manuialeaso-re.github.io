 
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const body = document.body;
  const game = $('game-screen');
  if (!game) return;
  const nativeSwitch = window.switchTab;
  const oldMobile = window.__afkm || {};
  const groups = {
    adventure: {title:'\u5192\u96aa', icon:'swords', tabs:[]},
    character: {title:'\u89d2\u8272', icon:'person', tabs:[['stats','\u80fd\u529b'],['equip','\u88dd\u5099'],['skill','\u6280\u80fd'],['team','\u968a\u4f0d']]},
    bag: {title:'\u80cc\u5305', icon:'bag', tabs:[['items','\u9053\u5177'],['weapons','\u6b66\u5668'],['armors','\u9632\u5177']]},
    logs: {title:'\u65e5\u8a8c', icon:'log', tabs:[['combat','\u6230\u9b25'],['sys','\u7cfb\u7d71'],['exp','\u7d93\u9a57'],['world','\u4e16\u754c']]},
    more: {title:'\u66f4\u591a', icon:'grid', tabs:[]}
  };
  const paths = {
    compass:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm4 5-2 6-6 2 2-6 6-2Z',
    person:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-3a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v3',
    bag:'M5 7h14l1 14H4L5 7Zm4 0V5a3 3 0 0 1 6 0v2M9 11h6',
    log:'M5 3h14v18H5V3Zm4 5h6m-6 4h6m-6 4h4',
    grid:'M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z',
    swords:'M4 3l5 2 11 13-3 3L5 8 4 3Zm16 0-5 2-4 5m-3 4-4 4 3 3 4-5M3 17l5 5m8-1 5-5',
    book:'M12 5C9 3 5 3 3 4v15c3-1 6-1 9 1m0-15c3-2 7-2 9-1v15c-3-1-6-1-9 1V5Z',
    shield:'M12 3l8 3v6c0 4-4 7-8 9-4-2-8-5-8-9V6l8-3Zm-3 9 2 2 4-5'
  };
  const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
  let enabled = false, page = 'adventure', tab = '', mainLayer = null, switching = false;
  let raf = 0, syncQueued = false, surfaceSerial = 0;
  const rememberedTabs = new Map();
  const scroll = new Map(), registered = new Map(), stack = [];
  const stats = {navigation:0, reconciliations:0, discoveries:0, layouts:0};
  const header = document.createElement('header');
  header.id = 'lm-header';
  header.innerHTML = '<div class="lm-hud"><button type="button" id="lm-player" aria-label="\u67e5\u770b\u89d2\u8272\u80fd\u529b"><span class="lm-avatar"><img id="lm-portrait" alt="">'+icon('person')+'</span></button>'+
    '<div class="lm-hud-data"><div class="lm-identity"><button type="button" id="lm-rename" aria-label="\u4fee\u6539\u89d2\u8272\u540d\u7a31"><strong id="lm-player-name">\u5192\u96aa\u8005</strong><span>\u6539\u540d</span></button><small id="lm-player-level">Lv \u2014</small></div>'+
    '<div class="lm-status-summary"><button type="button" id="lm-castle" aria-label="\u57ce\u5821\u8207\u7d71\u4e00\u72c0\u614b">\u57ce\u5821 \u2014</button><span id="lm-classic" hidden>\u7d93\u5178</span></div><div class="lm-defenses" role="group" aria-label="\u9632\u79a6\u8207\u9b54\u6cd5\u9632\u79a6"><span aria-label="\u9632\u79a6 AC">AC <b id="lm-ac">\u2014</b></span><span aria-label="\u9b54\u6cd5\u9632\u79a6 MR">\u9b54\u9632 <b id="lm-mr">\u2014</b></span><span aria-label="\u6b63\u7fa9\u503c">\u6b63\u7fa9 <b id="lm-law">\u2014</b></span></div></div>'+
    '<a id="lm-recovery" href="recovery.html" aria-label="\u5b58\u6a94\u8207\u4fee\u5fa9">'+icon('shield')+'<span>\u5b58\u6a94</span></a></div>'+
    '<div class="lm-vitals-row"><div class="lm-vitals"><div class="lm-vital lm-hp" role="group" aria-label="\u751f\u547d HP"><i id="lm-hp-fill"></i><span><b id="lm-hp-text">\u2014</b></span></div><div class="lm-vital lm-mp" role="group" aria-label="\u9b54\u529b MP"><i id="lm-mp-fill"></i><span><b id="lm-mp-text">\u2014</b></span></div></div></div>'+
    '<div class="lm-worldbar"><div class="lm-world-events"><span>\u4e16\u754c\u4e8b\u4ef6</span><span id="lm-event-text">\u76ee\u524d\u6c92\u6709\u4e8b\u4ef6</span></div></div>'+
    '<div class="lm-currencies" aria-label="\u6301\u6709\u8ca8\u5e63"><div class="lm-currency"><span><img src="assets/icons/items/\u91d1\u5e63.png" alt="">\u91d1\u5e63</span><strong id="lm-gold">\u2014</strong></div><div class="lm-currency lm-diamond"><span><img src="assets/icons/items/\u9f8d\u4e4b\u947d\u77f3.png" alt="">\u9f8d\u947d</span><strong id="lm-diamonds">\u2014</strong></div><div class="lm-currency lm-blood"><span><img src="assets/icons/items/\u9f8d\u4e4b\u947d\u77f3.png" alt="">\u8840\u9f8d\u947d</span><strong id="lm-blood-diamonds">\u2014</strong></div></div>'+
    '<div class="lm-experience"><span>EXP</span><div><i id="lm-exp-fill"></i></div><b id="lm-exp-text">\u2014</b></div>';
  const equipmentFrame=$('equipment-window-frame');
  if(equipmentFrame){const back=document.createElement('button');back.id='lm-equipment-back';back.type='button';back.setAttribute('aria-label','\u8fd4\u56de\u89d2\u8272\u80fd\u529b');back.addEventListener('click',()=>go('character','stats'));equipmentFrame.appendChild(back);}
  const subnav = document.createElement('nav');
  subnav.id = 'lm-subnav'; subnav.setAttribute('aria-label','\u529f\u80fd\u5206\u985e');
  const nav = document.createElement('nav');
  nav.id = 'lm-nav'; nav.setAttribute('aria-label','\u904a\u6232\u4e3b\u9078\u55ae');
  const navArt = {
    character:'assets/logo/\u738b\u65cficon.webp', bag:'assets/icons/items/\u4e0a\u9396\u7684\u6b50\u897f\u91cc\u65af\u521d\u7d1a\u5bf6\u7bb1.png',
    adventure:'assets/icons/weapons/\u9577\u528d.png', logs:'assets/icons/items/\u53e4\u4ee3\u7684\u5377\u8ef8.png',
    more:'assets/icons/items/\u7518\u5730\u5996\u9b54\u9b54\u6cd5\u66f8.png'
  };
  ['character','bag','adventure','logs','more'].forEach(id => {
    const group=groups[id];
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.page = id;
    b.innerHTML = '<span class="lm-nav-icon"><img src="'+navArt[id]+'" alt=""></span><span>'+group.title+'</span>';
    b.addEventListener('click', () => go(id));
    nav.appendChild(b);
  });
  const more = document.createElement('section');
  more.id = 'lm-more'; more.setAttribute('aria-label','\u66f4\u591a\u529f\u80fd');
  more.innerHTML = '<label class="lm-menu-search">'+icon('grid')+'<input id="lm-menu-search" type="search" placeholder="\u641c\u5c0b\u529f\u80fd\u3001\u6536\u85cf\u3001\u5c0f\u8aaa\u2026" aria-label="\u641c\u5c0b\u529f\u80fd"></label>'+
    '<section class="lm-menu-group" data-menu-group="common"><h3>\u5e38\u7528</h3><div class="lm-menu-items lm-menu-grid"></div></section>'+
    '<section class="lm-menu-group" data-menu-group="other"><h3>\u5176\u4ed6\u529f\u80fd</h3><div class="lm-menu-items lm-menu-grid"></div></section>'+
    '<p id="lm-menu-empty" hidden>\u6c92\u6709\u7b26\u5408\u7684\u529f\u80fd\uff0c\u8a66\u8a66\u5176\u4ed6\u95dc\u9375\u5b57\u3002</p>';
  
  const menu = [
    ['\u904a\u6232\u8a2d\u5b9a','\u81ea\u52d5\u6230\u9b25\u3001\u85e5\u6c34\u8207\u529f\u80fd\u9078\u9805','automation'],
    ['\u5207\u63db\u89d2\u8272\uff0f\u767b\u51fa','\u5132\u5b58\u9032\u5ea6\u5f8c\u56de\u5230\u9996\u9801','logout'],
    ['\u7d71\u8a08\u8207\u5b58\u6a94','\u5192\u96aa\u7d00\u9304\u3001\u532f\u51fa\u9032\u5ea6','audit'],
    ['\u8840\u76df','\u8840\u76df\u6210\u54e1\u8207\u5171\u540c\u5192\u96aa','clan'],
    ...(document.documentElement.dataset.playMode === 'dimension' ? [] : [
      ['\u591a\u4eba\u968a\u4f0d','\u623f\u9593\u3001\u597d\u53cb\u8207\u968a\u4f0d\u804a\u5929','giran-room'],
      ['\u5192\u96aa\u5730\u5716','\u9078\u64c7\u5340\u57df\u3001\u76ee\u7684\u5730\u8207\u56de\u57ce','giran-map']
    ]),
    ['\u793e\u4ea4','\u4e92\u52d5\u8207\u89d2\u8272\u8cc7\u8a0a','pvp'],
    ['\u81ea\u52d5\u8ca9\u8ce3','\u6574\u7406\u898f\u5247\u8207\u51fa\u552e\u9810\u89bd','btn-autosell'],
    ['\u6536\u85cf\u5716\u9451','\u5361\u7247\u3001\u88dd\u5099\u8207\u5192\u96aa\u6536\u85cf','btn-collection'],
    ['\u6b21\u5143\u88c2\u7e2b\u5c0f\u8aaa','\u95b1\u8b80\u6545\u4e8b\uff0c\u4fdd\u7559\u95b1\u8b80\u9032\u5ea6','m-afk-nav-novel'],
    ['\u5192\u96aa\u5c0f\u767e\u79d1','\u898f\u5247\u3001\u9053\u5177\u8207\u73a9\u6cd5\u67e5\u8a62','m-afk-nav-wiki'],
    ['\u904a\u6232\u5ef3','\u524d\u5f80\u904a\u6232\u5ef3\u8207\u4f11\u9592\u6d3b\u52d5','m-afk-nav-gamehall'],
    
    ['\u6389\u843d\u67e5\u8a62','\u602a\u7269\u6389\u843d\u8207\u9053\u5177\u53d6\u5f97\u65b9\u5f0f','m-afk-nav-dex'],
    ['\u6728\u4eba\u5834','\u6253\u6728\u6a01\u6e2c\u8a66\u8f38\u51fa','m-afk-nav-train'],
    ['\u5ee2\u54c1\u6a19\u8a18\u7ba1\u7406','\u6574\u7406\u6a19\u8a18\u70ba\u5ee2\u54c1\u7684\u9053\u5177','m-afk-nav-junkmgr'],
    ['\u907a\u7269\u6574\u7406','\u91cd\u8907\u7684\u907a\u7269\u4e00\u6b21\u8ce3\u6389\u6216\u56de\u6536','m-afk-nav-relicbatch'],
    ['\u5916\u639b\u8207\u4ecb\u9762','\u5916\u639b\u958b\u95dc\u8207\u986f\u793a\u504f\u597d','afk-toggles-entry'],
    ['\u624b\u6a5f\u986f\u793a','\u7e2e\u653e\u3001\u5b57\u9ad4\u5927\u5c0f\u3001\u8f15\u91cf\u6a21\u5f0f','display'],
    ['\u5b58\u6a94\u8207\u4fee\u5fa9','\u5099\u4efd\u3001\u6aa2\u67e5\u8207\u5b89\u5168\u5fa9\u539f','recovery']
  ];
  const menuArt={
    'btn-collection':'assets/icons/items/\u53e4\u4ee3\u7684\u5377\u8ef8.png',
    'pvp':'assets/icons/weapons/\u9280\u9577\u528d.png',
    'clan':'assets/logo/\u738b\u65cficon.webp',
    'audit':'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png',
    'm-afk-nav-gamehall':'assets/icons/items/\u52c7\u6562\u85e5\u6c34.png',
    'btn-autosell':'assets/icons/items/\u91d1\u5e63.png',
    'automation':'assets/icons/items/\u4e0a\u9396\u7684\u6b50\u897f\u91cc\u65af\u521d\u7d1a\u5bf6\u7bb1.png',
    'afk-toggles-entry':'assets/icons/items/\u53e4\u4ee3\u7684\u5377\u8ef8.png',
    'm-afk-nav-wiki':'assets/icons/items/\u7518\u5730\u5996\u9b54\u9b54\u6cd5\u66f8.png',
    'm-afk-nav-novel':'assets/icons/items/\u53e4\u4ee3\u7684\u5377\u8ef8.png',
    'display':'assets/logo/\u738b\u65cficon.webp',
    'recovery':'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png',
    'logout':'assets/icons/items/\u77ac\u9593\u79fb\u52d5\u5377\u8ef8.png',
    'm-afk-nav-dex':'assets/icons/items/\u4e39\u7279\u65af\u7684\u53ec\u66f8.png',
    'm-afk-nav-train':'assets/icons/items/\u4e0d\u6b7b\u65cf\u7684\u9aa8\u982d.png',
    'm-afk-nav-junkmgr':'assets/icons/items/\u91d1\u5e63.png',
    'm-afk-nav-relicbatch':'assets/icons/items/\u4e0a\u9396\u7684\u5eab\u5eab\u723e\u574e\u9ad8\u7d1a\u5bf6\u7bb1.png'
  };
  function openMenuAction(action){
    if(action==='recovery'){$('lm-recovery').click();return;}
    if(action==='giran-map'||action==='giran-room'){go('adventure');$(action)?.click();return;}
    if(action==='display'){window.AFK_MOBILE_SCALE?.open();return;}
    if(action==='logout'){if(oldMobile.logout)oldMobile.logout();return;}
    const original=$(action);if(original)original.click();
    else if(action==='m-afk-nav-novel'&&window.__afkNovel)window.__afkNovel.open();
    else if(nativeButton(action))chooseTab(action);
    else if(typeof window.alert==='function')window.alert('\u9019\u500b\u529f\u80fd\u76ee\u524d\u672a\u555f\u7528\uff0c\u8acb\u5148\u5728\u5916\u639b\u9078\u9805\u78ba\u8a8d\u3002');
  }
  menu.forEach(([label, desc, action]) => {
    const b = document.createElement('button'); b.type='button'; b.dataset.action=action;
    const title=document.createElement('strong'); title.textContent=label;
    const small=document.createElement('span'); small.textContent=desc;
    const mark=document.createElement('span');mark.className='lm-menu-icon';
    mark.innerHTML=icon(action.includes('novel')||action==='m-afk-nav-wiki'?'book':action==='recovery'?'shield':action==='display'?'person':action==='audit'?'log':'compass');
    if(menuArt[action]){
      const art=document.createElement('img');art.src=menuArt[action];art.alt='';
      art.addEventListener('load',()=>mark.classList.add('has-art'));
      art.addEventListener('error',()=>{art.remove();mark.classList.remove('has-art');});
      mark.appendChild(art);
    }
    b.append(mark,title,small);
    b.addEventListener('click',()=>openMenuAction(action));
    const category=['automation','logout','audit','clan'].includes(action)?'common':'other';
    more.querySelector('[data-menu-group="'+category+'"] .lm-menu-items').appendChild(b);
  });
  const logs = document.createElement('section'); logs.id='lm-logs';
  logs.setAttribute('aria-label','\u5192\u96aa\u65e5\u8a8c');
  const combatLog=$('combat-log'),filterKeys=['enemy','player','mercenary','summon','pet','class'];
  document.addEventListener('click',event=>{
    const button=event.target.closest?.('[data-market-section]');
    if(!enabled||!button)return;
    const section=button.dataset.marketSection;
    if(!['pandora-market-grid','pandora-buy-box','pandora-relic-board'].includes(section))return;
    button.closest('.pandora-market-panel')?.querySelector('.'+section)?.scrollIntoView({block:'start'});
  });
  if(combatLog){
    const options=document.createElement('details');options.id='lm-log-options';
    options.innerHTML='<summary>\u6230\u9b25\u8a0a\u606f\u7be9\u9078</summary><div class="lm-log-filter-buttons"></div>';
    const empty=document.createElement('div');empty.id='lm-log-empty';empty.innerHTML='<span>\u76ee\u524d\u5df2\u96b1\u85cf\u5168\u90e8\u6230\u9b25\u8a0a\u606f</span><button type="button">\u986f\u793a\u5168\u90e8</button>';
    const viewKeys=['hp','status'];   
    const refresh=()=>{
      for(const key of viewKeys){const src=$('cf-btn-'+key),btn=options.querySelector('[data-log-view="'+key+'"]');if(src&&btn)btn.setAttribute('aria-pressed',String(!src.classList.contains('cf-off')));}
      for(const key of filterKeys)options.querySelector('[data-log-filter="'+key+'"]').setAttribute('aria-pressed',String(!combatLog.classList.contains('cf-hide-'+key)));
      empty.hidden=!filterKeys.every(key=>combatLog.classList.contains('cf-hide-'+key));
    };
    for(const key of viewKeys){const source=$('cf-btn-'+key);if(!source)continue;const button=document.createElement('button');button.type='button';button.dataset.logView=key;button.textContent=source.textContent;button.addEventListener('click',()=>{source.click();refresh();});options.lastElementChild.append(button);}
    for(const key of filterKeys){const source=$('cf-btn-'+key),button=document.createElement('button');button.type='button';button.dataset.logFilter=key;button.textContent=source?.textContent||key;button.addEventListener('click',()=>{source?.click();refresh();});options.lastElementChild.append(button);}
    empty.querySelector('button').addEventListener('click',()=>{for(const key of filterKeys)if(combatLog.classList.contains('cf-hide-'+key))$('cf-btn-'+key)?.click();refresh();});
    combatLog.before(options,empty);new MutationObserver(refresh).observe(combatLog,{attributes:true,attributeFilter:['class']});refresh();
  }
  const detail = document.createElement('section'); detail.id='lm-detail';
  detail.setAttribute('role','dialog'); detail.setAttribute('aria-modal','true');
  detail.setAttribute('aria-labelledby','lm-detail-title');
  detail.innerHTML='<header id="lm-detail-header"><button type="button" id="lm-back">\u2039 \u8fd4\u56de</button><h2 id="lm-detail-title"></h2><button type="button" id="lm-home">\u56de\u4e3b\u9801</button></header><div id="lm-detail-body"></div>';
  body.append(header,subnav,nav,detail); game.append(more,logs);
  $('lm-player').addEventListener('click',()=>go('character','stats'));
  $('lm-rename').addEventListener('click',openRename);
  $('lm-castle').addEventListener('click',()=>openMenuAction('clan'));
  function openRename(){
    if(!enabled||stack.length||window._editingName||typeof window.startEditName!=='function')return;
    window.startEditName();
    const input=$('name-edit-input');if(!input)return;
    const modal=document.createElement('section');modal.id='lm-rename-modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-label','\u4fee\u6539\u89d2\u8272\u540d\u7a31');
    modal.innerHTML='<form class="lm-rename-form"><label for="name-edit-input">\u89d2\u8272\u540d\u7a31</label><p>\u6700\u591a 12 \u500b\u5b57</p><div class="lm-rename-actions"><button type="button" data-rename-cancel>\u53d6\u6d88</button><button type="submit">\u78ba\u8a8d\u4fee\u6539</button></div></form>';
    input.removeAttribute('onkeydown');input.removeAttribute('onclick');input.setAttribute('autocomplete','off');
    const form=modal.querySelector('form');form.insertBefore(input,form.querySelector('p'));
    const close=()=>{window.cancelEditName?.();modal.remove();queueHud();scheduleSync();};
    form.addEventListener('submit',event=>{event.preventDefault();if(!window.confirmEditName())return;modal.remove();queueHud();scheduleSync();});
    modal.querySelector('[data-rename-cancel]').addEventListener('click',close);
    input.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();close();}});
    body.appendChild(modal);discover(modal);sync();input.focus();input.select();
  }
  const squad=$('squad-panel');
  function syncTeam(){
    if(!squad)return;const empty=squad.style.display==='none';squad.dataset.mobileEmpty=String(empty);
    let note=$('lm-team-empty');if(!note){note=document.createElement('p');note.id='lm-team-empty';note.textContent='\u76ee\u524d\u6c92\u6709\u51fa\u6230\u7684\u968a\u53cb\u3001\u53ec\u559a\u7269\u3001\u5bf5\u7269\u6216\u5b88\u885b\u3002';squad.querySelector('#squad-body')?.appendChild(note);}note.hidden=!empty;
  }
  if(squad){new MutationObserver(syncTeam).observe(squad,{attributes:true,attributeFilter:['style']});syncTeam();}
  $('lm-menu-search').addEventListener('input',e=>{
    const query=e.target.value.trim().toLocaleLowerCase();let matches=0;
    more.querySelectorAll('[data-action]').forEach(button=>{
      button.hidden=!button.textContent.toLocaleLowerCase().includes(query);
      if(!button.hidden)matches++;
    });
    more.querySelectorAll('[data-menu-group]').forEach(group=>{
      group.hidden=![...group.querySelectorAll('[data-action]')].some(button=>!button.hidden);
    });
    $('lm-menu-empty').hidden=matches>0;
  });
  
  
  let hudFrame=0,currencyUpdatedAt=0;
  function nativeHeaderVisible(){return enabled&&!document.hidden&&!(body.classList.contains('giran-chrome')&&body.classList.contains('giran-running'));}
  function updateHud(){
    hudFrame=0;if(!nativeHeaderVisible())return;
    const text=(dest,source,fallback)=>{
      const value=$(source)?.textContent.trim()||fallback;
      if($(dest).textContent!==value)$(dest).textContent=value;
    };
    if(!window._editingName)text('lm-player-name','st-class','\u5192\u96aa\u8005');
    const level='Lv '+($('st-lv')?.textContent.trim()||'\u2014')+' · '+($('st-classname')?.textContent.trim()||'');
    if($('lm-player-level').textContent!==level)$('lm-player-level').textContent=level;
    text('lm-gold','st-gold','\u2014');text('lm-hp-text','txt-hp','\u2014');text('lm-mp-text','txt-mp','\u2014');
    text('lm-exp-text','txt-exp','\u2014');
    text('lm-ac','st-ac','\u2014');text('lm-mr','st-mr','\u2014');{const el=$('lm-law');if(el&&typeof player!=='undefined'&&player){const v=typeof pvpClampAlignment==='function'?pvpClampAlignment(player.alignmentValue):Math.round(Number(player.alignmentValue)||0),t=Number(v).toLocaleString('en-US');if(el.textContent!==t){el.textContent=t;try{el.style.color=typeof pvpAlignmentColor==='function'?pvpAlignmentColor(v):'';}catch(e){}}}}
    if(Date.now()-currencyUpdatedAt>=1000){
      currencyUpdatedAt=Date.now();
      const amount=(id,value)=>{const node=$(id),n=Number(value),label=Number.isFinite(n)?Math.max(0,Math.floor(n)).toLocaleString():'\u2014';if(node.textContent!==label)node.textContent=label;};
      try{amount('lm-diamonds',window.pandoraGetSharedDiamonds?.());}catch{amount('lm-diamonds',undefined);}
      const inventory=typeof player!=='undefined'&&Array.isArray(player?.inv)?player.inv:null;
      amount('lm-blood-diamonds',inventory?inventory.reduce((sum,item)=>sum+(item?.id==='afk_blood_dia'?(Number(item.cnt)||1):0),0):undefined);
    }
    const shown=node=>node&&!node.hidden&&node.style.display!=='none'&&(!!node.style.display||!node.classList.contains('hidden'));
    const nativeCastle=$('victory-badge'),castle=$('lm-castle'),castleText=shown(nativeCastle)?$('victory-badge-text')?.textContent.trim()||nativeCastle.textContent.trim():'';
    if(castle.textContent!==(castleText||'\u57ce\u5821 \u2014'))castle.textContent=castleText||'\u57ce\u5821 \u2014';
    castle.disabled=!castleText;castle.title=castleText?(nativeCastle.title||castleText):'\u5c1a\u672a\u6301\u6709\u57ce\u5821';
    $('lm-classic').hidden=!shown($('classic-badge'));
    const events=$('afk-ev-badges'),eventText=events?[...events.children].filter(shown).map(el=>el.textContent.trim()).filter(Boolean).join(' · '):'';
    if($('lm-event-text').textContent!==(eventText||'\u76ee\u524d\u6c92\u6709\u4e8b\u4ef6'))$('lm-event-text').textContent=eventText||'\u76ee\u524d\u6c92\u6709\u4e8b\u4ef6';
    {const bar=document.querySelector('.lm-world-events'),hide=!!(typeof player!=='undefined'&&player&&player.classicMode);if(bar&&bar.hidden!==hide){bar.hidden=hide;bar.style.display=hide?'none':'';}}   
    $('lm-event-text').classList.toggle('is-active',!!eventText);
    for(const kind of ['hp','mp','exp']){
      const value=parseFloat($('bar-'+kind)?.style.width);
      const width=(Number.isFinite(value)?Math.max(0,Math.min(100,value)):0)+'%';
      if($('lm-'+kind+'-fill').style.width!==width)$('lm-'+kind+'-fill').style.width=width;
    }
    const source=$('status-panel')?.style.backgroundImage||'';
    const portrait=source.match(/url\(["']?(assets\/character\/[^/\\"'()]+\.(?:webp|png))["']?\)/)?.[1]||source.match(/url\("?(data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+\/=]+)"?\)/)?.[1]||'';
    const image=$('lm-portrait');
    if((image.getAttribute('src')||'')!==portrait){
      image.parentElement.classList.remove('has-portrait');
      if(portrait)image.setAttribute('src',portrait);else image.removeAttribute('src');
    }
  }
  function queueHud(){if(!hudFrame&&nativeHeaderVisible())hudFrame=requestAnimationFrame(updateHud);}
  const hudObserver=new MutationObserver(queueHud);
  for(const id of ['st-class','st-classname','st-lv','st-gold','st-ac','st-mr','txt-hp','txt-mp','bar-hp','bar-mp','bar-exp','txt-exp','status-panel','victory-badge','classic-badge','status-alerts']){
    const node=id==='status-alerts'?$(id)?.parentElement:$(id);if(node)hudObserver.observe(node,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['style','class','title','hidden']});
  }
  $('lm-portrait').addEventListener('load',()=>{$('lm-portrait').parentElement.classList.add('has-portrait');});
  $('lm-portrait').addEventListener('error',()=>{$('lm-portrait').parentElement.classList.remove('has-portrait');});
  document.addEventListener('visibilitychange',queueHud);
  $('lm-back').addEventListener('click',back);
  $('lm-home').addEventListener('click',()=>{
    if(stack.length && window.AFK_NAV) AFK_NAV.pop(stack[0].layer);
    else for(const r of [...stack].reverse())nativeClose(r);
    scheduleSync();
  });
  $('lm-recovery').addEventListener('click',e=>{
    if(window.LineageBoot && LineageBoot.goRecovery) {e.preventDefault();LineageBoot.goRecovery();}
  });
  let logHome = null;
  
  
  const phoneDisplay = GiranPartyView.phonePreview;
  const mobile = GiranPartyView.mobile;
  function inGame() {return !game.classList.contains('hidden');}
  function scrollKey(){return page+':'+tab;}
  function nativeButton(id) {
    return [...document.querySelectorAll('#col-right > .tab-bar button')].find(b=>(b.getAttribute('onclick')||'').includes("switchTab('"+id+"'"));
  }
  function chooseTab(id) {
    const group=['stats','equip','skill','team'].includes(id)?'character':
      ['items','weapons','armors','wallet'].includes(id)?'bag':'more';
    go(group,id);
  }
  function setMainLayer() {
    if(!window.AFK_NAV)return;
    if(page!=='adventure'&&!mainLayer) mainLayer=AFK_NAV.push(()=>{
      mainLayer=null; if(enabled && page!=='adventure') go('adventure','',true);
    });
    else if(page==='adventure'&&mainLayer) {
      const h=mainLayer; mainLayer=null; AFK_NAV.pop(h);
    }
  }
  function go(id,nextTab,fromBack) {
    if(!enabled||!groups[id]||stack.length)return;
    if(id==='logs'&&window.GiranPanels){
      const channels={world:'world',combat:'combat',sys:'system',exp:'experience'};
      GiranPanels.chooseChannel(channels[nextTab]||'journal');
      return;
    }
    if(body.dataset.giranPane)window.GiranUI?.pane(null);
    scroll.set(scrollKey(),game.scrollTop);
    page=id; tab=nextTab===undefined?(rememberedTabs.get(id)||groups[id].tabs[0]?.[0]||''):nextTab;
    if(id!=='more')rememberedTabs.set(id,tab);
    body.dataset.mobilePage=page; body.dataset.mobileTab=tab;
    body.classList.remove('mview-left','mview-center','mview-right','mlog-open');
    game.setAttribute('aria-label',groups[id].title);
    for(const b of nav.children) {
      const on=b.dataset.page===page;
      b.classList.toggle('is-active',on);
      if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
    }
    subnav.replaceChildren();
    const entries=groups[id].tabs.length?groups[id].tabs.concat(id==='bag'&&window.__afkWallet?.on()?[['wallet','\u8ca8\u5e63']]:[]).filter(x=>x[0]!=='exp'||!!window.__afkExpLog):
      (id==='more'&&tab?[['','\u529f\u80fd\u7e3d\u89bd'],[tab,menu.find(x=>x[2]===tab)?.[0]||'\u5167\u5bb9']]:[]);
    for(const [value,label] of entries){
      const b=document.createElement('button');b.type='button';b.textContent=label;
      b.dataset.tab=value;b.setAttribute('aria-pressed',String(value===tab));
      b.addEventListener('click',()=>go(id,value));subnav.appendChild(b);
    }
    subnav.hidden=!entries.length;
    switching=true;
    try {
      const b=nativeButton(tab);
      if(b) nativeSwitch(tab,b);
      if(typeof window.setEquipmentPanelEmbedded==='function')window.setEquipmentPanelEmbedded(page==='character'&&tab==='equip');
      if(page==='character'&&tab==='team'){
        window.renderSquadPanel?.();window.switchSquadTab?.('team');syncTeam();
      }
      if(page==='logs'){
        if(tab==='exp'&&window.__afkExpLog)window.__afkExpLog.show(true);
        else if(typeof switchLogTab==='function' && tab!=='world')switchLogTab(tab==='sys'?'sys':'combat');
        body.dataset.mobileLog=tab==='exp'?'combat':tab;
      }
    } finally {switching=false;}
    if(!fromBack)setMainLayer();
    game.scrollTop=scroll.get(scrollKey())||0;
    stats.navigation++;
    measure();
    scheduleSync();
  }
  window.switchTab=function(t,b){
    if(enabled&&!switching&&!body.dataset.giranPane) {chooseTab(t);return;}
    return nativeSwitch.apply(this,arguments);
  };
  function measure(){
    if(raf)return;
    raf=requestAnimationFrame(()=>{
      raf=0;if(!enabled)return;
      const headerHeight=header.getBoundingClientRect().height;
      const h=Math.ceil(headerHeight+subnav.getBoundingClientRect().height);
      const n=Math.ceil(nav.getBoundingClientRect().height);
      
      [[body,'--lm-header-h',Math.ceil(headerHeight)], [body,'--lm-top',h], [document.documentElement,'--m-nav-h',n]].forEach(([el,key,value])=>{
        const next=value+'px';if(el.style.getPropertyValue(key)!==next)el.style.setProperty(key,next);
      });
      stats.layouts++;
    });
  }
  const sized=new ResizeObserver(measure);sized.observe(header);sized.observe(subnav);sized.observe(nav);
  function activate() {
    const next=mobile()&&inGame();
    body.classList.toggle('lm-phone-display',phoneDisplay&&inGame());
    if(next===enabled){if(next)measure();return;}
    enabled=next;
    body.classList.toggle('m-unified',enabled);
    if(enabled){
      queueHud();
      const row=$('log-row');
      if(row&&!logHome&&!window.GiranPanels){logHome=document.createComment('mobile-log-home');row.before(logHome);logs.appendChild(row);}
      oldMobile.closeLog?.();
      if(body.dataset.giranPane)measure();
      else go(page,tab||undefined);
      stack.forEach(mount);
      scheduleSync();
    }else{
      for(const r of stack)unmount(r);
      body.classList.remove('lm-detail-open');
      game.inert=false;header.inert=false;nav.inert=false;subnav.inert=false;
      if(logHome){logHome.replaceWith($('log-row'));logHome=null;}
      document.documentElement.style.setProperty('--m-nav-h','0px');
      
      
      if(!body.dataset.giranPane){
        const selected=nativeButton(tab);if(selected)nativeSwitch(tab,selected);
        if(typeof setEquipmentPanelEmbedded==='function')setEquipmentPanelEmbedded(page==='character'&&tab==='equip');
      }
    }
    window.AFK_MOBILE_SCALE?.refresh?.();
    window.AFK_HOTBAR?.render();
    window.dispatchEvent(new Event('giran-mobile-layout'));
  }
  const extra = '#afk-radio-menu,#collection-panel,#item-modal,#town-interaction-container,#warehouse-window,#afk-alert-modal,#afk-confirm-modal,#m-logout-modal,#m-stat-modal,#afk-toggles-overlay,#afk-ms-overlay,#afk-ps-overlay,#rb-modal,#rp-modal,.afk-ca-overlay,#afk-novel,#afk-gd-ov';
  const known=(window.AFK_BANNER?.MODAL_HOSTS||'')+','+extra;
  const discoverSelector=known.replace(/^,/,'')+',[role="dialog"],[id$="-modal"],[id$="-overlay"],[id$="-book"]';
  const excludes=new Set(['giran-console','equipment-window','load-select-overlay','m-logout-overlay','lm-detail','growth-overlay','class-overlay','attribute-help','afk-plugin-panel']);
  const closeFunctions={
    'item-modal':'closeModal','town-interaction-container':'closeNpcInteraction',
    'warehouse-window':'closeWarehouseWindow','collection-panel':'closeCollectionPanel',
    'card-book':'closeCardBook','equip-book':'closeEquipBook','misc-book':'closeMiscBook',
    'relic-book':'closeRelicBook'
  };
  const titles={'item-modal':'\u7269\u54c1\u8a73\u60c5','town-interaction-container':'\u57ce\u93ae\u5c0d\u8a71','warehouse-window':'\u5171\u7528\u5009\u5eab',
    'collection-panel':'\u6536\u85cf\u5716\u9451','card-book':'\u5361\u7247\u5716\u9451','equip-book':'\u88dd\u5099\u5716\u9451','misc-book':'\u9053\u5177\u5716\u9451',
    'afk-hb-modal':'\u65c5\u4eba\u983b\u9053','relic-book':'\u907a\u7269\u5716\u9451','afk-poly-book':'\u8b8a\u8eab\u6536\u85cf','afk-special-book':'\u7279\u6b8a\u6536\u85cf','autosell-rule-modal':'\u81ea\u52d5\u8ca9\u8ce3','autosell-preview-modal':'\u51fa\u552e\u9810\u89bd',
    'm-logout-modal':'\u89d2\u8272\u8207\u767b\u51fa','m-stat-modal':'\u89d2\u8272\u8cc7\u8a0a','afk-confirm-modal':'\u78ba\u8a8d\u64cd\u4f5c','afk-alert-modal':'\u63d0\u793a','afk-xver-modal':'\u7248\u672c\u4e0d\u540c',
    'afk-radio-menu':'\u904a\u6232\u96fb\u53f0','m-wiki-modal':'\u5192\u96aa\u5c0f\u767e\u79d1','afk-toggles-overlay':'\u4ecb\u9762\u8a2d\u5b9a','afk-ms-overlay':'\u624b\u6a5f\u986f\u793a',
    'afk-novel':'\u6b21\u5143\u88c2\u7e2b · \u5c0f\u8aaa','afk-gd-ov':'\u5b88\u8b77\u8005\u4e4b\u8a93'};
  let recentLayers=[];
  if(window.AFK_NAV){
    const push=AFK_NAV.push;
    AFK_NAV.push=function(fn){
      const layer=push.call(this,fn);
      recentLayers.push(layer);scheduleSync();return layer;
    };
  }
  function visibleOwn(el) {
    return el.isConnected&&!el.hidden&&!el.classList.contains('hidden')&&
      el.style.display!=='none'&&getComputedStyle(el).display!=='none'&&getComputedStyle(el).visibility!=='hidden';
  }
  function register(el) {
    if(!(el instanceof HTMLElement)||registered.has(el)||excludes.has(el.id)||el.closest('#growth-overlay,#class-overlay,#attribute-help')||el.closest('#lm-header,#lm-nav,#lm-subnav')||
      [...registered.keys()].some(p=>p!==el&&p.contains(el)))return;
    
    if(!['DIV','SECTION','ASIDE','DIALOG'].includes(el.tagName))return;
    const r={el,active:false,layer:null,placeholder:null,wrapper:null,focus:null,order:++surfaceSerial};
    r.observer=new MutationObserver(scheduleSync);
    r.observer.observe(el,{attributes:true,attributeFilter:['class','style','hidden']});
    registered.set(el,r);stats.discoveries++;
  }
  function discover(root) {
    if(!(root instanceof Element))return;
    if(root.matches(discoverSelector))register(root);
    if(root.childElementCount)root.querySelectorAll(discoverSelector).forEach(register);
  }
  function nativeClose(r) {
    
    if(!r.el.isConnected)return;
    
    if(r.el.hidden||r.el.classList.contains('hidden')||r.el.style.display==='none')return;
    if(r.el.id==='afk-gh-win'&&window.__afkGameHall?.close){window.__afkGameHall.close();return;}
    if(r.el.id==='afk-radio-menu'&&window.__afkRadio?.close){window.__afkRadio.close();return;}
    const settingsClose={'afk-toggles-overlay':'afk-tg-close','afk-ms-overlay':'afk-ms-close'}[r.el.id];
    if(settingsClose&&$(settingsClose)){$(settingsClose).click();return;}
    if(r.el.id==='afk-hb-modal'&&window.AFK_HEARTBEAT){window.AFK_HEARTBEAT.close();return;}
    if(r.el.id==='afk-novel'&&window.__afkNovel){window.__afkNovel.close();return;}
    const fn=closeFunctions[r.el.id];
    if(fn&&typeof window[fn]==='function'){window[fn]();return;}
    const b=[...r.el.querySelectorAll('button,[role="button"]')].find(b=>{
      const label=((b.getAttribute('aria-label')||'')+' '+b.textContent).trim();
      return /^(\u53d6\u6d88|\u95dc\u9589|\u8fd4\u56de|Close|Cancel|\u2715|×|\u2716|X)(\s|$|\u8996\u7a97|\u9801\u9762)/i.test(label);
    });
    if(b){b.click();return;}
    
    r.el.classList.remove('open');r.el.classList.add('hidden');
    r.el.setAttribute('aria-hidden','true');
  }
  function mount(r){
    if(!enabled||r.wrapper)return;
    r.placeholder=document.createComment('mobile-surface-home');r.el.before(r.placeholder);
    r.wrapper=document.createElement('div');r.wrapper.className='lm-detail-page';
    $('lm-detail-body').appendChild(r.wrapper);r.wrapper.appendChild(r.el);
    r.el.classList.add('lm-surface');
  }
  function unmount(r){
    if(!r.wrapper)return;
    r.el.classList.remove('lm-surface');
    if(!r.el.isConnected)r.placeholder?.remove();
    else if(r.placeholder?.isConnected)r.placeholder.replaceWith(r.el);
    else body.appendChild(r.el);
    r.wrapper.remove();r.placeholder=null;r.wrapper=null;
  }
  function renderStack(){
    const top=stack[stack.length-1],on=enabled&&!!top;
    body.classList.toggle('lm-detail-open',on);
    game.inert=on;header.inert=on;nav.inert=on;subnav.inert=on;
    for(const r of stack)if(r.wrapper){r.wrapper.hidden=r!==top;r.wrapper.inert=r!==top;}
    if(top){
      const label=(top.el.id==='town-interaction-container'&&top.el.querySelector('.pandora-market-panel')?'\u9ed1\u5e02 · \u6f58\u6735\u62c9':'')||titles[top.el.id]||top.el.getAttribute('aria-label')||
        top.el.querySelector('h1,h2,h3')?.textContent.trim()||'\u529f\u80fd\u8a73\u60c5';
      $('lm-detail-title').textContent=label.slice(0,36);
    }
  }
  function sync(){
    syncQueued=false;stats.reconciliations++;
    if(!enabled){recentLayers=[];return;}
    let changed=false,lastFocus=null;
    for(const r of [...stack].reverse()){
      if(visibleOwn(r.el))continue;
      const idx=stack.indexOf(r);stack.splice(idx,1);r.active=false;
      lastFocus=r.focus;unmount(r);changed=true;
      
      if(r.owned&&r.layer&&window.AFK_NAV)(AFK_NAV.drop||AFK_NAV.pop)(r.layer);   
      r.layer=null;
    }
    for(const [el,r] of registered){
      if(!el.isConnected&&!r.active){r.observer.disconnect();registered.delete(el);continue;}
      if(r.active||!visibleOwn(el))continue;
      r.active=true;r.focus=document.activeElement;
      const current=window.AFK_NAV?.top();
      const used=stack.some(x=>x.layer===current)||current===mainLayer;
      r.layer=(!used&&current&&(recentLayers.includes(current)||!stack.length))?current:null;
      r.owned=!r.layer;
      if(!r.layer&&window.AFK_NAV)r.layer=AFK_NAV.push(()=>{nativeClose(r);scheduleSync();});
      stack.push(r);mount(r);changed=true;
      $('lm-back').focus({preventScroll:true});
    }
    recentLayers=[];
    renderStack();
    if(changed&&!stack.length&&lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
  }
  function scheduleSync(){
    if(syncQueued)return;syncQueued=true;queueMicrotask(sync);
  }
  function back(){
    const r=stack[stack.length-1];if(!r)return;
    if(r.layer&&window.AFK_NAV)AFK_NAV.pop(r.layer);else nativeClose(r);
    scheduleSync();
  }
  document.addEventListener('keydown',e=>{
    if(!enabled||!stack.length||e.key!=='Tab')return;
    const focusable=[...detail.querySelectorAll('button,a[href],input,select,textarea,[tabindex="0"]')]
      .filter(el=>!el.disabled&&!el.closest('[hidden],[inert]')&&el.getClientRects().length);
    if(!focusable.length)return;
    const first=focusable[0],last=focusable[focusable.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  },true);
  const discoveryObserver=new MutationObserver(records=>{
    
    
    let added=stack.some(r=>!r.el.isConnected);
    for(const record of records)for(const n of record.addedNodes){
      if(n.nodeType!==1||n.closest('#lm-detail'))continue;
      const count=registered.size;discover(n);if(registered.size!==count)added=true;
    }
    if(added)scheduleSync();
  });
  discoveryObserver.observe(body,{childList:true,subtree:true});
  discover(body);
  new MutationObserver(activate).observe(game,{attributes:true,attributeFilter:['class']});
  window.addEventListener('resize',activate,{passive:true});
  window.addEventListener('giran-party-layout',activate);
  window.addEventListener('pageshow',activate);
  window.__afkm=Object.assign({},oldMobile,{
    version:'4.1.0',isMobile:mobile,
    setView:id=>{if(enabled)go(({center:'adventure',left:'character',right:'bag'})[id]||id);else oldMobile.setView?.(id);},
    openLog:()=>{if(enabled)go('logs','sys');else oldMobile.openLog?.();},
    setLog:which=>{if(enabled)go('logs',which==='sys'?'sys':'combat');else oldMobile.setLog?.(which);}
  });
  window.LineageMobile={
    go,back,menuEntries:menu,menuArt,openMenuAction,
    pendingScroll:()=>switching?(scroll.get(scrollKey())||0):null,
    status:()=>({enabled,page,tab,depth:stack.length,active:stack.at(-1)?.el.id||null,
      registered:registered.size,...stats})
  };
  activate();
})();
