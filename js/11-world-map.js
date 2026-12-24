
const MAP_CATEGORIES = {
    village: [
        {v:'town_silver_knight',t:'銀騎士村'}, {v:'town_elf',t:'妖精森林'}, {v:'town_talking',t:'說話之島'},
        {v:'town_gludio',t:'燃柳村'}, {v:'town_gludin',t:'古魯丁村莊'}, {v:'town_giran',t:'奇岩'}, {v:'town_heine',t:'海音'},
        {v:'town_oren',t:'歐瑞村莊'}, {v:'town_aden',t:'亞丁',c:'#facc15'}, {v:'town_ivory_tower',t:'象牙塔'}, {v:'town_witon',t:'威頓村'},
        {v:'town_sherine',t:'席琳神殿',c:'#4ade80',classicHide:true}, {v:'town_silent',t:'沉默洞穴',c:'#a78bfa'}, {v:'town_hyperia',t:'希培利亞村莊',c:'#c084fc'}, {v:'town_behemoth',t:'貝希摩斯',c:'#f59e0b'}, {v:'town_flame_audience',t:'炎魔謁見所',c:'#ff6b35',questReq:'demonTemple',affinityReq:1000}, {v:'town_elder_council',t:'長老會議廳',c:'#a5b4fc'}
    ],
    wild: [
        {v:'silver_knight',t:'銀騎士地區'}, {v:'talking_island',t:'說話之島周邊'}, {v:'zone_01',t:'妖精森林周邊'},
        {v:'talking_island_port',t:'說話之島港口'}, {v:'elf_forest',t:'妖魔森林'}, {v:'gludio',t:'古魯丁'},
        {v:'windwood',t:'風木'}, {v:'desert',t:'沙漠'}, {v:'kent',t:'肯特'}, {v:'dragon_valley',t:'龍之谷'},
        {v:'fire_dragon',t:'火龍窟'}, {v:'giran',t:'奇岩'}, {v:'heine',t:'海音'}, {v:'twilight_mt',t:'黃昏山脈'}, {v:'mirror_forest',t:'鏡子森林'},
        {v:'zone_02',t:'歐瑞'}, {v:'zone_03',t:'歐瑞雪原'}, {v:'zone_04',t:'艾爾摩激戰地'}, {v:'zone_05',t:'國境要塞'},
        {v:'silent_outer',t:'沉默洞穴周邊',c:'#a78bfa'},
        {v:'elf_grave',t:'精靈墓穴',c:'#67e8f9'}, {v:'hidden_cave',t:'大洞穴隱遁者村莊地區',c:'#a78bfa'}, {v:'giant_tomb',t:'古代巨人之墓',c:'#d6d3d1'}
    ],
    dungeon: [
        {v:'zone_06',t:'古魯丁地監1樓'},{v:'zone_07',t:'古魯丁地監2樓'},{v:'zone_08',t:'古魯丁地監3樓'},{v:'zone_09',t:'古魯丁地監4樓'},{v:'zone_10',t:'古魯丁地監5樓'},{v:'zone_11',t:'古魯丁地監6樓'},{v:'zone_12',t:'古魯丁地監7樓'},
        {v:'zone_13',t:'說話之島地監1樓'},{v:'zone_14',t:'說話之島地監2樓'},
        {v:'zone_15',t:'眠龍洞穴1樓'},{v:'zone_16',t:'眠龍洞穴2樓'},{v:'zone_17',t:'眠龍洞穴3樓'},
        {v:'crystal_cave1',t:'水晶洞穴1樓'},{v:'crystal_cave2',t:'水晶洞穴2樓'},{v:'crystal_cave3',t:'水晶洞穴3樓'},
        {v:'zone_18',t:'奇岩地監1樓'},{v:'zone_19',t:'奇岩地監2樓'},{v:'zone_20',t:'奇岩地監3樓'},{v:'zone_21',t:'奇岩地監4樓'},
        {v:'zone_22',t:'沙漠地監1樓'},{v:'zone_23',t:'沙漠地監2樓'},{v:'zone_24',t:'沙漠地監3樓'},{v:'zone_25',t:'沙漠地監4樓'},
        {v:'zone_26',t:'龍之谷地監1樓'},{v:'zone_27',t:'龍之谷地監2樓'},{v:'zone_28',t:'龍之谷地監3樓'},{v:'zone_29',t:'龍之谷地監4樓'},{v:'zone_30',t:'龍之谷地監5樓'},{v:'zone_31',t:'龍之谷地監6樓'},
        {v:'zone_32',t:'螞蟻洞窟1樓'},{v:'zone_33',t:'螞蟻洞窟2樓'},
        {v:'zone_34',t:'地下通道1樓'},{v:'zone_35',t:'地下通道2樓'},{v:'zone_36',t:'地下通道3樓'},
        {v:'eva_kingdom',t:'伊娃王國'},
        {v:'zone_37',t:'象牙塔4樓'},{v:'zone_38',t:'象牙塔5樓'},{v:'zone_39',t:'象牙塔6樓'},{v:'zone_40',t:'象牙塔7樓'},{v:'zone_41',t:'象牙塔8樓'},
        {v:'rastabad_cave1',t:'拉斯塔巴德地下洞穴1樓'},{v:'rastabad_cave2',t:'拉斯塔巴德地下洞穴2樓'},{v:'rastabad_cave3',t:'拉斯塔巴德地下洞穴3樓'},
        {v:'rastabad_gate',t:'拉斯塔巴德正門'},
        {v:'rastabad_beast',t:'魔獸訓練場'},
        {v:'dark_magic_lab',t:'黑魔法研究室'},
        {v:'necro_training',t:'冥法軍訓練場'},
        {v:'elder_room',t:'格蘭肯神殿．長老之室'},
        
        {v:'demon_temple',t:'魔族神殿',c:'#9b2c2c',questReq:'demonTemple'},
        {v:'shadow_temple',t:'暗影神殿',c:'#7c3aed',keyHoldReq:'item_shadow_temple_key',affinityReq:1000}
    ],
    special: [
        {v:'training',t:'新兵修練場'}, {v:'dream_island',t:'夢幻之島'},   
        {v:'king_baranka_room',t:'魔獸軍王之室',c:'#f87171',needKey:'item_king_key'},
        {v:'law_king_room',t:'法令軍王之室',c:'#f87171',needKey:'item_king_key'},
        {v:'necro_king_room',t:'冥法軍王之室',c:'#f87171',needKey:'item_king_key'},
        {v:'assassin_king_room',t:'暗殺軍王之室',c:'#f87171',needKey:'item_king_key'},
        {v:'antaras_lair',t:'安塔瑞斯棲息地',c:'#fb923c'}, {v:'fafurion_lair',t:'法利昂洞穴',c:'#60a5fa'}, {v:'valakas_lair',t:'巴拉卡斯巢穴',c:'#f87171'}
    ],
    
    tower: [
        {v:'town_pride', t:'傲慢之塔1樓', c:'#facc15'},
        {v:'pride_2_10',   t:'傲慢之塔2~10樓',   c:'#fca5a5', prideReq:'jenis'},
        {v:'pride_11_20',  t:'傲慢之塔11~20樓',  c:'#fca5a5', prideReq:11},
        {v:'pride_21_30',  t:'傲慢之塔21~30樓',  c:'#fca5a5', prideReq:21},
        {v:'pride_31_40',  t:'傲慢之塔31~40樓',  c:'#fca5a5', prideReq:31},
        {v:'pride_41_50',  t:'傲慢之塔41~50樓',  c:'#fca5a5', prideReq:41},
        {v:'pride_51_60',  t:'傲慢之塔51~60樓',  c:'#fca5a5', prideReq:51},
        {v:'pride_61_70',  t:'傲慢之塔61~70樓',  c:'#fca5a5', prideReq:61},
        {v:'pride_71_80',  t:'傲慢之塔71~80樓',  c:'#fca5a5', prideReq:71},
        {v:'pride_81_90',  t:'傲慢之塔81~90樓',  c:'#fca5a5', prideReq:81},
        {v:'pride_91_100', t:'傲慢之塔91~100樓', c:'#fca5a5', prideReq:91}
    ],
    
    rift: [
        {v:'town_rift', t:'時空裂痕入口', c:'#a78bfa'},
        {v:'thebes_desert', t:'底比斯 沙漠', c:'#fcd34d'},
        {v:'thebes_pyramid', t:'底比斯 金字塔內部', c:'#fcd34d'},
        {v:'thebes_temple', t:'底比斯 歐西里斯祭壇', c:'#f87171', needKey:'item_thebes_altar_key'},
        {v:'tikal_area', t:'提卡爾神廟地區', c:'#86efac'},
        {v:'tikal_deep', t:'提卡爾神廟地區深處', c:'#86efac'},
        {v:'tikal_altar', t:'提卡爾 庫庫爾坎祭壇', c:'#f87171', needKey:'item_tikal_altar_key'},
        {v:'sunrise_castle', t:'日出之國城墎', c:'#fbbf24'},
        {v:'sunrise_east', t:'日出之國東之地', c:'#f9a8d4'},
        {v:'sunrise_west', t:'日出之國西之地', c:'#d6d3d1'},
        {v:'sunrise_north', t:'日出之國北之地', c:'#93c5fd'}
    ],
    
    pirate_island: [
        {v:'town_pirate_village', t:'海賊島村莊', c:'#38bdf8'},
        {v:'pirate_wild', t:'海賊島', c:'#38bdf8'},
        {v:'pirate_dungeon', t:'海賊島地監', c:'#38bdf8'}
    ]
};





const MAP_REGIONS = [
    { key: 'silverknight', label: '銀騎士村', maps: [
        {v:'town_silver_knight', t:'銀騎士村莊'}, {v:'silver_knight', t:'銀騎士村周邊'}, {v:'training', t:'新兵修練場'}
    ]},
    { key: 'fairyforest', label: '妖精森林', maps: [
        {v:'town_elf', t:'妖精森林村莊'}, {v:'zone_01', t:'妖精森林周邊'},
        {v:'zone_15', t:'眠龍洞穴1樓'}, {v:'zone_16', t:'眠龍洞穴2樓'}, {v:'zone_17', t:'眠龍洞穴3樓'}
    ]},
    { key: 'talkingisland', label: '說話之島', maps: [
        {v:'town_talking', t:'說話之島村莊'}, {v:'talking_island_port', t:'說話之島港口'}, {v:'talking_island', t:'說話之島周邊'},
        {v:'zone_13', t:'說話之島地監1樓'}, {v:'zone_14', t:'說話之島地監2樓'}
    ]},
    { key: 'burningwillow', label: '燃柳村', maps: [
        {v:'town_gludio', t:'燃柳村莊'}, {v:'elf_forest', t:'妖魔森林'},
        {v:'town_pirate_village', t:'海賊島村莊'}, {v:'pirate_wild', t:'海賊島周邊'}, {v:'pirate_dungeon', t:'海賊島地監'},
        {v:'elf_grave', t:'精靈墓穴'}, {v:'hidden_cave', t:'大洞穴隱遁者村莊地區'}
    ]},
    { key: 'gludin', label: '古魯丁', maps: [
        {v:'town_gludin', t:'古魯丁村莊'}, {v:'gludio', t:'古魯丁周邊'},
        {v:'zone_06', t:'古魯丁地監1樓'}, {v:'zone_07', t:'古魯丁地監2樓'}, {v:'zone_08', t:'古魯丁地監3樓'}, {v:'zone_09', t:'古魯丁地監4樓'}, {v:'zone_10', t:'古魯丁地監5樓'}, {v:'zone_11', t:'古魯丁地監6樓'}, {v:'zone_12', t:'古魯丁地監7樓'}
    ]},
    { key: 'kent', label: '肯特', castleCity: 'kent', castleAt: 0, maps: [
        {v:'kent', t:'肯特周邊'}
    ]},
    { key: 'windwood', label: '風木', castleCity: 'windwood', castleAt: 0, maps: [
        {v:'windwood', t:'風木周邊'}, {v:'desert', t:'沙漠'},
        {v:'zone_22', t:'沙漠地監1樓'}, {v:'zone_23', t:'沙漠地監2樓'}, {v:'zone_24', t:'沙漠地監3樓'}, {v:'zone_25', t:'沙漠地監4樓'},
        {v:'zone_32', t:'螞蟻洞窟1樓'}, {v:'zone_33', t:'螞蟻洞窟2樓'}
    ]},
    { key: 'heine', label: '海音', castleCity: 'heine', castleAt: 1, maps: [
        {v:'town_heine', t:'海音城鎮'}, {v:'heine', t:'海音周邊'}, {v:'mirror_forest', t:'鏡子森林'},
        {v:'zone_34', t:'地下通道1樓'}, {v:'zone_35', t:'地下通道2樓'}, {v:'zone_36', t:'地下通道3樓'},
        {v:'eva_kingdom', t:'伊娃王國'}, {v:'fafurion_lair', t:'法利昂洞穴'}
    ]},
    { key: 'giran', label: '奇岩', maps: [
        {v:'town_giran', t:'奇岩城鎮'}, {v:'giran', t:'奇岩周邊'},
        {v:'zone_18', t:'奇岩地監1樓'}, {v:'zone_19', t:'奇岩地監2樓'}, {v:'zone_20', t:'奇岩地監3樓'}, {v:'zone_21', t:'奇岩地監4樓'}
    ]},
    { key: 'dragonvalley', label: '龍之谷', maps: [
        {v:'dragon_valley', t:'龍之谷'},
        {v:'zone_26', t:'龍之谷地監1樓'}, {v:'zone_27', t:'龍之谷地監2樓'}, {v:'zone_28', t:'龍之谷地監3樓'}, {v:'zone_29', t:'龍之谷地監4樓'}, {v:'zone_30', t:'龍之谷地監5樓'}, {v:'zone_31', t:'龍之谷地監6樓'},
        {v:'antaras_lair', t:'安塔瑞斯棲息地'}, {v:'town_silent', t:'沉默洞穴'}, {v:'silent_outer', t:'沉默洞穴周邊'}
    ]},
    { key: 'witon', label: '威頓', maps: [
        {v:'town_witon', t:'威頓村莊'}, {v:'fire_dragon', t:'火龍窟'}, {v:'valakas_lair', t:'巴拉卡斯巢穴'}, {v:'town_behemoth', t:'貝希摩斯'}
    ]},
    { key: 'oren', label: '歐瑞', maps: [
        {v:'town_oren', t:'歐瑞村莊'}, {v:'zone_02', t:'歐瑞周邊'}, {v:'zone_03', t:'歐瑞雪原'}, {v:'zone_04', t:'艾爾摩激戰地'}, {v:'zone_05', t:'國境要塞'},
        {v:'town_ivory_tower', t:'象牙塔（1~3樓）'}, {v:'zone_37', t:'象牙塔4樓'}, {v:'zone_38', t:'象牙塔5樓'}, {v:'zone_39', t:'象牙塔6樓'}, {v:'zone_40', t:'象牙塔7樓'}, {v:'zone_41', t:'象牙塔8樓'},
        {v:'crystal_cave1', t:'水晶洞穴1樓'}, {v:'crystal_cave2', t:'水晶洞穴2樓'}, {v:'crystal_cave3', t:'水晶洞穴3樓'},
        {v:'shadow_temple', t:'暗影神殿'}, {v:'town_hyperia', t:'希培利亞'}
    ]},
    { key: 'aden', label: '亞丁', maps: [
        {v:'town_aden', t:'亞丁城鎮'}, {v:'twilight_mt', t:'黃昏山脈'}, {v:'dream_island', t:'夢幻之島'}
    ]},
    { key: 'tower', label: '傲慢之塔', maps: [
        {v:'town_pride', t:'傲慢之塔1樓'}, {v:'pride_2_10', t:'傲慢之塔2~10樓'}, {v:'pride_11_20', t:'傲慢之塔11~20樓'}, {v:'pride_21_30', t:'傲慢之塔21~30樓'}, {v:'pride_31_40', t:'傲慢之塔31~40樓'}, {v:'pride_41_50', t:'傲慢之塔41~50樓'}, {v:'pride_51_60', t:'傲慢之塔51~60樓'}, {v:'pride_61_70', t:'傲慢之塔61~70樓'}, {v:'pride_71_80', t:'傲慢之塔71~80樓'}, {v:'pride_81_90', t:'傲慢之塔81~90樓'}, {v:'pride_91_100', t:'傲慢之塔91~100樓'}
    ]},
    { key: 'rastabad', label: '拉斯塔巴德', maps: [
        {v:'rastabad_cave1', t:'拉斯塔巴德地下洞穴1樓'}, {v:'rastabad_cave2', t:'拉斯塔巴德地下洞穴2樓'}, {v:'rastabad_cave3', t:'拉斯塔巴德地下洞穴3樓'},
        {v:'rastabad_gate', t:'拉斯塔巴德正門'}, {v:'giant_tomb', t:'古代巨人之墓'},
        {v:'demon_temple', t:'魔族神殿'}, {v:'town_flame_audience', t:'炎魔謁見所'},
        {v:'rastabad_beast', t:'魔獸訓練場'}, {v:'dark_magic_lab', t:'黑魔法研究室'}, {v:'necro_training', t:'冥法軍訓練場'}, {v:'elder_room', t:'格蘭肯神殿．長老之室'},
        {v:'town_elder_council', t:'長老會議廳'},   
        {v:'king_baranka_room', t:'魔獸君王之室'}, {v:'law_king_room', t:'法令君王之室'}, {v:'necro_king_room', t:'冥法君王之室'}, {v:'assassin_king_room', t:'暗殺君王之室'}
    ]},
    { key: 'rift', label: '時空裂痕', maps: [
        {v:'town_rift', t:'時空裂痕入口'}, {v:'thebes_desert', t:'底比斯 沙漠'}, {v:'thebes_pyramid', t:'底比斯 金字塔內部'}, {v:'thebes_temple', t:'底比斯 歐西里斯祭壇'},
        {v:'tikal_area', t:'提卡爾神廟地區'}, {v:'tikal_deep', t:'提卡爾神廟地區深處'}, {v:'tikal_altar', t:'提卡爾 庫庫爾坎祭壇'},
        {v:'sunrise_castle', t:'日出之國城墎'}, {v:'sunrise_east', t:'日出之國東之地'}, {v:'sunrise_west', t:'日出之國西之地'}, {v:'sunrise_north', t:'日出之國北之地'}
    ]},
    { key: 'sherine', label: '席琳神殿', maps: [
        {v:'town_sherine', t:'席琳神殿'}
    ]}
];

function mapEntryOf(v) { for (let c in MAP_CATEGORIES) { let e = MAP_CATEGORIES[c].find(x => x.v === v); if (e) return e; } return null; }

function mapRegionOf(v) {
    if (SIEGE_OUTER_INNER.includes(v)) return 'siege';
    if (CASTLE_EXTRA.includes(v)) return 'windwood';   
    for (let _ck in SIEGE_CITY) { if (SIEGE_CITY[_ck].castle === v) return _ck; }   
    if (typeof v === 'string' && (v.startsWith('pride_f') || v === 'pride_climb')) return 'tower';   
    if (v === 'rift_battle') return 'rift';   
    for (let r of MAP_REGIONS) { if (r.maps.some(m => m.v === v)) return r.key; }
    return null;
}

function regionMapList(rk) {
    if (rk === 'siege') return getSiegeAreas();
    let reg = MAP_REGIONS.find(r => r.key === rk); if (!reg) return [];
    let out = reg.maps.map(m => { let ce = mapEntryOf(m.v) || {}; return Object.assign({}, ce, { v: m.v, t: m.t || ce.t || m.v }); });
    
    if (reg.castleCity && siegeVictoryActive() && victoryCityCfg().key === reg.castleCity) {
        let _at = reg.castleAt || 0;
        out = out.slice(0, _at).concat(getCastleAreas(), out.slice(_at));
    }
    return out;
}

function regionHasVisible(rk) { return regionMapList(rk).some(m => !(m.classicHide && player.classicMode)); }

const SIEGE_CITY = {
    kent:     { key:'kent',     name:'肯特城', outer:'kent_outer', outerName:'肯特外門區', inner:'kent_inner', innerName:'肯特內城', castle:'town_kent_castle',     castleName:'肯特城', gate:'肯特城門', tower:'肯特守護塔' },
    windwood: { key:'windwood', name:'風木城', outer:'ww_outer',   outerName:'風木外門區', inner:'ww_inner',   innerName:'風木內城', castle:'town_windwood_castle', castleName:'風木城', gate:'風木城門', tower:'風木守護塔' },
    heine:    { key:'heine',    name:'海音城', outer:'heine_outer', outerName:'海音外門區', inner:'heine_inner', innerName:'海音內城', castle:'town_heine_castle', castleName:'海音城', gate:'海音城門', tower:'海音守護塔' }
};


let _castleOwnerCache = { playerRef:null, mode:null, ready:false, city:null };
let _castleOwnerChannel = null;
function _castleOwnerContext() {
    let p = (typeof player !== 'undefined') ? player : null;
    return { playerRef:p, mode:p && p.classicMode ? 'classic' : 'normal' };
}
function _castleOwnerCacheReady() {
    let ctx = _castleOwnerContext();
    return _castleOwnerCache.ready && _castleOwnerCache.playerRef === ctx.playerRef && _castleOwnerCache.mode === ctx.mode;
}
function _castleOwnerApply(city) {
    city = SIEGE_CITY[city] ? city : null;
    
    if (typeof player !== 'undefined' && player && player.guardsV2 && player.guardsV2.length) {
        let r = (typeof castleGuardRosterActive === 'function') ? castleGuardRosterActive() : null;
        if (!r || r.city !== city) player.guardsV2 = [];
    }
    return city;
}
function castleOwnerCity(force) {
    let ctx = _castleOwnerContext();
    if (!force && _castleOwnerCacheReady()) return _castleOwnerCache.city;
    let city = (ctx.playerRef && typeof clanGetCastleCity === 'function') ? clanGetCastleCity(ctx.playerRef) : null;
    _castleOwnerCache = { playerRef:ctx.playerRef, mode:ctx.mode, ready:true, city:_castleOwnerApply(city) };
    return _castleOwnerCache.city;
}
function ownsCastle(city) {
    return !!city && (window.__afkCastleWar ? window.__afkCastleWar.held().includes(city) : castleOwnerCity()===city);
}
function rememberCastleOwnerCity(city, broadcast) {
    let ctx = _castleOwnerContext();
    _castleOwnerCache = {
        playerRef:ctx.playerRef,
        mode:ctx.mode,
        ready:true,
        city:_castleOwnerApply(city)
    };
    if (broadcast !== false && _castleOwnerChannel) {
        try { _castleOwnerChannel.postMessage({ type:'castle-owner', mode:ctx.mode, city:_castleOwnerCache.city }); } catch (e) {}
    }
    return _castleOwnerCache.city;
}
try {
    if (typeof BroadcastChannel === 'function') {
        _castleOwnerChannel = new BroadcastChannel('fb5-castle-owner-v1');
        _castleOwnerChannel.onmessage = function(ev) {
            let data = ev && ev.data, ctx = _castleOwnerContext();
            if (!data || data.type !== 'castle-owner' || data.mode !== ctx.mode) return;
            rememberCastleOwnerCity(data.city, false);
        };
    }
} catch (e) { _castleOwnerChannel = null; }
function siegeCityCfg() { return SIEGE_CITY[(player.siege && player.siege.city) || 'kent']; }   
function victoryCityCfg() {
    let city = castleOwnerCity();
    return SIEGE_CITY[city] || SIEGE_CITY.kent;
}   
const SIEGE_OUTER_INNER = ['kent_outer', 'kent_inner', 'ww_outer', 'ww_inner', 'heine_outer', 'heine_inner'];
const SIEGE_CASTLES = ['town_kent_castle', 'town_windwood_castle', 'town_heine_castle'];


const CASTLE_EXTRA = ['windwood_dungeon'];   

function getCastleAreas() {
    if (!siegeVictoryActive()) return [];
    let c = victoryCityCfg();
    if (c.key === 'windwood') return [{v:'town_windwood_castle', t:'風木城'}, {v:'windwood_dungeon', t:'風木地監', c:'#34d399'}];
    return [{v:c.castle, t:c.castleName}];
}
function mapCategoryOf(v) {
    if (SIEGE_OUTER_INNER.includes(v)) return 'siege';
    if (SIEGE_CASTLES.includes(v) || CASTLE_EXTRA.includes(v)) return 'castle';
    if (typeof v === 'string' && (v.startsWith('pride_f') || v === 'pride_climb')) return 'tower';   
    if (v === 'rift_battle') return 'rift';   
    for (let cat in MAP_CATEGORIES) { if (MAP_CATEGORIES[cat].some(m => m.v === v)) return cat; }
    return 'wild';
}
function isSiegeArea(v) { return SIEGE_OUTER_INNER.includes(v); }
function getSiegeAreas() {
    let s = player.siege || {};
    let c = siegeCityCfg();
    if (s.gateKilled) return [{v:c.inner, t:c.innerName}];   
    return [{v:c.outer, t:c.outerName}, {v:c.inner, t:c.innerName + '（需先攻破城門）', disabled:true, c:'#64748b'}];
}
function rebuildMapCategoryOptions() {
    let catSel = document.getElementById('map-category'); if (!catSel) return;
    let opts = [];
    if (player.siege && player.siege.active) opts.push(['siege','攻城']);   
    MAP_REGIONS.forEach(r => { if (r.key === 'giran_floors' && (document.documentElement.dataset.playMode === 'dimension')     && !r.maps.some(m => m.v === mapState.current)) return;         if (regionHasVisible(r.key)) opts.push([r.key, r.label]); });   
    let prevCat = catSel.value;
    catSel.innerHTML = opts.map(o => `<option value="${o[0]}">${o[1]}</option>`).join('');
    
    let keepCat = opts.some(o => o[0] === prevCat) ? prevCat : (typeof mapState !== 'undefined' && mapState.current ? mapRegionOf(mapState.current) : '');
    if (keepCat && opts.some(o => o[0] === keepCat)) catSel.value = keepCat;
}


function prideHasTalisman(tier, kinds) {
    let allow = kinds || ['pass', 'dom', 'scroll'];
    return player.inv.some(i => { let d = DB.items[i.id]; return d && d.prideTier === tier && d.prideKind && allow.includes(d.prideKind) && (i.cnt || 1) >= 1; });
}
function mapOptDisabled(m) {
    if(m.giranFloor && !window.GiranGates?.accessible(m.v))return true;
    if (m.disabled) return true;
    
    
    if (m.v && !String(m.v).startsWith('town_') && typeof mercRoleSafeAreaOnly === 'function' && mercRoleSafeAreaOnly()) return true;
    if (m.classicHide && player.classicMode) return true;   
    if (m.needKey && !player.inv.some(i => i.id === m.needKey && (i.cnt || 1) >= 1)) return true;   
    
    if (m.questReq === 'demonTemple' && !player.demonTempleOpen) return true;   
    if (m.keyHoldReq && !player.inv.some(i => i.id === m.keyHoldReq && (i.cnt || 1) >= 1)) return true;   
    if (m.affinityReq && (player.flameAffinity || 0) < m.affinityReq) return true;   
    if (m.prideReq === 'jenis' && !player.prideBeatJenis) return true;
    if (typeof m.prideReq === 'number' && !prideHasTalisman(m.prideReq)) return true;
    return false;
}
function populateMapSelect(cat) {
    let sel = document.getElementById('map-select'); if (!sel) return;
    sel.innerHTML = '';
    let list = regionMapList(cat);
    list.forEach(m => {
        if (m.classicHide && player.classicMode) return;   
        let o = document.createElement('option');
        o.value = m.v; o.textContent = m.t;
        if (mapOptDisabled(m)) { o.disabled = true; o.style.color = '#64748b'; }
        else if (m.c) o.style.color = m.c;
        sel.appendChild(o);
    });
}
function onMapCategoryChange() {
    
    let cat = document.getElementById('map-category').value;
    populateMapSelect(cat);
    let list = regionMapList(cat);
    let firstOk = list.find(m => !mapOptDisabled(m));
    
    let remembered = player.lastMapByCat && player.lastMapByCat[cat];
    let target = (remembered && list.some(m => m.v === remembered && !mapOptDisabled(m))) ? remembered : (firstOk ? firstOk.v : null);
    if (target) {
        document.getElementById('map-select').value = target;
        changeMap();   
    }
    
    else if (typeof mercRoleSafeAreaOnly === 'function' && mercRoleSafeAreaOnly() && typeof mercenaryRoleNotifySafeAreaOnly === 'function') mercenaryRoleNotifySafeAreaOnly();
}
function setMapSelectors(mapKey) {
    if (mapKey === 'twisted_spacetime') mapKey = 'town_sherine';
    
    rebuildMapCategoryOptions();
    let cat = mapRegionOf(mapKey);   
    let catSel = document.getElementById('map-category'); if (catSel) catSel.value = cat;
    populateMapSelect(cat);
    let sel = document.getElementById('map-select');
    if (sel) sel.value = mapKey;
    updatePrideFloorIndicator();
    updateMercRoleHint();
}


function updateMercRoleHint() {
    let el = document.getElementById('merc-role-hint'); if (!el) return;
    let on = (typeof mercRoleSafeAreaOnly === 'function') && mercRoleSafeAreaOnly();
    el.classList.toggle('hidden', !on);
}
function syncMapSelectors() { setMapSelectors(mapState.current); }




var _cddSel = null;
var _cddOpenTs = 0;




function _cddFresh() { return (Date.now() - _cddOpenTs) < 300; }
function _cddClose() {
    var p = document.getElementById('cdd-pop'); if (p) p.remove();
    _cddSel = null;
    document.removeEventListener('click', _cddOutside, true);
    document.removeEventListener('keydown', _cddKey, true);
    document.removeEventListener('scroll', _cddScroll, true);
}
function _cddOutside(e) {
    if (_cddFresh()) return;                                                
    var p = document.getElementById('cdd-pop'); if (!p) return;
    if (p.contains(e.target)) return;                                       
    if (_cddSel && (e.target === _cddSel || _cddSel.contains(e.target))) return;   
    _cddClose();
}
function _cddKey(e) { if (e.key === 'Escape') _cddClose(); }



function _cddPositionPop(pop, r) {
    pop.style.left = r.left + 'px'; pop.style.top = (r.bottom + 2) + 'px'; pop.style.minWidth = r.width + 'px';
    var pr = pop.getBoundingClientRect();
    if (pr.bottom > window.innerHeight - 4) pop.style.top = Math.max(4, r.top - pr.height - 2) + 'px';   
    if (pr.right > window.innerWidth - 4) pop.style.left = Math.max(4, window.innerWidth - pr.width - 4) + 'px';   
}
function _cddScroll() {
    if (!_cddSel) return;
    var pop = document.getElementById('cdd-pop'); if (!pop) return;
    if (!document.body.contains(_cddSel)) { _cddClose(); return; }   
    var r = _cddSel.getBoundingClientRect();
    if (!_cddFresh() && (r.bottom <= 0 || r.top >= window.innerHeight || (r.width === 0 && r.height === 0))) { _cddClose(); return; }   
    _cddPositionPop(pop, r);   
}
function openCustomSelectPopup(sel) {
    if (_cddSel === sel) { _cddClose(); return; }   
    _cddClose();
    if (!sel.options || !sel.options.length) return;
    _cddSel = sel;
    _cddOpenTs = Date.now();   
    var r = sel.getBoundingClientRect();
    var pop = document.createElement('div');
    pop.id = 'cdd-pop'; pop.className = 'cdd-pop';
    pop.style.minWidth = r.width + 'px';
    Array.prototype.forEach.call(sel.options, function (o, idx) {
        var row = document.createElement('div');
        row.className = 'cdd-opt' + (o.disabled ? ' cdd-disabled' : '') + (idx === sel.selectedIndex ? ' cdd-sel' : '');
        row.textContent = o.textContent;
        if (o.style && o.style.color) row.style.color = o.style.color;
        if (!o.disabled) row.addEventListener('click', function () {
            if (_cddFresh()) return;   
            if (sel.value !== o.value) { sel.value = o.value; sel.dispatchEvent(new Event('change', { bubbles: true })); }
            _cddClose();
        });
        pop.appendChild(row);
    });
    document.body.appendChild(pop);
    _cddPositionPop(pop, r);   
    setTimeout(function () {
        document.addEventListener('click', _cddOutside, true);
        document.addEventListener('keydown', _cddKey, true);
        document.addEventListener('scroll', _cddScroll, true);
    }, 0);
}
document.addEventListener('mousedown', function (e) {
    if (e.button !== 0) return;
    if (!document.documentElement.classList.contains('pkg-build')) return;   
    var s = e.target;
    if (s && s.tagName === 'SELECT' && !s.multiple && !s.disabled) {   
        e.preventDefault();   
        openCustomSelectPopup(s);
    }
}, true);
function _cddWinClose() { if (_cddFresh()) return; _cddClose(); }   
window.addEventListener('resize', _cddWinClose);
window.addEventListener('blur', _cddWinClose);

const SANCTUARY_MAP_NAMES = { dark_elf_sanctuary: '黑暗妖精聖地', cursed_dark_elf_sanctuary: '受詛咒的黑暗妖精聖地', collapsed_elder_council_hall: '崩壞的長老會議廳' };

function updatePrideFloorIndicator() {
    let ind = document.getElementById('pride-floor-indicator');
    let sel = document.getElementById('map-select');
    let cat = document.getElementById('map-category');
    if (!ind) return;
    let cur = mapState.current;
    if (state.prideClimb && typeof cur === 'string' && cur.indexOf('pride_f') === 0) {
        let n = state.prideFloor || parseInt((cur.match(/pride_f(\d+)/) || [])[1]) || 2;
        ind.textContent = '傲慢之塔 ' + n + ' 樓';
        ind.classList.remove('hidden');
        if (sel) sel.classList.add('hidden');
        if (cat) cat.classList.remove('hidden');   
    } else if (state.oblivion && (cur === 'oblivion_travel' || cur === 'oblivion_island')) {
        ind.textContent = (cur === 'oblivion_island') ? '遺忘之島' : '遺忘之島途中';
        ind.classList.remove('hidden');
        if (sel) sel.classList.add('hidden');
        if (cat) cat.classList.add('hidden');   
    } else if (state.riftRun && cur === 'rift_battle') {
        let _se = Math.floor((Date.now() - (state.riftStartMs || Date.now())) / 1000);
        ind.textContent = '🌀 時空裂痕 ' + fmtPrideTime(_se * 1000);
        ind.classList.remove('hidden');
        if (sel) sel.classList.add('hidden');
        if (cat) cat.classList.add('hidden');   
    } else if (isHiddenArea(cur)) {
        ind.textContent = '🏛️ ' + HIDDEN_AREA_NAMES[cur];   
        ind.classList.remove('hidden');
        if (sel) sel.classList.add('hidden');
        if (cat) cat.classList.add('hidden');
    } else if (state.antharas && typeof ANTHARAS_AREA_NAMES !== 'undefined' && ANTHARAS_AREA_NAMES[cur]) {
        ind.textContent = '🐉 ' + ANTHARAS_AREA_NAMES[cur];   
        ind.classList.remove('hidden');
        if (sel) sel.classList.add('hidden');
        if (cat) cat.classList.add('hidden');
    } else if (cur === 'arena_pvp') {
        ind.textContent = '⚔️ 決鬥競技場';   
        ind.classList.remove('hidden');
        if (sel) sel.classList.add('hidden');
        if (cat) cat.classList.add('hidden');
    } else if (SANCTUARY_MAP_NAMES[cur]) {
        ind.textContent = SANCTUARY_MAP_NAMES[cur];   
        ind.classList.remove('hidden');
        if (sel) sel.classList.add('hidden');
        if (cat) cat.classList.add('hidden');
    } else {
        ind.classList.add('hidden');
        if (sel) sel.classList.remove('hidden');
        if (cat) cat.classList.remove('hidden');   
    }
}
function getHomeTown() {
    
    if (player.cls === 'royal') return 'town_talking';   
    if (player.bloodPledge === 'esti') return 'town_heine';
    if (player.bloodPledge === 'tros') return 'town_oren';
    if (player.cls === 'dark') return 'town_silent';   
    if (player.cls === 'illusion') return 'town_hyperia';   
    if (player.cls === 'dragon') return 'town_behemoth';   
    if (player.cls === 'warrior') return 'town_heine';   
    if (player.cls === 'mage') return 'town_talking';
    if (player.cls === 'elf') return 'town_elf';
    return 'town_silver_knight';
}


function getLastTown() {
    let t = player && player.lastTownVisited;
    if (!t || typeof t !== 'string' || !t.startsWith('town_') || !(DB.towns[t] || DB.maps[t])) return getHomeTown();
    if (window.GiranGates && DB.towns[t]) return GiranGates.unownedCastleVillage(t)||t;
    const city=Object.values(SIEGE_CITY).find(c=>c.castle===t);
    return city&&!ownsCastle(city.key)?getHomeTown():t;
}
function returnToTown(toCastle=false) {
    if(player.dead||document.body.classList.contains('giran-guest'))return;
    const castle=toCastle===true&&(window.__afkCastleWar?.homeCity()||castleOwnerCity());
    if(toCastle===true&&(!SIEGE_CITY[castle]||!ownsCastle(castle))){logSys('目前沒有可返回的血盟城堡。');return;}
    if (state.riftRun && mapState.current === 'rift_battle') { logSys('<span class="text-violet-300">扭曲的時空緊緊纏繞著你，無法回村——唯有戰死方能離開時空裂痕。</span>'); return; }   
    
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        logSys('你目前無法行動（石化／麻痺／冰凍／暈眩），無法回村。');
        return;
    }
    let _wasKingRoom = !!KING_ROOMS[mapState.current];   
    let _kingRegion = _wasKingRoom && typeof mapRegionOf === 'function' ? mapRegionOf(mapState.current) : null;   
    if (state.oblivion) { state.oblivion = null; state._oblivionAdvance = false; }   
    if (state.antharas) { state.antharas = 0; state._antAdvance = false; logSys('你離開了侵蝕的安塔瑞斯巢穴（挑戰失敗不消耗每日次數，隨時可再次挑戰）。'); }   
    const target=castle?SIEGE_CITY[castle].castle:(window.GiranGates?.homeDestination()||getHomeTown());
    setMapSelectors(target);
    changeMap();   
    if(mapState.current!==target)return false;
    
    
    
    if (_wasKingRoom) { if (!player.lastMapByCat) player.lastMapByCat = {}; if (_kingRegion) delete player.lastMapByCat[_kingRegion]; saveGame(); }
    return true;
}






function _hkInGame() {
    let gs = document.getElementById('game-screen');
    return !!(gs && !gs.classList.contains('hidden') && typeof player !== 'undefined' && player && player.cls);
}
function _hkTyping(el) {
    if (!el) return false;
    let tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
}

function _hkSwitchTab(name) {
    let btn = document.querySelector('[onclick*="switchTab(\'' + name + '\'"]');
    if (btn && typeof switchTab === 'function') switchTab(name, btn);
}

function hotkeyCycleInventory() {
    let order = ['weapons', 'armors', 'items'];
    let cur = order.findIndex(id => { let e = document.getElementById('tab-' + id); return e && !e.classList.contains('hidden'); });
    _hkSwitchTab(order[(cur < 0) ? 0 : (cur + 1) % order.length]);
}

function returnToPledgeBase() { return returnToTown(); }
if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('keydown', function (e) {
        if (!_hkInGame() || _hkTyping(e.target)) return;
        if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey) {   
            let k = (e.key || '').toLowerCase();
            if (k === 's') { e.preventDefault(); _hkSwitchTab('skill'); return; }
            if (k === 'a') { e.preventDefault(); _hkSwitchTab('equip'); return; }
            if (k === 'b') { e.preventDefault(); if (typeof openCollectionPanel === 'function') openCollectionPanel(); return; }
            if (k === 'c') {
                let sel = (typeof window.getSelection === 'function') ? String(window.getSelection() || '') : '';
                if (sel) return;   
                e.preventDefault(); returnToPledgeBase(); return;
            }
            return;
        }
        if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); hotkeyCycleInventory(); }
    }, false);
}


function departToLastBattle() {
    if(player.dead)return;
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        logSys('你目前無法行動（石化／麻痺／冰凍／暈眩），無法出發。');
        return;
    }
    if (isHiddenArea(player.lastBattleMap)) { enterHiddenArea(player.lastBattleMap); return; }   
    let tgt = player.lastBattleMap;
    if (tgt === 'rift_battle') { logSys('<span class="text-violet-300">扭曲的時空已經崩塌消失，沒有可以出發的地圖。</span>'); return; }   
    
    if (tgt && SIEGE_OUTER_INNER.includes(tgt) && !(player.siege && player.siege.active)) {
        tgt = 'training';
        player.lastBattleMap = 'training';
    }
    
    if (tgt && CASTLE_EXTRA.includes(tgt) && !siegeVictoryActive()) {
        tgt = 'training';
        player.lastBattleMap = 'training';
    }
    
    
    
    if (tgt && typeof tgt === 'string' && tgt.startsWith('pride_')) {
        let _mt = tgt.match(/^pride_(\d+)_\d+$/);
        let _tier = _mt ? parseInt(_mt[1]) : null;
        if (_tier && _tier >= 11 && DB.maps[tgt] && prideHasTalisman(_tier, ['pass', 'dom'])) {
            setMapSelectors(tgt); changeMap(); return;   
        }
        setMapSelectors('town_pride');
        changeMap();
        return;
    }
    
    if (tgt === 'oblivion_travel' || tgt === 'oblivion_island') {
        logSys('<span class="text-slate-400">沒有可出發地圖，請至海音找依斯巴搭船前往遺忘之島。</span>');
        return;
    }
    if (!tgt || (!DB.maps[tgt] && !KING_ROOMS[tgt])) { logSys('<span class="text-slate-400">尚無上一張戰鬥地圖，請從地圖選單選擇前往。</span>'); return; }
    if (KING_ROOMS[tgt]) {   
        let _kk = KING_ROOMS[tgt].key || 'item_king_key';
        if (!player.inv.some(i => i.id === _kk && (i.cnt || 1) >= 1)) {
            logSys(`<span class="text-red-400">鑰匙不足，無法進入${KING_ROOMS[tgt].name || '軍王之室'}。</span>`);
            return;
        }
    }
    setMapSelectors(tgt);
    if (document.getElementById('map-select').value !== tgt) {   
        syncMapSelectors();
        logSys('<span class="text-slate-400">上一張戰鬥地圖目前無法前往。</span>');
        return;
    }
    changeMap();   
}


function openSiegeSelect(faction, targetEl) {
    let s = player.siege || {};
    let clan = (typeof clanGetModeInfo === 'function') ? clanGetModeInfo(player) : null;
    if (!clan) { alert('你尚未加入血盟，無法宣布攻城戰。'); return; }
    if (typeof clanCanSiege === 'function' && !clanCanSiege(player)) { alert('此模式沒有創立血盟的王族，無法攻城。'); return; }
    if (s.active) { alert('攻城戰正在進行中！'); return; }
    faction = clan.faction;
    let held = rememberCastleOwnerCity(clan.castle);
    let choice = (city, label, style) => {
        let defender = typeof npcClanCastleDefender === 'function' ? npcClanCastleDefender(city, player) : null;
        let defenderText = defender ? `<span class="block text-xs font-normal mt-1">守城血盟：${typeof clanEsc === 'function' ? clanEsc(defender.name) : defender.name}</span>` : '';
        return held === city
            ? `<button class="btn flex-1 py-4 text-lg font-bold bg-slate-700 border-slate-500 text-slate-400 opacity-60 cursor-not-allowed" disabled>${label}<span class="block text-xs font-normal mt-1">目前持有</span></button>`
            : `<button class="btn flex-1 py-4 text-lg font-bold ${style}" onclick="startSiege('${faction}','${city}')">${label}${defenderText}</button>`;
    };
    let el = targetEl || document.getElementById('interaction-content'); if (!el) return;
    el.innerHTML = `
        <div class="flex flex-col gap-4 p-2 items-center text-center">
            <div class="text-amber-200 font-bold text-lg">⚔ 宣布攻城戰</div>
            <div class="bg-slate-800/70 border border-red-700/60 rounded p-3 text-sm text-slate-300 leading-relaxed">
                限時 30 分鐘。<br>
                攻城戰<span class="text-emerald-300 font-bold">不設冷卻</span>，不論勝負皆可隨時再次宣戰。
            </div>
            <div class="text-slate-300 text-sm">選擇要攻打的城池：</div>
            <div class="flex gap-3 w-full">
                ${choice('kent', '🏰 肯特城', 'bg-red-900 hover:bg-red-800 border-red-500')}
                ${choice('windwood', '🌲 風木城', 'bg-emerald-900 hover:bg-emerald-800 border-emerald-500')}
            </div>
            <div class="flex w-full">${choice('heine', '🌊 海音城', 'bg-sky-900 hover:bg-sky-800 border-sky-400 text-sky-100')}</div>
        </div>`;
}
function startSiege(faction, city) {
    city = SIEGE_CITY[city] ? city : 'kent';
    let cfg = SIEGE_CITY[city];
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(cfg.outer)) return;
    let s = player.siege || (player.siege = { active:false, city:'kent', gateKilled:false, towerKilled:false, endTime:0, kills:0, result:null, cooldownUntil:0, accCdUntil:0 });
    let clan = (typeof clanGetModeInfo === 'function') ? clanGetModeInfo(player) : null;
    if (!clan) { alert('你尚未加入血盟，無法宣布攻城戰。'); return; }
    if (typeof clanCanSiege === 'function' && !clanCanSiege(player)) { alert('此模式沒有創立血盟的王族，無法攻城。'); return; }
    if (s.active) { alert('攻城戰正在進行中！'); return; }
    let held = rememberCastleOwnerCity(clan.castle);
    
    if (held === city) { alert(`你的血盟目前已持有${cfg.name}。`); return; }
    if (!confirm(`確定要對【${cfg.name}】宣戰嗎？限時 30 分鐘。`)) return;
    if (typeof castleGuardsOnSiegeDeclared === 'function') castleGuardsOnSiegeDeclared();   
    let accCdUntil = Number(s.accCdUntil) || 0;
    let _defender = typeof npcClanCastleDefender === 'function' ? npcClanCastleDefender(city, player) : null;
    player.siege = { active:true, city:city, gateKilled:false, towerKilled:false, endTime: Date.now() + 30*60*1000, kills:0, result:null, cooldownUntil:0, accCdUntil:accCdUntil, npcDefenderClanId:_defender ? _defender.id : null };
    let _defenderMsg = _defender ? `守城方為 NPC 血盟【${typeof clanEsc === 'function' ? clanEsc(_defender.name) : _defender.name}】，敵軍重生速度加倍。` : '';
    logSys(`⚔ <span class="text-red-300 font-bold">攻城戰開始！</span>限時 30 分鐘。${_defenderMsg}攻破【${cfg.gate}】後進攻【${cfg.innerName}】，於時限內擊殺【${cfg.tower}】即可獲勝！`);
    setMapSelectors(cfg.outer);
    changeMap(true);
    updateUI();
}
function endSiege(result) {
    let s = player.siege; if (!s || !s.active) return;
    let _npcDefenderClanId = s.npcDefenderClanId || null;
    s.active = false; s.result = result;
    s.endTime = Date.now();   
    s.cooldownUntil = 0;   
    delete s.rewardPending;
    delete s.victoryUntil;
    delete s.victoryCity;
    let _cfg = siegeCityCfg();
    if (result === 'win') {
        let setResult = (typeof clanSetCastle === 'function') ? clanSetCastle(_cfg.key) : { ok:false };
        if (setResult && setResult.ok) {
            rememberCastleOwnerCity(_cfg.key);   
            if (typeof npcClanOnSiegeResult === 'function') npcClanOnSiegeResult(_cfg.key, 'win', _npcDefenderClanId);
            let replaced = setResult.previous && setResult.previous !== _cfg.key && SIEGE_CITY[setResult.previous] ? `，原有的${SIEGE_CITY[setResult.previous].castleName}已放棄` : '';
            logSys(`🏆🏰 <span class="text-yellow-300 font-bold">攻城獲勝！</span>血盟已永久佔領${_cfg.castleName}${replaced}。同模式所有角色可使用城堡、全商店 8 折，回村按鈕改為回城。`);
        } else {
            rememberCastleOwnerCity(typeof clanGetCastleCity === 'function' ? clanGetCastleCity(player) : null);
            logSys('<span class="text-red-400 font-bold">攻城獲勝，但城堡共用資料寫入失敗。</span>攻城已無冷卻，可立即再次宣戰重試佔領。');
        }
    } else {
        rememberCastleOwnerCity(typeof clanGetCastleCity === 'function' ? clanGetCastleCity(player) : null);
        if (typeof npcClanOnSiegeResult === 'function') npcClanOnSiegeResult(_cfg.key, 'lose', _npcDefenderClanId);
        logSys(`🏰 <span class="text-slate-300 font-bold">攻城失敗…</span>時間到，未能攻下${_cfg.tower}。`);
    }
    { let timer = document.getElementById('siege-timer'); if (timer) timer.classList.add('hidden'); }   
    
    
    
    let _dest = (result === 'win' && siegeVictoryActive() && victoryCityCfg().castle) ? victoryCityCfg().castle : getHomeTown();
    setMapSelectors(_dest);
    changeMap(true);
    updateUI();
    saveGame();   
}
function siegeTick() {
    let s = player.siege;
    if (mapState.current && CASTLE_EXTRA.includes(mapState.current) && !(s && s.active) && (!siegeVictoryActive() || victoryCityCfg().key !== 'windwood')) {
        logSys('<span class="text-amber-300 font-bold">血盟目前未持有風木城，城堡狩獵區不再開放，你被送回村莊。</span>');
        setMapSelectors(getHomeTown());
        changeMap(true);
        updateUI();
        saveGame();
        return;
    }
    let timer = document.getElementById('siege-timer');
    if (!s || !s.active) { if (timer) timer.classList.add('hidden'); return; }
    if (timer) {
        let rem = Math.max(0, (s.endTime || 0) - Date.now());
        let mm = Math.floor(rem / 60000), ss = Math.floor((rem % 60000) / 1000);
        timer.textContent = `⚔ 攻城剩餘 ${mm}:${String(ss).padStart(2, '0')}`;
        timer.classList.remove('hidden');
    }
    if (!s.towerKilled && Date.now() >= (s.endTime || 0)) endSiege('lose');
}
function saveSiegeBossHp() {
    if (!player.siege) return;
    let c = siegeCityCfg();
    (mapState.mobs || []).forEach(m => {
        if (!m) return;
        if (m.n === c.gate) player.siege.gateHp = m.curHp;
        if (m.n === c.tower) player.siege.towerHp = m.curHp;
    });
}
function handleSiegeKill(mob) {
    let s = player.siege;
    if (!s || !s.active || !mob || !mob.siegeEnemy) return;
    let c = siegeCityCfg();
    s.kills = (s.kills || 0) + 1;
    if (mob.n === c.gate && !s.gateKilled) {
        s.gateKilled = true;
        logSys(`🏰 <span class="text-yellow-300 font-bold">${c.gate}已被攻破！</span>${c.innerName}已開啟，${c.outerName}關閉。`);
        setMapSelectors(c.inner);
        changeMap(true);
    } else if (mob.n === c.tower && !s.towerKilled) {
        s.towerKilled = true;
        endSiege('win');
    }
}
function siegeVictoryActive() { return !!castleOwnerCity(); }
function shopPrice(base) { return siegeVictoryActive() ? Math.floor((base || 0) * 0.8) : (base || 0); }
function ismaelAccCooldownMs() { return Math.max(0, Number(player.siege && player.siege.accCdUntil) - Date.now()); }
function ismaelAccAvailable() { return ismaelAccCooldownMs() <= 0; }
function ismaelAccCooldownText() {
    let ms = ismaelAccCooldownMs();
    if (ms <= 0) return '';
    let h = Math.floor(ms / 3600000), m = Math.ceil((ms % 3600000) / 60000);
    return `${h} 小時 ${m} 分`;
}
let _obelSel = { map: '', mob: '' };
let _activePanel = null;   
function startPanelRefresh() {
    if(window._panelRefreshTimer) return;
    window._panelRefreshTimer = setInterval(() => {
        let cont = document.getElementById('town-interaction-container');
        let el = document.getElementById('interaction-content');
        if(!cont || cont.classList.contains('hidden') || !el || !_activePanel) return;
        if(_activePanel === 'obel') {
            if(player.tracking && player.tracking.until > Date.now()) renderObelNPC(el);   
        }
    }, 60000);
}






const OBEL_EXTRA_MAPS = [
    { v: 'oblivion_travel', t: '遺忘之島途中' }, { v: 'oblivion_island', t: '遺忘之島' },
    { v: 'windwood_dungeon', t: '風木地監' }
];
function obelMapList() {
    let out = [];
    ['wild', 'dungeon', 'special', 'rift', 'pirate_island'].forEach(cat => {
        (MAP_CATEGORIES[cat] || []).forEach(e => {
            if(DB.maps[e.v] && !PURE_BOSS_MAPS.includes(e.v) && e.v.indexOf('town_') !== 0) out.push({ v: e.v, t: e.t });
        });
    });
    OBEL_EXTRA_MAPS.forEach(e => { if(DB.maps[e.v]) out.push({ v: e.v, t: e.t }); });
    [11, 21, 31, 41, 51, 61, 71, 81, 91].forEach(N => {   
        let _pv = 'pride_' + N + '_' + (N + 9);
        if(DB.maps[_pv] && typeof prideHasTalisman === 'function' && prideHasTalisman(N, ['dom'])) out.push({ v: _pv, t: '傲慢之塔' + N + '~' + (N + 9) + '樓' });
    });
    return out;
}
function renderObelNPC(div) {
    _activePanel = 'obel'; startPanelRefresh();
    let tr = player.tracking;
    if(tr && tr.until > Date.now()) {
        let leftMs = tr.until - Date.now();
        let h = Math.floor(leftMs / 3600000), m = Math.floor((leftMs % 3600000) / 60000);
        let mapName = (obelMapList().find(x => x.v === tr.map) || {}).t || tr.map;
        let mobName = (DB.mobs[tr.mob] || {}).n || tr.mob;
        div.innerHTML = `
        <div class="flex flex-col gap-3 p-1">
            <div class="text-slate-300 text-sm leading-relaxed">奧貝勒：我正在為你追蹤獵物。</div>
            <div class="bg-slate-800/60 border border-slate-600 rounded p-3 text-sm text-slate-200 leading-relaxed">
                追蹤目標：<span class="text-amber-300 font-bold">${mobName}</span><br>
                追蹤地區：<span class="text-sky-300">${mapName}</span><br>
                剩餘時間：<span class="text-green-400 font-bold">${h} 時 ${m} 分</span><br>
                <span class="text-xs text-slate-400">前往該地區時，每次出怪有 50% 機率為追蹤目標。</span>
            </div>
            <button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-4 font-bold" onclick="obelCancelTracking()">取消追蹤（剩 ${h} 時 ${m} 分）</button>
        </div>`;
        return;
    }
    let maps = obelMapList().filter(x => (DB.maps[x.v] || []).some(id => DB.mobs[id] && !DB.mobs[id].boss));   
    let mapOpts = '<option value="">— 選擇地區 —</option>' + maps.map(x => `<option value="${x.v}" ${_obelSel.map === x.v ? 'selected' : ''}>${x.t}</option>`).join('');
    let mobHtml = '';
    if(_obelSel.map && DB.maps[_obelSel.map]) {
        mobHtml = DB.maps[_obelSel.map].map(id => {
            let mb = DB.mobs[id]; if(!mb) return '';
            if(mb.boss) {
                return `<label class="flex items-center gap-2 py-1 px-2 rounded opacity-50 cursor-not-allowed"><input type="checkbox" disabled> <span class="${getMobColor(mb.lv)}">${mb.n}</span> <span class="text-xs text-slate-500">Lv${mb.lv}</span> <span class="text-xs text-red-400">（頭目無法追蹤）</span></label>`;
            }
            let checked = _obelSel.mob === id;
            return `<label class="flex items-center gap-2 cursor-pointer py-1 px-2 rounded ${checked ? 'bg-sky-900/50' : ''}"><input type="checkbox" ${checked ? 'checked' : ''} onclick="onObelMobToggle('${id}')"> <span class="${getMobColor(mb.lv)}">${mb.n}</span> <span class="text-xs text-slate-500">Lv${mb.lv}</span></label>`;
        }).join('');
    }
    let canStart = !!_obelSel.mob;
    div.innerHTML = `
        <div class="flex flex-col gap-3 p-1">
            <div class="text-slate-300 text-sm leading-relaxed">奧貝勒：你想搜索哪一頭魔物？花費 100,000 金幣就能幫你追蹤。</div>
            <select class="w-full bg-slate-900 border border-slate-600 text-white px-2 py-2 rounded text-sm" onchange="onObelMapChange(this.value)">${mapOpts}</select>
            ${_obelSel.map ? `<div class="bg-slate-800/40 border border-slate-700 rounded p-2 max-h-60 overflow-y-auto flex flex-col gap-0.5">${mobHtml || '<span class="text-slate-500 text-sm">此地區無可追蹤的怪物</span>'}</div>` : ''}
            <button class="btn ${canStart ? 'bg-red-700 hover:bg-red-600 border-red-500' : 'bg-slate-600 border-slate-500 opacity-60 cursor-not-allowed'} py-2 px-4 font-bold" ${canStart ? '' : 'disabled'} onclick="obelStartTracking()">開始追蹤（消耗 100,000 金幣）</button>
        </div>`;
}
function onObelMapChange(v) { _obelSel.map = v; _obelSel.mob = ''; let el = document.getElementById('interaction-content'); if(el) renderObelNPC(el); }
function onObelMobToggle(id) { if(DB.mobs[id] && DB.mobs[id].boss) return; _obelSel.mob = (_obelSel.mob === id) ? '' : id; let el = document.getElementById('interaction-content'); if(el) renderObelNPC(el); }
function obelStartTracking() {
    if(!_obelSel.mob || !_obelSel.map) return;
    const TRACKING_GOLD_COST = 100000;
    if ((player.gold || 0) < TRACKING_GOLD_COST) { alert(`金幣不足，追蹤需要 ${TRACKING_GOLD_COST.toLocaleString()} 金幣。`); return; }
    player.gold -= TRACKING_GOLD_COST;
    player.tracking = { map: _obelSel.map, mob: _obelSel.mob, until: Date.now() + 8 * 3600 * 1000 };
    _obelSel = { map: '', mob: '' };
    renderTabs(); saveGame();
    logSys(`花費 ${TRACKING_GOLD_COST.toLocaleString()} 金幣，奧貝勒開始追蹤 <span class="text-amber-300 font-bold">${(DB.mobs[player.tracking.mob] || {}).n}</span>，持續 8 小時。`);
    let el = document.getElementById('interaction-content'); if(el) renderObelNPC(el);
    updateUI();
}
function obelCancelTracking() {
    if(!confirm('確定要取消追蹤嗎？（已支付的金幣不會退還）')) return;
    player.tracking = null;
    saveGame();
    logSys('已取消追蹤。');
    let el = document.getElementById('interaction-content'); if(el) renderObelNPC(el);
}
function renderIsmaelExchange(el) {
    let sw = invCountId('scroll_weapon'), sa = invCountId('scroll_armor');   
    let swc = invCountId('scroll_weapon_c'), sac = invCountId('scroll_armor_c');
    let accOk = ismaelAccAvailable();
    let accTxt = accOk ? '' : `（購買冷卻尚餘 ${ismaelAccCooldownText()}）`;
    el.innerHTML = `
        <div class="flex flex-col gap-3 p-1">
            <div class="text-slate-300 text-sm leading-relaxed">伊賽馬利：需要稀有的卷軸嗎？我這裡能交換（背包與倉庫的卷軸皆可使用）。</div>
            ${(typeof trialQtyBar === 'function') ? trialQtyBar() : ''}
            <div class="text-xs text-slate-400 -mt-2">🆕 兌換數量共用上方數量列，並自動以「可負擔上限」為準（飾品卷軸購買除外）。</div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">100 張 <span class="text-sky-300">對武器施法的卷軸</span> → 1 張 <span class="text-amber-300 font-bold">祝福的 對武器施法的卷軸</span><br><span class="text-xs text-slate-400">持有：${sw} 張（無次數限制）</span></div>
                <button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-4 font-bold shrink-0" onclick="ismaelExchange('weapon')">兌換</button>
            </div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">100 張 <span class="text-sky-300">對盔甲施法的卷軸</span> → 1 張 <span class="text-amber-300 font-bold">祝福的 對盔甲施法的卷軸</span><br><span class="text-xs text-slate-400">持有：${sa} 張（無次數限制）</span></div>
                <button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-4 font-bold shrink-0" onclick="ismaelExchange('armor')">兌換</button>
            </div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">100 張 <span class="text-sky-300">對武器施法的卷軸</span> → 1 張 <span class="c-cursed">詛咒的 對武器施法的卷軸</span><br><span class="text-xs text-slate-400">持有：${sw} 張（無次數限制）</span></div>
                <button class="btn bg-purple-800 hover:bg-purple-700 border-purple-500 py-2 px-4 font-bold shrink-0" onclick="ismaelMakeCursed('weapon')">兌換</button>
            </div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">100 張 <span class="text-sky-300">對盔甲施法的卷軸</span> → 1 張 <span class="c-cursed">詛咒的 對盔甲施法的卷軸</span><br><span class="text-xs text-slate-400">持有：${sa} 張（無次數限制）</span></div>
                <button class="btn bg-purple-800 hover:bg-purple-700 border-purple-500 py-2 px-4 font-bold shrink-0" onclick="ismaelMakeCursed('armor')">兌換</button>
            </div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">3 張 <span class="c-cursed">詛咒的 對武器施法的卷軸</span> → 1 張 <span class="text-amber-300 font-bold">祝福的 對武器施法的卷軸</span><br><span class="text-xs text-slate-400">持有：${swc} 張（無次數限制）</span></div>
                <button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-4 font-bold shrink-0" onclick="ismaelCursedExchange('weapon')">兌換</button>
            </div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">3 張 <span class="c-cursed">詛咒的 對盔甲施法的卷軸</span> → 1 張 <span class="text-amber-300 font-bold">祝福的 對盔甲施法的卷軸</span><br><span class="text-xs text-slate-400">持有：${sac} 張（無次數限制）</span></div>
                <button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-4 font-bold shrink-0" onclick="ismaelCursedExchange('armor')">兌換</button>
            </div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">1,000,000 金幣 → 1 張 <span class="text-sky-300 font-bold">對飾品施法的卷軸</span><br><span class="text-xs text-slate-400">購買後 24 小時可再次購買 ${accTxt}</span></div>
                <button class="btn ${!accOk ? 'bg-slate-600 border-slate-500 opacity-60 cursor-not-allowed' : 'bg-yellow-700 hover:bg-yellow-600 border-yellow-500'} py-2 px-4 font-bold shrink-0" ${!accOk ? 'disabled' : ''} onclick="ismaelBuyAcc()">購買</button>
            </div>
        </div>`;
}
function ismaelExchange(kind) {   
    let id = kind === 'weapon' ? 'scroll_weapon' : 'scroll_armor';
    let outId = kind === 'weapon' ? 'scroll_weapon_b' : 'scroll_armor_b';
    let nm = kind === 'weapon' ? '對武器施法的卷軸' : '對盔甲施法的卷軸';
    let have = invCountId(id), maxAff = Math.floor(have / 100);
    if (maxAff < 1) { alert(`${nm} 不足 100 張（背包＋倉庫共 ${have} 張）。`); return; }
    let n = Math.min((typeof trialQtyVal === 'function') ? trialQtyVal() : 1, maxAff);
    consumeMaterialById(id, 100 * n);   
    gainItem(outId, n, true, true);
    renderTabs();
    logSys(`以 ${100 * n} 張 ${nm} 兌換了 ${n} 張 <span class="text-amber-300 font-bold">祝福的 ${nm}</span>。`);
    updateUI(); saveGame();
    let el = document.getElementById('interaction-content'); if (el) renderIsmaelExchange(el);
}

function ismaelMakeCursed(kind) {
    let id = kind === 'weapon' ? 'scroll_weapon' : 'scroll_armor';
    let outId = kind === 'weapon' ? 'scroll_weapon_c' : 'scroll_armor_c';
    let nm = kind === 'weapon' ? '對武器施法的卷軸' : '對盔甲施法的卷軸';
    let have = invCountId(id), maxAff = Math.floor(have / 100);
    if (maxAff < 1) { alert(`${nm} 不足 100 張（背包＋倉庫共 ${have} 張）。`); return; }
    let n = Math.min((typeof trialQtyVal === 'function') ? trialQtyVal() : 1, maxAff);
    consumeMaterialById(id, 100 * n);   
    gainItem(outId, n, true, true);
    renderTabs();
    logSys(`以 ${100 * n} 張 ${nm} 兌換了 ${n} 張 <span class="c-cursed">詛咒的 ${nm}</span>。`);
    updateUI(); saveGame();
    let el = document.getElementById('interaction-content'); if (el) renderIsmaelExchange(el);
}

function ismaelCursedExchange(kind) {
    let id = kind === 'weapon' ? 'scroll_weapon_c' : 'scroll_armor_c';
    let outId = kind === 'weapon' ? 'scroll_weapon_b' : 'scroll_armor_b';
    let nm = kind === 'weapon' ? '對武器施法的卷軸' : '對盔甲施法的卷軸';
    let have = invCountId(id), maxAff = Math.floor(have / 3);
    if (maxAff < 1) { alert(`詛咒的 ${nm} 不足 3 張（背包＋倉庫共 ${have} 張）。`); return; }
    let n = Math.min((typeof trialQtyVal === 'function') ? trialQtyVal() : 1, maxAff);
    consumeMaterialById(id, 3 * n);   
    gainItem(outId, n, true, true);
    renderTabs();
    logSys(`以 ${3 * n} 張 <span class="c-cursed">詛咒的 ${nm}</span> 兌換了 ${n} 張 <span class="text-amber-300 font-bold">祝福的 ${nm}</span>。`);
    updateUI(); saveGame();
    let el = document.getElementById('interaction-content'); if (el) renderIsmaelExchange(el);
}






const ATTR_SCROLLS = {
    fire:  { id: 'scroll_attr_fire',  n: '火之武器強化卷軸', btn: 'bg-red-900 border-red-500 text-red-200 hover:bg-red-800' },
    water: { id: 'scroll_attr_water', n: '水之武器強化卷軸', btn: 'bg-blue-900 border-blue-500 text-blue-200 hover:bg-blue-800' },
    wind:  { id: 'scroll_attr_wind',  n: '風之武器強化卷軸', btn: 'bg-green-900 border-green-500 text-green-200 hover:bg-green-800' },
    earth: { id: 'scroll_attr_earth', n: '地之武器強化卷軸', btn: 'bg-amber-900 border-amber-600 text-amber-200 hover:bg-amber-800' },
};
function doBianAttr(slotKey, ele) {
    let item = player.eq[slotKey];
    if (!item) { logSys('該欄位沒有裝備武器。'); return; }
    let d = DB.items[item.id];
    if (!d || d.type !== 'wpn') { logSys('只能對武器賦予屬性。'); return; }
    if (isRelic(d)) { logSys('<span class="c-relic">遺物無法賦予屬性。</span>'); return; }   
    let cfg = ATTR_SCROLLS[ele]; if (!cfg) return;
    let sc = player.inv.find(i => i.id === cfg.id);
    if (!sc || sc.cnt < 1) { logSys(`<span class="text-red-400">缺少 ${cfg.n}。</span>`); return; }
    let cur = getAttrAffix(item.attr);
    let same = !!(cur && cur.ele === ele);
    let nextTier = same ? cur.tier + 1 : 1;   
    if (same && cur.tier >= 5) {
        if (weaponHasBaseTriggeredSkill(d, item.id)) { logSys('<span class="text-amber-300">此武器無法附加魔法。</span>'); return; }   
        let pool = ATTR_MAGIC_SKILLS[ele] || [];
        if (!pool.length) return;
        let oldMagic = getAttrMagicProc(item);
        sc.cnt--; if (sc.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== sc.uid);
        if (Math.random() < 0.01) {
            let picked = pool[Math.floor(Math.random() * pool.length)];
            let sameMagic = !!(oldMagic && oldMagic.skId === picked.skId);
            let oldStar = oldMagic ? oldMagic.star : 0;
            let nextStar = sameMagic ? Math.min(((DB.items[item.id] || {}).relicAsc != null) ? 5 : 3, oldStar + 1) : 1;    
            item.attrMagic = picked.skId;
            item.attrMagicStar = nextStar;
            let skName = (DB.skills[picked.skId] && DB.skills[picked.skId].n) || picked.skId;
            let stars = '★'.repeat(nextStar);
            let result = !oldMagic ? `獲得 ${stars} ${skName}` :
                sameMagic ? (nextStar > oldStar ? `${skName} 升為 ${stars}` : `${skName} 維持 ${stars}`) :
                    `改為 ★ ${skName}`;
            logSys(`<span class="text-yellow-300 font-bold">${oldMagic ? '重抽' : '附加'}魔法成功！</span>${getItemFullName(item)} ${result}，「攻擊時 ${picked.rate * nextStar}% 機率觸發」。`);
        } else {
            logSys(`<span class="text-slate-400">碧恩：魔法刻印沒有回應……${oldMagic ? '原有附加魔法保持不變，' : ''}僅消耗 1 張 ${cfg.n}。</span>`);
        }
        calcStats(); updateUI(); renderTabs(true); saveGame();
        let _e5 = document.getElementById('interaction-content'); if (_e5) renderBianAttr(_e5);
        return;
    }
    let en = Number(item.en) || 0;
    
    let noEnhFree = !!d.noEnhance;   
    if (nextTier === 4 && en < 10 && !noEnhFree) { logSys('<span class="text-amber-300">武器需 +10 以上才能衝屬性第四階。</span>'); return; }   
    if (nextTier === 5 && en < 11 && !noEnhFree) { logSys('<span class="text-amber-300">武器需 +11 以上才能衝屬性第五階。</span>'); return; }   
    sc.cnt--; if (sc.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== sc.uid);
    if (Math.random() < 0.07) {   
        let oldMagic = getAttrMagicProc(item);
        item.attr = ATTR_ELE_PREFIX[ele] + nextTier;
        if (!same && (item.attrMagic || item.attrMagicStar)) { delete item.attrMagic; delete item.attrMagicStar; }   
        let aff = getAttrAffix(item.attr);
        logSys(`<span class="text-yellow-300 font-bold">賦予屬性成功！</span>碧恩將 <span class="c-attr-${attrCanon(item.attr)}">${aff.n}</span> 之力銘刻於武器 → ${getItemFullName(item)}（屬性第${aff.tier}階：額外傷害+${aff.dmg}、額外魔法點數+${aff.mp}）。${!same && oldMagic ? '<span class="text-slate-400"> 原有附加魔法已隨屬性轉換消失。</span>' : ''}`);
    } else {
        logSys(`<span class="text-slate-400">碧恩：元素之力潰散了……賦予屬性失敗（僅消耗 1 張 ${cfg.n}，武器安然無恙）。</span>`);
    }
    calcStats(); updateUI(); renderTabs(true); saveGame();
    let _e = document.getElementById('interaction-content'); if (_e) renderBianAttr(_e);
}

function doBianUncurse(slotKey) {
    let item = player.eq[slotKey];
    if (!item) { logSys('該欄位沒有裝備。'); return; }
    if (item.bless !== 'cursed') { logSys('該裝備沒有詛咒。'); return; }
    let sc = player.inv.find(i => i.id === 'new_item_uncurse');
    if (sc && sc.cnt >= 1) {
        sc.cnt--; if (sc.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== sc.uid);
    } else if ((player.gold || 0) >= 1000000) {
        player.gold -= 1000000;
        logSys('花費 1,000,000 金幣請碧恩淨化詛咒。');
    } else {
        logSys(`<span class="text-red-400">缺少 解除詛咒的卷軸（或 1,000,000 金幣）。</span>`); return;
    }
    item.bless = false;   
    calcStats(); updateUI(); renderTabs(true); saveGame();
    logSys(`碧恩為你的裝備解除了詛咒 → ${getItemFullName(item)}。`);
    let _e = document.getElementById('interaction-content'); if (_e) renderBianAttr(_e);
}
function renderBianAttr(el) {
    
    let slots = [{ k: 'wpn', n: '武器' }];
    if (player.eq && player.eq.offwpn) slots.push({ k: 'offwpn', n: '副手武器' });
    let cnt = id => { let it = player.inv.find(i => i.id === id); return it ? it.cnt : 0; };
    let rows = slots.map(sl => {
        let it = player.eq[sl.k];
        let name = it ? getItemFullName(it) : '<span class="text-slate-500">（未裝備）</span>';
        let cur = it && getAttrAffix(it.attr);
        let curTxt = cur ? `<span class="c-attr-${attrCanon(it.attr)}">${cur.n}（第${cur.tier}階）</span>` : '<span class="text-slate-500">無屬性</span>';
        let magic = it && getAttrMagicProc(it);
        if (magic) curTxt += `｜<span class="text-yellow-300">${'★'.repeat(magic.star)} ${(DB.skills[magic.skId] && DB.skills[magic.skId].n) || magic.skId} ${magic.rate}%</span>`;
        let btns = it ? Object.keys(ATTR_SCROLLS).map(e2 => {
            let c = ATTR_SCROLLS[e2], have = cnt(c.id);
            return have > 0
                ? `<button class="btn py-1 px-2 text-xs font-bold shrink-0 ${c.btn}" onclick="doBianAttr('${sl.k}','${e2}')">${c.n.slice(0, 2)}強化 (${have})</button>`
                : `<button class="btn py-1 px-2 text-xs font-bold shrink-0 bg-slate-700 border-slate-600 text-slate-500 cursor-not-allowed" disabled title="缺少 ${c.n}">${c.n.slice(0, 2)}強化 (0)</button>`;
        }).join('') : '';
        return `<div class="flex flex-col gap-1 bg-slate-800/60 border border-slate-600 rounded p-2 text-sm">
            <span style="overflow-wrap:anywhere"><b class="text-amber-300">${sl.n}</b>：${name}｜${curTxt}</span>
            <div class="flex items-center gap-1 flex-wrap">${btns}</div>
        </div>`;
    }).join('');
    
    let cursedRows = Object.keys(player.eq).filter(k => player.eq[k] && player.eq[k].bless === 'cursed').map(k => {
        return `<div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-red-900 rounded p-2 text-sm">
            <span class="truncate">${getItemFullName(player.eq[k])}</span>
            <button class="btn py-1 px-2 text-sm font-bold shrink-0 bg-cyan-800 border-cyan-500 text-cyan-100" onclick="doBianUncurse('${k}')">解除詛咒</button>
        </div>`;
    }).join('');
    el.innerHTML = `
        <div class="flex flex-col gap-2 p-1">
            <div class="text-slate-300 text-sm leading-relaxed">碧恩：我能將四大元素之力銘刻於你手中的武器。屬性提升成功率為 <b>7%</b>；第5階使用同屬性卷軸附加／重抽魔法的成功率為 <b>1%</b>。失敗僅消耗卷軸，武器不會消失。</div>
            <div class="text-xs text-slate-400">無屬性成功→第1階；同屬性成功→提升1階（最高5階）；<b>不同屬性成功→變成該屬性第1階</b>。衝第4階需武器+10以上、第5階需+11以上（<b>無法強化的武器如古老的劍／古老的巨劍免此門檻</b>）。第1~5階：額外傷害/額外魔法點數 +1/+3/+5/+7/+9，一般攻擊轉為該屬性。</div>
            <div class="text-xs text-slate-400">只有本身沒有攻擊／命中觸發技能的非遺物武器可附加魔法；成功時從該屬性5種魔法中抽選。同技能升1星並使觸發率乘上星數，最高3星；抽到不同技能則改為新技能1星。</div>
            <div class="text-xs text-slate-400">持有卷軸：<span class="c-attr-fr3">火 ${cnt('scroll_attr_fire')}</span>｜<span class="c-attr-wa3">水 ${cnt('scroll_attr_water')}</span>｜<span class="c-attr-wi3">風 ${cnt('scroll_attr_wind')}</span>｜<span class="c-attr-ea3">地 ${cnt('scroll_attr_earth')}</span></div>
            ${rows}
            ${cursedRows ? `<div class="text-xs text-slate-400 mt-1">被詛咒的裝備（優先消耗 解除詛咒的卷軸，持有 ${cnt('new_item_uncurse')}；無卷軸時花費 100 萬金幣）：</div>${cursedRows}` : ''}
        </div>`;
}
function ismaelBuyAcc() {
    if (!ismaelAccAvailable()) { alert(`購買冷卻中，尚餘 ${ismaelAccCooldownText()}。`); return; }
    if (player.gold < 1000000) { alert(`金幣不足（需 1,000,000，目前 ${player.gold.toLocaleString()}）。`); return; }
    player.gold -= 1000000;
    gainItem('scroll_acc', 1, true, true);
    if (!player.siege || typeof player.siege !== 'object') player.siege = {};
    player.siege.accCdUntil = Date.now() + 24 * 3600 * 1000;
    saveGame();   
    logSys('花費 1,000,000 金幣購買了 1 張 <span class="text-sky-300 font-bold">對飾品施法的卷軸</span>。（24 小時後可再次購買）');
    updateUI();
    let el = document.getElementById('interaction-content'); if (el) renderIsmaelExchange(el);
}

function changeMap(force) {
    if(!force&&player.dead){syncMapSelectors();return false;}
    
    if (!force && player.statuses &&
        (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        syncMapSelectors();   
        logSys('你目前無法行動（石化／麻痺／冰凍／暈眩），無法切換地圖。');
        return;
    }
    let _changeTarget = document.getElementById('map-select').value;
    if (_changeTarget !== mapState.current && typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(_changeTarget)) {
        syncMapSelectors();
        return false;
    }
    saveSiegeBossHp();   
    
    
    {
        let _tgt = document.getElementById('map-select').value;
        if (!force && _tgt && _tgt !== mapState.current) {
            let _def = null;
            for (let _cat in MAP_CATEGORIES) { let _e = (MAP_CATEGORIES[_cat] || []).find(m => m.v === _tgt); if (_e) { _def = _e; break; } }
            if (_def && mapOptDisabled(_def)) { syncMapSelectors(); logSys('<span class="text-red-400">尚未滿足進入條件，無法前往該地點。</span>'); return; }
        }
    }
    
    {
        let _prev = mapState.current, _tgt = document.getElementById('map-select').value;
        let _need = null;
        for (let _cat in MAP_CATEGORIES) { let _e = (MAP_CATEGORIES[_cat] || []).find(m => m.v === _tgt); if (_e) { _need = _e.needKey; break; } }
        if (!force && _need && _tgt !== _prev) {
            let _ki = player.inv.findIndex(i => i.id === _need && (i.cnt || 1) >= 1);
            if (_ki < 0) { syncMapSelectors(); logSys('<span class="text-red-400">沒有 軍王的鑰匙，無法進入。</span>'); return; }
            let _kit = player.inv[_ki];
            if ((_kit.cnt || 1) > 1) _kit.cnt -= 1; else player.inv.splice(_ki, 1);
            logSys(`<span class="text-amber-300">你消耗了 1 把 ${DB.items[_need] ? DB.items[_need].n : '鑰匙'}，開啟了大門。</span>`);
            renderTabs(true); saveGame();
        }
    }
    
    {
        let _tgt = document.getElementById('map-select').value;
        if (!force && state.prideClimb && _tgt !== mapState.current) {
            if (state.prideRanked) prideRecord(state.prideFloor || 2);
            state.prideClimb = false; state.prideRanked = false; state.prideFloor = 0;
        }
        if (!force && state.riftRun && _tgt !== mapState.current) riftEndRun();   
        if (!force && state.oblivion && _tgt !== mapState.current) { state.oblivion = null; state._oblivionAdvance = false; }   
        if (!force && /^pride_\d+_\d+$/.test(_tgt) && _tgt !== mapState.current) {
            let _tier = parseInt(_tgt.match(/^pride_(\d+)_/)[1]);
            if (_tier >= 11) {
                if (!DB.maps[_tgt]) { syncMapSelectors(); logSys('<span class="text-amber-300">傲慢之塔 ' + _tier + '~' + (_tier + 9) + ' 樓尚未開放，敬請期待後續更新。</span>'); return; }
                if (!prideHasTalisman(_tier, ['pass', 'dom'])) {   
                    let _si = player.inv.findIndex(i => { let d = DB.items[i.id]; return d && d.prideKind === 'scroll' && d.prideTier === _tier && (i.cnt || 1) >= 1; });
                    if (_si < 0) { syncMapSelectors(); logSys('<span class="text-red-400">沒有對應的傲慢之塔傳送符／支配符／移動卷軸，無法進入。</span>'); return; }
                    let _sit = player.inv[_si];
                    if ((_sit.cnt || 1) > 1) _sit.cnt -= 1; else player.inv.splice(_si, 1);
                    logSys('<span class="text-sky-300">你消耗了 1 張 傲慢之塔移動卷軸(' + _tier + 'F)，進入了樓層。</span>');
                    renderTabs(true); saveGame();
                }
            }
        }
    }
    if (_changeTarget !== mapState.current && typeof npcClanOnLeaveBattleArea === 'function') npcClanOnLeaveBattleArea(!force);
    if (typeof giltasKeepOnLeave === 'function' && document.getElementById('map-select').value !== mapState.current) giltasKeepOnLeave();   
    const giranPreviousMap=mapState.current;
    mapState.current = document.getElementById('map-select').value;
    if (giranPreviousMap === 'twisted_spacetime' && player.afkDimRift) {   
        player.afkDimRift.ero = Math.min(player.afkDimRift.ero || 0, window.__afkDimRift.R.resMax);
        calcStats(); window.__afkDimRift.allyPanel();
    }
    if(giranPreviousMap!==mapState.current)window.GiranCombat?.beginTravel?.(mapState.current);
    window.GiranCollections?.changedMap(giranPreviousMap,mapState.current);
    if (!mapState.current.startsWith('town_')) player.lastBattleMap = mapState.current;   
    { let _c = mapRegionOf(mapState.current); if(_c) { if(!player.lastMapByCat) player.lastMapByCat = {}; player.lastMapByCat[_c] = mapState.current; } }   
    mapState.mobs = [null, null, null, null, null];
    if (typeof _vfxClearAll === 'function') _vfxClearAll();   
    state._kbRespawnAt = null;    
    state._kbVictory = false;     
    mapState.forceBoss = false;   
    if(typeof auditReset === 'function') auditReset();   
    
    
    let mapPanel = document.getElementById('town-view').parentElement;
    
    if (mapState.current.startsWith('town_')) {
        document.getElementById('battle-view').classList.add('hidden');
        document.getElementById('combat-log-panel').classList.remove('hidden');   
        document.getElementById('town-view').classList.remove('hidden');
        document.getElementById('town-view').classList.add('flex');

        
        mapPanel.classList.remove('flex-1', 'overflow-hidden');
        
        
        let tData = DB.towns[mapState.current];
        let tName = tData ? tData.n : document.getElementById('map-select').options[document.getElementById('map-select').selectedIndex].text;
        document.getElementById('town-name').innerText = tName;
        player.lastTownVisited = mapState.current;   
        
        
        player.hp = player.mhp;
        player.mp = player.mmp;
        try { if (typeof reviveDownedMercsAtTown === 'function') reviveDownedMercsAtTown(); } catch (e) {}   
        try { if (typeof petsReviveAtTown === 'function') petsReviveAtTown(); } catch (e) {}   
        try { if (typeof refreshAllAllies === 'function') refreshAllAllies(); } catch (e) {}   
        try { if (typeof mercExpClaimPending === 'function') mercExpClaimPending(); } catch (e) {}     
        
        if (typeof player.guardsV2 !== 'undefined' && player.guardsV2) player.guardsV2.forEach(g => { if (g) { g.hp = g.mhp; g._downed = false; g._reviveAt = 0; g._diedAt = 0; } });
        
        if (player.allies) player.allies.forEach(a => { if (a) a.mp = a.mmp; });
        
        
        
        player.statuses = { stun: 0, freeze: 0, stone: 0, poison: 0, poisonDmg: 0, poisonTick: 0, burn: 0, burnDmg: 0, burnTick: 0, scald: 0, scaldDmg: 0, scaldTick: 0, bleed: 0, bleedDmg: 0, bleedTick: 0, sleep: 0, silence: 0, paralyze: 0, magicseal: 0, armorBreak: 0, slowAtk: 0, cleave: 0, evilAura: 0 };   
        calcStats();   
        updateUI();
        
        
        closeNpcInteraction();
        renderTownNPCs(mapState.current);
    } else {
        try { closeNpcInteraction(); } catch (e) {}   
        try { if (typeof closeWarehouseWindow === 'function') closeWarehouseWindow(); } catch (e) {}   
        document.getElementById('battle-view').classList.remove('hidden');
        document.getElementById('combat-log-panel').classList.remove('hidden');
        document.getElementById('town-view').classList.add('hidden');
        document.getElementById('town-view').classList.remove('flex');

        
        mapPanel.classList.remove('flex-1', 'overflow-hidden');
        try { applyAreaBackground(); } catch(e){}   

        
        let t0 = state.ticks;
        mapState.spawnAt = [t0 + 70, t0 + 50, t0 + 90]; 
        mapState.suppressSiegeBoss = true;   
        
        if (KING_ROOMS[mapState.current] && KING_ROOMS[mapState.current].dual) {
            KING_ROOMS[mapState.current].bosses.forEach((bid, k) => spawnMob(k));
            mapState.spawnAt = [null, null, null, null, null];
        }
        renderMobs();
    }
    syncMapSelectors();   
}


function toggleSherineWorld() {
    if ((player.lv || 1) < 40) { logSys('<span class="text-red-400">等級未達 40，席琳對你的祈禱沒有回應。</span>'); return; }
    player.sherineWorld = !player.sherineWorld;
    if (player.sherineWorld) player.sherineMad = false;   
    applySherineTheme();
    logSys(player.sherineWorld
        ? '<span class="c-sherine font-bold">【席琳的世界】已開啟。</span><span class="text-slate-400">漆黑的濃霧滲入大地……怪物變得更加兇猛，但報酬也更加豐厚。</span>'
        : '<span class="text-slate-300">【席琳的世界】已關閉，世界恢復了平靜。</span>');
    saveGame();
    renderMobs();
    let el = document.getElementById('interaction-content'); if (el) renderSherinePray(el);
}
function toggleSherineMad() {
    if ((player.lv || 1) < 40) { logSys('<span class="text-red-400">等級未達 40，席琳對你的祈禱沒有回應。</span>'); return; }
    player.sherineMad = !player.sherineMad;
    if (player.sherineMad) player.sherineWorld = false;   
    applySherineTheme();
    logSys(player.sherineMad
        ? '<span class="c-sherine font-bold">【瘋狂的席琳世界】已開啟。</span><span class="text-red-400">大地染上猩紅的瘋狂……怪物的力量達到極致，報酬亦然。慎之。</span>'
        : '<span class="text-slate-300">【瘋狂的席琳世界】已關閉，世界恢復了平靜。</span>');
    saveGame();
    renderMobs();
    let el = document.getElementById('interaction-content'); if (el) renderSherinePray(el);
}
function renderSherinePray(div) {
    let on = !!(player && player.sherineWorld);
    let mad = !!(player && player.sherineMad);
    let lvOk = (player.lv || 1) >= 40;
    div.innerHTML = `
        <div class="flex flex-col gap-3 p-1">
            <div class="text-slate-300 text-sm leading-relaxed">席琳：旅人啊……是否願意凝視這個世界的另一面？（需等級 40 以上，可自由開啟/關閉；兩種世界互斥）</div>
            <div class="bg-slate-800/60 border ${on ? 'border-red-700' : 'border-slate-600'} rounded p-3 text-sm leading-relaxed">
                <div class="font-bold mb-1 ${on ? 'c-sherine' : 'text-slate-200'}">席琳的世界：目前 ${on ? '<span class="text-red-300">開啟</span>' : '<span class="text-slate-400">關閉</span>'}</div>
                <div class="text-slate-200 text-xs">怪物 HP×3、傷害×2、經驗/金錢×5，掉落×3，可能出現<span class="c-sherine font-bold">珍稀套裝裝備</span>與<span class="c-sherine font-bold">席琳結晶</span>。</div>
            </div>
            <button class="btn py-3 text-base font-bold ${!lvOk ? 'bg-slate-600 border-slate-500 opacity-60 cursor-not-allowed' : (on ? 'bg-slate-700 hover:bg-slate-600 border-slate-500' : 'bg-red-800 hover:bg-red-700 border-red-600')}"
                ${!lvOk ? 'disabled' : ''} onclick="toggleSherineWorld()">${!lvOk ? '等級不足（需 Lv40）' : (on ? '🙏 祈禱：關閉席琳的世界' : '🙏 祈禱：開啟席琳的世界')}</button>
            <div class="bg-slate-900/70 border ${mad ? 'border-rose-600' : 'border-slate-700'} rounded p-3 text-sm leading-relaxed">
                <div class="font-bold mb-1 ${mad ? 'c-sherine' : 'text-rose-300'}">🔥 瘋狂的席琳世界：目前 ${mad ? '<span class="text-rose-300">開啟</span>' : '<span class="text-slate-400">關閉</span>'}</div>
                <div class="text-slate-200 text-xs">極致試煉。怪物 HP×5、AC 降低（一般怪−10、頭目−20）、MR 提高（最多額外＋200）、命中×2、傷害×3、經驗/金錢×10，掉落與詞綴×5；<span class="c-sherine font-bold">套裝效果與席琳結晶掉率為一般席琳的 3 倍</span>。</div>
            </div>
            <button class="btn py-3 text-base font-bold ${!lvOk ? 'bg-slate-600 border-slate-500 opacity-60 cursor-not-allowed' : (mad ? 'bg-slate-700 hover:bg-slate-600 border-slate-500' : 'bg-rose-900 hover:bg-rose-800 border-rose-600')}"
                ${!lvOk ? 'disabled' : ''} onclick="toggleSherineMad()">${!lvOk ? '等級不足（需 Lv40）' : (mad ? '🙏 祈禱：關閉瘋狂的席琳世界' : '🔥 祈禱：開啟瘋狂的席琳世界')}</button>
        </div>`;
}


function hanAcceptQuest() {
    if ((player.lv || 1) < 50) return;
    player.masteryQuest = 'active';
    let boss = MASTERY_DATA[player.cls].boss;
    logSys(`<span class="text-amber-300 font-bold">【精通任務】</span>漢：去吧，擊敗 <span class="text-red-300 font-bold">${boss}</span>，把「精通之證」帶回來給我。`);
    saveGame();
    let el = document.getElementById('interaction-content'); if (el) renderHanNPC(el);
}
function hanSubmitProof() {
    if (player.masteryQuest !== 'active') return;
    
    
    if (questCountId('item_mastery_proof') < 1) {
        if (player.inv.some(i => i.id === 'item_mastery_proof' && i.lock)) logSys('精通之證已被上鎖，解鎖後才能交付。');
        return;
    }
    questConsumeId('item_mastery_proof', 1);
    player.masteryQuest = 'done';
    logSys('<span class="text-amber-300 font-bold">【精通任務】</span>漢：很好……你已證明了自己。現在，選擇你的「道」吧。');
    saveGame();
    updateUI();   
    let el = document.getElementById('interaction-content'); if (el) renderHanNPC(el);
}
function chooseMastery(id) {
    if (player.masteryQuest !== 'done') return;
    let md = MASTERY_DATA[player.cls];
    if (!md || !md.list[id] || player.mastery === id) return;
    
    
    if ((typeof _afkM === 'function' ? _afkM(player, 'e_sword') : player.mastery === 'e_sword') && id !== 'e_sword' && player.eq.wpn && isEquipCursed('wpn')) {
        let wd = DB.items[player.eq.wpn.id];
        let stillOk = reqAllowsClass(wd, player.cls) || loadUpAllows(player.eq.wpn.id);
        if (!stillOk) { logSys('<span class="text-red-400 font-bold">手中被詛咒的騎士武器無法卸下，無法切換精通！</span><span class="text-red-300">請先至象牙塔『碧恩』處解除詛咒。</span>'); return; }
    }
    
    if (player.mastery !== null) {
        let cost = masteryChangeCost();
        if (player.gold < cost.gold) {
            logSys(`<span class="text-red-400 font-bold">更換精通需要 ${cost.gold.toLocaleString()} 金幣。</span>`);
            return;
        }
        
        if (!confirm(`確定要將精通由「${md.list[player.mastery].n}」更換為「${md.list[id].n}」嗎？\n將消耗 ${cost.gold.toLocaleString()} 金幣。`)) return;
        player.gold -= cost.gold;
        player.masteryChangeCnt = (player.masteryChangeCnt || 0) + 1;
    }
    let prev = player.mastery;
    player.mastery = id;
    
    if (prev === 'e_spirit' && player.summon && (player.summon.skId === 'sk_elf_summon' || player.summon.skId === 'sk_elf_summon2')) {
        player.buffs[player.summon.skId] = 0; player.summon = null;   
        logSys('屬性精靈隨著精通的轉移而消散了。');
    }
    
    if (prev === 'e_spirit' && (player._summonV2Sk === 'sk_elf_summon' || player._summonV2Sk === 'sk_elf_summon2')
        && typeof summonV2List === 'function' && summonV2List().length && typeof summonV2DismissAll === 'function') {
        const _onA = player._summonV2On;
        summonV2DismissAll(true);
        player._summonV2On = _onA;   
        logSys('屬性精靈隨著精通的轉移而消散了。');
    }
    
    if (id === 'e_spirit' && prev !== 'e_spirit' && player._summonV2Sk === 'sk_elf_summon2'
        && typeof summonV2List === 'function' && summonV2List().length && typeof summonV2DismissAll === 'function') {
        const on = player._summonV2On;
        summonV2DismissAll(true);
        player._summonV2On = on;   
        logSys('精靈之力開始昇華——強力精靈將以「精靈王」之姿重新現身。');
    }
    
    
    if (id !== 'k_awaken' && player.buffs) {
        let _kept = false;
        ['sk_dragon_awaken_antares', 'sk_dragon_awaken_falion', 'sk_dragon_awaken_baraka'].forEach(_ak => {
            if ((player.buffs[_ak] || 0) > 0) { if (_kept) player.buffs[_ak] = 0; else _kept = true; }
        });
    }
    if (prev === 'e_sword' && player.eq.wpn) {
        let wd = DB.items[player.eq.wpn.id];
        let ok = reqAllowsClass(wd, player.cls) || loadUpAllows(player.eq.wpn.id);
        if (!ok) { returnEquipToInv('wpn'); logSys('失去劍術精通，無法再駕馭手中的騎士武器，已自動卸下。'); }
    }
    logSys(`<span class="text-amber-300 font-bold">【精通】</span>你領悟了 <span class="text-yellow-300 font-bold">${md.list[id].n}</span>——${md.list[id].msg}！`);
    calcStats();
    renderSkillSelects();   
    renderTabs(true);
    saveGame();
    let el = document.getElementById('interaction-content'); if (el) renderHanNPC(el);
}
function renderHanNPC(div) {
    let md = MASTERY_DATA[player.cls];
    if ((player.lv || 1) < 50) {
        div.innerHTML = `<div class="p-6 text-slate-400">漢瞇起眼打量著你……<br><span class="text-red-400">「還不夠。等你站上 50 級的高度，再來與我談『精通』二字。」</span></div>`;
        return;
    }
    let q = player.masteryQuest;
    if (!q) {   
        div.innerHTML = `
        <div class="flex flex-col gap-4 p-2 items-center text-center">
            <div class="text-slate-300 leading-relaxed">${player.cls === 'dark' ? '漢：每個走到極致的黑暗妖精，都要回答同一個問題——<br><span class="text-amber-200 font-bold">你的「信念」是什麼</span>' : `漢：每個走到極限的${({knight:'騎士',mage:'法師',elf:'妖精',illusion:'幻術士',dragon:'龍騎士',warrior:'戰士',royal:'王族'})[player.cls]}，都要回答同一個問題——<br><span class="text-amber-200 font-bold">你的「道」是什麼？</span>`}</div>
            <div class="bg-slate-800/70 border border-amber-700/60 rounded p-3 text-sm text-slate-300">擊敗 <span class="text-red-300 font-bold">${md.boss}</span>，取回 <span class="text-blue-300 font-bold">精通之證</span>，我便為你開啟精通之路。</div>
            <button class="btn px-10 py-3 text-lg font-bold bg-amber-800 hover:bg-amber-700 border-amber-500" onclick="hanAcceptQuest()">🏅 接取精通任務</button>
        </div>`;
        return;
    }
    if (q === 'active') {
        let hasProof = questCountId('item_mastery_proof') >= 1;   
        div.innerHTML = `
        <div class="flex flex-col gap-4 p-2 items-center text-center">
            <div class="text-slate-300 leading-relaxed">漢：${hasProof ? '哦……你手中的氣息，是貨真價實的證明。' : `<span class="text-red-300 font-bold">${md.boss}</span> 還在等著你。把「精通之證」帶回來。`}</div>
            ${hasProof
                ? `<button class="btn px-10 py-3 text-lg font-bold bg-amber-800 hover:bg-amber-700 border-amber-500" onclick="hanSubmitProof()">🏅 交付 精通之證</button>`
                : `<div class="text-slate-500 text-sm">（接取任務後擊敗指定頭目必定獲得；身上已有一枚時不會重複掉落）</div>`}
        </div>`;
        return;
    }
    
    let cur = player.mastery;
    let cost = masteryChangeCost();
    let costTxt = (cur === null)
        ? '<span class="text-emerald-300 font-bold">初次選擇免費</span>'
        : `更換費用：<span class="text-yellow-300 font-bold">${cost.gold.toLocaleString()} 金幣</span>（固定費用）`;
    let btn = (id) => {
        let m = md.list[id];
        let active = cur === id;
        return `<button class="btn w-full h-full py-3 px-2 border-2 ${MASTERY_POS_STYLE[m.pos]} ${active ? 'ring-2 ring-yellow-300 shadow-[0_0_14px_rgba(253,224,71,0.6)]' : ''}" onclick="chooseMastery('${id}')" title="${m.d}">
            <div class="font-bold text-base ${active ? 'text-yellow-300' : 'text-white'}">${active ? '★ ' : ''}${m.n}</div>
            <div class="text-[11px] text-slate-300 leading-tight mt-1">${m.msg}</div>
        </button>`;
    };
    let ids = Object.keys(md.list);
    let byPos = {}; ids.forEach(k => byPos[md.list[k].pos] = k);
    div.innerHTML = `
    <div class="flex flex-col gap-3 p-2 items-center">
        <div class="text-amber-200 font-bold text-lg tracking-widest">—— 精 通 之 道 ——</div>
        <div class="text-slate-400 text-xs">${costTxt}</div>
        <div class="grid gap-2 w-full max-w-[560px]" style="grid-template-columns: 1fr 1fr 1fr; grid-template-rows: repeat(3, 96px);">
            <div></div><div class="h-full">${btn(byPos.top)}</div><div></div>
            <div class="h-full">${btn(byPos.left)}</div>
            <div class="flex items-center justify-center bg-slate-900/80 border-2 border-amber-600/70 rounded shadow-[0_0_18px_rgba(245,158,11,0.35)] h-full">
                <img src="${md.logo}" class="w-3/5 h-3/5 object-contain" onerror="this.outerHTML='<span class=\\'text-4xl\\'>🏅</span>'">
            </div>
            <div class="h-full">${btn(byPos.right)}</div>
            <div></div><div class="h-full">${btn(byPos.bottom)}</div><div></div>
        </div>
        ${cur ? `<div class="text-sm text-slate-300">目前精通：<span class="text-yellow-300 font-bold">${md.list[cur].n}</span></div>` : ''}
        <div class="text-slate-500 text-xs">將滑鼠移至按鈕可查看完整效果說明。</div>
    </div>`;
}

function renderTownNPCs(townId) {
    renderTownNPCMap(townId);   
    let container = document.getElementById('town-npc-container');
    container.innerHTML = '';
    
    container.classList.add('hidden');
    
    
}


function fmtPrideTime(ms) {
    if (!ms && ms !== 0) return '--:--:--';
    let s = Math.floor(ms / 1000);
    let h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    let p = n => (n < 10 ? '0' : '') + n;
    return `${p(h)}:${p(m)}:${p(sec)}`;
}
function renderPrideEntrance(container) {
    
    let rankBlock = (r, sherine) => {
        r = r || { best: null, last: null, isNew: false };
        let lastTxt = r.last ? `第 ${r.last.floor} 樓，花費時間 ${fmtPrideTime(r.last.ms)}` : '尚無紀錄';
        let bestTxt = r.best ? `第 ${r.best.floor} 樓，花費時間 ${fmtPrideTime(r.best.ms)}` : '尚無紀錄';
        let newBadge = (r.isNew && r.best) ? ' <span class="text-yellow-300 font-bold animate-pulse">new</span>' : '';
        let titleCls = sherine ? 'c-sherine' : 'text-amber-300';
        let bodyCls = sherine ? 'text-green-300' : 'text-slate-200';
        let title = sherine ? '排名紀錄（席琳的世界）' : '排名紀錄（一般）';
        return `<div class="bg-slate-900/70 border ${sherine ? 'border-green-700/60' : 'border-slate-700'} rounded-lg p-3 text-sm leading-relaxed">
            <div class="${titleCls} font-bold mb-1">${title}</div>
            <div class="${bodyCls}">本次紀錄　${lastTxt}</div>
            <div class="${bodyCls}">最高紀錄　${bestTxt}${newBadge}</div>
        </div>`;
    };
    let box = document.createElement('div');
    box.className = 'w-full mt-2 flex flex-col gap-3';
    box.innerHTML = `
        <button onclick="startPrideClimb(false)" class="btn w-full py-4 text-xl font-bold bg-rose-800 hover:bg-rose-700 border border-rose-500 text-white shadow-lg">🗼 進入傲慢之塔</button>
        <button onclick="startPrideClimb(true)" class="btn w-full py-4 text-xl font-bold bg-amber-800 hover:bg-amber-700 border border-amber-500 text-white shadow-lg">🏆 挑戰排名模式</button>
        ${rankBlock(player.prideRank, false)}
        ${player.classicMode ? '' : rankBlock(player.prideRankSherine, true)}
        <div class="text-slate-500 text-xs">排名模式中即使持有支配符也無法使用傳送術與瞬間移動卷軸；回村或擊敗 100 層頭目時結算。${player.classicMode ? '' : '一般與席琳的世界的排名各自獨立計算。'}</div>`;
    container.appendChild(box);
}




function _sanctItemCount(id) { let c = 0; player.inv.forEach(i => { if (i.id === id) c += (i.cnt || 1); }); return c; }
function _sanctConsume(id) {
    let i = player.inv.findIndex(x => x.id === id && (x.cnt || 1) >= 1);
    if (i < 0) return false;
    let it = player.inv[i];
    if ((it.cnt || 1) > 1) it.cnt -= 1; else player.inv.splice(i, 1);
    return true;
}

const SANCT_ENTRY = { dark_elf_sanctuary: 'item_dk_book', cursed_dark_elf_sanctuary: 'item_dk_book', collapsed_elder_council_hall: 'item_giltas_seal' };
function sanctuaryEnter(mapKey, costId) {
    if (!Object.prototype.hasOwnProperty.call(SANCT_ENTRY, mapKey) || SANCT_ENTRY[mapKey] !== costId) return;
    let d0 = DB.items[costId];
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(mapKey)) return;
    if (!_sanctConsume(costId)) { logSys(`<span class="text-red-400">沒有 ${d0 ? d0.n : costId}，無法進入。</span>`); return; }
    logSys(`<span class="text-amber-300">你交出了 1 個 ${d0 ? d0.n : costId}，${mapKey === 'collapsed_elder_council_hall' ? '被傳送到了 崩壞的長老會議廳' : '踏入了 ' + (mapKey === 'dark_elf_sanctuary' ? '黑暗妖精聖地' : '受詛咒的黑暗妖精聖地')}……</span>`);
    closeNpcInteraction();
    try { if (typeof closeWarehouseWindow === 'function') closeWarehouseWindow(); } catch (e) {}   
    saveSiegeBossHp();
    const giranPreviousMap=mapState.current;
    mapState.current = mapKey;
    window.GiranCollections?.changedMap(giranPreviousMap,mapKey);
    player.lastBattleMap = mapKey;
    mapState.mobs = [null, null, null, null, null];
    mapState.spawnAt = [null, null, null, null, null];
    mapState._sanctBossSpawned = false;   
    mapState.targetIdx = -1;
    mapState.forceBoss = false;
    state._kbRespawnAt = null; state._kbVictory = false;
    if (typeof _vfxClearAll === 'function') _vfxClearAll();
    if (typeof auditReset === 'function') auditReset();
    let mapPanel = document.getElementById('town-view').parentElement;
    document.getElementById('battle-view').classList.remove('hidden');
    document.getElementById('combat-log-panel').classList.remove('hidden');
    document.getElementById('town-view').classList.add('hidden');
    document.getElementById('town-view').classList.remove('flex');
    mapPanel.classList.remove('flex-1', 'overflow-hidden');
    if (typeof applyAreaBackground === 'function') applyAreaBackground();
    renderMobs();
    syncMapSelectors();
    updateUI();
    renderTabs(true); saveGame();
}
function renderDantesGate(div) {
    let books = _sanctItemCount('item_dk_book'), seals = _sanctItemCount('item_giltas_seal'), orbs = _sanctItemCount('item_summonorb_full');
    div.innerHTML = `
        <div class="text-sm text-slate-300 space-y-2">
            <p>「嗚！嗚！嗚！……你也為了嘲笑我的愚蠢而來的嗎？<br><br>快離開吧，已經太遲了。」</p>
            <p class="text-xs text-slate-400">持有：死亡騎士之書 ×${books}．吉爾塔斯的封印 ×${seals}．完整的召喚球 ×${orbs}</p>
            <div class="space-y-2 pt-2">
                <button class="w-full text-left px-3 py-2 rounded bg-indigo-900/60 hover:bg-indigo-800 border border-indigo-500/40 ${books < 1 ? 'opacity-50' : ''}" onclick="sanctuaryEnter('dark_elf_sanctuary','item_dk_book')">⚔️ 進入 黑暗妖精聖地</button>
                <button class="w-full text-left px-3 py-2 rounded bg-rose-900/60 hover:bg-rose-800 border border-rose-500/40 ${books < 1 ? 'opacity-50' : ''}" onclick="sanctuaryEnter('cursed_dark_elf_sanctuary','item_dk_book')">💀 進入 受詛咒的黑暗妖精聖地</button>
                <button class="w-full text-left px-3 py-2 rounded bg-purple-900/60 hover:bg-purple-800 border border-purple-500/40 ${seals < 1 ? 'opacity-50' : ''}" onclick="sanctuaryEnter('collapsed_elder_council_hall','item_giltas_seal')">👑 交出 吉爾塔斯的封印</button>
            </div>
            <p class="text-xs text-slate-500 pt-1">挑戰吉爾塔斯時若身上持有 完整的召喚球：戰敗回村將消耗 1 顆，吉爾塔斯的 HP 會保持不變（暫停回血）直到你再次進入；沒有完整的召喚球則重新進入將是全新的吉爾塔斯。</p>
        </div>`;
}



function renderArkataBuyback(el) {
    let log = Array.isArray(player.deathLog) ? player.deathLog : [];
    let rows = log.map((r, i) => {
        let cost = (typeof window.__afkBuybackCost === 'function') ? window.__afkBuybackCost(r) : (r.lv || 1) * (r.lv || 1) * 1000;    
        let back = Math.floor((r.loss || 0) * 0.5);
        let when = r.t ? new Date(r.t).toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
        let ok = (player.gold || 0) >= cost;
        return `
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">Lv <span class="text-amber-300 font-bold">${r.lv}</span> 陣亡${when ? `<span class="text-xs text-slate-500">（${when}）</span>` : ''}　損失 <span class="text-red-300 font-bold">${(r.loss || 0).toLocaleString()}</span> 經驗<br>
                    <span class="text-xs text-slate-400">買回 <span class="text-emerald-300 font-bold">${back.toLocaleString()}</span> 經驗（50%）・費用 <span class="text-yellow-300">${cost.toLocaleString()}</span> 金幣</span></div>
                <button class="btn ${ok ? 'bg-yellow-700 hover:bg-yellow-600 border-yellow-500' : 'bg-slate-600 border-slate-500 opacity-60 cursor-not-allowed'} py-2 px-4 font-bold shrink-0" ${ok ? '' : 'disabled'} onclick="arkataBuyback(${i})">買回</button>
            </div>`;
    }).join('');
    
    let lost = Array.isArray(player.pvpLostItems) ? player.pvpLostItems : [];
    let dia = (typeof pandoraGetSharedDiamonds === 'function') ? pandoraGetSharedDiamonds() : 0;
    let itemRows = lost.map((r, i) => {
        let d = r && r.item && DB.items[r.item.id];
        if (!d) return '';
        let nm = (typeof getItemFullName === 'function') ? getItemFullName(r.item) : d.n;
        let cl = (typeof getItemColor === 'function') ? getItemColor(r.item) : 'text-white';
        let when = r.t ? new Date(r.t).toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
        let ok = dia >= ARKATA_REDEEM_COST;
        return `
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm leading-relaxed"><span class="${cl} font-bold">${nm}</span>${when ? `<span class="text-xs text-slate-500">（${when} 遺失）</span>` : ''}<br>
                    <span class="text-xs text-slate-400">贖回費用 <span class="text-sky-300 font-bold">${ARKATA_REDEEM_COST.toLocaleString()}</span> 龍之鑽石</span></div>
                <button class="btn ${ok ? 'bg-sky-800 hover:bg-sky-700 border-sky-500' : 'bg-slate-600 border-slate-500 opacity-60 cursor-not-allowed'} py-2 px-4 font-bold shrink-0" ${ok ? '' : 'disabled'} onclick="arkataRedeemItem(${i})">贖回</button>
            </div>`;
    }).join('');
    el.innerHTML = `
        <div class="flex flex-col gap-3 p-1">
            <div class="text-slate-300 text-sm leading-relaxed">聖使阿卡塔：逝者失去的事物不會真正消散——我能以聖光為你凝聚回來。</div>

            <div class="text-sky-300 font-bold text-sm border-b border-sky-900/60 pb-1">裝備贖回</div>
            <div class="text-xs text-slate-400">邪惡狀態下死亡遺失的裝備會被記錄：${lost.length} / 5（滿 5 件後新的遺失會擠掉最舊的一筆）・持有龍之鑽石：<span class="text-sky-300">${dia.toLocaleString()}</span></div>
            ${itemRows || '<div class="text-slate-500 text-sm bg-slate-800/40 border border-slate-700 rounded p-4 text-center">目前沒有遺失的裝備紀錄。</div>'}
            ${player.classicMode ? `
            <div class="text-amber-300 font-bold text-sm border-b border-amber-900/60 pb-1 mt-2">死亡經驗買回</div>
            <div class="text-xs text-slate-400">每筆死亡紀錄可花費「死亡時等級×等級×1000」金幣，取回實際損失經驗的一半。死亡紀錄：${log.length} / 10（滿 10 筆後新的死亡會擠掉最舊的一筆）・持有金幣：<span class="text-yellow-300">${(player.gold || 0).toLocaleString()}</span></div>
            ${rows || '<div class="text-slate-500 text-sm bg-slate-800/40 border border-slate-700 rounded p-4 text-center">目前沒有死亡紀錄。願聖光持續眷顧你。</div>'}` : ''}
        </div>`;
}
const ARKATA_REDEEM_COST = 1000;   


function arkataRedeemItem(i) {
    let list = Array.isArray(player.pvpLostItems) ? player.pvpLostItems : [];
    let rec = list[i];
    let host = document.getElementById('interaction-content');
    if (!rec || !rec.item || !DB.items[rec.item.id]) { list.splice(i, 1); if (host) renderArkataBuyback(host); return; }   
    if (typeof pandoraGetSharedDiamonds !== 'function' || typeof pandoraAdjustSharedDiamonds !== 'function') { logSys('<span class="text-red-400">龍之鑽石系統尚未載入，請重新整理後再試。</span>'); return; }
    if (pandoraGetSharedDiamonds() < ARKATA_REDEEM_COST) { logSys(`<span class="text-red-400">龍之鑽石不足（需要 ${ARKATA_REDEEM_COST.toLocaleString()}）。</span>`); return; }
    let pay = pandoraAdjustSharedDiamonds(-ARKATA_REDEEM_COST);
    if (!pay || !pay.ok) { logSys(`<span class="text-red-400">${(pay && pay.error) || '扣款失敗，請再試一次。'}</span>`); return; }
    let snap = JSON.parse(JSON.stringify(rec.item));
    list.splice(i, 1);   
    snap.uid = uid(); snap.cnt = 1; snap.lock = false; snap.junk = false;
    invAddOrStack(snap);
    if (typeof registerEquipObtained === 'function') registerEquipObtained(snap.id);   
    if (typeof auditTrackGain === 'function') auditTrackGain({ id: snap.id, cnt: 1 });
    let nm = (typeof getItemFullName === 'function') ? getItemFullName(snap) : (DB.items[snap.id] ? DB.items[snap.id].n : snap.id);
    logSys(`<span class="text-sky-300">聖使阿卡塔以聖光為你尋回了 <span class="font-bold">${nm}</span>（花費 ${ARKATA_REDEEM_COST.toLocaleString()} 龍之鑽石）。</span>`);
    if (typeof renderTabs === 'function') renderTabs();
    updateUI(); saveGame();
    if (host) renderArkataBuyback(host);
}
function arkataBuyback(i) {
    if (!player || !player.classicMode) return;   
    let log = Array.isArray(player.deathLog) ? player.deathLog : [];
    let r = log[i];
    if (!r) return;
    let cost = (typeof window.__afkBuybackCost === 'function') ? window.__afkBuybackCost(r) : (r.lv || 1) * (r.lv || 1) * 1000;    
    let back = Math.floor((r.loss || 0) * 0.5);
    if (back <= 0) { log.splice(i, 1); renderArkataBuyback(document.getElementById('interaction-content')); return; }   
    if ((player.gold || 0) < cost) { logSys('金幣不足，無法買回經驗。'); return; }
    player.gold -= cost;
    log.splice(i, 1);   
    player.exp += back;
    checkLvUp();
    logSys(`<span class="text-emerald-300">聖使阿卡塔為你凝聚回 ${back.toLocaleString()} 點經驗（花費 ${cost.toLocaleString()} 金幣）。</span>`);
    if (typeof calcStats === 'function') calcStats();
    updateUI(); saveGame();
    renderArkataBuyback(document.getElementById('interaction-content'));
}



function openPandoraShortcut() {
    let panel = document.getElementById('town-interaction-container');
    if (!panel) return;
    if (panel.parentElement && panel.parentElement.id === 'town-view') document.body.appendChild(panel);
    interactNPC('npc_pandora', 'town_talking');
}

function interactNPC(npcId, townId) {
    let npc = DB.towns[townId].npcs.find(n => n.id === npcId);
    if(!npc) return;
    if ((npc.id === 'npc_esti' || npc.id === 'npc_tros') && typeof clanNpcVisible === 'function' && !clanNpcVisible(npc.id, townId)) return;
    if (npc.classicHide && player.classicMode) return;   
    if (npc.classicOnly && !player.classicMode) return;   
    _activePanel = null;   

    
    
    if (npc.type === 'warehouse' && typeof openWarehouseWindow === 'function') {
        openWarehouseWindow();
        return;
    }

    
    document.getElementById('town-interaction-container').classList.remove('hidden');
    document.getElementById('town-interaction-container').classList.add('flex');
    
    document.getElementById('interaction-npc-name').innerText = ((npc.id === 'npc_esti' || npc.id === 'npc_tros') && typeof clanNpcDisplayName === 'function') ? clanNpcDisplayName() : npc.n;
    document.getElementById('interaction-npc-title').innerText = `[${npc.title}]`;
    
    let contentDiv = document.getElementById('interaction-content');
    contentDiv.innerHTML = '';

    
    if (npc.type === 'shop' || npc.id === 'npc_gilen') {
        renderTownShop(contentDiv, npc.id);
    } else if (npc.id === 'npc_arena') {   
        renderPvpArenaNPC(contentDiv);
    } else if (npc.id === 'npc_arkata') {   
        renderArkataBuyback(contentDiv);
    } else if (npc.id === 'npc_doruga_bell') {   
        renderDorugaBell(contentDiv);
    } else if (npc.id === 'npc_riley_aide') {   
        renderRileyAide(contentDiv);
    } else if (npc.id === 'npc_obel' || npc.id === 'npc_hert' || npc.id === 'npc_diren') {   
        renderObelNPC(contentDiv);
    } else if (npc.id === 'npc_pandora') { 
        renderPandoraGacha(contentDiv);
    } else if (npc.id === 'npc_elion') {
        renderElionUI(contentDiv);
    } else if (npc.id === 'npc_moli' || npc.id === 'npc_ladal') { 
        renderMoliCraft(contentDiv);
    } else if (npc.id === 'npc_brabo') { 
        renderBraboCraft(contentDiv);
    } else if (npc.id === 'npc_finn' || npc.id === 'npc_falin') { 
        renderFinnCraft(contentDiv, npc.id);
    } else if (npc.id === 'npc_joel' || npc.id === 'npc_ryan') { 
        renderJoelCraft(contentDiv, npc.id);
    } else if (npc.id === 'npc_runde' || npc.id === 'npc_kang' || npc.id === 'npc_brudica') {   
        renderDarkTrial(contentDiv, npc.id);
    } else if (['npc_nalien', 'npc_rekne', 'npc_narupa', 'npc_elfqueen', 'npc_elf', 'npc_ent', 'npc_pan', 'npc_moliya', 'npc_hector', 'npc_herbert', 'npc_lumiel', 'npc_ibelbin', 'npc_tas', 'npc_robinson', 'npc_kupu', 'npc_lentis', 'npc_upni', 'npc_bamut', 'npc_flame_shadow', 'npc_imp', 'npc_flame_smith', 'npc_norse', 'npc_keluya', 'npc_dytite', 'npc_bartel', 'npc_pir', 'npc_zeus_golem', 'npc_rabiani', 'npc_david', 'npc_flame_aide', 'npc_kororanz', 'npc_sebas', 'npc_mystic_mage', 'npc_atelier', 'npc_mimi'].includes(npc.id)) {
        renderUniversalCraft(contentDiv, npc.id);
    } else if (npc.id === 'npc_dantes_lord') {   
        renderDantesGate(contentDiv);
    } else if (npc.id === 'npc_digallatin') {
        renderDigallatin(contentDiv);
    } else if (npc.id === 'npc_os') {
        renderOsQuest(contentDiv);
    } else if (npc.id === 'npc_taras') { 
        renderTarasQuest(contentDiv);
    } else if (npc.id === 'npc_masha') { 
        renderMashaQuest(contentDiv);
    } else if (npc.id === 'npc_gunter') {
        renderGunterQuest(contentDiv);
    } else if (npc.id === 'npc_yuria') {
        renderYuriaQuest(contentDiv);
    } else if (npc.id === 'npc_shenien') {
        renderShenien(contentDiv);
    } else if (npc.id === 'npc_duwen') {
        renderDuwen(contentDiv);
    } else if (npc.id === 'npc_procel') {
        renderProcel(contentDiv);
    } else if (npc.id === 'npc_mother') {
        renderMotherQuest(contentDiv);
    } else if (npc.id === 'npc_ricky') {
        renderRickyQuest(contentDiv);
    } else if (npc.id === 'npc_red') {
        renderRedQuest(contentDiv);
    } else if (npc.id === 'npc_shimizhe') {
        renderShimizheExchange(contentDiv);
    
    } else if (npc.id === 'npc_james') { 
        renderJamesQuest(contentDiv);
    } else if (npc.id === 'npc_esti') {
        renderPledgeNPC(contentDiv, 'esti');
    } else if (npc.id === 'npc_tros') {
        renderPledgeNPC(contentDiv, 'tros');
    } else if (npc.id === 'npc_bian') {
        renderBianAttr(contentDiv);   
    } else if (npc.id === 'npc_ismael') {
        renderIsmaelExchange(contentDiv);
    } else if (npc.id === 'npc_sherine') {
        renderSherinePray(contentDiv);
    } else if (npc.id === 'npc_io') {
        renderIoExchange(contentDiv);   
    } else if (npc.id === 'npc_lachesis') {
        renderLachesisSplit(contentDiv);   
    } else if (npc.id === 'npc_han') {
        renderHanNPC(contentDiv);
    } else if (npc.id === 'npc_kent_guard') {
        renderCastleGuard(contentDiv, 'kent');
    } else if (npc.id === 'npc_ww_guard') {
        renderCastleGuard(contentDiv, 'windwood');
    } else if (npc.id === 'npc_heine_guard') {
        renderCastleGuard(contentDiv, 'heine');
    } else if (npc.type === 'ally') {
        renderAllyNPC(contentDiv);
    } else if (npc.type === 'warehouse') {
        renderWarehouseNPC(contentDiv);   
    } else if (npc.type === 'petstore') {   
        try { if (typeof _petRosterResync === 'function') _petRosterResync(); } catch (e) {}   
        renderPetStorageNPC(contentDiv);
    } else if (npc.id === 'npc_isba') {
        renderIsbaTravel(contentDiv);
    } else if (npc.id === 'npc_doll_merchant') {
        renderCardSynth(contentDiv);
    } else {
        
        contentDiv.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full text-slate-500 py-12">
                <span class="text-6xl mb-4">🚧</span>
                <span class="text-xl font-bold text-slate-400">系統建置中</span>
                <span class="text-sm mt-2">此 NPC 的 [${npc.title}] 功能將在後續版本開放。</span>
            </div>
        `;
    }
}

function closeNpcInteraction() {
    
    
    document.getElementById('town-interaction-container').classList.add('hidden');
    document.getElementById('town-interaction-container').classList.remove('flex');
    { let _m = document.getElementById('town-npc-map'); if (_m) _m.classList.remove('hidden'); }   
    
    { let _c = document.getElementById('town-npc-container'); if (_c) _c.classList.add('hidden'); }   
}







const NPC_SPR = {
    '1045': { g: '1045', f: 8 }, '51': { g: '51', f: 4, shadow: false }, '237': { g: '237', f: 6 }, '261': { g: '261', f: 4 },
    '902': { g: '902', f: 6, shadow: false }, '866': { g: '866', f: 6 }, '847': { g: '847', f: 6, mul: 1.35 }, '1762': { g: '1762', f: 8, mul: 1.1, w: 8 },   
    '1788': { g: '1788', f: 6 }, '2524': { g: '2524', f: 8 }, '118': { g: '118', f: 4 }, '31': { g: '31', f: 4, mul: 0.8, shadow: false }, '31b': { g: '31b', f: 3, mul: 0.8, shadow: false },
    '457': { g: '457', f: 6 }, '460': { g: '460', f: 6 }, '875': { g: '875', f: 12, shadow: false },   
    '98': { g: '98', f: 6 }, '949': { g: '949', f: 6 }, '100': { g: '100', f: 6 }, '854': { g: '854', f: 16, mul: 0.72 },
    '854q': { g: '854', f: 16, mul: 0.86, tint: 'sepia(.55) saturate(1.7) hue-rotate(-18deg) brightness(1.12) drop-shadow(0 3px 2px rgba(0,0,0,.55))' },
    '916': { g: '916', f: 6 }, '920': { g: '920', f: 7 }, '918': { g: '918', f: 6 }, '864': { g: '864', f: 6, mul: 1.05, shadow: false },
    '727': { g: '727', f: 6, shadow: false }, '914': { g: '914', f: 6 }, '1256': { g: '1256', f: 8 }, '1307': { g: '1307', f: 8, shadow: false },
    '1049': { g: '1049', f: 6 }, '1305': { g: '1305', f: 8 }, '1314': { g: '1314', f: 6 }, '1768': { g: '1768', f: 8 },
    '1254': { g: '1254', f: 6 }, '1276': { g: '1276', f: 21 }, '1278': { g: '1278', f: 13 }, '1766': { g: '1766', f: 13 },
    '3858': { g: '3858', f: 12 }, '1222': { g: '1222', f: 8 }, '2538': { g: '2538', f: 10, mul: 1.3 }, '2540': { g: '2540', f: 10, mul: 1.3, shadow: false },
    '1148': { g: '1148', f: 1 }, '1149': { g: '1149', f: 1, shadow: false },   
    '2725': { g: '2725', f: 1, shadow: false },   
    '3227': { g: '3227', f: 12 }, '3225': { g: '3225', f: 12 },   
    
    '1839': { g: '1839', f: 9 }, '2813': { g: '2813', f: 9 }, '2794': { g: '2794', f: 9 }, '2829': { g: '2829', f: 11 },
    '2801': { g: '2801', f: 8 }, '2820': { g: '2820', f: 15 }, '6899': { g: '6899', f: 12 }, '6757': { g: '6757', f: 12 },
    '6690': { g: '6690', f: 12 }, '6804': { g: '6804', f: 12, shadow: false },
    '5454': { g: '5454', f: 1 },   
    '2141': { g: '2141', f: 6 },   
    '10669': { g: '10669', f: 3 },   
    '7618': { g: '7618', f: 12 },   
    
    '1312': { g: '1312', f: 10 }, '2060': { g: '2060', f: 8 }, '2090': { g: '2090', f: 8 }, '4127': { g: '4127', f: 16 },
    '1296': { g: '1296', f: 8 }, '1208': { g: '1208', f: 6 }, '2767': { g: '2767', f: 8 }
};

const NPC_SPR_FIXED = {
    npc_isba: '1045', npc_gilen: '237', npc_joel: '261', npc_elpin: '902', npc_narupa: '866', npc_ent: '847',
    npc_zeus_golem: '1762', npc_keluya: '1788', npc_imp: '2524', npc_basin: '118', npc_brabo: '31b', npc_mother: '2725', npc_ladal: '457',
    npc_falin: '460', npc_pan: '875', npc_pandora: '98', npc_linda: '949', npc_gunter: '100', npc_elf: '854',
    npc_elfqueen: '854q', npc_robinson: '916', npc_elion: '920', npc_wh_elf: '918', npc_rekne: '864', npc_ryan: '727',
    npc_nalien: '914', npc_flame_shadow: '2538', npc_flame_aide: '2540', npc_flame_smith: '1768',
    npc_esti: '3227', npc_tros: '3225',   
    
    npc_kupu: '1839', npc_rabiani: '1307', npc_runde: '2813', npc_kang: '2794', npc_brudica: '2829',
    npc_skvati: '2801', npc_saedia: '2820', npc_shenien: '6899', npc_bartel: '6757', npc_sphere: '6690',
    npc_dantes_lord: '5454', npc_atelier: '1768',   
    npc_arkata: '2141',   
    npc_arena: '1305',    
    
    npc_doruga_bell: '7618', npc_mimi: '914', npc_riley_aide: '460',
    
    
    
    
    npc_herbert: '1312', npc_taras: '2060', npc_bayes: '2090', npc_shimizhe: '4127',
    npc_evert: '1296', npc_hector: '1208', npc_wino: '1254', npc_digallatin: '2767',
    npc_ismael: '460', npc_os: '916', npc_dytite: '237', npc_moliya: '1307',
    
    npc_obel: '1049', npc_hert: '1049', npc_diren: '1049'
};

const NPC_SPR_POOL = {
    shop: ['1256', '1307'],
    craft: ['1314', '1768', '1305'],
    quest: ['1254', '1278', '1766', '3858', '1276'],
    exchange: ['1049', '1256'],
    pledge: ['3858', '1766'],
    bless: ['1788'], pray: ['918'], mastery: ['1222'], synth: ['1307'], skill: ['237'], travel: ['1045'], petstore: ['100', '727']   
};

const NPC_SPR_ROLE = { warehouse: '10669', ally: '51', castleguard: '1222' };   

const NPC_SPR_FALLBACK = ['1256', '1307', '1314', '1768', '1305', '1254', '1278', '1766', '3858', '1276',
    '237', '261', '902', '1045', '457', '460', '727', '914', '916', '918', '920', '949', '100', '118', '1788', '1222', '1049',
    '866', '875', '1762', '864', '2524', '2538', '2540', '31', '847', '854'];   


const NPC_SPR_FEMALE = new Set(['98', '949', '1307', '3858', '854q', '3227', '866', '864', '6804']);

const NPC_SPR_FEMALE_POOL = ['949', '1307', '3858', '98', '6804'];

const NPC_FEMALE_IDS = new Set([
    'npc_shenien', 'npc_yuria', 'npc_lachesis', 'npc_moliya', 'npc_moli', 'npc_saedia',
    'npc_brudica', 'npc_sherine', 'npc_io', 'npc_masha', 'npc_doll_merchant',
    'npc_lumiel',   
    'npc_lucy',     
    'npc_mimi'      
]);

function _npcSpriteKey(npc, usedSet) {
    if (NPC_SPR_FIXED[npc.id]) return NPC_SPR_FIXED[npc.id];
    if (NPC_SPR_ROLE[npc.type]) return NPC_SPR_ROLE[npc.type];   
    let fem = NPC_FEMALE_IDS.has(npc.id);
    if (fem) {   
        let off = 0, L = NPC_SPR_FEMALE_POOL.length;
        for (let i = 0; i < npc.id.length; i++) off = (off + npc.id.charCodeAt(i)) % L;
        for (let n = 0; n < L; n++) { let k = NPC_SPR_FEMALE_POOL[(off + n) % L]; if (!usedSet.has(k) && NPC_SPR[k]) return k; }
    }
    let pool = NPC_SPR_POOL[npc.type] || [];
    if (pool.length) {   
        let po = 0, PL = pool.length;
        for (let i = 0; i < npc.id.length; i++) po = (po + npc.id.charCodeAt(i)) % PL;
        for (let n = 0; n < PL; n++) { let k = pool[(po + n) % PL]; if (!usedSet.has(k) && NPC_SPR[k] && (fem || !NPC_SPR_FEMALE.has(k))) return k; }   
    }
    for (const k of NPC_SPR_FALLBACK) if (!usedSet.has(k) && NPC_SPR[k] && (fem || !NPC_SPR_FEMALE.has(k))) return k;
    for (const k of NPC_SPR_FALLBACK) if (!usedSet.has(k) && NPC_SPR[k]) return k;   
    return '1256';
}

let _npcFrameCache = {};
function _npcFrames(key) {
    if (_npcFrameCache[key]) return _npcFrameCache[key];
    let cat = NPC_SPR[key], arr = [];
    if (cat) for (let i = 0; i < cat.f; i++) { let im = new Image(); im.src = 'assets/npc/' + cat.g + '/idle_' + i + '.png'; arr.push(im); }
    _npcFrameCache[key] = arr;
    return arr;
}
let _npcWeaponFrameCache = {};
function _npcWeaponFrames(key) {   
    if (_npcWeaponFrameCache[key]) return _npcWeaponFrameCache[key];
    let cat = NPC_SPR[key], arr = [];
    if (cat && cat.w) for (let i = 0; i < cat.w; i++) { let im = new Image(); im.src = 'assets/npc/' + cat.g + '/idle_w_' + i + '.png'; arr.push(im); }
    _npcWeaponFrameCache[key] = arr;
    return arr;
}






const TOWN_NPC_SPOTS = {
    
    town_silver_knight: [[20, 60], [79, 56], [39, 77], [25, 80], [52, 36], [64, 36], [41, 36]],   
    
    town_talking: [[24, 40], [48, 40], [20, 63], [51, 82], [82, 41], [67, 34], [60, 23], [38, 62], [45, 75], [62, 89], [80, 88]],   
    
    town_elf: [[30, 48], [42, 33], [57, 30], [72, 34], [22, 60], [69, 49], [48, 62], [44, 74], [84, 43], [55, 70], [30, 72], [84, 74], [15, 88], [63, 63]],   
    
    town_giran: [[69, 81], [81, 56], [88, 79], [57, 88], [38, 66], [54, 66], [66, 42], [19, 39], [58, 33], [24, 84]],   
    
    town_heine: [[29, 67], [41, 26], [56, 29], [22, 41], [50, 50], [62, 45], [28, 88]],
    
    town_aden: [[19, 62], [76, 30], [64, 48], [42, 68], [69, 77], [31, 40]],
    
    town_oren: [[63, 52], [53, 29], [45, 55], [33, 49], [77, 59], [22, 72]],
    
    town_gludio: [[62, 36]],
    
    
    town_gludin: [[38, 58], [23, 46], [33, 81], [70, 55], [48, 36]],
    
    town_witon: [[70, 37], [48, 52], [27, 40], [13, 72], [66, 79], [77, 48], [38, 84], [24, 57], [88, 30]],
    
    town_hyperia: [[15, 32], [48, 24], [68, 56], [48, 55]],
    
    town_ivory_tower: [[20, 60], [35, 31], [38, 55], [78, 50], [76, 28], [62, 32], [52, 58], [89, 76]],
    
    town_elder_council: [[50, 38], [63, 60]],
    
    town_sherine: [[67, 48], [42, 64], [16, 33]],
    
    town_silent: [[19, 44], [72, 37], [36, 35], [40, 58], [35, 80], [52, 50], [78, 68], [63, 60]],
    
    town_behemoth: [[28, 44], [55, 32], [66, 62], [44, 56]],
    
    town_flame_audience: [[48, 60], [24, 80], [18, 42], [70, 32]],
    
    town_pirate_village: [[50, 28], [28, 40], [73, 36]],
    
    town_pride: [[24, 62], [72, 48], [49, 58]],
    
    town_rift: [[48, 58], [30, 50], [66, 46]],
    
    
    
    
    town_kent_castle: [[42, 37], [65, 36], [43, 52], [66, 54], [48, 67], [61, 61], [50, 35], [50, 35], [54, 47], [72, 64]],
    
    town_windwood_castle: [[37, 43], [61, 43], [40, 57], [48, 35], [48, 35], [60, 59], [48, 72]],
    
    
    
    
    town_heine_castle: [[52, 84], [76, 62], [68, 72], [66, 34], [42, 22], [42, 22], [27, 48], [66, 54]]
};

const TOWN_WANDERING_BUYER_SPOTS = {
    town_silver_knight: [55, 60], town_talking: [53, 60], town_elf: [54, 48], town_gludio: [50, 60], town_gludin: [50, 58],
    town_giran: [48, 48], town_heine: [43, 64], town_oren: [54, 70], town_aden: [60, 62],
    town_elder_council: [38, 60], town_pride: [62, 70], town_rift: [30, 50], town_ivory_tower: [69, 63],
    town_witon: [52, 68], town_silent: [54, 72], town_hyperia: [57, 68], town_behemoth: [52, 72],
    town_pirate_village: [56, 58]
};

const TOWN_WANDERING_BUYER_OFFSETS = [[0, 0], [-12, 0], [12, 0], [0, -14], [0, 14], [-12, -10], [12, -10], [-12, 10], [12, 10]];
const TOWN_WANDERING_BUYER_MIN_GAP = 12;   


const TOWN_NPC_POS_OVERRIDE = {
    
    town_elf: { npc_ent: [84, 43], npc_elfqueen: [48, 62] },
    
    
    town_kent_castle: { npc_esti: [50, 35], npc_tros: [50, 35] },      
    town_windwood_castle: { npc_esti: [48, 35], npc_tros: [48, 35] },  
    town_heine_castle: { npc_esti: [42, 22], npc_tros: [42, 22] },     
    town_pride: { _pride_entrance: [49, 58] },                          
    town_rift: { _rift_entrance: [48, 58] }                             
};

const ALLY_GUILD_TOWN_SPOTS = {
    town_silver_knight: [70, 72], town_windwood_castle: [31, 70], town_talking: [43, 52], town_elf: [75, 78],
    town_gludio: [72, 60], town_giran: [75, 68], town_aden: [48, 84], town_elder_council: [74, 70],
    town_pride: [31, 75], town_rift: [66, 46], town_ivory_tower: [68, 84], town_witon: [64, 58],
    town_sherine: [28, 72], town_silent: [64, 74], town_hyperia: [73, 65], town_behemoth: [75, 52],
    town_flame_audience: [65, 74], town_pirate_village: [28, 70]
};
function ensureTownAllyGuilds() {
    if (!DB || !DB.towns) return;
    Object.keys(ALLY_GUILD_TOWN_SPOTS).forEach(townId => {
        let town = DB.towns[townId];
        if (!town || !Array.isArray(town.npcs) || town.npcs.some(npc => npc && npc.type === 'ally')) return;
        let id = 'npc_ally_' + townId.replace(/^town_/, '');
        town.npcs.push({ id:id, n:'傭兵公會', title:'協力', type:'ally', d:'傭兵公會替你牽起命運的絲線，召喚其他存檔位的角色一起作戰，並可管理出戰隊員的裝備與專屬任務。' });
        let overrides = TOWN_NPC_POS_OVERRIDE[townId] || (TOWN_NPC_POS_OVERRIDE[townId] = {});
        overrides[id] = ALLY_GUILD_TOWN_SPOTS[townId];
    });
}
ensureTownAllyGuilds();
function _townNpcLayout(n, townId) {
    if (n <= 0) return [];
    let spots = TOWN_NPC_SPOTS[townId];
    let out = [];
    if (spots && spots.length) {
        for (let i = 0; i < n; i++) {
            let s = spots[i % spots.length], wrap = Math.floor(i / spots.length);
            out.push({ x: Math.min(92, s[0] + wrap * 3), y: Math.min(90, s[1] + wrap * 2) });   
        }
        return out;
    }
    
    let cols = Math.max(1, Math.min(n, Math.round(Math.sqrt(n * 1.7))));
    let rows = Math.ceil(n / cols);
    let per = [], rem = n, left = rows;
    for (let r = 0; r < rows; r++) { let c = Math.ceil(rem / left); per.push(c); rem -= c; left--; }
    let colStep = 15, rowStep = 16, yc = 60, idx = 0;
    for (let r = 0; r < rows; r++) {
        let m = per[r];
        let y0 = yc + (r - (rows - 1) / 2) * rowStep;
        for (let j = 0; j < m; j++, idx++) {
            let x = 50 + (j - (m - 1) / 2) * colStep + ((idx * 37) % 5 - 2) * 0.35;
            let y = y0 + ((idx * 29) % 3 - 1) * 0.3;
            out.push({ x: Math.max(8, Math.min(92, x)), y: Math.max(22, Math.min(90, y)) });
        }
    }
    return out;
}

function _townNpcMapPoint(npc, index, pos, overrides) {
    let ov = overrides[npc.id];
    return ov ? { x: ov[0], y: ov[1] } : (pos[npc._spotIdx != null ? npc._spotIdx : index] || { x: 50, y: 60 });
}

function _townPointDistance(a, b) {
    
    return Math.hypot((a.x - b.x) * (16 / 9), a.y - b.y);
}

function _townWanderingBuyerPositions(vis, townId, pos, overrides) {
    let base = TOWN_WANDERING_BUYER_SPOTS[townId];
    if (!base) return {};
    let occupied = vis
        .filter(npc => !npc._wanderer)
        .map((npc, index) => _townNpcMapPoint(npc, index, pos, overrides));
    let buyers = vis
        .filter(npc => npc._wanderer)
        .sort((a, b) => (a.currency === 'gold' ? 1 : 0) - (b.currency === 'gold' ? 1 : 0));
    let out = {};

    buyers.forEach((npc, index) => {
        let candidates = TOWN_WANDERING_BUYER_OFFSETS.map(offset => ({
            x: Math.max(8, Math.min(92, base[0] + offset[0])),
            y: Math.max(22, Math.min(90, base[1] + offset[1]))
        }));
        let gapOf = point => occupied.length
            ? Math.min.apply(null, occupied.map(other => _townPointDistance(point, other)))
            : Infinity;
        let baseGap = gapOf(candidates[0]);
        
        let best = (index === 0 && baseGap >= TOWN_WANDERING_BUYER_MIN_GAP)
            ? candidates[0]
            : candidates.reduce((picked, point) => gapOf(point) > gapOf(picked) ? point : picked, candidates[0]);
        out[npc.id] = best;
        occupied.push(best);   
    });
    return out;
}


function _townMapBg(townId) {
    let cat = (typeof mapCategoryOf === 'function') ? mapCategoryOf(townId) : null;
    let ov = 'linear-gradient(rgba(15,23,42,.12), rgba(15,23,42,.30))';
    try {
        if (typeof TOWN_BG_1920 !== 'undefined' && TOWN_BG_1920[townId])
            return ov + ', url("assets/area/1920x1080/' + TOWN_BG_1920[townId] + '.jpg")';
        let timg = ((typeof SPECIAL_TOWN_BG !== 'undefined') && SPECIAL_TOWN_BG[townId])
            || ((typeof TOWN_AREA_BG !== 'undefined') && cat && TOWN_AREA_BG[cat]) || null;
        if (timg) return ov + ', url("assets/background/' + timg + '")';
    } catch (e) {}
    return 'linear-gradient(#334155, #1e293b)';
}

let _townNpcSprites = [];
function _townCastleCrownHtml(npc) {
    if (!npc || typeof siegeVictoryActive !== 'function' || !siegeVictoryActive()) return '';
    let royalNpc = npc.id === 'npc_esti' || npc.id === 'npc_tros';
    let royalPlayer = !!npc._wanderer && (npc.avatar === '王子' || npc.avatar === '公主');
    return (royalNpc || royalPlayer)
        ? '<img class="tn-castle-crown" src="assets/ui/castle-crown.gif?v=v3.6.22" alt="" aria-hidden="true" draggable="false">'
        : '';
}


const TN_NPC_CROWN_ANCHOR = { '3227':[19,53], '3225':[18,87] };



function _townCastleCrownBox(img) {
    if (!img || !img.complete || !(img.naturalWidth > 0) || !(img.naturalHeight > 0)) return null;
    let src = img.currentSrc || img.src || '';
    let srcText = '';
    try { srcText = decodeURIComponent(String(src || '')).replace(/\\/g, '/'); } catch (e) { srcText = String(src || '').replace(/\\/g, '/'); }
    
    let cm = srcText.match(/\/assets\/classanim\/([^/]+)\/unarmed_idle_/);
    if (cm && typeof PM_CROWN_ANCHOR === 'object' && PM_CROWN_ANCHOR[cm[1] + ':unarmed']) {
        let a = PM_CROWN_ANCHOR[cm[1] + ':unarmed'];
        return { x: a[0], bottom: a[1] };
    }
    
    let nm = srcText.match(/\/assets\/npc\/([^/]+)\//);
    if (nm && TN_NPC_CROWN_ANCHOR[nm[1]]) {
        let a = TN_NPC_CROWN_ANCHOR[nm[1]];
        return { x: a[0], bottom: a[1] };
    }
    return { x: Math.round(img.naturalWidth / 2), bottom: img.naturalHeight };   
}
function _townCastleCrownAlign(crown, bodyImg) {
    if (!crown || !bodyImg) return;
    let box = _townCastleCrownBox(bodyImg);
    if (!box) return;
    crown.style.left = box.x + 'px';
    crown.style.bottom = box.bottom + 'px';
}
function townResidentsForMap(townId) {
    const td = DB.towns[townId];
    if (!td) return [];
    
    let vis = (td.npcs || []).filter(npc => {
        if (npc.id === 'npc_esti' || npc.id === 'npc_tros') {
            return typeof clanNpcVisible === 'function' && clanNpcVisible(npc.id, townId);
        }
        if (npc.darkOnly && player.cls !== 'dark') return false;
        if (npc.classicHide && player.classicMode) return false;
        if (npc.classicOnly && !player.classicMode) return false;   
        return true;
    }).map(npc => {
        if ((npc.id === 'npc_esti' || npc.id === 'npc_tros') && typeof clanNpcDisplayName === 'function') {
            return Object.assign({}, npc, { n:clanNpcDisplayName(), _sourceSpotIdx:(td.npcs || []).indexOf(npc) });
        }
        return npc;
    });
    
    if (townId === 'town_pride') vis.push({ id: '_pride_entrance', n: '傲慢之塔', title: '入口', _spr: '1148', _float: 'pride' });
    if (townId === 'town_rift') vis.push({ id: '_rift_entrance', n: '時空裂痕', title: '入口', _spr: '1149', _float: 'rift' });
    return vis;
}
function renderTownNPCMap(townId) {
    let map = document.getElementById('town-npc-map');
    if (!map) return;
    map.classList.remove('hidden');
    map.innerHTML = '';
    _townNpcSprites = [];
    try { map.style.backgroundImage = _townMapBg(townId); } catch (e) {}
    let td = DB.towns[townId];
    if (!td) return;
    const vis = townResidentsForMap(townId);
    
    try {
        if (typeof getWanderingBuyersForTown === 'function') {
            let wanderers = getWanderingBuyersForTown(townId);
            if (Array.isArray(wanderers)) vis.push.apply(vis, wanderers);
        } else if (typeof getWanderingBuyerForTown === 'function') {
            let wandering = getWanderingBuyerForTown(townId);
            if (wandering) vis.push(wandering);
        }
    } catch (e) {}
    if (!vis.length) return;
    
    
    
    {
        let _base = (td.npcs || []).length, _extra = 0;
        vis.forEach(npc => {
            let _oi = Number.isInteger(npc._sourceSpotIdx) ? npc._sourceSpotIdx : (td.npcs || []).indexOf(npc);
            npc._spotIdx = (_oi >= 0) ? _oi : (_base + (_extra++));
        });
    }
    let _spotN = vis.reduce((m, npc) => Math.max(m, (npc._spotIdx || 0) + 1), 0);
    let pos = _townNpcLayout(_spotN, townId);
    let ovr = TOWN_NPC_POS_OVERRIDE[townId] || {};
    let buyerPositions = _townWanderingBuyerPositions(vis, townId, pos, ovr);
    let used = new Set();
    
    
    vis.forEach(npc => { let fk = npc._spr || NPC_SPR_FIXED[npc.id] || NPC_SPR_ROLE[npc.type]; if (fk) used.add(fk); });
    vis.forEach((npc, i) => {
        let p = (npc._wanderer && buyerPositions[npc.id]) || _townNpcMapPoint(npc, i, pos, ovr);
        
        if (npc._wanderer && typeof wanderingBuyerSpriteData === 'function') {
            let spr = wanderingBuyerSpriteData(npc);
            let body0 = spr.frames && spr.frames[0] ? spr.frames[0].src : '';
            let shadow0 = spr.shadows && spr.shadows[0] ? spr.shadows[0].src : '';
            let el = document.createElement('div');
            el.className = 'town-npc wandering-player';
            el.dataset.worldNpc=npc.id;
            el.style.left = p.x + '%'; el.style.top = p.y + '%'; el.style.zIndex = Math.round(p.y * 10);
            let align = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(npc.alignmentValue) : Math.max(-32767, Math.min(32767, Math.round(Number(npc.alignmentValue) || 0)));
            let nameHtml = (typeof pvpNameHtml === 'function') ? pvpNameHtml(npc.n, align, 'tn-name') : '<span class="tn-name">' + npc.n + '</span>';
            let crownHtml = _townCastleCrownHtml(npc);
            if (crownHtml) el.classList.add('has-castle-crown');
            el.innerHTML =
                '<div class="tn-label">' + nameHtml + '<span class="tn-title">[' + (npc.title || '玩家收購') + ']</span></div>' +
                crownHtml +
                '<img class="tn-shadow" src="' + shadow0 + '" alt="" onload="this.parentElement.classList.add(\'has-tn-shadow\')" onerror="this.remove()">' +
                '<img class="tn-body" src="' + body0 + '" alt="">';
            el.onclick = () => openWanderingBuyerDialog(npc.id);
            map.appendChild(el);
            let bodyImg = el.querySelector('.tn-body');
            let shadowImg = el.querySelector('.tn-shadow');
            let crownImg = el.querySelector('.tn-castle-crown');
            if (crownImg) bodyImg.addEventListener('load', () => _townCastleCrownAlign(crownImg, bodyImg));
            if (crownImg) setTimeout(() => _townCastleCrownAlign(crownImg, bodyImg), 0);
            bodyImg.addEventListener('load', _scheduleTownLabelResolve, { once: true });
            _townNpcSprites.push({
                img: bodyImg,
                crown: crownImg,
                wimg: shadowImg,
                wframes: spr.shadows || null,
                frames: spr.frames || [],
                phase: (i * 3) % 8,
                last: -1
            });
            return;
        }
        let key = npc._spr || _npcSpriteKey(npc, used); used.add(key);
        let cat = NPC_SPR[key] || NPC_SPR['1256'];
        let el = document.createElement('div');
        el.className = 'town-npc';
            el.dataset.worldNpc=npc.id;
        el.style.left = p.x + '%'; el.style.top = p.y + '%'; el.style.zIndex = Math.round(p.y * 10);
        let crownHtml = _townCastleCrownHtml(npc);
        if (crownHtml) el.classList.add('has-castle-crown');
        el.innerHTML =
            '<div class="tn-label"><span class="tn-name">' + npc.n + '</span><span class="tn-title">' + npc.title + '</span></div>' +
            crownHtml +
            (cat.shadow === false ? '' : '<img class="tn-shadow" src="assets/npc/' + cat.g + '/idle_s_0.png" alt="" onload="this.parentElement.classList.add(\'has-tn-shadow\')" onerror="this.remove()">') +   
            '<img class="tn-body"' + (cat.tint ? (' style="filter:' + cat.tint + '"') : '') + ' src="assets/npc/' + cat.g + '/idle_0.png" alt="">' +
            (cat.w ? '<img class="tn-weapon" src="assets/npc/' + cat.g + '/idle_w_0.png" alt="" onerror="this.remove()">' : '');   
        if (npc._float === 'pride') el.onclick = () => openTownFloatWindow('傲慢之塔', '排名挑戰', renderPrideEntrance);
        else if (npc._float === 'rift') el.onclick = () => openTownFloatWindow('時空裂痕', '進入', renderRiftEntrance);
        else el.onclick = () => interactNPC(npc.id, townId);
        map.appendChild(el);
        let bodyImg = el.querySelector('.tn-body');
        let crownImg = el.querySelector('.tn-castle-crown');
        if (crownImg) bodyImg.addEventListener('load', () => _townCastleCrownAlign(crownImg, bodyImg));
        if (crownImg) setTimeout(() => _townCastleCrownAlign(crownImg, bodyImg), 0);
        bodyImg.addEventListener('load', _scheduleTownLabelResolve, { once: true });   
        let wImg = cat.w ? el.querySelector('.tn-weapon') : null;   
        _townNpcSprites.push({ img: bodyImg, crown: crownImg, wimg: wImg, wframes: (cat.w ? _npcWeaponFrames(key) : null), frames: _npcFrames(key), phase: (i * 3) % 8, last: -1 });
    });
    
    map.classList.toggle('show-labels', (typeof _showMobStatus === 'undefined') ? true : !!_showMobStatus);
    _scheduleTownLabelResolve();
}


function openTownFloatWindow(name, title, renderFn) {
    if (typeof _activePanel !== 'undefined') _activePanel = null;
    let c = document.getElementById('town-npc-container'); if (c) c.classList.add('hidden');
    let tic = document.getElementById('town-interaction-container');
    if (!tic) return;
    tic.classList.remove('hidden'); tic.classList.add('flex');
    document.getElementById('interaction-npc-name').innerText = name || '';
    document.getElementById('interaction-npc-title').innerText = title ? ('[' + title + ']') : '';
    let content = document.getElementById('interaction-content');
    content.innerHTML = '';
    try { if (typeof renderFn === 'function') renderFn(content); } catch (e) {}
}



function _resolveTownLabelOverlap() {
    try {
        let map = document.getElementById('town-npc-map');
        if (!map || map.dataset.worldTown || map.classList.contains('hidden') || !map.classList.contains('show-labels')) return;
        let scale = (map.getBoundingClientRect().width / (map.offsetWidth || 800)) || 1;
        let mapTop = map.getBoundingClientRect().top;
        let labels = [].slice.call(map.querySelectorAll('.town-npc .tn-label'));
        if (!labels.length) return;
        labels.forEach(l => { l.style.marginBottom = ''; l.style.marginLeft = ''; });   
        let entries = labels.map(l => ({
            l,
            r: l.getBoundingClientRect(),
            baseMargin: l.parentElement && l.parentElement.classList.contains('has-castle-crown') ? 17 : 5
        })).filter(e => e.r.width > 0);
        entries.sort((a, b) => a.r.top - b.r.top);   
        
        
        let mr = map.getBoundingClientRect(), mapBottom = mr.bottom, mapLeft = mr.left, mapRight = mr.right;
        let placed = [];
        for (let e of entries) {
            let r = e.l.getBoundingClientRect(), w = r.width, h = r.height;
            let dx = 0;
            if (r.left < mapLeft + 2) dx = (mapLeft + 2) - r.left; else if (r.right > mapRight - 2) dx = (mapRight - 2) - r.right;
            let hit = (x, t) => placed.some(p => x < p.right - 1 && x + w > p.left + 1 && t < p.bottom - 1 && t + h > p.top + 1);
            let x0 = r.left + dx, bx = x0, bt = r.top;
            if (hit(x0, r.top)) {
                
                let cands = [], step = h + 2;
                for (let k = -8; k <= 8; k++) for (let j = -5; j <= 5; j++) {
                    let x = x0 + j * w * 0.4, t = r.top + k * step;
                    if (t < mapTop + 1 || t + h > mapBottom - 1 || x < mapLeft + 1 || x + w > mapRight - 1) continue;
                    cands.push({ x, t, d: Math.abs(k * step) + Math.abs(j * w * 0.4) * 0.8 });
                }
                cands.sort((p, q) => p.d - q.d);
                let c = cands.find(c => !hit(c.x, c.t));
                if (!c && cands.length) {   
                    let ov = (x, t) => placed.reduce((a, p) => a + Math.max(0, Math.min(x + w, p.right) - Math.max(x, p.left)) * Math.max(0, Math.min(t + h, p.bottom) - Math.max(t, p.top)), 0);
                    c = cands.reduce((m, q) => { q.o = ov(q.x, q.t) + q.d * 0.5; return !m || q.o < m.o ? q : m; }, null);
                }
                if (c) { bx = c.x; bt = c.t; }
            }
            placed.push({ left: bx, right: bx + w, top: bt, bottom: bt + h });
            let shift = r.top - bt; dx = bx - r.left;
            if (Math.abs(shift) > 0.5) e.l.style.marginBottom = (e.baseMargin + shift / scale) + 'px';
            e.l.style.marginLeft = Math.abs(dx) > 0.5 ? (dx / scale) + 'px' : '';
        }
    } catch (err) {}
}
let _townLabelResolveT = null;
function _scheduleTownLabelResolve() {
    if (_townLabelResolveT) return;
    _townLabelResolveT = setTimeout(() => { _townLabelResolveT = null; _resolveTownLabelOverlap(); }, 70);
}

function _townNpcAnimTick() {
    let tv = document.getElementById('town-view');
    if (!tv || tv.classList.contains('hidden')) return;
    let map = document.getElementById('town-npc-map');
    if (!map || map.classList.contains('hidden')) return;
    if (!_townNpcSprites.length) return;
    let t = Date.now();
    for (const s of _townNpcSprites) {
        if (!s.frames || !s.frames.length) continue;
        let fi = (Math.floor(t / 125) + s.phase) % s.frames.length;
        if (fi !== s.last) {
            s.last = fi;
            let fr = s.frames[fi]; if (fr && fr.src) s.img.src = fr.src;
            if (s.crown) _townCastleCrownAlign(s.crown, s.img);
            if (s.wimg && s.wframes && s.wframes.length) { let wf = s.wframes[fi % s.wframes.length]; if (wf && wf.src) s.wimg.src = wf.src; }   
        }
    }
}
setInterval(_townNpcAnimTick, 125);   
