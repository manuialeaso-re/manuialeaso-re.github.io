







'use strict';





const PET_BOOK = {
    
    '\u7267\u7f8a\u72ac':   { kind:'phys', tier:0, lv0:5, hp0:30, mp0:5,  hpUp:[5,8],  mpUp:[1,2], hpReg:5, mpReg:0, apm:50,    capm:0,     stun:0.58, cha:6,  evo:'\u9ad8\u7b49\u7267\u7f8a\u72ac', sk:[] },
    '\u8c93':       { kind:'mag',  tier:0, lv0:5, hp0:20, mp0:30, hpUp:[3,6],  mpUp:[3,5], hpReg:2, mpReg:5, apm:55.38, capm:51.43, stun:0.58, cha:6,  evo:'\u9ad8\u7b49\u8c93', sk:[{ n:'\u8c93\u5bd2\u51b7\u6230\u6144', mp:7, kind:'magic', d:[1,10], ele:'none', drainHalf:true }] },
    '\u718a':       { kind:'phys', tier:0, lv0:5, hp0:50, mp0:0,  hpUp:[8,15], mpUp:[1,2], hpReg:8, mpReg:0, apm:38.8,  capm:0,     stun:0.67, cha:6,  evo:'\u9ad8\u7b49\u718a', sk:[] },
    '\u675c\u8cd3\u72d7':   { kind:'phys', tier:0, lv0:5, hp0:20, mp0:5,  hpUp:[3,6],  mpUp:[1,2], hpReg:5, mpReg:0, apm:60,    capm:0,     stun:0.58, cha:6,  evo:'\u9ad8\u7b49\u675c\u8cd3\u72d7', sk:[] },
    '\u72fc':       { kind:'phys', tier:0, lv0:5, hp0:30, mp0:5,  hpUp:[3,8],  mpUp:[1,2], hpReg:5, mpReg:0, apm:57.6,  capm:0,     stun:0.58, cha:6,  evo:'\u9ad8\u7b49\u72fc', sk:[] },
    '\u6d63\u718a':     { kind:'mag',  tier:0, lv0:5, hp0:30, mp0:20, hpUp:[3,9],  mpUp:[2,4], hpReg:2, mpReg:5, apm:49.66, capm:72,    stun:0.58, cha:6,  evo:'\u9ad8\u7b49\u6d63\u718a', sk:[{ n:'\u6d63\u718a\u7de9\u901f\u8853', mp:15, kind:'debuff', debuff:'slow', acc:50 }] },
    '\u5c0f\u7375\u72ac':   { kind:'mag',  tier:0, lv0:5, hp0:30, mp0:20, hpUp:[4,8],  mpUp:[2,4], hpReg:2, mpReg:5, apm:60,    capm:43.64, stun:0.58, cha:6,  evo:'\u9ad8\u7b49\u5c0f\u7375\u72ac', sk:[{ n:'\u5c0f\u7375\u72ac\u5730\u7344\u4e4b\u7259', mp:6, kind:'magic', d:[1,15], ele:'earth' }] },
    '\u8056\u4f2f\u7d0d\u72ac': { kind:'mag',  tier:0, lv0:5, hp0:30, mp0:30, hpUp:[6,10], mpUp:[2,4], hpReg:2, mpReg:5, apm:40,    capm:38.92, stun:0.58, cha:6,  evo:'\u9ad8\u7b49\u8056\u4f2f\u7d0d\u72ac', sk:[{ n:'\u8056\u4f2f\u7d0d\u72ac\u98a8\u5203', mp:6, kind:'magic', d:[1,15], ele:'wind' }] },
    '\u72d0\u72f8':     { kind:'mag',  tier:0, lv0:5, hp0:15, mp0:30, hpUp:[3,9],  mpUp:[2,3], hpReg:2, mpReg:5, apm:48,    capm:40,    stun:0.58, cha:6,  evo:'\u9ad8\u7b49\u72d0\u72f8', sk:[{ n:'\u72d0\u72f8\u706b\u7bad', mp:6, kind:'magic', d:[1,15], ele:'fire' }] },
    '\u66b4\u8d70\u5154':   { kind:'mag',  tier:0, lv0:5, hp0:20, mp0:30, hpUp:[3,8],  mpUp:[2,5], hpReg:2, mpReg:5, apm:51.43, capm:51.43, stun:0.58, cha:6,  evo:'\u9ad8\u7b49\u66b4\u8d70\u5154', sk:[{ n:'\u66b4\u8d70\u5154\u51b0\u9310', mp:8, kind:'magic', d:[1,20], ele:'water' }] },
    '\u54c8\u58eb\u5947':   { kind:'phys', tier:0, lv0:5, hp0:50, mp0:5,  hpUp:[8,12], mpUp:[1,2], hpReg:5, mpReg:0, apm:55.38, capm:0,     stun:0.5,  cha:6,  evo:'\u9ad8\u7b49\u54c8\u58eb\u5947', sk:[] },
    '\u67ef\u5229':     { kind:'phys', tier:0, lv0:5, hp0:40, mp0:5,  hpUp:[8,11], mpUp:[3,4], hpReg:5, mpReg:0, apm:60,    capm:0,     stun:0.54, cha:6,  evo:'\u9ad8\u7b49\u67ef\u5229', sk:[] },
    '\u864e\u7537':     { kind:'spec', tier:0, lv0:5, hp0:40, mp0:5,  hpUp:[8,14], mpUp:[3,5], hpReg:5, mpReg:0, apm:72,    capm:0,     stun:0.58, cha:12, evo:'\u771f\u2027\u864e\u7537', sk:[] },
    '\u9ad8\u9e97\u5e7c\u72ac': { kind:'spec', tier:0, lv0:5, hp0:30, mp0:30, hpUp:[3,6],  mpUp:[3,5], hpReg:5, mpReg:5, apm:45,    capm:51.43, stun:0.58, cha:12, evo:'\u9ad8\u9e97\u72ac', sk:[{ n:'\u760b\u72c2\u54ac\u64ca', mp:10, kind:'magic', d:[2,10], ele:'none' }] },
    '\u888b\u9f20':     { kind:'spec', tier:0, lv0:5, hp0:25, mp0:5,  hpUp:[3,8],  mpUp:[2,5], hpReg:2, mpReg:3, apm:90,    capm:72,    stun:0.58, cha:12, drPierce:0.35, evo:'\u9ad8\u7b49\u888b\u9f20', sk:[{ n:'\u888b\u9f20\u706b\u7130\u62f3', mp:6, kind:'magic', d:[1,18], ele:'fire' }] },
    '\u718a\u8c93':     { kind:'spec', tier:0, lv0:5, hp0:30, mp0:10, hpUp:[8,11], mpUp:[2,4], hpReg:2, mpReg:3, apm:60,    capm:68.57, stun:0.58, cha:12, evo:'\u9ad8\u7b49\u718a\u8c93', sk:[{ n:'\u718a\u8c93\u7206\u64ca', mp:9, kind:'extra', crit:true, add:0 }] },
    '\u7334\u5b50':     { kind:'spec', tier:0, lv0:5, hp0:30, mp0:30, hpUp:[3,8],  mpUp:[3,5], hpReg:2, mpReg:3, apm:51.43, capm:51.43, stun:0.58, cha:12, evo:'\u8d85\u7d1a\u7334\u5b50', sk:[{ n:'\u7334\u5b50\u6c23\u529f\u6ce2', mp:8, kind:'magic', d:[1,20], ele:'none' }] },
    '\u9811\u76ae\u9f8d':   { kind:'spec', tier:0, lv0:5, hp0:40, mp0:10, hpUp:[8,14], mpUp:[3,5], hpReg:5, mpReg:8, apm:53.33, capm:48,    stun:0.58, cha:15, evo:'\u9ad8\u7b49\u9811\u76ae\u9f8d', sk:[{ n:'\u9811\u76ae\u9f8d\u706b\u7403', mp:10, kind:'magic', d:[2,10], ele:'fire' }] },
    '\u6dd8\u6c23\u9f8d':   { kind:'spec', tier:0, lv0:5, hp0:40, mp0:10, hpUp:[8,14], mpUp:[3,5], hpReg:8, mpReg:1, apm:60,    capm:0,     stun:0.58, cha:15, evo:'\u9ad8\u7b49\u6dd8\u6c23\u9f8d', sk:[] },
    
    '\u9ad8\u7b49\u7267\u7f8a\u72ac':   { kind:'phys', tier:1, lv0:1, hpUp:[5,8],   mpUp:[1,2], hpReg:8,  mpReg:0,  apm:55.38, capm:0,     stun:0.58, cha:6,  evo:null, sk:[] },
    '\u9ad8\u7b49\u8c93':       { kind:'mag',  tier:1, lv0:1, hpUp:[3,6],   mpUp:[3,5], hpReg:2,  mpReg:10, apm:57.6,  capm:51.43, stun:0.58, cha:6,  evo:null, sk:[{ n:'\u9ad8\u7b49\u8c93\u5bd2\u51b7\u6230\u6144', mp:10, kind:'magic', d:[2,10], ele:'none', drainHalf:true }] },
    '\u9ad8\u7b49\u718a':       { kind:'phys', tier:1, lv0:1, hpUp:[10,15], mpUp:[1,2], hpReg:10, mpReg:0,  apm:45,    capm:0,     stun:0.58, cha:6,  evo:null, sk:[] },
    '\u9ad8\u7b49\u675c\u8cd3\u72d7':   { kind:'phys', tier:1, lv0:1, hpUp:[4,6],   mpUp:[1,2], hpReg:8,  mpReg:0,  apm:65.45, capm:0,     stun:0.58, cha:6,  evo:null, sk:[] },
    '\u9ad8\u7b49\u72fc':       { kind:'phys', tier:1, lv0:1, hpUp:[3,9],   mpUp:[1,2], hpReg:8,  mpReg:0,  apm:65.45, capm:0,     stun:0.58, cha:6,  evo:null, sk:[] },
    '\u9ad8\u7b49\u6d63\u718a':     { kind:'mag',  tier:1, lv0:1, hpUp:[5,9],   mpUp:[3,5], hpReg:2,  mpReg:5,  apm:65.45, capm:80,    stun:0.58, cha:6,  evo:null, sk:[{ n:'\u9ad8\u7b49\u6d63\u718a\u5f31\u5316\u8853', mp:5, kind:'debuff', debuff:'weaken', w:30, acc:60 }, { n:'\u9ad8\u7b49\u6d63\u718a\u75be\u75c5\u8853', mp:10, kind:'debuff', debuff:'disease', w:30, acc:55 }, { n:'\u9ad8\u7b49\u6d63\u718a\u7de9\u901f\u8853', mp:15, kind:'debuff', debuff:'slow', w:50, acc:50 }] },
    '\u9ad8\u7b49\u5c0f\u7375\u72ac':   { kind:'mag',  tier:1, lv0:1, hpUp:[4,8],   mpUp:[2,4], hpReg:2,  mpReg:8,  apm:60,    capm:53.33, stun:0.58, cha:6,  evo:null, sk:[{ n:'\u9ad8\u7b49\u5c0f\u7375\u72ac\u5730\u7344\u4e4b\u7259', mp:10, kind:'magic', d:[2,15], ele:'earth' }] },
    '\u9ad8\u7b49\u8056\u4f2f\u7d0d\u72ac': { kind:'mag',  tier:1, lv0:1, hpUp:[6,10],  mpUp:[2,4], hpReg:2,  mpReg:8,  apm:55.38, capm:48,    stun:0.58, cha:6,  evo:null, sk:[{ n:'\u9ad8\u7b49\u8056\u4f2f\u7d0d\u72ac\u98a8\u5203', mp:10, kind:'magic', d:[2,15], ele:'wind' }] },
    '\u9ad8\u7b49\u72d0\u72f8':     { kind:'mag',  tier:1, lv0:1, hpUp:[3,9],   mpUp:[2,4], hpReg:2,  mpReg:8,  apm:49.66, capm:48,    stun:0.5,  cha:6,  evo:null, sk:[{ n:'\u9ad8\u7b49\u72d0\u72f8\u706b\u7bad', mp:10, kind:'magic', d:[2,15], ele:'fire' }] },
    '\u9ad8\u7b49\u66b4\u8d70\u5154':   { kind:'mag',  tier:1, lv0:1, hpUp:[3,8],   mpUp:[2,5], hpReg:2,  mpReg:10, apm:55.38, capm:51.43, stun:0.58, cha:6,  evo:null, sk:[{ n:'\u9ad8\u7b49\u66b4\u8d70\u5154\u51b0\u9310', mp:15, kind:'magic', d:[2,20], ele:'water' }] },
    '\u9ad8\u7b49\u54c8\u58eb\u5947':   { kind:'phys', tier:1, lv0:1, hpUp:[10,15], mpUp:[1,2], hpReg:8,  mpReg:0,  apm:55.38, capm:0,     stun:0.5,  cha:6,  evo:null, sk:[] },
    '\u9ad8\u7b49\u67ef\u5229':     { kind:'phys', tier:1, lv0:1, hpUp:[10,14], mpUp:[3,4], hpReg:8,  mpReg:0,  apm:60,    capm:0,     stun:0.54, cha:6,  evo:null, sk:[] },
    '\u771f\u2027\u864e\u7537':     { kind:'spec', tier:1, lv0:1, hpUp:[10,15], mpUp:[3,5], hpReg:5,  mpReg:5,  apm:72,    capm:60,    stun:0.58, cha:12, evo:null, sk:[{ n:'\u7206\u88c2\u52fe\u722a', mp:5, kind:'extra', add:5 }] },
    '\u9ad8\u9e97\u72ac':       { kind:'spec', tier:1, lv0:1, hpUp:[3,8],   mpUp:[3,5], hpReg:2,  mpReg:10, apm:60,    capm:51.43, stun:0.58, cha:12, evo:null, sk:[{ n:'\u760b\u72c2\u54ac\u64ca', mp:10, kind:'magic', d:[2,10], ele:'none', w:50 }, { n:'\u6c6a\u6c6a\u54ac\u64ca', mp:10, kind:'magic', d:[3,10], ele:'none', w:50 }] },
    '\u9ad8\u7b49\u888b\u9f20':     { kind:'spec', tier:1, lv0:1, hpUp:[3,8],   mpUp:[3,5], hpReg:2,  mpReg:5,  apm:90,    capm:72,    stun:0.58, cha:12, drPierce:0.35, evo:null, sk:[{ n:'\u9ad8\u7b49\u888b\u9f20\u706b\u7130\u62f3', mp:12, kind:'magic', d:[2,18], ele:'fire' }] },
    '\u9ad8\u7b49\u718a\u8c93':     { kind:'spec', tier:1, lv0:1, hpUp:[8,16],  mpUp:[2,4], hpReg:2,  mpReg:5,  apm:60,    capm:68.57, stun:0.58, cha:12, evo:null, sk:[{ n:'\u9ad8\u7b49\u718a\u8c93\u7206\u64ca', mp:18, kind:'extra', crit:true, add:10 }] },
    '\u8d85\u7d1a\u7334\u5b50':     { kind:'spec', tier:1, lv0:1, hpUp:[3,8],   mpUp:[3,5], hpReg:2,  mpReg:5,  apm:51.43, capm:51.43, stun:0.58, cha:12, evo:null, sk:[{ n:'\u8d85\u7d1a\u7334\u5b50\u6c23\u529f\u6ce2', mp:15, kind:'magic', d:[2,20], ele:'none' }] },
    '\u9ad8\u7b49\u9811\u76ae\u9f8d':   { kind:'spec', tier:1, lv0:1, hpUp:[10,15], mpUp:[3,5], hpReg:5,  mpReg:8,  apm:55.38, capm:51.43, stun:0.58, cha:15, evo:null, sk:[{ n:'\u9811\u76ae\u9f8d\u706b\u7403', mp:10, kind:'magic', d:[2,10], ele:'fire', w:50 }, { n:'\u9811\u76ae\u9f8d\u5927\u706b\u7403', mp:12, kind:'magic', d:[2,12], ele:'fire', w:50 }] },
    '\u9ad8\u7b49\u6dd8\u6c23\u9f8d':   { kind:'spec', tier:1, lv0:1, hpUp:[10,15], mpUp:[3,5], hpReg:8,  mpReg:1,  apm:65.45, capm:0,     stun:0.58, cha:15, evo:null, sk:[] },
    
    '\u9ec3\u91d1\u9f8d':       { kind:'spec', tier:2, lv0:1, hpUp:[8,12],  mpUp:[2,4], hpReg:8,  mpReg:4,  apm:72,    capm:45,    stun:0.58, cha:20, evo:null, sk:[{ n:'\u706b\u7130\u5674\u5c04', mp:15, kind:'magic', d:[1,15], ele:'fire', aoe:true, w:50 }, { n:'\u706b\u7403', mp:10, kind:'magic', d:[2,10], ele:'fire', w:50 }] },
    
    '\u5384\u904b\u8725\u8734': { kind:'spec', tier:0, goldenAtk:1.60, goldenMagic:1.60, lv0:5, hp0:150, mp0:40, hpUp:[12,24], mpUp:[5,8],  hpReg:15, mpReg:10, apm:72, capm:48, stun:0.58, cha:15, evo:null, sk:[{ n:'\u706b\u7130\u5674\u5c04', mp:20, kind:'magic', d:[1,25], ele:'fire',  aoe:true, w:90 }, { n:'\u708e\u722a', mp:0, kind:'dot', dot:'burn',   dps:10, dur:6, w:10 }] },
    '\u707d\u5384\u8725\u8734': { kind:'spec', tier:0, goldenAtk:2.05, goldenMagic:2.05, acMod:-5, mrBonus:20, lv0:5, hp0:160, mp0:20, hpUp:[12,26], mpUp:[5,7],  hpReg:15, mpReg:10, apm:60, capm:48, stun:0.50, cha:15, evo:null, sk:[{ n:'\u5927\u5730\u9707\u88c2', mp:20, kind:'magic', d:[1,25], ele:'earth', aoe:true, w:90 }, { n:'\u5805\u786c', mp:0, kind:'selfbuff', dr:10, dur:6, w:10 }] },
    '\u7834\u6ec5\u8725\u8734': { kind:'spec', tier:0, goldenAtk:2.10, goldenMagic:1.05, drPierce:0.35, lv0:5, hp0:150, mp0:40, hpUp:[12,22], mpUp:[5,7],  hpReg:15, mpReg:10, apm:90, capm:48, stun:0.58, cha:15, evo:null, sk:[{ n:'\u9f8d\u6372\u98a8', mp:20, kind:'magic', d:[1,25], ele:'wind',  aoe:true, w:90 }, { n:'\u98a8\u5203', mp:0, kind:'dot', dot:'bleed',  dps:10, dur:6, w:10 }] },
    '\u8a5b\u5492\u8725\u8734': { kind:'spec', tier:0, goldenAtk:1.35, goldenMagic:2.60, lv0:5, hp0:120, mp0:60, hpUp:[10,20], mpUp:[6,10], hpReg:10, mpReg:15, apm:60, capm:48, stun:0.58, cha:15, evo:null, sk:[{ n:'\u51b0\u96ea\u66b4', mp:20, kind:'magic', d:[1,25], ele:'water', aoe:true, freezeCh:3, w:90 }, { n:'\u6c59\u6fc1', mp:0, kind:'dot', dot:'poison', dps:10, dur:6, w:10 }] }
};
const PET_KIND_WEIGHT = { phys: 4, spec: 3, mag: 2 };   
const PET_KIND_LABEL = { phys: '\u7269\u7406\u578b', spec: '\u7279\u6b8a\u578b', mag: '\u9b54\u6cd5\u578b' };
const PET_STORAGE_MAX = 60;     
const PET_CARRY_MAX = 4;      


const PET_LURES = {
    lure_general:  { n: '\u4e00\u822c\u8a98\u6355',     mobs: { '\u72fc':'\u72fc', '\u7267\u7f8a\u72ac':'\u7267\u7f8a\u72ac', '\u675c\u8cd3\u72d7':'\u675c\u8cd3\u72d7', '\u54c8\u58eb\u5947':'\u54c8\u58eb\u5947', '\u718a':'\u718a', '\u8c93':'\u8c93', '\u6d63\u718a':'\u6d63\u718a', '\u8056\u4f2f\u7d0d\u72ac':'\u8056\u4f2f\u7d0d\u72ac', '\u72d0\u72f8':'\u72d0\u72f8', '\u5c0f\u7375\u72ac':'\u5c0f\u7375\u72ac', '\u67ef\u5229':'\u67ef\u5229' } },   
    lure_rabbit:   { n: '\u66b4\u8d70\u5154\u8a98\u6355',   mobs: { '\u66b4\u8d70\u5154':'\u66b4\u8d70\u5154' } },
    lure_tiger:    { n: '\u864e\u7537\u8a98\u6355',     mobs: { '\u8001\u864e':'\u864e\u7537' } },
    lure_kangaroo: { n: '\u888b\u9f20\u8a98\u6355',     mobs: { '\u888b\u9f20':'\u888b\u9f20' } },
    lure_panda:    { n: '\u718a\u8c93\u8a98\u6355',     mobs: { '\u718a\u8c93':'\u718a\u8c93' } },
    lure_monkey:   { n: '\u7334\u5b50\u8a98\u6355',     mobs: { '\u7334\u5b50':'\u7334\u5b50' } },
    lure_koreadog: { n: '\u9ad8\u9e97\u5e7c\u72ac\u8a98\u6355', mobs: { '\u9ad8\u9e97\u5e7c\u72ac':'\u9ad8\u9e97\u5e7c\u72ac' } }
};





const _PET_G = {
    phys: { atk0:3, atkG:0.52, hit0:6, hitG:0.55, acDiv:2,   acTier:3, drDiv:10, drTier:2, erDiv:5, erCap:25, mr0:10, mrG:0.35, mrTier:4, mrCap:70,  skillG:0.55 },
    spec: { atk0:2, atkG:0.40, hit0:5, hitG:0.50, acDiv:2.7, acTier:2, drDiv:14, drTier:1, erDiv:6, erCap:20, mr0:18, mrG:0.55, mrTier:6, mrCap:95,  skillG:0.65 },
    mag:  { atk0:1, atkG:0.27, hit0:3, hitG:0.42, acDiv:3.4, acTier:1, drDiv:20, drTier:0, erDiv:8, erCap:15, mr0:25, mrG:0.75, mrTier:8, mrCap:120, skillG:0.85 }
};

const PET_DMG_TUNE = { basic: 1.20, skill: 1.10 };
const PET_TIER_DMG_MULT = [1.14, 1.46, 1.00];   
const PET_HIT_TUNE = 5;                         
function _petClamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function _petPowerCurve(def, lv) {
    let g = _PET_G[def.kind], t = def.tier || 0;
    let speedMul = _petClamp(Math.sqrt(60 / Math.max(1, def.apm)), 0.80, 1.25);
    let hpAvg = ((def.hpUp && def.hpUp[0]) || 0) / 2 + ((def.hpUp && def.hpUp[1]) || 0) / 2;
    let oldDurableMul = hpAvg <= 5 ? 1.05 : (hpAvg <= 8 ? 1 : (hpAvg <= 11 ? 0.92 : 0.85));
    let durableMul = t === 2 ? oldDurableMul : 1;
    let skills = def.sk || [];
    let hasMagic = skills.some(s => s.kind === 'magic');
    let hasExtra = skills.some(s => s.kind === 'extra');
    let hasDebuff = skills.some(s => s.kind === 'debuff');
    let skillMul = !skills.length ? 1.08 : (hasMagic ? 0.72 : (hasExtra ? 0.85 : (hasDebuff ? 0.98 : 1)));
    let tierAtk = [1, 1.18, 1.35][t] || 1;
    let castMul = def.capm > 0 ? _petClamp(Math.sqrt(50 / def.capm), 0.80, 1.25) : 1;
    let skillTier = [1, 1.15, 1.25][t] || 1;
    return { avgAtk: Math.max(1, (g.atk0 + lv * g.atkG) * speedMul * durableMul * skillMul * tierAtk * PET_DMG_TUNE.basic),
        skillFlat: Math.floor(lv * g.skillG * castMul * skillTier * PET_DMG_TUNE.skill) };
}
function petDerive(p) {
    let def = PET_BOOK[p.form]; if (!def) return null;
    let g = _PET_G[def.kind], lv = p.lv || 1, t = def.tier || 0;
    let hpAvg = ((def.hpUp && def.hpUp[0]) || 0) / 2 + ((def.hpUp && def.hpUp[1]) || 0) / 2;
    
    const survivalDmgMult = hpAvg <= 5 ? 1.25 : (hpAvg <= 8 ? 1.08 : (hpAvg <= 11 ? 0.90 : 0.75));
    let hpAc = hpAvg > 11 ? -2 : (hpAvg > 8 ? -1 : (hpAvg <= 5 ? 1 : 0));
    let hpDr = hpAvg > 11 ? 2 : (hpAvg > 8 ? 1 : 0);
    let power = _petPowerCurve(def, lv);
    if ((def.goldenAtk || def.goldenMagic) && PET_BOOK['\u9ec3\u91d1\u9f8d']) {
        let golden = _petPowerCurve(PET_BOOK['\u9ec3\u91d1\u9f8d'], lv);
        if (def.goldenAtk) power.avgAtk = Math.max(power.avgAtk, golden.avgAtk);
        if (def.goldenMagic) power.skillFlat = Math.max(power.skillFlat, golden.skillFlat);
    }
    let avgAtk = power.avgAtk;
    let flat = Math.floor(avgAtk * 0.35), dice = Math.max(1, Math.ceil(avgAtk * 1.30));
    let speedHit = _petClamp(Math.round((60 - def.apm) / 12), -3, 3);
    let elite = t === 2 ? { hit:2, ac:-4, dr:2, mr:10 } : { hit:0, ac:0, dr:0, mr:0 };
    let mr = g.mr0 + Math.floor(lv * g.mrG) + t * g.mrTier + elite.mr;
    
    let _ga = (p.eq && p.eq.arm) ? DB.items[p.eq.arm.id] : null;
    let _gaEn = _ga ? capEn(p.eq.arm.en || 0, _ga) : 0;
    let _gAc = _ga ? (_ga.petAc || 0) + _gaEn : 0;
    let _gInt = _ga ? (_ga.petInt || 0) : 0;
    let _gWis = _ga ? (_ga.petWis || 0) : 0;
    return {
        kind: def.kind, tier: t,
        dice: dice,
        flat: flat,
        attackMult: Math.max(1, def.goldenAtk || 1),
        magicMult: Math.max(1, def.goldenMagic || 1),
        drPierce: Math.max(0, Math.min(0.95, def.drPierce || 0)),
        damageMult: ((def.goldenAtk || def.goldenMagic) ? 1 : (t === 2 ? 1 : (PET_TIER_DMG_MULT[t] || 1) * survivalDmgMult)) * petMasteryDmgMult(),   
        hit: Math.floor((g.hit0 + Math.floor(lv * g.hitG) + speedHit + t * 3 + elite.hit + PET_HIT_TUNE) * petMasteryHitMult()),   
        skillFlat: power.skillFlat + _gInt + (typeof petAuraSum === 'function' ? petAuraSum('petMdmgAll') : 0),   
        ac: 10 - Math.floor(lv / g.acDiv) - t * g.acTier + hpAc + elite.ac + (def.acMod || 0) - _gAc,
        dr: Math.floor(lv / g.drDiv) + t * g.drTier + hpDr + elite.dr,
        er: Math.min(g.erCap, Math.floor(lv / g.erDiv)),                
        mr: Math.min(t === 2 ? 110 : g.mrCap, mr + (def.mrBonus || 0)) + (_ga ? (_ga.petMr || 0) : 0),
        mmpBonus: _gWis * 5,                                            
        mpRegBonus: _gWis + (typeof petAuraSum === 'function' ? petAuraSum('petMpRAll') : 0),   
        atkItv: Math.max(3, Math.round(600 / def.apm)),                 
        castItv: def.capm > 0 ? Math.max(5, Math.round(600 / def.capm)) : 0,
        stunTicks: Math.round((def.stun || 0.58) * 10)
    };
}
function petExpReq(lv) { return Math.max(1, Math.floor(getExpReq(lv) / 10)); }   
const PET_EXP_REQ_VERSION = 3;
function petMigrateExpReqV3(p) {   
    if (!p || (p.expReqV || 0) >= PET_EXP_REQ_VERSION) return false;
    let lv = Math.max(1, Math.min(100, Math.floor(p.lv || 1)));
    if (lv >= 100) p.exp = 0;
    else if (lv >= 70) {
        let oldReq = Math.max(1, Math.floor(_expReqClassicV2(lv) / 10));
        let newReq = petExpReq(lv);
        p.exp = Math.min(Math.floor(Math.max(0, p.exp || 0) / oldReq * newReq), newReq - 1);
    }
    p.expReqV = PET_EXP_REQ_VERSION;
    return true;
}
function petCharmCombatBonus(owner = player) {
    
    
    let cha = Math.max(0, (owner && owner.d && owner.d.cha) || 0);
    let v = Math.floor(cha * 0.10);
    return { dmg: v, hit: v };
}


function petMasteryOn()        { return (typeof hasMastery === 'function') && hasMastery('k_royal_pet'); }
function petMasteryDmgMult()   { return petMasteryOn() ? 1.5 : 1; }   
function petMasteryHitMult()   { return petMasteryOn() ? 1.5 : 1; }   
function petMasteryTakenMult() { return petMasteryOn() ? 0.5 : 1; }   

function petArmorDmgReduceMult(p) { let a = p && p.eq && p.eq.arm; let d = a ? DB.items[a.id] : null; return (d && d.petDmgReduce) ? Math.max(0, 1 - d.petDmgReduce) : 1; }

const _petAuraSnap = new WeakMap();    
function _petAuraVals(c, field) {   
    let eq = c.eq, items = DB.items, sn = _petAuraSnap.get(c), ok = !!(sn && sn.eq === eq && sn.items === items);
    if (ok) { let i = 0, keys = sn.keys, ents = sn.ents, ids = sn.ids, defs = sn.defs; for (let k in eq) { let e = eq[k]; if (keys[i] !== k || ents[i] !== e || (e && (ids[i] !== e.id || (defs[i] == null && items[e.id] != null)))) { ok = false; break; } i++; } if (ok && i !== keys.length) ok = false; }
    if (!ok) { sn = { eq: eq, items: items, keys: [], ents: [], ids: [], defs: [], vals: Object.create(null) }; for (let k in eq) { let e = eq[k]; sn.keys.push(k); sn.ents.push(e); sn.ids.push(e ? e.id : undefined); sn.defs.push(e ? items[e.id] : undefined); } _petAuraSnap.set(c, sn); }
    let v = sn.vals[field];
    if (!v) { v = []; for (let i = 0; i < sn.defs.length; i++) { let d = sn.defs[i]; if (sn.ents[i] && d && d[field]) v.push(d[field]); } sn.vals[field] = v; }
    return v;
}
const _petAuraTick = { t: -1, sig: -1, m: Object.create(null) };    
function petAuraSum(field) {
    let _live = typeof state !== 'undefined' && state && (state.inTick || state.ff) && typeof player !== 'undefined' && player, _sig = 0;
    if (_live) {   
        let al = GiranPartyView.combatAllies(); _sig = al.length * 64; for (let i = 0; i < al.length; i++) if (al[i] && !al[i]._downed) _sig++;
        if (_petAuraTick.t !== state.ticks || _petAuraTick.sig !== _sig) { _petAuraTick.t = state.ticks; _petAuraTick.sig = _sig; _petAuraTick.m = Object.create(null); }
        let c0 = _petAuraTick.m[field]; if (c0 !== undefined) return c0;
    }
    let s = 0;
    let _scan = function (c) { if (!c || !c.eq) return; let v = _petAuraVals(c, field); for (let i = 0; i < v.length; i++) s += v[i]; };    
    if (typeof player !== 'undefined' && player) { _scan(player); GiranPartyView.combatAllies().forEach(a => { if (a && !a._downed) _scan(a); }); }
    if (_live) _petAuraTick.m[field] = s;
    return s;
}

function petMhpEff(p) { return Math.max(1, (p && p.mhp || 1) + petAuraSum('petHpAll')); }
function petRandomPhysicalDr(p, d) {
    let k = (d && d.kind) || ((p && PET_BOOK[p.form]) || {}).kind || 'mag';
    let div = k === 'phys' ? 3 : (k === 'spec' ? 4 : 5);
    let teamAc = (typeof teamAcBonus === 'function') ? teamAcBonus(p, true) : 0;
    let max = Math.floor(Math.max(0, 10 - ((d && d.ac) || 0) + teamAc) / div);
    let min = Math.floor(max / 3);
    return min + Math.floor(Math.random() * (max - min + 1));
}


const _petPlayback = new WeakMap();
function _petStartPose(p, event) {
    p._animAct = event;
    _petPlayback.set(p, { event, started: null, frame: -1, readable: false, next: null });
}
function _petAnimAct(o, k, faceUid) {
    if (!o || document.hidden || (state.ff && !window.GiranCombat?.inWorld())) return;
    if (faceUid !== undefined) {
        o._faceMobUid = faceUid;
        const actor = window.GiranCombat?.point(o);
        const victim = actor && GiranCombat.point(mapState.mobs.find(m => m?.uid === faceUid));
        if (victim && !actor.step) {
            const heading = GiranGeometry.directions.findIndex(([x,y]) => x === Math.sign(victim.x-actor.x) && y === Math.sign(victim.y-actor.y));
            if (heading >= 0) actor.heading = heading;
        }
    }
    const event = { k, t: Date.now() };
    const active = _petPlayback.get(o);
    if (k !== 'death' && active && active.event === o._animAct && (!active.readable || active.next) && event.t-active.event.t < 2000) {
        if (k !== active.event.k && (!active.next || (active.next.k === 'hurt' && k !== 'hurt'))) active.next = event;
        return;
    }
    _petStartPose(o, event);
}


const PET_ROSTER_KEY = 'fb5_pet_roster';
let _petRoster = [];            
let _petRosterKey = null;       
let _petRosterDirty = false;
let _petReleasedUids = {};      



let _petPendingAddUids = {};
function _petBucketKey() { return PET_ROSTER_KEY + (typeof modeSuffix === 'function' ? modeSuffix(!!(player && player.classicMode), false) : ''); }


let _petStampLast = 0;
let _petStampSalt = Math.floor(Math.random() * 256);
try { if (typeof crypto !== 'undefined' && crypto.getRandomValues) { let _ps = new Uint16Array(1); crypto.getRandomValues(_ps); _petStampSalt = _ps[0] % 256; } } catch (e) {}
function _petNowStamp() {
    let _slotBits = Math.max(0, Math.min(3, (Number(currentSlot) || 1) - 1));
    let n = Date.now() * 1024 + _petStampSalt * 4 + _slotBits;   
    if (n <= _petStampLast) n = _petStampLast + 1;
    _petStampLast = n;
    return n;
}



function _petOwnerKeyFor(p) {
    if (!p || !p.cls || !p.enSeed) return '';
    return 'char:' + String(p.enSeed);
}
function _petCurrentOwnerKey() { return _petOwnerKeyFor(typeof player !== 'undefined' ? player : null); }
function _petOutStateKey(p) {
    if (!p) return '';
    if (p.outOwner) return String(p.outOwner);
    return (p.outSlot != null) ? ('legacy-slot:' + String(p.outSlot)) : '';
}
function _petRosterRead(key) {
    try {
        let raw = _lzGet(key);
        if (raw == null) return [];
        let un = _saveUnwrap(raw);
        if (!un.ok) { console.warn('petRoster \u7c3d\u7ae0\u4e0d\u7b26\uff0c\u62d2\u8b80'); return null; }   
        let arr = JSON.parse(un.payload);
        return Array.isArray(arr) ? arr : [];
    } catch (e) { console.warn('petRoster \u89e3\u6790\u5931\u6557', e); return null; }
}
let _petAliens = [];   
function petAliens() { petRoster(); return _petAliens; }
const _PET_KEYS = ['uid','form','lv','exp','expReqV','mhp','mmp','hp','mp','outOwner','outSlot','outV','out','eq','eqV','v3','v3V','potPct','name','locked'];
function _petKeepExtra(p) { let x = null; Object.keys(p).forEach(k => { if (k[0] !== '_' && !_PET_KEYS.includes(k)) (x = x || {})[k] = p[k]; }); if (x) p._xf = x; }
function _petAlienGear(p) {   
    delete p._xeq;
    if (!p.eq) return;
    for (let k of Object.keys(p.eq)) { let g = p.eq[k]; if (!g || !g.id) { delete p.eq[k]; continue; } if (!DB.items[g.id] && !(window.AfkXver && AfkXver.known(g.id))) { (p._xeq = p._xeq || {})[k] = g; delete p.eq[k]; } }
    if (!p.eq.wpn && !p.eq.arm) delete p.eq;
}
function petRoster() {
    if (typeof player === 'undefined' || !player) return _petRoster;
    let key = _petBucketKey();
    if (_petRosterKey !== key) {
        let arr = _petRosterRead(key);
        if (arr === null) { try { let bak = _petRosterRead(key + '_bak'); if (bak !== null) arr = bak; } catch (e) {} }
        _petAliens = (arr || []).filter(p => p && !PET_BOOK[p.form]);
        _petRoster = (arr || []).filter(p => p && PET_BOOK[p.form]);
        _petRoster.forEach(_petKeepExtra);
        _petRoster.forEach(p => {
            if (window.GiranAtlas?.archiveActor(p)) { p.eqV = _petNowStamp(); _petRosterDirty = true; }
            if (petMigrateExpReqV3(p)) _petRosterDirty = true;
            
            
            
            if ((p.hp || 0) <= 0 && !p._downed) p.hp = 1;
            p.locked = !!p.locked;
            if (p.eq) {   
                _petAlienGear(p);
            }
            
            
            if (!p.outOwner && (p.outSlot != null || p.out)) {
                p.outOwner = null; p.outSlot = null; p.outV = _petNowStamp(); _petRosterDirty = true;
            }
            if (p.outOwner) p.outOwner = String(p.outOwner);
            if (p.outSlot != null) p.outSlot = String(p.outSlot); else p.outSlot = null;
            delete p.out;
            p.eqV = p.eqV || 0; p.outV = p.outV || 0;   
        });
        _petRosterKey = key;
        _petEnforceCarry(true);   
    }
    return _petRoster;
}






function _petAdoptBucketDownState(p, f) {
    if (!p || !f) return;
    if (f._downed) { p._downed = 1; p._reviveCd = Number(f._reviveCd) || 0; }
    else { delete p._downed; p._reviveCd = 0; }
}
function _petMergeFromBucket(cur, key) {
    
    let tombs = _petTombsRead(key);
    Object.keys(_petReleasedUids).forEach(u => tombs[u] = 1);
    _petRoster = _petRoster.filter(p => !tombs[p.uid]);
    cur.forEach(p => { if (p && PET_BOOK[p.form]) petMigrateExpReqV3(p); });   
    let mine = {}; _petRoster.forEach(p => mine[p.uid] = true);
    let curBy = {}; cur.forEach(p => { if (p && p.uid) curBy[p.uid] = p; });
    
    
    cur.forEach(p => { if (p && p.uid && !mine[p.uid] && !tombs[p.uid] && PET_BOOK[p.form]) { _petKeepExtra(p); _petAlienGear(p); _petRoster.push(p); } });   
    _petRoster.forEach(p => {
        let f = curBy[p.uid];
        if (!f || f === p) return;
        
        
        if (f.form !== p.form) {
            let ft = (PET_BOOK[f.form] && PET_BOOK[f.form].tier) || 0, pt = (PET_BOOK[p.form] && PET_BOOK[p.form].tier) || 0;
            if (ft > pt && PET_BOOK[f.form]) {
                p.form = f.form; p.lv = f.lv || 1; p.exp = f.exp || 0; p.expReqV = f.expReqV || PET_EXP_REQ_VERSION;
                p.mhp = f.mhp || p.mhp; p.mmp = (f.mmp != null ? f.mmp : p.mmp);
                p.hp = Math.min(p.hp, p.mhp); p.mp = Math.min(p.mp, p.mmp);
            }
        } else if (((f.v3 && f.v3.reb) || 0) !== ((p.v3 && p.v3.reb) || 0)) {
            
            if (((f.v3 && f.v3.reb) || 0) > ((p.v3 && p.v3.reb) || 0)) {
                p.lv = f.lv || 1; p.exp = f.exp || 0; p.expReqV = f.expReqV || PET_EXP_REQ_VERSION;
                p.mhp = f.mhp || p.mhp; p.mmp = (f.mmp != null ? f.mmp : p.mmp);
                p.hp = Math.min(p.hp, p.mhp); p.mp = Math.min(p.mp, p.mmp);
            }
        } else if ((f.lv || 1) > (p.lv || 1) || ((f.lv || 1) === (p.lv || 1) && (f.exp || 0) > (p.exp || 0))) {
            p.lv = f.lv; p.exp = f.exp || 0; p.expReqV = f.expReqV || PET_EXP_REQ_VERSION;
            if ((f.mhp || 0) > (p.mhp || 0)) p.mhp = f.mhp;
            if ((f.mmp || 0) > (p.mmp || 0)) p.mmp = f.mmp;
            p.hp = Math.min(p.hp, p.mhp); p.mp = Math.min(p.mp, p.mmp);
        }
        
        if ((f.eqV || 0) > (p.eqV || 0)) {
            p.eqV = f.eqV || 0;
            if (f.eq && Object.keys(f.eq).length) p.eq = JSON.parse(JSON.stringify(f.eq)); else delete p.eq;
            _petAlienGear(p);
        }
        if ((f.v3V || 0) > (p.v3V || 0)) { p.v3V = f.v3V || 0; if (f.v3 && typeof f.v3 === 'object') p.v3 = JSON.parse(JSON.stringify(f.v3)); else delete p.v3; }   
        
        let _fOutV = Number(f.outV) || 0, _pOutV = Number(p.outV) || 0;
        if (_fOutV > _pOutV || (_fOutV === _pOutV && _petOutStateKey(f) > _petOutStateKey(p))) {
            p.outOwner = f.outOwner ? String(f.outOwner) : null;
            p.outSlot = (f.outSlot == null ? null : String(f.outSlot));
            p.outV = _fOutV;
            
            
            
            
            
            _petAdoptBucketDownState(p, f);
            if (f.hp !== undefined) p.hp = f.hp;
        }
        
        if (_petOutStateKey(p) && _petOutStateKey(p) !== _petCurrentOwnerKey() && _petOutStateKey(f) === _petOutStateKey(p) && _fOutV === (Number(p.outV) || 0)) {
            for (let k of ['form','lv','exp','expReqV','mhp','mmp','hp','mp','potPct','name','locked']) if (f[k] !== undefined) p[k] = f[k];
            
            
            
            
            _petAdoptBucketDownState(p, f);
        }
    });
    return tombs;
}
function petRosterSave() {   
    try {
        petRoster();
        let key = _petBucketKey();
        let cur = _petRosterRead(key);
        let bucketOk = (cur !== null);
        if (!bucketOk) { console.warn('petRoster \u6876\u6bc0\u640d\uff0c\u50c5\u8986\u5beb _bak \u4e4b\u5f8c\u4ecd\u4ee5\u672c\u5730\u70ba\u6e96'); cur = []; }
        let tombs = _petMergeFromBucket(cur, key);
        
        
        
        
        
        if (bucketOk && _petRoster.length > PET_STORAGE_MAX) {
            let inBucket = {}; cur.forEach(p => { if (p && p.uid) inBucket[p.uid] = 1; });
            let drop = {}, dropN = 0, names = [];
            for (let i = _petRoster.length - 1; i >= 0 && _petRoster.length - dropN > PET_STORAGE_MAX; i--) {
                let p = _petRoster[i];
                if (!p || !p.uid || !_petPendingAddUids[p.uid] || inBucket[p.uid]) continue;
                drop[p.uid] = 1; dropN++;
                try { names.push(petDisplayName(p)); } catch (e) { names.push(p.form); }
            }
            if (dropN) {
                _petRoster = _petRoster.filter(p => !(p && drop[p.uid]));
                Object.keys(drop).forEach(u => { delete _petPendingAddUids[u]; });
                logSys(`<span class="text-red-400">\u5bf5\u7269\u4fdd\u7ba1\u5df2\u6eff\uff08\u4e0a\u9650 ${PET_STORAGE_MAX} \u96bb·\u5176\u4ed6\u89d2\u8272\uff0f\u5206\u9801\u525b\u525b\u5b58\u5165\uff09\uff0c${names.join('\u3001')} \u672c\u6b21\u53d6\u5f97\u5df2\u53d6\u6d88\u3002</span>`);
                return false;
            }
            
        }
        let out = _petRoster.map(_petPersist);
        {   
            let src = bucketOk && cur.length ? cur : _petAliens.map((p, i) => p);
            src.forEach((p, i) => { if (p && !PET_BOOK[p.form] && !(p.uid && tombs[p.uid])) out.splice(Math.min(i, out.length), 0, p); });
            _petAliens = out.filter(p => !PET_BOOK[p.form]);
        }
        let json = JSON.stringify(out);
        let old = _lzGet(key); if (old != null && !_lzSet(key + '_bak', old)) return false;
        if (!_lzSet(key, _saveWrap(json))) return false;
        _petTombsWrite(key, tombs);
        _petPendingAddUids = {};   
        _petRosterDirty = false;
        return true;
    } catch (e) { console.warn('petRosterSave \u5931\u6557', e); return false; }
}


function _petRosterResync() {
    try { if (_petRosterDirty) petRosterSave(); } catch (e) {}
    
    
    
    let _rt = {};
    try { (_petRoster || []).forEach(p => { if (p && p.uid) _rt[p.uid] = { _downed: p._downed, _reviveCd: p._reviveCd, _statuses: p._statuses, _px: p._px, _py: p._py }; }); } catch (e) {}
    _petRosterKey = null;
    let list = petRoster();
    try { (list || []).forEach(p => { let s = p && p.uid ? _rt[p.uid] : null; if (!s) return; for (let k in s) if (s[k] !== undefined) p[k] = s[k]; }); } catch (e) {}
    
    
    
    try { (list || []).forEach(p => { if (p && !p._downed && (p.hp || 0) <= 0) p.hp = 1; }); } catch (e) {}
    return list;
}
function _petTombsRead(key) {   
    try { let raw = _lzGet(key + '_rm'); if (raw == null) return {}; let un = _saveUnwrap(raw); if (!un.ok) return {}; let o = JSON.parse(un.payload); return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {}; } catch (e) { return {}; }
}
function _petTombsWrite(key, tombs) {   
    try { let ks = Object.keys(tombs); if (ks.length > 300) ks.slice(0, ks.length - 300).forEach(k => delete tombs[k]); _lzSet(key + '_rm', _saveWrap(JSON.stringify(tombs))); } catch (e) {}
}
function _petPersist(p) {   
    let o = { uid: p.uid, form: p.form, lv: p.lv, exp: p.exp, expReqV: p.expReqV || PET_EXP_REQ_VERSION, mhp: p.mhp, mmp: p.mmp, hp: p.hp, mp: p.mp, outOwner: p.outOwner ? String(p.outOwner) : null, outSlot: p.outSlot == null ? null : String(p.outSlot), outV: p.outV || 0, eqV: p.eqV || 0, potPct: p.potPct || 0, name: p.name || '', locked: !!p.locked };
    
    
    if (p._downed) { o._downed = 1; if (p._reviveCd > 0) o._reviveCd = p._reviveCd; }
    if (p.v3 && typeof p.v3 === 'object') { o.v3 = p.v3; o.v3V = p.v3V || 0; }   
    if (p.eq && (p.eq.wpn || p.eq.arm)) {   
        o.eq = {};
        for (let k of ['wpn', 'arm']) { let g = p.eq[k]; if (g && g.id) o.eq[k] = _petGearPack(g); }
        if (!o.eq.wpn && !o.eq.arm) delete o.eq;
    }
    if (p._xeq) for (let k in p._xeq) if (!(o.eq && o.eq[k])) (o.eq = o.eq || {})[k] = p._xeq[k];
    if (p._xf) for (let k in p._xf) if (!(k in o)) o[k] = p._xf[k];
    return o;
}
function petMarkDirty() { _petRosterDirty = true; }


window.addEventListener('beforeunload', () => { if (_petRosterDirty && typeof saveGame === 'function') saveGame(); });

window.addEventListener('storage', ev => {
    try {
        if (!ev || !ev.key || typeof player === 'undefined' || !player || !player.cls) return;
        let key = _petBucketKey();
        if (ev.key !== key) return;   
        let cur = _petRosterRead(key);
        if (cur === null) return;   
        petRoster();                
        _petMergeFromBucket(cur, key);   
        try { _petEnforceCarry(true); } catch (e) {}   
        let _d = document.getElementById('interaction-content');
        if (_d && _d.querySelector('[data-petui]')) { try { renderPetStorageNPC(_d); } catch (e) {} }
        try { if (typeof renderSquadPanel === 'function') renderSquadPanel(); } catch (e) {}
    } catch (e) {}
});



let _petsOutMemo = { t: -1, r: null, n: -1, owner: '', out: null };
function petsOutList() {
    const ff = typeof state !== 'undefined' && state && state.ff;
    
    if (ff && _petsOutMemo.t === state.ticks && _petsOutMemo.p === player && _petsOutMemo.r === _petRoster && _petsOutMemo.n === _petRoster.length && _petRosterKey !== null) return _petsOutMemo.out.slice();
    let owner = _petCurrentOwnerKey(); if (!owner) return [];
    let r = petRoster();
    let out = []; for (let i = 0; i < r.length; i++) { if (!(i in r)) continue; let p = r[i], o = p.outOwner || ''; if ((typeof o === 'string' ? o : String(o)) === owner) out.push(p); }
    if (ff) _petsOutMemo = { t: state.ticks, r: r, n: r.length, owner: owner, p: player, out: out.slice() };
    return out;
}    
function petChaUsed() { return petsOutList().reduce((s, p) => s + ((PET_BOOK[p.form] || {}).cha || 6), 0); }


function petChaNeed(p) {
    let need = (PET_BOOK[p.form] || {}).cha || 6;
    try { if (typeof window.__afkPetChaCut === 'function') need -= Math.min(Number(window.__afkPetChaCut(p)) || 0, Math.max(0, need - 1)); } catch (e) {}
    return need;
}
function _petEnforceCarry(capOnly) {   
    let out = petsOutList();
    if (!player || !player.cls || !player.d || !Number.isFinite(Number(player.d.cha))) return;   
    let cha = Number(player.d.cha), used = 0, n = 0;
    
    const cap = (window.AFK_RELIC_COMPANIONS?window.AFK_RELIC_COMPANIONS.petSlots(PET_CARRY_MAX):PET_CARRY_MAX);
    out.forEach(p => {
        let need = petChaNeed(p);
        if (n >= cap   || (!capOnly && used + need > cha)) {
            p.outOwner = null; p.outSlot = null; p.outV = _petNowStamp(); _petRosterDirty = true;
            
            try { logSys(`<span class="text-amber-300">\u26a0 ${n >= cap ? `\u8d85\u904e\u651c\u5e36\u4e0a\u9650 ${cap} \u96bb` : `\u9b45\u529b\u4e0d\u8db3\uff08${petDisplayName(p)} \u9700 ${need}·\u5df2\u7528 ${used}\uff0f\u76ee\u524d\u9b45\u529b ${cha}\uff09`}\uff0c${petDisplayName(p)} \u5df2\u81ea\u52d5\u8fd4\u56de\u5bf5\u7269\u4fdd\u7ba1\u3002</span>`); } catch (e) {}
        }
        else { used += need; n++; }
    });
}
function petNewInstance(form, lv) {
    let def = PET_BOOK[form]; if (!def) return null;
    let L = lv || def.lv0 || 5;
    let hp = def.hp0 != null ? def.hp0 : 30, mp = def.mp0 != null ? def.mp0 : 0;
    for (let i = (def.lv0 || 1); i < L; i++) { hp += def.hpUp[0]; mp += def.mpUp[0]; }   
    return { uid: uid(), form: form, lv: L, exp: 0, expReqV: PET_EXP_REQ_VERSION, mhp: hp, mmp: mp, hp: hp, mp: mp, outOwner: null, outSlot: null, outV: 0, eqV: 0, potPct: 0, name: '', locked: false };
}

function petStoreAdd(form, srcLabel, deferCommit) {
    let list = petRoster();
    if (list.length >= PET_STORAGE_MAX) { logSys(`<span class="text-red-400">\u5bf5\u7269\u4fdd\u7ba1\u5df2\u6eff\uff08\u4e0a\u9650 ${PET_STORAGE_MAX} \u96bb\uff09\uff0c\u7121\u6cd5\u6536\u7559 ${form}\u3002</span>`); return false; }
    let p = petNewInstance(form);
    if (!p) return false;
    list.push(p); _petPendingAddUids[p.uid] = 1;   
    petMarkDirty();
    if (!deferCommit && !petRosterSave()) { _petRoster = list.filter(x => x.uid !== p.uid); delete _petPendingAddUids[p.uid]; petMarkDirty(); logSys('<span class="text-red-400">\u5bf5\u7269\u4fdd\u7ba1\u5beb\u5165\u5931\u6557\uff0c\u672c\u6b21\u53d6\u5f97\u5df2\u53d6\u6d88\u3002</span>'); return false; }
    if (!deferCommit) logSys(`<span class="text-green-300 font-bold">\ud83d\udc3e ${srcLabel || '\u6355\u7372\u6210\u529f'}\uff01${form}\uff08Lv.${p.lv}\uff09\u5df2\u9001\u5f80\u5bf5\u7269\u4fdd\u7ba1\u3002</span>`);
    try { renderTabs(); } catch (e) {}
    return p;
}

function _petMutationSnapshot() {
    return {
        roster: JSON.parse(JSON.stringify(petRoster())),
        inv: JSON.parse(JSON.stringify(player.inv || [])),
        buffs: JSON.parse(JSON.stringify(player.buffs || {})),
        gold: player.gold || 0,
        lootSeq: player.lootSeq || 0
    };
}
function _petMutationRestore(s) {
    _petRoster = s.roster; player.inv = s.inv; player.buffs = s.buffs;
    player.gold = s.gold; player.lootSeq = s.lootSeq; petMarkDirty();
}
function _petCommitMutation(s) {
    if (typeof saveGame === 'function' && saveGame()) return true;
    _petMutationRestore(s);
    try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
    logSys('<span class="text-red-400 font-bold">\u5bf5\u7269\u8207\u89d2\u8272\u9032\u5ea6\u672a\u80fd\u540c\u6b65\u5132\u5b58\uff0c\u672c\u6b21\u64cd\u4f5c\u5df2\u53d6\u6d88\u3002</span>');
    return false;
}
function _petCommitRosterOnly(before) {
    if (petRosterSave()) return true;
    _petRoster = before; petMarkDirty();
    logSys('<span class="text-red-400 font-bold">\u5bf5\u7269\u4fdd\u7ba1\u5beb\u5165\u5931\u6557\uff0c\u672c\u6b21\u8b8a\u66f4\u5df2\u53d6\u6d88\u3002</span>');
    return false;
}



function petReleaseSlotAssignments(slot) {
    let legacyOwner = String(slot), owner = '';
    
    try {
        let raw = _lzGet('lineage_idle_save_' + slot), un = _saveUnwrap(raw);
        if (un && un.ok && un.payload) { let d = JSON.parse(un.payload); owner = _petOwnerKeyFor(d && d.p); }
    } catch (e) {}
    let changed = false;
    for (let key of [PET_ROSTER_KEY, PET_ROSTER_KEY + '_classic']) {
        let list = _petRosterRead(key); if (!Array.isArray(list) || !list.length) continue;
        let dirty = false;
        list.forEach(p => {
            if (!p) return;
            let owned = owner && String(p.outOwner || '') === owner;
            let legacy = !p.outOwner && p.outSlot != null && String(p.outSlot) === legacyOwner;
            if (owned || legacy) { p.outOwner = null; p.outSlot = null; p.outV = _petNowStamp(); dirty = true; }
        });
        if (!dirty) continue;
        let old = _lzGet(key); if (old != null) _lzSet(key + '_bak', old);
        if (_lzSet(key, _saveWrap(JSON.stringify(list.map(_petPersist))))) changed = true;
    }
    if (changed) _petRosterKey = null;
    return changed;
}


function petUseLureItem(d, silent) {   
    let key = d.lure, cfg = PET_LURES[key];
    if (!cfg) return false;
    player.buffs[key] = d.dur || 600;
    if (!silent) logSys(`\u4f60\u4f7f\u7528\u4e86 ${d.n}\uff0c\u7372\u5f97\u589e\u76ca <span class="text-pink-300 font-bold">${cfg.n}</span>\uff0c\u6301\u7e8c ${d.dur || 600} \u79d2\u3002\u64ca\u6bba\u5c0d\u61c9\u52d5\u7269\u5373\u53ef\u6355\u7372\uff01`);
    try { updateUI(); } catch (e) {}
    return true;   
}
function petUseDragonEgg(item) {   
    if (petRoster().length >= PET_STORAGE_MAX) { logSys(`<span class="text-red-400">\u5bf5\u7269\u4fdd\u7ba1\u5df2\u6eff\uff08\u4e0a\u9650 ${PET_STORAGE_MAX} \u96bb\uff09\uff0c\u7121\u6cd5\u5b75\u5316\u3002</span>`); return; }
    let snap = _petMutationSnapshot();
    let form = (DB.items[item.id] && DB.items[item.id].eggPet) || '\u9811\u76ae\u9f8d';
    item.cnt--; if (item.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== item.uid);
    let added = petStoreAdd(form, null, true);
    if (!added || !_petCommitMutation(snap)) return;
    logSys(`<span class="text-amber-300 font-bold">\u86cb\u6bbc\u88c2\u958b\u4e86\uff01</span>\u4e00\u96bb\u5e7c\u9f8d\u63a2\u51fa\u982d\u4f86\u2026\u2026`);
    logSys(`<span class="text-green-300 font-bold">\ud83d\udc3e \u5b75\u5316\u6210\u529f\uff01${form}\uff08Lv.${added.lv}\uff09\u5df2\u9001\u5f80\u5bf5\u7269\u4fdd\u7ba1\u3002</span>`);
    try { renderTabs(); updateUI(); } catch (e) {}
    try { if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal(); } catch (e) {}
}
function petUseCursedEgg(item, petName, crackMsg) {   
    petName = petName || '\u8a5b\u5492\u8725\u8734';
    if (petRoster().length >= PET_STORAGE_MAX) { logSys(`<span class="text-red-400">\u5bf5\u7269\u4fdd\u7ba1\u5df2\u6eff\uff08\u4e0a\u9650 ${PET_STORAGE_MAX} \u96bb\uff09\uff0c\u7121\u6cd5\u4f7f\u7528\u2014\u2014\u86cb\u6c92\u6709\u6d88\u5931\u3002</span>`); return; }
    let snap = _petMutationSnapshot();
    item.cnt--; if (item.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== item.uid);
    let added = petStoreAdd(petName, null, true);
    if (!added || !_petCommitMutation(snap)) return;
    logSys(crackMsg || `<span class="text-purple-300 font-bold">\u86cb\u6bbc\u5728\u8a5b\u5492\u7684\u6c23\u606f\u4e2d\u788e\u88c2\u2026\u2026</span>`);
    logSys(`<span class="text-green-300 font-bold">\ud83d\udc3e \u5b75\u5316\u6210\u529f\uff01${petName}\uff08Lv.${added.lv}\uff09\u5df2\u9001\u5f80\u5bf5\u7269\u4fdd\u7ba1\u3002</span>`);
    try { renderTabs(); updateUI(); } catch (e) {}
    try { if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal(); } catch (e) {}
}
function petCaptureOnKill(mob) {   
    if (!mob || !player || !player.buffs) return;
    let order = ['lure_koreadog', 'lure_rabbit', 'lure_tiger', 'lure_kangaroo', 'lure_panda', 'lure_monkey', 'lure_general'];
    for (let key of order) {
        if (!(player.buffs[key] > 0) && !player._allLures) continue;   
        let form = PET_LURES[key].mobs[mob.n];
        if (!form) continue;
        if (petRoster().length >= PET_STORAGE_MAX) { logSys(`<span class="text-red-400">\u5bf5\u7269\u4fdd\u7ba1\u5df2\u6eff\uff0c${PET_LURES[key].n} \u672a\u6d88\u8017\u2014\u2014\u8acb\u5148\u6574\u7406\u4fdd\u7ba1\u3002</span>`); return; }
        let snap = _petMutationSnapshot();
        if (!player._allLures) player.buffs[key] = 0;   
        let added = petStoreAdd(form, null, true);
        if (!added || !_petCommitMutation(snap)) return;
        logSys(`<span class="text-green-300 font-bold">\ud83d\udc3e \u8a98\u6355\u6210\u529f\uff01${form}\uff08Lv.${added.lv}\uff09\u5df2\u9001\u5f80\u5bf5\u7269\u4fdd\u7ba1\u3002</span>`);
        return;
    }
}


function _petFind(uidv) { return petRoster().find(p => p.uid === uidv); }
function _petFindFresh(uidv) { _petRosterResync(); return _petFind(uidv); }   
function _petOwnedByOther(p) { return !!(p && _petOutStateKey(p) && _petOutStateKey(p) !== _petCurrentOwnerKey()); }
function _petRejectForeignMutation(p) {
    if (!_petOwnedByOther(p)) return false;
    logSys(`<span class="text-amber-300">${petDisplayName(p)} \u6b63\u7531\u5176\u4ed6\u89d2\u8272\u51fa\u6230\uff0c\u70ba\u907f\u514d\u591a\u8996\u7a97\u8cc7\u6599\u932f\u4e82\uff0c\u8acb\u5148\u7531\u539f\u89d2\u8272\u6536\u56de\u5bf5\u7269\u3002</span>`);
    return true;
}
function petDeployToggle(uidv) {
    _petRosterResync();   
    let p = _petFind(uidv); if (!p) return;
    let before = JSON.parse(JSON.stringify(petRoster()));
    let slot = String(currentSlot), owner = _petCurrentOwnerKey(), isOut = !!owner && String(p.outOwner || '') === owner;
    if (!isOut && _petRejectForeignMutation(p)) return;   
    if (isOut) { p.outOwner = null; p.outSlot = null; p.outV = _petNowStamp(); logSys(`${petDisplayName(p)} \u8fd4\u56de\u4e86\u5bf5\u7269\u4fdd\u7ba1\u3002`); }
    else {
        let outs = petsOutList();
        if (outs.length >= (window.AFK_RELIC_COMPANIONS?window.AFK_RELIC_COMPANIONS.petSlots(PET_CARRY_MAX):PET_CARRY_MAX)  ) { logSys(`<span class="text-red-400">\u6700\u591a\u540c\u6642\u651c\u5e36 ${(window.AFK_RELIC_COMPANIONS?window.AFK_RELIC_COMPANIONS.petSlots(PET_CARRY_MAX):PET_CARRY_MAX)  } \u96bb\u5bf5\u7269\u3002</span>`); return; }
        let need = petChaNeed(p);
        if (petChaUsed() + need > (player.d.cha || 0)) { logSys(`<span class="text-red-400">\u9b45\u529b\u4e0d\u8db3\uff1a\u651c\u5e36 ${p.form} \u9700\u8981\u9b45\u529b ${need}\uff08\u76ee\u524d\u5df2\u7528 ${petChaUsed()}/${player.d.cha || 0}\uff09\u3002</span>`); return; }
        p.outOwner = owner; p.outSlot = slot; p.outV = _petNowStamp(); p.hp = Math.max(1, p.hp);
        logSys(`<span class="text-green-300 font-bold">${petDisplayName(p)} \u52a0\u5165\u4e86\u968a\u4f0d\uff01</span>`);
    }
    petMarkDirty(); if (!_petCommitRosterOnly(before)) return;
    try { renderSquadPanel(); } catch (e) {}
    let _d = document.getElementById('interaction-content'); if (_d && _d.querySelector('[data-petui]')) renderPetStorageNPC(_d);
}
function petRelease(uidv) {   
    let p = _petFindFresh(uidv); if (!p) return;
    if (_petRejectForeignMutation(p)) return;
    if (p.locked) { logSys(`<span class="text-amber-300">${petDisplayName(p)} \u5df2\u9396\u5b9a\uff0c\u7121\u6cd5\u653e\u751f\u3002</span>`); return; }
    let _d = document.getElementById('interaction-content'); if (_d) renderPetStorageNPC(_d, uidv);
}
function petReleaseConfirm(uidv, yes) {
    let _d = document.getElementById('interaction-content');
    if (!yes) { if (_d) renderPetStorageNPC(_d); return; }
    let p = _petFindFresh(uidv); if (!p) { if (_d) renderPetStorageNPC(_d); return; }
    if (_petRejectForeignMutation(p)) { if (_d) renderPetStorageNPC(_d); return; }
    if (p.locked) { logSys(`<span class="text-amber-300">${petDisplayName(p)} \u5df2\u9396\u5b9a\uff0c\u7121\u6cd5\u653e\u751f\u3002</span>`); if (_d) renderPetStorageNPC(_d); return; }
    
    let snap = _petMutationSnapshot();
    let _gearBack = [];   
    if (p.eq) { for (let _k of ['wpn', 'arm']) { if (p.eq[_k]) _gearBack.push(p.eq[_k]); } }
    _petRoster = petRoster().filter(x => x.uid !== uidv);
    _gearBack.forEach(g => { let _back = _petGearUnpack(g); if (!invMergeBack(_back)) player.inv.push(_back); });
    petMarkDirty();
    if (!_petCommitMutation(snap)) { if (_d) renderPetStorageNPC(_d); return; }
    _petReleasedUids[uidv] = true;   
    try { petRosterSave(); } catch (e) {}
    if (_gearBack.length) {
        logSys(`<span class="text-amber-200">\u7260\u8eab\u4e0a\u7684 ${_gearBack.map(g => (DB.items[g.id] ? DB.items[g.id].n : g.id) + ((g.en || 0) > 0 ? '+' + g.en : '')).join('\u3001')} \u5df2\u653e\u56de\u4f60\u7684\u80cc\u5305\u3002</span>`);
    }
    logSys(`<span class="text-slate-300">\u4f60\u653e\u751f\u4e86 ${petDisplayName(p)}\uff08Lv.${p.lv}\uff09\uff0c\u7260\u982d\u4e5f\u4e0d\u56de\u5730\u8dd1\u9032\u4e86\u68ee\u6797\u2026\u2026</span>`);
    try { renderSquadPanel(); } catch (e) {}
    if (_d) renderPetStorageNPC(_d);
}
function petToggleLock(uidv) {
    let p = _petFindFresh(uidv); if (!p) return;
    if (_petRejectForeignMutation(p)) return;
    let before = JSON.parse(JSON.stringify(petRoster()));
    p.locked = !p.locked;
    petMarkDirty();
    if (!_petCommitRosterOnly(before)) return;
    logSys(`<span class="${p.locked ? 'text-amber-300' : 'text-slate-300'}">${petDisplayName(p)} \u5df2${p.locked ? '\u9396\u5b9a\uff0c\u4e0d\u6703\u986f\u793a\u653e\u751f\u9078\u9805' : '\u89e3\u9664\u9396\u5b9a'}\u3002</span>`);
    let _d = document.getElementById('interaction-content'); if (_d) renderPetStorageNPC(_d);
}


function petEvoOptions(p) {
    let def = p && PET_BOOK[p.form]; if (!def) return [];
    if ((def.tier || 0) !== 0 || !def.evo) return [];   
    let opts = [{ fruitId: 'item_evo_fruit', target: def.evo }];   
    if (PET_BOOK['\u9ec3\u91d1\u9f8d']) opts.push({ fruitId: 'item_victory_fruit', target: '\u9ec3\u91d1\u9f8d' });   
    return opts;
}
function petEvolve(uidv, fruitId) {   
    let p = _petFindFresh(uidv); if (!p) return;
    if (_petRejectForeignMutation(p)) return;
    let def = PET_BOOK[p.form]; if (!def) return;
    if ((p.lv || 1) < 30) { logSys('<span class="text-red-400">\u5bf5\u7269\u7b49\u7d1a 30 \u4ee5\u4e0a\u624d\u80fd\u9032\u5316\u3002</span>'); return; }
    let opts = petEvoOptions(p);
    if (!opts.length) { logSys('<span class="text-red-400">\u6b64\u5bf5\u7269\u5df2\u662f\u6700\u7d42\u578b\u614b\uff0c\u7121\u6cd5\u518d\u9032\u5316\u3002</span>'); return; }
    let avail = opts.filter(o => player.inv.some(i => i.id === o.fruitId && (i.cnt || 0) > 0));
    if (!avail.length) {
        let names = opts.map(o => DB.items[o.fruitId] ? DB.items[o.fruitId].n : o.fruitId).join(' \u6216 ');
        logSys(`<span class="text-red-400">\u8eab\u4e0a\u6c92\u6709 ${names}\uff0c\u7121\u6cd5\u9032\u5316\u3002</span>`); return;
    }
    let chosen = fruitId ? avail.find(o => o.fruitId === fruitId) : (avail.length === 1 ? avail[0] : null);
    if (!chosen) { if (avail.length > 1) petEvoChoose(p, avail); return; }   
    let fruit = player.inv.find(i => i.id === chosen.fruitId && (i.cnt || 0) > 0);
    if (!fruit) return;
    let snap = _petMutationSnapshot();
    fruit.cnt--; if (fruit.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== fruit.uid);
    let from = p.form;
    p.form = chosen.target; p.lv = 1; p.exp = 0;
    p.mhp = Math.max(1, Math.floor(p.mhp * 0.5)); p.mmp = Math.max(0, Math.floor(p.mmp * 0.5));
    p.hp = p.mhp; p.mp = p.mmp;
    petMarkDirty();
    if (!_petCommitMutation(snap)) return;
    logSys(`<span class="c-legend font-bold">\u2728 \u9032\u5316\u6210\u529f\uff01</span><span class="text-amber-200">${from} \u9032\u5316\u70ba </span><span class="text-amber-300 font-bold">${p.form}</span><span class="text-amber-200">\uff08Lv.1·HP/MP \u70ba\u9032\u5316\u524d\u7684 50%\uff09\uff01</span>`);
    try { renderTabs(); renderSquadPanel(); } catch (e) {}
    let _d = document.getElementById('interaction-content'); if (_d) renderPetStorageNPC(_d);
}
function petEvoChoose(p, avail) {   
    let old = document.getElementById('pet-evo-overlay'); if (old) old.remove();
    let btns = avail.map(o => {
        let fN = DB.items[o.fruitId] ? DB.items[o.fruitId].n : o.fruitId;
        let cnt = player.inv.filter(i => i.id === o.fruitId).reduce((s, i) => s + (i.cnt || 0), 0);
        return `<button onclick="document.getElementById('pet-evo-overlay').remove(); petEvolve('${p.uid}','${o.fruitId}')" class="btn" style="display:block;width:100%;text-align:left;padding:9px 12px;margin:5px 0;border:1px solid #eab308;border-radius:6px;background:linear-gradient(135deg,#713f12,#ca8a04);color:#fef9c3;font-weight:bold;">
            \u9032\u5316\u70ba ${o.target}<br><span style="font-size:11px;opacity:.85;font-weight:normal;">\u6d88\u8017 ${fN}\uff08\u64c1\u6709 ${cnt}\uff09</span></button>`;
    }).join('');
    let ov = document.createElement('div');
    ov.id = 'pet-evo-overlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:97;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;';
    ov.addEventListener('click', ev => { if (ev.target === ov) ov.remove(); });
    ov.innerHTML = `<div style="width:320px;background:#0b1220;border:1px solid #6d28d9;border-radius:8px;padding:14px;font-size:13px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span class="text-purple-300 font-bold">\ud83d\udc3e ${petDisplayName(p)}\uff1a\u9078\u64c7\u9032\u5316\u65b9\u5411</span>
            <button onclick="document.getElementById('pet-evo-overlay').remove()" class="btn" style="padding:2px 10px;border:1px solid #475569;border-radius:4px;">\u2715</button>
        </div>
        <div class="text-slate-400" style="font-size:11px;margin-bottom:6px;">\u4f60\u540c\u6642\u64c1\u6709\u5169\u7a2e\u679c\u5be6\uff0c\u8acb\u9078\u64c7\u8981\u7528\u54ea\u4e00\u7a2e\u9032\u5316\uff08\u9032\u5316\u5f8c Lv.1·HP/MP \u70ba\u9032\u5316\u524d\u7684 50%\uff09\uff1a</div>
        ${btns}
    </div>`;
    document.body.appendChild(ov);
}
function petDisplayName(p) { return (p.name ? p.name + '\uff08' + p.form + '\uff09' : p.form); }
function petSetPotPct(uidv, v) { let p = _petFindFresh(uidv); if (!p || _petRejectForeignMutation(p)) return; p.potPct = Math.max(0, Math.min(95, parseInt(v, 10) || 0)); petMarkDirty(); }


const PET_GEAR_SLOT = { wpn: { slot: 'petwpn', n: '\u5bf5\u7269\u6b66\u5668' }, arm: { slot: 'petarm', n: '\u5bf5\u7269\u9632\u5177' } };
function _petGearPack(it) {   
    let o = { id: it.id, uid: it.uid, en: it.en || 0 };
    for (let k of ['bless', 'anc', 'attr', 'lock']) { if (it[k] !== undefined && it[k] !== null && it[k] !== false) o[k] = it[k]; }
    return o;
}
function _petGearUnpack(g) {   
    let o = Object.assign({}, g, { cnt: 1 });
    if (!o.uid) o.uid = (typeof uid === 'function' ? uid() : 'pg' + Date.now() + Math.random().toString(36).slice(2, 6));
    return o;
}
function petGearOpen(uidv, key) {   
    let p = _petFindFresh(uidv); if (!p || !PET_GEAR_SLOT[key]) return;
    if (_petRejectForeignMutation(p)) return;
    let old = document.getElementById('pet-gear-overlay'); if (old) { old.remove(); }
    let cfg = PET_GEAR_SLOT[key];
    let cur = p.eq && p.eq[key];
    let list = (player.inv || []).filter(i => { let dd = DB.items[i.id]; return dd && dd.slot === cfg.slot; });
    let rows = list.map(i => {
        let dd = DB.items[i.id];
        return `<button onclick="petGearEquip('${p.uid}','${key}','${i.uid}')" class="btn" style="display:block;width:100%;text-align:left;padding:5px 10px;margin:2px 0;border:1px solid #334155;border-radius:4px;background:#0f172a;">
            <b class="text-slate-100">${dd.n}${(i.en || 0) > 0 ? '<span class="text-amber-300">+' + i.en + '</span>' : ''}</b></button>`;
    }).join('');
    let ov = document.createElement('div');
    ov.id = 'pet-gear-overlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:96;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;';
    ov.addEventListener('click', ev => { if (ev.target === ov) ov.remove(); });
    ov.innerHTML = `<div style="width:340px;max-height:70vh;overflow-y:auto;background:#0b1220;border:1px solid #6d28d9;border-radius:8px;padding:12px;font-size:13px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span class="text-purple-300 font-bold">\ud83d\udc3e ${petDisplayName(p)}\uff1a${cfg.n}</span>
            <button onclick="document.getElementById('pet-gear-overlay').remove()" class="btn" style="padding:2px 10px;border:1px solid #475569;border-radius:4px;">\u2715</button>
        </div>
        <div class="text-slate-400" style="font-size:11px;margin-bottom:6px;">\u76ee\u524d\uff1a<b class="text-amber-300">${cur && DB.items[cur.id] ? DB.items[cur.id].n + ((cur.en || 0) > 0 ? '+' + cur.en : '') : (p._xeq && p._xeq[key] ? AfkXver.esc(AfkXver.nameOf(p._xeq[key].id)) + '\uff3b\u7121\u6cd5\u4f7f\u7528\uff3d' : '\uff08\u7121\uff09')}</b></div>
        ${cur ? `<button onclick="petGearUnequip('${p.uid}','${key}')" class="btn" style="display:block;width:100%;text-align:left;padding:5px 10px;margin:2px 0;border:1px solid #b91c1c;border-radius:4px;background:#1f0a0a;color:#fecaca;font-weight:bold;">\u5378\u4e0b ${DB.items[cur.id] ? DB.items[cur.id].n : ''}${(cur.en || 0) > 0 ? '+' + cur.en : ''}</button>` : ''}
        ${rows || '<div class="text-slate-500" style="text-align:center;padding:12px 0;">\u80cc\u5305\u6c92\u6709\u53ef\u7528\u7684' + cfg.n + '\u2014\u2014\u53ef\u5230 \u4e9e\u4e01 \u8afe\u65af \u8655\u935b\u9020\u3002</div>'}
    </div>`;
    document.body.appendChild(ov);
}
function petGearEquip(uidv, key, invUid) {
    let p = _petFindFresh(uidv); if (!p || !PET_GEAR_SLOT[key]) return;
    if (_petRejectForeignMutation(p)) return;
    let idx = (player.inv || []).findIndex(i => i.uid === invUid);
    if (idx < 0) { logSys('<span class="text-red-400">\u627e\u4e0d\u5230\u8a72\u7269\u54c1\u3002</span>'); return; }
    let item = player.inv[idx];
    let dd = DB.items[item.id];
    if (!dd || dd.slot !== PET_GEAR_SLOT[key].slot) return;
    let snap = _petMutationSnapshot();
    let old = p.eq && p.eq[key];
    p.eq = p.eq || {};
    if (p._xeq && p._xeq[key]) { player.inv.push(AfkXver.pack1(Object.assign({ cnt: 1 }, p._xeq[key]))); delete p._xeq[key]; if (!Object.keys(p._xeq).length) delete p._xeq; }   
    if ((item.cnt || 1) > 1) {   
        item.cnt--;
        p.eq[key] = Object.assign(_petGearPack(item), { uid: (typeof uid === 'function' ? uid() : 'pg' + Date.now() + Math.random().toString(36).slice(2, 6)) });
    } else {
        p.eq[key] = _petGearPack(item);
        player.inv.splice(idx, 1);
    }
    if (old) { let _back = _petGearUnpack(old); if (!invMergeBack(_back)) player.inv.push(_back); }
    p.eqV = _petNowStamp();   
    petMarkDirty();
    if (!_petCommitMutation(snap)) return;   
    logSys(`<span class="text-green-300">${petDisplayName(p)} \u88dd\u4e0a\u4e86 <b>${dd.n}${(item.en || 0) > 0 ? '+' + item.en : ''}</b>\u3002</span>`);
    let ov = document.getElementById('pet-gear-overlay'); if (ov) ov.remove();
    let _d = document.getElementById('interaction-content'); if (_d && _d.querySelector('[data-petui]')) renderPetStorageNPC(_d);
    try { renderSquadPanel(); } catch (e) {}
}
function petGearUnequip(uidv, key) {
    let p = _petFindFresh(uidv); if (!p || !p.eq || !p.eq[key]) return;
    if (_petRejectForeignMutation(p)) return;
    let snap = _petMutationSnapshot();
    let g = p.eq[key];
    p.eq[key] = null; delete p.eq[key];
    { let _back = _petGearUnpack(g); if (!invMergeBack(_back)) player.inv.push(_back); }
    p.eqV = _petNowStamp();   
    petMarkDirty();
    if (!_petCommitMutation(snap)) return;
    logSys(`<span class="text-slate-300">\u5df2\u5378\u4e0b ${petDisplayName(p)} \u7684 ${DB.items[g.id] ? DB.items[g.id].n : g.id}${(g.en || 0) > 0 ? '+' + g.en : ''}\uff0c\u653e\u56de\u80cc\u5305\u3002</span>`);
    let ov = document.getElementById('pet-gear-overlay'); if (ov) ov.remove();
    let _d = document.getElementById('interaction-content'); if (_d && _d.querySelector('[data-petui]')) renderPetStorageNPC(_d);
    try { renderSquadPanel(); } catch (e) {}
}


function petsGainExp(playerGain) {
    if (!(playerGain > 0)) return;
    let outs = petsOutList().filter(p => !p._downed);
    if (!outs.length) return;
    let _cap = Math.min(100, (player.lv || 1));   
    outs.forEach(p => { if ((p.lv || 1) >= _cap) p.exp = 0; });   
    
    let elig = outs.filter(p => (p.lv || 1) < _cap);
    if (!elig.length) { petMarkDirty(); return; }
    let each = Math.floor(playerGain);
    if (each <= 0) return;
    elig.forEach(p => {
        p.exp = (p.exp || 0) + Math.floor(each * (typeof window.__afkTtmiPetExpMult === 'function' ? window.__afkTtmiPetExpMult(p) : 1));  
        let up = 0;
        while (p.lv < _cap && p.exp >= petExpReq(p.lv)) {
            p.exp -= petExpReq(p.lv);
            p.lv++; up++;
            let def = PET_BOOK[p.form];
            let hg = def.hpUp[0] + Math.floor(lootRng('petHp') * (def.hpUp[1] - def.hpUp[0] + 1));   
            let mg = def.mpUp[0] + Math.floor(lootRng('petMp') * (def.mpUp[1] - def.mpUp[0] + 1));
            p.mhp += hg; p.mmp += mg; p.hp += hg; p.mp += mg;
        }
        if (p.lv >= _cap) p.exp = 0;
        if (up > 0) { logCombat(`<span class="text-yellow-300 font-bold">\u5bf5\u7269 ${petDisplayName(p)} \u5347\u7d1a\u4e86\uff01\u76ee\u524d Lv.${p.lv}</span>`, 'player-special'); petMarkDirty(); try { renderSquadPanel(); } catch (e) {} }
    });
    petMarkDirty();
}


function _petInWild() {   
    try {
        if (typeof state !== 'undefined' && state && state.riftRun) return true;   
        if (typeof player !== 'undefined' && player && player.siege && player.siege.active) return true;   
        if (Array.isArray(DB.maps[mapState.current]) && DB.maps[mapState.current].length) return true;
        return !!(mapState.mobs && mapState.mobs.some(m => m && m.curHp > 0));
    } catch (e) { return false; }
}
function petsTick() {
    let outs = petsOutList();
    if (!outs.length) return;
    let wild = _petInWild();
    outs.forEach(p => {
        let d = petDerive(p); if (!d) return;
        
        if (p._downed) {
            if (!wild) { _petReviveDone(p, '\u5b89\u5168\u5340'); return; }
            if (window.__afkDreamCost && window.__afkDreamCost.onCd()) return; 
            p._reviveCd = (p._reviveCd || 0) - 1;
            if (p._reviveCd <= 0 || (typeof playerHasAutoReviveEarring === 'function' && playerHasAutoReviveEarring())) {   
                let sc = player.inv.find(i => i.id === 'scroll_revive' && (i.cnt || 0) > 0);
                if (sc) { sc.cnt--; if (sc.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== sc.uid); _petReviveDone(p, '\u5fa9\u6d3b\u5377\u8ef8\uff08\u81ea\u52d5\uff09'); }
            }
            return;
        }
        _petStatusTick(p);
        if (p._downed) return;
        
        let def = PET_BOOK[p.form];
        if (state.ticks % 50 === 0) {
            { let _me = petMhpEff(p); if (p.hp < _me && def.hpReg) p.hp = Math.min(_me, p.hp + def.hpReg); }   
            let _mmpEff = p.mmp + (d.mmpBonus || 0);   
            if (p.mp < _mmpEff && ((def.mpReg || 0) + (d.mpRegBonus || 0) > 0)) p.mp = Math.min(_mmpEff, p.mp + (def.mpReg || 0) + (d.mpRegBonus || 0));
        }
        
        petTryPotion(p);
        if (!wild || player.dead) return;
        let pst = p._statuses || {};
        if ((pst.freeze || 0) > 0 || (pst.stun || 0) > 0 || (pst.stone || 0) > 0 || (pst.sleep || 0) > 0 || (pst.paralyze || 0) > 0) return;
        if ((p._actionCd || 0) > 0) p._actionCd--;
        
        if (d.castItv > 0 && def.sk.length && !((pst.silence || 0) > 0 || (pst.magicseal || 0) > 0)) {
            p._castCd = Math.max(0, (p._castCd ?? (d.castItv - 1)) - 1);
            if (p._castCd <= 0 && (p._actionCd || 0) <= 0) {
                const tgt = _petPickTarget(p) || _petPickTarget(p, 'magic');
                if (tgt) {
                    let cast;
                    if (typeof threatWrap === 'function') threatWrap(p, () => { cast = petCastSkill(p, d, tgt); });
                    else cast = petCastSkill(p, d, tgt);
                    if (cast) {
                        p._castCd = window.AFK_RELIC_COMPANIONS ? window.AFK_RELIC_COMPANIONS.nextPetSkillWait(p,d.castItv) : d.castItv;  
                        p._actionCd = 4;
                    } else p._castCd = Math.min(10, d.castItv);
                }
            }
        }
        
        p._atkCd = Math.max(0, (p._atkCd ?? (d.atkItv - 1)) - 1);
        p._stunCycle = false;
        if (p._atkCd <= 0 && (p._actionCd || 0) <= 0) {
            const tgt = _petPickTarget(p);   
            if (!tgt) return;
            if (typeof threatWrap === 'function') threatWrap(p, () => petAttackOnce(p, d, tgt)); else petAttackOnce(p, d, tgt);
            p._actionCd = 3;
            p._atkCd = Math.ceil(d.atkItv * ((pst.slowAtk || 0) > 0 ? 2 : 1));
        }
    });
}
function _petDown(p, cause) {
    if (!p || p._downed) return;
    p.hp = 0; p._downed = true; p._reviveCd = 50;   
    _petAnimAct(p, 'death');   
    logCombat(`<span class="text-red-400 font-bold">\u5bf5\u7269 ${p.form} \u5012\u4e0b\u4e86\uff01</span>${cause ? `\uff08${cause}\uff09` : '\uff085 \u79d2\u5f8c\u53ef\u7528\u5fa9\u6d3b\u5377\u8ef8\u81ea\u52d5\u5fa9\u6d3b\uff0c\u6216\u7acb\u5373\u65bd\u653e\u8fd4\u751f\u8853\uff09'}`, 'enemy-attack', 'enemy');
    petMarkDirty();
    try { renderSquadPanel(); } catch (e) {}
}
function _petStatusTick(p) {
    let st = p._statuses; if (!st) return;
    let dots = [['poison','poisonDmg','poisonTick'],['burn','burnDmg','burnTick'],['scald','scaldDmg','scaldTick'],['bleed','bleedDmg','bleedTick']];
    for (let x of dots) {
        if ((st[x[0]] || 0) > 0 && state.ticks % Math.max(1, st[x[2]] || 10) === 0) { let rd=Math.max(1,st[x[1]]||1); if (window.AFK_RELIC_COMPANIONS) rd=window.AFK_RELIC_COMPANIONS.incoming(p,rd,null,{kind:'dot',dotKind:x[0],direct:false}); p.hp-=rd; if (window.AFK_RELIC_COMPANIONS) window.AFK_RELIC_COMPANIONS.afterIncoming(p,rd,null); }  
    }
    ['freeze','stun','stone','sleep','paralyze','silence','magicseal','slowAtk','poison','burn','scald','bleed','weaken','disease','blind','potionFrost','foulWater'].forEach(k => { if ((st[k] || 0) > 0) st[k]--; });   
    if (p.hp <= 0) _petDown(p, '\u6301\u7e8c\u50b7\u5bb3');
}
function _petPickTarget(p, mode = 'basic') {
    if (window.GiranCombat && (GiranCombat.inWorld() || window.GiranRoam?.manual())) {
        const focus = getTarget();
        const victim = GiranCombat.target(p, focus, mode);
        return victim && GiranCombat.permits(p, victim, mode) ? victim : null;
    }
    if (typeof mapState === 'undefined' || !mapState.mobs) return null;
    let alive = mapState.mobs.filter(m => m && m.curHp > 0);
    if (!alive.length) return null;
    
    
    let best = null, bd = Infinity, fb = null;
    let pr = window.__dimMapCompanionPoint?.(p) ?? (p._px != null ? { x: p._px, y: p._py } : null);
    let _hrOnce = null;   
    for (let m of alive) {
        let r = (pr && typeof _vfxSlotRect === 'function') ? _vfxSlotRect(m.uid) : null;
        if (pr && r && r.width) {
            let host = _petLayerHost();
            if (host) {
                let hr = _hrOnce && _hrOnce.el === host ? _hrOnce.r : (_hrOnce = { el: host, r: (typeof _elRectCached === 'function' ? _elRectCached(host) : host.getBoundingClientRect()) }).r;    
                let mx = (r.left + r.width / 2 - hr.left) / Math.max(1, hr.width), my = (r.top + r.height / 2 - hr.top) / Math.max(1, hr.height);
                let dd = (mx - pr.x) * (mx - pr.x) + (my - pr.y) * (my - pr.y);
                if (dd < bd) { bd = dd; best = m; }
                continue;
            }
        }
        if (!fb || (m._born || 0) < (fb._born || 0)) fb = m;
    }
    return best || fb;
}
function petAttackOnce(p, d, target, forceCrit, addDmg, skName) {
    if(window.GiranCombat && !GiranCombat.permits(p,target,'basic'))return;
    if (!target || target.curHp <= 0) return;
    _combatSrc = 'pet';
    let _snap = (typeof _dpsSnap === 'function') ? _dpsSnap() : null;
    try {
        let pg = (typeof petGearBonus === 'function') ? petGearBonus(p) : { dmg: 0, hit: 0 };   
        let cb = petCharmCombatBonus();
        let _ia = (typeof teamIlluAura === 'function') ? teamIlluAura(p, true) : null;   
        let _pst = p._statuses || {};
        let rawHit = p.lv + d.hit + cb.hit + pg.hit + (_ia ? _ia.eh : 0) + (window.LineageClassCombat?.value(p,'hit',target,{kind:'melee'})||0) - target.lv + mobEffAC(target) + (typeof _relicPartnerHit === 'function' ? _relicPartnerHit(p.form) : 0) - (_pst.weaken > 0 ? 2 : 0) - (_pst.disease > 0 ? 4 : 0) - (_pst.blind > 0 ? 6 : 0);
        let hv = Math.min(window.__afkHitHv || 20, stretchHitValue(rawHit));  
        let r = roll(1, 20);
        let heavy = (r === 20) || !!forceCrit;
        if (heavy || (r !== 1 && hv >= r)) {
            let targetDr = Math.floor((target.dr || 0) * (1 - (d.drPierce || 0)));
            let dmg = (heavy ? d.dice : roll(1, d.dice)) + d.flat + cb.dmg + (addDmg || 0) + pg.dmg + (_ia ? _ia.ed : 0) + (_ia ? (_ia.mel || 0) : 0) + (petDevotionGuardOn(p) ? 8 : 0) - targetDr - (_pst.weaken > 0 ? 5 : 0);   
            dmg = Math.max(1, Math.floor(dmg));
            dmg += traumaPhysicalBonus(target);
            let atkMult = (d.damageMult || 1) * (d.attackMult || 1);
            dmg = Math.max(1, (d.attackMult || 1) > 1 ? Math.ceil(dmg * atkMult) : Math.floor(dmg * atkMult));   
            if (skName && typeof _relicPetSkillMult === 'function') dmg = Math.max(1, Math.floor(dmg * _relicPetSkillMult()));
            markBossPhysicalHit(target);
            if (window.AFK_RELIC_RUNTIME) dmg=window.AFK_RELIC_RUNTIME.companionDamage(player,p,target,dmg,{kind:'pet',skillId:skName||null,element:'none',heavy:heavy}); target.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,target,dmg,{nativeRefund:'terror',kind:'melee'}):dmg));       if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(target, dmg, skName ? 'magic' : 'melee'); target.justHit = 'none'; mobWake(target);   
            let _pw = p && p.eq && p.eq.wpn ? DB.items[p.eq.wpn.id] : null;
            if (_pw && _pw.petBleed && target.curHp > 0 && typeof applyBleed === 'function') applyBleed(target, dmg, 5, 'pet');   
            _petAnimAct(p, 'attack', target.uid);
            logCombat(`\u5bf5\u7269 [${p.form}] ${skName ? `<span class="text-pink-300 font-bold">${skName}</span> ` : ''}\u653b\u64ca <span class="${getMobColor(target.lv)}">${target.n}</span>\uff0c\u9020\u6210 ${dmg}${heavy ? '\uff08\u91cd\u64ca\uff09' : ''} \u9ede\u50b7\u5bb3\uff01`, 'player-special');
            _petAfterDamage(target);
        } else {
            _petAnimAct(p, 'attack', target.uid);
            if (typeof vfxMiss === 'function') vfxMiss(target);
            logCombat(`\u5bf5\u7269 [${p.form}] \u7684\u653b\u64ca\u672a\u547d\u4e2d\u3002`, 'miss');
        }
    } catch (e) {}
    if (_snap && typeof _dpsDealt === 'function') { let _dd = _dpsDealt(_snap); if (_dd > 0) _dps.pet += _dd; }
    _combatSrc = null;
}
function petDebuffChance(p, d, target, sk) {
    let effMr = (target.st && target.st.mrhalf > 0) ? Math.floor((target.mr || 0) / 2) : (target.mr || 0);
    let ch = (sk.acc || 50) + d.tier * 8 + ((p.lv || 1) - (target.lv || 1)) * 0.5 - effMr * 0.35 + petCharmCombatBonus().hit * 0.5 - (target.boss ? 10 : 0);
    return _petClamp(ch, 5, 90);
}
function petCastSkill(p, d, target) {
    let def = PET_BOOK[p.form];
    let usable = def.sk.filter(s => p.mp >= (window.AFK_RELIC_COMPANIONS?window.AFK_RELIC_COMPANIONS.petSkillCost(p,s.mp):s.mp)  );
    if (!usable.length) return false;
    
    let sk;
    if (usable.length === 1) sk = usable[0];
    else { let tw = usable.reduce((s, x) => s + (x.w || 100 / usable.length), 0); let rr = Math.random() * tw; for (let x of usable) { rr -= (x.w || 100 / usable.length); if (rr < 0) { sk = x; break; } } sk = sk || usable[usable.length - 1]; }
    if (window.GiranCombat && !GiranCombat.permits(p,target,sk.kind === 'extra' ? 'basic' : 'magic')) return false;
    p.mp -= window.AFK_RELIC_COMPANIONS?window.AFK_RELIC_COMPANIONS.petSkillCost(p,sk.mp):sk.mp;  
    _combatSrc = 'pet';
    let _snap = (sk.kind !== 'extra' && typeof _dpsSnap === 'function') ? _dpsSnap() : null;
    try {
        _petAnimAct(p, 'skill', target.uid);
        if (sk.kind === 'extra') {   
            petAttackOnce(p, d, target, !!sk.crit, sk.add || 0, sk.n);
        } else if (sk.kind === 'debuff') {
            let ch = petDebuffChance(p, d, target, sk);
            if (Math.random() * 100 < ch) {
                target.st = target.st || newMobStatus();
                if (sk.debuff === 'slow') target.st.slow = Math.max(target.st.slow || 0, 100);
                if (sk.debuff === 'weaken') target.st.weaken = Math.max(target.st.weaken || 0, 100);
                if (sk.debuff === 'disease') target.st.disease = Math.max(target.st.disease || 0, 100);
                logCombat(`\u5bf5\u7269 [${p.form}] \u65bd\u653e <span class="text-pink-300 font-bold">${sk.n}</span>\uff0c<span class="${getMobColor(target.lv)}">${target.n}</span> \u9677\u5165${sk.debuff === 'slow' ? '\u7de9\u901f' : sk.debuff === 'weaken' ? '\u5f31\u5316' : '\u75be\u75c5'}\uff01\uff08\u547d\u4e2d\u7387 ${Math.round(ch)}%\uff09`, 'player-special');
            } else logCombat(`\u5bf5\u7269 [${p.form}] \u65bd\u653e <span class="text-pink-300 font-bold">${sk.n}</span>\uff0c\u4f46\u88ab\u62b5\u6297\u4e86\u3002\uff08\u547d\u4e2d\u7387 ${Math.round(ch)}%\uff09`, 'miss');
        } else if (sk.kind === 'dot') {   
            let _t = (sk.dur || 6) * 10, _dm = (sk.dps || 10) + Math.floor(Math.max(1, p.lv || 1) / 5);
            if (sk.dot === 'burn') target._burnDot = { left: _t, dmg: _dm, tick: 10, src: 'pet' };
            else if (sk.dot === 'bleed') {
                target.bleeds = target.bleeds || [];
                target._bleedCap = Math.max(target._bleedCap || 0, 5);
                while (target.bleeds.length >= target._bleedCap) target.bleeds.shift();
                target.bleeds.push({ dmg: _dm, ticksLeft: _t });
                target._bleedSrc = 'pet';
            } else if (sk.dot === 'poison') {
                let st2 = target.st = target.st || newMobStatus();
                st2.poison = Math.max(st2.poison || 0, _t);
                st2.poisonTick = Math.min(st2.poisonTick || 999, 10);
                st2.poisonStacks = Math.max(1, st2.poisonStacks || 0);
                st2.poisonUnit = Math.max(st2.poisonUnit || 0, _dm);
                st2.poisonDmg = st2.poisonUnit * st2.poisonStacks;
                st2.poisonSrc = 'pet';
            }
            mobWake(target);
            logCombat(`\u5bf5\u7269 [${p.form}] \u65bd\u653e <span class="text-pink-300 font-bold">${sk.n}</span>\uff0c<span class="${getMobColor(target.lv)}">${target.n}</span> \u9677\u5165${sk.dot === 'burn' ? '\u707c\u71d2' : sk.dot === 'bleed' ? '\u51fa\u8840' : '\u4e2d\u6bd2'}\uff01\uff08\u6bcf\u79d2 ${_dm} \u9ede·\u6301\u7e8c ${sk.dur || 6} \u79d2\uff09`, 'player-special');
        } else if (sk.kind === 'selfbuff') {   
            let _hd = (sk.dr || 10) + Math.floor(Math.max(1, p.lv || 1) / 10);
            p._hardenDr = _hd;
            p._hardenUntil = (state.ticks || 0) + (sk.dur || 6) * 10;
            logCombat(`\u5bf5\u7269 [${p.form}] \u65bd\u653e <span class="text-pink-300 font-bold">${sk.n}</span>\uff0c\u50b7\u5bb3\u6e1b\u514d +${_hd}\uff01\uff08\u6301\u7e8c ${sk.dur || 6} \u79d2\uff09`, 'player-special');
        } else {   
            let targets = sk.aoe ? mapState.mobs.filter(m => m && m.curHp > 0) : [target];
            let texts = [];
            let _iaMd = (typeof teamIlluAura === 'function' && teamIlluAura(p, true)) ? (teamIlluAura(p, true).md || 0) : 0;   
            targets.forEach(m => {
                let effMr = (m.st && m.st.mrhalf > 0) ? Math.floor((m.mr || 0) / 2) : (m.mr || 0);
                let core = roll(sk.d[0], sk.d[1]) + d.skillFlat + _iaMd;   
                let dmg = Math.floor(core * mrMult(effMr));
                if (sk.ele && sk.ele !== 'none' && m.e && m.e !== 'none' && typeof elementCounterMult === 'function') dmg = Math.floor(dmg * elementCounterMult(sk.ele, m.e));
                dmg = Math.max(1, dmg - (m.dr || 0));
                let magicMult = (d.damageMult || 1) * (d.magicMult || 1);
                dmg = Math.max(1, (d.magicMult || 1) > 1 ? Math.ceil(dmg * magicMult) : Math.floor(dmg * magicMult));   
                if (typeof _relicPetSkillMult === 'function') dmg = Math.max(1, Math.floor(dmg * _relicPetSkillMult()));   
                if (sk.n && sk.n.includes('\u51b0\u9310') && typeof equipSkillDmgMult === 'function') dmg = Math.max(1, Math.floor(dmg * equipSkillDmgMult(DB.skills.sk_ice_spike, 'sk_ice_spike')));   
                if (window.AFK_RELIC_RUNTIME) dmg=window.AFK_RELIC_RUNTIME.companionDamage(player,p,m,dmg,{kind:'pet',damageType:'magic',skillId:sk.n,element:sk.ele||'none'}); m.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,m,dmg,{nativeRefund:'terror',kind:'magic'}):dmg));       if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(m, dmg, 'magic'); m.justHit = sk.ele || 'none'; mobWake(m);   
                let _fz = false;   
                if (sk.freezeCh && m.curHp > 0 && Math.random() * 100 < sk.freezeCh && (window.__afkDebuffAllOff || typeof abnormalMagicHit !== 'function' || abnormalMagicHit(m))   && !(m.boss && typeof BOSS_IMMUNE !== 'undefined' && BOSS_IMMUNE.includes('freeze'))) {
                    m.st = m.st || newMobStatus(); m.st.freeze = Math.max(m.st.freeze || 0, 40); _fz = true;
                }
                texts.push(`<span class="${getMobColor(m.lv)}">${m.n}</span> ${dmg}${_fz ? '<span class="text-sky-300 font-bold">\uff08\u51b0\u51cd\uff01\uff09</span>' : ''}`);
                if (sk.drainHalf) { let heal = Math.floor(dmg / 2); if (heal > 0) p.hp = Math.min(petMhpEff(p), p.hp + heal); }
            });
            logCombat(`\u5bf5\u7269 [${p.form}] \u65bd\u653e <span class="text-pink-300 font-bold">${sk.n}</span> \u2192 ${texts.join('\u3001')}${sk.drainHalf ? '\uff08\u5438\u6536\u50b7\u5bb3\u4e00\u534a HP\uff09' : ''}`, 'player-special');
            targets.forEach(m => _petAfterDamage(m));
        }
    } catch (e) {}
    if (_snap && typeof _dpsDealt === 'function') { let _dd = _dpsDealt(_snap); if (_dd > 0) _dps.pet += _dd; }
    _combatSrc = null;
    return true;
}
function _petAfterDamage(m) {
    if (m.curHp <= 0) { let idx = mapState.mobs.findIndex(x => x && x.uid === m.uid); if (idx !== -1) killMob(idx); }
    else { try { renderMobs(); } catch (e) {} }
}

function petHardenDr(p) { return (p && p._hardenUntil && (state.ticks || 0) < p._hardenUntil) ? (p._hardenDr || 10) : 0; }

function enemyAttackPet(mob, p) {
    if(window.GiranCombat && !GiranCombat.permits(mob,p,'basic'))return;
    if (!mob || mob.curHp <= 0 || !p || p._downed || (p.hp || 0) <= 0) return;
    if (typeof _mobAnimTrigger === 'function') _mobAnimTrigger(mob, 'attack');
    mob._facePartyKey = null; delete mob._faceTgt;   
    let d = petDerive(p); if (!d) return;
    
    if (roll(1, 100) <= Math.min(window.__afkEvadeCap || 100, effResistPct(d.er))  ) { logCombat(`\u5bf5\u7269 <span class="text-sky-300 font-bold">${p.form}</span> \u8ff4\u907f\u4e86 <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684\u653b\u64ca\u3002`, 'evade', 'enemy'); return; }
    let st = mob.st || newMobStatus();
    if (st.terror > 0 && Math.random() < 0.90) return;
    let mobHitBonus = (mob.hit || 0) - (st.blindVal || 0) - (st.weaken > 0 ? 2 : 0) - (st.disease > 0 ? 4 : 0) + tamerAuraHit(mob);
    let _pst = p._statuses || {};
    let hv = stretchHitValue(mob.lv + mobHitBonus - (p.lv || 1) + (d.ac - (typeof teamAcBonus === 'function' ? teamAcBonus(p, true) : 0)) + (_pst.disease > 0 ? 8 : 0));
    let r = roll(1, 20), hit = false, heavy = false;
    if (r === 20) { hit = true; heavy = true; } else if (r !== 1 && hv >= r) hit = true;
    if (!hit) { logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u5c0d\u5bf5\u7269 <span class="text-sky-300 font-bold">${p.form}</span> \u7684\u653b\u64ca\u672a\u547d\u4e2d\u3002`, 'miss', 'enemy'); return; }
    let dc = (mob.dmg && mob.dmg[0]) || 1, ds = (mob.dmg && mob.dmg[1]) || 1;
    let dmg = (heavy ? dc * ds : roll(dc, ds)) + ((mob.db || 0) - (st.weaken > 0 ? 4 : 0) - (st.broken > 0 ? 2 : 0));
    if (mob._sherine) dmg = Math.floor(dmg * (mob._sherineMad ? 3 : 2));
    if (mob._grace) dmg = Math.floor(dmg * 1.5);
    if (window.__afkPetTankRaw) dmg = dmg * window.__afkPetTankRaw(p, dmg, mob, 'phys', null);    
    dmg -= (d.dr || 0) + petRandomPhysicalDr(p, d) + petHardenDr(p);
    dmg = Math.floor(Math.max(1, dmg) * (typeof teamDmgReduceMult === 'function' ? teamDmgReduceMult(true) : 1) * petMasteryTakenMult() * petArmorDmgReduceMult(p));   
    if (typeof ironGuardTauntWeakensAttack === 'function' && ironGuardTauntWeakensAttack(mob)) dmg = Math.floor(dmg * 0.9);   
    dmg = Math.max(1, Math.floor(dmg * riftDamageMult()));
    if (petDevotionGuardOn(p)) dmg = 0;   
    if (window.AFK_RELIC_COMPANIONS) dmg=window.AFK_RELIC_COMPANIONS.incoming(p,dmg,mob,{kind:'melee',heavy:heavy}); p.hp -= dmg; if (window.AFK_RELIC_COMPANIONS) window.AFK_RELIC_COMPANIONS.afterIncoming(p,dmg,mob);  
    _petAnimAct(p, 'hurt');
    if (!p._stunCycle) { p._atkCd = (p._atkCd || 0) + d.stunTicks; p._stunCycle = true; }   
    logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u653b\u64ca\u5bf5\u7269 <span class="text-sky-300 font-bold">${p.form}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3\u3002`, 'enemy-attack', 'enemy');
    if (p.hp <= 0) {
        _petDown(p);
    }
    petMarkDirty();
}
function applyMobMagicToPet(mob, sk, p) {
    if (!mob || mob.curHp <= 0 || !sk || !p || p._downed || (p.hp || 0) <= 0) return;
    let d = petDerive(p); if (!d) return;
    let st = p._statuses || (p._statuses = newMobStatus());
    let mr = d.mr || 0, nm = '\u5bf5\u7269·' + p.form;
    let shMul = (mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1);
    let chance = (base, src) => Math.random() * 100 < Math.max(0, (((src && src.pbase) !== undefined ? src.pbase : (sk.pbase !== undefined ? sk.pbase : base)) - mr) / 2);
    const ordinary = dur => Math.max(1,Math.round(dur*(1-Math.min(.75,window.LineageClassCombat?.value(p,'control')||0))));
    let applyPure = (type, dur, label, base) => { if (chance(base)) { st[type] = Math.max(st[type] || 0, ordinary(dur)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c${nm}${label}\uff01`, 'enemy'); } };
    if (sk.type === 'stone') { applyPure('stone', 60, '\u88ab\u77f3\u5316\u4e86', 100); return; }
    if (sk.type === 'paralyze') { applyPure('paralyze', 60, '\u88ab\u9ebb\u75fa\u4e86', 50); return; }
    if (sk.type === 'silence') { applyPure('silence', 60, '\u88ab\u6c89\u9ed8\u4e86', 60); return; }
    if (sk.type === 'magicseal') { applyPure('magicseal', 60, '\u7684\u9b54\u6cd5\u88ab\u5c01\u5370\u4e86', 100); return; }
    if (sk.type === 'freeze') { applyPure('freeze', 60, '\u88ab\u51b0\u51cd\u4e86', 200); return; }
    if (sk.type === 'sleep') { applyPure('sleep', (sk.dur || 6) * 10, '\u9677\u5165\u6c89\u7761', 150); return; }
    if (sk.type === 'stun') { applyPure('stun', 60, '\u88ab\u6688\u7729\u4e86', 150); return; }
    if (sk.type === 'slowatk') { applyPure('slowAtk', (sk.dur || 8) * 10, '\u7684\u653b\u64ca\u901f\u5ea6\u5927\u5e45\u6e1b\u6162', 150); return; }
    if (sk.type === 'weaken') { applyPure('weaken', (sk.dur || 15) * 10, '\u9677\u5165\u5f31\u5316', 150); return; }
    if (sk.type === 'disease') { applyPure('disease', (sk.dur || 20) * 10, '\u9677\u5165\u75be\u75c5', 150); return; }
    if (sk.type === 'potionfrost') { applyPure('potionFrost', (sk.dur || 8) * 10, '\u9677\u5165\u85e5\u6c34\u971c\u5316', 150); return; }
    if (sk.type === 'foulwater') { st.foulWater = Math.max(st.foulWater || 0, (sk.dur || 8) * 10); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u6c59\u6fc1\u4e4b\u6c34'}\uff0c${nm} \u9677\u5165\u6c59\u6fc1\u4e4b\u6c34\uff01\uff08\u53d7\u5230\u7684\u6cbb\u7652\u6548\u679c\u6e1b\u534a·\u6301\u7e8c ${sk.dur || 8} \u79d2\uff09`, 'enemy'); return; }   
    if (sk.type === 'frost_breath') { applyPure('slowAtk', (sk.dur || 8) * 10, '\u7684\u653b\u64ca\u901f\u5ea6\u5927\u5e45\u6e1b\u6162', 200); return; }
    if (sk.type === 'scald') { if (chance(200)) { st.scald=(sk.dur||15)*10; st.scaldDmg=shMul*(sk.d||100); st.scaldTick=(sk.tick||3)*10; } return; }
    if (sk.type === 'poison') { if (chance(100)) { st.poison=(sk.dur||6)*10; st.poisonDmg=shMul*(sk.d||1); st.poisonTick=(sk.tick||1)*10; } return; }
    if (sk.type === 'burn') { st.burn=(sk.dur||6)*10; st.burnDmg=shMul*(sk.d||1); st.burnTick=(sk.tick||1)*10; return; }
    if (sk.type === 'bleed') { if (chance(200)) { st.bleed=(sk.dur||6)*10; st.bleedDmg=shMul*(sk.d||1); st.bleedTick=(sk.tick||1)*10; } return; }
    if (!sk.dmg) return;
    let baseM = roll(sk.dmg[0], sk.dmg[1]);
    let extra = (sk.db || 0) + (sk.dbLv ? (mob.lv || 0) * (sk.dbLvMult || 1) : 0);
    if (window.__afkPetTankRaw) { let __ptm = window.__afkPetTankRaw(p, baseM + extra, mob, sk.fixedDmg ? 'fixed' : 'magic', sk); baseM *= __ptm; extra *= __ptm; }    
    let dmg = sk.fixedDmg ? (baseM + extra) : (Math.floor((baseM + extra) * (window.mrMultTaken || mrMult)(mr)) - (d.dr || 0) - petHardenDr(p));
    if (st.freeze > 0 && sk.ext_freeze) { dmg += sk.ext_freeze; if (sk.extUnfreeze) st.freeze = 0; }
    dmg = Math.max(1, Math.floor(Math.max(1, dmg * shMul) * (typeof teamDmgReduceMult === 'function' ? teamDmgReduceMult(true) : 1) * petMasteryTakenMult() * petArmorDmgReduceMult(p)));   
    dmg = Math.max(1, Math.floor(dmg * riftDamageMult()));
    if (petDevotionGuardOn(p)) dmg = 0;   
    if (window.AFK_RELIC_COMPANIONS) dmg=window.AFK_RELIC_COMPANIONS.incoming(p,dmg,mob,{kind:'magic',element:sk.ele||'none',skill:sk}); p.hp -= dmg; if (window.AFK_RELIC_COMPANIONS) window.AFK_RELIC_COMPANIONS.afterIncoming(p,dmg,mob);   _petAnimAct(p, 'hurt');
    if (!p._stunCycle) { p._atkCd = (p._atkCd || 0) + d.stunTicks; p._stunCycle = true; }
    logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c\u5c0d ${nm} \u9020\u6210 ${dmg} \u9ede\u9b54\u6cd5\u50b7\u5bb3\u3002`, 'enemy');
    if (sk.vamp || sk.vampFull) { let heal = sk.vampFull ? dmg : roll(sk.vamp[0], sk.vamp[1]); mob.curHp = Math.min(mob.hp, mob.curHp + heal); }
    if (sk.sec) {
        let s = sk.sec;
        if (s.type === 'blind' && chance(200, s)) st.blind = ordinary((s.dur || 15) * 10);
        else if (s.type === 'freeze' && chance(200, s)) st.freeze = ordinary((s.dur || 6) * 10);
        else if (s.type === 'stun' && chance(150, s)) st.stun = ordinary((s.dur || 6) * 10);
        else if (s.type === 'sleep' && chance(150, s)) st.sleep = ordinary((s.dur || 6) * 10);
        else if (s.type === 'paralyze' && chance(50, s)) st.paralyze = ordinary((s.dur || 6) * 10);
        else if (s.type === 'burn' && chance(100, s)) { st.burn=(s.dur||6)*10; st.burnDmg=shMul*(s.d||1); st.burnTick=(s.tick||1)*10; }
        else if (s.type === 'scald' && chance(200, s)) { st.scald=(s.dur||6)*10; st.scaldDmg=shMul*(s.d||1); st.scaldTick=(s.tick||1)*10; }
        else if (s.type === 'bleed' && chance(200, s)) { st.bleed=(s.dur||6)*10; st.bleedDmg=shMul*(s.d||1); st.bleedTick=(s.tick||1)*10; }
        else if (s.type === 'poison' && chance(100, s)) { st.poison=(s.dur||6)*10; st.poisonDmg=shMul*(s.d||1); st.poisonTick=(s.tick||1)*10; }
    }
    if (p.hp <= 0) _petDown(p);
    petMarkDirty();
}
function petTryPotion(p) {   
    if (typeof pvpArenaPotionBlocked === 'function' && pvpArenaPotionBlocked()) return;   
    if (!(p.potPct > 0) || p._downed) return;
    if ((p._potCd || 0) > 0) { p._potCd--; return; }
    if (p.hp <= 0 || p.hp > petMhpEff(p) * (p.potPct / 100)) return;
    let potSel = (typeof document !== 'undefined') ? document.getElementById('set-pot') : null;
    let potId = potSel ? potSel.value : 'potion_heal';
    let pdef = DB.items[potId];
    if (!pdef || pdef.val == null) return;   
    let stack = player.inv && player.inv.find(i => i.id === potId && (i.cnt || 0) > 0);
    if (!stack) {
        let _buyChk = (typeof document !== 'undefined') ? document.getElementById('set-auto-buy-pot') : null;
        if (!_buyChk || !_buyChk.checked) return;
        let _unit = (typeof shopPrice === 'function') ? shopPrice(pdef.p || 0) : (pdef.p || 0);
        let _need = 100;
        if ((player.gold || 0) < _need * _unit) return;
        player.gold -= _need * _unit;
        gainItem(potId, _need, true, true);
        logSys(`\u81ea\u52d5\u6d88\u8017 ${_need * _unit} \u91d1\u5e63\u8cfc\u8cb7\u4e86 ${_need} \u74f6${pdef.n}\uff08\u4f9b\u5bf5\u7269\u98f2\u7528\uff09\u3002`);
        stack = player.inv.find(i => i.id === potId && (i.cnt || 0) > 0);
        if (!stack) return;
    }
    stack.cnt--; if (stack.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== stack.uid);   
    let h = Math.max(1, Math.floor(potionHealBase(pdef, player) *   (1 + getConPotionPct((player.d && player.d.con) || 0) / 100)));
    if (window.AFK_RELIC_RUNTIME) h=window.AFK_RELIC_RUNTIME.foreignHeal(p,h,'potion',{item:pdef});
    if (p._statuses && p._statuses.potionFrost > 0 && !(window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.ignorePotionReduction(p)))   h = Math.max(1, Math.floor(h * 0.5));   
    if (p._statuses && p._statuses.foulWater > 0 && !(window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.ignorePotionReduction(p)))   h = Math.max(1, Math.floor(h * 0.5));   
    p.hp = Math.min(petMhpEff(p), p.hp + h);
    if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.foreignHealDone(p,h,'onPotion');  
    p._potCd = 10;
    logCombat(`\u5bf5\u7269 <span class="text-emerald-300 font-bold">${p.form}</span> \u98f2\u7528 ${pdef.n}\uff0c\u6062\u5fa9 ${h} \u9ede HP\u3002`, 'heal');
    petMarkDirty();
}
function _petReviveDone(p, via) {
    p._downed = false; p._reviveCd = 0;
    p.hp = Math.max(1, Math.floor(petMhpEff(p) * 0.5)); p.mp = p.mmp + (((typeof petDerive === 'function' && petDerive(p)) || {}).mmpBonus || 0);   
    p._animAct = null; p._statuses = newMobStatus();
    logCombat(`<span class="text-green-300 font-bold">\u5bf5\u7269 ${p.form} \u5fa9\u6d3b\u4e86\uff01</span>\uff08${via}\uff09`, 'heal');
    petDevotionGrant(p);   
    petMarkDirty();
    try { renderSquadPanel(); } catch (e) {}
}

function petDevotionGrant(p) {
    if (!(player && player.eq && player.eq.amulet && (DB.items[player.eq.amulet.id] || {}).petReviveBuff)) return;
    p._reviveGuardUntil = ((typeof state !== 'undefined' && state.ticks) || 0) + 80;
    logCombat(`<span class="font-bold text-pink-300">\u3010\u73cd\u611b\u5925\u4f34\u7684\u57f7\u5ff5\u3011</span>\u5b88\u8b77 ${p.form}\uff1a8 \u79d2\u5167\u53d7\u5230\u50b7\u5bb3 \u2212100%\u3001\u984d\u5916\u50b7\u5bb3 +8\u3002`, 'player-special');
}
function petDevotionGuardOn(p) { return !!(p && (p._reviveGuardUntil || 0) > (((typeof state !== 'undefined' && state.ticks) || 0))); }



function petsReviveAtTown() {
    let outs = (typeof petsOutList === 'function') ? petsOutList() : [];
    if (!outs.length) return;
    let n = 0;
    outs.forEach(p => {
        if (p._downed) { p._downed = false; p._reviveCd = 0; p._animAct = null; n++; petDevotionGrant(p); }   
        p.hp = petMhpEff(p);   
        p.mp = (p.mmp || 0) + (((typeof petDerive === 'function' && petDerive(p)) || {}).mmpBonus || 0);
        p._statuses = newMobStatus();
    });
    petMarkDirty();
    if (n) { try { logCombat(`<span class="text-green-300 font-bold">\u56de\u5230\u5b89\u5168\u5340\uff0c${n} \u96bb\u5012\u4e0b\u7684\u5bf5\u7269\u5df2\u6062\u5fa9\u3002</span>`, 'heal'); } catch (e) {} }
    try { renderSquadPanel(); } catch (e) {}
}
function petRevive(uidv, method) {   
    let p = _petFind(uidv); if (!p || !p._downed) return;
    if (method === 'rez') {
        if (!(player.skills || []).includes('sk_resurrection')) { logSys('<span class="text-red-400">\u4f60\u5c1a\u672a\u7fd2\u5f97 \u8fd4\u751f\u8853\u3002</span>'); return; }
        
        
        
        let _rk = DB.skills.sk_resurrection;
        let cost = (player.d && typeof player.d.getMpCost === 'function' && _rk) ? player.d.getMpCost(_rk.mp, _rk.tier) : 50;
        if (player.mp < cost) { logSys('<span class="text-red-400">MP \u4e0d\u8db3\uff0c\u7121\u6cd5\u65bd\u653e\u8fd4\u751f\u8853\u3002</span>'); return; }
        player.mp -= cost;
        _petReviveDone(p, '\u8fd4\u751f\u8853');
    } else {
        if ((p._reviveCd || 0) > 0) { logSys(`<span class="text-red-400">\u5fa9\u6d3b\u5377\u8ef8\u5c1a\u9700 ${Math.ceil(p._reviveCd / 10)} \u79d2\u624d\u80fd\u5c0d ${p.form} \u751f\u6548\u3002</span>`); return; }
        let sc = player.inv.find(i => i.id === 'scroll_revive' && (i.cnt || 0) > 0);
        if (!sc) { logSys('<span class="text-red-400">\u8eab\u4e0a\u6c92\u6709\u5fa9\u6d3b\u5377\u8ef8\u3002</span>'); return; }
        sc.cnt--; if (sc.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== sc.uid);
        _petReviveDone(p, '\u5fa9\u6d3b\u5377\u8ef8');
    }
}


function _petStorageScrollState(div) {
    if (!div || !div.querySelector || !div.querySelector('[data-petui]')) return { host: 0, list: 0 };
    let list = div && div.querySelector ? div.querySelector('[data-pet-storage-list]') : null;
    return {
        host: div && Number.isFinite(div.scrollTop) ? div.scrollTop : 0,
        list: list && Number.isFinite(list.scrollTop) ? list.scrollTop : 0
    };
}
function _petStorageRestoreScroll(div, pos) {
    if (!div || !pos) return;
    let apply = function () {
        try {
            div.scrollTop = pos.host || 0;
            let list = div.querySelector ? div.querySelector('[data-pet-storage-list]') : null;
            if (list) list.scrollTop = Math.min(pos.list || 0, Math.max(0, list.scrollHeight - list.clientHeight));
        } catch (e) {}
    };
    apply();
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(apply);
}
function renderPetStorageNPC(div, confirmUid) {
    
    let hostName = ((document.getElementById('interaction-npc-name') || {}).innerText || '').trim() || '\u5305\u6b66';
    let scrollState = _petStorageScrollState(div);
    let list = petRoster();
    let cha = (player.d && player.d.cha) || 0;
    let alienRows = petAliens().map(p => `<div class="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-sm text-slate-400"><img src="${AfkXver.ICON}" alt="" style="width:32px;height:32px;margin:0 6px;"><span class="font-bold">${AfkXver.esc(p.form || '\uff1f')}</span> Lv.${Number(p.lv) || 1} <span class="text-red-500 text-xs font-bold">[\u7121\u6cd5\u4f7f\u7528]</span></div>`).join('');
    let rows = list.map(p => {
        let def = PET_BOOK[p.form] || {};
        let d = petDerive(p) || {};
        let cb = petCharmCombatBonus();
        let need = def.cha || 6;
        let _evoOpts = petEvoOptions(p);   
        let canEvo = _evoOpts.length > 0;
        let _evoTip = _evoOpts.map(o => (DB.items[o.fruitId] ? DB.items[o.fruitId].n : o.fruitId) + '\u2192' + o.target).join('\u3000\u6216\u3000');
        let thumb = 'assets/anim/' + encodeURIComponent(p.form) + '/d6/idle_0.png';
        let expPct = Math.min(100, Math.floor((p.exp || 0) / petExpReq(p.lv) * 100));
        let isOut = !!_petCurrentOwnerKey() && String(p.outOwner || '') === _petCurrentOwnerKey();
        let otherOut = !!_petOutStateKey(p) && !isOut;
        if (confirmUid === p.uid && !p.locked) {
            return `<div class="flex items-center justify-between gap-2 bg-red-950/60 border border-red-700 rounded px-2 py-2 text-sm">
                <span class="text-red-300 font-bold">\u78ba\u5b9a\u8981\u653e\u751f ${petDisplayName(p)}\uff08Lv.${p.lv}\uff09\u55ce\uff1f\u653e\u751f\u5f8c\u5c07\u6c38\u9060\u6d88\u5931\uff01</span>
                <span class="flex gap-2 shrink-0">
                    <button onclick="petReleaseConfirm('${p.uid}',true)" class="btn px-3 py-1 text-xs font-bold" style="background:linear-gradient(135deg,#7f1d1d,#b91c1c);color:#fecaca;border-color:#dc2626;">\u78ba\u5b9a\u653e\u751f</button>
                    <button onclick="petReleaseConfirm('${p.uid}',false)" class="btn px-3 py-1 text-xs font-bold">\u53d6\u6d88</button>
                </span>
            </div>`;
        }
        return `<div class="flex items-center gap-2 bg-slate-800 border ${isOut ? 'border-emerald-600' : 'border-slate-600'} rounded px-2 py-1.5 text-sm"${otherOut ? ' style="opacity:.5;filter:grayscale(.9);" title="\u5176\u4ed6\u89d2\u8272\u51fa\u6230\u4e2d\uff0c\u7121\u6cd5\u9078\u53d6\u2014\u2014\u8acb\u7531\u539f\u89d2\u8272\u6536\u56de"' : ''}>
            <button type="button" onclick="petToggleLock('${p.uid}')" ${otherOut ? 'disabled' : ''} class="btn shrink-0" style="width:24px;height:30px;padding:0;display:flex;align-items:center;justify-content:center;font-size:14px;background:${p.locked ? 'linear-gradient(135deg,#713f12,#a16207)' : '#1e293b'};border-color:${p.locked ? '#eab308' : '#475569'};color:${p.locked ? '#fef3c7' : '#94a3b8'};${otherOut ? 'opacity:.4;' : ''}" title="${otherOut ? '\u5176\u4ed6\u89d2\u8272\u51fa\u6230\u4e2d\uff0c\u7121\u6cd5\u4fee\u6539' : (p.locked ? '\u89e3\u9664\u9396\u5b9a' : '\u9396\u5b9a\u5bf5\u7269\u4e26\u96b1\u85cf\u653e\u751f\u9078\u9805')}" aria-label="${p.locked ? '\u89e3\u9664\u9396\u5b9a' : '\u9396\u5b9a\u5bf5\u7269'}">${p.locked ? '\ud83d\udd12' : '\ud83d\udd13'}</button>
            <span class="shrink-0" style="width:44px;height:40px;display:flex;align-items:center;justify-content:center;overflow:hidden;"><img src="${thumb}" alt="" style="max-width:44px;max-height:40px;image-rendering:pixelated;" onerror="this.style.display='none'"></span>
            <span class="flex-1 min-w-0">
                <span class="font-bold ${isOut ? 'text-emerald-300' : 'text-white'}">${p.form}</span>
                <span class="text-amber-300"> Lv.${p.lv}</span>
                <span class="text-slate-400 text-xs">\uff08${(window.__afkPet3 && window.__afkPet3.label && window.__afkPet3.label(p)) || PET_KIND_LABEL[def.kind] || ''}·\u9b45\u529b${need}${isOut ? '·\u672c\u89d2\u8272\u51fa\u6230\u4e2d' : (otherOut ? '·\u5176\u4ed6\u89d2\u8272\u51fa\u6230\u4e2d' : '')}\uff09</span><br>
                <span class="text-xs text-slate-300">HP ${Math.min(p.hp, petMhpEff(p))}/${petMhpEff(p)}\u3000MP ${p.mp}/${p.mmp + (d.mmpBonus || 0)}\u3000EXP ${expPct}%\u3000\u653b1D${Math.max(1, Math.round(d.dice * (d.damageMult || 1) * (d.attackMult || 1)))}+${Math.round((d.flat + cb.dmg) * (d.damageMult || 1) * (d.attackMult || 1))} \u547d\u4e2d${d.hit + cb.hit} AC${d.ac} \u6e1b\u514d${d.dr} ER${d.er} MR${d.mr}</span>${(window.__afkPet3 && window.__afkPet3.rowHtml) ? window.__afkPet3.rowHtml(p, otherOut) : ''}
            </span>
            <span class="flex gap-1 shrink-0 flex-wrap justify-end" style="max-width:210px">
                ${!otherOut && canEvo && p.lv >= 30 ? `<button onclick="petEvolve('${p.uid}')" class="btn px-2 py-1 text-xs font-bold" style="background:linear-gradient(135deg,#713f12,#ca8a04);color:#fef9c3;border-color:#eab308;" title="\u9032\u5316\uff1a${_evoTip}\uff08\u5169\u7a2e\u679c\u5be6\u90fd\u6709\u53ef\u9078\u64c7\uff09">\u9032\u5316</button>` : ''}
                <button onclick="petGearOpen('${p.uid}','wpn')" ${otherOut ? 'disabled' : ''} class="btn px-2 py-1 text-xs font-bold" style="border-color:${p.eq && p.eq.wpn ? '#f59e0b' : '#475569'};color:${p.eq && p.eq.wpn ? '#fcd34d' : '#94a3b8'};${otherOut ? 'opacity:.4;' : ''}" title="${p.eq && p.eq.wpn && DB.items[p.eq.wpn.id] ? DB.items[p.eq.wpn.id].n + ((p.eq.wpn.en || 0) > 0 ? '+' + p.eq.wpn.en : '') : '\u672a\u88dd\u5099\u5bf5\u7269\u6b66\u5668'}">\u6b66\u5668</button>
                <button onclick="petGearOpen('${p.uid}','arm')" ${otherOut ? 'disabled' : ''} class="btn px-2 py-1 text-xs font-bold" style="border-color:${p.eq && p.eq.arm ? '#f59e0b' : '#475569'};color:${p.eq && p.eq.arm ? '#fcd34d' : '#94a3b8'};${otherOut ? 'opacity:.4;' : ''}" title="${p.eq && p.eq.arm && DB.items[p.eq.arm.id] ? DB.items[p.eq.arm.id].n + ((p.eq.arm.en || 0) > 0 ? '+' + p.eq.arm.en : '') : '\u672a\u88dd\u5099\u5bf5\u7269\u9632\u5177'}">\u9632\u5177</button>
                <button onclick="petDeployToggle('${p.uid}')" ${otherOut ? 'disabled' : ''} class="btn px-2 py-1 text-xs font-bold" style="background:linear-gradient(135deg,${isOut ? '#374151,#4b5563' : (otherOut ? '#334155,#475569' : '#065f46,#059669')});color:${isOut ? '#e5e7eb' : (otherOut ? '#94a3b8' : '#a7f3d0')};border-color:${isOut ? '#6b7280' : (otherOut ? '#64748b' : '#10b981')};${otherOut ? 'opacity:.65;' : ''}">${isOut ? '\u6536\u56de' : (otherOut ? '\u4f7f\u7528\u4e2d' : '\u51fa\u6230')}</button>
                ${otherOut || p.locked ? '' : `<button onclick="petRelease('${p.uid}')" class="btn px-2 py-1 text-xs font-bold" style="background:linear-gradient(135deg,#7f1d1d,#991b1b);color:#fecaca;border-color:#b91c1c;">\u653e\u751f</button>`}
            </span>
        </div>`;
    }).join('');
    let evoCnt = player.inv.filter(i => i.id === 'item_evo_fruit').reduce((s, i) => s + (i.cnt || 0), 0);
    let vicCnt = player.inv.filter(i => i.id === 'item_victory_fruit').reduce((s, i) => s + (i.cnt || 0), 0);
    div.innerHTML = `
    <div class="flex flex-col gap-3 p-1" data-petui="1">
        <div class="text-slate-300 text-sm leading-relaxed">${hostName}\uff1a\u6211\u5e6b\u4f60\u7167\u9867\u6355\u7372\u7684\u5bf5\u7269\u3002<b class="text-amber-300">\u6700\u591a\u4fdd\u7ba1 ${PET_STORAGE_MAX} \u96bb\uff0c\u540c\u4e00\u6a21\u5f0f\u7684\u89d2\u8272\u5171\u901a</b>\u3002\u5176\u4ed6\u89d2\u8272\u51fa\u6230\u4e2d\u7684\u5bf5\u7269\u6703\u986f\u793a\u300c\u4f7f\u7528\u4e2d\u300d\uff0c<b class="text-amber-200">\u5fc5\u9808\u5148\u7531\u539f\u89d2\u8272\u6536\u56de\uff0c\u4e0d\u80fd\u76f4\u63a5\u8f49\u79fb</b>\u3002\u4f7f\u7528\u8a98\u6355\u9053\u5177\u5f8c\u64ca\u6bba\u5c0d\u61c9\u7684\u52d5\u7269\u5373\u53ef\u6355\u7372\uff1b\u9ede\u300c\u51fa\u6230\u300d\u8b93\u5bf5\u7269\u52a0\u5165\u968a\u4f0d\uff08\u6700\u591a ${(window.AFK_RELIC_COMPANIONS?window.AFK_RELIC_COMPANIONS.petSlots(PET_CARRY_MAX):PET_CARRY_MAX)  } \u96bb·\u4f9d\u5bf5\u7269\u9700\u6c42\u6d88\u8017\u9b45\u529b\uff09\u3002<b class="text-amber-300">\u53ea\u6709\u300c\u4e00\u822c\u578b\u614b\u300d\u7684\u5bf5\u7269\uff08Lv30 \u4ee5\u4e0a\uff09\u53ef\u9032\u5316\uff0c\u4e14\u6709\u5169\u689d\u8def</b>\uff1a\u7528\u300c\u9032\u5316\u679c\u5be6\u300d\u2192\u5c0d\u61c9\u7684\u9ad8\u7b49\u578b\u614b\uff0c\u6216\u7528\u300c\u52dd\u5229\u679c\u5be6\u300d\u2192\u9ec3\u91d1\u9f8d\uff1b\u5169\u7a2e\u679c\u5be6\u90fd\u5e36\u5728\u8eab\u4e0a\u6642\uff0c\u9032\u5316\u524d\u53ef\u81ea\u884c\u9078\u64c7\u8981\u8d70\u54ea\u689d\u8def\u3002\u9ad8\u7b49\u578b\u614b\u8207\u9ec3\u91d1\u9f8d\u90fd\u662f\u6700\u7d42\u578b\u614b\u3001\u4e0d\u6703\u518d\u9032\u5316\u2014\u2014\u8eab\u4e0a\u6c92\u6709\u679c\u5be6\u53ef\u662f\u4e0d\u80fd\u9032\u5316\u7684\u5594\u3002</div>
        <div class="flex items-center gap-4 bg-slate-800/60 border border-slate-600 rounded p-3 text-sm flex-wrap">
            <span>\u4fdd\u7ba1\uff1a<span class="text-amber-300 font-bold">${list.length}/${PET_STORAGE_MAX}</span></span>
            <span>\u51fa\u6230\uff1a<span class="text-emerald-300 font-bold">${petsOutList().length}/${(window.AFK_RELIC_COMPANIONS?window.AFK_RELIC_COMPANIONS.petSlots(PET_CARRY_MAX):PET_CARRY_MAX)  }</span></span>
            <span>\u9b45\u529b\uff1a<span class="${petChaUsed() > cha ? 'text-red-400' : 'text-green-400'} font-bold">${petChaUsed()}/${cha}</span></span>
            <span>\u9032\u5316\u679c\u5be6×<span class="text-amber-300 font-bold">${evoCnt}</span>\u3000\u52dd\u5229\u679c\u5be6×<span class="text-amber-300 font-bold">${vicCnt}</span></span>
        </div>
        <div class="flex flex-col gap-1 overflow-y-auto pr-1" data-pet-storage-list="1" style="max-height:380px">${(rows + alienRows) || '<div class="text-slate-500 text-sm text-center py-6">\u4fdd\u7ba1\u7bb1\u7a7a\u7a7a\u5982\u4e5f\u2014\u2014\u53bb\u4f7f\u7528\u8a98\u6355\u9053\u5177\u6355\u6349\u5bf5\u7269\u5427\uff01</div>'}</div>
    </div>`;
    _petStorageRestoreScroll(div, scrollState);
}


function renderPetTeamHTML() {
    let outs = petsOutList();
    if (!outs.length) return '';
    return outs.map(p => {
        let _mmpEff = p.mmp + (((typeof petDerive === 'function' && petDerive(p)) || {}).mmpBonus || 0);   
        let _mhpE = petMhpEff(p); let hpPct = Math.max(0, Math.min(100, Math.floor(p.hp / Math.max(1, _mhpE) * 100)));
        let mpPct = Math.max(0, Math.min(100, Math.floor(p.mp / Math.max(1, _mmpEff) * 100)));
        let expPct = Math.min(100, Math.floor((p.exp || 0) / petExpReq(p.lv) * 100));
        let thumb = 'assets/anim/' + encodeURIComponent(p.form) + '/d6/idle_0.png';
        
        if (p._downed) {
            return `<div class="bg-slate-800/80 border border-red-800 rounded text-xs flex items-center gap-2" style="padding:3px 6px;">
                <img src="${thumb}" alt="" style="width:26px;height:22px;object-fit:contain;image-rendering:pixelated;filter:grayscale(1);" onerror="this.style.display='none'">
                <span class="flex-1" style="font-size:12px;line-height:1.3;"><span class="text-red-400 font-bold">\ud83d\udc3e ${p.form}</span> <span class="text-slate-400">Lv.${p.lv}·\u5012\u5730</span><br>
                <span class="text-slate-400">${(p._reviveCd || 0) > 0 ? `\u5377\u8ef8\u5fa9\u6d3b\u5012\u6578 ${Math.ceil(p._reviveCd / 10)} \u79d2` : '\u53ef\u7528\u5377\u8ef8\u5fa9\u6d3b'}</span></span>
                <span class="flex gap-1">
                    <button onclick="petRevive('${p.uid}','rez')" class="btn font-bold" style="padding:0 6px;font-size:12px;height:18px;background:linear-gradient(135deg,#065f46,#059669);color:#a7f3d0;border-color:#10b981;">\u8fd4\u751f\u8853</button>
                    <button onclick="petRevive('${p.uid}','scroll')" class="btn font-bold" style="padding:0 6px;font-size:12px;height:18px;">\u5377\u8ef8</button>
                </span>
            </div>`;
        }
        return `<div class="bg-slate-800/80 border border-slate-600 rounded text-xs" style="padding:3px 6px;">
            <div class="flex items-center gap-2">
                <img src="${thumb}" alt="" style="width:26px;height:22px;object-fit:contain;image-rendering:pixelated;" onerror="this.style.display='none'">
                <span class="flex-1 min-w-0" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><span class="text-emerald-300 font-bold">\ud83d\udc3e ${p.form}</span> <span class="text-amber-300">Lv.${p.lv}</span> <span class="text-slate-400" style="font-size:12px;">EXP ${expPct}%</span></span>
                <span class="text-slate-400 whitespace-nowrap" style="font-size:12px;">HP&lt;<input type="number" inputmode="numeric" aria-label="\u5bf5\u7269\u559d\u6c34 HP \u9580\u6abb" min="0" max="95" value="${p.potPct || 0}" oninput="petSetPotPct('${p.uid}',this.value)" onchange="petSetPotPct('${p.uid}',this.value)" class="w-11 bg-slate-900 border border-slate-600 rounded px-1 text-center" style="font-size:12px;height:22px;padding-top:0;padding-bottom:0;">%\u559d\u6c34</span>
            </div>
            <div class="compact-dual-vitals" style="margin-top:2px;">
                <div class="bar-bg compact-team-bar" title="HP ${p.hp}/${_mhpE}"><div class="bar-fill" style="width:${hpPct}%;background:linear-gradient(90deg,#dc2626,#f87171);"></div><div class="bar-text text-white">${p.hp}/${_mhpE}</div></div>
                <div class="bar-bg compact-team-bar" title="MP ${p.mp}/${_mmpEff}"><div class="bar-fill" style="width:${mpPct}%;background:linear-gradient(90deg,#2563eb,#60a5fa);"></div><div class="bar-text text-white">${p.mp}/${_mmpEff}</div></div>
            </div>
        </div>`;
    }).join('');
}


let _pet8Cache = {};   
const PET_ANIM_FPS = 8, PET_ANIM_MAXF = 40;
function _pet8Probe(form, dir) {
    let key = form + '#' + dir;
    if (_pet8Cache[key] !== undefined) return;
    _pet8Cache[key] = 'probing';
    let folder = 'assets/anim/' + encodeURIComponent(form) + '/d' + dir + '/';
    let out = { shadow: {} };
    let acts = ['walk', 'idle', 'attack', 'skill', 'hurt', 'death'];
    let pending = acts.length * 2;
    let finish = () => { if (--pending > 0) return; _pet8Cache[key] = out.idle ? out : null; };
    let probeSeq = (target, k, pfx, minF) => {   
        _probeFramesWin(i => folder + pfx + i + '.png', PET_ANIM_MAXF, minF || 2, frames => { target[k] = frames; finish(); }, true);
    };
    acts.forEach(a => { probeSeq(out, a, a + '_', a === 'hurt' ? 1 : 2); probeSeq(out.shadow, a, a + '_s_', 1); });
}
function _petLayerHost() { return document.getElementById('battle-view') || document.getElementById('mob-list'); }   
function _petLayerEl() {
    let host = _petLayerHost(); if (!host) return null;
    let layer = document.getElementById('pet-layer');
    if (!layer) {
        layer = document.createElement('div');
        layer.id = 'pet-layer';
        layer.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:6;overflow:hidden;';
        if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
        host.appendChild(layer);
    } else if (layer.parentNode !== host) { try { host.appendChild(layer); } catch (e) {} }
    return layer;
}
function _petSpriteEl(layer, p) {
    let el = layer.querySelector('[data-pet="' + p.uid + '"]');
    if (!el) {
        el = document.createElement('div');
        el.setAttribute('data-pet', p.uid);
        el.style.cssText = 'position:absolute;transform:translate(-50%,-100%);will-change:left,top;transition:left .14s linear,top .14s linear;';   
        let sh = document.createElement('img'); sh.className = 'pet-shadow'; sh.style.cssText = 'position:absolute;left:0;top:0;image-rendering:pixelated;';
        let im = document.createElement('img'); im.className = 'pet-body'; im.style.cssText = 'position:relative;image-rendering:pixelated;';
        el.appendChild(sh); el.appendChild(im);
        layer.appendChild(el);
    }
    return el;
}
function _petWanderStep(p, host, hostRect) {
    
    if (p._px == null) { p._px = 0.15 + Math.random() * 0.5; p._py = 0.6 + Math.random() * 0.3; p._wt = 0; }
    let alive = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs.filter(m => m && m.curHp > 0) : [];
    let speed = 0.06 / PET_ANIM_FPS;   
    if (alive.length && !p._downed) {
        
        let tgt = alive.find(m => m.uid === p._faceMobUid) || alive[0];
        let r = (typeof _vfxSlotRect === 'function') ? _vfxSlotRect(tgt.uid) : null;
        let hr = hostRect || host.getBoundingClientRect();
        if (r && r.width && hr.width) {
            let tx = (r.left + r.width / 2 - hr.left) / hr.width, ty = Math.min(0.95, Math.max(0.55, (r.top + r.height * 0.9 - hr.top) / hr.height));
            let dx = tx - p._px, dy = ty - p._py, dist = Math.sqrt(dx * dx + dy * dy);
            let stop = 0.10;   
            if (dist > stop) {
                p._px += dx / dist * speed * 1.6; p._py += dy / dist * speed * 1.6;
                p._dir = _vec2dir(dx * hr.width, dy * hr.height);
                p._moving = true;
            } else { p._moving = false; p._dir = _vec2dir(dx * hr.width, dy * hr.height); }
        } else p._moving = false;
    } else {
        
        p._wt = (p._wt || 0) - 1;
        if (p._wt <= 0) {
            if (p._wx == null || Math.random() < 0.5) { p._wx = 0.05 + Math.random() * 0.9; p._wy = 0.55 + Math.random() * 0.4; p._wt = 30 + Math.floor(Math.random() * 50); }
            else { p._wx = null; p._wt = 15 + Math.floor(Math.random() * 40); }   
        }
        if (p._wx != null) {
            let dx = p._wx - p._px, dy = p._wy - p._py, dist = Math.sqrt(dx * dx + dy * dy);
            if (dist > 0.015) {
                p._px += dx / dist * speed; p._py += dy / dist * speed;
                let hr = hostRect || host.getBoundingClientRect();
                p._dir = _vec2dir(dx * (hr.width || 800), dy * (hr.height || 242));
                p._moving = true;
            } else { p._wx = null; p._moving = false; }
        } else p._moving = false;
    }
    p._px = Math.max(0.03, Math.min(0.97, p._px)); p._py = Math.max(0.52, Math.min(0.97, p._py));
}
function _petFieldRoster() {
    if (typeof player === 'undefined' || !player?.cls) return [];
    return petsOutList().concat(typeof summonRenderList === 'function' ? summonRenderList() : [],
        typeof guardRenderList === 'function' ? guardRenderList() : []);
}
function _petAnimApply() {
    try {
        if (typeof document !== 'undefined' && document.hidden) return;
        let bv = document.getElementById('battle-view');
        let host = _petLayerHost();
        let layer = _petLayerEl();
        if (!host || !layer) return;
        let outs = _petFieldRoster();
        let show = _petInWild() && !(bv && bv.classList.contains('hidden'));
        
        layer.querySelectorAll('[data-pet]').forEach(el => { if (!show || !outs.some(p => p.uid === el.getAttribute('data-pet'))) el.remove(); });
        if (!show) return;
        let hostRect = (typeof window.__afkHostRect === 'function') ? window.__afkHostRect(host) : host.getBoundingClientRect();    
        const mapped = window.__dimMapCompanions?.(outs);
        for (let p of outs) {
            const pose = mapped?.get(p.uid);
            if (!mapped && !p._downed) _petWanderStep(p, host, hostRect);   
            let dir = pose?.heading ?? p._dir ?? 6;
            let gfxForm = p.formGfx || p.form;   
            let a = _pet8Cache[gfxForm + '#' + dir];
            if (a === undefined) _pet8Probe(gfxForm, dir);
            if (!a || a === 'probing') {
                let fb = (p._dirLoaded != null) ? p._dirLoaded : 6;
                a = _pet8Cache[gfxForm + '#' + fb];
                if (a === undefined) _pet8Probe(gfxForm, fb);
                if (!a || a === 'probing') continue;
            } else p._dirLoaded = dir;
            let el = _petSpriteEl(layer, p);
            if (!mapped) {
                el.style.left = (p._px * 100) + '%';
                el.style.top = (p._py * 100) + '%';
            }
            
            let act = null, f = 0;
            if (p._downed) {
                let seq = a.death;
                if (seq) { let ff = Math.floor((Date.now() - ((p._animAct && p._animAct.t) || 0)) / (1000 / PET_ANIM_FPS)); act = 'death'; f = Math.min(seq.length - 1, ff); }
            } else if (p._animAct) {
                let playback = _petPlayback.get(p);
                if (playback?.event === p._animAct && playback.readable && playback.next) {
                    _petStartPose(p, playback.next);
                    playback = _petPlayback.get(p);
                }
                let k = p._animAct.k, seq = a[k] || (k === 'skill' ? a.attack : null);
                if (seq) {
                    const now = Date.now();
                    const live = playback?.event === p._animAct;
                    if (live && playback.started === null) playback.started = now;
                    let ff = Math.floor((now - (live ? playback.started : p._animAct.t)) / (1000 / PET_ANIM_FPS));
                    if (live && !playback.readable) ff = Math.min(ff, seq.length - 1);
                    if (live && ff < seq.length) {
                        playback.readable ||= seq.length === 1 || (playback.frame >= 0 && ff !== playback.frame);
                        playback.frame = ff;
                    }
                    if (ff < seq.length) { act = a[k] ? k : 'attack'; f = ff; } else p._animAct = null;
                } else if (playback?.event === p._animAct && playback.next) _petStartPose(p, playback.next);
                else p._animAct = null;
            }
            if (act === null) {
                const moving = mapped ? pose?.walking : p._moving;
                let seq = (moving && a.walk) ? a.walk : a.idle;
                act = (moving && a.walk) ? 'walk' : 'idle';
                let ofs = 0; { let s = String(p.uid); for (let j = 0; j < s.length; j++) ofs += s.charCodeAt(j); }
                f = (Math.floor(Date.now() / (1000 / PET_ANIM_FPS)) + ofs) % seq.length;
            }
            let seq = a[act]; if (!seq || !seq[f]) continue;
            let im = el.querySelector('.pet-body'), sh = el.querySelector('.pet-shadow');
            if (im.src !== seq[f].src) im.src = seq[f].src;
            let sseq = a.shadow && a.shadow[act];
            if (sh) {
                if (sseq && sseq.length) { let sf = f < sseq.length ? f : f % sseq.length; if (sh.style.visibility === 'hidden') sh.style.visibility = ''; if (sh.src !== sseq[sf].src) sh.src = sseq[sf].src; }
                else if (sh.style.visibility !== 'hidden') sh.style.visibility = 'hidden';
            }
            if (p._downed && im.style.opacity !== '0.75') im.style.opacity = '0.75';
            else if (!p._downed && im.style.opacity) im.style.opacity = '';
        }
    } catch (e) {}
}
setInterval(() => { if (typeof state !== 'undefined' && state && state.ff) return; if (document.hidden) return; _petAnimApply(); }, 1000 / PET_ANIM_FPS);   


const _PET_LEGACY_COLLARS = { 'new_item_184': '\u675c\u8cd3\u72d7', 'new_item_185': '\u72fc', 'new_item_collar_husky': '\u54c8\u58eb\u5947', 'new_item_238': '\u7267\u7f8a\u72ac', 'new_collar_rabbit': '\u66b4\u8d70\u5154', 'new_collar_fox': '\u72d0\u72f8', 'new_collar_beagle': '\u5c0f\u7375\u72ac', 'new_collar_stbernard': '\u8056\u4f2f\u7d0d\u72ac' };
const _PET_LEGACY_REMOVE = ['new_item_143', 'new_item_142', 'new_fruit_rabbit', 'new_fruit_fox', 'new_fruit_beagle', 'new_fruit_stbernard'];   
function petMigrateLegacy() {
    try {
        if (!player) return;
        
        if (player.eq && player.eq.pet) {
            let _pg = player.eq.pet;
            if (typeof _pg.cnt === 'undefined') _pg.cnt = 1;
            if (!invMergeBack(_pg)) player.inv.push(_pg);
            player.eq.pet = null; delete player.eq.pet;
            logSys(`<span class="text-amber-200">\u5bf5\u7269\u88dd\u5099\u6539\u70ba\u6bcf\u96bb\u5bf5\u7269\u500b\u5225\u7a7f\u6234\uff1a\u539f\u300c\u5bf5\u7269\u88dd\u5099\u300d\u6b04\u4e0a\u7684 ${DB.items[_pg.id] ? DB.items[_pg.id].n : _pg.id}${(_pg.en || 0) > 0 ? '+' + _pg.en : ''} \u5df2\u653e\u56de\u80cc\u5305\uff0c\u8acb\u81f3\u5bf5\u7269\u4fdd\u7ba1\uff08\u4e9e\u4e01 \u5305\u6b66\uff0f\u53e4\u9b6f\u4e01 \u5967\u65af\u4e01\uff09\u70ba\u5bf5\u7269\u88dd\u4e0a\u3002</span>`);
        }
        let converted = 0, lost = 0;
        let convert = (id, cnt) => {
            let form = _PET_LEGACY_COLLARS[id]; if (!form) return 0;   
            for (let i = 0; i < cnt; i++) {
                if (petRoster().length >= PET_STORAGE_MAX) { lost += cnt - i; return cnt - i; }
                let inst = petNewInstance(form); if (inst) { petRoster().push(inst); converted++; (player.afkCollars = player.afkCollars || []).push({ id, pet: inst.uid }); }
            }
            return 0;
        };
        
        let dead = Object.keys(_PET_LEGACY_COLLARS);
        const sweep = list => (list || []).filter(i => { if (!i || !dead.includes(i.id)) return !!i; if (!_PET_LEGACY_COLLARS[i.id]) return false; let left = convert(i.id, i.cnt || 1); if (left > 0) { i.cnt = left; return true; } return false; });
        player.inv = sweep(player.inv);
        try { let wh = loadWarehouse(); if (_whLoadOk !== false && (wh.items || []).some(i => i && dead.includes(i.id))) { wh.items = sweep(wh.items); saveWarehouse(wh); } } catch (e) { console.warn('\u5009\u5eab\u820a\u5bf5\u7269\u9053\u5177', e); }
        
        if (Array.isArray(player.petStorage)) {
            player.petStorage = sweep(player.petStorage);
            if (!player.petStorage.length) delete player.petStorage;
        }
        if (Array.isArray(player.partners) && player.partners.length) player.partners = [];
        if (player.buffs && player.buffs.taming) delete player.buffs.taming;   
        if (converted || lost) {
            petMarkDirty(); petRosterSave();
            logSys(`<span class="text-amber-300 font-bold">\ud83d\udc3e \u5925\u4f34\u7cfb\u7d71\u6539\u7248\uff1a</span>\u4f60\u7684 ${converted} \u500b\u9805\u5708\u5df2\u8f49\u63db\u70ba\u5bf5\u7269\u4e26\u9001\u5f80\u5305\u6b66\u7684\u5bf5\u7269\u4fdd\u7ba1${lost ? `\uff08\u4fdd\u7ba1\u5df2\u6eff\uff0c\u9084\u6709 ${lost} \u500b\u9805\u5708\u5148\u7559\u8457\uff0c\u7a7a\u51fa\u4f4d\u7f6e\u5f8c\u91cd\u65b0\u9032\u904a\u6232\u5c31\u6703\u8f49\u63db\uff09` : ''}\u3002\u8089\u3001\u54e8\u5b50\u8207\u820a\u7248\u9032\u5316\u679c\u5be6\u5df2\u505c\u7528\u56de\u6536\u3002`);
        }
    } catch (e) { console.warn('petMigrateLegacy \u5931\u6557', e); }
}
