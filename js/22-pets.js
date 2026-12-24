







'use strict';





const PET_BOOK = {
    
    '牧羊犬':   { kind:'phys', tier:0, lv0:5, hp0:30, mp0:5,  hpUp:[5,8],  mpUp:[1,2], hpReg:5, mpReg:0, apm:50,    capm:0,     stun:0.58, cha:6,  evo:'高等牧羊犬', sk:[] },
    '貓':       { kind:'mag',  tier:0, lv0:5, hp0:20, mp0:30, hpUp:[3,6],  mpUp:[3,5], hpReg:2, mpReg:5, apm:55.38, capm:51.43, stun:0.58, cha:6,  evo:'高等貓', sk:[{ n:'貓寒冷戰慄', mp:7, kind:'magic', d:[1,10], ele:'none', drainHalf:true }] },
    '熊':       { kind:'phys', tier:0, lv0:5, hp0:50, mp0:0,  hpUp:[8,15], mpUp:[1,2], hpReg:8, mpReg:0, apm:38.8,  capm:0,     stun:0.67, cha:6,  evo:'高等熊', sk:[] },
    '杜賓狗':   { kind:'phys', tier:0, lv0:5, hp0:20, mp0:5,  hpUp:[3,6],  mpUp:[1,2], hpReg:5, mpReg:0, apm:60,    capm:0,     stun:0.58, cha:6,  evo:'高等杜賓狗', sk:[] },
    '狼':       { kind:'phys', tier:0, lv0:5, hp0:30, mp0:5,  hpUp:[3,8],  mpUp:[1,2], hpReg:5, mpReg:0, apm:57.6,  capm:0,     stun:0.58, cha:6,  evo:'高等狼', sk:[] },
    '浣熊':     { kind:'mag',  tier:0, lv0:5, hp0:30, mp0:20, hpUp:[3,9],  mpUp:[2,4], hpReg:2, mpReg:5, apm:49.66, capm:72,    stun:0.58, cha:6,  evo:'高等浣熊', sk:[{ n:'浣熊緩速術', mp:15, kind:'debuff', debuff:'slow', acc:50 }] },
    '小獵犬':   { kind:'mag',  tier:0, lv0:5, hp0:30, mp0:20, hpUp:[4,8],  mpUp:[2,4], hpReg:2, mpReg:5, apm:60,    capm:43.64, stun:0.58, cha:6,  evo:'高等小獵犬', sk:[{ n:'小獵犬地獄之牙', mp:6, kind:'magic', d:[1,15], ele:'earth' }] },
    '聖伯納犬': { kind:'mag',  tier:0, lv0:5, hp0:30, mp0:30, hpUp:[6,10], mpUp:[2,4], hpReg:2, mpReg:5, apm:40,    capm:38.92, stun:0.58, cha:6,  evo:'高等聖伯納犬', sk:[{ n:'聖伯納犬風刃', mp:6, kind:'magic', d:[1,15], ele:'wind' }] },
    '狐狸':     { kind:'mag',  tier:0, lv0:5, hp0:15, mp0:30, hpUp:[3,9],  mpUp:[2,3], hpReg:2, mpReg:5, apm:48,    capm:40,    stun:0.58, cha:6,  evo:'高等狐狸', sk:[{ n:'狐狸火箭', mp:6, kind:'magic', d:[1,15], ele:'fire' }] },
    '暴走兔':   { kind:'mag',  tier:0, lv0:5, hp0:20, mp0:30, hpUp:[3,8],  mpUp:[2,5], hpReg:2, mpReg:5, apm:51.43, capm:51.43, stun:0.58, cha:6,  evo:'高等暴走兔', sk:[{ n:'暴走兔冰錐', mp:8, kind:'magic', d:[1,20], ele:'water' }] },
    '哈士奇':   { kind:'phys', tier:0, lv0:5, hp0:50, mp0:5,  hpUp:[8,12], mpUp:[1,2], hpReg:5, mpReg:0, apm:55.38, capm:0,     stun:0.5,  cha:6,  evo:'高等哈士奇', sk:[] },
    '柯利':     { kind:'phys', tier:0, lv0:5, hp0:40, mp0:5,  hpUp:[8,11], mpUp:[3,4], hpReg:5, mpReg:0, apm:60,    capm:0,     stun:0.54, cha:6,  evo:'高等柯利', sk:[] },
    '虎男':     { kind:'spec', tier:0, lv0:5, hp0:40, mp0:5,  hpUp:[8,14], mpUp:[3,5], hpReg:5, mpReg:0, apm:72,    capm:0,     stun:0.58, cha:12, evo:'真‧虎男', sk:[] },
    '高麗幼犬': { kind:'spec', tier:0, lv0:5, hp0:30, mp0:30, hpUp:[3,6],  mpUp:[3,5], hpReg:5, mpReg:5, apm:45,    capm:51.43, stun:0.58, cha:12, evo:'高麗犬', sk:[{ n:'瘋狂咬擊', mp:10, kind:'magic', d:[2,10], ele:'none' }] },
    '袋鼠':     { kind:'spec', tier:0, lv0:5, hp0:25, mp0:5,  hpUp:[3,8],  mpUp:[2,5], hpReg:2, mpReg:3, apm:90,    capm:72,    stun:0.58, cha:12, drPierce:0.35, evo:'高等袋鼠', sk:[{ n:'袋鼠火焰拳', mp:6, kind:'magic', d:[1,18], ele:'fire' }] },
    '熊貓':     { kind:'spec', tier:0, lv0:5, hp0:30, mp0:10, hpUp:[8,11], mpUp:[2,4], hpReg:2, mpReg:3, apm:60,    capm:68.57, stun:0.58, cha:12, evo:'高等熊貓', sk:[{ n:'熊貓爆擊', mp:9, kind:'extra', crit:true, add:0 }] },
    '猴子':     { kind:'spec', tier:0, lv0:5, hp0:30, mp0:30, hpUp:[3,8],  mpUp:[3,5], hpReg:2, mpReg:3, apm:51.43, capm:51.43, stun:0.58, cha:12, evo:'超級猴子', sk:[{ n:'猴子氣功波', mp:8, kind:'magic', d:[1,20], ele:'none' }] },
    '頑皮龍':   { kind:'spec', tier:0, lv0:5, hp0:40, mp0:10, hpUp:[8,14], mpUp:[3,5], hpReg:5, mpReg:8, apm:53.33, capm:48,    stun:0.58, cha:15, evo:'高等頑皮龍', sk:[{ n:'頑皮龍火球', mp:10, kind:'magic', d:[2,10], ele:'fire' }] },
    '淘氣龍':   { kind:'spec', tier:0, lv0:5, hp0:40, mp0:10, hpUp:[8,14], mpUp:[3,5], hpReg:8, mpReg:1, apm:60,    capm:0,     stun:0.58, cha:15, evo:'高等淘氣龍', sk:[] },
    
    '高等牧羊犬':   { kind:'phys', tier:1, lv0:1, hpUp:[5,8],   mpUp:[1,2], hpReg:8,  mpReg:0,  apm:55.38, capm:0,     stun:0.58, cha:6,  evo:null, sk:[] },
    '高等貓':       { kind:'mag',  tier:1, lv0:1, hpUp:[3,6],   mpUp:[3,5], hpReg:2,  mpReg:10, apm:57.6,  capm:51.43, stun:0.58, cha:6,  evo:null, sk:[{ n:'高等貓寒冷戰慄', mp:10, kind:'magic', d:[2,10], ele:'none', drainHalf:true }] },
    '高等熊':       { kind:'phys', tier:1, lv0:1, hpUp:[10,15], mpUp:[1,2], hpReg:10, mpReg:0,  apm:45,    capm:0,     stun:0.58, cha:6,  evo:null, sk:[] },
    '高等杜賓狗':   { kind:'phys', tier:1, lv0:1, hpUp:[4,6],   mpUp:[1,2], hpReg:8,  mpReg:0,  apm:65.45, capm:0,     stun:0.58, cha:6,  evo:null, sk:[] },
    '高等狼':       { kind:'phys', tier:1, lv0:1, hpUp:[3,9],   mpUp:[1,2], hpReg:8,  mpReg:0,  apm:65.45, capm:0,     stun:0.58, cha:6,  evo:null, sk:[] },
    '高等浣熊':     { kind:'mag',  tier:1, lv0:1, hpUp:[5,9],   mpUp:[3,5], hpReg:2,  mpReg:5,  apm:65.45, capm:80,    stun:0.58, cha:6,  evo:null, sk:[{ n:'高等浣熊弱化術', mp:5, kind:'debuff', debuff:'weaken', w:30, acc:60 }, { n:'高等浣熊疾病術', mp:10, kind:'debuff', debuff:'disease', w:30, acc:55 }, { n:'高等浣熊緩速術', mp:15, kind:'debuff', debuff:'slow', w:50, acc:50 }] },
    '高等小獵犬':   { kind:'mag',  tier:1, lv0:1, hpUp:[4,8],   mpUp:[2,4], hpReg:2,  mpReg:8,  apm:60,    capm:53.33, stun:0.58, cha:6,  evo:null, sk:[{ n:'高等小獵犬地獄之牙', mp:10, kind:'magic', d:[2,15], ele:'earth' }] },
    '高等聖伯納犬': { kind:'mag',  tier:1, lv0:1, hpUp:[6,10],  mpUp:[2,4], hpReg:2,  mpReg:8,  apm:55.38, capm:48,    stun:0.58, cha:6,  evo:null, sk:[{ n:'高等聖伯納犬風刃', mp:10, kind:'magic', d:[2,15], ele:'wind' }] },
    '高等狐狸':     { kind:'mag',  tier:1, lv0:1, hpUp:[3,9],   mpUp:[2,4], hpReg:2,  mpReg:8,  apm:49.66, capm:48,    stun:0.5,  cha:6,  evo:null, sk:[{ n:'高等狐狸火箭', mp:10, kind:'magic', d:[2,15], ele:'fire' }] },
    '高等暴走兔':   { kind:'mag',  tier:1, lv0:1, hpUp:[3,8],   mpUp:[2,5], hpReg:2,  mpReg:10, apm:55.38, capm:51.43, stun:0.58, cha:6,  evo:null, sk:[{ n:'高等暴走兔冰錐', mp:15, kind:'magic', d:[2,20], ele:'water' }] },
    '高等哈士奇':   { kind:'phys', tier:1, lv0:1, hpUp:[10,15], mpUp:[1,2], hpReg:8,  mpReg:0,  apm:55.38, capm:0,     stun:0.5,  cha:6,  evo:null, sk:[] },
    '高等柯利':     { kind:'phys', tier:1, lv0:1, hpUp:[10,14], mpUp:[3,4], hpReg:8,  mpReg:0,  apm:60,    capm:0,     stun:0.54, cha:6,  evo:null, sk:[] },
    '真‧虎男':     { kind:'spec', tier:1, lv0:1, hpUp:[10,15], mpUp:[3,5], hpReg:5,  mpReg:5,  apm:72,    capm:60,    stun:0.58, cha:12, evo:null, sk:[{ n:'爆裂勾爪', mp:5, kind:'extra', add:5 }] },
    '高麗犬':       { kind:'spec', tier:1, lv0:1, hpUp:[3,8],   mpUp:[3,5], hpReg:2,  mpReg:10, apm:60,    capm:51.43, stun:0.58, cha:12, evo:null, sk:[{ n:'瘋狂咬擊', mp:10, kind:'magic', d:[2,10], ele:'none', w:50 }, { n:'汪汪咬擊', mp:10, kind:'magic', d:[3,10], ele:'none', w:50 }] },
    '高等袋鼠':     { kind:'spec', tier:1, lv0:1, hpUp:[3,8],   mpUp:[3,5], hpReg:2,  mpReg:5,  apm:90,    capm:72,    stun:0.58, cha:12, drPierce:0.35, evo:null, sk:[{ n:'高等袋鼠火焰拳', mp:12, kind:'magic', d:[2,18], ele:'fire' }] },
    '高等熊貓':     { kind:'spec', tier:1, lv0:1, hpUp:[8,16],  mpUp:[2,4], hpReg:2,  mpReg:5,  apm:60,    capm:68.57, stun:0.58, cha:12, evo:null, sk:[{ n:'高等熊貓爆擊', mp:18, kind:'extra', crit:true, add:10 }] },
    '超級猴子':     { kind:'spec', tier:1, lv0:1, hpUp:[3,8],   mpUp:[3,5], hpReg:2,  mpReg:5,  apm:51.43, capm:51.43, stun:0.58, cha:12, evo:null, sk:[{ n:'超級猴子氣功波', mp:15, kind:'magic', d:[2,20], ele:'none' }] },
    '高等頑皮龍':   { kind:'spec', tier:1, lv0:1, hpUp:[10,15], mpUp:[3,5], hpReg:5,  mpReg:8,  apm:55.38, capm:51.43, stun:0.58, cha:15, evo:null, sk:[{ n:'頑皮龍火球', mp:10, kind:'magic', d:[2,10], ele:'fire', w:50 }, { n:'頑皮龍大火球', mp:12, kind:'magic', d:[2,12], ele:'fire', w:50 }] },
    '高等淘氣龍':   { kind:'spec', tier:1, lv0:1, hpUp:[10,15], mpUp:[3,5], hpReg:8,  mpReg:1,  apm:65.45, capm:0,     stun:0.58, cha:15, evo:null, sk:[] },
    
    '黃金龍':       { kind:'spec', tier:2, lv0:1, hpUp:[8,12],  mpUp:[2,4], hpReg:8,  mpReg:4,  apm:72,    capm:45,    stun:0.58, cha:20, evo:null, sk:[{ n:'火焰噴射', mp:15, kind:'magic', d:[1,15], ele:'fire', aoe:true, w:50 }, { n:'火球', mp:10, kind:'magic', d:[2,10], ele:'fire', w:50 }] },
    
    '厄運蜥蜴': { kind:'spec', tier:0, goldenAtk:1.60, goldenMagic:1.60, lv0:5, hp0:150, mp0:40, hpUp:[12,24], mpUp:[5,8],  hpReg:15, mpReg:10, apm:72, capm:48, stun:0.58, cha:15, evo:null, sk:[{ n:'火焰噴射', mp:20, kind:'magic', d:[1,25], ele:'fire',  aoe:true, w:90 }, { n:'炎爪', mp:0, kind:'dot', dot:'burn',   dps:10, dur:6, w:10 }] },
    '災厄蜥蜴': { kind:'spec', tier:0, goldenAtk:2.05, goldenMagic:2.05, acMod:-5, mrBonus:20, lv0:5, hp0:160, mp0:20, hpUp:[12,26], mpUp:[5,7],  hpReg:15, mpReg:10, apm:60, capm:48, stun:0.50, cha:15, evo:null, sk:[{ n:'大地震裂', mp:20, kind:'magic', d:[1,25], ele:'earth', aoe:true, w:90 }, { n:'堅硬', mp:0, kind:'selfbuff', dr:10, dur:6, w:10 }] },
    '破滅蜥蜴': { kind:'spec', tier:0, goldenAtk:2.10, goldenMagic:1.05, drPierce:0.35, lv0:5, hp0:150, mp0:40, hpUp:[12,22], mpUp:[5,7],  hpReg:15, mpReg:10, apm:90, capm:48, stun:0.58, cha:15, evo:null, sk:[{ n:'龍捲風', mp:20, kind:'magic', d:[1,25], ele:'wind',  aoe:true, w:90 }, { n:'風刃', mp:0, kind:'dot', dot:'bleed',  dps:10, dur:6, w:10 }] },
    '詛咒蜥蜴': { kind:'spec', tier:0, goldenAtk:1.35, goldenMagic:2.60, lv0:5, hp0:120, mp0:60, hpUp:[10,20], mpUp:[6,10], hpReg:10, mpReg:15, apm:60, capm:48, stun:0.58, cha:15, evo:null, sk:[{ n:'冰雪暴', mp:20, kind:'magic', d:[1,25], ele:'water', aoe:true, freezeCh:3, w:90 }, { n:'汙濁', mp:0, kind:'dot', dot:'poison', dps:10, dur:6, w:10 }] }
};
const PET_KIND_WEIGHT = { phys: 4, spec: 3, mag: 2 };   
const PET_KIND_LABEL = { phys: '物理型', spec: '特殊型', mag: '魔法型' };
const PET_STORAGE_MAX = 60;     
const PET_CARRY_MAX = 4;      


const PET_LURES = {
    lure_general:  { n: '一般誘捕',     mobs: { '狼':'狼', '牧羊犬':'牧羊犬', '杜賓狗':'杜賓狗', '哈士奇':'哈士奇', '熊':'熊', '貓':'貓', '浣熊':'浣熊', '聖伯納犬':'聖伯納犬', '狐狸':'狐狸', '小獵犬':'小獵犬', '柯利':'柯利' } },   
    lure_rabbit:   { n: '暴走兔誘捕',   mobs: { '暴走兔':'暴走兔' } },
    lure_tiger:    { n: '虎男誘捕',     mobs: { '老虎':'虎男' } },
    lure_kangaroo: { n: '袋鼠誘捕',     mobs: { '袋鼠':'袋鼠' } },
    lure_panda:    { n: '熊貓誘捕',     mobs: { '熊貓':'熊貓' } },
    lure_monkey:   { n: '猴子誘捕',     mobs: { '猴子':'猴子' } },
    lure_koreadog: { n: '高麗幼犬誘捕', mobs: { '高麗幼犬':'高麗幼犬' } }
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
    if ((def.goldenAtk || def.goldenMagic) && PET_BOOK['黃金龍']) {
        let golden = _petPowerCurve(PET_BOOK['黃金龍'], lv);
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
        if (!un.ok) { console.warn('petRoster 簽章不符，拒讀'); return null; }   
        let arr = JSON.parse(un.payload);
        return Array.isArray(arr) ? arr : [];
    } catch (e) { console.warn('petRoster 解析失敗', e); return null; }
}
function petRoster() {
    if (typeof player === 'undefined' || !player) return _petRoster;
    let key = _petBucketKey();
    if (_petRosterKey !== key) {
        let arr = _petRosterRead(key);
        if (arr === null) { try { let bak = _petRosterRead(key + '_bak'); if (bak !== null) arr = bak; } catch (e) {} }
        _petRoster = (arr || []).filter(p => p && PET_BOOK[p.form]);
        _petRoster.forEach(p => {
            if (window.GiranAtlas?.archiveActor(p)) { p.eqV = _petNowStamp(); _petRosterDirty = true; }
            if (petMigrateExpReqV3(p)) _petRosterDirty = true;
            
            
            
            if ((p.hp || 0) <= 0 && !p._downed) p.hp = 1;
            p.locked = !!p.locked;
            if (p.eq) {   
                for (let k of ['wpn', 'arm']) { let g = p.eq[k]; if (!g || !g.id || !DB.items[g.id]) delete p.eq[k]; }
                if (!p.eq.wpn && !p.eq.arm) delete p.eq;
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
    cur.forEach(p => { if (p) petMigrateExpReqV3(p); });   
    let mine = {}; _petRoster.forEach(p => mine[p.uid] = true);
    let curBy = {}; cur.forEach(p => { if (p && p.uid) curBy[p.uid] = p; });
    
    
    cur.forEach(p => { if (p && p.uid && !mine[p.uid] && !tombs[p.uid] && PET_BOOK[p.form]) _petRoster.push(p); });   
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
            if (f.eq && (f.eq.wpn || f.eq.arm)) p.eq = JSON.parse(JSON.stringify(f.eq)); else delete p.eq;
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
        if (!bucketOk) { console.warn('petRoster 桶毀損，僅覆寫 _bak 之後仍以本地為準'); cur = []; }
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
                logSys(`<span class="text-red-400">寵物保管已滿（上限 ${PET_STORAGE_MAX} 隻·其他角色／分頁剛剛存入），${names.join('、')} 本次取得已取消。</span>`);
                return false;
            }
            
        }
        let json = JSON.stringify(_petRoster.map(_petPersist));
        let old = _lzGet(key); if (old != null && !_lzSet(key + '_bak', old)) return false;
        if (!_lzSet(key, _saveWrap(json))) return false;
        _petTombsWrite(key, tombs);
        _petPendingAddUids = {};   
        _petRosterDirty = false;
        return true;
    } catch (e) { console.warn('petRosterSave 失敗', e); return false; }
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
            
            try { logSys(`<span class="text-amber-300">⚠ ${n >= cap ? `超過攜帶上限 ${cap} 隻` : `魅力不足（${petDisplayName(p)} 需 ${need}·已用 ${used}／目前魅力 ${cha}）`}，${petDisplayName(p)} 已自動返回寵物保管。</span>`); } catch (e) {}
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
    if (list.length >= PET_STORAGE_MAX) { logSys(`<span class="text-red-400">寵物保管已滿（上限 ${PET_STORAGE_MAX} 隻），無法收留 ${form}。</span>`); return false; }
    let p = petNewInstance(form);
    if (!p) return false;
    list.push(p); _petPendingAddUids[p.uid] = 1;   
    petMarkDirty();
    if (!deferCommit && !petRosterSave()) { _petRoster = list.filter(x => x.uid !== p.uid); delete _petPendingAddUids[p.uid]; petMarkDirty(); logSys('<span class="text-red-400">寵物保管寫入失敗，本次取得已取消。</span>'); return false; }
    if (!deferCommit) logSys(`<span class="text-green-300 font-bold">🐾 ${srcLabel || '捕獲成功'}！${form}（Lv.${p.lv}）已送往寵物保管。</span>`);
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
    logSys('<span class="text-red-400 font-bold">寵物與角色進度未能同步儲存，本次操作已取消。</span>');
    return false;
}
function _petCommitRosterOnly(before) {
    if (petRosterSave()) return true;
    _petRoster = before; petMarkDirty();
    logSys('<span class="text-red-400 font-bold">寵物保管寫入失敗，本次變更已取消。</span>');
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
    if (!silent) logSys(`你使用了 ${d.n}，獲得增益 <span class="text-pink-300 font-bold">${cfg.n}</span>，持續 ${d.dur || 600} 秒。擊殺對應動物即可捕獲！`);
    try { updateUI(); } catch (e) {}
    return true;   
}
function petUseDragonEgg(item) {   
    if (petRoster().length >= PET_STORAGE_MAX) { logSys(`<span class="text-red-400">寵物保管已滿（上限 ${PET_STORAGE_MAX} 隻），無法孵化。</span>`); return; }
    let snap = _petMutationSnapshot();
    let form = (DB.items[item.id] && DB.items[item.id].eggPet) || '頑皮龍';
    item.cnt--; if (item.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== item.uid);
    let added = petStoreAdd(form, null, true);
    if (!added || !_petCommitMutation(snap)) return;
    logSys(`<span class="text-amber-300 font-bold">蛋殼裂開了！</span>一隻幼龍探出頭來……`);
    logSys(`<span class="text-green-300 font-bold">🐾 孵化成功！${form}（Lv.${added.lv}）已送往寵物保管。</span>`);
    try { renderTabs(); updateUI(); } catch (e) {}
    try { if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal(); } catch (e) {}
}
function petUseCursedEgg(item, petName, crackMsg) {   
    petName = petName || '詛咒蜥蜴';
    if (petRoster().length >= PET_STORAGE_MAX) { logSys(`<span class="text-red-400">寵物保管已滿（上限 ${PET_STORAGE_MAX} 隻），無法使用——蛋沒有消失。</span>`); return; }
    let snap = _petMutationSnapshot();
    item.cnt--; if (item.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== item.uid);
    let added = petStoreAdd(petName, null, true);
    if (!added || !_petCommitMutation(snap)) return;
    logSys(crackMsg || `<span class="text-purple-300 font-bold">蛋殼在詛咒的氣息中碎裂……</span>`);
    logSys(`<span class="text-green-300 font-bold">🐾 孵化成功！${petName}（Lv.${added.lv}）已送往寵物保管。</span>`);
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
        if (petRoster().length >= PET_STORAGE_MAX) { logSys(`<span class="text-red-400">寵物保管已滿，${PET_LURES[key].n} 未消耗——請先整理保管。</span>`); return; }
        let snap = _petMutationSnapshot();
        if (!player._allLures) player.buffs[key] = 0;   
        let added = petStoreAdd(form, null, true);
        if (!added || !_petCommitMutation(snap)) return;
        logSys(`<span class="text-green-300 font-bold">🐾 誘捕成功！${form}（Lv.${added.lv}）已送往寵物保管。</span>`);
        return;
    }
}


function _petFind(uidv) { return petRoster().find(p => p.uid === uidv); }
function _petFindFresh(uidv) { _petRosterResync(); return _petFind(uidv); }   
function _petOwnedByOther(p) { return !!(p && _petOutStateKey(p) && _petOutStateKey(p) !== _petCurrentOwnerKey()); }
function _petRejectForeignMutation(p) {
    if (!_petOwnedByOther(p)) return false;
    logSys(`<span class="text-amber-300">${petDisplayName(p)} 正由其他角色出戰，為避免多視窗資料錯亂，請先由原角色收回寵物。</span>`);
    return true;
}
function petDeployToggle(uidv) {
    _petRosterResync();   
    let p = _petFind(uidv); if (!p) return;
    let before = JSON.parse(JSON.stringify(petRoster()));
    let slot = String(currentSlot), owner = _petCurrentOwnerKey(), isOut = !!owner && String(p.outOwner || '') === owner;
    if (!isOut && _petRejectForeignMutation(p)) return;   
    if (isOut) { p.outOwner = null; p.outSlot = null; p.outV = _petNowStamp(); logSys(`${petDisplayName(p)} 返回了寵物保管。`); }
    else {
        let outs = petsOutList();
        if (outs.length >= (window.AFK_RELIC_COMPANIONS?window.AFK_RELIC_COMPANIONS.petSlots(PET_CARRY_MAX):PET_CARRY_MAX)  ) { logSys(`<span class="text-red-400">最多同時攜帶 ${(window.AFK_RELIC_COMPANIONS?window.AFK_RELIC_COMPANIONS.petSlots(PET_CARRY_MAX):PET_CARRY_MAX)  } 隻寵物。</span>`); return; }
        let need = petChaNeed(p);
        if (petChaUsed() + need > (player.d.cha || 0)) { logSys(`<span class="text-red-400">魅力不足：攜帶 ${p.form} 需要魅力 ${need}（目前已用 ${petChaUsed()}/${player.d.cha || 0}）。</span>`); return; }
        p.outOwner = owner; p.outSlot = slot; p.outV = _petNowStamp(); p.hp = Math.max(1, p.hp);
        logSys(`<span class="text-green-300 font-bold">${petDisplayName(p)} 加入了隊伍！</span>`);
    }
    petMarkDirty(); if (!_petCommitRosterOnly(before)) return;
    try { renderSquadPanel(); } catch (e) {}
    let _d = document.getElementById('interaction-content'); if (_d && _d.querySelector('[data-petui]')) renderPetStorageNPC(_d);
}
function petRelease(uidv) {   
    let p = _petFindFresh(uidv); if (!p) return;
    if (_petRejectForeignMutation(p)) return;
    if (p.locked) { logSys(`<span class="text-amber-300">${petDisplayName(p)} 已鎖定，無法放生。</span>`); return; }
    let _d = document.getElementById('interaction-content'); if (_d) renderPetStorageNPC(_d, uidv);
}
function petReleaseConfirm(uidv, yes) {
    let _d = document.getElementById('interaction-content');
    if (!yes) { if (_d) renderPetStorageNPC(_d); return; }
    let p = _petFindFresh(uidv); if (!p) { if (_d) renderPetStorageNPC(_d); return; }
    if (_petRejectForeignMutation(p)) { if (_d) renderPetStorageNPC(_d); return; }
    if (p.locked) { logSys(`<span class="text-amber-300">${petDisplayName(p)} 已鎖定，無法放生。</span>`); if (_d) renderPetStorageNPC(_d); return; }
    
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
        logSys(`<span class="text-amber-200">牠身上的 ${_gearBack.map(g => (DB.items[g.id] ? DB.items[g.id].n : g.id) + ((g.en || 0) > 0 ? '+' + g.en : '')).join('、')} 已放回你的背包。</span>`);
    }
    logSys(`<span class="text-slate-300">你放生了 ${petDisplayName(p)}（Lv.${p.lv}），牠頭也不回地跑進了森林……</span>`);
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
    logSys(`<span class="${p.locked ? 'text-amber-300' : 'text-slate-300'}">${petDisplayName(p)} 已${p.locked ? '鎖定，不會顯示放生選項' : '解除鎖定'}。</span>`);
    let _d = document.getElementById('interaction-content'); if (_d) renderPetStorageNPC(_d);
}


function petEvoOptions(p) {
    let def = p && PET_BOOK[p.form]; if (!def) return [];
    if ((def.tier || 0) !== 0 || !def.evo) return [];   
    let opts = [{ fruitId: 'item_evo_fruit', target: def.evo }];   
    if (PET_BOOK['黃金龍']) opts.push({ fruitId: 'item_victory_fruit', target: '黃金龍' });   
    return opts;
}
function petEvolve(uidv, fruitId) {   
    let p = _petFindFresh(uidv); if (!p) return;
    if (_petRejectForeignMutation(p)) return;
    let def = PET_BOOK[p.form]; if (!def) return;
    if ((p.lv || 1) < 30) { logSys('<span class="text-red-400">寵物等級 30 以上才能進化。</span>'); return; }
    let opts = petEvoOptions(p);
    if (!opts.length) { logSys('<span class="text-red-400">此寵物已是最終型態，無法再進化。</span>'); return; }
    let avail = opts.filter(o => player.inv.some(i => i.id === o.fruitId && (i.cnt || 0) > 0));
    if (!avail.length) {
        let names = opts.map(o => DB.items[o.fruitId] ? DB.items[o.fruitId].n : o.fruitId).join(' 或 ');
        logSys(`<span class="text-red-400">身上沒有 ${names}，無法進化。</span>`); return;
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
    logSys(`<span class="c-legend font-bold">✨ 進化成功！</span><span class="text-amber-200">${from} 進化為 </span><span class="text-amber-300 font-bold">${p.form}</span><span class="text-amber-200">（Lv.1·HP/MP 為進化前的 50%）！</span>`);
    try { renderTabs(); renderSquadPanel(); } catch (e) {}
    let _d = document.getElementById('interaction-content'); if (_d) renderPetStorageNPC(_d);
}
function petEvoChoose(p, avail) {   
    let old = document.getElementById('pet-evo-overlay'); if (old) old.remove();
    let btns = avail.map(o => {
        let fN = DB.items[o.fruitId] ? DB.items[o.fruitId].n : o.fruitId;
        let cnt = player.inv.filter(i => i.id === o.fruitId).reduce((s, i) => s + (i.cnt || 0), 0);
        return `<button onclick="document.getElementById('pet-evo-overlay').remove(); petEvolve('${p.uid}','${o.fruitId}')" class="btn" style="display:block;width:100%;text-align:left;padding:9px 12px;margin:5px 0;border:1px solid #eab308;border-radius:6px;background:linear-gradient(135deg,#713f12,#ca8a04);color:#fef9c3;font-weight:bold;">
            進化為 ${o.target}<br><span style="font-size:11px;opacity:.85;font-weight:normal;">消耗 ${fN}（擁有 ${cnt}）</span></button>`;
    }).join('');
    let ov = document.createElement('div');
    ov.id = 'pet-evo-overlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:97;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;';
    ov.addEventListener('click', ev => { if (ev.target === ov) ov.remove(); });
    ov.innerHTML = `<div style="width:320px;background:#0b1220;border:1px solid #6d28d9;border-radius:8px;padding:14px;font-size:13px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span class="text-purple-300 font-bold">🐾 ${petDisplayName(p)}：選擇進化方向</span>
            <button onclick="document.getElementById('pet-evo-overlay').remove()" class="btn" style="padding:2px 10px;border:1px solid #475569;border-radius:4px;">✕</button>
        </div>
        <div class="text-slate-400" style="font-size:11px;margin-bottom:6px;">你同時擁有兩種果實，請選擇要用哪一種進化（進化後 Lv.1·HP/MP 為進化前的 50%）：</div>
        ${btns}
    </div>`;
    document.body.appendChild(ov);
}
function petDisplayName(p) { return (p.name ? p.name + '（' + p.form + '）' : p.form); }
function petSetPotPct(uidv, v) { let p = _petFindFresh(uidv); if (!p || _petRejectForeignMutation(p)) return; p.potPct = Math.max(0, Math.min(95, parseInt(v, 10) || 0)); petMarkDirty(); }


const PET_GEAR_SLOT = { wpn: { slot: 'petwpn', n: '寵物武器' }, arm: { slot: 'petarm', n: '寵物防具' } };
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
            <span class="text-purple-300 font-bold">🐾 ${petDisplayName(p)}：${cfg.n}</span>
            <button onclick="document.getElementById('pet-gear-overlay').remove()" class="btn" style="padding:2px 10px;border:1px solid #475569;border-radius:4px;">✕</button>
        </div>
        <div class="text-slate-400" style="font-size:11px;margin-bottom:6px;">目前：<b class="text-amber-300">${cur && DB.items[cur.id] ? DB.items[cur.id].n + ((cur.en || 0) > 0 ? '+' + cur.en : '') : '（無）'}</b></div>
        ${cur ? `<button onclick="petGearUnequip('${p.uid}','${key}')" class="btn" style="display:block;width:100%;text-align:left;padding:5px 10px;margin:2px 0;border:1px solid #b91c1c;border-radius:4px;background:#1f0a0a;color:#fecaca;font-weight:bold;">卸下 ${DB.items[cur.id] ? DB.items[cur.id].n : ''}${(cur.en || 0) > 0 ? '+' + cur.en : ''}</button>` : ''}
        ${rows || '<div class="text-slate-500" style="text-align:center;padding:12px 0;">背包沒有可用的' + cfg.n + '——可到 亞丁 諾斯 處鍛造。</div>'}
    </div>`;
    document.body.appendChild(ov);
}
function petGearEquip(uidv, key, invUid) {
    let p = _petFindFresh(uidv); if (!p || !PET_GEAR_SLOT[key]) return;
    if (_petRejectForeignMutation(p)) return;
    let idx = (player.inv || []).findIndex(i => i.uid === invUid);
    if (idx < 0) { logSys('<span class="text-red-400">找不到該物品。</span>'); return; }
    let item = player.inv[idx];
    let dd = DB.items[item.id];
    if (!dd || dd.slot !== PET_GEAR_SLOT[key].slot) return;
    let snap = _petMutationSnapshot();
    let old = p.eq && p.eq[key];
    p.eq = p.eq || {};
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
    logSys(`<span class="text-green-300">${petDisplayName(p)} 裝上了 <b>${dd.n}${(item.en || 0) > 0 ? '+' + item.en : ''}</b>。</span>`);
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
    logSys(`<span class="text-slate-300">已卸下 ${petDisplayName(p)} 的 ${DB.items[g.id] ? DB.items[g.id].n : g.id}${(g.en || 0) > 0 ? '+' + g.en : ''}，放回背包。</span>`);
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
        if (up > 0) { logCombat(`<span class="text-yellow-300 font-bold">寵物 ${petDisplayName(p)} 升級了！目前 Lv.${p.lv}</span>`, 'player-special'); petMarkDirty(); try { renderSquadPanel(); } catch (e) {} }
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
            if (!wild) { _petReviveDone(p, '安全區'); return; }
            if (window.__afkDreamCost && window.__afkDreamCost.onCd()) return; 
            p._reviveCd = (p._reviveCd || 0) - 1;
            if (p._reviveCd <= 0 || (typeof playerHasAutoReviveEarring === 'function' && playerHasAutoReviveEarring())) {   
                let sc = player.inv.find(i => i.id === 'scroll_revive' && (i.cnt || 0) > 0);
                if (sc) { sc.cnt--; if (sc.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== sc.uid); _petReviveDone(p, '復活卷軸（自動）'); }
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
    logCombat(`<span class="text-red-400 font-bold">寵物 ${p.form} 倒下了！</span>${cause ? `（${cause}）` : '（5 秒後可用復活卷軸自動復活，或立即施放返生術）'}`, 'enemy-attack', 'enemy');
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
    if (p.hp <= 0) _petDown(p, '持續傷害');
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
            logCombat(`寵物 [${p.form}] ${skName ? `<span class="text-pink-300 font-bold">${skName}</span> ` : ''}攻擊 <span class="${getMobColor(target.lv)}">${target.n}</span>，造成 ${dmg}${heavy ? '（重擊）' : ''} 點傷害！`, 'player-special');
            _petAfterDamage(target);
        } else {
            _petAnimAct(p, 'attack', target.uid);
            if (typeof vfxMiss === 'function') vfxMiss(target);
            logCombat(`寵物 [${p.form}] 的攻擊未命中。`, 'miss');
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
                logCombat(`寵物 [${p.form}] 施放 <span class="text-pink-300 font-bold">${sk.n}</span>，<span class="${getMobColor(target.lv)}">${target.n}</span> 陷入${sk.debuff === 'slow' ? '緩速' : sk.debuff === 'weaken' ? '弱化' : '疾病'}！（命中率 ${Math.round(ch)}%）`, 'player-special');
            } else logCombat(`寵物 [${p.form}] 施放 <span class="text-pink-300 font-bold">${sk.n}</span>，但被抵抗了。（命中率 ${Math.round(ch)}%）`, 'miss');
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
            logCombat(`寵物 [${p.form}] 施放 <span class="text-pink-300 font-bold">${sk.n}</span>，<span class="${getMobColor(target.lv)}">${target.n}</span> 陷入${sk.dot === 'burn' ? '灼燒' : sk.dot === 'bleed' ? '出血' : '中毒'}！（每秒 ${_dm} 點·持續 ${sk.dur || 6} 秒）`, 'player-special');
        } else if (sk.kind === 'selfbuff') {   
            let _hd = (sk.dr || 10) + Math.floor(Math.max(1, p.lv || 1) / 10);
            p._hardenDr = _hd;
            p._hardenUntil = (state.ticks || 0) + (sk.dur || 6) * 10;
            logCombat(`寵物 [${p.form}] 施放 <span class="text-pink-300 font-bold">${sk.n}</span>，傷害減免 +${_hd}！（持續 ${sk.dur || 6} 秒）`, 'player-special');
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
                if (sk.n && sk.n.includes('冰錐') && typeof equipSkillDmgMult === 'function') dmg = Math.max(1, Math.floor(dmg * equipSkillDmgMult(DB.skills.sk_ice_spike, 'sk_ice_spike')));   
                if (window.AFK_RELIC_RUNTIME) dmg=window.AFK_RELIC_RUNTIME.companionDamage(player,p,m,dmg,{kind:'pet',damageType:'magic',skillId:sk.n,element:sk.ele||'none'}); m.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,m,dmg,{nativeRefund:'terror',kind:'magic'}):dmg));       if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(m, dmg, 'magic'); m.justHit = sk.ele || 'none'; mobWake(m);   
                let _fz = false;   
                if (sk.freezeCh && m.curHp > 0 && Math.random() * 100 < sk.freezeCh && (window.__afkDebuffAllOff || typeof abnormalMagicHit !== 'function' || abnormalMagicHit(m))   && !(m.boss && typeof BOSS_IMMUNE !== 'undefined' && BOSS_IMMUNE.includes('freeze'))) {
                    m.st = m.st || newMobStatus(); m.st.freeze = Math.max(m.st.freeze || 0, 40); _fz = true;
                }
                texts.push(`<span class="${getMobColor(m.lv)}">${m.n}</span> ${dmg}${_fz ? '<span class="text-sky-300 font-bold">（冰凍！）</span>' : ''}`);
                if (sk.drainHalf) { let heal = Math.floor(dmg / 2); if (heal > 0) p.hp = Math.min(petMhpEff(p), p.hp + heal); }
            });
            logCombat(`寵物 [${p.form}] 施放 <span class="text-pink-300 font-bold">${sk.n}</span> → ${texts.join('、')}${sk.drainHalf ? '（吸收傷害一半 HP）' : ''}`, 'player-special');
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
    
    if (roll(1, 100) <= Math.min(window.__afkEvadeCap || 100, effResistPct(d.er))  ) { logCombat(`寵物 <span class="text-sky-300 font-bold">${p.form}</span> 迴避了 <span class="${getMobColor(mob.lv)}">${mob.n}</span> 的攻擊。`, 'evade', 'enemy'); return; }
    let st = mob.st || newMobStatus();
    if (st.terror > 0 && Math.random() < 0.90) return;
    let mobHitBonus = (mob.hit || 0) - (st.blindVal || 0) - (st.weaken > 0 ? 2 : 0) - (st.disease > 0 ? 4 : 0) + tamerAuraHit(mob);
    let _pst = p._statuses || {};
    let hv = stretchHitValue(mob.lv + mobHitBonus - (p.lv || 1) + (d.ac - (typeof teamAcBonus === 'function' ? teamAcBonus(p, true) : 0)) + (_pst.disease > 0 ? 8 : 0));
    let r = roll(1, 20), hit = false, heavy = false;
    if (r === 20) { hit = true; heavy = true; } else if (r !== 1 && hv >= r) hit = true;
    if (!hit) { logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> 對寵物 <span class="text-sky-300 font-bold">${p.form}</span> 的攻擊未命中。`, 'miss', 'enemy'); return; }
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
    logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> 攻擊寵物 <span class="text-sky-300 font-bold">${p.form}</span>，造成 ${dmg} 點傷害。`, 'enemy-attack', 'enemy');
    if (p.hp <= 0) {
        _petDown(p);
    }
    petMarkDirty();
}
function applyMobMagicToPet(mob, sk, p) {
    if (!mob || mob.curHp <= 0 || !sk || !p || p._downed || (p.hp || 0) <= 0) return;
    let d = petDerive(p); if (!d) return;
    let st = p._statuses || (p._statuses = newMobStatus());
    let mr = d.mr || 0, nm = '寵物·' + p.form;
    let shMul = (mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1);
    let chance = (base, src) => Math.random() * 100 < Math.max(0, (((src && src.pbase) !== undefined ? src.pbase : (sk.pbase !== undefined ? sk.pbase : base)) - mr) / 2);
    const ordinary = dur => Math.max(1,Math.round(dur*(1-Math.min(.75,window.LineageClassCombat?.value(p,'control')||0))));
    let applyPure = (type, dur, label, base) => { if (chance(base)) { st[type] = Math.max(st[type] || 0, ordinary(dur)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> 施放${sk.skn || '魔法'}，${nm}${label}！`, 'enemy'); } };
    if (sk.type === 'stone') { applyPure('stone', 60, '被石化了', 100); return; }
    if (sk.type === 'paralyze') { applyPure('paralyze', 60, '被麻痺了', 50); return; }
    if (sk.type === 'silence') { applyPure('silence', 60, '被沉默了', 60); return; }
    if (sk.type === 'magicseal') { applyPure('magicseal', 60, '的魔法被封印了', 100); return; }
    if (sk.type === 'freeze') { applyPure('freeze', 60, '被冰凍了', 200); return; }
    if (sk.type === 'sleep') { applyPure('sleep', (sk.dur || 6) * 10, '陷入沉睡', 150); return; }
    if (sk.type === 'stun') { applyPure('stun', 60, '被暈眩了', 150); return; }
    if (sk.type === 'slowatk') { applyPure('slowAtk', (sk.dur || 8) * 10, '的攻擊速度大幅減慢', 150); return; }
    if (sk.type === 'weaken') { applyPure('weaken', (sk.dur || 15) * 10, '陷入弱化', 150); return; }
    if (sk.type === 'disease') { applyPure('disease', (sk.dur || 20) * 10, '陷入疾病', 150); return; }
    if (sk.type === 'potionfrost') { applyPure('potionFrost', (sk.dur || 8) * 10, '陷入藥水霜化', 150); return; }
    if (sk.type === 'foulwater') { st.foulWater = Math.max(st.foulWater || 0, (sk.dur || 8) * 10); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> 施放${sk.skn || '汙濁之水'}，${nm} 陷入汙濁之水！（受到的治癒效果減半·持續 ${sk.dur || 8} 秒）`, 'enemy'); return; }   
    if (sk.type === 'frost_breath') { applyPure('slowAtk', (sk.dur || 8) * 10, '的攻擊速度大幅減慢', 200); return; }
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
    logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> 施放${sk.skn || '魔法'}，對 ${nm} 造成 ${dmg} 點魔法傷害。`, 'enemy');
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
        logSys(`自動消耗 ${_need * _unit} 金幣購買了 ${_need} 瓶${pdef.n}（供寵物飲用）。`);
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
    logCombat(`寵物 <span class="text-emerald-300 font-bold">${p.form}</span> 飲用 ${pdef.n}，恢復 ${h} 點 HP。`, 'heal');
    petMarkDirty();
}
function _petReviveDone(p, via) {
    p._downed = false; p._reviveCd = 0;
    p.hp = Math.max(1, Math.floor(petMhpEff(p) * 0.5)); p.mp = p.mmp + (((typeof petDerive === 'function' && petDerive(p)) || {}).mmpBonus || 0);   
    p._animAct = null; p._statuses = newMobStatus();
    logCombat(`<span class="text-green-300 font-bold">寵物 ${p.form} 復活了！</span>（${via}）`, 'heal');
    petDevotionGrant(p);   
    petMarkDirty();
    try { renderSquadPanel(); } catch (e) {}
}

function petDevotionGrant(p) {
    if (!(player && player.eq && player.eq.amulet && (DB.items[player.eq.amulet.id] || {}).petReviveBuff)) return;
    p._reviveGuardUntil = ((typeof state !== 'undefined' && state.ticks) || 0) + 80;
    logCombat(`<span class="font-bold text-pink-300">【珍愛夥伴的執念】</span>守護 ${p.form}：8 秒內受到傷害 −100%、額外傷害 +8。`, 'player-special');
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
    if (n) { try { logCombat(`<span class="text-green-300 font-bold">回到安全區，${n} 隻倒下的寵物已恢復。</span>`, 'heal'); } catch (e) {} }
    try { renderSquadPanel(); } catch (e) {}
}
function petRevive(uidv, method) {   
    let p = _petFind(uidv); if (!p || !p._downed) return;
    if (method === 'rez') {
        if (!(player.skills || []).includes('sk_resurrection')) { logSys('<span class="text-red-400">你尚未習得 返生術。</span>'); return; }
        
        
        
        let _rk = DB.skills.sk_resurrection;
        let cost = (player.d && typeof player.d.getMpCost === 'function' && _rk) ? player.d.getMpCost(_rk.mp, _rk.tier) : 50;
        if (player.mp < cost) { logSys('<span class="text-red-400">MP 不足，無法施放返生術。</span>'); return; }
        player.mp -= cost;
        _petReviveDone(p, '返生術');
    } else {
        if ((p._reviveCd || 0) > 0) { logSys(`<span class="text-red-400">復活卷軸尚需 ${Math.ceil(p._reviveCd / 10)} 秒才能對 ${p.form} 生效。</span>`); return; }
        let sc = player.inv.find(i => i.id === 'scroll_revive' && (i.cnt || 0) > 0);
        if (!sc) { logSys('<span class="text-red-400">身上沒有復活卷軸。</span>'); return; }
        sc.cnt--; if (sc.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== sc.uid);
        _petReviveDone(p, '復活卷軸');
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
    
    let hostName = ((document.getElementById('interaction-npc-name') || {}).innerText || '').trim() || '包武';
    let scrollState = _petStorageScrollState(div);
    let list = petRoster();
    let cha = (player.d && player.d.cha) || 0;
    let rows = list.map(p => {
        let def = PET_BOOK[p.form] || {};
        let d = petDerive(p) || {};
        let cb = petCharmCombatBonus();
        let need = def.cha || 6;
        let _evoOpts = petEvoOptions(p);   
        let canEvo = _evoOpts.length > 0;
        let _evoTip = _evoOpts.map(o => (DB.items[o.fruitId] ? DB.items[o.fruitId].n : o.fruitId) + '→' + o.target).join('　或　');
        let thumb = 'assets/anim/' + encodeURIComponent(p.form) + '/d6/idle_0.png';
        let expPct = Math.min(100, Math.floor((p.exp || 0) / petExpReq(p.lv) * 100));
        let isOut = !!_petCurrentOwnerKey() && String(p.outOwner || '') === _petCurrentOwnerKey();
        let otherOut = !!_petOutStateKey(p) && !isOut;
        if (confirmUid === p.uid && !p.locked) {
            return `<div class="flex items-center justify-between gap-2 bg-red-950/60 border border-red-700 rounded px-2 py-2 text-sm">
                <span class="text-red-300 font-bold">確定要放生 ${petDisplayName(p)}（Lv.${p.lv}）嗎？放生後將永遠消失！</span>
                <span class="flex gap-2 shrink-0">
                    <button onclick="petReleaseConfirm('${p.uid}',true)" class="btn px-3 py-1 text-xs font-bold" style="background:linear-gradient(135deg,#7f1d1d,#b91c1c);color:#fecaca;border-color:#dc2626;">確定放生</button>
                    <button onclick="petReleaseConfirm('${p.uid}',false)" class="btn px-3 py-1 text-xs font-bold">取消</button>
                </span>
            </div>`;
        }
        return `<div class="flex items-center gap-2 bg-slate-800 border ${isOut ? 'border-emerald-600' : 'border-slate-600'} rounded px-2 py-1.5 text-sm"${otherOut ? ' style="opacity:.5;filter:grayscale(.9);" title="其他角色出戰中，無法選取——請由原角色收回"' : ''}>
            <button type="button" onclick="petToggleLock('${p.uid}')" ${otherOut ? 'disabled' : ''} class="btn shrink-0" style="width:24px;height:30px;padding:0;display:flex;align-items:center;justify-content:center;font-size:14px;background:${p.locked ? 'linear-gradient(135deg,#713f12,#a16207)' : '#1e293b'};border-color:${p.locked ? '#eab308' : '#475569'};color:${p.locked ? '#fef3c7' : '#94a3b8'};${otherOut ? 'opacity:.4;' : ''}" title="${otherOut ? '其他角色出戰中，無法修改' : (p.locked ? '解除鎖定' : '鎖定寵物並隱藏放生選項')}" aria-label="${p.locked ? '解除鎖定' : '鎖定寵物'}">${p.locked ? '🔒' : '🔓'}</button>
            <span class="shrink-0" style="width:44px;height:40px;display:flex;align-items:center;justify-content:center;overflow:hidden;"><img src="${thumb}" alt="" style="max-width:44px;max-height:40px;image-rendering:pixelated;" onerror="this.style.display='none'"></span>
            <span class="flex-1 min-w-0">
                <span class="font-bold ${isOut ? 'text-emerald-300' : 'text-white'}">${p.form}</span>
                <span class="text-amber-300"> Lv.${p.lv}</span>
                <span class="text-slate-400 text-xs">（${(window.__afkPet3 && window.__afkPet3.label && window.__afkPet3.label(p)) || PET_KIND_LABEL[def.kind] || ''}·魅力${need}${isOut ? '·本角色出戰中' : (otherOut ? '·其他角色出戰中' : '')}）</span><br>
                <span class="text-xs text-slate-300">HP ${Math.min(p.hp, petMhpEff(p))}/${petMhpEff(p)}　MP ${p.mp}/${p.mmp + (d.mmpBonus || 0)}　EXP ${expPct}%　攻1D${Math.max(1, Math.round(d.dice * (d.damageMult || 1) * (d.attackMult || 1)))}+${Math.round((d.flat + cb.dmg) * (d.damageMult || 1) * (d.attackMult || 1))} 命中${d.hit + cb.hit} AC${d.ac} 減免${d.dr} ER${d.er} MR${d.mr}</span>${(window.__afkPet3 && window.__afkPet3.rowHtml) ? window.__afkPet3.rowHtml(p, otherOut) : ''}
            </span>
            <span class="flex gap-1 shrink-0 flex-wrap justify-end" style="max-width:210px">
                ${!otherOut && canEvo && p.lv >= 30 ? `<button onclick="petEvolve('${p.uid}')" class="btn px-2 py-1 text-xs font-bold" style="background:linear-gradient(135deg,#713f12,#ca8a04);color:#fef9c3;border-color:#eab308;" title="進化：${_evoTip}（兩種果實都有可選擇）">進化</button>` : ''}
                <button onclick="petGearOpen('${p.uid}','wpn')" ${otherOut ? 'disabled' : ''} class="btn px-2 py-1 text-xs font-bold" style="border-color:${p.eq && p.eq.wpn ? '#f59e0b' : '#475569'};color:${p.eq && p.eq.wpn ? '#fcd34d' : '#94a3b8'};${otherOut ? 'opacity:.4;' : ''}" title="${p.eq && p.eq.wpn && DB.items[p.eq.wpn.id] ? DB.items[p.eq.wpn.id].n + ((p.eq.wpn.en || 0) > 0 ? '+' + p.eq.wpn.en : '') : '未裝備寵物武器'}">武器</button>
                <button onclick="petGearOpen('${p.uid}','arm')" ${otherOut ? 'disabled' : ''} class="btn px-2 py-1 text-xs font-bold" style="border-color:${p.eq && p.eq.arm ? '#f59e0b' : '#475569'};color:${p.eq && p.eq.arm ? '#fcd34d' : '#94a3b8'};${otherOut ? 'opacity:.4;' : ''}" title="${p.eq && p.eq.arm && DB.items[p.eq.arm.id] ? DB.items[p.eq.arm.id].n + ((p.eq.arm.en || 0) > 0 ? '+' + p.eq.arm.en : '') : '未裝備寵物防具'}">防具</button>
                <button onclick="petDeployToggle('${p.uid}')" ${otherOut ? 'disabled' : ''} class="btn px-2 py-1 text-xs font-bold" style="background:linear-gradient(135deg,${isOut ? '#374151,#4b5563' : (otherOut ? '#334155,#475569' : '#065f46,#059669')});color:${isOut ? '#e5e7eb' : (otherOut ? '#94a3b8' : '#a7f3d0')};border-color:${isOut ? '#6b7280' : (otherOut ? '#64748b' : '#10b981')};${otherOut ? 'opacity:.65;' : ''}">${isOut ? '收回' : (otherOut ? '使用中' : '出戰')}</button>
                ${otherOut || p.locked ? '' : `<button onclick="petRelease('${p.uid}')" class="btn px-2 py-1 text-xs font-bold" style="background:linear-gradient(135deg,#7f1d1d,#991b1b);color:#fecaca;border-color:#b91c1c;">放生</button>`}
            </span>
        </div>`;
    }).join('');
    let evoCnt = player.inv.filter(i => i.id === 'item_evo_fruit').reduce((s, i) => s + (i.cnt || 0), 0);
    let vicCnt = player.inv.filter(i => i.id === 'item_victory_fruit').reduce((s, i) => s + (i.cnt || 0), 0);
    div.innerHTML = `
    <div class="flex flex-col gap-3 p-1" data-petui="1">
        <div class="text-slate-300 text-sm leading-relaxed">${hostName}：我幫你照顧捕獲的寵物。<b class="text-amber-300">最多保管 ${PET_STORAGE_MAX} 隻，同一模式的角色共通</b>。其他角色出戰中的寵物會顯示「使用中」，<b class="text-amber-200">必須先由原角色收回，不能直接轉移</b>。使用誘捕道具後擊殺對應的動物即可捕獲；點「出戰」讓寵物加入隊伍（最多 ${(window.AFK_RELIC_COMPANIONS?window.AFK_RELIC_COMPANIONS.petSlots(PET_CARRY_MAX):PET_CARRY_MAX)  } 隻·依寵物需求消耗魅力）。<b class="text-amber-300">只有「一般型態」的寵物（Lv30 以上）可進化，且有兩條路</b>：用「進化果實」→對應的高等型態，或用「勝利果實」→黃金龍；兩種果實都帶在身上時，進化前可自行選擇要走哪條路。高等型態與黃金龍都是最終型態、不會再進化——身上沒有果實可是不能進化的喔。</div>
        <div class="flex items-center gap-4 bg-slate-800/60 border border-slate-600 rounded p-3 text-sm flex-wrap">
            <span>保管：<span class="text-amber-300 font-bold">${list.length}/${PET_STORAGE_MAX}</span></span>
            <span>出戰：<span class="text-emerald-300 font-bold">${petsOutList().length}/${(window.AFK_RELIC_COMPANIONS?window.AFK_RELIC_COMPANIONS.petSlots(PET_CARRY_MAX):PET_CARRY_MAX)  }</span></span>
            <span>魅力：<span class="${petChaUsed() > cha ? 'text-red-400' : 'text-green-400'} font-bold">${petChaUsed()}/${cha}</span></span>
            <span>進化果實×<span class="text-amber-300 font-bold">${evoCnt}</span>　勝利果實×<span class="text-amber-300 font-bold">${vicCnt}</span></span>
        </div>
        <div class="flex flex-col gap-1 overflow-y-auto pr-1" data-pet-storage-list="1" style="max-height:380px">${rows || '<div class="text-slate-500 text-sm text-center py-6">保管箱空空如也——去使用誘捕道具捕捉寵物吧！</div>'}</div>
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
                <span class="flex-1" style="font-size:12px;line-height:1.3;"><span class="text-red-400 font-bold">🐾 ${p.form}</span> <span class="text-slate-400">Lv.${p.lv}·倒地</span><br>
                <span class="text-slate-400">${(p._reviveCd || 0) > 0 ? `卷軸復活倒數 ${Math.ceil(p._reviveCd / 10)} 秒` : '可用卷軸復活'}</span></span>
                <span class="flex gap-1">
                    <button onclick="petRevive('${p.uid}','rez')" class="btn font-bold" style="padding:0 6px;font-size:12px;height:18px;background:linear-gradient(135deg,#065f46,#059669);color:#a7f3d0;border-color:#10b981;">返生術</button>
                    <button onclick="petRevive('${p.uid}','scroll')" class="btn font-bold" style="padding:0 6px;font-size:12px;height:18px;">卷軸</button>
                </span>
            </div>`;
        }
        return `<div class="bg-slate-800/80 border border-slate-600 rounded text-xs" style="padding:3px 6px;">
            <div class="flex items-center gap-2">
                <img src="${thumb}" alt="" style="width:26px;height:22px;object-fit:contain;image-rendering:pixelated;" onerror="this.style.display='none'">
                <span class="flex-1 min-w-0" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><span class="text-emerald-300 font-bold">🐾 ${p.form}</span> <span class="text-amber-300">Lv.${p.lv}</span> <span class="text-slate-400" style="font-size:12px;">EXP ${expPct}%</span></span>
                <span class="text-slate-400 whitespace-nowrap" style="font-size:12px;">HP&lt;<input type="number" inputmode="numeric" aria-label="寵物喝水 HP 門檻" min="0" max="95" value="${p.potPct || 0}" oninput="petSetPotPct('${p.uid}',this.value)" onchange="petSetPotPct('${p.uid}',this.value)" class="w-11 bg-slate-900 border border-slate-600 rounded px-1 text-center" style="font-size:12px;height:22px;padding-top:0;padding-bottom:0;">%喝水</span>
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


const _PET_LEGACY_COLLARS = { 'new_item_184': '杜賓狗', 'new_item_185': '狼', 'new_item_collar_husky': '哈士奇', 'new_item_238': '牧羊犬', 'new_collar_rabbit': '暴走兔', 'new_collar_fox': '狐狸', 'new_collar_beagle': '小獵犬', 'new_collar_stbernard': '聖伯納犬' };
const _PET_LEGACY_REMOVE = ['new_item_143', 'new_item_142', 'new_fruit_rabbit', 'new_fruit_fox', 'new_fruit_beagle', 'new_fruit_stbernard'];   
function petMigrateLegacy() {
    try {
        if (!player) return;
        
        if (player.eq && player.eq.pet) {
            let _pg = player.eq.pet;
            if (typeof _pg.cnt === 'undefined') _pg.cnt = 1;
            if (!invMergeBack(_pg)) player.inv.push(_pg);
            player.eq.pet = null; delete player.eq.pet;
            logSys(`<span class="text-amber-200">寵物裝備改為每隻寵物個別穿戴：原「寵物裝備」欄上的 ${DB.items[_pg.id] ? DB.items[_pg.id].n : _pg.id}${(_pg.en || 0) > 0 ? '+' + _pg.en : ''} 已放回背包，請至寵物保管（亞丁 包武／古魯丁 奧斯丁）為寵物裝上。</span>`);
        }
        let converted = 0, lost = 0;
        let convert = (id, cnt) => {
            let form = _PET_LEGACY_COLLARS[id]; if (!form) return 0;   
            for (let i = 0; i < cnt; i++) {
                if (petRoster().length >= PET_STORAGE_MAX) { lost += cnt - i; return cnt - i; }
                let inst = petNewInstance(form); if (inst) { petRoster().push(inst); converted++; }
            }
            return 0;
        };
        
        let dead = Object.keys(_PET_LEGACY_COLLARS).concat(_PET_LEGACY_REMOVE);
        const sweep = list => (list || []).filter(i => { if (!i || !dead.includes(i.id)) return !!i; if (!_PET_LEGACY_COLLARS[i.id]) return false; let left = convert(i.id, i.cnt || 1); if (left > 0) { i.cnt = left; return true; } return false; });
        player.inv = sweep(player.inv);
        try { let wh = loadWarehouse(); if (_whLoadOk !== false && (wh.items || []).some(i => i && dead.includes(i.id))) { wh.items = sweep(wh.items); saveWarehouse(wh); } } catch (e) { console.warn('倉庫舊寵物道具', e); }
        
        if (Array.isArray(player.petStorage)) {
            player.petStorage = sweep(player.petStorage).filter(s => _PET_LEGACY_COLLARS[s.id]);
            if (!player.petStorage.length) delete player.petStorage;
        }
        if (Array.isArray(player.partners) && player.partners.length) player.partners = [];
        if (player.buffs && player.buffs.taming) delete player.buffs.taming;   
        if (converted || lost) {
            petMarkDirty(); petRosterSave();
            logSys(`<span class="text-amber-300 font-bold">🐾 夥伴系統改版：</span>你的 ${converted} 個項圈已轉換為寵物並送往包武的寵物保管${lost ? `（保管已滿，還有 ${lost} 個項圈先留著，空出位置後重新進遊戲就會轉換）` : ''}。肉、哨子與舊版進化果實已停用回收。`);
        }
    } catch (e) { console.warn('petMigrateLegacy 失敗', e); }
}
