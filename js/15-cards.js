







const CARD_TIERS = [
    { t: 1, key: 'p', sfx: '普卡', col: 'c-card-common', img: 'assets/icons/items/普卡.png', price: 100, weight: 50 },
    { t: 2, key: 's', sfx: '銀卡', col: 'c-card-silver', img: 'assets/icons/items/銀卡.png', price: 1000, weight: 10 },
    { t: 3, key: 'g', sfx: '金卡', col: 'c-card-gold',   img: 'assets/icons/items/金卡.png', price: 10000, weight: 1 }
];
function cardId(name, tier) { return 'card_' + CARD_TIERS[tier - 1].key + '_' + name; }



const CARD_REGIONS = [
    { key: 'silverknight', name: '銀騎士村',   stat: 'mhp',      vals: [3, 5, 10],  maps: ['silver_knight', 'training'] },
    { key: 'fairyforest',  name: '妖精森林',   stat: 'mmp',      vals: [3, 5, 10],  maps: ['zone_01', 'zone_15', 'zone_16', 'zone_17'] },
    { key: 'talkingisland',name: '說話之島',   stat: 'mpR',      vals: [1, 2, 3],   maps: ['talking_island_port', 'talking_island', 'zone_13', 'zone_14'] },
    { key: 'burningwillow',name: '燃柳',       stat: 'hpR',      vals: [1, 2, 3],   maps: ['elf_forest', 'pirate_wild', 'pirate_dungeon', 'elf_grave', 'hidden_cave'] },
    { key: 'gludin',       name: '古魯丁',     stat: 'dr',       vals: [1, 2, 3],   maps: ['gludio', 'zone_06', 'zone_07', 'zone_08', 'zone_09', 'zone_10', 'zone_11', 'zone_12'] },
    { key: 'kent',         name: '肯特',       stat: 'mhp',      vals: [3, 5, 10],  maps: ['kent'] },
    { key: 'windwood',     name: '風木',       stat: 'weight',   vals: [10, 30, 50],maps: ['windwood_dungeon', 'windwood', 'desert', 'zone_22', 'zone_23', 'zone_24', 'zone_25', 'zone_32', 'zone_33', 'hidden_antqueen'] },
    { key: 'heine',        name: '海音',       stat: 'extraMp',  vals: [1, 2, 3],   maps: ['heine', 'mirror_forest', 'zone_34', 'zone_35', 'zone_36', 'eva_kingdom', 'fafurion_lair'] },
    { key: 'giran',        name: '奇岩',       stat: 'weight',   vals: [10, 20, 30],maps: ['giran', 'zone_18', 'zone_19', 'zone_20', 'zone_21'] },
    { key: 'dragonvalley', name: '龍之谷',     stat: 'extraDmg', vals: [1, 2, 3],   maps: ['dragon_valley', 'zone_26', 'zone_27', 'zone_28', 'zone_29', 'zone_30', 'zone_31', 'antaras_lair', 'silent_outer'] },
    { key: 'witon',        name: '威頓',       stat: 'resFire',  vals: [1, 2, 3],   maps: ['fire_dragon', 'valakas_lair'] },
    { key: 'oren',         name: '歐瑞',       stat: 'resWater', vals: [1, 2, 3],   maps: ['zone_02', 'zone_03', 'zone_04', 'zone_05', 'zone_37', 'zone_38', 'zone_39', 'zone_40', 'zone_41', 'hidden_lab_nolife', 'hidden_lab_darkmagic', 'hidden_seal_spirit', 'hidden_seal_monster', 'hidden_seal_demon', 'crystal_cave1', 'crystal_cave2', 'crystal_cave3', 'shadow_temple'] },
    { key: 'aden',         name: '亞丁',       stat: 'resWind',  vals: [1, 2, 3],   maps: ['twilight_mt', 'dream_island'] },
    { key: 'tower',        name: '傲慢之塔',   stat: 'extraHit', vals: [1, 2, 3],   maps: '__pride__' },
    { key: 'rastabad',     name: '拉斯塔巴德', stat: 'mr',       vals: [1, 3, 5],   maps: ['rastabad_cave1', 'rastabad_cave2', 'rastabad_cave3', 'rastabad_gate', 'giant_tomb', 'demon_temple', 'rastabad_beast', 'dark_magic_lab', 'necro_training', 'elder_room', 'king_baranka_room', 'law_king_room', 'necro_king_room', 'assassin_king_room'] },
    { key: 'rift',         name: '時空裂痕',   stat: 'resEarth', vals: [1, 2, 3],   maps: ['thebes_desert', 'thebes_pyramid', 'thebes_temple', 'tikal_area', 'tikal_deep', 'tikal_altar', 'sunrise_castle', 'sunrise_east', 'sunrise_west', 'sunrise_north'] },
    
    
    
    { key: 'oblivion',     name: '遺忘之島',   stat: 'resWater', vals: [1, 2, 3],   maps: ['oblivion_travel', 'oblivion_island'] },
    { key: 'sanctuary',    name: '黑暗妖精聖地', stat: 'mr',     vals: [1, 3, 5],   maps: ['dark_elf_sanctuary', 'cursed_dark_elf_sanctuary', 'collapsed_elder_council_hall'] },
    
    
    { key: 'antharas',     name: '安塔瑞斯巢穴', stat: 'resEarth', vals: [1, 2, 3], maps: ['antharas_nest_1', 'antharas_nest_2', 'antharas_nest_3', 'antharas_lair'] }
];
const CARD_STAT_LABEL = { mhp: 'HP', mmp: 'MP', mpR: 'MP自動恢復量', hpR: 'HP自動恢復量', dr: '傷害減免', weight: '負重上限', extraMp: '額外魔法點數', extraDmg: '額外傷害', extraHit: '額外命中', mr: 'MR', resFire: '火屬性抗性', resWater: '水屬性抗性', resWind: '風屬性抗性', resEarth: '地屬性抗性' };




const CARD_SPECIAL_MOBS = { lindvior: { region: 'aden', mapLabel: '野外（持有任意幼龍蛋時極低機率遭遇）' },
    
    
    
    ant_kama_flame_king:  { region: 'antharas', mapLabel: '侵蝕的安塔瑞斯巢穴入口（區域頭目）' },
    ant_kama_nan_king:    { region: 'antharas', mapLabel: '侵蝕的安塔瑞斯巢穴通道（區域頭目）' },
    ant_kama_king:        { region: 'antharas', mapLabel: '侵蝕的安塔瑞斯巢穴深處（區域頭目）' },
    ant_antharas_eroded:  { region: 'antharas', mapLabel: '侵蝕的安塔瑞斯棲息地（最深處頭目）' },
};


const _CARD_MAP_NAMES = {};
(function () {
    if (typeof MAP_REGIONS !== 'undefined') MAP_REGIONS.forEach(r => r.maps.forEach(m => { _CARD_MAP_NAMES[m.v] = m.t; }));
    if (typeof HIDDEN_AREA_NAMES !== 'undefined') for (let k in HIDDEN_AREA_NAMES) _CARD_MAP_NAMES[k] = HIDDEN_AREA_NAMES[k];
    if (typeof SANCTUARY_MAP_NAMES !== 'undefined') for (let k in SANCTUARY_MAP_NAMES) _CARD_MAP_NAMES[k] = SANCTUARY_MAP_NAMES[k];   
    
    if (!_CARD_MAP_NAMES['oblivion_travel']) _CARD_MAP_NAMES['oblivion_travel'] = '遺忘之島途中';
    if (!_CARD_MAP_NAMES['oblivion_island']) _CARD_MAP_NAMES['oblivion_island'] = '遺忘之島';
    _CARD_MAP_NAMES['windwood_dungeon'] = '風木地監';
    
    if (typeof ANTHARAS_AREA_NAMES !== 'undefined') for (let k in ANTHARAS_AREA_NAMES) _CARD_MAP_NAMES[k] = ANTHARAS_AREA_NAMES[k];
})();
function _cardMapName(k) {
    if (_CARD_MAP_NAMES[k]) return _CARD_MAP_NAMES[k];
    let sp = k.match(/^__special_(.+)$/); if (sp && CARD_SPECIAL_MOBS[sp[1]]) return CARD_SPECIAL_MOBS[sp[1]].mapLabel;   
    let m = k.match(/^pride_f(\d+)$/); if (m) return '傲慢之塔' + m[1] + '樓';
    m = k.match(/^pride_(\d+)_(\d+)$/); if (m) return '傲慢之塔' + m[1] + '~' + m[2] + '樓';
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
                if (mob.race === '血盟' || mob.race === '建築') return;   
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
                n: nm + ' 的' + ct.sfx, type: 'misc', eff: 'card', cardTier: ct.t, cardMob: nm,
                c: ct.col, img: ct.img, p: ct.price, gachaWeight: ct.weight,
                d: '怪物卡片。使用以在卡片收集冊中登錄「' + nm + '」（' + ct.sfx + '效果）。'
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
    if (!mob || mob.race === '血盟' || mob.race === '建築') return;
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
function _cardRefundMsg(overflow) { if (overflow <= 0) return ''; let bS = Math.floor(overflow / 10), bP = overflow % 10; return [bS > 0 ? bS + ' 張銀卡' : '', bP > 0 ? bP + ' 張普卡' : ''].filter(Boolean).join('、'); }

function acquireCard(name, tier, count) {
    count = Math.max(1, count || 1);
    if (!DB.items[cardId(name, tier)]) return;
    let ct = CARD_TIERS[tier - 1];
    if (cardDexScore(name) >= 100) { gainItem(cardId(name, tier), count); return; }   
    let oldTier = cardDexTier(name);
    let r = _cardRegister(name, tier, count);
    if (count > r.useN) gainItem(cardId(name, tier), count - r.useN);   
    let rf = _cardRefundMsg(r.overflow);
    logSys(`<span class="${ct.col} font-bold">🎴 自動登錄「${name}」</span>` + (r.useN > 1 ? `<span class="text-slate-400">（${r.useN} 張）</span>` : '') + (rf ? `<span class="text-amber-300">（開通退費 ${rf}）</span>` : ''));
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
        logSys(`<span class="${ct.col} font-bold">「${nm}」</span><span class="text-slate-400"> 的圖鑑已開通，無法使用。</span>`);
        if (typeof closeModal === 'function') closeModal();
        return;
    }
    
    let have = item.cnt || 1;
    let r = _cardRegister(nm, tier, have);
    if (have > r.useN) item.cnt = have - r.useN; else player.inv = player.inv.filter(i => i.uid !== item.uid);
    logSys(`<span class="${ct.col} font-bold">卡片收集冊登錄了「${nm}」！</span>` + (r.useN > 1 ? `<span class="text-slate-400">（自動使用 ${r.useN} 張）</span>` : ''));
    if (r.overflow > 0) logSys(`<span class="text-amber-300 font-bold">🎴 開通退費：</span>「${nm}」溢出 ${r.overflow} 分，退還 ${_cardRefundMsg(r.overflow)}。`);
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
        logSys('<span class="text-slate-400">魔法娃娃商人：你身上沒有可合成的卡片（需已開通圖鑑的同階卡合計滿 10 張）。</span>');
    } else {
        let parts = [];
        if (made[2]) parts.push(`<span class="c-card-silver font-bold">銀卡 ×${made[2]}</span>`);
        if (made[3]) parts.push(`<span class="c-card-gold font-bold">金卡 ×${made[3]}</span>`);
        logSys(`<span class="text-amber-200">魔法娃娃商人為你合成了 ${parts.join('、')}！</span>`);
    }
    try { if (typeof autoSortInventory === 'function') autoSortInventory(); } catch (e) {}   
    if (typeof renderTabs === 'function') renderTabs(true);
    if (typeof saveGame === 'function') saveGame();
    let _c = document.getElementById('interaction-content'); if (_c) renderCardSynth(_c);   
}



const DOLL_BAG_POOL = [['doll_野狼寶寶',1175],['doll_史巴托',1175],['doll_奎斯坦修',1175],['doll_稻草人',1175],['doll_蛇女',1175],['doll_肥肥',1175],['doll_希爾黛斯',1175],['doll_石頭高崙',1175],['doll_長老',100],['doll_雪怪',100],['doll_亞力安',100],['doll_美人魚',100],['doll_小思克巴',100],['doll_巨人',100]];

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
    if (!bag) { logSys('<span class="text-slate-400">沒有魔法娃娃的袋子可開。</span>'); return; }
    bag.cnt = bag.cnt || 1;
    if (bag.cnt <= 0) { logSys('<span class="text-slate-400">沒有魔法娃娃的袋子可開。</span>'); return; }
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
    logSys(`🪆 打開魔法娃娃的袋子，獲得：${parts.join('、')}。`);
    if (typeof calcStats === 'function') calcStats();
    if (typeof renderTabs === 'function') renderTabs(true);
    if (typeof updateUI === 'function') updateUI();
    if (typeof saveGame === 'function') saveGame();
    let _c = document.getElementById('interaction-content'); if (_c) renderCardSynth(_c);
}


function openDollBox(item, all) {
    let box = player.inv.find(i => i.id === 'doll_box_high');
    if (!box) { logSys('<span class="text-slate-400">沒有高級魔法娃娃的盒子可開。</span>'); return; }
    box.cnt = box.cnt || 1;
    if (box.cnt <= 0) { logSys('<span class="text-slate-400">沒有高級魔法娃娃的盒子可開。</span>'); return; }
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
    logSys(`🎁 打開高級魔法娃娃的盒子，獲得：${parts.join('、')}。`);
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
        if (changed) saveWarehouse(w);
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
    if (total <= 0) { logSys('<span class="text-slate-400">沒有可兌換的多餘銀卡（需「圖鑑已開金階」的重複銀卡）。</span>'); return; }
    let n = all ? total : 1;
    let got = _dollCardExchange(pool, n, 'doll_bag', 2);
    if (got > 0) logSys(`🎴 → 🪆 用 <span class="c-card-silver font-bold">${got} 張多餘銀卡</span> 兌換了 <span class="text-pink-300 font-bold">${got} 個魔法娃娃的袋子</span>。`);
}

function exchangeGoldForBoxes(all) {
    let pool = dollExcessGoldCards();
    let total = pool.reduce((s, it) => s + (it.cnt || 1), 0) + _dollWhExcessCount(3);   
    if (total <= 0) { logSys('<span class="text-slate-400">沒有可兌換的多餘金卡（需「圖鑑已開金階」的重複金卡）。</span>'); return; }
    let n = all ? total : 1;
    let got = _dollCardExchange(pool, n, 'doll_box_high', 3);
    if (got > 0) logSys(`🎴 → 🎁 用 <span class="c-card-gold font-bold">${got} 張多餘金卡</span> 兌換了 <span class="text-amber-300 font-bold">${got} 個高級魔法娃娃的盒子</span>。`);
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
    if (ids.length > shown.length) shown.push(`等 ${ids.length} 種`);
    return shown.join('、');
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
    if (!DOLL_SYNTH_RATES[fromTier] || !DOLL_SYNTH_RATES[fromTier][count]) { logSys('<span class="text-red-400">無效的合成設定。</span>'); return; }
    if (dollTierCount(fromTier) < count) { logSys(`<span class="text-red-400 font-bold">第 ${fromTier} 階魔法娃娃不足 ${count} 個。</span>`); return; }
    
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
        
        logSys(`<span class="text-amber-200 font-bold">🪆 合成成功！</span>獲得 <span class="${DB.items[pick].c || ''} font-bold">${DB.items[pick].n}</span>。` + (guaranteed ? ' <span class="text-amber-300 text-xs">(保底達成)</span>' : ''));
    } else {
        let back = consumed[Math.floor(_dollRng('synthF', seq) * consumed.length)] || consumed[0];
        gainItem(back, 1, true, true);
        if (count === 4) player.dollPity[fromTier] = (player.dollPity[fromTier] || 0) + 1;   
        logSys(`<span class="text-slate-400">🪆 合成失敗…</span>退還 <span class="${DB.items[back].c || ''}">${DB.items[back].n}</span>。` + (count === 4 ? ` <span class="text-amber-300 text-xs">(第${fromTier}階保底 ${player.dollPity[fromTier]}/5)</span>` : ''));
    }
    _dollAfterChange();
}
function dollSynthAll(fromTier, count) {
    fromTier = +fromTier; count = +count;
    if (!DOLL_SYNTH_RATES[fromTier] || !DOLL_SYNTH_RATES[fromTier][count]) { logSys('<span class="text-red-400">無效的合成設定。</span>'); return; }
    let snapshot = _dollBatchSnapshot(fromTier, count);
    if (!snapshot.groups.length) { logSys(`<span class="text-red-400 font-bold">第 ${fromTier} 階魔法娃娃不足 ${count} 個（未鎖定）。</span>`); return; }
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
    if (made) details.push(`獲得 ${made}`);
    if (refunds) details.push(`失敗退還 ${refunds}`);
    if (sum.guaranteed) details.push(`保底成功 ${sum.guaranteed} 次`);
    logSys(`<span class="text-amber-200 font-bold">🪆 全部合成完成！</span><span class="text-slate-300">第 ${fromTier} 階每次消耗 ${count} 個，共嘗試 ${sum.tries} 次，成功 ${sum.success} 次，失敗 ${sum.fail} 次${details.length ? '；' + details.join('；') : ''}。</span>`);
    _dollAfterChange();
}


function dollRerollT6() {
    if (dollTierCount(6) < 2) { logSys('<span class="text-red-400 font-bold">第 6 階魔法娃娃不足 2 個（未鎖定）。</span>'); return; }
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
    logSys(`<span class="text-rose-300 font-bold">🔄 6 階重組完成！</span>消耗 2 個第 6 階，獲得 <span class="${DB.items[pick].c || ''} font-bold">${DB.items[pick].n}</span>。`);   
    _dollAfterChange();
}
function dollRerollT6All() {
    let snapshot = _dollBatchSnapshot(6, 2);
    if (!snapshot.groups.length) { logSys('<span class="text-red-400 font-bold">第 6 階魔法娃娃不足 2 個（未鎖定）。</span>'); return; }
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
    logSys(`<span class="text-rose-300 font-bold">🔄 全部重組完成！</span><span class="text-slate-300">共重組 ${sum.tries} 次${made ? '，獲得 ' + made : ''}。</span>`);
    _dollAfterChange();
}

let _dollSynthTier = 1, _dollSynthCount = 2;
function setDollSynthTier(t) { _dollSynthTier = +t; let _c = document.getElementById('interaction-content'); if (_c) renderCardSynth(_c); }
function setDollSynthCount(n) { _dollSynthCount = +n; let _c = document.getElementById('interaction-content'); if (_c) renderCardSynth(_c); }

function renderCardSynth(div) {
    let made = _cardSynthPlan();
    let can = (made[2] + made[3]) > 0;
    let h = `<div class="p-4 text-slate-300 leading-relaxed">魔法娃娃商人：把重複的卡片交給我吧。<br>
        <b>任意 10 張已開通圖鑑的<span class="c-card-common font-bold">普卡</span></b> → 1 張 <span class="c-card-silver font-bold">銀卡</span>；
        <b>任意 10 張<span class="c-card-silver font-bold">銀卡</span></b> → 1 張 <span class="c-card-gold font-bold">金卡</span>。<span class="text-slate-400 text-sm">（不同怪的卡也能湊）</span>
        <br><span class="text-slate-400 text-sm">合成出的高階卡＝那 10 張材料中<b>「數量最多」的怪</b>。我會自動檢查你<b>身上攜帶</b>的所有卡片並一次合成（普卡合成出的銀卡會一起參與金卡合成；倉庫裡的卡不算）。</span></div>`;
    h += `<div class="px-4 pb-2"><div class="bg-slate-900/60 border border-slate-700 rounded p-3 text-sm space-y-1">
        <div class="flex justify-between"><span>可合成 <span class="c-card-silver font-bold">銀卡</span></span><span class="${made[2] ? 'text-green-400' : 'text-slate-500'} font-bold">${made[2]} 張</span></div>
        <div class="flex justify-between"><span>可合成 <span class="c-card-gold font-bold">金卡</span></span><span class="${made[3] ? 'text-green-400' : 'text-slate-500'} font-bold">${made[3]} 張</span></div>
    </div></div>`;
    h += `<div class="p-4 pt-2"><button class="btn w-full ${can ? 'bg-purple-800 hover:bg-purple-700 border-purple-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed'} py-3 text-lg font-bold" ${can ? '' : 'disabled'} onclick="magicDollSynth()">一鍵合成</button></div>`;
    if (!can) h += `<div class="px-4 pb-2 text-slate-500 text-xs text-center">需要已開通圖鑑的同階卡合計滿 10 張才能合成。</div>`;
    
    let _sc = dollExcessSilverCount(), _gc = dollExcessGoldCount();
    h += `<div class="px-4 pb-2 pt-2 border-t border-slate-700/60 space-y-2">
        <div class="text-sm text-slate-300">🎴 <b>多餘卡片兌換</b> <span class="text-xs text-slate-400">（圖鑑已開金階的重複卡片・<b>含倉庫</b>存量，背包優先）</span></div>
        <div class="flex items-center justify-between bg-slate-900/50 border border-slate-700 rounded px-3 py-2">
            <span class="text-sm">🪆 <span class="c-card-silver font-bold">銀卡</span> → 娃娃袋子（1:1）　可兌換：<span class="${_sc ? 'c-card-silver' : 'text-slate-500'} font-bold">${_sc} 張</span></span>
            <button class="btn px-3 py-1 text-xs font-bold ${_sc ? 'bg-slate-600 hover:bg-slate-500 border-slate-400' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'}" ${_sc ? '' : 'disabled'} onclick="exchangeSilverForBags(true)">全部兌換</button>
        </div>
        <div class="flex items-center justify-between bg-slate-900/50 border border-slate-700 rounded px-3 py-2">
            <span class="text-sm">🎁 <span class="c-card-gold font-bold">金卡</span> → 高級盒子（1:1）　可兌換：<span class="${_gc ? 'c-card-gold' : 'text-slate-500'} font-bold">${_gc} 張</span></span>
            <button class="btn px-3 py-1 text-xs font-bold ${_gc ? 'bg-amber-800 hover:bg-amber-700 border-amber-600' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'}" ${_gc ? '' : 'disabled'} onclick="exchangeGoldForBoxes(true)">全部兌換</button>
        </div></div>`;
    
    let _bag = player.inv.find(i => i.id === 'doll_bag'); let _bagN = _bag ? (_bag.cnt || 1) : 0;
    h += `<div class="px-4 pb-2">
        <div class="flex items-center justify-between bg-slate-900/50 border border-slate-700 rounded px-3 py-2">
            <span class="text-sm">🎁 魔法娃娃的袋子：<span class="${_bagN ? 'text-pink-300' : 'text-slate-500'} font-bold">${_bagN} 個</span></span>
            <div class="flex gap-2">
              <button class="btn px-3 py-1 text-xs font-bold ${_bagN ? 'bg-pink-800 hover:bg-pink-700 border-pink-600' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'}" ${_bagN ? '' : 'disabled'} onclick="openDollBag(null,false)">開 1 個</button>
              <button class="btn px-3 py-1 text-xs font-bold ${_bagN ? 'bg-pink-900 hover:bg-pink-800 border-pink-600' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'}" ${_bagN ? '' : 'disabled'} onclick="openDollBag(null,true)">全部開啟</button>
            </div>
        </div></div>`;
    
    let _box = player.inv.find(i => i.id === 'doll_box_high'); let _boxN = _box ? (_box.cnt || 1) : 0;
    h += `<div class="px-4 pb-2">
        <div class="flex items-center justify-between bg-slate-900/50 border border-slate-700 rounded px-3 py-2">
            <span class="text-sm">🎁 高級魔法娃娃的盒子：<span class="${_boxN ? 'text-amber-300' : 'text-slate-500'} font-bold">${_boxN} 個</span></span>
            <div class="flex gap-2">
              <button class="btn px-3 py-1 text-xs font-bold ${_boxN ? 'bg-amber-800 hover:bg-amber-700 border-amber-600' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'}" ${_boxN ? '' : 'disabled'} onclick="openDollBox(null,false)">開 1 個</button>
              <button class="btn px-3 py-1 text-xs font-bold ${_boxN ? 'bg-amber-900 hover:bg-amber-800 border-amber-600' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'}" ${_boxN ? '' : 'disabled'} onclick="openDollBox(null,true)">全部開啟</button>
            </div>
        </div></div>`;
    
    let _ft = _dollSynthTier, _cn = _dollSynthCount;
    let _rate = (DOLL_SYNTH_RATES[_ft] && DOLL_SYNTH_RATES[_ft][_cn]) || 0;
    let _have = dollTierCount(_ft);
    let _pity = (player.dollPity && player.dollPity[_ft]) || 0;
    let _canSyn = _have >= _cn;
    h += `<div class="px-4 pb-3 pt-2 border-t border-slate-700/60">
        <div class="text-sm text-slate-300 mb-2">🪆 <b>魔法娃娃合成</b> <span class="text-xs text-slate-400">（放入 2~4 個相同階級→機率得 1 個高一階；失敗退還 1 個。放 4 個失敗累積保底，滿 5 必成）</span></div>
        <div class="text-xs text-amber-300/90 mb-2">🔒 想保留的娃娃：在背包點該娃娃 →「鎖定」，合成時就<b>不會被消耗</b>；想合成哪些就把其餘鎖定起來即可（同階自動投入未鎖定的）。</div>
        <div class="bg-slate-900/60 border border-slate-700 rounded p-3 text-sm space-y-2">
            <div>來源階級：<span class="inline-flex gap-1 ml-1">${[1,2,3,4,5].map(t => `<button class="btn px-2 py-0.5 text-xs ${_ft === t ? 'bg-sky-700 border-sky-400' : 'bg-slate-800 border-slate-600'}" onclick="setDollSynthTier(${t})">${t}階</button>`).join('')}</span></div>
            <div>放入數量：<span class="inline-flex gap-1 ml-1">${[2,3,4].map(n => `<button class="btn px-2 py-0.5 text-xs ${_cn === n ? 'bg-sky-700 border-sky-400' : 'bg-slate-800 border-slate-600'}" onclick="setDollSynthCount(${n})">${n} 個</button>`).join('')}</span></div>
            <div class="flex justify-between text-xs text-slate-400"><span>第 ${_ft} 階可合成：<span class="${_have >= _cn ? 'text-green-400' : 'text-red-400'} font-bold">${_have}</span> 個<span class="text-slate-500">（未鎖定）</span></span><span>成功率：<span class="text-amber-300 font-bold">${_rate}%</span></span><span>保底：<span class="text-amber-300 font-bold">${_pity}/5</span>${_cn === 4 && _pity >= 5 ? ' <span class="text-green-400 font-bold">必成</span>' : ''}</span></div>
            <div class="grid grid-cols-2 gap-2">
                <button class="btn w-full ${_canSyn ? 'bg-purple-800 hover:bg-purple-700 border-purple-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed'} py-2 text-sm font-bold" ${_canSyn ? '' : 'disabled'} onclick="dollSynth(${_ft},${_cn})">合成</button>
                <button class="btn w-full ${_canSyn ? 'bg-purple-900 hover:bg-purple-800 border-purple-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed'} py-2 text-sm font-bold" ${_canSyn ? '' : 'disabled'} onclick="dollSynthAll(${_ft},${_cn})">全部合成</button>
            </div>
        </div></div>`;
    
    let _t6 = dollTierCount(6), _canRe = _t6 >= 2;
    h += `<div class="px-4 pb-3 pt-0">
        <div class="bg-slate-900/60 border border-slate-700 rounded p-3 text-sm space-y-2">
            <div class="text-sm text-slate-300">🔄 <b>6 階重組</b> <span class="text-xs text-slate-400">（消耗 2 個第 6 階 → <b class="text-rose-300">必得</b> 1 個「與材料不同」的第 6 階；四隻六階娃娃互換用）</span></div>
            <div class="flex justify-between text-xs text-slate-400"><span>第 6 階可重組：<span class="${_canRe ? 'text-green-400' : 'text-red-400'} font-bold">${_t6}</span> 個<span class="text-slate-500">（未鎖定）</span></span></div>
            <div class="grid grid-cols-2 gap-2">
                <button class="btn w-full ${_canRe ? 'bg-rose-800 hover:bg-rose-700 border-rose-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed'} py-2 text-sm font-bold" ${_canRe ? '' : 'disabled'} onclick="dollRerollT6()">重組</button>
                <button class="btn w-full ${_canRe ? 'bg-rose-900 hover:bg-rose-800 border-rose-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed'} py-2 text-sm font-bold" ${_canRe ? '' : 'disabled'} onclick="dollRerollT6All()">全部重組</button>
            </div>
        </div></div>`;
    div.innerHTML = h;
}




const _CARD_ELE = { fire: '火', water: '水', wind: '風', earth: '地', none: '無', holy: '聖', dark: '闇', undead: '不死', light: '光' };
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
            let badge = t > 0 ? `<span class="${CARD_TIERS[t - 1].col}"> ●</span>` : '';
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
        return `<span class="${on ? CARD_TIERS[tt - 1].col + ' font-bold' : 'text-slate-500'}">全${CARD_TIERS[tt - 1].sfx} ${lab}+${reg.vals[tt - 1]}${on ? ' ✓' : ''}</span>`;
    }).join('<span class="text-slate-600 mx-1">/</span>');

    let head = `<div class="lm-book-heading flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <div class="text-xl font-bold text-amber-200">${reg.name}<span class="text-sm text-slate-400 font-normal ml-2">收集 普${cP} / 銀${cS} / 金${cG}${CARD_TIERS.length > 3 ? ' / 白金' + names.filter(n => cardDexTier(n) >= 4).length + ' / 鑽石' + names.filter(n => cardDexTier(n) >= 5).length : ''}　共 ${total} 種</span></div>
        <div class="text-sm">完成加成（取最高）：${bonusLine}</div>
    </div>`;

    let cards = names.map(nm => {
        let info = CARD_MOB_INFO[nm]; let mob = info.mob;
        let tier = cardDexTier(nm);
        let _mi = (typeof mobStillImg === 'function') ? mobStillImg(nm, mob.img, false) : { src: _cardMobImg(mob, nm), fb: [] };   
        let silh = tier <= 0 ? ' card-silhouette' : '';
        let nameHtml = tier >= 1
            ? `<div class="text-sm font-bold text-white truncate" title="${nm}">${nm}</div><div class="text-[11px] text-slate-500">Lv ${mob.lv || '?'}</div>`
            : `<div class="text-sm font-bold text-slate-500">？？？</div>`;
        let info2 = '';
        if (tier >= 2) {
            let ele = _CARD_ELE[mob.e] || mob.e || '無';
            info2 += `<div class="text-[11px] text-slate-300">HP ${mob.hp != null ? mob.hp : '?'}・屬性 ${ele}</div>`;
        }
        if (tier >= 3) {
            info2 += `<div class="text-[11px] text-slate-300">AC ${mob.ac != null ? mob.ac : '?'}・MR ${mob.mr != null ? mob.mr : '?'}</div>`;
            let maps = (CARD_MOB_MAPS[nm] || []).map(_cardMapName);
            let seen = {}; maps = maps.filter(x => (seen[x] ? false : (seen[x] = true)));
            let shown = maps.slice(0, 5).join('、') + (maps.length > 5 ? ' …' : '');
            if (typeof window.__afkDgBossName === 'function' && window.__afkDgBossName(nm)) shown = '副本';   
            info2 += `<div class="text-[11px] text-slate-400 leading-tight mt-0.5">出沒：${shown || '—'}</div>`;
        }
        let tierBadge = tier > 0 ? `<span class="absolute top-1 right-1 text-[10px] px-1 rounded ${CARD_TIERS[tier - 1].col} bg-black/50 font-bold">${CARD_TIERS[tier - 1].sfx}</span>` : '';
        return `<div class="lm-book-tile relative bg-slate-800/70 border ${tier > 0 ? 'border-slate-600' : 'border-slate-700/60'} rounded-lg p-2 flex flex-col items-center gap-1 w-[136px]">
            ${tierBadge}
            ${_codexMobThumbHtml(nm, _mi, silh)}
            <div class="text-center w-full">${nameHtml}${info2}</div>
        </div>`;
    }).join('');

    host.innerHTML = head + `<div class="lm-book-grid flex flex-wrap gap-2 justify-center">${cards || '<div class="text-slate-500 p-8">此地區暫無可收集的怪物。</div>'}</div>`;
}
