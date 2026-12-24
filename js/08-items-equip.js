

const RELIC_EGG_PETS = {
    cursedegg:   { pet: '\u8a5b\u5492\u8725\u8734', aura: '\u8a5b\u5492' },
    doomegg:     { pet: '\u5384\u904b\u8725\u8734', aura: '\u5384\u904b' },
    doomsdayegg: { pet: '\u7834\u6ec5\u8725\u8734', aura: '\u7834\u6ec5' },
    calamityegg: { pet: '\u707d\u5384\u8725\u8734', aura: '\u707d\u5384' }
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
            ? `<span class="sys-drop-rare sys-drop-${_rare}">\u2726 ${getItemFullName(itemInfo)}</span>`
            : `<span class="font-bold">${getItemFullName(itemInfo)}</span>`;
        
        if (_lootMobInfo) {
            let _mc = (typeof getMobColor === 'function') ? getMobColor(_lootMobInfo.lv) : '';
            logSys(`<span class="sys-item-gain"><span class="${_mc}">${_lootMobInfo.n}</span> \u7d66\u4f60 ${_nameHtml} \u3002</span>`, _rare);
        } else {
            logSys(`<span class="sys-item-gain">\u7372\u5f97\u7269\u54c1: ${_nameHtml}</span>`, _rare);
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
    if (!silent) logSys(`<span class="c-sherine font-bold">\u2726 \u7372\u5f97\u5e2d\u7433\u907a\u9ab8\uff1a${getItemFullName(itemInfo)}\uff01</span>`);
    renderTabs();
    if (typeof auditTrackGain === 'function') auditTrackGain(itemInfo);
    return itemInfo;
}





const ATTR_AFFIX = {
    fr1: { n: '\u706b\u4e4b',     ele: 'fire',  tier: 1, dmg: 1, mp: 1 },
    fr2: { n: '\u7206\u708e',     ele: 'fire',  tier: 2, dmg: 3, mp: 3 },
    fr3: { n: '\u706b\u9748',     ele: 'fire',  tier: 3, dmg: 5, mp: 5 },
    fr4: { n: '\u8d64\u708e',     ele: 'fire',  tier: 4, dmg: 7, mp: 7 },
    fr5: { n: '\u5e15\u683c\u91cc\u5967', ele: 'fire',  tier: 5, dmg: 9, mp: 9 },
    wa1: { n: '\u6c34\u4e4b',     ele: 'water', tier: 1, dmg: 1, mp: 1 },
    wa2: { n: '\u6d77\u562f',     ele: 'water', tier: 2, dmg: 3, mp: 3 },
    wa3: { n: '\u6c34\u9748',     ele: 'water', tier: 3, dmg: 5, mp: 5 },
    wa4: { n: '\u971c\u51cd',     ele: 'water', tier: 4, dmg: 7, mp: 7 },
    wa5: { n: '\u4f0a\u5a03',     ele: 'water', tier: 5, dmg: 9, mp: 9 },
    wi1: { n: '\u98a8\u4e4b',     ele: 'wind',  tier: 1, dmg: 1, mp: 1 },
    wi2: { n: '\u66b4\u98a8',     ele: 'wind',  tier: 2, dmg: 3, mp: 3 },
    wi3: { n: '\u98a8\u9748',     ele: 'wind',  tier: 3, dmg: 5, mp: 5 },
    wi4: { n: '\u84bc\u862d',     ele: 'wind',  tier: 4, dmg: 7, mp: 7 },
    wi5: { n: '\u6c99\u54c8',     ele: 'wind',  tier: 5, dmg: 9, mp: 9 },
    ea1: { n: '\u5730\u4e4b',     ele: 'earth', tier: 1, dmg: 1, mp: 1 },
    ea2: { n: '\u5d29\u88c2',     ele: 'earth', tier: 2, dmg: 3, mp: 3 },
    ea3: { n: '\u5730\u9748',     ele: 'earth', tier: 3, dmg: 5, mp: 5 },
    ea4: { n: '\u8f1d\u5ca9',     ele: 'earth', tier: 4, dmg: 7, mp: 7 },
    ea5: { n: '\u99ac\u666e\u52d2',   ele: 'earth', tier: 5, dmg: 9, mp: 9 },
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
    
    if ((item && item.id === 'sherine_crystal') || (d && d.n === '\u5e2d\u7433\u7d50\u6676')) return 'sherine-glow-icon';
    
    if (item && item.seteff) return 'sherine-glow-icon';
    if ((item && item.id === 'wpn_manadagger') || (d && d.n === '\u9b54\u529b\u77ed\u528d')) return 'mana-glow';   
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
    return ({ eternal: '\u6c38\u6046', immortal: '\u4e0d\u673d', primordial: '\u592a\u521d' })[anc] || '\u9060\u53e4';
}
function ancColorClass(anc) {   
    return ({ eternal: 'c-eternal', immortal: 'c-immortal', primordial: 'c-primordial' })[anc] || 'c-ancient';
}

function blessName(bless) { return !bless ? '' : (bless === 'cursed' ? '\u8a5b\u5492\u7684' : '\u795d\u798f\u7684'); }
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
    if(!d) return "\u672a\u77e5\u7684\u7269\u54c1";
    let _attrMagic = getAttrMagicProc(item);
    let segs = _attrMagic ? `<span class="text-yellow-300 font-bold">${'\u2605'.repeat(_attrMagic.star)}</span> ` : '';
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
    if (player.dead) { logSys(`\u6b7b\u4ea1\u72c0\u614b\u7121\u6cd5\u4f7f\u7528\u9053\u5177\uff0c\u8acb\u5148\u5fa9\u6d3b\u3002`); return; }
    
    if (d.eff === 'panacea') {
        const STAT_CN = { str:'\u529b\u91cf', dex:'\u654f\u6377', con:'\u9ad4\u8cea', int:'\u667a\u529b', wis:'\u7cbe\u795e', cha:'\u9b45\u529b' };
        let st = d.pstat, cap = 60;
        let remainQuota = 60 - (player.panaceaUsed || 0);
        let remainStat = cap - naturalStat(st);
        if (remainQuota <= 0) { logSys(`\u842c\u80fd\u85e5\u6700\u591a\u53ea\u80fd\u4f7f\u7528 60 \u74f6\uff0c\u4f7f\u7528\u56de\u61b6\u881f\u71ed\u5f8c\u53ef\u91cd\u65b0\u4f7f\u7528\u3002`); return; }
        if (remainStat <= 0) { logSys(`${STAT_CN[st]}\u5df2\u9054\u4e0a\u9650\uff08${cap}\uff09\uff0c\u7121\u6cd5\u518d\u4f7f\u7528 ${d.n}\u3002`); return; }
        let maxN = Math.min(item.cnt, remainQuota, remainStat);
        let rawP = prompt(`\u8981\u4f7f\u7528\u5e7e\u74f6 ${d.n}\uff1f\uff08\u6301\u6709 ${item.cnt} \u74f6·${STAT_CN[st]}\u8ddd\u4e0a\u9650 ${remainStat}·\u842c\u80fd\u85e5\u5269\u9918\u984d\u5ea6 ${remainQuota} \u74f6·\u672c\u6b21\u6700\u591a ${maxN} \u74f6\uff09`, maxN);
        if (rawP === null) return;
        let nP = Math.floor(Number(rawP));
        if (!nP || nP <= 0) { logSys('\u5df2\u53d6\u6d88\u6279\u91cf\u4f7f\u7528\u3002'); return; }
        nP = Math.min(nP, maxN);
        if (!player.panacea) player.panacea = { str:0, dex:0, con:0, int:0, wis:0, cha:0 };
        player.panacea[st] = (player.panacea[st] || 0) + nP;
        player.panaceaUsed = (player.panaceaUsed || 0) + nP;
        item.cnt -= nP;
        if (item.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== item.uid);
        calcStats();
        logSys(`\u4f7f\u7528\u4e86 <span class="${d.c || 'text-pink-300'} font-bold">${d.n}</span> ×${nP}\uff0c${STAT_CN[st]} \u6c38\u4e45 +${nP}\uff01\uff08\u842c\u80fd\u85e5\u5df2\u4f7f\u7528 ${player.panaceaUsed}/60\uff09`);
        renderTabs(); updateUI(); saveGame();
        if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal();
        return;
    }
    if (d.eff !== 'expsoul') return;
    let raw = prompt(`\u8981\u4f7f\u7528\u5e7e\u500b ${d.n}\uff1f\uff08\u6301\u6709 ${item.cnt} \u500b·\u6bcf\u500b +${(d.expGain || 1000000).toLocaleString()} \u7d93\u9a57\uff09`, item.cnt);
    if (raw === null) return;
    let n = Math.floor(Number(raw));
    if (!n || n <= 0) { logSys('\u5df2\u53d6\u6d88\u6279\u91cf\u4f7f\u7528\u3002'); return; }
    n = Math.min(n, item.cnt);
    let _xp = (d.expGain || 1000000) * n;
    player.exp += _xp;
    checkLvUp();
    item.cnt -= n;
    if (item.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== item.uid);
    logSys(`\u4f7f\u7528\u4e86 <span class="${d.c || 'text-sky-300'} font-bold">${d.n}</span> ×${n}\uff0c\u7372\u5f97 <span class="text-yellow-300 font-bold">${_xp.toLocaleString()}</span> \u9ede\u7d93\u9a57\u503c\uff01`);
    renderTabs(); updateUI(); saveGame();
    if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal();
}
function skillBookIssue(skId) {
    const sd=DB.skills[skId];
    if(!sd)return '\u9019\u672c\u66f8\u7f3a\u5c11\u5c0d\u61c9\u7684\u6280\u80fd\u3002';
    const level=skillReqLv(sd,skId);
    if(level===undefined)return `\u4f60\u7684\u8077\u696d\u7121\u6cd5\u5b78\u7fd2\u300c${sd.n}\u300d\u3002`;
    if(player.lv<level)return `\u7b49\u7d1a\u4e0d\u8db3\uff0c\u9700\u8981\u7b49\u7d1a ${level} \u624d\u80fd\u5b78\u7fd2\u300c${sd.n}\u300d\u3002`;
    if(sd.reqEle && player.elfEle!==sd.reqEle)return `\u5c6c\u6027\u4e0d\u7b26\uff0c\u7121\u6cd5\u5b78\u7fd2\u300c${sd.n}\u300d\u3002`;
    if(sd.reqEleAny&&!player.elfEle)return `\u5c1a\u672a\u9078\u64c7\u5c6c\u6027\uff0c\u7121\u6cd5\u5b78\u7fd2\u300c${sd.n}\u300d\u3002`;
    return player.skills.includes(skId)?'\u4f60\u5df2\u7d93\u5b78\u904e\u9019\u500b\u6280\u80fd\u4e86\u3002':'';
}
function useItem(u, silent = false, keepModal = false) {   
    let item = player.inv.find(i => i.uid === u);
    if (!item) return;
    if (player.dead) { if (!silent) logSys(`\u6b7b\u4ea1\u72c0\u614b\u7121\u6cd5\u4f7f\u7528\u9053\u5177\uff0c\u8acb\u5148\u5fa9\u6d3b\u3002`); return; }   
    if (inAbsBarrier()) { if(!silent) logSys('\u7d55\u5c0d\u5c4f\u969c\u671f\u9593\u8207\u4e16\u754c\u9694\u7d55\uff0c\u7121\u6cd5\u4f7f\u7528\u85e5\u6c34\u8207\u9053\u5177\u3002'); return; }   
    if (item.id === 'scroll_revive') { if(!silent) logSys(`\u5fa9\u6d3b\u5377\u8ef8\u7121\u6cd5\u5f9e\u9053\u5177\u6b04\u4f7f\u7528\uff0c\u6b7b\u4ea1\u6642\u53ef\u65bc\u756b\u9762\u4e0b\u65b9\u9ede\u9078\u300e\u539f\u5730\u5fa9\u6d3b\u300f\u3002`); return; }
    let d = DB.items[item.id];
    const recallIds=window.GiranAtlasData?.itemIds;
    if(recallIds && item.id===recallIds[40079]){
        if(mapState.current.startsWith('town_') || !returnToTown())return;
        consume(item);updateUI();saveGame();return;
    }
    if (!d) return;
    if (d.noUse) { if(!silent) logSys(`\u6b64\u7269\u54c1\u7121\u6cd5\u76f4\u63a5\u4f7f\u7528\u3002`); return; }

    
    if (d.eff === 'expsoul') {
        if (silent) return;   
        let _xp = d.expGain || 1000000;
        player.exp += _xp;
        checkLvUp();
        consume(item);
        logSys(`\u4f7f\u7528\u4e86 <span class="${d.c || 'text-sky-300'} font-bold">${d.n}</span>\uff0c\u7372\u5f97 <span class="text-yellow-300 font-bold">${_xp.toLocaleString()}</span> \u9ede\u7d93\u9a57\u503c\uff01`);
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
        if (!DB.items[_passId]) { logSys('<span class="text-red-400">\u89e3\u5c01\u5931\u6557\uff1a\u627e\u4e0d\u5230\u5c0d\u61c9\u7684\u50b3\u9001\u7b26\u3002</span>'); return; }
        item.cnt--; if (item.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== item.uid);
        gainItem(_passId, 1);
        logSys(`<span class="text-amber-300 font-bold">\u5c01\u5370\u89e3\u9664\uff01</span>\u4f60\u7372\u5f97\u4e86 <span class="text-amber-300 font-bold">${DB.items[_passId].n}</span>\uff0c\u651c\u5e36\u5728\u8eab\u4e0a\u5373\u53ef\u9032\u5165\u5c0d\u61c9\u6a13\u5c64\u3002`);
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
        if (typeof petUseCursedEgg === 'function') petUseCursedEgg(item, _eggPet.pet, `<span class="text-purple-300 font-bold">\u86cb\u6bbc\u5728${_eggPet.aura}\u7684\u6c23\u606f\u4e2d\u788e\u88c2\u2026\u2026</span>`);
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
            logSys(`<span class="c-legend font-bold">\u9748\u9b42\u4e4b\u7403\u8207${powerlessName}\u767c\u51fa\u5f37\u70c8\u7684\u9280\u8272\u5149\u8292\uff01</span><span class="text-amber-200">\u4f60\u7372\u5f97\u4e86 ${_tEn>0?('+'+_tEn+' '):''}${resultName}${_seteff ? `\uff08<span class="c-sherine font-bold">${_seteff}</span>\uff09` : ''}\uff01</span>`);
            renderTabs(); updateUI(); saveGame();
            if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal();
            return true;
        };
        let hasBaless = player.inv.some(i => i.id === 'wpn_powerless_baless' && i.cnt > 0);
        let hasBaph = player.inv.some(i => i.id === 'wpn_powerless_baphomet' && i.cnt > 0);
        if (!hasBaless && !hasBaph) { logSys('<span class="text-slate-300">\u9748\u9b42\u4e4b\u7403\u767c\u51fa\u5fae\u5f31\u7684\u5149\u8292\uff0c\u4ec0\u9ebc\u4e8b\u90fd\u6c92\u767c\u751f\u3002</span>'); return; }
        if (hasBaless && hasBaph) {
            let pickBaless = confirm('\u9748\u9b42\u4e4b\u7403\u540c\u6642\u611f\u61c9\u5230\u5169\u628a\u5931\u53bb\u9b54\u529b\u7684\u9b54\u6756\uff0c\u53ea\u80fd\u559a\u56de\u4e00\u628a\u3002\n\n\u3010\u78ba\u5b9a\u3011\uff1d\u5df4\u5217\u65af\u9b54\u6756\n\u3010\u53d6\u6d88\u3011\uff1d\u5df4\u98a8\u7279\u9b54\u6756');
            if (pickBaless) _restore('wpn_powerless_baless', 'wpn_baless', '\u5df4\u5217\u65af\u9b54\u6756', '\u5931\u53bb\u9b54\u529b\u7684\u5df4\u5217\u65af\u9b54\u6756');
            else _restore('wpn_powerless_baphomet', 'wpn_baphomet_wand', '\u5df4\u98a8\u7279\u9b54\u6756', '\u5931\u53bb\u9b54\u529b\u7684\u5df4\u98a8\u7279\u9b54\u6756');
            return;
        }
        if (hasBaless) _restore('wpn_powerless_baless', 'wpn_baless', '\u5df4\u5217\u65af\u9b54\u6756', '\u5931\u53bb\u9b54\u529b\u7684\u5df4\u5217\u65af\u9b54\u6756');
        else _restore('wpn_powerless_baphomet', 'wpn_baphomet_wand', '\u5df4\u98a8\u7279\u9b54\u6756', '\u5931\u53bb\u9b54\u529b\u7684\u5df4\u98a8\u7279\u9b54\u6756');
        return;
    }

    if (d.type === 'pot' || d.eff === 'poly' || d.eff === 'reset' || d.eff === 'magicbarrier' || d.eff === 'teleport_scroll' || d.eff === 'panacea') {   
        
        if (!reqAllowsClass(d, player.cls)) {
            if (!silent) logSys(`\u7121\u6cd5\u4f7f\u7528 ${d.n}\uff0c\u8077\u696d\u4e0d\u7b26\u3002`);
            return;
        }
        
        
        if ((item.id.includes('potion_heal') || item.id === 'potion_strong' || item.id === 'potion_ult' || item.id === 'new_item_141')
            && typeof pvpArenaPotionBlocked === 'function' && pvpArenaPotionBlocked()) {
            if (!silent) logSys('<span class="text-slate-300">\u2694\ufe0f \u6c7a\u9b25\u4e2d\u96d9\u65b9\u90fd\u4e0d\u80fd\u4f7f\u7528\u6cbb\u7652\u85e5\u6c34\u3002</span>');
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
            if(!silent)   logSys(`\u98f2\u7528 ${d.n}\uff0c\u6062\u5fa9 ${h} HP\u3002`);
        } else if (item.id === 'new_item_141') {
            
            if (silent) return;
            if (player.cds.pot > 0) return;
            let h = 44 + Math.floor(Math.random() * (107 - 44 + 1));
            if (hasMastery('k_survive')) h = Math.floor(h * 1.25);   
            player.hp = Math.min(player.mhp, player.hp + h);
            player.cds.pot = 1;
            logSys(`\u98df\u7528 ${d.n}\uff0c\u6062\u5fa9 ${h} HP\u3002`);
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
            if(!silent) logSys(`\u4f7f\u7528\u8b8a\u5f62\u5377\u8ef8\uff0c\u8b8a\u8eab\u70ba <span class="${player.poly.c}">${player.poly.n}</span>\u3002`);
		} else if (d.eff === 'petlure') {
            
            
            
            if (silent) return;
            if (typeof petUseLureItem !== 'function' || !petUseLureItem(d, silent)) return;   
            
        } else if (d.eff === 'magicbarrier') {
            
            if ((player.magicShieldCd || 0) > 0) {
                
                if(!silent) logSys(`\u9b54\u6cd5\u5c4f\u969c\u51b7\u537b\u4e2d\uff08\u5269\u9918 ${player.magicShieldCd} \u79d2\uff09\uff0c\u7121\u6cd5\u4f7f\u7528\u9b54\u6cd5\u5377\u8ef8\u3002`);
                return;
            }
            if (player.buffs.sk_magic_shield > 0) {
                
                player.buffs.sk_magic_shield = 0;
                if(!silent) logSys(`\u53d6\u6d88\u4e86\u9b54\u6cd5\u5c4f\u969c\u72c0\u614b\u3002`);
                updateUI();
                return;
            }
            player.buffs.sk_magic_shield = 16;   
            if(!silent) logSys(`\u4f7f\u7528\u9b54\u6cd5\u5377\u8ef8\uff0c\u7372\u5f97 <span class="text-cyan-300 font-bold">\u9b54\u6cd5\u5c4f\u969c</span> \u72c0\u614b\u3002`);
            
        } else if (d.eff === 'teleport_scroll') {
            
            if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
                if (!silent) logSys('\u4f60\u76ee\u524d\u7121\u6cd5\u884c\u52d5\uff08\u77f3\u5316\uff0f\u9ebb\u75fa\uff0f\u51b0\u51cd\uff0f\u6688\u7729\uff09\uff0c\u7121\u6cd5\u4f7f\u7528\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\u3002');
                return;
            }
            
            if (KING_ROOMS[mapState.current]) { if (!silent) logSys('<span class="text-red-400">\u8ecd\u738b\u4e4b\u5ba4\u7684\u5c01\u5370\u4e4b\u529b\u58d3\u5236\u4e86\u50b3\u9001\uff0c\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\u7121\u6cd5\u751f\u6548\u3002</span>'); return; }
            
            if (prideTeleportBlocked()) { if (!silent) logSys('<span class="text-red-400">' + (state.riftRun ? '\u6642\u7a7a\u88c2\u75d5\u4e2d\u7121\u6cd5\u4f7f\u7528\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\u3002' : (state.prideRanked ? '\u6392\u540d\u6311\u6230\u4e2d\u7121\u6cd5\u4f7f\u7528\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\u3002' : '\u5728\u6b64\u6a13\u5c64\u9700\u6301\u6709\u5c0d\u61c9\u7684\u50b2\u6162\u4e4b\u5854\u652f\u914d\u7b26\u624d\u80fd\u4f7f\u7528\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\u3002')) + '</span>'); return; }
            
            if (state.oblivion) { if (!silent) logSys('<span class="text-red-400">\u907a\u5fd8\u4e4b\u5cf6\u7684\u8ff7\u9727\u58d3\u5236\u4e86\u50b3\u9001\uff0c\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\u7121\u6cd5\u751f\u6548\u3002</span>'); return; }
            
            if (state.antharas) { if (!silent) logSys('<span class="text-red-400">\u4fb5\u8755\u7684\u9f8d\u6c23\u58d3\u5236\u4e86\u50b3\u9001\uff0c\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\u7121\u6cd5\u751f\u6548\u3002</span>'); return; }
            return GiranBookmarks.randomScroll(item,silent,()=>{
                consume(item);calcStats();updateUI();
                const modal=document.getElementById('item-modal');
                if(!silent&&!keepModal&&modal.dataset.itemUid===String(u)&&!modal.classList.contains('hidden'))closeModal();
            });
        } else if (d.eff === 'panacea') {
            const STAT_CN = { str:'\u529b\u91cf', dex:'\u654f\u6377', con:'\u9ad4\u8cea', int:'\u667a\u529b', wis:'\u7cbe\u795e', cha:'\u9b45\u529b' };
            let st = d.pstat, cap = 60;
            
            if ((player.panaceaUsed || 0) >= 60) { if(!silent) logSys(`\u842c\u80fd\u85e5\u6700\u591a\u53ea\u80fd\u4f7f\u7528 60 \u74f6\uff0c\u4f7f\u7528\u56de\u61b6\u881f\u71ed\u5f8c\u53ef\u91cd\u65b0\u4f7f\u7528\u3002`); return; }   
            if (naturalStat(st) >= cap) { if(!silent) logSys(`${STAT_CN[st]}\u5df2\u9054\u4e0a\u9650\uff08${cap}\uff09\uff0c\u7121\u6cd5\u518d\u4f7f\u7528 ${d.n}\u3002`); return; }
            if (!player.panacea) player.panacea = { str:0, dex:0, con:0, int:0, wis:0, cha:0 };
            player.panacea[st] = (player.panacea[st] || 0) + 1;
            player.panaceaUsed = (player.panaceaUsed || 0) + 1;
            if(!silent) logSys(`\u4f7f\u7528\u4e86 ${d.n}\uff0c${STAT_CN[st]} \u6c38\u4e45 +1\uff01\uff08\u842c\u80fd\u85e5\u5df2\u4f7f\u7528 ${player.panaceaUsed}/60\uff09`);
            
        } else if (d.eff === 'reset') {
            startRespec(); return;   
        } else {
            player.buffs[d.eff] = d.dur;
            if(!silent) logSys(`\u4f7f\u7528\u4e86 ${d.n}\u3002`);
        }
        consume(item);
        calcStats();
    } else if (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') {
        equipItem(item);
    
    
    
    } else if (d.type === 'skillbk') {
        const issue=skillBookIssue(d.sk);
        if(!issue) {
            player.skills.push(d.sk);
            logSys(`\u5b78\u7fd2\u4e86\u6280\u80fd: <span class="text-cyan-300">${DB.skills[d.sk].n}</span>`);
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


const DARK_LOADUP = ['\u92fc\u9435\u982d\u76d4','\u92fc\u9435\u91d1\u5c6c\u76d4\u7532','\u9a0e\u58eb\u9762\u7532','\u9752\u9285\u76d4\u7532','\u92fc\u9435\u76fe\u724c'];

const DARK_BLOCK = [
    '\u85e4\u7532','\u76ae\u7532','\u6b7b\u4ea1\u9a0e\u58eb\u76d4\u7532','\u91d1\u5c6c\u76d4\u7532','\u514b\u7279\u76d4\u7532',
    '\u6b7b\u4ea1\u9a0e\u58eb\u9577\u9774','\u514b\u7279\u9577\u9774','\u9ed1\u9577\u8005\u6dbc\u978b',
    '\u6cd5\u5e2b\u9577\u888d','\u9ed1\u9577\u8005\u9577\u888d',
    '\u897f\u746a\u4e4b\u5e3d','\u99ac\u5eab\u723e\u4e4b\u5e3d','\u5df4\u571f\u745f\u4e4b\u5e3d','\u5361\u58eb\u67cf\u4e4b\u5e3d','\u6cd5\u5e2b\u4e4b\u5e3d','\u7d05\u9a0e\u58eb\u982d\u5dfe',
    '\u529b\u91cf\u9b54\u6cd5\u982d\u76d4','\u654f\u6377\u9b54\u6cd5\u982d\u76d4','\u6cbb\u7652\u9b54\u6cd5\u982d\u76d4','\u7cbe\u9748\u9ad4\u8cea\u982d\u76d4','\u7cbe\u9748\u654f\u6377\u982d\u76d4','\u827e\u723e\u7a46\u7684\u795d\u798f','\u6b7b\u4ea1\u9a0e\u58eb\u982d\u76d4','\u514b\u7279\u982d\u76d4',
    '\u4fdd\u8b77\u8005\u624b\u5957','\u6b7b\u4ea1\u9a0e\u58eb\u624b\u5957','\u514b\u7279\u624b\u5957','\u6c34\u6676\u624b\u5957',
    '\u746a\u90a3\u6597\u7bf7',
    '\u9280\u9a0e\u58eb\u4e4b\u76fe','\u7d05\u9a0e\u58eb\u4e4b\u76fe','\u9b54\u6cd5\u80fd\u91cf\u4e4b\u66f8','\u5854\u76fe',
    '\u7cbe\u9748T\u6064',
    '\u795e\u5b98\u982d\u98fe','\u795e\u5b98\u6cd5\u888d','\u795e\u5b98\u9577\u9774','\u795e\u5b98\u6597\u7bf7','\u795e\u5b98\u624b\u5957',   
    '\u5de8\u87fb\u5973\u7687\u7684\u91d1\u7fc5\u8180'   
];
function darkEquipOk(d, id) {
    if (!d) return false;
    if (d.type === 'wpn') {
        if (d.isArrow) return true;
        if (id === 'wpn_siruge') return false;                          
        if (id === 'wpn_demon_sword_hidden') return false;              
        if (typeof d.req === 'string' && d.req !== 'all' && d.req.split(',').includes('dark')) return true;    
        let tags = getWeaponTags(id);
        if (tags.includes('\u5315\u9996') || tags.includes('\u55ae\u624b\u528d') || tags.includes('\u92fc\u722a') || tags.includes('\u96d9\u5200') || tags.includes('\u6b66\u58eb\u5200')) return true;   
        if (d.isBow) {
            
            
            
            return typeof d.req === 'string' && d.req !== 'all' && d.req.split(',').includes('dark');
        }
        return false;                                                   
    }
    let nm = d.n || '';
    if (DARK_LOADUP.includes(nm)) return false;   
    if (DARK_BLOCK.includes(nm)) return false;
    if (nm === '\u6c34\u6676\u76d4\u7532') return true;                                 
    return reqAllowsClass(d, 'elf') || reqAllowsClass(d, 'dark');   
}

const ILLUSION_WHITELIST = new Set([
    '\u9ed1\u6cd5\u5e2b\u9805\u934a','\u857e\u96c5\u9805\u934a','\u6cd5\u4ee4\u8ecd\u738b\u4e4b\u934a','\u51a5\u6cd5\u8ecd\u738b\u4e4b\u6212','\u53e4\u8001\u7684\u76ae\u76d4\u7532','\u93c8\u7532','\u6297\u9b54\u6cd5\u93c8\u7532','\u9c57\u7532','\u9ed1\u9577\u8005\u6dbc\u978b','\u9ed1\u6697\u68f2\u6797\u8005\u9577\u9774','\u795e\u5b98\u9577\u9774',
    '\u795e\u5b98\u982d\u98fe','\u9280\u5149\u6597\u7bf7','\u5de8\u87fb\u5973\u7687\u7684\u9280\u7fc5\u8180','\u795e\u5b98\u6597\u7bf7','\u99ac\u6606\u65af\u6597\u7bf7','\u6c34\u6676\u624b\u5957','\u795e\u5b98\u624b\u5957','\u8155\u7532','\u6297\u9b54\u6cd5\u982d\u76d4',
    '\u7cbe\u9748\u76ae\u76d4','\u53e4\u8001\u7684\u9577\u888d','\u5deb\u5996\u6597\u7bf7','\u9ed1\u9577\u8005\u9577\u888d','\u795e\u5b98\u6cd5\u888d','\u62c9\u65af\u5854\u5df4\u5fb7\u9577\u888d','\u559a\u7378\u5e2b\u9577\u888d','\u9ed1\u6cd5\u5e2b\u9577\u888d','\u857e\u96c5\u9577\u888d','\u4f0a\u5a03\u4e4b\u76fe',
    '\u9ab7\u9acf\u76fe\u724c','\u795e\u5b98\u9b54\u6cd5\u66f8','\u9b54\u6cd5\u80fd\u91cf\u4e4b\u66f8','\u9280\u91d8\u76ae\u76fe','\u6885\u675c\u838e\u76fe\u724c','\u5e7b\u8c61\u773c\u9b54\u7684\u5fc3\u773c','\u76ae\u76fe\u724c','\u6728\u76fe','\u5c0f\u76fe\u724c','\u963f\u514b\u6d77\u76fe\u724c',
    '\u60e1\u9b54\u65a7\u982d','\u725b\u4eba\u65a7\u982d','\u5de8\u65a7','\u72c2\u6230\u58eb\u65a7','\u6230\u65a7','\u4f8f\u5112\u9435\u65a7','\u9280\u65a7','\u6230\u9318','\u6d41\u661f\u9318','\u6728\u68d2',
    '\u5f17\u840a\u723e','\u91d8\u9318','\u4e9e\u9023','\u65a7','\u529b\u91cf\u9b54\u6cd5\u6756','\u795e\u5b98\u9b54\u6756','\u7d05\u6c34\u6676\u9b54\u6756','\u5df4\u98a8\u7279\u9b54\u6756','\u746a\u90a3\u9b54\u6756','\u7f8e\u57fa\u9b54\u6cd5\u6756',
    '\u6a61\u6728\u9b54\u6cd5\u6756','\u51b0\u4e4b\u5973\u738b\u9b54\u6756','\u62c9\u65af\u5854\u5df4\u5fb7\u9b54\u6756','\u5deb\u8853\u9b54\u6cd5\u6756','\u5df4\u5217\u65af\u9b54\u6756','\u60e1\u9b54\u942e\u5200','\u9ed1\u6cd5\u5e2b\u4e4b\u6756','\u857e\u96c5\u9b54\u6756','\u6697\u9ed1\u5341\u5b57\u5f13','\u5341\u5b57\u5f13',
    '\u5e7d\u6697\u5341\u5b57\u5f13','\u5c24\u7c73\u5f13','\u53e4\u8001\u7684\u5f29\u69cd','\u62c9\u65af\u5854\u5df4\u5fb7\u91cd\u5341\u5b57\u5f13','\u77ed\u5f13','\u6b50\u897f\u65af\u5f13','\u7375\u4eba\u4e4b\u5f13','\u7cbe\u9748\u5f13','\u62c9\u65af\u5854\u5df4\u5fb7\u5f13','\u9ed1\u6697\u5341\u5b57\u5f13'
]);
function illusionEquipOk(d, id) {
    if (!d) return false;
    if (d.type === 'wpn' && getWeaponTags(id).includes('\u5315\u9996')) return false;   
    if (d.type === 'wpn' && ['\u55ae\u624b\u77db', '\u96d9\u624b\u77db'].includes(atkSpdFamily(id))) return false;   
    if (reqAllowsClass(d, 'illusion')) return true;   
    if (ILLUSION_WHITELIST.has(d.n || '')) return true;   
    return false;
}

const DRAGON_WHITELIST = new Set([
    '\u53e4\u8001\u7684\u9c57\u7532','\u91d1\u5c6c\u8708\u86a3\u76ae\u76d4\u7532','\u6b7b\u4ea1\u76d4\u7532','\u93c8\u7532','\u6297\u9b54\u6cd5\u93c8\u7532','\u7cbe\u9748\u93c8\u7532','\u9c57\u7532',
    '\u5df4\u5217\u65af\u9577\u9774','\u9ed1\u6697\u68f2\u6797\u8005\u9577\u9774','\u6b66\u5b98\u9577\u9774','\u5de8\u87fb\u5973\u7687\u7684\u91d1\u7fc5\u8180','\u9280\u5149\u6597\u7bf7','\u6b66\u5b98\u6597\u7bf7','\u99ac\u6606\u65af\u6597\u7bf7',
    '\u6c34\u6676\u624b\u5957','\u5df4\u862d\u5361\u624b\u5957','\u58ae\u843d\u624b\u5957','\u6b66\u5b98\u624b\u5957','\u8155\u7532','\u6297\u9b54\u6cd5\u982d\u76d4','\u5df4\u862d\u5361\u982d\u76d4','\u6b66\u5b98\u982d\u76d4','\u7cbe\u9748\u76ae\u76d4',
    '\u4f0a\u5a03\u4e4b\u76fe','\u9ab7\u9acf\u76fe\u724c','\u6b66\u5b98\u4e4b\u76fe','\u9280\u91d8\u76ae\u76fe','\u4f8f\u5112\u5713\u76fe','\u62c9\u65af\u5854\u5df4\u5fb7\u5713\u76fe','\u5927\u76fe\u724c','\u53cd\u5c04\u4e4b\u76fe','\u6885\u675c\u838e\u76fe\u724c','\u76ae\u76fe\u724c','\u6728\u76fe','\u5c0f\u76fe\u724c','\u963f\u514b\u6d77\u76fe\u724c','\u6b7b\u4ea1\u4e4b\u76fe',
    '\u5de8\u65a7','\u72c2\u6230\u58eb\u65a7','\u6230\u65a7','\u4f8f\u5112\u9435\u65a7','\u9280\u65a7','\u6230\u9318','\u6d41\u661f\u9318','\u6728\u68d2','\u5f17\u840a\u723e','\u91d8\u9318','\u4e9e\u9023','\u65a7',
    '\u53e4\u8001\u7684\u528d','\u60e1\u9b54\u4e4b\u528d','\u9ed1\u71c4\u4e4b\u528d','\u745f\u9b6f\u57fa\u4e4b\u528d','\u514b\u7279\u4e4b\u528d','\u9ed1\u6697\u4e4b\u528d','\u7d30\u528d','\u5927\u99ac\u58eb\u9769\u5200','\u6b66\u58eb\u5200','\u62c9\u65af\u5854\u5df4\u5fb7\u9577\u528d','\u4fb5\u7565\u8005\u4e4b\u528d','\u7cbe\u9748\u77ed\u528d','\u5f4e\u5200','\u9577\u528d','\u7d05\u9a0e\u58eb\u4e4b\u528d','\u9280\u9577\u528d','\u5c0f\u4f8f\u5112\u77ed\u528d','\u9280\u528d','\u5967\u91cc\u54c8\u9b6f\u6839\u7684\u528d\u8eab','\u6b50\u897f\u65af\u77ed\u528d','\u9396\u5b50\u7532\u7834\u58de\u8005','\u95ca\u528d','\u9577\u528d\u7684\u528d\u8eab','\u77ed\u528d\u7684\u528d\u8eab',
    '\u5c60\u9f8d\u528d','\u53e4\u8001\u7684\u5de8\u528d','\u9a0e\u58eb\u8303\u5fb7\u4e4b\u528d','\u5fa9\u4ec7\u4e4b\u528d','\u5de8\u528d','\u6b66\u5b98\u96d9\u624b\u528d','\u96d9\u624b\u528d','\u8840\u8272\u5de8\u528d'
]);
function dragonEquipOk(d, id) {
    if (!d) return false;
    if (d.type === 'wpn' && getWeaponTags(id).includes('\u5315\u9996')) return false;   
    if (d.type === 'wpn' && ['\u55ae\u624b\u77db', '\u96d9\u624b\u77db'].includes(atkSpdFamily(id))) return false;   
    if (reqAllowsClass(d, 'dragon')) return true;   
    if (DRAGON_WHITELIST.has(d.n || '')) return true;   
    return false;
}


function reqAllowsClass(d, cls) {
    if (!d || !d.req || d.req === 'all') return true;
    return typeof d.req === 'string' && d.req.split(',').includes(cls);
}


const WARRIOR_WHITELIST = new Set([
    '\u52c7\u6562\u76ae\u5e36','\u53e4\u8001\u7684\u91d1\u5c6c\u76d4\u7532','\u5df4\u98a8\u7279\u76d4\u7532','\u91d1\u5c6c\u8708\u86a3\u76ae\u76d4\u7532','\u5df4\u862d\u5361\u76d4\u7532','\u6b7b\u4ea1\u76d4\u7532','\u514b\u7279\u76d4\u7532','\u91d1\u5c6c\u76d4\u7532','\u92fc\u9435\u91d1\u5c6c\u76d4\u7532','\u6b7b\u4ea1\u9a0e\u58eb\u76d4\u7532','\u6b66\u5b98\u8b77\u93a7','\u76ae\u7532','\u85e4\u7532','\u9752\u9285\u76d4\u7532','\u7cbe\u9748\u91d1\u5c6c\u76d4\u7532','\u93c8\u7532','\u6297\u9b54\u6cd5\u93c8\u7532','\u7cbe\u9748\u93c8\u7532','\u7cbe\u9748\u8b77\u80f8\u91d1\u5c6c\u677f','\u9c57\u7532','\u6b50\u897f\u65af\u93c8\u7532','\u5c0f\u85e4\u7532',
    '\u514b\u7279\u9577\u9774','\u6b7b\u4ea1\u9a0e\u58eb\u9577\u9774','\u5df4\u5217\u65af\u9577\u9774','\u9ed1\u6697\u68f2\u6797\u8005\u9577\u9774','\u6b66\u5b98\u9577\u9774','\u5de8\u87fb\u5973\u7687\u7684\u91d1\u7fc5\u8180',
    '\u6c34\u6676\u624b\u5957','\u5df4\u862d\u5361\u624b\u5957','\u514b\u7279\u624b\u5957','\u6b7b\u4ea1\u9a0e\u58eb\u624b\u5957','\u6b66\u5b98\u624b\u5957','\u8155\u7532','\u5b88\u8b77\u8005\u81c2\u7532','\u9ad4\u529b\u81c2\u7532',
    '\u9a0e\u58eb\u9762\u7532','\u92fc\u9435\u982d\u76d4','\u514b\u7279\u982d\u76d4','\u6b7b\u4ea1\u9a0e\u58eb\u982d\u76d4','\u5df4\u862d\u5361\u982d\u76d4','\u6b66\u5b98\u982d\u76d4','\u6cbb\u7652\u9b54\u6cd5\u982d\u76d4','\u654f\u6377\u9b54\u6cd5\u982d\u76d4','\u529b\u91cf\u9b54\u6cd5\u982d\u76d4'
]);

const WARRIOR_WEAPON_WHITELIST = new Set([
    '\u53e4\u4ee3\u795e\u4e4b\u69cd','\u6df1\u7d05\u9577\u77db','\u8c9d\u5361\u5408\u91d1','\u9732\u897f\u9318','\u6cd5\u4e18','\u5409\u85a9','\u95ca\u77db','\u62c9\u65af\u5854\u5df4\u5fb7\u77db',
    '\u8986\u4e0a\u5967\u91cc\u54c8\u9b6f\u6839\u7684\u89d2','\u7cbe\u9748\u4e4b\u77db','\u5e15\u63d0\u68ee','\u69cd','\u8986\u4e0a\u7c73\u7d22\u8389\u7684\u89d2','\u4e09\u53c9\u621f','\u6b50\u897f\u65af\u4e4b\u77db','\u6f58\u7684\u89d2'
]);
function warriorEquipOk(d, id) {
    if (!d) return false;
    if (d.type === 'wpn') {
        if (d.isArrow) return false;                                                   
        let tags = getWeaponTags(id);
        if (tags.includes('\u55ae\u624b\u920d\u5668') || tags.includes('\u96d9\u624b\u920d\u5668')) return true;        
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
    '\u51a5\u6cd5\u8ecd\u738b\u4e4b\u6212',
    '\u5c0f\u85e4\u7532','\u6b50\u897f\u65af\u93c8\u7532','\u9c57\u7532','\u7cbe\u9748\u8b77\u80f8\u91d1\u5c6c\u677f','\u7cbe\u9748\u93c8\u7532','\u6297\u9b54\u6cd5\u93c8\u7532','\u93c8\u7532','\u9752\u9285\u76d4\u7532','\u85e4\u7532','\u76ae\u7532','\u91d1\u5c6c\u76d4\u7532','\u6b7b\u4ea1\u76d4\u7532','\u6c34\u6676\u76d4\u7532','\u53e4\u8001\u7684\u9c57\u7532',
    '\u58ae\u843d\u9577\u9774','\u6728\u4e43\u4f0a\u738b\u7684\u738b\u51a0','\u7d05\u9a0e\u58eb\u982d\u5dfe','\u5de8\u87fb\u5973\u7687\u7684\u91d1\u7fc5\u8180','\u58ae\u843d\u624b\u5957','\u9ad4\u529b\u81c2\u7532','\u5b88\u8b77\u8005\u81c2\u7532','\u6297\u9b54\u6cd5\u982d\u76d4','\u6cbb\u7652\u9b54\u6cd5\u982d\u76d4','\u654f\u6377\u9b54\u6cd5\u982d\u76d4','\u529b\u91cf\u9b54\u6cd5\u982d\u76d4',
    '\u6b7b\u4ea1\u4e4b\u76fe','\u963f\u514b\u6d77\u76fe\u724c','\u5c0f\u76fe\u724c','\u6728\u76fe','\u76ae\u76fe\u724c','\u6885\u675c\u838e\u76fe\u724c','\u53cd\u5c04\u4e4b\u76fe','\u5927\u76fe\u724c','\u62c9\u65af\u5854\u5df4\u5fb7\u5713\u76fe','\u4f8f\u5112\u5713\u76fe','\u9280\u91d8\u76ae\u76fe','\u9ab7\u9acf\u76fe\u724c','\u4f0a\u5a03\u4e4b\u76fe',
    '\u65a7','\u4e9e\u9023','\u91d8\u9318','\u5f17\u840a\u723e','\u6728\u68d2','\u6d41\u661f\u9318','\u6230\u9318','\u9280\u65a7','\u4f8f\u5112\u9435\u65a7','\u6230\u65a7','\u5de8\u65a7','\u725b\u4eba\u65a7\u982d','\u60e1\u9b54\u65a7\u982d',
    '\u9ab0\u5b50\u5315\u9996','\u6b50\u897f\u65af\u5315\u9996','\u62c9\u65af\u5854\u5df4\u5fb7\u77ed\u528d','\u7cbe\u9748\u5315\u9996','\u5315\u9996','\u9b54\u529b\u77ed\u528d','\u7c73\u7d22\u8389\u77ed\u528d','\u5967\u91cc\u54c8\u9b6f\u6839\u77ed\u528d','\u5c0f\u6b66\u58eb\u5200','\u6c34\u6676\u77ed\u528d','\u6df7\u6c8c\u4e4b\u523a',
    '\u6a61\u6728\u9b54\u6cd5\u6756','\u77ed\u528d\u7684\u528d\u8eab','\u9577\u528d\u7684\u528d\u8eab','\u95ca\u528d','\u9396\u5b50\u7532\u7834\u58de\u8005','\u6b50\u897f\u65af\u77ed\u528d','\u5967\u91cc\u54c8\u9b6f\u6839\u7684\u528d\u8eab','\u77ed\u528d','\u9280\u528d','\u5c0f\u4f8f\u5112\u77ed\u528d','\u9280\u9577\u528d','\u7d05\u9a0e\u58eb\u4e4b\u528d','\u9577\u528d','\u5f4e\u5200','\u7cbe\u9748\u77ed\u528d','\u4fb5\u7565\u8005\u4e4b\u528d','\u6b66\u58eb\u5200','\u5927\u99ac\u58eb\u9769\u5200','\u7d30\u528d','\u9ed1\u6697\u4e4b\u528d','\u514b\u7279\u4e4b\u528d','\u6b7b\u4ea1\u9a0e\u58eb\u7684\u70c8\u708e\u4e4b\u528d','\u60e1\u9b54\u4e4b\u528d','\u53e4\u8001\u7684\u528d',
    '\u96d9\u624b\u528d','\u5de8\u528d','\u5e95\u6bd4\u65af\u6b50\u897f\u91cc\u65af\u96d9\u624b\u528d','\u53e4\u8001\u7684\u5de8\u528d','\u5c60\u9f8d\u528d',
    '\u62c9\u65af\u5854\u5df4\u5fb7\u5f13','\u7375\u4eba\u4e4b\u5f13','\u6b50\u897f\u65af\u5f13','\u77ed\u5f13'
]);
function royalEquipOk(d, id) {
    if (!d) return false;
    if (reqAllowsClass(d, 'royal')) return true;   
    if (ROYAL_WHITELIST.has(d.n || '')) return true;   
    return false;
}
function checkCanEquip(item) {
    if (window.AfkXver && AfkXver.is(item)) return false;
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
    if (window.AfkXver && AfkXver.is(item)) return;   
    
    { let _real = item && item.uid != null ? player.inv.find(i => i.uid === item.uid) : null; if (_real) item = _real; }
    let d = DB.items[item.id];
    
    if (d && (d.slot === 'petwpn' || d.slot === 'petarm')) { logSys('<span class="text-amber-300">\u5bf5\u7269\u88dd\u5099\u8acb\u5230\u5bf5\u7269\u4fdd\u7ba1\uff08\u4e9e\u4e01 \u5305\u6b66\uff0f\u53e4\u9b6f\u4e01 \u5967\u65af\u4e01\uff09\u70ba\u6307\u5b9a\u5bf5\u7269\u88dd\u4e0a\u3002</span>'); return; }
    let slot = d.type === 'wpn' ? 'wpn' : d.slot;
    if (d.isArrow) slot = 'arrow'; 
    
    if (slot === 'wpn' && !d.isArrow && warriorDualWieldWpnOk(item.id) && dualWieldOffhandOk()) slot = 'offwpn';

    
    if (!checkCanEquip(item)) {
        logSys(d.reqAvatar ? `\u7121\u6cd5\u88dd\u5099\uff0c\u300c${d.n}\u300d\u50c5\u9650${d.reqAvatar}\u3002` : `\u7121\u6cd5\u88dd\u5099\uff0c\u8077\u696d\u4e0d\u7b26\u3002`);
        return;
    }

    
    if (d.unique && Object.values(player.eq).some(e => e && e !== item && e.id === item.id)) {
        logSys(`<span class="text-amber-300">\u300c${d.n}\u300d\u5e36\u6709\u300c\u552f\u4e00\u300d\u6a19\u8a18\uff0c\u8eab\u4e0a\u6700\u591a\u53ea\u80fd\u88dd\u5099 1 \u500b\u3002</span>`);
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
            logSys(`<span class="text-amber-300">\u300c${d.n}\u300d\u7121\u6cd5\u540c\u6642\u88dd\u5099\u5169\u500b\u540d\u5b57\u76f8\u540c\u7684\u8033\u74b0\u3002</span>`);
            return;
        }
    }

    
    if ((slot === 'ring1' || slot === 'ring2' || slot === 'ring3' || slot === 'ring4')
        && ['ring1','ring2','ring3','ring4'].filter(rs => rs !== slot && player.eq[rs] && player.eq[rs].id === item.id).length >= 2) {
        logSys(`<span class="text-amber-300">\u300c${d.n}\u300d\u76f8\u540c\u7684\u6212\u6307\u6700\u591a\u53ea\u80fd\u540c\u6642\u88dd\u5099 2 \u9846\u3002</span>`);
        return;
    }

    
    if (isEquipCursed(slot)) { logSys('<span class="text-red-400 font-bold">\u539f\u672c\u7684\u88dd\u5099\u88ab\u8a5b\u5492\u7e8f\u8eab\uff0c\u7121\u6cd5\u66f4\u63db\uff01</span><span class="text-red-300">\u8acb\u5148\u89e3\u9664\u8a5b\u5492\u3002</span>'); return; }
    
    
    
    let invItem = player.inv.find(i => i.uid === item.uid);
    if (!invItem) { logSys('<span class="text-slate-400">\u8a72\u7269\u54c1\u5df2\u4e0d\u5728\u80cc\u5305\u4e2d\u3002</span>'); closeModal(); renderTabs(); return; }
    
    
    if (slot === 'wpn' && effTwoHanded(d, item.id) && player.eq.shield && !DB.items[player.eq.shield.id].armguard) {
        if (isEquipCursed('shield')) { logSys('<span class="text-red-400 font-bold">\u88ab\u8a5b\u5492\u7684\u76fe\u724c\u7121\u6cd5\u5378\u4e0b\uff0c\u7121\u6cd5\u88dd\u5099\u96d9\u624b\u6b66\u5668\uff01</span>'); return; }
        returnEquipToInv('shield');
        logSys(`\u96d9\u624b\u6b66\u5668\u7121\u6cd5\u6301\u76fe\uff0c\u5df2\u5378\u4e0b\u76fe\u724c\u3002`);
    } else if (slot === 'shield' && !d.armguard && player.eq.wpn && effTwoHanded(DB.items[player.eq.wpn.id], player.eq.wpn.id)) {
        if (isEquipCursed('wpn')) { logSys('<span class="text-red-400 font-bold">\u88ab\u8a5b\u5492\u7684\u96d9\u624b\u6b66\u5668\u7121\u6cd5\u5378\u4e0b\uff0c\u7121\u6cd5\u88dd\u5099\u76fe\u724c\uff01</span>'); return; }
        returnEquipToInv('wpn');
        logSys(`\u88dd\u5099\u76fe\u724c\uff0c\u5df2\u5378\u4e0b\u96d9\u624b\u6b66\u5668\u3002`);
    }
    
    if (slot === 'offwpn' && player.eq.shield) {   
        if (isEquipCursed('shield')) { logSys('<span class="text-red-400 font-bold">\u88ab\u8a5b\u5492\u7684\u526f\u624b\u88dd\u5099\u7121\u6cd5\u5378\u4e0b\uff0c\u7121\u6cd5\u6301\u7528\u526f\u624b\u6b66\u5668\uff01</span>'); return; }
        let _sd = DB.items[player.eq.shield.id];
        let _snm = (_sd && _sd.armguard) ? '\u81c2\u7532' : '\u76fe\u724c';
        returnEquipToInv('shield');
        logSys(`\u526f\u624b\u6539\u6301\u6b66\u5668\uff0c\u5df2\u5378\u4e0b${_snm}\u3002`);
    } else if (slot === 'shield' && player.eq.offwpn) {   
        if (isEquipCursed('offwpn')) { logSys('<span class="text-red-400 font-bold">\u88ab\u8a5b\u5492\u7684\u526f\u624b\u6b66\u5668\u7121\u6cd5\u5378\u4e0b\uff0c\u7121\u6cd5\u88dd\u5099' + (d.armguard ? '\u81c2\u7532' : '\u76fe\u724c') + '\uff01</span>'); return; }
        let _on = DB.items[player.eq.offwpn.id];
        returnEquipToInv('offwpn');
        logSys(`\u526f\u624b\u6539\u88dd${d.armguard ? '\u81c2\u7532' : '\u76fe\u724c'}\uff0c\u5df2\u5378\u4e0b\u526f\u624b\u6b66\u5668${_on ? ' ' + _on.n : ''}\u3002`);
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
    if (window.AfkXver) AfkXver.free(player);
    syncShahaArrow();   
    syncDualWield();    

    logSys(`\u88dd\u5099\u4e86 ${getItemFullName(singleItem)}\u3002`);
    calcStats();
    renderTabs();
    renderSkillSelects();   
    closeModal();
}


function isEquipCursed(slot) { let e = player.eq[slot]; return !!(e && e.bless === 'cursed'); }

function unequipItem(slot) {
    if (isEquipCursed(slot)) { logSys('<span class="text-red-400 font-bold">\u9019\u4ef6\u88dd\u5099\u88ab\u8a5b\u5492\u7e8f\u8eab\uff0c\u7121\u6cd5\u5378\u4e0b\uff01</span><span class="text-red-300">\u8acb\u81f3\u8c61\u7259\u5854\u300e\u78a7\u6069\u300f\u8655\u4f7f\u7528 \u89e3\u9664\u8a5b\u5492\u7684\u5377\u8ef8 \u6d88\u9664\u8a5b\u5492\u3002</span>'); return; }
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
    if (typeof id !== 'string' || !DB.items[id] || _sold.indexOf(id) < 0) { logSys('\u9019\u4f4d\u5546\u4eba\u6c92\u6709\u8ca9\u552e\u9019\u6a23\u6771\u897f\u3002'); return; }
    if (qty > 1000000) qty = 1000000;

    
    let bundle = (id === 'wpn_5')        ? { unit: 100, amount: 1000, n: '\u7bad',   suffix: '\u6839' }
               : (id === 'wpn_22')       ? { unit: 200, amount: 1000, n: '\u9280\u7bad', suffix: '\u6839' }
               : null;
    if (bundle) {
        let cost = shopPrice(bundle.unit) * qty;
        if (player.gold < cost) { logSys(`\u91d1\u5e63\u4e0d\u8db3\u3002`); return; }
        player.gold -= cost;
        gainItem(id, bundle.amount * qty, true, true);
        logSys(`\u8cfc\u8cb7\u4e86 ${bundle.n} (${(bundle.amount * qty).toLocaleString()}${bundle.suffix})\u3002`);
        updateUI();
        return;
    }

    
    let p = shopPrice(DB.items[id].p || 0);
    let cost = p * qty;
    if (player.gold < cost) { logSys(`\u91d1\u5e63\u4e0d\u8db3\u3002`); return; }
    player.gold -= cost;
    gainItem(id, qty, true, true);
    logSys(`\u8cfc\u8cb7\u4e86 ${DB.items[id].n}${qty > 1 ? ` ×${qty}` : ''}\u3002`);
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
    if (isRelic(d) || (d && d.noEnhance)) { logSys(`<span class="c-relic">${getItemFullName(target)} \u7121\u6cd5\u5f37\u5316\u3002</span>`); activeScroll = null; if (typeof closeModal === 'function') closeModal(); return; }   
    let _cap = enhanceCap(d);   
    if ((Number(target.en) || 0) >= _cap) {   
        logSys(`<span class="text-amber-300">${getItemFullName(target)} \u5df2\u9054\u5f37\u5316\u4e0a\u9650\uff08+${_cap}\uff09\uff0c\u7121\u6cd5\u518d\u5f37\u5316\u3002</span>`);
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
        let prefix = (target.en > (d.safe||0)) ? "\u6301\u7e8c" : "";
        let _enTxt = '+' + capEn(target.en, d);   
        logSys(`<span class="text-yellow-400 font-bold">${_enTxt} ${d.n} ${prefix}\u767c\u51fa\u9280\u8272\u7684\u5149\u8292\u3002</span>`);
    } else if (destroy) {
        logSys(`<span class="text-red-500 font-bold">${fn} \u5f37\u70c8\u7684\u767c\u51fa\u9280\u8272\u7684\u5149\u8292\u5c31\u6d88\u5931\u4e86\u3002</span>`);
        if (isEq) {
            player.eq[slot] = null; 
            
            
            if (typeof syncShahaArrow === 'function') syncShahaArrow();
            if (typeof syncDualWield === 'function') syncDualWield();
        } else {
            player.inv = player.inv.filter(i => i.uid !== target.uid); 
        }
    } else {
        logSys(`<span class="text-slate-400">${fn} \u4e00\u77ac\u9593\u767c\u51fa\u9280\u8272\u7684\u5149\u8292\u3002</span>`);
    }
    
    calcStats();
    renderTabs();
    closeModal();
    
    
    saveGame(); 
}


const PLAYER_DEBUFF_NAME = {
    stun: '\u6688\u7729', freeze: '\u51b0\u51cd', stone: '\u77f3\u5316', paralyze: '\u9ebb\u75fa',
    silence: '\u6c89\u9ed8', magicseal: '\u9b54\u6cd5\u5c01\u5370', poison: '\u4e2d\u6bd2',
    burn: '\u707c\u71d2', scald: '\u71d9\u50b7', evilAura: '\u90aa\u9748\u4e4b\u6c23',
    weaken: '\u5f31\u5316', disease: '\u75be\u75c5', blind: '\u76ee\u76f2', potionFrost: '\u85e5\u6c34\u971c\u5316',   
    foulWater: '\u6c59\u6fc1\u4e4b\u6c34'   
};






const PLAYER_DEBUFF_ICON = {
    stun: '\u885d\u64ca\u4e4b\u6688', silence: '\u7981\u8a00', magicseal: '\u9b54\u6cd5\u5c01\u5370', poison: '\u6bd2\u5492',
    weaken: '\u5f31\u5316\u8853', disease: '\u75be\u75c5\u8853', blind: '\u95c7\u76f2\u5492\u8853', potionFrost: '\u85e5\u6c34\u971c\u5316\u8853'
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
    'sk_sunlight':'\u65e5\u5149\u8853','sk_shield':'\u4fdd\u8b77\u7f69','sk_holy_wpn':'\u795e\u8056\u6b66\u5668','sk_ench_wpn':'\u64ec\u4f3c\u9b54\u6cd5\u6b66\u5668','sk_reveal':'\u7121\u6240\u9041\u5f62\u8853','sk_load_up':'\u8ca0\u91cd\u5f37\u5316','sk_shield2':'\u93a7\u7532\u8b77\u6301',
    'sk_dex_up':'\u901a\u66a2\u6c23\u8108\u8853','sk_magic_shield':'\u9b54\u6cd5\u5c4f\u969c','sk_meditation':'\u51a5\u60f3\u8853','sk_haste_spell':'\u52a0\u901f\u8853','sk_str_up':'\u9ad4\u9b44\u5f37\u5065\u8853',
    'sk_bless_wpn':'\u795d\u798f\u9b54\u6cd5\u6b66\u5668','sk_greater_haste':'\u52a0\u901f\u8853','sk_berserk':'\u72c2\u66b4\u8853','sk_holy_dash':'\u795e\u8056\u75be\u8d70','sk_blizzard_storm':'\u51b0\u96ea\u98b6\u98a8','sk_fire_prison':'\u706b\u7262','sk_invisible':'\u96b1\u8eab\u8853','sk_heal_energy_storm':'\u6cbb\u7652\u80fd\u91cf\u98a8\u66b4',
    'sk_holy_barrier':'\u8056\u7d50\u754c','sk_soul_up':'\u9748\u9b42\u6607\u83ef','sk_solid_shield':'\u5805\u56fa\u9632\u8b77','sk_reduction_armor':'\u589e\u5e45\u9632\u79a6','sk_spike_armor':'\u5c16\u523a\u76d4\u7532',
    'sk_counter_barrier':'\u53cd\u64ca\u5c4f\u969c','sk_elf_mr':'\u9b54\u6cd5\u9632\u79a6','sk_elf_purify':'\u6de8\u5316\u7cbe\u795e','sk_elf_eleres':'\u5c6c\u6027\u9632\u79a6','sk_elf_singleres':'\u55ae\u5c6c\u6027\u9632\u79a6',
    'sk_elf_firewpn':'\u706b\u7130\u6b66\u5668','sk_elf_windshot':'\u98a8\u4e4b\u795e\u5c04','sk_elf_winddash':'\u98a8\u4e4b\u75be\u8d70','sk_elf_earthguard':'\u5927\u5730\u9632\u8b77','sk_elf_watervital':'\u6c34\u4e4b\u5143\u6c23',
    'sk_elf_dancefire':'\u821e\u8e8d\u4e4b\u706b','sk_elf_stormeye':'\u66b4\u98a8\u4e4b\u773c','sk_elf_earthshield':'\u5927\u5730\u5c4f\u969c','sk_elf_earthbless':'\u5927\u5730\u7684\u795d\u798f','sk_elf_blazewpn':'\u70c8\u708e\u6b66\u5668',
    'sk_elf_flamesoul':'\u70c8\u7130\u4e4b\u9b42','sk_elf_stormshot':'\u66b4\u98a8\u795e\u5c04','sk_elf_preciseshot':'\u7cbe\u6e96\u5c04\u64ca','sk_elf_steelguard':'\u92fc\u9435\u9632\u8b77','sk_elf_attrfire':'\u5c6c\u6027\u4e4b\u706b',
    'sk_elf_physboost':'\u9ad4\u80fd\u6fc0\u767c','sk_elf_waterguard':'\u6c34\u4e4b\u9632\u8b77','sk_elf_ironmorale':'\u92fc\u9435\u58eb\u6c23','sk_elf_energyboost':'\u80fd\u91cf\u6fc0\u767c','sk_elf_mirror':'\u93e1\u53cd\u5c04','sk_dark_str':'\u529b\u91cf\u63d0\u5347','sk_dark_mrup':'\u5f71\u4e4b\u9632\u8b77',
    'sk_dark_stealth':'\u6697\u96b1\u8853','sk_dark_poison':'\u9644\u52a0\u5287\u6bd2','sk_dark_dex':'\u654f\u6377\u63d0\u5347','sk_dark_poisonres':'\u6bd2\u6027\u62b5\u6297','sk_dark_burn':'\u71c3\u71d2\u9b25\u5fd7',
    'sk_dark_walkhaste':'\u884c\u8d70\u52a0\u901f','sk_dark_fang':'\u6697\u5f71\u4e4b\u7259','sk_dark_dodge':'\u6697\u5f71\u9583\u907f','sk_dark_erup':'\u8ff4\u907f\u63d0\u5347','sk_dark_double':'\u96d9\u91cd\u7834\u58de',
    'sk_illu_ogre':'\u5e7b\u89ba\uff1a\u6b50\u5409','sk_illu_cube_burn':'\u7acb\u65b9\uff1a\u71c3\u71d2','sk_illu_mirror':'\u93e1\u50cf','sk_illu_focus':'\u5c08\u6ce8','sk_illu_lich':'\u5e7b\u89ba\uff1a\u5deb\u5996',
    'sk_illu_cube_quake':'\u7acb\u65b9\uff1a\u5730\u88c2','sk_illu_golem':'\u5e7b\u89ba\uff1a\u947d\u77f3\u9ad8\u5d19','sk_illu_cube_shock':'\u7acb\u65b9\uff1a\u885d\u64ca','sk_illu_endure':'\u8010\u529b','sk_illu_avatar':'\u5e7b\u89ba\uff1a\u5316\u8eab',
    'sk_illu_insight':'\u6d1e\u5bdf','sk_illu_cube_harmony':'\u7acb\u65b9\uff1a\u548c\u8ae7','sk_illu_pain':'\u75bc\u75db\u7684\u6b61\u6109','sk_dragon_armor':'\u9f8d\u4e4b\u8b77\u93a7','sk_dragon_flameslash':'\u71c3\u71d2\u64ca\u780d','sk_dragon_awaken_antares':'\u89ba\u9192\uff1a\u5b89\u5854\u745e\u65af',
    'sk_dragon_bloodlust':'\u8840\u4e4b\u6e34\u671b','sk_dragon_awaken_falion':'\u89ba\u9192\uff1a\u6cd5\u5229\u6602','sk_dragon_deadlybody':'\u81f4\u547d\u8eab\u8ec0','sk_dragon_awaken_baraka':'\u89ba\u9192\uff1a\u5df4\u62c9\u5361\u65af','sk_royal_precise':'\u7cbe\u6e96\u76ee\u6a19','sk_royal_burnweapon':'\u707c\u71b1\u6b66\u5668','sk_royal_bravewill':'\u52c7\u731b\u610f\u5fd7','sk_royal_shield':'\u9583\u4eae\u4e4b\u76fe',
    'sk_warrior_throwaxe':'\u6230\u65a7\u6295\u64f2','sk_warrior_endurance':'\u9ad4\u80fd\u5f37\u5316','sk_warrior_outlaw':'\u4ea1\u547d\u4e4b\u5f92',
    
    'sk_helm_dex1':'\u901a\u66a2\u6c23\u8108\u8853','sk_helm_dex2':'\u52a0\u901f\u8853','sk_helm_str1':'\u64ec\u4f3c\u9b54\u6cd5\u6b66\u5668','sk_helm_str2':'\u7121\u6240\u9041\u5f62\u8853','sk_helm_str3':'\u9ad4\u9b44\u5f37\u5065\u8853'
};
function renderStatusIconBar() {
    let bar=document.getElementById('status-icon-bar'); if(!bar||!player||!player.buffs)return;
    if(bar.classList.contains('ga-buffs-hidden'))return;
    let rows=[],seen=new Set();
    
    let add=(name,seconds,label,icon,ally)=>{if(!name||seen.has(name))return;seen.add(name);let sec=Math.max(0,Math.ceil(Number(seconds)||0));rows.push({name,ticks:Number(seconds)||0,label:label||name,sec,icon:icon||name,ally:!!ally});};   
    if((player.buffs.sk_greater_haste||0)>0)add('\u52a0\u901f\u8853',player.buffs.sk_greater_haste,'\u5f37\u529b\u52a0\u901f\u8853');   
    if(player.buffs.haste>0||player._equipHaste||player._wpnHaste)add('\u52a0\u901f\u8853',player.buffs.haste||0,'\u52a0\u901f');
    if(player.buffs.brave>0)add('\u52c7\u6562\u85e5\u6c34',player.buffs.brave,'\u52c7\u6562\u85e5\u6c34');
    if(player.buffs.blue>0)add('\u85cd\u8272\u85e5\u6c34',player.buffs.blue,'\u85cd\u8272\u85e5\u6c34');
    if(player.buffs.cautious>0)add('\u614e\u91cd\u85e5\u6c34',player.buffs.cautious,'\u614e\u91cd\u85e5\u6c34');
    if(player.buffs.elfcookie>0)add('\u7cbe\u9748\u9905\u4e7e',player.buffs.elfcookie,'\u7cbe\u9748\u9905\u4e7e');
    
    if(typeof PET_LURES!=='undefined')Object.keys(PET_LURES).forEach(k=>{if((player.buffs[k]||0)>0)add('\u8a98\u6355|'+k,player.buffs[k],PET_LURES[k].n,'\u8a98\u6355');});
    if(player._setPoly||(player.buffs.poly>0&&player.poly))add('\u8b8a\u5f62\u8853',player.buffs.poly||0,'\u8b8a\u8eab');
    Object.keys(STATUS_ICON_SKILLS).forEach(id=>{if((player.buffs[id]||0)>0)add(STATUS_ICON_SKILLS[id],player.buffs[id],DB.skills[id]?DB.skills[id].n:STATUS_ICON_SKILLS[id]);});
    
    if(typeof TEAM_AURA_SKILLS!=='undefined'&&typeof _teamAuraHas==='function'){TEAM_AURA_SKILLS.forEach(sid=>{if((player.buffs[sid]||0)>0||!STATUS_ICON_SKILLS[sid]||!_teamAuraHas(sid))return;let remain=0,al=player.allies||[];for(let i=0;i<al.length;i++){let a=al[i];if(a&&!a._downed&&a.buffs&&(a.buffs[sid]||0)>remain)remain=a.buffs[sid];}add(STATUS_ICON_SKILLS[sid],remain,(DB.skills[sid]?DB.skills[sid].n:STATUS_ICON_SKILLS[sid])+'\uff08\u968a\u53cb\u63d0\u4f9b\uff09',STATUS_ICON_SKILLS[sid],true);});}
    if(window.GiranMagicMerchant)for(const [key,name] of Object.entries(GiranMagicMerchant.effects)){
        const sec=GiranMagicMerchant.seconds(player,key);if(sec>0)add(name,sec,BUFF_NAMES[key],'world/art/interface/'+key+'.png');
    }
    
    [['sk_regen','\u9ad4\u529b\u56de\u5fa9\u8853'],['sk_elf_lifebless','\u751f\u547d\u7684\u795d\u798f']].forEach(([id,name])=>{let h=player.hots&&player.hots[id];if(h&&h.ticksLeft>0){let remainTicks=Math.max(0,(h.ticksLeft-1)*(h.interval||0)+(h.cd||0));add(name,Math.ceil(remainTicks/10),DB.skills[id]?DB.skills[id].n:name);}});
    
    
    if(player.statuses)Object.keys(PLAYER_DEBUFF_ICON).forEach(k=>{let t=player.statuses[k]||0;if(t>0)add(PLAYER_DEBUFF_ICON[k],t/10,'\u7570\u5e38\uff1a'+(PLAYER_DEBUFF_NAME[k]||k));});
    
    
    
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
        const title=row.label+(row.ticks>0?'\uff5c\u5269\u9918 '+row.sec+' \u79d2':'');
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
    if((player.buffs.haste>0 || player._equipHaste || player._wpnHaste) && !_skipIconized) buffs.push(`<span class="text-emerald-400 font-bold">\u52a0\u901f</span>`);
    if(player.buffs.brave>0 && !_skipIconized) buffs.push(`<span class="text-fuchsia-400 font-bold">\u52c7\u6c34</span>`);
    if(player.buffs.blue>0 && !_skipIconized) buffs.push(`<span class="text-blue-400 font-bold">\u85cd\u6c34</span>`);
    if(player.buffs.cautious>0 && !_skipIconized) buffs.push(`<span class="text-violet-400 font-bold">\u614e\u6c34</span>`);
    if(player.buffs.elfcookie>0 && !_skipIconized) buffs.push(`<span class="text-yellow-300 font-bold">\u7cbe\u9748\u9905\u4e7e</span>`);
    
    { let _polyDisp = player._setPoly || ((player.buffs.poly>0 && player.poly) ? player.poly : null);
      if(_polyDisp && !_skipIconized) buffs.push(`<span class="${_polyDisp.c} font-bold">\u8b8a\u8eab:${_polyDisp.n}</span>`); }

    
    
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

    let html = `\u72c0\u614b: ${buffs.length ? buffs.join(" / ") : "\u6b63\u5e38"}`;
    if(debuffs.length) html += `<div class="mt-2 font-bold border-t border-slate-700 pt-1">\u7570\u5e38: ${debuffs.join(" / ")}</div>`;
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
      let _txt = _inTown ? '\u51fa\u767c' : '\u56de\u6751';   
      let _fn  = _inTown ? departToLastBattle : returnToTown;
      let _riftLock = (state.riftRun && mapState.current === 'rift_battle');   
      if (_riftLock) { _txt = '\u64a4\u96e2'; _fn = riftEvacuate; }
      let rb = document.getElementById('btn-return-town');
      if (rb) { rb.style.display = ''; rb.textContent = _txt; rb.onclick = _fn; rb.style.background = _riftLock ? '#7c3aed' : (_inTown ? '#1d4ed8' : ''); rb.style.borderColor = _riftLock ? '#c4b5fd' : (_inTown ? '#93c5fd' : ''); }
      
      
      { let tpb = document.getElementById('btn-teleport'); if (tpb) { let _hideTp = !!(KING_ROOMS[mapState.current] || (typeof prideTeleportBlocked === 'function' && prideTeleportBlocked()) || state.oblivion || state.antharas); if (tpb.classList.contains('hidden') !== _hideTp) { tpb.classList.toggle('hidden', _hideTp); tpb.style.display = _hideTp ? 'none' : ''; } } } }   
    
    
    
    { let vb = document.getElementById('victory-badge'); if (vb) { let _va = siegeVictoryActive(); vb.style.display = _va ? 'inline-flex' : 'none';
        if (_va) { let _lordTitle = (typeof window.__afkCastleBadge === 'function' && window.__afkCastleBadge()) || (victoryCityCfg().castleName + (player.cls === 'royal' ? '\u4e3b' : ''));     let _lt = document.getElementById('victory-badge-text');
            if (_lt && _lt.textContent !== _lordTitle) _lt.textContent = _lordTitle;
            let _vc = document.getElementById('victory-badge-crown'), _vd = (player.cls === 'royal') ? '' : 'none';
            if (_vc && _vc.style.display !== _vd) _vc.style.display = _vd;
            vb.title = (typeof window.__afkCastleBadgeTitle === 'function' && window.__afkCastleBadgeTitle()) || `${_lordTitle}\uff1a\u8840\u76df\u6301\u6709${victoryCityCfg().castleName}\uff0c\u5168\u5546\u5e97 8 \u6298\u3001\u958b\u653e\u57ce\u5821`; } } }   
    { let cb = document.getElementById('classic-badge'); if (cb) cb.style.display = player.classicMode ? 'inline' : 'none'; }   
    applyAreaBackground();   
    
    
    let clsDisplayName = '';
    if (player.cls === 'knight') clsDisplayName = '\u9a0e\u58eb';
    else if (player.cls === 'mage') clsDisplayName = '\u6cd5\u5e2b';
    else if (player.cls === 'elf') clsDisplayName = '\u5996\u7cbe';
    else if (player.cls === 'dark') clsDisplayName = '\u9ed1\u6697\u5996\u7cbe';   
    else if (player.cls === 'illusion') clsDisplayName = '\u5e7b\u8853\u58eb';   
    else if (player.cls === 'dragon') clsDisplayName = '\u9f8d\u9a0e\u58eb';   
    else if (player.cls === 'warrior') clsDisplayName = '\u6230\u58eb';   
    else if (player.cls === 'royal') clsDisplayName = '\u738b\u65cf';   
    if(document.getElementById('st-classname')) _txt(document.getElementById('st-classname'), clsDisplayName);   
    let _nameEl = document.getElementById('st-class');
    if(_nameEl) {
        if(!window._editingName) _nameEl.innerText = player.name || '\u9ede\u64ca\u53d6\u540d';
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
      _el = document.getElementById('dt-mpkill'); if (_el) { let _mpIv = (typeof wisMpRegenIntervalTicks === 'function' ? wisMpRegenIntervalTicks(player.d.wis || 0) : 160); _txt(_el, `${_mpIv / 10}\u79d2`); }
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
            let _lbl = document.getElementById('alloc-bar-label'); if (_lbl) { _lbl.textContent = _ptsLeft; _lbl.title = `\u5269\u9918\u914d\u9ede\uff1a${_ptsLeft}`; }
            let _hint = document.getElementById('alloc-bar-hint'); if (_hint) _hint.classList.toggle('hidden', !_respecOn);
            let _cf = document.getElementById('alloc-confirm-btn'); if (_cf) _cf.classList.toggle('hidden', !_respecOn);
            let _cc = document.getElementById('alloc-cancel-btn'); if (_cc) _cc.classList.toggle('hidden', !_respecOn);
        }
    }
    updateSummonLock();   
}
