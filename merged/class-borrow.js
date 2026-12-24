'use strict';




(function(W){
 const ERR=e=>{try{const l=W.__afkCoreErr||(W.__afkCoreErr=[]);if(l.length<50)l.push('class-borrow.js: '+String(e&&e.stack||e).slice(0,300));}catch(x){}};
 const CC=W.LineageClassCombat;if(!CC||!CC.__cores||CC.__borrow)return;
 const K=CC.__cores,P=K.state,N=v=>Number(v)||0;
 const T=K.T,API=K.API,live=K.live,hp=K.hp,mhp=K.mhp,B=K.B;
 const ptn=()=>{try{const t=K.tree();return t&&t.requiresFusionTransfer?t.partnerKey||'':'';}catch(e){return '';}};
 const on=()=>K.on&&!!player&&!!player.classPath&&!!ptn();
 const NAME={knight:'\u5b88\u8b77\u5370',royal:'\u96c6\u706b\u4ee4',elf:'\u7cbe\u9748\u5925\u4f34',mage:'\u5143\u7d20\u5171\u9cf4',dark:'\u80cc\u523a',warrior:'\u8840\u6012',dragon:'\u5f31\u9ede',illusion:'\u66ff\u8eab'};
 
 const S={linkUntil:0,last:{},hits:0,guard:0,guardAt:0,guardArmed:false,guardHit:false,mark:null,markUntil:0,markAt:0,
  spiritAt:0,spiritHits:0,els:new Set(),noEle:0,dHits:0,rage:0,rageUntil:0,weak:new WeakMap(),decoyAt:0,decoy:false,comboAt:-99,backAt:-99,stepReady:false,stepAt:0};
 const L=()=>(T()<S.linkUntil?1.5:1)*(W.__afkShrReso&&W.__afkShrReso.borrowMul?W.__afkShrReso.borrowMul():1)*(W.__afkRaBorrow?W.__afkRaBorrow():1);
 function link(why){S.linkUntil=T()+4;K.log('\u9023\u52d5\uff1a'+why+' \u2192 '+NAME[ptn()]+' ×1.5\uff084 \u79d2\uff09');try{combo();}catch(e){ERR(e);}}
 
 function armed(k){const t=target();switch(k){case 'knight':return S.guardArmed;case 'royal':return !!S.mark&&T()<S.markUntil;case 'elf':return true;case 'mage':return S.els.size>=2;
  case 'dark':return S.stepReady||T()-S.backAt<=2;case 'warrior':return T()<S.rageUntil||S.rage>=50;case 'dragon':return !!t&&(S.weak.get(t)||0)>=2;case 'illusion':return !!S.decoy;}return false;}
 function combo(){const k=ptn(),now=T();const cd=20-(()=>{try{const f=(W.__afkCoreHooks||{}).comboCdr;return Number(typeof f==='function'?f():f)||0;}catch(e){return 0;}})();if(!k||now-S.comboAt<cd||!armed(k))return;const t=target();S.comboAt=now;S.busy=1;
  try{switch(k){
   case 'knight':if(t)K.stun(t,1);S.guard=0;S.guardArmed=true;break;
   case 'royal':S.markUntil+=5;if(now<S.rageUntil)S.rageUntil+=5;if(now<P.orderUntil)P.orderUntil+=5;if(now<P.rageUntil)P.rageUntil+=5;if(now<P.burstUntil)P.burstUntil+=5;break;
   case 'elf':if(t)for(let i=0;i<3;i++)K.hit(t,B()*.25*1.5,'magic');break;
   case 'mage':for(const m of K.mobs())K.hit(m,B(),'magic');break;
   case 'dark':if(t)for(let i=0;i<3;i++)K.hit(t,B()*1.25,'physical');break;
   case 'warrior':S.rage=Math.min(100,S.rage+30);break;
   case 'dragon':if(t){K.hit(t,B()*1.4,'physical');S.weak.set(t,0);}break;
   case 'illusion':S.decoy=2;if(K.cls()==='illusion')K.cloneAdd();break;}}catch(e){}S.busy=0;
  K.log('\u96d9\u6838\u5171\u632f\uff1a'+({knight:'\u76fe\u64ca',royal:'\u738b\u547d',elf:'\u7cbe\u9748\u9023\u5c04',mage:'\u5143\u7d20\u8ffd\u7206',dark:'\u5f71\u8972',warrior:'\u6012\u706b',dragon:'\u65b7\u9c57',illusion:'\u96d9\u751f'})[k]);}
 function watchBase(){
  const b=K.cls(),now=T(),last=S.last;
  const sig={knight:P.stack,royal:P.orderAt,mage:P.burstUntil,dark:P.lastBack&&P.lastBack.at,warrior:P.rageUntil,dragon:P.harvestAt,illusion:P.cloneAt}[b];
  if(b==='knight'){if(last.v>=3&&sig===0)link('\u53cd\u64ca\u5370\u6eff\u5c64');}
  else if(b!=='elf'&&sig!=null&&last.v!=null&&sig!==last.v&&(b!=='warrior'||sig>now))link({royal:'\u4e0b\u865f\u4ee4',mage:'\u5143\u7d20\u7206\u767c',dark:'\u80cc\u523a',warrior:'\u72c2\u6012',dragon:'\u6536\u5272',illusion:'\u653e\u51fa\u5206\u8eab'}[b]||'\u8077\u696d\u5e95');
  last.v=sig;
 }
 const target=()=>{try{const t=mapState.mobs[mapState.targetIdx];return live(t)?t:null;}catch(e){return null;}};
 const lowest=()=>K.team().filter(live).filter(x=>!x.skId&&!x.form).sort((a,b)=>hp(a)/mhp(a)-hp(b)/mhp(b))[0];
 
 function tick(){
  if(!on()||player.dead)return;const k=ptn(),now=T();
  
  if(S.partner!==k){const was=S.partner;S.partner=k;if(was!==undefined){Object.assign(S,{linkUntil:0,last:{},hits:0,guard:0,guardAt:0,guardArmed:false,guardHit:false,mark:null,markUntil:0,spiritHits:0,noEle:0,dHits:0,rage:0,rageUntil:0,decoy:false,stepReady:false,stepAt:0});S.els.clear();S.weak=new WeakMap();}}
  watchBase();
  if(k==='royal'){if(now-S.markAt>=15){const t=target();if(t){S.markAt=now;S.mark=t;S.markUntil=now+6;K.log('\u96c6\u706b\u4ee4\uff1a\u6a19\u8a18 '+(t.n||'\u76ee\u6a19'));}}
   if(S.mark&&now<S.markUntil&&live(S.mark))K.addVuln(S.mark,'borrow-royal',.15*L(),1);}
  if(k==='elf'&&now-S.spiritAt>=1.5){const t=target();if(t){S.spiritAt=now;S.busy=1;const a=API();try{if(a)a.damage(t,B()*.25*L(),{actor:player,type:'magic',source:'class-core'});}catch(e){}S.busy=0;}}
  if(k==='illusion'&&!S.decoy&&now-S.decoyAt>=20){S.decoyAt=now;S.decoy=true;K.log('\u66ff\u8eab\uff1a\u6e96\u5099\u597d\u4e86');}
  if(k==='dark'&&!S.stepReady&&now-S.stepAt>=15)S.stepReady=true;
  if(k==='warrior'&&S.rage>=100&&now>=S.rageUntil){S.rage=0;S.rageUntil=now+6;K.log('\u8840\u6012\uff1a\u72c2\u6012 6 \u79d2');}
 }
 setInterval(()=>{try{tick();}catch(e){ERR(e);}},500);
 
 function outgoing(c){
  const t=c.target;if(S.busy||c.actor!==player||!t||!(c.damage>0))return;const k=ptn(),now=T();let m=1;
  if(k==='knight'&&S.guardHit){S.guardHit=false;m*=1+.4*L();}
  if(k==='dark'){let back=false;if(S.stepReady){S.stepReady=false;S.stepAt=now;back=true;}else if(K.freeMode()){const r=K.cells(player,t);if(r&&r.d<=2){const DIRS=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];const h=N(r.q.heading),[bx,by]=DIRS[h]||[0,1];back=(r.p.x-r.q.x)*bx+(r.p.y-r.q.y)*by<0;}}else{S.dHits++;back=S.dHits%4===0;}
   if(back){S.backAt=now;m*=(1+.25*L())*K.critBoost(c,30*L());}}
  const rg=k==='warrior'&&now<S.rageUntil&&!K.chaining&&Math.random()<.2*L();
  if(k==='dragon'&&c.skillId){const w=S.weak.get(t)||0;if(w>=3){m*=1+.4*L();S.weak.set(t,0);}}
  c.damage*=m;
  if(rg)K.chain(player,t,c.damage);
 }
 
 function incoming(c){
  const v=c.actor;if(!K.isTeam(v)||!(c.damage>0))return;const k=ptn();
  if(k==='knight'&&S.guardArmed&&v===lowest()&&v!==player){S.guardArmed=false;S.guardHit=true;c.damage*=1-Math.min(.9,.5*L());K.log('\u5b88\u8b77\u5370\uff1a\u66ff\u968a\u53cb\u64cb\u4e0b\u4e00\u534a');}
  if(k==='illusion'&&S.decoy&&v===lowest()){S.decoy=typeof S.decoy==='number'&&S.decoy>1?S.decoy-1:false;c.damage=0;const a=API();try{if(a){const st=v.statuses||{};const bad=Object.keys(st).find(x=>st[x]>0&&/poison|burn|scald|bleed|stun|freeze|silence|slow|weaken|disease|blind|curse|magicseal/.test(x));if(bad&&a.removeStatus)a.removeStatus(v,bad);a.shield(v,mhp(v)*.05*L(),{source:'class-core',owner:player});}}catch(e){}K.log('\u66ff\u8eab\uff1a\u64cb\u4e0b\u4e00\u64ca');return;}
  if(v===player){if(k==='elf')c.damage*=.95;if(k==='warrior'&&T()<S.rageUntil)c.damage*=.9;}
 }
 
 function hurtAfter(c){
  if(c.actor!==player||!(N(c.actualDamage)>0)||c.origin==='reflection')return;const k=ptn(),now=T();
  if(k==='knight'&&now-S.guardAt>=1){S.guardAt=now;S.guard=Math.min(3,S.guard+1);if(S.guard>=3){S.guard=0;S.guardArmed=true;}}
  if(k==='warrior')S.rage=Math.min(100,S.rage+1);
 }
 
 const ELS=['fire','water','wind','earth'];
 function afterHit(c){
  const t=c.target;if(S.busy||c.actor!==player||!t||!(c.actualDamage>0)||c.source==='class-core')return;const k=ptn(),b=K.cls();
  S.hits++;if(b==='elf'&&S.hits%10===0)link('\u9023\u7e8c\u547d\u4e2d');
  if(k==='elf'&&++S.spiritHits%5===0){S.busy=1;const a=API();try{if(a)a.damage(t,B()*.25*L(),{actor:player,type:'magic',source:'class-core'});}catch(e){}S.busy=0;}
  if(k==='warrior')S.rage=Math.min(100,S.rage+2);
  if(k==='dragon')S.weak.set(t,Math.min(3,(S.weak.get(t)||0)+1));
  if(k==='mage'){const e=c.element;if(ELS.indexOf(e)>=0)S.els.add(e);else if(++S.noEle>=6){S.noEle=0;const miss=ELS.find(x=>!S.els.has(x));if(miss)S.els.add(miss);}
   if(S.els.size>=4){S.els.clear();S.busy=1;for(const m of K.mobs()){try{CC.damage(player,m,B()*1.8*L(),{id:'class-core',name:'\u5143\u7d20\u7206\u767c',plan:{channel:'magic'}},{kind:'magic'});}catch(e){}}S.busy=0;K.log('\u5143\u7d20\u5171\u9cf4\uff1a\u7206\u767c');}}
 }
 
 function beforeCast(c){
  if(ptn()!=='warrior'||c.actor!==player)return;const need=N(c.mpCost);if(need>0&&N(player.mp)<need&&hp(player)>mhp(player)*.2){c.mpCost=0;const a=API();if(a)a.payHp(player,mhp(player)*.03);}
 }
 try{const a=API();if(a&&a.payHp&&!a.payHp.__borrow){const o=a.payHp;a.payHp=function(who){const r=o.apply(this,arguments);try{if(who===player&&on()&&ptn()==='warrior')S.rage=Math.min(100,S.rage+10);}catch(e){}return r;};a.payHp.__borrow=1;}}catch(e){}
 const orig=CC.event;
 CC.event=function(name,c){
  if(!on()||!c)return orig.apply(this,arguments);
  if(name==='beforeHurt'){const before=N(c.damage);const r=orig.apply(this,arguments);try{if(!c.__brw){c.__brw=1;incoming(c);}}catch(e){ERR(e);}return r;}
  if(name==='afterHurt'){const r=orig.apply(this,arguments);try{if(!c.__brwAfter){c.__brwAfter=1;hurtAfter(c);}}catch(e){ERR(e);}return r;}
  if(name==='beforeCast'){try{beforeCast(c);}catch(e){ERR(e);}return orig.apply(this,arguments);}
  const r=orig.apply(this,arguments);
  try{if((name==='beforeHit'||name==='beforeSkill')&&!c.__brw){c.__brw=1;outgoing(c);}else if(name==='directHit')afterHit(c);}catch(e){ERR(e);}
  return r;
 };
 CC.__borrow={state:S,partner:ptn,NAME,link:()=>T()<S.linkUntil};
})(window);
