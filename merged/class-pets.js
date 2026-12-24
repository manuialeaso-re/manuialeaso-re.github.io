'use strict';



(function(W){
 const ERR=e=>{try{const l=W.__afkCoreErr||(W.__afkCoreErr=[]);if(l.length<50)l.push('class-pets.js: '+String(e&&e.stack||e).slice(0,300));}catch(x){}};
 const CC=W.LineageClassCombat;if(!CC||!CC.__cores||CC.__pets)return;
 const K=CC.__cores,P=K.state,N=v=>Number(v)||0;
 const T=K.T,API=K.API,live=K.live,hp=K.hp,mhp=K.mhp,B=K.B;
 const DEF={
  v3_elf_10:{n:'\u9748\u5951\u4f7f',dir:'\u6df7\u5408\u7cfb'},
  v3_mage_14:{n:'\u4ea1\u9748\u53ec\u559a\u5e2b',dir:'\u7d44\u7e54\u5927\u8ecd'},
  v3_illusion_30:{n:'\u5922\u9748\u5851\u5e2b',dir:'\u5e6b\u968a\u4f0d'},
  v3_mage_fusion_elf:{n:'\u5143\u7d20\u5171\u9cf4\u8005',dir:'\u5e6b\u4e3b\u4eba'},
  v3_warrior_fusion_elf:{n:'\u7378\u9748\u9b25\u58eb',dir:'\u5e6b\u5bf5\u7269'},
  v3_dragon_fusion_elf:{n:'\u7fe1\u7fe0\u9f8d\u4f7f',dir:'\u6df7\u5408\u7cfb'},
  v3_illusion_fusion_elf:{n:'\u68ee\u5922\u4f7f',dir:'\u5e6b\u968a\u4f0d'}
 };
 const rt=()=>K.route();
 const on=()=>K.on&&!!player&&!!player.classPath&&!!DEF[rt()];
 const comps=()=>K.comps();
 const isComp=x=>!!x&&comps().indexOf(x)>=0;
 const S={pact:new WeakMap(),arrayUntil:0,arrayAt:-99,raised:0,bone:0,dreamAt:-99,dreamUntil:0,dreamBlock:new WeakSet(),wake:null,wakeUntil:0,keepAt:-99,
  petHarvest:false,capAt:-99,wingAt:-99,healAt:-99,prevN:0};
 const ELN={fire:'\u706b',water:'\u6c34',wind:'\u98a8',earth:'\u5730'},ELS=['fire','water','wind','earth'];
 const target=()=>K.curTarget();
 
 W.__afkTeamChain=a=>on()&&S.wake==='chain'&&T()<S.wakeUntil&&K.isTeam(a)?.10:0;
 
 function keepBurst(){if(!on()||rt()!=='v3_mage_fusion_elf'||!comps().length)return false;const now=T();if(now-S.keepAt<20)return false;S.keepAt=now;return true;}
 
 function tick(){
  if(!on()||player.dead)return;harvestWatch();const r=rt(),now=T(),cs=comps();
  
  if(r==='v3_elf_10'){cs.forEach((x,i)=>{if(!S.pact.has(x))S.pact.set(x,ELS[[...new Set(cs.map(y=>S.pact.get(y)).filter(Boolean))].length%4]);});
   const have=new Set(cs.map(x=>S.pact.get(x)));if(have.size>=4&&now>=S.arrayUntil&&now-S.arrayAt>=20){S.arrayAt=now;S.arrayUntil=now+8;K.log('\u56db\u9748\u9663\uff1a\u5168\u968a\u5c6c\u6027\u50b7\u5bb3 +15%\uff088 \u79d2\uff09');}}
  
  if(r==='v3_mage_14'){try{const a=API(),list=player.summonsV2||[];const t=a?a.now():0;for(let i=list.length-1;i>=0;i--){const x=list[i];if(!x||!x._armyExtra)continue;
    if(!(N(x.hp)>0)){list.splice(i,1);if(x._capExtra)continue;S.bone=Math.min(5,S.bone+1);K.log('\u9aa8\u7246\uff1a\u66ff\u4f60\u64cb 1 \u6b21\u653b\u64ca');}else if(x._classExpires<=t)list.splice(i,1);}}catch(e){}}
  if(r==='v3_mage_14'&&cs.length&&now-S.capAt>=8){S.capAt=now;raise(true);}   
  
  if(r==='v3_illusion_30'&&cs.length){if(now-S.dreamAt>=20){S.dreamAt=now;S.dreamUntil=now+5;S.dreamBlock=new WeakSet();K.log('\u5bf5\u7269\u5165\u5922\uff1a\u6bcf\u4f4d\u968a\u53cb\u5404\u64cb 1 \u6b21\u653b\u64ca');}
   if(S.dreamUntil&&now>=S.dreamUntil){S.dreamUntil=0;const pick=['atk','cut','heal','chain'][Math.floor(Math.random()*4)];S.wake=pick;S.wakeUntil=now+8;
    if(pick==='heal')for(const x of K.team())if(live(x))K.heal(x,mhp(x)*.05);
    K.log('\u5922\u9192\uff1a'+({atk:'\u5168\u968a\u653b\u64ca +10%',cut:'\u5168\u968a\u6e1b\u50b7 +10%',heal:'\u5168\u968a\u56de HP 5%',chain:'\u5168\u968a\u6bcf\u6b21\u653b\u64ca 10% \u9023\u6253 2 \u4e0b'})[pick]+'\uff088 \u79d2\uff09');}}
  
  if(r==='v3_illusion_fusion_elf'){const sp=P.cl.length;if(sp&&now-S.healAt>=3){S.healAt=now;const low=K.team().filter(live).filter(x=>!isComp(x)).sort((a,b)=>hp(a)/mhp(a)-hp(b)/mhp(b))[0];if(low)for(let i=0;i<sp;i++)K.heal(low,B()*.5);}
   if(sp&&cs.length&&Math.floor(now*2)%2===0)for(const x of K.team())if(live(x))K.heal(x,mhp(x)*.01);}
 }
 setInterval(()=>{try{tick();}catch(e){ERR(e);}},500);
 
 setInterval(()=>{try{if(typeof player==='undefined'||!player||!player.summonsV2)return;const a=API();const t=a?a.now():0;const keep=rt()==='v3_mage_14'&&K.on;const list=player.summonsV2;for(let i=list.length-1;i>=0;i--){const x=list[i];if(x&&x._armyExtra&&(!keep||x._classExpires<=t))list.splice(i,1);}}catch(e){}},1000);
 function raise(cap){try{const list=player.summonsV2||(player.summonsV2=[]);if(!cap&&list.filter(x=>x._armyExtra&&!x._capExtra&&live(x)).length>=5)return;if(cap&&list.filter(x=>x._capExtra&&live(x)).length>=2)return;
  const form=window.__afkMainSumForm?window.__afkMainSumForm():(typeof _sumDefaultForm==='function'?_sumDefaultForm(player):null),e=form&&typeof _sumTierOf==='function'?_sumTierOf(form):null,a=API();if(!e||!a)return;
  list.push({uid:typeof uid==='function'?uid():'army'+Math.random(),skId:'sk_summon',form,lv:e.mob.lv,hp:e.mob.hp,mhp:e.mob.hp,_atkCd:5,_armyExtra:true,_capExtra:!!cap,_classSpirit:true,_classExpires:a.now()+(cap?30:15)});if(!cap)K.log('\u4ea1\u8005\u8ecd\u5718\uff1a\u5012\u4e0b\u7684\u602a\u7ad9\u8d77\u4f86\u66ff\u4f60\u6253 15 \u79d2');}catch(e){}}
 
 function killed(t,byPet){const r=rt();
  if(r==='v3_mage_14'&&Math.random()<.10)raise();
  if(r==='v3_warrior_fusion_elf'&&byPet)P.rage=Math.min(100,N(P.rage)+5);}
 
 function outgoing(c){
  const t=c.target;if(!K.isTeam(c.actor)||!t||!(c.damage>0))return;const r=rt(),now=T();let m=1;
  if(r==='v3_elf_10'&&now<S.arrayUntil&&c.element&&c.element!=='none')m*=1.15;
  if(S.wake==='atk'&&now<S.wakeUntil)m*=1.1;
  c.damage*=m;
 }
 function afterHit(c){if(c.actor!==player||!c.target||!(c.actualDamage>0))return;if(!(hp(c.target)>0))killed(c.target,false);}
 
 function petHit(c){
  const pet=c.companion,t=c.target;if(!pet||!t)return;const r=rt(),now=T();
  if(c.actualDamage==null){let m=1;
   if(r==='v3_elf_10'){m*=1.1;if(now<S.arrayUntil)m*=1.15;const e=S.pact.get(pet);if(e&&!c.element)c.element=e;}
   if(r==='v3_warrior_fusion_elf'&&now<N(P.rageUntil)&&Math.random()<.3)m*=2;           
   if(r==='v3_dragon_fusion_elf'&&S.petHarvest){S.petHarvest=false;m*=1.6;K.ms(t).weak=0;K.log('\u9f8d\u7ffc\uff1a\u5bf5\u7269\u4e00\u8d77\u6536\u5272');}
   if(S.wake==='atk'&&now<S.wakeUntil)m*=1.1;
   c.damage*=m;return;}
  if(!(c.actualDamage>0))return;
  if(!(hp(t)>0))killed(t,true);
  if(r==='v3_mage_fusion_elf'){const e=c.element&&ELS.indexOf(c.element)>=0?c.element:ELS.filter(x=>!P.elements.has(x))[0];if(e)K.addEle(e,t);}
  if(r==='v3_dragon_fusion_elf'){const s=K.ms(t);s.weak=Math.min(5,N(s.weak)+1);
   const mine=target();if(s.weak>=5&&mine&&K.ms(mine).weak>=5&&now-S.wingAt>=15){S.wingAt=now;for(const m of K.mobs())K.hit(m,B()*2,'physical');s.weak=0;K.ms(mine).weak=0;K.log('\u9f8d\u7ffc\u5408\u64ca\uff1a\u5168\u9ad4 200%');}}
 }
 
 function incoming(c){
  const v=c.actor;if(!(c.damage>0)||!v||!K.isTeam(v))return;const r=rt(),now=T();
  if(r==='v3_mage_14'&&v===player&&S.bone>0){S.bone--;c.damage=0;return;}
  if(r==='v3_illusion_30'&&now<S.dreamUntil&&!S.dreamBlock.has(v)){S.dreamBlock.add(v);c.damage=0;return;}
  if(S.wake==='cut'&&now<S.wakeUntil)c.damage*=.9;
 }
 
 let lastHarvest=0;function harvestWatch(){if(rt()!=='v3_dragon_fusion_elf')return;const h=N(P.harvestAt);if(h&&h!==lastHarvest){lastHarvest=h;S.petHarvest=true;}}
 const orig=CC.event;
 CC.event=function(name,c){
  if(!on()||!c)return orig.apply(this,arguments);
  if(name==='beforeHurt'){const r=orig.apply(this,arguments);try{if(!c.__pets){c.__pets=1;incoming(c);}}catch(e){ERR(e);}return r;}
  const r=orig.apply(this,arguments);
  try{
   if((name==='beforeHit'||name==='beforeSkill')&&!c.__pets){c.__pets=1;outgoing(c);}
   else if(name==='directHit'&&!c.__petsD){c.__petsD=1;afterHit(c);}
   else if(name==='petHit'){const key=c.actualDamage==null?'__petsB':'__petsA';if(!c[key]){c[key]=1;petHit(c);}}
  }catch(e){ERR(e);}
  return r;
 };
 CC.__pets={DEF,comps,state:S,keepBurst};
})(window);
