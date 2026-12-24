'use strict';
(() => {
  const {mobs, nativeMobs, nativeFallback, floors, retiredItems} = GiranAtlasData;
  const rabbitHat = DB.items[GiranAtlasData.itemIds[20344]];
  if (rabbitHat) rabbitHat.ttmiEquipPoly = '\u80e1\u863f\u8514\u66fc\u6ce2\u5154';
  const retired = new Set(retiredItems);
  const isRetired = id => retired.has(id);
  const isRetiredNumber = number => retired.has('giran_item_' + number) || retired.has('giran_forge_' + number);

  
  function archiveActor(actor) {
    if (!actor) return false;
    let changed = false;
    function keep(item, slot) {
      (actor.giranRetiredItems ||= []).push({slot, item});
      changed = true;
    }
    if (Array.isArray(actor.inv) && actor.inv.some(item => isRetired(item?.id))) {
      actor.inv = actor.inv.filter(item => {
        if (!isRetired(item?.id)) return true;
        keep(item, 'inv');
        return false;
      });
    }
    for (const [slot,item] of Object.entries(actor.eq || {})) {
      if (isRetired(item?.id)) {
        keep(item, slot);
        actor.eq[slot] = null;
      }
    }
    delete actor.giranExperience;
    return changed;
  }

  function mobKey(id) {
    const native = nativeMobs[id];
    if (native && native[1]) return native[1];
    return mobs[id] || nativeFallback[id] ? 'giran_mob_' + id : null;
  }
  function monsterName(id) {
    return nativeMobs[id]?.[0] || mobs[id]?.name;
  }
  for (const [id, data] of Object.entries({...mobs,...nativeFallback})) {
    const base = DB.mobs[data.template];
    const average = Math.max(1, Math.floor(data.lv * .9));
    const mob = {
      n:data.name, lv:data.lv, hp:Math.max(1,data.hp), ac:data.ac, mr:data.mr, dr:data.dr,
      exp:Math.max(0,data.exp), goldMin:data.gold[0], goldMax:data.gold[1],
      s:data.large?'L':'S', race:base?.race || '\u4e00\u822c', e:base?.e || 'none',
      dmg:base?.dmg || [1,average], db:base?.db || 0, hit:base?.hit || 0, atkSpd:base?.atkSpd || 2,
      beh:data.aggro?'\u4e3b\u52d5':'\u88ab\u52d5', un:data.undead, _giranGeneralLoot:true
    };
    const art = GiranBossArt.ids[id];
    if (art) mob._giranArt = art;
    DB.mobs['giran_mob_' + id] = mob;
    if (!MOB_ANIM_NAMES.has(data.name)) {
      MOB_ANIM_NAMES.add(data.name);
      if (art || data.skin && data.skin !== data.name) MOB_ANIM_ALIAS[data.name] = art || data.skin;
      const frames = ANIM_MANIFEST['assets/anim/' + data.skin];
      if (art || frames?.['d6/idle_']) MOB_ANIM_8DIR.add(data.name);
      if (frames?.idle_s_) MOB_ANIM_SPRITE_SHADOW.add(data.name);
      if (frames?.idle_w_) MOB_ANIM_WEAPON_FX.add(data.name);
    }
  }

  
  const entries = [];
  for (const [key,[name,ids]] of Object.entries(floors)) {
    DB.maps[key] = [...new Set(ids.map(mobKey).filter(Boolean))];
    entries.push({v:key, t:name, giranFloor:true});
  }
  if (window.document?.documentElement.dataset.playMode==='dimension') {
    for (const [key,ids] of Object.entries(GiranAtlasData.fixedFallbackEncounters)) {
      const pool=DB.maps[key];
      if (pool) for (const id of ids) {
        const mob=mobKey(id);
        if (mob && !pool.includes(mob)) pool.push(mob);
      }
    }
  }
  MAP_CATEGORIES.dungeon.push(...entries);

  
  
  const addTo = {
    zone_32:[45945,45199,45342],               
    zone_35:[81081,45935], zone_36:[45942],     
    cd_kent_1:[45344],                          
    eva_kingdom:[45811,45813],                  
    hidden_cave:[45214],                        
    pirate_wild:[45492],                        
    pirate_dungeon:[45235,45548,45878,45421,45413],   
    rastabad_beast:[45577,45448],               
    dark_dragon_scar:[45588],                   
    dark_magic_lab:[45412,45465,45474,45612],   
    necro_training:[45517,45608,45495,45475,45489,45585],   
    rastabad_gate:[45574],                      
    elder_room:[45993,45989]                    
  };
  for (const [key,ids] of Object.entries(addTo)) {
    const pool = DB.maps[key]; if (!Array.isArray(pool)) continue;
    for (const id of ids) { const mob = mobKey(String(id)); if (mob && DB.mobs[mob] && !pool.includes(mob)) pool.push(mob); }
  }
  
  const openFloors = {
    giran_floor_68:'talkingisland', giran_floor_69:'talkingisland',   
    giran_floor_70:'heine',                                          
    giran_floor_213:'witon',                                         
    giran_floor_248:'giran', giran_floor_249:'giran', giran_floor_250:'giran', giran_floor_251:'giran',   
    giran_floor_254:'heine',                                         
    giran_floor_255:'oren', giran_floor_256:'oren',                  
    giran_floor_257:'aden', giran_floor_258:'aden', giran_floor_259:'aden',   
    giran_floor_554:'heine', giran_floor_558:'heine',                
    giran_floor_777:'oren', giran_floor_778:'oren',                  
    giran_floor_1002:'dragonvalley',                                 
    giran_floor_2000:'rastabad', giran_floor_2001:'rastabad', giran_floor_2002:'rastabad', giran_floor_2003:'rastabad'   
  };
  const mergeInto = {giran_floor_213:['giran_floor_306','giran_floor_302'], giran_floor_554:['giran_floor_551']};
  for (const [key,from] of Object.entries(mergeInto)) {
    const pool = DB.maps[key]; if (!Array.isArray(pool)) continue;
    for (const k of from) for (const mob of DB.maps[k] || []) if (!pool.includes(mob)) pool.push(mob);
  }
  const openSet = new Set();
  for (const [key,region] of Object.entries(openFloors)) {
    const i = entries.findIndex(e => e.v === key), target = MAP_REGIONS.find(r => r.key === region);
    if (i < 0 || !target || !DB.maps[key]?.length) continue;
    const [entry] = entries.splice(i,1);
    entry.openFloor = true;
    if (!/\uff08\u5730\u754c\uff09$/.test(entry.t)) entry.t += '\uff08\u5730\u754c\uff09';   
    target.maps.push(entry);
    openSet.add(key);
  }
  
  
  
  try {
    const ref = Object.entries(DB.mobs).filter(([k,m]) => !/^giran_mob_/.test(k) && m && m.lv > 0 && m.hp > 0 && m.exp > 1 && !m.boss && !m.isBoss);
    const med = a => { a.sort((x,y) => x-y); return a.length ? a[a.length>>1] : 0; };
    const memo = {};
    const refOf = lv => memo[lv] || (memo[lv] = (() => { for (let w = 3; w <= 30; w += 3) { const g = ref.filter(([,m]) => Math.abs(m.lv-lv) <= w); if (g.length >= 5) return {hp:med(g.map(([,m]) => m.hp)), exp:med(g.map(([,m]) => m.exp))}; } return null; })());
    const tune = new Set();
    for (const ids of Object.values(addTo)) for (const id of ids) { const k = mobKey(String(id)); if (k) tune.add(k); }
    for (const key of openSet) for (const k of DB.maps[key] || []) tune.add(k);
    for (const k of tune) {
      const m = DB.mobs[k]; if (!m || !/^giran_mob_/.test(k) || !(m.lv > 0)) continue;
      const r = refOf(m.lv); if (!r || !r.hp) continue;
      if (!(m.hp >= r.hp * 0.5)) m.hp = r.hp;
      if (!(m.exp >= r.exp * 0.5)) m.exp = Math.max(1, Math.round(r.exp * Math.min(10, Math.max(1, m.hp / r.hp))));
    }
  } catch (e) {}
  MAP_REGIONS.push({key:'giran_floors',label:'\u5730\u754c',maps:entries});
  window.GiranAtlas = {mobKey, monsterName, archiveActor, isRetired, isRetiredNumber, open:key => openSet.has(key)};
})();
