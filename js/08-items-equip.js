

const RELIC_EGG_PETS = {
    cursedegg:   { pet: '詛咒蜥蜴', aura: '詛咒' },
    doomegg:     { pet: '厄運蜥蜴', aura: '厄運' },
    doomsdayegg: { pet: '破滅蜥蜴', aura: '破滅' },
    calamityegg: { pet: '災厄蜥蜴', aura: '災厄' }
};


let _catchupGainItemIndex = null;
let _catchupAutoSortPending = false;
function resetCatchupGainItemIndex() { _catchupGainItemIndex = null; }
function deferCatchupAutoSort() { _catchupAutoSortPending = true; }
function flushCatchupAutoSort() {
    if (!_catchupAutoSortPending) return;
    _catchupAutoSortPending = false;
    try { if (typeof autoSortInventory === 'function') autoSortInventory(); } catch (e) {}
}
function discardCatchupAutoSort() { _catchupAutoSortPending = false; }
function _catchupGainItemIndexActive() {
    return !_lockMergeOff && typeof state !== 'undefined' && state.running && state.ff &&
        !(typeof _ffAcc !== 'undefined' && _ffAcc?.fg);
}
function _buildCatchupGainItemIndex() {
    let inv = player && Array.isArray(player.inv) ? player.inv : [];
    let bySig = new Map();
    for (let index = 0; index < inv.length; index++) {
        let item = inv[index];
        if (!item || item.gw) continue;
        let sig = itemSig(item);
        if (!bySig.has(sig)) bySig.set(sig, { item: item, index: index });
    }
    _catchupGainItemIndex = {
        inv: inv,
        length: inv.length,
        first: inv.length ? inv[0] : null,
        last: inv.length ? inv[inv.length - 1] : null,
        bySig: bySig
    };
    return _catchupGainItemIndex;
}
const _sameItemSigCore = sameItemSig;    
function _findLiveGainItemStack(probe) {
    const inv = player.inv;
    if (sameItemSig !== _sameItemSigCore) {
        return inv.find(item => item && !item.gw && (!_lockMergeOff || !item.lock) && sameItemSig(item, probe));
    }
    
    
    const id = String(probe.id);
    let signature;
    for (const item of inv) {
        if (!item || item.gw || (_lockMergeOff && item.lock) || String(item.id) !== id) continue;
        if (signature === undefined) signature = itemSig(probe);
        if (itemSig(item) === signature) return item;
    }
    return null;
}
function _findCatchupGainItemStack(probe) {
    let inv = player.inv;
    let cache = _catchupGainItemIndex;
    let first = inv.length ? inv[0] : null;
    let last = inv.length ? inv[inv.length - 1] : null;
    let _built = false;    
    if (!cache || cache.inv !== inv || cache.length !== inv.length || cache.first !== first || cache.last !== last) {
        cache = _buildCatchupGainItemIndex(); _built = true;
    }

    let sig = itemSig(probe);
    let entry = cache.bySig.get(sig);
    if (entry && inv[entry.index] === entry.item && !entry.item.gw && sameItemSig(entry.item, probe)) return entry.item;
    if (entry) { cache = _buildCatchupGainItemIndex(); _built = true; }
    entry = cache.bySig.get(sig);
    if (entry && inv[entry.index] === entry.item && !entry.item.gw && sameItemSig(entry.item, probe)) return entry.item;
    if (_built && !entry && sameItemSig === _sameItemSigCore) return null;    
    let _fastSig = sameItemSig === _sameItemSigCore;

    
    for (let index = 0; index < inv.length; index++) {
        let item = inv[index];
        if (item && !item.gw && (_fastSig ? itemSig(item) === sig : sameItemSig(item, probe))) {    
            cache.bySig.set(sig, { item: item, index: index });
            return item;
        }
    }
    return null;
}
function _rememberCatchupGainItemStack(item) {
    let cache = _catchupGainItemIndex;
    let inv = player.inv;
    if (!cache || cache.inv !== inv || cache.length + 1 !== inv.length || inv[inv.length - 1] !== item) {
        resetCatchupGainItemIndex();
        return;
    }
    let index = inv.length - 1;
    let sig = itemSig(item);
    if (!cache.bySig.has(sig)) cache.bySig.set(sig, { item: item, index: index });
    cache.length = inv.length;
    cache.first = inv.length ? inv[0] : null;
    cache.last = item;
}
function gainItem(id, cnt=1, silent=false, forceNormal=false, affixOld=false, deferUi=false, fixedAffixes=null, blessRate=null) {   
    let _deferCatchupUi = !deferUi && typeof state !== 'undefined' && !!state.ff;
    
    if (!forceNormal && (id === 'scroll_weapon' || id === 'scroll_armor')) {
        let _r = lootRng('scrollvar');   
        if (_r < 0.01) id = id + '_b';        
        else if (_r < 0.02) id = id + '_c';   
    }

    let d = DB.items[id];
    
    
    if (!d) {
        id = id.replace('_b', '').replace('_c', '');
        d = DB.items[id];
    }

    
    if (typeof registerEquipObtained === 'function') registerEquipObtained(id);
    
    if (typeof registerMiscObtained === 'function') registerMiscObtained(id);
    
    if (typeof registerRelicObtained === 'function') registerRelicObtained(id);

    
    if (d && d.maxHold) {
        let _held = player.inv.reduce((s, i) => s + (i.id === id ? (i.cnt || 0) : 0), 0);
        if (_held >= d.maxHold) return null;
        if (_held + cnt > d.maxHold) cnt = d.maxHold - _held;
    }

    let bless = false;
    let anc = false;
    let attr = false;   
    
    if (!forceNormal && !_noAffixCtx && d && !isRelic(d) && ((d.type === 'wpn' && !d.isArrow) || d.type === 'arm' || d.type === 'acc')) {   
        
        
        let _af = (fixedAffixes && typeof fixedAffixes === 'object')
            ? { attr: !!fixedAffixes.attr, bless: fixedAffixes.bless === 'cursed' ? 'cursed' : !!fixedAffixes.bless, anc: !!fixedAffixes.anc }
            : rollAffixesNew(Number.isFinite(blessRate) ? blessRate : ((_lootMobInfo && _lootMobInfo.boss) ? 0.10 : 0.01));
        attr = _af.attr; bless = _af.bless; anc = _af.anc;
        if (_forceBless) bless = true;   
    }

    
    if (!forceNormal && !_noAffixCtx && typeof window.__afkRelicAffix === 'function') {
        let _ra = window.__afkRelicAffix(d, id);
        if (_ra) { bless = _ra.bless || false; anc = _ra.anc || false; attr = _ra.attr || false; }
    }

    
    
    
    let seteff = false;

    let _tEn = (typeof window.__afkTradRollEn === 'function') ? (window.__afkTradRollEn(d, forceNormal, _noAffixCtx) || 0) : 0;   
    let _probe = { id: id, en: _tEn, bless: bless, anc: anc, attr: attr, seteff: seteff };
    
    
    
    
    
    
    let _gw = null;
    if (id === 'relic_genie_wishes' && d && d.wishRing) {
        let _pool = ['hp60','mp30','md3','rd3','mdmg2','sp6','hpr10','mpr5','dr3','ac3','mr6','str1','dex1','int1','wis1','con1','cha1'];   
        _gw = [];
        for (let _k = 0; _k < 3; _k++) { let _ri = Math.floor(lootRng('geniewish') * _pool.length); _gw.push(_pool.splice(_ri, 1)[0]); }
    }
    let _fastGainIndex = !_gw && _catchupGainItemIndexActive();
    if (!_fastGainIndex && _catchupGainItemIndex && !(typeof catchupActive === 'function' && catchupActive())) resetCatchupGainItemIndex();
    let ex = _gw ? null : (_fastGainIndex
        ? _findCatchupGainItemStack(_probe)
        : _findLiveGainItemStack(_probe));   
    if(ex) ex.cnt += cnt;   
    else { let _push = { id: id, uid: uid(), cnt: cnt, en: _tEn, bless: bless, anc: anc, attr: attr, seteff: seteff, lock: false, junk: !!(player.junkPrefs && player.junkPrefs[itemSig(_probe)]) && !(d && d.noJunk) }; if (_gw) _push.gw = _gw; player.inv.push(_push); if (_fastGainIndex) _rememberCatchupGainItemStack(_push); }   

    
    let itemInfo = { id: id, cnt: cnt, en: _tEn, bless: bless, anc: anc, attr: attr, seteff: seteff };
    
    if (!silent && d) {
        
        
        
        let _rare = d.relic ? 'relic' : (d.legend ? 'legend' : '');
        let _nameHtml = _rare
            ? `<span class="sys-drop-rare sys-drop-${_rare}">✦ ${getItemFullName(itemInfo)}</span>`
            : `<span class="font-bold">${getItemFullName(itemInfo)}</span>`;
        
        if (_lootMobInfo) {
            let _mc = (typeof getMobColor === 'function') ? getMobColor(_lootMobInfo.lv) : '';
            logSys(`<span class="sys-item-gain"><span class="${_mc}">${_lootMobInfo.n}</span> 給你 ${_nameHtml} 。</span>`, _rare);
        } else {
            logSys(`<span class="sys-item-gain">獲得物品: ${_nameHtml}</span>`, _rare);
        }
    }
    if (!deferUi && !_deferCatchupUi) renderTabs();
    if(DB.items[id] && DB.items[id].grantSkills) { calcStats(); renderSkillSelects(); }   
    
    if(typeof auditTrackGain === 'function') auditTrackGain(itemInfo);   
    try { if (_vfxLootCtx && d && d.gachaWeight === 1 && typeof vfxRareDrop === 'function') vfxRareDrop(d.n); } catch(e){}   
    try {
        if (_deferCatchupUi) deferCatchupAutoSort();
        else if (!deferUi && typeof autoSortInventory === 'function') autoSortInventory();
    } catch (e) {}   
    return itemInfo; 
}




function gainSherineRemains(remId, group, silent) {
    let d = DB.items[remId];
    if (!d || !group) return null;
    let _probe = { id: remId, en: 0, bless: false, anc: false, attr: false, seteff: group };
    let ex = player.inv.find(i => sameItemSig(i, _probe));   
    if (ex) ex.cnt += 1;
    else player.inv.push({ id: remId, uid: uid(), cnt: 1, en: 0, bless: false, anc: false, attr: false, seteff: group, lock: false, junk: false });
    let itemInfo = { id: remId, cnt: 1, en: 0, bless: false, anc: false, attr: false, seteff: group };
    if (!silent) logSys(`<span class="c-sherine font-bold">✦ 獲得席琳遺骸：${getItemFullName(itemInfo)}！</span>`);
    renderTabs();
    if (typeof auditTrackGain === 'function') auditTrackGain(itemInfo);
    return itemInfo;
}





const ATTR_AFFIX = {
    fr1: { n: '火之',     ele: 'fire',  tier: 1, dmg: 1, mp: 1 },
    fr2: { n: '爆炎',     ele: 'fire',  tier: 2, dmg: 3, mp: 3 },
    fr3: { n: '火靈',     ele: 'fire',  tier: 3, dmg: 5, mp: 5 },
    fr4: { n: '赤炎',     ele: 'fire',  tier: 4, dmg: 7, mp: 7 },
    fr5: { n: '帕格里奧', ele: 'fire',  tier: 5, dmg: 9, mp: 9 },
    wa1: { n: '水之',     ele: 'water', tier: 1, dmg: 1, mp: 1 },
    wa2: { n: '海嘯',     ele: 'water', tier: 2, dmg: 3, mp: 3 },
    wa3: { n: '水靈',     ele: 'water', tier: 3, dmg: 5, mp: 5 },
    wa4: { n: '霜凍',     ele: 'water', tier: 4, dmg: 7, mp: 7 },
    wa5: { n: '伊娃',     ele: 'water', tier: 5, dmg: 9, mp: 9 },
    wi1: { n: '風之',     ele: 'wind',  tier: 1, dmg: 1, mp: 1 },
    wi2: { n: '暴風',     ele: 'wind',  tier: 2, dmg: 3, mp: 3 },
    wi3: { n: '風靈',     ele: 'wind',  tier: 3, dmg: 5, mp: 5 },
    wi4: { n: '蒼蘭',     ele: 'wind',  tier: 4, dmg: 7, mp: 7 },
    wi5: { n: '沙哈',     ele: 'wind',  tier: 5, dmg: 9, mp: 9 },
    ea1: { n: '地之',     ele: 'earth', tier: 1, dmg: 1, mp: 1 },
    ea2: { n: '崩裂',     ele: 'earth', tier: 2, dmg: 3, mp: 3 },
    ea3: { n: '地靈',     ele: 'earth', tier: 3, dmg: 5, mp: 5 },
    ea4: { n: '輝岩',     ele: 'earth', tier: 4, dmg: 7, mp: 7 },
    ea5: { n: '馬普勒',   ele: 'earth', tier: 5, dmg: 9, mp: 9 },
};
const ATTR_ELE_PREFIX = { fire: 'fr', water: 'wa', wind: 'wi', earth: 'ea' };   


const ATTR_MAGIC_SKILLS = {
    fire: [
        { skId: 'sk_meteor', rate: 1 }, { skId: 'sk_fire_storm', rate: 2 },
        { skId: 'sk_blaze', rate: 5 }, { skId: 'sk_fireball', rate: 5 },
        { skId: 'sk_firearrow', rate: 10 },
    ],
    water: [
        { skId: 'sk_blizzard', rate: 2 }, { skId: 'sk_ice_lance', rate: 5 },
        { skId: 'sk_chill', rate: 6 }, { skId: 'sk_icearrow', rate: 10 },
        { skId: 'sk_poison_curse', rate: 10 },
    ],
    wind: [
        { skId: 'sk_thunder_storm', rate: 2 }, { skId: 'sk_tornado', rate: 3 },
        { skId: 'sk_thunder', rate: 6 }, { skId: 'sk_windblade', rate: 10 },
        { skId: 'sk_holy_dash', rate: 10 },
    ],
    earth: [
        { skId: 'sk_quake', rate: 2 }, { skId: 'sk_earthquake', rate: 5 },
        { skId: 'sk_rock_prison', rate: 6 }, { skId: 'sk_hell_fang', rate: 10 },
        { skId: 'sk_slow', rate: 10 },
    ],
};
const ATTR_MAGIC_BY_SKILL = (() => {
    let out = {};
    Object.entries(ATTR_MAGIC_SKILLS).forEach(([ele, pool]) => {
        pool.forEach(proc => { out[proc.skId] = { ele, skId: proc.skId, rate: proc.rate }; });
    });
    return out;
})();
function getAttrMagicProc(item) {
    if (!item || typeof item.attrMagic !== 'string') return null;
    let proc = ATTR_MAGIC_BY_SKILL[item.attrMagic] || null;
    let aff = getAttrAffix(item.attr);
    if (!proc || !aff || aff.tier !== 5 || aff.ele !== proc.ele) return null;
    let star = Math.max(1, Math.min(((DB.items[item.id] || {}).relicAsc != null) ? 5 : 3, Math.floor(Number(item.attrMagicStar) || 1)));    
    return { ele: proc.ele, skId: proc.skId, baseRate: proc.rate, star: star, rate: proc.rate * star };
}


const BASE_TRIGGERED_SKILL_FIELDS = [
    'spellProc', 'procSkill', 'procSkill2', 'procStatusSkill', 'procFireSkillRate',
    'meleeHitSpell', 'onHitCastSkill', 'dragonStrike', 'hitEchoMagic',
    'procPoison', 'procPoisonPct', 'procBurstPoison', 'procBurn', 'procHealFlat',
    'onHitEleDmg', 'windbladeProc', 'qiguProc', 'redSpecter',
    'selfBreakProc', 'procInstakill', 'strawCurse',
];

const ATTR_MAGIC_ELIGIBLE_WEAPON_IDS = new Set([
    'wpn_giltas_sword', 'wpn_giltas_wand', 'wpn_strwand', 'wpn_steel_manawand_red', 'wpn_priest_wand',
]);
function weaponHasBaseTriggeredSkill(d, itemId) {
    if (!d) return false;
    if (BASE_TRIGGERED_SKILL_FIELDS.some(key => d[key] != null && d[key] !== false && d[key] !== 0)) return true;
    if (ATTR_MAGIC_ELIGIBLE_WEAPON_IDS.has(itemId)) return false;
    return d.eff === 'moonburst' || d.eff === 'magicstrike' || d.eff === 'magicburst' || d.eff === 'dice_death';
}


const ATTR_LEGACY = {
    fire1: 'fr1', fire3: 'fr2', fire5: 'fr3', water1: 'wa1', water3: 'wa2', water5: 'wa3',
    wind1: 'wi1', wind3: 'wi2', wind5: 'wi3', earth1: 'ea1', earth3: 'ea2', earth5: 'ea3',
};

function attrCanon(attr) {
    if (typeof attr !== 'string') return null;
    let c = ATTR_LEGACY[attr] || attr;
    return ATTR_AFFIX[c] ? c : null;
}

function getAttrAffix(attr) {
    let c = attrCanon(attr);
    return c ? ATTR_AFFIX[c] : null;
}
function resolveWeaponElement(affixPresent, affixElement, spellbladeActive, spellbladeElement, baseElement) {
    if (affixPresent) return affixElement;
    if (spellbladeActive && spellbladeElement) return spellbladeElement;
    return baseElement || 'normal';
}

function getWpnEle(wpnInst, wpnBase, owner) {
    let a = wpnInst && getAttrAffix(wpnInst.attr);
    
    let wielder = owner || ((typeof player !== 'undefined') ? player : null);
    let spellbladeActive = !!(wpnBase && wpnBase.spellbladeBuff && wielder && wielder.eq && wielder.eq.wpn === wpnInst
        && (wielder._spellbladeUntil || 0) > ((typeof state !== 'undefined' && state.ticks) || 0));
    return resolveWeaponElement(!!a, a && a.ele, spellbladeActive, wielder && wielder._spellbladeEle, wpnBase && wpnBase.ele);
}
 
function wpnEleMult(m, owner, inst, defEle) { return (typeof window !== 'undefined' && typeof window.__afkDualEleMult === 'function') ? window.__afkDualEleMult(m, owner, inst, defEle) : m; }
function wpnEleIs(ele, want, owner, inst) { return ele === want || !!(typeof window !== 'undefined' && typeof window.__afkDualEleHas === 'function' && window.__afkDualEleHas(ele, want, owner, inst)); }
function wpnEleAs(ele, want, owner, inst) { return wpnEleIs(ele, want, owner, inst) ? want : ele; }





function mrMult(mr) {
    if (mr <= 100)  return (100 - mr / 2) / 100;          
    if (mr <= 200)  return 0.50 - (mr - 100) / 1000;       
    if (mr <= 400)  return 0.40 - (mr - 200) * 0.00075;    
    if (mr <= 600)  return 0.25 - (mr - 400) * 0.0006;     
    if (mr <= 800)  return 0.13 - (mr - 600) * 0.0004;     
    if (mr <= 1000) return 0.05 - (mr - 800) * 0.0002;     
    return 0.01;                                           
}
function isElementCounter(e, te) {
    return (e === 'fire'  && te === 'earth') ||
           (e === 'earth' && te === 'wind')  ||
           (e === 'wind'  && te === 'water') ||
           (e === 'water' && te === 'fire');
}





const ELEM_COUNTER_UP = 1.4, ELEM_COUNTER_DOWN = 0.6;
function elementCounterMult(atkEle, defEle) {
    if (!atkEle || atkEle === 'none' || atkEle === 'normal' || atkEle === 'light' || atkEle === 'holy' || atkEle === 'magic') return 1;
    if (!defEle || defEle === 'none' || defEle === 'normal') return 1;
    if (isElementCounter(atkEle, defEle)) return ELEM_COUNTER_UP;   
    if (isElementCounter(defEle, atkEle)) return ELEM_COUNTER_DOWN;  
    return 1;
}

function getItemColor(item) {
    let d = DB.items[item.id];

    
    if (d && d.relic) return 'c-relic';
    
    if (d && d.legend) return 'c-legend';
    
    if (item.seteff) return 'c-sherine';
    
    
    
    if (item.bless) return blessColorClass(item.bless);
    if (d && d.isB) return 'c-blessed';
    if (d && d.isC) return 'c-cursed';   
    return d.c || 'text-white';
}




function getGlowClass(item, d) {
    
    if ((item && item.id === 'sherine_crystal') || (d && d.n === '席琳結晶')) return 'sherine-glow-icon';
    
    if (item && item.seteff) return 'sherine-glow-icon';
    if ((item && item.id === 'wpn_manadagger') || (d && d.n === '魔力短劍')) return 'mana-glow';   
    if (d && d.relic) return 'relic-glow';   
    if (d && d.legend) return 'legend-glow';   
    let bless = (item && item.bless) || (d && d.isB);
    let cursed = !!(item && item.bless === 'cursed') || !!(d && d.isC);   
    let anc = (item && item.anc) || (d && d.isAnc);
    let attr = !!(item && getAttrAffix(item.attr));
    if (cursed) return 'curse-glow';   
    if (attr && anc && bless) return 'tri-glow';           
    if (anc && bless) return 'anc-bless-glow';             
    if (attr && anc) return 'ancient-glow-strong';         
    if (attr && bless) return 'bless-glow-strong';         
    if (anc) return 'ancient-glow';                        
    if (bless) return 'bless-glow';   
    if (attr) return 'attr-glow-' + attrCanon(item.attr);  
    return '';
}



function ancName(anc) {
    if (!anc) return '';
    return ({ eternal: '永恆', immortal: '不朽', primordial: '太初' })[anc] || '遠古';
}
function ancColorClass(anc) {   
    return ({ eternal: 'c-eternal', immortal: 'c-immortal', primordial: 'c-primordial' })[anc] || 'c-ancient';
}

function blessName(bless) { return !bless ? '' : (bless === 'cursed' ? '詛咒的' : '祝福的'); }
function blessColorClass(bless) { return (bless === 'cursed') ? 'c-cursed' : 'c-blessed'; }
function applyBlessStats(d, bless, slot) {   
    if (!bless) return;
    let sg = (bless === 'cursed') ? -1 : 1;
    if (slot === 'wpn') { d.extraDmg += sg*1; d.extraHit += sg*1; d.extraMp += sg*2; }   
    else if (slot === 'arm') { d.ac -= sg*1; d.dr += sg*1; }                              
    else { d.ac -= sg*1; d.mr += sg*1; }                                                  
}
function applyAncStats(d, anc, slot) {   
    if (!anc) return;
    let v = (anc === true) ? 'ancient' : anc;
    if (slot === 'wpn') {
        if (v === 'ancient') { d.extraDmg += 2; d.magicDmg += 1; }
        else if (v === 'eternal') d.extraDmg += 4;
        else if (v === 'immortal') d.extraHit += 4;
        else if (v === 'primordial') d.magicDmg += 2;
    } else if (slot === 'arm') {
        if (v === 'ancient') d.dr += 2;
        else if (v === 'eternal') d.ac -= 2;
        else if (v === 'immortal') d.er += 2;
        else if (v === 'primordial') d.mr += 4;
    } else {
        if (v === 'ancient') { d.dr += 1; d.mr += 1; }
        else if (v === 'eternal') { d.extraDmg += 1; d.ac -= 1; }
        else if (v === 'immortal') { d.extraDmg += 1; d.extraHit += 1; }
        else if (v === 'primordial') { d.mr += 2; d.extraMp += 2; }
    }
}
function getItemFullName(item) {
    let d = DB.items[item.id];
    if(!d) return "未知的物品";
    let _attrMagic = getAttrMagicProc(item);
    let segs = _attrMagic ? `<span class="text-yellow-300 font-bold">${'★'.repeat(_attrMagic.star)}</span> ` : '';
    let aff = getAttrAffix(item.attr);
    if (aff) {
        let acls = 'c-attr-' + attrCanon(item.attr) + (aff.tier === 5 ? ' c-attr-glow' : '');
        segs += `<span class="${acls}">${aff.n} </span>`;   
    }
    if (item.anc)   segs += `<span class="${ancColorClass(item.anc)}">${ancName(item.anc)} </span>`;   
    if (item.bless) segs += `<span class="${blessColorClass(item.bless)}">${blessName(item.bless)} </span>`;   
    let en = (item.en > 0) ? (`+${capEn(item.en, d)} `) : ((Number(item.en) || 0) < 0 ? `${item.en} ` : "");   
    let cnt = item.cnt > 1 ? ` (${item.cnt})` : "";
    let setPrefix = item.seteff ? item.seteff.slice(0, 2) : "";   
    return `${segs}<span class="${getItemColor(item)}">${en}${setPrefix}${d.n}${cnt}</span>`;
}


function playerEquipPotionBonusPct() {
    let sum = 0;
    try { for (let _k in player.eq) { let _e = player.eq[_k]; if (!_e || !_e.id || _k === 'doll') continue; let _d = DB.items[_e.id]; if (_d && _d.potionBonus) sum += _d.potionBonus; } } catch (e) {}
    return sum;
}

function batchUseItem(u) {
    let item = player.inv.find(i => i.uid === u);
    if (!item) return;
    let d = DB.items[item.id];
    if (!d || !d.batchUse) return;
    if (player.dead) { logSys(`死亡狀態無法使用道具，請先復活。`); return; }
    
    if (d.eff === 'panacea') {
        const STAT_CN = { str:'力量', dex:'敏捷', con:'體質', int:'智力', wis:'精神', cha:'魅力' };
        let st = d.pstat, cap = 60;
        let remainQuota = 60 - (player.panaceaUsed || 0);
        let remainStat = cap - naturalStat(st);
        if (remainQuota <= 0) { logSys(`萬能藥最多只能使用 60 瓶，使用回憶蠟燭後可重新使用。`); return; }
        if (remainStat <= 0) { logSys(`${STAT_CN[st]}已達上限（${cap}），無法再使用 ${d.n}。`); return; }
        let maxN = Math.min(item.cnt, remainQuota, remainStat);
        let rawP = prompt(`要使用幾瓶 ${d.n}？（持有 ${item.cnt} 瓶·${STAT_CN[st]}距上限 ${remainStat}·萬能藥剩餘額度 ${remainQuota} 瓶·本次最多 ${maxN} 瓶）`, maxN);
        if (rawP === null) return;
        let nP = Math.floor(Number(rawP));
        if (!nP || nP <= 0) { logSys('已取消批量使用。'); return; }
        nP = Math.min(nP, maxN);
        if (!player.panacea) player.panacea = { str:0, dex:0, con:0, int:0, wis:0, cha:0 };
        player.panacea[st] = (player.panacea[st] || 0) + nP;
        player.panaceaUsed = (player.panaceaUsed || 0) + nP;
        item.cnt -= nP;
        if (item.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== item.uid);
        calcStats();
        logSys(`使用了 <span class="${d.c || 'text-pink-300'} font-bold">${d.n}</span> ×${nP}，${STAT_CN[st]} 永久 +${nP}！（萬能藥已使用 ${player.panaceaUsed}/60）`);
        renderTabs(); updateUI(); saveGame();
        if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal();
        return;
    }
    if (d.eff !== 'expsoul') return;
    let raw = prompt(`要使用幾個 ${d.n}？（持有 ${item.cnt} 個·每個 +${(d.expGain || 1000000).toLocaleString()} 經驗）`, item.cnt);
    if (raw === null) return;
    let n = Math.floor(Number(raw));
    if (!n || n <= 0) { logSys('已取消批量使用。'); return; }
    n = Math.min(n, item.cnt);
    let _xp = (d.expGain || 1000000) * n;
    player.exp += _xp;
    checkLvUp();
    item.cnt -= n;
    if (item.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== item.uid);
    logSys(`使用了 <span class="${d.c || 'text-sky-300'} font-bold">${d.n}</span> ×${n}，獲得 <span class="text-yellow-300 font-bold">${_xp.toLocaleString()}</span> 點經驗值！`);
    renderTabs(); updateUI(); saveGame();
    if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal();
}
function skillBookIssue(skId) {
    const sd=DB.skills[skId];
    if(!sd)return '這本書缺少對應的技能。';
    const level=skillReqLv(sd,skId);
    if(level===undefined)return `你的職業無法學習「${sd.n}」。`;
    if(player.lv<level)return `等級不足，需要等級 ${level} 才能學習「${sd.n}」。`;
    if(sd.reqEle && player.elfEle!==sd.reqEle)return `屬性不符，無法學習「${sd.n}」。`;
    if(sd.reqEleAny&&!player.elfEle)return `尚未選擇屬性，無法學習「${sd.n}」。`;
    return player.skills.includes(skId)?'你已經學過這個技能了。':'';
}
function useItem(u, silent = false, keepModal = false) {   
    let item = player.inv.find(i => i.uid === u);
    if (!item) return;
    if (player.dead) { if (!silent) logSys(`死亡狀態無法使用道具，請先復活。`); return; }   
    if (inAbsBarrier()) { if(!silent) logSys('絕對屏障期間與世界隔絕，無法使用藥水與道具。'); return; }   
    if (item.id === 'scroll_revive') { if(!silent) logSys(`復活卷軸無法從道具欄使用，死亡時可於畫面下方點選『原地復活』。`); return; }
    let d = DB.items[item.id];
    const recallIds=window.GiranAtlasData?.itemIds;
    if(recallIds && item.id===recallIds[40079]){
        if(mapState.current.startsWith('town_') || !returnToTown())return;
        consume(item);updateUI();saveGame();return;
    }
    if (!d) return;
    if (d.noUse) { if(!silent) logSys(`此物品無法直接使用。`); return; }

    
    if (d.eff === 'expsoul') {
        if (silent) return;   
        let _xp = d.expGain || 1000000;
        player.exp += _xp;
        checkLvUp();
        consume(item);
        logSys(`使用了 <span class="${d.c || 'text-sky-300'} font-bold">${d.n}</span>，獲得 <span class="text-yellow-300 font-bold">${_xp.toLocaleString()}</span> 點經驗值！`);
        updateUI(); saveGame();
        if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal();
        return;
    }
    
    
    if (d.eff === 'card') { if (silent) return; if (typeof useCardItem === 'function') useCardItem(item); return; }
    if (d.eff === 'doll_bag') { if (silent) return; if (typeof openDollBag === 'function') openDollBag(item, false); return; }   
    if (d.eff === 'doll_box_high') { if (silent) return; if (typeof openDollBox === 'function') openDollBox(item, false); return; }   

    
    if (d.eff === 'pride_unseal') {
        if (silent) return;
        let _passId = 'item_pride_pass_' + (d.prideTier || 11);
        if (!DB.items[_passId]) { logSys('<span class="text-red-400">解封失敗：找不到對應的傳送符。</span>'); return; }
        item.cnt--; if (item.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== item.uid);
        gainItem(_passId, 1);
        logSys(`<span class="text-amber-300 font-bold">封印解除！</span>你獲得了 <span class="text-amber-300 font-bold">${DB.items[_passId].n}</span>，攜帶在身上即可進入對應樓層。`);
        renderTabs(); updateUI(); saveGame();
        if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal();
        return;
    }

    
    
    if (d.eff === 'dragonegg') {
        if (silent) return;
        if (typeof petUseDragonEgg === 'function') petUseDragonEgg(item);
        return;
    }

    
    
    let _eggPet = RELIC_EGG_PETS[d.eff];
    if (_eggPet) {
        if (silent) return;
        if (typeof petUseCursedEgg === 'function') petUseCursedEgg(item, _eggPet.pet, `<span class="text-purple-300 font-bold">蛋殼在${_eggPet.aura}的氣息中碎裂……</span>`);
        return;
    }

    
    if (d.eff === 'osiris_box') {
        if (silent) return;
        openOsirisBox(item.uid);
        return;
    }

    
    
    if (d.eff === 'soulorb') {
        if (silent) return;
        
        let _restore = (powerlessId, resultId, resultName, powerlessName) => {
            let _wands = player.inv.filter(i => i.id === powerlessId && i.cnt > 0);
            if (!_wands.length) return false;
            let _wand = _wands.find(i => i.seteff) || _wands[0];   
            let _seteff = _wand.seteff || false;
            item.cnt--; if (item.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== item.uid);   
            _wand.cnt--; if (_wand.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== _wand.uid);   
            let _tEn = 0;   
            invAddOrStack({ id:resultId, uid:uid(), cnt:1, en:_tEn, bless:false, anc:false, attr:false, seteff:_seteff, lock:false, junk:false });
            logSys(`<span class="c-legend font-bold">靈魂之球與${powerlessName}發出強烈的銀色光芒！</span><span class="text-amber-200">你獲得了 ${_tEn>0?('+'+_tEn+' '):''}${resultName}${_seteff ? `（<span class="c-sherine font-bold">${_seteff}</span>）` : ''}！</span>`);
            renderTabs(); updateUI(); saveGame();
            if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal();
            return true;
        };
        let hasBaless = player.inv.some(i => i.id === 'wpn_powerless_baless' && i.cnt > 0);
        let hasBaph = player.inv.some(i => i.id === 'wpn_powerless_baphomet' && i.cnt > 0);
        if (!hasBaless && !hasBaph) { logSys('<span class="text-slate-300">靈魂之球發出微弱的光芒，什麼事都沒發生。</span>'); return; }
        if (hasBaless && hasBaph) {
            let pickBaless = confirm('靈魂之球同時感應到兩把失去魔力的魔杖，只能喚回一把。\n\n【確定】＝巴列斯魔杖\n【取消】＝巴風特魔杖');
            if (pickBaless) _restore('wpn_powerless_baless', 'wpn_baless', '巴列斯魔杖', '失去魔力的巴列斯魔杖');
            else _restore('wpn_powerless_baphomet', 'wpn_baphomet_wand', '巴風特魔杖', '失去魔力的巴風特魔杖');
            return;
        }
        if (hasBaless) _restore('wpn_powerless_baless', 'wpn_baless', '巴列斯魔杖', '失去魔力的巴列斯魔杖');
        else _restore('wpn_powerless_baphomet', 'wpn_baphomet_wand', '巴風特魔杖', '失去魔力的巴風特魔杖');
        return;
    }

    if (d.type === 'pot' || d.eff === 'poly' || d.eff === 'reset' || d.eff === 'magicbarrier' || d.eff === 'teleport_scroll' || d.eff === 'panacea') {   
        
        if (!reqAllowsClass(d, player.cls)) {
            if (!silent) logSys(`無法使用 ${d.n}，職業不符。`);
            return;
        }
        
        
        if ((item.id.includes('potion_heal') || item.id === 'potion_strong' || item.id === 'potion_ult' || item.id === 'new_item_141')
            && typeof pvpArenaPotionBlocked === 'function' && pvpArenaPotionBlocked()) {
            if (!silent) logSys('<span class="text-slate-300">⚔️ 決鬥中雙方都不能使用治癒藥水。</span>');
            return;
        }
        if (item.id.includes('potion_heal') || item.id === 'potion_strong' || item.id === 'potion_ult') {
            if (player.cds.pot > 0) return;
            let h = Math.floor(potionHealBase(d, player) *   (1 + (getConPotionPct(player.d.con) + dollFieldVal('potionBonus') + playerEquipPotionBonusPct() + (player._miscPotionBonus || 0)) / 100));   
            if (hasMastery('k_survive')) h = Math.floor(h * 1.25);   
            if (hasMastery('k_tough') && player.hp < player.mhp * 0.4) h = Math.floor(h * 1.5);   
            if (hasMastery('k_dragonblood')) h = Math.floor(h * 1.15);   
            if (player.hp < player.mhp * 0.2) { try { for (let _k in player.eq) { let _e = player.eq[_k]; if (_e && DB.items[_e.id] && DB.items[_e.id].lowHpPotionX2) { h = h * 2; break; } } } catch (e) {} }   
    if (window.AFK_RELIC_RUNTIME) h=window.AFK_RELIC_RUNTIME.foreignHeal(player,h,'potion',{item:d});
            if (player.statuses && player.statuses.potionFrost > 0 && !(window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.ignorePotionReduction(player)))   h = Math.max(1, Math.floor(h * 0.5));   
            if (player.statuses && player.statuses.foulWater > 0 && !(window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.ignorePotionReduction(player)))   h = Math.max(1, Math.floor(h * 0.5));   
            player.hp = Math.min(player.mhp, player.hp + h);
    if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.foreignHealDone(player,h,'onPotion');
            player.cds.pot = 1;
            if(!silent)   logSys(`飲用 ${d.n}，恢復 ${h} HP。`);
        } else if (item.id === 'new_item_141') {
            
            if (silent) return;
            if (player.cds.pot > 0) return;
            let h = 44 + Math.floor(Math.random() * (107 - 44 + 1));
            if (hasMastery('k_survive')) h = Math.floor(h * 1.25);   
            player.hp = Math.min(player.mhp, player.hp + h);
            player.cds.pot = 1;
            logSys(`食用 ${d.n}，恢復 ${h} HP。`);
        } else if (d.eff === 'poly') {
            let ringOn = hasPolyRing();
            if (!silent && ringOn) {
                
                openPolySelect(item.uid);
                return;
            }
            if (silent && ringOn && player.poly && polyFormMatchesEquippedWeapon(player.poly)) {
                
                
            } else {
                
                player.poly = getPolyState();
            }
            player.buffs.poly = d.dur;
            if(!silent) logSys(`使用變形卷軸，變身為 <span class="${player.poly.c}">${player.poly.n}</span>。`);
		} else if (d.eff === 'petlure') {
            
            
            
            if (silent) return;
            if (typeof petUseLureItem !== 'function' || !petUseLureItem(d, silent)) return;   
            
        } else if (d.eff === 'magicbarrier') {
            
            if ((player.magicShieldCd || 0) > 0) {
                
                if(!silent) logSys(`魔法屏障冷卻中（剩餘 ${player.magicShieldCd} 秒），無法使用魔法卷軸。`);
                return;
            }
            if (player.buffs.sk_magic_shield > 0) {
                
                player.buffs.sk_magic_shield = 0;
                if(!silent) logSys(`取消了魔法屏障狀態。`);
                updateUI();
                return;
            }
            player.buffs.sk_magic_shield = 16;   
            if(!silent) logSys(`使用魔法卷軸，獲得 <span class="text-cyan-300 font-bold">魔法屏障</span> 狀態。`);
            
        } else if (d.eff === 'teleport_scroll') {
            
            if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
                if (!silent) logSys('你目前無法行動（石化／麻痺／冰凍／暈眩），無法使用瞬間移動卷軸。');
                return;
            }
            
            if (KING_ROOMS[mapState.current]) { if (!silent) logSys('<span class="text-red-400">軍王之室的封印之力壓制了傳送，瞬間移動卷軸無法生效。</span>'); return; }
            
            if (prideTeleportBlocked()) { if (!silent) logSys('<span class="text-red-400">' + (state.riftRun ? '時空裂痕中無法使用瞬間移動卷軸。' : (state.prideRanked ? '排名挑戰中無法使用瞬間移動卷軸。' : '在此樓層需持有對應的傲慢之塔支配符才能使用瞬間移動卷軸。')) + '</span>'); return; }
            
            if (state.oblivion) { if (!silent) logSys('<span class="text-red-400">遺忘之島的迷霧壓制了傳送，瞬間移動卷軸無法生效。</span>'); return; }
            
            if (state.antharas) { if (!silent) logSys('<span class="text-red-400">侵蝕的龍氣壓制了傳送，瞬間移動卷軸無法生效。</span>'); return; }
            return GiranBookmarks.randomScroll(item,silent,()=>{
                consume(item);calcStats();updateUI();
                const modal=document.getElementById('item-modal');
                if(!silent&&!keepModal&&modal.dataset.itemUid===String(u)&&!modal.classList.contains('hidden'))closeModal();
            });
        } else if (d.eff === 'panacea') {
            const STAT_CN = { str:'力量', dex:'敏捷', con:'體質', int:'智力', wis:'精神', cha:'魅力' };
            let st = d.pstat, cap = 60;
            
            if ((player.panaceaUsed || 0) >= 60) { if(!silent) logSys(`萬能藥最多只能使用 60 瓶，使用回憶蠟燭後可重新使用。`); return; }   
            if (naturalStat(st) >= cap) { if(!silent) logSys(`${STAT_CN[st]}已達上限（${cap}），無法再使用 ${d.n}。`); return; }
            if (!player.panacea) player.panacea = { str:0, dex:0, con:0, int:0, wis:0, cha:0 };
            player.panacea[st] = (player.panacea[st] || 0) + 1;
            player.panaceaUsed = (player.panaceaUsed || 0) + 1;
            if(!silent) logSys(`使用了 ${d.n}，${STAT_CN[st]} 永久 +1！（萬能藥已使用 ${player.panaceaUsed}/60）`);
            
        } else if (d.eff === 'reset') {
            startRespec(); return;   
        } else {
            player.buffs[d.eff] = d.dur;
            if(!silent) logSys(`使用了 ${d.n}。`);
        }
        consume(item);
        calcStats();
    } else if (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') {
        equipItem(item);
    
    
    
    } else if (d.type === 'skillbk') {
        const issue=skillBookIssue(d.sk);
        if(!issue) {
            player.skills.push(d.sk);
            logSys(`學習了技能: <span class="text-cyan-300">${DB.skills[d.sk].n}</span>`);
            consume(item);
            renderTabs();
            renderSkillSelects();
        } else { logSys(issue); return; }
    }
    updateUI();
    if(!silent && !keepModal && document.getElementById('item-modal').classList.contains('hidden') === false && (d.type !== 'scroll' || d.eff === 'poly' || d.eff === 'magicbarrier' || d.eff === 'teleport_scroll')) {
        closeModal();
    }
}


function isTwoHandedWpn(d) {
    return !!(d && (d.isBow || d.w2h) && !d.oneHand);   
}

function isInvisible() {
    return player.buffs.sk_invisible > 0 || (player.eq.cloak && DB.items[player.eq.cloak.id] && (DB.items[player.eq.cloak.id].stealth || player.eq.cloak.id === 'arm_88'));   
}

function returnEquipToInv(slot) {
    let e = player.eq[slot];
    if (!e) return;
    if (!invMergeBack(e)) player.inv.push(e);   
    player.eq[slot] = null;
}


const LOAD_UP_EXTRA = {
    mage: ['shd_gnome', 'arm_63', 'arm_64', 'arm_69'],   
    elf:  ['arm_108', 'hlm_steel', 'arm_113', 'arm_79']  
};
function loadUpAllows(itemId) {
    return false;   
     
    return player.skills.includes('sk_load_up') && LOAD_UP_EXTRA[player.cls] && LOAD_UP_EXTRA[player.cls].includes(itemId);
}


const DARK_LOADUP = ['鋼鐵頭盔','鋼鐵金屬盔甲','騎士面甲','青銅盔甲','鋼鐵盾牌'];

const DARK_BLOCK = [
    '藤甲','皮甲','死亡騎士盔甲','金屬盔甲','克特盔甲',
    '死亡騎士長靴','克特長靴','黑長者涼鞋',
    '法師長袍','黑長者長袍',
    '西瑪之帽','馬庫爾之帽','巴土瑟之帽','卡士柏之帽','法師之帽','紅騎士頭巾',
    '力量魔法頭盔','敏捷魔法頭盔','治癒魔法頭盔','精靈體質頭盔','精靈敏捷頭盔','艾爾穆的祝福','死亡騎士頭盔','克特頭盔',
    '保護者手套','死亡騎士手套','克特手套','水晶手套',
    '瑪那斗篷',
    '銀騎士之盾','紅騎士之盾','魔法能量之書','塔盾',
    '精靈T恤',
    '神官頭飾','神官法袍','神官長靴','神官斗篷','神官手套',   
    '巨蟻女皇的金翅膀'   
];
function darkEquipOk(d, id) {
    if (!d) return false;
    if (d.type === 'wpn') {
        if (d.isArrow) return true;
        if (id === 'wpn_siruge') return false;                          
        if (id === 'wpn_demon_sword_hidden') return false;              
        if (typeof d.req === 'string' && d.req !== 'all' && d.req.split(',').includes('dark')) return true;    
        let tags = getWeaponTags(id);
        if (tags.includes('匕首') || tags.includes('單手劍') || tags.includes('鋼爪') || tags.includes('雙刀') || tags.includes('武士刀')) return true;   
        if (d.isBow) {
            
            
            
            return typeof d.req === 'string' && d.req !== 'all' && d.req.split(',').includes('dark');
        }
        return false;                                                   
    }
    let nm = d.n || '';
    if (DARK_LOADUP.includes(nm)) return false;   
    if (DARK_BLOCK.includes(nm)) return false;
    if (nm === '水晶盔甲') return true;                                 
    return reqAllowsClass(d, 'elf') || reqAllowsClass(d, 'dark');   
}

const ILLUSION_WHITELIST = new Set([
    '黑法師項鍊','蕾雅項鍊','法令軍王之鍊','冥法軍王之戒','古老的皮盔甲','鏈甲','抗魔法鏈甲','鱗甲','黑長者涼鞋','黑暗棲林者長靴','神官長靴',
    '神官頭飾','銀光斗篷','巨蟻女皇的銀翅膀','神官斗篷','馬昆斯斗篷','水晶手套','神官手套','腕甲','抗魔法頭盔',
    '精靈皮盔','古老的長袍','巫妖斗篷','黑長者長袍','神官法袍','拉斯塔巴德長袍','喚獸師長袍','黑法師長袍','蕾雅長袍','伊娃之盾',
    '骷髏盾牌','神官魔法書','魔法能量之書','銀釘皮盾','梅杜莎盾牌','幻象眼魔的心眼','皮盾牌','木盾','小盾牌','阿克海盾牌',
    '惡魔斧頭','牛人斧頭','巨斧','狂戰士斧','戰斧','侏儒鐵斧','銀斧','戰錘','流星錘','木棒',
    '弗萊爾','釘錘','亞連','斧','力量魔法杖','神官魔杖','紅水晶魔杖','巴風特魔杖','瑪那魔杖','美基魔法杖',
    '橡木魔法杖','冰之女王魔杖','拉斯塔巴德魔杖','巫術魔法杖','巴列斯魔杖','惡魔鐮刀','黑法師之杖','蕾雅魔杖','暗黑十字弓','十字弓',
    '幽暗十字弓','尤米弓','古老的弩槍','拉斯塔巴德重十字弓','短弓','歐西斯弓','獵人之弓','精靈弓','拉斯塔巴德弓','黑暗十字弓'
]);
function illusionEquipOk(d, id) {
    if (!d) return false;
    if (d.type === 'wpn' && getWeaponTags(id).includes('匕首')) return false;   
    if (d.type === 'wpn' && ['單手矛', '雙手矛'].includes(atkSpdFamily(id))) return false;   
    if (reqAllowsClass(d, 'illusion')) return true;   
    if (ILLUSION_WHITELIST.has(d.n || '')) return true;   
    return false;
}

const DRAGON_WHITELIST = new Set([
    '古老的鱗甲','金屬蜈蚣皮盔甲','死亡盔甲','鏈甲','抗魔法鏈甲','精靈鏈甲','鱗甲',
    '巴列斯長靴','黑暗棲林者長靴','武官長靴','巨蟻女皇的金翅膀','銀光斗篷','武官斗篷','馬昆斯斗篷',
    '水晶手套','巴蘭卡手套','墮落手套','武官手套','腕甲','抗魔法頭盔','巴蘭卡頭盔','武官頭盔','精靈皮盔',
    '伊娃之盾','骷髏盾牌','武官之盾','銀釘皮盾','侏儒圓盾','拉斯塔巴德圓盾','大盾牌','反射之盾','梅杜莎盾牌','皮盾牌','木盾','小盾牌','阿克海盾牌','死亡之盾',
    '巨斧','狂戰士斧','戰斧','侏儒鐵斧','銀斧','戰錘','流星錘','木棒','弗萊爾','釘錘','亞連','斧',
    '古老的劍','惡魔之劍','黑燄之劍','瑟魯基之劍','克特之劍','黑暗之劍','細劍','大馬士革刀','武士刀','拉斯塔巴德長劍','侵略者之劍','精靈短劍','彎刀','長劍','紅騎士之劍','銀長劍','小侏儒短劍','銀劍','奧里哈魯根的劍身','歐西斯短劍','鎖子甲破壞者','闊劍','長劍的劍身','短劍的劍身',
    '屠龍劍','古老的巨劍','騎士范德之劍','復仇之劍','巨劍','武官雙手劍','雙手劍','血色巨劍'
]);
function dragonEquipOk(d, id) {
    if (!d) return false;
    if (d.type === 'wpn' && getWeaponTags(id).includes('匕首')) return false;   
    if (d.type === 'wpn' && ['單手矛', '雙手矛'].includes(atkSpdFamily(id))) return false;   
    if (reqAllowsClass(d, 'dragon')) return true;   
    if (DRAGON_WHITELIST.has(d.n || '')) return true;   
    return false;
}


function reqAllowsClass(d, cls) {
    if (!d || !d.req || d.req === 'all') return true;
    return typeof d.req === 'string' && d.req.split(',').includes(cls);
}


const WARRIOR_WHITELIST = new Set([
    '勇敢皮帶','古老的金屬盔甲','巴風特盔甲','金屬蜈蚣皮盔甲','巴蘭卡盔甲','死亡盔甲','克特盔甲','金屬盔甲','鋼鐵金屬盔甲','死亡騎士盔甲','武官護鎧','皮甲','藤甲','青銅盔甲','精靈金屬盔甲','鏈甲','抗魔法鏈甲','精靈鏈甲','精靈護胸金屬板','鱗甲','歐西斯鏈甲','小藤甲',
    '克特長靴','死亡騎士長靴','巴列斯長靴','黑暗棲林者長靴','武官長靴','巨蟻女皇的金翅膀',
    '水晶手套','巴蘭卡手套','克特手套','死亡騎士手套','武官手套','腕甲','守護者臂甲','體力臂甲',
    '騎士面甲','鋼鐵頭盔','克特頭盔','死亡騎士頭盔','巴蘭卡頭盔','武官頭盔','治癒魔法頭盔','敏捷魔法頭盔','力量魔法頭盔'
]);

const WARRIOR_WEAPON_WHITELIST = new Set([
    '古代神之槍','深紅長矛','貝卡合金','露西錘','法丘','吉薩','闊矛','拉斯塔巴德矛',
    '覆上奧里哈魯根的角','精靈之矛','帕提森','槍','覆上米索莉的角','三叉戟','歐西斯之矛','潘的角'
]);
function warriorEquipOk(d, id) {
    if (!d) return false;
    if (d.type === 'wpn') {
        if (d.isArrow) return false;                                                   
        let tags = getWeaponTags(id);
        if (tags.includes('單手鈍器') || tags.includes('雙手鈍器')) return true;        
        if (WARRIOR_WEAPON_WHITELIST.has(d.n || '')) return true;                       
        return !!(d.req && typeof d.req === 'string' && d.req.split(',').includes('warrior'));   
    }
    if (WARRIOR_WHITELIST.has(d.n || '')) return true;                                 
    if (d.type === 'acc' && reqAllowsClass(d, 'warrior')) return true;                 
    if (d.type === 'arm' && d.slot !== 'shield' && reqAllowsClass(d, 'warrior')) return true;   
    if (d.type === 'arm' && d.armguard && reqAllowsClass(d, 'warrior')) return true;   
    return false;
}

const ROYAL_WHITELIST = new Set([
    '冥法軍王之戒',
    '小藤甲','歐西斯鏈甲','鱗甲','精靈護胸金屬板','精靈鏈甲','抗魔法鏈甲','鏈甲','青銅盔甲','藤甲','皮甲','金屬盔甲','死亡盔甲','水晶盔甲','古老的鱗甲',
    '墮落長靴','木乃伊王的王冠','紅騎士頭巾','巨蟻女皇的金翅膀','墮落手套','體力臂甲','守護者臂甲','抗魔法頭盔','治癒魔法頭盔','敏捷魔法頭盔','力量魔法頭盔',
    '死亡之盾','阿克海盾牌','小盾牌','木盾','皮盾牌','梅杜莎盾牌','反射之盾','大盾牌','拉斯塔巴德圓盾','侏儒圓盾','銀釘皮盾','骷髏盾牌','伊娃之盾',
    '斧','亞連','釘錘','弗萊爾','木棒','流星錘','戰錘','銀斧','侏儒鐵斧','戰斧','巨斧','牛人斧頭','惡魔斧頭',
    '骰子匕首','歐西斯匕首','拉斯塔巴德短劍','精靈匕首','匕首','魔力短劍','米索莉短劍','奧里哈魯根短劍','小武士刀','水晶短劍','混沌之刺',
    '橡木魔法杖','短劍的劍身','長劍的劍身','闊劍','鎖子甲破壞者','歐西斯短劍','奧里哈魯根的劍身','短劍','銀劍','小侏儒短劍','銀長劍','紅騎士之劍','長劍','彎刀','精靈短劍','侵略者之劍','武士刀','大馬士革刀','細劍','黑暗之劍','克特之劍','死亡騎士的烈炎之劍','惡魔之劍','古老的劍',
    '雙手劍','巨劍','底比斯歐西里斯雙手劍','古老的巨劍','屠龍劍',
    '拉斯塔巴德弓','獵人之弓','歐西斯弓','短弓'
]);
function royalEquipOk(d, id) {
    if (!d) return false;
    if (reqAllowsClass(d, 'royal')) return true;   
    if (ROYAL_WHITELIST.has(d.n || '')) return true;   
    return false;
}
function checkCanEquip(item) {
    let d = DB.items[item.id];
    if(d?.giranId){
        if((d.giranMinLv && player.lv<d.giranMinLv)||(d.giranMaxLv && player.lv>d.giranMaxLv))return false;
        if(['royal','knight','elf','mage','dark'].includes(player.cls) && reqAllowsClass(d,player.cls))return true;
    }
    if (d && d.reqAvatar && player && ((d.strictAvatar && player.avatar !== d.reqAvatar) || (!d.strictAvatar && player.avatar && player.avatar !== d.reqAvatar))) return false;   
    
    
    
    
    if (!isRelic(d)) {
        if (player.cls === 'dark') return darkEquipOk(d, item.id);   
        if (player.cls === 'illusion') return illusionEquipOk(d, item.id);   
        if (player.cls === 'dragon') return dragonEquipOk(d, item.id);   
        if (player.cls === 'warrior') return warriorEquipOk(d, item.id);   
        if (player.cls === 'royal') return royalEquipOk(d, item.id);   
    }
    
    let canEquip = reqAllowsClass(d, player.cls);

    
    if (!canEquip && loadUpAllows(item.id)) canEquip = true;
    
    if (!canEquip && hasMastery('e_sword') && d.type === 'wpn' && !d.w2h && !d.isBow && d.req && d.req.includes('knight')) canEquip = true;
    return canEquip;
}


function syncShahaArrow() {
    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    let isShahaBow = !!(wpn && wpn.shahaBow);
    let arrowIsShaha = !!(player.eq.arrow && player.eq.arrow.id === 'wpn_shaha_arrow');
    if (isShahaBow && !arrowIsShaha) {
        if (player.eq.arrow) {   
            let e = player.eq.arrow;
            if (!invMergeBack(e)) player.inv.push(e);
        }
        player.eq.arrow = { id: 'wpn_shaha_arrow', cnt: 1, uid: uid() };
    } else if (!isShahaBow && arrowIsShaha) {
        player.eq.arrow = null;   
    }
}

function playerHasWindHelm() {
    return !!((player.eq && player.eq.helm && player.eq.helm.id === 'hlm_wind') || (player.inv && player.inv.some(i => i.id === 'hlm_wind')));
}

function equipItem(item) {
    
    { let _real = item && item.uid != null ? player.inv.find(i => i.uid === item.uid) : null; if (_real) item = _real; }
    let d = DB.items[item.id];
    
    if (d && (d.slot === 'petwpn' || d.slot === 'petarm')) { logSys('<span class="text-amber-300">寵物裝備請到寵物保管（亞丁 包武／古魯丁 奧斯丁）為指定寵物裝上。</span>'); return; }
    let slot = d.type === 'wpn' ? 'wpn' : d.slot;
    if (d.isArrow) slot = 'arrow'; 
    
    if (slot === 'wpn' && !d.isArrow && warriorDualWieldWpnOk(item.id) && dualWieldOffhandOk()) slot = 'offwpn';

    
    if (!checkCanEquip(item)) {
        logSys(d.reqAvatar ? `無法裝備，「${d.n}」僅限${d.reqAvatar}。` : `無法裝備，職業不符。`);
        return;
    }

    
    if (d.unique && Object.values(player.eq).some(e => e && e !== item && e.id === item.id)) {
        logSys(`<span class="text-amber-300">「${d.n}」帶有「唯一」標記，身上最多只能裝備 1 個。</span>`);
        return;
    }

    if (slot === 'ring') {
        if(!player.eq.ring1) slot = 'ring1';
        else if(!player.eq.ring2) slot = 'ring2';
        else if(player.lv >= 76 && !player.eq.ring3) slot = 'ring3';   
        else if(player.lv >= 81 && !player.eq.ring4) slot = 'ring4';   
        else slot = 'ring1';
    }

    
    if (slot === 'ear') {
        if(!player.eq.ear1) slot = 'ear1';
        else if(player.lv >= 59 && !player.eq.ear2) slot = 'ear2';   
        
        else if(player.lv >= 59 && DB.items[player.eq.ear1.id] && DB.items[player.eq.ear1.id].n === d.n) slot = 'ear2';
        else slot = 'ear1';
    }
    
    if (slot === 'ear1' || slot === 'ear2') {
        let _other = (slot === 'ear1') ? player.eq.ear2 : player.eq.ear1;
        if (_other && DB.items[_other.id] && DB.items[_other.id].n === d.n && !(d.relicDropX2 && typeof window.__afkRelicDropMult === 'function')) {    
            logSys(`<span class="text-amber-300">「${d.n}」無法同時裝備兩個名字相同的耳環。</span>`);
            return;
        }
    }

    
    if ((slot === 'ring1' || slot === 'ring2' || slot === 'ring3' || slot === 'ring4')
        && ['ring1','ring2','ring3','ring4'].filter(rs => rs !== slot && player.eq[rs] && player.eq[rs].id === item.id).length >= 2) {
        logSys(`<span class="text-amber-300">「${d.n}」相同的戒指最多只能同時裝備 2 顆。</span>`);
        return;
    }

    
    if (isEquipCursed(slot)) { logSys('<span class="text-red-400 font-bold">原本的裝備被詛咒纏身，無法更換！</span><span class="text-red-300">請先解除詛咒。</span>'); return; }
    
    
    
    let invItem = player.inv.find(i => i.uid === item.uid);
    if (!invItem) { logSys('<span class="text-slate-400">該物品已不在背包中。</span>'); closeModal(); renderTabs(); return; }
    
    
    if (slot === 'wpn' && effTwoHanded(d, item.id) && player.eq.shield && !DB.items[player.eq.shield.id].armguard) {
        if (isEquipCursed('shield')) { logSys('<span class="text-red-400 font-bold">被詛咒的盾牌無法卸下，無法裝備雙手武器！</span>'); return; }
        returnEquipToInv('shield');
        logSys(`雙手武器無法持盾，已卸下盾牌。`);
    } else if (slot === 'shield' && !d.armguard && player.eq.wpn && effTwoHanded(DB.items[player.eq.wpn.id], player.eq.wpn.id)) {
        if (isEquipCursed('wpn')) { logSys('<span class="text-red-400 font-bold">被詛咒的雙手武器無法卸下，無法裝備盾牌！</span>'); return; }
        returnEquipToInv('wpn');
        logSys(`裝備盾牌，已卸下雙手武器。`);
    }
    
    if (slot === 'offwpn' && player.eq.shield) {   
        if (isEquipCursed('shield')) { logSys('<span class="text-red-400 font-bold">被詛咒的副手裝備無法卸下，無法持用副手武器！</span>'); return; }
        let _sd = DB.items[player.eq.shield.id];
        let _snm = (_sd && _sd.armguard) ? '臂甲' : '盾牌';
        returnEquipToInv('shield');
        logSys(`副手改持武器，已卸下${_snm}。`);
    } else if (slot === 'shield' && player.eq.offwpn) {   
        if (isEquipCursed('offwpn')) { logSys('<span class="text-red-400 font-bold">被詛咒的副手武器無法卸下，無法裝備' + (d.armguard ? '臂甲' : '盾牌') + '！</span>'); return; }
        let _on = DB.items[player.eq.offwpn.id];
        returnEquipToInv('offwpn');
        logSys(`副手改裝${d.armguard ? '臂甲' : '盾牌'}，已卸下副手武器${_on ? ' ' + _on.n : ''}。`);
    }

    let isStackable = (slot === 'arrow'); 

    
    
    
    if (player.eq[slot]) {
        let oldEq = player.eq[slot];
        if (!invMergeBack(oldEq)) player.inv.push(oldEq);   
        player.eq[slot] = null;
    }

    let singleItem = { ...invItem, cnt: isStackable ? invItem.cnt : 1, uid: isStackable ? invItem.uid : uid() };   
    
    
    
    singleItem.junk = false; delete singleItem.junkSince; delete singleItem._autoSellQty; delete singleItem._ruleJunk; singleItem._userKeep = true;

    
    if (isStackable) {
        player.inv = player.inv.filter(i => i.uid !== invItem.uid);
    } else {
        invItem.cnt--;
        if (invItem.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== invItem.uid);
    }
    
    player.eq[slot] = singleItem;
    syncShahaArrow();   
    syncDualWield();    

    logSys(`裝備了 ${getItemFullName(singleItem)}。`);
    calcStats();
    renderTabs();
    renderSkillSelects();   
    closeModal();
}


function isEquipCursed(slot) { let e = player.eq[slot]; return !!(e && e.bless === 'cursed'); }

function unequipItem(slot) {
    if (isEquipCursed(slot)) { logSys('<span class="text-red-400 font-bold">這件裝備被詛咒纏身，無法卸下！</span><span class="text-red-300">請至象牙塔『碧恩』處使用 解除詛咒的卷軸 消除詛咒。</span>'); return; }
    if (player.eq[slot]) {
        let e = player.eq[slot];
        if (e.id === 'wpn_shaha_arrow') {   
            player.eq[slot] = null;
        } else {
            if (!invMergeBack(e)) player.inv.push(e);   
            player.eq[slot] = null;
        }
        syncShahaArrow();   
        syncDualWield();    
        calcStats();
        renderTabs();
        renderSkillSelects();   
    }
    closeModal();
}

function consume(item) {
    item.cnt--;
    if (item.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== item.uid);
    renderTabs();
}

function buyItem(id, qty) {
    qty = Math.max(1, Math.floor(Number(qty) || 1));   
    
    let _sold = [];
    try { _sold = (getShopItemsForNpc(typeof _currentShopNpc === 'string' ? _currentShopNpc : '') || []).concat(getShopItemsForNpc('') || []); } catch (e) { _sold = []; }
    if (typeof id !== 'string' || !DB.items[id] || _sold.indexOf(id) < 0) { logSys('這位商人沒有販售這樣東西。'); return; }
    if (qty > 1000000) qty = 1000000;

    
    let bundle = (id === 'wpn_5')        ? { unit: 100, amount: 1000, n: '箭',   suffix: '根' }
               : (id === 'wpn_22')       ? { unit: 200, amount: 1000, n: '銀箭', suffix: '根' }
               : null;
    if (bundle) {
        let cost = shopPrice(bundle.unit) * qty;
        if (player.gold < cost) { logSys(`金幣不足。`); return; }
        player.gold -= cost;
        gainItem(id, bundle.amount * qty, true, true);
        logSys(`購買了 ${bundle.n} (${(bundle.amount * qty).toLocaleString()}${bundle.suffix})。`);
        updateUI();
        return;
    }

    
    let p = shopPrice(DB.items[id].p || 0);
    let cost = p * qty;
    if (player.gold < cost) { logSys(`金幣不足。`); return; }
    player.gold -= cost;
    gainItem(id, qty, true, true);
    logSys(`購買了 ${DB.items[id].n}${qty > 1 ? ` ×${qty}` : ''}。`);
    updateUI();
}

let activeScroll = null;



function doEnhance(targetUid, isEq = true) {
    if(!activeScroll) return;
    
    let target, slot;
    if (isEq) {
        target = Object.values(player.eq).find(e => e && e.uid === targetUid);
        slot = Object.keys(player.eq).find(k => player.eq[k] === target);
    } else {
        target = player.inv.find(i => i.uid === targetUid);
    }
    
    if(!target) return;

    let d = DB.items[target.id];
    if (isRelic(d) || (d && d.noEnhance)) { logSys(`<span class="c-relic">${getItemFullName(target)} 無法強化。</span>`); activeScroll = null; if (typeof closeModal === 'function') closeModal(); return; }   
    let _cap = enhanceCap(d);   
    if ((Number(target.en) || 0) >= _cap) {   
        logSys(`<span class="text-amber-300">${getItemFullName(target)} 已達強化上限（+${_cap}），無法再強化。</span>`);
        activeScroll = null; closeModal();
        return;
    }
    let scroll = activeScroll;
    activeScroll = null;
    consume(scroll); 
    
    
    if (!isEq && target.cnt > 1) {
        target.cnt--;
        let singleItem = { ...target, cnt: 1, uid: uid() }; 
        player.inv.push(singleItem);
        target = singleItem; 
    }
    
    let success = false, destroy = false, nochange = false;
    
    
    target.en = Number(target.en) || 0;

    
    
    
    
    let _oc = enhanceRollOutcome(d, target.en);
    if (_oc === 'ok') success = true;
    else if (_oc === 'break') destroy = true;
    else nochange = true;   

    let fn = getItemFullName(target);
    if (success) {
        let add = (DB.items[scroll.id] && DB.items[scroll.id].isB) ? blessEnhanceGain(target.en) : 1;   
        target.en = Math.min(_cap, target.en + add);   
        let prefix = (target.en > (d.safe||0)) ? "持續" : "";
        let _enTxt = '+' + capEn(target.en, d);   
        logSys(`<span class="text-yellow-400 font-bold">${_enTxt} ${d.n} ${prefix}發出銀色的光芒。</span>`);
    } else if (destroy) {
        logSys(`<span class="text-red-500 font-bold">${fn} 強烈的發出銀色的光芒就消失了。</span>`);
        if (isEq) {
            player.eq[slot] = null; 
            
            
            if (typeof syncShahaArrow === 'function') syncShahaArrow();
            if (typeof syncDualWield === 'function') syncDualWield();
        } else {
            player.inv = player.inv.filter(i => i.uid !== target.uid); 
        }
    } else {
        logSys(`<span class="text-slate-400">${fn} 一瞬間發出銀色的光芒。</span>`);
    }
    
    calcStats();
    renderTabs();
    closeModal();
    
    
    saveGame(); 
}


const PLAYER_DEBUFF_NAME = {
    stun: '暈眩', freeze: '冰凍', stone: '石化', paralyze: '麻痺',
    silence: '沉默', magicseal: '魔法封印', poison: '中毒',
    burn: '灼燒', scald: '燙傷', evilAura: '邪靈之氣',
    weaken: '弱化', disease: '疾病', blind: '目盲', potionFrost: '藥水霜化',   
    foulWater: '汙濁之水'   
};






const PLAYER_DEBUFF_ICON = {
    stun: '衝擊之暈', silence: '禁言', magicseal: '魔法封印', poison: '毒咒',
    weaken: '弱化術', disease: '疾病術', blind: '闇盲咒術', potionFrost: '藥水霜化術'
};




const BUFF_COLOR_OVERRIDE = {
    
};

function getBuffColor(k, def) {
    if(BUFF_COLOR_OVERRIDE[k]) return BUFF_COLOR_OVERRIDE[k];
    if(def.summon) return 'text-pink-400';            
    if(def.haste)  return 'text-emerald-400';         
    let d = def.d || {};
    if(['meleeDmg','rangedDmg','extraDmg','magicDmg','meleeHit','rangedHit','extraHit','magicHit'].some(s => d[s]))
        return 'text-rose-400';                       
    if(['ac','er','mr','dr','resFire','resWater','resEarth','resWind'].some(s => d[s]))
        return 'text-sky-300';                        
    if(['str','dex','con','int','wis'].some(s => d[s]))
        return 'text-violet-400';                     
    if(d.mpR || d.extraMp) return 'text-blue-400';    
    return 'text-amber-300';                          
}





const STATUS_ICON_SKILLS = {
    'sk_sunlight':'日光術','sk_shield':'保護罩','sk_holy_wpn':'神聖武器','sk_ench_wpn':'擬似魔法武器','sk_reveal':'無所遁形術','sk_load_up':'負重強化','sk_shield2':'鎧甲護持',
    'sk_dex_up':'通暢氣脈術','sk_magic_shield':'魔法屏障','sk_meditation':'冥想術','sk_haste_spell':'加速術','sk_str_up':'體魄強健術',
    'sk_bless_wpn':'祝福魔法武器','sk_greater_haste':'加速術','sk_berserk':'狂暴術','sk_holy_dash':'神聖疾走','sk_blizzard_storm':'冰雪颶風','sk_fire_prison':'火牢','sk_invisible':'隱身術','sk_heal_energy_storm':'治癒能量風暴',
    'sk_holy_barrier':'聖結界','sk_soul_up':'靈魂昇華','sk_solid_shield':'堅固防護','sk_reduction_armor':'增幅防禦','sk_spike_armor':'尖刺盔甲',
    'sk_counter_barrier':'反擊屏障','sk_elf_mr':'魔法防禦','sk_elf_purify':'淨化精神','sk_elf_eleres':'屬性防禦','sk_elf_singleres':'單屬性防禦',
    'sk_elf_firewpn':'火焰武器','sk_elf_windshot':'風之神射','sk_elf_winddash':'風之疾走','sk_elf_earthguard':'大地防護','sk_elf_watervital':'水之元氣',
    'sk_elf_dancefire':'舞躍之火','sk_elf_stormeye':'暴風之眼','sk_elf_earthshield':'大地屏障','sk_elf_earthbless':'大地的祝福','sk_elf_blazewpn':'烈炎武器',
    'sk_elf_flamesoul':'烈焰之魂','sk_elf_stormshot':'暴風神射','sk_elf_preciseshot':'精準射擊','sk_elf_steelguard':'鋼鐵防護','sk_elf_attrfire':'屬性之火',
    'sk_elf_physboost':'體能激發','sk_elf_waterguard':'水之防護','sk_elf_ironmorale':'鋼鐵士氣','sk_elf_energyboost':'能量激發','sk_elf_mirror':'鏡反射','sk_dark_str':'力量提升','sk_dark_mrup':'影之防護',
    'sk_dark_stealth':'暗隱術','sk_dark_poison':'附加劇毒','sk_dark_dex':'敏捷提升','sk_dark_poisonres':'毒性抵抗','sk_dark_burn':'燃燒鬥志',
    'sk_dark_walkhaste':'行走加速','sk_dark_fang':'暗影之牙','sk_dark_dodge':'暗影閃避','sk_dark_erup':'迴避提升','sk_dark_double':'雙重破壞',
    'sk_illu_ogre':'幻覺：歐吉','sk_illu_cube_burn':'立方：燃燒','sk_illu_mirror':'鏡像','sk_illu_focus':'專注','sk_illu_lich':'幻覺：巫妖',
    'sk_illu_cube_quake':'立方：地裂','sk_illu_golem':'幻覺：鑽石高崙','sk_illu_cube_shock':'立方：衝擊','sk_illu_endure':'耐力','sk_illu_avatar':'幻覺：化身',
    'sk_illu_insight':'洞察','sk_illu_cube_harmony':'立方：和諧','sk_illu_pain':'疼痛的歡愉','sk_dragon_armor':'龍之護鎧','sk_dragon_flameslash':'燃燒擊砍','sk_dragon_awaken_antares':'覺醒：安塔瑞斯',
    'sk_dragon_bloodlust':'血之渴望','sk_dragon_awaken_falion':'覺醒：法利昂','sk_dragon_deadlybody':'致命身軀','sk_dragon_awaken_baraka':'覺醒：巴拉卡斯','sk_royal_precise':'精準目標','sk_royal_burnweapon':'灼熱武器','sk_royal_bravewill':'勇猛意志','sk_royal_shield':'閃亮之盾',
    'sk_warrior_throwaxe':'戰斧投擲','sk_warrior_endurance':'體能強化','sk_warrior_outlaw':'亡命之徒',
    
    'sk_helm_dex1':'通暢氣脈術','sk_helm_dex2':'加速術','sk_helm_str1':'擬似魔法武器','sk_helm_str2':'無所遁形術','sk_helm_str3':'體魄強健術'
};
function renderStatusIconBar() {
    let bar=document.getElementById('status-icon-bar'); if(!bar||!player||!player.buffs)return;
    if(bar.classList.contains('ga-buffs-hidden'))return;
    let rows=[],seen=new Set();
    
    let add=(name,seconds,label,icon,ally)=>{if(!name||seen.has(name))return;seen.add(name);let sec=Math.max(0,Math.ceil(Number(seconds)||0));rows.push({name,ticks:Number(seconds)||0,label:label||name,sec,icon:icon||name,ally:!!ally});};   
    if((player.buffs.sk_greater_haste||0)>0)add('加速術',player.buffs.sk_greater_haste,'強力加速術');   
    if(player.buffs.haste>0||player._equipHaste||player._wpnHaste)add('加速術',player.buffs.haste||0,'加速');
    if(player.buffs.brave>0)add('勇敢藥水',player.buffs.brave,'勇敢藥水');
    if(player.buffs.blue>0)add('藍色藥水',player.buffs.blue,'藍色藥水');
    if(player.buffs.cautious>0)add('慎重藥水',player.buffs.cautious,'慎重藥水');
    if(player.buffs.elfcookie>0)add('精靈餅乾',player.buffs.elfcookie,'精靈餅乾');
    
    if(typeof PET_LURES!=='undefined')Object.keys(PET_LURES).forEach(k=>{if((player.buffs[k]||0)>0)add('誘捕|'+k,player.buffs[k],PET_LURES[k].n,'誘捕');});
    if(player._setPoly||(player.buffs.poly>0&&player.poly))add('變形術',player.buffs.poly||0,'變身');
    Object.keys(STATUS_ICON_SKILLS).forEach(id=>{if((player.buffs[id]||0)>0)add(STATUS_ICON_SKILLS[id],player.buffs[id],DB.skills[id]?DB.skills[id].n:STATUS_ICON_SKILLS[id]);});
    
    if(typeof TEAM_AURA_SKILLS!=='undefined'&&typeof _teamAuraHas==='function'){TEAM_AURA_SKILLS.forEach(sid=>{if((player.buffs[sid]||0)>0||!STATUS_ICON_SKILLS[sid]||!_teamAuraHas(sid))return;let remain=0,al=player.allies||[];for(let i=0;i<al.length;i++){let a=al[i];if(a&&!a._downed&&a.buffs&&(a.buffs[sid]||0)>remain)remain=a.buffs[sid];}add(STATUS_ICON_SKILLS[sid],remain,(DB.skills[sid]?DB.skills[sid].n:STATUS_ICON_SKILLS[sid])+'（隊友提供）',STATUS_ICON_SKILLS[sid],true);});}
    if(window.GiranMagicMerchant)for(const [key,name] of Object.entries(GiranMagicMerchant.effects)){
        const sec=GiranMagicMerchant.seconds(player,key);if(sec>0)add(name,sec,BUFF_NAMES[key],'world/art/interface/'+key+'.png');
    }
    
    [['sk_regen','體力回復術'],['sk_elf_lifebless','生命的祝福']].forEach(([id,name])=>{let h=player.hots&&player.hots[id];if(h&&h.ticksLeft>0){let remainTicks=Math.max(0,(h.ticksLeft-1)*(h.interval||0)+(h.cd||0));add(name,Math.ceil(remainTicks/10),DB.skills[id]?DB.skills[id].n:name);}});
    
    
    if(player.statuses)Object.keys(PLAYER_DEBUFF_ICON).forEach(k=>{let t=player.statuses[k]||0;if(t>0)add(PLAYER_DEBUFF_ICON[k],t/10,'異常：'+(PLAYER_DEBUFF_NAME[k]||k));});
    
    
    
    bar.statusRows=rows;
    const signature=rows.map(row=>row.name+'|'+row.label).join('||');
    if (bar.dataset.statusSig!==signature) {
        bar.dataset.statusSig=signature;
        const previous=bar.statusButtons||new Map(), next=new Map();
        for (const [index,row] of rows.entries()) {
            let button=previous.get(row.name);
            if (!button) {
                button=document.createElement('button');
                button.type='button';
                button.appendChild(document.createElement('img'));
            }
            button.className=row.ally?'status-icon status-icon--ally':'status-icon';
            button.dataset.statusIndex=String(index);
            const icon=button.firstElementChild;
            const src=row.icon.startsWith('world/art/interface/')?row.icon:'assets/state-icons/'+encodeURIComponent(row.icon||row.name)+'.jpg';
            if(icon.getAttribute('src')!==src)icon.setAttribute('src',src);
            if(icon.alt!==row.label)icon.alt=row.label;
            if (bar.children[index]!==button) bar.insertBefore(button,bar.children[index]||null);
            next.set(row.name,button);
        }
        for(const [key,button] of previous) if(!next.has(key))button.remove();
        bar.statusButtons=next;
    }
    for(const row of rows){
        const button=bar.statusButtons?.get(row.name);
        if(!button)continue;
        const title=row.label+(row.ticks>0?'｜剩餘 '+row.sec+' 秒':'');
        if(button.title!==title){button.title=title;button.setAttribute('aria-label',title);}
    }
}


function renderStatusEffects() {
    if(state.ff) return; 
    let el = window.__afkBuffTextTarget || document.getElementById('dt-buffs');
    if(!el) return;
    renderStatusIconBar();

    
    
    
    
    let _bv = document.getElementById('battle-view');
    let _skipIconized = !!(_bv && !_bv.classList.contains('hidden'));
    let buffs = [];
    if((player.buffs.haste>0 || player._equipHaste || player._wpnHaste) && !_skipIconized) buffs.push(`<span class="text-emerald-400 font-bold">加速</span>`);
    if(player.buffs.brave>0 && !_skipIconized) buffs.push(`<span class="text-fuchsia-400 font-bold">勇水</span>`);
    if(player.buffs.blue>0 && !_skipIconized) buffs.push(`<span class="text-blue-400 font-bold">藍水</span>`);
    if(player.buffs.cautious>0 && !_skipIconized) buffs.push(`<span class="text-violet-400 font-bold">慎水</span>`);
    if(player.buffs.elfcookie>0 && !_skipIconized) buffs.push(`<span class="text-yellow-300 font-bold">精靈餅乾</span>`);
    
    { let _polyDisp = player._setPoly || ((player.buffs.poly>0 && player.poly) ? player.poly : null);
      if(_polyDisp && !_skipIconized) buffs.push(`<span class="${_polyDisp.c} font-bold">變身:${_polyDisp.n}</span>`); }

    
    
    if(typeof PET_LURES!=='undefined')Object.keys(PET_LURES).forEach(k=>{if((player.buffs[k]||0)>0)buffs.push(`<span class="text-pink-300 font-bold">${PET_LURES[k].n}</span>`);});

    
    if (player._sherineSetCnt) {
        for (let _g in player._sherineSetCnt) {
            let _n = Math.min(5, player._sherineSetCnt[_g]);
            if (_n >= 2) buffs.push(`<span class="c-sherine font-bold">${_g} ${_n}/5</span>`);
        }
    }

    
    for(let k in player.buffs) {
        if(player.buffs[k] > 0 && DB.skills[k]) {
            
            
            
            
            if(k === 'sk_charm' || DB.skills[k].summon) {
                
                if(k !== 'sk_charm' && player._summonV2Sk === k) {
                    continue;   
                }
                let _creature = (k === 'sk_charm') ? player.charmed : player.summon;
                if(_creature && _creature.skId === k) {
                    let cnt = (k === 'sk_charm') ? 0
                        : (typeof summonAttackCount === 'function') ? summonAttackCount(_creature, player) : 1;
                    let suffix = cnt > 1 ? ` ${cnt}` : '';
                    buffs.push(`<span class="${getBuffColor(k, DB.skills[k])} font-bold">${_creature.n}${suffix}</span>`);
                }
                continue;
            }
            if(_skipIconized && STATUS_ICON_SKILLS[k]) continue;   
            buffs.push(`<span class="${getBuffColor(k, DB.skills[k])} font-bold">${DB.skills[k].n}</span>`);
        }
    }

    
    
    const DEBUFF_COLORS = {
        stun: 'text-yellow-500',     
        freeze: 'text-cyan-400',     
        stone: 'text-stone-400',     
        paralyze: 'text-indigo-400', 
        silence: 'text-slate-400',   
        magicseal: 'text-fuchsia-500',
        poison: 'text-green-500',    
        burn: 'text-red-500',        
        scald: 'text-orange-500',    
        evilAura: 'text-purple-400', 
        weaken: 'text-amber-400',    
        disease: 'text-lime-400',    
        blind: 'text-purple-300',    
        potionFrost: 'text-sky-300', 
        foulWater: 'text-cyan-300'   
    };

    let debuffs = [];
    for(let k in PLAYER_DEBUFF_NAME) {
        if(player.statuses[k] > 0) {
            if(_skipIconized && PLAYER_DEBUFF_ICON[k]) continue;   
            let c = DEBUFF_COLORS[k] || 'text-red-400';
            debuffs.push(`<span class="${c} font-bold">${PLAYER_DEBUFF_NAME[k]}</span>`);
        }
    }

    let html = `狀態: ${buffs.length ? buffs.join(" / ") : "正常"}`;
    if(debuffs.length) html += `<div class="mt-2 font-bold border-t border-slate-700 pt-1">異常: ${debuffs.join(" / ")}</div>`;
    el.innerHTML = html;
}

let nativeStatusOwner, nativeStatusMap, nativeStatusTime = -Infinity;



function _txt(el, v) {
    if (!el) return; v = String(v);
    if (el.textContent === v) { el.__coreTxt = v; return; }
    const now = Date.now();
    if (el.__coreTxt === v && now - (el.__coreAt || 0) < 2000) return;
    el.__coreTxt = v; el.__coreAt = now; el.textContent = v;
}
let _uiRng = null, _uiRngAt = -9e9;
function _updateUIImpl(force) {
    if(state.ff) return;
    const now=performance.now(), fused=document.body.classList.contains('giran-running');
    if(!force && fused && player===nativeStatusOwner && mapState.current===nativeStatusMap &&
       !document.body.dataset.giranPane && now-nativeStatusTime<1200){
        updateSummonLock();
        return;
    }
    nativeStatusOwner=player;nativeStatusMap=mapState.current;nativeStatusTime=now; 
    updatePrideFloorIndicator();   
    try { if (typeof updateMercRoleHint === 'function') updateMercRoleHint(); } catch (e) {}   
    try { renderPandoraBanner(); } catch (e) {}   
    try { if (typeof updatePvpButtonTone === 'function') updatePvpButtonTone(); } catch (e) {}
    try { renderSyslogPandora(); } catch (e) {}   
    _txt(document.getElementById('st-lv'), player.lv);
    { let _inTown = mapState.current.startsWith('town_');   
      let _txt = _inTown ? '出發' : '回村';   
      let _fn  = _inTown ? departToLastBattle : returnToTown;
      let _riftLock = (state.riftRun && mapState.current === 'rift_battle');   
      if (_riftLock) { _txt = '撤離'; _fn = riftEvacuate; }
      let rb = document.getElementById('btn-return-town');
      if (rb) { rb.style.display = ''; rb.textContent = _txt; rb.onclick = _fn; rb.style.background = _riftLock ? '#7c3aed' : (_inTown ? '#1d4ed8' : ''); rb.style.borderColor = _riftLock ? '#c4b5fd' : (_inTown ? '#93c5fd' : ''); }
      
      
      { let tpb = document.getElementById('btn-teleport'); if (tpb) { let _hideTp = !!(KING_ROOMS[mapState.current] || (typeof prideTeleportBlocked === 'function' && prideTeleportBlocked()) || state.oblivion || state.antharas); if (tpb.classList.contains('hidden') !== _hideTp) { tpb.classList.toggle('hidden', _hideTp); tpb.style.display = _hideTp ? 'none' : ''; } } } }   
    
    
    
    { let vb = document.getElementById('victory-badge'); if (vb) { let _va = siegeVictoryActive(); vb.style.display = _va ? 'inline-flex' : 'none';
        if (_va) { let _lordTitle = (typeof window.__afkCastleBadge === 'function' && window.__afkCastleBadge()) || (victoryCityCfg().castleName + (player.cls === 'royal' ? '主' : ''));     let _lt = document.getElementById('victory-badge-text');
            if (_lt && _lt.textContent !== _lordTitle) _lt.textContent = _lordTitle;
            let _vc = document.getElementById('victory-badge-crown'), _vd = (player.cls === 'royal') ? '' : 'none';
            if (_vc && _vc.style.display !== _vd) _vc.style.display = _vd;
            vb.title = (typeof window.__afkCastleBadgeTitle === 'function' && window.__afkCastleBadgeTitle()) || `${_lordTitle}：血盟持有${victoryCityCfg().castleName}，全商店 8 折、開放城堡`; } } }   
    { let cb = document.getElementById('classic-badge'); if (cb) cb.style.display = player.classicMode ? 'inline' : 'none'; }   
    applyAreaBackground();   
    
    
    let clsDisplayName = '';
    if (player.cls === 'knight') clsDisplayName = '騎士';
    else if (player.cls === 'mage') clsDisplayName = '法師';
    else if (player.cls === 'elf') clsDisplayName = '妖精';
    else if (player.cls === 'dark') clsDisplayName = '黑暗妖精';   
    else if (player.cls === 'illusion') clsDisplayName = '幻術士';   
    else if (player.cls === 'dragon') clsDisplayName = '龍騎士';   
    else if (player.cls === 'warrior') clsDisplayName = '戰士';   
    else if (player.cls === 'royal') clsDisplayName = '王族';   
    if(document.getElementById('st-classname')) _txt(document.getElementById('st-classname'), clsDisplayName);   
    let _nameEl = document.getElementById('st-class');
    if(_nameEl) {
        if(!window._editingName) _nameEl.innerText = player.name || '點擊取名';
        if (typeof pvpAlignmentColor === 'function') {
            _nameEl.style.color = pvpAlignmentColor(player.alignmentValue);
            _nameEl.style.textShadow = '0 0 6px rgba(0,0,0,.75)';
        }
    }

    
    let bgImageName = player.avatar || clsDisplayName;
    document.getElementById('status-panel').style.backgroundImage = `url('assets/character/${bgImageName}.webp')`;
    document.getElementById('status-panel').classList.add('bg-top'); 

    _txt(document.getElementById('st-ac'), Math.round(Number(player.d.ac) || 0));   
    _txt(document.getElementById('st-mr'), player.d.mr);
    _txt(document.getElementById('st-gold'), player.gold.toLocaleString());
    
    _txt(document.getElementById('txt-hp'), `${Math.floor(player.hp)}/${Math.floor(player.mhp)}`);
    document.getElementById('bar-hp').style.width = `${Math.max(0, (player.hp/player.mhp)*100)}%`;
    _txt(document.getElementById('txt-mp'), `${Math.floor(player.mp)}/${Math.floor(player.mmp)}`);
    document.getElementById('bar-mp').style.width = `${Math.max(0, (player.mp/player.mmp)*100)}%`;
    
    { let _mh = document.getElementById('mv-hp-fill'); if (_mh) {
        _mh.style.width = `${Math.max(0, (player.hp/player.mhp)*100)}%`;
        _txt(document.getElementById('mv-hp-txt'), `${Math.floor(player.hp)}/${Math.floor(player.mhp)}`);
        document.getElementById('mv-mp-fill').style.width = `${Math.max(0, (player.mp/player.mmp)*100)}%`;
        _txt(document.getElementById('mv-mp-txt'), `${Math.floor(player.mp)}/${Math.floor(player.mmp)}`);
    } }
    
    let nxtE = getExpReq(player.lv);
    let pct = player.lv >= (typeof window.__afkLvCap === 'function' ? window.__afkLvCap(player) : 100) ? 100 :     (nxtE > 0 && isFinite(nxtE) ? (player.exp / nxtE) * 100 : 0);
    _txt(document.getElementById('txt-exp'), `${pct.toFixed(2)}%`);
    document.getElementById('bar-exp').style.width = `${Math.min(100, pct)}%`;
    try { if (typeof renderSquadPanel === 'function') renderSquadPanel(); } catch (e) {}   

    if (_respec) {   
        let _b = createBase[player.cls];
        ['str','dex','con','int','wis','cha'].forEach(s => { let el = document.getElementById('dt-'+s); if (el) _txt(el, _b[s] + _respec.draft[s]); });
    } else {
        _txt(document.getElementById('dt-str'), player.d.str);
        _txt(document.getElementById('dt-dex'), player.d.dex);
        _txt(document.getElementById('dt-con'), player.d.con);
        _txt(document.getElementById('dt-int'), player.d.int);
        _txt(document.getElementById('dt-wis'), player.d.wis);
        if(document.getElementById('dt-cha')) _txt(document.getElementById('dt-cha'), player.d.cha);
    }
    
    const sign = v => formatBonus(Math.round(Number(v) || 0));   
    
    let _ed = player.d.extraDmg || 0, _eh = player.d.extraHit || 0;
    
    _txt(document.getElementById('dt-mdmg'), sign(player.d.meleeDmg + _ed));
    _txt(document.getElementById('dt-mhit'), sign(player.d.meleeHit + _eh));
    _txt(document.getElementById('dt-mcrit-p'), `${formatStatNumber(player.d.meleeCrit)}%`);
    { let _el = document.getElementById('dt-mcritdmg'); if (_el) _txt(_el, `${formatStatNumber(player.d.meleeCritDmg || 0)}%`); }
    
    _txt(document.getElementById('dt-rdmg'), sign(player.d.rangedDmg + _ed));
    _txt(document.getElementById('dt-rhit'), sign(player.d.rangedHit + _eh));
    _txt(document.getElementById('dt-rcrit'), `${formatStatNumber(player.d.rangedCrit)}%`);
    { let _el = document.getElementById('dt-rcritdmg'); if (_el) _txt(_el, `${formatStatNumber(player.d.rangedCritDmg || 0)}%`); }
    
    _txt(document.getElementById('dt-edmg'), sign(_ed));
    _txt(document.getElementById('dt-ehit'), sign(_eh));
    
    let _wpnRanged = !!(player.eq.wpn && DB.items[player.eq.wpn.id] && DB.items[player.eq.wpn.id].ranged === true);
    
    if (_wpnRanged !== _uiRng || performance.now() - _uiRngAt > 1000) {
    _uiRng = _wpnRanged; _uiRngAt = performance.now();
    document.querySelectorAll('[data-grp]').forEach(e => { let g = e.dataset.grp; if (g === 'melee') e.classList.toggle('row-hidden', _wpnRanged); else if (g === 'ranged') e.classList.toggle('row-hidden', !_wpnRanged); else if (g === 'extra') e.classList.add('row-hidden'); });
    }
    
    _txt(document.getElementById('dt-mgdmg'), sign(player.d.magicDmg));
    _txt(document.getElementById('dt-sp'), sign(player.d.extraMp));
    _txt(document.getElementById('dt-mhit-mag'), sign(player.d.magicHit));
    _txt(document.getElementById('dt-mcrit'), `${formatStatNumber(player.d.magicCrit)}%`);
    { let _el = document.getElementById('dt-mgcritdmg'); if (_el) _txt(_el, `${formatStatNumber(player.d.magicCritDmg || 0)}%`); }
    _txt(document.getElementById('dt-mpreduce'), `${formatStatNumber(player.d.mpReduce)}%`);
	if(document.getElementById('dt-mpr')) _txt(document.getElementById('dt-mpr'), formatBonus(player.d.mpR));
	if(document.getElementById('dt-hpr') && !window.__afkHealStat) _txt(document.getElementById('dt-hpr'), formatBonus(player.d.hpR || 0));   
    _txt(document.getElementById('dt-er'), `${formatStatNumber(Math.min(window.__afkEvadeCap || 100, effResistPct(player.d.er)))}%`);     
    _txt(document.getElementById('dt-dr'), formatStatNumber(Math.round(Number(player.d.dr) || 0)));
    { let _attackSec = (typeof playerAttackIntervalTicks === 'function')
            ? playerAttackIntervalTicks(false) / 10
            : Math.max(0.1, Number(player.d.aspd) || 0.1);
      _txt(document.getElementById('dt-spd'), `${_attackSec.toFixed(2)}s`); }
    { let _potionPct = (typeof getConPotionPct === 'function' ? getConPotionPct(player.d.con || 0) : 0);
      try { _potionPct += (typeof dollFieldVal === 'function' ? dollFieldVal('potionBonus') : 0) + (typeof playerEquipPotionBonusPct === 'function' ? playerEquipPotionBonusPct() : 0) + (player._miscPotionBonus || 0); } catch (e) {}
      let _el = document.getElementById('dt-potion'); if (_el) _txt(_el, `${formatStatNumber(_potionPct)}%`);
      _el = document.getElementById('dt-movespeed'); if (_el) _txt(_el, `${typeof playerEffectiveMoveSpeedPct === 'function' ? playerEffectiveMoveSpeedPct() : 100 + (player.d.moveSpeedPct || 0)}%`);
      _el = document.getElementById('dt-mpkill'); if (_el) { let _mpIv = (typeof wisMpRegenIntervalTicks === 'function' ? wisMpRegenIntervalTicks(player.d.wis || 0) : 160); _txt(_el, `${_mpIv / 10}秒`); }
      _el = document.getElementById('dt-mr'); if (_el) _txt(_el, formatStatNumber(player.d.mr || 0));
      _el = document.getElementById('dt-resnone'); if (_el) _txt(_el, Math.round(player.d.resNone || 0)); }
    if(document.getElementById('dt-resfire')) {
        _txt(document.getElementById('dt-resfire'), Math.round(player.d.resFire  || 0));
        _txt(document.getElementById('dt-reswater'), Math.round(player.d.resWater || 0));
        _txt(document.getElementById('dt-reswind'), Math.round(player.d.resWind  || 0));
        _txt(document.getElementById('dt-researth'), Math.round(player.d.resEarth || 0));
    }
    
    renderStatusEffects();
    
    {   
        let _respecOn = !!_respec;
        let _editing = _respecOn || (player.bonus || 0) > 0;
        let _ptsLeft = _respecOn ? respecPtsLeft() : (player.bonus || 0);
        Array.from(document.getElementsByClassName('alloc-plus')).forEach(el => el.classList.toggle('hidden', !_editing));
        Array.from(document.getElementsByClassName('alloc-minus')).forEach(el => el.classList.toggle('hidden', !_respecOn));   
        let _tabStats = document.getElementById('tab-stats'); if (_tabStats) _tabStats.classList.toggle('is-respec', _respecOn);
        let _bar = document.getElementById('alloc-edit-bar');
        if (_bar) {
            _bar.classList.toggle('hidden', !_respecOn);   
            let _lbl = document.getElementById('alloc-bar-label'); if (_lbl) { _lbl.textContent = _ptsLeft; _lbl.title = `剩餘配點：${_ptsLeft}`; }
            let _hint = document.getElementById('alloc-bar-hint'); if (_hint) _hint.classList.toggle('hidden', !_respecOn);
            let _cf = document.getElementById('alloc-confirm-btn'); if (_cf) _cf.classList.toggle('hidden', !_respecOn);
            let _cc = document.getElementById('alloc-cancel-btn'); if (_cc) _cc.classList.toggle('hidden', !_respecOn);
        }
    }
    updateSummonLock();   
}
