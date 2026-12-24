
const ELF_ELE = {
    fire:  { name:'火', color:'#ef4444', cls:'text-red-400',     border:'#ef4444' },
    water: { name:'水', color:'#3b82f6', cls:'text-blue-400',    border:'#3b82f6' },
    wind:  { name:'風', color:'#10b981', cls:'text-emerald-400', border:'#10b981' },
    earth: { name:'地', color:'#facc15', cls:'text-yellow-400',  border:'#facc15' }
};
const ELF_SWITCH_COST = 500000;

const SPECIAL_AREA_BG = {   
    kent_outer: 'assets/area/1920x1080/肯特外門區.jpg',
    kent_inner: 'assets/area/1920x1080/肯特內城.jpg',
    ww_outer: 'assets/area/1920x1080/風木外門區.jpg',
    ww_inner: 'assets/area/1920x1080/風木內城.jpg',
    heine_outer: 'assets/area/1920x1080/海音外門區.jpg',
    heine_inner: 'assets/area/1920x1080/海音內城.jpg',
    rift_battle: 'assets/area/1920x1080/時空裂痕戰場.jpg',
    desert: 'assets/area/沙漠.jpg',   
    
    crystal_cave1: 'assets/area/水晶洞穴.jpg', crystal_cave2: 'assets/area/水晶洞穴.jpg', crystal_cave3: 'assets/area/水晶洞穴.jpg',   
    fire_dragon: 'assets/area/火龍窟.jpg',   
    elf_forest: 'assets/area/森林.jpg', zone_01: 'assets/area/森林.jpg', mirror_forest: 'assets/area/森林.jpg',   
    zone_15: 'assets/area/洞窟.jpg', zone_16: 'assets/area/洞窟.jpg',   
    zone_17: 'assets/area/龍之谷地監深層.jpg',   
    zone_22: 'assets/area/洞窟.jpg', zone_23: 'assets/area/洞窟.jpg', zone_24: 'assets/area/洞窟.jpg', zone_25: 'assets/area/洞窟.jpg',   
    zone_26: 'assets/area/洞窟.jpg', zone_27: 'assets/area/洞窟.jpg', zone_28: 'assets/area/洞窟.jpg',   
    zone_29: 'assets/area/龍之谷地監深層.jpg', zone_30: 'assets/area/龍之谷地監深層.jpg', zone_31: 'assets/area/龍之谷地監深層.jpg',   
    zone_32: 'assets/area/洞窟.jpg',   
    zone_33: 'assets/area/龍之谷地監深層.jpg',   
    zone_37: 'assets/area/象牙塔.jpg', zone_38: 'assets/area/象牙塔.jpg',   
    zone_39: 'assets/area/象牙塔深層.jpg', zone_40: 'assets/area/象牙塔深層.jpg', zone_41: 'assets/area/象牙塔深層.jpg',   
    hidden_lab_nolife: 'assets/area/象牙塔.jpg', hidden_lab_darkmagic: 'assets/area/象牙塔.jpg',   
    hidden_seal_spirit: 'assets/area/象牙塔深層.jpg', hidden_seal_monster: 'assets/area/象牙塔深層.jpg', hidden_seal_demon: 'assets/area/象牙塔深層.jpg',   
    hidden_antqueen: 'assets/area/龍之谷地監深層.jpg',   
    heine: 'assets/area/森林.jpg',   
    eva_kingdom: 'assets/area/伊娃王國.jpg',   
    windwood: 'assets/area/沙漠.jpg',   
    windwood_dungeon: 'assets/area/地監.jpg',   
    gludio: 'assets/area/城鎮周邊.jpg', kent: 'assets/area/城鎮周邊.jpg', giran: 'assets/area/城鎮周邊.jpg',   
    training: 'assets/area/村莊周邊.jpg',   
    dream_island: 'assets/area/夢幻之島.jpg',   
    zone_02: 'assets/area/歐瑞.jpg', zone_03: 'assets/area/歐瑞.jpg', zone_05: 'assets/area/歐瑞.jpg',   
    zone_04: 'assets/area/艾爾摩.jpg',   
    zone_09: 'assets/area/地監深層.jpg', zone_10: 'assets/area/地監深層.jpg', zone_11: 'assets/area/地監深層.jpg', zone_12: 'assets/area/地監深層.jpg', zone_14: 'assets/area/地監深層.jpg',   
    dragon_valley: 'assets/area/龍之谷.jpg', twilight_mt: 'assets/area/龍之谷.jpg',   
    elf_grave: 'assets/area/拉斯塔巴德.jpg', hidden_cave: 'assets/area/拉斯塔巴德.jpg', giant_tomb: 'assets/area/拉斯塔巴德.jpg',   
    rastabad_cave1: 'assets/area/拉斯塔巴德.jpg', rastabad_cave2: 'assets/area/拉斯塔巴德.jpg', rastabad_cave3: 'assets/area/拉斯塔巴德.jpg', rastabad_gate: 'assets/area/拉斯塔巴德.jpg', rastabad_beast: 'assets/area/拉斯塔巴德.jpg', dark_magic_lab: 'assets/area/拉斯塔巴德.jpg', necro_training: 'assets/area/拉斯塔巴德.jpg',   
    talking_island_port: 'assets/area/說話之島港口.jpg', oblivion_travel: 'assets/area/說話之島港口.jpg',   
    oblivion_island: 'assets/area/遺忘之島.jpg',   
    antaras_lair: 'assets/area/安塔瑞斯.jpg',   
    fafurion_lair: 'assets/area/法利昂.jpg',   
    valakas_lair: 'assets/area/巴拉卡斯.jpg',   
    silent_outer: 'assets/area/拉斯塔巴德.jpg',   
    king_baranka_room: 'assets/area/軍王之室.jpg',  
    law_king_room: 'assets/area/軍王之室.jpg',      
    necro_king_room: 'assets/area/軍王之室.jpg',    
    assassin_king_room: 'assets/area/軍王之室.jpg', 
    elder_room: 'assets/area/軍王之室.jpg',         
    dark_elf_sanctuary: 'assets/area/1920x1080/黑暗妖精聖地.jpg',
    cursed_dark_elf_sanctuary: 'assets/area/1920x1080/受詛咒的黑暗妖精聖地.jpg',
    collapsed_elder_council_hall: 'assets/area/1920x1080/崩壞的長老會議廳.jpg',   
    thebes_desert: 'assets/area/底比斯沙漠.jpg',   
    thebes_pyramid: 'assets/area/底比斯.jpg',      
    thebes_temple: 'assets/area/底比斯.jpg',        
    sunrise_castle: 'assets/area/1920x1080/日出之國城墎.jpg',
    sunrise_east: 'assets/area/1920x1080/日出之國東之地.jpg',
    sunrise_west: 'assets/area/1920x1080/日出之國西之地.jpg',
    sunrise_north: 'assets/area/1920x1080/日出之國北之地.jpg',   
    arena_pvp: 'assets/area/1920x1080/決鬥競技場.jpg',   
    pirate_wild: 'assets/area/古魯丁.jpg',      
    pirate_dungeon: 'assets/area/說話之島地監1樓.jpg' 
};
const CATEGORY_AREA_BG = { wild: 'assets/area/村莊周邊.jpg', dungeon: 'assets/area/地監.jpg', siege: 'castle.png', tower: 'assets/area/傲慢之塔.jpg', rift: 'Rift.png' };   






const AREA_BG_NOFIT = new Set(['castle.png', 'Rift.png']);
const SPECIAL_TOWN_BG = { town_silent: 'silentcave.png' };                                        
const TOWN_AREA_BG = { village: 'village.png', castle: 'castle.png', tower: 'TowerofInsolence.png', rift: 'Rift.png' };   







const AREA_1920 = new Set(['亞丁城鎮','伊娃王國','傲慢之塔','傲慢之塔11~20樓','傲慢之塔1樓','傲慢之塔21~30樓','傲慢之塔2~10樓','傲慢之塔31~40樓','傲慢之塔41~50樓','傲慢之塔51~60樓','傲慢之塔61~70樓','傲慢之塔71~80樓','傲慢之塔81~90樓','傲慢之塔91~100樓','冥法軍王之室','冥法軍訓練場','古代巨人之墓','古魯丁','古魯丁地監1樓','古魯丁地監2樓','古魯丁地監3樓','古魯丁地監4樓','古魯丁地監5樓','古魯丁地監6樓','古魯丁地監7樓','國境要塞','地下通道1樓','地下通道2樓','地下通道3樓','地監','地監深層','城鎮周邊','夢幻之島','大洞穴隱遁者村莊地區','奇岩','奇岩地監1樓','奇岩地監2樓','奇岩地監3樓','奇岩地監4樓','奇岩城鎮','妖精森林周邊','妖精森林村莊','妖魔森林','威頓村莊','安塔瑞斯','安塔瑞斯棲息地','巴拉卡斯','巴拉卡斯巢穴','希培利亞','席琳神殿','底比斯','底比斯 歐西里斯祭壇','底比斯 沙漠','底比斯 金字塔內部','底比斯沙漠','拉斯塔巴德','拉斯塔巴德地下洞穴1樓','拉斯塔巴德地下洞穴2樓','拉斯塔巴德地下洞穴3樓','拉斯塔巴德正門','提卡爾 庫庫爾坎祭壇','提卡爾神廟地區','提卡爾神廟地區深處','新兵修練場','時空裂痕入口','暗影神殿','暗殺軍王之室','村莊周邊','格蘭肯神殿．長老之室','森林','歐瑞','歐瑞村莊','歐瑞雪原','歐瑞雪壁','水晶洞穴','水晶洞穴1樓','水晶洞穴2樓','水晶洞穴3樓','沉默洞穴','沉默洞穴周邊','沙漠','沙漠地監1樓','沙漠地監2樓','沙漠地監3樓','沙漠地監4樓','法令軍王之室','法利昂','法利昂洞穴','洞窟','海賊島','海賊島地監','海賊島村莊','海音','海音城鎮','火龍窟','炎魔謁見所','燃柳村莊','眠龍洞穴1樓','眠龍洞穴2樓','眠龍洞穴3樓','精靈墓穴','肯特','艾爾摩','艾爾摩激戰地','荒野','螞蟻洞穴1樓','螞蟻洞穴2樓','螞蟻洞窟1樓','螞蟻洞窟2樓','說話之島周邊','說話之島地監1樓','說話之島地監2樓','說話之島村莊','說話之島港口','象牙塔','象牙塔4樓','象牙塔5樓','象牙塔6樓','象牙塔7樓','象牙塔8樓','象牙塔深層','象牙塔（1~3樓）','貝希摩斯','軍王之室','遺忘之島','銀騎士地區','銀騎士村莊','鏡子森林','風木','魔族神殿','魔獸訓練場','魔獸軍王之室','黃昏山脈','黑魔法研究室','龍之谷','龍之谷地監1樓','龍之谷地監2樓','龍之谷地監3樓','龍之谷地監4樓','龍之谷地監5樓','龍之谷地監6樓','龍之谷地監深層']);
AREA_1920.add('古魯丁村莊');
AREA_1920.add('決鬥競技場');
['肯特外門區','肯特內城','風木外門區','風木內城','海音外門區','海音內城','時空裂痕戰場','日出之國城墎','日出之國東之地','日出之國西之地','日出之國北之地'].forEach(name => AREA_1920.add(name));
['侵蝕的安塔瑞斯巢穴入口','侵蝕的安塔瑞斯巢穴通道','侵蝕的安塔瑞斯巢穴深處','侵蝕的安塔瑞斯棲息地'].forEach(name => AREA_1920.add(name));   
function areaBg1920(name) { if (name) name = String(name).replace(/（地界）$/, '');     return (name && AREA_1920.has(name)) ? ('assets/area/1920x1080/' + name + '.jpg') : null; }   
function upgradeAreaPath(path) { if (!path) return path; let m = /^assets\/area\/([^\/]+)\.jpg$/.exec(path); return (m && AREA_1920.has(m[1])) ? ('assets/area/1920x1080/' + m[1] + '.jpg') : path; }   

const TOWN_BG_1920 = {
    town_aden: '亞丁城鎮', town_giran: '奇岩城鎮', town_heine: '海音城鎮', town_oren: '歐瑞村莊',
    town_kent_castle: '肯特城', town_windwood_castle: '風木城', town_heine_castle: '海音城',
    town_elf: '妖精森林村莊', town_talking: '說話之島村莊', town_gludio: '燃柳村莊', town_gludin: '古魯丁村莊', town_witon: '威頓村莊',
    town_hyperia: '希培利亞', town_silver_knight: '銀騎士村莊', town_ivory_tower: '象牙塔（1~3樓）',
    town_sherine: '席琳神殿', town_silent: '沉默洞穴', town_behemoth: '貝希摩斯', town_flame_audience: '炎魔謁見所',
    town_pride: '傲慢之塔1樓', town_rift: '時空裂痕入口', town_pirate_village: '海賊島村莊',
    town_elder_council: '長老會議廳'   
};
function mapDisplayName(v) { for (let _c in MAP_CATEGORIES) { let _e = MAP_CATEGORIES[_c].find(x => x.v === v); if (_e) return _e.t; } return null; }
function applyAreaBackground() {
    let cur = mapState.current, cat = mapCategoryOf(cur);
    let ov = a => `linear-gradient(rgba(15,23,42,${a}), rgba(15,23,42,${a}))`;
    let bv = document.getElementById('battle-view');
    if (bv && cur.startsWith('town_')) {   
        bv.style.backgroundImage = ''; bv.style.backgroundSize = ''; bv.classList.remove('area-fit'); bv.classList.remove('has-bg');
    } else if (bv) {
        let fbImg = SPECIAL_AREA_BG[cur] || CATEGORY_AREA_BG[cat] || null;   
        let useSrc = null, useFit = false;
        
        let _nm = mapDisplayName(cur);
        if (!_nm && cur === 'windwood_dungeon') _nm = '風木地監';   
        if (!_nm && HIDDEN_AREA_BG[cur]) _nm = HIDDEN_AREA_BG[cur];
        if (!_nm && typeof ANTHARAS_AREA_NAMES !== 'undefined' && ANTHARAS_AREA_NAMES[cur]) _nm = ANTHARAS_AREA_NAMES[cur];   
        let _s1920 = areaBg1920(_nm);   
        if (_s1920) { useSrc = _s1920; useFit = true; }
        else if (fbImg) { let _fb = upgradeAreaPath(fbImg); useSrc = _fb.indexOf('/') >= 0 ? _fb : `assets/background/${_fb}`; useFit = !AREA_BG_NOFIT.has(fbImg); }   
        if (useSrc) { bv.style.backgroundImage = `url("${useSrc}")`; bv.style.backgroundSize = useFit ? 'cover' : ''; bv.classList.toggle('area-fit', useFit); bv.classList.add('has-bg'); }   
        else { bv.style.backgroundImage = ''; bv.style.backgroundSize = ''; bv.classList.remove('area-fit'); bv.classList.remove('has-bg'); }
    }
    let tv = document.getElementById('town-view');
    if (tv) {
        
        
        tv.style.backgroundImage = ''; tv.classList.remove('has-bg');
    }
}
function applyElfBorder() {
    if(!document.body) return;
    let e = (player.cls === 'elf' && player.elfEle) ? ELF_ELE[player.elfEle] : null;
    document.body.style.boxShadow = e ? `inset 0 0 0 6px ${e.border}` : 'none';   
}

function renderElionUI(div) {
    if(player.cls !== 'elf') {
        div.innerHTML = `<div class="flex flex-col items-center justify-center h-full text-slate-400 py-12">
            <span class="text-5xl mb-4">🚫</span><span class="text-lg">只有妖精能夠選擇屬性。</span></div>`;
        return;
    }
    if(player.lv < 30) {
        div.innerHTML = `<div class="flex flex-col items-center justify-center h-full text-slate-400 py-12">
            <span class="text-5xl mb-4">🔒</span><span class="text-lg">需要達到 Lv 30 才能選擇屬性。</span>
            <span class="text-sm mt-2 text-slate-500">目前等級 Lv ${player.lv}</span></div>`;
        return;
    }
    let cur = player.elfEle ? ELF_ELE[player.elfEle] : null;
    let header = cur
        ? `<p class="text-slate-300 mb-1">目前屬性：<span class="${cur.cls} font-bold text-lg">${cur.name}屬性</span></p>
           <p class="text-sm text-yellow-400 mb-4">轉換屬性需花費 ${ELF_SWITCH_COST.toLocaleString()} 金幣（目前持有 ${player.gold.toLocaleString()}）</p>`
        : `<p class="text-slate-300 mb-4">選擇一種屬性，首次選擇免費。選擇後將解鎖對應的三、四階精靈魔法。</p>`;
    let btns = Object.keys(ELF_ELE).map(k => {
        let e = ELF_ELE[k];
        let isCur = player.elfEle === k;
        return `<button onclick="chooseElfElement('${k}')" ${isCur?'disabled':''}
            class="flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-transform
            ${isCur ? 'opacity-50 cursor-not-allowed border-slate-600' : 'cursor-pointer hover:scale-105'}"
            style="border-color:${e.border}; background:${e.color}1a;">
            <span class="text-3xl font-bold ${e.cls}">${e.name}</span>
            <span class="text-xs text-slate-400">${isCur?'目前屬性':e.name+'屬性'}</span>
        </button>`;
    }).join('');
    div.innerHTML = `<div class="p-4">${header}<div class="grid grid-cols-2 md:grid-cols-4 gap-3">${btns}</div></div>`;
}

function chooseElfElement(ele) {
    if(player.cls !== 'elf' || player.lv < 30 || !ELF_ELE[ele]) return;
    if(player.elfEle === ele) return;
    if(player.elfEle) {
        if(player.gold < ELF_SWITCH_COST) { logSys('金幣不足，無法轉換屬性。'); return; }
        if(!confirm(`確定花費 ${ELF_SWITCH_COST.toLocaleString()} 金幣將屬性轉換為「${ELF_ELE[ele].name}」？`)) return;
        player.gold -= ELF_SWITCH_COST;
        logSys(`你花費 ${ELF_SWITCH_COST.toLocaleString()} 金幣，屬性轉換為 <span class="${ELF_ELE[ele].cls}">${ELF_ELE[ele].name}屬性</span>。`);
    } else {
        logSys(`你選擇了 <span class="${ELF_ELE[ele].cls}">${ELF_ELE[ele].name}屬性</span>。`);
    }
    player.elfEle = ele;
    
    if ((player._summonV2Sk === 'sk_elf_summon' || player._summonV2Sk === 'sk_elf_summon2')
        && typeof summonV2List === 'function' && summonV2List().length && typeof summonV2DismissAll === 'function') {
        const _on = player._summonV2On;
        summonV2DismissAll(true);
        player._summonV2On = _on;
        logSys('屬性精靈隨著屬性的轉換而消散——牠將以新屬性重新現身。');
    }
    applyElfBorder();
    calcStats();
    renderTabs();
    renderSkillSelects();
    let div = document.getElementById('interaction-content');
    if(div) renderElionUI(div);
    updateUI();
}


let _currentShopNpc = ''; 


const SHOP_LISTS = {
    npc_boni: ['potion_heal','potion_strong','potion_ult','potion_blue','potion_haste','scroll_poly','scroll_magicbarrier','scroll_teleport','scroll_revive','wpn_5','wpn_22','candle'],   
    npc_linda: ['bk_elf_mr','bk_elf_mind','bk_elf_worldtree','bk_elf_purify','bk_elf_firewpn','bk_elf_windshot','bk_elf_earthguard','bk_elf_eleres','bk_elf_singleres'],
    npc_bayes: ['bk_fireball','bk_vampire','bk_rock_prison','bk_thunder','bk_ice_spike','bk_bless_wpn'],
    npc_gilen: ['bk_heal1','bk_sunlight','bk_shield','bk_lightarrow','bk_teleport','bk_icearrow','bk_windblade','bk_holy_wpn','bk_antidote','bk_cold_shiver','bk_poison_curse','bk_ench_wpn','bk_reveal','bk_load_up','bk_firearrow','bk_hell_fang','bk_heal_mid','bk_shield2','bk_energy_sense','bk_chill','bk_aurora','bk_dark_blind','bk_undead_bane'],
    npc_vangil: ['arm_103','arm_105','arm_108','arm_42','arm_43','hlm_mr','arm_68','arm_66','arm_67','amr_robe','arm_65','arm_63','arm_69','arm_60','arm_61','arm_62','amr_plate'],
    npc_evert: ['new_item_189','new_item_188','new_item_187'],
    npc_wino: ['wpn_shortsword','wpn_9','wpn_scimitar','wpn_37','wpn_invader','wpn_longsword','wpn_damascus','wpn_silversword','wpn_2hsword','wpn_katana','wpn_10','wpn_13','wpn_1','wpn_battleaxe','wpn_19','wpn_38','wpn_20','wpn_silveraxe','wpn_witchwand','wpn_18','wpn_giantaxe','wpn_28','wpn_14','wpn_6','wpn_3','wpn_17','wpn_15','wpn_7','wpn_21','wpn_16','wpn_halberd','wpn_12'],
    npc_skvati: ['potion_heal','potion_strong','potion_ult','potion_blue','potion_haste','scroll_poly','scroll_magicbarrier','scroll_teleport','scroll_revive','wpn_5','wpn_22','candle','wpn_claw_bronze','wpn_claw_steel','wpn_claw_shadow','wpn_claw_damascus','wpn_dual_bronze','wpn_dual_steel','wpn_dual_shadow','wpn_dual_damascus'],
    npc_saedia: ['bk_dark_str','bk_dark_mrup','bk_dark_stealth','bk_dark_poison','bk_dark_refine','bk_dark_dex','bk_dark_poisonres','bk_dark_burn','bk_dark_walkhaste'],
    npc_sphere: ['mem_confuse','mem_mirror','mem_crush','mem_ogre','mem_focus','mem_skullbreak','mem_lich','mem_endure'],   
    npc_sempal: ['bk_dragon_guardbreak','bk_dragon_slaughter','bk_dragon_flameslash','bk_dragon_terror'],   
    default: ['potion_heal','potion_strong','potion_ult','potion_blue','potion_haste','potion_brave','new_item_140','new_item_139','scroll_poly','scroll_magicbarrier','scroll_teleport','scroll_revive','wpn_5','wpn_22','candle']   
};

function getShopItemsForNpc(npcId) {
    let list = SHOP_LISTS[npcId] || SHOP_LISTS.default;
    return list.filter(id => {
        let d = DB.items[id];
        if (!d) return false;
        
        if (d.type === 'wpn' || d.type === 'arm') return true;
        
        if (d.type === 'acc') return checkCanEquip({ id });
        
        return reqAllowsClass(d, player.cls) || loadUpAllows(id);
    });
}

function renderTownShop(containerElement, npcId = '') {
    if (npcId) _currentShopNpc = npcId;
    let div = containerElement || document.getElementById('interaction-content');
    div.innerHTML = '';

    
    let listDiv = document.createElement('div');
    listDiv.id = 'shop-items-list';
    div.appendChild(listDiv);

    renderShopItems();
}

function renderShopItems() {
    let listDiv = document.getElementById('shop-items-list');
    if(!listDiv) return;
    listDiv.innerHTML = '';

    let ids = getShopItemsForNpc(_currentShopNpc);
    if(!ids.length) {
        listDiv.innerHTML = '<div class="text-slate-500 text-sm text-center py-8">此商人目前沒有販售適合你的商品。</div>';
        return;
    }
    
    ids.forEach(id => {
        let d = DB.items[id];
        let el = document.createElement('div');
        el.className = 'lm-shop-row list-item bg-slate-800 rounded mb-2 border border-slate-700 p-3 gap-3 hover:bg-slate-750 transition-colors';
        el.dataset.shopItem = id;
        
        
        el.style.cssText = 'display:flex; justify-content:space-between !important; align-items:center !important; width:100% !important; box-sizing:border-box !important;';
        let imgUrl = getIconUrl(d);
        let glowClass = getGlowClass(null, d);
        let learned = d.type === 'skillbk' && player.skills.includes(d.sk);
        let cantLearn = d.type === 'skillbk' && !learned && DB.skills[d.sk] && skillReqLv(DB.skills[d.sk], d.sk) === undefined;   
        let dim = learned || cantLearn;

        
        let nameDisp = id === 'wpn_5' ? '箭 (1000根)' : (id === 'wpn_22' ? '銀箭 (1000根)' : d.n);
        let priceDisp = id === 'wpn_5' ? shopPrice(100).toLocaleString() : (id === 'wpn_22' ? shopPrice(200).toLocaleString() : shopPrice(d.p || 0).toLocaleString());

        el.innerHTML = `
            <div class="lm-shop-product flex items-center gap-4 min-w-0 flex-1 ${dim ? 'opacity-50' : ''}">
                <div class="lm-shop-icon w-12 h-12 bg-slate-900 rounded border border-slate-600 flex items-center justify-center shrink-0 tip-host">
                    <img src="${imgUrl}" onerror="this.style.display='none';" class="w-10 h-10 object-contain pointer-events-none ${glowClass}">
                </div>
                <div class="flex flex-col items-start gap-1.5 min-w-0 flex-1">
                    <span class="${getItemColor({ id })} font-bold text-lg leading-normal whitespace-normal break-words">
                        ${nameDisp}${learned ? ' <span class="text-slate-500 text-xs font-normal">已習得</span>' : (cantLearn ? ' <span class="text-red-500 text-xs font-normal">無法學習</span>' : '')}
                    </span>
                    <div class="flex items-center gap-2">
                        <span class="text-yellow-400 font-bold text-base leading-none">${priceDisp} 金幣</span>
                        <span class="text-slate-400 text-xs hidden md:block leading-none">${d.d || ''}</span>
                    </div>
                </div>
            </div>
            ${ d.type === 'skillbk'
                ? (cantLearn
                    ? `<button class="btn bg-slate-700 border-slate-600 text-slate-500 py-2 px-6 font-bold shrink-0 cursor-not-allowed opacity-60" disabled>無法學習</button>`
                    : `<button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-6 font-bold shrink-0 shadow" onclick="buyItem('${id}')">${learned ? '再買' : '購買'}</button>`)
                : `<div class="flex items-center gap-2 shrink-0">
                       <input type="number" id="shop-qty-${id}" aria-label="${nameDisp}購買數量" value="1" min="1" class="w-16 bg-slate-900 border border-slate-600 text-center text-white rounded py-1 outline-none">
                       <button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-5 font-bold shadow" onclick="buyItem('${id}', document.getElementById('shop-qty-${id}').value)">購買</button>
                   </div>` }
        `;
        listDiv.appendChild(el);
    });
}

function migrateSaves(){
    
    let oldS = _lsGet('lineage_idle_save');
    if(oldS && !_lsGet('lineage_idle_save_1')) _lzSetStoredRaw('lineage_idle_save_1', oldS);
}



(function _purgeOfflineLeftovers(){
    try {
        if(typeof localStorage === 'undefined') return;
        Object.keys(localStorage)
            .filter(k => String(k).indexOf('lineage_idle_offline_v1_') === 0)
            .forEach(k => { try { localStorage.removeItem(k); } catch(e){} });
    } catch(e){}
})();





function _slotBadgeMeta(n, sum){
    if(!sum) return null;
    
    return { slot: n, mercWho: { cls: sum.rawCls, name: sum.name, enSeed: sum.enSeed, classic: !!sum.classic } };
}

function _slotPartyStatusNow(meta){
    if(!meta || !meta.mercWho || typeof mercEmployerOfSlot !== 'function') return null;
    try { return mercEmployerOfSlot(meta.slot, meta.mercWho); } catch(e){ return null; }
}

function _slotBadgeHtml(party){
    if(!party) return '';
    return `<span class="load-slot-status"><span class="load-slot-badge load-badge-party"><strong>擔任傭兵</strong></span></span>`;
}

function _summaryFromRaw(s){
    if(!s) return null;
    s = _saveUnwrap(s).payload;   
    try { let d = JSON.parse(s); let p = d.p;
        let clsName = { knight:'騎士', mage:'法師', elf:'妖精', dark:'黑暗妖精', illusion:'幻術士', dragon:'龍騎士', warrior:'戰士', royal:'王族' }[p.cls] || p.cls;
        return {
            name: p.name || '',
            cls: clsName,
            rawCls: p.cls || '',
            lv: p.lv || 1,
            gold: p.gold || 0,
            classic: !!p.classicMode,
            avatar: p.avatar || null,
            enSeed: p.enSeed || '',
            roleFp: _roleFingerprint(p),
            pledge: (typeof clanNameForPlayer === 'function' ? clanNameForPlayer(p) : '') || '',
            hp: p.hp || 0,
            mhp: p.mhp || p.maxHp || 0,
            mp: p.mp || 0,
            mmp: p.mmp || p.maxMp || 0,
            ac: p.d && typeof p.d.ac === 'number' ? p.d.ac : '',
            base: p.base || {}
        };   
    } catch(e){ return null; }
}
const SAVE_SLOT_MAX = 16;   
function slotSummary(n){ return _summaryFromRaw(_lzGet('lineage_idle_save_' + n)); }




const ROLE_SESSION_REGISTRY_KEY = 'fb5_active_role_sessions_v1';
const ROLE_DELETED_GUARD_KEY = 'fb5_deleted_role_guards_v1';
const ROLE_SESSION_TTL_MS = 90000;   
const _roleSessionId = 'rs_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2);
function _roleEpoch(){ return 're_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2); }
function _roleFingerprint(p){
    if(!p || !p.cls) return '';
    
    
    
    let owner = p.enSeed || ('es' + _seedHash((p.name || '') + '|' + (p.cls || '') + '|lz').toString(36));
    return String(owner) + '|' + String(p._roleEpoch || 'legacy');
}
function _roleReadSavePlayer(slot){
    try {
        let u = _saveUnwrap(_lzGet('lineage_idle_save_' + slot));
        if(!u || !u.ok || !u.payload) return null;
        let d = JSON.parse(u.payload);
        return d && d.p && d.p.cls ? d.p : null;
    } catch(e){ return null; }
}
function _roleReadObject(key){
    try { let v = JSON.parse(_lsGet(key) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
    catch(e){ return {}; }
}
function _roleWriteObject(key, value){ return _lsSet(key, JSON.stringify(value)); }
function _rolePruneSessions(reg, now){
    now = now || Date.now();
    for(let id in reg) if(!reg[id] || now - (Number(reg[id].ts) || 0) > ROLE_SESSION_TTL_MS) delete reg[id];
    return reg;
}
function _roleSessionForget(){
    let reg = _rolePruneSessions(_roleReadObject(ROLE_SESSION_REGISTRY_KEY));
    if(reg[_roleSessionId]) { delete reg[_roleSessionId]; _roleWriteObject(ROLE_SESSION_REGISTRY_KEY, reg); }
}
function _roleSessionHeartbeat(){
    let gs = document.getElementById('game-screen');
    let active = !!(typeof state !== 'undefined' && state.running && player && player.cls && gs && !gs.classList.contains('hidden'));
    let reg = _rolePruneSessions(_roleReadObject(ROLE_SESSION_REGISTRY_KEY));
    if(active) reg[_roleSessionId] = { ts:Date.now(), slot:currentSlot, fp:_roleFingerprint(player), name:player.name || '未命名' };
    else delete reg[_roleSessionId];
    _roleWriteObject(ROLE_SESSION_REGISTRY_KEY, reg);
    if(active && typeof syncMercenaryEmploymentRegistry === 'function') syncMercenaryEmploymentRegistry();
    if(active && typeof enforceMercenarySafeArea === 'function') enforceMercenarySafeArea();
}
function _roleOtherActiveSessions(){
    let reg = _rolePruneSessions(_roleReadObject(ROLE_SESSION_REGISTRY_KEY));
    _roleWriteObject(ROLE_SESSION_REGISTRY_KEY, reg);
    return Object.keys(reg).filter(id => id !== _roleSessionId).map(id => reg[id]);
}
function _roleMarkDeleted(fp){
    if(!fp) return false;
    let guards = _roleReadObject(ROLE_DELETED_GUARD_KEY), now = Date.now();
    for(let k in guards) if(now - (Number(guards[k]) || 0) > 30 * 86400000) delete guards[k];
    guards[fp] = now;
    return _roleWriteObject(ROLE_DELETED_GUARD_KEY, guards);
}
function _roleSaveAllowed(){
    let fp = _roleFingerprint(player);
    if(!fp) return false;
    let guards = _roleReadObject(ROLE_DELETED_GUARD_KEY);
    let stored = _roleReadSavePlayer(currentSlot);
    if(guards[fp] && !(stored && _roleFingerprint(stored) === fp)) return false;  
    return !stored || _roleFingerprint(stored) === fp;
}



let _roleSeqCache = null, _roleStaleNotified = false;
function _roleDiskSeq(slot){
    try {
        let k = 'lineage_idle_save_' + slot, raw = (typeof _lsGet === 'function') ? _lsGet(k) : localStorage.getItem(k);
        if(_roleSeqCache && _roleSeqCache.k === k && _roleSeqCache.raw === raw) return _roleSeqCache;
        let st = _roleReadSavePlayer(slot);
        _roleSeqCache = { k:k, raw:raw, seq: st ? (Number(st._saveSeq) || 0) : 0, fp: st ? _roleFingerprint(st) : '' };
        return _roleSeqCache;
    } catch(e) { return null; }
}
function _roleSaveStale(){
    try {
        let c = _roleDiskSeq(currentSlot); if(!c || !c.fp) return false;
        if(c.fp !== _roleFingerprint(player)) return false;
        return c.seq > (Number(player._saveSeq) || 0);
    } catch(e) { return false; }
}
function _roleSeqMark(){   
    try { let k = 'lineage_idle_save_' + currentSlot; _roleSeqCache = { k:k, raw: (typeof _lsGet === 'function') ? _lsGet(k) : localStorage.getItem(k), seq: Number(player._saveSeq) || 0, fp: _roleFingerprint(player) }; } catch(e) {}
}
setInterval(_roleSessionHeartbeat, 2000);


setInterval(function(){
    let panel = document.getElementById('load-select-panel');
    if(!panel || panel.classList.contains('hidden')) return;
    let grid = document.getElementById('load-slot-grid');
    if(!grid) return;
    grid.querySelectorAll('.load-slot-card[data-slot]').forEach(btn => {
        let party = _slotPartyStatusNow(_loadSlotMeta[Number(btn.getAttribute('data-slot'))]);
        let old = btn.querySelector('.load-slot-status');
        if(party){
            let html = _slotBadgeHtml(party);
            if(old) old.outerHTML = html;
            else btn.insertAdjacentHTML('beforeend', html);
        } else if(old) old.remove();
    });
}, 2000);






function _flushSaveNow(){
    if(typeof player === 'undefined' || !player || !player.cls || typeof saveGame !== 'function') return;
    if(typeof window !== 'undefined') window.__fb5CloseFlush = true;
    try { saveGame(); } catch(e) {}
    finally { if(typeof window !== 'undefined') window.__fb5CloseFlush = false; }
}
if(typeof document !== 'undefined' && document.addEventListener)
    document.addEventListener('visibilitychange', function(){ if(document.hidden) _flushSaveNow(); });
if(typeof window !== 'undefined') window.addEventListener('beforeunload', function(){ _flushSaveNow(); _roleSessionForget(); });
if(typeof window !== 'undefined') window.addEventListener('pagehide', function(){ _flushSaveNow(); _roleSessionForget(); });   







function portablePetRoster(list){
    let stamp = () => (typeof _petNowStamp === 'function') ? _petNowStamp() : (Date.now() * 1024);
    return (Array.isArray(list) ? list : []).filter(p => p && typeof p === 'object').map(p => {
        let clean = JSON.parse(JSON.stringify(p));
        clean.outOwner = null;
        clean.outSlot = null;
        clean.outV = stamp();
        delete clean.out;
        return clean;
    });
}


async function exportSave(slot){
    let slotNo = Math.max(1, Math.floor(Number(slot || currentSlot) || 1));
    if (slotNo === currentSlot && player && player.cls) {
        let saved = false;
        try { saved = saveGame() === true; } catch(e){}
        if(!saved){ alert('匯出已取消：目前角色或寵物資料未能成功儲存，請先排除儲存空間問題。'); return; }
    }
    let stored = _saveUnwrap(_lzGet('lineage_idle_save_' + slotNo));
    if(stored.signed && !stored.ok){ alert('匯出失敗：角色存檔完整性校驗未通過。'); return; }
    let data = stored.payload;   
    if(!data){ alert('目前沒有可匯出的存檔。'); return; }
    
    try {
        let _obj = JSON.parse(data);
        if(!_obj || typeof _obj !== 'object' || !_obj.p || typeof _obj.p !== 'object') throw new Error('invalid player save');
        let _p = _obj.p;
        
        if(typeof antharasRoleRef === 'function' && typeof antharasRoleClearDay === 'function'){
            let _antRef = antharasRoleRef(_p, slotNo);
            if(_antRef) _p.antharasClearDay = Math.max(Number(_p.antharasClearDay) || 0, antharasRoleClearDay(_antRef));
        }
        _obj.p.allies = [];   
        let _whRaw = _lzGet(whKey(_p));   
        let _wh = (_whRaw == null) ? { items: [], gold: 0 } : JSON.parse(_whRaw);
        if(!_wh || typeof _wh !== 'object' || !Array.isArray(_wh.items || [])) throw new Error('invalid warehouse');
        _obj.wh = { items: _wh.items || [], gold: Number.isFinite(Number(_wh.gold)) ? Math.max(0, Math.floor(Number(_wh.gold))) : 0 };
        
        let _petKey = (typeof PET_ROSTER_KEY !== 'undefined' ? PET_ROSTER_KEY : 'fb5_pet_roster') + (typeof modeSuffix === 'function' ? modeSuffix(!!(_p && _p.classicMode), false) : '');
        let _petRaw = _lzGet(_petKey), _arr = [];
        if(_petRaw != null){
            let _pu = _saveUnwrap(_petRaw);
            if(!_pu || !_pu.ok) throw new Error('invalid pet roster signature');
            _arr = JSON.parse(_pu.payload);
            if(!Array.isArray(_arr)) throw new Error('invalid pet roster');
        }
        _obj.pets = portablePetRoster(_arr);
        if(typeof window.pandoraGetSharedDiamonds !== 'function') throw new Error('pandora diamond API unavailable');
        let _diamonds = Number(window.pandoraGetSharedDiamonds());
        if(!Number.isFinite(_diamonds)) throw new Error('invalid pandora diamonds');
        _obj.pandoraDiamonds = Math.max(0, Math.floor(_diamonds));
        if(typeof window.clanExportSharedState !== 'function') throw new Error('clan export API unavailable');
        let _clanState = window.clanExportSharedState();
        if(!_clanState || typeof _clanState !== 'object') throw new Error('invalid clan state');
        _obj.clanState = _clanState;
        if(window.LineageImportLog) _obj.meta = Object.assign({ exportedAt: new Date().toISOString() }, window.LineageImportLog.meta({ ['lineage_idle_save_' + slotNo]: LineageLegacyCodec.wrap(JSON.stringify(_obj)), [window.LineageImportLog.KEY]: localStorage.getItem(window.LineageImportLog.KEY) || '[]' }));
        data = JSON.stringify(_obj);
    } catch(e){
        try { console.error('[exportSave] failed', e); } catch(_e){}
        alert('匯出失敗：角色、倉庫、寵物、龍之鑽石或血盟資料無法正確讀取，未產生匯出檔。');
        return;
    }
    const desktopExport = !!_FS;
    if(desktopExport){
        if(typeof _FS.sign !== 'function'){
            alert('匯出失敗：安裝版儲存服務未就緒，請重新啟動遊戲後再試。');
            return;
        }
        
        data = _saveWrap(JSON.stringify({
            format: 'idle-lineage-desktop-save',
            schema: 1,
            version: GAME_VERSION,
            exportedAt: new Date().toISOString(),
            save: JSON.parse(data)
        }));
    } else {
        data = _saveWrapPortable(data);   
    }
    let sum = slotSummary(slotNo);
    let cname = (sum && sum.name) ? sum.name : ('slot' + slotNo);   
    let fname = desktopExport ? `idle_lineage_desktop_save_${slotNo}_${cname}.json` : `fable5_save_${slotNo}_${cname}.json`;
    if(window.showSaveFilePicker){
        try {
            let handle = await window.showSaveFilePicker({
                suggestedName: fname,
                types: [{ description: desktopExport ? 'Idle Lineage 安裝版存檔' : '放置天堂網頁版存檔', accept: { 'application/json': ['.json'] } }]
            });
            let w = await handle.createWritable();
            await w.write(data);
            await w.close();
            logSys(`<span class="text-indigo-300 font-bold">✔ 存檔已匯出：${fname}</span>`);
            return;
        } catch(e){
            if(e && e.name === 'AbortError') return;   
            downloadSaveFile(data, fname);             
            return;
        }
    }
    downloadSaveFile(data, fname);
}
function downloadSaveFile(data, fname){
    let blob = new Blob([data], { type: 'application/json' });
    let url = URL.createObjectURL(blob);
    let a = document.createElement('a');
    a.href = url; a.download = fname;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    logSys(`<span class="text-indigo-300 font-bold">✔ 存檔已匯出至下載資料夾：${fname}</span>`);
}

function importSave(n){
    document.getElementById('import-file-input')?.remove();
    let input = document.createElement('input');
    input.id = 'import-file-input'; input.style.display = 'none'; document.body.appendChild(input);
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = function(){
        let file = input.files && input.files[0];
        if(!file) return;
        let reader = new FileReader();
        reader.onload = async function(){
            let _raw = String(reader.result || '');
            if (!_FS) {
                if (!window.LineageSaveGate) { alert('存檔保護工具尚未載入，請重新開啟合併版後再匯入。'); return; }
                await window.LineageSaveGate.importRole(_raw, n);
                return;
            }
            const desktopImport = !!_FS;
            if(!desktopImport && _raw.startsWith('SIG2:')){
                alert('匯入失敗：這是 Idle Lineage 安裝版匯出檔，網頁版資料與安裝版資料彼此獨立。');
                return;
            }
            let _u = _saveUnwrap(_raw);
            if(_u.signed && !_u.ok){ alert('匯入失敗：檔案完整性校驗未通過，可能已被竄改。'); return; }
            if(!desktopImport && !_u.signed && !confirm('此存檔檔案沒有完整性簽章（可能來自舊版本，或被外部修改/移除簽章）。\n仍要匯入嗎？')) return;
            let text = _u.payload;
            let d;
            try { d = JSON.parse(text); }
            catch(e){ alert('匯入失敗：檔案不是有效的存檔（JSON 解析錯誤）。'); return; }
            if(desktopImport){
                if(!_u.signed || !_u.ok || !d || d.format !== 'idle-lineage-desktop-save' || d.schema !== 1 || !d.save){
                    alert('匯入失敗：安裝版只支援由 Idle Lineage 安裝版匯出的專用存檔，網頁版資料無法匯入。');
                    return;
                }
                d = d.save;
            } else if(d && d.format === 'idle-lineage-desktop-save'){
                alert('匯入失敗：這是 Idle Lineage 安裝版匯出檔，網頁版資料與安裝版資料彼此獨立。');
                return;
            }
            if(!d || typeof d !== 'object' || !d.p || typeof d.p !== 'object' || !d.p.cls){
                alert('匯入失敗：檔案內容不是有效的放置天堂存檔。'); return;
            }
            let existing = slotSummary(n);
            if(existing){ alert(`存檔 ${n} 已有角色，請先刪除角色後再匯入。`); return; }
            
            let importSeed = d.p.enSeed || ('es' + _seedHash((d.p.name || '') + '|' + (d.p.cls || '') + '|lz').toString(36));
            for(let slotN = 1; slotN <= SAVE_SLOT_MAX; slotN++){
                if(String(slotN) === String(n)) continue;
                let other = _roleReadSavePlayer(slotN);
                if(!other || !other.cls) continue;
                let otherSeed = other.enSeed || ('es' + _seedHash((other.name || '') + '|' + (other.cls || '') + '|lz').toString(36));
                
                let otherOrigin = other.seedOrigin || otherSeed, importOrigin = d.p.seedOrigin || importSeed;
                let sameLine = otherOrigin === importOrigin || otherOrigin === importSeed || (Array.isArray(other.seedHist) && other.seedHist.indexOf(importSeed) >= 0) || (Array.isArray(d.p.seedHist) && d.p.seedHist.indexOf(otherSeed) >= 0);
                if(otherSeed === importSeed || sameLine){
                    alert(`匯入失敗：相同角色已存在於存檔 ${slotN}。請先刪除原角色後再還原備份，避免角色與寵物身分重複。`);
                    return;
                }
            }
            d.p.enSeed = importSeed;
            d.p._roleEpoch = _roleEpoch();   
            d.p.allies = [];   
            
            
            let whData = d.wh;
            let petData = d.pets;
            let pandoraDiamonds = d.pandoraDiamonds;
            let clanState = d.clanState;
            if(whData !== undefined){
                if(!whData || typeof whData !== 'object' || !Array.isArray(whData.items || [])){ alert('匯入失敗：倉庫資料格式不正確。'); return; }
                whData = { items: whData.items || [], gold: Number.isFinite(Number(whData.gold)) ? Math.max(0, Math.floor(Number(whData.gold))) : 0 };
            }
            if(petData !== undefined){
                if(!Array.isArray(petData)){ alert('匯入失敗：寵物名冊格式不正確。'); return; }
                petData = portablePetRoster(petData);   
            }
            if(pandoraDiamonds !== undefined){
                pandoraDiamonds = Number(pandoraDiamonds);
                if(!Number.isFinite(pandoraDiamonds)){ alert('匯入失敗：龍之鑽石資料格式不正確。'); return; }
                pandoraDiamonds = Math.max(0, Math.floor(pandoraDiamonds));
            }
            if(clanState !== undefined && (!clanState || typeof clanState !== 'object' || Array.isArray(clanState) || !clanState.modes || !clanState.members)){
                alert('匯入失敗：血盟資料格式不正確。'); return;
            }
            let saveText = JSON.stringify(d);
            if(whData !== undefined || petData !== undefined || pandoraDiamonds !== undefined || clanState !== undefined){ let _c = {}; for(let k in d){ if(k !== 'wh' && k !== 'pets' && k !== 'pandoraDiamonds' && k !== 'clanState') _c[k] = d[k]; } saveText = JSON.stringify(_c); }
            
            let whMsg = '', restoreWh = false;
            if(whData !== undefined){
                let _cnt = (whData.items && whData.items.length) || 0;
                let _gold = whData.gold || 0;
                if(confirm(`此匯入檔包含倉庫資料（物品 ${_cnt} 項、金幣 ${_gold.toLocaleString()}）。\n是否一併還原倉庫？\n⚠ 會覆蓋該角色所屬模式（${(d.p && d.p.classicMode) ? '經典' : '非經典'}）的共用倉庫。`)){
                    restoreWh = true;
                    whMsg = '\n倉庫已一併還原。';
                } else {
                    whMsg = '\n（倉庫維持原狀，未還原）';
                }
            }
            
            let petMsg = '', restorePets = false;
            if(petData !== undefined){
                if(confirm(`此匯入檔包含寵物名冊（${petData.length} 隻，匯入後全部為未出戰）。\n是否一併還原寵物？\n⚠ 會覆蓋該角色所屬模式（${(d.p && d.p.classicMode) ? '經典' : '非經典'}）的共用寵物名冊。`)){
                    restorePets = true;
                    petMsg = '\n寵物名冊已一併還原，所有寵物均為未出戰。';
                } else {
                    petMsg = '\n（寵物名冊維持原狀，未還原）';
                }
            }
            
            let pandoraMsg = '', restorePandoraDiamonds = false;
            if(pandoraDiamonds !== undefined){
                if(confirm(`此匯入檔包含龍之鑽石 ${pandoraDiamonds.toLocaleString()} 顆。\n是否一併還原龍之鑽石？\n⚠ 會覆蓋目前所有角色共用的龍之鑽石數量。`)){
                    restorePandoraDiamonds = true;
                    pandoraMsg = '\n龍之鑽石已一併還原。';
                } else {
                    pandoraMsg = '\n（龍之鑽石維持原狀，未還原）';
                }
            }
            let clanMsg = '', restoreClan = false;
            if(clanState !== undefined){
                if(confirm('此匯入檔包含血盟資料。\n是否一併還原血盟？\n⚠ 會覆蓋一般與經典模式的血盟、全模式共用經驗、角色貢獻與城堡狀態。')){
                    restoreClan = true;
                    clanMsg = '\n血盟資料已一併還原。';
                } else {
                    clanMsg = '\n（血盟資料維持原狀，未還原）';
                }
            }
            
            let roleKey = 'lineage_idle_save_' + n;
            let whRestoreKey = restoreWh ? whKey(d.p) : '';
            let petRestoreKey = restorePets ? ((typeof PET_ROSTER_KEY !== 'undefined' ? PET_ROSTER_KEY : 'fb5_pet_roster') + (typeof modeSuffix === 'function' ? modeSuffix(!!(d.p && d.p.classicMode), false) : '')) : '';
            let writes = [{ key: roleKey, value: _saveWrap(saveText) }];
            if(restoreWh){
                writes.push({ key: whRestoreKey, value: JSON.stringify(whData) });
                writes.push({ key: whRestoreKey + '_rm', value: '{}' });   
            }
            if(restorePets){
                writes.push({ key: petRestoreKey, value: _saveWrap(JSON.stringify(petData)) });
                writes.push({ key: petRestoreKey + '_rm', value: _saveWrap('{}') });   
            }
            let before = writes.map(w => ({ key: w.key, raw: _lsGet(w.key) }));
            let beforePandoraDiamonds = restorePandoraDiamonds && typeof window.pandoraGetSharedDiamonds === 'function' ? Number(window.pandoraGetSharedDiamonds()) : null;
            let beforeClanState = restoreClan && typeof window.clanExportSharedState === 'function' ? window.clanExportSharedState() : null;
            let writeOk = true;
            for(let w of writes){ if(!_lzSet(w.key, w.value)){ writeOk = false; break; } }
            if(!writeOk){
                for(let i = before.length - 1; i >= 0; i--){
                    if(before[i].raw == null) _lzRemoveStored(before[i].key);
                    else _lzSetStoredRaw(before[i].key, before[i].raw);
                }
                alert('匯入失敗：儲存空間不足或寫入異常，已嘗試還原匯入前資料。');
                return;
            }
            if(restorePandoraDiamonds){
                let _pandoraResult = (typeof window.pandoraRestoreSharedDiamonds === 'function') ? window.pandoraRestoreSharedDiamonds(pandoraDiamonds) : null;
                if(!_pandoraResult || !_pandoraResult.ok){
                    for(let i = before.length - 1; i >= 0; i--){
                        if(before[i].raw == null) _lzRemoveStored(before[i].key);
                        else _lzSetStoredRaw(before[i].key, before[i].raw);
                    }
                    alert('匯入失敗：龍之鑽石資料無法安全還原，角色、倉庫與寵物資料已回復匯入前狀態。');
                    return;
                }
            }
            if(restoreClan){
                let _clanResult = (typeof window.clanRestoreSharedState === 'function') ? window.clanRestoreSharedState(clanState) : null;
                if(!_clanResult || !_clanResult.ok){
                    for(let i = before.length - 1; i >= 0; i--){
                        if(before[i].raw == null) _lzRemoveStored(before[i].key);
                        else _lzSetStoredRaw(before[i].key, before[i].raw);
                    }
                    if(restorePandoraDiamonds && Number.isFinite(beforePandoraDiamonds) && typeof window.pandoraRestoreSharedDiamonds === 'function') window.pandoraRestoreSharedDiamonds(beforePandoraDiamonds);
                    if(beforeClanState && typeof window.clanRestoreSharedState === 'function') window.clanRestoreSharedState(beforeClanState);
                    alert('匯入失敗：血盟資料無法安全還原，角色、倉庫、寵物與龍之鑽石資料已嘗試回復匯入前狀態。');
                    return;
                }
            }
            if(restoreWh){
                try { if(typeof _whLoadUids !== 'undefined') _whLoadUids = null; if(typeof _whLoadOk !== 'undefined') _whLoadOk = true; } catch(e){}
            }
            if(restorePets){
                try {
                    if(typeof _petRoster !== 'undefined') _petRoster = [];
                    if(typeof _petRosterKey !== 'undefined') _petRosterKey = null;
                    if(typeof _petRosterDirty !== 'undefined') _petRosterDirty = false;
                    if(typeof _petReleasedUids !== 'undefined') _petReleasedUids = {};
                } catch(e){}
            }
            renderLoadSelect();   
            let ns = slotSummary(n);
            alert(`已匯入到存檔 ${n}：${ns ? (ns.cls + ' Lv.' + ns.lv + '　' + ns.name) : '完成'}。${whMsg}${petMsg}${pandoraMsg}${clanMsg}`);
        };
        reader.readAsText(file);
    };
    input.click();
}





const CREATION_CLASS_ANIM_FRAMES = {
    prince: [714, 798], princess: [629, 710],
    m_knight: [378, 448], f_knight: [315, 374],
    m_mage: [531, 625], f_mage: [452, 527],
    m_elf: [245, 311], f_elf: [166, 241],
    m_dark: [90, 162], f_dark: [25, 86],
    m_illusionist: [968, 1036], f_illusionist: [1039, 1125],
    m_Dknight: [841, 905], f_Dknight: [908, 965],
    m_warrior: [1992, 2076], f_warrior: [1908, 1991]
};
const LOAD_NONE_ANIM_FRAMES = [1, 24];
const LOAD_AVATAR_TO_START_KEY = {
    '王子': 'prince', '公主': 'princess',
    '男騎士': 'm_knight', '女騎士': 'f_knight',
    '男法師': 'm_mage', '女法師': 'f_mage',
    '男妖精': 'm_elf', '女妖精': 'f_elf',
    '男黑暗妖精': 'm_dark', '女黑暗妖精': 'f_dark',
    '男幻術士': 'm_illusionist', '女幻術士': 'f_illusionist',
    '男龍騎士': 'm_Dknight', '女龍騎士': 'f_Dknight',
    '男戰士': 'm_warrior', '女戰士': 'f_warrior'
};
const LOAD_CLASS_TO_START_KEY = {
    royal: 'prince', knight: 'm_knight', mage: 'm_mage', elf: 'm_elf',
    dark: 'm_dark', illusion: 'm_illusionist', dragon: 'm_Dknight', warrior: 'm_warrior'
};
let _loadSelectedSlot = 1;
let _loadPage = 0;
let _loadSlotMeta = {};   
let _loadAnimState = { key: null, frame: 0, noneFrame: LOAD_NONE_ANIM_FRAMES[0], lastAt: 0, stepMs: 92 };
let _loadLastClickSlot = 0;
let _loadLastClickAt = 0;
function loadEsc(v){
    return String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
function loadStartKeyFromSummary(sum){
    if(!sum) return 'none';
    if(sum.avatar && LOAD_AVATAR_TO_START_KEY[sum.avatar]) return LOAD_AVATAR_TO_START_KEY[sum.avatar];
    return LOAD_CLASS_TO_START_KEY[sum.rawCls] || LOAD_CLASS_TO_START_KEY[sum.cls] || 'prince';
}
function loadFrameSrc(key, frame){
    if(key === 'none') return `assets/start/none/${frame}.webp`;
    return `assets/start/${key}/${frame}.webp`;
}
function loadFirstFrame(key){
    if(key === 'none') return LOAD_NONE_ANIM_FRAMES[0];
    const range = CREATION_CLASS_ANIM_FRAMES[key] || CREATION_CLASS_ANIM_FRAMES.prince;
    return range[0];
}
function openLoadSelect(){
    const main = document.getElementById('main-menu');
    const create = document.getElementById('creation-panel');
    const load = document.getElementById('load-select-panel');
    if(main) main.classList.add('hidden');
    if(create) create.classList.add('hidden');
    if(load) load.classList.remove('hidden');
    _loadLastClickSlot = 0; _loadLastClickAt = 0;
    _loadPage = 0;
    _loadSelectedSlot = [1,2,3,4].find(n => !!slotSummary(n)) || 1;
    renderLoadSelect();
}
function loadSetPage(page){
    _loadLastClickSlot = 0; _loadLastClickAt = 0;
    _loadPage = page === 2 ? 1 : 0;
    const start = _loadPage * 4 + 1;
    const slots = [start, start + 1, start + 2, start + 3];
    _loadSelectedSlot = slots.find(n => !!slotSummary(n)) || start;
    renderLoadSelect();
}
function loadBackToMenu(){
    const load = document.getElementById('load-select-panel');
    const main = document.getElementById('main-menu');
    _loadLastClickSlot = 0; _loadLastClickAt = 0;
    if(load) load.classList.add('hidden');
    if(main) main.classList.remove('hidden');
}

function returnToCharacterSelect(){
    if(typeof player === 'undefined' || !player || !player.cls) return false;
    _flushSaveNow();   

    if(typeof stopGameTimers === 'function') stopGameTimers();
    if(typeof state !== 'undefined' && state) state.running = false;
    try { _roleSessionForget(); } catch(e) {}
    try { if(typeof _vfxClearAll === 'function') _vfxClearAll(); } catch(e) {}

    const game = document.getElementById('game-screen');
    const creationScreen = document.getElementById('creation-screen');
    const main = document.getElementById('main-menu');
    const creation = document.getElementById('creation-panel');
    const load = document.getElementById('load-select-panel');
    if(game) game.classList.add('hidden');
    if(creationScreen) creationScreen.classList.remove('hidden');
    if(main) main.classList.add('hidden');
    if(creation) creation.classList.add('hidden');
    if(load) load.classList.remove('hidden');
    document.body.classList.remove('game-bg-dim', 'sherine-world', 'sherine-mad');

    _loadLastClickSlot = 0;
    _loadLastClickAt = 0;
    _loadPage = currentSlot > 4 ? 1 : 0;
    _loadSelectedSlot = currentSlot;
    renderLoadSelect();
    try { if(typeof _bgmTick === 'function') { _bgmScene = null; _bgmTick(); } } catch(e) {}
    return true;
}
function renderLoadSelect(){
    const grid = document.getElementById('load-slot-grid');
    if(!grid) return;
    let html = '';
    const start = _loadPage * 4 + 1;
    for(let n = start; n <= start + 3; n++){
        const sum = slotSummary(n);
        const key = loadStartKeyFromSummary(sum);
        const selected = n === _loadSelectedSlot;
        const empty = !sum;
        const frame = loadFirstFrame(key);
        _loadSlotMeta[n] = _slotBadgeMeta(n, sum);
        const title = sum ? `角色 ${n} ${sum.cls} Lv.${sum.lv}` : `角色 ${n} 空`;
        html += `<button type="button" onclick="loadSelectSlot(${n})" data-slot="${n}" data-key="${key}" class="load-slot-card ${selected ? 'selected' : ''} ${empty ? 'empty' : 'filled'}" title="${loadEsc(title)}">`
            + `<img src="${loadFrameSrc(key, frame)}" alt="${loadEsc(title)}" draggable="false">`
            + _slotBadgeHtml(_slotPartyStatusNow(_loadSlotMeta[n]))
            + `</button>`;
    }
    grid.innerHTML = html;
    const selectedSum = slotSummary(_loadSelectedSlot);
    const selectedKey = loadStartKeyFromSummary(selectedSum);
    _loadAnimState.key = selectedKey;
    _loadAnimState.frame = loadFirstFrame(selectedKey);
    _loadAnimState.lastAt = 0;
    const page1 = document.getElementById('load-page-1');
    const page2 = document.getElementById('load-page-2');
    if(page1) page1.classList.toggle('active', _loadPage === 0);
    if(page2) page2.classList.toggle('active', _loadPage === 1);
    updateLoadInfo();
}
function updateLoadInfo(){
    const sum = slotSummary(_loadSelectedSlot);
    const set = (id, text) => { const el = document.getElementById(id); if(el) el.innerText = text; };
    const base = (sum && sum.base) || {};
    const empty = !sum;
    set('load-info-name', empty ? '' : (sum.name || '未命名'));
    set('load-info-pledge', empty ? '' : ({ tros:'特羅斯', esti:'依詩蒂' }[sum.pledge] || sum.pledge || '-'));
    set('load-info-class', empty ? '' : sum.cls);
    set('load-info-alignment', empty ? '' : (sum.classic ? '經典' : '一般'));
    set('load-info-hp', empty ? '' : `${Math.floor(sum.hp || 0)} / ${Math.floor(sum.mhp || 0)}`);
    set('load-info-mp', empty ? '' : `${Math.floor(sum.mp || 0)} / ${Math.floor(sum.mmp || 0)}`);
    set('load-info-ac', empty ? '' : (sum.ac === '' ? '-' : sum.ac));
    set('load-info-lv', empty ? '' : sum.lv);
    set('load-info-str', empty ? '' : (base.str || ''));
    set('load-info-dex', empty ? '' : (base.dex || ''));
    set('load-info-con', empty ? '' : (base.con || ''));
    set('load-info-wis', empty ? '' : (base.wis || ''));
    set('load-info-cha', empty ? '' : (base.cha || ''));
    set('load-info-int', empty ? '' : (base.int || ''));
    const create = document.getElementById('load-btn-create');
    const importBtn = document.getElementById('load-btn-import');
    const enter = document.getElementById('load-btn-enter');
    const exportBtn = document.getElementById('load-btn-export');
    const del = document.getElementById('load-btn-delete');
    if(create) create.classList.toggle('hidden', !empty);
    if(importBtn) importBtn.classList.toggle('hidden', !empty);
    if(enter) enter.classList.toggle('hidden', empty);
    if(exportBtn) exportBtn.classList.toggle('hidden', empty);
    if(del) del.classList.toggle('hidden', empty);
}
function loadSelectSlot(n){
    const sum = slotSummary(n);
    const now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    const doubleClick = !!sum && _loadLastClickSlot === n && now - _loadLastClickAt <= 500;
    _loadLastClickSlot = doubleClick ? 0 : n;
    _loadLastClickAt = doubleClick ? 0 : now;
    _loadSelectedSlot = n;
    if(doubleClick){ loadEnterSelected(); return; }
    if(document.querySelector(`.load-slot-card.selected[data-slot="${n}"]`)){
        updateLoadInfo();
        return;
    }
    renderLoadSelect();
}
function loadCreateSelected(){
    const sum = slotSummary(_loadSelectedSlot);
    if(sum){ alert(`存檔 ${_loadSelectedSlot} 已有角色，請先刪除角色後再創建新角色。`); return; }
    currentSlot = _loadSelectedSlot;
    const load = document.getElementById('load-select-panel');
    if(load) load.classList.add('hidden');
    showCreation();
}
function loadEnterSelected(){
    const sum = slotSummary(_loadSelectedSlot);
    if(!sum) return;
    _loadLastClickSlot = 0; _loadLastClickAt = 0;
    currentSlot = _loadSelectedSlot;
    loadGame();
}
function loadImportSelected(){ importSave(_loadSelectedSlot); }
function loadExportSelected(){ exportSave(_loadSelectedSlot); }
async function loadDeleteSelected(){
    const slot = _loadSelectedSlot, sum = slotSummary(slot);
    if(!sum){ renderLoadSelect(); return; }
    const active = _roleOtherActiveSessions();
    if(active.length){
        const names = Array.from(new Set(active.map(s => s.name || ('存檔 ' + s.slot)))).join('、');
        alert(`偵測到其他角色仍在遊戲中${names ? `（${names}）` : ''}。\n\n為避免角色、寵物與傭兵資料錯亂，請先關閉其他遊戲分頁，等待約 8 秒後再刪除。`);
        return;
    }
    const expected = sum.name || '未命名';
    const typed = prompt(`即將刪除存檔 ${slot}：${sum.cls} Lv.${sum.lv} ${expected}\n\n刪除後才能在此欄位創建新角色或匯入進度。\n請輸入角色名稱「${expected}」確認刪除：`, '');
    if(typed === null) return;
    if(typed.trim() !== expected){ alert('角色名稱不正確，已取消刪除。'); return; }
    if(_roleOtherActiveSessions().length){ alert('刪除期間偵測到其他遊戲分頁，已取消刪除。請先關閉其他角色後再試。'); return; }
    const oldPlayer = _roleReadSavePlayer(slot), fp = _roleFingerprint(oldPlayer);
    
    let _clanWarn = '';
    try { if(typeof clanIsLeaderRole === 'function' && clanIsLeaderRole(oldPlayer)) _clanWarn = '\n\n此角色是血盟盟主：刪除後血盟會保留（血盟不會解散），盟主空缺，其他王族可以到血盟分頁接任。'; } catch(e){}
    if(!confirm(`確定永久刪除「${expected}」嗎？\n角色存檔與角色專屬傭兵資料將刪除；共享倉庫、圖鑑與寵物名冊會保留。${_clanWarn}`)) return;
    if (!_FS) {
        const beforeDelete = localStorage.getItem('lineage_idle_save_' + slot);
        try {
            if (!window.LineageIntegrity) throw Error('保護帳本尚未載入');
            await window.LineageIntegrity.observe();
            if (_roleOtherActiveSessions().length || localStorage.getItem('lineage_idle_save_' + slot) !== beforeDelete) throw Error('刪除期間資料已變更，請重新操作');
        } catch(e) { alert('刪除已停止：' + e.message); return; }
    }
    
    
    
    if(fp && !_roleMarkDeleted(fp)){ alert('無法建立刪除保護，為避免舊分頁寫回角色，本次刪除已取消。'); return; }
    try { if(typeof petReleaseSlotAssignments === 'function') petReleaseSlotAssignments(slot); } catch(e){ console.warn('pet delete cleanup', e); }
    try { if(typeof mercLedgerPurgeSlot === 'function') mercLedgerPurgeSlot(slot); } catch(e){ console.warn('merc delete cleanup', e); }
    try { if(typeof antharasForgetRoleClear === 'function') antharasForgetRoleClear(oldPlayer, slot); } catch(e){ console.warn('antharas clear cleanup', e); }
    _lsRemove('lineage_idle_save_' + slot);
    _lsRemove('lineage_idle_save_' + slot + '_bak');
    if(_lsGet('lineage_idle_save_' + slot)){ alert('角色存檔刪除失敗，請重新整理後再試。'); return; }
    try { if(typeof clanOnRoleDeleted === 'function') clanOnRoleDeleted(oldPlayer); } catch(e){ console.warn('clan delete cleanup', e); }
    renderLoadSelect();
    alert(`角色「${expected}」已刪除。現在可以在此欄位創建新角色或匯入進度。`);
}
(function animateLoadSelectPreview(){
    function tick(now){
        const panel = document.getElementById('load-select-panel');
        if(panel && !panel.classList.contains('hidden') && now - _loadAnimState.lastAt >= _loadAnimState.stepMs){
            _loadAnimState.noneFrame = _loadAnimState.noneFrame >= LOAD_NONE_ANIM_FRAMES[1] ? LOAD_NONE_ANIM_FRAMES[0] : _loadAnimState.noneFrame + 1;
            document.querySelectorAll('.load-slot-card.empty img').forEach(img => { img.src = loadFrameSrc('none', _loadAnimState.noneFrame); });
            const selected = document.querySelector('.load-slot-card.selected.filled');
            if(selected){
                const key = selected.dataset.key || 'prince';
                const range = CREATION_CLASS_ANIM_FRAMES[key] || CREATION_CLASS_ANIM_FRAMES.prince;
                if(_loadAnimState.key !== key){
                    _loadAnimState.key = key;
                    _loadAnimState.frame = range[0];
                } else {
                    _loadAnimState.frame = _loadAnimState.frame >= range[1] ? range[0] : _loadAnimState.frame + 1;
                }
                const img = selected.querySelector('img');
                if(img) img.src = loadFrameSrc(key, _loadAnimState.frame);
            }
            _loadAnimState.lastAt = now;
        }
        (window.__afkIdleRaf || requestAnimationFrame)(tick);    
    }
    requestAnimationFrame(tick);
})();
let creationClassAnim = { key: 'prince', frame: 714, first: 714, last: 798, lastAt: 0, stepMs: 82, static: false };
function creationAnimKey(c){ if(!c || c === 'none') return 'none'; return c === 'm_royal' ? 'prince' : (c === 'f_royal' ? 'princess' : c); }
const CREATION_CLASS_BASE_TO_RAW = {
    royal: { m: 'm_royal', f: 'f_royal' }, knight: { m: 'm_knight', f: 'f_knight' },
    mage: { m: 'm_mage', f: 'f_mage' }, elf: { m: 'm_elf', f: 'f_elf' },
    dark: { m: 'm_dark', f: 'f_dark' }, illusionist: { m: 'm_illusionist', f: 'f_illusionist' },
    Dknight: { m: 'm_Dknight', f: 'f_Dknight' }, warrior: { m: 'm_warrior', f: 'f_warrior' }
};
let creationSelectedClassBase = null;
let creationSelectedGender = 'm';

function creationAwakenOf(raw){
    const m = /^aw_([a-z]+)_[mf]$/.exec(raw || '');
    return m && window.__afkAwaken ? window.__afkAwaken.CLS[m[1]] : null;
}
function creationClassBaseFromRaw(raw){
    if(!raw) return null;
    if(raw.startsWith('aw_')) return raw.slice(0, -2);
    if(raw.includes('royal')) return 'royal';
    if(raw.includes('Dknight')) return 'Dknight';
    if(raw.includes('illusionist')) return 'illusionist';
    if(raw.includes('dark')) return 'dark';
    if(raw.includes('knight')) return 'knight';
    if(raw.includes('mage')) return 'mage';
    if(raw.includes('elf')) return 'elf';
    if(raw.includes('warrior')) return 'warrior';
    return null;
}
function rawClassFromBaseAndGender(base, gender){
    if(base && base.startsWith('aw_')) return base + '_' + (gender === 'f' ? 'f' : 'm');
    const pair = CREATION_CLASS_BASE_TO_RAW[base] || CREATION_CLASS_BASE_TO_RAW.royal;
    return pair[gender] || pair.m;
}
function selectClassBase(base){
    creationSelectedClassBase = base;
    selectClass(rawClassFromBaseAndGender(creationSelectedClassBase, creationSelectedGender));
}
function selectGender(gender){
    creationSelectedGender = gender === 'f' ? 'f' : 'm';
    document.querySelectorAll('.creation-gender-btn').forEach(btn => btn.classList.remove('active'));
    const genderBtn = document.getElementById('btn-gender-' + creationSelectedGender);
    if(genderBtn) genderBtn.classList.add('active');
    if(creationSelectedClassBase) selectClass(rawClassFromBaseAndGender(creationSelectedClassBase, creationSelectedGender));
}
function updateCreationChoiceButtons(raw){
    creationSelectedClassBase = creationClassBaseFromRaw(raw);
    creationSelectedGender = /^f_|_f$/.test(raw) ? 'f' : 'm';
    document.querySelectorAll('.creation-class-btn,.creation-gender-btn').forEach(btn => btn.classList.remove('active'));
    const classBtn = document.getElementById('btn-class-base-' + creationSelectedClassBase);
    const genderBtn = document.getElementById('btn-gender-' + creationSelectedGender);
    if(classBtn) classBtn.classList.add('active');
    if(genderBtn) genderBtn.classList.add('active');
}
function resetCreationSelection(){
    creationSelectedClassBase = null;
    creationSelectedGender = 'm';
    curCreate.rawCls = null;
    curCreate.cls = null;
    curCreate.str = 0; curCreate.dex = 0; curCreate.con = 0; curCreate.int = 0; curCreate.wis = 0; curCreate.cha = 0;
    document.querySelectorAll('.creation-class-btn,.creation-gender-btn').forEach(btn => btn.classList.remove('active'));
    const titleEl = document.getElementById('creation-class-title');
    if(titleEl) titleEl.innerText = '選擇職業';
    const descEl = document.getElementById('class-desc');
    if(descEl) descEl.innerText = '';
    setCreationClassAnimation('none');
    updateCreateUI();
}
function setCreationClassAnimation(c){
    const key = creationAnimKey(c);
    if(key === 'none'){
        if(typeof stopCreationFrameSfx === 'function') stopCreationFrameSfx();
        creationClassAnim = { key: 'none', frame: 0, first: 0, last: 0, lastAt: 0, stepMs: 82, static: true };
        const img = document.getElementById('class-preview-img');
        if(img){
            img.src = 'assets/start/0.webp';
            img.style.display = 'block';
        }
        return;
    }
    const range = CREATION_CLASS_ANIM_FRAMES[key] || CREATION_CLASS_ANIM_FRAMES.prince;
    creationClassAnim = { key, frame: range[0], first: range[0], last: range[1], lastAt: 0, stepMs: 82, static: false };
    const img = document.getElementById('class-preview-img');
    if(img){
        img.src = `assets/start/${key}/${range[0]}.webp`;
        img.style.display = 'block';
    }
    if(typeof playCreationFrameSfx === 'function') playCreationFrameSfx(key, range[0]);
    for(let n = range[0]; n <= Math.min(range[1], range[0] + 10); n++){
        const pre = new Image(); pre.src = `assets/start/${key}/${n}.webp`;
    }
}
(function animateCreationClassPreview(){
    function tick(now){
        const panel = document.getElementById('creation-panel');
        const img = document.getElementById('class-preview-img');
        const gs = document.getElementById('game-screen');   
        if(panel && img && !panel.classList.contains('hidden') && (!gs || gs.classList.contains('hidden')) && !creationClassAnim.static && now - creationClassAnim.lastAt >= creationClassAnim.stepMs){
            creationClassAnim.frame = creationClassAnim.frame >= creationClassAnim.last ? creationClassAnim.first : creationClassAnim.frame + 1;
            img.src = `assets/start/${creationClassAnim.key}/${creationClassAnim.frame}.webp`;
            if(creationClassAnim.frame === creationClassAnim.first && typeof playCreationFrameSfx === 'function') playCreationFrameSfx(creationClassAnim.key, creationClassAnim.frame);
            creationClassAnim.lastAt = now;
        }
        (window.__afkIdleRaf || requestAnimationFrame)(tick);    
    }
    requestAnimationFrame(tick);
})();
function showCreation() {
    document.getElementById('creation-screen').scrollTop = 0;   
    const main = document.getElementById('main-menu');
    const creation = document.getElementById('creation-panel');
    const load = document.getElementById('load-select-panel');
    if(main) main.classList.add('hidden');
    if(load) load.classList.add('hidden');
    if(creation) creation.classList.remove('hidden');
    document.getElementById('creation-name').value = '';
    document.getElementById('creation-awaken-list').hidden = !window.__afkAwaken;   
    const classicToggle = document.getElementById('create-classic-toggle');
    if(classicToggle) classicToggle.checked = false;   

    creationSelectedClassBase = 'royal';
    creationSelectedGender = 'm';
    selectClass('m_royal');
}

function backToMenu() {
    const main = document.getElementById('main-menu');
    const creation = document.getElementById('creation-panel');
    const load = document.getElementById('load-select-panel');
    if(typeof stopCreationFrameSfx === 'function') stopCreationFrameSfx();
    if(creation) creation.classList.add('hidden');
    if(load){
        if(main) main.classList.add('hidden');
        load.classList.remove('hidden');
        renderLoadSelect();
    } else {
        if(main) main.classList.remove('hidden');
    }
}

function selectClass(c) {
    curCreate.rawCls = c; 
    
    updateCreationChoiceButtons(c);

    setCreationClassAnimation(c);

    
    const awk = creationAwakenOf(c);
    if(awk) curCreate.cls = c.slice(3, -2);
    else if(c.includes('royal')) curCreate.cls = 'royal';   
    else if(c.includes('Dknight')) curCreate.cls = 'dragon';
    else if(c.includes('illusionist')) curCreate.cls = 'illusion';
    else if(c.includes('dark')) curCreate.cls = 'dark';
    else if(c.includes('knight')) curCreate.cls = 'knight';
    else if(c.includes('mage')) curCreate.cls = 'mage';
    else if(c.includes('elf')) curCreate.cls = 'elf';
    else if(c.includes('warrior')) curCreate.cls = 'warrior';   

    const titleEl = document.getElementById('creation-class-title');
    if(titleEl){
        const titleMap = { royal:'王族', knight:'騎士', mage:'法師', elf:'妖精', dark:'黑暗妖精', illusion:'幻術士', dragon:'龍騎士', warrior:'戰士' };
        titleEl.innerText = awk ? awk.n : titleMap[curCreate.cls] || '角色介紹';
    }
    
    const classDescMap = {
        royal: "召集成員克服險惡的苦難與逆境\n只為了建立自己國家的遠大夢想\n就能夠犧牲所有的一切，那麼你就\n具備了王族最重要的「心」。\n\n『王族』是個非常特別的職業\n在天堂世界中只有\n『王族』才能創造血盟。\n雖然王族在戰鬥的時候\n沒有任何一個職業的優點\n但是如果想在天堂世界裡\n實現自己遠大的夢想，\n那麼唯有王族才能滿足你的夢想。\n王族必須聚集擁有相同夢想的成員\n並建立屬於自己的城堡。",
        knight: "沒有什麼特別突出的才能\n只有默默地不間斷地修練，\n奮勇地擋在前端面對危險，\n就像主角一樣。\n\n騎士剛開始是以「自由騎士」\n的身份出發，並自由地到各地旅遊\n與冒險。但是騎士是個最重視\n自己要服從的王族與組織血盟\n並為他們奉獻、\n團體生活時騎士能夠表現出\n他的強大，並擁有堅忍的毅力。\n騎士是戰鬥最基本的職業，\n能夠使用多種武器與與盔甲等\n騎士強大的攻擊力及優越的防禦\n是其他職業無法比擬的\n尤其在近距離戰鬥時\n所表現出的強大戰鬥力。\n但是他們對於魔法的耐性不是很好，\n受到魔法的傷害比其他職業還高。",
        elf: "妖精擁有比人類更長的壽命\n與美麗的外貌，他們順應自然\n追求融合安定的生活\n並對所有的事情表現較為保守\n因此妖精不喜歡與人類接觸\n在『森林之母』的保護之下\n建立獨自的文化生活。\n\n妖精能夠使用的武器比騎士少\n但是他可以使用大部分的武器\n尤其可以使用遠距離攻擊的弓箭\n比其他武器擁有更多的優勢\n而且能夠使用法師的多種魔法\n可謂是個最均衡的職業。\n\n你想要以妖精的身份存活\n就必須取得妖森守護者\n『那魯帕』的協助，妖精所使用的\n物品都是透過她製造出來的。",
        mage: "將此世界的神秘現象體制地處理\n並在現實中完成這些事的人\n被人們尊稱為「賢者」\n他們利用「瑪那」的力量\n釋放出神般的偉大力量\n他們的力量甚至能夠導致世界\n的滅亡，在幻想的世界中最為突出\n成為他人最具威脅\n又最受尊崇的對象。\n\n法師優先於精神上的發展與學習\n並能使用多種魔法\n因此法師比其他職業在剛開始時\n看似非常地軟弱\n但是透過冒險逐漸成長後\n最後一定能受到所有人的肯定。\n法師在戰鬥時總是在後方\n給予成員多種的魔法協助。",
        dark: "黑暗妖精承襲妖精的敏銳與長壽\n卻選擇在陰影中磨練自己的道路。\n他們不以守護森林為使命，\n而是追求更快速、更致命的力量，\n在寂靜之中完成一次決定勝負的攻擊。\n\n黑暗妖精能夠使用匕首、雙刀、鋼爪\n與十字弓等武器，\n並以毒與閃避牽制敵人的行動。\n他們的防禦並不穩固，\n但是敏捷的身手與爆發性的殺傷力\n足以在短時間內扭轉戰局。\n\n你若想以黑暗妖精的身份生存，\n就必須習慣孤獨與危險，\n並相信藏在黑暗中的刀鋒。",
        illusion: "幻術士研究精神與幻象的力量，\n並將不可見的意志化為現實。\n他們不以強壯的肉體戰鬥，\n而是藉由奇古獸與神秘魔法\n動搖敵人的判斷，支援同伴的行動。\n\n幻術士能夠使用獨特的幻術，\n讓敵人在混亂中失去方向，\n也能以魔法強化自己與隊伍。\n在冒險剛開始時他們並不顯眼，\n但當知識與經驗累積之後，\n幻術士便能在戰場上展現\n任何人都難以忽視的影響力。\n\n若你選擇幻術士的道路，\n就必須學會看穿表象，\n並操縱他人看不見的真實。",
        dragon: "龍騎士繼承龍的血脈與戰鬥本能，\n他們相信真正的力量\n來自承受痛苦後仍向前踏出的意志。\n在戰場上，龍騎士總是以強韌的身體\n突破敵人的防線，\n並用龍之力量壓制對手。\n\n龍騎士能夠使用鎖鏈劍與龍魔法，\n以生命力換取強大的攻擊能力。\n他們的戰鬥方式比騎士更加猛烈，\n也比一般戰士更具危險性。\n只要掌握敵人的弱點，\n龍騎士便能在瞬間爆發出\n令人畏懼的破壞力。\n\n若你想成為龍騎士，\n就必須接受血脈的代價，\n並將痛楚化為勝利的力量。",
        warrior: "戰士是在無數戰場中成長的鬥士，\n他們沒有華麗的魔法，\n也不依靠血統或神秘力量，\n只憑強健的身體、沉重的武器\n以及永不退縮的意志生存。\n\n戰士能夠使用斧頭與鈍器，\n並以連續而沉重的攻擊壓迫敵人。\n他們在近距離戰鬥中擁有\n非常可靠的耐久力與破壞力，\n即使被包圍也能站在最前方\n為同伴開出前進的道路。\n\n想以戰士的身份冒險，\n就必須相信自己的雙手，\n並在每一次揮擊中證明力量。"
    };
    document.getElementById('class-desc').innerText = awk ? awk.create : classDescMap[curCreate.cls] || "";
    
    
    
    (function () {
        let _de = document.getElementById('class-desc'); if (!_de || !_de.clientHeight) return;
        _de.style.fontSize = ''; _de.style.lineHeight = '';
        let _fs = parseFloat(getComputedStyle(_de).fontSize) || 15;
        while (_fs > 11 && _de.scrollHeight > _de.clientHeight + 1) { _fs -= 0.5; _de.style.fontSize = _fs + 'px'; }
        let _lh = 1.5;
        while (_lh > 1.2 && _de.scrollHeight > _de.clientHeight + 1) { _lh -= 0.05; _de.style.lineHeight = _lh.toFixed(2); }
    })();

    curCreate.str = 0; curCreate.dex = 0; curCreate.con = 0; curCreate.int = 0; curCreate.wis = 0; curCreate.cha = 0;
    if(awk) curCreate[awk.start.put] = awk.start.pts;   
    updateCreateUI();
    if(typeof _bgmTick === 'function') _bgmTick();
}

function adjStat(s, v) {
    if(!curCreate.cls || !createBase[curCreate.cls] || creationAwakenOf(curCreate.rawCls)) return;
    let b = createBase[curCreate.cls];
    let spent = curCreate.str + curCreate.dex + curCreate.con + curCreate.int + curCreate.wis + curCreate.cha;
    let left = b.pts - spent;
    let capN = 20;   
    if (v > 0 && left > 0 && (b[s] + curCreate[s]) < capN) curCreate[s]++;
    else if (v < 0 && curCreate[s] > 0) curCreate[s]--;
    updateCreateUI();
}

function cleanRoleName(value) {
    return value.replace(/[<>&"']/g, '').trim();
}

function readCreationName() {
    const input = document.getElementById('creation-name');
    const name = cleanRoleName(input.value);
    const message = !name ? '請輸入角色名稱' : name.length > 12 ? '角色名稱最多 12 個字' : '';
    input.setCustomValidity(message);
    document.getElementById('creation-name-hint').textContent = message;
    return message ? '' : name;
}

function updateCreateUI() {
    const name = readCreationName();
    if(!curCreate.cls || !createBase[curCreate.cls]){
        ['str','dex','con','int','wis','cha'].forEach(s => {
            let el = document.getElementById(`c-${s}`);
            if(el) el.innerText = '';
        });
        document.getElementById('creation-pts').innerText = '';
        document.getElementById('btn-start').disabled = true;
        return;
    }
    let b = createBase[curCreate.cls];
    ['str','dex','con','int','wis','cha'].forEach(s => document.getElementById(`c-${s}`).innerText = b[s] + curCreate[s]);
    let left = b.pts - (curCreate.str + curCreate.dex + curCreate.con + curCreate.int + curCreate.wis + curCreate.cha);
    document.getElementById('creation-pts').innerText = left;
    document.getElementById('btn-start').disabled = left > 0 || !name;
}

function onToggleClassic(el) {
    if (!el.checked) return;   
    let ok = confirm('⚔ 經典模式（硬核挑戰）\n\n開啟後，此角色將「永久」套用下列規則，建立後無法關閉：\n\n‧ 死亡 → 損失該等級 5% 最大經驗（不會降等）\n‧ 無法進行職業精通\n‧ 無法進入「席琳的世界」\n\n確定要以「經典模式」創建此角色嗎？');   
    if (!ok) { el.checked = false; return; }
}
function startGame() {
    if(!curCreate.cls || !curCreate.rawCls) return;
    const name = readCreationName();
    if (!name) {
        document.getElementById('creation-name').focus();
        return;
    }
    if(slotSummary(currentSlot)){
        alert(`存檔 ${currentSlot} 已有角色，無法直接覆蓋。請返回角色選擇畫面並先刪除原角色。`);
        backToMenu();
        return;
    }
    
    
    
    
    _uiConfigReady = false;   
    try { if (typeof _petRosterDirty !== 'undefined' && _petRosterDirty && player && player.cls && typeof petRosterSave === 'function') petRosterSave(); } catch (e) {}   
    try { if (typeof _petRosterKey !== 'undefined') _petRosterKey = null; } catch (e) {}   
    if (typeof freshPlayerState === 'function') player = freshPlayerState();
    player.giranCombatMode = 'manual';
    if (typeof freshMapState === 'function') mapState = freshMapState();
    if(typeof stopCreationFrameSfx === 'function') stopCreationFrameSfx();
    
    
    { let _cp = document.getElementById('creation-panel'); if(_cp) _cp.classList.add('hidden'); }
    creationClassAnim.static = true;   
    document.getElementById('creation-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    document.body.classList.add('game-bg-dim');   
    if (typeof mercLedgerPurgeSlot === 'function') { try { mercLedgerPurgeSlot(currentSlot); } catch (e) {} }   
    if (typeof petReleaseSlotAssignments === 'function') { try { petReleaseSlotAssignments(currentSlot); } catch (e) { console.warn('pet slot ownership cleanup', e); } }   
    
    const avatarMap = {
        'm_royal': '王子', 'f_royal': '公主',
        'm_knight': '男騎士', 'f_knight': '女騎士',
        'm_mage': '男法師', 'f_mage': '女法師',
        'm_elf': '男妖精', 'f_elf': '女妖精',
        'm_dark': '男黑暗妖精', 'f_dark': '女黑暗妖精',
        'm_illusionist': '男幻術士', 'f_illusionist': '女幻術士',
        'm_Dknight': '男龍騎士', 'f_Dknight': '女龍騎士',
        'm_warrior': '男戰士', 'f_warrior': '女戰士'
    };
    player.avatar = avatarMap[curCreate.rawCls] || '男騎士';
    player.cls = curCreate.cls;
    const awk = creationAwakenOf(curCreate.rawCls), kit = awk ? awk.base : player.cls;   
    if(awk){
        const f = curCreate.rawCls.endsWith('_f');
        player.avatar = awk.av[f ? 1 : 0];
        player.awkFrom = awk.base; player.awkAt = Date.now();
        player.awkAvatar = avatarMap[(f ? 'f_' : 'm_') + (awk.base === 'dragon' ? 'Dknight' : awk.base)];
    }
    player.bloodPledge = null;   
    player.classicMode = !!(document.getElementById('create-classic-toggle') && document.getElementById('create-classic-toggle').checked);   
    player.name = name;
    player.enSeed = 'es' + uid() + uid();   
    player._roleEpoch = _roleEpoch();        
    if (typeof clanSyncCurrentPlayer === 'function') clanSyncCurrentPlayer();   
    player.expMigV = 3;   

    let b = createBase[curCreate.cls];
    player.base = { str: b.str+curCreate.str, dex: b.dex+curCreate.dex, con: b.con+curCreate.con, int: b.int+curCreate.int, wis: b.wis+curCreate.wis, cha: b.cha+curCreate.cha };
    player.lv = 1; player.exp = 0; player.gold = 1000;
    player.inv = []; player.eq = { wpn: null, helm: null, armor: null, shield: null, cloak: null, tshirt: null, gloves: null, boots: null, ring1: null, ring2: null, ring3: null, ring4: null, amulet: null, ear1: null, ear2: null, belt: null, rem_claw: null, rem_eye: null, rem_blood: null, rem_flesh: null, rem_heart: null, rem_bone: null, rem_fang: null, rem_scale: null }; player.junkPrefs = {};   
    player.skills = [];
    player.summon = null; player.charmed = null; player.manualCd = {}; player.hots = {}; player.elfEle = null; player.buffs = { haste: 0, brave: 0, blue: 0, cautious: 0, elfcookie: 0, poly: 0, shield: 0 };   
    
    resetConfigDomToDefaults();   
    ['set-haste', 'set-brave', 'set-blue', 'set-cautious', 'set-poly', 'set-auto-buy-pot', 'set-auto-buy-arrow'].forEach(id => {
        let el = document.getElementById(id);
        if(el) el.checked = false;   
    });
    { let _abp = document.getElementById('set-auto-buy-pot'); if (_abp) _abp.checked = true; }   

    
    if (kit === 'elf') {
        gainItem('wpn_shortbow', 1, true, true);  
        gainItem('arm_74', 1, true, true);        
        gainItem('wpn_5', 1000, true, true);      
        gainItem('wpn_11', 1, true, true);        
        gainItem('potion_heal', 100, true, true); 
    } else if (kit === 'dark') {
        gainItem('wpn_11', 1, true, true);        
        gainItem('amr_jacket', 1, true, true);    
        gainItem('potion_heal', 100, true, true); 
    } else if (kit === 'illusion') {
        gainItem('wpn_10', 1, true, true);        
        gainItem('amr_jacket', 1, true, true);    
        gainItem('potion_heal', 100, true, true); 
    } else if (kit === 'dragon') {
        gainItem('wpn_10', 1, true, true);        
        gainItem('amr_jacket', 1, true, true);    
        gainItem('potion_heal', 100, true, true); 
    } else if (kit === 'warrior') {
        gainItem('wpn_1', 1, true, true);         
        gainItem('amr_jacket', 1, true, true);    
        gainItem('potion_heal', 100, true, true); 
    } else if (kit === 'royal') {
        gainItem('wpn_11', 1, true, true);        
        gainItem('amr_jacket', 1, true, true);    
        gainItem('potion_heal', 100, true, true); 
    } else {
        gainItem('wpn_11', 1, true, true);        
        gainItem('amr_jacket', 1, true, true);    
        gainItem('potion_heal', 100, true, true); 
        if(player.cls === 'mage') {
            gainItem('bk_lightarrow', 1, true, true); 
        }
    }
    if (typeof loadSharedCollections === 'function') loadSharedCollections();   
    if (typeof ensureCardBook === 'function') ensureCardBook();   
    if (typeof ensureEquipBook === 'function') ensureEquipBook();   
    if (typeof ensureMiscDex === 'function') ensureMiscDex();   
    if (typeof ensureRelicDex === 'function') ensureRelicDex();   

    calcStats();
    player.hp = player.mhp; player.mp = player.mmp;
    
    
    if (kit === 'elf') {
        equipItem(player.inv.find(i=>i.id==='wpn_shortbow'));
        equipItem(player.inv.find(i=>i.id==='arm_74'));
    } else if (kit === 'dark') {
        equipItem(player.inv.find(i=>i.id==='wpn_11'));        
        equipItem(player.inv.find(i=>i.id==='amr_jacket'));
    } else if (kit === 'illusion') {
        equipItem(player.inv.find(i=>i.id==='wpn_10'));        
        equipItem(player.inv.find(i=>i.id==='amr_jacket'));
    } else if (kit === 'dragon') {
        equipItem(player.inv.find(i=>i.id==='wpn_10'));        
        equipItem(player.inv.find(i=>i.id==='amr_jacket'));
    } else if (kit === 'warrior') {
        equipItem(player.inv.find(i=>i.id==='wpn_1'));         
        equipItem(player.inv.find(i=>i.id==='amr_jacket'));
    } else if (kit === 'royal') {
        equipItem(player.inv.find(i=>i.id==='wpn_11'));        
        equipItem(player.inv.find(i=>i.id==='amr_jacket'));
    } else {
        equipItem(player.inv.find(i=>i.id==='wpn_11'));        
        equipItem(player.inv.find(i=>i.id==='amr_jacket'));
    }
    
    updateClassPotionRows();
    renderSkillSelects();
    
    
    let startMap = 'town_silver_knight';
    if (kit === 'mage') startMap = 'town_talking';
    else if (kit === 'elf') startMap = 'town_elf';
    else if (kit === 'dark') startMap = 'town_silent';
    else if (kit === 'illusion') startMap = 'town_hyperia';
    else if (kit === 'dragon') startMap = 'town_behemoth';
    else if (kit === 'warrior') startMap = 'town_heine';   
    else if (kit === 'royal') startMap = 'town_talking';   

    setMapSelectors(startMap);
    _uiConfigReady = true;   
    changeMap(true);

    state.running = true;
    _roleSessionHeartbeat();   
    state.ticks = 0;   
    applySherineTheme();   
    startGameTimers();
    logSys(`===== 歡迎來到天堂放置冒險 =====`);
    if (typeof applyGlobalAutoSellSettings === 'function') applyGlobalAutoSellSettings();   
    saveGame();   
}





const CONFIG_DOM_IDS = ['set-pot', 'set-hp-pot', 'set-auto-buy-pot', 'set-mp-atk', 'sel-atk-skill', 'set-mp-heal', 'sel-heal-skill',
    'set-hp-skill', 'set-hp-convert', 'sel-convert-skill', 'set-haste', 'set-brave', 'set-blue', 'set-cautious',
    'set-elfcookie', 'set-poly', 'set-magicbarrier', 'set-teleport', 'set-auto-buy-arrow'];
const CONFIG_DOM_DEFAULTS = (function () {
    let d = {};
    try { CONFIG_DOM_IDS.forEach(id => { let el = document.getElementById(id); if (el) d[id] = (el.type === 'checkbox') ? el.checked : el.value; }); } catch (e) {}
    return d;
})();
function resetConfigDomToDefaults() {
    CONFIG_DOM_IDS.forEach(id => {
        let el = document.getElementById(id);
        if (!el || CONFIG_DOM_DEFAULTS[id] === undefined) return;
        if (el.type === 'checkbox') el.checked = CONFIG_DOM_DEFAULTS[id]; else el.value = CONFIG_DOM_DEFAULTS[id];
    });
    
    let ps = document.getElementById('set-pot');
    if (ps) {
        ps.classList.remove('text-red-300', 'text-orange-300', 'text-white');
        ps.classList.add(ps.value === 'potion_heal' ? 'text-red-300' : (ps.value === 'potion_strong' ? 'text-orange-300' : 'text-white'));
    }
    
    try { document.querySelectorAll('#auto-buff-skills input[type="checkbox"]').forEach(c => { c.checked = false; }); } catch (e) {}
}
function updateClassPotionRows() {
    
    let braveRow = document.getElementById('ui-brave-row');
    let cautiousRow = document.getElementById('ui-cautious-row');
    let elfRow = document.getElementById('ui-elfcookie-row');
    if(braveRow) braveRow.classList.toggle('hidden', player.cls !== 'knight' && player.cls !== 'dragon' && player.cls !== 'warrior' && player.cls !== 'royal');
    if(cautiousRow) cautiousRow.classList.toggle('hidden', player.cls !== 'mage' && player.cls !== 'illusion');
    if(elfRow) elfRow.classList.toggle('hidden', player.cls !== 'elf');
}




let _uiConfigReady = false;
let _saveFailureNotified = false;
function normalizeFacingRefsForSave() {
    if(!player) return;
    if(player._faceTgt) {
        if(player._faceTgt.uid != null) player._faceTgtUid = player._faceTgt.uid;
        delete player._faceTgt;
    }
    (player.allies || []).forEach(a => {
        if(a && a._faceTgt) {
            if(a._faceTgt.uid != null) a._faceTgtUid = a._faceTgt.uid;
            delete a._faceTgt;
        }
    });
    ((mapState && mapState.mobs) || []).forEach(m => {
        if(!m || !m._faceTgt) return;
        if(m._faceTgt === player) m._facePartyKey = 'P';
        else if(m._faceTgt._slot != null) m._facePartyKey = 'A:' + String(m._faceTgt._slot);
        delete m._faceTgt;
    });
    if (typeof stripThreatForSave === 'function') stripThreatForSave();   
}
function saveStateJson() {
    normalizeFacingRefsForSave();
    
    
    
    
    let _sv2 = player.summonsV2;
    if (_sv2 && _sv2.length) player.summonsV2 = [];
    let _gv2 = player.guardsV2;   
    if (_gv2 && _gv2.length) player.guardsV2 = [];
    try { return JSON.stringify({ v: SAVE_VERSION, p: player, ms: mapState, ticks: state.ticks }); }
    finally { if (_sv2 && _sv2.length) player.summonsV2 = _sv2; if (_gv2 && _gv2.length) player.guardsV2 = _gv2; }
}





function _mercMonotonicExpGuard() {
    try {
        if (typeof mercRoleSafeAreaOnly !== 'function' || !mercRoleSafeAreaOnly()) return;   
        if (!player || !player.cls || typeof currentSlot === 'undefined' || currentSlot == null) return;
        let stored = _saveUnwrap(_lzGet('lineage_idle_save_' + currentSlot));
        if (stored.signed && !stored.ok) return;                                  
        let raw = stored.payload; if (!raw) return;
        let dp = JSON.parse(raw).p; if (!dp || dp.cls !== player.cls) return;      
        if (player.enSeed && dp.enSeed && player.enSeed !== dp.enSeed) return;     
        if ((Math.floor(dp.rebirth || 0)) !== (Math.floor(player.rebirth || 0))) return;    
        let dLv = Math.floor(dp.lv || 1), dExp = Math.floor(dp.exp || 0);
        let mLv = Math.floor(player.lv || 1), mExp = Math.floor(player.exp || 0);
        if (!((dLv > mLv) || (dLv === mLv && dExp > mExp))) return;                
        player.lv = dLv; player.exp = dExp;
        if (typeof dp.bonus === 'number') player.bonus = Math.max(Math.floor(player.bonus || 0), Math.floor(dp.bonus));   
        if (dLv !== mLv && typeof calcStats === 'function') { try { calcStats(); } catch (e) {} }   
        try { logSys(`<span class="text-emerald-300">受僱中偵測到存檔經驗較新（Lv.${dLv}），已保留較高進度、不以舊經驗覆蓋。</span>`); } catch (e) {}
    } catch (e) {}
}



let _nonFiniteNotified = false;
function _saveFixNonFinite() {
    try {
        if (!player || !player.cls) return 0;
        let bad = [];
        let scan = (o, path) => { if (!o || typeof o !== 'object') return; for (let k in o) { let v = o[k]; if (typeof v === 'number' && !isFinite(v)) bad.push([path, k]); } };
        scan(player, ''); ['base', 'alloc', 'panacea'].forEach(k => scan(player[k], k));
        if (!bad.length) return 0;
        let disk = _roleReadSavePlayer(currentSlot);
        if (disk && _roleFingerprint(disk) !== _roleFingerprint(player)) disk = null;
        let fixed = [];
        bad.forEach(([path, k]) => {
            let src = disk ? (path ? disk[path] : disk) : null, dv = src ? src[k] : undefined;
            let dst = path ? player[path] : player;
            if (typeof dv === 'number' && isFinite(dv)) { dst[k] = dv; fixed.push((path ? path + '.' : '') + k); }
        });
        try { console.warn('[saveGame] 壞數字', bad.map(b => (b[0] ? b[0] + '.' : '') + b[1]), '已用磁碟值補回', fixed); } catch (e) {}
        try { let L = JSON.parse(localStorage.getItem('fb5_save_nonfinite_v1') || '[]'); L.unshift({ t: Date.now(), slot: currentSlot, bad: bad.map(b => (b[0] ? b[0] + '.' : '') + b[1]).slice(0, 20), fixed: fixed.slice(0, 20) }); localStorage.setItem('fb5_save_nonfinite_v1', JSON.stringify(L.slice(0, 10))); } catch (e) {}
        if (fixed.length && !_nonFiniteNotified && typeof logSys === 'function') { _nonFiniteNotified = true; logSys('<span class="text-amber-300">⚠ 偵測到角色數值計算異常（' + fixed.slice(0, 3).join('、') + '），已用上次存檔的數值保護，沒有讓進度倒退。</span>'); }
        return fixed.length;
    } catch (e) { return 0; }
}
function saveGame() {
    if(window.GiranPartyGuestPending||document.body.classList.contains('giran-guest'))return false;
    
    if (player?.dead && !player.giranDeath) return false;
    
    
    
    
    if (!player || !player.cls) return false;
    
    
    
    if (typeof catchupActive === 'function' && catchupActive() && typeof deferCatchupSave === 'function'
        && !(typeof window !== 'undefined' && window.__fb5CloseFlush)) return deferCatchupSave();   

    if (!_roleSaveAllowed()) {
        if(!_saveFailureNotified && typeof logSys === 'function') {
            _saveFailureNotified = true;
            logSys('<span class="text-red-400 font-bold">⚠ 此角色已被刪除或存檔位已更換角色，本分頁已停止寫入。請關閉此分頁。</span>');
        }
        return false;
    }
    if (_roleSaveStale()) {
        if(!_roleStaleNotified && typeof logSys === 'function') {
            _roleStaleNotified = true;
            logSys('<span class="text-red-400 font-bold">⚠ 這個角色在另一個分頁或視窗已經存了比較新的進度，本分頁停止存檔，避免把舊進度蓋回去。請關閉此分頁，到最新的那邊繼續玩。</span>');
            try { state.running = false; } catch(eS) {}
        }
        return false;
    }
    try {
    player._saveSeq = (Number(player._saveSeq) || 0) + 1;    
    _saveFixNonFinite();   
    if (typeof sanitizeState === 'function') sanitizeState();   
    
    if (_uiConfigReady) {
    player.config = {
        setPot: document.getElementById('set-pot').value,
        setHpPot: document.getElementById('set-hp-pot').value,
        setAutoBuyPot: document.getElementById('set-auto-buy-pot').checked,
        selAtkSkill: document.getElementById('sel-atk-skill').value,
        setMpAtk: document.getElementById('set-mp-atk').value,
        selHealSkill: document.getElementById('sel-heal-skill').value,
        setMpHeal: document.getElementById('set-mp-heal').value,
        selConvertSkill: document.getElementById('sel-convert-skill') ? document.getElementById('sel-convert-skill').value : '',
        setHpConvert: document.getElementById('set-hp-convert') ? document.getElementById('set-hp-convert').value : '',
        setHpSkill: document.getElementById('set-hp-skill') ? document.getElementById('set-hp-skill').value : '',
        setHaste: document.getElementById('set-haste').checked,
        setBrave: document.getElementById('set-brave').checked,
        setBlue: document.getElementById('set-blue').checked,
        setCautious: document.getElementById('set-cautious').checked,
        setElfcookie: document.getElementById('set-elfcookie').checked,
        setPoly: document.getElementById('set-poly').checked,
        setMagicbarrier: document.getElementById('set-magicbarrier').checked,
        setTeleport: document.getElementById('set-teleport').checked,
        setAutoBuyArrow: document.getElementById('set-auto-buy-arrow').checked,   
        autoBuffSkills: {} 
    };
    
    
    player.skills.forEach(sid => {
        let chk = document.getElementById(`auto-sk-${sid}`);
        if (chk) player.config.autoBuffSkills[sid] = chk.checked;
    });
    }   

    _mercMonotonicExpGuard();   
    let _svKey = 'lineage_idle_save_' + currentSlot, _svBefore = _lsGet(_svKey);
    if(!_lzSet(_svKey, _saveWrap(saveStateJson()))) throw new Error('persistent storage write failed');
    _roleSeqMark();
    
    
    if(_svBefore != null && _lsGet(_svKey) === _svBefore) throw new Error('save write did not land');   
    if(typeof petRosterSave === 'function' && !petRosterSave()) throw new Error('pet roster write failed');
    logSys(`遊戲進度已儲存。`);
    _saveFailureNotified = false;
    return true;
    } catch(e) {
        try { console.error('[saveGame] failed', e); } catch(_e) {}
        if(!_saveFailureNotified && typeof logSys === 'function') {
            _saveFailureNotified = true;
            
            
            logSys('<span class="text-red-400 font-bold">⚠ 遊戲進度儲存失敗，本次進度未寫入。請重新整理後再試；若反覆失敗，請先用「匯出進度」備份存檔。</span>');
        }
        return false;
    }
}







function consolidateInventory() {
    if (!player.inv) return;
    let seen = {};
    let out = [];
    player.inv.forEach(it => {
        if (it.gw) { out.push(it); return; }                
        let key = itemSig(it);   
        
        
        
        if (seen[key]) {
            let base = seen[key];
            base.cnt += (it.cnt || 1);
            if (it.lock) base.lock = true;   
        } else {
            seen[key] = it;
            out.push(it);
        }
    });
    out.forEach(it => { if (it.lock) it.junk = false; });   
    player.inv = out;
}





function purgeOrphanItems(warehouse) {
    try {
        if (!player || typeof DB === 'undefined' || !DB.items) return 0;
        let _keepCollar = (typeof _PET_LEGACY_COLLARS !== 'undefined') ? _PET_LEGACY_COLLARS : {};
        let isOrphan = (id) => id != null && !DB.items[id] && !_keepCollar[id];
        let removed = 0, back = 0;
        
        const _dead = (typeof _PET_LEGACY_REMOVE !== 'undefined') ? _PET_LEGACY_REMOVE : [];
        const _hold = (it, from) => { if (!it || _dead.includes(it.id) || (window.GiranAtlas && GiranAtlas.isRetired(it.id))) return; let b = player.afkPending; if (!b || !Array.isArray(b.items)) b = player.afkPending = { v: 1, items: [], skills: [], maps: [] }; b.items.push({ from, item: it }); };
        if (player.afkPending && Array.isArray(player.afkPending.items)) {
            player.afkPending.items = player.afkPending.items.filter(x => { if (!x || !x.item || isOrphan(x.item.id)) return !!(x && x.item); player.inv.push(x.item); back++; return false; });
            let _sk = (player.afkPending.skills || []).filter(id => DB.skills && DB.skills[id]);
            if (_sk.length) { _sk.forEach(id => { if (!player.skills.includes(id)) player.skills.push(id); }); player.afkPending.skills = player.afkPending.skills.filter(id => !_sk.includes(id)); }
            if (back && typeof logSys === 'function') logSys(`<span class="text-emerald-300">先前幫你保留的 ${back} 種道具，已經放回背包。</span>`);
        }
        if (Array.isArray(player.inv)) {
            let before = player.inv.length;
            player.inv = player.inv.filter(i => { if (!i) return false; if (!isOrphan(i.id)) return true; _hold(i, '背包'); return false; });
            removed += before - player.inv.length;
        }
        try {
            if (typeof loadWarehouse === 'function' && typeof saveWarehouse === 'function') {
                let wh = warehouse && typeof warehouse === 'object' ? warehouse : loadWarehouse();
                if (typeof _whLoadOk === 'undefined' || _whLoadOk !== false) {
                    let items = (wh && wh.items) || [];
                    let kept = items.filter(it => { if (!it) return false; if (!isOrphan(it.id)) return true; _hold(it, '倉庫'); return false; });
                    if (kept.length !== items.length) { wh.items = kept; saveWarehouse(wh); removed += items.length - kept.length; }
                }
            }
        } catch (e) { console.warn('purgeOrphanItems warehouse', e); }
        if (removed > 0 && typeof logSys === 'function') {
            logSys(`<span class="text-slate-400">已整理 ${removed} 種這一版沒有的舊道具。</span>`);
        }
        return removed;
    } catch (e) { console.warn('purgeOrphanItems', e); return 0; }
}

function loadGame() {
    _uiConfigReady = false;   
    let _masteryRepair = null;
    
    try { if (typeof _petRosterDirty !== 'undefined' && _petRosterDirty && player && player.cls && typeof petRosterSave === 'function') petRosterSave(); } catch (e) {}
    try { if (typeof _petRosterKey !== 'undefined') _petRosterKey = null; } catch (e) {}
    let _u = _saveUnwrap(_lzGet('lineage_idle_save_' + currentSlot));   
    
    
    
    
    
    if (_u.signed && !_u.ok) { alert('此存檔的完整性校驗未通過，可能已被外部修改，無法載入。\n可改用其他存檔位。\n若要還原先前匯出的 .json 備份檔：請先在載入畫面按「刪除角色」清空本欄位，清空後「匯入進度」按鈕才會出現，再用它還原。'); return; }
    let s = _u.payload;
    if (s) {
        
        
        
        
        let d; try { d = JSON.parse(s); } catch(e){ alert('此存檔位的資料已毀損，無法載入。\n此欄位在載入畫面會顯示為空，請直接按「匯入進度」還原先前匯出的 .json 備份檔。'); return; }
        player = d.p; mapState = d.ms;
        if(window.GiranAtlas){
            GiranAtlas.archiveActor(player);
            for(const ally of player.allies||[])GiranAtlas.archiveActor(ally);
            if(Array.isArray(mapState.mobs))mapState.mobs=mapState.mobs.map(m=>{
                if(!m)return m;
                delete m._giranLoot;
                const old=/^giran_mob_(\d+)$/.exec(m.mobId||'');
                if(!old)return m;
                const key=GiranAtlas.mobKey(old[1]);
                if(key!==m.mobId)return null;
                if(DB.mobs[key]?._giranGeneralLoot){m._giranGeneralLoot=true;m._giranArt=DB.mobs[key]._giranArt;}
                return m;
            });
        }
        delete player.offlineHunt;   
        normalizeFacingRefsForSave();   
        if (typeof applyGlobalAutoSellSettings === 'function') applyGlobalAutoSellSettings();   
        if (!player.enSeed) player.enSeed = 'es' + _seedHash((player.name || '') + '|' + (player.cls || '') + '|lz').toString(36);   
        if (typeof sanitizeState === 'function') sanitizeState();   
        state.ticks = d.ticks || 0;   
        const savedDeath=!!player.dead || (player.hp===0 && !!mapState.current && !DB.towns[mapState.current]);
        player.dead=savedDeath;
        if(!savedDeath)delete player.giranDeath;
        { let b1 = document.getElementById('btn-revive'); if(b1) b1.classList.add('hidden');
          let b2 = document.getElementById('btn-revive-inplace'); if(b2) b2.classList.add('hidden'); }
        document.getElementById('creation-screen').classList.add('hidden');
        document.getElementById('game-screen').classList.remove('hidden');
        document.body.classList.add('game-bg-dim');   
        
        player.inv.forEach(i => { if(i.lock === undefined) i.lock = false; });
        player.inv.forEach(i => { if(i.junk === undefined) i.junk = false; });
        
        player.inv.forEach(i => { let _d=DB.items[i.id]; if(_d&&(_d.doll||_d.slot==='doll')){i.junk=false;delete i.junkSince;delete i._autoSellQty;delete i._ruleJunk;delete i._userKeep;} });
        
        { let _seen = new Set(); let _fix = (it) => { if(!it) return; if(it.uid === undefined || _seen.has(it.uid)) it.uid = uid(); _seen.add(it.uid); }; player.inv.forEach(_fix); if(player.eq) Object.values(player.eq).forEach(_fix); }
        
        if(!player.junkPrefs) {
            player.junkPrefs = {};
            player.inv.forEach(i => { if(i.junk) player.junkPrefs[itemSig(i)] = true; });
        }
        
        {
            let _np = {};
            for (let k in player.junkPrefs) { if (player.junkPrefs[k]) _np[k.includes('|') ? k : (k + '|0|0|0||')] = true; }
            player.junkPrefs = _np;
        }
        player.inv.forEach(i=>{let _d=DB.items[i.id];if(_d&&(_d.doll||_d.slot==='doll'))delete player.junkPrefs[itemSig(i)];});   
        
        if(player.base && player.base.cha === undefined) player.base.cha = (createBase[player.cls] ? createBase[player.cls].cha : 8);
        if(player.alloc && player.alloc.cha === undefined) player.alloc.cha = 0;
        if(!player.panacea) player.panacea = { str:0, dex:0, con:0, int:0, wis:0, cha:0 };
        if(!player.siege) player.siege = { active:false, city:'kent', gateKilled:false, towerKilled:false, endTime:0, kills:0, result:null, cooldownUntil:0, accCdUntil:0 };
        if(player.panaceaUsed === undefined) player.panaceaUsed = 0;
        if(player.siege.accCdUntil === undefined) player.siege.accCdUntil = 0;
        if(player.cds && player.cds.purifySk === undefined) player.cds.purifySk = 0;   
        if(player.cds && player.cds.convertSk === undefined) player.cds.convertSk = 0;   
        if(!player.lastMapByCat) player.lastMapByCat = {};
        if(player.tracking === undefined) player.tracking = null;
        
        if(player.partners === undefined) player.partners = (player.partner ? [player.partner] : []);
        if(player.allies === undefined || !Array.isArray(player.allies)) player.allies = [];   
        
        try { if (typeof petMigrateLegacy === 'function') petMigrateLegacy(); } catch (e) { console.warn('petMigrateLegacy', e); }
        
        
        let _loadWarehouse = null, _loadWarehouseReady = false;
        try { if (typeof loadWarehouse === 'function') { _loadWarehouse = loadWarehouse(); _loadWarehouseReady = true; } } catch (e) {}
        try { purgeOrphanItems(_loadWarehouseReady ? _loadWarehouse : undefined); } catch (e) { console.warn('purgeOrphanItems', e); }   
        
        if(player.buffs) player.buffs.sk_resurrection = 0;
        if(player.buffs && player.buffs.haste >= 999999) player.buffs.haste = 0;   
        if(player.reviveScrollCd === undefined) player.reviveScrollCd = 0;
        if(player.magicShieldCd === undefined) player.magicShieldCd = 0;   
        
        
        if(player.charmed === undefined) player.charmed = null;   
        if(player.summon && ['sk_zombie', 'sk_elf_summon', 'sk_elf_summon2'].includes(player.summon.skId)) player.summon = null;   
        player.summonsV2 = [];   
        player.guardsV2 = [];    
        if (player.castleGuard !== undefined) delete player.castleGuard;   
        if(player.summon && typeof refreshSummonBalance === 'function') refreshSummonBalance(player.summon, player);   
        if(!player.summon && player.buffs) {
            (player.skills || []).forEach(s => { if(DB.skills[s] && DB.skills[s].summon) player.buffs[s] = 0; });
        }
        if(!player.charmed && player.buffs) player.buffs.sk_charm = 0;
        if(player.bloodPledge === undefined) player.bloodPledge = null;   
        if(player.name === undefined) player.name = null;   
        delete player.blessings;      
        delete player.blessingAuto;
        
        if(!player.trialQ || typeof player.trialQ !== 'object') player.trialQ = {};
        if(['illusion','warrior','dragon'].includes(player.cls) && player.demonTempleOpen && (player.trialStage || 0) < 2) player.trialStage = 2;
        
        
        
        let _normAttr = (i) => {
            if (!i) return;
            if (typeof i.attr === 'string' && ATTR_LEGACY[i.attr]) i.attr = ATTR_LEGACY[i.attr];
            if (i.attr) { let dd = DB.items[i.id]; if (!getAttrAffix(i.attr) || !dd || dd.type !== 'wpn') i.attr = false; }
        };
        player.inv.forEach(_normAttr);
        for (let k in player.eq) _normAttr(player.eq[k]);
        (player.allies || []).forEach(a => { if (a && a.eq) { for (let k in a.eq) _normAttr(a.eq[k]); } if (a && a.inv) a.inv.forEach(_normAttr); });
        
        {
            let _fixSet = (it) => { if (it && it.seteff) { let dd = DB.items[it.id]; if (dd && dd.slot === 'amulet') it.seteff = false; } };
            player.inv.forEach(_fixSet);
            for (let k in player.eq) _fixSet(player.eq[k]);
            (player.allies || []).forEach(a => { if (a && a.eq) { for (let k in a.eq) _fixSet(a.eq[k]); } if (a && a.inv) a.inv.forEach(_fixSet); });
            try { let _w = _loadWarehouseReady ? _loadWarehouse : loadWarehouse(); let _chg = false; _w.items.forEach(it => { if (it && it.seteff) { let dd = DB.items[it.id]; if (dd && dd.slot === 'amulet') { it.seteff = false; _chg = true; } } }); if (_chg) saveWarehouse(_w); } catch (e) {}
        }
        consolidateInventory();   
        purgeCompletedElfWhisper();   
        if(!player.statuses) player.statuses = { stun: 0, freeze: 0, stone: 0, poison: 0, poisonDmg: 0, poisonTick: 0, burn: 0, burnDmg: 0, burnTick: 0, scald: 0, scaldDmg: 0, scaldTick: 0, bleed: 0, bleedDmg: 0, bleedTick: 0, sleep: 0, silence: 0, paralyze: 0 };
        if (player.eq.arrow === undefined) player.eq.arrow = null; 
        
        if (player.eq.glove) { if (!player.eq.gloves) player.eq.gloves = player.eq.glove; delete player.eq.glove; }
        
        
        {
            let _fixNeck = (owner) => {
                if (!owner || !owner.eq || !owner.eq.neck) return;
                let _it = owner.eq.neck;
                if (!owner.eq.amulet) owner.eq.amulet = _it;
                else (Array.isArray(owner.inv) ? owner.inv : player.inv).push(_it);   
                delete owner.eq.neck;
            };
            _fixNeck(player);
            (player.allies || []).forEach(_fixNeck);
        }

        
        
        
        
        
        if (!player.expMigV) {
            const EXP_MIG_OLD_BASE = 36065092;   
            let _mlv = player.lv || 1;
            if (_mlv >= 50 && _mlv < 100 && (player.exp || 0) > 0 && player.exp < EXP_MIG_OLD_BASE) {
                let _v1Req = _expReqOldV1(_mlv);
                let _factor = Math.round(_v1Req / EXP_MIG_OLD_BASE);   
                if (_factor > 1) player.exp = Math.min(Math.floor(player.exp * _factor), _v1Req - 1);   
            }
            player.expMigV = 1;   
        }
        
        
        if ((player.expMigV || 0) < 2) {
            let _mig2 = (lv, exp) => {
                lv = Math.max(1, Math.min(100, Math.floor(lv || 1)));
                if (lv >= 100) return 0;
                let o = _expReqOldV1(lv), n = _expReqClassicV2(lv);
                if (!isFinite(o) || !isFinite(n) || o <= 0) return 0;
                return Math.min(Math.floor(Math.max(0, exp || 0) / o * n), n - 1);
            };
            player.exp = _mig2(player.lv, player.exp);
            (player.allies || []).forEach(a => { if (a) a.exp = _mig2(a.lv, a.exp); });
            player.expMigV = 2;
        }
        
        
        if ((player.expMigV || 0) < 3) {
            let _mig3 = (lv, exp) => {
                lv = Math.max(1, Math.min(100, Math.floor(lv || 1)));
                if (lv >= 100) return 0;
                let o = _expReqClassicV2(lv), n = getExpReq(lv);
                if (!isFinite(o) || !isFinite(n) || o <= 0) return 0;
                return Math.min(Math.floor(Math.max(0, exp || 0) / o * n), n - 1);
            };
            player.exp = _mig3(player.lv, player.exp);
            (player.allies || []).forEach(a => { if (a) a.exp = _mig3(a.lv, a.exp); });
            player.expMigV = 3;
        }
        
        
        if (player.traditionalMode) {
            player.traditionalMode = false;
            logSys(`<span class="text-amber-300 font-bold">🏛️ 傳統模式已取消：此角色已轉為${player.classicMode ? '「經典模式」' : '「一般模式」'}，裝備強化與施法卷軸恢復可用。</span>`);
        }

        
        
        try {
            let _cwp = it => { if (it && it.id && DB.items[it.id] && DB.items[it.id].type === 'wpn' && (Number(it.en) || 0) > 15) it.en = 15; };
            (player.inv || []).forEach(_cwp);
            if (player.eq) Object.values(player.eq).forEach(_cwp);
            (player.allies || []).forEach(a => { if (a && a.eq) Object.values(a.eq).forEach(_cwp); });
        } catch (e) {}

        
        
        applySaveDefaults(player);
        if (typeof repairMasteryState === 'function') _masteryRepair = repairMasteryState(player);
        if (!player.siege || typeof player.siege !== 'object') player.siege = {};
        if (player.ismaelAccUsed && !(player.siege.accCdUntil > 0)) player.siege.accCdUntil = Date.now() + 24 * 3600 * 1000;
        delete player.ismaelAccUsed;   
        if (typeof clanSyncCurrentPlayer === 'function') clanSyncCurrentPlayer();   
        
        if (typeof _mercLedgerOutbox !== 'undefined' && Array.isArray(player.mercLedgerOutbox) && player.mercLedgerOutbox.length) {
            let _mNow = Date.now();
            player.mercLedgerOutbox.forEach(r => { if (r && r.uid && (_mNow - (r.ts || 0)) < MERC_LEDGER_KEEP_CLAIMED) _mercLedgerOutbox.push(r); });   
            player.mercLedgerOutbox = [];
            try { _mercLedgerFlush(); } catch (e) {}
        }
        if (typeof loadSharedCollections === 'function') loadSharedCollections();   
        if (typeof ensureCardBook === 'function') ensureCardBook();   
        if (typeof ensureEquipBook === 'function') ensureEquipBook(_loadWarehouseReady ? _loadWarehouse : undefined);   
        if (typeof ensureMiscDex === 'function') ensureMiscDex(_loadWarehouseReady ? _loadWarehouse : undefined);   
        if (typeof ensureRelicDex === 'function') ensureRelicDex(_loadWarehouseReady ? _loadWarehouse : undefined);   

        
        
        
        
        delete player.giranVisitingCastle;
        const storedTown=player.giranWorld?.key;
        const displacedVillage=window.GiranGates?.unownedCastleVillage(mapState.current);
        const resumeTown=storedTown&&storedTown===mapState.current&&DB.towns[storedTown]&&window.GiranGates?.allowed(storedTown);
        if(savedDeath){
            const death=player.giranDeath?.map===mapState.current?player.giranDeath:null;
            if(death?.prideClimb)Object.assign(state,{prideClimb:true,prideRanked:!!death.prideRanked,prideFloor:death.prideFloor});
            if(death?.oblivion)state.oblivion=death.oblivion;
            if(death?.antharas)state.antharas=death.antharas;
            player.giranDeath=death||{map:mapState.current};
            setMapSelectors(mapState.current);
        }else setMapSelectors(displacedVillage||(resumeTown?storedTown:getHomeTown()));

        if (player.eq && player.eq.ring3 === undefined) player.eq.ring3 = null;   
        if (player.eq && player.eq.ring4 === undefined) player.eq.ring4 = null;   
        
        ['wpn','arrow','helm','armor','shin','shield','cloak','tshirt','gloves','boots','ring1','ring2','ring3','ring4','amulet','belt'].forEach(_sl => {
            let _e = player.eq && player.eq[_sl]; if (!_e) return;
            let _ok = true; try { _ok = checkCanEquip(_e); } catch(err) { _ok = true; }
            if (!_ok) {
                if (!invMergeBack(_e)) player.inv.push(_e);   
                player.eq[_sl] = null;
                logSys(`<span class="text-amber-300">因負重強化改版，無法再裝備的 ${DB.items[_e.id] ? DB.items[_e.id].n : '裝備'} 已自動卸下至背包。</span>`);
            }
        });
        syncShahaArrow();   
        calcStats();
        
        try { if (typeof _petEnforceCarry === 'function') { _petEnforceCarry(true); if (_petRosterDirty) petRosterSave(); const _pp = player; setTimeout(() => { try { if (player !== _pp || !player || !player.cls) return; calcStats(); _petEnforceCarry(); if (_petRosterDirty) petRosterSave(); } catch (e) {} }, 5000); } } catch (e) { console.warn('pet carry enforcement', e); }
        applySherineTheme();   
        if(savedDeath&&(DB.towns[mapState.current]||document.getElementById('map-select').value!==mapState.current)){
            revive();
        }else{
            changeMap(true);
            if(savedDeath){
                player.hp=0;
                document.getElementById('btn-revive').classList.remove('hidden');
                updateReviveInPlaceBtn();
            }
        }
        renderTabs();
        renderSkillSelects();
        renderMobs();
        
        
        if (player.config) {
            let c = player.config;
            
            
            if (c.setPot) {
                let potSel = document.getElementById('set-pot');
                potSel.value = c.setPot;
                potSel.classList.remove('text-red-300', 'text-orange-300', 'text-white');
                potSel.classList.add(c.setPot === 'potion_heal' ? 'text-red-300' : (c.setPot === 'potion_strong' ? 'text-orange-300' : 'text-white'));
            }
            if (c.setHpPot) document.getElementById('set-hp-pot').value = c.setHpPot;
            if (c.setAutoBuyPot !== undefined) document.getElementById('set-auto-buy-pot').checked = c.setAutoBuyPot;
            
            
            if (c.selAtkSkill) document.getElementById('sel-atk-skill').value = c.selAtkSkill;
            if (c.setMpAtk) document.getElementById('set-mp-atk').value = c.setMpAtk;
            if (c.selHealSkill) document.getElementById('sel-heal-skill').value = c.selHealSkill;
            if (c.setMpHeal) document.getElementById('set-mp-heal').value = c.setMpHeal;
            if (c.selConvertSkill && document.getElementById('sel-convert-skill')) document.getElementById('sel-convert-skill').value = c.selConvertSkill;
            if (c.setHpConvert && document.getElementById('set-hp-convert')) document.getElementById('set-hp-convert').value = c.setHpConvert;
            if (c.setHpSkill != null && c.setHpSkill !== '' && document.getElementById('set-hp-skill')) document.getElementById('set-hp-skill').value = c.setHpSkill;
            
            
            if (c.setHaste !== undefined) document.getElementById('set-haste').checked = c.setHaste;
            if (c.setBrave !== undefined) document.getElementById('set-brave').checked = c.setBrave;
            if (c.setBlue !== undefined) document.getElementById('set-blue').checked = c.setBlue;
            if (c.setCautious !== undefined) document.getElementById('set-cautious').checked = c.setCautious;
            if (c.setElfcookie !== undefined) document.getElementById('set-elfcookie').checked = c.setElfcookie;
            if (c.setPoly !== undefined) document.getElementById('set-poly').checked = c.setPoly;
            if (c.setMagicbarrier !== undefined) document.getElementById('set-magicbarrier').checked = c.setMagicbarrier;
            if (c.setTeleport !== undefined) document.getElementById('set-teleport').checked = c.setTeleport;
            if (c.setAutoBuyArrow !== undefined) document.getElementById('set-auto-buy-arrow').checked = c.setAutoBuyArrow;   
            
            
            if (c.autoBuffSkills) {
                for (let sid in c.autoBuffSkills) {
                    let chk = document.getElementById(`auto-sk-${sid}`);
                    if (chk) chk.checked = c.autoBuffSkills[sid];
                }
                
                let _sumKept = false;
                for (let sid in c.autoBuffSkills) {
                    if (!DB.skills[sid] || !DB.skills[sid].summon) continue;
                    let chk = document.getElementById(`auto-sk-${sid}`);
                    if (chk && chk.checked) { if (_sumKept) chk.checked = false; else _sumKept = true; }
                }
            }
        } else {
            
            ['set-haste', 'set-brave', 'set-blue', 'set-cautious', 'set-poly', 'set-auto-buy-pot', 'set-auto-buy-arrow'].forEach(id => {
                let el = document.getElementById(id);
                if(el) el.checked = false;
            });
        }
        
        updateClassPotionRows();
        try { if (typeof _renderAutoSellBtn === 'function') _renderAutoSellBtn(); } catch (e) {}   
        _uiConfigReady = true;   

        state.running = true;
        _roleSessionHeartbeat();   
        
        
        startGameTimers();
        logSys(`===== 歡迎回來 =====`);
        if (_masteryRepair && _masteryRepair.reset) {
            if (_masteryRepair.reason === 'class-mismatch') {
                logSys('<span class="text-amber-300 font-bold">已修復舊版刪角殘留的跨職業精通資料；此角色可重新向威頓村的漢接取精通任務。</span>');
            } else if (_masteryRepair.reason === 'classic-mode') {
                logSys('<span class="text-slate-400">已清除經典模式角色中不應存在的舊精通資料。</span>');
            }
        }
        if (_masteryRepair && _masteryRepair.changed) saveGame();   
        try { if (typeof purgeReplacedAllies === 'function') purgeReplacedAllies(); } catch (e) {}   
    }
}


function naturalStat(s) { return (player.base[s] || 0) + (player.alloc[s] || 0) + ((player.panacea && player.panacea[s]) || 0); }
function adjBonusStat(s) {
    let capN = (typeof window.__afkAllocCap === 'function') ? window.__afkAllocCap() : 60;       
    if (player.bonus > 0 && naturalStat(s) < capN) {
        player.alloc[s]++; player.bonus--;
        calcStats();
    }
}


let _respec = null;   
function _respecSpent() { let d = _respec.draft; return d.str + d.dex + d.con + d.int + d.wis + d.cha; }
function respecPtsLeft() { return _respec ? (_respec.pts - _respecSpent()) : 0; }
function startRespec() {
    if (_respec) return;   
    let c = player.inv.find(i => i.id === 'candle');
    if (!c) { logSys('你沒有回憶蠟燭。'); return; }
    let b = createBase[player.cls];
    _respec = { draft: { str:0, dex:0, con:0, int:0, wis:0, cha:0 }, pts: b.pts + Math.max(0, (player.lv || 1) - 49) };   
    { let _sb = document.querySelector('[onclick*="switchTab(\'stats\'"]'); if (_sb) switchTab('stats', _sb); }   
    updateUI();
    logSys('🕯️ 回憶蠟燭：六大屬性已暫時回到 Lv1，請以 +／- 重新分配後按「確認」生效（「取消」則不消耗蠟燭）。');
}

function adjAlloc(s, dir) {
    let capN = (typeof window.__afkAllocCap === 'function' && !(typeof player !== 'undefined' && player && player.classicMode)) ? window.__afkAllocCap() : 60;    
    if (_respec) {
        let b = createBase[player.cls];
        if (dir > 0) { if (respecPtsLeft() > 0 && (b[s] + _respec.draft[s]) < capN) _respec.draft[s]++; }
        else { if (_respec.draft[s] > 0) _respec.draft[s]--; }
        updateUI();
    } else if (dir > 0 && (player.bonus || 0) > 0) {
        adjBonusStat(s); updateUI();
    }
}
function confirmRespec() {
    if (!_respec) return;
    let c = player.inv.find(i => i.id === 'candle');
    if (!c) { _respec = null; updateUI(); logSys('沒有回憶蠟燭，已取消重置。'); return; }
    let b = createBase[player.cls];
    let left = Math.max(0, respecPtsLeft());
    
    if ((c.cnt || 1) > 1) c.cnt--; else player.inv = player.inv.filter(i => i !== c);
    
    let used = player.panaceaUsed || 0;
    player.base = { str:b.str, dex:b.dex, con:b.con, int:b.int, wis:b.wis, cha:b.cha };
    player.alloc = { str:_respec.draft.str, dex:_respec.draft.dex, con:_respec.draft.con, int:_respec.draft.int, wis:_respec.draft.wis, cha:_respec.draft.cha };
    player.panacea = { str:0, dex:0, con:0, int:0, wis:0, cha:0 }; player.panaceaUsed = 0;
    if (used > 0) { gainItem('panacea_white', used, true, true); logSys(`回收已使用的萬能藥，獲得 <span class="text-slate-100 font-bold">純白的萬能藥</span> ×${used}。`); }
    
    player.bonus = left;
    _respec = null;
    calcStats();
    try { if (typeof _petEnforceCarry === 'function') { _petEnforceCarry(); petRosterSave(); } } catch (e) {}
    renderTabs(true); updateUI(); saveGame();
    logSys('配點已確認生效。' + (left > 0 ? ` 尚有 <b>${left}</b> 點未分配（已轉為升級點數，可日後再配）。` : ''));
}
function cancelRespec() {
    if (!_respec) return;
    _respec = null;
    updateUI();
    logSys('已取消配點重置，未使用回憶蠟燭。');
}
function useCandle() { startRespec(); }   



