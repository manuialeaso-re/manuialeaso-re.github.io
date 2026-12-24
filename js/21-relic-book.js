




const RELIC_CAT_ITEMS = {};   
const RELIC_ITEM_CAT = {};    
(function buildRelicIndex() {
    if (typeof EQUIP_CATEGORIES === 'undefined') return;
    EQUIP_CATEGORIES.forEach(c => { RELIC_CAT_ITEMS[c.key] = []; });
    for (let id in DB.items) {
        let d = DB.items[id];
        if (!d || !(typeof isRelic === 'function' && isRelic(d))) continue;   
        if (d.type !== 'wpn' && d.type !== 'arm' && d.type !== 'acc') continue;
        let ck = (typeof equipCatKey === 'function') ? equipCatKey(id, d) : null;
        if (!ck || !RELIC_CAT_ITEMS[ck]) continue;
        RELIC_CAT_ITEMS[ck].push(id);
        RELIC_ITEM_CAT[id] = ck;
    }
    for (let k in RELIC_CAT_ITEMS) {
        RELIC_CAT_ITEMS[k].sort((a, b) => ((DB.items[a].p || 0) - (DB.items[b].p || 0)) || ((DB.items[a].n || '') < (DB.items[b].n || '') ? -1 : 1));
    }
})();


function relicDexHas(id) { return !!(player.relicDex && player.relicDex[id]); }
function relicCatCount(ck) { let arr = RELIC_CAT_ITEMS[ck] || []; return { got: arr.filter(relicDexHas).length, total: arr.length }; }
function registerRelicObtained(id) {   
    if (!player) return;
    if (!player.relicDex) player.relicDex = {};
    if (RELIC_ITEM_CAT[id] && !player.relicDex[id]) { player.relicDex[id] = true; if (typeof saveRelicDex === 'function') saveRelicDex(); }
}

function ensureRelicDex(warehouse) {
    if (!player || !Array.isArray(player.inv)) return;
    let changed = false;
    if (!player.relicDex) { player.relicDex = {}; changed = true; }
    let register = i => { if (i && i.id && RELIC_ITEM_CAT[i.id] && !player.relicDex[i.id]) { player.relicDex[i.id] = true; changed = true; } };
    player.inv.forEach(register);
    if (player.eq) for (let s in player.eq) register(player.eq[s]);
    try { let _w = warehouse || (typeof loadWarehouse === 'function' ? loadWarehouse() : null); if (_w && Array.isArray(_w.items)) _w.items.forEach(register); } catch (e) {}
    if (changed && typeof saveRelicDex === 'function') saveRelicDex();
}


let _relicBookOpen = false;
let _relicBookCat = (typeof EQUIP_CATEGORIES !== 'undefined' && EQUIP_CATEGORIES[0]) ? EQUIP_CATEGORIES[0].key : 'dagger';
function collectionOpenRelic() { if (typeof leaveCollectionPanelForBook === 'function') leaveCollectionPanelForBook(); else if (typeof closeCollectionPanel === 'function') closeCollectionPanel(); openRelicBook(); }
function openRelicBook() {
    if (!player.relicDex) player.relicDex = {};
    if (typeof mergeSharedIntoPlayer === 'function') mergeSharedIntoPlayer('relic');   
    if (typeof closeModal === 'function') closeModal();
    _relicBookOpen = true;
    
    let firstCat = EQUIP_CATEGORIES.find(c => (RELIC_CAT_ITEMS[c.key] || []).length > 0);
    if (firstCat && !((RELIC_CAT_ITEMS[_relicBookCat] || []).length > 0)) _relicBookCat = firstCat.key;
    let el = document.getElementById('relic-book'); if (!el) return;
    el.classList.remove('hidden');
    renderRelicBook();
}
function closeRelicBook() { _relicBookOpen = false; let el = document.getElementById('relic-book'); if (el) el.classList.add('hidden'); }
function relicBookTab(key) { _relicBookCat = key; renderRelicBook(); }
function relicBookBackdrop(ev) { if (ev && ev.target && ev.target.id === 'relic-book') closeRelicBook(); }

function renderRelicBook() {
    let host = document.getElementById('relic-book-body'); if (!host) return;
    let tabHost = document.getElementById('relic-book-tabs');
    if (tabHost) {
        let lastGroup = '';
        tabHost.innerHTML = EQUIP_CATEGORIES.filter(c => (RELIC_CAT_ITEMS[c.key] || []).length > 0).map(c => {
            let cc = relicCatCount(c.key);
            let active = (c.key === _relicBookCat);
            let done = cc.total > 0 && cc.got >= cc.total;
            let sep = (c.group !== lastGroup) ? `<span class="text-slate-500 text-[11px] font-bold px-1 self-center">${c.group}</span>` : '';
            lastGroup = c.group;
            return sep + `<button onclick="relicBookTab('${c.key}')" class="btn px-2.5 py-1 text-xs font-bold whitespace-nowrap ${active ? 'bg-sky-800 border-sky-500 text-sky-100' : 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700'}">${c.name}<span class="ml-1 text-[10px] ${done ? 'text-emerald-400' : 'text-slate-400'}">${cc.got}/${cc.total}</span></button>`;
        }).join('');
    }
    let cat = EQUIP_CATEGORIES.find(c => c.key === _relicBookCat) || EQUIP_CATEGORIES[0];
    let ids = RELIC_CAT_ITEMS[cat.key] || [];
    let cc = relicCatCount(cat.key);
    
    let totGot = 0, totAll = 0;
    for (let k in RELIC_CAT_ITEMS) { totGot += RELIC_CAT_ITEMS[k].filter(relicDexHas).length; totAll += RELIC_CAT_ITEMS[k].length; }
    let head = `<div class="lm-book-heading flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <div class="text-xl font-bold c-relic">${cat.group}\u30fb${cat.name}<span class="text-sm text-slate-400 font-normal ml-2">\u5df2\u6536\u96c6 ${cc.got} / ${cc.total}</span></div>
        <div class="text-sm text-slate-400">\ud83c\udffa \u907a\u7269\u7e3d\u6536\u96c6 <span class="c-relic font-bold">${totGot} / ${totAll}</span></div>
    </div>`;
    let cells = ids.map(id => {
        let d = DB.items[id]; let got = relicDexHas(id);
        let imgUrl = (typeof getIconUrl === 'function') ? getIconUrl(d) : (d.img || '');
        let silh = got ? '' : ' card-silhouette';
        let nameHtml = got
            ? `<div class="text-xs font-bold c-relic truncate" title="${d.n}">${d.n}</div>`
            : `<div class="text-xs font-bold text-slate-500">\uff1f\uff1f\uff1f</div>`;
        return `<div class="lm-book-tile relative bg-slate-800/70 border ${got ? 'border-sky-700/70' : 'border-slate-700/60'} rounded-lg p-2 flex flex-col items-center gap-1 w-[112px]${got ? ' tip-host cursor-help' : ''}"${got ? ` data-tip-id="${id}"` : ''}>
            ${got ? '<span class="absolute top-1 right-1 text-[9px] px-1 rounded c-relic bg-black/50 font-bold">\u907a\u7269</span>' : ''}
            ${got ? '<span class="relic-glow-wrap">' : ''}<img src="${imgUrl}" alt="${d.n}" class="w-14 h-14 object-contain${got ? ' relic-glow' : ''}${silh}" onerror="this.onerror=null;this.src='assets/ui/missing-icon.png';">${got ? '</span>' : ''}
            <div class="text-center w-full">${nameHtml}</div>
        </div>`;
    }).join('');
    host.innerHTML = head + `<div class="lm-book-grid flex flex-wrap gap-2 justify-center">${cells || '<div class="text-slate-500 p-8">\u6b64\u90e8\u4f4d\u66ab\u7121\u53ef\u6536\u96c6\u7684\u907a\u7269\u3002</div>'}</div>`;
}
