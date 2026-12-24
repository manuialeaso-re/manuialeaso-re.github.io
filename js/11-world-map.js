
const MAP_CATEGORIES = {
    village: [
        {v:'town_silver_knight',t:'\u9280\u9a0e\u58eb\u6751'}, {v:'town_elf',t:'\u5996\u7cbe\u68ee\u6797'}, {v:'town_talking',t:'\u8aaa\u8a71\u4e4b\u5cf6'},
        {v:'town_gludio',t:'\u71c3\u67f3\u6751'}, {v:'town_gludin',t:'\u53e4\u9b6f\u4e01\u6751\u838a'}, {v:'town_giran',t:'\u5947\u5ca9'}, {v:'town_heine',t:'\u6d77\u97f3'},
        {v:'town_oren',t:'\u6b50\u745e\u6751\u838a'}, {v:'town_aden',t:'\u4e9e\u4e01',c:'#facc15'}, {v:'town_ivory_tower',t:'\u8c61\u7259\u5854'}, {v:'town_witon',t:'\u5a01\u9813\u6751'},
        {v:'town_sherine',t:'\u5e2d\u7433\u795e\u6bbf',c:'#4ade80',classicHide:true}, {v:'town_silent',t:'\u6c89\u9ed8\u6d1e\u7a74',c:'#a78bfa'}, {v:'town_hyperia',t:'\u5e0c\u57f9\u5229\u4e9e\u6751\u838a',c:'#c084fc'}, {v:'town_behemoth',t:'\u8c9d\u5e0c\u6469\u65af',c:'#f59e0b'}, {v:'town_flame_audience',t:'\u708e\u9b54\u8b01\u898b\u6240',c:'#ff6b35',questReq:'demonTemple',affinityReq:1000}, {v:'town_elder_council',t:'\u9577\u8001\u6703\u8b70\u5ef3',c:'#a5b4fc'}
    ],
    wild: [
        {v:'silver_knight',t:'\u9280\u9a0e\u58eb\u5730\u5340'}, {v:'talking_island',t:'\u8aaa\u8a71\u4e4b\u5cf6\u5468\u908a'}, {v:'zone_01',t:'\u5996\u7cbe\u68ee\u6797\u5468\u908a'},
        {v:'talking_island_port',t:'\u8aaa\u8a71\u4e4b\u5cf6\u6e2f\u53e3'}, {v:'elf_forest',t:'\u5996\u9b54\u68ee\u6797'}, {v:'gludio',t:'\u53e4\u9b6f\u4e01'},
        {v:'windwood',t:'\u98a8\u6728'}, {v:'desert',t:'\u6c99\u6f20'}, {v:'kent',t:'\u80af\u7279'}, {v:'dragon_valley',t:'\u9f8d\u4e4b\u8c37'},
        {v:'fire_dragon',t:'\u706b\u9f8d\u7a9f'}, {v:'giran',t:'\u5947\u5ca9'}, {v:'heine',t:'\u6d77\u97f3'}, {v:'twilight_mt',t:'\u9ec3\u660f\u5c71\u8108'}, {v:'mirror_forest',t:'\u93e1\u5b50\u68ee\u6797'},
        {v:'zone_02',t:'\u6b50\u745e'}, {v:'zone_03',t:'\u6b50\u745e\u96ea\u539f'}, {v:'zone_04',t:'\u827e\u723e\u6469\u6fc0\u6230\u5730'}, {v:'zone_05',t:'\u570b\u5883\u8981\u585e'},
        {v:'silent_outer',t:'\u6c89\u9ed8\u6d1e\u7a74\u5468\u908a',c:'#a78bfa'},
        {v:'elf_grave',t:'\u7cbe\u9748\u5893\u7a74',c:'#67e8f9'}, {v:'hidden_cave',t:'\u5927\u6d1e\u7a74\u96b1\u9041\u8005\u6751\u838a\u5730\u5340',c:'#a78bfa'}, {v:'giant_tomb',t:'\u53e4\u4ee3\u5de8\u4eba\u4e4b\u5893',c:'#d6d3d1'}
    ],
    dungeon: [
        {v:'zone_06',t:'\u53e4\u9b6f\u4e01\u5730\u76e31\u6a13'},{v:'zone_07',t:'\u53e4\u9b6f\u4e01\u5730\u76e32\u6a13'},{v:'zone_08',t:'\u53e4\u9b6f\u4e01\u5730\u76e33\u6a13'},{v:'zone_09',t:'\u53e4\u9b6f\u4e01\u5730\u76e34\u6a13'},{v:'zone_10',t:'\u53e4\u9b6f\u4e01\u5730\u76e35\u6a13'},{v:'zone_11',t:'\u53e4\u9b6f\u4e01\u5730\u76e36\u6a13'},{v:'zone_12',t:'\u53e4\u9b6f\u4e01\u5730\u76e37\u6a13'},
        {v:'zone_13',t:'\u8aaa\u8a71\u4e4b\u5cf6\u5730\u76e31\u6a13'},{v:'zone_14',t:'\u8aaa\u8a71\u4e4b\u5cf6\u5730\u76e32\u6a13'},
        {v:'zone_15',t:'\u7720\u9f8d\u6d1e\u7a741\u6a13'},{v:'zone_16',t:'\u7720\u9f8d\u6d1e\u7a742\u6a13'},{v:'zone_17',t:'\u7720\u9f8d\u6d1e\u7a743\u6a13'},
        {v:'crystal_cave1',t:'\u6c34\u6676\u6d1e\u7a741\u6a13'},{v:'crystal_cave2',t:'\u6c34\u6676\u6d1e\u7a742\u6a13'},{v:'crystal_cave3',t:'\u6c34\u6676\u6d1e\u7a743\u6a13'},
        {v:'zone_18',t:'\u5947\u5ca9\u5730\u76e31\u6a13'},{v:'zone_19',t:'\u5947\u5ca9\u5730\u76e32\u6a13'},{v:'zone_20',t:'\u5947\u5ca9\u5730\u76e33\u6a13'},{v:'zone_21',t:'\u5947\u5ca9\u5730\u76e34\u6a13'},
        {v:'zone_22',t:'\u6c99\u6f20\u5730\u76e31\u6a13'},{v:'zone_23',t:'\u6c99\u6f20\u5730\u76e32\u6a13'},{v:'zone_24',t:'\u6c99\u6f20\u5730\u76e33\u6a13'},{v:'zone_25',t:'\u6c99\u6f20\u5730\u76e34\u6a13'},
        {v:'zone_26',t:'\u9f8d\u4e4b\u8c37\u5730\u76e31\u6a13'},{v:'zone_27',t:'\u9f8d\u4e4b\u8c37\u5730\u76e32\u6a13'},{v:'zone_28',t:'\u9f8d\u4e4b\u8c37\u5730\u76e33\u6a13'},{v:'zone_29',t:'\u9f8d\u4e4b\u8c37\u5730\u76e34\u6a13'},{v:'zone_30',t:'\u9f8d\u4e4b\u8c37\u5730\u76e35\u6a13'},{v:'zone_31',t:'\u9f8d\u4e4b\u8c37\u5730\u76e36\u6a13'},
        {v:'zone_32',t:'\u879e\u87fb\u6d1e\u7a9f1\u6a13'},{v:'zone_33',t:'\u879e\u87fb\u6d1e\u7a9f2\u6a13'},
        {v:'zone_34',t:'\u5730\u4e0b\u901a\u90531\u6a13'},{v:'zone_35',t:'\u5730\u4e0b\u901a\u90532\u6a13'},{v:'zone_36',t:'\u5730\u4e0b\u901a\u90533\u6a13'},
        {v:'eva_kingdom',t:'\u4f0a\u5a03\u738b\u570b'},
        {v:'zone_37',t:'\u8c61\u7259\u58544\u6a13'},{v:'zone_38',t:'\u8c61\u7259\u58545\u6a13'},{v:'zone_39',t:'\u8c61\u7259\u58546\u6a13'},{v:'zone_40',t:'\u8c61\u7259\u58547\u6a13'},{v:'zone_41',t:'\u8c61\u7259\u58548\u6a13'},
        {v:'rastabad_cave1',t:'\u62c9\u65af\u5854\u5df4\u5fb7\u5730\u4e0b\u6d1e\u7a741\u6a13'},{v:'rastabad_cave2',t:'\u62c9\u65af\u5854\u5df4\u5fb7\u5730\u4e0b\u6d1e\u7a742\u6a13'},{v:'rastabad_cave3',t:'\u62c9\u65af\u5854\u5df4\u5fb7\u5730\u4e0b\u6d1e\u7a743\u6a13'},
        {v:'rastabad_gate',t:'\u62c9\u65af\u5854\u5df4\u5fb7\u6b63\u9580'},
        {v:'rastabad_beast',t:'\u9b54\u7378\u8a13\u7df4\u5834'},
        {v:'dark_magic_lab',t:'\u9ed1\u9b54\u6cd5\u7814\u7a76\u5ba4'},
        {v:'necro_training',t:'\u51a5\u6cd5\u8ecd\u8a13\u7df4\u5834'},
        {v:'elder_room',t:'\u683c\u862d\u80af\u795e\u6bbf\uff0e\u9577\u8001\u4e4b\u5ba4'},
        
        {v:'demon_temple',t:'\u9b54\u65cf\u795e\u6bbf',c:'#9b2c2c',questReq:'demonTemple'},
        {v:'shadow_temple',t:'\u6697\u5f71\u795e\u6bbf',c:'#7c3aed',keyHoldReq:'item_shadow_temple_key',affinityReq:1000}
    ],
    special: [
        {v:'training',t:'\u65b0\u5175\u4fee\u7df4\u5834'}, {v:'dream_island',t:'\u5922\u5e7b\u4e4b\u5cf6'},   
        {v:'king_baranka_room',t:'\u9b54\u7378\u8ecd\u738b\u4e4b\u5ba4',c:'#f87171',needKey:'item_king_key'},
        {v:'law_king_room',t:'\u6cd5\u4ee4\u8ecd\u738b\u4e4b\u5ba4',c:'#f87171',needKey:'item_king_key'},
        {v:'necro_king_room',t:'\u51a5\u6cd5\u8ecd\u738b\u4e4b\u5ba4',c:'#f87171',needKey:'item_king_key'},
        {v:'assassin_king_room',t:'\u6697\u6bba\u8ecd\u738b\u4e4b\u5ba4',c:'#f87171',needKey:'item_king_key'},
        {v:'antaras_lair',t:'\u5b89\u5854\u745e\u65af\u68f2\u606f\u5730',c:'#fb923c'}, {v:'fafurion_lair',t:'\u6cd5\u5229\u6602\u6d1e\u7a74',c:'#60a5fa'}, {v:'valakas_lair',t:'\u5df4\u62c9\u5361\u65af\u5de2\u7a74',c:'#f87171'}
    ],
    
    tower: [
        {v:'town_pride', t:'\u50b2\u6162\u4e4b\u58541\u6a13', c:'#facc15'},
        {v:'pride_2_10',   t:'\u50b2\u6162\u4e4b\u58542~10\u6a13',   c:'#fca5a5', prideReq:'jenis'},
        {v:'pride_11_20',  t:'\u50b2\u6162\u4e4b\u585411~20\u6a13',  c:'#fca5a5', prideReq:11},
        {v:'pride_21_30',  t:'\u50b2\u6162\u4e4b\u585421~30\u6a13',  c:'#fca5a5', prideReq:21},
        {v:'pride_31_40',  t:'\u50b2\u6162\u4e4b\u585431~40\u6a13',  c:'#fca5a5', prideReq:31},
        {v:'pride_41_50',  t:'\u50b2\u6162\u4e4b\u585441~50\u6a13',  c:'#fca5a5', prideReq:41},
        {v:'pride_51_60',  t:'\u50b2\u6162\u4e4b\u585451~60\u6a13',  c:'#fca5a5', prideReq:51},
        {v:'pride_61_70',  t:'\u50b2\u6162\u4e4b\u585461~70\u6a13',  c:'#fca5a5', prideReq:61},
        {v:'pride_71_80',  t:'\u50b2\u6162\u4e4b\u585471~80\u6a13',  c:'#fca5a5', prideReq:71},
        {v:'pride_81_90',  t:'\u50b2\u6162\u4e4b\u585481~90\u6a13',  c:'#fca5a5', prideReq:81},
        {v:'pride_91_100', t:'\u50b2\u6162\u4e4b\u585491~100\u6a13', c:'#fca5a5', prideReq:91}
    ],
    
    rift: [
        {v:'town_rift', t:'\u6642\u7a7a\u88c2\u75d5\u5165\u53e3', c:'#a78bfa'},
        {v:'thebes_desert', t:'\u5e95\u6bd4\u65af \u6c99\u6f20', c:'#fcd34d'},
        {v:'thebes_pyramid', t:'\u5e95\u6bd4\u65af \u91d1\u5b57\u5854\u5167\u90e8', c:'#fcd34d'},
        {v:'thebes_temple', t:'\u5e95\u6bd4\u65af \u6b50\u897f\u91cc\u65af\u796d\u58c7', c:'#f87171', needKey:'item_thebes_altar_key'},
        {v:'tikal_area', t:'\u63d0\u5361\u723e\u795e\u5edf\u5730\u5340', c:'#86efac'},
        {v:'tikal_deep', t:'\u63d0\u5361\u723e\u795e\u5edf\u5730\u5340\u6df1\u8655', c:'#86efac'},
        {v:'tikal_altar', t:'\u63d0\u5361\u723e \u5eab\u5eab\u723e\u574e\u796d\u58c7', c:'#f87171', needKey:'item_tikal_altar_key'},
        {v:'sunrise_castle', t:'\u65e5\u51fa\u4e4b\u570b\u57ce\u588e', c:'#fbbf24'},
        {v:'sunrise_east', t:'\u65e5\u51fa\u4e4b\u570b\u6771\u4e4b\u5730', c:'#f9a8d4'},
        {v:'sunrise_west', t:'\u65e5\u51fa\u4e4b\u570b\u897f\u4e4b\u5730', c:'#d6d3d1'},
        {v:'sunrise_north', t:'\u65e5\u51fa\u4e4b\u570b\u5317\u4e4b\u5730', c:'#93c5fd'}
    ],
    
    pirate_island: [
        {v:'town_pirate_village', t:'\u6d77\u8cca\u5cf6\u6751\u838a', c:'#38bdf8'},
        {v:'pirate_wild', t:'\u6d77\u8cca\u5cf6', c:'#38bdf8'},
        {v:'pirate_dungeon', t:'\u6d77\u8cca\u5cf6\u5730\u76e3', c:'#38bdf8'}
    ]
};





const MAP_REGIONS = [
    { key: 'silverknight', label: '\u9280\u9a0e\u58eb\u6751', maps: [
        {v:'town_silver_knight', t:'\u9280\u9a0e\u58eb\u6751\u838a'}, {v:'silver_knight', t:'\u9280\u9a0e\u58eb\u6751\u5468\u908a'}, {v:'training', t:'\u65b0\u5175\u4fee\u7df4\u5834'}
    ]},
    { key: 'fairyforest', label: '\u5996\u7cbe\u68ee\u6797', maps: [
        {v:'town_elf', t:'\u5996\u7cbe\u68ee\u6797\u6751\u838a'}, {v:'zone_01', t:'\u5996\u7cbe\u68ee\u6797\u5468\u908a'},
        {v:'zone_15', t:'\u7720\u9f8d\u6d1e\u7a741\u6a13'}, {v:'zone_16', t:'\u7720\u9f8d\u6d1e\u7a742\u6a13'}, {v:'zone_17', t:'\u7720\u9f8d\u6d1e\u7a743\u6a13'}
    ]},
    { key: 'talkingisland', label: '\u8aaa\u8a71\u4e4b\u5cf6', maps: [
        {v:'town_talking', t:'\u8aaa\u8a71\u4e4b\u5cf6\u6751\u838a'}, {v:'talking_island_port', t:'\u8aaa\u8a71\u4e4b\u5cf6\u6e2f\u53e3'}, {v:'talking_island', t:'\u8aaa\u8a71\u4e4b\u5cf6\u5468\u908a'},
        {v:'zone_13', t:'\u8aaa\u8a71\u4e4b\u5cf6\u5730\u76e31\u6a13'}, {v:'zone_14', t:'\u8aaa\u8a71\u4e4b\u5cf6\u5730\u76e32\u6a13'}
    ]},
    { key: 'burningwillow', label: '\u71c3\u67f3\u6751', maps: [
        {v:'town_gludio', t:'\u71c3\u67f3\u6751\u838a'}, {v:'elf_forest', t:'\u5996\u9b54\u68ee\u6797'},
        {v:'town_pirate_village', t:'\u6d77\u8cca\u5cf6\u6751\u838a'}, {v:'pirate_wild', t:'\u6d77\u8cca\u5cf6\u5468\u908a'}, {v:'pirate_dungeon', t:'\u6d77\u8cca\u5cf6\u5730\u76e3'},
        {v:'elf_grave', t:'\u7cbe\u9748\u5893\u7a74'}, {v:'hidden_cave', t:'\u5927\u6d1e\u7a74\u96b1\u9041\u8005\u6751\u838a\u5730\u5340'}
    ]},
    { key: 'gludin', label: '\u53e4\u9b6f\u4e01', maps: [
        {v:'town_gludin', t:'\u53e4\u9b6f\u4e01\u6751\u838a'}, {v:'gludio', t:'\u53e4\u9b6f\u4e01\u5468\u908a'},
        {v:'zone_06', t:'\u53e4\u9b6f\u4e01\u5730\u76e31\u6a13'}, {v:'zone_07', t:'\u53e4\u9b6f\u4e01\u5730\u76e32\u6a13'}, {v:'zone_08', t:'\u53e4\u9b6f\u4e01\u5730\u76e33\u6a13'}, {v:'zone_09', t:'\u53e4\u9b6f\u4e01\u5730\u76e34\u6a13'}, {v:'zone_10', t:'\u53e4\u9b6f\u4e01\u5730\u76e35\u6a13'}, {v:'zone_11', t:'\u53e4\u9b6f\u4e01\u5730\u76e36\u6a13'}, {v:'zone_12', t:'\u53e4\u9b6f\u4e01\u5730\u76e37\u6a13'}
    ]},
    { key: 'kent', label: '\u80af\u7279', castleCity: 'kent', castleAt: 0, maps: [
        {v:'kent', t:'\u80af\u7279\u5468\u908a'}
    ]},
    { key: 'windwood', label: '\u98a8\u6728', castleCity: 'windwood', castleAt: 0, maps: [
        {v:'windwood', t:'\u98a8\u6728\u5468\u908a'}, {v:'desert', t:'\u6c99\u6f20'},
        {v:'zone_22', t:'\u6c99\u6f20\u5730\u76e31\u6a13'}, {v:'zone_23', t:'\u6c99\u6f20\u5730\u76e32\u6a13'}, {v:'zone_24', t:'\u6c99\u6f20\u5730\u76e33\u6a13'}, {v:'zone_25', t:'\u6c99\u6f20\u5730\u76e34\u6a13'},
        {v:'zone_32', t:'\u879e\u87fb\u6d1e\u7a9f1\u6a13'}, {v:'zone_33', t:'\u879e\u87fb\u6d1e\u7a9f2\u6a13'}
    ]},
    { key: 'heine', label: '\u6d77\u97f3', castleCity: 'heine', castleAt: 1, maps: [
        {v:'town_heine', t:'\u6d77\u97f3\u57ce\u93ae'}, {v:'heine', t:'\u6d77\u97f3\u5468\u908a'}, {v:'mirror_forest', t:'\u93e1\u5b50\u68ee\u6797'},
        {v:'zone_34', t:'\u5730\u4e0b\u901a\u90531\u6a13'}, {v:'zone_35', t:'\u5730\u4e0b\u901a\u90532\u6a13'}, {v:'zone_36', t:'\u5730\u4e0b\u901a\u90533\u6a13'},
        {v:'eva_kingdom', t:'\u4f0a\u5a03\u738b\u570b'}, {v:'fafurion_lair', t:'\u6cd5\u5229\u6602\u6d1e\u7a74'}
    ]},
    { key: 'giran', label: '\u5947\u5ca9', maps: [
        {v:'town_giran', t:'\u5947\u5ca9\u57ce\u93ae'}, {v:'giran', t:'\u5947\u5ca9\u5468\u908a'},
        {v:'zone_18', t:'\u5947\u5ca9\u5730\u76e31\u6a13'}, {v:'zone_19', t:'\u5947\u5ca9\u5730\u76e32\u6a13'}, {v:'zone_20', t:'\u5947\u5ca9\u5730\u76e33\u6a13'}, {v:'zone_21', t:'\u5947\u5ca9\u5730\u76e34\u6a13'}
    ]},
    { key: 'dragonvalley', label: '\u9f8d\u4e4b\u8c37', maps: [
        {v:'dragon_valley', t:'\u9f8d\u4e4b\u8c37'},
        {v:'zone_26', t:'\u9f8d\u4e4b\u8c37\u5730\u76e31\u6a13'}, {v:'zone_27', t:'\u9f8d\u4e4b\u8c37\u5730\u76e32\u6a13'}, {v:'zone_28', t:'\u9f8d\u4e4b\u8c37\u5730\u76e33\u6a13'}, {v:'zone_29', t:'\u9f8d\u4e4b\u8c37\u5730\u76e34\u6a13'}, {v:'zone_30', t:'\u9f8d\u4e4b\u8c37\u5730\u76e35\u6a13'}, {v:'zone_31', t:'\u9f8d\u4e4b\u8c37\u5730\u76e36\u6a13'},
        {v:'antaras_lair', t:'\u5b89\u5854\u745e\u65af\u68f2\u606f\u5730'}, {v:'town_silent', t:'\u6c89\u9ed8\u6d1e\u7a74'}, {v:'silent_outer', t:'\u6c89\u9ed8\u6d1e\u7a74\u5468\u908a'}
    ]},
    { key: 'witon', label: '\u5a01\u9813', maps: [
        {v:'town_witon', t:'\u5a01\u9813\u6751\u838a'}, {v:'fire_dragon', t:'\u706b\u9f8d\u7a9f'}, {v:'valakas_lair', t:'\u5df4\u62c9\u5361\u65af\u5de2\u7a74'}, {v:'town_behemoth', t:'\u8c9d\u5e0c\u6469\u65af'}
    ]},
    { key: 'oren', label: '\u6b50\u745e', maps: [
        {v:'town_oren', t:'\u6b50\u745e\u6751\u838a'}, {v:'zone_02', t:'\u6b50\u745e\u5468\u908a'}, {v:'zone_03', t:'\u6b50\u745e\u96ea\u539f'}, {v:'zone_04', t:'\u827e\u723e\u6469\u6fc0\u6230\u5730'}, {v:'zone_05', t:'\u570b\u5883\u8981\u585e'},
        {v:'town_ivory_tower', t:'\u8c61\u7259\u5854\uff081~3\u6a13\uff09'}, {v:'zone_37', t:'\u8c61\u7259\u58544\u6a13'}, {v:'zone_38', t:'\u8c61\u7259\u58545\u6a13'}, {v:'zone_39', t:'\u8c61\u7259\u58546\u6a13'}, {v:'zone_40', t:'\u8c61\u7259\u58547\u6a13'}, {v:'zone_41', t:'\u8c61\u7259\u58548\u6a13'},
        {v:'crystal_cave1', t:'\u6c34\u6676\u6d1e\u7a741\u6a13'}, {v:'crystal_cave2', t:'\u6c34\u6676\u6d1e\u7a742\u6a13'}, {v:'crystal_cave3', t:'\u6c34\u6676\u6d1e\u7a743\u6a13'},
        {v:'shadow_temple', t:'\u6697\u5f71\u795e\u6bbf'}, {v:'town_hyperia', t:'\u5e0c\u57f9\u5229\u4e9e'}
    ]},
    { key: 'aden', label: '\u4e9e\u4e01', maps: [
        {v:'town_aden', t:'\u4e9e\u4e01\u57ce\u93ae'}, {v:'twilight_mt', t:'\u9ec3\u660f\u5c71\u8108'}, {v:'dream_island', t:'\u5922\u5e7b\u4e4b\u5cf6'}
    ]},
    { key: 'tower', label: '\u50b2\u6162\u4e4b\u5854', maps: [
        {v:'town_pride', t:'\u50b2\u6162\u4e4b\u58541\u6a13'}, {v:'pride_2_10', t:'\u50b2\u6162\u4e4b\u58542~10\u6a13'}, {v:'pride_11_20', t:'\u50b2\u6162\u4e4b\u585411~20\u6a13'}, {v:'pride_21_30', t:'\u50b2\u6162\u4e4b\u585421~30\u6a13'}, {v:'pride_31_40', t:'\u50b2\u6162\u4e4b\u585431~40\u6a13'}, {v:'pride_41_50', t:'\u50b2\u6162\u4e4b\u585441~50\u6a13'}, {v:'pride_51_60', t:'\u50b2\u6162\u4e4b\u585451~60\u6a13'}, {v:'pride_61_70', t:'\u50b2\u6162\u4e4b\u585461~70\u6a13'}, {v:'pride_71_80', t:'\u50b2\u6162\u4e4b\u585471~80\u6a13'}, {v:'pride_81_90', t:'\u50b2\u6162\u4e4b\u585481~90\u6a13'}, {v:'pride_91_100', t:'\u50b2\u6162\u4e4b\u585491~100\u6a13'}
    ]},
    { key: 'rastabad', label: '\u62c9\u65af\u5854\u5df4\u5fb7', maps: [
        {v:'rastabad_cave1', t:'\u62c9\u65af\u5854\u5df4\u5fb7\u5730\u4e0b\u6d1e\u7a741\u6a13'}, {v:'rastabad_cave2', t:'\u62c9\u65af\u5854\u5df4\u5fb7\u5730\u4e0b\u6d1e\u7a742\u6a13'}, {v:'rastabad_cave3', t:'\u62c9\u65af\u5854\u5df4\u5fb7\u5730\u4e0b\u6d1e\u7a743\u6a13'},
        {v:'rastabad_gate', t:'\u62c9\u65af\u5854\u5df4\u5fb7\u6b63\u9580'}, {v:'giant_tomb', t:'\u53e4\u4ee3\u5de8\u4eba\u4e4b\u5893'},
        {v:'demon_temple', t:'\u9b54\u65cf\u795e\u6bbf'}, {v:'town_flame_audience', t:'\u708e\u9b54\u8b01\u898b\u6240'},
        {v:'rastabad_beast', t:'\u9b54\u7378\u8a13\u7df4\u5834'}, {v:'dark_magic_lab', t:'\u9ed1\u9b54\u6cd5\u7814\u7a76\u5ba4'}, {v:'necro_training', t:'\u51a5\u6cd5\u8ecd\u8a13\u7df4\u5834'}, {v:'elder_room', t:'\u683c\u862d\u80af\u795e\u6bbf\uff0e\u9577\u8001\u4e4b\u5ba4'},
        {v:'town_elder_council', t:'\u9577\u8001\u6703\u8b70\u5ef3'},   
        {v:'king_baranka_room', t:'\u9b54\u7378\u541b\u738b\u4e4b\u5ba4'}, {v:'law_king_room', t:'\u6cd5\u4ee4\u541b\u738b\u4e4b\u5ba4'}, {v:'necro_king_room', t:'\u51a5\u6cd5\u541b\u738b\u4e4b\u5ba4'}, {v:'assassin_king_room', t:'\u6697\u6bba\u541b\u738b\u4e4b\u5ba4'}
    ]},
    { key: 'rift', label: '\u6642\u7a7a\u88c2\u75d5', maps: [
        {v:'town_rift', t:'\u6642\u7a7a\u88c2\u75d5\u5165\u53e3'}, {v:'thebes_desert', t:'\u5e95\u6bd4\u65af \u6c99\u6f20'}, {v:'thebes_pyramid', t:'\u5e95\u6bd4\u65af \u91d1\u5b57\u5854\u5167\u90e8'}, {v:'thebes_temple', t:'\u5e95\u6bd4\u65af \u6b50\u897f\u91cc\u65af\u796d\u58c7'},
        {v:'tikal_area', t:'\u63d0\u5361\u723e\u795e\u5edf\u5730\u5340'}, {v:'tikal_deep', t:'\u63d0\u5361\u723e\u795e\u5edf\u5730\u5340\u6df1\u8655'}, {v:'tikal_altar', t:'\u63d0\u5361\u723e \u5eab\u5eab\u723e\u574e\u796d\u58c7'},
        {v:'sunrise_castle', t:'\u65e5\u51fa\u4e4b\u570b\u57ce\u588e'}, {v:'sunrise_east', t:'\u65e5\u51fa\u4e4b\u570b\u6771\u4e4b\u5730'}, {v:'sunrise_west', t:'\u65e5\u51fa\u4e4b\u570b\u897f\u4e4b\u5730'}, {v:'sunrise_north', t:'\u65e5\u51fa\u4e4b\u570b\u5317\u4e4b\u5730'}
    ]},
    { key: 'sherine', label: '\u5e2d\u7433\u795e\u6bbf', maps: [
        {v:'town_sherine', t:'\u5e2d\u7433\u795e\u6bbf'}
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
    kent:     { key:'kent',     name:'\u80af\u7279\u57ce', outer:'kent_outer', outerName:'\u80af\u7279\u5916\u9580\u5340', inner:'kent_inner', innerName:'\u80af\u7279\u5167\u57ce', castle:'town_kent_castle',     castleName:'\u80af\u7279\u57ce', gate:'\u80af\u7279\u57ce\u9580', tower:'\u80af\u7279\u5b88\u8b77\u5854' },
    windwood: { key:'windwood', name:'\u98a8\u6728\u57ce', outer:'ww_outer',   outerName:'\u98a8\u6728\u5916\u9580\u5340', inner:'ww_inner',   innerName:'\u98a8\u6728\u5167\u57ce', castle:'town_windwood_castle', castleName:'\u98a8\u6728\u57ce', gate:'\u98a8\u6728\u57ce\u9580', tower:'\u98a8\u6728\u5b88\u8b77\u5854' },
    heine:    { key:'heine',    name:'\u6d77\u97f3\u57ce', outer:'heine_outer', outerName:'\u6d77\u97f3\u5916\u9580\u5340', inner:'heine_inner', innerName:'\u6d77\u97f3\u5167\u57ce', castle:'town_heine_castle', castleName:'\u6d77\u97f3\u57ce', gate:'\u6d77\u97f3\u57ce\u9580', tower:'\u6d77\u97f3\u5b88\u8b77\u5854' }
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
    if (c.key === 'windwood') return [{v:'town_windwood_castle', t:'\u98a8\u6728\u57ce'}, {v:'windwood_dungeon', t:'\u98a8\u6728\u5730\u76e3', c:'#34d399'}];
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
    return [{v:c.outer, t:c.outerName}, {v:c.inner, t:c.innerName + '\uff08\u9700\u5148\u653b\u7834\u57ce\u9580\uff09', disabled:true, c:'#64748b'}];
}
function rebuildMapCategoryOptions() {
    let catSel = document.getElementById('map-category'); if (!catSel) return;
    let opts = [];
    if (player.siege && player.siege.active) opts.push(['siege','\u653b\u57ce']);   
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

const SANCTUARY_MAP_NAMES = { dark_elf_sanctuary: '\u9ed1\u6697\u5996\u7cbe\u8056\u5730', cursed_dark_elf_sanctuary: '\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u8056\u5730', collapsed_elder_council_hall: '\u5d29\u58de\u7684\u9577\u8001\u6703\u8b70\u5ef3' };

function updatePrideFloorIndicator() {
    let ind = document.getElementById('pride-floor-indicator');
    let sel = document.getElementById('map-select');
    let cat = document.getElementById('map-category');
    if (!ind) return;
    let cur = mapState.current;
    if (state.prideClimb && typeof cur === 'string' && cur.indexOf('pride_f') === 0) {
        let n = state.prideFloor || parseInt((cur.match(/pride_f(\d+)/) || [])[1]) || 2;
        ind.textContent = '\u50b2\u6162\u4e4b\u5854 ' + n + ' \u6a13';
        ind.classList.remove('hidden');
        if (sel) sel.classList.add('hidden');
        if (cat) cat.classList.remove('hidden');   
    } else if (state.oblivion && (cur === 'oblivion_travel' || cur === 'oblivion_island')) {
        ind.textContent = (cur === 'oblivion_island') ? '\u907a\u5fd8\u4e4b\u5cf6' : '\u907a\u5fd8\u4e4b\u5cf6\u9014\u4e2d';
        ind.classList.remove('hidden');
        if (sel) sel.classList.add('hidden');
        if (cat) cat.classList.add('hidden');   
    } else if (state.riftRun && cur === 'rift_battle') {
        let _se = Math.floor((Date.now() - (state.riftStartMs || Date.now())) / 1000);
        ind.textContent = '\ud83c\udf00 \u6642\u7a7a\u88c2\u75d5 ' + fmtPrideTime(_se * 1000);
        ind.classList.remove('hidden');
        if (sel) sel.classList.add('hidden');
        if (cat) cat.classList.add('hidden');   
    } else if (isHiddenArea(cur)) {
        ind.textContent = '\ud83c\udfdb\ufe0f ' + HIDDEN_AREA_NAMES[cur];   
        ind.classList.remove('hidden');
        if (sel) sel.classList.add('hidden');
        if (cat) cat.classList.add('hidden');
    } else if (state.antharas && typeof ANTHARAS_AREA_NAMES !== 'undefined' && ANTHARAS_AREA_NAMES[cur]) {
        ind.textContent = '\ud83d\udc09 ' + ANTHARAS_AREA_NAMES[cur];   
        ind.classList.remove('hidden');
        if (sel) sel.classList.add('hidden');
        if (cat) cat.classList.add('hidden');
    } else if (cur === 'arena_pvp') {
        ind.textContent = '\u2694\ufe0f \u6c7a\u9b25\u7af6\u6280\u5834';   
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
    if(toCastle===true&&(!SIEGE_CITY[castle]||!ownsCastle(castle))){logSys('\u76ee\u524d\u6c92\u6709\u53ef\u8fd4\u56de\u7684\u8840\u76df\u57ce\u5821\u3002');return;}
    if (state.riftRun && mapState.current === 'rift_battle') { logSys('<span class="text-violet-300">\u626d\u66f2\u7684\u6642\u7a7a\u7dca\u7dca\u7e8f\u7e5e\u8457\u4f60\uff0c\u7121\u6cd5\u56de\u6751\u2014\u2014\u552f\u6709\u6230\u6b7b\u65b9\u80fd\u96e2\u958b\u6642\u7a7a\u88c2\u75d5\u3002</span>'); return; }   
    
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        logSys('\u4f60\u76ee\u524d\u7121\u6cd5\u884c\u52d5\uff08\u77f3\u5316\uff0f\u9ebb\u75fa\uff0f\u51b0\u51cd\uff0f\u6688\u7729\uff09\uff0c\u7121\u6cd5\u56de\u6751\u3002');
        return;
    }
    let _wasKingRoom = !!KING_ROOMS[mapState.current];   
    let _kingRegion = _wasKingRoom && typeof mapRegionOf === 'function' ? mapRegionOf(mapState.current) : null;   
    if (state.oblivion) { state.oblivion = null; state._oblivionAdvance = false; }   
    if (state.antharas) { state.antharas = 0; state._antAdvance = false; logSys('\u4f60\u96e2\u958b\u4e86\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\uff08\u6311\u6230\u5931\u6557\u4e0d\u6d88\u8017\u6bcf\u65e5\u6b21\u6578\uff0c\u96a8\u6642\u53ef\u518d\u6b21\u6311\u6230\uff09\u3002'); }   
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
        logSys('\u4f60\u76ee\u524d\u7121\u6cd5\u884c\u52d5\uff08\u77f3\u5316\uff0f\u9ebb\u75fa\uff0f\u51b0\u51cd\uff0f\u6688\u7729\uff09\uff0c\u7121\u6cd5\u51fa\u767c\u3002');
        return;
    }
    if (isHiddenArea(player.lastBattleMap)) { enterHiddenArea(player.lastBattleMap); return; }   
    let tgt = player.lastBattleMap;
    if (tgt === 'rift_battle') { logSys('<span class="text-violet-300">\u626d\u66f2\u7684\u6642\u7a7a\u5df2\u7d93\u5d29\u584c\u6d88\u5931\uff0c\u6c92\u6709\u53ef\u4ee5\u51fa\u767c\u7684\u5730\u5716\u3002</span>'); return; }   
    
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
        logSys('<span class="text-slate-400">\u6c92\u6709\u53ef\u51fa\u767c\u5730\u5716\uff0c\u8acb\u81f3\u6d77\u97f3\u627e\u4f9d\u65af\u5df4\u642d\u8239\u524d\u5f80\u907a\u5fd8\u4e4b\u5cf6\u3002</span>');
        return;
    }
    if (!tgt || (!DB.maps[tgt] && !KING_ROOMS[tgt])) { logSys('<span class="text-slate-400">\u5c1a\u7121\u4e0a\u4e00\u5f35\u6230\u9b25\u5730\u5716\uff0c\u8acb\u5f9e\u5730\u5716\u9078\u55ae\u9078\u64c7\u524d\u5f80\u3002</span>'); return; }
    if (KING_ROOMS[tgt]) {   
        let _kk = KING_ROOMS[tgt].key || 'item_king_key';
        if (!player.inv.some(i => i.id === _kk && (i.cnt || 1) >= 1)) {
            logSys(`<span class="text-red-400">\u9470\u5319\u4e0d\u8db3\uff0c\u7121\u6cd5\u9032\u5165${KING_ROOMS[tgt].name || '\u8ecd\u738b\u4e4b\u5ba4'}\u3002</span>`);
            return;
        }
    }
    setMapSelectors(tgt);
    if (document.getElementById('map-select').value !== tgt) {   
        syncMapSelectors();
        logSys('<span class="text-slate-400">\u4e0a\u4e00\u5f35\u6230\u9b25\u5730\u5716\u76ee\u524d\u7121\u6cd5\u524d\u5f80\u3002</span>');
        return;
    }
    changeMap();   
}


function openSiegeSelect(faction, targetEl) {
    let s = player.siege || {};
    let clan = (typeof clanGetModeInfo === 'function') ? clanGetModeInfo(player) : null;
    if (!clan) { alert('\u4f60\u5c1a\u672a\u52a0\u5165\u8840\u76df\uff0c\u7121\u6cd5\u5ba3\u5e03\u653b\u57ce\u6230\u3002'); return; }
    if (typeof clanCanSiege === 'function' && !clanCanSiege(player)) { alert('\u6b64\u6a21\u5f0f\u6c92\u6709\u5275\u7acb\u8840\u76df\u7684\u738b\u65cf\uff0c\u7121\u6cd5\u653b\u57ce\u3002'); return; }
    if (s.active) { alert('\u653b\u57ce\u6230\u6b63\u5728\u9032\u884c\u4e2d\uff01'); return; }
    faction = clan.faction;
    let held = rememberCastleOwnerCity(clan.castle);
    let choice = (city, label, style) => {
        let defender = typeof npcClanCastleDefender === 'function' ? npcClanCastleDefender(city, player) : null;
        let defenderText = defender ? `<span class="block text-xs font-normal mt-1">\u5b88\u57ce\u8840\u76df\uff1a${typeof clanEsc === 'function' ? clanEsc(defender.name) : defender.name}</span>` : '';
        return held === city
            ? `<button class="btn flex-1 py-4 text-lg font-bold bg-slate-700 border-slate-500 text-slate-400 opacity-60 cursor-not-allowed" disabled>${label}<span class="block text-xs font-normal mt-1">\u76ee\u524d\u6301\u6709</span></button>`
            : `<button class="btn flex-1 py-4 text-lg font-bold ${style}" onclick="startSiege('${faction}','${city}')">${label}${defenderText}</button>`;
    };
    let el = targetEl || document.getElementById('interaction-content'); if (!el) return;
    el.innerHTML = `
        <div class="flex flex-col gap-4 p-2 items-center text-center">
            <div class="text-amber-200 font-bold text-lg">\u2694 \u5ba3\u5e03\u653b\u57ce\u6230</div>
            <div class="bg-slate-800/70 border border-red-700/60 rounded p-3 text-sm text-slate-300 leading-relaxed">
                \u9650\u6642 30 \u5206\u9418\u3002<br>
                \u653b\u57ce\u6230<span class="text-emerald-300 font-bold">\u4e0d\u8a2d\u51b7\u537b</span>\uff0c\u4e0d\u8ad6\u52dd\u8ca0\u7686\u53ef\u96a8\u6642\u518d\u6b21\u5ba3\u6230\u3002
            </div>
            <div class="text-slate-300 text-sm">\u9078\u64c7\u8981\u653b\u6253\u7684\u57ce\u6c60\uff1a</div>
            <div class="flex gap-3 w-full">
                ${choice('kent', '\ud83c\udff0 \u80af\u7279\u57ce', 'bg-red-900 hover:bg-red-800 border-red-500')}
                ${choice('windwood', '\ud83c\udf32 \u98a8\u6728\u57ce', 'bg-emerald-900 hover:bg-emerald-800 border-emerald-500')}
            </div>
            <div class="flex w-full">${choice('heine', '\ud83c\udf0a \u6d77\u97f3\u57ce', 'bg-sky-900 hover:bg-sky-800 border-sky-400 text-sky-100')}</div>
        </div>`;
}
function startSiege(faction, city) {
    city = SIEGE_CITY[city] ? city : 'kent';
    let cfg = SIEGE_CITY[city];
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(cfg.outer)) return;
    let s = player.siege || (player.siege = { active:false, city:'kent', gateKilled:false, towerKilled:false, endTime:0, kills:0, result:null, cooldownUntil:0, accCdUntil:0 });
    let clan = (typeof clanGetModeInfo === 'function') ? clanGetModeInfo(player) : null;
    if (!clan) { alert('\u4f60\u5c1a\u672a\u52a0\u5165\u8840\u76df\uff0c\u7121\u6cd5\u5ba3\u5e03\u653b\u57ce\u6230\u3002'); return; }
    if (typeof clanCanSiege === 'function' && !clanCanSiege(player)) { alert('\u6b64\u6a21\u5f0f\u6c92\u6709\u5275\u7acb\u8840\u76df\u7684\u738b\u65cf\uff0c\u7121\u6cd5\u653b\u57ce\u3002'); return; }
    if (s.active) { alert('\u653b\u57ce\u6230\u6b63\u5728\u9032\u884c\u4e2d\uff01'); return; }
    let held = rememberCastleOwnerCity(clan.castle);
    
    if (held === city) { alert(`\u4f60\u7684\u8840\u76df\u76ee\u524d\u5df2\u6301\u6709${cfg.name}\u3002`); return; }
    if (!confirm(`\u78ba\u5b9a\u8981\u5c0d\u3010${cfg.name}\u3011\u5ba3\u6230\u55ce\uff1f\u9650\u6642 30 \u5206\u9418\u3002`)) return;
    if (typeof castleGuardsOnSiegeDeclared === 'function') castleGuardsOnSiegeDeclared();   
    let accCdUntil = Number(s.accCdUntil) || 0;
    let _defender = typeof npcClanCastleDefender === 'function' ? npcClanCastleDefender(city, player) : null;
    player.siege = { active:true, city:city, gateKilled:false, towerKilled:false, endTime: Date.now() + 30*60*1000, kills:0, result:null, cooldownUntil:0, accCdUntil:accCdUntil, npcDefenderClanId:_defender ? _defender.id : null };
    let _defenderMsg = _defender ? `\u5b88\u57ce\u65b9\u70ba NPC \u8840\u76df\u3010${typeof clanEsc === 'function' ? clanEsc(_defender.name) : _defender.name}\u3011\uff0c\u6575\u8ecd\u91cd\u751f\u901f\u5ea6\u52a0\u500d\u3002` : '';
    logSys(`\u2694 <span class="text-red-300 font-bold">\u653b\u57ce\u6230\u958b\u59cb\uff01</span>\u9650\u6642 30 \u5206\u9418\u3002${_defenderMsg}\u653b\u7834\u3010${cfg.gate}\u3011\u5f8c\u9032\u653b\u3010${cfg.innerName}\u3011\uff0c\u65bc\u6642\u9650\u5167\u64ca\u6bba\u3010${cfg.tower}\u3011\u5373\u53ef\u7372\u52dd\uff01`);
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
            let replaced = setResult.previous && setResult.previous !== _cfg.key && SIEGE_CITY[setResult.previous] ? `\uff0c\u539f\u6709\u7684${SIEGE_CITY[setResult.previous].castleName}\u5df2\u653e\u68c4` : '';
            logSys(`\ud83c\udfc6\ud83c\udff0 <span class="text-yellow-300 font-bold">\u653b\u57ce\u7372\u52dd\uff01</span>\u8840\u76df\u5df2\u6c38\u4e45\u4f54\u9818${_cfg.castleName}${replaced}\u3002\u540c\u6a21\u5f0f\u6240\u6709\u89d2\u8272\u53ef\u4f7f\u7528\u57ce\u5821\u3001\u5168\u5546\u5e97 8 \u6298\uff0c\u56de\u6751\u6309\u9215\u6539\u70ba\u56de\u57ce\u3002`);
        } else {
            rememberCastleOwnerCity(typeof clanGetCastleCity === 'function' ? clanGetCastleCity(player) : null);
            logSys('<span class="text-red-400 font-bold">\u653b\u57ce\u7372\u52dd\uff0c\u4f46\u57ce\u5821\u5171\u7528\u8cc7\u6599\u5beb\u5165\u5931\u6557\u3002</span>\u653b\u57ce\u5df2\u7121\u51b7\u537b\uff0c\u53ef\u7acb\u5373\u518d\u6b21\u5ba3\u6230\u91cd\u8a66\u4f54\u9818\u3002');
        }
    } else {
        rememberCastleOwnerCity(typeof clanGetCastleCity === 'function' ? clanGetCastleCity(player) : null);
        if (typeof npcClanOnSiegeResult === 'function') npcClanOnSiegeResult(_cfg.key, 'lose', _npcDefenderClanId);
        logSys(`\ud83c\udff0 <span class="text-slate-300 font-bold">\u653b\u57ce\u5931\u6557\u2026</span>\u6642\u9593\u5230\uff0c\u672a\u80fd\u653b\u4e0b${_cfg.tower}\u3002`);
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
        logSys('<span class="text-amber-300 font-bold">\u8840\u76df\u76ee\u524d\u672a\u6301\u6709\u98a8\u6728\u57ce\uff0c\u57ce\u5821\u72e9\u7375\u5340\u4e0d\u518d\u958b\u653e\uff0c\u4f60\u88ab\u9001\u56de\u6751\u838a\u3002</span>');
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
        timer.textContent = `\u2694 \u653b\u57ce\u5269\u9918 ${mm}:${String(ss).padStart(2, '0')}`;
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
        logSys(`\ud83c\udff0 <span class="text-yellow-300 font-bold">${c.gate}\u5df2\u88ab\u653b\u7834\uff01</span>${c.innerName}\u5df2\u958b\u555f\uff0c${c.outerName}\u95dc\u9589\u3002`);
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
    return `${h} \u5c0f\u6642 ${m} \u5206`;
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
    { v: 'oblivion_travel', t: '\u907a\u5fd8\u4e4b\u5cf6\u9014\u4e2d' }, { v: 'oblivion_island', t: '\u907a\u5fd8\u4e4b\u5cf6' },
    { v: 'windwood_dungeon', t: '\u98a8\u6728\u5730\u76e3' }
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
        if(DB.maps[_pv] && typeof prideHasTalisman === 'function' && prideHasTalisman(N, ['dom'])) out.push({ v: _pv, t: '\u50b2\u6162\u4e4b\u5854' + N + '~' + (N + 9) + '\u6a13' });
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
            <div class="text-slate-300 text-sm leading-relaxed">\u5967\u8c9d\u52d2\uff1a\u6211\u6b63\u5728\u70ba\u4f60\u8ffd\u8e64\u7375\u7269\u3002</div>
            <div class="bg-slate-800/60 border border-slate-600 rounded p-3 text-sm text-slate-200 leading-relaxed">
                \u8ffd\u8e64\u76ee\u6a19\uff1a<span class="text-amber-300 font-bold">${mobName}</span><br>
                \u8ffd\u8e64\u5730\u5340\uff1a<span class="text-sky-300">${mapName}</span><br>
                \u5269\u9918\u6642\u9593\uff1a<span class="text-green-400 font-bold">${h} \u6642 ${m} \u5206</span><br>
                <span class="text-xs text-slate-400">\u524d\u5f80\u8a72\u5730\u5340\u6642\uff0c\u6bcf\u6b21\u51fa\u602a\u6709 50% \u6a5f\u7387\u70ba\u8ffd\u8e64\u76ee\u6a19\u3002</span>
            </div>
            <button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-4 font-bold" onclick="obelCancelTracking()">\u53d6\u6d88\u8ffd\u8e64\uff08\u5269 ${h} \u6642 ${m} \u5206\uff09</button>
        </div>`;
        return;
    }
    let maps = obelMapList().filter(x => (DB.maps[x.v] || []).some(id => DB.mobs[id] && !DB.mobs[id].boss));   
    let mapOpts = '<option value="">\u2014 \u9078\u64c7\u5730\u5340 \u2014</option>' + maps.map(x => `<option value="${x.v}" ${_obelSel.map === x.v ? 'selected' : ''}>${x.t}</option>`).join('');
    let mobHtml = '';
    if(_obelSel.map && DB.maps[_obelSel.map]) {
        mobHtml = DB.maps[_obelSel.map].map(id => {
            let mb = DB.mobs[id]; if(!mb) return '';
            if(mb.boss) {
                return `<label class="flex items-center gap-2 py-1 px-2 rounded opacity-50 cursor-not-allowed"><input type="checkbox" disabled> <span class="${getMobColor(mb.lv)}">${mb.n}</span> <span class="text-xs text-slate-500">Lv${mb.lv}</span> <span class="text-xs text-red-400">\uff08\u982d\u76ee\u7121\u6cd5\u8ffd\u8e64\uff09</span></label>`;
            }
            let checked = _obelSel.mob === id;
            return `<label class="flex items-center gap-2 cursor-pointer py-1 px-2 rounded ${checked ? 'bg-sky-900/50' : ''}"><input type="checkbox" ${checked ? 'checked' : ''} onclick="onObelMobToggle('${id}')"> <span class="${getMobColor(mb.lv)}">${mb.n}</span> <span class="text-xs text-slate-500">Lv${mb.lv}</span></label>`;
        }).join('');
    }
    let canStart = !!_obelSel.mob;
    div.innerHTML = `
        <div class="flex flex-col gap-3 p-1">
            <div class="text-slate-300 text-sm leading-relaxed">\u5967\u8c9d\u52d2\uff1a\u4f60\u60f3\u641c\u7d22\u54ea\u4e00\u982d\u9b54\u7269\uff1f\u82b1\u8cbb 100,000 \u91d1\u5e63\u5c31\u80fd\u5e6b\u4f60\u8ffd\u8e64\u3002</div>
            <select class="w-full bg-slate-900 border border-slate-600 text-white px-2 py-2 rounded text-sm" onchange="onObelMapChange(this.value)">${mapOpts}</select>
            ${_obelSel.map ? `<div class="bg-slate-800/40 border border-slate-700 rounded p-2 max-h-60 overflow-y-auto flex flex-col gap-0.5">${mobHtml || '<span class="text-slate-500 text-sm">\u6b64\u5730\u5340\u7121\u53ef\u8ffd\u8e64\u7684\u602a\u7269</span>'}</div>` : ''}
            <button class="btn ${canStart ? 'bg-red-700 hover:bg-red-600 border-red-500' : 'bg-slate-600 border-slate-500 opacity-60 cursor-not-allowed'} py-2 px-4 font-bold" ${canStart ? '' : 'disabled'} onclick="obelStartTracking()">\u958b\u59cb\u8ffd\u8e64\uff08\u6d88\u8017 100,000 \u91d1\u5e63\uff09</button>
        </div>`;
}
function onObelMapChange(v) { _obelSel.map = v; _obelSel.mob = ''; let el = document.getElementById('interaction-content'); if(el) renderObelNPC(el); }
function onObelMobToggle(id) { if(DB.mobs[id] && DB.mobs[id].boss) return; _obelSel.mob = (_obelSel.mob === id) ? '' : id; let el = document.getElementById('interaction-content'); if(el) renderObelNPC(el); }
function obelStartTracking() {
    if(!_obelSel.mob || !_obelSel.map) return;
    const TRACKING_GOLD_COST = 100000;
    if ((player.gold || 0) < TRACKING_GOLD_COST) { alert(`\u91d1\u5e63\u4e0d\u8db3\uff0c\u8ffd\u8e64\u9700\u8981 ${TRACKING_GOLD_COST.toLocaleString()} \u91d1\u5e63\u3002`); return; }
    player.gold -= TRACKING_GOLD_COST;
    player.tracking = { map: _obelSel.map, mob: _obelSel.mob, until: Date.now() + 8 * 3600 * 1000 };
    _obelSel = { map: '', mob: '' };
    renderTabs(); saveGame();
    logSys(`\u82b1\u8cbb ${TRACKING_GOLD_COST.toLocaleString()} \u91d1\u5e63\uff0c\u5967\u8c9d\u52d2\u958b\u59cb\u8ffd\u8e64 <span class="text-amber-300 font-bold">${(DB.mobs[player.tracking.mob] || {}).n}</span>\uff0c\u6301\u7e8c 8 \u5c0f\u6642\u3002`);
    let el = document.getElementById('interaction-content'); if(el) renderObelNPC(el);
    updateUI();
}
function obelCancelTracking() {
    if(!confirm('\u78ba\u5b9a\u8981\u53d6\u6d88\u8ffd\u8e64\u55ce\uff1f\uff08\u5df2\u652f\u4ed8\u7684\u91d1\u5e63\u4e0d\u6703\u9000\u9084\uff09')) return;
    player.tracking = null;
    saveGame();
    logSys('\u5df2\u53d6\u6d88\u8ffd\u8e64\u3002');
    let el = document.getElementById('interaction-content'); if(el) renderObelNPC(el);
}
function renderIsmaelExchange(el) {
    let sw = invCountId('scroll_weapon'), sa = invCountId('scroll_armor');   
    let swc = invCountId('scroll_weapon_c'), sac = invCountId('scroll_armor_c');
    let accOk = ismaelAccAvailable();
    let accTxt = accOk ? '' : `\uff08\u8cfc\u8cb7\u51b7\u537b\u5c1a\u9918 ${ismaelAccCooldownText()}\uff09`;
    el.innerHTML = `
        <div class="flex flex-col gap-3 p-1">
            <div class="text-slate-300 text-sm leading-relaxed">\u4f0a\u8cfd\u99ac\u5229\uff1a\u9700\u8981\u7a00\u6709\u7684\u5377\u8ef8\u55ce\uff1f\u6211\u9019\u88e1\u80fd\u4ea4\u63db\uff08\u80cc\u5305\u8207\u5009\u5eab\u7684\u5377\u8ef8\u7686\u53ef\u4f7f\u7528\uff09\u3002</div>
            ${(typeof trialQtyBar === 'function') ? trialQtyBar() : ''}
            <div class="text-xs text-slate-400 -mt-2">\ud83c\udd95 \u514c\u63db\u6578\u91cf\u5171\u7528\u4e0a\u65b9\u6578\u91cf\u5217\uff0c\u4e26\u81ea\u52d5\u4ee5\u300c\u53ef\u8ca0\u64d4\u4e0a\u9650\u300d\u70ba\u6e96\uff08\u98fe\u54c1\u5377\u8ef8\u8cfc\u8cb7\u9664\u5916\uff09\u3002</div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">100 \u5f35 <span class="text-sky-300">\u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8</span> \u2192 1 \u5f35 <span class="text-amber-300 font-bold">\u795d\u798f\u7684 \u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8</span><br><span class="text-xs text-slate-400">\u6301\u6709\uff1a${sw} \u5f35\uff08\u7121\u6b21\u6578\u9650\u5236\uff09</span></div>
                <button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-4 font-bold shrink-0" onclick="ismaelExchange('weapon')">\u514c\u63db</button>
            </div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">100 \u5f35 <span class="text-sky-300">\u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8</span> \u2192 1 \u5f35 <span class="text-amber-300 font-bold">\u795d\u798f\u7684 \u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8</span><br><span class="text-xs text-slate-400">\u6301\u6709\uff1a${sa} \u5f35\uff08\u7121\u6b21\u6578\u9650\u5236\uff09</span></div>
                <button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-4 font-bold shrink-0" onclick="ismaelExchange('armor')">\u514c\u63db</button>
            </div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">100 \u5f35 <span class="text-sky-300">\u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8</span> \u2192 1 \u5f35 <span class="c-cursed">\u8a5b\u5492\u7684 \u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8</span><br><span class="text-xs text-slate-400">\u6301\u6709\uff1a${sw} \u5f35\uff08\u7121\u6b21\u6578\u9650\u5236\uff09</span></div>
                <button class="btn bg-purple-800 hover:bg-purple-700 border-purple-500 py-2 px-4 font-bold shrink-0" onclick="ismaelMakeCursed('weapon')">\u514c\u63db</button>
            </div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">100 \u5f35 <span class="text-sky-300">\u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8</span> \u2192 1 \u5f35 <span class="c-cursed">\u8a5b\u5492\u7684 \u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8</span><br><span class="text-xs text-slate-400">\u6301\u6709\uff1a${sa} \u5f35\uff08\u7121\u6b21\u6578\u9650\u5236\uff09</span></div>
                <button class="btn bg-purple-800 hover:bg-purple-700 border-purple-500 py-2 px-4 font-bold shrink-0" onclick="ismaelMakeCursed('armor')">\u514c\u63db</button>
            </div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">3 \u5f35 <span class="c-cursed">\u8a5b\u5492\u7684 \u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8</span> \u2192 1 \u5f35 <span class="text-amber-300 font-bold">\u795d\u798f\u7684 \u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8</span><br><span class="text-xs text-slate-400">\u6301\u6709\uff1a${swc} \u5f35\uff08\u7121\u6b21\u6578\u9650\u5236\uff09</span></div>
                <button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-4 font-bold shrink-0" onclick="ismaelCursedExchange('weapon')">\u514c\u63db</button>
            </div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">3 \u5f35 <span class="c-cursed">\u8a5b\u5492\u7684 \u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8</span> \u2192 1 \u5f35 <span class="text-amber-300 font-bold">\u795d\u798f\u7684 \u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8</span><br><span class="text-xs text-slate-400">\u6301\u6709\uff1a${sac} \u5f35\uff08\u7121\u6b21\u6578\u9650\u5236\uff09</span></div>
                <button class="btn bg-blue-700 hover:bg-blue-600 border-blue-500 py-2 px-4 font-bold shrink-0" onclick="ismaelCursedExchange('armor')">\u514c\u63db</button>
            </div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">1,000,000 \u91d1\u5e63 \u2192 1 \u5f35 <span class="text-sky-300 font-bold">\u5c0d\u98fe\u54c1\u65bd\u6cd5\u7684\u5377\u8ef8</span><br><span class="text-xs text-slate-400">\u8cfc\u8cb7\u5f8c 24 \u5c0f\u6642\u53ef\u518d\u6b21\u8cfc\u8cb7 ${accTxt}</span></div>
                <button class="btn ${!accOk ? 'bg-slate-600 border-slate-500 opacity-60 cursor-not-allowed' : 'bg-yellow-700 hover:bg-yellow-600 border-yellow-500'} py-2 px-4 font-bold shrink-0" ${!accOk ? 'disabled' : ''} onclick="ismaelBuyAcc()">\u8cfc\u8cb7</button>
            </div>
        </div>`;
}
function ismaelExchange(kind) {   
    let id = kind === 'weapon' ? 'scroll_weapon' : 'scroll_armor';
    let outId = kind === 'weapon' ? 'scroll_weapon_b' : 'scroll_armor_b';
    let nm = kind === 'weapon' ? '\u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8' : '\u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8';
    let have = invCountId(id), maxAff = Math.floor(have / 100);
    if (maxAff < 1) { alert(`${nm} \u4e0d\u8db3 100 \u5f35\uff08\u80cc\u5305\uff0b\u5009\u5eab\u5171 ${have} \u5f35\uff09\u3002`); return; }
    let n = Math.min((typeof trialQtyVal === 'function') ? trialQtyVal() : 1, maxAff);
    consumeMaterialById(id, 100 * n);   
    gainItem(outId, n, true, true);
    renderTabs();
    logSys(`\u4ee5 ${100 * n} \u5f35 ${nm} \u514c\u63db\u4e86 ${n} \u5f35 <span class="text-amber-300 font-bold">\u795d\u798f\u7684 ${nm}</span>\u3002`);
    updateUI(); saveGame();
    let el = document.getElementById('interaction-content'); if (el) renderIsmaelExchange(el);
}

function ismaelMakeCursed(kind) {
    let id = kind === 'weapon' ? 'scroll_weapon' : 'scroll_armor';
    let outId = kind === 'weapon' ? 'scroll_weapon_c' : 'scroll_armor_c';
    let nm = kind === 'weapon' ? '\u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8' : '\u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8';
    let have = invCountId(id), maxAff = Math.floor(have / 100);
    if (maxAff < 1) { alert(`${nm} \u4e0d\u8db3 100 \u5f35\uff08\u80cc\u5305\uff0b\u5009\u5eab\u5171 ${have} \u5f35\uff09\u3002`); return; }
    let n = Math.min((typeof trialQtyVal === 'function') ? trialQtyVal() : 1, maxAff);
    consumeMaterialById(id, 100 * n);   
    gainItem(outId, n, true, true);
    renderTabs();
    logSys(`\u4ee5 ${100 * n} \u5f35 ${nm} \u514c\u63db\u4e86 ${n} \u5f35 <span class="c-cursed">\u8a5b\u5492\u7684 ${nm}</span>\u3002`);
    updateUI(); saveGame();
    let el = document.getElementById('interaction-content'); if (el) renderIsmaelExchange(el);
}

function ismaelCursedExchange(kind) {
    let id = kind === 'weapon' ? 'scroll_weapon_c' : 'scroll_armor_c';
    let outId = kind === 'weapon' ? 'scroll_weapon_b' : 'scroll_armor_b';
    let nm = kind === 'weapon' ? '\u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8' : '\u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8';
    let have = invCountId(id), maxAff = Math.floor(have / 3);
    if (maxAff < 1) { alert(`\u8a5b\u5492\u7684 ${nm} \u4e0d\u8db3 3 \u5f35\uff08\u80cc\u5305\uff0b\u5009\u5eab\u5171 ${have} \u5f35\uff09\u3002`); return; }
    let n = Math.min((typeof trialQtyVal === 'function') ? trialQtyVal() : 1, maxAff);
    consumeMaterialById(id, 3 * n);   
    gainItem(outId, n, true, true);
    renderTabs();
    logSys(`\u4ee5 ${3 * n} \u5f35 <span class="c-cursed">\u8a5b\u5492\u7684 ${nm}</span> \u514c\u63db\u4e86 ${n} \u5f35 <span class="text-amber-300 font-bold">\u795d\u798f\u7684 ${nm}</span>\u3002`);
    updateUI(); saveGame();
    let el = document.getElementById('interaction-content'); if (el) renderIsmaelExchange(el);
}






const ATTR_SCROLLS = {
    fire:  { id: 'scroll_attr_fire',  n: '\u706b\u4e4b\u6b66\u5668\u5f37\u5316\u5377\u8ef8', btn: 'bg-red-900 border-red-500 text-red-200 hover:bg-red-800' },
    water: { id: 'scroll_attr_water', n: '\u6c34\u4e4b\u6b66\u5668\u5f37\u5316\u5377\u8ef8', btn: 'bg-blue-900 border-blue-500 text-blue-200 hover:bg-blue-800' },
    wind:  { id: 'scroll_attr_wind',  n: '\u98a8\u4e4b\u6b66\u5668\u5f37\u5316\u5377\u8ef8', btn: 'bg-green-900 border-green-500 text-green-200 hover:bg-green-800' },
    earth: { id: 'scroll_attr_earth', n: '\u5730\u4e4b\u6b66\u5668\u5f37\u5316\u5377\u8ef8', btn: 'bg-amber-900 border-amber-600 text-amber-200 hover:bg-amber-800' },
};
function doBianAttr(slotKey, ele) {
    let item = player.eq[slotKey];
    if (!item) { logSys('\u8a72\u6b04\u4f4d\u6c92\u6709\u88dd\u5099\u6b66\u5668\u3002'); return; }
    let d = DB.items[item.id];
    if (!d || d.type !== 'wpn') { logSys('\u53ea\u80fd\u5c0d\u6b66\u5668\u8ce6\u4e88\u5c6c\u6027\u3002'); return; }
    if (isRelic(d)) { logSys('<span class="c-relic">\u907a\u7269\u7121\u6cd5\u8ce6\u4e88\u5c6c\u6027\u3002</span>'); return; }   
    let cfg = ATTR_SCROLLS[ele]; if (!cfg) return;
    let sc = player.inv.find(i => i.id === cfg.id);
    if (!sc || sc.cnt < 1) { logSys(`<span class="text-red-400">\u7f3a\u5c11 ${cfg.n}\u3002</span>`); return; }
    let cur = getAttrAffix(item.attr);
    let same = !!(cur && cur.ele === ele);
    let nextTier = same ? cur.tier + 1 : 1;   
    if (same && cur.tier >= 5) {
        if (weaponHasBaseTriggeredSkill(d, item.id)) { logSys('<span class="text-amber-300">\u6b64\u6b66\u5668\u7121\u6cd5\u9644\u52a0\u9b54\u6cd5\u3002</span>'); return; }   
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
            let stars = '\u2605'.repeat(nextStar);
            let result = !oldMagic ? `\u7372\u5f97 ${stars} ${skName}` :
                sameMagic ? (nextStar > oldStar ? `${skName} \u5347\u70ba ${stars}` : `${skName} \u7dad\u6301 ${stars}`) :
                    `\u6539\u70ba \u2605 ${skName}`;
            logSys(`<span class="text-yellow-300 font-bold">${oldMagic ? '\u91cd\u62bd' : '\u9644\u52a0'}\u9b54\u6cd5\u6210\u529f\uff01</span>${getItemFullName(item)} ${result}\uff0c\u300c\u653b\u64ca\u6642 ${picked.rate * nextStar}% \u6a5f\u7387\u89f8\u767c\u300d\u3002`);
        } else {
            logSys(`<span class="text-slate-400">\u78a7\u6069\uff1a\u9b54\u6cd5\u523b\u5370\u6c92\u6709\u56de\u61c9\u2026\u2026${oldMagic ? '\u539f\u6709\u9644\u52a0\u9b54\u6cd5\u4fdd\u6301\u4e0d\u8b8a\uff0c' : ''}\u50c5\u6d88\u8017 1 \u5f35 ${cfg.n}\u3002</span>`);
        }
        calcStats(); updateUI(); renderTabs(true); saveGame();
        let _e5 = document.getElementById('interaction-content'); if (_e5) renderBianAttr(_e5);
        return;
    }
    let en = Number(item.en) || 0;
    
    let noEnhFree = !!d.noEnhance;   
    if (nextTier === 4 && en < 10 && !noEnhFree) { logSys('<span class="text-amber-300">\u6b66\u5668\u9700 +10 \u4ee5\u4e0a\u624d\u80fd\u885d\u5c6c\u6027\u7b2c\u56db\u968e\u3002</span>'); return; }   
    if (nextTier === 5 && en < 11 && !noEnhFree) { logSys('<span class="text-amber-300">\u6b66\u5668\u9700 +11 \u4ee5\u4e0a\u624d\u80fd\u885d\u5c6c\u6027\u7b2c\u4e94\u968e\u3002</span>'); return; }   
    sc.cnt--; if (sc.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== sc.uid);
    if (Math.random() < 0.07) {   
        let oldMagic = getAttrMagicProc(item);
        item.attr = ATTR_ELE_PREFIX[ele] + nextTier;
        if (!same && (item.attrMagic || item.attrMagicStar)) { delete item.attrMagic; delete item.attrMagicStar; }   
        let aff = getAttrAffix(item.attr);
        logSys(`<span class="text-yellow-300 font-bold">\u8ce6\u4e88\u5c6c\u6027\u6210\u529f\uff01</span>\u78a7\u6069\u5c07 <span class="c-attr-${attrCanon(item.attr)}">${aff.n}</span> \u4e4b\u529b\u9298\u523b\u65bc\u6b66\u5668 \u2192 ${getItemFullName(item)}\uff08\u5c6c\u6027\u7b2c${aff.tier}\u968e\uff1a\u984d\u5916\u50b7\u5bb3+${aff.dmg}\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578+${aff.mp}\uff09\u3002${!same && oldMagic ? '<span class="text-slate-400"> \u539f\u6709\u9644\u52a0\u9b54\u6cd5\u5df2\u96a8\u5c6c\u6027\u8f49\u63db\u6d88\u5931\u3002</span>' : ''}`);
    } else {
        logSys(`<span class="text-slate-400">\u78a7\u6069\uff1a\u5143\u7d20\u4e4b\u529b\u6f70\u6563\u4e86\u2026\u2026\u8ce6\u4e88\u5c6c\u6027\u5931\u6557\uff08\u50c5\u6d88\u8017 1 \u5f35 ${cfg.n}\uff0c\u6b66\u5668\u5b89\u7136\u7121\u6059\uff09\u3002</span>`);
    }
    calcStats(); updateUI(); renderTabs(true); saveGame();
    let _e = document.getElementById('interaction-content'); if (_e) renderBianAttr(_e);
}

function doBianUncurse(slotKey) {
    let item = player.eq[slotKey];
    if (!item) { logSys('\u8a72\u6b04\u4f4d\u6c92\u6709\u88dd\u5099\u3002'); return; }
    if (item.bless !== 'cursed') { logSys('\u8a72\u88dd\u5099\u6c92\u6709\u8a5b\u5492\u3002'); return; }
    let sc = player.inv.find(i => i.id === 'new_item_uncurse');
    if (sc && sc.cnt >= 1) {
        sc.cnt--; if (sc.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== sc.uid);
    } else if ((player.gold || 0) >= 1000000) {
        player.gold -= 1000000;
        logSys('\u82b1\u8cbb 1,000,000 \u91d1\u5e63\u8acb\u78a7\u6069\u6de8\u5316\u8a5b\u5492\u3002');
    } else {
        logSys(`<span class="text-red-400">\u7f3a\u5c11 \u89e3\u9664\u8a5b\u5492\u7684\u5377\u8ef8\uff08\u6216 1,000,000 \u91d1\u5e63\uff09\u3002</span>`); return;
    }
    item.bless = false;   
    calcStats(); updateUI(); renderTabs(true); saveGame();
    logSys(`\u78a7\u6069\u70ba\u4f60\u7684\u88dd\u5099\u89e3\u9664\u4e86\u8a5b\u5492 \u2192 ${getItemFullName(item)}\u3002`);
    let _e = document.getElementById('interaction-content'); if (_e) renderBianAttr(_e);
}
function renderBianAttr(el) {
    
    let slots = [{ k: 'wpn', n: '\u6b66\u5668' }];
    if (player.eq && player.eq.offwpn) slots.push({ k: 'offwpn', n: '\u526f\u624b\u6b66\u5668' });
    let cnt = id => { let it = player.inv.find(i => i.id === id); return it ? it.cnt : 0; };
    let rows = slots.map(sl => {
        let it = player.eq[sl.k];
        let name = it ? getItemFullName(it) : '<span class="text-slate-500">\uff08\u672a\u88dd\u5099\uff09</span>';
        let cur = it && getAttrAffix(it.attr);
        let curTxt = cur ? `<span class="c-attr-${attrCanon(it.attr)}">${cur.n}\uff08\u7b2c${cur.tier}\u968e\uff09</span>` : '<span class="text-slate-500">\u7121\u5c6c\u6027</span>';
        let magic = it && getAttrMagicProc(it);
        if (magic) curTxt += `\uff5c<span class="text-yellow-300">${'\u2605'.repeat(magic.star)} ${(DB.skills[magic.skId] && DB.skills[magic.skId].n) || magic.skId} ${magic.rate}%</span>`;
        let btns = it ? Object.keys(ATTR_SCROLLS).map(e2 => {
            let c = ATTR_SCROLLS[e2], have = cnt(c.id);
            return have > 0
                ? `<button class="btn py-1 px-2 text-xs font-bold shrink-0 ${c.btn}" onclick="doBianAttr('${sl.k}','${e2}')">${c.n.slice(0, 2)}\u5f37\u5316 (${have})</button>`
                : `<button class="btn py-1 px-2 text-xs font-bold shrink-0 bg-slate-700 border-slate-600 text-slate-500 cursor-not-allowed" disabled title="\u7f3a\u5c11 ${c.n}">${c.n.slice(0, 2)}\u5f37\u5316 (0)</button>`;
        }).join('') : '';
        return `<div class="flex flex-col gap-1 bg-slate-800/60 border border-slate-600 rounded p-2 text-sm">
            <span style="overflow-wrap:anywhere"><b class="text-amber-300">${sl.n}</b>\uff1a${name}\uff5c${curTxt}</span>
            <div class="flex items-center gap-1 flex-wrap">${btns}</div>
        </div>`;
    }).join('');
    
    let cursedRows = Object.keys(player.eq).filter(k => player.eq[k] && player.eq[k].bless === 'cursed').map(k => {
        return `<div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-red-900 rounded p-2 text-sm">
            <span class="truncate">${getItemFullName(player.eq[k])}</span>
            <button class="btn py-1 px-2 text-sm font-bold shrink-0 bg-cyan-800 border-cyan-500 text-cyan-100" onclick="doBianUncurse('${k}')">\u89e3\u9664\u8a5b\u5492</button>
        </div>`;
    }).join('');
    el.innerHTML = `
        <div class="flex flex-col gap-2 p-1">
            <div class="text-slate-300 text-sm leading-relaxed">\u78a7\u6069\uff1a\u6211\u80fd\u5c07\u56db\u5927\u5143\u7d20\u4e4b\u529b\u9298\u523b\u65bc\u4f60\u624b\u4e2d\u7684\u6b66\u5668\u3002\u5c6c\u6027\u63d0\u5347\u6210\u529f\u7387\u70ba <b>7%</b>\uff1b\u7b2c5\u968e\u4f7f\u7528\u540c\u5c6c\u6027\u5377\u8ef8\u9644\u52a0\uff0f\u91cd\u62bd\u9b54\u6cd5\u7684\u6210\u529f\u7387\u70ba <b>1%</b>\u3002\u5931\u6557\u50c5\u6d88\u8017\u5377\u8ef8\uff0c\u6b66\u5668\u4e0d\u6703\u6d88\u5931\u3002</div>
            <div class="text-xs text-slate-400">\u7121\u5c6c\u6027\u6210\u529f\u2192\u7b2c1\u968e\uff1b\u540c\u5c6c\u6027\u6210\u529f\u2192\u63d0\u53471\u968e\uff08\u6700\u9ad85\u968e\uff09\uff1b<b>\u4e0d\u540c\u5c6c\u6027\u6210\u529f\u2192\u8b8a\u6210\u8a72\u5c6c\u6027\u7b2c1\u968e</b>\u3002\u885d\u7b2c4\u968e\u9700\u6b66\u5668+10\u4ee5\u4e0a\u3001\u7b2c5\u968e\u9700+11\u4ee5\u4e0a\uff08<b>\u7121\u6cd5\u5f37\u5316\u7684\u6b66\u5668\u5982\u53e4\u8001\u7684\u528d\uff0f\u53e4\u8001\u7684\u5de8\u528d\u514d\u6b64\u9580\u6abb</b>\uff09\u3002\u7b2c1~5\u968e\uff1a\u984d\u5916\u50b7\u5bb3/\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +1/+3/+5/+7/+9\uff0c\u4e00\u822c\u653b\u64ca\u8f49\u70ba\u8a72\u5c6c\u6027\u3002</div>
            <div class="text-xs text-slate-400">\u53ea\u6709\u672c\u8eab\u6c92\u6709\u653b\u64ca\uff0f\u547d\u4e2d\u89f8\u767c\u6280\u80fd\u7684\u975e\u907a\u7269\u6b66\u5668\u53ef\u9644\u52a0\u9b54\u6cd5\uff1b\u6210\u529f\u6642\u5f9e\u8a72\u5c6c\u60275\u7a2e\u9b54\u6cd5\u4e2d\u62bd\u9078\u3002\u540c\u6280\u80fd\u53471\u661f\u4e26\u4f7f\u89f8\u767c\u7387\u4e58\u4e0a\u661f\u6578\uff0c\u6700\u9ad83\u661f\uff1b\u62bd\u5230\u4e0d\u540c\u6280\u80fd\u5247\u6539\u70ba\u65b0\u6280\u80fd1\u661f\u3002</div>
            <div class="text-xs text-slate-400">\u6301\u6709\u5377\u8ef8\uff1a<span class="c-attr-fr3">\u706b ${cnt('scroll_attr_fire')}</span>\uff5c<span class="c-attr-wa3">\u6c34 ${cnt('scroll_attr_water')}</span>\uff5c<span class="c-attr-wi3">\u98a8 ${cnt('scroll_attr_wind')}</span>\uff5c<span class="c-attr-ea3">\u5730 ${cnt('scroll_attr_earth')}</span></div>
            ${rows}
            ${cursedRows ? `<div class="text-xs text-slate-400 mt-1">\u88ab\u8a5b\u5492\u7684\u88dd\u5099\uff08\u512a\u5148\u6d88\u8017 \u89e3\u9664\u8a5b\u5492\u7684\u5377\u8ef8\uff0c\u6301\u6709 ${cnt('new_item_uncurse')}\uff1b\u7121\u5377\u8ef8\u6642\u82b1\u8cbb 100 \u842c\u91d1\u5e63\uff09\uff1a</div>${cursedRows}` : ''}
        </div>`;
}
function ismaelBuyAcc() {
    if (!ismaelAccAvailable()) { alert(`\u8cfc\u8cb7\u51b7\u537b\u4e2d\uff0c\u5c1a\u9918 ${ismaelAccCooldownText()}\u3002`); return; }
    if (player.gold < 1000000) { alert(`\u91d1\u5e63\u4e0d\u8db3\uff08\u9700 1,000,000\uff0c\u76ee\u524d ${player.gold.toLocaleString()}\uff09\u3002`); return; }
    player.gold -= 1000000;
    gainItem('scroll_acc', 1, true, true);
    if (!player.siege || typeof player.siege !== 'object') player.siege = {};
    player.siege.accCdUntil = Date.now() + 24 * 3600 * 1000;
    saveGame();   
    logSys('\u82b1\u8cbb 1,000,000 \u91d1\u5e63\u8cfc\u8cb7\u4e86 1 \u5f35 <span class="text-sky-300 font-bold">\u5c0d\u98fe\u54c1\u65bd\u6cd5\u7684\u5377\u8ef8</span>\u3002\uff0824 \u5c0f\u6642\u5f8c\u53ef\u518d\u6b21\u8cfc\u8cb7\uff09');
    updateUI();
    let el = document.getElementById('interaction-content'); if (el) renderIsmaelExchange(el);
}

function changeMap(force) {
    if(!force&&player.dead){syncMapSelectors();return false;}
    
    if (!force && player.statuses &&
        (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        syncMapSelectors();   
        logSys('\u4f60\u76ee\u524d\u7121\u6cd5\u884c\u52d5\uff08\u77f3\u5316\uff0f\u9ebb\u75fa\uff0f\u51b0\u51cd\uff0f\u6688\u7729\uff09\uff0c\u7121\u6cd5\u5207\u63db\u5730\u5716\u3002');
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
            if (_def && mapOptDisabled(_def)) { syncMapSelectors(); logSys('<span class="text-red-400">\u5c1a\u672a\u6eff\u8db3\u9032\u5165\u689d\u4ef6\uff0c\u7121\u6cd5\u524d\u5f80\u8a72\u5730\u9ede\u3002</span>'); return; }
        }
    }
    
    {
        let _prev = mapState.current, _tgt = document.getElementById('map-select').value;
        let _need = null;
        for (let _cat in MAP_CATEGORIES) { let _e = (MAP_CATEGORIES[_cat] || []).find(m => m.v === _tgt); if (_e) { _need = _e.needKey; break; } }
        if (!force && _need && _tgt !== _prev) {
            let _ki = player.inv.findIndex(i => i.id === _need && (i.cnt || 1) >= 1);
            if (_ki < 0) { syncMapSelectors(); logSys('<span class="text-red-400">\u6c92\u6709 \u8ecd\u738b\u7684\u9470\u5319\uff0c\u7121\u6cd5\u9032\u5165\u3002</span>'); return; }
            let _kit = player.inv[_ki];
            if ((_kit.cnt || 1) > 1) _kit.cnt -= 1; else player.inv.splice(_ki, 1);
            logSys(`<span class="text-amber-300">\u4f60\u6d88\u8017\u4e86 1 \u628a ${DB.items[_need] ? DB.items[_need].n : '\u9470\u5319'}\uff0c\u958b\u555f\u4e86\u5927\u9580\u3002</span>`);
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
                if (!DB.maps[_tgt]) { syncMapSelectors(); logSys('<span class="text-amber-300">\u50b2\u6162\u4e4b\u5854 ' + _tier + '~' + (_tier + 9) + ' \u6a13\u5c1a\u672a\u958b\u653e\uff0c\u656c\u8acb\u671f\u5f85\u5f8c\u7e8c\u66f4\u65b0\u3002</span>'); return; }
                if (!prideHasTalisman(_tier, ['pass', 'dom'])) {   
                    let _si = player.inv.findIndex(i => { let d = DB.items[i.id]; return d && d.prideKind === 'scroll' && d.prideTier === _tier && (i.cnt || 1) >= 1; });
                    if (_si < 0) { syncMapSelectors(); logSys('<span class="text-red-400">\u6c92\u6709\u5c0d\u61c9\u7684\u50b2\u6162\u4e4b\u5854\u50b3\u9001\u7b26\uff0f\u652f\u914d\u7b26\uff0f\u79fb\u52d5\u5377\u8ef8\uff0c\u7121\u6cd5\u9032\u5165\u3002</span>'); return; }
                    let _sit = player.inv[_si];
                    if ((_sit.cnt || 1) > 1) _sit.cnt -= 1; else player.inv.splice(_si, 1);
                    logSys('<span class="text-sky-300">\u4f60\u6d88\u8017\u4e86 1 \u5f35 \u50b2\u6162\u4e4b\u5854\u79fb\u52d5\u5377\u8ef8(' + _tier + 'F)\uff0c\u9032\u5165\u4e86\u6a13\u5c64\u3002</span>');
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
    if ((player.lv || 1) < 40) { logSys('<span class="text-red-400">\u7b49\u7d1a\u672a\u9054 40\uff0c\u5e2d\u7433\u5c0d\u4f60\u7684\u7948\u79b1\u6c92\u6709\u56de\u61c9\u3002</span>'); return; }
    player.sherineWorld = !player.sherineWorld;
    if (player.sherineWorld) player.sherineMad = false;   
    applySherineTheme();
    logSys(player.sherineWorld
        ? '<span class="c-sherine font-bold">\u3010\u5e2d\u7433\u7684\u4e16\u754c\u3011\u5df2\u958b\u555f\u3002</span><span class="text-slate-400">\u6f06\u9ed1\u7684\u6fc3\u9727\u6ef2\u5165\u5927\u5730\u2026\u2026\u602a\u7269\u8b8a\u5f97\u66f4\u52a0\u5147\u731b\uff0c\u4f46\u5831\u916c\u4e5f\u66f4\u52a0\u8c50\u539a\u3002</span>'
        : '<span class="text-slate-300">\u3010\u5e2d\u7433\u7684\u4e16\u754c\u3011\u5df2\u95dc\u9589\uff0c\u4e16\u754c\u6062\u5fa9\u4e86\u5e73\u975c\u3002</span>');
    saveGame();
    renderMobs();
    let el = document.getElementById('interaction-content'); if (el) renderSherinePray(el);
}
function toggleSherineMad() {
    if ((player.lv || 1) < 40) { logSys('<span class="text-red-400">\u7b49\u7d1a\u672a\u9054 40\uff0c\u5e2d\u7433\u5c0d\u4f60\u7684\u7948\u79b1\u6c92\u6709\u56de\u61c9\u3002</span>'); return; }
    player.sherineMad = !player.sherineMad;
    if (player.sherineMad) player.sherineWorld = false;   
    applySherineTheme();
    logSys(player.sherineMad
        ? '<span class="c-sherine font-bold">\u3010\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c\u3011\u5df2\u958b\u555f\u3002</span><span class="text-red-400">\u5927\u5730\u67d3\u4e0a\u7329\u7d05\u7684\u760b\u72c2\u2026\u2026\u602a\u7269\u7684\u529b\u91cf\u9054\u5230\u6975\u81f4\uff0c\u5831\u916c\u4ea6\u7136\u3002\u614e\u4e4b\u3002</span>'
        : '<span class="text-slate-300">\u3010\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c\u3011\u5df2\u95dc\u9589\uff0c\u4e16\u754c\u6062\u5fa9\u4e86\u5e73\u975c\u3002</span>');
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
            <div class="text-slate-300 text-sm leading-relaxed">\u5e2d\u7433\uff1a\u65c5\u4eba\u554a\u2026\u2026\u662f\u5426\u9858\u610f\u51dd\u8996\u9019\u500b\u4e16\u754c\u7684\u53e6\u4e00\u9762\uff1f\uff08\u9700\u7b49\u7d1a 40 \u4ee5\u4e0a\uff0c\u53ef\u81ea\u7531\u958b\u555f/\u95dc\u9589\uff1b\u5169\u7a2e\u4e16\u754c\u4e92\u65a5\uff09</div>
            <div class="bg-slate-800/60 border ${on ? 'border-red-700' : 'border-slate-600'} rounded p-3 text-sm leading-relaxed">
                <div class="font-bold mb-1 ${on ? 'c-sherine' : 'text-slate-200'}">\u5e2d\u7433\u7684\u4e16\u754c\uff1a\u76ee\u524d ${on ? '<span class="text-red-300">\u958b\u555f</span>' : '<span class="text-slate-400">\u95dc\u9589</span>'}</div>
                <div class="text-slate-200 text-xs">\u602a\u7269 HP×3\u3001\u50b7\u5bb3×2\u3001\u7d93\u9a57/\u91d1\u9322×5\uff0c\u6389\u843d×3\uff0c\u53ef\u80fd\u51fa\u73fe<span class="c-sherine font-bold">\u73cd\u7a00\u5957\u88dd\u88dd\u5099</span>\u8207<span class="c-sherine font-bold">\u5e2d\u7433\u7d50\u6676</span>\u3002</div>
            </div>
            <button class="btn py-3 text-base font-bold ${!lvOk ? 'bg-slate-600 border-slate-500 opacity-60 cursor-not-allowed' : (on ? 'bg-slate-700 hover:bg-slate-600 border-slate-500' : 'bg-red-800 hover:bg-red-700 border-red-600')}"
                ${!lvOk ? 'disabled' : ''} onclick="toggleSherineWorld()">${!lvOk ? '\u7b49\u7d1a\u4e0d\u8db3\uff08\u9700 Lv40\uff09' : (on ? '\ud83d\ude4f \u7948\u79b1\uff1a\u95dc\u9589\u5e2d\u7433\u7684\u4e16\u754c' : '\ud83d\ude4f \u7948\u79b1\uff1a\u958b\u555f\u5e2d\u7433\u7684\u4e16\u754c')}</button>
            <div class="bg-slate-900/70 border ${mad ? 'border-rose-600' : 'border-slate-700'} rounded p-3 text-sm leading-relaxed">
                <div class="font-bold mb-1 ${mad ? 'c-sherine' : 'text-rose-300'}">\ud83d\udd25 \u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c\uff1a\u76ee\u524d ${mad ? '<span class="text-rose-300">\u958b\u555f</span>' : '<span class="text-slate-400">\u95dc\u9589</span>'}</div>
                <div class="text-slate-200 text-xs">\u6975\u81f4\u8a66\u7149\u3002\u602a\u7269 HP×5\u3001AC \u964d\u4f4e\uff08\u4e00\u822c\u602a\u221210\u3001\u982d\u76ee\u221220\uff09\u3001MR \u63d0\u9ad8\uff08\u6700\u591a\u984d\u5916\uff0b200\uff09\u3001\u547d\u4e2d×2\u3001\u50b7\u5bb3×3\u3001\u7d93\u9a57/\u91d1\u9322×10\uff0c\u6389\u843d\u8207\u8a5e\u7db4×5\uff1b<span class="c-sherine font-bold">\u5957\u88dd\u6548\u679c\u70ba\u4e00\u822c\u5e2d\u7433\u7684 3 \u500d\uff0c\u5e2d\u7433\u7d50\u6676\u6389\u7387\u8ddf\u4e00\u822c\u5e2d\u7433\u4e00\u6a23</span>\u3002</div>
            </div>
            <button class="btn py-3 text-base font-bold ${!lvOk ? 'bg-slate-600 border-slate-500 opacity-60 cursor-not-allowed' : (mad ? 'bg-slate-700 hover:bg-slate-600 border-slate-500' : 'bg-rose-900 hover:bg-rose-800 border-rose-600')}"
                ${!lvOk ? 'disabled' : ''} onclick="toggleSherineMad()">${!lvOk ? '\u7b49\u7d1a\u4e0d\u8db3\uff08\u9700 Lv40\uff09' : (mad ? '\ud83d\ude4f \u7948\u79b1\uff1a\u95dc\u9589\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c' : '\ud83d\udd25 \u7948\u79b1\uff1a\u958b\u555f\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c')}</button>
        </div>`;
}


function hanAcceptQuest() {
    if ((player.lv || 1) < 50) return;
    player.masteryQuest = 'active';
    let boss = MASTERY_DATA[player.cls].boss;
    logSys(`<span class="text-amber-300 font-bold">\u3010\u7cbe\u901a\u4efb\u52d9\u3011</span>\u6f22\uff1a\u53bb\u5427\uff0c\u64ca\u6557 <span class="text-red-300 font-bold">${boss}</span>\uff0c\u628a\u300c\u7cbe\u901a\u4e4b\u8b49\u300d\u5e36\u56de\u4f86\u7d66\u6211\u3002`);
    saveGame();
    let el = document.getElementById('interaction-content'); if (el) renderHanNPC(el);
}
function hanSubmitProof() {
    if (player.masteryQuest !== 'active') return;
    
    
    if (questCountId('item_mastery_proof') < 1) {
        if (player.inv.some(i => i.id === 'item_mastery_proof' && i.lock)) logSys('\u7cbe\u901a\u4e4b\u8b49\u5df2\u88ab\u4e0a\u9396\uff0c\u89e3\u9396\u5f8c\u624d\u80fd\u4ea4\u4ed8\u3002');
        return;
    }
    questConsumeId('item_mastery_proof', 1);
    player.masteryQuest = 'done';
    logSys('<span class="text-amber-300 font-bold">\u3010\u7cbe\u901a\u4efb\u52d9\u3011</span>\u6f22\uff1a\u5f88\u597d\u2026\u2026\u4f60\u5df2\u8b49\u660e\u4e86\u81ea\u5df1\u3002\u73fe\u5728\uff0c\u9078\u64c7\u4f60\u7684\u300c\u9053\u300d\u5427\u3002');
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
        if (!stillOk) { logSys('<span class="text-red-400 font-bold">\u624b\u4e2d\u88ab\u8a5b\u5492\u7684\u9a0e\u58eb\u6b66\u5668\u7121\u6cd5\u5378\u4e0b\uff0c\u7121\u6cd5\u5207\u63db\u7cbe\u901a\uff01</span><span class="text-red-300">\u8acb\u5148\u81f3\u8c61\u7259\u5854\u300e\u78a7\u6069\u300f\u8655\u89e3\u9664\u8a5b\u5492\u3002</span>'); return; }
    }
    
    if (player.mastery !== null) {
        let cost = masteryChangeCost();
        if (player.gold < cost.gold) {
            logSys(`<span class="text-red-400 font-bold">\u66f4\u63db\u7cbe\u901a\u9700\u8981 ${cost.gold.toLocaleString()} \u91d1\u5e63\u3002</span>`);
            return;
        }
        
        if (!confirm(`\u78ba\u5b9a\u8981\u5c07\u7cbe\u901a\u7531\u300c${md.list[player.mastery].n}\u300d\u66f4\u63db\u70ba\u300c${md.list[id].n}\u300d\u55ce\uff1f\n\u5c07\u6d88\u8017 ${cost.gold.toLocaleString()} \u91d1\u5e63\u3002`)) return;
        player.gold -= cost.gold;
        player.masteryChangeCnt = (player.masteryChangeCnt || 0) + 1;
    }
    let prev = player.mastery;
    player.mastery = id;
    
    if (prev === 'e_spirit' && player.summon && (player.summon.skId === 'sk_elf_summon' || player.summon.skId === 'sk_elf_summon2')) {
        player.buffs[player.summon.skId] = 0; player.summon = null;   
        logSys('\u5c6c\u6027\u7cbe\u9748\u96a8\u8457\u7cbe\u901a\u7684\u8f49\u79fb\u800c\u6d88\u6563\u4e86\u3002');
    }
    
    if (prev === 'e_spirit' && (player._summonV2Sk === 'sk_elf_summon' || player._summonV2Sk === 'sk_elf_summon2')
        && typeof summonV2List === 'function' && summonV2List().length && typeof summonV2DismissAll === 'function') {
        const _onA = player._summonV2On;
        summonV2DismissAll(true);
        player._summonV2On = _onA;   
        logSys('\u5c6c\u6027\u7cbe\u9748\u96a8\u8457\u7cbe\u901a\u7684\u8f49\u79fb\u800c\u6d88\u6563\u4e86\u3002');
    }
    
    if (id === 'e_spirit' && prev !== 'e_spirit' && player._summonV2Sk === 'sk_elf_summon2'
        && typeof summonV2List === 'function' && summonV2List().length && typeof summonV2DismissAll === 'function') {
        const on = player._summonV2On;
        summonV2DismissAll(true);
        player._summonV2On = on;   
        logSys('\u7cbe\u9748\u4e4b\u529b\u958b\u59cb\u6607\u83ef\u2014\u2014\u5f37\u529b\u7cbe\u9748\u5c07\u4ee5\u300c\u7cbe\u9748\u738b\u300d\u4e4b\u59ff\u91cd\u65b0\u73fe\u8eab\u3002');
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
        if (!ok) { returnEquipToInv('wpn'); logSys('\u5931\u53bb\u528d\u8853\u7cbe\u901a\uff0c\u7121\u6cd5\u518d\u99d5\u99ad\u624b\u4e2d\u7684\u9a0e\u58eb\u6b66\u5668\uff0c\u5df2\u81ea\u52d5\u5378\u4e0b\u3002'); }
    }
    logSys(`<span class="text-amber-300 font-bold">\u3010\u7cbe\u901a\u3011</span>\u4f60\u9818\u609f\u4e86 <span class="text-yellow-300 font-bold">${md.list[id].n}</span>\u2014\u2014${md.list[id].msg}\uff01`);
    calcStats();
    renderSkillSelects();   
    renderTabs(true);
    saveGame();
    let el = document.getElementById('interaction-content'); if (el) renderHanNPC(el);
}
function renderHanNPC(div) {
    let md = MASTERY_DATA[player.cls];
    if ((player.lv || 1) < 50) {
        div.innerHTML = `<div class="p-6 text-slate-400">\u6f22\u7787\u8d77\u773c\u6253\u91cf\u8457\u4f60\u2026\u2026<br><span class="text-red-400">\u300c\u9084\u4e0d\u5920\u3002\u7b49\u4f60\u7ad9\u4e0a 50 \u7d1a\u7684\u9ad8\u5ea6\uff0c\u518d\u4f86\u8207\u6211\u8ac7\u300e\u7cbe\u901a\u300f\u4e8c\u5b57\u3002\u300d</span></div>`;
        return;
    }
    let q = player.masteryQuest;
    if (!q) {   
        div.innerHTML = `
        <div class="flex flex-col gap-4 p-2 items-center text-center">
            <div class="text-slate-300 leading-relaxed">${player.cls === 'dark' ? '\u6f22\uff1a\u6bcf\u500b\u8d70\u5230\u6975\u81f4\u7684\u9ed1\u6697\u5996\u7cbe\uff0c\u90fd\u8981\u56de\u7b54\u540c\u4e00\u500b\u554f\u984c\u2014\u2014<br><span class="text-amber-200 font-bold">\u4f60\u7684\u300c\u4fe1\u5ff5\u300d\u662f\u4ec0\u9ebc</span>' : `\u6f22\uff1a\u6bcf\u500b\u8d70\u5230\u6975\u9650\u7684${({knight:'\u9a0e\u58eb',mage:'\u6cd5\u5e2b',elf:'\u5996\u7cbe',illusion:'\u5e7b\u8853\u58eb',dragon:'\u9f8d\u9a0e\u58eb',warrior:'\u6230\u58eb',royal:'\u738b\u65cf'})[player.cls]}\uff0c\u90fd\u8981\u56de\u7b54\u540c\u4e00\u500b\u554f\u984c\u2014\u2014<br><span class="text-amber-200 font-bold">\u4f60\u7684\u300c\u9053\u300d\u662f\u4ec0\u9ebc\uff1f</span>`}</div>
            <div class="bg-slate-800/70 border border-amber-700/60 rounded p-3 text-sm text-slate-300">\u64ca\u6557 <span class="text-red-300 font-bold">${md.boss}</span>\uff0c\u53d6\u56de <span class="text-blue-300 font-bold">\u7cbe\u901a\u4e4b\u8b49</span>\uff0c\u6211\u4fbf\u70ba\u4f60\u958b\u555f\u7cbe\u901a\u4e4b\u8def\u3002</div>
            <button class="btn px-10 py-3 text-lg font-bold bg-amber-800 hover:bg-amber-700 border-amber-500" onclick="hanAcceptQuest()">\ud83c\udfc5 \u63a5\u53d6\u7cbe\u901a\u4efb\u52d9</button>
        </div>`;
        return;
    }
    if (q === 'active') {
        let hasProof = questCountId('item_mastery_proof') >= 1;   
        div.innerHTML = `
        <div class="flex flex-col gap-4 p-2 items-center text-center">
            <div class="text-slate-300 leading-relaxed">\u6f22\uff1a${hasProof ? '\u54e6\u2026\u2026\u4f60\u624b\u4e2d\u7684\u6c23\u606f\uff0c\u662f\u8ca8\u771f\u50f9\u5be6\u7684\u8b49\u660e\u3002' : `<span class="text-red-300 font-bold">${md.boss}</span> \u9084\u5728\u7b49\u8457\u4f60\u3002\u628a\u300c\u7cbe\u901a\u4e4b\u8b49\u300d\u5e36\u56de\u4f86\u3002`}</div>
            ${hasProof
                ? `<button class="btn px-10 py-3 text-lg font-bold bg-amber-800 hover:bg-amber-700 border-amber-500" onclick="hanSubmitProof()">\ud83c\udfc5 \u4ea4\u4ed8 \u7cbe\u901a\u4e4b\u8b49</button>`
                : `<div class="text-slate-500 text-sm">\uff08\u63a5\u53d6\u4efb\u52d9\u5f8c\u64ca\u6557\u6307\u5b9a\u982d\u76ee\u5fc5\u5b9a\u7372\u5f97\uff1b\u8eab\u4e0a\u5df2\u6709\u4e00\u679a\u6642\u4e0d\u6703\u91cd\u8907\u6389\u843d\uff09</div>`}
        </div>`;
        return;
    }
    
    let cur = player.mastery;
    let cost = masteryChangeCost();
    let costTxt = (cur === null)
        ? '<span class="text-emerald-300 font-bold">\u521d\u6b21\u9078\u64c7\u514d\u8cbb</span>'
        : `\u66f4\u63db\u8cbb\u7528\uff1a<span class="text-yellow-300 font-bold">${cost.gold.toLocaleString()} \u91d1\u5e63</span>\uff08\u56fa\u5b9a\u8cbb\u7528\uff09`;
    let btn = (id) => {
        let m = md.list[id];
        let active = cur === id;
        return `<button class="btn w-full h-full py-3 px-2 border-2 ${MASTERY_POS_STYLE[m.pos]} ${active ? 'ring-2 ring-yellow-300 shadow-[0_0_14px_rgba(253,224,71,0.6)]' : ''}" onclick="chooseMastery('${id}')" title="${m.d}">
            <div class="font-bold text-base ${active ? 'text-yellow-300' : 'text-white'}">${active ? '\u2605 ' : ''}${m.n}</div>
            <div class="text-[11px] text-slate-300 leading-tight mt-1">${m.msg}</div>
        </button>`;
    };
    let ids = Object.keys(md.list);
    let byPos = {}; ids.forEach(k => byPos[md.list[k].pos] = k);
    div.innerHTML = `
    <div class="flex flex-col gap-3 p-2 items-center">
        <div class="text-amber-200 font-bold text-lg tracking-widest">\u2014\u2014 \u7cbe \u901a \u4e4b \u9053 \u2014\u2014</div>
        <div class="text-slate-400 text-xs">${costTxt}</div>
        <div class="grid gap-2 w-full max-w-[560px]" style="grid-template-columns: 1fr 1fr 1fr; grid-template-rows: repeat(3, 96px);">
            <div></div><div class="h-full">${btn(byPos.top)}</div><div></div>
            <div class="h-full">${btn(byPos.left)}</div>
            <div class="flex items-center justify-center bg-slate-900/80 border-2 border-amber-600/70 rounded shadow-[0_0_18px_rgba(245,158,11,0.35)] h-full">
                <img src="${md.logo}" class="w-3/5 h-3/5 object-contain" onerror="this.outerHTML='<span class=\\'text-4xl\\'>\ud83c\udfc5</span>'">
            </div>
            <div class="h-full">${btn(byPos.right)}</div>
            <div></div><div class="h-full">${btn(byPos.bottom)}</div><div></div>
        </div>
        ${cur ? `<div class="text-sm text-slate-300">\u76ee\u524d\u7cbe\u901a\uff1a<span class="text-yellow-300 font-bold">${md.list[cur].n}</span></div>` : ''}
        <div class="text-slate-500 text-xs">\u5c07\u6ed1\u9f20\u79fb\u81f3\u6309\u9215\u53ef\u67e5\u770b\u5b8c\u6574\u6548\u679c\u8aaa\u660e\u3002</div>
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
        let lastTxt = r.last ? `\u7b2c ${r.last.floor} \u6a13\uff0c\u82b1\u8cbb\u6642\u9593 ${fmtPrideTime(r.last.ms)}` : '\u5c1a\u7121\u7d00\u9304';
        let bestTxt = r.best ? `\u7b2c ${r.best.floor} \u6a13\uff0c\u82b1\u8cbb\u6642\u9593 ${fmtPrideTime(r.best.ms)}` : '\u5c1a\u7121\u7d00\u9304';
        let newBadge = (r.isNew && r.best) ? ' <span class="text-yellow-300 font-bold animate-pulse">new</span>' : '';
        let titleCls = sherine ? 'c-sherine' : 'text-amber-300';
        let bodyCls = sherine ? 'text-green-300' : 'text-slate-200';
        let title = sherine ? '\u6392\u540d\u7d00\u9304\uff08\u5e2d\u7433\u7684\u4e16\u754c\uff09' : '\u6392\u540d\u7d00\u9304\uff08\u4e00\u822c\uff09';
        return `<div class="bg-slate-900/70 border ${sherine ? 'border-green-700/60' : 'border-slate-700'} rounded-lg p-3 text-sm leading-relaxed">
            <div class="${titleCls} font-bold mb-1">${title}</div>
            <div class="${bodyCls}">\u672c\u6b21\u7d00\u9304\u3000${lastTxt}</div>
            <div class="${bodyCls}">\u6700\u9ad8\u7d00\u9304\u3000${bestTxt}${newBadge}</div>
        </div>`;
    };
    let box = document.createElement('div');
    box.className = 'w-full mt-2 flex flex-col gap-3';
    box.innerHTML = `
        <button onclick="startPrideClimb(false)" class="btn w-full py-4 text-xl font-bold bg-rose-800 hover:bg-rose-700 border border-rose-500 text-white shadow-lg">\ud83d\uddfc \u9032\u5165\u50b2\u6162\u4e4b\u5854</button>
        <button onclick="startPrideClimb(true)" class="btn w-full py-4 text-xl font-bold bg-amber-800 hover:bg-amber-700 border border-amber-500 text-white shadow-lg">\ud83c\udfc6 \u6311\u6230\u6392\u540d\u6a21\u5f0f</button>
        ${rankBlock(player.prideRank, false)}
        ${player.classicMode ? '' : rankBlock(player.prideRankSherine, true)}
        <div class="text-slate-500 text-xs">\u6392\u540d\u6a21\u5f0f\u4e2d\u5373\u4f7f\u6301\u6709\u652f\u914d\u7b26\u4e5f\u7121\u6cd5\u4f7f\u7528\u50b3\u9001\u8853\u8207\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\uff1b\u56de\u6751\u6216\u64ca\u6557 100 \u5c64\u982d\u76ee\u6642\u7d50\u7b97\u3002${player.classicMode ? '' : '\u4e00\u822c\u8207\u5e2d\u7433\u7684\u4e16\u754c\u7684\u6392\u540d\u5404\u81ea\u7368\u7acb\u8a08\u7b97\u3002'}</div>`;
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
    if (!_sanctConsume(costId)) { logSys(`<span class="text-red-400">\u6c92\u6709 ${d0 ? d0.n : costId}\uff0c\u7121\u6cd5\u9032\u5165\u3002</span>`); return; }
    logSys(`<span class="text-amber-300">\u4f60\u4ea4\u51fa\u4e86 1 \u500b ${d0 ? d0.n : costId}\uff0c${mapKey === 'collapsed_elder_council_hall' ? '\u88ab\u50b3\u9001\u5230\u4e86 \u5d29\u58de\u7684\u9577\u8001\u6703\u8b70\u5ef3' : '\u8e0f\u5165\u4e86 ' + (mapKey === 'dark_elf_sanctuary' ? '\u9ed1\u6697\u5996\u7cbe\u8056\u5730' : '\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u8056\u5730')}\u2026\u2026</span>`);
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
            <p>\u300c\u55da\uff01\u55da\uff01\u55da\uff01\u2026\u2026\u4f60\u4e5f\u70ba\u4e86\u5632\u7b11\u6211\u7684\u611a\u8822\u800c\u4f86\u7684\u55ce\uff1f<br><br>\u5feb\u96e2\u958b\u5427\uff0c\u5df2\u7d93\u592a\u9072\u4e86\u3002\u300d</p>
            <p class="text-xs text-slate-400">\u6301\u6709\uff1a\u6b7b\u4ea1\u9a0e\u58eb\u4e4b\u66f8 ×${books}\uff0e\u5409\u723e\u5854\u65af\u7684\u5c01\u5370 ×${seals}\uff0e\u5b8c\u6574\u7684\u53ec\u559a\u7403 ×${orbs}</p>
            <div class="space-y-2 pt-2">
                <button class="w-full text-left px-3 py-2 rounded bg-indigo-900/60 hover:bg-indigo-800 border border-indigo-500/40 ${books < 1 ? 'opacity-50' : ''}" onclick="sanctuaryEnter('dark_elf_sanctuary','item_dk_book')">\u2694\ufe0f \u9032\u5165 \u9ed1\u6697\u5996\u7cbe\u8056\u5730</button>
                <button class="w-full text-left px-3 py-2 rounded bg-rose-900/60 hover:bg-rose-800 border border-rose-500/40 ${books < 1 ? 'opacity-50' : ''}" onclick="sanctuaryEnter('cursed_dark_elf_sanctuary','item_dk_book')">\ud83d\udc80 \u9032\u5165 \u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u8056\u5730</button>
                <button class="w-full text-left px-3 py-2 rounded bg-purple-900/60 hover:bg-purple-800 border border-purple-500/40 ${seals < 1 ? 'opacity-50' : ''}" onclick="sanctuaryEnter('collapsed_elder_council_hall','item_giltas_seal')">\ud83d\udc51 \u4ea4\u51fa \u5409\u723e\u5854\u65af\u7684\u5c01\u5370</button>
            </div>
            <p class="text-xs text-slate-500 pt-1">\u6311\u6230\u5409\u723e\u5854\u65af\u6642\u82e5\u8eab\u4e0a\u6301\u6709 \u5b8c\u6574\u7684\u53ec\u559a\u7403\uff1a\u6230\u6557\u56de\u6751\u5c07\u6d88\u8017 1 \u9846\uff0c\u5409\u723e\u5854\u65af\u7684 HP \u6703\u4fdd\u6301\u4e0d\u8b8a\uff08\u66ab\u505c\u56de\u8840\uff09\u76f4\u5230\u4f60\u518d\u6b21\u9032\u5165\uff1b\u6c92\u6709\u5b8c\u6574\u7684\u53ec\u559a\u7403\u5247\u91cd\u65b0\u9032\u5165\u5c07\u662f\u5168\u65b0\u7684\u5409\u723e\u5854\u65af\u3002</p>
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
                <div class="text-sm text-slate-200 leading-relaxed">Lv <span class="text-amber-300 font-bold">${r.lv}</span> \u9663\u4ea1${when ? `<span class="text-xs text-slate-500">\uff08${when}\uff09</span>` : ''}\u3000\u640d\u5931 <span class="text-red-300 font-bold">${(r.loss || 0).toLocaleString()}</span> \u7d93\u9a57<br>
                    <span class="text-xs text-slate-400">\u8cb7\u56de <span class="text-emerald-300 font-bold">${back.toLocaleString()}</span> \u7d93\u9a57\uff0850%\uff09\u30fb\u8cbb\u7528 <span class="text-yellow-300">${cost.toLocaleString()}</span> \u91d1\u5e63</span></div>
                <button class="btn ${ok ? 'bg-yellow-700 hover:bg-yellow-600 border-yellow-500' : 'bg-slate-600 border-slate-500 opacity-60 cursor-not-allowed'} py-2 px-4 font-bold shrink-0" ${ok ? '' : 'disabled'} onclick="arkataBuyback(${i})">\u8cb7\u56de</button>
            </div>`;
    }).join('');
    
    let lost = Array.isArray(player.pvpLostItems) ? player.pvpLostItems : [];
    let dia = (typeof pandoraGetSharedDiamonds === 'function') ? pandoraGetSharedDiamonds() : 0;
    let itemRows = lost.map((r, i) => {
        let d = r && r.item && DB.items[r.item.id];
        if (!d) return r && r.item ? `<div class="flex items-center gap-2 bg-slate-800/60 border border-slate-600 rounded p-3 text-sm text-slate-400"><img src="${AfkXver.ICON}" alt="" style="width:24px;height:24px;">${AfkXver.esc(AfkXver.nameOf(r.item.id))}<span class="text-red-500 text-xs font-bold">[\u7121\u6cd5\u4f7f\u7528]</span></div>` : '';
        let nm = (typeof getItemFullName === 'function') ? getItemFullName(r.item) : d.n;
        let cl = (typeof getItemColor === 'function') ? getItemColor(r.item) : 'text-white';
        let when = r.t ? new Date(r.t).toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
        let ok = dia >= ARKATA_REDEEM_COST;
        return `
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm leading-relaxed"><span class="${cl} font-bold">${nm}</span>${when ? `<span class="text-xs text-slate-500">\uff08${when} \u907a\u5931\uff09</span>` : ''}<br>
                    <span class="text-xs text-slate-400">\u8d16\u56de\u8cbb\u7528 <span class="text-sky-300 font-bold">${ARKATA_REDEEM_COST.toLocaleString()}</span> \u9f8d\u4e4b\u947d\u77f3</span></div>
                <button class="btn ${ok ? 'bg-sky-800 hover:bg-sky-700 border-sky-500' : 'bg-slate-600 border-slate-500 opacity-60 cursor-not-allowed'} py-2 px-4 font-bold shrink-0" ${ok ? '' : 'disabled'} onclick="arkataRedeemItem(${i})">\u8d16\u56de</button>
            </div>`;
    }).join('');
    el.innerHTML = `
        <div class="flex flex-col gap-3 p-1">
            <div class="text-slate-300 text-sm leading-relaxed">\u8056\u4f7f\u963f\u5361\u5854\uff1a\u901d\u8005\u5931\u53bb\u7684\u4e8b\u7269\u4e0d\u6703\u771f\u6b63\u6d88\u6563\u2014\u2014\u6211\u80fd\u4ee5\u8056\u5149\u70ba\u4f60\u51dd\u805a\u56de\u4f86\u3002</div>

            <div class="text-sky-300 font-bold text-sm border-b border-sky-900/60 pb-1">\u88dd\u5099\u8d16\u56de</div>
            <div class="text-xs text-slate-400">\u90aa\u60e1\u72c0\u614b\u4e0b\u6b7b\u4ea1\u907a\u5931\u7684\u88dd\u5099\u6703\u88ab\u8a18\u9304\uff1a${lost.length} / 5\uff08\u6eff 5 \u4ef6\u5f8c\u65b0\u7684\u907a\u5931\u6703\u64e0\u6389\u6700\u820a\u7684\u4e00\u7b46\uff09\u30fb\u6301\u6709\u9f8d\u4e4b\u947d\u77f3\uff1a<span class="text-sky-300">${dia.toLocaleString()}</span></div>
            ${itemRows || '<div class="text-slate-500 text-sm bg-slate-800/40 border border-slate-700 rounded p-4 text-center">\u76ee\u524d\u6c92\u6709\u907a\u5931\u7684\u88dd\u5099\u7d00\u9304\u3002</div>'}
            ${player.classicMode ? `
            <div class="text-amber-300 font-bold text-sm border-b border-amber-900/60 pb-1 mt-2">\u6b7b\u4ea1\u7d93\u9a57\u8cb7\u56de</div>
            <div class="text-xs text-slate-400">\u6bcf\u7b46\u6b7b\u4ea1\u7d00\u9304\u53ef\u82b1\u8cbb\u300c\u6b7b\u4ea1\u6642\u7b49\u7d1a×\u7b49\u7d1a×1000\u300d\u91d1\u5e63\uff0c\u53d6\u56de\u5be6\u969b\u640d\u5931\u7d93\u9a57\u7684\u4e00\u534a\u3002\u6b7b\u4ea1\u7d00\u9304\uff1a${log.length} / 10\uff08\u6eff 10 \u7b46\u5f8c\u65b0\u7684\u6b7b\u4ea1\u6703\u64e0\u6389\u6700\u820a\u7684\u4e00\u7b46\uff09\u30fb\u6301\u6709\u91d1\u5e63\uff1a<span class="text-yellow-300">${(player.gold || 0).toLocaleString()}</span></div>
            ${rows || '<div class="text-slate-500 text-sm bg-slate-800/40 border border-slate-700 rounded p-4 text-center">\u76ee\u524d\u6c92\u6709\u6b7b\u4ea1\u7d00\u9304\u3002\u9858\u8056\u5149\u6301\u7e8c\u7737\u9867\u4f60\u3002</div>'}` : ''}
        </div>`;
}
const ARKATA_REDEEM_COST = 1000;   


function arkataRedeemItem(i) {
    let list = Array.isArray(player.pvpLostItems) ? player.pvpLostItems : [];
    let rec = list[i];
    let host = document.getElementById('interaction-content');
    if (!rec || !rec.item || !DB.items[rec.item.id]) { if (host) renderArkataBuyback(host); return; }   
    if (typeof pandoraGetSharedDiamonds !== 'function' || typeof pandoraAdjustSharedDiamonds !== 'function') { logSys('<span class="text-red-400">\u9f8d\u4e4b\u947d\u77f3\u7cfb\u7d71\u5c1a\u672a\u8f09\u5165\uff0c\u8acb\u91cd\u65b0\u6574\u7406\u5f8c\u518d\u8a66\u3002</span>'); return; }
    if (pandoraGetSharedDiamonds() < ARKATA_REDEEM_COST) { logSys(`<span class="text-red-400">\u9f8d\u4e4b\u947d\u77f3\u4e0d\u8db3\uff08\u9700\u8981 ${ARKATA_REDEEM_COST.toLocaleString()}\uff09\u3002</span>`); return; }
    let pay = pandoraAdjustSharedDiamonds(-ARKATA_REDEEM_COST);
    if (!pay || !pay.ok) { logSys(`<span class="text-red-400">${(pay && pay.error) || '\u6263\u6b3e\u5931\u6557\uff0c\u8acb\u518d\u8a66\u4e00\u6b21\u3002'}</span>`); return; }
    let snap = JSON.parse(JSON.stringify(rec.item));
    list.splice(i, 1);   
    snap.uid = uid(); snap.cnt = 1; snap.lock = false; snap.junk = false;
    invAddOrStack(snap);
    if (typeof registerEquipObtained === 'function') registerEquipObtained(snap.id);   
    if (typeof auditTrackGain === 'function') auditTrackGain({ id: snap.id, cnt: 1 });
    let nm = (typeof getItemFullName === 'function') ? getItemFullName(snap) : (DB.items[snap.id] ? DB.items[snap.id].n : snap.id);
    logSys(`<span class="text-sky-300">\u8056\u4f7f\u963f\u5361\u5854\u4ee5\u8056\u5149\u70ba\u4f60\u5c0b\u56de\u4e86 <span class="font-bold">${nm}</span>\uff08\u82b1\u8cbb ${ARKATA_REDEEM_COST.toLocaleString()} \u9f8d\u4e4b\u947d\u77f3\uff09\u3002</span>`);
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
    if ((player.gold || 0) < cost) { logSys('\u91d1\u5e63\u4e0d\u8db3\uff0c\u7121\u6cd5\u8cb7\u56de\u7d93\u9a57\u3002'); return; }
    player.gold -= cost;
    log.splice(i, 1);   
    player.exp += back;
    checkLvUp();
    logSys(`<span class="text-emerald-300">\u8056\u4f7f\u963f\u5361\u5854\u70ba\u4f60\u51dd\u805a\u56de ${back.toLocaleString()} \u9ede\u7d93\u9a57\uff08\u82b1\u8cbb ${cost.toLocaleString()} \u91d1\u5e63\uff09\u3002</span>`);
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
                <span class="text-6xl mb-4">\ud83d\udea7</span>
                <span class="text-xl font-bold text-slate-400">\u7cfb\u7d71\u5efa\u7f6e\u4e2d</span>
                <span class="text-sm mt-2">\u6b64 NPC \u7684 [${npc.title}] \u529f\u80fd\u5c07\u5728\u5f8c\u7e8c\u7248\u672c\u958b\u653e\u3002</span>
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
        town.npcs.push({ id:id, n:'\u50ad\u5175\u516c\u6703', title:'\u5354\u529b', type:'ally', d:'\u50ad\u5175\u516c\u6703\u66ff\u4f60\u727d\u8d77\u547d\u904b\u7684\u7d72\u7dda\uff0c\u53ec\u559a\u5176\u4ed6\u5b58\u6a94\u4f4d\u7684\u89d2\u8272\u4e00\u8d77\u4f5c\u6230\uff0c\u4e26\u53ef\u7ba1\u7406\u51fa\u6230\u968a\u54e1\u7684\u88dd\u5099\u8207\u5c08\u5c6c\u4efb\u52d9\u3002' });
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
    let royalPlayer = !!npc._wanderer && (npc.avatar === '\u738b\u5b50' || npc.avatar === '\u516c\u4e3b');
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
    
    if (townId === 'town_pride') vis.push({ id: '_pride_entrance', n: '\u50b2\u6162\u4e4b\u5854', title: '\u5165\u53e3', _spr: '1148', _float: 'pride' });
    if (townId === 'town_rift') vis.push({ id: '_rift_entrance', n: '\u6642\u7a7a\u88c2\u75d5', title: '\u5165\u53e3', _spr: '1149', _float: 'rift' });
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
                '<div class="tn-label">' + nameHtml + '<span class="tn-title">[' + (npc.title || '\u73a9\u5bb6\u6536\u8cfc') + ']</span></div>' +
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
        if (npc._float === 'pride') el.onclick = () => openTownFloatWindow('\u50b2\u6162\u4e4b\u5854', '\u6392\u540d\u6311\u6230', renderPrideEntrance);
        else if (npc._float === 'rift') el.onclick = () => openTownFloatWindow('\u6642\u7a7a\u88c2\u75d5', '\u9032\u5165', renderRiftEntrance);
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
