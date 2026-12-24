












'use strict';





const SUMMON_TIERS = [
    { reqLv: 28, div: 8,  cap: 5, ringCap: 6, mobs: [
        { n: '\u54c8\u67cf\u54e5\u5e03\u6797', lv: 20, hp: 300, aspd: 16 },
        { n: '\u827e\u591a\u502b',     lv: 20, hp: 180, aspd: 17, ring: true },
        { n: '\u5b89\u666e',       lv: 20, hp: 120, aspd: 12, ring: true } ] },
    { reqLv: 32, div: 8,  cap: 5, ringCap: 6, mobs: [
        { n: '\u7518\u5730\u5996\u9b54',     lv: 24, hp: 350, aspd: 12 },
        { n: '\u90fd\u9054\u746a\u62c9\u5996\u9b54', lv: 24, hp: 210, aspd: 15, ring: true },
        { n: '\u5996\u9b54\u5de1\u5b88',     lv: 24, hp: 140, aspd: 12, ring: true } ] },
    { reqLv: 36, div: 8,  cap: 5, ringCap: 6, mobs: [
        { n: '\u72c2\u91ce\u6bd2\u7259', lv: 28, hp: 400, aspd: 16 },
        { n: '\u72c2\u91ce\u4e4b\u6bd2', lv: 28, hp: 240, aspd: 16, ring: true, proc: [{ kind: 'poison', p: 0.10, name: '\u5287\u6bd2\u6495\u54ac' }] },
        { n: '\u72c2\u91ce\u4e4b\u9b54', lv: 28, hp: 160, aspd: 16, ring: true, proc: [{ kind: 'magic', p: 0.10, name: '\u6c34\u6ce1', ele: 'water' }] } ] },
    { reqLv: 40, div: 8,  cap: 5, ringCap: 6, mobs: [
        { n: '\u98df\u4eba\u5996\u7cbe',   lv: 32, hp: 450, aspd: 13 },
        { n: '\u98df\u4eba\u5996\u7cbe\u738b', lv: 32, hp: 400, aspd: 13, ring: true },
        { n: '\u51b0\u4eba',       lv: 32, hp: 180, aspd: 17, ring: true, proc: [{ kind: 'magic', p: 0.10, name: '\u51b0\u9310', ele: 'water' }] } ] },
    { reqLv: 44, div: 8,  cap: 5, ringCap: 6, mobs: [
        { n: '\u72c2\u66b4\u8725\u8734\u4eba', lv: 36, hp: 500, aspd: 17 },
        { n: '\u91cd\u88dd\u8725\u8734\u4eba', lv: 36, hp: 300, aspd: 18, ring: true },
        { n: '\u9ad8\u7b49\u8725\u8734\u4eba', lv: 36, hp: 200, aspd: 17, ring: true, proc: [{ kind: 'magic', p: 0.10, name: '\u6c34\u6ce1', ele: 'water' }] } ] },
    { reqLv: 48, div: 8,  cap: 5, ringCap: 6, mobs: [
        { n: '\u706b\u8725\u8734',     lv: 40, hp: 550, aspd: 16 },
        { n: '\u706b\u7130\u6230\u58eb',   lv: 40, hp: 330, aspd: 17, ring: true },
        { n: '\u706b\u7130\u5f13\u7bad\u624b', lv: 40, hp: 220, aspd: 21, ring: true } ] },
    { reqLv: 52, div: 8,  cap: 5, ringCap: 5, mobs: [
        { n: '\u9b54\u718a',   lv: 44, hp: 600, aspd: 15 },
        { n: '\u9b54\u72fc',   lv: 44, hp: 360, aspd: 17, ring: true },
        { n: '\u9b54\u8759\u8760', lv: 44, hp: 240, aspd: 22, ring: true, proc: [{ kind: 'magic', p: 0.10, name: '\u8d85\u97f3\u6ce2', ele: 'none' }] } ] },
    { reqLv: 56, div: 10, cap: 4, ringCap: 4, mobs: [
        { n: '\u5de8\u5927\u5b88\u8b77\u879e\u87fb',   lv: 48, hp: 650, aspd: 13, ring: true },
        { n: '\u5f37\u5316\u767d\u879e\u87fb\u7fa4',   lv: 48, hp: 390, aspd: 17, ring: true },
        { n: '\u5de8\u5927\u5f37\u5316\u767d\u879e\u87fb', lv: 48, hp: 260, aspd: 15, ring: true, proc: [{ kind: 'poisonAll', p: 0.10, name: '\u5674\u5c04\u6bd2\u6db2' }] } ] },
    { reqLv: 60, div: 12, cap: 4, ringCap: 4, mobs: [
        { n: '\u5730\u7344\u5974\u96b8', lv: 52, hp: 700, aspd: 13, ring: true },
        { n: '\u95c7\u7cbe\u9748\u738b', lv: 52, hp: 420, aspd: 18, ring: true },
        { n: '\u98df\u8150\u7378',   lv: 52, hp: 280, aspd: 15, ring: true, proc: [{ kind: 'poisonAll', p: 0.10, name: '\u5674\u5c04\u6bd2\u6db2' }] } ] },
    { reqLv: 64, div: 20, cap: 2, ringCap: 2, mobs: [
        { n: '\u5730\u7344\u675f\u7e1b\u72ac', lv: 50, hp: 750, aspd: 15, ring: true, proc: [{ kind: 'magicAll', p: 0.10, name: '\u706b\u7130\u5674\u5410', ele: 'fire' }] } ] },
    { reqLv: 68, reqCha: 36, fixedCount: 1, cap: 1, ringCap: 1, mobs: [
        { n: '\u8b8a\u5f62\u602a\u9996\u9818', lv: 53, hp: 800, aspd: 17, ring: true, proc: [{ kind: 'magic', p: 0.15, name: '\u51b0\u88c2\u8853', ele: 'water' }, { kind: 'magic', p: 0.15, name: '\u70c8\u708e\u8853', ele: 'fire' }] } ] },
    { reqLv: 72, reqCha: 36, fixedCount: 1, cap: 1, ringCap: 1, mobs: [
        { n: '\u5de8\u5927\u725b\u4eba', lv: 53, hp: 1000, aspd: 15, ring: true, proc: [{ kind: 'magic', p: 0.20, name: '\u5bd2\u51b0\u939a', ele: 'water', heavy: 1.6, slow: true }] } ] },
    { reqLv: 72, reqCha: 44, fixedCount: 1, cap: 1, ringCap: 1, premium: 1.15, mobs: [
        { n: '\u9ed1\u8c79', lv: 63, hp: 2000, aspd: 22, ring: true, proc: [{ kind: 'magic', p: 0.20, name: '\u5730\u9762\u9707\u88c2', ele: 'earth', heavy: 1.6, stun: true }] } ] }
];
const SUMMON_NO_RING_MAX_LV = 52;   

function _sumTierOf(name) { for (const t of SUMMON_TIERS) { const m = t.mobs.find(x => x.n === name); if (m) return { tier: t, mob: m }; } return null; }

function _sumQualified(name, owner) {   
    owner = owner || player;
    const e = _sumTierOf(name); if (!e) return false;
    if ((owner.lv || 1) < e.tier.reqLv) return false;
    if (e.tier.reqCha && ((owner.d && owner.d.cha) || 0) < e.tier.reqCha) return false;
    if (e.mob.ring && !hasSummonCtrlRing(owner)) return false;
    return true;
}
function _sumDefaultForm(owner) {   
    owner = owner || player;
    let best = null;
    for (const t of SUMMON_TIERS) {
        if (t.reqLv > SUMMON_NO_RING_MAX_LV) continue;
        if ((owner.lv || 1) >= t.reqLv) best = t.mobs[0].n;
    }
    return best;
}
function _sumCountFor(name, owner) {   
    owner = owner || player;
    const e = _sumTierOf(name); if (!e) return 0;
    if (e.tier.fixedCount) return e.tier.fixedCount;
    const cha = (owner.d && owner.d.cha) || 0;
    const n = Math.floor((cha + 6) / e.tier.div);
    const cap = hasSummonCtrlRing(owner) ? e.tier.ringCap : e.tier.cap;
    return Math.max(0, Math.min(cap, n));
}











function _sumOwnerMdBonus(owner) { let s = 0; if (owner && owner.eq) { for (let k in owner.eq) { let e = owner.eq[k]; if (!e) continue; let d = DB.items[e.id]; if (d && d.summonMdmg) s += d.summonMdmg; } } return s; }
function _sumScaledHit(mobLv, tierIdx, mastery, owner) {
    owner = owner || player;
    const lv = Math.max(1, owner.lv || 1);
    const cha = Math.max(0, (owner.d && owner.d.cha) || 0);
    return lv + Math.floor(lv * 0.75 + cha * 0.35)
        + Math.floor((mobLv || 1) / 8) + Math.max(0, tierIdx || 0) + (mastery ? 5 : 0);
}
function _sumSkillPower(s, owner) {
    owner = owner || player;
    const e = _sumTierOf(s && s.form);
    const tierIdx = e ? Math.max(0, SUMMON_TIERS.indexOf(e.tier)) : 0;
    const cha = Math.max(0, (owner.d && owner.d.cha) || 0);
    return Math.max(1, Math.floor((s && s.lv || 1) + (owner.lv || 1) * 0.35 + tierIdx * 2 + cha * 0.5));
}
function _sumHpDpsMult(t, m) {   
    const hps = ((t && t.mobs) || []).map(x => Math.max(1, x.hp || 1)).sort((a, b) => a - b);
    if (!hps.length) return 1;
    const refHp = hps[Math.floor(hps.length / 2)];
    return Math.pow(refHp / Math.max(1, (m && m.hp) || refHp), 0.35);
}
function _sumDerive(mob, owner) {
    owner = owner || player;
    const e = _sumTierOf(mob.form || mob.n) || _sumTierOf(mob.n);
    if (!e) return { flat: 0, dice: 1, aspd: 20, dmgMult: 1, hit: 0, ac: 10, dr: 0 };   
    const t = e.tier, m = e.mob;
    const tierIdx = Math.max(0, SUMMON_TIERS.indexOf(t));
    const cha = Math.max(0, (owner.d && owner.d.cha) || 0);
    const squadDps = (39 + 0.09 * cha * (owner.lv || 1)) * (1 + tierIdx * 0.06) * (t.premium || 1) * _sumHpDpsMult(t, m);
    const designCount = Math.max(1, t.cap || 1);   
    const mean = (squadDps / designCount) * (m.aspd / 10);
    const flat = Math.round(mean * 0.55);
    const dice = Math.max(1, Math.round((mean - flat) * 2));
    const mastery = ((typeof _afkM === 'function' ? _afkM(owner, 'm_summon') : owner.mastery === 'm_summon'));   
    return {
        flat, dice, aspd: m.aspd,
        dmgMult: (mastery ? 1.2 : 1) * (1 + Math.min(12, Math.max(0, ((owner.d && owner.d.magicDmg) || 0) + _sumOwnerMdBonus(owner))) / 80),   
        hit: _sumScaledHit(m.lv, tierIdx, mastery, owner),
        ac: 10 - Math.floor(m.lv / 4),   
        dr: Math.floor(m.lv / 10)
    };
}




const ZOMBIE_TIERS = [
    { reqLv: 24, lv: 10, hp: 100 },
    { reqLv: 32, lv: 12, hp: 200 },
    { reqLv: 40, lv: 14, hp: 400 },
    { reqLv: 44, lv: 16, hp: 500 },
    { reqLv: 48, lv: 18, hp: 600 },
    { reqLv: 52, lv: 20, hp: 800 }
];
const ZOMBIE_ASPD = 12;   
function _zmbTierForPlayer(owner) {
    owner = owner || player;   
    if (owner.cls === 'elf') return (owner.lv || 1) >= 48 ? ZOMBIE_TIERS[0] : null;   
    let best = null;
    for (const t of ZOMBIE_TIERS) if ((owner.lv || 1) >= t.reqLv) best = t;
    return best;
}
function _zmbDerive(s, owner) {
    owner = owner || player;
    const t = ZOMBIE_TIERS.find(x => x.lv === s.lv) || ZOMBIE_TIERS[0];
    const tierIdx = Math.max(0, ZOMBIE_TIERS.indexOf(t));
    const dps = 22 + (owner.lv || 1) * 0.45 + tierIdx * 5;
    const mean = dps * (ZOMBIE_ASPD / 10);
    const flat = Math.round(mean * 0.55);
    const dice = Math.max(1, Math.round((mean - flat) * 2));
    const mastery = ((typeof _afkM === 'function' ? _afkM(owner, 'm_summon') : owner.mastery === 'm_summon'));   
    return {
        flat, dice, aspd: ZOMBIE_ASPD,
        dmgMult: (mastery ? 1.2 : 1) * (1 + Math.min(12, Math.max(0, ((owner.d && owner.d.magicDmg) || 0) + _sumOwnerMdBonus(owner))) / 80),   
        hit: _sumScaledHit(s.lv, tierIdx, mastery, owner),
        ac: 10 - Math.floor(s.lv / 4),
        dr: Math.floor(s.lv / 10)
    };
}



const NECRO_SKELETON_TIERS = [
    { min: 24, max: 30, lv: 20, hp: 80,  ref: '\u54c8\u67cf\u54e5\u5e03\u6797', ratio: 1 },
    { min: 31, max: 40, lv: 30, hp: 160, ref: '\u72c2\u91ce\u6bd2\u7259', ratio: 1 },
    { min: 41, max: 50, lv: 40, hp: 240, ref: '\u98df\u4eba\u5996\u7cbe', ratio: 1 },
    { min: 51, max: 60, lv: 50, hp: 320, ref: '\u9b54\u72fc', ratio: 1 },
    { min: 61, max: 70, lv: 60, hp: 400, ref: '\u5730\u7344\u675f\u7e1b\u72ac', ratio: 1 / 3 },
    { min: 71, max: Infinity, lv: 70, hp: 480, ref: '\u9ed1\u8c79', ratio: 1 / 6 }
];
const NECRO_SKELETON_MAX = 6;
const NECRO_SKELETON_ASPD = 10;   
const NECRO_SKELETON_HIT_BONUS = 5;
let _necroSkeletonsV2 = [];
let _necroPlayerRef = null;

function _necroSyncPlayerRef() {
    let cur = (typeof player !== 'undefined') ? player : null;
    if (_necroPlayerRef !== cur) { _necroPlayerRef = cur; _necroSkeletonsV2 = []; }
}
function necroSkeletonList() {
    _necroSyncPlayerRef();
    return _necroSkeletonsV2;
}
function necroBookEquipped(owner) {
    return !!(owner && owner.eq && owner.eq.shield && equipmentBaseId(owner.eq.shield) === 'relic_necro_book');
}
function _necroOwnerKey(owner) {
    if (!owner || typeof player === 'undefined') return '';
    if (owner === player) return 'player';
    return owner._slot ? 'ally:' + owner._slot : '';
}
function _necroOwnerByKey(key) {
    if (key === 'player') return player;
    if (!key || !key.startsWith('ally:')) return null;
    let slot = key.slice(5);
    return GiranPartyView.combatAllies().find(a => a && String(a._slot) === slot) || null;
}
function _necroOwnerAlive(owner) {
    if (!owner) return false;
    if (owner === player) return !player.dead && (player.hp || 0) > 0;
    return !owner._downed && (owner.curHp || 0) > 0;
}
function _necroKnows(owner) {
    return !!(owner && (((owner.skills || []).includes('sk_zombie')) || ((owner.grantedSkills || []).includes('sk_zombie'))));
}
function _necroAutoEnabled(owner) {
    if (!owner) return false;
    if (owner === player) {
        let chk = (typeof document !== 'undefined') ? document.getElementById('auto-sk-sk_zombie') : null;
        if (chk) return !!chk.checked;
        return !!(owner.config && owner.config.autoBuffSkills && owner.config.autoBuffSkills.sk_zombie);
    }
    return (typeof _mercAutoOn === 'function') ? _mercAutoOn(owner, 'sk_zombie') : !!(owner.config && owner.config.autoBuffSkills && owner.config.autoBuffSkills.sk_zombie);
}
function necroBookPassiveEnabled(owner) {
    return _necroOwnerAlive(owner) && necroBookEquipped(owner) && _necroKnows(owner) && _necroAutoEnabled(owner);
}
function _necroTierForOwner(owner) {
    let lv = Math.max(1, (owner && owner.lv) || 1);
    return NECRO_SKELETON_TIERS.find(t => lv >= t.min && lv <= t.max) || null;
}
function _necroSkeletonDerive(s, owner) {
    owner = owner || _necroOwnerByKey(s && s._necroOwnerKey) || player;
    let tier = NECRO_SKELETON_TIERS.find(t => t.lv === (s && s.lv)) || _necroTierForOwner(owner) || NECRO_SKELETON_TIERS[0];
    let ref = _sumDerive({ form: tier.ref, n: tier.ref }, owner);
    let refMean = (ref.flat + (ref.dice + 1) / 2) * (ref.dmgMult || 1);
    let dps = refMean * (10 / Math.max(1, ref.aspd || 10)) * tier.ratio;
    let mean = Math.max(1, dps * (NECRO_SKELETON_ASPD / 10));
    let flat = Math.round(mean * 0.55);
    let dice = Math.max(1, Math.round((mean - flat) * 2 - 1));
    let mastery = owner && (typeof _afkM === 'function' ? _afkM(owner, 'm_summon') : owner.mastery === 'm_summon');
    return {
        flat: flat, dice: dice, aspd: NECRO_SKELETON_ASPD, dmgMult: 1,
        hit: _sumScaledHit(tier.lv, Math.max(0, NECRO_SKELETON_TIERS.indexOf(tier)), mastery, owner) + NECRO_SKELETON_HIT_BONUS,
        ac: 10 - Math.floor(tier.lv / 4), dr: Math.floor(tier.lv / 10)
    };
}
function necroDismissOwner(owner) {
    let key = _necroOwnerKey(owner);
    if (!key) return;
    let before = _necroSkeletonsV2.length;
    _necroSkeletonsV2 = _necroSkeletonsV2.filter(s => s && s._necroOwnerKey !== key);
    if (_necroSkeletonsV2.length !== before) renderSummonPanel(true);
}
function necroDismissAll() {
    if (!_necroSkeletonsV2.length) return;
    _necroSkeletonsV2 = [];
    renderSummonPanel(true);
}
function _necroTeamHeal(holders) {
    if (!holders.length || typeof healBeneficiaries !== 'function' || typeof _supHeal !== 'function' || typeof _supMhp !== 'function') return;
    let pct = holders.reduce((m, owner) => {
        let d = DB.items[owner.eq.shield.id] || {};
        return Math.max(m, Number(d.killTeamHealPct) || 0);
    }, 0);
    if (!(pct > 0)) return;
    let targets = healBeneficiaries().slice();
    necroSkeletonList().forEach(s => { if (s && !s._downed && (s.hp || 0) > 0 && !targets.includes(s)) targets.push(s); });
    targets.forEach(t => {
        let maxHp = _supMhp(t);
        _supHeal(t, Math.max(1, Math.floor(maxHp * pct / 100)));
    });
}
function necroBookOnKill(mob) {
    if (!mob || mob.race === '\u5efa\u7bc9' || typeof player === 'undefined' || !player) return;
    _necroSyncPlayerRef();
    let holders = [];
    if (_necroOwnerAlive(player) && necroBookEquipped(player)) holders.push(player);
    GiranPartyView.combatAllies().forEach(a => { if (_necroOwnerAlive(a) && necroBookEquipped(a)) holders.push(a); });
    if (!holders.length) return;
    _necroTeamHeal(holders);   

    let changed = false;
    let active = holders.filter(owner => necroBookPassiveEnabled(owner));
    active.forEach(owner => {
        let tier = _necroTierForOwner(owner);
        let key = _necroOwnerKey(owner);
        if (!tier || !key) return;
        let live = _necroSkeletonsV2.filter(s => s && s._necroOwnerKey === key && !s._downed && (s.hp || 0) > 0);
        live.forEach(s => {
            if (s.lv === tier.lv && s.mhp === tier.hp) return;
            let ratio = Math.max(0, Math.min(1, (s.hp || 0) / Math.max(1, s.mhp || 1)));
            s.lv = tier.lv; s.mhp = tier.hp; s.hp = Math.max(1, Math.round(tier.hp * ratio));
            changed = true;
        });
    });
    let liveAll = _necroSkeletonsV2.filter(s => s && !s._downed && (s.hp || 0) > 0);
    if (active.length && liveAll.length < NECRO_SKELETON_MAX) {
        let owner = active.reduce((best, cur) => {
            let curKey = _necroOwnerKey(cur), bestKey = _necroOwnerKey(best);
            let curCount = liveAll.filter(s => s._necroOwnerKey === curKey).length;
            let bestCount = liveAll.filter(s => s._necroOwnerKey === bestKey).length;
            return curCount < bestCount ? cur : best;
        });
        let tier = _necroTierForOwner(owner), key = _necroOwnerKey(owner);
        if (tier && key) {
            _necroSkeletonsV2.push({
                uid: uid(), skId: 'sk_zombie', form: '\u9ab7\u9acf', formGfx: '\u9ab7\u9acf\u53ec\u559a\u7269',
                lv: tier.lv, hp: tier.hp, mhp: tier.hp, _atkCd: 5,
                _necroSkeleton: true, _noHeal: true, _necroOwnerKey: key
            });
            let ownerName = owner === player ? '\u4f60' : `\u5354\u529b·${owner._allyName}`;
            logCombat(`${ownerName}\u7684\u6b7b\u9748\u4e4b\u66f8\u559a\u8d77\u4e86 <span class="text-purple-300">\u9ab7\u9acf Lv.${tier.lv}</span>\uff08${liveAll.length + 1}/${NECRO_SKELETON_MAX}\uff09\u3002`, 'magic', 'summon');
            changed = true;
        }
    } else if (liveAll.length >= NECRO_SKELETON_MAX) {
        let weakest = liveAll.reduce((a, b) => (a.hp || 0) <= (b.hp || 0) ? a : b);
        if ((weakest.hp || 0) < (weakest.mhp || 0)) { weakest.hp = weakest.mhp; changed = true; }
    }
    if (changed) renderSummonPanel(true);
}
function necroSkeletonTick() {
    _necroSyncPlayerRef();
    if (!_necroSkeletonsV2.length) return;
    if (!player || player.dead) { _necroSkeletonsV2 = []; renderSummonPanel(true); return; }
    let now = Date.now(), changed = false;
    _necroSkeletonsV2 = _necroSkeletonsV2.filter(s => {
        if (!s) return false;
        let owner = _necroOwnerByKey(s._necroOwnerKey);
        if (!necroBookPassiveEnabled(owner)) { changed = true; return false; }
        return !s._downed || (now - (s._diedAt || 0)) < 2200;
    });
    let alive = _necroSkeletonsV2.filter(s => !s._downed && (s.hp || 0) > 0);
    for (const s of alive) {
        let owner = _necroOwnerByKey(s._necroOwnerKey);
        s._atkCd = Math.max(0, (s._atkCd ?? 5) - 1);
        if (s._atkCd > 0) continue;
        let t = (typeof _petPickTarget === 'function') ? _petPickTarget(s) : getTarget();
        if (!t) continue;
        let d = _sumDeriveAny(s, owner);
        s._atkCd = d.aspd;
        if (typeof threatWrap === 'function') threatWrap(s, () => summonV2AttackOnce(s, d, t, owner));
        else summonV2AttackOnce(s, d, t, owner);
    }
    if (changed) renderSummonPanel(true);
}







const SPIRIT_DEF = {
    sk_elf_summon:  { lv: 40, strong: false, mrPenBase: 10, hitLvOff: 10, dmgMult: 1.00, ele: {
        water: { hp: 400, aspd: 18, dice: [2, 38], scale: 11 },
        wind:  { hp: 400, aspd: 18, dice: [2, 38], scale: 11 },
        fire:  { hp: 400, aspd: 16, dice: [2, 33], scale: 12.5 },
        earth: { hp: 400, aspd: 16, dice: [2, 33], scale: 12.5 } } },
    sk_elf_summon2: { lv: 50, strong: true, mrPenBase: 20, hitLvOff: 20, dmgMult: 1.18, ele: {
        water: { hp: 600, aspd: 18, dice: [3, 48], scale: 5.5 },
        fire:  { hp: 600, aspd: 16, dice: [3, 43], scale: 6.2 },
        earth: { hp: 650, aspd: 16, dice: [3, 40], scale: 6.6 },
        wind:  { hp: 720, aspd: 18, dice: [3, 42], scale: 6.3 } } }
};

const SPIRIT_KING = { lv: 60, mrPenBase: 30, hitLvOff: 25, dmgMult: 1.30,
    aoe: { p: 0.15, names: { water: '\u51b0\u96ea\u66b4', fire: '\u706b\u98a8\u66b4', wind: '\u9f8d\u6372\u98a8', earth: '\u9707\u88c2\u8853' } },
    ele: {
        water: { hp: 1200, aspd: 18, dice: [4, 54], scale: 3.9 },
        fire:  { hp: 1200, aspd: 16, dice: [4, 48], scale: 4.4 },
        earth: { hp: 1300, aspd: 16, dice: [4, 45], scale: 4.6 },
        wind:  { hp: 1440, aspd: 18, dice: [4, 48], scale: 4.4 } } };
const SPIRIT_ELE_ZH = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730' };
function _spiritSpec(skId, ele, king) {   
    const base = king ? SPIRIT_KING : (SPIRIT_DEF[skId] || SPIRIT_DEF.sk_elf_summon);
    const e = (base.ele && (base.ele[ele] || base.ele.water)) || {};
    return { lv: base.lv, mrPenBase: base.mrPenBase, hitLvOff: base.hitLvOff, dmgMult: base.dmgMult, aoe: king ? SPIRIT_KING.aoe : null, hp: e.hp || 400, aspd: e.aspd || 16, dice: e.dice || [1, 40], scale: e.scale || 20 };
}
function _spiritIsKing(skId) { return skId === 'sk_elf_summon2' && player && (typeof _afkM === 'function' ? _afkM(player, 'e_spirit') : player.mastery === 'e_spirit'); }
function _spiritFormName(skId, ele) {
    if (_spiritIsKing(skId)) return (SPIRIT_ELE_ZH[ele] || '') + '\u4e4b\u7cbe\u9748\u738b';   
    return (SPIRIT_DEF[skId].strong ? '\u5f37\u529b' : '') + (SPIRIT_ELE_ZH[ele] || '') + '\u4e4b\u7cbe\u9748';
}
function _spiritDerive(s) {
    const spec = _spiritSpec(s.skId, s.ele, !!s._king);
    return {
        aspd: spec.aspd,   
        ac: 10 - Math.floor(spec.lv / 4),
        dr: Math.floor(spec.lv / 10)
    };
}

function _sumDeriveAny(s, owner) {
    if (s && s._necroSkeleton) return _necroSkeletonDerive(s, owner);
    if (s.skId === 'sk_zombie') return _zmbDerive(s, owner);
    if (s.skId === 'sk_elf_summon' || s.skId === 'sk_elf_summon2') return _spiritDerive(s);
    return _sumDerive(s, owner);   
}
const SUMMON_V2_SKILLS = ['sk_summon', 'sk_zombie', 'sk_elf_summon', 'sk_elf_summon2'];
const SUMMON_V2_TITLES = { sk_summon: '\u53ec\u559a\u7269', sk_zombie: '\u6bad\u5c4d\u96a8\u5f9e', sk_elf_summon: '\u7cbe\u9748', sk_elf_summon2: '\u7cbe\u9748' };
function summonV2ActiveSk() { return (player && player._summonV2Sk) || 'sk_summon'; }




function summonV2List() { return (player && player.summonsV2) || []; }


function mercSummonList() {
    if (typeof player === 'undefined' || !player || !player.allies || !player.allies.length) return [];
    let out = [];
    for (let a of GiranPartyView.combatAllies()) { let s = a && !a._downed && a.summon; if (s && !(s.endTick <= state.ticks) && (s.mhp || 0) > 0 && !s._downed && (s.hp || 0) > 0) out.push(s); }
    return out;
}
function summonV2Knows(skId) { skId = skId || 'sk_summon'; return ((player.skills || []).includes(skId) || (player.grantedSkills || []).includes(skId)); }   
function summonRenderList() {   
    if (typeof player === 'undefined' || !player || !player.cls) return [];
    const now = Date.now();
    return summonV2List().concat(necroSkeletonList(), mercSummonList()).filter(s => !s._downed || (now - (s._diedAt || 0)) < 2000);
}
function summonV2ActiveForm(owner) {   
    owner = owner || player;
    let form = null;
    if (hasSummonCtrlRing(owner) && owner.summonChoice && _sumQualified(owner.summonChoice, owner) && _sumCountFor(owner.summonChoice, owner) > 0) form = owner.summonChoice;   
    if (!form) form = _sumDefaultForm(owner);
    return form;
}

function mercSummonV2Plan(owner) {
    owner = owner || player;
    const form = summonV2ActiveForm(owner);
    if (!form) return null;
    const cnt = _sumCountFor(form, owner);
    if (cnt <= 0) return null;
    const e = _sumTierOf(form);
    return { form: form, count: cnt, lv: (e && e.mob && e.mob.lv) || 1 };
}
function summonV2CastFor(skId, silent) {   
    if (typeof _petInWild === 'function' && !_petInWild()) { if (!silent) logSys('\u5b89\u5168\u5340\u5167\u7121\u6cd5\u53ec\u559a\uff08\u8acb\u5230\u72e9\u7375\u5340\u518d\u65bd\u653e\uff09\u3002'); return false; }
    let ents = [], castMsg = '';
    if (skId === 'sk_summon') {
        const form = summonV2ActiveForm();
        if (!form) { if (!silent) logSys('<span class="text-red-400">\u7b49\u7d1a\u4e0d\u8db3\uff1a\u53ec\u559a\u8853\u9700\u8981\u7b49\u7d1a 28 \u4ee5\u4e0a\u3002</span>'); return false; }
        const cnt = _sumCountFor(form);
        if (cnt <= 0) { if (!silent) logSys(`<span class="text-red-400">\u9b45\u529b\u4e0d\u8db3\uff1a\u7121\u6cd5\u53ec\u559a ${form}\uff08\u6578\u91cf=(\u9b45\u529b+6)/${(_sumTierOf(form).tier.div || 8)}\uff09\u3002</span>`); return false; }
        const e = _sumTierOf(form);
        for (let i = 0; i < cnt; i++) ents.push({ uid: uid(), skId: skId, form: form, lv: e.mob.lv, hp: e.mob.hp, mhp: e.mob.hp, _atkCd: 5 + i * 3 });
        castMsg = `\u4f60\u53ec\u559a\u4e86 <span class="text-purple-300">${form}</span> ×${cnt}\u3002`;
    } else if (skId === 'sk_zombie') {   
        const t = _zmbTierForPlayer();
        if (!t) { if (!silent) logSys('<span class="text-red-400">\u7b49\u7d1a\u4e0d\u8db3\uff0c\u7121\u6cd5\u65bd\u5c55\u9020\u5c4d\u8853\u3002</span>'); return false; }
        ents.push({ uid: uid(), skId: skId, form: '\u4eba\u5f62\u6bad\u5c4d', lv: t.lv, hp: t.hp, mhp: t.hp, _atkCd: 5 });
        castMsg = `\u4f60\u65bd\u653e\u9020\u5c4d\u8853\uff0c\u559a\u8d77\u4e86 <span class="text-purple-300">\u4eba\u5f62\u6bad\u5c4d</span>\uff08Lv.${t.lv}·HP ${t.hp}\uff09\u3002`;
    } else if (skId === 'sk_elf_summon' || skId === 'sk_elf_summon2') {   
        const ele = player.elfEle;
        if (!ele || !SPIRIT_ELE_ZH[ele]) { if (!silent) logSys('<span class="text-red-400">\u5c1a\u672a\u9078\u64c7\u5c6c\u6027\uff0c\u7121\u6cd5\u53ec\u559a\u5c6c\u6027\u7cbe\u9748\u3002</span>'); return false; }
        const king = _spiritIsKing(skId);
        const spec = _spiritSpec(skId, ele, king);
        const form = _spiritFormName(skId, ele);
        
        const gfx = (king ? '\u5f37\u529b' : '') + SPIRIT_ELE_ZH[ele] + '\u5c6c\u6027\u7cbe\u9748';
        ents.push({ uid: uid(), skId: skId, form: form, formGfx: gfx, ele: ele, lv: spec.lv, hp: spec.hp, mhp: spec.hp, _king: king, _atkCd: 5 });
        castMsg = king
            ? `\u7cbe\u9748\u4e4b\u529b\u5728\u4f60\u7684\u7cbe\u901a\u4e0b\u6607\u83ef\u2014\u2014\u4f60\u53ec\u559a\u4e86 <span class="text-purple-300 font-bold">${form}</span>\uff01`
            : `\u4f60\u53ec\u559a\u4e86 <span class="text-purple-300">${form}</span>\u3002`;
    } else return false;
    
    (player.skills || []).forEach(s => { const d = DB.skills[s]; if (d && d.summon) player.buffs[s] = 0; });
    if (player.summon && player.summon.skId !== 'sk_charm') player.summon = null;
    player.buffs[skId] = (DB.skills[skId].dur || 3600);
    player.summonsV2 = ents;
    player._summonV2Sk = skId;
    player._summonV2On = true;   
    logCombat(castMsg, 'magic', 'summon');
    renderSummonPanel(true);
    return true;
}
function summonV2Cast(silent) { return summonV2CastFor('sk_summon', silent); }   
function summonV2DismissAll(quiet) {
    if (player.summonsV2 && player.summonsV2.length && !quiet) logCombat('\u53ec\u559a\u7269\u89e3\u6563\u4e86\u3002', 'magic', 'summon');
    player.summonsV2 = [];
    player._summonV2On = false;
    player.buffs[summonV2ActiveSk()] = 0;
    renderSummonPanel(true);
}
function summonV2Recast() {   
    const skId = summonV2ActiveSk();
    if (!summonV2Knows(skId)) return;
    if (typeof castSkill === 'function') castSkill(skId);
}


function summonV2Tick() {
    if (typeof player === 'undefined' || !player || !player.cls) return;
    necroSkeletonTick();
    const skId = summonV2ActiveSk();
    let list = player.summonsV2 || [];
    
    if (necroBookPassiveEnabled(player) && list.some(s => s && s.skId === 'sk_zombie')) {
        player.summonsV2 = [];
        player._summonV2On = false;
        player.buffs.sk_zombie = 0;
        list = player.summonsV2;
        renderSummonPanel(true);
    }
    
    if (player.dead) { if (list.length) { player.summonsV2 = []; renderSummonPanel(true); } return; }
    
    if ((player.buffs[skId] || 0) <= 0 && list.some(s => !s._classSpirit)) {
        logCombat(`<span class="text-purple-300">${SUMMON_V2_TITLES[skId] || '\u53ec\u559a\u7269'}</span> \u7684\u5951\u7d04\u5230\u671f\u6d88\u5931\u4e86\u3002`, 'magic', 'summon');
        player.summonsV2 = list.filter(s => s._classSpirit && s._classExpires > state.ticks / 10);
        renderSummonPanel(true);
    }
    const alive = (player.summonsV2 || []).filter(s => !s._downed);
    
    if (player._summonV2On && !alive.length && summonV2Knows(skId) && !(skId === 'sk_zombie' && necroBookPassiveEnabled(player))
        && (typeof _petInWild !== 'function' || _petInWild())
        && state.ticks >= (player._summonV2RecastCd || 0)) {
        player._summonV2RecastCd = state.ticks + 20;
        if (typeof castSkill === 'function') castSkill(skId);
        return;
    }
    if (!alive.length) return;
    if (typeof _petInWild === 'function' && !_petInWild()) return;   
    for (const s of alive) {
        s._atkCd = Math.max(0, (s._atkCd ?? 5) - 1);
        if (s._atkCd > 0) continue;
        const t = (typeof _petPickTarget === 'function') ? _petPickTarget(s) : getTarget();
        if (!t) continue;
        const d = _sumDeriveAny(s);
        s._atkCd = d.aspd;
        
        if (typeof threatWrap === 'function') threatWrap(s, () => { if (s.skId === 'sk_elf_summon' || s.skId === 'sk_elf_summon2') spiritAttackOnce(s, t); else summonV2AttackOnce(s, d, t); });
        else if (s.skId === 'sk_elf_summon' || s.skId === 'sk_elf_summon2') spiritAttackOnce(s, t);   
        else summonV2AttackOnce(s, d, t);   
    }
    
    const now = Date.now();
    const before = (player.summonsV2 || []).length;
    player.summonsV2 = (player.summonsV2 || []).filter(s => !s._downed || (now - (s._diedAt || 0)) < 2200);
    if ((player.summonsV2 || []).length !== before) renderSummonPanel(true);
}

function summonMissingLich(owner) {
    if (owner.buffs?.sk_illu_lich > 0) return 0;
    return teamIlluAura(owner, true)?.md || 0;
}
function summonV2AttackOnce(s, d, t, owner) {
    if(window.GiranCombat && !GiranCombat.permits(s,t,'basic'))return;
    owner = owner || player;   
    const _ownerDmgMult = (owner !== player && typeof royalAllyMult === 'function') ? royalAllyMult() : 1;   
    const _sgb = (typeof summonGearBonus === 'function') ? summonGearBonus(owner) : { dmg: 0, hit: 0 };   
    const _ia = (typeof teamIlluAura === 'function') ? teamIlluAura(s, true) : null;   
    const panelMd = (owner.d?.magicDmg || 0) + _sumOwnerMdBonus(owner);
    const _baseMd = Math.min(12, Math.max(0, panelMd));
    const _teamMd = Math.min(12, Math.max(0, panelMd + summonMissingLich(owner)));
    const _magicAuraRatio = (1 + _teamMd / 80) / (1 + _baseMd / 80);   
    const _attackMult = d.dmgMult * _magicAuraRatio;
    const hv = Math.min(window.__afkHitHv || 20, stretchHitValue(d.hit + _sgb.hit + (_ia ? _ia.eh : 0) + (window.LineageClassCombat?.value(s,'hit',t,{kind:'melee'})||0) - t.lv + mobEffAC(t)));  
    const r = roll(1, 20);
    _petAnimAct(s, 'attack', t.uid);   
    if (!((r === 20) || (r !== 1 && hv >= r))) { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`<span class="text-purple-300">${s.form}</span> \u7684\u653b\u64ca\u672a\u547d\u4e2d\u3002`, 'miss'); return; }
    let dmg = ((r === 20 ? d.dice : roll(1, d.dice)) + d.flat + _sgb.dmg) * _attackMult + (_ia ? _ia.ed : 0) + (_ia ? (_ia.mel || 0) : 0);   
    dmg = Math.max(1, Math.floor(dmg) - (t.dr || 0));
    dmg += traumaPhysicalBonus(t);
    dmg = Math.max(1, Math.floor(dmg * _ownerDmgMult));
    markBossPhysicalHit(t);
    if (window.AFK_RELIC_RUNTIME) dmg=window.AFK_RELIC_RUNTIME.companionDamage(owner||player,s,t,dmg,{kind:'summon',heavy:r===20}); t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(owner||player,t,dmg,{nativeRefund:'terror',kind:'melee'}):dmg));       if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, dmg, 'melee'); t.justHit = 'normal'; mobWake(t);   
    logCombat(`<span class="text-purple-300">${s.form}</span> \u653b\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span>\uff0c\u9020\u6210 ${dmg}${r === 20 ? '\uff08\u91cd\u64ca\uff09' : ''} \u9ede\u50b7\u5bb3\u3002`, 'player');
    
    const e = _sumTierOf(s.form);
    if (e && e.mob.proc && t.curHp > 0) {
        const skillPower = _sumSkillPower(s, owner);
        for (const pr of e.mob.proc) {
            if (Math.random() >= pr.p) continue;
            _petAnimAct(s, 'skill');
            if (pr.kind === 'poison' && !(window.__afkDebuffAllOff || typeof abnormalMagicHit !== 'function' || abnormalMagicHit(t))) {   } else if (pr.kind === 'poison') {   
                t.st = t.st || newMobStatus();
                t.st.poison = 150; t.st.poisonDmg = Math.max(1, Math.floor(skillPower / 2 * _ownerDmgMult)); t.st.poisonStacks = 1; t.st.poisonUnit = t.st.poisonDmg; t.st.poisonTick = 30; t.st.poisonSrc = 'summon';   
                logCombat(`<span class="text-purple-300">${s.form}</span> \u767c\u52d5 <span class="text-green-300 font-bold">${pr.name}</span>\uff0c<span class="${getMobColor(t.lv)}">${t.n}</span> \u4e2d\u6bd2\u4e86\uff01`, 'magic');
            } else if (pr.kind === 'poisonAll') {   
                const all = mapState.mobs.filter(m => m && m.curHp > 0);
                all.filter(m => (window.__afkDebuffAllOff || typeof abnormalMagicHit !== 'function' || abnormalMagicHit(m))).forEach(m => {   m.st = m.st || newMobStatus(); m.st.poison = 150; m.st.poisonDmg = Math.max(1, Math.floor(skillPower / 2 * _ownerDmgMult)); m.st.poisonStacks = 1; m.st.poisonUnit = m.st.poisonDmg; m.st.poisonTick = 30; m.st.poisonSrc = 'summon'; });   
                if (all.length) logCombat(`<span class="text-purple-300">${s.form}</span> \u767c\u52d5 <span class="text-green-300 font-bold">${pr.name}</span>\uff0c\u6575\u65b9\u5168\u9ad4\u4e2d\u6bd2\uff01`, 'magic');
            } else {   
                const targets = (pr.kind === 'magicAll') ? mapState.mobs.filter(m => m && m.curHp > 0) : [t];
                const texts = [];
                targets.forEach(m => {
                    let pd = summonElementDamage([2, Math.max(2, Math.ceil(s.lv * 0.6))], pr.ele || 'none', m, skillPower, _attackMult * (pr.heavy || 1), 0);
                    pd = Math.max(1, Math.floor(pd * _ownerDmgMult));
                    if (window.AFK_RELIC_RUNTIME) pd=window.AFK_RELIC_RUNTIME.companionDamage(owner||player,s,m,pd,{kind:'summon',skillId:pr.name,element:pr.ele||'none',main:false}); m.curHp -= (pd=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(owner||player,m,pd,{nativeRefund:'terror',kind:'magic'}):pd));   if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(m, pd, 'magic'); m.justHit = (pr.ele && pr.ele !== 'none') ? pr.ele : 'magic'; mobWake(m);   
                    texts.push(`<span class="${getMobColor(m.lv)}">${m.n}</span> ${pd}`);
                    if (pr.slow && Math.random() * 100 < Math.max(0, (100 - (m.mr || 0)) / 2)) { m.st = m.st || newMobStatus(); m.st.slow = Math.max(m.st.slow || 0, 80); }
                    if (pr.stun && Math.random() * 100 < Math.max(0, (100 - (m.mr || 0)) / 2)) { m.st = m.st || newMobStatus(); m.st.stun = Math.max(m.st.stun || 0, 30); }
                });
                if (texts.length) logCombat(`<span class="text-purple-300">${s.form}</span> \u767c\u52d5 <span class="text-pink-300 font-bold">${pr.name}</span> \u2192 ${texts.join('\u3001')}`, 'magic');
                targets.forEach(m => { if (m.curHp <= 0) { const i = mapState.mobs.findIndex(x => x && x.uid === m.uid); if (i !== -1) killMob(i); } });
            }
        }
    }
    if (t.curHp <= 0) { const i = mapState.mobs.findIndex(x => x && x.uid === t.uid); if (i !== -1) killMob(i); }
    else { try { renderMobs(); } catch (e2) {} }
}


function spiritAttackOnce(s, t, owner) {
    if (window.GiranCombat && !GiranCombat.permits(s,t,'basic')) return;
    owner = owner || player;   
    const spec = _spiritSpec(s.skId, s.ele, !!s._king);   
    const cha = (owner.d && owner.d.cha) || 0;
    const _sgb = (typeof summonGearBonus === 'function') ? summonGearBonus(owner) : { dmg: 0, hit: 0 };
    const _ia = (typeof teamIlluAura === 'function') ? teamIlluAura(s, true) : null;   
    const smLike = { skId: s.skId, hitLvOff: spec.hitLvOff || 0, dmgMult: spec.dmgMult || 1 };
    _petAnimAct(s, 'attack', t.uid);   
    const hv = summonHitValue(smLike, owner, t, _sgb.hit + (_ia ? _ia.eh : 0) + (window.LineageClassCombat?.value(s,'hit',t,{kind:'magic'})||0));
    const r = roll(1, 20);
    if (!((r === 20) || (r !== 1 && hv >= r))) { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`<span class="text-purple-300">${s.form}</span> \u7684\u653b\u64ca\u672a\u547d\u4e2d\u3002`, 'miss'); return; }
    const flat = Math.floor(cha * (owner.lv || 1) / (spec.scale || 20));
    const mrPen = (spec.mrPenBase || 0) + Math.floor(cha / 10);
    const mult = summonDamageMult(smLike, owner, true, summonMissingLich(owner));
    let dmg = summonElementDamage(  spec.dice || [1, 40], s.ele, t, flat + _sgb.dmg + ((_ia && _ia.royalEd) || 0) + ((_ia && _ia.mel) || 0), mult, mrPen);   
    t.justHit = (s.ele && s.ele !== 'none') ? s.ele : 'magic';
    if (window.AFK_RELIC_RUNTIME) dmg=window.AFK_RELIC_RUNTIME.companionDamage(owner||player,s,t,dmg,{kind:'summon',damageType:'magic',heavy:r===20,element:s.ele||'none'}); t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(owner||player,t,dmg,{nativeRefund:'terror',kind:'melee'}):dmg));       if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, dmg, 'melee'); mobWake(t);   
    logCombat(`<span class="text-purple-300">${s.form}</span> \u653b\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3\u3002`, 'player');
    
    if (spec.aoe && Math.random() < spec.aoe.p) {
        const spellN = (spec.aoe.names && spec.aoe.names[s.ele]) || '\u5143\u7d20\u98a8\u66b4';
        const targets = mapState.mobs.filter(m => m && m.curHp > 0);
        const texts = [];
        targets.forEach(m => {
            let pd = summonElementDamage(  [2, spec.dice[1]], s.ele, m, Math.floor(flat / 2), mult, mrPen);
            if (window.AFK_RELIC_RUNTIME) pd=window.AFK_RELIC_RUNTIME.companionDamage(owner||player,s,m,pd,{kind:'summon',skillId:spellN,element:s.ele||'none',main:false}); m.curHp -= (pd=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(owner||player,m,pd,{nativeRefund:'terror',kind:'magic'}):pd));   if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(m, pd, 'magic'); m.justHit = s.ele; mobWake(m);   
            texts.push(`<span class="${getMobColor(m.lv)}">${m.n}</span> ${pd}`);
        });
        if (texts.length) logCombat(`<span class="text-purple-300 font-bold">${s.form}</span> \u91cb\u653e <span class="text-cyan-300 font-bold">${spellN}</span> \u2192 ${texts.join('\u3001')}`, 'magic');
        _petAnimAct(s, 'skill');
        targets.forEach(m => { if (m.curHp <= 0) { const i = mapState.mobs.findIndex(x => x && x.uid === m.uid); if (i !== -1) killMob(i); } });
    }
    if (t.curHp <= 0) { const i = mapState.mobs.findIndex(x => x && x.uid === t.uid); if (i !== -1) killMob(i); }
    else { try { renderMobs(); } catch (e2) {} }
}

function enemyAttackSummon(mob, s) {
    if(window.GiranCombat && !GiranCombat.permits(mob,s,'basic'))return;
    if (!mob || mob.curHp <= 0 || !s || s._downed || (s.hp || 0) <= 0) return;
    if (typeof _mobAnimTrigger === 'function') _mobAnimTrigger(mob, 'attack');
    const d = _sumDeriveAny(s);
    const st = mob.st || newMobStatus();
    if (st.terror > 0 && Math.random() < 0.90) return;
    const mobHitBonus = (mob.hit || 0) - (st.blindVal || 0) - (st.weaken > 0 ? 2 : 0) - (st.disease > 0 ? 4 : 0) + tamerAuraHit(mob);
    const hv = stretchHitValue(mob.lv + mobHitBonus - s.lv + (d.ac - (typeof teamAcBonus === 'function' ? teamAcBonus(s, true) : 0)));   
    const r = roll(1, 20);
    let hit = false, heavy = false;
    if (r === 20) { hit = true; heavy = true; } else if (r !== 1 && hv >= r) hit = true;
    if (!hit) { logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u5c0d <span class="text-purple-300">${s.form}</span> \u7684\u653b\u64ca\u672a\u547d\u4e2d\u3002`, 'miss', 'enemy'); return; }
    const dc = (mob.dmg && mob.dmg[0]) || 1, ds = (mob.dmg && mob.dmg[1]) || 1;
    let dmg = (heavy ? dc * ds : roll(dc, ds)) + ((mob.db || 0) - (st.weaken > 0 ? 4 : 0) - (st.broken > 0 ? 2 : 0));
    if (mob._sherine) dmg = Math.floor(dmg * (mob._sherineMad ? 3 : 2));
    if (mob._grace) dmg = Math.floor(dmg * 1.5);
    if (window.__afkPetTankRaw) dmg = dmg * window.__afkPetTankRaw(s, dmg, mob, 'phys', null);    
    dmg = Math.max(1, Math.floor(dmg * riftDamageMult()) - d.dr);
    dmg = Math.max(1, Math.floor(dmg * (typeof teamDmgReduceMult === 'function' ? teamDmgReduceMult(true) : 1)));   
    if (typeof ironGuardTauntWeakensAttack === 'function' && ironGuardTauntWeakensAttack(mob)) dmg = Math.floor(dmg * 0.9);   
    if (window.AFK_RELIC_COMPANIONS) dmg=window.AFK_RELIC_COMPANIONS.incoming(s,dmg,mob,{kind:'melee',heavy:heavy}); s.hp -= dmg; if (window.AFK_RELIC_COMPANIONS) window.AFK_RELIC_COMPANIONS.afterIncoming(s,dmg,mob);  
    _petAnimAct(s, 'hurt');
    logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u653b\u64ca <span class="text-purple-300">${s.form}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3\u3002`, 'enemy-attack', 'enemy');
    if (s.hp <= 0) {
        s.hp = 0; s._downed = true; s._diedAt = Date.now();
        _petAnimAct(s, 'death');   
        logCombat(`<span class="text-purple-300">${s.form}</span> \u5012\u4e0b\u6d88\u6563\u4e86\u3002`, 'magic', 'summon');
    }
    renderSummonPanel();
}

function applyMobMagicToSummon(mob, sk, s) {
    if (!mob || mob.curHp <= 0 || !sk || !sk.dmg || !s || s._downed || (s.hp || 0) <= 0) return;
    const d = _sumDeriveAny(s) || {};
    const mr = d.mr || 0, dr = d.dr || 0;
    const shMul = (mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1);
    let baseM = roll(sk.dmg[0], sk.dmg[1]);
    let extra = (sk.db || 0) + (sk.dbLv ? (mob.lv || 0) * (sk.dbLvMult || 1) : 0);
    if (window.__afkPetTankRaw) { let __ptm = window.__afkPetTankRaw(s, baseM + extra, mob, sk.fixedDmg ? 'fixed' : 'magic', sk); baseM *= __ptm; extra *= __ptm; }    
    let dmg = sk.fixedDmg ? (baseM + extra) : (Math.floor((baseM + extra) * (window.mrMultTaken || mrMult)(mr)) - dr);
    dmg = Math.max(1, Math.floor(Math.max(1, dmg * shMul) * (typeof teamDmgReduceMult === 'function' ? teamDmgReduceMult(true) : 1)));
    dmg = Math.max(1, Math.floor(dmg * riftDamageMult()));
    if (window.AFK_RELIC_COMPANIONS) dmg=window.AFK_RELIC_COMPANIONS.incoming(s,dmg,mob,{kind:'magic',element:sk.ele||'none',skill:sk}); s.hp -= dmg; if (window.AFK_RELIC_COMPANIONS) window.AFK_RELIC_COMPANIONS.afterIncoming(s,dmg,mob);  
    _petAnimAct(s, 'hurt');
    logCombat(`<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u65bd\u653e${sk.skn || '\u9b54\u6cd5'}\uff0c\u5c0d <span class="text-purple-300">${s.form}</span> \u9020\u6210 ${dmg} \u9ede\u9b54\u6cd5\u50b7\u5bb3\u3002`, 'enemy');
    if (sk.vamp || sk.vampFull) { let heal = sk.vampFull ? dmg : roll(sk.vamp[0], sk.vamp[1]); mob.curHp = Math.min(mob.hp, mob.curHp + heal); }
    if (s.hp <= 0) { s.hp = 0; s._downed = true; s._diedAt = Date.now(); _petAnimAct(s, 'death'); logCombat(`<span class="text-purple-300">${s.form}</span> \u5012\u4e0b\u6d88\u6563\u4e86\u3002`, 'magic', 'summon'); }
    renderSummonPanel();
}


let _sumPanelSig = '';
function summonTeamSignature() {
    try {
        const list = summonV2List().filter(s => s && !s._downed && (s.hp || 0) > 0);
        const necro = necroSkeletonList().filter(s => s && !s._downed && (s.hp || 0) > 0);
        const skId = summonV2ActiveSk();
        const remain = Math.max(0, Math.ceil((player && player.buffs && player.buffs[skId]) || 0));
        
        
        return list.map(s => [s.uid, s.form, s.lv || 1].join(':')).join('|')
            + '#' + skId + '#' + (player && player._summonV2On ? 1 : 0) + '#' + (remain > 0 ? 1 : 0)
            + '#N:' + necro.map(s => [s.uid, s._necroOwnerKey, s.lv || 1].join(':')).join('|')
            + '#M:' + ((typeof mercSummonList === 'function') ? mercSummonList().map(s => [s.uid, s.form].join(':')).join('|') : '');   
    } catch (e) { return ''; }
}

function renderSummonTeamHTML() {
    try {
        const regular = summonV2List().filter(s => s && !s._downed && (s.hp || 0) > 0);
        const necro = necroSkeletonList().filter(s => s && !s._downed && (s.hp || 0) > 0);
        const list = regular.concat(necro);
        const skId = summonV2ActiveSk();
        const show = list.length > 0 || !!(player && player._summonV2On && skId && summonV2Knows(skId));
        if (!show) return '';
        const remain = Math.max(0, Math.ceil((player && player.buffs && player.buffs[skId]) || 0));
        const time = Math.floor(remain / 60) + ':' + String(remain % 60).padStart(2, '0');
        const rows = list.map(s => {
            const hpPct = Math.max(0, Math.min(100, Math.floor((s.hp || 0) / Math.max(1, s.mhp || 1) * 100)));
            let owner = s._necroSkeleton ? _necroOwnerByKey(s._necroOwnerKey) : null;
            let label = s._necroSkeleton && owner && owner !== player ? `${owner._allyName}·${s.form}` : s.form;
            return `<div class="bg-slate-800/80 border border-purple-800 rounded px-2 py-1 text-xs flex items-center gap-2">
                <span class="text-purple-300 font-bold shrink-0 overflow-hidden text-ellipsis whitespace-nowrap" style="width:7rem;" title="${label} Lv.${s.lv || 1}">${label}</span>
                <div class="bar-bg flex-1 !h-3">
                    <div class="bar-fill bg-red-600" data-live-hp="${s.uid}" style="width:${hpPct}%;"></div>
                    <div class="bar-text text-white" data-live-hptxt="${s.uid}" style="font-size:12px;line-height:12px;">${s.hp || 0}/${s.mhp || 0}</div>
                </div>
            </div>`;
        }).join('');
        let title = regular.length ? (SUMMON_V2_TITLES[skId] || '\u53ec\u559a\u7269') : '\u9ab7\u9acf\u96a8\u5f9e';
        return `<div class="flex items-center justify-between gap-2 pt-1 border-t border-purple-900/70">
                <span class="text-purple-300 font-bold text-xs">${title}${list.length ? `\uff08${list.length}\uff09` : ''}</span>
                <span class="text-slate-400 text-xs" data-live-sumtime="1">${remain > 0 ? time : ''}</span>
            </div>
            ${rows || '<div class="bg-slate-800/80 border border-purple-900 rounded px-2 py-1 text-xs text-slate-400">\u7b49\u5f85\u91cd\u65b0\u53ec\u559a</div>'}
            ${regular.length ? '<button onclick="summonV2Recast()" class="btn w-full text-xs font-bold" style="padding:3px 0;background:linear-gradient(135deg,#4c1d95,#6d28d9);border:1px solid #7c3aed;color:#ddd6fe;border-radius:4px;">\u91cd\u65b0\u65bd\u653e</button>' : ''}`;
    } catch (e) { return ''; }
}


function renderMercSummonTeamHTML() {
    try {
        if (typeof player === 'undefined' || !player || !player.allies || !player.allies.length) return '';
        const rows = [];
        for (const a of GiranPartyView.combatAllies()) {
            const s = a && !a._downed && a.summon;
            if (!s || !(s.mhp > 0) || s._downed || !(s.hp > 0)) continue;
            const hpPct = Math.max(0, Math.min(100, Math.floor((s.hp || 0) / Math.max(1, s.mhp || 1) * 100)));
            rows.push(`<div class="bg-slate-800/80 border border-purple-800 rounded px-2 py-1 text-xs flex items-center gap-2">
                <span class="shrink-0 overflow-hidden text-ellipsis whitespace-nowrap" style="width:8rem;" title="${(a._allyName || '\u5354\u529b')} \u7684\u53ec\u559a\u7269"><span class="text-emerald-300">${a._allyName || '\u5354\u529b'}</span><span class="text-slate-500">·</span><span class="text-purple-300 font-bold">${s.form || s.n || '\u53ec\u559a\u7269'}</span></span>
                <div class="bar-bg flex-1 !h-3">
                    <div class="bar-fill bg-red-600" data-live-hp="${s.uid}" style="width:${hpPct}%;"></div>
                    <div class="bar-text text-white" data-live-hptxt="${s.uid}" style="font-size:12px;line-height:12px;">${s.hp || 0}/${s.mhp || 0}</div>
                </div>
            </div>`);
        }
        if (!rows.length) return '';
        return `<div class="flex items-center justify-between gap-2 pt-1 border-t border-purple-900/70">
                <span class="text-purple-300 font-bold text-xs">\u50ad\u5175\u53ec\u559a\u7269\uff08${rows.length}\uff09</span>
            </div>` + rows.join('');
    } catch (e) { return ''; }
}

function renderSummonPanel(force) {
    try {
        
        
        const sig = summonTeamSignature();
        if (!force && sig === _sumPanelSig) return;
        _sumPanelSig = sig;
        if (force && typeof _squadSigTeam !== 'undefined') _squadSigTeam = '';   
        if (typeof renderSquadPanel === 'function') renderSquadPanel();
    } catch (e) {}
}
setInterval(() => { try { renderSummonPanel(); } catch (e) {} }, 500);


function openSummonSelect() {
    if (!hasSummonCtrlRing(player)) { logSys('<span class="text-red-400">\u9700\u8981\u88dd\u5099\u300c\u53ec\u559a\u63a7\u5236\u6212\u6307\u300d\u624d\u80fd\u6311\u9078\u53ec\u559a\u7269\u3002</span>'); return; }
    let ov = document.getElementById('summon-select-overlay');
    if (ov) { ov.remove(); return; }
    ov = document.createElement('div');
    ov.id = 'summon-select-overlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:95;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;';
    ov.addEventListener('click', ev => { if (ev.target === ov) ov.remove(); });
    const cur = player.summonChoice || '';
    const rows = SUMMON_TIERS.map(t => {
        const mobs = t.mobs.map(m => {
            const ok = _sumQualified(m.n);
            const cnt = ok ? _sumCountFor(m.n) : 0;
            const usable = ok && cnt > 0;   
            const d = ok ? _sumDerive({ n: m.n }) : null;
            const sel = cur === m.n;
            return `<button ${usable ? `onclick="chooseSummon('${m.n}')"` : 'disabled'} class="btn" style="display:flex;justify-content:space-between;gap:8px;width:100%;text-align:left;padding:4px 8px;margin:2px 0;border-radius:4px;border:1px solid ${sel ? '#a78bfa' : '#334155'};background:${sel ? 'linear-gradient(135deg,#4c1d95,#5b21b6)' : '#0f172a'};${usable ? '' : 'opacity:0.45;cursor:not-allowed;'}">
                <span><b class="${sel ? 'text-purple-200' : 'text-slate-200'}">${m.n}</b> <span class="text-slate-400" style="font-size:11px;">Lv.${m.lv}·HP${m.hp}</span></span>
                <span class="text-slate-400" style="font-size:11px;white-space:nowrap;">${usable ? `×${cnt}·\u653b1D${d.dice}+${d.flat}·${(m.aspd / 10).toFixed(1)}s` : (ok ? `\u9b45\u529b\u4e0d\u8db3\uff08\u6578\u91cf 0·\u9700(\u9b45\u529b+6)/${t.div}\u22651\uff09` : (t.reqCha && (player.d.cha || 0) < t.reqCha ? `\u9700\u9b45\u529b${t.reqCha}` : '\u672a\u89e3\u9396'))}</span>
            </button>`;
        }).join('');
        return `<div style="margin-bottom:6px;"><div class="text-amber-300 font-bold" style="font-size:12px;">${t.reqLv} \u7d1a\u4ee5\u4e0a${t.reqCha ? '·\u9b45\u529b ' + t.reqCha : ''}<span class="text-slate-500">\uff08\u6578\u91cf ${t.fixedCount ? '\u56fa\u5b9a 1 \u96bb' : `(\u9b45\u529b+6)/${t.div}·\u6700\u591a ${t.cap}${t.ringCap > t.cap ? '\uff08\u6212\u6307 ' + t.ringCap + '\uff09' : ''} \u96bb`}\uff09</span></div>${mobs}</div>`;
    }).join('');
    ov.innerHTML = `<div style="width:460px;max-height:82vh;overflow-y:auto;background:#0b1220;border:1px solid #6d28d9;border-radius:8px;padding:12px;font-size:13px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span class="text-purple-300 font-bold" style="font-size:15px;">\ud83e\uddd9 \u53ec\u559a\u8853\uff1a\u9078\u64c7\u53ec\u559a\u7269</span>
            <button onclick="document.getElementById('summon-select-overlay').remove()" class="btn" style="padding:2px 10px;border:1px solid #475569;border-radius:4px;">\u2715</button>
        </div>
        <div class="text-slate-400" style="font-size:11px;margin-bottom:8px;">\u9078\u5b9a\u5f8c\uff0c\u624b\u52d5\u8207\u81ea\u52d5\u65bd\u653e\u7684\u53ec\u559a\u8853\u90fd\u6703\u53ec\u559a\u8a72\u602a\u7269\uff1b\u53d6\u6d88\u9078\u64c7\u5247\u53ec\u559a\u5df2\u89e3\u9396\u6700\u9ad8\u968e\u7684\u9810\u8a2d\u602a\uff08\u7121\u6212\u6307\u4ea6\u540c·\u4e0a\u9650 \u9b54\u718a\uff09\u3002\u76ee\u524d\uff1a<b class="text-purple-200">${cur || '\uff08\u9810\u8a2d\uff09'}</b>\u3000<button onclick="chooseSummon('')" class="text-cyan-300 underline">\u6539\u56de\u9810\u8a2d</button></div>
        ${rows}
    </div>`;
    document.body.appendChild(ov);
}
function chooseSummon(name) {
    player.summonChoice = name || null;
    logSys(name ? `\u53ec\u559a\u8853\u76ee\u6a19\u5df2\u8a2d\u5b9a\u70ba <span class="text-purple-300 font-bold">${name}</span>\u3002` : '\u53ec\u559a\u8853\u5df2\u6539\u56de\u9810\u8a2d\uff08\u5df2\u89e3\u9396\u6700\u9ad8\u968e\uff09\u3002');
    const ov = document.getElementById('summon-select-overlay'); if (ov) ov.remove();
    try { saveGame(); } catch (e) {}
    
    
    if (player._summonV2On && summonV2ActiveSk() === 'sk_summon' && summonV2List().some(s => !s._downed && s.form !== (name || summonV2ActiveForm())) && typeof castSkill === 'function') castSkill('sk_summon');
}
