 
;try{ 


(function () {
  'use strict';
  var W = window, KEY = 'lineage_reload_ledger_v1';
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var idOf = function (p) { try { var IC = W.LineageIntegrityCore; if (IC) { var q = Object.assign({}, p); q.enSeed = IC.seed(p); return IC.identity(q); } } catch (e) {} return String(p && (p.enSeed || ((p.name || '') + '|' + p.cls)) || ''); };
  var load = function () { try { var d = JSON.parse(localStorage.getItem(KEY) || '{}'); return d && typeof d === 'object' ? d : {}; } catch (e) { return {}; } };
  var save = function (d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} };
  var rec = function (d, p) { var id = idOf(p); var r = d[id]; if (!r || typeof r !== 'object') r = d[id] = { wh: 0, n: 0 }; return r; };
  var api = W.__afkReloadLedger = {
    KEY: KEY,
    wh: function (p) { return Number(rec(load(), p).wh) || 0; },
    count: function (p) { return Number(rec(load(), p).n) || 0; },
    bump: function (p) { var d = load(), r = rec(d, p); r.n = (Number(r.n) || 0) + 1; r.at = Date.now(); save(d); return r.n; },
    noteDeposit: function (p) { p = p || P(); if (!p) return; p.afkWhPut = (Number(p.afkWhPut) || 0) + 1; var d = load(), r = rec(d, p); r.wh = Math.max(Number(r.wh) || 0, p.afkWhPut); save(d); }
  };
  
  var readWh = function () { try { var k = whKey(); var s = typeof _lzGet === 'function' ? _lzGet(k) : localStorage.getItem(k); if (!s) return { items: [], gold: 0 }; var w = JSON.parse(s); return { items: w.items || [], gold: Number(w.gold) || 0 }; } catch (e) { return null; } };
  var grew = function (old, w) {
    if (!old || !w) return false;
    if ((Number(w.gold) || 0) > old.gold) return true;
    var m = {}; old.items.forEach(function (it) { if (it && it.uid != null) m[it.uid] = Number(it.cnt) || 1; });
    return (w.items || []).some(function (it) { return it && (m[it.uid] == null || (Number(it.cnt) || 1) > m[it.uid]); });
  };
  if (typeof W.saveWarehouse === 'function') {
    var oSave = W.saveWarehouse;
    W.saveWarehouse = function (w) {
      var p = P(), old = p ? readWh() : null;
      var r = oSave.apply(this, arguments);
      try { if (r !== false && p && grew(old, w)) api.noteDeposit(p); } catch (e) {}
      return r;
    };
    try { (0, eval)('saveWarehouse = window.saveWarehouse'); } catch (e) {}
  }
})();

}catch(e){try{console.error("[pack] afk-reloadguard.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(function(){
 'use strict';
 function mount(root,options={}){
  const query=selector=>root.querySelector(selector),panel=query('#map-view-panel'),category=query('#map-category'),maps=query('#map-select');
  if(!panel||!category||!maps)return null;
  if(panel.dataset.mobileMapMounted==='true')return null;
  panel.dataset.mobileMapMounted='true';
  const controls=maps.parentElement;controls.id='lm-map-controls';
  category.setAttribute('aria-label','\u5730\u5340');maps.setAttribute('aria-label','\u76ee\u7684\u5730');
  function refresh(){
   panel.dataset.safeArea=String(String(maps.value||'').startsWith('town_'));
  }
  for(const select of [category,maps])select.addEventListener('change',refresh);
  if(options.observe!==false&&typeof MutationObserver!=='undefined'){
   const observer=new MutationObserver(refresh);observer.observe(category,{childList:true,subtree:true});observer.observe(maps,{childList:true,subtree:true,attributes:true,attributeFilter:['selected']});
  }
  refresh();return {refresh};
 }
 function mountStatus(root,options={}){
  const bar=root.querySelector('#status-icon-bar');if(!bar)return null;
  let stage=bar.parentElement;
  const doc=bar.ownerDocument;
  if(stage.querySelector('#lm-status-toggle'))return null;
  const toggle=doc.createElement('button');toggle.type='button';toggle.id='lm-status-toggle';
  toggle.setAttribute('aria-label','\u89d2\u8272\u72c0\u614b');toggle.setAttribute('aria-controls','status-icon-bar');toggle.setAttribute('aria-expanded','false');
  toggle.innerHTML='<span aria-hidden="true">\u2727</span><small>0</small>';stage.appendChild(toggle);
  bar.setAttribute('role','group');bar.setAttribute('aria-label','\u76ee\u524d\u89d2\u8272\u72c0\u614b');
  function setExpanded(open){stage.classList.toggle('lm-status-expanded',open);toggle.setAttribute('aria-expanded',String(open));}
  function refresh(){const count=bar.querySelectorAll('.status-icon').length;toggle.querySelector('small').textContent=String(count);toggle.setAttribute('aria-label','\u89d2\u8272\u72c0\u614b\uff0c'+count+' \u9805');bar.dataset.empty=String(!count);}
  toggle.addEventListener('click',()=>setExpanded(toggle.getAttribute('aria-expanded')!=='true'));
  
  bar.addEventListener('click',event=>{const icon=event.target.closest('.status-icon');if(!icon)return;bar.dataset.selectedStatus=icon.getAttribute('title')||icon.querySelector('img')?.alt||'';bar.querySelectorAll('.status-icon').forEach(el=>el.classList.toggle('lm-status-selected',el===icon));});
  function escape(event){if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setExpanded(false);toggle.focus();}}
  stage.addEventListener('keydown',escape);
  function moveTo(host){
   if(stage===host)return;
   setExpanded(false);stage.removeEventListener('keydown',escape);
   stage=host;stage.append(bar,toggle);stage.addEventListener('keydown',escape);
  }
  if(options.observe!==false&&typeof MutationObserver!=='undefined')new MutationObserver(refresh).observe(bar,{childList:true});
  refresh();return {refresh,setExpanded,moveTo};
 }
 window.LineageAdventure={mount,mountStatus};
 if(!window.__LINEAGE_PREVIEW__){mount(document);window.LineageAdventure.status=mountStatus(document);}
})();

}catch(e){try{console.error("[pack] merged/mobile-adventure.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(function(){
 'use strict';
 const SEL=['#map-view-panel > .panel-header button','#lm-map-controls button','#map-category','#map-select',
  '#pride-floor-indicator','#merc-role-hint','#siege-timer','#afk-final-clock','#status-alerts','#growth-clock',
  '#lm-event-text','.lm-world-events','.ga-no-events'].join(',');
 const MIN=8,canvas=document.createElement('canvas').getContext('2d');
 let last=new WeakMap();
 const roSeen=new WeakSet(),roW=new WeakMap();
 
 const ro=typeof ResizeObserver==='function'?new ResizeObserver(es=>{let any=false;for(const e of es){const w=Math.round(e.contentRect.width);if(roW.get(e.target)===w)continue;const had=roW.has(e.target);roW.set(e.target,w);if(had||e.target.classList.contains('panel'))any=true;}if(any){last=new WeakMap();schedule();}}):null;
 function textOf(el){if(el.tagName==='SELECT'){const o=el.options[el.selectedIndex];return o?o.textContent:'';}return el.textContent;}
 function fit(el){
  if(!el.isConnected)return;
  
  
  const txt=textOf(el),key=txt.replace(/\d/g,'0')+'|'+innerWidth; 
  if(last.get(el)===key)return;
  if(ro&&!roSeen.has(el)){roSeen.add(el);try{ro.observe(el);const pn=el.closest('.panel');if(pn&&!roSeen.has(pn)){roSeen.add(pn);ro.observe(pn);}}catch(e){}}
  if(el.offsetParent===null){last.set(el,key);return;} 
  if(el.id==='afk-final-clock'){   
   el.style.removeProperty('zoom');const room=el.clientWidth,need=el.scrollWidth;
   if(room>0&&need>room+1)el.style.zoom=String(Math.max(.5,room/need));
   last.set(el,key);return;
  }
  el.style.removeProperty('font-size');
  const w=el.clientWidth;
  el.style.setProperty('white-space','nowrap','important');el.style.setProperty('text-overflow',el.tagName==='SELECT'?'ellipsis':'clip','important');
  const cs=getComputedStyle(el),base=parseFloat(cs.fontSize)||14;
  let need,room;
  if(el.tagName==='SELECT'){
   canvas.font=cs.fontWeight+' '+base+'px '+cs.fontFamily;
   need=canvas.measureText(txt).width;room=w-(parseFloat(cs.paddingLeft)||0)-(parseFloat(cs.paddingRight)||0)-22;
  }else{need=el.scrollWidth;room=el.clientWidth;}
  if(room>0&&need>room+1){
   const size=Math.max(MIN,Math.floor(base*room/need*10)/10);
   el.style.setProperty('font-size',size+'px','important');
   if(el.tagName!=='SELECT'&&el.scrollWidth>el.clientWidth+1&&size>MIN)el.style.setProperty('font-size',Math.max(MIN,size*el.clientWidth/el.scrollWidth-0.2)+'px','important');
  }
  last.set(el,key);
 }
 let queued=false,lastRun=0;
 
 function clear(el){if(!last.has(el))return;last.delete(el);for(const k of ['font-size','white-space','text-overflow','zoom'])el.style.removeProperty(k);}
 let fitted=false;
 function run(){queued=false;lastRun=performance.now();const phone=document.body.classList.contains('m-unified');if(!phone&&!fitted)return; fitted=phone;document.querySelectorAll(SEL).forEach(el=>{try{phone?fit(el):clear(el);}catch(e){}});}
 function schedule(){if(queued)return;queued=true;const wait=500-(performance.now()-lastRun); if(wait>0)setTimeout(()=>requestAnimationFrame(run),wait);else requestAnimationFrame(run);}   
 function start(){
  
  const mo=new MutationObserver(schedule),seen=new WeakSet();
  const watch=()=>{for(const q of ['#map-view-panel > .panel-header','.lm-worldbar','.ga-events','#lm-map-controls']){document.querySelectorAll(q).forEach(el=>{if(seen.has(el))return;seen.add(el);mo.observe(el,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','hidden']});});}};
  watch();setInterval(()=>{watch();schedule();},2000);
  document.addEventListener('change',e=>{if(e.target&&e.target.matches&&e.target.matches(SEL))schedule();},true);
  window.addEventListener('resize',()=>{schedule();});
  schedule();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

}catch(e){try{console.error("[pack] merged/fit-one-line.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function(){
 'use strict';
 const SEL='#game-screen .bar-bg>.bar-text',seen=new WeakMap();let gen=0,queued=false;
 
 const mo=new MutationObserver(l=>{for(const m of l){const e=m.target.nodeType===1?m.target:m.target.parentElement;if(e)try{fit(e);}catch(x){}}}),memo=new WeakMap();
 const css=document.createElement('style');css.textContent=SEL+'{white-space:nowrap;left:50%;width:max-content;translate:-50% 0}#game-screen .status-vitals-row>.compact-vital-bar>.bar-text.bar-text{transform:none;translate:-50% -50%}' ;document.head.appendChild(css);
 function fit(el){
  const key=gen+'|'+el.textContent.replace(/\d/g,'0');if(seen.get(el)===key)return;   
  let mm=memo.get(el);if(!mm){memo.set(el,mm={});mo.observe(el,{childList:true,characterData:true,subtree:true});}
  if(mm[key]!==undefined){el.style.scale=mm[key];seen.set(el,key);return;}                 
  if(!el.clientWidth)return;                                                            
  const room=el.parentNode.clientWidth-4,bar=el.parentNode.clientHeight;el.style.scale='';
  const g=document.createRange();g.selectNodeContents(el);const r=g.getBoundingClientRect(),b=el.parentNode.getBoundingClientRect(),z=b.width/(el.parentNode.offsetWidth||1)||1;
  const k=Math.min(1,room/(r.width/z||1),(bar+3)/(r.height/z||1));
  el.style.scale=mm[key]=k<.995?String(Math.floor(k*100)/100):'';
  seen.set(el,key);
 }
 function run(){queued=false;if(document.hidden)return;document.querySelectorAll(SEL).forEach(el=>{try{fit(el);}catch(e){}});}
 function again(){gen++;for(const e of document.querySelectorAll(SEL)){const m=memo.get(e);if(m)for(const k in m)delete m[k];}if(!queued){queued=true;requestAnimationFrame(run);}}
 setInterval(run,500);addEventListener('resize',again);
 try{document.fonts.ready.then(again);}catch(e){}
})();

}catch(e){try{console.error("[pack] merged/bar-fit.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
