 
;try{ 
(function(W){
 'use strict';
 const names={str:'\u529b\u91cf',dex:'\u654f\u6377',con:'\u9ad4\u8cea',int:'\u667a\u529b',wis:'\u7cbe\u795e',cha:'\u9b45\u529b'};
 
 
 const specs={
  str:[['getStrMeleeDmg','\u8fd1\u8ddd\u96e2\u50b7\u5bb3','',true],['getStrMeleeHit','\u8fd1\u8ddd\u96e2\u547d\u4e2d','',true],['getStrMeleeCrit','\u8fd1\u8ddd\u96e2\u7206\u64ca\u7387','%',true]],
  dex:[['getDexRangedDmg','\u9060\u8ddd\u96e2\u50b7\u5bb3','',true],['getDexRangedHit','\u9060\u8ddd\u96e2\u547d\u4e2d','',true],['getDexRangedCrit','\u9060\u8ddd\u96e2\u7206\u64ca\u7387','%',true],['getDexAC','\u9632\u79a6 AC',''],['getDexER','\u8ff4\u907f ER','']],
  int:[['getIntMagicDmg','\u9b54\u6cd5\u50b7\u5bb3','',true],['getIntExtraMp','\u984d\u5916\u9b54\u6cd5\u9ede\u6578','',true],['getIntMagicHit','\u9b54\u6cd5\u547d\u4e2d','',true],['getIntMagicCrit','\u9b54\u6cd5\u7206\u64ca\u7387','%',true],['getIntMpReduce','MP \u6d88\u8017\u6e1b\u5c11','%']],
  con:[['getConGrowth','\u6bcf\u7d1a HP \u6210\u9577',''],['getConHpRegenMax','HP \u81ea\u7136\u6062\u5fa9\u91cf\u4e0a\u9650',''],['getConPotionPct','\u85e5\u6c34\u6062\u5fa9\u52a0\u6210','%']],
  wis:[['getWisGrowth','\u6bcf\u7d1a MP \u6210\u9577',''],['getWisMpRegen','MP \u81ea\u7136\u6062\u5fa9\u91cf',''],['getWisMR','\u9b54\u6cd5\u9632\u79a6 MR',''],['getWisBlueBonus','\u85cd\u8272\u85e5\u6c34\u56de\u9b54\u52a0\u6210',''],['wisMpRegenIntervalTicks','\u81ea\u7136\u56de\u9b54\u9593\u9694','\u79d2']],cha:[]
 };
 const fmt=n=>String(Math.round(n*10000)/10000),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function describe(stat){
  if(!names[stat]||typeof player==='undefined'||!player?.d)return null;
  const p=player,cap=W.__afkAttrCap?W.__afkAttrCap():100,nat=typeof naturalStat==='function'?naturalStat(stat):0;
  const total=W.__afkStatTotal?W.__afkStatTotal(stat):p.d[stat],effective=Number(p.d[stat])||0;
  const entries=(specs[stat]||[]).map(([key,label,unit,overflow])=>({key,label,unit,overflow,fn:v=>W[key](v,p.cls)})).filter(e=>typeof W[e.key]==='function');
  if(stat==='cha'){
   const owner=v=>({...p,d:{...p.d,cha:v}});
   if(W.petCharmCombatBonus)entries.push({key:'petCharmCombatBonus',label:'\u6bcf\u96bb\u5bf5\u7269\u57fa\u790e\u50b7\u5bb3\uff0f\u547d\u4e2d',unit:'',fn:v=>W.petCharmCombatBonus(owner(v)).dmg});
   if(W._sumDefaultForm&&W._sumCountFor){const form=p.summon?.n||W._sumDefaultForm(p);if(form)entries.push({key:'summonCount',label:form+'\u53ec\u559a\u6578\u91cf\u4e0a\u9650',unit:'\u96bb',fn:v=>W._sumCountFor(form,owner(v))});}
  }
  const rows=entries.map(e=>{
   const uncapped=!!(p.rebirth>0&&!p.classicMode&&e.overflow),current=uncapped?total:effective,limit=uncapped?current+100:Math.max(effective,cap);
   const scale=e.key==='wisMpRegenIntervalTicks'?10:1,base=e.fn(current)/scale;let next=null;
   for(let add=1;add<=100&&current+add<=limit;add++){const gain=e.fn(current+add)/scale-base;if(Math.abs(gain)>1e-8){next={points:add,at:current+add,gain};break;}}
   return {key:e.key,label:e.label,unit:e.unit,current,base,next};
  });
  return{stat,name:names[stat],natural:nat,total,effective,cap,allocationCap:W.__afkAllocCap?W.__afkAllocCap():60,rows};
 }
 let modal=null,layer=null,previous=null;
 function dismiss(){modal?.remove();modal=null;layer=null;previous?.focus?.({preventScroll:true});}
 function close(){if(layer&&W.AFK_UI)W.AFK_UI.closeLayer(layer);else dismiss();}
 function open(stat){const data=describe(stat);if(!data)return;if(modal)return;previous=document.activeElement;
  modal=document.createElement('div');modal.id='attribute-help';modal.innerHTML='<section role="dialog" aria-modal="true" aria-labelledby="attribute-help-title"><header><h2 id="attribute-help-title">'+esc(data.name)+'\u30fb\u4e0b\u4e00\u500b\u80fd\u529b\u9580\u6abb</h2><button type="button" aria-label="\u95dc\u9589\u5c6c\u6027\u8aaa\u660e">\u95dc\u9589</button></header><div class="attribute-layout"><aside class="attribute-portrait"><img src="assets/ui/interface-v6/attribute-'+stat+'.svg" alt=""><b>'+esc(data.name)+' '+fmt(data.total)+'</b><small>\u89d2\u8272\u80fd\u529b\u30fb\u6210\u9577\u9580\u6abb</small></aside><div class="attribute-help-body"><p>\u57fa\u672c\u503c '+fmt(data.natural)+' \uff0b \u5176\u4ed6\u52a0\u6210 '+fmt(data.total-data.natural)+' \uff1d \u7e3d\u503c '+fmt(data.total)+'</p><p>\u4ee5\u76ee\u524d\u89d2\u8272\u8207\u88dd\u5099\u7684\u5c6c\u6027\u516c\u5f0f\u8a08\u7b97\uff1b\u4ee5\u4e0b\u589e\u76ca\u70ba\u5c6c\u6027\u672c\u8eab\u7684\u57fa\u790e\u52a0\u6210\uff0c\u5957\u88dd\u8207\u6230\u9b25\u500d\u7387\u53e6\u8a08\u3002</p>'+data.rows.map(r=>'<article><b>'+esc(r.label)+'</b><span>'+(r.next?'\u518d\u589e\u52a0 <strong>'+r.next.points+' \u9ede'+esc(data.name)+'</strong>\uff1a'+(r.next.gain>0?'+':'')+fmt(r.next.gain)+esc(r.unit)+'<small>\u5c6c\u6027\u9054 '+fmt(r.next.at)+'\uff1b\u76ee\u524d\u6b64\u9805\u57fa\u790e\u52a0\u6210 '+fmt(r.base)+esc(r.unit)+'</small>':'\u76ee\u524d\u6b64\u9805\u57fa\u790e\u52a0\u6210 '+fmt(r.base)+esc(r.unit)+'<small>\u76ee\u524d\u516c\u5f0f\u8207\u5c6c\u6027\u4e0a\u9650\u5167\uff0c\u6c92\u6709\u66f4\u9ad8\u9580\u6abb\u3002</small>')+'</span></article>').join('')+(data.natural>=data.allocationCap?'<p class="attribute-help-note">\u57fa\u672c\u503c\u5df2\u9054\u914d\u9ede\u4e0a\u9650 '+data.allocationCap+'\u3002\u4ecd\u53ef\u67e5\u770b\u88dd\u5099\u8207\u589e\u76ca\u80fd\u9054\u5230\u7684\u9580\u6abb\u3002</p>':'')+(document.querySelector('#tab-stats.is-respec')?'<p>\u76ee\u524d\u6b63\u5728\u91cd\u65b0\u914d\u9ede\uff1b\u672c\u8aaa\u660e\u986f\u793a\u78ba\u8a8d\u914d\u9ede\u524d\u7684\u89d2\u8272\u6578\u503c\u3002</p>':'')+'<p>\u6bcf\u9805\u300c\u518d\u589e\u52a0\u300d\u90fd\u5f9e\u76ee\u524d\u6578\u503c\u8d77\u7b97\uff0c\u4e0d\u662f\u63a5\u7e8c\u4e0a\u4e00\u5217\u52a0\u9ede\u3002</p></div></div></section>';
  modal.querySelector('button').onclick=close;modal.addEventListener('click',e=>{if(e.target===modal)close();});modal.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();modal.querySelector('button').focus();}if(e.key==='Escape'&&!W.AFK_UI){e.preventDefault();close();}});document.body.append(modal);layer=W.AFK_UI?.openLayer(dismiss);modal.querySelector('button').focus();
 }
 function statOf(el){return Object.keys(names).find(s=>el.classList.contains('ability-primary-'+s));}
 function init(){const tab=document.getElementById('tab-stats');if(!tab)return;tab.querySelectorAll('.ability-primary-control').forEach(el=>{const s=statOf(el);el.tabIndex=0;el.setAttribute('aria-label',names[s]+'\uff0c\u67e5\u770b\u4e0b\u4e00\u500b\u80fd\u529b\u9580\u6abb');el.setAttribute('aria-haspopup','dialog');});
  tab.addEventListener('click',e=>{if(e.target.closest('button,input,select'))return;const el=e.target.closest('.ability-primary-control');if(el)open(statOf(el));});
  tab.addEventListener('keydown',e=>{if(e.target.matches('.ability-primary-control')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open(statOf(e.target));}});
 }
 const style=document.createElement('style');style.textContent='#attribute-help{position:fixed;inset:0;z-index:104000;display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;background:#05070bd9}#attribute-help section{width:500px;max-width:100%;max-height:calc(100dvh - 24px);display:flex;flex-direction:column;background:linear-gradient(140deg,#29313a,#12171e);border:1px solid #a49162;box-shadow:inset 0 0 0 3px #181b21,0 15px 50px #000;color:#d9d7c7}#attribute-help header{display:flex;align-items:center;gap:12px;padding:14px;border-bottom:1px solid #766846;flex:none}#attribute-help h2{font:600 19px Georgia,"PMingLiU",serif;color:#dcc58e;margin:0;flex:1}#attribute-help button{background:#292722;color:#e5d9b4;border:1px solid #9f8c63;padding:9px 14px;cursor:pointer}#attribute-help .attribute-help-body{padding:14px;overflow:auto;overscroll-behavior:contain;min-height:0;font:14px/1.7 "Microsoft JhengHei",sans-serif}#attribute-help p{margin:0 0 12px;color:#b3b5b0}#attribute-help article{border:1px solid #48525d;background:#101a23;padding:12px;margin-bottom:8px}#attribute-help b,#attribute-help span,#attribute-help small{display:block}#attribute-help b{color:#d3bd85}#attribute-help strong{color:#89d9c4}#attribute-help small{color:#9da7ac;font-size:12px}#attribute-help .attribute-help-note{color:#e0bf80}.ability-primary-control[aria-haspopup="dialog"]{cursor:help}.ability-primary-control[aria-haspopup="dialog"]:focus-visible{outline:2px solid #d3bd85;outline-offset:2px}@media(max-width:820px){#attribute-help section{background:linear-gradient(140deg,#263930,#101d18)}#attribute-help article{background:#10251d;border-color:#465e50}}';document.head.append(style);
 W.LineageAttributeHelp={describe,open,close};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})(window);

}catch(e){try{console.error("[pack] merged/attribute-help.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(function(root,factory){
 'use strict';
 if(typeof module==='object'&&module.exports){module.exports=factory;return;}
 if(!root.LineageRecovery)return;
 const idle=()=>new Promise(resolve=>root.requestIdleCallback?root.requestIdleCallback(resolve,{timeout:3000}):setTimeout(resolve,32));
 const checker=factory(root.LineageRecovery,localStorage,idle);
 let timer=0;
 function display(result){
  const bad=result.issues.some(x=>['critical','warning','repairable'].includes(x.severity));
  const title=bad?'\u81ea\u52d5\u6aa2\u67e5\u767c\u73fe\u8cc7\u6599\u6216\u986f\u793a\u8a2d\u5b9a\u554f\u984c\uff0c\u8acb\u958b\u555f\u5b58\u6a94\u8207\u4fee\u5fa9\u67e5\u770b\u3002':'\u81ea\u52d5\u6aa2\u67e5\u5b8c\u6210\uff1b\u53ef\u958b\u555f\u5b58\u6a94\u8207\u4fee\u5fa9\u9032\u884c\u5b8c\u6574\u6aa2\u67e5\u3002';
  ['merge-recovery-entry','merge-recovery-game-entry','lm-recovery'].forEach(id=>{
   const a=document.getElementById(id);if(!a)return;
   a.title=title;a.dataset.saveHealth=bad?'attention':'ok';
   if(id==='lm-recovery'){const label=a.querySelector('span');if(label)label.textContent=bad?'\u6aa2\u67e5':'\u5b58\u6a94';}
   else if(id==='merge-recovery-game-entry')a.textContent=bad?'\u5b58\u6a94\u8207\u4fee\u5fa9 · \u5f85\u6aa2\u67e5':'\u5b58\u6a94\u8207\u4fee\u5fa9';
  });
 }
 async function checkNow(){
  const result=await checker.check();
  if(root.LineageBoot&&root.LineageBoot.events.some(e=>e.type==='resource'))result.issues.push({code:'PROGRAM_RESOURCE',severity:'warning',automatic:false,message:'\u6709\u7a0b\u5f0f\u8cc7\u6e90\u8f09\u5165\u5931\u6557\uff0c\u8acb\u5230\u4fee\u5fa9\u9801\u6aa2\u67e5\u7db2\u8def\u8207\u7a0b\u5f0f\u7248\u672c\u3002'});
  display(result);return result;
 }
 function schedule(delay=60000){if(timer)return;timer=setTimeout(()=>{timer=0;checkNow().catch(()=>{});},delay);}
 const save=root.saveGame;
 if(typeof save==='function')root.saveGame=function(){const result=save.apply(this,arguments);if(result===true)schedule();return result;};
 root.addEventListener('storage',e=>{if(!e.key||checker.accepts(e.key))schedule(3000);});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule(3000);});
 root.LineageSaveHealth=Object.freeze({checkNow,status:checker.status});
 schedule(4000);
})(typeof globalThis!=='undefined'?globalThis:this,function(recovery,store,yieldTask){
 'use strict';
 yieldTask=yieldTask||(()=>Promise.resolve());
 const accepts=key=>/^lineage_idle_save(?:_\d+)?$/.test(key)||['afk_ui_scale','afk_ui_lite','afk_uiscale_v1'].includes(key);
 const playing=key=>typeof state!=='undefined'&&state&&state.running===true&&typeof currentSlot!=='undefined'&&key==='lineage_idle_save_'+currentSlot;
 const cache=new Map();let pending=null,last={checkedAt:null,roles:0,issues:[],readOnly:true};
 async function run(){
  const issues=[];let roles=0,decoded=0,reused=0;
  try{
   const keys=[];for(let i=0;i<store.length;i++){const key=store.key(i);if(key&&accepts(key))keys.push(key);}
   const live=new Set(keys);for(const key of cache.keys())if(!live.has(key))cache.delete(key);
   for(const key of keys){
    if(playing(key))continue;await yieldTask();const raw=store.getItem(key);if(raw===null)continue;
    let entry=cache.get(key);
    if(!entry||entry.raw!==raw){
     const scan=recovery.scan({[key]:raw});entry={raw,roles:scan.roles,issues:scan.issues};
     
     if(store.getItem(key)!==raw){issues.push({code:'CHANGED_DURING_CHECK',severity:'notice',automatic:false});continue;}
     cache.set(key,entry);decoded++;
    }else reused++;
    roles+=entry.roles;issues.push(...entry.issues.map(({code,severity,automatic,key})=>({code,severity,automatic,key})));
   }
  }catch{issues.push({code:'STORAGE_READ',severity:'critical',automatic:false});}
  
  last={checkedAt:new Date().toISOString(),roles,issues,decoded,reused,readOnly:true};return structuredClone(last);
 }
 function check(){if(!pending)pending=run().finally(()=>{pending=null;});return pending;}
 return Object.freeze({check,accepts,status:()=>structuredClone(last)});
});

}catch(e){try{console.error("[pack] merged/save-health.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
