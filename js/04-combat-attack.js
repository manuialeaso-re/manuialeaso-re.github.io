  window.__afkTakenPatched = true;
function playerAttack() {
    if(!window.GiranCombat)return giranPlayerImpact();
    return GiranCombat.strike(player,getTarget(),giranPlayerImpact,'\u666e\u901a\u653b\u64ca');
}
function giranPlayerImpact() {
    let target = getTarget();
    if(!target) return;
    player._faceTgtUid = target.uid;   
    delete player._faceTgt;
    if (typeof _playerMorphTrigger === 'function') { try { _playerMorphTrigger('attack'); if(!window.GiranCombat?.pinned)window.__dimMapNative?.(player,'\u666e\u901a\u653b\u64ca',target,'basic'); } catch (e) {} }   
    
    if (player.cls === 'illusion') {
        let _qw = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
        if (_qw && !_qw.isBow && (_qw.qigu || ((typeof _afkM === 'function' ? _afkM(player, 'i_magicsword') : player.mastery === 'i_magicsword') && !isWandWeapon(_qw)))) { qiguPlayerAttack(target, _qw); return; }   
    }

    let _sureHit = !!player._darkEvadeSure || !!(window.AFK_RELIC_WEAPON_BRIDGE && window.AFK_RELIC_WEAPON_BRIDGE.earlySureHit(player,target));     
    let _sureCrit = !!player._darkEvadeCrit;   
    if (_sureHit || _sureCrit) { player._darkEvadeSure = false; player._darkEvadeCrit = false; }
    if (!_sureHit && target.er && roll(1, 100) <= target.er) {
        logCombat(`<span class="${getMobColor(target.lv)}">${target.n}</span> \u6210\u529f\u8ff4\u907f\u653b\u64ca\u3002`, 'evade');
        if (window.AFK_RELIC_WEAPON_BRIDGE) window.AFK_RELIC_WEAPON_BRIDGE.allyMiss(player,target,player.eq.wpn&&DB.items[player.eq.wpn.id]); wandLightArrowProc(target);  
        magicStrikeProc(target);
        weaponSpellProc(target, false);   
        return;
    }

    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    let arrowData = null;
    
    
    if (wpn && wpn.isBow) {
        arrowData = consumeArrow();
        if (!arrowData) return; 
        if (typeof playArrowFx === 'function') playArrowFx(player, target);   
    }

    let isLarge = target.s === 'L';
    let dice = wpn ? (isLarge ? wpn.dmgL : wpn.dmgS) : 2;
	if (arrowData) {
            
            dice = isLarge ? (wpn.dmgL + arrowData.dmgL) : (wpn.dmgS + arrowData.dmgS);
        }
    
    let _mainHardSkin = mobHardSkin(target);   
    let result = getPhysicalDmg(dice, target, wpn, arrowData, false, false, _sureHit, _sureCrit);   
    if (!result.hit && wpn && wpn.missGrazeRate && Math.random() * 100 < wpn.missGrazeRate) result = getPhysicalDmg(dice, target, wpn, arrowData, false, false, false, false, player.eq.wpn, true);   

    if (result.hit) {
        try { playSfx(result.crit ? 'crit' : 'attack'); } catch(e){}   
        
        if (target.curHp === target.hp && target.beh === '\u88ab\u52d5' && result.ranged) {
            target._delayTicks = 30;
        }

        if (wpn && (wpn.eff === 'mp_drain' || wpn.mpOnHit)) {   
            let en = capWpnEn((player.eq.wpn && player.eq.wpn.en) || 0);
            let mpGain = mpOnHitAmount(wpn, en);   
            player.mp = Math.min(player.mmp, player.mp + mpGain); updateUI();
        }
		if (wpn && wpn.eff === 'dice_death') {
            
            let diceIkParams = { p: 0.01, tag: null }; 
            
            if (tryInstakill(target, diceIkParams, "\u9ab0\u5b50\u5315\u9996", mapState.targetIdx)) {
                
                return;
            }
        }
        
        if (wpn && wpn.procInstakill) {
            let _pk = wpn.procInstakill;
            let _thp = target.hp || 1;   
            if ((!_pk.maxLv || target.lv <= _pk.maxLv) && (!_pk.hardOnly || (target.hardSkinMax || 0) > 0) && (!_pk.hpBelow || target.curHp <= Math.max(1, Math.floor((target.hp || 1) * _pk.hpBelow))) && tryInstakill(target, { p: _pk.p, tag: _pk.tag || null }, wpn.n, mapState.targetIdx)) {   
                if (_pk.healPct) { (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(player,Math.max(1, Math.floor(_thp * _pk.healPct)),wpn) : (player.hp = Math.min(player.mhp, player.hp + Math.max(1, Math.floor(_thp * _pk.healPct)))))  ; updateUI(); }   
                if (_pk.hasteSec) {   
                    player._crushFuryUntil = state.ticks + _pk.hasteSec * 10; calcStats();
                    logCombat(`<span class="text-orange-300 font-bold">\u3010${wpn.n}\u3011</span>\u7c89\u788e\u7684\u5feb\u611f\u8b93\u4f60\u63ee\u821e\u5f97\u66f4\u5feb\u4e86\uff01\uff08\u653b\u64ca\u901f\u5ea6 +20%\uff0c${_pk.hasteSec} \u79d2\uff09`, 'player-special');
                }
                return;
            }
        }
        
        if (player.d.instakillFull && target.curHp === target.hp && tryInstakill(target, { p: player.d.instakillFull, tag: null }, '\u96b1\u853d\u7684\u6b7b\u4ea1\u8349\u8449', mapState.targetIdx)) return;
        if (wpn && wpn.stoneInstakill && target.st && target.st.stone > 0 && tryInstakill(target, { p: 1, tag: null }, '\u86c7\u5996\u7684\u7121\u6148\u60b2\u5c3e\u523a', mapState.targetIdx)) return;   
        
        if (wpn && wpn.crushInstakill && result.heavy && (target.lv || 0) < (player.lv || 1) && !target.boss && !target.trollPlayer && (player._scytheIkAt || 0) <= state.ticks) {
            let _ci = wpn.crushInstakill;
            if (tryInstakill(target, { p: 1, tag: null }, wpn.n, mapState.targetIdx)) {
                player._scytheIkAt = state.ticks + (_ci.cdSec || 3) * 10;
                if (_ci.healHp) { (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(player,_ci.healHp,wpn) : (player.hp = Math.min(player.mhp, player.hp + _ci.healHp)))  ; logCombat(`<span class="text-emerald-300 font-bold">\u3010${wpn.n}\u3011</span>\u6536\u5272\u7684\u751f\u547d\u56de\u6d41\uff0c\u6062\u5fa9 ${_ci.healHp} \u9ede HP\u3002`, 'heal'); updateUI(); }
                return;
            }
        }
        
        let killPrefix = '';
        if (player.cls === 'knight' && !result.ranged && !player.classicMode) {   
            
            let insightRate = Math.min(15, 5 + Math.floor(player.lv / 10));
            
            let slayRate = player.lv >= 20 ? Math.min(5, 1 + Math.floor((player.lv - 20) / 20)) : 0;
            let insight = Math.random() * 100 < insightRate;
            let slay = slayRate > 0 && (Math.random() * 100 < slayRate);
            if (insight && slay) {            
                result.dmg *= 6;
                killPrefix = '<span class="font-bold" style="color:#f0abfc;text-shadow:0 0 6px #d946ef,0 0 12px #a855f7;">\u3010\u5c60\u6bba\u3011\u4f60\u7684\u610f\u8b58\u5df2\u88ab\u6230\u9b25\u672c\u80fd\u652f\u914d\uff01</span> ';
            } else if (insight) {             
                result.dmg *= 2;
                killPrefix = '<span class="text-cyan-300 font-bold">\u3010\u770b\u7834\u3011\u4f60\u770b\u7a7f\u6575\u4eba\u7684\u7834\u7dbb\uff01</span> ';
            } else if (slay) {                
                result.dmg *= 3;
                killPrefix = '<span class="text-orange-400 font-bold">\u3010\u6bba\u622e\u3011\u4f60\u6230\u9b25\u5230\u6e3e\u7136\u5fd8\u6211\uff01</span> ';
            }
        }
        
        if (player.cls === 'elf' && hasMastery('e_sword') && !result.ranged) {
            let _ir = Math.min(15, 5 + Math.floor(player.lv / 10));
            if (Math.random() * 100 < _ir) {
                result.dmg *= 2;
                killPrefix = '<span class="text-cyan-300 font-bold">\u3010\u770b\u7834\u3011\u4f60\u770b\u7a7f\u6575\u4eba\u7684\u7834\u7dbb\uff01</span> ';
            }
        }
        
        if (player.buffs && player.buffs.sk_dark_burn > 0 && Math.random() < 0.30) result.dmg = Math.floor(result.dmg * 1.5);
        if (player.buffs && player.buffs.sk_elf_attrfire > 0 && Math.random() < 0.30) result.dmg = Math.floor(result.dmg * 1.5);   
        if (player.buffs && player.buffs.sk_dark_double > 0) {
            let _dt = getWeaponTags(player.eq.wpn ? player.eq.wpn.id : '');
            if (_dt.includes('\u96d9\u5200') || _dt.includes('\u92fc\u722a')) {
                let _dch = 10 + (player.lv >= 45 ? Math.floor((player.lv - 45) / 5) : 0);   
                if (Math.random() * 100 < _dch) result.dmg *= 2;
            }
        }
        if (player.buffs.sk_dragon_flameslash > 0 && !result.ranged) { result.dmg += 7; player.buffs.sk_dragon_flameslash = 0; player._flameSlashFire = true; }   
        
        if (player.skills.includes('sk_warrior_berserk') && !result.ranged && Math.random() < 0.05) result.dmg *= 2;   
        if (player.buffs.sk_royal_bravewill > 0 && Math.random() < ((typeof _afkM === 'function' ? _afkM(player, 'k_royal_sword') : player.mastery === 'k_royal_sword') ? 0.2 : 0.1)) result.dmg = Math.max(1, Math.floor(result.dmg * 1.5));   
        if (wpn && wpn.hardSkinMult && _mainHardSkin > 0) result.dmg = Math.max(1, Math.floor(result.dmg * wpn.hardSkinMult));   
        if (wpn && wpn.softMult && _mainHardSkin <= 0) result.dmg = Math.max(1, Math.floor(result.dmg * wpn.softMult));   
        if (wpn && wpn.fullHpMult && target.curHp === target.hp) result.dmg = Math.max(1, Math.floor(result.dmg * wpn.fullHpMult));   
        if (wpn && wpn.silencedBonusDmg && target.st && target.st.magicseal > 0) result.dmg += wpn.silencedBonusDmg;   
        if (wpn && wpn.poisonedBonusDmg && (window.AFK_RELIC_WEAPON_BRIDGE?window.AFK_RELIC_WEAPON_BRIDGE.hasStatus(target,'poison'):target.st&&target.st.poison>0)  ) result.dmg += wpn.poisonedBonusDmg;   
        if (wpn && wpn.slowedBonusDmg && target.st && target.st.slow > 0) result.dmg += wpn.slowedBonusDmg;   
        if (wpn && wpn.selfBreakProc && Math.random() < 0.03) { result.dmg = Math.max(1, Math.floor(result.dmg * 1.5)); if (player.statuses) player.statuses.broken = (wpn.selfBreakProc.dur || 5) * 10; }   
        if (wpn && wpn.raceBonus && target.race === wpn.raceBonus.race) result.dmg = Math.max(1, Math.floor(result.dmg * (wpn.raceBonus.mult || 1)));   
        if (wpn && wpn.raceFlat && target.race === wpn.raceFlat.race) result.dmg = result.dmg + (wpn.raceFlat.add || 0);   
        if (wpn && wpn.eleBonusDmg && target.e === wpn.eleBonusDmg.ele) result.dmg += (wpn.eleBonusDmg.add || 0);   
        if (wpn && wpn.immParalyzeBonusDmg && (target.boss || target.immParalyze || target.immStun)) result.dmg += wpn.immParalyzeBonusDmg;   
        if (wpn && wpn.slowScaleDmg) result.dmg += Math.max(0, Math.floor((((player.d && player.d.aspd) || 0) - 0.10) / 0.05));   
        var _dmgBeforeMainMult = result.dmg;   
        if (wpn && wpn.pierceMainMult) result.dmg = Math.max(1, Math.floor(result.dmg * wpn.pierceMainMult));   
        if (window.__afkRelicDmg) result.dmg = window.__afkRelicDmg(player, target, result.dmg, wpn, result);      
        target.curHp -= (result.dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,target,result.dmg,{nativeRefund:'full',kind:window.AFK_CARD_COMBAT.physicalKind(player),packet:result}):result.dmg));    
               
        if (window.AFK_RELIC_WEAPON_BRIDGE && window.AFK_RELIC_WEAPON_BRIDGE.boneBurst(target,result,wpn)) {} else if (wpn && wpn.bonespike && (target._bonespike || 0) > 0 && target.curHp > 0) {   let _bs = target._bonespike * 20; target._bonespike = 0; target.curHp -= (_bs=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,target,_bs,{nativeRefund:null,kind:'true'}):_bs)); target._spellHurt = true; mobWake(target); logCombat(`<span class="font-bold" style="color:#e5e7eb;text-shadow:0 0 6px #6b7280;">\u3010\u9aa8\u523a\u7206\u88c2\u3011</span>\u5f15\u7206\u76ee\u6a19\u8eab\u4e0a\u7684\u9aa8\u523a\uff0c\u984d\u5916\u9020\u6210 ${_bs} \u9ede\u56fa\u5b9a\u50b7\u5bb3\u3002`, 'player-special'); }   
        reflectWallOnDamage(target, result.dmg, result.ranged ? 'ranged' : 'melee', null);   
        if (player.dead) { player._flameSlashFire = false; return; }   
        if (window.__afkRelicHit) window.__afkRelicHit(player,target,result.dmg,wpn);
        if (target.curHp > 0 && player._setIron5   && typeof ironGuardTaunt === 'function' && ironGuardTaunt(target, player)) logCombat(`<span class="font-bold" style="color:#93c5fd;text-shadow:0 0 6px #3b82f6;">\u3010\u9435\u885b 5/5\u3011</span>\u5632\u8af7 <span class="${getMobColor(target.lv)}">${target.n}</span>\uff01\uff083 \u79d2\uff09`, 'player-special');
                                   
                                   
                                   
        if (target.curHp > 0 && wpn && wpn.hitEchoMagic && Math.random() * 100 < (wpn.hitEchoMagic.rate || 0)) { let _he = wpn.hitEchoMagic; target.curHp -= (result.dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,target,result.dmg,{nativeRefund:'terror',kind:'magic'}):result.dmg)); if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(target, result.dmg, 'magic'); target.justHit = _he.ele || 'magic'; target._spellHurt = true; mobWake(target); logCombat(`<span class="font-bold" style="color:#fb923c;text-shadow:0 0 6px #dc2626;">\u3010\u7206\u7834\u3011</span>\u70c8\u7130\u7206\u958b\uff0c\u984d\u5916\u9020\u6210 ${result.dmg} \u9ede\u706b\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\u3002`, 'player-special'); }   
        if (target.curHp > 0) consumeStrawCurse(target);   
        if (result.dmg > 0) { try { playMobHurt(target); } catch(e){} }   
        if (player._setDragonblood2 && result.dmg > 0) player.hp = Math.min(player.mhp, player.hp + Math.max(1, Math.floor(result.dmg * (player.hp < player.mhp * 0.5 ? 0.05 : 0.01))));   
        if (wpn && wpn.vampPct && result.dmg > 0) (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(player,Math.floor(result.dmg * wpn.vampPct),wpn) : (player.hp = Math.min(player.mhp, player.hp + Math.floor(result.dmg * wpn.vampPct))))  ;   
        if (wpn && wpn.procHealFlat && result.dmg > 0 && Math.random() * 100 < wpn.procHealFlat.rate) { (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(player,wpn.procHealFlat.hp,wpn) : (player.hp = Math.min(player.mhp, player.hp + wpn.procHealFlat.hp)))  ; logCombat(`<span class="text-emerald-300 font-bold">\u3010${wpn.n}\u3011</span>\u6062\u5fa9\u4e86 ${wpn.procHealFlat.hp} \u9ede HP\u3002`, 'heal'); }   
        if (wpn && wpn.procBurn && target.curHp > 0 && (wpn.procBurn.magicHit ? abnormalMagicHit(target) : (!wpn.procBurn.rate || Math.random() * 100 < wpn.procBurn.rate))) target._burnDot = { left: (wpn.procBurn.dur || 6) * 10, dmg: wpn.procBurn.dmg || 10, tick: (wpn.procBurn.tick || 1) * 10 };   
        if (wpn && wpn.procPoisonPct && target.curHp > 0 && result.dmg > 0 && (window.__afkDebuffAllOff || typeof abnormalMagicHit !== 'function' || abnormalMagicHit(target))) {   if (!target.st) target.st = newMobStatus(); let _ppd = Math.max(1, Math.floor(result.dmg * (wpn.procPoisonPct.pct || 50) / 100)); target.st.poison = (wpn.procPoisonPct.dur || 6) * 10; target.st.poisonTick = 10; target.st.poisonStacks = 1; target.st.poisonUnit = _ppd; target.st.poisonDmg = _ppd; target.st.poisonSrc = 'player'; }   
        if (wpn && wpn.windbladeProc && target.curHp > 0 && Math.random() * 100 < wpn.windbladeProc) { target.bleeds = target.bleeds || []; target._bleedCap = Math.max(target._bleedCap || 0, 5); while (target.bleeds.length >= target._bleedCap) target.bleeds.shift(); target.bleeds.push({ dmg: 10, ticksLeft: 60 }); target._bleedSrc = 'player'; logCombat(`<span class="font-bold text-emerald-300">\u3010\u98a8\u5203\u3011</span>\u75be\u98a8\u5272\u88c2\u76ee\u6a19\uff0c\u9677\u5165\u51fa\u8840\uff08\u6bcf\u79d2 10 \u9ede·6 \u79d2\uff09\u3002`, 'player-special'); }   
        if (wpn && wpn.hardskinFireProc && target.curHp > 0 && _mainHardSkin > 0) { let _hf = Math.max(1, Math.floor(Math.max(1, target.curHp * 0.01) * elementCounterMult('fire', target.e))); if (target.boss) _hf = Math.min(_hf, Math.max(1, Math.floor(Number(result.dmg) || 0)));     target.curHp -= (_hf=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,target,_hf,{nativeRefund:'terror',kind:'magic'}):_hf)); if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(target, _hf, 'magic'); target.justHit = 'fire'; target._spellHurt = true; logCombat(`<span class="font-bold" style="color:#fb923c;text-shadow:0 0 6px #dc2626;">\u3010\u696d\u706b\u3011</span>\u696d\u706b\u707c\u7a7f\u786c\u76ae\uff0c\u984d\u5916\u9020\u6210 ${_hf} \u9ede\u706b\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\u3002`, 'player-special'); if (target.curHp <= 0) { let _hfIdx = mapState.mobs.findIndex(x => x && x.uid === target.uid); if (_hfIdx !== -1) killMob(_hfIdx); } }   
        if (wpn && wpn.hpOnHit && result.dmg > 0) (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(player,wpn.hpOnHit,wpn) : (player.hp = Math.min(player.mhp, player.hp + wpn.hpOnHit)))  ;   
        
        if (player.buffs && player.buffs.sk_dark_poison > 0 && target.curHp > 0 && Math.random() < (hasMastery('d_poison') ? 1 : 0.5) && (window.__afkDebuffAllOff || typeof abnormalMagicHit !== 'function' || abnormalMagicHit(target))) {  
            if (!target.st) target.st = newMobStatus();
            let _pPct = hasMastery('d_poison') ? 2.0 : 0.6;   
            let _pUnit = Math.max(1, Math.floor(result.dmg * _pPct * ((wpn && wpn.poisonMult) || 1)));   
            
            if ((target.st.poison || 0) <= 0 || _pUnit > (target.st.poisonUnit || 0)) {
                target.st.poison = 50; target.st.poisonTick = 10;   
                target.st.poisonStacks = 1;                          
                target.st.poisonUnit = _pUnit;
                target.st.poisonDmg = _pUnit;
            }
        }
        target.justHit = getWpnEle(player.eq.wpn, wpn);
        if (player._flameSlashFire) { target.justHit = 'fire'; player._flameSlashFire = false; logCombat('<span class="font-bold" style="color:#fb923c;text-shadow:0 0 6px #ea580c;">\u3010\u71c3\u71d2\u64ca\u780d\u3011</span>\u70c8\u7130\u96a8\u5203\u8ff8\u767c\uff01', 'player'); }   
        if (player._setWhiteBird5 && target.curHp > 0) { if (!target.st) target.st = newMobStatus(); target.st.fragile = 30; }   
        if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, target, result.dmg);
        if (wpn && wpn.onHitEleVuln === 'fire' && target.curHp > 0) target._fireVulnUntil = state.ticks + 30;   
        if (!(window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.enabled()) && wpn && wpn.onHitWet && target.curHp > 0)   target._wetUntil = state.ticks + 100;   
        if (wpn && wpn.hasteStrike && !(window.AFK_RELIC_WEAPON_BRIDGE && window.AFK_RELIC_WEAPON_BRIDGE.keepHaste(wpn)) && player.buffs && player.buffs.haste > 0  ) { player.buffs.haste = 0; if (typeof calcStats === 'function') calcStats(); }   
        if (wpn && wpn.strawCurse && target.curHp > 0 && Math.random() * 100 < wpn.strawCurse.rate) { if (!target.st) target.st = newMobStatus(); target.st.strawCurse = Math.max(target.st.strawCurse || 0, wpn.strawCurse.stacks || 3); }   

		
		
        if (wpn && (wpn.eff === 'pierce' || wpn.alsoPierce) && (!player.classicMode || wpn.classicOk)) {   
            let _pc = (wpn.pierceChance !== undefined) ? wpn.pierceChance : 100;   
            let otherIdx = [];
            mapState.mobs.forEach((m, i) => { if (m && m.curHp > 0 && !m._dead && m !== target) otherIdx.push(i); });
            if (otherIdx.length > 0 && roll(1, 100) <= _pc) {
                
                let _pTargets = window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.pierceTargets(otherIdx,wpn,target,result) : (hasMastery('k_pierce') ? otherIdx : [otherIdx[Math.floor(Math.random() * otherIdx.length)]]);  
                
                let _pierceDmg = result.dmg;
                if (wpn.pierceSubMult) _pierceDmg = Math.max(1, Math.floor(_dmgBeforeMainMult * wpn.pierceSubMult));   
                if (hasMastery('k_pierce') && _mainHardSkin > 0) _pierceDmg += _mainHardSkin;
                if (window.AFK_RELIC_WEAPON_BRIDGE) _pierceDmg=window.AFK_RELIC_WEAPON_BRIDGE.pierceDamage(_pierceDmg,wpn,result);
                _pTargets.forEach(exIdx => {  
                    let exT = mapState.mobs[exIdx];
                    if (!exT || exT.curHp <= 0 || exT._dead) return;
                    
                    
                    let _exDice = wpn ? (exT.s === 'L' ? wpn.dmgL : wpn.dmgS) : 2;
                    if (arrowData) _exDice = (exT.s === 'L') ? (wpn.dmgL + arrowData.dmgL) : (wpn.dmgS + arrowData.dmgS);
                    if (!getPhysicalDmg(_exDice, exT, wpn, arrowData, false, false, false, false, null, false, true).hit) {
                        if (typeof vfxMiss === 'function') vfxMiss(exT);
                        logCombat(`\u3010\u7a7f\u900f\u3011\u5c0d <span class="${getMobColor(exT.lv)}">${exT.n}</span> \u7684\u653b\u64ca\u672a\u547d\u4e2d\u3002`, 'miss');
                        return;
                    }
                    let _cardPierce=_pierceDmg; if (window.AFK_RELIC_WEAPON_BRIDGE && window.AFK_RELIC_WEAPON_BRIDGE.enabled()) window.AFK_RELIC_WEAPON_BRIDGE.pierceHit(exT,_pierceDmg,wpn,result); else { _cardPierce=window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,exT,_pierceDmg,{nativeRefund:null,kind:window.AFK_CARD_COMBAT.physicalKind(player),inherited:!!result.cardFirstApplied&&!wpn.pierceSubMult}):_pierceDmg; exT.curHp -= _cardPierce; }    
                    if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, exT, _cardPierce)  ;
                    exT.justHit = getWpnEle(player.eq.wpn, wpn);
                    mobWake(exT);
                    logCombat(`\u3010\u7a7f\u900f\u3011\u9806\u52e2\u547d\u4e2d <span class="${getMobColor(exT.lv)}">${exT.n}</span>\uff0c\u9020\u6210 ${_cardPierce} \u9ede\u50b7\u5bb3\u3002`, 'player');  
                    if (exT.curHp <= 0) killMob(exIdx);
                });
            }
        }
		
        let tag = 'player';
        let ext = '';
        if(result.heavy && result.crit) { tag = 'player-crit'; ext = ' (\u6703\u5fc3\u4e00\u64ca!)'; }
        else if(result.crit) { tag = 'player-crit'; ext = ' (\u7206\u64ca!)'; }
        else if(result.heavy) { tag = 'player-heavy'; ext = result.crush ? ' (\u7c89\u788e!)' : ' (\u91cd\u64ca!)'; }
        else if(result.graze) { tag = 'player-graze'; ext = ' (\u64e6\u50b7!)'; }
        if(result.dualx2) ext += ' (\u96d9\u5203×2!)';   

        
        let _cleaveProc = false;
        if(result.heavy && wpn && wpn.eff === 'cleave' && !player.classicMode) {   
            let _wasCleave = player.statuses.cleave > 0;
            player.statuses.cleave = window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.cleaveDuration(wpn,hasMastery('k_cleave') ? 40 : 20) : (hasMastery('k_cleave') ? 40 : 20);     
            if(!_wasCleave) { calcStats(); _cleaveProc = true; }
        }

        
        logCombat(`${killPrefix}\u547d\u4e2d <span class="${getMobColor(target.lv)}">${target.n}</span>\uff0c\u9020\u6210 ${result.dmg} \u9ede\u50b7\u5bb3\u3002${ext}`, tag);
        if(_cleaveProc) logCombat('<span class="text-teal-300 font-bold">\u6d41\u66a2\u7684\u624b\u611f\uff0c\u8b93\u4f60\u66f4\u5feb\u780d\u51fa\u4e0b\u4e00\u5200</span>', 'player');
        
        
        let _bleedWpnId = player.eq.wpn ? player.eq.wpn.id : '';
        let _canBleed = (window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.ownsBleed(_bleedWpnId) ? false : weaponHasBleed(_bleedWpnId)) || (hasMastery('d_bleed') && getWeaponTags(_bleedWpnId).includes('\u96d9\u5200'));
        let _bleedChance = _canBleed ? (((DB.items[_bleedWpnId] || {}).relicPlus >= 10) ? 1 : ((player.d.str || 0) / 60)) : 0;    
        if (player.eq.wpn && target.curHp > 0 && !player.classicMode && Math.random() < _bleedChance) {   
            applyBleed(target, result.dmg * (20 + ((DB.items[_bleedWpnId] || {}).relicBleedBonus || 0)) / 20, ((DB.items[_bleedWpnId] || {}).relicPlus >= 10) ? 20 : (hasMastery('d_bleed') ? 10 : 5), hasMastery('d_bleed'));       
        }
        if (player.buffs.sk_warrior_throwaxe > 0 && !result.ranged && target.curHp > 0) { applyBleed(target, result.dmg, 5, hasMastery('k_dualaxe')); try { _vfxProjectile(_vfxSlotRect(target.uid), 'axe'); } catch(e){} }   
        
        let _isBlunt1h = !player.classicMode && !!(player.eq.wpn && getWeaponTags(player.eq.wpn.id).includes('\u55ae\u624b\u920d\u5668'));   
        if (player.eq.wpn && target.curHp > 0 && _isBlunt1h) {
            target._bluntShow = state.ticks + 30;   
            if (!target._bluntDelayed) {
                if (target._atkCd === undefined) target._atkCd = Math.max(1, Math.floor((target.atkSpd || 2) * 10));
                target._atkCd += window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.bluntTicks(wpn) : 10;     
                target._bluntDelayed = true;
            }
        }
        
        
        if (target.curHp > 0) wearHardSkin(target, player.eq.wpn ? player.eq.wpn.id : null, result.heavy, _isBlunt1h, true, player.classicMode);
        if (target.curHp > 0 && !result.ranged) applyPlayerWeakExpose(target);   
        
        if (!result.ranged && target.curHp > 0 && wpn && wpn.meleeHitSpell) laiaWandHitProc(target);
        
        if (wpn && wpn.onHitCastSkill && target.curHp > 0 && state.ticks >= (player._onHitCastCd || 0)) { player._onHitCastCd = state.ticks + ((wpn.onHitCastSkill.cdSec || 5) * 10); procFreeMagicSkill(target, wpn.onHitCastSkill.skId, capWpnEn((player.eq.wpn && player.eq.wpn.en) || 0), false, wpn); }
        
        if (target.curHp > 0 && wpn && wpn.onHitEleDmg && (!wpn.onHitEleDmg.rate || Math.random() * 100 < wpn.onHitEleDmg.rate)) { let _oh = wpn.onHitEleDmg; if(!(window.AFK_RELIC_WEAPON_BRIDGE&&window.AFK_RELIC_WEAPON_BRIDGE.elementalDamage(player,target,_oh.dmg,_oh.ele,wpn)))target.curHp -= (window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,target,_oh.dmg,{nativeRefund:null,kind:'magic'}):_oh.dmg);   target.justHit = _oh.ele; mobWake(target); logCombat(`<span class="font-bold" style="color:${RELIC_ELE_COLOR[_oh.ele] || '#e2e8f0'};">\u9644\u52a0 ${_oh.dmg} \u9ede${RELIC_ELE_LABEL[_oh.ele] || ''}\u5c6c\u6027\u50b7\u5bb3\u3002</span>`, 'player-special'); }   
        
        if (target.curHp > 0 && wpn && wpn.frozenBonusDmg && target.st && target.st.freeze > 0) { target.curHp -= (window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,target,wpn.frozenBonusDmg,{nativeRefund:null,kind:'true'}):wpn.frozenBonusDmg); target.justHit = 'water'; mobWake(target); logCombat(`<span class="font-bold text-sky-300">\u3010${wpn.n}\u3011</span>\u5bd2\u6c23\u5171\u9cf4\uff0c\u5c0d\u51b0\u51cd\u76ee\u6a19\u8ffd\u52a0 ${wpn.frozenBonusDmg} \u9ede\u50b7\u5bb3\u3002`, 'player-special'); }
        
        if (target.curHp > 0) { let _whb = _relicWeakHitBonus(player); if (_whb > 0) { let _we = getWpnEle(player.eq.wpn, wpn); if (_we && _we !== 'none' && wpnEleMult(elementCounterMult(_we, target.e), player, player.eq.wpn, target.e) > 1)   { target.curHp -= (_whb=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,target,_whb,{nativeRefund:null,kind:'true'}):_whb)); target.justHit = _we; mobWake(target); logCombat(`<span class="font-bold text-amber-300">\u3010\u5f31\u9ede\u6d1e\u5bdf\u3011</span>\u64ca\u4e2d\u5c6c\u6027\u5f31\u9ede\uff0c\u984d\u5916\u9020\u6210 ${_whb} \u9ede\u50b7\u5bb3\u3002`, 'player-special'); } } }
        
        if (target.curHp > 0 && arrowData && arrowData.onHitEleDmg && (!arrowData.onHitEleDmg.rate || Math.random() * 100 < arrowData.onHitEleDmg.rate)) { let _ah = arrowData.onHitEleDmg; target.curHp -= (window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,target,_ah.dmg,{nativeRefund:null,kind:'magic'}):_ah.dmg); target.justHit = _ah.ele; mobWake(target); logCombat(`<span class="font-bold" style="color:${RELIC_ELE_COLOR[_ah.ele] || '#e2e8f0'};">\u3010${arrowData.n}\u3011</span>\u706b\u85e5\u70b8\u88c2\uff0c\u8ffd\u52a0 ${_ah.dmg} \u9ede${RELIC_ELE_LABEL[_ah.ele] || ''}\u5c6c\u6027\u50b7\u5bb3\u3002`, 'player-special'); }
        
        if (target.curHp > 0 && wpn && wpn.traumaProc && Math.random() * 100 < wpn.traumaProc.pct) {
            let _tp = wpn.traumaProc, _cur = (target._trauma && target._trauma.until > state.ticks) ? target._trauma.s : 0;
            target._trauma = { s: Math.min(_tp.maxStacks || 2, _cur + 1), dmg: _tp.dmg || 5, until: state.ticks + (_tp.dur || 6) * 10 };
            logCombat(`<span class="font-bold" style="color:#f87171;">\u3010${wpn.n}\u3011</span><span class="${getMobColor(target.lv)}">${target.n}</span> \u9677\u5165\u5275\u50b7\uff01\uff08\u53d7\u7269\u7406\u50b7\u5bb3 +${(_tp.dmg || 5) * target._trauma.s}·${_tp.dur || 6} \u79d2·${target._trauma.s} \u5c64\uff09`, 'player-special');
        }
        if (target.curHp > 0 && typeof relicCharmOnHit === 'function' && relicCharmOnHit(target)) return;
        if (target.curHp <= 0) killMob(mapState.targetIdx);
        else renderMobs();
    } else {
        if (typeof vfxMiss === 'function') vfxMiss(target);
        logCombat(`\u5c0d <span class="${getMobColor(target.lv)}">${target.n}</span> \u7684\u653b\u64ca\u672a\u547d\u4e2d\u3002`, 'miss');
    }

    
    rapidfireProc(arrowData);

    
    if (wpn && Math.random() * 100 < (player._forceComboRate != null ? player._forceComboRate : comboTriggerChance(player, wpn, player.eq && player.eq.wpn))) procCombo(target, true);
    
    
    if (result.hit && hasMastery('k_royal_magic') && Math.random() < 0.1) royalMagicFreeCast();   
    
    if (result && result.crit && hasMastery('d_crit')) procCombo(target);

    
    moonburstProc(target);

    
    wandLightArrowProc(target);

    
    magicStrikeProc(target);

    
    dragonStrikeProc();

    
    dragonSlayStrikeProc();

    
    if (result && result.hit && result.crit) grantCritFuryHaste(player, wpn);

    
    weaponSpellProc(target, !!result.hit);

    
    dragonExtraAttackProc(target);
}



function dragonStrikeProc() {
    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    if (!wpn || !wpn.dragonStrike) return;
    if (Math.random() * 100 >= wpn.dragonStrike) return;
    let targets = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead);
    if (!targets.length) return;
    logCombat(`<span class="font-bold" style="color:#fca5a5;text-shadow:0 0 6px #dc2626;">\u3010\u9f8d\u7684\u4e00\u64ca\u3011</span>\u528d\u4e2d\u7684\u9f8d\u9b42\u5486\u54ee\uff0c\u885d\u64ca\u8cab\u7a7f\u4e86\u6240\u6709\u6575\u4eba\uff01`, 'player-special');
    targets.forEach(m => {
        if (!m || m.curHp <= 0 || m._dead) return;
        let dmg = roll(3, Math.max(1, Math.floor(player.d.str || 1))) + 30;
        dmg = Math.max(1, Math.floor(dmg * fragileMult(m)));   
        dmg = Math.max(1, Math.floor(dmg * wpnEnFinalMult(player.eq.wpn)));   
        dmg = Math.max(1, Math.floor(dmg * rlFuryMult()));   
        window.__dmgDot&&window.__dmgDot(m);
        m.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,m,dmg,{kind:'melee'}):dmg));  
        if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, m, dmg);
        m.justHit = true;
        window.__dmgDot&&window.__dmgDot(m,'true',dmg);    
        mobWake(m);
        logCombat(`\u9f8d\u4e4b\u885d\u64ca\u547d\u4e2d <span class="${getMobColor(m.lv)}">${m.n}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u56fa\u5b9a\u50b7\u5bb3\u3002`, 'player');
        if (m.curHp <= 0) { let ri = mapState.mobs.findIndex(x => x && x.uid === m.uid); if (ri !== -1) killMob(ri); }
    });
    renderMobs();
}



function dragonSlayStrikeProc() {
    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    if (!wpn || !wpn.dragonSlayStrike) return;
    let cfg = wpn.dragonSlayStrike;
    if (Math.random() * 100 >= (cfg.rate || 15)) return;
    let targets = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead);
    if (!targets.length) return;
    let statSum = Math.max(1, Math.floor((player.d.str || 0) + (player.d.dex || 0) + (player.d.con || 0)));
    logCombat(`<span class="font-bold" style="color:#fbbf24;text-shadow:0 0 8px #d97706;">\u3010\u6ec5\u9f8d\u7684\u4e00\u64ca\u3011</span>\u7526\u9192\u7684\u9f8d\u9b42\u767c\u51fa\u5486\u54ee\uff0c\u65ac\u64ca\u6495\u88c2\u4e86\u6230\u5834\uff01`, 'player-special');
    targets.forEach(m => {
        if (!m || m.curHp <= 0 || m._dead) return;
        let dmg = roll(cfg.dice || 5, statSum) + (cfg.flat || 60);
        let _isDragon = (m.race || '') === '\u9f8d';
        if (_isDragon) dmg *= (cfg.dragonMult || 3);
        dmg = Math.max(1, Math.floor(dmg * fragileMult(m)));   
        dmg = Math.max(1, Math.floor(dmg * rlFuryMult()));   
        window.__dmgDot&&window.__dmgDot(m);
        m.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,m,dmg,{kind:'melee'}):dmg));  
        if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, m, dmg);
        m.justHit = true;
        window.__dmgDot&&window.__dmgDot(m,'true',dmg);    
        mobWake(m);
        logCombat(`\u6ec5\u9f8d\u65ac\u64ca\u547d\u4e2d <span class="${getMobColor(m.lv)}">${m.n}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u56fa\u5b9a\u50b7\u5bb3${_isDragon ? '\uff08\u5c60\u9f8d ×3!\uff09' : ''}\u3002`, 'player');
        if (m.curHp <= 0) { let ri = mapState.mobs.findIndex(x => x && x.uid === m.uid); if (ri !== -1) killMob(ri); }
    });
    renderMobs();
}

function critFuryDurationTicks(seconds) {
    return (seconds || 5) * 10;
}

function grantCritFuryHaste(p, wpn) {
    if (!wpn || !wpn.critFuryHaste) return;
    let _was = (p._fangFuryUntil || 0) > state.ticks;
    p._fangFuryUntil = state.ticks + critFuryDurationTicks(wpn.critFuryHaste.sec);
    if (!_was) { calcStats(); logCombat(`<span class="font-bold" style="color:#c4b5fd;">\u3010${wpn.n}\u3011</span>\u55dc\u8840\u7684\u92f8\u9f52\u8208\u596e\u986b\u52d5\uff0c\u653b\u64ca\u901f\u5ea6 +${wpn.critFuryHaste.pct || 30}%\uff08${wpn.critFuryHaste.sec || 5} \u79d2\uff09\uff01`, 'player-special'); }
}



const STORM_BUFF_SKILLS = ['sk_blizzard_storm', 'sk_fire_prison'];
const STORM_ELE_GLOW = { fire: '#fca5a5;text-shadow:0 0 6px #dc2626', water: '#a5f3fc;text-shadow:0 0 6px #38bdf8', wind: '#67e8f9;text-shadow:0 0 6px #06b6d4', earth: '#fcd34d;text-shadow:0 0 6px #b45309', none: '#d8b4fe;text-shadow:0 0 6px #a855f7' };


function stormBuffTick(sk, noMageBonus) {
    if (!sk) return;
    let targets = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead);
    if (!targets.length) return;
    let mageDmgMult = 1.0;
    let dice = sk.dmgDice || [1, 10];
    let canFreeze = (sk.freezeHitOff !== undefined);
    let glow = STORM_ELE_GLOW[sk.ele] || STORM_ELE_GLOW.none;
    let dmgLog = [], frozeLog = [];
    targets.forEach((t, _illusionIdx) => {
        if (t.curHp <= 0) return;
        let isCrit = Math.random() * 100 < (player.d.magicCrit || 0);
        let critMult = isCrit ? (1 + (player.d.magicCritDmg || 0) / 100) : 1.0;
        let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
        let mrFactor = mrMult(effMr);
        let baseRoll = sk.multiDmg ? sk.multiDmg.reduce((s, seg) => s + roll(seg[0], seg[1]), 0) : roll(dice[0], dice[1]);   
        let spCoef = magicDamageCoef(player.d, magicAttrDefense(t, sk.ele || 'none'), sk.tier);
        let core = magicBaseDamage(baseRoll, player.d, sk.dmgBase || 0, true) * spCoef * critMult;
        let d = Math.floor(core * mrFactor);
        d = Math.max(1, Math.floor(Math.max(1, d) * elementCounterMult(sk.ele, t.e)));   
        d = Math.floor(d * mageDmgMult);
        if (sk.n === '\u706b\u7262' && player.eq && player.eq.armor && (DB.items[player.eq.armor.id] || {}).firePrisonMult) d = d * DB.items[player.eq.armor.id].firePrisonMult;   
        d = Math.max(1, Math.floor(d * rlFuryMult()));   
        d = Math.max(1, Math.floor(d * fragileMult(t) * wpnEnFinalMult(player.eq && player.eq.wpn)));    
        d = illusionMagicDmg(d, true, _illusionIdx === 0); t.curHp -= (d=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,d,{kind:'dot'}):d));   t.justHit = (sk.ele && sk.ele !== 'none') ? sk.ele : 'magic'; if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, t, d); mobWake(t);   
        dmgLog.push(`<span class="${getMobColor(t.lv)}">${t.n}</span> ${d}${isCrit ? '(\u7206)' : ''}`);
        if (t.curHp <= 0) {
            let ri = mapState.mobs.findIndex(x => x && x.uid === t.uid); if (ri !== -1) killMob(ri);
        } else if (canFreeze && !(t.boss && BOSS_IMMUNE.includes('freeze')) && abnormalMagicHit(t, 20, sk.freezeHitOff)) {   
            if (!t.st) t.st = newMobStatus();
            t.st.freeze = 60;   
            frozeLog.push(`<span class="${getMobColor(t.lv)}">${t.n}</span>`);
        }
    });
    if (dmgLog.length) logCombat(`<span class="font-bold" style="color:${glow};">\u3010${sk.n}\u3011</span>${dmgLog.join('\u3001')}`, 'dot');   
    if (frozeLog.length) logCombat(`<span class="text-sky-300 font-bold">${sk.n}</span> \u51b0\u51cd\u4e86 ${frozeLog.join('\u3001')}\uff01`, 'magic');
    if (!state.ff) renderMobs();
}



const ELE_CN = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730', none: '\u7121' };

function applyWeaponProcPoison(target, pp, finalMult, src) {
    if (!pp) return;
    if (Math.random() * 100 >= (pp.rate || 2)) return;
    let t = (target && target.curHp > 0) ? target : null;
    if (!t) { let alive = mapState.mobs.filter(m => m && m.curHp > 0); if (!alive.length) return; t = alive[Math.floor(Math.random() * alive.length)]; }
    if (!t.st) t.st = newMobStatus();
    if (!(window.__afkDebuffAllOff || typeof abnormalMagicHit !== 'function' || abnormalMagicHit(t))) return;    
    let _pd = Math.max(1, Math.floor(roll(pp.dmg[0], pp.dmg[1]) * (finalMult || 1)));   
    
    
    
    t.st.poison = Math.max(t.st.poison || 0, (pp.dur || 15) * 10);
    t.st.poisonTick = Math.min(t.st.poisonTick || 999, (pp.tick || 3) * 10);
    t.st.poisonStacks = Math.max(1, t.st.poisonStacks || 0);
    t.st.poisonUnit = Math.max(t.st.poisonUnit || 0, _pd);
    t.st.poisonDmg = t.st.poisonUnit * t.st.poisonStacks;
    t.st.poisonSrc = src || 'player';   
    mobWake(t);
    
}

function applyWeaponBurstPoison(target, cfg, en, finalMult, src) {
    if (!cfg) return;
    let rate = (cfg.rateBase != null ? cfg.rateBase : 1) + (cfg.ratePerEn != null ? cfg.ratePerEn : 1) * (en || 0);
    if (Math.random() * 100 >= rate) return;
    let t = (target && target.curHp > 0) ? target : null;
    if (!t) { let alive = mapState.mobs.filter(m => m && m.curHp > 0); if (!alive.length) return; t = alive[Math.floor(Math.random() * alive.length)]; }
    let _bd = Math.max(1, Math.floor(100 * (finalMult || 1)));   
    t._burstPoison = { dmg: _bd, left: 50, src: src || 'player' };   
    mobWake(t);
    logCombat(`<span class="font-bold" style="color:#a3e635;text-shadow:0 0 6px #65a30d;">\u3010\u731b\u7206\u5287\u6bd2\u3011</span><span class="${getMobColor(t.lv)}">${t.n}</span> \u9677\u5165\u731b\u7206\u5287\u6bd2\uff08\u6bcf\u79d2 ${_bd} \u771f\u50b7\uff0c5 \u79d2\uff09\u3002`, 'player');
}

let _FIRE_PROC_POOL = null;
function _fireProcPool() {
    if (!_FIRE_PROC_POOL) _FIRE_PROC_POOL = Object.keys(DB.skills).filter(function(id){ let s = DB.skills[id]; return s && s.type === 'atk' && s.ele === 'fire' && (s.dmgDice || s.multiDmg) && !s.summon; });
    return _FIRE_PROC_POOL;
}


function applyAttrMagicBuff(owner, skId, sourceLabel) {
    let sk = DB.skills[skId];
    if (!owner || !sk || sk.type !== 'buff') return;
    owner.buffs = owner.buffs || {};
    let otherId = skId === 'sk_holy_dash' ? 'sk_elf_winddash' : (skId === 'sk_elf_winddash' ? 'sk_holy_dash' : null);
    let changed = !(owner.buffs[skId] > 0) || !!(otherId && owner.buffs[otherId] > 0);
    if (typeof applyMoveDashBuffMutex === 'function') applyMoveDashBuffMutex(owner, skId);
    else if (otherId) owner.buffs[otherId] = 0;
    owner.buffs[skId] = sk.dur || 1;
    if (owner === player && changed && typeof calcStats === 'function') calcStats();
    if (changed) logCombat(`<span class="font-bold text-yellow-300">\u3010${sourceLabel}·${sk.n}\u3011</span>\u6b66\u5668\u9b54\u6cd5\u767c\u52d5\u3002`, 'player-special');
}
function playerAttrMagicProc(target, inst, wpn) {
    let proc = (typeof getAttrMagicProc === 'function') ? getAttrMagicProc(inst) : null;
    if (proc && proc.star >= 5 && typeof window.__afkAttr5 === 'function') { window.__afkAttr5(target, inst, wpn, proc); return; }    
    if (!proc || Math.random() * 100 >= proc.rate) return;
    let sk = DB.skills[proc.skId];
    if (!sk) return;
    if (sk.type === 'buff') { applyAttrMagicBuff(player, proc.skId, wpn.n); return; }
    let t = (target && target.curHp > 0) ? target : null;
    if (!t) { let alive = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead); if (alive.length) t = alive[Math.floor(Math.random() * alive.length)]; }
    if (t) procFreeMagicSkill(t, proc.skId, capWpnEn(inst.en), false, wpn);
}

function applyWeaponProcStatusSkill(target, cfg) {
    if (!cfg) return;
    if (Math.random() * 100 >= (cfg.rate || 10)) return;
    let t = (target && target.curHp > 0) ? target : null;
    if (!t) { let alive = mapState.mobs.filter(m => m && m.curHp > 0); if (!alive.length) return; t = alive[Math.floor(Math.random() * alive.length)]; }
    let sk = DB.skills[cfg.skId];
    if (!sk || !sk.status) return;
    applyMobStatus(t, sk.status, sk.n);
}



function applyWeaponProcStatus(target, cfg, srcName) {
    if (!cfg || !cfg.kind) return;
    if (Math.random() * 100 >= (cfg.rate || 0)) return;
    let t = (target && target.curHp > 0) ? target : null;
    if (!t) { let alive = mapState.mobs.filter(m => m && m.curHp > 0); if (!alive.length) return; t = alive[Math.floor(Math.random() * alive.length)]; }
    applyMobStatus(t, { kind: cfg.kind, dur: cfg.dur || 6 }, srcName || (STATUS_NAME && STATUS_NAME[cfg.kind]) || '');
}










function offhandInstakillProc(inst, def, target) {
    if (!def || !target || target.curHp <= 0) return false;
    if (def.procInstakill) {
        let _pk = def.procInstakill, _thp = target.hp || 1;
        if ((!_pk.maxLv || target.lv <= _pk.maxLv) && (!_pk.hpBelow || target.curHp <= Math.max(1, Math.floor((target.hp || 1) * _pk.hpBelow))) && tryInstakill(target, { p: _pk.p, tag: _pk.tag || null }, def.n, mapState.targetIdx)) {
            if (_pk.healPct) { (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(player,Math.max(1, Math.floor(_thp * _pk.healPct)),def) : (player.hp = Math.min(player.mhp, player.hp + Math.max(1, Math.floor(_thp * _pk.healPct)))))  ; updateUI(); }
            return true;
        }
    }
    if (def.stoneInstakill && target.st && target.st.stone > 0 && tryInstakill(target, { p: 1, tag: null }, def.n, mapState.targetIdx)) return true;
    return false;
}

function offhandDmgMods(def, target, dmg) {
    if (!def) return dmg;
    if (def.selfBreakProc && Math.random() < 0.03) { dmg = Math.max(1, Math.floor(dmg * 1.5)); if (player.statuses) player.statuses.broken = (def.selfBreakProc.dur || 5) * 10; }   
    if (def.eleBonusDmg && target.e === def.eleBonusDmg.ele) dmg += (def.eleBonusDmg.add || 0);   
    return dmg;
}

function offhandAfterHit(inst, def, target, dmg) {
    if (!def) return;
    if (def.procHealFlat && dmg > 0 && Math.random() * 100 < def.procHealFlat.rate) { (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(player,def.procHealFlat.hp,def) : (player.hp = Math.min(player.mhp, player.hp + def.procHealFlat.hp)))  ; logCombat(`<span class="text-emerald-300 font-bold">\u3010${def.n}\u3011</span>\u6062\u5fa9\u4e86 ${def.procHealFlat.hp} \u9ede HP\u3002`, 'heal'); }   
    if (def.procBurn && target.curHp > 0 && (def.procBurn.magicHit ? abnormalMagicHit(target) : (!def.procBurn.rate || Math.random() * 100 < def.procBurn.rate))) target._burnDot = { left: (def.procBurn.dur || 6) * 10, dmg: def.procBurn.dmg || 10, tick: (def.procBurn.tick || 1) * 10 };   
    if (target.curHp > 0 && def.onHitEleDmg && (!def.onHitEleDmg.rate || Math.random() * 100 < def.onHitEleDmg.rate)) { let _oh = def.onHitEleDmg; if(!(window.AFK_RELIC_WEAPON_BRIDGE&&window.AFK_RELIC_WEAPON_BRIDGE.elementalDamage(player,target,_oh.dmg,_oh.ele,def)))target.curHp -= (window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,target,_oh.dmg,{kind:'magic'}):_oh.dmg);     target.justHit = _oh.ele; mobWake(target); logCombat(`<span class="font-bold" style="color:${RELIC_ELE_COLOR[_oh.ele] || '#e2e8f0'};">\u9644\u52a0 ${_oh.dmg} \u9ede${RELIC_ELE_LABEL[_oh.ele] || ''}\u5c6c\u6027\u50b7\u5bb3\u3002</span>`, 'player-special'); }   
}




function weaponSpellProc(target, attackHit, instOverride) {
    
    if (!instOverride) {
        let _dl = player.eq.doll ? DB.items[player.eq.doll.id] : null;
        if (_dl) {
            if (_dl.procBonusDmg && target && target.curHp > 0 && Math.random() * 100 < _dl.procBonusDmg.rate) {
                let _add = _dl.procBonusDmg.dmg;
                target.curHp -= (_add=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,target,_add,{kind:'true'}):_add));   target.justHit = target.justHit || 'phys'; mobWake(target);
                logCombat(`<span class="font-bold text-amber-300">\u3010${_dl.n}\u3011</span>\u984d\u5916\u9020\u6210 ${_add} \u9ede\u50b7\u5bb3\u3002`, 'player-special');
                let _ri = mapState.mobs.findIndex(m => m && m.uid === target.uid);
                if (target.curHp <= 0) { if (_ri !== -1) killMob(_ri); } else if (!state.ff) renderMobs();
            }
            if (_dl.procPoisonRate) applyWeaponProcPoison(target, { rate: _dl.procPoisonRate, dmg: [2, 5], dur: 10, tick: 3 }, wpnEnFinalMult(player.eq.wpn));
            if (_dl.procSkill && Math.random() * 100 < (_dl.procRateBase || 1)) {
                let _t2 = (target && target.curHp > 0) ? target : null;
                if (!_t2) { let _al = mapState.mobs.filter(m => m && m.curHp > 0); if (_al.length) _t2 = _al[Math.floor(Math.random() * _al.length)]; }
                if (_t2) procFreeMagicSkill(_t2, _dl.procSkill, 0, false, _dl);
            }
        }
    }
    let inst = instOverride || player.eq.wpn;
    let wpn = inst ? DB.items[inst.id] : null;
    if (!wpn) return;
    playerAttrMagicProc(target, inst, wpn);   
    if (wpn.procPoison) applyWeaponProcPoison(target, wpn.procPoison, wpnEnFinalMult(inst));   
    if (wpn.procBurstPoison) applyWeaponBurstPoison(target, wpn.procBurstPoison, capWpnEn(inst.en), wpnEnFinalMult(inst));   
    if (wpn.procStatusSkill) applyWeaponProcStatusSkill(target, wpn.procStatusSkill);   
    if (wpn.procStatus) applyWeaponProcStatus(target, wpn.procStatus, wpn.n);   
    
    if (window.AFK_RELIC_WEAPON_BRIDGE && window.AFK_RELIC_WEAPON_BRIDGE.healingSpell(player,wpn,attackHit)) {} else if (wpn.procHealSkill && attackHit && Math.random()*100<(wpn.procHealSkill.rate||5)) {  
        let _hs = DB.skills[wpn.procHealSkill.skId];
        if (_hs && typeof rollHealingSpell === 'function') {
            let _hc = (typeof healBeneficiaries === 'function') ? healBeneficiaries() : [player];
            let _ht = 0, _hn = 0;
            _hc.forEach(c => {
                let _b = (typeof _supHp === 'function') ? _supHp(c) : (c === player ? player.hp : (c.curHp != null ? c.curHp : c.hp));
                let _h = rollHealingSpell(_hs, player.d, player, c);
                if (typeof _supHeal === 'function') _supHeal(c, _h); else if (c === player) player.hp = Math.min(player.mhp, player.hp + _h); else if (c.curHp != null) c.curHp = Math.min(c.mhp, (c.curHp || 0) + _h); else c.hp = Math.min(c.mhp, (c.hp || 0) + _h);
                let _a = (typeof _supHp === 'function') ? _supHp(c) : (c === player ? player.hp : (c.curHp != null ? c.curHp : c.hp));
                _ht += Math.max(0, _a - _b); _hn++;
            });
            logCombat(`<span class="font-bold text-emerald-300">\u3010${wpn.n}\u3011</span>\u932b\u6756\u9cf4\u97ff\uff0c\u89f8\u767c ${_hs.n}\uff01\u6cbb\u7652\u5168\u968a ${_hn} \u540d\u6210\u54e1\uff0c\u5171\u6062\u5fa9 ${_ht} \u9ede HP\u3002`, 'heal');
            updateUI();
        }
    }
    
    if (wpn.procDualSkill && Math.random() * 100 < (wpn.procDualSkill.rate || 25)) {
        let _dt = (target && target.curHp > 0) ? target : null;
        if (!_dt) { let _da = mapState.mobs.filter(m => m && m.curHp > 0); if (_da.length) _dt = _da[Math.floor(Math.random() * _da.length)]; }
        if (_dt) {
            if (window.AFK_RELIC_WEAPON_BRIDGE && window.AFK_RELIC_WEAPON_BRIDGE.enabled() && wpn.relicDualSpellMult) { window.AFK_RELIC_WEAPON_BRIDGE.dualSpell(_dt,wpn,null,wpn.relicDualSpellMult,false); } else {
            let _pd = wpn.procDualSkill, _tot = 0;  
            let _effMr = (_dt.st && _dt.st.mrhalf > 0) ? (_dt.mr / 2) : _dt.mr;
            let _mrF = mrMult(_effMr);
            _pd.parts.forEach(pt => {
                let _co = weaponMagicDamageCoef(player.d, wpn, _dt, pt[2] || 'none');   
                let _dd = Math.max(1, Math.floor(roll(pt[0], pt[1]) * _co * _mrF));
                _dd = Math.max(1, Math.floor(_dd * elementCounterMult(pt[2] || 'none', _dt.e)));
                _tot += _dd;
            });
            _tot = (typeof window.__afkIlluWpnFix === 'function' && window.__afkIlluWpnFix()) ? illusionMagicDmg(_tot, true) : _tot;     _dt.curHp -= (_tot=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,_dt,_tot,{kind:'magic'}):_tot)); _dt.justHit = 'fire'; mobWake(_dt); if (typeof playSpellFx === 'function') { try { playSpellFx(_pd.skn || '\u71be\u7130\u5730\u88c2\u8853', _dt); } catch (e) {} }   
            logCombat(`<span class="font-bold" style="color:#fb923c;text-shadow:0 0 6px #ea580c;">\u3010${_pd.skn}\u3011</span>\u5730\u706b\u540c\u5d29\uff0c\u5c0d <span class="${getMobColor(_dt.lv)}">${_dt.n}</span> \u9020\u6210 ${_tot} \u9ede\u50b7\u5bb3\u3002`, 'player-special');
            let _di2 = mapState.mobs.findIndex(m => m && m.uid === _dt.uid);
            if (_dt.curHp <= 0) { if (_di2 !== -1) killMob(_di2); } else if (!state.ff) renderMobs();
            }  
        }
    }
    
    if (wpn.procFireSkillRate && Math.random() * 100 < wpn.procFireSkillRate) {
        let _ft = (target && target.curHp > 0) ? target : null;
        if (!_ft) { let _fa = mapState.mobs.filter(m => m && m.curHp > 0); if (_fa.length) _ft = _fa[Math.floor(Math.random() * _fa.length)]; }
        let _fp = _fireProcPool();
        if (_ft && _fp.length) procFreeMagicSkill(_ft, _fp[Math.floor(Math.random() * _fp.length)], capWpnEn(inst.en), false, wpn);
    }
    
    if (wpn.redSpecter || wpn.blueSpecter) {
        let _en = capWpnEn(inst.en);
        if (wpn.redSpecter && Math.random() * 100 < (4 + _en)) {
            let t = (target && target.curHp > 0) ? target : null;
            if (!t) { let _al = mapState.mobs.filter(m => m && m.curHp > 0); if (_al.length) t = _al[Math.floor(Math.random() * _al.length)]; }
            if (t) {
                let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
                let core = magicBaseDamage(roll(4, 10), player.d, 0, true) * weaponMagicDamageCoef(player.d, wpn, t, 'water') * enhanceWpnFinalMult(_en, wpn);
                let dmg = Math.floor(core * mrMult(effMr));
                dmg = Math.max(1, Math.floor(Math.max(1, dmg) * fragileMult(t) * elementCounterMult('water', t.e)));   
                if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
                dmg = illusionMagicDmg(dmg, true);   
                let _hl = Math.floor(dmg * 0.10);
                t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,dmg,{kind:'magic'}):dmg)); t.justHit = 'water'; mobWake(t);
                player.hp = Math.min(player.mhp, player.hp + _hl);
                logCombat(`<span class="font-bold" style="color:#f87171;text-shadow:0 0 6px #dc2626;">\u3010\u7d05\u60e1\u9748\u9006\u8972\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${dmg} \u9ede\u6c34\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\uff0c\u6062\u5fa9 ${_hl} \u9ede HP\u3002`, 'player-special');
                let _ri = mapState.mobs.findIndex(m => m && m.uid === t.uid);
                if (t.curHp <= 0) { if (_ri !== -1) killMob(_ri); } else if (!state.ff) renderMobs();
                updateUI();
            }
        }
        if (wpn.blueSpecter && Math.random() * 100 < (4 + _en)) {
            let _mp = rollDice(3, 6);
            player.mp = Math.min(player.mmp, player.mp + _mp);
            logCombat(`<span class="font-bold" style="color:#60a5fa;text-shadow:0 0 6px #2563eb;">\u3010\u85cd\u60e1\u9748\u596a\u9b54\u3011</span>\u596a\u53d6\u9b54\u529b\uff0c\u6062\u5fa9 ${_mp} \u9ede MP\u3002`, 'player-special');
            updateUI();
        }
    }
    
    if (wpn.procSkill2 && wpn.procSkill2.skId && !(wpn.relic && state.ticks < (player._relicProc2Icd || 0)) && Math.random() * 100 < (wpn.procSkill2.rate || 5)) {
        if (wpn.relic) player._relicProc2Icd = state.ticks + 5;    
        let _t2 = (target && target.curHp > 0) ? target : null;
        if (!_t2) { let _al2 = mapState.mobs.filter(m => m && m.curHp > 0); if (_al2.length) _t2 = _al2[Math.floor(Math.random() * _al2.length)]; }
        if (_t2) procFreeMagicSkill(_t2, wpn.procSkill2.skId, capWpnEn(inst.en), false, wpn);
    }
    if (!wpn.spellProc && !wpn.procSkill) return;
    
    
    if (wpn.procOnHit && !attackHit) return;
    let en = capWpnEn(inst.en);
    if (wpn.relic && state.ticks < (player._relicProcIcd || 0)) return;    
    if (Math.random() * 100 >= ((wpn.procRateBase || 1) + (wpn.procRatePerEn != null ? wpn.procRatePerEn : 1) * en)) return;
    if (wpn.relic) player._relicProcIcd = state.ticks + 5;   
    let t = (target && target.curHp > 0) ? target : null;
    if (!t) {
        let alive = mapState.mobs.filter(m => m && m.curHp > 0);
        if (!alive.length) return;
        t = alive[Math.floor(Math.random() * alive.length)];
    }
    
    let _spEff = wpn.spellProc;
    if (_spEff && player.eq.shield) {
        let _jshd = DB.items[player.eq.shield.id];
        if (_jshd && _jshd.judgmentThunder && _jshd.judgmentThunder.requireWpn === inst.id) _spEff = _jshd.judgmentThunder;
    }
    if (_spEff) procWeaponSpell(t, _spEff, en);
    else if (wpn.procSkill) procFreeMagicSkill(t, wpn.procSkill, en, false, wpn);   
}

function consumeStrawCurse(m) {
    if (!m || m.curHp <= 0 || !m.st || !(m.st.strawCurse > 0)) return;
    m.st.strawCurse--;
    let _cardStraw=window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,m,80,{nativeRefund:'terror',kind:'magic'}):80; m.curHp -= _cardStraw; if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(m, _cardStraw, 'magic');     m.justHit = 'water'; mobWake(m);
    logCombat(`<span class="font-bold" style="color:#60a5fa;">\u3010\u8a5b\u5492\u7a3b\u8349\u4eba\u3011</span>\u5c0d <span class="${getMobColor(m.lv)}">${m.n}</span> \u984d\u5916\u9020\u6210 80 \u9ede\u6c34\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\u3002`, 'player-special');
    if (m.curHp <= 0) { let ri = mapState.mobs.findIndex(x => x && x.uid === m.uid); if (ri !== -1) killMob(ri); }
}

function equipSkillDmgMult(sk, skId, who) {
    let _w = who || player;   
    let m = 1; if (!_w || !_w.eq) return m;
    for (let k in _w.eq) { let e = _w.eq[k]; if (!e) continue; let dd = DB.items[e.id]; if (!dd || !dd.skillDmgMult) continue; let v = dd.skillDmgMult[skId] || (sk && sk.n && dd.skillDmgMult[sk.n]); if (v) m *= v; }
    return m;
}

function procFreeMagicSkill(t, skId, en, areaHit, sourceItem, illusionRecoverMp) {
    let sk = DB.skills[skId];
    if (!sk || !t || t.curHp <= 0) return;
    if (sk.reqJustice && typeof pvpIsJustice === 'function' && !pvpIsJustice()) return;   
    if (sk.target === 'all' && !areaHit) {
        let uids = (window.giranArea||((w,l)=>l))(player, mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead), 'magic').map(m => m.uid);   
        uids.forEach((uid, i) => {
            let mob = mapState.mobs.find(m => m && m.uid === uid && m.curHp > 0 && !m._dead);
            if (mob) procFreeMagicSkill(mob, skId, en, true, sourceItem, i === 0);
        });
        return;
    }
    
    
    
    if (sk.instakill && typeof tryInstakill === 'function') {
        let _ik = sk.instakill;
        let _ikOk = !t.boss && (!_ik.tag || (typeof mobHasTag === 'function' && mobHasTag(t, _ik.tag)));
        if (_ikOk && typeof playSpellFx === 'function') { try { playSpellFx(sk.n, t); } catch (e) {} }
        let _ikIdx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
        if (_ikIdx !== -1 && tryInstakill(t, _ik, sk.n, _ikIdx)) return;
        if (!sk.multiDmg && !sk.dmgDice) return;   
    }
    let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
    let mrFactor = mrMult(window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.spellMr(player,sourceItem,skId,effMr) : effMr);  
    let isCrit = Math.random() * 100 < player.d.magicCrit;
    let spCoef = (sourceItem && sourceItem.type === 'wpn')
        ? weaponMagicDamageCoef(player.d, sourceItem, t, sk.ele || 'none')
        : magicDamageCoef(player.d, magicAttrDefense(t, sk.ele || 'none'), sk.tier);
    let mageDmgMult = (typeof window !== 'undefined' && window.__afkSpellMult) || 1.0;    
    let critMult = isCrit ? (1 + player.d.magicCritDmg / 100) : 1.0;
    let dmgArray = sk.multiDmg || (sk.dmgDice ? [[sk.dmgDice[0], sk.dmgDice[1]]] : []);
    let total = 0;
    dmgArray.forEach((dc, idx) => {
        let isLastHit = idx === dmgArray.length - 1;
        let core = magicBaseDamage(roll(dc[0], dc[1]), player.d, isLastHit ? (sk.dmgBase || 0) : 0, isLastHit) * spCoef * critMult;   
        let d = Math.floor(core * mrFactor);
        d = Math.max(1, Math.floor(Math.max(1, d) * elementCounterMult(sk.ele, t.e)));   
        d = Math.max(1, Math.floor(d * consumeWetMult(t, sk.ele)));   
        d = Math.floor(d * mageDmgMult);
        d = Math.max(1, Math.floor(d * rlFuryMult()));   
        
        total += Math.max(1, Math.floor(d * fragileMult(t)));
    });
    total = Math.floor(total * enhanceWpnFinalMult(en, (sourceItem && sourceItem.type === 'wpn') ? sourceItem : (player.eq.wpn && DB.items[player.eq.wpn.id])));   
    if (total > 0) total = Math.max(1, Math.floor(total * equipSkillDmgMult(sk, skId)));   
    if (total > 0) total = illusionMagicDmg(total, true, illusionRecoverMp !== false);   
    if (total > 0) {
        if (window.AFK_RELIC_RUNTIME) total=window.AFK_RELIC_RUNTIME.spellDamage(player,t,total,sk,{skillId:skId,origin:'proc'}); t.curHp -= (total=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,total,{nativeRefund:'terror',kind:'magic'}):total));     if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, total, 'magic'); t.justHit = (sk.ele && sk.ele !== 'none') ? sk.ele : 'magic'; t._spellHurt = true; mobWake(t); if(window.AFK_RELIC_WEAPON_BRIDGE)window.AFK_RELIC_WEAPON_BRIDGE.nativeSpellAfter(t,total,'magic'); if(player.dead){return;}     
        if(typeof playSpellFx === 'function') { try { playSpellFx(sk.n, t); } catch(e){} }   
        if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
        logCombat(`<span class="font-bold" style="color:#93c5fd;text-shadow:0 0 6px #2563eb;">\u3010${sk.n}\u3011</span>\u984d\u5916\u65bd\u653e\uff0c\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 <span class="${isCrit ? 'text-yellow-500 font-bold' : 'text-cyan-300'}">${total}</span> \u9ede\u50b7\u5bb3${isCrit ? '\uff08\u7206\u64ca!\uff09' : ''}\u3002`, 'player-special');
        if (sk.lifesteal) { let _h = Math.min(total, player.mhp - player.hp); if (_h > 0) { if(window.AFK_RELIC_RUNTIME) _h=window.AFK_RELIC_RUNTIME.procHeal(player,_h);else player.hp+=_h;   logCombat(`\u4f60\u5438\u53d6\u4e86 ${_h} \u9ede\u751f\u547d\u3002`, 'heal'); } }   
    }
    if (t.curHp > 0 && sk.freeze) applyMobStatus(t, { kind: 'freeze', pbase: sk.freeze, dur: 6 }, sk.n);
    if (t.curHp > 0 && sk.status) applyMobStatus(t, sk.status, sk.n, spCoef);
    if (t.curHp <= 0) { let ri = mapState.mobs.findIndex(x => x && x.uid === t.uid); if (ri !== -1) killMob(ri); }
    else if (!state.ff) renderMobs();
}





 

function statusResistanceFromRoll(kind, immune, percent, poisonImmune, roll) {
    let pct = immune ? 100 : Math.min(100, Number(percent) || 0);
    if (kind === 'poison' && poisonImmune) return true;
    return pct > 0 && (Number(roll) || 0) * 100 < pct;
}
function playerStatusResisted(kind) {
    let immF = { freeze: 'immFreeze', stun: 'immStun', paralyze: 'immParalyze', sleep: 'immSleep', slow: 'immSlow', poison: 'immPoison', burn: 'immBurn', blind: 'immBlind' }[kind];   
    let resF = { freeze: 'freezeResist', stun: 'stunResist', paralyze: 'paralyzeResist', sleep: 'sleepResist', slow: 'slowResist', poison: 'poisonResist' }[kind];
    
    
    
    let pct = window.LineageTalents && window.LineageTalents.has(player,'defense','N3',2) ? 2 : 0, imm = false;
    WEIGHT_COUNT_SLOTS.forEach(k => {
        let e = player.eq[k]; if (!e) return; let dd = DB.items[e.id]; if (!dd) return;
        if (immF && dd[immF]) imm = true;
        if (resF && dd[resF]) pct += dd[resF];
        if (dd.abnormalResist) pct += dd.abnormalResist;
    });
    if (kind === 'stun' && player.skills && player.skills.includes('sk_royal_kingguard')) pct += 20;   
    let poisonImmune = kind === 'poison' && player.d && player.d.immPoison;   
    let effectivePct = imm ? 100 : Math.min(100, pct);
    let randomRoll = (!poisonImmune && effectivePct > 0) ? Math.random() : 0;   
    return statusResistanceFromRoll(kind, imm, pct, !!poisonImmune, randomRoll);
}

function allyStatusResisted(ally, kind) {
    let immF = { freeze: 'immFreeze', stun: 'immStun', paralyze: 'immParalyze', sleep: 'immSleep', slow: 'immSlow', poison: 'immPoison', burn: 'immBurn', blind: 'immBlind' }[kind];   
    let resF = { freeze: 'freezeResist', stun: 'stunResist', paralyze: 'paralyzeResist', sleep: 'sleepResist', slow: 'slowResist', poison: 'poisonResist' }[kind];
    
    let pct = 0, imm = false;
    WEIGHT_COUNT_SLOTS.forEach(k => {
        let e = ally.eq && ally.eq[k]; if (!e) return; let dd = DB.items[e.id]; if (!dd) return;
        if (immF && dd[immF]) imm = true;
        if (resF && dd[resF]) pct += dd[resF];
        if (dd.abnormalResist) pct += dd.abnormalResist;
    });
    if (kind === 'stun' && ally.skills && ally.skills.includes('sk_royal_kingguard')) pct += 20;   
    let poisonImmune = kind === 'poison' && ally.d && ally.d.immPoison;
    let effectivePct = imm ? 100 : Math.min(100, pct);
    let randomRoll = (!poisonImmune && effectivePct > 0) ? Math.random() : 0;
    return statusResistanceFromRoll(kind, imm, pct, !!poisonImmune, randomRoll);
}
function raceDrStep(multiplier, percent) {
    return multiplier * (1 - (percent || 0) / 100);
}

function raceDrMult(entity, mob) {
    if (!entity || !entity.eq || !mob || !mob.race) return 1;
    let m = 1;
    for (let k in entity.eq) { let e = entity.eq[k]; if (!e) continue; let dd = DB.items[e.id]; if (!dd || !dd.raceDr) continue; if (dd.raceDr.race === mob.race) m = raceDrStep(m, dd.raceDr.pct); }
    return m;
}


function antHelperDrMult() { return 1 - Math.min(20, player._antHelperDr || 0) / 100; }
function dotMpRefundAmount(damage, percent) {
    return Math.max(1, Math.floor(damage * percent / 100));
}

function dotMpRefundTo(entity, dmg) {
    if (!entity || !entity.eq || !(dmg > 0)) return;
    let pct = 0;
    for (let k in entity.eq) { let e = entity.eq[k]; if (!e) continue; let dd = DB.items[e.id]; if (dd && dd.dotMpRefund) pct = Math.max(pct, dd.dotMpRefund); }
    if (!pct) return;
    let _mp = dotMpRefundAmount(dmg, pct);
    if (entity === player) player.mp = Math.min(player.mmp || 0, (player.mp || 0) + _mp);
    else entity.mp = Math.min(entity.mmp || 0, (entity.mp || 0) + _mp);
}

function dollDamageAfterReductionFromRoll(damage, rate, amount, roll) {
    if (!((Number(roll) || 0) * 100 < (Number(rate) || 0))) return damage;
    let reduction = Math.min(damage, Number(amount) || 0);
    return reduction > 0 ? Math.max(0, damage - reduction) : damage;
}
function dollDamageReduced(dmg) {
    let e = player.eq.doll; let dd = e ? DB.items[e.id] : null;   
    if (dd && dd.procDmgReduce) {
        let before = dmg;
        dmg = dollDamageAfterReductionFromRoll(dmg, dd.procDmgReduce.rate, dd.procDmgReduce.amount, Math.random());
        let _r = before - dmg;
        if (_r > 0) logCombat(`<span class="text-sky-300">\u3010${dd.n}\u3011\u6e1b\u514d\u4e86 ${_r} \u9ede\u50b7\u5bb3\u3002</span>`, 'magic');
    }
    return dmg;
}

function allyDollDamageReduced(ally, dmg) {
    let dd = (ally && ally.eq && ally.eq.doll) ? DB.items[ally.eq.doll.id] : null;
    if (dd && dd.procDmgReduce) {
        let before = dmg;
        dmg = dollDamageAfterReductionFromRoll(dmg, dd.procDmgReduce.rate, dd.procDmgReduce.amount, Math.random());
        let _r = before - dmg;
        if (_r > 0) logCombat(`<span class="text-sky-300">\u3010\u5354\u529b·${ally._allyName}·${dd.n}\u3011\u6e1b\u514d\u4e86 ${_r} \u9ede\u50b7\u5bb3\u3002</span>`, 'magic');
    }
    return dmg;
}

function _procWeaponSpellHit(t, sp, en, illusionRecoverMp) {
    if (!t || t.curHp <= 0) return false;
    let _procWpn = player.eq.wpn && DB.items[player.eq.wpn.id];
    let core = magicBaseDamage(roll(sp.dice[0], sp.dice[1]), player.d, sp.flat || 0, true) * weaponMagicDamageCoef(player.d, _procWpn, t, sp.ele);
    let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
    let mrFactor = mrMult(window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.spellMr(player,_procWpn,sp.skId||sp.id,effMr) : effMr);  
    let _cm = elementCounterMult(sp.ele, t.e);   
    let d = Math.floor(core * mrFactor);
    
    d = Math.max(1, Math.floor(Math.max(1, d) * fragileMult(t) * _cm));
    d = Math.max(1, Math.floor(d * enhanceWpnFinalMult(en, player.eq.wpn && DB.items[player.eq.wpn.id])));   
    d = Math.max(1, Math.floor(d * rlFuryMult()));   
    if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
    d = illusionMagicDmg(d, true, illusionRecoverMp !== false);   
    if (window.AFK_RELIC_RUNTIME) d=window.AFK_RELIC_RUNTIME.spellDamage(player,t,d,sp,{origin:'proc'}); t.curHp -= (d=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,d,{nativeRefund:'terror',kind:'magic'}):d));    
    if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, d, 'magic');   
    t.justHit = (sp.ele && sp.ele !== 'none') ? sp.ele : 'magic';
    t._spellHurt = true;   
    mobWake(t); if(window.AFK_RELIC_WEAPON_BRIDGE)window.AFK_RELIC_WEAPON_BRIDGE.nativeSpellAfter(t,d,'magic'); if(player.dead){return false;}  
    if(typeof playSpellFx === 'function') { try { playSpellFx(sp.skn, t); } catch(e){} }   
    if (sp.heal && d > 0) { if(window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.procHeal(player,Math.floor(d*sp.heal));else player.hp=Math.min(player.mhp,player.hp+Math.floor(d*sp.heal));   }   
    let glow = (sp.ele === 'fire') ? '#fca5a5;text-shadow:0 0 6px #dc2626'
             : (sp.ele === 'wind') ? '#67e8f9;text-shadow:0 0 6px #06b6d4'
             : (sp.ele === 'water') ? '#93c5fd;text-shadow:0 0 6px #2563eb'
             : (sp.ele === 'earth') ? '#fcd34d;text-shadow:0 0 6px #b45309'
             : '#d8b4fe;text-shadow:0 0 6px #a855f7';
    let counterTxt = (_cm > 1) ? ' <span class="text-emerald-300 font-bold">(\u524b\u5c6c\u6027!)</span>' : (_cm < 1 ? ' <span class="text-rose-300 font-bold">(\u88ab\u524b!)</span>' : '');
    logCombat(`<span class="font-bold" style="color:${glow};">\u3010${sp.skn}\u3011</span>\u6b66\u5668\u4e4b\u529b\u7206\u767c\uff0c\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${d} \u9ede${ELE_CN[sp.ele] || ''}\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\uff01${counterTxt}`, 'player-special');
    
    if (t.curHp > 0 && sp.status && Math.random() * 100 < sp.status.pct) applyMobStatus(t, { kind: sp.status.kind, dur: sp.status.dur || 4, force: true }, sp.skn);
    
    if (t.curHp > 0 && sp.statusMagicHit) applyMobStatus(t, { kind: sp.statusMagicHit.kind, dur: sp.statusMagicHit.dur || 3 }, sp.skn);
    
    if (t.curHp > 0 && sp.burnDot && abnormalMagicHit(t)) t._burnDot = { left: (sp.burnDot.dur || 6) * 10, dmg: sp.burnDot.dmg || 10, tick: (sp.burnDot.tick || 1) * 10 };
    if (t.curHp <= 0) {
        let realIdx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
        if (realIdx !== -1) killMob(realIdx);
        return true;
    }
    return false;
}
 

function procWeaponSpell(t, sp, en) {
    if (sp.aoe) {
        
        let uids = mapState.mobs.filter(m => m && m.curHp > 0).map(m => m.uid);
        uids.forEach((uid, i) => { let mob = mapState.mobs.find(m => m && m.uid === uid && m.curHp > 0); if (mob) _procWeaponSpellHit(mob, sp, en, i === 0); });
        if (!state.ff) renderMobs();
        return;
    }
    if (!_procWeaponSpellHit(t, sp, en)) renderMobs();   
}


function laiaWandHitProc(t) {
    let inst = player.eq.wpn; let w = inst ? DB.items[inst.id] : null;
    if (!w || !w.meleeHitSpell || !t || t.curHp <= 0) return;
    let sp = w.meleeHitSpell; let en = capWpnEn(inst.en);
    let core = magicBaseDamage(roll(sp.dice[0], sp.dice[1]), player.d, sp.flat || 0, true) * weaponMagicDamageCoef(player.d, w, t, sp.ele);
    let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
    let mrFactor = mrMult(effMr);
    let wasFrozen = !!(t.st && t.st.freeze > 0);
    let d = Math.floor(core * mrFactor);
    d = Math.max(1, d);   
    if (wasFrozen) { d += (sp.shatter || 0); t.st.freeze = 0; }   
    d = Math.max(1, Math.floor(Math.max(1, d) * fragileMult(t) * elementCounterMult(sp.ele, t.e)));   
    d = Math.max(1, Math.floor(d * enhanceWpnFinalMult(en, w)));   
    d = Math.max(1, Math.floor(d * rlFuryMult()));   
    if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
    t.curHp -= (d=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,d,{nativeRefund:'terror',kind:'magic'}):d));     if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, d, 'magic'); t.justHit = sp.ele; t._spellHurt = true; mobWake(t);   
    if(typeof playSpellFx === 'function') { try { playSpellFx(sp.skn || '\u51b0\u88c2\u8853', t); } catch(e){} }   
    logCombat(`<span class="font-bold" style="color:#93c5fd;text-shadow:0 0 6px #2563eb;">\u3010${sp.skn || '\u51b0\u88c2\u8853'}\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${d} \u9ede\u6c34\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3${wasFrozen ? '\uff08\u51b0\u788e!\uff09' : ''}\u3002`, 'player-special');
    if (t.curHp <= 0) { let ri = mapState.mobs.findIndex(x => x && x.uid === t.uid); if (ri !== -1) killMob(ri); return; }
    applyMobStatus(t, { kind: 'freeze', pbase: sp.freezePbase, dur: 6 }, sp.skn || '\u51b0\u88c2\u8853');   
    if (!state.ff) renderMobs();
}


function tamerAuraHit(mob) {
    if (!mob || !mob.tamedByAura) return 0;
    if (typeof mapState === 'undefined' || !mapState.mobs) return 0;
    let hasTamer = mapState.mobs.some(m => m && m.curHp > 0 && !m._dead && m.tamerAura);
    return hasTamer ? 30 : 0;
}


function effResistPct(v) {
    v = v || 0;
    if (v <= 50) return Math.max(0, v);
    return 50 + Math.floor((v - 50) / 5);
}

function furyRageRatio() {
    if (!player || !player._setFury5) return 0;
    let miss = 1 - ((player.curHp != null ? player.curHp : player.hp) / Math.max(1, player.mhp));   
    return Math.min(0.15, Math.max(0, Math.floor(miss * 10 + 1e-9) * 0.03));   
}

function rlFuryMult() { return (player && player._setRedLion5 ? 1.1 : 1.0) * (1 + furyRageRatio()); }

function allyFuryRageRatio(ally) {
    if (!ally || !ally._setFury5) return 0;
    let miss = 1 - ((ally.curHp || 0) / Math.max(1, ally.mhp || 1));
    return Math.min(0.15, Math.max(0, Math.floor(miss * 10 + 1e-9) * 0.03));
}

function allyRlFuryMult(ally) { return (ally && ally._setRedLion5 ? 1.1 : 1.0) * (1 + allyFuryRageRatio(ally)); }

function allyBuffDmgReduceMult(ally) {
    let m = 1;
    if (ally && ally.buffs) {
        if (ally.buffs.sk_holy_barrier > 0) m *= 0.7;          
        if (ally.buffs.sk_set_dragonscion > 0) m *= 0.85;      
    }
    if (ally && ally._setFury5) m *= (1 - allyFuryRageRatio(ally));   
    return m;
}



function illusionMagicDmg(dmg, canTrigger, recoverMp) {
    if (!player || dmg <= 0 || !canTrigger) return dmg;
    if (player._setIllusion2 && recoverMp !== false) { let r = Math.floor((player.lv || 1) / 10); if (r > 0) player.mp = Math.min(player.mmp, player.mp + r); }   
    if (player._setIllusion5) dmg = dmg * ((typeof window !== 'undefined' && window.__afkIllu5Mult) || 2);       
    return dmg;
}


function _relicOnDamageHeal() {
    if (!player.d.onDmgHeal) return;
    if (state.ticks < (player._shellHealCd || 0)) return;
    let hsk = DB.skills[player.d.onDmgHeal]; if (!hsk || (!hsk.healDice && !hsk.classicHeal)) return;
    let amt = rollHealingSpell(hsk, player.d, player, player);
    player.hp = Math.min(player.mhp, player.hp + amt);
    player._shellHealCd = state.ticks + (player.d.onDmgHealCd || 5) * 10;   
    logCombat(`<span class="font-bold" style="color:#86efac;">\u3010${player.d.onDmgHealName || '\u767d\u879e\u87fb\u86cb\u6bbc'}\u3011</span>\u53d7\u64ca\u81ea\u7652\uff0c\u6062\u5fa9 ${amt} \u9ede HP\u3002`, 'heal');
    updateUI();
}

function _relicOnHurtCast(mob) {
    let w = player.eq && player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    if (!w || !w.castOnHurt) return;
    if (Math.random() * 100 >= (w.castOnHurt.rate || 0)) return;
    let el = (typeof document !== 'undefined') ? document.getElementById('sel-atk-skill') : null;
    let skId = el ? el.value : '';
    let sk = skId ? DB.skills[skId] : null;
    if (!sk || sk.dmgType === 'physical' || (!sk.dmgDice && !sk.multiDmg)) return;   
    let t = (typeof getTarget === 'function') ? getTarget() : null;
    if (!t || t.curHp <= 0) { t = (mob && mob.curHp > 0) ? mob : (mapState.mobs.filter(m => m && m.curHp > 0)[0] || null); }
    if (!t) return;
    let en = capWpnEn((player.eq.wpn && player.eq.wpn.en) || 0);
    logCombat(`<span class="font-bold" style="color:#c4b5fd;text-shadow:0 0 6px #7c3aed;">\u3010\u8b77\u8eab\u77ed\u5200\u3011</span>\u53d7\u64ca\u53cd\u64ca\uff0c\u514d\u8cbb\u65bd\u653e <span class="text-violet-300">${sk.n}</span>\u3002`, 'player-special');
    procFreeMagicSkill(t, skId, en, false, w);
}

function _allyRelicOnDamageHeal(ally) {
    let _d = ally.d || {};
    if (!_d.onDmgHeal) return;
    if (state.ticks < (ally._shellHealCd || 0)) return;
    let hsk = DB.skills[_d.onDmgHeal]; if (!hsk || (!hsk.healDice && !hsk.classicHeal)) return;
    let amt = rollHealingSpell(hsk, _d, ally, ally);
    ally.curHp = Math.min(ally.mhp || 1, (ally.curHp || 0) + amt);
    ally._shellHealCd = state.ticks + (_d.onDmgHealCd || 5) * 10;
    logCombat(`<span class="font-bold" style="color:#86efac;">\u3010${_d.onDmgHealName || '\u767d\u879e\u87fb\u86cb\u6bbc'}\u3011</span>\u5354\u529b·${ally._allyName} \u53d7\u64ca\u81ea\u7652\uff0c\u6062\u5fa9 ${amt} \u9ede HP\u3002`, 'heal', 'mercenary');
}


function bombFlowerExplode(who) {
    let _w = who || player;   
    if (!_w.d || !_w.d.hurtExplode) return;
    let base = _w.d.hurtExplode;
    let coef = 1 + 3 * (_w.d.magicDmg || 0) / 16;   
    let _near = m => true;   
    if (window.GiranCombat?.inWorld?.() && GiranCombat.field?.ready?.()) { const _me = GiranCombat.field.point(_w); _near = m => { const q = _me && GiranCombat.field.point(m); return !!q && GiranGeometry.distance(_me, q) <= 1 + (q.footprint || 0); }; }
    let uids = mapState.mobs.filter(m => m && m.curHp > 0 && _near(m)).map(m => m.uid);   
    let hitAny = false;
    uids.forEach(function (uid) {
        let t = mapState.mobs.find(m => m && m.uid === uid && m.curHp > 0);
        if (!t) return;
        let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
        let dd = Math.floor(base * coef * mrMult(effMr)) - (t.dr || 0);
        dd = Math.max(1, Math.floor(Math.max(1, dd) * fragileMult(t) * elementCounterMult('fire', t.e)));
        if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
        t.curHp -= (dd=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(_w,t,dd,{kind:'magic'}):dd));   t.justHit = 'fire'; mobWake(t);
        logCombat(`<span class="font-bold" style="color:#fca5a5;text-shadow:0 0 6px #dc2626;">\u3010\u7206\u5f48\u82b1\u854a\u3011</span>\u7206\u88c2\u6ce2\u53ca <span class="${getMobColor(t.lv)}">${t.n}</span>\uff0c\u9020\u6210 ${dd} \u9ede\u706b\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\u3002`, 'player-special');
        if (t.curHp <= 0) { let ri = mapState.mobs.findIndex(m => m && m.uid === uid); if (ri !== -1) killMob(ri); }
        hitAny = true;
    });
    
    let selfMrFactor = (window.mrMultTaken || mrMult)(_w.d.mr || 0);
    let selfFireFactor = Math.max(0, Math.min(1, 1 - effResistPct(_w.d.resFire || 0) / 100));
    let self = Math.max(1, Math.floor(base * coef * selfMrFactor * selfFireFactor));
    if (_w === player) { player.hp -= self; logCombat(`<span class="font-bold" style="color:#fca5a5;">\u3010\u7206\u5f48\u82b1\u854a\u3011</span>\u7206\u88c2\u53cd\u566c\uff0c\u4f60\u53d7\u5230 ${self} \u9ede\u706b\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\u3002`, 'player'); }
    else { _w.curHp -= self; logCombat(`<span class="font-bold" style="color:#fca5a5;">\u3010\u7206\u5f48\u82b1\u854a\u3011</span>\u7206\u88c2\u53cd\u566c\uff0c\u5354\u529b·${_w._allyName} \u53d7\u5230 ${self} \u9ede\u706b\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\u3002`, 'enemy'); }   
    if (hitAny && !state.ff) renderMobs();
}

function mobRageActive(mob) {
    let hpPct = Number(mob && mob.rageHpPct) || 0;
    return hpPct > 0 && mob.hp > 0 && mob.curHp < mob.hp * hpPct;
}
function mobRageHitBonus(mob) {
    let baseHit = (mob && mob.hit) || 0;
    return mobRageActive(mob) ? baseHit * (Number(mob.rageHitMult) || 1) : baseHit;
}
function mobRageDmgMult(mob) {
    return mobRageActive(mob) ? (Number(mob.rageDmgMult) || 1) : 1;
}




let _statusHealDepth = 0;   
function _playerStatusSnap() {
    if (!player || !player.statuses) return null;
    let s = {}; for (let k in player.statuses) if (player.statuses[k] > 0) s[k] = 1;
    return s;
}
function _statusInflictHeal(beforeKeys) {
    if (!beforeKeys || !player || !player.statuses || player.dead) return;
    let heal = 0;
    if (player.eq) for (let k in player.eq) { let it = player.eq[k]; if (!it || !it.id) continue; let d0 = DB.items[it.id]; if (d0 && d0.statusHealHp) heal += d0.statusHealHp; }
    if (!heal) return;
    for (let k in player.statuses) {
        if (player.statuses[k] > 0 && !beforeKeys[k]) {
            player.hp = Math.min(player.mhp, player.hp + heal);
            logCombat(`<span class="text-emerald-300 font-bold">\u3010\u725b\u9b3c\u4e4b\u5b50\u7684\u9ed1\u6212\u3011</span>\u7570\u5e38\u72c0\u614b\u6fc0\u767c\u751f\u6a5f\uff0c\u6062\u5fa9\u4e86 ${heal} \u9ede HP\u3002`, 'heal');
            return;
        }
    }
}
function enemyPhysicalAttack(mob, idx, stunChance = 0, atkDmg = null, atkDb = null, isBasicAttack = false) {
    if(window.GiranCombat && !GiranCombat.permits(mob,player,'basic'))return;
    if (bindMobBlockedVs(mob, player)) return;   
    let _snap = _playerStatusSnap(); _statusHealDepth++;
    try { return _enemyPhysicalAttackInner(mob, idx, stunChance, atkDmg, atkDb, isBasicAttack); }
    finally { _statusHealDepth--; if (_statusHealDepth === 0) _statusInflictHeal(_snap); }
}
function corrosiveJellySkinOnBasicHit(mob, defender) {
    if (!mob || !defender || !defender.d || !defender.d.corrosiveJellySkin) return false;
    let before = Math.max(0, Number(mob._corrosiveJellyAtkDown) || 0);
    let after = Math.min(15, before + 3);
    if (after <= before) return false;
    mob._corrosiveJellyAtkDown = after;
    return true;
}

const _gangSeen = new WeakMap();
function gangEvadeMul(mob, key) {
    if (document.documentElement.dataset.playMode !== 'fusion' || !mob) return 1;
    _gangSeen.set(mob, { k: key, t: state.ticks });
    let n = 0;
    for (const m of mapState.mobs) { if (!m || m.curHp <= 0) continue; const g = _gangSeen.get(m); if (g && g.k === key && state.ticks - g.t <= 60 && state.ticks >= g.t) n++; }
    return n < 3 ? 1 : 1 - 0.1 * Math.min(6, n - 2);
}
function _enemyPhysicalAttackInner(mob, idx, stunChance = 0, atkDmg = null, atkDb = null, isBasicAttack = false) {   
    if(player.dead) return;
    if(inAbsBarrier()) return;   
    if(!mob || mob.curHp <= 0) return;   
    if (typeof _mobAnimTrigger === 'function') _mobAnimTrigger(mob, 'attack');   
    mob._facePartyKey = 'P';   
    delete mob._faceTgt;
    
    let _asleep = !!(player.statuses && player.statuses.sleep > 0);
    
    let _stealthDodge = !!(player.buffs && player.buffs.sk_dark_stealth > 0);
    let _titanEr = (player.skills.includes('sk_warrior_titan_bullet') && player.hp < player.mhp * titanThreshold()) ? 50 : 0;   
    if (!mob.magicMelee && !_asleep && !(player.d && player.d.noEvade && !_stealthDodge) && (_stealthDodge || roll(1, 100) <= Math.min(window.__afkEvadeCap || 100, (effResistPct(player.d.er + _titanEr) + (window.GiranMagicMerchant?.arrowEvade(player,mob)||0)) * gangEvadeMul(mob, 'P'))  )) {   
        logCombat(`${player.name || '\u4f60'} \u6210\u529f\u8ff4\u907f\u653b\u64ca\u3002`, 'evade');   if (typeof window.__afkOnEvade === 'function') { try { window.__afkOnEvade(player, mob); } catch (e) {} }    
        if (hasMastery('d_evade')) { let _s = player._darkEvadeStack || 0; player._darkEvadeStack = 0; if (player.d) player.d.er -= _s; player._darkEvadeSure = true; player._darkEvadeCrit = true; }   
        
        if (_stealthDodge) {
            player.buffs.sk_dark_stealth = 0; player._darkStealthCd = state.ticks + 50; calcStats();
            logCombat('<span class="text-fuchsia-300">\u6697\u5f71\u96b1\u853d\u6d88\u6563\u4e86\u3002</span>', 'magic');
        }
        
        if (!player.dead && (!player.eq.shield || _isArmguard(player.eq.shield)) && mob.curHp > 0 && player.eq.wpn && getWeaponTags(player.eq.wpn.id).includes('\u6b66\u58eb\u5200') && (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.counterReady(player,'iai',false) : (hasMastery('k_counter') || Math.random() < 0.50))  ) {
            procIai(mob);
        }
        if (!player.dead) { _combatSrc = 'mercenary'; allyReactIai(mob); _combatSrc = null; }   
        return;
    }

    
    if (hasMastery('d_evade')) { player._darkEvadeStack = (player._darkEvadeStack || 0) + 1; if (player.d) player.d.er += 1; }

    let st = mob.st || newMobStatus();
    if (st.terror > 0 && !_asleep && Math.random() < 0.90) { logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u9677\u5165\u6050\u61fc\uff0c\u653b\u64ca\u843d\u7a7a\u3002`, 'miss'); return; }   
    let mobHitBonus = mobRageHitBonus(mob) - (st.blindVal || 0) - (st.weaken > 0 ? 2 : 0) - (st.disease > 0 ? 4 : 0) + ((mob._siegeHitEnd > state.ticks) ? 2 : 0) + tamerAuraHit(mob);   
    let rawHitValue = mob.lv + mobHitBonus - player.lv + (player.d.ac - teamAcBonus(player)) + ((player.statuses && player.statuses.disease > 0) ? 8 : 0);   
    let hitValue = stretchHitValue(rawHitValue);
    
    let rollHit = roll(1, 20);
    let hit = false, heavy = false;

    if (rollHit === 20) { hit = true; heavy = true; }
    else if (rollHit !== 1 && hitValue >= rollHit) hit = true;
    if (_asleep) hit = true;   

    if (hit) {
        
        if (mob.un && player.eq && player.eq.shield) {
            let _tsd = DB.items[player.eq.shield.id];
            if (_tsd && _tsd.undeadImmune && (player._tombImmuneAt || 0) <= state.ticks) {
                player._tombImmuneAt = state.ticks + (_tsd.undeadImmune.cdSec || 5) * 10;
                logCombat(`<span class="font-bold" style="color:#e7d2a7;">\u3010${_tsd.n}\u3011</span>\u5341\u5b57\u8056\u5370\u9583\u8000\uff0c<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684\u653b\u64ca\u88ab\u5b8c\u5168\u7121\u6548\u5316\uff01`, 'player-special');
                return;
            }
        }
        
        if(player.buffs.sk_elf_earthshield > 0) {
            logCombat(`\u5927\u5730\u5c4f\u969c \u62b5\u64cb\u4e86 <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684\u653b\u64ca\uff01`, 'magic');
            return;
        }
        
        if (mob.e === 'fire' && player.d.fireNullify && state.ticks >= (player._fireNullCd || 0)) {
            player._fireNullCd = state.ticks + (player.d.fireNullifyTicks || 100);
            logCombat(`<span class="font-bold" style="color:#fca5a5;">\u3010\u706b\u71b1\u611b\u610f\u3011</span>\u4f60\u5316\u89e3\u4e86 <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684\u706b\u5c6c\u6027\u653b\u64ca\u3002`, 'magic');
            return;
        }
        let diceCount = (atkDmg ? atkDmg[0] : mob.dmg[0]) || 1;
        let diceSides = (atkDmg ? atkDmg[1] : mob.dmg[1]) || 1;
        let baseWeaponDmg = heavy ? (diceCount * diceSides) : roll(diceCount, diceSides);
        let dmgBonus = (atkDb != null ? atkDb : (mob.db || 0)) - (isBasicAttack ? Math.max(0, Number(mob._corrosiveJellyAtkDown) || 0) : 0) - (st.weaken > 0 ? 4 : 0) - (st.broken > 0 ? 2 : 0) - ((st.confuse > 0 || st.panic > 0) ? 10 : 0) - (st.doom > 0 ? 20 : 0) + ((mob._siegeDmgEnd > state.ticks) ? 4 : 0);   
        let totalDmg = baseWeaponDmg + dmgBonus;
        if (mob._sherine) totalDmg = (totalDmg * (mob._sherineMad ? 3 : 2));   
        if (mob._grace) totalDmg = (totalDmg * 1.5);   
        if (window.__afkPetTankRaw) totalDmg = totalDmg * window.__afkPetTankRaw(player, totalDmg, mob, 'phys', null);    

        let resFactor = 1.0;
        if(mob.e === 'fire' && player.d.resFire) resFactor -= effResistPct(player.d.resFire)/100;
        if(mob.e === 'water' && player.d.resWater) resFactor -= effResistPct(player.d.resWater)/100;
        if(mob.e === 'earth' && player.d.resEarth) resFactor -= effResistPct(player.d.resEarth)/100;
        if(mob.e === 'wind' && player.d.resWind) resFactor -= effResistPct(player.d.resWind)/100;

        resFactor = Math.max(0, Math.min(1, resFactor));
        if (window.__afkEleMult && mob.e && mob.e !== 'none') resFactor = window.__afkEleMult(player.d, mob.e, true);    
        totalDmg = (totalDmg * resFactor);
        if (player.d.wearerEle && mob.e && mob.e !== 'none') totalDmg = Math.max(1, (totalDmg * elementCounterMult(mob.e, player.d.wearerEle)));   

        
        
        let rndDrMax = 0;
        let acGap = Math.max(0, 10 - (player.d.ac - teamAcBonus(player)));   
        if (player.cls === 'knight')         rndDrMax = Math.floor(acGap / 2);
        else if (player.cls === 'elf')       rndDrMax = Math.floor(acGap / 3);
        else if (player.cls === 'dark')      rndDrMax = Math.floor(acGap / 3);   
        else if (player.cls === 'dragon')    rndDrMax = Math.floor(acGap / 3);   
        else if (player.cls === 'warrior')   rndDrMax = Math.floor(acGap / 3);   
        else if (player.cls === 'illusion')  rndDrMax = Math.floor(acGap / 4);   
        else                                 rndDrMax = Math.floor(acGap / 5);   
        rndDrMax = Math.max(0, rndDrMax);
        let rndDrMin = Math.floor(rndDrMax / 3);   
        let randomDr = rndDrMin + Math.floor(Math.random() * (rndDrMax - rndDrMin + 1));

        totalDmg -= player.d.dr; 
        totalDmg -= randomDr;    
        totalDmg -= stoneEssenceDr();   
        if ((player._hardSkinPool || 0) > 0) { totalDmg -= 2; player._hardSkinPool--; }   
        
        if(player.statuses.freeze > 0) {
            totalDmg = (totalDmg * 1.5);                              
            (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.shortenStatus(player,'freeze',Math.max(0, player.statuses.freeze - 10),mob):(player.statuses.freeze=Math.max(0, player.statuses.freeze - 10)));   
        }
        if(player.statuses.armorBreak > 0) totalDmg = (totalDmg * (1 + (player.statuses.armorBreakPct || 50) / 100));   
        
        { let _drMult = 1.0;
          if (player._setIron3) _drMult *= 0.8;                          
          if (player.buffs.sk_holy_barrier > 0) _drMult *= 0.7;          
          if (player.buffs.sk_set_dragonscion > 0) _drMult *= 0.85;      
          if (player._setFury5) _drMult *= (1 - furyRageRatio());        
          _drMult *= avatarSelfDmgReduceMult(player);                    
          if (heavy && player.d.crushDr > 0) _drMult *= (1 - Math.min(80, player.d.crushDr) / 100);   
          if (player.d.physDrGated > 0 && state.ticks >= (player._physDrCd || 0)) { _drMult *= (1 - Math.min(90, player.d.physDrGated) / 100); player._physDrCd = state.ticks + 30; }   
          if (window.__afkNoneRes) _drMult = Math.max(0.25, _drMult);    
          totalDmg = Math.max(0, (totalDmg * _drMult)); }

        
        let mobInsightPrefix = '';
        if((mob.seeInsight || mob.siegeInsight) && !player.classicMode) {   
            let insightRate = Math.min(15, 5 + Math.floor((mob.lv || 1) / 10));
            if(Math.random() * 100 < insightRate) {
                totalDmg *= 2;
                mobInsightPrefix = `<span class="text-fuchsia-300 font-bold">\u3010\u770b\u7834\u3011${mob.n}\u770b\u7a7f\u4e86\u4f60\u7684\u7834\u7dbb\uff01</span> `;
            }
        }
        
        
        if(mob.doubleDestroy) {
            let _ddB = mob.ddBase || 5;
            let ddRate = (mob.lv >= 50) ? (_ddB + 1 + Math.floor((mob.lv - 50) / 5)) : _ddB;
            if(Math.random() * 100 < ddRate) {
                totalDmg *= 2;
                mobInsightPrefix += `<span class="text-fuchsia-400 font-bold">\u3010\u96d9\u91cd\u7834\u58de\u3011${mob.n}\u6495\u88c2\u4e86\u4f60\u7684\u9632\u79a6\uff01</span> `;
            }
        }
        
        if(mob.atkDoubleChance && Math.random() < mob.atkDoubleChance) {
            totalDmg *= 2;
            mobInsightPrefix += `<span class="text-rose-400 font-bold">\u3010\u96d9\u5200\u66b4\u64ca\u3011${mob.n}\u7684\u96d9\u5200\u6495\u88c2\u4e86\u4f60\uff01</span> `;
        }

        
        let blocked = false;
        let blockReduced = 0;
        let _lancePair = player.eq.shield && equipmentBaseId(player.eq.shield) === 'relic_guard_towershield' && player.eq.wpn && equipmentBaseId(player.eq.wpn) === 'relic_bk_lance';   
        if(player.eq.shield && (!player.classicMode || _lancePair)) {   
            let _sh = DB.items[player.eq.shield.id];
            let _blockChance = _lancePair ? 100 : ((_sh && _sh.block) ? (heavy ? _sh.block : _sh.block * 0.3) : 0);   
            if(_blockChance > 0 && Math.random() * 100 < _blockChance) { let _before = totalDmg; totalDmg = (totalDmg * 0.5); blockReduced = Math.round(_before - totalDmg); blocked = true; }
            if (blocked && typeof window.__afkOnBlock === 'function') { try { window.__afkOnBlock(player, mob); } catch (e) {} }    
        }

        totalDmg = (totalDmg * mobRageDmgMult(mob));   
        if (isBasicAttack && typeof ironGuardTauntWeakensAttack === 'function' && ironGuardTauntWeakensAttack(mob)) totalDmg = (totalDmg * 0.9);   
        totalDmg = Math.max(1, totalDmg);
        totalDmg = (totalDmg * riftDamageMult());   
        totalDmg = Math.max(0, (totalDmg * raceDrMult(player, mob)));   
        totalDmg = Math.max(0, (totalDmg * antHelperDrMult()));   
        totalDmg = Math.floor(totalDmg);    
        totalDmg = dollDamageReduced(totalDmg);   
        totalDmg = shieldDmgReduceProc(player, totalDmg);   
        
        if (player.d.dmgReflect > 0 && totalDmg > 0 && mob && mob.curHp > 0 && Math.random() * 100 < player.d.dmgReflect) {
            let _rf = Math.max(1, Math.floor(totalDmg * fragileMult(mob)));
            mob.curHp -= _rf; mob.justHit = 'magic'; mobWake(mob);
            logCombat(`<span class="font-bold" style="color:#f0abfc;text-shadow:0 0 6px #d946ef;">\u3010\u9b45\u9b54\u5973\u7687\u7684\u8a98\u60d1\u3011</span>\u9b45\u60d1\u53cd\u566c\uff01<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u627f\u53d7\u4e86 ${_rf} \u9ede\u50b7\u5bb3\uff0c\u4f60\u514d\u75ab\u4e86\u6b64\u6b21\u653b\u64ca\u3002`, 'magic');
            if (mob.curHp <= 0) killMob(idx);
            updateUI();
            return;
        }
        if (window.__afkNoneRes) totalDmg = window.__afkNoneRes(player.d, totalDmg);    
        if (typeof window.__afkTaken === 'function') totalDmg = window.__afkTaken(player, totalDmg, mob, 'phys');    
        if (window.AFK_RELIC_RUNTIME) totalDmg = window.AFK_RELIC_RUNTIME.incoming(player,totalDmg,mob,{kind:'melee',element:mob.e||'none',heavy:heavy,blocked:blocked});
        player.hp -= totalDmg;
        if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.afterIncoming(player,totalDmg,mob);  
        if (isBasicAttack && totalDmg > 0) corrosiveJellySkinOnBasicHit(mob, player);
        
        if (heavy && player.hp > 0 && player.eq && player.eq.shield) {
            let _ctd = DB.items[player.eq.shield.id];
            if (_ctd && _ctd.crushTornado) {
                logCombat(`<span class="font-bold" style="color:#86efac;text-shadow:0 0 6px #16a34a;">\u3010${_ctd.n}\u3011</span>\u7403\u5fc3\u98a8\u66b4\u6399\u812b\u675f\u7e1b\uff0c\u9f8d\u6372\u98a8\u5e2d\u6372\u6575\u9663\uff01`, 'player-special');
                let _ctm = mapState.mobs.find(m => m && m.curHp > 0 && !m._dead);
                if (_ctm) procFreeMagicSkill(_ctm, 'sk_tornado', 0, false, _ctd);
            }
        }
        
        if (heavy && player.eq && player.eq.helm) {
            let _gmd = DB.items[player.eq.helm.id];
            if (_gmd && _gmd.golemMarkDebuff) {
                let _gmWas = (player._golemMrDebuffUntil || 0) > state.ticks;
                player._golemMrDebuffUntil = state.ticks + golemMarkDurationTicks();
                if (!_gmWas) { calcStats(); logCombat(`<span class="text-rose-300">\u3010${_gmd.n}\u3011\u91cd\u64ca\u9707\u88c2\u4e86\u5370\u8a18\uff0cMR-100\uff083 \u79d2\uff09\uff01</span>`, 'enemy'); }
            }
        }
        if (totalDmg > 0 && typeof applyPlayerHitstun === 'function') applyPlayerHitstun();   
        if (totalDmg > 0) { try { playSfx('hurt'); } catch(e){} }   
        try { vfxPlayerHit(totalDmg); } catch(e){}   
        if(player.buffs.sk_illu_pain > 0 && mob && mob.curHp > 0 && totalDmg > 0) {   
            let _rf = Math.max(1, Math.floor((window.__afkPainRf ? window.__afkPainRf(player, totalDmg, mob) : totalDmg) * fragileMult(mob)));  
            mob.curHp -= _rf; mob.justHit = 'magic'; mobWake(mob);
            logCombat(`<span class="font-bold" style="color:#f472b6;text-shadow:0 0 6px #ec4899;">\u3010\u75bc\u75db\u7684\u6b61\u6109\u3011</span>\u75db\u695a\u5316\u70ba\u53cd\u64ca\uff0c\u5c0d <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u9020\u6210 ${_rf} \u9ede\u50b7\u5bb3\u3002`, 'magic');
            if(mob.curHp <= 0) { killMob(idx); if(player.hp <= 0) killPlayer(); return; }   
        }
        if(player.buffs.sk_dragon_deadlybody > 0 && mob && mob.curHp > 0 && totalDmg > 0 && Math.random() < 0.23) {   
            let _rf = Math.max(1, Math.floor(totalDmg * fragileMult(mob)));
            mob.curHp -= _rf; mob.justHit = 'magic'; mobWake(mob);
            logCombat(`<span class="font-bold" style="color:#fbbf24;text-shadow:0 0 6px #d97706;">\u3010\u81f4\u547d\u8eab\u8ec0\u3011</span>\u53cd\u5c04\u76f8\u540c\u50b7\u5bb3\uff0c\u5c0d <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u9020\u6210 ${_rf} \u9ede\u50b7\u5bb3\u3002`, 'magic');
            if(mob.curHp <= 0) { killMob(idx); if(player.hp <= 0) killPlayer(); return; }
        }
        if(player.skills.includes('sk_warrior_titan_rock') && player.hp < player.mhp * titanThreshold() && mob && mob.curHp > 0 && totalDmg > 0) {   
            let _tr = Math.max(1, Math.floor(totalDmg * fragileMult(mob)));
            mob.curHp -= _tr; mob.justHit = 'magic'; mobWake(mob);
            logCombat(`<span class="font-bold" style="color:#d6d3d1;text-shadow:0 0 6px #78716c;">\u3010\u6cf0\u5766\uff1a\u5ca9\u77f3\u3011</span>\u53cd\u5c04\u76f8\u540c\u50b7\u5bb3\uff0c\u5c0d <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u9020\u6210 ${_tr} \u9ede\u50b7\u5bb3\u3002`, 'magic');
            if(mob.curHp <= 0) { killMob(idx); if(player.hp <= 0) killPlayer(); return; }
            if(hasMastery('k_rebound')) reboundExtraAttack(mob);   
        }
        if(player.d.thornsDmg > 0 && mob && mob.curHp > 0 && totalDmg > 0) {   
            let _th = player.d.thornsDmg;
            mob.curHp -= _th; mob.justHit = 'magic'; mobWake(mob);
            logCombat(`<span class="font-bold" style="color:#a3a3a3;">\u3010\u5c16\u523a\u3011</span>\u5c16\u523a\u56de\u64ca\uff0c\u5c0d <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u9020\u6210 ${_th} \u9ede\u50b7\u5bb3\u3002`, 'magic');
            if(mob.curHp <= 0) { killMob(idx); if(player.hp <= 0) killPlayer(); return; }
        }
        if(player.d.hurtExplode > 0 && totalDmg > 0) { bombFlowerExplode(); if(player.hp <= 0) { killPlayer(); return; } }   
        if(totalDmg > 0) _relicOnDamageHeal();   
        if(totalDmg > 0) _relicOnHurtCast(mob);   
        if(totalDmg > 0 && player.hp > 0) hurtRapidfireProc();   

        let atkMsg = `${mobInsightPrefix}<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u64ca\u4e2d\u4f60\uff0c\u9020\u6210 ${totalDmg} \u9ede\u50b7\u5bb3\u3002`;
        if(heavy) atkMsg += " (\u91cd\u64ca!)";
        if(blocked) atkMsg += ` <span class="text-cyan-300 font-bold">(\u683c\u6a94\uff01\u6e1b\u5c11 ${blockReduced} \u9ede\u50b7\u5bb3)</span>`;
        logCombat(atkMsg, 'enemy');
        if (_asleep && player.statuses.sleep > 0) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'sleep',0,mob):(player.statuses.sleep=0)); logCombat('<span class="text-sky-200">\u4f60\u5f9e\u6c89\u7761\u4e2d\u9a5a\u9192\uff01</span>', 'magic'); }   

        if (player.hp <= 0) killPlayer();
        else if (stunChance > 0 && Math.random() * 100 < stunChance) {   
            if (playerStatusResisted('stun',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u6688\u7729\uff01</span>', 'magic'); updateUI(); }
            else { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'stun',60,mob):(player.statuses.stun=60)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684\u885d\u64ca\u4f7f\u4f60\u6688\u7729\u4e86\uff01`, 'enemy'); }
        }
        else updateUI();

        
        if (!player.dead && mob.onHitPoison  ) {
            let _ohp = mob.onHitPoison;
            let _ohc = Math.max(0, ((_ohp.pbase !== undefined ? _ohp.pbase : 150) - player.d.mr) / 2);
            if (Math.random() * 100 < _ohc) {
                if (playerStatusResisted('poison',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u4e2d\u6bd2\uff01</span>', 'magic'); }
                else {
                    let _ohD = Math.floor(((mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1)) * (_ohp.d || 10) * mobRageDmgMult(mob));   
                    (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'poison',(_ohp.dur || 20) * 10,mob):(player.statuses.poison=(_ohp.dur || 20) * 10));
                    player.statuses.poisonDmg = _ohD;
                    player.statuses.poisonTick = (_ohp.tick || 5) * 10;
                    logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684${_ohp.skn || '\u6bd2\u7d20'}\u4f7f\u4f60\u4e2d\u6bd2\u4e86\uff01\u6bcf ${_ohp.tick || 5} \u79d2\u53d7\u5230 ${_ohD} \u9ede\u56fa\u5b9a\u50b7\u5bb3\u3002`, 'enemy');
                }
            }
        }

        
        
        if (!player.dead && mob.curHp > 0 && player.eq.wpn && (getWeaponTags(player.eq.wpn.id).includes('\u55ae\u624b\u528d') || (player.buffs.sk_counter_barrier > 0 && DB.items[player.eq.wpn.id].w2h)) && !(getWeaponTags(player.eq.wpn.id).includes('\u6b66\u58eb\u5200') && !(player.eq.shield && !_isArmguard(player.eq.shield)))) {   
            if (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.counterReady(player,'counter',blocked) : (blocked || hasMastery('k_counter') || Math.random() < 0.50)  ) procCounter(mob);
        }
        if (!player.dead) { _combatSrc = 'mercenary'; allyReactCounter(mob, blocked); _combatSrc = null; }   
    } else {
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684\u653b\u64ca\u672a\u547d\u4e2d\u3002`, 'miss', 'enemy');   
        
        if (!player.dead && (!player.eq.shield || _isArmguard(player.eq.shield)) && mob.curHp > 0 && player.eq.wpn && getWeaponTags(player.eq.wpn.id).includes('\u6b66\u58eb\u5200') && (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.counterReady(player,'iai',false) : (hasMastery('k_counter') || Math.random() < 0.50))  ) {
            procIai(mob);
        }
        _combatSrc = 'mercenary'; allyReactIai(mob); _combatSrc = null;   
    }
}


 

function mercAggroWeight(c) {
    if (!c) return 0;
    
    if (c.eq) for (let k in c.eq) { let e = c.eq[k]; if (e) { let d = DB.items[e.id]; if (d && d.aggroMin) return 1; } }
    let _agB = 0;   
    if (c.eq) for (let k in c.eq) { let e = c.eq[k]; if (e) { let d = DB.items[e.id]; if (d && d.aggroWeight) _agB += d.aggroWeight; } }
    if (c.cls === 'mage' || c.cls === 'illusion') return 1 + _agB;   
    let w = (c.eq && c.eq.wpn) ? DB.items[c.eq.wpn.id] : null;
    if (w && (w.isBow || w.ranged)) return 1 + _agB;   
    if (c.cls === 'knight' || c.cls === 'warrior' || c.cls === 'dragon') return 5 + _agB;   
    if (c.cls === 'elf' || c.cls === 'dark' || c.cls === 'royal') return 4 + _agB;          
    return 1 + _agB;
}

function stoneEssenceMr() { return ((player._stoneEssUntil || 0) > state.ticks) ? 50 : 0; }
function stoneEssenceDr() { return ((player._stoneEssUntil || 0) > state.ticks) ? 50 : 0; }
function hasStoneEssenceHelm() { return !!(player.eq && player.eq.helm && (DB.items[player.eq.helm.id] || {}).stoneEssence); }

const PET_AGGRO_OVERRIDE = { '\u675c\u8cd3\u72d7': 3, '\u9ad8\u7b49\u675c\u8cd3\u72d7': 3, '\u72fc': 3, '\u9ad8\u7b49\u72fc': 3, '\u707d\u5384\u8725\u8734': 5 };   
function petAggroWeight(p) { if (!p) return 2; if (PET_AGGRO_OVERRIDE[p.form] != null) return PET_AGGRO_OVERRIDE[p.form]; let d = (typeof PET_BOOK !== 'undefined') && PET_BOOK[p.form]; return (d && PET_KIND_WEIGHT[d.kind]) || 2; }

function summonAggroWeight(s) { return (s && (s.skId === 'sk_elf_summon' || s.skId === 'sk_elf_summon2')) ? 3 : 4; }

function _hasAggroHide(c) {
    if (!c || !c.eq) return false;
    for (let k in c.eq) { let e = c.eq[k]; if (e) { let d = DB.items[e.id]; if (d && d.aggroHide) return true; } }
    return false;
}



function aggroVictimPool(allies) {
    let pH = _hasAggroHide(player);
    let nh = allies.filter(a => !_hasAggroHide(a));
    if (!pH) return { playerIn: true, allies: nh };            
    if (nh.length) return { playerIn: false, allies: nh };     
    return { playerIn: true, allies: allies };                 
}

function enemyAttackChooseVictim(mob, idx) {
    try { if (typeof playMobAttack === 'function') playMobAttack(mob); } catch (e) {}   
    if (player.dead) { enemyPhysicalAttack(mob, idx, 0, null, null, true); return; }   
    let allies = GiranPartyView.combatAllies().filter(a => a && !a._downed && (a.curHp || 0) > 0);
    let ironTarget = (typeof ironGuardTauntTarget === 'function') ? ironGuardTauntTarget(mob) : null;
    if (ironTarget === player) { enemyPhysicalAttack(mob, idx, 0, null, null, true); return; }
    if (ironTarget) { enemyAttackAlly(mob, ironTarget, true); return; }
    
    let pets = (typeof petsOutList === 'function') ? petsOutList().filter(p => p && !p._downed && (p.hp || 0) > 0) : [];
    
    let sums = (typeof summonV2List === 'function') ? summonV2List().filter(s => s && !s._downed && (s.hp || 0) > 0) : [];
    if (typeof necroSkeletonList === 'function') sums = sums.concat(necroSkeletonList().filter(s => s && !s._downed && (s.hp || 0) > 0));   
    if (typeof mercSummonList === 'function') sums = sums.concat(mercSummonList());   
    let guards = (typeof guardAliveList === 'function') ? guardAliveList() : [];   
    if (!allies.length && !pets.length && !sums.length && !guards.length && !_hasAggroHide(player)) { enemyPhysicalAttack(mob, idx, 0, null, null, true); return; }   
    let pool = aggroVictimPool(allies);   
    allies = pool.allies;
    let _petW = petAggroWeight, _sumW = summonAggroWeight, _gW = (typeof guardAggroWeight === 'function') ? guardAggroWeight : (() => 4);   
    
    let _tw = (typeof victimThreatWeight === 'function') ? victimThreatWeight : (m, e, b) => b;
    let pw = pool.playerIn ? _tw(mob, player, mercAggroWeight(player)) : 0;
    let total = pw; for (let a of allies) total += _tw(mob, a, mercAggroWeight(a));
    for (let p of pets) total += _tw(mob, p, _petW(p));
    for (let s of sums) total += _tw(mob, s, _sumW(s));
    for (let g of guards) total += _tw(mob, g, _gW(g));
    if (total <= 0) { enemyPhysicalAttack(mob, idx, 0, null, null, true); return; }
    let r = Math.random() * total;
    r -= pw;
    if (r < 0) { enemyPhysicalAttack(mob, idx, 0, null, null, true); return; }   
    for (let a of allies) { r -= _tw(mob, a, mercAggroWeight(a)); if (r < 0) { enemyAttackAlly(mob, a, true); return; } }
    for (let p of pets) { r -= _tw(mob, p, _petW(p)); if (r < 0) { if (typeof enemyAttackPet === 'function') enemyAttackPet(mob, p); else enemyPhysicalAttack(mob, idx, 0, null, null, true); return; } }
    for (let s of sums) { r -= _tw(mob, s, _sumW(s)); if (r < 0) { if (typeof enemyAttackSummon === 'function') enemyAttackSummon(mob, s); else enemyPhysicalAttack(mob, idx, 0, null, null, true); return; } }
    for (let g of guards) { r -= _tw(mob, g, _gW(g)); if (r < 0) { if (typeof enemyAttackGuard === 'function') enemyAttackGuard(mob, g); else enemyPhysicalAttack(mob, idx, 0, null, null, true); return; } }
    
    if (pool.playerIn) enemyPhysicalAttack(mob, idx, 0, null, null, true);
    else if (allies.length) enemyAttackAlly(mob, allies[allies.length - 1], true);
    else if (pets.length && typeof enemyAttackPet === 'function') enemyAttackPet(mob, pets[pets.length - 1]);
    else if (sums.length && typeof enemyAttackSummon === 'function') enemyAttackSummon(mob, sums[sums.length - 1]);
    else enemyPhysicalAttack(mob, idx, 0, null, null, true);
}






function teamAcBonus(forWho, forMinion) { let v = 0; if (_teamAuraHas('sk_elf_earthbless', forWho)) v += ((DB.skills.sk_elf_earthbless && DB.skills.sk_elf_earthbless.d && DB.skills.sk_elf_earthbless.d.ac) || 0); if (forMinion && _teamAuraHas('sk_illu_golem', forWho)) v += ((DB.skills.sk_illu_golem && DB.skills.sk_illu_golem.d && DB.skills.sk_illu_golem.d.ac) || 0); if (!(forWho && forWho.buffs && (forWho.buffs.sk_elf_ironmorale || 0) > 0) && _teamAuraHas('sk_elf_ironmorale', forWho)) v += ((DB.skills.sk_elf_ironmorale && DB.skills.sk_elf_ironmorale.d && DB.skills.sk_elf_ironmorale.d.ac) || 0);   if (!(forWho && forWho.buffs && (forWho.buffs.sk_royal_shield || 0) > 0) && _teamAuraHas('sk_royal_shield', forWho)) v += ((DB.skills.sk_royal_shield && DB.skills.sk_royal_shield.d && DB.skills.sk_royal_shield.d.ac) || 0); return v; }

function teamDmgReduceMult(forMinion) { let m = 1; if (forMinion && _teamAuraHas('sk_illu_avatar')) m *= (1 - (((DB.skills.sk_illu_avatar && DB.skills.sk_illu_avatar.dmgTakenReduce) || 0) / 100)); return m; }

function avatarSelfDmgReduceMult(ent) { if (ent && ent.buffs && (ent.buffs.sk_illu_avatar || 0) > 0) return (1 - (((DB.skills.sk_illu_avatar && DB.skills.sk_illu_avatar.dmgTakenReduce) || 0) / 100)); return 1; }


function teamIlluAura(forWho, forMinion) {
    let ed = 0, eh = 0, md = 0, royalEd = 0;
    if (forMinion) {
        if (_teamAuraHas('sk_illu_ogre', forWho))   { let o = (DB.skills.sk_illu_ogre   && DB.skills.sk_illu_ogre.d)   || {}; ed += o.extraDmg || 0; eh += o.extraHit || 0; }   
        if (_teamAuraHas('sk_illu_avatar', forWho)) { let a = (DB.skills.sk_illu_avatar && DB.skills.sk_illu_avatar.d) || {}; ed += a.extraDmg || 0; }                            
        if (_teamAuraHas('sk_illu_lich', forWho))   { let l = (DB.skills.sk_illu_lich   && DB.skills.sk_illu_lich.d)   || {}; md += l.magicDmg || 0; }                            
    }
    if (!(forWho && forWho.buffs && (forWho.buffs.sk_royal_burnweapon || 0) > 0) && _teamAuraHas('sk_royal_burnweapon', forWho)) {
        let r = (DB.skills.sk_royal_burnweapon && DB.skills.sk_royal_burnweapon.d) || {};
        royalEd = r.extraDmg || 0; ed += royalEd; eh += r.extraHit || 0;
    }
    
    
    
    let mel = 0;
    if (!(forWho && forWho.buffs && (forWho.buffs.sk_elf_dancefire || 0) > 0) && _teamAuraHas('sk_elf_dancefire', forWho)) {
        let f = (DB.skills.sk_elf_dancefire && DB.skills.sk_elf_dancefire.d) || {};
        mel = f.meleeDmg || 0;
    }
    if (ed === 0 && eh === 0 && md === 0 && mel === 0) return null;
    return { ed: ed, eh: eh, md: md, mel: mel, royalEd: royalEd };
}
function enemyAttackAlly(mob, ally, isBasicAttack = false) {
    if (!GiranPartyView.canFight(ally)) return;
    if(window.GiranCombat && !GiranCombat.permits(mob,ally,'basic'))return;
    if (!ally) return;
    if (bindMobBlockedVs(mob, ally)) return;   
    if (!ally.statuses) ally.statuses = {};
    let _snap = _allyStatusSnap(ally);   
    try { return _enemyAttackAllyInner(mob, ally, isBasicAttack); }
    finally { _allyStatusInflictHeal(ally, _snap); }
}
function _enemyAttackAllyInner(mob, ally, isBasicAttack = false) {
    if (!mob || mob.curHp <= 0 || !ally || ally._downed || (ally.curHp || 0) <= 0) return;
    if (typeof _mobAnimTrigger === 'function') _mobAnimTrigger(mob, 'attack');   
    mob._facePartyKey = 'A:' + String(ally._slot || '');   
    delete mob._faceTgt;
    let d = ally.d || {};
    
    {
        let _titanEr = (ally.skills && ally.skills.includes('sk_warrior_titan_bullet') && (ally.curHp || 0) < (ally.mhp || 1) * ((ally.cls === 'warrior' && allyHasMastery(ally, 'k_rebound')) ? 0.8 : 0.4)) ? 50 : 0;   
        let _evStack = allyHasMastery(ally, 'd_evade') ? (ally._darkEvadeStack || 0) : 0;   
        let _stealthDodge = !!(ally.buffs && ally.buffs.sk_dark_stealth > 0);   
        if (!(d.noEvade && !_stealthDodge) && (_stealthDodge || roll(1, 100) <= Math.min(window.__afkEvadeCap || 100, (effResistPct((d.er || 0) + _titanEr + _evStack) + (window.GiranMagicMerchant?.arrowEvade(ally,mob)||0)) * gangEvadeMul(mob, 'A:' + String(ally._slot || '')))  )) {   
            logCombat(`<span class="text-sky-300 font-bold">\u5354\u529b·${ally._allyName}</span> \u8ff4\u907f\u4e86 <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684\u653b\u64ca\u3002`, 'evade', 'enemy');
            if (allyHasMastery(ally, 'd_evade')) { ally._darkEvadeStack = 0; ally._darkEvadeSure = true; ally._darkEvadeCrit = true; }   
            if (_stealthDodge) { ally.buffs.sk_dark_stealth = 0; ally._darkStealthCd = state.ticks + 50; logCombat(`<span class="text-fuchsia-300">\u5354\u529b·${ally._allyName} \u7684\u6697\u5f71\u96b1\u853d\u6d88\u6563\u4e86\u3002</span>`, 'magic', 'mercenary'); }   
            return;
        }
        if (allyHasMastery(ally, 'd_evade')) ally._darkEvadeStack = (ally._darkEvadeStack || 0) + 1;   
    }
    let st = mob.st || newMobStatus();
    if (st.terror > 0 && Math.random() < 0.90) { logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u9677\u5165\u6050\u61fc\uff0c\u653b\u64ca\u843d\u7a7a\u3002`, 'miss', 'enemy'); return; }
    let mobHitBonus = mobRageHitBonus(mob) - (st.blindVal || 0) - (st.weaken > 0 ? 2 : 0) - (st.disease > 0 ? 4 : 0) + ((mob._siegeHitEnd > state.ticks) ? 2 : 0) + tamerAuraHit(mob);
    let hitValue = stretchHitValue(mob.lv + mobHitBonus - (ally.lv || 1) + ((d.ac || 0) - teamAcBonus(ally)) + (ally.statuses.disease > 0 ? 8 : 0));   
    let rollHit = roll(1, 20), hit = false, heavy = false;
    if (rollHit === 20) { hit = true; heavy = true; }
    else if (rollHit !== 1 && hitValue >= rollHit) hit = true;
    if (!hit) { logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u5c0d <span class="text-sky-300 font-bold">\u5354\u529b·${ally._allyName}</span> \u7684\u653b\u64ca\u672a\u547d\u4e2d\u3002`, 'miss', 'enemy'); return; }
    
    if (mob.un && ally.eq && ally.eq.shield) {
        let _tsd = DB.items[ally.eq.shield.id];
        if (_tsd && _tsd.undeadImmune && (ally._tombImmuneAt || 0) <= state.ticks) {
            ally._tombImmuneAt = state.ticks + (_tsd.undeadImmune.cdSec || 5) * 10;
            logCombat(`<span class="font-bold" style="color:#e7d2a7;">\u3010\u5354\u529b·${ally._allyName}·${_tsd.n}\u3011</span>\u5341\u5b57\u8056\u5370\u9583\u8000\uff0c<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684\u653b\u64ca\u88ab\u5b8c\u5168\u7121\u6548\u5316\uff01`, 'player-special', 'mercenary');
            return;
        }
    }
    
    if ((ally.buffs && ally.buffs.sk_elf_earthshield > 0)) {
        logCombat(`\u5927\u5730\u5c4f\u969c \u62b5\u64cb\u4e86 <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u5c0d \u5354\u529b·${ally._allyName} \u7684\u653b\u64ca\uff01`, 'magic');
        return;
    }
    
    if (mob.e === 'fire' && d.fireNullify && state.ticks >= (ally._fireNullCd || 0)) {
        ally._fireNullCd = state.ticks + (d.fireNullifyTicks || 100);
        logCombat(`<span class="font-bold" style="color:#fca5a5;">\u3010\u706b\u71b1\u611b\u610f\u3011</span>\u5354\u529b·${ally._allyName} \u5316\u89e3\u4e86 <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684\u706b\u5c6c\u6027\u653b\u64ca\u3002`, 'magic');
        return;
    }
    let dc = (mob.dmg && mob.dmg[0]) || 1, ds = (mob.dmg && mob.dmg[1]) || 1;
    let totalDmg = (heavy ? dc * ds : roll(dc, ds)) + ((mob.db || 0) - (isBasicAttack ? Math.max(0, Number(mob._corrosiveJellyAtkDown) || 0) : 0) - (st.weaken > 0 ? 4 : 0) - (st.broken > 0 ? 2 : 0) - ((st.confuse > 0 || st.panic > 0) ? 10 : 0) - (st.doom > 0 ? 20 : 0) + ((mob._siegeDmgEnd > state.ticks) ? 4 : 0));
    if (mob._sherine) totalDmg = (totalDmg * (mob._sherineMad ? 3 : 2));
    if (mob._grace) totalDmg = (totalDmg * 1.5);
    if (window.__afkPetTankRaw) totalDmg = totalDmg * window.__afkPetTankRaw(ally, totalDmg, mob, 'phys', null);    
    let resFactor = 1.0;
    if (mob.e === 'fire' && d.resFire) resFactor -= effResistPct(d.resFire) / 100;
    if (mob.e === 'water' && d.resWater) resFactor -= effResistPct(d.resWater) / 100;
    if (mob.e === 'earth' && d.resEarth) resFactor -= effResistPct(d.resEarth) / 100;
    if (mob.e === 'wind' && d.resWind) resFactor -= effResistPct(d.resWind) / 100;
    totalDmg = (totalDmg * ((window.__afkEleMult && mob.e && mob.e !== 'none') ? window.__afkEleMult(d, mob.e, true) : Math.max(0, Math.min(1, resFactor))));    
    if (d.wearerEle && mob.e && mob.e !== 'none') totalDmg = Math.max(1, (totalDmg * elementCounterMult(mob.e, d.wearerEle)));   
    let acGap = Math.max(0, 10 - ((d.ac || 0) - teamAcBonus(ally)));   
    let rndDrMax = (ally.cls === 'knight') ? Math.floor(acGap / 2) : ((ally.cls === 'elf' || ally.cls === 'dark' || ally.cls === 'dragon' || ally.cls === 'warrior') ? Math.floor(acGap / 3) : (ally.cls === 'illusion' ? Math.floor(acGap / 4) : Math.floor(acGap / 5)));
    rndDrMax = Math.max(0, rndDrMax);
    let rndDrMin = Math.floor(rndDrMax / 3);   
    totalDmg -= (d.dr || 0) + rndDrMin + Math.floor(Math.random() * (rndDrMax - rndDrMin + 1));
    const __afkDr0 = totalDmg;    
    if (ally._setIron3) totalDmg = (totalDmg * 0.8);   
    totalDmg = (totalDmg * avatarSelfDmgReduceMult(ally));   
    totalDmg = (totalDmg * allyBuffDmgReduceMult(ally));   
    if (heavy && (d.crushDr || 0) > 0) totalDmg = (totalDmg * (1 - Math.min(80, d.crushDr) / 100));   
    if ((d.physDrGated || 0) > 0 && state.ticks >= (ally._physDrCd || 0)) { totalDmg = (totalDmg * (1 - Math.min(90, d.physDrGated) / 100)); ally._physDrCd = state.ticks + 30; }
    if (window.__afkNoneRes && __afkDr0 > 0) totalDmg = Math.max(totalDmg, Math.floor(__afkDr0 * 0.25));       
    
    { let _alp = ally.eq && ally.eq.shield && equipmentBaseId(ally.eq.shield) === 'relic_guard_towershield' && ally.eq.wpn && equipmentBaseId(ally.eq.wpn) === 'relic_bk_lance';
      if (ally.eq && ally.eq.shield && (!player.classicMode || _alp)) { let _sh = DB.items[ally.eq.shield.id]; let _bc = _alp ? 100 : ((_sh && _sh.block) ? (heavy ? _sh.block : _sh.block * 0.3) : 0); if (_bc > 0 && Math.random() * 100 < _bc) totalDmg = (totalDmg * 0.5); } }
    totalDmg = (totalDmg * mobRageDmgMult(mob));   
    if (isBasicAttack && typeof ironGuardTauntWeakensAttack === 'function' && ironGuardTauntWeakensAttack(mob)) totalDmg = (totalDmg * 0.9);   
    totalDmg = Math.max(1, (Math.max(1, totalDmg) * riftDamageMult()));   
    totalDmg = Math.max(0, (totalDmg * raceDrMult(ally, mob)));   
        totalDmg = Math.floor(totalDmg);    
    totalDmg = allyDollDamageReduced(ally, totalDmg);   
    totalDmg = shieldDmgReduceProc(ally, totalDmg);   
    
    if ((d.dmgReflect || 0) > 0 && totalDmg > 0 && mob.curHp > 0 && Math.random() * 100 < d.dmgReflect) {
        let _rf = Math.max(1, Math.floor(totalDmg * fragileMult(mob)));
        let _rfBf = mob.curHp;
        mob.curHp -= _rf; mob.justHit = 'magic'; mobWake(mob);
        _dpsAllyReact(ally, _rfBf, _rf);   
        logCombat(`<span class="font-bold" style="color:#f0abfc;text-shadow:0 0 6px #d946ef;">\u3010\u9b45\u9b54\u5973\u7687\u7684\u8a98\u60d1\u3011</span>\u9b45\u60d1\u53cd\u566c\uff01<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u627f\u53d7\u4e86 ${_rf} \u9ede\u50b7\u5bb3\uff0c\u5354\u529b·${ally._allyName} \u514d\u75ab\u4e86\u6b64\u6b21\u653b\u64ca\u3002`, 'magic');
        if (mob.curHp <= 0) { let _mi = mapState.mobs.findIndex(m => m && m.uid === mob.uid); if (_mi !== -1) killMob(_mi); }
        return;
    }
    if (window.__afkNoneRes) totalDmg = window.__afkNoneRes(d, totalDmg);    
    if (typeof window.__afkTaken === 'function') totalDmg = window.__afkTaken(ally, totalDmg, mob, 'phys');    
    if (window.AFK_RELIC_RUNTIME) totalDmg = window.AFK_RELIC_RUNTIME.incoming(ally,totalDmg,mob,{kind:'melee',element:mob.e||'none',heavy:typeof heavy!=='undefined'&&heavy});
    ally.curHp -= totalDmg;
    if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.afterIncoming(ally,totalDmg,mob);  
    if (isBasicAttack && totalDmg > 0) corrosiveJellySkinOnBasicHit(mob, ally);
    
    if (heavy && ally.eq && ally.eq.helm) {
        let _gmda = DB.items[ally.eq.helm.id];
        if (_gmda && _gmda.golemMarkDebuff) {
            let _gmaWas = (ally._golemMrDebuffUntil || 0) > state.ticks;
            ally._golemMrDebuffUntil = state.ticks + golemMarkDurationTicks();
            if (!_gmaWas && typeof _allyLevelRecompute === 'function') _allyLevelRecompute(ally);
        }
    }
    
    if (heavy && ally.curHp > 0 && ally.eq && ally.eq.shield) {
        let _ctd = DB.items[ally.eq.shield.id];
        if (_ctd && _ctd.crushTornado) {
            logCombat(`<span class="font-bold" style="color:#86efac;text-shadow:0 0 6px #16a34a;">\u3010\u5354\u529b·${ally._allyName}·${_ctd.n}\u3011</span>\u7403\u5fc3\u98a8\u66b4\u6399\u812b\u675f\u7e1b\uff0c\u9f8d\u6372\u98a8\u5e2d\u6372\u6575\u9663\uff01`, 'player-special', 'mercenary');
            let _ctm = mapState.mobs.find(m => m && m.curHp > 0 && !m._dead);
            if (_ctm && typeof allyProcFreeMagicSkill === 'function') allyProcFreeMagicSkill(ally, _ctm, 'sk_tornado', 0, false, _ctd);
        }
    }
    if (totalDmg > 0 && !ally._stunCycle) { ally._atkCd = (ally._atkCd || 0) + (window.__afkHitstunFor ? window.__afkHitstunFor(ally) : ((ally.d && ally.d.hitstun) || 0)); ally._stunCycle = true; }       
    logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u653b\u64ca <span class="text-sky-300 font-bold">\u5354\u529b·${ally._allyName}</span>\uff0c\u9020\u6210 ${totalDmg} \u9ede\u50b7\u5bb3\u3002`, 'enemy', 'enemy');
    allyReflectOnHit(ally, mob, totalDmg, false);   
    if ((d.thornsDmg || 0) > 0 && mob.curHp > 0 && totalDmg > 0) {   
        let _th = d.thornsDmg;
        let _thBf = mob.curHp;
        mob.curHp -= _th; mob.justHit = 'magic'; mobWake(mob);
        _dpsAllyReact(ally, _thBf, _th);   
        logCombat(`<span class="font-bold" style="color:#a3a3a3;">\u3010\u5c16\u523a\u3011</span>\u5354\u529b·${ally._allyName} \u7684\u5c16\u523a\u56de\u64ca\uff0c\u5c0d <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u9020\u6210 ${_th} \u9ede\u50b7\u5bb3\u3002`, 'magic');
        if (mob.curHp <= 0) { let _mi = mapState.mobs.findIndex(m => m && m.uid === mob.uid); if (_mi !== -1) killMob(_mi); }
    }
    if ((d.hurtExplode || 0) > 0 && totalDmg > 0) _dpsAllyReactWrap(ally, () => bombFlowerExplode(ally));   
    if (totalDmg > 0) _allyRelicOnDamageHeal(ally);   
    
    if (ally.curHp > 0 && mob.onHitPoison  ) {
        let _ohp = mob.onHitPoison;
        let _ohc = Math.max(0, ((_ohp.pbase !== undefined ? _ohp.pbase : 150) - (d.mr || 0)) / 2);
        if (Math.random() * 100 < _ohc) {
            if (allyStatusResisted(ally,'poison',mob)) logCombat(`<span class="text-sky-300 font-bold">\u5354\u529b·${ally._allyName} \u62b5\u6297\u4e86\u4e2d\u6bd2\uff01</span>`, 'magic');
            else {
                let _ohD = Math.floor(((mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1)) * (_ohp.d || 10) * mobRageDmgMult(mob));
                (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'poison',(_ohp.dur || 20) * 10,mob):(ally.statuses.poison=(_ohp.dur || 20) * 10));  
                ally.statuses.poisonDmg = _ohD;
                ally.statuses.poisonTick = (_ohp.tick || 5) * 10;
                logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684${_ohp.skn || '\u6bd2\u7d20'}\u4f7f\u5354\u529b·${ally._allyName}\u4e2d\u6bd2\u4e86\uff01\u6bcf ${_ohp.tick || 5} \u79d2\u53d7\u5230 ${_ohD} \u9ede\u56fa\u5b9a\u50b7\u5bb3\u3002`, 'enemy');
            }
        }
    }
    if (totalDmg > 0 && ally.curHp > 0 && typeof allyRapidfire === 'function') _dpsAllyReactWrap(ally, () => allyRapidfire(ally, true, true));   
    if (ally.curHp <= 0) { ally.curHp = 0; ally._downed = true; ally._reviveCd = 150; logCombat(`<span class="text-amber-400 font-bold">\u5354\u529b\u50ad\u5175 ${ally._allyName} \u5012\u4e0b\u4e86\uff01\uff08\u53ef\u7528\u8fd4\u751f\u8853\u7acb\u5373\u5fa9\u6d3b\uff0c\u6216 15 \u79d2\u5f8c\u81ea\u52d5\u4f7f\u7528\u5fa9\u6d3b\u5377\u8ef8\uff0c\u6216\u56de\u6751\u514d\u8cbb\u5fa9\u6d3b\uff09</span>`, 'enemy', 'enemy'); try { renderSquadPanel(); } catch (e) {} }
}

 

function pvpChaoticDeathItemLoss() {
    if (!player || !player.eq || !Array.isArray(player.inv)) return;
    if (typeof isSiegeArea === 'function' && isSiegeArea(mapState.current)) return;   
    if (typeof pvpClampAlignment === 'function' && pvpClampAlignment(player.alignmentValue) >= -10000) return;
    if (typeof pvpClampAlignment !== 'function' && (Number(player.alignmentValue) || 0) >= -10000) return;
    if (Math.random() >= 0.01) return;
    let candidates = [];
    for (let slot in player.eq) {
        let it = player.eq[slot];
        if (it && it.id && DB.items[it.id] && !it.lock && !DB.items[it.id].noSell && !DB.items[it.id].noJunk) candidates.push({ kind: 'eq', slot: slot, item: it });   
    }
    player.inv.forEach((it, index) => {
        if (it && it.id && DB.items[it.id] && !it.lock && !DB.items[it.id].noSell && !DB.items[it.id].noJunk) candidates.push({ kind: 'inv', index: index, item: it });
    });
    if (!candidates.length) return;
    let pick = candidates[Math.floor(Math.random() * candidates.length)];
    let name = (typeof getItemFullName === 'function') ? getItemFullName(pick.item) : (DB.items[pick.item.id] ? DB.items[pick.item.id].n : pick.item.id);
    
    
    try {
        if (!Array.isArray(player.pvpLostItems)) player.pvpLostItems = [];
        player.pvpLostItems.push({ t: Date.now(), from: pick.kind, slot: pick.kind === 'eq' ? pick.slot : null, item: JSON.parse(JSON.stringify(Object.assign({}, pick.item, { cnt: 1 }))) });
        if (player.pvpLostItems.length > 5) player.pvpLostItems = player.pvpLostItems.slice(-5);
    } catch (e) {}
    if (pick.kind === 'eq') {
        if ((pick.item.cnt || 1) > 1) pick.item.cnt -= 1;
        else player.eq[pick.slot] = null;
    } else {
        let live = player.inv[pick.index];
        if (!live || live !== pick.item) live = player.inv.find(it => it === pick.item || (pick.item.uid && it && it.uid === pick.item.uid));
        if (live) {
            if ((live.cnt || 1) > 1) live.cnt -= 1;
            else player.inv = player.inv.filter(it => it !== live);
        }
    }
    logSys(`<span class="text-red-400 font-bold">\u90aa\u60e1\u503c\u904e\u4f4e\uff0c\u6b7b\u4ea1\u6642\u907a\u5931\u4e86 ${name}\u3002</span>`);
    try { calcStats(); renderTabs(true); updateUI(); } catch (e) {}
}

function killPlayer() {
    if(player.dead)return;
    player.hp = 0;
    player.dead = true; 
    
    
    
    
    let _duelDeath = (typeof pvpArenaDeathExempt === 'function') && pvpArenaDeathExempt();
    if (!_duelDeath) {
        let _pvpKillers = mapState.mobs.filter(m => m && m.trollPlayer);
        if (_pvpKillers.length && typeof pvpOnPlayerDeath === 'function') pvpOnPlayerDeath(_pvpKillers);
        if (player.trollPlayers && player.trollPlayers.length) {   
            let _tn = mapState.mobs.filter(m => m && m.trollPlayer).map(m => m.n);
            if (_tn.length) {
                let _n0 = player.trollPlayers.length;
                player.trollPlayers = player.trollPlayers.filter(t => t && (t.pvpRevenge || t.noExpire || !_tn.includes(t.n)));
                if (player.trollPlayers.length !== _n0) logSys("<span class=\"text-rose-300\">\u767d\u76ee\u73a9\u5bb6\u5fc3\u6eff\u610f\u8db3\u5730\u96e2\u958b\u4e86\u2026\u2026</span>");
            }
        }
    }
    
    
    player.summon = null;
    player.charmed = null;
    player.buffs.sk_charm = 0;
    
    if (player.summonsV2 && player.summonsV2.length) { player.summonsV2 = []; try { if (typeof renderSummonPanel === 'function') renderSummonPanel(true); } catch (e) {} }
    if (typeof necroDismissAll === 'function') necroDismissAll();   
    
    player.skills.forEach(s => { if(DB.skills[s] && DB.skills[s].summon) player.buffs[s] = 0; });
    
    if(player.cls === 'illusion') player.skills.forEach(s => { let _d = DB.skills[s]; if(_d && (_d.cube || _d.illuSummon || _d.painReflect || _d.dmgTakenReduce)) player.buffs[s] = 0; });
    
    if (state.riftRun) {
        logSys('<span class="text-red-500 font-bold text-lg">\u4f60\u5728\u6642\u7a7a\u88c2\u75d5\u4e2d\u529b\u7aed\u5012\u4e0b\u2026\u2026\uff08\u6642\u7a7a\u88c2\u75d5\uff1a\u6b7b\u4ea1\u4e0d\u640d\u5931\u7d93\u9a57\uff09</span>');
        logCombat('\u4f60\u7684\u89d2\u8272\u5df2\u7d93\u6b7b\u4ea1\u3002', 'enemy');
        riftEndRun();   
        player.dead = false;
        player.statuses = { stun: 0, freeze: 0, stone: 0, poison: 0, poisonDmg: 0, poisonTick: 0, burn: 0, burnDmg: 0, burnTick: 0, scald: 0, scaldDmg: 0, scaldTick: 0, bleed: 0, bleedDmg: 0, bleedTick: 0, sleep: 0, silence: 0, paralyze: 0, magicseal: 0, armorBreak: 0, slowAtk: 0, cleave: 0, evilAura: 0 };   
        document.getElementById('btn-revive').classList.add('hidden');
        { let ip = document.getElementById('btn-revive-inplace'); if(ip) ip.classList.add('hidden'); }
        setMapSelectors('town_rift');
        calcStats();
        changeMap(true);   
        saveGame();
        return;
    }
    if (!_duelDeath) pvpChaoticDeathItemLoss();   
    let msg = "\u4f60\u7684\u89d2\u8272\u5df2\u7d93\u6b7b\u4ea1\u3002\uff08\u6b7b\u4ea1\u4e0d\u640d\u5931\u7d93\u9a57\u503c\u3002\uff09";
    let _siegeDeath = (typeof isSiegeArea === 'function' && typeof mapState !== 'undefined' && mapState && isSiegeArea(mapState.current));
    
    if (_duelDeath) {
        msg = '\u4f60\u5728\u6c7a\u9b25\u4e2d\u5012\u4e0b\u4e86\u3002<span class="text-emerald-300">\uff08\u6c7a\u9b25\u843d\u6557\uff1a\u4e0d\u640d\u5931\u7d93\u9a57\u3001\u4e0d\u6389\u843d\u88dd\u5099\u3001\u4e0d\u5f71\u97ff\u6027\u5411\u503c\uff09</span>';
    } else if (player.classicMode && !_siegeDeath) {
        let _actualLoss;    
        if (typeof window.__afkClassicDeath === 'function') _actualLoss = window.__afkClassicDeath(player);
        else { let _lossCap = Math.floor((getExpReq(player.lv) || 0) * 0.05); let _before = player.exp; player.exp = Math.max(0, player.exp - _lossCap); _actualLoss = _before - player.exp; }
        msg = `\u4f60\u7684\u89d2\u8272\u5df2\u7d93\u6b7b\u4ea1\u3002<span class="text-red-300">\uff08\u7d93\u5178\u6a21\u5f0f\uff1a\u640d\u5931\u4e86 ${_actualLoss} \u9ede\u7d93\u9a57\uff09</span>`;
        
        if (_actualLoss > 0) {
            if (!Array.isArray(player.deathLog)) player.deathLog = [];
            player.deathLog.push({ lv: player.lv, loss: _actualLoss, t: Date.now() });
            while (player.deathLog.length > 10) player.deathLog.shift();
        }
    } else if (player.classicMode && _siegeDeath) {
        msg = '\u4f60\u7684\u89d2\u8272\u5df2\u7d93\u6b7b\u4ea1\u3002<span class="text-amber-300">\uff08\u653b\u57ce\u5340\uff1a\u6b7b\u4ea1\u4e0d\u640d\u5931\u7d93\u9a57\u503c\u3002\uff09</span>';
    }

    
    logSys(`<span class="text-red-500 font-bold text-lg">${msg}</span>`);
    logCombat(`\u4f60\u7684\u89d2\u8272\u5df2\u7d93\u6b7b\u4ea1\u3002`, 'enemy');
    
    
    if (!_duelDeath) {
        document.getElementById('btn-revive').classList.remove('hidden');
        updateReviveInPlaceBtn();   
        player.giranDeath={map:mapState.current,home:window.GiranGates?.homeDestination()||getHomeTown()};
        if(state.prideClimb)Object.assign(player.giranDeath,{prideClimb:true,prideFloor:state.prideFloor,prideRanked:!!state.prideRanked});
        if(state.oblivion)player.giranDeath.oblivion=state.oblivion;
        if(state.antharas)player.giranDeath.antharas=state.antharas;
        saveGame();
    }
    updateUI();
}









function trollCounterBarrierOnDamage(mob, dmg, ally) {
    if (!mob || !(dmg > 0) || !((mob._counterBarrier || 0) > 0) || mob.curHp <= 0 || mob._dead) return;
    mob._counterBarrier = 0;
    logCombat(`<span class="font-bold" style="color:#fbbf24;">\u3010\u53cd\u64ca\u5c4f\u969c\u3011</span><span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684\u5c4f\u969c\u56de\u61c9\u4e86\u653b\u64ca\uff01`, 'enemy');
    if (ally) { if (typeof enemyAttackAlly === 'function') enemyAttackAlly(mob, ally); }
    else if (!player.dead) enemyPhysicalAttack(mob, mapState.mobs.indexOf(mob), 0);
}
function reflectWallOnDamage(mob, dmg, kind, ally) {
    trollCounterBarrierOnDamage(mob, dmg, ally);   
    if (!mob || !mob._reflectWall || !(dmg > 0)) return;
    let rw = mob._reflectWall;
    if (state.ticks > rw.until) { mob._reflectWall = null; return; }
    if (rw.kind === 'all') rw = Object.assign({}, rw, { kind: kind });    
    if (rw.kind !== kind && !(rw.kind === 'phys' && (kind === 'melee' || kind === 'ranged'))) return;    
    
    if (rw.block) {
        if(window.LineageClassCombat&&window.LineageClassCombat.broken(mob,kind==='magic'?'magic':'phys'))return;
        if (mob._dead) return;
        mob.curHp = Math.min(mob.hp, mob.curHp + dmg);
        let _now = Date.now();
        if (!reflectWallOnDamage._blockLogAt || _now - reflectWallOnDamage._blockLogAt >= 1000) {
            reflectWallOnDamage._blockLogAt = _now;
            logCombat(`<span class="font-bold" style="color:#a78bfa;">\u3010\u6050\u6016\u7684\u9762\u8c8c\u3011</span><span class="${getMobColor(mob.lv)}">${mob.n}</span> \u514d\u75ab\u4e86${{ melee: '\u8fd1\u8ddd\u96e2', ranged: '\u9060\u8ddd\u96e2', magic: '\u9b54\u6cd5', phys: '\u7269\u7406' }[rw.kind] || rw.kind}\u50b7\u5bb3\uff01`, 'enemy');
        }
        return;
    }
    if (mob.curHp <= 0) return;
    let _k = { melee: '\u8fd1\u8ddd\u96e2', ranged: '\u9060\u8ddd\u96e2', magic: '\u9b54\u6cd5', phys: '\u7269\u7406' }[rw.kind] || rw.kind;
    if (ally) {
        if (window.AFK_RELIC_RUNTIME) dmg=window.AFK_RELIC_RUNTIME.incoming(ally,dmg,mob,{kind:kind,origin:'reflection',main:false,direct:true});
        ally.curHp -= dmg;
        if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.afterIncoming(ally,dmg,mob);  
        logCombat(`<span class="font-bold" style="color:#f87171;text-shadow:0 0 6px #dc2626;">\u3010\u8840\u58c1\u7a7a\u9593\u3011</span><span class="${getMobColor(mob.lv)}">${mob.n}</span> \u53cd\u5f48\u4e86${_k}\u50b7\u5bb3\uff0c\u5354\u529b·${ally._allyName} \u53d7\u5230 ${dmg} \u9ede\u50b7\u5bb3\uff01`, 'enemy');
        if (ally.curHp <= 0) { ally.curHp = 0; ally._downed = true; ally._reviveCd = 150; logCombat(`<span class="text-amber-400 font-bold">\u5354\u529b\u50ad\u5175 ${ally._allyName} \u5012\u4e0b\u4e86\uff01\uff08\u53ef\u7528\u8fd4\u751f\u8853\u7acb\u5373\u5fa9\u6d3b\uff0c\u6216 15 \u79d2\u5f8c\u81ea\u52d5\u4f7f\u7528\u5fa9\u6d3b\u5377\u8ef8\uff0c\u6216\u56de\u6751\u514d\u8cbb\u5fa9\u6d3b\uff09</span>`, 'enemy'); try { renderSquadPanel(); } catch (e) {} }
    } else {
        if (window.AFK_RELIC_RUNTIME) dmg=window.AFK_RELIC_RUNTIME.incoming(player,dmg,mob,{kind:kind,origin:'reflection',main:false,direct:true});
        player.hp -= dmg;
        if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.afterIncoming(player,dmg,mob);  
        logCombat(`<span class="font-bold" style="color:#f87171;text-shadow:0 0 6px #dc2626;">\u3010\u8840\u58c1\u7a7a\u9593\u3011</span><span class="${getMobColor(mob.lv)}">${mob.n}</span> \u53cd\u5f48\u4e86${_k}\u50b7\u5bb3\uff0c\u4f60\u53d7\u5230 ${dmg} \u9ede\u50b7\u5bb3\uff01`, 'enemy');
        if (player.hp <= 0 && typeof killPlayer === 'function') killPlayer();
    }
}


function terrorVisageOnDamage(mob, dmg, kind) {
    if (!mob || !mob._reflectWall || !mob._reflectWall.block || !(dmg > 0)) return false;
    let before = mob.curHp;
    reflectWallOnDamage(mob, dmg, kind, null);
    return mob.curHp > before;
}

function shieldDmgReduceProc(who, dmg) {
    if (!(dmg > 0) || !who || !who.eq || !who.eq.shield) return dmg;
    let it = who.eq.shield, d0 = DB.items[it.id];
    if (!d0 || !d0.dmgReduceProc) return dmg;
    let p = d0.dmgReduceProc, rate = (p.rate || 0) + (p.per || 0) * (it.en || 0);
    if (Math.random() * 100 >= rate) return dmg;
    logCombat(`<span class="font-bold" style="color:#93c5fd;">\u3010${d0.n}\u3011</span>\u76fe\u724c\u5438\u6536\u4e86\u90e8\u5206\u885d\u64ca\uff08\u50b7\u5bb3 -${p.amt || 50}\uff09\u3002`, 'player');
    return Math.max(0, dmg - (p.amt || 50));
}
function animateMobCast(mob) {
    if (mob && mob.curHp > 0 && typeof _mobAnimTrigger === 'function') _mobAnimTrigger(mob, 'skill');   
    if (mob && mob.curHp > 0) { try { if (typeof playMobSkill === 'function') playMobSkill(mob); } catch (e) {} }   
    if (mob && mob.curHp > 0 && (mob.n === '\u6b7b\u4ea1\u9a0e\u58eb' || mob.n === '\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af')) { try { if (typeof vfxCastShake === 'function') vfxCastShake(); } catch (e) {} }   
}
function castMobMagic(mob, sk) {
    if (!sk || !mob || mob.curHp<=0) return;
    const reachable = actor => !window.GiranCombat || GiranCombat.permits(mob,actor,'magic');
    const captainInRange=!player.dead&&reachable(player);
    const redirectable = !!sk.dmg || ['stone', 'paralyze', 'silence', 'magicseal', 'freeze', 'sleep', 'scald', 'stun', 'slowatk', 'poison', 'burn', 'bleed', 'frost_breath', 'weaken', 'disease', 'potionfrost', 'foulwater'].includes(sk.type);
    if (!redirectable) {
        if(captainInRange || ['reflectwall','terror_visage','counter_barrier'].includes(sk.type)){
            animateMobCast(mob);applyMobMagic(mob,sk);
        }
        return;
    }
    let allies = GiranPartyView.combatAllies().filter(a => a && !a._downed && (a.curHp || 0) > 0);
    let pets = (typeof petsOutList === 'function') ? petsOutList().filter(p => p && !p._downed && (p.hp || 0) > 0) : [];
    let sums = (typeof summonV2List === 'function') ? summonV2List().filter(s => s && !s._downed && (s.hp || 0) > 0) : [];   
    if (typeof necroSkeletonList === 'function') sums = sums.concat(necroSkeletonList().filter(s => s && !s._downed && (s.hp || 0) > 0));   
    if (typeof mercSummonList === 'function') sums = sums.concat(mercSummonList());   
    let guards = (typeof guardAliveList === 'function') ? guardAliveList() : [];   
    allies=allies.filter(reachable);pets=pets.filter(reachable);sums=sums.filter(reachable);guards=guards.filter(reachable);
    if(!captainInRange&&!allies.length&&!pets.length&&!sums.length&&!guards.length)return;
    animateMobCast(mob);
    let petWeight = petAggroWeight;   
    let _gW = (typeof guardAggroWeight === 'function') ? guardAggroWeight : (() => 4);
    let sumIn = !!sk.dmg && sums.length;   
    let guardIn = !!sk.dmg && guards.length;   
    if ((typeof MOB_PARTY_AOE_SKILLS !== 'undefined') && MOB_PARTY_AOE_SKILLS.has(sk.skn)) {   
        if (captainInRange) applyMobMagic(mob, sk);
        for (let a of allies) { if (mob.curHp <= 0) break; applyMobMagicToAlly(mob, sk, a); }
        for (let p of pets) { if (mob.curHp <= 0) break; if (typeof applyMobMagicToPet === 'function') applyMobMagicToPet(mob, sk, p); }
        for (let s of sums) { if (mob.curHp <= 0) break; if (typeof applyMobMagicToSummon === 'function') applyMobMagicToSummon(mob, sk, s); }   
        for (let g of guards) { if (mob.curHp <= 0) break; if (typeof applyMobMagicToGuard === 'function') applyMobMagicToGuard(mob, sk, g); }   
        return;
    }
    if(!captainInRange&&!allies.length&&!pets.length&&!sumIn&&!guardIn)return;
    let ironTarget = (typeof ironGuardTauntTarget === 'function') ? ironGuardTauntTarget(mob) : null;
    if(ironTarget && (ironTarget===player?!captainInRange:!allies.includes(ironTarget)))ironTarget=null;
    if (ironTarget === player) { applyMobMagic(mob, sk); return; }
    if (ironTarget) { applyMobMagicToAlly(mob, sk, ironTarget); return; }
    if (!allies.length && !pets.length && !sumIn && !guardIn) { applyMobMagic(mob, sk); return; }
    let pool = aggroVictimPool(allies);
    pool.playerIn=pool.playerIn&&captainInRange;
    allies = pool.allies;
    let _tw = (typeof victimThreatWeight === 'function') ? victimThreatWeight : (m, e, b) => b;   
    let pw = pool.playerIn ? _tw(mob, player, mercAggroWeight(player)) : 0, total = pw; for (let a of allies) total += _tw(mob, a, mercAggroWeight(a));
    for (let p of pets) total += _tw(mob, p, petWeight(p));
    if (sumIn) for (let s of sums) total += _tw(mob, s, summonAggroWeight(s));   
    if (guardIn) for (let g of guards) total += _tw(mob, g, _gW(g));   
    if (total <= 0) { if(captainInRange)applyMobMagic(mob, sk); return; }
    let r = Math.random() * total; r -= pw;
    if (r < 0) { applyMobMagic(mob, sk); return; }
    for (let a of allies) { r -= _tw(mob, a, mercAggroWeight(a)); if (r < 0) { applyMobMagicToAlly(mob, sk, a); return; } }
    for (let p of pets) { r -= _tw(mob, p, petWeight(p)); if (r < 0) { if (typeof applyMobMagicToPet === 'function') applyMobMagicToPet(mob, sk, p); return; } }
    if (sumIn) for (let s of sums) { r -= _tw(mob, s, summonAggroWeight(s)); if (r < 0) { if (typeof applyMobMagicToSummon === 'function') applyMobMagicToSummon(mob, sk, s); return; } }   
    if (guardIn) for (let g of guards) { r -= _tw(mob, g, _gW(g)); if (r < 0) { if (typeof applyMobMagicToGuard === 'function') applyMobMagicToGuard(mob, sk, g); return; } }   
    if (pool.playerIn) applyMobMagic(mob, sk);
    else if (allies.length) applyMobMagicToAlly(mob, sk, allies[allies.length - 1]);
    else if (pets.length && typeof applyMobMagicToPet === 'function') applyMobMagicToPet(mob, sk, pets[pets.length - 1]);
    else if (sumIn && sums.length && typeof applyMobMagicToSummon === 'function') applyMobMagicToSummon(mob, sk, sums[sums.length - 1]);
    else if (guardIn) applyMobMagicToGuard(mob,sk,guards[guards.length-1]);
    else if (reachable(player)) applyMobMagic(mob, sk);
}


function _allyStatusSnap(ally) {
    if (!ally || !ally.statuses) return null;
    let s = {}; for (let k in ally.statuses) if (ally.statuses[k] > 0) s[k] = 1;
    return s;
}
function _allyStatusInflictHeal(ally, beforeKeys) {
    if (!beforeKeys || !ally || !ally.statuses || ally._downed) return;
    let heal = 0;
    if (ally.eq) for (let k in ally.eq) { let it = ally.eq[k]; if (!it || !it.id) continue; let d0 = DB.items[it.id]; if (d0 && d0.statusHealHp) heal += d0.statusHealHp; }
    if (!heal) return;
    for (let k in ally.statuses) {
        if (ally.statuses[k] > 0 && !beforeKeys[k]) {
            ally.curHp = Math.min(ally.mhp || 1, (ally.curHp || 0) + heal);
            logCombat(`<span class="text-emerald-300 font-bold">\u3010\u725b\u9b3c\u4e4b\u5b50\u7684\u9ed1\u6212\u3011</span>\u5354\u529b·${ally._allyName} \u56e0\u7570\u5e38\u72c0\u614b\u6fc0\u767c\u751f\u6a5f\uff0c\u6062\u5fa9\u4e86 ${heal} \u9ede HP\u3002`, 'heal', 'mercenary');
            return;
        }
    }
}

function applyMobMagicToAlly(mob, sk, ally) {
    if (!GiranPartyView.canFight(ally)) return;
    let _snap = _allyStatusSnap(ally);
    try { return _applyMobMagicToAllyInner(mob, sk, ally); }
    finally { _allyStatusInflictHeal(ally, _snap); }
}
function _applyMobMagicToAllyInner(mob, sk, ally) {
    if (!mob || mob.curHp <= 0 || !ally || ally._downed || (ally.curHp || 0) <= 0 || !sk) return;
    let d = ally.d || {};
    if (!ally.statuses) ally.statuses = {};
    let st = ally.statuses, mr = d.mr || 0, nm = '\u5354\u529b·' + ally._allyName;
    
    if (mob.un && ally.eq && ally.eq.shield) {
        let _tsd = DB.items[ally.eq.shield.id];
        if (_tsd && _tsd.undeadImmune && (ally._tombImmuneAt || 0) <= state.ticks) {
            ally._tombImmuneAt = state.ticks + (_tsd.undeadImmune.cdSec || 5) * 10;
            logCombat(`<span class="font-bold" style="color:#e7d2a7;">\u3010\u5354\u529b·${ally._allyName}·${_tsd.n}\u3011</span>\u5341\u5b57\u8056\u5370\u9583\u8000\uff0c<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684${sk.skn || '\u6cd5\u8853'}\u88ab\u5b8c\u5168\u7121\u6548\u5316\uff01`, 'player-special', 'mercenary');
            return;
        }
    }
    let _shMul = (mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1);   
    let _ch = (base) => Math.max(0, ((sk.pbase !== undefined ? sk.pbase : base) - mr) / 2);
    { let _rk = { freeze: 'freeze', stun: 'stun', paralyze: 'paralyze', slowatk: 'slow', poison: 'poison' }[sk.type]; if (_rk && allyStatusResisted(ally,_rk,mob)) return; }   
    if (sk.type === 'stone') { if (allyStatusResisted(ally,'stone',mob)) return;   if (Math.random() * 100 < _ch(100)) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'stone',60,mob):(st.stone=60));   logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c${nm} \u88ab\u77f3\u5316\u4e86\uff01`, 'enemy'); } return; }
    if (sk.type === 'paralyze') { if (d.immPoison) return; if (Math.random() * 100 < _ch(50)) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'paralyze',60,mob):(st.paralyze=60)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c${nm} \u88ab\u9ebb\u75fa\u4e86\uff01`, 'enemy'); } return; }
    
    
    if (sk.type === 'silence') { if (allyStatusResisted(ally,'silence',mob))   { logCombat(`<span class="text-amber-300 font-bold">\u3010\u88ab\u6572\u721b\u7684\u534a\u908a\u982d\u76d4\u3011</span>\u62b5\u64cb\u4e86 <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u5c0d ${nm} \u7684\u6c89\u9ed8\uff01`, 'mercenary'); return; } if (Math.random() * 100 < _ch(60)) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'silence',60,mob):(st.silence=60)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c${nm} \u88ab\u6c89\u9ed8\u4e86\uff01`, 'enemy'); } return; }
    if (sk.type === 'magicseal') { if (Math.random() * 100 < _ch(100)) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'magicseal',60,mob):(st.magicseal=60)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c${nm} \u7684\u9b54\u6cd5\u88ab\u5c01\u5370\u4e86\uff01`, 'enemy'); } return; }
    if (sk.type === 'freeze') { if (Math.random() * 100 < _ch(200)) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'freeze',60,mob):(st.freeze=60)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c${nm} \u88ab\u51b0\u51cd\u4e86\uff01`, 'enemy'); } return; }
    if (sk.type === 'stun') { if (Math.random() * 100 < _ch(150)) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'stun',60,mob):(st.stun=60)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c${nm} \u88ab\u6688\u7729\u4e86\uff01`, 'enemy'); } return; }
    if (sk.type === 'slowatk') { if (Math.random() * 100 < _ch(150)) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'slowAtk',(sk.dur || 8) * 10,mob):(st.slowAtk=(sk.dur || 8) * 10)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c${nm} \u653b\u64ca\u901f\u5ea6\u5927\u5e45\u6e1b\u6162\uff01`, 'enemy'); } return; }
    if (sk.type === 'scald') { if (Math.random() * 100 < _ch(200)) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'scald',(sk.dur || 15) * 10,mob):(st.scald=(sk.dur || 15) * 10)); st.scaldDmg = _shMul * (sk.d || 100); st.scaldTick = (sk.tick || 3) * 10; logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c${nm} \u88ab\u71d9\u50b7\u4e86\uff01`, 'enemy'); } return; }
    if (sk.type === 'poison') { if (d.immPoison) return; if (Math.random() * 100 < _ch(100)) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'poison',sk.dur * 10,mob):(st.poison=sk.dur * 10)); st.poisonDmg = Math.floor(_shMul * sk.d * mobRageDmgMult(mob)); st.poisonTick = sk.tick * 10; logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c${nm} \u4e2d\u6bd2\u4e86\uff01`, 'enemy'); } return; }
    if (sk.type === 'burn') { if (allyStatusResisted(ally,'burn',mob)) return; (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'burn',sk.dur * 10,mob):(st.burn=sk.dur * 10)); st.burnDmg = Math.floor(_shMul * sk.d * mobRageDmgMult(mob)); st.burnTick = sk.tick * 10; logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c${nm} \u9677\u5165\u707c\u71d2\uff01`, 'enemy'); return; }   
    
    if (sk.type === 'weaken') {
        if (Math.random() * 100 < _ch(150)) {
            if (allyStatusResisted(ally,'weaken',mob)) logCombat(`<span class="text-sky-300 font-bold">${nm} \u62b5\u6297\u4e86\u5f31\u5316\uff01</span>`, 'magic');
            else { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'weaken',(sk.dur || 15) * 10,mob):(st.weaken=(sk.dur || 15) * 10)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u5f31\u5316\u8853'}\uff0c${nm} \u9677\u5165\u5f31\u5316\uff01\uff08\u653b\u64ca\u50b7\u5bb3\u8207\u547d\u4e2d\u4e0b\u964d·\u6301\u7e8c ${sk.dur || 15} \u79d2\uff09`, 'enemy'); }
        }
        return;
    }
    if (sk.type === 'disease') {
        if (Math.random() * 100 < _ch(150)) {
            if (allyStatusResisted(ally,'disease',mob)) logCombat(`<span class="text-sky-300 font-bold">${nm} \u62b5\u6297\u4e86\u75be\u75c5\uff01</span>`, 'magic');
            else { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'disease',(sk.dur || 20) * 10,mob):(st.disease=(sk.dur || 20) * 10)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u75be\u75c5\u8853'}\uff0c${nm} \u9677\u5165\u75be\u75c5\uff01\uff08\u9632\u79a6\u8207\u547d\u4e2d\u4e0b\u964d·\u6301\u7e8c ${sk.dur || 20} \u79d2\uff09`, 'enemy'); }
        }
        return;
    }
    if (sk.type === 'potionfrost') {
        if (Math.random() * 100 < _ch(150)) {
            if (allyStatusResisted(ally,'potionFrost',mob)) logCombat(`<span class="text-sky-300 font-bold">${nm} \u62b5\u6297\u4e86\u85e5\u6c34\u971c\u5316\uff01</span>`, 'magic');
            else { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'potionFrost',(sk.dur || 8) * 10,mob):(st.potionFrost=(sk.dur || 8) * 10)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u67af\u7aed\u8a5b\u5492'}\uff0c${nm} \u9677\u5165\u85e5\u6c34\u971c\u5316\uff01\uff08\u6cbb\u7652\u85e5\u6c34\u6062\u5fa9\u91cf\u6e1b\u5c11 50%·\u6301\u7e8c ${sk.dur || 8} \u79d2\uff09`, 'enemy'); }
        }
        return;
    }
    
    if (sk.type === 'foulwater') {
        (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'foulWater',(sk.dur || 8) * 10,mob):(st.foulWater=(sk.dur || 8) * 10));
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u6c59\u6fc1\u4e4b\u6c34'}\uff0c${nm} \u9677\u5165\u6c59\u6fc1\u4e4b\u6c34\uff01\uff08\u53d7\u5230\u7684\u6cbb\u7652\u6548\u679c\u6e1b\u534a·\u6301\u7e8c ${sk.dur || 8} \u79d2\uff09`, 'enemy');
        return;
    }
    
    if (sk.type === 'frost_breath') {
        let chance = Math.max(0, ((sk.pbase !== undefined ? sk.pbase : 200) - mr) / 2);
        if (Math.random() * 100 < chance) {
            if (ally.buffs) { let kept = {}; for (let k in ally.buffs) { let skd = DB.skills[k]; if (k === 'sk_charm' || k === 'taming' || k === 'poly' || (skd && skd.summon)) kept[k] = ally.buffs[k]; } ally.buffs = kept; }
            let _slowed = !allyStatusResisted(ally,'slow',mob);
            if (_slowed) (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'slowAtk',(sk.dur || 8) * 10,mob):(st.slowAtk=(sk.dur || 8) * 10));
            if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(ally);   
            logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u5bd2\u51b0\u5410\u606f'}\uff0c\u9a45\u6563\u4e86 ${nm} \u7684\u589e\u76ca\u72c0\u614b${_slowed ? '\uff0c\u4e26\u4f7f\u5176\u653b\u64ca\u901f\u5ea6\u5927\u5e45\u6e1b\u6162\uff01' : '\u3002'}`, 'enemy');
        }
        return;
    }
    if (sk.dmg) {
        let _asleepA = st.sleep > 0;   
        if (!_asleepA && ally.buffs && ally.buffs.sk_dark_dodge > 0 && sk.alwaysHit && Math.random() < 0.5) { logCombat(`<span class="font-bold" style="color:#c4b5fd;">\u3010\u6697\u5f71\u9583\u907f\u3011</span>\u5354\u529b·${ally._allyName} \u770b\u7a7f\u4e26\u9583\u904e\u4e86 <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684 ${sk.skn || '\u9b54\u6cd5'}\u3002`, 'evade', 'enemy'); return; }   
        let baseM = roll(sk.dmg[0], sk.dmg[1]);
        let extra = (sk.db || 0) + (sk.dbLv ? (mob.lv || 0) * (sk.dbLvMult || 1) : 0);
        let resF = 1.0;
        if (sk.ele === 'fire' && d.resFire) resF -= effResistPct(d.resFire) / 100;
        if (sk.ele === 'water' && d.resWater) resF -= effResistPct(d.resWater) / 100;
        if (sk.ele === 'earth' && d.resEarth) resF -= effResistPct(d.resEarth) / 100;
        if (sk.ele === 'wind' && d.resWind) resF -= effResistPct(d.resWind) / 100;
        if ((!sk.ele || sk.ele === 'none') && d.resNone) resF -= effResistPct(d.resNone) / 100;   
        resF = Math.max(0, Math.min(1, resF));
        if (window.__afkEleMult && sk.ele && sk.ele !== 'none') resF = window.__afkEleMult(d, sk.ele, false);    
        
        if (sk.ele === 'fire' && d.fireNullify && state.ticks >= (ally._fireNullCd || 0)) {
            ally._fireNullCd = state.ticks + (d.fireNullifyTicks || 100);
            logCombat(`<span class="font-bold" style="color:#fca5a5;">\u3010\u706b\u71b1\u611b\u610f\u3011</span>\u5354\u529b·${ally._allyName} \u5316\u89e3\u4e86 <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684\u706b\u5c6c\u6027\u50b7\u5bb3\u3002`, 'magic');
            return;
        }
        if (window.__afkPetTankRaw) { let __ptm = window.__afkPetTankRaw(ally, baseM + extra, mob, sk.fixedDmg ? 'fixed' : 'magic', sk); baseM *= __ptm; extra *= __ptm; }    
        let dmg = sk.fixedDmg ? (baseM + extra) : (((baseM + extra) * resF * (window.mrMultTaken || mrMult)(mr)) - (d.dr || 0));
        if (!sk.fixedDmg && d.wearerEle && sk.ele && sk.ele !== 'none') dmg = Math.max(1, (dmg * elementCounterMult(sk.ele, d.wearerEle)));   
        if (st.freeze > 0 && sk.ext_freeze) { dmg += sk.ext_freeze; if (sk.extUnfreeze) (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'freeze',0,mob):(st.freeze=0)); }
        dmg = (dmg * _shMul);
        if (ally._setIron3) dmg = (dmg * 0.8);
        dmg = (dmg * avatarSelfDmgReduceMult(ally));   
        dmg = (dmg * allyBuffDmgReduceMult(ally));   
        dmg = (dmg * mobRageDmgMult(mob));   
        dmg = Math.max(1, (Math.max(1, dmg) * riftDamageMult()));
        dmg = Math.max(0, (dmg * raceDrMult(ally, mob)));   
        dmg = Math.floor(dmg);    
        dmg = allyDollDamageReduced(ally, dmg);   
        dmg = shieldDmgReduceProc(ally, dmg);   
        if (typeof window.__afkTaken === 'function') { window.__afkTakenEle = sk.ele; dmg = window.__afkTaken(ally, dmg, mob, 'magic'); window.__afkTakenEle = null; }    
        if (window.AFK_RELIC_RUNTIME) dmg = window.AFK_RELIC_RUNTIME.incoming(ally,dmg,mob,{kind:'magic',element:sk.ele||'none',skill:sk,single:sk.target!=='all'});
        ally.curHp -= dmg;
        if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.afterIncoming(ally,dmg,mob);  
        if (dmg > 0 && !ally._stunCycle) { ally._atkCd = (ally._atkCd || 0) + (window.__afkHitstunFor ? window.__afkHitstunFor(ally) : ((ally.d && ally.d.hitstun) || 0)); ally._stunCycle = true; }       
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c\u5c0d ${nm} \u9020\u6210 ${dmg} \u9ede\u9b54\u6cd5\u50b7\u5bb3\u3002`, 'enemy');
        if (sk.vamp || sk.vampFull) { let heal = sk.vampFull ? dmg : roll(sk.vamp[0], sk.vamp[1]); mob.curHp = Math.min(mob.hp, mob.curHp + heal); }
        if (sk.sec) {   
            let s = sk.sec, _sc = (b) => Math.random() * 100 < Math.max(0, ((s.pbase !== undefined ? s.pbase : b) - mr) / 2);
            if (s.type === 'blind' && _sc(200)) {
                if (allyStatusResisted(ally,'blind',mob)) logCombat(`<span class="text-sky-300 font-bold">${nm} \u62b5\u6297\u4e86\u76ee\u76f2\uff01</span>`, 'magic');
                else { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'blind',(s.dur || 15) * 10,mob):(st.blind=(s.dur || 15) * 10)); logCombat(`${nm} \u9677\u5165\u76ee\u76f2\uff01\uff08\u547d\u4e2d\u5927\u5e45\u4e0b\u964d·\u6301\u7e8c ${s.dur || 15} \u79d2\uff09`, 'enemy'); }
            }
            else if (s.type === 'freeze') { if (_sc(200) && !allyStatusResisted(ally,'freeze',mob)  ) (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'freeze',60,mob):(st.freeze=60)); }
            else if (s.type === 'stun') { if (_sc(150) && !allyStatusResisted(ally,'stun',mob)  ) (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'stun',(s.dur || 6) * 10,mob):(st.stun=(s.dur || 6) * 10)); }
            else if (s.type === 'sleep') { if (_sc(150) && !allyStatusResisted(ally,'sleep',mob)  ) (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'sleep',(s.dur || 6) * 10,mob):(st.sleep=(s.dur || 6) * 10)); }
            else if (s.type === 'paralyze') { if (_sc(50) && !allyStatusResisted(ally,'paralyze',mob) && !d.immPoison  ) (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'paralyze',(s.dur || 6) * 10,mob):(st.paralyze=(s.dur || 6) * 10)); }
            else if (s.type === 'burn') { if (_sc(100) && !allyStatusResisted(ally,'burn',mob)  ) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'burn',s.dur * 10,mob):(st.burn=s.dur * 10)); st.burnDmg = Math.floor(_shMul * s.d * mobRageDmgMult(mob)); st.burnTick = s.tick * 10; } }   
            else if (s.type === 'scald') { if (_sc(200)) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'scald',s.dur * 10,mob):(st.scald=s.dur * 10)); st.scaldDmg = _shMul * s.d; st.scaldTick = s.tick * 10; } }
            else if (s.type === 'bleed') { if (_sc(200)) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'bleed',s.dur * 10,mob):(st.bleed=s.dur * 10)); st.bleedDmg = _shMul * s.d; st.bleedTick = s.tick * 10; } }
            else if (s.type === 'poison') { if (_sc(100) && !allyStatusResisted(ally,'poison',mob) && !d.immPoison  ) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(ally,'poison',s.dur * 10,mob):(st.poison=s.dur * 10)); st.poisonDmg = Math.floor(_shMul * s.d * mobRageDmgMult(mob)); st.poisonTick = s.tick * 10; } }
        }
        allyReflectOnHit(ally, mob, dmg, true);   
        if ((d.hurtExplode || 0) > 0 && dmg > 0) bombFlowerExplode(ally);   
        if (dmg > 0) _allyRelicOnDamageHeal(ally);   
        if (dmg > 0 && ally.curHp > 0 && typeof allyRapidfire === 'function') allyRapidfire(ally, true, true);   
        if (ally.curHp <= 0) { ally.curHp = 0; ally._downed = true; ally._reviveCd = 150; logCombat(`<span class="text-amber-400 font-bold">\u5354\u529b\u50ad\u5175 ${ally._allyName} \u5012\u4e0b\u4e86\uff01\uff08\u53ef\u7528\u8fd4\u751f\u8853\u7acb\u5373\u5fa9\u6d3b\uff0c\u6216 15 \u79d2\u5f8c\u81ea\u52d5\u4f7f\u7528\u5fa9\u6d3b\u5377\u8ef8\uff0c\u6216\u56de\u6751\u514d\u8cbb\u5fa9\u6d3b\uff09</span>`, 'enemy'); try { renderSquadPanel(); } catch (e) {} }
        return;
    }
}
 

function applyMobMagic(mob, sk) {   
    let _snap = _playerStatusSnap(); _statusHealDepth++;
    try { return _applyMobMagicInner(mob, sk); }
    finally { _statusHealDepth--; if (_statusHealDepth === 0) _statusInflictHeal(_snap); }
}
function _applyMobMagicInner(mob, sk) {
    if(!sk) return;
    
    if (mob && mob.un && player.eq && player.eq.shield) {
        let _tsd = DB.items[player.eq.shield.id];
        if (_tsd && _tsd.undeadImmune && (player._tombImmuneAt || 0) <= state.ticks) {
            player._tombImmuneAt = state.ticks + (_tsd.undeadImmune.cdSec || 5) * 10;
            logCombat(`<span class="font-bold" style="color:#e7d2a7;">\u3010${_tsd.n}\u3011</span>\u5341\u5b57\u8056\u5370\u9583\u8000\uff0c<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684${sk.skn || '\u6cd5\u8853'}\u88ab\u5b8c\u5168\u7121\u6548\u5316\uff01`, 'player-special');
            return;
        }
    }
    
    if(sk.type === 'reflectwall') {
        if(!mob || mob.curHp <= 0) return;
        let _kinds = ['melee', 'ranged', 'magic'];
        let _k = _kinds[Math.floor(Math.random() * _kinds.length)];
        mob._reflectWall = { kind: _k, until: state.ticks + (sk.dur || 10) * 10 };
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e ${sk.skn || '\u8840\u58c1\u7a7a\u9593'}\uff0c\u7372\u5f97\u4e86<span class="font-bold" style="color:#f87171;">${{ melee: '\u8fd1\u8ddd\u96e2', ranged: '\u9060\u8ddd\u96e2', magic: '\u9b54\u6cd5', phys: '\u7269\u7406' }[_k]}\u53cd\u5c04</span>\uff0810 \u79d2\uff09\uff01`, 'enemy');
        return;
    }
    
    if(sk.type === 'terror_visage') {
        if(!mob || mob.curHp <= 0) return;
        let _kinds = ['melee', 'ranged', 'magic'];
        let _k = _kinds[Math.floor(Math.random() * _kinds.length)];
        mob._reflectWall = { kind: _k, until: state.ticks + (sk.dur || 10) * 10, block: true };
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u5c55\u9732 ${sk.skn || '\u6050\u6016\u7684\u9762\u8c8c'}\uff0c<span class="font-bold" style="color:#a78bfa;">\u514d\u75ab${{ melee: '\u8fd1\u8ddd\u96e2', ranged: '\u9060\u8ddd\u96e2', magic: '\u9b54\u6cd5', phys: '\u7269\u7406' }[_k]}\u50b7\u5bb3</span>\uff08${sk.dur || 10} \u79d2\uff09\uff01`, 'enemy');
        return;
    }
    
    
    if(sk.type === 'counter_barrier') {
        if(!mob || mob.curHp <= 0) return;
        if((mob._counterBarrier || 0) > 0) return;   
        mob._counterBarrier = 1;
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u5c55\u958b ${sk.skn || '\u53cd\u64ca\u5c4f\u969c'}\uff0c<span class="font-bold" style="color:#fbbf24;">\u53d7\u5230\u50b7\u5bb3\u6642\u5c07\u7acb\u5373\u53cd\u64ca</span>\uff01`, 'enemy');
        return;
    }
    if(inAbsBarrier()) return;   
    if(!mob || mob.curHp <= 0) return;   
    if(mob.st && mob.st.confuse > 0) {     logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u601d\u7dd2\u6df7\u4e82\uff0c\u7121\u6cd5\u65bd\u653e\u6280\u80fd\u3002`, 'magic'); return; }   
    
    
    if(sk.type === 'extra_attack') {
        if(player.dead) return;
        let idx = mapState.mobs.indexOf(mob);
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u4f7f\u51fa ${sk.skn || '\u885d\u64ca\u4e4b\u6688'}\uff0c\u8ffd\u52a0\u4e00\u6b21\u653b\u64ca\uff01`, 'enemy');
        enemyPhysicalAttack(mob, idx, sk.stunChance || 0, sk.atkDmg || null, (sk.atkDb != null ? sk.atkDb : null));
        return;
    }
    
    if(sk.type === 'multi_attack') {
        if(player.dead) return;
        let idx = mapState.mobs.indexOf(mob);
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u4f7f\u51fa ${sk.skn || '\u4e09\u91cd\u77e2'}\uff0c\u9023\u7e8c\u653b\u64ca\uff01`, 'enemy');
        let times = sk.times || 3;
        for(let t = 0; t < times; t++) { if(player.dead || mob.curHp <= 0) break; enemyPhysicalAttack(mob, idx, 0, sk.atkDmg || null, (sk.atkDb != null ? sk.atkDb : null)); }   
        return;
    }
    
    if(sk.type === 'call_ally') {
        if(player.dead) return;
        if(mapState.mobs.filter(x => x).length >= 3) return;
        let idx = mapState.mobs.indexOf(mob);
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u4f7f\u51fa ${sk.skn || '\u547c\u559a\u76df\u53cb'}\uff0c\u8ffd\u52a0\u4e00\u6b21\u653b\u64ca\uff01`, 'enemy');
        enemyPhysicalAttack(mob, idx, sk.stunChance || 0);
        return;
    }
    
    if(sk.type === 'self_buff') {
        if(sk.buffKind === 'guard') {
            
            let _gB = sk.drBase || 1, _gB50 = (sk.dr50 != null ? sk.dr50 : _gB + 1), _gStep = sk.drStep || 1;
            mob._siegeDrVal = (mob.lv >= 50) ? (_gB50 + _gStep * Math.floor((mob.lv - 50) / 10)) : _gB;
            mob._siegeDrEnd = state.ticks + 150;
            logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u4f7f\u51fa ${sk.skn || '\u5805\u56fa\u9632\u8b77'}\uff0c\u50b7\u5bb3\u6e1b\u514d\u63d0\u5347\u4e86\uff01`, 'enemy');
        } else if(sk.buffKind === 'volley') {
            mob._siegeDmgEnd = state.ticks + 120; mob._siegeHitEnd = state.ticks + 120;
            logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u4f7f\u51fa ${sk.skn || '\u66b4\u98a8\u795e\u5c04'}\uff0c\u653b\u52e2\u66f4\u731b\u4e86\uff01`, 'enemy');
        } else if(sk.buffKind === 'acguard') {   
            mob._acGuardVal = sk.acDown || 7;
            mob._acGuardEnd = state.ticks + (sk.dur || 30) * 10;
            logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u4f7f\u51fa ${sk.skn || '\u92fc\u9435\u9632\u8b77'}\uff0c\u9632\u8b77\u5927\u5e45\u63d0\u5347\uff01\uff08AC-${mob._acGuardVal}\uff0c\u6301\u7e8c ${sk.dur || 30} \u79d2\uff09`, 'enemy');
        }
        return;
    }
    
    if(sk.type === 'armor_break') {
        if(player.dead) return;
        (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'armorBreak',(sk.dur || 8) * 10,mob):(player.statuses.armorBreak=(sk.dur || 8) * 10));  
        player.statuses.armorBreakPct = sk.pct || 50;   
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u4f7f\u51fa ${sk.skn || '\u7834\u58de\u76d4\u7532'}\uff0c\u7834\u58de\u4e86\u4f60\u7684\u9632\u79a6\uff01\uff08\u4e00\u822c\u653b\u64ca\u53d7\u50b7 +${sk.pct || 50}%\uff0c\u6301\u7e8c ${sk.dur || 8} \u79d2\uff09`, 'enemy');
        return;
    }
    
    if(sk.type === 'stat_debuff') {
        if(player.dead) return;
        (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'evilAura',(sk.dur || 6) * 10,mob):(player.statuses.evilAura=(sk.dur || 6) * 10));
        calcStats();   
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e ${sk.skn || '\u90aa\u9748\u4e4b\u6c23'}\uff0c\u90aa\u6c23\u7e8f\u8eab\uff01\uff08AC+${sk.acUp || 10}\u3001ER\u2212${sk.erDown || 10}\uff0c\u6301\u7e8c ${sk.dur || 6} \u79d2\uff09`, 'enemy');
        return;
    }
    
    if(sk.type === 'self_heal') {
        if (mob.curHp >= mob.hp) return;
        
        
        let _h;
        if (sk.healDice) { let _min = sk.healDice[0], _max = sk.healDice[1]; _h = _min + Math.floor(Math.random() * (_max - _min + 1)); }
        else if (sk.heal) _h = roll(sk.heal[0], sk.heal[1]);
        else _h = 30 + Math.floor(Math.random() * 31);
        mob.curHp = Math.min(mob.hp, mob.curHp + _h);
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e ${sk.skn || "\u521d\u7d1a\u6cbb\u7652\u8853"}\uff0c\u6062\u5fa9\u4e86 ${_h} \u9ede HP\u3002`, "enemy");
        renderMobs();
        return;
    }
    
    if(sk.type === 'pledge_bless') {
        mapState.pledgeBless = {
            left: (sk.dur || 18) * 10,
            interval: (sk.interval || 3) * 10,
            nextIn: (sk.interval || 3) * 10,
            dice: sk.healDice || [1, 20],
            bonus: Math.floor((mob.lv || 1) / 3)
        };
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e ${sk.skn || '\u751f\u547d\u7684\u795d\u798f'}\uff0c\u8840\u76df\u540c\u4f34\u958b\u59cb\u6062\u5fa9\u751f\u547d\uff01`, 'enemy');
        return;
    }
    
    if(sk.type === 'troll_bless') {
        let _tbDice = sk.healDice || [1, 200], _tbBonus = mob.lv || 0, _tbHealed = 0;
        mapState.mobs.forEach(m2 => {
            if(m2 && m2.trollPlayer && m2.curHp > 0 && m2.curHp < m2.hp) {
                m2.curHp = Math.min(m2.hp, m2.curHp + roll(_tbDice[0], _tbDice[1]) + _tbBonus);
                _tbHealed++;
            }
        });
        if(_tbHealed) {
            logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e ${sk.skn || '\u751f\u547d\u7684\u795d\u798f'}\uff0c\u6cbb\u7652\u4e86\u5834\u4e0a\u7684\u73a9\u5bb6\u5011\uff01`, 'enemy');
            renderMobs();
        }
        return;
    }
    

    
    let mrFactor = (window.mrMultTaken || mrMult)(player.d.mr + stoneEssenceMr());

    if(sk.type === 'stone') {
        if(playerStatusResisted('stone',mob)) return;   
        if((player._eyePetrifyUntil || 0) > state.ticks) return;   
        let chance = Math.max(0, ((sk.pbase !== undefined ? sk.pbase : 100) - player.d.mr - stoneEssenceMr()) / 2);
        if(Math.random() * 100 < chance && !player.dead) {
            
            let _sd = 60;
            if (hasStoneEssenceHelm()) { _sd = 30; player._stoneEssUntil = state.ticks + 100; logCombat('<span class="font-bold text-stone-300">\u3010\u77f3\u5316\u7cbe\u9ad3\u3011</span>\u77f3\u5316\u9b54\u6cd5\u88ab\u6dec\u934a\u70ba\u5b88\u8b77\u4e4b\u529b\uff01\uff08\u50b7\u5bb3\u6e1b\u514d +50\u3001MR +50\uff0c10 \u79d2\uff09', 'player-special'); }
            (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'stone',_sd,mob):(player.statuses.stone=_sd)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c\u4f60\u88ab\u77f3\u5316\u4e86\uff01`, 'enemy');
            if (typeof antEyeTryTrigger === 'function') antEyeTryTrigger();   
        }
        return;
    }
    if(sk.type === 'paralyze') {
        if(window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.knownImmune(player,sk.type,player.d.immPoison,mob):player.d.immPoison) return;   
        let chance = Math.max(0, ((sk.pbase !== undefined ? sk.pbase : 50) - player.d.mr) / 2);
        if(Math.random() * 100 < chance && !player.dead) { if(playerStatusResisted('paralyze',mob) || player.d.immPoison)   { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u9ebb\u75fa\uff01</span>', 'magic'); } else { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'paralyze',60,mob):(player.statuses.paralyze=60)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c\u4f60\u88ab\u9ebb\u75fa\u4e86\uff01`, 'enemy'); } }
        return;
    }
    if(sk.type === 'silence') {
        let base = (sk.pbase !== undefined ? sk.pbase : 60);
        if(sk.cd === 100 && mob.n === "\u5361\u53f8\u7279\u738b") base = 100;
        let chance = Math.max(0, (base - player.d.mr) / 2);
        if(Math.random() * 100 < chance && !player.dead) {
            if (playerStatusResisted('silence',mob))   { logCombat(`<span class="text-amber-300 font-bold">\u3010\u88ab\u6572\u721b\u7684\u534a\u908a\u982d\u76d4\u3011</span>\u62b5\u64cb\u4e86 <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684\u6c89\u9ed8\uff01`, 'player-special'); }   
            else { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'silence',60,mob):(player.statuses.silence=60)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c\u4f60\u88ab\u6c89\u9ed8\u4e86\uff01`, 'enemy'); }
        }
        return;
    }
    if(sk.type === 'magicseal') {
        let chance = Math.max(0, ((sk.pbase !== undefined ? sk.pbase : 100) - player.d.mr) / 2);
        if(Math.random() * 100 < chance && !player.dead) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'magicseal',60,mob):(player.statuses.magicseal=60)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c\u4f60\u7684\u9b54\u6cd5\u906d\u5230\u5c01\u5370\u4e86\uff01`, 'enemy'); }
        return;
    }
    if(sk.type === 'freeze') {
        let chance = Math.max(0, ((sk.pbase !== undefined ? sk.pbase : 200) - player.d.mr) / 2);
        if(Math.random() * 100 < chance && !player.dead) { if(playerStatusResisted('freeze',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u51b0\u51cd\uff01</span>', 'magic'); } else { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'freeze',60,mob):(player.statuses.freeze=60)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c\u4f60\u88ab\u51b0\u51cd\u4e86\uff01`, 'enemy'); } }
        return;
    }
    if(sk.type === 'scald') {
        let chance = Math.max(0, ((sk.pbase !== undefined ? sk.pbase : 200) - player.d.mr) / 2);
        if(Math.random() * 100 < chance && !player.dead) {
            if(playerStatusResisted('scald',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u71d9\u50b7\uff01</span>', 'magic'); return; }   
            let _scD = ((mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1)) * (sk.d||100);   
            (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'scald',(sk.dur||15) * 10,mob):(player.statuses.scald=(sk.dur||15) * 10)); player.statuses.scaldDmg = _scD; player.statuses.scaldTick = (sk.tick||3) * 10;
            logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c\u4f60\u88ab\u71d9\u50b7\u4e86\uff01\u6bcf ${sk.tick||3} \u79d2\u53d7\u5230 ${_scD} \u9ede\u56fa\u5b9a\u50b7\u5bb3\u3002`, 'enemy');
        }
        return;
    }
    if(sk.type === 'stun') {
        let chance = Math.max(0, ((sk.pbase !== undefined ? sk.pbase : 150) - player.d.mr) / 2);
        if(Math.random() * 100 < chance && !player.dead) {
            if(playerStatusResisted('stun',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u6688\u7729\uff01</span>', 'magic'); }
            else { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'stun',60,mob):(player.statuses.stun=60)); logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c\u4f60\u88ab\u6688\u7729\u4e86\uff01`, 'enemy'); }
        }
        return;
    }
    
    if(sk.type === 'slowatk') {
        if(player.dead) return;
        let chance = Math.max(0, ((sk.pbase !== undefined ? sk.pbase : 150) - player.d.mr) / 2);
        if(Math.random() * 100 < chance) {
            if (playerStatusResisted('slow',mob)) {
                logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u7de9\u901f\uff01</span>', 'magic');
            } else {
                (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'slowAtk',(sk.dur || 8) * 10,mob):(player.statuses.slowAtk=(sk.dur || 8) * 10));
                calcStats();
                logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u7de9\u901f'}\uff0c\u4f7f\u4f60\u7684\u653b\u64ca\u901f\u5ea6\u5927\u5e45\u6e1b\u6162\uff01\uff08\u6301\u7e8c ${sk.dur || 8} \u79d2\uff09`, 'enemy');
                updateUI();
            }
        }
        return;
    }
    
    if(sk.type === 'weaken') {
        if(player.dead) return;
        let chance = Math.max(0, ((sk.pbase !== undefined ? sk.pbase : 150) - player.d.mr) / 2);
        if(Math.random() * 100 < chance) {
            if(playerStatusResisted('weaken',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u5f31\u5316\uff01</span>', 'magic'); return; }   
            (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'weaken',(sk.dur || 15) * 10,mob):(player.statuses.weaken=(sk.dur || 15) * 10));
            logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u5f31\u5316\u8853'}\uff0c\u4f60\u9677\u5165\u4e86<span class="font-bold" style="color:#fbbf24;">\u5f31\u5316</span>\uff01\uff08\u653b\u64ca\u50b7\u5bb3\u8207\u547d\u4e2d\u4e0b\u964d·\u6301\u7e8c ${sk.dur || 15} \u79d2\uff09`, 'enemy');
        }
        return;
    }
    
    if(sk.type === 'disease') {
        if(player.dead) return;
        let chance = Math.max(0, ((sk.pbase !== undefined ? sk.pbase : 150) - player.d.mr) / 2);
        if(Math.random() * 100 < chance) {
            if(playerStatusResisted('disease',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u75be\u75c5\uff01</span>', 'magic'); return; }
            (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'disease',(sk.dur || 20) * 10,mob):(player.statuses.disease=(sk.dur || 20) * 10));
            logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u75be\u75c5\u8853'}\uff0c\u4f60\u9677\u5165\u4e86<span class="font-bold" style="color:#a3e635;">\u75be\u75c5</span>\uff01\uff08\u9632\u79a6\u8207\u547d\u4e2d\u4e0b\u964d·\u6301\u7e8c ${sk.dur || 20} \u79d2\uff09`, 'enemy');
        }
        return;
    }
    
    if(sk.type === 'potionfrost') {
        if(player.dead) return;
        let chance = Math.max(0, ((sk.pbase !== undefined ? sk.pbase : 150) - player.d.mr) / 2);
        if(Math.random() * 100 < chance) {
            if(playerStatusResisted('potionFrost',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u85e5\u6c34\u971c\u5316\uff01</span>', 'magic'); return; }
            (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'potionFrost',(sk.dur || 8) * 10,mob):(player.statuses.potionFrost=(sk.dur || 8) * 10));
            logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u67af\u7aed\u8a5b\u5492'}\uff0c\u4f60\u9677\u5165\u4e86<span class="font-bold" style="color:#93c5fd;">\u85e5\u6c34\u971c\u5316</span>\uff01\uff08\u6cbb\u7652\u85e5\u6c34\u6062\u5fa9\u91cf\u6e1b\u5c11 50%·\u6301\u7e8c ${sk.dur || 8} \u79d2\uff09`, 'enemy');
        }
        return;
    }
    
    if(sk.type === 'foulwater') {
        if(player.dead) return;
        (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'foulWater',(sk.dur || 8) * 10,mob):(player.statuses.foulWater=(sk.dur || 8) * 10));
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u6c59\u6fc1\u4e4b\u6c34'}\uff0c\u4f60\u9677\u5165\u4e86<span class="font-bold" style="color:#67e8f9;">\u6c59\u6fc1\u4e4b\u6c34</span>\uff01\uff08\u53d7\u5230\u7684\u6cbb\u7652\u6548\u679c\u6e1b\u534a·\u6301\u7e8c ${sk.dur || 8} \u79d2\uff09`, 'enemy');
        return;
    }
    if(sk.type === 'self_haste') {
        if(mob._baseAtkSpd === undefined) mob._baseAtkSpd = mob.atkSpd;
        mob.atkSpd = sk.spd;
        mob._hasteTicks = (sk.dur || 8) * 10;   
        mob._atkCd = Math.max(1, Math.floor(mob.atkSpd * 10));
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u5c0d\u81ea\u5df1\u65bd\u653e\u4e86 ${sk.skn || '\u52a0\u901f\u8853'}\uff0c\u653b\u64ca\u901f\u5ea6\u63d0\u5347\uff01`, 'enemy');
        return;
    }
    
    if(sk.type === 'poison') {
        if(window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.knownImmune(player,sk.type,player.d.immPoison,mob):player.d.immPoison) return;   
        let base = (sk.pbase !== undefined ? sk.pbase : 100);
        if(sk.pbase === undefined && (mob.n === "\u5996\u9b54\u6bad\u5c4d" || mob.n === "\u87d1\u8782\u4eba")) base = 60;
        let chance = Math.max(0, (base - player.d.mr) / 2);
        if(Math.random() * 100 < chance && !player.dead) {
            if(playerStatusResisted('poison',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u4e2d\u6bd2\uff01</span>', 'magic'); return; }   
            let _poD = Math.floor(((mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1)) * sk.d * mobRageDmgMult(mob));   
            (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'poison',sk.dur * 10,mob):(player.statuses.poison=sk.dur * 10));
            player.statuses.poisonDmg = _poD;
            player.statuses.poisonTick = sk.tick * 10;
            logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c\u4f60\u4e2d\u6bd2\u4e86\uff01\u6bcf ${sk.tick} \u79d2\u53d7\u5230 ${_poD} \u9ede\u56fa\u5b9a\u50b7\u5bb3\u3002`, 'enemy');
        }
        return;
    }
    
    if(sk.type === 'burn') {
        if(playerStatusResisted('burn',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u707c\u71d2\uff01</span>', 'magic'); return; }   
        let _buD = Math.floor(((mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1)) * sk.d * mobRageDmgMult(mob));   
        (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'burn',sk.dur * 10,mob):(player.statuses.burn=sk.dur * 10));
        player.statuses.burnDmg = _buD;
        player.statuses.burnTick = sk.tick * 10;
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c\u4f60\u9677\u5165\u4e86\u706b\u7262\u707c\u71d2\uff01\u6bcf ${sk.tick} \u79d2\u53d7\u5230 ${_buD} \u9ede\u56fa\u5b9a\u50b7\u5bb3\u3002`, 'enemy');
        return;
    }

    
    if(sk.type === 'frost_breath') {
        if(player.dead) return;
        let chance = Math.max(0, ((sk.pbase !== undefined ? sk.pbase : 200) - player.d.mr) / 2);
        if(Math.random() * 100 < chance) {
            let kept = {};
            for(let k in player.buffs) {
                let skd = DB.skills[k];
                if(k === 'sk_charm' || k === 'taming' || k === 'poly' || (skd && skd.summon)) kept[k] = player.buffs[k];
            }
            player.buffs = kept;
            let _frostSlowed = !playerStatusResisted('slow',mob);   
            if (_frostSlowed) (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'slowAtk',(sk.dur || 8) * 10,mob):(player.statuses.slowAtk=(sk.dur || 8) * 10));
            else logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u7de9\u901f\uff01</span>', 'magic');
            calcStats();
            logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u5bd2\u51b0\u5410\u606f'}\uff0c\u9a45\u6563\u4e86\u4f60\u7684\u589e\u76ca\u72c0\u614b${_frostSlowed ? '\uff0c\u4e26\u4f7f\u4f60\u7684\u653b\u64ca\u901f\u5ea6\u5927\u5e45\u6e1b\u6162\uff01\uff08\u6301\u7e8c ' + (sk.dur || 8) + ' \u79d2\uff09' : '\u3002'}`, 'enemy');
            updateUI();
        }
        return;
    }

    
    if(sk.type === 'dispel') {
        if(player.dead) return;
        let kept = {};
        for(let k in player.buffs) {
            let skd = DB.skills[k];
            if(k === 'sk_charm' || k === 'taming' || k === 'poly' || (skd && skd.summon)) kept[k] = player.buffs[k];
        }
        player.buffs = kept;
        calcStats();
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u96c6\u9ad4\u76f8\u6d88'}\uff0c\u9a45\u6563\u4e86\u4f60\u8eab\u4e0a\u7684\u589e\u76ca\u72c0\u614b\uff01`, 'enemy');
        updateUI();
        return;
    }

    
    if(sk.type === 'heal_allies') {
        let heal = roll(sk.healDice[0], sk.healDice[1]);
        let any = false;
        mapState.mobs.forEach(m => { if(m && m.curHp > 0 && !m._dead) { m.curHp = Math.min(m.hp, m.curHp + heal); any = true; } });
        if(any) { logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u6cbb\u7652\u8853'}\uff0c\u70ba\u5834\u4e0a\u602a\u7269\u5404\u6062\u5fa9 ${heal} HP\uff01`, 'enemy'); if(!state.ff) renderMobs(); }
        return;
    }

    if(sk.dmg) {
        let _asleepM = !!(player.statuses && player.statuses.sleep > 0);   
        
        if (!_asleepM && player.buffs && player.buffs.sk_dark_dodge > 0 && sk.alwaysHit && Math.random() < 0.5) {
            player.buffs.sk_dark_dodge = 0; player._darkDodgeCd = state.ticks + 50; calcStats();
            logCombat(`<span class="font-bold" style="color:#c4b5fd;">\u3010\u6697\u5f71\u9583\u907f\u3011</span>\u4f60\u770b\u7a7f\u4e26\u9583\u904e\u4e86 <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684 ${sk.skn || '\u9b54\u6cd5'}\u3002`, 'evade');
            return;
        }
        
        if(player.buffs.sk_magic_shield > 0) { player.buffs.sk_magic_shield = 0; player.magicShieldCd = 3; logCombat(`\u9b54\u6cd5\u5c4f\u969c\u5438\u6536\u4e86\u653b\u64ca\uff01\uff083 \u79d2\u5167\u7121\u6cd5\u518d\u6b21\u65bd\u5c55\u9b54\u6cd5\u5c4f\u969c\uff09`, 'magic'); return; }
        let baseMagicDmg = roll(sk.dmg[0], sk.dmg[1]);
        let extraMagicDmg = (sk.db || 0) + (sk.dbLv ? (mob.lv || 0) * (sk.dbLvMult || 1) : 0);   
        
        let resFactor = 1.0;
        if(sk.ele === 'fire' && player.d.resFire) resFactor -= effResistPct(player.d.resFire)/100;
        if(sk.ele === 'water' && player.d.resWater) resFactor -= effResistPct(player.d.resWater)/100;
        if(sk.ele === 'earth' && player.d.resEarth) resFactor -= effResistPct(player.d.resEarth)/100;
        if(sk.ele === 'wind' && player.d.resWind) resFactor -= effResistPct(player.d.resWind)/100;
        if((!sk.ele || sk.ele === 'none') && player.d.resNone) resFactor -= effResistPct(player.d.resNone)/100;
        const __afkEleM = (window.__afkEleMult && sk.ele && sk.ele !== 'none') ? window.__afkEleMult(player.d, sk.ele, false) : null;       
        resFactor = Math.max(0, Math.min(1, resFactor));
        if (__afkEleM != null) resFactor = __afkEleM;    
        
        if (sk.ele === 'fire' && player.d.fireNullify && state.ticks >= (player._fireNullCd || 0)) {
            player._fireNullCd = state.ticks + (player.d.fireNullifyTicks || 100);   
            logCombat(`<span class="font-bold" style="color:#fca5a5;">\u3010\u706b\u71b1\u611b\u610f\u3011</span>\u4f60\u5316\u89e3\u4e86 <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684\u706b\u5c6c\u6027\u50b7\u5bb3\u3002`, 'magic');
            return;
        }

        
        
        if (window.__afkPetTankRaw) { let __ptm = window.__afkPetTankRaw(player, baseMagicDmg + extraMagicDmg, mob, sk.fixedDmg ? 'fixed' : 'magic', sk); baseMagicDmg *= __ptm; extraMagicDmg *= __ptm; }    
        let dmg;
        if (sk.fixedDmg) {
            dmg = baseMagicDmg + extraMagicDmg;   
        } else {
            dmg = ((baseMagicDmg + extraMagicDmg) * resFactor * mrFactor) - player.d.dr - ((mob.st && (mob.st.confuse > 0 || mob.st.panic > 0)) ? 10 : 0) - ((mob.st && mob.st.doom > 0) ? 20 : 0);   
            if (player.d.wearerEle && sk.ele && sk.ele !== 'none') dmg = Math.max(1, (dmg * elementCounterMult(sk.ele, player.d.wearerEle)));   
        }
        if(sk.ext_freeze && player.statuses.freeze > 0) { dmg += sk.ext_freeze; if(sk.extUnfreeze) (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'freeze',0,mob):(player.statuses.freeze=0)); }   

        if (mob._sherine) dmg = (dmg * (mob._sherineMad ? 3 : 2));            
        if (mob._grace) dmg = (dmg * 2);              
        
        { let _drMult = 1.0;
          if (player.buffs.sk_holy_barrier > 0) _drMult *= 0.7;                                                  
          if (player._setIron3) _drMult *= 0.8;                                                                  
          if (player.buffs.sk_set_dragonscion > 0) _drMult *= 0.85;                                              
          if (player._setFury5) _drMult *= (1 - furyRageRatio());                                                
          _drMult *= avatarSelfDmgReduceMult(player);                                                            
          dmg = (dmg * _drMult); }
        dmg = (dmg * mobRageDmgMult(mob));   
        dmg = Math.max(1, dmg);
        dmg = (dmg * riftDamageMult());   

        dmg = Math.max(0, (dmg * raceDrMult(player, mob)));   
        dmg = Math.max(0, (dmg * antHelperDrMult()));   
        dmg = Math.floor(dmg);    
        dmg = dollDamageReduced(dmg);   
        dmg = shieldDmgReduceProc(player, dmg);   
        if (typeof window.__afkTaken === 'function') { window.__afkTakenEle = sk.ele; dmg = window.__afkTaken(player, dmg, mob, 'magic'); window.__afkTakenEle = null; }    
        if (window.AFK_RELIC_RUNTIME) dmg = window.AFK_RELIC_RUNTIME.incoming(player,dmg,mob,{kind:'magic',element:sk.ele||'none',skill:sk,single:sk.target!=='all'});
        player.hp -= dmg;
        if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.afterIncoming(player,dmg,mob);  
        if (dmg > 0) _relicOnDamageHeal();   
        if (dmg > 0) _relicOnHurtCast(mob);   
        if (dmg > 0 && typeof applyPlayerHitstun === 'function') applyPlayerHitstun();   
        if (dmg > 0) { try { playSfx('hurt'); } catch(e){} }   
        logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c\u5c0d\u4f60\u9020\u6210 ${dmg} \u9ede\u9b54\u6cd5\u50b7\u5bb3\u3002`, 'enemy');
        if (_asleepM && player.statuses.sleep > 0) { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'sleep',0,mob):(player.statuses.sleep=0)); logCombat('<span class="text-sky-200">\u4f60\u5f9e\u6c89\u7761\u4e2d\u9a5a\u9192\uff01</span>', 'magic'); }   
        
        if(sk.vamp || sk.vampFull) {
            let heal = sk.vampFull ? dmg : roll(sk.vamp[0], sk.vamp[1]);   
            mob.curHp = Math.min(mob.hp, mob.curHp + heal);
            logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u5438\u53d6\u4e86\u751f\u547d\uff0c\u6062\u5fa9 ${heal} HP\uff01`, 'enemy');
        }
        
        if(sk.sec) {
            
            if(sk.sec.type === 'blind') {
                let chance = Math.max(0, ((sk.sec.pbase !== undefined ? sk.sec.pbase : 200) - player.d.mr) / 2);
                if(Math.random() * 100 < chance && !player.dead) {
                    if(playerStatusResisted('blind',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u76ee\u76f2\uff01</span>', 'magic'); }
                    else {
                        (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'blind',(sk.sec.dur || 15) * 10,mob):(player.statuses.blind=(sk.sec.dur || 15) * 10));
                        logCombat(`\u4f60\u9677\u5165\u4e86<span class="font-bold" style="color:#c084fc;">\u76ee\u76f2</span>\uff01\uff08\u547d\u4e2d\u5927\u5e45\u4e0b\u964d·\u6301\u7e8c ${sk.sec.dur || 15} \u79d2\uff09`, 'enemy');
                    }
                }
            }
            if(sk.sec.type === 'freeze') {
                let chance = Math.max(0, ((sk.sec.pbase !== undefined ? sk.sec.pbase : 200) - player.d.mr) / 2);
                if(Math.random() * 100 < chance && !player.dead) { if(playerStatusResisted('freeze',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u51b0\u51cd\uff01</span>', 'magic'); } else { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'freeze',60,mob):(player.statuses.freeze=60)); logCombat(`\u4f60\u88ab\u51b0\u51cd\u4e86\uff01`, 'enemy'); } }
            }
            if(sk.sec.type === 'burn') {
                let chance = Math.max(0, ((sk.sec.pbase !== undefined ? sk.sec.pbase : 100) - player.d.mr) / 2);
                if(Math.random() * 100 < chance && !player.dead) {
                    if(playerStatusResisted('burn',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u707c\u71d2\uff01</span>', 'magic'); } else {   
                    let _sbD = Math.floor(((mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1)) * sk.sec.d * mobRageDmgMult(mob));   
                    (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'burn',sk.sec.dur * 10,mob):(player.statuses.burn=sk.sec.dur * 10)); player.statuses.burnDmg = _sbD; player.statuses.burnTick = sk.sec.tick * 10;
                    logCombat(`\u4f60\u9677\u5165\u4e86\u707c\u71d2\uff01\u6bcf ${sk.sec.tick} \u79d2\u53d7\u5230 ${_sbD} \u9ede\u56fa\u5b9a\u50b7\u5bb3\u3002`, 'enemy');
                    }
                }
            }
            if(sk.sec.type === 'scald') {
                let chance = Math.max(0, ((sk.sec.pbase !== undefined ? sk.sec.pbase : 200) - player.d.mr) / 2);
                if(Math.random() * 100 < chance && !player.dead) {
                    if(playerStatusResisted('scald',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u71d9\u50b7\uff01</span>', 'magic'); } else {   
                    let _ssD = Math.floor(((mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1)) * sk.sec.d * mobRageDmgMult(mob));   
                    (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'scald',sk.sec.dur * 10,mob):(player.statuses.scald=sk.sec.dur * 10)); player.statuses.scaldDmg = _ssD; player.statuses.scaldTick = sk.sec.tick * 10;
                    logCombat(`\u4f60\u88ab\u71d9\u50b7\u4e86\uff01\u6bcf ${sk.sec.tick} \u79d2\u53d7\u5230 ${_ssD} \u9ede\u56fa\u5b9a\u50b7\u5bb3\u3002`, 'enemy');
                    }
                }
            }
            if(sk.sec.type === 'bleed') {
                let chance = Math.max(0, ((sk.sec.pbase !== undefined ? sk.sec.pbase : 200) - player.d.mr) / 2);
                if(Math.random() * 100 < chance && !player.dead) {
                    if(playerStatusResisted('bleed',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u51fa\u8840\uff01</span>', 'magic'); } else {   
                    let _sbD = Math.floor(((mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1)) * sk.sec.d * mobRageDmgMult(mob));   
                    (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'bleed',sk.sec.dur * 10,mob):(player.statuses.bleed=sk.sec.dur * 10)); player.statuses.bleedDmg = _sbD; player.statuses.bleedTick = sk.sec.tick * 10;
                    logCombat(`\u4f60\u9677\u5165\u4e86\u51fa\u8840\uff01\u6bcf ${sk.sec.tick} \u79d2\u53d7\u5230 ${_sbD} \u9ede\u56fa\u5b9a\u50b7\u5bb3\u3002`, 'enemy');
                    }
                }
            }
            if(sk.sec.type === 'poison')   {   
                let chance = Math.max(0, ((sk.sec.pbase !== undefined ? sk.sec.pbase : 100) - player.d.mr) / 2);
                if(Math.random() * 100 < chance && !player.dead) {
                    if(playerStatusResisted('poison',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u4e2d\u6bd2\uff01</span>', 'magic'); } else {   
                    let _spD = Math.floor(((mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1)) * sk.sec.d * mobRageDmgMult(mob));   
                    (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'poison',sk.sec.dur * 10,mob):(player.statuses.poison=sk.sec.dur * 10)); player.statuses.poisonDmg = _spD; player.statuses.poisonTick = sk.sec.tick * 10;
                    logCombat(`\u4f60\u4e2d\u6bd2\u4e86\uff01\u6bcf ${sk.sec.tick} \u79d2\u53d7\u5230 ${_spD} \u9ede\u56fa\u5b9a\u50b7\u5bb3\u3002`, 'enemy');
                    }
                }
            }
            if(sk.sec.type === 'stun') {
                let chance = Math.max(0, ((sk.sec.pbase !== undefined ? sk.sec.pbase : 150) - player.d.mr) / 2);
                if(Math.random() * 100 < chance && !player.dead) {
                    if(playerStatusResisted('stun',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u6688\u7729\uff01</span>', 'magic'); }
                    else { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'stun',(sk.sec.dur || 6) * 10,mob):(player.statuses.stun=(sk.sec.dur || 6) * 10)); logCombat(`\u4f60\u88ab\u6688\u7729\u4e86\uff01`, 'enemy'); }
                }
            }
            if(sk.sec.type === 'sleep') {
                let chance = Math.max(0, ((sk.sec.pbase !== undefined ? sk.sec.pbase : 150) - player.d.mr) / 2);
                if(Math.random() * 100 < chance && !player.dead) { if(playerStatusResisted('sleep',mob)) { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u6c89\u7761\uff01</span>', 'magic'); } else { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'sleep',(sk.sec.dur || 6) * 10,mob):(player.statuses.sleep=(sk.sec.dur || 6) * 10)); logCombat(`\u4f60\u9677\u5165\u4e86\u6c89\u7761\uff01`, 'enemy'); } }
            }
            if(sk.sec.type === 'paralyze')   {   
                let chance = Math.max(0, ((sk.sec.pbase !== undefined ? sk.sec.pbase : 50) - player.d.mr) / 2);
                if(Math.random() * 100 < chance && !player.dead) { if(playerStatusResisted('paralyze',mob) || player.d.immPoison)   { logCombat('<span class="text-sky-300 font-bold">\u4f60\u62b5\u6297\u4e86\u9ebb\u75fa\uff01</span>', 'magic'); } else { (window.AFK_RELIC_DEFENSE_BRIDGE?window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(player,'paralyze',(sk.sec.dur || 6) * 10,mob):(player.statuses.paralyze=(sk.sec.dur || 6) * 10)); logCombat(`\u4f60\u88ab\u9ebb\u75fa\u4e86\uff01`, 'enemy'); } }
            }
        }

        
        if(player.buffs && player.buffs.sk_elf_mirror > 0 && dmg > 0 && mob.curHp > 0 && (Math.random() * 100 < (player.d.wis || 0))) {
            mob.curHp -= dmg;
            logCombat(`<span class="font-bold" style="color:#a5f3fc;text-shadow:0 0 8px #22d3ee;">\u3010\u93e1\u53cd\u5c04\u3011</span>\u4f60\u5c07 ${dmg} \u9ede\u50b7\u5bb3\u539f\u6a23\u8fd4\u9084\u7d66 <span class="${getMobColor(mob.lv)}">${mob.n}</span>\uff01`, 'magic');
            if(mob.curHp <= 0) { let _ri = mapState.mobs.findIndex(m => m && m.uid === mob.uid); if(_ri !== -1) killMob(_ri); }
        }
        
        if(player.buffs.sk_illu_pain > 0 && dmg > 0 && mob.curHp > 0) {
            let _rf = Math.max(1, Math.floor((window.__afkPainRf ? window.__afkPainRf(player, dmg, mob) : dmg) * fragileMult(mob)));  
            mob.curHp -= _rf; mob.justHit = 'magic'; mobWake(mob);
            logCombat(`<span class="font-bold" style="color:#f472b6;text-shadow:0 0 6px #ec4899;">\u3010\u75bc\u75db\u7684\u6b61\u6109\u3011</span>\u75db\u695a\u5316\u70ba\u53cd\u64ca\uff0c\u5c0d <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u9020\u6210 ${_rf} \u9ede\u50b7\u5bb3\u3002`, 'magic');
            if(mob.curHp <= 0) { let _ri = mapState.mobs.findIndex(m => m && m.uid === mob.uid); if(_ri !== -1) killMob(_ri); }
        }
        if(player.skills.includes('sk_warrior_titan_magic') && player.hp < player.mhp * titanThreshold() && dmg > 0 && mob.curHp > 0) {   
            let _tm = Math.max(1, Math.floor(dmg * fragileMult(mob)));
            mob.curHp -= _tm; mob.justHit = 'magic'; mobWake(mob);
            logCombat(`<span class="font-bold" style="color:#d6d3d1;text-shadow:0 0 6px #78716c;">\u3010\u6cf0\u5766\uff1a\u9b54\u6cd5\u3011</span>\u53cd\u5c04\u76f8\u540c\u50b7\u5bb3\uff0c\u5c0d <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u9020\u6210 ${_tm} \u9ede\u50b7\u5bb3\u3002`, 'magic');
            if(mob.curHp <= 0) { let _ri = mapState.mobs.findIndex(m => m && m.uid === mob.uid); if(_ri !== -1) killMob(_ri); }
            else if(hasMastery('k_rebound')) reboundExtraAttack(mob);   
        }
        
        if(player.buffs.sk_dragon_deadlybody > 0 && dmg > 0 && mob.curHp > 0 && Math.random() < 0.23) {
            let _rf = Math.max(1, Math.floor(dmg * fragileMult(mob)));
            mob.curHp -= _rf; mob.justHit = 'magic'; mobWake(mob);
            logCombat(`<span class="font-bold" style="color:#fbbf24;text-shadow:0 0 6px #d97706;">\u3010\u81f4\u547d\u8eab\u8ec0\u3011</span>\u53cd\u5c04\u76f8\u540c\u50b7\u5bb3\uff0c\u5c0d <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u9020\u6210 ${_rf} \u9ede\u50b7\u5bb3\u3002`, 'magic');
            if(mob.curHp <= 0) { let _ri = mapState.mobs.findIndex(m => m && m.uid === mob.uid); if(_ri !== -1) killMob(_ri); }
        }

        if(player.d.hurtExplode > 0 && dmg > 0) bombFlowerExplode();   
        if (dmg > 0 && player.hp > 0) hurtRapidfireProc();   
        if(player.hp <= 0) killPlayer();
        else updateUI();
    }
}


 

function rollPledgeDropEnhance(safe) {
    safe = safe || 0;
    let r = lootRng('pledgeen');   
    if (r < 0.000001) return safe + 4;   
    if (r < 0.000011) return safe + 3;   
    if (r < 0.000111) return safe + 2;   
    if (r < 0.001111) return safe + 1;   
    
    let buckets = safe + 1;
    let lvl = Math.floor(((r - 0.001111) / (1 - 0.001111)) * buckets);
    return Math.min(lvl, safe);
}


function pledgeBonusDrop(mob, rate) {
    let _privateChatGift = !!(mob && mob._privateChatGift);
    if (!_privateChatGift && typeof isSiegeArea === 'function' && isSiegeArea(mapState.current)) return null;   
    if (!_privateChatGift) {
        let _pledgeDropRate = (rate || 0.01) * classicDropMult();
        if (typeof partyDropRate === 'function') _pledgeDropRate = partyDropRate(_pledgeDropRate);
        if (Math.random() >= _pledgeDropRate) return null;   
    }
    let id = getWeightedGachaResult(true);   
    let d0 = DB.items[id];
    if (!d0) return null;
    let isEquip = ((d0.type === 'wpn' && !d0.isArrow) || d0.type === 'arm' || d0.type === 'acc') && !isRelic(d0);   
    let item;
    if (isEquip) {
        
        let _af = rollAffixesNew();
        let attr = _af.attr, bless = _af.bless, anc = _af.anc;
        let en = rollPledgeDropEnhance(d0.safe || 0);   
        let _jProbe = { id: id, en: en, bless: bless, anc: anc, attr: attr, seteff: false };   
        invAddOrStack({ id: id, uid: uid(), cnt: 1, en: en, bless: bless, anc: anc, attr: attr, seteff: false, lock: false, junk: !!(player.junkPrefs && player.junkPrefs[itemSig(_jProbe)]) });
        
        if (typeof registerEquipObtained === 'function') registerEquipObtained(id);
        if (typeof auditTrackGain === 'function') auditTrackGain({ id: id, cnt: 1 });
        renderTabs();
        if (d0.grantSkills) { calcStats(); renderSkillSelects(); }
        item = { id: id, en: en, bless: bless, anc: anc, attr: attr, cnt: 1 };
    } else {
        
        let info = gainItem(id, 1, true, false);
        item = info || { id: id, en: 0, bless: false, anc: false, attr: false, cnt: 1 };
    }
    let fullName = getItemFullName(item);
    let colorClass = getItemColor(item);
    if (!_privateChatGift)
        logSys(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u651c\u5e36\u7684 <span class="${colorClass} font-bold">${fullName}</span> \u6389\u843d\u4e86\uff01`, (DB.items[item.id] && DB.items[item.id].relic) ? 'relic' : ((DB.items[item.id] && DB.items[item.id].legend) ? 'legend' : ''));   
    return { item:item, fullName:fullName, colorClass:colorClass };
}





function playerNpcDropRate(mob) {
    let a = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment((mob && mob._pvpAlignment) || 0) : ((mob && mob._pvpAlignment) || 0);
    if (a <= -30000) return 0.10;   
    if (a <= -20000) return 0.09;   
    if (a <= -10000) return 0.08;   
    if (a <= 0)      return 0.07;   
    if (a <= 9999)   return 0.06;   
    if (a <= 19999)  return 0.05;   
    if (a <= 29999)  return 0.04;   
    return 0.03;                    
}

let _relicDropPool = null;
function allRelicIds() {
    if (_relicDropPool) return _relicDropPool;
    _relicDropPool = Object.keys(DB.items).filter(id => isRelic(DB.items[id]) && !DB.items[id].wbRelic);    
    return _relicDropPool;
}



function playerNpcRelicDrop(mob) {
    if (typeof isSiegeArea === 'function' && isSiegeArea(mapState.current)) return;   
    let _relicX2 = (typeof window.__afkRelicDropMult === 'function') ? window.__afkRelicDropMult() : ((typeof mainPlayerHasEquippedEffect === 'function' && mainPlayerHasEquippedEffect('relicDropX2')) ? 2 : 1);       
    let _npcRelicRate = 0.00001 * _relicX2 * classicDropMult();
    if (typeof partyDropRate === 'function') _npcRelicRate = partyDropRate(_npcRelicRate);
    if (typeof window.__afkDropOdds === 'function') window.__afkDropOdds('*any', _npcRelicRate, 100);    
    if (Math.random() >= _npcRelicRate) return;   
    let pool = allRelicIds();
    if (!pool.length) return;
    let id = pool[Math.floor(Math.random() * pool.length)];
    let info = gainItem(id, 1, true, false);   
    let item = info || { id: id, en: 0, bless: false, anc: false, attr: false, cnt: 1 };
    try { if (typeof vfxRareDrop === 'function') vfxRareDrop(DB.items[id].n); } catch (e) {}   
    logSys(`<span class="text-amber-300 font-bold">\u2726 \u6975\u7a00\u6709\uff01</span><span class="${getMobColor(mob.lv)}">${mob.n}</span> \u6389\u843d\u4e86\u907a\u7269 <span class="${getItemColor(item)} font-bold">${getItemFullName(item)}</span>\uff01`, 'relic');   
}



 
