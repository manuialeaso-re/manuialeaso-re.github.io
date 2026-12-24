






const SFX_DEFS = {
    attack:  { file: 'attack',  vol: 0.45, throttle: 70, preload: false },   
    crit:    { file: 'crit',    vol: 0.70, throttle: 40 },   
    
    
    
    kill:    { file: '57',      vol: 0.60, throttle: 50 },   
    magic:   { file: 'magic',   vol: 0.55, throttle: 90 },   
    hurt:    { file: 'hurt',    vol: 0.50, throttle: 120, preload: false },  
    levelup: { file: 'levelup', vol: 0.85, throttle: 0 },    
};

const CREATION_FRAME_SFX = {
    f_dark: { frame: 25, sound: 1603 }, m_dark: { frame: 90, sound: 1604 },
    f_elf: { frame: 166, sound: 1595 }, m_elf: { frame: 245, sound: 1596 },
    f_knight: { frame: 315, sound: 1601 }, m_knight: { frame: 378, sound: 1602 },
    f_mage: { frame: 452, sound: 1599 }, m_mage: { frame: 531, sound: 1600 },
    princess: { frame: 629, sound: 1597 }, prince: { frame: 714, sound: 1598 },
    m_Dknight: { frame: 841, sound: 4764 }, f_Dknight: { frame: 908, sound: 4765 },
    m_illusionist: { frame: 968, sound: 4766 }, f_illusionist: { frame: 1039, sound: 4767 },
    m_warrior: { frame: 1992, sound: 6779 }, f_warrior: { frame: 1908, sound: 6787 }
};
Object.keys(CREATION_FRAME_SFX).forEach(function (key) {
    SFX_DEFS['creation_' + key] = { file: '' + CREATION_FRAME_SFX[key].sound, vol: 0.65, throttle: 0 };
});
var _sfxCfg = { on: true, vol: 50 };          
var _sfxPool = {}, _sfxIdx = {}, _sfxLast = {}, _sfxInited = false;
var SFX_POOL_N = 4;
var _creationSfxActiveKey = null;

function _sfxLoadCfg() {
    try {
        var s = (typeof _lsGet === 'function') ? _lsGet('fb5_sfx') : null;
        if (s) { var o = JSON.parse(s); if (o && typeof o === 'object') { _sfxCfg.on = (o.on !== false); _sfxCfg.vol = (typeof o.vol === 'number') ? o.vol : 50; } }
    } catch (e) {}
}
function _sfxSaveCfg() { try { if (typeof _lsSet === 'function') _lsSet('fb5_sfx', JSON.stringify(_sfxCfg)); } catch (e) {} }


function _sfxTryLoad(key, def) {
    var exts = ['ogg', 'mp3', 'wav'], i = 0;
    function tryNext() {
        if (i >= exts.length) { _sfxPool[key] = null; return; }
        var url = 'assets/sfx/' + def.file + '.' + exts[i++];
        var probe = new Audio();
        probe.preload = 'auto';
        probe.addEventListener('canplaythrough', function () {
            if (_sfxPool[key]) return;
            var arr = [probe];
            for (var j = 1; j < (def.pool || SFX_POOL_N); j++) { var a = new Audio(url); a.preload = 'auto'; arr.push(a); }
            _sfxPool[key] = arr; _sfxIdx[key] = 0;
        }, { once: true });
        probe.addEventListener('error', function () { tryNext(); }, { once: true });   
        probe.src = url;
        try { probe.load(); } catch (e) {}
    }
    tryNext();
}

function _sfxInit() {
    if (_sfxInited) return; _sfxInited = true;
    _sfxLoadCfg();
    Object.keys(SFX_DEFS).forEach(function (k) { var def = SFX_DEFS[k]; if (def.preload !== false) _sfxTryLoad(k, def); });
    _sfxSyncUI();
}

function _sfxSyncUI() {
    var c = document.getElementById('set-sfx-on'); if (c) c.checked = !!_sfxCfg.on;
    var v = document.getElementById('set-sfx-vol'); if (v) v.value = _sfxCfg.vol;
}

function setSfxOn(on) { _sfxCfg.on = !!on; _sfxSaveCfg(); if (on) playSfx('attack'); else stopCreationFrameSfx(); }   
function setSfxVol(v) { _sfxCfg.vol = Math.max(0, Math.min(100, parseInt(v, 10) || 0)); _sfxSaveCfg(); }




var _SFX_GROUP = { knight: 'knight', warrior: 'knight', dragon: 'knight', mage: 'mage', illusion: 'mage', elf: 'elf', dark: 'elf', royal: 'royal' };
var _sfxVariantTried = {};
function _sfxClassGroup() { return (typeof player !== 'undefined' && player && player.cls) ? (_SFX_GROUP[player.cls] || null) : null; }
function _sfxGender() { var a = (typeof player !== 'undefined' && player && player.avatar) ? player.avatar : ''; return /\u5973|\u516c\u4e3b/.test(a) ? 'f' : 'm'; }
function _sfxWeaponCat() {
    if (typeof player === 'undefined' || !player || !player.eq || !player.eq.wpn) return 'unarmed';   
    var id = player.eq.wpn.id, d = (typeof DB !== 'undefined' && DB.items) ? DB.items[id] : null;
    if (!d) return 'unarmed';
    var ck = (typeof equipCatKey === 'function') ? equipCatKey(id, d) : null;
    return ck || 'wpn_other';
}
function _sfxVariantKey(base) {
    var key;
    if (base === 'attack') { var wc = _sfxWeaponCat(); if (!wc) return null; key = 'attack_' + wc; }    
    else { var g = _sfxClassGroup(); if (!g) return null; key = base + '_' + g + '_' + _sfxGender(); }   
    if (!_sfxVariantTried[key]) { _sfxVariantTried[key] = true; _sfxTryLoad(key, { file: key }); }       
    return key;
}



const WPN_ATTACK_SFX = {
    sword1: 248, sword2: 1540, katana: 248, dagger: 1513,   
    blunt1: 249, blunt2: 249, spear: 255, claw: 1517,        
    dual: 1515, chainsword: 6761, bow: 13, xbow: 461,        
    wand: 255, qigu: 249, unarmed: 246, wpn_other: 248,      
};

function playSfx(key) {
    if (typeof catchupActive === 'function' && catchupActive()) return;
    if (!_sfxCfg.on) return;
    var def = SFX_DEFS[key]; if (!def) return;
    var poolKey = key;
    if (key === 'hurt') {   
        var _mk = (typeof _morphHurtOverride === 'function') ? _morphHurtOverride() : null;
        if (_mk && _sfxPool[_mk] && _sfxPool[_mk].length) poolKey = _mk;
        else { var vkh = _sfxVariantKey(key); if (vkh && _sfxPool[vkh] && _sfxPool[vkh].length) poolKey = vkh; }
    } else if (key === 'attack') {   
        var _ma = (typeof _morphAtkOverride === 'function') ? _morphAtkOverride() : null;
        if (_ma && _sfxPool[_ma] && _sfxPool[_ma].length) poolKey = _ma;   
        else {
            var _wc = _sfxWeaponCat();
            var _wn = _wc ? WPN_ATTACK_SFX[_wc] : undefined;
            if (_wn !== undefined) {
                var _wk = 'wpnatk_' + _wn;
                if (_sfxPool[_wk] === undefined) _sfxDynLoad(_wk, '' + _wn);   
                if (_sfxPool[_wk] && _sfxPool[_wk].length) poolKey = _wk;
                else { var _vk = _sfxVariantKey(key); if (_vk && _sfxPool[_vk] && _sfxPool[_vk].length) poolKey = _vk; }   
            } else {
                var vk = _sfxVariantKey(key);
                if (vk && _sfxPool[vk] && _sfxPool[vk].length) poolKey = vk;
            }
        }
    }
    var arr = _sfxPool[poolKey]; if (!arr || !arr.length) return;   
    var now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    if (def.throttle && _sfxLast[key] && (now - _sfxLast[key]) < def.throttle) return;   
    _sfxLast[key] = now;
    try {
        var idx = _sfxIdx[poolKey] || 0;
        var a = arr[idx % arr.length]; _sfxIdx[poolKey] = idx + 1;   
        a.volume = Math.max(0, Math.min(1, (def.vol || 0.5) * (_sfxCfg.vol / 100)));   
        try { a.currentTime = 0; } catch (e) {}
        var p = a.play();
        if (p && p.catch) p.catch(function () {});   
    } catch (e) {}
}

function stopCreationFrameSfx() {
    if (!_creationSfxActiveKey) return;
    var arr = _sfxPool[_creationSfxActiveKey];
    if (arr && arr.length) arr.forEach(function (a) {
        try { a.pause(); a.currentTime = 0; } catch (e) {}
    });
    _creationSfxActiveKey = null;
}
function playCreationFrameSfx(animKey, frame) {
    var cfg = CREATION_FRAME_SFX[animKey];
    if (!_sfxCfg.on || !cfg || cfg.frame !== frame) return;
    stopCreationFrameSfx();
    _creationSfxActiveKey = 'creation_' + animKey;
    playSfx(_creationSfxActiveKey);
}







const MOB_HURT_SFX = {
  "\u5996\u9b54": 49, "\u54e5\u5e03\u6797": 214, "\u4f9d\u8a69\u8482": 24, "\u963f\u9813": 23, "\u6731\u5229\u5b89": 704, "\u6b50\u8587": 25, "\u55ac": 144, "\u8cfd\u5c3c\u65af": 405, "\u80af\u7279\u5b88\u8b77\u5854": 63, "\u80af\u7279\u57ce\u9580": 63,
  "\u6d77\u97f3\u5b88\u8b77\u5854": 63, "\u6d77\u97f3\u57ce\u9580": 63, "\u98a8\u6728\u5b88\u8b77\u5854": 63, "\u98a8\u6728\u57ce\u9580": 63, "\u5df4\u5217\u65af": 427, "\u7279\u7f85\u65af\u738b\u5b50": 22, "\u4f9d\u8a69\u8482\u516c\u4e3b": 21, "\u92fc\u9435\u963f\u9813": 23, "\u6708\u5149\u6731\u5229\u5b89": 704,
  "\u6708\u4e4b\u7cbe\u9748\u6b50\u8587": 25, "\u9b54\u6cd5\u5e2b\u55ac": 144, "\u9b54\u5973\u8cfd\u5c3c\u65af": 405, "\u95c7\u5f71\u683c\u7acb\u7279": 23, "\u5996\u9b54\u5f13\u7bad\u624b": 47, "\u5730\u9748": 226, "\u6c61\u67d3\u7684\u5730\u7cbe\u9748": 156, "\u8611\u83c7": 162, "\u72fc": 83,
  "\u54c8\u58eb\u5947": 775, "\u4f8f\u5112": 441, "\u718a": 291, "\u4eba\u5f62\u6bad\u5c4d": 72, "\u675c\u8cd3\u72d7": 168, "\u5b89\u666e\u9577\u8001": 298, "\u6c61\u67d3\u7684\u5b89\u7279": 149, "\u6f02\u6d6e\u4e4b\u773c": 39, "\u5996\u9b54\u9b25\u58eb": 51,
  "\u51b0\u539f\u72fc\u4eba": 513, "\u602a\u624b": 93, "\u72fc\u4eba": 70, "\u4f8f\u5112\u6230\u58eb": 441, "\u9ab7\u9acf": 57, "\u5996\u9b54\u6bad\u5c4d": 57, "\u7518\u5730\u5996\u9b54": 49, "\u6c61\u67d3\u7684\u6f58": 159, "\u9c77\u9b5a": 629, "\u5de8\u87fb": 213,
  "\u5996\u9b54\u6cd5\u5e2b": 505, "\u9ab7\u9acf\u5f13\u7bad\u624b": 57, "\u87d1\u8782\u4eba": 610, "\u77f3\u982d\u9ad8\u5d19": 770, "\u7f85\u5b5a\u5996\u9b54": 49, "\u9ab7\u9acf\u65a7\u624b": 57, "\u9ab7\u9acf\u69cd\u5175": 57, "\u590f\u6d1b\u4f2f": 55, "\u5996\u9b54\u5de1\u5b88": 49,
  "\u54c8\u67cf\u54e5\u5e03\u6797": 432, "\u963f\u5410\u5df4\u5996\u9b54": 49, "\u90fd\u9054\u746a\u62c9\u5996\u9b54": 49, "\u6b50\u718a": 291, "\u8725\u8734\u4eba": 494, "\u7a74\u5c45\u4eba": 547, "\u53f2\u5df4\u6258": 57, "\u98df\u5c4d\u9b3c": 72, "\u9bca\u9b5a": 623, "\u9ed1\u9a0e\u58eb": 26,
  "\u9ed1\u9a0e\u58eb\u641c\u7d22\u968a": 26, "\u4eba\u9b5a": 616, "\u90a3\u9b6f\u52a0\u5996\u9b54": 49, "\u840a\u80af": 70, "\u694a\u679c\u91cc\u6069": 55, "\u87f9\u4eba": 625, "\u5de8\u4eba": 1219, "\u5de8\u4eba\u6230\u58eb": 1219, "\u5de8\u4eba\u9577\u8001": 1219,
  "\u53e4\u4ee3\u5de8\u4eba": 1220, "\u5de8\u5927\u5175\u87fb": 212, "\u9f20\u4eba": 614, "\u6d77\u661f": 623, "\u9577\u8001": 35, "\u5361\u53f8\u7279": 106, "\u98df\u4eba\u5996\u7cbe": 75, "\u86c7\u5973": 615, "\u5730\u7344\u72ac": 427, "\u5e0c\u723e\u9edb\u65af": 727,
  "\u9f8d\u9f9c": 611, "\u6bd2\u880d": 216, "\u54c8\u7dad": 244, "\u9ab7\u9acf\u795e\u5c04\u624b": 57, "\u9ab7\u9acf\u8b66\u885b": 44, "\u9ed1\u6697\u7cbe\u9748": 156, "\u6b50\u5409": 195, "\u591a\u7f85": 254, "\u4f0a\u840a\u514b\u9813": 617, "\u5f37\u76dc": 26,
  "\u96ea\u4eba": 750, "\u7d19\u4eba": 732, "\u9ab7\u9acf\u9b25\u58eb": 57, "\u594e\u65af\u5766\u4fee": 618, "\u7206\u5f48\u82b1": 653, "\u98df\u4eba\u5996\u7cbe\u738b": 75, "\u83ab\u59ae\u4e9e": 55, "\u827e\u723e\u6469\u58eb\u5175": 700, "\u683c\u5229\u82ac": 278,
  "\u827e\u723e\u6469\u6cd5\u5e2b": 697, "\u5bc6\u5bc6": 735, "\u5de8\u5927\u9c77\u9b5a": 629, "\u51b0\u77f3\u9ad8\u5d19": 723, "\u5361\u53f8\u7279\u738b": 106, "\u6d3b\u93a7\u7532": 732, "\u591a\u773c\u602a": 295, "\u9f8d\u8805": 213, "\u51b0\u539f\u8001\u864e": 746,
  "\u96ea\u602a": 754, "\u8b8a\u5f62\u602a": 60, "\u4e9e\u529b\u5b89": 261, "\u963f\u9b6f\u5df4": 281, "\u706b\u7130\u6230\u58eb": 676, "\u827e\u723e\u6469\u5c07\u8ecd": 692, "\u92fc\u9435\u9ad8\u5d19": 770, "\u5f37\u76dc\u982d\u76ee": 26, "\u90aa\u60e1\u8725\u8734": 223,
  "\u5361\u745e": 57, "\u706b\u7130\u5f13\u7bad\u624b": 676, "\u601d\u514b\u5df4": 282, "\u706b\u8725\u8734": 635, "\u706b\u708e\u86cb": 682, "\u5922\u5e7b\u4e4b\u5cf6\u9583\u96fb\u7403": 156, "\u5922\u5e7b\u4e4b\u5cf6\u93a7\u7532\u5b88\u885b": 156, "\u7368\u773c\u5de8\u4eba": 438, "\u601d\u514b\u5df4\u5973\u7687": 282,
  "\u5f71\u9b54": 57, "\u9b3c\u9b42": 499, "\u5deb\u5e2b": 35, "\u7194\u5ca9\u9ad8\u5d19": 642, "\u7d05\u9b3c\u9b42": 499, "\u5922\u5e7b\u4e4b\u5cf6\u706b\u7cbe\u9748\u738b": 156, "\u5922\u5e7b\u4e4b\u5cf6\u6c34\u7cbe\u9748\u738b": 156, "\u5922\u5e7b\u4e4b\u5cf6\u98a8\u7cbe\u9748\u738b": 156,
  "\u5922\u5e7b\u4e4b\u5cf6\u5730\u7cbe\u9748\u738b": 156, "\u7368\u89d2\u7378": 291, "\u5922\u9b58": 427, "\u5922\u5e7b\u4e4b\u5cf6\u8611\u83c7": 162, "\u5922\u5e7b\u4e4b\u5cf6\u9b3c\u706b": 499, "\u5922\u5e7b\u4e4b\u5cf6\u706b\u8725\u8734": 635, "\u5922\u5e7b\u4e4b\u5cf6\u6bba\u4eba\u8702": 213, "\u5922\u5e7b\u4e4b\u5cf6\u66b4\u8d70\u5154": 83,
  "\u5922\u5e7b\u4e4b\u5cf6\u706b\u708e\u86cb": 682, "\u5922\u5e7b\u4e4b\u5cf6\u51b0\u77f3\u9ad8\u5d19": 723, "\u5922\u5e7b\u4e4b\u5cf6\u5927\u9b3c\u706b": 499, "\u51b0\u4eba": 727, "\u51b0\u4e4b\u5973\u738b\u4f8d\u5973": 727, "\u51b0\u4e4b\u5973\u738b": 741, "\u51b0\u9b54": 3557, "\u5df4\u571f\u745f": 727,
  "\u5361\u58eb\u67cf": 727, "\u99ac\u5eab\u723e": 727, "\u963f\u897f\u5854\u57fa\u5967": 650, "\u6b7b\u795e": 765, "\u4f0a\u5f17\u5229\u7279": 638, "\u70c8\u708e\u7378": 646, "\u98db\u9f8d": 278, "\u9ed1\u9577\u8005": 35, "\u8b8a\u5f62\u602a\u9996\u9818": 60, "\u5df4\u98a8\u7279": 67,
  "\u514b\u7279": 29, "\u6b7b\u4ea1\u9a0e\u58eb": 88, "\u5de8\u87fb\u5973\u7687": 509, "\u4e0d\u6b7b\u9ce5": 678, "\u60e1\u9b54": 427, "\u5b89\u5854\u745e\u65af": 226, "\u6cd5\u5229\u6602": 611, "\u5df4\u62c9\u5361\u65af": 635, "\u6797\u5fb7\u62dc\u723e": 278,
  "\u7267\u7f8a\u72ac": 175, "\u5922\u5e7b\u4e4b\u5cf6\u51b0\u4eba": 727, "\u897f\u746a": 727, "\u5e95\u6bd4\u65af \u66fc\u9640\u7f85\u8349(\u767d)": 162, "\u5e95\u6bd4\u65af \u66fc\u9640\u7f85\u8349": 653, "\u5e95\u6bd4\u65af \u8056\u7532\u87f2": 213, "\u5e95\u6bd4\u65af \u8056\u7532\u87f2(\u85cd)": 213,
  "\u5e95\u6bd4\u65af \u51f1\u6bd4\u65af(\u9ed1)": 213, "\u5e95\u6bd4\u65af \u51f1\u6bd4\u65af(\u7d05)": 213, "\u5e95\u6bd4\u65af \u5c16\u7891\u77f3\u5974": 723, "\u5e95\u6bd4\u65af \u5c16\u7891\u77f3\u5974(\u9ed1)": 642, "\u5e95\u6bd4\u65af \u65af\u82ac\u514b\u65af": 291, "\u5e95\u6bd4\u65af \u65af\u82ac\u514b\u65af(\u9ed1)": 291,
  "\u5e95\u6bd4\u65af \u5c3c\u8377\u65af": 49, "\u5e95\u6bd4\u65af \u5c3c\u8377\u65af(\u85cd)": 49, "\u5e95\u6bd4\u65af \u963f\u52aa\u65af": 49, "\u5e95\u6bd4\u65af \u963f\u52aa\u65af(\u9ed1)": 49, "\u5e95\u6bd4\u65af \u5df4\u65af": 49, "\u5e95\u6bd4\u65af \u5df4\u65af(\u7d05)": 49, "\u5e95\u6bd4\u65af \u963f\u52aa\u6bd4\u65af": 49,
  "\u5e95\u6bd4\u65af \u8cc0\u6d1b\u65af": 49, "\u6b50\u59c6": 770, "\u72c2\u66b4\u7684\u6b50\u59c6": 770, "\u6b50\u59c6\u88dd\u7532\u5175": 723, "\u72c2\u66b4\u7684\u6b50\u59c6\u88dd\u7532\u5175": 723, "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u5f13)": 458, "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u528d)": 458,
  "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u5341\u5b57\u5f13)": 458, "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u6cd5\u5e2b)": 458, "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u96d9\u624b\u528d)": 458, "\u9ed1\u6697\u7cbe\u9748\u4f7f": 458, "\u9ed1\u6697\u5996\u7cbe\u8b66\u885b(\u5341\u5b57\u5f13)": 458, "\u9ed1\u6697\u5996\u7cbe\u9b54\u6cd5\u5b78\u5f92": 458,
  "\u9ed1\u6697\u5996\u7cbe\u8b66\u885b(\u77db)": 458, "\u9ed1\u6697\u5996\u7cbe\u5de1\u5b88": 458, "\u9ed1\u6697\u5996\u7cbe\u58eb\u5175": 458, "\u9ed1\u6697\u5996\u7cbe\u5c07\u8ecd": 458, "\u9ed1\u864e": 168, "\u62c9\u65af\u5854\u5df4\u5fb7\u99b4\u7378\u5e2b": 79, "\u53d7\u8a5b\u5492\u7684\u99b4\u7378\u5e2b": 79, "\u5730\u7344\u675f\u7e1b\u72ac": 427,
  "\u9b42\u9a0e\u58eb": 79, "\u5730\u7344\u5974\u96b8": 79, "\u559a\u7378\u5e2b": 79, "\u62c9\u65af\u5854\u5df4\u5fb7\u5b88\u9580\u4eba": 458, "\u9b54\u7378\u8ecd\u738b\u5df4\u862d\u5361": 79, "\u5730\u5143\u7d20\u5b88\u8b77\u8005": 770, "\u6c34\u5143\u7d20\u5b88\u8b77\u8005": 770, "\u98a8\u5143\u7d20\u5b88\u8b77\u8005": 770,
  "\u706b\u5143\u7d20\u5b88\u8b77\u8005": 770, "\u9ed1\u6697\u5996\u7cbe\u6cd5\u5e2b": 458, "\u9ed1\u6cd5\u5e2b": 458, "\u9ed1\u6697\u5fa9\u4ec7\u8005": 79, "\u8840\u8272\u8853\u58eb": 79, "\u6b50\u59c6\u6230\u58eb": 106, "\u95c7\u9ed1\u541b\u738b": 79, "\u8840\u9a0e\u58eb": 79, "\u91cd\u88dd\u6b50\u59c6\u6230\u58eb": 106,
  "\u62c9\u65af\u5854\u5df4\u5fb7\u8fd1\u885b\u968a": 79, "\u62c9\u65af\u5854\u5df4\u5fb7\u8fd1\u885b\u968a\u968a\u9577": 79, "\u9577\u8001\u96a8\u5f9e": 79, "\u9577\u8001\uff0e\u742a\u5a1c": 3583, "\u9577\u8001\uff0e\u5b89\u8fea\u65af": 79, "\u9577\u8001\uff0e\u5df4\u5854\u65af": 79, "\u9577\u8001\uff0e\u5df4\u6d1b\u65af": 79, "\u9577\u8001\uff0e\u5df4\u9678\u5fb7": 79,
  "\u9577\u8001\uff0e\u62c9\u66fc\u65af": 79, "\u9577\u8001\uff0e\u6cf0\u746a\u65af": 79, "\u9577\u8001\uff0e\u827e\u8fea\u723e": 79, "\u6cd5\u4ee4\u8ecd\u738b\u857e\u96c5": 3565, "\u51a5\u6cd5\u8ecd\u738b\u6d77\u9732\u62dc": 79, "\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b": 79, "\u5f80\u4e0a\u5c64\u7684\u6a13\u68af": 63, "\u8b8a\u7a2e\u86c7\u5973": 615,
  "\u8b8a\u7a2e\u694a\u679c\u91cc\u6069": 55, "\u6885\u675c\u838e": 615, "\u5947\u7f8e\u62c9": 278, "\u626d\u66f2\u7684\u6f54\u5c3c\u65af\u5973\u738b": 427, "\u9b54\u72fc": 513, "\u90aa\u60e1\u5bc6\u5bc6": 735, "\u90aa\u60e1\u591a\u773c\u602a": 295, "\u6b7b\u4ea1\u4e4b\u528d": 732,
  "\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54": 39, "\u6050\u6016\u7684\u706b\u708e\u86cb": 682, "\u6050\u6016\u5922\u9b58": 427, "\u6050\u6016\u7684\u5730\u7344\u72ac": 427, "\u5c0f\u60e1\u9b54": 427, "\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279": 638, "\u6050\u6016\u7684\u5438\u8840\u9b3c": 427, "\u6b98\u66b4\u7684\u9ab7\u9acf\u65a7\u5175": 57,
  "\u6b98\u66b4\u7684\u98df\u5c4d\u9b3c": 72, "\u6b98\u66b4\u7684\u9ab7\u9acf\u69cd\u5175": 57, "\u6b98\u66b4\u7684\u53f2\u5df4\u6258": 57, "\u6b98\u66b4\u7684\u9ab7\u9acf\u795e\u5c04\u624b": 57, "\u6b98\u66b4\u7684\u9ab7\u9acf\u9b25\u58eb": 57, "\u6b7b\u4ea1\u7684\u6bad\u5c4d\u738b": 72, "\u5e7c\u9f8d": 611, "\u706b\u7130\u4e4b\u9748\u9b42(\u7d05)": 57,
  "\u706b\u7130\u4e4b\u9748\u9b42(\u85cd)": 57, "\u6050\u6016\u7684\u92fc\u9435\u9ad8\u5d19": 770, "\u706b\u7130\u4e4b\u9b54\u6cd5\u5e2b": 35, "\u9aa8\u9f8d": 611, "\u5730\u7344\u7684\u9ed1\u8c79": 291, "\u53d7\u8a5b\u5492\u7684\u5996\u9b54\u6bad\u5c4d": 57, "\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u58eb\u5175": 700,
  "\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u6cd5\u5e2b": 697, "\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u5c07\u8ecd": 692, "\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b": 72, "\u6697\u9ed1\u840a\u80af": 70, "\u51b7\u9177\u51b0\u539f\u8001\u864e": 746, "\u706b\u7130\u70c8\u708e\u7378": 638, "\u706b\u7130\u963f\u897f\u5854\u57fa\u5967": 650,
  "\u51b7\u9177\u7684\u827e\u8389\u7d72": 427, "\u6697\u9ed1\u9ed1\u9a0e\u58eb": 26, "\u6697\u9ed1\u706b\u7130\u6230\u58eb": 676, "\u6697\u9ed1\u706b\u7130\u5f13\u7bad\u624b": 676, "\u6697\u9ed1\u601d\u514b\u5df4\u5973\u7687": 282, "\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7": 547, "\u50b2\u6162\u7684\u6f54\u5c3c\u65af\u5973\u738b": 427,
  "\u5c0f\u5e7b\u8c61\u773c\u9b54": 39, "\u99ac\u6606\u65af\u5438\u8840\u9b3c": 427, "\u6050\u6016\u7684\u6bad\u5c4d\u738b": 72, "\u4e0d\u6ec5\u7684\u5deb\u5996": 765, "\u571f\u7cbe\u9748\u738b": 156, "\u6c34\u7cbe\u9748\u738b": 156, "\u98a8\u7cbe\u9748\u738b": 156, "\u706b\u7cbe\u9748\u738b": 156, "\u827e\u8389\u7d72": 427,
  "\u6728\u4e43\u4f0a\u738b": 72, "\u9a0e\u58eb\u8303\u5fb7": 547, "\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e": 765, "\u5730\u4e4b\u7259": 156, "\u98a8\u4e4b\u7259": 156, "\u6c34\u4e4b\u7259": 727, "\u706b\u4e4b\u7259": 635, "\u6c34\u9748\u4e4b\u4e3b": 727, "\u907a\u5fd8\u4e4b\u5cf6": 63,
  "\u907a\u5fd8\u4e4b\u5cf6\u9c77\u9b5a": 629, "\u907a\u5fd8\u4e4b\u5cf6\u72fc\u4eba": 70, "\u907a\u5fd8\u4e4b\u5cf6\u590f\u6d1b\u4f2f": 55, "\u907a\u5fd8\u4e4b\u5cf6\u4e9e\u529b\u5b89": 261, "\u907a\u5fd8\u4e4b\u5cf6\u9ed1\u6697\u7cbe\u9748": 458, "\u907a\u5fd8\u4e4b\u5cf6\u6b50\u718a": 291, "\u907a\u5fd8\u4e4b\u5cf6\u8725\u8734\u4eba": 494,
  "\u907a\u5fd8\u4e4b\u5cf6\u5361\u53f8\u7279": 106, "\u907a\u5fd8\u4e4b\u5cf6\u86c7\u5973": 615, "\u907a\u5fd8\u4e4b\u5cf6\u840a\u80af": 70, "\u907a\u5fd8\u4e4b\u5cf6\u5de8\u65a7\u725b\u4eba": 519, "\u907a\u5fd8\u4e4b\u5cf6\u98df\u4eba\u5996\u7cbe": 75, "\u907a\u5fd8\u4e4b\u5cf6\u694a\u679c\u91cc\u6069": 55, "\u907a\u5fd8\u4e4b\u5cf6\u683c\u5229\u82ac": 278,
  "\u907a\u5fd8\u4e4b\u5cf6\u93c8\u939a\u725b\u4eba": 519, "\u907a\u5fd8\u4e4b\u5cf6\u54c8\u7dad": 244, "\u907a\u5fd8\u4e4b\u5cf6\u8b8a\u5f62\u602a": 60, "\u907a\u5fd8\u4e4b\u5cf6\u5de8\u5927\u9c77\u9b5a": 629, "\u907a\u5fd8\u4e4b\u5cf6\u5361\u53f8\u7279\u738b": 106, "\u907a\u5fd8\u4e4b\u5cf6\u591a\u7f85": 254, "\u907a\u5fd8\u4e4b\u5cf6\u963f\u9b6f\u5df4": 281,
  "\u907a\u5fd8\u4e4b\u5cf6\u98df\u4eba\u5996\u7cbe\u738b": 75, "\u907a\u5fd8\u4e4b\u5cf6\u90aa\u60e1\u8725\u8734": 223, "\u907a\u5fd8\u4e4b\u5cf6\u7368\u773c\u5de8\u4eba": 438, "\u907a\u5fd8\u4e4b\u5cf6\u98db\u9f8d": 278, "\u907a\u5fd8\u4e4b\u5cf6\u5de8\u5927\u725b\u4eba": 519, "\u6df1\u6df5\u98df\u5c4d\u9b3c": 72, "\u6df1\u6df5\u5f13\u7bad\u624b": 57,
  "\u5730\u9748\u4e4b\u4e3b": 156, "\u98a8\u9748\u4e4b\u4e3b": 156, "\u706b\u9748\u4e4b\u4e3b": 635, "\u897f\u65af": 57, "\u6df1\u6df5\u6c34\u9748": 727, "\u6df1\u6df5\u5730\u9748": 156, "\u6df1\u6df5\u98a8\u9748": 156, "\u6df1\u6df5\u706b\u9748": 635, "\u66fc\u6ce2\u5154": 49,
  "\u6df1\u6df5\u4e4b\u4e3b": 427, "\u9b54\u8759\u8760": 83, "\u9ed1\u6697\u5996\u7cbe\u76dc\u8cca": 458, "\u95c7\u4e4b\u7cbe\u9748": 156, "\u72b0\u72f3": 291, "\u9b54\u718a": 291, "\u6b50\u59c6\u6c11\u5175": 26, "\u95c7\u7cbe\u9748\u738b": 156, "\u91d1\u5c6c\u8708\u86a3": 213,
  "\u99b4\u7378\u5e2b": 458, "\u58b3\u5893\u5b88\u8b77\u8005": 770, "\u58b3\u5893\u5b88\u8b77\u8005\u6cd5\u5e2b": 770, "\u58b3\u5893\u5b88\u8b77\u8005\u9a0e\u58eb": 770, "\u5de8\u5927\u58b3\u5893\u5b88\u8b77\u8005": 770, "\u9b54\u65cf\u6697\u6bba\u5718": 57, "\u708e\u9b54\u7684\u5206\u8eab": 427, "\u9ed1\u6697\u68f2\u6797\u8005": 49,
  "\u708e\u9b54\u7684\u601d\u514b\u5df4": 282, "\u708e\u9b54\u7684\u601d\u514b\u5df4\u5973\u7687": 282, "\u708e\u9b54\u7684\u5c0f\u60e1\u9b54": 427, "\u708e\u9b54\u7684\u5df4\u98a8\u7279": 67, "\u58ae\u843d\u7684\u53f8\u796d(\u4e00\u968e)": 57, "\u58ae\u843d\u7684\u53f8\u796d(\u4e8c\u968e)": 57, "\u58ae\u843d\u7684\u53f8\u796d(\u4e09\u968e)": 57,
  "\u708e\u9b54\u7684\u5df4\u5217\u65af": 427, "\u58ae\u843d\u7684\u53f8\u796d(\u56db\u968e)": 57, "\u58ae\u843d\u7684\u53f8\u796d(\u4e94\u968e)": 57, "\u708e\u9b54\u7684\u60e1\u9b54": 427, "\u58ae\u843d": 57, "\u6b7b\u4ea1\u7684\u53f8\u796d(\u601d\u514b\u5df4)": 697, "\u6b7b\u4ea1\u7684\u53f8\u796d(\u5df4\u98a8\u7279)": 697,
  "\u6df7\u6c8c\u7684\u53f8\u796d(\u98db\u7ffc)": 57, "\u6df7\u6c8c\u7684\u53f8\u796d(\u91ce\u7378)": 57, "\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)": 700, "\u6df7\u6c8c": 57, "\u6b7b\u4ea1": 88, "\u8c61\u7259\u5854\u7d19\u4eba": 732, "\u8c61\u7259\u5854\u77f3\u982d\u9ad8\u5d19": 770,
  "\u8c61\u7259\u5854\u92fc\u9435\u9ad8\u5d19": 770, "\u8c61\u7259\u5854\u679c\u51cd\u602a": 60, "\u8c61\u7259\u5854\u6d3b\u93a7\u7532": 732, "\u8c61\u7259\u5854\u6b7b\u4ea1\u4e4b\u528d": 732, "\u8c61\u7259\u5854\u9583\u96fb\u7403": 727, "\u8c61\u7259\u5854\u5bc6\u5bc6": 735, "\u8c61\u7259\u5854\u9577\u8005": 35, "\u8c61\u7259\u5854\u9ed1\u9577\u8005": 35,
  "\u8c61\u7259\u5854\u5947\u7f8e\u62c9": 278, "\u8c61\u7259\u5854\u86c7\u5973": 615, "\u8c61\u7259\u5854\u9ed1\u9b54\u6cd5\u5e2b": 35, "\u8c61\u7259\u5854\u6b7b\u795e": 765, "\u8c61\u7259\u5854\u5f71\u9b54": 57, "\u8c61\u7259\u5854\u60e1\u9748": 57, "\u8c61\u7259\u5854\u5df4\u5217\u65af\u4e4b\u5f71": 427, "\u5361\u9b6f\u5854": 499,
  "\u54c8\u6c40\u4e4b\u5f71": 35, "\u8c61\u7259\u5854\u708e\u9b54\u7684\u5974\u96b8": 427, "\u8c61\u7259\u5854\u5c0f\u60e1\u9b54": 427, "\u8c61\u7259\u5854\u5df4\u98a8\u7279\u4e4b\u5f71": 67, "\u8c61\u7259\u5854\u7ffc\u9b54": 427, "\u8c61\u7259\u5854\u708e\u9b54\u4e4b\u5f71": 427, "\u8c61\u7259\u5854\u60e1\u9b54\u4e4b\u5f71": 427, "\u767d\u879e\u87fb\u7fa4": 213,
  "\u5de8\u5927\u767d\u879e\u87fb": 213, "\u5f37\u5316\u5de8\u87fb": 213, "\u5f37\u5316\u767d\u879e\u87fb\u7fa4": 213, "\u5de8\u5927\u7a81\u64ca\u879e\u87fb": 213, "\u5de8\u5927\u5f37\u5316\u767d\u879e\u87fb": 213, "\u5de8\u5927\u5b88\u8b77\u879e\u87fb": 213, "\u72c2\u91ce\u4e4b\u6bd2": 83, "\u72c2\u66b4\u8725\u8734\u4eba": 494,
  "\u72c2\u91ce\u6bd2\u7259": 83, "\u72c2\u91ce\u4e4b\u9b54": 83, "\u9ad8\u7b49\u8725\u8734\u4eba": 494, "\u85cd\u5c3e\u8725\u8734": 83, "\u5947\u7570\u9e1a\u9d61": 83, "\u85cf\u5bf6\u7bb1": 93, "\u6d77\u8cca\u9ab7\u9acf": 57, "\u91cd\u88dd\u8725\u8734\u4eba": 494, "\u6d77\u8cca\u9ab7\u9acf\u58eb\u5175": 57,
  "\u6d77\u8cca\u9ab7\u9acf\u5200\u624b": 57, "\u6d77\u8cca\u9ab7\u9acf\u9996\u9818": 57, "\u5fb7\u96f7\u514b": 57, "\u708e\u9b54": 427,
  "\u5de8\u5927\u725b\u4eba": 519, "\u66b4\u8d70\u5154": 83, "\u679c\u51cd\u602a": 60, "\u91cd\u88dd\u6b50\u59c6": 106, "\u9ed1\u6697\u5996\u7cbe\u904b\u9001\u54e1": 458,   
};
const SPELL_SFX = {
  "\u81f4\u547d\u843d\u96f7": 34, "\u6975\u9053\u843d\u96f7": 34, "\u596a\u547d\u4e4b\u96f7": 34, "\u5149\u7bad": 97, "\u706b\u7bad": 99, "\u71c3\u71d2\u7684\u706b\u7403": 99, "\u5ca9\u6f3f\u4e4b\u7bad": 99, "\u58de\u7269\u8853": 100, "\u6975\u5149\u96f7\u96fb": 101, "\u96f7\u9706\u98a8\u66b4": 101,
  "\u8d77\u6b7b\u56de\u751f\u8853": 102, "\u8fd4\u751f\u8853": 102, "\u5438\u8840\u9b3c\u4e4b\u543b": 103, "\u60e1\u9b54\u4e4b\u543b": 103, "\u7121\u6240\u9041\u5f62\u8853": 108, "\u529b\u76d4\uff1a\u7121\u6240\u9041\u5f62\u8853": 108, "\u521d\u7d1a\u6cbb\u7652\u8853": 109, "\u6cbb\u76d4\uff1a\u521d\u7d1a\u6cbb\u7652\u8853": 109,
  "\u5bd2\u51b7\u6230\u6144": 110, "\u706b\u7262": 111, "\u7acb\u65b9\uff1a\u71c3\u71d2": 111, "\u64ec\u4f3c\u9b54\u6cd5\u6b66\u5668": 113, "\u529b\u76d4\uff1a\u64ec\u4f3c\u9b54\u6cd5\u6b66\u5668": 113, "\u4e2d\u7d1a\u6cbb\u7652\u8853": 114, "\u6cbb\u76d4\uff1a\u4e2d\u7d1a\u6cbb\u7652\u8853": 114, "\u9ad8\u7d1a\u6cbb\u7652\u8853": 115,
  "\u95c7\u76f2\u5492\u8853": 116, "\u6728\u4e43\u4f0a\u7684\u8a5b\u5492": 116, "\u6bd2\u5492": 117, "\u50b3\u9001\u8853": 119, "\u901a\u66a2\u6c23\u8108\u8853": 121, "\u52a0\u901f\u8853": 121, "\u654f\u76d4\uff1a\u901a\u66a2\u6c23\u8108\u8853": 121, "\u654f\u76d4\uff1a\u52a0\u901f\u8853": 121,
  "\u8056\u6f54\u4e4b\u5149": 122, "\u51b0\u96ea\u66b4": 123, "\u51b0\u96ea\u98b6\u98a8": 123, "\u9f8d\u6372\u98a8": 125, "\u5168\u90e8\u6cbb\u7652\u8853": 126, "\u4fdd\u8b77\u7f69": 127, "\u5730\u88c2\u8853": 128, "\u7acb\u65b9\uff1a\u5730\u88c2": 128, "\u6d41\u661f\u96e8": 130,
  "\u8056\u7d50\u754c": 131, "\u8ff7\u9b45\u8853": 132, "\u9ad4\u529b\u56de\u5fa9\u8853": 133, "\u6c89\u7761\u4e4b\u9727": 136, "\u93a7\u7532\u8b77\u6301": 137, "\u5c16\u523a\u76d4\u7532": 137, "\u53cd\u64ca\u5c4f\u969c": 137, "\u9020\u5c4d\u8853": 139, "\u96a8\u5f9e\uff1a\u4eba\u5f62\u6bad\u5c4d": 139,
  "\u53ec\u559a\u8853": 139, "\u9b54\u6cd5\u76f8\u6d88\u8853": 140, "\u89e3\u6bd2\u8853": 141, "\u9ad4\u9b44\u5f37\u5065\u8853": 142, "\u529b\u76d4\uff1a\u9ad4\u9b44\u5f37\u5065\u8853": 142, "\u65e5\u5149\u8853": 145, "\u96b1\u8eab\u8853": 147, "\u70c8\u708e\u8853": 709, "\u706b\u98a8\u66b4": 710,
  "\u5730\u7344\u4e4b\u7259": 712, "\u5bd2\u51b0\u6c23\u606f": 714, "\u51b0\u9310": 715, "\u51b0\u77db\u570d\u7c6c": 715, "\u9707\u88c2\u8853": 716, "\u7a76\u6975\u5149\u88c2\u8853": 717, "\u5ca9\u7262": 718, "\u51b0\u7bad": 719, "\u98a8\u5203": 719,
  "\u795d\u798f\u9b54\u6cd5\u6b66\u5668": 800, "\u9b54\u6cd5\u5c4f\u969c": 801, "\u9ed1\u95c7\u4e4b\u5f71": 802, "\u8ca0\u91cd\u5f37\u5316": 803, "\u795e\u8056\u6b66\u5668": 804, "\u9b54\u529b\u596a\u53d6": 805, "\u51a5\u60f3\u8853": 807, "\u9b54\u6cd5\u5c01\u5370": 808, "\u80fd\u91cf\u611f\u6e2c": 809,
  "\u5fc3\u9748\u8f49\u63db": 813, "\u9b42\u9ad4\u8f49\u63db": 813, "\u6de8\u5316\u7cbe\u795e": 814, "\u9b54\u6cd5\u6d88\u9664": 815, "\u706b\u7130\u6b66\u5668": 816, "\u821e\u8e8d\u4e4b\u706b": 816, "\u5c6c\u6027\u4e4b\u706b": 816, "\u707c\u71b1\u6b66\u5668": 816, "\u70c8\u708e\u6b66\u5668": 819,
  "\u70c8\u7130\u4e4b\u9b42": 819, "\u5927\u5730\u9632\u8b77": 822, "\u5927\u5730\u5c4f\u969c": 822, "\u5927\u5730\u7684\u795d\u798f": 822, "\u5730\u9762\u969c\u7919": 823, "\u5805\u56fa\u9632\u8b77": 824, "\u589e\u5e45\u9632\u79a6": 824, "\u92fc\u9435\u9632\u8b77": 824, "\u751f\u547d\u7684\u795d\u798f": 825,
  "\u4e16\u754c\u6a39\u7684\u547c\u559a": 826, "\u6c34\u4e4b\u5143\u6c23": 826, "\u751f\u547d\u4e4b\u6cc9": 826, "\u5c6c\u6027\u9632\u79a6": 828, "\u55ae\u5c6c\u6027\u9632\u79a6": 828, "\u9b54\u6cd5\u9632\u79a6": 829, "\u4e09\u91cd\u77e2": 832, "\u66b4\u98a8\u795e\u5c04": 832, "\u7cbe\u6e96\u5c04\u64ca": 832,
  "\u7cbe\u6e96\u76ee\u6a19": 832, "\u98a8\u4e4b\u795e\u5c04": 833, "\u66b4\u98a8\u4e4b\u773c": 833, "\u5f37\u529b\u52a0\u901f\u8853": 834, "\u795e\u8056\u75be\u8d70": 834, "\u98a8\u4e4b\u75be\u8d70": 834, "\u7d55\u5c0d\u5c4f\u969c": 835, "\u75be\u75c5\u8853": 839, "\u7de9\u901f\u8853": 843,
  "\u5f31\u5316\u8853": 843, "\u72c2\u66b4\u8853": 843, "\u5c01\u5370\u7981\u5730": 845, "\u9748\u9b42\u6607\u83ef": 807, "\u885d\u64ca\u4e4b\u6688": 110, "\u91cb\u653e\u5143\u7d20": 717, "\u53ec\u559a\u5c6c\u6027\u7cbe\u9748": 139, "\u53ec\u559a\u5f37\u529b\u5c6c\u6027\u7cbe\u9748": 139,
  "\u9ad4\u80fd\u6fc0\u767c": 142, "\u80fd\u91cf\u6fc0\u767c": 807, "\u93e1\u53cd\u5c04": 801, "\u529b\u91cf\u63d0\u5347": 142, "\u5f71\u4e4b\u9632\u8b77": 828, "\u6697\u96b1\u8853": 147, "\u9644\u52a0\u5287\u6bd2": 117, "\u654f\u6377\u63d0\u5347": 121, "\u6bd2\u6027\u62b5\u6297": 141,
  "\u71c3\u71d2\u9b25\u5fd7": 142, "\u884c\u8d70\u52a0\u901f": 834, "\u6697\u5f71\u4e4b\u7259": 816, "\u6697\u5f71\u9583\u907f": 833, "\u6703\u5fc3\u4e00\u64ca": 832, "\u8ff4\u907f\u63d0\u5347": 833, "\u96d9\u91cd\u7834\u58de": 137, "\u7834\u58de\u76d4\u7532": 843, "\u5e7b\u89ba\uff1a\u6b50\u5409": 139,
  "\u6df7\u4e82": 136, "\u7c89\u788e\u80fd\u91cf": 815, "\u93e1\u50cf": 139, "\u5c08\u6ce8": 807, "\u5e7b\u89ba\uff1a\u5deb\u5996": 139, "\u5fc3\u9748\u7834\u58de": 813, "\u9ab7\u9acf\u6bc0\u58de": 100, "\u5e7b\u60f3": 717, "\u5e7b\u89ba\uff1a\u947d\u77f3\u9ad8\u5d19": 139,
  "\u7acb\u65b9\uff1a\u885d\u64ca": 111, "\u8010\u529b": 142, "\u5e7b\u89ba\uff1a\u5316\u8eab": 139, "\u6050\u614c": 843, "\u6d1e\u5bdf": 108, "\u7acb\u65b9\uff1a\u548c\u8ae7": 111, "\u75bc\u75db\u7684\u6b61\u6109": 137, "\u9f8d\u4e4b\u8b77\u93a7": 824, "\u71c3\u71d2\u64ca\u780d": 816,
  "\u8b77\u885b\u6bc0\u6ec5": 815, "\u5ca9\u6f3f\u5674\u5410": 99, "\u89ba\u9192\uff1a\u5b89\u5854\u745e\u65af": 819, "\u8840\u4e4b\u6e34\u671b": 103, "\u5c60\u5bb0\u8005": 100, "\u6050\u61fc\u7121\u52a9": 843, "\u89ba\u9192\uff1a\u6cd5\u5229\u6602": 819, "\u81f4\u547d\u8eab\u8ec0": 137, "\u9a5a\u609a\u6b7b\u795e": 116,
  "\u89ba\u9192\uff1a\u5df4\u62c9\u5361\u65af": 819, "\u6230\u65a7\u6295\u64f2": 832, "\u5486\u54ee": 843, "\u9ad4\u80fd\u5f37\u5316": 142, "\u4ea1\u547d\u4e4b\u5f92": 832, "\u547c\u559a\u76df\u53cb": 139, "\u52c7\u731b\u610f\u5fd7": 142, "\u9583\u4eae\u4e4b\u76fe": 127,
};

const MOB_KILL_SFX = {
  "\u5996\u9b54": 50, "\u54e5\u5e03\u6797": 215, "\u4f9d\u8a69\u8482": 301, "\u963f\u9813": 302, "\u6731\u5229\u5b89": 302, "\u6b50\u8587": 301, "\u55ac": 302, "\u8cfd\u5c3c\u65af": 407, "\u80af\u7279\u5b88\u8b77\u5854": 64, "\u80af\u7279\u57ce\u9580": 64,
  "\u6d77\u97f3\u5b88\u8b77\u5854": 64, "\u6d77\u97f3\u57ce\u9580": 64, "\u98a8\u6728\u5b88\u8b77\u5854": 64, "\u98a8\u6728\u57ce\u9580": 64, "\u5df4\u5217\u65af": 424, "\u7279\u7f85\u65af\u738b\u5b50": 302, "\u4f9d\u8a69\u8482\u516c\u4e3b": 301, "\u92fc\u9435\u963f\u9813": 302, "\u6708\u5149\u6731\u5229\u5b89": 302,
  "\u6708\u4e4b\u7cbe\u9748\u6b50\u8587": 301, "\u9b54\u6cd5\u5e2b\u55ac": 302, "\u9b54\u5973\u8cfd\u5c3c\u65af": 407, "\u95c7\u5f71\u683c\u7acb\u7279": 302, "\u5996\u9b54\u5f13\u7bad\u624b": 48, "\u5730\u9748": 258, "\u6c61\u67d3\u7684\u5730\u7cbe\u9748": 157, "\u8611\u83c7": 163, "\u72fc": 84,
  "\u54c8\u58eb\u5947": 777, "\u4f8f\u5112": 442, "\u718a": 293, "\u4eba\u5f62\u6bad\u5c4d": 73, "\u675c\u8cd3\u72d7": 173, "\u5b89\u666e\u9577\u8001": 299, "\u6c61\u67d3\u7684\u5b89\u7279": 150, "\u6f02\u6d6e\u4e4b\u773c": 40, "\u5996\u9b54\u9b25\u58eb": 52,
  "\u51b0\u539f\u72fc\u4eba": 757, "\u602a\u624b": 94, "\u72fc\u4eba": 71, "\u4f8f\u5112\u6230\u58eb": 442, "\u9ab7\u9acf": 58, "\u5996\u9b54\u6bad\u5c4d": 58, "\u7518\u5730\u5996\u9b54": 50, "\u6c61\u67d3\u7684\u6f58": 160, "\u9c77\u9b5a": 554, "\u5de8\u87fb": 196,
  "\u5996\u9b54\u6cd5\u5e2b": 506, "\u9ab7\u9acf\u5f13\u7bad\u624b": 58, "\u87d1\u8782\u4eba": 571, "\u77f3\u982d\u9ad8\u5d19": 772, "\u7f85\u5b5a\u5996\u9b54": 50, "\u9ab7\u9acf\u65a7\u624b": 58, "\u9ab7\u9acf\u69cd\u5175": 58, "\u590f\u6d1b\u4f2f": 56, "\u5996\u9b54\u5de1\u5b88": 50,
  "\u54c8\u67cf\u54e5\u5e03\u6797": 433, "\u963f\u5410\u5df4\u5996\u9b54": 50, "\u90fd\u9054\u746a\u62c9\u5996\u9b54": 50, "\u6b50\u718a": 293, "\u8725\u8734\u4eba": 496, "\u7a74\u5c45\u4eba": 548, "\u53f2\u5df4\u6258": 58, "\u98df\u5c4d\u9b3c": 73, "\u9bca\u9b5a": 575, "\u9ed1\u9a0e\u58eb": 27,
  "\u9ed1\u9a0e\u58eb\u641c\u7d22\u968a": 27, "\u4eba\u9b5a": 583, "\u90a3\u9b6f\u52a0\u5996\u9b54": 50, "\u840a\u80af": 71, "\u694a\u679c\u91cc\u6069": 56, "\u87f9\u4eba": 661, "\u5de8\u4eba": 1221, "\u5de8\u4eba\u6230\u58eb": 1221, "\u5de8\u4eba\u9577\u8001": 1221,
  "\u53e4\u4ee3\u5de8\u4eba": 1221, "\u5de8\u5927\u5175\u87fb": 197, "\u9f20\u4eba": 560, "\u6d77\u661f": 575, "\u9577\u8001": 36, "\u5361\u53f8\u7279": 105, "\u98df\u4eba\u5996\u7cbe": 76, "\u86c7\u5973": 586, "\u5730\u7344\u72ac": 424, "\u5e0c\u723e\u9edb\u65af": 730,
  "\u9f8d\u9f9c": 600, "\u6bd2\u880d": 217, "\u54c8\u7dad": 245, "\u9ab7\u9acf\u795e\u5c04\u624b": 58, "\u9ab7\u9acf\u8b66\u885b": 45, "\u9ed1\u6697\u7cbe\u9748": 157, "\u6b50\u5409": 191, "\u591a\u7f85": 256, "\u4f0a\u840a\u514b\u9813": 551, "\u5f37\u76dc": 27,
  "\u96ea\u4eba": 751, "\u7d19\u4eba": 733, "\u9ab7\u9acf\u9b25\u58eb": 58, "\u594e\u65af\u5766\u4fee": 557, "\u7206\u5f48\u82b1": 654, "\u98df\u4eba\u5996\u7cbe\u738b": 76, "\u83ab\u59ae\u4e9e": 56, "\u827e\u723e\u6469\u58eb\u5175": 720, "\u683c\u5229\u82ac": 274,
  "\u827e\u723e\u6469\u6cd5\u5e2b": 696, "\u5bc6\u5bc6": 737, "\u5de8\u5927\u9c77\u9b5a": 554, "\u51b0\u77f3\u9ad8\u5d19": 724, "\u5361\u53f8\u7279\u738b": 105, "\u6d3b\u93a7\u7532": 733, "\u591a\u773c\u602a": 287, "\u9f8d\u8805": 196, "\u51b0\u539f\u8001\u864e": 747,
  "\u96ea\u602a": 755, "\u8b8a\u5f62\u602a": 61, "\u4e9e\u529b\u5b89": 262, "\u963f\u9b6f\u5df4": 277, "\u706b\u7130\u6230\u58eb": 667, "\u827e\u723e\u6469\u5c07\u8ecd": 693, "\u92fc\u9435\u9ad8\u5d19": 772, "\u5f37\u76dc\u982d\u76ee": 27, "\u90aa\u60e1\u8725\u8734": 219,
  "\u5361\u745e": 58, "\u706b\u7130\u5f13\u7bad\u624b": 667, "\u601d\u514b\u5df4": 283, "\u706b\u8725\u8734": 634, "\u706b\u708e\u86cb": 663, "\u5922\u5e7b\u4e4b\u5cf6\u9583\u96fb\u7403": 157, "\u5922\u5e7b\u4e4b\u5cf6\u93a7\u7532\u5b88\u885b": 157, "\u7368\u773c\u5de8\u4eba": 436, "\u601d\u514b\u5df4\u5973\u7687": 283,
  "\u5f71\u9b54": 58, "\u9b3c\u9b42": 507, "\u5deb\u5e2b": 36, "\u7194\u5ca9\u9ad8\u5d19": 643, "\u7d05\u9b3c\u9b42": 507, "\u5922\u5e7b\u4e4b\u5cf6\u706b\u7cbe\u9748\u738b": 157, "\u5922\u5e7b\u4e4b\u5cf6\u6c34\u7cbe\u9748\u738b": 157, "\u5922\u5e7b\u4e4b\u5cf6\u98a8\u7cbe\u9748\u738b": 157,
  "\u5922\u5e7b\u4e4b\u5cf6\u5730\u7cbe\u9748\u738b": 157, "\u7368\u89d2\u7378": 293, "\u5922\u9b58": 424, "\u5922\u5e7b\u4e4b\u5cf6\u8611\u83c7": 163, "\u5922\u5e7b\u4e4b\u5cf6\u9b3c\u706b": 507, "\u5922\u5e7b\u4e4b\u5cf6\u706b\u8725\u8734": 634, "\u5922\u5e7b\u4e4b\u5cf6\u6bba\u4eba\u8702": 196, "\u5922\u5e7b\u4e4b\u5cf6\u66b4\u8d70\u5154": 84,
  "\u5922\u5e7b\u4e4b\u5cf6\u706b\u708e\u86cb": 663, "\u5922\u5e7b\u4e4b\u5cf6\u51b0\u77f3\u9ad8\u5d19": 724, "\u5922\u5e7b\u4e4b\u5cf6\u5927\u9b3c\u706b": 507, "\u51b0\u4eba": 730, "\u51b0\u4e4b\u5973\u738b\u4f8d\u5973": 730, "\u51b0\u4e4b\u5973\u738b": 743, "\u51b0\u9b54": 3562, "\u5df4\u571f\u745f": 730,
  "\u5361\u58eb\u67cf": 730, "\u99ac\u5eab\u723e": 730, "\u963f\u897f\u5854\u57fa\u5967": 651, "\u6b7b\u795e": 767, "\u4f0a\u5f17\u5229\u7279": 639, "\u70c8\u708e\u7378": 647, "\u98db\u9f8d": 274, "\u9ed1\u9577\u8005": 36, "\u8b8a\u5f62\u602a\u9996\u9818": 61, "\u5df4\u98a8\u7279": 68,
  "\u514b\u7279": 30, "\u6b7b\u4ea1\u9a0e\u58eb": 89, "\u5de8\u87fb\u5973\u7687": 501, "\u4e0d\u6b7b\u9ce5": 658, "\u60e1\u9b54": 424, "\u5b89\u5854\u745e\u65af": 258, "\u6cd5\u5229\u6602": 600, "\u5df4\u62c9\u5361\u65af": 634, "\u6797\u5fb7\u62dc\u723e": 274,
  "\u7267\u7f8a\u72ac": 176, "\u5922\u5e7b\u4e4b\u5cf6\u51b0\u4eba": 730, "\u897f\u746a": 730, "\u5e95\u6bd4\u65af \u66fc\u9640\u7f85\u8349(\u767d)": 163, "\u5e95\u6bd4\u65af \u66fc\u9640\u7f85\u8349": 654, "\u5e95\u6bd4\u65af \u8056\u7532\u87f2": 196, "\u5e95\u6bd4\u65af \u8056\u7532\u87f2(\u85cd)": 196,
  "\u5e95\u6bd4\u65af \u51f1\u6bd4\u65af(\u9ed1)": 196, "\u5e95\u6bd4\u65af \u51f1\u6bd4\u65af(\u7d05)": 196, "\u5e95\u6bd4\u65af \u5c16\u7891\u77f3\u5974": 724, "\u5e95\u6bd4\u65af \u5c16\u7891\u77f3\u5974(\u9ed1)": 643, "\u5e95\u6bd4\u65af \u65af\u82ac\u514b\u65af": 293, "\u5e95\u6bd4\u65af \u65af\u82ac\u514b\u65af(\u9ed1)": 293,
  "\u5e95\u6bd4\u65af \u5c3c\u8377\u65af": 50, "\u5e95\u6bd4\u65af \u5c3c\u8377\u65af(\u85cd)": 50, "\u5e95\u6bd4\u65af \u963f\u52aa\u65af": 50, "\u5e95\u6bd4\u65af \u963f\u52aa\u65af(\u9ed1)": 50, "\u5e95\u6bd4\u65af \u5df4\u65af": 50, "\u5e95\u6bd4\u65af \u5df4\u65af(\u7d05)": 50, "\u5e95\u6bd4\u65af \u963f\u52aa\u6bd4\u65af": 50,
  "\u5e95\u6bd4\u65af \u8cc0\u6d1b\u65af": 50, "\u6b50\u59c6": 772, "\u72c2\u66b4\u7684\u6b50\u59c6": 772, "\u6b50\u59c6\u88dd\u7532\u5175": 724, "\u72c2\u66b4\u7684\u6b50\u59c6\u88dd\u7532\u5175": 724, "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u5f13)": 460, "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u528d)": 460,
  "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u5341\u5b57\u5f13)": 460, "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u6cd5\u5e2b)": 460, "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u96d9\u624b\u528d)": 460, "\u9ed1\u6697\u7cbe\u9748\u4f7f": 460, "\u9ed1\u6697\u5996\u7cbe\u8b66\u885b(\u5341\u5b57\u5f13)": 460, "\u9ed1\u6697\u5996\u7cbe\u9b54\u6cd5\u5b78\u5f92": 460,
  "\u9ed1\u6697\u5996\u7cbe\u8b66\u885b(\u77db)": 460, "\u9ed1\u6697\u5996\u7cbe\u5de1\u5b88": 460, "\u9ed1\u6697\u5996\u7cbe\u58eb\u5175": 460, "\u9ed1\u6697\u5996\u7cbe\u5c07\u8ecd": 460, "\u9ed1\u864e": 173, "\u62c9\u65af\u5854\u5df4\u5fb7\u99b4\u7378\u5e2b": 80, "\u53d7\u8a5b\u5492\u7684\u99b4\u7378\u5e2b": 80, "\u5730\u7344\u675f\u7e1b\u72ac": 424,
  "\u9b42\u9a0e\u58eb": 80, "\u5730\u7344\u5974\u96b8": 80, "\u559a\u7378\u5e2b": 80, "\u62c9\u65af\u5854\u5df4\u5fb7\u5b88\u9580\u4eba": 460, "\u9b54\u7378\u8ecd\u738b\u5df4\u862d\u5361": 80, "\u5730\u5143\u7d20\u5b88\u8b77\u8005": 772, "\u6c34\u5143\u7d20\u5b88\u8b77\u8005": 772, "\u98a8\u5143\u7d20\u5b88\u8b77\u8005": 772,
  "\u706b\u5143\u7d20\u5b88\u8b77\u8005": 772, "\u9ed1\u6697\u5996\u7cbe\u6cd5\u5e2b": 460, "\u9ed1\u6cd5\u5e2b": 460, "\u9ed1\u6697\u5fa9\u4ec7\u8005": 80, "\u8840\u8272\u8853\u58eb": 80, "\u6b50\u59c6\u6230\u58eb": 105, "\u95c7\u9ed1\u541b\u738b": 80, "\u8840\u9a0e\u58eb": 80, "\u91cd\u88dd\u6b50\u59c6\u6230\u58eb": 105,
  "\u62c9\u65af\u5854\u5df4\u5fb7\u8fd1\u885b\u968a": 80, "\u62c9\u65af\u5854\u5df4\u5fb7\u8fd1\u885b\u968a\u968a\u9577": 80, "\u9577\u8001\u96a8\u5f9e": 80, "\u9577\u8001\uff0e\u742a\u5a1c": 3585, "\u9577\u8001\uff0e\u5b89\u8fea\u65af": 80, "\u9577\u8001\uff0e\u5df4\u5854\u65af": 80, "\u9577\u8001\uff0e\u5df4\u6d1b\u65af": 80, "\u9577\u8001\uff0e\u5df4\u9678\u5fb7": 80,
  "\u9577\u8001\uff0e\u62c9\u66fc\u65af": 80, "\u9577\u8001\uff0e\u6cf0\u746a\u65af": 80, "\u9577\u8001\uff0e\u827e\u8fea\u723e": 80, "\u6cd5\u4ee4\u8ecd\u738b\u857e\u96c5": 3567, "\u51a5\u6cd5\u8ecd\u738b\u6d77\u9732\u62dc": 80, "\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b": 80, "\u5f80\u4e0a\u5c64\u7684\u6a13\u68af": 64, "\u8b8a\u7a2e\u86c7\u5973": 586,
  "\u8b8a\u7a2e\u694a\u679c\u91cc\u6069": 56, "\u6885\u675c\u838e": 586, "\u5947\u7f8e\u62c9": 274, "\u626d\u66f2\u7684\u6f54\u5c3c\u65af\u5973\u738b": 424, "\u9b54\u72fc": 757, "\u90aa\u60e1\u5bc6\u5bc6": 737, "\u90aa\u60e1\u591a\u773c\u602a": 287, "\u6b7b\u4ea1\u4e4b\u528d": 733,
  "\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54": 40, "\u6050\u6016\u7684\u706b\u708e\u86cb": 663, "\u6050\u6016\u5922\u9b58": 424, "\u6050\u6016\u7684\u5730\u7344\u72ac": 424, "\u5c0f\u60e1\u9b54": 424, "\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279": 639, "\u6050\u6016\u7684\u5438\u8840\u9b3c": 424, "\u6b98\u66b4\u7684\u9ab7\u9acf\u65a7\u5175": 58,
  "\u6b98\u66b4\u7684\u98df\u5c4d\u9b3c": 73, "\u6b98\u66b4\u7684\u9ab7\u9acf\u69cd\u5175": 58, "\u6b98\u66b4\u7684\u53f2\u5df4\u6258": 58, "\u6b98\u66b4\u7684\u9ab7\u9acf\u795e\u5c04\u624b": 58, "\u6b98\u66b4\u7684\u9ab7\u9acf\u9b25\u58eb": 58, "\u6b7b\u4ea1\u7684\u6bad\u5c4d\u738b": 73, "\u5e7c\u9f8d": 600, "\u706b\u7130\u4e4b\u9748\u9b42(\u7d05)": 58,
  "\u706b\u7130\u4e4b\u9748\u9b42(\u85cd)": 58, "\u6050\u6016\u7684\u92fc\u9435\u9ad8\u5d19": 772, "\u706b\u7130\u4e4b\u9b54\u6cd5\u5e2b": 36, "\u9aa8\u9f8d": 600, "\u5730\u7344\u7684\u9ed1\u8c79": 293, "\u53d7\u8a5b\u5492\u7684\u5996\u9b54\u6bad\u5c4d": 58, "\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u58eb\u5175": 720,
  "\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u6cd5\u5e2b": 696, "\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u5c07\u8ecd": 693, "\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b": 73, "\u6697\u9ed1\u840a\u80af": 71, "\u51b7\u9177\u51b0\u539f\u8001\u864e": 747, "\u706b\u7130\u70c8\u708e\u7378": 639, "\u706b\u7130\u963f\u897f\u5854\u57fa\u5967": 651,
  "\u51b7\u9177\u7684\u827e\u8389\u7d72": 424, "\u6697\u9ed1\u9ed1\u9a0e\u58eb": 27, "\u6697\u9ed1\u706b\u7130\u6230\u58eb": 667, "\u6697\u9ed1\u706b\u7130\u5f13\u7bad\u624b": 667, "\u6697\u9ed1\u601d\u514b\u5df4\u5973\u7687": 283, "\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7": 548, "\u50b2\u6162\u7684\u6f54\u5c3c\u65af\u5973\u738b": 424,
  "\u5c0f\u5e7b\u8c61\u773c\u9b54": 40, "\u99ac\u6606\u65af\u5438\u8840\u9b3c": 424, "\u6050\u6016\u7684\u6bad\u5c4d\u738b": 73, "\u4e0d\u6ec5\u7684\u5deb\u5996": 767, "\u571f\u7cbe\u9748\u738b": 157, "\u6c34\u7cbe\u9748\u738b": 157, "\u98a8\u7cbe\u9748\u738b": 157, "\u706b\u7cbe\u9748\u738b": 157, "\u827e\u8389\u7d72": 424,
  "\u6728\u4e43\u4f0a\u738b": 73, "\u9a0e\u58eb\u8303\u5fb7": 548, "\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e": 767, "\u5730\u4e4b\u7259": 157, "\u98a8\u4e4b\u7259": 157, "\u6c34\u4e4b\u7259": 730, "\u706b\u4e4b\u7259": 634, "\u6c34\u9748\u4e4b\u4e3b": 730, "\u907a\u5fd8\u4e4b\u5cf6": 64,
  "\u907a\u5fd8\u4e4b\u5cf6\u9c77\u9b5a": 554, "\u907a\u5fd8\u4e4b\u5cf6\u72fc\u4eba": 71, "\u907a\u5fd8\u4e4b\u5cf6\u590f\u6d1b\u4f2f": 56, "\u907a\u5fd8\u4e4b\u5cf6\u4e9e\u529b\u5b89": 262, "\u907a\u5fd8\u4e4b\u5cf6\u9ed1\u6697\u7cbe\u9748": 460, "\u907a\u5fd8\u4e4b\u5cf6\u6b50\u718a": 293, "\u907a\u5fd8\u4e4b\u5cf6\u8725\u8734\u4eba": 496,
  "\u907a\u5fd8\u4e4b\u5cf6\u5361\u53f8\u7279": 105, "\u907a\u5fd8\u4e4b\u5cf6\u86c7\u5973": 586, "\u907a\u5fd8\u4e4b\u5cf6\u840a\u80af": 71, "\u907a\u5fd8\u4e4b\u5cf6\u5de8\u65a7\u725b\u4eba": 530, "\u907a\u5fd8\u4e4b\u5cf6\u98df\u4eba\u5996\u7cbe": 76, "\u907a\u5fd8\u4e4b\u5cf6\u694a\u679c\u91cc\u6069": 56, "\u907a\u5fd8\u4e4b\u5cf6\u683c\u5229\u82ac": 274,
  "\u907a\u5fd8\u4e4b\u5cf6\u93c8\u939a\u725b\u4eba": 530, "\u907a\u5fd8\u4e4b\u5cf6\u54c8\u7dad": 245, "\u907a\u5fd8\u4e4b\u5cf6\u8b8a\u5f62\u602a": 61, "\u907a\u5fd8\u4e4b\u5cf6\u5de8\u5927\u9c77\u9b5a": 554, "\u907a\u5fd8\u4e4b\u5cf6\u5361\u53f8\u7279\u738b": 105, "\u907a\u5fd8\u4e4b\u5cf6\u591a\u7f85": 256, "\u907a\u5fd8\u4e4b\u5cf6\u963f\u9b6f\u5df4": 277,
  "\u907a\u5fd8\u4e4b\u5cf6\u98df\u4eba\u5996\u7cbe\u738b": 76, "\u907a\u5fd8\u4e4b\u5cf6\u90aa\u60e1\u8725\u8734": 219, "\u907a\u5fd8\u4e4b\u5cf6\u7368\u773c\u5de8\u4eba": 436, "\u907a\u5fd8\u4e4b\u5cf6\u98db\u9f8d": 274, "\u907a\u5fd8\u4e4b\u5cf6\u5de8\u5927\u725b\u4eba": 530, "\u6df1\u6df5\u98df\u5c4d\u9b3c": 73, "\u6df1\u6df5\u5f13\u7bad\u624b": 58,
  "\u5730\u9748\u4e4b\u4e3b": 157, "\u98a8\u9748\u4e4b\u4e3b": 157, "\u706b\u9748\u4e4b\u4e3b": 634, "\u897f\u65af": 58, "\u6df1\u6df5\u6c34\u9748": 730, "\u6df1\u6df5\u5730\u9748": 157, "\u6df1\u6df5\u98a8\u9748": 157, "\u6df1\u6df5\u706b\u9748": 634, "\u66fc\u6ce2\u5154": 50,
  "\u6df1\u6df5\u4e4b\u4e3b": 424, "\u9b54\u8759\u8760": 84, "\u9ed1\u6697\u5996\u7cbe\u76dc\u8cca": 460, "\u95c7\u4e4b\u7cbe\u9748": 157, "\u72b0\u72f3": 293, "\u9b54\u718a": 293, "\u6b50\u59c6\u6c11\u5175": 27, "\u95c7\u7cbe\u9748\u738b": 157, "\u91d1\u5c6c\u8708\u86a3": 196,
  "\u99b4\u7378\u5e2b": 460, "\u58b3\u5893\u5b88\u8b77\u8005": 772, "\u58b3\u5893\u5b88\u8b77\u8005\u6cd5\u5e2b": 772, "\u58b3\u5893\u5b88\u8b77\u8005\u9a0e\u58eb": 772, "\u5de8\u5927\u58b3\u5893\u5b88\u8b77\u8005": 772, "\u9b54\u65cf\u6697\u6bba\u5718": 58, "\u708e\u9b54\u7684\u5206\u8eab": 424, "\u9ed1\u6697\u68f2\u6797\u8005": 50,
  "\u708e\u9b54\u7684\u601d\u514b\u5df4": 283, "\u708e\u9b54\u7684\u601d\u514b\u5df4\u5973\u7687": 283, "\u708e\u9b54\u7684\u5c0f\u60e1\u9b54": 424, "\u708e\u9b54\u7684\u5df4\u98a8\u7279": 68, "\u58ae\u843d\u7684\u53f8\u796d(\u4e00\u968e)": 58, "\u58ae\u843d\u7684\u53f8\u796d(\u4e8c\u968e)": 58, "\u58ae\u843d\u7684\u53f8\u796d(\u4e09\u968e)": 58,
  "\u708e\u9b54\u7684\u5df4\u5217\u65af": 424, "\u58ae\u843d\u7684\u53f8\u796d(\u56db\u968e)": 58, "\u58ae\u843d\u7684\u53f8\u796d(\u4e94\u968e)": 58, "\u708e\u9b54\u7684\u60e1\u9b54": 424, "\u58ae\u843d": 58, "\u6b7b\u4ea1\u7684\u53f8\u796d(\u601d\u514b\u5df4)": 696, "\u6b7b\u4ea1\u7684\u53f8\u796d(\u5df4\u98a8\u7279)": 696,
  "\u6df7\u6c8c\u7684\u53f8\u796d(\u98db\u7ffc)": 58, "\u6df7\u6c8c\u7684\u53f8\u796d(\u91ce\u7378)": 58, "\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)": 720, "\u6df7\u6c8c": 58, "\u6b7b\u4ea1": 89, "\u8c61\u7259\u5854\u7d19\u4eba": 733, "\u8c61\u7259\u5854\u77f3\u982d\u9ad8\u5d19": 772,
  "\u8c61\u7259\u5854\u92fc\u9435\u9ad8\u5d19": 772, "\u8c61\u7259\u5854\u679c\u51cd\u602a": 61, "\u8c61\u7259\u5854\u6d3b\u93a7\u7532": 733, "\u8c61\u7259\u5854\u6b7b\u4ea1\u4e4b\u528d": 733, "\u8c61\u7259\u5854\u9583\u96fb\u7403": 730, "\u8c61\u7259\u5854\u5bc6\u5bc6": 737, "\u8c61\u7259\u5854\u9577\u8005": 36, "\u8c61\u7259\u5854\u9ed1\u9577\u8005": 36,
  "\u8c61\u7259\u5854\u5947\u7f8e\u62c9": 274, "\u8c61\u7259\u5854\u86c7\u5973": 586, "\u8c61\u7259\u5854\u9ed1\u9b54\u6cd5\u5e2b": 36, "\u8c61\u7259\u5854\u6b7b\u795e": 767, "\u8c61\u7259\u5854\u5f71\u9b54": 58, "\u8c61\u7259\u5854\u60e1\u9748": 58, "\u8c61\u7259\u5854\u5df4\u5217\u65af\u4e4b\u5f71": 424, "\u5361\u9b6f\u5854": 507,
  "\u54c8\u6c40\u4e4b\u5f71": 36, "\u8c61\u7259\u5854\u708e\u9b54\u7684\u5974\u96b8": 424, "\u8c61\u7259\u5854\u5c0f\u60e1\u9b54": 424, "\u8c61\u7259\u5854\u5df4\u98a8\u7279\u4e4b\u5f71": 68, "\u8c61\u7259\u5854\u7ffc\u9b54": 424, "\u8c61\u7259\u5854\u708e\u9b54\u4e4b\u5f71": 424, "\u8c61\u7259\u5854\u60e1\u9b54\u4e4b\u5f71": 424, "\u767d\u879e\u87fb\u7fa4": 196,
  "\u5de8\u5927\u767d\u879e\u87fb": 196, "\u5f37\u5316\u5de8\u87fb": 196, "\u5f37\u5316\u767d\u879e\u87fb\u7fa4": 196, "\u5de8\u5927\u7a81\u64ca\u879e\u87fb": 196, "\u5de8\u5927\u5f37\u5316\u767d\u879e\u87fb": 196, "\u5de8\u5927\u5b88\u8b77\u879e\u87fb": 196, "\u72c2\u91ce\u4e4b\u6bd2": 84, "\u72c2\u66b4\u8725\u8734\u4eba": 496,
  "\u72c2\u91ce\u6bd2\u7259": 84, "\u72c2\u91ce\u4e4b\u9b54": 84, "\u9ad8\u7b49\u8725\u8734\u4eba": 496, "\u85cd\u5c3e\u8725\u8734": 84, "\u5947\u7570\u9e1a\u9d61": 84, "\u85cf\u5bf6\u7bb1": 94, "\u6d77\u8cca\u9ab7\u9acf": 58, "\u91cd\u88dd\u8725\u8734\u4eba": 496, "\u6d77\u8cca\u9ab7\u9acf\u58eb\u5175": 58,
  "\u6d77\u8cca\u9ab7\u9acf\u5200\u624b": 58, "\u6d77\u8cca\u9ab7\u9acf\u9996\u9818": 58, "\u5fb7\u96f7\u514b": 58, "\u708e\u9b54": 424,
  "\u5de8\u5927\u725b\u4eba": 530, "\u66b4\u8d70\u5154": 84, "\u679c\u51cd\u602a": 61, "\u91cd\u88dd\u6b50\u59c6": 105, "\u9ed1\u6697\u5996\u7cbe\u904b\u9001\u54e1": 460,   
};


const MOB_ATTACK_SFX = {
  "\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b": 1041, "\u4e0d\u6ec5\u7684\u5deb\u5996": 917, "\u4e9e\u529b\u5b89": 263, "\u50b2\u6162\u7684\u6f54\u5c3c\u65af\u5973\u738b": 983, "\u514b\u7279": 1127, "\u51b0\u4e4b\u5973\u738b\u4f8d\u5973": 740, "\u51b0\u4e4b\u5973\u738b": 740, "\u51b0\u9b54": 3556, "\u51b7\u9177\u7684\u827e\u8389\u7d72": 1047,
  "\u5361\u53f8\u7279": 104, "\u5361\u53f8\u7279\u738b": 104, "\u5361\u745e": 86, "\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u58eb\u5175": 698, "\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u5c07\u8ecd": 690, "\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u6cd5\u5e2b": 1132, "\u53d7\u8a5b\u5492\u7684\u99b4\u7378\u5e2b": 1191, "\u53e4\u4ee3\u5de8\u4eba": 1218,
  "\u54c8\u58eb\u5947": 773, "\u54c8\u6c40\u4e4b\u5f71": 1278, "\u559a\u7378\u5e2b": 1273, "\u571f\u7cbe\u9748\u738b": 962, "\u5730\u4e4b\u7259": 883, "\u5730\u5143\u7d20\u5b88\u8b77\u8005": 875, "\u5730\u7344\u5974\u96b8": 862, "\u5730\u7344\u7684\u9ed1\u8c79": 1053,
  "\u5730\u9748\u4e4b\u4e3b": 875, "\u58ae\u843d": 1374, "\u58ae\u843d\u7684\u53f8\u796d(\u4e00\u968e)": 1402, "\u58ae\u843d\u7684\u53f8\u796d(\u4e09\u968e)": 1396, "\u58ae\u843d\u7684\u53f8\u796d(\u4e8c\u968e)": 1406, "\u58ae\u843d\u7684\u53f8\u796d(\u4e94\u968e)": 1064, "\u58ae\u843d\u7684\u53f8\u796d(\u56db\u968e)": 1411, "\u58b3\u5893\u5b88\u8b77\u8005": 1415,
  "\u58b3\u5893\u5b88\u8b77\u8005\u6cd5\u5e2b": 1415, "\u58b3\u5893\u5b88\u8b77\u8005\u9a0e\u58eb": 1415, "\u5922\u5e7b\u4e4b\u5cf6\u5730\u7cbe\u9748\u738b": 962, "\u5922\u5e7b\u4e4b\u5cf6\u5927\u9b3c\u706b": 980, "\u5922\u5e7b\u4e4b\u5cf6\u66b4\u8d70\u5154": 977, "\u5922\u5e7b\u4e4b\u5cf6\u6bba\u4eba\u8702": 1013, "\u5922\u5e7b\u4e4b\u5cf6\u93a7\u7532\u5b88\u885b": 1010, "\u5922\u5e7b\u4e4b\u5cf6\u9583\u96fb\u7403": 956,
  "\u5922\u5e7b\u4e4b\u5cf6\u98a8\u7cbe\u9748\u738b": 974, "\u5922\u5e7b\u4e4b\u5cf6\u9b3c\u706b": 980, "\u5922\u9b58": 872, "\u5947\u7570\u9e1a\u9d61": 1482, "\u5996\u9b54": 249, "\u5996\u9b54\u5de1\u5b88": 249, "\u5996\u9b54\u9b25\u58eb": 249, "\u5b89\u5854\u745e\u65af": 445,
  "\u5c0f\u5e7b\u8c61\u773c\u9b54": 993, "\u5de8\u4eba": 1217, "\u5de8\u4eba\u6230\u58eb": 1217, "\u5de8\u4eba\u9577\u8001": 1217, "\u5de8\u5927\u58b3\u5893\u5b88\u8b77\u8005": 1415, "\u5deb\u5e2b": 34, "\u5df4\u5217\u65af": 66, "\u5df4\u62c9\u5361\u65af": 669,
  "\u5df4\u98a8\u7279": 66, "\u5f37\u76dc": 778, "\u5f37\u76dc\u982d\u76ee": 786, "\u6050\u6016\u5922\u9b58": 872, "\u6050\u6016\u7684\u6bad\u5c4d\u738b": 989, "\u6050\u6016\u7684\u92fc\u9435\u9ad8\u5d19": 768, "\u60e1\u9b54": 422, "\u62c9\u65af\u5854\u5df4\u5fb7\u5b88\u9580\u4eba": 1096,
  "\u62c9\u65af\u5854\u5df4\u5fb7\u99b4\u7378\u5e2b": 1161, "\u6697\u9ed1\u706b\u7130\u5f13\u7bad\u624b": 665, "\u6697\u9ed1\u840a\u80af": 248, "\u6697\u9ed1\u9ed1\u9a0e\u58eb": 1127, "\u66fc\u6ce2\u5154": 977, "\u6728\u4e43\u4f0a\u738b": 1041, "\u6797\u5fb7\u62dc\u723e": 928, "\u683c\u5229\u82ac": 503,
  "\u6885\u675c\u838e": 923, "\u6b50\u59c6": 1240, "\u6b50\u59c6\u6230\u58eb": 1240, "\u6b50\u59c6\u6c11\u5175": 1240, "\u6b50\u59c6\u88dd\u7532\u5175": 1217, "\u6b50\u718a": 290, "\u6b7b\u4ea1": 1050, "\u6b7b\u4ea1\u4e4b\u528d": 900,
  "\u6b7b\u4ea1\u7684\u53f8\u796d(\u5df4\u98a8\u7279)": 1068, "\u6b7b\u4ea1\u7684\u53f8\u796d(\u601d\u514b\u5df4)": 1068, "\u6b7b\u4ea1\u7684\u6bad\u5c4d\u738b": 989, "\u6b7b\u4ea1\u9a0e\u58eb": 86, "\u6b7b\u795e": 1050, "\u6c34\u4e4b\u7259": 887, "\u6c34\u5143\u7d20\u5b88\u8b77\u8005": 879, "\u6c61\u67d3\u7684\u6f58": 158,
  "\u6cd5\u5229\u6602": 538, "\u6df1\u6df5\u4e4b\u4e3b": 422, "\u6df1\u6df5\u5730\u9748": 875, "\u6df1\u6df5\u5f13\u7bad\u624b": 11, "\u6df1\u6df5\u6c34\u9748": 879, "\u6df1\u6df5\u706b\u9748": 877, "\u6df1\u6df5\u98a8\u9748": 881, "\u6df1\u6df5\u98df\u5c4d\u9b3c": 403,
  "\u6df7\u6c8c\u7684\u53f8\u796d(\u91ce\u7378)": 1059, "\u6df7\u6c8c\u7684\u53f8\u796d(\u98db\u7ffc)": 1059, "\u706b\u4e4b\u7259": 885, "\u706b\u5143\u7d20\u5b88\u8b77\u8005": 877, "\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)": 66, "\u706b\u7130\u5f13\u7bad\u624b": 665, "\u706b\u9748\u4e4b\u4e3b": 877, "\u708e\u9b54\u7684\u5c0f\u60e1\u9b54": 862,
  "\u708e\u9b54\u7684\u5df4\u5217\u65af": 66, "\u708e\u9b54\u7684\u5df4\u98a8\u7279": 66, "\u708e\u9b54\u7684\u601d\u514b\u5df4\u5973\u7687": 268, "\u708e\u9b54\u7684\u60e1\u9b54": 422, "\u7194\u5ca9\u9ad8\u5d19": 640, "\u72b0\u72f3": 1235, "\u72c2\u66b4\u7684\u6b50\u59c6": 1240, "\u72c2\u66b4\u7684\u6b50\u59c6\u88dd\u7532\u5175": 1217,
  "\u72c2\u66b4\u8725\u8734\u4eba": 1434, "\u7368\u773c\u5de8\u4eba": 434, "\u7368\u89d2\u7378": 1018, "\u7518\u5730\u5996\u9b54": 249, "\u7f85\u5b5a\u5996\u9b54": 249, "\u827e\u723e\u6469\u58eb\u5175": 698, "\u827e\u723e\u6469\u5c07\u8ecd": 690, "\u827e\u8389\u7d72": 1047,
  "\u840a\u80af": 248, "\u85cd\u5c3e\u8725\u8734": 1486, "\u897f\u65af": 763, "\u8c61\u7259\u5854\u5df4\u5217\u65af\u4e4b\u5f71": 66, "\u8c61\u7259\u5854\u5df4\u98a8\u7279\u4e4b\u5f71": 66, "\u8c61\u7259\u5854\u60e1\u9b54\u4e4b\u5f71": 422, "\u8c61\u7259\u5854\u679c\u51cd\u602a": 908, "\u8c61\u7259\u5854\u6b7b\u4ea1\u4e4b\u528d": 900,
  "\u8c61\u7259\u5854\u6b7b\u795e": 1050, "\u8c61\u7259\u5854\u7ffc\u9b54": 799, "\u8c61\u7259\u5854\u92fc\u9435\u9ad8\u5d19": 768, "\u8c61\u7259\u5854\u9583\u96fb\u7403": 956, "\u8c61\u7259\u5854\u9ed1\u9b54\u6cd5\u5e2b": 1132, "\u907a\u5fd8\u4e4b\u5cf6\u4e9e\u529b\u5b89": 263, "\u907a\u5fd8\u4e4b\u5cf6\u5361\u53f8\u7279": 104, "\u907a\u5fd8\u4e4b\u5cf6\u5361\u53f8\u7279\u738b": 104,
  "\u907a\u5fd8\u4e4b\u5cf6\u683c\u5229\u82ac": 503, "\u907a\u5fd8\u4e4b\u5cf6\u6b50\u718a": 290, "\u907a\u5fd8\u4e4b\u5cf6\u7368\u773c\u5de8\u4eba": 434, "\u907a\u5fd8\u4e4b\u5cf6\u840a\u80af": 248, "\u907a\u5fd8\u4e4b\u5cf6\u963f\u9b6f\u5df4": 275, "\u907a\u5fd8\u4e4b\u5cf6\u9ed1\u6697\u7cbe\u9748": 491, "\u90a3\u9b6f\u52a0\u5996\u9b54": 249, "\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e": 1050,
  "\u90fd\u9054\u746a\u62c9\u5996\u9b54": 249, "\u91cd\u88dd\u6b50\u59c6\u6230\u58eb": 1217, "\u91cd\u88dd\u8725\u8734\u4eba": 1437, "\u91d1\u5c6c\u8708\u86a3": 1246, "\u92fc\u9435\u9ad8\u5d19": 768, "\u95c7\u4e4b\u7cbe\u9748": 1083, "\u95c7\u7cbe\u9748\u738b": 1099, "\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7": 1044,
  "\u963f\u5410\u5df4\u5996\u9b54": 249, "\u963f\u9b6f\u5df4": 275, "\u96ea\u4eba": 748, "\u98a8\u4e4b\u7259": 889, "\u98a8\u5143\u7d20\u5b88\u8b77\u8005": 881, "\u98a8\u7cbe\u9748\u738b": 974, "\u98a8\u9748\u4e4b\u4e3b": 881, "\u99b4\u7378\u5e2b": 1191,
  "\u9a0e\u58eb\u8303\u5fb7": 1044, "\u9aa8\u9f8d": 790, "\u9b42\u9a0e\u58eb": 86, "\u9b54\u65cf\u6697\u6bba\u5718": 422, "\u9b54\u718a": 1077, "\u9b54\u72fc": 793, "\u9b54\u7378\u8ecd\u738b\u5df4\u862d\u5361": 1285, "\u6cd5\u4ee4\u8ecd\u738b\u857e\u96c5": 3563, "\u9b54\u8759\u8760": 1180,
  "\u9ed1\u6697\u5996\u7cbe\u58eb\u5175": 1096, "\u9ed1\u6697\u5996\u7cbe\u5c07\u8ecd": 1080, "\u9ed1\u6697\u5996\u7cbe\u5de1\u5b88": 783, "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u528d)": 1096, "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u5341\u5b57\u5f13)": 783, "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u5f13)": 783, "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u6cd5\u5e2b)": 1030, "\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u96d9\u624b\u528d)": 1096,
  "\u9ed1\u6697\u5996\u7cbe\u6cd5\u5e2b": 1148, "\u9ed1\u6697\u5996\u7cbe\u76dc\u8cca": 903, "\u9ed1\u6697\u5996\u7cbe\u8b66\u885b(\u5341\u5b57\u5f13)": 783, "\u9ed1\u6697\u5996\u7cbe\u8b66\u885b(\u77db)": 1169, "\u9ed1\u6697\u5996\u7cbe\u9b54\u6cd5\u5b78\u5f92": 1030, "\u9ed1\u6697\u68f2\u6797\u8005": 1204, "\u9ed1\u6697\u7cbe\u9748": 491, "\u9ed1\u6697\u7cbe\u9748\u4f7f": 1086,
  "\u9ed1\u6cd5\u5e2b": 1132,
};



const MOB_ATTACK_ALIAS = { "\u5361\u9b6f\u5854": "\u98a8\u7cbe\u9748\u738b", "\u5361\u745e": "\u6b7b\u4ea1\u9a0e\u58eb" };   

Object.assign(MOB_HURT_SFX, { "\u88ab\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af": 226, "\u88ab\u4fb5\u8755\u7684\u72c2\u6012\u5b89\u5854\u745e\u65af": 226, "\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af": 226, "\u5927\u5730\u8352\u9f8d": 278,
    "\u5580\u746a\u5357": 770, "\u5580\u746a\u7130": 723, "\u5580\u746a\u5357\u738b": 642, "\u5580\u746a\u7130\u738b": 770, "\u5580\u746a\u738b": 770 });
Object.assign(MOB_KILL_SFX, { "\u88ab\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af": 258, "\u88ab\u4fb5\u8755\u7684\u72c2\u6012\u5b89\u5854\u745e\u65af": 258, "\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af": 258, "\u5927\u5730\u8352\u9f8d": 274,
    "\u5580\u746a\u5357": 772, "\u5580\u746a\u7130": 724, "\u5580\u746a\u5357\u738b": 643, "\u5580\u746a\u7130\u738b": 772, "\u5580\u746a\u738b": 772 });
Object.assign(MOB_ATTACK_SFX, { "\u88ab\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af": 445, "\u88ab\u4fb5\u8755\u7684\u72c2\u6012\u5b89\u5854\u745e\u65af": 445, "\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af": 445,
    "\u5580\u746a\u5357\u738b": 640, "\u5580\u746a\u738b": 768 });

const MOB_ATTACK_SWING = { "\u6b7b\u4ea1\u9a0e\u58eb": 248, "\u5361\u745e": 248 };   

["\u9577\u8001", "\u5deb\u5e2b", "\u897f\u746a", "\u9ed1\u9577\u8005", "\u5361\u58eb\u67cf", "\u99ac\u5eab\u723e", "\u5df4\u571f\u745f", "\u706b\u7130\u4e4b\u9b54\u6cd5\u5e2b", "\u54c8\u6c40\u4e4b\u5f71"].forEach(function (n) {
    MOB_ATTACK_SFX[n] = 81; MOB_HURT_SFX[n] = 79; MOB_KILL_SFX[n] = 80;
});

MOB_ATTACK_SFX["\u9577\u8001\uff0e\u742a\u5a1c"] = 3580;


const MOB_SKILL_SFX = {
  "\u51b0\u4e4b\u5973\u738b": 761, "\u51b0\u9b54": 3559, "\u6b7b\u4ea1\u9a0e\u58eb": 91, "\u9577\u8001\uff0e\u742a\u5a1c": 3582, "\u6cd5\u4ee4\u8ecd\u738b\u857e\u96c5": 3564,
};

[
  ["\u63d0\u5361\u723e\u6770\u5f17\u96f7\u5eab(\u96c4)", 988, 4977, 4995, 4978], ["\u63d0\u5361\u723e\u6770\u5f17\u96f7\u5eab(\u96cc)", 988, 4977, 4995, 4978],
  ["\u63d0\u5361\u723e\u827e\u5eab\u5361\u4f0a\u62c9(\u85cd)", 586, null, 615, 4925], ["\u63d0\u5361\u723e\u827e\u5eab\u5361\u4f0a\u62c9(\u9ec3)", 586, null, 615, 4925],
  ["\u63d0\u5361\u723e\u827e\u5eab\u5df4\u62c9", 4913, null, 4915, 4917], ["\u63d0\u5361\u723e\u827e\u5eab\u5df4\u62c9(\u7d05)", 4913, null, 4915, 4917],
  ["\u63d0\u5361\u723e\u827e\u5eab\u5c24\u5361(\u85cd)", 4936, null, 4939, 4938], ["\u63d0\u5361\u723e\u827e\u5eab\u5c24\u5361(\u767d)", 4936, null, 4939, 4938],
  ["\u63d0\u5361\u723e\u85a9\u5fb7\u63d0\u6b50(\u85cd)", 4931, null, 4932, 4933], ["\u63d0\u5361\u723e\u85a9\u5fb7\u63d0\u6b50(\u9ec3)", 4931, null, 4932, 4933],
  ["\u63d0\u5361\u723e\u827e\u5eab\u827e\u6258", 4919, null, 4921, 4918], ["\u63d0\u5361\u723e\u827e\u5eab\u827e\u6258(\u67af\u7aed)", 4919, null, 4921, 4918],
  ["\u63d0\u5361\u723e\u85a9\u5fb7\u53f8\u5361(\u7d2b)", 4910, null, 4912, 4924], ["\u63d0\u5361\u723e\u85a9\u5fb7\u53f8\u5361(\u7d05)", 4910, null, 4912, 4924],
  ["\u63d0\u5361\u723e\u85a9\u5fb7\u6ce5\u5076", 4910, null, 4944, 4924], ["\u63d0\u5361\u723e\u85a9\u5fb7\u6ce5\u5076(\u9ed1)", 4910, null, 4944, 4924],
  ["\u63d0\u5361\u723e\u827e\u5eab\u963f\u8332\u7279", 4910, null, 4944, 4924], ["\u63d0\u5361\u723e\u827e\u5eab\u963f\u8332\u7279(\u9ec3)", 4910, null, 4944, 4924],
].forEach(function (r) {
    MOB_ATTACK_SFX[r[0]] = r[1];
    if (r[2] != null) MOB_SKILL_SFX[r[0]] = r[2];
    MOB_HURT_SFX[r[0]] = r[3];
    MOB_KILL_SFX[r[0]] = r[4];
});

[
  ["\u5409\u723e\u5854\u65af", 1992, 1993, 1995, 1994],
  ["\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af", 86, 91, 88, 89],
].forEach(function (r) {
    MOB_ATTACK_SFX[r[0]] = r[1]; MOB_SKILL_SFX[r[0]] = r[2]; MOB_HURT_SFX[r[0]] = r[3]; MOB_KILL_SFX[r[0]] = r[4];
});
MOB_ATTACK_SWING["\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af"] = 248;





const MORPH_SKILL_SFX = {};
[
  ["\u771f\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af", 86, 91, 88, 89],
  ["\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58eb",       86, 91, 88, 89],
].forEach(function (r) {
    MOB_ATTACK_SFX[r[0]] = r[1]; MORPH_SKILL_SFX[r[0]] = r[2]; MOB_HURT_SFX[r[0]] = r[3]; MOB_KILL_SFX[r[0]] = r[4];
    MOB_ATTACK_SWING[r[0]] = 248;
});


[
  ["\u55da\u91dc",               7612, 7611, 7613], ["\u61a4\u6012\u7684\u55da\u91dc",         7612, 7611, 7613],
  ["\u938c\u9f2c",               7621, 7622, 7620], ["\u938c\u9f2c\u9577\u5144",           7621, 7622, 7620],
  ["\u8f46\u8f64\u9996",             7617, 7615, 7616], ["\u5510\u5098\u5c0f\u50e7",           7402, 7404, 7403],
  ["\u725b\u9b3c\u4e4b\u5b50",            231,  229,  230], ["\u6cb3\u7ae5",               7607, 7608, 7609],
  ["\u8d64\u9b3c",               7639, 7640, 7643], ["\u9752\u9b3c",               7639, 7640, 7643],
  ["\u5929\u72d7",               7686, 7684, 7685], ["\u963f\u4fee\u7f85\u50cf",           7646, 7641, 7642],
  ["\u725b\u9b3c",               6014, 6016, 5996], ["\u5de8\u5927\u9ab7\u9acf",           7680, 7681, 7682],
  ["\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u7389\u85fb", 5943, 5946, null], ["\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u4e5d\u5c3e", 5636, 5655, null],
  ["\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u6bba\u751f\u77f3", 5651, 7641, 7136],
].forEach(function (r) {
    MOB_ATTACK_SFX[r[0]] = r[1];
    MOB_HURT_SFX[r[0]] = r[2];
    if (r[3] != null) MOB_KILL_SFX[r[0]] = r[3];
});

["\u83ab\u59ae\u4e9e", "\u725b\u9b3c\u4e4b\u5b50"].forEach(function (n) {
    MOB_ATTACK_SFX[n] = 231; MOB_HURT_SFX[n] = 229; MOB_KILL_SFX[n] = 230;
});


MOB_HURT_SFX["\u9d7a"] = 168; MOB_KILL_SFX["\u9d7a"] = 173;
MOB_ATTACK_SFX["\u9ed1\u864e"] = 520; MOB_ATTACK_SFX["\u9d7a"] = 520;
var _sfxDynTried = {}, _mobHurtLast = 0, _spellCastLast = 0, _killLast = 0, _mobAtkLast = 0, _mobSkillLast = 0;
var _mobAtkKeysByLen = null, _mobAtkResolveCache = {};
function _mobAtkSfxNum(name) {   
    if (name == null) return undefined;
    if (Object.prototype.hasOwnProperty.call(_mobAtkResolveCache, name)) return _mobAtkResolveCache[name];
    var v = MOB_ATTACK_SFX[name];
    if (v === undefined) { var alias = MOB_ATTACK_ALIAS[name]; if (alias) v = MOB_ATTACK_SFX[alias]; }
    if (v === undefined) {   
        if (!_mobAtkKeysByLen) _mobAtkKeysByLen = Object.keys(MOB_ATTACK_SFX).sort(function (a, b) { return b.length - a.length; });
        for (var i = 0; i < _mobAtkKeysByLen.length; i++) { var k = _mobAtkKeysByLen[i]; if (k.length >= 2 && k !== name && name.indexOf(k) >= 0) { v = MOB_ATTACK_SFX[k]; break; } }
    }
    _mobAtkResolveCache[name] = v;
    return v;
}
function _sfxPlayPool(poolKey, vol) {   
    if (typeof catchupActive === 'function' && catchupActive()) return false;
    var arr = _sfxPool[poolKey]; if (!arr || !arr.length) return false;
    try {
        var idx = _sfxIdx[poolKey] || 0; var a = arr[idx % arr.length]; _sfxIdx[poolKey] = idx + 1;
        a.volume = Math.max(0, Math.min(1, (vol || 0.5) * (_sfxCfg.vol / 100)));
        try { a.currentTime = 0; } catch (e) {}
        var p = a.play(); if (p && p.catch) p.catch(function () {});
        return true;
    } catch (e) { return false; }
}
function _sfxDynLoad(poolKey, file, pool) { if (typeof catchupActive === 'function' && catchupActive()) return; if (_sfxDynTried[poolKey]) return; _sfxDynTried[poolKey] = true; _sfxTryLoad(poolKey, { file: file || poolKey, pool: pool }); }





const MOB_SFX_ORIG = {"\u4e0d\u5e78\u7684\u591a\u773c\u602a":[[295],287], "\u4e0d\u5e78\u7684\u5bc6\u5bc6":[[735],737], "\u4e0d\u5e78\u7684\u601d\u514b\u5df4":[[282],283], "\u4e0d\u5e78\u7684\u6b7b\u4ea1\u4e4b\u528d":[[944],945], "\u4e0d\u5e78\u7684\u9b54\u72fc":[[946],795], "\u4e0d\u6b7b\u65cf\u80cc\u53db\u8005":[[765],767], "\u4e0d\u6b7b\u7684\u827e\u723e\u6469\u5c07\u8ecd":[[692],693], "\u4e0d\u6b7b\u7684\u827e\u723e\u6469\u9b54\u6cd5\u5e2b":[[79],80], "\u4e0d\u6b7b\u7684\u98df\u5c4d\u9b3c":[[72],73], "\u4e0d\u6ec5\u7684\u9ab7\u9acf\u5f13\u7bad\u624b":[[57],58], "\u4f2f\u7235\u7684\u89aa\u885b\u968a":[[1638, 1639],1637], "\u50ad\u5175\u968a\u9577\uff0e\u9ea5\u5e15\u65af\u6258":[[1769, 1770],1774], "\u50b2\u6162\u7684\u601d\u514b\u5df4\u5973\u7687":[[282],283], "\u50b2\u6162\u7684\u963f\u897f\u5854\u57fa\u5967":[[650],651], "\u51a5\u6cd5\u5718\u9577\uff0e\u53ef\u5229\u6ce2\u65af":[[1769, 1770],1774], "\u51b7\u51bd\u7684 \u51b0\u4eba":[[727],730], "\u51b7\u51bd\u7684 \u51b0\u77f3\u9ad8\u5d19":[[723],724], "\u51b7\u51bd\u7684 \u6bd2\u880d":[[216],217], "\u526f\u795e\u5b98\uff0e\u5361\u5c71\u5fb7\u62c9":[[1868],1871], "\u534a\u9b5a\u4eba":[[3816, 3817],3819], "\u534a\u9b5a\u4eba\u9996\u9818":[[3816, 3817],3819], "\u5361\u58eb\u4f2f":[[79],80], "\u5361\u666e":[[4047, 4048, 4049, 4050],4052], "\u53cd\u738b\u80af\u6069":[[915],858], "\u53d7\u8a5b\u5492\u7684 \u6885\u675c\u838e":[[924],925], "\u53d7\u8a5b\u5492\u7684 \u6c34\u7cbe\u9748\u738b":[[955],972], "\u53d7\u8a5b\u5492\u7684\u5deb\u5973\u838e\u723e":[[3605, 3606, 3603, 3604],3607], "\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u6cd5\u5e2b":[[1478, 3859, 3860],3861], "\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u9a0e\u58eb":[[3883, 3884],3885], "\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u9b25\u58eb":[[3524, 3873, 3874],3875], "\u53db\u5f92 \u9577\u8005":[[35],36], "\u5438\u8840\u9b3c":[[1006],1000], "\u54c8\u8499\u5c07\u8ecd\u7684\u6028\u9748":[[4415, 4416, 4458, 4459],4460], "\u54e8\u5175":[[916],865], "\u571f\u4e4b\u5b88\u8b77\u8005":[[3675, 3676, 3673, 3674],3678], "\u571f\u4e4b\u7cbe\u9748":[[953],884], "\u5730\u5e95\u4f0a\u840a\u514b\u9813":[[617],551], "\u5730\u5e95\u591a\u773c\u602a":[[295],287], "\u5730\u5e95\u5de8\u738b\u87f2":[[1249],1252], "\u5730\u5e95\u5de8\u738b\u9f9c":[[627],600], "\u5730\u5e95\u86c7\u880d":[[216],217], "\u5730\u5e95\u8725\u8734\u4eba":[[494],1443], "\u5730\u5e95\u87f9\u4eba":[[625],606], "\u5730\u5e95\u9b54\u880d":[[216],217], "\u5730\u7344\u7684\u5e7c\u9f8d":[[940],868], "\u5730\u7344\u7684\u92fc\u9435\u9ad8\u5d19":[[770, 771],772], "\u5730\u7344\u7684\u9aa8\u9f8d":[[937],792], "\u5730\u7344\u7684\u9b54\u6cd5\u5e2b":[[79],80], "\u5730\u9f8d\u7684\u83ab\u59ae\u4e9e":[[229],230], "\u5854\u6d1b\u65af\u4f2f\u7235":[[3550, 4121, 4122],4124], "\u58eb\u5175\u7684\u6028\u9748":[[4415, 4416],4419], "\u5927\u738b\u70cf\u8cca":[[3847, 3848],3850], "\u5996\u9b54\u90e8\u843d\u7684\u5927\u9577\u8005":[[35],36], "\u5b89\u52a0\u65af":[[3708, 3709],3713], "\u5b89\u666e":[[298],299], "\u5c01\u5370\u7684\u6d85\u9ed8\u897f\u65af":[[765],767], "\u5c0f\u5b89\u52a0\u65af":[[3720, 3721, 3718, 3719],3722], "\u5c0f\u5df4\u85a9\u65af":[[3767],null], "\u5c0f\u72c4\u9ad8":[[3698, 3699, 3696, 3697],3700], "\u5c0f\u7375\u72ac":[[169],172], "\u5c4d\u9b42\u7684\u66fc\u5b5f":[[3549, 4092, 4093],4095], "\u5de1\u908f\u5175 1":[[916],865], "\u5de1\u908f\u5175 2":[[916],865], "\u5de1\u908f\u5175 3":[[916],865], "\u5de1\u908f\u5175 4":[[916],865], "\u5de1\u908f\u5175 5":[[916],865], "\u5de1\u908f\u5175 6":[[916],865], "\u5de1\u908f\u5175 7":[[916],865], "\u5de1\u908f\u5175 8":[[916],865], "\u5de1\u908f\u5175 9":[[916],865], "\u5de8\u5927\u8708\u86a3":[[4022, 4023, 4024, 4025],4027], "\u5de8\u65a7\u725b\u4eba":[[519],530], "\u5de8\u9f20":[[3109, 3110, 3107, 3108],3114], "\u5deb\u5996":[[920],921], "\u5df4\u85a9\u65af":[[3755, 3756],null], "\u5df4\u8c9d\u591a":[[4238, 4239],4241], "\u5e7b\u8c61\u773c\u9b54":[[1005],996], "\u5eab\u66fc":[[3137, 3138, 3135, 3136],3145], "\u5f31\u5316\u4e9e\u529b\u5b89":[[261],262], "\u5f31\u5316\u5361\u53f8\u7279":[[106],105], "\u5f31\u5316\u5361\u53f8\u7279\u738b":[[106],105], "\u5f31\u5316\u54c8\u7dad":[[244],245], "\u5f31\u5316\u590f\u6d1b\u4f2f":[[55],56], "\u5f31\u5316\u591a\u7f85":[[254],256], "\u5f31\u5316\u5de8\u5927\u9c77\u9b5a":[[629],554], "\u5f31\u5316\u683c\u5229\u82ac":[[3364, 3365],3369], "\u5f31\u5316\u6b50\u5409":[[195],191], "\u5f31\u5316\u6b50\u718a":[[291],293], "\u5f31\u5316\u718a":[[688],689], "\u5f31\u5316\u840a\u80af":[[70],71], "\u5f31\u5316\u90aa\u60e1\u8725\u8734":[[223],219], "\u5f31\u5316\u9ab7\u9acf\u795e\u5c04\u624b":[[57],58], "\u5f31\u5316\u9ab7\u9acf\u8b66\u885b":[[57],58], "\u5f31\u5316\u9ab7\u9acf\u9b25\u58eb":[[57],58], "\u5f31\u5316\u9c77\u9b5a":[[629],554], "\u5f31\u5316\u9ed1\u9a0e\u58eb":[[26],27], "\u5f31\u5316\u9f20\u4eba":[[614],560], "\u5fb7\u96f7\u514b\u7684\u9748\u9b42":[[1478],1476], "\u6050\u6016\u7684\u5922\u9b58":[[941],874], "\u6050\u6016\u7684\u5b89\u5854\u745e\u65af":[[],451], "\u6050\u6016\u7684\u5c0f\u60e1\u9b54":[[916],865], "\u6050\u6016\u7684\u6797\u5fb7\u62dc\u723e":[[],935], "\u60e1\u9748":[[953],1085], "\u60e1\u9748\u53ec\u559a\u7269":[[953],1085], "\u60e1\u9748\u5b88\u9580\u4eba":[[44],45], "\u62c9\u65af\u5854\u5df4\u5fb7\u89aa\u885b\u968a":[[1725, 1726],1732], "\u62c9\u65af\u5854\u5df4\u5fb7\u8abf\u6559\u5e2b":[[1276],1277], "\u6383\u9664\u87fb":[[213],196], "\u6697\u6bba\u5718\u9577\uff0e\u5e03\u96f7\u54f2":[[1749, 1750],1753], "\u66fc\u5b5f":[[3549, 4092, 4093],4095], "\u67ef\u5229":[[174],177], "\u68ee\u6797\u8001\u864e":[[3337, 3338],3340], "\u6a39\u7cbe":[[1621, 1620],1619], "\u6b6a\u66f2\u7684\u4e9e\u529b\u5b89":[[261],262], "\u6b6a\u66f2\u7684\u5947\u7f8e\u62c9":[[942],861], "\u6b6a\u66f2\u7684\u6885\u675c\u838e":[[924],925], "\u6b6a\u66f2\u7684\u694a\u679c\u91cc\u6069":[[55],56], "\u6b6a\u66f2\u7684\u6f54\u5c3c\u65af\u5973\u738b":[[1007],986], "\u6b6a\u66f2\u7684\u86c7\u5973":[[626],589], "\u6b7b\u4ea1\u7684\u4eba\u5f62\u6bad\u5c4d":[[72],73], "\u6b7b\u4ea1\u7684\u53f2\u5df4\u6258":[[57],58], "\u6b7b\u4ea1\u7684\u53f8\u796d":[[1073],1072], "\u6b7b\u4ea1\u7684\u9ab7\u9acf\u65a7\u624b":[[57],58], "\u6b7b\u4ea1\u7684\u9ab7\u9acf\u795e\u5c04\u624b":[[57],58], "\u6b98\u5fcd\u7684\u51b0\u539f\u8001\u864e":[[746],747], "\u6b98\u5fcd\u7684\u70c8\u708e\u7378":[[646],647], "\u6b98\u5fcd\u7684\u827e\u8389\u7d72":[[1033],1049], "\u6b98\u5fcd\u7684\u840a\u80af":[[70],71], "\u6b98\u5fcd\u7684\u963f\u897f\u5854\u57fa\u5967":[[650],651], "\u6bad\u5c4d\u738b":[[1008],991], "\u6bd2\u6bba\u4eba\u8702":[[1023],1015], "\u6c34\u4e4b\u5b88\u8b77\u8005":[[3653, 3654, 3651, 3652],3656], "\u6c34\u4e4b\u7cbe\u9748":[[955],880], "\u6c61\u6fc1 \u5996\u9b54\u6230\u58eb":[[3913, 3914, 3911, 3912],3916], "\u6cd5\u5229\u6602\u7684\u4fe1\u5949\u8005":[[79],80], "\u6d63\u718a":[[1215],1367], "\u6d77\u5e95\u96a7\u9053\u7684\u602a\u624b":[[93],94], "\u6d77\u8cca\u8239\u9577 \u9ed1\u9b0d\u5b50\u96f7\u5fb7":[[1033],1284], "\u6df1\u6d77\u4f0a\u840a\u514b\u9813":[[617],551], "\u6df1\u6d77\u594e\u65af\u5766\u4fee":[[630],580], "\u6df1\u6d77\u5bc6\u5bc6":[[735],737], "\u6df1\u6d77\u5de8\u5927\u9c77\u9b5a":[[629],554], "\u6df1\u6d77\u5e0c\u723e\u9edb\u65af":[[622],592], "\u6df1\u6d77\u6bad\u5c4d":[[72],73], "\u6df1\u6d77\u7684\u9bca\u9b5a":[[623],594], "\u6df1\u6d77\u7a74\u5c45\u4eba":[[628],597], "\u6df1\u6d77\u87f9\u4eba":[[625],606], "\u6df1\u6d77\u98df\u5c4d\u9b3c":[[72],73], "\u6df1\u6d77\u9b5a":[[3793, 3794],3797], "\u6df1\u6df5\u4e4b\u82b1":[[1231, 1232],1234], "\u6df1\u6df5\u7684\u5927\u738b\u70cf\u8cca":[[3847, 3848],3850], "\u6df1\u7d05\u98db\u9f8d":[[1787, 1788],1792], "\u6f06\u9ed1\u7684\u5730\u7344\u72ac":[[3214, 3215],3218], "\u6f06\u9ed1\u7684\u98df\u4eba\u5996\u7cbe":[[75],76], "\u6f06\u9ed1\u7684\u98df\u4eba\u5996\u7cbe\u738b":[[75],76], "\u6f54\u5c3c\u65af\u5973\u738b":[[1007],986], "\u706b\u4e4b\u5b88\u8b77\u8005":[[3664, 3665, 3662, 3663],3667], "\u706b\u4e4b\u7cbe\u9748":[[954],886], "\u706b\u7130\u4e4b\u5f71":[[1981, 1982, 1979, 1980],null], "\u707d\u5384\u7684\u7ffc\u9f8d":[[3951, 3952, 3949, 3950],3954], "\u7279\u63d0\u65af":[[3524, 3521, 3522],3526], "\u72c4\u9ad8":[[3688, 3689, 3686, 3687],3691], "\u72d0\u72f8":[[3238],3241], "\u746a\u4f9d\u5974":[[1839, 1840, 4227, 4228],4230], "\u746a\u4f9d\u5974\u590f\u9580":[[4271, 4272],4274], "\u746a\u4f9d\u5974\u590f\u9580\u7684\u6d3b\u93a7\u7532":[[1738, 1739, 4318, 4319],4320], "\u746a\u4f9d\u5974\u590f\u9580\u7684\u7194\u5ca9\u9ad8\u5d19":[[4285, 4286],4288], "\u746a\u4f9d\u5974\u590f\u9580\u7684\u77f3\u982d\u9ad8\u5d19":[[1704, 4156, 4157],4159], "\u746a\u4f9d\u5974\u590f\u9580\u7684\u92fc\u9435\u9ad8\u5d19":[[1738, 1739, 4135, 4136],4138], "\u746a\u4f9d\u5974\u590f\u9580\u7684\u947d\u77f3\u9ad8\u5d19":[[1704, 4165, 4166],4167], "\u746a\u96c5":[[1759, 4310, 4311],4312], "\u7570\u8b8a \u4eba\u9b5a":[[616],583], "\u7570\u8b8a \u72fc\u4eba":[[70],71], "\u7570\u8b8a \u86c7\u5973":[[626],589], "\u7570\u8b8a \u8725\u8734\u4eba":[[494],1443], "\u7570\u8b8a \u87f9\u4eba":[[625],606], "\u7570\u8b8a\u840a\u80af":[[4103, 4104],4105], "\u76dc\u8cca\u5718\u9b54\u6cd5\u5e2b":[[79],80], "\u795e\u5b98\u9577\uff0e\u90a6\u59ae":[[1849, 1850],1857], "\u7a81\u64ca\u65c5\u9577\uff0e\u95c7\u9ed1\u528d\u58eb":[[1769, 1770],1774], "\u7cbe\u82f1\u9ed1\u9a0e\u58eb":[[26],27], "\u7ffc\u9b54":[[938],852], "\u7ffc\u9f8d":[[3951, 3952, 3949, 3950],3954], "\u8001\u864e":[[3337, 3338],3340], "\u8056\u4f2f\u7d0d\u72ac":[[167],171], "\u8150\u721b\u7684 \u4eba\u5f62\u6bad\u5c4d":[[72],73], "\u8150\u721b\u7684 \u6bad\u5c4d\u738b":[[1008],991], "\u8150\u721b\u7684 \u9ab7\u9acf\u5f13\u7bad\u624b":[[57],58], "\u8150\u721b\u7684 \u9ab7\u9acf\u65a7\u624b":[[57],58], "\u8150\u721b\u7684 \u9ab7\u9acf\u69cd\u5175":[[57],58], "\u8239\u8236\u4e4b\u5893\u6bad\u5c4d":[[3829, 3830, 3827, 3828],3831], "\u827e\u591a\u502b":[[296],289], "\u85cd\u54c8\u7dad":[[244],245], "\u8725\u8734\u4eba\u9b54\u6cd5\u5e2b":[[79],80], "\u8840\u523a\u5ba2":[[1713, 1714],1721], "\u8840\u8272\u8853\u5e2b":[[1839, 1840],1846], "\u888b\u9f20":[[4568, 4569],4570], "\u88ab\u62cb\u68c4\u7684\u9b54\u65cf":[[1964, 1965],1973], "\u89aa\u885b\u968a\u9577\uff0e\u51f1\u7279":[[1868],1871], "\u8a66\u7149\u7684\u54e5\u5e03\u6797":[[214],215], "\u8afe\u7d0d":[[3785, 3786],3788], "\u8b8a\u7570\u6d77\u661f":[[623],575], "\u8b8a\u7a2e\u5de8\u5927\u5175\u87fb":[[212],197], "\u8b8a\u7a2e\u5de8\u87fb\u5973\u7687":[[509],501], "\u8c6a\u52e2":[[3121, 3122],3128], "\u8c93":[[3320],3322], "\u8caa\u617e\u7684\u58eb\u5175":[[1643, 1644],1642], "\u8caa\u617e\u7684\u5f13\u7bad\u624b":[[1647, 1648],1646], "\u8caa\u617e\u7684\u6230\u58eb":[[1638, 1639],1637], "\u8caa\u617e\u7684\u675c\u8cd3\u72d7":[[1147],1112], "\u8caa\u617e\u7684\u6cd5\u5e2b":[[1657],1656], "\u8cfd\u83f2\u4e9e\u4e4b\u7f6a":[[282],283], "\u8fea\u54e5":[[1759, 3094, 3095],3100], "\u9054\u514b\u99ac\u52d2":[[79],80], "\u90aa\u60e1\u7684\u590f\u6d1b\u4f2f":[[55],56], "\u90aa\u60e1\u7684\u694a\u679c\u91cc\u6069":[[55],56], "\u90aa\u60e1\u7684\u98df\u4eba\u5996\u7cbe":[[75],76], "\u90aa\u60e1\u7684\u9ed1\u9a0e\u58eb":[[26],27], "\u91ce\u8c6c":[[410],409], "\u93c8\u939a\u725b\u4eba":[[519],530], "\u942e\u5200\u6b7b\u795e":[[1157],1158], "\u9577\u8005":[[35],36], "\u9583\u96fb\u7403":[[1021],958], "\u95c7\u5143\u7d20\u5b88\u8b77\u8005":[[1422, 1893, 1894],1897], "\u95c7\u9ed1\u68f2\u6797\u8005":[[1324],1325], "\u95c7\u9ed1\u6cd5\u5e2b":[[1033],1284], "\u963f\u5229\u6b50\u514b":[[1612],1613], "\u96b1\u85cf\u7684\u534a\u9b5a\u4eba":[[3816, 3817],3819], "\u96b1\u85cf\u7684\u6df1\u6d77\u7a74\u5c45\u4eba":[[628],597], "\u98a8\u4e4b\u5b88\u8b77\u8005":[[3642, 3643, 3640, 3641],3645], "\u98a8\u4e4b\u7cbe\u9748":[[],890], "\u98df\u8150\u7378":[[3591, 3592, 3593, 3594],3596], "\u9aa8\u9c3b\u9b5a":[[3805, 3806, 3803, 3804],3808], "\u9ad8\u9e97\u5e7c\u72ac":[[3384, 3385],3387], "\u9b54\u6cd5\u5718\u9577\uff0e\u5361\u52d2\u7c73\u723e":[[1849, 1850],1857], "\u9b54\u6cd5\u5e2b":[[79],80], "\u9b54\u7378\u5718\u9577\uff0e\u51f1\u5df4\u52d2":[[1769, 1770],1774], "\u9b54\u7378\u5e2b\u9577\uff0e\u8f9b\u514b\u840a":[[1849, 1850],1857], "\u9ed1\u6697\u5996\u7cbe\u8b66\u885b":[[1167],1168], "\u9ed1\u6697\u5b89\u7279":[[1267],1270], "\u9ed1\u6697\u738b\u5b50\u6234\u6b50\u65af":[[3208],3209], "\u9ed1\u6697\u7684\u601d\u514b\u5df4\u5973\u7687":[[282],283], "\u9ed1\u6697\u7684\u706b\u7130\u5f13\u7bad\u624b":[[676, 677],667], "\u9ed1\u6697\u7684\u706b\u7130\u6230\u58eb":[[676, 677],667], "\u9ed1\u6697\u7684\u9a0e\u58eb\u8303\u5fb7":[[1056],1046], "\u9ed1\u6697\u7684\u9ed1\u9a0e\u58eb":[[26],27], "\u9ed1\u6697\u76dc\u8cca":[[1175],1177], "\u9ed1\u8c79":[[946],1055], "\u9ed1\u9c57\u7684\u5e7c\u9f8d":[[940],868], "\u9f34\u9f20":[[1215],1214]};
var MOB_SFX_DENY_SUB = { "\u897f\u65af": 1, "\u6b7b\u4ea1": 1, "\u58ae\u843d": 1 };   
var MOB_SFX_KEYWORD = [   
    [/\u73a9\u5bb6/, '\u5f37\u76dc'], [/\u6bad\u5c4d/, '\u4eba\u5f62\u6bad\u5c4d'], [/\u9ab7\u9acf|\u9aa8|\u6028\u9748|\u60e1\u9748|\u5e7d\u9748|\u4ea1\u9748|\u4e0d\u6b7b|\u5b88\u5893/, '\u9ab7\u9acf'], [/\u725b\u4eba/, '\u5de8\u5927\u725b\u4eba'], [/\u9b5a\u4eba|\u4eba\u9b5a/, '\u4eba\u9b5a'],
    [/\u9df9|\u9ce5|\u683c\u5229\u82ac/, '\u683c\u5229\u82ac'], [/\u864e|\u8c79|\u7345/, '\u51b0\u539f\u8001\u864e'], [/\u72fc/, '\u72fc'], [/\u72d7|\u72ac/, '\u675c\u8cd3\u72d7'], [/\u718a|\u8c6c|\u725b|\u9e7f|\u99ac|\u7378$/, '\u718a'], [/\u9f20/, '\u9f20\u4eba'],
    [/\u9b5a|\u9c3b|\u70cf\u8cca|\u9bca|\u6d77\u661f/, '\u9bca\u9b5a'], [/\u8708\u86a3|\u87fb|\u5b89\u7279|\u87f2|\u7532/, '\u5de8\u87fb'], [/\u9f8d/, '\u98db\u9f8d'],
    [/\u7cbe\u9748|\u5143\u7d20/, '\u6c61\u67d3\u7684\u5730\u7cbe\u9748'], [/\u9ad8\u5d19|\u5ca9\u77f3|\u77f3\u50cf|\u77f3/, '\u77f3\u982d\u9ad8\u5d19'], [/\u4eba\u5076|\u7a3b\u8349|\u7d19/, '\u7d19\u4eba'],
    [/\u6a39|\u82b1|\u8349|\u5b62\u5b50|\u83c7/, '\u8611\u83c7'], [/\u9b54\u65cf|\u5be6\u9a57\u9ad4|\u60e1\u9b54/, '\u60e1\u9b54'], [/\u5bf6\u7bb1|treasure/i, '\u85cf\u5bf6\u7bb1'],
    [/\u6cd5\u5e2b|\u8853\u5e2b|\u795e\u5b98|\u5deb\u5973|\u53f8\u796d|\u5e2b\u9577|\u5492/, '\u5deb\u5e2b'],
    [/\u73a9\u5bb6|\u9a0e\u58eb|\u76dc\u8cca|\u5718\u9577|\u968a\u9577|\u89aa\u885b|\u58eb\u5175|\u6230\u58eb|\u5f13|\u523a\u5ba2|\u528d|\u5c07\u8ecd|\u4f2f\u7235|\u8239\u9577|\u65c5\u9577|\u8abf\u6559\u5e2b|\u80cc\u53db\u8005|\u8c6a\u52e2|\u5973\u5deb|\u738b\u5b50|\u516c\u4e3b|\u5b88\u9580\u4eba|\u4eba$/, '\u5f37\u76dc'],
];
var MOB_SFX_REGION_RACE = { '\u4e00\u822c': 1, '\u5176\u4ed6': 1, '\u5e95\u6bd4\u65af': 1, '\u63d0\u5361\u723e': 1, '\u62c9\u65af\u5854\u5df4\u5fb7': 1, '\u5580\u746a': 1, '\u5996\u602a': 1, '\u7570\u754c\u751f\u7269': 1, '\u4e9e\u4eba': 1, '\u661f\u4e4b\u5b88\u885b': 1, '\u4eba\u5f62': 1, '\u8840\u76df': 1, '\u88c2\u7e2b': 1, '\u56db\u8272': 1, '\u5e7b\u5f71': 1, '\u795e\u65cf': 1, '\u9b54\u6cd5\u751f\u7269': 1 };
var _mobSfxCache = { h: {}, k: {} }, _mobSfxKeysByLen = { h: null, k: null }, _mobRaceDef = { h: null, k: null }, _mobDbByName = null;
function _mobDbInfo(name) {
    if (!_mobDbByName) {
        _mobDbByName = {};
        try { var L = (typeof DB !== 'undefined' && DB.mobs) ? (Array.isArray(DB.mobs) ? DB.mobs : Object.values(DB.mobs)) : []; L.forEach(function (m) { if (m && m.n != null && !_mobDbByName[m.n]) _mobDbByName[m.n] = m; }); } catch (e) {}
    }
    return _mobDbByName[name] || null;
}
function _mobSfxNum(table, tag, mob) {
    var name = mob && mob.n; if (name == null) return undefined;
    var cache = _mobSfxCache[tag];
    if (Object.prototype.hasOwnProperty.call(cache, name)) return cache[name];
    var v = table[name];
    if (v === undefined && MOB_SFX_ORIG[name]) { var o = MOB_SFX_ORIG[name]; v = (tag === 'h') ? (o[0] && o[0].length ? (o[0].length === 1 ? o[0][0] : o[0]) : undefined) : (o[1] != null ? o[1] : undefined); }   
    if (v === undefined) {   
        var art = (mob && mob._giranArt) || ((typeof MOB_ANIM_ALIAS !== 'undefined' && MOB_ANIM_ALIAS[name]) || null);
        if (art && art !== name && table[art] !== undefined) v = table[art];
    }
    if (v === undefined) {   
        var pm = /[(\uff08]([^()\uff08\uff09]+)[)\uff09]/.exec(name);
        if (pm && table[pm[1]] !== undefined) v = table[pm[1]];
    }
    if (v === undefined) {   
        var keys = _mobSfxKeysByLen[tag] || (_mobSfxKeysByLen[tag] = Object.keys(table).sort(function (a, b) { return b.length - a.length; }));
        for (var i = 0; i < keys.length; i++) { var k = keys[i]; if (k.length >= 2 && !MOB_SFX_DENY_SUB[k] && name.indexOf(k) >= 0) { v = table[k]; break; } }
    }
    if (v === undefined) {   
        for (var j = 0; j < MOB_SFX_KEYWORD.length; j++) if (MOB_SFX_KEYWORD[j][0].test(name)) { v = table[MOB_SFX_KEYWORD[j][1]]; if (v !== undefined) break; }
    }
    var info = (v === undefined) ? (_mobDbInfo(name) || mob) : null;
    if (v === undefined && info && info.race && !MOB_SFX_REGION_RACE[info.race]) {   
        if (!_mobRaceDef[tag]) {
            var cnt = {}; _mobRaceDef[tag] = {};
            try { Object.keys(_mobDbByName || {}).forEach(function (n) { var m = _mobDbByName[n], x = table[n]; if (!m || !m.race || x === undefined) return; var c = cnt[m.race] || (cnt[m.race] = {}); c[x] = (c[x] || 0) + 1; }); } catch (e) {}
            Object.keys(cnt).forEach(function (r) { var best = null, bn = 0; Object.keys(cnt[r]).forEach(function (x) { if (cnt[r][x] > bn) { bn = cnt[r][x]; best = +x; } }); if (best != null) _mobRaceDef[tag][r] = best; });
        }
        v = _mobRaceDef[tag][info.race];
    }
    if (v === undefined) v = table[((info && info.s) || mob.s) === 'L' ? '\u718a' : '\u5f37\u76dc'];   
    cache[name] = v;
    return v;
}
function _sfxPick(n) { return Array.isArray(n) ? n[(Math.random() * n.length) | 0] : n; }
function _sfxIsMobile() { try { return !!(document.body && document.body.classList.contains('m-mobile')) || (typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches); } catch (e) { return false; } }
var _sfxHitLog = [], _sfxHitLastById = {}, _sfxMobileCached = null, _sfxMobileAt = 0;
function _sfxHitGate(n, now) {   
    if (!_sfxMobileAt || now - _sfxMobileAt > 5000) { _sfxMobileCached = _sfxIsMobile(); _sfxMobileAt = now; }
    var mob = _sfxMobileCached, win = 350, cap = mob ? 2 : 4, gap = mob ? 110 : 60;
    while (_sfxHitLog.length && now - _sfxHitLog[0] > win) _sfxHitLog.shift();
    if (_sfxHitLog.length >= cap) return false;
    if (_sfxHitLog.length && now - _sfxHitLog[_sfxHitLog.length - 1] < gap) return false;
    if (_sfxHitLastById[n] && now - _sfxHitLastById[n] < 160) return false;
    return true;
}
function _sfxHitMark(n, now) { _sfxHitLog.push(now); _sfxHitLastById[n] = now; }
function _sfxMobPoolN() { return _sfxIsMobile() ? 2 : 3; }
function playMobHurt(mob) {
    if (!_sfxCfg.on || !mob) return;
    var n = _sfxPick(_mobSfxNum(MOB_HURT_SFX, 'h', mob)); if (n === undefined) return;   
    var key = 'mob_' + n;
    if (_sfxPool[key] === undefined) { _sfxDynLoad(key, '' + n, _sfxMobPoolN()); return; }   
    if (!_sfxPool[key]) return;   
    var now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    if (!_sfxHitGate(n, now)) return;   
    if (_sfxPlayPool(key, 0.50)) { _sfxHitMark(n, now); _mobHurtLast = now; }
}
function playSpellCast(skn) {
    if (!_sfxCfg.on) return;
    var _msk = (typeof _morphSkillOverride === 'function') ? _morphSkillOverride() : null;   
    if (_msk) {
        var nowM = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        if (nowM - _spellCastLast < 80) return; _spellCastLast = nowM;
        _sfxPlayPool(_msk, 0.55);   
        return;
    }
    var n = (skn != null) ? SPELL_SFX[skn] : undefined;
    if (n === undefined) { playSfx('magic'); return; }   
    var now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    if (now - _spellCastLast < 80) return;
    _spellCastLast = now;
    var key = 'spell_' + n;
    if (_sfxPool[key] === undefined) { _sfxDynLoad(key, '' + n); playSfx('magic'); return; }   
    if (!_sfxPlayPool(key, 0.55)) playSfx('magic');   
}

function playMobKill(mob) {
    if (!_sfxCfg.on) return;
    var n = (mob && mob.n != null) ? _sfxPick(_mobSfxNum(MOB_KILL_SFX, 'k', mob)) : undefined;   
    if (n === undefined) { playSfx('kill'); return; }   
    var now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    if (now - _killLast < 80) return;
    _killLast = now;
    var key = 'kill_' + n;
    if (_sfxPool[key] === undefined) { _sfxDynLoad(key, '' + n, _sfxMobPoolN()); playSfx('kill'); return; }   
    if (!_sfxPlayPool(key, 0.60)) playSfx('kill');   
}



function playMobAttack(mob) {
    if (!_sfxCfg.on || !mob) return;
    var n = _mobAtkSfxNum(mob.n);   
    var sw = MOB_ATTACK_SWING[mob.n];   
    if (n === undefined && sw === undefined) return;   
    var now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    if (now - _mobAtkLast < 90) return;   
    _mobAtkLast = now;
    if (n !== undefined) { var key = 'atk_' + n; if (_sfxPool[key] === undefined) _sfxDynLoad(key, '' + n); else _sfxPlayPool(key, 0.45); }   
    if (sw !== undefined) { var sk = 'wpnatk_' + sw; if (_sfxPool[sk] === undefined) _sfxDynLoad(sk, '' + sw); else _sfxPlayPool(sk, 0.45); }   
}


function playMobSkill(mob) {
    if (!_sfxCfg.on || !mob) return;
    var n = (mob.n != null) ? MOB_SKILL_SFX[mob.n] : undefined;
    if (n === undefined) return;   
    var now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    if (now - _mobSkillLast < 90) return;   
    _mobSkillLast = now;
    var key = 'mobsk_' + n;
    if (_sfxPool[key] === undefined) _sfxDynLoad(key, '' + n); else _sfxPlayPool(key, 0.55);   
}






const MORPH_CLASS_VOICE = { '\u9ec3\u91d1\u9a0e\u58eb': 'knight_m', '\u767d\u91d1\u9a0e\u58eb': 'knight_m', '\u9280\u5149\u9a0e\u58eb': 'knight_m', '\u9ed1\u6697\u9a0e\u58eb': 'knight_m',
                            '\u9ec3\u91d1\u6cd5\u5e2b': 'mage_m', '\u767d\u91d1\u6cd5\u5e2b': 'mage_m', '\u9280\u5149\u6cd5\u5e2b': 'mage_m', '\u9ed1\u6697\u6cd5\u5e2b': 'mage_m',
                            '\u9ec3\u91d1\u5de1\u5b88': 'royal_m', '\u767d\u91d1\u5de1\u5b88': 'royal_m', '\u9280\u5149\u5de1\u5b88': 'royal_m', '\u9ed1\u6697\u5de1\u5b88': 'royal_m',   
                            '\u8389\u7d72\u5b89': 'elf_m' };   
function _morphSfxName() { return (typeof _playerMorphName === 'function') ? _playerMorphName() : null; }   
function _morphHurtOverride() {   
    var mn = _morphSfxName(); if (!mn) return null;
    var n = (typeof MOB_HURT_SFX !== 'undefined') ? MOB_HURT_SFX[mn] : undefined;
    if (n !== undefined) { var k = 'mob_' + n; if (_sfxPool[k] === undefined) _sfxDynLoad(k, '' + n); return k; }
    var v = MORPH_CLASS_VOICE[mn];
    if (v) { var k2 = 'hurt_' + v; if (!_sfxVariantTried[k2]) { _sfxVariantTried[k2] = true; _sfxTryLoad(k2, { file: k2 }); } return k2; }
    return null;
}
function _morphAtkOverride() {   
    var mn = _morphSfxName(); if (!mn) return null;
    var n = (typeof _mobAtkSfxNum === 'function') ? _mobAtkSfxNum(mn) : undefined;
    if (n === undefined) return null;
    var k = 'atk_' + n; if (_sfxPool[k] === undefined) _sfxDynLoad(k, '' + n); return k;
}
function _morphSkillOverride() {   
    var mn = _morphSfxName(); if (!mn) return null;
    var n = (typeof MORPH_SKILL_SFX !== 'undefined') ? MORPH_SKILL_SFX[mn] : undefined;
    if (n === undefined) return null;
    var k = 'spell_' + n; if (_sfxPool[k] === undefined) _sfxDynLoad(k, '' + n); return k;
}
function playMorphDeathSfx() {   
    if (!_sfxCfg.on) return;
    var mn = _morphSfxName(); if (!mn) return;
    var n = (typeof MOB_KILL_SFX !== 'undefined') ? MOB_KILL_SFX[mn] : undefined;
    if (n !== undefined) { var k = 'kill_' + n; if (_sfxPool[k] === undefined) { _sfxDynLoad(k, '' + n); return; } _sfxPlayPool(k, 0.60); return; }
    var v = MORPH_CLASS_VOICE[mn];
    if (v) { var k2 = 'hurt_' + v; if (!_sfxVariantTried[k2]) { _sfxVariantTried[k2] = true; _sfxTryLoad(k2, { file: k2 }); return; } _sfxPlayPool(k2, 0.60); }
}




var _bgmCfg = { on: true, vol: 35 };

var TOWN_BGM_LIST = [
    'town_silent',        
    'town_ivory_tower',   
    'town_talking',       
    'town_kent_castle',   
    'town_elf',           
    'town_giran',         
    'town_heine',         
    'town_aden',          
    'town_oren',          
    'town_gludio',        
    'town_silver_knight', 
    'town_witon',         
    'town_pride',         
    'town_windwood_castle', 
    'town_hyperia',       
    'town_behemoth',      
    'town_elder_council', 
];
var TOWN_BGM_TRACKS = { 'town_hyperia': 'music97', 'town_behemoth': 'music99', 'town_elder_council': 'music10' };
var CREATE_BGM = {
    royal: 'music1', knight: 'music2', elf: 'music3', mage: 'music4',
    dark: 'music10', illusion: 'music96', dragon: 'music98', warrior: 'music175'
};
var BGM_TRACKS = { title: 'title', create: 'create', town: 'town', battle: 'battle', boss: 'boss' };
TOWN_BGM_LIST.forEach(function (id) { BGM_TRACKS[id] = TOWN_BGM_TRACKS[id] || id; });
Object.keys(CREATE_BGM).forEach(function (cls) { BGM_TRACKS['create_' + cls] = CREATE_BGM[cls]; });
var _TOWN_BGM = {}; TOWN_BGM_LIST.forEach(function (id) { _TOWN_BGM[id] = 1; });

var HUNT_BGM = { 'tikal_area': 'music122', 'tikal_deep': 'music123', 'tikal_altar': 'music125',
    'cursed_dark_elf_sanctuary': 'music153', 'collapsed_elder_council_hall': 'music162',   
    'sunrise_castle': 'music161', 'sunrise_east': 'music167', 'sunrise_west': 'music167', 'sunrise_north': 'music167',   
    'antharas_nest_1': 'music128', 'antharas_nest_2': 'music130', 'antharas_nest_3': 'music130', 'antharas_lair': 'music133' };   
Object.keys(HUNT_BGM).forEach(function (id) { BGM_TRACKS[HUNT_BGM[id]] = HUNT_BGM[id]; });   
var _bgmPend = {}, _bgmUrl = {}, _bgmEls = [null, null], _bgmActive = -1, _bgmScene = null, _bgmFadeTimer = null, _bgmInited = false;

function _bgmLoadCfg() {
    try {
        var s = (typeof _lsGet === 'function') ? _lsGet('fb5_bgm') : null;
        if (s) { var o = JSON.parse(s); if (o && typeof o === 'object') { _bgmCfg.on = (o.on !== false); _bgmCfg.vol = (typeof o.vol === 'number') ? o.vol : 35; } }
    } catch (e) {}
}
function _bgmSaveCfg() { try { if (typeof _lsSet === 'function') _lsSet('fb5_bgm', JSON.stringify(_bgmCfg)); } catch (e) {} }
function _bgmTargetVol() { return Math.max(0, Math.min(1, _bgmCfg.vol / 100)); }


function _bgmResolve(scene, file) {
    var exts = ['mp3', 'ogg', 'wav'], i = 0;
    (function tryNext() {
        if (i >= exts.length) { _bgmUrl[scene] = null; return; }
        var url = 'assets/bgm/' + file + '.' + exts[i++];
        var probe = new Audio(); probe.preload = 'metadata';
        probe.addEventListener('canplay', function () { _bgmUrl[scene] = url; }, { once: true });
        probe.addEventListener('error', function () { tryNext(); }, { once: true });
        probe.src = url; try { probe.load(); } catch (e) {}
    })();
}

function _bgmIsCreateScreen() {   
    if (typeof document === 'undefined') return false;
    var g = document.getElementById('game-screen');
    if (g && g.classList && !g.classList.contains('hidden')) return false;   
    var p = document.getElementById('creation-panel');
    return !!(p && p.classList && !p.classList.contains('hidden'));
}
function _bgmCreateScene() {
    var cls = (typeof curCreate !== 'undefined' && curCreate) ? curCreate.cls : '';
    return CREATE_BGM[cls] ? 'create_' + cls : 'create';
}
function _bgmDetectScene() {
    if (_bgmIsCreateScreen()) return _bgmCreateScene();   
    if (typeof document !== 'undefined') {
        var gameScreen = document.getElementById('game-screen');
        if (gameScreen && gameScreen.classList && gameScreen.classList.contains('hidden')) return 'title';   
    }
    if (typeof player === 'undefined' || !player || !player.cls) return 'title';
    var cur = (typeof mapState !== 'undefined' && mapState) ? mapState.current : '';
    if (cur && cur.indexOf('town_') === 0) return _TOWN_BGM[cur] ? cur : 'town';   
    if (cur && HUNT_BGM[cur]) return HUNT_BGM[cur];   
    if (typeof mapState !== 'undefined' && mapState && mapState.mobs && mapState.mobs.some(function (m) { return m && m.boss && m.curHp > 0; })) return 'boss';
    return 'battle';
}

function _bgmCrossfade(oldEl, newEl) {
    if (_bgmFadeTimer) clearInterval(_bgmFadeTimer);
    var target = _bgmTargetVol(), steps = 20, n = 0;
    _bgmFadeTimer = setInterval(function () {
        n++; var t = n / steps;
        if (newEl) newEl.volume = Math.max(0, Math.min(1, target * t));
        if (oldEl) oldEl.volume = Math.max(0, Math.min(1, target * (1 - t)));
        if (n >= steps) { clearInterval(_bgmFadeTimer); _bgmFadeTimer = null; if (oldEl) { try { oldEl.pause(); } catch (e) {} } }
    }, 50);   
}

function _bgmSwitch(scene) {
    if (!_bgmCfg.on) return;
    if (scene === _bgmScene) return;
    if (!(scene in _bgmUrl) && BGM_TRACKS[scene] && !_bgmPend[scene]) { _bgmPend[scene] = 1; _bgmResolve(scene, BGM_TRACKS[scene]); }   
    var url = _bgmUrl[scene];
    if (!url) return;   
    _bgmScene = scene;
    var newIdx = (_bgmActive === 0) ? 1 : 0;
    if (!_bgmEls[newIdx]) { var e0 = new Audio(); e0.loop = true; e0.preload = 'auto'; e0.volume = 0; _bgmEls[newIdx] = e0; }
    var nu = _bgmEls[newIdx], old = (_bgmActive >= 0) ? _bgmEls[_bgmActive] : null;
    try { if (!nu.src || nu.src.indexOf(url) === -1) nu.src = url; nu.currentTime = 0; } catch (e) {}
    nu.volume = 0;
    var p = nu.play(); if (p && p.catch) p.catch(function () {});   
    _bgmCrossfade(old, nu);
    _bgmActive = newIdx;
}
function _bgmStopAll() {
    if (_bgmFadeTimer) { clearInterval(_bgmFadeTimer); _bgmFadeTimer = null; }
    for (var i = 0; i < 2; i++) { if (_bgmEls[i]) { try { _bgmEls[i].pause(); } catch (e) {} _bgmEls[i].volume = 0; } }
    _bgmActive = -1;
}
function _bgmTick() { if (_bgmInited) { try { _bgmSwitch(_bgmDetectScene()); } catch (e) {} } }

function setBgmOn(on) { _bgmCfg.on = !!on; _bgmSaveCfg(); if (!on) { _bgmStopAll(); _bgmScene = null; } else { _bgmScene = null; _bgmTick(); } }
function setBgmVol(v) { _bgmCfg.vol = Math.max(0, Math.min(100, parseInt(v, 10) || 0)); _bgmSaveCfg(); if (!_bgmFadeTimer && _bgmActive >= 0 && _bgmEls[_bgmActive]) _bgmEls[_bgmActive].volume = _bgmTargetVol(); }
function _bgmSyncUI() {
    var c = document.getElementById('set-bgm-on'); if (c) c.checked = !!_bgmCfg.on;
    var v = document.getElementById('set-bgm-vol'); if (v) v.value = _bgmCfg.vol;
}
function _bgmInit() {
    if (_bgmInited) return; _bgmInited = true;
    _bgmLoadCfg();
    
    _bgmSyncUI();
    setInterval(_bgmTick, 1000);   
    var kick = function () { _bgmScene = null; _bgmTick(); };   
    document.addEventListener('pointerdown', kick, { once: true });
    document.addEventListener('keydown', kick, { once: true });
}

if (typeof document !== 'undefined') {
    var _audioInit = function () { _sfxInit(); _bgmInit(); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', _audioInit);
    else _audioInit();
}
