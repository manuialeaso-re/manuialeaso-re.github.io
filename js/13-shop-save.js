
const ELF_ELE = {
    fire:  { name:'\u706b', color:'#ef4444', cls:'text-red-400',     border:'#ef4444' },
    water: { name:'\u6c34', color:'#3b82f6', cls:'text-blue-400',    border:'#3b82f6' },
    wind:  { name:'\u98a8', color:'#10b981', cls:'text-emerald-400', border:'#10b981' },
    earth: { name:'\u5730', color:'#facc15', cls:'text-yellow-400',  border:'#facc15' }
};
const ELF_SWITCH_COST = 500000;

const SPECIAL_AREA_BG = {   
    kent_outer: 'assets/area/1920x1080/\u80af\u7279\u5916\u9580\u5340.jpg',
    kent_inner: 'assets/area/1920x1080/\u80af\u7279\u5167\u57ce.jpg',
    ww_outer: 'assets/area/1920x1080/\u98a8\u6728\u5916\u9580\u5340.jpg',
    ww_inner: 'assets/area/1920x1080/\u98a8\u6728\u5167\u57ce.jpg',
    heine_outer: 'assets/area/1920x1080/\u6d77\u97f3\u5916\u9580\u5340.jpg',
    heine_inner: 'assets/area/1920x1080/\u6d77\u97f3\u5167\u57ce.jpg',
    rift_battle: 'assets/area/1920x1080/\u6642\u7a7a\u88c2\u75d5\u6230\u5834.jpg',
    desert: 'assets/area/\u6c99\u6f20.jpg',   
    
    crystal_cave1: 'assets/area/\u6c34\u6676\u6d1e\u7a74.jpg', crystal_cave2: 'assets/area/\u6c34\u6676\u6d1e\u7a74.jpg', crystal_cave3: 'assets/area/\u6c34\u6676\u6d1e\u7a74.jpg',   
    fire_dragon: 'assets/area/\u706b\u9f8d\u7a9f.jpg',   
    elf_forest: 'assets/area/\u68ee\u6797.jpg', zone_01: 'assets/area/\u68ee\u6797.jpg', mirror_forest: 'assets/area/\u68ee\u6797.jpg',   
    zone_15: 'assets/area/\u6d1e\u7a9f.jpg', zone_16: 'assets/area/\u6d1e\u7a9f.jpg',   
    zone_17: 'assets/area/\u9f8d\u4e4b\u8c37\u5730\u76e3\u6df1\u5c64.jpg',   
    zone_22: 'assets/area/\u6d1e\u7a9f.jpg', zone_23: 'assets/area/\u6d1e\u7a9f.jpg', zone_24: 'assets/area/\u6d1e\u7a9f.jpg', zone_25: 'assets/area/\u6d1e\u7a9f.jpg',   
    zone_26: 'assets/area/\u6d1e\u7a9f.jpg', zone_27: 'assets/area/\u6d1e\u7a9f.jpg', zone_28: 'assets/area/\u6d1e\u7a9f.jpg',   
    zone_29: 'assets/area/\u9f8d\u4e4b\u8c37\u5730\u76e3\u6df1\u5c64.jpg', zone_30: 'assets/area/\u9f8d\u4e4b\u8c37\u5730\u76e3\u6df1\u5c64.jpg', zone_31: 'assets/area/\u9f8d\u4e4b\u8c37\u5730\u76e3\u6df1\u5c64.jpg',   
    zone_32: 'assets/area/\u6d1e\u7a9f.jpg',   
    zone_33: 'assets/area/\u9f8d\u4e4b\u8c37\u5730\u76e3\u6df1\u5c64.jpg',   
    zone_37: 'assets/area/\u8c61\u7259\u5854.jpg', zone_38: 'assets/area/\u8c61\u7259\u5854.jpg',   
    zone_39: 'assets/area/\u8c61\u7259\u5854\u6df1\u5c64.jpg', zone_40: 'assets/area/\u8c61\u7259\u5854\u6df1\u5c64.jpg', zone_41: 'assets/area/\u8c61\u7259\u5854\u6df1\u5c64.jpg',   
    hidden_lab_nolife: 'assets/area/\u8c61\u7259\u5854.jpg', hidden_lab_darkmagic: 'assets/area/\u8c61\u7259\u5854.jpg',   
    hidden_seal_spirit: 'assets/area/\u8c61\u7259\u5854\u6df1\u5c64.jpg', hidden_seal_monster: 'assets/area/\u8c61\u7259\u5854\u6df1\u5c64.jpg', hidden_seal_demon: 'assets/area/\u8c61\u7259\u5854\u6df1\u5c64.jpg',   
    hidden_antqueen: 'assets/area/\u9f8d\u4e4b\u8c37\u5730\u76e3\u6df1\u5c64.jpg',   
    heine: 'assets/area/\u68ee\u6797.jpg',   
    eva_kingdom: 'assets/area/\u4f0a\u5a03\u738b\u570b.jpg',   
    windwood: 'assets/area/\u6c99\u6f20.jpg',   
    windwood_dungeon: 'assets/area/\u5730\u76e3.jpg',   
    gludio: 'assets/area/\u57ce\u93ae\u5468\u908a.jpg', kent: 'assets/area/\u57ce\u93ae\u5468\u908a.jpg', giran: 'assets/area/\u57ce\u93ae\u5468\u908a.jpg',   
    training: 'assets/area/\u6751\u838a\u5468\u908a.jpg',   
    dream_island: 'assets/area/\u5922\u5e7b\u4e4b\u5cf6.jpg',   
    zone_02: 'assets/area/\u6b50\u745e.jpg', zone_03: 'assets/area/\u6b50\u745e.jpg', zone_05: 'assets/area/\u6b50\u745e.jpg',   
    zone_04: 'assets/area/\u827e\u723e\u6469.jpg',   
    zone_09: 'assets/area/\u5730\u76e3\u6df1\u5c64.jpg', zone_10: 'assets/area/\u5730\u76e3\u6df1\u5c64.jpg', zone_11: 'assets/area/\u5730\u76e3\u6df1\u5c64.jpg', zone_12: 'assets/area/\u5730\u76e3\u6df1\u5c64.jpg', zone_14: 'assets/area/\u5730\u76e3\u6df1\u5c64.jpg',   
    dragon_valley: 'assets/area/\u9f8d\u4e4b\u8c37.jpg', twilight_mt: 'assets/area/\u9f8d\u4e4b\u8c37.jpg',   
    elf_grave: 'assets/area/\u62c9\u65af\u5854\u5df4\u5fb7.jpg', hidden_cave: 'assets/area/\u62c9\u65af\u5854\u5df4\u5fb7.jpg', giant_tomb: 'assets/area/\u62c9\u65af\u5854\u5df4\u5fb7.jpg',   
    rastabad_cave1: 'assets/area/\u62c9\u65af\u5854\u5df4\u5fb7.jpg', rastabad_cave2: 'assets/area/\u62c9\u65af\u5854\u5df4\u5fb7.jpg', rastabad_cave3: 'assets/area/\u62c9\u65af\u5854\u5df4\u5fb7.jpg', rastabad_gate: 'assets/area/\u62c9\u65af\u5854\u5df4\u5fb7.jpg', rastabad_beast: 'assets/area/\u62c9\u65af\u5854\u5df4\u5fb7.jpg', dark_magic_lab: 'assets/area/\u62c9\u65af\u5854\u5df4\u5fb7.jpg', necro_training: 'assets/area/\u62c9\u65af\u5854\u5df4\u5fb7.jpg',   
    talking_island_port: 'assets/area/\u8aaa\u8a71\u4e4b\u5cf6\u6e2f\u53e3.jpg', oblivion_travel: 'assets/area/\u8aaa\u8a71\u4e4b\u5cf6\u6e2f\u53e3.jpg',   
    oblivion_island: 'assets/area/\u907a\u5fd8\u4e4b\u5cf6.jpg',   
    antaras_lair: 'assets/area/\u5b89\u5854\u745e\u65af.jpg',   
    fafurion_lair: 'assets/area/\u6cd5\u5229\u6602.jpg',   
    valakas_lair: 'assets/area/\u5df4\u62c9\u5361\u65af.jpg',   
    silent_outer: 'assets/area/\u62c9\u65af\u5854\u5df4\u5fb7.jpg',   
    king_baranka_room: 'assets/area/\u8ecd\u738b\u4e4b\u5ba4.jpg',  
    law_king_room: 'assets/area/\u8ecd\u738b\u4e4b\u5ba4.jpg',      
    necro_king_room: 'assets/area/\u8ecd\u738b\u4e4b\u5ba4.jpg',    
    assassin_king_room: 'assets/area/\u8ecd\u738b\u4e4b\u5ba4.jpg', 
    elder_room: 'assets/area/\u8ecd\u738b\u4e4b\u5ba4.jpg',         
    dark_elf_sanctuary: 'assets/area/1920x1080/\u9ed1\u6697\u5996\u7cbe\u8056\u5730.jpg',
    cursed_dark_elf_sanctuary: 'assets/area/1920x1080/\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u8056\u5730.jpg',
    collapsed_elder_council_hall: 'assets/area/1920x1080/\u5d29\u58de\u7684\u9577\u8001\u6703\u8b70\u5ef3.jpg',   
    thebes_desert: 'assets/area/\u5e95\u6bd4\u65af\u6c99\u6f20.jpg',   
    thebes_pyramid: 'assets/area/\u5e95\u6bd4\u65af.jpg',      
    thebes_temple: 'assets/area/\u5e95\u6bd4\u65af.jpg',        
    sunrise_castle: 'assets/area/1920x1080/\u65e5\u51fa\u4e4b\u570b\u57ce\u588e.jpg',
    sunrise_east: 'assets/area/1920x1080/\u65e5\u51fa\u4e4b\u570b\u6771\u4e4b\u5730.jpg',
    sunrise_west: 'assets/area/1920x1080/\u65e5\u51fa\u4e4b\u570b\u897f\u4e4b\u5730.jpg',
    sunrise_north: 'assets/area/1920x1080/\u65e5\u51fa\u4e4b\u570b\u5317\u4e4b\u5730.jpg',   
    arena_pvp: 'assets/area/1920x1080/\u6c7a\u9b25\u7af6\u6280\u5834.jpg',   
    pirate_wild: 'assets/area/\u53e4\u9b6f\u4e01.jpg',      
    pirate_dungeon: 'assets/area/\u8aaa\u8a71\u4e4b\u5cf6\u5730\u76e31\u6a13.jpg' 
};
const CATEGORY_AREA_BG = { wild: 'assets/area/\u6751\u838a\u5468\u908a.jpg', dungeon: 'assets/area/\u5730\u76e3.jpg', siege: 'castle.png', tower: 'assets/area/\u50b2\u6162\u4e4b\u5854.jpg', rift: 'Rift.png' };   






const AREA_BG_NOFIT = new Set(['castle.png', 'Rift.png']);
const SPECIAL_TOWN_BG = { town_silent: 'silentcave.png' };                                        
const TOWN_AREA_BG = { village: 'village.png', castle: 'castle.png', tower: 'TowerofInsolence.png', rift: 'Rift.png' };   







const AREA_1920 = new Set(['\u4e9e\u4e01\u57ce\u93ae','\u4f0a\u5a03\u738b\u570b','\u50b2\u6162\u4e4b\u5854','\u50b2\u6162\u4e4b\u585411~20\u6a13','\u50b2\u6162\u4e4b\u58541\u6a13','\u50b2\u6162\u4e4b\u585421~30\u6a13','\u50b2\u6162\u4e4b\u58542~10\u6a13','\u50b2\u6162\u4e4b\u585431~40\u6a13','\u50b2\u6162\u4e4b\u585441~50\u6a13','\u50b2\u6162\u4e4b\u585451~60\u6a13','\u50b2\u6162\u4e4b\u585461~70\u6a13','\u50b2\u6162\u4e4b\u585471~80\u6a13','\u50b2\u6162\u4e4b\u585481~90\u6a13','\u50b2\u6162\u4e4b\u585491~100\u6a13','\u51a5\u6cd5\u8ecd\u738b\u4e4b\u5ba4','\u51a5\u6cd5\u8ecd\u8a13\u7df4\u5834','\u53e4\u4ee3\u5de8\u4eba\u4e4b\u5893','\u53e4\u9b6f\u4e01','\u53e4\u9b6f\u4e01\u5730\u76e31\u6a13','\u53e4\u9b6f\u4e01\u5730\u76e32\u6a13','\u53e4\u9b6f\u4e01\u5730\u76e33\u6a13','\u53e4\u9b6f\u4e01\u5730\u76e34\u6a13','\u53e4\u9b6f\u4e01\u5730\u76e35\u6a13','\u53e4\u9b6f\u4e01\u5730\u76e36\u6a13','\u53e4\u9b6f\u4e01\u5730\u76e37\u6a13','\u570b\u5883\u8981\u585e','\u5730\u4e0b\u901a\u90531\u6a13','\u5730\u4e0b\u901a\u90532\u6a13','\u5730\u4e0b\u901a\u90533\u6a13','\u5730\u76e3','\u5730\u76e3\u6df1\u5c64','\u57ce\u93ae\u5468\u908a','\u5922\u5e7b\u4e4b\u5cf6','\u5927\u6d1e\u7a74\u96b1\u9041\u8005\u6751\u838a\u5730\u5340','\u5947\u5ca9','\u5947\u5ca9\u5730\u76e31\u6a13','\u5947\u5ca9\u5730\u76e32\u6a13','\u5947\u5ca9\u5730\u76e33\u6a13','\u5947\u5ca9\u5730\u76e34\u6a13','\u5947\u5ca9\u57ce\u93ae','\u5996\u7cbe\u68ee\u6797\u5468\u908a','\u5996\u7cbe\u68ee\u6797\u6751\u838a','\u5996\u9b54\u68ee\u6797','\u5a01\u9813\u6751\u838a','\u5b89\u5854\u745e\u65af','\u5b89\u5854\u745e\u65af\u68f2\u606f\u5730','\u5df4\u62c9\u5361\u65af','\u5df4\u62c9\u5361\u65af\u5de2\u7a74','\u5e0c\u57f9\u5229\u4e9e','\u5e2d\u7433\u795e\u6bbf','\u5e95\u6bd4\u65af','\u5e95\u6bd4\u65af \u6b50\u897f\u91cc\u65af\u796d\u58c7','\u5e95\u6bd4\u65af \u6c99\u6f20','\u5e95\u6bd4\u65af \u91d1\u5b57\u5854\u5167\u90e8','\u5e95\u6bd4\u65af\u6c99\u6f20','\u62c9\u65af\u5854\u5df4\u5fb7','\u62c9\u65af\u5854\u5df4\u5fb7\u5730\u4e0b\u6d1e\u7a741\u6a13','\u62c9\u65af\u5854\u5df4\u5fb7\u5730\u4e0b\u6d1e\u7a742\u6a13','\u62c9\u65af\u5854\u5df4\u5fb7\u5730\u4e0b\u6d1e\u7a743\u6a13','\u62c9\u65af\u5854\u5df4\u5fb7\u6b63\u9580','\u63d0\u5361\u723e \u5eab\u5eab\u723e\u574e\u796d\u58c7','\u63d0\u5361\u723e\u795e\u5edf\u5730\u5340','\u63d0\u5361\u723e\u795e\u5edf\u5730\u5340\u6df1\u8655','\u65b0\u5175\u4fee\u7df4\u5834','\u6642\u7a7a\u88c2\u75d5\u5165\u53e3','\u6697\u5f71\u795e\u6bbf','\u6697\u6bba\u8ecd\u738b\u4e4b\u5ba4','\u6751\u838a\u5468\u908a','\u683c\u862d\u80af\u795e\u6bbf\uff0e\u9577\u8001\u4e4b\u5ba4','\u68ee\u6797','\u6b50\u745e','\u6b50\u745e\u6751\u838a','\u6b50\u745e\u96ea\u539f','\u6b50\u745e\u96ea\u58c1','\u6c34\u6676\u6d1e\u7a74','\u6c34\u6676\u6d1e\u7a741\u6a13','\u6c34\u6676\u6d1e\u7a742\u6a13','\u6c34\u6676\u6d1e\u7a743\u6a13','\u6c89\u9ed8\u6d1e\u7a74','\u6c89\u9ed8\u6d1e\u7a74\u5468\u908a','\u6c99\u6f20','\u6c99\u6f20\u5730\u76e31\u6a13','\u6c99\u6f20\u5730\u76e32\u6a13','\u6c99\u6f20\u5730\u76e33\u6a13','\u6c99\u6f20\u5730\u76e34\u6a13','\u6cd5\u4ee4\u8ecd\u738b\u4e4b\u5ba4','\u6cd5\u5229\u6602','\u6cd5\u5229\u6602\u6d1e\u7a74','\u6d1e\u7a9f','\u6d77\u8cca\u5cf6','\u6d77\u8cca\u5cf6\u5730\u76e3','\u6d77\u8cca\u5cf6\u6751\u838a','\u6d77\u97f3','\u6d77\u97f3\u57ce\u93ae','\u706b\u9f8d\u7a9f','\u708e\u9b54\u8b01\u898b\u6240','\u71c3\u67f3\u6751\u838a','\u7720\u9f8d\u6d1e\u7a741\u6a13','\u7720\u9f8d\u6d1e\u7a742\u6a13','\u7720\u9f8d\u6d1e\u7a743\u6a13','\u7cbe\u9748\u5893\u7a74','\u80af\u7279','\u827e\u723e\u6469','\u827e\u723e\u6469\u6fc0\u6230\u5730','\u8352\u91ce','\u879e\u87fb\u6d1e\u7a741\u6a13','\u879e\u87fb\u6d1e\u7a742\u6a13','\u879e\u87fb\u6d1e\u7a9f1\u6a13','\u879e\u87fb\u6d1e\u7a9f2\u6a13','\u8aaa\u8a71\u4e4b\u5cf6\u5468\u908a','\u8aaa\u8a71\u4e4b\u5cf6\u5730\u76e31\u6a13','\u8aaa\u8a71\u4e4b\u5cf6\u5730\u76e32\u6a13','\u8aaa\u8a71\u4e4b\u5cf6\u6751\u838a','\u8aaa\u8a71\u4e4b\u5cf6\u6e2f\u53e3','\u8c61\u7259\u5854','\u8c61\u7259\u58544\u6a13','\u8c61\u7259\u58545\u6a13','\u8c61\u7259\u58546\u6a13','\u8c61\u7259\u58547\u6a13','\u8c61\u7259\u58548\u6a13','\u8c61\u7259\u5854\u6df1\u5c64','\u8c61\u7259\u5854\uff081~3\u6a13\uff09','\u8c9d\u5e0c\u6469\u65af','\u8ecd\u738b\u4e4b\u5ba4','\u907a\u5fd8\u4e4b\u5cf6','\u9280\u9a0e\u58eb\u5730\u5340','\u9280\u9a0e\u58eb\u6751\u838a','\u93e1\u5b50\u68ee\u6797','\u98a8\u6728','\u9b54\u65cf\u795e\u6bbf','\u9b54\u7378\u8a13\u7df4\u5834','\u9b54\u7378\u8ecd\u738b\u4e4b\u5ba4','\u9ec3\u660f\u5c71\u8108','\u9ed1\u9b54\u6cd5\u7814\u7a76\u5ba4','\u9f8d\u4e4b\u8c37','\u9f8d\u4e4b\u8c37\u5730\u76e31\u6a13','\u9f8d\u4e4b\u8c37\u5730\u76e32\u6a13','\u9f8d\u4e4b\u8c37\u5730\u76e33\u6a13','\u9f8d\u4e4b\u8c37\u5730\u76e34\u6a13','\u9f8d\u4e4b\u8c37\u5730\u76e35\u6a13','\u9f8d\u4e4b\u8c37\u5730\u76e36\u6a13','\u9f8d\u4e4b\u8c37\u5730\u76e3\u6df1\u5c64']);
AREA_1920.add('\u53e4\u9b6f\u4e01\u6751\u838a');
AREA_1920.add('\u6c7a\u9b25\u7af6\u6280\u5834');
['\u80af\u7279\u5916\u9580\u5340','\u80af\u7279\u5167\u57ce','\u98a8\u6728\u5916\u9580\u5340','\u98a8\u6728\u5167\u57ce','\u6d77\u97f3\u5916\u9580\u5340','\u6d77\u97f3\u5167\u57ce','\u6642\u7a7a\u88c2\u75d5\u6230\u5834','\u65e5\u51fa\u4e4b\u570b\u57ce\u588e','\u65e5\u51fa\u4e4b\u570b\u6771\u4e4b\u5730','\u65e5\u51fa\u4e4b\u570b\u897f\u4e4b\u5730','\u65e5\u51fa\u4e4b\u570b\u5317\u4e4b\u5730'].forEach(name => AREA_1920.add(name));
['\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u5165\u53e3','\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u901a\u9053','\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u6df1\u8655','\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u68f2\u606f\u5730'].forEach(name => AREA_1920.add(name));   
function areaBg1920(name) { if (name) name = String(name).replace(/\uff08\u5730\u754c\uff09$/, '');     return (name && AREA_1920.has(name)) ? ('assets/area/1920x1080/' + name + '.jpg') : null; }   
function upgradeAreaPath(path) { if (!path) return path; let m = /^assets\/area\/([^\/]+)\.jpg$/.exec(path); return (m && AREA_1920.has(m[1])) ? ('assets/area/1920x1080/' + m[1] + '.jpg') : path; }   

const TOWN_BG_1920 = {
    town_aden: '\u4e9e\u4e01\u57ce\u93ae', town_giran: '\u5947\u5ca9\u57ce\u93ae', town_heine: '\u6d77\u97f3\u57ce\u93ae', town_oren: '\u6b50\u745e\u6751\u838a',
    town_kent_castle: '\u80af\u7279\u57ce', town_windwood_castle: '\u98a8\u6728\u57ce', town_heine_castle: '\u6d77\u97f3\u57ce',
    town_elf: '\u5996\u7cbe\u68ee\u6797\u6751\u838a', town_talking: '\u8aaa\u8a71\u4e4b\u5cf6\u6751\u838a', town_gludio: '\u71c3\u67f3\u6751\u838a', town_gludin: '\u53e4\u9b6f\u4e01\u6751\u838a', town_witon: '\u5a01\u9813\u6751\u838a',
    town_hyperia: '\u5e0c\u57f9\u5229\u4e9e', town_silver_knight: '\u9280\u9a0e\u58eb\u6751\u838a', town_ivory_tower: '\u8c61\u7259\u5854\uff081~3\u6a13\uff09',
    town_sherine: '\u5e2d\u7433\u795e\u6bbf', town_silent: '\u6c89\u9ed8\u6d1e\u7a74', town_behemoth: '\u8c9d\u5e0c\u6469\u65af', town_flame_audience: '\u708e\u9b54\u8b01\u898b\u6240',
    town_pride: '\u50b2\u6162\u4e4b\u58541\u6a13', town_rift: '\u6642\u7a7a\u88c2\u75d5\u5165\u53e3', town_pirate_village: '\u6d77\u8cca\u5cf6\u6751\u838a',
    town_elder_council: '\u9577\u8001\u6703\u8b70\u5ef3'   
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
        if (!_nm && cur === 'windwood_dungeon') _nm = '\u98a8\u6728\u5730\u76e3';   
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
            <span class="text-5xl mb-4">\ud83d\udeab</span><span class="text-lg">\u53ea\u6709\u5996\u7cbe\u80fd\u5920\u9078\u64c7\u5c6c\u6027\u3002</span></div>`;
        return;
    }
    if(player.lv < 30) {
        div.innerHTML = `<div class="flex flex-col items-center justify-center h-full text-slate-400 py-12">
            <span class="text-5xl mb-4">\ud83d\udd12</span><span class="text-lg">\u9700\u8981\u9054\u5230 Lv 30 \u624d\u80fd\u9078\u64c7\u5c6c\u6027\u3002</span>
            <span class="text-sm mt-2 text-slate-500">\u76ee\u524d\u7b49\u7d1a Lv ${player.lv}</span></div>`;
        return;
    }
    let cur = player.elfEle ? ELF_ELE[player.elfEle] : null;
    let header = cur
        ? `<p class="text-slate-300 mb-1">\u76ee\u524d\u5c6c\u6027\uff1a<span class="${cur.cls} font-bold text-lg">${cur.name}\u5c6c\u6027</span></p>
           <p class="text-sm text-yellow-400 mb-4">\u8f49\u63db\u5c6c\u6027\u9700\u82b1\u8cbb ${ELF_SWITCH_COST.toLocaleString()} \u91d1\u5e63\uff08\u76ee\u524d\u6301\u6709 ${player.gold.toLocaleString()}\uff09</p>`
        : `<p class="text-slate-300 mb-4">\u9078\u64c7\u4e00\u7a2e\u5c6c\u6027\uff0c\u9996\u6b21\u9078\u64c7\u514d\u8cbb\u3002\u9078\u64c7\u5f8c\u5c07\u89e3\u9396\u5c0d\u61c9\u7684\u4e09\u3001\u56db\u968e\u7cbe\u9748\u9b54\u6cd5\u3002</p>`;
    let btns = Object.keys(ELF_ELE).map(k => {
        let e = ELF_ELE[k];
        let isCur = player.elfEle === k;
        return `<button onclick="chooseElfElement('${k}')" ${isCur?'disabled':''}
            class="flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-transform
            ${isCur ? 'opacity-50 cursor-not-allowed border-slate-600' : 'cursor-pointer hover:scale-105'}"
            style="border-color:${e.border}; background:${e.color}1a;">
            <span class="text-3xl font-bold ${e.cls}">${e.name}</span>
            <span class="text-xs text-slate-400">${isCur?'\u76ee\u524d\u5c6c\u6027':e.name+'\u5c6c\u6027'}</span>
        </button>`;
    }).join('');
    div.innerHTML = `<div class="p-4">${header}<div class="grid grid-cols-2 md:grid-cols-4 gap-3">${btns}</div></div>`;
}

function chooseElfElement(ele) {
    if(player.cls !== 'elf' || player.lv < 30 || !ELF_ELE[ele]) return;
    if(player.elfEle === ele) return;
    if(player.elfEle) {
        if(player.gold < ELF_SWITCH_COST) { logSys('\u91d1\u5e63\u4e0d\u8db3\uff0c\u7121\u6cd5\u8f49\u63db\u5c6c\u6027\u3002'); return; }
        if(!confirm(`\u78ba\u5b9a\u82b1\u8cbb ${ELF_SWITCH_COST.toLocaleString()} \u91d1\u5e63\u5c07\u5c6c\u6027\u8f49\u63db\u70ba\u300c${ELF_ELE[ele].name}\u300d\uff1f`)) return;
        player.gold -= ELF_SWITCH_COST;
        logSys(`\u4f60\u82b1\u8cbb ${ELF_SWITCH_COST.toLocaleString()} \u91d1\u5e63\uff0c\u5c6c\u6027\u8f49\u63db\u70ba <span class="${ELF_ELE[ele].cls}">${ELF_ELE[ele].name}\u5c6c\u6027</span>\u3002`);
    } else {
        logSys(`\u4f60\u9078\u64c7\u4e86 <span class="${ELF_ELE[ele].cls}">${ELF_ELE[ele].name}\u5c6c\u6027</span>\u3002`);
    }
    player.elfEle = ele;
    
    if ((player._summonV2Sk === 'sk_elf_summon' || player._summonV2Sk === 'sk_elf_summon2')
        && typeof summonV2List === 'function' && summonV2List().length && typeof summonV2DismissAll === 'function') {
        const _on = player._summonV2On;
        summonV2DismissAll(true);
        player._summonV2On = _on;
        logSys('\u5c6c\u6027\u7cbe\u9748\u96a8\u8457\u5c6c\u6027\u7684\u8f49\u63db\u800c\u6d88\u6563\u2014\u2014\u7260\u5c07\u4ee5\u65b0\u5c6c\u6027\u91cd\u65b0\u73fe\u8eab\u3002');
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
        listDiv.innerHTML = '<div class="text-slate-500 text-sm text-center py-8">\u6b64\u5546\u4eba\u76ee\u524d\u6c92\u6709\u8ca9\u552e\u9069\u5408\u4f60\u7684\u5546\u54c1\u3002</div>';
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

        
        let nameDisp = id === 'wpn_5' ? '\u7bad (1000\u6839)' : (id === 'wpn_22' ? '\u9280\u7bad (1000\u6839)' : d.n);
        let priceDisp = id === 'wpn_5' ? shopPrice(100).toLocaleString() : (id === 'wpn_22' ? shopPrice(200).toLocaleString() : shopPrice(d.p || 0).toLocaleString());

        el.innerHTML = `
            <div class="lm-shop-product flex items-center gap-4 min-w-0 flex-1 ${dim ? 'opacity-50' : ''}">
                <div class="lm-shop-icon w-12 h-12 bg-slate-900 rounded border border-slate-600 flex items-center justify-center shrink-0 tip-host">
                    <img src="${imgUrl}" onerror="this.style.display='none';" class="w-10 h-10 object-contain pointer-events-none ${glowClass}">
                </div>
                <div class="flex flex-col items-start gap-1.5 min-w-0 flex-1">
                    <span class="${getItemColor({ id })} font-bold text-lg leading-normal whitespace-normal break-words">
                        ${nameDisp}${learned ? ' <span class="text-slate-500 text-xs font-normal">\u5df2\u7fd2\u5f97</span>' : (cantLearn ? ' <span class="text-red-500 text-xs font-normal">\u7121\u6cd5\u5b78\u7fd2</span>' : '')}
                    </span>
                    <div class="flex items-center gap-2">
                        <span class="text-yellow-400 font-bold text-base leading-none">${priceDisp} \u91d1\u5e63</span>
                        <span class="text-slate-400 text-xs hidden md:block leading-none">${d.d || ''}</span>
                    </div>
                </div>
            </div>
            ${ d.type === 'skillbk'
                ? (cantLearn
                    ? `<button class="btn bg-slate-700 border-slate-600 text-slate-500 py-2 px-6 font-bold shrink-0 cursor-not-allowed opacity-60" disabled>\u7121\u6cd5\u5b78\u7fd2</button>`
                    : `<button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-6 font-bold shrink-0 shadow" onclick="buyItem('${id}')">${learned ? '\u518d\u8cb7' : '\u8cfc\u8cb7'}</button>`)
                : `<div class="flex items-center gap-2 shrink-0">
                       <input type="number" id="shop-qty-${id}" aria-label="${nameDisp}\u8cfc\u8cb7\u6578\u91cf" value="1" min="1" class="w-16 bg-slate-900 border border-slate-600 text-center text-white rounded py-1 outline-none">
                       <button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-5 font-bold shadow" onclick="buyItem('${id}', document.getElementById('shop-qty-${id}').value)">\u8cfc\u8cb7</button>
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
    return `<span class="load-slot-status"><span class="load-slot-badge load-badge-party"><strong>\u64d4\u4efb\u50ad\u5175</strong></span></span>`;
}

function _summaryFromRaw(s){
    if(!s) return null;
    s = _saveUnwrap(s).payload;   
    try { let d = JSON.parse(s); let p = d.p;
        let clsName = { knight:'\u9a0e\u58eb', mage:'\u6cd5\u5e2b', elf:'\u5996\u7cbe', dark:'\u9ed1\u6697\u5996\u7cbe', illusion:'\u5e7b\u8853\u58eb', dragon:'\u9f8d\u9a0e\u58eb', warrior:'\u6230\u58eb', royal:'\u738b\u65cf' }[p.cls] || p.cls;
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
    if(active) reg[_roleSessionId] = { ts:Date.now(), slot:currentSlot, fp:_roleFingerprint(player), name:player.name || '\u672a\u547d\u540d' };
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
        if(!saved){ alert('\u532f\u51fa\u5df2\u53d6\u6d88\uff1a\u76ee\u524d\u89d2\u8272\u6216\u5bf5\u7269\u8cc7\u6599\u672a\u80fd\u6210\u529f\u5132\u5b58\uff0c\u8acb\u5148\u6392\u9664\u5132\u5b58\u7a7a\u9593\u554f\u984c\u3002'); return; }
    }
    let stored = _saveUnwrap(_lzGet('lineage_idle_save_' + slotNo));
    if(stored.signed && !stored.ok){ alert('\u532f\u51fa\u5931\u6557\uff1a\u89d2\u8272\u5b58\u6a94\u5b8c\u6574\u6027\u6821\u9a57\u672a\u901a\u904e\u3002'); return; }
    let data = stored.payload;   
    if(!data){ alert('\u76ee\u524d\u6c92\u6709\u53ef\u532f\u51fa\u7684\u5b58\u6a94\u3002'); return; }
    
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
        alert('\u532f\u51fa\u5931\u6557\uff1a\u89d2\u8272\u3001\u5009\u5eab\u3001\u5bf5\u7269\u3001\u9f8d\u4e4b\u947d\u77f3\u6216\u8840\u76df\u8cc7\u6599\u7121\u6cd5\u6b63\u78ba\u8b80\u53d6\uff0c\u672a\u7522\u751f\u532f\u51fa\u6a94\u3002');
        return;
    }
    const desktopExport = !!_FS;
    if(desktopExport){
        if(typeof _FS.sign !== 'function'){
            alert('\u532f\u51fa\u5931\u6557\uff1a\u5b89\u88dd\u7248\u5132\u5b58\u670d\u52d9\u672a\u5c31\u7dd2\uff0c\u8acb\u91cd\u65b0\u555f\u52d5\u904a\u6232\u5f8c\u518d\u8a66\u3002');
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
                types: [{ description: desktopExport ? 'Idle Lineage \u5b89\u88dd\u7248\u5b58\u6a94' : '\u653e\u7f6e\u5929\u5802\u7db2\u9801\u7248\u5b58\u6a94', accept: { 'application/json': ['.json'] } }]
            });
            let w = await handle.createWritable();
            await w.write(data);
            await w.close();
            logSys(`<span class="text-indigo-300 font-bold">\u2714 \u5b58\u6a94\u5df2\u532f\u51fa\uff1a${fname}</span>`);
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
    logSys(`<span class="text-indigo-300 font-bold">\u2714 \u5b58\u6a94\u5df2\u532f\u51fa\u81f3\u4e0b\u8f09\u8cc7\u6599\u593e\uff1a${fname}</span>`);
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
                if (!window.LineageSaveGate) { alert('\u5b58\u6a94\u4fdd\u8b77\u5de5\u5177\u5c1a\u672a\u8f09\u5165\uff0c\u8acb\u91cd\u65b0\u958b\u555f\u5408\u4f75\u7248\u5f8c\u518d\u532f\u5165\u3002'); return; }
                await window.LineageSaveGate.importRole(_raw, n);
                return;
            }
            const desktopImport = !!_FS;
            if(!desktopImport && _raw.startsWith('SIG2:')){
                alert('\u532f\u5165\u5931\u6557\uff1a\u9019\u662f Idle Lineage \u5b89\u88dd\u7248\u532f\u51fa\u6a94\uff0c\u7db2\u9801\u7248\u8cc7\u6599\u8207\u5b89\u88dd\u7248\u8cc7\u6599\u5f7c\u6b64\u7368\u7acb\u3002');
                return;
            }
            let _u = _saveUnwrap(_raw);
            if(_u.signed && !_u.ok){ alert('\u532f\u5165\u5931\u6557\uff1a\u6a94\u6848\u5b8c\u6574\u6027\u6821\u9a57\u672a\u901a\u904e\uff0c\u53ef\u80fd\u5df2\u88ab\u7ac4\u6539\u3002'); return; }
            if(!desktopImport && !_u.signed && !confirm('\u6b64\u5b58\u6a94\u6a94\u6848\u6c92\u6709\u5b8c\u6574\u6027\u7c3d\u7ae0\uff08\u53ef\u80fd\u4f86\u81ea\u820a\u7248\u672c\uff0c\u6216\u88ab\u5916\u90e8\u4fee\u6539/\u79fb\u9664\u7c3d\u7ae0\uff09\u3002\n\u4ecd\u8981\u532f\u5165\u55ce\uff1f')) return;
            let text = _u.payload;
            let d;
            try { d = JSON.parse(text); }
            catch(e){ alert('\u532f\u5165\u5931\u6557\uff1a\u6a94\u6848\u4e0d\u662f\u6709\u6548\u7684\u5b58\u6a94\uff08JSON \u89e3\u6790\u932f\u8aa4\uff09\u3002'); return; }
            if(desktopImport){
                if(!_u.signed || !_u.ok || !d || d.format !== 'idle-lineage-desktop-save' || d.schema !== 1 || !d.save){
                    alert('\u532f\u5165\u5931\u6557\uff1a\u5b89\u88dd\u7248\u53ea\u652f\u63f4\u7531 Idle Lineage \u5b89\u88dd\u7248\u532f\u51fa\u7684\u5c08\u7528\u5b58\u6a94\uff0c\u7db2\u9801\u7248\u8cc7\u6599\u7121\u6cd5\u532f\u5165\u3002');
                    return;
                }
                d = d.save;
            } else if(d && d.format === 'idle-lineage-desktop-save'){
                alert('\u532f\u5165\u5931\u6557\uff1a\u9019\u662f Idle Lineage \u5b89\u88dd\u7248\u532f\u51fa\u6a94\uff0c\u7db2\u9801\u7248\u8cc7\u6599\u8207\u5b89\u88dd\u7248\u8cc7\u6599\u5f7c\u6b64\u7368\u7acb\u3002');
                return;
            }
            if(!d || typeof d !== 'object' || !d.p || typeof d.p !== 'object' || !d.p.cls){
                alert('\u532f\u5165\u5931\u6557\uff1a\u6a94\u6848\u5167\u5bb9\u4e0d\u662f\u6709\u6548\u7684\u653e\u7f6e\u5929\u5802\u5b58\u6a94\u3002'); return;
            }
            let existing = slotSummary(n);
            if(existing){ alert(`\u5b58\u6a94 ${n} \u5df2\u6709\u89d2\u8272\uff0c\u8acb\u5148\u522a\u9664\u89d2\u8272\u5f8c\u518d\u532f\u5165\u3002`); return; }
            
            let importSeed = d.p.enSeed || ('es' + _seedHash((d.p.name || '') + '|' + (d.p.cls || '') + '|lz').toString(36));
            for(let slotN = 1; slotN <= SAVE_SLOT_MAX; slotN++){
                if(String(slotN) === String(n)) continue;
                let other = _roleReadSavePlayer(slotN);
                if(!other || !other.cls) continue;
                let otherSeed = other.enSeed || ('es' + _seedHash((other.name || '') + '|' + (other.cls || '') + '|lz').toString(36));
                
                let otherOrigin = other.seedOrigin || otherSeed, importOrigin = d.p.seedOrigin || importSeed;
                let sameLine = otherOrigin === importOrigin || otherOrigin === importSeed || (Array.isArray(other.seedHist) && other.seedHist.indexOf(importSeed) >= 0) || (Array.isArray(d.p.seedHist) && d.p.seedHist.indexOf(otherSeed) >= 0);
                if(otherSeed === importSeed || sameLine){
                    alert(`\u532f\u5165\u5931\u6557\uff1a\u76f8\u540c\u89d2\u8272\u5df2\u5b58\u5728\u65bc\u5b58\u6a94 ${slotN}\u3002\u8acb\u5148\u522a\u9664\u539f\u89d2\u8272\u5f8c\u518d\u9084\u539f\u5099\u4efd\uff0c\u907f\u514d\u89d2\u8272\u8207\u5bf5\u7269\u8eab\u5206\u91cd\u8907\u3002`);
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
                if(!whData || typeof whData !== 'object' || !Array.isArray(whData.items || [])){ alert('\u532f\u5165\u5931\u6557\uff1a\u5009\u5eab\u8cc7\u6599\u683c\u5f0f\u4e0d\u6b63\u78ba\u3002'); return; }
                whData = { items: whData.items || [], gold: Number.isFinite(Number(whData.gold)) ? Math.max(0, Math.floor(Number(whData.gold))) : 0 };
            }
            if(petData !== undefined){
                if(!Array.isArray(petData)){ alert('\u532f\u5165\u5931\u6557\uff1a\u5bf5\u7269\u540d\u518a\u683c\u5f0f\u4e0d\u6b63\u78ba\u3002'); return; }
                petData = portablePetRoster(petData);   
            }
            if(pandoraDiamonds !== undefined){
                pandoraDiamonds = Number(pandoraDiamonds);
                if(!Number.isFinite(pandoraDiamonds)){ alert('\u532f\u5165\u5931\u6557\uff1a\u9f8d\u4e4b\u947d\u77f3\u8cc7\u6599\u683c\u5f0f\u4e0d\u6b63\u78ba\u3002'); return; }
                pandoraDiamonds = Math.max(0, Math.floor(pandoraDiamonds));
            }
            if(clanState !== undefined && (!clanState || typeof clanState !== 'object' || Array.isArray(clanState) || !clanState.modes || !clanState.members)){
                alert('\u532f\u5165\u5931\u6557\uff1a\u8840\u76df\u8cc7\u6599\u683c\u5f0f\u4e0d\u6b63\u78ba\u3002'); return;
            }
            let saveText = JSON.stringify(d);
            if(whData !== undefined || petData !== undefined || pandoraDiamonds !== undefined || clanState !== undefined){ let _c = {}; for(let k in d){ if(k !== 'wh' && k !== 'pets' && k !== 'pandoraDiamonds' && k !== 'clanState') _c[k] = d[k]; } saveText = JSON.stringify(_c); }
            
            let whMsg = '', restoreWh = false;
            if(whData !== undefined){
                let _cnt = (whData.items && whData.items.length) || 0;
                let _gold = whData.gold || 0;
                if(confirm(`\u6b64\u532f\u5165\u6a94\u5305\u542b\u5009\u5eab\u8cc7\u6599\uff08\u7269\u54c1 ${_cnt} \u9805\u3001\u91d1\u5e63 ${_gold.toLocaleString()}\uff09\u3002\n\u662f\u5426\u4e00\u4f75\u9084\u539f\u5009\u5eab\uff1f\n\u26a0 \u6703\u8986\u84cb\u8a72\u89d2\u8272\u6240\u5c6c\u6a21\u5f0f\uff08${(d.p && d.p.classicMode) ? '\u7d93\u5178' : '\u975e\u7d93\u5178'}\uff09\u7684\u5171\u7528\u5009\u5eab\u3002`)){
                    restoreWh = true;
                    whMsg = '\n\u5009\u5eab\u5df2\u4e00\u4f75\u9084\u539f\u3002';
                } else {
                    whMsg = '\n\uff08\u5009\u5eab\u7dad\u6301\u539f\u72c0\uff0c\u672a\u9084\u539f\uff09';
                }
            }
            
            let petMsg = '', restorePets = false;
            if(petData !== undefined){
                if(confirm(`\u6b64\u532f\u5165\u6a94\u5305\u542b\u5bf5\u7269\u540d\u518a\uff08${petData.length} \u96bb\uff0c\u532f\u5165\u5f8c\u5168\u90e8\u70ba\u672a\u51fa\u6230\uff09\u3002\n\u662f\u5426\u4e00\u4f75\u9084\u539f\u5bf5\u7269\uff1f\n\u26a0 \u6703\u8986\u84cb\u8a72\u89d2\u8272\u6240\u5c6c\u6a21\u5f0f\uff08${(d.p && d.p.classicMode) ? '\u7d93\u5178' : '\u975e\u7d93\u5178'}\uff09\u7684\u5171\u7528\u5bf5\u7269\u540d\u518a\u3002`)){
                    restorePets = true;
                    petMsg = '\n\u5bf5\u7269\u540d\u518a\u5df2\u4e00\u4f75\u9084\u539f\uff0c\u6240\u6709\u5bf5\u7269\u5747\u70ba\u672a\u51fa\u6230\u3002';
                } else {
                    petMsg = '\n\uff08\u5bf5\u7269\u540d\u518a\u7dad\u6301\u539f\u72c0\uff0c\u672a\u9084\u539f\uff09';
                }
            }
            
            let pandoraMsg = '', restorePandoraDiamonds = false;
            if(pandoraDiamonds !== undefined){
                if(confirm(`\u6b64\u532f\u5165\u6a94\u5305\u542b\u9f8d\u4e4b\u947d\u77f3 ${pandoraDiamonds.toLocaleString()} \u9846\u3002\n\u662f\u5426\u4e00\u4f75\u9084\u539f\u9f8d\u4e4b\u947d\u77f3\uff1f\n\u26a0 \u6703\u8986\u84cb\u76ee\u524d\u6240\u6709\u89d2\u8272\u5171\u7528\u7684\u9f8d\u4e4b\u947d\u77f3\u6578\u91cf\u3002`)){
                    restorePandoraDiamonds = true;
                    pandoraMsg = '\n\u9f8d\u4e4b\u947d\u77f3\u5df2\u4e00\u4f75\u9084\u539f\u3002';
                } else {
                    pandoraMsg = '\n\uff08\u9f8d\u4e4b\u947d\u77f3\u7dad\u6301\u539f\u72c0\uff0c\u672a\u9084\u539f\uff09';
                }
            }
            let clanMsg = '', restoreClan = false;
            if(clanState !== undefined){
                if(confirm('\u6b64\u532f\u5165\u6a94\u5305\u542b\u8840\u76df\u8cc7\u6599\u3002\n\u662f\u5426\u4e00\u4f75\u9084\u539f\u8840\u76df\uff1f\n\u26a0 \u6703\u8986\u84cb\u4e00\u822c\u8207\u7d93\u5178\u6a21\u5f0f\u7684\u8840\u76df\u3001\u5168\u6a21\u5f0f\u5171\u7528\u7d93\u9a57\u3001\u89d2\u8272\u8ca2\u737b\u8207\u57ce\u5821\u72c0\u614b\u3002')){
                    restoreClan = true;
                    clanMsg = '\n\u8840\u76df\u8cc7\u6599\u5df2\u4e00\u4f75\u9084\u539f\u3002';
                } else {
                    clanMsg = '\n\uff08\u8840\u76df\u8cc7\u6599\u7dad\u6301\u539f\u72c0\uff0c\u672a\u9084\u539f\uff09';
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
                alert('\u532f\u5165\u5931\u6557\uff1a\u5132\u5b58\u7a7a\u9593\u4e0d\u8db3\u6216\u5beb\u5165\u7570\u5e38\uff0c\u5df2\u5617\u8a66\u9084\u539f\u532f\u5165\u524d\u8cc7\u6599\u3002');
                return;
            }
            if(restorePandoraDiamonds){
                let _pandoraResult = (typeof window.pandoraRestoreSharedDiamonds === 'function') ? window.pandoraRestoreSharedDiamonds(pandoraDiamonds) : null;
                if(!_pandoraResult || !_pandoraResult.ok){
                    for(let i = before.length - 1; i >= 0; i--){
                        if(before[i].raw == null) _lzRemoveStored(before[i].key);
                        else _lzSetStoredRaw(before[i].key, before[i].raw);
                    }
                    alert('\u532f\u5165\u5931\u6557\uff1a\u9f8d\u4e4b\u947d\u77f3\u8cc7\u6599\u7121\u6cd5\u5b89\u5168\u9084\u539f\uff0c\u89d2\u8272\u3001\u5009\u5eab\u8207\u5bf5\u7269\u8cc7\u6599\u5df2\u56de\u5fa9\u532f\u5165\u524d\u72c0\u614b\u3002');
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
                    alert('\u532f\u5165\u5931\u6557\uff1a\u8840\u76df\u8cc7\u6599\u7121\u6cd5\u5b89\u5168\u9084\u539f\uff0c\u89d2\u8272\u3001\u5009\u5eab\u3001\u5bf5\u7269\u8207\u9f8d\u4e4b\u947d\u77f3\u8cc7\u6599\u5df2\u5617\u8a66\u56de\u5fa9\u532f\u5165\u524d\u72c0\u614b\u3002');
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
            alert(`\u5df2\u532f\u5165\u5230\u5b58\u6a94 ${n}\uff1a${ns ? (ns.cls + ' Lv.' + ns.lv + '\u3000' + ns.name) : '\u5b8c\u6210'}\u3002${whMsg}${petMsg}${pandoraMsg}${clanMsg}`);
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
    '\u738b\u5b50': 'prince', '\u516c\u4e3b': 'princess',
    '\u7537\u9a0e\u58eb': 'm_knight', '\u5973\u9a0e\u58eb': 'f_knight',
    '\u7537\u6cd5\u5e2b': 'm_mage', '\u5973\u6cd5\u5e2b': 'f_mage',
    '\u7537\u5996\u7cbe': 'm_elf', '\u5973\u5996\u7cbe': 'f_elf',
    '\u7537\u9ed1\u6697\u5996\u7cbe': 'm_dark', '\u5973\u9ed1\u6697\u5996\u7cbe': 'f_dark',
    '\u7537\u5e7b\u8853\u58eb': 'm_illusionist', '\u5973\u5e7b\u8853\u58eb': 'f_illusionist',
    '\u7537\u9f8d\u9a0e\u58eb': 'm_Dknight', '\u5973\u9f8d\u9a0e\u58eb': 'f_Dknight',
    '\u7537\u6230\u58eb': 'm_warrior', '\u5973\u6230\u58eb': 'f_warrior'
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
        const title = sum ? `\u89d2\u8272 ${n} ${sum.cls} Lv.${sum.lv}` : `\u89d2\u8272 ${n} \u7a7a`;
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
    set('load-info-name', empty ? '' : (sum.name || '\u672a\u547d\u540d'));
    set('load-info-pledge', empty ? '' : ({ tros:'\u7279\u7f85\u65af', esti:'\u4f9d\u8a69\u8482' }[sum.pledge] || sum.pledge || '-'));
    set('load-info-class', empty ? '' : sum.cls);
    set('load-info-alignment', empty ? '' : (sum.classic ? '\u7d93\u5178' : '\u4e00\u822c'));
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
    if(sum){ alert(`\u5b58\u6a94 ${_loadSelectedSlot} \u5df2\u6709\u89d2\u8272\uff0c\u8acb\u5148\u522a\u9664\u89d2\u8272\u5f8c\u518d\u5275\u5efa\u65b0\u89d2\u8272\u3002`); return; }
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
        const names = Array.from(new Set(active.map(s => s.name || ('\u5b58\u6a94 ' + s.slot)))).join('\u3001');
        alert(`\u5075\u6e2c\u5230\u5176\u4ed6\u89d2\u8272\u4ecd\u5728\u904a\u6232\u4e2d${names ? `\uff08${names}\uff09` : ''}\u3002\n\n\u70ba\u907f\u514d\u89d2\u8272\u3001\u5bf5\u7269\u8207\u50ad\u5175\u8cc7\u6599\u932f\u4e82\uff0c\u8acb\u5148\u95dc\u9589\u5176\u4ed6\u904a\u6232\u5206\u9801\uff0c\u7b49\u5f85\u7d04 8 \u79d2\u5f8c\u518d\u522a\u9664\u3002`);
        return;
    }
    const expected = sum.name || '\u672a\u547d\u540d';
    const typed = prompt(`\u5373\u5c07\u522a\u9664\u5b58\u6a94 ${slot}\uff1a${sum.cls} Lv.${sum.lv} ${expected}\n\n\u522a\u9664\u5f8c\u624d\u80fd\u5728\u6b64\u6b04\u4f4d\u5275\u5efa\u65b0\u89d2\u8272\u6216\u532f\u5165\u9032\u5ea6\u3002\n\u8acb\u8f38\u5165\u89d2\u8272\u540d\u7a31\u300c${expected}\u300d\u78ba\u8a8d\u522a\u9664\uff1a`, '');
    if(typed === null) return;
    if(typed.trim() !== expected){ alert('\u89d2\u8272\u540d\u7a31\u4e0d\u6b63\u78ba\uff0c\u5df2\u53d6\u6d88\u522a\u9664\u3002'); return; }
    if(_roleOtherActiveSessions().length){ alert('\u522a\u9664\u671f\u9593\u5075\u6e2c\u5230\u5176\u4ed6\u904a\u6232\u5206\u9801\uff0c\u5df2\u53d6\u6d88\u522a\u9664\u3002\u8acb\u5148\u95dc\u9589\u5176\u4ed6\u89d2\u8272\u5f8c\u518d\u8a66\u3002'); return; }
    const oldPlayer = _roleReadSavePlayer(slot), fp = _roleFingerprint(oldPlayer);
    
    let _clanWarn = '';
    try { if(typeof clanIsLeaderRole === 'function' && clanIsLeaderRole(oldPlayer)) _clanWarn = '\n\n\u6b64\u89d2\u8272\u662f\u8840\u76df\u76df\u4e3b\uff1a\u522a\u9664\u5f8c\u8840\u76df\u6703\u4fdd\u7559\uff08\u8840\u76df\u4e0d\u6703\u89e3\u6563\uff09\uff0c\u76df\u4e3b\u7a7a\u7f3a\uff0c\u5176\u4ed6\u738b\u65cf\u53ef\u4ee5\u5230\u8840\u76df\u5206\u9801\u63a5\u4efb\u3002'; } catch(e){}
    if(!confirm(`\u78ba\u5b9a\u6c38\u4e45\u522a\u9664\u300c${expected}\u300d\u55ce\uff1f\n\u89d2\u8272\u5b58\u6a94\u8207\u89d2\u8272\u5c08\u5c6c\u50ad\u5175\u8cc7\u6599\u5c07\u522a\u9664\uff1b\u5171\u4eab\u5009\u5eab\u3001\u5716\u9451\u8207\u5bf5\u7269\u540d\u518a\u6703\u4fdd\u7559\u3002${_clanWarn}`)) return;
    if (!_FS) {
        const beforeDelete = localStorage.getItem('lineage_idle_save_' + slot);
        try {
            if (!window.LineageIntegrity) throw Error('\u4fdd\u8b77\u5e33\u672c\u5c1a\u672a\u8f09\u5165');
            await window.LineageIntegrity.observe();
            if (_roleOtherActiveSessions().length || localStorage.getItem('lineage_idle_save_' + slot) !== beforeDelete) throw Error('\u522a\u9664\u671f\u9593\u8cc7\u6599\u5df2\u8b8a\u66f4\uff0c\u8acb\u91cd\u65b0\u64cd\u4f5c');
        } catch(e) { alert('\u522a\u9664\u5df2\u505c\u6b62\uff1a' + e.message); return; }
    }
    
    
    
    if(fp && !_roleMarkDeleted(fp)){ alert('\u7121\u6cd5\u5efa\u7acb\u522a\u9664\u4fdd\u8b77\uff0c\u70ba\u907f\u514d\u820a\u5206\u9801\u5beb\u56de\u89d2\u8272\uff0c\u672c\u6b21\u522a\u9664\u5df2\u53d6\u6d88\u3002'); return; }
    try { if(typeof petReleaseSlotAssignments === 'function') petReleaseSlotAssignments(slot); } catch(e){ console.warn('pet delete cleanup', e); }
    try { if(typeof mercLedgerPurgeSlot === 'function') mercLedgerPurgeSlot(slot); } catch(e){ console.warn('merc delete cleanup', e); }
    try { if(typeof antharasForgetRoleClear === 'function') antharasForgetRoleClear(oldPlayer, slot); } catch(e){ console.warn('antharas clear cleanup', e); }
    _lsRemove('lineage_idle_save_' + slot);
    _lsRemove('lineage_idle_save_' + slot + '_bak');
    if(_lsGet('lineage_idle_save_' + slot)){ alert('\u89d2\u8272\u5b58\u6a94\u522a\u9664\u5931\u6557\uff0c\u8acb\u91cd\u65b0\u6574\u7406\u5f8c\u518d\u8a66\u3002'); return; }
    try { if(typeof clanOnRoleDeleted === 'function') clanOnRoleDeleted(oldPlayer); } catch(e){ console.warn('clan delete cleanup', e); }
    renderLoadSelect();
    alert(`\u89d2\u8272\u300c${expected}\u300d\u5df2\u522a\u9664\u3002\u73fe\u5728\u53ef\u4ee5\u5728\u6b64\u6b04\u4f4d\u5275\u5efa\u65b0\u89d2\u8272\u6216\u532f\u5165\u9032\u5ea6\u3002`);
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
    if(titleEl) titleEl.innerText = '\u9078\u64c7\u8077\u696d';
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
        const titleMap = { royal:'\u738b\u65cf', knight:'\u9a0e\u58eb', mage:'\u6cd5\u5e2b', elf:'\u5996\u7cbe', dark:'\u9ed1\u6697\u5996\u7cbe', illusion:'\u5e7b\u8853\u58eb', dragon:'\u9f8d\u9a0e\u58eb', warrior:'\u6230\u58eb' };
        titleEl.innerText = awk ? awk.n : titleMap[curCreate.cls] || '\u89d2\u8272\u4ecb\u7d39';
    }
    
    const classDescMap = {
        royal: "\u53ec\u96c6\u6210\u54e1\u514b\u670d\u96aa\u60e1\u7684\u82e6\u96e3\u8207\u9006\u5883\n\u53ea\u70ba\u4e86\u5efa\u7acb\u81ea\u5df1\u570b\u5bb6\u7684\u9060\u5927\u5922\u60f3\n\u5c31\u80fd\u5920\u72a7\u7272\u6240\u6709\u7684\u4e00\u5207\uff0c\u90a3\u9ebc\u4f60\u5c31\n\u5177\u5099\u4e86\u738b\u65cf\u6700\u91cd\u8981\u7684\u300c\u5fc3\u300d\u3002\n\n\u300e\u738b\u65cf\u300f\u662f\u500b\u975e\u5e38\u7279\u5225\u7684\u8077\u696d\n\u5728\u5929\u5802\u4e16\u754c\u4e2d\u53ea\u6709\n\u300e\u738b\u65cf\u300f\u624d\u80fd\u5275\u9020\u8840\u76df\u3002\n\u96d6\u7136\u738b\u65cf\u5728\u6230\u9b25\u7684\u6642\u5019\n\u6c92\u6709\u4efb\u4f55\u4e00\u500b\u8077\u696d\u7684\u512a\u9ede\n\u4f46\u662f\u5982\u679c\u60f3\u5728\u5929\u5802\u4e16\u754c\u88e1\n\u5be6\u73fe\u81ea\u5df1\u9060\u5927\u7684\u5922\u60f3\uff0c\n\u90a3\u9ebc\u552f\u6709\u738b\u65cf\u624d\u80fd\u6eff\u8db3\u4f60\u7684\u5922\u60f3\u3002\n\u738b\u65cf\u5fc5\u9808\u805a\u96c6\u64c1\u6709\u76f8\u540c\u5922\u60f3\u7684\u6210\u54e1\n\u4e26\u5efa\u7acb\u5c6c\u65bc\u81ea\u5df1\u7684\u57ce\u5821\u3002",
        knight: "\u6c92\u6709\u4ec0\u9ebc\u7279\u5225\u7a81\u51fa\u7684\u624d\u80fd\n\u53ea\u6709\u9ed8\u9ed8\u5730\u4e0d\u9593\u65b7\u5730\u4fee\u7df4\uff0c\n\u596e\u52c7\u5730\u64cb\u5728\u524d\u7aef\u9762\u5c0d\u5371\u96aa\uff0c\n\u5c31\u50cf\u4e3b\u89d2\u4e00\u6a23\u3002\n\n\u9a0e\u58eb\u525b\u958b\u59cb\u662f\u4ee5\u300c\u81ea\u7531\u9a0e\u58eb\u300d\n\u7684\u8eab\u4efd\u51fa\u767c\uff0c\u4e26\u81ea\u7531\u5730\u5230\u5404\u5730\u65c5\u904a\n\u8207\u5192\u96aa\u3002\u4f46\u662f\u9a0e\u58eb\u662f\u500b\u6700\u91cd\u8996\n\u81ea\u5df1\u8981\u670d\u5f9e\u7684\u738b\u65cf\u8207\u7d44\u7e54\u8840\u76df\n\u4e26\u70ba\u4ed6\u5011\u5949\u737b\u3001\n\u5718\u9ad4\u751f\u6d3b\u6642\u9a0e\u58eb\u80fd\u5920\u8868\u73fe\u51fa\n\u4ed6\u7684\u5f37\u5927\uff0c\u4e26\u64c1\u6709\u5805\u5fcd\u7684\u6bc5\u529b\u3002\n\u9a0e\u58eb\u662f\u6230\u9b25\u6700\u57fa\u672c\u7684\u8077\u696d\uff0c\n\u80fd\u5920\u4f7f\u7528\u591a\u7a2e\u6b66\u5668\u8207\u8207\u76d4\u7532\u7b49\n\u9a0e\u58eb\u5f37\u5927\u7684\u653b\u64ca\u529b\u53ca\u512a\u8d8a\u7684\u9632\u79a6\n\u662f\u5176\u4ed6\u8077\u696d\u7121\u6cd5\u6bd4\u64ec\u7684\n\u5c24\u5176\u5728\u8fd1\u8ddd\u96e2\u6230\u9b25\u6642\n\u6240\u8868\u73fe\u51fa\u7684\u5f37\u5927\u6230\u9b25\u529b\u3002\n\u4f46\u662f\u4ed6\u5011\u5c0d\u65bc\u9b54\u6cd5\u7684\u8010\u6027\u4e0d\u662f\u5f88\u597d\uff0c\n\u53d7\u5230\u9b54\u6cd5\u7684\u50b7\u5bb3\u6bd4\u5176\u4ed6\u8077\u696d\u9084\u9ad8\u3002",
        elf: "\u5996\u7cbe\u64c1\u6709\u6bd4\u4eba\u985e\u66f4\u9577\u7684\u58fd\u547d\n\u8207\u7f8e\u9e97\u7684\u5916\u8c8c\uff0c\u4ed6\u5011\u9806\u61c9\u81ea\u7136\n\u8ffd\u6c42\u878d\u5408\u5b89\u5b9a\u7684\u751f\u6d3b\n\u4e26\u5c0d\u6240\u6709\u7684\u4e8b\u60c5\u8868\u73fe\u8f03\u70ba\u4fdd\u5b88\n\u56e0\u6b64\u5996\u7cbe\u4e0d\u559c\u6b61\u8207\u4eba\u985e\u63a5\u89f8\n\u5728\u300e\u68ee\u6797\u4e4b\u6bcd\u300f\u7684\u4fdd\u8b77\u4e4b\u4e0b\n\u5efa\u7acb\u7368\u81ea\u7684\u6587\u5316\u751f\u6d3b\u3002\n\n\u5996\u7cbe\u80fd\u5920\u4f7f\u7528\u7684\u6b66\u5668\u6bd4\u9a0e\u58eb\u5c11\n\u4f46\u662f\u4ed6\u53ef\u4ee5\u4f7f\u7528\u5927\u90e8\u5206\u7684\u6b66\u5668\n\u5c24\u5176\u53ef\u4ee5\u4f7f\u7528\u9060\u8ddd\u96e2\u653b\u64ca\u7684\u5f13\u7bad\n\u6bd4\u5176\u4ed6\u6b66\u5668\u64c1\u6709\u66f4\u591a\u7684\u512a\u52e2\n\u800c\u4e14\u80fd\u5920\u4f7f\u7528\u6cd5\u5e2b\u7684\u591a\u7a2e\u9b54\u6cd5\n\u53ef\u8b02\u662f\u500b\u6700\u5747\u8861\u7684\u8077\u696d\u3002\n\n\u4f60\u60f3\u8981\u4ee5\u5996\u7cbe\u7684\u8eab\u4efd\u5b58\u6d3b\n\u5c31\u5fc5\u9808\u53d6\u5f97\u5996\u68ee\u5b88\u8b77\u8005\n\u300e\u90a3\u9b6f\u5e15\u300f\u7684\u5354\u52a9\uff0c\u5996\u7cbe\u6240\u4f7f\u7528\u7684\n\u7269\u54c1\u90fd\u662f\u900f\u904e\u5979\u88fd\u9020\u51fa\u4f86\u7684\u3002",
        mage: "\u5c07\u6b64\u4e16\u754c\u7684\u795e\u79d8\u73fe\u8c61\u9ad4\u5236\u5730\u8655\u7406\n\u4e26\u5728\u73fe\u5be6\u4e2d\u5b8c\u6210\u9019\u4e9b\u4e8b\u7684\u4eba\n\u88ab\u4eba\u5011\u5c0a\u7a31\u70ba\u300c\u8ce2\u8005\u300d\n\u4ed6\u5011\u5229\u7528\u300c\u746a\u90a3\u300d\u7684\u529b\u91cf\n\u91cb\u653e\u51fa\u795e\u822c\u7684\u5049\u5927\u529b\u91cf\n\u4ed6\u5011\u7684\u529b\u91cf\u751a\u81f3\u80fd\u5920\u5c0e\u81f4\u4e16\u754c\n\u7684\u6ec5\u4ea1\uff0c\u5728\u5e7b\u60f3\u7684\u4e16\u754c\u4e2d\u6700\u70ba\u7a81\u51fa\n\u6210\u70ba\u4ed6\u4eba\u6700\u5177\u5a01\u8105\n\u53c8\u6700\u53d7\u5c0a\u5d07\u7684\u5c0d\u8c61\u3002\n\n\u6cd5\u5e2b\u512a\u5148\u65bc\u7cbe\u795e\u4e0a\u7684\u767c\u5c55\u8207\u5b78\u7fd2\n\u4e26\u80fd\u4f7f\u7528\u591a\u7a2e\u9b54\u6cd5\n\u56e0\u6b64\u6cd5\u5e2b\u6bd4\u5176\u4ed6\u8077\u696d\u5728\u525b\u958b\u59cb\u6642\n\u770b\u4f3c\u975e\u5e38\u5730\u8edf\u5f31\n\u4f46\u662f\u900f\u904e\u5192\u96aa\u9010\u6f38\u6210\u9577\u5f8c\n\u6700\u5f8c\u4e00\u5b9a\u80fd\u53d7\u5230\u6240\u6709\u4eba\u7684\u80af\u5b9a\u3002\n\u6cd5\u5e2b\u5728\u6230\u9b25\u6642\u7e3d\u662f\u5728\u5f8c\u65b9\n\u7d66\u4e88\u6210\u54e1\u591a\u7a2e\u7684\u9b54\u6cd5\u5354\u52a9\u3002",
        dark: "\u9ed1\u6697\u5996\u7cbe\u627f\u8972\u5996\u7cbe\u7684\u654f\u92b3\u8207\u9577\u58fd\n\u537b\u9078\u64c7\u5728\u9670\u5f71\u4e2d\u78e8\u7df4\u81ea\u5df1\u7684\u9053\u8def\u3002\n\u4ed6\u5011\u4e0d\u4ee5\u5b88\u8b77\u68ee\u6797\u70ba\u4f7f\u547d\uff0c\n\u800c\u662f\u8ffd\u6c42\u66f4\u5feb\u901f\u3001\u66f4\u81f4\u547d\u7684\u529b\u91cf\uff0c\n\u5728\u5bc2\u975c\u4e4b\u4e2d\u5b8c\u6210\u4e00\u6b21\u6c7a\u5b9a\u52dd\u8ca0\u7684\u653b\u64ca\u3002\n\n\u9ed1\u6697\u5996\u7cbe\u80fd\u5920\u4f7f\u7528\u5315\u9996\u3001\u96d9\u5200\u3001\u92fc\u722a\n\u8207\u5341\u5b57\u5f13\u7b49\u6b66\u5668\uff0c\n\u4e26\u4ee5\u6bd2\u8207\u9583\u907f\u727d\u5236\u6575\u4eba\u7684\u884c\u52d5\u3002\n\u4ed6\u5011\u7684\u9632\u79a6\u4e26\u4e0d\u7a69\u56fa\uff0c\n\u4f46\u662f\u654f\u6377\u7684\u8eab\u624b\u8207\u7206\u767c\u6027\u7684\u6bba\u50b7\u529b\n\u8db3\u4ee5\u5728\u77ed\u6642\u9593\u5167\u626d\u8f49\u6230\u5c40\u3002\n\n\u4f60\u82e5\u60f3\u4ee5\u9ed1\u6697\u5996\u7cbe\u7684\u8eab\u4efd\u751f\u5b58\uff0c\n\u5c31\u5fc5\u9808\u7fd2\u6163\u5b64\u7368\u8207\u5371\u96aa\uff0c\n\u4e26\u76f8\u4fe1\u85cf\u5728\u9ed1\u6697\u4e2d\u7684\u5200\u92d2\u3002",
        illusion: "\u5e7b\u8853\u58eb\u7814\u7a76\u7cbe\u795e\u8207\u5e7b\u8c61\u7684\u529b\u91cf\uff0c\n\u4e26\u5c07\u4e0d\u53ef\u898b\u7684\u610f\u5fd7\u5316\u70ba\u73fe\u5be6\u3002\n\u4ed6\u5011\u4e0d\u4ee5\u5f37\u58ef\u7684\u8089\u9ad4\u6230\u9b25\uff0c\n\u800c\u662f\u85c9\u7531\u5947\u53e4\u7378\u8207\u795e\u79d8\u9b54\u6cd5\n\u52d5\u6416\u6575\u4eba\u7684\u5224\u65b7\uff0c\u652f\u63f4\u540c\u4f34\u7684\u884c\u52d5\u3002\n\n\u5e7b\u8853\u58eb\u80fd\u5920\u4f7f\u7528\u7368\u7279\u7684\u5e7b\u8853\uff0c\n\u8b93\u6575\u4eba\u5728\u6df7\u4e82\u4e2d\u5931\u53bb\u65b9\u5411\uff0c\n\u4e5f\u80fd\u4ee5\u9b54\u6cd5\u5f37\u5316\u81ea\u5df1\u8207\u968a\u4f0d\u3002\n\u5728\u5192\u96aa\u525b\u958b\u59cb\u6642\u4ed6\u5011\u4e26\u4e0d\u986f\u773c\uff0c\n\u4f46\u7576\u77e5\u8b58\u8207\u7d93\u9a57\u7d2f\u7a4d\u4e4b\u5f8c\uff0c\n\u5e7b\u8853\u58eb\u4fbf\u80fd\u5728\u6230\u5834\u4e0a\u5c55\u73fe\n\u4efb\u4f55\u4eba\u90fd\u96e3\u4ee5\u5ffd\u8996\u7684\u5f71\u97ff\u529b\u3002\n\n\u82e5\u4f60\u9078\u64c7\u5e7b\u8853\u58eb\u7684\u9053\u8def\uff0c\n\u5c31\u5fc5\u9808\u5b78\u6703\u770b\u7a7f\u8868\u8c61\uff0c\n\u4e26\u64cd\u7e31\u4ed6\u4eba\u770b\u4e0d\u898b\u7684\u771f\u5be6\u3002",
        dragon: "\u9f8d\u9a0e\u58eb\u7e7c\u627f\u9f8d\u7684\u8840\u8108\u8207\u6230\u9b25\u672c\u80fd\uff0c\n\u4ed6\u5011\u76f8\u4fe1\u771f\u6b63\u7684\u529b\u91cf\n\u4f86\u81ea\u627f\u53d7\u75db\u82e6\u5f8c\u4ecd\u5411\u524d\u8e0f\u51fa\u7684\u610f\u5fd7\u3002\n\u5728\u6230\u5834\u4e0a\uff0c\u9f8d\u9a0e\u58eb\u7e3d\u662f\u4ee5\u5f37\u97cc\u7684\u8eab\u9ad4\n\u7a81\u7834\u6575\u4eba\u7684\u9632\u7dda\uff0c\n\u4e26\u7528\u9f8d\u4e4b\u529b\u91cf\u58d3\u5236\u5c0d\u624b\u3002\n\n\u9f8d\u9a0e\u58eb\u80fd\u5920\u4f7f\u7528\u9396\u93c8\u528d\u8207\u9f8d\u9b54\u6cd5\uff0c\n\u4ee5\u751f\u547d\u529b\u63db\u53d6\u5f37\u5927\u7684\u653b\u64ca\u80fd\u529b\u3002\n\u4ed6\u5011\u7684\u6230\u9b25\u65b9\u5f0f\u6bd4\u9a0e\u58eb\u66f4\u52a0\u731b\u70c8\uff0c\n\u4e5f\u6bd4\u4e00\u822c\u6230\u58eb\u66f4\u5177\u5371\u96aa\u6027\u3002\n\u53ea\u8981\u638c\u63e1\u6575\u4eba\u7684\u5f31\u9ede\uff0c\n\u9f8d\u9a0e\u58eb\u4fbf\u80fd\u5728\u77ac\u9593\u7206\u767c\u51fa\n\u4ee4\u4eba\u754f\u61fc\u7684\u7834\u58de\u529b\u3002\n\n\u82e5\u4f60\u60f3\u6210\u70ba\u9f8d\u9a0e\u58eb\uff0c\n\u5c31\u5fc5\u9808\u63a5\u53d7\u8840\u8108\u7684\u4ee3\u50f9\uff0c\n\u4e26\u5c07\u75db\u695a\u5316\u70ba\u52dd\u5229\u7684\u529b\u91cf\u3002",
        warrior: "\u6230\u58eb\u662f\u5728\u7121\u6578\u6230\u5834\u4e2d\u6210\u9577\u7684\u9b25\u58eb\uff0c\n\u4ed6\u5011\u6c92\u6709\u83ef\u9e97\u7684\u9b54\u6cd5\uff0c\n\u4e5f\u4e0d\u4f9d\u9760\u8840\u7d71\u6216\u795e\u79d8\u529b\u91cf\uff0c\n\u53ea\u6191\u5f37\u5065\u7684\u8eab\u9ad4\u3001\u6c89\u91cd\u7684\u6b66\u5668\n\u4ee5\u53ca\u6c38\u4e0d\u9000\u7e2e\u7684\u610f\u5fd7\u751f\u5b58\u3002\n\n\u6230\u58eb\u80fd\u5920\u4f7f\u7528\u65a7\u982d\u8207\u920d\u5668\uff0c\n\u4e26\u4ee5\u9023\u7e8c\u800c\u6c89\u91cd\u7684\u653b\u64ca\u58d3\u8feb\u6575\u4eba\u3002\n\u4ed6\u5011\u5728\u8fd1\u8ddd\u96e2\u6230\u9b25\u4e2d\u64c1\u6709\n\u975e\u5e38\u53ef\u9760\u7684\u8010\u4e45\u529b\u8207\u7834\u58de\u529b\uff0c\n\u5373\u4f7f\u88ab\u5305\u570d\u4e5f\u80fd\u7ad9\u5728\u6700\u524d\u65b9\n\u70ba\u540c\u4f34\u958b\u51fa\u524d\u9032\u7684\u9053\u8def\u3002\n\n\u60f3\u4ee5\u6230\u58eb\u7684\u8eab\u4efd\u5192\u96aa\uff0c\n\u5c31\u5fc5\u9808\u76f8\u4fe1\u81ea\u5df1\u7684\u96d9\u624b\uff0c\n\u4e26\u5728\u6bcf\u4e00\u6b21\u63ee\u64ca\u4e2d\u8b49\u660e\u529b\u91cf\u3002"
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
    const message = !name ? '\u8acb\u8f38\u5165\u89d2\u8272\u540d\u7a31' : name.length > 12 ? '\u89d2\u8272\u540d\u7a31\u6700\u591a 12 \u500b\u5b57' : '';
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
    let ok = confirm('\u2694 \u7d93\u5178\u6a21\u5f0f\uff08\u786c\u6838\u6311\u6230\uff09\n\n\u958b\u555f\u5f8c\uff0c\u6b64\u89d2\u8272\u5c07\u300c\u6c38\u4e45\u300d\u5957\u7528\u4e0b\u5217\u898f\u5247\uff0c\u5efa\u7acb\u5f8c\u7121\u6cd5\u95dc\u9589\uff1a\n\n\u2027 \u6b7b\u4ea1 \u2192 \u640d\u5931\u8a72\u7b49\u7d1a 5% \u6700\u5927\u7d93\u9a57\uff08\u4e0d\u6703\u964d\u7b49\uff09\n\u2027 \u7121\u6cd5\u9032\u884c\u8077\u696d\u7cbe\u901a\n\u2027 \u7121\u6cd5\u9032\u5165\u300c\u5e2d\u7433\u7684\u4e16\u754c\u300d\n\n\u78ba\u5b9a\u8981\u4ee5\u300c\u7d93\u5178\u6a21\u5f0f\u300d\u5275\u5efa\u6b64\u89d2\u8272\u55ce\uff1f');   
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
        alert(`\u5b58\u6a94 ${currentSlot} \u5df2\u6709\u89d2\u8272\uff0c\u7121\u6cd5\u76f4\u63a5\u8986\u84cb\u3002\u8acb\u8fd4\u56de\u89d2\u8272\u9078\u64c7\u756b\u9762\u4e26\u5148\u522a\u9664\u539f\u89d2\u8272\u3002`);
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
        'm_royal': '\u738b\u5b50', 'f_royal': '\u516c\u4e3b',
        'm_knight': '\u7537\u9a0e\u58eb', 'f_knight': '\u5973\u9a0e\u58eb',
        'm_mage': '\u7537\u6cd5\u5e2b', 'f_mage': '\u5973\u6cd5\u5e2b',
        'm_elf': '\u7537\u5996\u7cbe', 'f_elf': '\u5973\u5996\u7cbe',
        'm_dark': '\u7537\u9ed1\u6697\u5996\u7cbe', 'f_dark': '\u5973\u9ed1\u6697\u5996\u7cbe',
        'm_illusionist': '\u7537\u5e7b\u8853\u58eb', 'f_illusionist': '\u5973\u5e7b\u8853\u58eb',
        'm_Dknight': '\u7537\u9f8d\u9a0e\u58eb', 'f_Dknight': '\u5973\u9f8d\u9a0e\u58eb',
        'm_warrior': '\u7537\u6230\u58eb', 'f_warrior': '\u5973\u6230\u58eb'
    };
    player.avatar = avatarMap[curCreate.rawCls] || '\u7537\u9a0e\u58eb';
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
    logSys(`===== \u6b61\u8fce\u4f86\u5230\u5929\u5802\u653e\u7f6e\u5192\u96aa =====`);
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
        try { logSys(`<span class="text-emerald-300">\u53d7\u50f1\u4e2d\u5075\u6e2c\u5230\u5b58\u6a94\u7d93\u9a57\u8f03\u65b0\uff08Lv.${dLv}\uff09\uff0c\u5df2\u4fdd\u7559\u8f03\u9ad8\u9032\u5ea6\u3001\u4e0d\u4ee5\u820a\u7d93\u9a57\u8986\u84cb\u3002</span>`); } catch (e) {}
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
        try { console.warn('[saveGame] \u58de\u6578\u5b57', bad.map(b => (b[0] ? b[0] + '.' : '') + b[1]), '\u5df2\u7528\u78c1\u789f\u503c\u88dc\u56de', fixed); } catch (e) {}
        try { let L = JSON.parse(localStorage.getItem('fb5_save_nonfinite_v1') || '[]'); L.unshift({ t: Date.now(), slot: currentSlot, bad: bad.map(b => (b[0] ? b[0] + '.' : '') + b[1]).slice(0, 20), fixed: fixed.slice(0, 20) }); localStorage.setItem('fb5_save_nonfinite_v1', JSON.stringify(L.slice(0, 10))); } catch (e) {}
        if (fixed.length && !_nonFiniteNotified && typeof logSys === 'function') { _nonFiniteNotified = true; logSys('<span class="text-amber-300">\u26a0 \u5075\u6e2c\u5230\u89d2\u8272\u6578\u503c\u8a08\u7b97\u7570\u5e38\uff08' + fixed.slice(0, 3).join('\u3001') + '\uff09\uff0c\u5df2\u7528\u4e0a\u6b21\u5b58\u6a94\u7684\u6578\u503c\u4fdd\u8b77\uff0c\u6c92\u6709\u8b93\u9032\u5ea6\u5012\u9000\u3002</span>'); }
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
            logSys('<span class="text-red-400 font-bold">\u26a0 \u6b64\u89d2\u8272\u5df2\u88ab\u522a\u9664\u6216\u5b58\u6a94\u4f4d\u5df2\u66f4\u63db\u89d2\u8272\uff0c\u672c\u5206\u9801\u5df2\u505c\u6b62\u5beb\u5165\u3002\u8acb\u95dc\u9589\u6b64\u5206\u9801\u3002</span>');
        }
        return false;
    }
    if (_roleSaveStale()) {
        if(!_roleStaleNotified && typeof logSys === 'function') {
            _roleStaleNotified = true;
            logSys('<span class="text-red-400 font-bold">\u26a0 \u9019\u500b\u89d2\u8272\u5728\u53e6\u4e00\u500b\u5206\u9801\u6216\u8996\u7a97\u5df2\u7d93\u5b58\u4e86\u6bd4\u8f03\u65b0\u7684\u9032\u5ea6\uff0c\u672c\u5206\u9801\u505c\u6b62\u5b58\u6a94\uff0c\u907f\u514d\u628a\u820a\u9032\u5ea6\u84cb\u56de\u53bb\u3002\u8acb\u95dc\u9589\u6b64\u5206\u9801\uff0c\u5230\u6700\u65b0\u7684\u90a3\u908a\u7e7c\u7e8c\u73a9\u3002</span>');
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
    logSys(`\u904a\u6232\u9032\u5ea6\u5df2\u5132\u5b58\u3002`);
    _saveFailureNotified = false;
    return true;
    } catch(e) {
        try { console.error('[saveGame] failed', e); } catch(_e) {}
        if(!_saveFailureNotified && typeof logSys === 'function') {
            _saveFailureNotified = true;
            
            
            logSys('<span class="text-red-400 font-bold">\u26a0 \u904a\u6232\u9032\u5ea6\u5132\u5b58\u5931\u6557\uff0c\u672c\u6b21\u9032\u5ea6\u672a\u5beb\u5165\u3002\u8acb\u91cd\u65b0\u6574\u7406\u5f8c\u518d\u8a66\uff1b\u82e5\u53cd\u8986\u5931\u6557\uff0c\u8acb\u5148\u7528\u300c\u532f\u51fa\u9032\u5ea6\u300d\u5099\u4efd\u5b58\u6a94\u3002</span>');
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
            if (back && typeof logSys === 'function') logSys(`<span class="text-emerald-300">\u5148\u524d\u5e6b\u4f60\u4fdd\u7559\u7684 ${back} \u7a2e\u9053\u5177\uff0c\u5df2\u7d93\u653e\u56de\u80cc\u5305\u3002</span>`);
        }
        if (Array.isArray(player.inv)) {
            let before = player.inv.length;
            player.inv = player.inv.filter(i => { if (!i) return false; if (!isOrphan(i.id)) return true; _hold(i, '\u80cc\u5305'); return false; });
            removed += before - player.inv.length;
        }
        try {
            if (typeof loadWarehouse === 'function' && typeof saveWarehouse === 'function') {
                let wh = warehouse && typeof warehouse === 'object' ? warehouse : loadWarehouse();
                if (typeof _whLoadOk === 'undefined' || _whLoadOk !== false) {
                    let items = (wh && wh.items) || [];
                    let kept = items.filter(it => { if (!it) return false; if (!isOrphan(it.id)) return true; _hold(it, '\u5009\u5eab'); return false; });
                    if (kept.length !== items.length) { let box = player.afkPending, had = box && Array.isArray(box.items) ? box.items.length - items.filter(it => it && !kept.includes(it) && box.items.some(b => b.item === it)).length : 0; wh.items = kept; if (saveWarehouse(wh)) removed += items.length - kept.length; else if (box && Array.isArray(box.items)) box.items.length = had; }    
                }
            }
        } catch (e) { console.warn('purgeOrphanItems warehouse', e); }
        if (removed > 0 && typeof logSys === 'function') {
            logSys(`<span class="text-slate-400">\u5df2\u6574\u7406 ${removed} \u7a2e\u9019\u4e00\u7248\u6c92\u6709\u7684\u820a\u9053\u5177\u3002</span>`);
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
    
    
    
    
    
    if (_u.signed && !_u.ok) { alert('\u6b64\u5b58\u6a94\u7684\u5b8c\u6574\u6027\u6821\u9a57\u672a\u901a\u904e\uff0c\u53ef\u80fd\u5df2\u88ab\u5916\u90e8\u4fee\u6539\uff0c\u7121\u6cd5\u8f09\u5165\u3002\n\u53ef\u6539\u7528\u5176\u4ed6\u5b58\u6a94\u4f4d\u3002\n\u82e5\u8981\u9084\u539f\u5148\u524d\u532f\u51fa\u7684 .json \u5099\u4efd\u6a94\uff1a\u8acb\u5148\u5728\u8f09\u5165\u756b\u9762\u6309\u300c\u522a\u9664\u89d2\u8272\u300d\u6e05\u7a7a\u672c\u6b04\u4f4d\uff0c\u6e05\u7a7a\u5f8c\u300c\u532f\u5165\u9032\u5ea6\u300d\u6309\u9215\u624d\u6703\u51fa\u73fe\uff0c\u518d\u7528\u5b83\u9084\u539f\u3002'); return; }
    let s = _u.payload;
    if (s) {
        
        
        
        
        let d; try { d = JSON.parse(s); } catch(e){ alert('\u6b64\u5b58\u6a94\u4f4d\u7684\u8cc7\u6599\u5df2\u6bc0\u640d\uff0c\u7121\u6cd5\u8f09\u5165\u3002\n\u6b64\u6b04\u4f4d\u5728\u8f09\u5165\u756b\u9762\u6703\u986f\u793a\u70ba\u7a7a\uff0c\u8acb\u76f4\u63a5\u6309\u300c\u532f\u5165\u9032\u5ea6\u300d\u9084\u539f\u5148\u524d\u532f\u51fa\u7684 .json \u5099\u4efd\u6a94\u3002'); return; }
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
            logSys(`<span class="text-amber-300 font-bold">\ud83c\udfdb\ufe0f \u50b3\u7d71\u6a21\u5f0f\u5df2\u53d6\u6d88\uff1a\u6b64\u89d2\u8272\u5df2\u8f49\u70ba${player.classicMode ? '\u300c\u7d93\u5178\u6a21\u5f0f\u300d' : '\u300c\u4e00\u822c\u6a21\u5f0f\u300d'}\uff0c\u88dd\u5099\u5f37\u5316\u8207\u65bd\u6cd5\u5377\u8ef8\u6062\u5fa9\u53ef\u7528\u3002</span>`);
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
                logSys(`<span class="text-amber-300">\u56e0\u8ca0\u91cd\u5f37\u5316\u6539\u7248\uff0c\u7121\u6cd5\u518d\u88dd\u5099\u7684 ${DB.items[_e.id] ? DB.items[_e.id].n : '\u88dd\u5099'} \u5df2\u81ea\u52d5\u5378\u4e0b\u81f3\u80cc\u5305\u3002</span>`);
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
        logSys(`===== \u6b61\u8fce\u56de\u4f86 =====`);
        if (_masteryRepair && _masteryRepair.reset) {
            if (_masteryRepair.reason === 'class-mismatch') {
                logSys('<span class="text-amber-300 font-bold">\u5df2\u4fee\u5fa9\u820a\u7248\u522a\u89d2\u6b98\u7559\u7684\u8de8\u8077\u696d\u7cbe\u901a\u8cc7\u6599\uff1b\u6b64\u89d2\u8272\u53ef\u91cd\u65b0\u5411\u5a01\u9813\u6751\u7684\u6f22\u63a5\u53d6\u7cbe\u901a\u4efb\u52d9\u3002</span>');
            } else if (_masteryRepair.reason === 'classic-mode') {
                logSys('<span class="text-slate-400">\u5df2\u6e05\u9664\u7d93\u5178\u6a21\u5f0f\u89d2\u8272\u4e2d\u4e0d\u61c9\u5b58\u5728\u7684\u820a\u7cbe\u901a\u8cc7\u6599\u3002</span>');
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
    if (!c) { logSys('\u4f60\u6c92\u6709\u56de\u61b6\u881f\u71ed\u3002'); return; }
    let b = createBase[player.cls];
    _respec = { draft: { str:0, dex:0, con:0, int:0, wis:0, cha:0 }, pts: b.pts + Math.max(0, (player.lv || 1) - 49) };   
    { let _sb = document.querySelector('[onclick*="switchTab(\'stats\'"]'); if (_sb) switchTab('stats', _sb); }   
    updateUI();
    logSys('\ud83d\udd6f\ufe0f \u56de\u61b6\u881f\u71ed\uff1a\u516d\u5927\u5c6c\u6027\u5df2\u66ab\u6642\u56de\u5230 Lv1\uff0c\u8acb\u4ee5 +\uff0f- \u91cd\u65b0\u5206\u914d\u5f8c\u6309\u300c\u78ba\u8a8d\u300d\u751f\u6548\uff08\u300c\u53d6\u6d88\u300d\u5247\u4e0d\u6d88\u8017\u881f\u71ed\uff09\u3002');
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
    if (!c) { _respec = null; updateUI(); logSys('\u6c92\u6709\u56de\u61b6\u881f\u71ed\uff0c\u5df2\u53d6\u6d88\u91cd\u7f6e\u3002'); return; }
    let b = createBase[player.cls];
    let left = Math.max(0, respecPtsLeft());
    
    if ((c.cnt || 1) > 1) c.cnt--; else player.inv = player.inv.filter(i => i !== c);
    
    let used = player.panaceaUsed || 0;
    player.base = { str:b.str, dex:b.dex, con:b.con, int:b.int, wis:b.wis, cha:b.cha };
    player.alloc = { str:_respec.draft.str, dex:_respec.draft.dex, con:_respec.draft.con, int:_respec.draft.int, wis:_respec.draft.wis, cha:_respec.draft.cha };
    player.panacea = { str:0, dex:0, con:0, int:0, wis:0, cha:0 }; player.panaceaUsed = 0;
    if (used > 0) { gainItem('panacea_white', used, true, true); logSys(`\u56de\u6536\u5df2\u4f7f\u7528\u7684\u842c\u80fd\u85e5\uff0c\u7372\u5f97 <span class="text-slate-100 font-bold">\u7d14\u767d\u7684\u842c\u80fd\u85e5</span> ×${used}\u3002`); }
    
    player.bonus = left;
    _respec = null;
    calcStats();
    try { if (typeof _petEnforceCarry === 'function') { _petEnforceCarry(); petRosterSave(); } } catch (e) {}
    renderTabs(true); updateUI(); saveGame();
    logSys('\u914d\u9ede\u5df2\u78ba\u8a8d\u751f\u6548\u3002' + (left > 0 ? ` \u5c1a\u6709 <b>${left}</b> \u9ede\u672a\u5206\u914d\uff08\u5df2\u8f49\u70ba\u5347\u7d1a\u9ede\u6578\uff0c\u53ef\u65e5\u5f8c\u518d\u914d\uff09\u3002` : ''));
}
function cancelRespec() {
    if (!_respec) return;
    _respec = null;
    updateUI();
    logSys('\u5df2\u53d6\u6d88\u914d\u9ede\u91cd\u7f6e\uff0c\u672a\u4f7f\u7528\u56de\u61b6\u881f\u71ed\u3002');
}
function useCandle() { startRespec(); }   



