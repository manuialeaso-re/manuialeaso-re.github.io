









const MISC_CATEGORIES = [
    { key: 'pot',     name: '\u85e5\u6c34' },
    { key: 'scroll',  name: '\u5377\u8ef8' },
    { key: 'skillbk', name: '\u6280\u80fd\u66f8' },
    { key: 'mat',     name: '\u6750\u6599' },
    { key: 'special', name: '\u5176\u4ed6' }
];


const MISC_BOOK_EXCLUDED = {
    new_item_bless_wpn: true,
    new_item_bless_arm: true,
    new_item_bless_acc: true
};





function miscCatKey(id, d) {
    if (d && d.xv) return null;   
    if (!d) return null;
    if (MISC_BOOK_EXCLUDED[id]) return null;
    var t = d.type;
    if (t === 'wpn' || t === 'arm' || t === 'acc') return null;          
    if (d.eff === 'card' || id.indexOf('card_') === 0) return null;       
    if (t === 'pot' || id.indexOf('potion_') === 0) return 'pot';
    if (t === 'scroll' || id.indexOf('scroll_') === 0 || (d.n && d.n.indexOf('\u5377\u8ef8') >= 0)) return 'scroll';   
    if (t === 'skillbk' || id.indexOf('bk_') === 0 || id.indexOf('mem_') === 0) return 'skillbk';
    if (t === 'etc' || id.indexOf('mat_') === 0 || id.indexOf('new_item_') === 0) return 'mat';
    return 'special';                                                     
}


const OBTAINABLE_MISC = (function buildObtainableMisc() {
    var S = {};
    function add(id) { if (id && id !== 'gold' && DB.items[id]) S[id] = true; }
    
    for (var id in DB.items) { var d = DB.items[id]; if (d && (d.gachaWeight || 0) > 0) S[id] = true; }
    
    function addTable(tbl) {
        if (!tbl || typeof tbl !== 'object') return;
        for (var mob in tbl) { var arr = tbl[mob]; if (!Array.isArray(arr)) continue; arr.forEach(function (e) { add(Array.isArray(e) ? e[0] : e); }); }
    }
    if (typeof MOB_DROPS !== 'undefined') addTable(MOB_DROPS);
    if (typeof DARK_WEAPON_DROPS !== 'undefined') addTable(DARK_WEAPON_DROPS);
    if (typeof DARK_CRYSTAL_DROPS !== 'undefined') addTable(DARK_CRYSTAL_DROPS);
    if (typeof DRAGON_DROPS !== 'undefined') addTable(DRAGON_DROPS);
    if (typeof WARRIOR_DROPS !== 'undefined') addTable(WARRIOR_DROPS);
    if (typeof MEM_DROPS !== 'undefined') addTable(MEM_DROPS);
    
    try { if (typeof SHOP_LISTS === 'object' && SHOP_LISTS) for (var npc in SHOP_LISTS) { var lst = SHOP_LISTS[npc]; if (Array.isArray(lst)) lst.forEach(add); } } catch (e) {}
    
    try {
        if (typeof CRAFT_RECIPES === 'object' && CRAFT_RECIPES) for (var cn in CRAFT_RECIPES) {
            var recs = CRAFT_RECIPES[cn]; if (!Array.isArray(recs)) continue;
            recs.forEach(function (r) { if (!r) return; add(r.result); if (Array.isArray(r.req)) r.req.forEach(function (m) { if (m) add(m.id); }); });
        }
    } catch (e) {}
    
    ['new_item_164', 'new_item_195', 'new_item_165'].forEach(add);
    
    ['scroll_weapon_b', 'scroll_armor_b', 'new_item_uncurse'].forEach(add);
    
    
    ['doll_bag', 'doll_box_high'].forEach(add);
    return S;
})();
function miscObtainable(id) { return !!OBTAINABLE_MISC[id]; }


const MISC_CAT_ITEMS = {};   
const MISC_ITEM_CAT = {};    
(function buildMiscIndex() {
    MISC_CATEGORIES.forEach(function (c) { MISC_CAT_ITEMS[c.key] = []; });
    for (var id in DB.items) {
        var d = DB.items[id]; if (!d) continue;
        var ck = miscCatKey(id, d); if (!ck || !MISC_CAT_ITEMS[ck]) continue;
        if (!miscObtainable(id)) continue;                               
        MISC_CAT_ITEMS[ck].push(id); MISC_ITEM_CAT[id] = ck;
    }
    for (var k in MISC_CAT_ITEMS) {
        MISC_CAT_ITEMS[k].sort(function (a, b) { return ((DB.items[a].p || 0) - (DB.items[b].p || 0)) || ((DB.items[a].n || '') < (DB.items[b].n || '') ? -1 : 1); });
    }
})();


function miscDexHas(id) { return !!(player && player.miscDex && player.miscDex[id]); }
function miscCatCount(ck) { var arr = (MISC_CAT_ITEMS[ck] || []).filter(function(id) { return !DB.items[id]?.lmDropOptional; }); return { got: arr.filter(miscDexHas).length, total: arr.length }; }
function miscCatComplete(ck) { var cc = miscCatCount(ck); return cc.total > 0 && cc.got >= cc.total; }


const MISC_CAT_BONUS = {
    pot:     { stat: 'weight', val: 10, label: '\u8ca0\u91cd +10' },
    scroll:  { stat: 'weight', val: 10, label: '\u8ca0\u91cd +10' },
    skillbk: { stat: 'mpR',    val: 3,  label: 'MP\u81ea\u7136\u6062\u5fa9\u91cf +3' },
    mat:     { stat: 'potion', val: 3,  label: '\u85e5\u6c34\u6062\u5fa9\u91cf +3%' },
    special: { stat: 'potion', val: 2,  label: '\u85e5\u6c34\u6062\u5fa9\u91cf +2%' }
};

function miscCollectionBonus(p, d) {
    if (d) d._miscWeightBonus = 0;
    if (p) p._miscPotionBonus = 0;
    if (!p || !p.miscDex) return;
    for (var k in MISC_CAT_BONUS) {
        if (!miscCatComplete(k)) continue;
        var b = MISC_CAT_BONUS[k];
        if (b.stat === 'weight') d._miscWeightBonus += b.val;
        else if (b.stat === 'mpR') d.mpR += b.val;
        else if (b.stat === 'potion') p._miscPotionBonus += b.val;
    }
}





const MISC_SCROLL_UNCURSE = ['new_item_uncurse'];
const MISC_SCROLL_BLESSED = ['scroll_weapon_b', 'scroll_armor_b'];
function _miscModeAutoComplete() {
    if (!player) return;
    if (!player.miscDex) player.miscDex = {};
    var marks = [].concat(MISC_SCROLL_UNCURSE);                                                    
    if (player.classicMode) marks = marks.concat(MISC_SCROLL_BLESSED);                             
    var changed = false;
    marks.forEach(function (id) { if (DB.items[id] && MISC_ITEM_CAT[id] && !player.miscDex[id]) { player.miscDex[id] = true; changed = true; } });
    if (changed && typeof saveMiscDex === 'function') saveMiscDex();
}


function registerMiscObtained(id) {
    if (!player) return;
    var d = DB.items[id]; if (!d) return;
    var ck = miscCatKey(id, d); if (!ck) return;
    if (!player.miscDex) player.miscDex = {};
    if (!MISC_ITEM_CAT[id]) { if (!MISC_CAT_ITEMS[ck]) MISC_CAT_ITEMS[ck] = []; MISC_CAT_ITEMS[ck].push(id); MISC_ITEM_CAT[id] = ck; }   
    if (!player.miscDex[id]) { player.miscDex[id] = true; if (typeof saveMiscDex === 'function') saveMiscDex(); }
}


function ensureMiscDex(warehouse) {
    if (!player || !Array.isArray(player.inv)) return;
    if (!player.miscDex) player.miscDex = {};
    var changed = false;
    var reg = function (i) {
        if (!i || !i.id) return;
        var d = DB.items[i.id]; if (!d) return;
        var ck = miscCatKey(i.id, d); if (!ck) return;
        if (!MISC_ITEM_CAT[i.id]) { if (!MISC_CAT_ITEMS[ck]) MISC_CAT_ITEMS[ck] = []; MISC_CAT_ITEMS[ck].push(i.id); MISC_ITEM_CAT[i.id] = ck; }
        if (!player.miscDex[i.id]) { player.miscDex[i.id] = true; changed = true; }
    };
    player.inv.forEach(reg);
     
    Object.keys(player.miscDex).forEach(function (id) { if (player.miscDex[id] && !MISC_ITEM_CAT[id]) reg({ id: id }); });
    
    try { var _w = warehouse || (typeof loadWarehouse === 'function' ? loadWarehouse() : null); if (_w && Array.isArray(_w.items)) _w.items.forEach(reg); } catch (e) {}
    if (changed && typeof saveMiscDex === 'function') saveMiscDex();
    _miscModeAutoComplete();   
}


let _miscBookOpen = false;
let _miscBookCat = MISC_CATEGORIES[0].key;
function openMiscBook() {
    if (!player) return;
    if (!player.miscDex) player.miscDex = {};
    if (typeof mergeSharedIntoPlayer === 'function' && mergeSharedIntoPlayer('misc') && typeof calcStats === 'function') calcStats();   
    if (typeof closeModal === 'function') closeModal();
    _miscBookOpen = true;
    var el = document.getElementById('misc-book'); if (!el) return;
    el.classList.remove('hidden');
    renderMiscBook();
}
function closeMiscBook() { _miscBookOpen = false; var el = document.getElementById('misc-book'); if (el) el.classList.add('hidden'); }
function miscBookTab(key) { _miscBookCat = key; renderMiscBook(); }
function miscBookBackdrop(ev) { if (ev && ev.target && ev.target.id === 'misc-book') closeMiscBook(); }

function renderMiscBook() {
    var host = document.getElementById('misc-book-body'); if (!host) return;
    var tabHost = document.getElementById('misc-book-tabs');
    if (tabHost) {
        tabHost.innerHTML = MISC_CATEGORIES.filter(function (c) { return (MISC_CAT_ITEMS[c.key] || []).length > 0; }).map(function (c) {
            var cc = miscCatCount(c.key);
            var active = (c.key === _miscBookCat);
            var done = cc.total > 0 && cc.got >= cc.total;
            return '<button onclick="miscBookTab(\'' + c.key + '\')" class="btn px-2.5 py-1 text-xs font-bold whitespace-nowrap ' + (active ? 'bg-amber-800 border-amber-500 text-amber-100' : 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700') + '">' + c.name + '<span class="ml-1 text-[10px] ' + (done ? 'text-emerald-400' : 'text-slate-400') + '">' + cc.got + '/' + cc.total + '</span></button>';
        }).join('');
    }
    var cat = MISC_CATEGORIES.find(function (c) { return c.key === _miscBookCat; }) || MISC_CATEGORIES[0];
    var ids = MISC_CAT_ITEMS[cat.key] || [];
    var cc = miscCatCount(cat.key);
    var _b = MISC_CAT_BONUS[cat.key];
    var _done = cc.total > 0 && cc.got >= cc.total;
    var _bonusHtml = _b ? '<div class="text-sm font-bold ' + (_done ? 'text-emerald-300' : 'text-slate-500') + '">\ud83c\udfc6 \u5168\u6536\u96c6\u52a0\u6210\uff1a' + _b.label + '<span class="ml-1 text-xs font-normal">' + (_done ? '\uff08\u5df2\u555f\u7528\uff09' : '\uff08\u672a\u5b8c\u6210\uff09') + '</span></div>' : '';
    var head = '<div class="lm-book-heading flex flex-wrap items-baseline justify-between gap-2 mb-3">' +
        '<div class="text-xl font-bold text-amber-200">' + cat.name + '<span class="text-sm text-slate-400 font-normal ml-2">\u5df2\u6536\u96c6 ' + cc.got + ' / ' + cc.total + '</span></div>' +
        _bonusHtml +
        '</div>';
    var cells = ids.map(function (id) {
        var d = DB.items[id]; var got = miscDexHas(id);
        var imgUrl = (typeof getIconUrl === 'function') ? getIconUrl(d) : (d.img || '');
        var silh = got ? '' : ' card-silhouette';
        var glow = (got && typeof getGlowClass === 'function') ? getGlowClass({ id: id }, d) : '';                 
        var nameCol = (got && typeof getItemColor === 'function') ? getItemColor({ id: id }) : (d.c || 'text-white');   
        var nameHtml = got
            ? '<div class="text-xs font-bold ' + nameCol + ' truncate" title="' + (d.n || '') + '">' + (d.n || '') + '</div>'
            : '<div class="text-xs font-bold text-slate-500">\uff1f\uff1f\uff1f</div>';
        return '<div class="lm-book-tile relative bg-slate-800/70 border ' + (got ? 'border-slate-600' : 'border-slate-700/60') + ' rounded-lg p-2 flex flex-col items-center gap-1 w-[112px]' + (got ? ' tip-host cursor-help' : '') + '"' + (got ? ' data-tip-id="' + id + '"' : '') + '>' +
            '<img src="' + imgUrl + '" alt="' + (d.n || '') + '" class="w-14 h-14 object-contain' + silh + (glow ? ' ' + glow : '') + '" onerror="this.onerror=null;this.src=\'assets/ui/missing-icon.png\';">' +
            '<div class="text-center w-full">' + nameHtml + '</div>' +
            (d.lmDropOptional ? '<small class="text-amber-300 text-[10px]">\u4e0d\u8a08\u5165\u5b8c\u6210\u689d\u4ef6</small>' : '') +
            '</div>';
    }).join('');
    host.innerHTML = head + '<div class="lm-book-grid flex flex-wrap gap-2 justify-center">' + (cells || '<div class="text-slate-500 p-8">\u6b64\u985e\u5225\u66ab\u7121\u53ef\u6536\u96c6\u7684\u9053\u5177\u3002</div>') + '</div>';
}


function openCollectionPanel() { var el = document.getElementById('collection-panel'); if (el) el.classList.remove('hidden'); }
function closeCollectionPanel() { var el = document.getElementById('collection-panel'); if (el) el.classList.add('hidden'); }
function collectionPanelBackdrop(ev) { if (ev && ev.target && ev.target.id === 'collection-panel') closeCollectionPanel(); }

function leaveCollectionPanelForBook() { if (!document.body.classList.contains('m-unified')) closeCollectionPanel(); }
function collectionOpenEquip() { leaveCollectionPanelForBook(); if (typeof openEquipBook === 'function') openEquipBook(); }
function collectionOpenMisc() { leaveCollectionPanelForBook(); openMiscBook(); }
function collectionOpenCard() { leaveCollectionPanelForBook(); if (typeof openCardBook === 'function') openCardBook(); }
