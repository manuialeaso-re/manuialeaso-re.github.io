function newMobStatus() {
    return { freeze:0, stun:0, stone:0, sleep:0, paralyze:0, poison:0, poisonTick:30, poisonDmg:0, poisonStacks:0, poisonUnit:0,
             blind:0, blindVal:0, weaken:0, disease:0, vacuum:0, broken:0, slow:0, mrhalf:0, magicseal:0, fragile:0, shatter:0, armorbreak:0, confuse:0, panic:0, guardbreak:0, terror:0, doom:0, strawCurse:0, muddywater:0, bind:0 };   
}




function isRangedArmed(ent) {
    let w = (ent && ent.eq && ent.eq.wpn) ? DB.items[ent.eq.wpn.id] : null;
    return !!(w && (w.ranged || w.isBow));
}
function bindSelfBlocked(ent) {   
    let st = (typeof player !== 'undefined' && ent === player) ? player.statuses : (ent && ent.statuses);
    return !!(st && st.bind > 0) && !isRangedArmed(ent);
}
function bindMobBlockedVs(m, target) {   
    if (!(m && m.st && m.st.bind > 0) || !isRangedArmed(target)) return false;
    if (state.ticks - (m._bindLogAt == null ? -999 : m._bindLogAt) >= 30) {   
        m._bindLogAt = state.ticks;
        logCombat(`<span class="${getMobColor(m.lv)}">${m.n}</span> \u88ab\u675f\u7e1b\u4f4f\uff0c\u69cb\u4e0d\u5230\u9060\u8ddd\u96e2\u653b\u64ca\u7684\u4f60\u5011\u3002`, 'miss');
    }
    return true;
}
function mobEffAC(m, actor) { let _weakOk = (m.weakExpose > 0) && ((actor && actor !== player) ? allyHasMastery(actor, 'k_weakness') : hasMastery('k_weakness')); return (m.ac || 0) + ((m.st && m.st.disease > 0) ? 8 : 0) + ((m.st && (m.st.confuse > 0 || m.st.panic > 0)) ? 5 : 0) + ((m.st && m.st.guardbreak > 0) ? 10 : 0) + (_weakOk ? 3 * Math.min(5, m.weakExpose) : 0) - ((m.st && m.st.shatter > 0) ? ((typeof window !== 'undefined' && typeof window.__afkShatterAc === 'function') ? window.__afkShatterAc() : 10) : 0)   - ((m._acGuardEnd > state.ticks) ? (m._acGuardVal || 0) : 0); }   
function moonShatterOnDamage(owner, target, dmg) {
    if (!owner || !owner._setMoon5 || !target || target._dead || (target.curHp || 0) <= 0 || !(dmg > 0)) return false;
    if (!target.st) target.st = newMobStatus();
    if (!(owner === player ? (window.__afkDebuffAllOff || typeof abnormalMagicHit !== 'function' || abnormalMagicHit(target)) : (window.__afkDebuffAllOff || typeof allyAbnormalMagicHit !== 'function' || allyAbnormalMagicHit(owner, target)))) return false;    
    let firstApply = !(target.st.shatter > 0);
    target.st.shatter = 30;   
    return firstApply;
}
function mobActDisabled(m) {
    let s = m.st; if(!s) return false;
    return s.freeze > 0 || s.stun > 0 || s.stone > 0 || s.sleep > 0 || s.paralyze > 0;   
}

function mobWake(m) {
    if(m.st && m.st.sleep > 0) { m.st.sleep = 0; logCombat(`<span class="${getMobColor(m.lv)}">${m.n}</span> \u5f9e\u6c89\u7761\u4e2d\u9192\u4f86\u3002`, 'magic'); }
}
function traumaPhysicalBonus(target) {
    return (target && target._trauma && target._trauma.until > state.ticks) ? (target._trauma.dmg || 5) * (target._trauma.s || 1) : 0;
}
const STATUS_NAME = { freeze:'\u51b0\u51cd', stun:'\u6688\u7729', stone:'\u77f3\u5316', sleep:'\u6c89\u7761', paralyze:'\u9ebb\u75fa', poison:'\u4e2d\u6bd2',
    blind:'\u76ee\u76f2', weaken:'\u5f31\u5316', disease:'\u75be\u75c5', vacuum:'\u771f\u7a7a', broken:'\u640d\u58de', slow:'\u7de9\u901f', mrhalf:'\u9b54\u6297\u6e1b\u534a', magicseal:'\u9b54\u6cd5\u5c01\u5370', fragile:'\u8106\u5f31', shatter:'\u788e\u88c2', armorbreak:'\u7834\u7532', confuse:'\u6df7\u4e82', panic:'\u6050\u614c', guardbreak:'\u8b77\u885b\u6bc0\u6ec5', terror:'\u6050\u61fc', doom:'\u6b7b\u795e', muddywater:'\u6c61\u6fc1', bind:'\u675f\u7e1b' };   

const STATUS_MSG = { magicseal:'\u7684\u9b54\u6cd5\u906d\u5230\u5c01\u5370\u4e86\u3002' };

const BOSS_IMMUNE = ['freeze','stun','stone','sleep','paralyze','bind'];   




function abnormalMagicHit(m, maxHv, hitOff) {
    let hv = player.lv + (player.d.magicHit || 0) + (hitOff || 0) - ((m.lv || 0) - 10) - ((m.mr || 0) / 10);
    hv = Math.max(0, Math.min(maxHv || 20, hv));
    let r = roll(1, 20);
    return (r === 20) || (r !== 1 && hv >= r);
}
function allyAbnormalMagicHit(ally, m, maxHv, hitOff) {
    let savedPlayer = player;
    player = ally;
    try { return abnormalMagicHit(m, maxHv, hitOff); }
    finally { player = savedPlayer; }
}
function applyMobStatus(m, st, skillName, damageCoef) {
    if(!m.st) m.st = newMobStatus();
    if(BOSS_IMMUNE.includes(st.kind) && m.boss) return;
    if(st.pct != null && Math.random() * 100 >= st.pct) return;   
    
    
    if(!st.force && !abnormalMagicHit(m, undefined, st.hitOff)) {
        logCombat(`<span class="${getMobColor(m.lv)}">${m.n}</span> \u62b5\u6297\u4e86${skillName || '\u7570\u5e38\u72c0\u614b'}\u3002`, 'miss');
        return;
    }
    
    let durSec = st.durRand ? roll(st.durRand[0], st.durRand[1]) : (st.dur || 6);
    let dur = durSec * 10;
    let k = st.kind;
    if(k === 'poison') {
        m.st.poison = dur; m.st.poisonTick = (st.tick || 3) * 10;
        m.st.poisonDmg = Math.max(1, Math.floor(roll(st.dmg[0], st.dmg[1]) * (damageCoef || 1) * wpnEnFinalMult(player && player.eq && player.eq.wpn)));   
        m.st.poisonStacks = 1; m.st.poisonUnit = m.st.poisonDmg;   
        m.st.poisonSrc = (player && player._allyName) ? _dpsAllySrc(player) : 'player';   
    } else if(k === 'blind') {
        m.st.blind = dur; m.st.blindVal = st.hit || 4;
    } else if(k in m.st) {
        m.st[k] = dur;
    }
    
    
    if(k !== 'poison') {
        let prefix = skillName ? `\u65bd\u5c55 ${skillName}\uff0c` : ``;
        if(STATUS_MSG[k]) {
            logCombat(`${prefix}<span class="${getMobColor(m.lv)}">${m.n}</span> ${STATUS_MSG[k]}`, 'magic');
        } else {
            logCombat(`${prefix}\u5c0d <span class="${getMobColor(m.lv)}">${m.n}</span> \u9020\u6210 ${STATUS_NAME[k]||k} \u72c0\u614b\u3002`, 'magic');
        }
    }
}
function mobHasTag(m, tag) {
    if(tag === 'undead') return !!m.un;
    
    
    if(tag === 'element') return !!m.elem;
    if(tag === '\u786c\u76ae') return !!m.hard;   
    return false;
}








function initHardSkin(m) {
    if (!m || !m.hard) return;
    let mx;
    if (m.n === '\u80af\u7279\u57ce\u9580' || m.n === '\u98a8\u6728\u57ce\u9580') mx = Math.max(1, player.lv);              
    else if (m.n === '\u80af\u7279\u5b88\u8b77\u5854' || m.n === '\u98a8\u6728\u5b88\u8b77\u5854') mx = Math.max(1, Math.floor(player.lv / 2));   
    else {
        let per = ['\u5b89\u5854\u745e\u65af', '\u6cd5\u5229\u6602', '\u5df4\u62c9\u5361\u65af', '\u6797\u5fb7\u62dc\u723e'].includes(m.n) ? 2 : (m.boss ? 1 : 0.5);   
        mx = Math.max(1, Math.floor((m.lv || 1) * per));   
    }
    m.hardSkinMax = mx;
    m.hardSkin = mx;
}
function mobHardSkin(m) { return (m && m.hardSkin > 0) ? m.hardSkin : 0; }   

function wearHardSkin(target, wpnId, heavy, bluntProc, basic, suppressEff) {
    if (!target || !(target.hardSkin > 0)) return;
    let dec = 0;
    let _wd = wpnId ? DB.items[wpnId] : null;
    let _isCrush = !suppressEff && !!(_wd && _wd.eff === 'crush');   
    
    if (_isCrush) dec += 1;   
    if (bluntProc) dec += 1;   
    if (basic) dec += 1;   
    if (_wd && _wd.hardWear) dec += _wd.hardWear;   
    if (dec > 0) target.hardSkin = Math.max(0, target.hardSkin - dec);
}
function tryInstakill(m, ik, skillName, idx, deferKill) {
    if(m.boss) return false;

    
    if(ik.tag && !mobHasTag(m, ik.tag)) return false;

    
    
    if(typeof ik.p === 'number') { if(Math.random() >= ik.p) return false; }
    else if(!abnormalMagicHit(m, ik.cap)) return false;

    logCombat(`${skillName} \u4f7f <span class="${getMobColor(m.lv)}">${m.n}</span> \u7acb\u5373\u6b7b\u4ea1\uff01`, 'player-special');
    m.curHp = 0;
    
    
    
    if(!deferKill) killMob(idx);
    return true;
}

function applyBleed(m, hitDmg, maxLayers, masteryBoost, src) {
    if(!m.bleeds) m.bleeds = [];
    let cap = Math.max(maxLayers || 5, m._bleedCap || 0);   
    m._bleedCap = cap;
    let dps = Math.max(1, Math.floor(hitDmg * 0.20));
    while(m.bleeds.length >= cap) m.bleeds.shift();      
    m.bleeds.push({ dmg: dps, ticksLeft: 80, src: src || 'player' });            
    m._bleedSrc = src || 'player';                       
    if(masteryBoost) m._bleedMastery = true;             
    
}


function _teamDotCrit(base) {
    let w = null;
    if (typeof player !== 'undefined' && player && !player.dead && player.d && player.d.dotCrit) w = player;
    else { let _as = GiranPartyView.combatAllies(); for (let _i = 0; _i < _as.length; _i++) { let a = _as[_i]; if (a && !a._downed && a.d && a.d.dotCrit) { w = a; break; } } }
    if (!w || base <= 0) return { dmg: base, crit: false };
    if (Math.random() * 100 >= (5 + ((w.d.meleeCrit) || 0))) return { dmg: base, crit: false };
    return { dmg: Math.max(1, Math.floor(base * (1 + ((w.d.meleeCritDmg) || 50) / 100))), crit: true };
}

function processMobStatusTick(m, i) {
    if(!m.st) { m.st = newMobStatus(); return false; }
    let s = m.st;
    ['freeze','stun','stone','sleep','paralyze','blind','weaken','disease','vacuum','broken','slow','mrhalf','magicseal','fragile','shatter','armorbreak','confuse','panic','guardbreak','terror','doom','muddywater','bind'].forEach(k => {   
        if(s[k] > 0) s[k]--;
    });
    if(s.blind <= 0) s.blindVal = 0;
    if(s.poison > 0) {
        s.poison--;
        if(state.ticks % (s.poisonTick || 30) === 0) {
            let _pdc = _teamDotCrit(s.poisonDmg);   
            if (typeof window.__afkDotCap === 'function') _pdc.dmg = window.__afkDotCap(m, _pdc.dmg);    
            window.__dmgDot&&window.__dmgDot(m); m.curHp -= (_pdc.dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(window.AFK_CARD_COMBAT.sourceActor(s.poisonSrc),m,_pdc.dmg,{kind:'dot',dotCapped:true}):_pdc.dmg));   m.justHit = 'magic'; mobWake(m); _dpsCreditDot(s.poisonSrc, _pdc.dmg);   
            window.__dmgDot&&window.__dmgDot(m,'poison',_pdc.dmg);    
            logCombat(`<span class="${getMobColor(m.lv)}">${m.n}</span> \u53d7\u5230\u4e2d\u6bd2\u50b7\u5bb3 ${_pdc.dmg} \u9ede\u3002${_pdc.crit ? ' <span class="text-yellow-500 font-bold">(\u7206\u64ca!)</span>' : ''}`, 'dot');   
            if(m.curHp <= 0) { killMob(i); return true; }
        }
        if(s.poison <= 0) { s.poisonStacks = 0; s.poisonUnit = 0; s.poisonDmg = 0; s.poisonSrc = undefined; }   
    }
    
    if(m.bleeds && m.bleeds.length) {
        let bleedTotal = 0, _bsrc = {};
        for(let bi = m.bleeds.length - 1; bi >= 0; bi--) {
            let b = m.bleeds[bi];
            b.ticksLeft--;
            if(b.ticksLeft % 10 === 0) { bleedTotal += b.dmg; let _bs = b.src || m._bleedSrc || 'player', _bk = (_bs && typeof _bs === 'object') ? 'a' + _bs.slot : String(_bs); (_bsrc[_bk] = _bsrc[_bk] || { s: _bs, v: 0 }).v += b.dmg; }  
            if(b.ticksLeft <= 0) m.bleeds.splice(bi, 1);
        }
        if(bleedTotal > 0) {
            
            if(m._bleedMastery) bleedTotal = Math.floor(bleedTotal * (1 + 0.10 * m.bleeds.length));
            let _bTop = m._bleedSrc, _bMax = -1, _bSum = 0; for (let _bk in _bsrc) { _bSum += _bsrc[_bk].v; if (_bsrc[_bk].v > _bMax) { _bMax = _bsrc[_bk].v; _bTop = _bsrc[_bk].s; } }  
            let _bdc = _teamDotCrit(bleedTotal);   
            if (typeof window.__afkDotCap === 'function') _bdc.dmg = window.__afkDotCap(m, _bdc.dmg, { owner: window.AFK_CARD_COMBAT ? window.AFK_CARD_COMBAT.sourceActor(_bTop) : null });    
            window.__dmgDot&&window.__dmgDot(m); m.curHp -= (_bdc.dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(window.AFK_CARD_COMBAT.sourceActor(_bTop),m,_bdc.dmg,{kind:'dot',dotCapped:true}):_bdc.dmg)); m.justHit = 'magic'; mobWake(m); if (_bSum > 0) { for (let _bk in _bsrc) _dpsCreditDot(_bsrc[_bk].s, Math.round(_bdc.dmg * _bsrc[_bk].v / _bSum)); } else _dpsCreditDot(m._bleedSrc, _bdc.dmg);   
            window.__dmgDot&&window.__dmgDot(m,'bleed',_bdc.dmg);    
            logCombat(`<span class="${getMobColor(m.lv)}">${m.n}</span> \u53d7\u5230\u51fa\u8840\u50b7\u5bb3 ${_bdc.dmg} \u9ede\uff08${m.bleeds.length} \u5c64\uff09\u3002${_bdc.crit ? ' <span class="text-yellow-500 font-bold">(\u7206\u64ca!)</span>' : ''}`, 'dot');   
            if(m.curHp <= 0) { killMob(i); return true; }
            if(!state.ff) renderMobs();
        }
        if(m.bleeds.length === 0) { m._bleedMastery = false; m._bleedCap = 0; }   
    }
    
    if(m._burstPoison && m._burstPoison.left > 0) {
        m._burstPoison.left--;
        if(m._burstPoison.left % 10 === 0) {
            let _udc = _teamDotCrit(m._burstPoison.dmg);   
            if (window.AFK_RELIC_RUNTIME) _udc.dmg=window.AFK_RELIC_RUNTIME.dotCap(m,_udc.dmg);
            window.__dmgDot&&window.__dmgDot(m); m.curHp -= (_udc.dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(window.AFK_CARD_COMBAT.sourceActor(m._burstPoison.src),m,_udc.dmg,{kind:'dot',dotCapped:true}):_udc.dmg));   m.justHit = 'magic'; mobWake(m); _dpsCreditDot(m._burstPoison.src, _udc.dmg);   
            window.__dmgDot&&window.__dmgDot(m,'poison',_udc.dmg);    
            logCombat(`<span class="${getMobColor(m.lv)}">${m.n}</span> \u53d7\u5230\u731b\u7206\u5287\u6bd2\u50b7\u5bb3 ${_udc.dmg} \u9ede\u3002${_udc.crit ? ' <span class="text-yellow-500 font-bold">(\u7206\u64ca!)</span>' : ''}`, 'dot');   
            if(m.curHp <= 0) { m._burstPoison = null; killMob(i); return true; }
            if(!state.ff) renderMobs();
        }
        if(m._burstPoison.left <= 0) m._burstPoison = null;
    }
    
    if(m._burnDot && m._burnDot.left > 0) {
        m._burnDot.left--;
        if(m._burnDot.left % (m._burnDot.tick || 10) === 0) {
            let _fdc = _teamDotCrit(m._burnDot.dmg);   
            window.__dmgDot&&window.__dmgDot(m); m.curHp -= (_fdc.dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(window.AFK_CARD_COMBAT.sourceActor(m._burnDot.src),m,_fdc.dmg,{kind:'dot'}):_fdc.dmg)); m.justHit = 'fire'; mobWake(m); _dpsCreditDot(m._burnDot.src, _fdc.dmg);   
            window.__dmgDot&&window.__dmgDot(m,'burn',_fdc.dmg);    
            logCombat(`<span class="${getMobColor(m.lv)}">${m.n}</span> \u53d7\u5230\u707c\u71d2\u50b7\u5bb3 ${_fdc.dmg} \u9ede\u3002${_fdc.crit ? ' <span class="text-yellow-500 font-bold">(\u7206\u64ca!)</span>' : ''}`, 'dot');   
            if(m.curHp <= 0) { m._burnDot = null; killMob(i); return true; }
            if(!state.ff) renderMobs();
        }
        if(m._burnDot.left <= 0) m._burnDot = null;
    }
    return m.curHp <= 0;
}


function summonTierByLevel(lv) {
    
    if(lv >= 72) return { n:'\u53ec\u559a\uff1a\u9ed1\u8c79', dmgDice:[2,14], dmgDiv:6, dmgLvDiv:10, dmgMult:1.28, hardSkinPen:0.75, interval:10, kind:'melee', hitLvOff:20, proc:{ p:1, cd:80, dmgDice:[6,10], ele:'none', name:'\u6495\u54ac' } };
    if(lv >= 64) return { n:'\u53ec\u559a\uff1a\u5730\u7344\u675f\u7e1b\u72ac', dmgDice:[3,15], dmgDiv:4, dmgLvDiv:15, dmgMult:1.22, hardSkinPen:0.50, interval:20, kind:'melee', hitLvOff:15, proc:{ p:1, cd:100, dmgDice:[4,12], ele:'fire', name:'\u5674\u706b' } };
    if(lv >= 60) return { n:'\u53ec\u559a\uff1a\u5730\u7344\u5974\u96b8', dmgDice:[3,12], dmgDiv:4, dmgLvDiv:20, dmgMult:1.18, hardSkinPen:0.50, interval:20, kind:'melee', hitLvOff:12, proc:{ p:1, cd:120, dmgDice:[1,32], ele:'earth', name:'\u5730\u7344\u4e4b\u7259' } };
    if(lv >= 52) return { n:'\u53ec\u559a\uff1a\u9b54\u72fc', dmgDice:[1,15], dmgDiv:5, dmgLvDiv:25, dmgMult:1.12, hardSkinPen:0.25, interval:10, kind:'melee', hitLvOff:10 };
    if(lv >= 40) return { n:'\u53ec\u559a\uff1a\u98df\u4eba\u5996\u7cbe', dmgDice:[2,11], dmgDiv:4, dmgLvDiv:30, dmgMult:1.08, interval:20, kind:'melee', hitLvOff:7 };
    if(lv >= 32) return { n:'\u53ec\u559a\uff1a\u7518\u5730\u5996\u9b54', dmgDice:[2,8], dmgDiv:5, dmgLvDiv:35, dmgMult:1.00, interval:20, kind:'melee', hitLvOff:3 };
    return { n:'\u53ec\u559a\uff1a\u54c8\u67cf\u54e5\u5e03\u6797', dmgDice:[1,15], dmgDiv:5, dmgLvDiv:40, dmgMult:0.90, interval:20, kind:'melee', hitLvOff:0 };
}




function _mercSummonAttachEntity(sm, owner) {
    if (!sm || !owner || (typeof player !== 'undefined' && owner === player)) return sm;
    try {
        let hp = 0, lv = sm._v2lv || owner.lv || 1, form = sm._v2form || sm.n;
        if (sm.skId === 'sk_zombie') { let t = (typeof ZOMBIE_TIERS !== 'undefined') ? ZOMBIE_TIERS.find(x => x.lv === lv) : null; hp = t ? t.hp : 0; form = '\u4eba\u5f62\u6bad\u5c4d'; }
        else if (sm.skId === 'sk_elf_summon' || sm.skId === 'sk_elf_summon2') { let spec = (typeof _spiritSpec === 'function') ? _spiritSpec(sm.skId, sm.ele, !!sm._king) : null; if (spec) { hp = spec.hp; lv = spec.lv; } form = sm.n; }
        else if (sm._v2form && typeof _sumTierOf === 'function') { let e = _sumTierOf(sm._v2form); hp = ((e && e.mob && e.mob.hp) || 0) * (sm._v2count || 1); form = sm._v2form; }
        if (!(hp > 0)) hp = 100 + (owner.lv || 1) * 5;   
        sm.uid = sm.uid || (typeof uid === 'function' ? uid() : String(Date.now()) + Math.random());
        if (sm.skId === 'sk_elf_summon' || sm.skId === 'sk_elf_summon2') {
            sm.formGfx = (sm._king ? '\u5f37\u529b' : '') + SPIRIT_ELE_ZH[sm.ele] + '\u5c6c\u6027\u7cbe\u9748';
        } else if (typeof form === 'string' && form.startsWith('\u53ec\u559a\uff1a')) sm.formGfx = form.slice(3);
        sm.form = form; sm.lv = lv; sm.mhp = hp; sm.hp = hp; sm._downed = false;
    } catch (e) {}
    return sm;
}




function _mercSummonRefreshEntity(sm, owner) {
    if (!sm || !owner || (typeof player !== 'undefined' && owner === player)) return sm;
    let oldMax = sm.mhp > 0 ? sm.mhp : 0, oldHp = sm.hp > 0 ? sm.hp : 0, wasDowned = !!sm._downed;
    let ratio = oldMax > 0 ? Math.max(0, Math.min(1, oldHp / oldMax)) : 1;
    _mercSummonAttachEntity(sm, owner);   
    if (wasDowned) { sm.hp = 0; sm._downed = true; }
    else if (oldMax > 0 && sm.mhp > 0) sm.hp = Math.max(1, Math.min(sm.mhp, Math.round(sm.mhp * ratio)));
    return sm;
}
function buildSummon(skId, def, durSec, owner) {
    owner = owner || player;   
    
    if (skId === 'sk_summon' && owner !== player && typeof mercSummonV2Plan === 'function') {
        let _plan = mercSummonV2Plan(owner);
        if (_plan) {
            let _d0 = _sumDerive({ form: _plan.form, n: _plan.form }, owner);
            return _mercSummonAttachEntity({ skId: skId, n: _plan.form + ' ×' + _plan.count, _v2form: _plan.form, _v2count: _plan.count, _v2lv: _plan.lv,
                interval: _d0.aspd || 20, cd: _d0.aspd || 20, kind: 'v2', ele: 'none', dmgDice: [1, 1], dmgDiv: 5, dmgLvDiv: 0, elemScale: 20, dmgMult: 1, hardSkinPen: 0, mrPenBase: 0, hitLvOff: 0, proc: null,
                endTick: state.ticks + (durSec || 3600) * 10 }, owner);   
        }
    }
    
    if (skId === 'sk_zombie' && owner !== player && typeof _zmbTierForPlayer === 'function') {
        let _zt = _zmbTierForPlayer(owner);
        if (_zt) {
            let _zd = _zmbDerive({ lv: _zt.lv, skId: 'sk_zombie' }, owner);
            return _mercSummonAttachEntity({ skId: skId, n: '\u4eba\u5f62\u6bad\u5c4d Lv.' + _zt.lv, _v2form: '\u4eba\u5f62\u6bad\u5c4d', _v2zmb: true, _v2count: 1, _v2lv: _zt.lv,
                interval: _zd.aspd || 12, cd: _zd.aspd || 12, kind: 'v2', ele: 'none', dmgDice: [1, 1], dmgDiv: 5, dmgLvDiv: 0, elemScale: 20, dmgMult: 1, hardSkinPen: 0, mrPenBase: 0, hitLvOff: 0, proc: null,
                endTick: state.ticks + (durSec || 3600) * 10 }, owner);   
        }
    }
    let base = def.tiered ? summonTierByLevel(owner.lv) : def;
    let ele = base.ele || 'none';
    if(def.eleFromPlayer) ele = owner.elfEle || 'none';
    let nm = base.n;
    if(def.eleFromPlayer) {
        let eleZh = { fire:'\u706b', water:'\u6c34', wind:'\u98a8', earth:'\u5730', none:'\u7121' }[ele] || '';
        nm = base.n.replace('{ele}', eleZh);
    }
    let _sm = {
        skId: skId, n: nm, dmgDice: base.dmgDice, interval: base.interval || 20,
        ele: ele, kind: base.kind || 'melee', hitLvOff: base.hitLvOff || 0,
        dmgDiv: base.dmgDiv || 5, dmgLvDiv: base.dmgLvDiv || 0, elemScale: base.elemScale || 20,
        dmgMult: base.dmgMult || 1, hardSkinPen: base.hardSkinPen || 0, mrPenBase: base.mrPenBase || 0,
        proc: base.proc ? { ...base.proc, cdCur: base.proc.cd } : null,
        cd: base.interval || 20, endTick: state.ticks + (durSec || 3600) * 10
    };
    if (typeof _elfSpiritKingOverride === 'function') _elfSpiritKingOverride(_sm, owner);   
    return _mercSummonAttachEntity(_sm, owner);   
}
function refreshSummonBalance(sm, owner) {
    owner = owner || player;
    if (sm && owner !== player && !(sm.mhp > 0)) _mercSummonAttachEntity(sm, owner);   
    if (sm && sm._v2zmb) {   
        let _zt = (typeof _zmbTierForPlayer === 'function') ? _zmbTierForPlayer(owner) : null;
        if (_zt) { let _zd = _zmbDerive({ lv: _zt.lv, skId: 'sk_zombie' }, owner); sm._v2lv = _zt.lv; sm.interval = _zd.aspd || 12; sm.n = '\u4eba\u5f62\u6bad\u5c4d Lv.' + _zt.lv; _mercSummonRefreshEntity(sm, owner); }   
        return sm;
    }
    if (sm && sm._v2form) {   
        let _plan = (typeof mercSummonV2Plan === 'function') ? mercSummonV2Plan(owner) : null;
        if (_plan) { let _d0 = _sumDerive({ form: _plan.form, n: _plan.form }, owner); sm._v2form = _plan.form; sm._v2count = _plan.count; sm._v2lv = _plan.lv; sm.interval = _d0.aspd || 20; sm.n = _plan.form + ' ×' + _plan.count; _mercSummonRefreshEntity(sm, owner); }   
        return sm;
    }
    if(!sm || !sm.skId || !DB.skills[sm.skId] || !DB.skills[sm.skId].summon) return sm;
    let def = DB.skills[sm.skId].summon;
    let base = def.tiered ? summonTierByLevel(owner.lv) : def;
    sm.dmgDice = base.dmgDice;
    sm.interval = base.interval || 20;
    sm.hitLvOff = base.hitLvOff || 0;
    sm.dmgDiv = base.dmgDiv || 5;
    sm.dmgLvDiv = base.dmgLvDiv || 0;
    sm.elemScale = base.elemScale || 20;
    sm.dmgMult = base.dmgMult || 1;
    sm.hardSkinPen = base.hardSkinPen || 0;
    sm.mrPenBase = base.mrPenBase || 0;
    if(base.proc) {
        let oldCd = sm.proc && sm.proc.cdCur;
        sm.proc = { ...base.proc, cdCur: Math.min(oldCd > 0 ? oldCd : base.proc.cd, base.proc.cd) };
    } else sm.proc = null;
    if (typeof _elfSpiritKingOverride === 'function') _elfSpiritKingOverride(sm, owner);   
    _mercSummonRefreshEntity(sm, owner);   
    return sm;
}
function setupSummon(skId, sk, owner) {
    owner = owner || player;   
    if(!owner.buffs) owner.buffs = {};
    
    (owner.skills || []).forEach(s => { let d = DB.skills[s]; if(d && d.summon) owner.buffs[s] = 0; });
    if(skId !== 'sk_charm') owner.buffs[skId] = sk.dur || 3600;
    owner.summon = buildSummon(skId, sk.summon, sk.dur || 3600, owner);
    if(sk.eleFromPlayer) owner.summon.ele = owner.elfEle || 'none';
    if(owner === player) logCombat(`\u4f60\u53ec\u559a\u4e86 <span class="text-purple-300">${owner.summon.n}</span>\u3002`, 'magic', 'summon');
    else logCombat(`<span class="text-emerald-300 font-bold">\u3010\u5354\u529b·${owner._allyName}\u3011</span>\u53ec\u559a\u4e86 <span class="text-purple-300">${owner.summon.n}</span>\u3002`, 'magic', 'summon');
}
function summonElementDamage(dice, ele, t, flatBonus, mult, mrPen) {
    let mrBase = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
    mrBase = Math.max(0, mrBase - (mrPen || 0));
    let mrFactor = mrMult(mrBase);
    let base = (roll(dice[0], dice[1]) + (flatBonus || 0)) * (mult || 1);
    return Math.max(1, Math.floor(Math.max(1, Math.floor(base * mrFactor)) * fragileMult(t) * elementCounterMult(ele, t.e)));   
}

function allySlotList() { return (function(){ let a=[]; for(let n=1;n<=SAVE_SLOT_MAX;n++){ if(String(n)!==String(currentSlot)) a.push(String(n)); } return a; })(); }   
function allyActiveCap(leader = player) { return GiranPartyView.allyCap(leader); }


function royalAllyMult() { return 1; }
function isAllyActive(slotN) { return !!(player.allies && player.allies.some(a => a && a._slot === String(slotN))); }


const MERC_EMPLOYMENT_KEY_BASE = 'fb5_mercenary_employment_v1_';
let _mercEmploymentBootKey = '';
let _mercEmploymentLeaderSig = '';
let _mercEmploymentLeaderRole = '';
let _mercEmployerCache = { key: '', at: 0, value: null };
let _mercenarySafeReturnBusy = false;
function _mercRoleIdentity(p) {
    if (!p || !p.cls) return '';
    if (p.enSeed) return 'seed:' + String(p.enSeed);
    return 'legacy:' + String(p.cls) + '|' + String(p.name || '');
}
function _mercEmploymentKey(classicMode) { return MERC_EMPLOYMENT_KEY_BASE + (classicMode ? 'classic' : 'normal'); }
function _mercEmployerBucketKey(classicMode, slotN) { return _mercEmploymentKey(classicMode) + '_leader_' + String(slotN); }
function _mercEmployerBucketRead(classicMode, slotN) {
    try {
        let row = JSON.parse(_lsGet(_mercEmployerBucketKey(classicMode, slotN)) || 'null');
        return row && row.employerId && Array.isArray(row.allies) ? row : null;
    } catch (e) { return null; }
}




function _mercEmployerBucketRemove(classicMode, slotN) {
    try { return _lsRemove(_mercEmployerBucketKey(classicMode, slotN)); } catch (e) { return false; }
}
function _mercEmployerBucketWrite(classicMode, slotN, leader) {
    if (!leader || !leader.cls) return false;
    let row = {
        employerSlot: String(slotN), employerId: _mercRoleIdentity(leader), employerName: leader.name || '\u672a\u547d\u540d',
        allies: (leader.allies || []).filter(a => a && a._slot != null && _mercRoleIdentity(a)).map(a => ({ sourceSlot: String(a._slot), sourceId: _mercRoleIdentity(a) })),
        updatedAt: Date.now()
    };
    return _lsSet(_mercEmployerBucketKey(classicMode, slotN), JSON.stringify(row));
}
function _mercEmploymentRead(classicMode) {
    try {
        let rows = JSON.parse(_lsGet(_mercEmploymentKey(classicMode)) || '[]');
        return Array.isArray(rows) ? rows.filter(r => r && r.sourceSlot && r.sourceId && r.employerSlot && r.employerId) : [];
    } catch (e) { return []; }
}
function _mercEmploymentWrite(classicMode, rows) {
    let seen = Object.create(null), clean = [];
    (Array.isArray(rows) ? rows : []).forEach(r => {
        if (!r || !r.sourceSlot || !r.sourceId || !r.employerSlot || !r.employerId) return;
        let k = [r.sourceSlot, r.sourceId, r.employerSlot, r.employerId].join('|');
        if (seen[k]) return;
        seen[k] = true; clean.push(r);
    });
    if (clean.length > 64) clean = clean.slice(clean.length - 64);
    return _lsSet(_mercEmploymentKey(classicMode), JSON.stringify(clean));
}
function _mercSavedRole(slotN) {
    try {
        let u = _saveUnwrap(_lzGet('lineage_idle_save_' + String(slotN)));
        if (!u || !u.ok || !u.payload) return null;
        let d = JSON.parse(u.payload);
        return d && d.p && d.p.cls ? d.p : null;
    } catch (e) { return null; }
}
function syncMercenaryEmploymentRegistry(force) {
    if (!player || !player.cls) return false;
    let classicMode = !!player.classicMode;
    let employerId = _mercRoleIdentity(player);
    let allies = (player.allies || []).filter(a => a && a._slot != null && _mercRoleIdentity(a));
    let roleSig = (classicMode ? '1' : '0') + '|' + String(currentSlot) + '|' + employerId;
    let sig = [classicMode ? 1 : 0, currentSlot, employerId].concat(allies.map(a => String(a._slot) + ':' + _mercRoleIdentity(a)).sort()).join('|');
    if (!force && _mercEmploymentLeaderRole === roleSig) return true;   
    _mercEmployerBucketWrite(classicMode, currentSlot, player);   
    let rows = _mercEmploymentRead(classicMode).filter(r => !(String(r.employerSlot) === String(currentSlot) && r.employerId === employerId));
    allies.forEach(a => rows.push({
        sourceSlot: String(a._slot), sourceId: _mercRoleIdentity(a),
        employerSlot: String(currentSlot), employerId: employerId,
        employerName: player.name || '\u672a\u547d\u540d', updatedAt: Date.now()
    }));
    let ok = _mercEmploymentWrite(classicMode, rows);
    if (ok) { _mercEmploymentLeaderSig = sig; _mercEmploymentLeaderRole = roleSig; _mercEmployerCache.at = 0; }
    return ok;
}
function _mercEmploymentBootstrapCurrentRole(classicMode, currentId) {
    let bootKey = (classicMode ? '1' : '0') + '|' + String(currentSlot) + '|' + currentId;
    if (_mercEmploymentBootKey === bootKey) return;
    _mercEmploymentBootKey = bootKey;
    let rows = _mercEmploymentRead(classicMode);
    for (let n = 1; n <= SAVE_SLOT_MAX; n++) {
        if (String(n) === String(currentSlot)) continue;
        let leader = _mercSavedRole(n);
        if (!leader || !!leader.classicMode !== classicMode) { _mercEmployerBucketRemove(classicMode, n); continue; }   
        _mercEmployerBucketWrite(classicMode, n, leader);   
        let employerId = _mercRoleIdentity(leader);
        (leader.allies || []).forEach(a => {
            if (!a || String(a._slot) !== String(currentSlot) || _mercRoleIdentity(a) !== currentId) return;
            rows.push({ sourceSlot: String(currentSlot), sourceId: currentId, employerSlot: String(n), employerId: employerId,
                employerName: leader.name || '\u672a\u547d\u540d', updatedAt: Date.now() });
        });
    }
    _mercEmploymentWrite(classicMode, rows);
}
function _mercEmploymentRecordValid(rec, classicMode, currentId) {
    let leader = _mercSavedRole(rec.employerSlot);
    if (!leader || !!leader.classicMode !== classicMode || _mercRoleIdentity(leader) !== rec.employerId) return false;
    return (leader.allies || []).some(a => a && String(a._slot) === String(currentSlot) && _mercRoleIdentity(a) === currentId);
}
function currentRoleMercenaryEmployer() {
    if (!player || !player.cls) return null;
    let classicMode = !!player.classicMode, currentId = _mercRoleIdentity(player);
    _mercEmploymentBootstrapCurrentRole(classicMode, currentId);
    let rows = _mercEmploymentRead(classicMode);
    let matches = [];
    for (let n = 1; n <= SAVE_SLOT_MAX; n++) {
        if (String(n) === String(currentSlot)) continue;
        let bucket = _mercEmployerBucketRead(classicMode, n);
        if (!bucket) continue;
        let hired = bucket.allies.find(a => a && String(a.sourceSlot) === String(currentSlot) && a.sourceId === currentId);
        if (hired) matches.push({ sourceSlot: String(currentSlot), sourceId: currentId, employerSlot: String(n),
            employerId: bucket.employerId, employerName: bucket.employerName || '\u672a\u547d\u540d', updatedAt: bucket.updatedAt || 0 });
    }
    
    rows.filter(r => String(r.sourceSlot) === String(currentSlot) && r.sourceId === currentId).forEach(r => {
        if (!matches.some(x => x.employerSlot === r.employerSlot && x.employerId === r.employerId)) matches.push(r);
    });
    if (!matches.length) { _mercEmployerCache = { key: '', at: Date.now(), value: null }; return null; }
    let cacheKey = matches.map(r => r.employerSlot + ':' + r.employerId).sort().join('|');
    if (_mercEmployerCache.key === cacheKey && Date.now() - _mercEmployerCache.at < 10000) return _mercEmployerCache.value;
    let valid = null, invalid = [];
    matches.forEach(r => {
        if (_mercEmploymentRecordValid(r, classicMode, currentId)) { if (!valid) valid = r; }
        else invalid.push(r);
    });
    if (invalid.length) {
        
        
        
        invalid.forEach(r => {
            let leader = _mercSavedRole(r.employerSlot);
            if (leader && !!leader.classicMode === classicMode) _mercEmployerBucketWrite(classicMode, r.employerSlot, leader);
            else _mercEmployerBucketRemove(classicMode, r.employerSlot);
        });
        rows = rows.filter(r => !invalid.includes(r));
        _mercEmploymentWrite(classicMode, rows);
    }
    _mercEmployerCache = { key: cacheKey, at: Date.now(), value: valid };
    return valid;
}
function currentRoleIsMercenary() { return !!currentRoleMercenaryEmployer(); }




let _mercRoleLockMemo = { at: 0, v: false };
function mercRoleSafeAreaOnly() {
    if (Date.now() - _mercRoleLockMemo.at < 2000) return _mercRoleLockMemo.v;
    let v = currentRoleIsMercenary();
    _mercRoleLockMemo = { at: Date.now(), v: v };
    return v;
}




function mercEmployerOfSlot(slotN, who) {
    if (!who) return null;
    let cls = who.cls || who.rawCls;
    if (!cls) return null;
    let id = _mercRoleIdentity({ cls: cls, name: who.name, enSeed: who.enSeed });
    if (!id) return null;
    let classicMode = !!(who.classicMode != null ? who.classicMode : who.classic);
    for (let n = 1; n <= SAVE_SLOT_MAX; n++) {
        if (String(n) === String(slotN)) continue;
        let bucket = _mercEmployerBucketRead(classicMode, n);
        if (!bucket) continue;
        if (bucket.allies.some(a => a && String(a.sourceSlot) === String(slotN) && a.sourceId === id))
            return { employerSlot: String(n), employerId: bucket.employerId, employerName: bucket.employerName || '\u672a\u547d\u540d' };
    }
    return null;
}







function mercEmploymentMap() {
    let map = Object.create(null);
    if (!player || !player.cls) return map;
    let classicMode = !!player.classicMode;
    for (let n = 1; n <= SAVE_SLOT_MAX; n++) {
        if (String(n) === String(currentSlot)) continue;                 
        if (window.GiranGuestSlot?.(n)) continue;                      
        let leader = _mercSavedRole(n);
        if (!leader || !!leader.classicMode !== classicMode) continue;   
        let empSlot = String(n), empId = _mercRoleIdentity(leader), empName = leader.name || '\u672a\u547d\u540d';
        (leader.allies || []).forEach(a => {
            if (!a || a._slot == null) return;
            let s = String(a._slot);
            let rec = { employerSlot: empSlot, employerId: empId, employerName: empName, hiredAt: Number(a._hiredAt) || 0 };
            let prev = map[s];
            if (!prev || rec.hiredAt < prev.hiredAt ||
                (rec.hiredAt === prev.hiredAt && Number(rec.employerSlot) < Number(prev.employerSlot))) map[s] = rec;
        });
    }
    return map;
}

function mercSlotHiredByOther(slotN, hiredMap) { return (hiredMap || mercEmploymentMap())[String(slotN)] || null; }


function mercClaimLosesTo(ally, rival) {
    if (!ally || !rival) return false;
    let mine = Number(ally._hiredAt) || 0, theirs = Number(rival.hiredAt) || 0;
    if (theirs !== mine) return theirs < mine;
    return Number(rival.employerSlot) < Number(currentSlot);
}

function mercenaryRoleNotifySafeAreaOnly() {
    let employer = currentRoleMercenaryEmployer();
    if (!employer) return false;
    logSys(`<span class="text-amber-300 font-bold">\u76ee\u524d\u64d4\u4efb ${employer.employerName || '\u5176\u4ed6\u89d2\u8272'} \u7684\u968a\u54e1\u4e2d\uff0c\u53ea\u80fd\u505c\u7559\u5728\u5b89\u5168\u5340\uff1b\u8acb\u5148\u7531\u50f1\u4e3b\u89e3\u6563\u50ad\u5175\u3002</span>`);
    return true;
}
function mercenaryRoleBattleBlocked(targetMap, notify) {
    targetMap = String(targetMap || '');
    if (!targetMap || targetMap.startsWith('town_')) return false;
    let employer = currentRoleMercenaryEmployer();
    if (!employer) return false;
    if (notify !== false) mercenaryRoleNotifySafeAreaOnly();
    return true;
}
function enforceMercenarySafeArea() {
    if (_mercenarySafeReturnBusy || !player || !player.cls || !mapState || String(mapState.current || '').startsWith('town_')) return false;
    let employer = currentRoleMercenaryEmployer();
    if (!employer) return false;
    _mercenarySafeReturnBusy = true;
    try {
        if (player.siege && player.siege.active && typeof endSiege === 'function') endSiege('lose');
        state.prideClimb = false; state.prideRanked = false; state.prideFloor = 0; state.prideStartMs = 0;
        state.oblivion = null; state._oblivionAdvance = false;
        state.antharas = 0; state._antAdvance = false;
        state.riftRun = false; state.riftStartMs = 0; state.riftBossDue = 0;
        if (!String(mapState.current || '').startsWith('town_')) {
            setMapSelectors(typeof getLastTown === 'function' ? getLastTown() : getHomeTown());
            if (typeof window.changeMap === 'function') window.changeMap(true);
        }
        logSys(`<span class="text-amber-300 font-bold">\u4f60\u76ee\u524d\u53d7\u50f1\u65bc ${employer.employerName || '\u5176\u4ed6\u89d2\u8272'}\uff0c\u5df2\u8fd4\u56de\u5b89\u5168\u5340\uff1b\u89e3\u6563\u50ad\u5175\u5f8c\u624d\u80fd\u518d\u6b21\u51fa\u767c\u3002</span>`);
        try { saveGame(); } catch (e) {}
        return true;
    } finally { _mercenarySafeReturnBusy = false; }
}


function allyName(a) {
    if (!a) return '';
    if (a.name) return a.name;
    return ({ knight: '\u9a0e\u58eb', mage: '\u6cd5\u5e2b', elf: '\u5996\u7cbe', dark: '\u9ed1\u6697\u5996\u7cbe', illusion: '\u5e7b\u8853\u58eb', dragon: '\u9f8d\u9a0e\u58eb', warrior: '\u6230\u58eb', royal: '\u738b\u65cf' })[a.cls] || a.cls || ('\u5b58\u6a94' + (a._slot || ''));
}


function _slotCharEnSeed(slotN) {
    try {
        let raw = _saveUnwrap(_lzGet('lineage_idle_save_' + String(slotN))).payload;
        if (!raw) return '';
        let p = JSON.parse(raw).p;
        return (p && p.enSeed) || '';
    } catch (e) { return ''; }
}

function _savedMercPolyState(ally) {
    try {
        if (!ally || ally._slot == null) return null;
        let raw = _saveUnwrap(_lzGet('lineage_idle_save_' + String(ally._slot))).payload;
        if (!raw) return null;
        let p = JSON.parse(raw).p;
        if (!p || (ally.enSeed && p.enSeed && ally.enSeed !== p.enSeed)) return null;
        let remaining = p.buffs ? Math.floor(Number(p.buffs.poly) || 0) : 0;
        if (remaining <= 0 || !p.poly || !p.poly.n) return null;
        return { poly: JSON.parse(JSON.stringify(p.poly)), remaining: Math.max(1, remaining) };
    } catch (e) { return null; }
}
function _migrateMercPoly(ally) {
    if (!ally || ally._mercPolyAuto !== undefined) return false;
    let active = (ally.poly && ally.poly.n && ally.buffs && (ally.buffs.poly || 0) > 0)
        ? { poly: JSON.parse(JSON.stringify(ally.poly)), remaining: Math.max(1, Math.floor(ally.buffs.poly)) }
        : _savedMercPolyState(ally);
    ally._mercPolyAuto = !!active;
    ally._mercPolyNoGoldWarned = false;
    if (!active) return false;
    if (!ally.buffs) ally.buffs = {};
    ally.poly = active.poly;
    ally.buffs.poly = active.remaining;
    return true;
}

const MERC_PREF_FIELDS = ['_atkSkill', '_healSkill', '_convertSkill', '_healHpPct', '_potHpPct', '_hpSkillPct', '_castMpPct', '_hpSafePct'];

function snapshotMercPrefs(ally) {
    try {
        if (!ally || !ally.enSeed) return;   
        if (!player.mercPrefs || typeof player.mercPrefs !== 'object') player.mercPrefs = {};
        let pref = {};
        MERC_PREF_FIELDS.forEach(f => { if (ally[f] !== undefined && ally[f] !== null) pref[f] = ally[f]; });
        pref._autoBuff = (ally._autoBuff && typeof ally._autoBuff === 'object') ? JSON.parse(JSON.stringify(ally._autoBuff)) : {};   
        player.mercPrefs[ally.enSeed] = pref;
    } catch (e) {}
}

function applyMercPrefs(ally) {
    try {
        if (!ally || !ally.enSeed || !player.mercPrefs) return;
        let pref = player.mercPrefs[ally.enSeed];
        if (!pref || typeof pref !== 'object') return;
        MERC_PREF_FIELDS.forEach(f => { if (pref[f] !== undefined) ally[f] = pref[f]; });
        if (pref._autoBuff && typeof pref._autoBuff === 'object') ally._autoBuff = JSON.parse(JSON.stringify(pref._autoBuff));
    } catch (e) {}
}


function purgeReplacedAllies() {
    try {
        if (!player.allies || !player.allies.length) return;
        let removed = [];
        player.allies = player.allies.filter(a => {
            if (!a) return false;
            if (!a.enSeed) return true;                       
            let curSeed = _slotCharEnSeed(a._slot);
            if (!curSeed) return true;                        
            if (curSeed === a.enSeed) {                       
                try {
                    let _raw = _saveUnwrap(_lzGet('lineage_idle_save_' + a._slot)).payload;
                    let _sp = _raw ? JSON.parse(_raw).p : null;
                    if (_sp) {
                        let _pendingAlignment = Math.trunc(Number(a._alignmentDelta) || 0);
                        let _sourceAlignment = Number(_sp.alignmentValue) || 0;
                        a.alignmentValue = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(_sourceAlignment + _pendingAlignment) : Math.max(-32767, Math.min(32767, Math.round(_sourceAlignment + _pendingAlignment)));
                    }
                } catch (e) {}
                return true;
            }
            snapshotMercPrefs(a);                             
            _settleAllyExp(a, 'dismiss');
            removed.push(a._allyName || ('\u5b58\u6a94 ' + a._slot));
            return false;
        });
        if (removed.length) {
            logSys(`<span class="text-amber-300">\u5354\u529b\u50ad\u5175 ${removed.join('\u3001')} \u7684\u4f86\u6e90\u5b58\u6a94\u5df2\u5efa\u7acb\u65b0\u89d2\u8272\uff0c\u5df2\u81ea\u52d5\u89e3\u6563\uff08\u7d2f\u7a4d\u7d93\u9a57\u8a18\u5165\u5f85\u9818\u5e33\u672c\uff09\u3002</span>`);
            try { saveGame(); } catch (e) {}
            syncMercenaryEmploymentRegistry(true);
        }
    } catch (e) {}
}
function buildAlly(slotN) {
    slotN = String(slotN);
    let raw = _saveUnwrap(_lzGet('lineage_idle_save_' + slotN)).payload;   
    if (!raw) return null;
    let p; try { p = JSON.parse(raw).p; } catch(e) { return null; }
    if (!p || !p.cls) return null;
    let ally = JSON.parse(JSON.stringify(p));   
    window.GiranAtlas?.archiveActor(ally);
    window.AfkXver?.pack(ally);
    ally._mercPermanentPotions = true;   
    
    ally.buffs = ally.buffs || {}; ally.statuses = ally.statuses || {}; ally.eq = ally.eq || {}; ally.skills = ally.skills || [];
    delete ally.blessings;   
                             
    ally.alloc = ally.alloc || { str:0,dex:0,con:0,int:0,wis:0,cha:0 };
    ally.panacea = ally.panacea || { str:0,dex:0,con:0,int:0,wis:0,cha:0 };
    let _savedPolyActive = !!(ally.poly && ally.poly.n && (ally.buffs.poly || 0) > 0);
    if (!_savedPolyActive) { ally.poly = null; ally.buffs.poly = 0; }
    ally._mercPolyAuto = _savedPolyActive;
    ally._mercPolyNoGoldWarned = false;
    ally.summon = null; ally.charmed = null; ally.partners = []; ally.allies = [];
    ally.alignmentValue = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(ally.alignmentValue) : Math.max(-32767, Math.min(32767, Math.round(Number(ally.alignmentValue) || 0)));   
    delete ally.summonsV2; delete ally._summonV2On; delete ally._summonV2Sk; delete ally._summonV2RecastCd; delete ally.relicDex;   
    let _save = player;
    
    
    if (_save) { ally.cardDex = _save.cardDex; ally.equipDex = _save.equipDex; ally.miscDex = _save.miscDex; }
    window.GiranPartyEffects?.attach(ally,_save);
    player = ally; let ok = true;
    _recomputingAlly = true;   
    try { recomputeStats(); } catch(e) { ok = false; }   
    _recomputingAlly = false;
    delete ally.cardDex; delete ally.equipDex; delete ally.miscDex; delete ally.relicDex;   
    player = _save; calcStats();   
    if (!ok) return null;
    _applyMercCubeRes(ally);   
    { let _rm = royalAllyMult(); if (_rm !== 1) { ally.mhp = Math.max(1, Math.floor((ally.mhp || 1) * _rm)); ally.mmp = Math.floor((ally.mmp || 0) * _rm); } }   
    ally._slot = slotN; ally._allyName = allyName(ally); ally._atkCd = 0; ally.curHp = ally.mhp;
    ally._mercChaModelV = 2;   
    ally._downed = false;   
    ally._reviveCd = 0;   
    ally.statuses = {};   
    ally.exp = 0;   
    ally._expGained = 0;   
    ally._alignmentDelta = 0;   
    ally._atkSkill = (ally.config && ally.config.selAtkSkill) || '';   
    ally._healSkill = '';   
    ally._convertSkill = (ally.config && ally.config.selConvertSkill) || '';   
    ally._healHpPct = 70;   
    ally.mp = ally.mmp;   
    { let _w = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null; ally._rapidfire = (_w && _w.isBow && _w.rapidfire) ? _w.rapidfire : 0; }   
    applyMercPrefs(ally);   
    return ally;
}

function alliesChangeAlignment(delta) {
    delta = Math.trunc(Number(delta) || 0);
    if (!delta || !player || !Array.isArray(player.allies)) return 0;
    let changed = 0;
    GiranPartyView.combatAllies().forEach(ally => {
        if (!ally || ally._downed) return;
        let before = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(ally.alignmentValue) : Math.max(-32767, Math.min(32767, Math.round(Number(ally.alignmentValue) || 0)));
        let after = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(before + delta) : Math.max(-32767, Math.min(32767, Math.round(before + delta)));
        let applied = after - before;
        if (!applied) return;
        ally.alignmentValue = after;
        ally._alignmentDelta = Math.trunc(Number(ally._alignmentDelta) || 0) + applied;
        changed++;
    });
    return changed;
}

function _allyQuestLootKey(ally) {
    return String(ally && ally._slot != null ? ally._slot : '?') + '@' + String((ally && (ally.enSeed || ally.name)) || '?');
}
function _allyQuestLootBucket(ally) {
    if (!ally || !player) return {};
    if (!player.mercTrialLoot || typeof player.mercTrialLoot !== 'object') player.mercTrialLoot = {};
    let key = _allyQuestLootKey(ally), bucket = player.mercTrialLoot[key];
    if (!bucket || typeof bucket !== 'object') bucket = player.mercTrialLoot[key] = {};
    
    let legacy = ally._questLoot;
    if (legacy && typeof legacy === 'object') Object.keys(legacy).forEach(id => {
        let count = Math.max(0, Math.floor(Number(legacy[id]) || 0)), before = Math.max(0, Math.floor(Number(bucket[id]) || 0));
        if (count > before) { bucket[id] = count; if (DB.items[id]) gainItem(id, count - before); }
    });
    if (legacy) delete ally._questLoot;
    return bucket;
}
function _allyQuestLootCount(ally, itemId) {
    let bucket = _allyQuestLootBucket(ally);
    return Math.max(0, Math.floor(Number(bucket[itemId]) || 0));
}
function _queueAllyQuestItem(itemId, cnt, predicate) {
    cnt = Math.max(1, Math.floor(Number(cnt) || 1));
    let eligible = [];
    GiranPartyView.combatAllies().forEach(ally => {
        if (!ally || ally._downed || !predicate(ally)) return;
        eligible.push(ally);
    });
    if (!eligible.length) return [];
    
    let item = DB.items[itemId];
    if (item && item.maxHold && eligible.length > 1) eligible = [eligible[0]];
    let gained = gainItem(itemId, cnt * eligible.length);
    let remaining = Math.max(0, Math.floor(Number(gained && gained.cnt) || 0));
    let names = [];
    eligible.forEach(ally => {
        let assigned = Math.min(cnt, remaining);
        if (assigned <= 0) return;
        let bucket = _allyQuestLootBucket(ally);
        bucket[itemId] = _allyQuestLootCount(ally, itemId) + assigned;
        names.push(ally._allyName || ally.name || ('\u5b58\u6a94 ' + ally._slot));
        remaining -= assigned;
    });
    return names;
}
function allyTrialItemActive(itemId) {
    if (typeof trialItemActiveFor !== 'function') return false;
    return GiranPartyView.combatAllies().some(ally => ally && !ally._downed && trialItemActiveFor(ally, itemId, _allyQuestLootCount(ally, itemId), true));
}
function allyQueueTrialQuestItem(itemId, cnt) {
    if (typeof trialItemActiveFor !== 'function') return [];
    return _queueAllyQuestItem(itemId, cnt, ally => trialItemActiveFor(ally, itemId, _allyQuestLootCount(ally, itemId), true));
}
function allyStageQuestItemActive(itemId) {
    if (typeof trialStageItemHeldActiveFor !== 'function') return false;
    return GiranPartyView.combatAllies().some(ally => ally && !ally._downed && trialStageItemHeldActiveFor(ally, itemId, _allyQuestLootCount(ally, itemId), true));
}
function allyQueueStageQuestItem(itemId, cnt) {
    if (typeof trialStageItemHeldActiveFor !== 'function') return [];
    return _queueAllyQuestItem(itemId, cnt, ally => trialStageItemHeldActiveFor(ally, itemId, _allyQuestLootCount(ally, itemId), true));
}


function allyUnbonusBonus(ally, t) {
    let w = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
    let v = 0;
    if (w && w.unBonus && t && (t.un || t.isWolf)) v += roll(1, 20);   
    else if (ally.buffs && ally.buffs.sk_holy_wpn > 0 && t && t.un) v += roll(1, 20);   
    if (w && w.giantBonus && t && t.race === '\u5de8\u4eba') v += roll(1, 20);   
    return v;
}

function allyQiguAttack(ally, t, wpn) {
    let d = ally.d || {};
    if (wpn.procInstakill && t.curHp > 0 && !t._dead) {   
        let _pk = wpn.procInstakill;
        let _thp = t.hp || 1;   
        if ((!_pk.maxLv || t.lv <= _pk.maxLv) && (!_pk.hpBelow || t.curHp <= Math.max(1, Math.floor((t.hp || 1) * _pk.hpBelow)))) { let _ri = mapState.mobs.findIndex(m => m && m.uid === t.uid); if (_ri !== -1 && tryInstakill(t, { p: _pk.p, tag: _pk.tag || null }, `\u3010\u5354\u529b·${ally._allyName}\u3011${wpn.n}`, _ri)) { if (_pk.healPct) (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(ally,Math.max(1, Math.floor(_thp * _pk.healPct)),wpn) : (ally.curHp = Math.min(ally.mhp || 1, (ally.curHp || 0) + Math.max(1, Math.floor(_thp * _pk.healPct)))))  ; return; } }   
    }
    let dice = (t.s === 'L') ? wpn.dmgL : wpn.dmgS;
    let ele = 'none';
    { let _qa = ally.eq.wpn && getAttrAffix(ally.eq.wpn.attr); if (_qa) ele = _qa.ele; }   
    let raw = magicBaseDamage(window.AFK_RELIC_WEAPON_BRIDGE?window.AFK_RELIC_WEAPON_BRIDGE.qiguRoll(ally,t,wpn,dice):roll(1,dice),d,d.extraDmg||0,true)   * (window.AFK_RELIC_WEAPON_BRIDGE?window.AFK_RELIC_WEAPON_BRIDGE.qiguCoef(ally,wpn,t,ele):weaponMagicDamageCoef(d,wpn,t,ele))  ;
    if (typeof window.__afkQiguFlat === 'function') raw = window.__afkQiguFlat(raw, ally, wpn, t, ele);    
    if(window.AFK_RELIC_WEAPON_BRIDGE)raw*=window.AFK_RELIC_WEAPON_BRIDGE.qiguCritMult(ally,t,wpn);
    let effMr =   (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
    let ignoreMr = ((typeof _afkM === 'function' ? _afkM(ally, 'i_qigu') : ally.mastery === 'i_qigu') && wpn.qigu);
    let dmg = Math.max(1,Math.floor(raw*(ignoreMr?1:mrMult(window.AFK_RELIC_WEAPON_BRIDGE?window.AFK_RELIC_WEAPON_BRIDGE.spellMr(ally,wpn,'@qigu',effMr):effMr))));  
    dmg = Math.max(1, Math.floor(dmg * wpnEnFinalMult(ally.eq.wpn)));
    dmg = Math.max(1, Math.floor(dmg * allyRlFuryMult(ally)));   
    dmg = Math.max(1, Math.floor(dmg * fragileMult(t) * illuLvMult(ally)));   
    dmg = Math.max(1, Math.floor(dmg * elementCounterMult(ele, t.e)));   
    dmg = Math.max(1, Math.floor(dmg * royalAllyMult()));   
    t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,dmg,{nativeRefund:'full',kind:'magic'}):dmg));     t.justHit = (ele !== 'none') ? ele : 'magic';
    if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
    mobWake(t);
    if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(t, dmg, 'magic', ally);   
    if (t.curHp > 0 && ally._setIron5 && typeof ironGuardTaunt === 'function' && ironGuardTaunt(t, ally)) logCombat(`<span class="font-bold" style="color:#93c5fd;text-shadow:0 0 6px #3b82f6;">\u3010\u5354\u529b·${ally._allyName}·\u9435\u885b 5/5\u3011</span>\u5632\u8af7 <span class="${getMobColor(t.lv)}">${t.n}</span>\uff01\uff083 \u79d2\uff09`, 'player-special');
    if (ally._setWhiteBird5 && t.curHp > 0 && !t._dead) { if (!t.st) t.st = newMobStatus(); t.st.fragile = 30; }   
    logCombat(`<span class="text-emerald-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u5947\u53e4\u7378\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${dmg} \u9ede\u9b54\u6cd5\u50b7\u5bb3\u3002`, 'magic');
    
    if (wpn.qiguProc) {
        let en = capWpnEn((ally.eq.wpn && ally.eq.wpn.en) || 0);
        if (t.curHp > 0 && Math.random() < (1 + en) / 100) {
            let pd = 0, lb = '';
            if (wpn.qiguProc === 'phantom') { pd = magicBaseDamage(79 + roll(1, 81), ally.d, 0, true) * weaponMagicDamageCoef(ally.d, wpn, t, 'none'); lb = '\u5e7b\u5f71\u885d\u64ca'; }
            else if (wpn.qiguProc === 'mindbreak') { let _m = (t.st && t.st.mrhalf > 0) ? t.mr/2 : t.mr; pd = Math.max(1, Math.floor(magicBaseDamage((ally.mmp||0) * 0.05, ally.d, 0, true) * weaponMagicDamageCoef(ally.d, wpn, t, 'none') * ((ally.mastery==='i_qigu' && wpn.qigu)?1:mrMult(_m)))); lb = '\u5fc3\u9748\u7834\u58de'; }
            if (pd > 0) { pd = Math.max(1, Math.floor(pd * fragileMult(t) * illuLvMult(ally) * enhanceWpnFinalMult(en, wpn))); pd = Math.max(1, Math.floor(pd * royalAllyMult()));     pd = (typeof window.__afkIlluWpnFix === 'function' && window.__afkIlluWpnFix()) ? _allyIllusionMagicDmg(ally, pd) : pd;     t.curHp -= (pd=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,pd,{nativeRefund:'terror',kind:'magic'}):pd)); if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, pd, 'magic'); t.justHit = 'magic'; mobWake(t); logCombat(`<span class="font-bold" style="color:#a78bfa;">\u3010\u5354\u529b·${lb}\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${pd} \u9ede\u50b7\u5bb3\uff01`, 'magic'); }
        }
    }
    let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (t.curHp <= 0) { if (ri !== -1) killMob(ri); } else renderMobs();
    allyWeaponProcs(ally, t, { hit: true, dmg: dmg });   
}
function allyAttackOnce(ally,_arrowDelay) {
    if(!window.GiranCombat)return giranAllyImpact(ally,_arrowDelay);
    return GiranCombat.strike(ally,getTarget(),()=>giranAllyImpact(ally,_arrowDelay),'\u666e\u901a\u653b\u64ca');
}
function giranAllyImpact(ally, _arrowDelay) {   
    if (!ally || !ally.d) return;
    if (bindSelfBlocked(ally)) return;   
    let t = getTarget(); if (!t || t.curHp <= 0) return;
    ally._faceTgtUid = t.uid;   
    delete ally._faceTgt;
    if (typeof _allySpriteTrigger === 'function') _allySpriteTrigger(ally, 'attack'); window.__dimMapNative?.(ally,'\u666e\u901a\u653b\u64ca',t,'basic');   
    if (typeof playArrowFx === 'function') playArrowFx(ally, t, _arrowDelay);   
    let d = ally.d;
    
    if (ally.cls === 'illusion') {
        let _qw = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
        if (_qw && !_qw.isBow && (_qw.qigu || ((typeof _afkM === 'function' ? _afkM(ally, 'i_magicsword') : ally.mastery === 'i_magicsword') && !isWandWeapon(_qw)))) { allyQiguAttack(ally, t, _qw); return; }   
    }
    if (ally.cls === 'mage') {
        let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
        let mrFactor = mrMult(effMr);
        let isCrit = Math.random()*100 < (d.magicCrit || 0);
        let _light = DB.skills['sk_lightarrow'] || { dmgDice:[1,10], dmgBase:8, ele:'none' };
        let spCoef = magicDamageCoef(d, magicAttrDefense(t, _light.ele || 'none'), _light.tier);
        let critMult = isCrit ? (1 + (d.magicCritDmg||0)/100) : 1;
        let base = magicBaseDamage(roll(_light.dmgDice[0], _light.dmgDice[1]), d, _light.dmgBase || 0, true) * spCoef * critMult;
        let dmg = Math.max(1, Math.floor(base * mrFactor));
        dmg = Math.max(1, Math.floor(dmg * fragileMult(t)));   
        dmg = Math.max(1, Math.floor(dmg * wpnEnFinalMult(ally.eq && ally.eq.wpn)));   
        dmg = Math.max(1, Math.floor(dmg * allyRlFuryMult(ally)));   
        dmg = Math.max(1, Math.floor(dmg * royalAllyMult()));   
        t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,dmg,{nativeRefund:'full',kind:'magic'}):dmg));     if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(ally, t, dmg); t.justHit = 'magic'; mobWake(t);
        if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(t, dmg, 'magic', ally);   
        if (t.curHp > 0 && ally._setIron5 && typeof ironGuardTaunt === 'function' && ironGuardTaunt(t, ally)) logCombat(`<span class="font-bold" style="color:#93c5fd;text-shadow:0 0 6px #3b82f6;">\u3010\u5354\u529b·${ally._allyName}·\u9435\u885b 5/5\u3011</span>\u5632\u8af7 <span class="${getMobColor(t.lv)}">${t.n}</span>\uff01\uff083 \u79d2\uff09`, 'player-special');
        logCombat(`<span class="text-emerald-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u9b54\u6cd5\u653b\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span>\uff0c\u9020\u6210 <span class="${isCrit?'text-yellow-500 font-bold':'text-emerald-200'}">${dmg}</span> \u9ede\u50b7\u5bb3\u3002`, 'magic');
        allyWeaponProcs(ally, t, { hit: true, dmg: dmg });   
        if (ally._setWhiteBird5 && t.curHp > 0 && !t._dead) { if (!t.st) t.st = newMobStatus(); t.st.fragile = 30; }   
    } else {
        let wpn = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
        let isLarge = t.s === 'L';
        let dice = wpn ? (isLarge ? wpn.dmgL : wpn.dmgS) : 2;
        let isRanged = !!(wpn && wpn.ranged);
        let _rWeaponFlags=window.AFK_RELIC_WEAPON_BRIDGE?window.AFK_RELIC_WEAPON_BRIDGE.allyFlags(ally,t,wpn):{};
        let hitB = (isRanged ? (d.rangedHit||0) : (d.meleeHit||0)) + (d.extraHit||0);
    if(window.LineageClassCombat)hitB+=window.LineageClassCombat.hitBonus(ally,t,false);
    if(window.LineageTalents)hitB+=window.LineageTalents.hitBonus(ally,isRanged?'ranged':'melee',false); if (window.AFK_RELIC_WEAPON_BRIDGE) hitB+=window.AFK_RELIC_WEAPON_BRIDGE.allyHitBonus(ally,wpn,_rWeaponFlags);  
        let dmgB = isRanged ? (d.rangedDmg||0) : (d.meleeDmg||0);
        
        
        if (ally.statuses) {
            if (ally.statuses.weaken > 0) { dmgB -= 5; hitB -= 2; }
            if (ally.statuses.disease > 0) hitB -= 4;
            if (ally.statuses.blind > 0) hitB -= 6;
        }
        if (wpn && wpn.hasteStrike && ally.buffs && ally.buffs.haste > 0) { hitB += 30; dmgB += 30; }   
        let critR = isRanged ? (d.rangedCrit||0) : (d.meleeCrit||0);
        let critD = isRanged ? (d.rangedCritDmg||0) : (d.meleeCritDmg||0);
        if (!isRanged && d.critDmgLowHp && (ally.curHp||0) < d.critDmgLowHp.hp) critD += (d.critDmgLowHp.add || 0);   
        let _evSure = !!ally._darkEvadeSure || !!_rWeaponFlags.forceHit || !!_rWeaponFlags.forceHeavy, _evCrit = !!ally._darkEvadeCrit || !!_rWeaponFlags.forceCritical;     
        if (_evSure || _evCrit) { ally._darkEvadeSure = false; ally._darkEvadeCrit = false; }
        
        if (!_evSure && t.er && roll(1, 100) <= t.er) {
            logCombat(`<span class="${getMobColor(t.lv)}">${t.n}</span> \u6210\u529f\u8ff4\u907f <span class="text-sky-300 font-bold">\u5354\u529b·${ally._allyName}</span> \u7684\u653b\u64ca\u3002`, 'evade');
            if (window.AFK_RELIC_WEAPON_BRIDGE) window.AFK_RELIC_WEAPON_BRIDGE.allyMiss(ally,t,wpn); allyWeaponProcs(ally, t, { hit: false, dmg: 0 });  
            if (wpn && Math.random() * 100 < (ally._forceComboRate != null ? ally._forceComboRate : comboTriggerChance(ally, wpn, ally.eq && ally.eq.wpn))) allyComboAttack(ally, t, true);
            
            return;
        }
        let hv = stretchHitValue((ally.lv||1) + hitB - t.lv + mobEffAC(t, ally));   
        hv = Math.max(hv, physicalHitSoftFloor(hitB, t));
        if (ally.buffs && ally.buffs.sk_warrior_outlaw > 0) hv = Math.max(hv, 10); hv = Math.min(hv, window.__afkHitHv || 20);     
        let _cwA = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;   
        let _isCrushA = !!(_cwA && _cwA.eff === 'crush');
        let r = roll(1,20); if (window.AFK_RELIC_WEAPON_BRIDGE) r=window.AFK_RELIC_WEAPON_BRIDGE.allyHitRoll(r,wpn,_rWeaponFlags);  
        let _grazeA = false, _crushA = false;
        let _normA = _evSure || (r === 20) || (r !== 1 && hv >= r) || (r === 1 && ally.buffs && ally.buffs.sk_elf_preciseshot > 0);
        if (_isCrushA && r !== 20 && r >= 19 - Math.round(((_cwA && _cwA.heavyRatePct) || 0) / 5) && (!ally.classicMode || (_cwA && _cwA.classicOk) || r !== 19)) { _crushA = true; _normA = true; }   
        if (!_normA) {   
            if (r === 19) _grazeA = true;
            else if (wpn && wpn.missGrazeRate && Math.random() * 100 < wpn.missGrazeRate) _grazeA = true;   
            else { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`<span class="text-sky-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u7684\u653b\u64ca\u672a\u547d\u4e2d\u3002`, 'miss'); if (window.AFK_RELIC_WEAPON_BRIDGE) window.AFK_RELIC_WEAPON_BRIDGE.allyMiss(ally,t,wpn); allyWeaponProcs(ally, t, { hit: false, dmg: 0 });   if (wpn && Math.random() * 100 < (ally._forceComboRate != null ? ally._forceComboRate : comboTriggerChance(ally, wpn, ally.eq && ally.eq.wpn))) allyComboAttack(ally, t, true); return; }   
        }
        let heavy = (r === 20) || _crushA || !!_rWeaponFlags.forceHeavy || !!(window.AFK_RELIC_WEAPON_BRIDGE && window.AFK_RELIC_WEAPON_BRIDGE.grazeHeavy(_grazeA,wpn));     
        if (!heavy && !_grazeA && (!ally.classicMode || (typeof window.__afkClassicDE === 'function' && window.__afkClassicDE())) && ally.eq && ally.eq.wpn && getWeaponTags(ally.eq.wpn.id).includes('\u92fc\u722a') && Math.random() < 0.05) heavy = true;   
        let isCrit = !_grazeA && (_evCrit || (Math.random()*100 < critR));   
        if (isCrit && wpn && wpn.critFuryHaste) ally._fangFuryTicks = critFuryDurationTicks(wpn.critFuryHaste.sec);   
        let critMult = isCrit ? (1 + critD/100) : 1; if (isCrit && t) ally._afkCrit = { t: t, at: state.ticks };  
        let wpnRoll = (heavy || (!isRanged && ally.buffs && ally.buffs.sk_elf_flamesoul > 0)) ? dice : roll(1, dice); if (window.AFK_RELIC_WEAPON_BRIDGE) wpnRoll=window.AFK_RELIC_WEAPON_BRIDGE.weaponRoll(wpnRoll,heavy,wpn);     
        let _hsT = mobHardSkin(t);   
        let _hsSub = (wpn && wpn.ignHardSkin) ? 0 : _hsT;   
        let dmg = Math.max(1, Math.floor((wpnRoll + dmgB) * critMult) + (d.extraDmg||0) - (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.allyFlatReduction(ally,t,wpn,(t.dr||0)+_hsSub) : (t.dr||0)+_hsSub)  );   
        { let _unb = allyUnbonusBonus(ally, t); if (_unb) dmg += _unb; }   
        if (t._trauma && t._trauma.until > state.ticks) dmg += (t._trauma.dmg || 5) * (t._trauma.s || 1);   
        if (ally._giltasFuryUntil > state.ticks && ally.eq && ally.eq.wpn && ally.eq.wpn.id === 'wpn_giltas_sword') dmg += (typeof pvpEvilBonus === 'function' ? pvpEvilBonus(10) : 0);   
        
        let kp = '';
        let _meleePassive = (ally.cls === 'knight') || allyHasMastery(ally, 'e_sword');   
        if (_meleePassive && !isRanged && !ally.classicMode) {   
            let lv = ally.lv || 1;
            let insightRate = Math.min(15, 5 + Math.floor(lv / 10));
            let slayRate = (ally.cls === 'knight' && lv >= 20) ? Math.min(5, 1 + Math.floor((lv - 20) / 20)) : 0;   
            let insight = Math.random() * 100 < insightRate;
            let slay = slayRate > 0 && (Math.random() * 100 < slayRate);
            if (insight && slay) { dmg *= 6; kp = '<span class="font-bold" style="color:#f0abfc;text-shadow:0 0 6px #d946ef;">\u3010\u5c60\u6bba\u3011</span>'; }
            else if (insight) { dmg *= 2; kp = '<span class="text-cyan-300 font-bold">\u3010\u770b\u7834\u3011</span>'; }
            else if (slay) { dmg *= 3; kp = '<span class="text-orange-400 font-bold">\u3010\u6bba\u622e\u3011</span>'; }
        }
        if (heavy && allyHasMastery(ally, 'k_cleave') && wpn && wpn.eff === 'cleave') dmg = Math.max(1, Math.floor(dmg * 1.2));   
        if (heavy && wpn && wpn.heavyMult) dmg = Math.max(1, Math.floor(dmg * wpn.heavyMult));   
        if (heavy && wpn && wpn.heavyBonusDmg) dmg += wpn.heavyBonusDmg;   
        if (ally.statuses && ally.statuses.broken > 0) dmg = Math.max(1, Math.floor(dmg * 0.8));   
        if (_grazeA) dmg = Math.max(1, Math.floor(dmg * (((wpn && wpn.grazeDmgPct) || 50) / 100)));   
        dmg = Math.max(1, Math.floor(dmg * fragileMult(t)));   
        dmg = _allyAtkBuffProcs(ally, dmg, isRanged);   
        dmg = Math.max(1, Math.floor(dmg * wpnEnFinalMult(ally.eq && ally.eq.wpn)));   
        {   
            let _ecmA = elementCounterMult(_rWeaponFlags.element || getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally), t.e);   _ecmA = wpnEleMult(_ecmA, ally, ally.eq ? ally.eq.wpn : null, t.e);  
            if (wpn && wpn.counterAllEle && t.e && t.e !== 'none') _ecmA = Math.max(_ecmA, 1.4);
            if (wpn && wpn.counterEles && t.e && wpn.counterEles.includes(t.e)) _ecmA = Math.max(_ecmA, 1.4);   
            if (window.AFK_RELIC_WEAPON_BRIDGE) _ecmA=window.AFK_RELIC_WEAPON_BRIDGE.counterElementMult(wpn,t,_ecmA); dmg = Math.max(1, Math.floor(dmg * _ecmA));  
        }
        dmg = Math.max(1, Math.floor(dmg * (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.deferPhysicalMark(ally,t,_rWeaponFlags.element||getWpnEle(ally.eq ? ally.eq.wpn : null,wpn,ally)) : consumeWetMult(t, wpnEleAs(getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally), 'wind', ally, ally.eq ? ally.eq.wpn : null)))  ));   
        if (t._fireVulnUntil > state.ticks && wpnEleIs(getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally), 'fire', ally, ally.eq ? ally.eq.wpn : null)) dmg = Math.max(1, Math.floor(dmg * 1.3));   
        if (d.eleWpnMult && wpnEleIs(getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally), d.eleWpnMult.ele, ally, ally.eq ? ally.eq.wpn : null)) dmg = Math.max(1, Math.floor(dmg * d.eleWpnMult.mult));   
        dmg = Math.max(1, Math.floor(dmg * allyRlFuryMult(ally)));   
        dmg = Math.max(1, Math.floor(dmg * royalAllyMult()));   
        let _dualX2A = false;   
        if (!_grazeA && (!ally.classicMode || (typeof window.__afkClassicDE === 'function' && window.__afkClassicDE())) && ally.eq && ally.eq.wpn && getWeaponTags(ally.eq.wpn.id).includes('\u96d9\u5200') && Math.random() < 0.05) { _dualX2A = true; dmg = Math.max(1, dmg * 2); }    
        if (!_grazeA && wpn && wpn.dblStrikeRate && Math.random() * 100 < wpn.dblStrikeRate) { _dualX2A = true; dmg = Math.max(1, dmg * 2); }   
        if (window.AFK_RELIC_WEAPON_BRIDGE) dmg=window.AFK_RELIC_WEAPON_BRIDGE.allyDoubleDamage(dmg,wpn,_dualX2A);
        if (wpn && wpn.hardSkinMult && _hsT > 0)   dmg = Math.max(1, Math.floor(dmg * wpn.hardSkinMult));   
        if (wpn && wpn.softMult && _hsT <= 0) dmg = Math.max(1, Math.floor(dmg * wpn.softMult));   
        { let _fhmA = wpn && (_allyInTriple ? (!_allyTripleFhmUsed ? wpn.fullHpMultTriple : null) : wpn.fullHpMult); if (_fhmA && t.curHp === t.hp) { dmg = Math.max(1, Math.floor(dmg * _fhmA)); if (_allyInTriple) _allyTripleFhmUsed = true; } }   
        if (wpn && wpn.silencedBonusDmg && t.st && t.st.magicseal > 0) dmg += wpn.silencedBonusDmg;   
        if (wpn && wpn.poisonedBonusDmg && (window.AFK_RELIC_WEAPON_BRIDGE?window.AFK_RELIC_WEAPON_BRIDGE.hasStatus(t,'poison'):t.st&&t.st.poison>0)  ) dmg += wpn.poisonedBonusDmg;   
        if (wpn && wpn.slowedBonusDmg && t.st && t.st.slow > 0) dmg += wpn.slowedBonusDmg;   
        if (wpn && wpn.raceBonus && t.race === wpn.raceBonus.race) dmg = Math.max(1, Math.floor(dmg * (wpn.raceBonus.mult || 1)));   
        if (wpn && wpn.raceFlat && t.race === wpn.raceFlat.race) dmg = dmg + (wpn.raceFlat.add || 0);   
        if (wpn && wpn.eleBonusDmg && t.e === wpn.eleBonusDmg.ele) dmg += (wpn.eleBonusDmg.add || 0);   
        if (wpn && wpn.immParalyzeBonusDmg && (t.boss || t.immParalyze || t.immStun)) dmg += wpn.immParalyzeBonusDmg;   
        if (wpn && wpn.slowScaleDmg) dmg += Math.max(0, Math.floor((((ally.d && ally.d.aspd) || 0) - 0.10) / 0.05));   
        if (wpn && wpn.pierceMainMult) dmg = Math.max(1, Math.floor(dmg * wpn.pierceMainMult));   
        if (wpn && wpn.selfBreakProc && Math.random() < 0.03) { dmg = Math.max(1, Math.floor(dmg * 1.5)); if (!ally.statuses) ally.statuses = {}; ally.statuses.broken = (wpn.selfBreakProc.dur || 5) * 10; }   
        if (ally.d && ally.d.instakillFull && t.curHp === t.hp) { let _rif = mapState.mobs.findIndex(m => m && m.uid === t.uid); if (_rif !== -1 && tryInstakill(t, { p: ally.d.instakillFull, tag: null }, `\u3010\u5354\u529b·${ally._allyName}\u3011\u96b1\u853d\u7684\u6b7b\u4ea1\u8349\u8449`, _rif)) return; }   
        markBossPhysicalHit(t);
        if (window.__afkRelicDmg) dmg = window.__afkRelicDmg(ally, t, dmg, wpn, {crit:isCrit,heavy:heavy,graze:_grazeA,ranged:isRanged,doubleBlade:_dualX2A,relicFlags:  window.AFK_RELIC_WEAPON_BRIDGE?window.AFK_RELIC_WEAPON_BRIDGE.allyResultFlags(ally,t,wpn):{}});      
        t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,dmg,{nativeRefund:'full',kind:window.AFK_CARD_COMBAT.physicalKind(ally)}):dmg));     t.justHit = getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally); if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(ally, t, dmg); mobWake(t);
        if (window.AFK_RELIC_WEAPON_BRIDGE && window.AFK_RELIC_WEAPON_BRIDGE.boneBurst(t,{crit:isCrit,heavy:heavy},wpn,ally)) {} else if (wpn && wpn.bonespike && (t._bonespike || 0) > 0 && t.curHp > 0) {   let _bs = t._bonespike * 20; t._bonespike = 0; t.curHp -= (_bs=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,_bs,{nativeRefund:null,kind:'true'}):_bs)); t._spellHurt = true; mobWake(t); logCombat(`<span class="font-bold" style="color:#e5e7eb;text-shadow:0 0 6px #6b7280;">\u3010\u5354\u529b·${ally._allyName}·\u9aa8\u523a\u7206\u88c2\u3011</span>\u5f15\u7206\u76ee\u6a19\u8eab\u4e0a\u7684\u9aa8\u523a\uff0c\u984d\u5916\u9020\u6210 ${_bs} \u9ede\u56fa\u5b9a\u50b7\u5bb3\u3002`, 'player-special'); }   
        if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(t, dmg, isRanged ? 'ranged' : 'melee', ally);   
        
        
        
        if (ally._downed) { let _dri = mapState.mobs.findIndex(m => m && m.uid === t.uid); if (t.curHp <= 0) { if (_dri !== -1) killMob(_dri); } else renderMobs(); return; }
        if (window.__afkRelicHit) window.__afkRelicHit(ally,t,dmg,wpn);
        if (t.curHp > 0 && wpn && wpn.hitEchoMagic   && Math.random() * 100 < (wpn.hitEchoMagic.rate || 0)) { t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,dmg,{nativeRefund:'terror',kind:'magic'}):dmg)); if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, dmg, 'magic'); t.justHit = wpn.hitEchoMagic.ele || 'magic'; t._spellHurt = true; mobWake(t); logCombat(`<span class="font-bold" style="color:#fb923c;text-shadow:0 0 6px #dc2626;">\u3010\u5354\u529b·${ally._allyName}·\u7206\u7834\u3011</span>\u70c8\u7130\u7206\u958b\uff0c\u984d\u5916\u9020\u6210 ${dmg} \u9ede\u706b\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\u3002`, 'player-special'); }   
        if (t.curHp > 0) consumeStrawCurse(t);   
        if (wpn && wpn.strawCurse && t.curHp > 0 && Math.random() * 100 < wpn.strawCurse.rate) { if (!t.st) t.st = newMobStatus(); t.st.strawCurse = Math.max(t.st.strawCurse || 0, wpn.strawCurse.stacks || 3); }   
        if (wpn && wpn.onHitEleVuln === 'fire' && t.curHp > 0) t._fireVulnUntil = state.ticks + 30;   
        if (!(window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.enabled()) && wpn && wpn.onHitWet && t.curHp > 0)   t._wetUntil = state.ticks + 100;   
        if (wpn && wpn.procBurn && t.curHp > 0 && (wpn.procBurn.magicHit ? allyAbnormalMagicHit(ally, t) : (!wpn.procBurn.rate || Math.random() * 100 < wpn.procBurn.rate))) t._burnDot = { left: (wpn.procBurn.dur || 6) * 10, dmg: wpn.procBurn.dmg || 10, tick: (wpn.procBurn.tick || 1) * 10, src: _dpsAllySrc(ally) };   
        if (wpn && wpn.procPoisonPct && t.curHp > 0 && dmg > 0 && (window.__afkDebuffAllOff || typeof allyAbnormalMagicHit !== 'function' || allyAbnormalMagicHit(ally, t))) {   if (!t.st) t.st = newMobStatus(); let _ppd = Math.max(1, Math.floor(dmg * (wpn.procPoisonPct.pct || 50) / 100)); t.st.poison = (wpn.procPoisonPct.dur || 6) * 10; t.st.poisonTick = 10; t.st.poisonStacks = 1; t.st.poisonUnit = _ppd; t.st.poisonDmg = _ppd; t.st.poisonSrc = _dpsAllySrc(ally); }   
        if (wpn && wpn.windbladeProc && t.curHp > 0 && Math.random() * 100 < wpn.windbladeProc) { t.bleeds = t.bleeds || []; t._bleedCap = Math.max(t._bleedCap || 0, 5); while (t.bleeds.length >= t._bleedCap) t.bleeds.shift(); t.bleeds.push({ dmg: 10, ticksLeft: 60 }); t._bleedSrc = _dpsAllySrc(ally); }   
        if (wpn && wpn.hardskinFireProc && t.curHp > 0 && _hsT > 0) { let _hf = Math.max(1, Math.floor(Math.max(1, t.curHp * 0.01) * elementCounterMult('fire', t.e))); if (t.boss) _hf = Math.min(_hf, Math.max(1, Math.floor(Number(dmg) || 0)));     t.curHp -= (_hf=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,_hf,{nativeRefund:'terror',kind:'magic'}):_hf)); if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, _hf, 'magic'); t.justHit = 'fire'; t._spellHurt = true; }   
        if (wpn && wpn.hpOnHit && dmg > 0 && !ally._downed) (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(ally,wpn.hpOnHit,wpn) : (ally.curHp = Math.min(ally.mhp || 1, (ally.curHp || 0) + wpn.hpOnHit)))  ;   
        if (wpn && wpn.hasteStrike && !(window.AFK_RELIC_WEAPON_BRIDGE && window.AFK_RELIC_WEAPON_BRIDGE.keepHaste(wpn)) && ally.buffs && ally.buffs.haste > 0) { ally.buffs.haste = 0;   try { _allyLevelRecompute(ally); } catch (e) {} }   
        if (ally._setDragonblood2 && dmg > 0) ally.curHp = Math.min(ally.mhp || 1, (ally.curHp || 0) + Math.max(1, Math.floor(dmg * ((ally.curHp < (ally.mhp || 1) * 0.5) ? 0.05 : 0.01))));   
        
        if (ally.cls === 'dark' && ally.skills && ally.skills.includes('sk_dark_poison') && t.curHp > 0 && Math.random() < (allyHasMastery(ally, 'd_poison') ? 1 : 0.5) && (window.__afkDebuffAllOff || typeof allyAbnormalMagicHit !== 'function' || allyAbnormalMagicHit(ally, t))) {  
            if (!t.st) t.st = newMobStatus();
            let _pPct = allyHasMastery(ally, 'd_poison') ? 2.0 : 0.6;   
            let _pUnit = Math.max(1, Math.floor(dmg * _pPct * ((wpn && wpn.poisonMult) || 1)));   
            
            if ((t.st.poison || 0) <= 0 || _pUnit > (t.st.poisonUnit || 0)) {
                t.st.poison = 50; t.st.poisonTick = 10;                      
                t.st.poisonStacks = 1;
                t.st.poisonUnit = _pUnit;
                t.st.poisonDmg = _pUnit;
                t.st.poisonSrc = _dpsAllySrc(ally);   
            }
        }
        let mark = (heavy && isCrit) ? '\u6703\u5fc3\u4e00\u64ca' : (isCrit ? '\u7206\u64ca' : (heavy ? '\u91cd\u64ca' : (_grazeA ? '\u64e6\u50b7' : '')));
        if (_dualX2A) mark += (mark ? '·' : '') + '\u96d9\u5203×2';   
        logCombat(`${kp}<span class="text-sky-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u653b\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3${mark?'\uff08'+mark+'!\uff09':''}\u3002`, 'player');
        
        if (t.curHp > 0) wearHardSkin(t, ally.eq && ally.eq.wpn ? ally.eq.wpn.id : null, heavy, false, true, ally.classicMode);
        allyOnHitEffects(ally, t, { dmg: dmg, heavy: heavy, hardSkin: _hsT });        
        if (wpn && wpn.vampPct && dmg > 0) (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(ally,Math.floor(dmg * wpn.vampPct),wpn) : (ally.curHp = Math.min(ally.mhp || 1, (ally.curHp || 0) + Math.floor(dmg * wpn.vampPct))))  ;   
        if (wpn && wpn.procHealFlat && dmg > 0 && Math.random() * 100 < wpn.procHealFlat.rate) { (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(ally,wpn.procHealFlat.hp,wpn) : (ally.curHp = Math.min(ally.mhp || 1, (ally.curHp || 0) + wpn.procHealFlat.hp)))  ; logCombat(`<span class="text-emerald-300 font-bold">\u3010\u5354\u529b·${ally._allyName}·${wpn.n}\u3011</span>\u6062\u5fa9\u4e86 ${wpn.procHealFlat.hp} \u9ede HP\u3002`, 'heal', 'mercenary'); }   
        if (t.curHp > 0 && !isRanged && wpn && (wpn.weakExpose || allyHasMastery(ally, 'k_weakness'))) {   
            let _always = allyHasMastery(ally, 'k_chainblade') || allyHasMastery(ally, 'k_weakness');
            if (_always || Math.random() < 0.12) { let _max = allyHasMastery(ally, 'k_chainblade') ? 5 : 3; t.weakExpose = Math.min(_max, (t.weakExpose || 0) + 1); }
        }
        if (t.curHp > 0 && ally._setIron5 && typeof ironGuardTaunt === 'function' && ironGuardTaunt(t, ally)) logCombat(`<span class="font-bold" style="color:#93c5fd;text-shadow:0 0 6px #3b82f6;">\u3010\u5354\u529b·${ally._allyName}·\u9435\u885b 5/5\u3011</span>\u5632\u8af7 <span class="${getMobColor(t.lv)}">${t.n}</span>\uff01\uff083 \u79d2\uff09`, 'player-special');
        allyWeaponProcs(ally, t, { hit: true, dmg: dmg });            
        if (wpn && Math.random() * 100 < (ally._forceComboRate != null ? ally._forceComboRate : comboTriggerChance(ally, wpn, ally.eq && ally.eq.wpn))) allyComboAttack(ally, t, true);     
        if (isCrit && allyHasMastery(ally, 'd_crit')) allyComboAttack(ally, t);   
        
        
        if (t.curHp > 0 && wpn && wpn.onHitEleDmg && (!wpn.onHitEleDmg.rate || Math.random() * 100 < wpn.onHitEleDmg.rate)) { let _oh = wpn.onHitEleDmg; if(!(window.AFK_RELIC_WEAPON_BRIDGE&&window.AFK_RELIC_WEAPON_BRIDGE.elementalDamage(ally,t,_oh.dmg,_oh.ele,wpn)))t.curHp -= (window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,_oh.dmg,{nativeRefund:null,kind:'magic'}):_oh.dmg);   t.justHit = _oh.ele; mobWake(t); logCombat(`<span class="font-bold" style="color:${RELIC_ELE_COLOR[_oh.ele] || '#e2e8f0'};">\u3010\u5354\u529b·${ally._allyName}\u3011\u9644\u52a0 ${_oh.dmg} \u9ede${RELIC_ELE_LABEL[_oh.ele] || ''}\u5c6c\u6027\u50b7\u5bb3\u3002</span>`, 'player'); }   
        if (t.curHp > 0 && wpn && wpn.frozenBonusDmg && t.st && t.st.freeze > 0) { t.curHp -= (window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,wpn.frozenBonusDmg,{nativeRefund:null,kind:'true'}):wpn.frozenBonusDmg); t.justHit = 'water'; mobWake(t); logCombat(`<span class="font-bold text-sky-300">\u3010\u5354\u529b·${ally._allyName}·${wpn.n}\u3011</span>\u5c0d\u51b0\u51cd\u76ee\u6a19\u8ffd\u52a0 ${wpn.frozenBonusDmg} \u9ede\u50b7\u5bb3\u3002`, 'player'); }   
        if (t.curHp > 0) { let _whb = _relicWeakHitBonus(ally); if (_whb > 0) { let _we = getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally); if (_we && _we !== 'none' && wpnEleMult(elementCounterMult(_we, t.e), ally, ally.eq ? ally.eq.wpn : null, t.e) > 1) { t.curHp -= (_whb=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,_whb,{nativeRefund:null,kind:'true'}):_whb)); t.justHit = _we; mobWake(t); logCombat(`<span class="font-bold text-amber-300">\u3010\u5354\u529b·${ally._allyName}·\u5f31\u9ede\u6d1e\u5bdf\u3011</span>\u984d\u5916\u9020\u6210 ${_whb} \u9ede\u50b7\u5bb3\u3002`, 'player'); } } }
        
        if (t.curHp > 0 && isRanged && ally.eq && ally.eq.arrow) { let _aad = DB.items[ally.eq.arrow.id]; if (_aad && _aad.onHitEleDmg && (!_aad.onHitEleDmg.rate || Math.random() * 100 < _aad.onHitEleDmg.rate)) { let _ah = _aad.onHitEleDmg; t.curHp -= (window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,_ah.dmg,{nativeRefund:null,kind:'magic'}):_ah.dmg); t.justHit = _ah.ele; mobWake(t); logCombat(`<span class="font-bold" style="color:${RELIC_ELE_COLOR[_ah.ele] || '#e2e8f0'};">\u3010\u5354\u529b·${ally._allyName}·${_aad.n}\u3011</span>\u706b\u85e5\u70b8\u88c2\uff0c\u8ffd\u52a0 ${_ah.dmg} \u9ede${RELIC_ELE_LABEL[_ah.ele] || ''}\u5c6c\u6027\u50b7\u5bb3\u3002`, 'player'); } }
        
        if (t.curHp > 0 && wpn && wpn.traumaProc && Math.random() * 100 < wpn.traumaProc.pct) {
            let _tp = wpn.traumaProc, _tc = (t._trauma && t._trauma.until > state.ticks) ? t._trauma.s : 0;
            t._trauma = { s: Math.min(_tp.maxStacks || 2, _tc + 1), dmg: _tp.dmg || 5, until: state.ticks + (_tp.dur || 6) * 10 };
            logCombat(`<span class="font-bold" style="color:#f87171;">\u3010\u5354\u529b·${ally._allyName}·${wpn.n}\u3011</span><span class="${getMobColor(t.lv)}">${t.n}</span> \u9677\u5165\u5275\u50b7\uff01\uff08${t._trauma.s} \u5c64\uff09`, 'player');
        }
        
        if (t.curHp > 0 && wpn && wpn.crushInstakill && heavy && (t.lv || 0) < (ally.lv || 1) && !t.boss && !t.trollPlayer && (ally._scytheIkAt || 0) <= state.ticks) {
            let _ci = wpn.crushInstakill, _ri3 = mapState.mobs.findIndex(m => m && m.uid === t.uid);
            if (_ri3 !== -1 && tryInstakill(t, { p: 1, tag: null }, `\u3010\u5354\u529b·${ally._allyName}\u3011${wpn.n}`, _ri3)) {
                ally._scytheIkAt = state.ticks + (_ci.cdSec || 3) * 10;
                if (_ci.healHp) (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(ally,_ci.healHp,wpn) : (ally.curHp = Math.min(ally.mhp || 1, (ally.curHp || 0) + _ci.healHp)))  ;
            }
        }
    }
    let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (t.curHp <= 0) { if (ri !== -1) killMob(ri); } else renderMobs();
    
    if (ally.cls === 'royal' && !_allyRoyalFreeCast && allyHasMastery(ally, 'k_royal_magic') && Math.random() < 0.1) allyRoyalFreeCast(ally);
    return;
}

function allyComboAttack(ally, t, fullDmg) {
    if (!t || t.curHp <= 0 || t._dead) return;
    
    
    let wi = (ally.eq && ally.eq.wpn) || null, wo = wi ? DB.items[wi.id] : null;
    let r = allyStrikeRoll(ally, t, { forceCrit: !!(fullDmg && wo && wo.comboForceCrit) });   
    if (!r.hit) { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`<span class="font-bold" style="color:#c4b5fd;">\u3010\u5354\u529b·${ally._allyName}·\u96d9\u64ca\u3011</span>\u8ffd\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span> \u672a\u547d\u4e2d\u3002`, 'miss'); return; }
    if (r.crit && wo && wo.critFuryHaste) ally._fangFuryTicks = critFuryDurationTicks(wo.critFuryHaste.sec);   
    let dmg = Math.max(1, Math.floor(r.dmg * (fullDmg ? (ally._setShadow5 ? 2.0 : 1.0) : (ally._setShadow5 ? 1.0 : 0.5))));   
    dmg = Math.max(1, Math.floor(dmg * wpnEleMult(elementCounterMult(getWpnEle(wi, wo, ally), t.e), ally, wi, t.e)));   
    if (t.curHp > 0) wearHardSkin(t, wi ? wi.id : null, r.heavy, false, true, ally.classicMode);
    logCombat(`<span class="font-bold" style="color:#c4b5fd;text-shadow:0 0 6px #8b5cf6;">\u3010\u5354\u529b·${ally._allyName}·\u96d9\u64ca\u3011</span>\u8ffd\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3\u3002`, 'player');
    _allyDamageMob(ally, t, dmg, getWpnEle(wi, wo, ally), 'melee');
}

function allyWarriorDualWieldWpnOk(ally, id) {
    if (!id) return false;
    let tags = getWeaponTags(id);
    if (tags.includes('\u55ae\u624b\u920d\u5668')) return true;
    return !!(ally && ally.cls === 'warrior' && allyHasMastery(ally, 'k_giantaxe') && tags.includes('\u96d9\u624b\u920d\u5668'));
}
function allyDualWieldOffhandOk(ally) {
    return !!(ally && ally.cls === 'warrior' && ally.skills && ally.skills.includes('sk_warrior_dualaxe')
        && ally.eq && ally.eq.wpn && allyWarriorDualWieldWpnOk(ally, ally.eq.wpn.id));
}



function allyOffhandInstakillProc(ally, inst, def, t) {
    if (!def || !t || t.curHp <= 0 || t._dead) return false;
    if (def.procInstakill) {
        let _pk = def.procInstakill, _thp = t.hp || 1;
        if ((!_pk.maxLv || t.lv <= _pk.maxLv) && (!_pk.hpBelow || t.curHp <= Math.max(1, Math.floor((t.hp || 1) * _pk.hpBelow)))) {
            let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid);
            if (ri !== -1 && tryInstakill(t, { p: _pk.p, tag: _pk.tag || null }, `\u3010\u5354\u529b·${ally._allyName}\u3011${def.n}`, ri)) {
                if (_pk.healPct) (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(ally,Math.max(1, Math.floor(_thp * _pk.healPct)),def) : (ally.curHp = Math.min(ally.mhp || 1, (ally.curHp || 0) + Math.max(1, Math.floor(_thp * _pk.healPct)))))  ;
                return true;
            }
        }
    }
    if (def.stoneInstakill && t.st && t.st.stone > 0) {
        let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid);
        if (ri !== -1 && tryInstakill(t, { p: 1, tag: null }, `\u3010\u5354\u529b·${ally._allyName}\u3011${def.n}`, ri)) return true;
    }
    return false;
}
function allyOffhandDmgMods(ally, def, t, dmg) {
    if (!def) return dmg;
    if (def.selfBreakProc && Math.random() < 0.03) { dmg = Math.max(1, Math.floor(dmg * 1.5)); if (!ally.statuses) ally.statuses = {}; ally.statuses.broken = (def.selfBreakProc.dur || 5) * 10; }   
    if (def.eleBonusDmg && t.e === def.eleBonusDmg.ele) dmg += (def.eleBonusDmg.add || 0);   
    return dmg;
}
function allyOffhandAfterHit(ally, inst, def, t, dmg) {
    if (!def) return;
    if (def.procHealFlat && dmg > 0 && Math.random() * 100 < def.procHealFlat.rate) { (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(ally,def.procHealFlat.hp,def) : (ally.curHp = Math.min(ally.mhp || 1, (ally.curHp || 0) + def.procHealFlat.hp)))  ; logCombat(`<span class="text-emerald-300 font-bold">\u3010\u5354\u529b·${ally._allyName}·${def.n}\u3011</span>\u6062\u5fa9\u4e86 ${def.procHealFlat.hp} \u9ede HP\u3002`, 'heal', 'mercenary'); }   
    if (def.procBurn && t.curHp > 0 && (def.procBurn.magicHit ? allyAbnormalMagicHit(ally, t) : (!def.procBurn.rate || Math.random() * 100 < def.procBurn.rate))) t._burnDot = { left: (def.procBurn.dur || 6) * 10, dmg: def.procBurn.dmg || 10, tick: (def.procBurn.tick || 1) * 10, src: _dpsAllySrc(ally) };   
    if (t.curHp > 0 && def.onHitEleDmg && (!def.onHitEleDmg.rate || Math.random() * 100 < def.onHitEleDmg.rate)) { let _oh = def.onHitEleDmg; if(!(window.AFK_RELIC_WEAPON_BRIDGE&&window.AFK_RELIC_WEAPON_BRIDGE.elementalDamage(ally,t,_oh.dmg,_oh.ele,def)))t.curHp -= (window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,_oh.dmg,{kind:'magic'}):_oh.dmg);     t.justHit = _oh.ele; mobWake(t); logCombat(`<span class="font-bold" style="color:${RELIC_ELE_COLOR[_oh.ele] || '#e2e8f0'};">\u3010\u5354\u529b·${ally._allyName}\u3011\u9644\u52a0 ${_oh.dmg} \u9ede${RELIC_ELE_LABEL[_oh.ele] || ''}\u5c6c\u6027\u50b7\u5bb3\u3002</span>`, 'player'); }   
}
function allyDualWieldOffhandAttack(ally, t) {
    if (!t || t.curHp <= 0 || t._dead) return;
    if (!allyDualWieldOffhandOk(ally) || !ally.eq.offwpn || !allyWarriorDualWieldWpnOk(ally, ally.eq.offwpn.id)) return;
    let owpn = DB.items[ally.eq.offwpn.id];
    let r = allyStrikeRoll(ally, t, { wpnInst: ally.eq.offwpn });   
    if (!r.hit) { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`<span class="font-bold" style="color:#fbbf24;">\u3010\u5354\u529b·${ally._allyName}·\u8fc5\u731b\u96d9\u65a7\u3011</span>\u526f\u624b\u8ffd\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span> \u672a\u547d\u4e2d\u3002`, 'miss'); return; }
    if (allyOffhandInstakillProc(ally, ally.eq.offwpn, owpn, t)) return;   
    let dmg = r.dmg;
    if (ally.skills.includes('sk_warrior_berserk') && Math.random() < 0.05) dmg = Math.max(1, dmg * 2);   
    dmg = Math.max(1, Math.floor(dmg * wpnEleMult(elementCounterMult(getWpnEle(ally.eq.offwpn, owpn, ally), t.e), ally, ally.eq.offwpn, t.e)));   
    dmg = allyOffhandDmgMods(ally, owpn, t, dmg);   
    dmg = Math.max(1, dmg);
    if (t.curHp > 0) wearHardSkin(t, ally.eq.offwpn.id, r.heavy, false, true, ally.classicMode);
    let mark = (r.heavy && r.crit) ? '\u6703\u5fc3\u4e00\u64ca' : (r.crit ? '\u7206\u64ca' : (r.heavy ? '\u91cd\u64ca' : ''));
    logCombat(`<span class="font-bold" style="color:#fbbf24;text-shadow:0 0 6px #d97706;">\u3010\u5354\u529b·${ally._allyName}·\u8fc5\u731b\u96d9\u65a7\u3011</span>\u526f\u624b ${owpn.n} \u8ffd\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3${mark?'\uff08'+mark+'!\uff09':''}\u3002`, 'player');
    _allyDamageMob(ally, t, dmg, getWpnEle(ally.eq.offwpn, owpn, ally), 'melee');
    
    allyOffhandAfterHit(ally, ally.eq.offwpn, owpn, t, dmg);
    allyWeaponProcs(ally, t, { hit: true, dmg: dmg }, ally.eq.offwpn);
}

function allyCastMagic(ally, sk) {
    if (!GiranPartyView.canFight(ally)) return false;
    if(window.GiranCombat && !GiranCombat.permits(ally,getTarget(),'magic'))return;
    
    if (sk === DB.skills.sk_fireball && ally && ally.eq && ally.eq.armor && DB.items[ally.eq.armor.id] && DB.items[ally.eq.armor.id].fireballBurst) sk = DB.skills.sk_fireball_burst;
    if (typeof _allySpriteTrigger === 'function') _allySpriteTrigger(ally, 'skill', sk && sk.n);   
    
    if (sk && sk.type === 'atk' && ally && ally.eq && ally.eq.wpn) {
        let _sbw = DB.items[ally.eq.wpn.id];
        if (_sbw && _sbw.spellbladeBuff) {
            let _sbEle = spellbladeSkillElement(sk.ele) || null;
            let _sbwWas = (ally._spellbladeUntil || 0) > state.ticks && ally._spellbladeTier === (sk.tier || 1) && ally._spellbladeEle === _sbEle;
            ally._spellbladeUntil = state.ticks + spellbladeDurationTicks(); ally._spellbladeTier = sk.tier || 1; ally._spellbladeEle = _sbEle;
            if (!_sbwWas && typeof _allyLevelRecompute === 'function') _allyLevelRecompute(ally);
        }
    }
    let d = ally.d || {};
    let targets = (sk.target === 'all') ? (window.giranArea||((w,l)=>l))(ally, mapState.mobs.filter(m => m && m.curHp > 0), 'magic') : [getTarget()].filter(m => m && m.curHp > 0);
    if (!targets.length) return;
    let mageMult = 1.0;
    let texts = [], _burstDmg = 0;   
    targets.forEach(t => {
        let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
        let mrFactor = mrMult(effMr);
        let isCrit = Math.random()*100 < (d.magicCrit||0); let _afkSR = (typeof window.__afkSpellRoll === 'function') ? window.__afkSpellRoll(ally, t, sk, targets, true) : null; if (_afkSR && _afkSR.noCrit) isCrit = false;    
        let critMult = isCrit ? (1 + ((d.magicCritDmg||0) + ((_afkSR && _afkSR.critAdd) || 0))/100) : 1;
        let dmgArray = sk.multiDmg || (sk.dmgDice ? [[sk.dmgDice[0], sk.dmgDice[1]]] : []);
        let totalDmg = 0;
        dmgArray.forEach((dc, idx) => {
            let baseMagic = roll(dc[0], dc[1]);
            let isLastHit = idx === dmgArray.length - 1;
            let spCoef = magicDamageCoef(d, magicAttrDefense(t, sk.ele || 'none'), sk.tier);
            let core = magicBaseDamage(baseMagic, d, isLastHit ? (sk.dmgBase || 0) : 0, isLastHit) * spCoef * critMult;
            let dd = Math.max(1, Math.floor(core * mrFactor));
            dd = Math.floor(dd * mageMult);
            dd = Math.max(1, Math.floor(dd * allyRlFuryMult(ally)));   
            
            dd = Math.max(1, Math.floor(dd * fragileMult(t) * illuLvMult(ally)));   
            dd = Math.max(1, Math.floor(dd * wpnEnFinalMult(ally.eq && ally.eq.wpn)));   
            dd = Math.max(1, Math.floor(dd * elementCounterMult(sk.ele, t.e)));   
            if (idx === 0) dd = Math.max(1, Math.floor(dd * consumeWetMult(t, sk.ele)));   
            totalDmg += dd;
        });
        totalDmg = Math.max(1, Math.floor(totalDmg * royalAllyMult())); if (_afkSR && _afkSR.mult !== 1) totalDmg = Math.max(1, Math.floor(totalDmg * _afkSR.mult));       
        { let _sidA = sk._sidCache || (sk._sidCache = Object.keys(DB.skills).find(k => DB.skills[k] === sk) || '');   
          totalDmg = Math.max(1, Math.floor(totalDmg * equipSkillDmgMult(sk, _sidA, ally))); }   
        
        if (sk.hpCost && ally._setDragonblood5) totalDmg = Math.max(1, Math.floor(totalDmg * 1.2));   
        t.curHp -= (totalDmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,totalDmg,{nativeRefund:'full',kind:'magic'}):totalDmg));    
        if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(ally, t, totalDmg);
        _burstDmg += totalDmg;   
        t.justHit = (sk.ele && sk.ele !== 'none') ? sk.ele : 'magic';
        t._spellHurt = true;   
        if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
        mobWake(t);
        if (typeof playSpellFx === 'function') { try { if(!window.__dimMapSpellFx?.(ally,sk.n,t))playSpellFx(sk.n, t, ally); } catch (e) {} }   
        if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(t, totalDmg, 'magic', ally);   
        if (sk.lifesteal && totalDmg > 0) { let h = Math.min(totalDmg, (ally.mhp || 0) - (ally.curHp || 0)); if (h > 0) { ally.curHp = Math.min(ally.mhp || 1, (ally.curHp || 0) + h); logCombat(`<span class="text-emerald-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u5438\u53d6\u4e86 ${h} \u9ede\u751f\u547d\u3002`, 'heal', 'mercenary'); } }   
        
        texts.push(`<span class="${getMobColor(t.lv)}">${t.n}</span> ${totalDmg}${isCrit?'(\u7206)':''}`);
    });
    
    
    if (sk.status || sk.freeze) {
        let _svS = player; player = ally;
        try {
            targets.forEach(t => {
                if (!t || t.curHp <= 0) return;
                if (sk.status) applyMobStatus(t, sk.status, sk.n, magicDamageCoef(d, magicAttrDefense(t, sk.ele || 'none'), sk.tier));
                if (sk.freeze) applyMobStatus(t, { kind: 'freeze', pbase: sk.freeze, dur: 6 }, sk.n);
            });
        } finally { player = _svS; }
    }
    logCombat(`<span class="text-emerald-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u65bd\u653e ${sk.n} \u2192 ${texts.join('\u3001')}`, 'magic');
    targets.forEach(t => { if (t.curHp <= 0) { let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid); if (ri !== -1) killMob(ri); } });
    
    { let _ww = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
      if (_ww && _ww.windSpellProcRate && sk.ele === 'wind' && _burstDmg > 0 && Math.random() * 100 < _ww.windSpellProcRate) { let _wt = _allyProcTarget(null); if (_wt) { logCombat(`<span class="font-bold" style="color:#86efac;text-shadow:0 0 6px #16a34a;">\u3010\u5354\u529b·${ally._allyName}·${_ww.n}\u3011</span>\u72c2\u98a8\u5171\u632f\uff0c\u984d\u5916\u89f8\u767c\u9f8d\u6372\u98a8\uff01`, 'player-special'); allyProcFreeMagicSkill(ally, _wt, 'sk_tornado', capWpnEn((ally.eq.wpn && ally.eq.wpn.en) || 0), false, _ww); } } }
    
    {
        let _bw = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
        if (window.AFK_RELIC_WEAPON_BRIDGE && _bw && window.AFK_RELIC_WEAPON_BRIDGE.magicBurst(_bw,_burstDmg,sk,targets,ally)) {} else if (_bw && _bw.eff==='magicburst' && _burstDmg>0 && !ally.classicMode) {     
            let _aoe = (sk.target === 'all') || (targets.length > 1);
            let _amkB = allyHasMastery(ally, 'm_strike');   
            if (Math.random() < (_amkB ? ((d.str || 0) / 60) : ((d.int || 0) / (_aoe ? 60 : 100)))) {
                if (_amkB) {   
                    let _mt = (targets && targets.find(x => x && x.curHp > 0)) || mapState.mobs.find(m => m && m.curHp > 0 && !m._dead);
                    if (_mt) _allyMagicStrikeHit(ally, _mt, ally.eq && ally.eq.wpn, _bw);
                } else {
                let _live = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead);
                if (_live.length) {
                    let _ex = Math.max(1, Math.floor(_burstDmg * 0.3 / _live.length));   
                    logCombat(`<span class="font-bold" style="color:#f0abfc;text-shadow:0 0 6px #c026d3;">\u3010\u5354\u529b·${ally._allyName}·\u9b54\u7206\u3011</span>\u9b54\u529b\u904e\u8f09\u7206\u70b8\uff0c\u6ce2\u53ca\u5168\u5834\uff01`, 'player-special');
                    _live.forEach((m, i) => {
                        let _d = Math.max(1, Math.floor(_ex * fragileMult(m)));
                        
                        _d = _allyIllusionMagicDmg(ally, _d, i === 0);   
                        m.curHp -= (_d=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,m,_d,{nativeRefund:'terror',kind:'magic',inherited:window.AFK_CARD_COMBAT.inherited(ally,targets)}):_d)); if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(ally, m, _d); if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(m, _d, 'magic'); m.justHit = 'magic'; mobWake(m);
                        logCombat(`\u9b54\u7206\u6ce2\u53ca <span class="${getMobColor(m.lv)}">${m.n}</span>\uff0c\u9020\u6210 ${_d} \u9ede\u7121\u5c6c\u6027\u50b7\u5bb3\u3002`, 'magic');
                        if (m.curHp <= 0) { let ri = mapState.mobs.findIndex(x => x && x.uid === m.uid); if (ri !== -1) killMob(ri); }
                    });
                }
                }
            }
        }
    }
    
    if (!ally._echoing) {
        let _wi = ally.eq && ally.eq.wpn, _w = _wi ? DB.items[_wi.id] : null;
        if (_w) {
            if (_w.eff === 'mp_drain' || _w.mpOnHit) { ally.mp = Math.min(ally.mmp || 0, (ally.mp || 0) + mpOnHitAmount(_w, capWpnEn(_wi.en))); }   
            if (typeof WAND_LIGHTARROW_IDS !== 'undefined' && isResonanceWeapon(_wi.id) && !ally.classicMode && !allyHasMastery(ally, 'm_strike') && Math.random() < ((d.int || 0) / 60)) { let _rt = _allyProcTarget(getTarget()); if (_rt) allyProcLightArrow(ally, _rt); }   
        }
    }
    renderMobs();
    
    let _aEchoRate = (11 - (sk.tier || 1)) / 10;
    if (sk.target !== 'all') _aEchoRate *= 2;   
    if (allyHasMastery(ally, 'm_echo') && !ally._echoing && Math.random() < _aEchoRate) {
        ally._echoing = true;
        logCombat(`<span class="font-bold" style="color:#93c5fd;text-shadow:0 0 6px #3b82f6;">\u3010\u5354\u529b·${ally._allyName}·\u8ff4\u97ff\u3011</span>${sk.n} \u7684\u9b54\u529b\u8ff4\u76ea\u4e0d\u606f\uff0c\u518d\u6b21\u8f5f\u51fa\uff01`, 'magic');
        try { allyCastMagic(ally, sk); } finally { ally._echoing = false; }
    }
}



function allyCastNonDamage(ally, sk) {
    if (!sk || sk.type !== 'atk' || sk.dmgDice || sk.multiDmg || sk.dmgType === 'physical') return false;   
    if (!sk.status && !sk.instakill) return false;
    let d = ally.d || {};
    let targets = (sk.target === 'all') ? (window.giranArea||((w,l)=>l))(ally, mapState.mobs.filter(m => m && m.curHp > 0), 'magic') : [getTarget()].filter(m => m && m.curHp > 0);
    if (sk.bossOnly) targets = targets.filter(m => m && m.boss);   
    if (!targets.length) return false;
    if (typeof _allySpriteTrigger === 'function') _allySpriteTrigger(ally, 'skill', sk.n);   
    
    if (sk.instakill) {
        let tag = sk.instakill.tag;
        if (!targets.some(m => !m.boss && (!tag || mobHasTag(m, tag)))) return false;
    }
    
    if (sk.status && targets.every(m => m.st && m.st[sk.status.kind] > 0)) return false;
    let cost = Math.max(1, Math.ceil((sk.mp || 0) * (1 - (d.mpReduce || 0) / 100)));
    if (allyHasMastery(ally, 'i_mana')) cost *= 2;   
        cost = _allyWpnFullHpMpHalf(ally, cost);   
    if (ally._setApprentice5 && (ally.mp || 0) < (ally.mmp || 0) * 0.3) cost = Math.max(1, Math.ceil(cost / 2));   
    if (allyHasMastery(ally, 'e_magic') && sk.ele && sk.ele !== 'none' && sk.ele === ally.elfEle) cost = Math.max(1, Math.ceil(cost * 0.5));   
    if (_allyRoyalFreeCast) cost = 0;   
    if ((ally.mp || 0) < cost) return false;
    ally.mp -= cost; allyManaMasteryRefund(ally, cost);
    let _sv = player; player = ally;   
    let _ikKills = [];                  
    try {
        logCombat(`<span class="text-emerald-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u65bd\u653e ${sk.n}\u3002`, 'magic');
        targets.forEach(t => {
            if (!t || t.curHp <= 0) return;
            if (sk.status) applyMobStatus(t, sk.status, sk.n, magicDamageCoef(d, 0));
            if (sk.instakill && t.curHp > 0) { let idx = mapState.mobs.findIndex(m => m && m.uid === t.uid); if (idx !== -1 && tryInstakill(t, sk.instakill, sk.n, idx, true)) _ikKills.push(t.uid); }
        });
    } finally { player = _sv; }
    
    _ikKills.forEach(uid => { let i = mapState.mobs.findIndex(m => m && m.uid === uid); if (i !== -1) killMob(i); });
    renderMobs();
    return true;
}



function allyCastPhysicalSkill(ally, sk) {
    if(window.GiranCombat && !GiranCombat.permits(ally,getTarget(),'basic'))return;
    if (!sk || sk.type !== 'atk' || sk.dmgType !== 'physical') return false;
    let t = getTarget(); if (!t || t.curHp <= 0) return false;
    if (typeof _allySpriteTrigger === 'function') _allySpriteTrigger(ally, 'skill', sk.n);   
    let d = ally.d || {};
    let wpn = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
    if (sk.reqWpn === 'w2h'    && !(wpn && wpn.w2h && !wpn.isBow)) return false;   
    if (sk.reqWpn === 'bow'    && !(wpn && wpn.isBow))  return false;   
    let cost = Math.max(1, Math.ceil((sk.mp || 0) * (1 - (d.mpReduce || 0) / 100)));
    if (allyHasMastery(ally, 'i_mana')) cost *= 2;   
        cost = _allyWpnFullHpMpHalf(ally, cost);   
    if (ally._setApprentice5 && (ally.mp || 0) < (ally.mmp || 0) * 0.3) cost = Math.max(1, Math.ceil(cost / 2));   
    if ((ally.mp || 0) < cost) return false;
    ally.mp -= cost; allyManaMasteryRefund(ally, cost);
    let hits = sk.hits || 1, totalDmg = 0, landed = 0, logHits = [];
    let _royalMult = royalAllyMult();   
    let _sv = player; player = ally;   
    try {
        for (let h = 0; h < hits; h++) {
            if (t.curHp <= 0) break;
            let res = allyStrikeRoll(ally, t, {});   
            if (!res.hit) { if (typeof vfxMiss === 'function') vfxMiss(t); logHits.push('Miss'); continue; }
            landed++;
            res.dmg = Math.floor(res.dmg * illuLvMult(ally));   
            res.dmg = Math.max(1, Math.floor(res.dmg * _royalMult));   
            if (sk.skillAddDmg) res.dmg = Math.max(1, res.dmg + sk.skillAddDmg);   
            t.curHp -= (res.dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,res.dmg,{nativeRefund:'full',kind:window.AFK_CARD_COMBAT.physicalKind(ally)}):res.dmg));     t.justHit = getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally); mobWake(t);
            if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(t, res.dmg, (wpn && (wpn.isBow || wpn.ranged)) ? 'ranged' : 'melee', ally);   
            totalDmg += res.dmg;
            if (ally._downed) { logHits.push(res.dmg + '(\u5012\u5730\u4e2d\u6b62)'); break; }   
            let mark = (res.heavy && res.crit) ? '\u6703\u5fc3' : (res.crit ? '\u7206' : (res.heavy ? '\u91cd' : ''));
            logHits.push(res.dmg + (mark ? '(' + mark + ')' : ''));
            if (sk.stun && (sk.stunChance == null || Math.random() < sk.stunChance)) applyMobStatus(t, { kind: 'stun', pbase: sk.stun, dur: 6, hitOff: (wpn && wpn.stunHitBonus) ? Math.round(wpn.stunHitBonus / 5) : 0 }, sk.n);   
            if (sk.status) applyMobStatus(t, sk.status, sk.n);
            if (t.curHp > 0 && sk.instakill) { let idx = mapState.mobs.findIndex(m => m && m.uid === t.uid); if (idx !== -1) tryInstakill(t, sk.instakill, sk.n, idx, true); }   
        }
    } finally { player = _sv; }
    if (landed > 0) {
        let detail = hits > 1 ? `[${logHits.join(', ')}] \u5171 ${totalDmg}` : `${totalDmg}`;
        let tag = logHits.some(x => x.includes('\u7206') || x.includes('\u6703\u5fc3')) ? 'player-crit' : 'player';
        logCombat(`<span class="text-sky-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u65bd\u653e ${sk.n}\uff0c\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${detail} \u9ede\u7269\u7406\u50b7\u5bb3\u3002`, tag);
    } else {
        logCombat(`<span class="text-sky-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u65bd\u653e ${sk.n} \u672a\u547d\u4e2d <span class="${getMobColor(t.lv)}">${t.n}</span>\u3002`, 'miss');
    }
    let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (t.curHp <= 0) { if (ri !== -1) killMob(ri); } else renderMobs();
    return true;
}

function allyMageAct(ally) {
    let t = getTarget(); if (!t || t.curHp <= 0) return false;
    let sk = DB.skills[ally._atkSkill];
    let d = ally.d || {};
    if (sk && sk.type === 'atk' && sk.dmgType !== 'physical' && (sk.dmgDice || sk.multiDmg)) {
        let cost = Math.max(1, Math.ceil((sk.mp || 0) * (1 - (d.mpReduce || 0) / 100)));
        if (allyHasMastery(ally, 'i_mana')) cost *= 2;   
        cost = _allyWpnFullHpMpHalf(ally, cost);   
        if (ally._setApprentice5 && (ally.mp || 0) < (ally.mmp || 0) * 0.3) cost = Math.max(1, Math.ceil(cost / 2));   
        if ((ally.mp || 0) >= cost) { ally.mp -= cost; allyManaMasteryRefund(ally, cost); allyCastMagic(ally, sk); return true; }
    } else if (sk && sk.type === 'atk' && (sk.status || sk.instakill)) {
        if (allyCastNonDamage(ally, sk)) return true;   
    }
    allyAttackOnce(ally);   
    allyRapidfire(ally);   
    return false;
}

function allyRapidfire(ally, forceProc, classicOk) {
    if (ally.classicMode && !classicOk) return;   
    let d = ally.d || {};
    let wpn = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
    let rate = (wpn && wpn.isBow && wpn.rapidfire) ? wpn.rapidfire : (ally._rapidfire || 0);   
    if (!rate || (forceProc && (!wpn || !wpn.hurtRapidfire)) || (!forceProc && roll(1, 100) > rate)) return;
    let _allyRapid = allyHasMastery(ally, 'e_rapid');   
    let _allyRfMax = _allyRapid ? 5 : 3;
    let n = (wpn && wpn.rapidCount) ? (wpn.rapidFixed ? wpn.rapidCount : roll(1, Math.max(_allyRfMax, wpn.rapidCount))) : ((wpn && wpn.rapidMax) ? _allyRfMax : roll(1, _allyRfMax));       
    let _rfMult = ally._setGale5 ? (_allyRapid ? 1.00 : 0.80) : (_allyRapid ? 0.50 : 0.30);
    if (wpn && wpn.rapidArrowPct) _rfMult = Math.max(_rfMult, wpn.rapidArrowPct / 100);    
    for (let i = 0; i < n; i++) {
        let alive = []; mapState.mobs.forEach((m, idx) => { if (m && m.curHp > 0) alive.push(idx); });
        if (!alive.length) break;
        let ti = alive[Math.floor(Math.random() * alive.length)];
        let mt = mapState.mobs[ti];
        if (typeof playArrowFx === 'function') playArrowFx(ally, mt, i * 45);   
        let dice = wpn ? (mt.s === 'L' ? wpn.dmgL : wpn.dmgS) : 2;
        let _hsSub = (wpn && wpn.ignHardSkin) ? 0 : mobHardSkin(mt);   
        let dmg = Math.max(1, Math.floor((roll(1, dice) + (d.rangedDmg||0) + (d.extraDmg||0) - (mt.dr||0) - _hsSub + allyUnbonusBonus(ally, mt)) * _rfMult * fragileMult(mt) * wpnEnFinalMult(ally.eq && ally.eq.wpn)));   
        dmg = Math.max(1, Math.floor(dmg * wpnEleMult(elementCounterMult(getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally), mt.e), ally, ally.eq ? ally.eq.wpn : null, mt.e)));   
        dmg = Math.max(1, Math.floor(dmg * allyRlFuryMult(ally)));   
        dmg = Math.max(1, Math.floor(dmg * royalAllyMult()));   
        mt.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,mt,dmg,{nativeRefund:'terror',kind:'ranged'}):dmg));     if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(mt, dmg, 'ranged'); mt.justHit = getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally); mobWake(mt);   
        if (wpn && wpn.bonespike && mt.curHp > 0) mt._bonespike = window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.boneLayers(mt,wpn,1) : Math.min(10,(mt._bonespike||0)+1);     
        logCombat(`<span class="text-amber-300 font-bold">\u3010\u5354\u529b·${ally._allyName}·\u9023\u5c04\u3011</span>\u7bad\u77e2\u547d\u4e2d <span class="${getMobColor(mt.lv)}">${mt.n}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3\u3002`, 'player');
        if (mt.curHp <= 0) killMob(ti);
        if (wpn && wpn.eff === 'moonburst' && Math.random() < 0.08) { let _mb = _allyProcTarget(mt); if (_mb) allyProcMoonburst(ally, _mb); }   
    }
    renderMobs();
}









function _allyProcTarget(target) {
    let t = (target && target.curHp > 0 && !target._dead) ? target : null;
    if (!t) {
        let alive = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead);
        if (!alive.length) return null;
        t = alive[Math.floor(Math.random() * alive.length)];
    }
    return t;
}

function _allyDamageMob(ally, t, dmg, ele, terrorKind) {
    if (!GiranPartyView.canFight(ally)) return;
    dmg = Math.max(1, Math.floor(dmg * royalAllyMult()));   
    let _dpsBf = t.curHp;   
    t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,dmg,{nativeRefund:terrorKind?'terror':null,kind:terrorKind||null}):dmg));    
    let _terrorBlocked = !!(terrorKind && typeof terrorVisageOnDamage === 'function' && terrorVisageOnDamage(t, dmg, terrorKind));   
    t.justHit = ele;
    mobWake(t);
    
    
    
    if (!_dpsAllyTurn) { let _amt = _terrorBlocked ? 0 : Math.max(0, Math.min(dmg, _dpsBf)); _dpsAddAlly(ally, _amt); _dpsReactAllyAccum += _amt; }   
    let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (t.curHp <= 0) { if (ri !== -1) killMob(ri); } else renderMobs();
}


function _allyAtkBuffProcs(ally, dmg, isRanged) {
    let b = ally.buffs || {};
    if (b.sk_dark_burn > 0 && Math.random() < 0.30) dmg = Math.floor(dmg * 1.5);            
    if (b.sk_elf_attrfire > 0 && Math.random() < 0.30) dmg = Math.floor(dmg * 1.5);          
    if (b.sk_dark_double > 0) {                                                              
        let _t = getWeaponTags((ally.eq && ally.eq.wpn) ? ally.eq.wpn.id : '');
        if (_t.includes('\u96d9\u5200') || _t.includes('\u92fc\u722a')) { let _c = 10 + ((ally.lv || 1) >= 45 ? Math.floor(((ally.lv || 1) - 45) / 5) : 0); if (Math.random() * 100 < _c) dmg *= 2; }
    }
    if (!isRanged && ally.skills && ally.skills.includes('sk_warrior_berserk') && Math.random() < 0.05) dmg *= 2;   
    if (b.sk_royal_bravewill > 0 && Math.random() < (allyHasMastery(ally, 'k_royal_sword') ? 0.2 : 0.1)) dmg = Math.floor(dmg * 1.5);   
    if (b.sk_dragon_flameslash > 0 && !isRanged) { dmg += 7; ally.buffs.sk_dragon_flameslash = 0; }   
    return Math.max(1, Math.floor(dmg));
}


function allyStrikeRoll(ally, t, opts) {
    opts = opts || {};
    let d = ally.d || {};
    let wpnInst = opts.wpnInst || (ally.eq && ally.eq.wpn) || null;   
    let wpn = wpnInst ? DB.items[wpnInst.id] : null;
    let dice = wpn ? (t.s === 'L' ? wpn.dmgL : wpn.dmgS) : 2;
    let isRanged = !!(wpn && wpn.ranged);
    let hitB = (isRanged ? (d.rangedHit||0) : (d.meleeHit||0)) + (d.extraHit||0);
    if(window.LineageClassCombat)hitB+=window.LineageClassCombat.hitBonus(ally,t,opts.probe);
    let dmgB = isRanged ? (d.rangedDmg||0) : (d.meleeDmg||0);
    
    if (ally.statuses) {
        if (ally.statuses.weaken > 0) { dmgB -= 5; hitB -= 2; }
        if (ally.statuses.disease > 0) hitB -= 4;
        if (ally.statuses.blind > 0) hitB -= 6;
    }
    if (wpn && wpn.hasteStrike && ally.buffs && ally.buffs.haste > 0) { hitB += 30; dmgB += 30; }   
    let critR = isRanged ? (d.rangedCrit||0) : (d.meleeCrit||0);
    let critD = isRanged ? (d.rangedCritDmg||0) : (d.meleeCritDmg||0);
    if (!isRanged && d.critDmgLowHp && (ally.curHp||0) < d.critDmgLowHp.hp) critD += (d.critDmgLowHp.add || 0);   
    let hit = true, heavy = false, graze = false;
    if (opts.forceHeavy) { heavy = true; }
    else if (opts.forceHit) { heavy = !opts.noHeavy && (roll(1, 20) === 20); }
    else {
        let hv = stretchHitValue((ally.lv||1) + hitB - t.lv + mobEffAC(t, ally));   
        hv = Math.max(hv, physicalHitSoftFloor(hitB, t));
        if (ally.buffs && ally.buffs.sk_warrior_outlaw > 0) hv = Math.max(hv, 10); hv = Math.min(hv, window.__afkHitHv || 20);     
        let _isCrushS = !!(wpn && wpn.eff === 'crush');   
        let r = roll(1, 20);
        let _norm = ((r === 20) || (r !== 1 && hv >= r) || (r === 1 && ally.buffs && ally.buffs.sk_elf_preciseshot > 0));   
        if (_isCrushS && r !== 20 && r >= 19 - Math.round(((wpn && wpn.heavyRatePct) || 0) / 5) && (!ally.classicMode || (wpn && wpn.classicOk) || r !== 19)) { hit = true; heavy = !opts.noHeavy; }   
        else if (_norm) { hit = true; heavy = !opts.noHeavy && (r === 20); }
        else if (r === 19) { hit = true; graze = true; }   
        else hit = false;
    }
    if (!hit) return { hit: false, dmg: 0, heavy: false, crit: false };
    let isCrit = !graze && (opts.forceCrit || (Math.random()*100 < critR));   
    let critMult = isCrit ? (1 + critD/100) : 1; if (isCrit && t) ally._afkCrit = { t: t, at: state.ticks };  
    let wpnRoll = (heavy || (!isRanged && ally.buffs && ally.buffs.sk_elf_flamesoul > 0)) ? dice : roll(1, dice); if (window.AFK_RELIC_WEAPON_BRIDGE) wpnRoll=window.AFK_RELIC_WEAPON_BRIDGE.weaponRoll(wpnRoll,heavy,wpn);     
    let dmg = Math.max(1, Math.floor((wpnRoll + dmgB) * critMult) + (d.extraDmg||0) - (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.allyFlatReduction(ally,t,wpn,(t.dr||0)+(wpn&&wpn.ignHardSkin?0:mobHardSkin(t))) : (t.dr||0)+mobHardSkin(t))  );   
    { let _unb = allyUnbonusBonus(ally, t); if (_unb) dmg += _unb; }   
    if (opts.mult) dmg = Math.max(1, Math.floor(dmg * opts.mult));
    if (graze) dmg = Math.max(1, Math.floor(dmg * 0.5));   
    dmg = Math.max(1, Math.floor(dmg * fragileMult(t)));   
    dmg = _allyAtkBuffProcs(ally, dmg, isRanged);   
    dmg = Math.max(1, Math.floor(dmg * (opts.noEnhance ? 1 : wpnEnFinalMult(wpnInst))));   
    dmg = Math.max(1, Math.floor(dmg * allyRlFuryMult(ally)));   
    if (t._fireVulnUntil > state.ticks && wpnEleIs(getWpnEle(wpnInst, wpn, ally), 'fire', ally, wpnInst)) dmg = Math.max(1, Math.floor(dmg * 1.3));   
    if (!opts.forceHit && !opts.forceLand && !opts.forceHeavy && d.eleWpnMult && wpnEleIs(getWpnEle(wpnInst, wpn, ally), d.eleWpnMult.ele, ally, wpnInst)) dmg = Math.max(1, Math.floor(dmg * d.eleWpnMult.mult));   
    if (heavy && wpn && wpn.heavyMult) dmg = Math.max(1, Math.floor(dmg * wpn.heavyMult));   
    if (heavy && wpn && wpn.heavyBonusDmg) dmg += wpn.heavyBonusDmg;   
    if (ally.statuses && ally.statuses.broken > 0) dmg = Math.max(1, Math.floor(dmg * 0.8));   
    markBossPhysicalHit(t);
    return { hit: true, dmg: dmg, heavy: heavy, crit: isCrit };
}

function allyProcLightArrow(ally, t) {
    if (ally.classicMode) return;   
    let sk = DB.skills['sk_lightarrow'];
    if (!sk || !t || t.curHp <= 0) return;
    let d = ally.d || {};
    let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
    let mrFactor = allyHasMastery(ally, 'm_resonance') ? 1 : mrMult(effMr);   
    let isCrit = Math.random()*100 < (d.magicCrit||0);
    let _resoWpn = ally.eq && ally.eq.wpn && DB.items[ally.eq.wpn.id];
    let spCoef = weaponMagicDamageCoef(d, _resoWpn, t, sk.ele || 'none');
    let mageMult = 1.0;   
    let critMult = isCrit ? (1 + (d.magicCritDmg||0)/100) : 1;
    let core = magicBaseDamage(roll(sk.dmgDice[0], sk.dmgDice[1]), d, sk.dmgBase || 0, true) * spCoef * critMult;
    let dmg = Math.max(1, Math.floor(core * mrFactor));
    dmg = Math.floor(dmg * mageMult);
    dmg = Math.max(1, Math.floor(dmg * wpnEnFinalMult(ally.eq && ally.eq.wpn)));   
    let _allyReso = allyHasMastery(ally, 'm_resonance');   
    if (_allyReso) dmg = Math.max(1, dmg + 5);
    dmg = Math.max(1, Math.floor(dmg * equipSkillDmgMult(sk, 'sk_lightarrow', ally)));   
    dmg = Math.max(1, Math.floor(dmg * allyRlFuryMult(ally)));   
    if (typeof window.__afkResoMult === 'function') dmg = Math.max(1, Math.floor(dmg * window.__afkResoMult(ally)));  
    
    if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
    ally.mp = Math.min(ally.mmp||0, (ally.mp||0) + Math.max(1, Math.floor(dmg/(_allyReso ? 5 : 10))));   
    logCombat(`<span class="text-cyan-300 font-bold">\u3010\u5354\u529b·${ally._allyName}·\u5171\u9cf4\u3011</span>\u5149\u7bad\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3\u3002${isCrit?' (\u7206\u64ca!)':''}`, 'magic');
    if(!(window.AFK_RELIC_WEAPON_BRIDGE&&window.AFK_RELIC_WEAPON_BRIDGE.allySpellHit(ally,t,dmg,sk,_resoWpn,{skillId:'sk_lightarrow',origin:'resonance'})))_allyDamageMob(ally, t, dmg, 'magic', 'magic');  
    
    if (ally._setWitch5) { ally._witchResCnt = (ally._witchResCnt || 0) + 1; if (ally._witchResCnt >= 5) { ally._witchResCnt = 0; if (typeof allyStormTick === 'function' && DB.skills['sk_blizzard']) allyStormTick(ally, DB.skills['sk_blizzard'], true); } }   
}

function allyWitchIceLance(ally) {
    let sk = DB.skills['sk_ice_lance']; if (!sk) return;
    let t = getTarget();
    if (!t || t.curHp <= 0 || t._dead) { let alive = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead); if (!alive.length) return; t = alive[Math.floor(Math.random() * alive.length)]; }
    let d = ally.d || {};
    let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
    let mrFactor = mrMult(effMr);
    let isCrit = Math.random() * 100 < (d.magicCrit || 0);
    let _procWpn = ally.eq && ally.eq.wpn && DB.items[ally.eq.wpn.id];
    let spCoef = weaponMagicDamageCoef(d, _procWpn, t, 'water');
    let mageMult = 1.0;   
    let critMult = isCrit ? (1 + (d.magicCritDmg || 0) / 100) : 1;
    let core = magicBaseDamage(roll(sk.dmgDice[0], sk.dmgDice[1]), d, sk.dmgBase || 0, true) * spCoef * critMult;
    let dmg = Math.max(1, Math.floor(core * mrFactor));
    dmg = Math.floor(dmg * mageMult);
    dmg = Math.max(1, Math.floor(dmg * allyRlFuryMult(ally)));   
    dmg = Math.max(1, Math.floor(dmg * fragileMult(t)));
    dmg = Math.max(1, Math.floor(dmg * elementCounterMult('water', t.e)));   
    if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
    if (sk.freeze && t.curHp > 0) applyMobStatus(t, { kind: 'freeze', pbase: sk.freeze, dur: 6 }, sk.n);
    logCombat(`<span class="font-bold" style="color:#7dd3fc;text-shadow:0 0 6px #0ea5e9;">\u3010\u5354\u529b·${ally._allyName}·\u51b0\u77db\u570d\u7c6c\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3\u3002${isCrit ? ' (\u7206\u64ca!)' : ''}`, 'magic');
    _allyDamageMob(ally, t, dmg, 'water', 'magic');
}

function allyProcMoonburst(ally, t) {
    if (!t || t.curHp <= 0) return;
    let d = ally.d || {};
    let _procWpn = ally.eq && ally.eq.wpn && DB.items[ally.eq.wpn.id];
    let en = capWpnEn((ally.eq && ally.eq.wpn && ally.eq.wpn.en) || 0);
    let _cm = elementCounterMult('wind', t.e);   
    let counterTxt = (_cm > 1) ? ' <span class="text-emerald-300 font-bold">(\u524b\u5c6c\u6027!)</span>' : (_cm < 1 ? ' <span class="text-rose-400 font-bold">(\u88ab\u524b!)</span>' : '');
    let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;   
    let core = magicBaseDamage(roll(1, 30) + 2 * en, d, 0, true) * weaponMagicDamageCoef(d, _procWpn, t, 'wind');   
    let dmg = Math.max(1, Math.floor(core * mrMult(effMr)));   
    dmg = Math.max(1, Math.floor(dmg * fragileMult(t)));   
    dmg = Math.max(1, Math.floor(dmg * enhanceWpnFinalMult(en, _procWpn)));   
    dmg = Math.max(1, Math.floor(dmg * _cm));
    dmg = Math.max(1, Math.floor(dmg * allyRlFuryMult(ally)));   
    if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;   
    logCombat(`<span class="font-bold" style="color:#67e8f9;text-shadow:0 0 6px #06b6d4;">\u3010\u5354\u529b·${ally._allyName}·\u6708\u5149\u7206\u88c2\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${dmg} \u9ede\u98a8\u5c6c\u6027\u50b7\u5bb3\uff01${counterTxt}`, 'player-special');
    if(!(window.AFK_RELIC_WEAPON_BRIDGE&&window.AFK_RELIC_WEAPON_BRIDGE.allySpellHit(ally,t,dmg,{ele:'wind',n:'\u6708\u5149\u7206\u88c2'},_procWpn,{origin:'proc'})))_allyDamageMob(ally, t, dmg, 'wind', 'magic');  
}


function _allyProcWeaponSpellHit(ally, t, sp, en, illusionRecoverMp) {
    if (!t || t.curHp <= 0) return;
    let d = ally.d || {};
    let _procWpn = ally.eq && ally.eq.wpn && DB.items[ally.eq.wpn.id];
    let core = magicBaseDamage(roll(sp.dice[0], sp.dice[1]), d, sp.flat || 0, true) * weaponMagicDamageCoef(d, _procWpn, t, sp.ele);
    let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
    let mrFactor = mrMult(window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.spellMr(ally,_procWpn,sp.skId||sp.id,effMr) : effMr);  
    let _cm = elementCounterMult(sp.ele, t.e);   
    let dd = Math.floor(core * mrFactor);
    
    dd = Math.max(1, Math.floor(Math.max(1, dd) * fragileMult(t)));
    dd = Math.max(1, Math.floor(dd * enhanceWpnFinalMult(en, ally.eq && ally.eq.wpn && DB.items[ally.eq.wpn.id])));   
    dd = Math.max(1, Math.floor(dd * _cm));
    dd = Math.max(1, Math.floor(dd * allyRlFuryMult(ally)));   
    if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
    dd = _allyIllusionMagicDmg(ally, dd, illusionRecoverMp !== false);   
    let glow = (sp.ele === 'fire') ? '#fca5a5;text-shadow:0 0 6px #dc2626'
             : (sp.ele === 'wind') ? '#67e8f9;text-shadow:0 0 6px #06b6d4'
             : (sp.ele === 'water') ? '#93c5fd;text-shadow:0 0 6px #2563eb'
             : (sp.ele === 'earth') ? '#fcd34d;text-shadow:0 0 6px #b45309'
             : '#d8b4fe;text-shadow:0 0 6px #a855f7';
    let counterTxt = (_cm > 1) ? ' <span class="text-emerald-300 font-bold">(\u524b\u5c6c\u6027!)</span>' : (_cm < 1 ? ' <span class="text-rose-400 font-bold">(\u88ab\u524b!)</span>' : '');
    logCombat(`<span class="font-bold" style="color:${glow};">\u3010\u5354\u529b·${ally._allyName}·${sp.skn}\u3011</span>\u6b66\u5668\u4e4b\u529b\u7206\u767c\uff0c\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${dd} \u9ede${ELE_CN[sp.ele] || ''}\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\uff01${counterTxt}`, 'player-special');
    if (typeof playSpellFx === 'function') { try { playSpellFx(sp.skn, t, ally); } catch (e) {} }
    if(!(window.AFK_RELIC_WEAPON_BRIDGE&&window.AFK_RELIC_WEAPON_BRIDGE.allySpellHit(ally,t,dd,sp,_procWpn,{origin:'proc'})))_allyDamageMob(ally, t, dd, (sp.ele && sp.ele !== 'none') ? sp.ele : 'magic', 'magic');  
    
    if (t.curHp > 0 && sp.status && Math.random() * 100 < sp.status.pct) applyMobStatus(t, { kind: sp.status.kind, dur: sp.status.dur || 4, force: true }, sp.skn);
    
    if (t.curHp > 0 && sp.statusMagicHit) { let _savedPlayer = player; player = ally; try { applyMobStatus(t, { kind: sp.statusMagicHit.kind, dur: sp.statusMagicHit.dur || 3 }, sp.skn); } finally { player = _savedPlayer; } }
    
    if (t.curHp > 0 && sp.burnDot && allyAbnormalMagicHit(ally, t)) t._burnDot = { left: (sp.burnDot.dur || 6) * 10, dmg: sp.burnDot.dmg || 10, tick: (sp.burnDot.tick || 1) * 10, src: _dpsAllySrc(ally) };
}
function allyProcWeaponSpell(ally, t, sp, en) {
    if (sp.aoe) {
        
        let uids = mapState.mobs.filter(m => m && m.curHp > 0).map(m => m.uid);
        uids.forEach((uid, i) => { let mob = mapState.mobs.find(m => m && m.uid === uid && m.curHp > 0); if (mob) _allyProcWeaponSpellHit(ally, mob, sp, en, i === 0); });
        return;
    }
    _allyProcWeaponSpellHit(ally, t, sp, en);
}

function allyProcFreeMagicSkill(ally, t, skId, en, areaHit, sourceItem, illusionRecoverMp) {
    let sk = DB.skills[skId];
    if (!sk || !t || t.curHp <= 0) return;
    if (sk.target === 'all' && !areaHit) {
        let uids = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead).map(m => m.uid);
        uids.forEach((uid, i) => {
            let mob = mapState.mobs.find(m => m && m.uid === uid && m.curHp > 0 && !m._dead);
            if (mob) allyProcFreeMagicSkill(ally, mob, skId, en, true, sourceItem, i === 0);
        });
        return;
    }
    
    
    if (sk.instakill && typeof tryInstakill === 'function') {
        let _ik = sk.instakill;
        let _ikOk = !t.boss && (!_ik.tag || (typeof mobHasTag === 'function' && mobHasTag(t, _ik.tag)));
        if (_ikOk && typeof playSpellFx === 'function') { try { playSpellFx(sk.n, t, ally); } catch (e) {} }
        let _ikIdx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
        let _ikDone = false;
        if (_ikIdx !== -1) { let _sv = player; player = ally; try { _ikDone = tryInstakill(t, _ik, sk.n, _ikIdx, true); } finally { player = _sv; } }
        if (_ikDone) { let _ri = mapState.mobs.findIndex(m => m && m.uid === t.uid); if (_ri !== -1) killMob(_ri); return; }
        if (!sk.multiDmg && !sk.dmgDice) return;   
    }
    let d = ally.d || {};
    let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
    let mrFactor = mrMult(window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.spellMr(ally,sourceItem,skId,effMr) : effMr);  
    let isCrit = Math.random() * 100 < (d.magicCrit || 0);
    let spCoef = (sourceItem && sourceItem.type === 'wpn')
        ? weaponMagicDamageCoef(d, sourceItem, t, sk.ele || 'none')
        : magicDamageCoef(d, magicAttrDefense(t, sk.ele || 'none'), sk.tier);
    let mageDmgMult = 1.0;
    let critMult = isCrit ? (1 + (d.magicCritDmg || 0) / 100) : 1.0;
    let dmgArray = sk.multiDmg || (sk.dmgDice ? [[sk.dmgDice[0], sk.dmgDice[1]]] : []);
    let total = 0;
    dmgArray.forEach((dc, idx) => {
        let isLastHit = idx === dmgArray.length - 1;
        let core = magicBaseDamage(roll(dc[0], dc[1]), d, isLastHit ? (sk.dmgBase || 0) : 0, isLastHit) * spCoef * critMult;   
        let dd = Math.floor(core * mrFactor);
        dd = Math.max(1, dd);
        dd = Math.floor(dd * mageDmgMult);
        dd = Math.max(1, Math.floor(dd * allyRlFuryMult(ally)));   
        
        total += Math.max(1, Math.floor(dd * fragileMult(t)));
    });
    if (total > 0) {
        total = Math.floor(total * enhanceWpnFinalMult(en, (sourceItem && sourceItem.type === 'wpn') ? sourceItem : (ally.eq && ally.eq.wpn && DB.items[ally.eq.wpn.id])));   
        total = Math.max(1, Math.floor(total * elementCounterMult(sk.ele, t.e)));   
        total = Math.max(1, Math.floor(total * consumeWetMult(t, sk.ele)));   
        total = Math.max(1, Math.floor(total * equipSkillDmgMult(sk, skId, ally)));   
        total = _allyIllusionMagicDmg(ally, total, illusionRecoverMp !== false);   
    }
    if (total > 0) {
        if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
        logCombat(`<span class="font-bold" style="color:#93c5fd;text-shadow:0 0 6px #2563eb;">\u3010\u5354\u529b·${ally._allyName}·${sk.n}\u3011</span>\u984d\u5916\u65bd\u653e\uff0c\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 <span class="${isCrit ? 'text-yellow-500 font-bold' : 'text-cyan-300'}">${total}</span> \u9ede\u50b7\u5bb3${isCrit ? '\uff08\u7206\u64ca!\uff09' : ''}\u3002`, 'player-special');
        if (sk.lifesteal) { let _h = Math.min(total, (ally.mhp || 0) - (ally.curHp || 0)); if (_h > 0) { (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(ally,_h,sourceItem) : (ally.curHp = Math.min(ally.mhp || 1, (ally.curHp || 0) + _h)))  ; logCombat(`<span class="text-emerald-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u5438\u53d6\u4e86 ${_h} \u9ede\u751f\u547d\u3002`, 'heal', 'mercenary'); } }   
        if(!(window.AFK_RELIC_WEAPON_BRIDGE&&window.AFK_RELIC_WEAPON_BRIDGE.allySpellHit(ally,t,total,sk,sourceItem,{skillId:skId,origin:'proc'})))_allyDamageMob(ally, t, total, (sk.ele && sk.ele !== 'none') ? sk.ele : 'magic', 'magic');  
    }
    if (t.curHp > 0 && sk.freeze) applyMobStatus(t, { kind: 'freeze', pbase: sk.freeze, dur: 6 }, sk.n);
    if (t.curHp > 0 && sk.status) applyMobStatus(t, sk.status, sk.n, spCoef);
}

function allyLaiaWandHitProc(ally, t) {
    let inst = ally.eq && ally.eq.wpn; let w = inst ? DB.items[inst.id] : null;
    if (!w || !w.meleeHitSpell || !t || t.curHp <= 0) return;
    let d = ally.d || {};
    let sp = w.meleeHitSpell; let en = capWpnEn(inst.en);
    let core = magicBaseDamage(roll(sp.dice[0], sp.dice[1]), d, sp.flat || 0, true) * weaponMagicDamageCoef(d, w, t, sp.ele);
    let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
    let mrFactor = mrMult(effMr);
    let wasFrozen = !!(t.st && t.st.freeze > 0);
    let dd = Math.floor(core * mrFactor);
    dd = Math.max(1, dd);   
    if (wasFrozen) { dd += (sp.shatter || 0); t.st.freeze = 0; }
    dd = Math.max(1, Math.floor(Math.max(1, dd) * fragileMult(t)));
    dd = Math.max(1, Math.floor(dd * enhanceWpnFinalMult(en, w)));   
    dd = Math.max(1, Math.floor(dd * elementCounterMult(sp.ele, t.e)));   
    if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
    if (typeof playSpellFx === 'function') { try { playSpellFx(sp.skn || '\u51b0\u88c2\u8853', t, ally); } catch (e) {} }   
    logCombat(`<span class="font-bold" style="color:#93c5fd;text-shadow:0 0 6px #2563eb;">\u3010\u5354\u529b·${ally._allyName}·${sp.skn || '\u51b0\u88c2\u8853'}\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${dd} \u9ede\u6c34\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3${wasFrozen ? '\uff08\u51b0\u788e!\uff09' : ''}\u3002`, 'player-special');
    _allyDamageMob(ally, t, dd, sp.ele, 'magic');
    if (t.curHp > 0) applyMobStatus(t, { kind: 'freeze', pbase: sp.freezePbase, dur: 6 }, sp.skn || '\u51b0\u88c2\u8853');   
}


function allyDollAttackProcs(ally, target) {
    let dl = (ally.eq && ally.eq.doll) ? DB.items[ally.eq.doll.id] : null;
    if (!dl) return;
    if (dl.procBonusDmg && target && target.curHp > 0 && Math.random() * 100 < dl.procBonusDmg.rate) {   
        let _add = dl.procBonusDmg.dmg;
        target.curHp -= (_add=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,target,_add,{kind:'true'}):_add));   target.justHit = target.justHit || 'phys'; mobWake(target);
        logCombat(`<span class="font-bold text-amber-300">\u3010\u5354\u529b·${ally._allyName}·${dl.n}\u3011</span>\u984d\u5916\u9020\u6210 ${_add} \u9ede\u50b7\u5bb3\u3002`, 'player-special');
        let _ri = mapState.mobs.findIndex(m => m && m.uid === target.uid);
        if (target.curHp <= 0) { if (_ri !== -1) killMob(_ri); } else renderMobs();
    }
    if (dl.procPoisonRate) applyWeaponProcPoison(target, { rate: dl.procPoisonRate, dmg: [2, 5], dur: 10, tick: 3 }, wpnEnFinalMult(ally.eq && ally.eq.wpn), _dpsAllySrc(ally));   
    if (dl.procSkill && Math.random() * 100 < (dl.procRateBase || 1)) {   
        let _t2 = (target && target.curHp > 0) ? target : null;
        if (!_t2) { let _al = mapState.mobs.filter(m => m && m.curHp > 0); if (_al.length) _t2 = _al[Math.floor(Math.random() * _al.length)]; }
        if (_t2) allyProcFreeMagicSkill(ally, _t2, dl.procSkill, 0, false, dl);
    }
}
function allyAttrMagicProc(ally, target, inst, wpn) {
    let proc = (typeof getAttrMagicProc === 'function') ? getAttrMagicProc(inst) : null;
    if (!proc || Math.random() * 100 >= proc.rate) return;
    let sk = DB.skills[proc.skId];
    if (!sk) return;
    if (sk.type === 'buff') { applyAttrMagicBuff(ally, proc.skId, `\u5354\u529b·${ally._allyName}·${wpn.n}`); return; }
    let t = _allyProcTarget(target);
    if (t) allyProcFreeMagicSkill(ally, t, proc.skId, capWpnEn(inst.en), false, wpn);
}

function _allyMagicStrikeHit(ally, t, wpnInst, wpn) {
    if (!t || t.curHp <= 0) return;
    let res = allyStrikeRoll(ally, t, { forceHeavy: true });
    logCombat(`<span class="font-bold" style="color:#d8b4fe;text-shadow:0 0 6px #a855f7;">\u3010\u5354\u529b·${ally._allyName}·\u9b54\u64ca\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${res.dmg} \u9ede\u50b7\u5bb3\uff08${res.crit?'\u6703\u5fc3\u4e00\u64ca':'\u91cd\u64ca'}!\uff09\u3002`, res.crit ? 'player-crit' : 'player-special');
    
    _allyDamageMob(ally, t, res.dmg, getWpnEle(wpnInst, wpn, ally));
    
    if (allyHasMastery(ally, 'm_strike')) {
        let _all = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead);
        if (_all.length) {
            logCombat(`<span class="font-bold" style="color:#e9d5ff;text-shadow:0 0 8px #a855f7;">\u3010\u5354\u529b·${ally._allyName}·\u9b54\u64ca\u7cbe\u901a\u3011</span>\u9b54\u529b\u5411\u56db\u65b9\u64f4\u6563\uff01`, 'player-special');
            _all.forEach(m => { let r2 = allyStrikeRoll(ally, m, { forceHeavy: true }); logCombat(`\u64f4\u6563\u9b54\u64ca\u547d\u4e2d <span class="${getMobColor(m.lv)}">${m.n}</span>\uff0c\u9020\u6210 ${r2.dmg} \u9ede\u50b7\u5bb3\u3002`, 'player-special'); _allyDamageMob(ally, m, r2.dmg, getWpnEle(wpnInst, wpn, ally)); });
        }
    }
}


function allyWeaponProcs(ally, target, hitInfo, instOverride) {
    if (!instOverride) allyDollAttackProcs(ally, target);   
    let wpnInst = instOverride || (ally.eq && ally.eq.wpn);
    if (!wpnInst) return;
    let wpn = DB.items[wpnInst.id];
    if (!wpn) return;
    allyAttrMagicProc(ally, target, wpnInst, wpn);   
    if (wpn.procPoison) applyWeaponProcPoison(target, wpn.procPoison, wpnEnFinalMult(wpnInst), _dpsAllySrc(ally));   
    if (wpn.procBurstPoison) applyWeaponBurstPoison(target, wpn.procBurstPoison, capWpnEn(wpnInst.en), wpnEnFinalMult(wpnInst), _dpsAllySrc(ally));   
    if (wpn.procStatusSkill) { let _sv = player; player = ally; try { applyWeaponProcStatusSkill(target, wpn.procStatusSkill); } finally { player = _sv; } }   
    if (wpn.procStatus) { let _sv = player; player = ally; try { applyWeaponProcStatus(target, wpn.procStatus, wpn.n); } finally { player = _sv; } }   
    
    if (window.AFK_RELIC_WEAPON_BRIDGE && window.AFK_RELIC_WEAPON_BRIDGE.healingSpell(ally,wpn,hitInfo&&hitInfo.hit)) {} else if (wpn.procHealSkill && hitInfo && hitInfo.hit && Math.random()*100<(wpn.procHealSkill.rate||5)) {  
        let _hs = DB.skills[wpn.procHealSkill.skId];
        if (_hs && typeof rollHealingSpell === 'function') {
            let _hc = (typeof healBeneficiaries === 'function') ? healBeneficiaries() : [ally];
            let _ht = 0, _hn = 0;
            _hc.forEach(c => {
                let _b = (typeof _supHp === 'function') ? _supHp(c) : (c === player ? player.hp : (c.curHp != null ? c.curHp : c.hp));
                let _h = 0; try { _h = rollHealingSpell(_hs, ally.d || {}, ally, c); } catch (e) { _h = 30; }
                _h = Math.max(1, _h);
                if (typeof _supHeal === 'function') _supHeal(c, _h); else if (c === player) player.hp = Math.min(player.mhp, player.hp + _h); else if (c.curHp != null) c.curHp = Math.min(c.mhp, (c.curHp || 0) + _h); else c.hp = Math.min(c.mhp, (c.hp || 0) + _h);
                let _a = (typeof _supHp === 'function') ? _supHp(c) : (c === player ? player.hp : (c.curHp != null ? c.curHp : c.hp));
                _ht += Math.max(0, _a - _b); _hn++;
            });
            logCombat(`<span class="font-bold text-emerald-300">\u3010\u5354\u529b·${ally._allyName}·${wpn.n}\u3011</span>\u932b\u6756\u9cf4\u97ff\uff0c\u89f8\u767c ${_hs.n}\uff01\u6cbb\u7652\u5168\u968a ${_hn} \u540d\u6210\u54e1\uff0c\u5171\u6062\u5fa9 ${_ht} \u9ede HP\u3002`, 'heal', 'mercenary');
            updateUI();
            if (typeof renderSquadPanel === 'function') renderSquadPanel();
        }
    }
    
    if (wpn.procDualSkill && Math.random() * 100 < (wpn.procDualSkill.rate || 25)) {
        let _dt = _allyProcTarget(target);
        if (_dt) {
            if (window.AFK_RELIC_WEAPON_BRIDGE && window.AFK_RELIC_WEAPON_BRIDGE.enabled() && wpn.relicDualSpellMult) { window.AFK_RELIC_WEAPON_BRIDGE.dualSpell(_dt,wpn,null,wpn.relicDualSpellMult,false,ally); } else {
            let _pd = wpn.procDualSkill, _tot = 0;  
            let _effMr = (_dt.st && _dt.st.mrhalf > 0) ? (_dt.mr / 2) : _dt.mr;
            let _mrF = mrMult(_effMr);
            _pd.parts.forEach(pt => {
                let _co = weaponMagicDamageCoef(ally.d || {}, wpn, _dt, pt[2] || 'none');
                let _dd = Math.max(1, Math.floor(roll(pt[0], pt[1]) * _co * _mrF));
                _dd = Math.max(1, Math.floor(_dd * elementCounterMult(pt[2] || 'none', _dt.e)));
                _tot += _dd;
            });
            _tot = (typeof window.__afkIlluWpnFix === 'function' && window.__afkIlluWpnFix()) ? _allyIllusionMagicDmg(ally, _tot) : _tot;     if (typeof playSpellFx === 'function') { try { playSpellFx(_pd.skn || '\u71be\u7130\u5730\u88c2\u8853', _dt, ally); } catch (e) {} }   
            logCombat(`<span class="font-bold" style="color:#fb923c;text-shadow:0 0 6px #ea580c;">\u3010\u5354\u529b·${ally._allyName}·${_pd.skn}\u3011</span>\u5730\u706b\u540c\u5d29\uff0c\u5c0d <span class="${getMobColor(_dt.lv)}">${_dt.n}</span> \u9020\u6210 ${_tot} \u9ede\u50b7\u5bb3\u3002`, 'player');
            _allyDamageMob(ally, _dt, _tot, 'fire');
            }  
        }
    }
    
    if (wpn.procFireSkillRate && Math.random() * 100 < wpn.procFireSkillRate) {
        let _ft = _allyProcTarget(target);
        let _fp = _fireProcPool();
        if (_ft && _fp.length) allyProcFreeMagicSkill(ally, _ft, _fp[Math.floor(Math.random() * _fp.length)], capWpnEn(wpnInst.en || 0), false, wpn);
    }
    let d = ally.d || {};
    
    if (wpn.redSpecter || wpn.blueSpecter) {
        let _en = capWpnEn(wpnInst.en);
        if (wpn.redSpecter && Math.random() * 100 < (4 + _en)) {
            let t = _allyProcTarget(target);
            if (t) {
                let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
                let core = magicBaseDamage(roll(4, 10), d, 0, true) * weaponMagicDamageCoef(d, wpn, t, 'water') * enhanceWpnFinalMult(_en, wpn);
                let dmg = Math.floor(core * mrMult(effMr));
                dmg = Math.max(1, Math.floor(Math.max(1, dmg) * fragileMult(t)));
                dmg = Math.max(1, Math.floor(dmg * elementCounterMult('water', t.e)));   
                if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
                dmg = _allyIllusionMagicDmg(ally, dmg);   
                let _hl = Math.floor(dmg * 0.10);
                ally.curHp = Math.min(ally.mhp || 1, (ally.curHp || 0) + _hl);   
                logCombat(`<span class="font-bold" style="color:#f87171;text-shadow:0 0 6px #dc2626;">\u3010\u5354\u529b·${ally._allyName}·\u7d05\u60e1\u9748\u9006\u8972\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${dmg} \u9ede\u6c34\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\uff0c\u6062\u5fa9 ${_hl} \u9ede HP\u3002`, 'player-special');
                _allyDamageMob(ally, t, dmg, 'water');
            }
        }
        if (wpn.blueSpecter && Math.random() * 100 < (4 + _en)) {
            let _mp = rollDice(3, 6);
            ally.mp = Math.min(ally.mmp || 0, (ally.mp || 0) + _mp);
            logCombat(`<span class="font-bold" style="color:#60a5fa;text-shadow:0 0 6px #2563eb;">\u3010\u5354\u529b·${ally._allyName}·\u85cd\u60e1\u9748\u596a\u9b54\u3011</span>\u596a\u53d6\u9b54\u529b\uff0c\u6062\u5fa9 ${_mp} \u9ede MP\u3002`, 'player-special');
        }
    }
    if (hitInfo && hitInfo.hit && (wpn.eff === 'mp_drain' || wpn.mpOnHit)) {   
        ally.mp = Math.min(ally.mmp||0, (ally.mp||0) + mpOnHitAmount(wpn, capWpnEn(wpnInst.en)));   
    }
    {
        let _amk = allyHasMastery(ally, 'm_strike') && !ally.classicMode;   
        if (typeof WAND_LIGHTARROW_IDS !== 'undefined' && isResonanceWeapon(wpnInst.id) && Math.random() < (((_amk ? d.str : d.int) || 0) / 60)) {
            let t = _allyProcTarget(target);
            if (t) { if (_amk) _allyMagicStrikeHit(ally, t, wpnInst, wpn); else allyProcLightArrow(ally, t); }
        }
    }
    if ((wpn.eff==='magicstrike'||wpn.relicMagicStrike) && !ally.classicMode && Math.random()<(window.AFK_RELIC_WEAPON_BRIDGE?window.AFK_RELIC_WEAPON_BRIDGE.magicStrikeChance(ally,wpn):(d.str||0)/60)  ) {   
        let t = _allyProcTarget(target);
        if (t) _allyMagicStrikeHit(ally, t, wpnInst, wpn);
    }
    if (wpn.eff === 'moonburst' && Math.random() < 0.08) {
        let t = _allyProcTarget(target); if (t) allyProcMoonburst(ally, t);
    }
    if (wpn.dragonStrike && Math.random() * 100 < wpn.dragonStrike) {   
        let _ts = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead);
        if (_ts.length) {
            logCombat(`<span class="font-bold" style="color:#fca5a5;text-shadow:0 0 6px #dc2626;">\u3010\u5354\u529b·${ally._allyName}·\u9f8d\u7684\u4e00\u64ca\u3011</span>\u528d\u4e2d\u7684\u9f8d\u9b42\u5486\u54ee\uff01`, 'player-special');
            _ts.forEach(m => {
                if (!m || m.curHp <= 0 || m._dead) return;
                let dmg = roll(3, Math.max(1, Math.floor(d.str || 1))) + 30;
                dmg = Math.max(1, Math.floor(dmg * fragileMult(m)));   
                dmg = Math.max(1, Math.floor(dmg * wpnEnFinalMult(wpnInst)));   
                dmg = Math.max(1, Math.floor(dmg * allyRlFuryMult(ally)));   
                logCombat(`\u9f8d\u4e4b\u885d\u64ca\u547d\u4e2d <span class="${getMobColor(m.lv)}">${m.n}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u56fa\u5b9a\u50b7\u5bb3\u3002`, 'player');
                _allyDamageMob(ally, m, dmg, true);
            });
        }
    }
    
    if (wpn.dragonSlayStrike && Math.random() * 100 < (wpn.dragonSlayStrike.rate || 15)) {
        let _dsc = wpn.dragonSlayStrike;
        let _dts = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead);
        if (_dts.length) {
            let _dss = Math.max(1, Math.floor((d.str || 0) + (d.dex || 0) + (d.con || 0)));
            logCombat(`<span class="font-bold" style="color:#fbbf24;text-shadow:0 0 8px #d97706;">\u3010\u5354\u529b·${ally._allyName}·\u6ec5\u9f8d\u7684\u4e00\u64ca\u3011</span>\u7526\u9192\u7684\u9f8d\u9b42\u767c\u51fa\u5486\u54ee\uff01`, 'player-special');
            _dts.forEach(m => {
                if (!m || m.curHp <= 0 || m._dead) return;
                let dmg = roll(_dsc.dice || 5, _dss) + (_dsc.flat || 60);
                let _isDg = (m.race || '') === '\u9f8d';
                if (_isDg) dmg *= (_dsc.dragonMult || 3);
                dmg = Math.max(1, Math.floor(dmg * fragileMult(m)));   
                dmg = Math.max(1, Math.floor(dmg * allyRlFuryMult(ally)));   
                logCombat(`\u6ec5\u9f8d\u65ac\u64ca\u547d\u4e2d <span class="${getMobColor(m.lv)}">${m.n}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u56fa\u5b9a\u50b7\u5bb3${_isDg ? '\uff08\u5c60\u9f8d ×3!\uff09' : ''}\u3002`, 'player');
                _allyDamageMob(ally, m, dmg, true);
            });
        }
    }
    
    if ((wpn.spellProc || wpn.procSkill) && (!wpn.procOnHit || (hitInfo && hitInfo.hit))) {
        let _en = capWpnEn(wpnInst.en);
        if (!(wpn.relic && state.ticks < (ally._relicProcIcd || 0)) && Math.random() * 100 < ((wpn.procRateBase || 1) + (wpn.procRatePerEn != null ? wpn.procRatePerEn : 1) * _en)) {
            if (wpn.relic) ally._relicProcIcd = state.ticks + 5;    
            let st = _allyProcTarget(target);
            
            let _spA = wpn.spellProc;
            if (_spA && ally.eq && ally.eq.shield) {
                let _jsa = DB.items[ally.eq.shield.id];
                if (_jsa && _jsa.judgmentThunder && _jsa.judgmentThunder.requireWpn === wpnInst.id) _spA = _jsa.judgmentThunder;
            }
            if (st) { if (_spA) allyProcWeaponSpell(ally, st, _spA, _en); else allyProcFreeMagicSkill(ally, st, wpn.procSkill, _en, false, wpn); }
        }
    }
    
    if (wpn.procSkill2 && wpn.procSkill2.skId && Math.random() * 100 < (wpn.procSkill2.rate || 5)) {
        let _st2 = _allyProcTarget(target);
        if (_st2) allyProcFreeMagicSkill(ally, _st2, wpn.procSkill2.skId, capWpnEn(wpnInst.en), false, wpn);
    }
    
    if (hitInfo && hitInfo.hit && wpn.meleeHitSpell && target && target.curHp > 0) allyLaiaWandHitProc(ally, target);
}

function allyOnHitEffects(ally, t, res) {
    let wpnInst = ally.eq && ally.eq.wpn;
    if (!wpnInst) return;
    let wpn = DB.items[wpnInst.id];
    if (!wpn) return;
    let d = ally.d || {};
    if ((wpn.eff === 'pierce' || wpn.alsoPierce) && (!ally.classicMode || wpn.classicOk)) {   
        let pc = (wpn.pierceChance !== undefined) ? wpn.pierceChance : 100;
        let others = [];
        mapState.mobs.forEach((m, i) => { if (m && m.curHp > 0 && !m._dead && m.uid !== t.uid) others.push(i); });
        if (others.length > 0 && roll(1, 100) <= pc) {
            
            let _allyPierce = allyHasMastery(ally, 'k_pierce');
            let _pT=window.AFK_RELIC_WEAPON_BRIDGE?window.AFK_RELIC_WEAPON_BRIDGE.pierceTargets(others,wpn,t,res,ally):(_allyPierce?others:[others[Math.floor(Math.random()*others.length)]]);  
            let _pd = res.dmg;
            if (wpn.pierceSubMult) _pd = Math.max(1, Math.floor(_pd * wpn.pierceSubMult));   
            if (_allyPierce && (res.hardSkin || 0) > 0) _pd += res.hardSkin;
            if(window.AFK_RELIC_WEAPON_BRIDGE)_pd=window.AFK_RELIC_WEAPON_BRIDGE.pierceDamage(_pd,wpn,res);
            _pT.forEach(_ix => {  
                let exT = mapState.mobs[_ix];
                if (!exT || exT.curHp <= 0 || exT._dead) return;
                
                
                if (!allyStrikeRoll(ally, exT, { probe: true }).hit) {
                    if (typeof vfxMiss === 'function') vfxMiss(exT);
                    logCombat(`<span class="text-sky-300 font-bold">\u3010\u5354\u529b·${ally._allyName}·\u7a7f\u900f\u3011</span>\u5c0d <span class="${getMobColor(exT.lv)}">${exT.n}</span> \u7684\u653b\u64ca\u672a\u547d\u4e2d\u3002`, 'miss');
                    return;
                }
                logCombat(`<span class="text-sky-300 font-bold">\u3010\u5354\u529b·${ally._allyName}·\u7a7f\u900f\u3011</span>\u9806\u52e2\u547d\u4e2d <span class="${getMobColor(exT.lv)}">${exT.n}</span>\uff0c\u9020\u6210 ${_pd} \u9ede\u50b7\u5bb3\u3002`, 'player');
                if(window.AFK_RELIC_WEAPON_BRIDGE&&window.AFK_RELIC_WEAPON_BRIDGE.enabled())window.AFK_RELIC_WEAPON_BRIDGE.pierceHit(exT,Math.floor(_pd*royalAllyMult()),wpn,res,ally);else _allyDamageMob(ally,exT,_pd,getWpnEle(wpnInst,wpn,ally));  
            });
        }
    }
    if (wpn.eff === 'dice_death' && t.curHp > 0 && !t._dead) {   
        let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid);
        if (ri !== -1) tryInstakill(t, { p: 0.01, tag: null }, `\u3010\u5354\u529b·${ally._allyName}\u3011\u9ab0\u5b50\u5315\u9996`, ri);
    }
    if (wpn.procInstakill && t.curHp > 0 && !t._dead) {   
        let _pk = wpn.procInstakill;
        let _thpA = t.hp || 1;   
        if ((!_pk.maxLv || t.lv <= _pk.maxLv) && (!_pk.hardOnly || (t.hardSkinMax || 0) > 0) && (!_pk.hpBelow || (t.curHp + ((res && res.dmg) || 0)) <= Math.max(1, Math.floor((t.hp || 1) * _pk.hpBelow)))) { let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid); if (ri !== -1 && tryInstakill(t, { p: _pk.p, tag: _pk.tag || null }, `\u3010\u5354\u529b·${ally._allyName}\u3011${wpn.n}`, ri)) { if (_pk.healPct) (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(ally,Math.max(1, Math.floor(_thpA * _pk.healPct)),wpn) : (ally.curHp = Math.min(ally.mhp || 1, (ally.curHp || 0) + Math.max(1, Math.floor(_thpA * _pk.healPct)))))  ; if (_pk.hasteSec) ally._crushFuryTicks = _pk.hasteSec * 10; } }   
    }
    if (wpn.stoneInstakill && t.curHp > 0 && !t._dead && t.st && t.st.stone > 0) {   
        let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid); if (ri !== -1) tryInstakill(t, { p: 1, tag: null }, `\u3010\u5354\u529b·${ally._allyName}\u3011\u86c7\u5996\u7684\u7121\u6148\u60b2\u5c3e\u523a`, ri);
    }
    
    let _allyCanBleed = (window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.ownsBleed(wpnInst.id) ? false : weaponHasBleed(wpnInst.id)) || (allyHasMastery(ally, 'd_bleed') && getWeaponTags(wpnInst.id).includes('\u96d9\u5200'));
    let _bleedChance = _allyCanBleed ? (((DB.items[wpnInst.id] || {}).relicPlus >= 10) ? 1 : ((d.str||0)/60)) : 0;    
    if (_bleedChance > 0 && t.curHp > 0 && !t._dead && !ally.classicMode && Math.random() < _bleedChance) {   
        applyBleed(t, res.dmg * (20 + ((DB.items[wpnInst.id] || {}).relicBleedBonus || 0)) / 20, ((DB.items[wpnInst.id] || {}).relicPlus >= 10) ? 20 : (allyHasMastery(ally, 'd_bleed') ? 10 : 5), allyHasMastery(ally, 'd_bleed'), _dpsAllySrc(ally));   
    }
    
    
    
    if ((ally.buffs && ally.buffs.sk_warrior_throwaxe > 0) && t.curHp > 0 && !t._dead) {
        applyBleed(t, res.dmg, 5, allyHasMastery(ally, 'k_dualaxe'), _dpsAllySrc(ally));
    }
    if (getWeaponTags(wpnInst.id).includes('\u55ae\u624b\u920d\u5668') && t.curHp > 0 && !t._dead && !ally.classicMode) {   
        t._bluntShow = state.ticks + 30;
        if (!t._bluntDelayed) {
            if (t._atkCd === undefined) t._atkCd = Math.max(1, Math.floor((t.atkSpd || 2) * 10));
            t._atkCd += window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.bluntTicks(wpn) : 10;  
            t._bluntDelayed = true;
        }
        wearHardSkin(t, wpnInst.id, false, true);   
    }
    if (res.heavy && wpn.eff === 'cleave' && !ally.classicMode) {   
        if (!(ally._cleaveTicks > 0)) logCombat(`<span class="text-teal-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011\u6d41\u66a2\u7684\u624b\u611f\uff0c\u653b\u901f\u63d0\u5347\uff01</span>`, 'player');
        ally._cleaveTicks = window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.cleaveDuration(wpn,allyHasMastery(ally,'k_cleave')?40:20) : (allyHasMastery(ally,'k_cleave')?40:20);     
    }
    if (ally._setWhiteBird5 && t.curHp > 0 && !t._dead) { if (!t.st) t.st = newMobStatus(); t.st.fragile = 30; }   
    
    if (wpn.onHitCastSkill && t.curHp > 0 && !t._dead && state.ticks >= (ally._onHitCastCd || 0)) { ally._onHitCastCd = state.ticks + ((wpn.onHitCastSkill.cdSec || 5) * 10); allyProcFreeMagicSkill(ally, t, wpn.onHitCastSkill.skId, capWpnEn(wpnInst.en || 0), false, wpn); }
}




function allyReflectOnHit(ally, mob, dmgTaken, isMagic) {
    if (!ally || !mob || mob.curHp <= 0 || (dmgTaken || 0) <= 0) return;
    let b = ally.buffs || {};
    let _fm = fragileMult(mob);
    if (b.sk_illu_pain > 0 && mob.curHp > 0) {   
        let _rf = Math.max(1, Math.floor((window.__afkPainRf ? window.__afkPainRf(ally, dmgTaken, mob) : dmgTaken) * _fm));  
        logCombat(`<span class="font-bold" style="color:#f472b6;">\u3010\u5354\u529b·${ally._allyName}·\u75bc\u75db\u7684\u6b61\u6109\u3011</span>\u75db\u695a\u5316\u70ba\u53cd\u64ca\uff0c\u5c0d <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u9020\u6210 ${_rf} \u9ede\u50b7\u5bb3\u3002`, 'magic');
        _allyDamageMob(ally, mob, _rf, 'magic');
    }
    if (b.sk_dragon_deadlybody > 0 && mob.curHp > 0 && Math.random() < 0.23) {   
        let _rf = Math.max(1, Math.floor(dmgTaken * _fm));
        logCombat(`<span class="font-bold" style="color:#fca5a5;">\u3010\u5354\u529b·${ally._allyName}·\u81f4\u547d\u8eab\u8ec0\u3011</span>\u53cd\u9707 <span class="${getMobColor(mob.lv)}">${mob.n}</span> ${_rf} \u9ede\u50b7\u5bb3\u3002`, 'magic');
        _allyDamageMob(ally, mob, _rf, 'magic');
    }
    { let _titanSk = isMagic ? 'sk_warrior_titan_magic' : 'sk_warrior_titan_rock';   
      if (ally.skills && ally.skills.includes(_titanSk) && mob.curHp > 0 && (ally.curHp || 0) < (ally.mhp || 1) * ((ally.cls === 'warrior' && allyHasMastery(ally, 'k_rebound')) ? 0.8 : 0.4)) {
        let _tr = Math.max(1, Math.floor(dmgTaken * _fm));
        logCombat(`<span class="font-bold" style="color:#d6d3d1;">\u3010\u5354\u529b·${ally._allyName}·\u6cf0\u5766\u3011</span>\u53cd\u5f48 <span class="${getMobColor(mob.lv)}">${mob.n}</span> ${_tr} \u9ede\u50b7\u5bb3\u3002`, 'magic');
        _allyDamageMob(ally, mob, _tr, 'magic');
      } }
    if (isMagic && b.sk_elf_mirror > 0 && mob.curHp > 0 && Math.random() * 100 < ((ally.d && ally.d.wis) || 0)) {   
        let _mrr = Math.max(1, Math.floor(dmgTaken));
        logCombat(`<span class="font-bold" style="color:#a5f3fc;">\u3010\u5354\u529b·${ally._allyName}·\u93e1\u53cd\u5c04\u3011</span>\u5c07 ${_mrr} \u9ede\u9b54\u6cd5\u50b7\u5bb3\u53cd\u5c04\u56de <span class="${getMobColor(mob.lv)}">${mob.n}</span>\u3002`, 'magic');
        _allyDamageMob(ally, mob, _mrr, 'magic');
    }
}


function _allyStrikeWithIllu(ally, mob, opts) {
    let a = teamIlluAura(ally);   
    if (!a) return allyStrikeRoll(ally, mob, opts);
    let b = { ed: ally.d.extraDmg || 0, eh: ally.d.extraHit || 0, md: ally.d.magicDmg || 0, mel: ally.d.meleeDmg || 0 };   
    ally.d.extraDmg = b.ed + a.ed; ally.d.extraHit = b.eh + a.eh; ally.d.magicDmg = b.md + a.md; ally.d.meleeDmg = b.mel + (a.mel || 0);
    try { return allyStrikeRoll(ally, mob, opts); }
    finally { ally.d.extraDmg = b.ed; ally.d.extraHit = b.eh; ally.d.magicDmg = b.md; ally.d.meleeDmg = b.mel; }
}
function allyReactCounter(mob, blocked, allies = GiranPartyView.combatAllies()) {
    allies.forEach(ally => {
        if (!ally || !ally.eq || !ally.eq.wpn) return;
        if (ally.classicMode) return;   
        if (!mob || mob._dead || mob.curHp <= 0) return;   
        if (!(getWeaponTags(ally.eq.wpn.id).includes('\u55ae\u624b\u528d') || (ally.buffs && ally.buffs.sk_counter_barrier > 0 && DB.items[ally.eq.wpn.id] && DB.items[ally.eq.wpn.id].w2h))) return;   
        if (getWeaponTags(ally.eq.wpn.id).includes('\u6b66\u58eb\u5200') && !(ally.eq.shield && !_isArmguard(ally.eq.shield))) return;   
        let _ctr = allyHasMastery(ally, 'k_counter');   
        if (!_ctr && Math.random() >= (blocked ? 1 : 0.50)) return;
        let res = _allyStrikeWithIllu(ally, mob, { forceHit: true, noHeavy: true, mult: _ctr ? 0.65 : 0.50, forceCrit: _ctr });   
        if (ally.buffs && ally.buffs.sk_counter_barrier > 0 && getWeaponTags(ally.eq.wpn.id).includes('\u55ae\u624b\u528d')) res.dmg = Math.max(1, Math.floor(res.dmg * 2));   
        if (ally.buffs && ally.buffs.sk_counter_barrier > 0 && DB.items[ally.eq.wpn.id] && DB.items[ally.eq.wpn.id].counterBarrierX2) res.dmg = Math.max(1, Math.floor(res.dmg * 2));   
        logCombat(`<span class="font-bold" style="color:#fbbf24;text-shadow:0 0 6px #f59e0b;">\u3010\u5354\u529b·${ally._allyName}·\u53cd\u64ca\u3011</span>\u5c0d <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u9020\u6210 ${res.dmg} \u9ede\u50b7\u5bb3${res.crit?'\uff08\u7206\u64ca!\uff09':''}\u3002`, 'player');
        if (_ctr) wearHardSkin(mob, null, false, false, true);   
        _allyDamageMob(ally, mob, res.dmg, getWpnEle(ally.eq.wpn, DB.items[ally.eq.wpn.id], ally));
    });
}

function allyReactIai(mob, blocked, allies = GiranPartyView.combatAllies()) {
    allies.forEach(ally => {
        if (!ally || !ally.eq || !ally.eq.wpn || (ally.eq.shield && !_isArmguard(ally.eq.shield))) return;
        if (ally.classicMode) return;   
        if (!mob || mob._dead || mob.curHp <= 0) return;
        if (!getWeaponTags(ally.eq.wpn.id).includes('\u6b66\u58eb\u5200')) return;
        let _iai = allyHasMastery(ally, 'k_counter');   
        if (!_iai && Math.random() >= 0.50) return;
        let _wIaiCrit = !!(DB.items[ally.eq.wpn.id] && DB.items[ally.eq.wpn.id].iaiCrit);   
        let res = _allyStrikeWithIllu(ally, mob, { forceHit: true, forceCrit: _iai || _wIaiCrit });   
        if (_iai) res.dmg = Math.max(1, Math.floor(res.dmg * 1.3));
        if (ally.buffs && ally.buffs.sk_counter_barrier > 0 && getWeaponTags(ally.eq.wpn.id).includes('\u6b66\u58eb\u5200')) res.dmg = Math.max(1, Math.floor(res.dmg * 2));   
        let mark = (res.heavy && res.crit) ? '\u6703\u5fc3\u4e00\u64ca' : (res.crit ? '\u7206\u64ca' : (res.heavy ? '\u91cd\u64ca' : ''));
        logCombat(`<span class="font-bold" style="color:#a5f3fc;text-shadow:0 0 6px #06b6d4;">\u3010\u5354\u529b·${ally._allyName}·\u5c45\u5408\u3011</span>\u5c0d <span class="${getMobColor(mob.lv)}">${mob.n}</span> \u9020\u6210 ${res.dmg} \u9ede\u50b7\u5bb3${mark?'\uff08'+mark+'!\uff09':''}\u3002`, 'player');
        wearHardSkin(mob, null, res.heavy, false, _iai);   
        _allyDamageMob(ally, mob, res.dmg, getWpnEle(ally.eq.wpn, DB.items[ally.eq.wpn.id], ally));
    });
}


let _allyInTriple = false;   
let _allyTripleFhmUsed = false;   
function allyTripleShot(ally) {
    logCombat(`<span class="text-sky-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u65bd\u653e \u4e09\u91cd\u77e2\uff01`, 'player');
    _allyInTriple = true;
    _allyTripleFhmUsed = false;
    try {
        for (let h = 0; h < 3; h++) {
            let t = getTarget(); if (!t || t.curHp <= 0) break;
            allyAttackOnce(ally, h * 90);   
        }
    } finally { _allyInTriple = false; }
    allyRapidfire(ally);
}

function allyElfAct(ally) {
    let t = getTarget(); if (!t || t.curHp <= 0) return false;
    let d = ally.d || {};
    let sk = DB.skills[ally._atkSkill];
    if (ally._atkSkill === 'sk_elf_triple' && sk) {
        
        let wpn = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
        let hasBow = !!(wpn && wpn.isBow);
        let cost = Math.max(1, Math.ceil((sk.mp||0) * (1 - (d.mpReduce||0)/100)));
        if (ally._setApprentice5 && (ally.mp||0) < (ally.mmp||0) * 0.3) cost = Math.max(1, Math.ceil(cost / 2));   
        if (hasBow && (ally.mp||0) >= cost) { ally.mp -= cost; allyManaMasteryRefund(ally, cost); allyTripleShot(ally); return true; }
    } else if (sk && sk.type === 'atk' && sk.dmgType !== 'physical' && (sk.dmgDice || sk.multiDmg)) {
        
        let cost = Math.max(1, Math.ceil((sk.mp||0) * (1 - (d.mpReduce||0)/100)));
        if (ally._setApprentice5 && (ally.mp||0) < (ally.mmp||0) * 0.3) cost = Math.max(1, Math.ceil(cost / 2));   
        if (allyHasMastery(ally, 'e_magic') && sk.ele && sk.ele !== 'none' && sk.ele === ally.elfEle) cost = Math.max(1, Math.ceil(cost * 0.5));   
        if ((ally.mp||0) >= cost) { ally.mp -= cost; allyManaMasteryRefund(ally, cost); allyCastMagic(ally, sk); return true; }
    } else if (sk && sk.type === 'atk' && (sk.status || sk.instakill)) {
        if (allyCastNonDamage(ally, sk)) return true;   
    }
    
    allyAttackOnce(ally);
    allyRapidfire(ally);
    return false;
}

function allyDarkAct(ally) {
    let t = getTarget(); if (!t || t.curHp <= 0) return false;
    if (ally._atkSkill === 'sk_dark_armorbreak') {
        let sk = DB.skills['sk_dark_armorbreak']; let d = ally.d || {};
        let cost = Math.max(1, Math.ceil(((sk && sk.mp) || 0) * (1 - (d.mpReduce || 0) / 100)));
        if (allyHasMastery(ally, 'i_mana')) cost *= 2;   
        cost = _allyWpnFullHpMpHalf(ally, cost);   
        if (ally._setApprentice5 && (ally.mp || 0) < (ally.mmp || 0) * 0.3) cost = Math.max(1, Math.ceil(cost / 2));   
        if (sk && sk.status && !(t.st && t.st[sk.status.kind] > 0) && (ally.mp || 0) >= cost) {
            ally.mp -= cost; allyManaMasteryRefund(ally, cost);
            logCombat(`<span class="text-emerald-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u65bd\u653e ${sk.n}\uff0c\u6495\u88c2 <span class="${getMobColor(t.lv)}">${t.n}</span> \u7684\u9632\u8b77\uff01\uff08\u53d7\u50b7\u63d0\u9ad8\uff0c\u6301\u7e8c ${sk.status.dur||8} \u79d2\uff09`, 'magic');
            let _sv = player; player = ally; try { applyMobStatus(t, sk.status, sk.n); } finally { player = _sv; }   
            return true;
        }
    } else if (ally._atkSkill === 'sk_dark_crit') {
        
        let _dcWpn = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
        let _wingDouble = !!(_dcWpn && _dcWpn.darkCritMorph === 'flywing_double');
        if ((_wingDouble && (ally.mp || 0) >= 12) || (!_wingDouble && (ally.mmp || 0) > 0 && (ally.mp || 0) >= (ally.mmp || 0))) return allyDarkCrit(ally, t) !== false;
    } else {
        let _sk = DB.skills[ally._atkSkill]; let d = ally.d || {};
        if (_sk && _sk.type === 'atk' && _sk.dmgType !== 'physical' && (_sk.dmgDice || _sk.multiDmg)) {
            
            let cost = Math.max(1, Math.ceil((_sk.mp || 0) * (1 - (d.mpReduce || 0) / 100)));
            if (allyHasMastery(ally, 'i_mana')) cost *= 2;   
        cost = _allyWpnFullHpMpHalf(ally, cost);   
            if (ally._setApprentice5 && (ally.mp || 0) < (ally.mmp || 0) * 0.3) cost = Math.max(1, Math.ceil(cost / 2));   
            if ((ally.mp || 0) >= cost) { ally.mp -= cost; allyManaMasteryRefund(ally, cost); allyCastMagic(ally, _sk); return true; }
        } else if (_sk && _sk.type === 'atk' && (_sk.status || _sk.instakill) && allyCastNonDamage(ally, _sk)) return true;   
    }
    allyAttackOnce(ally);
    allyRapidfire(ally);   
    return false;
}

function allyKnightAct(ally) {
    let t = getTarget(); if (!t || t.curHp <= 0) { allyAttackOnce(ally); allyRapidfire(ally); return false; }   
    let sk = DB.skills[ally._atkSkill];
    let d = ally.d || {};
    if (sk && sk.type === 'atk') {
        if (sk.dmgType === 'physical') {
            if (allyCastPhysicalSkill(ally, sk)) return true;                              
        } else if (sk.dmgDice || sk.multiDmg) {
            let cost = Math.max(1, Math.ceil((sk.mp || 0) * (1 - (d.mpReduce || 0) / 100)));   
            if (allyHasMastery(ally, 'i_mana')) cost *= 2;   
        cost = _allyWpnFullHpMpHalf(ally, cost);   
            if (ally._setApprentice5 && (ally.mp || 0) < (ally.mmp || 0) * 0.3) cost = Math.max(1, Math.ceil(cost / 2));   
            if ((ally.mp || 0) >= cost) { ally.mp -= cost; allyManaMasteryRefund(ally, cost); allyCastMagic(ally, sk); return true; }
        } else if (sk.status || sk.instakill) {
            if (allyCastNonDamage(ally, sk)) return true;                                  
        }
    }
    allyAttackOnce(ally);
    allyRapidfire(ally);   
    return false;
}

function allyWarriorAct(ally) {
    let t = getTarget(); if (!t || t.curHp <= 0) { allyAttackOnce(ally); allyRapidfire(ally); return false; }   
    let sk = DB.skills[ally._atkSkill];
    let d = ally.d || {};
    if (sk && sk.type === 'atk' && sk.roarFixed) {                                          
        let targets = (window.giranArea||((w,l)=>l))(ally, mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead), 'basic');
        if (targets.length) {
            let cost = Math.max(1, Math.ceil((sk.mp || 0) * (1 - (d.mpReduce || 0) / 100)));
            if (allyHasMastery(ally, 'i_mana')) cost *= 2;   
        cost = _allyWpnFullHpMpHalf(ally, cost);   
            if (ally._setApprentice5 && (ally.mp || 0) < (ally.mmp || 0) * 0.3) cost = Math.max(1, Math.ceil(cost / 2));   
            if ((ally.mp || 0) >= cost) {
                ally.mp -= cost; allyManaMasteryRefund(ally, cost);
                let base = 50 + Math.max(0, (ally.lv || 1) - 30);
                targets.forEach(m => { if (!m || m.curHp <= 0 || m._dead) return; let dmg = Math.max(1, Math.floor(base * fragileMult(m))); dmg = Math.max(1, Math.floor(dmg * royalAllyMult()));     m.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,m,dmg,{nativeRefund:'full',kind:'magic'}):dmg));     if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(ally, m, dmg); m.justHit = 'magic'; mobWake(m); if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(m, dmg, 'magic', ally); });   
                logCombat(`<span class="font-bold" style="color:#fca5a5;text-shadow:0 0 6px #dc2626;">\u3010\u5354\u529b·${ally._allyName}·\u5486\u54ee\u3011</span>\u5486\u54ee\u9707\u61fe\u5168\u5834\uff0c\u5c0d\u6240\u6709\u6575\u4eba\u9020\u6210\u7d04 ${base} \u9ede\u56fa\u5b9a\u50b7\u5bb3\u3002`, 'player-special');   
                targets.forEach(m => { if (m && m.curHp <= 0 && !m._dead) { let i = mapState.mobs.findIndex(x => x && x.uid === m.uid); if (i !== -1) killMob(i); } });
                renderMobs();
                return true;
            }
        }
    } else if (sk && sk.type === 'atk' && sk.dmgType !== 'physical' && (sk.dmgDice || sk.multiDmg)) {
        
        let cost = Math.max(1, Math.ceil((sk.mp || 0) * (1 - (d.mpReduce || 0) / 100)));
        if (allyHasMastery(ally, 'i_mana')) cost *= 2;   
        cost = _allyWpnFullHpMpHalf(ally, cost);   
        if (ally._setApprentice5 && (ally.mp || 0) < (ally.mmp || 0) * 0.3) cost = Math.max(1, Math.ceil(cost / 2));   
        if ((ally.mp || 0) >= cost) { ally.mp -= cost; allyManaMasteryRefund(ally, cost); allyCastMagic(ally, sk); return true; }
    } else if (sk && sk.type === 'atk' && (sk.status || sk.instakill)) {
        if (allyCastNonDamage(ally, sk)) return true;   
    }
    allyAttackOnce(ally);
    allyRapidfire(ally);   
    return false;
}


let _allyRoyalFreeCast = false;
function allyRoyalFreeCast(ally) {
    let sk = DB.skills[ally && ally._atkSkill];
    if (!sk || sk.type !== 'atk') return;
    _allyRoyalFreeCast = true;
    try {
        if (sk.dmgType !== 'physical' && (sk.dmgDice || sk.multiDmg)) allyCastMagic(ally, sk);   
        else if (sk.status || sk.instakill) allyCastNonDamage(ally, sk);                          
    } finally { _allyRoyalFreeCast = false; }
}

function allyRoyalAct(ally) {
    let t = getTarget(); if (!t || t.curHp <= 0) { allyAttackOnce(ally); allyRapidfire(ally); return false; }   
    let sk = DB.skills[ally._atkSkill];
    let d = ally.d || {};
    if (sk && sk.type === 'atk' && sk.callAllies) {                                          
        let allies = GiranPartyView.combatAllies().filter(a => a && a.curHp > 0);
        let cost = Math.max(1, Math.ceil((sk.mp || 0) * (1 - (d.mpReduce || 0) / 100)));
        if (allyHasMastery(ally, 'i_mana')) cost *= 2;   
        cost = _allyWpnFullHpMpHalf(ally, cost);   
        if (allyHasMastery(ally, 'k_royal_pledge')) cost = Math.ceil(cost / 2);              
        if (ally._setApprentice5 && (ally.mp || 0) < (ally.mmp || 0) * 0.3) cost = Math.max(1, Math.ceil(cost / 2));   
        if (allies.length && (ally.mp || 0) >= cost) {
            ally.mp -= cost; allyManaMasteryRefund(ally, cost);
            logCombat(`<span class="text-amber-300 font-bold">\u3010\u5354\u529b·${ally._allyName}·\u547c\u559a\u76df\u53cb\u3011</span>\u865f\u53ec\u76df\u53cb\u4e00\u540c\u51fa\u64ca\uff01`, 'player-special');   
            allies.forEach(a => { try { allyAttackOnce(a); } catch(e){} });                 
            return true;
        }
    } else if (sk && sk.type === 'atk' && sk.dmgType !== 'physical' && (sk.dmgDice || sk.multiDmg)) {
        
        let cost = Math.max(1, Math.ceil((sk.mp || 0) * (1 - (d.mpReduce || 0) / 100)));
        if (allyHasMastery(ally, 'i_mana')) cost *= 2;   
        cost = _allyWpnFullHpMpHalf(ally, cost);   
        if (ally._setApprentice5 && (ally.mp || 0) < (ally.mmp || 0) * 0.3) cost = Math.max(1, Math.ceil(cost / 2));   
        if ((ally.mp || 0) >= cost) { ally.mp -= cost; allyManaMasteryRefund(ally, cost); allyCastMagic(ally, sk); return true; }
    } else if (sk && sk.type === 'atk' && (sk.status || sk.instakill)) {
        if (allyCastNonDamage(ally, sk)) return true;   
    }
    allyAttackOnce(ally);
    allyRapidfire(ally);   
    return false;
}


function allyDragonAct(ally) {
    let t = getTarget(); if (!t || t.curHp <= 0) { allyAttackOnce(ally); allyRapidfire(ally); return false; }   
    let sk = DB.skills[ally._atkSkill];
    if (sk && sk.type === 'atk') {
        let _hpCost = sk.hpCost || 0;
        
        let _safePct = Math.max(allyHpSkillPct(ally) || 0, 25);
        let _aboveSafe = (_hpCost <= 0) || ((ally.curHp || 0) > (ally.mhp || 1) * _safePct / 100);
        if (_aboveSafe) {
            let _cast = false;
            if (sk.dmgDice || sk.multiDmg) { allyCastMagic(ally, sk); _cast = true; }   
            else if (sk.slaughter) { _cast = allyCastSlaughter(ally, sk); }              
            else if (sk.fixedStatus) { _cast = allyCastFixedStatus(ally, sk); }          
            else if (sk.dmgType === 'physical') { _cast = allyCastPhysicalSkill(ally, sk); }
            else if (sk.status || sk.instakill) { _cast = allyCastNonDamage(ally, sk); }
            if (_cast) { if (_hpCost > 0) ally.curHp = Math.max(1, (ally.curHp || 0) - _hpCost); if (ally._setDragonblood3 && _hpCost > 0) { if (!ally.buffs) ally.buffs = {}; ally.buffs.sk_set_dragonscion = 100; }     return true; }
        }
    }
    allyAttackOnce(ally);
    allyRapidfire(ally);   
    return false;
}

function allyIllusionAct(ally) {
    let t = getTarget(); if (!t || t.curHp <= 0) { allyAttackOnce(ally); allyRapidfire(ally); return false; }   
    let sk = DB.skills[ally._atkSkill]; let d = ally.d || {};
    if (sk && sk.type === 'atk') {
        if (sk.tagReq && !mobHasTag(t, sk.tagReq)) { allyAttackOnce(ally); return false; }   
        if (sk.mpDmgPct) {                                          
            if (allyCastMpDmg(ally, sk)) return true;
        } else if (sk.magScale) {                                   
            if (allyCastCrush(ally, sk)) return true;
        } else if (sk.weaponDmg || sk.dmgType === 'physical') {     
            if (allyCastPhysicalSkill(ally, sk)) return true;
        } else if (sk.dmgDice || sk.multiDmg) {                     
            let cost = (sk.mp || 0) > 0 ? Math.max(1, Math.ceil(sk.mp * (1 - (d.mpReduce || 0) / 100))) : 0;
            if (allyHasMastery(ally, 'i_mana')) cost *= 2;   
        cost = _allyWpnFullHpMpHalf(ally, cost);   
            if (cost > 0 && ally._setApprentice5 && (ally.mp || 0) < (ally.mmp || 0) * 0.3) cost = Math.max(1, Math.ceil(cost / 2));   
            if ((ally.mp || 0) >= cost) { ally.mp -= cost; allyManaMasteryRefund(ally, cost); allyCastMagic(ally, sk); return true; }
        } else if (sk.status || sk.instakill) {                     
            if (allyCastNonDamage(ally, sk)) return true;
        }
    }
    allyAttackOnce(ally);
    allyRapidfire(ally);   
    return false;
}




function _allyWpnFullHpMpHalf(ally, cost) {
    let w = (ally && ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
    if (w && w.fullHpMpHalf && (ally.curHp || 0) >= (ally.mhp || 1)) return Math.max(1, Math.ceil(cost / 2));
    return cost;
}
function allyManaMasteryRefund(ally, spent) {
    if (!spent || spent <= 0 || !allyHasMastery(ally, 'i_mana')) return;
    let give = Math.max(1, Math.floor(spent * 0.10));
    if (player && (player.mmp || 0) > 0 && !player.dead) player.mp = Math.min(player.mmp, (player.mp || 0) + give);
    GiranPartyView.combatAllies().forEach(a => { if (a && a !== ally && !a._downed && (a.mmp || 0) > 0) a.mp = Math.min(a.mmp, (a.mp || 0) + give); });
}

function _allyIllusionMagicDmg(ally, dmg, recoverMp) {
    if (!ally || dmg <= 0) return dmg;
    if (ally._setIllusion2 && recoverMp !== false) { let r = Math.floor((ally.lv || 1) / 10); if (r > 0) ally.mp = Math.min(ally.mmp || 0, (ally.mp || 0) + r); }
    if (ally._setIllusion5) dmg = dmg * 2;
    return dmg;
}
function allyCubeTick(ally) {
    if (!ally || ally.dead || !state.running || ally.cls !== 'illusion' || !ally.skills) return;
    if (mapState.current && mapState.current.startsWith('town_')) return;   
    ally._cubeCd = ally._cubeCd || {};
    ally.skills.forEach(sid => {
        let sk = DB.skills[sid];
        if (!sk || !sk.cube) return;   
        if (sid !== 'sk_illu_cube_harmony' && !_mercAutoOn(ally, sid)) return;   
        if (sid === 'sk_illu_cube_harmony') {   
            if (ally._convertSkill !== 'sk_illu_cube_harmony') return;   
            let _cHpc = sk.hpCost || 0;
            if (_cHpc > 0) {   
                let _sp = Math.max(allyHpSkillPct(ally) || 0, 25);
                if ((ally.curHp || 0) <= (ally.mhp || 1) * _sp / 100) return;
                ally._cubeHpCd = ally._cubeHpCd || {};
                if ((ally._cubeHpCd[sid] = (ally._cubeHpCd[sid] || 0) - 1) <= 0) { ally._cubeHpCd[sid] = (sk.dur || 20) * 10; ally.curHp = Math.max(1, (ally.curHp || 0) - _cHpc); }
            } else { let _hs = allyHpSkillPct(ally); if (_hs > 0 && (ally.curHp || 0) <= (ally.mhp || 1) * _hs / 100) return; }   
        }
        if ((ally._cubeCd[sid] = (ally._cubeCd[sid] || sk.cube.iv) - 1) > 0) return;
        ally._cubeCd[sid] = sk.cube.iv;
        let c = sk.cube;
        if (c.kind === 'mp') { ally.mp = Math.min(ally.mmp || 0, (ally.mp || 0) + (c.val || 5)); return; }   
        if (c.kind === 'dmgmp') {   
            teamRecoverMp(c.val || 5);   
            let t = getTarget();
            if (t && t.curHp > 0 && !t._dead) {
                let dd = Math.max(1, Math.floor(summonElementDamage(c.dice, c.ele || 'none', t, ally.d.magicDmg || 0, magicDamageCoef(ally.d, magicAttrDefense(t, c.ele || 'none'), sk.tier)) * illuLvMult(ally) * wpnEnFinalMult(ally.eq && ally.eq.wpn)));   
                dd = Math.max(1, Math.floor(dd * royalAllyMult()));   
                dd = _allyIllusionMagicDmg(ally, dd);   
                t.curHp -= (dd=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,dd,{kind:'dot'}):dd));   t.justHit = (c.ele && c.ele !== 'none') ? c.ele : 'magic'; mobWake(t);
                logCombat(`<span class="text-emerald-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u7684\u3010${sk.n}\u3011\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${dd} \u9ede\u50b7\u5bb3\u3002`, 'dot', 'mercenary');   
                if (t.curHp <= 0) { let i = mapState.mobs.findIndex(x => x && x.uid === t.uid); if (i !== -1) killMob(i); }   
                renderMobs();
            }
            return;
        }
        let live = (window.giranArea||((w,l)=>l))(ally, mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead), 'magic');
        if (!live.length) return;
        if (c.kind === 'dmg') {
            let txt = [];
            live.forEach((m, i) => { let dd = Math.max(1, Math.floor(summonElementDamage(c.dice, c.ele || 'none', m, ally.d.magicDmg || 0, magicDamageCoef(ally.d, magicAttrDefense(m, c.ele || 'none'), sk.tier)) * illuLvMult(ally) * wpnEnFinalMult(ally.eq && ally.eq.wpn))); dd = Math.max(1, Math.floor(dd * royalAllyMult()));     dd = _allyIllusionMagicDmg(ally, dd, i === 0); m.curHp -= (dd=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,m,dd,{kind:'dot'}):dd)); m.justHit = (c.ele && c.ele !== 'none') ? c.ele : 'magic'; mobWake(m); txt.push(dd); });   
            logCombat(`<span class="text-emerald-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u7684\u3010${sk.n}\u3011\u5c0d\u5168\u9ad4\u9020\u6210 ${txt.join('\u3001')} \u9ede\u50b7\u5bb3\u3002`, 'dot', 'mercenary');   
            live.forEach(m => { if (m.curHp <= 0) { let i = mapState.mobs.findIndex(x => x && x.uid === m.uid); if (i !== -1) killMob(i); } });   
            renderMobs();
        } else {   
            let _sv = player; player = ally;
            try {
                if (c.kind === 'slow') live.forEach(m => applyMobStatus(m, { kind: 'slow', pbase: 150, dur: 4 }, sk.n));
                else if (c.kind === 'mrdown') { let t = getTarget(); if (t && t.curHp > 0) applyMobStatus(t, { kind: 'mrhalf', pbase: 200, dur: c.dur || 4 }, sk.n); }
            } finally { player = _sv; }
        }
    });
}


function allyStormTick(ally, sk, noMageBonus) {
    if (!ally || ally.dead || !sk || !state.running) return;
    let targets = (window.giranArea||((w,l)=>l))(ally, mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead), 'magic');
    if (!targets.length) return;
    let d = ally.d || {};
    let mageDmgMult = 1.0;
    let dice = sk.dmgDice || [1, 10];
    let canFreeze = (sk.freezeHitOff !== undefined);
    let glow = STORM_ELE_GLOW[sk.ele] || STORM_ELE_GLOW.none;
    let wpnMult = wpnEnFinalMult(ally.eq && ally.eq.wpn);   
    let dmgLog = [], frozeLog = [];
    targets.forEach((t, _illusionIdx) => {
        if (t.curHp <= 0) return;
        let isCrit = Math.random() * 100 < (d.magicCrit || 0);
        let critMult = isCrit ? (1 + (d.magicCritDmg || 0) / 100) : 1.0;
        let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
        let mrFactor = mrMult(effMr);
        let baseRoll = sk.multiDmg ? sk.multiDmg.reduce((s, seg) => s + roll(seg[0], seg[1]), 0) : roll(dice[0], dice[1]);   
        let spCoef = magicDamageCoef(d, magicAttrDefense(t, sk.ele || 'none'), sk.tier);
        let core = magicBaseDamage(baseRoll, d, sk.dmgBase || 0, true) * spCoef * critMult;
        let dmg = Math.floor(core * mrFactor);
        dmg = Math.max(1, dmg);
        dmg = Math.floor(dmg * mageDmgMult);
        dmg = Math.max(1, Math.floor(dmg * allyRlFuryMult(ally)));   
        dmg = Math.max(1, Math.floor(dmg * fragileMult(t) * wpnMult));   
        dmg = Math.max(1, Math.floor(dmg * elementCounterMult(sk.ele, t.e)));   
        if (sk.n === '\u706b\u7262' && ally.eq && ally.eq.armor && (DB.items[ally.eq.armor.id] || {}).firePrisonMult) dmg = Math.max(1, Math.floor(dmg * DB.items[ally.eq.armor.id].firePrisonMult));   
        dmg = Math.max(1, Math.floor(dmg * royalAllyMult()));   
        dmg = _allyIllusionMagicDmg(ally, dmg, _illusionIdx === 0);   
        t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,dmg,{kind:'dot'}):dmg));   if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(ally, t, dmg); t.justHit = (sk.ele && sk.ele !== 'none') ? sk.ele : 'magic'; mobWake(t);
        dmgLog.push(`<span class="${getMobColor(t.lv)}">${t.n}</span> ${dmg}${isCrit ? '(\u7206)' : ''}`);
        if (t.curHp <= 0) {
            let ri = mapState.mobs.findIndex(x => x && x.uid === t.uid); if (ri !== -1) killMob(ri);   
        } else if (canFreeze && !(t.boss && BOSS_IMMUNE.includes('freeze'))) {
            let _sv = player; player = ally; let _hit = false;   
            try { _hit = abnormalMagicHit(t, 20, sk.freezeHitOff); } finally { player = _sv; }
            if (_hit) { if (!t.st) t.st = newMobStatus(); t.st.freeze = 60; frozeLog.push(`<span class="${getMobColor(t.lv)}">${t.n}</span>`); }
        }
    });
    if (dmgLog.length) logCombat(`<span class="font-bold" style="color:${glow};">\u3010\u5354\u529b·${ally._allyName}\u3011${sk.n}</span> ${dmgLog.join('\u3001')}`, 'dot', 'mercenary');
    if (frozeLog.length) logCombat(`<span class="text-sky-300 font-bold">${ally._allyName} \u7684 ${sk.n}</span> \u51b0\u51cd\u4e86 ${frozeLog.join('\u3001')}\uff01`, 'magic', 'mercenary');
    if (!state.ff) renderMobs();
}

function allyCastCrush(ally, sk) {
    if(window.GiranCombat && !GiranCombat.permits(ally,getTarget(),'basic'))return;
    let t = getTarget(); if (!t || t.curHp <= 0) return false;
    let d = ally.d || {};
    let cost = (sk.mp || 0) > 0 ? Math.max(1, Math.ceil(sk.mp * (1 - (d.mpReduce || 0) / 100))) : 0;
    if (allyHasMastery(ally, 'i_mana')) cost *= 2;   
        cost = _allyWpnFullHpMpHalf(ally, cost);   
    if ((ally.mp || 0) < cost) return false;
    ally.mp -= cost; allyManaMasteryRefund(ally, cost);
    
    if (sk.instakill) {
        let _sv = player; player = ally; let _ok = false;
        try { let _idx = mapState.mobs.findIndex(m => m && m.uid === t.uid); if (_idx !== -1 && tryInstakill(t, sk.instakill, sk.n, _idx, true)) _ok = true; } finally { player = _sv; }
        if (_ok) { let _i = mapState.mobs.findIndex(m => m && m.uid === t.uid); if (_i !== -1) killMob(_i); renderMobs(); return true; }
    }
    let wpn = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
    let dice = wpn ? (t.s === 'L' ? wpn.dmgL : wpn.dmgS) : 2;
    let enB = (wpn && ally.eq.wpn) ? enhanceWpnBonus(ally.eq.wpn.en).dmg : 0;   
    let _rng = !!(wpn && (wpn.isBow || wpn.ranged));
    let _dmgB = _rng ? (d.rangedDmg || 0) : (d.meleeDmg || 0);
    let _base = roll(1, dice) + _dmgB + enB + (sk.weaponFlat || 0);
    let dmg = Math.max(1, Math.floor(magicBaseDamage(_base, d, 0, true) * magicDamageCoef(d, magicAttrDefense(t, getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally)), sk.tier))) + (sk.flatBonus || 0);   
    dmg = Math.max(1, Math.floor(dmg * fragileMult(t) * illuLvMult(ally) * wpnEnFinalMult(ally.eq && ally.eq.wpn)));   
    dmg = Math.max(1, Math.floor(dmg * wpnEleMult(elementCounterMult(getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally), t.e), ally, ally.eq ? ally.eq.wpn : null, t.e)));   
    dmg = Math.max(1, Math.floor(dmg * royalAllyMult()));   
    t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,dmg,{nativeRefund:'full',kind:window.AFK_CARD_COMBAT.physicalKind(ally)})  :dmg));     if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(ally, t, dmg); t.justHit = getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally); mobWake(t);
    if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(t, dmg, _rng ? 'ranged' : 'melee', ally);   
    logCombat(`<span class="text-emerald-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u65bd\u653e ${sk.n}\uff0c\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3\u3002`, 'magic');
    let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (t.curHp <= 0) { if (ri !== -1) killMob(ri); } else renderMobs();
    return true;
}

function allyCastFixedStatus(ally, sk) {
    if(window.GiranCombat && !GiranCombat.permits(ally,getTarget(),'magic'))return;
    let t = getTarget(); if (!t || t.curHp <= 0) return false;
    let fs = sk.fixedStatus; if (!fs) return false;
    if (sk.noRecastStatus && t.st && t.st[sk.noRecastStatus] > 0) return false;   
    let d = ally.d || {};
    let cost = (sk.mp || 0) > 0 ? Math.max(1, Math.ceil(sk.mp * (1 - (d.mpReduce || 0) / 100))) : 0;
    if (allyHasMastery(ally, 'i_mana')) cost *= 2;   
        cost = _allyWpnFullHpMpHalf(ally, cost);   
    if ((ally.mp || 0) < cost) return false;
    ally.mp -= cost; allyManaMasteryRefund(ally, cost);
    if (Math.random() < fs.chance && (window.__afkDebuffAllOff || typeof allyAbnormalMagicHit !== 'function' || allyAbnormalMagicHit(ally, t))) {  
        if (!t.st) t.st = newMobStatus();
        t.st[fs.kind] = (fs.dur || 16) * 10;
        logCombat(`<span class="text-sky-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u65bd\u653e ${sk.n}\uff0c<span class="${getMobColor(t.lv)}">${t.n}</span> \u9677\u5165\u4e86\u300c${STATUS_NAME[fs.kind] || sk.n}\u300d\u3002`, 'magic');
        if (!state.ff) renderMobs();
    } else {
        logCombat(`<span class="text-sky-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u65bd\u653e ${sk.n}\uff0c\u4f46\u672a\u80fd\u5f71\u97ff <span class="${getMobColor(t.lv)}">${t.n}</span>\u3002`, 'miss');
    }
    return true;
}

function allyCastSlaughter(ally, sk) {
    if(window.GiranCombat && !GiranCombat.permits(ally,getTarget(),'basic'))return;
    let t = getTarget(); if (!t || t.curHp <= 0) return false;
    let wpn = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
    if (!wpn || wpn.isBow || wpn.ranged) return false;   
    let d = ally.d || {};
    let cost = (sk.mp || 0) > 0 ? Math.max(1, Math.ceil(sk.mp * (1 - (d.mpReduce || 0) / 100))) : 0;
    if (allyHasMastery(ally, 'i_mana')) cost *= 2;   
        cost = _allyWpnFullHpMpHalf(ally, cost);   
    if ((ally.mp || 0) < cost) return false;
    ally.mp -= cost; allyManaMasteryRefund(ally, cost);
    let layers = t.weakExpose || 0, bonus = layers > 0 ? 10 * layers : 0;
    let consume = layers > 0 && !allyHasMastery(ally, 'k_weakness');   
    let _chain = allyHasMastery(ally, 'k_chainblade');
    let times = sk.hits || 3, total = 0, log = [], applied = false;
    for (let h = 0; h < times; h++) {
        if (t.curHp <= 0) break;
        let res = allyStrikeRoll(ally, t, {});
        if (!res.hit) { if (typeof vfxMiss === 'function') vfxMiss(t); log.push('Miss'); continue; }
        let dmg = res.dmg;
        if (bonus > 0) { dmg += bonus; applied = true; }   
        if (_chain && t.weakExpose > 0) dmg = Math.floor(dmg * (1 + 0.1 * Math.min(5, t.weakExpose)));   
        if (sk.hpCost && ally._setDragonblood5) dmg = Math.max(1, Math.floor(dmg * 1.2));   
        dmg = Math.max(1, Math.floor(dmg * wpnEleMult(elementCounterMult(getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally), t.e), ally, ally.eq ? ally.eq.wpn : null, t.e)));   
        dmg = Math.max(1, Math.floor(dmg * royalAllyMult()));   
        t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,dmg,{nativeRefund:'full',kind:window.AFK_CARD_COMBAT.physicalKind(ally)}):dmg));     if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(ally, t, dmg); t.justHit = getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally); total += dmg; mobWake(t);
        if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(t, dmg, 'melee', ally);   
        log.push(dmg + (res.heavy ? '(\u91cd)' : ''));
        if (t.curHp > 0) wearHardSkin(t, ally.eq && ally.eq.wpn ? ally.eq.wpn.id : null, res.heavy, false, true, ally.classicMode);
    }
    if (consume && applied) t.weakExpose = 0;
    if (total > 0) logCombat(`<span class="text-sky-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u65bd\u653e ${sk.n}\uff0c\u9023\u7e8c\u65ac\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 [${log.join(', ')}] \u5171 ${total} \u9ede\u50b7\u5bb3${bonus > 0 ? `\uff08\u5f31\u9ede\u66dd\u5149 \u6bcf\u64ca+${bonus}\uff09` : ''}\u3002`, 'player');
    else logCombat(`<span class="text-sky-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u65bd\u653e ${sk.n} \u672a\u547d\u4e2d <span class="${getMobColor(t.lv)}">${t.n}</span>\u3002`, 'miss');
    let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (t.curHp <= 0) { if (ri !== -1) killMob(ri); } else renderMobs();
    return true;
}

function allyCastMpDmg(ally, sk) {
    if(window.GiranCombat && !GiranCombat.permits(ally,getTarget(),'magic'))return;
    let t = getTarget(); if (!t || t.curHp <= 0) return false;
    let spend = Math.max(1, Math.floor((ally.mmp || 0) * sk.mpDmgPct));
    if ((ally.mp || 0) < spend) return false;
    ally.mp -= spend; allyManaMasteryRefund(ally, spend);
    let dmg = spend;
    let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
    if (t.st && (t.st.confuse > 0 || t.st.panic > 0)) effMr -= 10;   
    dmg = Math.max(1, Math.floor(magicBaseDamage(dmg, ally.d, 0, true) * magicDamageCoef(ally.d, magicAttrDefense(t, 'none'), sk.tier) * mrMult(Math.max(0, effMr))));   
    dmg = Math.max(1, Math.floor(dmg * fragileMult(t) * illuLvMult(ally) * wpnEnFinalMult(ally.eq && ally.eq.wpn)));   
    dmg = Math.max(1, Math.floor(dmg * royalAllyMult()));   
    t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,dmg,{nativeRefund:'full',kind:'magic'}):dmg));     if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(ally, t, dmg); t.justHit = 'magic'; mobWake(t);
    if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
    if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(t, dmg, 'magic', ally);   
    logCombat(`<span class="text-emerald-300 font-bold">\u3010\u5354\u529b·${ally._allyName}\u3011</span>\u65bd\u653e ${sk.n}\uff0c\u6495\u88c2 <span class="${getMobColor(t.lv)}">${t.n}</span> \u7684\u5fc3\u9748\uff0c\u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3\u3002`, 'magic');
    let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (t.curHp <= 0) { if (ri !== -1) killMob(ri); } else renderMobs();
    return true;
}
function allyFlywingDouble(ally, t) {
    if (!ally || !t || t.curHp <= 0 || ally._downed || (ally.mp || 0) < 12) return false;
    ally.mp -= 12;
    let prior = ally._forceComboRate;
    ally._forceComboRate = 100;
    let swings = 0;
    try {
        for (let i = 0; i < 2; i++) {
            if (ally._downed || !t || t._dead || t.curHp <= 0) break;
            allyAttackOnce(ally);
            swings++;
        }
    } finally {
        if (prior == null) delete ally._forceComboRate; else ally._forceComboRate = prior;
    }
    if (swings > 0) logCombat(`<span class="font-bold" style="color:#c4b5fd;text-shadow:0 0 6px #8b5cf6;">\u3010\u5354\u529b·${ally._allyName}·\u98db\u7ffc\u96d9\u9023\u3011</span>\u63ee\u51fa\u5169\u9053\u6b98\u7ffc\u822c\u7684\u65ac\u64ca\uff01`, 'player-special');
    return swings > 0;
}

function allyDarkCrit(ally, t) {
    let wpn = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
    if (wpn && wpn.darkCritMorph === 'flywing_double') return allyFlywingDouble(ally, t);
    let dice = wpn ? (t.s === 'L' ? wpn.dmgL : wpn.dmgS) : 2;
    ally.buffs = ally.buffs || {}; ally.statuses = ally.statuses || {}; ally.eq = ally.eq || {};   
    let _sv = player; player = ally; let base;
    try { base = getPhysicalDmg(dice, t, wpn, null, true, false); } finally { player = _sv; }   
    let raw = (base.dmg || 1) + mobHardSkin(t);                                                  
    let dmg = Math.max(1, Math.floor(raw * (1 + ((ally.d && ally.d.meleeCritDmg) || 0) / 100) * 10));   
    if (t.race === '\u8840\u76df') dmg *= 2;                                                              
    
    ally.mp = 0;   
    dmg = Math.max(1, Math.floor(dmg * royalAllyMult()));   
    t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(ally,t,dmg,{nativeRefund:'full',kind:window.AFK_CARD_COMBAT.physicalKind(ally)}):dmg));     t.justHit = getWpnEle(ally.eq ? ally.eq.wpn : null, wpn, ally); mobWake(t);
    if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(t, dmg, (wpn && (wpn.isBow || wpn.ranged)) ? 'ranged' : 'melee', ally);   
    logCombat(`<span class="font-bold" style="color:#f0abfc;text-shadow:0 0 8px #d946ef;">\u3010\u5354\u529b·${ally._allyName}·\u6703\u5fc3\u4e00\u64ca\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${dmg} \u9ede\u81f4\u547d\u50b7\u5bb3\uff01`, 'player-crit');
    let i = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (t.curHp <= 0) { if (i !== -1) killMob(i); } else renderMobs();
    return true;
}

function processAllyStatusTick(ally) {
    if (!ally || ally._downed) return false;
    let st = ally.statuses; if (!st) { ally.statuses = {}; return false; }
    for (let k in st) {
        if (st[k] > 0 && k !== 'poisonDmg' && k !== 'poisonTick' && k !== 'burnDmg' && k !== 'burnTick' && k !== 'scaldDmg' && k !== 'scaldTick' && k !== 'bleedDmg' && k !== 'bleedTick') { st[k]--; if(st[k]===0&&window.AFK_RELIC_DEFENSE_BRIDGE) window.AFK_RELIC_DEFENSE_BRIDGE.statusEnded(ally,k,'natural'); }  
    }
    let nm = '\u5354\u529b·' + ally._allyName;
    if (st.poison > 0 && st.poisonTick > 0 && state.ticks % st.poisonTick === 0) { { let rd=st.poisonDmg; if(window.AFK_RELIC_RUNTIME)rd=window.AFK_RELIC_RUNTIME.incoming(ally,rd,null,{kind:'dot',dotKind:'poison',direct:false}); ally.curHp-=rd; if(window.AFK_RELIC_RUNTIME)window.AFK_RELIC_RUNTIME.afterIncoming(ally,rd,null); }   if (typeof dotMpRefundTo === 'function') dotMpRefundTo(ally, st.poisonDmg); logCombat(`${nm} \u53d7\u5230\u5287\u6bd2\u50b7\u5bb3 ${st.poisonDmg} \u9ede\u3002`, 'enemy'); }   
    if (ally.curHp > 0 && st.burn > 0 && st.burnTick > 0 && state.ticks % st.burnTick === 0) { { let rd=st.burnDmg; if(window.AFK_RELIC_RUNTIME)rd=window.AFK_RELIC_RUNTIME.incoming(ally,rd,null,{kind:'dot',dotKind:'burn',direct:false}); ally.curHp-=rd; if(window.AFK_RELIC_RUNTIME)window.AFK_RELIC_RUNTIME.afterIncoming(ally,rd,null); }   if (typeof dotMpRefundTo === 'function') dotMpRefundTo(ally, st.burnDmg); logCombat(`${nm} \u53d7\u5230\u707c\u71d2\u50b7\u5bb3 ${st.burnDmg} \u9ede\u3002`, 'enemy'); }
    if (ally.curHp > 0 && st.scald > 0 && st.scaldTick > 0 && state.ticks % st.scaldTick === 0) { { let rd=st.scaldDmg; if(window.AFK_RELIC_RUNTIME)rd=window.AFK_RELIC_RUNTIME.incoming(ally,rd,null,{kind:'dot',dotKind:'scald',direct:false}); ally.curHp-=rd; if(window.AFK_RELIC_RUNTIME)window.AFK_RELIC_RUNTIME.afterIncoming(ally,rd,null); }   if (typeof dotMpRefundTo === 'function') dotMpRefundTo(ally, st.scaldDmg); logCombat(`${nm} \u53d7\u5230\u71d9\u50b7\u50b7\u5bb3 ${st.scaldDmg} \u9ede\u3002`, 'enemy'); }
    if (ally.curHp > 0 && st.bleed > 0 && st.bleedTick > 0 && state.ticks % st.bleedTick === 0) { { let rd=st.bleedDmg; if(window.AFK_RELIC_RUNTIME)rd=window.AFK_RELIC_RUNTIME.incoming(ally,rd,null,{kind:'dot',dotKind:'bleed',direct:false}); ally.curHp-=rd; if(window.AFK_RELIC_RUNTIME)window.AFK_RELIC_RUNTIME.afterIncoming(ally,rd,null); }   if (typeof dotMpRefundTo === 'function') dotMpRefundTo(ally, st.bleedDmg); logCombat(`${nm} \u53d7\u5230\u51fa\u8840\u50b7\u5bb3 ${st.bleedDmg} \u9ede\u3002`, 'enemy'); }
    if (ally.curHp <= 0) {
        ally.curHp = 0; ally._downed = true; ally._reviveCd = 150;
        logCombat(`<span class="text-amber-400 font-bold">\u5354\u529b\u50ad\u5175 ${ally._allyName} \u56e0\u6301\u7e8c\u50b7\u5bb3\u5012\u4e0b\u4e86\uff01\uff0815 \u79d2\u5f8c\u81ea\u52d5\u4f7f\u7528\u5fa9\u6d3b\u5377\u8ef8\uff0c\u6216\u7528\u8fd4\u751f\u8853\u7acb\u5373\u5fa9\u6d3b\uff0c\u6216\u56de\u6751\u514d\u8cbb\u5fa9\u6d3b\uff09</span>`, 'enemy');
        try { renderSquadPanel(); } catch (e) {}
        return true;
    }
    return false;
}


function allyAtkSkillInterval(ally, support, current) {
    return arguments.length >= 3 ? nextCastCooldown(current, ally, !!support) : castIntervalTicks(ally, !!support);
}

const allyFallbackSkill = new WeakMap();
function allyReadyAttackSkill(ally) {
    const id = ally._atkSkill;
    const skill = DB.skills[id];
    if (skill?.type !== 'atk' || ally._atkSkillCd > 0 || ally.statuses?.silence > 0 || ally.statuses?.magicseal > 0) return null;
    if (!allySkillElementOk(ally, id) || (ally.mp || 0) < (ally.mmp || 0) * allyCastMpPct(ally) / 100) return null;
    const balance = window.__afkBalance1101;
    if (balance?.cdOn(skill, ally) && balance.aoeLeft(ally, id) > 0) return null;
    if (skill.reqJustice && pvpClampAlignment(ally.alignmentValue) < PVP_ALIGN_JUSTICE) return null;
    return skill;
}
function allySkillAttackMode(ally, skill) {
    if (!skill || skill.dmgType === 'physical' || skill.weaponDmg || skill.magScale || skill.slaughter ||
        ['sk_dark_crit', 'sk_elf_triple'].includes(ally._atkSkill)) return 'basic';
    return 'magic';
}
function allyFieldTarget(ally, preferred, mode) {
    const victim = GiranCombat.target(ally, preferred, mode);
    return victim && GiranCombat.permits(ally, victim, mode) ? victim : null;
}
function allyFieldAttackMode(ally) {
    const skill = allyReadyAttackSkill(ally);
    
    
    if (!skill || allyFallbackSkill.get(ally) === skill) return 'basic';
    return allySkillAttackMode(ally, skill);
}
function allyActWithSkillGate(ally, actFn) {
    if (!GiranPartyView.canFight(ally)) return false;
    let skill = allyReadyAttackSkill(ally);
    const spatial = window.GiranCombat?.inWorld();
    let victim;
    if (spatial) {
        const preferred = getTarget();
        const mode = allySkillAttackMode(ally, skill);
        victim = allyFieldTarget(ally, preferred, mode);
        if (!victim) {
            if (mode === 'basic') return false;
            skill = null;
            victim = allyFieldTarget(ally, preferred, 'basic');
            if (!victim) return false;
        }
    }
    const act = () => actFn(ally);
    if (skill) {
        ally._atkSkillCd = allyAtkSkillInterval(ally, false, ally._atkSkillCd);
        const used = (spatial ? GiranCombat.bind(victim, act) : act()) === true;
        if (!used) ally._atkSkillCd = 0;
        if (spatial) {
            if (used) allyFallbackSkill.delete(ally);
            else allyFallbackSkill.set(ally, skill);
        }
        return used;
    }
    const saved = ally._atkSkill;
    ally._atkSkill = '';
    try { if (spatial) GiranCombat.bind(victim, act); else act(); }
    finally { ally._atkSkill = saved; }
    return false;
}

function teamRecoverMp(amount) {
    if (player) player.mp = Math.max(player.mp || 0, Math.min(player.mmp || 0, (player.mp || 0) + amount));  
    GiranPartyView.combatAllies().forEach(a => { if (a && !a._downed) a.mp = Math.max(a.mp || 0, Math.min(a.mmp || 0, (a.mp || 0) + amount)); });
    try { if (typeof petsOutList === 'function') petsOutList().forEach(p => { if (p && !p._downed && p.mmp != null) { let _pm = (p.mmp || 0) + (((typeof petDerive === 'function' && petDerive(p)) || {}).mmpBonus || 0); p.mp = Math.max(p.mp || 0, Math.min(_pm, (p.mp || 0) + amount)); } }); } catch (e) {}   
}



function healBeneficiaries() {   
    let arr = [];
    if (typeof player !== 'undefined' && player && !player.dead) arr.push(player);
    (typeof player !== 'undefined' && GiranPartyView.combatAllies()).forEach(a => { if (a && !a._downed && (a.curHp || 0) > 0) arr.push(a); });
    try { if (typeof petsOutList === 'function') petsOutList().forEach(p => { if (p && !p._downed && (p.hp || 0) > 0) arr.push(p); }); } catch (e) {}
    try { if (typeof summonV2List === 'function') summonV2List().forEach(s => { if (s && !s._noHeal && !s._downed && (s.hp || 0) > 0) arr.push(s); }); } catch (e) {}
    try { if (typeof mercSummonList === 'function') mercSummonList().forEach(s => { if (s && !s._downed && (s.hp || 0) > 0) arr.push(s); }); } catch (e) {}   
    try { if (typeof guardAliveList === 'function') guardAliveList().forEach(g => { if (g && !g._downed && (g.hp || 0) > 0) arr.push(g); }); } catch (e) {}   
    return arr;
}
function _supHp(m) { return (m === player) ? (m.hp || 0) : (m && m.curHp != null ? (m.curHp || 0) : (m ? (m.hp || 0) : 0)); }   
function _supMhp(m) { if (m && m !== player && m.curHp == null && m.form && typeof PET_BOOK !== 'undefined' && PET_BOOK[m.form] && typeof petMhpEff === 'function') return petMhpEff(m); return (m && m.mhp) || 1; }   
function _supHeal(m, amt) { let mx = _supMhp(m), v = Math.min(mx, _supHp(m) + amt); if (m === player) m.hp = v; else if (m.curHp != null) m.curHp = v; else m.hp = v; }
function _supName(m) { if (m === player) return (player && player.name) || '\u4f60'; if (m && m.curHp != null) return '\u5354\u529b·' + (m._allyName || '\u50ad\u5175'); if (m && m.skId) return '\u53ec\u559a·' + (m.form || '\u53ec\u559a\u7269'); if (m && m.city != null) return '\u8b77\u885b·' + (m.form || '\u57ce\u5821\u8b77\u885b'); return '\u5bf5\u7269·' + ((m && m.form) || '\u5925\u4f34'); }   
function _supStatuses(m) { return (m && m.statuses) ? m.statuses : ((m && m._statuses) ? m._statuses : null); }   

function allyPotHpPct(ally) { return (ally && ally._potHpPct != null) ? ally._potHpPct : ((ally && ally._hpSafePct != null) ? ally._hpSafePct : 0); }
function allyHpSkillPct(ally) { return (ally && ally._hpSkillPct != null) ? ally._hpSkillPct : ((ally && ally._hpSafePct != null) ? ally._hpSafePct : 0); }
function allyCastMpPct(ally) { return (ally && ally._castMpPct != null) ? ally._castMpPct : 0; }   

function allyCastConvert(ally, sk) {
    
    
    
    let _playConvertVfx = () => {
        if (!GiranPartyView.shows(ally)) return;
        if (typeof _allySpriteTrigger === 'function') _allySpriteTrigger(ally, 'skill', sk.n);
        if (typeof playSelfFx !== 'function') return;
        if (typeof _vfxMute === 'function' && _vfxMute()) return;   
        try {
            let anchor = (typeof _partyMemberRect === 'function') ? _partyMemberRect(ally) : null;
            if (window.GiranCombat?.field?.ready() && anchor?.height > 0) {
                playSelfFx(sk.n, anchor);
                return;
            }
            let st = (typeof _allySpriteStates !== 'undefined') ? _allySpriteStates[String(ally._slot)] : null;
            let bd = st && st.imgs && st.imgs.bd;
            let bodyRect = (bd && bd.isConnected) ? (typeof _elRectCached === 'function' ? _elRectCached(bd) : bd.getBoundingClientRect()) : null;
            
            let ml = document.getElementById('mob-list');
            let mobRect = ml && (typeof _elRectCached === 'function' ? _elRectCached(ml) : ml.getBoundingClientRect());
            let bv = document.getElementById('battle-view');
            let battleRect = bv && (typeof _elRectCached === 'function' ? _elRectCached(bv) : bv.getBoundingClientRect());
            let refH = (mobRect && mobRect.height > 0) ? mobRect.height : ((battleRect && battleRect.height) || 0);
            let cfg = (typeof SELF_FX !== 'undefined') ? SELF_FX[sk.n] : null;
            let fxH = refH * ((cfg && cfg.h) || 0.5);
            
            
            
            if (anchor && bodyRect && fxH > 0) {
                anchor = { left: anchor.left, width: anchor.width, top: bodyRect.top + fxH * 0.35, bottom: bodyRect.bottom };
            }
            playSelfFx(sk.n, anchor);
        } catch (e) {}
    };
    if (sk.drain) {
        let t = getTarget(); if (!t || t.curHp <= 0) return false;   
        _playConvertVfx();   
        ally.curHp = Math.max(1, (ally.curHp || 0) - (sk.hpCost || 0));
        let _sv = player; player = ally; let _hit = false;
        try { _hit = abnormalMagicHit(t); } finally { player = _sv; }
        if (_hit) { let gain = roll(1, Math.max(1, Math.floor((t.lv || 1) / 2))); ally.mp = Math.min(ally.mmp || 0, (ally.mp || 0) + gain); logCombat(`<span class="text-emerald-300 font-bold">\u5354\u529b·${ally._allyName}</span> \u65bd\u653e ${sk.n}\uff0c\u5f9e <span class="${getMobColor(t.lv)}">${t.n}</span> \u5438\u53d6\u4e86 ${gain} \u9ede\u9b54\u529b\u3002`, 'heal', 'mercenary'); }
        else logCombat(`<span class="text-emerald-300 font-bold">\u5354\u529b·${ally._allyName}</span> \u7684 ${sk.n} \u672a\u80fd\u547d\u4e2d\u3002`, 'miss', 'mercenary');
        return true;
    }
    _playConvertVfx();   
    ally.curHp = Math.max(1, (ally.curHp || 0) - (sk.hpCost || 0));
    ally.mp = Math.min(ally.mmp || 0, (ally.mp || 0) + (sk.mpGain || 0));
    logCombat(`<span class="text-emerald-300 font-bold">\u5354\u529b·${ally._allyName}</span> \u65bd\u653e ${sk.n}\uff0c\u6d88\u8017 ${sk.hpCost} HP\uff0c\u6062\u5fa9\u4e86 ${sk.mpGain} \u9ede MP\u3002`, 'heal', 'mercenary');
    return true;
}




function _mercAutoOn(ally, sid) {
    if (ally && ally._autoBuff && Object.prototype.hasOwnProperty.call(ally._autoBuff, sid)) return !!ally._autoBuff[sid];   
    return !!(ally && ally.config && ally.config.autoBuffSkills && ally.config.autoBuffSkills[sid]);   
}







function allySkillElementOk(ally, sid) {
    let sk = DB.skills[sid]; if (!sk) return true;
    if (!sk.reqEle && !sk.reqEleAny) return true;
    if (ally && ally.grantedSkills && ally.grantedSkills.includes(sid)) return true;
    let ele = (ally && ally.elfEle) || '';
    if (sk.reqEle && ele !== sk.reqEle) return false;   
    if (sk.reqEleAny && !ele) return false;             
    return true;
}


const _MERC_HELM_BUFF_PRIORITY = { sk_ench_wpn: 'sk_helm_str1', sk_dex_up: 'sk_helm_dex1', sk_reveal: 'sk_helm_str2' };
function _mercPreferredHelmBuffCovers(ally, sid) {
    let preferred = _MERC_HELM_BUFF_PRIORITY[sid];
    if (!preferred || !ally) return false;
    if (ally.buffs && (ally.buffs[preferred] || 0) > 0) return true;
    return !!(ally.skills && ally.skills.includes(preferred) && _mercAutoOn(ally, preferred));
}
function _applyMercCubeRes(ally) {
    if (!ally || ally.cls !== 'illusion' || !ally.d || !ally.skills) return;
    ['sk_illu_cube_burn', 'sk_illu_cube_quake', 'sk_illu_cube_shock'].forEach(function(sid) {
        if (!ally.skills.includes(sid) || !_mercAutoOn(ally, sid)) return;
        let cd = DB.skills[sid] && DB.skills[sid].d; if (!cd) return;
        if (cd.resFire)  ally.d.resFire  = (ally.d.resFire  || 0) + cd.resFire;
        if (cd.resEarth) ally.d.resEarth = (ally.d.resEarth || 0) + cd.resEarth;
        if (cd.resWind)  ally.d.resWind  = (ally.d.resWind  || 0) + cd.resWind;
    });
}
function _isMercSelfBuff(sk, sid) {
    if (!sk || sk.type !== 'buff') return false;
    if (sid === 'sk_holy_dash' || sid === 'sk_elf_winddash') return false;   
    
    
    
    if (sk.summon || sk.cube || sk.hot) return false;   
    if (typeof STORM_BUFF_SKILLS !== 'undefined' && STORM_BUFF_SKILLS.includes && STORM_BUFF_SKILLS.includes(sid)) return false;
    if (sid === 'sk_antidote' || sid === 'sk_holy_light' || sid === 'sk_cancel') return false;
    
    if (sid === 'sk_abs_barrier' || sid === 'sk_elf_earthshield' || sid === 'sk_magic_shield') return false;   
    return true;
}




function allyAutoCastableSkills(ally) {
    if (!ally || !ally.skills) return [];
    let seen = {}, out = [];
    for (let i = 0; i < ally.skills.length; i++) {
        let sid = ally.skills[i]; if (seen[sid]) continue;
        let sk = DB.skills[sid]; if (!sk) continue;
        if (!allySkillElementOk(ally, sid)) continue;   
        let cat = null;
        if (sid === 'sk_antidote' || sid === 'sk_holy_light' || sid === 'sk_cancel') cat = '\u6de8\u5316';
        else if (sk.type === 'heal' && sk.hot && sk.autoBuff) cat = '\u5718\u968a\u56de\u5fa9';
        else if (typeof STORM_BUFF_SKILLS !== 'undefined' && STORM_BUFF_SKILLS.includes && STORM_BUFF_SKILLS.includes(sid)) cat = '\u6301\u7e8c\u50b7\u5bb3';
        else if (sk.cube && sid !== 'sk_illu_cube_harmony') cat = '\u7acb\u65b9';
        else if (sk.type === 'buff' && sk.summon) cat = '\u53ec\u559a';
        else if (typeof TEAM_AURA_SKILLS !== 'undefined' && TEAM_AURA_SKILLS.includes(sid)) cat = '\u5718\u968a\u5149\u74b0';   
        else if (sk.illuSummon && _isMercSelfBuff(sk, sid)) cat = '\u5e7b\u89ba';   
        else if (_isMercSelfBuff(sk, sid)) cat = '\u81ea\u6211\u589e\u76ca';
        if (!cat) continue;
        seen[sid] = true; out.push({ sid: sid, n: sk.n, cat: cat });
    }
    return out;
}
const _MERC_AWAKENS = ['sk_dragon_awaken_antares', 'sk_dragon_awaken_falion', 'sk_dragon_awaken_baraka'];

const _MERC_ILLU_ATK_AURA = ['sk_illu_avatar', 'sk_illu_ogre', 'sk_illu_lich', 'sk_elf_dancefire'];   


function allyMaintainPoly(ally) {
    if (!ally || !ally._mercPolyAuto || !ally.poly || !ally.poly.n) return false;
    if (!ally.buffs) ally.buffs = {};
    if ((ally.buffs.poly || 0) > 0) { ally._mercPolyNoGoldWarned = false; return false; }
    let def = DB.items && DB.items.scroll_poly;
    if (!def) return false;
    let price = (typeof shopPrice === 'function') ? shopPrice(def.p || 0) : (def.p || 0);
    if ((player.gold || 0) < price) {
        if (!ally._mercPolyNoGoldWarned) {
            logSys(`<span class="text-amber-300">\u5354\u529b·${ally._allyName || allyName(ally)} \u7684\u8b8a\u8eab\u5df2\u5230\u671f\uff1b\u81ea\u52d5\u8cfc\u8cb7\u8b8a\u5f62\u5377\u8ef8\u9700\u8981 ${price.toLocaleString()} \u91d1\u5e63\uff0c\u76ee\u524d\u91d1\u5e63\u4e0d\u8db3\u3002</span>`);
            ally._mercPolyNoGoldWarned = true;
        }
        return false;
    }
    player.gold -= price;
    ally.buffs.poly = Math.max(1, Math.floor(def.dur || 1800));
    ally._mercPolyNoGoldWarned = false;
    logSys(`<span class="text-emerald-300">\u81ea\u52d5\u82b1\u8cbb ${price.toLocaleString()} \u91d1\u5e63\u8cfc\u8cb7\u8b8a\u5f62\u5377\u8ef8\uff0c\u5354\u529b·${ally._allyName || allyName(ally)} \u7e7c\u7e8c\u7dad\u6301 <span class="${ally.poly.c || 'text-gray-300'}">${ally.poly.n}</span>\u3002</span>`);
    try { updateUI(); } catch (e) {}
    return true;
}
function allyMaintainBuffs(ally) {
    if (!ally || ally._downed) return;
    if (state.ticks % 10 !== 0) return;                 
    if (!ally.buffs) ally.buffs = {};
    if (ally._waterVitalCd > 0) ally._waterVitalCd--;   
    let _auraBefore = _MERC_ILLU_ATK_AURA.map(s => ((ally.buffs[s] || 0) > 0) ? '1' : '0').join('');   
    let changed = false;
    let _bsig0 = ''; for (let k in ally.buffs) if (ally.buffs[k] > 0) _bsig0 += k + '|';    
    let _bpoly = false;
    for (let k in ally.buffs) { if (ally.buffs[k] > 0) { ally.buffs[k]--; if (ally.buffs[k] <= 0) { ally.buffs[k] = 0; changed = true; } } }   
    if (allyMaintainPoly(ally)) { changed = true; _bpoly = true; }   
    let _ast = ally.statuses || {};
    let _block = mapState.current.startsWith('town_') || _ast.silence > 0 || _ast.magicseal > 0 || _ast.stun > 0 || _ast.freeze > 0 || _ast.stone > 0 || _ast.paralyze > 0 || _ast.sleep > 0;   
    if (!_block && ally.skills && ally.skills.length) {
        for (let sid of ally.skills) {
            let sk = DB.skills[sid];
            if ((ally.buffs[sid] || 0) > 0 || !_isMercSelfBuff(sk, sid)) continue;
            if (!allySkillElementOk(ally, sid)) continue;   
            
            
            
            if (!_mercAutoOn(ally, sid)) continue;
            if (_mercPreferredHelmBuffCovers(ally, sid)) continue;   
            if (typeof TEAM_AURA_SKILLS !== 'undefined' && TEAM_AURA_SKILLS.includes(sid) && _teamAuraHas(sid, ally)) continue;   
            
            if (sk.darkStealth && (ally._darkStealthCd || 0) > state.ticks) continue;   
            let w = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
            if (sk.reqWpn === 'w2h' && (!w || !w.w2h)) continue;
            if (sk.reqWpnMelee && (!w || w.isBow || w.ranged)) continue;
            if (sk.reqWpnBlunt && (!ally.eq.wpn || !(getWeaponTags(ally.eq.wpn.id).includes('\u55ae\u624b\u920d\u5668') || getWeaponTags(ally.eq.wpn.id).includes('\u96d9\u624b\u920d\u5668')))) continue;
            if (sk.reqShield && !ally.eq.shield && !(ally.eq.wpn && getWeaponTags(ally.eq.wpn.id).includes('\u6b66\u58eb\u5200'))) continue;
            if (sk.awaken && !(typeof _afkM === 'function' ? _afkM(ally, 'k_awaken') : ally.mastery === 'k_awaken') && _MERC_AWAKENS.some(a => (ally.buffs[a] || 0) > 0)) continue;   
            if (sk.haste && ((ally.buffs.haste || 0) > 0 || ally._equipHaste)) continue;
            let cost = (ally.d && typeof ally.d.getMpCost === 'function') ? ally.d.getMpCost(sk.mp, sk.tier) : (sk.mp || 0);
            if (ally._setIllusion3 && isSupportSkill(sk)) cost = Math.max(1, Math.ceil(cost / 2));   
            if ((ally.mp || 0) < cost) continue;        
            
            let _hpc = sk.hpCost || 0;
            if (_hpc > 0) { let _sp = Math.max(allyHpSkillPct(ally) || 0, 25); if ((ally.curHp || 0) <= (ally.mhp || 1) * _sp / 100) continue; }
            ally.mp -= cost; allyManaMasteryRefund(ally, cost);
            if (_hpc > 0) ally.curHp = Math.max(1, (ally.curHp || 0) - _hpc);
            ally.buffs[sid] = sk.dur;
            if (sk.awaken && !(typeof _afkM === 'function' ? _afkM(ally, 'k_awaken') : ally.mastery === 'k_awaken')) _MERC_AWAKENS.forEach(_ak => { if (_ak !== sid) ally.buffs[_ak] = 0; });
            if (sk.haste) ally.buffs.haste = Math.max(ally.buffs.haste || 0, sk.dur);
            changed = true;
        }
    }
    
    if (!_block && ally.skills && ally.skills.length) {
        if (typeof necroBookEquipped === 'function' && necroBookEquipped(ally) && ally.summon && ally.summon.skId === 'sk_zombie') {
            ally.summon = null;
            ally.buffs.sk_zombie = 0;
        }
        let _live = ally.summon && ally.summon.skId && ((ally.buffs[ally.summon.skId] || 0) > 0) && state.ticks < ally.summon.endTick;
        if (!_live) {
            
            let _sumSid = (ally.skills.includes('sk_summon') && _mercAutoOn(ally, 'sk_summon')) ? 'sk_summon'
                : (ally.skills.includes('sk_elf_summon2') && _mercAutoOn(ally, 'sk_elf_summon2') && allySkillElementOk(ally, 'sk_elf_summon2')) ? 'sk_elf_summon2'   
                : ally.skills.find(s => { let d = DB.skills[s]; return d && d.type === 'buff' && d.summon && !(s === 'sk_zombie' && typeof necroBookEquipped === 'function' && necroBookEquipped(ally)) && _mercAutoOn(ally, s) && allySkillElementOk(ally, s); });
            if (_sumSid) {
                let _ssk = DB.skills[_sumSid];
                let _scost = (ally.d && typeof ally.d.getMpCost === 'function') ? ally.d.getMpCost(_ssk.mp, _ssk.tier) : (_ssk.mp || 0);
                if (ally._setIllusion3 && isSupportSkill(_ssk)) _scost = Math.max(1, Math.ceil(_scost / 2));   
                if ((ally.mp || 0) >= _scost) { ally.mp -= _scost; allyManaMasteryRefund(ally, _scost); setupSummon(_sumSid, _ssk, ally); }
            }
        }
    }
    if (changed && !_bpoly) { let _bsig1 = ''; for (let k in ally.buffs) if (ally.buffs[k] > 0) _bsig1 += k + '|'; if (_bsig1 === _bsig0) changed = false; }
    if (changed) { try { _allyLevelRecompute(ally); } catch (e) {} }   
    if (_MERC_ILLU_ATK_AURA.map(s => ((ally.buffs[s] || 0) > 0) ? '1' : '0').join('') !== _auraBefore) { try { if (typeof calcStats === 'function') calcStats(); } catch (e) {} }   
    try { shareTeamBuffs(ally); } catch (e) {}   
}



function _shareBuffLegalForTarget(t, sk) {
    let w = (t.eq && t.eq.wpn) ? DB.items[t.eq.wpn.id] : null;
    if (sk.reqWpn === 'w2h' && (!w || !w.w2h)) return false;
    if (sk.reqWpnMelee && (!w || w.isBow || w.ranged)) return false;
    if (sk.reqWpnBlunt && (!t.eq || !t.eq.wpn || !(getWeaponTags(t.eq.wpn.id).includes('\u55ae\u624b\u920d\u5668') || getWeaponTags(t.eq.wpn.id).includes('\u96d9\u624b\u920d\u5668')))) return false;
    if (sk.reqShield && !(t.eq && t.eq.shield) && !(t.eq && t.eq.wpn && getWeaponTags(t.eq.wpn.id).includes('\u6b66\u58eb\u5200'))) return false;
    return true;
}




const _SHARE_HELM_EQUIV = { sk_dex_up: ['sk_helm_dex1'], sk_str_up: ['sk_helm_str3'], sk_haste_spell: ['sk_helm_dex2', 'sk_greater_haste'], sk_greater_haste: ['sk_helm_dex2', 'sk_haste_spell'] };
function shareTeamBuffs(caster) {
    if (typeof TEAM_SHARE_BUFFS === 'undefined' || !caster || !caster.skills || !caster.buffs) return;
    if (typeof mapState !== 'undefined' && mapState.current && mapState.current.startsWith('town_')) return;   
    let cst = caster.statuses || {};
    if (cst.silence > 0 || cst.magicseal > 0 || cst.stun > 0 || cst.freeze > 0 || cst.stone > 0 || cst.paralyze > 0 || cst.sleep > 0) return;   
    let team = [];
    if (typeof player !== 'undefined' && player && !player.dead) team.push(player);
    if (typeof player !== 'undefined' && player && player.allies) GiranPartyView.combatAllies().forEach(a => { if (a && !a._downed) team.push(a); });
    for (let j = 0; j < team.length; j++) {
        let t = team[j];
        if (t === caster) continue;
        if (!t.buffs) t.buffs = {};
        let applied = false;
        for (let i = 0; i < caster.skills.length; i++) {
            let sid = caster.skills[i];
            if (!TEAM_SHARE_BUFFS.has(sid)) continue;
            let sk = DB.skills[sid]; if (!sk || sk.type !== 'buff') continue;
            if ((caster.buffs[sid] || 0) <= 0) continue;                 
            if ((t.buffs[sid] || 0) > 0) continue;                       
            if (sk.haste && ((t.buffs.haste || 0) > 0 || t._equipHaste || t._mercPermanentPotions)) continue;   
            { let _helmEq = _SHARE_HELM_EQUIV[sid]; if (_helmEq && _helmEq.some(b => (t.buffs[b] || 0) > 0)) continue; }   
            if (!_shareBuffLegalForTarget(t, sk)) continue;
            let cost = (caster.d && typeof caster.d.getMpCost === 'function') ? caster.d.getMpCost(sk.mp, sk.tier) : (sk.mp || 0);
            if ((caster.mp || 0) < cost) break;                          
            caster.mp -= cost;
            if (caster !== player && typeof allyManaMasteryRefund === 'function') allyManaMasteryRefund(caster, cost);   
            t.buffs[sid] = sk.dur;
            if (sk.haste) t.buffs.haste = Math.max(t.buffs.haste || 0, sk.dur);
            applied = true;
        }
        if (applied) { if (t === player) { try { if (typeof calcStats === 'function') calcStats(); } catch (e) {} } else { try { if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(t); } catch (e) {} } }
    }
}


function _dispelTeamMembers() { let arr = []; if (typeof player !== 'undefined' && player) { arr.push(player); GiranPartyView.combatAllies().forEach(a => { if (a && !a._downed) arr.push(a); }); } try { if (typeof petsOutList === 'function') petsOutList().forEach(p => { if (p && !p._downed) arr.push(p); }); } catch (e) {} return arr; }   
function teamHasCurableStatus(kinds) { return _dispelTeamMembers().some(m => { let st = _supStatuses(m); return st && kinds.some(k => (st[k] || 0) > 0); }); }
function teamCleanseOne(kinds) { let members = _dispelTeamMembers(); for (let i = 0; i < members.length; i++) { let m = members[i]; let st = _supStatuses(m); if (st && kinds.some(k => (st[k] || 0) > 0)) { kinds.forEach(k => { if(st[k]){if(window.AFK_RELIC_DEFENSE_BRIDGE)window.AFK_RELIC_DEFENSE_BRIDGE.setStatus(m,k,0);else st[k]=0;}   }); return m; } } return null; }   
function _dispelTargetName(m) { if (typeof player !== 'undefined' && m === player) return '\u81ea\u5df1'; if (m && m.curHp != null) return '\u5354\u529b·' + (m._allyName || '\u50ad\u5175'); if (m && m.form) return '\u5bf5\u7269·' + m.form; return '\u50ad\u5175'; }
function dispelCasterBlocked(st) { return !!(st && (st.stun > 0 || st.freeze > 0 || st.stone > 0 || st.paralyze > 0 || st.sleep > 0 || st.silence > 0 || st.magicseal > 0)); }


function allyTryDispel(ally) {
    if (!ally || ally._downed || !ally.skills || !ally.skills.length) return false;
    if ((ally._purifySkillCd || 0) > 0) return false;   
    let st = ally.statuses; if (!st) return false;
    if (dispelCasterBlocked(st)) return false;   
    let has = (sid) => ally.skills.includes(sid) && _mercAutoOn(ally, sid);   
    let sk = null, kinds = null;
    if (has('sk_cancel') && teamHasCurableStatus(['freeze', 'stone', 'poison', 'paralyze', 'burn', 'scald', 'weaken', 'disease', 'blind', 'potionFrost', 'foulWater'])) { sk = 'sk_cancel'; kinds = ['freeze', 'stone', 'poison', 'paralyze', 'burn', 'scald', 'weaken', 'disease', 'blind', 'potionFrost', 'foulWater']; }   
    else if (has('sk_holy_light') && teamHasCurableStatus(['stone', 'paralyze'])) { sk = 'sk_holy_light'; kinds = ['stone', 'paralyze']; }
    else if (has('sk_antidote') && teamHasCurableStatus(['poison'])) { sk = 'sk_antidote'; kinds = ['poison']; }
    if (!sk) return false;
    let skd = DB.skills[sk]; if (!skd) return false;
    let cost = (ally.d && typeof ally.d.getMpCost === 'function') ? ally.d.getMpCost(skd.mp, skd.tier) : (skd.mp || 0);
    if (ally._setIllusion3 && isSupportSkill(skd)) cost = Math.max(1, Math.ceil(cost / 2));   
    if ((ally.mp || 0) < cost) return false;
    let _tgt = teamCleanseOne(kinds);   
    if (!_tgt) return false;            
    ally.mp -= cost; allyManaMasteryRefund(ally, cost);
    ally._purifySkillCd = allyAtkSkillInterval(ally, true, ally._purifySkillCd);
    logCombat(`<span class="text-emerald-300 font-bold">\u5354\u529b·${ally._allyName}</span> \u65bd\u653e ${skd.n}\uff0c\u89e3\u9664\u4e86 ${_dispelTargetName(_tgt)} \u7684\u8ca0\u9762\u72c0\u614b\u3002`, 'heal', 'mercenary');
    return true;
}

function allyAttackIntervalTicks(ally, st) {
    let itv = Math.max(1, ((ally.d && ally.d.aspd) ? ally.d.aspd : atkSpdBaseItv(ally)) * 10);
    if (!ally.classicMode && ally._cleaveTicks > 0 && !allyHasMastery(ally,'k_cleave')) itv = Math.max(1, itv * (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.cleaveSpeed(ally.eq&&ally.eq.wpn&&DB.items[ally.eq.wpn.id],1/1.2) : 1/1.2));  
    if (ally._crushFuryTicks > 0) itv = Math.max(1, itv * (1/1.2));   
    if (ally._fangFuryTicks > 0) itv = Math.max(1, itv * (1/1.3));   
    if (st && st.slowAtk > 0) itv *= 2;
    return itv;
}


function allyOffhandIntervalTicks(ally, st) {
    if (!ally || !ally.eq || !ally.eq.offwpn) return 0;
    let a = (ally.d) ? Number(ally.d.aspdOff) : 0;
    if (!Number.isFinite(a) || a <= 0) return 0;
    let itv = Math.max(1, a * 10);
    if (!ally.classicMode && ally._cleaveTicks > 0 && !allyHasMastery(ally,'k_cleave')) itv = Math.max(1, itv * (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.cleaveSpeed(ally.eq&&ally.eq.wpn&&DB.items[ally.eq.wpn.id],1/1.2) : 1/1.2));  
    if (ally._crushFuryTicks > 0) itv = Math.max(1, itv * (1/1.2));   
    if (ally._fangFuryTicks > 0) itv = Math.max(1, itv * (1/1.3));   
    if (st && st.slowAtk > 0) itv *= 2;
    return itv;
}
function alliesTick() {
    if (!player.allies || !player.allies.length) return;
    const petHealthCaps = new Map();
    GiranPartyView.combatAllies().forEach(ally => {
        if (!ally) return;
        let _needsLegacyRecompute = false;
        if (_migrateMercPoly(ally)) _needsLegacyRecompute = true;   
        if (!ally._mercPermanentPotions) { ally._mercPermanentPotions = true; _needsLegacyRecompute = true; }   
        if (ally._mercChaModelV !== 2) _needsLegacyRecompute = true;   
        if (_needsLegacyRecompute) {
            try { _allyLevelRecompute(ally); ally._mercChaModelV = 2; }
            catch (e) { console.warn('merc charisma model migration', e); }
        }
        if (ally._downed) { if ((ally._reviveCd || 0) > 0) ally._reviveCd--; if ((ally._reviveCd || 0) <= 0 || playerHasAutoReviveEarring()) tryAutoReviveMercScroll(ally); return; }   
        if (processAllyStatusTick(ally)) return;   
        if ((ally._potCd || 0) > 0) ally._potCd--;   
        allyTryPotion(ally);   
        allyMaintainBuffs(ally);   
        allyTryBluePotion(ally);   
        if ((ally._atkSkillCd || 0) > 0) ally._atkSkillCd--;   
        if ((ally._healCastCd || 0) > 0) ally._healCastCd--;   
        if ((ally._convertSkillCd || 0) > 0) ally._convertSkillCd--;   
        if ((ally._purifySkillCd || 0) > 0) ally._purifySkillCd--;   
        if (ally._healSkillCds) for (let _hk in ally._healSkillCds) { if (ally._healSkillCds[_hk] > 0) ally._healSkillCds[_hk]--; }   
        allyTryDispel(ally);   
        
        if (ally.summon && ally.summon._downed) ally.summon = null;   
        if (ally.summon || (ally.cls === 'illusion' && ((typeof _afkM === 'function') ? _afkM(ally, 'i_illusion') : ally.mastery === 'i_illusion'))) { let _svSrc = _combatSrc; _combatSrc = 'summon'; let _sSnap = _dpsSnap(); try { if (ally.summon) summonTick(ally.summon, () => { ally.summon = null; }, ally); if (ally.cls === 'illusion' && ((typeof _afkM === 'function') ? _afkM(ally, 'i_illusion') : ally.mastery === 'i_illusion')) illuSummonTick(ally);     } finally { _combatSrc = _svSrc; let _sd = _dpsDealt(_sSnap); if (_sd > 0) _dps.summon += _sd; } }
        let _ast = ally.statuses || {};
        let _ccBlock = (_ast.stun > 0 || _ast.freeze > 0 || _ast.stone > 0 || _ast.paralyze > 0 || _ast.sleep > 0);   
        let _castBlock = (_ast.silence > 0 || _ast.magicseal > 0);   
        let _dpsASnap = _dpsSnap(); _dpsAllyTurn = true;   
        let _iAura = teamIlluAura(ally), _iRn = ally._recompN || 0, _iBase = null;   
        try {
        if (_iAura) { _iBase = { ed: ally.d.extraDmg || 0, eh: ally.d.extraHit || 0, md: ally.d.magicDmg || 0, mel: ally.d.meleeDmg || 0 }; ally.d.extraDmg = _iBase.ed + _iAura.ed; ally.d.extraHit = _iBase.eh + _iAura.eh; ally.d.magicDmg = _iBase.md + _iAura.md; ally.d.meleeDmg = _iBase.mel + (_iAura.mel || 0); }   
        if (!_ccBlock && ally.cls === 'illusion') allyCubeTick(ally);   
        if (!_ccBlock && ally.skills && ally.skills.length) for (let _ssid of STORM_BUFF_SKILLS) { let _ssk = DB.skills[_ssid]; if (_ssk && state.ticks % ((_ssid === 'sk_blizzard_storm' ? 40 : _ssk.stormInterval) || 40) === 0 && ally.skills.includes(_ssid) && _mercAutoOn(ally, _ssid) && !mapState.current.startsWith('town_')) allyStormTick(ally, _ssk); }   
        
        if (!_ccBlock && !_castBlock && (ally._healCastCd || 0) <= 0 && ally.skills && ally.skills.length && !mapState.current.startsWith('town_')) for (let _hid of ally.skills) {   
            let _hsk = DB.skills[_hid]; if (!_hsk || !_hsk.hot || !_hsk.autoBuff) continue;
            if (!allySkillElementOk(ally, _hid)) continue;   
            if (!_mercAutoOn(ally, _hid)) continue;   
            if (player.hots && player.hots[_hid] && player.hots[_hid].ticksLeft > 0) continue;   
            let _hcost = (ally.d && typeof ally.d.getMpCost === 'function') ? ally.d.getMpCost(_hsk.mp || 0, _hsk.tier) : (_hsk.mp || 0);   
            if (ally._setIllusion3 && isSupportSkill(_hsk)) _hcost = Math.max(1, Math.ceil(_hcost / 2));   
            if ((ally.mp || 0) < _hcost) continue;
            ally.mp -= _hcost; allyManaMasteryRefund(ally, _hcost); applyTeamHot(_hid, _hsk, ally.d, ally); ally._healCastCd = allyAtkSkillInterval(ally, true, ally._healCastCd);   
            logCombat(`<span class="text-emerald-300 font-bold">\u5354\u529b·${ally._allyName}</span> \u65bd\u653e ${_hsk.n}\uff0c\u5168\u968a\u958b\u59cb\u6301\u7e8c\u56de\u5fa9 HP\u3002`, 'heal', 'mercenary');
            break;   
        }
        
        if (!_ccBlock && !_castBlock && (ally._convertSkillCd || 0) <= 0 && ally._convertSkill && !mapState.current.startsWith('town_')) {
            let _cvsk = DB.skills[ally._convertSkill];
            if (_cvsk && _cvsk.type === 'convert' && ally.skills && ally.skills.includes(ally._convertSkill) && allySkillElementOk(ally, ally._convertSkill)) {   
                let _hs = allyHpSkillPct(ally);
                let _hpOk = (_hs <= 0) || ((ally.curHp || 0) > (ally.mhp || 1) * _hs / 100);   
                if (_hpOk && (ally.mp || 0) < (ally.mmp || 0) * 0.9 && allyCastConvert(ally, _cvsk)) ally._convertSkillCd = allyAtkSkillInterval(ally, true, ally._convertSkillCd);
            }
        }
        
        if (!_ccBlock && !_castBlock && ally._healSkill && allyTryHeal(ally, petHealthCaps)) ally._atkCd = Math.max(ally._atkCd || 0, allyAtkSkillInterval(ally, ally._lastHealCastSupport !== false));
        
        let _aMpIv = wisMpRegenIntervalTicks((ally.d && ally.d.wis) || 0);
        if (state.ticks % _aMpIv === 0 && (ally.mp||0) < (ally.mmp||0) && ((ally.d && ally.d.mpR) || 0) > 0) {   
            ally.mp = Math.min(ally.mmp,(ally.mp||0)+(window.AFK_RELIC_COMPANIONS?window.AFK_RELIC_COMPANIONS.regenAmount(ally,(ally.d&&ally.d.mpR)||0,'mp'):((ally.d&&ally.d.mpR)||0)));  
        }
        
        
        let _aHpIv = (ally.buffs && (ally.buffs.sk_heal_energy_storm || 0) > 0) ? ((DB.skills.sk_heal_energy_storm && DB.skills.sk_heal_energy_storm.hpRegenIv) || 30) : 160;
        if (state.ticks % _aHpIv === 0 && (ally.curHp||0) < (ally.mhp||0)) {
            let _hrMax = (ally.d && ally.d.hpRegenMax) || 0, _hrFlat = (ally.d && ally.d.hpR) || 0;
            let _hr = (_hrMax > 0 ? roll(1, _hrMax) : 0) + _hrFlat;
            _hr = Math.max(_hr, 1);   
            if (window.AFK_RELIC_COMPANIONS) _hr=window.AFK_RELIC_COMPANIONS.regenAmount(ally,_hr,'hp');
            if (_hr > 0) ally.curHp   = Math.min(ally.mhp, (ally.curHp||0) + _hr);
        }
        if (ally._cleaveTicks > 0) ally._cleaveTicks--;   
        if (ally._crushFuryTicks > 0) ally._crushFuryTicks--;   
        if (ally._fangFuryTicks > 0) ally._fangFuryTicks--;   
        let _atkCdBeforeTick = Number.isFinite(ally._atkCd) ? ally._atkCd : 0;
        if (!_ccBlock && (ally._atkCd = _atkCdBeforeTick - 1) <= 0) {
            
            let _atkCdRemainder = _atkCdBeforeTick > 0 ? Math.min(0, ally._atkCd) : 0;
            let _setNextActionCd = ticks => { ally._atkCd = Math.max(0.000001, ticks + _atkCdRemainder); };
            ally._stunCycle = false;   
            if (_castBlock) {   
                _setNextActionCd(allyAttackIntervalTicks(ally, _ast)); allyAttackOnce(ally);
            } else if (ally.cls === 'mage') {
                allyActWithSkillGate(ally, allyMageAct);   
                _setNextActionCd(allyAttackIntervalTicks(ally, _ast));
            } else {
                let wpn = (ally.eq && ally.eq.wpn) ? DB.items[ally.eq.wpn.id] : null;
                
                
                let _actFn = (ally.cls === 'elf') ? allyElfAct : (ally.cls === 'dark') ? allyDarkAct : (ally.cls === 'knight') ? allyKnightAct : (ally.cls === 'dragon') ? allyDragonAct : (ally.cls === 'illusion') ? allyIllusionAct : (ally.cls === 'warrior') ? allyWarriorAct : (ally.cls === 'royal') ? allyRoyalAct : null;
                if (_actFn) { allyActWithSkillGate(ally, _actFn); _setNextActionCd(allyAttackIntervalTicks(ally, _ast)); }
                else { _setNextActionCd(allyAttackIntervalTicks(ally, _ast)); allyAttackOnce(ally); }   
            }
        }
        
        
        
        {
            let _offItv = allyOffhandIntervalTicks(ally, _ast);
            if (_ccBlock || _offItv <= 0) { ally._offAtkCd = 0; }
            else {
                let _before = Number.isFinite(ally._offAtkCd) ? ally._offAtkCd : 0;
                if ((ally._offAtkCd = _before - 1) <= 0) {
                    let _rem = _before > 0 ? Math.min(0, ally._offAtkCd) : 0;   
                    ally._offAtkCd = Math.max(0.000001, _offItv + _rem);
                    let _ot = getTarget();
                    if (window.GiranCombat?.inWorld()) _ot = allyFieldTarget(ally, _ot, 'basic');
                    if (_ot && _ot.curHp > 0) allyDualWieldOffhandAttack(ally, _ot);
                }
            }
        }
        } finally { if (_iAura && _iBase && (ally._recompN || 0) === _iRn) { ally.d.extraDmg = _iBase.ed; ally.d.extraHit = _iBase.eh; ally.d.magicDmg = _iBase.md; ally.d.meleeDmg = _iBase.mel; }   
                   _dpsAllyTurn = false; let _ad = _dpsDealt(_dpsASnap); if (_ad > 0) _dpsAddAlly(ally, _ad);
                   if (_ad > 0 && typeof threatCommitDiff === 'function') threatCommitDiff(_dpsASnap, ally); }   
    });
}


function allyTryHeal(ally, petHealthCaps) {
    let sid = ally._healSkill; if (!sid) return false;
    if ((ally._healCastCd || 0) > 0) return false;   
    let sk = DB.skills[sid]; if (!sk) return false;
    if (!allySkillElementOk(ally, sid)) return false;   
    
    
    if (sk.type === 'atk' && sk.healSlot) {
        let cost0 = (ally.d && typeof ally.d.getMpCost === 'function') ? ally.d.getMpCost(sk.mp || 0, sk.tier) : (sk.mp || 0);
        if (ally._setIllusion3 && isSupportSkill(sk)) cost0 = Math.max(1, Math.ceil(cost0 / 2));   
        if ((ally.mp || 0) < cost0) return false;
        let thr0 = ((ally._healHpPct != null ? ally._healHpPct : 70) / 100);
        if (((ally.curHp || 0) / (ally.mhp || 1)) >= thr0) return false;
        const spatial = window.GiranCombat?.inWorld();
        let t0 = getTarget();
        if (spatial) t0 = allyFieldTarget(ally, t0, 'magic');
        if (!t0 || t0.curHp <= 0) return false;
        ally.mp -= cost0; allyManaMasteryRefund(ally, cost0);
        if (spatial) GiranCombat.bind(t0, () => allyCastMagic(ally, sk));
        else allyCastMagic(ally, sk);
        ally._healCastCd = allyAtkSkillInterval(ally, false, ally._healCastCd);
        ally._lastHealCastSupport = false;
        return true;
    }
    let isHeal = (sk.type === 'heal' && !sk.autoBuff && !sk.hot && !['sk_antidote', 'sk_holy_light', 'sk_cancel'].includes(sid));
    if (!isHeal) return false;
    if (ally._healSkillCds && (ally._healSkillCds[sid] || 0) > 0) return false;
    let cost = (ally.d && typeof ally.d.getMpCost === 'function') ? ally.d.getMpCost(sk.mp || 0, sk.tier) : (sk.mp || 0);   
    if (ally._setIllusion3 && isSupportSkill(sk)) cost = Math.max(1, Math.ceil(cost / 2));   
    if ((ally.mp || 0) < cost) return false;
    let thr = ((ally._healHpPct != null ? ally._healHpPct : 70) / 100);
    let cand = (typeof healBeneficiaries === 'function') ? healBeneficiaries() : (!player.dead ? [player, ally] : [ally]);   
    let lowest = null, lowestPct = thr;   
    for (let c of cand) {
        
        let maxHp;
        if (petHealthCaps && c !== player && c.curHp == null && c.form && typeof PET_BOOK !== 'undefined' && PET_BOOK[c.form]) {
            maxHp = petHealthCaps.get(c);
            if (maxHp === undefined) { maxHp = _supMhp(c); petHealthCaps.set(c, maxHp); }
        } else maxHp = _supMhp(c);
        const pct = _supHp(c) / maxHp;
        if (pct < lowestPct) { lowestPct = pct; lowest = c; }
    }
    if (!lowest) return false;   
    ally.mp -= cost; allyManaMasteryRefund(ally, cost);
    let d = ally.d || {};
    if (sk.healCooldownTicks) { if (!ally._healSkillCds) ally._healSkillCds = {}; ally._healSkillCds[sid] = sk.healCooldownTicks; }
    let _actual = 0, _hit = 1;
    if (sk.groupHeal) {
        _hit = 0;
        cand.forEach(c => {
            let _before = _supHp(c);
            let _heal = rollHealingSpell(sk, d, ally, c);
            if (!sk.ignoreWaterVital) _heal = waterVitalHeal(_heal, c);
            _supHeal(c, _heal);
            if(_supHp(c)>_before){window.__dimMapNative?.(ally,sk.n,c,'heal'); }_actual += Math.max(0, _supHp(c) - _before); _hit++;
        });
    } else {
        let heal = rollHealingSpell(sk, d, ally, lowest);
        if (!sk.ignoreWaterVital) heal = waterVitalHeal(heal, lowest);   
        let _before = _supHp(lowest);
        _supHeal(lowest, heal);
        _actual = Math.max(0, _supHp(lowest) - _before);if(_actual>0){window.__dimMapNative?.(ally,sk.n,lowest,'heal'); }
    }
    
    if (typeof _allySpriteTrigger === 'function') _allySpriteTrigger(ally, 'skill', sk.n);
    if (typeof threatHeal === 'function') threatHeal(ally, _actual);   
    if (GiranPartyView.shows(lowest) && typeof playSelfFx === 'function') { try { playSelfFx(sk.n, (typeof _partyMemberRect === 'function') ? _partyMemberRect(lowest) : null); } catch (e) {} }
    if (sk.groupHeal) logCombat(`<span class="text-emerald-300 font-bold">\u5354\u529b·${ally._allyName}</span> \u65bd\u653e ${sk.n}\uff0c\u7acb\u5373\u6cbb\u7652\u5168\u968a ${_hit} \u540d\u6210\u54e1\uff0c\u5171\u6062\u5fa9 ${_actual} \u9ede HP\u3002`, 'heal', 'mercenary');
    else { let _who = (typeof _supName === 'function') ? _supName(lowest) : ((lowest === player) ? (player.name || '\u4f60') : ('\u5354\u529b·' + lowest._allyName)); logCombat(`<span class="text-emerald-300 font-bold">\u5354\u529b·${ally._allyName}</span> \u65bd\u653e ${sk.n}\uff0c\u70ba ${_who} \u6062\u5fa9 ${_actual} \u9ede HP\u3002`, 'heal', 'mercenary'); }
    ally._healCastCd = allyAtkSkillInterval(ally, true, ally._healCastCd);
    ally._lastHealCastSupport = true;
    return true;
}



function allyTryPotion(ally) {
    if (!ally || ally._downed) return;
    if (typeof pvpArenaPotionBlocked === 'function' && pvpArenaPotionBlocked()) return;   
    let thr = allyPotHpPct(ally);   
    if (thr <= 0) return;                                   
    if ((ally._potCd || 0) > 0) return;                     
    let mhp = ally.mhp || 1, cur = ally.curHp || 0;
    if (cur <= 0) return;                                   
    if (cur > mhp * thr / 100) return;                      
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
        logSys(`\u81ea\u52d5\u6d88\u8017 ${_need * _unit} \u91d1\u5e63\u8cfc\u8cb7\u4e86 ${_need} \u74f6${pdef.n}\uff08\u4f9b\u5354\u529b\u50ad\u5175\u98f2\u7528\uff09\u3002`);
        stack = player.inv.find(i => i.id === potId && (i.cnt || 0) > 0);
        if (!stack) return;                                 
    }
    stack.cnt--; if (stack.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== stack.uid);   
    let _conPct = (typeof getConPotionPct === 'function') ? getConPotionPct((ally.d && ally.d.con) || 0) : 0;   
    let _dollPot = (ally.eq && ally.eq.doll && DB.items[ally.eq.doll.id]) ? (DB.items[ally.eq.doll.id].potionBonus || 0) : 0;   
    let h = Math.max(1, Math.floor(potionHealBase(pdef, ally) *   (1 + (_conPct + _dollPot) / 100)));   
    if (window.AFK_RELIC_RUNTIME) h=window.AFK_RELIC_RUNTIME.foreignHeal(ally,h,'potion',{item:pdef});
    if (ally.statuses && ally.statuses.potionFrost > 0 && !(window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.ignorePotionReduction(ally)))   h = Math.max(1, Math.floor(h * 0.5));   
    if (ally.statuses && ally.statuses.foulWater > 0 && !(window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.ignorePotionReduction(ally)))   h = Math.max(1, Math.floor(h * 0.5));   
    ally.curHp = Math.min(mhp, cur + h);
    if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.foreignHealDone(ally,h,'onPotion');  
    ally._potCd = 10;                                       
    logCombat(`<span class="text-emerald-300 font-bold">\u5354\u529b·${ally._allyName}</span> \u98f2\u7528 ${pdef.n}\uff0c\u6062\u5fa9 ${h} \u9ede HP\u3002`, 'heal', 'mercenary');
}

function allyTryBluePotion(ally) {
    if (!ally || ally._downed || state.ticks % 10 !== 0 || typeof document === 'undefined') return;
    let useChk = document.getElementById('set-blue');
    if (!useChk || !useChk.checked) {
        if (ally.buffs && (ally.buffs.blue || 0) > 0) { ally.buffs.blue = 0; try { _allyLevelRecompute(ally); } catch (e) {} }
        return;
    }
    if (!ally.buffs) ally.buffs = {};
    if ((ally.buffs.blue || 0) > 0) return;
    let def = DB.items.potion_blue;
    let stack = player.inv && player.inv.find(i => i.id === 'potion_blue' && (i.cnt || 0) > 0);
    if (!stack) {
        
        let unit = (typeof shopPrice === 'function') ? shopPrice(def.p || 0) : (def.p || 0);
        let need = 100;
        if ((player.gold || 0) < need * unit) return;
        player.gold -= need * unit;
        gainItem('potion_blue', need, true, true);
        logSys(`\u81ea\u52d5\u6d88\u8017 ${need * unit} \u91d1\u5e63\u8cfc\u8cb7\u4e86 ${need} \u74f6${def.n}\uff08\u4f9b\u5354\u529b\u50ad\u5175\u98f2\u7528\uff09\u3002`);
        stack = player.inv.find(i => i.id === 'potion_blue' && (i.cnt || 0) > 0);
        if (!stack) return;
    }
    if ((stack.cnt || 1) > 1) stack.cnt--; else player.inv = player.inv.filter(i => i !== stack);
    ally.buffs.blue = def.dur || 600;
    try { _allyLevelRecompute(ally); } catch (e) {}
}



function reviveMercenary(slotN, method) {
    slotN = String(slotN);
    let ally = (player.allies || []).find(a => a && String(a._slot) === slotN);
    if (!ally) return;
    if (!ally._downed) { logSys(`<span class="text-slate-400">${ally._allyName} \u4e26\u672a\u5012\u5730\u3002</span>`); return; }
    if (method === 'rez') {
        
        if (player.dead) { logSys(`<span class="text-red-400">\u4f60\u5df2\u6b7b\u4ea1\uff0c\u7121\u6cd5\u65bd\u653e \u8fd4\u751f\u8853\u3002</span>`); return; }
        if (!player.skills || !player.skills.includes('sk_resurrection')) { logSys(`<span class="text-red-400">\u5c1a\u672a\u5b78\u6703 \u8fd4\u751f\u8853\uff0c\u7121\u6cd5\u7acb\u5373\u5fa9\u6d3b\uff08\u53ef\u6539\u7528\u5fa9\u6d3b\u5377\u8ef8·\u6b7b\u4ea1 15 \u79d2\u5f8c\uff09\u3002</span>`); return; }
        let rk = DB.skills.sk_resurrection;
        let cost = rk ? player.d.getMpCost(rk.mp, rk.tier) : Infinity;
        if ((player.mp || 0) < cost) { logSys(`<span class="text-red-400">MP \u4e0d\u8db3\u4ee5\u65bd\u653e \u8fd4\u751f\u8853\uff08\u9700 ${cost}\uff09\u3002</span>`); return; }
        player.mp -= cost;
        _reviveAllyDone(ally, '\u8fd4\u751f\u8853');
        return;
    }
    
    if ((ally._reviveCd || 0) > 0) { logSys(`<span class="text-slate-400">\u5fa9\u6d3b\u5377\u8ef8\u9808\u6b7b\u4ea1 15 \u79d2\u5f8c\u624d\u80fd\u4f7f\u7528\uff0c${ally._allyName} \u9084\u9700 ${Math.ceil(ally._reviveCd / 10)} \u79d2\uff08\u6216\u7528\u8fd4\u751f\u8853\u7acb\u5373\u5fa9\u6d3b\uff09\u3002</span>`); return; }
    let sc = player.inv && player.inv.find(i => i.id === 'scroll_revive');
    if (!sc || (sc.cnt || 0) <= 0) { logSys(`<span class="text-red-400">\u9700\u8981\u300c\u5fa9\u6d3b\u5377\u8ef8\u300d\u624d\u80fd\u65bc\u539f\u5730\u5fa9\u6d3b ${ally._allyName}\uff08\u6216\u7528\u8fd4\u751f\u8853\u3001\u6216\u56de\u6751\u514d\u8cbb\u5fa9\u6d3b\u5168\u9ad4\u5012\u5730\u50ad\u5175\uff09\u3002</span>`); return; }
    sc.cnt--; if (sc.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== sc.uid);   
    _reviveAllyDone(ally, '\u5fa9\u6d3b\u5377\u8ef8');
}



function tryAutoReviveMercScroll(ally) {
    if (!ally || !ally._downed) return false;
    if ((ally._reviveCd || 0) > 0 && !playerHasAutoReviveEarring()) return false;            
    let sc = player.inv && player.inv.find(i => i.id === 'scroll_revive' && (i.cnt || 0) > 0);
    if (!sc) return false;                                                                    
    sc.cnt--; if (sc.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== sc.uid);          
    _reviveAllyDone(ally, '\u5fa9\u6d3b\u5377\u8ef8\uff08\u81ea\u52d5\uff09');
    return true;
}
function _reviveAllyDone(ally, via) {
    ally._downed = false;
    ally.curHp = Math.max(1, Math.floor((ally.mhp || 1) * 0.5));
    ally.mp = ally.mmp || 0;
    ally._reviveCd = 0;
    ally.statuses = {};   
    logSys(`<span class="text-emerald-300 font-bold">\u4f7f\u7528 ${via}\uff0c\u5354\u529b\u50ad\u5175 ${ally._allyName} \u539f\u5730\u5fa9\u6d3b\uff08HP 50%\uff09\uff01</span>`);
    saveGame(); updateUI();
    try { renderSquadPanel(); } catch (e) {}
    if (GiranPartyView.shows(ally) && typeof playSelfFx === 'function') { try { setTimeout(function () { playSelfFx('\u8fd4\u751f\u8853', (typeof _partyMemberRect === 'function') ? _partyMemberRect(ally) : null); }, 30); } catch (e) {} }   
}

function reviveDownedMercsAtTown() {
    if (!player || !player.allies) return;
    let n = 0;
    player.allies.forEach(a => { if (a) { let _wd = a._downed; a._downed = false; a.curHp = a.mhp; a.mp = a.mmp; a._reviveCd = 0; a.statuses = {}; if (_wd) n++; } });   
    if (n) { try { logSys(`<span class="text-emerald-300">\u56de\u5230\u5b89\u5168\u5340\uff0c${n} \u540d\u5012\u5730\u7684\u5354\u529b\u50ad\u5175\u5df2\u6062\u5fa9\u3002</span>`); } catch (e) {} try { renderSquadPanel(); } catch (e) {} }
}

function _allyLevelRecompute(ally) {
    let _keepHp = ally.curHp, _keepMp = ally.mp;
    let _save = player;
    
    
    if (_save) { ally.cardDex = _save.cardDex; ally.equipDex = _save.equipDex; ally.miscDex = _save.miscDex; }
    window.GiranPartyEffects?.attach(ally,_save);
    player = ally; let ok = true;
    _recomputingAlly = true;   
    try { recomputeStats(); } catch (e) { ok = false; }
    _recomputingAlly = false;
    delete ally.cardDex; delete ally.equipDex; delete ally.miscDex; delete ally.relicDex;   
    player = _save;
    
    
    if (state && state.inTick) window._allyCalcDirty = true; else calcStats();   
    ally._recompN = (ally._recompN || 0) + 1;   
    if (ok) { _applyMercCubeRes(ally); let _rm = royalAllyMult(); if (_rm !== 1) { ally.mhp = Math.max(1, Math.floor((ally.mhp || 1) * _rm)); ally.mmp = Math.floor((ally.mmp || 0) * _rm); } ally.curHp = Math.max(1, Math.min(_keepHp != null ? _keepHp : ally.mhp, ally.mhp || 1)); ally.mp = Math.min(_keepMp != null ? _keepMp : ally.mmp, ally.mmp || 0); }   
    
    
    
    if (ok && ally.summon && typeof refreshSummonBalance === 'function') { try { refreshSummonBalance(ally.summon, ally); } catch (e) {} }
}




function refreshAllyOnce(slotN) {
    slotN = String(slotN);
    let cur = (player.allies || []).find(a => a && a._slot === slotN);
    if (!cur) return { kind: 'skip', msg: '' };
    _allyQuestLootBucket(cur);   
    snapshotMercPrefs(cur);   
    
    let _curSeed = _slotCharEnSeed(slotN);
    if (cur.enSeed && _curSeed && _curSeed !== cur.enSeed) {
        let m0 = _settleAllyExp(cur, 'dismiss');
        player.allies = player.allies.filter(a => a && a._slot !== slotN);
        return { kind: 'dismiss', msg: `<span class="text-amber-300">\u5b58\u6a94 ${slotN} \u5df2\u5efa\u7acb\u65b0\u89d2\u8272\uff0c\u539f\u968a\u54e1 ${cur._allyName} \u5df2\u89e3\u6563\u3002</span>${m0 ? ' ' + m0 : ''}` };
    }
    let _pendingAlignment = Math.trunc(Number(cur._alignmentDelta) || 0);
    let _effectiveAlignment = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(cur.alignmentValue) : Math.max(-32767, Math.min(32767, Math.round(Number(cur.alignmentValue) || 0)));
    let m = _settleAllyExpDirect(cur, 'refresh');
    if (m === null) m = _settleAllyExp(cur, 'refresh');   
    let fresh = buildAlly(slotN);             
    if (!fresh) {
        player.allies = player.allies.filter(a => a && a._slot !== slotN);
        return { kind: 'dismiss', msg: `<span class="text-amber-300">\u5b58\u6a94 ${slotN} \u5df2\u7121\u53ef\u7528\u89d2\u8272\uff0c\u968a\u54e1\u5df2\u89e3\u6563\u3002</span>${m ? ' ' + m : ''}` };
    }
    if (cur.giranRetiredItems?.length) {
        const saved = fresh.giranRetiredItems ||= [];
        const key = row => row.item?.uid || JSON.stringify(row);
        const known = new Set(saved.map(key));
        for (const row of cur.giranRetiredItems) if (!known.has(key(row))) { saved.push(row); known.add(key(row)); }
    }
    if (_pendingAlignment) fresh.alignmentValue = _effectiveAlignment;   
    fresh._hiredAt = Number(cur._hiredAt) || 0;   
    let idx = player.allies.findIndex(a => a && a._slot === slotN);
    if (idx !== -1) player.allies[idx] = fresh; else player.allies.push(fresh);
    return { kind: 'refresh', msg: m };
}




function refreshAllAllies() {
    try {
        let slots = ((player && player.allies) || []).map(a => a && a._slot).filter(s => s != null);
        if (!slots.length) return 0;
        let n = 0;
        slots.forEach(s => {
            let r = refreshAllyOnce(s);
            if (r.msg) logSys(r.msg);
            if (r.kind === 'refresh') n++;
        });
        
        
        
        let _hiredMap = mercEmploymentMap();
        (player.allies || []).slice().forEach(a => {
            if (!a || a._slot == null) return;
            let rival = _hiredMap[String(a._slot)];
            if (!rival || !mercClaimLosesTo(a, rival)) return;
            snapshotMercPrefs(a);
            let m2 = _settleAllyExp(a, 'dismiss');
            player.allies = player.allies.filter(x => x !== a);
            logSys(`<span class="text-amber-300">${a._allyName || ('\u5b58\u6a94 ' + a._slot)} \u5df2\u53d7\u50f1\u65bc ${rival.employerName}\uff0c\u540c\u4e00\u500b\u89d2\u8272\u4e0d\u80fd\u540c\u6642\u53d7\u50f1\u65bc\u5169\u4f4d\u50f1\u4e3b\uff0c\u5df2\u81ea\u52d5\u89e3\u6563\u3002</span>${m2 ? ' ' + m2 : ''}`);
        });
        try { saveGame(); } catch (e) {}
        try { syncMercenaryEmploymentRegistry(true); } catch (e) {}
        if (n > 0) logSys(`<span class="text-sky-300">\u5df2\u4f9d\u6700\u65b0\u5b58\u6a94\u66f4\u65b0 ${n} \u540d\u968a\u54e1\u7684\u8cc7\u6599\u3002</span>`);
        return n;
    } catch (e) { return 0; }
}





const MERC_LEDGER_KEY = 'fb5_merc_exp_ledger';
const MERC_LEDGER_LOCK_KEY = 'fb5_merc_exp_ledger_lock';
const MERC_LEDGER_LOCK_TTL = 5000;                         
const MERC_LEDGER_KEEP_CLAIMED = 7 * 24 * 3600 * 1000;     
const MERC_LEDGER_KEEP_UNCLAIMED = 90 * 24 * 3600 * 1000;  
let _mercLockToken = null;   
function _mercLedgerLocked(fn) {   
    let token = 'T' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 1e9).toString(36);
    try {
        let cur = localStorage.getItem(MERC_LEDGER_LOCK_KEY);
        if (cur) { let ts = parseInt(cur.split('|')[1] || '0', 10); if (Date.now() - ts < MERC_LEDGER_LOCK_TTL) return false; }   
        localStorage.setItem(MERC_LEDGER_LOCK_KEY, token + '|' + Date.now());
        let chk = localStorage.getItem(MERC_LEDGER_LOCK_KEY);
        if (!chk || chk.indexOf(token) !== 0) return false;
    } catch (e) { return false; }
    _mercLockToken = token;
    try { fn(); } finally { _mercLockToken = null; try { let c2 = localStorage.getItem(MERC_LEDGER_LOCK_KEY); if (c2 && c2.indexOf(token) === 0) localStorage.removeItem(MERC_LEDGER_LOCK_KEY); } catch (e) {} }
    return true;
}
function _mercLedgerHoldingLock() {   
    try { let c = localStorage.getItem(MERC_LEDGER_LOCK_KEY); return !!(c && _mercLockToken && c.indexOf(_mercLockToken) === 0); } catch (e) { return false; }
}
function _mercLedgerRead() { try { let raw = _lzGet(MERC_LEDGER_KEY); let a = raw ? JSON.parse(raw) : []; return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function _mercLedgerWrite(list) {   
    if (!_mercLedgerHoldingLock()) return false;   
    let now = Date.now();
    list = (list || []).filter(r => r && (r.claimed ? (now - (r.claimedAt || 0)) < MERC_LEDGER_KEEP_CLAIMED : (now - (r.ts || now)) < MERC_LEDGER_KEEP_UNCLAIMED));
    try { _lzSet(MERC_LEDGER_KEY, JSON.stringify(list)); return true; } catch (e) { return false; }
}
let _mercLedgerOutbox = [];   
function _mercSyncPlayerOutbox() {   
    try { if (player && player.cls) player.mercLedgerOutbox = _mercLedgerOutbox.slice(); } catch (e) {}
}
function _mercLedgerFlush() {
    if (!_mercLedgerOutbox.length) { _mercSyncPlayerOutbox(); return; }
    let batch = _mercLedgerOutbox;
    let wrote = false;
    let ok = _mercLedgerLocked(() => {
        let led = _mercLedgerRead();
        let have = new Set(led.map(r => r && r.uid));
        batch.forEach(r => { if (r && r.uid && !have.has(r.uid)) { led.push(r); have.add(r.uid); } });   
        wrote = _mercLedgerWrite(led);
        if (wrote) {   
            let have2 = new Set(_mercLedgerRead().map(r => r && r.uid));
            if (!batch.every(r => !r || have2.has(r.uid))) wrote = false;
        }
    });
    if (ok && wrote) { _mercLedgerOutbox = []; _mercSyncPlayerOutbox(); }
    else setTimeout(_mercLedgerFlush, 1500 + Math.floor(Math.random() * 1000));   
}
if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('pagehide', () => { try { _mercLedgerFlush(); } catch (e) {} });   

function mercLedgerPurgeSlot(slotN) {
    try {
        slotN = String(slotN);
        _mercLedgerOutbox = _mercLedgerOutbox.filter(r => !r || String(r.slot) !== slotN);   
        _mercSyncPlayerOutbox();
        _mercLedgerLocked(() => {                                                             
            let led = _mercLedgerRead();
            let kept = led.filter(r => !r || String(r.slot) !== slotN);
            if (kept.length !== led.length) _mercLedgerWrite(kept);
        });
    } catch (e) {}
}


function _settleAllyExp(ally, reason) {
    try {
        if (!ally) return '';
        let banked = Math.floor(ally._expGained || 0);
        let alignmentDelta = Math.trunc(Number(ally._alignmentDelta) || 0);
        if (banked <= 0 && !alignmentDelta) return '';
        let rec = {
            uid: 'MX' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 1e9).toString(36),                            
            party: (player && player.name ? player.name : '?') + '@' + (typeof currentSlot !== 'undefined' ? currentSlot : '?'),   
            slot: String(ally._slot), cls: ally.cls, name: ally.name || '', enSeed: ally.enSeed || '',                     
            exp: banked, alignmentDelta: alignmentDelta, ts: Date.now(), reason: reason || 'dismiss', claimed: false
        };
        ally._expGained = 0;
        ally._alignmentDelta = 0;
        _mercLedgerOutbox.push(rec); _mercSyncPlayerOutbox(); _mercLedgerFlush();   
        let parts = [];
        if (banked > 0) parts.push(`${banked.toLocaleString()} \u7d93\u9a57`);
        if (alignmentDelta) parts.push(`\u6027\u5411 ${alignmentDelta > 0 ? '+' : ''}${alignmentDelta.toLocaleString()}`);
        return `<span class="text-emerald-300">${ally._allyName} \u7d2f\u7a4d\u7684 ${parts.join('\u3001')}\u5df2\u8a18\u5165\u5f85\u9818\u5e33\u672c\uff08\u8a72\u89d2\u8272\u4e0b\u6b21\u8f09\u5165\u6216\u56de\u6751\u6642\u9818\u53d6\uff09\u3002</span>`;
    } catch (e) { return ''; }
}


function _settleAllyExpDirect(ally, reason) {
    try {
        if (!ally) return '';
        let banked = Math.max(0, Math.floor(Number(ally._expGained) || 0));
        let alignmentDelta = Math.trunc(Number(ally._alignmentDelta) || 0);
        if (banked <= 0 && !alignmentDelta) return '';

        let ctx = reason === '\u591a\u4eba\u7d50\u7b97' ? _readAllySource(ally._slot, false) : _allyManagerSource(ally._slot, false);
        if (!ctx || (ally.enSeed && ctx.source.enSeed && ally.enSeed !== ctx.source.enSeed)) return null;
        let beforeLv = Math.max(1, Math.floor(Number(ctx.source.lv) || 1));
        try {
            _withAllyEquipmentContext(ctx.source, () => {
                if (banked > 0) {
                    ctx.source.exp = Math.max(0, Math.floor(Number(ctx.source.exp) || 0)) + banked;
                    while ((ctx.source.lv || 1) < (typeof window.__afkLvCap === 'function' ? window.__afkLvCap(ctx.source) : 100) && ctx.source.exp >= getExpReq(ctx.source.lv)) {    
                        ctx.source.exp -= getExpReq(ctx.source.lv);
                        ctx.source.lv++;
                        if (ctx.source.lv >= 50) ctx.source.bonus = (ctx.source.bonus || 0) + 1;
                    }
                    if ((ctx.source.lv || 1) >= (typeof window.__afkLvCap === 'function' ? window.__afkLvCap(ctx.source) : 100)) ctx.source.exp = 0;    
                }
                if (alignmentDelta) {
                    let value = (Number(ctx.source.alignmentValue) || 0) + alignmentDelta;
                    ctx.source.alignmentValue = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(value) : Math.max(-32767, Math.min(32767, Math.round(value)));
                }
                if ((ctx.source.lv || 1) > beforeLv) calcStats();
            });
            if (!_lzSet('lineage_idle_save_' + ctx.slotN, _saveWrap(JSON.stringify(ctx.doc)))) return null;
        } catch (e) { return null; }

        ally._expGained = 0;
        ally._alignmentDelta = 0;
        try { saveGame(); } catch (e) {}   
        let parts = [];
        if (banked > 0) parts.push(`${banked.toLocaleString()} \u7d93\u9a57`);
        if (alignmentDelta) parts.push(`\u6027\u5411 ${alignmentDelta > 0 ? '+' : ''}${alignmentDelta.toLocaleString()}`);
        return `<span class="text-emerald-300">${ally._allyName} \u7d2f\u7a4d\u7684 ${parts.join('\u3001')}\u5df2\u76f4\u63a5\u7d50\u7b97\u81f3\u4f86\u6e90\u89d2\u8272\u3002</span>`;
    } catch (e) { return null; }
}



function settleAllyExpNow(silent) {
    try {
        if (!player || !Array.isArray(player.allies)) return 0;
        let n = 0;
        player.allies.forEach(a => {
            if (!a || a._slot == null || !((Number(a._expGained) || 0) > 0 || a._alignmentDelta)) return;
            let m = _settleAllyExpDirect(a, '\u591a\u4eba\u7d50\u7b97');
            if (m === null) m = _settleAllyExp(a, 'town');
            if (m) { n++; if (!silent) logSys(m); }
        });
        return n;
    } catch (e) { return 0; }
}
window.settleAllyExpNow = settleAllyExpNow;
(function () {
    let wasBusy = false, last = Date.now();
    setInterval(() => {
        try {
            let busy = !!(window.__afk && typeof window.__afk.busy === 'function' && window.__afk.busy()) || !!(typeof state !== 'undefined' && state && state.ff);
            if (busy) { wasBusy = true; return; }
            if (typeof player === 'undefined' || !player || !player.cls || !Array.isArray(player.allies) || !player.allies.length) { wasBusy = false; return; }
            if (wasBusy || Date.now() - last >= 10 * 60000) { settleAllyExpNow(!wasBusy); wasBusy = false; last = Date.now(); }
        } catch (e) {}
    }, 5000);
})();




function mercExpClaimPending(_retry) {
    try {
        if (!player || !player.cls || typeof currentSlot === 'undefined' || currentSlot == null) return;
        let total = 0, alignmentDelta = 0, questLoot = {}, _writeFail = false;
        let ok = _mercLedgerLocked(() => {
            let led = _mercLedgerRead(), hit = false;
            led.forEach(r => {
                if (!r || r.claimed) return;
                if (String(r.slot) !== String(currentSlot) || r.cls !== player.cls) return;   
                
                
                
                
                let _seedSame = !!(r.enSeed && player.enSeed && r.enSeed === player.enSeed);
                if (r.enSeed && player.enSeed && !_seedSame) return;
                if (!_seedSame && (r.name || '') !== (player.name || '')) return;
                total += Math.max(0, Math.floor(r.exp || 0));
                alignmentDelta += Math.trunc(Number(r.alignmentDelta) || 0);
                (r.questLoot || []).forEach(row => {
                    let id = Array.isArray(row) ? row[0] : null;
                    let cnt = Math.max(0, Math.floor(Number(Array.isArray(row) ? row[1] : 0) || 0));
                    if (id && cnt > 0 && DB.items[id]) questLoot[id] = (questLoot[id] || 0) + cnt;
                });
                r.claimed = true; r.claimedAt = Date.now(); hit = true;   
            });
            if (hit && !_mercLedgerWrite(led)) { total = 0; alignmentDelta = 0; questLoot = {}; _writeFail = true; }   
        });
        if (!ok || _writeFail) { if ((_retry || 0) < 5) setTimeout(() => mercExpClaimPending((_retry || 0) + 1), 1200 + Math.floor(Math.random() * 800)); return; }
        if (total <= 0 && !alignmentDelta && !Object.keys(questLoot).length) return;
        let before = player.lv || 1;
        if (total > 0) {
            player.exp = (player.exp || 0) + total;
            while ((player.lv || 1) < (typeof window.__afkLvCap === 'function' ? window.__afkLvCap(player) : 100) && player.exp >= getExpReq(player.lv)) { player.exp -= getExpReq(player.lv); player.lv++;     if (player.lv >= 50) player.bonus = (player.bonus || 0) + 1; }   
            if ((player.lv || 1) >= (typeof window.__afkLvCap === 'function' ? window.__afkLvCap(player) : 100)) player.exp = 0;   
        }
        if (alignmentDelta) player.alignmentValue = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment((Number(player.alignmentValue) || 0) + alignmentDelta) : Math.max(-32767, Math.min(32767, Math.round((Number(player.alignmentValue) || 0) + alignmentDelta)));
        Object.keys(questLoot).forEach(id => gainItem(id, questLoot[id], true, true, false, true));
        let gained = (player.lv || 1) - before;
        if (gained > 0) { try { calcStats(); } catch (e) {} }
        if (Object.keys(questLoot).length) { try { renderTabs(); } catch (e) {} }
        try { saveGame(); } catch (e) {}   
        try { updateUI(); } catch (e) {}
        let claimParts = [];
        if (total > 0) claimParts.push(`\u7d93\u9a57 +${total.toLocaleString()}`);
        if (alignmentDelta) claimParts.push(`\u6027\u5411 ${alignmentDelta > 0 ? '+' : ''}${alignmentDelta.toLocaleString()}`);
        if (Object.keys(questLoot).length) claimParts.push(`\u4efb\u52d9\u9053\u5177 ${Object.keys(questLoot).map(id => `${DB.items[id].n}×${questLoot[id]}`).join('\u3001')}`);
        logSys(`<span class="text-emerald-300 font-bold">\u50ad\u5175\u51fa\u5f81${claimParts.join('\u3001')}</span>${gained > 0 ? `<span class="text-emerald-300">\uff0c\u5347 ${gained} \u7d1a\u81f3 Lv.${player.lv}\uff01</span>` : ''}`);
    } catch (e) {}
}
function toggleAlly(slotN) {
    slotN = String(slotN);
    if (!player.allies) player.allies = [];
    if (isAllyActive(slotN)) {
        let _dis = player.allies.find(a => a && a._slot === slotN);
        if (_dis) snapshotMercPrefs(_dis);   
        let _expMsg = _dis ? _settleAllyExp(_dis, 'dismiss') : '';   
        player.allies = player.allies.filter(a => a && a._slot !== slotN);
        logSys(`\u5354\u529b\u50ad\u5175\uff08\u5b58\u6a94 ${slotN}\uff09\u5df2\u89e3\u6563\u3002${_expMsg}`);
    } else {
        let _allyCap = allyActiveCap();
        if (player.allies.filter(Boolean).length >= _allyCap) {
            logSys(`<span class="text-red-400">\u5354\u529b\u50ad\u5175\u6700\u591a\u540c\u6642\u4e0a\u5834 ${_allyCap} \u540d\uff0c\u8acb\u5148\u89e3\u9664\u4e00\u540d\u518d\u62db\u52df\u3002</span>`);
            saveGame(); updateUI();
            let _c2 = document.getElementById('interaction-content'); if(_c2) renderAllyNPC(_c2);
            return;
        }
        let sum = slotSummary(slotN);
        let _hired = sum ? mercSlotHiredByOther(slotN) : null;   
        if (!sum) { logSys(`<span class="text-red-400">\u5b58\u6a94 ${slotN} \u6c92\u6709\u53ef\u7528\u7684\u89d2\u8272\u3002</span>`); }
        else if (!!sum.classic !== !!player.classicMode) {   
            logSys(`<span class="text-red-400">\u53ea\u80fd\u62db\u52df\u8207\u672c\u89d2\u8272\u300c\u76f8\u540c\u6a21\u5f0f\uff08\u4e00\u822c\uff0f\u7d93\u5178\uff09\u300d\u7684\u5b58\u6a94\u50ad\u5175\u3002</span>`);
        }
        else if (typeof antharasHelperSlots === 'function' && antharasHelperSlots().includes(String(slotN))) {   
            logSys(`<span class="text-red-400">${sum.name} \u76ee\u524d\u64d4\u4efb\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u52a9\u6230\u8005\uff0c\u7121\u6cd5\u62db\u52df\uff1b\u8acb\u5148\u5230\u5a01\u9813\u6751\u627e\u591a\u9b6f\u5609\u8c9d\u723e\u89e3\u9664\u52a9\u6230\u3002</span>`);
        }
        else if (_hired) {   
            logSys(`<span class="text-red-400">${sum.name || ('\u5b58\u6a94 ' + slotN)} \u76ee\u524d\u5df2\u662f ${_hired.employerName} \u7684\u50ad\u5175\uff1b\u540c\u4e00\u500b\u89d2\u8272\u4e0d\u80fd\u540c\u6642\u53d7\u50f1\u65bc\u5169\u4f4d\u50f1\u4e3b\uff0c\u8acb\u5148\u7531\u8a72\u50f1\u4e3b\u89e3\u6563\u3002</span>`);
        }
        else {   
            let a = buildAlly(slotN);
            if (!a) { logSys(`<span class="text-red-400">\u5b58\u6a94 ${slotN} \u6c92\u6709\u53ef\u7528\u7684\u89d2\u8272\u3002</span>`); }
            else {
                a._hiredAt = Date.now();   
                player.allies.push(a);
                logSys(`<span class="text-emerald-300 font-bold">${a._allyName}\uff08\u5b58\u6a94 ${slotN}\uff0cLv.${sum.lv}\uff09\u52a0\u5165\u4f5c\u6230\uff01</span>`);
                
                
                try { saveGame(); } catch (e) {}
                let _rival = mercSlotHiredByOther(slotN);
                if (_rival && mercClaimLosesTo(a, _rival)) {
                    player.allies = player.allies.filter(x => x !== a);
                    logSys(`<span class="text-red-400">${a._allyName} \u5728\u540c\u4e00\u6642\u9593\u5df2\u88ab ${_rival.employerName} \u62db\u52df\uff0c\u672c\u6b21\u62db\u52df\u53d6\u6d88\u3002</span>`);
                }
            }
        }
    }
    saveGame(); syncMercenaryEmploymentRegistry(true); updateUI();
    let _c = document.getElementById('interaction-content'); if(_c) renderAllyNPC(_c);
}

function dismissAlly(slotN) {
    slotN = String(slotN);
    let ally = (player.allies || []).find(a => a && String(a._slot) === slotN);
    if (!ally) {
        logSys(`<span class="text-slate-400">\u5b58\u6a94 ${slotN} \u7684\u5354\u529b\u50ad\u5175\u76ee\u524d\u4e0d\u5728\u968a\u4f0d\u4e2d\u3002</span>`);
        let _c0 = document.getElementById('interaction-content'); if (_c0) renderAllyNPC(_c0);
        return;
    }
    let name = ally._allyName || `\u5b58\u6a94 ${slotN}`;
    if (!confirm(`\u78ba\u5b9a\u8981\u89e3\u6563\u5354\u529b\u50ad\u5175\u300c${name}\u300d\u55ce\uff1f\n\uff08\u7d2f\u7a4d\u7d93\u9a57\u6703\u8a18\u5165\u5f85\u9818\u5e33\u672c\uff0c\u8a72\u89d2\u8272\u4e0b\u6b21\u8f09\u5165\u6216\u56de\u6751\u6642\u9818\u53d6\uff09`)) return;
    toggleAlly(slotN);
}
const ALLY_EQUIP_SLOT_NAME = {
    wpn:'\u4e3b\u624b\u6b66\u5668', offwpn:'\u526f\u624b\u6b66\u5668', arrow:'\u7bad\u77e2', helm:'\u982d\u76d4', armor:'\u76d4\u7532', shin:'\u811b\u7532', tshirt:'T\u6064',
    cloak:'\u6597\u7bf7', gloves:'\u624b\u5957', shield:'\u76fe\u724c\uff0f\u81c2\u7532', boots:'\u9577\u9774', belt:'\u8170\u5e36', amulet:'\u9805\u934a',
    ear:'\u8033\u74b0', ear1:'\u8033\u74b0 1', ear2:'\u8033\u74b0 2', ring:'\u6212\u6307', ring1:'\u6212\u6307 1', ring2:'\u6212\u6307 2', ring3:'\u6212\u6307 3', ring4:'\u6212\u6307 4',
    doll:'\u9b54\u6cd5\u5a03\u5a03'
};
function _allyManagerInTown() { return !!(mapState && String(mapState.current || '').startsWith('town_')); }
function _allySourceOpenElsewhere(slotN) {
    try {
        if (typeof _roleReadObject !== 'function' || typeof _rolePruneSessions !== 'function' || typeof ROLE_SESSION_REGISTRY_KEY === 'undefined') return null;
        let sessions = _rolePruneSessions(_roleReadObject(ROLE_SESSION_REGISTRY_KEY));
        return Object.keys(sessions).map(id => ({ id:id, row:sessions[id] })).find(x => x.id !== _roleSessionId && x.row && String(x.row.slot) === String(slotN)) || null;
    } catch (e) { return null; }
}
function _allyManagerSource(slotN, notify) {
    if (!_allyManagerInTown()) { if (notify) logSys('<span class="text-red-400">\u968a\u54e1\u88dd\u5099\u8207\u4efb\u52d9\u53ea\u80fd\u5728\u5b89\u5168\u5340\u7ba1\u7406\u3002</span>'); return null; }
    return _readAllySource(slotN, notify);
}
function _readAllySource(slotN, notify) {
    slotN = String(slotN);
    let ally = (player.allies || []).find(a => a && String(a._slot) === slotN);
    if (!ally) { if (notify) logSys('<span class="text-red-400">\u8a72\u89d2\u8272\u76ee\u524d\u4e0d\u5728\u968a\u4f0d\u4e2d\u3002</span>'); return null; }
    let active = _allySourceOpenElsewhere(slotN);
    if (active) { if (notify) logSys(`<span class="text-amber-300">${ally._allyName || ally.name} \u6b63\u5728\u53e6\u4e00\u500b\u904a\u6232\u5206\u9801\u4e2d\uff0c\u70ba\u907f\u514d\u5b58\u6a94\u4e92\u76f8\u8986\u84cb\uff0c\u66ab\u6642\u4e0d\u80fd\u7ba1\u7406\u3002</span>`); return null; }
    try {
        let stored = _saveUnwrap(_lzGet('lineage_idle_save_' + slotN));
        if (!stored || !stored.payload || (stored.signed && !stored.ok)) { if (notify) logSys('<span class="text-red-400">\u968a\u54e1\u4f86\u6e90\u5b58\u6a94\u7121\u6cd5\u5b89\u5168\u8b80\u53d6\u3002</span>'); return null; }
        let doc = JSON.parse(stored.payload), source = doc && doc.p;
        if (!source || !source.cls || (ally.enSeed && source.enSeed && ally.enSeed !== source.enSeed)) { if (notify) logSys('<span class="text-red-400">\u968a\u54e1\u4f86\u6e90\u89d2\u8272\u5df2\u8b8a\u66f4\uff0c\u7121\u6cd5\u7ba1\u7406\u88dd\u5099\u3002</span>'); return null; }
        source.inv = Array.isArray(source.inv) ? source.inv : [];
        source.eq = source.eq || {};
        return { slotN:slotN, ally:ally, doc:doc, source:source };
    } catch (e) { if (notify) logSys('<span class="text-red-400">\u968a\u54e1\u4f86\u6e90\u5b58\u6a94\u8b80\u53d6\u5931\u6557\u3002</span>'); return null; }
}
function _withAllyEquipmentContext(source, work) {
    let livePlayer = player, oldCalc = calcStats, oldTabs = renderTabs;
    let oldSkills = typeof renderSkillSelects === 'function' ? renderSkillSelects : null;
    let oldClose = typeof closeModal === 'function' ? closeModal : null;
    let oldRecompute = typeof _recomputingAlly === 'undefined' ? false : _recomputingAlly;
    player = source;
    _recomputingAlly = true;
    calcStats = function() { recomputeStats(); };
    renderTabs = function() {};
    if (oldSkills) renderSkillSelects = function() {};
    if (oldClose) closeModal = function() {};
    try { return work(); }
    finally {
        player = livePlayer;
        _recomputingAlly = oldRecompute;
        calcStats = oldCalc;
        renderTabs = oldTabs;
        if (oldSkills) renderSkillSelects = oldSkills;
        if (oldClose) closeModal = oldClose;
    }
}
function _saveManagedAllyEquipment(slotN, mutate) {
    let ctx = _allyManagerSource(slotN, true);
    if (!ctx) return false;
    let before = JSON.stringify({ inv:ctx.source.inv, eq:ctx.source.eq });
    try { _withAllyEquipmentContext(ctx.source, () => mutate(ctx.source)); }
    catch (e) { logSys('<span class="text-red-400">\u968a\u54e1\u88dd\u5099\u64cd\u4f5c\u5931\u6557\uff0c\u672a\u5beb\u5165\u4f86\u6e90\u5b58\u6a94\u3002</span>'); return false; }
    if (before === JSON.stringify({ inv:ctx.source.inv, eq:ctx.source.eq })) return false;
    try {
        if (!_lzSet('lineage_idle_save_' + ctx.slotN, _saveWrap(JSON.stringify(ctx.doc)))) throw new Error('write failed');
        let refreshed = refreshAllyOnce(ctx.slotN);
        if (refreshed && refreshed.msg) logSys(refreshed.msg);
        saveGame();
        updateUI();
        return true;
    } catch (e) {
        logSys('<span class="text-red-400">\u968a\u54e1\u88dd\u5099\u5beb\u5165\u5931\u6557\uff0c\u8acb\u78ba\u8a8d\u5132\u5b58\u7a7a\u9593\u5f8c\u91cd\u8a66\u3002</span>');
        return false;
    }
}
function _allyCloneInventory(inv) {
    return JSON.parse(JSON.stringify(Array.isArray(inv) ? inv : []));
}
function _allySnapshotEquipment(source) {
    return { inv:_allyCloneInventory(source.inv), eq:JSON.parse(JSON.stringify(source.eq || {})) };
}
function _allyRestoreEquipment(source, snapshot) {
    source.inv = snapshot.inv;
    source.eq = snapshot.eq;
}
function _allyEquippedEntries(eq) {
    return Object.keys(eq || {}).map(slot => ({ slot:slot, item:eq[slot] }))
        .filter(row => row.item && row.item.id !== 'wpn_shaha_arrow');
}
function _allyStillEquipped(source, item) {
    return Object.values(source.eq || {}).some(now => now && (now === item || (now.uid && item.uid && String(now.uid) === String(item.uid))));
}
function _allyAddToLeaderInventory(leader, item) {
    if (!Array.isArray(leader.inv)) leader.inv = [];
    let copy = { ...item, cnt:Math.max(1, Math.floor(item.cnt || 1)), uid:item.uid || uid() };
    copy.junk = false;
    delete copy.junkSince;
    delete copy._autoSellQty;
    delete copy._ruleJunk;
    copy._userKeep = true;
    let stack = copy.gw ? null : leader.inv.find(row => row && !row.gw && sameItemSig(row, copy));
    if (!stack) { leader.inv.push(copy); return; }
    stack.cnt = Math.max(1, Math.floor(stack.cnt || 1)) + copy.cnt;
    if (copy.lock) stack.lock = true;
    stack.junk = false;
    delete stack.junkSince;
    delete stack._autoSellQty;
    delete stack._ruleJunk;
    stack._userKeep = true;
}
function _allyReturnDisplacedEquipment(source, leader, beforeEquip) {
    for (let row of beforeEquip) {
        let old = row.item;
        if (_allyStillEquipped(source, old)) continue;
        let remaining = Math.max(1, Math.floor(old.cnt || 1));
        for (let i = source.inv.length - 1; i >= 0 && remaining > 0; i--) {
            let entry = source.inv[i];
            if (!entry || !sameItemSig(entry, old)) continue;
            let count = Math.max(1, Math.floor(entry.cnt || 1));
            let take = Math.min(count, remaining);
            let moved = { ...entry, cnt:take, uid:take === count ? entry.uid : uid() };
            if (take === count) source.inv.splice(i, 1);
            else entry.cnt = count - take;
            _allyAddToLeaderInventory(leader, moved);
            remaining -= take;
        }
        if (remaining > 0) return false;
    }
    return true;
}
function _allyConsumeLeaderItem(leader, item, count) {
    let index = (leader.inv || []).findIndex(row => row && (row === item || (row.uid && item.uid && String(row.uid) === String(item.uid))));
    if (index < 0) return false;
    let entry = leader.inv[index], available = Math.max(1, Math.floor(entry.cnt || 1));
    if (available < count) return false;
    if (available === count) leader.inv.splice(index, 1);
    else entry.cnt = available - count;
    return true;
}

function _allyCanEquipLeaderItem(source, item) {
    let def = item && DB.items[item.id];
    if (!def || !source || !(def.type === 'wpn' || def.slot) || (def.slot === 'petwpn' || def.slot === 'petarm')) return false;
    if (def.isArrow && source.eq && source.eq.wpn) {
        let weapon = DB.items[source.eq.wpn.id];
        if (weapon && weapon.shahaBow) return false;
    }
    try { return !!_withAllyEquipmentContext(source, () => checkCanEquip(item)); }
    catch (e) { return false; }
}
function openAllyEquipmentManager(slotN) {
    let div = document.getElementById('interaction-content');
    if (div) renderAllyEquipmentManager(div, slotN);
}
function closeAllyEquipmentManager() {
    let div = document.getElementById('interaction-content');
    if (div) renderAllyNPC(div);
}
function allyEquipItem(slotN, encodedUid) {
    let itemUid = decodeURIComponent(String(encodedUid || ''));
    let leader = player, leaderBefore = _allyCloneInventory(leader.inv), leaderChanged = false;
    let saved = _saveManagedAllyEquipment(slotN, source => {
        let snapshot = _allySnapshotEquipment(source);
        try {
            let item = (leader.inv || []).find(i => i && String(i.uid) === itemUid);
            if (!item) { logSys('<span class="text-slate-400">\u8a72\u7269\u54c1\u5df2\u4e0d\u5728\u968a\u9577\u80cc\u5305\u4e2d\u3002</span>'); return; }
            let def = DB.items[item.id];
            if (!def) { logSys('<span class="text-red-400">\u627e\u4e0d\u5230\u8a72\u7269\u54c1\u8cc7\u6599\u3002</span>'); return; }
            if (!_allyCanEquipLeaderItem(source, item)) { logSys('<span class="text-slate-400">\u9019\u540d\u50ad\u5175\u7121\u6cd5\u7a7f\u6234\u8a72\u88dd\u5099\u3002</span>'); return; }
            if (def.isArrow && source.eq.wpn && DB.items[source.eq.wpn.id] && DB.items[source.eq.wpn.id].shahaBow) {
                logSys('<span class="text-slate-400">\u6c99\u54c8\u4e4b\u5f13\u6703\u81ea\u52d5\u4f7f\u7528\u7121\u9650\u7bad\u77e2\uff0c\u7121\u9700\u66f4\u63db\u7bad\u77e2\u3002</span>');
                return;
            }
            let count = def.isArrow ? Math.max(1, Math.floor(item.cnt || 1)) : 1;
            let token = 'ally-transfer-' + uid();
            let transfer = { ...item, cnt:count, uid:uid(), _allyTransferToken:token };
            let beforeEquip = _allyEquippedEntries(source.eq);

            
            if (def.isArrow && source.eq.arrow && source.eq.arrow.id !== 'wpn_shaha_arrow') {
                source.inv.push(source.eq.arrow);
                source.eq.arrow = null;
            }
            source.inv.push(transfer);
            equipItem(transfer);
            let equipped = Object.values(source.eq || {}).find(now => now && now._allyTransferToken === token);
            if (!equipped) { _allyRestoreEquipment(source, snapshot); return; }
            delete equipped._allyTransferToken;
            if (!_allyConsumeLeaderItem(leader, item, count)) throw new Error('leader item missing');
            if (!_allyReturnDisplacedEquipment(source, leader, beforeEquip)) throw new Error('displaced item missing');
            leaderChanged = true;
        } catch (e) {
            _allyRestoreEquipment(source, snapshot);
            leader.inv = _allyCloneInventory(leaderBefore);
            leaderChanged = false;
            logSys('<span class="text-red-400">\u968a\u9577\u8207\u50ad\u5175\u7684\u88dd\u5099\u8f49\u79fb\u5931\u6557\uff0c\u5df2\u9084\u539f\u7269\u54c1\u3002</span>');
        }
    });
    if (!saved && leaderChanged) { leader.inv = _allyCloneInventory(leaderBefore); updateUI(); }
    if (saved) { calcStats(); updateUI(); openAllyEquipmentManager(slotN); }
}
function allyUnequipItem(slotN, slot) {
    let leader = player, leaderBefore = _allyCloneInventory(leader.inv), leaderChanged = false;
    let saved = _saveManagedAllyEquipment(slotN, source => {
        let snapshot = _allySnapshotEquipment(source), beforeEquip = _allyEquippedEntries(source.eq);
        try {
            if (!source.eq[slot]) { logSys('<span class="text-slate-400">\u8a72\u6b04\u4f4d\u6c92\u6709\u88dd\u5099\u3002</span>'); return; }
            unequipItem(slot);
            if (!_allyReturnDisplacedEquipment(source, leader, beforeEquip)) throw new Error('displaced item missing');
            leaderChanged = JSON.stringify(leader.inv) !== JSON.stringify(leaderBefore);
        } catch (e) {
            _allyRestoreEquipment(source, snapshot);
            leader.inv = _allyCloneInventory(leaderBefore);
            leaderChanged = false;
            logSys('<span class="text-red-400">\u968a\u9577\u8207\u50ad\u5175\u7684\u88dd\u5099\u8f49\u79fb\u5931\u6557\uff0c\u5df2\u9084\u539f\u7269\u54c1\u3002</span>');
        }
    });
    if (!saved && leaderChanged) { leader.inv = _allyCloneInventory(leaderBefore); updateUI(); }
    if (saved) { calcStats(); updateUI(); openAllyEquipmentManager(slotN); }
}
function renderAllyEquipmentManager(div, slotN) {
    let ctx = _allyManagerSource(slotN, true);
    if (!ctx) { renderAllyNPC(div); return; }
    let source = ctx.source;
    let equipped = Object.keys(source.eq || {}).filter(slot => source.eq[slot]);
    let eqHtml = equipped.length ? equipped.map(slot => {
        let item = source.eq[slot], name = getItemFullName(item), label = ALLY_EQUIP_SLOT_NAME[slot] || slot;
        return `<div class="flex items-center justify-between gap-2 bg-slate-800/70 border border-slate-600 rounded px-3 py-2"><span class="min-w-0 text-sm"><b class="text-slate-300">${label}</b>\u3000<span class="text-amber-200">${name}</span></span><button onclick="allyUnequipItem('${ctx.slotN}','${slot}')" class="btn shrink-0 py-1 px-3 text-xs bg-slate-700 border-slate-500 text-slate-100">\u5378\u4e0b</button></div>`;
    }).join('') : '<div class="text-sm text-slate-500">\u76ee\u524d\u6c92\u6709\u7a7f\u6234\u88dd\u5099\u3002</div>';
    let inventory = (player.inv || []).filter(item => {
        let def = item && DB.items[item.id];
        return def && (def.type === 'wpn' || !!def.slot) && _allyCanEquipLeaderItem(source, item);
    });
    let invHtml = inventory.length ? inventory.map(item => {
        let cnt = Math.max(1, Math.floor(item.cnt || 1));
        return `<div class="flex items-center justify-between gap-2 bg-slate-900/60 border border-slate-700 rounded px-3 py-2"><span class="min-w-0 text-sm text-slate-200">${getItemFullName(item)}${cnt > 1 ? ` ×${cnt}` : ''}</span><button onclick="allyEquipItem('${ctx.slotN}','${encodeURIComponent(String(item.uid || ''))}')" class="btn shrink-0 py-1 px-3 text-xs bg-emerald-900 border-emerald-700 text-emerald-100">\u7a7f\u6234</button></div>`;
    }).join('') : '<div class="text-sm text-slate-500">\u968a\u9577\u80cc\u5305\u6c92\u6709\u9019\u540d\u50ad\u5175\u53ef\u7a7f\u6234\u7684\u88dd\u5099\u3002</div>';
    div.innerHTML = `<div class="flex flex-col gap-3 p-1"><div class="flex items-center justify-between gap-2"><div><div class="text-amber-300 font-bold">${ctx.ally._allyName || source.name || ('\u5b58\u6a94 ' + ctx.slotN)} \u7684\u88dd\u5099</div><div class="text-xs text-slate-400">\u88dd\u5099\u7531\u968a\u9577\u80cc\u5305\u63d0\u4f9b\uff1b\u5378\u4e0b\u6216\u66ff\u63db\u7684\u88dd\u5099\u6703\u56de\u5230\u968a\u9577\u80cc\u5305\u3002</div></div><button onclick="closeAllyEquipmentManager()" class="btn py-1 px-3 text-xs bg-slate-700 border-slate-500 text-slate-100">\u8fd4\u56de</button></div><div class="text-xs text-slate-500">\u8b8a\u66f4\u6703\u7acb\u523b\u5beb\u56de\u4f86\u6e90\u89d2\u8272\u5b58\u6a94\uff0c\u4e26\u5237\u65b0\u76ee\u524d\u968a\u54e1\u80fd\u529b\u3002</div><div class="flex flex-col gap-2"><div class="text-sm font-bold text-sky-300">\u5df2\u7a7f\u6234</div>${eqHtml}</div><div class="flex flex-col gap-2"><div class="text-sm font-bold text-emerald-300">\u968a\u9577\u80cc\u5305\u53ef\u7a7f\u6234\u88dd\u5099</div>${invHtml}</div></div>`;
}

function _saveManagedAllyQuest(slotN, mutate) {
    let ctx = _allyManagerSource(slotN, true);
    if (!ctx) return false;
    let before = JSON.stringify({ trialQ:ctx.source.trialQ || {}, trialStage:ctx.source.trialStage || 0 });
    try { mutate(ctx.source); }
    catch (e) { logSys('<span class="text-red-400">\u968a\u54e1\u4efb\u52d9\u64cd\u4f5c\u5931\u6557\uff0c\u672a\u5beb\u5165\u4f86\u6e90\u5b58\u6a94\u3002</span>'); return false; }
    let after = JSON.stringify({ trialQ:ctx.source.trialQ || {}, trialStage:ctx.source.trialStage || 0 });
    if (before === after) return false;
    try {
        if (!_lzSet('lineage_idle_save_' + ctx.slotN, _saveWrap(JSON.stringify(ctx.doc)))) throw new Error('write failed');
        let refreshed = refreshAllyOnce(ctx.slotN);
        if (refreshed && refreshed.msg) logSys(refreshed.msg);
        saveGame();
        updateUI();
        return true;
    } catch (e) {
        logSys('<span class="text-red-400">\u968a\u54e1\u4efb\u52d9\u5beb\u5165\u5931\u6557\uff0c\u8acb\u78ba\u8a8d\u5132\u5b58\u7a7a\u9593\u5f8c\u91cd\u8a66\u3002</span>');
        return false;
    }
}
function openAllyQuestManager(slotN) {
    let div = document.getElementById('interaction-content');
    if (div) renderAllyQuestManager(div, slotN);
}
function closeAllyQuestManager() {
    let div = document.getElementById('interaction-content');
    if (div) renderAllyNPC(div);
}
function allyAcceptTrialQuest(slotN, key) {
    let cfg = typeof TRIAL_Q === 'undefined' ? null : TRIAL_Q[key];
    if (!cfg) return;
    if (_saveManagedAllyQuest(slotN, source => {
        if (source.cls !== cfg.cls || (source.lv || 1) < cfg.lv || trialQStateFor(source, key) !== 0) return;
        if (!source.trialQ || typeof source.trialQ !== 'object') source.trialQ = {};
        source.trialQ[key] = 1;
    })) {
        logSys(`<span class="text-amber-300 font-bold">${cfg.npc}\uff1a${cfg.lv} \u7d1a\u8a66\u7149\u5df2\u7531\u968a\u9577\u66ff\u968a\u54e1\u63a5\u53d6\u3002</span>`);
        openAllyQuestManager(slotN);
    }
}
function allyAcceptTrial50(slotN) {
    if (_saveManagedAllyQuest(slotN, source => {
        let cfg = (typeof TRIAL_50_CFG === 'undefined') ? null : TRIAL_50_CFG[source.cls];
        if (!cfg || (source.lv || 1) < 50 || (source.trialStage || 0) !== 0) return;
        source.trialStage = 1;
    })) {
        logSys('<span class="text-amber-300 font-bold">50 \u7d1a\u5c08\u5c6c\u8a66\u7149\u5df2\u7531\u968a\u9577\u66ff\u968a\u54e1\u63a5\u53d6\u3002</span>');
        openAllyQuestManager(slotN);
    }
}
function _allyQuestCanTurnIn(ally, reqs) {
    return (reqs || []).every(row => {
        let id = row && row[0], need = Math.max(1, Math.floor(Number(row && row[1]) || 1));
        return !!id && _allyQuestLootCount(ally, id) >= need && questCountId(id) >= need;
    });
}
function _allyConsumeQuestProgress(slotN, reqs) {
    let ally = (player.allies || []).find(a => a && String(a._slot) === String(slotN));
    (reqs || []).forEach(row => {
        let id = row && row[0], need = Math.max(1, Math.floor(Number(row && row[1]) || 1));
        if (!id) return;
        questConsumeId(id, need);
        if (!ally) return;
        let bucket = _allyQuestLootBucket(ally);
        let remain = Math.max(0, _allyQuestLootCount(ally, id) - need);
        if (remain) bucket[id] = remain;
        else delete bucket[id];
    });
}
function _allyGrantTrialRewards(rewards) {
    let old = _tradLootCtx; _tradLootCtx = true;
    try { (rewards || []).forEach(id => gainItem(id, 1, false, false)); }
    finally { _tradLootCtx = old; }
}
function allyCompleteTrialQuest(slotN, key) {
    let cfg = typeof TRIAL_Q === 'undefined' ? null : TRIAL_Q[key], ctx = _allyManagerSource(slotN, true);
    if (!cfg || !ctx || ctx.source.cls !== cfg.cls || trialQStateFor(ctx.source, key) !== 1) return;
    if (!_allyQuestCanTurnIn(ctx.ally, cfg.reqs)) { logSys('<span class="text-amber-300">\u968a\u9577\u80cc\u5305\u4e2d\u7684\u8a72\u968a\u54e1\u8a66\u7149\u9053\u5177\u5c1a\u672a\u5099\u9f4a\u3002</span>'); return; }
    if (!_saveManagedAllyQuest(slotN, source => { if (trialQStateFor(source, key) === 1) { if (!source.trialQ || typeof source.trialQ !== 'object') source.trialQ = {}; source.trialQ[key] = 2; } })) return;
    _allyConsumeQuestProgress(slotN, cfg.reqs);
    _allyGrantTrialRewards(cfg.rewards);
    saveGame(); updateUI();
    logSys(`<span class="c-legend font-bold">${cfg.npc}\uff1a\u968a\u54e1\u8a66\u7149\u901a\u904e\uff01</span><span class="text-amber-200">\u734e\u52f5 ${cfg.rewards.map(id => DB.items[id].n).join('\u3001')} \u5df2\u4ea4\u7d66\u968a\u9577\u3002</span>`);
    openAllyQuestManager(slotN);
}
function allyTurnInTrial50(slotN) {
    let ctx = _allyManagerSource(slotN, true);
    if (!ctx) return;
    let cfg = typeof TRIAL_50_CFG === 'undefined' ? null : TRIAL_50_CFG[ctx.source.cls];
    let stageNo = Math.floor(Number(ctx.source.trialStage) || 0), stage = cfg && cfg.stages[stageNo - 1];
    if (!cfg || !stage || !_allyQuestCanTurnIn(ctx.ally, [[stage.id, stage.cnt]])) { logSys('<span class="text-amber-300">\u968a\u9577\u80cc\u5305\u4e2d\u7684\u8a72\u968a\u54e1\u8a66\u7149\u9053\u5177\u5c1a\u672a\u5099\u9f4a\u3002</span>'); return; }
    if (!_saveManagedAllyQuest(slotN, source => {
        let now = Math.floor(Number(source.trialStage) || 0), current = cfg.stages[now - 1];
        if (!current || current.id !== stage.id) return;
        if (now < cfg.stages.length) source.trialStage = now + 1;
        else { source.trialStage = cfg.stages.length + 1; source.demonTempleOpen = true; }
    })) return;
    _allyConsumeQuestProgress(slotN, [[stage.id, stage.cnt]]);
    saveGame(); updateUI();
    logSys(`<span class="text-emerald-300 font-bold">${cfg.npc}\uff1a\u968a\u54e1\u5df2\u4ea4\u4ed8 ${stage.nm}\u3002</span>`);
    openAllyQuestManager(slotN);
}
function allyCompleteTrial50(slotN) {
    let ctx = _allyManagerSource(slotN, true);
    if (!ctx) return;
    let cfg = typeof TRIAL_50_CFG === 'undefined' ? null : TRIAL_50_CFG[ctx.source.cls], need = Math.max(1, Math.floor(Number(cfg && cfg.exMatCnt) || 1));
    if (!cfg || Math.floor(Number(ctx.source.trialStage) || 0) !== cfg.stages.length + 1 || !_allyQuestCanTurnIn(ctx.ally, [[cfg.exMat, need]])) { logSys('<span class="text-amber-300">\u968a\u9577\u80cc\u5305\u4e2d\u7684\u6700\u7d42\u8a66\u7149\u9053\u5177\u5c1a\u672a\u5099\u9f4a\u3002</span>'); return; }
    if (!_saveManagedAllyQuest(slotN, source => { if (Math.floor(Number(source.trialStage) || 0) === cfg.stages.length + 1) source.trialStage = cfg.stages.length + 2; })) return;
    _allyConsumeQuestProgress(slotN, [[cfg.exMat, need]]);
    _allyGrantTrialRewards(cfg.rewards.map(row => row.id));
    saveGame(); updateUI();
    logSys(`<span class="c-legend font-bold">${cfg.npc}\uff1a\u968a\u54e1\u5b8c\u6210 50 \u7d1a\u8a66\u7149\uff01</span><span class="text-amber-200">\u734e\u52f5 ${cfg.rewards.map(row => row.nm).join('\u3001')} \u5df2\u4ea4\u7d66\u968a\u9577\u3002</span>`);
    openAllyQuestManager(slotN);
}
function renderAllyQuestManager(div, slotN) {
    let ctx = _allyManagerSource(slotN, true);
    if (!ctx) { renderAllyNPC(div); return; }
    let source = ctx.source;
    let trials = typeof TRIAL_Q === 'undefined' ? [] : Object.keys(TRIAL_Q).filter(key => TRIAL_Q[key] && TRIAL_Q[key].cls === source.cls);
    let rows = trials.map(key => {
        let cfg = TRIAL_Q[key], st = trialQStateFor(source, key);
        let reqs = cfg.reqs.map(p => `${(DB.items[p[0]] || {}).n || p[0]}×${p[1]}`).join('\u3001');
        let reward = cfg.rewards.map(id => (DB.items[id] || {}).n || id).join('\u3001');
        let canAccept = st === 0 && (source.lv || 1) >= cfg.lv;
        let state = st === 2 ? '<span class="text-emerald-300">\u5df2\u5b8c\u6210</span>'
            : st === 1 ? '<span class="text-sky-300">\u9032\u884c\u4e2d</span>'
            : canAccept ? '<span class="text-amber-200">\u53ef\u63a5\u53d6</span>'
            : `<span class="text-slate-500">\u9700\u8981 Lv.${cfg.lv}</span>`;
        let progress = st === 1 ? cfg.reqs.map(p => `${(DB.items[p[0]] || {}).n || p[0]} ${Math.min(_allyQuestLootCount(ctx.ally, p[0]), p[1])}/${p[1]}`).join('\u3001') : '';
        let action = canAccept ? `<button onclick="allyAcceptTrialQuest('${ctx.slotN}','${key}')" class="btn shrink-0 py-1 px-3 text-xs bg-amber-800 border-amber-600 text-amber-100">\u63a5\u53d6</button>`
            : st === 1 && _allyQuestCanTurnIn(ctx.ally, cfg.reqs) ? `<button onclick="allyCompleteTrialQuest('${ctx.slotN}','${key}')" class="btn shrink-0 py-1 px-3 text-xs bg-emerald-800 border-emerald-600 text-emerald-100">\u5b8c\u6210</button>` : '';
        return `<div class="flex items-start justify-between gap-2 bg-slate-800/70 border border-slate-600 rounded px-3 py-2"><div class="min-w-0 text-sm"><b class="text-slate-200">${cfg.lv} \u7d1a\u8a66\u7149</b>\u3000${state}<div class="text-xs text-slate-400 mt-1">\u9700\u6c42\uff1a${reqs}</div>${progress ? `<div class="text-xs text-sky-300 mt-1">\u968a\u9577\u80cc\u5305\u9032\u5ea6\uff1a${progress}</div>` : ''}<div class="text-xs text-slate-500 mt-1">\u734e\u52f5\uff1a${reward}</div></div>${action}</div>`;
    }).join('') || '<div class="text-sm text-slate-500">\u6b64\u8077\u696d\u6c92\u6709\u53ef\u7531\u968a\u9577\u63a5\u53d6\u7684\u5c08\u5c6c\u8a66\u7149\u3002</div>';
    let cfg50 = typeof TRIAL_50_CFG === 'undefined' ? null : TRIAL_50_CFG[source.cls];
    let fifty = '';
    if (cfg50) {
        let st = Math.floor(Number(source.trialStage) || 0), doneAt = cfg50.stages.length + 2;
        let state = st >= doneAt ? '<span class="text-emerald-300">\u5df2\u5b8c\u6210</span>' : st > 0 ? '<span class="text-sky-300">\u9032\u884c\u4e2d</span>' : (source.lv || 1) >= 50 ? '<span class="text-amber-200">\u53ef\u63a5\u53d6</span>' : '<span class="text-slate-500">\u9700\u8981 Lv.50</span>';
        let detail = `${cfg50.npc}\uff1a${cfg50.stages.map(s => s.nm).join('\u3001')}`, action = '';
        if (st === 0 && (source.lv || 1) >= 50) action = `<button onclick="allyAcceptTrial50('${ctx.slotN}')" class="btn shrink-0 py-1 px-3 text-xs bg-amber-800 border-amber-600 text-amber-100">\u63a5\u53d6</button>`;
        else if (st >= 1 && st <= cfg50.stages.length) {
            let stage = cfg50.stages[st - 1], have = _allyQuestLootCount(ctx.ally, stage.id);
            detail = `\u4ea4\u4ed8 ${stage.nm}\uff1a\u968a\u9577\u80cc\u5305\u9032\u5ea6 ${Math.min(have, stage.cnt)}/${stage.cnt}`;
            if (_allyQuestCanTurnIn(ctx.ally, [[stage.id, stage.cnt]])) action = `<button onclick="allyTurnInTrial50('${ctx.slotN}')" class="btn shrink-0 py-1 px-3 text-xs bg-emerald-800 border-emerald-600 text-emerald-100">\u4ea4\u4ed8</button>`;
        } else if (st === cfg50.stages.length + 1) {
            let need = Math.max(1, Math.floor(Number(cfg50.exMatCnt) || 1)), have = _allyQuestLootCount(ctx.ally, cfg50.exMat);
            detail = `\u6700\u7d42\u8a66\u7149\uff1a${cfg50.exMatNm} ${Math.min(have, need)}/${need}`;
            if (_allyQuestCanTurnIn(ctx.ally, [[cfg50.exMat, need]])) action = `<button onclick="allyCompleteTrial50('${ctx.slotN}')" class="btn shrink-0 py-1 px-3 text-xs bg-emerald-800 border-emerald-600 text-emerald-100">\u5b8c\u6210</button>`;
        }
        fifty = `<div class="flex items-start justify-between gap-2 bg-slate-800/70 border border-amber-800/70 rounded px-3 py-2"><div class="min-w-0 text-sm"><b class="text-amber-200">50 \u7d1a\u8a66\u7149</b>\u3000${state}<div class="text-xs text-slate-400 mt-1">${detail}</div></div>${action}</div>`;
    }
    div.innerHTML = `<div class="flex flex-col gap-3 p-1"><div class="flex items-center justify-between gap-2"><div><div class="text-amber-300 font-bold">${ctx.ally._allyName || source.name || ('\u5b58\u6a94 ' + ctx.slotN)} \u7684\u5c08\u5c6c\u4efb\u52d9</div><div class="text-xs text-slate-400">\u9054\u5230\u7b49\u7d1a\u5373\u53ef\u7531\u968a\u9577\u63a5\u53d6\uff1b\u8a66\u7149\u9053\u5177\u8207\u5b8c\u6210\u734e\u52f5\u90fd\u6703\u653e\u9032\u968a\u9577\u80cc\u5305\u3002</div></div><button onclick="closeAllyQuestManager()" class="btn py-1 px-3 text-xs bg-slate-700 border-slate-500 text-slate-100">\u8fd4\u56de</button></div><div class="flex flex-col gap-2">${rows}${fifty}</div></div>`;
}
function renderAllyNPC(div) {
    const _activeCap = allyActiveCap();
    const _capHint = `<br><span class="text-slate-400">\u76ee\u524d\u53ef\u62db\u52df ${_activeCap} \u540d\u50ad\u5175\u3002\u9996\u6b21\u8f49\u751f\u524d\u4e0a\u9650 7 \u540d\uff0c\u8f49\u751f\u5f8c 15 \u540d\u3002</span>`;
    const _hiredMap = mercEmploymentMap();   
    let rows = allySlotList().map(n => {
        let sum = slotSummary(n);
        let active = isAllyActive(n);
        if (!sum) return `<div class="w-full text-left py-2 px-3 text-sm bg-slate-900/60 border border-slate-700 rounded opacity-60">\u5b58\u6a94 ${n}\uff1a<span class="text-slate-500">\uff08\u7a7a\uff09</span></div>`;
        let _classic = !!sum.classic;                                  
        let _modeMatch = (_classic === !!player.classicMode);          
        let _tag = _classic ? '<span style="color:#fbbf24;font-weight:bold;">\u2694\u7d93\u5178</span> ' : '';
        let _nameStyle = _classic ? 'style="color:#fbbf24;"' : 'class="text-amber-300"';
        let _hired = active ? null : (_hiredMap[n] || null);   
        
        let _btn = active
            ? `<div class="flex flex-wrap justify-end gap-1.5 shrink-0">
                    <button onclick="openAllyEquipmentManager('${n}')" class="btn py-1 px-3 text-sm font-bold bg-sky-950 border-sky-700 text-sky-100" title="\u5728\u5b89\u5168\u5340\u4f7f\u7528\u968a\u9577\u80cc\u5305\u7ba1\u7406\u6b64\u968a\u54e1\u7684\u88dd\u5099">\u88dd\u5099</button>
                    <button onclick="openAllyQuestManager('${n}')" class="btn py-1 px-3 text-sm font-bold bg-amber-950 border-amber-700 text-amber-100" title="\u5728\u5b89\u5168\u5340\u66ff\u7b26\u5408\u7b49\u7d1a\u7684\u968a\u54e1\u63a5\u53d6\u5c08\u5c6c\u8a66\u7149">\u4efb\u52d9</button>
                    <button onclick="dismissAlly('${n}')" class="btn py-1 px-3 text-sm font-bold bg-red-950 border-red-700 text-red-200" title="\u53ea\u89e3\u6563\u9019\u540d\u5354\u529b\u50ad\u5175\uff08\u7d2f\u7a4d\u7d93\u9a57\u6703\u8a18\u5165\u5f85\u9818\u5e33\u672c\uff09">\u89e3\u6563</button>
               </div>`
            : (!_modeMatch
                ? `<span class="text-xs text-slate-500 px-2 text-right">\u975e\u540c\u6a21\u5f0f\u5b58\u6a94<br>\u4e0d\u53ef\u62db\u52df</span>`
                : _hired
                    ? `<span class="text-xs px-2 text-right" style="color:#fbbf24;" title="\u540c\u4e00\u500b\u89d2\u8272\u540c\u6642\u53ea\u80fd\u53d7\u50f1\u65bc\u4e00\u4f4d\u50f1\u4e3b\uff1b\u8acb\u5148\u7531\u73fe\u4efb\u50f1\u4e3b\u89e3\u6563\u3002">\u5df2\u53d7\u50f1\u65bc ${_hired.employerName}<br>\u4e0d\u53ef\u91cd\u8907\u62db\u52df</span>`
                    : `<button onclick="toggleAlly('${n}')" class="btn py-1 px-4 text-sm font-bold bg-emerald-900 border-emerald-700 text-emerald-200">\u53ec\u559a</button>`);
        
        let _res = '';
        if (active) {
            let _la = (player.allies || []).find(a => a && String(a._slot) === String(n));
            if (_la) {
                if (_la.cls === 'dragon') _res = `\u3000<span class="text-rose-300 font-bold">HP ${Math.max(0, Math.floor(_la.curHp||0))}/${Math.floor(_la.mhp||0)}</span>`;
                else if (_la.cls !== 'knight' && _la.cls !== 'warrior') _res = `\u3000<span class="text-sky-300 font-bold">MP ${Math.max(0, Math.floor(_la.mp||0))}/${Math.floor(_la.mmp||0)}</span>`;
                let _questBucket = _allyQuestLootBucket(_la), _quest = Object.keys(_questBucket).filter(id => (_questBucket[id] || 0) > 0).map(id => `${(DB.items[id] || {}).n || id}×${_questBucket[id]}`);
                if (_quest.length) _res += `<br><span class="text-emerald-300 text-xs">\u4efb\u52d9\u9032\u5ea6\uff1a${_quest.join('\u3001')}</span>`;
            }
        }
        return `<div class="flex items-center justify-between gap-2 bg-slate-800/60 border ${_classic ? 'border-amber-600/70' : 'border-slate-600'} rounded p-3 text-sm">
            <span>${_tag}\u5b58\u6a94 ${n}\uff1a<b ${_nameStyle}>${sum.cls} Lv.${sum.lv}</b>\u3000${sum.name}${_res}</span>
            ${_btn}
        </div>`;
    }).join('');
    div.innerHTML = `<div class="flex flex-col gap-3 p-1">
        <div class="text-slate-300 text-sm leading-relaxed">\u62db\u52df\u5176\u4ed6\u5b58\u6a94\u4f4d\u7684\u89d2\u8272\u4e00\u8d77\u4f5c\u6230\uff0c<b class="text-emerald-300">\u5b8c\u5168\u514d\u8cbb</b>\u3002\u5354\u529b\u50ad\u5175\u6230\u9b25\u4e2d\u4e0d\u6703\u9663\u4ea1\uff0c<b class="text-emerald-300">\u4f60\u6b7b\u4ea1\u4e26\u56de\u57ce\uff0f\u539f\u5730\u5fa9\u6d3b\u5f8c\u4ecd\u6703\u7559\u5728\u8eab\u908a\uff0c\u53ef\u4f7f\u7528\u5404\u50ad\u5175\u65c1\u7684\u300c\u89e3\u6563\u300d\u6216\u300c\u26a0 \u5168\u54e1\u9000\u51fa\u300d</b>\uff1b\u5b58\u8b80\u6a94\u4e0d\u6703\u4f7f\u5176\u6d88\u5931\u3002\u6cd5\u5e2b\u4ee5\u9b54\u6cd5\u3001\u5996\u7cbe\u4ee5\u5f13/\u4e09\u91cd\u77e2\u3001\u9a0e\u58eb\u4ee5\u7269\u7406\uff08\u542b\u770b\u7834/\u6bba\u622e\uff09\u51fa\u624b\u3002<br><span class="text-amber-300">\u540c\u4e00\u500b\u89d2\u8272\u540c\u6642\u53ea\u80fd\u53d7\u50f1\u65bc\u4e00\u4f4d\u50f1\u4e3b\u2014\u2014\u5df2\u88ab\u5176\u4ed6\u89d2\u8272\u62db\u52df\u8d70\u7684\u5b58\u6a94\u4e0d\u6703\u51fa\u73fe\u300c\u53ec\u559a\u300d\u6309\u9215\uff0c\u9808\u7531\u73fe\u4efb\u50f1\u4e3b\u5148\u89e3\u6563\u3002</span>${_capHint}<br><span class="text-slate-400">\u63d0\u793a\uff1a<b class="text-sky-300">\u6bcf\u6b21\u9032\u5165\u5b89\u5168\u5340\uff08\u542b\u8f09\u5165\u5b58\u6a94\u56de\u5230\u6751\u838a\uff09\u90fd\u6703\u81ea\u52d5\u5237\u65b0\u4e00\u6b21\u968a\u54e1\u8cc7\u6599</b>\u2014\u2014\u7d50\u7b97\u5404\u968a\u54e1\u7d2f\u7a4d\u7684\u7d93\u9a57\uff08\u8a18\u5165\u5f85\u9818\u5e33\u672c\uff0c\u8a72\u89d2\u8272\u4e0b\u6b21\u8f09\u5165\u6216\u56de\u6751\u6642\u9818\u53d6\uff09\u4e26\u4f9d\u4f86\u6e90\u5b58\u6a94\u7684\u6700\u65b0\u72c0\u614b\u91cd\u5efa\u6230\u529b\u5feb\u7167\uff0c\u4e0d\u9700\u8981\u4e5f\u4e0d\u518d\u6709\u300c\u91cd\u65b0\u62db\u52df\u300d\u6309\u9215\u3002\u9ede\u300c\u89e3\u6563\u300d\u53ea\u6703\u89e3\u9664\u8a72\u540d\u50ad\u5175\u4e26\u7d50\u7b97\u5176\u7d2f\u7a4d\u7d93\u9a57\u3002</span></div>
        ${(player.allies||[]).length ? `<div class="flex items-center justify-end gap-2">
            <button onclick="dismissAllAllies()" class="btn py-1 px-3 text-xs font-bold bg-red-950 border-red-700 text-red-200" title="\u89e3\u9664\u76ee\u524d\u5168\u90e8\u5354\u529b\u50ad\u5175\uff08\u542b\u7570\u5e38\u5361\u4f4f\u3001\u627e\u4e0d\u5230\u5c0d\u61c9\u5b58\u6a94\u7684\u50ad\u5175\uff09">\u26a0 \u5168\u54e1\u9000\u51fa\uff08${(player.allies||[]).length}\uff09</button>
        </div>` : ''}
        ${rows}
    </div>`;
}

function dismissAllAllies() {
    let n = (player.allies || []).length;
    if (!n) { logSys('<span class="text-slate-400">\u76ee\u524d\u6c92\u6709\u4e0a\u5834\u7684\u5354\u529b\u50ad\u5175\u3002</span>'); return; }
    if (!confirm(`\u78ba\u5b9a\u8981\u89e3\u9664\u5168\u90e8 ${n} \u540d\u5354\u529b\u50ad\u5175\u55ce\uff1f\n\uff08\u7d2f\u7a4d\u7d93\u9a57\u6703\u8a18\u5165\u5f85\u9818\u5e33\u672c\uff0c\u5404\u89d2\u8272\u4e0b\u6b21\u8f09\u5165\u6216\u56de\u6751\u6642\u9818\u53d6\uff09`)) return;
    (player.allies || []).forEach(a => { snapshotMercPrefs(a); let m = _settleAllyExp(a, 'dismiss'); if (m) logSys(m); });   
    player.allies = [];
    logSys(`<span class="text-amber-300">\u5df2\u89e3\u9664\u5168\u90e8\u5354\u529b\u50ad\u5175\uff08\u5171 ${n} \u540d\uff09\u3002</span>`);
    saveGame(); syncMercenaryEmploymentRegistry(true); updateUI();
    let _c = document.getElementById('interaction-content'); if (_c) renderAllyNPC(_c);
}

function hasSummonCtrlRing(owner) {
    owner = owner || player;   
    let eq = owner.eq || {};
    let r1 = eq.ring1, r2 = eq.ring2, r3 = eq.ring3, r4 = eq.ring4;
    if ((r1 && r1.id === 'acc_summon_ctrl') || (r2 && r2.id === 'acc_summon_ctrl') || (r3 && r3.id === 'acc_summon_ctrl') || (r4 && r4.id === 'acc_summon_ctrl')) return true;
    if (eq.shin && DB.items[eq.shin.id] && DB.items[eq.shin.id].summonCtrl) return true;   
    return false;
}

function playerHasAutoReviveEarring() {
    let eq = (player && player.eq) || {};
    let e1 = eq.ear1, e2 = eq.ear2;
    return !!((e1 && DB.items[e1.id] && DB.items[e1.id].autoReviveScroll) || (e2 && DB.items[e2.id] && DB.items[e2.id].autoReviveScroll));
}

 
