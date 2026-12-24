




const EQUIP_CATEGORIES = [
    
    { key: 'dagger',     name: '\u5315\u9996',     group: '\u6b66\u5668' },
    { key: 'sword1',     name: '\u55ae\u624b\u528d',   group: '\u6b66\u5668' },
    { key: 'sword2',     name: '\u96d9\u624b\u528d',   group: '\u6b66\u5668' },
    { key: 'katana',     name: '\u6b66\u58eb\u5200',   group: '\u6b66\u5668' },
    { key: 'blunt1',     name: '\u55ae\u624b\u920d\u5668', group: '\u6b66\u5668' },
    { key: 'blunt2',     name: '\u96d9\u624b\u920d\u5668', group: '\u6b66\u5668' },
    { key: 'spear',      name: '\u77db',       group: '\u6b66\u5668' },
    { key: 'claw',       name: '\u92fc\u722a',     group: '\u6b66\u5668' },
    { key: 'dual',       name: '\u96d9\u5200',     group: '\u6b66\u5668' },
    { key: 'chainsword', name: '\u9396\u93c8\u528d',   group: '\u6b66\u5668' },
    { key: 'bow',        name: '\u5f13',       group: '\u6b66\u5668' },
    { key: 'xbow',       name: '\u5341\u5b57\u5f13',   group: '\u6b66\u5668' },
    { key: 'quiver',     name: '\u7bad\u7b52',     group: '\u6b66\u5668' },   
    { key: 'wand',       name: '\u9b54\u6756',     group: '\u6b66\u5668' },
    { key: 'qigu',       name: '\u5947\u53e4\u7378',   group: '\u6b66\u5668' },
    { key: 'wpn_other',  name: '\u5176\u4ed6\u6b66\u5668', group: '\u6b66\u5668' },
    
    { key: 'helm',     name: '\u982d\u76d4',   group: '\u9632\u5177' },
    { key: 'armor',    name: '\u76d4\u7532',   group: '\u9632\u5177' },
    { key: 'shin',     name: '\u811b\u7532',   group: '\u9632\u5177' },
    { key: 'tshirt',   name: '\u5167\u8863',   group: '\u9632\u5177' },
    { key: 'cloak',    name: '\u6597\u7bf7',   group: '\u9632\u5177' },
    { key: 'boots',    name: '\u9577\u9774',   group: '\u9632\u5177' },
    { key: 'gloves',   name: '\u624b\u5957',   group: '\u9632\u5177' },
    { key: 'shield',   name: '\u76fe\u724c',   group: '\u9632\u5177' },
    { key: 'armguard', name: '\u81c2\u7532',   group: '\u9632\u5177' },
    
    { key: 'amulet', name: '\u9805\u934a',     group: '\u98fe\u54c1' },
    { key: 'ring',   name: '\u6212\u6307',     group: '\u98fe\u54c1' },
    { key: 'belt',   name: '\u8170\u5e36',     group: '\u98fe\u54c1' },
    { key: 'ear',    name: '\u8033\u74b0',     group: '\u98fe\u54c1' },
    { key: 'pet',    name: '\u5bf5\u7269\u88dd\u5099', group: '\u98fe\u54c1' },
    { key: 'doll',   name: '\u9b54\u6cd5\u5a03\u5a03', group: '\u98fe\u54c1' }
];


const EQUIP_CAT_BONUS = {
    
    dagger:     { stat: 'mmp',    val: 5,  label: 'MP +5' },
    sword1:     { stat: 'dr',     val: 1,  label: '\u50b7\u5bb3\u6e1b\u514d +1' },
    sword2:     { stat: 'mhp',    val: 10, label: 'HP +10' },
    katana:     { stat: 'mhp',    val: 5,  label: 'HP +5' },
    blunt1:     { stat: 'weight', val: 10, label: '\u8ca0\u91cd +10' },
    blunt2:     { stat: 'weight', val: 10, label: '\u8ca0\u91cd +10' },
    spear:      { stat: 'mr',     val: 1,  label: 'MR +1' },
    claw:       { stat: 'hpR',    val: 1,  label: 'HP\u81ea\u52d5\u6062\u5fa9 +1' },
    dual:       { stat: 'dr',     val: 1,  label: '\u50b7\u5bb3\u6e1b\u514d +1' },
    chainsword: { stat: 'mhp',    val: 5,  label: 'HP +5' },
    bow:        { stat: 'er',     val: 1,  label: 'ER +1' },
    xbow:       { stat: 'mr',     val: 1,  label: 'MR +1' },
    wand:       { stat: 'mpR',    val: 1,  label: 'MP\u81ea\u52d5\u6062\u5fa9\u91cf +1' },
    qigu:       { stat: 'mmp',    val: 5,  label: 'MP +5' },
    
    
    helm:     { stat: 'dr',     val: 1,  label: '\u50b7\u5bb3\u6e1b\u514d +1' },
    armor:    { stat: 'ac',     val: 1,  label: 'AC -1' },
    shin:     { stat: 'dr',     val: 1,  label: '\u50b7\u5bb3\u6e1b\u514d +1' },
    cloak:    { stat: 'mr',     val: 1,  label: 'MR +1' },
    boots:    { stat: 'er',     val: 1,  label: 'ER +1' },
    gloves:   { stat: 'dr',     val: 1,  label: '\u50b7\u5bb3\u6e1b\u514d +1' },
    shield:   { stat: 'mhp',    val: 10, label: 'HP +10' },
    armguard: { stat: 'weight', val: 10, label: '\u8ca0\u91cd +10' },
    
    amulet: { stat: 'hpR',     val: 1,  label: 'HP\u81ea\u7136\u6062\u5fa9\u91cf +1' },
    ring:   { stat: 'mpR',     val: 1,  label: 'MP\u81ea\u7136\u6062\u5fa9\u91cf +1' },
    belt:   { stat: 'weight',  val: 20, label: '\u8ca0\u91cd +20' },
    ear:    { stat: 'mpR',     val: 1,  label: 'MP\u81ea\u7136\u6062\u5fa9\u91cf +1' },
    pet:    { stat: 'petHit',  val: 1,  label: '\u5bf5\u7269\u547d\u4e2d\u7387 +1' },
    doll:   { stat: 'allattr', val: 1,  label: '\u5168\u5c6c\u6027 +1' }   
};


function equipCatKey(id, d) {
    if (!d) return null;
    if (d.type === 'wpn') {
        if (d.isArrow) return (typeof isRelic === 'function' && isRelic(d)) ? 'quiver' : null;   
        if (d.isBow) return /\u5341\u5b57\u5f13|\u5f29/.test(d.n || '') ? 'xbow' : 'bow';
        if (d.qigu) return 'qigu';
        if (d.chainsword) return 'chainsword';
        if (typeof isWandWeapon === 'function' && isWandWeapon(d)) return 'wand';
        if (typeof WAND_LIGHTARROW_IDS !== 'undefined' && isResonanceWeapon(id)) return 'wand';   
        let tags = (typeof getWeaponTags === 'function') ? getWeaponTags(id) : [];
        if (tags.indexOf('\u6b66\u58eb\u5200') >= 0) return 'katana';
        if (tags.indexOf('\u96d9\u5200') >= 0) return 'dual';
        if (tags.indexOf('\u92fc\u722a') >= 0) return 'claw';
        if (tags.indexOf('\u5315\u9996') >= 0) return 'dagger';
        if (tags.indexOf('\u96d9\u624b\u528d') >= 0) return 'sword2';
        if (tags.indexOf('\u55ae\u624b\u528d') >= 0) return 'sword1';
        if (tags.indexOf('\u96d9\u624b\u920d\u5668') >= 0) return 'blunt2';
        if (tags.indexOf('\u55ae\u624b\u920d\u5668') >= 0) return 'blunt1';
        if (tags.indexOf('\u77db') >= 0) return 'spear';
        
        if (/\u6c34\u6676\u7403/.test(d.n || '')) return 'wand';
        if (d.eff === 'pierce') return 'spear';
        if (d.eff === 'cleave') return 'sword2';
        if (d.eff === 'crush') return d.w2h ? 'blunt2' : 'blunt1';
        return 'wpn_other';
    }
    if (d.type === 'arm') {
        if (d.armguard) return 'armguard';                           
        if (d.slot === 'helm') return 'helm';
        if (d.slot === 'armor') return 'armor';
        if (d.slot === 'shin') return 'shin';   
        if (d.slot === 'tshirt') return 'tshirt';   
        if (d.slot === 'cloak') return 'cloak';
        if (d.slot === 'boots') return 'boots';
        if (d.slot === 'gloves') return 'gloves';
        if (d.slot === 'shield') return 'shield';
        if (d.slot === 'petarm') return 'pet';   
        return null;
    }
    if (d.type === 'acc') {
        if (d.slot === 'amulet') return 'amulet';
        if (d.slot === 'ring') return 'ring';
        if (d.slot === 'belt') return 'belt';
        if (d.slot === 'ear1' || d.slot === 'ear2' || d.slot === 'ear') return 'ear';
        if (d.slot === 'pet' || d.slot === 'petwpn') return 'pet';   
        if (d.slot === 'doll') return 'doll';
        return null;
    }
    return null;
}


const EQUIP_CAT_ITEMS = {};   
const EQUIP_ITEM_CAT = {};    
(function buildEquipIndex() {
    EQUIP_CATEGORIES.forEach(c => { EQUIP_CAT_ITEMS[c.key] = []; });
    for (let id in DB.items) {
        let d = DB.items[id];
        if (!d || (d.type !== 'wpn' && d.type !== 'arm' && d.type !== 'acc')) continue;
        if (typeof isRelic === 'function' && isRelic(d)) continue;   
        let ck = equipCatKey(id, d);
        if (!ck || !EQUIP_CAT_ITEMS[ck]) continue;
        EQUIP_CAT_ITEMS[ck].push(id);
        EQUIP_ITEM_CAT[id] = ck;
    }
    for (let k in EQUIP_CAT_ITEMS) {
        EQUIP_CAT_ITEMS[k].sort((a, b) => ((DB.items[a].p || 0) - (DB.items[b].p || 0)) || ((DB.items[a].n || '') < (DB.items[b].n || '') ? -1 : 1));
    }
})();


function equipDexHas(id) { return !!(player.equipDex && player.equipDex[id]); }
function equipCatCount(ck) { let arr = (EQUIP_CAT_ITEMS[ck] || []).filter(id => !DB.items[id]?.lmDropOptional); return { got: arr.filter(equipDexHas).length, total: arr.length }; }
function equipCatComplete(ck) { let cc = equipCatCount(ck); return cc.total > 0 && cc.got >= cc.total; }   


function equipCollectionBonus(p, d) {
    if (d) d._equipWeightBonus = 0;
    if (p) p._equipPetHit = 0;
    if (!p || !p.equipDex) return;
    for (let i = 0; i < EQUIP_CATEGORIES.length; i++) {
        let ck = EQUIP_CATEGORIES[i].key;
        let b = EQUIP_CAT_BONUS[ck]; if (!b) continue;
        if (!equipCatComplete(ck)) continue;
        switch (b.stat) {
            case 'mhp':    p.mhp += b.val; break;
            case 'mmp':    p.mmp += b.val; break;
            case 'dr':     d.dr  += b.val; break;
            case 'mr':     d.mr  += b.val; break;
            case 'hpR':    d.hpR += b.val; break;
            case 'mpR':    d.mpR += b.val; break;
            case 'er':     d.er  += b.val; break;
            case 'ac':     d.ac  -= b.val; break;                 
            case 'weight': d._equipWeightBonus += b.val; break;   
            case 'petHit': p._equipPetHit += b.val; break;        
            case 'allattr': break;                                
        }
    }
}
function registerEquipObtained(id) {   
    if (!player) return;
    if (!player.equipDex) player.equipDex = {};
    if (EQUIP_ITEM_CAT[id] && !player.equipDex[id]) { player.equipDex[id] = true; if (typeof saveEquipDex === 'function') saveEquipDex(); }   
}


function ensureEquipBook(warehouse) {
    if (!player || !Array.isArray(player.inv)) return;
    let changed = false;
    if (!player.equipDex) { player.equipDex = {}; changed = true; }
    
    if (player.inv.some(i => i.id === 'item_equip_book')) { player.inv = player.inv.filter(i => i.id !== 'item_equip_book'); changed = true; }
    let register = i => { if (i && i.id && EQUIP_ITEM_CAT[i.id] && !player.equipDex[i.id]) { player.equipDex[i.id] = true; changed = true; } };
    player.inv.forEach(register);
    if (player.eq) for (let s in player.eq) register(player.eq[s]);
    
    try { let _w = warehouse || (typeof loadWarehouse === 'function' ? loadWarehouse() : null); if (_w && Array.isArray(_w.items)) _w.items.forEach(register); } catch (e) {}
    if (changed && typeof saveEquipDex === 'function') saveEquipDex();   
}


let _equipBookOpen = false;
let _equipBookCat = EQUIP_CATEGORIES[0].key;
function openEquipBook() {
    if (!player.equipDex) player.equipDex = {};
    if (typeof mergeSharedIntoPlayer === 'function' && mergeSharedIntoPlayer('equip') && typeof calcStats === 'function') calcStats();   
    if (typeof closeModal === 'function') closeModal();   
    _equipBookOpen = true;
    let el = document.getElementById('equip-book'); if (!el) return;
    el.classList.remove('hidden');
    renderEquipBook();
}
function closeEquipBook() { _equipBookOpen = false; let el = document.getElementById('equip-book'); if (el) el.classList.add('hidden'); }
function equipBookTab(key) { _equipBookCat = key; renderEquipBook(); }
function equipBookBackdrop(ev) { if (ev && ev.target && ev.target.id === 'equip-book') closeEquipBook(); }

function renderEquipBook() {
    let host = document.getElementById('equip-book-body'); if (!host) return;
    
    let tabHost = document.getElementById('equip-book-tabs');
    if (tabHost) {
        let lastGroup = '';
        tabHost.innerHTML = EQUIP_CATEGORIES.filter(c => (EQUIP_CAT_ITEMS[c.key] || []).length > 0).map(c => {
            let cc = equipCatCount(c.key);
            let active = (c.key === _equipBookCat);
            let done = cc.total > 0 && cc.got >= cc.total;
            let sep = (c.group !== lastGroup) ? `<span class="text-slate-500 text-[11px] font-bold px-1 self-center">${c.group}</span>` : '';
            lastGroup = c.group;
            return sep + `<button onclick="equipBookTab('${c.key}')" class="btn px-2.5 py-1 text-xs font-bold whitespace-nowrap ${active ? 'bg-sky-800 border-sky-500 text-sky-100' : 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700'}">${c.name}<span class="ml-1 text-[10px] ${done ? 'text-emerald-400' : 'text-slate-400'}">${cc.got}/${cc.total}</span></button>`;
        }).join('');
    }
    let cat = EQUIP_CATEGORIES.find(c => c.key === _equipBookCat) || EQUIP_CATEGORIES[0];
    let ids = EQUIP_CAT_ITEMS[cat.key] || [];
    let cc = equipCatCount(cat.key);
    let _b = EQUIP_CAT_BONUS[cat.key];
    let _done = cc.total > 0 && cc.got >= cc.total;
    let _bonusHtml = _b
        ? `<div class="text-sm font-bold ${_done ? 'text-emerald-300' : 'text-slate-500'}">\ud83c\udfc6 \u5168\u6536\u96c6\u52a0\u6210\uff1a${_b.label}<span class="ml-1 text-xs font-normal">${_done ? '\uff08\u5df2\u555f\u7528\uff09' : '\uff08\u672a\u5b8c\u6210\uff09'}</span></div>`
        : `<div class="text-sm text-slate-600">\u6b64\u90e8\u4f4d\u7121\u5168\u6536\u96c6\u52a0\u6210</div>`;
    let head = `<div class="lm-book-heading flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <div class="text-xl font-bold text-sky-200">${cat.group}\u30fb${cat.name}<span class="text-sm text-slate-400 font-normal ml-2">\u5df2\u6536\u96c6 ${cc.got} / ${cc.total}</span></div>
        ${_bonusHtml}
    </div>`;
    let cells = ids.map(id => {
        let d = DB.items[id]; let got = equipDexHas(id);
        let imgUrl = (typeof getIconUrl === 'function') ? getIconUrl(d) : (d.img || '');
        let silh = got ? '' : ' card-silhouette';
        let nameHtml = got
            ? `<div class="text-xs font-bold ${d.legend ? 'text-amber-300' : 'text-white'} truncate" title="${d.n}">${d.n}</div>`
            : `<div class="text-xs font-bold text-slate-500">\uff1f\uff1f\uff1f</div>`;
        return `<div class="lm-book-tile relative bg-slate-800/70 border ${got ? 'border-slate-600' : 'border-slate-700/60'} rounded-lg p-2 flex flex-col items-center gap-1 w-[112px]${got ? ' tip-host cursor-help' : ''}"${got ? ` data-tip-id="${id}"` : ''}>
            ${got && d.legend ? '<span class="absolute top-1 right-1 text-[9px] px-1 rounded text-amber-300 bg-black/50 font-bold">\u50b3\u8aaa</span>' : ''}
            <img src="${imgUrl}" alt="${d.n}" class="w-14 h-14 object-contain${silh}" onerror="this.onerror=null;this.src='assets/ui/missing-icon.png';">
            <div class="text-center w-full">${nameHtml}</div>
            ${d.lmDropOptional ? '<small class="text-amber-300 text-[10px]">\u4e0d\u8a08\u5165\u5b8c\u6210\u689d\u4ef6</small>' : ''}
        </div>`;
    }).join('');
    host.innerHTML = head + `<div class="lm-book-grid flex flex-wrap gap-2 justify-center">${cells || '<div class="text-slate-500 p-8">\u6b64\u90e8\u4f4d\u66ab\u7121\u53ef\u6536\u96c6\u7684\u88dd\u5099\u3002</div>'}</div>`;
}
