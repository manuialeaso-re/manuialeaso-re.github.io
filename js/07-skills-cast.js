function isMageSummonMastered(sm, owner) {
    return !!(sm && owner && (typeof _afkM === 'function' ? _afkM(owner, 'm_summon') : owner.mastery === 'm_summon') && (sm.skId === 'sk_zombie' || sm.skId === 'sk_summon'));
}
function summonAttackCount(sm, owner) {
    owner = owner || player;
    let cha = Math.min(60, (owner.d && owner.d.cha) || 0);
    if(sm.kind === 'melee') return 1 + Math.floor(cha / 20);
    
    return 1;
}


function _elfSpiritKingOverride(sm, owner) {
    if (!sm || (sm.skId !== 'sk_elf_summon' && sm.skId !== 'sk_elf_summon2') || typeof _spiritSpec !== 'function') return sm;
    const king = sm.skId === 'sk_elf_summon2' && owner && (typeof _afkM === 'function' ? _afkM(owner, 'e_spirit') : owner.mastery === 'e_spirit');
    const spec = _spiritSpec(sm.skId, sm.ele, king);
    sm.dmgDice = spec.dice; sm.elemScale = spec.scale; sm.dmgMult = spec.dmgMult;
    sm.mrPenBase = spec.mrPenBase; sm.hitLvOff = spec.hitLvOff; sm.interval = spec.aspd;
    if (king && typeof SPIRIT_ELE_ZH !== 'undefined' && sm.ele && SPIRIT_ELE_ZH[sm.ele]) sm.n = '夥伴：' + SPIRIT_ELE_ZH[sm.ele] + '之精靈王';
    sm._king = king;   
    sm.form = sm.n || sm.form;
    return sm;
}
function summonDamageMult(sm, owner, magicBased, teamMagicDmg) {
    let magicDmg = Math.min(12, Math.max(0, ((owner.d && owner.d.magicDmg) || 0) + (teamMagicDmg || 0)));
    let mult = (sm.dmgMult || 1) * (1 + magicDmg / (magicBased ? 40 : 80));
    if(isMageSummonMastered(sm, owner)) mult *= 1.20;
    if(owner && owner !== player && typeof royalAllyMult === 'function') mult *= royalAllyMult();   
    return mult;
}
function summonHitValue(sm, owner, target, gearHit) {
    let cha = (typeof window.__afkStatOf === 'function') ? window.__afkStatOf(owner, 'cha') : ((owner.d && owner.d.cha) || 0);    
    let growth = Math.floor((owner.lv || 1) * 0.75 + cha * 0.35);
    let masteryHit = isMageSummonMastered(sm, owner) ? 5 : 0;
    let raw = (owner.lv || 1) + (sm.hitLvOff || 0) + growth + masteryHit - target.lv + mobEffAC(target)
        + (gearHit || 0);   
    return Math.min(window.__afkHitHv || 20, stretchHitValue(raw));  
}

function summonAttack(sm, owner, selected) {
    owner = owner || player;   
    if(!sm) return;
    
    if(sm._v2form && typeof summonV2AttackOnce === 'function') {
        const d = _sumDeriveAny(sm, owner);
        const count = Math.max(1, sm._v2count || 1);
        for (let i = 0; i < count; i++) {
            const target = i === 0 && selected ? selected : _petPickTarget(sm);
            if (!target) break;
            summonV2AttackOnce(sm, d, target, owner);
        }
        return;
    }
    
    if((sm.skId === 'sk_elf_summon' || sm.skId === 'sk_elf_summon2') && typeof spiritAttackOnce === 'function') {
        let _st = selected || _petPickTarget(sm); if(!_st) return;
        sm.form = sm.form || sm.n || '屬性精靈';
        sm._king = sm.skId === 'sk_elf_summon2' && (typeof _afkM === 'function' ? _afkM(owner, 'e_spirit') : owner.mastery === 'e_spirit');
        spiritAttackOnce(sm, _st, owner);
        return;
    }
    const attacker = sm.uid ? sm : owner;
    const t = selected || (window.GiranCombat ? GiranCombat.target(attacker, getTarget(), 'basic') : getTarget());
    if (!t || (window.GiranCombat && !GiranCombat.permits(attacker,t,'basic'))) return;
    if (sm.uid) _petAnimAct(sm, 'attack', t.uid);
    let cha = (typeof window.__afkStatOf === 'function') ? window.__afkStatOf(owner, 'cha') : ((owner.d && owner.d.cha) || 0);    
    let _sgb = (typeof summonGearBonus === 'function') ? summonGearBonus(owner) : { dmg: 0, hit: 0 };   
    let _teamAtk = (typeof teamIlluAura === 'function') ? teamIlluAura(sm, true) : null;   
    let idx = mapState.mobs.findIndex(m => m && m.uid === t.uid);

    
    if(sm.skId === 'sk_charm') {
        let hv = Math.max(1, Math.min(20, owner.lv + sm.hitBonus + cha - t.lv + mobEffAC(t) + _sgb.hit + (_teamAtk ? _teamAtk.eh : 0)));   
        let r = roll(1, 20);
        if(!((r === 20) || (r !== 1 && hv >= r))) { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`${sm.n} 的攻擊未命中。`, 'miss'); return; }
        let dmg = Math.max(1, roll(sm.dmgDice[0], sm.dmgDice[1]) + cha + _sgb.dmg + (_teamAtk ? _teamAtk.ed + _teamAtk.mel : 0) - (t.dr || 0));
        dmg += traumaPhysicalBonus(t);
        markBossPhysicalHit(t);
        t.justHit = 'normal'; t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(owner,t,dmg,{kind:'melee'}):dmg));   mobWake(t);
        logCombat(`<span class="text-purple-300">${sm.n}</span> 攻擊 <span class="${getMobColor(t.lv)}">${t.n}</span>，造成 ${dmg} 點傷害。`, 'player');
        if(t.curHp <= 0 && idx !== -1) killMob(idx); else renderMobs();
        return;
    }

    
    
    let hits = summonAttackCount(sm, owner);
    for(let i = 0; i < hits; i++) {
        if(t.curHp <= 0) break;
        let hv = summonHitValue(sm, owner, t, _sgb.hit + (_teamAtk ? _teamAtk.eh : 0));
        let r = roll(1, 20);
        if(!((r === 20) || (r !== 1 && hv >= r))) { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`${sm.n} 的攻擊未命中。`, 'miss'); continue; }   
        let dmg;
        if(sm.kind === 'ranged') {
            let flat = Math.floor(cha * owner.lv / (sm.elemScale || 20));   
            let mrPen = (sm.mrPenBase || 0) + Math.floor(cha / 10);
            dmg = summonElementDamage(sm.dmgDice, sm.ele, t, flat + _sgb.dmg + (_teamAtk ? _teamAtk.royalEd || 0 : 0), summonDamageMult(sm, owner, true, summonMissingLich(owner)), mrPen);
            t.justHit = sm.ele !== 'none' ? sm.ele : 'magic';
        } else {
            let flatBase = cha / (sm.dmgDiv || 5);
            let flat = sm.dmgLvDiv ? Math.floor(flatBase * (1 + owner.lv / sm.dmgLvDiv)) : Math.floor(flatBase);   
            let hardSkin = Math.floor(mobHardSkin(t) * (1 - (sm.hardSkinPen || 0)));
            let raw = (roll(sm.dmgDice[0], sm.dmgDice[1]) + flat + _sgb.dmg + (_teamAtk ? _teamAtk.ed + _teamAtk.mel : 0)) * summonDamageMult(sm, owner, false, summonMissingLich(owner));
            dmg = Math.max(1, Math.floor(raw) - (t.dr || 0) - hardSkin);
            dmg += traumaPhysicalBonus(t);
            t.justHit = 'normal';
            markBossPhysicalHit(t);
        }
        t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(owner,t,dmg,{kind:sm.kind==='magic'?'magic':'melee'}):dmg)); mobWake(t);
        logCombat(`<span class="text-purple-300">${sm.n}</span> 攻擊 <span class="${getMobColor(t.lv)}">${t.n}</span>，造成 ${dmg} 點傷害。`, 'player');
    }
    if(t.curHp <= 0 && idx !== -1) killMob(idx);
    else renderMobs();
}
function summonTick(sm, clearFn, owner) {
    owner = owner || player;   
    if(!sm) return;
    if(state.ticks >= sm.endTick || (sm.skId && ((owner.buffs && owner.buffs[sm.skId]) || 0) <= 0)) {
        logCombat(`<span class="text-purple-300">${sm.n}</span> 消失了。`, 'magic');
        clearFn(); return;
    }
    sm.cd = Math.max(0, (sm.cd ?? sm.interval ?? 1) - 1);
    if (sm.cd === 0) {
        const needsContact = sm.uid && (window.GiranCombat?.inWorld() || window.GiranRoam?.manual());
        const target = needsContact ? _petPickTarget(sm) : null;
        if (!needsContact || target) {
            const speed = sm.uid && window.AFK_RELIC_COMPANIONS?.companionStats(owner,sm,{}).attackSpeedPct || 0;
            sm.cd = sm.interval / (1 + speed / 100);
            summonAttack(sm, owner, target);
        }
    }
    
    if(sm.proc) {
        let procCd = Math.max(1, Math.floor(sm.proc.cd * (isMageSummonMastered(sm, owner) ? 0.85 : 1)));
        if(sm.proc.cdCur > procCd) sm.proc.cdCur = procCd;   
        if(--sm.proc.cdCur <= 0) {
            sm.proc.cdCur = procCd;
            let t = getTarget();
            if(t && (!window.GiranCombat || GiranCombat.permits(sm.uid ? sm : owner,t,'magic')) && Math.random() < sm.proc.p) {
                let cha = (typeof window.__afkStatOf === 'function') ? window.__afkStatOf(owner, 'cha') : ((owner.d && owner.d.cha) || 0);    
                let procFlat = cha + Math.floor((owner.lv || 1) / 2);
                let pd;
                if(sm.proc.ele && sm.proc.ele !== 'none') {
                    let mrPen = (sm.mrPenBase || 0) + Math.floor(cha / 10);
                    pd = summonElementDamage(sm.proc.dmgDice, sm.proc.ele, t, procFlat, summonDamageMult(sm, owner, true, summonMissingLich(owner)), mrPen);
                } else {
                    let hardSkin = Math.floor(mobHardSkin(t) * (1 - (sm.hardSkinPen || 0)));
                    let raw = (roll(sm.proc.dmgDice[0], sm.proc.dmgDice[1]) + procFlat) * summonDamageMult(sm, owner, false, summonMissingLich(owner));
                    pd = Math.max(1, Math.floor(raw) - (t.dr || 0) - hardSkin);
                }
                t.curHp -= (pd=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(owner,t,pd,{kind:'magic'}):pd));   t.justHit = sm.proc.ele !== 'none' ? sm.proc.ele : 'magic';
                logCombat(`${sm.n} 發動 ${sm.proc.name}，額外造成 ${pd} 點傷害。`, 'magic');
                let idx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
                if(t.curHp <= 0 && idx !== -1) killMob(idx); else renderMobs();
            }
        }
    }
}



const _SUPPORT_SKILL_TYPES = ['buff','self_buff','self_haste','heal','self_heal','heal_allies','convert','pray','bless','call_ally','dispel'];
function isSupportSkill(sk){ return !!sk && _SUPPORT_SKILL_TYPES.indexOf(sk.type) >= 0; }
let _lastHealFxTarget = null;   
function cubeTick() {
    if (player.dead || !state.running || !player.skills) return;
    player._cubeCd = player._cubeCd || {};
    player.skills.forEach(sid => {
        let sk = DB.skills[sid];
        if (!sk || !sk.cube || (player.buffs[sid] || 0) <= 0) return;
        if ((player._cubeCd[sid] = (player._cubeCd[sid] || sk.cube.iv) - 1) > 0) return;
        player._cubeCd[sid] = sk.cube.iv;
        let c = sk.cube;
        if (c.kind === 'mp') { player.mp = Math.min(player.mmp, (player.mp || 0) + (c.val || 5)); return; }   
        if (c.kind === 'dmgmp') {   
            teamRecoverMp(c.val || 5);   
            let t = getTarget();
            if (t && t.curHp > 0 && !t._dead && (!window.GiranCombat || GiranCombat.onTerrain(player,t,'magic'))) {
                let d = Math.max(1, Math.floor(summonElementDamage(c.dice, c.ele || 'none', t, player.d.magicDmg || 0, magicDamageCoef(player.d, magicAttrDefense(t, c.ele || 'none'), sk.tier)) * illuLvMult(player) * wpnEnFinalMult(player.eq && player.eq.wpn)));   
                d = illusionMagicDmg(d, true);   
                t.curHp -= (d=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,d,{kind:'dot'}):d));   if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, t, d); t.justHit = (c.ele && c.ele !== 'none') ? c.ele : 'magic'; mobWake(t);
                logCombat(`<span class="font-bold" style="color:#fb923c;text-shadow:0 0 6px #ea580c;">【${sk.n}】</span>對 <span class="${getMobColor(t.lv)}">${t.n}</span> 造成 ${d} 點傷害。`, 'dot', 'player');   
                if (t.curHp <= 0) { let i = mapState.mobs.findIndex(x => x && x.uid === t.uid); if (i !== -1) killMob(i); }
                renderMobs();
            }
            return;
        }
        let live = (window.giranArea||((w,l)=>l))(player, mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead && (!window.GiranCombat || GiranCombat.onTerrain(player,m,'magic'))), 'magic');
        if (!live.length) return;
        if (c.kind === 'dmg') {
            let txt = [];
            live.forEach((m, i) => { let d = Math.max(1, Math.floor(summonElementDamage(c.dice, c.ele || 'none', m, player.d.magicDmg || 0, magicDamageCoef(player.d, magicAttrDefense(m, c.ele || 'none'), sk.tier)) * illuLvMult(player) * wpnEnFinalMult(player.eq && player.eq.wpn))); d = illusionMagicDmg(d, true, i === 0); m.curHp -= (d=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,m,d,{kind:'dot'}):d)); if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, m, d); m.justHit = (c.ele && c.ele !== 'none') ? c.ele : 'magic'; mobWake(m); txt.push(d); });   
            logCombat(`<span class="font-bold" style="color:#fb923c;text-shadow:0 0 6px #ea580c;">【${sk.n}】</span>對全體造成 ${txt.join('、')} 點傷害。`, 'dot', 'player');   
            live.forEach(m => { if (m.curHp <= 0) { let i = mapState.mobs.findIndex(x => x && x.uid === m.uid); if (i !== -1) killMob(i); } });
            renderMobs();
        } else if (c.kind === 'slow') {
            live.forEach(m => applyMobStatus(m, { kind: 'slow', pbase: 150, dur: 4 }, sk.n));
        } else if (c.kind === 'mrdown') {
            let t = getTarget(); if (t && t.curHp > 0) applyMobStatus(t, { kind: 'mrhalf', pbase: 200, dur: c.dur || 4 }, sk.n);   
        }
    });
}


function illuSummonTick(owner) {
    owner = owner || player;   
    if ((owner === player ? player.dead : owner._downed) || !state.running || !((typeof _afkM === 'function') ? _afkM(owner, 'i_illusion') : owner.mastery === 'i_illusion')) return;    
    const MAP = {
        sk_illu_ogre:  { iv: 20, dice: [3, 20], div: 10, kind: 'melee', hitOff: 10, n: '歐吉' },
        sk_illu_lich:  { iv: 30, dice: [3, 20], div: 10, kind: 'magic', n: '巫妖' },
        sk_illu_golem: { iv: 10, dice: [2, 20], div: 5,  kind: 'melee', hitOff: 20, n: '鑽石高崙', iceLance: true }
    };
    owner._illuCd = owner._illuCd || {};
    let d = owner.d || {};
    for (let sid in MAP) {
        
        
        let _active = (owner.buffs && (owner.buffs[sid] || 0) > 0);
        if (!_active) { owner._illuCd[sid] = 0; continue; }
        let c = MAP[sid];
        if ((owner._illuCd[sid] = (owner._illuCd[sid] || c.iv) - 1) > 0) continue;
        owner._illuCd[sid] = c.iv;
        let t = getTarget(); if (!t || t.curHp <= 0) continue;
        let baseRoll = roll(c.dice[0], c.dice[1]) + Math.floor((d.int || 0) / 5) * (1 + owner.lv / c.div) + Math.max(0, Number(d.extraMp) || 0);    
        let _illuTier = (DB.skills[sid] && DB.skills[sid].tier) || 0;
        let base = magicBaseDamage(baseRoll, d, 0, true) * magicDamageCoef(d, magicAttrDefense(t, c.ele || 'none'), _illuTier);   
        let dmg;
        if (c.kind === 'magic') {
            let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr; if (t.st && (t.st.confuse > 0 || t.st.panic > 0)) effMr -= 10;
            dmg = Math.max(1, Math.floor(base * mrMult(Math.max(0, effMr))));   
        } else {
            let hv = Math.max(1, Math.min(20, owner.lv + c.hitOff - t.lv + (d.int || 0) + mobEffAC(t)));
            let r = roll(1, 20);
            if (!(r === 20 || (r !== 1 && hv >= r))) { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`<span class="text-purple-300 font-bold">【幻覺：${c.n}】</span> 的攻擊未命中。`, 'miss', 'summon'); continue; }
            { let _ieMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr; if (t.st && (t.st.confuse > 0 || t.st.panic > 0)) _ieMr -= 10; dmg = Math.max(1, Math.floor(base * mrMult(Math.max(0, _ieMr)))); }    
            dmg += traumaPhysicalBonus(t);
        }
        dmg = Math.max(1, Math.floor(dmg * fragileMult(t) * illuLvMult(owner) * ((window.__afkArtTune && window.__afkArtTune.illuPhantom) || 1)));       
        t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(owner,t,dmg,{kind:c.kind==='magic'?'magic':'melee'}):dmg));   t.justHit = (c.kind === 'magic') ? 'magic' : 'none'; mobWake(t);
        logCombat(`<span class="text-purple-300 font-bold">【幻覺：${c.n}】</span>對 <span class="${getMobColor(t.lv)}">${t.n}</span> 造成 ${dmg} 點傷害。`, 'magic', 'summon');
        let idx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
        if (t.curHp <= 0) { if (idx !== -1) killMob(idx); continue; }
        if (c.iceLance && Math.random() < 0.10) { if (owner === player) { if (typeof witchIceLance === 'function') witchIceLance(); } else if (typeof allyWitchIceLance === 'function') { allyWitchIceLance(owner); } }   
        renderMobs();
    }
}

function manualCast(skId) {
    let sk = DB.skills[skId];
    if(!sk || !player.skills.includes(skId)) return;
    if(inAbsBarrier()) { logSys('絕對屏障期間與世界隔絕，無法行動。'); return; }   
    if(player.statuses && (player.statuses.silence > 0 || player.statuses.magicseal > 0)) { logSys('你被沉默／魔法封印，無法施放魔法。'); return; }   
    if(sk.reqJustice && typeof pvpIsJustice === 'function' && !pvpIsJustice()) { logSys(`<span class="text-sky-300">${sk.n} 需要正義性向（性向值 ≥ 1000）才能施放。</span>`); return; }   
    
    if(sk.mEff === 'teleport' && player.statuses &&
       (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        logSys('你目前無法行動（石化／麻痺／冰凍／暈眩），無法使用傳送術。');
        return;
    }
    let __granted = player.grantedSkills && player.grantedSkills.includes(skId);
    let needLv = skillReqLv(sk, skId);   
    if(!__granted && needLv === undefined) { logSys('你的職業無法使用此技能。'); return; }
    if(!__granted && player.lv < needLv) { logSys('等級不足，無法使用此技能。'); return; }
    if((player.manualCd[skId] || 0) > 0) { logSys('技能冷卻中。'); return; }
    let cost = sk.mp ? player.d.getMpCost(sk.mp, sk.tier) : 0;
    if (player._setIllusion3 && isSupportSkill(sk)) cost = Math.max(1, Math.ceil(cost / 2));   
    if (cost > 0 && player.cls === 'elf' && hasMastery('e_magic') && sk.ele && sk.ele !== 'none' && sk.ele === player.elfEle) cost = Math.max(1, Math.ceil(cost * 0.5));   
    if ((sk.n === '加速術' || sk.n === '強力加速術') && playerHasWindHelm()) cost = 0;   
    if (sk.n === '寒冰氣息' && player.eq && player.eq.wpn && DB.items[player.eq.wpn.id] && DB.items[player.eq.wpn.id].freeChill) cost = 0;   
    if(player.mp < cost) { logSys('MP 不足。'); return; }
    if(sk.hpCost && player.hp <= sk.hpCost) { logSys('HP 不足。'); return; }

    let _mpBeforeManual = player.mp;   
    let t = getTarget();
    if(sk.mEff === 'teleport') {
        if(KING_ROOMS[mapState.current]) { logSys('<span class="text-red-400">軍王之室的封印之力壓制了傳送術，無法生效。</span>'); return; }
        if(prideTeleportBlocked()) { logSys('<span class="text-red-400">' + (state.riftRun ? '時空裂痕中無法使用傳送術。' : (state.prideRanked ? '排名挑戰中無法使用傳送術。' : '在此樓層需持有對應的傲慢之塔支配符才能使用傳送術。')) + '</span>'); return; }
        if(state.oblivion) { logSys('<span class="text-red-400">遺忘之島的迷霧壓制了傳送術，無法生效。</span>'); return; }
        if(state.antharas) { logSys('<span class="text-red-400">侵蝕的龍氣壓制了傳送術，無法生效。</span>'); return; }   
        
        if(window.GiranBookmarks?.pending){
            if(!GiranBookmarks.activate())return;
        } else if (HIDDEN_AREA_PARENT[mapState.current]) {   
            enterHiddenArea(HIDDEN_AREA_PARENT[mapState.current]);
        } else {
            let forceBoss = hasTeleportRing();
            doTeleport(forceBoss);
            logCombat(`你使用了傳送術，當前的怪物消失了${forceBoss ? '；傳送控制戒指引動了強敵的氣息……' : ''}。`, 'magic');
        }
    } else if(sk.mEff === 'sense') {
        if(!t) { logSys('沒有目標可以偵測。'); return; }
        let weak = { fire:'water', water:'wind', wind:'earth', earth:'fire' }[t.e];
        let eName = { fire:'火', water:'水', wind:'風', earth:'地' }[weak];
        logCombat(eName ? `<span class="${getMobColor(t.lv)}">${t.n}</span> 弱點是 ${eName}屬性。`
                        : `<span class="${getMobColor(t.lv)}">${t.n}</span> 沒有明顯的屬性弱點。`, 'magic');
        if(typeof playSpellFx === 'function') { try { if(!window.__dimMapSpellFx?.(player,sk.n,t))playSpellFx(sk.n, t); } catch(e){} }   
    
    
    } else if(sk.mEff === 'charm') {
        if (player.d && player.d.charmOnHit) { logSys('裝備斯克巴女皇的魅惑之吻時，迷魅術會改為命中後自動施展。'); return; }
        if(!t) { logSys('沒有目標。'); return; }
        if(t.boss) { logSys('無法魅惑 BOSS。'); return; }
        player.mp -= cost; cost = 0;
        
        if(!t.noCharm && ((hasMastery('m_summon') && !t.boss && (t.lv || 1) < player.lv) || abnormalMagicHit(t, 12))) {   
            let idx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
            player.buffs['sk_charm'] = 3600;
            player.charmed = {
                skId:'sk_charm', n:'迷魅：' + t.n, dmgDice: t.dmg && t.dmg[1] ? t.dmg : [1,4],
                interval: Math.max(10, Math.floor((t.atkSpd || 2) * 10)), ele:'none', kind:'melee',
                hitBonus:(t.hit||0), proc:null, cd:10, endTick: state.ticks + 36000
            };
            logCombat(`<span class="${getMobColor(t.lv)}">${t.n}</span> 成為你的僕人。`, 'magic');
            if(typeof playSpellFx === 'function') { try { if(!window.__dimMapSpellFx?.(player,sk.n,t))playSpellFx(sk.n, t); } catch(e){} }   
            if(idx !== -1) { mapState.mobs[idx] = null; renderMobs(); }
        } else logCombat('迷魅術失敗了。', 'miss');
    } else if(sk.mEff === 'barrier') {
        
        player.buffs.sk_abs_barrier = sk.dur;
        logCombat(`<span class="font-bold" style="color:#7dd3fc;text-shadow:0 0 8px #38bdf8;">${sk.msg || '你感覺身體與這個世界隔絕了。'}</span>`, 'magic');
        if(typeof playSelfFx === 'function') { try { playSelfFx(sk.n); } catch(e){} }   
    }
    player.mp -= cost;
    if ((typeof _afkM === 'function' ? _afkM(player, 'i_mana') : player.mastery === 'i_mana') && player.mp < _mpBeforeManual) manaMasteryRefund(_mpBeforeManual - player.mp);   
    player.manualCd[skId] = (sk.mEff === 'barrier') ? (sk.dur * 10 + 120) : getAutoCastInterval(player, isSupportSkill(sk), player.manualCd[skId]);   
    window.__afkHotcast?.observed(skId);
    calcStats(); updateUI();
}

function rollDice(count, sides) { let s = 0; for(let i = 0; i < count; i++) s += roll(1, sides); return s; }

let _reqWpnWarnAt = -9999;   
let _costItemWarnAt = -9999;   
function relicCharmOnHit(t) {
    let p = player;
    if (!p || !p.d || !p.d.charmOnHit || p.charmed || !t || t.curHp <= 0 || t._dead || t.boss || t.noCharm) return false;
    if (!((hasMastery('m_summon') && (t.lv || 1) < p.lv) || abnormalMagicHit(t, 12))) return false;
    let idx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (idx === -1) return false;
    p.buffs = p.buffs || {};
    p.buffs.sk_charm = 3600;
    p.charmed = {
        skId:'sk_charm', n:'迷魅：' + t.n, dmgDice: t.dmg && t.dmg[1] ? t.dmg : [1,4],
        interval: Math.max(10, Math.floor((t.atkSpd || 2) * 10)), ele:'none', kind:'melee',
        hitBonus:(t.hit||0), proc:null, cd:10, endTick: state.ticks + 36000
    };
    logCombat(`<span class="font-bold" style="color:#f0abfc;text-shadow:0 0 6px #d946ef;">【魅惑術】</span><span class="${getMobColor(t.lv)}">${t.n}</span> 成為你的僕人。`, 'magic');
    if (typeof playSpellFx === 'function') { try { playSpellFx('迷魅術', t); } catch (e) {} }
    mapState.mobs[idx] = null;
    renderMobs();
    return true;
}
function relicFlywingDouble(t) {
    if (!t || t.curHp <= 0 || t._dead || (player.mp || 0) < 12) return false;
    player.mp -= 12;
    let prior = player._forceComboRate;
    player._forceComboRate = 100;
    let swings = 0;
    try {
        for (let i = 0; i < 2; i++) {
            if (!t || t._dead || t.curHp <= 0 || player.dead) break;
            playerAttack();
            swings++;
        }
    } finally {
        if (prior == null) delete player._forceComboRate; else player._forceComboRate = prior;
    }
    if (swings > 0) logCombat('<span class="font-bold" style="color:#c4b5fd;text-shadow:0 0 6px #8b5cf6;">【飛翼雙連】</span>殘翼交錯，連續斬出兩次一般攻擊！', 'player-special');
    player.cds.atkSk = getAutoCastInterval(player, false, player.cds.atkSk);
    calcStats(); updateUI();
    return swings > 0;
}
function castSkill(skId) {
    let r;
    if (!(player && (typeof _afkM === 'function' ? _afkM(player, 'i_mana') : player.mastery === 'i_mana'))) { r = castSkillInner(skId); }
    else {
        let _before = player.mp;
        r = castSkillInner(skId);
        if (player.mp < _before) manaMasteryRefund(_before - player.mp);
    }
    if (r) window.__afkHotcast?.observed(skId);
    if (r) { try { playSpellCast(DB.skills[skId] ? DB.skills[skId].n : null); } catch(e){} }   
    if (r && typeof playSelfFx === 'function' && DB.skills[skId] && isSupportSkill(DB.skills[skId])) {   
        try {
            let _sk = DB.skills[skId];
            let _anchor = (_sk.type === 'heal' && typeof _partyMemberRect === 'function') ? _partyMemberRect(_lastHealFxTarget || player) : null;   
            window.__dimMapNative?.(player,_sk.n,_sk.type==='heal'?(_lastHealFxTarget||player):player,_sk.type==='heal'?'heal':'support'); playSelfFx(_sk.n, _anchor);
        } catch(e){}
    }
    return r;
}

function royalMagicFreeCast() {
    let _sel = (typeof document !== 'undefined') ? document.getElementById('sel-atk-skill') : null;
    let _id = _sel ? _sel.value : '';
    if (!_id || !DB.skills[_id]) return;
    _royalFreeCast = true;
    
    
    
    
    
    
    let _cdSnap = (player.cds && player.cds.atkSk !== undefined) ? player.cds.atkSk : undefined;
    try { castSkill(_id); } finally {
        _royalFreeCast = false;
        if (_cdSnap !== undefined && player.cds) player.cds.atkSk = _cdSnap;
    }
}
let _silenceLogAt = 0;   
function _logSilenceOnce(msg){ let now = (typeof Date !== 'undefined') ? Date.now() : 0; if(now - _silenceLogAt < 1000) return; _silenceLogAt = now; logSys(msg); }

function _fireballMorphId(skId) {
    if (skId !== 'sk_fireball') return skId;
    let a = player.eq && player.eq.armor;
    if (a && DB.items[a.id] && DB.items[a.id].fireballBurst && player.skills && player.skills.includes('sk_fireball')) return 'sk_fireball_burst';
    return skId;
}
function applyMoveDashBuffMutex(owner, sid) {
    if (!owner || !owner.buffs || (sid !== 'sk_holy_dash' && sid !== 'sk_elf_winddash')) return;
    owner.buffs[sid === 'sk_holy_dash' ? 'sk_elf_winddash' : 'sk_holy_dash'] = 0;
}

function castSkillInner(skId) {
    const spatialSkill=DB.skills[skId];
    if(spatialSkill && !isSupportSkill(spatialSkill) && window.GiranCombat && !GiranCombat.permits(player,getTarget(),spatialSkill.dmgType==='physical'?'basic':'magic'))return false;
    let sk = DB.skills[skId];
    if(!sk) return false;
    if(inAbsBarrier()) return false;   
    if(skId === 'sk_sunlight' && KING_ROOMS[mapState.current]) { logSys('<span class="text-red-400">此區域中，日光術無法生效。</span>'); return false; }   
    if(skId === 'sk_magic_shield' && (player.magicShieldCd || 0) > 0) return false;   
    if(sk.reqJustice && typeof pvpIsJustice === 'function' && !pvpIsJustice()) {   
        _logSilenceOnce(`<span class="text-sky-300">${sk.n} 需要正義性向才能施放。</span>`);
        return false;
    }

    if(player.statuses.silence > 0 && !window.LineageSherine?.ignoreSilence(player)) {   
        _logSilenceOnce(`沉默狀態中，無法施展魔法。`);   
        return false;
    }
    if(player.statuses.magicseal > 0) {   
        _logSilenceOnce(`魔法封印狀態中，無法施展技能。`);   
        return false;
    }
    
    let __granted = player.grantedSkills && player.grantedSkills.includes(skId);
    let needLv = skillReqLv(sk, skId);   
    if(!__granted && (needLv === undefined || player.lv < needLv)) return false;
    if(!__granted && sk.reqEle && player.elfEle !== sk.reqEle) return false;      
    if(!__granted && sk.reqEleAny && !player.elfEle) return false;                 

    
    
    
    
    {
        let _morph = _fireballMorphId(skId);
        if (_morph !== skId) { skId = _morph; sk = DB.skills[skId]; }
    }

    
    if (sk.darkCrit) {
        let _t = getTarget(); if (!_t || _t.curHp <= 0) return false;
        if (player.cds.atkSk > 0) return false;   
        let _darkCritWpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
        if (_darkCritWpn && _darkCritWpn.darkCritMorph === 'flywing_double') return relicFlywingDouble(_t);
        if ((player.mp || 0) <= 0) return false;   
        if (player.hp <= player.mhp * 0.5) return false;   
        let mult = (player.mmp > 0 ? player.mp / player.mmp : 0) * 10;   
        player.hp = Math.max(1, Math.floor(player.hp - player.mhp * 0.5));
        player.mp = 0;
        let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
        let dice = wpn ? (_t.s === 'L' ? wpn.dmgL : wpn.dmgS) : 2;
        let base = getPhysicalDmg(dice, _t, wpn, null, true, false, false, true);    
        let raw = (base.dmg || 1) + mobHardSkin(_t);                     
        let dmg = Math.max(1, Math.floor(raw * mult));   
        if (_t.race === '血盟') dmg *= 2;                                 
        if (window.AFK_RELIC_RUNTIME) dmg=window.AFK_RELIC_RUNTIME.spellDamage(player,_t,dmg,sk,{skillId:skId}); _t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,_t,dmg,{nativeRefund:'full',kind:window.AFK_CARD_COMBAT.physicalKind(player)}):dmg));     _t.justHit = getWpnEle(player.eq.wpn, wpn); if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, _t, dmg); mobWake(_t);
        if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(_t, dmg, (wpn && (wpn.isBow || wpn.ranged)) ? 'ranged' : 'melee', null);   
        if (player.dead) return true;   
        logCombat(`<span class="font-bold" style="color:#f0abfc;text-shadow:0 0 8px #d946ef;">【會心一擊】</span>對 <span class="${getMobColor(_t.lv)}">${_t.n}</span> 造成 ${dmg} 點致命傷害！`, 'player-crit');
        let _i = mapState.mobs.findIndex(m => m && m.uid === _t.uid);
        if (_t.curHp <= 0) { if (_i !== -1) killMob(_i); } else renderMobs();
        player.cds.atkSk = getAutoCastInterval(player, false, player.cds.atkSk);   
        calcStats(); updateUI(); return true;
    }

    let cost = sk.mp ? player.d.getMpCost(sk.mp, sk.tier) : 0;
    if (player._setIllusion3 && isSupportSkill(sk)) cost = Math.max(1, Math.ceil(cost / 2));   
    if (cost > 0 && player.cls === 'elf' && hasMastery('e_magic') && sk.ele && sk.ele !== 'none' && sk.ele === player.elfEle) cost = Math.max(1, Math.ceil(cost * 0.5));   
    if ((sk.n === '加速術' || sk.n === '強力加速術') && playerHasWindHelm()) cost = 0;   
    if (sk.n === '寒冰氣息' && player.eq && player.eq.wpn && DB.items[player.eq.wpn.id] && DB.items[player.eq.wpn.id].freeChill) cost = 0;   
    if (_echoFree) cost = 0;   
    if (_royalFreeCast) cost = 0;   
    if (sk.throwAxe && hasMastery('k_dualaxe')) cost = 0;   
    if (sk.callAllies && hasMastery('k_royal_pledge')) cost = Math.ceil(cost / 2);   
    if (_autoCastNow && sk.dmgType === 'magic' && cost > 0) { let _mm = _equipWpnField('autoCastMpMult'); if (_mm) cost = Math.round(cost * _mm); }   
    if (window.AFK_RELIC_RUNTIME) cost=window.AFK_RELIC_RUNTIME.castCost(player,sk,skId,cost);
    if(player.mp < cost) return false;  
    if (window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.action() && window.AFK_RELIC_RUNTIME.action().costContext) { let cc=window.AFK_RELIC_RUNTIME.action().costContext; if (cc.hpCost && player.hp<=cc.hpCost+(sk.hpCost||0)) return false; }
    if(sk.hpCost && player.hp <= sk.hpCost + 5)   return false;  
    if(sk.hpCost && sk.type !== 'convert') { let _hpSkEl = document.getElementById('set-hp-skill'); let _hpSkThr = _hpSkEl ? (parseFloat(_hpSkEl.value) || 0) : 0; if(_hpSkThr > 0 && (player.mhp || 0) > 0 && (player.hp / player.mhp * 100) < _hpSkThr) return false; }   
    if(sk.hpCost && sk.mp && sk.type !== 'convert') { let _mpSkEl = document.getElementById('set-mp-atk'); let _mpSkThr = _mpSkEl ? (parseFloat(_mpSkEl.value) || 0) : 0; if(_mpSkThr > 0 && (player.mmp || 0) > 0 && (player.mp / player.mmp * 100) < _mpSkThr) return false; }   
    if(sk.costItem) {   
        let _ciQ = sk.costItem.qty || 1;
        if(typeof invCountId !== 'function' || invCountId(sk.costItem.id) < _ciQ) {
            if(state.ticks - _costItemWarnAt > 600) { _costItemWarnAt = state.ticks; logSys(`${(DB.items[sk.costItem.id] || {}).n || '施法材料'}不足，無法施放 ${sk.n}。`); }
            return false;
        }
    }

    if(sk.type === 'convert') {
        if((player.cds.convertSk || 0) > 0) return false;   
        
        
        if(sk.drain) {
            let _t = getTarget();
            if(!_t || _t.curHp <= 0) return false;   
            if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;  
            player.hp = Math.max(1, player.hp - (sk.hpCost || 0));
            if(abnormalMagicHit(_t)) {
                let gain = roll(1, Math.max(1, Math.floor((_t.lv || 1) / 2)));   
                player.mp = Math.min(player.mmp, player.mp + gain);
                logCombat(`施放 ${sk.n}，從 <span class="${getMobColor(_t.lv)}">${_t.n}</span> 吸取了 ${gain} 點魔力。`, 'heal');
            } else {
                logCombat(`${sk.n} 未能命中 <span class="${getMobColor(_t.lv)}">${_t.n}</span>。`, 'miss');
            }
            player.cds.convertSk = getAutoCastInterval(player, true, player.cds.convertSk);
            calcStats(); updateUI(); return true;
        }
        
        if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;  
        player.hp = Math.max(1, player.hp - (sk.hpCost || 0));
        player.mp = Math.min(player.mmp, player.mp + sk.mpGain);
        player.cds.convertSk = getAutoCastInterval(player, true, player.cds.convertSk);
        logCombat(`施放 ${sk.n}，消耗 ${sk.hpCost} HP，恢復了 ${sk.mpGain} 點 MP。`, 'heal');
        calcStats(); updateUI(); return true;
    }

    
    
    if(sk.type === 'heal' && !sk.hot && !sk.valDice) {
        if((player.cds.purifySk || 0) > 0) return false;
        
        let _dk = (skId === 'sk_antidote') ? ['poison']
            : (skId === 'sk_holy_light') ? ['stone', 'paralyze']
            : (skId === 'sk_cancel') ? ['freeze', 'stone', 'poison', 'paralyze', 'burn', 'scald', 'weaken', 'disease', 'blind', 'potionFrost', 'foulWater'] : null;   
        if(!_dk) { if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;   player.cds.purifySk = getAutoCastInterval(player, true, player.cds.purifySk); logCombat(`施放 ${sk.n}。${sk.msg || ''}`, 'heal'); return true; }   
        if(dispelCasterBlocked(player.statuses)) return false;   
        let _tgt = teamCleanseOne(_dk);
        if (_tgt) _lastHealFxTarget = _tgt;   
        if(!_tgt) return false;           
        if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;  
        player.cds.purifySk = getAutoCastInterval(player, true, player.cds.purifySk);
        logCombat(`施放 ${sk.n}，解除了 ${_dispelTargetName(_tgt)} 的負面狀態。${sk.msg || ''}`, 'heal');
        return true;
    }

    let _healOwnCd = (player.cds.healSkillCds && player.cds.healSkillCds[skId]) || 0;
    if(sk.type === 'heal' && player.cds.healSk <= 0 && _healOwnCd <= 0) {
        
        if(sk.hot) {
            if(player.hots && player.hots[skId] && player.hots[skId].ticksLeft > 0) return false;  
            if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;  
            applyTeamHot(skId, sk, player.d, player);   
            player.cds.healSk = getAutoCastInterval(player, true, player.cds.healSk);  
            logCombat(`施放 ${sk.n}，全隊開始持續回復 HP。`, 'heal');
            return true;
        }
        
        
        let _cands = (typeof healBeneficiaries === 'function') ? healBeneficiaries() : [player];
        if (!_cands.length) return false;
        let _hTgt = player, _hPct = Infinity;
        _cands.forEach(c => { let _mx = (typeof _supMhp === 'function') ? _supMhp(c) : (c.mhp || 1); if (_mx > 0) { let _p2 = ((typeof _supHp === 'function') ? _supHp(c) : (c === player ? player.hp : c.curHp) || 0) / _mx; if (_p2 < _hPct) { _hPct = _p2; _hTgt = c; } } });
        if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;  
        _lastHealFxTarget = _hTgt;   
        player.cds.healSk = getAutoCastInterval(player, true, player.cds.healSk);
        if (sk.healCooldownTicks) { if (!player.cds.healSkillCds) player.cds.healSkillCds = {}; player.cds.healSkillCds[skId] = sk.healCooldownTicks; }
        if (sk.groupHeal) {
            let _total = 0, _hit = 0;
            _cands.forEach(c => {
                let _before = (typeof _supHp === 'function') ? _supHp(c) : (c === player ? player.hp : (c.curHp != null ? c.curHp : c.hp));
                let _heal = rollHealingSpell(sk, player.d, player, c);
                if (!sk.ignoreWaterVital) _heal = waterVitalHeal(_heal, c);
                if (typeof _supHeal === 'function') _supHeal(c, _heal); else if (c === player) player.hp = Math.min(player.mhp, player.hp + _heal); else if (c.curHp != null) c.curHp = Math.min(c.mhp, (c.curHp || 0) + _heal); else c.hp = Math.min(c.mhp, (c.hp || 0) + _heal);
                let _after = (typeof _supHp === 'function') ? _supHp(c) : (c === player ? player.hp : (c.curHp != null ? c.curHp : c.hp));
                _total += Math.max(0, _after - _before); _hit++;
            });
            if (typeof threatHeal === 'function') threatHeal(player, _total);   
            logCombat(`施放 ${sk.n}，立即治癒全隊 ${_hit} 名成員，共恢復 ${_total} 點 HP。${sk.msg || ''}`, 'heal');
        } else {
            let heal = rollHealingSpell(sk, player.d, player, _hTgt);
            if (!sk.ignoreWaterVital) heal = waterVitalHeal(heal, _hTgt);   
            let _before = (typeof _supHp === 'function') ? _supHp(_hTgt) : (_hTgt === player ? player.hp : (_hTgt.curHp != null ? _hTgt.curHp : _hTgt.hp));
            if (typeof _supHeal === 'function') _supHeal(_hTgt, heal); else if (_hTgt === player) player.hp = Math.min(player.mhp, player.hp + heal); else if (_hTgt.curHp != null) _hTgt.curHp = Math.min(_hTgt.mhp, (_hTgt.curHp || 0) + heal); else _hTgt.hp = Math.min(_hTgt.mhp, (_hTgt.hp || 0) + heal);
            let _after = (typeof _supHp === 'function') ? _supHp(_hTgt) : (_hTgt === player ? player.hp : (_hTgt.curHp != null ? _hTgt.curHp : _hTgt.hp));
            let _actual = Math.max(0, _after - _before);
            if (typeof threatHeal === 'function') threatHeal(player, _actual);   
            logCombat(`施放 ${sk.n}，恢復了${_hTgt === player ? '' : (' ' + ((typeof _supName === 'function') ? _supName(_hTgt) : ('協力·' + _hTgt._allyName)))} ${_actual} 點 HP。${sk.msg || ''}`, 'heal');
        }
        return true;
    }
    
    if(sk.type === 'atk' && (player.cds.atkSk <= 0 || _echoFree || _royalFreeCast)) {   
        
        if (sk.slaughter) {
            let t = getTarget(); if (!t || t.curHp <= 0) return false;
            let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
            if (!wpn || wpn.isBow || wpn.ranged) return false;   
            if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;   player.cds.atkSk = getAutoCastInterval(player, false, player.cds.atkSk);
            if (sk.hpCost) player.hp = Math.max(1, player.hp - effHpCost(sk));
            let layers = t.weakExpose || 0, bonus = layers > 0 ? 10 * layers : 0;
            let consume = layers > 0 && !hasMastery('k_weakness') && !(window.AFK_RELIC_WEAPON_BRIDGE && window.AFK_RELIC_WEAPON_BRIDGE.keepExpose(wpn));     
            let _slRand = !!wpn.slaughterRandom;   
            let times = wpn.slaughterHits || sk.hits || 3, total = 0, log = [], applied = false;
            let _slHitSet = [];   
            for (let h = 0; h < times; h++) {
                let ht = t;
                if (_slRand) { let _alive = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead && (!window.GiranCombat || GiranCombat.onTerrain(player,m,sk.dmgType==='physical'?'basic':'magic'))); if (!_alive.length) break; ht = _alive[Math.floor(Math.random() * _alive.length)]; }
                if (ht.curHp <= 0) { if (_slRand) continue; break; }
                let _hl = _slRand ? (ht.weakExpose || 0) : layers, _hb = _hl > 0 ? 10 * _hl : 0;
                let dice = ht.s === 'L' ? wpn.dmgL : wpn.dmgS;
                let res = getPhysicalDmg(dice, ht, wpn, null);
                if (!res.hit) { if (typeof vfxMiss === 'function') vfxMiss(ht); log.push('Miss'); continue; }
                let dmg = res.dmg;
                if (_hb > 0) { dmg += _hb; applied = true; if (_slRand && !_slHitSet.includes(ht)) _slHitSet.push(ht); }   
                dmg = Math.floor(dmg * weakExposeDmgMult(ht));   
                if (sk.hpCost && player._setDragonblood5) dmg = Math.max(1, Math.floor(dmg * 1.2));   
                if (window.AFK_RELIC_RUNTIME) dmg=window.AFK_RELIC_RUNTIME.spellDamage(player,ht,dmg,sk,{skillId:skId}); ht.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,ht,dmg,{nativeRefund:'full',kind:window.AFK_CARD_COMBAT.physicalKind(player)}):dmg)); ht.justHit = getWpnEle(player.eq.wpn, wpn); if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, ht, dmg); total += dmg; mobWake(ht);
                if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(ht, dmg, 'melee', null);   
                if (player.dead) { if (consume && applied) t.weakExpose = 0; if (_slRand) _slHitSet.forEach(m => { if (!hasMastery('k_weakness') && !(window.AFK_RELIC_WEAPON_BRIDGE && window.AFK_RELIC_WEAPON_BRIDGE.keepExpose(wpn))) {if(m.weakExpose>=3)window.LineageSherine?.signal(player,'resource',m);m.weakExpose = 0;}   }); return true; }   
                log.push(dmg + (res.heavy ? '(重)' : '') + (_slRand ? `→${ht.n}` : ''));
                if (ht.curHp > 0) wearHardSkin(ht, player.eq.wpn ? player.eq.wpn.id : null, res.heavy, false, true, player.classicMode);
                if (_slRand && ht.curHp <= 0) { let _ki = mapState.mobs.findIndex(x => x && x.uid === ht.uid); if (_ki !== -1) killMob(_ki); }   
            }
            if (consume && applied && !_slRand){if(t.weakExpose>=3)window.LineageSherine?.signal(player,'resource',t);t.weakExpose = 0;}
            if (_slRand) _slHitSet.forEach(m => { if (!hasMastery('k_weakness') && !(window.AFK_RELIC_WEAPON_BRIDGE && window.AFK_RELIC_WEAPON_BRIDGE.keepExpose(wpn))) {if(m.weakExpose>=3)window.LineageSherine?.signal(player,'resource',m);m.weakExpose = 0;}   });   
            if (total > 0) { logCombat(`施放 <span style="font-weight:700;color:#7dd3fc">${sk.n}</span>，${_slRand ? `亂舞斬擊造成 [${log.join(', ')}] 共 ${total} 點傷害` : `連續斬擊 <span class="${getMobColor(t.lv)}">${t.n}</span> 造成 [${log.join(', ')}] 共 ${total} 點傷害${bonus > 0 ? `（弱點曝光 每擊+${bonus}）` : ''}`}。`, 'skill'); if (!_slRand && t.curHp <= 0) killMob(mapState.targetIdx); else renderMobs(); }
            else logCombat(`施放 ${sk.n} 未命中。`, 'miss');
            return true;
        }
        
        if (sk.roarFixed) {
            let targets = (window.giranArea||((w,l)=>l))(player, mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead && (!window.GiranCombat || GiranCombat.onTerrain(player,m,sk.dmgType==='physical'?'basic':'magic'))), sk.dmgType==='physical'?'basic':'magic');
            if (!targets.length) return false;
            if (player.mp < cost) return false;
            if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;   player.cds.atkSk = getAutoCastInterval(player, false, player.cds.atkSk);
            if (sk.hpCost) player.hp = Math.max(1, player.hp - effHpCost(sk));
            let base = 50 + Math.max(0, (player.lv || 1) - 30);
            targets.forEach(m => { if (player.dead) return; if (!m || m.curHp <= 0 || m._dead) return; let dmg = Math.max(1, Math.floor(base * fragileMult(m))); if (window.AFK_RELIC_RUNTIME) dmg=window.AFK_RELIC_RUNTIME.spellDamage(player,m,dmg,sk,{skillId:skId}); m.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,m,dmg,{nativeRefund:'full',kind:'magic'}):dmg)); if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, m, dmg); m.justHit = 'magic'; m._spellHurt = true; mobWake(m); if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(m, dmg, 'magic', null); });   
            if (player.dead) return true;   
            logCombat(`施放 <span style="font-weight:700;color:#7dd3fc">${sk.n}</span>，咆哮震懾全場，對所有敵人造成約 ${base} 點固定傷害。`, 'skill');
            targets.forEach(m => { if (m && m.curHp <= 0 && !m._dead) { let i = mapState.mobs.findIndex(x => x && x.uid === m.uid); if (i !== -1) killMob(i); } });
            renderMobs();
            return true;
        }
        
        if (sk.callAllies) {
            let t = getTarget(); if (!t || t.curHp <= 0) return false;
            let allies = GiranPartyView.combatAllies().filter(a => a && a.curHp > 0);
            if (!allies.length) return false;
            if (player.mp < cost) return false;
            if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;   player.cds.atkSk = getAutoCastInterval(player, false, player.cds.atkSk);
            logCombat(`<span class="text-amber-300 font-bold">${sk.n}！</span>你號召盟友一同出擊。`, 'player');
            allies.forEach(a => { try { allyAttackOnce(a); } catch(e){} });
            return true;
        }
        
        if (sk.fixedStatus) {
            let t = getTarget(); if (!t || t.curHp <= 0) return false;
            let fs = sk.fixedStatus;
            if (sk.noRecastStatus && t.st && t.st[sk.noRecastStatus] > 0) return false;   
            if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;   player.cds.atkSk = getAutoCastInterval(player, false, player.cds.atkSk);
            if (sk.hpCost) player.hp = Math.max(1, player.hp - effHpCost(sk));
            if (Math.random() < fs.chance && (window.__afkDebuffAllOff || typeof abnormalMagicHit !== 'function' || abnormalMagicHit(t))) {  
                if (!t.st) t.st = newMobStatus();
                t.st[fs.kind] = (fs.dur || 16) * 10;
                logCombat(`施放 ${sk.n}，<span class="${getMobColor(t.lv)}">${t.n}</span> 陷入了「${STATUS_NAME[fs.kind] || sk.n}」。`, 'magic');
                if (!state.ff) renderMobs();
            } else {
                logCombat(`施放 ${sk.n}，但未能影響 <span class="${getMobColor(t.lv)}">${t.n}</span>。`, 'miss');
            }
            return true;
        }
        
        if (sk.weaponDmg || sk.mpDmgPct) {
            let t = getTarget(); if (!t) return false;
            if (sk.tagReq && !mobHasTag(t, sk.tagReq)) return false;   
            let spend = cost;
            if (sk.mpDmgPct) { spend = Math.max(1, Math.floor((player.mmp || 0) * sk.mpDmgPct)); if (player.mp < spend) return false; }
            player.mp -= spend; player.cds.atkSk = getAutoCastInterval(player, false, player.cds.atkSk);
            if (sk.instakill && tryInstakill(t, sk.instakill, sk.n, mapState.targetIdx)) return true;   
            let dmg;
            if (sk.weaponDmg) {
                let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
                let dice = wpn ? (t.s === 'L' ? wpn.dmgL : wpn.dmgS) : 2;
                let enB = (wpn && player.eq.wpn) ? enhanceWpnBonus(player.eq.wpn.en).dmg : 0;   
                if (sk.magScale) {
                    
                    let _rng = !!(wpn && (wpn.isBow || wpn.ranged));
                    let _dmgB = _rng ? (player.d.rangedDmg || 0) : (player.d.meleeDmg || 0);
                    let _base = roll(1, dice) + _dmgB + enB + (sk.weaponFlat || 0);
                    dmg = Math.max(1, Math.floor(magicBaseDamage(_base, player.d, 0, true) * magicDamageCoef(player.d, magicAttrDefense(t, getWpnEle(player.eq.wpn, wpn)), sk.tier))) + (sk.flatBonus || 0);   
                } else {
                    dmg = Math.max(1, roll(1, dice) + (player.d.meleeDmg || 0) + enB + (sk.weaponFlat || 0) - (t.dr || 0) - mobHardSkin(t));
                }
            } else {
                dmg = spend;   
                let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr; if (t.st && (t.st.confuse > 0 || t.st.panic > 0)) effMr -= 10;
                dmg = Math.max(1, Math.floor(magicBaseDamage(dmg, player.d, 0, true) * magicDamageCoef(player.d, magicAttrDefense(t, 'none'), sk.tier) * ((player.eq.wpn && (DB.items[player.eq.wpn.id] || {}).spellIgnoreMr) ? 1 : mrMult(Math.max(0, effMr)))));   
            }
            dmg = Math.max(1, Math.floor(dmg * fragileMult(t) * illuLvMult(player) * wpnEnFinalMult(player.eq.wpn) * elementCounterMult(sk.weaponDmg ? getWpnEle(player.eq.wpn, player.eq.wpn ? DB.items[player.eq.wpn.id] : null) : 'none', t.e)));   
            if (window.AFK_RELIC_RUNTIME) dmg=window.AFK_RELIC_RUNTIME.spellDamage(player,t,dmg,sk,{skillId:skId}); t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,dmg,{nativeRefund:t._reflectWall?'full':null,kind:sk.weaponDmg?window.AFK_CARD_COMBAT.physicalKind(player):'magic'}  ):dmg)); if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, t, dmg); t.justHit = sk.weaponDmg ? getWpnEle(player.eq.wpn, player.eq.wpn ? DB.items[player.eq.wpn.id] : null) : 'magic'; if (!sk.weaponDmg) t._spellHurt = true; mobWake(t);   
            if (typeof reflectWallOnDamage === 'function' && t._reflectWall) { let _rwW = player.eq.wpn && DB.items[player.eq.wpn.id]; reflectWallOnDamage(t, dmg, sk.weaponDmg ? ((_rwW && (_rwW.isBow || _rwW.ranged)) ? 'ranged' : 'melee') : 'magic', null); }   
            if (player.dead) return true;   
            if (sk.mpDmgPct && t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;   
            logCombat(`施放 <span style="font-weight:700;color:#7dd3fc">${sk.n}</span>，對 <span class="${getMobColor(t.lv)}">${t.n}</span> 造成 ${dmg} 點傷害。`, 'skill');
            if (t.curHp > 0 && sk.status) applyMobStatus(t, sk.status, sk.n, magicDamageCoef(player.d, 0));
            if (t.curHp <= 0) killMob(mapState.targetIdx); else renderMobs();
            return true;
        }
        if(sk.dmgType === 'physical') {
            let t = getTarget();
            if(!t) return false;
            if(sk.reqWpn === 'w2h' && (!player.eq.wpn || !DB.items[player.eq.wpn.id].w2h || DB.items[player.eq.wpn.id].isBow)) {   
                if (state.ticks - _reqWpnWarnAt > 600) { _reqWpnWarnAt = state.ticks; logSys(`<span class="text-slate-400">${sk.n} 需要「雙手（非弓）武器」，目前武器不符，已暫停施放。</span>`); }   
                return false;
            }
            
            if(sk.reqWpn === 'bow' && (!player.eq.wpn || !DB.items[player.eq.wpn.id].isBow)) return false;
            let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
            let arrowData = null;

            
            if (wpn && wpn.isBow) {
                arrowData = consumeArrow();
                if (!arrowData) return false;
            }
            if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;  
            
            
            
            if (!_royalFreeCast) player.cds.atkSk = getAutoCastInterval(player, false, player.cds.atkSk);

            let dice = wpn ? (t.s === 'L' ? wpn.dmgL : wpn.dmgS) : 2;
            if (arrowData) {
                dice = t.s === 'L' ? arrowData.dmgL : arrowData.dmgS;
            }

            let hits = sk.hits || 1;
            
            player._skillHitBonus = (skId === 'sk_shock_stun' && wpn && wpn.vanderStunHit && !wpn.isBow) ? 1 : 0;
            let totalDmg = 0, landed = 0, hitsLog = [], killed = false, delayDone = false;

            for(let h = 0; h < hits; h++) {
                if(t.curHp <= 0) break;
                if (typeof playArrowFx === 'function') playArrowFx(player, t, h * 90);   
                let res = getPhysicalDmg(dice, t, wpn, arrowData);
                if(!res.hit) { if (typeof vfxMiss === 'function') vfxMiss(t); hitsLog.push('Miss'); continue; }
                landed++;
                if(sk.skillAddDmg) res.dmg = Math.max(1, res.dmg + sk.skillAddDmg);   
                if(skId === 'sk_elf_triple' && wpn && wpn.fullHpMultTriple && t.curHp === t.hp) res.dmg = Math.max(1, Math.floor(res.dmg * wpn.fullHpMultTriple));   
                
                
                if(!delayDone && t.curHp === t.hp && t.beh === '被動' && res.ranged) { t._delayTicks = 30; delayDone = true; }
                if (window.AFK_RELIC_RUNTIME) res.dmg=window.AFK_RELIC_RUNTIME.spellDamage(player,t,res.dmg,sk,{skillId:skId}); t.curHp -= (res.dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,res.dmg,{nativeRefund:'full',kind:window.AFK_CARD_COMBAT.physicalKind(player)}):res.dmg));
                if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, t, res.dmg);
                t.justHit = getWpnEle(player.eq.wpn, wpn);
                if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(t, res.dmg, res.ranged ? 'ranged' : 'melee', null);   
                if (player.dead) { player._skillHitBonus = 0; return true; }   
                totalDmg += res.dmg;
                let mark = (res.heavy && res.crit) ? '會心' : (res.crit ? '爆' : (res.heavy ? '重' : ''));
                hitsLog.push(res.dmg + (mark ? '(' + mark + ')' : ''));
                mobWake(t);
                if(sk.stun && (sk.stunChance == null || Math.random() < sk.stunChance)) applyMobStatus(t, { kind:'stun', pbase:sk.stun, dur:6, hitOff: (wpn && wpn.stunHitBonus && !wpn.isBow) ? Math.round(wpn.stunHitBonus / 5) : 0 }, sk.n);   
                if(sk.status) applyMobStatus(t, sk.status, sk.n);
                if(t.curHp > 0 && sk.instakill && tryInstakill(t, sk.instakill, sk.n, mapState.targetIdx)) { killed = true; break; }
            }
            player._skillHitBonus = 0;   

            if(landed > 0) {
                let detail = hits > 1 ? `[${hitsLog.join(', ')}] 共 ${totalDmg}` : `${totalDmg}`;
                let tag = totalDmg > 0 && hitsLog.some(x => x.includes('爆') || x.includes('會心')) ? 'player-crit' : 'player';
                logCombat(`施放 <span style="font-weight:700;color:#7dd3fc">${sk.n}</span>，對 <span class="${getMobColor(t.lv)}">${t.n}</span> 造成 ${detail} 點物理傷害。`, 'skill');
                if(t.curHp <= 0) { if(!killed) killMob(mapState.targetIdx); }
                else renderMobs();
            } else {
                logCombat(`施放 ${sk.n} 未命中 <span class="${getMobColor(t.lv)}">${t.n}</span>。`, 'miss');
            }

            
            if (skId === 'sk_elf_triple') {
                rapidfireProc(arrowData);   
                for (let _m = 0; _m < landed; _m++) moonburstProc(t);   
                wandLightArrowProc(t);   
                magicStrikeProc(t);      
            }
            return true;
        } else {
            let targets = sk.target === 'all' ? (window.giranArea||((w,l)=>l))(player, mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead && (!window.GiranCombat || GiranCombat.onTerrain(player,m,sk.dmgType==='physical'?'basic':'magic'))), sk.dmgType==='physical'?'basic':'magic') : [getTarget()].filter(m => m && m.curHp > 0);   
            if(sk.bossOnly) targets = targets.filter(m => m && m.boss);   
            if(targets.length === 0) return false;

            
            
            
            if(sk.status && !sk.multiDmg && !sk.dmgDice) {
                let live = targets.filter(m => m && m.curHp > 0);
                if(live.length > 0 && live.every(m => m.st && m.st[sk.status.kind] > 0)) return false;
            }
            
            if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;  
            
            
            
            if (!_royalFreeCast) player.cds.atkSk = getAutoCastInterval(player, false, player.cds.atkSk);
            if(sk.hpCost && !_echoFree) player.hp = Math.max(1, player.hp - effHpCost(sk));   

            let totalDmgText = [];
            let _burstDmg = 0;   
            targets.forEach((t, tidx) => {
                
                if (t.curHp === t.hp && t.beh === '被動') {
                    t._delayTicks = 30;
                }

                let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
                let mrFactor = (player.eq.wpn && (DB.items[player.eq.wpn.id]||{}).spellIgnoreMr) ? 1 : mrMult(window.AFK_RELIC_WEAPON_BRIDGE?window.AFK_RELIC_WEAPON_BRIDGE.spellMr(player,player.eq.wpn&&DB.items[player.eq.wpn.id],skId,effMr):effMr);     

                let dmgArray = sk.multiDmg || (sk.dmgDice ? [[sk.dmgDice[0], sk.dmgDice[1]]] : []);
                let totalDmg = 0;
                let hitsLog = [];
                let isCrit = Math.random() * 100 < player.d.magicCrit; let _afkSR = (typeof window.__afkSpellRoll === 'function') ? window.__afkSpellRoll(player, t, sk, targets, false) : null; if (_afkSR && _afkSR.noCrit) isCrit = false;    
    
    
    let spCoef = magicDamageCoef(player.d, magicAttrDefense(t, sk.ele || 'none'), sk.tier);
    let mageDmgMult = 1.0;
    
    let magicCritMult = isCrit ? (1 + (player.d.magicCritDmg + ((_afkSR && _afkSR.critAdd) || 0)) / 100) : 1.0;

                dmgArray.forEach((diceArr, idx) => {
                    let baseMagicDmg = roll(diceArr[0], diceArr[1]);
                    let isLastHit = idx === dmgArray.length - 1;
                    let core = magicBaseDamage(baseMagicDmg, player.d, isLastHit ? (sk.dmgBase || 0) : 0, isLastHit) * spCoef * magicCritMult;

                    let extraMagicDmg = 0;
                    let fixed = 0;

                    let d = Math.floor((core + extraMagicDmg) * mrFactor);
                    d = Math.max(1, d) + fixed;
                    d = Math.max(1, Math.floor(d * elementCounterMult(sk.ele, t.e)));   
                    if (idx === 0) d = Math.max(1, Math.floor(d * consumeWetMult(t, sk.ele)));   
                    d = Math.floor(d * mageDmgMult);   
                    d = Math.max(1, Math.floor(d * rlFuryMult()));   
                    
                    d = Math.max(1, Math.floor(d * fragileMult(t) * illuLvMult(player)));    
                    d = Math.max(1, Math.floor(d * wpnEnFinalMult(player.eq.wpn)));   
                    totalDmg += d;
                    hitsLog.push(d);
                });
                
                if(dmgArray.length > 0) {
                    if (sk.hpCost && player._setDragonblood5) totalDmg = Math.max(1, Math.floor(totalDmg * 1.2));   
                    totalDmg = illusionMagicDmg(totalDmg, false); if (_afkSR && _afkSR.mult !== 1) totalDmg = Math.max(1, Math.floor(totalDmg * _afkSR.mult));       
                    totalDmg = Math.max(1, Math.floor(totalDmg * equipSkillDmgMult(sk, skId) * (_autoCastNow ? (_equipWpnField('autoCastDmgMult') || 1) : 1)));   
                    if (window.AFK_RELIC_RUNTIME) totalDmg=window.AFK_RELIC_RUNTIME.spellDamage(player,t,totalDmg,sk,{skillId:skId}); t.curHp -= (totalDmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,totalDmg,{nativeRefund:'full',kind:'magic'}):totalDmg));
                    if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, t, totalDmg);
                    _burstDmg += totalDmg;   
                    t.justHit = (sk.ele && sk.ele !== 'none') ? sk.ele : 'magic';
                    t._spellHurt = true;   
                    if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(t, totalDmg, 'magic', null);   
                    let multiText = hitsLog.length > 1 ? `[${hitsLog.join(", ")}] (總和: ${totalDmg})` : `${totalDmg}`;
                    if (isCrit) multiText += " (爆擊!)";
                    totalDmgText.push(`對 <span class="${getMobColor(t.lv)}">${t.n}</span> 造成 <span class="${isCrit?'text-yellow-500 font-bold':'text-cyan-300'}">${multiText} 點傷害</span>`);
                    if (player.dead) return;   
                                               
                } else {
                    
                    t.justHit = (sk.ele && sk.ele !== 'none') ? sk.ele : 'magic';
                    totalDmgText.push(`對 <span class="${getMobColor(t.lv)}">${t.n}</span> 施放`);
                }
                mobWake(t);
                if(typeof playSpellFx === 'function') { try { if(!window.__dimMapSpellFx?.(player,sk.n,t))playSpellFx(sk.n, t); } catch(e){} }   
                if(t.st && t.st.mrhalf > 0) t.st.mrhalf = 0; 
                if(sk.lifesteal) { let h = Math.min(totalDmg, player.mhp - player.hp); if(h > 0){ player.hp += h; logCombat(`你吸取了 ${h} 點生命。`, 'heal'); } }
                if(sk.freeze) applyMobStatus(t, { kind:'freeze', pbase:sk.freeze, dur:6 }, sk.n);
                if(sk.status) applyMobStatus(t, sk.status, sk.n, spCoef);
                
                { let _wfW = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
                  if (_wfW && _wfW.waterFreezeProc && sk.ele === 'water' && dmgArray.length > 0 && !sk.freeze && !(sk.status && sk.status.kind === 'freeze') && !player.classicMode
                      && t.curHp > 0 && !(t.boss && BOSS_IMMUNE.includes('freeze')) && Math.random() * 100 < _wfW.waterFreezeProc.pct && (window.__afkDebuffAllOff || typeof abnormalMagicHit !== 'function' || abnormalMagicHit(t))) {  
                      if (!t.st) t.st = newMobStatus();
                      t.st.freeze = (_wfW.waterFreezeProc.dur || 4) * 10;
                      logCombat(`<span class="font-bold text-sky-300">【${_wfW.n}】</span><span class="${getMobColor(t.lv)}">${t.n}</span> 被寒流冰凍了！`, 'player-special');
                  } }
                if(t.curHp > 0 && sk.instakill) tryInstakill(t, sk.instakill, sk.n, mapState.mobs.findIndex(m => m && m.uid === t.uid));
            });
            
            logCombat(`施放 <span style="font-weight:700;color:#7dd3fc">${sk.n}</span> -> ${totalDmgText.join(" | ")}`, 'skill');
            if (player.dead) return true;   
            targets.forEach((t) => {
                if(t.curHp <= 0) {
                    let realIdx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
                    if(realIdx !== -1) killMob(realIdx);
                }
            });
            
            {
                let _ww = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
                if (_ww && _ww.windSpellProcRate && sk.ele === 'wind' && _burstDmg > 0 && Math.random() * 100 < _ww.windSpellProcRate) {
                    let _wt = mapState.mobs.find(m => m && m.curHp > 0 && !m._dead && (!window.GiranCombat || GiranCombat.onTerrain(player,m,sk.dmgType==='physical'?'basic':'magic')));
                    if (_wt) { logCombat(`<span class="font-bold" style="color:#86efac;text-shadow:0 0 6px #16a34a;">【${_ww.n}】</span>狂風共振，額外觸發龍捲風！`, 'player-special'); procFreeMagicSkill(_wt, 'sk_tornado', capWpnEn((player.eq.wpn && player.eq.wpn.en) || 0), false, _ww); }
                }
            }
            
            {
                let _bw = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
                if (window.AFK_RELIC_WEAPON_BRIDGE && _bw && window.AFK_RELIC_WEAPON_BRIDGE.magicBurst(_bw,_burstDmg,sk,targets)) {} else if (_bw && _bw.eff === 'magicburst' && _burstDmg > 0 && !player.classicMode) {     
                    let _aoe = (sk.target === 'all') || (targets.length > 1);
                    let _msB = hasMastery('m_strike');   
                    if (Math.random() < (_msB ? ((player.d.str || 0) / 60) : ((player.d.int || 0) / (_aoe ? 60 : 100)))) {
                        if (_msB) {   
                            let _mt = (targets && targets.find(x => x && x.curHp > 0)) || mapState.mobs.find(m => m && m.curHp > 0 && !m._dead && (!window.GiranCombat || GiranCombat.onTerrain(player,m,sk.dmgType==='physical'?'basic':'magic')));
                            if (_mt) procMagicStrike(_mt);
                        } else {
                        let _live = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead && (!window.GiranCombat || GiranCombat.onTerrain(player,m,sk.dmgType==='physical'?'basic':'magic')));
                        if (_live.length) {
                            let _ex = Math.max(1, Math.floor(_burstDmg * 0.3 / _live.length));   
                            logCombat(`<span class="font-bold" style="color:#f0abfc;text-shadow:0 0 6px #c026d3;">【魔爆】</span>魔力過載爆炸，波及全場！`, 'player-special');
                            _live.forEach((m, i) => {
                                let _d = Math.max(1, Math.floor(_ex * fragileMult(m)));
                                _d = illusionMagicDmg(_d, true, i === 0); if (window.AFK_RELIC_RUNTIME) _d=window.AFK_RELIC_RUNTIME.spellDamage(player,m,_d,sk,{skillId:skId}); m.curHp -= (_d=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,m,_d,{nativeRefund:'terror',kind:'magic',inherited:window.AFK_CARD_COMBAT.inherited(player,targets)}):_d)); if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, m, _d); if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(m, _d, 'magic'); m.justHit = 'magic'; mobWake(m);   
                                logCombat(`魔爆波及 <span class="${getMobColor(m.lv)}">${m.n}</span>，造成 ${_d} 點無屬性傷害。`, 'player');
                                if (m.curHp <= 0) { let ri = mapState.mobs.findIndex(x => x && x.uid === m.uid); if (ri !== -1) killMob(ri); }
                            });
                        }
                        }
                    }
                }
            }
            renderMobs();
            
            let _echoRate = (11 - (sk.tier || 1)) / 10;
            if (sk.target !== 'all') _echoRate *= 2;   
            if (hasMastery('m_echo') && !_echoFree && Math.random() < _echoRate) {
                logCombat(`<span class="font-bold" style="color:#93c5fd;text-shadow:0 0 6px #3b82f6;">【迴響精通】</span>${sk.n} 的魔力迴盪不息，再次轟出！`, 'magic');
                _echoFree = true;
                try { castSkill(skId); } finally { _echoFree = false; }
            }
            return true;
        }
    }
    
    if(sk.type === 'buff') {
        if(sk.noRefresh && (player.buffs[skId] || 0) > 0) return false;   
        if(sk.reqWpn === 'w2h' && (!player.eq.wpn || !DB.items[player.eq.wpn.id].w2h)) return false;
        if(sk.reqWpnMelee && (!player.eq.wpn || DB.items[player.eq.wpn.id].isBow || DB.items[player.eq.wpn.id].ranged)) return false;   
        if(sk.reqWpnBlunt && (!player.eq.wpn || !(getWeaponTags(player.eq.wpn.id).includes('單手鈍器') || getWeaponTags(player.eq.wpn.id).includes('雙手鈍器')))) return false;   
        if(sk.reqShield && !player.eq.shield && !(player.eq.wpn && getWeaponTags(player.eq.wpn.id).includes('武士刀'))) return false;   
        
        if(sk.summon) {
            if (typeof SUMMON_V2_SKILLS !== 'undefined' && SUMMON_V2_SKILLS.includes(skId) && typeof summonV2CastFor === 'function') {
                if (!summonV2CastFor(skId, false)) return false;
                if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;   calcStats(); return true;
            }
            setupSummon(skId, sk); if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;   calcStats(); return true;
        }
        
        player.buffs[skId] = sk.dur;
        applyMoveDashBuffMutex(player, skId);
        if(sk.awaken && !(typeof _afkM === 'function' ? _afkM(player, 'k_awaken') : player.mastery === 'k_awaken')) { ['sk_dragon_awaken_antares','sk_dragon_awaken_falion','sk_dragon_awaken_baraka'].forEach(_ak => { if(_ak !== skId) player.buffs[_ak] = 0; }); }   
        if(sk.haste) player.buffs.haste = Math.max(player.buffs.haste || 0, sk.dur); 
        if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.castPaid(player,cost); player.mp -= cost;  
        if(sk.hpCost) player.hp = Math.max(1, player.hp - effHpCost(sk));  
        if(sk.costItem && typeof consumeMaterialById === 'function') consumeMaterialById(sk.costItem.id, sk.costItem.qty || 1);   
        logCombat(`施放 ${sk.n}。${sk.msg || ''}`, 'magic');
        calcStats();
        return true;
    }
    return false;
}









 

function applyTeamHot(skId, sk, dStats, caster) {
    if (!player.hots) player.hots = {};
    let mDmg = (dStats && dStats.magicDmg) || 0;
    
    
    
    
    let _hm = 1;
    try { if (typeof healingSpellCasterMult === 'function') _hm = Math.max(0, Number(healingSpellCasterMult(sk, caster)) || 1); } catch (e) {}
    player.hots[skId] = { skId: skId, healDice: sk.healDice, healBase: sk.healBase, valDice: sk.valDice, magicDmg: mDmg, spCoef: 1 + (3 * mDmg / 32), interval: sk.hot.interval, ticksLeft: sk.hot.ticks, cd: sk.hot.interval, skName: sk.n, msg: sk.msg, healMult: _hm };
}
function autoActions() {
    let hpPct = (player.hp / player.mhp) * 100;
    let mpPct = (player.mp / player.mmp) * 100;
    
    let potId = document.getElementById('set-pot').value;
    let potThr = parseInt(document.getElementById('set-hp-pot').value) || 0;
    
    let _duelNoPot = (typeof pvpArenaPotionBlocked === 'function') && pvpArenaPotionBlocked();   
    if (!_duelNoPot && hpPct <= potThr && player.cds.pot <= 0) {
        let item = player.inv.find(i => i.id === potId);
        if (item) useItem(item.uid, true);
        else if (document.getElementById('set-auto-buy-pot').checked) {
            
            let current = player.inv.find(i => i.id === potId);
            let count = current ? current.cnt : 0;
            let needed = 100 - count;
            let unitPrice = shopPrice(DB.items[potId].p);   
            if (needed > 0 && player.gold >= needed * unitPrice) {
                player.gold -= needed * unitPrice;
                gainItem(potId, needed, true, true);
                logSys(`自動消耗 ${needed * unitPrice} 金幣購買了 ${needed} 瓶${DB.items[potId].n}。`);
                let fresh = player.inv.find(i => i.id === potId);
                if(fresh) useItem(fresh.uid, true);
            }
        }
    }
    
    const buffs = [   
        { id: 'set-haste', pot: 'potion_haste', b: 'haste' },
        { id: 'set-brave', pot: 'potion_brave', b: 'brave', req: 'knight,dragon,warrior,royal' },
        { id: 'set-blue', pot: 'potion_blue', b: 'blue' },
        { id: 'set-cautious', pot: 'new_item_140', b: 'cautious', req: 'mage,illusion' },
        { id: 'set-elfcookie', pot: 'new_item_139', b: 'elfcookie', req: 'elf' },
        { id: 'set-poly', pot: 'scroll_poly', b: 'poly' },
        { id: 'set-magicbarrier', pot: 'scroll_magicbarrier', b: 'sk_magic_shield' }
    ];
    buffs.forEach(cfg => {
        if (cfg.b === 'haste' && player._equipHaste) return;   
        if (document.getElementById(cfg.id).checked && (player.buffs[cfg.b] || 0) <= 0 && !(cfg.b === 'sk_magic_shield' && (player.magicShieldCd || 0) > 0)) {    
            if(cfg.req && !cfg.req.split(',').includes(player.cls)) return;   
            let item = player.inv.find(i => i.id === cfg.pot);
            if(item) {
                 useItem(item.uid, true);
            } else {   
                 let price = shopPrice(DB.items[cfg.pot].p);   
                 if(player.gold >= price) {
                     player.gold -= price;
                     gainItem(cfg.pot, 1, true, true);
                     let _bought = player.inv.find(i => i.id === cfg.pot);    
                     if (_bought) useItem(_bought.uid, true); else player.gold += price;
                 }
            }
        }
    });

    
    {
        let tChk = document.getElementById('set-teleport');
        let _huntBoss = !!(window.AFK_BOSSRING && window.AFK_BOSSRING.huntActive && window.AFK_BOSSRING.huntActive());   
        if (tChk && tChk.checked && !window.GiranCombat?.exploring() && !_huntBoss && !(player.giranHunt?.bossFirst && window.GiranRoam && !GiranRoam.manual()) && mapState.mobs.some(m => m && m.boss && !m.noAutoTeleport) && !isSiegeArea(mapState.current) && !PURE_BOSS_MAPS.includes(mapState.current) && !state.prideClimb && !state.oblivion && !state.riftRun && (state._manualTpUntil == null || (state.ticks || 0) >= state._manualTpUntil)) {   
            let item = player.inv.find(i => i.id === 'scroll_teleport');
            if (!item) {
                let _tpCost = shopPrice(DB.items.scroll_teleport.p);   
                if (player.gold >= _tpCost) {   
                    player.gold -= _tpCost;
                    gainItem('scroll_teleport', 1, true, true);
                    item = player.inv.find(i => i.id === 'scroll_teleport');
                }
            }
            if (item) useItem(item.uid, true);   
        }
    }

    if((player.d.loadTier||0) < 2) player.skills.forEach(sid => {
        let sk = DB.skills[sid];
        if(sk.type === 'buff') {
            if(sk.haste && (player.buffs.haste > 0 || player._equipHaste)) return;  
            if(typeof TEAM_AURA_SKILLS !== 'undefined' && TEAM_AURA_SKILLS.includes(sid) && _teamAuraHas(sid, player)) return;   
            
            if(sid === 'sk_haste_spell') { let _g = document.getElementById('auto-sk-sk_greater_haste'); if (_g && _g.checked && player.skills.includes('sk_greater_haste')) return; }
            if(sid === 'sk_sunlight' && KING_ROOMS[mapState.current]) return;   
            if(sk.darkStealth && player._darkStealthCd > state.ticks) return;   
            if(sk.awaken && !(typeof _afkM === 'function' ? _afkM(player, 'k_awaken') : player.mastery === 'k_awaken') && ['sk_dragon_awaken_antares','sk_dragon_awaken_falion','sk_dragon_awaken_baraka'].some(a => (player.buffs[a]||0) > 0)) return;   
            if(sk.cube && mapState.current.startsWith('town_')) return;   
            if(sk.stormInterval && mapState.current.startsWith('town_')) return;   
            if(sid === 'sk_zombie' && typeof necroBookEquipped === 'function' && necroBookEquipped(player)) return;   
            if(sk.summon && typeof _petInWild === 'function' && !_petInWild()) return;   
            if(sk.costItem && mapState.current.startsWith('town_')) return;   
            
            if((sid === 'sk_ench_wpn' && (player.buffs.sk_helm_str1||0) > 0) || (sid === 'sk_dex_up' && (player.buffs.sk_helm_dex1||0) > 0) || (sid === 'sk_reveal' && (player.buffs.sk_helm_str2||0) > 0)) return;
            let chk = document.getElementById(`auto-sk-${sid}`);
            if(chk && chk.checked && (!player.buffs[sid] || player.buffs[sid] <= 0)) {
                castSkill(sid);
            }
        } else if(sk.type === 'heal' && sk.autoBuff) {
            
            let chk = document.getElementById(`auto-sk-${sid}`);
            if(chk && chk.checked) castSkill(sid);
        } else if(sid === 'sk_antidote' || sid === 'sk_holy_light' || sid === 'sk_cancel') {
            
            let chk = document.getElementById(`auto-sk-${sid}`);
            if(!chk || !chk.checked) return;
            if((sid === 'sk_antidote' || sid === 'sk_holy_light') && document.getElementById('auto-sk-sk_cancel')?.checked) return;   
            castSkill(sid);
        }
    });
    
    if((player.d.loadTier||0) < 2) { try { if (typeof shareTeamBuffs === 'function') shareTeamBuffs(player); } catch(e){} }

    
}




function getAutoCastInterval(actor, support, current) {
    let who = actor || player;
    return arguments.length >= 3 ? nextCastCooldown(current, who, !!support) : castIntervalTicks(who, !!support);
}


let _autoCastNow = false;
function _equipWpnField(f) { let w = (player.eq && player.eq.wpn) ? DB.items[player.eq.wpn.id] : null; return (w && w[f]) || 0; }

function autoCastSpells() {
    if(!state.running || player.dead) return;
    if((player.d.loadTier||0) >= 2) return;   
    let mpPct = (player.mp / player.mmp) * 100;
    let hpPct = (player.hp / player.mhp) * 100;

    
    let hasEnemy = mapState.mobs.some(m => m && m.curHp > 0);
    if(!hasEnemy) player.cds.atkSk = 0;

    let atkSk = document.getElementById('sel-atk-skill').value;
    let atkThr = parseInt(document.getElementById('set-mp-atk').value) || 0;
    let atkTarget = getTarget();
    if(atkSk && mpPct >= atkThr && atkTarget && (player.cds.castLock || 0) <= 0) {   
        
        
        let skDef = DB.skills[atkSk];
        let ikTag = (skDef && skDef.instakill && skDef.instakill.tag) || null;   
        let needTag = (skDef && skDef.tagReq) || null;   
        let _noRecast = skDef && skDef.noRecastStatus && atkTarget.st && atkTarget.st[skDef.noRecastStatus] > 0;   
        let _tagOk = (!ikTag || (!atkTarget.boss && mobHasTag(atkTarget, ikTag))) && (!needTag || mobHasTag(atkTarget, needTag));
        if(!_noRecast && _tagOk) { let _castOk = false; _autoCastNow = true; try { _castOk = castSkill(atkSk); } finally { _autoCastNow = false; } if(_castOk) player.cds.castLock = getAutoCastInterval(player, false, player.cds.castLock); }   
    }

    let healSk = document.getElementById('sel-heal-skill').value;
    let healThr = parseInt(document.getElementById('set-mp-heal').value) || 0;
    
    
    let _teamLowPct = hpPct;
    if (typeof healBeneficiaries === 'function') {
        healBeneficiaries().forEach(m => { if (m === player) return; let _mx = _supMhp(m); if (_mx > 0) { let _p2 = (_supHp(m) / _mx) * 100; if (_p2 < _teamLowPct) _teamLowPct = _p2; } });
    } else {
        GiranPartyView.combatAllies().forEach(a => { if (a && !a._downed && (a.curHp || 0) > 0 && (a.mhp || 0) > 0) { let _p2 = (a.curHp / a.mhp) * 100; if (_p2 < _teamLowPct) _teamLowPct = _p2; } });
    }
    if(healSk && _teamLowPct <= healThr) castSkill(healSk);

    
    
    let convSel = document.getElementById('sel-convert-skill');
    let convId = convSel ? convSel.value : '';
    if((player.d.loadTier||0) < 2 && !mapState.current.startsWith('town_') && convId && player.skills.includes(convId) && DB.skills[convId] && DB.skills[convId].type === 'convert') {
        let thEl = document.getElementById('set-hp-convert');
        let th = thEl ? (parseFloat(thEl.value) || 0) : 0;
        if(hpPct > th && player.mp < player.mmp * 0.9) castSkill(convId);
    }
}




function rollAffixesNew(baseChance=0.01) {
    baseChance = Number(baseChance);
    if (!Number.isFinite(baseChance)) baseChance = 0.01;
    baseChance = Math.max(0, Math.min(1, baseChance));
    let chance = baseChance;
    if (_sherineLootCtx) {
        let isBossLoot = typeof _lootMobInfo !== 'undefined' && !!(_lootMobInfo && _lootMobInfo.boss);
        chance = isBossLoot ? (_sherineLootCtx.mad ? 0.30 : 0.20) : baseChance * (_sherineLootCtx.mad ? 5 : 3);
    }
    return { attr: false, bless: (lootRng('affixb') < Math.min(1, chance)), anc: false };   
}




if (typeof castSkillInner === 'function' && !castSkillInner._bloodWrapped) {
    let _origCastSkillInner = castSkillInner;
    castSkillInner = function (skId) {
        let _mpB = player ? player.mp : 0;
        let r = _origCastSkillInner.apply(this, arguments);
        try {
            let _spent = _mpB - player.mp;
            if (r && _spent > 0 && player.hp > 200 && !player.dead) {
                let _w = player.eq.wpn && DB.items[player.eq.wpn.id];
                if (_w && _w.autocastBacklash) { player.hp = Math.max(1, player.hp - _spent); logCombat(`<span class="font-bold text-red-400">【血祭】</span>短刀吸取了你的血肉，受到 ${_spent} 點固定傷害。`, 'enemy'); }
            }
        } catch (e) {}
        return r;
    };
    castSkillInner._bloodWrapped = true;
}


if (typeof castSkillInner === 'function' && !castSkillInner._spellbladeWrapped) {
    let _origCastSkillInner2 = castSkillInner;
    castSkillInner = function (skId) {
        let _mpB2 = player ? player.mp : 0;
        let r = _origCastSkillInner2.apply(this, arguments);
        try {
            let _spent2 = _mpB2 - player.mp;
            if (r && _spent2 > 0 && !player.dead) {
                let _w2 = player.eq.wpn && DB.items[player.eq.wpn.id];
                let _sk2 = DB.skills[skId];
                if (_w2 && _w2.spellbladeBuff && _sk2 && _sk2.type === 'atk') {
                    let _sbEle2 = spellbladeSkillElement(_sk2.ele) || null;
                    let _sbWas = (player._spellbladeUntil || 0) > state.ticks && player._spellbladeTier === (_sk2.tier || 1) && player._spellbladeEle === _sbEle2;
                    player._spellbladeUntil = state.ticks + spellbladeDurationTicks();
                    player._spellbladeTier = _sk2.tier || 1;
                    player._spellbladeEle = _sbEle2;
                    if (!_sbWas) calcStats();   
                }
            }
        } catch (e) {}
        return r;
    };
    castSkillInner._spellbladeWrapped = true;
}
