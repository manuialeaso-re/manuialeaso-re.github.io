 
;try{ 
(function(W){
 'use strict';
 const B=W.LineageClassCombat,C=W.LineageClassCore;
 const num=x=>Number(x)||0;
 
 
 const req=W.skillReqLv;
 W.skillReqLv=function(sk,id){if(B.tIs(player,'knight','mage')&&C.valid(player)&&player.classPath.borrowMagic&&sk.reqM!=null&&sk.tier>=1&&sk.tier<=6)return sk.reqM;return req.apply(this,arguments);};
 function heavy(id){const d=DB.items[id];return !!(d&&d.type==='wpn'&&isTwoHandedWpn(d)&&!d.isBow&&!d.ranged&&!d.isArrow);}
 function doubleHeavy(){return B.tIs(player,'knight','warrior')&&C.valid(player);}
 const weapon=W.warriorDualWieldWpnOk,two=W.effTwoHanded,dual=W.dualWieldOffhandOk,off=W.dualWieldOffhandAttack;
 W.warriorDualWieldWpnOk=function(id){return doubleHeavy()?heavy(id):weapon.apply(this,arguments);};
 W.effTwoHanded=function(d,id){if(doubleHeavy()&&heavy(id))return false;return two.apply(this,arguments);};
 W.dualWieldOffhandOk=function(){return doubleHeavy()?heavy(player.eq?.wpn?.id):dual.apply(this,arguments);};
 W.dualWieldOffhandAttack=function(target){
  if(!doubleHeavy())return off.apply(this,arguments);
  if(!target||!W.dualWieldOffhandOk()||!heavy(player.eq?.offwpn?.id)||player.eq.shield||B.absoluteLock(player))return;
  
  
  const inst=player.eq.offwpn,d=DB.items[inst.id],dice=num(target.s==='L'?d.dmgL:d.dmgS)||2;
  const n=((dice+1)/2+num(d.meleeDmg)+num(inst.en))*.65*wpnEnFinalMult(inst);
  B.damage(player,target,n,{id:'class-offhand',name:'\u96d9\u624b\u526f\u6b66\u5668',plan:{channel:'melee'}});
 };
 const tags=W.getWeaponTags;
 W.getWeaponTags=function(id){const original=tags.apply(this,arguments);if(!player)return original;const a=B.state(player),passive=B.passive(player).some(o=>o.key==='weaponStyle');
  const d=DB.items[id],active=a.stance?.family==='weaponStyle'&&a.stance.until>state.ticks/10;
  if(!(active||passive)||!d||d.type!=='wpn'||d.isBow||d.ranged||id!==player.eq?.wpn?.id)return original;
  if(original.includes('\u96d9\u5200')||original.includes('\u92fc\u722a'))return original;
  return original.concat(a.weaponStyle==='claw'?'\u92fc\u722a':'\u96d9\u5200');
 };
 
 
 const pick=W._petPickTarget;if(pick)W._petPickTarget=function(pet){const target=pet?._classTarget&&(mapState.mobs||[]).find(m=>m&&m.uid===pet._classTarget&&!m._dead&&m.curHp>0);return target||pick.apply(this,arguments);};
 const attack=W.playerAttack;if(attack)W.playerAttack=function(){if(B.state(player).casting)return;return attack.apply(this,arguments);};
 const cards=W.AFK_CARD_COMBAT,settle=cards.damage,born=new WeakMap();
 
 function dreamBlock(target){
  if(W.__afkDimRiftOn?.()||!W.__afkDreamHell?.on?.()||!target||target._isAlly||target._allyName||target.race==='\u5efa\u7bc9'||player?.classicMode)return 0;
  const tick=num(state.ticks);if(!born.has(target))born.set(target,tick);
  const elapsed=Math.max(0,tick-born.get(target))/600;
  const gear=AFK_RELIC_RUNTIME.sources(player).reduce((n,s)=>Math.max(n,num(s.def.dimensionBlockSuppression)),0);
  const suppression=B.blockSuppression?B.blockSuppression(target):0;
  return .3*Math.max(target.boss?.7:.5,(target.boss?1:.7)-Math.floor(elapsed)*.05-Math.max(gear,suppression+(W.LineageSherine?.suppression(target)||0))/100);
 }
 function blockRate(target){
  if(!target?._dimRift||!W.__afkDimRiftOn?.())return dreamBlock(target);
  const tick=num(state.ticks);if(!born.has(target))born.set(target,tick);
  const elapsed=Math.max(0,tick-born.get(target))/600;
  
  if(W.__afkGdRiftOn?.()){const g=AFK_RELIC_RUNTIME.sources(player).reduce((n,s)=>Math.max(n,num(s.def.dimensionBlockSuppression)),0),sp=B.blockSuppression?B.blockSuppression(target):0;return Math.max(.6,.8-Math.max(g,sp+(W.LineageSherine?.suppression(target)||0))/100);}
  const gear=AFK_RELIC_RUNTIME.sources(player).reduce((n,s)=>Math.max(n,num(s.def.dimensionBlockSuppression)),0);
  const suppression=B.blockSuppression?B.blockSuppression(target):0;
  return Math.max(target.boss?.7:.5,(target.boss?1:.7)-Math.floor(elapsed)*.05-Math.max(gear,suppression+(W.LineageSherine?.suppression(target)||0))/100);
 }
 cards.damage=function(actor,target,amount,opt){const value=settle.apply(this,arguments);
  if(!actor?.cls||actor===target||!target||!(value>0)||opt?.kind==='true'||opt?.kind==='dot'||opt?.reflection||opt?.redirected)return value;
  const rate=blockRate(target);if(rate>0&&Math.random()<rate)return Math.floor(value*.7);return value;
 };
 W.LineageClassNative={blockRate,doubleHeavy,heavy};
})(window);

}catch(e){try{console.error("[pack] merged/class-native.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
(function(W){
 'use strict';

const __icoCache=new Map();function icoOf(t,s){if(!t||!s)return '';if((s.type==='\u5927\u7d55'||s.type==='\u9f8d\u9b54\u6cd5')&&/_(\d)_(\d)$/.test(s.id)){const q=s.id.match(/_(\d)_(\d)$/);return 'assets/skills-v3/'+t.id+'/'+t.id+'_'+(s.type==='\u5927\u7d55'?'u':'d')+q[1]+q[2]+'.webp';}if(s.icoIdx)return 'assets/skills-v3/'+t.id+'/'+t.id+'_'+String(s.icoIdx).padStart(2,'0')+'.webp';let m=__icoCache.get(t.id);if(!m){m=new Map();let n=0;for(const k of t.skills||[]){const b=String(k.name).replace(/\u30fb(\u555f\u8a93|\u5347\u83ef|\u7d42\u7ae0|\u7834\u9b54|\u7834\u7269)$/,'');if(!m.has(b))m.set(b,++n);}__icoCache.set(t.id,m);}const i=m.get(String(s.name).replace(/\u30fb(\u555f\u8a93|\u5347\u83ef|\u7d42\u7ae0|\u7834\u9b54|\u7834\u7269)$/,''));return i?'assets/skills-v3/'+t.id+'/'+t.id+'_'+String(i).padStart(2,'0')+'.webp':'';}
 const A=W.LineageClasses,C=A.C;let host,tab='route',soulOnly=false,selected='',step=1,focusBefore,layer,timer,skillPanel=null,embedded=false;
 const routesByClass=new Map(Object.keys(C.CLS).map(cls=>[cls,[...C.trees.values()].filter(t=>t.base===cls)]));
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const btn=(text,act,disabled=false)=>'<button type="button" data-class="'+esc(act)+'" '+(disabled?'disabled':'')+'>'+esc(text)+'</button>';
 const h=(s)=>'<p>'+esc(s)+'</p>';
 function refreshCooldowns(){if(host&&!host.isConnected){dismiss();return;}if(!host||tab!=='skills'||document.hidden||!W.LineageClassCombat.cooldown)return;for(const b of host.querySelectorAll('[data-class^="cast:"]')){const id=b.dataset.class.slice(5),s=C.skills.get(id);if(!s)continue;const seconds=Math.ceil(W.LineageClassCombat.cooldown(player,s));const text=seconds?'\u51b7\u537b '+seconds+' \u79d2':'\u65bd\u653e',disabled=!C.canUse(player,id)||seconds>0;if(b.textContent!==text)b.textContent=text;if(b.disabled!==disabled)b.disabled=disabled;}}
 function message(s){if(host)host.querySelector('[role=status]').textContent=s;}
 function open(kind='route',options={}){if(!player?.cls)return;if(host)close();if(host)return;embedded=!!options.container;skillPanel=options.skillPanel||null;soulOnly=kind==='souls';tab=kind;selected=player.classPath?.route||'';if(!host){focusBefore=document.activeElement;host=document.createElement('div');host.id='class-overlay';host.innerHTML='<section role="dialog" aria-modal="true" aria-labelledby="class-title"><header><div><small>OATHS OF ADEN</small><h2 id="class-title">\u8077\u696d\u50b3\u627f</h2></div>'+btn('\u95dc\u9589','close')+'</header><nav></nav><main></main><footer><span role="status" aria-live="polite"></span>'+btn('\u5b58\u6a94\u8207\u4fee\u5fa9','recovery')+'</footer></section>';host.addEventListener('click',click);host.addEventListener('keydown',e=>{if(e.key==='Escape'&&!embedded){e.stopPropagation();close();}if(e.key==='Tab'&&!embedded){const xs=[...host.querySelectorAll('button:not(:disabled),select,input')],first=xs[0],last=xs.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});(options.container||document.body).append(host);host.classList.toggle('class-embedded',embedded);if(!embedded)layer=W.AFK_UI?.openLayer(dismiss);timer=setInterval(refreshCooldowns,500);}render();host.querySelector(embedded?'nav button':'header button').focus();}
 function dismiss(){clearInterval(timer);timer=null;host?.remove();host=null;layer=null;focusBefore?.focus?.();} function close(){if(A.isBusy())return;if(layer&&W.AFK_UI?.closeLayer)W.AFK_UI.closeLayer(layer);else dismiss();}
 function render(){if(!host)return;host.dataset.page=tab;const p=player,v=C.get(p),current=C.tree(p);host.querySelector('#class-title').textContent=soulOnly?'\u624e\u723e\u30fb\u89d2\u8272\u5c01\u9b42':'\u8587\u723e\u5a1c\u30fb\u8077\u696d\u50b3\u627f';if(v&&current&&(tab==='route'||tab==='transfer'))tab=current.requiresFusionTransfer?'transfer':'route';   
host.querySelector('nav').innerHTML=(soulOnly?[['souls','\u516b\u683c\u9b42\u9b44']]:[...(skillPanel?[['enhance','\u6280\u80fd\u5f37\u5316']]:[]),...(v&&current?[current.requiresFusionTransfer?['transfer','\u8077\u696d\u8f49\u8077']:['route','\u8077\u696d\u9032\u5316']]:[['route','\u8077\u696d\u9032\u5316'],['transfer','\u8077\u696d\u8f49\u8077']])]).map(([id,n])=>btn(n,'tab:'+id)).join('');host.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.class==='tab:'+(tab==='skills'?(C.trees.get(selected)?.requiresFusionTransfer?'transfer':'route'):tab)?'page':'false'));if(tab==='enhance'&&skillPanel){host.querySelector('main').replaceChildren(skillPanel);return;}skillPanel?.remove();let html='<div class="class-summary"><span>'+esc(C.CLS[p.cls])+'</span><strong>'+esc(current?.name||'\u5c1a\u672a\u9078\u5b9a\u65b0\u7248\u6d41\u6d3e')+'</strong><span>'+(v?'\u7b2c '+v.stage+' \u6bb5':'\u672a\u9032\u5316')+'</span></div>';
  if(tab==='route'||tab==='transfer'){
   html+=h(tab==='transfer'?'\u878d\u5408\u5176\u4ed6\u8077\u696d\u7684\u529b\u91cf\uff0c\u958b\u555f\u5c08\u5c6c\u9f8d\u8a9e\u7d55\u6280\u3002\u4e09\u500b\u968e\u6bb5\u5747\u6d88\u8017\u6240\u9078\u5916\u8077\u4e8c\u8f49 Lv200 \u9b42\u9b44\u3002\u8def\u7dda\u8207\u5404\u6bb5\u5927\u7d55\u6c38\u4e45\u56fa\u5b9a\u3002':'\u5f37\u5316\u672c\u8077\u7279\u8272\uff0c\u9078\u64c7\u4e00\u689d\u672c\u8077\u9032\u5316\u6d41\u6d3e\u3002\u4e09\u6bb5\u4f9d\u5e8f\u6d88\u8017\u540c\u8077\u696d\u96f6\u8f49\u3001\u4e00\u8f49\u3001\u4e8c\u8f49 Lv100 \u9b42\u9b44\u3002\u8def\u7dda\u8207\u5404\u6bb5\u5927\u7d55\u6c38\u4e45\u56fa\u5b9a\u3002');
   const routes=v&&current?[current]:(routesByClass.get(p.cls)||[]).filter(t=>!!t.requiresFusionTransfer===(tab==='transfer'));if(!routes.some(t=>t.id===selected))selected=routes[0]?.id||'';html+='<div class="class-route-layout'+(v&&current?' class-route-fixed':'')+'"><div class="class-routes" aria-label="\u9078\u64c7\u8077\u696d\u6d41\u6d3e">'+routes.map((t,i)=>'<button type="button" data-class="route:'+t.id+'" class="'+(selected===t.id?'selected':'')+'" aria-pressed="'+(selected===t.id)+'"><i class="class-route-seal" aria-hidden="true">'+['\u2160','\u2161','\u2162','\u2163','\u2164','\u2165','\u2166'][i]+'</i><small>'+esc(t.requiresFusionTransfer?'\u878d\u5408\u30fb'+t.partner:t.category)+'</small><strong>'+esc(t.name)+'</strong><span>'+esc(t.theme)+'</span></button>').join('')+'</div>';
   const t=C.trees.get(selected);if(t){html+='<article class="class-detail"><h3>'+esc(t.name)+'</h3>'+h(t.lore)+(t.tradeoff?h('\u53d6\u6368\uff1a'+t.tradeoff):'');html+='<div class="class-stages">'+[1,2,3].map(n=>{const r=C.requirement(t,n);return '<div><b>\u7b2c '+n+' \u6bb5</b>'+h(C.CLS[r.cls]+' · '+r.rebirth+' \u8f49 · Lv'+r.level+' \u4ee5\u4e0a')+'<small>'+["\u4e94\u7a2e\u6cd5\u8853 · \u5927\u7d55\u4e09\u9078\u4e00","\u518d\u4e94\u7a2e\u6cd5\u8853 · \u5927\u7d55\u4e09\u9078\u4e00 · \u968a\u4f0d\u5149\u74b0","\u518d\u4e94\u7a2e\u6cd5\u8853 · \u5927\u7d55\u4e09\u9078\u4e00 · \u968a\u4f0d\u5149\u74b0"][n-1]+(t.requiresFusionTransfer?' · \u4e09\u7a2e\u9f8d\u8a9e\u7d55\u6280':'')+'</small></div>';}).join('')+'</div>';
    const next=(v?.stage||0)+1,legacy=!v&&p.afkEvo?.stage>0;
    if(legacy){html+=h('\u820a\u5236 '+(W.__afkEvolve?.S[p.afkEvo.school]?.n||p.afkEvo.school)+' \u7b2c '+p.afkEvo.stage+' \u6bb5\u53ef\u514d\u8cbb\u63db\u5165\u4e00\u6b21\u65b0\u7248\u672c\u8077\u8def\u7dda\u3002\u820a\u5236\u6548\u679c\u5728\u78ba\u8a8d\u8f49\u63db\u524d\u4fdd\u7559\uff1b\u878d\u5408\u8f49\u8077\u4ecd\u9700\u8981\u5916\u8077\u9b42\u9b44\u3002')+btn('\u514d\u8cbb\u63db\u5165\u6b64\u672c\u8077\u6d41\u6d3e','convert:'+t.id,t.requiresFusionTransfer);}
    else if(v&&v.route!==t.id)html+=h('\u76ee\u524d\u6d41\u6d3e\u5df2\u6c38\u4e45\u56fa\u5b9a\uff0c\u6b64\u8655\u50c5\u4f9b\u67e5\u770b\u5176\u4ed6\u8def\u7dda\u3002');
    else if(next>3)html+=h('\u5df2\u5b8c\u6210\u4e09\u6bb5\u8077\u696d\u50b3\u627f\u3002');
    else {const why=C.recipientGate(p,next),souls=A.vault().souls.filter(s=>C.eligible(p,t,next,s));html+='<div class="class-commit"><h4>\u7b2c '+next+' \u6bb5\u6c38\u4e45\u9078\u64c7</h4><label>\u6d88\u8017\u9b42\u9b44<select id="class-soul"><option value="">\u8acb\u9078\u64c7\u7b26\u5408\u689d\u4ef6\u7684\u9b42\u9b44</option>'+souls.map(s=>'<option value="'+esc(s.id)+'">'+esc(s.name+' · '+C.CLS[s.cls]+' '+s.rebirth+'\u8f49 Lv'+s.level)+'</option>').join('')+'</select></label><label>\u6c38\u4e45\u5927\u7d55<select id="class-ultimate"><option value="">\u672c\u6bb5\u4e09\u9078\u4e00</option>'+t.skills.filter(s=>s.type==='\u5927\u7d55'&&s.stage===next).map(s=>'<option value="'+s.id+'">'+esc(s.name)+'</option>').join('')+'</select></label>'+(next===1&&t.skills.some(s=>s.breachMode)?'<label>\u7b2c\u4e00\u6bb5\u7834\u9664<select id="class-breach"><option value="">\u4e8c\u9078\u4e00\uff08\u7b2c\u4e8c\u6bb5\u8d77\u53e6\u4e00\u62db\u4e5f\u6703\u5b78\u6703\uff09</option><option value="phys">\u7834\u9664\u7269\u7406\u514d\u75ab</option><option value="magic">\u7834\u9664\u9b54\u6cd5\u514d\u75ab</option></select></label>':'')+h(why||(!souls.length?'\u6c92\u6709\u7b26\u5408\u689d\u4ef6\u7684\u9b42\u9b44\u3002\u8acb\u627e\u624e\u723e\u88fd\u4f5c\u9b42\u9b44\u3002':'\u78ba\u8a8d\u5f8c\u6d88\u8017\u4e00\u9846\u9b42\u9b44\uff0c\u8207\u8077\u696d\u6bb5\u6578\u4e00\u4f75\u4fdd\u5b58\u3002'))+btn('\u78ba\u8a8d\u7b2c '+next+' \u6bb5','advance:'+t.id,!!why||!souls.length)+'</div>';}
    html+=btn('\u67e5\u770b\u6b64\u6d41\u6d3e\u5168\u90e8\u6280\u80fd','inspect:'+t.id)+'</article>';
   }
   html+='</div>';
  }else if(tab==='skills'){
   const t=C.trees.get(selected)||current;if(!t)html+=h('\u8acb\u5148\u5728\u9032\u5316\u9801\u9078\u4e00\u689d\u6d41\u6d3e\uff0c\u5373\u53ef\u9810\u89bd\u5168\u90e8\u4e09\u6bb5\u6280\u80fd\u3002');else{html+=btn('\u8fd4\u56de\u6d41\u6d3e','tab:'+(t.requiresFusionTransfer?'transfer':'route'))+'<div class="class-stage-tabs">'+[1,2,3].map(n=>btn('\u7b2c '+n+' \u6bb5','stage:'+n).replace('<button ','<button aria-current="'+(n===step?'page':'false')+'" ')).join('')+'</div><h3>'+esc(t.name)+'</h3>'+h('\u88ab\u52d5\u53ea\u4f5c\u7528\u65bc\u81ea\u5df1\uff1b\u4e8c\u3001\u4e09\u6bb5\u5149\u74b0\u6db5\u84cb\u968a\u53cb\u3001\u5bf5\u7269\u3001\u53ec\u559a\u7269\u8207\u5b88\u885b\u3002\u6700\u591a\u9078\u516b\u62db\u81ea\u52d5\u8f2a\u66ff\uff0c\u6240\u6709\u5927\u7d55\u5171\u7528\u51b7\u537b\uff1b\u9f8d\u8a9e\u7d55\u6280\u6309\u540c\u4e00\u6b04\u5171\u7528\u51b7\u537b\u3002');html+='<p>\u6280\u80fd\u57fa\u6e96\u50b7\u5bb3\uff1a '+Math.floor(W.LineageClassCombat.baseline(p))+'\u3002\u6307\u5b9a\u652f\u63f4\u81ea\u52d5\u512a\u5148\u6700\u4f4e\u751f\u547d\u968a\u54e1\u3002</p><div class="class-skill-list">'+t.skills.filter(s=>s.stage===step).map(s=>{const cost=W.LineageClassCombat.cost(p,s),enabled=C.canUse(p,s.id),chosen=v?.ultimates?.[s.stage]===s.id,unpicked=v?.route===t.id&&s.stage<=v.stage&&s.type==='\u5927\u7d55'&&!v.ultimates[s.stage],freeRe=v?.route===t.id&&s.type==='\u5927\u7d55'&&v.ultimates?.[s.stage]&&v.ultimates[s.stage]!==s.id&&!(v.ultReselect||{})[s.stage];const ico=icoOf(t,s);return '<article class="class-skill '+(enabled?'available':'locked')+'">'+(ico?'<img class="class-skill-ico" src="'+ico+'" alt="" loading="lazy" onerror="this.remove()">':'')+'<div><small>'+esc(s.type==='\u9f8d\u9b54\u6cd5'?'\u9f8d\u8a9e\u7d55\u6280':s.type)+(s.number?' · '+s.number:'')+'</small><h4>'+esc(s.name)+(chosen?' · \u5df2\u9078\u5b9a':'')+'</h4></div><p>'+esc(C.description(s))+'</p><p class="class-cost">'+esc(s.type==='\u88ab\u52d5'?'\u500b\u4eba\u88ab\u52d5\u30fb\u81ea\u52d5\u751f\u6548':s.type==='\u5149\u74b0'?'\u555f\u7528\u6d88\u8017 3% MP\uff1b\u6bcf 5 \u79d2\u7dad\u6301 1% MP'+(s.plan.blood?'\uff0f1% HP':''):'MP '+cost.mp+' · HP '+cost.hp+' · \u51b7\u537b '+s.plan.cd+' \u79d2')+'</p><div class="class-controls">'+(unpicked?btn('\u6c38\u4e45\u9078\u5b9a\u6b64\u5927\u7d55','choose:'+s.id):freeRe?btn('\u514d\u8cbb\u91cd\u9078\u6210\u9019\u62db\uff08\u53ea\u6709\u4e00\u6b21\uff09','choose:'+s.id):s.type==='\u88ab\u52d5'?h(enabled?'\u5e38\u99d0\u751f\u6548':'\u5c1a\u672a\u89e3\u9396'):s.type==='\u5149\u74b0'?btn((v?.auras||[]).includes(s.id)?'\u505c\u7528\u5149\u74b0':'\u555f\u7528\u5149\u74b0','aura:'+s.id,!enabled):(s.plan.ops.some(o=>o.kind==='stance'&&o.family==='weaponStyle')?btn('\u96d9\u5200\u59ff\u614b','dual:'+s.id,!enabled)+btn('\u92fc\u722a\u59ff\u614b','claw:'+s.id,!enabled):btn('\u65bd\u653e','cast:'+s.id,!enabled))+btn((v?.auto||[]).includes(s.id)?'\u79fb\u51fa\u81ea\u52d5':'\u52a0\u5165\u81ea\u52d5','auto:'+s.id,!enabled))+'</div></article>';}).join('')+'</div>';}
  }else{
   const vlt=A.vault();html+=h('\u624e\u723e\u5c07\u53e6\u4e00\u683c\u89d2\u8272\u5c01\u5b58\u6210\u9b42\u9b44\uff0c\u9a30\u51fa\u5b58\u6a94\u683c\u3002\u89d2\u8272\u88dd\u5099\u4e0d\u6703\u8907\u88fd\u5230\u73fe\u5f79\u89d2\u8272\uff1b\u88fd\u4f5c\u524d\u6703\u4fdd\u5b58\u53ef\u56de\u8b80\u7684\u5b8c\u6574\u5099\u4efd\u3002\u9b42\u9b44\u7c3f\u70ba\u5168\u89d2\u8272\u5171\u7528\uff0c\u63db\u88dd\u7f6e\u8acb\u4f7f\u7528\u300c\u5b58\u6a94\u8207\u4fee\u5fa9\u300d\u7684\u5b8c\u6574\u5099\u4efd\uff0c\u55ae\u89d2\u8272\u532f\u51fa\u4e0d\u5305\u542b\u9b42\u9b44\u7c3f\u3002')+'<div class="class-souls">'+[0,1,2,3,4,5,6,7].map(i=>{const s=vlt.souls[i];return '<article><small>\u9b42\u9b44 '+(i+1)+'</small><h3>'+(s?esc(s.name):'\u7a7a\u4f4d')+'</h3>'+h(s?C.CLS[s.cls]+' · '+s.rebirth+'\u8f49 · Lv'+s.level:'\u53ef\u5bb9\u7d0d\u4e00\u500b\u89d2\u8272\u9b42\u9b44')+(s?btn('\u89e3\u9664\u9b42\u9b44','release:'+s.id):'')+'</article>';}).join('')+'</div><h3>\u53ef\u5c01\u5b58\u7684\u89d2\u8272</h3><div class="class-donors">'+A.candidates().map(s=>'<article><div><b>'+esc(s.name)+'</b><small>'+esc(C.CLS[s.cls]+' · '+s.rebirth+'\u8f49 · Lv'+s.level+' · \u5b58\u6a94 '+s.slot)+'</small></div>'+btn(s.sealed?'\u5df2\u5c01\u5b58\u904e':s.employed?'\u50f1\u7528\u4e2d':'\u5c01\u5b58\u6210\u9b42\u9b44','seal:'+s.slot,s.sealed||s.employed||vlt.souls.length>=8)+'</article>').join('')+'</div>'+h('\u6bcf\u9846\u9b42\u9b44\u53ea\u80fd\u4f7f\u7528\u4e00\u6b21\uff0c\u6d88\u8017\u5f8c\u7121\u6cd5\u518d\u6b21\u4f7f\u7528\u3002\u4e0d\u8981\u7684\u9b42\u9b44\u53ef\u4ee5\u300c\u89e3\u9664\u9b42\u9b44\u300d\u9a30\u51fa\u4f4d\u7f6e\uff1a\u89e3\u9664\u5f8c\u9b42\u9b44\u76f4\u63a5\u522a\u9664\uff0c\u539f\u672c\u7684\u89d2\u8272\u5b58\u6a94\u4e0d\u6703\u6062\u5fa9\u3002');
  }
  const body=host.querySelector('main'),top=body.scrollTop,focus=document.activeElement?.dataset?.class;body.innerHTML=html;body.scrollTop=top;refreshCooldowns();if(focus){const b=[...host.querySelectorAll('[data-class]')].find(b=>b.dataset.class===focus);if(b&&!b.disabled)b.focus({preventScroll:true});}
 }
 async function confirmText(title,text,expected){if(W.AFK_UI?.confirm)return new Promise(resolve=>W.AFK_UI.confirm({title,message:text,requireText:expected,onOk:()=>resolve(true),onCancel:()=>resolve(false),onDismiss:()=>resolve(false)}));if(!window.confirm(text))return false;return window.prompt(title+'\n\u8acb\u8f38\u5165\u300c'+expected+'\u300d\u78ba\u8a8d\u6c38\u4e45\u8b8a\u66f4\u3002')===expected;}
 async function click(e){const b=e.target.closest('[data-class]');if(!b||b.disabled)return;const [cmd,...rest]=b.dataset.class.split(':'),arg=rest.join(':');try{
  if(cmd==='close'){close();return;}if(cmd==='recovery'){if(W.LineageClassPreview){message('\u9810\u89bd\u4e0d\u8b80\u5beb\u5b58\u6a94\uff0c\u8acb\u5f9e\u6b63\u5f0f\u904a\u6232\u958b\u555f\u4fee\u5fa9\u5de5\u5177\u3002');return;}W.LineageBoot.goRecovery();return;}
  if(cmd==='tab'){tab=arg;render();host.querySelector('main').scrollTop=0;return;}if(cmd==='route'){if(selected===arg)return;selected=arg;render();host.querySelector('.class-detail')?.scrollIntoView({block:'nearest'});return;}if(cmd==='stage'){step=Number(arg);render();return;}if(cmd==='inspect'){selected=arg;step=1;tab='skills';render();return;}
  if(cmd==='cast'||cmd==='dual'||cmd==='claw'){const r=W.LineageClassCombat.cast(arg,null,cmd==='cast'?null:{style:cmd});message(r.ok?'\u5df2\u65bd\u653e '+C.skills.get(arg).name:r.reason);return;}
  if(cmd==='release'){const s=A.vault().souls.find(x=>x.id===arg)
if(!s||!await confirmText('\u89e3\u9664\u9b42\u9b44','\u89e3\u9664\u300c'+s.name+'\u300d\u7684\u9b42\u9b44\u3002\u9b42\u9b44\u6703\u76f4\u63a5\u522a\u9664\uff0c\u539f\u672c\u7684\u89d2\u8272\u5b58\u6a94\u4e0d\u6703\u6062\u5fa9\uff0c\u4e5f\u4e0d\u80fd\u518d\u5c01\u4e00\u6b21\u3002',s.name))return
b.disabled=true
await A.release(s.id)
}
  if(cmd==='seal'){const s=A.candidates().find(x=>x.slot===Number(arg));if(!s||!await confirmText('\u6c38\u4e45\u5c01\u9b42','\u5c01\u5b58\u300c'+s.name+'\u300d\u4e26\u79fb\u9664\u7b2c '+s.slot+' \u683c\u89d2\u8272\uff1b\u4e0d\u8907\u88fd\u88dd\u5099\uff0c\u9b42\u9b44\u53ef\u4f9b\u9032\u5316\u4f7f\u7528\u3002',s.name))return;b.disabled=true;await A.seal(s.slot);}
  if(cmd==='advance'){const soul=host.querySelector('#class-soul').value,u=host.querySelector('#class-ultimate').value;if(!soul||!u)throw Error('\u8acb\u540c\u6642\u9078\u64c7\u9b42\u9b44\u8207\u6c38\u4e45\u5927\u7d55');const br=host.querySelector('#class-breach')?.value||'';if(host.querySelector('#class-breach')&&!br)throw Error('\u8acb\u9078\u64c7\u7b2c\u4e00\u6bb5\u8981\u5b78\u7684\u7834\u9664\uff08\u7269\u7406\u6216\u9b54\u6cd5\uff09');if(!await confirmText('\u8077\u696d\u6c38\u4e45\u9032\u968e','\u6d88\u8017\u6240\u9078\u9b42\u9b44\uff0c\u6c38\u4e45\u9078\u64c7 '+C.trees.get(arg).name+'\uff0f'+C.skills.get(u).name+(br?'\uff0f'+(br==='magic'?'\u7834\u9664\u9b54\u6cd5\u514d\u75ab':'\u7834\u9664\u7269\u7406\u514d\u75ab'):'')+'\u3002',player.name))return;b.disabled=true;await A.advance(arg,soul,u,br);}
  if(cmd==='convert'){if(!await confirmText('\u820a\u5236\u4e00\u6b21\u514d\u8cbb\u8f49\u63db','\u63db\u5165 '+C.trees.get(arg).name+'\uff0c\u4fdd\u7559\u6bb5\u6578\u4e26\u505c\u7528\u820a\u6d41\u6d3e\u6548\u679c\uff0c\u4e4b\u5f8c\u4e0d\u53ef\u8fd4\u56de\u6216\u66f4\u63db\u3002',player.name))return;b.disabled=true;await A.convert(arg);selected=arg;}
  if(cmd==='choose'){if(!await confirmText('\u6c38\u4e45\u5927\u7d55','\u672c\u6bb5\u5927\u7d55\u6c38\u4e45\u9078\u70ba '+C.skills.get(arg).name+'\u3002',player.name))return;await A.choose(arg);}
  if(cmd==='auto'||cmd==='aura'){await A.configure(arg,cmd);}
  render();message('\u5df2\u4fdd\u5b58\u4e26\u56de\u8b80\u78ba\u8a8d\u3002');
 }catch(err){message(err.message);b.disabled=false;try{if(err&&err.message)W.alert(err.message);}catch(e){}}}
 function mount(){document.querySelector('#class-launch')?.remove();}
 const npc=W.interactNPC;W.interactNPC=function(id){if(host&&embedded)dismiss();const r=npc.apply(this,arguments);if(id==='npc_afk_skillup'||id==='npc_afk_zal'){document.querySelector('#aev')?.remove();const container=document.querySelector('#interaction-content');if(container){if(id==='npc_afk_skillup'){const panel=document.createElement('div');while(container.firstChild)panel.append(container.firstChild);open('enhance',{container,skillPanel:panel});}}}return r;};
 
 function inheritedSpells(p){
  if(!p||W.__afkHybridOff)return [];
  const learned=new Set(p.skills||[]);
  return [...new Set(W.LineageHybrid?.legacy(p)||[])].filter(id=>learned.has(id)&&DB.skills[id]);
 }
 
 const ST2={ac:'AC',mr:'\u9b54\u9632',dr:'\u50b7\u5bb3\u6e1b\u514d',er:'\u8ff4\u907f',str:'\u529b\u91cf',dex:'\u654f\u6377',con:'\u9ad4\u8cea',int:'\u667a\u529b',wis:'\u7cbe\u795e',cha:'\u9b45\u529b',extraDmg:'\u984d\u5916\u50b7\u5bb3',extraHit:'\u984d\u5916\u547d\u4e2d',magicDmg:'\u9b54\u6cd5\u50b7\u5bb3',extraMp:'\u984d\u5916MP',mpR:'MP\u6062\u5fa9',hpR:'HP\u6062\u5fa9',meleeHit:'\u8fd1\u8ddd\u547d\u4e2d',rangedHit:'\u9060\u8ddd\u547d\u4e2d',meleeDmg:'\u8fd1\u8ddd\u50b7\u5bb3',rangedDmg:'\u9060\u8ddd\u50b7\u5bb3',resFire:'\u706b\u5c6c\u6027\u6297\u6027',resWater:'\u6c34\u5c6c\u6027\u6297\u6027',resEarth:'\u5730\u5c6c\u6027\u6297\u6027',resWind:'\u98a8\u5c6c\u6027\u6297\u6027'}
 function inheritDesc(sk){if(typeof sk.desc==='string'&&sk.desc)return sk.desc;if(typeof sk.d==='string'&&sk.d)return sk.d;const out=[];if(sk.d&&typeof sk.d==='object')for(const k in sk.d){const v=Number(sk.d[k]);if(v)out.push((ST2[k]||k)+(v>0?'+':'')+v)}if(!out.length&&sk.msg)out.push(String(sk.msg).replace(/\u3002$/,''));if(sk.dur)out.push('\u6301\u7e8c '+sk.dur+' \u79d2');return out.join('\u3001')}
 function inheritedRows(p){
  const ids=inheritedSpells(p);
  if(!ids.length)return '';
  return '<section class="class-tabskills"><h4>\u6d41\u6d3e\u50b3\u6388\u7684\u6cd5\u8853</h4><div class="class-tabroute">\u6d41\u6d3e\u50b3\u6388\u7684\u6cd5\u8853<small>\u9ede\u6280\u80fd\u770b\u5b8c\u6574\u8aaa\u660e</small></div>'+ids.map(id=>{
    const sk=DB.skills[id],need=skillReqLv(sk,id),ready=need!=null&&p.lv>=need;
    const control=sk.type==='manual'&&ready?'<button type="button" data-inherited-cast="'+esc(id)+'">\u65bd\u653e</button>':'';
    const status=!ready?'\u9700\u8981 Lv.'+need:sk.type==='manual'?'\u5df2\u7fd2\u5f97':'\u5df2\u7fd2\u5f97 · \u4f9d\u6280\u80fd\u8a2d\u5b9a\u767c\u52d5';
    return '<div class="class-tabskill" data-tip-skill="'+esc(id)+'"><img src="'+esc(getIconUrl(sk,true))+'" alt=""><div class="class-tabskill-body"><b>'+esc(sk.n)+'</b><small>'+esc(status)+'</small><p>'+esc(inheritDesc(sk))+'</p></div><div class="class-tabskill-ctl">'+control+'</div></div>';
  }).join('')+'</section>';
 }
 function tabSkillsHtml(mode){
  const p=player,inherit=mode==='inherit',v=C.get(p),t=C.tree(p);
  const inherited=inherit?inheritedRows(p):'';
  const matches=s=>(s.type==='\u5927\u7d55'||s.type==='\u9f8d\u9b54\u6cd5')===inherit;
  const textRows=(name,rows)=>'<section class="class-tabskills"><h4>'+esc(name)+'</h4>'+rows.map(row=>'<p>'+esc(row)+'</p>').join('')+'</section>';
  const awake=W.__afkAwakenExt?.evo(p);
  if(!t&&awake)return inherited+textRows(awake.route.n,awake.route.s.slice(0,awake.stage).map((s,i)=>'\u7b2c '+(i+1)+' \u6bb5\u30fb'+(inherit?'\u81ea\u52d5\u65bd\u653e\u30fb'+s.u:'\u5e38\u99d0\u30fb'+s.p)));
  const legacy=W.__afkEvolve?.schoolOf(p);
  if(!t&&legacy&&!inherit)return textRows(legacy.n,legacy.st.slice(0,W.__afkEvolve.stageOf(p)).map((s,i)=>'\u7b2c '+(i+1)+' \u6bb5\u30fb'+s.t));
  if(!v||!t)return inherited||textRows(inherit?'\u50b3\u627f\u6280\u80fd':'\u6d41\u6d3e\u6280\u80fd',[inherit?'\u5c1a\u672a\u7fd2\u5f97\u50b3\u627f\u6280\u80fd\u3002':'\u5c1a\u672a\u7fd2\u5f97\u6d41\u6d3e\u6280\u80fd\u3002']);
  const list=t.skills.filter(s=>matches(s)&&s.stage<=v.stage&&C.canUse(p,s.id));
  if(!list.length)return inherited||textRows(t.name,[inherit?'\u6b64\u6bb5\u5c1a\u672a\u9078\u5b9a\u50b3\u627f\u5927\u7d55\u3002':'\u6b64\u6bb5\u5c1a\u7121\u5df2\u7fd2\u5f97\u7684\u6d41\u6d3e\u6280\u80fd\u3002']);
  
  const ORD={'\u5149\u74b0':0,'\u88ab\u52d5':1,'\u6cd5\u8853':2,'\u5927\u7d55':3,'\u9f8d\u9b54\u6cd5':4},short=s=>{const pre=t.name+'\u30fb';return s.name.indexOf(pre)===0&&s.name.length>pre.length?s.name.slice(pre.length):s.name}
  const sorted=list.slice().sort((a,b)=>(a.stage-b.stage)||((ORD[a.type]??9)-(ORD[b.type]??9)))
  return inherited+'<section class="class-tabskills"><h4>'+esc(t.name)+' · \u7b2c '+v.stage+' \u6bb5\u6280\u80fd</h4><div class="class-tabroute">'+esc(t.name)+'<small>\u7b2c '+v.stage+' \u6bb5 · \u9ede\u6280\u80fd\u770b\u5b8c\u6574\u8aaa\u660e</small></div>'+sorted.map((s,i)=>{const gap=(i===0||sorted[i-1].stage!==s.stage)?'<div class="class-tabstage">\u7b2c '+s.stage+' \u6bb5</div>':'';const cost=W.LineageClassCombat.cost(p,s),ico=icoOf(t,s),dual=s.plan.ops.some(o=>o.kind==='stance'&&o.family==='weaponStyle')
   const b=(text,act)=>'<button type="button" data-cls-act="'+esc(act)+'">'+esc(text)+'</button>'
   const ctl=s.type==='\u88ab\u52d5'?'<span class="class-tabskills-note">\u5e38\u99d0\u751f\u6548</span>':s.type==='\u5149\u74b0'?b((v.auras||[]).includes(s.id)?'\u505c\u7528\u5149\u74b0':'\u555f\u7528\u5149\u74b0','aura:'+s.id):(dual?b('\u96d9\u5200\u59ff\u614b','dual:'+s.id)+b('\u92fc\u722a\u59ff\u614b','claw:'+s.id):b('\u65bd\u653e','cast:'+s.id))+b((v.auto||[]).includes(s.id)?'\u79fb\u51fa\u81ea\u52d5':'\u52a0\u5165\u81ea\u52d5','auto:'+s.id)
   return gap+'<div class="class-tabskill'+(openRows.has(s.id)?' open':'')+'" data-cls-row="'+esc(s.id)+'">'+(ico?'<img src="'+ico+'" alt="" loading="lazy" onerror="this.remove()">':'')+'<div class="class-tabskill-body"><b>'+esc(short(s))+'</b><small><span class="class-tabtype t-'+esc(s.type)+'">'+esc(s.type)+'</span>'+esc((s.type==='\u88ab\u52d5'?'':s.type==='\u5149\u74b0'?' · \u555f\u7528 3% MP\uff0c\u6bcf 5 \u79d2 1% MP':' · MP '+cost.mp+(cost.hp?' · HP '+cost.hp:'')+' · \u51b7\u537b '+s.plan.cd+' \u79d2'))+'</small><p>'+esc(C.description(s))+'</p></div><div class="class-tabskill-ctl">'+ctl+'</div></div>'}).join('')+'</section>'}
 
 
 const tipBox=()=>{let t=document.getElementById('class-tabskill-tip');if(!t){t=document.createElement('div');t.id='class-tabskill-tip';document.body.appendChild(t)}return t}
 const tipHide=()=>{const t=document.getElementById('class-tabskill-tip');if(t)t.style.display='none'}
 function tipShow(row){const t=tipBox();if(row.dataset.tipName!==undefined)t.innerHTML='<b>'+esc(row.dataset.tipName)+'</b><small>'+esc(row.dataset.tipMeta)+'</small><p>'+esc(row.dataset.tipDesc)+'</p>';else{const b=row.querySelector('.class-tabskill-body');if(!b)return;t.innerHTML='<b>'+b.querySelector('b').innerHTML+'</b><small>'+b.querySelector('small').innerHTML+'</small><p>'+b.querySelector('p').innerHTML+'</p>'}t.style.display='block'
  const r=row.getBoundingClientRect(),w=Math.min(320,innerWidth-16);t.style.width=w+'px';const h=t.offsetHeight;let x,y=r.top;if(r.right+8+w<=innerWidth-8)x=r.right+8;else if(r.left-w-8>=8)x=r.left-w-8;else{x=Math.max(8,Math.min(innerWidth-w-8,r.left));y=r.bottom+4;if(y+h>innerHeight-8)y=r.top-h-4}y=Math.max(8,Math.min(y,innerHeight-h-8));t.style.left=x+'px';t.style.top=y+'px'}
 const autoIds=()=>{const p=player,v=p&&C.get(p),t=p&&C.tree(p);if(!v||!t)return null;return {p,t,ids:(v.auto||[]).filter(id=>t.skills.some(s=>s.id===id)&&C.canUse(p,id))}}
 const slotHtml=(o,i,hb)=>{const id=o.ids[i],s=id&&C.skills.get(id),key=hb?'<span class="hb-key">\u6d41'+(i+1)+'</span>':'';if(!s)return '<div class="'+(hb?'hb-slot hb-cls ':'')+'cab-slot empty">'+key+'</div>';const ico=icoOf(o.t,s),cost=W.LineageClassCombat.cost(o.p,s)
  return '<div class="'+(hb?'hb-slot hb-cls ':'')+'cab-slot" data-auto-id="'+esc(id)+'" data-tip-name="'+esc(s.name)+'" data-tip-meta="'+esc(s.type+' · MP '+cost.mp+(cost.hp?' · HP '+cost.hp:'')+' · \u51b7\u537b '+s.plan.cd+' \u79d2')+'" data-tip-desc="'+esc(C.description(s))+'">'+key+(ico?'<img src="'+ico+'" alt="" draggable="false" onerror="this.remove()">':'<span class="cab-txt">'+esc(s.shortName||'')+'</span>')+'<i class="cab-cd"></i><em class="cab-left"></em><button type="button" data-auto-rm="'+esc(id)+'" aria-label="\u79fb\u51fa\u81ea\u52d5" title="\u79fb\u51fa\u81ea\u52d5">×</button></div>'}
 
 function hotbarPages(){const o=autoIds();if(!o)return null;const pg=[0,1].map(k=>[0,1,2,3].map(i=>slotHtml(o,k*4+i,true)).join(''));const names=[0,1].map(k=>[0,1,2,3].map(i=>{const s=C.skills.get(o.ids[k*4+i]);return s?(s.shortName||String(s.name).replace(/^.*?\u30fb/,'')):''}));return {pages:pg,names}}
 let slotsBound=false
 function bindSlots(){if(slotsBound)return;slotsBound=true;let noClick=0,lp=null
  const inScope=el=>el&&el.closest('#class-autobar,#afk-hotbar')
  document.addEventListener('click',async ev=>{const rm=ev.target.closest('[data-auto-rm]'),slot=ev.target.closest('[data-auto-id]');if(!inScope(rm||slot))return;ev.preventDefault();ev.stopPropagation();if(Date.now()<noClick)return;tipHide()
   if(rm){rm.disabled=true;try{await A.configure(rm.dataset.autoRm,'auto');autoBar.sig='';autoBar();tabSkills();try{W.renderTabs&&W.renderTabs()}catch(e){}}catch(e){rm.disabled=false;try{W.alert(e.message)}catch(x){}}return}
   const r=W.LineageClassCombat.cast(slot.dataset.autoId,null,null);if(!r.ok&&r.reason)try{logSys('<span class="text-amber-300">'+esc(r.reason)+'</span>')}catch(e){}autoTick()},true)
  document.addEventListener('mouseover',ev=>{if(ev.pointerType==='touch')return;const s=ev.target.closest('[data-auto-id]');if(s&&inScope(s)&&!ev.target.closest('button'))tipShow(s);else if(ev.target.closest&&ev.target.closest('#class-autobar,#afk-hotbar .hb-cls-page'))tipHide()})
  document.addEventListener('mouseout',ev=>{const s=ev.target.closest&&ev.target.closest('[data-auto-id]');if(s&&inScope(s)&&!(ev.relatedTarget&&s.contains(ev.relatedTarget)))tipHide()})
  document.addEventListener('touchstart',ev=>{const s=ev.target.closest('[data-auto-id]');if(!s||!inScope(s)||ev.target.closest('button'))return;lp=setTimeout(()=>{lp=null;noClick=Date.now()+600;tipShow(s);setTimeout(tipHide,3000)},500)},{passive:true})
  ;['touchend','touchmove','touchcancel'].forEach(k=>document.addEventListener(k,()=>{if(lp){clearTimeout(lp);lp=null}},{passive:true}))}
 
 function autoBar(){bindSlots();const o=autoIds();let bar=document.getElementById('class-autobar');const hb=document.getElementById('afk-hotbar'),onHb=!!(hb&&hb.style.display!=='none'&&hb.parentElement)
  if(!o||onHb){if(bar)bar.remove();autoBar.sig=''}else{
   if(!bar){bar=document.createElement('section');bar.id='class-autobar'}const win=document.querySelector('#tab-skill .classic-skill-window');if(win&&bar.previousElementSibling!==win)win.insertAdjacentElement('afterend',bar)
   const sig=o.ids.join(',')+'|'+o.t.id;if(autoBar.sig!==sig||!bar.firstChild){autoBar.sig=sig;bar.innerHTML='<div class="cab-head">\u81ea\u52d5\u65bd\u653e <small>'+o.ids.length+'/8</small></div><div class="cab-row">'+[0,1,2,3,4,5,6,7].map(i=>slotHtml(o,i,false)).join('')+'</div>'}}
  autoTick()
  if(!autoBar.timer)autoBar.timer=setInterval(()=>{try{if(!player||!C.get(player))return;autoBar()}catch(e){}},500)}   
 function autoTick(){
  if(!player)return;
  for(const id of ['class-autobar','afk-hotbar']){
   const bar=document.getElementById(id);
   if(!bar)continue;
   for(const slot of bar.querySelectorAll('[data-auto-id]')){
    const skill=C.skills.get(slot.dataset.autoId);if(!skill)continue;
    const left=W.LineageClassCombat?.cooldown(player,skill)||0;
    const total=left>0?Math.max(Number(slot.dataset.tot)||0,left,skill.plan.cd||0):0;
    
    const height=(total>0?Math.min(1,left/total):0).toFixed(3),seconds=left>0?String(Math.ceil(left)):'';
    if(slot._tot!==total){slot._tot=total;slot.dataset.tot=total;}
    const cd=slot.querySelector('.cab-cd'),label=slot.querySelector('.cab-left');
    if(cd&&cd._h!==height){cd.style.transform='scaleY('+height+')';cd._h=height;}
    if(label&&label.textContent!==seconds)label.textContent=seconds;
    if(slot.classList.contains('cooling')!==(left>0))slot.classList.toggle('cooling',left>0);
   }
  }
 }
 const openRows=new Set()   
 let clsY=0   
 let clsMode=''   
 function tabSkills(){
  
  
  if(autoBar.timer && W.GiranPanels && document.body.classList.contains('giran-running') && document.body.dataset.giranPane!=='skills')return;
  try{autoBar()}catch(e){}try{const host=document.getElementById('tab-skill');if(!host)return;const win=host.querySelector('.classic-skill-window'),modes=win&&win.querySelector('.classic-skill-mode');if(!win||!modes)return
  if(!host.dataset.clsTip){host.dataset.clsTip='1'   
   const hide=tipHide,show=tipShow
   host.addEventListener('mouseover',ev=>{if(ev.pointerType==='touch')return;const row=ev.target.closest('.class-tabmode .class-tabskill');if(row&&!row.dataset.clsRow&&!ev.target.closest('button'))show(row);else if(!row)hide()})
   host.addEventListener('mouseleave',hide);host.addEventListener('scroll',hide,true)
   host.addEventListener('click',ev=>{const row=ev.target.closest('.class-tabmode .class-tabskill');hide();if(!row||ev.target.closest('button'))return;const id=row.dataset.clsRow;if(!id)return show(row);const on=!row.classList.contains('open');row.classList.toggle('open',on);if(on)openRows.add(id);else openRows.delete(id)})
   document.addEventListener('click',ev=>{if(!host.contains(ev.target))hide()},true)}
  if(!modes.querySelector('[data-cls-mode]')){
   for(const [mode,name] of [['school','\u6d41\u6d3e'],['inherit','\u50b3\u627f']]){const b=document.createElement('button');b.type='button';b.dataset.clsMode=mode;b.textContent=name;modes.appendChild(b);}
   modes.addEventListener('click',ev=>{const x=ev.target.closest('button');if(!x)return;if(x.dataset.clsMode){ev.preventDefault();ev.stopPropagation();if(clsMode!==x.dataset.clsMode)clsY=0;clsMode=x.dataset.clsMode;tabSkills();return;}clsMode='';},true);}
  for(const b of modes.querySelectorAll('[data-cls-mode]'))b.classList.toggle('active',b.dataset.clsMode===clsMode);
  if(clsMode)modes.querySelectorAll('button:not([data-cls-mode])').forEach(x=>x.classList.remove('active'));
  win.classList.toggle('class-tabmode',!!clsMode);{const g0=win.querySelector('.classic-skill-grid-scroll');if(g0&&!clsMode&&g0.dataset.clsFit){g0.style.maxHeight='';delete g0.dataset.clsFit}}if(!clsMode)return
  const html=tabSkillsHtml(clsMode),head=win.querySelector('.classic-skill-heading');if(head)head.textContent=clsMode==='inherit'?'\u50b3\u627f\u6280\u80fd':'\u6d41\u6d3e\u6280\u80fd'
  const grid=win.querySelector('.classic-skill-grid-scroll');if(grid){grid.removeAttribute('onscroll');const mine=!!grid.querySelector(':scope>.class-tabskills'),y=mine?grid.scrollTop:(clsY||0);if(!mine||grid.dataset.clsHtml!==html){grid.innerHTML=html;grid.dataset.clsHtml=html}grid.scrollTop=y;if(!grid.dataset.clsY){grid.dataset.clsY='1';grid.addEventListener('scroll',()=>{if(win.classList.contains('class-tabmode'))clsY=grid.scrollTop},{passive:true})}}    
   
  if(grid){const fit=()=>{try{const nav=document.getElementById('lm-nav'),r=grid.getBoundingClientRect();if(!r.height)return;const nr=nav&&getComputedStyle(nav).display!=='none'?nav.getBoundingClientRect():null,bottom=nr&&nr.height>0&&nr.top<innerHeight?nr.top:innerHeight;const h=Math.floor(bottom-r.top-8);if(h>=120&&r.bottom>bottom-4){grid.style.maxHeight=h+'px';grid.dataset.clsFit='1'}}catch(e){}};fit();requestAnimationFrame(fit);if(!W.__clsFitBound){W.__clsFitBound=1;let lw=innerWidth;W.addEventListener('resize',()=>{if(innerWidth===lw)return;lw=innerWidth;const g=document.querySelector('.classic-skill-window.class-tabmode .classic-skill-grid-scroll');if(g){g.style.maxHeight='';tabSkills()}})}    }
  if(!host.dataset.clsBound){host.dataset.clsBound='1';host.addEventListener('click',async ev=>{const legacy=ev.target.closest('[data-inherited-cast]');if(legacy){manualCast(legacy.dataset.inheritedCast);return;}const el=ev.target.closest('[data-cls-act]');if(!el)return;ev.preventDefault();ev.stopPropagation()
   const [cmd,id]=String(el.dataset.clsAct).split(/:(.*)/);try{if(cmd==='cast'||cmd==='dual'||cmd==='claw'){const r=W.LineageClassCombat.cast(id,null,cmd==='cast'?null:{style:cmd});if(!r.ok&&r.reason)try{logSys('<span class="text-amber-300">'+esc(r.reason)+'</span>')}catch(e){}return}
    el.disabled=true;await A.configure(id,cmd==='aura'?'aura':'auto');tabSkills()}catch(e){el.disabled=false;try{W.alert(e.message)}catch(x){}}})}}catch(e){console.warn('[class-ui] \u6280\u80fd\u5206\u9801',e)}}
 if(typeof W.renderTabs==='function'){const oRT=W.renderTabs;W.renderTabs=function(){const r=oRT.apply(this,arguments);tabSkills();return r};try{(0,eval)('renderTabs = window.renderTabs')}catch(e){}}
 W.LineageClassUI={open,close,render,mount,tabSkills,hotbarPages,inheritedSpells};W.addEventListener('load',mount);mount();
})(window);


}catch(e){try{console.error("[pack] merged/class-ui.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
