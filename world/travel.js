'use strict';
window.GiranTravel=(()=>{
  const stations=window.GiranTravelData;
  
  NPC_SPR['6377']={g:'6377',f:1,shadow:false};
  for(const [key,station] of Object.entries(stations)){
    if(!DB.towns[key]){
      DB.towns[key]={n:station.label,npcs:[]};
      TOWN_BG_1920[key]=key.endsWith('kent')?'\u80af\u7279':'\u98a8\u6728';
      const entry={v:key,t:station.label},region=key.endsWith('kent')?'kent':'windwood';
      MAP_CATEGORIES.village.push(entry);MAP_REGIONS.find(r=>r.key===region).maps.push(entry);
    }
    
    
  }
  function reason(town,route){
    if(!route||!route.to)return '\u539f\u5716\u672a\u63d0\u4f9b\u843d\u9ede';
    if(mapState.current!==town||player.dead||document.body.classList.contains('giran-guest'))return '\u9808\u7531\u968a\u9577\u5230\u7ad9\u4ea4\u8ac7';
    if(!GiranGates.allowed(route.to.key))return '\u5c1a\u672a\u53d6\u5f97\u76ee\u7684\u5730\u8cc7\u683c';
    return player.gold<route.price?'\u91d1\u5e63\u4e0d\u8db3':'';
  }
  function travel(town,index){
    const route=stations[town]?.entries[index],why=reason(town,route);if(why)throw Error(why);
    const terrain=window.GiranTown?.terrain;
    if(document.documentElement.dataset.playMode!=='dimension'&&!terrain?.camera)throw Error('\u5730\u5716\u8f09\u5165\u4e2d');
    player.gold-=route.price;
    try{if(!GiranGates.travel(route.to,terrain))throw Error('\u76ee\u524d\u7121\u6cd5\u9032\u5165\u76ee\u7684\u5730');}
    catch(error){player.gold+=route.price;throw error;}
    
    player.giranWorld={key:route.to.key,map:route.to.map,sourceMap:route.to.sourceMap,x:route.to.tx,y:route.to.ty};
    closeNpcInteraction();logSys(stations[town].name+' \u5c07\u968a\u4f0d\u50b3\u9001\u81f3\u300c'+route.title+'\u300d\uff0c\u8eca\u8cc7 '+route.price.toLocaleString()+' \u91d1\u5e63\u3002');saveGame();return route.to;
  }
  function show(town){
    const host=document.getElementById('interaction-content');host.replaceChildren();
    const box=document.createElement('div');box.className='g-travel';
    const search=document.createElement('input'),balance=document.createElement('span'),list=document.createElement('div'),notice=document.createElement('output');
    search.type='search';search.placeholder='\u641c\u5c0b\u76ee\u7684\u5730';search.setAttribute('aria-label','\u641c\u5c0b\u50b3\u9001\u76ee\u7684\u5730');notice.setAttribute('aria-live','polite');
    box.append(search,balance,notice,list);host.append(box);
    function draw(){
      balance.textContent='\u6301\u6709 '+player.gold.toLocaleString()+' \u91d1\u5e63';list.replaceChildren();
      const text=search.value.trim();
      stations[town].entries.forEach((r,i)=>{
        if(text&&!r.title.includes(text))return;
        const b=document.createElement('button'),name=document.createElement('b'),fare=document.createElement('span');
        b.type='button';b.dataset.route=String(i);name.textContent=r.title;const why=reason(town,r);
        fare.textContent=why||(!r.price?'\u514d\u8cbb':r.price.toLocaleString()+' \u91d1\u5e63');b.disabled=!!why;b.append(name,fare);
        b.onclick=()=>{try{travel(town,i);}catch(e){notice.textContent=e.message;draw();}};list.append(b);
      });
      if(!list.childElementCount)list.textContent='\u6c92\u6709\u7b26\u5408\u7684\u76ee\u7684\u5730\u3002';
    }
    search.oninput=draw;draw();
  }
  const prior=window.interactNPC;
  window.interactNPC=function(id,town){
    const r=prior.apply(this,arguments);if(stations[town]&&id==='npc_giran_travel_'+town&&town===mapState.current)show(town);
    return r;
  };
  return {stations,reason,travel};
})();
