'use strict';





(function(W){
 const ERR=e=>{try{const l=W.__afkCoreErr||(W.__afkCoreErr=[]);if(l.length<50)l.push('class-v2.js: '+String(e&&e.stack||e).slice(0,300));}catch(x){}};
 const CC=W.LineageClassCombat,C=W.LineageClassCore,D=W.LineageClassCatalog;if(!CC||!CC.__cores||!C||!D||CC.__v2)return;
 const K=CC.__cores,P=K.state,BR=CC.__borrow||null,S=BR?BR.state:{weak:new WeakMap(),els:new Set()};
 const N=v=>Number(v)||0,T=K.T,live=K.live,hp=K.hp,mhp=K.mhp,API=K.API;
 const isBoss=m=>!!(m&&(m.boss||m.isBoss||m.rank==='boss'));
 const tree=()=>{try{return K.tree();}catch(e){return null;}};
 const base=()=>{try{return K.cls();}catch(e){return '';}};
 const ptn=()=>{try{const t=tree();return t&&t.requiresFusionTransfer?t.partnerKey||'':'';}catch(e){return '';}};
 const on=()=>{try{return K.on&&typeof player!=='undefined'&&!!player&&!!player.classPath&&!player.classicMode;}catch(e){return false;}};
 const ELS=['fire','water','wind','earth'];
 const log=m=>{try{K.log(m);}catch(e){}};
 const ens=()=>K.mobs();
 const mainT=()=>K.curTarget();
 const comps=()=>{try{return K.comps();}catch(e){return [];}};
 const guards=()=>{try{return (player.guardsV2||[]).filter(live);}catch(e){return [];}};
 const pets=()=>{try{const a=API();return a?(a.pets(player)||[]).filter(live):[];}catch(e){return [];}};
 const team=()=>K.team().filter(live);
 const B=()=>K.B();
 const hasPet=()=>{try{return pets().length>0;}catch(e){return false;}};
 
 const FRESH=()=>({gale:0,galeUntil:0,pois:new WeakMap(),poisList:new Set(),flags:new WeakMap(),win:{},dflag:null,hits10:0,spiritSeen:new WeakSet(),lastHitAt:0,ultAt:-99,auraBoost:0,cnt:{},once:{}});
 let V=FRESH(),lastRoute=null;
 function sync(){const r=player&&player.classPath&&player.classPath.route||'';if(r!==lastRoute){const was=lastRoute;lastRoute=r;if(was!=null)V=FRESH();}}
 const now=()=>T();
 const win=(k,sec,data)=>{V.win[k]=Object.assign({until:now()+sec},data||{});return V.win[k];};
 const inWin=k=>{const w=V.win[k];return !!(w&&w.until>now());};
 const wv=k=>inWin(k)?V.win[k]:null;
 
 const R={
  
  oath:()=>base()==='knight'?N(P.stack):0,
  addOath(n){if(base()!=='knight')return;P.stack=Math.min(3,N(P.stack)+n);},
  
  boath:()=>ptn()==='knight'?(S.guardArmed?3:N(S.guard)):0,
  addBoath(n){if(ptn()!=='knight')return;let g=N(S.guard)+n;if(g>=3){S.guard=0;S.guardArmed=true;emit('boathFull');}else S.guard=g;},
  
  rage:()=>base()==='warrior'?N(P.rage):ptn()==='warrior'?N(S.rage):0,
  addRage(n){if(base()==='warrior')P.rage=Math.min(100,N(P.rage)+n);else if(ptn()==='warrior')S.rage=Math.min(100,N(S.rage)+n);},
  raging:()=>base()==='warrior'?now()<N(P.rageUntil):ptn()==='warrior'?now()<N(S.rageUntil):false,
  fullRage(){R.addRage(100);},
  
  flagOn:()=>base()==='royal'&&!!P.order&&now()<N(P.orderUntil),
  
  isFlag:t=>!!t&&((S.mark===t&&now()<N(S.markUntil))||N(V.flags.get(t))>now()),
  plant(t,sec){if(!live(t))return;const ext=inWin('cloneFlagExt')&&R.clones()>0?5:0;V.flags.set(t,Math.max(N(V.flags.get(t)),now()+sec+ext));},
  
  spirit:()=>ptn()==='elf'||base()==='elf',
  
  decoys:()=>ptn()==='illusion'?(S.decoy===true?1:N(S.decoy)):0,
  addDecoy(){if(ptn()!=='illusion')return;S.decoy=Math.min(3,R.decoys()+1);},
  clones:()=>base()==='illusion'?(P.cl||[]).length:0,
  addClone(){if(base()==='illusion')try{K.cloneAdd();}catch(e){}},
  doubles:()=>R.decoys()+R.clones(),
  
  wheel:()=>ptn()==='mage'?S.els.size:0,
  addWheel(n,el){if(ptn()!=='mage')return;for(let i=0;i<n;i++){const e=el&&!S.els.has(el)?el:ELS.find(x=>!S.els.has(x));if(e)S.els.add(e);if(S.els.size>=4){wheelBurst();break;}}},
  nextWheel:()=>ELS.find(x=>!S.els.has(x))||'fire',
  eles:()=>base()==='mage'?(P.elements?P.elements.size:0):0,
  addEle(n,t){if(base()!=='mage')return;for(let i=0;i<n;i++){const e=ELS.find(x=>!P.elements.has(x));if(!e)break;try{K.addEle(e,t||mainT());}catch(x){}}},
  
  weakL:t=>ptn()==='dragon'&&t?N(S.weak.get(t)):0,
  addWeakL(t,n){if(ptn()!=='dragon'||!live(t))return;const w=Math.min(3,N(S.weak.get(t))+n);S.weak.set(t,w);if(w>=3)emit('weakFull',{t});},
  clearWeakL(t){if(t)S.weak.set(t,0);},
  weakB:t=>base()==='dragon'&&t?N(K.ms(t).weak):0,
  addWeakB(t,n){if(base()!=='dragon'||!live(t))return;const s=K.ms(t);s.weak=Math.min(5,N(s.weak)+n);},
  clearWeakB(t){if(t)K.ms(t).weak=0;},
  weak:t=>R.weakL(t)+R.weakB(t),
  addWeak(t,n){R.addWeakL(t,n);R.addWeakB(t,n);},
  
  gale:()=>now()<V.galeUntil?V.gale:0,
  addGale(n){V.gale=Math.min(3,R.gale()+n);V.galeUntil=now()+10;},
 };
 
 const PSK={id:'class-v2-poison',name:'\u6bd2',plan:{channel:'magic'}};
 const pz=t=>{const z=t&&V.pois.get(t);return z&&z.until>now()?z:null;};
 const poison=t=>{const z=pz(t);return z?z.n:0;};
 function addPoison(t,n,sec){if(!live(t)||!(n>0)||t.immPoison||t.poisonImmune)return;let z=pz(t);if(!z){z={n:0,until:0,next:now()+1};V.pois.set(t,z);V.poisList.add(t);}z.n=Math.min(10,z.n+n);z.until=Math.max(z.until,now()+(sec||8));emit('poisonAdd',{t});}
 function poisonPerSec(t,z){let m=1;if(inWin('dflagPoison')&&inDFlag(player))m+=N(V.win.dflagPoison.v);if(R.weakL(t)>0&&V.hookPoisonWeak)m+=.2;return B()*.06*z.n*m;}
 function poisonLeft(t){const z=pz(t);if(!z)return 0;return poisonPerSec(t,z)*Math.max(0,z.until-now());}
 function settlePoison(t,mult){const n=poisonLeft(t)*(mult||1);V.pois.delete(t);if(n>0)try{CC.damage(player,t,Math.min(n,B()*40),PSK,{kind:'magic',dot:true,poison:true});}catch(e){}return n;}
 function settleAll(t,mult){let n=settlePoison(t,mult);try{const a=CC.state(player);const left=(a.dots||[]).filter(x=>x.target===t&&x.until>now());let d=0;for(const x of left)d+=x.damage*Math.max(0,x.until-now());a.dots=(a.dots||[]).filter(x=>!left.includes(x));if(d>0)CC.damage(player,t,Math.min(d*(mult||1),B()*40),PSK,{kind:'magic',dot:true});n+=d;}catch(e){}return n;}
 function poisonTick(){for(const t of Array.from(V.poisList)){const z=V.pois.get(t);if(!z||!live(t)||z.until<=now()){V.poisList.delete(t);if(z&&!live(t))V.pois.delete(t);continue;}
  if(z.next<=now()){z.next=now()+1;try{CC.damage(player,t,poisonPerSec(t,z),PSK,{kind:'magic',dot:true,poison:true});}catch(e){}}}}
 
 const SK=id=>C.skills.get(id);
 function dmg(t,amount,kind,s,attacker){if(!live(t)||!(amount>0))return 0;try{return N(CC.damage(player,t,amount,s||{id:'class-v2',name:'\u9f8d\u9b54\u6cd5',plan:{channel:kind||'magic'}},{kind:kind||'magic',attacker}));}catch(e){return 0;}}
 function status(t,kind,sec,str){const a=API();if(!a||!live(t))return false;try{return a.status(t,kind,sec,str)!==false;}catch(e){return false;}}
 function slowT(t,pct,sec){sec=sec||8;if(isBoss(t))sec/=2;status(t,'slow',sec,pct*100);status(t,'moveSlow',sec,pct);}
 function aspdT(t,pct,sec){status(t,'attackSlow',sec||8,pct);}
 function atkT(t,pct,sec){status(t,'physicalDamageDown',sec||8,pct);status(t,'magicDamageDown',sec||8,pct);}
 function hard(t,kind,sec){if(isBoss(t)){slowT(t,.3,sec);return;}status(t,kind,sec);}
 function buff(x,key,val,sec,src){try{const st=CC.state(x);st.buffs['v2:'+(src||key)+':'+key]={key,value:val,until:now()+sec};}catch(e){}}
 function shieldTo(x,amount,sec){const a=API();if(!a||!live(x)||!(amount>0))return;try{a.shield(x,amount,{source:'class:v2',owner:player,duration:sec||10});}catch(e){}}
 function healTo(x,amount){if(live(x)&&amount>0)try{K.heal(x,amount);}catch(e){}}
 function mpTo(x,ratio){if(x&&N(x.mmp)>0)x.mp=Math.min(x.mmp,N(x.mp)+Math.floor(x.mmp*ratio));}
 function dispel(t){try{const bs=W.AFK_RELIC_RUNTIME.state(t,'_buffs');const k=Object.keys(bs).find(k=>bs[k].until>now());if(k){delete bs[k];return true;}}catch(e){}try{const b=t.buffs||{};const k=Object.keys(b).find(k=>N(b[k])>0);if(k){b[k]=0;return true;}}catch(e){}return false;}
 function taunt(t,sec){if(!live(t)||isBoss(t)||typeof ironGuardTaunt!=='function')return;try{ironGuardTaunt(t,player);if(t._ironGuardTaunt)t._ironGuardTaunt.until=state.ticks+sec*10;}catch(e){}}
 function nearOf(t,n){try{return K.others(t,n);}catch(e){return [];}}
 function front2(){const l=ens();return K.freeMode()?l:l.slice(0,2);}
 
 const zone=mode=>{try{return K.zone?K.zone(mode):ens();}catch(e){return ens();}};
 const burstHits=()=>(P.burstHit||ens()).filter(live);
 const chMode=ch=>ch==='melee'?'basic':ch==='ranged'?'ranged':'magic';
 function cleanseTeam(n){const kinds=['stun','freeze','stone','sleep','paralyze','paralysis','bind','fear','confuse','silence','magicseal'];for(const x of team()){const z=x.statuses||x.st||{};let k=0;for(const s of kinds)if(N(z[s])>0&&k<n){z[s]=0;k++;}}}
 
 const backMult=()=>base()==='dark'?.4:.25;
 function markBack(t){if(base()==='dark')P.lastBack={t,at:now(),crit:false};if(ptn()==='dark')S.backAt=now();emit('back',{t});}
 
 function wheelBurst(){V.selfBurst=1;S.els.clear();const hl=K.dense?K.dense():ens();V.wheelHit=hl;for(const m of hl)dmg(m,B()*1.8,'magic',{id:'class-core',name:'\u5143\u7d20\u7206\u767c',plan:{channel:'magic'}});log('\u5143\u7d20\u5171\u9cf4\uff1a\u7206\u767c');emit('wheelBurst');}
 
 function inDFlag(x){const f=V.dflag;if(!f||f.until<=now())return false;if(!K.freeMode()||!f.at)return true;const q=K.pt(x);if(!q)return true;return Math.max(Math.abs(q.x-f.at.x),Math.abs(q.y-f.at.y))<=4;}
 
 function knock(t){try{if(!live(t)||isBoss(t))return false;const G=W.GiranCombat,f=G&&G.field;if(!f||!f.point||!f.terrain)return false;const a=f.point(t),me=f.point(player);if(!a||!me||a.step)return false;
  const dx=Math.sign(a.x-me.x),dy=Math.sign(a.y-me.y);if(!dx&&!dy)return false;const dirs=W.GiranGeometry&&W.GiranGeometry.directions;if(!dirs)return false;const h=dirs.findIndex(([x,y])=>x===dx&&y===dy);if(h<0)return false;
  const w=f.terrain.world;if(!w||!w.canStep||!w.canStep(a.x,a.y,h,(x,y)=>f.board.occupied(a,x,y)))return false;
  a.path=[];a.step=[a.x+dx,a.y+dy];a.progress=0;a.goalX=a.step[0];a.goalY=a.step[1];return true;}catch(e){ERR(e);return false;}}
 
 W.__afkMoveAttack=who=>{try{return who===player&&on()&&inWin('moveAttack');}catch(e){return false;}};
 
 const HOOKS={};
 function hook(ev,f){(HOOKS[ev]||(HOOKS[ev]=[])).push(f);}
 function onEv(ev,c){const l=HOOKS[ev];if(!l)return;for(const f of l)try{f(c||{});}catch(e){ERR(e);}}
 W.__afkV2={R,V:()=>V,poison,addPoison,onEv,inWin,win};
 
 
 
 const SLOTS=['1a','1d','1s','2a','2d','2s','3a','3d','3s'];
 const SLOT_CD={'1a':6,'1d':20,'1s':8,'2a':20,'2d':20,'2s':10,'3a':12,'3d':30,'3s':20};
 const SLOT_TXT={'1a':'\u4e3b\u76ee\u6a19 800%','1d':'\u5168\u968a\u5404\u5f97 15% \u6700\u5927 HP \u8b77\u76fe\uff0810 \u79d2\uff09','1s':'\u4e3b\u76ee\u6a19 600%','2a':'\u5168\u90e8\u6575\u4eba\u5404 400%\uff08\u982d\u76ee 800%\uff09','2d':'\u5168\u968a 8 \u79d2\u53d7\u5230\u7684\u50b7\u5bb3 \u221235%','2s':'\u5168\u90e8\u6575\u4eba 8 \u79d2','3a':'\u5168\u90e8\u6575\u4eba\u5404 600%\uff08\u982d\u76ee 1200%\uff09','3d':'\u5168\u968a\u7121\u6575 2 \u79d2\u3001\u56de 15% HP','3s':'\u63d2\u4e00\u9762 15 \u79d2\u9f8d\u65d7\uff1a\u65d7\u4e0b\u5168\u968a\u6bcf\u6b21\u653b\u64ca 30% \u9023\u6253 2 \u4e0b\u3001\u6bcf\u6b21\u65bd\u6cd5 30% \u514d\u8cbb\u518d\u653e\u4e00\u6b21'};
 const SLOT_DUR={'1a':0,'1d':10,'1s':0,'2a':0,'2d':8,'2s':8,'3a':0,'3d':2,'3s':15};
 function baseOps(slot,ch){switch(slot){
  case '1a':return [{kind:'hit',scale:8,channel:ch}];
  case '1d':return [{kind:'shield',target:'team',count:99,ratio:.15,cap:99,seconds:10}];
  case '1s':return [{kind:'hit',scale:6,channel:ch}];
  case '2a':return [{kind:'hit',scale:4,all:true,bossMult:2,channel:ch}];
  case '2d':return [{kind:'buff',target:'team',count:99,key:'reduction',value:.35,seconds:8}];
  case '2s':return [];
  case '3a':return [{kind:'hit',scale:6,all:true,bossMult:2,channel:ch}];
  case '3d':return [{kind:'buff',target:'team',count:99,key:'invuln',value:1,seconds:2},{kind:'heal',target:'team',count:99,ratio:.15,cap:99}];
  case '3s':return [];}return [];}
 
 function eye(m,opt){opt=opt||{};return c=>{for(const t of zone('magic')){let x=1;if(opt.only&&!opt.only(t))continue;if(opt.x)x*=opt.x(t);
   if(m.sl)slowT(t,m.sl*x);if(m.as)aspdT(t,m.as*x);if(m.at)atkT(t,m.at*x);if(opt.more)opt.more(t);}};}
 const DEC=(m)=>[m.at?'\u653b\u64ca\u529b \u2212'+Math.round(m.at*100)+'%':'',m.as?'\u653b\u901f \u2212'+Math.round(m.as*100)+'%':'',m.sl?'\u7de9\u901f '+Math.round(m.sl*100)+'%':''].filter(Boolean);
 
 const echo=(ratio,n,who)=>c=>{const k=typeof n==='function'?n(c):(n||1);for(let i=0;i<k;i++){if(c.all){for(const t of c.hitList)if(live(t))dmg(t,B()*c.scale*(isBoss(t)?c.bossMult:1)*ratio*(1+c.bonus),c.kind,c.s,who&&who());}else if(live(c.t))dmg(c.t,B()*c.scale*ratio*(1+c.bonus),c.kind,c.s,who&&who());}};
 const firstGuard=()=>guards()[0];
 const firstPet=()=>pets()[0];
 const nDec=c=>Math.max(1,R.decoys());
 const nClone=c=>Math.max(1,R.clones());
 const eachHit=f=>c=>{for(const t of c.hitList)if(live(t)||t.curHp<=0)f(t,c);};
 const plantHit=sec=>eachHit(t=>R.plant(t,sec));
 const backHit=c=>{c.add(backMult());markBack(c.t);};
 const payHp=f=>{const a=API();try{if(a)a.payHp(player,mhp(player)*f);}catch(e){}};
 
 const selfShield=r=>shieldTo(player,mhp(player)*r,10);
 const lostTop=(ratio)=>c=>{const lost=mhp(player)-hp(player);const want=Math.max(mhp(player)*.15,lost*ratio);if(want>mhp(player)*.15)shieldTo(player,want-mhp(player)*.15,10);};
 const shieldPerWeak=per=>c=>{const w=R.weak(mainT());if(w>0)for(const x of team())shieldTo(x,mhp(x)*per*w,10);};
 const shieldWin=(k,data)=>c=>win(k,10,Object.assign({shield:1},data||{}));
 const invWin=(k,data)=>c=>win(k,2,data);
 const afterInv=(k,sec,data)=>c=>win('afterInv:'+k,2,{then:k,sec,data});
 
 const M=(n,d,o)=>Object.assign({n,d},o||{});
 const LATER=[];
 const later=(sec,f)=>LATER.push({at:now()+sec,f});
 const invEnd=f=>c=>later(2,f);
 const teamPick=()=>team().filter(x=>x&&x.cls);
 
 
 
 const SCH={
 
 '\u738b\u5ead\u8fd1\u885b':[
  M('\u8b77\u99d5\u65ac','\u5c0d\u300c\u6b63\u5728\u6253\u968a\u53cb\u300d\u7684\u602a\uff0c\u528d\u8a93\u6bcf\u5c64 +8%',{pre:c=>{const t=c.t;if(t&&(t._lastVictim&&t._lastVictim!==player||t._ironGuardTaunt==null))c.add(.08*R.oath());}}),
  M('\u8fd1\u885b\u76fe\u7246','\u5b88\u885b\u4e5f\u62ff\u5230\u8b77\u76fe\uff1b\u8b77\u76fe\u9084\u5728\u6642\u5b88\u885b\u6bcf\u6253 2 \u79d2\u66ff\u4f60 +1 \u528d\u8a93',{post:c=>{for(const g of guards())shieldTo(g,mhp(g)*.15,10);win('guardOath',10,{shield:1,at:0});}}),
  M('\u738b\u547d\u8655\u6c7a','\u76ee\u6a19\u6709\u5c0f\u738b\u65d7\u6642\uff0c\u6253\u5b8c\u7acb\u523b\u91cd\u63d2\u5c0f\u738b\u65d7\u4e26 +2 \u528d\u8a93',{pre:c=>{c.had=R.isFlag(c.t);},post:c=>{if(c.had){R.plant(c.t,6);R.addOath(2);}}}),
  M('\u8fd1\u885b\u885d\u92d2','\u6253\u4e2d\u7684\u6575\u4eba 8 \u79d2\u53ea\u6253\u4f60\u3014\u6b21\u5143\uff1a\u5834\u4e0a 2 \u96bb\u3015',{post:c=>{const l=K.freeMode()?c.hitList:front2();for(const t of l)taunt(t,8);}}),
  M('\u7981\u885b\u65b9\u9663','\u671f\u9593\u6bcf\u6709\u4e00\u540d\u968a\u53cb\u88ab\u6253\uff0c\u4f60 +1 \u528d\u8a93\uff08\u6bcf\u79d2\u6700\u591a 1 \u5c64\uff09',{post:c=>win('allyHitOath',8,{at:0})}),
  M('\u5a01\u58d3\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\uff1b\u88ab\u5c0f\u738b\u65d7\u6a19\u8a18\u7684\u518d\u7de9\u901f 15%',{post:eye({at:.15},{more:t=>{if(R.isFlag(t))slowT(t,.15);}})}),
  M('\u738b\u5ead\u8a93\u88c1','\u528d\u8a93\u6eff\u5c64\u6642\u7b97\u4e00\u6b21\u8a93\u7d04\u65ac\uff08+20%\uff09\uff0c\u800c\u4e14\u4e0d\u6d88\u8017\u528d\u8a93',{pre:c=>{if(R.oath()>=3)c.add(.2);}}),
  M('\u6b89\u9053\u4e4b\u8a93','\u7121\u6575\u671f\u9593\u6bcf\u6328\u4e00\u4e0b\uff0c\u4e4b\u5f8c 5 \u79d2\u5168\u968a\u50b7\u5bb3 +2%\uff08\u6700\u591a +20%\uff09',{post:c=>win('martyr',2,{n:0})}),
  M('\u8fd1\u885b\u9f8d\u65d7','\u5b88\u885b\u4e5f\u5728\u65d7\u4e0b\uff0c\u5b88\u885b\u7684\u653b\u64ca\u540c\u6a23\u5403\u9023\u6253',{post:c=>win('dflagGuards',15)})],
 '\u98a8\u8a93\u528d\u885b':[
  M('\u98a8\u8a93\u7a81\u523a','\u5fc5\u4e2d\uff1b\u4e4b\u5f8c 3 \u79d2\u4f60\u7684\u4e00\u822c\u653b\u64ca\u6bcf\u4e0b\u591a 20% \u98a8\u5c6c\u6027\u50b7\u5bb3',{pre:c=>c.sure=1,post:c=>win('windEdge',3)}),
  M('\u7fe0\u98a8\u4e4b\u76fe','\u8b77\u76fe\u88ab\u6253\u7834\u7684\u77ac\u9593\uff0c\u7cbe\u9748\u5c0d\u653b\u64ca\u8005\u5c04\u4e00\u7bad\uff08100%\uff09',{post:shieldWin('breakArrow',{r:1})}),
  M('\u8ffd\u98a8\u65ac','\u6253\u5b8c\u7cbe\u9748\u8ffd\u64ca\u540c\u4e00\u500b\u76ee\u6a19\u5169\u6b21\uff08\u5404 30%\uff09',{post:c=>{for(let i=0;i<2;i++)spiritHit(c.t,.3*B()*c.scale);}}),
  M('\u75be\u98a8\u74b0\u65ac','\u6bcf\u6253\u4e2d\u4e00\u96bb +1 \u5c64\u75be\u98a8\uff08\u6700\u591a 3 \u5c64\uff09',{post:c=>R.addGale(c.hitList.length)}),
  M('\u98a8\u4e4b\u5b88\u8a93','\u671f\u9593\u8ff4\u907f +30\uff0c\u6bcf\u8ff4\u907f\u4e00\u6b21 +1 \u528d\u8a93',{post:c=>{buff(player,'dodge',30,8,'v2dodge');win('dodgeOath',8);}}),
  M('\u8ff7\u98a8\u4e4b\u773c','\u7de9\u901f 15%\uff1b\u88ab\u7cbe\u9748\u8ffd\u64ca\u904e\u7684\u518d\u653b\u901f \u221215%',{post:eye({sl:.15},{more:t=>{if(V.spiritSeen.has(t))aspdT(t,.15);}})}),
  M('\u5929\u98a8\u88c1\u6c7a','\u4f60\u8eab\u4e0a\u6bcf\u5c64\u75be\u98a8 +15%',{pre:c=>c.add(.15*R.gale())}),
  M('\u98a8\u8a93\u5e87\u8b77','\u7121\u6575\u7d50\u675f\u6642\u7cbe\u9748\u5c0d\u5168\u5834\u653e\u4e00\u6b21\u98a8\u5203\uff08100%\uff09',{post:invEnd(()=>{for(const m of zone('magic'))spiritHit(m,B()*6,'wind');})}),
  M('\u98a8\u8a93\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u9060\u8ddd\u547d\u4e2d +20',{post:c=>teamBuffFlag('hit',20,{filter:'ranged'})})],
 '\u79d8\u5178\u528d\u4f7f':[
  M('\u79d8\u5178\u528d\u9cf4','\u5c6c\u6027\u7167\u5c0f\u5143\u7d20\u8f2a\u76e4\u7684\u4e0b\u4e00\u683c\uff0c\u6253\u5b8c\u8f2a\u76e4 +1 \u5c64',{ele:()=>R.nextWheel(),post:c=>R.addWheel(1,c.el)}),
  M('\u6cd5\u7d0b\u4e4b\u76fe','\u8b77\u76fe\u671f\u9593\u5168\u968a\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3\u518d \u221215%',{post:shieldWin('magicCut',{v:.15,team:1})}),
  M('\u5c01\u5492\u65ac','\u4e3b\u76ee\u6a19 6 \u79d2\u4e0d\u80fd\u65bd\u6cd5\uff08\u982d\u76ee\u6539\u6210\u65bd\u6cd5\u9593\u9694 +30%\uff09',{post:c=>{if(isBoss(c.t))status(c.t,'attackSlow',6,.3);else status(c.t,'silence',6);}}),
  M('\u5143\u7d20\u528d\u9663','\u5206\u6210\u706b\u6c34\u98a8\u5730\u56db\u6bb5\u5404 25%\uff0c\u6253\u5b8c\u5c0f\u5143\u7d20\u8f2a\u76e4 +2 \u5c64',{split4:1,post:c=>R.addWheel(2)}),
  M('\u79d8\u5178\u5c4f\u969c','\u671f\u9593\u5168\u968a\u4e0d\u6703\u88ab\u6575\u4eba\u7684\u6cd5\u8853\u6688\u7729\u3001\u51b0\u51cd\u3001\u6c89\u9ed8',{post:c=>win('immune',8,{kinds:['stun','freeze','silence','magicseal'],team:1})}),
  M('\u89e3\u5492\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\uff0c\u4e26\u62d4\u6389\u6bcf\u96bb\u8eab\u4e0a 1 \u500b\u589e\u76ca',{post:eye({at:.15},{more:t=>dispel(t)})}),
  M('\u79d8\u5178\u7d42\u7ae0','\u5c0f\u5143\u7d20\u8f2a\u76e4\u6eff\u5c64\u6642\u76f4\u63a5\u7206\u767c\uff0c\u9019\u4e00\u62db +30%',{pre:c=>{if(R.wheel()>=3){c.add(.3);c.burstAfter=1;}},post:c=>{if(c.burstAfter&&S.els.size>0)wheelBurst();}}),
  M('\u4e0d\u673d\u6cd5\u8a93','\u7121\u6575\u671f\u9593\u4f60\u7684\u6cd5\u8853\u4e0d\u8017 MP',{post:c=>win('freeMp',2)}),
  M('\u79d8\u5178\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u9b54\u6cd5\u50b7\u5bb3 +10%',{post:c=>teamBuffFlag('damage',.10,{filter:'magic'})})],
 '\u8755\u6bd2\u5f71\u885b':[
  M('\u8755\u6bd2\u523a','\u7b97\u80cc\u523a\uff0c\u9644 3 \u5c64\u6bd2',{pre:backHit,post:c=>addPoison(c.t,3)}),
  M('\u6bd2\u9727\u4e4b\u58c1','\u8b77\u76fe\u671f\u9593\u6253\u4f60\u7684\u602a\u5404\u4e0a 1 \u5c64\u6bd2',{post:shieldWin('poisonWall')}),
  M('\u6bd2\u8a93\u5f15\u7206','\u76ee\u6a19\u6bcf\u5c64\u6bd2\u8b93\u9019\u4e00\u64ca +8%\uff0c\u6253\u5b8c\u6bd2\u5c64\u6578\u6e1b\u534a',{pre:c=>c.add(.08*poison(c.t)),post:c=>{const z=pz(c.t);if(z)z.n=Math.floor(z.n/2);}}),
  M('\u6bd2\u5f71\u65cb\u65ac','\u6bcf\u96bb\u4e0a 2 \u5c64\u6bd2',{post:eachHit(t=>addPoison(t,2))}),
  M('\u5f71\u885b\u8eab\u6cd5','\u671f\u9593\u8ff4\u907f +40\uff0c\u6bcf\u8ff4\u907f\u4e00\u6b21\u5c0d\u653b\u64ca\u8005\u4e0a 1 \u5c64\u6bd2',{post:c=>{buff(player,'dodge',40,8,'v2dodge');win('dodgePoison',8);}}),
  M('\u8150\u8755\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u653b\u901f \u221215%\uff1b\u53ea\u5c0d\u4e2d\u6bd2\u7684\u6575\u4eba\u751f\u6548\uff0c\u6548\u679c ×1.3',{post:eye({at:.15,as:.15},{only:t=>poison(t)>0,x:()=>1.3})}),
  M('\u8755\u6ec5','\u6bcf\u96bb\u8eab\u4e0a\u7684\u6bd2\u5269\u4e0b\u7684\u50b7\u5bb3\u4e00\u6b21\u7d50\u7b97\uff0c\u518d\u5404\u4e0a 3 \u5c64',{post:eachHit(t=>{if(live(t)){settlePoison(t);addPoison(t,3);}})}),
  M('\u5f71\u8a93\u4e0d\u6ec5','\u7121\u6575\u7d50\u675f\u5f8c 5 \u79d2\uff0c\u4f60\u7684\u653b\u64ca\u90fd\u7b97\u80cc\u523a',{post:invEnd(()=>win('allBack',5))}),
  M('\u8755\u6bd2\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u7684\u653b\u64ca 15% \u4e0a 1 \u5c64\u6bd2',{post:c=>win('dflagPoisonHit',15,{p:.15})})],
 '\u8840\u6012\u72c2\u6230\u58eb':[
  M('\u8840\u6012\u5288','\u6263 3% HP\uff0c\u9019\u4e00\u64ca +30%',{pre:c=>{payHp(.03);c.add(.3);}}),
  M('\u8840\u7532','\u8b77\u76fe\u91cf\u6539\u6210\u4f60\u5df2\u640d\u5931 HP \u7684 30%\uff08\u81f3\u5c11 15%\uff09',{post:lostTop(.3)}),
  M('\u72c2\u8840\u65ac','\u56de\u9019\u4e00\u64ca\u50b7\u5bb3 5% \u7684 HP',{post:c=>healTo(player,c.res*.05)}),
  M('\u8840\u65cb\u98a8','\u6bcf\u6253\u4e2d\u4e00\u96bb +5 \u6012',{post:c=>R.addRage(5*c.hitList.length)}),
  M('\u4e0d\u5c48\u8840\u8a93','\u671f\u9593 HP \u4e0d\u6703\u6389\u5230 1 \u4ee5\u4e0b\uff0c\u7d50\u675f\u6642\u56de 10%',{post:c=>{buff(player,'hpFloor',1,8,'v2floor');later(8,()=>healTo(player,mhp(player)*.1));}}),
  M('\u6012\u543c\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u7de9\u901f 15%',{post:eye({at:.15,sl:.15})}),
  M('\u72c2\u6230\u8a93\u88c1','\u72c2\u6012\u4e2d\u65bd\u653e +25%',{pre:c=>{if(R.raging())c.add(.25);}}),
  M('\u8840\u8a93\u91cd\u751f','\u56de\u5fa9\u91cf\u6539\u6210 25%\uff0c\u4ee3\u50f9\u662f\u6263\u4f60 10% MP',{post:c=>{for(const x of team())healTo(x,mhp(x)*.10);player.mp=Math.max(0,N(player.mp)-Math.floor(N(player.mmp)*.1));}}),
  M('\u8840\u6012\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u7684\u9023\u6253\u6a5f\u7387\u6539\u6210 35%',{post:c=>win('dflagChain',15,{v:.35})})],
 '\u9f8d\u8a9e\u9023\u5203':[
  M('\u9023\u5203\u4e09\u97ff','\u5206\u4e09\u6bb5\u5404 266%\uff0c\u6bcf\u6bb5 +1 \u6dfa\u525d\u843d',{ops:ch=>[{kind:'hit',scale:2.66,hits:3,channel:ch}],post:c=>R.addWeakL(c.t,3)}),
  M('\u9c57\u7d0b\u4e4b\u76fe','\u4e3b\u76ee\u6a19\u6bcf\u5c64\u6dfa\u525d\u843d\u8b93\u8b77\u76fe +2%',{post:shieldPerWeak(.02)}),
  M('\u65b7\u9c57','\u6dfa\u525d\u843d\u6eff 3 \u5c64\u6642\u6536\u5272\uff0c\u9019\u4e00\u64ca +40%',{pre:c=>{if(R.weakL(c.t)>=3){c.add(.4);R.clearWeakL(c.t);emit('harvest',{t:c.t});}}}),
  M('\u9f8d\u8a9e\u9023\u74b0','\u6bcf\u96bb +1 \u6dfa\u525d\u843d',{post:eachHit(t=>R.addWeakL(t,1))}),
  M('\u9c57\u7532\u9023\u5b88','\u671f\u9593\u4f60\u6bcf\u653b\u64ca\u4e00\u6b21\u6e1b\u50b7\u518d +1%\uff08\u6700\u591a +10%\uff09',{post:c=>win('hitGuard',8,{n:0})}),
  M('\u88c2\u9c57\u4e4b\u773c','\u653b\u901f \u221215%\uff1b\u6709\u6dfa\u525d\u843d\u7684\u518d\u653b\u64ca\u529b \u221215%',{post:eye({as:.15},{more:t=>{if(R.weakL(t)>0)atkT(t,.15);}})}),
  M('\u9f8d\u8a9e\u7d42\u5203','\u9019\u4e00\u5834\u4f60\u6bcf\u6253\u51fa 10 \u6bb5\u9023\u64ca +5%\uff08\u6700\u591a +50%\uff09',{pre:c=>c.add(Math.min(.5,.05*Math.floor(N(V.cnt.combo)/10)))}),
  M('\u9f8d\u8a9e\u5b88\u8a93','\u7121\u6575\u671f\u9593\u4f60\u7684\u653b\u64ca\u6bcf\u4e0b +1 \u6dfa\u525d\u843d',{post:c=>win('invWeak',2)}),
  M('\u9023\u5203\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u6bcf\u6253 4 \u4e0b\u591a\u4e00\u6bb5 20% \u8ffd\u64ca',{post:c=>win('dflagFourth',15)})],
 '\u93e1\u5fc3\u9a0e\u58eb':[
  M('\u93e1\u5fc3\u65ac','\u66ff\u8eab\u540c\u6642\u65ac\u4e00\u6b21\uff0830%\uff09',{post:echo(.3)}),
  M('\u93e1\u9762\u4e4b\u76fe','\u8b77\u76fe\u671f\u9593\u628a 20% \u6cd5\u8853\u50b7\u5bb3\u53cd\u5c04\u7d66\u65bd\u6cd5\u8005',{post:shieldWin('magicReflect',{v:.2})}),
  M('\u7834\u5fc3\u65ac','\u6253\u5b8c\u89e3\u9664\u5168\u968a\u5404 1 \u500b\u63a7\u5236\u72c0\u614b',{post:c=>cleanseTeam(1)}),
  M('\u93e1\u5203\u98a8\u66b4','\u66ff\u8eab\u5404\u88dc\u4e00\u5200\uff0830%\uff09',{post:echo(.3,nDec)}),
  M('\u5fc3\u93e1\u5b88\u8b77','\u671f\u9593\u5168\u968a\u4e0d\u6703\u88ab\u6688\u7729\u3001\u51b0\u51cd',{post:c=>win('immune',8,{kinds:['stun','freeze'],team:1})}),
  M('\u60d1\u5fc3\u4e4b\u773c','\u653b\u64ca\u529b \u221215%',{post:eye({at:.15})}),
  M('\u93e1\u5fc3\u88c1\u6c7a','\u6bcf\u500b\u66ff\u8eab +15%',{pre:c=>c.add(.15*R.decoys())}),
  M('\u93e1\u4e2d\u4e0d\u6ec5','\u7121\u6575\u7d50\u675f\u6642\u591a\u4e00\u500b\u66ff\u8eab',{post:invEnd(()=>R.addDecoy())}),
  M('\u93e1\u5fc3\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u53d7\u5230\u7684\u6cd5\u8853\u50b7\u5bb3 \u221210%',{post:c=>win('dflagMagicCut',15,{v:.10})})],
 
 '\u738b\u76fe\u7d71\u5e25':[
  M('\u738b\u76fe\u885d\u649e','\u501f\u528d\u8a93\u6bcf\u5c64 +10%',{pre:c=>c.add(.10*R.boath())}),
  M('\u7d71\u5e25\u4e4b\u76fe','\u4f60\u81ea\u5df1\u62ff\u5230\u7684\u8b77\u76fe ×2',{post:c=>selfShield(.15)}),
  M('\u76fe\u64ca\u865f\u4ee4','\u5b88\u885b\u7acb\u523b\u5c0d\u540c\u4e00\u500b\u76ee\u6a19\u518d\u653b\u64ca\u5169\u6b21',{post:c=>{for(const g of guards())for(let i=0;i<2;i++)guardHit(g,c.t);}}),
  M('\u76fe\u9663\u63a8\u9032','\u6253\u4e2d\u7684\u6575\u4eba 8 \u79d2\u53ea\u6253\u4f60\u3014\u6b21\u5143\uff1a\u5834\u4e0a 2 \u96bb\u3015',{post:c=>{const l=K.freeMode()?c.hitList:front2();for(const t of l)taunt(t,8);}}),
  M('\u9435\u885b\u738b\u9663','\u671f\u9593\u5b88\u885b\u53d7\u5230\u7684\u50b7\u5bb3\u518d \u221250%',{post:c=>{for(const g of guards())buff(g,'reduction2',.5,8,'v2guard');}}),
  M('\u9707\u61fe\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u653b\u901f \u221215%',{post:eye({at:.15,as:.15})}),
  M('\u738b\u76fe\u88c1\u6c7a','\u738b\u65d7\u5728\u5834\u6642 +25%',{pre:c=>{if(R.flagOn())c.add(.25);}}),
  M('\u7d71\u5e25\u4e0d\u5012','\u7121\u6575\u7d50\u675f\u6642\uff0c\u5b88\u885b\u5404\u56de 30% HP',{post:invEnd(()=>{for(const g of guards())healTo(g,mhp(g)*.3);})}),
  M('\u738b\u76fe\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb AC \u221210',{post:c=>teamBuffFlag('ac',-10)})],
 '\u68ee\u5ead\u9818\u4e3b':[
  M('\u68ee\u5ead\u4e00\u77e2','\u9060\u8ddd\uff1b\u7cbe\u9748\u540c\u6642\u5c04\u4e00\u7bad\uff0850%\uff09',{ch:'ranged',post:c=>spiritHit(c.t,B()*c.scale*.5)}),
  M('\u68ee\u4e4b\u5e87\u8b77','\u7cbe\u9748\u8207\u5b88\u885b\u4e5f\u62ff\u5230\u8b77\u76fe',{post:c=>{for(const g of comps())shieldTo(g,mhp(g)*.15,10);}}),
  M('\u7375\u4ee4','\u4e3b\u76ee\u6a19 8 \u79d2\u53d7\u5230\u5b88\u885b\u8207\u7cbe\u9748\u7684\u50b7\u5bb3 +30%',{post:c=>{try{CC.mobState(c.t).debuffs['v2:hunt']={key:'guardVuln',value:.3,until:now()+8};}catch(e){}win('spiritVuln',8,{t:c.t,v:.3});}}),
  M('\u842c\u7bad\u865f\u4ee4','\u5b88\u885b\u5404\u88dc\u4e00\u7bad\uff0830%\uff09',{post:c=>{for(const g of guards())for(const t of c.hitList)if(live(t))dmg(t,B()*c.scale*.3,'ranged',c.s,g);}}),
  M('\u7da0\u852d','\u671f\u9593\u5168\u968a\u8ff4\u907f +20',{post:c=>{for(const x of team())buff(x,'dodge',20,8,'v2shade');}}),
  M('\u68ee\u7f85\u4e4b\u773c','\u7de9\u901f 15%\u3001\u653b\u901f \u221215%',{post:eye({sl:.15,as:.15})}),
  M('\u68ee\u5ead\u5929\u7f70','\u7cbe\u9748\u8207\u5b88\u885b\u5404\u518d\u88dc\u4e00\u6b21\uff0850%\uff09',{post:c=>{for(const t of c.hitList)if(live(t)){spiritHit(t,B()*c.scale*.5);for(const g of guards())dmg(t,B()*c.scale*.5,c.kind,c.s,g);}}}),
  M('\u6797\u9593\u5fa9\u7526','\u7cbe\u9748\u8207\u5b88\u885b\u4e5f\u56de 15% HP',{post:c=>{for(const g of comps())healTo(g,mhp(g)*.15);}}),
  M('\u68ee\u5ead\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u9060\u8ddd\u50b7\u5bb3 +10%',{post:c=>teamBuffFlag('damage',.10,{filter:'ranged'})})],
 '\u738b\u5ead\u5492\u5e2b':[
  M('\u738b\u5492\u5f48','\u9b54\u6cd5\uff1b\u5c6c\u6027\u7167\u5c0f\u5143\u7d20\u8f2a\u76e4\u7684\u4e0b\u4e00\u683c',{ch:'magic',ele:()=>R.nextWheel()}),
  M('\u5492\u6587\u5c4f\u969c','\u8b77\u76fe\u671f\u9593\u5168\u968a\u9b54\u9632 +30',{post:c=>{for(const x of team())buff(x,'mr',30,10,'v2mr');}}),
  M('\u738b\u547d\u8a5b\u5492','\u4e3b\u76ee\u6a19 8 \u79d2\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 +20%',{post:c=>debuffMain(c.t,'magicVuln',.2,8)}),
  M('\u9b54\u5ead\u7206\u88c2','\u5b88\u885b 8 \u79d2\u5167\u7684\u653b\u64ca\u5e36\u96a8\u6a5f\u5c6c\u6027',{post:c=>win('guardEle',8)}),
  M('\u6cd5\u9663\u5b88\u8b77','\u671f\u9593\u5168\u968a\u53d7\u5230\u7684\u6cd5\u8853\u50b7\u5bb3\u518d \u221220%',{post:c=>win('magicCut2',8,{v:.2,team:1})}),
  M('\u5492\u7e1b\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u7de9\u901f 15%',{post:eye({at:.15,sl:.15})}),
  M('\u738b\u5ead\u5492\u6ec5','\u5c0f\u5143\u7d20\u8f2a\u76e4\u6bcf\u5c64 +10%',{pre:c=>c.add(.10*R.wheel())}),
  M('\u661f\u6cc9\u56de\u6d41','\u7121\u6575\u671f\u9593\u5168\u968a\u56de 10% MP',{post:c=>{for(const x of team())mpTo(x,.10);}}),
  M('\u738b\u5492\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u9b54\u6cd5\u547d\u4e2d +10',{post:c=>teamBuffFlag('hit',10,{filter:'magic'})})],
 '\u591c\u51a0\u541b\u4e3b':[
  M('\u591c\u51a0\u9f8d\u606f','\u7b97\u80cc\u523a\uff1b\u76ee\u6a19\u6bcf\u5c64\u6bd2\u8b93\u9019\u4e00\u64ca +10%\uff08\u6700\u591a +50%\uff09\uff0c\u6bd2\u4e0d\u6e05\u6389',{pre:c=>{backHit(c);c.add(Math.min(.5,.1*poison(c.t)));}}),
  M('\u5f71\u65d7\u9f8d\u9c57','\u738b\u65d7\u5728\u5834\u6642\uff0c\u8b77\u76fe\u88ab\u6253\u7834\u7684\u77ac\u9593\u5c0d\u653b\u64ca\u8005\u80cc\u523a\u4e00\u6b21\uff08100%\uff09',{post:shieldWin('breakBack')}),
  M('\u6bd2\u51a0\u9f8d\u6d8e','\u628a\u76ee\u6a19\u8eab\u4e0a\u7684\u6bd2\uff08\u5c64\u6578\u3001\u5269\u9918\u6642\u9593\uff09\u50b3\u7d66\u5468\u570d 2 \u96bb\u3014\u6b21\u5143\uff1a\u5834\u4e0a\u53e6\u5916 2 \u96bb\u3015',{post:c=>{const z=pz(c.t);if(z)for(const o of nearOf(c.t,2))addPoison(o,z.n,z.until-now());}}),
  M('\u591c\u51a0\u9f8d\u6f6e','\u88ab\u6253\u4e2d\u7684\u6575\u4eba 8 \u79d2\u5167\uff0c\u5b88\u885b\u6253\u5b83\u7b97\u80cc\u523a',{post:eachHit(t=>{(V.guardBack||(V.guardBack=new WeakMap())).set(t,now()+8);})}),
  M('\u6697\u5e55\u9f8d\u7ffc','\u671f\u9593\u738b\u65d7\u8b8a\u6210\u591c\u65d7\uff0c\u65d7\u4e0b\u968a\u53cb\u8ff4\u907f +20',{post:c=>{for(const x of team())if(K.inFlag(x))buff(x,'dodge',20,8,'v2night');}}),
  M('\u6bd2\u51a0\u9f8d\u773c','\u653b\u64ca\u529b \u221215%\u3001\u7de9\u901f 15%\uff1b\u4e2d\u6bd2\u7684\u6575\u4eba\u6548\u679c ×1.5',{post:eye({at:.15,sl:.15},{x:t=>poison(t)>0?1.5:1})}),
  M('\u591c\u51a0\u9f8d\u7687','\u8eab\u4e0a\u6709\u6bd2\u7684\u6575\u4eba\uff0c\u5269\u4e0b\u7684\u6bd2\u50b7\u4e00\u6b21\u7d50\u7b97',{post:eachHit(t=>{if(live(t)&&poison(t)>0)settlePoison(t);})}),
  M('\u5f71\u738b\u9f8d\u9b42','\u7121\u6575\u671f\u9593\u5168\u968a\u7684\u653b\u64ca\u90fd\u7b97\u80cc\u523a',{post:c=>win('teamBack',2)}),
  M('\u591c\u51a0\u9f8d\u65d7','\u65d7\u5012\u4e0b\u6642\u5168\u90e8\u6575\u4eba\u4e0a 2 \u5c64\u6bd2',{post:c=>later(15,()=>{for(const m of zone('magic'))addPoison(m,2);})})],
 '\u6230\u65d7\u66b4\u541b':[
  M('\u66b4\u541b\u6230\u65a7','\u6263 3% HP\uff0c+30%\uff1b\u5b88\u885b\u540c\u6642\u780d\u4e00\u4e0b',{pre:c=>{payHp(.03);c.add(.3);},post:c=>{for(const g of guards())guardHit(g,c.t);}}),
  M('\u8840\u65d7\u8b77\u7532','\u8b77\u76fe\u91cf\u6539\u6210\u5168\u968a\u5df2\u640d\u5931 HP \u7684 20%\uff08\u81f3\u5c11 15%\uff09',{post:c=>{const lost=team().reduce((n,x)=>n+Math.max(0,mhp(x)-hp(x)),0);for(const x of team()){const want=Math.max(mhp(x)*.15,lost*.2);if(want>mhp(x)*.15)shieldTo(x,Math.min(want,mhp(x))-mhp(x)*.15,10);}}}),
  M('\u66b4\u653f','\u6253\u5b8c\u4f60 +20 \u6012',{post:c=>R.addRage(20)}),
  M('\u6230\u65d7\u885d\u92d2','\u738b\u65d7\u7acb\u523b\u79fb\u5230\u4f60\u8eab\u908a\u4e26\u591a\u63d2 5 \u79d2',{post:c=>{if(P.order){P.flag=K.pt(player);P.orderUntil=Math.max(N(P.orderUntil),now())+5;}}}),
  M('\u9435\u8840\u9663','\u671f\u9593\u4f60\u53d7\u5230\u7684\u50b7\u5bb3\u6709 30% \u8f49\u6210\u6012',{post:c=>win('hurtRage',8,{v:.3})}),
  M('\u6230\u6144\u4e4b\u773c','\u653b\u901f \u221215%',{post:eye({as:.15})}),
  M('\u66b4\u541b\u6012\u65ac','\u72c2\u6012\u4e2d +30%',{pre:c=>{if(R.raging())c.add(.3);}}),
  M('\u4e0d\u5012\u738b\u65d7','\u7121\u6575\u671f\u9593\u738b\u65d7\u4e0d\u6703\u5012\uff0c\u7d50\u675f\u5f8c\u518d\u591a 5 \u79d2',{post:c=>{if(P.order)P.orderUntil=Math.max(N(P.orderUntil),now()+2)+5;}}),
  M('\u6230\u65d7\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u8fd1\u6230\u50b7\u5bb3 +10%',{post:c=>teamBuffFlag('damage',.10,{filter:'melee'})})],
 '\u9f8d\u8a93\u738b':[
  M('\u9f8d\u8a93\u65ac','+2 \u6dfa\u525d\u843d',{post:c=>R.addWeakL(c.t,2)}),
  M('\u9f8d\u9c57\u738b\u76fe','\u4e3b\u76ee\u6a19\u6bcf\u5c64\u6dfa\u525d\u843d\u8b93\u8b77\u76fe +1%',{post:shieldPerWeak(.01)}),
  M('\u96c6\u706b\u4ee4','\u6a19\u8a18\u4e3b\u76ee\u6a19 8 \u79d2\uff0c\u5168\u968a\u5c0d\u5b83 +15%',{post:c=>K.addVuln(c.t,'v2focus',.15,8)}),
  M('\u9f8d\u8a93\u885d\u92d2','\u6bcf\u96bb +1 \u6dfa\u525d\u843d',{post:eachHit(t=>R.addWeakL(t,1))}),
  M('\u9f8d\u738b\u9c57\u7532','\u671f\u9593\u5b88\u885b\u4e5f\u53d7\u50b7 \u221235%',{post:c=>{for(const g of guards())buff(g,'reduction',.35,8,'v2gscale');}}),
  M('\u9f8d\u5a01\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\uff1b\u6709\u6dfa\u525d\u843d\u7684\u518d\u7de9\u901f 15%',{post:eye({at:.15},{more:t=>{if(R.weakL(t)>0)slowT(t,.15);}})}),
  M('\u9f8d\u738b\u6536\u5272','\u6bcf\u5c64\u6dfa\u525d\u843d +8%\uff08\u6700\u591a +24%\uff09\uff0c\u6253\u5b8c\u6e05\u7a7a',{pre:c=>{c.add(Math.min(.24,.08*R.weakL(c.t)));},post:c=>R.clearWeakL(c.t)}),
  M('\u9f8d\u8a93\u4e0d\u673d','\u7121\u6575\u7d50\u675f\u6642\u6a19\u8a18\u5168\u90e8\u6575\u4eba 5 \u79d2',{post:invEnd(()=>{for(const m of zone('magic'))K.addVuln(m,'v2focus',.15,5);})}),
  M('\u9f8d\u8a93\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5c0d\u6709\u6dfa\u525d\u843d\u7684\u76ee\u6a19 +10%',{post:c=>win('dflagWeak',15,{v:.10})})],
 '\u93e1\u5ef7\u4e4b\u4e3b':[
  M('\u93e1\u5ef7\u5be9\u5224','\u66ff\u8eab\u540c\u6642\u65bd\u653e\u4e00\u6b21\uff0830%\uff09',{post:echo(.3)}),
  M('\u5e7b\u5ef7\u8b77\u76fe','\u8b77\u76fe\u671f\u9593\u6575\u4eba\u7684\u653b\u64ca 20% \u6253\u5230\u66ff\u8eab\u4e0a',{post:shieldWin('decoyTake',{v:.2})}),
  M('\u5fc3\u4e4b\u8a98\u990c','\u4e3b\u76ee\u6a19 8 \u79d2\u53ea\u6253\u66ff\u8eab',{post:c=>{(V.lure||(V.lure=new WeakMap())).set(c.t,now()+8);}}),
  M('\u93e1\u5ef7\u4e82\u821e','\u5b88\u885b\u548c\u66ff\u8eab\u5404\u88dc\u4e00\u6b21',{post:c=>{for(const g of guards())guardHit(g,c.t);echo(.3,nDec)(c);}}),
  M('\u865b\u50cf\u5927\u5ef3','\u671f\u9593\u5168\u968a\u53d7\u5230\u7684\u55ae\u9ad4\u653b\u64ca\u518d \u221220%',{post:c=>win('singleCut',8,{v:.2})}),
  M('\u8ff7\u9b42\u4e4b\u773c','\u7de9\u901f 15%\u3001\u653b\u64ca\u529b \u221215%',{post:eye({sl:.15,at:.15})}),
  M('\u842c\u93e1\u4e4b\u738b','\u6bcf\u500b\u66ff\u8eab +15%',{pre:c=>c.add(.15*R.decoys())}),
  M('\u93e1\u5ef7\u91cd\u751f','\u7121\u6575\u7d50\u675f\u6642\u591a\u4e00\u500b\u66ff\u8eab',{post:invEnd(()=>R.addDecoy())}),
  M('\u93e1\u5ef7\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u4e0d\u6703\u88ab\u5632\u8af7\u3001\u9b45\u60d1',{post:c=>win('immune',15,{kinds:['confuse','charm','taunt'],team:1,flag:1})})],
 
 '\u68ee\u6797\u76fe\u885b':[
  M('\u679d\u76fe\u7a81\u5c04','\u8fd1\u8eab\u6642 +30%',{pre:c=>{const r=K.freeMode()&&c.t?K.cells(player,c.t):null;if(!K.freeMode()||r&&r.d<=2)c.add(.3);}}),
  M('\u68ee\u76fe','\u8b77\u76fe\u671f\u9593\u4f60\u7684\u9060\u8ddd\u653b\u64ca\u4e0d\u6703\u56e0\u70ba\u88ab\u8fd1\u8eab\u800c\u964d\u4f4e',{post:shieldWin('noNearCut')}),
  M('\u64ca\u9000\u7bad','\u64ca\u9000\u4e3b\u76ee\u6a19 1 \u683c\u3014\u6b21\u5143\uff1a1 \u79d2\u5167\u53d7\u50b7 +10%\u3015\u4e26 +1 \u501f\u528d\u8a93',{post:c=>{if(!(K.freeMode()&&knock(c.t)))K.addVuln(c.t,'v2knock',.10,1);R.addBoath(1);}}),
  M('\u76fe\u885b\u7bad\u96e8','\u6bcf\u6253\u4e2d\u4e00\u96bb +1 \u75be\u98a8',{post:c=>R.addGale(c.hitList.length)}),
  M('\u6a39\u76ae\u8b77\u7532','\u671f\u9593\u501f\u528d\u8a93\u6bcf\u5c64\u518d\u6e1b\u50b7 3%',{post:c=>win('boathCut',8,{v:.03})}),
  M('\u834a\u68d8\u4e4b\u773c','\u653b\u901f \u221215%\u3001\u7de9\u901f 15%',{post:eye({as:.15,sl:.15})}),
  M('\u68ee\u6797\u5236\u88c1','\u501f\u528d\u8a93\u6bcf\u5c64 +10%',{pre:c=>c.add(.10*R.boath())}),
  M('\u53e4\u6a39\u4e4b\u8a93','\u4f60\u81ea\u5df1\u53e6\u5916\u62ff\u5230 10% \u8b77\u76fe',{post:c=>shieldTo(player,mhp(player)*.1,10)}),
  M('\u68ee\u76fe\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u53d7\u5230\u7684\u8fd1\u6230\u50b7\u5bb3 \u221210%',{post:c=>win('dflagMeleeCut',15,{v:.10})})],
 '\u738b\u5ead\u904a\u4fe0':[
  M('\u738b\u4ee4\u72d9\u64ca','\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19 +25%',{pre:c=>{if(R.isFlag(c.t))c.add(.25);}}),
  M('\u904a\u4fe0\u6597\u7bf7','\u8b77\u76fe\u671f\u9593\u8ff4\u907f +25',{post:c=>buff(player,'dodge',25,10,'v2cloak')}),
  M('\u7375\u7269\u6307\u5b9a','\u63d2\u5c0f\u738b\u65d7 8 \u79d2\uff0c\u5168\u968a\u5c0d\u5b83 +15%',{post:c=>{R.plant(c.t,8);K.addVuln(c.t,'v2prey',.15,8);}}),
  M('\u738b\u5f13\u7bad\u96e8','\u6253\u4e2d\u7684\u90fd\u63d2\u4e0a 4 \u79d2\u5c0f\u738b\u65d7',{post:plantHit(4)}),
  M('\u904a\u4fe0\u64a4\u9000','\u671f\u9593\u4f60\u79fb\u52d5\u6642\u4e0d\u4e2d\u65b7\u653b\u64ca\u3014\u6b21\u5143\uff1a\u8ff4\u907f +20\u3015',{post:c=>{if(K.freeMode())win('moveAttack',8);else buff(player,'dodge',20,8,'v2retreat');}}),
  M('\u738b\u5f13\u7834\u7dbb','\u653b\u901f \u221215%\uff1b\u5c0f\u738b\u65d7\u76ee\u6a19\u518d\u653b\u64ca\u529b \u221215%',{post:eye({as:.15},{more:t=>{if(R.isFlag(t))atkT(t,.15);}})}),
  M('\u738b\u5ead\u4e00\u64ca','\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19 +40%',{pre:c=>{if(R.isFlag(c.t))c.add(.4);}}),
  M('\u904a\u4fe0\u51f1\u6b4c','\u7121\u6575\u7d50\u675f\u6642\u7cbe\u9748\u7bad\u7acb\u523b\u9023\u5c04 3 \u652f',{post:invEnd(()=>{const t=mainT();for(let i=0;i<3;i++)spiritArrow(t);})}),
  M('\u738b\u5f13\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19 +10%',{post:c=>win('dflagFlag',15,{v:.10})})],
 '\u661f\u5f26\u8853\u5e2b':[
  M('\u661f\u5f26\u4e00\u77e2','\u5c6c\u6027\u7167\u5c0f\u5143\u7d20\u8f2a\u76e4\u7684\u4e0b\u4e00\u683c',{ele:()=>R.nextWheel()}),
  M('\u661f\u5149\u5c4f\u969c','\u8b77\u76fe\u671f\u9593\u5168\u968a\u706b\u6c34\u98a8\u5730\u6297\u6027\u5404 +20',{post:c=>resBuff(20,10,true)}),
  M('\u661f\u843d','\u6253\u5b8c\u5c0f\u5143\u7d20\u8f2a\u76e4 +2 \u5c64',{post:c=>R.addWheel(2)}),
  M('\u6d41\u661f\u7bad\u96e8','\u6bcf\u4e00\u96bb\u5404\u5e36\u4e00\u7a2e\u96a8\u6a5f\u5c6c\u6027',{rndEle:1}),
  M('\u661f\u8fb0\u5e87\u8b77','\u671f\u9593\u5168\u968a\u53d7\u5230\u7684\u5c6c\u6027\u50b7\u5bb3\u518d \u221220%',{post:c=>win('eleCut',8,{v:.2,team:1})}),
  M('\u661f\u8755\u4e4b\u773c','\u653b\u64ca\u529b \u221215%',{post:eye({at:.15})}),
  M('\u661f\u5f26\u7d42\u7ae0','\u5c0f\u5143\u7d20\u8f2a\u76e4\u6bcf\u5c64 +10%',{pre:c=>c.add(.10*R.wheel())}),
  M('\u661f\u4e4b\u56de\u8072','\u7121\u6575\u671f\u9593\u6bcf\u652f\u7cbe\u9748\u7bad\u90fd\u66ff\u5c0f\u5143\u7d20\u8f2a\u76e4 +1 \u5c64',{post:c=>win('spiritWheel',2)}),
  M('\u661f\u5f26\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5c6c\u6027\u50b7\u5bb3 +8%',{post:c=>win('dflagEle',15,{v:.08})})],
 '\u6697\u6797\u7375\u624b':[
  M('\u6697\u6797\u6bd2\u77e2','\u9644 3 \u5c64\u6bd2',{post:c=>addPoison(c.t,3)}),
  M('\u96b1\u8de1','\u8b77\u76fe\u671f\u9593\u6575\u4eba\u7684\u653b\u64ca 30% \u627e\u4e0d\u5230\u4f60\uff08\u843d\u7a7a\uff09',{post:c=>buff(player,'decoy',.3,10,'v2hide')}),
  M('\u6bd2\u7206\u7bad','\u76ee\u6a19\u6bcf\u5c64\u6bd2 +8%',{pre:c=>c.add(.08*poison(c.t))}),
  M('\u6bd2\u6797\u7bad\u96e8','\u6bcf\u96bb 2 \u5c64\u6bd2',{post:eachHit(t=>addPoison(t,2))}),
  M('\u6797\u5f71\u6f5b\u4f0f','\u671f\u9593\u8ff4\u907f +40',{post:c=>buff(player,'dodge',40,8,'v2dodge')}),
  M('\u9ebb\u75fa\u4e4b\u773c','\u653b\u901f \u221215%\u3001\u653b\u64ca\u529b \u221215%\uff1b\u53ea\u5c0d\u4e2d\u6bd2\u7684\u6575\u4eba',{post:eye({as:.15,at:.15},{only:t=>poison(t)>0})}),
  M('\u6697\u6797\u7d55\u6bba','\u7b97\u80cc\u523a\uff1b\u4e2d\u6bd2\u7684\u76ee\u6a19\u518d +25%',{pre:c=>{backHit(c);if(poison(c.t)>0)c.add(.25);}}),
  M('\u6797\u4e2d\u518d\u8d77','\u7121\u6575\u7d50\u675f\u6642\u9032\u5165\u96b1\u8de1 3 \u79d2',{post:invEnd(()=>{buff(player,'decoy',.3,3,'v2hide');win('hidden',3);})}),
  M('\u6697\u6797\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u6253\u4e2d\u6bd2\u7684\u76ee\u6a19 +10%',{post:c=>win('dflagPoisoned',15,{v:.10})})],
 '\u8352\u91ce\u6230\u5f13':[
  M('\u84c4\u529b\u91cd\u7bad','\u6263 3% HP\uff0c+40%',{pre:c=>{payHp(.03);c.add(.4);}}),
  M('\u8352\u91ce\u97cc\u76ae','\u4f60\u6bcf 10 \u6012\u8b93\u8b77\u76fe +1%',{post:c=>{const r=.01*Math.floor(R.rage()/10);if(r>0)for(const x of team())shieldTo(x,mhp(x)*r,10);}}),
  M('\u7a7f\u7532\u7bad','\u4e3b\u76ee\u6a19 8 \u79d2 AC +20\uff08\u66f4\u5bb9\u6613\u88ab\u6253\u4e2d\uff09',{post:c=>debuffMain(c.t,'ac',20,8,true)}),
  M('\u72c2\u91ce\u7bad\u96e8','\u6bcf\u6253\u4e2d\u4e00\u96bb +3 \u6012',{post:c=>R.addRage(3*c.hitList.length)}),
  M('\u91ce\u6027\u5805\u97cc','\u671f\u9593\u6bcf\u640d\u5931 5% HP +5 \u6012',{post:c=>win('lostRage',8,{per:.05,v:5,acc:0})}),
  M('\u5486\u54ee\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u7de9\u901f 15%',{post:eye({at:.15,sl:.15})}),
  M('\u8352\u91ce\u6012\u77e2','\u72c2\u6012\u4e2d +30%',{pre:c=>{if(R.raging())c.add(.3);}}),
  M('\u91ce\u6027\u5fa9\u7526','\u7121\u6575\u7d50\u675f\u6642\u6eff\u6012',{post:invEnd(()=>R.fullRage())}),
  M('\u8352\u91ce\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u91cd\u64ca\u50b7\u5bb3 +15%',{post:c=>win('dflagHeavy',15,{v:.15})})],
 '\u9f8d\u9c57\u5c04\u624b':[
  M('\u9c57\u7bad','+2 \u6dfa\u525d\u843d',{post:c=>R.addWeakL(c.t,2)}),
  M('\u9f8d\u9c57\u62ab\u98a8','\u8b77\u76fe\u671f\u9593\u4f60\u53d7\u5230\u7684\u9060\u8ddd\u653b\u64ca \u221220%',{post:shieldWin('rangedCut',{v:.2})}),
  M('\u7834\u9c57\u7bad','\u6dfa\u525d\u843d\u6eff 3 \u5c64\u6642\u6536\u5272\uff0c\u9019\u4e00\u64ca +40%',{pre:c=>{if(R.weakL(c.t)>=3){c.add(.4);R.clearWeakL(c.t);emit('harvest',{t:c.t});}}}),
  M('\u9c57\u7bad\u96e8','\u6bcf\u96bb +1 \u6dfa\u525d\u843d',{post:eachHit(t=>R.addWeakL(t,1))}),
  M('\u9c57\u7532\u4f0f\u64ca','\u671f\u9593\u4f60\u6bcf\u547d\u4e2d\u4e00\u6b21\u6e1b\u50b7\u518d +1%\uff08\u6700\u591a +10%\uff09',{post:c=>win('hitGuard',8,{n:0})}),
  M('\u9c57\u7bad\u7834\u7dbb','\u7de9\u901f 15%',{post:eye({sl:.15})}),
  M('\u9f8d\u5f13\u7834\u683c','\u6bcf\u5c64\u6dfa\u525d\u843d +8%\uff08\u6700\u591a +24%\uff09\uff0c\u6253\u5b8c\u6e05\u7a7a',{pre:c=>c.add(Math.min(.24,.08*R.weakL(c.t))),post:c=>R.clearWeakL(c.t)}),
  M('\u9f8d\u9c57\u518d\u8d77','\u7121\u6575\u7d50\u675f\u6642\u5168\u90e8\u6575\u4eba +1 \u6dfa\u525d\u843d',{post:invEnd(()=>{for(const m of zone('magic'))R.addWeakL(m,1);})}),
  M('\u9c57\u7bad\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5c0d\u6709\u6dfa\u525d\u843d\u7684\u76ee\u6a19\u7206\u64ca\u50b7\u5bb3 +15%',{post:c=>win('dflagWeakCrit',15,{v:.15})})],
 '\u93e1\u7fbd\u5e7b\u5c04':[
  M('\u93e1\u7fbd\u7bad','\u66ff\u8eab\u540c\u6642\u5c04\u4e00\u652f\uff0830%\uff09',{post:echo(.3)}),
  M('\u7fbd\u5e7b','\u8b77\u76fe\u671f\u9593\u7b2c\u4e00\u6b21\u88ab\u63a7\u5236\u7acb\u523b\u89e3\u9664',{post:shieldWin('ctrlOnce')}),
  M('\u5e7b\u7fbd\u6613\u50b7','\u4e3b\u76ee\u6a19 8 \u79d2\u53d7\u5230\u7684\u7206\u64ca\u50b7\u5bb3 +20%',{post:c=>debuffMain(c.t,'critVuln',.2,8)}),
  M('\u93e1\u7fbd\u98a8\u66b4','\u66ff\u8eab\u5404\u88dc\u4e00\u652f\uff0830%\uff09',{post:echo(.3,nDec)}),
  M('\u5e7b\u7fbd','\u671f\u9593\u5168\u968a\u4e0d\u6703\u88ab\u6688\u7729\u3001\u7de9\u901f',{post:c=>win('immune',8,{kinds:['stun','slow','slowAtk','moveSlow'],team:1})}),
  M('\u93e1\u7fbd\u93ae\u9b42','\u7de9\u901f 15%\u3001\u653b\u901f \u221215%',{post:eye({sl:.15,as:.15})}),
  M('\u842c\u7fbd','\u6bcf\u500b\u66ff\u8eab +15%',{pre:c=>c.add(.15*R.decoys())}),
  M('\u93e1\u7fbd\u91cd\u751f','\u7121\u6575\u7d50\u675f\u6642\u591a\u4e00\u500b\u66ff\u8eab',{post:invEnd(()=>R.addDecoy())}),
  M('\u93e1\u7fbd\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u88ab\u63a7\u5236\u7684\u6642\u9593 \u221230%',{post:c=>teamBuffFlag('control',.3)})],
 
 '\u7b26\u7532\u8ce2\u8005':[
  M('\u7b26\u7532\u5f48','\u5143\u7d20 +1\u3001\u501f\u528d\u8a93 +1',{post:c=>{R.addEle(1,c.t);R.addBoath(1);}}),
  M('\u7b26\u7532','\u4f60\u81ea\u5df1\u62ff\u5230\u7684\u8b77\u76fe ×2',{post:c=>selfShield(.15)}),
  M('\u7b26\u6587\u5c01\u5370','\u4e3b\u76ee\u6a19 8 \u79d2\u5c0d\u4f60\u7684\u50b7\u5bb3 \u221230%',{post:c=>{(V.seal||(V.seal=new WeakMap())).set(c.t,now()+8);}}),
  M('\u7b26\u9663\u7206\u88c2','\u4e00\u6b21\u758a\u5169\u7a2e\u5143\u7d20',{post:c=>R.addEle(2,c.t)}),
  M('\u9435\u7b26\u9663','\u671f\u9593\u501f\u528d\u8a93\u6bcf\u5c64\u518d\u6e1b\u50b7 3%',{post:c=>win('boathCut',8,{v:.03})}),
  M('\u7b26\u7e1b\u4e4b\u773c','\u653b\u901f \u221215%\u3001\u653b\u64ca\u529b \u221215%',{post:eye({as:.15,at:.15})}),
  M('\u8ce2\u8005\u88c1\u6c7a','\u501f\u528d\u8a93\u6bcf\u5c64 +10%',{pre:c=>c.add(.10*R.boath())}),
  M('\u7b26\u7532\u4e0d\u673d','\u7121\u6575\u7d50\u675f\u6642\u4f60\u62ff\u5230 20% \u8b77\u76fe',{post:invEnd(()=>shieldTo(player,mhp(player)*.2,10))}),
  M('\u7b26\u7532\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb AC \u221210\u3001\u9b54\u9632 +20',{post:c=>{teamBuffFlag('ac',-10);teamBuffFlag('mr',20);}})],
 '\u661f\u51a0\u5c0e\u5e2b':[
  M('\u661f\u51a0\u98db\u5f48','\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19 +25%',{pre:c=>{if(R.isFlag(c.t))c.add(.25);}}),
  M('\u661f\u51a0\u5c4f\u969c','\u8b77\u76fe\u671f\u9593\u5168\u968a\u9b54\u9632 +30',{post:c=>{for(const x of team())buff(x,'mr',30,10,'v2mr');}}),
  M('\u661f\u4e4b\u6a19\u8a18','\u63d2\u5c0f\u738b\u65d7 8 \u79d2\uff0c\u5168\u968a\u5c0d\u5b83\u7684\u9b54\u6cd5\u50b7\u5bb3 +20%',{post:c=>{R.plant(c.t,8);debuffMain(c.t,'magicVuln',.2,8);}}),
  M('\u661f\u96e8\u865f\u4ee4','\u6253\u4e2d\u7684\u90fd\u63d2\u4e0a 4 \u79d2\u5c0f\u738b\u65d7',{post:plantHit(4)}),
  M('\u5c0e\u5e2b\u5e87\u8b77','\u671f\u9593\u5168\u968a\u65bd\u6cd5\u4e0d\u6703\u88ab\u6253\u65b7',{post:c=>win('noBreak',8,{team:1})}),
  M('\u661f\u589c\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u7de9\u901f 15%',{post:eye({at:.15,sl:.15})}),
  M('\u661f\u51a0\u5be9\u5224','\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19 +40%',{pre:c=>{if(R.isFlag(c.t))c.add(.4);}}),
  M('\u661f\u51a0\u56de\u6d41','\u5168\u968a\u53e6\u5916\u56de 15% MP',{post:c=>{for(const x of team())mpTo(x,.15);}}),
  M('\u661f\u51a0\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u9b54\u6cd5\u50b7\u5bb3 +10%',{post:c=>teamBuffFlag('damage',.10,{filter:'magic'})})],
 '\u5143\u7d20\u5171\u9cf4\u8005':[
  M('\u5171\u9cf4\u5f48','\u7cbe\u9748\u540c\u6642\u6253\u4e00\u6b21\uff0850%\uff09\uff0c\u5c6c\u6027\u76f8\u540c',{post:c=>spiritHit(c.t,B()*c.scale*.5,c.el)}),
  M('\u5143\u7d20\u4e4b\u76fe','\u8b77\u76fe\u5e36\u5951\u7d04\u5c6c\u6027\uff0c\u88ab\u90a3\u4e00\u7a2e\u5c6c\u6027\u6253\u5230\u6642\u8b77\u76fe\u91cf ×2',{post:c=>win('eleShield',10,{e:player.elfEle||R.nextWheel(),shield:1})}),
  M('\u5951\u7d04\u5f15\u7206','\u4f60\u8eab\u4e0a\u6bcf\u7a2e\u5143\u7d20 +10%',{pre:c=>c.add(.10*R.eles())}),
  M('\u5143\u9748\u5d29\u89e3','\u5206\u6210\u706b\u6c34\u98a8\u5730\u56db\u6bb5\u5404 25%',{split4:1}),
  M('\u5143\u7d20\u5e87\u8b77','\u671f\u9593\u5168\u968a\u706b\u6c34\u98a8\u5730\u6297\u6027\u5404 +30',{post:c=>resBuff(30,8,true)}),
  M('\u5143\u9748\u4e4b\u773c','\u7de9\u901f 15%\u3001\u653b\u901f \u221215%',{post:eye({sl:.15,as:.15})}),
  M('\u5171\u9cf4\u7d42\u7ae0','\u6253\u5b8c\u76f4\u63a5\u89f8\u767c\u4e00\u6b21\u5143\u7d20\u7206\u767c',{post:c=>{try{K.burst(c.t,'v2');}catch(e){}}}),
  M('\u5143\u7d20\u518d\u751f','\u7cbe\u9748\u4e5f\u56de\u6eff HP',{post:c=>{for(const x of comps())if(x.skId&&/elf/.test(x.skId))healTo(x,mhp(x));}}),
  M('\u5171\u9cf4\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u7684\u5c6c\u6027\u76f8\u524b\u500d\u7387 +10%',{post:c=>win('dflagCounter',15,{v:.10})})],
 '\u6697\u8755\u5492\u5e2b':[
  M('\u6697\u8755\u5f48','\u9b54\u6cd5\uff1b\u9644 3 \u5c64\u6bd2',{ch:'magic',post:c=>addPoison(c.t,3)}),
  M('\u8755\u5f71\u8b77\u7f69','\u8b77\u76fe\u671f\u9593\u8ff4\u907f +25',{post:c=>buff(player,'dodge',25,10,'v2cloak')}),
  M('\u8150\u8755\u8a5b\u5492','\u4e3b\u76ee\u6a19 8 \u79d2\u9b54\u9632 \u221230',{post:c=>debuffMain(c.t,'mr',-30,8,true)}),
  M('\u6697\u8755\u761f\u75ab','\u6bcf\u96bb 2 \u5c64\u6bd2',{post:eachHit(t=>addPoison(t,2))}),
  M('\u5f71\u8755\u6f5b\u884c','\u671f\u9593\u8ff4\u907f +40',{post:c=>buff(player,'dodge',40,8,'v2dodge')}),
  M('\u8150\u5fc3\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u653b\u901f \u221215%',{post:eye({at:.15,as:.15})}),
  M('\u6697\u8755\u7d42\u7109','\u6bcf\u96bb\u8eab\u4e0a\u7684\u6bd2\u5269\u4e0b\u7684\u50b7\u5bb3\u4e00\u6b21\u7d50\u7b97',{post:eachHit(t=>{if(live(t))settlePoison(t);})}),
  M('\u8755\u5f71\u91cd\u751f','\u7121\u6575\u7d50\u675f\u5f8c 3 \u79d2\uff0c\u4f60\u7684\u6cd5\u8853\u7b97\u80cc\u523a',{post:invEnd(()=>win('spellBack',3))}),
  M('\u6697\u8755\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u4e0a\u7684\u6bd2\u6bcf\u79d2\u50b7\u5bb3 +20%',{post:c=>win('dflagPoison',15,{v:.2})})],
 '\u8840\u7130\u8853\u58eb':[
  M('\u8840\u7130\u5f48','\u6263 3% HP \u4ee3\u66ff MP\uff0c+30%',{pre:c=>{payHp(.03);c.add(.3);player.mp=Math.min(player.mmp,N(player.mp)+Math.ceil(N(player.mmp)*.08));}}),
  M('\u7130\u8840\u8b77\u7532','\u8b77\u76fe\u91cf\u6539\u6210\u4f60\u5df2\u640d\u5931 HP \u7684 30%\uff08\u81f3\u5c11 15%\uff09',{post:lostTop(.3)}),
  M('\u707c\u8840','\u4e3b\u76ee\u6a19\u71c3\u71d2 8 \u79d2\uff0c\u6bcf\u79d2 40%',{post:c=>pushDot(c.t,B()*.4,8,'fire')}),
  M('\u8840\u7130\u98a8\u66b4','\u6bcf\u6253\u4e2d\u4e00\u96bb +3 \u6012',{post:c=>R.addRage(3*c.hitList.length)}),
  M('\u71c3\u8840\u4e0d\u5c48','\u671f\u9593 HP \u4e0d\u6703\u6389\u5230 1 \u4ee5\u4e0b',{post:c=>buff(player,'hpFloor',1,8,'v2floor')}),
  M('\u711a\u5fc3\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u7de9\u901f 15%',{post:eye({at:.15,sl:.15})}),
  M('\u8840\u7130\u7206\u88c2','\u72c2\u6012\u4e2d +30%',{pre:c=>{if(R.raging())c.add(.3);}}),
  M('\u6d74\u706b','\u56de\u5fa9\u91cf\u6539\u6210 25%',{post:c=>{for(const x of team())healTo(x,mhp(x)*.10);}}),
  M('\u8840\u7130\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u706b\u5c6c\u6027\u50b7\u5bb3 +15%',{post:c=>win('dflagFire',15,{v:.15,e:'fire'})})],
 '\u9f8d\u8a9e\u6cd5\u5e2b':[
  M('\u9f8d\u541f\u5f48','+2 \u6dfa\u525d\u843d',{post:c=>R.addWeakL(c.t,2)}),
  M('\u9f8d\u8a9e\u7d50\u754c','\u4e3b\u76ee\u6a19\u6bcf\u5c64\u6dfa\u525d\u843d\u8b93\u8b77\u76fe +1%',{post:shieldPerWeak(.01)}),
  M('\u56de\u97ff','\u4f60\u7684\u4e0b\u4e00\u62db\u6cd5\u8853\u518d\u653e\u4e00\u6b21\uff0850%\uff09',{post:c=>win('echoNext',30,{v:.5})}),
  M('\u9f8d\u8a9e\u7206\u88c2','\u6bcf\u96bb +1 \u6dfa\u525d\u843d',{post:eachHit(t=>R.addWeakL(t,1))}),
  M('\u9f8d\u9c57\u6cd5\u8863','\u671f\u9593\u5168\u968a\u9b54\u9632 +30',{post:c=>{for(const x of team())buff(x,'mr',30,8,'v2mr');}}),
  M('\u9f8d\u541f\u4e4b\u773c','\u653b\u901f \u221215%',{post:eye({as:.15})}),
  M('\u9f8d\u541f\u7d42\u7ae0','\u6bcf\u5c64\u6dfa\u525d\u843d +8%\uff08\u6700\u591a +24%\uff09\uff0c\u6253\u5b8c\u6e05\u7a7a',{pre:c=>c.add(Math.min(.24,.08*R.weakL(c.t))),post:c=>R.clearWeakL(c.t)}),
  M('\u9f8d\u8a9e\u4e0d\u673d','\u7121\u6575\u671f\u9593\u6bcf\u62db\u6cd5\u8853\u56de\u97ff\u4e00\u6b21\uff0830%\uff09',{post:c=>win('echoAll',2,{v:.3})}),
  M('\u9f8d\u541f\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5c0d\u6709\u6dfa\u525d\u843d\u7684\u76ee\u6a19\u9b54\u6cd5\u50b7\u5bb3 +10%',{post:c=>win('dflagWeakMagic',15,{v:.10})})],
 '\u5e7b\u5922\u7de8\u7e54\u8005':[
  M('\u5e7b\u5922\u5f48','\u66ff\u8eab\u540c\u6642\u65bd\u653e\u4e00\u6b21\uff0830%\uff09',{post:echo(.3)}),
  M('\u5922\u7d17','\u8b77\u76fe\u671f\u9593\u65bd\u6cd5\u4e0d\u6703\u88ab\u6253\u65b7',{post:shieldWin('noBreak')}),
  M('\u5922\u9b58','\u4e3b\u76ee\u6a19\u7761 3 \u79d2\uff08\u982d\u76ee\u6539\u6210\u7de9\u901f 30%\uff09',{post:c=>hard(c.t,'sleep',3)}),
  M('\u5e7b\u5922\u6f6e','\u66ff\u8eab\u5404\u88dc\u4e00\u6b21\uff0830%\uff09',{post:echo(.3,nDec)}),
  M('\u5922\u5883\u5b88\u8b77','\u671f\u9593\u6575\u4eba\u7684\u653b\u64ca 20% \u6253\u5230\u66ff\u8eab',{post:c=>win('decoyTake',8,{v:.2})}),
  M('\u8ff7\u5922\u4e4b\u773c','\u7de9\u901f 15%\u3001\u653b\u901f \u221215%',{post:eye({sl:.15,as:.15})}),
  M('\u7de8\u7e54\u7d42\u7ae0','\u6bcf\u500b\u66ff\u8eab +15%',{pre:c=>c.add(.15*R.decoys())}),
  M('\u5922\u4e2d\u7526\u9192','\u7121\u6575\u7d50\u675f\u6642\u591a\u4e00\u500b\u66ff\u8eab',{post:invEnd(()=>R.addDecoy())}),
  M('\u5e7b\u5922\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u65bd\u6cd5\u88ab\u6253\u65b7\u6642\u4e0d\u640d\u5931 MP',{post:c=>win('noBreakMp',15)})],
 
 '\u6697\u8a93\u885b':[
  M('\u6697\u8a93\u523a','\u7b97\u80cc\u523a\uff1b+1 \u501f\u528d\u8a93',{pre:backHit,post:c=>R.addBoath(1)}),
  M('\u6697\u5f71\u4e4b\u76fe','\u8b77\u76fe\u671f\u9593\u6bcf\u8ff4\u907f\u4e00\u6b21 +1 \u501f\u528d\u8a93',{post:shieldWin('dodgeBoath')}),
  M('\u8a93\u7d04\u5f71\u523a','\u501f\u528d\u8a93\u6bcf\u5c64 +10%',{pre:c=>c.add(.10*R.boath())}),
  M('\u6697\u8a93\u65cb\u5203','\u6bcf\u96bb\u4e0a 1 \u5c64\u6bd2',{post:eachHit(t=>addPoison(t,1))}),
  M('\u5f71\u885b','\u671f\u9593\u4f60\u66ff HP \u6700\u4f4e\u7684\u968a\u53cb\u627f\u53d7 50% \u50b7\u5bb3',{post:c=>win('cover',8,{v:.5,low:1})}),
  M('\u5a01\u5f71\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u7de9\u901f 15%',{post:eye({at:.15,sl:.15})}),
  M('\u6697\u8a93\u65b7\u7f6a','\u7b97\u80cc\u523a\uff0c+25%',{pre:c=>{backHit(c);c.add(.25);}}),
  M('\u8a93\u5f71\u91cd\u751f','\u7121\u6575\u7d50\u675f\u5f8c 5 \u79d2\u8ff4\u907f +30',{post:invEnd(()=>buff(player,'dodge',30,5,'v2oathShadow'))}),
  M('\u6697\u8a93\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u53d7\u5230\u7684\u7206\u64ca\u50b7\u5bb3 \u221220%',{post:c=>win('dflagCritCut',15,{v:.2})})],
 '\u591c\u5e55\u5bc6\u4f7f':[
  M('\u5bc6\u4ee4\u523a\u6bba','\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19\u7b97\u80cc\u523a',{pre:c=>{if(R.isFlag(c.t))backHit(c);}}),
  M('\u591c\u5e55\u8b77\u9001','\u8b77\u9001\u5c0d\u8c61\u62ff\u5230\u7684\u8b77\u76fe ×2',{post:c=>{const x=escort();if(x)shieldTo(x,mhp(x)*.15,10);}}),
  M('\u6697\u6bba\u4ee4','\u63d2\u5c0f\u738b\u65d7 8 \u79d2\uff0c\u5168\u968a\u5c0d\u5b83\u7206\u64ca\u50b7\u5bb3 +15%',{post:c=>{R.plant(c.t,8);debuffMain(c.t,'critVuln',.15,8);}}),
  M('\u591c\u5e55\u7a81\u8972','\u6253\u4e2d\u7684\u90fd\u63d2\u4e0a 4 \u79d2\u5c0f\u738b\u65d7',{post:plantHit(4)}),
  M('\u5bc6\u4f7f\u6597\u7bf7','\u671f\u9593\u8b77\u9001\u5c0d\u8c61\u53d7\u5230\u7684\u50b7\u5bb3\u518d \u221250%',{post:c=>{const x=escort();if(x)buff(x,'reduction2',.5,8,'v2escort');}}),
  M('\u591c\u5e55\u4e4b\u773c','\u653b\u901f \u221215%\u3001\u653b\u64ca\u529b \u221215%',{post:eye({as:.15,at:.15})}),
  M('\u591c\u5e55\u88c1\u6c7a','\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19 +40%',{pre:c=>{if(R.isFlag(c.t))c.add(.4);}}),
  M('\u591c\u4e2d\u5bc6\u7d04','\u8b77\u9001\u5c0d\u8c61\u53e6\u5916\u518d\u56de 15% HP',{post:c=>{const x=escort();if(x)healTo(x,mhp(x)*.15);}}),
  M('\u5bc6\u4f7f\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u7684\u80cc\u523a\u8207\u7206\u64ca\u50b7\u5bb3 +10%',{post:c=>{teamBuffFlag('critDamage',10);win('dflagBack',15,{v:.10});}})],
 '\u6708\u5f71\u7375\u5203':[
  M('\u6708\u5f71\u523a','\u5fc5\u4e2d\u800c\u4e14\u5fc5\u5b9a\u7206\u64ca',{pre:c=>{c.sure=1;c.add(critX());}}),
  M('\u6708\u5149\u7d17','\u8b77\u76fe\u671f\u9593\u8ff4\u907f +30',{post:c=>buff(player,'dodge',30,10,'v2cloak')}),
  M('\u7375\u5203\u6a19\u8a18','\u4e3b\u76ee\u6a19 8 \u79d2\u53d7\u5230\u7684\u7cbe\u9748\u8ffd\u64ca\u50b7\u5bb3 +50%',{post:c=>win('spiritVuln',8,{t:c.t,v:.5})}),
  M('\u6708\u5f71\u7a7f\u7a7a','\u6bcf\u96bb\u90fd\u6709\u4e00\u6b21\u7cbe\u9748\u8ffd\u64ca\uff0830%\uff09',{post:eachHit((t,c)=>{if(live(t))spiritHit(t,B()*c.scale*.3);})}),
  M('\u6708\u4e0b\u75be\u8d70','\u671f\u9593\u8ff4\u907f +40\uff0c\u79fb\u52d5\u6642\u4e0d\u4e2d\u65b7\u653b\u64ca',{post:c=>{buff(player,'dodge',40,8,'v2dodge');win('moveAttack',8);}}),
  M('\u6708\u5f71\u5929\u8a85','\u7de9\u901f 15%',{post:eye({sl:.15})}),
  M('\u7375\u5203\u66b4\u70c8','\u7b97\u80cc\u523a\uff0c+30%',{pre:c=>{backHit(c);c.add(.3);}}),
  M('\u6708\u5f71\u518d\u81e8','\u7121\u6575\u7d50\u675f\u5f8c 3 \u79d2\uff0c\u4f60\u7684\u653b\u64ca\u90fd\u7b97\u80cc\u523a',{post:invEnd(()=>win('allBack',3))}),
  M('\u6708\u5f71\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u547d\u4e2d +20',{post:c=>teamBuffFlag('hit',20)})],
 '\u79d8\u6bd2\u8853\u58eb':[
  M('\u79d8\u6bd2\u523a','\u9b54\u6cd5\u6bd2\uff1b\u9644 3 \u5c64\u6bd2',{ch:'magic',post:c=>addPoison(c.t,3)}),
  M('\u6bd2\u6cd5\u5c4f\u969c','\u8b77\u76fe\u671f\u9593\u9b54\u9632 +30',{post:c=>buff(player,'mr',30,10,'v2mr')}),
  M('\u6bd2\u5492','\u76ee\u6a19\u6bcf\u5c64\u6bd2\u8b93\u5b83\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 +3%\uff088 \u79d2\uff09',{post:c=>debuffMain(c.t,'magicVuln',.03*poison(c.t),8)}),
  M('\u6bd2\u9727\u6cd5\u9663','\u6bcf\u96bb 2 \u5c64\u6bd2\uff0c\u5c0f\u5143\u7d20\u8f2a\u76e4 +1 \u5c64',{post:c=>{for(const t of c.hitList)addPoison(t,2);R.addWheel(1);}}),
  M('\u79d8\u6cd5\u96b1\u8eab','\u671f\u9593\u8ff4\u907f +30',{post:c=>buff(player,'dodge',30,8,'v2dodge')}),
  M('\u6bd2\u8755\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u7de9\u901f 15%',{post:eye({at:.15,sl:.15})}),
  M('\u79d8\u6bd2\u7206\u767c','\u6bcf\u96bb\u8eab\u4e0a\u7684\u6bd2\u5269\u4e0b\u7684\u50b7\u5bb3 ×1.2 \u4e00\u6b21\u7d50\u7b97',{post:eachHit(t=>{if(live(t))settlePoison(t,1.2);})}),
  M('\u6bd2\u6cd5\u4e0d\u673d','\u7121\u6575\u671f\u9593\u65bd\u6cd5\u4e0d\u8017 MP',{post:c=>win('freeMp',2)}),
  M('\u79d8\u6bd2\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5c0d\u4e2d\u6bd2\u76ee\u6a19\u7684\u9b54\u6cd5\u50b7\u5bb3 +10%',{post:c=>win('dflagPoisonMagic',15,{v:.10})})],
 '\u8840\u722a\u72c2\u5f92':[
  M('\u8840\u722a\u6495\u88c2','\u6263 3% HP\uff0c+30%\uff1b\u6d41\u8840 5 \u79d2\uff0c\u6bcf\u79d2 30%',{pre:c=>{payHp(.03);c.add(.3);},post:c=>pushDot(c.t,B()*.3,5,'bleed')}),
  M('\u8840\u8089\u4e4b\u76fe','\u8b77\u76fe\u91cf\u6539\u6210\u4f60\u5df2\u640d\u5931 HP \u7684 30%\uff08\u81f3\u5c11 15%\uff09',{post:lostTop(.3)}),
  M('\u55dc\u8840','\u56de\u9019\u4e00\u64ca 8% \u7684 HP',{post:c=>healTo(player,c.res*.08)}),
  M('\u8840\u722a\u65cb\u98a8','\u6bcf\u6253\u4e2d\u4e00\u96bb +3 \u6012',{post:c=>R.addRage(3*c.hitList.length)}),
  M('\u72c2\u5f92\u4e4b\u8840','\u671f\u9593\u4f60\u53d7\u5230\u7684\u50b7\u5bb3 30% \u8f49\u6210\u6012',{post:c=>win('hurtRage',8,{v:.3})}),
  M('\u8840\u543c\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u653b\u901f \u221215%',{post:eye({at:.15,as:.15})}),
  M('\u8840\u722a\u7d55\u6bba','\u72c2\u6012\u4e2d\u7b97\u80cc\u523a\uff0c+30%',{pre:c=>{if(R.raging()){backHit(c);c.add(.3);}}}),
  M('\u8840\u50b5\u91cd\u751f','\u56de\u5fa9\u91cf\u6539\u6210 25%',{post:c=>{for(const x of team())healTo(x,mhp(x)*.10);}}),
  M('\u8840\u722a\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5438\u8840 +2%',{post:c=>teamBuffFlag('leech2',.02)})],
 '\u8755\u9f8d\u7375\u624b':[
  M('\u8755\u9f8d\u523a','+2 \u6dfa\u525d\u843d\u30012 \u5c64\u6bd2',{post:c=>{R.addWeakL(c.t,2);addPoison(c.t,2);}}),
  M('\u9f8d\u8755\u8b77\u7532','\u8b77\u76fe\u671f\u9593\u6253\u4f60\u7684\u602a +1 \u6dfa\u525d\u843d',{post:shieldWin('hitBackWeak')}),
  M('\u6bd2\u9c57\u7206','\u76ee\u6a19\u6bcf\u5c64\u6bd2 +5%\u3001\u6bcf\u5c64\u6dfa\u525d\u843d +8%',{pre:c=>c.add(.05*poison(c.t)+.08*R.weakL(c.t))}),
  M('\u8755\u9f8d\u65cb\u5203','\u6bcf\u96bb +1 \u6dfa\u525d\u843d\u30011 \u5c64\u6bd2',{post:eachHit(t=>{R.addWeakL(t,1);addPoison(t,1);})}),
  M('\u8755\u9c57','\u671f\u9593\u8ff4\u907f +30',{post:c=>buff(player,'dodge',30,8,'v2dodge')}),
  M('\u8755\u9f8d\u4e4b\u773c','\u7de9\u901f 15%\u3001\u653b\u64ca\u529b \u221215%',{post:eye({sl:.15,at:.15})}),
  M('\u8755\u9f8d\u7d42\u7d50','\u6536\u5272\u6dfa\u525d\u843d\uff0c\u540c\u6642\u628a\u6bd2\u5269\u4e0b\u7684\u50b7\u5bb3\u4e00\u6b21\u7d50\u7b97',{pre:c=>{if(R.weakL(c.t)>=3)c.add(.4);},post:c=>{R.clearWeakL(c.t);emit('harvest',{t:c.t});if(live(c.t))settlePoison(c.t);}}),
  M('\u8755\u9f8d\u518d\u8d77','\u7121\u6575\u7d50\u675f\u6642\u5168\u90e8\u6575\u4eba\u4e0a 2 \u5c64\u6bd2',{post:invEnd(()=>{for(const m of zone('magic'))addPoison(m,2);})}),
  M('\u8755\u9f8d\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5c0d\u540c\u6642\u4e2d\u6bd2\u53c8\u6709\u6dfa\u525d\u843d\u7684\u76ee\u6a19 +12%',{post:c=>win('dflagPoisonWeak',15,{v:.12})})],
 '\u5f71\u93e1\u6bba\u624b':[
  M('\u5f71\u93e1\u523a','\u66ff\u8eab\u540c\u6642\u523a\u4e00\u6b21\uff0830%\uff09\uff0c\u7b97\u80cc\u523a',{pre:backHit,post:echo(.3)}),
  M('\u93e1\u5f71','\u8b77\u76fe\u671f\u9593\u6575\u4eba\u7684\u653b\u64ca 20% \u6253\u5230\u66ff\u8eab',{post:shieldWin('decoyTake',{v:.2})}),
  M('\u7cbe\u795e\u88dc\u5200','\u76ee\u6a19 HP \u4f4e\u65bc 30% \u6642 +50%',{pre:c=>{if(c.t&&hp(c.t)<mhp(c.t)*.3)c.add(.5);}}),
  M('\u5f71\u93e1\u4e82\u821e','\u66ff\u8eab\u5404\u88dc\u4e00\u5200\uff0830%\uff09',{post:echo(.3,nDec)}),
  M('\u93e1\u4e2d\u96b1\u8eab','\u671f\u9593\u8ff4\u907f +40',{post:c=>buff(player,'dodge',40,8,'v2dodge')}),
  M('\u5fc3\u9b58\u4e4b\u773c','\u653b\u901f \u221215%\u3001\u7de9\u901f 15%',{post:eye({as:.15,sl:.15})}),
  M('\u842c\u93e1\u6bba','\u6bcf\u500b\u66ff\u8eab +15%',{pre:c=>c.add(.15*R.decoys())}),
  M('\u5f71\u93e1\u91cd\u751f','\u7121\u6575\u7d50\u675f\u6642\u591a\u4e00\u500b\u66ff\u8eab',{post:invEnd(()=>R.addDecoy())}),
  M('\u5f71\u93e1\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5c0d HP \u4f4e\u65bc 30% \u7684\u76ee\u6a19 +15%',{post:c=>win('dflagLow',15,{v:.15})})],
 
 '\u9435\u58c1\u7834\u9663\u8005':[
  M('\u7834\u9663\u91cd\u64ca','\u5fc5\u5b9a\u91cd\u64ca\uff1b+1 \u501f\u528d\u8a93',{pre:c=>c.add(.5),post:c=>R.addBoath(1)}),
  M('\u9435\u58c1','\u4f60\u81ea\u5df1\u62ff\u5230\u7684\u8b77\u76fe ×2',{post:c=>selfShield(.15)}),
  M('\u76fe\u64ca','\u4e3b\u76ee\u6a19\u6688 2 \u79d2\uff08\u982d\u76ee\u6539\u6210\u7de9\u901f 30%\uff09',{post:c=>hard(c.t,'stun',2)}),
  M('\u7834\u9663\u885d\u92d2','\u6253\u4e2d\u7684\u6575\u4eba 8 \u79d2\u53ea\u6253\u4f60\u3014\u6b21\u5143\uff1a\u5834\u4e0a 2 \u96bb\u3015',{post:c=>{const l=K.freeMode()?c.hitList:front2();for(const t of l)taunt(t,8);}}),
  M('\u9435\u58c1\u9663','\u671f\u9593\u4f60\u66ff\u5168\u968a\u627f\u53d7 30% \u50b7\u5bb3',{post:c=>win('cover',8,{v:.3})}),
  M('\u9707\u5730\u4e4b\u773c','\u653b\u901f \u221215%\u3001\u653b\u64ca\u529b \u221215%',{post:eye({as:.15,at:.15})}),
  M('\u7834\u9663\u88c1\u6c7a','\u501f\u528d\u8a93\u6bcf\u5c64 +10%',{pre:c=>c.add(.10*R.boath())}),
  M('\u4e0d\u7834\u4e4b\u58c1','\u7121\u6575\u7d50\u675f\u6642\u4f60\u62ff\u5230 20% \u8b77\u76fe',{post:invEnd(()=>shieldTo(player,mhp(player)*.2,10))}),
  M('\u9435\u58c1\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u53d7\u5230\u7684\u91cd\u64ca\u50b7\u5bb3 \u221230%',{post:c=>win('dflagHeavyCut',15,{v:.3})})],
 '\u6230\u65d7\u7d71\u9818':[
  M('\u7d71\u9818\u6230\u65a7','\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19 +25%',{pre:c=>{if(R.isFlag(c.t))c.add(.25);}}),
  M('\u6230\u65d7\u4e4b\u76fe','\u5b88\u885b\u4e5f\u62ff\u5230\u8b77\u76fe',{post:c=>{for(const g of guards())shieldTo(g,mhp(g)*.15,10);}}),
  M('\u96c6\u706b\u865f\u4ee4','\u63d2\u5c0f\u738b\u65d7 8 \u79d2\uff0c\u5168\u968a\u5c0d\u5b83\u91cd\u64ca\u50b7\u5bb3 +20%',{post:c=>{R.plant(c.t,8);win('heavyFlag',8,{t:c.t,v:.2});}}),
  M('\u865f\u4ee4\u885d\u92d2','\u6253\u4e2d\u7684\u90fd\u63d2\u4e0a 4 \u79d2\u5c0f\u738b\u65d7',{post:plantHit(4)}),
  M('\u7d71\u9818\u4e4b\u5a01','\u671f\u9593\u6bcf\u6709\u968a\u53cb\u6253\u4e2d\u5c0f\u738b\u65d7\u76ee\u6a19\uff0c\u4f60 +2 \u6012',{post:c=>win('flagRage',8)}),
  M('\u865f\u4ee4\u4e4b\u773c','\u653b\u64ca\u529b \u221215%',{post:eye({at:.15})}),
  M('\u7d71\u9818\u4e4b\u6012','\u72c2\u6012\u4e2d\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19 +40%',{pre:c=>{if(R.raging()&&R.isFlag(c.t))c.add(.4);}}),
  M('\u6230\u65d7\u4e0d\u5012','\u7121\u6575\u7d50\u675f\u6642\u6eff\u6012',{post:invEnd(()=>R.fullRage())}),
  M('\u7d71\u9818\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19 +10%',{post:c=>win('dflagFlag',15,{v:.10})})],
 '\u7378\u9748\u9b25\u58eb':[
  M('\u7378\u9748\u91cd\u64ca','\u5bf5\u7269\u540c\u6642\u653b\u64ca\u4e00\u6b21\uff08100%\uff09',{post:c=>{const x=firstPet();if(x)dmg(c.t,B()*c.scale,c.kind,c.s,x);}}),
  M('\u7378\u76ae\u4e4b\u76fe','\u5bf5\u7269\u62ff\u5230\u7684\u8b77\u76fe ×2',{post:c=>{for(const x of pets())shieldTo(x,mhp(x)*.15,10);}}),
  M('\u7378\u9748\u4e4b\u543c','\u5bf5\u7269 8 \u79d2\u50b7\u5bb3 +30%',{post:c=>{for(const x of pets())buff(x,'damage',.3,8,'v2roar');}}),
  M('\u91ce\u6027\u5929\u8a85','\u5bf5\u7269\u5404\u88dc\u4e00\u6b21\uff0850%\uff09',{post:c=>{for(const x of pets())for(const t of c.hitList)if(live(t))dmg(t,B()*c.scale*.5,c.kind,c.s,x);}}),
  M('\u91ce\u6027\u5b88\u8b77','\u671f\u9593\u5bf5\u7269\u53d7\u5230\u7684\u50b7\u5bb3\u518d \u221250%',{post:c=>{for(const x of pets())buff(x,'reduction2',.5,8,'v2wild');}}),
  M('\u91ce\u6027\u4e4b\u773c','\u7de9\u901f 15%\u3001\u653b\u901f \u221215%',{post:eye({sl:.15,as:.15})}),
  M('\u7378\u9748\u4e4b\u6012','\u6bcf\u96bb\u51fa\u6230\u5bf5\u7269 +10%',{pre:c=>c.add(.10*pets().length)}),
  M('\u7fa4\u7378\u5fa9\u7526','\u5012\u4e0b\u7684\u5bf5\u7269\u7acb\u523b\u7ad9\u8d77\u4f86',{post:c=>{try{for(const x of (API().pets(player)||[]))if(x&&(x._downed||x.dead||hp(x)<=0)){x._downed=false;x.dead=false;x._dead=false;if(x.curHp!=null)x.curHp=Math.max(1,Math.floor(mhp(x)*.15));else x.hp=Math.max(1,Math.floor(mhp(x)*.15));}}catch(e){}}}),
  M('\u7378\u9748\u9f8d\u65d7','\u65d7\u4e0b\u5bf5\u7269\u50b7\u5bb3 +15%',{post:c=>{for(const x of pets())if(inDFlagAt(x))buff(x,'damage',.15,15,'v2petflag');}})],
 '\u7b26\u6587\u6230\u72c2':[
  M('\u7b26\u6587\u9f8d\u606f','\u5c6c\u6027\u7167\u5c0f\u5143\u7d20\u8f2a\u76e4\u7684\u4e0b\u4e00\u683c\uff1b\u6bcf 10 \u6012 +5%\uff08\u6700\u591a +50%\uff09',{ele:()=>R.nextWheel(),pre:c=>c.add(Math.min(.5,.05*Math.floor(R.rage()/10)))}),
  M('\u7b26\u7532\u9f8d\u9c57','\u8b77\u76fe\u523b\u4e0a\u76ee\u524d\u7684\u5143\u7d20\uff0c\u88ab\u90a3\u4e00\u7a2e\u5c6c\u6027\u6253\u5230\u6642\u8b77\u76fe\u91cf ×2',{post:c=>win('eleShield',10,{e:R.nextWheel(),shield:1})}),
  M('\u523b\u5370\u9f8d\u6d8e','\u5c0f\u5143\u7d20\u8f2a\u76e4\u76f4\u63a5 +2 \u5c64',{post:c=>R.addWheel(2)}),
  M('\u7b26\u6587\u9f8d\u6f6e','\u5206\u6210\u706b\u6c34\u98a8\u5730\u56db\u6bb5\u5404 25%\uff0c\u5404\u5403\u5404\u7684\u76f8\u524b',{split4:1}),
  M('\u72c2\u7b26\u9f8d\u7ffc','\u671f\u9593\u4f60\u6bcf\u640d\u5931 1% HP +1 \u6012',{post:c=>win('lostRage',8,{per:.01,v:1,acc:0})}),
  M('\u788e\u7b26\u9f8d\u773c','\u653b\u901f \u221215%\u3001\u653b\u64ca\u529b \u221215%\uff1b\u5143\u7d20\u8f2a\u76e4\u6eff\u5c64\u6642\u6539\u6210\u706b\u6c34\u98a8\u5730\u6297\u6027\u5404 \u221220',{post:c=>{if(R.wheel()>=3){for(const t of zone('magic'))for(const e of ELS)debuffMain(t,'eleRes_'+e,20,8);}else eye({as:.15,at:.15})(c);}}),
  M('\u7b26\u6587\u9f8d\u7687','\u72c2\u6012\u4e2d\u65bd\u653e\uff0c\u7acb\u523b\u89f8\u767c\u4e00\u6b21\u5c0f\u5143\u7d20\u7206\u767c',{post:c=>{if(R.raging())wheelBurst();}}),
  M('\u6230\u9b42\u9f8d\u9b42','\u4f60\u7acb\u523b\u6eff\u6012',{post:c=>R.fullRage()}),
  M('\u7b26\u6230\u9f8d\u65d7','\u65d7\u5728\u5834\u6642\uff0c\u5143\u7d20\u8f2a\u76e4\u6bcf\u5c64\u8b93\u5168\u968a\u90a3\u4e00\u7a2e\u5c6c\u6027\u50b7\u5bb3 +5%',{post:c=>win('dflagWheel',15,{v:.05})})],
 '\u5f71\u722a\u72c2\u5f92':[
  M('\u5f71\u722a\u91cd\u64ca','\u7b97\u80cc\u523a\uff1b\u7206\u64ca\u50b7\u5bb3 +30%',{pre:c=>{backHit(c);c.add(.3);}}),
  M('\u5f71\u7532','\u8b77\u76fe\u671f\u9593\u8ff4\u907f +30',{post:c=>buff(player,'dodge',30,10,'v2cloak')}),
  M('\u722a\u6bd2','\u9644 3 \u5c64\u6bd2',{post:c=>addPoison(c.t,3)}),
  M('\u5f71\u722a\u65cb\u98a8','\u6bcf\u96bb\u4e0a 1 \u5c64\u6bd2',{post:eachHit(t=>addPoison(t,1))}),
  M('\u5f71\u4e4b\u72c2\u821e','\u671f\u9593\u8ff4\u907f +40\uff0c\u6bcf\u8ff4\u907f\u4e00\u6b21 +3 \u6012',{post:c=>{buff(player,'dodge',40,8,'v2dodge');win('dodgeRage',8);}}),
  M('\u5f71\u5a01\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u653b\u901f \u221215%',{post:eye({at:.15,as:.15})}),
  M('\u5f71\u722a\u7d55\u6bba','\u72c2\u6012\u4e2d\u7b97\u80cc\u523a\uff0c+30%',{pre:c=>{if(R.raging()){backHit(c);c.add(.3);}}}),
  M('\u5f71\u4e2d\u518d\u8d77','\u7121\u6575\u7d50\u675f\u5f8c 3 \u79d2\uff0c\u4f60\u7684\u653b\u64ca\u90fd\u7b97\u80cc\u523a',{post:invEnd(()=>win('allBack',3))}),
  M('\u5f71\u722a\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u8ff4\u907f +15',{post:c=>teamBuffFlag('dodge',15)})],
 '\u9f8d\u8840\u7834\u8ecd':[
  M('\u7834\u8ecd\u65a7','+2 \u6dfa\u525d\u843d',{post:c=>R.addWeakL(c.t,2)}),
  M('\u9f8d\u8840\u7532','\u4e3b\u76ee\u6a19\u6bcf\u5c64\u6dfa\u525d\u843d\u8b93\u8b77\u76fe +2%',{post:shieldPerWeak(.02)}),
  M('\u65b7\u9c57\u91cd\u64ca','\u6dfa\u525d\u843d\u6eff 3 \u5c64\u6642\u6536\u5272\uff0c\u9019\u4e00\u64ca +40%',{pre:c=>{if(R.weakL(c.t)>=3){c.add(.4);R.clearWeakL(c.t);emit('harvest',{t:c.t});}}}),
  M('\u7834\u8ecd\u65cb\u65a7','\u6bcf\u96bb +1 \u6dfa\u525d\u843d',{post:eachHit(t=>R.addWeakL(t,1))}),
  M('\u9f8d\u8840\u4e0d\u5c48','\u671f\u9593 HP \u4e0d\u6703\u6389\u5230 1 \u4ee5\u4e0b',{post:c=>buff(player,'hpFloor',1,8,'v2floor')}),
  M('\u9f8d\u562f\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u7de9\u901f 15%',{post:eye({at:.15,sl:.15})}),
  M('\u7834\u8ecd\u6536\u5272','\u6bcf\u5c64\u6dfa\u525d\u843d +8%\uff0c\u6253\u5b8c\u6e05\u7a7a\uff0c\u6bcf\u6e05\u6389\u4e00\u5c64 +10 \u6012',{pre:c=>{c.w=R.weakL(c.t);c.add(.08*c.w);},post:c=>{R.clearWeakL(c.t);R.addRage(10*N(c.w));}}),
  M('\u9f8d\u8840\u91cd\u751f','\u56de\u5fa9\u91cf\u6539\u6210 25%',{post:c=>{for(const x of team())healTo(x,mhp(x)*.10);}}),
  M('\u7834\u8ecd\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u91cd\u64ca\u50b7\u5bb3 +15%',{post:c=>win('dflagHeavy',15,{v:.15})})],
 '\u5e7b\u7532\u5de8\u4eba':[
  M('\u5e7b\u7532\u91cd\u64ca','\u66ff\u8eab\u540c\u6642\u780d\u4e00\u6b21\uff0830%\uff09',{post:echo(.3)}),
  M('\u5e7b\u7532','\u8b77\u76fe\u671f\u9593\u4f60\u53d7\u5230\u7684\u6cd5\u8853\u50b7\u5bb3 \u221230%',{post:shieldWin('selfMagicCut',{v:.3})}),
  M('\u788e\u5e7b','\u62d4\u6389\u4e3b\u76ee\u6a19\u8eab\u4e0a 1 \u500b\u589e\u76ca',{post:c=>dispel(c.t)}),
  M('\u5de8\u4eba\u8e10\u8e0f','\u66ff\u8eab\u5404\u88dc\u4e00\u6b21\uff0830%\uff09',{post:echo(.3,nDec)}),
  M('\u5e7b\u7532\u4e4b\u58c1','\u671f\u9593\u5168\u968a\u53d7\u5230\u7684\u6cd5\u8853\u50b7\u5bb3\u518d \u221220%',{post:c=>win('magicCut2',8,{v:.2,team:1})}),
  M('\u5de8\u5f71\u4e4b\u773c','\u653b\u901f \u221215%\u3001\u7de9\u901f 15%',{post:eye({as:.15,sl:.15})}),
  M('\u5e7b\u7532\u5de8\u64ca','\u6bcf\u500b\u66ff\u8eab +15%',{pre:c=>c.add(.15*R.decoys())}),
  M('\u5e7b\u7532\u91cd\u751f','\u7121\u6575\u7d50\u675f\u6642\u591a\u4e00\u500b\u66ff\u8eab',{post:invEnd(()=>R.addDecoy())}),
  M('\u5e7b\u7532\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u88ab\u6cd5\u8853\u63a7\u5236\u7684\u6642\u9593 \u221230%',{post:c=>teamBuffFlag('control',.3)})],
 
 '\u9f8d\u76fe\u5b88\u671b':[
  M('\u9f8d\u76fe\u93c8\u64ca','+2 \u525d\u843d\u3001+1 \u501f\u528d\u8a93',{post:c=>{R.addWeakB(c.t,2);R.addBoath(1);}}),
  M('\u9f8d\u9c57\u76fe','\u4f60\u81ea\u5df1\u62ff\u5230\u7684\u8b77\u76fe ×2',{post:c=>selfShield(.15)}),
  M('\u76fe\u93c8\u675f\u7e1b','\u4e3b\u76ee\u6a19\u5b9a\u8eab 3 \u79d2\uff08\u982d\u76ee\u6539\u6210\u7de9\u901f 30%\uff09',{post:c=>hard(c.t,'bind',3)}),
  M('\u9f8d\u76fe\u6a6b\u6383','\u6bcf\u96bb +1 \u525d\u843d',{post:eachHit(t=>R.addWeakB(t,1))}),
  M('\u5b88\u671b\u4e4b\u8a93','\u671f\u9593\u9006\u9c57\u53cd\u5f48\u7684\u91cf +50%',{post:c=>win('reflectUp',8,{v:.5})}),
  M('\u76fe\u5a01\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u653b\u901f \u221215%',{post:eye({at:.15,as:.15})}),
  M('\u9f8d\u76fe\u6536\u5272','\u501f\u528d\u8a93\u6bcf\u5c64 +10%',{pre:c=>c.add(.10*R.boath())}),
  M('\u5b88\u671b\u4e0d\u5012','\u7121\u6575\u7d50\u675f\u6642\u4f60\u62ff\u5230 20% \u8b77\u76fe',{post:invEnd(()=>shieldTo(player,mhp(player)*.2,10))}),
  M('\u9f8d\u76fe\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb AC \u221210\u3001\u50b7\u5bb3\u6e1b\u514d +5',{post:c=>{teamBuffFlag('ac',-10);teamBuffFlag('dr',5);}})],
 '\u9f8d\u5ead\u65d7\u624b':[
  M('\u65d7\u624b\u93c8\u64ca','\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19 +2 \u525d\u843d',{post:c=>{if(R.isFlag(c.t))R.addWeakB(c.t,2);}}),
  M('\u9f8d\u5ead\u4e4b\u76fe','\u5b88\u885b\u4e5f\u62ff\u5230\u8b77\u76fe',{post:c=>{for(const g of guards())shieldTo(g,mhp(g)*.15,10);}}),
  M('\u9f8d\u5ead\u865f\u4ee4','\u63d2\u5c0f\u738b\u65d7 8 \u79d2\uff0c\u5168\u968a\u5c0d\u5b83 +15%',{post:c=>{R.plant(c.t,8);K.addVuln(c.t,'v2prey',.15,8);}}),
  M('\u9f8d\u65d7\u6a6b\u6383','\u6253\u4e2d\u7684\u90fd\u63d2\u4e0a 4 \u79d2\u5c0f\u738b\u65d7',{post:plantHit(4)}),
  M('\u9f8d\u5ead\u5b88\u8b77','\u671f\u9593\u5b88\u885b\u53d7\u5230\u7684\u50b7\u5bb3\u518d \u221250%',{post:c=>{for(const g of guards())buff(g,'reduction2',.5,8,'v2guard');}}),
  M('\u65d7\u5a01\u4e4b\u773c','\u7de9\u901f 15%\u3001\u653b\u64ca\u529b \u221215%',{post:eye({sl:.15,at:.15})}),
  M('\u9f8d\u5ead\u6536\u5272','\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19\u6536\u5272\uff0c+40%',{pre:c=>{if(R.isFlag(c.t)){c.add(.4);R.clearWeakB(c.t);emit('harvest',{t:c.t});}}}),
  M('\u9f8d\u5ead\u518d\u8d77','\u7121\u6575\u7d50\u675f\u6642\u63d2\u4e00\u9762 5 \u79d2\u738b\u65d7',{post:invEnd(()=>{const t=mainT();if(t)R.plant(t,5);for(const m of zone('magic'))K.addVuln(m,'v2flag5',.15,5);})}),
  M('\u9f8d\u5ead\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5c0d\u6709\u525d\u843d\u7684\u76ee\u6a19 +10%',{post:c=>win('dflagWeak',15,{v:.10})})],
 '\u7fe1\u7fe0\u9f8d\u4f7f':[
  M('\u7fe1\u7fe0\u93c8','\u7cbe\u9748\u540c\u6642\u6253\u4e00\u6b21\uff0850%\uff09',{post:c=>spiritHit(c.t,B()*c.scale*.5)}),
  M('\u7fe1\u7fe0\u4e4b\u76fe','\u8b77\u76fe\u671f\u9593\u706b\u6c34\u98a8\u5730\u6297\u6027\u5404 +30',{post:c=>resBuff(30,10,false)}),
  M('\u78a7\u9f8d\u5370\u8a18','\u4e3b\u76ee\u6a19 8 \u79d2\u53d7\u5230\u7684\u7cbe\u9748\u50b7\u5bb3 +50%',{post:c=>win('spiritVuln',8,{t:c.t,v:.5})}),
  M('\u78a7\u9f8d\u6ec5\u754c','\u7cbe\u9748\u5404\u88dc\u4e00\u6b21\uff0830%\uff09',{post:eachHit((t,c)=>{if(live(t))spiritHit(t,B()*c.scale*.3);})}),
  M('\u7fe1\u7fe0\u5e87\u8b77','\u671f\u9593\u5168\u968a\u53d7\u5230\u7684\u5c6c\u6027\u50b7\u5bb3\u518d \u221230%',{post:c=>win('eleCut',8,{v:.3,team:1})}),
  M('\u78a7\u9f8d\u4e4b\u773c','\u7de9\u901f 15%\u3001\u653b\u901f \u221215%',{post:eye({sl:.15,as:.15})}),
  M('\u7fe1\u7fe0\u6536\u5272','\u7cbe\u9748\u5728\u5834\u6642 +20%',{pre:c=>{if(R.spirit())c.add(.2);}}),
  M('\u7fe1\u7fe0\u5fa9\u7526','\u7cbe\u9748\u4e5f\u56de\u6eff HP',{post:c=>{for(const x of comps())if(x.skId&&/elf/.test(x.skId))healTo(x,mhp(x));}}),
  M('\u7fe1\u7fe0\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u98a8\u5c6c\u6027\u50b7\u5bb3 +15%',{post:c=>win('dflagFire',15,{v:.15,e:'wind'})})],
 '\u53e4\u8a9e\u9f8d\u5deb':[
  M('\u53e4\u8a9e\u93c8\u5492','\u9b54\u6cd5\uff1b\u5c6c\u6027\u7167\u5c0f\u5143\u7d20\u8f2a\u76e4\u7684\u4e0b\u4e00\u683c',{ch:'magic',ele:()=>R.nextWheel()}),
  M('\u53e4\u8a9e\u7d50\u754c','\u8b77\u76fe\u671f\u9593\u9b54\u9632 +30',{post:c=>buff(player,'mr',30,10,'v2mr')}),
  M('\u5492\u93c8','\u76ee\u6a19\u6bcf\u5c64\u525d\u843d\u8b93\u5b83\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 +4%\uff088 \u79d2\uff09',{post:c=>debuffMain(c.t,'magicVuln',.04*R.weakB(c.t),8)}),
  M('\u53e4\u8a9e\u98a8\u66b4','\u5c0f\u5143\u7d20\u8f2a\u76e4 +2 \u5c64',{post:c=>R.addWheel(2)}),
  M('\u9f8d\u5deb\u5b88\u8b77','\u671f\u9593\u5168\u968a\u53d7\u5230\u7684\u5c6c\u6027\u50b7\u5bb3\u518d \u221220%',{post:c=>win('eleCut',8,{v:.2,team:1})}),
  M('\u53e4\u5492\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u653b\u901f \u221215%',{post:eye({at:.15,as:.15})}),
  M('\u53e4\u8a9e\u6536\u5272','\u6bcf\u5c64\u525d\u843d +8%\uff0c\u6253\u5b8c\u6e05\u7a7a\uff0c\u6e05\u6389\u7684\u5c64\u6578\u63db\u6210\u5c0f\u5143\u7d20\u8f2a\u76e4\u5c64',{pre:c=>{c.w=R.weakB(c.t);c.add(.08*c.w);},post:c=>{R.clearWeakB(c.t);R.addWheel(Math.min(4,N(c.w)));}}),
  M('\u9f8d\u5deb\u56de\u6d41','\u5168\u968a\u53e6\u5916\u56de 15% MP',{post:c=>{for(const x of team())mpTo(x,.15);}}),
  M('\u53e4\u8a9e\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u9b54\u6cd5\u50b7\u5bb3 +10%',{post:c=>teamBuffFlag('damage',.10,{filter:'magic'})})],
 '\u6697\u9c57\u7375\u6bba\u8005':[
  M('\u6697\u9c57\u93c8\u523a','\u7b97\u80cc\u523a\uff1b+1 \u525d\u843d',{pre:backHit,post:c=>R.addWeakB(c.t,1)}),
  M('\u6697\u9c57\u7532','\u8b77\u76fe\u671f\u9593\u8ff4\u907f +30',{post:c=>buff(player,'dodge',30,10,'v2cloak')}),
  M('\u9c57\u6bd2','\u76ee\u6a19\u6bcf\u5c64\u525d\u843d\u9644 1 \u5c64\u6bd2',{post:c=>addPoison(c.t,R.weakB(c.t))}),
  M('\u6697\u9c57\u65cb\u93c8','\u6bcf\u96bb +1 \u525d\u843d\u30011 \u5c64\u6bd2',{post:eachHit(t=>{R.addWeakB(t,1);addPoison(t,1);})}),
  M('\u9c57\u5f71','\u671f\u9593\u8ff4\u907f +40',{post:c=>buff(player,'dodge',40,8,'v2dodge')}),
  M('\u6697\u9c57\u4e4b\u773c','\u7de9\u901f 15%\u3001\u653b\u64ca\u529b \u221215%',{post:eye({sl:.15,at:.15})}),
  M('\u6697\u9c57\u6536\u5272','\u6536\u5272\uff0c\u540c\u6642\u628a\u6bd2\u5269\u4e0b\u7684\u50b7\u5bb3\u4e00\u6b21\u7d50\u7b97',{pre:c=>{if(R.weakB(c.t)>0){c.add(.6);R.clearWeakB(c.t);emit('harvest',{t:c.t});}},post:c=>{if(live(c.t))settlePoison(c.t);}}),
  M('\u6697\u9c57\u518d\u8d77','\u7121\u6575\u7d50\u675f\u5f8c 3 \u79d2\uff0c\u4f60\u7684\u653b\u64ca\u90fd\u7b97\u80cc\u523a',{post:invEnd(()=>win('allBack',3))}),
  M('\u6697\u9c57\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u8ff4\u907f +10\u3001\u4e0a\u7684\u6bd2\u6bcf\u79d2\u50b7\u5bb3 +10%',{post:c=>{teamBuffFlag('dodge',10);win('dflagPoison',15,{v:.1});}})],
 '\u9f8d\u8840\u72c2\u6230':[
  M('\u8d64\u9c57\u93c8\u65ac','\u6263 3% HP\uff1b+2 \u525d\u843d',{pre:c=>payHp(.03),post:c=>R.addWeakB(c.t,2)}),
  M('\u8840\u9c57\u7532','\u8b77\u76fe\u91cf\u6539\u6210\u4f60\u5df2\u640d\u5931 HP \u7684 30%\uff08\u81f3\u5c11 15%\uff09',{post:lostTop(.3)}),
  M('\u8840\u796d\u93c8','\u4e3b\u76ee\u6a19\u525d\u843d\u76f4\u63a5 +3',{post:c=>R.addWeakB(c.t,3)}),
  M('\u8d64\u9c57\u6a6b\u6383','\u6bcf\u6253\u4e2d\u4e00\u96bb +3 \u6012',{post:c=>R.addRage(3*c.hitList.length)}),
  M('\u9f8d\u8840\u4e0d\u5012','\u671f\u9593 HP \u4e0d\u6703\u6389\u5230 1 \u4ee5\u4e0b',{post:c=>buff(player,'hpFloor',1,8,'v2floor')}),
  M('\u8d64\u9c57\u4e4b\u773c','\u653b\u901f \u221215%',{post:eye({as:.15})}),
  M('\u9f8d\u8840\u6536\u5272','\u72c2\u6012\u4e2d\u6536\u5272 +30%',{pre:c=>{if(R.raging()&&R.weakB(c.t)>0){c.add(.3+.6);R.clearWeakB(c.t);emit('harvest',{t:c.t});}}}),
  M('\u8d64\u9c57\u91cd\u751f','\u56de\u5fa9\u91cf\u6539\u6210 25%',{post:c=>{for(const x of team())healTo(x,mhp(x)*.10);}}),
  M('\u8d64\u9c57\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5438\u8840 +2%',{post:c=>teamBuffFlag('leech2',.02)})],
 '\u5922\u9c57\u884c\u8005':[
  M('\u5922\u9c57\u93c8','\u66ff\u8eab\u540c\u6642\u6253\u4e00\u6b21\uff0830%\uff09',{post:echo(.3)}),
  M('\u5922\u9c57\u5e7b\u76fe','\u8b77\u76fe\u671f\u9593\u6575\u4eba\u7684\u653b\u64ca 20% \u6253\u5230\u66ff\u8eab',{post:shieldWin('decoyTake',{v:.2})}),
  M('\u5922\u9b58\u93c8','\u4e3b\u76ee\u6a19\u7761 3 \u79d2\uff08\u982d\u76ee\u6539\u6210\u7de9\u901f 30%\uff09',{post:c=>hard(c.t,'sleep',3)}),
  M('\u5922\u9c57\u6f6e','\u66ff\u8eab\u5404\u88dc\u4e00\u6b21\uff0830%\uff09',{post:echo(.3,nDec)}),
  M('\u5922\u4e2d\u9c57\u7532','\u671f\u9593\u4f60\u53d7\u5230\u7684\u6cd5\u8853\u50b7\u5bb3 \u221230%',{post:c=>win('selfMagicCut',8,{v:.3})}),
  M('\u5922\u9c57\u4e4b\u773c','\u7de9\u901f 15%\u3001\u653b\u901f \u221215%',{post:eye({sl:.15,as:.15})}),
  M('\u5922\u9c57\u6536\u5272','\u6bcf\u500b\u66ff\u8eab +15%',{pre:c=>c.add(.15*R.decoys())}),
  M('\u5922\u9c57\u91cd\u751f','\u7121\u6575\u7d50\u675f\u6642\u591a\u4e00\u500b\u66ff\u8eab',{post:invEnd(()=>R.addDecoy())}),
  M('\u5922\u9c57\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u88ab\u63a7\u5236\u7684\u6642\u9593 \u221230%',{post:c=>teamBuffFlag('control',.3)})],
 
 '\u93e1\u76fe\u9a0e\u58eb':[
  M('\u93e1\u76fe\u64ca','\u5206\u8eab\u540c\u6642\u6253\u4e00\u6b21\uff0830%\uff09\uff1b+1 \u501f\u528d\u8a93',{post:c=>{echo(.3)(c);R.addBoath(1);}}),
  M('\u93e1\u76fe','\u4f60\u81ea\u5df1\u62ff\u5230\u7684\u8b77\u76fe ×2',{post:c=>selfShield(.15)}),
  M('\u93e1\u53cd','\u4e0b\u4e00\u6b21\u6253\u4f60\u7684\u6cd5\u8853\u6574\u500b\u53cd\u5c04\u56de\u53bb',{post:c=>win('reflectOnce',30)}),
  M('\u93e1\u76fe\u885d\u64ca','\u5206\u8eab\u5404\u88dc\u4e00\u6b21\uff0830%\uff09',{post:echo(.3,nClone)}),
  M('\u93e1\u76fe\u9663','\u671f\u9593\u6bcf\u500b\u5206\u8eab\u66ff\u968a\u53cb\u64cb 1 \u6b21\u653b\u64ca',{post:c=>win('cloneCover',8,{n:R.clones()})}),
  M('\u93e1\u5a01\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u7de9\u901f 15%',{post:eye({at:.15,sl:.15})}),
  M('\u93e1\u76fe\u88c1\u6c7a','\u501f\u528d\u8a93\u6bcf\u5c64 +10%',{pre:c=>c.add(.10*R.boath())}),
  M('\u93e1\u76fe\u4e0d\u788e','\u7121\u6575\u7d50\u675f\u6642\u591a\u4e00\u500b\u5206\u8eab',{post:invEnd(()=>R.addClone())}),
  M('\u93e1\u76fe\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u9b54\u9632 +30',{post:c=>teamBuffFlag('mr',30)})],
 '\u5e7b\u5ef7\u6307\u63ee\u8005':[
  M('\u5e7b\u5ef7\u4ee4','\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19 +25%',{pre:c=>{if(R.isFlag(c.t))c.add(.25);}}),
  M('\u5e7b\u5ef7\u4e4b\u76fe','\u5b88\u885b\u4e5f\u62ff\u5230\u8b77\u76fe',{post:c=>{for(const g of guards())shieldTo(g,mhp(g)*.15,10);}}),
  M('\u5e7b\u5f71\u6a19\u8a18','\u63d2\u5c0f\u738b\u65d7 8 \u79d2\uff0c\u5206\u8eab\u6253\u5b83 +50%',{post:c=>{R.plant(c.t,8);win('cloneVuln',8,{t:c.t,v:.5});}}),
  M('\u5e7b\u5ef7\u4e82\u9663','\u6253\u4e2d\u7684\u90fd\u63d2\u4e0a 4 \u79d2\u5c0f\u738b\u65d7',{post:plantHit(4)}),
  M('\u6307\u63ee\u5e7b\u9663','\u671f\u9593\u6575\u4eba\u7684\u653b\u64ca 20% \u6253\u5230\u5206\u8eab',{post:c=>win('decoyTake',8,{v:.2})}),
  M('\u5e7b\u5a01\u4e4b\u773c','\u653b\u901f \u221215%\u3001\u653b\u64ca\u529b \u221215%',{post:eye({as:.15,at:.15})}),
  M('\u5e7b\u5ef7\u5be9\u5224','\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19 +40%',{pre:c=>{if(R.isFlag(c.t))c.add(.4);}}),
  M('\u5e7b\u5ef7\u91cd\u751f','\u7121\u6575\u7d50\u675f\u6642\u591a\u4e00\u500b\u5206\u8eab',{post:invEnd(()=>R.addClone())}),
  M('\u5e7b\u5ef7\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5c0d\u5c0f\u738b\u65d7\u76ee\u6a19 +10%',{post:c=>win('dflagFlag',15,{v:.10})})],
 '\u68ee\u5922\u4f7f':[
  M('\u68ee\u5922\u4e00\u64ca','\u7cbe\u9748\u540c\u6642\u6253\u4e00\u6b21\uff0850%\uff09',{post:c=>spiritHit(c.t,B()*c.scale*.5)}),
  M('\u68ee\u5922\u7d17','\u8b77\u76fe\u671f\u9593\u706b\u6c34\u98a8\u5730\u6297\u6027\u5404 +30',{post:c=>resBuff(30,10,false)}),
  M('\u6797\u9748\u5165\u5922','\u4e3b\u76ee\u6a19\u7761 3 \u79d2\uff08\u982d\u76ee\u6539\u6210\u7de9\u901f 30%\uff09',{post:c=>hard(c.t,'sleep',3)}),
  M('\u6797\u9748\u5d29\u89e3','\u7cbe\u9748\u5404\u88dc\u4e00\u6b21\uff0830%\uff09',{post:eachHit((t,c)=>{if(live(t))spiritHit(t,B()*c.scale*.3);})}),
  M('\u68ee\u5922\u5e87\u8b77','\u671f\u9593\u5168\u968a\u53d7\u5230\u7684\u5c6c\u6027\u50b7\u5bb3\u518d \u221230%',{post:c=>win('eleCut',8,{v:.3,team:1})}),
  M('\u6797\u9748\u4e4b\u773c','\u7de9\u901f 15%\u3001\u653b\u901f \u221215%',{post:eye({sl:.15,as:.15})}),
  M('\u68ee\u5922\u7d42\u7ae0','\u7cbe\u9748\u5728\u5834\u6642 +20%',{pre:c=>{if(R.spirit())c.add(.2);}}),
  M('\u68ee\u5922\u5fa9\u7526','\u7cbe\u9748\u4e5f\u56de\u6eff HP',{post:c=>{for(const x of comps())if(x.skId&&/elf/.test(x.skId))healTo(x,mhp(x));}}),
  M('\u68ee\u5922\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5730\u5c6c\u6027\u50b7\u5bb3 +15%',{post:c=>win('dflagFire',15,{v:.15,e:'earth'})})],
 '\u79d8\u5922\u8ce2\u8005':[
  M('\u79d8\u5922\u5f48','\u5c6c\u6027\u7167\u5c0f\u5143\u7d20\u8f2a\u76e4\u7684\u4e0b\u4e00\u683c',{ele:()=>R.nextWheel()}),
  M('\u79d8\u5922\u7d50\u754c','\u8b77\u76fe\u671f\u9593\u9b54\u9632 +30',{post:c=>buff(player,'mr',30,10,'v2mr')}),
  M('\u5fc3\u667a\u707c\u71d2','\u4e3b\u76ee\u6a19 8 \u79d2\u65bd\u6cd5\u9593\u9694 +30%',{post:c=>status(c.t,'attackSlow',8,.3)}),
  M('\u79d8\u5922\u6f6e','\u5c0f\u5143\u7d20\u8f2a\u76e4 +2 \u5c64',{post:c=>R.addWheel(2)}),
  M('\u79d8\u5922\u5e87\u8b77','\u671f\u9593\u5168\u968a\u53d7\u5230\u7684\u5c6c\u6027\u50b7\u5bb3\u518d \u221220%',{post:c=>win('eleCut',8,{v:.2,team:1})}),
  M('\u79d8\u5492\u4e4b\u773c','\u653b\u64ca\u529b \u221215%\u3001\u7de9\u901f 15%',{post:eye({at:.15,sl:.15})}),
  M('\u79d8\u5922\u7d42\u7ae0','\u5c0f\u5143\u7d20\u8f2a\u76e4\u6bcf\u5c64 +10%',{pre:c=>c.add(.10*R.wheel())}),
  M('\u79d8\u5922\u56de\u6d41','\u5168\u968a\u53e6\u5916\u56de 15% MP',{post:c=>{for(const x of team())mpTo(x,.15);}}),
  M('\u79d8\u5922\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5c6c\u6027\u50b7\u5bb3 +8%',{post:c=>win('dflagEle',15,{v:.08})})],
 '\u591c\u5922\u523a\u5ba2':[
  M('\u591c\u5922\u523a','\u7b97\u80cc\u523a\uff1b\u9644 3 \u5c64\u6bd2',{pre:backHit,post:c=>addPoison(c.t,3)}),
  M('\u591c\u7d17','\u8b77\u76fe\u671f\u9593\u8ff4\u907f +30',{post:c=>buff(player,'dodge',30,10,'v2cloak')}),
  M('\u5669\u5922\u4e4b\u6bd2','\u76ee\u6a19\u6bcf\u5c64\u6bd2 +8%',{pre:c=>c.add(.08*poison(c.t))}),
  M('\u591c\u5922\u4e82\u821e','\u6bcf\u96bb 2 \u5c64\u6bd2',{post:eachHit(t=>addPoison(t,2))}),
  M('\u5922\u4e2d\u96b1\u8eab','\u671f\u9593\u8ff4\u907f +40',{post:c=>buff(player,'dodge',40,8,'v2dodge')}),
  M('\u591c\u9b58\u4e4b\u773c','\u653b\u901f \u221215%\u3001\u653b\u64ca\u529b \u221215%',{post:eye({as:.15,at:.15})}),
  M('\u591c\u5922\u7d55\u6bba','\u7b97\u80cc\u523a\uff0c+25%',{pre:c=>{backHit(c);c.add(.25);}}),
  M('\u591c\u5922\u91cd\u751f','\u7121\u6575\u7d50\u675f\u6642\u591a\u4e00\u500b\u5206\u8eab',{post:invEnd(()=>R.addClone())}),
  M('\u591c\u5922\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u6253\u4e2d\u6bd2\u7684\u76ee\u6a19 +10%',{post:c=>win('dflagPoisoned',15,{v:.10})})],
 '\u8840\u93e1\u9b25\u58eb':[
  M('\u8840\u93e1\u64ca','\u6263 3% HP\uff0c+30%\uff1b\u5206\u8eab\u540c\u6642\u6253\u4e00\u6b21\uff0830%\uff09',{pre:c=>{payHp(.03);c.add(.3);},post:echo(.3)}),
  M('\u8840\u93e1','\u8b77\u76fe\u91cf\u6539\u6210\u4f60\u5df2\u640d\u5931 HP \u7684 30%\uff08\u81f3\u5c11 15%\uff09',{post:lostTop(.3)}),
  M('\u8840\u5e7b','\u5206\u8eab\u7834\u6389\u6642\u5c0d\u5468\u570d\u9020\u6210\u4f60 5% \u6700\u5927 HP \u7684\u50b7\u5bb3\u3014\u6b21\u5143\uff1a\u5834\u4e0a\u53e6\u5916 2 \u96bb\u3015',{post:c=>win('cloneBomb',30)}),
  M('\u8840\u5e7b\u65cb\u98a8','\u6bcf\u6253\u4e2d\u4e00\u96bb +3 \u6012',{post:c=>R.addRage(3*c.hitList.length)}),
  M('\u8840\u93e1\u4e0d\u5c48','\u671f\u9593 HP \u4e0d\u6703\u6389\u5230 1 \u4ee5\u4e0b',{post:c=>buff(player,'hpFloor',1,8,'v2floor')}),
  M('\u8840\u5e7b\u4e4b\u773c','\u653b\u64ca\u529b \u221215%',{post:eye({at:.15})}),
  M('\u8840\u93e1\u6012\u64ca','\u72c2\u6012\u4e2d +30%',{pre:c=>{if(R.raging())c.add(.3);}}),
  M('\u8840\u93e1\u91cd\u751f','\u56de\u5fa9\u91cf\u6539\u6210 25%',{post:c=>{for(const x of team())healTo(x,mhp(x)*.10);}}),
  M('\u8840\u5e7b\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5438\u8840 +2%',{post:c=>teamBuffFlag('leech2',.02)})],
 '\u9f8d\u5922\u5851\u5f62\u5e2b':[
  M('\u9f8d\u5922\u5410\u606f','+2 \u6dfa\u525d\u843d',{post:c=>R.addWeakL(c.t,2)}),
  M('\u9f8d\u5922\u9c57','\u4e3b\u76ee\u6a19\u6bcf\u5c64\u6dfa\u525d\u843d\u8b93\u8b77\u76fe +1%',{post:shieldPerWeak(.01)}),
  M('\u5922\u9f8d\u5370','\u6dfa\u525d\u843d\u6eff 3 \u5c64\u6642\u6536\u5272\uff0c\u9019\u4e00\u64ca +40%',{pre:c=>{if(R.weakL(c.t)>=3){c.add(.4);R.clearWeakL(c.t);emit('harvest',{t:c.t});}}}),
  M('\u5922\u9f8d\u6f6e','\u6bcf\u96bb +1 \u6dfa\u525d\u843d',{post:eachHit(t=>R.addWeakL(t,1))}),
  M('\u5922\u9f8d\u9c57\u7532','\u671f\u9593\u4f60\u53d7\u5230\u7684\u6cd5\u8853\u50b7\u5bb3 \u221230%',{post:c=>win('selfMagicCut',8,{v:.3})}),
  M('\u5922\u9f8d\u4e4b\u773c','\u7de9\u901f 15%\u3001\u653b\u64ca\u529b \u221215%',{post:eye({sl:.15,at:.15})}),
  M('\u9f8d\u5922\u7d42\u7109','\u6bcf\u5c64\u6dfa\u525d\u843d +8%\uff08\u6700\u591a +24%\uff09\uff0c\u6253\u5b8c\u6e05\u7a7a',{pre:c=>c.add(Math.min(.24,.08*R.weakL(c.t))),post:c=>R.clearWeakL(c.t)}),
  M('\u9f8d\u5922\u91cd\u751f','\u7121\u6575\u7d50\u675f\u6642\u591a\u4e00\u500b\u5206\u8eab',{post:invEnd(()=>R.addClone())}),
  M('\u9f8d\u5922\u9f8d\u65d7','\u65d7\u4e0b\u968a\u53cb\u5c0d\u6709\u6dfa\u525d\u843d\u7684\u76ee\u6a19 +10%',{post:c=>win('dflagWeak',15,{v:.10})})],
 };
 
 function critX(){const d=player.d||{};return Math.min(2,.5+Math.max(N(d.meleeCritDmg),N(d.rangedCritDmg),N(d.magicCritDmg))/100);}
 function escort(){const l=team().filter(x=>x!==player&&x.cls).sort((a,b)=>hp(a)/mhp(a)-hp(b)/mhp(b));return l[0]||player;}
 function resBuff(v,sec,all){for(const x of all?team():[player])buff(x,'resist',v,sec,'v2res');}
 function buffX(x,key,val,sec,src,extra){try{const st=CC.state(x);st.buffs['v2:'+(src||key)+':'+key]=Object.assign({key,value:val,until:now()+sec},extra||{});}catch(e){}}
 function teamBuffFlag(key,val,opt){opt=opt||{};for(const x of team())if(inDFlag(x))buffX(x,key,val,15,'v2flag:'+key+(opt.filter||''),opt.filter?{filter:opt.filter}:null);try{W.AFK_RELIC_RUNTIME.recalc(player);}catch(e){}}
 const inDFlagAt=x=>inDFlag(x);
 function debuffMain(t,key,val,sec,real){if(!live(t))return;try{const m=CC.mobState(t),src='v2:'+key,old=m.debuffs[src];const VIR=!real;if(old&&!VIR)t[old.key]-=old.value;m.debuffs[src]={key,value:val,until:now()+sec};if(!VIR)t[key]=N(t[key])+val;}catch(e){}}
 function pushDot(t,perSec,sec,ele){if(!live(t))return;try{const a=CC.state(player);a.dots=a.dots||[];a.dots.push({target:t,skill:{id:'class-v2-dot',name:ele==='bleed'?'\u6d41\u8840':'\u71c3\u71d2',plan:{channel:'magic'}},poison:false,damage:perSec,until:now()+sec,next:now()+1});}catch(e){}}
 function spiritHit(t,amount,ele){if(!live(t)||!(amount>0))return 0;let m=1;const w=wv('spiritVuln');if(w&&w.t===t)m+=w.v;if(V.auraSpirit)m+=V.auraSpirit;V.spiritSeen.add(t);const n=dmg(t,amount*m,'magic',{id:'class-v2-spirit',name:'\u7cbe\u9748',plan:{channel:'magic'}});emit('spiritHit',{t,ele});return n;}
 function spiritArrow(t){if(!live(t))return;const l=[t].concat(K.freeMode()?nearOf(t,2):K.rows(t));for(const m of l)dmg(m,B(),'ranged',{id:'class-v2-arrow',name:'\u7cbe\u9748\u7bad',plan:{channel:'ranged'}});emit('spiritArrow',{t});}
 function guardHit(g,t){if(!live(t)||!live(g))return;dmg(t,B()*.3,'melee',{id:'class-v2-guard',name:'\u5b88\u885b',plan:{channel:'melee'}},g);emit('guardHit',{g,t});}
 
 
 
 const FAM=['a','d','s'];
 function rewriteDragons(){let n=0;
  for(const t of D.trees){if(!t.requiresFusionTransfer)continue;const L=SCH[t.name];if(!L)continue;
   for(const s of t.skills){if(s.type!=='\u9f8d\u9b54\u6cd5')continue;const slot=s.stage+FAM[N(s.dragonFamily)],i=SLOTS.indexOf(slot),m=L[i];if(!m)continue;
    const ch=m.ch||t.channel||'melee',hasSlow=/\u7de9\u901f/.test(m.d);
    const desc=(slot==='2s'?'\u5168\u90e8\u6575\u4eba 8 \u79d2\uff1a'+m.d:SLOT_TXT[slot]+'\uff1b'+m.d)+(slot==='2s'&&hasSlow?'\uff08\u7de9\u901f\u5c0d\u982d\u76ee\u6e1b\u534a\uff09':'')+'\u3002\u51b7\u537b '+SLOT_CD[slot]+' \u79d2\uff1b\u6240\u6709\u9f8d\u8a9e\u7d55\u6280\u53e6\u5171\u7528 5 \u79d2\u65bd\u6cd5\u9593\u9694\u3002';
    const ops=m.ops?m.ops(ch):baseOps(slot,ch);
    const plan={mp:.08,hp:0,cd:SLOT_CD[slot],duration:SLOT_DUR[slot],channel:ch,ops,castTime:0,v3ult:true,dragonFamily:s.dragonFamily,v2:{school:t.name,i,slot}};
    const patch={name:t.name+'\u30fb'+m.n,shortName:m.n,description:desc,plan};
    Object.assign(s,patch);const e=C.skills.get(s.id);if(e)Object.assign(e,patch);n++;}}
  return n;}
 
 
 
 const ND='v2:nextDamage';
 function ctxOf(s,t){const slot=s.plan.v2.slot,o=s.plan.ops.find(x=>x.kind==='hit')||{};const all=!!o.all;
  const c={s,t,slot,kind:s.plan.channel,all,scale:N(o.scale)*(o.hits||1)||0,bossMult:N(o.bossMult)||1,bonus:0,res:0,hitList:all?zone(chMode(s.plan.channel)).slice():[t].filter(Boolean)};c.add=x=>{c.bonus+=N(x);};return c;}
 const oCast=CC.cast;
 CC.cast=function(id,target,selected,p){
  const pp=p||player,s=C.skills.get(id);
  if(!on()||pp!==player||!s||!s.plan)return oCast.apply(this,arguments);
  sync();
  if(s.type==='\u5927\u7d55')return ultCast.call(this,arguments,s,target);
  if(s.type==='\u6cd5\u8853')return spellCast.call(this,arguments,s,target);
  if(s.type!=='\u9f8d\u9b54\u6cd5'||!s.plan.v2)return oCast.apply(this,arguments);
  let t=target;try{if(!t)t=W.GiranCombat&&W.GiranCombat.inWorld()?(typeof getTarget==='function'?getTarget():mainT()):ens()[0];}catch(e){t=mainT();}
  let why='';try{why=CC.reason(pp,s,t);}catch(e){}
  if(why)return oCast.apply(this,arguments);
  const L=SCH[s.plan.v2.school],m=L&&L[s.plan.v2.i];if(!m)return oCast.apply(this,arguments);
  const c=ctxOf(s,t);let saved=null,r;
  try{if(m.pre)m.pre(c);}catch(e){ERR(e);}
  
  try{const ops=s.plan.ops;let tmp=null;
   if(m.ele){c.el=m.ele();tmp=ops.map(o=>o.kind==='hit'?Object.assign({},o,{element:c.el}):o);}
   if(m.split4){tmp=[];for(const o of ops){if(o.kind==='hit')for(const e of ELS)tmp.push(Object.assign({},o,{scale:o.scale*.25,element:e,channel:'magic'}));else tmp.push(o);}}
   if(m.rndEle){c.rnd=ops.find(o=>o.kind==='hit'&&o.all);tmp=ops.filter(o=>o!==c.rnd);}
   if(tmp){saved=ops;s.plan.ops=tmp;}}catch(e){ERR(e);}
  if(c.sure)buffX(player,'nextHit',999,2,'v2sure');
  if(c.bonus)buffX(player,'nextDamage',c.bonus,2,'v2nd',{charges:1});
  if(inWin('freeMp'))c.mp0=N(player.mp);
  try{r=oCast.apply(this,arguments);}finally{if(saved)s.plan.ops=saved;try{delete CC.state(player).buffs['v2:v2nd:nextDamage'];delete CC.state(player).buffs['v2:v2sure:nextHit'];}catch(e){}}
  if(r&&r.ok&&c.rnd){const o=c.rnd;for(const e of c.hitList)if(live(e))try{r.actual=N(r.actual)+N(CC.damage(player,e,B()*o.scale*(isBoss(e)?N(o.bossMult)||1:1)*(1+c.bonus),s,{kind:o.channel||s.plan.channel,element:ELS[Math.floor(Math.random()*4)]}));}catch(x){}}
  if(r&&r.ok){c.res=N(r.actual);if(c.mp0!=null)player.mp=Math.max(N(player.mp),c.mp0);
   if(c.slot==='3s'){V.dflag={until:now()+15,at:K.freeMode()?K.pt(player):null,sid:s.id};}
   try{if(m.post)m.post(c);}catch(e){ERR(e);}
   emit('dragonCast',{s,c});}
  return r;};
 
 let echoing=0;
 function recastChance(){let ch=0;const w=V.dflag;if(w&&w.until>now()&&inDFlag(player))ch=Math.max(ch,.3);ch=Math.max(ch,N(V.auraRecast));try{ch=Math.max(ch,CC.value(player,'v2recast'));}catch(e){}return ch;}
 function spellCast(args,s,target){
  const free=inWin('freeMp'),mp0=N(player.mp);const r=oCast.apply(this,args);
  if(r&&r.ok&&!echoing){if(free)player.mp=Math.max(N(player.mp),mp0);
   const t=target||mainT();
   try{echoing=1;
    if(inWin('echoNext')){const w=V.win.echoNext;w.until=0;buffX(player,'nextDamage',-(1-w.v),2,'v2echo',{charges:1});CC.perform(player,s,t);}
    if(inWin('echoAll')){buffX(player,'nextDamage',-(1-V.win.echoAll.v),2,'v2echo',{charges:1});CC.perform(player,s,t);}
    if(Math.random()<recastChance()){CC.perform(player,s,t);}
   }catch(e){ERR(e);}finally{echoing=0;try{delete CC.state(player).buffs['v2:v2echo:nextDamage'];}catch(e){}}}
  return r;}
 
 {const oCS=W.castSkill;if(typeof oCS==='function'){W.castSkill=function(id){const r=oCS.apply(this,arguments);
   try{if(r&&on()&&!echoing&&!C.skills.has(id)){let free=false;try{free=(0,eval)('_echoFree');}catch(e){}
    if(!free){const echoN=inWin('echoNext'),echoA=inWin('echoAll'),roll=Math.random()<recastChance();if(echoN)V.win.echoNext.until=0;
     if(echoN||echoA||roll){echoing=1;try{(0,eval)('_echoFree=true');W.castSkill(id);}catch(e){}finally{try{(0,eval)('_echoFree=false');}catch(e){}echoing=0;}}}}}catch(e){ERR(e);}
   return r;};try{(0,eval)('castSkill = window.castSkill');}catch(e){}}}
 
 
 
 
 const AM=()=>{const t=tree();let m=t&&t.requiresFusionTransfer&&now()-N(S.comboAt)<=4?1.5:1;try{if(W.__afkShrReso)m*=W.__afkShrReso.auraMul();}catch(e){}try{if(W.__afkRaAura)m*=W.__afkRaAura();}catch(e){}try{if(W.__afkHornAura)m*=W.__afkHornAura();}catch(e){}return m;};
 const ally=x=>!!x&&x!==player&&K.isTeam(x);
 const ELN={fire:'\u706b',water:'\u6c34',wind:'\u98a8',earth:'\u5730'};
 const SUF='\u5305\u542b\u81ea\u5df1\u3001\u968a\u53cb\u8207\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u5b88\u885b\uff1b\u540c\u540d\u53d6\u6700\u9ad8\uff1b\u4e0d\u80fd\u518d\u88ab\u5206\u4eab\u3002';
 
 const AUR={
  
  'b0:0':{n:'\u528d\u5370\u5171\u9cf4',d:'\u4f60\u6bcf\u6b21\u8a93\u7d04\u65ac\u9644\u4e0a\u7684\u5c6c\u6027\uff0c\u5168\u968a 5 \u79d2\u5167\u8a72\u5c6c\u6027\u50b7\u5bb3 +12%',on:{oath:(c,m)=>{const e=ELS[(N(P.seq)+3)%4];win('eleUp',5,{e,v:.12*m});}}},
  'b0:1':{n:'\u5143\u7d20\u56de\u8a93',d:'\u968a\u53cb\u6253\u51fa\u706b\u3001\u6c34\u3001\u98a8\u3001\u5730\u4efb\u4e00\u5c6c\u6027\u50b7\u5bb3\u6642\uff0c\u4f60 8% \u6a5f\u7387 +1 \u528d\u8a93\uff08\u6bcf 2 \u79d2\u6700\u591a 1 \u6b21\uff09',on:{hit:(c,m)=>{if(ally(c.actor)&&ELS.includes(c.element)&&now()-N(V.cnt.eo)>=2&&Math.random()<.08*m){V.cnt.eo=now();R.addOath(1);}}}},
  'b1:0':{n:'\u540c\u76fe',d:'\u4f60\u6bcf\u5c64\u528d\u8a93\u8b93\u5168\u968a\u53d7\u50b7 \u22122%\uff085 \u5c64 \u221210%\uff09',inc:(c,m)=>.02*R.oath()*m},
  'b1:1':{n:'\u4ee3\u53d7',d:'\u968a\u53cb\u88ab\u6253\u6642\u4f60 +1 \u528d\u8a93\uff08\u6bcf\u79d2\u6700\u591a 1\uff09\uff1b\u4f60\u8209\u76fe\u7684 3 \u79d2\u5167\u968a\u53cb\u53d7\u50b7\u518d \u221210%',on:{hurt:(c,m)=>{if(ally(c.actor)&&now()-N(V.cnt.dt)>=1){V.cnt.dt=now();P.stack=Math.min(5,N(P.stack)+1);}}},inc:(c,m)=>ally(c.actor)&&now()<N(P.shieldUntil)?.10*m:0},
  'b2:0':{n:'\u8056\u75d5',d:'\u8a93\u7d04\u65ac\u547d\u4e2d\u5f8c 5 \u79d2\uff0c\u5168\u968a\u53d7\u5230\u7684\u6cbb\u7642 +15%',on:{oath:(c,m)=>{for(const x of team())buffX(x,'healingIn',.15*m,5,'v2holy');}}},
  'b2:1':{n:'\u79b1\u8072',d:'\u968a\u53cb\u55ae\u6b21\u88ab\u6cbb\u7642\u8d85\u904e\u6700\u5927 HP 10% \u6642\uff0c\u4f60\u4e0b\u4e00\u6b21\u8a93\u7d04\u65ac +15%\uff08\u53ef\u7d2f\u7a4d 3 \u6b21\uff09',on:{heal:(c,m)=>{const x=c.recipient||c.actor;if(ally(x)&&N(c.actualHeal)>mhp(x)*.1)V.cnt.pray=Math.min(3,N(V.cnt.pray)+1);},oathPre:(c,m)=>{if(V.cnt.pray>0){c.damage*=1+.15*V.cnt.pray*m;V.cnt.pray=0;}}}},
  'b3:0':{n:'\u8840\u8a93',d:'\u4f60 HP \u6bcf\u5c11 10%\uff0c\u5168\u968a\u50b7\u5bb3 +1.5%\uff08\u6700\u591a +9%\uff09\uff1b\u7dad\u6301\u53ea\u6263\u4f60\u81ea\u5df1\u7684 HP',out:(c,m)=>Math.min(.09,.015*Math.floor((1-hp(player)/mhp(player))*10))*m},
  'b3:1':{n:'\u8840\u511f',d:'\u968a\u53cb\u6253\u5012\u602a\u6642\u4f60\u56de 2% HP',on:{kill:(c,m)=>{if(ally(c.actor))healTo(player,mhp(player)*.02*m);}}},
  
  'b4:0':{n:'\u96c6\u706b\u865f\u4ee4',d:'\u88ab\u5f81\u670d\u4e4b\u65d7\u6a19\u8a18\u7684\u76ee\u6a19\uff0c\u5168\u968a\u5c0d\u5b83\u7684\u7206\u64ca\u50b7\u5bb3 +20%',tick:m=>{if(live(P.mark))debuffMain(P.mark,'critVuln',.2*m,1);}},
  'b4:1':{n:'\u6230\u529f',d:'\u968a\u53cb\u6253\u5012\u88ab\u6a19\u8a18\u7684\u76ee\u6a19\u6642\uff0c\u4e0b\u4e00\u9762\u738b\u65d7\u63d0\u65e9 3 \u79d2',on:{kill:(c,m)=>{if(ally(c.actor)&&c.target===P.mark)P.flagCut=N(P.flagCut)+3;}}},
  'b5:0':{n:'\u7246\u5f8c',d:'\u738b\u65d7\u5728\u5834\u6642\u5168\u968a\u53d7\u50b7 \u22128%\uff0c\u5bf5\u7269\u8207\u57ce\u5821\u8b77\u885b \u221215%',inc:(c,m)=>R.flagOn()?(c.actor&&!c.actor.cls?.15:.08)*m:0},
  'b5:1':{n:'\u6b89\u5b88',d:'\u5bf5\u7269\u6216\u8b77\u885b\u5012\u4e0b\u6642\uff0c\u5168\u968a\u5f97\u5230 8% \u6700\u5927 HP \u7684\u8b77\u76fe\uff0810 \u79d2\u4e00\u6b21\uff09',on:{compDown:(c,m)=>{if(now()-N(V.cnt.ms)<10)return;V.cnt.ms=now();for(const x of team())shieldTo(x,mhp(x)*.08*m,10);}}},
  'b6:0':{n:'\u5149\u8f1d\u9918\u6689',d:'\u63d2\u65d7\u6cbb\u7642\u6ea2\u51fa\u7684\u91cf\uff0c30% \u8b8a\u6210\u968a\u53cb\u7684\u8b77\u76fe',on:{heal:(c,m)=>{const x=c.recipient||c.actor;if(R.flagOn()&&N(c.overheal)>0&&x!==player)shieldTo(x,N(c.overheal)*.3*m,10);}}},
  'b6:1':{n:'\u773e\u671b',d:'\u968a\u53cb\u6bcf\u88ab\u6cbb\u7642\u4e00\u6b21\uff0c\u4e0b\u4e00\u9762\u738b\u65d7\u7684\u6cbb\u7642 +1%\uff08\u6700\u591a +10%\uff09',on:{heal:(c,m)=>{const x=c.recipient||c.actor;if(ally(x))V.cnt.fav=Math.min(10,N(V.cnt.fav)+1);},order:(c,m)=>{if(V.cnt.fav>0){for(const x of team())if(K.inFlag(x))healTo(x,mhp(x)*.01*V.cnt.fav*m);V.cnt.fav=0;}}}},
  'b7:0':{n:'\u8840\u5bb4',d:'\u8840\u65d7\u671f\u9593\u5168\u968a\u5438\u8840\u518d +2%',tick:m=>{if(R.flagOn())for(const x of team())buffX(x,'leech2',.02*m,1.2,'v2feast');}},
  'b7:1':{n:'\u8ca2\u8840',d:'\u968a\u53cb\u5438\u5230\u7684 HP \u53e6\u5916\u6709 10% \u88dc\u7d66\u4f60\uff08\u4e0d\u6703\u8b93\u968a\u53cb\u5c11\u5438\uff09',on:{heal:(c,m)=>{const x=c.recipient||c.actor;if(ally(x)&&/leech|\u5438/.test(String(c.source||'')))healTo(player,N(c.actualHeal)*.1*m);}}},
  
  'b8:0':{n:'\u9806\u98a8',d:'\u4f60\u6bcf\u5c64\u75be\u98a8\u8b93\u5168\u968a\u9060\u8ddd\u50b7\u5bb3 +4%\uff083 \u5c64 +12%\uff09',out:(c,m)=>c.kind==='ranged'?.04*N(P.gale)*m:0},
  'b8:1':{n:'\u63a9\u8b77',d:'\u968a\u53cb\u5632\u8af7\u6216\u66ff\u4f60\u627f\u53d7\u4e00\u6b21\u653b\u64ca\uff0c\u4f60\u7684\u75be\u98a8\u8a08\u6642 \u22120.5 \u79d2',on:{hurt:(c,m)=>{if(ally(c.actor))P.galeAt=N(P.galeAt)-.5*m;}}},
  'b9:0':{n:'\u5b63\u98a8',d:'\u7576\u5b63\u7684\u6548\u679c\u5c0d\u968a\u53cb\u518d +25%',out:(c,m)=>ally(c.actor)&&N(P.season)===1?.02*m:0,inc:(c,m)=>ally(c.actor)&&N(P.season)===2?.025*m:0},
  'b9:1':{n:'\u8f2a\u66ff',d:'\u968a\u53cb\u6bcf\u65bd\u653e\u4e00\u6b21\u5927\u7d55\uff0c\u7acb\u523b\u63db\u5230\u4e0b\u4e00\u5b63\uff08\u4e0a\u4e00\u5b63\u7167\u6a23\u7559\u4e00\u534a 5 \u79d2\uff09',on:{allyUlt:(c,m)=>{P.seasonAt=-99;}}},
  'b10:0':{n:'\u5951\u7d04\u5171\u4eab',d:'\u56db\u9748\u9663\u671f\u9593\uff0c\u968a\u53cb\u7684\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u8b77\u885b\u4e5f +15% \u5c6c\u6027\u50b7\u5bb3',petOut:(c,m)=>{const ps=CC.__pets&&CC.__pets.state;return ps&&now()<N(ps.arrayUntil)?.15*m:0;}},
  'b10:1':{n:'\u9748\u61c9',d:'\u4efb\u4f55\u968a\u53cb\u7684\u540c\u4f34\u6253\u5012\u602a\uff0c\u4f60\u7684\u4e0b\u4e00\u500b\u5951\u7d04\u7acb\u523b\u7c3d\u8a02',on:{kill:(c,m)=>{if(c.actor&&!c.actor.cls&&c.actor!==player){const ps=CC.__pets&&CC.__pets.state;if(ps)ps.arrayAt=-99;}}}},
  'b11:0':{n:'\u8840\u6708\u4e4b\u5149',d:'\u4f60\u5728\u8840\u6708\u72c0\u614b\u6642\u5168\u968a\u5438\u8840 +3%',tick:m=>{if(hp(player)<mhp(player)*.5)for(const x of team())buffX(x,'leech2',.03*m,1.2,'v2moon');}},
  'b11:1':{n:'\u6708\u8755',d:'\u968a\u53cb HP \u4f4e\u65bc 50% \u6642\uff0c\u4f60\u7684\u7cbe\u9748\u7bad\u5c0d\u4ed6\u6b63\u5728\u6253\u7684\u76ee\u6a19 +20%',out:(c,m)=>c.actor===player&&c.source==='class-core'&&team().some(x=>ally(x)&&hp(x)<mhp(x)*.5)?.2*m:0},
  
  'b12:0':{n:'\u6b98\u97ff\u5171\u9cf4',d:'\u5143\u7d20\u7206\u767c\u5f8c 5 \u79d2\uff0c\u5168\u968a\u5c0d\u88ab\u7206\u767c\u6253\u4e2d\u7684\u602a\u9b54\u6cd5\u50b7\u5bb3 +12%',on:{burst:(c,m)=>{for(const t of burstHits())debuffMain(t,'magicVuln',.12*m,5);}}},
  'b12:1':{n:'\u501f\u706b',d:'\u968a\u53cb\u6253\u51fa\u7684\u5c6c\u6027\u50b7\u5bb3\u4e5f\u66ff\u4f60\u758a\u5143\u7d20\uff08\u6bcf\u7a2e\u5c6c\u6027\u6bcf 3 \u79d2 1 \u5c64\uff09',on:{hit:(c,m)=>{if(ally(c.actor)&&ELS.includes(c.element)){const k='bf'+c.element;if(now()-N(V.cnt[k])>=3){V.cnt[k]=now();try{K.addEle(c.element,c.target);}catch(e){}}}}}},
  'b13:0':{n:'\u661f\u5e55',d:'\u6bcf\u9846\u661f\u8b93\u5168\u968a\u53d7\u50b7\u518d \u22121%\uff08\u5408\u8a08\u6bcf\u661f \u22123%\uff09',inc:(c,m)=>.01*N(P.stars)*m},
  'b13:1':{n:'\u661f\u9858',d:'\u968a\u53cb\u88ab\u6cbb\u7642\u6642 20% \u6a5f\u7387\u66ff\u4f60 +1 \u661f',on:{heal:(c,m)=>{const x=c.recipient||c.actor;if(ally(x)&&Math.random()<.2*m)P.stars=Math.min(5,N(P.stars)+1);}}},
  'b14:0':{n:'\u8ecd\u52e2',d:'\u5834\u4e0a\u6bcf\u96bb\u9ab7\u9acf\u5175\u8b93\u5168\u968a\u7684\u540c\u4f34\u50b7\u5bb3 +3%\uff08\u6700\u591a +15%\uff09',petOut:(c,m)=>Math.min(.15,.03*((player.summonsV2||[]).filter(x=>live(x)).length))*m},
  'b14:1':{n:'\u5fb5\u53ec',d:'\u968a\u53cb\u6253\u5012\u7684\u602a\u4e5f\u6709 5% \u7ad9\u8d77\u4f86\u8b8a\u6210\u4f60\u7684\u9ab7\u9acf\u5175',on:{kill:(c,m)=>{if(ally(c.actor)&&Math.random()<.05*m)raiseOne();}}},
  'b15:0':{n:'\u8840\u6cb8',d:'\u4f60\u7528\u8840\u4ee3\u66ff\u5143\u7d20\u7684\u90a3\u4e00\u6b21\u7206\u767c\uff0c\u5168\u968a 5 \u79d2\u9b54\u6cd5\u50b7\u5bb3 +10%',on:{burst:(c,m)=>{if(c.blood)for(const x of team())buffX(x,'damage',.10*m,5,'v2boil',{filter:'magic'});}}},
  'b15:1':{n:'\u737b\u8840',d:'\u968a\u53cb\u88ab\u6cbb\u7642\u6ea2\u51fa\u7684\u91cf\uff0c20% \u8f49\u6210\u4f60\u7684 HP',on:{heal:(c,m)=>{const x=c.recipient||c.actor;if(ally(x)&&N(c.overheal)>0)healTo(player,N(c.overheal)*.2*m);}}},
  
  'b16:0':{n:'\u5f71\u8972\u865f\u4ee4',d:'\u4f60\u80cc\u523a\u7684\u76ee\u6a19\uff0c\u5168\u968a 3 \u79d2\u5167\u5c0d\u5b83\u7684\u7206\u64ca\u50b7\u5bb3 +20%',on:{back:(c,m)=>{if(c.t)debuffMain(c.t,'critVuln',.2*m,3);}}},
  'b16:1':{n:'\u5f15\u5f71',d:'\u968a\u53cb\u5632\u8af7\u76ee\u6a19\u6216\u88ab\u5b83\u653b\u64ca\u6642\uff0c\u4f60\u7684\u4e0b\u4e00\u64ca\u7b97\u80cc\u523a\uff08\u6bcf 4 \u79d2\u4e00\u6b21\uff09',on:{hurt:(c,m)=>{if(ally(c.actor)&&now()-N(V.cnt.lure)>=4){V.cnt.lure=now();P.stepReady=true;}}}},
  'b17:0':{n:'\u6bd2\u9727\u5171\u67d3',d:'\u5168\u968a\u653b\u64ca\u4e2d\u6bd2\u7684\u76ee\u6a19\u6642 15% \u518d\u758a 1 \u5c64\u6bd2',on:{hit:(c,m)=>{const t=c.target;if(ally(c.actor)&&t&&K.ms(t).poison>0&&Math.random()<.15*m){const s=K.ms(t);s.poison=Math.min(10,s.poison+1);s.poisonUntil=now()+6;K.addVuln(t,'poison',.02*s.poison,6);}}}},
  'b17:1':{n:'\u6bd2\u767c',d:'\u968a\u53cb\u6253\u5012\u4e2d\u6bd2\u7684\u602a\uff0c\u6bd2\u9727\u591a\u64f4\u6563 1 \u96bb',on:{kill:(c,m)=>{const t=c.target;if(ally(c.actor)&&t&&K.ms(t).poison>0){const o=nearOf(t,1)[0];if(o){const s=K.ms(o);s.poison=Math.max(s.poison,5);s.poisonUntil=now()+6;K.addVuln(o,'poison',.02*s.poison,6);}}}}},
  'b18:0':{n:'\u591c\u5e55',d:'\u4f60\u6bcf\u500b\u5f71\u8b93\u5168\u968a\u8ff4\u907f +1\uff085 \u5f71 +5\uff09',tick:m=>{const n=N(P.shadow);if(n>0)for(const x of team())buffX(x,'dodge',n*m,1.2,'v2night');}},
  'b18:1':{n:'\u501f\u5f71',d:'\u968a\u53cb\u8ff4\u907f\u6210\u529f\u4e5f\u66ff\u4f60 +1 \u5f71\uff08\u6bcf 2 \u79d2 1 \u6b21\uff09',on:{dodge:(c,m)=>{if(ally(c.actor)&&now()-N(V.cnt.bs)>=2){V.cnt.bs=now();P.shadow=Math.min(5,N(P.shadow)+1);}}}},
  'b19:0':{n:'\u8840\u796d',d:'\u4f60\u80cc\u523a\u7206\u64ca\u6642\u5168\u968a\u56de 1% HP',on:{back:(c,m)=>{if(c.crit)for(const x of team())healTo(x,mhp(x)*.01*m);}}},
  'b19:1':{n:'\u8840\u50b5',d:'\u968a\u53cb\u6bcf\u640d\u5931 10% \u6700\u5927 HP\uff0c\u4f60\u4e0b\u4e00\u6b21\u80cc\u523a +5%\uff08\u6700\u591a +25%\uff09',on:{hurt:(c,m)=>{if(ally(c.actor)){V.cnt.debt=N(V.cnt.debt)+N(c.actualDamage)/mhp(c.actor);}}},backPre:(c,m)=>{const n=Math.min(5,Math.floor(N(V.cnt.debt)*10));if(n>0){c.damage*=1+.05*n*m;V.cnt.debt=0;}}},
  
  'b20:0':{n:'\u9707\u6ce2',d:'\u6cf0\u5766\u8e0f\u5730\u5f8c 5 \u79d2\uff0c\u5168\u968a\u5c0d\u88ab\u8e0f\u4e2d\u7684\u602a\u91cd\u64ca\u50b7\u5bb3 +15%',on:{rageEnd:(c,m)=>{if(K.sch()===20)win('stomp',5,{v:.15*m});}},out:(c,m)=>c.heavy&&inWin('stomp')?V.win.stomp.v:0},
  'b20:1':{n:'\u52a9\u5a01',d:'\u968a\u53cb\u6253\u51fa\u91cd\u64ca\u6642\u4f60 +3 \u6012',on:{hit:(c,m)=>{if(ally(c.actor)&&c.heavy)R.addRage(3*m);}}},
  'b21:0':{n:'\u9435\u58c1',d:'\u4f60\u72c2\u6012\u671f\u9593\u5168\u968a\u53d7\u50b7 \u221210%',inc:(c,m)=>R.raging()?.10*m:0},
  'b21:1':{n:'\u5b88\u671b',d:'\u968a\u53cb HP \u4f4e\u65bc 30% \u6642\u4f60 +10 \u6012\uff08\u540c\u4e00\u540d\u968a\u53cb 15 \u79d2\u4e00\u6b21\uff09',on:{hurt:(c,m)=>{const x=c.actor;if(ally(x)&&hp(x)<mhp(x)*.3){const w=V.watch||(V.watch=new WeakMap());if(now()-N(w.get(x))>=15){w.set(x,now());R.addRage(10*m);}}}}},
  'b22:0':{n:'\u6230\u543c\u56de\u97ff',d:'\u72c2\u6012\u7d50\u675f\u5f8c\uff0c\u5168\u968a\u7684\u9023\u6253\u6548\u679c\u518d\u7559 4 \u79d2\uff08\u6a5f\u7387\u6e1b\u534a\uff09',on:{rageEnd:(c,m)=>win('cryEcho',4,{v:.075*m})}},
  'b22:1':{n:'\u9f4a\u547c',d:'\u968a\u53cb\u6bcf\u9023\u6253\u4e00\u6b21\u4f60 +2 \u6012',on:{chain:(c,m)=>{if(ally(c.actor))R.addRage(2*m);}}},
  'b23:0':{n:'\u8840\u6230',d:'\u4f60 HP \u4f4e\u65bc 50% \u6642\u5168\u968a\u8fd1\u6230\u50b7\u5bb3 +10%',out:(c,m)=>c.kind==='melee'&&hp(player)<mhp(player)*.5?.10*m:0},
  'b23:1':{n:'\u8840\u4ec7',d:'\u968a\u53cb\u5012\u4e0b\u6642\u4f60\u7acb\u523b\u6eff\u6012\uff0830 \u79d2\u4e00\u6b21\uff09',on:{allyDown:(c,m)=>{if(now()-N(V.cnt.rev)>=30){V.cnt.rev=now();R.fullRage();}}}},
  
  'b24:0':{n:'\u7834\u9c57',d:'\u76ee\u6a19\u8eab\u4e0a\u6bcf\u5c64\u525d\u843d\u8b93\u5168\u968a\u5c0d\u5b83\u50b7\u5bb3 +2%\uff085 \u5c64 +10%\uff09',out:(c,m)=>c.target?.02*R.weakB(c.target)*m:0},
  'b24:1':{n:'\u5354\u7375',d:'\u968a\u53cb\u7206\u64ca\u6709\u525d\u843d\u7684\u76ee\u6a19\u6642 20% \u518d +1 \u5c64',on:{hit:(c,m)=>{if(ally(c.actor)&&c.critical&&R.weakB(c.target)>0&&Math.random()<.2*m)R.addWeakB(c.target,1);}}},
  'b25:0':{n:'\u9f8d\u9c57\u5e87\u8b77',d:'\u9006\u9c57\u7ffb\u8d77\u6642\u5168\u968a\u5f97\u5230 5% \u6700\u5927 HP \u7684\u8b77\u76fe',on:{scaleUp:(c,m)=>{for(const x of team())shieldTo(x,mhp(x)*.05*m,10);}}},
  'b25:1':{n:'\u5206\u64d4',d:'\u968a\u53cb\u88ab\u6253\u6642\u4f60\u4e0b\u4e00\u6b21\u9006\u9c57\u53cd\u5f48\u7684\u91cf +10%\uff08\u6700\u591a +50%\uff09',on:{hurt:(c,m)=>{if(ally(c.actor))V.cnt.share=Math.min(.5,N(V.cnt.share)+.1*m);}}},
  'b26:0':{n:'\u9f8d\u8a9e\u5171\u9cf4',d:'\u7576\u524d\u90a3\u4e00\u53e5\u9f8d\u8a9e\u5c0d\u968a\u53cb\u7684\u6548\u679c +25%',out:(c,m)=>ally(c.actor)&&K.phraseOn&&K.phraseOn(3)?.03*m:0,inc:(c,m)=>ally(c.actor)&&K.phraseOn&&K.phraseOn(0)?.02*m:0},
  'b26:1':{n:'\u61c9\u548c',d:'\u968a\u53cb\u6bcf\u65bd\u653e\u4e00\u6b21\u5927\u7d55\uff0c\u4e0b\u4e00\u53e5\u9f8d\u8a9e\u63d0\u65e9 3 \u79d2',on:{allyUlt:(c,m)=>{P.phraseAt=N(P.phraseAt)-3;}}},
  'b27:0':{n:'\u8840\u9c57\u5171\u632f',d:'\u4f60\u6bcf\u6b21\u6263 HP\uff0c\u5168\u968a 3 \u79d2\u5167\u5c0d\u6709\u525d\u843d\u7684\u76ee\u6a19\u50b7\u5bb3 +6%',on:{pay:(c,m)=>win('bloodScale',3,{v:.06*m})},out:(c,m)=>inWin('bloodScale')&&R.weakB(c.target)>0?V.win.bloodScale.v:0},
  'b27:1':{n:'\u8840\u796d\u9c57',d:'\u968a\u53cb\u640d\u5931 HP \u6642 10% \u66ff\u76ee\u6a19 +1 \u5c64\u525d\u843d',on:{hurt:(c,m)=>{if(ally(c.actor)&&Math.random()<.1*m){const t=mainT();if(t)R.addWeakB(t,1);}}}},
  
  'b28:0':{n:'\u5e7b\u5203\u5171\u821e',d:'\u5206\u8eab\u5728\u5834\u6642\uff0c\u5168\u968a\u6bcf 5 \u64ca\u591a\u4e00\u6bb5 15% \u7684\u5e7b\u5f71\u8ffd\u64ca',on:{hit:(c,m)=>{if(R.clones()>0&&K.isTeam(c.actor)&&c.source!=='class-v2'){const w=V.five||(V.five=new WeakMap());const n=N(w.get(c.actor))+1;w.set(c.actor,n);if(n%5===0)dmg(c.target,N(c.actualDamage)*.15*m,'physical');}}}},
  'b28:1':{n:'\u5f71\u5f9e',d:'\u968a\u53cb\u6253\u5012\u602a\u6642\uff0c\u4f60\u7684\u5206\u8eab\u7acb\u523b\u591a\u653b\u64ca\u4e00\u6b21',on:{kill:(c,m)=>{if(ally(c.actor)){const t=mainT();if(t)for(let i=0;i<R.clones();i++)dmg(t,B()*.15*m,'physical');}}}},
  'b29:0':{n:'\u93e1\u57df\u64f4\u5f35',d:'\u93e1\u57df\u88e1\u7684\u6613\u50b7\u5c0d\u5168\u968a\u518d +3%',tick:m=>{if(R.clones()>0)for(const t of ens())K.addVuln(t,'v2mirror',.03*m,1);}},
  'b29:1':{n:'\u6298\u5149',d:'\u968a\u53cb\u88ab\u6cd5\u8853\u6253\u4e2d\u6642 10% \u89f8\u767c\u4e00\u6b21\u93e1\u9762\u53cd\u5f48',inc:(c,m)=>{if(ally(c.actor)&&c.kind==='magic'&&Math.random()<.1*m&&live(c.attacker)){dmg(c.attacker,N(c.damage),'magic');return 1;}return 0;}},
  'b30:0':{n:'\u5171\u5922',d:'\u5bf5\u7269\u5165\u5922\u6642\uff0c\u4e5f\u66ff\u968a\u53cb\u7684\u540c\u4f34\u5404\u64cb 1 \u6b21\u653b\u64ca',inc:(c,m)=>{const ps=CC.__pets&&CC.__pets.state;if(ps&&now()<N(ps.dreamUntil)&&c.actor&&!c.actor.cls&&c.actor!==player){const b=V.dreamBlock||(V.dreamBlock=new WeakSet());if(!b.has(c.actor)){b.add(c.actor);return 1;}}return 0;}},
  'b30:1':{n:'\u5922\u5f15',d:'\u968a\u53cb\u7684\u540c\u4f34\u6bcf\u653b\u64ca 5 \u6b21\uff0c\u5165\u5922\u51b7\u537b \u22121 \u79d2',on:{petHit:(c,m)=>{if(c.companion&&!comps().includes(c.companion)){V.cnt.dreamN=N(V.cnt.dreamN)+1;if(V.cnt.dreamN%5===0){const ps=CC.__pets&&CC.__pets.state;if(ps)ps.dreamAt=N(ps.dreamAt)-1*m;}}}}},
  'b31:0':{n:'\u788e\u93e1\u9918\u6ce2',d:'\u5206\u8eab\u7206\u70b8\u70b8\u5230\u7684\u602a\uff0c5 \u79d2\u5167\u53d7\u5230\u5168\u968a\u50b7\u5bb3 +8%',on:{cloneGone:(c,m)=>{for(const t of K.freeMode()?nearOf(mainT(),3):ens().slice(0,3))K.addVuln(t,'v2shard',.08*m,5);}}},
  'b31:1':{n:'\u93e1\u511f',d:'\u968a\u53cb\u4e00\u6b21\u88ab\u6253\u6389 10% \u4ee5\u4e0a HP \u6642\uff0c\u4f60\u514d\u8cbb\u591a 1 \u500b\u5206\u8eab\uff0812 \u79d2\u4e00\u6b21\uff09',on:{hurt:(c,m)=>{if(ally(c.actor)&&N(c.actualDamage)>=mhp(c.actor)*.1&&now()-N(V.cnt.mc)>=12){V.cnt.mc=now();R.addClone();}}}},
 };
 function raiseOne(){try{const list=player.summonsV2||(player.summonsV2=[]);if(list.filter(x=>x._armyExtra&&live(x)).length>=5)return;const form=W.__afkMainSumForm?W.__afkMainSumForm():(typeof _sumDefaultForm==='function'?_sumDefaultForm(player):null),e=form&&typeof _sumTierOf==='function'?_sumTierOf(form):null,a=API();if(!e||!a)return;
  list.push({uid:typeof uid==='function'?uid():'army'+Math.random(),skId:'sk_summon',form,lv:e.mob.lv,hp:e.mob.hp,mhp:e.mob.hp,_atkCd:5,_armyExtra:true,_classSpirit:true,_classExpires:a.now()+15});}catch(e){}}
 
 const F1={
  knight:{n:'\u8a93\u7d04\u5171\u9cf4',d:'\u4f60\u653e\u51fa\u8a93\u7d04\u65ac\u6642\uff0c\u5168\u968a 4 \u79d2\u50b7\u5bb3 +8%',on:{oath:(c,m)=>win('vowUp',4,{v:.08*m})},out:(c,m)=>inWin('vowUp')?V.win.vowUp.v:0},
  royal:{n:'\u65d7\u4e0b\u9023\u64ca',d:'\u738b\u65d7\u7bc4\u570d\u5167\u7684\u968a\u53cb\u6bcf\u6b21\u653b\u64ca 5% \u9023\u6253 2 \u4e0b\u3014\u6b21\u5143\uff1a\u5168\u968a\u3015',chain:(a,m)=>R.flagOn()&&K.inFlag(a)?.05*m:0},
  elf:{n:'\u7cbe\u9748\u7bad\u6a19\u8a18',d:'\u7cbe\u9748\u7bad\u547d\u4e2d\u5f8c 4 \u79d2\uff0c\u5168\u968a\u5c0d\u8a72\u76ee\u6a19\u7684\u9060\u8ddd\u8207\u9b54\u6cd5\u50b7\u5bb3 +8%',on:{arrow:(c,m)=>{if(c.t)(V.arrowMark||(V.arrowMark=new WeakMap())).set(c.t,{until:now()+4,v:.08*m});}},out:(c,m)=>{const z=V.arrowMark&&c.target&&V.arrowMark.get(c.target);return z&&z.until>now()&&(c.kind==='ranged'||c.kind==='magic')?z.v:0;}},
  mage:{n:'\u5143\u7d20\u9918\u6ce2',d:'\u5143\u7d20\u7206\u767c\u6642\uff0c\u5168\u968a 5 \u79d2\u5167\u8a72\u5c6c\u6027\u50b7\u5bb3 +10%',on:{burst:(c,m)=>win('eleUp',5,{e:c.e||null,v:.10*m})}},
  dark:{n:'\u5f71\u8972\u7834\u7dbb',d:'\u4f60\u80cc\u523a\u6642\uff0c\u5168\u968a 3 \u79d2\u5167\u5c0d\u8a72\u76ee\u6a19\u7206\u64ca\u50b7\u5bb3 +15%',on:{back:(c,m)=>{if(c.t)debuffMain(c.t,'critVuln',.15*m,3);}}},
  warrior:{n:'\u72c2\u6012\u611f\u67d3',d:'\u4f60\u72c2\u6012\u671f\u9593\uff0c\u5168\u968a\u6bcf\u6b21\u653b\u64ca 8% \u9023\u6253 2 \u4e0b',chain:(a,m)=>R.raging()?.08*m:0},
  dragon:{n:'\u6536\u5272\u7834\u53e3',d:'\u4f60\u6536\u5272\u6642\uff0c\u5168\u968a 4 \u79d2\u5167\u5c0d\u8a72\u76ee\u6a19\u50b7\u5bb3 +10%',on:{harvest:(c,m)=>{if(c.t)K.addVuln(c.t,'v2breach',.10*m,4);}}},
  illusion:{n:'\u5e7b\u8c61\u63a9\u8b77',d:'\u5206\u8eab\u5728\u5834\u6642\uff0c\u5168\u968a\u53d7\u5230\u7684\u55ae\u9ad4\u50b7\u5bb3 \u22126%',inc:(c,m)=>R.clones()>0&&!c.aoe?.06*m:0},
 };
 const F2={
  knight:{n:'\u501f\u8a93\u56de\u8b77',d:'\u968a\u53cb\u88ab\u6253\u4e5f\u66ff\u4f60 +1 \u501f\u528d\u8a93\uff08\u6bcf 2 \u79d2 1 \u6b21\uff09\uff1b\u4f60\u66ff\u968a\u53cb\u64cb\u4e0b\u50b7\u5bb3\u6642\uff0c\u4ed6\u56de 3% HP',on:{hurt:(c,m)=>{if(ally(c.actor)&&now()-N(V.cnt.bo)>=2){V.cnt.bo=now();R.addBoath(1);}},guardBlock:(c,m)=>{if(c.x)healTo(c.x,mhp(c.x)*.03*m);}}},
  royal:{n:'\u5c0f\u65d7\u6230\u529f',d:'\u968a\u53cb\u6253\u5012\u88ab\u5c0f\u738b\u65d7\u6a19\u8a18\u7684\u76ee\u6a19\uff0c\u4e0b\u4e00\u6b21\u6a19\u8a18\u591a 2 \u79d2',on:{kill:(c,m)=>{if(ally(c.actor)&&R.isFlag(c.target))V.cnt.flagPlus=2*m;},markNew:(c,m)=>{if(V.cnt.flagPlus){S.markUntil=N(S.markUntil)+V.cnt.flagPlus;V.cnt.flagPlus=0;}}}},
  elf:{n:'\u7cbe\u9748\u540c\u884c',d:'\u968a\u53cb\u6bcf\u547d\u4e2d 10 \u6b21\uff0c\u4f60\u7684\u7cbe\u9748\u4e5f\u8ffd\u52a0\u4e00\u64ca\uff1b\u7cbe\u9748\u5728\u5834\u6642\u5168\u968a\u540c\u4f34\u50b7\u5bb3 +6%',on:{hit:(c,m)=>{if(ally(c.actor)){V.cnt.sp10=N(V.cnt.sp10)+1;if(V.cnt.sp10%10===0)spiritHit(c.target,B()*.25*m);}}},petOut:(c,m)=>.06*m},
  mage:{n:'\u501f\u5143\u7d20',d:'\u968a\u53cb\u6253\u51fa\u7684\u5c6c\u6027\u4e5f\u66ff\u4f60\u758a\u5c0f\u5143\u7d20\u8f2a\u76e4\uff08\u6bcf\u7a2e\u5c6c\u6027\u6bcf 4 \u79d2 1 \u5c64\uff09',on:{hit:(c,m)=>{if(ally(c.actor)&&ELS.includes(c.element)){const k='bw'+c.element;if(now()-N(V.cnt[k])>=4/m){V.cnt[k]=now();R.addWheel(1,c.element);}}}}},
  dark:{n:'\u501f\u52e2\u80cc\u523a',d:'\u968a\u53cb\u5632\u8af7\u76ee\u6a19\u6642\uff0c\u4f60\u5c0d\u5b83\u7684\u4e0b\u4e00\u64ca\u7b97\u80cc\u523a\uff08\u6bcf 5 \u79d2\u4e00\u6b21\uff09',on:{hurt:(c,m)=>{if(ally(c.actor)&&now()-N(V.cnt.bt)>=5/m){V.cnt.bt=now();S.stepReady=true;}}}},
  warrior:{n:'\u540c\u4ec7',d:'\u968a\u53cb\u6bcf\u640d\u5931 10% HP \u4f60 +5 \u6012\uff1b\u4f60\u72c2\u6012\u6642\u5168\u968a\u5438\u8840 +1%',on:{hurt:(c,m)=>{if(ally(c.actor)){V.cnt.hate=N(V.cnt.hate)+N(c.actualDamage)/mhp(c.actor);while(V.cnt.hate>=.1){V.cnt.hate-=.1;R.addRage(5*m);}}}},tick:m=>{if(R.raging())for(const x of team())buffX(x,'leech2',.01*m,1.2,'v2hate');}},
  dragon:{n:'\u5354\u529b\u525d\u9c57',d:'\u968a\u53cb\u7206\u64ca\u6642 15% \u66ff\u76ee\u6a19 +1 \u5c64\u525d\u843d',on:{hit:(c,m)=>{if(ally(c.actor)&&c.critical&&Math.random()<.15*m)R.addWeakL(c.target,1);}}},
  illusion:{n:'\u66ff\u8eab\u56de\u79ae',d:'\u66ff\u8eab\u66ff\u968a\u53cb\u64cb\u4e0b\u653b\u64ca\u5f8c\uff0c\u90a3\u540d\u968a\u53cb\u4e0b\u4e00\u64ca +15%',on:{decoyBlock:(c,m)=>{if(c.x&&c.x!==player)buffX(c.x,'nextDamage',.15*m,10,'v2thanks',{charges:1});}}},
 };
 
 const X=(d,o)=>Object.assign({d},o||{});
 const CL={
  '\u738b\u5ead\u8fd1\u885b':[X('\u8a93\u7d04\u65ac\u6253\u4e2d\u88ab\u5c0f\u738b\u65d7\u6a19\u8a18\u7684\u76ee\u6a19\u6642\uff0c\u5168\u968a\u90a3 4 \u79d2\u7684\u589e\u50b7\u6539\u6210 +12%',{on:{oath:(c,m)=>{if(R.isFlag(c.t)&&inWin('vowUp'))V.win.vowUp.v=Math.max(V.win.vowUp.v,.12*m);}}}),X('\u4f60\u66ff\u968a\u53cb\u64cb\u4e0b\u653b\u64ca\u6642\uff0c\u66ff\u653b\u64ca\u8005\u63d2\u4e0a\u5c0f\u738b\u65d7',{on:{guardBlock:(c,m)=>{if(c.att)R.plant(c.att,6);}}})],
  '\u98a8\u8a93\u528d\u885b':[X('\u8a93\u7d04\u65ac\u9644\u5e36\u4e00\u6b21\u7cbe\u9748\u8ffd\u64ca\uff0830%\uff09',{on:{oath:(c,m)=>spiritHit(c.t,N(c.dmg)*.3*m)}}),X('\u7cbe\u9748\u6bcf\u8ffd\u64ca\u4e00\u6b21\uff0c\u4f60\u4e0b\u4e00\u6b21\u8a93\u7d04\u65ac\u547d\u4e2d +10',{on:{spiritHit:(c,m)=>{V.cnt.oathHit=Math.min(50,N(V.cnt.oathHit)+10*m);}},oathPre:(c,m)=>{if(V.cnt.oathHit){buffX(player,'nextHit',V.cnt.oathHit,2,'v2oh');V.cnt.oathHit=0;}}})],
  '\u79d8\u5178\u528d\u4f7f':[X('\u8a93\u7d04\u65ac\u5e36\u5c0f\u5143\u7d20\u8f2a\u76e4\u76ee\u524d\u90a3\u4e00\u7a2e\u5c6c\u6027',{oathPre:(c,m)=>{const e=Array.from(S.els).pop();if(e){c.element=e;c.damage*=1+.0*m;}}}),X('\u5c0f\u5143\u7d20\u8f2a\u76e4\u7206\u767c\u6642\u4f60 +2 \u528d\u8a93',{on:{wheelBurst:(c,m)=>R.addOath(2)}})],
  '\u8755\u6bd2\u5f71\u885b':[X('\u8a93\u7d04\u65ac\u6253\u4e2d\u4e2d\u6bd2\u7684\u76ee\u6a19\u6642\uff0c\u6bd2 +2 \u5c64',{on:{oath:(c,m)=>{if(poison(c.t)>0)addPoison(c.t,2);}}}),X('\u4f60\u6bcf\u80cc\u523a\u4e00\u6b21 +1 \u528d\u8a93',{on:{back:(c,m)=>R.addOath(1)}})],
  '\u8840\u6012\u72c2\u6230\u58eb':[X('\u72c2\u6012\u4e2d\u8a93\u7d04\u65ac\u7d66\u5168\u968a\u7684\u589e\u50b7\u6539\u6210 +12%',{on:{oath:(c,m)=>{if(R.raging()&&inWin('vowUp'))V.win.vowUp.v=Math.max(V.win.vowUp.v,.12*m);}}}),X('\u4f60\u6bcf +20 \u6012\u56de 2% HP',{tick:m=>{const r=R.rage(),l=N(V.cnt.lastRage);if(r>l)V.cnt.rageAcc=N(V.cnt.rageAcc)+(r-l);V.cnt.lastRage=r;while(N(V.cnt.rageAcc)>=20){V.cnt.rageAcc-=20;healTo(player,mhp(player)*.02*m);}}})],
  '\u9f8d\u8a9e\u9023\u5203':[X('\u8a93\u7d04\u65ac\u6253\u4e2d\u6709\u6dfa\u525d\u843d\u7684\u76ee\u6a19\u6642\uff0c\u6dfa\u525d\u843d +1',{on:{oath:(c,m)=>{if(R.weakL(c.t)>0)R.addWeakL(c.t,1);}}}),X('\u76ee\u6a19\u6bcf\u6709 3 \u5c64\u6dfa\u525d\u843d\uff0c\u4f60 +1 \u528d\u8a93',{on:{weakFull:(c,m)=>R.addOath(1)}})],
  '\u93e1\u5fc3\u9a0e\u58eb':[X('\u8a93\u7d04\u65ac\u6642\u66ff\u8eab\u540c\u6642\u63ee\u4e00\u6b21\uff0830%\uff09',{on:{oath:(c,m)=>{if(live(c.t))dmg(c.t,N(c.dmg)*.3*m,'physical');}}}),X('\u66ff\u8eab\u88ab\u6253\u7834\u6642\u4f60 +2 \u528d\u8a93',{on:{decoyBlock:(c,m)=>R.addOath(2)}})],
  '\u738b\u76fe\u7d71\u5e25':[X('\u738b\u65d7\u4e0b\u7684\u968a\u53cb\u8209\u76fe\u6642\u6e1b\u50b7\u518d +5%',{inc:(c,m)=>R.flagOn()&&K.inFlag(c.actor)&&c.actor&&c.actor.eq&&c.actor.eq.shield?.05*m:0}),X('\u501f\u528d\u8a93\u6eff 3 \u5c64\u6642\u738b\u65d7\u7bc4\u570d\u5927\u4e00\u5708\u3014\u6b21\u5143\uff1a\u738b\u65d7\u6548\u679c +10%\u3015',{flagRange:()=>K.freeMode()&&R.boath()>=3?1:0,out:(c,m)=>!K.freeMode()&&R.boath()>=3&&R.flagOn()?.10*.15*m:0,inc:(c,m)=>!K.freeMode()&&R.boath()>=3&&R.flagOn()?.10*.2*m:0})],
  '\u68ee\u5ead\u9818\u4e3b':[X('\u738b\u65d7\u4e0b\u968a\u53cb\u7684\u9060\u8ddd\u653b\u64ca\u9023\u6253\u6a5f\u7387\u6539\u6210 8%',{chain:(a,m,c)=>R.flagOn()&&K.inFlag(a)&&(!c||c.kind==='ranged')?.08*m:0}),X('\u7cbe\u9748\u7684\u8ffd\u64ca\u5403\u5b88\u885b\u7684\u52a0\u6210',{spiritBonus:m=>guards().length?.15*m:0})],
  '\u738b\u5ead\u5492\u5e2b':[X('\u738b\u65d7\u4e0b\u968a\u53cb\u7684\u6cd5\u8853\u53e6\u6709 5% \u514d\u8cbb\u518d\u653e\u4e00\u6b21',{recast:m=>R.flagOn()?.05*m:0}),X('\u5c0f\u5143\u7d20\u8f2a\u76e4\u7206\u767c\u6642\uff0c\u5b88\u885b\u4e0b\u4e00\u64ca\u5e36\u90a3\u4e00\u7a2e\u5c6c\u6027\u4e26 +50%',{on:{wheelBurst:(c,m)=>{V.cnt.guardNext=.5*m;}},petOut:(c,m)=>{if(V.cnt.guardNext&&c.companion&&guards().includes(c.companion)){const v=V.cnt.guardNext;V.cnt.guardNext=0;return v;}return 0;}})],
  '\u591c\u51a0\u541b\u4e3b':[X('\u738b\u65d7\u7bc4\u570d\u5167\uff0c\u80cc\u523a\u7684\u7206\u64ca\u50b7\u5bb3\u53e6 +10%',{on:{back:(c,m)=>{if(R.flagOn()&&K.inFlag(player)&&c.t)debuffMain(c.t,'critVuln',.10*m,1);}}}),X('\u4f60\u7684\u5b88\u885b\u6253\u4e2d\u88ab\u5632\u8af7\u7684\u76ee\u6a19\u6642\uff0c\u4e5f\u66ff\u4f60\u758a 1 \u5c64\u6bd2',{on:{petHit:(c,m)=>{if(c.companion&&guards().includes(c.companion)&&c.target&&c.target._ironGuardTaunt)addPoison(c.target,1);}}})],
  '\u6230\u65d7\u66b4\u541b':[X('\u4f60\u72c2\u6012\u6642\uff0c\u738b\u65d7\u4e0b\u7684\u9023\u6253\u6a5f\u7387\u52a0\u500d',{chainMul:(a,m)=>R.raging()&&R.flagOn()&&K.inFlag(a)?2:1}),X('\u968a\u53cb\u5728\u738b\u65d7\u4e0b\u88ab\u6253\uff0c\u4f60 +2 \u6012',{on:{hurt:(c,m)=>{if(ally(c.actor)&&R.flagOn()&&K.inFlag(c.actor))R.addRage(2*m);}}})],
  '\u9f8d\u8a93\u738b':[X('\u738b\u65d7\u4e0b\u7684\u968a\u53cb\u6253\u6709\u6dfa\u525d\u843d\u7684\u76ee\u6a19\uff0c\u9023\u6253\u6a5f\u7387 +5%',{chain:(a,m,c)=>R.flagOn()&&K.inFlag(a)&&c&&R.weakL(c.target)>0?.05*m:0}),X('\u5b88\u885b\u6253\u4e2d\u88ab\u6a19\u8a18\u7684\u76ee\u6a19\u6642 +1 \u6dfa\u525d\u843d',{on:{petHit:(c,m)=>{if(c.companion&&guards().includes(c.companion)&&c.target&&(c.target===P.mark||R.isFlag(c.target)))R.addWeakL(c.target,1);}}})],
  '\u93e1\u5ef7\u4e4b\u4e3b':[X('\u66ff\u8eab\u4e5f\u7b97\u5728\u738b\u65d7\u4e0b',{tick:m=>{}}),X('\u66ff\u8eab\u64cb\u4e0b\u653b\u64ca\u6642\uff0c\u5b88\u885b\u5c0d\u653b\u64ca\u8005\u53cd\u64ca\u4e00\u6b21',{on:{decoyBlock:(c,m)=>{if(c.att)for(const g of guards())guardHit(g,c.att);}}})],
  '\u68ee\u6797\u76fe\u885b':[X('\u88ab\u6a19\u8a18\u7684\u76ee\u6a19\u6253\u4f60\u6642\uff0c\u4f60 +1 \u501f\u528d\u8a93',{on:{hurt:(c,m)=>{if(c.actor===player&&c.attacker&&(R.isFlag(c.attacker)||c.attacker===P.mark||(V.arrowMark&&V.arrowMark.get(c.attacker))))R.addBoath(1);}}}),X('\u501f\u528d\u8a93\u6eff 3 \u5c64\u6642\u7cbe\u9748\u7bad\u63d0\u65e9\u5c04\u51fa',{on:{boathFull:(c,m)=>{const t=mainT();if(t)spiritArrow(t);}}})],
  '\u738b\u5ead\u904a\u4fe0':[X('\u7cbe\u9748\u7bad\u547d\u4e2d\u6642\u63d2\u4e0a\u5c0f\u738b\u65d7',{on:{arrow:(c,m)=>R.plant(c.t,6)}}),X('\u968a\u53cb\u6253\u5012\u5c0f\u738b\u65d7\u76ee\u6a19\uff0c\u4f60\u4e0b\u4e00\u652f\u7cbe\u9748\u7bad +50%',{on:{kill:(c,m)=>{if(ally(c.actor)&&R.isFlag(c.target))V.cnt.arrowUp=.5*m;}}})],
  '\u661f\u5f26\u8853\u5e2b':[X('\u7cbe\u9748\u7bad\u5e36\u5c0f\u5143\u7d20\u8f2a\u76e4\u76ee\u524d\u7684\u5c6c\u6027',{on:{arrow:(c,m)=>{const e=Array.from(S.els).pop();if(e&&c.t)dmg(c.t,B()*.2*m,'magic');}}}),X('\u5c0f\u5143\u7d20\u8f2a\u76e4\u7206\u767c\u6642\u7cbe\u9748\u7bad\u7acb\u523b\u53ef\u4ee5\u518d\u5c04',{on:{wheelBurst:(c,m)=>{const t=mainT();if(t)spiritArrow(t);}}})],
  '\u6697\u6797\u7375\u624b':[X('\u7cbe\u9748\u7bad\u9644 2 \u5c64\u6bd2',{on:{arrow:(c,m)=>addPoison(c.t,2)}}),X('\u96b1\u8de1\u4e2d\u7684\u7b2c\u4e00\u652f\u7bad\u7b97\u80cc\u523a',{on:{arrowPre:(c,m)=>{if(inWin('hidden')){V.win.hidden.until=0;c.damage*=1+backMult()*m;markBack(c.target);}}}})],
  '\u8352\u91ce\u6230\u5f13':[X('\u7cbe\u9748\u7bad\u547d\u4e2d\u6642\u4f60 +5 \u6012',{on:{arrow:(c,m)=>R.addRage(5*m)}}),X('\u72c2\u6012\u4e2d\u7cbe\u9748\u7bad\u6539\u6210\u6bcf 5 \u652f\u5c04\u4e00\u6b21',{tick:m=>{}})],
  '\u9f8d\u9c57\u5c04\u624b':[X('\u7cbe\u9748\u7bad +1 \u6dfa\u525d\u843d',{on:{arrow:(c,m)=>R.addWeakL(c.t,1)}}),X('\u76ee\u6a19\u6dfa\u525d\u843d\u6eff 3 \u5c64\u6642\u7cbe\u9748\u7bad\u63d0\u65e9\u5c04\u51fa',{on:{weakFull:(c,m)=>{if(c.t)spiritArrow(c.t);}}})],
  '\u93e1\u7fbd\u5e7b\u5c04':[X('\u7cbe\u9748\u7bad\u5c04\u51fa\u6642\u66ff\u8eab\u4e5f\u5c04\u4e00\u652f\uff0830%\uff09',{on:{arrow:(c,m)=>{if(c.t)dmg(c.t,B()*.3*m,'ranged');}}}),X('\u66ff\u8eab\u64cb\u4e0b\u653b\u64ca\u5f8c\uff0c\u4f60\u4e0b\u4e00\u652f\u7bad\u5fc5\u5b9a\u7206\u64ca',{on:{decoyBlock:(c,m)=>{V.cnt.arrowCrit=1;}}})],
  '\u7b26\u7532\u8ce2\u8005':[X('\u5143\u7d20\u7206\u767c\u6642\u4f60\u62ff\u5230 10% \u6700\u5927 HP \u8b77\u76fe',{on:{burst:(c,m)=>shieldTo(player,mhp(player)*.10*m,10)}}),X('\u501f\u528d\u8a93\u6bcf\u5c64\u8b93\u4f60\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 \u22123%',{inc:(c,m)=>c.actor===player&&c.kind==='magic'?.03*R.boath()*m:0})],
  '\u661f\u51a0\u5c0e\u5e2b':[X('\u5143\u7d20\u7206\u767c\u6642\u5c0d\u4e3b\u76ee\u6a19\u63d2\u5c0f\u738b\u65d7',{on:{burst:(c,m)=>{const t=mainT();if(t)R.plant(t,6);}}}),X('\u968a\u53cb\u6253\u5012\u5c0f\u738b\u65d7\u76ee\u6a19\uff0c\u4f60\u88dc\u4e0a\u4e00\u7a2e\u7f3a\u7684\u5143\u7d20',{on:{kill:(c,m)=>{if(ally(c.actor)&&R.isFlag(c.target))R.addEle(1);}}})],
  '\u5143\u7d20\u5171\u9cf4\u8005':[X('\u5143\u7d20\u7206\u767c\u6642\u7cbe\u9748\u540c\u6642\u5674\u4e00\u6b21\uff0850%\uff09',{on:{burst:(c,m)=>{for(const t of burstHits())spiritHit(t,B()*2.5*.5*m);}}}),X('\u7cbe\u9748\u7684\u653b\u64ca\u4e5f\u66ff\u4f60\u758a\u5143\u7d20',{on:{spiritHit:(c,m)=>R.addEle(1,c.t)}})],
  '\u6697\u8755\u5492\u5e2b':[X('\u88ab\u5143\u7d20\u7206\u767c\u6253\u4e2d\u7684\u602a\u5404\u4e0a 2 \u5c64\u6bd2',{on:{burst:(c,m)=>{for(const t of burstHits())addPoison(t,2);}}}),X('\u80cc\u523a\u90a3\u4e00\u4e0b\u7684\u6cd5\u8853 +20%',{backPre:(c,m)=>{if(c.skillId||c.kind==='magic')c.damage*=1+.2*m;}})],
  '\u8840\u7130\u8853\u58eb':[X('\u5143\u7d20\u7206\u767c\u6642\u4f60 +15 \u6012',{on:{burst:(c,m)=>R.addRage(15*m)}}),X('\u72c2\u6012\u6642\u65bd\u6cd5\u6539\u6263 1% HP\uff0c\u4e0d\u8017 MP',{costHook:m=>R.raging()})],
  '\u9f8d\u8a9e\u6cd5\u5e2b':[X('\u88ab\u5143\u7d20\u7206\u767c\u6253\u4e2d\u7684\u602a +1 \u6dfa\u525d\u843d',{on:{burst:(c,m)=>{for(const t of burstHits())R.addWeakL(t,1);}}}),X('\u76ee\u6a19\u6dfa\u525d\u843d\u6eff 3 \u5c64\u6642\uff0c\u4f60\u88dc\u4e0a\u4e00\u7a2e\u7f3a\u7684\u5143\u7d20',{on:{weakFull:(c,m)=>R.addEle(1,c.t)}})],
  '\u5e7b\u5922\u7de8\u7e54\u8005':[X('\u5143\u7d20\u7206\u767c\u6642\u66ff\u8eab\u540c\u6642\u7206\u4e00\u6b21\uff0830%\uff09',{on:{burst:(c,m)=>{if(R.decoys()>0)for(const t of burstHits())dmg(t,B()*2.5*.3*m,'magic');}}}),X('\u66ff\u8eab\u64cb\u4e0b\u653b\u64ca\u6642\u4f60\u88dc\u4e0a\u4e00\u7a2e\u7f3a\u7684\u5143\u7d20',{on:{decoyBlock:(c,m)=>R.addEle(1)}})],
  '\u6697\u8a93\u885b':[X('\u4f60\u80cc\u523a\u6642 +1 \u501f\u528d\u8a93',{on:{back:(c,m)=>R.addBoath(1)}}),X('\u501f\u528d\u8a93\u6eff 3 \u5c64\u6642\uff0c\u4f60\u7684\u4e0b\u4e00\u64ca\u7b97\u80cc\u523a',{on:{boathFull:(c,m)=>{P.stepReady=true;}}})],
  '\u591c\u5e55\u5bc6\u4f7f':[X('\u4f60\u80cc\u523a\u7684\u76ee\u6a19\u63d2\u4e0a 4 \u79d2\u5c0f\u738b\u65d7',{on:{back:(c,m)=>R.plant(c.t,4)}}),X('\u5c0f\u738b\u65d7\u76ee\u6a19\u5012\u4e0b\u6642\uff0c\u8b77\u9001\u5c0d\u8c61\u56de 5% HP',{on:{kill:(c,m)=>{if(R.isFlag(c.target)){const x=escort();healTo(x,mhp(x)*.05*m);}}}})],
  '\u6708\u5f71\u7375\u5203':[X('\u4f60\u80cc\u523a\u6642\u7cbe\u9748\u88dc\u4e00\u64ca\uff0830%\uff09',{on:{back:(c,m)=>{if(c.t)spiritHit(c.t,N(c.dmg||B())*.3*m);}}}),X('\u7cbe\u9748\u7684\u8ffd\u64ca\u4e5f\u7b97\u80cc\u523a',{spiritBonus:m=>backMult()*m})],
  '\u79d8\u6bd2\u8853\u58eb':[X('\u4f60\u80cc\u523a\u6642\u5c0f\u5143\u7d20\u8f2a\u76e4 +1 \u5c64',{on:{back:(c,m)=>R.addWheel(1)}}),X('\u5c0f\u5143\u7d20\u8f2a\u76e4\u7206\u767c\u6642\u5168\u90e8\u6575\u4eba\u4e0a 2 \u5c64\u6bd2',{on:{wheelBurst:(c,m)=>{for(const t of (V.wheelHit||ens()).filter(live))addPoison(t,2);}}})],
  '\u8840\u722a\u72c2\u5f92':[X('\u72c2\u6012\u6642\uff0c\u80cc\u523a\u5f8c\u5168\u968a\u7684\u7206\u64ca\u589e\u50b7\u6539\u6210 +20%',{on:{back:(c,m)=>{if(R.raging()&&c.t)debuffMain(c.t,'critVuln',.20*m,3);}}}),X('\u4f60\u6bcf\u80cc\u523a\u4e00\u6b21 +5 \u6012',{on:{back:(c,m)=>R.addRage(5*m)}})],
  '\u8755\u9f8d\u7375\u624b':[X('\u4f60\u80cc\u523a\u6642 +1 \u6dfa\u525d\u843d',{on:{back:(c,m)=>R.addWeakL(c.t,1)}}),X('\u6709\u6dfa\u525d\u843d\u7684\u76ee\u6a19\u4e2d\u6bd2\u6642\uff0c\u6bd2\u50b7 +20%',{flag:'poisonWeak'})],
  '\u5f71\u93e1\u6bba\u624b':[X('\u66ff\u8eab\u6253\u51fa\u7684\u653b\u64ca\u4e5f\u6703\u958b\u51fa\u80cc\u523a\u7834\u7dbb',{on:{echo:(c,m)=>{if(c.t)debuffMain(c.t,'critVuln',.15*m,3);}}}),X('\u66ff\u8eab\u64cb\u4e0b\u653b\u64ca\u5f8c\uff0c\u4f60\u7684\u4e0b\u4e00\u64ca\u7b97\u80cc\u523a',{on:{decoyBlock:(c,m)=>{P.stepReady=true;}}})],
  '\u9435\u58c1\u7834\u9663\u8005':[X('\u4f60\u72c2\u6012\u6642\u8209\u76fe\u6e1b\u50b7\u518d +10%',{inc:(c,m)=>c.actor===player&&R.raging()&&player.eq&&player.eq.shield?.10*m:0}),X('\u501f\u528d\u8a93\u6bcf\u5c64\u8b93\u4f60\u7684\u91cd\u64ca +5%',{out:(c,m)=>c.actor===player&&c.heavy?.05*R.boath()*m:0})],
  '\u6230\u65d7\u7d71\u9818':[X('\u72c2\u6012\u6642\u9023\u6253\u6253\u4e2d\u5c0f\u738b\u65d7\u76ee\u6a19\uff0c\u90a3\u4e00\u4e0b\u518d +10%',{out:(c,m)=>c.actor===player&&R.raging()&&c.origin==='class-chain'&&R.isFlag(c.target)?.10*m:0}),X('\u5c0f\u738b\u65d7\u76ee\u6a19\u5012\u4e0b\u6642\u4f60 +10 \u6012',{on:{kill:(c,m)=>{if(R.isFlag(c.target))R.addRage(10*m);}}})],
  '\u7378\u9748\u9b25\u58eb':[X('\u4f60\u72c2\u6012\u6642\u5bf5\u7269\u4e5f\u6703\u9023\u6253',{petChain:m=>R.raging()?.2*m:0}),X('\u5bf5\u7269\u6bcf\u653b\u64ca 5 \u6b21\u4f60 +3 \u6012',{on:{petHit:(c,m)=>{if(c.companion&&pets().includes(c.companion)){V.cnt.pet5=N(V.cnt.pet5)+1;if(V.cnt.pet5%5===0)R.addRage(3*m);}}}})],
  '\u7b26\u6587\u6230\u72c2':[X('\u72c2\u6012\u671f\u9593\u7684\u9023\u6253\uff0c\u6253\u51fa\u7684\u90a3\u4e00\u4e0b\u5e36\u4f60\u76ee\u524d\u7684\u5143\u7d20',{out:(c,m)=>c.actor===player&&R.raging()&&c.origin==='class-chain'&&S.els.size?.05*S.els.size*m:0}),X('\u5c0f\u5143\u7d20\u8f2a\u76e4\u6bcf\u6eff\u4e00\u6b21\uff0c\u4f60 +20 \u6012',{on:{wheelBurst:(c,m)=>R.addRage(20*m)}})],
  '\u5f71\u722a\u72c2\u5f92':[X('\u72c2\u6012\u6642\u7684\u9023\u6253\u7b97\u80cc\u523a',{out:(c,m)=>{if(c.actor===player&&R.raging()&&c.origin==='class-chain'){markBack(c.target);return backMult()*m;}return 0;}}),X('\u4f60\u6bcf\u80cc\u523a\u4e00\u6b21 +5 \u6012',{on:{back:(c,m)=>R.addRage(5*m)}})],
  '\u9f8d\u8840\u7834\u8ecd':[X('\u72c2\u6012\u6642\u7684\u9023\u6253 +1 \u6dfa\u525d\u843d',{on:{hit:(c,m)=>{if(c.actor===player&&R.raging()&&c.origin==='class-chain')R.addWeakL(c.target,1);}}}),X('\u4f60\u6bcf\u6536\u5272\u4e00\u6b21 +20 \u6012',{on:{harvest:(c,m)=>R.addRage(20*m)}})],
  '\u5e7b\u7532\u5de8\u4eba':[X('\u4f60\u72c2\u6012\u6642\u66ff\u8eab\u4e5f\u6703\u9023\u6253',{on:{chain:(c,m)=>{if(c.actor===player&&R.decoys()>0&&live(c.target))dmg(c.target,N(c.damage)*.3*m,'physical');}}}),X('\u66ff\u8eab\u64cb\u4e0b\u6cd5\u8853\u6642\u4f60 +5 \u6012',{on:{decoyBlock:(c,m)=>{if(c.kind==='magic')R.addRage(5*m);}}})],
  '\u9f8d\u76fe\u5b88\u671b':[X('\u4f60\u6bcf\u6536\u5272\u4e00\u6b21 +2 \u501f\u528d\u8a93',{on:{harvest:(c,m)=>R.addBoath(2)}}),X('\u501f\u528d\u8a93\u6bcf\u5c64\u8b93\u4f60\u5c0d\u6709\u525d\u843d\u7684\u76ee\u6a19\u50b7\u5bb3 +4%',{out:(c,m)=>c.actor===player&&R.weak(c.target)>0?.04*R.boath()*m:0})],
  '\u9f8d\u5ead\u65d7\u624b':[X('\u4f60\u6536\u5272\u6642\u5c0d\u90a3\u500b\u76ee\u6a19\u63d2\u5c0f\u738b\u65d7',{on:{harvest:(c,m)=>R.plant(c.t,6)}}),X('\u5c0f\u738b\u65d7\u76ee\u6a19\u6bcf 3 \u79d2 +1 \u525d\u843d',{tick:m=>{if(now()-N(V.cnt.fw)>=3){V.cnt.fw=now();for(const t of ens())if(R.isFlag(t))R.addWeakB(t,1);}}})],
  '\u7fe1\u7fe0\u9f8d\u4f7f':[X('\u4f60\u6536\u5272\u6642\u7cbe\u9748\u88dc\u4e00\u64ca\uff0850%\uff09',{on:{harvest:(c,m)=>{if(c.t)spiritHit(c.t,B()*.5*m);}}}),X('\u7cbe\u9748\u5728\u5834\u6642\u5168\u968a\u706b\u6c34\u98a8\u5730\u6297\u6027\u5404 +10',{tick:m=>{if(R.spirit())for(const x of team())buffX(x,'resist',10*m,1.2,'v2jade');}})],
  '\u53e4\u8a9e\u9f8d\u5deb':[X('\u4f60\u6536\u5272\u6642\u5c0f\u5143\u7d20\u8f2a\u76e4 +1 \u5c64',{on:{harvest:(c,m)=>R.addWheel(1)}}),X('\u5c0f\u5143\u7d20\u8f2a\u76e4\u7206\u767c\u6642\u4e3b\u76ee\u6a19 +2 \u525d\u843d',{on:{wheelBurst:(c,m)=>{const t=mainT();if(t)R.addWeakB(t,2);}}})],
  '\u6697\u9c57\u7375\u6bba\u8005':[X('\u88ab\u4f60\u6536\u5272\u7684\u76ee\u6a19\u4e0a 3 \u5c64\u6bd2',{on:{harvest:(c,m)=>addPoison(c.t,3)}}),X('\u4f60\u80cc\u523a\u6642 +1 \u525d\u843d',{on:{back:(c,m)=>R.addWeakB(c.t,1)}})],
  '\u9f8d\u8840\u72c2\u6230':[X('\u4f60\u6bcf\u6536\u5272\u4e00\u6b21 +20 \u6012',{on:{harvest:(c,m)=>R.addRage(20*m)}}),X('\u4f60\u6263 HP \u6642\u4e3b\u76ee\u6a19 +1 \u525d\u843d\uff08\u6bcf 2 \u79d2\u6700\u591a 1 \u6b21\uff09',{on:{pay:(c,m)=>{if(now()-N(V.cnt.pw)>=2){V.cnt.pw=now();const t=mainT();if(t)R.addWeakB(t,1);}}}})],
  '\u5922\u9c57\u884c\u8005':[X('\u4f60\u6536\u5272\u6642\u66ff\u8eab\u88dc\u4e00\u64ca\uff0830%\uff09',{on:{harvest:(c,m)=>{if(c.t)dmg(c.t,B()*.3*m,'physical');}}}),X('\u66ff\u8eab\u64cb\u4e0b\u653b\u64ca\u6642\u4f60\u62ff\u5230 5% \u8b77\u76fe',{on:{decoyBlock:(c,m)=>shieldTo(player,mhp(player)*.05*m,10)}})],
  '\u93e1\u76fe\u9a0e\u58eb':[X('\u5206\u8eab\u5728\u5834\u6642\u4f60\u8209\u76fe\u6e1b\u50b7\u518d +10%',{inc:(c,m)=>c.actor===player&&R.clones()>0&&player.eq&&player.eq.shield?.10*m:0}),X('\u5206\u8eab\u88ab\u6253\u7834\u6642 +1 \u501f\u528d\u8a93',{on:{cloneGone:(c,m)=>R.addBoath(1)}})],
  '\u5e7b\u5ef7\u6307\u63ee\u8005':[X('\u5206\u8eab\u5728\u5834\u6642\u5c0f\u738b\u65d7\u591a\u7559 5 \u79d2',{tick:m=>{V.win.cloneFlagExt={until:now()+1.2};}}),X('\u5c0f\u738b\u65d7\u76ee\u6a19\u5012\u4e0b\u6642\u591a\u4e00\u500b\u5206\u8eab',{on:{kill:(c,m)=>{if(R.isFlag(c.target))R.addClone();}}})],
  '\u68ee\u5922\u4f7f':[X('\u5206\u8eab\u5728\u5834\u6642\u7cbe\u9748\u50b7\u5bb3 +20%',{spiritBonus:m=>R.clones()>0?.2*m:0}),X('\u7cbe\u9748\u8ffd\u64ca 10% \u8b93\u76ee\u6a19\u7761 1 \u79d2\uff08\u982d\u76ee\u7121\u6548\uff09',{on:{spiritHit:(c,m)=>{if(c.t&&!isBoss(c.t)&&Math.random()<.1*m)status(c.t,'sleep',1);}}})],
  '\u79d8\u5922\u8ce2\u8005':[X('\u5206\u8eab\u7684\u653b\u64ca\u5e36\u5c0f\u5143\u7d20\u8f2a\u76e4\u76ee\u524d\u7684\u5c6c\u6027',{out:(c,m)=>c.actor===player&&c.source==='class-core'&&R.clones()>0&&S.els.size?.05*m:0}),X('\u5c0f\u5143\u7d20\u8f2a\u76e4\u7206\u767c\u6642\u591a\u4e00\u500b\u5206\u8eab',{on:{wheelBurst:(c,m)=>R.addClone()}})],
  '\u591c\u5922\u523a\u5ba2':[X('\u5206\u8eab\u7684\u653b\u64ca\u4e0a 1 \u5c64\u6bd2',{on:{cloneHit:(c,m)=>addPoison(c.t,1)}}),X('\u4f60\u80cc\u523a\u6642\u591a\u4e00\u500b\u5206\u8eab\uff0810 \u79d2\u4e00\u6b21\uff09',{on:{back:(c,m)=>{if(now()-N(V.cnt.bc)>=10){V.cnt.bc=now();R.addClone();}}}})],
  '\u8840\u93e1\u9b25\u58eb':[X('\u5206\u8eab\u88ab\u6253\u7834\u6642\u4f60 +10 \u6012',{on:{cloneGone:(c,m)=>R.addRage(10*m)}}),X('\u72c2\u6012\u6642\u591a\u4e00\u500b\u5206\u8eab',{on:{rageStart:(c,m)=>R.addClone()}})],
  '\u9f8d\u5922\u5851\u5f62\u5e2b':[X('\u5206\u8eab\u5728\u5834\u6642\u6536\u5272\u50b7\u5bb3 +15%',{harvestBonus:m=>R.clones()>0?.15*m:0}),X('\u76ee\u6a19\u6dfa\u525d\u843d\u6eff 3 \u5c64\u6642\u591a\u4e00\u500b\u5206\u8eab',{on:{weakFull:(c,m)=>R.addClone()}})],
 };
 
 let ACT=[];   
 function auraKeyOf(s){return s&&s.plan&&s.plan.v2a||null;}
 function refreshAuras(){ACT=[];try{for(const s of CC.activeAuras(player)){const k=auraKeyOf(s);if(!k)continue;for(const d of k.defs.map(x=>AURA_DEF(x)).filter(Boolean))ACT.push(d);}}catch(e){}
  V.auraSpirit=0;V.auraRecast=0;V.hookPoisonWeak=false;const m=AM();for(const d of ACT){if(d.spiritBonus)V.auraSpirit+=d.spiritBonus(m);if(d.recast)V.auraRecast=Math.max(V.auraRecast,d.recast(m));if(d.flag==='poisonWeak')V.hookPoisonWeak=true;}}
 P.flagRange=()=>{if(!on())return 0;let r=0;for(const d of ACT)if(d.flagRange)try{r=Math.max(r,N(d.flagRange()));}catch(e){}return r;};
 function AURA_DEF(x){if(x[0]==='b')return AUR[x[1]];if(x[0]==='f1')return F1[x[1]];if(x[0]==='f2')return F2[x[1]];if(x[0]==='c'){const l=CL[x[1]];return l&&l[x[2]];}return null;}
 hook('*',()=>{});
 const _onEv=onEv;
 function emit(ev,c){_onEv(ev,c);const m=AM();for(const d of ACT){const f=d.on&&d.on[ev];if(f)try{f(c||{},m);}catch(e){ERR(e);}}}
 const auraOut=c=>{let n=0;const m=AM();for(const d of ACT)if(d.out)try{n+=N(d.out(c,m));}catch(e){}return n;};
 const auraIn=c=>{let n=0;const m=AM();for(const d of ACT)if(d.inc)try{n+=N(d.inc(c,m));}catch(e){}return Math.min(.9,n);};
 const auraPet=c=>{let n=0;const m=AM();for(const d of ACT)if(d.petOut)try{n+=N(d.petOut(c,m));}catch(e){}return n;};
 const auraPre=(k,c)=>{const m=AM();for(const d of ACT){const f=d[k]||(d.on&&d.on[k]);if(f)try{f(c,m);}catch(e){}}};
 
 const BASE_IDX=t=>{const m=/^v3_[a-z]+_(\d+)$/.exec(t.id);return m?+m[1]:-1;};
 function rewriteAuras(){let n=0;
  for(const t of D.trees){const list=t.skills.filter(s=>s.type==='\u5149\u74b0').sort((a,b)=>a.stage-b.stage);if(list.length<2)continue;
   let defs;if(t.requiresFusionTransfer){const cl=CL[t.name];if(!cl||!F1[t.base]||!F2[t.partnerKey])continue;
    defs=[{n:F1[t.base].n,d:F1[t.base].d+'\uff1b\u3010'+(TAG[t.name]||t.name)+'\u3011'+cl[0].d,keys:[['f1',t.base],['c',t.name,0]]},{n:F2[t.partnerKey].n,d:F2[t.partnerKey].d+'\uff1b\u3010'+(TAG[t.name]||t.name)+'\u3011'+cl[1].d,keys:[['f2',t.partnerKey],['c',t.name,1]]}];}
   else{const i=BASE_IDX(t);if(i<0||!AUR['b'+i+':0'])continue;defs=[0,1].map(j=>({n:AUR['b'+i+':'+j].n,d:AUR['b'+i+':'+j].d,keys:[['b','b'+i+':'+j]]}));}
   list.slice(0,2).forEach((s,j)=>{const d=defs[j];const plan=Object.assign({},s.plan,{ops:[],v2a:{defs:d.keys}});
    const desc=d.d+'\u3002'+(t.requiresFusionTransfer?'\u96d9\u6838\u5171\u632f\u89f8\u767c\u5f8c 4 \u79d2\uff0c\u9019\u500b\u5149\u74b0\u7684\u6578\u5b57 ×1.5\u3002':'')+SUF;
    const patch={name:t.name+'\u30fb'+d.n,description:desc,plan};Object.assign(s,patch);const e=C.skills.get(s.id);if(e)Object.assign(e,patch);n++;});}
  return n;}
 
 const TAG={'\u738b\u5ead\u8fd1\u885b':'\u8fd1\u885b','\u98a8\u8a93\u528d\u885b':'\u98a8\u8a93','\u79d8\u5178\u528d\u4f7f':'\u79d8\u5178','\u8755\u6bd2\u5f71\u885b':'\u8755\u6bd2','\u8840\u6012\u72c2\u6230\u58eb':'\u8840\u6012','\u9f8d\u8a9e\u9023\u5203':'\u9023\u5203','\u93e1\u5fc3\u9a0e\u58eb':'\u93e1\u5fc3','\u738b\u76fe\u7d71\u5e25':'\u738b\u76fe','\u68ee\u5ead\u9818\u4e3b':'\u68ee\u5ead','\u738b\u5ead\u5492\u5e2b':'\u5492\u5e2b','\u591c\u51a0\u541b\u4e3b':'\u591c\u51a0','\u6230\u65d7\u66b4\u541b':'\u6230\u65d7','\u9f8d\u8a93\u738b':'\u9f8d\u8a93','\u93e1\u5ef7\u4e4b\u4e3b':'\u93e1\u5ef7','\u68ee\u6797\u76fe\u885b':'\u76fe\u885b','\u738b\u5ead\u904a\u4fe0':'\u904a\u4fe0','\u661f\u5f26\u8853\u5e2b':'\u661f\u5f26','\u6697\u6797\u7375\u624b':'\u6697\u6797','\u8352\u91ce\u6230\u5f13':'\u8352\u91ce','\u9f8d\u9c57\u5c04\u624b':'\u9f8d\u9c57','\u93e1\u7fbd\u5e7b\u5c04':'\u93e1\u7fbd','\u7b26\u7532\u8ce2\u8005':'\u7b26\u7532','\u661f\u51a0\u5c0e\u5e2b':'\u661f\u51a0','\u5143\u7d20\u5171\u9cf4\u8005':'\u5171\u9cf4','\u6697\u8755\u5492\u5e2b':'\u6697\u8755','\u8840\u7130\u8853\u58eb':'\u8840\u7130','\u9f8d\u8a9e\u6cd5\u5e2b':'\u9f8d\u8a9e','\u5e7b\u5922\u7de8\u7e54\u8005':'\u5e7b\u5922','\u6697\u8a93\u885b':'\u6697\u8a93','\u591c\u5e55\u5bc6\u4f7f':'\u5bc6\u4f7f','\u6708\u5f71\u7375\u5203':'\u6708\u5f71','\u79d8\u6bd2\u8853\u58eb':'\u79d8\u6bd2','\u8840\u722a\u72c2\u5f92':'\u8840\u722a','\u8755\u9f8d\u7375\u624b':'\u8755\u9f8d','\u5f71\u93e1\u6bba\u624b':'\u5f71\u93e1','\u9435\u58c1\u7834\u9663\u8005':'\u7834\u9663','\u6230\u65d7\u7d71\u9818':'\u7d71\u9818','\u7378\u9748\u9b25\u58eb':'\u7378\u9748','\u7b26\u6587\u6230\u72c2':'\u7b26\u6587','\u5f71\u722a\u72c2\u5f92':'\u5f71\u722a','\u9f8d\u8840\u7834\u8ecd':'\u7834\u8ecd','\u5e7b\u7532\u5de8\u4eba':'\u5e7b\u7532','\u9f8d\u76fe\u5b88\u671b':'\u9f8d\u76fe','\u9f8d\u5ead\u65d7\u624b':'\u65d7\u624b','\u7fe1\u7fe0\u9f8d\u4f7f':'\u7fe1\u7fe0','\u53e4\u8a9e\u9f8d\u5deb':'\u9f8d\u5deb','\u6697\u9c57\u7375\u6bba\u8005':'\u6697\u9c57','\u9f8d\u8840\u72c2\u6230':'\u72c2\u6230','\u5922\u9c57\u884c\u8005':'\u5922\u9c57','\u93e1\u76fe\u9a0e\u58eb':'\u93e1\u76fe','\u5e7b\u5ef7\u6307\u63ee\u8005':'\u5e7b\u5ef7','\u68ee\u5922\u4f7f':'\u68ee\u5922','\u79d8\u5922\u8ce2\u8005':'\u79d8\u5922','\u591c\u5922\u523a\u5ba2':'\u591c\u5922','\u8840\u93e1\u9b25\u58eb':'\u8840\u93e1','\u9f8d\u5922\u5851\u5f62\u5e2b':'\u9f8d\u5922'};
 
 
 
 function rewriteUlts(){let n=0;
  for(const t of D.trees)for(const s of t.skills){if(s.type!=='\u5927\u7d55')continue;let ch=false;
   const ops=s.plan.ops.map(o=>{if(o.kind==='buff'&&o.key==='haste'){ch=true;if(o.target==='guards')return Object.assign({},o,{key:'v2chain'});return [Object.assign({},o,{key:'procExtra'}),Object.assign({},o,{key:'v2recast'})];}return o;}).flat();
   if(!ch)continue;let d=String(s.description||'');
   d=d.replace(/\u5168\u968a (\d+) \u79d2\u653b\u64ca\u3001\u65bd\u6cd5\u901f\u5ea6 \+30%/g,'\u5168\u968a $1 \u79d2\u5167\u6bcf\u6b21\u653b\u64ca 30% \u9023\u6253 2 \u4e0b\u3001\u6bcf\u6b21\u65bd\u6cd5 30% \u514d\u8cbb\u518d\u653e\u4e00\u6b21').replace(/\u5b88\u885b (\d+) \u79d2\u653b\u64ca\u901f\u5ea6 \+30%/g,'\u5b88\u885b $1 \u79d2\u5167\u6bcf\u6b21\u653b\u64ca 30% \u9023\u6253 2 \u4e0b');
   const plan=Object.assign({},s.plan,{ops});const patch={plan,description:d};Object.assign(s,patch);const e=C.skills.get(s.id);if(e)Object.assign(e,patch);n++;}
  return n;}
 const ULT_LINK={knight:'\u65bd\u653e +1 \u528d\u8a93\uff1b\u528d\u8a93\u6eff\u5c64\u6642\u65bd\u653e\uff0c\u9019\u4e00\u62db\u6548\u679c +20% \u4e26\u6d88\u8017\u528d\u8a93\uff08\u7b97\u4e00\u6b21\u8a93\u7d04\u65ac\uff09',royal:'\u738b\u65d7\u5728\u5834\u6642\u65bd\u653e\uff0c\u9019\u4e00\u62db\u7684\u6301\u7e8c\u6642\u9593 +3 \u79d2\uff1b\u6c92\u6709\u738b\u65d7\u6642\u65bd\u653e\uff0c\u7acb\u523b\u63d2\u4e00\u9762 3 \u79d2\u7684\u81e8\u6642\u738b\u65d7',elf:'\u65bd\u653e\u7b97 3 \u7bad\uff08\u63d0\u65e9\u51fa\u7cbe\u9748\u7bad\uff09\uff1b\u6709\u50b7\u5bb3\u7684\u62db\u5f0f\u56fa\u5b9a\u5403\u98a8\u7684\u8ddd\u96e2\u52a0\u6210 +15%',mage:'\u4f9d\u9019\u4e00\u62db\u7684\u5c6c\u6027\u758a 1 \u5c64\u5143\u7d20\uff1b\u6c92\u6709\u5c6c\u6027\u7684\u62db\u5f0f\u88dc\u4f60\u7f3a\u7684\u90a3\u4e00\u7a2e',dark:'\u9019\u4e00\u62db\u7684\u7b2c\u4e00\u6bb5\u50b7\u5bb3\u5fc5\u5b9a\u7b97\u80cc\u523a\uff1b\u6c92\u6709\u50b7\u5bb3\u7684\u62db\u5f0f\u6539\u6210\u4e0b\u4e00\u64ca\u5fc5\u5b9a\u80cc\u523a',warrior:'\u65bd\u653e +15 \u6012\uff1b\u72c2\u6012\u4e2d\u65bd\u653e\u7684\u9019\u4e00\u62db\u51b7\u537b \u221220%',dragon:'\u547d\u4e2d +2 \u5c64\u525d\u843d\uff1b\u76ee\u6a19\u5df2\u6eff\u5c64\u6642\u9019\u4e00\u62db\u76f4\u63a5\u7b97\u4e00\u6b21\u6536\u5272',illusion:'\u5206\u8eab\u540c\u6642\u65bd\u653e\u4e00\u6b21 30% \u6548\u679c\u7684\u7248\u672c\uff08\u6bcf\u500b\u5206\u8eab\u4e00\u6b21\uff09'};
 function ultNotes(){for(const t of D.trees)for(const s of t.skills){if(s.type!=='\u5927\u7d55')continue;const add='\u3010'+(({knight:'\u9a0e\u58eb',royal:'\u738b\u65cf',elf:'\u5996\u7cbe',mage:'\u6cd5\u5e2b',dark:'\u9ed1\u6697\u5996\u7cbe',warrior:'\u6230\u58eb',dragon:'\u9f8d\u9a0e\u58eb',illusion:'\u5e7b\u8853\u58eb'})[t.base]||'')+'\u9023\u52d5\u3011'+ULT_LINK[t.base]+(t.requiresFusionTransfer?'\uff1b\u878d\u5408\u6d3e\u65bd\u653e\u5927\u7d55\u4e5f\u7b97\u89f8\u767c\u4e00\u6b21\u672c\u8077\u8077\u696d\u5e95\uff08\u501f\u4f86\u7684\u5f37\u9805 ×1.5\uff0c4 \u79d2\uff09':'')+'\u3002';
   if(!ULT_LINK[t.base]||String(s.description).indexOf('\u9023\u52d5\u3011')>=0)continue;const d=String(s.description||'').replace(/\u3002?$/,'\u3002')+add;s.description=d;const e=C.skills.get(s.id);if(e)e.description=d;}}
 function ultCast(args,s,target){
  const b=base(),t0=target||mainT(),hasDmg=s.plan.ops.some(o=>o.kind==='hit'||o.kind==='settle');let bonus=0,oath=false,harv=false;
  let why='';try{why=CC.reason(player,s,t0);}catch(e){}if(why)return oCast.apply(this,args);
  if(b==='knight'){if(R.oath()>=3){bonus+=.2;oath=true;P.stack=0;}else R.addOath(1);}
  if(b==='dark'){if(hasDmg){bonus+=backMult();markBack(t0);}else P.stepReady=true;}
  if(b==='dragon'&&t0&&R.weakB(t0)>=5){bonus+=.6;R.clearWeakB(t0);harv=true;P.harvestAt=now();}
  if(bonus)buffX(player,'nextDamage',bonus,2,'v2ult',{charges:1});
  const rage=R.raging(),r=oCast.apply(this,args);try{delete CC.state(player).buffs['v2:v2ult:nextDamage'];}catch(e){}
  if(!r||!r.ok)return r;
  try{
   if(oath)emit('oath',{t:t0,dmg:N(r.actual)});if(harv)emit('harvest',{t:t0});
   if(b==='royal'){if(R.flagOn()){const st=CC.state(player).buffs;for(const k in st)if(k.indexOf(s.id+':')===0)st[k].until+=3;for(const x of team()){const sx=CC.state(x).buffs;for(const k in sx)if(k.indexOf(s.id+':')===0)sx[k].until+=3;}}else{P.order={type:'focus',mult:1};P.orderUntil=now()+3;P.flag=K.pt(player);}}
   if(b==='elf'){const a0=N(P.arrows);P.arrows=a0+3;if(Math.floor(a0/10)!==Math.floor((a0+3)/10)&&t0)spiritArrow(t0);}
   if(b==='mage'){R.addEle(1,t0);}
   if(b==='warrior'){R.addRage(15);if(rage){const cds=player.classPath.cooldowns||{};const left=N(cds.ult)-Date.now();if(left>0)cds.ult=Date.now()+left*.8;}}
   if(b==='dragon'&&hasDmg){for(const t of (s.plan.ops.some(o=>o.all)?zone(chMode(s.plan.channel)):[t0]))R.addWeakB(t,2);}
   if(b==='illusion'&&N(r.actual)>0&&t0){for(let i=0;i<R.clones();i++)dmg(t0,N(r.actual)*.3,s.plan.channel==='magic'?'magic':'physical');}
   const tr=tree();if(tr&&tr.requiresFusionTransfer)S.linkUntil=now()+4;
   emit('ult',{s});
  }catch(e){ERR(e);}
  return r;}
 
 
 
 const CTRL=['stun','freeze','stone','sleep','paralyze','paralysis','bind','fear','confuse','silence','magicseal','slow','slowAtk','moveSlow','attackSlow','charm','taunt'];
 function teamIncoming(c){const v=c.actor,att=c.attacker;let m=1;
  if(inWin('magicCut')&&c.kind==='magic'&&CC.shieldAmount(player,true)>0)m*=1-V.win.magicCut.v;
  if(inWin('magicCut2')&&c.kind==='magic')m*=1-V.win.magicCut2.v;
  if(v===player&&inWin('selfMagicCut')&&c.kind==='magic'&&(!V.win.selfMagicCut.shield||CC.shieldAmount(player,true)>0))m*=1-V.win.selfMagicCut.v;
  if(inWin('singleCut')&&!c.aoe)m*=1-V.win.singleCut.v;
  if(inWin('eleCut')&&ELS.includes(c.element))m*=1-V.win.eleCut.v;
  if(inDFlag(v)){if(inWin('dflagMagicCut')&&c.kind==='magic')m*=1-V.win.dflagMagicCut.v;if(inWin('dflagMeleeCut')&&(c.kind==='melee'||c.normalAttack&&c.kind!=='magic'))m*=1-V.win.dflagMeleeCut.v;if(inWin('dflagCritCut')&&(c.critical||c.crit))m*=1-V.win.dflagCritCut.v;if(inWin('dflagHeavyCut')&&c.heavy)m*=1-V.win.dflagHeavyCut.v;}
  if(v===player){if(inWin('boathCut'))m*=1-V.win.boathCut.v*R.boath();if(inWin('hitGuard'))m*=1-Math.min(.1,.01*N(V.win.hitGuard.n));if(inWin('rangedCut')&&c.kind==='ranged'&&CC.shieldAmount(player,true)>0)m*=1-V.win.rangedCut.v;
   const sl=V.seal&&att&&V.seal.get(att);if(sl&&sl>now())m*=.7;
   const es=wv('eleShield');if(es&&c.element===es.e&&CC.shieldAmount(player,true)>0)m*=.5;}
  m*=1-auraIn(c);
  c.damage*=Math.max(0,m);}
 function blockers(c){const v=c.actor,att=c.attacker;
  
  const lure=V.lure&&att&&V.lure.get(att);
  if((lure&&lure>now())||((inWin('decoyTake')&&(!V.win.decoyTake.shield||CC.shieldAmount(player,true)>0))&&R.doubles()>0&&Math.random()<V.win.decoyTake.v)){c.damage=0;emit('decoyBlock',{att,kind:c.kind,x:v});return true;}
  if(v!==player&&inWin('cloneCover')&&N(V.win.cloneCover.n)>0){V.win.cloneCover.n--;c.damage=0;emit('decoyBlock',{att,kind:c.kind,x:v});return true;}
  if(v===player&&inWin('reflectOnce')&&c.kind==='magic'&&live(att)){V.win.reflectOnce.until=0;dmg(att,N(c.damage),'magic');c.damage=0;return true;}
  if(inWin('cover')&&v!==player&&c.damage>0){const w=V.win.cover;const low=w.low?team().filter(x=>x!==player&&x.cls).sort((a,b)=>hp(a)/mhp(a)-hp(b)/mhp(b))[0]:v;if(v===low){const n=c.damage*w.v;c.damage-=n;try{API().damage(player,n,{actor:att,attacker:att,type:'true',source:'class-v2-cover',redirected:true,origin:'redirect',noProc:true});}catch(e){}emit('guardBlock',{att,x:v});}}
  return false;}
 const oEv=CC.event;
 CC.event=function(name,c){
  if(!on()||!c)return oEv.apply(this,arguments);
  try{sync();}catch(e){}
  if(name==='beforeHurt'&&c.actor&&K.isTeam(c.actor)&&N(c.damage)>0){
   try{const v=c.actor;
    if(v===player&&inWin('martyr'))V.win.martyr.n=Math.min(10,N(V.win.martyr.n)+1);
    if(v===player&&inWin('reflectUp')&&P.reflectNext&&live(c.attacker))dmg(c.attacker,N(c.damage)*(V.win.reflectUp.v+N(V.cnt.share)),'physical');
    if(v===player&&P.reflectNext&&N(V.cnt.share)>0&&!inWin('reflectUp')&&live(c.attacker)){dmg(c.attacker,N(c.damage)*V.cnt.share,'physical');V.cnt.share=0;}
    if(blockers(c))return oEv.apply(this,arguments);
    teamIncoming(c);
    if(v===player&&inWin('hurtRage')){const w=V.win.hurtRage;const cut=c.damage*w.v;c.damage-=cut;R.addRage(Math.max(1,Math.round(cut/mhp(player)*100)));}
    if(v===player&&inWin('poisonWall')&&CC.shieldAmount(player,true)>0&&live(c.attacker))addPoison(c.attacker,1);
    if(v===player&&inWin('hitBackWeak')&&CC.shieldAmount(player,true)>0&&live(c.attacker))R.addWeakL(c.attacker,1);
   }catch(e){ERR(e);}
   const dodgeBefore=N((CC.state(c.actor).resources.dodge||{}).until);
   const r=oEv.apply(this,arguments);
   try{const du=N((CC.state(c.actor).resources.dodge||{}).until);if(du>dodgeBefore&&c.damage===0){const v=c.actor;emit('dodge',{actor:v,att:c.attacker});
     if(v===player){if(inWin('dodgeOath'))R.addOath(1);if(inWin('dodgePoison')&&live(c.attacker))addPoison(c.attacker,1);if(inWin('dodgeBoath')&&CC.shieldAmount(player,true)>0)R.addBoath(1);if(inWin('dodgeRage'))R.addRage(3);}}}catch(e){ERR(e);}
   return r;}
  if(name==='afterHurt'&&c.actor&&K.isTeam(c.actor)){const r=oEv.apply(this,arguments);
   try{if(N(c.actualDamage)>0&&c.origin!=='reflection'){const v=c.actor;emit('hurt',c);
     if(v===player&&inWin('lostRage')){const w=V.win.lostRage;w.acc=N(w.acc)+N(c.actualDamage)/mhp(player);while(w.acc>=w.per){w.acc-=w.per;R.addRage(w.v);}}
     if(v!==player&&inWin('allyHitOath')&&now()-N(V.win.allyHitOath.at)>=1){V.win.allyHitOath.at=now();R.addOath(1);}
     if(!(hp(v)>0)&&v!==player&&v.cls)emit('allyDown',{x:v});}}catch(e){ERR(e);}
   return r;}
  if(name==='beforeStatus'&&c.actor&&K.isTeam(c.actor)){try{const k=c.statusKind||c.kind;const w=wv('immune');
    if(w&&(w.team||c.actor===player)&&w.kinds.includes(k)&&(!w.flag||inDFlag(c.actor))){c.immune=true;c.duration=0;return;}
    if(c.actor===player&&inWin('ctrlOnce')&&CC.shieldAmount(player,true)>0&&CTRL.includes(k)){V.win.ctrlOnce.until=0;c.immune=true;c.duration=0;return;}
    if((inWin('noBreak')||inWin('noBreakMp')&&inDFlag(c.actor))&&['silence','magicseal'].includes(k)){c.immune=true;c.duration=0;return;}}catch(e){ERR(e);}
   return oEv.apply(this,arguments);}
  if((name==='beforeHit'||name==='beforeSkill')&&c.actor&&K.isTeam(c.actor)&&!c.__v2){c.__v2=1;
   const a=c.actor,t=c.target;let add=0;
   try{
    
    if(a===player&&c.source==='class-core'){
     if(base()==='elf'&&N(P.spiritAt)===now()){if(V.lastArrow!==P.spiritAt){V.lastArrow=P.spiritAt;emit('arrow',{t});}auraPre('arrowPre',c);if(V.cnt.arrowUp){add+=V.cnt.arrowUp;V.cnt.arrowUp=0;}if(V.cnt.arrowCrit){add+=critX();V.cnt.arrowCrit=0;}}
     else if(ptn()==='elf'&&N(S.spiritAt)===now()){add+=N(V.auraSpirit);const w=wv('spiritVuln');if(w&&w.t===t)add+=w.v;V.spiritSeen.add(t);if(V.lastSp!==S.spiritAt){V.lastSp=S.spiritAt;emit('spiritHit',{t});if(inWin('spiritWheel'))R.addWheel(1);}}
     else if(base()==='illusion'&&N(P.clHitAt)===now()){emit('cloneHit',{t});const w=wv('cloneVuln');if(w&&w.t===t)add+=w.v;}}
    if(a===player){
     if(inWin('allBack')||(inWin('spellBack')&&(c.skillId||c.kind==='magic'))||(inWin('teamBack'))){add+=backMult();markBack(t);}
     if(c.skillId&&ptn()==='dragon'&&R.weakL(t)>=3){const hb=ACT.reduce((n,d)=>n+(d.harvestBonus?d.harvestBonus(AM()):0),0);add+=hb;emit('harvest',{t});}
     if(inWin('noNearCut')&&CC.shieldAmount(player,true)>0&&K.freeMode()&&c.kind==='ranged'){const rr=K.cells(player,t);if(rr&&rr.d<=3)add+=.18;}
    }else if(inWin('teamBack')){add+=.25;}
    if(inDFlag(a)){const f=V.win;
     if(inWin('dflagWeak')&&R.weak(t)>0)add+=f.dflagWeak.v;
     if(inWin('dflagFlag')&&R.isFlag(t))add+=f.dflagFlag.v;
     if(inWin('dflagEle')&&ELS.includes(c.element))add+=f.dflagEle.v;
     if(inWin('dflagPoisoned')&&poison(t)>0)add+=f.dflagPoisoned.v;
     if(inWin('dflagHeavy')&&c.heavy)add+=f.dflagHeavy.v;
     if(inWin('dflagWeakCrit')&&(c.critical||c.crit)&&R.weak(t)>0)add+=f.dflagWeakCrit.v;
     if(inWin('dflagLow')&&t&&hp(t)<mhp(t)*.3)add+=f.dflagLow.v;
     if(inWin('dflagPoisonWeak')&&poison(t)>0&&R.weakL(t)>0)add+=f.dflagPoisonWeak.v;
     if(inWin('dflagPoisonMagic')&&c.kind==='magic'&&poison(t)>0)add+=f.dflagPoisonMagic.v;
     if(inWin('dflagWeakMagic')&&c.kind==='magic'&&R.weakL(t)>0)add+=f.dflagWeakMagic.v;
     if(inWin('dflagFire')&&c.element===f.dflagFire.e)add+=f.dflagFire.v;
     if(inWin('dflagCounter')&&ELS.includes(c.element)&&t&&t.e&&t.e!==c.element)add+=f.dflagCounter.v;
     if(inWin('dflagWheel')&&(S.els.has(c.element)||P.elements&&P.elements.has(c.element)))add+=f.dflagWheel.v;
     if(inWin('dflagBack')&&a===player&&(N(P.lastBack&&P.lastBack.at)===now()||N(S.backAt)===now()))add+=f.dflagBack.v;}
    if(inWin('eleUp')&&(!V.win.eleUp.e||c.element===V.win.eleUp.e))add+=V.win.eleUp.v;
    if(inWin('heavyFlag')&&c.heavy&&t===V.win.heavyFlag.t)add+=V.win.heavyFlag.v;
    if(inWin('martyrUp'))add+=V.win.martyrUp.v;
    add+=auraOut(c);
    
    var oathArmed=a===player&&base()==='knight'&&N(P.stack)>=3;if(oathArmed)auraPre('oathPre',c);
    var backPre0=N(P.lastBack&&P.lastBack.at),sb0=N(S.backAt),stepR=!!(P.stepReady||S.stepReady);
    if(a===player&&stepR)auraPre('backPre',c);
   }catch(e){ERR(e);}
   if(add)c.damage*=1+add;
   const r=oEv.apply(this,arguments);
   try{if(oathArmed&&N(P.stack)<3)emit('oath',{t,dmg:c.damage});
    if(a===player&&(N(P.lastBack&&P.lastBack.at)!==backPre0||N(S.backAt)!==sb0))emit('back',{t,crit:!!c.critical,dmg:c.damage});}catch(e){ERR(e);}
   return r;}
  if(name==='directHit'&&c.actor&&K.isTeam(c.actor)&&N(c.actualDamage)>0){const r=oEv.apply(this,arguments);
   try{const a=c.actor,t=c.target;emit('hit',c);
    if(a===player){V.cnt.combo=N(V.cnt.combo)+1;if(inWin('hitGuard'))V.win.hitGuard.n=N(V.win.hitGuard.n)+1;if(inWin('invWeak'))R.addWeakL(t,1);
     if(inWin('windEdge')&&!c.skillId&&live(t))dmg(t,N(c.actualDamage)*.2,'magic',{id:'class-v2-wind',name:'\u98a8',plan:{channel:'magic'}});}
    if(inDFlag(a)){if(inWin('dflagFourth')){const w=V.four||(V.four=new WeakMap());const n=N(w.get(a))+1;w.set(a,n);if(n%4===0&&live(t))dmg(t,N(c.actualDamage)*.2,'physical');}
     if(inWin('dflagPoisonHit')&&Math.random()<V.win.dflagPoisonHit.p)addPoison(t,1);}
    if(a!==player&&inWin('flagRage')&&R.isFlag(t))R.addRage(2);
    if(c.origin==='class-chain')emit('chain',c);
   }catch(e){ERR(e);}return r;}
  if(name==='petHit'&&c.companion&&c.actualDamage==null&&!c.__v2p){c.__v2p=1;
   try{const g=c.companion,t=c.target;let add=auraPet(c);
    if(guards().includes(g)){const gb=V.guardBack&&t&&V.guardBack.get(t);if(gb&&gb>now())add+=backMult();if(inWin('guardEle')&&t&&t.e)add+=.1;
     if(inWin('dflagGuards')&&inDFlag(g)&&Math.random()<.3)add+=1;}
    let ch=0;try{ch=CC.value(g,'v2chain');}catch(e){}const pc=ACT.reduce((n,d)=>n+(d.petChain&&pets().includes(g)?d.petChain(AM()):0),0);if(Math.random()<Math.max(ch,pc))add+=1;
    if(add)c.damage*=1+add;emit('petHit',c);}catch(e){ERR(e);}
   return oEv.apply(this,arguments);}
  if(name==='onKill'){const r=oEv.apply(this,arguments);try{emit('kill',c);if(c.target){V.pois.delete(c.target);}}catch(e){ERR(e);}return r;}
  if(name==='shieldBreak'&&c.actor===player&&String(c.shieldSource||'').startsWith('class:')){const r=oEv.apply(this,arguments);
   try{const att=c.attacker||c.target;if(inWin('breakArrow')&&live(att)){V.win.breakArrow.until=0;spiritHit(att,B());}
    if(inWin('breakBack')&&R.flagOn()&&live(att)){V.win.breakBack.until=0;dmg(att,B()*(1+backMult()),'physical');markBack(att);}}catch(e){ERR(e);}return r;}
  if((name==='beforeHeal'||name==='onHeal')){const r=oEv.apply(this,arguments);if(name==='onHeal')try{emit('heal',c);}catch(e){}return r;}
  if(name==='beforeCast'&&c.actor===player){try{if(inWin('freeMp'))c.mpCost=0;if(R.raging()&&ACT.some(d=>d.costHook&&d.costHook(AM()))&&N(c.mpCost)>0){c.mpCost=0;payHp(.01);emit('pay',{});}}catch(e){}return oEv.apply(this,arguments);}
  return oEv.apply(this,arguments);
 };
 
 {const prev=W.__afkTeamChain;W.__afkTeamChain=function(a){let ch=0;try{ch=N(prev&&prev(a));if(!on())return ch;
   if(V.dflag&&V.dflag.until>now()&&inDFlag(a))ch=Math.max(ch,inWin('dflagChain')?V.win.dflagChain.v:.3);
   if(inWin('cryEcho'))ch=Math.max(ch,V.win.cryEcho.v);
   const m=AM();let extra=0,mul=1;for(const d of ACT){if(d.chain)extra=Math.max(extra,N(d.chain(a,m)));if(d.chainMul)mul=Math.max(mul,d.chainMul(a,m));}
   ch=Math.max(ch,extra)*mul;}catch(e){}return Math.min(.9,ch);};}
 
 
 
 const SIG={};
 function sig(k,v,f){if(SIG[k]===undefined){SIG[k]=v;return;}if(v!==SIG[k]){const was=SIG[k];SIG[k]=v;try{f(v,was);}catch(e){ERR(e);}}}
 function tick(){if(!on()||player.dead)return;sync();const t=now();
  
  for(let i=LATER.length-1;i>=0;i--)if(LATER[i].at<=t){const x=LATER.splice(i,1)[0];try{x.f();}catch(e){ERR(e);}}
  poisonTick();refreshAuras();
  const m=AM();for(const d of ACT)if(d.tick)try{d.tick(m);}catch(e){ERR(e);}
  
  sig('order',N(P.orderAt),()=>emit('order',{}));
  sig('burst',N(P.burstAt),()=>emit('burst',{blood:N(P.bloodBonus)>0||false}));
  sig('wheel',S.els?S.els.size:0,(v,w)=>{if(v===0&&w>=3&&ptn()==='mage'&&!V.selfBurst)emit('wheelBurst',{});V.selfBurst=0;});
  sig('rageOn',R.raging(),(v)=>emit(v?'rageStart':'rageEnd',{}));
  sig('harvest',N(P.harvestAt),()=>emit('harvest',{t:mainT()}));
  sig('cloneN',R.clones(),(v,w)=>{if(v>w)emit('cloneAdd',{});});
  sig('cloneGone',N(P.cloneGoneAt),()=>{emit('cloneGone',{});if(inWin('cloneBomb')){const tg=mainT();const l=K.freeMode()?nearOf(tg,2).concat(tg?[tg]:[]):ens().slice(0,2);for(const x of l)dmg(x,mhp(player)*.05,'physical');}});
  sig('decoy',R.decoys(),(v,w)=>{if(v<w&&!V.decoyMine){emit('decoyBlock',{});
    if(R.flagOn()&&ACT.some(d=>d===CL['\u93e1\u5ef7\u4e4b\u4e3b'][0])&&Math.random()<.5)S.decoy=w;}});
  sig('combo',N(S.comboAt),()=>{});
  sig('scale',!!P.reflectNext,(v)=>{if(v)emit('scaleUp',{});});
  sig('markAt',N(S.markAt),()=>emit('markNew',{}));
  sig('comps',comps().length,(v,w)=>{if(v<w)emit('compDown',{});});
  sig('pay',N(V.payN),()=>{});
  
  if(V.win.martyr&&V.win.martyr.until<=t&&!V.win.martyr.done){V.win.martyr.done=1;const n=N(V.win.martyr.n);if(n>0)win('martyrUp',5,{v:Math.min(.2,.02*n)});}
  
  if(inWin('guardOath')&&CC.shieldAmount(player,true)>0&&guards().length&&t-N(V.win.guardOath.at)>=2){V.win.guardOath.at=t;R.addOath(1);}
  
  for(const x of ens())if(N(V.flags.get(x))>t)K.addVuln(x,'v2flag',.15,1);
  
  try{const H=W.__afkCoreHooks||(W.__afkCoreHooks={});if(!H.__v2sp){const o=H.spiritPer;H.spiritPer=function(){const want=on()&&R.raging()&&ACT.some(d=>d===CL['\u8352\u91ce\u6230\u5f13'][1]);if(want)return 5;return typeof o==='function'?o.apply(this,arguments):(o==null?10:o);};H.__v2sp=1;}}catch(e){}
  
 }
 setInterval(()=>{try{tick();}catch(e){ERR(e);}},500);
 
 try{const a=API();if(a&&a.payHp&&!a.payHp.__v2){const o=a.payHp;a.payHp=function(who){const r=o.apply(this,arguments);try{if(who===player&&on()){V.payN=N(V.payN)+1;emit('pay',{});}}catch(e){}return r;};a.payHp.__v2=1;}}catch(e){}
 
 {const oc=CC.cast;CC.cast=function(id,target,selected,p){const r=oc.apply(this,arguments);try{if(p&&p!==player&&r&&r.ok){const s=C.skills.get(id);if(s&&s.type==='\u5927\u7d55')emit('allyUlt',{x:p});}}catch(e){}return r;};}
 
 {const oR=W.recomputeStats;if(typeof oR==='function'){W.recomputeStats=function(){const r=oR.apply(this,arguments);try{if(on()&&player.d){const v=N(CC.value(player,'dr'));if(v)player.d.dr=N(player.d.dr)+v;}}catch(e){}return r;};try{(0,eval)('recomputeStats = window.recomputeStats');}catch(e){}}}
 
 
 
 let stats={};
 try{stats.dragons=rewriteDragons();}catch(e){ERR(e);}
 try{stats.auras=rewriteAuras();}catch(e){ERR(e);}
 try{stats.ults=rewriteUlts();ultNotes();}catch(e){ERR(e);}
 CC.__v2={stats,SCH,AUR,F1,F2,CL,R,V:()=>V,emit,poison,ACT:()=>ACT,win,inWin};
})(window);
