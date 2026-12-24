

const WH_KEY = 'lineage_idle_warehouse';


function modeSuffix(c, t){ return c ? '_classic' : ''; }
function whKey(p){ let _p = (p !== undefined) ? p : player; return WH_KEY + modeSuffix(!!(_p && _p.classicMode), !!(_p && _p.traditionalMode)); }   
const WH_MAX = 20000;     
const WH_NO_STORE = ['item_dk_insignia','item_mastery_proof',   
    'item_pride_pass_11','item_pride_pass_21','item_pride_pass_31','item_pride_pass_41','item_pride_pass_51','item_pride_pass_61','item_pride_pass_71','item_pride_pass_81','item_pride_pass_91',
    'item_dantes_letter','item_elf_whisper','item_ancient_book','item_sealed_intel','item_spy_report','item_chaos_key','item_royal_order','wpn_shaha_arrow',   
    
    'new_item_196','new_item_198','new_item_206','new_item_144','new_item_208','item_nightvision','item_ancientkey',
    'new_item_204','new_item_205','new_item_203','new_item_214','new_item_212','new_item_240',
    'new_item_199','new_item_200','new_item_201','new_item_202','new_item_213','item_blueflute',
    'item_death_oath','item_orc_elder_head','item_yeti_head','item_fallen_key',
    'item_ant_fruit','item_ant_branch','item_ant_bark','item_elmore_heart','item_time_orb','item_wyvern_blood',
    'new_item_207','new_item_226','new_item_225','item_cyclops_blood','new_item_219','new_item_234',
    'item_demon_search','item_demon_spy','item_yeti_heart','item_soulfire_ash',
    'new_item_197','new_item_211','item_lost_soul','mat_flame_sword','mat_flame_eye','mat_flame_claw','mat_flame_heart'];   
    

let _whFilter = 'weapon';
let _whQtyInput = '';   
let _whSearchInput = '';   
function _whQtyVal(){ let v = parseInt(_whQtyInput, 10); return (v > 0) ? v : 0; }   
function whSetQty(v){ _whQtyInput = (v == null) ? '' : String(v); }   
function _whEscAttr(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
function _whStripHtml(s){ return String(s || '').replace(/<[^>]*>/g, ''); }
function _whSearchNorm(s){ return String(s || '').toLowerCase().replace(/[\s\u3000\-\_\/\\'"`~!@#$%^&*()[\]{}|:;,.\uff0c\u3002\uff01\uff1f\u3001\uff0b+=\uff1d<>\u300a\u300b\u300c\u300d\u300e\u300f\u3010\u3011\uff08\uff09]/g, ''); }
function _whSearchActive(){ return _whSearchNorm(_whSearchInput).length >= 2; }
function _whFuzzyIncludes(hay, needle){
    if(!needle) return true;
    if(hay.indexOf(needle) >= 0) return true;
    let j = 0;
    for(let i = 0; i < hay.length && j < needle.length; i++) if(hay[i] === needle[j]) j++;
    return j >= needle.length;
}
function whMatchSearch(it){
    let q = _whSearchNorm(_whSearchInput);
    if(q.length < 2) return true;
    let d = DB.items[it.id] || {};
    let full = (typeof getItemFullName === 'function') ? _whStripHtml(getItemFullName(it)) : '';
    return _whFuzzyIncludes(_whSearchNorm([it.id, d.n || '', full].join(' ')), q);
}





let _whComposing = false;     
let _whSearchDirty = false;   
function whSearchCompStart(){ _whComposing = true; }
function whSearchCompEnd(v, pos){
    _whComposing = false;
    _whSearchInput = (v == null) ? '' : String(v);
    _whSearchDirty = true;
    
    
    
    
    setTimeout(() => { if(_whSearchDirty) whSetSearch(_whSearchInput, pos); }, 0);
}
function whSetSearch(v, pos, ev){
    _whSearchInput = (v == null) ? '' : String(v);
    if(_whComposing || (ev && ev.isComposing)){ _whSearchDirty = true; return; }   
    _whSearchDirty = false;
    renderWarehouseNPC(document.getElementById('interaction-content'));
    let el = document.getElementById('wh-search-input');
    if(el){
        el.focus();
        try { let p = Math.min((pos == null ? el.value.length : pos), el.value.length); el.setSelectionRange(p, p); } catch(e){}
    }
}
function whClearSearch(){ _whComposing = false; _whSearchDirty = false; whSetSearch('', 0); }   



document.addEventListener('compositionstart', e => { if (e.target && e.target.id === 'wh-search-input') whSearchCompStart(); });
document.addEventListener('compositionend', e => { if (e.target && e.target.id === 'wh-search-input') whSearchCompEnd(e.target.value, e.target.selectionStart); });
function whCategory(id){
    let d = DB.items[id];
    if(!d) return 'item';
    if(d.type === 'wpn') return 'weapon';                       
    if(d.type === 'arm' || d.type === 'acc') return 'armor';    
    return 'item';                                              
}
function whSetFilter(v){ _whFilter = v; _whSubFilter = ''; renderWarehouseNPC(document.getElementById('interaction-content')); }   

let _whSubFilter = '';
function whSetSubFilter(v){ _whSubFilter = v || ''; renderWarehouseNPC(document.getElementById('interaction-content')); }

let _whCraftMatIds = null;
function _whBuildCraftMatIds(){
    _whCraftMatIds = {};
    let _scan = coll => { if(!coll) return; let groups = Array.isArray(coll) ? [coll] : Object.values(coll);
        for(let g of groups){ if(!Array.isArray(g)) continue; for(let r of g){ let ings = (r && (r.req || r.mats)) || []; for(let m of ings){ if(m && m.id && m.id !== 'gold') _whCraftMatIds[m.id] = true; } } } };
    try { _scan(typeof CRAFT_RECIPES !== 'undefined' && CRAFT_RECIPES); } catch(e){}
    try { _scan(typeof DEMONKING_RECIPES !== 'undefined' && DEMONKING_RECIPES); } catch(e){}
    try { _scan(typeof LUMIEL_RECIPES !== 'undefined' && LUMIEL_RECIPES); } catch(e){}
}

function whItemSubCat(id){
    let d = DB.items[id]; if(!d) return 'other';
    if(d.eff === 'card') return 'card';
    if(d.type === 'skillbk') return 'skill';
    if(d.type === 'scroll' || /^scroll_/.test(id)) return 'scroll';   
    if(d.type === 'quest' || /^quest_/.test(id)) return 'quest';
    if(!_whCraftMatIds) _whBuildCraftMatIds();
    if(_whCraftMatIds[id] || /^mat_/.test(id) || d.type === 'etc') return 'craft';   
    return 'other';
}

function whSubCatOptions(){
    if(_whFilter === 'item') return [
        { key:'card', name:'\u5361\u7247' }, { key:'skill', name:'\u6280\u80fd' }, { key:'craft', name:'\u88fd\u4f5c' },
        { key:'quest', name:'\u4efb\u52d9' }, { key:'scroll', name:'\u5377\u8ef8' }, { key:'other', name:'\u5176\u4ed6' }
    ];
    let grp = (_whFilter === 'weapon') ? ['\u6b66\u5668'] : ['\u9632\u5177','\u98fe\u54c1'];   
    let options = (typeof EQUIP_CATEGORIES !== 'undefined' ? EQUIP_CATEGORIES : []).filter(c => grp.indexOf(c.group) >= 0).map(c => ({ key:c.key, name:c.name }));
    if(_whFilter === 'armor' && !options.some(c => c.key === 'tshirt')) options.splice(2, 0, { key:'tshirt', name:'\u5167\u8863' });   
    return options;
}

function whMatchFilter(id){
    if(whCategory(id) !== _whFilter) return false;
    if(!_whSubFilter) return true;
    if(_whFilter === 'item') return whItemSubCat(id) === _whSubFilter;
    if(_whFilter === 'armor' && _whSubFilter === 'tshirt') { let d = DB.items[id]; return !!(d && d.type === 'arm' && d.slot === 'tshirt'); }   
    return (typeof equipCatKey === 'function') ? (equipCatKey(id, DB.items[id]) === _whSubFilter) : true;
}




let _whLoadOk = true;
let _whLoadUids = null;




function _whTombsRead(){ try { let raw = _lzGet(whKey() + '_rm'); if (raw == null || raw === '') return {}; let o = JSON.parse(raw); return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {}; } catch(e){ return {}; } }
function _whTombsWrite(t){ try { let ks = Object.keys(t); if (ks.length > 400) ks.slice(0, ks.length - 400).forEach(k => delete t[k]); _lzSet(whKey() + '_rm', JSON.stringify(t)); } catch(e){} }
function loadWarehouse(){
    _whLoadOk = true; _whLoadUids = null;
    let key = whKey();
    let raw;
    try { raw = _lsGet(key); } catch(e){ _whLoadOk = false; return { items: [], gold: 0 }; }   
    if(raw == null){ _whLoadUids = new Set(); return { items: [], gold: 0 }; }   
    try {
        let s = _lzGet(key);
        if(s == null || s === ''){ _whLoadOk = false; return { items: [], gold: 0 }; }   
        let w = JSON.parse(s);
        let items = w.items || [];
        try { let tombs = _whTombsRead(); items = items.filter(it => !(it && it.uid != null && tombs[it.uid])); } catch(e){}   
        if(window.GiranAtlas)items=items.filter(it=>!GiranAtlas.isRetired(it?.id));
        _whLoadUids = new Set(items.map(it => it && it.uid).filter(u => u != null));
        return { items: window.AfkXver ? AfkXver.listIn(items) : items, gold: w.gold || 0 };
    } catch(e){ _whLoadOk = false; return { items: [], gold: 0 }; }   
}
function saveWarehouse(w){
    let key = whKey();
    
    if(_whLoadOk === false){
        try { let raw = _lsGet(key); if(raw != null && _lsGet(key + '_bak') == null) _lsSet(key + '_bak', raw); } catch(e){}   
        if(typeof logSys === 'function') logSys('<span class="text-red-400 font-bold">\u26a0 \u5009\u5eab\u8cc7\u6599\u8b80\u53d6\u5931\u6557\uff0c\u5df2\u66ab\u505c\u5beb\u5165\u4ee5\u514d\u8986\u84cb\u907a\u5931\uff08\u539f\u59cb\u8cc7\u6599\u5df2\u5099\u4efd\u81f3 ' + key + '_bak\uff09\u3002\u8acb\u91cd\u65b0\u6574\u7406\u9801\u9762\u5f8c\u518d\u64cd\u4f5c\u5009\u5eab\u3002</span>');
        return false;
    }
    let items = (w && w.items) || [];
    if (window.AfkXver) items = AfkXver.listOut(items);
    let retired = [];
    
    let tombs = _whTombsRead(); let tombsChanged = false;
    try {
        items = items.filter(it => {
            if (!(it && it.uid != null && tombs[it.uid])) return true;
            if (!_whLoadUids || !_whLoadUids.has(it.uid)) { delete tombs[it.uid]; tombsChanged = true; return true; }   
            return false;   
        });
    } catch(e){}
    
    try {
        if(_whLoadUids || window.GiranAtlas){
            let cs = _lzGet(key);
            if(cs != null && cs !== ''){
                let cur = JSON.parse(cs);
                let haveUid = new Set(items.map(it => it && it.uid).filter(u => u != null));
                (cur.items || []).forEach(it => {
                    if(window.GiranAtlas?.isRetired(it?.id)) { if(!tombs[it.uid])retired.push(it); }
                    else if(_whLoadUids && it && it.uid!=null && !tombs[it.uid] && !_whLoadUids.has(it.uid) && !haveUid.has(it.uid))items.push(it);
                });
            }
        }
    } catch(e){}
    let ok = _lzSet(key, JSON.stringify({ items: items.filter(it=>!window.GiranAtlas?.isRetired(it?.id)).concat(retired), gold: (w && w.gold) || 0 }));
    
    try {
        if (ok && _whLoadUids) {
            let now = new Set(items.map(it => it && it.uid).filter(u => u != null));
            _whLoadUids.forEach(u => { if (!now.has(u)) { tombs[u] = 1; tombsChanged = true; } });
        }
        if (ok && tombsChanged) _whTombsWrite(tombs);
    } catch(e){}
    try { if (typeof _lkInvalidateWhCache === 'function') _lkInvalidateWhCache(); } catch(e){}   
    return ok;
}

const CARDDEX_KEY = 'lineage_idle_carddex';
const EQUIPDEX_KEY = 'lineage_idle_equipdex';
const MISCDEX_KEY = 'lineage_idle_miscdex';   
const RELICDEX_KEY = 'lineage_idle_relicdex';   
function _dexKey(base, p){ let _p = (p !== undefined) ? p : player; return base + modeSuffix(!!(_p && _p.classicMode), !!(_p && _p.traditionalMode)); }   
function _readDex(base){ try { let s = _lzGet(_dexKey(base)); if (s) { let o = JSON.parse(s); if (o && typeof o === 'object') return o; } } catch(e){} return {}; }

function saveCardDex(){
    if (!player || !player.cardDex) return;
    try {
        let cur = _readDex(CARDDEX_KEY);
        let _mig = (typeof cardTierToScore === 'function') ? cardTierToScore : function(v){ return v || 0; };
        let _old = (cur && cur._v !== 2);   
        let out = { _v: 2 };
        for (let k in cur) { if (k === '_v') continue; out[k] = _old ? _mig(cur[k]) : (cur[k] || 0); }   
        for (let k in player.cardDex) { let v = player.cardDex[k] || 0; if (v > (out[k] || 0)) out[k] = v; }   
        _lzSet(_dexKey(CARDDEX_KEY), JSON.stringify(out));
    } catch(e){}
}
function saveEquipDex(){
    if (!player || !player.equipDex) return;
    try {
        let out = Object.assign({}, _readDex(EQUIPDEX_KEY));   
        for (let k in player.equipDex) if (player.equipDex[k]) out[k] = true;   
        _lzSet(_dexKey(EQUIPDEX_KEY), JSON.stringify(out));
    } catch(e){}
}
function saveMiscDex(){   
    if (!player || !player.miscDex) return;
    try {
        let out = Object.assign({}, _readDex(MISCDEX_KEY));
        for (let k in player.miscDex) if (player.miscDex[k]) out[k] = true;
        _lzSet(_dexKey(MISCDEX_KEY), JSON.stringify(out));
    } catch(e){}
}
function saveRelicDex(){   
    if (!player || !player.relicDex) return;
    try {
        let out = Object.assign({}, _readDex(RELICDEX_KEY));
        for (let k in player.relicDex) if (player.relicDex[k]) out[k] = true;
        _lzSet(_dexKey(RELICDEX_KEY), JSON.stringify(out));
    } catch(e){}
}




function _mergeTradBuckets(){
    let PAIRS = [['_tradonly', ''], ['_trad', '_classic']];
    let _read = key => {   
        let raw; try { raw = _lsGet(key); } catch(e){ return { bad: true }; }
        if (raw == null) return { miss: true };
        try { let s = _lzGet(key); if (s == null || s === '') return { bad: true }; return { obj: JSON.parse(s) }; } catch(e){ return { bad: true }; }
    };
    for (let pair of PAIRS) {
        let src = pair[0], dst = pair[1];
        
        let sw = _read(WH_KEY + src);
        if (sw.obj) {
            let dw = _read(WH_KEY + dst);
            if (!dw.bad) {
                let d = dw.obj || { items: [], gold: 0 };
                let items = d.items || [];
                let have = new Set(items.map(it => it && it.uid).filter(u => u != null));
                (sw.obj.items || []).forEach(it => { if (it && !(it.uid != null && have.has(it.uid))) items.push(it); });
                if (_lzSet(WH_KEY + dst, JSON.stringify({ items: items, gold: (d.gold || 0) + (sw.obj.gold || 0) }))) _lsRemove(WH_KEY + src);
            }
        }
        
        for (let base of [CARDDEX_KEY, EQUIPDEX_KEY, MISCDEX_KEY, RELICDEX_KEY]) {
            let sd = _read(base + src);
            if (!sd.obj) continue;
            let dd = _read(base + dst);
            if (dd.bad) continue;
            let out = dd.obj || {};
            if (base === CARDDEX_KEY) {
                let _mig = (typeof cardTierToScore === 'function') ? cardTierToScore : function(v){ return v || 0; };
                let sOld = (sd.obj._v !== 2), dOld = (out._v !== 2);
                let merged = { _v: 2 };
                for (let k in out) { if (k === '_v') continue; merged[k] = dOld ? _mig(out[k]) : (out[k] || 0); }
                for (let k in sd.obj) { if (k === '_v') continue; let v = sOld ? _mig(sd.obj[k]) : (sd.obj[k] || 0); if (v > (merged[k] || 0)) merged[k] = v; }
                out = merged;
            } else {
                out = Object.assign({}, out);
                for (let k in sd.obj) if (sd.obj[k]) out[k] = true;
            }
            if (_lzSet(base + dst, JSON.stringify(out))) _lsRemove(base + src);
        }
    }
}
if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('DOMContentLoaded', function(){ try { _mergeTradBuckets(); } catch(e){} });

function loadSharedCollections(){
    if (!player) return;
    let shRaw = _readDex(CARDDEX_KEY), shEquip = _readDex(EQUIPDEX_KEY), shMisc = _readDex(MISCDEX_KEY), shRelic = _readDex(RELICDEX_KEY);
    
    let _mig = (typeof cardTierToScore === 'function') ? cardTierToScore : function(v){ return v || 0; };
    let _bucketOld = (shRaw && shRaw._v !== 2);
    let shCard = {};
    for (let k in shRaw) { if (k === '_v') continue; shCard[k] = _bucketOld ? _mig(shRaw[k]) : shRaw[k]; }
    if (player.cardDex && player.cardDexV !== 2) { for (let k in player.cardDex) player.cardDex[k] = _mig(player.cardDex[k]); player.cardDexV = 2; }
    let mC = Object.assign({}, shCard), pc = player.cardDex || {};
    for (let k in pc) if ((pc[k] || 0) > (mC[k] || 0)) mC[k] = pc[k];   
    player.cardDex = mC;
    player.equipDex = Object.assign({}, shEquip, player.equipDex || {});   
    player.miscDex = Object.assign({}, shMisc, player.miscDex || {});      
    player.relicDex = Object.assign({}, shRelic, player.relicDex || {});   
    saveCardDex(); saveEquipDex(); saveMiscDex(); saveRelicDex();
}

function mergeSharedIntoPlayer(which){
    if (!player) return false;
    let changed = false;
    if (which !== 'equip' && which !== 'misc' && which !== 'relic') {
        if (!player.cardDex) player.cardDex = {};
        let cur = _readDex(CARDDEX_KEY), _old = (cur && cur._v !== 2);
        let _mig = (typeof cardTierToScore === 'function') ? cardTierToScore : function(v){ return v || 0; };
        for (let k in cur) { if (k === '_v') continue; let v = _old ? _mig(cur[k]) : (cur[k] || 0); if (v > (player.cardDex[k] || 0)) { player.cardDex[k] = v; changed = true; } }
    }
    if (which !== 'card' && which !== 'misc' && which !== 'relic') {
        if (!player.equipDex) player.equipDex = {};
        let cur = _readDex(EQUIPDEX_KEY);
        for (let k in cur) if (cur[k] && !player.equipDex[k]) { player.equipDex[k] = true; changed = true; }
    }
    if (which !== 'card' && which !== 'equip' && which !== 'relic') {   
        if (!player.miscDex) player.miscDex = {};
        let cur = _readDex(MISCDEX_KEY);
        for (let k in cur) if (cur[k] && !player.miscDex[k]) { player.miscDex[k] = true; changed = true; }
    }
    if (which !== 'card' && which !== 'equip' && which !== 'misc') {   
        if (!player.relicDex) player.relicDex = {};
        let cur = _readDex(RELICDEX_KEY);
        for (let k in cur) if (cur[k] && !player.relicDex[k]) { player.relicDex[k] = true; changed = true; }
    }
    return changed;
}
function _refreshAfterDexSync(){
    if (typeof calcStats === 'function') calcStats();   
    
    if (typeof _cardBookOpen !== 'undefined' && _cardBookOpen && typeof renderCardBook === 'function') renderCardBook();
    if (typeof _equipBookOpen !== 'undefined' && _equipBookOpen && typeof renderEquipBook === 'function') renderEquipBook();
    if (typeof _miscBookOpen !== 'undefined' && _miscBookOpen && typeof renderMiscBook === 'function') renderMiscBook();   
    if (typeof _relicBookOpen !== 'undefined' && _relicBookOpen && typeof renderRelicBook === 'function') renderRelicBook();   
}


function _syncSharedFromStorage(ev){
    if (!ev || !player || !player.cls) return;   
    let ck = _dexKey(CARDDEX_KEY), ek = _dexKey(EQUIPDEX_KEY), mk = _dexKey(MISCDEX_KEY), rk = _dexKey(RELICDEX_KEY);
    if (ev.key !== ck && ev.key !== ek && ev.key !== mk && ev.key !== rk) return;
    if (mergeSharedIntoPlayer(ev.key === ck ? 'card' : (ev.key === ek ? 'equip' : (ev.key === rk ? 'relic' : 'misc')))) _refreshAfterDexSync();
}
if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('storage', _syncSharedFromStorage);





function _whStackFind(arr, it){ return (!it.gw) ? arr.find(x => !x.gw && sameItemSig(x, it)) : null; }
function _whStackAbsorb(stack, src, n){ stack.cnt += n; if(src && src.lock){ stack.lock = true; stack.junk = false; } }   



function _whClearJunkState(it){ if(it){ delete it.junk; delete it.junkSince; delete it._autoSellQty; delete it._ruleJunk; } return it; }

function whSig(it){ return itemSig(it); }   


function whTxnSnapshot(){ return { inv: JSON.parse(JSON.stringify(player.inv || [])), gold: player.gold || 0 }; }
function whTxnRestore(s){ if(!s) return; player.inv = s.inv; player.gold = s.gold; }
function whTxnCommit(w, snap){
    if(typeof saveGame !== 'function' || !saveGame()) {
        whTxnRestore(snap);
        
        
        
        
        
        let restored = (typeof saveGame === 'function') && saveGame();
        if(typeof logSys === 'function') logSys('<span class="text-red-400 font-bold">\u5009\u5eab\u64cd\u4f5c\u53d6\u6d88\uff1a\u89d2\u8272\u9032\u5ea6\u7121\u6cd5\u5b89\u5168\u5132\u5b58\uff0c\u7269\u54c1\u8207\u91d1\u5e63\u5df2' + (restored ? '\u9084\u539f' : '\u5728\u8a18\u61b6\u9ad4\u4e2d\u9084\u539f\uff0c\u8acb\u52ff\u7e7c\u7e8c\u64cd\u4f5c\u4e26\u91cd\u65b0\u6574\u7406') + '\u3002</span>');
        return false;
    }
    if(!saveWarehouse(w)) {
        whTxnRestore(snap);
        let restored = (typeof saveGame === 'function') && saveGame();
        if(typeof logSys === 'function') logSys('<span class="text-red-400 font-bold">\u5009\u5eab\u64cd\u4f5c\u5931\u6557\uff1a\u5009\u5eab\u7121\u6cd5\u5beb\u5165\uff0c\u89d2\u8272\u7269\u54c1\u5df2' + (restored ? '\u9084\u539f' : '\u5728\u8a18\u61b6\u9ad4\u4e2d\u9084\u539f\uff0c\u8acb\u52ff\u7e7c\u7e8c\u64cd\u4f5c\u4e26\u91cd\u65b0\u6574\u7406') + '\u3002</span>');
        return false;
    }
    return true;
}

function whOneClickDeposit(){
    
    if (typeof mapState === 'undefined' || !mapState.current || !String(mapState.current).startsWith('town_')) { if (typeof logSys === 'function') logSys('<span class="text-red-400">\u96e2\u958b\u5b89\u5168\u5340\u5f8c\u7121\u6cd5\u4f7f\u7528\u5009\u5eab\u3002</span>'); return; }
    let w = loadWarehouse();
    let _txn = whTxnSnapshot();
    let whSigs = new Set(w.items.map(whSig));   
    let deposited = 0, full = false;
    for(let it of player.inv.slice()){          
        if(WH_NO_STORE.includes(it.id)) continue;   
        if(it.lock) continue;                        
        if(!whSigs.has(whSig(it))) continue;         
        let idx = player.inv.findIndex(i => i.uid === it.uid);
        if(idx < 0) continue;
        let cur = player.inv[idx];
        let stack = _whStackFind(w.items, cur);
        if(!stack && w.items.length >= WH_MAX){ full = true; break; }
        player.inv.splice(idx, 1);
        if(stack){ _whStackAbsorb(stack, cur, cur.cnt); } else { w.items.push(_whClearJunkState(cur)); whSigs.add(whSig(cur)); }
        deposited++;
    }
    if(!whTxnCommit(w, _txn)){ renderTabs(true); updateUI(); renderWarehouseNPC(document.getElementById('interaction-content')); return; }
    renderTabs(true); updateUI();
    renderWarehouseNPC(document.getElementById('interaction-content'));
    if(deposited > 0) logSys(`<span class="text-cyan-300 font-bold">\u4e00\u9375\u5b58\u5165\uff1a\u5df2\u5b58\u5165 ${deposited} \u9805\u8207\u5009\u5eab\u73fe\u6709\u7269\u54c1\u76f8\u540c\u7684\u7269\u54c1${full ? '\uff08\u5009\u5eab\u5df2\u6eff\uff0c\u90e8\u5206\u672a\u5b58\u5165\uff09' : ''}\u3002</span>`);
    else logSys(full ? `<span class="text-red-400">\u5009\u5eab\u5df2\u6eff\uff0c\u7121\u6cd5\u5b58\u5165\u3002</span>` : `\u80cc\u5305\u4e2d\u6c92\u6709\u8207\u5009\u5eab\u73fe\u6709\u7269\u54c1\u5b8c\u5168\u76f8\u540c\u7684\u53ef\u5b58\u5165\u7269\u54c1\u3002`);
}

function sortWarehouse(){
    let w = loadWarehouse();
    if(!w.items.length){ logSys('<span class="text-slate-400">\u5009\u5eab\u6c92\u6709\u7269\u54c1\u53ef\u6392\u5217\u3002</span>'); return; }
    w.items.sort(invSortCmp);
    if(!saveWarehouse(w)) return;
    logSys('<span class="text-cyan-300 font-bold">\u5009\u5eab\u5df2\u91cd\u65b0\u6392\u5217\u3002</span>');
    let el = document.getElementById('interaction-content'); if(el) renderWarehouseNPC(el);
}
function whDeposit(uidv, qty){
    
    if (typeof mapState === 'undefined' || !mapState.current || !String(mapState.current).startsWith('town_')) { if (typeof logSys === 'function') logSys('<span class="text-red-400">\u96e2\u958b\u5b89\u5168\u5340\u5f8c\u7121\u6cd5\u4f7f\u7528\u5009\u5eab\u3002</span>'); return; }
    let w = loadWarehouse();
    let _txn = whTxnSnapshot();
    let idx = player.inv.findIndex(i => i.uid === uidv);
    if(idx < 0) return;
    let it = player.inv[idx];
    if(WH_NO_STORE.includes(it.id)){ logSys(`<span class="text-red-400">\u6b64\u7269\u54c1\u7121\u6cd5\u5b58\u5165\u5009\u5eab\u3002</span>`); return; }
    if(it.lock){ logSys(`<span class="text-red-400">\u9396\u5b9a\u7269\u54c1\u9700\u5148\u89e3\u9396\u624d\u80fd\u5b58\u5165\u5009\u5eab\u3002</span>`); return; }
    
    let total = it.cnt || 1;
    if(qty === undefined){ let _q = _whQtyVal(); qty = (_q > 0) ? _q : total; }
    qty = Math.max(1, Math.min(total, qty || total));
    
    let stack = _whStackFind(w.items, it);
    if(!stack && w.items.length >= WH_MAX){ logSys(`<span class="text-red-400">\u5009\u5eab\u5df2\u6eff\uff08\u4e0a\u9650 ${WH_MAX} \u683c\uff09\u3002</span>`); return; }
    if(qty >= total){          
        player.inv.splice(idx, 1);
        if(stack) _whStackAbsorb(stack, it, total); else w.items.push(_whClearJunkState(it));
    } else {                   
        it.cnt = total - qty;
        if(stack) _whStackAbsorb(stack, it, qty); else w.items.push(_whClearJunkState({ ...it, uid: uid(), cnt: qty }));
    }
    if(!whTxnCommit(w, _txn)){ renderTabs(true); updateUI(); renderWarehouseNPC(document.getElementById('interaction-content')); return; }
    renderTabs(true); updateUI();
    renderWarehouseNPC(document.getElementById('interaction-content'));
}
function whWithdraw(uidv, qty){
    
    if (typeof mapState === 'undefined' || !mapState.current || !String(mapState.current).startsWith('town_')) { if (typeof logSys === 'function') logSys('<span class="text-red-400">\u96e2\u958b\u5b89\u5168\u5340\u5f8c\u7121\u6cd5\u4f7f\u7528\u5009\u5eab\u3002</span>'); return; }
    let w = loadWarehouse();
    let _txn = whTxnSnapshot();
    let idx = w.items.findIndex(i => i.uid === uidv);
    if(idx < 0) return;
    let it = w.items[idx];
    if (window.AfkXver && AfkXver.is(it)) return;
    
    let total = it.cnt || 1;
    if(qty === undefined){ let _q = _whQtyVal(); qty = (_q > 0) ? _q : total; }
    qty = Math.max(1, Math.min(total, qty || total));
    if(qty >= total){          
        w.items.splice(idx, 1);
        if(!it.uid || player.inv.some(x => x.uid === it.uid)) it.uid = uid();
        _whClearJunkState(it);
        let stack = _whStackFind(player.inv, it);
        if(stack) _whStackAbsorb(stack, it, total); else player.inv.push(it);
    } else {                   
        it.cnt = total - qty;
        let moved = _whClearJunkState({ ...it, uid: uid(), cnt: qty });
        let stack = _whStackFind(player.inv, moved);
        if(stack) _whStackAbsorb(stack, moved, qty); else player.inv.push(moved);
    }
    if(!whTxnCommit(w, _txn)){ renderTabs(true); updateUI(); renderWarehouseNPC(document.getElementById('interaction-content')); return; }
    
    if (typeof registerEquipObtained === 'function') registerEquipObtained(it.id);
    if (typeof registerMiscObtained === 'function') registerMiscObtained(it.id);
    if (typeof registerRelicObtained === 'function') registerRelicObtained(it.id);
    renderTabs(true); updateUI();
    renderWarehouseNPC(document.getElementById('interaction-content'));
}
function whGold(dir){
    
    if (typeof mapState === 'undefined' || !mapState.current || !String(mapState.current).startsWith('town_')) { if (typeof logSys === 'function') logSys('<span class="text-red-400">\u96e2\u958b\u5b89\u5168\u5340\u5f8c\u7121\u6cd5\u4f7f\u7528\u5009\u5eab\u3002</span>'); return; }
    let amt = parseInt(document.getElementById('wh-gold-amt').value) || 0;
    if(amt <= 0) return;
    let w = loadWarehouse();
    let _txn = whTxnSnapshot();
    if(dir === 'in'){ amt = Math.min(amt, player.gold); player.gold -= amt; w.gold = (w.gold||0) + amt; }
    else { amt = Math.min(amt, w.gold||0); w.gold -= amt; player.gold += amt; }
    if(!whTxnCommit(w, _txn)){ updateUI(); renderWarehouseNPC(document.getElementById('interaction-content')); return; }
    updateUI();
    renderWarehouseNPC(document.getElementById('interaction-content'));
}
function renderWarehouseNPC(div){
    if (typeof warehouseWindowIsOpen === 'function' && warehouseWindowIsOpen()) { let floating = document.getElementById('warehouse-window-content'); if (floating) div = floating; }
    if (!div) return;
    _activePanel = null;   
    let w = loadWarehouse();
    let mkBtn = (it, act) => `<button onclick="${act}('${it.uid}')" data-tip-uid="${it.uid}" data-tip-src="${act === 'whWithdraw' ? 'wh' : 'inv'}" class="tip-host btn w-full text-left py-1.5 px-2 text-sm bg-slate-800 hover:bg-slate-700 border-slate-600">${getItemFullName(it)}</button>`;
    let _searching = _whSearchActive();
    let _invItems = player.inv.filter(it => !it.lock && (_searching ? whMatchSearch(it) : whMatchFilter(it.id)));   
    let _whItems  = w.items.filter(it => _searching ? whMatchSearch(it) : whMatchFilter(it.id));
    let invHtml = _invItems.length ? _invItems.map(it => WH_NO_STORE.includes(it.id)
        ? `<div data-tip-uid="${it.uid}" data-tip-src="inv" class="tip-host w-full text-left py-1.5 px-2 text-sm bg-slate-900/60 border border-slate-700 rounded opacity-50 cursor-not-allowed">${getItemFullName(it)} <span class="text-xs text-red-400">\uff08\u4e0d\u53ef\u5b58\uff09</span></div>`
        : mkBtn(it, 'whDeposit')).join('') : `<div class="text-slate-500 text-sm text-center py-4">${_searching ? '\u80cc\u5305\u6c92\u6709\u7b26\u5408\u641c\u5c0b\u7684\u7269\u54c1' : '\u6b64\u5206\u985e\u80cc\u5305\u6c92\u6709\u7269\u54c1'}</div>`;
    let whHtml  = _whItems.length ? _whItems.map(it => mkBtn(it, 'whWithdraw')).join('') : `<div class="text-slate-500 text-sm text-center py-4">${_searching ? '\u5009\u5eab\u6c92\u6709\u7b26\u5408\u641c\u5c0b\u7684\u7269\u54c1' : '\u6b64\u5206\u985e\u5009\u5eab\u662f\u7a7a\u7684'}</div>`;
    let _oi = document.getElementById('wh-inv-list'), _os = document.getElementById('wh-store-list');
    let _whInvScroll = _oi ? _oi.scrollTop : 0, _whStoreScroll = _os ? _os.scrollTop : 0, _divScroll = div.scrollTop;
    div.innerHTML = `
    <div class="lm-warehouse-body flex flex-col gap-3 p-1">
        <div class="text-slate-300 text-sm leading-relaxed">\u5c07\u7269\u54c1\u6216\u91d1\u5e63\u5b58\u5165\u5009\u5eab\uff0c<b class="text-amber-300">\u56db\u500b\u5b58\u6a94\u89d2\u8272\u5171\u7528</b>\u3002\u9ede\u80cc\u5305\u7269\u54c1\uff1d\u5b58\u5165\uff1b\u9ede\u5009\u5eab\u7269\u54c1\uff1d\u53d6\u51fa\uff08\u4f9d\u4e0b\u65b9<b class="text-amber-300">\u6578\u91cf</b>\u6b04\u53d6\u51fa\uff0f\u5b58\u5165\uff1b\u7559\u7a7a\uff1d\u6574\u758a\u5168\u90e8\uff09\u3002\u5df2\u88dd\u5099\u6216\u9396\u5b9a\u4e2d\u7684\u7269\u54c1\u7121\u6cd5\u5b58\u5165\uff08\u9700\u5148\u89e3\u9396\uff09\u3002</div>
        <div class="lm-currency-transfer flex items-center gap-2 bg-slate-800/60 border border-slate-600 rounded p-3 text-sm flex-wrap">
            <span>\u91d1\u5e63\u3000\u80cc\u5305\uff1a<span class="text-yellow-400 font-bold">${player.gold}</span>\u3000\u5009\u5eab\uff1a<span class="text-yellow-400 font-bold">${w.gold||0}</span></span>
            <input id="wh-gold-amt" aria-label="\u5b58\u5165\u6216\u53d6\u51fa\u91d1\u5e63\u6578\u91cf" type="number" min="1" value="1000" class="w-24 bg-slate-900 border border-slate-600 text-center text-white rounded h-8 ms-auto">
            <button onclick="whGold('in')" class="btn px-4 text-sm font-bold h-8 inline-flex items-center justify-center" style="background: linear-gradient(135deg, #0c4a5e 0%, #0e7490 28%, #0a3d4d 52%, #11657e 76%, #093440 100%); color: #a5f3fc; border-color: #0891b2;">\u5b58\u5165 \u25b6</button>
            <button onclick="whGold('out')" class="btn px-4 text-sm font-bold h-8 inline-flex items-center justify-center" style="background: linear-gradient(135deg, #6b2a10 0%, #b3490e 28%, #5a230e 52%, #9a3e0c 76%, #4a1d0c 100%); color: #fed7aa; border-color: #c2410c;">\u25c0 \u53d6\u51fa</button>
        </div>
        <div class="flex items-center gap-2 text-sm flex-wrap">
            <span class="text-slate-300 font-bold">\u7269\u54c1\u5206\u985e\uff1a</span>
            <select aria-label="\u5009\u5eab\u7269\u54c1\u5206\u985e" onchange="whSetFilter(this.value)" class="bg-slate-900 border border-slate-600 text-white rounded py-1 px-2 text-sm">
                <option value="weapon" ${_whFilter==='weapon'?'selected':''}>\u6b66\u5668</option>
                <option value="armor" ${_whFilter==='armor'?'selected':''}>\u9632\u5177</option>
                <option value="item" ${_whFilter==='item'?'selected':''}>\u9053\u5177</option>
            </select>
            <select onchange="whSetSubFilter(this.value)" class="bg-slate-900 border border-slate-600 text-white rounded py-1 px-2 text-sm" title="\u7d30\u5206\u985e\uff1a\u6b66\u5668/\u9632\u5177\u4f9d\u5716\u9451\u985e\u578b\uff0c\u9053\u5177\u5206\u5361\u7247/\u6280\u80fd/\u88fd\u4f5c/\u4efb\u52d9/\u5377\u8ef8/\u5176\u4ed6">
                <option value="">\u5168\u90e8</option>
                ${whSubCatOptions().map(o => `<option value="${o.key}" ${_whSubFilter===o.key?'selected':''}>${o.name}</option>`).join('')}
            </select>
            <span class="text-slate-500 text-xs">\uff08\u5b58\u5165\uff0f\u53d6\u51fa\u5171\u7528\u6b64\u5206\u985e\uff09</span>
            <span class="text-slate-300 font-bold ms-2">\u641c\u5c0b\uff1a</span>
            <input id="wh-search-input" type="search" placeholder="\u8f38\u5165 2 \u5b57\u4ee5\u4e0a" value="${_whEscAttr(_whSearchInput)}" oninput="whSetSearch(this.value, this.selectionStart, event)" title="\u8f38\u5165 2 \u5b57\u4ee5\u4e0a\u6642\uff0c\u8de8\u5206\u985e\u6a21\u7cca\u641c\u5c0b\u80cc\u5305\u8207\u5009\u5eab\u7269\u54c1\uff08\u652f\u63f4\u6ce8\u97f3\u7b49\u4e2d\u6587\u8f38\u5165\u6cd5\uff09" class="w-44 bg-slate-900 border border-slate-600 text-white rounded h-8 px-2">
            ${_whSearchInput ? '<button onclick="whClearSearch()" class="btn px-3 text-xs font-bold h-8 inline-flex items-center justify-center" title="\u6e05\u9664\u641c\u5c0b">\u6e05\u9664</button>' : ''}
            <span class="text-slate-300 font-bold ms-2">\u6578\u91cf\uff1a</span>
            <input id="wh-qty-amt" aria-label="\u5b58\u5165\u6216\u53d6\u51fa\u7269\u54c1\u6578\u91cf" type="number" min="1" placeholder="\u5168\u90e8" value="${_whQtyInput}" oninput="whSetQty(this.value)" title="\u5b58\u5165\uff0f\u53d6\u51fa\u7684\u6578\u91cf\uff1b\u7559\u7a7a\u6216 0 \uff1d\u6574\u758a\u5168\u90e8\uff08\u4e0d\u518d\u4f7f\u7528\u8df3\u51fa\u5f0f\u8f38\u5165\u6846\uff09" class="w-20 bg-slate-900 border border-slate-600 text-center text-white rounded h-8">
            <button onclick="whOneClickDeposit()" class="btn px-4 text-sm font-bold h-8 inline-flex items-center justify-center ms-auto" style="background: linear-gradient(135deg, #0c4a5e 0%, #0e7490 28%, #0a3d4d 52%, #11657e 76%, #093440 100%); color: #a5f3fc; border-color: #0891b2;" title="\u628a\u80cc\u5305\u4e2d\u8207\u5009\u5eab\u73fe\u6709\u7269\u54c1\uff08\u8a5e\u7db4+\u540d\u5b57+\u5f37\u5316\u503c\u5b8c\u5168\u76f8\u540c\uff09\u7684\u7269\u54c1\u81ea\u52d5\u5b58\u5165\uff1b\u9396\u5b9a\u7269\u54c1\u4e0d\u52d5">\u4e00\u9375\u5b58\u5165</button>
            <button onclick="sortWarehouse()" class="btn px-4 text-sm font-bold h-8 inline-flex items-center justify-center" style="background: linear-gradient(135deg, #1e3a5f 0%, #2563eb 28%, #16294a 52%, #1d4ed8 76%, #101f38 100%); color: #bfdbfe; border-color: #3b82f6;" title="\u4f9d\u80cc\u5305\u4e00\u9375\u6392\u5217\u7684\u76f8\u540c\u898f\u5247\u6574\u7406\u5009\u5eab\u7269\u54c1">\u4e00\u9375\u6392\u5217</button>
        </div>
        <div class="lm-warehouse-columns grid grid-cols-2 gap-3">
            <div class="flex flex-col min-h-0">
                <div class="font-bold text-cyan-300 mb-1 text-sm">\u80cc\u5305\uff08\u9ede\u64ca\u5b58\u5165 \u25b6\uff09</div>
                <div class="flex flex-col gap-1 overflow-y-auto pr-1" id="wh-inv-list" style="max-height:340px">${invHtml}</div>
            </div>
            <div class="flex flex-col min-h-0">
                <div class="font-bold text-amber-300 mb-1 text-sm flex justify-between">\u5009\u5eab\uff08\u9ede\u64ca\u53d6\u51fa \u25c0\uff09<span class="text-slate-400 font-normal">${w.items.length}/${WH_MAX}</span></div>
                <div class="flex flex-col gap-1 overflow-y-auto pr-1" id="wh-store-list" style="max-height:340px">${whHtml}</div>
            </div>
        </div>
    </div>`;
    div.scrollTop = _divScroll;
    let _ni = document.getElementById('wh-inv-list'); if(_ni) _ni.scrollTop = _whInvScroll;
    let _ns = document.getElementById('wh-store-list'); if(_ns) _ns.scrollTop = _whStoreScroll;
}



function renderPledgeNPC(div, faction) {
    _activePanel = null;
    let info = (typeof clanGetModeInfo === 'function') ? clanGetModeInfo(player) : null;
    if (!info || info.faction !== faction || (typeof clanCanSiege === 'function' && !clanCanSiege(player))) {
        div.innerHTML = '<div class="p-4 text-amber-200 font-bold">\u4f60\u5c1a\u672a\u52a0\u5165\u8840\u76df\uff0c\u6216\u6b64\u6a21\u5f0f\u6c92\u6709\u5275\u7acb\u8840\u76df\u7684\u738b\u65cf\u3002</div>';
        return;
    }
    if (typeof openSiegeSelect === 'function') openSiegeSelect(faction, div);
}







function sherineExBtns(label, normalCall) {
    return `<div class="flex gap-2 w-full">
        <button class="btn flex-1 bg-blue-800 py-3 text-base font-bold" onclick="${normalCall}">\u514c\u63db\uff1a${label}</button>
    </div>`;
}





function trialQtyBar() {
    return `<div class="flex items-center justify-center gap-2 mb-3">
        <span class="text-slate-400 text-sm">\u514c\u63db\u6578\u91cf</span>
        <button class="btn px-3 py-1 text-base font-bold bg-slate-700 border-slate-500" onclick="trialQtyAdj(-1)">\u2212</button>
        <input id="trial-qty" type="number" min="1" value="1" class="w-16 bg-slate-900 border border-slate-600 text-white text-center rounded py-1" oninput="if((parseInt(this.value)||0)<1)this.value=1">
        <button class="btn px-3 py-1 text-base font-bold bg-slate-700 border-slate-500" onclick="trialQtyAdj(1)">\uff0b</button>
        <button class="btn px-3 py-1 text-sm font-bold bg-amber-800 border-amber-600 text-amber-100" onclick="document.getElementById('trial-qty').value=999" title="\u8a2d\u70ba\u6700\u5927\uff1b\u514c\u63db\u6642\u81ea\u52d5\u4ee5\u53ef\u8ca0\u64d4\u4e0a\u9650\u70ba\u6e96">\u5168\u90e8</button>
    </div>`;
}
function trialQtyAdj(d) { let el = document.getElementById('trial-qty'); if (!el) return; el.value = Math.max(1, (parseInt(el.value) || 1) + d); }
function trialQtyVal() { let el = document.getElementById('trial-qty'); let v = el ? parseInt(el.value) : 1; return (!v || v < 1) ? 1 : v; }



function trialRun(reqs, rewardId) {
    let norm = reqs.map(r => Array.isArray(r) ? r : [r, 1]);
    let maxN = Math.min.apply(null, norm.map(p => Math.floor(questCountId(p[0]) / (p[1] || 1))));
    if (!isFinite(maxN)) maxN = 0;
    let qty = Math.min(trialQtyVal(), Math.max(0, maxN));
    if (qty < 1) { logSys('<span class="text-red-400 font-bold">\u6750\u6599\u4e0d\u8db3\uff0c\u7121\u6cd5\u514c\u63db\u3002</span>'); return 0; }
    norm.forEach(p => questConsumeId(p[0], (p[1] || 1) * qty));   
    let _savedTrad = _tradLootCtx; _tradLootCtx = true;   
    try {
        for (let i = 0; i < qty; i++) {
            gainItem(rewardId, 1, false, false);   
        }
    } finally { _tradLootCtx = _savedTrad; }
    return qty;
}
function trialExName(n, rewardId) { return `${DB.items[rewardId].n}${n > 1 ? ` ×${n}` : ''}`; }




function renderIoExchange(div) {
    let html = `<div class="text-slate-300 text-sm mb-1 px-1">\u4f0a\u5967\uff1a\u300c\u5e2d\u7433\u7684\u529b\u91cf\u51dd\u65bc\u907a\u9ab8\u4e4b\u4e2d\u3002\u737b\u4e0a\u7d50\u6676\uff0c\u9078\u64c7\u4f60\u8981\u7684\u90e8\u4f4d\u5427\u2014\u2014\u81f3\u65bc\u5b83\u627f\u8f09\u54ea\u4e00\u7a2e\u795d\u798f\uff0c\u7531\u5e2d\u7433\u6c7a\u5b9a\u3002\u300d</div>
        <div class="text-slate-400 text-xs mb-3 px-1">\u6bcf\u4ef6\u6d88\u8017 <span class="c-sherine font-bold">\u5e2d\u7433\u7d50\u6676 ×1</span>\uff08\u80cc\u5305\u512a\u5148\uff0c\u4e0d\u8db3\u6263\u5171\u7528\u5009\u5eab\uff09\u3002\u514c\u63db\u51fa\u7684\u907a\u9ab8\u5fc5\u9644<span class="c-sherine">\u96a8\u6a5f\u4e00\u7a2e\u5e2d\u7433\u5957\u88dd\u8a5e\u7db4</span>\uff1b\u96c6\u9f4a\u76f8\u540c\u5957\u88dd\u540d\u7684\u907a\u9ab8\uff08\u88dd\u5099\u6b04\u5e95\u90e8 8 \u683c\uff09\u5373\u53ef\u767c\u52d5\u5957\u88dd\u6548\u679c\u3002</div>`;
    SHERINE_REMAINS.forEach(r => {
        let d = DB.items[r.id];
        let reqHtml = craftReqHtml([{ id: 'sherine_crystal', cnt: 1 }]);   
        html += `
        <div class="list-item bg-slate-800 rounded mb-2 border border-slate-700 p-3 hover:bg-slate-700 transition-colors" style="display:flex !important; justify-content:space-between !important; align-items:center !important; width:100% !important; box-sizing:border-box !important;">
            <div class="flex items-center gap-4 min-w-0 flex-1">
                <div class="w-12 h-12 bg-slate-900 rounded border border-slate-600 flex items-center justify-center shrink-0">
                    <img src="${getIconUrl(d)}" onerror="this.style.display='none';" class="w-10 h-10 object-contain pointer-events-none">
                </div>
                <div class="flex flex-col items-start gap-1.5">
                    <span class="c-sherine font-bold text-lg leading-none truncate">${d.n}</span>
                    <div class="flex items-center gap-2 flex-wrap">
                        <span class="text-slate-400 text-sm">\u514c\u63db\u6750\u6599\uff1a</span>${reqHtml}
                    </div>
                </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
                <input type="number" min="1" value="1" id="io-qty-${r.id}" onclick="event.stopPropagation()" class="w-14 px-1 py-2 bg-slate-900 border border-slate-600 rounded text-center text-white font-bold">
                <button class="btn bg-green-900 hover:bg-green-800 border-green-600 py-2 px-6 font-bold shadow" onclick="doIoExchange('${r.id}')"><span class="c-sherine">\u514c\u63db</span></button>
            </div>
        </div>`;
    });
    div.innerHTML = `<div class="p-2">${html}</div>`;
}
function doIoExchange(remId) {
    if (!SHERINE_REMAINS.some(r => r.id === remId)) return;
    let qtyInput = document.getElementById(`io-qty-${remId}`);
    let qty = Math.max(1, parseInt(qtyInput && qtyInput.value) || 1);
    let have = questCountId('sherine_crystal');   
    if (have < 1) { logSys('<span class="text-red-400 font-bold">\u6750\u6599\u4e0d\u8db3\uff0c\u7121\u6cd5\u514c\u63db\u3002</span><span class="text-red-300">\uff08\u5c1a\u7f3a\uff1a\u5e2d\u7433\u7d50\u6676 1\uff09</span>'); return; }
    let n = Math.min(qty, have);   
    let tally = {};
    for (let i = 0; i < n; i++) {
        questConsumeId('sherine_crystal', 1);   
        let _g = SHERINE_EFFECTS[Math.floor(lootRng('ioaff') * SHERINE_EFFECTS.length)];   
        gainSherineRemains(remId, _g, true);   
        tally[_g] = (tally[_g] || 0) + 1;
    }
    let parts = Object.keys(tally).map(g => `<span class="c-sherine font-bold">${g}${DB.items[remId].n}</span>${tally[g] > 1 ? ` ×${tally[g]}` : ''}`);
    logSys(`<span class="c-sherine font-bold">\u2726 \u4f0a\u5967\u7684\u514c\u63db</span>\uff1a${parts.join('\u3001')}\uff08\u6d88\u8017 \u5e2d\u7433\u7d50\u6676 ×${n}\uff09`);
    saveGame();
    let _c = document.getElementById('interaction-content'); if (_c) renderIoExchange(_c);   
}


function renderLachesisSplit(div) {
    let html = `<div class="p-4">
        <div class="text-slate-300 text-sm mb-1">\u83c8\u514b\u5e0c\u7d72\uff1a\u300c\u547d\u904b\u7684\u7d72\u7dda\u7e8f\u5728\u4f60\u7684\u88dd\u5099\u4e0a\u2026\u2026\u8b93\u6211\u70ba\u4f60\u89e3\u958b\u3002\u88dd\u5099\u9084\u662f\u90a3\u4ef6\u88dd\u5099\uff0c\u5e2d\u7433\u7684\u795d\u798f\u5247\u5316\u70ba\u907a\u9ab8\u6b78\u4f60\u3002\u300d</div>
        <div class="text-slate-400 text-xs mb-3">\u62c6\u5206\u300c\u8eab\u4e0a\u7a7f\u8457\u300d\u5e36<span class="c-sherine">\u5e2d\u7433\u5957\u88dd\u8a5e\u7db4</span>\u7684\u88dd\u5099\uff1a\u88dd\u5099\u4fdd\u7559\u5f37\u5316\u503c\u8207\u5176\u4ed6\u8a5e\u7db4\uff08\u50c5\u5e2d\u7433\u8a5e\u7db4\u6d88\u5931\uff09\uff0c\u4e26\u7372\u5f97<span class="c-sherine">\u76f8\u540c\u8a5e\u7db4</span>\u7684\u5c0d\u61c9\u90e8\u4f4d\u907a\u9ab8\uff08\u5982 +12 \u9b54\u5973 \u795d\u798f\u7684 \u95ca\u528d \u2192 +12 \u795d\u798f\u7684\u95ca\u528d\uff0b\u9b54\u5973\u4e4b\u722a\uff09\u3002</div>`;
    let _rows = '';
    let _slots = SHERINE_REMAINS.map(r => ({ slot: r.eqSlot, remId: r.id, remN: r.n })).concat([{ slot: 'offwpn', remId: 'rem_claw', remN: '\u4e4b\u722a' }]);
    _slots.forEach(m => {
        let e = player.eq && player.eq[m.slot];
        if (!e || !e.seteff) return;
        let _g = e.seteff.slice(0, 2);
        _rows += `<div class="flex items-center gap-2 mb-2">
            <span class="flex-1 ${getItemColor(e)} font-bold text-sm">${getItemFullName(e)}</span>
            <button class="btn bg-purple-900 hover:bg-purple-800 border-purple-600 py-2 px-4 text-sm font-bold" onclick="doLachesisSplit('${m.slot}')">\u62c6\u5206 \u2192 <span class="c-sherine">${_g}${m.remN}</span></button>
        </div>`;
    });
    html += _rows || `<div class="text-slate-500 text-sm py-6 text-center">\u4f60\u8eab\u4e0a\u6c92\u6709\u7a7f\u8457\u5e36\u5e2d\u7433\u5957\u88dd\u8a5e\u7db4\u7684\u88dd\u5099\u3002</div>`;
    html += `</div>`;
    div.innerHTML = html;
}
function doLachesisSplit(slotKey) {
    let e = player.eq && player.eq[slotKey];
    if (!e || !e.seteff) return;
    let _map = (slotKey === 'offwpn') ? SHERINE_REMAINS.find(r => r.eqSlot === 'wpn') : SHERINE_REMAINS.find(r => r.eqSlot === slotKey);
    if (!_map) return;   
    let _g = e.seteff.slice(0, 2);
    e.seteff = false;   
    gainSherineRemains(_map.id, _g, true);
    logSys(`<span class="c-sherine font-bold">\u2726 \u83c8\u514b\u5e0c\u7d72\u62c6\u4e0b\u4e86\u88dd\u5099\u4e0a\u7684\u5e2d\u7433\u8a5e\u7db4\uff1a\u7372\u5f97 ${_g}${_map.n}\uff01</span>`);
    calcStats(); renderTabs(true); saveGame();
    let _c = document.getElementById('interaction-content'); if (_c) renderLachesisSplit(_c);   
}




const TRIAL_Q = {
    knight15:   { cls:'knight',   lv:15, npc:'\u745e\u5947',         reqs:[['new_item_196',1],['new_item_198',1],['new_item_206',1]], rewards:['arm_53'] },
    knight30:   { cls:'knight',   lv:30, npc:'\u7518\u7279',         reqs:[['new_item_144',1],['new_item_208',1]], rewards:['wpn_redknight','shd_redknight'] },
    knight45:   { cls:'knight',   lv:45, npc:'\u99ac\u6c99',         reqs:[['item_nightvision',1],['item_ancientkey',1]], rewards:['acc_134'] },
    mage15:     { cls:'mage',     lv:15, npc:'\u8a79\u59c6',         reqs:[['new_item_204',1],['new_item_205',1],['new_item_203',1]], rewards:['arm_115'] },
    mage30:     { cls:'mage',     lv:30, npc:'\u5854\u62c9\u65af',       reqs:[['new_item_214',1],['new_item_212',1]], rewards:['wpn_crystalwand'] },
    mage45:     { cls:'mage',     lv:45, npc:'\u5854\u62c9\u65af',       reqs:[['new_item_240',1]], rewards:['wpn_manawand','arm_89'] },
    elf15:      { cls:'elf',      lv:15, npc:'\u6b50\u65af',         reqs:[['new_item_199',1],['new_item_200',1],['new_item_201',1],['new_item_202',1]], rewards:['arm_50','arm_51'] },
    elf30:      { cls:'elf',      lv:30, npc:'\u8ff7\u5e7b\u68ee\u6797\u4e4b\u6bcd', reqs:[['new_item_213',1]], rewards:['bk_elf_summon','arm_85'] },
    elf45:      { cls:'elf',      lv:45, npc:'\u99ac\u6c99',         reqs:[['item_blueflute',1],['item_ancientkey',1]], rewards:['arm_102','bk_elf_summon2'] },   
    dark15:     { cls:'dark',     lv:30, npc:'\u502b\u5f97',         reqs:[['item_death_oath',1]], rewards:['arm_shadowglove'] },   
    dark30:     { cls:'dark',     lv:15, npc:'\u5eb7',           reqs:[['item_orc_elder_head',1]], rewards:['arm_shadowmask'] },   
    dark45:     { cls:'dark',     lv:45, npc:'\u5e03\u9b6f\u8fea\u5361',     reqs:[['item_yeti_head',1]], rewards:['arm_shadowboots'] },
    illusion15: { cls:'illusion', lv:15, npc:'\u5e0c\u84ee\u6069',       reqs:[['item_ant_fruit',1],['item_ant_branch',1],['item_ant_bark',1]], rewards:['wpn_illu_wand','mem_cube_burn'] },
    illusion30: { cls:'illusion', lv:30, npc:'\u5e0c\u84ee\u6069',       reqs:[['item_elmore_heart',1]], rewards:['shd_illu_book','mem_cube_shock'] },
    illusion45: { cls:'illusion', lv:45, npc:'\u5e0c\u84ee\u6069',       reqs:[['item_time_orb',1]], rewards:['clk_illu'] },
    warrior15:  { cls:'warrior',  lv:15, npc:'\u591a\u6587',         reqs:[['new_item_207',1]], rewards:['wpn_warrior_trial_axe','bk_warrior_dualaxe'] },
    warrior30:  { cls:'warrior',  lv:30, npc:'\u591a\u6587',         reqs:[['new_item_226',1],['new_item_225',1]], rewards:['clk_warrior_corps','bk_warrior_roar'] },
    warrior45:  { cls:'warrior',  lv:45, npc:'\u591a\u6587',         reqs:[['item_cyclops_blood',1]], rewards:['hlm_warrior_corps'] },
    dragon15:   { cls:'dragon',   lv:15, npc:'\u666e\u6d1b\u51f1\u723e',     reqs:[['item_demon_search',3]], rewards:['wpn_dragon_2h','bk_dragon_armor'] },
    dragon30:   { cls:'dragon',   lv:30, npc:'\u666e\u6d1b\u51f1\u723e',     reqs:[['item_demon_spy',1]], rewards:['armguard_dragonscale','bk_dragon_bloodlust'] },
    dragon45:   { cls:'dragon',   lv:45, npc:'\u666e\u6d1b\u51f1\u723e',     reqs:[['item_yeti_heart',10]], rewards:['clk_dragon'] },
    royal15:    { cls:'royal',    lv:15, npc:'\u7518\u7279',         reqs:[['new_item_197',1]], rewards:['clk_royal_red','bk_royal_precise'] },
    royal30:    { cls:'royal',    lv:30, npc:'\u7518\u7279',         reqs:[['new_item_211',1]], rewards:['clk_royal_majesty','bk_royal_callally'] },
    royal45:    { cls:'royal',    lv:45, npc:'\u99ac\u6c99',         reqs:[['item_lost_soul',1]], rewards:['acc_royal_guard'] },
};
const TRIAL_ITEM_Q = {};   
Object.keys(TRIAL_Q).forEach(k => TRIAL_Q[k].reqs.forEach(p => { (TRIAL_ITEM_Q[p[0]] = TRIAL_ITEM_Q[p[0]] || []).push(k); }));

const TRIAL50_ITEM = {
    new_item_219:      { cls:'warrior',  stage:1, need:5 },
    new_item_234:      { cls:'warrior',  ex:1 },
    item_soulfire_ash: { cls:'dragon',   ex:1 },
    item_wyvern_blood: { cls:'illusion', ex:1, need:5 },
    mat_flame_sword:   { cls:'knight',   ex:1 },
    mat_flame_claw:    { cls:'elf',      ex:1 },
    mat_flame_eye:     { cls:'mage',     ex:1 },
    mat_flame_heart:   { cls:'royal',    ex:1 },
    item_fallen_key:   { cls:'dark',     ex:1 }
};
function trialQState(key) { return (player && player.trialQ && player.trialQ[key]) || 0; }
function trialQStateFor(owner, key) { return (owner && owner.trialQ && owner.trialQ[key]) || 0; }

function questCountForOwner(owner, id, pending, assignedOnly) {
    if (!owner) return 0;
    if (assignedOnly) return Math.max(0, Math.floor(Number(pending) || 0));
    let inv = (owner.inv || []).filter(i => i && i.id === id && !i.lock).reduce((s, i) => s + (i.cnt || 0), 0);
    let wh = 0;
    try {
        if (typeof whCountId === 'function' && typeof player !== 'undefined' && player
            && !!owner.classicMode === !!player.classicMode && !!owner.traditionalMode === !!player.traditionalMode) wh = whCountId(id);
    } catch (e) {}
    return inv + wh + Math.max(0, Math.floor(Number(pending) || 0));
}

function trialStageItemHeldActiveFor(owner, id, pending, assignedOnly) {
    if (!owner) return false;
    let cfg = (typeof TRIAL_50_CFG !== 'undefined') && TRIAL_50_CFG[questCls(owner)];
    let st = Math.floor(Number(owner.trialStage) || 0);
    let stage = cfg && st >= 1 && st <= cfg.stages.length ? cfg.stages[st - 1] : null;
    if (!stage || stage.id !== id) return false;
    let held = assignedOnly ? 0 : (owner.inv || []).filter(i => i && i.id === id).reduce((s, i) => s + (i.cnt || 0), 0);
    return held + Math.max(0, Math.floor(Number(pending) || 0)) < (stage.cnt || 1);
}

function trialItemActiveFor(owner, id, pending, assignedOnly) {
    if (!owner) return false;
    let ks = TRIAL_ITEM_Q[id];
    if (ks) return ks.some(k => {
        let c = TRIAL_Q[k];
        if (questCls(owner) !== c.cls || trialQStateFor(owner, k) !== 1) return false;
        let r = c.reqs.find(p => p[0] === id);
        return questCountForOwner(owner, id, pending, assignedOnly) < r[1];
    });
    let t = TRIAL50_ITEM[id];
    if (t) {
        if (questCls(owner) !== t.cls) return false;
        let cfg = (typeof TRIAL_50_CFG !== 'undefined') && TRIAL_50_CFG[questCls(owner)]; if (!cfg) return false;
        let st = owner.trialStage || 0, n = t.need || 1;
        if (t.ex) return st === cfg.stages.length + 1 && questCountForOwner(owner, id, pending, assignedOnly) < n;   
        return st === t.stage && questCountForOwner(owner, id, pending, assignedOnly) < n;                             
    }
    return true;   
}

function questCls(p) { return (p && p.awkFrom && typeof p.awkFrom === 'string') ? p.awkFrom : (p && p.cls); }
function trialItemActive(id) { return trialItemActiveFor(player, id, 0); }
function trialForced100(id) { return !!(TRIAL_ITEM_Q[id] || TRIAL50_ITEM[id]); }   
function _trialRerender(rr) { let _c = document.getElementById('interaction-content'); let f = rr && window[rr]; if (_c && typeof f === 'function') f(_c); else closeNpcInteraction(); }

function trialQHTML(key, rr) {
    let c = TRIAL_Q[key]; if (!c || questCls(player) !== c.cls) return '';
    let st = trialQState(key);
    let h = `<div class="mb-2 p-3 bg-slate-800/60 rounded border border-slate-700"><div class="text-amber-300 font-bold text-sm">\u2694\ufe0f ${c.lv} \u7d1a\u8a66\u7149</div>`;
    if (st === 2) return h + `<div class="text-emerald-400 text-sm mt-1">\u2705 \u5df2\u5b8c\u6210\uff08\u6bcf\u500b\u89d2\u8272\u50c5\u80fd\u5b8c\u6210\u4e00\u6b21\uff09\u3002</div></div>`;
    if ((player.lv || 1) < c.lv) return h + `<div class="text-red-400 text-sm mt-1">\u9700\u8981\u7b49\u7d1a ${c.lv} \u4ee5\u4e0a\u624d\u80fd\u63a5\u53d6\u6b64\u8a66\u7149\u3002</div></div>`;
    if (st === 0) {
        h += `<div class="text-xs text-slate-400 mt-1 mb-2">\u63a5\u53d6\u5f8c\u624d\u6703\u958b\u59cb\u6389\u843d\uff1a${c.reqs.map(p => `<b class="text-amber-200">${DB.items[p[0]].n}</b>×${p[1]}`).join('\u3001')}\uff08\u64ca\u6bba\u6307\u5b9a\u602a\u7269 100% \u6389\u843d·\u7121\u6cd5\u5b58\u5165\u5009\u5eab·\u9054\u9700\u6c42\u6578\u91cf\u5373\u505c\u6b62\u6389\u843d\uff09</div>`;
        h += `<div class="text-xs text-slate-400 mb-2">\u5b8c\u6210\u734e\u52f5\uff08\u5168\u6578\u7372\u5f97\uff09\uff1a${c.rewards.map(id => `<b class="text-sky-300">${DB.items[id].n}</b>`).join('\uff0b')}</div>`;
        return h + `<button class="btn bg-amber-800 hover:bg-amber-700 py-2 px-4 font-bold" onclick="trialQAccept('${key}','${rr}')">\u63a5\u53d6\u8a66\u7149\u4efb\u52d9</button></div>`;
    }
    let ok = c.reqs.every(p => questCountId(p[0]) >= p[1]);
    h += `<div class="text-xs text-slate-400 mt-1 mb-2">\u6536\u96c6\u9032\u5ea6\uff1a${c.reqs.map(p => { let hv = questCountId(p[0]), _lk = lockedCountId(p[0]); return `<b class="${hv >= p[1] ? 'text-emerald-300' : 'text-amber-200'}">${DB.items[p[0]].n}</b> ${Math.min(hv, p[1])}/${p[1]}${(hv < p[1] && _lk > 0) ? `<span class="text-slate-500">\uff08\u53e6 ${_lk} \u500b\u5df2\u4e0a\u9396\u4e0d\u8a08\uff09</span>` : ''}`; }).join('\u3001')}</div>`;   
    h += `<div class="text-xs text-slate-400 mb-2">\u5b8c\u6210\u734e\u52f5\uff08\u5168\u6578\u7372\u5f97\uff09\uff1a${c.rewards.map(id => `<b class="text-sky-300">${DB.items[id].n}</b>`).join('\uff0b')}</div>`;
    if (!ok) return h + `<div class="text-red-400 text-xs">\u5c1a\u672a\u5099\u9f4a\u3002${c.reqs.some(p => questCountId(p[0]) < p[1] && lockedCountId(p[0]) > 0) ? '<span class="text-slate-400">\uff08\u6709\u9053\u5177\u5df2\u4e0a\u9396·\u89e3\u9396\u5f8c\u624d\u6703\u5217\u5165\u8a08\u6578\uff09</span>' : ''}</div></div>`;
    h += `<div class="flex flex-wrap gap-2"><button class="btn bg-emerald-800 hover:bg-emerald-700 py-2 px-4 font-bold" onclick="trialQComplete('${key}','${rr}')">\u5b8c\u6210\u8a66\u7149\uff08\u7372\u5f97\u5168\u90e8\u734e\u52f5\uff09</button>`;
    
    return h + `</div></div>`;
}
function trialQAccept(key, rr) {
    let c = TRIAL_Q[key];
    if (!c || questCls(player) !== c.cls || (player.lv || 1) < c.lv || trialQState(key) !== 0) return;
    if (typeof currentRoleIsMercenary === 'function' && currentRoleIsMercenary()) { logSys('<span class="text-amber-300">\u6b64\u89d2\u8272\u6b63\u5728\u64d4\u4efb\u50ad\u5175\uff0c\u8acb\u7531\u968a\u9577\u5728\u50ad\u5175\u516c\u6703\u63a5\u53d6\u8a66\u7149\u3002</span>'); return; }
    if (!player.trialQ || typeof player.trialQ !== 'object') player.trialQ = {};
    player.trialQ[key] = 1;
    logSys(`<span class="text-amber-300 font-bold">${c.npc}\uff1a\u8a66\u7149\u958b\u59cb\uff01</span>\u53bb\u6536\u96c6 ${c.reqs.map(p => DB.items[p[0]].n + '×' + p[1]).join('\u3001')}\uff08\u64ca\u6bba\u6307\u5b9a\u602a\u7269\u5fc5\u5b9a\u6389\u843d\uff09\u3002`);
    saveGame(); _trialRerender(rr);
}
function trialQComplete(key, rr) {   
    let c = TRIAL_Q[key];
    if (!c || questCls(player) !== c.cls || trialQState(key) !== 1) return;
    if (typeof currentRoleIsMercenary === 'function' && currentRoleIsMercenary()) { logSys('<span class="text-amber-300">\u6b64\u89d2\u8272\u6b63\u5728\u64d4\u4efb\u50ad\u5175\uff0c\u8acb\u7531\u968a\u9577\u5728\u50ad\u5175\u516c\u6703\u4ea4\u4ed8\u8a66\u7149\u9053\u5177\u4e26\u9818\u53d6\u734e\u52f5\u3002</span>'); return; }
    if (!c.reqs.every(p => questCountId(p[0]) >= p[1])) { logSys('\u8a66\u7149\u9053\u5177\u5c1a\u672a\u5099\u9f4a\u3002' + (typeof lockHintHtml === 'function' ? lockHintHtml(c.reqs.map(p => p[0])) : '')); return; }   
    c.reqs.forEach(p => questConsumeId(p[0], p[1]));
    let _sv = _tradLootCtx; _tradLootCtx = true;   
    try {
        c.rewards.forEach(id => { gainItem(id, 1, false, false); });
    } finally { _tradLootCtx = _sv; }
    player.trialQ[key] = 2;
    logSys(`<span class="c-legend font-bold">${c.npc}\uff1a\u8a66\u7149\u901a\u904e\uff01</span><span class="text-amber-200">\u4f60\u7372\u5f97\u4e86 ${c.rewards.map(id => DB.items[id].n).join('\u3001')}\u3002\uff08\u6b64\u8a66\u7149\u5df2\u5b8c\u6210\uff0c\u7121\u6cd5\u518d\u6b21\u63a5\u53d6\uff09</span>`);
    saveGame(); renderTabs(); _trialRerender(rr);
}

function renderRickyQuest(div) {
    if (questCls(player) !== 'knight') { div.innerHTML = `<div class="p-6 text-red-400">\u745e\u5947\uff1a\u9019\u662f\u5c08\u5c6c\u65bc\u9a0e\u58eb\u7684\u69ae\u8000\u8a66\u7149\uff0c\u8acb\u56de\u5427\u3002</div>`; return; }
    div.innerHTML = `<div class="p-4 text-slate-300 leading-relaxed"><div class="text-amber-300 font-bold mb-3">\ud83d\udee1\ufe0f \u745e\u5947\u7684\u8a66\u7149</div>` + trialQHTML('knight15', 'renderRickyQuest') + `</div>`;
}
function renderJamesQuest(div) {
    if (questCls(player) !== 'mage') { div.innerHTML = `<div class="p-6 text-red-400">\u8a79\u59c6\uff1a\u9019\u662f\u4e0d\u6b7b\u65cf\u7684\u9ed1\u6697\u8a66\u7149\uff0c\u53ea\u6709\u6cd5\u5e2b\u80fd\u5920\u53c3\u8207\u3002</div>`; return; }
    div.innerHTML = `<div class="p-4 text-slate-300 leading-relaxed"><div class="text-amber-300 font-bold mb-3">\ud83d\udd2e \u8a79\u59c6\u7684\u8a66\u7149</div>` + trialQHTML('mage15', 'renderJamesQuest') + `</div>`;
}


const YURIA_REWARDS = [
    { id: 'armguard_con',      nm: '\u9ad4\u529b\u81c2\u7532' },
    { id: 'armguard_guardian', nm: '\u5b88\u8b77\u8005\u81c2\u7532' },
    { id: 'armguard_mage',     nm: '\u6cd5\u5e2b\u81c2\u7532' }
];

const YURIA_HATIN_REWARDS = [
    { id: 'wpn_demon_sword_hidden', nm: '\u96b1\u85cf\u7684\u9b54\u65cf\u4e4b\u528d' },
    { id: 'wpn_demon_bow_hidden',   nm: '\u96b1\u85cf\u7684\u9b54\u65cf\u5f13\u7bad' },
    { id: 'wpn_demon_wand_hidden',  nm: '\u96b1\u85cf\u7684\u9b54\u65cf\u9b54\u6756' },
    { id: 'wpn_demon_claw_hidden',  nm: '\u96b1\u85cf\u7684\u9b54\u65cf\u92fc\u722a' },
    { id: 'wpn_demon_chain_hidden', nm: '\u96b1\u85cf\u7684\u9b54\u65cf\u9396\u93c8\u528d' },
    { id: 'wpn_demon_qigu_hidden',  nm: '\u96b1\u85cf\u7684\u9b54\u65cf\u5947\u53e4\u7378' }
];
function renderYuriaQuest(div) {
    let have = questCountId('item_olin_diary');
    let html = `<div class="p-4 text-slate-300 leading-relaxed">\u5c24\u9e97\u5a6d\uff1a\u5e36\u4f86<b class="text-amber-300">\u6b50\u6797\u7684\u65e5\u8a18\u672c</b>\uff0c\u6211\u4fbf\u70ba\u4f60\u6253\u9020\u4e00\u4ef6\u81c2\u7532\uff08\u88dd\u65bc<b class="text-amber-300">\u526f\u624b</b>\uff0c\u53ef\u8207\u96d9\u624b\u6b66\u5668\u4e26\u7528\uff09\u3002<br>\u6301\u6709\u6b50\u6797\u7684\u65e5\u8a18\u672c\uff1a<b class="${have >= 1 ? 'text-green-400' : 'text-red-400'}">${have}</b><br><span class="text-slate-400 text-sm">\u6bcf\u4ef6\u6d88\u8017 1 \u672c\uff0c\u4e09\u9078\u4e00\u3002</span></div>`;   
    if (have >= 1 || questCountId('item_hatin_diary') >= 1) html += `<div class="px-4 pt-2 pb-0">${trialQtyBar()}</div>`;   
    if (have >= 1) {
        html += `<div class="grid grid-cols-1 gap-3 p-4">`;
        YURIA_REWARDS.forEach(r => { html += sherineExBtns(`${r.nm}\uff08\u9700 \u6b50\u6797\u7684\u65e5\u8a18\u672c ×1\uff09`, `doYuriaExchange('${r.id}')`); });   
        html += `</div>`;
    } else {
        html += `<div class="px-4 pb-4 text-red-400 text-sm">\u4f60\u6c92\u6709\u6b50\u6797\u7684\u65e5\u8a18\u672c\u3002</div>`;
    }
    
    let have2 = questCountId('item_hatin_diary');
    html += `<div class="p-4 pt-2 text-slate-300 leading-relaxed border-t border-slate-700/60">\u5c24\u9e97\u5a6d\uff1a\u4f60\u8eab\u4e0a\u90a3\u672c<b class="text-purple-300">\u9ed1\u6697\u54c8\u6c40\u7684\u65e5\u8a18\u672c</b>\u2026\u2026\u88e1\u982d\u7684\u7981\u5492\uff0c\u6211\u80fd\u64da\u4ee5\u6253\u9020\u4e00\u4ef6<b class="text-purple-300">\u96b1\u85cf\u7684\u9b54\u65cf\u6b66\u5668</b>\u3002<br>\u6301\u6709\u9ed1\u6697\u54c8\u6c40\u7684\u65e5\u8a18\u672c\uff1a<b class="${have2 >= 1 ? 'text-green-400' : 'text-red-400'}">${have2}</b><br><span class="text-slate-400 text-sm">\u6bcf\u4ef6\u6d88\u8017 1 \u672c\uff0c\u516d\u9078\u4e00\u3002</span></div>`;   
    if (have2 >= 1) {
        html += `<div class="grid grid-cols-1 gap-3 p-4 pt-0">`;
        YURIA_HATIN_REWARDS.forEach(r => { html += sherineExBtns(r.nm, `doYuriaHatinExchange('${r.id}')`); });   
        html += `</div>`;
    } else {
        html += `<div class="px-4 pb-4 text-red-400 text-sm">\u4f60\u6c92\u6709\u9ed1\u6697\u54c8\u6c40\u7684\u65e5\u8a18\u672c\uff08\u53ef\u7531 \u60e1\u9748\uff0f\u9b54\u7269\u5c01\u5370\u5ba4 \u7684 \u54c8\u6c40\u4e4b\u5f71 \u53d6\u5f97\uff09\u3002</div>`;
    }
    div.innerHTML = html;
}
function doYuriaExchange(rewardId) {   
    if (!YURIA_REWARDS.some(r => r.id === rewardId)) return;
    let n = trialRun(['item_olin_diary'], rewardId);   
    if (!n) return;
    saveGame();
    logSys(`<span class="text-amber-200">\u5c24\u9e97\u5a6d\uff1a\u62ff\u53bb\u5427\uff0c\u9019\u662f\u4f60\u7684 <b>${trialExName(n, rewardId)}</b>\u3002</span>`);
    renderTabs();
    let _c = document.getElementById('interaction-content'); if (_c) renderYuriaQuest(_c);   
}





const SHIMIZHE_COST = [['item_son_letter', 1], ['item_son_remains', 1], ['item_son_portrait', 1]];
const SHIMIZHE_REWARDS = ['arm_bluepirate_helm', 'arm_bluepirate_boots', 'arm_bluepirate_gloves', 'arm_bluepirate_armor', 'arm_bluepirate_cloak'];
function _shimizheCostHtml() {
    return SHIMIZHE_COST.map(([id, cnt]) => `${DB.items[id].n}×${cnt}\uff08\u6301\u6709 ${questCountId(id)}\uff09`).join('\u3001');
}
function _shimizheEnough() { return SHIMIZHE_COST.every(([id, cnt]) => questCountId(id) >= cnt); }
function renderShimizheExchange(div) {
    let ok = _shimizheEnough();
    let h = `<div class="p-4 text-slate-300 leading-relaxed">\u5e0c\u7c73\u54f2\uff1a\u82e5\u4f60\u5c0b\u56de\u6211\u5152\u5b50\u7684\u907a\u7269\uff0c\u6211\u4fbf\u5c07\u4ed6\u751f\u524d\u7684\u85cd\u6d77\u8cca\u88dd\u5099\u64c7\u4e00\u8d08\u4e88\u4f60\uff0c\u804a\u8868\u8b1d\u610f\u3002<br><span class="text-slate-400 text-sm">\u6bcf\u6b21\u514c\u63db\u6d88\u8017 ${_shimizheCostHtml()}\uff08\u4e94\u9078\u4e00\u30fb\u7121\u6b21\u6578\u9650\u5236\uff09</span>`;
    h += `</div>`;   
    if (ok) {
        h += `<div class="px-4 pt-0 pb-1">${trialQtyBar()}</div>`;   
        h += `<div class="grid grid-cols-1 gap-3 p-4 pt-0">`;
        SHIMIZHE_REWARDS.forEach(id => { h += sherineExBtns(DB.items[id].n, `shimizheEx('${id}')`); });   
        h += `</div>`;
    } else {
        h += `<div class="px-4 pb-4 text-red-400 text-sm">\u5c1a\u672a\u5099\u9f4a\u4e09\u4ef6\u907a\u7269\uff08\u5152\u5b50\u7684\u4fe1\u3001\u5152\u5b50\u7684\u907a\u9ab8\u3001\u5152\u5b50\u7684\u8096\u50cf\u756b\uff09\u3002</div>`;
    }
    div.innerHTML = h;
}
function shimizheEx(rewardId) {   
    if (SHIMIZHE_REWARDS.indexOf(rewardId) === -1) return;
    let n = trialRun(SHIMIZHE_COST, rewardId);   
    if (!n) return;
    logSys(`<span class="text-amber-200">\u5e0c\u7c73\u54f2\uff1a\u8b1d\u8b1d\u4f60\u2026\u2026\u9019\u662f ${trialExName(n, rewardId)}\uff0c\u5c31\u4ea4\u7d66\u4f60\u4e86\u3002</span>`);
    saveGame(); renderTabs();
    let _c = document.getElementById('interaction-content'); if (_c) renderShimizheExchange(_c);
}

function doYuriaHatinExchange(rewardId) {   
    if (!YURIA_HATIN_REWARDS.some(r => r.id === rewardId)) return;
    let n = trialRun(['item_hatin_diary'], rewardId);   
    if (!n) return;
    saveGame();
    logSys(`<span class="text-fuchsia-200">\u5c24\u9e97\u5a6d\uff1a\u6210\u4e86\u2026\u2026\u9019\u662f\u4f60\u7684 <b>${trialExName(n, rewardId)}</b>\uff0c\u5c0f\u5fc3\u5225\u8b93\u5b83\u53cd\u566c\u4e86\u4f60\u3002</span>`);
    renderTabs();
    let _c = document.getElementById('interaction-content'); if (_c) renderYuriaQuest(_c);   
}


const RED_QUEST_REQS = [
    ['new_item_150', 100],
    ['quest_ring_darkdweller', 1],
    ['quest_ring_beasttamer', 1],
    ['quest_ring_elfcaller', 1],
    ['quest_ring_summoner', 1],
    ['quest_ring_darkmage', 1]
];
function renderRedQuest(div) {
    let hasAll = RED_QUEST_REQS.every(([id, n]) => questCountId(id) >= n);
    let listHtml = RED_QUEST_REQS.map(([id, n]) => {
        let have = questCountId(id);
        let ok = have >= n;
        return `<div class="flex justify-between gap-3"><span class="text-slate-300">${DB.items[id].n}</span><span class="${ok ? 'text-green-400' : 'text-red-400'} font-bold">${have}/${n}</span></div>`;
    }).join('');
    let html = `<div class="p-4 text-slate-300 leading-relaxed">
        \u96f7\u5fb7\uff1a\u70ba\u4e86\u5411<b class="text-red-300">\u857e\u96c5</b>\u5fa9\u4ec7\uff0c\u6211\u9700\u8981\u5979\u90a3\u4e9b\u90e8\u4e0b\u7684\u8b49\u660e\u7269\u3002\u5e36\u9f4a\u4e0b\u5217\u6750\u6599\uff0c\u6211\u4fbf\u5c07<b class="text-amber-300">\u53ec\u559a\u63a7\u5236\u6212\u6307</b>\u4ea4\u7d66\u4f60\u3002<br><br>
        <div class="bg-slate-900/60 border border-slate-700 rounded p-3 text-sm space-y-1">${listHtml}</div>
    </div>`;
    if (hasAll) {
        html += `<div class="p-4">${trialQtyBar()}<button class="btn w-full bg-blue-800 hover:bg-blue-700 border-blue-500 py-3 text-lg font-bold" onclick="doRedExchange()">\u514c\u63db\uff1a\u53ec\u559a\u63a7\u5236\u6212\u6307</button></div>`;
    } else {
        html += `<div class="px-4 pb-4 text-red-400 text-sm">\u6750\u6599\u4e0d\u8db3\u3002</div>`;
    }
    div.innerHTML = html;
}
function doRedExchange() {
    let n = trialRun(RED_QUEST_REQS, 'acc_summon_ctrl');   
    if (!n) return;
    saveGame();
    logSys(`\u96f7\u5fb7\uff1a\u9019\u662f\u4f60\u61c9\u5f97\u7684\u2014\u2014${trialExName(n, 'acc_summon_ctrl')}\u3002\u9858\u5b83\u52a9\u4f60\u5411\u857e\u96c5\u8a0e\u56de\u516c\u9053\u3002`);
    renderTabs();
    let _c = document.getElementById('interaction-content'); if (_c) renderRedQuest(_c);   
}


const DARK_TRIAL_NPC = { npc_runde: { npc: '\u502b\u5f97', key: 'dark15' }, npc_kang: { npc: '\u5eb7', key: 'dark30' }, npc_brudica: { npc: '\u5e03\u9b6f\u8fea\u5361', key: 'dark45' } };
let _darkTrialNpc = 'npc_runde';   
function renderDarkTrialR(div) { renderDarkTrial(div, _darkTrialNpc); }
function renderDarkTrial(div, npcId) {
    let cfg = DARK_TRIAL_NPC[npcId];
    if (!cfg) return;
    _darkTrialNpc = npcId;
    if (questCls(player) !== 'dark') {
        div.innerHTML = `<div class="p-6 text-red-400">${cfg.npc}\uff1a\u9019\u662f\u9ed1\u6697\u5996\u7cbe\u7684\u8a66\u7149\uff0c\u5916\u4eba\u4e0d\u5f97\u53c3\u8207\u3002</div>`;
        return;
    }
    let html = `<div class="p-4 text-slate-300 leading-relaxed"><div class="text-amber-300 font-bold mb-3">\ud83d\udde1\ufe0f ${cfg.npc}\u7684\u8a66\u7149</div>` + trialQHTML(cfg.key, 'renderDarkTrialR');
    if (npcId === 'npc_brudica') html += `<div class="mt-3">` + build50TrialHTML('\u5e03\u9b6f\u8fea\u5361') + `</div>`;   
    div.innerHTML = html + `</div>`;
}

const TRIAL_50_CFG = {
    knight: { npc: '\u8fea\u5609\u52d2\u5ef7',
        stages: [ {id:'item_dantes_letter', nm:'\u4e39\u7279\u65af\u7684\u53ec\u66f8', cnt:1, hint:'\u64ca\u6bba\u9ed1\u6697\u5996\u7cbe\u5c07\u8ecd'},
                  {id:'item_elf_whisper', nm:'\u7cbe\u9748\u7684\u79c1\u8a9e', cnt:10, hint:'\u64ca\u6bba\u7cbe\u9748\u5893\u7a74\u7684\u602a\u7269'} ],
        exMat:'mat_flame_sword', exMatNm:'\u708e\u9b54\u4e4b\u528d', rewards:[{id:'wpn_blackflame_sword',nm:'\u9ed1\u71c4\u4e4b\u528d'},{id:'bot_courage',nm:'\u52c7\u6c23\u9577\u9774'}] },
    elf: { npc: '\u8fea\u5609\u52d2\u5ef7',
        stages: [ {id:'item_ancient_book', nm:'\u53e4\u4ee3\u9ed1\u5996\u4e4b\u79d8\u7b08', cnt:1, hint:'\u64ca\u6bba\u5de8\u5927\u5175\u87fb'},
                  {id:'item_sealed_intel', nm:'\u5bc6\u5c01\u7684\u60c5\u5831\u66f8', cnt:1, hint:'\u65bc\u5927\u6d1e\u7a74\u96b1\u9041\u8005\u6751\u838a\u5730\u5340\u64ca\u6bba\u9b54\u65cf\u6697\u6bba\u5718'} ],
        exMat:'mat_flame_claw', exMatNm:'\u708e\u9b54\u4e4b\u722a', rewards:[{id:'wpn_redflame_bow',nm:'\u8d64\u7130\u4e4b\u5f13'},{id:'wpn_redflame_sword',nm:'\u8d64\u7130\u4e4b\u528d'},{id:'bot_sephia',nm:'\u8cfd\u83f2\u4e9e\u9577\u9774'}] },
    mage: { npc: '\u8fea\u5609\u52d2\u5ef7',
        stages: [ {id:'item_spy_report', nm:'\u9593\u8adc\u5831\u544a\u66f8', cnt:1, hint:'\u65bc\u5927\u6d1e\u7a74\u96b1\u9041\u8005\u6751\u838a\u5730\u5340\u64ca\u6bba\u9b54\u65cf\u6697\u6bba\u5718'} ],
        exMat:'mat_flame_eye', exMatNm:'\u708e\u9b54\u4e4b\u773c', rewards:[{id:'wpn_mana_orb',nm:'\u746a\u90a3\u6c34\u6676\u7403'},{id:'bot_mana',nm:'\u746a\u90a3\u9577\u9774'}] },
    royal: { npc: '\u8fea\u5609\u52d2\u5ef7',
        stages: [ {id:'item_royal_order', nm:'\u8abf\u8077\u547d\u4ee4\u66f8', cnt:1, hint:'\u64ca\u6bba\u5c0f\u60e1\u9b54'} ],
        exMat:'mat_flame_heart', exMatNm:'\u708e\u9b54\u4e4b\u5fc3', rewards:[{id:'wpn_golden_scepter',nm:'\u9ec3\u91d1\u6b0a\u6756'},{id:'bot_divine_will',nm:'\u795e\u610f\u9577\u9774'}] },
    dark: { npc: '\u5e03\u9b6f\u8fea\u5361',
        stages: [ {id:'item_chaos_key', nm:'\u6df7\u6c8c\u9470\u5319', cnt:1, hint:'\u64ca\u6bba\u9ed1\u6697\u68f2\u6797\u8005'} ],
        exMat:'item_fallen_key', exMatNm:'\u58ae\u843d\u9470\u5319', rewards:[{id:'wpn_death_finger',nm:'\u6b7b\u4ea1\u4e4b\u6307'}] },
    
    illusion: { npc: '\u5e0c\u84ee\u6069',
        stages: [ {id:'mat_rift_shard', nm:'\u6642\u7a7a\u88c2\u75d5\u788e\u7247', cnt:100, hint:'\u5e95\u6bd4\u65af\u5730\u5340\u602a\u7269\u6389\u843d'} ],
        exMat:'item_wyvern_blood', exMatNm:'\u7ffc\u9f8d\u4e4b\u8840', exMatCnt:5, rewards:[{id:'wpn_qigu_sapphire',nm:'\u85cd\u5bf6\u77f3\u5947\u53e4\u7378'}] },
    warrior: { npc: '\u591a\u6587',
        stages: [ {id:'new_item_219', nm:'\u795e\u79d8\u9b54\u6756', cnt:5, hint:'\u63a5\u53d6\u5f8c\u64ca\u6bba\u6307\u5b9a\u602a\u7269\u5fc5\u5b9a\u6389\u843d'} ],
        exMat:'new_item_234', exMatNm:'\u795e\u79d8\u614e\u91cd\u85e5\u6c34', rewards:[{id:'wpn_master_axe',nm:'\u5927\u5320\u7684\u65a7\u982d'}] },
    dragon: { npc: '\u666e\u6d1b\u51f1\u723e',
        stages: [ {id:'mat_rift_shard', nm:'\u6642\u7a7a\u88c2\u75d5\u788e\u7247', cnt:100, hint:'\u5e95\u6bd4\u65af\u5730\u5340\u602a\u7269\u6389\u843d'} ],
        exMat:'item_soulfire_ash', exMatNm:'\u9748\u9b42\u4e4b\u706b\u7070\u71fc', rewards:[{id:'wpn_chain_annihilator',nm:'\u6d88\u6ec5\u8005\u9396\u93c8\u528d'}] }
};
function build50TrialHTML(npcName) {
    let cfg = TRIAL_50_CFG[questCls(player)];
    if (!cfg || cfg.npc !== npcName) return `<div class="p-4 text-slate-400">${npcName}\uff1a\u9019\u5834\u8a66\u7149\u8207\u4f60\u7684\u8077\u696d\u7121\u95dc\u3002</div>`;
    if ((player.lv||1) < 50) return `<div class="p-4 text-red-400">${npcName}\uff1a\u7b49\u7d1a\u9054\u5230 50 \u624d\u80fd\u53c3\u52a0\u6b64\u8a66\u7149\u3002</div>`;
    let st = player.trialStage || 0, nStages = cfg.stages.length;
    let h = `<div class="p-4 text-slate-300 leading-relaxed"><div class="text-amber-300 font-bold mb-2">\u2694\ufe0f ${npcName}\u7684 50 \u7d1a\u8a66\u7149</div>`;
    if (st === 0) {
        h += `${npcName}\uff1a\u4f60\u5df2\u662f 50 \u7d1a\u7684\u5f37\u8005\uff0c\u9858\u610f\u63a5\u53d7\u6211\u7684\u8a66\u7149\u55ce\uff1f</div><div class="p-4"><button class="btn bg-amber-800 py-2 px-4 font-bold" onclick="trial50Accept()">\u63a5\u53d6\u8a66\u7149\u4efb\u52d9</button></div>`;
        return h;
    }
    if (st >= 1 && st <= nStages) {
        let stage = cfg.stages[st-1], have = questCountId(stage.id), enough = have >= stage.cnt, _lk50 = lockedCountId(stage.id);
        h += `\u76ee\u524d\u4efb\u52d9\uff1a\u4ea4\u4ed8 <b class="text-amber-300">${stage.nm}</b> × ${stage.cnt}\uff08\u6301\u6709 ${have}/${stage.cnt}${(!enough && _lk50 > 0) ? `<span class="text-slate-500">·\u53e6 ${_lk50} \u500b\u5df2\u4e0a\u9396\u4e0d\u8a08</span>` : ''}\uff09<br><span class="text-slate-400 text-sm">\u53d6\u5f97\u65b9\u5f0f\uff1a${stage.hint}</span></div>`;   
        h += enough ? `<div class="p-4"><button class="btn bg-emerald-800 py-2 px-4 font-bold" onclick="trial50TurnIn()">\u4ea4\u4ed8 ${stage.nm}</button></div>` : `<div class="p-4 text-red-400">\u5c1a\u672a\u5099\u9f4a\u3002${_lk50 > 0 ? '<span class="text-slate-400 text-xs">\uff08\u6709\u9053\u5177\u5df2\u4e0a\u9396·\u89e3\u9396\u5f8c\u624d\u6703\u5217\u5165\u8a08\u6578\uff09</span>' : ''}</div>`;
        return h;
    }
    
    if (st >= nStages + 2) return h + `<span class="text-emerald-400">\u2705 50 \u7d1a\u8a66\u7149\u5df2\u5168\u6578\u5b8c\u6210\uff08\u6bcf\u500b\u89d2\u8272\u50c5\u80fd\u5b8c\u6210\u4e00\u6b21\uff09\u3002\u9b54\u65cf\u795e\u6bbf\u6c38\u4e45\u5c0d\u4f60\u958b\u653e\u3002</span></div>`;
    let need = cfg.exMatCnt || 1, have = questCountId(cfg.exMat);
    h += `\u9b54\u65cf\u795e\u6bbf\u5df2\u5c0d\u4f60\u958b\u653e\u3002<br>\u6700\u7d42\u8a66\u7149\uff1a\u4ea4\u4ed8 <b class="text-red-300">${cfg.exMatNm}</b> × ${need}\uff08\u6301\u6709 ${Math.min(have, need)}/${need}·\u63a5\u53d6\u968e\u6bb5\u4e2d\u64ca\u6bba\u6307\u5b9a\u602a\u7269\u5fc5\u5b9a\u6389\u843d·\u9054\u9700\u6c42\u5373\u505c\uff09<br>\u4e00\u6b21\u6027\u63db\u53d6\u5168\u90e8\u734e\u52f5\uff1a${cfg.rewards.map(r => `<b class="text-sky-300">${r.nm}</b>`).join('\uff0b')}`;
    h += `</div>`;
    if (have < need) { let _lkEx = lockedCountId(cfg.exMat); return h + `<div class="px-4 pb-4 text-red-400 text-sm">\u9700\u8981 ${need} \u500b ${cfg.exMatNm} \u624d\u80fd\u5b8c\u6210\u8a66\u7149\u3002${_lkEx > 0 ? `<span class="text-slate-400">\uff08\u53e6\u6709 ${_lkEx} \u500b\u5df2\u4e0a\u9396\u4e0d\u8a08\uff09</span>` : ''}</div>`; }   
    h += `<div class="p-4"><div class="flex flex-wrap gap-2">`;
    h += `<button class="btn bg-emerald-800 hover:bg-emerald-700 py-3 px-4 font-bold" onclick="trial50Complete()">\u5b8c\u6210\u8a66\u7149\uff08\u7372\u5f97\u5168\u90e8\u734e\u52f5\uff09</button>`;
    
    return h + `</div></div>`;
}
function renderDigallatin(div) {
    let cfg = TRIAL_50_CFG[questCls(player)];
    if (!cfg || cfg.npc !== '\u8fea\u5609\u52d2\u5ef7') { div.innerHTML = `<div class="p-6 text-red-400">\u8fea\u5609\u52d2\u5ef7\uff1a\u9019\u5834\u8a66\u7149\u53ea\u5c6c\u65bc\u9a0e\u58eb\u3001\u5996\u7cbe\u3001\u6cd5\u5e2b\u8207\u738b\u65cf\u3002</div>`; return; }
    div.innerHTML = build50TrialHTML('\u8fea\u5609\u52d2\u5ef7');
}
function trial50Accept() {
    let cfg = TRIAL_50_CFG[questCls(player)];
    if (!cfg) return;
    if (typeof currentRoleIsMercenary === 'function' && currentRoleIsMercenary()) { logSys('<span class="text-amber-300">\u6b64\u89d2\u8272\u6b63\u5728\u64d4\u4efb\u50ad\u5175\uff0c\u8acb\u7531\u968a\u9577\u5728\u50ad\u5175\u516c\u6703\u63a5\u53d6\u8a66\u7149\u3002</span>'); return; }
    if ((player.lv||1) < 50) { logSys('\u7b49\u7d1a\u4e0d\u8db3 50\uff0c\u7121\u6cd5\u63a5\u53d6\u8a66\u7149\u3002'); return; }
    if ((player.trialStage||0) !== 0) return;
    player.trialStage = 1; saveGame();
    logSys(`<span class="text-amber-300 font-bold">${cfg.npc}\uff1a\u8a66\u7149\u958b\u59cb\uff01\u53bb\u53d6\u5f97 ${cfg.stages[0].nm} \u5427\u3002</span>`);
    closeNpcInteraction();
}


function purgeCompletedElfWhisper() {
    if (!player || questCls(player) !== 'knight' || (player.trialStage || 0) <= 2) return 0;
    let n = (player.inv || []).reduce((s, i) => s + (i.id === 'item_elf_whisper' ? (i.cnt || 0) : 0), 0);
    if (n > 0) player.inv = player.inv.filter(i => i.id !== 'item_elf_whisper');
    return n;
}
function trial50TurnIn() {
    let cfg = TRIAL_50_CFG[questCls(player)];
    if (!cfg) return;
    if (typeof currentRoleIsMercenary === 'function' && currentRoleIsMercenary()) { logSys('<span class="text-amber-300">\u6b64\u89d2\u8272\u6b63\u5728\u64d4\u4efb\u50ad\u5175\uff0c\u8acb\u7531\u968a\u9577\u5728\u50ad\u5175\u516c\u6703\u4ea4\u4ed8\u8a66\u7149\u9053\u5177\u3002</span>'); return; }
    let st = player.trialStage || 0, nStages = cfg.stages.length;
    if (st < 1 || st > nStages) return;
    let stage = cfg.stages[st-1];
    if (questCountId(stage.id) < stage.cnt) { logSys('\u6578\u91cf\u4e0d\u8db3\uff0c\u7121\u6cd5\u4ea4\u4ed8\u3002' + (typeof lockHintHtml === 'function' ? lockHintHtml(stage.id) : '')); return; }   
    questConsumeId(stage.id, stage.cnt);
    if (st < nStages) { player.trialStage = st + 1; logSys(`<span class="text-emerald-300 font-bold">${cfg.npc}\uff1a\u5f88\u597d\u3002\u63a5\u8457\u53bb\u53d6\u5f97 ${cfg.stages[st].nm}\u3002</span>`); }
    else { player.trialStage = nStages + 1; player.demonTempleOpen = true; logSys(`<span class="c-legend font-bold">${cfg.npc}\uff1a\u4f60\u901a\u904e\u4e86\u8a66\u7149\uff01\u9b54\u65cf\u795e\u6bbf\u7684\u5927\u9580\u5df2\u5c0d\u4f60\u958b\u555f\u3002</span>`); }
    purgeCompletedElfWhisper();   
    saveGame(); closeNpcInteraction();
}
function trial50Complete() {   
    let cfg = TRIAL_50_CFG[questCls(player)];
    if (!cfg) return;
    if (typeof currentRoleIsMercenary === 'function' && currentRoleIsMercenary()) { logSys('<span class="text-amber-300">\u6b64\u89d2\u8272\u6b63\u5728\u64d4\u4efb\u50ad\u5175\uff0c\u8acb\u7531\u968a\u9577\u5728\u50ad\u5175\u516c\u6703\u5b8c\u6210\u8a66\u7149\u4e26\u9818\u53d6\u734e\u52f5\u3002</span>'); return; }
    let nStages = cfg.stages.length, st = player.trialStage || 0;
    if (st !== nStages + 1) return;   
    let need = cfg.exMatCnt || 1;
    if (questCountId(cfg.exMat) < need) { logSys(`${cfg.exMatNm} \u4e0d\u8db3 ${need}\u3002` + (typeof lockHintHtml === 'function' ? lockHintHtml(cfg.exMat) : '')); return; }   
    questConsumeId(cfg.exMat, need);
    let _sv = _tradLootCtx; _tradLootCtx = true;   
    try {
        cfg.rewards.forEach(r => { gainItem(r.id, 1, false, false); });
    } finally { _tradLootCtx = _sv; }
    player.trialStage = nStages + 2;   
    saveGame();
    logSys(`<span class="c-legend font-bold">${cfg.npc}\uff1a\u4f60\u5b8c\u6210\u4e86 50 \u7d1a\u8a66\u7149\u7684\u5168\u90e8\u8003\u9a57\uff01</span><span class="text-amber-200">\u7372\u5f97 ${cfg.rewards.map(r => r.nm).join('\u3001')}\u3002\uff08\u6b64\u8a66\u7149\u5df2\u5b8c\u6210\uff0c\u7121\u6cd5\u518d\u6b21\u514c\u63db\uff09</span>`);
    closeNpcInteraction(); renderTabs();
}


function renderShenien(div) {
    if (questCls(player) !== 'illusion') { div.innerHTML = `<div class="p-6 text-red-400">\u5e0c\u84ee\u6069\uff1a\u9019\u5834\u8a66\u7149\u53ea\u5c6c\u65bc\u5e7b\u8853\u58eb\u3002</div>`; return; }
    let h = `<div class="p-4 text-slate-300 leading-relaxed"><div class="text-amber-300 font-bold mb-3">\ud83d\udd2e \u5e0c\u84ee\u6069\u7684\u8a66\u7149</div>`;
    h += trialQHTML('illusion15', 'renderShenien') + trialQHTML('illusion30', 'renderShenien') + trialQHTML('illusion45', 'renderShenien');
    h += `<div class="mt-3">` + build50TrialHTML('\u5e0c\u84ee\u6069') + `</div></div>`;
    div.innerHTML = h;
}

function renderDuwen(div) {
    if (questCls(player) !== 'warrior') { div.innerHTML = `<div class="p-6 text-red-400">\u591a\u6587\uff1a\u9019\u5834\u8a66\u7149\u53ea\u5c6c\u65bc\u6230\u58eb\u3002</div>`; return; }
    let h = `<div class="p-4 text-slate-300 leading-relaxed"><div class="text-amber-300 font-bold mb-3">\u2694\ufe0f \u591a\u6587\u7684\u8a66\u7149</div>`;
    h += trialQHTML('warrior15', 'renderDuwen') + trialQHTML('warrior30', 'renderDuwen') + trialQHTML('warrior45', 'renderDuwen');
    h += `<div class="mt-3">` + build50TrialHTML('\u591a\u6587') + `</div></div>`;
    div.innerHTML = h;
}

function renderProcel(div) {
    if (questCls(player) !== 'dragon') { div.innerHTML = `<div class="p-6 text-red-400">\u666e\u6d1b\u51f1\u723e\uff1a\u9019\u5834\u8a66\u7149\u53ea\u5c6c\u65bc\u9f8d\u9a0e\u58eb\u3002</div>`; return; }
    let h = `<div class="p-4 text-slate-300 leading-relaxed"><div class="text-amber-300 font-bold mb-3">\ud83d\udc09 \u666e\u6d1b\u51f1\u723e\u7684\u8a66\u7149</div>`;
    h += trialQHTML('dragon15', 'renderProcel') + trialQHTML('dragon30', 'renderProcel') + trialQHTML('dragon45', 'renderProcel');
    h += `<div class="mt-3">` + build50TrialHTML('\u666e\u6d1b\u51f1\u723e') + `</div></div>`;
    div.innerHTML = h;
}

function renderOsQuest(div) {
    if (questCls(player) !== 'elf') { div.innerHTML = `<div class="p-6 text-red-400">\u6b50\u65af\uff1a\u6211\u6709\u9ede\u4e8b\u60f3\u627e\u5996\u7cbe\u5e6b\u5fd9\uff0c\u4e0d\u76f8\u95dc\u8005\u8acb\u96e2\u958b\u3002</div>`; return; }
    div.innerHTML = `<div class="p-4 text-slate-300 leading-relaxed"><div class="text-amber-300 font-bold mb-3">\ud83c\udff9 \u6b50\u65af\u7684\u8a66\u7149</div>` + trialQHTML('elf15', 'renderOsQuest') + `</div>`;
}

function renderTarasQuest(div) {
    if (questCls(player) !== 'mage') { div.innerHTML = `<div class="p-6 text-red-400">\u5854\u62c9\u65af\uff1a\u4ea1\u8005\u7684\u5b78\u8b58\u53ea\u5411\u6cd5\u5e2b\u655e\u958b\u3002</div>`; return; }
    div.innerHTML = `<div class="p-4 text-slate-300 leading-relaxed"><div class="text-amber-300 font-bold mb-3">\ud83d\udd2e \u5854\u62c9\u65af\u7684\u8a66\u7149</div>`
        + trialQHTML('mage30', 'renderTarasQuest') + trialQHTML('mage45', 'renderTarasQuest') + `</div>`;
}

function renderGunterQuest(div) {
    if (questCls(player) === 'knight') {
        div.innerHTML = `<div class="p-4 text-slate-300 leading-relaxed"><div class="text-amber-300 font-bold mb-3">\ud83d\udee1\ufe0f \u7518\u7279\u7684\u8a66\u7149</div>` + trialQHTML('knight30', 'renderGunterQuest') + `</div>`;
    } else if (questCls(player) === 'royal') {
        div.innerHTML = `<div class="p-4 text-slate-300 leading-relaxed"><div class="text-amber-300 font-bold mb-3">\ud83d\udc51 \u7518\u7279\u7684\u8a66\u7149</div>`
            + trialQHTML('royal15', 'renderGunterQuest') + trialQHTML('royal30', 'renderGunterQuest') + `</div>`;
    } else {
        div.innerHTML = `<div class="p-6 text-red-400">\u7518\u7279\uff1a\u9019\u662f\u9a0e\u58eb\u8207\u738b\u65cf\u7684\u8a66\u7149\uff0c\u8acb\u56de\u5427\u3002</div>`;
    }
}

function renderMotherQuest(div) {
    if (questCls(player) !== 'elf') { div.innerHTML = `<div class="p-6 text-red-400">\u8ff7\u5e7b\u68ee\u6797\u4e4b\u6bcd\uff1a\u53ea\u6709\u5996\u7cbe\u807d\u5f97\u898b\u68ee\u6797\u7684\u4f4e\u8a9e\u3002</div>`; return; }
    div.innerHTML = `<div class="p-4 text-slate-300 leading-relaxed"><div class="text-amber-300 font-bold mb-3">\ud83c\udff9 \u8ff7\u5e7b\u68ee\u6797\u4e4b\u6bcd\u7684\u8a66\u7149</div>` + trialQHTML('elf30', 'renderMotherQuest') + `</div>`;
}

function renderMashaQuest(div) {
    let key = questCls(player) === 'knight' ? 'knight45' : questCls(player) === 'elf' ? 'elf45' : questCls(player) === 'royal' ? 'royal45' : null;
    if (!key) { div.innerHTML = `<div class="p-6 text-red-400">\u99ac\u6c99\uff1a\u9019\u662f\u9a0e\u58eb\u3001\u5996\u7cbe\u8207\u738b\u65cf\u7684\u8a66\u7149\u3002</div>`; return; }
    div.innerHTML = `<div class="p-4 text-slate-300 leading-relaxed"><div class="text-amber-300 font-bold mb-3">\u2694\ufe0f \u99ac\u6c99\u7684\u8a66\u7149</div>` + trialQHTML(key, 'renderMashaQuest') + `</div>`;
}
