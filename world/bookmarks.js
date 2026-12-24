'use strict';
window.GiranBookmarks=(()=>{
  const panel=document.getElementById('giran-bookmarks');
  let escaping=false,arrived=false,flight=null;
  function terrain(){return mapState.current.startsWith('town_')?GiranTown.terrain:GiranCombat.field?.terrain;}
  function acceptKey(key){
    if(typeof key!=='string'||/^pride_f\d/.test(key)||key==='rift_battle'||KING_ROOMS[key]||PURE_BOSS_MAPS.includes(key))return false;
    const castle=Object.values(SIEGE_CITY).find(c=>c.castle===key);
    if(castle)return GiranGates.allowed(key);
    const entry=mapEntryOf(key);
    return !!entry&&(!/^afk_|^siege_|^cr_|^dom_|^hidden_/.test(key)||/^dom_tower_/.test(key));
  }
  function canTravel(){
    return !player.dead&&!document.body.classList.contains('giran-guest')&&!prideTeleportBlocked()&&!KING_ROOMS[mapState.current]&&!state.antharas&&!state.oblivion&&!window.pvpArenaTravelLocked?.();
  }
  function restrained(){
    return inAbsBarrier()||['stone','paralyze','freeze','stun','sleep'].some(k=>player.statuses?.[k]>0);
  }
  function enterPassage(target){
    if(canTravel()&&!restrained()&&target&&HIDDEN_AREA_PARENT[mapState.current]===target)enterHiddenArea(target);
  }
  function add(label){
    const g=player.giranWorld,labelText=String(label||'').trim().slice(0,32);
    if(!labelText)throw Error('\u8acb\u70ba\u9019\u500b\u5730\u9ede\u53d6\u540d\u3002');
    const t=terrain();
    if(!canTravel()||!acceptKey(mapState.current)||!g||g.key!==mapState.current||!t?.camera||t.resolving||t.pending||t.hasTileEntry&&t.kind!=='tiles')throw Error('\u8acb\u5728\u53ef\u81ea\u7531\u63a2\u7d22\u7684\u5730\u5716\u7ad9\u7a69\u5f8c\u518d\u8a18\u61b6\u4f4d\u7f6e\u3002');
    const list=player.giranBookmarks||=[];
    if(list.some(p=>p.name===labelText))throw Error('\u5df2\u7d93\u6709\u540c\u540d\u66f8\u7c64\u3002');
    list.push({id:LineageClientCrypto.uuid(),name:labelText,color:0,...g});
    saveGame();
  }
  function owned(id){return player.giranBookmarks?.find(b=>b.id===id);}
  function travel(id){
    const b=owned(id);
    if(!canTravel()||restrained()||!b||!acceptKey(b.key)||!GiranGates.allowed(b.key))throw Error('\u76ee\u524d\u7121\u6cd5\u50b3\u9001\u81f3\u9019\u500b\u4f4d\u7f6e\u3002');
    if(terrain()?.key!==mapState.current||!terrain()?.camera)throw Error('\u8acb\u7b49\u5019\u76ee\u524d\u5730\u5716\u8f09\u5165\u3002');
    if(!GiranGates.travel({...b,tx:b.x,ty:b.y},terrain()))throw Error('\u76ee\u524d\u7121\u6cd5\u50b3\u9001\u81f3\u9019\u500b\u4f4d\u7f6e\u3002');
    player.giranWorld={key:b.key,map:b.map,sourceMap:b.sourceMap,x:b.x,y:b.y};
    playTeleportFx();
    saveGame();return b;
  }
  function selectable(entry){
    if(!entry?.v)return false;
    const group=mapRegionOf(entry.v);
    return !!group && regionMapList(group).some(row=>row.v===entry.v && !mapOptDisabled(row));
  }
  function mapReason(entry,fromRegionList=false){
    if(!entry||mapOptDisabled(entry)||document.body.classList.contains('giran-guest'))return entry&&GiranDirectory.lockReason(entry)||'\u6b64\u5730\u7121\u6cd5\u76f4\u9054';
    if(!canTravel())return player.dead?'\u8acb\u5148\u5fa9\u6d3b':'\u76ee\u524d\u6311\u6230\u4e2d\u7121\u6cd5\u50b3\u9001';
    if(restrained())return '\u76ee\u524d\u7121\u6cd5\u884c\u52d5';
    if(!fromRegionList&&!selectable(entry))return '\u6b64\u5730\u76ee\u524d\u672a\u958b\u653e\u50b3\u9001';
    return '';
  }
  function goToMap(entry){
    const why=mapReason(entry);if(why){logSys(why);return false;}
    if(entry.v===mapState.current)return false;
    setMapSelectors(entry.v);changeMap();
    if(mapState.current!==entry.v)return false;
    playTeleportFx();saveGame();return true;
  }
  function activate(){
    if(!escaping)return false;
    arrived=doTeleport(false)!==false;return arrived;
  }
  function escapeSpell(){
    escaping=true;arrived=false;
    try{manualCast('sk_teleport');return arrived;}finally{escaping=false;}
  }
  function randomScroll(item, silent, finish){
    const key=mapState.current,owner=player,town=key.startsWith('town_');
    if(!canTravel()||restrained())return false;
    if(document.documentElement.dataset.playMode==='dimension'){
      if(!town&&HIDDEN_AREA_PARENT[key]&&!silent)enterHiddenArea(HIDDEN_AREA_PARENT[key]);
      else {
        const forceBoss=!silent&&hasTeleportRing();
        doTeleport(forceBoss);
        if(!silent)logSys('\u4f7f\u7528\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\uff0c\u7576\u524d\u7684\u602a\u7269\u6d88\u5931\u4e86'+(forceBoss?'\uff1b\u50b3\u9001\u63a7\u5236\u6212\u6307\u5f15\u52d5\u4e86\u5f37\u6575\u7684\u6c23\u606f\u2026\u2026':'')+'\u3002');
      }
      finish();saveGame();return true;
    }
    const scene=town?GiranTown:GiranCombat.field,t=scene?.terrain;
    if(silent&&GiranCombat.offline()){
      
      doTeleport(false);finish();return true;
    }
    if(!scene?.leader||t?.key!==key||!t.camera||t.pending||t.resolving||t.kind!=='tiles'||(!town&&scene.map!==key)){
      if(!silent)logSys('\u5730\u5716\u8f09\u5165\u4e2d\uff0c\u8acb\u7a0d\u5f8c\u518d\u4f7f\u7528\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\u3002');return false;
    }
    const generation=t.generation;
    if(flight?.owner===owner&&flight.terrain===t&&flight.generation===generation)return false;
    const trip=flight={owner,terrain:t,generation,key};
    const current=()=>flight===trip&&owner===player&&mapState.current===key&&t.generation===generation&&
      !document.hidden&&state.running&&canTravel()&&!restrained()&&player.inv.includes(item)&&item.cnt>0;
    trip.done=(async()=>{
      try{
        let cell;
        try{cell=await t.randomLanding(scene.leader,GiranGates.landingArea(t),current);}
        catch(error){
          window.GiranDiagnostics?.record('\u77ac\u9593\u79fb\u52d5',error.message);
          if(current()&&!silent)logSys('\u843d\u9ede\u5730\u5f62\u8f09\u5165\u5931\u6557\uff0c\u5df2\u4fdd\u7559\u5377\u8ef8\u3002');
          return false;
        }
        if(!cell||!current()){
          if(current()&&!silent)logSys('\u6b64\u8655\u627e\u4e0d\u5230\u53ef\u884c\u8d70\u7684\u843d\u9ede\uff0c\u5df2\u4fdd\u7559\u5377\u8ef8\u3002');
          return false;
        }
        const forceBoss=!town&&!silent&&hasTeleportRing();
        if(!scene.relocate(cell))return false;
        finish();
        try{
          if(town)playTeleportFx();else doTeleport(forceBoss,true);
          if(!silent)logSys('\u4f7f\u7528\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\uff0c\u62b5\u9054'+GiranUI.placeName(key)+'\uff08'+cell.join('\uff0c')+'\uff09'+(forceBoss?'\uff0c\u50b3\u9001\u63a7\u5236\u6212\u6307\u5f15\u52d5\u4e86\u5f37\u6575\u7684\u6c23\u606f\u3002':'\u3002'));
        }finally{saveGame();}
        return true;
      }finally{if(flight===trip)flight=null;}
    })();
    return trip.done;
  }
  function draw(){
    if(!panel||typeof player==='undefined'||!player?.cls)return;
    const container=panel.querySelector('ul');container.replaceChildren();
    for(const b of player.giranBookmarks||[]){
      const row=document.createElement('li'),label=document.createElement('span'),go=document.createElement('button'),remove=document.createElement('button');
      label.textContent=b.name+'\u3000'+(DB.towns[b.key]?.n||mapDisplayName(b.key));go.type=remove.type='button';go.textContent='\u50b3\u9001';remove.textContent='\u79fb\u9664';
      go.onclick=()=>run(()=>{travel(b.id);return '\u968a\u4f0d\u5df2\u50b3\u9001\u81f3\u300c'+b.name+'\u300d\u3002';});
      remove.onclick=()=>run(()=>{player.giranBookmarks=player.giranBookmarks.filter(x=>x.id!==b.id);saveGame();return '\u5df2\u79fb\u9664\u300c'+b.name+'\u300d\u3002';});
      row.append(label,go,remove);container.append(row);
    }
  }
  function run(action){const msg=panel.querySelector('output');try{msg.textContent=action();draw();}catch(e){msg.textContent=e.message;}}
  if(panel){
    panel.addEventListener('toggle',()=>{if(panel.open)draw();});
    panel.querySelector('button').onclick=()=>run(()=>{const input=panel.querySelector('input');add(input.value);input.value='';return '\u5df2\u8a18\u4f4f\u6240\u7ad9\u7684\u4f4d\u7f6e\u3002';});
  }
  return {add,travel,mapReason,goToMap,activate,escapeSpell,randomScroll,canTravel,enterPassage,draw,get pending(){return escaping;},
    get scrollFlight(){return flight?.owner===player&&flight.key===mapState.current?flight.done:null;}};
})();
