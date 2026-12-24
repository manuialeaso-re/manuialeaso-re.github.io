















'use strict';




const CASTLE_GUARD_BOOK = {
    kent:     { form: '\u85cd\u8272\u9bca\u9b5a', city: 'kent',     label: '\u80af\u7279',
        hpPerLv: 16, dpsRatio: 0.50, aspdSec: 1.0,
        hitBonus: 30,
        acBase: -10, acLvDiv: 4, mrBase: 10, mrLvDiv: 5,
        aggroWeight: 5, threat: 5,
        d: '\u80af\u7279\u5b88\u885b\u968a\u9577\u9ebe\u4e0b\u7684\u85cd\u8272\u9bca\u9b5a\u90e8\u968a\uff1a\u8840\u539a\u8010\u6253\u7684\u524d\u6392\u8b77\u885b\uff08\u53d7\u64ca\u6a5f\u7387\u9ad8\u3001\u627f\u53d7\u6575\u65b9\u706b\u529b\uff09\u3002' },
    windwood: { form: '\u66b4\u98a8\u4e4b\u5203', city: 'windwood', label: '\u98a8\u6728',
        hpPerLv: 10, dpsRatio: 0.70, aspdSec: 0.5,
        hitBonus: 35,
        acBase: -10, acLvDiv: 4, mrBase: 25, mrLvDiv: 2,
        aggroWeight: 3, threat: 1,
        d: '\u98a8\u6728\u50ad\u5175\u968a\u9577\u9ebe\u4e0b\u7684\u66b4\u98a8\u4e4b\u5203\u90e8\u968a\uff1a\u653b\u901f\u6700\u5feb\u3001\u8f38\u51fa\u6700\u9ad8\u7684\u7a81\u64ca\u8b77\u885b\uff08\u4e0d\u6613\u88ab\u9396\u5b9a\uff09\u3002' },
    heine:    { form: '\u6bd2\u86c7\u4e4b\u7259', city: 'heine',    label: '\u6d77\u97f3',
        hpPerLv: 13, dpsRatio: 0.60, aspdSec: 0.7,
        hitBonus: 33,
        acBase: -15, acLvDiv: 4, mrBase: 15, mrLvDiv: 2,
        aggroWeight: 4, threat: 3,
        d: '\u6d77\u97f3\u795e\u5b98\u968a\u9577\u9ebe\u4e0b\u7684\u6bd2\u86c7\u4e4b\u7259\u90e8\u968a\uff1a\u653b\u5b88\u5747\u8861\u7684\u8b77\u885b\uff08\u9b54\u6cd5\u9632\u79a6\u8207\u8ff4\u907f\u517c\u5177\uff09\u3002' },
};
const CASTLE_GUARD_MAX = 4;                 
const CASTLE_GUARD_COST = 1000000;          
const CASTLE_GUARD_REVIVE_MS = 30000;       
const CASTLE_GUARD_HIRE_TICKS = Math.round(CASTLE_GUARD_REVIVE_MS / 100);   

function _guardSpecForCity(city) { return CASTLE_GUARD_BOOK[city] || null; }
function _guardSpecForForm(form) { for (const k in CASTLE_GUARD_BOOK) if (CASTLE_GUARD_BOOK[k].form === form) return CASTLE_GUARD_BOOK[k]; return null; }


function castleGuardLeaderCha() {
    let role = (typeof clanLeaderRole === 'function') ? clanLeaderRole(player) : null;
    let lp = role && role.player;
    if (!lp) return 0;
    
    let cha = (lp.d && Number(lp.d.cha)) || Number(lp.cha) || 0;
    return Math.max(0, Math.floor(cha));
}
function castleGuardCapacity() {   
    return Math.max(0, Math.min(CASTLE_GUARD_MAX, Math.floor(castleGuardLeaderCha() / 15)));
}



function castleGuardRosterActive() {
    if (typeof player === 'undefined' || !player || !player.cls) return null;
    let info = (typeof clanGetModeInfo === 'function') ? clanGetModeInfo(player) : null;
    if (!info || !info.guards) return null;
    let owned = (typeof clanGetCastleCity === 'function') ? clanGetCastleCity(player) : null;
    if (!owned || owned !== info.guards.city) return null;   
    if (!_guardSpecForCity(info.guards.city)) return null;
    return info.guards;
}

function castleGuardFollowCount() {
    let r = castleGuardRosterActive();
    if (!r) return 0;
    return Math.max(0, Math.min(r.count || 0, castleGuardCapacity()));
}


function _guardWriteRoster(mutator) {
    if (typeof _clanWithLock !== 'function') return { ok: false, error: '\u8840\u76df\u7cfb\u7d71\u672a\u5c31\u7dd2\u3002' };
    let mode = (typeof clanModeKey === 'function') ? clanModeKey(player) : 'normal';
    return _clanWithLock(st => {
        let info = st.modes[mode];
        if (!info) return { commit: false, error: '\u4f60\u5c1a\u672a\u52a0\u5165\u8840\u76df\u3002' };
        return mutator(info) || {};
    });
}
function hireCastleGuard(city) {
    let spec = _guardSpecForCity(city);
    if (!spec) return;
    if (typeof siegeVictoryActive !== 'function' || !siegeVictoryActive()) { logSys('<span class="text-red-400">\u653b\u57ce\u7372\u52dd\uff08\u64c1\u6709\u57ce\u5821\uff09\u671f\u9593\u624d\u80fd\u62db\u52df\u57ce\u5821\u8b77\u885b\u3002</span>'); return; }
    let owned = (typeof clanGetCastleCity === 'function') ? clanGetCastleCity(player) : null;
    if (owned !== city) { logSys(`<span class="text-red-400">\u4f60\u7684\u8840\u76df\u76ee\u524d\u4e26\u672a\u6301\u6709${spec.label}\u57ce\uff0c\u7121\u6cd5\u62db\u52df${spec.form}\u3002</span>`); return; }
    let cap = castleGuardCapacity();
    if (cap <= 0) { logSys('<span class="text-red-400">\u76df\u4e3b\u9b45\u529b\u4e0d\u8db3\uff08\u9700\u9b45\u529b 15 \u4ee5\u4e0a\u624d\u80fd\u651c\u5e36 1 \u540d\u8b77\u885b\uff09\u3002</span>'); return; }
    let cur = castleGuardRosterActive();
    let curCount = (cur && cur.city === city) ? (cur.count || 0) : 0;
    if (curCount >= cap) { logSys(`<span class="text-amber-300">\u5df2\u9054\u53ef\u651c\u5e36\u4e0a\u9650\uff08${cap} \u540d·\u76df\u4e3b\u9b45\u529b ${castleGuardLeaderCha()}\uff09\u3002</span>`); return; }
    if ((player.gold || 0) < CASTLE_GUARD_COST) { logSys(`<span class="text-red-400">\u91d1\u5e63\u4e0d\u8db3\uff0c\u62db\u52df ${spec.form} \u9700\u8981 ${CASTLE_GUARD_COST.toLocaleString()} \u91d1\u5e63\u3002</span>`); return; }

    let res = _guardWriteRoster(info => {
        
        let g = info.guards && info.guards.city === city ? info.guards : null;
        let count = g ? (g.count || 0) : 0;
        if (count >= cap) return { commit: false, error: 'full' };
        info.guards = { city: city, count: count + 1, hiredAt: (g && g.hiredAt) || Date.now() };
        return { count: info.guards.count };
    });
    if (!res.ok) { if (res.error && res.error !== 'full') logSys(`<span class="text-red-400">${res.error}</span>`); return; }
    player.gold -= CASTLE_GUARD_COST;
    logSys(`<span class="text-emerald-300 font-bold">\u62db\u52df\u4e86 ${spec.form}\uff08\u7b2c ${res.count} \u540d·${spec.label}\u57ce\uff09\u3002</span>\u540c\u76df\u540c\u6a21\u5f0f\u7684\u89d2\u8272\u90fd\u5c07\u7372\u5f97\u5176\u8ddf\u96a8\u3002`);
    try { saveGame(); } catch (e) {}
    castleGuardSync(true);
    updateUI();
    let el = document.getElementById('interaction-content'); if (el) renderCastleGuard(el, city);
}
function disbandCastleGuards(city) {
    let res = _guardWriteRoster(info => {
        if (!info.guards || (city && info.guards.city !== city)) return { commit: false };
        info.guards = null;
        return {};
    });
    if (res.ok) {
        logSys('<span class="text-slate-300">\u5df2\u9063\u6563\u57ce\u5821\u8b77\u885b\u3002</span>');
        try { saveGame(); } catch (e) {}
    }
    if (player) player.guardsV2 = [];
    castleGuardSync(true);
    updateUI();
    let el = document.getElementById('interaction-content'); if (el && city) renderCastleGuard(el, city);
}

function castleGuardsOnSiegeDeclared() {
    let info = (typeof clanGetModeInfo === 'function') ? clanGetModeInfo(player) : null;
    if (!info || !info.guards) return;
    _guardWriteRoster(i => { i.guards = null; return {}; });
    if (player) player.guardsV2 = [];
}


function _guardDobBaseDps(lv) {
    
    if (typeof petDerive !== 'function' || typeof PET_BOOK === 'undefined' || !PET_BOOK['\u675c\u8cd3\u72d7']) return Math.max(1, lv * 1.2);
    let d = petDerive({ form: '\u675c\u8cd3\u72d7', lv: Math.max(1, lv) });
    if (!d) return Math.max(1, lv * 1.2);
    let perHit = (d.flat + (d.dice + 1) / 2) * (d.damageMult || 1) * (d.attackMult || 1);
    let mm = (typeof petMasteryDmgMult === 'function') ? (petMasteryDmgMult() || 1) : 1;
    return Math.max(1, perHit / mm);
}
function _guardHit(lv, hitBonus) {   
    hitBonus = Math.max(0, Number(hitBonus) || 0);
    if (typeof petDerive === 'function' && typeof PET_BOOK !== 'undefined' && PET_BOOK['\u675c\u8cd3\u72d7']) {
        let d = petDerive({ form: '\u675c\u8cd3\u72d7', lv: Math.max(1, lv) });
        let hm = (typeof petMasteryHitMult === 'function') ? (petMasteryHitMult() || 1) : 1;
        if (d) return Math.max(1, Math.round(lv + hitBonus + (d.hit || 0) / hm));
    }
    return Math.max(1, Math.round(lv * 2.2 + hitBonus));
}
function guardDerive(g) {
    let spec = _guardSpecForForm(g.form); if (!spec) return { flat: 0, dice: 1, aspd: 10, hit: 1, ac: 10, dr: 0, mr: 0 };
    let lv = Math.max(1, g.lv || 1);
    let dps = spec.dpsRatio * _guardDobBaseDps(lv);
    let perHit = dps * spec.aspdSec;                 
    let flat = Math.max(0, Math.round(perHit * 0.55));
    let dice = Math.max(1, Math.round((perHit - flat) * 2));
    return {
        flat: flat, dice: dice,
        aspd: Math.max(3, Math.round(spec.aspdSec * 10)),   
        hit: _guardHit(lv, spec.hitBonus),
        ac: spec.acBase - Math.floor(lv / spec.acLvDiv),
        dr: Math.floor(lv / 12),
        mr: spec.mrBase + Math.floor(lv / spec.mrLvDiv),
        aggroWeight: spec.aggroWeight,
    };
}


function guardRenderList() {   
    if (typeof player === 'undefined' || !player || !player.cls) return [];
    const now = Date.now();
    return (player.guardsV2 || []).filter(s => !s._downed || (now - (s._diedAt || 0)) < 2000);
}
function guardV2List() { return (player && player.guardsV2) || []; }
function guardAliveList() { return guardV2List().filter(s => s && !s._downed && (s.hp || 0) > 0); }   
function guardAggroWeight(s) { let sp = _guardSpecForForm(s && s.form); return sp ? sp.aggroWeight : 4; }   


function castleGuardSync(force) {
    if (typeof player === 'undefined' || !player || !player.cls) return;
    let r = castleGuardRosterActive();
    let want = r ? castleGuardFollowCount() : 0;
    let spec = r ? _guardSpecForCity(r.city) : null;
    if (!player.guardsV2) player.guardsV2 = [];
    let list = player.guardsV2;

    
    if (!want || !spec) { if (list.length) { player.guardsV2 = []; if (force) renderGuardPanel(true); } return; }
    if (list.length && list[0].form !== spec.form) { player.guardsV2 = []; list = player.guardsV2; }

    
    let lvNow = Math.max(1, player.lv || 1);
    for (let s of list) s.lv = lvNow;   
    if (list.length < want) {
        for (let i = list.length; i < want; i++) {
            let mhp = spec.hpPerLv * lvNow;
            list.push({ uid: uid(), form: spec.form, city: spec.city, lv: lvNow, hp: mhp, mhp: mhp, _atkCd: 5 + i * 3 });
        }
        if (force) renderGuardPanel(true);
    } else if (list.length > want) {
        player.guardsV2 = list.slice(0, want);   
        if (force) renderGuardPanel(true);
    }
    
    for (let s of player.guardsV2) { let mx = spec.hpPerLv * s.lv; if (s.mhp !== mx) { let ratio = s.mhp ? s.hp / s.mhp : 1; s.mhp = mx; if (!s._downed) s.hp = Math.max(1, Math.round(mx * ratio)); } }
}


let _guardSyncCd = 0;   
function castleGuardTick() {
    if (typeof player === 'undefined' || !player || !player.cls) return;
    if (player.dead) { if ((player.guardsV2 || []).length) { player.guardsV2 = []; renderGuardPanel(true); } return; }
    
    if (!(typeof catchupActive === 'function' && catchupActive())) {
        if ((_guardSyncCd = (_guardSyncCd | 0) - 1) <= 0) { _guardSyncCd = 10; castleGuardSync(false); }
    }
    let list = player.guardsV2 || [];
    if (!list.length) return;

    
    let now = Date.now();
    let revived = false;
    for (let s of list) {
        if (s._downed && s._reviveAt && now >= s._reviveAt) {
            s._downed = false; s.hp = s.mhp; s._reviveAt = 0; s._diedAt = 0; s._atkCd = 5;
            revived = true;
            logCombat(`<span class="text-cyan-300 font-bold">${s.form}</span> \u91cd\u6574\u65d7\u9f13\uff0c\u6b78\u968a\u7e7c\u7e8c\u4f5c\u6230\u3002`, 'magic', 'summon');
        }
    }
    if (revived) renderGuardPanel(true);

    if (typeof _petInWild === 'function' && !_petInWild()) return;   
    for (let s of list) {
        if (s._downed) continue;
        s._atkCd = (s._atkCd != null ? s._atkCd : 5) - 1;
        if (s._atkCd > 0) continue;
        let d = guardDerive(s);
        s._atkCd = d.aspd;
        let t = (typeof _petPickTarget === 'function') ? _petPickTarget(s) : (typeof getTarget === 'function' ? getTarget() : null);
        if (!t) continue;
        if (typeof threatWrap === 'function') threatWrap(s, () => guardAttackOnce(s, d, t)); else guardAttackOnce(s, d, t);   
    }
    
    renderGuardPanel();
}

function guardAttackOnce(s, d, t) {
    if(window.GiranCombat && !GiranCombat.permits(s,t,'basic'))return;
    if (typeof _petAnimAct === 'function') _petAnimAct(s, 'attack', t.uid);
    
    
    
    let _ia = (typeof teamIlluAura === 'function') ? teamIlluAura(s, true) : null;
    let hv = Math.min(window.__afkHitHv || 20, stretchHitValue(d.hit + (_ia ? (_ia.eh || 0) : 0) - t.lv + mobEffAC(t)));  
    let r = roll(1, 20);
    if (!((r === 20) || (r !== 1 && hv >= r))) { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`<span class="text-cyan-300">${s.form}</span> \u7684\u653b\u64ca\u672a\u547d\u4e2d\u3002`, 'miss'); return; }
    let dmg = (r === 20 ? d.dice : roll(1, d.dice)) + d.flat + (_ia ? (_ia.ed || 0) : 0) + (_ia ? (_ia.mel || 0) : 0);
    dmg = Math.max(1, Math.floor(dmg) - (t.dr || 0));
    dmg += (typeof traumaPhysicalBonus === 'function') ? traumaPhysicalBonus(t) : 0;
    if (typeof markBossPhysicalHit === 'function') markBossPhysicalHit(t);
    t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,dmg,{nativeRefund:'terror',kind:'melee'}):dmg));     if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, dmg, 'melee'); t.justHit = 'normal'; mobWake(t);
    logCombat(`<span class="text-cyan-300">${s.form}</span> \u653b\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span>\uff0c\u9020\u6210 ${dmg}${r === 20 ? '\uff08\u91cd\u64ca\uff09' : ''} \u9ede\u50b7\u5bb3\u3002`, 'player');
    if (t.curHp <= 0) { let i = mapState.mobs.findIndex(x => x && x.uid === t.uid); if (i !== -1) killMob(i); }
    else { try { renderMobs(); } catch (e2) {} }
}


function enemyAttackGuard(mob, s) {
    if(window.GiranCombat && !GiranCombat.permits(mob,s,'basic'))return;
    if (!mob || mob.curHp <= 0 || !s || s._downed || (s.hp || 0) <= 0) return;
    if (typeof _mobAnimTrigger === 'function') _mobAnimTrigger(mob, 'attack');
    let d = guardDerive(s);
    let st = mob.st || newMobStatus();
    if (st.terror > 0 && Math.random() < 0.90) return;
    let mobHitBonus = (mob.hit || 0) - (st.blindVal || 0) - (st.weaken > 0 ? 2 : 0) - (st.disease > 0 ? 4 : 0) + (typeof tamerAuraHit === 'function' ? tamerAuraHit(mob) : 0);
    let hv = stretchHitValue(mob.lv + mobHitBonus - s.lv + (d.ac - (typeof teamAcBonus === 'function' ? teamAcBonus(s, true) : 0)));
    let r = roll(1, 20);
    let hit = false, heavy = false;
    if (r === 20) { hit = true; heavy = true; } else if (r !== 1 && hv >= r) hit = true;
    if (!hit) { logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u5c0d <span class="text-cyan-300">${s.form}</span> \u7684\u653b\u64ca\u672a\u547d\u4e2d\u3002`, 'miss', 'enemy'); return; }
    let dc = (mob.dmg && mob.dmg[0]) || 1, ds = (mob.dmg && mob.dmg[1]) || 1;
    let dmg = (heavy ? dc * ds : roll(dc, ds)) + ((mob.db || 0) - (st.weaken > 0 ? 4 : 0) - (st.broken > 0 ? 2 : 0));
    if (mob._sherine) dmg = Math.floor(dmg * (mob._sherineMad ? 3 : 2));
    if (mob._grace) dmg = Math.floor(dmg * 1.5);
    dmg = Math.max(1, Math.floor(dmg * (typeof riftDamageMult === 'function' ? riftDamageMult() : 1)) - d.dr);
    dmg = Math.max(1, Math.floor(dmg * (typeof teamDmgReduceMult === 'function' ? teamDmgReduceMult(true) : 1)));
    if (typeof ironGuardTauntWeakensAttack === 'function' && ironGuardTauntWeakensAttack(mob)) dmg = Math.floor(dmg * 0.9);   
    s.hp -= dmg;
    if (typeof _petAnimAct === 'function') _petAnimAct(s, 'hurt');
    logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u653b\u64ca <span class="text-cyan-300">${s.form}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3\u3002`, 'enemy-attack', 'enemy');
    if (s.hp <= 0) _guardDown(s);
    renderGuardPanel();
}

function applyMobMagicToGuard(mob, sk, s) {
    if (!mob || mob.curHp <= 0 || !sk || !sk.dmg || !s || s._downed || (s.hp || 0) <= 0) return;
    let d = guardDerive(s);
    let mr = d.mr || 0, dr = d.dr || 0;
    let shMul = (mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1);
    let baseM = roll(sk.dmg[0], sk.dmg[1]);
    let extra = (sk.db || 0) + (sk.dbLv ? (mob.lv || 0) * (sk.dbLvMult || 1) : 0);
    let dmg = sk.fixedDmg ? (baseM + extra) : (Math.floor((baseM + extra) * (typeof mrMult === 'function' ? (window.mrMultTaken || mrMult)(mr) : 1)) - dr);
    dmg = Math.max(1, Math.floor(Math.max(1, dmg * shMul) * (typeof teamDmgReduceMult === 'function' ? teamDmgReduceMult(true) : 1)));
    dmg = Math.max(1, Math.floor(dmg * (typeof riftDamageMult === 'function' ? riftDamageMult() : 1)));
    s.hp -= dmg;
    if (typeof _petAnimAct === 'function') _petAnimAct(s, 'hurt');
    logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c\u5c0d <span class="text-cyan-300">${s.form}</span> \u9020\u6210 ${dmg} \u9ede\u9b54\u6cd5\u50b7\u5bb3\u3002`, 'enemy');
    if (sk.vamp || sk.vampFull) { let heal = sk.vampFull ? dmg : roll(sk.vamp[0], sk.vamp[1]); mob.curHp = Math.min(mob.hp, mob.curHp + heal); }
    if (s.hp <= 0) _guardDown(s);
    renderGuardPanel();
}
function _guardDown(s) {
    s.hp = 0; s._downed = true; s._diedAt = Date.now();
    s._reviveAt = Date.now() + CASTLE_GUARD_REVIVE_MS;
    if (typeof _petAnimAct === 'function') _petAnimAct(s, 'death');
    logCombat(`<span class="text-cyan-300">${s.form}</span> \u5012\u4e0b\u4e86\uff0c\u5c07\u65bc 30 \u79d2\u5f8c\u81ea\u52d5\u6b78\u968a\u3002`, 'magic', 'summon');
}


let _guardPanelSig = '', _guardPanelAt = 0;
function guardTeamSignature() {
    try {
        let list = guardV2List();
        
        return list.map(s => [s.uid, s.form, s.lv || 1, s._downed ? -1 : 1].join(':')).join('|');
    } catch (e) { return ''; }
}
function renderGuardTeamHTML() {
    try {
        let list = guardV2List();
        if (!list.length) return '';
        let now = Date.now();
        let rows = list.map(s => {
            let hpPct = Math.max(0, Math.min(100, Math.floor((s.hp || 0) / Math.max(1, s.mhp || 1) * 100)));
            let reviveSec = s._downed && s._reviveAt ? Math.max(0, Math.ceil((s._reviveAt - now) / 1000)) : 0;
            return `<div class="bg-slate-800/80 border border-cyan-800 rounded px-2 py-1 text-xs flex items-center gap-2">
                <span class="text-cyan-300 font-bold shrink-0 overflow-hidden text-ellipsis whitespace-nowrap" style="width:5.5rem;">${s.form}</span>
                <div class="bar-bg flex-1 !h-3">
                    <div class="bar-fill ${s._downed ? 'bg-slate-600' : 'bg-red-600'}" data-live-hp="${s.uid}" style="width:${hpPct}%;"></div>
                    <div class="bar-text text-white" data-live-hptxt="${s.uid}" style="font-size:12px;line-height:12px;">${s._downed ? '\u5fa9\u6d3b ' + reviveSec + 's' : (s.hp || 0) + '/' + (s.mhp || 0)}</div>
                </div>
            </div>`;
        }).join('');
        return `<div class="flex items-center justify-between gap-2 pt-1 border-t border-cyan-900/70">
                <span class="text-cyan-300 font-bold text-xs">\u57ce\u5821\u8b77\u885b\uff08${list.length}\uff09</span>
            </div>${rows}`;
    } catch (e) { return ''; }
}
function renderGuardPanel(force) {
    if (!force && typeof catchupActive === 'function' && catchupActive()) return;   
    try {
        let sig = guardTeamSignature();
        if (!force && sig === _guardPanelSig) return;
        
        let _gt = Date.now();
        if (!force && _gt - _guardPanelAt < 250) return;
        _guardPanelAt = _gt;
        _guardPanelSig = sig;
        if (typeof _squadSigTeam !== 'undefined') _squadSigTeam = '';
        if (typeof renderSquadPanel === 'function') renderSquadPanel();
    } catch (e) {}
}
setInterval(() => { try { renderGuardPanel(); } catch (e) {} }, 500);


function renderCastleGuard(div, city) {
    if (typeof _activePanel !== 'undefined') _activePanel = null;
    let spec = _guardSpecForCity(city); if (!spec || !div) return;
    let owned = (typeof clanGetCastleCity === 'function') ? clanGetCastleCity(player) : null;
    let held = (typeof siegeVictoryActive === 'function') && siegeVictoryActive() && owned === city;
    let cap = castleGuardCapacity();
    let r = castleGuardRosterActive();
    let curCount = (r && r.city === city) ? (r.count || 0) : 0;
    let sample = { form: spec.form, lv: Math.max(1, player.lv || 1) };
    let d = guardDerive(sample);
    let mhp = spec.hpPerLv * sample.lv;

    let intro = `\u62db\u52df <b class="text-cyan-300">${spec.form}</b> \u4f5c\u70ba\u5354\u540c\u4f5c\u6230\u7684\u8b77\u885b\uff1a\u8207\u53ec\u559a\u7269\u3001\u5bf5\u7269\u3001\u50ad\u5175\u4e26\u5b58\uff0c`
        + `<b class="text-emerald-300">\u6b7b\u4ea1 30 \u79d2\u5f8c\u81ea\u52d5\u5fa9\u6d3b\uff08\u4e0d\u6d88\u8017\u5fa9\u6d3b\u5377\u8ef8\uff09</b>\u3002`
        + `\u62db\u52df\u5f8c\uff0c\u540c\u76df\u540c\u6a21\u5f0f\u7684\u6240\u6709\u89d2\u8272\u90fd\u6703\u7372\u5f97\u5176\u8ddf\u96a8\u3002<br>`
        + `<span class="text-slate-400">\u53ef\u651c\u5e36\u6578\u91cf\uff1d\u76df\u4e3b\u9b45\u529b / 15\uff0c\u6700\u591a ${CASTLE_GUARD_MAX} \u540d\uff1b\u6bcf\u62db\u52df\u4e00\u96bb ${(CASTLE_GUARD_COST / 10000)} \u842c\u91d1\u5e63\uff0c`
        + `\u6301\u7e8c\u5230\u4f60\u7684\u8840\u76df\u5ba3\u6230\u5176\u4ed6\u57ce\u5821\u6216\u5931\u53bb\u672c\u57ce\u70ba\u6b62\u3002</span>`;

    let statLine = `<div class="text-slate-300 text-xs mt-1">Lv.${sample.lv}\uff08\u4f60\u7684\u7b49\u7d1a\uff09\u3000HP ${mhp}\u3000\u653b 1D${d.dice}+${d.flat}\uff0f${spec.aspdSec}s\u3000AC ${d.ac}\u3000MR ${d.mr}\u3000\u53d7\u64ca\u6b0a\u91cd ${spec.aggroWeight}</div>`;

    let statusHtml;
    if (!held) {
        statusHtml = `<div class="bg-slate-800/70 border border-slate-600 rounded p-3 text-sm text-amber-300">\u653b\u57ce\u7372\u52dd\u4e26\u6301\u6709\u3010${spec.label}\u57ce\u3011\u671f\u9593\u624d\u80fd\u62db\u52df\u6b64\u8b77\u885b\u3002</div>`;
    } else {
        let curHtml = curCount > 0
            ? `<div class="bg-slate-800/70 border border-cyan-700 rounded p-2 text-sm mb-2 flex items-center justify-between gap-2">
                 <span class="text-cyan-300 font-bold">\u76ee\u524d ${spec.form} ×${Math.min(curCount, cap)}${curCount > cap ? `\uff08\u540d\u518a ${curCount}·\u9b45\u529b\u4e0a\u9650 ${cap}\uff09` : ''}</span>
                 <button onclick="disbandCastleGuards('${city}')" class="btn px-3 py-1 text-xs bg-red-900 hover:bg-red-800 border-red-600 text-red-200 font-bold">\u9063\u6563\u5168\u90e8</button>
               </div>`
            : '';
        let full = curCount >= cap;
        let noGold = (player.gold || 0) < CASTLE_GUARD_COST;
        let dis = cap <= 0 || full || noGold;
        let btnLabel = cap <= 0 ? '\u76df\u4e3b\u9b45\u529b\u4e0d\u8db3' : (full ? `\u5df2\u9054\u4e0a\u9650\uff08${cap}\uff09` : (noGold ? '\u91d1\u5e63\u4e0d\u8db3' : `\u62db\u52df 1 \u540d\uff08${(CASTLE_GUARD_COST / 10000)} \u842c\u91d1\u5e63\uff09`));
        statusHtml = curHtml + `<button ${dis ? 'disabled' : ''} onclick="hireCastleGuard('${city}')" class="btn w-full py-2 text-sm font-bold ${dis ? 'bg-slate-700 border-slate-600 text-slate-500 cursor-not-allowed' : 'bg-emerald-800 hover:bg-emerald-700 border-emerald-600 text-emerald-100'}">${btnLabel}</button>
            <div class="text-slate-500 text-xs mt-1">\u76df\u4e3b\u9b45\u529b ${castleGuardLeaderCha()} \u2192 \u53ef\u651c\u5e36 ${cap} \u540d</div>`;
    }
    div.innerHTML = `<div class="flex flex-col gap-1 p-1">
        <div class="text-slate-300 text-sm leading-relaxed">${intro}</div>
        ${statLine}
        <div class="mt-1">${statusHtml}</div>
    </div>`;
}
