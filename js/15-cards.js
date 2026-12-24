







const CARD_TIERS = [
    { t: 1, key: 'p', sfx: '\u666e\u5361', col: 'c-card-common', img: 'assets/icons/items/\u666e\u5361.png', price: 100, weight: 50 },
    { t: 2, key: 's', sfx: '\u9280\u5361', col: 'c-card-silver', img: 'assets/icons/items/\u9280\u5361.png', price: 1000, weight: 10 },
    { t: 3, key: 'g', sfx: '\u91d1\u5361', col: 'c-card-gold',   img: 'assets/icons/items/\u91d1\u5361.png', price: 10000, weight: 1 }
];
function cardId(name, tier) { return 'card_' + CARD_TIERS[tier - 1].key + '_' + name; }



const CARD_REGIONS = [
    { key: 'silverknight', name: '\u9280\u9a0e\u58eb\u6751',   stat: 'mhp',      vals: [3, 5, 10],  maps: ['silver_knight', 'training'] },
    { key: 'fairyforest',  name: '\u5996\u7cbe\u68ee\u6797',   stat: 'mmp',      vals: [3, 5, 10],  maps: ['zone_01', 'zone_15', 'zone_16', 'zone_17'] },
    { key: 'talkingisland',name: '\u8aaa\u8a71\u4e4b\u5cf6',   stat: 'mpR',      vals: [1, 2, 3],   maps: ['talking_island_port', 'talking_island', 'zone_13', 'zone_14'] },
    { key: 'burningwillow',name: '\u71c3\u67f3',       stat: 'hpR',      vals: [1, 2, 3],   maps: ['elf_forest', 'pirate_wild', 'pirate_dungeon', 'elf_grave', 'hidden_cave'] },
    { key: 'gludin',       name: '\u53e4\u9b6f\u4e01',     stat: 'dr',       vals: [1, 2, 3],   maps: ['gludio', 'zone_06', 'zone_07', 'zone_08', 'zone_09', 'zone_10', 'zone_11', 'zone_12'] },
    { key: 'kent',         name: '\u80af\u7279',       stat: 'mhp',      vals: [3, 5, 10],  maps: ['kent'] },
    { key: 'windwood',     name: '\u98a8\u6728',       stat: 'weight',   vals: [10, 30, 50],maps: ['windwood_dungeon', 'windwood', 'desert', 'zone_22', 'zone_23', 'zone_24', 'zone_25', 'zone_32', 'zone_33', 'hidden_antqueen'] },
    { key: 'heine',        name: '\u6d77\u97f3',       stat: 'extraMp',  vals: [1, 2, 3],   maps: ['heine', 'mirror_forest', 'zone_34', 'zone_35', 'zone_36', 'eva_kingdom', 'fafurion_lair'] },
    { key: 'giran',        name: '\u5947\u5ca9',       stat: 'weight',   vals: [10, 20, 30],maps: ['giran', 'zone_18', 'zone_19', 'zone_20', 'zone_21'] },
    { key: 'dragonvalley', name: '\u9f8d\u4e4b\u8c37',     stat: 'extraDmg', vals: [1, 2, 3],   maps: ['dragon_valley', 'zone_26', 'zone_27', 'zone_28', 'zone_29', 'zone_30', 'zone_31', 'antaras_lair', 'silent_outer'] },
    { key: 'witon',        name: '\u5a01\u9813',       stat: 'resFire',  vals: [1, 2, 3],   maps: ['fire_dragon', 'valakas_lair'] },
    { key: 'oren',         name: '\u6b50\u745e',       stat: 'resWater', vals: [1, 2, 3],   maps: ['zone_02', 'zone_03', 'zone_04', 'zone_05', 'zone_37', 'zone_38', 'zone_39', 'zone_40', 'zone_41', 'hidden_lab_nolife', 'hidden_lab_darkmagic', 'hidden_seal_spirit', 'hidden_seal_monster', 'hidden_seal_demon', 'crystal_cave1', 'crystal_cave2', 'crystal_cave3', 'shadow_temple'] },
    { key: 'aden',         name: '\u4e9e\u4e01',       stat: 'resWind',  vals: [1, 2, 3],   maps: ['twilight_mt', 'dream_island'] },
    { key: 'tower',        name: '\u50b2\u6162\u4e4b\u5854',   stat: 'extraHit', vals: [1, 2, 3],   maps: '__pride__' },
    { key: 'rastabad',     name: '\u62c9\u65af\u5854\u5df4\u5fb7', stat: 'mr',       vals: [1, 3, 5],   maps: ['rastabad_cave1', 'rastabad_cave2', 'rastabad_cave3', 'rastabad_gate', 'giant_tomb', 'demon_temple', 'rastabad_beast', 'dark_magic_lab', 'necro_training', 'elder_room', 'king_baranka_room', 'law_king_room', 'necro_king_room', 'assassin_king_room'] },
    { key: 'rift',         name: '\u6642\u7a7a\u88c2\u75d5',   stat: 'resEarth', vals: [1, 2, 3],   maps: ['thebes_desert', 'thebes_pyramid', 'thebes_temple', 'tikal_area', 'tikal_deep', 'tikal_altar', 'sunrise_castle', 'sunrise_east', 'sunrise_west', 'sunrise_north'] },
    
    
    
    { key: 'oblivion',     name: '\u907a\u5fd8\u4e4b\u5cf6',   stat: 'resWater', vals: [1, 2, 3],   maps: ['oblivion_travel', 'oblivion_island'] },
    { key: 'sanctuary',    name: '\u9ed1\u6697\u5996\u7cbe\u8056\u5730', stat: 'mr',     vals: [1, 3, 5],   maps: ['dark_elf_sanctuary', 'cursed_dark_elf_sanctuary', 'collapsed_elder_council_hall'] },
    
    
    { key: 'antharas',     name: '\u5b89\u5854\u745e\u65af\u5de2\u7a74', stat: 'resEarth', vals: [1, 2, 3], maps: ['antharas_nest_1', 'antharas_nest_2', 'antharas_nest_3', 'antharas_lair'] }
];
const CARD_STAT_LABEL = { mhp: 'HP', mmp: 'MP', mpR: 'MP\u81ea\u52d5\u6062\u5fa9\u91cf', hpR: 'HP\u81ea\u52d5\u6062\u5fa9\u91cf', dr: '\u50b7\u5bb3\u6e1b\u514d', weight: '\u8ca0\u91cd\u4e0a\u9650', extraMp: '\u984d\u5916\u9b54\u6cd5\u9ede\u6578', extraDmg: '\u984d\u5916\u50b7\u5bb3', extraHit: '\u984d\u5916\u547d\u4e2d', mr: 'MR', resFire: '\u706b\u5c6c\u6027\u6297\u6027', resWater: '\u6c34\u5c6c\u6027\u6297\u6027', resWind: '\u98a8\u5c6c\u6027\u6297\u6027', resEarth: '\u5730\u5c6c\u6027\u6297\u6027' };




const CARD_SPECIAL_MOBS = { lindvior: { region: 'aden', mapLabel: '\u91ce\u5916\uff08\u6301\u6709\u4efb\u610f\u5e7c\u9f8d\u86cb\u6642\u6975\u4f4e\u6a5f\u7387\u906d\u9047\uff09' },
    
    
    
    ant_kama_flame_king:  { region: 'antharas', mapLabel: '\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u5165\u53e3\uff08\u5340\u57df\u982d\u76ee\uff09' },
    ant_kama_nan_king:    { region: 'antharas', mapLabel: '\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u901a\u9053\uff08\u5340\u57df\u982d\u76ee\uff09' },
    ant_kama_king:        { region: 'antharas', mapLabel: '\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u6df1\u8655\uff08\u5340\u57df\u982d\u76ee\uff09' },
    ant_antharas_eroded:  { region: 'antharas', mapLabel: '\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u68f2\u606f\u5730\uff08\u6700\u6df1\u8655\u982d\u76ee\uff09' },
};


const _CARD_MAP_NAMES = {};
(function () {
    if (typeof MAP_REGIONS !== 'undefined') MAP_REGIONS.forEach(r => r.maps.forEach(m => { _CARD_MAP_NAMES[m.v] = m.t; }));
    if (typeof HIDDEN_AREA_NAMES !== 'undefined') for (let k in HIDDEN_AREA_NAMES) _CARD_MAP_NAMES[k] = HIDDEN_AREA_NAMES[k];
    if (typeof SANCTUARY_MAP_NAMES !== 'undefined') for (let k in SANCTUARY_MAP_NAMES) _CARD_MAP_NAMES[k] = SANCTUARY_MAP_NAMES[k];   
    
    if (!_CARD_MAP_NAMES['oblivion_travel']) _CARD_MAP_NAMES['oblivion_travel'] = '\u907a\u5fd8\u4e4b\u5cf6\u9014\u4e2d';
    if (!_CARD_MAP_NAMES['oblivion_island']) _CARD_MAP_NAMES['oblivion_island'] = '\u907a\u5fd8\u4e4b\u5cf6';
    _CARD_MAP_NAMES['windwood_dungeon'] = '\u98a8\u6728\u5730\u76e3';
    
    if (typeof ANTHARAS_AREA_NAMES !== 'undefined') for (let k in ANTHARAS_AREA_NAMES) _CARD_MAP_NAMES[k] = ANTHARAS_AREA_NAMES[k];
})();
function _cardMapName(k) {
    if (_CARD_MAP_NAMES[k]) return _CARD_MAP_NAMES[k];
    let sp = k.match(/^__special_(.+)$/); if (sp && CARD_SPECIAL_MOBS[sp[1]]) return CARD_SPECIAL_MOBS[sp[1]].mapLabel;   
    let m = k.match(/^pride_f(\d+)$/); if (m) return '\u50b2\u6162\u4e4b\u5854' + m[1] + '\u6a13';
    m = k.match(/^pride_(\d+)_(\d+)$/); if (m) return '\u50b2\u6162\u4e4b\u5854' + m[1] + '~' + m[2] + '\u6a13';
    return k;
}


const CARD_REGION_MOBS = {};   
const CARD_MOB_INFO = {};      
const CARD_MOB_REGIONS = {};   
const CARD_MOB_MAPS = {};      
(function buildCardIndex() {
    let prideMaps = Object.keys(DB.maps).filter(k => /^pride_/.test(k));
    CARD_REGIONS.forEach(reg => {
        let maps = (reg.maps === '__pride__') ? prideMaps : reg.maps;
        let names = [];
        function regMob(mid, mob, mk) {   
            let nm = mob.n;
            if (names.indexOf(nm) === -1) names.push(nm);
            if (!CARD_MOB_INFO[nm]) CARD_MOB_INFO[nm] = { id: mid, mob: mob };
            (CARD_MOB_REGIONS[nm] = CARD_MOB_REGIONS[nm] || []);
            if (CARD_MOB_REGIONS[nm].indexOf(reg.key) === -1) CARD_MOB_REGIONS[nm].push(reg.key);
            (CARD_MOB_MAPS[nm] = CARD_MOB_MAPS[nm] || []);
            if (CARD_MOB_MAPS[nm].indexOf(mk) === -1) CARD_MOB_MAPS[nm].push(mk);
        }
        maps.forEach(mk => {
            let pool = DB.maps[mk]; if (!pool) return;
            pool.forEach(mid => {
                let mob = DB.mobs[mid]; if (!mob || !mob.n) return;
                if (mob.race === '\u8840\u76df' || mob.race === '\u5efa\u7bc9') return;   
                regMob(mid, mob, mk);
                
                let seen = {}; seen[mid] = 1; let t = mob.transformTo;
                while (t && DB.mobs[t] && DB.mobs[t].n && !seen[t]) { seen[t] = 1; regMob(t, DB.mobs[t], mk); t = DB.mobs[t].transformTo; }
            });
        });
        
        for (let sid in CARD_SPECIAL_MOBS) { let sp = CARD_SPECIAL_MOBS[sid]; if (sp.region === reg.key && DB.mobs[sid] && DB.mobs[sid].n) regMob(sid, DB.mobs[sid], '__special_' + sid); }
        names.sort((a, b) => (CARD_MOB_INFO[a].mob.lv || 0) - (CARD_MOB_INFO[b].mob.lv || 0));
        CARD_REGION_MOBS[reg.key] = names;
    });
})();


(function generateCardItems() {
    Object.keys(CARD_MOB_INFO).forEach(nm => {
        CARD_TIERS.forEach(ct => {
            DB.items[cardId(nm, ct.t)] = {
                n: nm + ' \u7684' + ct.sfx, type: 'misc', eff: 'card', cardTier: ct.t, cardMob: nm,
                c: ct.col, img: ct.img, p: ct.price, gachaWeight: ct.weight,
                d: '\u602a\u7269\u5361\u7247\u3002\u4f7f\u7528\u4ee5\u5728\u5361\u7247\u6536\u96c6\u518a\u4e2d\u767b\u9304\u300c' + nm + '\u300d\uff08' + ct.sfx + '\u6548\u679c\uff09\u3002'
            };
        });
    });
})();



const CARD_POINTS = [1, 10, 100];   
function cardDexScore(name) { return (player.cardDex && player.cardDex[name]) || 0; }
function cardDexTier(name) { let s = cardDexScore(name); return s >= 100 ? 3 : (s >= 10 ? 2 : (s >= 1 ? 1 : 0)); }
function cardTierToScore(v) { v = v || 0; return v >= 3 ? 100 : (v === 2 ? 10 : (v >= 1 ? 1 : 0)); }   
function cardAddScore(name, points) { if (!player.cardDex) player.cardDex = {}; let cur = player.cardDex[name] || 0; let nv = Math.min(100, cur + points); if (nv !== cur) { player.cardDex[name] = nv; if (typeof saveCardDex === 'function') saveCardDex(); } return nv; }   
function cardRegionTier(key) {   
    let names = CARD_REGION_MOBS[key]; if (!names || !names.length) return 0;
    let minT = 3;
    for (let i = 0; i < names.length; i++) { let t = cardDexTier(names[i]); if (t < minT) minT = t; if (minT === 0) return 0; }
    return minT;
}


function ensureCardBook() {
    if (!player || !Array.isArray(player.inv)) return;
    if (!player.cardDex) player.cardDex = {};
    
    if (player.inv.some(i => i.id === 'item_card_book')) player.inv = player.inv.filter(i => i.id !== 'item_card_book');
}



const CARD_CHAIN_BY_FINAL = (() => {   
    const isTarget = {}; for (const k in DB.mobs) { const t = DB.mobs[k] && DB.mobs[k].transformTo; if (t) isTarget[t] = 1; }
    const m = {};
    for (const k in DB.mobs) {
        const d = DB.mobs[k];
        if (!d || !d.transformTo || isTarget[k]) continue;   
        const chain = [d.n]; let t = d.transformTo, guard = 0;
        while (t && DB.mobs[t] && guard++ < 10) { chain.push(DB.mobs[t].n); t = DB.mobs[t].transformTo; }
        m[chain[chain.length - 1]] = chain;
    }
    return m;
})();


const CARD_DROP_ALIAS = (() => {
    const isTarget = {}; for (const k in DB.mobs) { const t = DB.mobs[k] && DB.mobs[k].transformTo; if (t) isTarget[t] = 1; }
    const m = {};
    for (const k in DB.mobs) {
        const d = DB.mobs[k];
        if (!d || !d.transformTo || isTarget[k]) continue;   
        let t = d.transformTo, last = null, guard = 0;
        while (t && DB.mobs[t] && DB.mobs[t].n && guard++ < 10) { last = DB.mobs[t].n; t = DB.mobs[t].transformTo; }
        if (last && CARD_MOB_INFO[d.n] && !CARD_MOB_INFO[last]) m[last] = d.n;
    }
    return m;
})();
function rollCardDrops(mob) {
    if (!mob || mob.race === '\u8840\u76df' || mob.race === '\u5efa\u7bc9') return;
    if (mob.transformTo) return;   
    const nm = CARD_DROP_ALIAS[mob.n] || mob.n;   
    if (!CARD_MOB_INFO[nm]) return;
    const chainPool = CARD_CHAIN_BY_FINAL[nm] || null;   
    _cardDropRoll(nm, 3, 0.00001, chainPool);    
    _cardDropRoll(nm, 2, 0.0001, chainPool);     
    _cardDropRoll(nm, 1, 0.001, chainPool);      
}

function _cardRegister(name, tier, count) {
    let pts = CARD_POINTS[tier - 1], cur = cardDexScore(name);
    let useN = Math.max(0, Math.min(count, Math.ceil((100 - cur) / pts)));
    if (useN <= 0) return { useN: 0, overflow: 0 };
    cardAddScore(name, useN * pts);
    let overflow = useN * pts - (cardDexScore(name) - cur);   
    if (overflow > 0) { let bS = Math.floor(overflow / 10), bP = overflow % 10; if (bS > 0) gainItem(cardId(name, 2), bS, true); if (bP > 0) gainItem(cardId(name, 1), bP, true); }   
    return { useN: useN, overflow: overflow };
}
function _cardRefundMsg(overflow) { if (overflow <= 0) return ''; let bS = Math.floor(overflow / 10), bP = overflow % 10; return [bS > 0 ? bS + ' \u5f35\u9280\u5361' : '', bP > 0 ? bP + ' \u5f35\u666e\u5361' : ''].filter(Boolean).join('\u3001'); }

function acquireCard(name, tier, count) {
    count = Math.max(1, count || 1);
    if (!DB.items[cardId(name, tier)]) return;
    let ct = CARD_TIERS[tier - 1];
    if (cardDexScore(name) >= 100) { gainItem(cardId(name, tier), count); return; }   
    let oldTier = cardDexTier(name);
    let r = _cardRegister(name, tier, count);
    if (count > r.useN) gainItem(cardId(name, tier), count - r.useN);   
    let rf = _cardRefundMsg(r.overflow);
    logSys(`<span class="${ct.col} font-bold">\ud83c\udfb4 \u81ea\u52d5\u767b\u9304\u300c${name}\u300d</span>` + (r.useN > 1 ? `<span class="text-slate-400">\uff08${r.useN} \u5f35\uff09</span>` : '') + (rf ? `<span class="text-amber-300">\uff08\u958b\u901a\u9000\u8cbb ${rf}\uff09</span>` : ''));
    if (cardDexTier(name) > oldTier && typeof calcStats === 'function') calcStats();   
    if ((r.overflow > 0 || count > r.useN) && typeof renderTabs === 'function') renderTabs(true);   
    if (typeof _cardBookOpen !== 'undefined' && _cardBookOpen && typeof renderCardBook === 'function') renderCardBook();
}
function _cardDropRoll(name, tier, rate, pool) {
    let finalRate = (typeof partyDropRate === 'function') ? partyDropRate(rate) : rate;
    if (finalRate > 0 && typeof window.__afkDropOdds === 'function') window.__afkDropOdds('card|' + tier + '|' + (pool && pool.length ? pool.join(',') : name), finalRate, 100);    
    if (Math.random() >= finalRate) return;
    if (pool && pool.length) name = pool[Math.floor(Math.random() * pool.length)];   
    acquireCard(name, tier, 1);   
}


function useCardItem(item) {
    let d = DB.items[item.id]; if (!d || !d.cardMob) return;
    let nm = d.cardMob, tier = d.cardTier, ct = CARD_TIERS[tier - 1];
    if (cardDexScore(nm) >= 100) {   
        logSys(`<span class="${ct.col} font-bold">\u300c${nm}\u300d</span><span class="text-slate-400"> \u7684\u5716\u9451\u5df2\u958b\u901a\uff0c\u7121\u6cd5\u4f7f\u7528\u3002</span>`);
        if (typeof closeModal === 'function') closeModal();
        return;
    }
    
    let have = item.cnt || 1;
    let r = _cardRegister(nm, tier, have);
    if (have > r.useN) item.cnt = have - r.useN; else player.inv = player.inv.filter(i => i.uid !== item.uid);
    logSys(`<span class="${ct.col} font-bold">\u5361\u7247\u6536\u96c6\u518a\u767b\u9304\u4e86\u300c${nm}\u300d\uff01</span>` + (r.useN > 1 ? `<span class="text-slate-400">\uff08\u81ea\u52d5\u4f7f\u7528 ${r.useN} \u5f35\uff09</span>` : ''));
    if (r.overflow > 0) logSys(`<span class="text-amber-300 font-bold">\ud83c\udfb4 \u958b\u901a\u9000\u8cbb\uff1a</span>\u300c${nm}\u300d\u6ea2\u51fa ${r.overflow} \u5206\uff0c\u9000\u9084 ${_cardRefundMsg(r.overflow)}\u3002`);
    if (typeof calcStats === 'function') calcStats();   
    if (typeof renderTabs === 'function') renderTabs(true);
    if (typeof updateUI === 'function') updateUI();
    if (typeof saveGame === 'function') saveGame();
    if (_cardBookOpen) renderCardBook();
    if (typeof closeModal === 'function') closeModal();
}


function cardCollectionBonus(p, d) {
    d._cardWeightBonus = 0;
    if (!p || !p.cardDex) return;
    for (let r = 0; r < CARD_REGIONS.length; r++) {
        let reg = CARD_REGIONS[r];
        let tier = cardRegionTier(reg.key); if (tier <= 0) continue;
        let val = reg.vals[tier - 1];
        switch (reg.stat) {
            case 'mhp': p.mhp += val; break;
            case 'mmp': p.mmp += val; break;
            case 'mpR': d.mpR += val; break;
            case 'hpR': d.hpR += val; break;
            case 'dr': d.dr += val; break;
            case 'extraMp': d.extraMp += val; break;
            case 'extraDmg': d.extraDmg += val; break;
            case 'extraHit': d.extraHit += val; break;
            case 'mr': d.mr += val; break;
            case 'resFire': d.resFire += val; break;
            case 'resWater': d.resWater += val; break;
            case 'resWind': d.resWind += val; break;
            case 'resEarth': d.resEarth += val; break;
            case 'weight': d._cardWeightBonus += val; break;
        }
    }
}



function _cardCountsByTier(ft) {   
    let cnt = {};
    player.inv.forEach(it => {
        let d = DB.items[it.id];
        if (d && d.eff === 'card' && !it.lock && d.cardTier === ft && DB.items[cardId(d.cardMob, ft + 1)] && cardDexTier(d.cardMob) >= 1) cnt[d.cardMob] = (cnt[d.cardMob] || 0) + (it.cnt || 1);   
    });
    return cnt;
}

function _cardSynthGreedy(counts) {
    let c = {}; for (let m in counts) c[m] = counts[m];
    let out = {}, made = 0;
    let total = () => { let s = 0; for (let m in c) s += c[m]; return s; };
    while (total() >= 10) {
        let best = null, bestN = -1;
        for (let m in c) { if (c[m] <= 0) continue; if (c[m] > bestN || (c[m] === bestN && best !== null && cardDexScore(m) > cardDexScore(best))) { best = m; bestN = c[m]; } }
        if (best === null) break;
        let need = 10, t = Math.min(c[best], need); c[best] -= t; need -= t;   
        if (need > 0) { let others = Object.keys(c).filter(m => m !== best && c[m] > 0).sort((a, b) => c[b] - c[a]); for (let m of others) { if (need <= 0) break; let tt = Math.min(c[m], need); c[m] -= tt; need -= tt; } }   
        if (need > 0) break;   
        out[best] = (out[best] || 0) + 1; made++;
    }
    return { made: made, out: out, leftover: c };
}
function _cardSynthPlan() {   
    let g2 = _cardSynthGreedy(_cardCountsByTier(1));
    let sc = _cardCountsByTier(2);
    for (let m in g2.out) sc[m] = (sc[m] || 0) + g2.out[m];   
    let g3 = _cardSynthGreedy(sc);
    return { 2: g2.made, 3: g3.made };
}
function magicDollSynth() {   
    let made = { 2: 0, 3: 0 };
    for (let ft = 1; ft <= 2; ft++) {   
        let counts = _cardCountsByTier(ft);
        let g = _cardSynthGreedy(counts);
        if (!g.made) continue;
        for (let nm in counts) {   
            let consume = counts[nm] - (g.leftover[nm] || 0);
            if (consume <= 0) continue;
            let entries = player.inv.filter(it => { let d = DB.items[it.id]; return d && d.eff === 'card' && !it.lock && d.cardTier === ft && d.cardMob === nm; });   
            let rm = [];
            for (let it of entries) { if (consume <= 0) break; let cc = it.cnt || 1; if (cc <= consume) { consume -= cc; rm.push(it.uid); } else { it.cnt = cc - consume; consume = 0; } }
            if (rm.length) player.inv = player.inv.filter(i => rm.indexOf(i.uid) === -1);
        }
        for (let nm in g.out) gainItem(cardId(nm, ft + 1), g.out[nm], false, false, false, true);   
        made[ft + 1] += g.made;
    }
    let tot = made[2] + made[3];
    if (!tot) {
        logSys('<span class="text-slate-400">\u9b54\u6cd5\u5a03\u5a03\u5546\u4eba\uff1a\u4f60\u8eab\u4e0a\u6c92\u6709\u53ef\u5408\u6210\u7684\u5361\u7247\uff08\u9700\u5df2\u958b\u901a\u5716\u9451\u7684\u540c\u968e\u5361\u5408\u8a08\u6eff 10 \u5f35\uff09\u3002</span>');
    } else {
        let parts = [];
        if (made[2]) parts.push(`<span class="c-card-silver font-bold">\u9280\u5361 ×${made[2]}</span>`);
        if (made[3]) parts.push(`<span class="c-card-gold font-bold">\u91d1\u5361 ×${made[3]}</span>`);
        logSys(`<span class="text-amber-200">\u9b54\u6cd5\u5a03\u5a03\u5546\u4eba\u70ba\u4f60\u5408\u6210\u4e86 ${parts.join('\u3001')}\uff01</span>`);
    }
    try { if (typeof autoSortInventory === 'function') autoSortInventory(); } catch (e) {}   
    if (typeof renderTabs === 'function') renderTabs(true);
    if (typeof saveGame === 'function') saveGame();
    let _c = document.getElementById('interaction-content'); if (_c) renderCardSynth(_c);   
}



const DOLL_BAG_POOL = [['doll_\u91ce\u72fc\u5bf6\u5bf6',1175],['doll_\u53f2\u5df4\u6258',1175],['doll_\u594e\u65af\u5766\u4fee',1175],['doll_\u7a3b\u8349\u4eba',1175],['doll_\u86c7\u5973',1175],['doll_\u80a5\u80a5',1175],['doll_\u5e0c\u723e\u9edb\u65af',1175],['doll_\u77f3\u982d\u9ad8\u5d19',1175],['doll_\u9577\u8001',100],['doll_\u96ea\u602a',100],['doll_\u4e9e\u529b\u5b89',100],['doll_\u7f8e\u4eba\u9b5a',100],['doll_\u5c0f\u601d\u514b\u5df4',100],['doll_\u5de8\u4eba',100]];

const DOLL_BY_TIER = { 1:[], 2:[], 3:[], 4:[], 5:[], 6:[] };
(function(){ for (let id in DB.items) { let d = DB.items[id]; if (d && d.doll && d.dollTier && DOLL_BY_TIER[d.dollTier]) DOLL_BY_TIER[d.dollTier].push(id); } })();

const DOLL_SYNTH_RATES = { 1:{2:8,3:23,4:45}, 2:{2:7,3:20,4:40}, 3:{2:4,3:12,4:23}, 4:{2:2,3:6,4:12}, 5:{2:1,3:3,4:6} };
function _dollRng(tag, seq) { return _seededFloat(((player && (player.seedOrigin || player.enSeed)) || 'x') + '|doll' + tag + '|' + seq); }   
function _dollBagOutcome(seq) { let r = _dollRng('bag', seq) * 10000, acc = 0; for (let p of DOLL_BAG_POOL) { acc += p[1]; if (r < acc) return p[0]; } return DOLL_BAG_POOL[0][0]; }

const DOLL_BOX_TIER_POOL = [[2, 8000], [3, 1800], [4, 200]];
function _dollBoxOutcome(seq) {
    let r = _dollRng('boxT', seq) * 10000, acc = 0, tier = 2;
    for (let p of DOLL_BOX_TIER_POOL) { acc += p[1]; if (r < acc) { tier = p[0]; break; } }
    let pool = (DOLL_BY_TIER[tier] && DOLL_BY_TIER[tier].length) ? DOLL_BY_TIER[tier] : (DOLL_BY_TIER[2] || []);   
    return pool[Math.floor(_dollRng('boxR', seq) * pool.length)] || pool[0];
}


function openDollBag(item, all) {
    let bag = player.inv.find(i => i.id === 'doll_bag');
    if (!bag) { logSys('<span class="text-slate-400">\u6c92\u6709\u9b54\u6cd5\u5a03\u5a03\u7684\u888b\u5b50\u53ef\u958b\u3002</span>'); return; }
    bag.cnt = bag.cnt || 1;
    if (bag.cnt <= 0) { logSys('<span class="text-slate-400">\u6c92\u6709\u9b54\u6cd5\u5a03\u5a03\u7684\u888b\u5b50\u53ef\u958b\u3002</span>'); return; }
    if (player.dollSeq == null) player.dollSeq = 0;
    let n = all ? bag.cnt : 1, got = {};
    for (let i = 0; i < n && bag.cnt > 0; i++) {
        let id = _dollBagOutcome(player.dollSeq);
        player.dollSeq++; bag.cnt--;
        gainItem(id, 1, true, true, false, true);   
        got[id] = (got[id] || 0) + 1;
    }
    if (bag.cnt <= 0) player.inv = player.inv.filter(i => i.id !== 'doll_bag');
    try { if (typeof autoSortInventory === 'function') autoSortInventory(); } catch (e) {}   
    let parts = Object.keys(got).map(id => `<span class="${DB.items[id].c || 'text-pink-300'} font-bold">${DB.items[id].n}</span> ×${got[id]}`);
    logSys(`\ud83e\ude86 \u6253\u958b\u9b54\u6cd5\u5a03\u5a03\u7684\u888b\u5b50\uff0c\u7372\u5f97\uff1a${parts.join('\u3001')}\u3002`);
    if (typeof calcStats === 'function') calcStats();
    if (typeof renderTabs === 'function') renderTabs(true);
    if (typeof updateUI === 'function') updateUI();
    if (typeof saveGame === 'function') saveGame();
    let _c = document.getElementById('interaction-content'); if (_c) renderCardSynth(_c);
}


function openDollBox(item, all) {
    let box = player.inv.find(i => i.id === 'doll_box_high');
    if (!box) { logSys('<span class="text-slate-400">\u6c92\u6709\u9ad8\u7d1a\u9b54\u6cd5\u5a03\u5a03\u7684\u76d2\u5b50\u53ef\u958b\u3002</span>'); return; }
    box.cnt = box.cnt || 1;
    if (box.cnt <= 0) { logSys('<span class="text-slate-400">\u6c92\u6709\u9ad8\u7d1a\u9b54\u6cd5\u5a03\u5a03\u7684\u76d2\u5b50\u53ef\u958b\u3002</span>'); return; }
    if (player.dollSeq == null) player.dollSeq = 0;
    let n = all ? box.cnt : 1, got = {};
    for (let i = 0; i < n && box.cnt > 0; i++) {
        let id = _dollBoxOutcome(player.dollSeq);
        player.dollSeq++; box.cnt--;
        gainItem(id, 1, true, true, false, true);   
        got[id] = (got[id] || 0) + 1;
    }
    if (box.cnt <= 0) player.inv = player.inv.filter(i => i.id !== 'doll_box_high');
    try { if (typeof autoSortInventory === 'function') autoSortInventory(); } catch (e) {}   
    let parts = Object.keys(got).map(id => `<span class="${DB.items[id].c || 'text-pink-300'} font-bold">${DB.items[id].n}</span> ×${got[id]}`);
    logSys(`\ud83c\udf81 \u6253\u958b\u9ad8\u7d1a\u9b54\u6cd5\u5a03\u5a03\u7684\u76d2\u5b50\uff0c\u7372\u5f97\uff1a${parts.join('\u3001')}\u3002`);
    if (typeof calcStats === 'function') calcStats();
    if (typeof renderTabs === 'function') renderTabs(true);
    if (typeof updateUI === 'function') updateUI();
    if (typeof saveGame === 'function') saveGame();
    let _c = document.getElementById('interaction-content'); if (_c) renderCardSynth(_c);
}

function dollExcessSilverCards() { return player.inv.filter(it => { let d = DB.items[it.id]; return d && d.eff === 'card' && !it.lock && d.cardTier === 2 && cardDexTier(d.cardMob) >= 3; }); }   
function dollExcessSilverCount() { return dollExcessSilverCards().reduce((s, it) => s + (it.cnt || 1), 0) + _dollWhExcessCount(2); }   
function dollExcessGoldCards() { return player.inv.filter(it => { let d = DB.items[it.id]; return d && d.eff === 'card' && !it.lock && d.cardTier === 3 && cardDexTier(d.cardMob) >= 3; }); }   
function dollExcessGoldCount() { return dollExcessGoldCards().reduce((s, it) => s + (it.cnt || 1), 0) + _dollWhExcessCount(3); }   

function _dollWhExcessCount(tier) {
    try { return loadWarehouse().items.filter(it => { let d = DB.items[it.id]; return d && !it.lock && d.eff === 'card' && d.cardTier === tier && cardDexTier(d.cardMob) >= 3; }).reduce((s, it) => s + (it.cnt || 1), 0); } catch (e) { return 0; }
}
function _dollWhExcessConsume(tier, n) {   
    if (n <= 0) return 0;
    try {
        let w = loadWarehouse(), need = n, changed = false;
        for (let i = w.items.length - 1; i >= 0 && need > 0; i--) {
            let it = w.items[i], d = DB.items[it.id];
            if (!(d && !it.lock && d.eff === 'card' && d.cardTier === tier && cardDexTier(d.cardMob) >= 3)) continue;
            let c = it.cnt || 1, take = Math.min(c, need);
            if (take >= c) w.items.splice(i, 1); else it.cnt = c - take;
            need -= take; changed = true;
        }
        if (changed && !saveWarehouse(w)) return 0;   
        return n - need;
    } catch (e) { return 0; }
}

function _dollCardExchange(pool, n, rewardId, whTier) {
    let need = n, rm = [];
    for (let it of pool) { if (need <= 0) break; let c = it.cnt || 1; if (c <= need) { need -= c; rm.push(it.uid); } else { it.cnt = c - need; need = 0; } }
    if (rm.length) player.inv = player.inv.filter(i => rm.indexOf(i.uid) === -1);
    let got = (n - need) + ((need > 0 && whTier) ? _dollWhExcessConsume(whTier, need) : 0);   
    if (got <= 0) return 0;
    gainItem(rewardId, got, true, true);
    if (typeof renderTabs === 'function') renderTabs(true);
    if (typeof updateUI === 'function') updateUI();
    if (typeof saveGame === 'function') saveGame();
    let _c = document.getElementById('interaction-content'); if (_c) renderCardSynth(_c);
    return got;
}

function exchangeSilverForBags(all) {
    let pool = dollExcessSilverCards();
    let total = pool.reduce((s, it) => s + (it.cnt || 1), 0) + _dollWhExcessCount(2);   
    if (total <= 0) { logSys('<span class="text-slate-400">\u6c92\u6709\u53ef\u514c\u63db\u7684\u591a\u9918\u9280\u5361\uff08\u9700\u300c\u5716\u9451\u5df2\u958b\u91d1\u968e\u300d\u7684\u91cd\u8907\u9280\u5361\uff09\u3002</span>'); return; }
    let n = all ? total : 1;
    let got = _dollCardExchange(pool, n, 'doll_bag', 2);
    if (got > 0) logSys(`\ud83c\udfb4 \u2192 \ud83e\ude86 \u7528 <span class="c-card-silver font-bold">${got} \u5f35\u591a\u9918\u9280\u5361</span> \u514c\u63db\u4e86 <span class="text-pink-300 font-bold">${got} \u500b\u9b54\u6cd5\u5a03\u5a03\u7684\u888b\u5b50</span>\u3002`);
}

function exchangeGoldForBoxes(all) {
    let pool = dollExcessGoldCards();
    let total = pool.reduce((s, it) => s + (it.cnt || 1), 0) + _dollWhExcessCount(3);   
    if (total <= 0) { logSys('<span class="text-slate-400">\u6c92\u6709\u53ef\u514c\u63db\u7684\u591a\u9918\u91d1\u5361\uff08\u9700\u300c\u5716\u9451\u5df2\u958b\u91d1\u968e\u300d\u7684\u91cd\u8907\u91d1\u5361\uff09\u3002</span>'); return; }
    let n = all ? total : 1;
    let got = _dollCardExchange(pool, n, 'doll_box_high', 3);
    if (got > 0) logSys(`\ud83c\udfb4 \u2192 \ud83c\udf81 \u7528 <span class="c-card-gold font-bold">${got} \u5f35\u591a\u9918\u91d1\u5361</span> \u514c\u63db\u4e86 <span class="text-amber-300 font-bold">${got} \u500b\u9ad8\u7d1a\u9b54\u6cd5\u5a03\u5a03\u7684\u76d2\u5b50</span>\u3002`);
}


function dollTierCount(t) { return player.inv.filter(it => { let d = DB.items[it.id]; return d && d.doll && d.dollTier === t && !it.lock; }).reduce((s, it) => s + (it.cnt || 1), 0); }   

function _dollAfterChange() {
    if (typeof calcStats === 'function') calcStats();
    if (typeof renderTabs === 'function') renderTabs(true);
    if (typeof updateUI === 'function') updateUI();
    if (typeof saveGame === 'function') saveGame();
    let _c = document.getElementById('interaction-content'); if (_c) renderCardSynth(_c);
}
function _dollCountListHtml(map, max) {
    let ids = Object.keys(map || {}).filter(id => map[id] > 0 && DB.items[id]);
    ids.sort((a, b) => (DB.items[a].dollTier || 0) - (DB.items[b].dollTier || 0) || (DB.items[a].n || '').localeCompare(DB.items[b].n || ''));
    let shown = ids.slice(0, max || 6).map(id => `<span class="${DB.items[id].c || ''} font-bold">${DB.items[id].n}</span>×${map[id]}`);
    if (ids.length > shown.length) shown.push(`\u7b49 ${ids.length} \u7a2e`);
    return shown.join('\u3001');
}

function _dollBatchSnapshot(tier, groupSize) {
    let units = [];
    for (let it of player.inv) {
        let d = DB.items[it.id];
        if (!(d && d.doll && d.dollTier === tier && !it.lock)) continue;
        let c = Math.max(0, Math.floor(Number(it.cnt == null ? 1 : it.cnt)));
        for (let k = 0; k < c; k++) units.push({ item: it, id: it.id });
    }
    let usable = Math.floor(units.length / groupSize) * groupSize;
    let groups = [], takeMap = new Map();
    for (let i = 0; i < usable; i++) {
        let u = units[i];
        if (i % groupSize === 0) groups.push([]);
        groups[groups.length - 1].push(u.id);
        takeMap.set(u.item, (takeMap.get(u.item) || 0) + 1);
    }
    return { groups: groups, takes: Array.from(takeMap, ([item, count]) => ({ item: item, count: count })) };
}
function _dollCommitBatchSnapshot(snapshot) {
    for (let t of snapshot.takes) t.item.cnt = (t.item.cnt == null ? 1 : t.item.cnt) - t.count;
    player.inv = player.inv.filter(it => it.cnt == null || it.cnt > 0);
}
function _dollGrantBatchCounts(map) {
    for (let id of Object.keys(map || {})) {
        let n = map[id] || 0;
        if (n > 0) gainItem(id, n, true, true, false, true);   
    }
}



function dollSynth(fromTier, count) {
    fromTier = +fromTier; count = +count;
    if (!DOLL_SYNTH_RATES[fromTier] || !DOLL_SYNTH_RATES[fromTier][count]) { logSys('<span class="text-red-400">\u7121\u6548\u7684\u5408\u6210\u8a2d\u5b9a\u3002</span>'); return; }
    if (dollTierCount(fromTier) < count) { logSys(`<span class="text-red-400 font-bold">\u7b2c ${fromTier} \u968e\u9b54\u6cd5\u5a03\u5a03\u4e0d\u8db3 ${count} \u500b\u3002</span>`); return; }
    
    let consumed = [], need = count;
    for (let it of player.inv) {
        if (need <= 0) break;
        let d = DB.items[it.id]; if (!(d && d.doll && d.dollTier === fromTier && !it.lock)) continue;
        let c = it.cnt || 1, take = Math.min(c, need);
        for (let k = 0; k < take; k++) consumed.push(it.id);
        it.cnt = c - take; need -= take;
    }
    player.inv = player.inv.filter(it => it.cnt == null || it.cnt > 0);   
    if (player.dollSeq == null) player.dollSeq = 0;
    if (!player.dollPity) player.dollPity = {};
    let seq = player.dollSeq; player.dollSeq++;
    let rate = DOLL_SYNTH_RATES[fromTier][count];
    let pity = player.dollPity[fromTier] || 0;
    let guaranteed = (count === 4 && pity >= 5);
    let success = guaranteed || (_dollRng('synth', seq) * 100 < rate);
    if (success) {
        if (guaranteed) player.dollPity[fromTier] = 0;   
        let pool = DOLL_BY_TIER[fromTier + 1] || [];
        let pick = pool[Math.floor(_dollRng('synthR', seq) * pool.length)] || pool[0];
        gainItem(pick, 1, true, true);
        
        logSys(`<span class="text-amber-200 font-bold">\ud83e\ude86 \u5408\u6210\u6210\u529f\uff01</span>\u7372\u5f97 <span class="${DB.items[pick].c || ''} font-bold">${DB.items[pick].n}</span>\u3002` + (guaranteed ? ' <span class="text-amber-300 text-xs">(\u4fdd\u5e95\u9054\u6210)</span>' : ''));
    } else {
        let back = consumed[Math.floor(_dollRng('synthF', seq) * consumed.length)] || consumed[0];
        gainItem(back, 1, true, true);
        if (count === 4) player.dollPity[fromTier] = (player.dollPity[fromTier] || 0) + 1;   
        logSys(`<span class="text-slate-400">\ud83e\ude86 \u5408\u6210\u5931\u6557\u2026</span>\u9000\u9084 <span class="${DB.items[back].c || ''}">${DB.items[back].n}</span>\u3002` + (count === 4 ? ` <span class="text-amber-300 text-xs">(\u7b2c${fromTier}\u968e\u4fdd\u5e95 ${player.dollPity[fromTier]}/5)</span>` : ''));
    }
    _dollAfterChange();
}
function dollSynthAll(fromTier, count) {
    fromTier = +fromTier; count = +count;
    if (!DOLL_SYNTH_RATES[fromTier] || !DOLL_SYNTH_RATES[fromTier][count]) { logSys('<span class="text-red-400">\u7121\u6548\u7684\u5408\u6210\u8a2d\u5b9a\u3002</span>'); return; }
    let snapshot = _dollBatchSnapshot(fromTier, count);
    if (!snapshot.groups.length) { logSys(`<span class="text-red-400 font-bold">\u7b2c ${fromTier} \u968e\u9b54\u6cd5\u5a03\u5a03\u4e0d\u8db3 ${count} \u500b\uff08\u672a\u9396\u5b9a\uff09\u3002</span>`); return; }
    let sum = { type: 'synth', tries: 0, success: 0, fail: 0, guaranteed: 0, made: {}, refunds: {} };
    let nextSeq = player.dollSeq == null ? 0 : player.dollSeq;
    let nextPity = Object.assign({}, player.dollPity || {});
    let rate = DOLL_SYNTH_RATES[fromTier][count];
    let pool = DOLL_BY_TIER[fromTier + 1] || [];
    for (let consumed of snapshot.groups) {
        let seq = nextSeq++;
        let pity = nextPity[fromTier] || 0;
        let guaranteed = (count === 4 && pity >= 5);
        let success = guaranteed || (_dollRng('synth', seq) * 100 < rate);
        sum.tries++;
        if (success) {
            if (guaranteed) { nextPity[fromTier] = 0; sum.guaranteed++; }
            let pick = pool[Math.floor(_dollRng('synthR', seq) * pool.length)] || pool[0];
            sum.success++;
            sum.made[pick] = (sum.made[pick] || 0) + 1;
        } else {
            let back = consumed[Math.floor(_dollRng('synthF', seq) * consumed.length)] || consumed[0];
            if (count === 4) nextPity[fromTier] = (nextPity[fromTier] || 0) + 1;
            sum.fail++;
            sum.refunds[back] = (sum.refunds[back] || 0) + 1;
        }
    }
    _dollCommitBatchSnapshot(snapshot);
    player.dollSeq = nextSeq;
    player.dollPity = nextPity;
    _dollGrantBatchCounts(sum.refunds);
    _dollGrantBatchCounts(sum.made);
    let details = [];
    let made = _dollCountListHtml(sum.made, 8);
    let refunds = _dollCountListHtml(sum.refunds, 5);
    if (made) details.push(`\u7372\u5f97 ${made}`);
    if (refunds) details.push(`\u5931\u6557\u9000\u9084 ${refunds}`);
    if (sum.guaranteed) details.push(`\u4fdd\u5e95\u6210\u529f ${sum.guaranteed} \u6b21`);
    logSys(`<span class="text-amber-200 font-bold">\ud83e\ude86 \u5168\u90e8\u5408\u6210\u5b8c\u6210\uff01</span><span class="text-slate-300">\u7b2c ${fromTier} \u968e\u6bcf\u6b21\u6d88\u8017 ${count} \u500b\uff0c\u5171\u5617\u8a66 ${sum.tries} \u6b21\uff0c\u6210\u529f ${sum.success} \u6b21\uff0c\u5931\u6557 ${sum.fail} \u6b21${details.length ? '\uff1b' + details.join('\uff1b') : ''}\u3002</span>`);
    _dollAfterChange();
}


function dollRerollT6() {
    if (dollTierCount(6) < 2) { logSys('<span class="text-red-400 font-bold">\u7b2c 6 \u968e\u9b54\u6cd5\u5a03\u5a03\u4e0d\u8db3 2 \u500b\uff08\u672a\u9396\u5b9a\uff09\u3002</span>'); return; }
    let consumed = [], need = 2;
    for (let it of player.inv) {   
        if (need <= 0) break;
        let d = DB.items[it.id]; if (!(d && d.doll && d.dollTier === 6 && !it.lock)) continue;
        let c = it.cnt || 1, take = Math.min(c, need);
        for (let k = 0; k < take; k++) consumed.push(it.id);
        it.cnt = c - take; need -= take;
    }
    player.inv = player.inv.filter(it => it.cnt == null || it.cnt > 0);
    if (player.dollSeq == null) player.dollSeq = 0;
    let seq = player.dollSeq; player.dollSeq++;
    let exclude = new Set(consumed);
    let pool = (DOLL_BY_TIER[6] || []).filter(id => !exclude.has(id));   
    if (!pool.length) pool = (DOLL_BY_TIER[6] || []).slice();           
    let pick = pool[Math.floor(_dollRng('t6re', seq) * pool.length)] || pool[0];
    gainItem(pick, 1, true, true);
    logSys(`<span class="text-rose-300 font-bold">\ud83d\udd04 6 \u968e\u91cd\u7d44\u5b8c\u6210\uff01</span>\u6d88\u8017 2 \u500b\u7b2c 6 \u968e\uff0c\u7372\u5f97 <span class="${DB.items[pick].c || ''} font-bold">${DB.items[pick].n}</span>\u3002`);   
    _dollAfterChange();
}
function dollRerollT6All() {
    let snapshot = _dollBatchSnapshot(6, 2);
    if (!snapshot.groups.length) { logSys('<span class="text-red-400 font-bold">\u7b2c 6 \u968e\u9b54\u6cd5\u5a03\u5a03\u4e0d\u8db3 2 \u500b\uff08\u672a\u9396\u5b9a\uff09\u3002</span>'); return; }
    let sum = { type: 'reroll', tries: 0, made: {} };
    let nextSeq = player.dollSeq == null ? 0 : player.dollSeq;
    for (let consumed of snapshot.groups) {
        let seq = nextSeq++;
        let exclude = new Set(consumed);
        let pool = (DOLL_BY_TIER[6] || []).filter(id => !exclude.has(id));
        if (!pool.length) pool = (DOLL_BY_TIER[6] || []).slice();
        let pick = pool[Math.floor(_dollRng('t6re', seq) * pool.length)] || pool[0];
        sum.tries++;
        sum.made[pick] = (sum.made[pick] || 0) + 1;
    }
    _dollCommitBatchSnapshot(snapshot);
    player.dollSeq = nextSeq;
    _dollGrantBatchCounts(sum.made);
    let made = _dollCountListHtml(sum.made, 8);
    logSys(`<span class="text-rose-300 font-bold">\ud83d\udd04 \u5168\u90e8\u91cd\u7d44\u5b8c\u6210\uff01</span><span class="text-slate-300">\u5171\u91cd\u7d44 ${sum.tries} \u6b21${made ? '\uff0c\u7372\u5f97 ' + made : ''}\u3002</span>`);
    _dollAfterChange();
}

let _dollSynthTier = 1, _dollSynthCount = 2;
function setDollSynthTier(t) { _dollSynthTier = +t; let _c = document.getElementById('interaction-content'); if (_c) renderCardSynth(_c); }
function setDollSynthCount(n) { _dollSynthCount = +n; let _c = document.getElementById('interaction-content'); if (_c) renderCardSynth(_c); }

function renderCardSynth(div) {
    let made = _cardSynthPlan();
    let can = (made[2] + made[3]) > 0;
    let h = `<div class="p-4 text-slate-300 leading-relaxed">\u9b54\u6cd5\u5a03\u5a03\u5546\u4eba\uff1a\u628a\u91cd\u8907\u7684\u5361\u7247\u4ea4\u7d66\u6211\u5427\u3002<br>
        <b>\u4efb\u610f 10 \u5f35\u5df2\u958b\u901a\u5716\u9451\u7684<span class="c-card-common font-bold">\u666e\u5361</span></b> \u2192 1 \u5f35 <span class="c-card-silver font-bold">\u9280\u5361</span>\uff1b
        <b>\u4efb\u610f 10 \u5f35<span class="c-card-silver font-bold">\u9280\u5361</span></b> \u2192 1 \u5f35 <span class="c-card-gold font-bold">\u91d1\u5361</span>\u3002<span class="text-slate-400 text-sm">\uff08\u4e0d\u540c\u602a\u7684\u5361\u4e5f\u80fd\u6e4a\uff09</span>
        <br><span class="text-slate-400 text-sm">\u5408\u6210\u51fa\u7684\u9ad8\u968e\u5361\uff1d\u90a3 10 \u5f35\u6750\u6599\u4e2d<b>\u300c\u6578\u91cf\u6700\u591a\u300d\u7684\u602a</b>\u3002\u6211\u6703\u81ea\u52d5\u6aa2\u67e5\u4f60<b>\u8eab\u4e0a\u651c\u5e36</b>\u7684\u6240\u6709\u5361\u7247\u4e26\u4e00\u6b21\u5408\u6210\uff08\u666e\u5361\u5408\u6210\u51fa\u7684\u9280\u5361\u6703\u4e00\u8d77\u53c3\u8207\u91d1\u5361\u5408\u6210\uff1b\u5009\u5eab\u88e1\u7684\u5361\u4e0d\u7b97\uff09\u3002</span></div>`;
    h += `<div class="px-4 pb-2"><div class="bg-slate-900/60 border border-slate-700 rounded p-3 text-sm space-y-1">
        <div class="flex justify-between"><span>\u53ef\u5408\u6210 <span class="c-card-silver font-bold">\u9280\u5361</span></span><span class="${made[2] ? 'text-green-400' : 'text-slate-500'} font-bold">${made[2]} \u5f35</span></div>
        <div class="flex justify-between"><span>\u53ef\u5408\u6210 <span class="c-card-gold font-bold">\u91d1\u5361</span></span><span class="${made[3] ? 'text-green-400' : 'text-slate-500'} font-bold">${made[3]} \u5f35</span></div>
    </div></div>`;
    h += `<div class="p-4 pt-2"><button class="btn w-full ${can ? 'bg-purple-800 hover:bg-purple-700 border-purple-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed'} py-3 text-lg font-bold" ${can ? '' : 'disabled'} onclick="magicDollSynth()">\u4e00\u9375\u5408\u6210</button></div>`;
    if (!can) h += `<div class="px-4 pb-2 text-slate-500 text-xs text-center">\u9700\u8981\u5df2\u958b\u901a\u5716\u9451\u7684\u540c\u968e\u5361\u5408\u8a08\u6eff 10 \u5f35\u624d\u80fd\u5408\u6210\u3002</div>`;
    
    let _sc = dollExcessSilverCount(), _gc = dollExcessGoldCount();
    h += `<div class="px-4 pb-2 pt-2 border-t border-slate-700/60 space-y-2">
        <div class="text-sm text-slate-300">\ud83c\udfb4 <b>\u591a\u9918\u5361\u7247\u514c\u63db</b> <span class="text-xs text-slate-400">\uff08\u5716\u9451\u5df2\u958b\u91d1\u968e\u7684\u91cd\u8907\u5361\u7247\u30fb<b>\u542b\u5009\u5eab</b>\u5b58\u91cf\uff0c\u80cc\u5305\u512a\u5148\uff09</span></div>
        <div class="flex items-center justify-between bg-slate-900/50 border border-slate-700 rounded px-3 py-2">
            <span class="text-sm">\ud83e\ude86 <span class="c-card-silver font-bold">\u9280\u5361</span> \u2192 \u5a03\u5a03\u888b\u5b50\uff081:1\uff09\u3000\u53ef\u514c\u63db\uff1a<span class="${_sc ? 'c-card-silver' : 'text-slate-500'} font-bold">${_sc} \u5f35</span></span>
            <button class="btn px-3 py-1 text-xs font-bold ${_sc ? 'bg-slate-600 hover:bg-slate-500 border-slate-400' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'}" ${_sc ? '' : 'disabled'} onclick="exchangeSilverForBags(true)">\u5168\u90e8\u514c\u63db</button>
        </div>
        <div class="flex items-center justify-between bg-slate-900/50 border border-slate-700 rounded px-3 py-2">
            <span class="text-sm">\ud83c\udf81 <span class="c-card-gold font-bold">\u91d1\u5361</span> \u2192 \u9ad8\u7d1a\u76d2\u5b50\uff081:1\uff09\u3000\u53ef\u514c\u63db\uff1a<span class="${_gc ? 'c-card-gold' : 'text-slate-500'} font-bold">${_gc} \u5f35</span></span>
            <button class="btn px-3 py-1 text-xs font-bold ${_gc ? 'bg-amber-800 hover:bg-amber-700 border-amber-600' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'}" ${_gc ? '' : 'disabled'} onclick="exchangeGoldForBoxes(true)">\u5168\u90e8\u514c\u63db</button>
        </div></div>`;
    
    let _bag = player.inv.find(i => i.id === 'doll_bag'); let _bagN = _bag ? (_bag.cnt || 1) : 0;
    h += `<div class="px-4 pb-2">
        <div class="flex items-center justify-between bg-slate-900/50 border border-slate-700 rounded px-3 py-2">
            <span class="text-sm">\ud83c\udf81 \u9b54\u6cd5\u5a03\u5a03\u7684\u888b\u5b50\uff1a<span class="${_bagN ? 'text-pink-300' : 'text-slate-500'} font-bold">${_bagN} \u500b</span></span>
            <div class="flex gap-2">
              <button class="btn px-3 py-1 text-xs font-bold ${_bagN ? 'bg-pink-800 hover:bg-pink-700 border-pink-600' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'}" ${_bagN ? '' : 'disabled'} onclick="openDollBag(null,false)">\u958b 1 \u500b</button>
              <button class="btn px-3 py-1 text-xs font-bold ${_bagN ? 'bg-pink-900 hover:bg-pink-800 border-pink-600' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'}" ${_bagN ? '' : 'disabled'} onclick="openDollBag(null,true)">\u5168\u90e8\u958b\u555f</button>
            </div>
        </div></div>`;
    
    let _box = player.inv.find(i => i.id === 'doll_box_high'); let _boxN = _box ? (_box.cnt || 1) : 0;
    h += `<div class="px-4 pb-2">
        <div class="flex items-center justify-between bg-slate-900/50 border border-slate-700 rounded px-3 py-2">
            <span class="text-sm">\ud83c\udf81 \u9ad8\u7d1a\u9b54\u6cd5\u5a03\u5a03\u7684\u76d2\u5b50\uff1a<span class="${_boxN ? 'text-amber-300' : 'text-slate-500'} font-bold">${_boxN} \u500b</span></span>
            <div class="flex gap-2">
              <button class="btn px-3 py-1 text-xs font-bold ${_boxN ? 'bg-amber-800 hover:bg-amber-700 border-amber-600' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'}" ${_boxN ? '' : 'disabled'} onclick="openDollBox(null,false)">\u958b 1 \u500b</button>
              <button class="btn px-3 py-1 text-xs font-bold ${_boxN ? 'bg-amber-900 hover:bg-amber-800 border-amber-600' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'}" ${_boxN ? '' : 'disabled'} onclick="openDollBox(null,true)">\u5168\u90e8\u958b\u555f</button>
            </div>
        </div></div>`;
    
    let _ft = _dollSynthTier, _cn = _dollSynthCount;
    let _rate = (DOLL_SYNTH_RATES[_ft] && DOLL_SYNTH_RATES[_ft][_cn]) || 0;
    let _have = dollTierCount(_ft);
    let _pity = (player.dollPity && player.dollPity[_ft]) || 0;
    let _canSyn = _have >= _cn;
    h += `<div class="px-4 pb-3 pt-2 border-t border-slate-700/60">
        <div class="text-sm text-slate-300 mb-2">\ud83e\ude86 <b>\u9b54\u6cd5\u5a03\u5a03\u5408\u6210</b> <span class="text-xs text-slate-400">\uff08\u653e\u5165 2~4 \u500b\u76f8\u540c\u968e\u7d1a\u2192\u6a5f\u7387\u5f97 1 \u500b\u9ad8\u4e00\u968e\uff1b\u5931\u6557\u9000\u9084 1 \u500b\u3002\u653e 4 \u500b\u5931\u6557\u7d2f\u7a4d\u4fdd\u5e95\uff0c\u6eff 5 \u5fc5\u6210\uff09</span></div>
        <div class="text-xs text-amber-300/90 mb-2">\ud83d\udd12 \u60f3\u4fdd\u7559\u7684\u5a03\u5a03\uff1a\u5728\u80cc\u5305\u9ede\u8a72\u5a03\u5a03 \u2192\u300c\u9396\u5b9a\u300d\uff0c\u5408\u6210\u6642\u5c31<b>\u4e0d\u6703\u88ab\u6d88\u8017</b>\uff1b\u60f3\u5408\u6210\u54ea\u4e9b\u5c31\u628a\u5176\u9918\u9396\u5b9a\u8d77\u4f86\u5373\u53ef\uff08\u540c\u968e\u81ea\u52d5\u6295\u5165\u672a\u9396\u5b9a\u7684\uff09\u3002</div>
        <div class="bg-slate-900/60 border border-slate-700 rounded p-3 text-sm space-y-2">
            <div>\u4f86\u6e90\u968e\u7d1a\uff1a<span class="inline-flex gap-1 ml-1">${[1,2,3,4,5].map(t => `<button class="btn px-2 py-0.5 text-xs ${_ft === t ? 'bg-sky-700 border-sky-400' : 'bg-slate-800 border-slate-600'}" onclick="setDollSynthTier(${t})">${t}\u968e</button>`).join('')}</span></div>
            <div>\u653e\u5165\u6578\u91cf\uff1a<span class="inline-flex gap-1 ml-1">${[2,3,4].map(n => `<button class="btn px-2 py-0.5 text-xs ${_cn === n ? 'bg-sky-700 border-sky-400' : 'bg-slate-800 border-slate-600'}" onclick="setDollSynthCount(${n})">${n} \u500b</button>`).join('')}</span></div>
            <div class="flex justify-between text-xs text-slate-400"><span>\u7b2c ${_ft} \u968e\u53ef\u5408\u6210\uff1a<span class="${_have >= _cn ? 'text-green-400' : 'text-red-400'} font-bold">${_have}</span> \u500b<span class="text-slate-500">\uff08\u672a\u9396\u5b9a\uff09</span></span><span>\u6210\u529f\u7387\uff1a<span class="text-amber-300 font-bold">${_rate}%</span></span><span>\u4fdd\u5e95\uff1a<span class="text-amber-300 font-bold">${_pity}/5</span>${_cn === 4 && _pity >= 5 ? ' <span class="text-green-400 font-bold">\u5fc5\u6210</span>' : ''}</span></div>
            <div class="grid grid-cols-2 gap-2">
                <button class="btn w-full ${_canSyn ? 'bg-purple-800 hover:bg-purple-700 border-purple-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed'} py-2 text-sm font-bold" ${_canSyn ? '' : 'disabled'} onclick="dollSynth(${_ft},${_cn})">\u5408\u6210</button>
                <button class="btn w-full ${_canSyn ? 'bg-purple-900 hover:bg-purple-800 border-purple-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed'} py-2 text-sm font-bold" ${_canSyn ? '' : 'disabled'} onclick="dollSynthAll(${_ft},${_cn})">\u5168\u90e8\u5408\u6210</button>
            </div>
        </div></div>`;
    
    let _t6 = dollTierCount(6), _canRe = _t6 >= 2;
    h += `<div class="px-4 pb-3 pt-0">
        <div class="bg-slate-900/60 border border-slate-700 rounded p-3 text-sm space-y-2">
            <div class="text-sm text-slate-300">\ud83d\udd04 <b>6 \u968e\u91cd\u7d44</b> <span class="text-xs text-slate-400">\uff08\u6d88\u8017 2 \u500b\u7b2c 6 \u968e \u2192 <b class="text-rose-300">\u5fc5\u5f97</b> 1 \u500b\u300c\u8207\u6750\u6599\u4e0d\u540c\u300d\u7684\u7b2c 6 \u968e\uff1b\u56db\u96bb\u516d\u968e\u5a03\u5a03\u4e92\u63db\u7528\uff09</span></div>
            <div class="flex justify-between text-xs text-slate-400"><span>\u7b2c 6 \u968e\u53ef\u91cd\u7d44\uff1a<span class="${_canRe ? 'text-green-400' : 'text-red-400'} font-bold">${_t6}</span> \u500b<span class="text-slate-500">\uff08\u672a\u9396\u5b9a\uff09</span></span></div>
            <div class="grid grid-cols-2 gap-2">
                <button class="btn w-full ${_canRe ? 'bg-rose-800 hover:bg-rose-700 border-rose-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed'} py-2 text-sm font-bold" ${_canRe ? '' : 'disabled'} onclick="dollRerollT6()">\u91cd\u7d44</button>
                <button class="btn w-full ${_canRe ? 'bg-rose-900 hover:bg-rose-800 border-rose-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed'} py-2 text-sm font-bold" ${_canRe ? '' : 'disabled'} onclick="dollRerollT6All()">\u5168\u90e8\u91cd\u7d44</button>
            </div>
        </div></div>`;
    div.innerHTML = h;
}




const _CARD_ELE = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730', none: '\u7121', holy: '\u8056', dark: '\u95c7', undead: '\u4e0d\u6b7b', light: '\u5149' };
let _cardBookOpen = false;
let _cardBookRegion = CARD_REGIONS[0].key;

function openCardBook() {
    if (!player.cardDex) player.cardDex = {};
    if (typeof mergeSharedIntoPlayer === 'function' && mergeSharedIntoPlayer('card') && typeof calcStats === 'function') calcStats();   
    if (typeof closeModal === 'function') closeModal();   
    _cardBookOpen = true;
    let el = document.getElementById('card-book'); if (!el) return;
    el.classList.remove('hidden');
    renderCardBook();
}
function closeCardBook() {
    _cardBookOpen = false;
    let el = document.getElementById('card-book'); if (el) el.classList.add('hidden');
}
function cardBookTab(key) { _cardBookRegion = key; renderCardBook(); }
function cardBookBackdrop(ev) { if (ev && ev.target && ev.target.id === 'card-book') closeCardBook(); }

function _cardMobImg(mob, name) { return mob.img || ('assets/icons/monsters/' + name + '.png'); }

function _codexMobThumbHtml(nm, mi, silh) {
    let fb = mi.fb.concat(['assets/ui/missing-icon.png']).join('|');
    let single = `<img src="${mi.src}" data-fb="${fb}" alt="${nm}" class="w-16 h-16 object-contain${silh}" onerror="_mobImgErr(this)">`;
    if (silh) return single;   
    if (!(typeof MOB_ANIM_NAMES !== 'undefined' && MOB_ANIM_NAMES.has(nm))) return single;
    let hasS = (typeof MOB_ANIM_SPRITE_SHADOW !== 'undefined') && MOB_ANIM_SPRITE_SHADOW.has(nm);
    let hasW = (typeof MOB_ANIM_WEAPON_FX !== 'undefined') && MOB_ANIM_WEAPON_FX.has(nm);
    let hasW2 = (typeof MOB_ANIM_WEAPON_FX2 !== 'undefined') && MOB_ANIM_WEAPON_FX2.has(nm);
    if (!hasS && !hasW && !hasW2) return single;   
    let enc = encodeURIComponent(nm);
    let _dp = (typeof MOB_ANIM_8DIR !== 'undefined' && MOB_ANIM_8DIR.has(nm)) ? 'd6/' : '';   
    let st = 'position:absolute;top:0;left:0;width:64px;height:64px;object-fit:contain;';
    let L = '';
    if (hasS) L += `<img src="assets/anim/${enc}/${_dp}idle_s_0.png" style="${st}mix-blend-mode:multiply" alt="" aria-hidden="true" onerror="this.style.display='none'">`;
    L += `<img src="${mi.src}" data-fb="${fb}" alt="${nm}" style="${st}" onerror="_mobImgErr(this)">`;
    if (hasW) L += `<img src="assets/anim/${enc}/${_dp}idle_w_0.png" style="${st}mix-blend-mode:screen" alt="" aria-hidden="true" onerror="this.style.display='none'">`;
    if (hasW2) L += `<img src="assets/anim/${enc}/${_dp}idle_w2_0.png" style="${st}mix-blend-mode:screen" alt="" aria-hidden="true" onerror="this.style.display='none'">`;
    return `<div style="position:relative;width:64px;height:64px">${L}</div>`;
}

function renderCardBook() {
    let host = document.getElementById('card-book-body'); if (!host) return;
    
    let tabHost = document.getElementById('card-book-tabs');
    if (tabHost) {
        tabHost.innerHTML = CARD_REGIONS.map(reg => {
            let t = cardRegionTier(reg.key);
            let active = (reg.key === _cardBookRegion);
            let badge = t > 0 ? `<span class="${CARD_TIERS[t - 1].col}"> \u25cf</span>` : '';
            return `<button onclick="cardBookTab('${reg.key}')" class="btn px-3 py-1.5 text-sm font-bold whitespace-nowrap ${active ? 'bg-amber-800 border-amber-500 text-amber-100' : 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700'}">${reg.name}${badge}</button>`;
        }).join('');
    }
    
    let reg = CARD_REGIONS.find(r => r.key === _cardBookRegion) || CARD_REGIONS[0];
    let names = CARD_REGION_MOBS[reg.key] || [];
    let total = names.length;
    let cP = names.filter(n => cardDexTier(n) >= 1).length;
    let cS = names.filter(n => cardDexTier(n) >= 2).length;
    let cG = names.filter(n => cardDexTier(n) >= 3).length;
    let rt = cardRegionTier(reg.key);
    let lab = CARD_STAT_LABEL[reg.stat] || reg.stat;
    let bonusLine = CARD_TIERS.map(x => x.t).map(tt => {    
        let on = rt >= tt;
        return `<span class="${on ? CARD_TIERS[tt - 1].col + ' font-bold' : 'text-slate-500'}">\u5168${CARD_TIERS[tt - 1].sfx} ${lab}+${reg.vals[tt - 1]}${on ? ' \u2713' : ''}</span>`;
    }).join('<span class="text-slate-600 mx-1">/</span>');

    let head = `<div class="lm-book-heading flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <div class="text-xl font-bold text-amber-200">${reg.name}<span class="text-sm text-slate-400 font-normal ml-2">\u6536\u96c6 \u666e${cP} / \u9280${cS} / \u91d1${cG}${CARD_TIERS.length > 3 ? ' / \u767d\u91d1' + names.filter(n => cardDexTier(n) >= 4).length + ' / \u947d\u77f3' + names.filter(n => cardDexTier(n) >= 5).length : ''}\u3000\u5171 ${total} \u7a2e</span></div>
        <div class="text-sm">\u5b8c\u6210\u52a0\u6210\uff08\u53d6\u6700\u9ad8\uff09\uff1a${bonusLine}</div>
    </div>`;

    let cards = names.map(nm => {
        let info = CARD_MOB_INFO[nm]; let mob = info.mob;
        let tier = cardDexTier(nm);
        let _mi = (typeof mobStillImg === 'function') ? mobStillImg(nm, mob.img, false) : { src: _cardMobImg(mob, nm), fb: [] };   
        let silh = tier <= 0 ? ' card-silhouette' : '';
        let nameHtml = tier >= 1
            ? `<div class="text-sm font-bold text-white truncate" title="${nm}">${nm}</div><div class="text-[11px] text-slate-500">Lv ${mob.lv || '?'}</div>`
            : `<div class="text-sm font-bold text-slate-500">\uff1f\uff1f\uff1f</div>`;
        let info2 = '';
        if (tier >= 2) {
            let ele = _CARD_ELE[mob.e] || mob.e || '\u7121';
            info2 += `<div class="text-[11px] text-slate-300">HP ${mob.hp != null ? mob.hp : '?'}\u30fb\u5c6c\u6027 ${ele}</div>`;
        }
        if (tier >= 3) {
            info2 += `<div class="text-[11px] text-slate-300">AC ${mob.ac != null ? mob.ac : '?'}\u30fbMR ${mob.mr != null ? mob.mr : '?'}</div>`;
            let maps = (CARD_MOB_MAPS[nm] || []).map(_cardMapName);
            let seen = {}; maps = maps.filter(x => (seen[x] ? false : (seen[x] = true)));
            let shown = maps.slice(0, 5).join('\u3001') + (maps.length > 5 ? ' \u2026' : '');
            if (typeof window.__afkDgBossName === 'function' && window.__afkDgBossName(nm)) shown = '\u526f\u672c';   
            info2 += `<div class="text-[11px] text-slate-400 leading-tight mt-0.5">\u51fa\u6c92\uff1a${shown || '\u2014'}</div>`;
        }
        let tierBadge = tier > 0 ? `<span class="absolute top-1 right-1 text-[10px] px-1 rounded ${CARD_TIERS[tier - 1].col} bg-black/50 font-bold">${CARD_TIERS[tier - 1].sfx}</span>` : '';
        return `<div class="lm-book-tile relative bg-slate-800/70 border ${tier > 0 ? 'border-slate-600' : 'border-slate-700/60'} rounded-lg p-2 flex flex-col items-center gap-1 w-[136px]">
            ${tierBadge}
            ${_codexMobThumbHtml(nm, _mi, silh)}
            <div class="text-center w-full">${nameHtml}${info2}</div>
        </div>`;
    }).join('');

    host.innerHTML = head + `<div class="lm-book-grid flex flex-wrap gap-2 justify-center">${cards || '<div class="text-slate-500 p-8">\u6b64\u5730\u5340\u66ab\u7121\u53ef\u6536\u96c6\u7684\u602a\u7269\u3002</div>'}</div>`;
}
