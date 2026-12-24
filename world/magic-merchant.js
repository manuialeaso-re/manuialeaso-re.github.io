'use strict';
window.GiranMagicMerchant=(()=>{
  const id='npc_giran_magic_merchant',price=10000,duration=1800;
  const towns=[...Object.keys(GiranTravelData),'town_elf','town_gludio','town_pirate_village','town_silent','town_ivory_tower','town_pride'];
  const types={melee:['giran_fire_ward','\u8fd1\u6230','\u706b\u7130\u6b66\u5668','\u8fd1\u6230\u50b7\u5bb3 +4'],ranged:['giran_wind_ward','\u9060\u6230','\u98a8\u4e4b\u795e\u5c04','\u9060\u8ddd\u547d\u4e2d +6']};
  NPC_SPR['792']={g:'792',f:6,shadow:false};
  for(const town of towns)__afkLore.addNpc(town,{id,n:'\u502b\u5fb7\u7f85',title:'\u9b54\u6cd5\u5546\u4eba',type:'guide'},'792',[52,35]);
  for(const [key,_,name] of Object.values(types))BUFF_NAMES[key]='\u502b\u5fb7\u7f85\u7684'+name;
  const common={giran_earth_guard:'\u5927\u5730\u9632\u8b77',giran_life_spring:'\u751f\u547d\u4e4b\u6cc9',giran_water_guard:'\u6c34\u4e4b\u9632\u8b77',giran_iron_morale:'\u92fc\u9435\u58eb\u6c23'};
  Object.assign(BUFF_NAMES,common);
  const weaponKeys=Object.values(types).map(t=>t[0]);
  const effects={...common,giran_fire_ward:'\u706b\u7130\u6b66\u5668',giran_wind_ward:'\u98a8\u4e4b\u795e\u5c04'};
  const allKeys=[...Object.keys(effects),'haste','sk_soul_up'];
  function own(p,key){
    const b=p?.buffs;if(!b)return 0;
    if(key==='haste'||key==='sk_soul_up')return Math.min(b[key]||0,Math.max(b.giran_fire_ward||0,b.giran_wind_ward||0));
    if(Object.hasOwn(b,key))return Math.max(0,b[key]||0);
    
    return Object.hasOwn(common,key)&&!Object.hasOwn(b,'giran_iron_morale')?Math.max(b.giran_fire_ward||0,b.giran_wind_ward||0):0;
  }
  function seconds(p,key){
    const head=window.GiranPartyEffects?.leaderOf(p);
    return Math.max(own(p,key),head&&!p._downed&&!p.dead?own(head,key):0);
  }
  function current(p){
    const [fire,wind]=weaponKeys.map(key=>seconds(p,key)>0);
    return fire&&wind?'both':fire?'melee':wind?'ranged':null;
  }
  const active=(p,key)=>seconds(p,key)>0;
  function apply(p,d){
    const buffs=p?.buffs;if(!buffs)return;
    const already=(sk,stat)=>buffs[sk]>0?(DB.skills[sk]?.d?.[stat]||0):0;
    if(active(p,'giran_iron_morale'))d.ac-=8;   
    if(active(p,'giran_earth_guard'))d.ac-=Math.max(0,6-already('sk_elf_earthguard','ac'));
    if(active(p,'giran_life_spring'))d.hpR+=15;
    if(active(p,'giran_fire_ward'))d.meleeDmg+=Math.max(0,4-already('sk_elf_firewpn','meleeDmg'));
    if(active(p,'giran_wind_ward'))d.rangedHit+=Math.max(0,6-already('sk_elf_windshot','rangedHit'));
  }
  function arrowEvade(p,attacker){
    if((p?.buffs?.sk_elf_waterguard||0)>0)return 0;   
    return active(p,'giran_water_guard')&&!attacker?.magicMelee&&GiranCombat.usesBow(attacker)?5:0;
  }
  function buy(choice,town){
    if(!Object.hasOwn(types,choice))throw Error('\u8acb\u9078\u64c7\u8981\u65bd\u653e\u7684\u9b54\u6cd5');
    if(!towns.includes(town)||mapState.current!==town||!currentSlot||player.dead||document.body.classList.contains('giran-guest'))throw Error('\u8acb\u81ea\u5df1\u7684\u968a\u9577\u5230\u6751\u838a\u627e\u502b\u5fb7\u7f85');
    if(player.gold<price)throw Error('\u91d1\u5e63\u4e0d\u8db3\uff0c\u9700\u8981 10,000 \u91d1\u5e63');
    const [key,,name]=types[choice];
    LineageGrowth.transaction('\u502b\u5fb7\u7f85\u7684\u5f37\u5316\u9b54\u6cd5',()=>{
      player.gold-=price;
      player.buffs.haste=Math.max(player.buffs.haste||0,duration);
      player.buffs.sk_soul_up=Math.max(player.buffs.sk_soul_up||0,duration);
      for(const buff of [...Object.keys(common),key])player.buffs[buff]=Math.max(player.buffs[buff]||0,duration);
    },disk=>disk.p.gold===player.gold&&[...Object.keys(common),key].every(k=>disk.p.buffs[k]===player.buffs[k]&&disk.p.buffs[k]>=duration));
    window.__afkTpAbsorb?.();
    window.GiranPartyEffects?.sync(player);
    const members=1+GiranPartyView.combatAllies().filter(a=>a&&!a._downed&&!a.dead).length;
    const msg='\u502b\u5fb7\u7f85\u70ba\u968a\u4f0d '+members+' \u4eba\u65bd\u653e\u4e86'+name+'\u8207\u516d\u9805\u5171\u540c\u5f37\u5316\u3002';
    logSys(msg);
    const merchant=document.querySelector('[data-world-npc="'+id+'"] img'),leader=document.querySelector('.g-town-unit img');
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      for(const [el,delay] of [[merchant,0],[leader,240]])el?.animate([{filter:'brightness(1)'},{filter:'brightness(1.55) drop-shadow(0 0 6px #b9d9ff)'},{filter:'brightness(1)'}],{duration:650,delay});
    }
    return msg;
  }
  function show(town){
    const host=document.getElementById('interaction-content');host.replaceChildren();
    const box=document.createElement('div');box.className='g-travel';
    const title=document.createElement('p'),detail=document.createElement('p'),balance=document.createElement('span'),list=document.createElement('div'),result=document.createElement('output');
    title.textContent='\u7531\u968a\u9577\u4ed8\u8cbb\uff0c\u5168\u968a\u7372\u5f97\u4e03\u9805\u9b54\u6cd5\uff0c\u6301\u7e8c 30 \u5206\u9418\u3002';
    detail.textContent='\u5171\u540c\u5f37\u5316\u5305\u542b\u52a0\u901f\u8853\u3001\u9748\u9b42\u6607\u83ef\u3001\u5927\u5730\u9632\u8b77\u3001\u751f\u547d\u4e4b\u6cc9\u3001\u6c34\u4e4b\u9632\u8b77\u8207\u92fc\u9435\u58eb\u6c23\u3002';
    result.setAttribute('aria-live','polite');box.append(title,detail,balance,result,list);host.append(box);
    function draw(){
      const active=Object.values(types).filter(([key])=>player.buffs[key]>0).map(([key,,name])=>name+'\u5269\u9918 '+Math.ceil(player.buffs[key]/60)+' \u5206\u9418');
      balance.textContent=['\u6301\u6709 '+player.gold.toLocaleString()+' \u91d1\u5e63',...active].join(' · ');
      list.replaceChildren();
      for(const [choice,[,label,name,desc]] of Object.entries(types)){
        const b=document.createElement('button'),heading=document.createElement('b'),fee=document.createElement('span');
        b.type='button';b.disabled=player.gold<price||document.body.classList.contains('giran-guest');
        heading.textContent=label+' · '+name;fee.textContent=desc+' · 10,000 \u91d1\u5e63';b.append(heading,fee);
        b.onclick=()=>{try{result.textContent=buy(choice,town);}catch(e){result.textContent=e.message;}draw();};list.append(b);
      }
    }
    draw();
  }
  const prior=window.interactNPC;
  window.interactNPC=function(npc,town){const r=prior.apply(this,arguments);if(npc===id&&town===mapState.current&&towns.includes(town))show(town);return r;};
  return {towns,apply,arrowEvade,buy,current,seconds,allKeys,effects};
})();
