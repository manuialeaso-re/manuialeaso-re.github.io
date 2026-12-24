let _recomputingAlly = false;   
function mainPlayerHasEquippedEffect(flag) {
    if (!flag || typeof player === 'undefined' || !player || player._allyName || _recomputingAlly || !player.eq) return false;
    for (let slot in player.eq) {
        let item = player.eq[slot], def = item && DB.items[item.id];
        if (def && def[flag]) return true;
    }
    return false;
}
function critFurySpeedMultiplier(active, percent) {
    return active ? (1 / (1 + ((percent || 30) / 100))) : 1;
}
function golemMarkMrPenalty(active, equipped) {
    return active && equipped ? -100 : 0;
}
function spellbladeMeleeBonus(tier) {
    let bonuses = { 1:1, 2:2, 3:3, 4:6, 5:9, 6:12, 7:15, 8:18, 9:21, 10:25 };
    return bonuses[Math.max(1, Math.min(10, tier || 1))] || 1;
}
function spellbladeDurationTicks() {
    return 100;
}
function golemMarkDurationTicks() {
    return 30;
}
function spellbladeSkillElement(element) {
    return element && element !== 'none' ? element : '';
}
function statArrayBonus(value) {
    return Math.floor((value || 0) / 5);
}
function relicDrPerErBonus(er, divisor) {
    return Math.floor(Math.max(0, er) / divisor);
}
function antHelperPrecisionBonus(level) {
    return Math.min(20, Math.floor((level || 0) * 0.05));
}
function antHelperDestroyBonus(value) {
    return Math.min(20, Math.floor((value || 0) * 0.05));
}
function antHelperEarthResistanceBonus(value) {
    return Math.min(30, Math.floor(value || 0));
}
function antHelperGuardReductionPercent(magicResistance) {
    return Math.min(20, Math.floor((magicResistance || 0) * 0.10));
}
function mercPermanentPotionFor(p,key) {
    if(!p?._mercPermanentPotions)return false;
    if(key==='haste')return true;
    if(key==='brave')return ['knight','dragon','warrior','royal'].includes(p.cls);
    return (key==='elfcookie'&&p.cls==='elf')||(key==='cautious'&&p.cls==='mage');
}
function recomputeStats() {
    let p = player, d = p.d, b = p.base, a = p.alloc;
    if (typeof p.lv === 'number') p.lv = Math.max(1, Math.min((typeof window.__afkLvCap === 'function' ? window.__afkLvCap(p) : 100), Math.floor(p.lv) || 1));       

    
    if (player.grantedSkills && player.grantedSkills.length) {
        player.skills = player.skills.filter(s => !player.grantedSkills.includes(s));
    }
    player.grantedSkills = [];
    
    let pn = player.panacea || {};
    d.str = b.str + a.str + (pn.str||0); d.dex = b.dex + a.dex + (pn.dex||0); d.con = b.con + a.con + (pn.con||0); d.int = b.int + a.int + (pn.int||0); d.wis = b.wis + a.wis + (pn.wis||0);
    d.cha = (b.cha || 0) + (a.cha || 0) + (pn.cha||0);   
    if (typeof window.__afkOwnStats === 'function') { try { window.__afkOwnStats(p, d); } catch (e) {} }    

    d.ac = 10; d.er = 0; d.dr = 0;
    d.meleeDmg = 0; d.meleeHit = 0; d.meleeCrit = 0;
    d.crushDr = 0; d.meleeHaste = 0; d.atkSpdPct = 0;   
    d.hpRegenFaster = 0; d.noEvade = false;   
    d.critDmgLowHp = null;   
    d.thornsDmg = 0; d.instakillFull = 0; d.onDmgHeal = null; d.onDmgHealCd = 0; d.onDmgHealName = '';   
    d.hurtExplode = 0;   
    d.fireNullify = false; d.fireNullifyTicks = 100;   
    d.wearerEle = '';        
    d.physDrGated = 0;       
    d.lowMpRegenBonus = 0;   
    d.moveSpeedPct = 0;  
    d.bossEncounterPct = 0; d.corrosiveJellySkin = false; d.charmOnHit = false;   
    d.poisonHealMult = 0;   
    d.dotCrit = false;       
    d.dmgReflect = 0;        
    d.fullHpMpHalf = false;  
    d.eleWpnMult = null;     
    d.rangedDmg = 0; d.rangedHit = 0; d.rangedCrit = 0;
    d.extraDmg = 0; d.extraHit = 0; d.equipExtraAtk = 0;   
    d.magicDmg = 0; d.magicHit = 0; d.magicCrit = 0; d.extraMp = 0; d.mpReduce = 0;
    let _baseCritDmg = (p.cls === 'dark') ? 100 : 50;   
    d.meleeCritDmg = _baseCritDmg; d.rangedCritDmg = _baseCritDmg; d.magicCritDmg = _baseCritDmg;
    d.resFire = 0; d.resWater = 0; d.resEarth = 0; d.resWind = 0;
    d.immStone = false;      
    d.immPoison = false;     
    d.immSilence = false;    
    d.resNone = 0;           

    
    
    
    if (p.eq.wpn) { let w = DB.items[p.eq.wpn.id]; if (w.str) d.str += w.str; if (w.dex) d.dex += w.dex; if (w.int) d.int += w.int; if (w.con) d.con += w.con; if (w.wis) d.wis += w.wis; if (w.cha) d.cha += w.cha; }   
    for (let k in p.eq) {
        let e = p.eq[k];
        if (!e || k === 'wpn') continue;
        let ed = DB.items[e.id];
        if (ed.str) d.str += ed.str;
        if (ed.dex) d.dex += ed.dex;
        if (ed.int) d.int += ed.int;
        if (ed.con) d.con += ed.con;
        if (ed.wis) d.wis += ed.wis;
        if (ed.cha) d.cha += ed.cha;   
        if (ed.swordStr && p.eq.wpn) { let _st = getWeaponTags(p.eq.wpn.id); if (_st.includes('\u55ae\u624b\u528d') || _st.includes('\u96d9\u624b\u528d')) d.str += ed.swordStr; }   
    }
    
    if (p.buffs.sk_helm_str1 > 0) p.buffs.sk_ench_wpn = 0;   
    if (p.buffs.sk_helm_dex1 > 0) p.buffs.sk_dex_up = 0;     
    if (p.buffs.sk_helm_str2 > 0) p.buffs.sk_reveal = 0;     
    for (let k in p.buffs) {
        if (p.buffs[k] > 0 && DB.skills[k] && DB.skills[k].d) {
            let bd = DB.skills[k].d;
            if (bd.str) d.str += bd.str;   
            if (bd.dex) d.dex += bd.dex;   
            if (bd.int) d.int += bd.int;
            if (bd.con) d.con += bd.con;
            if (bd.wis) d.wis += bd.wis;   
            if (bd.cha) d.cha += bd.cha;   
        }
    }

    
    { let _setEarly = {}, _ssEarly = {};
      for (let _k in p.eq) { let _e = p.eq[_k]; if (!_e || _k === 'wpn' || _k === 'offwpn') continue; let _ed = DB.items[_e.id]; if (_ed && _ed.set && !_ssEarly[_e.id]) { _ssEarly[_e.id] = true; _setEarly[_ed.set] = (_setEarly[_ed.set] || 0) + 1; } }
      if (typeof window.__afkGmSetCount === 'function') window.__afkGmSetCount(p,_setEarly);
      if (_setEarly['icequeen_charm'] >= 3)   { d.str += 2; d.cha += 2; }   
      if (_setEarly['frost'] >= 3) { d.con += 3; }                         
      if (_setEarly['orin'] >= 2) { d.str += 1; d.dex += 1; d.con += 1; d.int += 1; d.wis += 1; d.cha += 1; }   
      if (_setEarly['darkelf'] >= 3) { d.str -= 2; d.dex += 2; }   
      if (_setEarly['bluepirate'] >= 4) { d.int += 1; }   
    }
    
    { let _eqHas = id => window.AFK_RELIC_GM ? window.AFK_RELIC_GM.hasMember(p,id) : Object.values(p.eq).some(e => e && e.id === id);  
      if (_eqHas('acc_purify_earring')) {
          if (_eqHas('acc_curse_red'))   { d.str += 2; d.con -= 2; }
          if (_eqHas('acc_curse_blue'))  { d.int += 2; d.wis -= 2; }
          if (_eqHas('acc_curse_green')) { d.dex += 2; d.cha -= 2; }
      }
    }
    
    
    if (typeof equipCatComplete === 'function' && equipCatComplete('doll')) { d.str += 1; d.dex += 1; d.con += 1; d.int += 1; d.wis += 1; d.cha += 1; }

    
    if (p.eq) { for (let _gk in p.eq) { let _ge = p.eq[_gk]; if (_ge && _ge.gw && Array.isArray(_ge.gw)) _ge.gw.forEach(w => { if (w === 'str1') d.str += 1; else if (w === 'dex1') d.dex += 1; else if (w === 'int1') d.int += 1; else if (w === 'wis1') d.wis += 1; else if (w === 'con1') d.con += 1; else if (w === 'cha1') d.cha += 1; }); } }

    
    { let _hap = false; if (p.eq) { for (let _k in p.eq) { let _e = p.eq[_k]; if (_e) { let _hd = DB.items[_e.id]; if (_hd && _hd.highestAttrPlus) { _hap = Math.max(+_hap || 0, _hd.highestAttrPlus === true ? 1 : (Number(_hd.highestAttrPlus) || 1)); }     } } }
      if (_hap) { let _mx = Math.max(d.str, d.dex, d.con, d.int, d.wis, d.cha);
        if (d.str === _mx) d.str += +_hap; if (d.dex === _mx) d.dex += +_hap; if (d.con === _mx) d.con += +_hap;
        if (d.int === _mx) d.int += +_hap; if (d.wis === _mx) d.wis += +_hap; if (d.cha === _mx) d.cha += +_hap; } }

    
    
    { let _mag = (p.eq && p.eq.gloves) ? DB.items[p.eq.gloves.id] : null;
      if (_mag && _mag.polyAllStats && (p._setPoly || ((p.buffs && p.buffs.poly > 0) && p.poly))) {
          let _mn = _mag.polyAllStats;
          d.str += _mn; d.dex += _mn; d.con += _mn; d.int += _mn; d.wis += _mn; d.cha += _mn;
          d.atkSpdPct += (_mag.polyAtkSpdPct || 0);
      } }

    
    
    
    
    if (typeof window.__afkAttrBoost === 'function') { try { window.__afkAttrBoost(p, d); } catch (e) {} }    
    { let _ATTR_CAP = (typeof window.__afkAttrCap === 'function') ? window.__afkAttrCap() : 100;    
      d.str = Math.min(_ATTR_CAP, d.str); d.dex = Math.min(_ATTR_CAP, d.dex); d.int = Math.min(_ATTR_CAP, d.int);
      d.con = Math.min(_ATTR_CAP, d.con); d.wis = Math.min(_ATTR_CAP, d.wis); d.cha = Math.min(_ATTR_CAP, d.cha); }

    
    
    if (p.cls === 'knight') {
        d.mr = 0;
        d.ac -= Math.floor(p.lv / 6);          
        d.mr += Math.floor(p.lv / 12);         
        d.meleeDmg += Math.floor(p.lv / 4);    
        d.rangedDmg += Math.floor(p.lv / 10);  
        d.extraHit += Math.floor(p.lv / 3);    
        d.er += Math.floor(p.lv / 4);          
    } else if (p.cls === 'elf') {
        d.mr = 25;
        d.ac -= Math.floor(p.lv / 7);          
        d.mr += Math.floor(p.lv / 3);          
        d.rangedDmg += Math.floor(p.lv / 4);   
        d.meleeDmg += Math.floor(p.lv / 7);    
        d.extraHit += Math.floor(p.lv / 5);    
        d.er += Math.floor(p.lv / 6);          
    } else if (p.cls === 'dark') {             
        d.mr = 10;                             
        d.ac -= Math.floor(p.lv / 6);          
        d.mr += Math.floor(p.lv / 2);          
        d.er += Math.floor(p.lv / 4);          
        d.meleeDmg += Math.floor(p.lv / 5);    
        d.rangedDmg += Math.floor(p.lv / 8);   
        d.extraHit += Math.floor(p.lv / 3);    
    } else if (p.cls === 'illusion') {         
        d.mr = 20;                             
        d.ac -= Math.floor(p.lv / 7);          
        d.mr += Math.floor(p.lv / 2);          
        d.er += Math.floor(p.lv / 4);          
        d.extraDmg += Math.floor(p.lv / 5);    
        d.extraHit += Math.floor(p.lv / 5);    
    } else if (p.cls === 'dragon') {           
        d.mr = 18;                             
        d.ac -= Math.floor(p.lv / 7);          
        d.mr += Math.floor(p.lv / 2);          
        d.er += Math.floor(p.lv / 4);          
        d.extraDmg += Math.floor(p.lv / 3);    
        d.extraHit += Math.floor(p.lv / 3);    
    } else if (p.cls === 'warrior') {          
        d.mr = 0;                              
        d.ac -= Math.floor(p.lv / 8);          
        d.mr += Math.floor(p.lv / 10);         
        d.er += Math.floor(p.lv / 4);          
        d.extraDmg += Math.floor(p.lv / 4);    
        d.extraHit += Math.floor(p.lv / 3);    
    } else if (p.cls === 'royal') {            
        d.mr = 10;                             
        d.ac -= Math.floor(p.lv / 7);          
        d.mr += Math.floor(p.lv / 2);          
        d.er += Math.floor(p.lv / 8);          
        d.extraDmg += Math.floor(p.lv / 5);    
        d.extraHit += Math.floor(p.lv / 4);    
    } else { 
        d.mr = 15;
        d.ac -= Math.floor(p.lv / 8);          
        d.mr += Math.floor(p.lv / 8);          
        d.er += Math.floor(p.lv / 10);         
    }

    
    d.meleeDmg  += getStrMeleeDmg(d.str);
    d.meleeHit  += getStrMeleeHit(d.str);
    d.meleeCrit += getStrMeleeCrit(d.str);
    
    d.rangedDmg  += getDexRangedDmg(d.dex);
    d.rangedHit  += getDexRangedHit(d.dex);
    d.rangedCrit += getDexRangedCrit(d.dex);
    d.ac += getDexAC(d.dex);
    d.er += getDexER(d.dex);
    if (player.cls === 'dark') { d.meleeCrit += 3; d.rangedCrit += 3; }   
    if (hasMastery('d_crit')) { d.meleeCrit += 3; d.rangedCrit += 3; }   
    if (hasMastery('d_evade')) d.er += (p._darkEvadeStack || 0);   
    
    d.magicDmg  += getIntMagicDmg(d.int);
    d.magicHit  += getIntMagicHit(d.int);
    d.magicCrit += getIntMagicCrit(d.int);
    d.extraMp   += getIntExtraMp(d.int);
    d.mpReduce  += getIntMpReduce(d.int);
    
    d.mr  += getWisMR(d.wis);
    if (p.eq) { for (let _k in p.eq) { let _e = p.eq[_k], _ed = _e && DB.items[_e.id]; if (_ed && _ed.mrPerWis) d.mr += d.wis * _ed.mrPerWis; } }   
    if (p.skills && p.skills.includes('sk_royal_kingguard')) d.mr += 10;   
    d.mpR  = getWisMpRegen(d.wis);
    d.hpR  = 0;   
    
    d.hpRegenMax = getConHpRegenMax(d.con);

    
    d.getMpCost = function(baseMp, tier) {
        let c = Math.max(1, Math.ceil(baseMp * (1 - d.mpReduce / 100)));
        if (p._setApprentice5 && p.mp < p.mmp * 0.3) c = Math.max(1, Math.ceil(c / 2));   
        if (d.fullHpMpHalf) { let _hpNow = (p.curHp != null) ? p.curHp : p.hp; if (_hpNow >= (p.mhp || 1)) c = Math.max(1, Math.ceil(c / 2)); }   
        if ((typeof _afkM === 'function' ? _afkM(p, 'i_mana') : p.mastery === 'i_mana')) c *= 2;   
        return c;
    };

    
    let hpBase   = p.cls === 'knight' ? 16 : (p.cls === 'elf' ? 15 : (p.cls === 'dark' ? 12 : (p.cls === 'illusion' ? 14 : (p.cls === 'dragon' ? 16 : (p.cls === 'warrior' ? 16 : (p.cls === 'royal' ? 14 : 12))))));
    let hpClsInc = p.cls === 'knight' ? 8.5 : (p.cls === 'elf' ? 7.3 : (p.cls === 'dark' ? 10.5 : (p.cls === 'illusion' ? 7.5 : (p.cls === 'dragon' ? 4.5 : (p.cls === 'warrior' ? 9 : (p.cls === 'royal' ? 10 : 4.3))))));
    let conInc   = getConGrowth(d.con, p.cls);
    p.mhp = hpBase + (p.lv - 1) * (hpClsInc + conInc);   

    let mpBase   = p.cls === 'knight' ? 1 : (p.cls === 'elf' ? 5 : (p.cls === 'dark' ? 3 : (p.cls === 'illusion' ? 5 : (p.cls === 'dragon' ? 2 : (p.cls === 'warrior' ? 1 : (p.cls === 'royal' ? 2 : 6))))));
    let mpClsInc = p.cls === 'knight' ? 1 : (p.cls === 'elf' ? 2.83 : (p.cls === 'dark' ? 3 : (p.cls === 'illusion' ? 3.2 : (p.cls === 'dragon' ? 0.7 : (p.cls === 'warrior' ? 0.5 : (p.cls === 'royal' ? 1.5 : 4.5))))));
    let wisInc   = getWisGrowth(d.wis);
    p.mmp = mpBase + (p.lv - 1) * (mpClsInc + wisInc);

    d.aspd = 1.0;
    d.hitstun = hitstunTicks(p);   
    d.hitstunReduce = 0;           
    d.castLock = castLockTicks(p); 
    d.supportCastLock = d.castLock;

    
    
    if (p.eq.wpn) {
        let w = DB.items[p.eq.wpn.id];
        let isRanged = !!w.ranged;
        let _enW = enhanceWpnBonus(p.eq.wpn.en);   
        
        if (isRanged) { d.rangedDmg += (w.dmgBonus||0); d.rangedHit += (w.hit||0); }
        else { d.meleeDmg += (w.dmgBonus||0); d.meleeHit += (w.hit||0); }
        
        if (w.lvDmgDiv) { let _lb = Math.floor((p.lv || 1) / w.lvDmgDiv); if (isRanged) d.rangedDmg += _lb; else d.meleeDmg += _lb; }
        if (w.lvHitDiv) { let _lh = Math.floor((p.lv || 1) / w.lvHitDiv); if (isRanged) d.rangedHit += _lh; else d.meleeHit += _lh; }
        
        d.meleeDmg += _enW.dmg; d.rangedDmg += _enW.dmg;
        d.meleeHit += _enW.hit; d.rangedHit += _enW.hit;
        d.aspd = atkSpdBaseItv(p);   
        if(w.mdmg) d.magicDmg += w.mdmg;
        if(w.mpR) d.mpR += w.mpR;
        if(w.hpR) d.hpR += w.hpR;   
        if(w.mhp) p.mhp += w.mhp;   
        if(w.mmp) p.mmp += w.mmp;   
        if(w.extraMp) d.extraMp += w.extraMp;   
        if(p.eq.wpn.id === 'wpn_giltas_wand' && p._giltasWandFuryUntil > state.ticks) d.extraMp += (typeof pvpEvilBonus === 'function' ? pvpEvilBonus(20) : 0);   
        if(w.dr) d.dr += w.dr;   
        if(w.extraDmg) d.extraDmg += w.extraDmg;   
        if(w.mcrit) d.meleeCrit += w.mcrit;   
        if(w.mcritDmg) d.meleeCritDmg += w.mcritDmg;   
        if(w.rcrit) d.rangedCrit += w.rcrit;   
        if(w.atkSpdPct) d.atkSpdPct += w.atkSpdPct;   
        if(w.mr) d.mr += w.mr;   
        if(w.fullHpMpHalf) d.fullHpMpHalf = true;   
        let _wEn = capWpnEn(p.eq.wpn.en);   
        if(w.mpROverSafe && _wEn > (w.safe || 0)) d.mpR += (_wEn - (w.safe || 0)) * w.mpROverSafe;   
        if(w.extraMpPerEn)  d.extraMp  += _wEn * w.extraMpPerEn;    
        if(w.meleeHitPerEn) d.meleeHit += _wEn * w.meleeHitPerEn;   
        if(w.mpRPerEn)      d.mpR      += _wEn * w.mpRPerEn;        
        if(w.mdmgEnFrom7Max3) d.magicDmg += Math.min(3, Math.max(0, _wEn - 6));   
        
        
        applyBlessStats(d, p.eq.wpn.bless, 'wpn');   
        
        applyAncStats(d, p.eq.wpn.anc, 'wpn');   
        
        let _wAtt = getAttrAffix(p.eq.wpn.attr);
        if (_wAtt) { d.extraDmg += _wAtt.dmg; d.extraMp += _wAtt.mp; }

    }

    
    if (p.eq.offwpn) {
        applyBlessStats(d, p.eq.offwpn.bless, 'wpn'); applyAncStats(d, p.eq.offwpn.anc, 'wpn');
        let _oAtt = getAttrAffix(p.eq.offwpn.attr);
        if (_oAtt) { d.extraDmg += _oAtt.dmg; d.extraMp += _oAtt.mp; }   
    }

    let setCheck = {}, _setSeen = {};
    p._equipHaste = false;   
    
    p._wpnHaste = false;
    if (p.eq.wpn) { let _hw = DB.items[p.eq.wpn.id]; if (_hw && (_hw.eff === 'haste' || _hw.equipHaste)) p._wpnHaste = true; }   
    for (let k in p.eq) {
        let e = p.eq[k];
        if (!e || k === 'wpn' || k === 'offwpn') continue;   
        let ed = DB.items[e.id];
        d.ac -= (ed.ac||0);   
        if (ed.type === 'arm' && !ed.armguard) d.ac -= enhanceArmAc(e.en);   
        else if (ed.type === 'acc') {   
            let _ae = Math.min(e.en || 0, 5);
            if (ed.slot === 'ring') d.ac -= _ae;
            else if (ed.slot === 'amulet') d.mr += _ae * 3;
            else if (ed.slot === 'ear') d.mr += _ae * 2;   
        }
        
let baseMr = ed.mr || 0;
let bonusMr = (ed.mrPerEn || 0) * capEn(e.en, ed);   
d.mr += (baseMr + bonusMr);
        if(ed.mdmgEnFrom4) d.magicDmg += Math.min(6, Math.max(0, capEn(e.en, ed) - 3));   
        if(ed.mdmgEnFrom7Max3) d.magicDmg += Math.min(3, Math.max(0, capEn(e.en, ed) - 6));   
        if(ed.mdmg) d.magicDmg += ed.mdmg;   
        
        if(ed.mhp) p.mhp += ed.mhp;
        if(ed.mmp) p.mmp += ed.mmp;
        if(ed.mpR) d.mpR += ed.mpR;
		if(ed.hpR) d.hpR += ed.hpR;
        if(ed.resFire)  d.resFire  += ed.resFire;
        if(ed.resWater) d.resWater += ed.resWater;
        if(ed.resEarth) d.resEarth += ed.resEarth;
        if(ed.resWind)  d.resWind  += ed.resWind;
        
        if(ed.meleeHit)  d.meleeHit  += ed.meleeHit;
        if(ed.rangedHit) d.rangedHit += ed.rangedHit;
        if(ed.meleeDmg)  d.meleeDmg  += ed.meleeDmg;
        if(ed.rangedDmg) d.rangedDmg += ed.rangedDmg;
        if(ed.extraHit)  d.extraHit  += ed.extraHit;          
        if(ed.extraDmg)  d.extraDmg  += ed.extraDmg;          
        if(ed.magicHit)  d.magicHit  += ed.magicHit;          
        if(ed.er)        d.er         += ed.er;                
        if(ed.extraMp)   d.extraMp    += ed.extraMp;          
        if(ed.extraAtk)  d.equipExtraAtk += ed.extraAtk;      
        if(ed.immStone) d.immStone = true;                    
        if(ed.immPoison) d.immPoison = true;                  
        if(ed.immSilence) d.immSilence = true;                
        if(ed.resNone) d.resNone += ed.resNone;               
        if(ed.dr) d.dr += ed.dr;   
        if(ed.drEnFrom7Max3) d.dr += Math.min(3, Math.max(0, capEn(e.en, ed) - 6));   
        if(ed.hitstunReduce) d.hitstunReduce += ed.hitstunReduce;   
        if(ed.crushDr) d.crushDr += ed.crushDr;        
        if(ed.meleeHaste) d.meleeHaste += ed.meleeHaste;  
        if(ed.atkSpdPct) d.atkSpdPct += ed.atkSpdPct;  
        if(ed.thorns) d.thornsDmg += ed.thorns;        
        if(ed.instakillFull) d.instakillFull += ed.instakillFull;  
        if(ed.onDmgHeal) { d.onDmgHeal = ed.onDmgHeal; d.onDmgHealCd = ed.onDmgHealCd || 5; d.onDmgHealName = ed.n; }   
        if(ed.hurtExplode) d.hurtExplode += ed.hurtExplode;   
        if(ed.fireNullify) { d.fireNullify = true; d.fireNullifyTicks = Math.min(d.fireNullifyTicks || 100, ed.fireNullifyTicks || 100); }                  
        if(ed.wearerEle) d.wearerEle = ed.wearerEle;          
        if(ed.physDrGated) d.physDrGated += ed.physDrGated;   
        if(ed.lowMpRegenBonus) d.lowMpRegenBonus += ed.lowMpRegenBonus;   
        if(!_recomputingAlly && !p._allyName && ed.moveSpeedPct) d.moveSpeedPct += ed.moveSpeedPct;   
        if(!_recomputingAlly && !p._allyName && ed.bossEncounterPct) d.bossEncounterPct = Math.max(d.bossEncounterPct, ed.bossEncounterPct);   
        if(ed.corrosiveJellySkin) d.corrosiveJellySkin = true;
        if(ed.charmOnHit) d.charmOnHit = true;
        if(e.gw && Array.isArray(e.gw)) e.gw.forEach(w => {   
            if (w === 'hp60') p.mhp += 60; else if (w === 'mp30') p.mmp += 30;
            else if (w === 'md3') d.meleeDmg += 3; else if (w === 'rd3') d.rangedDmg += 3;
            else if (w === 'mdmg2') d.magicDmg += 2; else if (w === 'sp6') d.extraMp += 6;
            else if (w === 'hpr10') d.hpR += 10; else if (w === 'mpr5') d.mpR += 5;
            else if (w === 'dr3') d.dr += 3; else if (w === 'ac3') d.ac -= 3; else if (w === 'mr6') d.mr += 6;
        });
        if(ed.poisonHealMult) d.poisonHealMult = Math.max(d.poisonHealMult, ed.poisonHealMult);   
        if(ed.dotCrit) d.dotCrit = true;                       
        if(ed.dmgReflect) d.dmgReflect = Math.max(d.dmgReflect, ed.dmgReflect);   
        if(ed.eleWpnMult) d.eleWpnMult = ed.eleWpnMult;        
        if(ed.hpRegenFaster) d.hpRegenFaster += ed.hpRegenFaster;   
        if(ed.noEvade) d.noEvade = true;                       
        if(ed.critDmgLowHp) d.critDmgLowHp = ed.critDmgLowHp;   
        
        if(ed.armguard) {
            let _agEn = capEn(e.en, ed);
            p.mhp += _agEn * 10;
            let _ag = ed.armguard;
            let _agTh = Array.isArray(_ag.th) ? _ag.th : [0, 0, 0];
            let _agV = (_ag.base || 0) + (_agEn >= 9 ? _agTh[2] : _agEn >= 7 ? _agTh[1] : _agEn >= 5 ? _agTh[0] : 0);
            if(_agV) { if(_ag.stat === 'dr') d.dr += _agV; else if(_ag.stat === 'magicDmg') d.magicDmg += _agV; else if(_ag.stat === 'mhp') p.mhp += _agV; else if(_ag.stat === 'rangedDmg') d.rangedDmg += _agV; else if(_ag.stat === 'meleeDmg') d.meleeDmg += _agV; }
        }
        if(k !== 'wpn' && ((ed.eff && ed.eff === 'haste') || ed.equipHaste)) p._equipHaste = true;   
        
        
        applyBlessStats(d, e.bless, (ed.slot==='ring'||ed.slot==='amulet'||ed.slot==='belt'||ed.slot==='ear') ? 'acc' : 'arm');   
        applyAncStats(d, e.anc, (ed.slot==='ring'||ed.slot==='amulet'||ed.slot==='belt'||ed.slot==='ear') ? 'acc' : 'arm');   
        
        if(ed.set && !_setSeen[e.id]) { _setSeen[e.id] = true; setCheck[ed.set] = (setCheck[ed.set]||0) + 1; }   
        
        
        
        if (ed.grantSkills) {
            ed.grantSkills.forEach(sk => {
                if (!player.grantedSkills.includes(sk)) player.grantedSkills.push(sk);
                if (!player.skills.includes(sk)) player.skills.push(sk);
            });
        }
    
        
        if (player.cls === 'elf') {
            if (e.id === 'shd_elf') {
                d.mr += 5; 
            }
            if (e.id === 'clk_elf') {
                d.hpR = (d.hpR || 0) + 1; 
            }
        }
    }
    
    
    if (p.cls === 'knight' || p.cls === 'royal' || p.cls === 'warrior') {
        (p.inv || []).forEach(it => {
            let _gd = DB.items[it.id];
            if (_gd && _gd.grantSkills && !_gd.grantSkillsEquipOnly) {
                _gd.grantSkills.forEach(sk => {
                    if (!player.grantedSkills.includes(sk)) player.grantedSkills.push(sk);
                    if (!player.skills.includes(sk)) player.skills.push(sk);
                });
            }
        });
    }
    
    if (typeof window.__afkSetBoost === 'function') { try { window.__afkSetBoost(p, setCheck); } catch (e) {} }    
    p._setPoly = null;   
    if (typeof window.__afkSetLate === 'function') { try { window.__afkSetLate(p, setCheck, d); } catch (e) {} }    
    if(setCheck['leather'] >= 4) { d.ac -= 3; }   
    if(setCheck['bone'] >= 3) { d.ac -= 2; p.mhp += 10; }
    if(setCheck['dk'] >= 4) { d.ac -= 4; p._setPoly = Object.assign({}, SET_POLY_FORMS.dk); }   
    if(setCheck['silver'] >= 4) { d.ac -= 3; }
    if(setCheck['oasis'] >= 4) { d.ac -= 3; }
    if(setCheck['gnome'] >= 3) { d.ac -= 1; p.mhp += 5; }
    if(setCheck['mage'] >= 2) { p.mmp += 50; d.mpR += 1; }   
    if(setCheck['kurt'] >= 4) { d.ac -= 4; p._setPoly = Object.assign({}, SET_POLY_FORMS.kurt); }   
    if(setCheck['steel'] >= 5) { d.ac -= 2; d.dr += 2; }
    if(setCheck['mr'] >= 3) { d.mr += 5; }
    if(setCheck['guard'] >= 3) { d.ac -= 1; }
    if(setCheck['kinglord'] >= 4) { p.mhp += 30; p.mmp += 30; d.hpR += 10; d.mpR += 10; d.cha += 3; }   
    if(setCheck['demon'] >= 4) { d.ac -= 2; d.hpR += 5; p._setPoly = Object.assign({}, SET_POLY_FORMS.demon); }   
    if(setCheck['darkelf'] >= 3) { d.ac -= 3; d.hpR -= 2; d.mpR -= 7; p._setPoly = Object.assign({}, SET_POLY_FORMS.darkelf); }   
    if(setCheck['orin'] >= 2) { d.ac -= 5; p.mhp += 50; }   
    if(setCheck['icequeen_charm'] >= 3) { d.ac -= 5; p.mhp += 100; d.mpR += 4; d.resWater += 20; }   
    if(setCheck['frost'] >= 3) { d.ac -= 5; p.mhp += 100; d.hpR += 8; d.mpR += 4; d.mr += 15; d.resWater += 20; }   
    if(setCheck['bluepirate'] >= 4) { d.ac -= 1; p.mhp += 10; }   
    if(setCheck['emperor'] >= 5) { d.ac -= 20; p.mhp += 100; p.mmp += 20; d.hpR += 10; d.atkSpdPct += 30; d.meleeDmg += 5; d.rangedDmg += 5; }   
    if(setCheck['priest'] >= 5) { d.ac -= 50; d.mr += 50; p.mhp += 300; d.mpR += 30; d.meleeCrit += 5; d.rangedCrit += 5; d.magicCrit += 5; d.meleeCritDmg += 50; d.rangedCritDmg += 50; d.magicCritDmg += 50; }   
    
    if(!p._setPoly && p.eq && p.eq.wpn && p.eq.wpn.id === 'wpn_cursed_emperor_blade') { let _ceb = findPolyForm('\u6b7b\u4ea1\u9a0e\u58eb'); if(_ceb) p._setPoly = makePolyState(_ceb.form, _ceb.color); }
    
    if(!p._setPoly && p.eq && p.eq.wpn && (DB.items[p.eq.wpn.id] && DB.items[p.eq.wpn.id].relicBase || p.eq.wpn.id) === 'wpn_uncursed_emperor_blade'  ) { p._setPoly = Object.assign({}, DANTES_POLY_FORM); }
    
    if(!p._setPoly && p.eq && p.eq.wpn) { let _fdw = DB.items[p.eq.wpn.id]; if (_fdw && _fdw.flameDkMorph) { let _fdk = findPolyForm('\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58eb'); if (_fdk) p._setPoly = makePolyState(_fdk.form, _fdk.color); } }

    if (!p._setPoly && typeof window.__afkEquipPoly === 'function') { try { window.__afkEquipPoly(p); } catch (e) {} }    
    
    
    
    
    window.GiranCollections?.apply(p,d,mapState.current);
    window.GiranMagicMerchant?.apply(p,d);
    let _shSets = {};
    if (typeof SHERINE_REMAINS !== 'undefined') for (let _r of SHERINE_REMAINS) {
        let e = p.eq && p.eq[_r.id];
        if (e && e.seteff) { let g = e.seteff.slice(0, 2); _shSets[g] = (_shSets[g] || 0) + 1; }   
    }
    if(window.AFK_RELIC_GM) window.AFK_RELIC_GM.sherine(p,_shSets);
    let _shN = (g) => (_shSets[g] || 0);  
    p._sherineSetCnt = {};   
    for (let g in _shSets) p._sherineSetCnt[g] = _shSets[g];
    if (_shN('\u7d05\u7345') >= 2) { d.extraDmg += 5; d.extraMp += 3; }
    if (_shN('\u7d05\u7345') >= 3) { d.dr += 10; }
    p._setRedLion5 = _shN('\u7d05\u7345') >= 5;          
    if (_shN('\u767d\u9ce5') >= 2) { d.extraHit += 5; }
    if (_shN('\u767d\u9ce5') >= 3) { d.cha += 10; }   
    p._setWhiteBird5 = _shN('\u767d\u9ce5') >= 5;        
    if (_shN('\u9435\u885b') >= 2) { d.ac -= 3; d.dr += 5; }
    p._setIron3 = _shN('\u9435\u885b') >= 3;             
    p._setIron5 = _shN('\u9435\u885b') >= 5;             
    if (_shN('\u9e97\u4eba') >= 2) { d.meleeDmg += 3; d.meleeHit += 3; }
    if (_shN('\u9e97\u4eba') >= 3) { d.meleeCrit += 3; }
    p._setBeauty5 = _shN('\u9e97\u4eba') >= 5;           
    delete p._beautyMissStack;                    
    if (_shN('\u75be\u98a8') >= 2) { d.rangedDmg += 3; d.rangedHit += 3; }
    if (_shN('\u75be\u98a8') >= 3) { d.rangedCrit += 3; }
    p._setGale5 = _shN('\u75be\u98a8') >= 5;             
    if (_shN('\u6708\u5149') >= 2) { d.extraDmg += 2; d.extraHit += 3; }
    if (_shN('\u6708\u5149') >= 3) { d.er += 5; d.mr += 10; }
    p._setMoon5 = _shN('\u6708\u5149') >= 5;             
    if (_shN('\u5b78\u5f92') >= 2) { d.mpR += 5; d.extraMp += 6; }
    if (_shN('\u5b78\u5f92') >= 3) { d.magicCrit += 3; }
    p._setApprentice5 = _shN('\u5b78\u5f92') >= 5;       
    if (_shN('\u9b54\u5973') >= 2) { d.magicDmg += 3; }
    if (_shN('\u9b54\u5973') >= 3) { d.resWater += 10; d.extraMp += 5; }
    p._setWitch5 = _shN('\u9b54\u5973') >= 5;            
    if (!p._setWitch5) p._witchResCnt = 0;       
    if (_shN('\u6697\u5f71') >= 2) { d.extraDmg += 7; }   
    p._setShadow3 = _shN('\u6697\u5f71') >= 3;            
    p._setShadow5 = _shN('\u6697\u5f71') >= 5;            
    
    p._setIllusion2 = _shN('\u5e7b\u89ba') >= 2;
    p._setIllusion3 = _shN('\u5e7b\u89ba') >= 3;
    p._setIllusion5 = _shN('\u5e7b\u89ba') >= 5;
    
    p._setDragonblood2 = _shN('\u9f8d\u8840') >= 2;
    p._setDragonblood3 = _shN('\u9f8d\u8840') >= 3;
    p._setDragonblood5 = _shN('\u9f8d\u8840') >= 5;
    
    p._setFury5 = _shN('\u72c2\u6012') >= 5;

    
    if (typeof cardCollectionBonus === 'function') cardCollectionBonus(p, d);
    
    if (typeof equipCollectionBonus === 'function') equipCollectionBonus(p, d);
    
    if (typeof miscCollectionBonus === 'function') miscCollectionBonus(p, d);

    
    if ((typeof _afkM === 'function' ? _afkM(p, 'k_survive') : p.mastery === 'k_survive')) d.mr += 15;
    if (player.skills.includes('sk_warrior_crush')) d.meleeDmg += 2 + Math.max(0, p.lv - 44);   
    
    let spdMult = 1.0;
    const permanent = key => mercPermanentPotionFor(p,key);
    if(p.buffs.haste > 0 || p._equipHaste || permanent('haste') || window.GiranMagicMerchant?.seconds(p,'haste')>0) spdMult *= (1/1.33);
    if(p._wpnHaste) spdMult *= (1/1.33);   
    if(p.buffs.brave > 0 || permanent('brave')) spdMult *= (1/1.33);   
    if(p.buffs.elfcookie > 0 || permanent('elfcookie')) spdMult *= (1/1.15); 
    if(p.buffs.sk_dark_walkhaste > 0) spdMult *= (1/1.15); 
    { let _clvW = p.eq.wpn ? DB.items[p.eq.wpn.id] : null; let _clvOn = !p.classicMode && ((p.statuses && p.statuses.cleave > 0) || ((typeof _afkM === 'function' ? _afkM(p, 'k_cleave') : p.mastery === 'k_cleave') && _clvW && _clvW.eff === 'cleave')); if(_clvOn) spdMult *= (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.cleaveSpeed(_clvW,((typeof _afkM === 'function' ? _afkM(p, 'k_cleave') : p.mastery === 'k_cleave') ? (1/1.5) : (1/1.2))) : ((typeof _afkM === 'function' ? _afkM(p, 'k_cleave') : p.mastery === 'k_cleave') ? (1/1.5) : (1/1.2)));   }   
    if (typeof player !== 'undefined' && p === player && !p._allyName && (p._crushFuryUntil || 0) > state.ticks) spdMult *= (1/1.2);   
    { let _ffOn = typeof player !== 'undefined' && p === player && !p._allyName && (p._fangFuryUntil || 0) > state.ticks; let _ffw = p.eq.wpn && DB.items[p.eq.wpn.id]; spdMult *= critFurySpeedMultiplier(_ffOn, _ffw && _ffw.critFuryHaste && _ffw.critFuryHaste.pct); }   
    { let _swMelee = p.eq.wpn ? DB.items[p.eq.wpn.id] : null; if((typeof _afkM === 'function' ? _afkM(p, 'e_sword') : p.mastery === 'e_sword') && _swMelee && !_swMelee.w2h && !_swMelee.isBow && !_swMelee.ranged) spdMult *= (1/1.5); }   
    { let _aw = p.eq.wpn ? getWeaponTags(p.eq.wpn.id) : []; let _ow = p.eq.offwpn ? getWeaponTags(p.eq.offwpn.id) : []; if((typeof _afkM === 'function' ? _afkM(p, 'k_giantaxe') : p.mastery === 'k_giantaxe') && (_aw.includes('\u96d9\u624b\u920d\u5668') || _ow.includes('\u96d9\u624b\u920d\u5668'))) spdMult *= (1/1.3); else if((typeof _afkM === 'function' ? _afkM(p, 'k_dualaxe') : p.mastery === 'k_dualaxe') && _aw.includes('\u55ae\u624b\u920d\u5668') && p.eq.offwpn && _ow.includes('\u55ae\u624b\u920d\u5668')) spdMult *= (1/1.3); }   
    { let _rw = p.eq.wpn ? getWeaponTags(p.eq.wpn.id) : []; if((typeof _afkM === 'function' ? _afkM(p, 'k_royal_sword') : p.mastery === 'k_royal_sword') && (_rw.includes('\u55ae\u624b\u528d') || _rw.includes('\u96d9\u624b\u528d'))) spdMult *= (1/1.5); }   
    { let _iw = p.eq.wpn ? DB.items[p.eq.wpn.id] : null; if(p.cls === 'illusion' && _iw && !_iw.isBow && (((typeof _afkM === 'function' ? _afkM(p, 'i_qigu') : p.mastery === 'i_qigu') && _iw.qigu) || ((typeof _afkM === 'function' ? _afkM(p, 'i_magicsword') : p.mastery === 'i_magicsword') && !_iw.qigu && !isWandWeapon(_iw)))) spdMult *= (1/1.3); }   
    
    if (p.eq.boots && (DB.items[p.eq.boots.id] || {}).statArray) { d.atkSpdPct += statArrayBonus(d.con); d.meleeDmg += statArrayBonus(d.dex); d.rangedDmg += statArrayBonus(d.str); }
    
    if (typeof player !== 'undefined' && p === player && !p._allyName) { let _ghs = p.eq.cloak && (DB.items[p.eq.cloak.id] || {}).playerHardSkin; if (_ghs) { if (p._hardSkinPool == null) p._hardSkinPool = 30; } else if (p._hardSkinPool != null) delete p._hardSkinPool; }
    if(d.atkSpdPct !== 0) spdMult *= (1 / (1 + d.atkSpdPct / 100));   
    
    
    { let _polySpd = 0; if (p._setPoly || (p.buffs.poly > 0 && p.poly)) { try { for (let _k in p.eq) { let _e = p.eq[_k]; if (_e && DB.items[_e.id] && DB.items[_e.id].polyAtkSpdPct) _polySpd += DB.items[_e.id].polyAtkSpdPct; } } catch (e) {} } if (_polySpd > 0) spdMult *= (1 / (1 + _polySpd / 100)); }   
    { let _mhw = p.eq.wpn ? DB.items[p.eq.wpn.id] : null; if(d.meleeHaste > 0 && _mhw && !_mhw.isBow && !_mhw.ranged) spdMult *= (1 / (1 + d.meleeHaste / 100)); }   
    if(p.buffs.blue > 0) d.mpR += getWisBlueBonus(d.wis);          
    if(p.buffs.cautious > 0 || permanent('cautious')) { d.magicDmg += 2; d.mpR += 2; }      
    if(p.buffs.sk_reduction_armor > 0) d.dr += Math.floor(p.lv/10);   
    if(p.statuses && p.statuses.evilAura > 0) { d.ac += 10; d.er -= 10; }   
    
    
    
    for(let k in p.buffs) {
        if(p.buffs[k] > 0 && DB.skills[k] && DB.skills[k].d) {
            let bd = DB.skills[k].d;
            if(bd.meleeDmg) d.meleeDmg += bd.meleeDmg;
            if(bd.meleeHit) d.meleeHit += bd.meleeHit;
            if(bd.rangedDmg) d.rangedDmg += bd.rangedDmg;
            if(bd.rangedHit) d.rangedHit += bd.rangedHit;
            if(bd.extraDmg) d.extraDmg += bd.extraDmg;
            if(bd.extraHit) d.extraHit += bd.extraHit;
            if(bd.magicDmg) d.magicDmg += bd.magicDmg;
            if(bd.ac) d.ac -= bd.ac;
            if(bd.er) d.er += bd.er;
            if(bd.mpR) d.mpR += bd.mpR;
            if(bd.dr) d.dr += bd.dr;
            if(bd.mr) d.mr += bd.mr;
            if(bd.resFire)  d.resFire  += bd.resFire;
            if(bd.resWater) d.resWater += bd.resWater;
            if(bd.resEarth) d.resEarth += bd.resEarth;
            if(bd.resWind)  d.resWind  += bd.resWind;
        }
    }

    
    if(p.buffs.sk_elf_singleres > 0 && p.elfEle) {
        if(p.elfEle === 'fire')  d.resFire  += 50;
        if(p.elfEle === 'water') d.resWater += 50;
        if(p.elfEle === 'earth') d.resEarth += 50;
        if(p.elfEle === 'wind')  d.resWind  += 50;
    }

    
    if (p.eq && p.eq.wpn && equipmentBaseId(p.eq.wpn) === 'relic_bk_lance' && p.eq.shield && equipmentBaseId(p.eq.shield) === 'relic_guard_towershield') d.meleeDmg += 15;
    
    if (p.eq && p.eq.tshirt && p.eq.armor) {
        let _lct = DB.items[p.eq.tshirt.id], _lca = DB.items[p.eq.armor.id];
        if (_lct && _lct.liningChain && _lca && (_lca.ac || 0) >= 0 && (_lca.ac || 0) <= 6) { d.ac -= 10; d.mr += 10; }
    }

    
    
    
    if(p.poly && p.buffs.poly > 0 && !polyFormMatchesEquippedWeapon(p.poly)) p.poly = (typeof window.__afkPolyMismatch === 'function') ? window.__afkPolyMismatch(p) : getPolyState();    
    
    if (typeof window.__afkPolyOverride === 'function') { try { if (window.__afkPolyOverride(p)) p._setPoly = null; } catch (e) {} }    
    if(window.AFK_RELIC_GM) window.AFK_RELIC_GM.mergeForms(p);
    let _polyForm = p._setPoly   || ((p.buffs.poly > 0 && p.poly) ? p.poly : null);
    if(_polyForm) {
        let pf = _polyForm;
        
        
        if(pf.atkApm != null) {   
            d.aspd = 60 / Math.max(1, pf.atkApm);
            if(pf.castApm != null) d.castLock = d.supportCastLock = 600 / Math.max(1, pf.castApm);
            else if(pf.cast != null) d.castLock = d.supportCastLock = pf.cast;
            if(pf.stun != null) d.hitstun = pf.stun;
        } else if((pf.shanna || pf.trueShanna) && typeof shannaSpeedForActor === 'function') {
            let _ss = pf.trueShanna ? trueShannaSpeedForActor(p) : shannaSpeedForActor(p);   
            if(_ss.apm != null) d.aspd = 60 / Math.max(1, _ss.apm);
            if(_ss.hitstun != null) d.hitstun = _ss.hitstun;
            d.castLock = 600 / (pf.castApm || 80);              
            d.supportCastLock = 600 / (pf.supportCastApm || 72);   
        } else if(pf.apm != null) {   
            let _fam = (p.eq && p.eq.wpn && typeof atkSpdFamily === 'function') ? atkSpdFamily(p.eq.wpn.id) : null;
            let _apm = (_fam && pf.apm[_fam]) || pf.apm['\u55ae\u624b\u528d'] || 60;
            d.aspd = Math.round(6000 / Math.max(1, _apm)) / 100;
            if(pf.cast != null) d.castLock = d.supportCastLock = pf.cast;
            if(pf.stun != null) d.hitstun  = pf.stun;
        } else if(pf.atk != null) {
            d.aspd = Math.round(pf.atk * 6000 / 1440) / 100;         
            if(pf.cast != null) d.castLock = d.supportCastLock = pf.cast; 
            if(pf.stun != null) d.hitstun  = pf.stun;               
        }
        
        d.meleeDmg  += (pf.md  || 0); d.meleeHit  += (pf.mh || 0);   
        d.rangedDmg += (pf.rd  || 0); d.rangedHit += (pf.rh || 0);   
        d.extraDmg  += (pf.ed  || 0); d.extraHit  += (pf.eh || 0);   
        d.magicDmg  += (pf.mgd || 0);                                
        d.extraMp   += (pf.sp  || 0);                                
        d.mpR       += (pf.mpr || 0);                                
        d.ac        += (pf.ac  || 0);                                
        d.er        += (pf.er  || 0);                                
        d.mr        += (pf.mr  || 0);                                
        if(pf.spd) spdMult *= (1 / (1 + pf.spd/100));                
    }
    if (d.hitstunReduce > 0) d.hitstun = Math.max(0, (d.hitstun || 0) - d.hitstunReduce);   

    if (typeof window.__afkTtmiStats === 'function') window.__afkTtmiStats(p,d);
    if(p.buffs.sk_soul_up > 0 || window.GiranMagicMerchant?.seconds(p,'sk_soul_up')>0)   { p.mhp = Math.floor(p.mhp * 1.5); p.mmp = Math.floor(p.mmp * 1.5); }   
    if (player.skills.includes('sk_warrior_armorbody')) d.dr += Math.floor((10 - d.ac) / (hasMastery('k_tough') ? 5 : 10));   
    if (p.buffs.sk_warrior_endurance > 0) p.mhp = Math.floor(p.mhp * (1 + (p.lv / 2) / 100));   
    if (_shN('\u72c2\u6012') >= 3) p.mhp = Math.floor(p.mhp * 1.2);   
    if((typeof _afkM === 'function' ? _afkM(p, 'i_mana') : p.mastery === 'i_mana')) p.mmp = Math.floor(p.mmp * 2);   
    
    if (typeof getClanBuffStats === 'function') {
        let _cb = getClanBuffStats(p);
        if (_cb) {
            p.mhp += _cb.hp || 0;
            p.mmp += _cb.mp || 0;
            d.extraDmg += _cb.extraDmg || 0;
            d.extraHit += _cb.extraHit || 0;
            d.mr += _cb.mr || 0;
            d.magicDmg += _cb.magicDmg || 0;
            d.hpR += _cb.hpR || 0;
            d.mpR += _cb.mpR || 0;
            d.ac += _cb.ac || 0;
        }
    }

    
    {
        let _awakenOn = false;
        if(p.buffs.sk_dragon_awaken_antares > 0) { _awakenOn = true; d.immPoison = true; p.mhp += 2 * p.lv; }   
        if(p.buffs.sk_dragon_awaken_falion > 0)  { _awakenOn = true; d.mr = Math.floor(d.mr * 1.15); }          
        if(p.buffs.sk_dragon_awaken_baraka > 0)  { _awakenOn = true; }                                          
        if(_awakenOn) spdMult *= ((typeof _afkM === 'function' ? _afkM(p, 'k_awaken') : p.mastery === 'k_awaken') ? (1/1.5) : (1/1.2));   
    }
    if(p.buffs.sk_dragon_bloodlust > 0) spdMult *= (1/1.15);   
    
    if (!_recomputingAlly && typeof teamIlluAura === 'function') { let _mia = teamIlluAura(p); if (_mia) { d.extraDmg += _mia.ed; d.extraHit += _mia.eh; d.magicDmg += _mia.md; d.meleeDmg += (_mia.mel || 0); } }   
    
    if (p.eq) { for (let _dk in p.eq) { let _de = p.eq[_dk]; if (!_de) continue; let _dd = DB.items[_de.id];
        if (_dd && _dd.drPerEr) d.dr += relicDrPerErBonus(d.er, _dd.drPerEr); } }
    
    d.mr += golemMarkMrPenalty(
        (p._golemMrDebuffUntil || 0) > state.ticks,
        !!(p.eq && p.eq.helm && (DB.items[p.eq.helm.id] || {}).golemMarkDebuff));
    
    if ((p._spellbladeUntil || 0) > state.ticks && p.eq && p.eq.wpn && (DB.items[p.eq.wpn.id] || {}).spellbladeBuff) {
        let _sbB = spellbladeMeleeBonus(p._spellbladeTier);
        d.meleeDmg += _sbB; d.meleeHit += _sbB;
    }
    
    
    p._antHelperDr = 0;
    if (!_recomputingAlly && p.antharasHelpers) {
        let _ah = p.antharasHelpers;
        if (_ah.precision) d.extraHit += antHelperPrecisionBonus(_ah.precision.lv);
        if (_ah.destroy) {
            d.meleeDmg  += antHelperDestroyBonus(_ah.destroy.meleeDmg);
            d.rangedDmg += antHelperDestroyBonus(_ah.destroy.rangedDmg);
            d.magicDmg  += antHelperDestroyBonus(_ah.destroy.magicDmg);
            d.extraMp   += antHelperDestroyBonus(_ah.destroy.sp);
        }
        if (_ah.resist) d.resEarth = (d.resEarth || 0) + antHelperEarthResistanceBonus(_ah.resist.resEarth);
        if (_ah.guard) p._antHelperDr = antHelperGuardReductionPercent(_ah.guard.mr);
    }
    
    if ((p._eyePetrifyUntil || 0) > state.ticks) { d.extraDmg += 5; d.extraHit += 5; d.er += 5; }

    
    
    let _rawIntSp = Math.max(0, getIntExtraMp(d.int));
    d.intSp = Math.min(33, _rawIntSp);
    d.itemSp = Math.max(0, (d.extraMp || 0) - _rawIntSp);
    if (p._setBeauty5 && p.eq && p.eq.wpn) {
        let _beautyWpn = DB.items[p.eq.wpn.id];
        if (_beautyWpn && !_beautyWpn.isBow && !_beautyWpn.ranged) spdMult *= (1 / 1.2);   
    }
    d.aspd = d.aspd * spdMult;   

    
    p._allLures = false;
    for (let _lk in p.eq) { let _li = p.eq[_lk]; if (_li) { let _ld = DB.items[_li.id]; if (_ld && _ld.allLures) { p._allLures = true; break; } } }

    
    {
        let _wbase = (Math.floor((3 * d.str + 2 * d.con) / 5) + 1) * 50;
        let _cap = 0, _cur = 0;
        for (let _k of WEIGHT_COUNT_SLOTS) {
            let _eq = window.AFK_RELIC_GM ? window.AFK_RELIC_GM.realEquipment(p) : p.eq; let _it = _eq && _eq[_k];   if (!_it) continue;
            let _ed = DB.items[_it.id]; if (!_ed) continue;
            _cur += window.AFK_RELIC_COMPANIONS?window.AFK_RELIC_COMPANIONS.itemWeight(_ed):(ITEM_WEIGHTS[_ed.n]||0);  
            if (_ed.weightCap) _cap += _ed.weightCap;
            if (_ed.slot === 'belt') _cap += Math.min(_it.en || 0, 5) * 20;   
        }
        if (window.AFK_RELIC_COMPANIONS) _cap=window.AFK_RELIC_COMPANIONS.equipmentCapacity(p,_cap);
        if (p.buffs && p.buffs.sk_load_up > 0) _cap += 50;     
        if (d._cardWeightBonus) _cap += d._cardWeightBonus;   
        if (d._equipWeightBonus) _cap += d._equipWeightBonus;   
        if (d._miscWeightBonus) _cap += d._miscWeightBonus;   
        if (_shN('\u72c2\u6012') >= 2) _cap += 500;   
        if (window.LineageGrowth) window.LineageGrowth.statBase(p);
        let _limit = window.LineageGrowth ? window.LineageGrowth.weight(p, _wbase + _cap) : _wbase + _cap;
        if(d.giranBookWeight)_limit=Math.floor(_limit*(100+d.giranBookWeight)/100);
        let _pct = _limit > 0 ? Math.floor(_cur / _limit * 100) : 999;
        let _tier = _pct <= 49 ? 0 : (_pct <= 81 ? 1 : (_pct <= 99 ? 2 : 3));
        d.weightPct = _pct; d.loadTier = _tier; d.equippedWeight = _cur; d.weightCapacity = _limit;  
        if (_tier === 2) d.aspd = d.aspd * 2;        
        else if (_tier === 3) d.aspd = d.aspd * 3;   
    }

    
    
    
    
    
    
    d.aspdOff = 0;
    if (p.eq && p.eq.offwpn && typeof atkSpdApm === 'function') {
        let _mApm = atkSpdApm(p), _oApm = atkSpdApm(p, p.eq.offwpn.id);
        if (_mApm > 0 && _oApm > 0) d.aspdOff = d.aspd * (_mApm / _oApm);
    }
    if (typeof window.__afkMaxAdd === 'function') { try { window.__afkMaxAdd(p); } catch (e) {} }    
    if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.stats(p,d);
    if (window.LineageGrowth) window.LineageGrowth.statFinal(p);
    
    _rawIntSp = Math.max(0, getIntExtraMp(d.int));
    d.intSp = Math.min(33, _rawIntSp);
    d.itemSp = Math.max(0, (d.extraMp || 0) - _rawIntSp);
    p.hp = Math.min(p.hp, p.mhp);  
    p.mp = Math.min(p.mp, p.mmp);
}

function calcStats() {   
    recomputeStats();
    applyElfBorder();
    updateUI();
    applyDollCursor();   
}

let _dollGlow = null, _dollGlowColorCache = {};
function _dollNameColor(cls) {   
    cls = cls || 'text-slate-200';
    if (_dollGlowColorCache[cls]) return _dollGlowColorCache[cls];
    let e = document.createElement('span'); e.className = cls; e.style.cssText = 'position:absolute;left:-9999px;top:-9999px;opacity:0;pointer-events:none;';
    document.body.appendChild(e); let c = getComputedStyle(e).color || 'rgb(226,232,240)'; document.body.removeChild(e);
    _dollGlowColorCache[cls] = c; return c;
}
function _ensureDollGlow() {   
    if (_dollGlow || typeof document === 'undefined' || !document.body) return _dollGlow;
    _dollGlow = document.createElement('div'); _dollGlow.id = 'doll-cursor-glow'; _dollGlow.classList.add('offscreen');   
    document.body.appendChild(_dollGlow);
    document.addEventListener('mousemove', function (ev) {
        if (!_dollGlow.classList.contains('active')) return;   
        _dollGlow.style.left = ev.clientX + 'px'; _dollGlow.style.top = ev.clientY + 'px';
        if (_dollGlow.classList.contains('offscreen')) _dollGlow.classList.remove('offscreen');
    }, { passive: true });
    document.addEventListener('mouseleave', function () { if (_dollGlow) _dollGlow.classList.add('offscreen'); }, { passive: true });   
    return _dollGlow;
}


const DOLL_CURSOR_ALIASES = Object.freeze({
  "\u9435\u9580\u516c\u6703 \u9b54\u6cd5\u5a03\u5a03\uff1a\u96ea\u602a": "\u9b54\u6cd5\u5a03\u5a03\uff1a\u96ea\u602a",
  "\u9b54\u6cd5\u5a03\u5a03\uff1a\u7a3b\u8349\u4eba(\u5546\u57ce)": "\u9b54\u6cd5\u5a03\u5a03\uff1a\u7a3b\u8349\u4eba",
  "\u9b54\u6cd5\u5a03\u5a03\uff1a\u96ea\u4eba(A)": "\u9b54\u6cd5\u5a03\u5a03\uff1a\u96ea\u4eba",
  "\u9b54\u6cd5\u5a03\u5a03\uff1a\u96ea\u4eba(B)": "\u9b54\u6cd5\u5a03\u5a03\uff1a\u96ea\u4eba",
  "\u9b54\u6cd5\u5a03\u5a03\uff1a\u96ea\u4eba(C)": "\u9b54\u6cd5\u5a03\u5a03\uff1a\u96ea\u4eba",
  "\u9b54\u6cd5\u5a03\u5a03\uff1a\u96ea\u4eba(\u5546\u57ce)": "\u9b54\u6cd5\u5a03\u5a03\uff1a\u96ea\u4eba",
  "\u7368\u773c\u5de8\u4eba\u9b54\u6cd5\u5a03\u5a03": "\u9b54\u6cd5\u5a03\u5a03\uff1a\u7368\u773c\u5de8\u4eba",
  "\u9b54\u6cd5\u5a03\u5a03\uff1a\u4e39\u72c4": null,
  "\u9b54\u6cd5\u5a03\u5a03\uff1a\u8cfd\u5229": null,
  "\u5c11\u5973 \u5e15\u6b50 \u9b54\u6cd5\u5a03\u5a03": null,
  "\u5c11\u5e74 \u5e15\u514b \u9b54\u6cd5\u5a03\u5a03": null,
  "\u9b54\u6cd5\u5e2b \u5e15\u6b50 \u9b54\u6cd5\u5a03\u5a03": null,
  "\u9a0e\u58eb \u5e15\u514b \u9b54\u6cd5\u5a03\u5a03": null,
  "\u9b54\u6cd5\u5a03\u5a03\uff1a\u52dd\u5229\u7684\u4e39\u72c4": null
});
function applyDollCursor() {
    if (typeof document === 'undefined' || !document.body) return;
    let e = player && player.eq && player.eq.doll;
    let ed = e ? DB.items[e.id] : null;
    let img = ed && (ed.dollImg || ed.n);
    if (Object.prototype.hasOwnProperty.call(DOLL_CURSOR_ALIASES, img)) img = DOLL_CURSOR_ALIASES[img];
    if (ed && img) {
        document.body.style.cursor = "url('assets/doll/" + img + ".png') 4 4, auto";
        document.body.classList.add('has-doll-cursor');     
        let glow = _ensureDollGlow();                        
        if (glow) { glow.style.color = _dollNameColor(ed.c); glow.classList.add('active'); }
    } else {
        document.body.style.cursor = '';   
        document.body.classList.remove('has-doll-cursor');  
        if (_dollGlow) _dollGlow.classList.remove('active');   
    }
}






const POLY_TIERS = [
    { min:0, max:9, color:"text-white", forms:[
        { n:"\u54e5\u5e03\u6797", lv:2, atk:23, wlk:19, cast:10, stun:5 },
        { n:"\u5996\u9b54", lv:2, atk:33, wlk:20, cast:15, stun:5 },
        { n:"\u5730\u9748", lv:3, atk:27, wlk:32, cast:11, stun:6 },
        { n:"\u5996\u9b54\u5f13\u7bad\u624b", lv:3, atk:47, wlk:20, cast:15, stun:6 },
        { n:"\u4f8f\u5112", lv:5, atk:37, wlk:15, cast:15, stun:5 },
        { n:"\u4eba\u5f62\u6bad\u5c4d", lv:6, atk:26, wlk:50, cast:17, stun:2 },
        { n:"\u5996\u9b54\u9b25\u58eb", lv:8, atk:23, wlk:16, cast:15, stun:4 },
        { n:"\u72fc\u4eba", lv:9, atk:21, wlk:16, cast:18, stun:5 },
    ]},
    { min:10, max:19, color:"text-white", forms:[
        { n:"\u9ab7\u9acf", lv:10, atk:23, wlk:16, cast:15, stun:4 },
        { n:"\u7518\u5730\u5996\u9b54", lv:10, atk:26, wlk:16, cast:11, stun:5 },
        { n:"\u9ab7\u9acf\u5f13\u7bad\u624b", lv:12, atk:28, wlk:18, cast:19, stun:5 },
        { n:"\u679c\u51cd\u602a", lv:12, atk:32, wlk:36, cast:13, stun:6 },
        { n:"\u9ab7\u9acf\u69cd\u5175", lv:13, atk:22, wlk:17, cast:18, stun:5 },
        { n:"\u9ab7\u9acf\u65a7\u624b", lv:13, atk:25, wlk:15, cast:18, stun:6 },
        { n:"\u7f85\u5b5a\u5996\u9b54", lv:13, atk:26, wlk:16, cast:11, stun:5 },
        { n:"\u77f3\u982d\u9ad8\u5d19", lv:13, atk:66, wlk:32, cast:28, stun:1 },
        { n:"\u5996\u9b54\u5de1\u5b88", lv:14, atk:24, wlk:16, cast:10, stun:6 },
        { n:"\u963f\u5410\u5df4\u5996\u9b54", lv:15, atk:26, wlk:16, cast:11, stun:5 },
        { n:"\u90fd\u9054\u746a\u62c9\u5996\u9b54", lv:15, atk:29, wlk:16, cast:12, stun:5 },
        { n:"\u53f2\u5df4\u6258", lv:16, atk:21, wlk:18, cast:15, stun:4 },
        { n:"\u98df\u5c4d\u9b3c", lv:16, atk:26, wlk:50, cast:17, stun:2 },
        { n:"\u9ed1\u9a0e\u58eb", lv:16, atk:28, wlk:12, cast:8, stun:5 },
        { n:"\u840a\u80af", lv:17, atk:22, wlk:16, cast:15, stun:5 },
        { n:"\u90a3\u9b6f\u52a0\u5996\u9b54", lv:17, atk:29, wlk:16, cast:12, stun:5 },
    ]},
    { min:20, max:29, color:"text-white", forms:[
        { n:"\u66b4\u8d70\u5154", lv:20, atk:26, wlk:20, cast:14, stun:6 },
        { n:"\u9577\u8001", lv:21, atk:45, wlk:20, cast:8, stun:7 },
        { n:"\u98df\u4eba\u5996\u7cbe", lv:22, atk:21, wlk:16, cast:17, stun:5 },
        { n:"\u6b50\u59c6\u6c11\u5175", lv:26, atk:38, wlk:32, cast:21, stun:6 },
        { n:"\u6b50\u5409", lv:28, atk:30, wlk:24, cast:15, stun:3 },
        { n:"\u591a\u7f85", lv:28, atk:30, wlk:24, cast:16, stun:3 },
        { n:"\u9ed1\u6697\u5996\u7cbe\u904b\u9001\u54e1", lv:28, atk:38, wlk:24, cast:21, stun:6 },
        { n:"\u7d19\u4eba", lv:28, atk:40, wlk:24, cast:22, stun:6 },
    ]},
    { min:30, max:39, color:"text-white", forms:[
        { n:"\u98df\u4eba\u5996\u7cbe\u738b", lv:30, atk:18, wlk:16, cast:13, stun:4 },
        { n:"\u9ed1\u6697\u7cbe\u9748", lv:30, atk:19, wlk:16, cast:10, stun:5 },
        { n:"\u5de8\u4eba", lv:30, atk:20, wlk:22, cast:11, stun:3 },
        { n:"\u683c\u5229\u82ac", lv:31, atk:24, wlk:14, cast:13, stun:7 },
        { n:"\u5361\u53f8\u7279\u738b", lv:33, atk:16, wlk:25, cast:8, stun:3 },
        { n:"\u9ed1\u6697\u5996\u7cbe\u523a\u5ba2", lv:33, atk:17, wlk:18, cast:9, stun:5 },
        { n:"\u96ea\u602a", lv:33, atk:24, wlk:19, cast:13, stun:3 },
        { n:"\u4e9e\u529b\u5b89", lv:34, atk:24, wlk:13, cast:15, stun:5 },
        { n:"\u5de8\u5927\u725b\u4eba", lv:35, atk:21, wlk:17, cast:12, stun:6 },
        { n:"\u963f\u9b6f\u5df4", lv:35, atk:24, wlk:16, cast:13, stun:4 },
        { n:"\u601d\u514b\u5df4", lv:37, atk:20, wlk:16, cast:10, stun:6 },
    ]},
    { min:40, max:49, color:"text-white", forms:[
        { n:"\u7368\u773c\u5de8\u4eba", lv:40, atk:22, wlk:20, cast:12, stun:4 },
        { n:"\u601d\u514b\u5df4\u5973\u7687", lv:41, atk:16, wlk:16, cast:9, stun:5 },
        { n:"\u897f\u746a", lv:42, atk:37, wlk:16, cast:20, stun:6 },
        { n:"\u5df4\u571f\u745f", lv:43, atk:37, wlk:16, cast:20, stun:6 },
        { n:"\u5c0f\u60e1\u9b54", lv:44, atk:18, wlk:18, cast:10, stun:4 },
        { n:"\u5361\u58eb\u67cf", lv:44, atk:37, wlk:16, cast:20, stun:6 },
        { n:"\u99ac\u5eab\u723e", lv:45, atk:22, wlk:16, cast:8, stun:6 },
        { n:"\u91cd\u88dd\u6b50\u59c6", lv:48, atk:45, wlk:40, cast:25, stun:6 },
    ]},
    { min:50, max:59, color:"text-yellow-200", forms:[
        { n:"\u5df4\u98a8\u7279", lv:50, atk:1440/85, atkApm:85, wlk:12, cast:10, stun:5 },
        { n:"\u8cfd\u5c3c\u65af", lv:50, atk:16, atkApm:90, wlk:18, cast:600/84, castApm:84, stun:6 },
        { n:"\u9ed1\u9577\u8005", lv:50, atk:18, atkApm:80, wlk:16, cast:8, stun:6 },
        { n:"\u514b\u7279", lv:51, atk:16, wlk:16, cast:9, stun:5 },
        { n:"\u6b7b\u4ea1\u9a0e\u58eb", lv:52, atk:15, wlk:16, cast:10, stun:5 },
        { n:"\u5df4\u5217\u65af", lv:53, atk:1440/88, atkApm:88, wlk:12, cast:10, stun:5 },
        { n:"\u827e\u8389\u7d72", lv:55, atk:16, wlk:16, cast:9, stun:5 },
        { n:"\u708e\u9b54", lv:56, atk:17, wlk:18, cast:9, stun:3 },
        { n:"\u5438\u8840\u9b3c", lv:56, atk:16, atkApm:90, wlk:24, cast:10, stun:6 },
        { n:"\u9ed1\u6697\u5de1\u5b88", lv:57, atk:19, wlk:16, cast:12, stun:5 },
        { n:"\u9ed1\u6697\u9a0e\u58eb", lv:58, atk:14, wlk:16, cast:15, stun:5 },
        { n:"\u9ed1\u6697\u6cd5\u5e2b", lv:58, atk:17, wlk:16, cast:9, stun:6 },
        { n:"\u9280\u5149\u5de1\u5b88", lv:59, atk:19, wlk:16, cast:11, stun:5 },
    ]},
    { min:60, max:69, color:"text-yellow-400", forms:[
        { n:"\u9280\u5149\u9a0e\u58eb", lv:60, atk:14, wlk:16, cast:15, stun:5 },
        { n:"\u9a0e\u58eb\u8303\u5fb7", lv:60, atk:16, wlk:16, cast:9, stun:5 },
        { n:"\u9280\u5149\u6cd5\u5e2b", lv:60, atk:17, wlk:16, cast:9, stun:6 },
        { n:"\u60e1\u9b54", lv:61, atk:18, wlk:16, cast:9, stun:4 },
        { n:"\u9ec3\u91d1\u5de1\u5b88", lv:61, apm:{ '\u5f13':80, '\u5341\u5b57\u5f13':80, '\u55ae\u624b\u528d':80 }, wlk:16, cast:11, stun:5 },   
        { n:"\u9ec3\u91d1\u9a0e\u58eb", lv:62, atk:14, wlk:16, cast:15, stun:4 },
        { n:"\u9ec3\u91d1\u6cd5\u5e2b", lv:62, atk:17, wlk:16, cast:9, stun:6 },
        { n:"\u767d\u91d1\u5de1\u5b88", lv:63, apm:{ '\u5f13':82, '\u5341\u5b57\u5f13':82, '\u55ae\u624b\u528d':82 }, wlk:16, cast:10, stun:5 },   
        { n:"\u767d\u91d1\u9a0e\u58eb", lv:64, atk:14, wlk:16, cast:15, stun:4 },
        { n:"\u767d\u91d1\u6cd5\u5e2b", lv:64, atk:17, wlk:16, cast:9, stun:5 },
    ]},
    { min:70, max:9999, color:"text-yellow-400", forms:[
        { n:"\u6b7b\u4ea1", lv:70, atk:18, wlk:24, cast:10, stun:7 },
        { n:"\u53cd\u738b\u80af\u6069", lv:75, atk:14.4, atkApm:100, wlk:18, cast:11, stun:6 },
        { n:"\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58eb", lv:80, apm:{ '\u55ae\u624b\u528d':120,'\u55ae\u624b\u920d\u5668':103,'\u96d9\u624b\u920d\u5668':103,'\u5f13':90,'\u5341\u5b57\u5f13':90,'\u55ae\u624b\u77db':111,'\u96d9\u624b\u77db':111,'\u9b54\u6756':120,'\u5315\u9996':131,'\u96d9\u624b\u528d':103,'\u96d9\u5200':120,'\u92fc\u722a':120,'\u5947\u53e4\u7378':120,'\u9396\u93c8\u528d':111,'\u96d9\u65a7':120 }, wlk:16, cast:7, stun:2 },   
        { n:"\u8389\u7d72\u5b89", lv:80, apm:{ '\u5f13':90, '\u5341\u5b57\u5f13':90, '\u55ae\u624b\u528d':90 }, wlk:16, cast:7, stun:2 },   
    ]},
];



const SHANNA_FORM = {
    n: "\u590f\u7d0d", lv: 52, shanna: true, controlOnly: true, keepClassAppearance: true,
    wlk: 16, castApm: 80, supportCastApm: 72, c: "text-yellow-400"
};



const TRUE_SHANNA_FORM = {
    n: "\u771f\u590f\u7d0d", lv: 85, trueShanna: true, controlOnly: true, classMorph: true,
    wlk: 16, castApm: 85, supportCastApm: 75, c: "text-yellow-400"
};
const CONTROL_ONLY_POLY_FORMS = [SHANNA_FORM, TRUE_SHANNA_FORM];
const SHANNA_APM_PROFILES = {
    full:   { '\u55ae\u624b\u528d':96, '\u55ae\u624b\u920d\u5668':84, '\u96d9\u624b\u920d\u5668':84, '\u5f13':75, '\u5341\u5b57\u5f13':75, '\u55ae\u624b\u77db':90, '\u96d9\u624b\u77db':90, '\u9b54\u6756':96, '\u5315\u9996':102, '\u96d9\u624b\u528d':84 },
    six:    { '\u55ae\u624b\u528d':96, '\u55ae\u624b\u920d\u5668':84, '\u96d9\u624b\u920d\u5668':84, '\u5f13':75, '\u5341\u5b57\u5f13':75, '\u55ae\u624b\u77db':90, '\u96d9\u624b\u77db':90, '\u9b54\u6756':96, '\u5315\u9996':102 },
    dark:   { '\u55ae\u624b\u528d':96, '\u55ae\u624b\u920d\u5668':84, '\u96d9\u624b\u920d\u5668':84, '\u5f13':75, '\u5341\u5b57\u5f13':75, '\u5315\u9996':102, '\u96d9\u5200':96, '\u92fc\u722a':96 },
    dragon: { '\u55ae\u624b\u528d':96, '\u55ae\u624b\u920d\u5668':84, '\u96d9\u624b\u920d\u5668':84, '\u55ae\u624b\u77db':90, '\u96d9\u624b\u77db':90, '\u96d9\u624b\u528d':84, '\u9396\u93c8\u528d':87 },
    illu:   { '\u55ae\u624b\u920d\u5668':84, '\u96d9\u624b\u920d\u5668':84, '\u5f13':75, '\u5341\u5b57\u5f13':75, '\u9b54\u6756':96, '\u5947\u53e4\u7378':96 },
    warrior:{ '\u55ae\u624b\u920d\u5668':84, '\u96d9\u624b\u920d\u5668':84, '\u55ae\u624b\u77db':90, '\u96d9\u624b\u77db':90, '\u96d9\u624b\u528d':84, '\u96d9\u65a7':96 }
};
const SHANNA_PROFILE_BY_AVATAR = {
    '\u738b\u5b50':'full', '\u516c\u4e3b':'full', '\u7537\u9a0e\u58eb':'full', '\u5973\u9a0e\u58eb':'full',
    '\u7537\u5996\u7cbe':'six', '\u5973\u5996\u7cbe':'six', '\u7537\u6cd5\u5e2b':'six', '\u5973\u6cd5\u5e2b':'six',
    '\u7537\u9ed1\u6697\u5996\u7cbe':'dark', '\u5973\u9ed1\u6697\u5996\u7cbe':'dark',
    '\u7537\u9f8d\u9a0e\u58eb':'dragon', '\u5973\u9f8d\u9a0e\u58eb':'dragon',
    '\u7537\u5e7b\u8853\u58eb':'illu', '\u5973\u5e7b\u8853\u58eb':'illu',
    '\u7537\u6230\u58eb':'warrior', '\u5973\u6230\u58eb':'warrior'
};
const SHANNA_DAGGER_LONG_HITSTUN = new Set(['\u738b\u5b50', '\u5973\u9a0e\u58eb', '\u5973\u5996\u7cbe', '\u7537\u6cd5\u5e2b', '\u7537\u9ed1\u6697\u5996\u7cbe', '\u5973\u9ed1\u6697\u5996\u7cbe']);
function shannaSpeedForActor(p) {
    let av = (p && p.avatar) || ATK_AV_BY_CLS[(p && p.cls) || ''] || '\u738b\u5b50';
    let profile = SHANNA_APM_PROFILES[SHANNA_PROFILE_BY_AVATAR[av]] || SHANNA_APM_PROFILES.full;
    let wid = p && p.eq && p.eq.wpn ? p.eq.wpn.id : null;
    let fam = wid && typeof atkSpdFamily === 'function' ? atkSpdFamily(wid) : null;
    if (p && p.eq && p.eq.offwpn) fam = '\u96d9\u65a7';
    let apm = fam ? profile[fam] : null;
    let hitstun = apm == null ? null : ((fam === '\u5315\u9996' && SHANNA_DAGGER_LONG_HITSTUN.has(av)) ? 4.2 : 3.3);
    return { avatar: av, family: fam, apm, hitstun };
}

const TRUE_SHANNA_APM = { '\u55ae\u624b\u528d':124, '\u55ae\u624b\u920d\u5668':107, '\u96d9\u624b\u920d\u5668':107, '\u5f13':93, '\u5341\u5b57\u5f13':93, '\u55ae\u624b\u77db':115, '\u96d9\u624b\u77db':115, '\u9b54\u6756':124, '\u5315\u9996':135, '\u96d9\u624b\u528d':107, '\u96d9\u5200':124, '\u92fc\u722a':124, '\u5947\u53e4\u7378':124, '\u9396\u93c8\u528d':111, '\u96d9\u65a7':124 };
function trueShannaSpeedForActor(p) {
    let av = (p && p.avatar) || ATK_AV_BY_CLS[(p && p.cls) || ''] || '\u738b\u5b50';
    let allow = SHANNA_APM_PROFILES[SHANNA_PROFILE_BY_AVATAR[av]] || SHANNA_APM_PROFILES.full;   
    let wid = p && p.eq && p.eq.wpn ? p.eq.wpn.id : null;
    let fam = wid && typeof atkSpdFamily === 'function' ? atkSpdFamily(wid) : null;
    if (p && p.eq && p.eq.offwpn) fam = '\u96d9\u65a7';
    let apm = (fam && allow[fam] != null) ? (TRUE_SHANNA_APM[fam] || null) : null;
    let hitstun = apm == null ? null : ((fam === '\u5315\u9996' && SHANNA_DAGGER_LONG_HITSTUN.has(av)) ? 2.6 : 2.1);   
    let wlk = (apm != null && fam === '\u55ae\u624b\u528d') ? 15 : 16;   
    return { avatar: av, family: fam, apm, hitstun, wlk };
}


const RANGED_POLY_FORMS = new Set([
    "\u5996\u9b54\u5f13\u7bad\u624b", "\u5996\u9b54\u5de1\u5b88", "\u9ab7\u9acf\u5f13\u7bad\u624b", "\u9ed1\u6697\u7cbe\u9748",
    "\u9ed1\u6697\u5de1\u5b88", "\u9280\u5149\u5de1\u5b88", "\u9ec3\u91d1\u5de1\u5b88", "\u767d\u91d1\u5de1\u5b88",
    "\u8389\u7d72\u5b89"   
]);
function hasRangedPolyWeapon() {
    let w = player.eq && player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    return !!(w && (w.ranged || w.isBow));
}
function polyFormMatchesEquippedWeapon(form) {
    if (form && (form.keepClassAppearance || form.classMorph)) return true;   

    return !!(form && RANGED_POLY_FORMS.has(form.n)) === hasRangedPolyWeapon();
}
function polyRandomCandidates() {
    let lv = player.lv || 1;
    
    let pool = [];
    for (const t of POLY_TIERS) for (const f of t.forms) {
        if (f.lv <= lv && polyFormMatchesEquippedWeapon(f)) pool.push(f);
    }
    if (pool.length) return pool;

    
    let matching = [];
    for (const t of POLY_TIERS) for (const f of t.forms) if (polyFormMatchesEquippedWeapon(f)) matching.push(f);
    let firstLv = Math.min(...matching.map(f => f.lv));
    return matching.filter(f => f.lv === firstLv);
}



function playerMoveDelayMultiplier() {
    let p = player || {};
    let buffs = p.buffs || {};
    let pfW = (p._setPoly && p._setPoly.wlk) ? p._setPoly.wlk
            : ((buffs.poly > 0 && p.poly && p.poly.wlk) ? p.poly.wlk : 16);
    let _pfT = p._setPoly || ((buffs.poly > 0 && p.poly) ? p.poly : null);   
    if (_pfT && _pfT.trueShanna && typeof trueShannaSpeedForActor === 'function') pfW = trueShannaSpeedForActor(p).wlk;
    let mult = pfW / 16;
    if (buffs.haste > 0 || p._equipHaste || p._wpnHaste) mult *= (1/1.33);   
    if (buffs.brave > 0) mult *= (1/1.33);                     
    let windDashOn = (buffs.sk_elf_winddash || 0) > 0;
    let dashSid = windDashOn ? 'sk_elf_winddash' : (((buffs.sk_holy_dash || 0) > 0) ? 'sk_holy_dash' : null);
    if (dashSid) mult *= 1 / ((DB.skills[dashSid] && DB.skills[dashSid].moveSpeedMult) || 1.33);   
    if (buffs.elfcookie > 0 && !windDashOn) mult *= (1/1.15);  
    if (buffs.sk_dark_walkhaste > 0) mult *= (1/1.15);         
    let equipPct = !p._allyName && !_recomputingAlly && p.d && p.d.moveSpeedPct ? Math.max(-95, p.d.moveSpeedPct) : 0;
    if (equipPct) mult *= 1 / (1 + equipPct / 100);            
    return Math.max(0.001, mult);
}
function playerEffectiveMoveSpeedPct() {
    return Math.round(100 / playerMoveDelayMultiplier());
}

function getPolyTier(lv) {
    for (const t of POLY_TIERS) if (lv >= t.min && lv <= t.max) return t;
    return POLY_TIERS[POLY_TIERS.length - 1];
}
function findPolyForm(name) {
    for (const t of POLY_TIERS) for (const f of t.forms) if (f.n === name) return { form: f, color: t.color };
    for (const f of CONTROL_ONLY_POLY_FORMS) if (f.n === name) return { form: f, color: f.c || "text-yellow-400" };
    return null;
}
function makePolyState(form, color) { return Object.assign({ c: color }, form); }


const SET_POLY_FORMS = {
    dk:      { n: "\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb", ed: 6, eh: 6,                     atk: 15, wlk: 16, cast: 10, stun: 5, c: "text-yellow-400" },   
    kurt:    { n: "\u771f\u2027\u514b\u7279",     ed: 4, eh: 8,                     atk: 16, wlk: 16, cast: 9,  stun: 5, c: "text-yellow-400" },   
    demon:   { n: "\u60e1\u9b54", ed: 4, eh: 4, mgd: 3, sp: 3, mpr: 3,     atk: 18, wlk: 16, cast: 9, stun: 4, c: "text-red-400" },      
    darkelf: { n: "\u9ad8\u7b49\u9ed1\u6697\u7cbe\u9748", rd: 5, rh: 5,                    atk: 19, wlk: 16, cast: 10, stun: 5, c: "text-violet-300" }     
};

const DANTES_POLY_FORM = { n: "\u771f\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af", lv: 99, apm: { '\u55ae\u624b\u528d':124,'\u55ae\u624b\u920d\u5668':103,'\u96d9\u624b\u920d\u5668':103,'\u5f13':90,'\u5341\u5b57\u5f13':90,'\u55ae\u624b\u77db':111,'\u96d9\u624b\u77db':111,'\u9b54\u6756':120,'\u5315\u9996':131,'\u96d9\u624b\u528d':103,'\u96d9\u5200':120,'\u92fc\u722a':120,'\u5947\u53e4\u7378':120,'\u9396\u93c8\u528d':111,'\u96d9\u65a7':120 }, wlk: 16, cast: 7, stun: 2, c: "text-yellow-300" };



function hasPolyRing() {
    
    let _leaf = false; try { for (let k in player.eq) { let e = player.eq[k]; if (e && equipmentBaseId(e) === 'relic_raccoon_leaf') { _leaf = true; break; } } } catch (e) {}
    return _leaf
        || [player.eq.ring1, player.eq.ring2, player.eq.ring3, player.eq.ring4].some(e => e && e.id === 'acc_117')
        || (player.inv && player.inv.some(i => i && i.id === 'acc_117' && (i.cnt || 0) > 0));
}


function hasTeleportRing() {
    return [player.eq.ring1, player.eq.ring2, player.eq.ring3, player.eq.ring4].some(e => e && e.id === 'acc_116')
        || (player.inv && player.inv.some(i => i && i.id === 'acc_116' && (i.cnt || 0) > 0));
}

function doTeleport(forceBoss, alreadyMoved = false) {
    if (typeof npcClanOnLeaveBattleArea === 'function') npcClanOnLeaveBattleArea();
    if (typeof giltasKeepOnLeave === 'function') giltasKeepOnLeave();   
    if (typeof playTeleportFx === 'function') { try { playTeleportFx(); } catch (e) {} }   
    saveSiegeBossHp();   
    mapState.mobs = [null, null, null, null, null];
    mapState.spawnAt = [null, null, null, null, null];
    if(forceBoss) mapState.forceBoss = true;
    mapState.suppressSiegeBoss = !forceBoss;   
    if(!alreadyMoved)window.GiranCombat?.field?.relocate();
    renderMobs();
}


const HIDDEN_AREA_PARENT = { zone_37: 'hidden_lab_nolife', zone_38: 'hidden_lab_darkmagic', zone_39: 'hidden_seal_spirit', zone_40: 'hidden_seal_monster', zone_41: 'hidden_seal_demon', zone_33: 'hidden_antqueen' };
const HIDDEN_AREA_NAMES = { hidden_lab_nolife: '\u7121\u751f\u7269\u7814\u7a76\u5ba4', hidden_lab_darkmagic: '\u9ed1\u9b54\u6cd5\u7814\u7a76\u5ba4', hidden_seal_spirit: '\u60e1\u9748\u5c01\u5370\u5ba4', hidden_seal_monster: '\u9b54\u7269\u5c01\u5370\u5ba4', hidden_seal_demon: '\u60e1\u9b54\u5c01\u5370\u5ba4', hidden_antqueen: '\u5de8\u87fb\u5973\u7687\u68f2\u606f\u5730' };
const HIDDEN_AREA_BG = { hidden_lab_nolife: '\u8c61\u7259\u58544\u6a13', hidden_lab_darkmagic: '\u8c61\u7259\u58545\u6a13', hidden_seal_spirit: '\u8c61\u7259\u58546\u6a13', hidden_seal_monster: '\u8c61\u7259\u58547\u6a13', hidden_seal_demon: '\u8c61\u7259\u58548\u6a13', hidden_antqueen: '\u879e\u87fb\u6d1e\u7a742\u6a13' };   
function isHiddenArea(m) { return !!(m && HIDDEN_AREA_NAMES[m]); }
function enterHiddenArea(hiddenId) {
    if (typeof playTeleportFx === 'function') { try { playTeleportFx(); } catch (e) {} }   
    let sel = document.getElementById('map-select');
    if (sel && !Array.from(sel.options).some(o => o.value === hiddenId)) {   
        let o = document.createElement('option'); o.value = hiddenId; o.textContent = HIDDEN_AREA_NAMES[hiddenId] || hiddenId; sel.appendChild(o);
    }
    if (sel) sel.value = hiddenId;
    changeMap(true);   
    logCombat(`<span class="font-bold" style="color:#e879f9;text-shadow:0 0 8px #c026d3;">\u7a7a\u9593\u7684\u88c2\u9699\u5728\u4f60\u773c\u524d\u5c55\u958b\uff0c\u4f60\u8e0f\u5165\u4e86 ${HIDDEN_AREA_NAMES[hiddenId] || '\u96b1\u85cf\u72e9\u7375\u5340\u57df'}\u3002</span>`, 'magic');
}

function playerTeleport(scrollOnly = false) {
    let _it = player.inv.find(i => i.id === 'scroll_teleport' && i.cnt > 0)
        || player.inv.find(i => DB.items[i.id]?.eff === 'teleport_scroll' && i.cnt > 0);
    if (_it) { state._manualTpUntil = (state.ticks || 0) + 50; useItem(_it.uid, false); return; }   
    if (scrollOnly) { logSys('\u80cc\u5305\u4e2d\u6c92\u6709\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\u3002'); return; }
    if (player.skills && player.skills.includes('sk_teleport')) {
        let _sk = DB.skills.sk_teleport;
        if (player.mp >= player.d.getMpCost(_sk.mp, _sk.tier)) { state._manualTpUntil = (state.ticks || 0) + 50; manualCast('sk_teleport'); return; }   
    }
    logSys('<span class="text-slate-400">\u4f60\u5c1a\u672a\u5b78\u6703\u50b3\u9001\u8853\uff0c\u4e5f\u6c92\u6709\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\u3002</span>');
}


function getPolyState(isDKSet=false, isKurtSet=false) {
    if (isDKSet)   { let r = findPolyForm("\u6b7b\u4ea1\u9a0e\u58eb"); return makePolyState(r.form, r.color); }
    if (isKurtSet) { let r = findPolyForm("\u514b\u7279");     return makePolyState(r.form, r.color); }
    let pool = polyRandomCandidates();
    let form = pool[Math.floor(Math.random() * pool.length)];
    let found = findPolyForm(form.n);
    return makePolyState(form, found ? found.color : getPolyTier(player.lv).color);
}


function getPolyStateByName(name) {
    let r = findPolyForm(name);
    if (!r) return getPolyState();
    return makePolyState(r.form, r.color);
}

function applyPolyForce(stateObj) {
    player.poly = stateObj;
    player.buffs.poly = 1800;
}



function polyFormDesc(f) {
    let p = [];
    const fmtSec = v => Math.max(0, Number(v) || 0).toFixed(2);
    const movePct = (f.wlk != null && f.wlk > 0) ? Math.round(100 * 16 / f.wlk) : null;
    if (f.atkApm != null) {
        p.push(`\u653b\u64ca\u9593\u9694 ${fmtSec(60 / Math.max(1, f.atkApm))}\u79d2`);
        if (f.castApm != null) p.push(`\u65bd\u6cd5\u901f\u5ea6 ${fmtSec(60 / Math.max(1, f.castApm))}\u79d2`);
        else if (f.cast != null) p.push(`\u65bd\u6cd5\u901f\u5ea6 ${fmtSec(f.cast / 10)}\u79d2`);
        if (f.stun != null) p.push(`\u53d7\u64ca\u786c\u76f4 ${fmtSec(f.stun / 10)}\u79d2`);
    } else if (f.shanna || f.trueShanna) {
        let s = f.trueShanna ? trueShannaSpeedForActor(player) : shannaSpeedForActor(player);   
        if (s.apm != null) p.push(`\u653b\u64ca\u9593\u9694 ${fmtSec(60 / Math.max(1, s.apm))}\u79d2`);
        p.push(`\u65bd\u6cd5\u901f\u5ea6 ${fmtSec(60 / Math.max(1, f.castApm))}\u79d2`);
        if (s.hitstun != null) p.push(`\u53d7\u64ca\u786c\u76f4 ${fmtSec(s.hitstun / 10)}\u79d2`);
        if (f.trueShanna && s.wlk) p.push(`\u79fb\u52d5\u901f\u5ea6 ${Math.round(100 * 16 / s.wlk)}%`);   
    } else if (f.apm != null) {   
        p.push(`\u653b\u64ca\u9593\u9694 ${fmtSec(60 / Math.max(1, f.apm['\u55ae\u624b\u528d'] || 60))}\u79d2`);
        if (f.cast != null) p.push(`\u65bd\u6cd5\u901f\u5ea6 ${fmtSec(f.cast / 10)}\u79d2`);
        if (f.stun != null) p.push(`\u53d7\u64ca\u786c\u76f4 ${fmtSec(f.stun / 10)}\u79d2`);
    } else if (f.atk != null) {   
        p.push(`\u653b\u64ca\u9593\u9694 ${fmtSec(Math.round(f.atk * 6000 / 1440) / 100)}\u79d2`);
        if (f.cast != null) p.push(`\u65bd\u6cd5\u901f\u5ea6 ${fmtSec(f.cast / 10)}\u79d2`);
        if (f.stun != null) p.push(`\u53d7\u64ca\u786c\u76f4 ${fmtSec(f.stun / 10)}\u79d2`);
    }
    if (movePct != null && !f.trueShanna) p.push(`\u79fb\u52d5\u901f\u5ea6 ${movePct}%`);   
    if (f.shanna) p.push('\u4fdd\u7559\u539f\u8077\u696d\u5916\u89c0');
    if (f.md)  p.push(`\u8fd1\u8ddd\u96e2\u50b7\u5bb3+${f.md}`);
    if (f.mh)  p.push(`\u8fd1\u8ddd\u96e2\u547d\u4e2d+${f.mh}`);
    if (f.rd)  p.push(`\u9060\u8ddd\u96e2\u50b7\u5bb3+${f.rd}`);
    if (f.rh)  p.push(`\u9060\u8ddd\u96e2\u547d\u4e2d+${f.rh}`);
    if (f.ed)  p.push(`\u984d\u5916\u50b7\u5bb3+${f.ed}`);
    if (f.eh)  p.push(`\u984d\u5916\u547d\u4e2d+${f.eh}`);
    if (f.mgd) p.push(`\u9b54\u6cd5\u50b7\u5bb3+${f.mgd}`);
    if (f.sp)  p.push(`\u984d\u5916\u9b54\u6cd5\u9ede\u6578+${f.sp}`);
    if (f.mpr) p.push(`MP\u6062\u5fa9+${f.mpr}`);
    if (f.ac)  p.push(`AC${f.ac}`);
    if (f.er)  p.push(`ER+${f.er}`);
    if (f.mr)  p.push(`MR+${f.mr}`);
    if (f.spd) p.push(`\u653b\u901f+${f.spd}%`);
    return p.join('\u30fb');
}


function openPolySelect(uid) {
    let modal = document.getElementById('poly-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'poly-modal';
        modal.className = 'hidden fixed inset-0 z-[60] flex items-center justify-center';
        modal.innerHTML =
            '<div class="absolute inset-0 bg-black/60" onclick="closePolyModal()"></div>' +
            '<div class="panel border-slate-500 p-5 relative w-[440px] max-h-[80vh] flex flex-col">' +
              '<div class="panel-header rounded-md mb-3">\u8b8a\u5f62\u63a7\u5236\u6212\u6307 \u2014 \u9078\u64c7\u8b8a\u8eab</div>' +
              '<div id="poly-modal-list" class="flex flex-col gap-2 overflow-y-auto pr-1"></div>' +
              '<button class="btn mt-4" onclick="closePolyModal()">\u53d6\u6d88</button>' +
            '</div>';
        document.body.appendChild(modal);
    }
    let listEl = modal.querySelector('#poly-modal-list');
    
    let avail = [];
    for (const t of POLY_TIERS) for (const f of t.forms) {
        if (player.lv >= f.lv && polyFormMatchesEquippedWeapon(f)) avail.push({ f, color: t.color });
    }
    if (hasPolyRing()) for (const f of CONTROL_ONLY_POLY_FORMS) {
        if (player.lv >= f.lv && polyFormMatchesEquippedWeapon(f)) avail.push({ f, color: f.c || "text-yellow-400" });
    }
    avail.sort((a, b) => (b.f.lv - a.f.lv) || ((a.f.atk || 0) - (b.f.atk || 0)) || a.f.n.localeCompare(b.f.n, 'zh-Hant'));
    listEl.innerHTML = avail.map(({ f, color }) =>
        '<button class="btn text-left !py-2 !px-3" onclick="confirmPolySelect(\'' + uid + '\',\'' + f.n + '\')">' +
            '<span class="' + color + ' font-bold"><span class="text-slate-400 text-xs mr-1">Lv' + f.lv + '</span>' + f.n + '</span>' +
            '<span class="text-slate-400 text-xs block mt-0.5">' + polyFormDesc(f) + '</span>' +
        '</button>'
    ).join('');
    modal.classList.remove('hidden');
}
function closePolyModal() {
    let m = document.getElementById('poly-modal');
    if (m) m.classList.add('hidden');
}

function confirmPolySelect(uid, name) {
    let item = player.inv.find(i => i.uid === uid);
    if (!item) { closePolyModal(); return; }
    let found = findPolyForm(name);
    if (!found || player.lv < found.form.lv || (found.form.controlOnly && !hasPolyRing()) || !polyFormMatchesEquippedWeapon(found.form)) {
        logSys(`<span class="text-red-300">\u76ee\u524d\u88dd\u5099\u7684\u6b66\u5668\u7121\u6cd5\u4f7f\u7528\u6b64\u8b8a\u8eab\u3002</span>`);
        closePolyModal();
        return;
    }
    let st = getPolyStateByName(name);
    player.poly = st;                             
    player.buffs.poly = DB.items[item.id].dur;
    logSys(`\u4f7f\u7528\u8b8a\u5f62\u5377\u8ef8\uff08\u6307\u5b9a\uff09\uff0c\u8b8a\u8eab\u70ba <span class="${st.c}">${st.n}</span>\u3002`);
    consume(item);
    calcStats();
    closePolyModal();
    if (document.getElementById('item-modal').classList.contains('hidden') === false) closeModal();
    updateUI();
}


const OSIRIS_BOX_BASIC = [
    ['wpn_thebes_2hsword', 0.25], ['wpn_thebes_dual', 0.25], ['wpn_thebes_bow', 0.25], ['wpn_thebes_wand', 0.25],
    ['scroll_weapon', 3], ['scroll_armor', 4],
    ['new_item_151', 15], ['new_item_154', 15], ['new_item_160', 15], ['new_item_157', 15],
    ['new_item_152', 8], ['new_item_155', 8], ['new_item_158', 8], ['new_item_161', 8]
];
const OSIRIS_BOX_HIGH = [
    ['wpn_thebes_2hsword', 0.75], ['wpn_thebes_dual', 0.75], ['wpn_thebes_bow', 0.75], ['wpn_thebes_wand', 0.75],
    ['scroll_weapon', 4], ['scroll_armor', 5],
    ['new_item_151', 14], ['new_item_154', 14], ['new_item_160', 14], ['new_item_157', 14],
    ['new_item_152', 8], ['new_item_155', 8], ['new_item_158', 8], ['new_item_161', 8]
];

const KUKULKAN_BOX_BASIC = [
    ['wpn_kukulkan_spear', 0.25], ['wpn_kukulkan_gauntlet', 0.25], ['shd_kukulkan', 0.25], ['hlm_kukulkan', 0.25],
    ['scroll_weapon', 3], ['scroll_armor', 4],
    ['new_item_151', 15], ['new_item_154', 15], ['new_item_160', 15], ['new_item_157', 15],
    ['new_item_152', 8], ['new_item_155', 8], ['new_item_158', 8], ['new_item_161', 8]
];
const KUKULKAN_BOX_HIGH = [
    ['wpn_kukulkan_spear', 0.75], ['wpn_kukulkan_gauntlet', 0.75], ['shd_kukulkan', 0.75], ['hlm_kukulkan', 0.75],
    ['scroll_weapon', 4], ['scroll_armor', 5],
    ['new_item_151', 14], ['new_item_154', 14], ['new_item_160', 14], ['new_item_157', 14],
    ['new_item_152', 8], ['new_item_155', 8], ['new_item_158', 8], ['new_item_161', 8]
];
const BOX_LOOT_BY_ID = { item_osiris_box_basic: OSIRIS_BOX_BASIC, item_osiris_box_high: OSIRIS_BOX_HIGH, item_kukulkan_box_basic: KUKULKAN_BOX_BASIC, item_kukulkan_box_high: KUKULKAN_BOX_HIGH };
function osirisBoxRoll(table) {
    let total = 0; for (let e of table) total += e[1];   
    let r = lootRng('osiris') * total, acc = 0;   
    for (let e of table) { acc += e[1]; if (r < acc) return e[0]; }
    return table[table.length - 1][0];
}
function playerCoreCount() { return player.inv.filter(i => i.id === 'mat_crack_core').reduce((s, i) => s + (i.cnt || 0), 0); }
function openOsirisBox(uid) {
    let item = player.inv.find(i => i.uid === uid);
    if (!item) return;
    let d = DB.items[item.id]; if (!d) return;
    let coreCnt = playerCoreCount();
    if (coreCnt < 1) { logSys('<span class="text-red-400">\u7f3a\u5c11 \u9f9c\u88c2\u4e4b\u6838\uff1a\u958b\u555f\u6b50\u897f\u91cc\u65af\u5bf6\u7bb1\u6bcf\u500b\u9700\u6d88\u8017 1 \u9846 \u9f9c\u88c2\u4e4b\u6838\uff08\u5e0c\u57f9\u5229\u4e9e\u30fb\u5df4\u7279\u723e\u53ef\u7528\u6642\u7a7a\u88c2\u75d5\u788e\u7247×100 \u88fd\u4f5c\uff09\u3002</span>'); return; }
    let maxN = Math.min(item.cnt || 1, coreCnt);
    let modal = document.getElementById('osiris-box-modal');
    if (!modal) { modal = document.createElement('div'); modal.id = 'osiris-box-modal'; modal.className = 'hidden fixed inset-0 z-[60] flex items-center justify-center'; document.body.appendChild(modal); }
    modal.innerHTML =
        '<div class="absolute inset-0 bg-black/60" onclick="closeOsirisBoxModal()"></div>' +
        '<div class="panel border-amber-500 p-5 relative w-[420px] flex flex-col">' +
          `<div class="panel-header rounded-md mb-3">${d.n} \u2014 \u9078\u64c7\u958b\u555f\u6578\u91cf</div>` +
          `<div class="text-sm text-slate-300 mb-3">\u6bcf\u958b\u555f 1 \u500b\u6d88\u8017 <span class="text-amber-300">1 \u9846 \u9f9c\u88c2\u4e4b\u6838</span>\u3002<br>\u6301\u6709\u5bf6\u7bb1 <span class="text-amber-300">${item.cnt || 1}</span> \u500b\u3001\u9f9c\u88c2\u4e4b\u6838 <span class="text-amber-300">${coreCnt}</span> \u9846\uff0c\u6700\u591a\u53ef\u958b\u555f <span class="text-amber-300">${maxN}</span> \u500b\u3002</div>` +
          `<input id="osiris-box-qty" type="number" min="1" max="${maxN}" value="${maxN}" class="w-full mb-3 px-2 py-1 rounded bg-slate-800 border border-slate-600 text-center text-lg">` +
          `<div class="flex gap-2"><button class="btn flex-1 bg-amber-800 hover:bg-amber-700 font-bold" onclick="confirmOsirisBox('${uid}')">\u958b\u555f</button><button class="btn flex-1" onclick="closeOsirisBoxModal()">\u53d6\u6d88</button></div>` +
        '</div>';
    modal.classList.remove('hidden');
    if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal();
}
function confirmOsirisBox(uid) {
    let inp = document.getElementById('osiris-box-qty');
    let n = Math.max(1, parseInt(inp && inp.value) || 1);
    doOpenOsirisBox(uid, n);
}
function closeOsirisBoxModal() { let m = document.getElementById('osiris-box-modal'); if (m) m.classList.add('hidden'); }
function doOpenOsirisBox(uid, n) {
    let item = player.inv.find(i => i.uid === uid);
    if (!item) { closeOsirisBoxModal(); return; }
    let d = DB.items[item.id];
    let table = BOX_LOOT_BY_ID[item.id] || ((d.boxTier === 'high') ? OSIRIS_BOX_HIGH : OSIRIS_BOX_BASIC);   
    n = Math.max(1, Math.floor(n));
    let opened = 0, gained = {};
    let _svTrad = _tradLootCtx; _tradLootCtx = true;   
    try {
        for (let k = 0; k < n; k++) {
            if ((item.cnt || 0) < 1) break;
            let core = player.inv.find(i => i.id === 'mat_crack_core' && (i.cnt || 0) > 0);
            if (!core) break;   
            core.cnt--; if (core.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== core.uid);
            item.cnt--;          
            let rw = osirisBoxRoll(table);
            gainItem(rw, 1);
            gained[rw] = (gained[rw] || 0) + 1;
            opened++;
        }
    } finally { _tradLootCtx = _svTrad; }   
    if ((item.cnt || 0) <= 0) player.inv = player.inv.filter(i => i.uid !== item.uid);
    if (opened > 0) {
        let parts = Object.keys(gained).map(id => `${DB.items[id] ? DB.items[id].n : id}×${gained[id]}`);
        logSys(`<span class="text-amber-300 font-bold">\u958b\u555f\u4e86 ${opened} \u500b ${d.n}\uff1a</span>${parts.join('\u3001')}`);
    } else {
        logSys('<span class="text-red-400">\u6c92\u6709\u8db3\u5920\u7684 \u9f9c\u88c2\u4e4b\u6838 \u6216\u5bf6\u7bb1\uff0c\u672a\u80fd\u958b\u555f\u3002</span>');
    }
    renderTabs(true); updateUI(); saveGame();
    closeOsirisBoxModal();
}







window.addEventListener('load', function () {
    setTimeout(function () {
        var inner = window.recomputeStats; if (typeof inner !== 'function' || inner.__hpKeep) return;
        var outer = function () {
            var p = (typeof player !== 'undefined') ? player : null, hp0 = p ? p.hp : 0, mp0 = p ? p.mp : 0;
            var r = inner.apply(this, arguments);
            try { if (p && p === player && !p.dead) { if (hp0 > p.hp) p.hp = Math.min(hp0, p.mhp); if (mp0 > p.mp) p.mp = Math.min(mp0, p.mmp); } } catch (e) {}
            return r;
        };
        outer.__hpKeep = true; window.recomputeStats = outer;
        try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
    }, 0);
});
