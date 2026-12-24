
let _vfxPending = [];
let _vfxPendingMisses = 0;
let _vfxFlushFrame = 0;

let _vfxViewportWidth = window.innerWidth, _vfxViewportHeight = window.innerHeight;
window.addEventListener('resize', () => {
    _vfxViewportWidth = window.innerWidth;
    _vfxViewportHeight = window.innerHeight;
});
const _shieldForReadout = new WeakMap();
window.giranShieldImpact = (mob, absorbed) => {
    if (absorbed > 0 && !document.hidden && !window.GiranCombat?.offline()) {
        _shieldForReadout.set(mob, (_shieldForReadout.get(mob) || 0) + absorbed);
    }
};
let _vfxLastKillRect = null;   
let _mobRenderCache = null;    
const _VFX_ELE_COLOR = { fire:'#ff7a45', water:'#4fc3f7', wind:'#9ccc65', earth:'#d8a657', magic:'#ce93d8', normal:'#f1f5f9' };
function _vfxLayer() {
    
    let host = document.getElementById('app-stage') || document.body;
    let l = document.getElementById('vfx-layer');
    if (!l) { l = document.createElement('div'); l.id = 'vfx-layer'; host.appendChild(l); }
    else if (l.parentElement !== host) host.appendChild(l);   
    return l;
}
function _vfxClearAll() {   
    window.GiranBattleFx?.clear();
    _vfxPending.length = 0;
    _vfxPendingMisses = 0;
    if (_vfxFlushFrame) cancelAnimationFrame(_vfxFlushFrame);
    _vfxFlushFrame = 0;
    try { _clearFieldBlood(); let l = document.getElementById('vfx-layer'); if (l) while (l.firstChild) l.removeChild(l.firstChild); } catch (e) {}
    try { if (typeof _freezeFx !== 'undefined' && _freezeFx) for (let k in _freezeFx) delete _freezeFx[k]; } catch (e) {}
    try { if (typeof _mobSkillFx !== 'undefined' && _mobSkillFx) for (let k in _mobSkillFx) delete _mobSkillFx[k]; } catch (e) {}
}




function _fxBandRefH(fallbackH) {
    const world=window.GiranCombat?.field;
    if (world?.ready()) {
        
        const rect=world.screenRect(0,0,1,112);
        if (rect) return rect.height;
    }
    try { let ml = document.getElementById('mob-list'); let h = ml ? _elRectCached(ml).height : 0; if (h > 0) return h * (112 / 242); } catch (e) {}
    return fallbackH;
}
const SPELL_FX = {
    '\u5149\u7bad': { dir:'\u5149\u7bad', dirPrefix:'167-', dirs:4, n:4, fps:12, blend:'screen', proj:true, nw:32, nh:40, ax:0.50, ay:0.50 },
    '\u51b0\u77db\u570d\u7c6c': { dir:'\u51b0\u77db\u570d\u7c6c', dirPrefix:'756-', dirs:8, n:4, fps:12, blend:'screen', proj:true, nw:49, nh:44, ax:0.50, ay:0.50 },
    '\u51b0\u7bad': { dir:'\u51b0\u7bad', dirPrefix:'1797-', dirs:8, n:4, fps:12, blend:'screen', proj:true, nw:15, nh:21, ax:0.50, ay:0.50 },
    '\u51b0\u9310': { dir:'\u51b0\u9310', dirPrefix:'1809-', dirs:8, n:3, fps:12, blend:'screen', proj:true, nw:35, nh:59, ax:0.50, ay:0.50 },
    
    
    
    '\u51b0\u88c2\u8853': { dir:'\u51b0\u88c2\u8853', dirPrefix:'3685-', shadowDirPrefix:'3686-', dirs:8, n:13, fps:16, w:0.85, ax:0.255, ay:0.740, targetVc:0.90 },
    '\u51b0\u96ea\u66b4': { dir:'\u51b0\u96ea\u66b4', prefix:'757-0', n:23, fps:16, blend:'screen', h:1.35, ax:0.50, ay:0.55 },
    '\u5438\u8840\u9b3c\u4e4b\u543b': { dir:'\u5438\u8840\u9b3c\u4e4b\u543b', dirPrefix:'236-', dirs:8, n:6, fps:12, blend:'screen', proj:true, nw:63, nh:96, ax:0.50, ay:0.50 },
    '\u547c\u559a\u76df\u53cb': { dir:'\u547c\u559a\u76df\u53cb', prefix:'2281-0', n:7, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '\u5730\u7344\u4e4b\u7259': { dir:'\u5730\u7344\u4e4b\u7259', prefix:'1801-0', n:9, fps:14, blend:'screen', h:0.7, ax:0.50, ay:0.55 },
    
    
    
    '\u5730\u7344\u706b': { dir:'\u5927\u5730\u5d29\u88c2', prefix:'dk', n:9, fps:14, w:0.95, ax:0.50, ay:0.68, targetVc:0.85, blend:'screen' },
    '\u5730\u88c2\u8853': { dir:'\u5730\u88c2\u8853', prefix:'129-1', n:10, fps:14, w:0.85, ax:0.50, ay:0.82, targetVc:0.92 },
    '\u6c61\u6fc1\u4e4b\u6c34': { dir:'\u6c61\u6fc1\u4e4b\u6c34', prefix:'mw', n:10, fps:12, h:1.1, ax:0.50, ay:0.55 },
    '\u5fa9\u4ec7\u5c16\u77f3': { dir:'\u5730\u88c2\u8853', prefix:'129-1', n:10, fps:14, w:0.85, ax:0.50, ay:0.82, targetVc:0.92 },   
    '\u5927\u5730\u5d29\u88c2': { dir:'\u5927\u5730\u5d29\u88c2', prefix:'dk', n:9, fps:14, w:0.95, ax:0.50, ay:0.68, targetVc:0.85, blend:'screen' },   
    '\u7149\u7344\u706b': { dir:'\u5927\u5730\u5d29\u88c2', prefix:'dk', n:9, fps:14, w:0.95, ax:0.50, ay:0.68, targetVc:0.85, blend:'screen' },   
    '\u5730\u9762\u969c\u7919': { dir:'\u5730\u9762\u969c\u7919', prefix:'2250-0', n:13, fps:14, blend:'screen', w:0.9, ax:0.50, ay:0.82, targetVc:0.9 },
    '\u58de\u7269\u8853': { dir:'\u58de\u7269\u8853', prefix:'172-0', n:15, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '\u5bd2\u51b0\u6c23\u606f': { dir:'\u5bd2\u51b0\u6c23\u606f', prefix:'1804-0', n:21, fps:16, blend:'screen', h:1.2, ax:0.50, ay:0.55 },
    
    '\u5bd2\u51b0\u5c16\u523a': { dir:'\u5bd2\u51b0\u5c16\u523a', prefix:'3687-0', shadowPrefix:'3688-0', n:12, fps:14, w:0.95, ax:0.366, ay:0.651, targetVc:0.90 },
    '\u5bd2\u51b7\u6230\u6144': { dir:'\u5bd2\u51b7\u6230\u6144', dirPrefix:'252-', dirs:8, n:6, fps:12, blend:'screen', proj:true, nw:63, nh:96, ax:0.50, ay:0.50 },
    '\u5c01\u5370\u7981\u5730': { dir:'\u5c01\u5370\u7981\u5730', prefix:'2241-0', n:13, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '\u5ca9\u7262': { dir:'\u5ca9\u7262', prefix:'1805-0', n:17, fps:14, blend:'screen', h:1.2, ax:0.50, ay:0.55 },
    '\u5f31\u5316\u8853': { dir:'\u5f31\u5316\u8853', prefix:'2228-0', n:9, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '\u6703\u5fc3\u4e00\u64ca': { dir:'\u6703\u5fc3\u4e00\u64ca', prefix:'2952-0', n:16, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '\u6728\u4e43\u4f0a\u7684\u8a5b\u5492': { dir:'\u6728\u4e43\u4f0a\u7684\u8a5b\u5492', prefix:'746-0', n:8, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '\u6975\u5149\u96f7\u96fb': { dir:'\u6975\u5149\u96f7\u96fb', dirPrefix:'170-', dirs:8, n:6, fps:12, blend:'screen', proj:true, nw:122, nh:255, projScale:0.5, ax:0.50, ay:0.50 },
    '\u6975\u9053\u843d\u96f7': { dir:'\u6975\u9053\u843d\u96f7', prefix:'10-0', n:6, fps:14, blend:'screen', h:2, ax:0.50, ay:0.98 },
    
    '\u5be9\u5224\u843d\u96f7': { dir:'\u5be9\u5224\u843d\u96f7', prefix:'jl', n:12, fps:14, blend:'screen', h:2, ax:0.413, ay:0.762 },
    
    
    '\u81f4\u547d\u843d\u96f7': { dir:'\u5be9\u5224\u843d\u96f7', prefix:'jl', n:12, fps:14, blend:'screen', h:2, ax:0.413, ay:0.762 },
    '\u6bd2\u5492': { dir:'\u6bd2\u5492', prefix:'745-0', n:8, fps:14, blend:'screen', h:0.8, ax:0.50, ay:0.55 },
    '\u6c89\u7761\u4e4b\u9727': { dir:'\u6c89\u7761\u4e4b\u9727', prefix:'760-0', n:21, fps:16, blend:'screen', h:0.9, ax:0.50, ay:0.55 },
    '\u6d41\u661f\u96e8': { dir:'\u6d41\u661f\u96e8', prefix:'762-0', n:20, fps:16, blend:'screen', h:1.9, ax:0.50, ay:0.88 },
    '\u706b\u7bad': { dir:'\u706b\u7bad', dirPrefix:'1583-', dirs:4, n:4, fps:12, blend:'screen', proj:true, nw:31, nh:40, ax:0.50, ay:0.50 },
    '\u706b\u98a8\u66b4': { dir:'\u706b\u98a8\u66b4', prefix:'1819-0', n:14, fps:14, blend:'screen', h:1.3, ax:0.50, ay:0.55 },
    '\u70c8\u708e\u8853': { dir:'\u70c8\u708e\u8853', prefix:'1811-0', n:19, fps:16, blend:'screen', h:1.2, ax:0.50, ay:0.55 },
    
    
    
    
    '\u71be\u7130\u5730\u88c2\u8853': { dir:'\u71be\u7130\u5730\u88c2\u8853', dirPrefix:'1783-', dirs:8, n:9, fps:14, blend:'screen', w:1.0, ax:0.50, ay:0.80, targetVc:0.88 },
    '\u71c3\u71d2\u7684\u706b\u7403': { dir:'\u71c3\u71d2\u7684\u706b\u7403', dirPrefix:'171-', dirs:8, n:5, fps:12, blend:'screen', proj:true, nw:43, nh:49, ax:0.50, ay:0.50 },
    '\u7206\u88c2\u7684\u706b\u7403': { dir:'\u71c3\u71d2\u7684\u706b\u7403', dirPrefix:'171-', dirs:8, n:5, fps:12, blend:'screen', proj:true, nw:43, nh:49, ax:0.50, ay:0.50 },   
    '\u75be\u75c5\u8853': { dir:'\u75be\u75c5\u8853', prefix:'2230-0', n:11, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '\u7a76\u6975\u5149\u88c2\u8853': { dir:'\u7a76\u6975\u5149\u88c2\u8853', prefix:'1815-0', layers:['1816-0', '1817-0'], n:21, fps:16, blend:'screen', h:1.9, ax:0.50, ay:0.85 },
    '\u7de9\u901f\u8853': { dir:'\u7de9\u901f\u8853', prefix:'752-0', n:8, fps:14, blend:'screen', h:0.85, ax:0.50, ay:0.55 },
    '\u885d\u64ca\u4e4b\u6688': { dir:'\u885d\u64ca\u4e4b\u6688', prefix:'4434-0', n:6, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '\u8d77\u6b7b\u56de\u751f\u8853': { dir:'\u8d77\u6b7b\u56de\u751f\u8853', prefix:'754-0', n:21, fps:16, blend:'screen', h:1.3, ax:0.50, ay:0.55 },
    '\u8ff7\u9b45\u8853': { dir:'\u8ff7\u9b45\u8853', prefix:'228-0', n:7, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '\u95c7\u76f2\u5492\u8853': { dir:'\u95c7\u76f2\u5492\u8853', prefix:'746-0', n:8, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '\u96f7\u9706\u98a8\u66b4': { dir:'\u96f7\u9706\u98a8\u66b4', prefix:'3924-0', n:13, fps:14, blend:'screen', h:1.3, ax:0.50, ay:0.55 },
    '\u9707\u88c2\u8853': { dir:'\u9707\u88c2\u8853', prefix:'1812-0', n:16, fps:14, blend:'screen', h:1.25, ax:0.50, ay:0.6 },
    '\u98a8\u5203': { dir:'\u98a8\u5203', prefix:'1799-0', n:5, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '\u9b54\u6cd5\u5c01\u5370': { dir:'\u9b54\u6cd5\u5c01\u5370', prefix:'2177-0', n:17, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '\u9b54\u6cd5\u6d88\u9664': { dir:'\u9b54\u6cd5\u6d88\u9664', prefix:'2181-0', n:19, fps:16, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '\u9ed1\u95c7\u4e4b\u5f71': { dir:'\u9ed1\u95c7\u4e4b\u5f71', prefix:'2175-0', n:8, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '\u9f8d\u6372\u98a8': { dir:'\u9f8d\u6372\u98a8', prefix:'758-0', n:20, fps:16, h:1.5, ax:0.50, ay:0.82, targetVc:0.9 },   
    
    '\u80fd\u91cf\u611f\u6e2c':   { dir: '\u80fd\u91cf\u611f\u6e2c',   n: 8, fps: 12, blend: 'screen', h: 0.85, ax: 0.50, ay: 0.55,
                    byEle: { fire: { prefix: '\u706b' }, water: { prefix: '\u6c34' }, earth: { prefix: '\u5730' }, wind: { prefix: '\u98a8' } } },
};



function _pickFxDir(dirs, base) {
    if (dirs >= 8) return { idx: (base + 1) % 8, flip: false };
    let T = { 0: { idx: 1, flip: false }, 1: { idx: 2, flip: false }, 2: { idx: 3, flip: false }, 3: { idx: 3, flip: false }, 4: { idx: 1, flip: false }, 5: { idx: 3, flip: true }, 6: { idx: 3, flip: true }, 7: { idx: 2, flip: true } };
    return T[base] || { idx: 1, flip: false };
}

const MOB_ANIM_DEATH_FX = {
    '\u51b0\u4e4b\u5973\u738b\u4f8d\u5973': { n: 25, ew: 158, eh: 115, anchored: { ox: -26, oy: 10, bw: 101, bh: 114 } },
};   



let _deathGhostCount = 0;
function _vfxMute() {
    return !!(window.__vfxOff || document.hidden || (typeof state !== 'undefined' && state.ff));
}
function _vfxAdd(el, parent, priority, evenNumbers = false) {
    return window.GiranBattleFx.attach(el, parent, priority, evenNumbers);
}
function playSpellFx(name, mob, caster = player) {
    if (_vfxMute() || !mob || !GiranPartyView.shows(caster)) return false;
    return GiranBattleFx.queue(name, caster, mob);
}
const SELF_FX = {
    '\u4e2d\u7d1a\u6cbb\u7652\u8853': { dir:'\u4e2d\u7d1a\u6cbb\u7652\u8853', prefix:'744-0', n:21, fps:16, blend:'screen', h:0.5 },
    '\u4fdd\u8b77\u7f69': { dir:'\u4fdd\u8b77\u7f69', prefix:'221-0', n:5, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u5168\u90e8\u6cbb\u7652\u8853': { dir:'\u5168\u90e8\u6cbb\u7652\u8853', prefix:'744-0', n:21, fps:16, blend:'screen', h:0.62 },
    '\u51a5\u60f3\u8853': { dir:'\u51a5\u60f3\u8853', prefix:'2173-0', n:17, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u51b0\u96ea\u98b6\u98a8': { dir:'\u51b0\u96ea\u98b6\u98a8', prefix:'3933-0', n:31, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u521d\u7d1a\u6cbb\u7652\u8853': { dir:'\u521d\u7d1a\u6cbb\u7652\u8853', prefix:'744-0', n:21, fps:16, blend:'screen', h:0.42 },
    '\u529b\u91cf\u63d0\u5347': { dir:'\u529b\u91cf\u63d0\u5347', prefix:'3909-0', n:18, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u52a0\u901f\u8853': { dir:'\u52a0\u901f\u8853', prefix:'755-0', n:6, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u53cd\u64ca\u5c4f\u969c': { dir:'\u53cd\u64ca\u5c4f\u969c', prefix:'5832-0', n:17, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u55ae\u5c6c\u6027\u9632\u79a6': { dir:'\u55ae\u5c6c\u6027\u9632\u79a6', prefix:'2285-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u5805\u56fa\u9632\u8b77': { dir:'\u5805\u56fa\u9632\u8b77', prefix:'5831-0', n:14, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u589e\u5e45\u9632\u79a6': { dir:'\u589e\u5e45\u9632\u79a6', prefix:'4824-0', n:19, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u5927\u5730\u5c4f\u969c': { dir:'\u5927\u5730\u5c4f\u969c', prefix:'2251-0', n:21, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u5927\u5730\u7684\u795d\u798f': { dir:'\u5927\u5730\u7684\u795d\u798f', prefix:'2287-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u5927\u5730\u9632\u8b77': { dir:'\u5927\u5730\u9632\u8b77', prefix:'2249-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u5c16\u523a\u76d4\u7532': { dir:'\u5c16\u523a\u76d4\u7532', prefix:'4648-0', n:22, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u5c6c\u6027\u4e4b\u706b': { dir:'\u5c6c\u6027\u4e4b\u706b', prefix:'4402-0', n:17, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u5c6c\u6027\u9632\u79a6': { dir:'\u5c6c\u6027\u9632\u79a6', prefix:'2184-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u5f37\u529b\u52a0\u901f\u8853': { dir:'\u5f37\u529b\u52a0\u901f\u8853', prefix:'3104-0', n:6, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u5f71\u4e4b\u9632\u8b77': { dir:'\u5f71\u4e4b\u9632\u8b77', prefix:'2943-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u5fc3\u9748\u8f49\u63db': { dir:'\u5fc3\u9748\u8f49\u63db', prefix:'2179-0', n:19, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u64ec\u4f3c\u9b54\u6cd5\u6b66\u5668': { dir:'\u64ec\u4f3c\u9b54\u6cd5\u6b66\u5668', prefix:'747-0', n:19, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u654f\u6377\u63d0\u5347': { dir:'\u654f\u6377\u63d0\u5347', prefix:'3910-0', n:18, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u6697\u5f71\u4e4b\u7259': { dir:'\u6697\u5f71\u4e4b\u7259', prefix:'2951-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u6697\u5f71\u9583\u907f': { dir:'\u6697\u5f71\u9583\u907f', prefix:'2950-0', n:15, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u6697\u96b1\u8853': { dir:'\u6697\u96b1\u8853', prefix:'2944-0', n:9, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u66b4\u98a8\u4e4b\u773c': { dir:'\u66b4\u98a8\u4e4b\u773c', prefix:'2288-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u66b4\u98a8\u795e\u5c04': { dir:'\u66b4\u98a8\u795e\u5c04', prefix:'2248-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u6bd2\u6027\u62b5\u6297': { dir:'\u6bd2\u6027\u62b5\u6297', prefix:'2948-0', n:11, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u6c34\u4e4b\u5143\u6c23': { dir:'\u6c34\u4e4b\u5143\u6c23', prefix:'4401-0', n:21, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u6cbb\u7652\u80fd\u91cf\u98a8\u66b4': { dir:'\u6cbb\u7652\u80fd\u91cf\u98a8\u66b4', prefix:'hs', n:19, fps:14, blend:'screen', h:0.60, overHead:true },
    '\u6de8\u5316\u7cbe\u795e': { dir:'\u6de8\u5316\u7cbe\u795e', prefix:'2180-0', n:11, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u706b\u7130\u6b66\u5668': { dir:'\u706b\u7130\u6b66\u5668', prefix:'2182-0', n:11, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u706b\u7262': { dir:'\u706b\u7262', prefix:'168-0', n:11, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u70c8\u708e\u6b66\u5668': { dir:'\u70c8\u708e\u6b66\u5668', prefix:'2242-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u70c8\u7130\u4e4b\u9b42': { dir:'\u70c8\u7130\u4e4b\u9b42', prefix:'5833-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u7121\u6240\u9041\u5f62\u8853': { dir:'\u7121\u6240\u9041\u5f62\u8853', prefix:'749-0', n:23, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u71c3\u71d2\u9b25\u5fd7': { dir:'\u71c3\u71d2\u9b25\u5fd7', prefix:'2946-0', n:9, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u72c2\u66b4\u8853': { dir:'\u72c2\u66b4\u8853', prefix:'3943-0', n:27, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u751f\u547d\u4e4b\u6cc9': { dir:'\u751f\u547d\u4e4b\u6cc9', prefix:'2243-0', n:16, fps:16, blend:'screen', h:0.5 },
    '\u751f\u547d\u7684\u795d\u798f': { dir:'\u751f\u547d\u7684\u795d\u798f', prefix:'2244-0', n:16, fps:16, blend:'screen', h:0.5 },
    '\u795d\u798f\u9b54\u6cd5\u6b66\u5668': { dir:'\u795d\u798f\u9b54\u6cd5\u6b66\u5668', prefix:'2176-0', n:17, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u795e\u8056\u6b66\u5668': { dir:'\u795e\u8056\u6b66\u5668', prefix:'2165-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u795e\u8056\u75be\u8d70': { dir:'\u795e\u8056\u75be\u8d70', prefix:'3936-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u7cbe\u6e96\u5c04\u64ca': { dir:'\u7cbe\u6e96\u5c04\u64ca', prefix:'5826-0', n:12, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u7cbe\u6e96\u76ee\u6a19': { dir:'\u7cbe\u6e96\u76ee\u6a19', prefix:'1765-0', n:31, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u7d55\u5c0d\u5c4f\u969c': { dir:'\u7d55\u5c0d\u5c4f\u969c', prefix:'2234-0', n:31, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u8056\u6f54\u4e4b\u5149': { dir:'\u8056\u6f54\u4e4b\u5149', prefix:'227-0', n:7, fps:16, blend:'screen', h:0.5 },
    '\u8056\u7d50\u754c': { dir:'\u8056\u7d50\u754c', prefix:'228-0', n:7, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u80fd\u91cf\u6fc0\u767c': { dir:'\u80fd\u91cf\u6fc0\u767c', prefix:'5825-0', n:16, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u884c\u8d70\u52a0\u901f': { dir:'\u884c\u8d70\u52a0\u901f', prefix:'2945-0', n:6, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u8ca0\u91cd\u5f37\u5316': { dir:'\u8ca0\u91cd\u5f37\u5316', prefix:'2170-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u8fd4\u751f\u8853': { dir:'\u8fd4\u751f\u8853', prefix:'3944-0', n:24, fps:14, blend:'screen', h:0.55 },
    '\u901a\u66a2\u6c23\u8108\u8853': { dir:'\u901a\u66a2\u6c23\u8108\u8853', prefix:'750-0', n:11, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u9020\u5c4d\u8853': { dir:'\u9020\u5c4d\u8853', prefix:'226-0', n:7, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u92fc\u9435\u9632\u8b77': { dir:'\u92fc\u9435\u9632\u8b77', prefix:'2252-0', n:15, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u93a7\u7532\u8b77\u6301': { dir:'\u93a7\u7532\u8b77\u6301', prefix:'748-0', n:20, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u93e1\u53cd\u5c04': { dir:'\u93e1\u53cd\u5c04', prefix:'4395-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u9644\u52a0\u5287\u6bd2': { dir:'\u9644\u52a0\u5287\u6bd2', prefix:'2942-0', n:9, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u96d9\u91cd\u7834\u58de': { dir:'\u96d9\u91cd\u7834\u58de', prefix:'2949-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u9748\u9b42\u6607\u83ef': { dir:'\u9748\u9b42\u6607\u83ef', prefix:'3935-0', n:19, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u98a8\u4e4b\u75be\u8d70': { dir:'\u98a8\u4e4b\u75be\u8d70', prefix:'2247-0', n:14, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u98a8\u4e4b\u795e\u5c04': { dir:'\u98a8\u4e4b\u795e\u5c04', prefix:'2246-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u9ad4\u529b\u56de\u5fa9\u8853': { dir:'\u9ad4\u529b\u56de\u5fa9\u8853', prefix:'759-0', n:10, fps:16, blend:'screen', h:0.5 },
    '\u9ad4\u80fd\u6fc0\u767c': { dir:'\u9ad4\u80fd\u6fc0\u767c', prefix:'4400-0', n:16, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u9ad4\u9b44\u5f37\u5065\u8853': { dir:'\u9ad4\u9b44\u5f37\u5065\u8853', prefix:'751-0', n:11, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u9ad8\u7d1a\u6cbb\u7652\u8853': { dir:'\u9ad8\u7d1a\u6cbb\u7652\u8853', prefix:'744-0', n:21, fps:16, blend:'screen', h:0.58 },
    '\u9b42\u9ad4\u8f49\u63db': { dir:'\u9b42\u9ad4\u8f49\u63db', prefix:'2178-0', n:19, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u9b54\u529b\u596a\u53d6': { dir:'\u9b54\u529b\u596a\u53d6', prefix:'2171-0', n:9, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u9b54\u6cd5\u5c4f\u969c': { dir:'\u9b54\u6cd5\u5c4f\u969c', prefix:'2174-0', n:15, fps:14, blend:'screen', h:0.50, overHead:true },
    '\u9b54\u6cd5\u76f8\u6d88\u8853': { dir:'\u9b54\u6cd5\u76f8\u6d88\u8853', prefix:'870-0', n:1, fps:16, blend:'screen', h:0.5 },
    '\u9b54\u6cd5\u9632\u79a6': { dir:'\u9b54\u6cd5\u9632\u79a6', prefix:'2186-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    
    '\u50b3\u9001\u8853':       { dir: '\u50b3\u9001\u8853',     prefix: '169-0', n: 7,  fps: 14, blend: 'screen', h: 0.85, cy: 0.55 },
};
function playSelfFx(name, anchorRect, caster = player) {
    if (_vfxMute()) return false;
    return GiranBattleFx.queue(name, caster, null, {self:true, kind:'buff', rect:anchorRect || _partyMemberRect(caster)});
}

let _teleportFxUntil = 0;   
function playTeleportFx() {
    try {
        let cfg = SELF_FX['\u50b3\u9001\u8853'];
        let durMs = cfg ? (cfg.n / (cfg.fps || 14) * 1000) : 500;
        _teleportFxUntil = Date.now() + durMs + 80;   
        if (typeof playSelfFx === 'function') playSelfFx('\u50b3\u9001\u8853');   
    } catch (e) {}
}

function _partyMemberRect(who) {
    try {
        if (!who) return null;
        if (who === player) return (typeof _pmCasterRect === 'function') ? _pmCasterRect() : null;
        let st = _allySpriteStates[String(who._slot)];
        if (st && st.el && st.el.isConnected) { let r = _elRectCached(st.el); if (r && r.width > 0 && r.height > 0) return Object.assign({}, r); }
    } catch (e) {}
    return null;
}



const FREEZE_FX = { dir: '\u51b0\u51cd\u72c0\u614b', stateN: 8, endN: 4, fps: 8, h: 0.38, ax: 0.5, ay: 0.5 };   
let _freezeFx = {};   
function _freezePosition(el, r) {
    const art=GiranBattleFx.legacy[FREEZE_FX.dir+'/state'];
    const ar=art?art[1]/art[2]:1.1;
    let fxH = _fxBandRefH(r.height) * FREEZE_FX.h, fxW = fxH * ar;   
    let cx = r.left + r.width * 0.5, cy = r.top + r.height * 0.5;   
    el.style.width = fxW + 'px'; el.style.height = fxH + 'px';
    el.style.left = (cx - fxW * FREEZE_FX.ax) + 'px';
    el.style.top = (cy - fxH * FREEZE_FX.ay) + 'px';
}
function _updateFreezeFx() {
    try {
        if (_vfxMute()) { for (let u in _freezeFx) { _freezeFx[u].el.remove(); delete _freezeFx[u]; } return; }
        let ml = document.getElementById('mob-list'); if (!ml) return;
        let byUid = {};
        if (typeof mapState !== 'undefined' && mapState.mobs) for (let m of mapState.mobs) if (m) byUid[m.uid] = m;
        let layer = _vfxLayer();
        
        ml.querySelectorAll('.mob-target[data-uid]').forEach(card => {
            let uid = card.getAttribute('data-uid');
            let m = byUid[uid];
            let frozen = !!(m && m.curHp > 0 && m.st && m.st.freeze > 0);
            let fx = _freezeFx[uid];
            if (frozen) {
                let box = card.querySelector('.mob-img-inner') || card.querySelector('.mob-img-wrap') || card;
                let r = window.GiranCombat?.field?.mobRect(uid) || box.getBoundingClientRect(); if (r.width === 0) return;
                if (!fx?.el.isConnected || fx.mode === 'end') {
                    fx?.el.remove();
                    const el=document.createElement('div');
                    el.className='vfx-spell vfx-freeze g-battle-vfx';
                    if (!_vfxAdd(el, layer, 1)) return;
                    fx=_freezeFx[uid]={el,mode:'state',t0:Date.now()};
                }
                _freezePosition(fx.el, r);
                const art=GiranBattleFx.legacy[FREEZE_FX.dir+'/state'];
                let f = Math.floor(Date.now() / (1000 / FREEZE_FX.fps)) % FREEZE_FX.stateN;
                GiranBattleFx.framePosition(fx.el,art,f);
            } else if (fx && fx.mode === 'state') {
                fx.mode = 'end'; fx.t0 = Date.now();   
            }
        });
        
        for (let uid in _freezeFx) {
            let fx = _freezeFx[uid];
            if (fx.mode === 'end') {
                const art=GiranBattleFx.legacy[FREEZE_FX.dir+'/end'];
                let f = Math.floor((Date.now() - fx.t0) / (1000 / FREEZE_FX.fps));
                if (f >= FREEZE_FX.endN) { fx.el.remove(); delete _freezeFx[uid]; }
                else GiranBattleFx.framePosition(fx.el,art,f);
            } else if (!byUid[uid]) { fx.el.remove(); delete _freezeFx[uid]; }   
        }
    } catch (e) {}
}


let _mobSkillFx = {};
function _updateMobSkillFx() {
    try {
        const ids=Object.keys(_mobSkillFx);
        if (!ids.length) return;
        const list=document.getElementById('mob-list');
        const byUid=new Map(mapState.mobs.filter(Boolean).map(m=>[String(m.uid),m]));
        const muted=_vfxMute();
        for(const uid of ids) {
            const effect=_mobSkillFx[uid], mob=byUid.get(uid);
            const art=GiranBattleFx.monsters[mob?.n], cfg=MOB_ANIM_SKILL_FX[mob?.n];
            const count=art?.[5].length||0;
            const frame=Math.floor((Date.now()-effect.t0)/(1000/MOB_ANIM_FPS))-(cfg?.delayF||0);
            const card=!muted&&mob&&list?.querySelector('.mob-target[data-uid="'+uid+'"]');
            if(!art||!card||frame>=count+(cfg.endHoldF||0)){
                effect.el?.remove();
                delete _mobSkillFx[uid];
                continue;
            }
            if(frame<0)continue;
            const box=card.querySelector('.mob-img-inner')||card;
            const rect=window.GiranCombat?.field?.mobRect(mob.uid)||box.getBoundingClientRect();
            if(!rect.width)continue;
            const body=box.querySelector('img:not(.mob-anim-shadow):not(.mob-anim-weapon):not(.mob-anim-weapon2)');
            const originalW=art[6],originalH=art[7];
            let x,y,w,h;
            if(cfg.anchored&&body){
                const ink=window.GiranCombat?.field?.mobRect(mob.uid,'image')||body.getBoundingClientRect();
                const sx=ink.width/cfg.anchored.bw, sy=ink.height/cfg.anchored.bh;
                x=ink.left+cfg.anchored.ox*sx;
                y=ink.top+cfg.anchored.oy*sy;
                w=originalW*sx;
                h=originalH*sy;
            }else{
                h=_fxBandRefH(rect.height)*(cfg.h||1.6);
                w=h*originalW/originalH;
                const foot=cfg.feet?_mobImgAnchor(body).bc-(cfg.lift||0):.52;
                x=rect.left+(rect.width-w)*.5;
                y=rect.top+rect.height*foot-h*(cfg.ay??.55);
            }
            if(!w||!h)continue;
            if(!effect.el?.isConnected){
                const el=document.createElement('div');
                el.className='vfx-spell vfx-mobskill g-battle-vfx';
                if(!_vfxAdd(el,null,1))continue;
                effect.el=el;
            }
            const el=effect.el;
            el.style.left=x+'px';el.style.top=y+'px';el.style.width=w+'px';el.style.height=h+'px';
            GiranBattleFx.framePosition(el,art,Math.min(frame,count-1));
        }
    } catch (e) {}
}


function _vfxQueueDmg(m) {
    if (!m) return;
    let prev = (m._vfxHp == null) ? m.curHp : m._vfxHp;
    let d = prev - m.curHp;
    const shieldLoss = _shieldForReadout.get(m) || 0;
    if (shieldLoss) _shieldForReadout.delete(m);
    m._vfxHp = m.curHp;
    let big = m._vfxBig; m._vfxBig = false;   
    if (d > 0 && m.curHp > 0 && !document.hidden && typeof playMobHurt === 'function') { try { playMobHurt(m); } catch (e) {} }   
    if (window.__vfxOff && window.__vfxNumOff) return;
    if ((d > 0 || shieldLoss > 0) && m.curHp > 0 && !document.hidden) {
        let ele = (m.justHit && m.justHit !== true) ? m.justHit : 'normal';
        window.__dimMapHit?.(m,ele);
        _vfxPending.push({ uid: m.uid, dmg: Math.max(0,d), shield: Math.ceil(shieldLoss), ele, big });
    }
}
function _vfxBodyRect(uid, list) {
    const projected = window.GiranCombat?.field?.mobRect(uid, 'body');
    if (projected) return projected;
    const slot = list?.querySelector('.mob-target[data-uid="' + uid + '"]');
    if (!slot) return null;
    return _elRectCached(slot.querySelector('.mob-img-inner') || slot.querySelector('.mob-img-wrap') || slot);
}

function _vfxDamageReadout(r, heading, dmg, shield, ele, big, parent) {
    if ((!dmg && !shield) || r.left + r.width < 0 || r.left > _vfxViewportWidth || r.top + r.height < 0 || r.top > _vfxViewportHeight) return;
    const center = r.left + r.width / 2;
    const rowGap = dmg && shield ? (big ? 46 : 34) : 0;
    let x = center, y = (heading ? heading.top - 12 : r.top - 44) - rowGap;
    if (y < 100) {
        
        const headCenter = heading ? heading.left + heading.width / 2 : center;
        const lane = (heading ? heading.width / 2 : 46) + 64;
        x = headCenter + (headCenter < _vfxViewportWidth / 2 ? lane : -lane);
        y = Math.max(106, r.top + r.height * .3 - rowGap);
    }
    x = Math.max(62, Math.min(_vfxViewportWidth - 62, x));
    if (dmg) _vfxNumber(x, y, dmg, ele, big, parent);
    if (shield) _vfxNumber(x, y + rowGap, shield, 'shield', false, parent);
}

function _vfxFlush() {
    _vfxFlushFrame = 0;
    if (!_vfxPending.length) return;
    const hits = _vfxPending;
    _vfxPending = [];
    _vfxPendingMisses = 0;
    if (document.hidden || (window.__vfxOff && window.__vfxNumOff)) return;
    const list = document.getElementById('mob-list');
    const rects = new Map();
    for (const hit of hits) {
        
        if (hit.atDeath) rects.set(hit.uid, hit.atDeath);
    }
    for (const hit of hits) {
        if (!hit.bodyAtMiss && !rects.has(hit.uid)) rects.set(hit.uid, {
            body: _vfxBodyRect(hit.uid, list),
            heading: window.__vfxNumOff ? null : window.GiranCombat?.field?.mobRect(hit.uid, 'heading')
        });
    }
    const layer = _vfxLayer();
    const numbers = document.createDocumentFragment();
    const fieldReady = !!window.GiranCombat?.field?.ready();
    for (const hit of hits) {
        const target = rects.get(hit.uid);
        const r = hit.bodyAtMiss || target?.body, heading = target?.heading;
        if (!r?.width) continue;
        const x = r.left + r.width / 2, y = r.top + r.height * .4;
        if (!window.__vfxNumOff && layer.childElementCount + numbers.childElementCount < 200) {
            if (hit.miss) _vfxNumber(x + Math.random() * 18 - 9, y, '\u672a\u547d\u4e2d', 'miss', false, numbers);
            else _vfxDamageReadout(r, heading, hit.dmg, hit.shield, hit.ele, hit.big, numbers);
        }
        if (!hit.miss && !hit.atDeath && !window.__vfxOff && layer.childElementCount + numbers.childElementCount < 150) {
            _vfxBlood(x, r.top + r.height * .45, hit.big, layer, fieldReady);
        }
    }
    if (numbers.firstChild) layer.append(numbers);
}
function _vfxRequestFlush() {
    if (_vfxPending.length && !_vfxFlushFrame) _vfxFlushFrame = requestAnimationFrame(_vfxFlush);
}
function vfxMiss(mob) {
    if (window.__vfxNumOff || !mob || document.hidden || (typeof state !== 'undefined' && state.ff && window.GiranCombat?.offline() !== false)) return;
    if (_vfxPendingMisses >= 60) return;
    _vfxPendingMisses++;
    
    const bodyAtMiss = window.GiranCombat?.field?.mobRect(mob.uid,'body');
    _vfxPending.push({uid: mob.uid, miss: true, bodyAtMiss});
    _vfxRequestFlush();
}
const _numberPools={plain:[],tagged:[]};


const _liveNumbers=[], _numberFusion=document.documentElement.dataset.playMode==='fusion';
function _numCap(){
    if (!_numberFusion) return 0;
    try { if (window.AFK_TOGGLES && AFK_TOGGLES.enabled('vfxnum15')) return 15; } catch (e) {}
    return 8;
}


function _vfxInk(holder) {
    const glow=document.createElement('i'),ink=document.createElement('span');
    const under=document.createTextNode(''),over=document.createTextNode('');
    glow.className='vfx-dmg-glow';glow.style.display='none';glow.setAttribute('aria-hidden','true');
    ink.className='vfx-dmg-ink';
    glow.append(under);ink.append(over);holder.append(glow,ink);
    return {get data(){return over.data;},set data(v){under.data=v;over.data=v;}};
}
function _vfxNumber(x, y, dmg, ele, big, parent) {
    if (window.__vfxNumOff) return;   
    const tagged=big==='crit'||big==='heavy',pool=tagged?_numberPools.tagged:_numberPools.plain;
    let el=pool.pop();
    if (!el) {
        el=document.createElement('div');
        if (tagged) {
            const tag=document.createElement('span'),value=document.createElement('span');
            tag.className='vfx-dmg-tag';value.className='vfx-dmg-value';
            el.dmTag=document.createTextNode('');tag.append(el.dmTag);
            el.dmValue=_vfxInk(value);el.append(tag,value);
        } else el.dmValue=_vfxInk(el);
    }
    let isMiss = ele === 'miss';
    el.className = 'vfx-dmg' + (big ? ' vfx-crit' : '') + (big === 'crit' ? ' vfx-critical' : (big === 'heavy' ? ' vfx-heavy' : '')) + (isMiss ? ' vfx-miss' : '');
    el.style.left = x + 'px'; el.style.top = y + 'px';
    if (!isMiss) el.style.setProperty('--vfx-anchor-x',el.style.left);
    el.style.color = isMiss ? 'rgba(203,213,225,.78)' : (big === 'crit' ? '#ff3b30' : (big === 'heavy' ? '#ffd54f' : (_VFX_ELE_COLOR[ele] || '#f1f5f9')));   
    el.style.fontSize = (isMiss ? 14 : (big ? 38 : 26)) + 'px';
    const dmgText = dmg >= 10000 ? (dmg / 1000).toFixed(1) + 'k' : ('' + dmg);
    if (tagged) el.dmTag.data=big==='crit'?'\u7206\u64ca':'\u91cd\u64ca';
    el.dmValue.data=ele==='shield'?'\u8b77\u76fe '+dmgText:dmgText;
    if (ele==='shield') el.style.color='#93c5fd';
    if (!_vfxAdd(el, parent, tagged?2:0, true)) { if(pool.length<64)pool.push(el); return; }
    const release=event=>{
        if (event && event.target!==el) return;
        clearTimeout(el.dmTimer);el.onanimationend=null;el.remove();
        el.dmCombo?.remove();
        { const at=_liveNumbers.indexOf(el); if (at>=0) _liveNumbers.splice(at,1); }
        if (pool.length<64) pool.push(el);
    };
    el.onanimationend=release;
    el.dmTimer=setTimeout(release,1400);
    const cap=_numCap();
    if (cap) {
        el.dmRelease=release;
        _liveNumbers.push(el);
        while (_liveNumbers.length>cap) _liveNumbers[0].dmRelease();
    }
    return el;
}

const _VFX_BLOOD_COLORS = ['#7f1d1d', '#991b1b', '#b91c1c', '#dc2626', '#ef4444'];
const _fieldBlood = [];
let _bloodFrame = 0, _fieldBloodCount = 0, _bloodCanvas = null, _bloodContext = null;
let _bloodLayer = null, _bloodWidth = 0, _bloodHeight = 0, _bloodDirty = null;
const _bloodSize = new ResizeObserver(entries => {
    for (const entry of entries) {
        if (entry.target !== _bloodLayer) continue;
        _bloodWidth = Math.round(entry.contentRect.width);
        _bloodHeight = Math.round(entry.contentRect.height);
        if (_fieldBlood.length && !_bloodFrame && _bloodWidth && _bloodHeight) {
            _bloodFrame = setTimeout(() => _advanceBlood(performance.now()),28);
        }
    }
});
function _clearFieldBlood() {
    if (_bloodFrame) clearTimeout(_bloodFrame);
    _bloodFrame = 0;
    _fieldBlood.length = 0;
    _fieldBloodCount = 0;
    _bloodDirty = null;
    if (_bloodCanvas?.isConnected) {
        _bloodContext.clearRect(0, 0, _bloodCanvas.width, _bloodCanvas.height);
        _bloodCanvas.remove();
    }
}
function _paintBlood(b,now) {
    const ctx=_bloodContext;
    for (const drop of b.drops) {
        const t=Math.min(1,(now-b.start)/drop.duration);
        if (t===1) continue;
        const u=1-(1-t)*(1-t),a=Math.min(1,u/.4),z=Math.max(0,(u-.4)/.6);
        const x=b.x+drop.dx*(.7*a+.3*z),y=b.y+drop.up*a+drop.fall*z;
        ctx.globalAlpha=(.9-.05*a)*(1-z);ctx.fillStyle=drop.color;
        ctx.beginPath();ctx.arc(x,y,drop.radius*(1-.55*z),0,Math.PI*2);ctx.fill();
    }
}
function _advanceBlood(now) {
    _bloodFrame = 0;
    if (document.hidden || window.__vfxOff || !_bloodLayer?.isConnected) { _clearFieldBlood(); return; }
    if (!_bloodWidth || !_bloodHeight) return;
    if (!_bloodCanvas) {
        _bloodCanvas = document.createElement('canvas');
        _bloodCanvas.className = 'vfx-blood-spray';
        _bloodCanvas.style.cssText = 'position:absolute;inset:0;pointer-events:none';
        _bloodCanvas.setAttribute('aria-hidden', 'true');
        _bloodContext = _bloodCanvas.getContext('2d');
    }
    if (_bloodCanvas.width !== _bloodWidth) _bloodCanvas.width = _bloodWidth;
    if (_bloodCanvas.height !== _bloodHeight) _bloodCanvas.height = _bloodHeight;
    if (!_bloodCanvas.isConnected && !_vfxAdd(_bloodCanvas,_bloodLayer,1)) { _clearFieldBlood(); return; }
    if (_bloodDirty) {
        const {left, top, right, bottom} = _bloodDirty;
        _bloodContext.clearRect(left, top, right-left, bottom-top);
        _bloodDirty = null;
    }
    for (let i=_fieldBlood.length-1;i>=0;i--) {
        const b=_fieldBlood[i];
        
        if (b.firstFrame) {
            b.start = now - Math.min(90, Math.max(16, now - b.start));
            b.firstFrame = false;
        }
        if (now-b.start>=b.life) { _fieldBlood.splice(i,1); _fieldBloodCount-=b.drops.length; }
    }
    if (!_fieldBlood.length) { _bloodCanvas.remove(); return; }
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    for (const b of _fieldBlood) {
        _paintBlood(b,now);
        left = Math.min(left,b.x); right = Math.max(right,b.x);
        top = Math.min(top,b.y); bottom = Math.max(bottom,b.y);
    }
    _bloodDirty = {left:left-72, top:top-72, right:right+72, bottom:bottom+72};
    _bloodFrame = setTimeout(() => _advanceBlood(performance.now()),28);
}
function _vfxBlood(cx, cy, big, layer = _vfxLayer()) {
    if (_vfxMute()) return;
    const n = big ? 7 : 3;   
    {
        if (_fieldBlood.length >= 8) return;
        if (layer !== _bloodLayer) {
            _clearFieldBlood();
            _bloodSize.disconnect();
            _bloodLayer = layer;
            _bloodWidth = _vfxViewportWidth;
            _bloodHeight = _vfxViewportHeight;
            _bloodSize.observe(layer);
        }
        const b={x:cx,y:cy,start:performance.now(),firstFrame:true,drops:[],life:0};
        for (let i=0;i<n;i++) {
            const radius=(1.3+Math.random()*(big?2.1:1.4))/2,color=_VFX_BLOOD_COLORS[(Math.random()*5)|0];
            const ang=Math.random()*Math.PI*2,dist=(big?22:14)+Math.random()*(big?22:15);
            const dx=Math.cos(ang)*dist,up=Math.sin(ang)*dist*.55-(5+Math.random()*9);
            const fall=16+Math.random()*(big?30:20),duration=360+Math.random()*240;
            b.drops.push({radius,color,dx,up,fall,duration});b.life=Math.max(b.life,duration);
        }
        _fieldBlood.push(b);_fieldBloodCount+=n;
        if (!_bloodFrame && _bloodWidth && _bloodHeight) _advanceBlood(performance.now());
        return;
    }
}



let _mobAnchorCache = {};
function _mobImgAnchor(imgEl) {
    let fallback = { vc: 0.66, hc: 0.5, bc: 0.95, tc: 0.37 };   
    try {
        if (!imgEl) return fallback;
        let key = imgEl.currentSrc || imgEl.src;
        if (!key) return fallback;
        if (_mobAnchorCache[key]) return _mobAnchorCache[key];
        if (!imgEl.complete || !imgEl.naturalWidth) return fallback;   
        let cw = Math.min(imgEl.naturalWidth, 96), ch = Math.min(imgEl.naturalHeight, 96);
        let cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
        let ctx = cv.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(imgEl, 0, 0, cw, ch);
        let d;
        try { d = ctx.getImageData(0, 0, cw, ch).data; }
        catch (e) { _mobAnchorCache[key] = fallback; return fallback; }   
        let minX = cw, maxX = -1, minY = ch, maxY = -1;
        for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
            if (d[(y * cw + x) * 4 + 3] > 16) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
        }
        if (maxY < 0) { _mobAnchorCache[key] = fallback; return fallback; }   
        let res = { vc: (minY + maxY) / 2 / ch, hc: (minX + maxX) / 2 / cw, bc: (maxY + 1) / ch, tc: minY / ch };
        _mobAnchorCache[key] = res;
        return res;
    } catch (e) { return fallback; }
}


function vfxKill(mob) {
    try {
        if (!mob) return;
        window.__dimMapHit?.(mob,mob.justHit);
        if (document.hidden) return;   
        if (typeof state !== 'undefined' && state.ff && !state.ffSmall && window.GiranCombat?.offline() !== false) return;
        
        let ml = document.getElementById('mob-list');
        let slot = ml && ml.querySelector('.mob-target[data-uid="' + mob.uid + '"]');
        if (!slot) return;
        let box = slot.querySelector('.mob-img-inner') || slot.querySelector('.mob-img-wrap') || slot;   
        const field = window.GiranCombat?.field;
        const hitBody = field?.mobRect(mob.uid,'body');
        let r = field?.mobRect(mob.uid) || hitBody || window.__afkSlotRectCached?.(mob.uid) || _elRectCached(box);   
        if (r.width === 0) return;
        const _img = box.querySelector('img:not(.mob-anim-shadow):not(.mob-anim-weapon):not(.mob-anim-weapon2)');
        let bcx = r.left + r.width / 2, bcy = r.top + r.height / 2;   
        _vfxLastKillRect = { left: r.left, top: r.top, width: r.width, height: r.height };   
        let layer = _vfxLayer();
        
        const absorbed = _shieldForReadout.get(mob);
        if (absorbed) _shieldForReadout.delete(mob);
        if (!window.__vfxNumOff) { let _prev = (mob._vfxHp != null) ? mob._vfxHp : (mob.hp || 0);   
          let _kdmg = Math.floor(_prev - mob.curHp);   
          let _kbig = mob._vfxBig; mob._vfxBig = false;   
          if (layer.childElementCount < 200) {
              let _kele = (mob.justHit && mob.justHit !== true) ? mob.justHit : 'normal';
              let head = hitBody;
              if (!head) {
                  const ink = _mobImgAnchor(_img);
                  head = {left:r.left + r.width*(ink.hc-.5), top:r.top + r.height*Math.max(0,ink.vc-.45), width:r.width,height:r.height};
              }
              const heading = field?.mobRect(mob.uid,'heading');
              _vfxPending.push({uid:mob.uid, atDeath:{body:head,heading}, dmg:Math.max(0,_kdmg),
                  shield:Math.ceil(absorbed || 0), ele:_kele, big:_kbig});
              _vfxRequestFlush();
          }
        }
        
        let _da = (mob._giranArt || MOB_ANIM_8DIR.has(mob.n))
            ? _mob8Cache[(mob._giranArt || mob.n) + '#' + (mob._face8Loaded ?? 6)]
            : ((typeof _mobAnimCache !== 'undefined') ? _mobAnimCache[mob.n] : null);
        let _deathSeq = (_da && _da !== 'probing' && _da.death) ? _da.death : null;
        
        if (_deathGhostCount < 12) {
            
            try {
                if (_deathSeq && _img && _img.src && _img.naturalWidth !== 0) {   
                    let gh = document.createElement('img');
                    gh.className = 'vfx-ghost'; gh.src = _img.src;
                    
                    let _ir = window.GiranCombat?.field?.mobRect(mob.uid,'image') || _elRectCached(_img);
                    let _grx = _ir.width > 0 ? (_ir.left + _ir.width / 2) : bcx, _gry = _ir.width > 0 ? (_ir.top + _ir.height / 2) : bcy;
                    let _grw = _ir.width > 0 ? _ir.width : r.width, _grh = _ir.width > 0 ? _ir.height : r.height;
                    gh.style.left = _grx + 'px'; gh.style.top = _gry + 'px';   
                    gh.style.width = _grw + 'px'; gh.style.height = _grh + 'px';
                    const ink = _mobImgAnchor(_img);
                    gh.style.transformOrigin = (ink.hc * 100).toFixed(1) + '% ' + (ink.vc * 100).toFixed(1) + '%';
                    _vfxAdd(gh,layer,3);
                    if (_deathSeq) {   
                        _deathGhostCount++;   
                        let _dghReleased = false;
                        let _release = () => { if (_dghReleased) return; _dghReleased = true; _deathGhostCount = Math.max(0, _deathGhostCount - 1); };
                        gh.src = _deathSeq[0].src;
                        
                        let _ghW = [];
                        for (let _wk of ['weapon', 'weapon2']) {
                            let _wd = _da[_wk] && _da[_wk].death;
                            if (_wd && _wd.length && _wd[0]) {
                                let g2 = document.createElement('img');
                                g2.className = 'vfx-ghost'; g2.src = _wd[0].src;
                                g2.style.left = gh.style.left; g2.style.top = gh.style.top;
                                g2.style.width = gh.style.width; g2.style.height = gh.style.height;
                                g2.style.transformOrigin = gh.style.transformOrigin;
                                g2.style.mixBlendMode = 'screen';
                                _vfxAdd(g2,layer,3);
                                _ghW.push({ el: g2, seq: _wd });
                            }
                        }
                        let _fi = 0, _fint = setInterval(() => {
                            _fi++;
                            if (_fi < _deathSeq.length) { gh.src = _deathSeq[_fi].src; _ghW.forEach(W => { if (W.seq[_fi]) W.el.src = W.seq[_fi].src; }); }
                            else { clearInterval(_fint); try { gh.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: 'ease-out' }).onfinish = () => { gh.remove(); _release(); }; } catch (e) { gh.remove(); _release(); } _ghW.forEach(W => { try { W.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: 'ease-out' }).onfinish = () => W.el.remove(); } catch (e) { W.el.remove(); } }); }
                        }, 1000 / MOB_ANIM_FPS);
                        setTimeout(() => { try { clearInterval(_fint); if (gh.isConnected) gh.remove(); _ghW.forEach(W => { if (W.el.isConnected) W.el.remove(); }); } catch (e) {} _release(); }, _deathSeq.length * (1000 / MOB_ANIM_FPS) + 2000);   
                    }   
                } else if (_img && _img.src && _img.naturalWidth !== 0 && typeof MOB_ANIM_NAMES !== 'undefined' && MOB_ANIM_NAMES.has(mob.n)) {
                    
                    
                    _deathGhostCount++;
                    let _fgDone = false; let _fgRelease = () => { if (_fgDone) return; _fgDone = true; _deathGhostCount = Math.max(0, _deathGhostCount - 1); };
                    let gh2 = document.createElement('img'); gh2.className = 'vfx-ghost'; gh2.src = _img.src;
                    let _ir2 = window.GiranCombat?.field?.mobRect(mob.uid,'image') || _elRectCached(_img);
                    gh2.style.left = (_ir2.width > 0 ? (_ir2.left + _ir2.width / 2) : bcx) + 'px'; gh2.style.top = (_ir2.width > 0 ? (_ir2.top + _ir2.height / 2) : bcy) + 'px';
                    gh2.style.width = (_ir2.width > 0 ? _ir2.width : r.width) + 'px'; gh2.style.height = (_ir2.width > 0 ? _ir2.height : r.height) + 'px';
                    _vfxAdd(gh2,layer,3);
                    try { gh2.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, easing: 'ease-out' }).onfinish = () => { gh2.remove(); _fgRelease(); }; } catch (e) { gh2.remove(); _fgRelease(); }
                    setTimeout(() => { try { if (gh2.isConnected) gh2.remove(); } catch (e) {} _fgRelease(); }, 900);   
                }
            } catch (e) {}
            
            try {
                let _dfCfg = (typeof MOB_ANIM_DEATH_FX !== 'undefined') ? MOB_ANIM_DEATH_FX[mob.n] : null;
                if (_dfCfg) {
                    const art=GiranBattleFx.deaths[mob.n];
                    if(art){
                        const sx=r.width/_dfCfg.anchored.bw,sy=r.height/_dfCfg.anchored.bh;
                        const de=document.createElement('div');
                        de.className='vfx-spell g-battle-vfx';
                        de.style.mixBlendMode='screen';
                        de.style.width=(_dfCfg.ew*sx)+'px';de.style.height=(_dfCfg.eh*sy)+'px';
                        de.style.left=(r.left+_dfCfg.anchored.ox*sx)+'px';de.style.top=(r.top+_dfCfg.anchored.oy*sy)+'px';
                        if(_vfxAdd(de,layer,3)){
                            const frames=art[5].map((_,i)=>i),ms=frames.length*1000/MOB_ANIM_FPS;
                            GiranBattleFx.sequence(de,art,frames,ms);
                            de.animate([{opacity:1},{opacity:1,offset:ms/(ms+280)},{opacity:0}],
                                {duration:ms+280}).onfinish=()=>de.remove();
                            setTimeout(()=>de.remove(),ms+400);
                        }
                    }
                }
            } catch (e) {}
            
            
        }
        
        if (!window.__vfxOff && mob.boss) {   
            let bv = document.getElementById('battle-view'); let br = bv && _elRectCached(bv);
            if (br && br.width > 0) {
                let fl = document.createElement('div'); fl.className = 'vfx-areaflash';
                fl.style.left = br.left + 'px'; fl.style.top = br.top + 'px'; fl.style.width = br.width + 'px'; fl.style.height = br.height + 'px';
                fl.style.background = 'radial-gradient(circle, rgba(255,255,255,.6), rgba(255,213,79,.25) 45%, rgba(255,213,79,0) 75%)';
                fl.style.animation = 'vfxBossFlash .7s ease-out forwards';
                _vfxAdd(fl,layer,1); fl.addEventListener('animationend', () => fl.remove(), { once: true }); setTimeout(() => { if (fl.parentNode) fl.remove(); }, 1200);
            }
        }
    } catch (e) {}
}

function vfxLevelUp() {
    try {
        if (_vfxMute()) return;
        let bv = document.getElementById('battle-view');
        let r = bv ? _elRectCached(bv) : null;
        if (!r || r.width === 0) { let hb = document.getElementById('bar-hp'); r = hb ? _elRectCached(hb) : null; }
        if (!r || r.width === 0) return;
        let cx = r.left + r.width / 2, cy = r.top + r.height * 0.5;
        let layer = _vfxLayer();
        if (bv && _elRectCached(bv).width > 0) {
            let br = _elRectCached(bv);
            let fl = document.createElement('div'); fl.className = 'vfx-areaflash';
            fl.style.left = br.left + 'px'; fl.style.top = br.top + 'px'; fl.style.width = br.width + 'px'; fl.style.height = br.height + 'px';
            fl.style.background = 'radial-gradient(circle, rgba(255,213,79,.42), rgba(255,213,79,0) 70%)';
            fl.style.animation = 'vfxLvFlash .9s ease-out forwards';
            _vfxAdd(fl,layer,1); fl.addEventListener('animationend', () => fl.remove(), { once: true }); setTimeout(() => { if (fl.parentNode) fl.remove(); }, 1500);
        }
        for (let i = 0; i < 2; i++) {
            let ring = document.createElement('div'); ring.className = 'vfx-lvring';
            let sz = 90 + i * 44;
            ring.style.left = cx + 'px'; ring.style.top = cy + 'px'; ring.style.width = sz + 'px'; ring.style.height = sz + 'px';
            ring.style.animation = 'vfxLvRing ' + (0.7 + i * 0.15) + 's ease-out forwards';
            _vfxAdd(ring,layer,1); ring.addEventListener('animationend', () => ring.remove(), { once: true }); setTimeout(() => { if (ring.parentNode) ring.remove(); }, 1500);
        }
        let t = document.createElement('div'); t.className = 'vfx-lvtext';
        t.style.left = cx + 'px'; t.style.top = cy + 'px'; t.style.fontSize = '26px';
        t.textContent = 'LEVEL UP!  Lv.' + player.lv;
        t.style.animation = 'vfxLvText 1.5s ease-out forwards';
        _vfxAdd(t,layer,1); t.addEventListener('animationend', () => t.remove(), { once: true }); setTimeout(() => { if (t.parentNode) t.remove(); }, 2200);
        let n = 18;
        for (let i = 0; i < n; i++) {
            let sp = document.createElement('div'); sp.className = 'vfx-particle';
            let sz = 4 + Math.random() * 4; sp.style.width = sz + 'px'; sp.style.height = sz + 'px';
            sp.style.left = cx + 'px'; sp.style.top = cy + 'px'; sp.style.background = '#ffd54f'; sp.style.boxShadow = '0 0 7px #ffca28';
            _vfxAdd(sp,layer,1);
            let ang = Math.PI * 2 * (i / n) + Math.random() * 0.4; let dist = 60 + Math.random() * 70;
            let dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist;
            sp.animate(
                [ { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
                  { transform: 'translate(calc(-50% + ' + dx.toFixed(1) + 'px), calc(-50% + ' + dy.toFixed(1) + 'px)) scale(.2)', opacity: 0 } ],
                { duration: 650 + Math.random() * 350, easing: 'cubic-bezier(.15,.7,.3,1)' }
            ).onfinish = () => sp.remove();
        }
    } catch (e) {}
}


let _vfxRectCache = new Map(), _vfxRectAt = 0;

let _rectEp = { at: 0, map: new WeakMap(), els: new Set() };
function _rectCopy(b) { return { left: b.left, top: b.top, width: b.width, height: b.height, right: b.right, bottom: b.bottom, x: b.x, y: b.y }; }



function _elRectCached(el) {
    if (!el || !el.getBoundingClientRect) return null;
    let _now = performance.now();
    if (_now - _rectEp.at > 80 || _now < _rectEp.at) {
        let prev = _rectEp.els;
        _rectEp = { at: _now, map: new WeakMap(), els: new Set() };
        try { let ml = document.getElementById('mob-list'); if (ml) ml.querySelectorAll('.mob-target .mob-img-inner').forEach(e => prev.add(e)); } catch (e) {}
        prev.add(el);
        prev.forEach(e => { if (e && e.isConnected) _rectEp.map.set(e, _rectCopy(e.getBoundingClientRect())); });
    }
    _rectEp.els.add(el);
    let r = _rectEp.map.get(el);
    if (!r) { r = _rectCopy(el.getBoundingClientRect()); _rectEp.map.set(el, r); }
    return _rectCopy(r);
}
window.__afkRect = _elRectCached;
function _vfxSlotRect(uid) {
    let _now = performance.now();
    if (_now - _vfxRectAt > 60) { _vfxRectCache.clear(); _vfxRectAt = _now; }
    if (_vfxRectCache.has(uid)) { let c = _vfxRectCache.get(uid); return c ? Object.assign({}, c) : null; }
    let _r = _vfxSlotRect0(uid); _vfxRectCache.set(uid, _r); return _r ? Object.assign({}, _r) : null;
}
function _vfxSlotRect0(uid) {
    let ml = document.getElementById('mob-list');
    let slot = ml && ml.querySelector('.mob-target[data-uid="' + uid + '"]');
    if (!slot) return null;
    let box = slot.querySelector('.mob-img-inner') || slot.querySelector('.mob-img-wrap') || slot;   
    let r = window.GiranCombat?.field?.mobRect(uid) || _elRectCached(box);
    return (r.width > 0) ? { left: r.left, top: r.top, width: r.width, height: r.height } : null;
}
function _vfxProjectile(rect, ele) {
    if (!rect || _vfxMute()) return;
    try {
        GiranBattleFx.spell(ele === 'axe' ? '\u6230\u65a7\u6295\u64f2' : '\u9b54\u529b\u5f48', player, [{rect}], {element:ele});
    } catch (e) {}
}





const ARROW_FX_MS = 200;      


function playArrowFx(who, target, delayMs) {
    try {
        if (_vfxMute() || !who || !target) return;   
        if (who !== player) return;   
        let wpn = (who.eq && who.eq.wpn) ? DB.items[who.eq.wpn.id] : null;
        if (!wpn || !wpn.isBow) return;   
        let fire = () => {
            if (_vfxMute()) return;
            let rect = _vfxSlotRect(target.uid); if (!rect) return;
            let layer = _vfxLayer(); if (layer.childElementCount > 120) return;
            
            let sx, sy, sr = _partyMemberRect(who);
            if (sr) { sx = sr.left + sr.width / 2; sy = sr.top + sr.height * 0.35; }
            else {
                let bv = document.getElementById('battle-view'), br = bv && _elRectCached(bv);
                if (!br || br.width === 0) return;
                sx = br.left + br.width / 2; sy = br.bottom - 10;
            }
            let tx = rect.left + rect.width / 2, ty = rect.top + rect.height * 0.45;
            
            let _dir = (typeof _vec2dir === 'function') ? _vec2dir(tx - sx, ty - sy) : 0;
            const sheet=GiranBattleFx.special.arrows;
            if (!sheet) return;
            const el=document.createElement('div');
            el.className='vfx-arrow g-battle-vfx';
            el.setAttribute('aria-hidden','true');
            el.style.width=el.style.height='38px';
            el.style.left=sx+'px';el.style.top=sy+'px';
            if (!_vfxAdd(el, layer, 1)) return;
            GiranBattleFx.framePosition(el,sheet,_dir);
            setTimeout(() => el.remove(), ARROW_FX_MS+80);
            let dx = tx - sx, dy = ty - sy;
            el.animate(
                [ { transform: 'translate(-50%,-50%)', opacity: .95 },
                  { transform: 'translate(calc(-50% + ' + dx.toFixed(1) + 'px), calc(-50% + ' + dy.toFixed(1) + 'px))', opacity: 1 } ],
                { duration: ARROW_FX_MS, easing: 'cubic-bezier(.35,.05,.6,1)' }
            ).onfinish = () => el.remove();
        };
        if (delayMs > 0) setTimeout(fire, delayMs); else fire();
    } catch (e) {}
}

function vfxRareDrop(name) {
    try {
        if (_vfxMute()) return;
        let rect = _vfxLastKillRect;
        if (!rect || rect.width === 0) { let bv = document.getElementById('battle-view'); let br = bv && _elRectCached(bv); if (br && br.width > 0) rect = { left: br.left, top: br.top, width: br.width, height: br.height }; }
        if (!rect) return;
        let cx = rect.left + rect.width / 2, cy = rect.top + rect.height * 0.4;
        let layer = _vfxLayer();
        let t = document.createElement('div'); t.className = 'vfx-lvtext';
        t.style.left = cx + 'px'; t.style.top = cy + 'px'; t.style.fontSize = '20px'; t.style.color = '#ffe08a';
        t.textContent = '\u2726 ' + (name || '\u7a00\u6709\u6389\u843d') + ' \u2726';
        t.style.animation = 'vfxLvText 1.6s ease-out forwards';
        _vfxAdd(t,layer,1); t.addEventListener('animationend', () => t.remove(), { once: true }); setTimeout(() => { if (t.parentNode) t.remove(); }, 2300);
        let n = 16;
        for (let i = 0; i < n; i++) {
            let sp = document.createElement('div'); sp.className = 'vfx-particle';
            let sz = 4 + Math.random() * 4; sp.style.width = sz + 'px'; sp.style.height = sz + 'px';
            sp.style.left = cx + 'px'; sp.style.top = cy + 'px'; sp.style.background = '#ffe082'; sp.style.boxShadow = '0 0 8px #ffca28, 0 0 14px #ffb300';
            _vfxAdd(sp,layer,1);
            let ang = Math.PI * 2 * (i / n) + Math.random() * 0.4, dist = 40 + Math.random() * 55;
            let dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 8;
            sp.animate([ { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: 'translate(calc(-50% + ' + dx.toFixed(1) + 'px), calc(-50% + ' + dy.toFixed(1) + 'px)) scale(.2)', opacity: 0 } ], { duration: 600 + Math.random() * 350, easing: 'cubic-bezier(.15,.7,.3,1)' }).onfinish = () => sp.remove();
        }
    } catch (e) {}
}

function vfxPlayerHit(dmg) {
    try {
        if (_vfxMute()) return;
        let frac = (player && player.mhp) ? dmg / player.mhp : 0;
        if (frac < 0.10) return;   
        let bv = document.getElementById('battle-view');
        if (bv) { bv.classList.remove('vfx-shake'); void bv.offsetWidth; bv.classList.add('vfx-shake'); bv.addEventListener('animationend', () => bv.classList.remove('vfx-shake'), { once: true }); }
        let bar = document.getElementById('bar-hp'); bar = bar && bar.parentElement;
        if (bar) { bar.classList.remove('vfx-hurt'); void bar.offsetWidth; bar.classList.add('vfx-hurt'); bar.addEventListener('animationend', () => bar.classList.remove('vfx-hurt'), { once: true }); }
    } catch (e) {}
}

function vfxCastShake() {
    try {
        if (_vfxMute()) return;
        let bv = document.getElementById('battle-view');
        if (bv) { bv.classList.remove('vfx-shake'); void bv.offsetWidth; bv.classList.add('vfx-shake'); bv.addEventListener('animationend', () => bv.classList.remove('vfx-shake'), { once: true }); }
    } catch (e) {}
}


const BOSS_ENTRANCE_FX = {
    '\u5b89\u5854\u745e\u65af':                 { m:'earth', a: '#e6c15a', b: '#7c4a1e', label: '\u5927\u5730\u4e4b\u9f8d\u3000\u5b89\u5854\u745e\u65af' },
    '\u6cd5\u5229\u6602':                   { m:'water', a: '#38bdf8', b: '#075985', label: '\u6df1\u6df5\u4e4b\u9f8d\u3000\u6cd5\u5229\u6602' },
    '\u5df4\u62c9\u5361\u65af':                 { m:'fire', a: '#ff6a2a', b: '#9a1616', label: '\u708e\u4e4b\u9f8d\u738b\u3000\u5df4\u62c9\u5361\u65af' },
    '\u6797\u5fb7\u62dc\u723e':                 { m:'wind', a: '#6ff0d6', b: '#0f766e', label: '\u66b4\u98a8\u4e4b\u9f8d\u3000\u6797\u5fb7\u62dc\u723e' },
    
    '\u88ab\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af':         { m:'earth', a: '#fcd34d', b: '#92400e', label: '\u4fb5\u8755\u4e4b\u9f8d\u3000\u88ab\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af' },
    '\u88ab\u4fb5\u8755\u7684\u72c2\u6012\u5b89\u5854\u745e\u65af':     { m:'fire', a: '#fb923c', b: '#9a3412', label: '\u72c2\u6012\u4e4b\u9f8d\u3000\u88ab\u4fb5\u8755\u7684\u72c2\u6012\u5b89\u5854\u745e\u65af' },
    '\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af':     { m:'dark', a: '#f87171', b: '#7f1d1d', label: '\u760b\u72c2\u4e4b\u9f8d\u3000\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af' },
    '\u5580\u746a\u7130\u738b':                 { m:'lightning', a: '#93c5fd', b: '#1e3a8a', label: '\u5580\u746a\u7130\u738b' },
    '\u5580\u746a\u5357\u738b':                 { m:'fire', a: '#fca5a5', b: '#7f1d1d', label: '\u5580\u746a\u5357\u738b' },
    '\u5580\u746a\u738b':                   { m:'light', a: '#e7e5e4', b: '#44403c', label: '\u5580\u746a\u738b' },
    '\u5409\u723e\u5854\u65af':                 { m:'lightning', a: '#2dd4f0', b: '#7c3aed', label: '\u7570\u754c\u9738\u4e3b\u3000\u5409\u723e\u5854\u65af' },
    '\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af':   { m:'dark', a: '#c98bff', b: '#4c1d95', label: '\u51a5\u7687\u3000\u4e39\u7279\u65af' },
    
    '\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u7389\u85fb':     { m:'dark', a: '#c084fc', b: '#701a75', label: '\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u3000\u7389\u85fb' },
    '\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u4e5d\u5c3e':     { m:'light', a: '#fbbf24', b: '#b45309', label: '\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u3000\u4e5d\u5c3e' },
    '\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u6bba\u751f\u77f3':   { m:'earth', a: '#a8a29e', b: '#44403c', label: '\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u3000\u6bba\u751f\u77f3' },
    '\u725b\u9b3c':                     { m:'wind', a: '#a3e635', b: '#3f6212', label: '\u5927\u5996\u3000\u725b\u9b3c' },
    '\u5de8\u5927\u9ab7\u9acf':                 { m:'water', a: '#7dd3fc', b: '#1e3a8a', label: '\u5de8\u5927\u9ab7\u9acf\u3000\u9913\u8005\u9ad1\u9acf' },
};
function vfxBossEntrance(mob, opts) {
    try {
        if (!mob || _vfxMute()) return;
        const cfg = BOSS_ENTRANCE_FX[mob.n];
        if (!mob.boss && !cfg) return;
        if (window.GiranBossRooms?.deferEntrance(mapState.current,mob,opts)) return;
        GiranBattleFx.entrance(mob,cfg,opts);
    } catch (e) {}
}



let _bossRageLast = {};
function vfxBossRage(mob) {
    try {
        if (!mob || document.hidden || window.__vfxOff) return;
        if (typeof state !== 'undefined' && state.ff && !state.ffSmall) return;   
        let cfg = BOSS_ENTRANCE_FX[mob.n];
        if (!cfg || !(Number(mob.rageHpPct) > 0)) return;
        let now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        if (_bossRageLast[mob.uid] && now - _bossRageLast[mob.uid] < 1200) return;
        _bossRageLast[mob.uid] = now;
        let bv = document.getElementById('battle-view');
        if (!bv || bv.classList.contains('hidden')) return;
        let r = _elRectCached(bv);
        if (r.width === 0 || r.height === 0) return;
        let layer = _vfxLayer();
        let cx = r.left + r.width / 2, cy = r.top + r.height * 0.55;
        let boxCss = 'position:absolute;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;pointer-events:none;border-radius:6px;';
        let a = '#fb3b45', b = '#7f1018';

        bv.classList.remove('vfx-bossshake'); void bv.offsetWidth; bv.classList.add('vfx-bossshake');
        bv.addEventListener('animationend', () => bv.classList.remove('vfx-bossshake'), { once: true });

        let flash = document.createElement('div');
        flash.style.cssText = boxCss + 'mix-blend-mode:screen;background:radial-gradient(circle at 50% 55%, #fff1a8 0%, ' + a + 'cc 15%, ' + b + '99 42%, transparent 73%);';
        _vfxAdd(flash,layer,1);
        flash.animate([{ opacity: 0 }, { opacity: 1, offset: .10 }, { opacity: .35, offset: .34 }, { opacity: 0 }], { duration: 1050, easing: 'ease-out' }).onfinish = () => flash.remove();

        let vig = document.createElement('div');
        vig.style.cssText = boxCss + 'background:radial-gradient(circle at 50% 55%, transparent 23%, rgba(70,0,8,.38) 54%, rgba(0,0,0,.88) 100%);';
        _vfxAdd(vig,layer,1);
        vig.animate([{ opacity: 0 }, { opacity: 1, offset: .18 }, { opacity: 0 }], { duration: 1250, easing: 'ease-out' }).onfinish = () => vig.remove();

        for (let i = 0; i < 4; i++) {
            let ring = document.createElement('div');
            ring.style.cssText = 'position:absolute;left:' + cx + 'px;top:' + cy + 'px;width:40px;height:40px;border-radius:50%;transform:translate(-50%,-50%);border:' + (5 - Math.min(i, 2)) + 'px solid ' + (i % 2 ? '#ffb347' : a) + ';box-shadow:0 0 26px ' + a + ',inset 0 0 16px ' + b + ';pointer-events:none;';
            _vfxAdd(ring,layer,1);
            ring.animate([
                { transform: 'translate(-50%,-50%) scale(.2)', opacity: .98 },
                { transform: 'translate(-50%,-50%) scale(' + (8 + i * 3.4) + ')', opacity: 0 }
            ], { duration: 780 + i * 145, delay: i * 95, easing: 'cubic-bezier(.12,.65,.24,1)' }).onfinish = () => ring.remove();
        }

        for (let i = 0; i < 6; i++) {
            let spark = document.createElement('i');
            let ang = (Math.PI * 2 * i / 6) + Math.random() * .28;
            let dist = 75 + Math.random() * Math.min(210, r.width * .28);
            let size = 3 + Math.random() * 5;
            spark.style.cssText = 'position:absolute;left:' + cx + 'px;top:' + cy + 'px;width:' + size + 'px;height:' + size + 'px;border-radius:50%;background:' + (i % 3 ? a : '#ffd166') + ';box-shadow:0 0 10px ' + a + ';pointer-events:none;';
            _vfxAdd(spark,layer,1);
            spark.animate([
                { transform: 'translate(-50%,-50%) scale(1.2)', opacity: 1 },
                { transform: 'translate(calc(-50% + ' + Math.cos(ang) * dist + 'px),calc(-50% + ' + Math.sin(ang) * dist + 'px)) scale(.15)', opacity: 0 }
            ], { duration: 620 + Math.random() * 520, delay: 90 + Math.random() * 180, easing: 'cubic-bezier(.14,.66,.28,1)' }).onfinish = () => spark.remove();
        }

        let banner = document.createElement('div');
        banner.className = 'vfx-boss-banner vfx-rage-banner';
        banner.style.left = cx + 'px';
        banner.style.top = (r.top + r.height * .30) + 'px';
        banner.style.color = '#ffb4b9';
        banner.style.textShadow = '0 0 8px #fff1a8, 0 0 18px ' + a + ', 0 0 34px ' + b + ', 0 2px 5px #000';
        banner.innerHTML = '<div class="vfx-boss-sub">\u25c6\u3000\u982d \u76ee \u72c2 \u66b4\u3000\u25c6</div><div class="vfx-boss-name">' + (cfg.label || mob.n) + '\u3000\u9677\u5165\u72c2\u66b4\uff01</div>';
        _vfxAdd(banner,layer,3);
        banner.animate([
            { opacity: 0, transform: 'translate(-50%,-50%) scale(1.8)' },
            { opacity: 1, transform: 'translate(-50%,-50%) scale(.96)', offset: .17 },
            { opacity: 1, transform: 'translate(-50%,-50%) scale(1.04)', offset: .72 },
            { opacity: 0, transform: 'translate(-50%,-50%) scale(1.14)' }
        ], { duration: 1900, easing: 'ease-out' }).onfinish = () => banner.remove();
    } catch (e) {}
}


const _VFX_PREF_KEY = 'lineage_vfx_off';
const _VFX_NUM_PREF_KEY = 'lineage_vfx_num_off';   
function _applyVfxPref() {
    let off = false;
    try { off = localStorage.getItem(_VFX_PREF_KEY) === '1'; } catch (e) {}
    window.__vfxOff = off;
    if (off) _vfxClearAll();
    let b = document.getElementById('btn-vfx-toggle');
    if (b) {
        b.textContent = off ? '\u2728 \u6230\u9b25\u7279\u6548\uff1a\u95dc\u9589' : '\u2728 \u6230\u9b25\u7279\u6548\uff1a\u958b\u555f';
        b.className = 'btn text-base w-72 py-2.5 ' + (off
            ? 'bg-rose-900 hover:bg-rose-800 border-rose-700'
            : 'bg-emerald-800 hover:bg-emerald-700 border-emerald-600');
    }
    
    let numOff = false;
    try { numOff = localStorage.getItem(_VFX_NUM_PREF_KEY) === '1'; } catch (e) {}
    window.__vfxNumOff = numOff;
    let bn = document.getElementById('btn-vfxnum-toggle');
    if (bn) {
        bn.textContent = numOff ? '\ud83d\udd22 \u50b7\u5bb3\u6578\u5b57\uff1a\u95dc\u9589' : '\ud83d\udd22 \u50b7\u5bb3\u6578\u5b57\uff1a\u958b\u555f';
        bn.className = 'btn text-base w-72 py-2.5 ' + (numOff
            ? 'bg-rose-900 hover:bg-rose-800 border-rose-700'
            : 'bg-emerald-800 hover:bg-emerald-700 border-emerald-600');
    }
}
function toggleVfxPref() {
    let off = !window.__vfxOff;
    try { localStorage.setItem(_VFX_PREF_KEY, off ? '1' : '0'); } catch (e) {}
    _applyVfxPref();
}
function toggleVfxNumPref() {   
    let off = !window.__vfxNumOff;
    try { localStorage.setItem(_VFX_NUM_PREF_KEY, off ? '1' : '0'); } catch (e) {}
    _applyVfxPref();
}



if (typeof castSkill === 'function' && !castSkill._vfxWrapped) {
    const originalCast=castSkill;
    castSkill=function(skId){
        const skill=DB.skills[skId], caster=player;
        const canPaint=skill&&!_vfxMute();
        const aim=canPaint?(window.GiranCombat?.pinned||mapState.mobs[mapState.targetIdx]):null;
        const records=canPaint&&skill.type==='atk'?mapState.mobs.filter(m=>m&&!m._dead).map(m=>({
            who:m,hp:m.curHp,rect:_vfxSlotRect(m.uid)
        })):[];
        const r=originalCast.apply(this,arguments);
        if(r){
            try{
                _playerMorphTrigger('skill',skId);
                if(canPaint&&!GiranBattleFx.hasQueued(skill.n,caster)){
                    const center=aim||mapState.mobs[mapState.targetIdx];
                    const hits=records.filter(row=>row.who.curHp<row.hp);
                    const target=records.find(row=>row.who===center);
                    if(hits.length)GiranBattleFx.spell(skill.n,caster,hits,{skill,id:skId,primary:center});
                    else if(target)GiranBattleFx.spell(skill.n,caster,[target],{skill,id:skId,miss:true});
                    else GiranBattleFx.queue(skill.n,caster,null,{skill,id:skId,self:true,kind:'buff',rect:_partyMemberRect(caster)});
                }
            }catch(e){}
        }
        return r;
    };
    castSkill._vfxWrapped=true;
}
if(typeof manualCast==='function'){
    const originalManual=manualCast;
    manualCast=function(skId){
        const skill=DB.skills[skId], caster=player;
        const canPaint=skill&&!_vfxMute();
        const aim=canPaint?(window.GiranCombat?.pinned||mapState.mobs[mapState.targetIdx]):null;
        const before=canPaint?caster.manualCd?.[skId]:null;
        const r=originalManual.apply(this,arguments);
        if(canPaint&&(caster.manualCd?.[skId]||0)>(before||0)&&!GiranBattleFx.hasQueued(skill.n,caster)){
            try{
                const misses=skill.mEff==='charm'||skill.mEff==='sense';
                GiranBattleFx.queue(skill.n,caster,misses?aim||mapState.mobs[mapState.targetIdx]:null,
                    {skill,id:skId,self:!misses,miss:misses});
            }catch(e){}
        }
        return r;
    };
}

function _captureMobHit(m) {
    if (m.justHit && (m._giranArt || MOB_ANIM_NAMES.has(m.n)) && (!m.boss || m._vfxBig === 'crit' || m._vfxBig === 'heavy' || m._spellHurt)) {
        if (m._giranArt || MOB_ANIM_8DIR.has(m.n)) _mobAnimTrigger(m, 'hurt');
        else { let _ha = _mobAnimCache[m.n]; if (_ha && _ha !== 'probing' && _ha.hurt && typeof _mobAnimTrigger === 'function') _mobAnimTrigger(m, 'hurt'); }
    }   
    try { _vfxQueueDmg(m); } catch(e){}   
    m.justHit = false;
    m._spellHurt = false;
}

const _mobBadgeW = { t: 0, w: {} };
function _fitMobBadges(html, row) {
    if (!html) return html;
    let tags = html.match(/<span[\s\S]*?<\/span>/g) || [];
    if (tags.length < 4) return html;
    let now = Date.now();
    if (now - _mobBadgeW.t > 3000) { _mobBadgeW.t = now; _mobBadgeW.w = {}; }   
    let W = _mobBadgeW.w[row];
    if (!W) { let el = document.querySelector('#mob-list .mob-target' + (row.trim() ? '.' + row.trim() : '')); W = _mobBadgeW.w[row] = Math.max(36, (el && el.offsetWidth || 82) - 28); }
    let size = t => { let n = 12; for (let c of t.replace(/<[^>]*>/g, '')) n += c.charCodeAt(0) > 255 ? 12 : 8; return Math.min(W, n); };
    let fits = list => { let rows = 1, x = 0; for (let w of list) { if (x && x + w > W) { rows++; x = 0; } x += w; } return rows <= 3; };
    let ws = tags.map(size);
    if (fits(ws)) return html;
    let n = tags.length - 1;
    while (n > 1 && !fits(ws.slice(0, n).concat(36))) n--;
    return tags.slice(0, n).join(' ') + ` <span class="px-1 rounded bg-slate-800 text-slate-200 text-[10px] font-bold">+${tags.length - n}</span>`;
}
function _renderMobsImpl() {
    if(state.ff) return; 
    _initMobListGuard();
    if(_mobPointerDown) { _mobRebuildPending = true; return; }   
    const worldCards=window.GiranCombat?.field ? [] : null;
    let _slotHtmls = [], _rageTransitions = [];   
    let _showMobEleFlag = (typeof _relicShowMobEle === 'function') && _relicShowMobEle();   

    let _back = backSlotsActive();                                   
    let _order = worldCards ? Array.from({length:mapState.mobs.length},(_,i)=>i) : (_back ? [0,1,2,3,4] : [0,1,2]);
    for(let _k = 0; _k < _order.length; _k++) {
        let i = _order[_k];
        let m = mapState.mobs[i];
        let _rowCls = (i >= 3) ? ' mob-back' : (_back ? ' mob-front' : '');   
        if (m) {
            let act = (i === mapState.targetIdx) ? 'active' : '';
            let _mi = mobStillImg(m._giranArt||m.n, m.img, true);   
            
            
            _captureMobHit(m);

            
            let _rageNow = m.curHp > 0 && typeof mobRageActive === 'function' && mobRageActive(m);
            if (_rageNow && !m._rageFxActive) { m._rageFxActive = true; _rageTransitions.push(m); }
            else if (!_rageNow && m._rageFxActive) m._rageFxActive = false;

            let _badgeTags = '';
            let _eleBadge = (_showMobEleFlag && m.e && m.e !== 'none')
                ? `<span class="px-1 rounded text-[10px] font-bold border" style="color:${(typeof RELIC_ELE_COLOR !== 'undefined' && RELIC_ELE_COLOR[m.e]) || '#cbd5e1'};background:rgba(15,23,42,.72);border-color:${(typeof RELIC_ELE_COLOR !== 'undefined' && RELIC_ELE_COLOR[m.e]) || '#cbd5e1'};" title="\u6575\u4eba\u5c6c\u6027\uff08\u5de8\u5927\u879e\u87fb\u7684\u8907\u773c\uff09">${(typeof RELIC_ELE_LABEL !== 'undefined' && RELIC_ELE_LABEL[m.e]) || ''}\u5c6c\u6027</span>`
                : '';
            if(_showMobStatus && m.st) {   
                let order = ['freeze','stun','stone','sleep','paralyze','bind','blind','weaken','disease','vacuum','broken','slow','mrhalf','magicseal','fragile','shatter','armorbreak','confuse','panic','guardbreak','terror','doom','muddywater'];   
                _badgeTags = order.filter(k => m.st[k] > 0).map(k =>
                    `<span class="px-1 rounded bg-purple-900/70 text-purple-200 text-[10px]">${STATUS_NAME[k]}</span>`).join(' ');
            }
            
            if(_showMobStatus && m.weakExpose > 0) _badgeTags = (_badgeTags ? _badgeTags + ' ' : '') + `<span class="px-1 rounded bg-amber-900/70 text-amber-200 text-[10px] font-bold">\u5f31\u9ede${m.weakExpose}</span>`;
            
            if(_showMobStatus && m._grace) _badgeTags = `<span class="px-1 rounded bg-red-950/80 grace-badge text-[10px] font-bold">\u5e2d\u7433\u6069\u8cdc</span>` + (_badgeTags ? ' ' + _badgeTags : '');
            if(_showMobStatus && m._reflectWall && state.ticks <= m._reflectWall.until) { let _rwK = { melee: '\u8fd1\u8ddd\u96e2', ranged: '\u9060\u8ddd\u96e2', magic: '\u9b54\u6cd5' }[m._reflectWall.kind] || ''; _badgeTags = `<span class="px-1 rounded ${m._reflectWall.block ? 'bg-violet-950/80 text-violet-300' : 'bg-red-950/80 text-red-300'} text-[10px] font-bold">${m._reflectWall.block ? '\u514d\u75ab' : '\u53cd\u5c04'}${_rwK}</span>` + (_badgeTags ? ' ' + _badgeTags : ''); }   
            
            if(_showMobStatus && m.boss) _badgeTags = `<span class="px-1 rounded bg-amber-900/80 text-amber-200 text-[10px] font-bold border border-amber-500/60">\u982d\u76ee</span>` + (_badgeTags ? ' ' + _badgeTags : '');
            if(_showMobStatus && _rageNow) _badgeTags = `<span class="px-1 rounded text-[10px] font-bold border" style="color:#fecdd3;background:rgba(127,29,29,.88);border-color:#fb7185;text-shadow:0 0 5px #ef4444;">\u72c2\u66b4</span>` + (_badgeTags ? ' ' + _badgeTags : '');
            if(_eleBadge) _badgeTags = _badgeTags ? (_badgeTags + ' ' + _eleBadge) : _eleBadge;
            
            _badgeTags = _fitMobBadges(_badgeTags, _rowCls);
            let badges = `<div class="mob-badge-row">${_badgeTags}</div>`;
            
            let _statRow = !_showMobStatus ? '' : `${(m.bleeds && m.bleeds.length) ? `<span class="text-[11px] font-bold" style="display:inline-flex;align-items:center;line-height:1;" title="\u51fa\u8840\u5c64\u6578">\ud83e\ude78×${m.bleeds.length}</span>` : ''}${(m._burstPoison && m._burstPoison.left > 0) ? `<span class="text-[11px] font-bold" style="display:inline-flex;align-items:center;line-height:1;color:#a3e635;" title="\u731b\u7206\u5287\u6bd2\uff1a\u6bcf\u79d2100\u56fa\u5b9a\u50b7\u5bb3\uff085\u79d2\uff09">\ud83d\udca5\u6bd2</span>` : ''}${(m._bluntShow && state.ticks < m._bluntShow) ? `<span class="text-[11px] font-bold text-amber-300" style="display:inline-flex;align-items:center;line-height:1;" title="\u920d\u64ca\uff1a\u653b\u64ca\u5ef6\u9072\u4e2d">\ud83d\udd28\u920d</span>` : ''}${(m.hardSkin > 0) ? `<span class="text-[11px] font-bold text-stone-300" style="display:inline-flex;align-items:center;line-height:1;" title="\u786c\u76ae\u503c\uff1a\u984d\u5916\u7269\u7406\u6e1b\u50b7\uff08\u9b54\u6cd5\u4e0d\u6e1b\uff09\uff0c\u53ef\u7528\u920d\u5668/\u91cd\u64ca\u6d88\u78e8">\ud83d\udee1${m.hardSkin}</span>` : ''}`;

            let _hpBar = !_showMobHp ? '' : `<div class="mob-hp-bar flex justify-center mb-1" style="height:6px;"><div style="width:50px;height:5px;background:#475569;border-radius:3px;overflow:hidden;"><div style="height:100%;background:#ef4444;width:${Math.max(0, Math.min(100, Math.round((m.curHp / (m.hp || 1)) * 100)))}%;"></div></div></div>`;
            let _isBossUnit = BOSS_BIG_MAPS.includes(mapState.current) || m.boss;   
            let _scat = '';   
            let _yLift = (typeof MOB_YLIFT !== 'undefined' && MOB_YLIFT[m.n]) || 0;   
            if (!_isBossUnit && m._yScat == null) m._yScat = Math.floor(Math.random() * 40);   
            let _yTot = (_isBossUnit ? 0 : (m._yScat || 0)) + _yLift;
            if (_yTot) _scat = ` style="transform:translateY(-${_yTot}px);"`;
            
            let _sfCls = '';
            if (m.siegeEnemy && m.race === '\u5efa\u7bc9' && typeof SIEGE_BUILD_POS !== 'undefined' && SIEGE_BUILD_POS[m.n]) {
                let _bp = SIEGE_BUILD_POS[m.n];
                _scat = ` style="left:${_bp.left}%;top:${_bp.top}%;"`;   
                _sfCls = ' siege-fixed';
            } else if (m._pvpDuelFoe && typeof PVP_DUEL_FOE_POS !== 'undefined') {
                _scat = ` style="left:${PVP_DUEL_FOE_POS.left}%;top:${PVP_DUEL_FOE_POS.top}%;"`;   
                _sfCls = ' duel-fixed';
            }
            
            
            let _spriteShadow = !m._giranArt && MOB_ANIM_NAMES.has(m.n) && (typeof MOB_ANIM_SPRITE_SHADOW !== 'undefined') && MOB_ANIM_SPRITE_SHADOW.has(m.n);
            let _innerAnimCls = MOB_ANIM_NAMES.has(m.n) ? (' mob-anim' + ((MOB_ANIM_BAKED_SHADOW.has(m.n) || _spriteShadow) ? ' mob-anim-shadowed' : '')) : '';
            if (typeof MOB_SHADOW_TINT !== 'undefined' && MOB_SHADOW_TINT.has(m.n)) _innerAnimCls += ' mob-shadow-tint';   
            if (typeof MOB_ANIM_BIG !== 'undefined' && MOB_ANIM_BIG.has(m.n)) _innerAnimCls += ' mob-anim-big';   
            { let _ab = window.__afkArtBig && window.__afkArtBig.get && window.__afkArtBig.get(m.n); if (_ab) _innerAnimCls += ' ' + _ab; }   
            if (typeof MOB_ANIM_SMALL !== 'undefined' && MOB_ANIM_SMALL.has(m.n)) _innerAnimCls += ' mob-anim-small';   
            let _shadowLayer = _spriteShadow ? `<img class="mob-anim-shadow w-24 h-24 p-1 object-contain pointer-events-none" src="${mobShadowStillImg(m.n)}" alt="" aria-hidden="true" onload="this.style.display='';this.style.visibility=''" onerror="this.style.visibility='hidden'">` : '';
            
            let _weaponFx = !m._giranArt && MOB_ANIM_NAMES.has(m.n) && (typeof MOB_ANIM_WEAPON_FX !== 'undefined') && MOB_ANIM_WEAPON_FX.has(m.n);
            const weaponRoot='assets/anim/'+_animDir(m.n);
            const idleWeapon=prefix=>ANIM_MANIFEST[weaponRoot]?.[prefix]?`src="${weaponRoot}/${prefix}0.png"`:'style="visibility:hidden"';
            let _weaponLayer = _weaponFx ? `<img class="mob-anim-weapon w-24 h-24 p-1 object-contain pointer-events-none" ${idleWeapon('idle_w_')} alt="" aria-hidden="true" onload="this.style.display='';this.style.visibility=''" onerror="this.style.visibility='hidden'">` : '';
            
            let _weaponFx2 = !m._giranArt && MOB_ANIM_NAMES.has(m.n) && (typeof MOB_ANIM_WEAPON_FX2 !== 'undefined') && MOB_ANIM_WEAPON_FX2.has(m.n);
            let _weaponLayer2 = _weaponFx2 ? `<img class="mob-anim-weapon2 w-24 h-24 p-1 object-contain pointer-events-none" ${idleWeapon('idle_w2_')} alt="" aria-hidden="true" onload="this.style.display='';this.style.visibility=''" onerror="this.style.visibility='hidden'">` : '';
            let _npcClanCrown = '';
            if (m._npcClanLeader && m._npcClanConflict && m._npcClanHasCastle && !m._dead && m.curHp > 0) {
                let _crownAvatar = m._pvpAvatar === '\u516c\u4e3b' ? '\u516c\u4e3b' : '\u738b\u5b50';
                let _crownAnchor = _crownAvatar === '\u516c\u4e3b' ? [33, 82] : [58, 87];
                _npcClanCrown = `<img class="npc-clan-castle-crown" src="assets/ui/castle-crown.gif?v=v3.6.22" alt="" aria-hidden="true" draggable="false" style="left:${_crownAnchor[0]}px;bottom:${_crownAnchor[1]}px;">`;
            }
            let _npcClanNameTag = m._npcClanName
                ? `<span class="text-[10px] font-bold text-cyan-200 whitespace-nowrap">\uff3b${m._npcClanLeader ? '\u76df\u4e3b\u30fb' : ''}${m._npcClanName}\uff3d</span>`
                : '';
            _slotHtmls[_k] = `<div class="mob-target ${act}${_rageNow ? ' mob-raging' : ''}${_rowCls}${BOSS_BIG_MAPS.includes(mapState.current) ? ' boss-slot' : (m.boss ? ' boss-zoom' : '')}${_sfCls}" data-uid="${m.uid}"${_scat}>
                        <div class="flex flex-wrap justify-center items-center gap-1 text-sm mb-1 mob-name">
                            <span class="${getMobNameClass(m)}" title="${m.n}${m._npcClanName ? '\u30fb' + m._npcClanName : ''}"${(typeof pvpNameStyle === 'function') ? pvpNameStyle(m) : ''}>${m.n}</span>${_npcClanNameTag}
                        </div>
                        ${badges}
                        <div class="flex justify-center mb-1 mob-img-wrap">
                            <span class="mob-img-inner${_innerAnimCls}">${_shadowLayer}<img src="${_mi.src}" data-fb="${_mi.fb.concat(['assets/ui/missing-icon.png']).join('|')}" alt="${m.n}" onerror="_mobImgErr(this)" class="w-24 h-24 p-1 object-contain pointer-events-none${m._grace ? ' grace-glow' : ''}">${_weaponLayer}${_weaponLayer2}${_npcClanCrown}</span>
                        </div>
                        <div class="flex justify-center items-center gap-2 mb-1" style="height:16px;display:flex;align-items:center;justify-content:center;gap:8px;">${_statRow}</div>
                        ${_hpBar}
                     </div>`;
            if(worldCards){
                const html=_slotHtmls[_k],start=html.indexOf(badges),end=html.indexOf('<div class="flex justify-center items-center gap-2');
                worldCards[_k]={uid:String(m.uid),row:_rowCls.trim(),active:!!act,rage:_rageNow,badges:_badgeTags,stats:_statRow,
                    bar:_hpBar,percent:Math.max(0,Math.min(100,Math.round(100*m.curHp/(m.hp||1)))),
                    
                    shape:_sfCls+(m.boss?'B':'')+html.slice(html.indexOf(' data-uid='),start)+html.slice(start+badges.length,end)};
            }
        } else {
            
            
            _slotHtmls[_k] = `<div class="mob-target${_rowCls} !border-transparent !bg-transparent cursor-default pointer-events-none"></div>`;
        }
    }
    
    
    let _ml = document.getElementById('mob-list');
    if (_ml) {
        let _structKey = _order.join(',') + '|' + mapState.current + '|' + (BOSS_BIG_MAPS.includes(mapState.current) ? 'B' : '');
        let _c = _mobRenderCache;
        let _wrote = false;
        
        { let _hb = _back, _hs = _slotHtmls.some(h => h.indexOf(' boss-slot') >= 0); _ml.classList.toggle('afk-has-back', _hb); _ml.classList.toggle('afk-has-boss', _hs); let _bv = document.getElementById('battle-view'); if (_bv) _bv.classList.toggle('afk-has-boss', _hs); }
        if(worldCards && _c?.worldCards && _c.ml===_ml && _c.zone===mapState.current && _ml.children.length===_c.slots.length){
            
            
            let nodesByUid,previousByUid;
            const reordered=_c.worldCards.length!==worldCards.length||_c.worldCards.some((v,i)=>v?.uid!==worldCards[i]?.uid);
            if(reordered){
                const wanted=new Set(worldCards.filter(Boolean).map(v=>v.uid));
                nodesByUid=new Map();previousByUid=new Map(_c.worldCards.filter(Boolean).map(v=>[v.uid,v]));
                for(const card of Array.from(_ml.children)){
                    const uid=card.dataset.uid;
                    if(uid&&!wanted.has(uid)){card.remove();_wrote=true;}
                    else if(uid)nodesByUid.set(uid,card);
                }
            }
            for(let k=0;k<_slotHtmls.length;k++){
                const next=worldCards[k],prev=reordered?previousByUid.get(next?.uid):_c.worldCards[k];
                let card=_ml.children[k];
                if(reordered&&card?.dataset.uid!==next?.uid){
                    const retained=next&&nodesByUid.get(next.uid);
                    if(retained){_ml.insertBefore(retained,card||null);card=retained;}
                    else if(card?.dataset.uid){
                        card.insertAdjacentHTML('beforebegin',_slotHtmls[k]);_wrote=true;continue;
                    }
                }
                if(!card){_ml.insertAdjacentHTML('beforeend',_slotHtmls[k]);_wrote=true;continue;}
                if(!next&&!card.dataset.uid)continue;
                if(!reordered&&_slotHtmls[k]===_c.slots[k])continue;
                if(!next||!prev||prev.shape!==next.shape||card.dataset.uid!==next.uid){
                    card.outerHTML=_slotHtmls[k];_wrote=true;continue;
                }
                card.classList.toggle('active',next.active);card.classList.toggle('mob-raging',next.rage);
                if(prev.row!==next.row){
                    if(prev.row)card.classList.remove(prev.row);
                    if(next.row)card.classList.add(next.row);
                }
                if(prev.badges!==next.badges)card.querySelector('.mob-badge-row').innerHTML=next.badges;
                if(prev.stats!==next.stats)card.querySelector('.mob-img-wrap + div').innerHTML=next.stats;
                if(next.bar!==prev.bar){
                    const bar=card.querySelector('.mob-hp-bar');
                    if(bar&&next.bar)bar.firstElementChild.firstElementChild.style.width=next.percent+'%';
                    else if(bar)bar.remove();else card.insertAdjacentHTML('beforeend',next.bar);
                }
            }
            while(_ml.children.length>_slotHtmls.length){_ml.lastElementChild.remove();_wrote=true;}
            _c.structKey=_structKey;_c.slots=_slotHtmls;
        } else if (!_c || _c.ml !== _ml || _c.structKey !== _structKey || _c.slots.length !== _slotHtmls.length || _ml.children.length !== _slotHtmls.length) {
            _ml.innerHTML = _slotHtmls.join('');   
            _mobRenderCache = { ml: _ml, structKey: _structKey, slots: _slotHtmls };   
            _wrote = true;
        } else {
            let _changed = [];
            for (let k = 0; k < _slotHtmls.length; k++) if (_slotHtmls[k] !== _c.slots[k]) _changed.push(k);
            if (_changed.length) {
                if (_changed.length * 2 > _slotHtmls.length) {
                    _ml.innerHTML = _slotHtmls.join('');                              
                } else {
                    for (const k of _changed) _ml.children[k].outerHTML = _slotHtmls[k];   
                }
                _c.slots = _slotHtmls;
                _wrote = true;
            }
        }
        
        
        _mobRenderCache.worldCards=worldCards;_mobRenderCache.zone=mapState.current;
        if (_wrote) {window.GiranCombat?.field?.restoreCards();_applyHoverName();}
        if (_wrote) refreshBattleFrames(false);
        GiranBattleFx.observe(mapState.mobs,vfxBossEntrance);
    }
    
    for (let m of _rageTransitions) {
        try {
            let hitUp = Math.max(0, Math.round(((Number(m.rageHitMult) || 1) - 1) * 100));
            let dmgUp = Math.max(0, Math.round(((Number(m.rageDmgMult) || 1) - 1) * 100));
            if (typeof logCombat === 'function') logCombat(`<span class="font-bold" style="color:#fecdd3;text-shadow:0 0 7px #ef4444;">\u3010\u982d\u76ee\u72c2\u66b4\u3011</span><span class="${getMobColor(m.lv)}">${m.n}</span> \u7684\u529b\u91cf\u5931\u63a7\uff01\u547d\u4e2d\u63d0\u5347 ${hitUp}%\u3001\u50b7\u5bb3\u63d0\u5347 ${dmgUp}%\uff01`, 'enemy', 'enemy');
        } catch(e) {}
        try { vfxBossRage(m); } catch(e) {}
    }
    _vfxRequestFlush();
}














const MOB_ANIM_FPS = 8;            
const MOB_ANIM_MAX_FRAMES = 60;    

const MOB_YLIFT = { '\u6cd5\u5229\u6602': 30 };   







const PVP_DUEL_FOE_POS = { left: 58, top: 70 };
const SIEGE_BUILD_POS = {
    '\u80af\u7279\u57ce\u9580': { left: 40, top: 33 }, '\u98a8\u6728\u57ce\u9580': { left: 41, top: 23 }, '\u6d77\u97f3\u57ce\u9580': { left: 39, top: 23 },
    '\u80af\u7279\u5b88\u8b77\u5854': { left: 50, top: 48 }, '\u98a8\u6728\u5b88\u8b77\u5854': { left: 50, top: 48 }, '\u6d77\u97f3\u5b88\u8b77\u5854': { left: 50, top: 48 }
};
let _mobAnimCache = {};            
let _mobAnimTrimAt = 0;
function _trimMobAnimCaches(now) {
    if (now < _mobAnimTrimAt) return;
    _mobAnimTrimAt = now + 10000;
    let keep = new Set(((typeof mapState !== 'undefined' && mapState.mobs) || []).filter(Boolean).map(m => m.n));
    let trim = (cache, limit, nameOf) => {
        let keys = Object.keys(cache); if (keys.length <= limit) return;
        let remaining = keys.length;
        for (let key of keys) {
            if (remaining <= limit) break;
            if (cache[key] === 'probing' || keep.has(nameOf(key))) continue;
            delete cache[key]; remaining--;
        }
    };
    trim(_mobAnimCache, 48, k => k);
    if (typeof _mob8Cache !== 'undefined') trim(_mob8Cache, 96, k => k.slice(0, k.lastIndexOf('#')));
}


const MOB_ANIM_NAMES = new Set([  '\u63d0\u5361\u723e\u6770\u5f17\u96f7\u5eab(\u96c4)', '\u63d0\u5361\u723e\u6770\u5f17\u96f7\u5eab(\u96cc)', '\u63d0\u5361\u723e\u827e\u5eab\u5361\u4f0a\u62c9(\u85cd)', '\u63d0\u5361\u723e\u827e\u5eab\u5361\u4f0a\u62c9(\u9ec3)', '\u63d0\u5361\u723e\u827e\u5eab\u5c24\u5361(\u767d)', '\u63d0\u5361\u723e\u827e\u5eab\u5c24\u5361(\u85cd)', '\u63d0\u5361\u723e\u827e\u5eab\u5df4\u62c9', '\u63d0\u5361\u723e\u827e\u5eab\u5df4\u62c9(\u7d05)', '\u63d0\u5361\u723e\u827e\u5eab\u827e\u6258', '\u63d0\u5361\u723e\u827e\u5eab\u827e\u6258(\u67af\u7aed)', '\u63d0\u5361\u723e\u827e\u5eab\u963f\u8332\u7279', '\u63d0\u5361\u723e\u827e\u5eab\u963f\u8332\u7279(\u9ec3)', '\u63d0\u5361\u723e\u85a9\u5fb7\u53f8\u5361(\u7d05)', '\u63d0\u5361\u723e\u85a9\u5fb7\u53f8\u5361(\u7d2b)', '\u63d0\u5361\u723e\u85a9\u5fb7\u63d0\u6b50(\u85cd)', '\u63d0\u5361\u723e\u85a9\u5fb7\u63d0\u6b50(\u9ec3)', '\u63d0\u5361\u723e\u85a9\u5fb7\u6ce5\u5076', '\u63d0\u5361\u723e\u85a9\u5fb7\u6ce5\u5076(\u9ed1)', '\u6d77\u97f3\u5b88\u8b77\u5854','\u80af\u7279\u5b88\u8b77\u5854', '\u98a8\u6728\u5b88\u8b77\u5854', '\u9577\u8001\uff0e\u5df4\u5854\u65af', '\u9577\u8001\uff0e\u827e\u8fea\u723e', '\u9577\u8001\uff0e\u5b89\u8fea\u65af', '\u9577\u8001\uff0e\u62c9\u66fc\u65af', '\u9577\u8001\uff0e\u6cf0\u746a\u65af', '\u72c2\u66b4\u7684\u6b50\u59c6\u88dd\u7532\u5175', '\u91cd\u88dd\u6b50\u59c6\u6230\u58eb', '\u8840\u8272\u8853\u58eb', '\u9577\u8001\u96a8\u5f9e', '\u9b42\u9a0e\u58eb', '\u95c7\u9ed1\u541b\u738b', '\u5730\u7344\u675f\u7e1b\u72ac', '\u5730\u5143\u7d20\u5b88\u8b77\u8005', '\u706b\u5143\u7d20\u5b88\u8b77\u8005', '\u8840\u9a0e\u58eb', '\u62c9\u65af\u5854\u5df4\u5fb7\u8fd1\u885b\u968a\u968a\u9577', '\u6b50\u59c6\u6c11\u5175', '\u6df7\u6c8c', '\u6b7b\u4ea1', '\u6df7\u6c8c\u7684\u53f8\u796d(\u91ce\u7378)', '\u51a5\u6cd5\u8ecd\u738b\u6d77\u9732\u62dc', '\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b', '\u6df7\u6c8c\u7684\u53f8\u796d(\u98db\u7ffc)', '\u58b3\u5893\u5b88\u8b77\u8005\u6cd5\u5e2b', '\u6d77\u8cca\u9ab7\u9acf\u9996\u9818', '\u5fb7\u96f7\u514b', '\u5de8\u5927\u58b3\u5893\u5b88\u8b77\u8005', '\u6c34\u5143\u7d20\u5b88\u8b77\u8005', '\u98a8\u5143\u7d20\u5b88\u8b77\u8005', '\u72c2\u91ce\u6bd2\u7259', '\u72c2\u91ce\u4e4b\u6bd2', '\u72c2\u91ce\u4e4b\u9b54', '\u9ad8\u7b49\u8725\u8734\u4eba', '\u6d77\u8cca\u9ab7\u9acf\u58eb\u5175', '\u6d77\u8cca\u9ab7\u9acf\u5200\u624b', '\u6d77\u8cca\u9ab7\u9acf', '\u66fc\u6ce2\u5154', '\u91cd\u88dd\u8725\u8734\u4eba', '\u72c2\u66b4\u8725\u8734\u4eba', '\u5947\u7570\u9e1a\u9d61', '\u85cd\u5c3e\u8725\u8734', '\u58ae\u843d', '\u694a\u679c\u91cc\u6069', '\u8b8a\u7a2e\u694a\u679c\u91cc\u6069', '\u907a\u5fd8\u4e4b\u5cf6\u694a\u679c\u91cc\u6069', '\u58b3\u5893\u5b88\u8b77\u8005\u9a0e\u58eb', '\u6df1\u6df5\u4e4b\u4e3b', '\u706b\u7130\u4e4b\u9b54\u6cd5\u5e2b', '\u6c61\u67d3\u7684\u5730\u7cbe\u9748', '\u58ae\u843d\u7684\u53f8\u796d(\u4e09\u968e)', '\u58ae\u843d\u7684\u53f8\u796d(\u56db\u968e)', '\u58ae\u843d\u7684\u53f8\u796d(\u4e94\u968e)', '\u9b54\u65cf\u6697\u6bba\u5718', '\u9ed1\u6697\u68f2\u6797\u8005', '\u6cd5\u4ee4\u8ecd\u738b\u857e\u96c5', '\u9ed1\u6cd5\u5e2b', '\u559a\u7378\u5e2b', '\u9b54\u7378\u8ecd\u738b\u5df4\u862d\u5361', '\u9ed1\u6697\u5fa9\u4ec7\u8005', '\u91d1\u5c6c\u8708\u86a3', '\u72b0\u72f3', '\u6b50\u59c6', '\u6b50\u59c6\u88dd\u7532\u5175', '\u6df1\u6df5\u5f13\u7bad\u624b', '\u9ed1\u864e', '\u85cf\u5bf6\u7bb1', '\u53d7\u8a5b\u5492\u7684\u99b4\u7378\u5e2b', '\u62c9\u65af\u5854\u5df4\u5fb7\u99b4\u7378\u5e2b', '\u99b4\u7378\u5e2b', '\u8c61\u7259\u5854\u60e1\u9748', '\u907a\u5fd8\u4e4b\u5cf6\u591a\u7f85', '\u62c9\u65af\u5854\u5df4\u5fb7\u5b88\u9580\u4eba', '\u62c9\u65af\u5854\u5df4\u5fb7\u8fd1\u885b\u968a', '\u9ed1\u6697\u5996\u7cbe\u8b66\u885b(\u77db)', '\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u5341\u5b57\u5f13)', '\u9ed1\u6697\u5996\u7cbe\u76dc\u8cca', '\u9ed1\u6697\u5996\u7cbe\u8b66\u885b(\u5341\u5b57\u5f13)', '\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u96d9\u624b\u528d)', '\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u5f13)', '\u9ed1\u6697\u5996\u7cbe\u6cd5\u5e2b', '\u9ed1\u6697\u5996\u7cbe\u58eb\u5175', '\u6050\u6016\u7684\u5730\u7344\u72ac', '\u55ac', '\u95c7\u4e4b\u7cbe\u9748', '\u9ed1\u6697\u7cbe\u9748\u4f7f', '\u9b54\u718a', '\u51b7\u9177\u7684\u827e\u8389\u7d72', '\u827e\u8389\u7d72', '\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e', '\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b', '\u6728\u4e43\u4f0a\u738b', '\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7', '\u9a0e\u58eb\u8303\u5fb7', '\u9ed1\u6697\u5996\u7cbe\u5c07\u8ecd', '\u5730\u7344\u7684\u9ed1\u8c79', '\u9ed1\u6697\u5996\u7cbe\u5de1\u5b88', '\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u6cd5\u5e2b)', '\u9ed1\u6697\u5996\u7cbe\u9b54\u6cd5\u5b78\u5f92', '\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u528d)', '\u6b98\u66b4\u7684\u98df\u5c4d\u9b3c', '\u6df1\u6df5\u98df\u5c4d\u9b3c', '\u98df\u5c4d\u9b3c', '\u8c61\u7259\u5854\u5bc6\u5bc6', '\u90aa\u60e1\u5bc6\u5bc6', '\u50b2\u6162\u7684\u6f54\u5c3c\u65af\u5973\u738b', '\u626d\u66f2\u7684\u6f54\u5c3c\u65af\u5973\u738b', '\u5922\u5e7b\u4e4b\u5cf6\u6bba\u4eba\u8702', '\u95c7\u5f71\u683c\u7acb\u7279', '\u95c7\u7cbe\u9748\u738b', '\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54', '\u5c0f\u5e7b\u8c61\u773c\u9b54', '\u5922\u5e7b\u4e4b\u5cf6\u93a7\u7532\u5b88\u885b', '\u8c61\u7259\u5854\u708e\u9b54\u7684\u5974\u96b8', '\u5922\u5e7b\u4e4b\u5cf6\u8611\u83c7', '\u6050\u6016\u7684\u5438\u8840\u9b3c', '\u99ac\u6606\u65af\u5438\u8840\u9b3c', '\u7368\u89d2\u7378', '\u5922\u5e7b\u4e4b\u5cf6\u5927\u9b3c\u706b', '\u5730\u9748\u4e4b\u4e3b', '\u6df1\u6df5\u5730\u9748', '\u6df1\u6df5\u706b\u9748', '\u706b\u9748\u4e4b\u4e3b', '\u6df1\u6df5\u98a8\u9748', '\u98a8\u9748\u4e4b\u4e3b', '\u6c34\u9748\u4e4b\u4e3b', '\u6df1\u6df5\u6c34\u9748', '\u5922\u5e7b\u4e4b\u5cf6\u66b4\u8d70\u5154', '\u5922\u5e7b\u4e4b\u5cf6\u9b3c\u706b', '\u5922\u5e7b\u4e4b\u5cf6\u9583\u96fb\u7403', '\u8c61\u7259\u5854\u9583\u96fb\u7403', '\u8c61\u7259\u5854\u679c\u51cd\u602a', '\u708e\u9b54\u7684\u5206\u8eab', '\u8c61\u7259\u5854\u708e\u9b54\u4e4b\u5f71', '\u6885\u675c\u838e', '\u5c0f\u60e1\u9b54', '\u708e\u9b54\u7684\u5c0f\u60e1\u9b54', '\u8c61\u7259\u5854\u5c0f\u60e1\u9b54', '\u6b7b\u4ea1\u4e4b\u528d', '\u8c61\u7259\u5854\u6b7b\u4ea1\u4e4b\u528d', '\u4e0d\u6ec5\u7684\u5deb\u5996', '\u5f37\u76dc', '\u53e4\u4ee3\u5de8\u4eba', '\u5f37\u76dc\u982d\u76ee', '\u9aa8\u9f8d', '\u5947\u7f8e\u62c9', '\u8c61\u7259\u5854\u5947\u7f8e\u62c9', '\u907a\u5fd8\u4e4b\u5cf6\u5de8\u5927\u725b\u4eba', '\u6b98\u66b4\u7684\u53f2\u5df4\u6258', '\u8b8a\u5f62\u602a\u9996\u9818', '\u907a\u5fd8\u4e4b\u5cf6\u8b8a\u5f62\u602a', '\u9b54\u72fc', '\u5e7c\u9f8d', '\u5922\u9b58', '\u6050\u6016\u5922\u9b58', '\u8c61\u7259\u5854\u7ffc\u9b54', '\u706b\u7cbe\u9748\u738b', '\u6c34\u7cbe\u9748\u738b', '\u571f\u7cbe\u9748\u738b', '\u98a8\u7cbe\u9748\u738b', '\u5922\u5e7b\u4e4b\u5cf6\u706b\u7cbe\u9748\u738b', '\u5922\u5e7b\u4e4b\u5cf6\u6c34\u7cbe\u9748\u738b', '\u5922\u5e7b\u4e4b\u5cf6\u5730\u7cbe\u9748\u738b', '\u5922\u5e7b\u4e4b\u5cf6\u98a8\u7cbe\u9748\u738b', '\u706b\u4e4b\u7259', '\u98a8\u4e4b\u7259', '\u6c34\u4e4b\u7259', '\u5730\u4e4b\u7259', '\u51b0\u4eba', '\u5922\u5e7b\u4e4b\u5cf6\u51b0\u4eba', '\u827e\u723e\u6469\u58eb\u5175', '\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u58eb\u5175', '\u827e\u723e\u6469\u5c07\u8ecd', '\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u5c07\u8ecd', '\u92fc\u9435\u9ad8\u5d19', '\u6050\u6016\u7684\u92fc\u9435\u9ad8\u5d19', '\u8c61\u7259\u5854\u92fc\u9435\u9ad8\u5d19', '\u96ea\u602a', '\u51b0\u4e4b\u5973\u738b', '\u51b0\u4e4b\u5973\u738b\u4f8d\u5973', '\u51b0\u539f\u8001\u864e', '\u51b7\u9177\u51b0\u539f\u8001\u864e', '\u5922\u5e7b\u4e4b\u5cf6\u706b\u708e\u86cb', '\u6050\u6016\u7684\u706b\u708e\u86cb', '\u6697\u9ed1\u706b\u7130\u5f13\u7bad\u624b', '\u706b\u708e\u86cb', '\u706b\u7130\u5f13\u7bad\u624b', '\u706b\u7130\u963f\u897f\u5854\u57fa\u5967', '\u7206\u5f48\u82b1', '\u963f\u897f\u5854\u57fa\u5967', '\u96ea\u4eba', '\u9f8d\u8805', '\u4e0d\u6b7b\u9ce5', '\u4f0a\u5f17\u5229\u7279', '\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279', '\u706b\u7130\u70c8\u708e\u7378', '\u70c8\u708e\u7378', '\u6697\u9ed1\u706b\u7130\u6230\u58eb', '\u706b\u7130\u6230\u58eb', '\u5922\u5e7b\u4e4b\u5cf6\u706b\u8725\u8734', '\u6d77\u661f', '\u706b\u8725\u8734', '\u7194\u5ca9\u9ad8\u5d19', '\u9bca\u9b5a', '\u9f8d\u9f9c', '\u4eba\u9b5a', '\u4f0a\u840a\u514b\u9813', '\u594e\u65af\u5766\u4fee', '\u5e0c\u723e\u9edb\u65af', '\u6d3b\u93a7\u7532', '\u7a74\u5c45\u4eba', '\u86c7\u5973', '\u87f9\u4eba', '\u8b8a\u7a2e\u86c7\u5973', '\u8c61\u7259\u5854\u6d3b\u93a7\u7532', '\u8c61\u7259\u5854\u86c7\u5973', '\u907a\u5fd8\u4e4b\u5cf6\u86c7\u5973', '\u9f20\u4eba', '\u4e9e\u529b\u5b89', '\u4eba\u5f62\u6bad\u5c4d', '\u4f8f\u5112', '\u4f8f\u5112\u6230\u58eb', '\u4f9d\u8a69\u8482', '\u4f9d\u8a69\u8482\u516c\u4e3b', '\u514b\u7279', '\u51b0\u539f\u72fc\u4eba', '\u51b0\u77f3\u9ad8\u5d19', '\u5361\u53f8\u7279', '\u5361\u53f8\u7279\u738b', '\u5361\u58eb\u67cf', '\u5361\u745e', '\u53d7\u8a5b\u5492\u7684\u5996\u9b54\u6bad\u5c4d', '\u53f2\u5df4\u6258', '\u54c8\u58eb\u5947', '\u54c8\u67cf\u54e5\u5e03\u6797', '\u54c8\u7dad', '\u54e5\u5e03\u6797', '\u5730\u7344\u72ac', '\u5730\u9748', '\u590f\u6d1b\u4f2f', '\u591a\u773c\u602a', '\u591a\u7f85', '\u5922\u5e7b\u4e4b\u5cf6\u51b0\u77f3\u9ad8\u5d19', '\u5996\u9b54', '\u5996\u9b54\u5de1\u5b88', '\u5996\u9b54\u5f13\u7bad\u624b', '\u5996\u9b54\u6bad\u5c4d', '\u5996\u9b54\u6cd5\u5e2b', '\u5996\u9b54\u9b25\u58eb', '\u5b89\u5854\u745e\u65af', '\u5b89\u666e\u9577\u8001', '\u5bc6\u5bc6', '\u5de8\u4eba', '\u5de8\u4eba\u6230\u58eb', '\u5de8\u4eba\u9577\u8001', '\u5de8\u5927\u5175\u87fb', '\u5de8\u5927\u7a81\u64ca\u879e\u87fb', '\u5de8\u5927\u9c77\u9b5a', '\u5de8\u87fb', '\u5de8\u87fb\u5973\u7687', '\u5deb\u5e2b', '\u5df4\u5217\u65af', '\u5df4\u571f\u745f', '\u5df4\u62c9\u5361\u65af', '\u5df4\u98a8\u7279', '\u5f37\u5316\u5de8\u87fb', '\u601d\u514b\u5df4', '\u601d\u514b\u5df4\u5973\u7687', '\u602a\u624b', '\u6050\u6016\u7684\u6bad\u5c4d\u738b', '\u60e1\u9b54', '\u6697\u9ed1\u601d\u514b\u5df4\u5973\u7687', '\u6697\u9ed1\u840a\u80af', '\u6697\u9ed1\u9ed1\u9a0e\u58eb', '\u6708\u4e4b\u7cbe\u9748\u6b50\u8587', '\u6708\u5149\u6731\u5229\u5b89', '\u6731\u5229\u5b89', '\u675c\u8cd3\u72d7', '\u6797\u5fb7\u62dc\u723e', '\u683c\u5229\u82ac', '\u6b50\u5409', '\u6b50\u718a', '\u6b50\u8587', '\u6b7b\u4ea1\u7684\u53f8\u796d(\u5df4\u98a8\u7279)', '\u6b7b\u4ea1\u7684\u53f8\u796d(\u601d\u514b\u5df4)', '\u6b7b\u4ea1\u7684\u6bad\u5c4d\u738b', '\u6b7b\u4ea1\u9a0e\u58eb', '\u6b7b\u795e', '\u6b98\u66b4\u7684\u9ab7\u9acf\u65a7\u5175', '\u6b98\u66b4\u7684\u9ab7\u9acf\u69cd\u5175', '\u6b98\u66b4\u7684\u9ab7\u9acf\u795e\u5c04\u624b', '\u6b98\u66b4\u7684\u9ab7\u9acf\u9b25\u58eb', '\u6bd2\u880d', '\u6c61\u67d3\u7684\u5b89\u7279', '\u6c61\u67d3\u7684\u6f58', '\u6cd5\u5229\u6602', '\u6f02\u6d6e\u4e4b\u773c', '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)', '\u706b\u7130\u4e4b\u9748\u9b42(\u7d05)', '\u706b\u7130\u4e4b\u9748\u9b42(\u85cd)', '\u708e\u9b54\u7684\u5df4\u5217\u65af', '\u708e\u9b54\u7684\u5df4\u98a8\u7279', '\u708e\u9b54\u7684\u601d\u514b\u5df4', '\u708e\u9b54\u7684\u601d\u514b\u5df4\u5973\u7687', '\u708e\u9b54\u7684\u60e1\u9b54', '\u718a', '\u7267\u7f8a\u72ac', '\u7279\u7f85\u65af\u738b\u5b50', '\u72fc', '\u72fc\u4eba', '\u7368\u773c\u5de8\u4eba', '\u7518\u5730\u5996\u9b54', '\u77f3\u982d\u9ad8\u5d19', '\u7d05\u9b3c\u9b42', '\u7d19\u4eba', '\u7f85\u5b5a\u5996\u9b54', '\u83ab\u59ae\u4e9e', '\u840a\u80af', '\u8611\u83c7', '\u8725\u8734\u4eba', '\u87d1\u8782\u4eba', '\u897f\u65af', '\u897f\u746a', '\u8b8a\u5f62\u602a', '\u8c61\u7259\u5854\u5df4\u5217\u65af\u4e4b\u5f71', '\u8c61\u7259\u5854\u5df4\u98a8\u7279\u4e4b\u5f71', '\u8c61\u7259\u5854\u60e1\u9b54\u4e4b\u5f71', '\u8c61\u7259\u5854\u6b7b\u795e', '\u8c61\u7259\u5854\u77f3\u982d\u9ad8\u5d19', '\u8c61\u7259\u5854\u7d19\u4eba', '\u8c61\u7259\u5854\u9577\u8005', '\u8c61\u7259\u5854\u9ed1\u9577\u8005', '\u8c61\u7259\u5854\u9ed1\u9b54\u6cd5\u5e2b', '\u5361\u9b6f\u5854', '\u5730\u7344\u5974\u96b8', '\u5de8\u5927\u5b88\u8b77\u879e\u87fb', '\u767d\u879e\u87fb\u7fa4', '\u5f37\u5316\u767d\u879e\u87fb\u7fa4', '\u5de8\u5927\u767d\u879e\u87fb', '\u5de8\u5927\u5f37\u5316\u767d\u879e\u87fb', '\u51b0\u9b54', '\u5e95\u6bd4\u65af \u5c16\u7891\u77f3\u5974', '\u5e95\u6bd4\u65af \u5c16\u7891\u77f3\u5974(\u9ed1)', '\u5e95\u6bd4\u65af \u8cc0\u6d1b\u65af', '\u5e95\u6bd4\u65af \u51f1\u6bd4\u65af(\u7d05)', '\u5e95\u6bd4\u65af \u51f1\u6bd4\u65af(\u9ed1)', '\u5e95\u6bd4\u65af \u8056\u7532\u87f2', '\u5e95\u6bd4\u65af \u8056\u7532\u87f2(\u85cd)', '\u5e95\u6bd4\u65af \u5df4\u65af', '\u5e95\u6bd4\u65af \u5df4\u65af(\u7d05)', '\u5e95\u6bd4\u65af \u66fc\u9640\u7f85\u8349', '\u5e95\u6bd4\u65af \u66fc\u9640\u7f85\u8349(\u767d)', '\u5e95\u6bd4\u65af \u963f\u52aa\u6bd4\u65af', '\u5e95\u6bd4\u65af \u65af\u82ac\u514b\u65af', '\u5e95\u6bd4\u65af \u65af\u82ac\u514b\u65af(\u9ed1)', '\u5e95\u6bd4\u65af \u963f\u52aa\u65af', '\u5e95\u6bd4\u65af \u963f\u52aa\u65af(\u9ed1)', '\u5e95\u6bd4\u65af \u5c3c\u8377\u65af', '\u5e95\u6bd4\u65af \u5c3c\u8377\u65af(\u85cd)', '\u5f71\u9b54', '\u8c61\u7259\u5854\u5f71\u9b54', '\u58ae\u843d\u7684\u53f8\u796d(\u4e00\u968e)', '\u58ae\u843d\u7684\u53f8\u796d(\u4e8c\u968e)', '\u827e\u723e\u6469\u6cd5\u5e2b', '\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u6cd5\u5e2b', '\u72c2\u66b4\u7684\u6b50\u59c6', '\u6b50\u59c6\u6230\u58eb', '\u9b54\u8759\u8760', '\u58b3\u5893\u5b88\u8b77\u8005', '\u54c8\u6c40\u4e4b\u5f71', '\u9577\u8001\uff0e\u742a\u5a1c', '\u9577\u8001\uff0e\u5df4\u6d1b\u65af', '\u9577\u8001\uff0e\u5df4\u9678\u5fb7', '\u8cfd\u5c3c\u65af', '\u907a\u5fd8\u4e4b\u5cf6\u4e9e\u529b\u5b89', '\u907a\u5fd8\u4e4b\u5cf6\u5361\u53f8\u7279', '\u907a\u5fd8\u4e4b\u5cf6\u5361\u53f8\u7279\u738b', '\u907a\u5fd8\u4e4b\u5cf6\u54c8\u7dad', '\u907a\u5fd8\u4e4b\u5cf6\u590f\u6d1b\u4f2f', '\u907a\u5fd8\u4e4b\u5cf6\u5de8\u5927\u9c77\u9b5a', '\u907a\u5fd8\u4e4b\u5cf6\u5de8\u65a7\u725b\u4eba', '\u907a\u5fd8\u4e4b\u5cf6\u683c\u5229\u82ac', '\u907a\u5fd8\u4e4b\u5cf6\u6b50\u718a', '\u907a\u5fd8\u4e4b\u5cf6\u72fc\u4eba', '\u907a\u5fd8\u4e4b\u5cf6\u7368\u773c\u5de8\u4eba', '\u907a\u5fd8\u4e4b\u5cf6\u840a\u80af', '\u907a\u5fd8\u4e4b\u5cf6\u8725\u8734\u4eba', '\u907a\u5fd8\u4e4b\u5cf6\u90aa\u60e1\u8725\u8734', '\u907a\u5fd8\u4e4b\u5cf6\u93c8\u939a\u725b\u4eba', '\u907a\u5fd8\u4e4b\u5cf6\u963f\u9b6f\u5df4', '\u907a\u5fd8\u4e4b\u5cf6\u98db\u9f8d', '\u907a\u5fd8\u4e4b\u5cf6\u98df\u4eba\u5996\u7cbe', '\u907a\u5fd8\u4e4b\u5cf6\u98df\u4eba\u5996\u7cbe\u738b', '\u907a\u5fd8\u4e4b\u5cf6\u9c77\u9b5a', '\u907a\u5fd8\u4e4b\u5cf6\u9ed1\u6697\u7cbe\u9748', '\u90a3\u9b6f\u52a0\u5996\u9b54', '\u90aa\u60e1\u591a\u773c\u602a', '\u90aa\u60e1\u8725\u8734', '\u90fd\u9054\u746a\u62c9\u5996\u9b54', '\u92fc\u9435\u963f\u9813', '\u9577\u8001', '\u963f\u5410\u5df4\u5996\u9b54', '\u963f\u9813', '\u963f\u9b6f\u5df4', '\u98db\u9f8d', '\u98df\u4eba\u5996\u7cbe', '\u98df\u4eba\u5996\u7cbe\u738b', '\u99ac\u5eab\u723e', '\u9ab7\u9acf', '\u9ab7\u9acf\u5f13\u7bad\u624b', '\u9ab7\u9acf\u65a7\u624b', '\u9ab7\u9acf\u69cd\u5175', '\u9ab7\u9acf\u795e\u5c04\u624b', '\u9ab7\u9acf\u8b66\u885b', '\u9ab7\u9acf\u9b25\u58eb', '\u9b3c\u9b42', '\u9b54\u5973\u8cfd\u5c3c\u65af', '\u9b54\u6cd5\u5e2b\u55ac', '\u9c77\u9b5a', '\u9ed1\u6697\u7cbe\u9748', '\u9ed1\u9577\u8005', '\u9ed1\u9a0e\u58eb', '\u9ed1\u9a0e\u58eb\u641c\u7d22\u968a',   '\u8001\u864e', '\u8c93', '\u718a\u8c93', '\u9ad8\u9e97\u5e7c\u72ac', '\u6d63\u718a', '\u8056\u4f2f\u7d0d\u72ac', '\u72d0\u72f8', '\u66b4\u8d70\u5154', '\u5c0f\u7375\u72ac', '\u67ef\u5229', '\u888b\u9f20', '\u7334\u5b50',   '\u80af\u7279\u57ce\u9580', '\u98a8\u6728\u57ce\u9580', '\u6d77\u97f3\u57ce\u9580',   '\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u9b25\u58eb', '\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u6cd5\u5e2b', '\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u9a0e\u58eb', '\u98df\u8150\u7378', '\u7279\u63d0\u65af', '\u7ffc\u9f8d', '\u5409\u723e\u5854\u65af', '\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af',   '\u55da\u91dc', '\u61a4\u6012\u7684\u55da\u91dc', '\u938c\u9f2c', '\u938c\u9f2c\u9577\u5144', '\u8f46\u8f64\u9996', '\u5510\u5098\u5c0f\u50e7', '\u725b\u9b3c\u4e4b\u5b50', '\u6cb3\u7ae5', '\u8d64\u9b3c', '\u9752\u9b3c', '\u9d7a', '\u5929\u72d7', '\u963f\u4fee\u7f85\u50cf', '\u725b\u9b3c', '\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u7389\u85fb', '\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u4e5d\u5c3e', '\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u6bba\u751f\u77f3', '\u5de8\u5927\u9ab7\u9acf',   '\u5580\u746a\u5357', '\u5580\u746a\u7130', '\u5580\u746a\u5357\u738b', '\u5580\u746a\u7130\u738b', '\u5580\u746a\u738b', '\u5927\u5730\u8352\u9f8d', '\u88ab\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af', '\u88ab\u4fb5\u8755\u7684\u72c2\u6012\u5b89\u5854\u745e\u65af', '\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af']);   




const MOB_ANIM_BAKED_SHADOW = new Set(['\u98df\u5c4d\u9b3c', '\u6b98\u66b4\u7684\u98df\u5c4d\u9b3c', '\u6df1\u6df5\u98df\u5c4d\u9b3c', '\u5996\u9b54', '\u5996\u9b54\u5f13\u7bad\u624b', '\u6f02\u6d6e\u4e4b\u773c', '\u4eba\u5f62\u6bad\u5c4d', '\u9577\u8001', '\u8c61\u7259\u5854\u9577\u8005', '\u5361\u9b6f\u5854',   '\u80af\u7279\u57ce\u9580', '\u98a8\u6728\u57ce\u9580', '\u6d77\u97f3\u57ce\u9580']);   

const MOB_SHADOW_TINT = new Set(['\u5f71\u9b54', '\u8c61\u7259\u5854\u5f71\u9b54']);

const MOB_ANIM_BIG = new Set(['\u907a\u5fd8\u4e4b\u5cf6\u98db\u9f8d', '\u54c8\u7dad', '\u907a\u5fd8\u4e4b\u5cf6\u54c8\u7dad', '\u5e0c\u723e\u9edb\u65af']);   


const MOB_ANIM_SMALL = new Set([]);



const MOB_ANIM_SPRITE_SHADOW = new Set([  '\u8001\u864e', '\u8c93', '\u718a\u8c93', '\u9ad8\u9e97\u5e7c\u72ac', '\u6d63\u718a', '\u8056\u4f2f\u7d0d\u72ac', '\u72d0\u72f8', '\u66b4\u8d70\u5154', '\u5c0f\u7375\u72ac', '\u67ef\u5229', '\u888b\u9f20', '\u7334\u5b50',   '\u63d0\u5361\u723e\u6770\u5f17\u96f7\u5eab(\u96c4)', '\u63d0\u5361\u723e\u6770\u5f17\u96f7\u5eab(\u96cc)', '\u63d0\u5361\u723e\u827e\u5eab\u5361\u4f0a\u62c9(\u85cd)', '\u63d0\u5361\u723e\u827e\u5eab\u5361\u4f0a\u62c9(\u9ec3)', '\u63d0\u5361\u723e\u827e\u5eab\u5c24\u5361(\u767d)', '\u63d0\u5361\u723e\u827e\u5eab\u5c24\u5361(\u85cd)', '\u63d0\u5361\u723e\u827e\u5eab\u5df4\u62c9', '\u63d0\u5361\u723e\u827e\u5eab\u5df4\u62c9(\u7d05)', '\u63d0\u5361\u723e\u827e\u5eab\u827e\u6258', '\u63d0\u5361\u723e\u827e\u5eab\u827e\u6258(\u67af\u7aed)', '\u63d0\u5361\u723e\u827e\u5eab\u963f\u8332\u7279', '\u63d0\u5361\u723e\u827e\u5eab\u963f\u8332\u7279(\u9ec3)', '\u63d0\u5361\u723e\u85a9\u5fb7\u53f8\u5361(\u7d05)', '\u63d0\u5361\u723e\u85a9\u5fb7\u53f8\u5361(\u7d2b)', '\u63d0\u5361\u723e\u85a9\u5fb7\u63d0\u6b50(\u85cd)', '\u63d0\u5361\u723e\u85a9\u5fb7\u63d0\u6b50(\u9ec3)', '\u63d0\u5361\u723e\u85a9\u5fb7\u6ce5\u5076', '\u63d0\u5361\u723e\u85a9\u5fb7\u6ce5\u5076(\u9ed1)', '\u9577\u8001\uff0e\u5df4\u5854\u65af','\u9577\u8001\uff0e\u827e\u8fea\u723e', '\u9577\u8001\uff0e\u5b89\u8fea\u65af', '\u9577\u8001\uff0e\u62c9\u66fc\u65af', '\u9577\u8001\uff0e\u6cf0\u746a\u65af', '\u72c2\u66b4\u7684\u6b50\u59c6\u88dd\u7532\u5175', '\u91cd\u88dd\u6b50\u59c6\u6230\u58eb', '\u8840\u8272\u8853\u58eb', '\u9577\u8001\u96a8\u5f9e', '\u9b42\u9a0e\u58eb', '\u95c7\u9ed1\u541b\u738b', '\u5730\u7344\u675f\u7e1b\u72ac', '\u5730\u5143\u7d20\u5b88\u8b77\u8005', '\u706b\u5143\u7d20\u5b88\u8b77\u8005', '\u8840\u9a0e\u58eb', '\u62c9\u65af\u5854\u5df4\u5fb7\u8fd1\u885b\u968a\u968a\u9577', '\u6b50\u59c6\u6c11\u5175', '\u6df7\u6c8c', '\u6b7b\u4ea1', '\u6df7\u6c8c\u7684\u53f8\u796d(\u91ce\u7378)', '\u51a5\u6cd5\u8ecd\u738b\u6d77\u9732\u62dc', '\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b', '\u6df7\u6c8c\u7684\u53f8\u796d(\u98db\u7ffc)', '\u58b3\u5893\u5b88\u8b77\u8005\u6cd5\u5e2b', '\u6d77\u8cca\u9ab7\u9acf\u9996\u9818', '\u5fb7\u96f7\u514b', '\u5de8\u5927\u58b3\u5893\u5b88\u8b77\u8005', '\u6c34\u5143\u7d20\u5b88\u8b77\u8005', '\u98a8\u5143\u7d20\u5b88\u8b77\u8005', '\u72c2\u91ce\u6bd2\u7259', '\u72c2\u91ce\u4e4b\u6bd2', '\u72c2\u91ce\u4e4b\u9b54', '\u9ad8\u7b49\u8725\u8734\u4eba', '\u6d77\u8cca\u9ab7\u9acf\u58eb\u5175', '\u6d77\u8cca\u9ab7\u9acf\u5200\u624b', '\u6d77\u8cca\u9ab7\u9acf', '\u66fc\u6ce2\u5154', '\u91cd\u88dd\u8725\u8734\u4eba', '\u72c2\u66b4\u8725\u8734\u4eba', '\u5947\u7570\u9e1a\u9d61', '\u85cd\u5c3e\u8725\u8734', '\u58ae\u843d', '\u58b3\u5893\u5b88\u8b77\u8005\u9a0e\u58eb', '\u706b\u7130\u4e4b\u9b54\u6cd5\u5e2b', '\u58ae\u843d\u7684\u53f8\u796d(\u4e09\u968e)', '\u58ae\u843d\u7684\u53f8\u796d(\u56db\u968e)', '\u58ae\u843d\u7684\u53f8\u796d(\u4e94\u968e)', '\u9b54\u65cf\u6697\u6bba\u5718', '\u9ed1\u6697\u68f2\u6797\u8005', '\u6cd5\u4ee4\u8ecd\u738b\u857e\u96c5', '\u9ed1\u6cd5\u5e2b', '\u559a\u7378\u5e2b', '\u9b54\u7378\u8ecd\u738b\u5df4\u862d\u5361', '\u9ed1\u6697\u5fa9\u4ec7\u8005', '\u91d1\u5c6c\u8708\u86a3', '\u72b0\u72f3', '\u6b50\u59c6', '\u6b50\u59c6\u88dd\u7532\u5175', '\u6df1\u6df5\u5f13\u7bad\u624b', '\u77f3\u982d\u9ad8\u5d19', '\u8c61\u7259\u5854\u77f3\u982d\u9ad8\u5d19', '\u9ed1\u864e', '\u85cf\u5bf6\u7bb1', '\u53d7\u8a5b\u5492\u7684\u99b4\u7378\u5e2b', '\u62c9\u65af\u5854\u5df4\u5fb7\u99b4\u7378\u5e2b', '\u99b4\u7378\u5e2b', '\u907a\u5fd8\u4e4b\u5cf6\u591a\u7f85', '\u6708\u4e4b\u7cbe\u9748\u6b50\u8587', '\u6b50\u8587', '\u62c9\u65af\u5854\u5df4\u5fb7\u5b88\u9580\u4eba', '\u62c9\u65af\u5854\u5df4\u5fb7\u8fd1\u885b\u968a', '\u9ed1\u6697\u5996\u7cbe\u8b66\u885b(\u77db)', '\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u5341\u5b57\u5f13)', '\u9ed1\u6697\u5996\u7cbe\u76dc\u8cca', '\u9ed1\u6697\u5996\u7cbe\u8b66\u885b(\u5341\u5b57\u5f13)', '\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u96d9\u624b\u528d)', '\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u5f13)', '\u9ed1\u6697\u5996\u7cbe\u6cd5\u5e2b', '\u9ed1\u6697\u5996\u7cbe\u58eb\u5175', '\u6050\u6016\u7684\u5730\u7344\u72ac', '\u55ac', '\u9ed1\u6697\u7cbe\u9748\u4f7f', '\u9b54\u718a', '\u7279\u7f85\u65af\u738b\u5b50', '\u4f9d\u8a69\u8482\u516c\u4e3b', '\u4f9d\u8a69\u8482', '\u51b7\u9177\u7684\u827e\u8389\u7d72', '\u827e\u8389\u7d72', '\u963f\u9813', '\u92fc\u9435\u963f\u9813', '\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e', '\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b', '\u6728\u4e43\u4f0a\u738b', '\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7', '\u9a0e\u58eb\u8303\u5fb7', '\u9ed1\u6697\u5996\u7cbe\u5c07\u8ecd', '\u5730\u7344\u7684\u9ed1\u8c79', '\u9ed1\u6697\u5996\u7cbe\u5de1\u5b88', '\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u6cd5\u5e2b)', '\u9ed1\u6697\u5996\u7cbe\u9b54\u6cd5\u5b78\u5f92', '\u9ed1\u6697\u5996\u7cbe\u6b98\u5175(\u528d)', '\u8c61\u7259\u5854\u5bc6\u5bc6', '\u90aa\u60e1\u5bc6\u5bc6', '\u50b2\u6162\u7684\u6f54\u5c3c\u65af\u5973\u738b', '\u626d\u66f2\u7684\u6f54\u5c3c\u65af\u5973\u738b', '\u5922\u5e7b\u4e4b\u5cf6\u6bba\u4eba\u8702', '\u95c7\u5f71\u683c\u7acb\u7279', '\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54', '\u5c0f\u5e7b\u8c61\u773c\u9b54', '\u5922\u5e7b\u4e4b\u5cf6\u93a7\u7532\u5b88\u885b', '\u8c61\u7259\u5854\u708e\u9b54\u7684\u5974\u96b8', '\u5922\u5e7b\u4e4b\u5cf6\u8611\u83c7', '\u6050\u6016\u7684\u6bad\u5c4d\u738b', '\u6b7b\u4ea1\u7684\u6bad\u5c4d\u738b', '\u6050\u6016\u7684\u5438\u8840\u9b3c', '\u99ac\u6606\u65af\u5438\u8840\u9b3c', '\u7368\u89d2\u7378', '\u5922\u5e7b\u4e4b\u5cf6\u66b4\u8d70\u5154', '\u8c61\u7259\u5854\u679c\u51cd\u602a', '\u6797\u5fb7\u62dc\u723e', '\u708e\u9b54\u7684\u5206\u8eab', '\u8c61\u7259\u5854\u708e\u9b54\u4e4b\u5f71', '\u6885\u675c\u838e', '\u5c0f\u60e1\u9b54', '\u708e\u9b54\u7684\u5c0f\u60e1\u9b54', '\u8c61\u7259\u5854\u5c0f\u60e1\u9b54', '\u6b7b\u4ea1\u4e4b\u528d', '\u8c61\u7259\u5854\u6b7b\u4ea1\u4e4b\u528d', '\u4e0d\u6ec5\u7684\u5deb\u5996', '\u5f37\u76dc', '\u53e4\u4ee3\u5de8\u4eba', '\u5f37\u76dc\u982d\u76ee', '\u9aa8\u9f8d', '\u5947\u7f8e\u62c9', '\u8c61\u7259\u5854\u5947\u7f8e\u62c9', '\u907a\u5fd8\u4e4b\u5cf6\u5de8\u5927\u725b\u4eba', '\u8b8a\u5f62\u602a', '\u54c8\u58eb\u5947', '\u8b8a\u5f62\u602a\u9996\u9818', '\u907a\u5fd8\u4e4b\u5cf6\u8b8a\u5f62\u602a', '\u9b54\u72fc', '\u5e7c\u9f8d', '\u5922\u9b58', '\u6050\u6016\u5922\u9b58', '\u8c61\u7259\u5854\u7ffc\u9b54', '\u51b0\u4eba', '\u5922\u5e7b\u4e4b\u5cf6\u51b0\u4eba', '\u827e\u723e\u6469\u58eb\u5175', '\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u58eb\u5175', '\u827e\u723e\u6469\u5c07\u8ecd', '\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u5c07\u8ecd', '\u92fc\u9435\u9ad8\u5d19', '\u6050\u6016\u7684\u92fc\u9435\u9ad8\u5d19', '\u8c61\u7259\u5854\u92fc\u9435\u9ad8\u5d19', '\u96ea\u602a', '\u51b0\u4e4b\u5973\u738b', '\u51b0\u4e4b\u5973\u738b\u4f8d\u5973', '\u51b0\u539f\u8001\u864e', '\u51b7\u9177\u51b0\u539f\u8001\u864e', '\u5922\u5e7b\u4e4b\u5cf6\u706b\u708e\u86cb', '\u6050\u6016\u7684\u706b\u708e\u86cb', '\u6697\u9ed1\u706b\u7130\u5f13\u7bad\u624b', '\u706b\u708e\u86cb', '\u706b\u7130\u5f13\u7bad\u624b', '\u706b\u7130\u963f\u897f\u5854\u57fa\u5967', '\u7206\u5f48\u82b1', '\u963f\u897f\u5854\u57fa\u5967', '\u96ea\u4eba', '\u9f8d\u8805', '\u5df4\u62c9\u5361\u65af', '\u4e0d\u6b7b\u9ce5', '\u4f0a\u5f17\u5229\u7279', '\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279', '\u706b\u7130\u70c8\u708e\u7378', '\u70c8\u708e\u7378', '\u6697\u9ed1\u706b\u7130\u6230\u58eb', '\u706b\u7130\u6230\u58eb', '\u5922\u5e7b\u4e4b\u5cf6\u706b\u8725\u8734', '\u6d77\u661f', '\u706b\u8725\u8734', '\u7194\u5ca9\u9ad8\u5d19', '\u9bca\u9b5a', '\u9f8d\u9f9c', '\u718a', '\u4eba\u9b5a', '\u4f0a\u840a\u514b\u9813', '\u594e\u65af\u5766\u4fee', '\u5e0c\u723e\u9edb\u65af', '\u6d3b\u93a7\u7532', '\u7a74\u5c45\u4eba', '\u86c7\u5973', '\u87f9\u4eba', '\u8b8a\u7a2e\u86c7\u5973', '\u8c61\u7259\u5854\u6d3b\u93a7\u7532', '\u8c61\u7259\u5854\u86c7\u5973', '\u907a\u5fd8\u4e4b\u5cf6\u86c7\u5973', '\u9f20\u4eba', '\u6cd5\u5229\u6602', '\u87d1\u8782\u4eba', '\u4e9e\u529b\u5b89', '\u4f8f\u5112\u6230\u58eb', '\u514b\u7279', '\u51b0\u539f\u72fc\u4eba', '\u51b0\u77f3\u9ad8\u5d19', '\u5361\u53f8\u7279', '\u5361\u53f8\u7279\u738b', '\u5361\u58eb\u67cf', '\u5361\u745e', '\u53d7\u8a5b\u5492\u7684\u5996\u9b54\u6bad\u5c4d', '\u53f2\u5df4\u6258', '\u6b98\u66b4\u7684\u53f2\u5df4\u6258', '\u54c8\u67cf\u54e5\u5e03\u6797', '\u54c8\u7dad', '\u54e5\u5e03\u6797', '\u5730\u7344\u72ac', '\u5730\u9748', '\u591a\u773c\u602a', '\u591a\u7f85', '\u5922\u5e7b\u4e4b\u5cf6\u51b0\u77f3\u9ad8\u5d19', '\u5996\u9b54\u5de1\u5b88', '\u5996\u9b54\u6bad\u5c4d', '\u5996\u9b54\u6cd5\u5e2b', '\u5b89\u5854\u745e\u65af', '\u5b89\u666e\u9577\u8001', '\u5bc6\u5bc6', '\u5de8\u4eba', '\u5de8\u4eba\u6230\u58eb', '\u5de8\u4eba\u9577\u8001', '\u5de8\u5927\u5175\u87fb', '\u5de8\u5927\u7a81\u64ca\u879e\u87fb', '\u5de8\u5927\u9c77\u9b5a', '\u5de8\u87fb', '\u5de8\u87fb\u5973\u7687', '\u5deb\u5e2b', '\u5df4\u5217\u65af', '\u5df4\u571f\u745f', '\u5df4\u98a8\u7279', '\u5f37\u5316\u5de8\u87fb', '\u601d\u514b\u5df4', '\u601d\u514b\u5df4\u5973\u7687', '\u602a\u624b', '\u60e1\u9b54', '\u6697\u9ed1\u601d\u514b\u5df4\u5973\u7687', '\u6697\u9ed1\u840a\u80af', '\u6697\u9ed1\u9ed1\u9a0e\u58eb', '\u6708\u5149\u6731\u5229\u5b89', '\u6731\u5229\u5b89', '\u675c\u8cd3\u72d7', '\u683c\u5229\u82ac', '\u6b50\u5409', '\u6b50\u718a', '\u6b7b\u4ea1\u7684\u53f8\u796d(\u5df4\u98a8\u7279)', '\u6b7b\u4ea1\u7684\u53f8\u796d(\u601d\u514b\u5df4)', '\u6b7b\u4ea1\u9a0e\u58eb', '\u6b7b\u795e', '\u6b98\u66b4\u7684\u9ab7\u9acf\u65a7\u5175', '\u6b98\u66b4\u7684\u9ab7\u9acf\u69cd\u5175', '\u6b98\u66b4\u7684\u9ab7\u9acf\u795e\u5c04\u624b', '\u6b98\u66b4\u7684\u9ab7\u9acf\u9b25\u58eb', '\u6bd2\u880d', '\u6c61\u67d3\u7684\u5b89\u7279', '\u6c61\u67d3\u7684\u6f58', '\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)', '\u706b\u7130\u4e4b\u9748\u9b42(\u7d05)', '\u706b\u7130\u4e4b\u9748\u9b42(\u85cd)', '\u708e\u9b54\u7684\u5df4\u5217\u65af', '\u708e\u9b54\u7684\u5df4\u98a8\u7279', '\u708e\u9b54\u7684\u601d\u514b\u5df4', '\u708e\u9b54\u7684\u601d\u514b\u5df4\u5973\u7687', '\u708e\u9b54\u7684\u60e1\u9b54', '\u7267\u7f8a\u72ac', '\u72fc', '\u72fc\u4eba', '\u7368\u773c\u5de8\u4eba', '\u7518\u5730\u5996\u9b54', '\u7d05\u9b3c\u9b42', '\u7d19\u4eba', '\u7f85\u5b5a\u5996\u9b54', '\u83ab\u59ae\u4e9e', '\u840a\u80af', '\u8611\u83c7', '\u8725\u8734\u4eba', '\u897f\u65af', '\u897f\u746a', '\u8c61\u7259\u5854\u5df4\u5217\u65af\u4e4b\u5f71', '\u8c61\u7259\u5854\u5df4\u98a8\u7279\u4e4b\u5f71', '\u8c61\u7259\u5854\u60e1\u9b54\u4e4b\u5f71', '\u8c61\u7259\u5854\u6b7b\u795e', '\u8c61\u7259\u5854\u7d19\u4eba', '\u8c61\u7259\u5854\u9ed1\u9577\u8005', '\u8c61\u7259\u5854\u9ed1\u9b54\u6cd5\u5e2b', '\u5730\u7344\u5974\u96b8', '\u5de8\u5927\u5b88\u8b77\u879e\u87fb', '\u767d\u879e\u87fb\u7fa4', '\u5f37\u5316\u767d\u879e\u87fb\u7fa4', '\u5de8\u5927\u767d\u879e\u87fb', '\u5de8\u5927\u5f37\u5316\u767d\u879e\u87fb', '\u51b0\u9b54', '\u5e95\u6bd4\u65af \u5c16\u7891\u77f3\u5974', '\u5e95\u6bd4\u65af \u5c16\u7891\u77f3\u5974(\u9ed1)', '\u5e95\u6bd4\u65af \u8cc0\u6d1b\u65af', '\u5e95\u6bd4\u65af \u51f1\u6bd4\u65af(\u7d05)', '\u5e95\u6bd4\u65af \u51f1\u6bd4\u65af(\u9ed1)', '\u5e95\u6bd4\u65af \u8056\u7532\u87f2', '\u5e95\u6bd4\u65af \u8056\u7532\u87f2(\u85cd)', '\u5e95\u6bd4\u65af \u5df4\u65af', '\u5e95\u6bd4\u65af \u5df4\u65af(\u7d05)', '\u5e95\u6bd4\u65af \u66fc\u9640\u7f85\u8349', '\u5e95\u6bd4\u65af \u66fc\u9640\u7f85\u8349(\u767d)', '\u5e95\u6bd4\u65af \u963f\u52aa\u6bd4\u65af', '\u5e95\u6bd4\u65af \u65af\u82ac\u514b\u65af', '\u5e95\u6bd4\u65af \u65af\u82ac\u514b\u65af(\u9ed1)', '\u5e95\u6bd4\u65af \u963f\u52aa\u65af', '\u5e95\u6bd4\u65af \u963f\u52aa\u65af(\u9ed1)', '\u5e95\u6bd4\u65af \u5c3c\u8377\u65af', '\u5e95\u6bd4\u65af \u5c3c\u8377\u65af(\u85cd)', '\u58ae\u843d\u7684\u53f8\u796d(\u4e00\u968e)', '\u58ae\u843d\u7684\u53f8\u796d(\u4e8c\u968e)', '\u827e\u723e\u6469\u6cd5\u5e2b', '\u53d7\u8a5b\u5492\u7684\u827e\u723e\u6469\u6cd5\u5e2b', '\u72c2\u66b4\u7684\u6b50\u59c6', '\u6b50\u59c6\u6230\u58eb', '\u9b54\u8759\u8760', '\u58b3\u5893\u5b88\u8b77\u8005', '\u54c8\u6c40\u4e4b\u5f71', '\u9577\u8001\uff0e\u742a\u5a1c', '\u9577\u8001\uff0e\u5df4\u6d1b\u65af', '\u9577\u8001\uff0e\u5df4\u9678\u5fb7', '\u8cfd\u5c3c\u65af', '\u907a\u5fd8\u4e4b\u5cf6\u4e9e\u529b\u5b89', '\u907a\u5fd8\u4e4b\u5cf6\u5361\u53f8\u7279', '\u907a\u5fd8\u4e4b\u5cf6\u5361\u53f8\u7279\u738b', '\u907a\u5fd8\u4e4b\u5cf6\u54c8\u7dad', '\u907a\u5fd8\u4e4b\u5cf6\u5de8\u5927\u9c77\u9b5a', '\u907a\u5fd8\u4e4b\u5cf6\u5de8\u65a7\u725b\u4eba', '\u907a\u5fd8\u4e4b\u5cf6\u683c\u5229\u82ac', '\u907a\u5fd8\u4e4b\u5cf6\u6b50\u718a', '\u907a\u5fd8\u4e4b\u5cf6\u72fc\u4eba', '\u907a\u5fd8\u4e4b\u5cf6\u7368\u773c\u5de8\u4eba', '\u907a\u5fd8\u4e4b\u5cf6\u840a\u80af', '\u907a\u5fd8\u4e4b\u5cf6\u8725\u8734\u4eba', '\u907a\u5fd8\u4e4b\u5cf6\u90aa\u60e1\u8725\u8734', '\u907a\u5fd8\u4e4b\u5cf6\u93c8\u939a\u725b\u4eba', '\u907a\u5fd8\u4e4b\u5cf6\u963f\u9b6f\u5df4', '\u907a\u5fd8\u4e4b\u5cf6\u98db\u9f8d', '\u907a\u5fd8\u4e4b\u5cf6\u98df\u4eba\u5996\u7cbe', '\u907a\u5fd8\u4e4b\u5cf6\u98df\u4eba\u5996\u7cbe\u738b', '\u907a\u5fd8\u4e4b\u5cf6\u9c77\u9b5a', '\u907a\u5fd8\u4e4b\u5cf6\u9ed1\u6697\u7cbe\u9748', '\u90a3\u9b6f\u52a0\u5996\u9b54', '\u90aa\u60e1\u591a\u773c\u602a', '\u90aa\u60e1\u8725\u8734', '\u90fd\u9054\u746a\u62c9\u5996\u9b54', '\u963f\u5410\u5df4\u5996\u9b54', '\u963f\u9b6f\u5df4', '\u98db\u9f8d', '\u98df\u4eba\u5996\u7cbe', '\u98df\u4eba\u5996\u7cbe\u738b', '\u99ac\u5eab\u723e', '\u9ab7\u9acf', '\u9ab7\u9acf\u5f13\u7bad\u624b', '\u9ab7\u9acf\u65a7\u624b', '\u9ab7\u9acf\u69cd\u5175', '\u9ab7\u9acf\u795e\u5c04\u624b', '\u9ab7\u9acf\u8b66\u885b', '\u9ab7\u9acf\u9b25\u58eb', '\u9b3c\u9b42', '\u9b54\u5973\u8cfd\u5c3c\u65af', '\u9b54\u6cd5\u5e2b\u55ac', '\u9c77\u9b5a', '\u9ed1\u6697\u7cbe\u9748', '\u9ed1\u9577\u8005', '\u9ed1\u9a0e\u58eb', '\u9ed1\u9a0e\u58eb\u641c\u7d22\u968a',   '\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u9b25\u58eb', '\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u6cd5\u5e2b', '\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u9a0e\u58eb', '\u98df\u8150\u7378', '\u7279\u63d0\u65af', '\u7ffc\u9f8d', '\u5409\u723e\u5854\u65af', '\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af',   '\u55da\u91dc', '\u61a4\u6012\u7684\u55da\u91dc', '\u938c\u9f2c', '\u938c\u9f2c\u9577\u5144', '\u8f46\u8f64\u9996', '\u5510\u5098\u5c0f\u50e7', '\u725b\u9b3c\u4e4b\u5b50', '\u6cb3\u7ae5', '\u8d64\u9b3c', '\u9752\u9b3c', '\u9d7a', '\u5929\u72d7', '\u963f\u4fee\u7f85\u50cf', '\u725b\u9b3c', '\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u7389\u85fb', '\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u4e5d\u5c3e', '\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u6bba\u751f\u77f3', '\u5de8\u5927\u9ab7\u9acf',   '\u5580\u746a\u5357', '\u5580\u746a\u7130', '\u5580\u746a\u5357\u738b', '\u5580\u746a\u7130\u738b', '\u5580\u746a\u738b', '\u5927\u5730\u8352\u9f8d', '\u88ab\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af', '\u88ab\u4fb5\u8755\u7684\u72c2\u6012\u5b89\u5854\u745e\u65af', '\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af']);   

const MOB_ANIM_WEAPON_FX = new Set([  '\u63d0\u5361\u723e\u827e\u5eab\u5df4\u62c9', '\u63d0\u5361\u723e\u827e\u5eab\u5df4\u62c9(\u7d05)', '\u63d0\u5361\u723e\u827e\u5eab\u963f\u8332\u7279', '\u63d0\u5361\u723e\u827e\u5eab\u963f\u8332\u7279(\u9ec3)', '\u63d0\u5361\u723e\u85a9\u5fb7\u53f8\u5361(\u7d05)', '\u63d0\u5361\u723e\u85a9\u5fb7\u53f8\u5361(\u7d2b)', '\u63d0\u5361\u723e\u85a9\u5fb7\u63d0\u6b50(\u85cd)', '\u63d0\u5361\u723e\u85a9\u5fb7\u63d0\u6b50(\u9ec3)', '\u9577\u8001\uff0e\u827e\u8fea\u723e','\u9577\u8001\uff0e\u62c9\u66fc\u65af', '\u8840\u8272\u8853\u58eb', '\u9577\u8001\u96a8\u5f9e', '\u9b42\u9a0e\u58eb', '\u95c7\u9ed1\u541b\u738b', '\u5730\u7344\u675f\u7e1b\u72ac', '\u5730\u5143\u7d20\u5b88\u8b77\u8005', '\u706b\u5143\u7d20\u5b88\u8b77\u8005', '\u8840\u9a0e\u58eb', '\u6df7\u6c8c', '\u6b7b\u4ea1', '\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b', '\u5fb7\u96f7\u514b', '\u5de8\u5927\u58b3\u5893\u5b88\u8b77\u8005', '\u98a8\u5143\u7d20\u5b88\u8b77\u8005', '\u58b3\u5893\u5b88\u8b77\u8005\u9a0e\u58eb', '\u6df1\u6df5\u4e4b\u4e3b', '\u6df1\u6df5\u98a8\u9748', '\u706b\u9748\u4e4b\u4e3b', '\u6c34\u9748\u4e4b\u4e3b', '\u58ae\u843d\u7684\u53f8\u796d(\u56db\u968e)', '\u58ae\u843d\u7684\u53f8\u796d(\u4e94\u968e)', '\u9b54\u65cf\u6697\u6bba\u5718', '\u9ed1\u6697\u68f2\u6797\u8005', '\u6cd5\u4ee4\u8ecd\u738b\u857e\u96c5', '\u9ed1\u6cd5\u5e2b', '\u559a\u7378\u5e2b', '\u9b54\u7378\u8ecd\u738b\u5df4\u862d\u5361', '\u9ed1\u864e', '\u9b54\u718a', '\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e', '\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b', '\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7', '\u5922\u5e7b\u4e4b\u5cf6\u6bba\u4eba\u8702', '\u6050\u6016\u7684\u5438\u8840\u9b3c', '\u99ac\u6606\u65af\u5438\u8840\u9b3c', '\u708e\u9b54\u7684\u5206\u8eab', '\u8c61\u7259\u5854\u708e\u9b54\u4e4b\u5f71', '\u6b7b\u4ea1\u4e4b\u528d', '\u8c61\u7259\u5854\u6b7b\u4ea1\u4e4b\u528d', '\u907a\u5fd8\u4e4b\u5cf6\u5de8\u5927\u725b\u4eba', '\u8b8a\u5f62\u602a\u9996\u9818', '\u5922\u9b58', '\u6050\u6016\u5922\u9b58', '\u8c61\u7259\u5854\u7ffc\u9b54', '\u92fc\u9435\u9ad8\u5d19', '\u6050\u6016\u7684\u92fc\u9435\u9ad8\u5d19', '\u8c61\u7259\u5854\u92fc\u9435\u9ad8\u5d19', '\u6b7b\u4ea1\u9a0e\u58eb', '\u5361\u745e', '\u5de8\u87fb\u5973\u7687', '\u4f0a\u840a\u514b\u9813', '\u5e0c\u723e\u9edb\u65af', '\u6cd5\u5229\u6602', '\u5922\u5e7b\u4e4b\u5cf6\u706b\u8725\u8734', '\u706b\u8725\u8734', '\u7194\u5ca9\u9ad8\u5d19', '\u4f0a\u5f17\u5229\u7279', '\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279', '\u706b\u7130\u70c8\u708e\u7378', '\u70c8\u708e\u7378', '\u6697\u9ed1\u706b\u7130\u6230\u58eb', '\u706b\u7130\u6230\u58eb', '\u4e0d\u6b7b\u9ce5', '\u6697\u9ed1\u706b\u7130\u5f13\u7bad\u624b', '\u706b\u7130\u5f13\u7bad\u624b', '\u706b\u7130\u963f\u897f\u5854\u57fa\u5967', '\u963f\u897f\u5854\u57fa\u5967', '\u7206\u5f48\u82b1', '\u9f8d\u8805', '\u5df4\u62c9\u5361\u65af', '\u51b0\u4e4b\u5973\u738b\u4f8d\u5973', '\u5e95\u6bd4\u65af \u5c16\u7891\u77f3\u5974', '\u5e95\u6bd4\u65af \u5c16\u7891\u77f3\u5974(\u9ed1)', '\u5e95\u6bd4\u65af \u8cc0\u6d1b\u65af', '\u5e95\u6bd4\u65af \u963f\u52aa\u6bd4\u65af', '\u5e95\u6bd4\u65af \u963f\u52aa\u65af', '\u5e95\u6bd4\u65af \u963f\u52aa\u65af(\u9ed1)', '\u58b3\u5893\u5b88\u8b77\u8005', '\u54c8\u6c40\u4e4b\u5f71', '\u9577\u8001\uff0e\u742a\u5a1c', '\u9577\u8001\uff0e\u5df4\u6d1b\u65af', '\u58ae\u843d\u7684\u53f8\u796d(\u4e8c\u968e)', '\u60e1\u9b54', '\u708e\u9b54\u7684\u60e1\u9b54', '\u8c61\u7259\u5854\u60e1\u9b54\u4e4b\u5f71', '\u8c61\u7259\u5854\u679c\u51cd\u602a',   '\u938c\u9f2c', '\u938c\u9f2c\u9577\u5144', '\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u4e5d\u5c3e']);   

const MOB_ANIM_WEAPON_FX2 = new Set(['\u5fb7\u96f7\u514b', '\u5922\u5e7b\u4e4b\u5cf6\u6bba\u4eba\u8702', '\u4f0a\u5f17\u5229\u7279', '\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279', '\u9f8d\u8805', '\u51b0\u4e4b\u5973\u738b\u4f8d\u5973']);   



const MOB_ANIM_SKILL_FX = {
    
    '\u88ab\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af':       { startPfx: 'skill_effect', anchored: { ox: -50, oy: 162, bw: 371, bh: 332 } },
    '\u88ab\u4fb5\u8755\u7684\u72c2\u6012\u5b89\u5854\u745e\u65af':   { startPfx: 'skill_effect', anchored: { ox: -50, oy: 162, bw: 371, bh: 332 } },
    '\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af':   { startPfx: 'skill_effect', anchored: { ox: -50, oy: 162, bw: 371, bh: 332 } },
    '\u6b7b\u4ea1\u9a0e\u58eb':     { startPfx: 'skill_effect_start', endPfx: 'skill_effect_end', h: 1.6, ay: 0.55 },
    '\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af': { startPfx: 'skill_effect_start', endPfx: 'skill_effect_end', h: 1.6, ay: 0.55 },   
    '\u5361\u745e':         { startPfx: 'skill_effect_start', endPfx: 'skill_effect_end', h: 1.6, ay: 0.55 },
    '\u5361\u58eb\u67cf':       { startPfx: 'cast', h: 0.45, ay: 0.5, feet: true, lift: 0.2 },   
    '\u5df4\u571f\u745f':       { startPfx: 'cast', h: 0.45, ay: 0.5, feet: true, lift: 0.2 },
    '\u99ac\u5eab\u723e':       { startPfx: 'cast', h: 0.45, ay: 0.5, feet: true, lift: 0.2 },
    '\u9ed1\u9577\u8005':       { startPfx: 'cast', h: 0.45, ay: 0.5, feet: true, lift: 0.2 },
    '\u5deb\u5e2b':         { startPfx: 'cast', h: 0.45, ay: 0.5, feet: true, lift: 0.2 },
    '\u897f\u746a':         { startPfx: 'cast', h: 0.45, ay: 0.5, feet: true, lift: 0.2 },
    '\u8c61\u7259\u5854\u9ed1\u9577\u8005':  { startPfx: 'cast', h: 0.45, ay: 0.5, feet: true, lift: 0.2 },
    '\u5730\u7344\u72ac':       { startPfx: 'skill_effect', anchored: { ox: -37, oy: 28, bw: 69, bh: 65 } },   
    
    
    
    '\u5b89\u5854\u745e\u65af':     { startPfx: 'skill_effect', anchored: { ox: 161, oy: 135, bw: 425, bh: 307 }, delayF: 8, endHoldF: 2 },   
    '\u5409\u723e\u5854\u65af':     { startPfx: 'skill_effect', anchored: { ox: 111, oy: 67, bw: 463, bh: 377 } },   
    
    '\u4e9e\u529b\u5b89':       { startPfx: 'skill_effect', anchored: { ox: 44, oy: 31, bw: 134, bh: 114 } },
    '\u907a\u5fd8\u4e4b\u5cf6\u4e9e\u529b\u5b89': { startPfx: 'skill_effect', anchored: { ox: 44, oy: 31, bw: 134, bh: 114 } },
    '\u5b89\u666e\u9577\u8001':     { startPfx: 'skill_effect', anchored: { ox: -13, oy: 25, bw: 66, bh: 46 } },
    '\u601d\u514b\u5df4':       { startPfx: 'skill_effect', anchored: { ox: -42, oy: -51, bw: 89, bh: 98 } },
    '\u601d\u514b\u5df4\u5973\u7687':    { startPfx: 'skill_effect', anchored: { ox: -42, oy: -51, bw: 89, bh: 98 } },
    '\u6697\u9ed1\u601d\u514b\u5df4\u5973\u7687':  { startPfx: 'skill_effect', anchored: { ox: -42, oy: -51, bw: 89, bh: 98 } },
    '\u6b7b\u4ea1\u7684\u53f8\u796d(\u601d\u514b\u5df4)': { startPfx: 'skill_effect', anchored: { ox: -42, oy: -51, bw: 89, bh: 98 } },
    '\u708e\u9b54\u7684\u601d\u514b\u5df4':   { startPfx: 'skill_effect', anchored: { ox: -42, oy: -51, bw: 89, bh: 98 } },
    '\u708e\u9b54\u7684\u601d\u514b\u5df4\u5973\u7687': { startPfx: 'skill_effect', anchored: { ox: -42, oy: -51, bw: 89, bh: 98 } },
    '\u60e1\u9b54':         { startPfx: 'skill_effect', anchored: { ox: -106, oy: -99, bw: 157, bh: 149 } },
    '\u708e\u9b54\u7684\u60e1\u9b54':     { startPfx: 'skill_effect', anchored: { ox: -106, oy: -99, bw: 157, bh: 149 } },
    '\u8c61\u7259\u5854\u60e1\u9b54\u4e4b\u5f71':  { startPfx: 'skill_effect', anchored: { ox: -106, oy: -99, bw: 157, bh: 149 } },
    '\u90aa\u60e1\u8725\u8734':     { startPfx: 'skill_effect', anchored: { ox: 68, oy: -40, bw: 186, bh: 123 } },
    '\u907a\u5fd8\u4e4b\u5cf6\u90aa\u60e1\u8725\u8734': { startPfx: 'skill_effect', anchored: { ox: 68, oy: -40, bw: 186, bh: 123 } },
    '\u98db\u9f8d':         { startPfx: 'skill_effect', anchored: { ox: -179, oy: -2, bw: 370, bh: 307 } },
    '\u907a\u5fd8\u4e4b\u5cf6\u98db\u9f8d':   { startPfx: 'skill_effect', anchored: { ox: -179, oy: -2, bw: 370, bh: 307 } },
    '\u9ed1\u6697\u7cbe\u9748':     { startPfx: 'skill_effect', anchored: { ox: -45, oy: 30, bw: 56, bh: 85 } },
    '\u907a\u5fd8\u4e4b\u5cf6\u9ed1\u6697\u7cbe\u9748': { startPfx: 'skill_effect', anchored: { ox: -45, oy: 30, bw: 56, bh: 85 } },
    '\u9ed1\u6cd5\u5e2b':       { startPfx: 'skill_effect', anchored: { ox: 39, oy: 50, bw: 97, bh: 130 } },   
    
    '\u4f0a\u840a\u514b\u9813':     { startPfx: 'skill_effect', anchored: { ox: 27, oy: -13, bw: 217, bh: 150 } },
    '\u5e0c\u723e\u9edb\u65af':     { startPfx: 'skill_effect', anchored: { ox: 184, oy: 159, bw: 399, bh: 300 } },   
    '\u6cd5\u5229\u6602':       { startPfx: 'skill_effect', anchored: { ox: 39, oy: 129, bw: 375, bh: 249 } },
    
    '\u4f0a\u5f17\u5229\u7279':     { startPfx: 'skill_effect', anchored: { ox: 19, oy: 77, bw: 135, bh: 203 } },
    '\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279': { startPfx: 'skill_effect', anchored: { ox: 19, oy: 77, bw: 135, bh: 203 } },
    '\u706b\u7130\u70c8\u708e\u7378':   { startPfx: 'skill_effect', anchored: { ox: 59, oy: 31, bw: 133, bh: 124 } },
    '\u70c8\u708e\u7378':       { startPfx: 'skill_effect', anchored: { ox: 59, oy: 31, bw: 133, bh: 124 } },
    
    '\u4e0d\u6b7b\u9ce5':       { startPfx: 'skill_effect', startPfx2: 'skill_effect2', anchored: { ox: 252, oy: 8, bw: 640, bh: 477 } },
    
    '\u5df4\u62c9\u5361\u65af':     { startPfx: 'skill_effect', anchored: { ox: 286, oy: 189, bw: 578, bh: 407 } },
    
    '\u6885\u675c\u838e':       { startPfx: 'skill_effect', anchored: { ox: 18, oy: -10, bw: 101, bh: 71 } },
    '\u5c0f\u60e1\u9b54':       { startPfx: 'skill_effect', anchored: { ox: 7, oy: -5, bw: 81, bh: 114 } },
    '\u708e\u9b54\u7684\u5c0f\u60e1\u9b54':   { startPfx: 'skill_effect', anchored: { ox: 7, oy: -5, bw: 81, bh: 114 } },
    '\u8c61\u7259\u5854\u5c0f\u60e1\u9b54':   { startPfx: 'skill_effect', anchored: { ox: 7, oy: -5, bw: 81, bh: 114 } },
    '\u4e0d\u6ec5\u7684\u5deb\u5996':     { startPfx: 'skill_effect', anchored: { ox: 1, oy: -9, bw: 173, bh: 212 } },
    
    '\u6797\u5fb7\u62dc\u723e':     { startPfx: 'skill_effect', anchored: { ox: 226, oy: 338, bw: 441, bh: 497 } },
    
    '\u6c34\u9748\u4e4b\u4e3b':     { startPfx: 'skill_effect', anchored: { ox: 184, oy: 159, bw: 399, bh: 256 } },   
    '\u6df1\u6df5\u6c34\u9748':     { startPfx: 'skill_effect', anchored: { ox: 43, oy: 76, bw: 163, bh: 156 } },
    '\u6df1\u6df5\u4e4b\u4e3b':     { startPfx: 'skill_effect', anchored: { ox: -120, oy: -98, bw: 142, bh: 149 } },   
    '\u9ad8\u7b49\u8725\u8734\u4eba':   { startPfx: 'skill_effect', anchored: { ox: 21, oy: 3, bw: 87, bh: 101 } },   
    '\u66fc\u6ce2\u5154':       { startPfx: 'skill_effect', anchored: { ox: -93, oy: 20, bw: 74, bh: 134 } },   
    '\u58ae\u843d':         { startPfx: 'skill_effect', anchored: { ox: 50, oy: -30, bw: 221, bh: 283 } },   
    '\u5fb7\u96f7\u514b':       { startPfx: 'skill_effect', anchored: { ox: 25, oy: 23, bw: 167, bh: 158 } },   
    '\u8840\u8272\u8853\u58eb':     { startPfx: 'skill_effect', anchored: { ox: 70, oy: 108, bw: 163, bh: 214 } },   
    '\u9577\u8001\uff0e\u827e\u8fea\u723e':  { startPfx: 'skill_effect', anchored: { ox: 71, oy: 34, bw: 135, bh: 131 } },   
    '\u95c7\u9ed1\u541b\u738b':     { startPfx: 'skill_effect', anchored: { ox: -19, oy: 19, bw: 156, bh: 203 } },   
    '\u6b7b\u4ea1':         { startPfx: 'skill_effect', anchored: { ox: 3, oy: -36, bw: 153, bh: 122 } },   
    '\u51a5\u6cd5\u8ecd\u738b\u6d77\u9732\u62dc': { startPfx: 'skill_effect', anchored: { ox: -17, oy: 3, bw: 115, bh: 117 } },   
    
    '\u6050\u6016\u7684\u5438\u8840\u9b3c': { startPfx: 'skill_effect', anchored: { ox: -40, oy: -39, bw: 74, bh: 92 } },
    '\u99ac\u6606\u65af\u5438\u8840\u9b3c': { startPfx: 'skill_effect', anchored: { ox: -40, oy: -39, bw: 74, bh: 92 } },
    
    '\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54': { startPfx: 'skill_effect', anchored: { ox: -24, oy: -31, bw: 172, bh: 246 } },
    '\u5c0f\u5e7b\u8c61\u773c\u9b54':   { startPfx: 'skill_effect', anchored: { ox: -24, oy: -31, bw: 172, bh: 246 } },
    
    '\u50b2\u6162\u7684\u6f54\u5c3c\u65af\u5973\u738b': { startPfx: 'skill_effect', anchored: { ox: -58, oy: -30, bw: 128, bh: 116 } },   
    '\u626d\u66f2\u7684\u6f54\u5c3c\u65af\u5973\u738b': { startPfx: 'skill_effect', anchored: { ox: 45, oy: 36, bw: 128, bh: 118 } },
    
    '\u9ed1\u6697\u7cbe\u9748\u4f7f': { startPfx: 'skill_effect', anchored: { ox: 11, oy: -28, bw: 54, bh: 83 } },
    
    '\u9ed1\u6697\u5996\u7cbe\u6cd5\u5e2b': { startPfx: 'skill_effect', anchored: { ox: 22, oy: -22, bw: 78, bh: 133 } },
    '\u6050\u6016\u7684\u5730\u7344\u72ac': { startPfx: 'skill_effect', anchored: { ox: -37, oy: 28, bw: 69, bh: 65 } },
    
    '\u54c8\u6c40\u4e4b\u5f71':     { startPfx: 'skill_effect', anchored: { ox: 21, oy: 75, bw: 100, bh: 183 } },   
    '\u9577\u8001\uff0e\u742a\u5a1c':   { startPfx: 'skill_effect', anchored: { ox: 71, oy: -4, bw: 186, bh: 185 } },   
    '\u9577\u8001\uff0e\u5df4\u6d1b\u65af': { startPfx: 'skill_effect', anchored: { ox: -19, oy: -14, bw: 178, bh: 141 } }, 
    '\u9577\u8001\uff0e\u5df4\u9678\u5fb7': { startPfx: 'skill_effect', anchored: { ox: 26, oy: 87, bw: 130, bh: 220 } },   
    
    '\u51b0\u4e4b\u5973\u738b':       { startPfx: 'skill_effect', endPfx: 'skill_effect2', anchored: { ox: -48, oy: 50, bw: 165, bh: 162 } },   
    '\u5e95\u6bd4\u65af \u8cc0\u6d1b\u65af':   { startPfx: 'skill_effect', anchored: { ox: 16, oy: -41, bw: 221, bh: 174 } },   
    '\u5e95\u6bd4\u65af \u963f\u52aa\u6bd4\u65af': { startPfx: 'skill_effect1', startPfx2: 'skill_effect2', startPfx3: 'skill_effect3', anchored: { ox: -67, oy: -152, bw: 97, bh: 189 } },   
    
    '\u5e95\u6bd4\u65af \u65af\u82ac\u514b\u65af':     { startPfx: 'skill_effect', anchored: { ox: 52, oy: 0, bw: 128, bh: 139 } },   
    '\u5e95\u6bd4\u65af \u65af\u82ac\u514b\u65af(\u9ed1)': { startPfx: 'skill_effect', anchored: { ox: 23, oy: 48, bw: 133, bh: 117 } },  
};


function mobShadowStillImg(name) {
    const directional = typeof MOB_ANIM_8DIR !== 'undefined' && MOB_ANIM_8DIR.has(name);
    return `assets/anim/${_animDir(name)}/${directional ? 'd6/' : ''}idle_s_0.png`;
}
function mobStillImg(name, staticUrl, preferSpawn) {
    let base = staticUrl || `assets/icons/monsters/${name}.png`;
    if (!MOB_ANIM_NAMES.has(name)) return { src: base, fb: [] };
    let dir = _animDir(name);   
    
    if (typeof MOB_ANIM_8DIR !== 'undefined' && MOB_ANIM_8DIR.has(name)) {
        return { src: `assets/anim/${dir}/d6/idle_0.png`, fb: [`assets/anim/${dir}/d5/idle_0.png`, base] };
    }
    let list = [];
    if (preferSpawn) {
        let _c = (typeof _mobAnimCache !== 'undefined') ? _mobAnimCache[name] : undefined;
        
        const spawnUrl = `assets/anim/${dir}/spawn_0.png`;
        if (_manifestCount(spawnUrl) !== 0 && !(_c && _c !== 'probing' && (!_c.spawn || !_c.spawn.length))) list.push(spawnUrl);
    }
    list.push(`assets/anim/${dir}/idle_0.png`, base);
    return { src: list[0], fb: list.slice(1) };
}

function _mobImgErr(img) {
    try {
        
        const missing = u => /missing-icon/.test(u || '');
        const cur = img.getAttribute('src') || '';
        if (!img.hasAttribute('data-fb0')) img.setAttribute('data-fb0', [cur].concat((img.getAttribute('data-fb') || '').split('|')).filter(Boolean).join('|'));
        if (!img._fbLoad) { img._fbLoad = true; img.addEventListener('load', function () { img.style.visibility = ''; }); }
        if (!img._fbRetried && cur && !missing(cur)) {
            img._fbRetried = true; img.style.visibility = 'hidden';
            setTimeout(function () { try { if (img.isConnected && img.getAttribute('src') === cur) { img.removeAttribute('src'); img.setAttribute('src', cur); } } catch (e) {} }, 600);
            return;
        }
        img._fbRetried = false;
        let fb = (img.getAttribute('data-fb') || '').split('|').filter(Boolean);
        if (fb.length && missing(fb[0]) && (img._fbRound || 0) < 3) {
            const all = (img.getAttribute('data-fb0') || '').split('|').filter(Boolean);
            if (all.length > 1) {
                img._fbRound = (img._fbRound || 0) + 1; img.style.visibility = 'hidden';
                setTimeout(function () { try { if (!img.isConnected) return; img.setAttribute('data-fb', all.slice(1).join('|')); img.removeAttribute('src'); img.setAttribute('src', all[0]); } catch (e) {} }, 2500 * img._fbRound);
                return;
            }
        }
        if (fb.length) { img.style.visibility = 'hidden'; img.setAttribute('data-fb', fb.slice(1).join('|')); img.src = fb[0]; }
        else { img.onerror = null; }
    } catch (e) { img.onerror = null; }
}


const MOB_ANIM_ALIAS = { '\u8001\u864e': '\u864e\u7537',   
    '\u88ab\u4fb5\u8755\u7684\u72c2\u6012\u5b89\u5854\u745e\u65af': '\u88ab\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af', '\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af': '\u88ab\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af',   
    
    
    '\u963f\u9813': '\u73a9\u5bb6\u7537\u9a0e\u58eb', '\u92fc\u9435\u963f\u9813': '\u73a9\u5bb6\u7537\u9a0e\u58eb', '\u4f9d\u8a69\u8482': '\u73a9\u5bb6\u5973\u9a0e\u58eb',
    '\u7279\u7f85\u65af\u738b\u5b50': '\u73a9\u5bb6\u738b\u5b50', '\u4f9d\u8a69\u8482\u516c\u4e3b': '\u73a9\u5bb6\u516c\u4e3b',
    '\u6731\u5229\u5b89': '\u73a9\u5bb6\u7537\u5996\u7cbe', '\u6708\u5149\u6731\u5229\u5b89': '\u73a9\u5bb6\u7537\u5996\u7cbe', '\u6b50\u8587': '\u73a9\u5bb6\u5973\u5996\u7cbe', '\u6708\u4e4b\u7cbe\u9748\u6b50\u8587': '\u73a9\u5bb6\u5973\u5996\u7cbe',
    '\u55ac': '\u73a9\u5bb6\u7537\u6cd5\u5e2b', '\u9b54\u6cd5\u5e2b\u55ac': '\u73a9\u5bb6\u7537\u6cd5\u5e2b', '\u8cfd\u5c3c\u65af': '\u73a9\u5bb6\u5973\u6cd5\u5e2b', '\u9b54\u5973\u8cfd\u5c3c\u65af': '\u73a9\u5bb6\u5973\u6cd5\u5e2b',
    '\u95c7\u5f71\u683c\u7acb\u7279': '\u73a9\u5bb6\u7537\u9ed1\u6697\u5996\u7cbe' };
function _animDir(name) { return (typeof MOB_ANIM_ALIAS !== 'undefined' && MOB_ANIM_ALIAS[name]) ? MOB_ANIM_ALIAS[name] : name; }







function _manifestCount(url0) {
    if (typeof ANIM_MANIFEST === 'undefined' || !ANIM_MANIFEST) return null;
    let p; try { p = decodeURIComponent(url0); } catch (e) { return null; }   
    if (p.slice(-5) !== '0.png') return null;
    let parts = p.slice(0, -5).split('/');                                    
    if (parts.length < 4) return null;
    let ent = ANIM_MANIFEST[parts.slice(0, 3).join('/')];                     
    if (!ent) return null;                                                    
    let n = ent[parts.slice(3).join('/')];                                    
    return (typeof n === 'number') ? n : 0;                                   
}
function _probeFramesWin(urlFor, maxF, minF, done, sourceOnly = false) {
    
    
    let known = _manifestCount(urlFor(0));
    if (known !== null) {
        if (known === 0) { done(null, 0); return; }                           
        if (sourceOnly && known >= minF) {   
            const frames = window.__afkSheetFrameSources?.(urlFor(0), known) || Array.from({ length: known }, (_, i) => ({ src: urlFor(i) }));   
            if (frames) {
                if(sourceOnly === 'measure'){
                    const first=new Image();
                    first.onload=()=>{frames[0]=first;done(frames,known);};
                    first.onerror=()=>done(null,0);
                    first.src=frames[0].src;
                }else done(frames,known);
                return;
            }
        }
        let got = [], left = known;
        let step = () => {
            if (--left > 0) return;
            let n = 0;
            while (n < known && got[n]) n++;                                  
            done(n >= (minF || 2) ? got.slice(0, n) : null, n);
        };
        for (let i = 0; i < known; i++) {
            let im = new Image();
            im.__giranProbeFrame = true;
            im.onload = () => { got[i] = im; step(); };
            im.onerror = () => { got[i] = false; step(); };                   
            im.src = urlFor(i);
        }
        return;
    }
    const WIN = 6;
    let results = [], next = 0, inFlight = 0, stopAt = maxF, finished = false;
    function settle() {
        if (finished) return;
        let n = 0;
        while (n < stopAt && results[n]) n++;                      
        if (n >= stopAt || results[n] === false) {                 
            finished = true;
            done(n >= minF ? results.slice(0, n) : null, n);
            return;
        }
        pump();
    }
    function pump() {
        while (!finished && inFlight < WIN && next < stopAt) {
            let i = next++; inFlight++;
            let im = new Image();
            im.__giranProbeFrame = true;
            im.onload = () => { inFlight--; results[i] = im; settle(); };
            im.onerror = () => { inFlight--; results[i] = false; if (i < stopAt) stopAt = i; settle(); };
            im.src = urlFor(i);
        }
    }
    pump();
}
function _mobAnimProbe(name) {
    if (_mobAnimCache[name] !== undefined) return;
    _mobAnimCache[name] = 'probing';
    let animName = _animDir(name);   
    let hasShadow = (typeof MOB_ANIM_SPRITE_SHADOW !== 'undefined') && MOB_ANIM_SPRITE_SHADOW.has(name);   
    let hasWeapon = (typeof MOB_ANIM_WEAPON_FX !== 'undefined') && MOB_ANIM_WEAPON_FX.has(name);           
    let hasWeapon2 = (typeof MOB_ANIM_WEAPON_FX2 !== 'undefined') && MOB_ANIM_WEAPON_FX2.has(name);        
    let out = { idle: null, spawn: null, attack: null, skill: null, hurt: null, death: null };
    if (hasShadow) out.shadow = { idle: null, spawn: null, attack: null, skill: null, hurt: null, death: null };
    if (hasWeapon) out.weapon = { idle: null, spawn: null, attack: null, skill: null, hurt: null, death: null };
    if (hasWeapon2) out.weapon2 = { idle: null, spawn: null, attack: null, skill: null, hurt: null, death: null };
    let pending = 6 + (hasShadow ? 6 : 0) + (hasWeapon ? 6 : 0) + (hasWeapon2 ? 6 : 0);
    let finish = () => { if (--pending > 0) return; _mobAnimCache[name] = (out.idle || out.spawn || out.attack || out.skill || out.hurt || out.death) ? out : null; };
    let probeSeq = (target, key, prefixes, minF) => {   
        let pi = 0;
        let attempt = () => _probeFramesWin(i => `assets/anim/${animName}/${prefixes[pi]}${i}.png`, MOB_ANIM_MAX_FRAMES, minF || 2, (frames, n) => {
            if (!frames && n === 0 && pi + 1 < prefixes.length) { pi++; attempt(); return; }   
            target[key] = frames; finish();
        }, true);
        attempt();
    };
    probeSeq(out, 'idle', ['idle_', '']);
    probeSeq(out, 'spawn', ['spawn_']);
    probeSeq(out, 'attack', ['attack_']);
    probeSeq(out, 'skill', ['skill_']);
    probeSeq(out, 'hurt', ['hurt_'], 1);   
    probeSeq(out, 'death', ['death_']);
    if (hasShadow) {   
        probeSeq(out.shadow, 'idle', ['idle_s_']);
        probeSeq(out.shadow, 'spawn', ['spawn_s_']);
        probeSeq(out.shadow, 'attack', ['attack_s_']);
        probeSeq(out.shadow, 'skill', ['skill_s_']);
        probeSeq(out.shadow, 'hurt', ['hurt_s_'], 1);
        probeSeq(out.shadow, 'death', ['death_s_']);
    }
    if (hasWeapon) {   
        probeSeq(out.weapon, 'idle', ['idle_w_'], 1);
        probeSeq(out.weapon, 'spawn', ['spawn_w_'], 1);
        probeSeq(out.weapon, 'attack', ['attack_w_'], 1);
        probeSeq(out.weapon, 'skill', ['skill_w_'], 1);
        probeSeq(out.weapon, 'hurt', ['hurt_w_'], 1);
        probeSeq(out.weapon, 'death', ['death_w_'], 1);
    }
    if (hasWeapon2) {   
        probeSeq(out.weapon2, 'idle', ['idle_w2_'], 1);
        probeSeq(out.weapon2, 'spawn', ['spawn_w2_'], 1);
        probeSeq(out.weapon2, 'attack', ['attack_w2_'], 1);
        probeSeq(out.weapon2, 'skill', ['skill_w2_'], 1);
        probeSeq(out.weapon2, 'hurt', ['hurt_w2_'], 1);
        probeSeq(out.weapon2, 'death', ['death_w2_'], 1);
    }

}

function _mobAnimTrigger(m, k) {
    if (!m) return;
    if (typeof state !== 'undefined' && state.ff) return;   
    let cur = m._animAct;
    if (k === 'hurt' && (m.afkWorldBoss || m.afkWbRaid) && cur && cur.k !== 'hurt' && Date.now() - cur.t < 700) return;   
    if (cur && cur.lock) {   
        let a = _mobAnimCache[m.n];
        let seq = (a && a !== 'probing') ? a[cur.k] : null;
        if (seq && (Date.now() - cur.t) < seq.length * (1000 / MOB_ANIM_FPS)) return;   
    }
    m._animAct = { k: k, t: Date.now(), lock: (k === 'spawn' || k === 'skill') };
    if (k === 'skill' && GiranBattleFx.monsters[m.n]) {   
        if (_mobSkillFx[m.uid] && _mobSkillFx[m.uid].el) _mobSkillFx[m.uid].el.remove();
        if (_mobSkillFx[m.uid] && _mobSkillFx[m.uid].el2) _mobSkillFx[m.uid].el2.remove();   
        _mobSkillFx[m.uid] = { t0: Date.now(), el: null };
    }
}





const MOB_ANIM_8DIR = new Set(['\u675c\u8cd3\u72d7',     '\u54c8\u67cf\u54e5\u5e03\u6797', '\u7518\u5730\u5996\u9b54', '\u90fd\u9054\u746a\u62c9\u5996\u9b54', '\u5996\u9b54\u5de1\u5b88', '\u72c2\u91ce\u6bd2\u7259', '\u72c2\u91ce\u4e4b\u6bd2', '\u72c2\u91ce\u4e4b\u9b54', '\u98df\u4eba\u5996\u7cbe', '\u98df\u4eba\u5996\u7cbe\u738b', '\u72c2\u66b4\u8725\u8734\u4eba', '\u91cd\u88dd\u8725\u8734\u4eba', '\u9b54\u72fc', '\u9b54\u8759\u8760', '\u5de8\u5927\u5b88\u8b77\u879e\u87fb', '\u5f37\u5316\u767d\u879e\u87fb\u7fa4', '\u5de8\u5927\u5f37\u5316\u767d\u879e\u87fb', '\u5730\u7344\u5974\u96b8', '\u95c7\u7cbe\u9748\u738b', '\u72fc', '\u718a', '\u54c8\u58eb\u5947', '\u7267\u7f8a\u72ac',  '\u8001\u864e', '\u8c93', '\u718a\u8c93', '\u9ad8\u9e97\u5e7c\u72ac', '\u6d63\u718a', '\u8056\u4f2f\u7d0d\u72ac', '\u72d0\u72f8', '\u66b4\u8d70\u5154', '\u5c0f\u7375\u72ac', '\u67ef\u5229', '\u888b\u9f20', '\u7334\u5b50']);   
let _mob8Cache = {};   
function _vec2dir(dx, dy) {   
    let oct = Math.round(Math.atan2(dy, dx) * 4 / Math.PI);   
    let map = { '0': 3, '1': 4, '2': 5, '3': 6, '4': 7, '-4': 7, '-3': 0, '-2': 1, '-1': 2 };
    let r = map[String(oct)];
    return (r == null) ? 6 : r;
}
function _mob8Probe(name, dir) {
    let key = name + '#' + dir;
    if (_mob8Cache[key] !== undefined) return;
    _mob8Cache[key] = 'probing';
    let folder = 'assets/anim/' + encodeURIComponent(_animDir(name)) + '/d' + dir + '/';   
    let out = { shadow: {} };
    let acts = ['idle', 'attack', 'hurt', 'death'];
    ['skill', 'rebirth'].forEach(a => { if (_manifestCount(folder + a + '_0.png') > 0) acts.push(a); });   
    let pending = acts.length * 2;
    let finish = () => { if (--pending > 0) return; _mob8Cache[key] = out.idle ? out : null; };
    let probeSeq = (target, k, pfx, minF) => {   
        _probeFramesWin(i => folder + pfx + i + '.png', MOB_ANIM_MAX_FRAMES, minF || 2, frames => { target[k] = frames; finish(); }, true);
    };
    acts.forEach(a => { probeSeq(out, a, a + '_', a === 'hurt' ? 1 : 2); probeSeq(out.shadow, a, a + '_s_', 1); });
}
function _mob8TargetRect(m) {
    let key = m && m._facePartyKey;
    let who = key === 'P' ? player : null;
    if(!who && typeof key === 'string' && key.indexOf('A:') === 0) {
        let slot = key.slice(2);
        who = (player.allies || []).find(a => a && String(a._slot || '') === slot) || null;
    }
    if (who && typeof _partyMemberRect === 'function') { let r = _partyMemberRect(who); if (r) return r; }   
    if (typeof _pmCasterRect === 'function') { let r = _pmCasterRect(); if (r) return r; }                    
    return null;
}
function _mob8FaceDir(m, box) {
    const field=window.GiranCombat?.field;
    if(field){
        const from=field.point(m),key=m._facePartyKey;
        const who=key?.startsWith('A:')?player.allies?.find(a=>a&&String(a._slot)===key.slice(2)):player;
        const to=field.point(who)||field.leader;
        if(from&&to){
            const x=to.fx-from.fx,y=to.fy-from.fy;
            if(Math.abs(x+y)>.12||Math.abs(y-x)>.24)m._face8=_vec2dir(24*(x+y),12*(y-x));
        }
        return m._face8??6;
    }
    try {
        let tr = _mob8TargetRect(m); if (!tr) return (m._face8 != null) ? m._face8 : 6;
        let mr = _elRectCached(box); if (!mr.width) return (m._face8 != null) ? m._face8 : 6;
        let dx = (tr.left + tr.width / 2) - (mr.left + mr.width / 2);
        let dy = (tr.top + tr.height * 0.5) - (mr.top + mr.height * 0.5);
        if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return (m._face8 != null) ? m._face8 : 6;
        let d = _vec2dir(dx, dy); m._face8 = d; return d;
    } catch (e) { return (m._face8 != null) ? m._face8 : 6; }
}
function _mobLayers(card) {
    const cached=card.dmNativeLayers;
    if (cached&&card.contains(cached.body)) return cached;
    const box=card.querySelector('.mob-img-inner')||card.querySelector('.mob-img-wrap')||card;
    const body=box.querySelector('img:not(.mob-anim-shadow):not(.mob-anim-weapon):not(.mob-anim-weapon2)');
    return card.dmNativeLayers={box,body,shadow:box.querySelector('.mob-anim-shadow'),
        weapon:box.querySelector('.mob-anim-weapon'),weapon2:box.querySelector('.mob-anim-weapon2')};
}
function _mob8Apply(c, m, uid, now) {
    now = now || Date.now();
    const layers=_mobLayers(c),box=layers.box;
    let dir = _mob8FaceDir(m, box);
    const name=m._giranArt||m.n;
    let a = _mob8Cache[name + '#' + dir];
    if (a === undefined) { _mob8Probe(name, dir); }
    if (!a || a === 'probing') {   
        let fb = (m._face8Loaded != null) ? m._face8Loaded : 6;
        a = _mob8Cache[name + '#' + fb];
        if (a === undefined) { _mob8Probe(name, fb); }
        if (!a || a === 'probing') return;   
    } else { m._face8Loaded = dir; }
    m._animSpawned = true;   
    let img=layers.body;
    if (!img) return;
    let _act = null, _f = 0;
    if (m._animAct) {   
        let _ak = m._animAct.k, seq = a[_ak];
        if (!seq && (_ak === 'skill' || _ak === 'spawn') && a.attack) { _ak = 'attack'; seq = a.attack; }
        if (seq) { let ff = Math.floor((now - m._animAct.t) / (1000 / MOB_ANIM_FPS)); if (ff < seq.length) { _act = _ak; _f = ff; } else m._animAct = null; }
        else m._animAct = null;
    }
    if (_act === null && a.idle) { let _ofs = 0; { let s = String(uid); for (let j = 0; j < s.length; j++) _ofs += s.charCodeAt(j); } _act = 'idle'; _f = (Math.floor(now / (1000 / MOB_ANIM_FPS)) + _ofs) % a.idle.length; }
    if (_act === null) return;
    let _bseq = a[_act];
    if (_bseq && _bseq[_f] && img.src !== _bseq[_f].src) img.src = _bseq[_f].src;
    let _simg=layers.shadow;
    if (_simg && a.shadow) {
        let _sseq = a.shadow[_act];
        if (_sseq && _sseq.length) { if (_simg.style.visibility === 'hidden') _simg.style.visibility = ''; let _sf = _f < _sseq.length ? _f : (_f % _sseq.length); if (_simg.src !== _sseq[_sf].src) _simg.src = _sseq[_sf].src; }
        else if (_simg.style.visibility !== 'hidden') _simg.style.visibility = 'hidden';
    }
}
function _mobAnimApply() {
    let ml = document.getElementById('mob-list'); if (!ml) return;
    if (typeof mapState === 'undefined' || !mapState.mobs) return;
    let now = Date.now();
    _trimMobAnimCaches(now);
    let mobByUid = new Map();
    for (let mob of mapState.mobs) if (mob) mobByUid.set(String(mob.uid), mob);
    let cards = ml.querySelectorAll('.mob-target[data-uid]');
    const world=window.GiranCombat?.field,terrain=world?.ready()&&world.terrain;
    for (let c of cards) {
        let uid = c.getAttribute('data-uid');
        let m = mobByUid.get(String(uid));
        if (!m || c.classList.contains('dm-off-camera') || (c.classList.contains('dm-walking') && !m._animAct)) continue;
        if (terrain && m._animSpawned && !m._animAct) {
            const actor=world.point(m);
            if (actor) {
                const [x,y]=terrain.project(actor.fx,actor.fy),margin=Math.max(150,(actor.inkHeight||0)*2);
                if(x < -margin || y < -margin || x > terrain.width+margin || y > terrain.height+margin) continue;
            }
        }
        if (!MOB_ANIM_NAMES.has(m.n)) continue;   
        if (m._giranArt||MOB_ANIM_8DIR.has(m.n)) { _mob8Apply(c, m, uid, now); continue; }   
        let a = _mobAnimCache[m.n];
        if (a === undefined) { _mobAnimProbe(m.n); continue; }   
        if (!a || a === 'probing') continue;
        if (!m._animSpawned) { m._animSpawned = true; if (a.spawn) _mobAnimTrigger(m, 'spawn'); }   
        const layers=_mobLayers(c),img=layers.body;if (!img) continue;
        let _act = null, _f = 0;   
        if (m._animAct) {   
            let _ak = m._animAct.k;
            let seq = a[_ak];
            if (!seq && _ak === 'skill' && a.attack) { _ak = 'attack'; seq = a.attack; }   
            if (seq) {
                let ff = Math.floor((now - m._animAct.t) / (1000 / MOB_ANIM_FPS));
                if (ff < seq.length) { _act = _ak; _f = ff; } else m._animAct = null;
            } else m._animAct = null;   
        }
        if (_act === null && a.idle) {
            let _ofs = 0; { let s = String(uid); for (let j = 0; j < s.length; j++) _ofs += s.charCodeAt(j); }   
            _act = 'idle'; _f = (Math.floor(now / (1000 / MOB_ANIM_FPS)) + _ofs) % a.idle.length;
        }
        if (_act !== null) {
            let _bseq = a[_act];
            if (_bseq && _bseq[_f] && img.src !== _bseq[_f].src) img.src = _bseq[_f].src;
            if (a.shadow) {   
                let _simg=layers.shadow;
                if (_simg) { let _sseq = a.shadow[_act];   
                    if (_sseq && _sseq.length) { if (_simg.style.display === 'none') _simg.style.display = ''; if (_simg.style.visibility === 'hidden') _simg.style.visibility = ''; let _sf = _f < _sseq.length ? _f : (_f % _sseq.length); if (_simg.src !== _sseq[_sf].src) _simg.src = _sseq[_sf].src; }
                    else if (_simg.style.visibility !== 'hidden') _simg.style.visibility = 'hidden'; }
            }
            if (a.weapon) {   
                let _wimg=layers.weapon;
                if (_wimg) {
                    let _wseq = a.weapon[_act];
                    if (_wseq && _wseq[_f]) { if (_wimg.style.display === 'none') _wimg.style.display = ''; if (_wimg.style.visibility === 'hidden') _wimg.style.visibility = ''; if (_wimg.src !== _wseq[_f].src) _wimg.src = _wseq[_f].src; }
                    else if (_wimg.style.visibility !== 'hidden') _wimg.style.visibility = 'hidden';
                }
            }
            if (a.weapon2) {   
                let _w2img=layers.weapon2;
                if (_w2img) {
                    let _w2seq = a.weapon2[_act];
                    if (_w2seq && _w2seq[_f]) { if (_w2img.style.display === 'none') _w2img.style.display = ''; if (_w2img.style.visibility === 'hidden') _w2img.style.visibility = ''; if (_w2img.src !== _w2seq[_f].src) _w2img.src = _w2seq[_f].src; }
                    else if (_w2img.style.visibility !== 'hidden') _w2img.style.visibility = 'hidden';
                }
            }
        }
    }
}






const MORPH_BATTLE_ANIM = new Set(['\u514b\u7279', '\u5361\u53f8\u7279\u738b', '\u601d\u514b\u5df4\u5973\u7687', '\u6b7b\u4ea1\u9a0e\u58eb', '\u708e\u9b54', '\u767d\u91d1\u6cd5\u5e2b', '\u767d\u91d1\u9a0e\u58eb', '\u827e\u8389\u7d72', '\u9280\u5149\u6cd5\u5e2b', '\u9280\u5149\u9a0e\u58eb', '\u9a0e\u58eb\u8303\u5fb7', '\u9ec3\u91d1\u6cd5\u5e2b', '\u9ec3\u91d1\u9a0e\u58eb', '\u9ed1\u6697\u6cd5\u5e2b', '\u9ed1\u6697\u9a0e\u58eb',
    '\u4e9e\u529b\u5b89', '\u4eba\u5f62\u6bad\u5c4d', '\u4f8f\u5112', '\u54e5\u5e03\u6797', '\u5730\u9748', '\u591a\u7f85', '\u5996\u9b54', '\u5996\u9b54\u5f13\u7bad\u624b', '\u5c0f\u60e1\u9b54', '\u5df4\u5217\u65af', '\u5df4\u98a8\u7279', '\u601d\u514b\u5df4', '\u60e1\u9b54', '\u6b50\u5409', '\u6b7b\u4ea1', '\u72fc\u4eba', '\u840a\u80af', '\u98df\u4eba\u5996\u7cbe\u738b', '\u98df\u5c4d\u9b3c', '\u9ab7\u9acf\u5f13\u7bad\u624b', '\u9ab7\u9acf\u65a7\u624b', '\u9ab7\u9acf\u69cd\u5175', '\u9ed1\u6697\u5996\u7cbe\u523a\u5ba2',   
    '\u53cd\u738b\u80af\u6069', '\u5438\u8840\u9b3c', '\u5de8\u4eba', '\u767d\u91d1\u5de1\u5b88', '\u8cfd\u5c3c\u65af', '\u9280\u5149\u5de1\u5b88', '\u963f\u9b6f\u5df4', '\u9ec3\u91d1\u5de1\u5b88', '\u9ed1\u6697\u5de1\u5b88', '\u9ed1\u6697\u7cbe\u9748',   
    '\u5361\u58eb\u67cf', '\u53f2\u5df4\u6258', '\u5996\u9b54\u5de1\u5b88', '\u5996\u9b54\u9b25\u58eb', '\u5de8\u5927\u725b\u4eba', '\u5df4\u571f\u745f', '\u66b4\u8d70\u5154', '\u679c\u51cd\u602a', '\u683c\u5229\u82ac', '\u6b50\u59c6\u6c11\u5175', '\u7368\u773c\u5de8\u4eba', '\u7518\u5730\u5996\u9b54', '\u77f3\u982d\u9ad8\u5d19', '\u7d19\u4eba', '\u7f85\u5b5a\u5996\u9b54', '\u897f\u746a', '\u90a3\u9b6f\u52a0\u5996\u9b54', '\u90fd\u9054\u746a\u62c9\u5996\u9b54', '\u91cd\u88dd\u6b50\u59c6', '\u9577\u8001', '\u963f\u5410\u5df4\u5996\u9b54', '\u96ea\u602a', '\u98df\u4eba\u5996\u7cbe', '\u99ac\u5eab\u723e', '\u9ab7\u9acf', '\u9ed1\u6697\u5996\u7cbe\u904b\u9001\u54e1', '\u9ed1\u9577\u8005', '\u9ed1\u9a0e\u58eb',   
    '\u771f\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af', '\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58eb', '\u8389\u7d72\u5b89']);   
const MORPH_BATTLE_ALIAS = { '\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb': '\u6b7b\u4ea1\u9a0e\u58eb', '\u771f\u2027\u514b\u7279': '\u514b\u7279', '\u9ad8\u7b49\u9ed1\u6697\u7cbe\u9748': '\u9ed1\u6697\u7cbe\u9748' };   




const MORPH_ANIM_3DIR = new Set(['\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58eb', '\u771f\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af', '\u8389\u7d72\u5b89',
    '\u4eba\u5f62\u6bad\u5c4d', '\u4f8f\u5112', '\u514b\u7279', '\u5361\u53f8\u7279\u738b', '\u5361\u58eb\u67cf', '\u53cd\u738b\u80af\u6069', '\u5438\u8840\u9b3c', '\u54e5\u5e03\u6797', '\u5730\u9748', '\u591a\u7f85', '\u5996\u9b54', '\u5996\u9b54\u9b25\u58eb', '\u5c0f\u60e1\u9b54', '\u5de8\u4eba', '\u5df4\u5217\u65af', '\u5df4\u571f\u745f', '\u5df4\u98a8\u7279', '\u601d\u514b\u5df4', '\u601d\u514b\u5df4\u5973\u7687', '\u60e1\u9b54', '\u66b4\u8d70\u5154', '\u679c\u51cd\u602a', '\u683c\u5229\u82ac', '\u6b50\u5409', '\u6b50\u59c6\u6c11\u5175', '\u6b7b\u4ea1', '\u6b7b\u4ea1\u9a0e\u58eb', '\u708e\u9b54', '\u7368\u773c\u5de8\u4eba', '\u7518\u5730\u5996\u9b54', '\u767d\u91d1\u5de1\u5b88', '\u767d\u91d1\u6cd5\u5e2b', '\u767d\u91d1\u9a0e\u58eb', '\u77f3\u982d\u9ad8\u5d19', '\u7d19\u4eba', '\u827e\u8389\u7d72', '\u840a\u80af', '\u897f\u746a', '\u8cfd\u5c3c\u65af', '\u9280\u5149\u5de1\u5b88', '\u9280\u5149\u6cd5\u5e2b', '\u9280\u5149\u9a0e\u58eb', '\u9577\u8001', '\u963f\u9b6f\u5df4', '\u96ea\u602a', '\u98df\u4eba\u5996\u7cbe', '\u98df\u5c4d\u9b3c', '\u99ac\u5eab\u723e', '\u9a0e\u58eb\u8303\u5fb7', '\u9ab7\u9acf\u5f13\u7bad\u624b', '\u9ab7\u9acf\u65a7\u624b', '\u9ab7\u9acf\u69cd\u5175', '\u9ec3\u91d1\u5de1\u5b88', '\u9ec3\u91d1\u6cd5\u5e2b', '\u9ec3\u91d1\u9a0e\u58eb', '\u9ed1\u6697\u5de1\u5b88', '\u9ed1\u6697\u6cd5\u5e2b', '\u9ed1\u6697\u7cbe\u9748', '\u9ed1\u6697\u9a0e\u58eb', '\u9ed1\u9577\u8005', '\u9ed1\u9a0e\u58eb',
    '\u9ab7\u9acf', '\u53f2\u5df4\u6258',   
    '\u5996\u9b54\u5de1\u5b88', '\u7f85\u5b5a\u5996\u9b54', '\u90a3\u9b6f\u52a0\u5996\u9b54', '\u90fd\u9054\u746a\u62c9\u5996\u9b54', '\u963f\u5410\u5df4\u5996\u9b54',   
    '\u72fc\u4eba', '\u5de8\u5927\u725b\u4eba', '\u91cd\u88dd\u6b50\u59c6', '\u98df\u4eba\u5996\u7cbe\u738b', '\u9ed1\u6697\u5996\u7cbe\u523a\u5ba2', '\u9ed1\u6697\u5996\u7cbe\u904b\u9001\u54e1',   
    '\u5996\u9b54\u5f13\u7bad\u624b',   
    '\u4e9e\u529b\u5b89']);   




const CLASS_BATTLE_ANIM = new Set(['\u7537\u9a0e\u58eb', '\u5973\u9a0e\u58eb', '\u7537\u5996\u7cbe', '\u5973\u5996\u7cbe', '\u738b\u5b50', '\u516c\u4e3b', '\u7537\u6cd5\u5e2b', '\u5973\u6cd5\u5e2b', '\u7537\u9ed1\u6697\u5996\u7cbe', '\u5973\u9ed1\u6697\u5996\u7cbe', '\u7537\u9f8d\u9a0e\u58eb', '\u5973\u9f8d\u9a0e\u58eb', '\u7537\u5e7b\u8853\u58eb', '\u5973\u5e7b\u8853\u58eb', '\u7537\u6230\u58eb', '\u5973\u6230\u58eb']);   
const CLASS_ANIM_WPN_KEY = { '\u5315\u9996': 'dagger', '\u55ae\u624b\u528d': 'sword1', '\u96d9\u624b\u528d': 'sword2', '\u55ae\u624b\u920d\u5668': 'blunt', '\u96d9\u624b\u920d\u5668': 'blunt', '\u5f13': 'bow', '\u5341\u5b57\u5f13': 'bow', '\u55ae\u624b\u77db': 'spear', '\u96d9\u624b\u77db': 'spear', '\u9b54\u6756': 'wand', '\u96d9\u5200': 'dual', '\u92fc\u722a': 'claw', '\u9396\u93c8\u528d': 'chainsword', '\u5947\u53e4\u7378': 'qigu' };   

const CLASS_ANIM_SETS = {
    '\u7537\u9a0e\u58eb':     { w: ['unarmed','sword2','dagger','sword1','blunt','bow','spear'], fb: 'sword1' },
    '\u5973\u9a0e\u58eb':     { w: ['unarmed','sword2','dagger','sword1','blunt','bow','spear'], fb: 'sword1' },
    '\u7537\u5996\u7cbe':     { w: ['unarmed','bow','dagger','sword1','blunt','spear'], fb: 'sword1' },
    '\u5973\u5996\u7cbe':     { w: ['unarmed','bow','dagger','sword1','blunt','spear'], fb: 'sword1' },
    '\u738b\u5b50':       { w: ['unarmed','sword1','dagger','spear','bow','blunt','sword2'], fb: 'sword1' },
    '\u516c\u4e3b':       { w: ['unarmed','sword1','blunt','dagger','spear','sword2','bow'], fb: 'sword1' },
    '\u7537\u6cd5\u5e2b':     { w: ['unarmed','dagger','sword1','wand','bow','spear','blunt'], fb: 'wand' },
    '\u5973\u6cd5\u5e2b':     { w: ['unarmed','wand','dagger','sword1','spear','bow','blunt'], fb: 'wand' },
    '\u7537\u9ed1\u6697\u5996\u7cbe': { w: ['unarmed','dagger','sword1','bow','dual','claw','gauntlet'], fb: 'dagger' },
    '\u5973\u9ed1\u6697\u5996\u7cbe': { w: ['unarmed','dagger','sword1','bow','dual','claw','gauntlet'], fb: 'dagger' },
    '\u7537\u9f8d\u9a0e\u58eb':   { w: ['unarmed','sword1','sword2','blunt','chainsword','gauntlet'], fb: 'sword1' },
    '\u5973\u9f8d\u9a0e\u58eb':   { w: ['unarmed','sword2','sword1','blunt','chainsword','gauntlet'], fb: 'sword1' },
    '\u7537\u5e7b\u8853\u58eb':   { w: ['unarmed','blunt','wand','bow','qigu'], fb: 'wand' },
    '\u5973\u5e7b\u8853\u58eb':   { w: ['unarmed','blunt','wand','bow','qigu'], fb: 'wand' },
    '\u7537\u6230\u58eb':     { w: ['unarmed','dblunt','blunt','spear','sword2'], fb: 'sword2' },
    '\u5973\u6230\u58eb':     { w: ['unarmed','blunt','dblunt','spear','sword2'], fb: 'sword2' }
};



const TRUE_SHANNA_ANIM_SETS = {
    '\u738b\u5b50':       { w: ['unarmed','sword1','dagger','spear','bow','blunt','sword2'], fb: 'sword1' },
    '\u516c\u4e3b':       { w: ['unarmed','sword1','dagger','spear','bow','blunt','sword2'], fb: 'sword1' },
    '\u7537\u9a0e\u58eb':     { w: ['unarmed','sword1','dagger','spear','bow','blunt','sword2'], fb: 'sword1' },
    '\u5973\u9a0e\u58eb':     { w: ['unarmed','sword1','dagger','spear','bow','blunt','sword2'], fb: 'sword1' },
    '\u7537\u5996\u7cbe':     { w: ['unarmed','bow','dagger','sword1','blunt','spear'], fb: 'sword1' },
    '\u5973\u5996\u7cbe':     { w: ['unarmed','bow','dagger','sword1','blunt','spear'], fb: 'sword1' },
    '\u7537\u6cd5\u5e2b':     { w: ['unarmed','dagger','sword1','wand','bow','spear','blunt'], fb: 'wand' },
    '\u5973\u6cd5\u5e2b':     { w: ['unarmed','dagger','sword1','wand','bow','spear','blunt'], fb: 'wand' },
    '\u7537\u9ed1\u6697\u5996\u7cbe': { w: ['unarmed','dagger','sword1','bow','dual','claw','blunt'], fb: 'dagger' },
    '\u5973\u9ed1\u6697\u5996\u7cbe': { w: ['unarmed','dagger','sword1','bow','dual','claw','blunt'], fb: 'dagger' },
    '\u7537\u9f8d\u9a0e\u58eb':   { w: ['unarmed','sword1','sword2','blunt','chainsword','spear'], fb: 'sword1' },
    '\u5973\u9f8d\u9a0e\u58eb':   { w: ['unarmed','sword1','sword2','blunt','chainsword','spear'], fb: 'sword1' },
    '\u7537\u5e7b\u8853\u58eb':   { w: ['unarmed','blunt','wand','bow','qigu'], fb: 'wand' },
    '\u5973\u5e7b\u8853\u58eb':   { w: ['unarmed','blunt','wand','bow','qigu'], fb: 'wand' },
    '\u7537\u6230\u58eb':     { w: ['unarmed','blunt','spear','dblunt'], fb: 'blunt' },
    '\u5973\u6230\u58eb':     { w: ['unarmed','blunt','spear','dblunt'], fb: 'blunt' }
};





const CLASS_ANIM_8DIR = new Set(['\u7537\u9a0e\u58eb', '\u5973\u9a0e\u58eb', '\u7537\u5996\u7cbe', '\u5973\u5996\u7cbe', '\u738b\u5b50', '\u516c\u4e3b', '\u7537\u6cd5\u5e2b', '\u5973\u6cd5\u5e2b', '\u7537\u9ed1\u6697\u5996\u7cbe', '\u5973\u9ed1\u6697\u5996\u7cbe', '\u7537\u9f8d\u9a0e\u58eb', '\u5973\u9f8d\u9a0e\u58eb', '\u7537\u5e7b\u8853\u58eb', '\u5973\u5e7b\u8853\u58eb', '\u7537\u6230\u58eb', '\u5973\u6230\u58eb']);   
const ANIM_DIR_SFX8 = ['2', 'F', '', 'd3', 'd4', 'd5', 'd6', 'd7'];
const ANIM_DIR_SFX3 = ['2', 'F', '', '', '', '', '2', '2'];
function _animDirSfx(dir, eight) { let t = eight ? ANIM_DIR_SFX8 : ANIM_DIR_SFX3; let d = t[((dir | 0) % 8 + 8) % 8]; return d == null ? '' : d; }


function _classFacing8(who, el) {
    let cur = (who && who._faceD != null) ? who._faceD : 2;
    try {
        let tgtUid = who && who._faceTgtUid;
        if (tgtUid == null) return cur;
        const field=window.GiranCombat?.field;
        if(field?.ready()){
            const self=field.point(who),other=field.point(mapState.mobs.find(m=>m&&m.uid===tgtUid));
            if(self&&other){
                const a=field.terrain.project(self.fx,self.fy),b=field.terrain.project(other.fx,other.fy);
                if(a[0]!==b[0]||a[1]!==b[1])who._faceD=_vec2dir(b[0]-a[0],b[1]-a[1]);
                return who._faceD??cur;
            }
        }
        let tr = (typeof _vfxSlotRect === 'function') ? _vfxSlotRect(tgtUid) : null;   
        if (!tr || !tr.width) return cur;
        let er = _elRectCached(el);
        if (!er || !er.width) return cur;
        let dx = (tr.left + tr.width / 2) - (er.left + er.width / 2);
        let dy = (tr.top + tr.height / 2) - (er.top + er.height / 2);
        if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return cur;
        let d = _vec2dir(dx, dy);
        who._faceD = d; return d;
    } catch (e) { return cur; }
}
function _classAnimWpnKey(p, set) {   
    let w = p && p.eq && p.eq.wpn;
    if (!w || !w.id) return 'unarmed';
    if (p.cls === 'warrior' && p.eq.offwpn && set.w.indexOf('dblunt') >= 0) return 'dblunt';   
    let _di = (typeof DB !== 'undefined' && DB.items) ? DB.items[w.id] : null;
    if (_di && _di.animFam && set.w.indexOf(_di.animFam) >= 0) return _di.animFam;   
    let fam = (typeof atkSpdFamily === 'function') ? atkSpdFamily(w.id) : null;
    if (!fam) return 'unarmed';   
    let k = CLASS_ANIM_WPN_KEY[fam] || null;
    return (k && set.w.indexOf(k) >= 0) ? k : set.fb;   
}
function _classForm(p, allyGrp, morphPfx) {   
    let av = p ? p.avatar : null;
    if (!av || (!morphPfx && !CLASS_BATTLE_ANIM.has(av))) return null;
    let set = morphPfx ? TRUE_SHANNA_ANIM_SETS[av] : CLASS_ANIM_SETS[av]; if (!set) return null;
    let wk = _classAnimWpnKey(p, set);
    let fname = (morphPfx || '') + av;
    
    
    if (morphPfx || CLASS_ANIM_8DIR.has(av)) {
        let folder = fname + _animDirSfx((p && p._faceD != null) ? p._faceD : 2, true);
        return { key: 'class:' + folder + ':' + wk, domKey: 'class:' + fname + ':' + wk, base: 'assets/classanim/' + encodeURIComponent(folder) + '/', wpn: wk };
    }
    let folder = allyGrp ? fname + '2' : fname;
    return { key: 'class:' + folder + ':' + wk, domKey: 'class:' + folder + ':' + wk, base: 'assets/classanim/' + encodeURIComponent(folder) + '/', wpn: wk };
}
function _actorBattleForm(actor, allyGrp) {   
    
    let _pf = actor && (actor._setPoly || ((actor.buffs && actor.buffs.poly > 0 && actor.poly) ? actor.poly : null));
    if (_pf && _pf.classMorph && actor.avatar && TRUE_SHANNA_ANIM_SETS[actor.avatar]) {
        let cf = _classForm(actor, !!allyGrp, _pf.n);
        if (cf) return cf;
    }
    let m = _actorMorphName(actor);
    if (m) {
        if (MORPH_ANIM_3DIR.has(m)) {   
            let folder = m + _animDirSfx((actor && actor._faceD != null) ? actor._faceD : 2, false);
            return { key: 'morph:' + folder, domKey: 'morph:' + m, base: 'assets/morphanim/' + encodeURIComponent(folder) + '/', wpn: null };
        }
        return { key: 'morph:' + m, domKey: 'morph:' + m, base: 'assets/morphanim/' + encodeURIComponent(m) + '/', wpn: null };
    }
    return _classForm(actor, !!allyGrp);
}
function _playerBattleForm() {
    const who = (typeof player !== 'undefined') ? player : null;
    const form = _actorBattleForm(who, false);
    return window.__dimMapForm ? window.__dimMapForm(form, who, false) : form;
}
let _morphBattleCache = {};   
function _battleSpriteProbe(form) {
    const out={shadow:{},weapon:{}};
    
    function sequence(target,key,prefix,minimum,fallback){
        let active=false,finished=false,value=null;
        Object.defineProperty(target,key,{configurable:true,enumerable:true,get(){
            if(!active){
                active=true;
                _probeFramesWin(i=>form.base+prefix+i+'.png',MOB_ANIM_MAX_FRAMES,minimum,frames=>{
                    value=frames;finished=true;
                    if(frames || !fallback)Object.defineProperty(target,key,{enumerable:true,value:frames});
                },key==='idle' && target===out?'measure':true);
            }
            return value||(finished&&fallback?fallback():null);
        }});
    }
    for(const act of ['idle','walk','attack','skill','hurt','death']){
        const prefix=(form.wpn&&act!=='skill'&&act!=='death'?form.wpn+'_':'')+act;
        sequence(out,act,prefix+'_',act==='hurt'?1:2);
        sequence(out.shadow,act,prefix+'_s_',1);
        if(!form.wpn)sequence(out.weapon,act,prefix+'_w_',1);
    }
    if(form.wpn){
        sequence(out,'wskill',form.wpn+'_skill_',2,form.wpn==='bow'?()=>out.attack:null);
        sequence(out.shadow,'wskill',form.wpn+'_skill_s_',1,form.wpn==='bow'?()=>out.shadow.attack:null);
    }
    _morphBattleCache[form.key]=out;
    void out.idle;
}
function _actorMorphName(actor) {   
    if (!actor) return null;
    let f = actor._setPoly || ((actor.buffs && actor.buffs.poly > 0 && actor.poly) ? actor.poly : null);
    if (!f || !f.n) return null;
    if (f.keepClassAppearance) return null;   
    let n = MORPH_BATTLE_ALIAS[f.n] || f.n;
    return MORPH_BATTLE_ANIM.has(n) ? n : null;
}
function _playerMorphName() {
    return _actorMorphName((typeof player !== 'undefined') ? player : null);
}
let _pmState = { act: null, t: 0, prevHp: null, name: null, el: null, imgs: null };

function _pmCasterRect() {
    try {
        let I = _pmState && _pmState.imgs;
        if (!I || !I.bd || !_pmState.el || !_pmState.el.isConnected) return null;
        let r = _elRectCached(I.bd);
        return (r && r.width > 0 && r.height > 0) ? Object.assign({}, r) : null;
    } catch (e) { return null; }
}

const _PM_PRIO = { death: 5, hurt: 4, skill: 3, attack: 2, idle: 1 };
function _pmCurActivePrio() {   
    let st = _pmState;
    if (!st.act || st.act === 'idle') return 0;
    if (st.act === 'death') return _PM_PRIO.death;   
    let form = _playerBattleForm(); let a = form && _morphBattleCache[form.key];
    if (!a || a === 'probing') return 0;
    let seq = (st.act === 'skill' && !st.skGen && a.wskill) ? a.wskill : a[st.act];
    if (!seq || !seq.length) return 0;
    let fms = (st.act === 'attack') ? _atkFrameMs((player.d && player.d.aspd) || 0, seq.length)
        : (st.act === 'skill') ? _skillFrameMs(seq.length) : (1000 / MOB_ANIM_FPS);
    return ((Date.now() - st.t) < seq.length * fms) ? (_PM_PRIO[st.act] || 0) : 0;   
}
function _playerMorphTrigger(k, skId) {   
    let form = _playerBattleForm(); if (!form) return;
    let st = _pmState;
    if (st.act === 'death') return;   
    let newP = _PM_PRIO[k] || 0, curP = _pmCurActivePrio();   
    if (newP < curP) { if (k === 'attack') st.pendAtk = true; return; }   
    if (k === 'skill') st.skGen = (skId === 'sk_warrior_roar');   
    st.act = k; st.t = Date.now(); st.pendAtk = false;   
}
function _playerMorphRemove() {
    if (_pmState.el) { try { _pmState.el.remove(); } catch (e) {} }
    _pmState.el = null; _pmState.imgs = null; _pmState.act = null; _pmState.name = null; _pmState.prevHp = null; _pmState.pendAtk = false;
}
function _playerCastleCrownOn() {
    try {
        if (typeof siegeVictoryActive !== 'function' || !siegeVictoryActive()) return false;
        return !!(player && (player.cls === 'royal' || player.avatar === '\u738b\u5b50' || player.avatar === '\u516c\u4e3b'));
    } catch (e) { return false; }
}




const PM_CROWN_ANCHOR = {
    '\u738b\u5b502:blunt':[92,92],'\u738b\u5b502:bow':[90,92],'\u738b\u5b502:dagger':[90,92],'\u738b\u5b502:spear':[89,91],'\u738b\u5b502:sword1':[92,92],'\u738b\u5b502:sword2':[94,94],'\u738b\u5b502:unarmed':[91,95],
    '\u738b\u5b50F:blunt':[88,92],'\u738b\u5b50F:bow':[85,93],'\u738b\u5b50F:dagger':[84,93],'\u738b\u5b50F:spear':[85,93],'\u738b\u5b50F:sword1':[89,93],'\u738b\u5b50F:sword2':[93,92],'\u738b\u5b50F:unarmed':[89,95],
    '\u738b\u5b50:blunt':[85,94],'\u738b\u5b50:bow':[84,95],'\u738b\u5b50:dagger':[83,95],'\u738b\u5b50:spear':[86,95],'\u738b\u5b50:sword1':[86,94],'\u738b\u5b50:sword2':[82,94],'\u738b\u5b50:unarmed':[90,95],
    '\u738b\u5b50d3:blunt':[88,95],'\u738b\u5b50d3:bow':[87,97],'\u738b\u5b50d3:dagger':[87,97],'\u738b\u5b50d3:spear':[87,97],'\u738b\u5b50d3:sword1':[88,95],'\u738b\u5b50d3:sword2':[81,101],'\u738b\u5b50d3:unarmed':[90,96],
    '\u738b\u5b50d4:blunt':[91,96],'\u738b\u5b50d4:bow':[92,98],'\u738b\u5b50d4:dagger':[93,98],'\u738b\u5b50d4:spear':[91,98],'\u738b\u5b50d4:sword1':[91,96],'\u738b\u5b50d4:sword2':[90,97],'\u738b\u5b50d4:unarmed':[91,95],
    '\u738b\u5b50d5:blunt':[93,96],'\u738b\u5b50d5:bow':[95,96],'\u738b\u5b50d5:dagger':[96,96],'\u738b\u5b50d5:spear':[95,96],'\u738b\u5b50d5:sword1':[92,95],'\u738b\u5b50d5:sword2':[96,100],'\u738b\u5b50d5:unarmed':[91,95],
    '\u738b\u5b50d6:blunt':[94,95],'\u738b\u5b50d6:bow':[97,94],'\u738b\u5b50d6:dagger':[97,94],'\u738b\u5b50d6:spear':[98,94],'\u738b\u5b50d6:sword1':[94,94],'\u738b\u5b50d6:sword2':[94,95],'\u738b\u5b50d6:unarmed':[90,96],
    '\u738b\u5b50d7:blunt':[94,94],'\u738b\u5b50d7:bow':[96,92],'\u738b\u5b50d7:dagger':[96,92],'\u738b\u5b50d7:spear':[96,92],'\u738b\u5b50d7:sword1':[94,93],'\u738b\u5b50d7:sword2':[94,95],'\u738b\u5b50d7:unarmed':[90,95],
    '\u516c\u4e3b2:blunt':[80,94],'\u516c\u4e3b2:bow':[80,94],'\u516c\u4e3b2:dagger':[80,94],'\u516c\u4e3b2:spear':[80,94],'\u516c\u4e3b2:sword1':[80,94],'\u516c\u4e3b2:sword2':[80,94],'\u516c\u4e3b2:unarmed':[79,94],
    '\u516c\u4e3bF:blunt':[80,90],'\u516c\u4e3bF:bow':[81,91],'\u516c\u4e3bF:dagger':[80,90],'\u516c\u4e3bF:spear':[80,90],'\u516c\u4e3bF:sword1':[80,90],'\u516c\u4e3bF:sword2':[80,90],'\u516c\u4e3bF:unarmed':[79,92],
    '\u516c\u4e3b:blunt':[79,92],'\u516c\u4e3b:bow':[80,92],'\u516c\u4e3b:dagger':[79,92],'\u516c\u4e3b:spear':[76,92],'\u516c\u4e3b:sword1':[79,92],'\u516c\u4e3b:sword2':[79,92],'\u516c\u4e3b:unarmed':[78,93],
    '\u516c\u4e3bd3:blunt':[77,91],'\u516c\u4e3bd3:bow':[77,91],'\u516c\u4e3bd3:dagger':[77,91],'\u516c\u4e3bd3:spear':[74,91],'\u516c\u4e3bd3:sword1':[77,91],'\u516c\u4e3bd3:sword2':[78,91],'\u516c\u4e3bd3:unarmed':[78,92],
    '\u516c\u4e3bd4:blunt':[75,91],'\u516c\u4e3bd4:bow':[74,91],'\u516c\u4e3bd4:dagger':[75,91],'\u516c\u4e3bd4:spear':[75,91],'\u516c\u4e3bd4:sword1':[75,91],'\u516c\u4e3bd4:sword2':[75,91],'\u516c\u4e3bd4:unarmed':[76,92],
    '\u516c\u4e3bd5:blunt':[75,90],'\u516c\u4e3bd5:bow':[73,90],'\u516c\u4e3bd5:dagger':[75,90],'\u516c\u4e3bd5:spear':[78,92],'\u516c\u4e3bd5:sword1':[75,90],'\u516c\u4e3bd5:sword2':[75,90],'\u516c\u4e3bd5:unarmed':[76,91],
    '\u516c\u4e3bd6:blunt':[75,93],'\u516c\u4e3bd6:bow':[76,93],'\u516c\u4e3bd6:dagger':[75,93],'\u516c\u4e3bd6:spear':[76,93],'\u516c\u4e3bd6:sword1':[75,93],'\u516c\u4e3bd6:sword2':[75,93],'\u516c\u4e3bd6:unarmed':[76,93],
    '\u516c\u4e3bd7:blunt':[77,94],'\u516c\u4e3bd7:bow':[78,94],'\u516c\u4e3bd7:dagger':[77,94],'\u516c\u4e3bd7:spear':[77,94],'\u516c\u4e3bd7:sword1':[77,94],'\u516c\u4e3bd7:sword2':[77,94],'\u516c\u4e3bd7:unarmed':[77,94],
    '\u771f\u590f\u7d0d\u738b\u5b502:blunt':[122,118],'\u771f\u590f\u7d0d\u738b\u5b502:bow':[121,117],'\u771f\u590f\u7d0d\u738b\u5b502:dagger':[121,117],'\u771f\u590f\u7d0d\u738b\u5b502:spear':[120,116],'\u771f\u590f\u7d0d\u738b\u5b502:sword1':[122,118],'\u771f\u590f\u7d0d\u738b\u5b502:sword2':[124,121],'\u771f\u590f\u7d0d\u738b\u5b502:unarmed':[122,118],
    '\u771f\u590f\u7d0d\u738b\u5b50F:blunt':[123,118],'\u771f\u590f\u7d0d\u738b\u5b50F:bow':[119,118],'\u771f\u590f\u7d0d\u738b\u5b50F:dagger':[119,119],'\u771f\u590f\u7d0d\u738b\u5b50F:spear':[119,117],'\u771f\u590f\u7d0d\u738b\u5b50F:sword1':[123,118],'\u771f\u590f\u7d0d\u738b\u5b50F:sword2':[123,119],'\u771f\u590f\u7d0d\u738b\u5b50F:unarmed':[123,118],
    '\u771f\u590f\u7d0d\u738b\u5b50:blunt':[121,119],'\u771f\u590f\u7d0d\u738b\u5b50:bow':[119,120],'\u771f\u590f\u7d0d\u738b\u5b50:dagger':[118,120],'\u771f\u590f\u7d0d\u738b\u5b50:spear':[120,119],'\u771f\u590f\u7d0d\u738b\u5b50:sword1':[122,119],'\u771f\u590f\u7d0d\u738b\u5b50:sword2':[111,121],'\u771f\u590f\u7d0d\u738b\u5b50:unarmed':[122,119],
    '\u771f\u590f\u7d0d\u738b\u5b50d3:blunt':[123,118],'\u771f\u590f\u7d0d\u738b\u5b50d3:bow':[124,120],'\u771f\u590f\u7d0d\u738b\u5b50d3:dagger':[123,120],'\u771f\u590f\u7d0d\u738b\u5b50d3:spear':[122,121],'\u771f\u590f\u7d0d\u738b\u5b50d3:sword1':[123,118],'\u771f\u590f\u7d0d\u738b\u5b50d3:sword2':[107,131],'\u771f\u590f\u7d0d\u738b\u5b50d3:unarmed':[123,118],
    '\u771f\u590f\u7d0d\u738b\u5b50d4:blunt':[125,117],'\u771f\u590f\u7d0d\u738b\u5b50d4:bow':[127,119],'\u771f\u590f\u7d0d\u738b\u5b50d4:dagger':[128,119],'\u771f\u590f\u7d0d\u738b\u5b50d4:spear':[127,120],'\u771f\u590f\u7d0d\u738b\u5b50d4:sword1':[124,117],'\u771f\u590f\u7d0d\u738b\u5b50d4:sword2':[123,134],'\u771f\u590f\u7d0d\u738b\u5b50d4:unarmed':[124,117],
    '\u771f\u590f\u7d0d\u738b\u5b50d5:blunt':[126,116],'\u771f\u590f\u7d0d\u738b\u5b50d5:bow':[129,117],'\u771f\u590f\u7d0d\u738b\u5b50d5:dagger':[130,117],'\u771f\u590f\u7d0d\u738b\u5b50d5:spear':[130,117],'\u771f\u590f\u7d0d\u738b\u5b50d5:sword1':[126,116],'\u771f\u590f\u7d0d\u738b\u5b50d5:sword2':[135,128],'\u771f\u590f\u7d0d\u738b\u5b50d5:unarmed':[126,116],
    '\u771f\u590f\u7d0d\u738b\u5b50d6:blunt':[125,116],'\u771f\u590f\u7d0d\u738b\u5b50d6:bow':[126,116],'\u771f\u590f\u7d0d\u738b\u5b50d6:dagger':[127,116],'\u771f\u590f\u7d0d\u738b\u5b50d6:spear':[128,116],'\u771f\u590f\u7d0d\u738b\u5b50d6:sword1':[125,116],'\u771f\u590f\u7d0d\u738b\u5b50d6:sword2':[126,119],'\u771f\u590f\u7d0d\u738b\u5b50d6:unarmed':[125,116],
    '\u771f\u590f\u7d0d\u738b\u5b50d7:blunt':[123,118],'\u771f\u590f\u7d0d\u738b\u5b50d7:bow':[123,116],'\u771f\u590f\u7d0d\u738b\u5b50d7:dagger':[122,116],'\u771f\u590f\u7d0d\u738b\u5b50d7:spear':[125,115],'\u771f\u590f\u7d0d\u738b\u5b50d7:sword1':[122,117],'\u771f\u590f\u7d0d\u738b\u5b50d7:sword2':[123,122],'\u771f\u590f\u7d0d\u738b\u5b50d7:unarmed':[122,117],
    '\u771f\u590f\u7d0d\u516c\u4e3b2:blunt':[88,92],'\u771f\u590f\u7d0d\u516c\u4e3b2:bow':[88,92],'\u771f\u590f\u7d0d\u516c\u4e3b2:dagger':[88,92],'\u771f\u590f\u7d0d\u516c\u4e3b2:spear':[83,92],'\u771f\u590f\u7d0d\u516c\u4e3b2:sword1':[88,92],'\u771f\u590f\u7d0d\u516c\u4e3b2:sword2':[87,92],'\u771f\u590f\u7d0d\u516c\u4e3b2:unarmed':[88,92],
    '\u771f\u590f\u7d0d\u516c\u4e3bF:blunt':[85,91],'\u771f\u590f\u7d0d\u516c\u4e3bF:bow':[84,90],'\u771f\u590f\u7d0d\u516c\u4e3bF:dagger':[85,91],'\u771f\u590f\u7d0d\u516c\u4e3bF:spear':[86,91],'\u771f\u590f\u7d0d\u516c\u4e3bF:sword1':[85,91],'\u771f\u590f\u7d0d\u516c\u4e3bF:sword2':[86,91],'\u771f\u590f\u7d0d\u516c\u4e3bF:unarmed':[85,91],
    '\u771f\u590f\u7d0d\u516c\u4e3b:blunt':[83,92],'\u771f\u590f\u7d0d\u516c\u4e3b:bow':[82,91],'\u771f\u590f\u7d0d\u516c\u4e3b:dagger':[83,92],'\u771f\u590f\u7d0d\u516c\u4e3b:spear':[88,92],'\u771f\u590f\u7d0d\u516c\u4e3b:sword1':[83,92],'\u771f\u590f\u7d0d\u516c\u4e3b:sword2':[84,92],'\u771f\u590f\u7d0d\u516c\u4e3b:unarmed':[83,92],
    '\u771f\u590f\u7d0d\u516c\u4e3bd3:blunt':[84,93],'\u771f\u590f\u7d0d\u516c\u4e3bd3:bow':[83,93],'\u771f\u590f\u7d0d\u516c\u4e3bd3:dagger':[84,93],'\u771f\u590f\u7d0d\u516c\u4e3bd3:spear':[83,93],'\u771f\u590f\u7d0d\u516c\u4e3bd3:sword1':[84,93],'\u771f\u590f\u7d0d\u516c\u4e3bd3:sword2':[83,93],'\u771f\u590f\u7d0d\u516c\u4e3bd3:unarmed':[84,93],
    '\u771f\u590f\u7d0d\u516c\u4e3bd4:blunt':[84,93],'\u771f\u590f\u7d0d\u516c\u4e3bd4:bow':[84,93],'\u771f\u590f\u7d0d\u516c\u4e3bd4:dagger':[84,93],'\u771f\u590f\u7d0d\u516c\u4e3bd4:spear':[84,93],'\u771f\u590f\u7d0d\u516c\u4e3bd4:sword1':[84,93],'\u771f\u590f\u7d0d\u516c\u4e3bd4:sword2':[84,93],'\u771f\u590f\u7d0d\u516c\u4e3bd4:unarmed':[84,93],
    '\u771f\u590f\u7d0d\u516c\u4e3bd5:blunt':[85,93],'\u771f\u590f\u7d0d\u516c\u4e3bd5:bow':[85,93],'\u771f\u590f\u7d0d\u516c\u4e3bd5:dagger':[86,93],'\u771f\u590f\u7d0d\u516c\u4e3bd5:spear':[86,92],'\u771f\u590f\u7d0d\u516c\u4e3bd5:sword1':[85,93],'\u771f\u590f\u7d0d\u516c\u4e3bd5:sword2':[86,92],'\u771f\u590f\u7d0d\u516c\u4e3bd5:unarmed':[85,93],
    '\u771f\u590f\u7d0d\u516c\u4e3bd6:blunt':[87,92],'\u771f\u590f\u7d0d\u516c\u4e3bd6:bow':[89,93],'\u771f\u590f\u7d0d\u516c\u4e3bd6:dagger':[87,92],'\u771f\u590f\u7d0d\u516c\u4e3bd6:spear':[87,93],'\u771f\u590f\u7d0d\u516c\u4e3bd6:sword1':[87,92],'\u771f\u590f\u7d0d\u516c\u4e3bd6:sword2':[87,93],'\u771f\u590f\u7d0d\u516c\u4e3bd6:unarmed':[87,92],
    '\u771f\u590f\u7d0d\u516c\u4e3bd7:blunt':[87,93],'\u771f\u590f\u7d0d\u516c\u4e3bd7:bow':[88,93],'\u771f\u590f\u7d0d\u516c\u4e3bd7:dagger':[87,93],'\u771f\u590f\u7d0d\u516c\u4e3bd7:spear':[89,92],'\u771f\u590f\u7d0d\u516c\u4e3bd7:sword1':[87,93],'\u771f\u590f\u7d0d\u516c\u4e3bd7:sword2':[89,92],'\u771f\u590f\u7d0d\u516c\u4e3bd7:unarmed':[87,93],
    '\u4e9e\u529b\u5b89':[94,94],'\u4e9e\u529b\u5b892':[45,96],'\u4e9e\u529b\u5b89F':[94,94],'\u4eba\u5f62\u6bad\u5c4d':[72,91],'\u4eba\u5f62\u6bad\u5c4d2':[65,87],'\u4eba\u5f62\u6bad\u5c4dF':[69,90],'\u4f8f\u5112':[57,73],'\u4f8f\u51122':[52,76],
    '\u4f8f\u5112F':[55,73],'\u514b\u7279':[95,91],'\u514b\u72792':[95,88],'\u514b\u7279F':[93,92],'\u5361\u53f8\u7279\u738b':[82,47],'\u5361\u53f8\u7279\u738b2':[69,46],'\u5361\u53f8\u7279\u738bF':[75,49],'\u5361\u58eb\u67cf':[93,92],
    '\u5361\u58eb\u67cf2':[55,97],'\u5361\u58eb\u67cfF':[75,95],'\u53cd\u738b\u80af\u6069':[68,84],'\u53cd\u738b\u80af\u60692':[72,84],'\u53cd\u738b\u80af\u6069F':[68,83],'\u53f2\u5df4\u6258':[98,83],'\u53f2\u5df4\u62582':[92,84],'\u53f2\u5df4\u6258F':[92,77],
    '\u5438\u8840\u9b3c':[40,76],'\u5438\u8840\u9b3c2':[43,76],'\u5438\u8840\u9b3cF':[43,76],'\u54e5\u5e03\u6797':[57,63],'\u54e5\u5e03\u67972':[51,63],'\u54e5\u5e03\u6797F':[52,66],'\u5730\u9748':[49,63],'\u5730\u97482':[44,63],
    '\u5730\u9748F':[47,63],'\u591a\u7f85':[98,86],'\u591a\u7f852':[95,88],'\u591a\u7f85F':[97,87],'\u5996\u9b54':[63,80],'\u5996\u9b542':[56,82],'\u5996\u9b54F':[58,82],'\u5996\u9b54\u5de1\u5b88':[62,98],
    '\u5996\u9b54\u5de1\u5b882':[53,98],'\u5996\u9b54\u5de1\u5b88F':[56,99],'\u5996\u9b54\u5f13\u7bad\u624b':[69,82],'\u5996\u9b54\u5f13\u7bad\u624b2':[68,79],'\u5996\u9b54\u5f13\u7bad\u624bF':[67,80],'\u5996\u9b54\u9b25\u58eb':[56,72],'\u5996\u9b54\u9b25\u58eb2':[54,71],'\u5996\u9b54\u9b25\u58ebF':[53,67],
    '\u5c0f\u60e1\u9b54':[64,79],'\u5c0f\u60e1\u9b542':[79,80],'\u5c0f\u60e1\u9b54F':[72,78],'\u5de8\u4eba':[80,110],'\u5de8\u4eba2':[88,110],'\u5de8\u4ebaF':[87,111],'\u5de8\u5927\u725b\u4eba':[100,147],'\u5de8\u5927\u725b\u4eba2':[104,156],
    '\u5de8\u5927\u725b\u4ebaF':[113,153],'\u5df4\u5217\u65af':[79,121],'\u5df4\u5217\u65af2':[76,120],'\u5df4\u5217\u65afF':[79,119],'\u5df4\u571f\u745f':[93,92],'\u5df4\u571f\u745f2':[55,97],'\u5df4\u571f\u745fF':[75,95],'\u5df4\u98a8\u7279':[107,141],
    '\u5df4\u98a8\u72792':[105,141],'\u5df4\u98a8\u7279F':[106,139],'\u601d\u514b\u5df4':[73,114],'\u601d\u514b\u5df42':[96,112],'\u601d\u514b\u5df4F':[80,110],'\u601d\u514b\u5df4\u5973\u7687':[73,115],'\u601d\u514b\u5df4\u5973\u76872':[96,113],'\u601d\u514b\u5df4\u5973\u7687F':[80,111],
    '\u60e1\u9b54':[78,109],'\u60e1\u9b542':[109,108],'\u60e1\u9b54F':[94,104],'\u66b4\u8d70\u5154':[41,29],'\u66b4\u8d70\u51542':[40,29],'\u66b4\u8d70\u5154F':[41,29],'\u679c\u51cd\u602a':[67,80],'\u679c\u51cd\u602a2':[67,81],
    '\u679c\u51cd\u602aF':[67,78],'\u683c\u5229\u82ac':[82,72],'\u683c\u5229\u82ac2':[76,72],'\u683c\u5229\u82acF':[79,72],'\u6b50\u5409':[94,140],'\u6b50\u54092':[99,140],'\u6b50\u5409F':[96,141],'\u6b50\u59c6\u6c11\u5175':[70,53],
    '\u6b50\u59c6\u6c11\u51752':[65,53],'\u6b50\u59c6\u6c11\u5175F':[67,54],'\u6b7b\u4ea1':[80,133],'\u6b7b\u4ea12':[64,123],'\u6b7b\u4ea1F':[77,129],'\u6b7b\u4ea1\u9a0e\u58eb':[100,113],'\u6b7b\u4ea1\u9a0e\u58eb2':[90,115],'\u6b7b\u4ea1\u9a0e\u58ebF':[96,115],
    '\u708e\u9b54':[102,138],'\u708e\u9b542':[156,139],'\u708e\u9b54F':[129,136],'\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58eb':[101,112],'\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58eb2':[90,114],'\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58ebF':[95,115],'\u72fc\u4eba':[95,112],'\u72fc\u4eba2':[96,111],
    '\u72fc\u4ebaF':[96,112],'\u7368\u773c\u5de8\u4eba':[101,109],'\u7368\u773c\u5de8\u4eba2':[111,109],'\u7368\u773c\u5de8\u4ebaF':[107,108],'\u7518\u5730\u5996\u9b54':[59,98],'\u7518\u5730\u5996\u9b542':[59,98],'\u7518\u5730\u5996\u9b54F':[59,98],'\u767d\u91d1\u5de1\u5b88':[65,109],
    '\u767d\u91d1\u5de1\u5b882':[69,110],'\u767d\u91d1\u5de1\u5b88F':[66,110],'\u767d\u91d1\u6cd5\u5e2b':[63,100],'\u767d\u91d1\u6cd5\u5e2b2':[69,98],'\u767d\u91d1\u6cd5\u5e2bF':[63,98],'\u767d\u91d1\u9a0e\u58eb':[91,114],'\u767d\u91d1\u9a0e\u58eb2':[85,113],'\u767d\u91d1\u9a0e\u58ebF':[87,115],
    '\u771f\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af':[101,112],'\u771f\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af2':[90,114],'\u771f\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65afF':[95,115],'\u77f3\u982d\u9ad8\u5d19':[77,93],'\u77f3\u982d\u9ad8\u5d192':[74,93],'\u77f3\u982d\u9ad8\u5d19F':[76,89],'\u7d19\u4eba':[58,72],'\u7d19\u4eba2':[54,73],
    '\u7d19\u4ebaF':[56,77],'\u7f85\u5b5a\u5996\u9b54':[60,98],'\u7f85\u5b5a\u5996\u9b542':[50,98],'\u7f85\u5b5a\u5996\u9b54F':[56,99],'\u827e\u8389\u7d72':[92,114],'\u827e\u8389\u7d722':[92,115],'\u827e\u8389\u7d72F':[92,114],'\u8389\u7d72\u5b89':[97,108],
    '\u8389\u7d72\u5b892':[101,108],'\u8389\u7d72\u5b89F':[98,106],'\u840a\u80af':[95,112],'\u840a\u80af2':[96,111],'\u840a\u80afF':[96,112],'\u897f\u746a':[93,92],'\u897f\u746a2':[55,97],'\u897f\u746aF':[75,95],
    '\u8cfd\u5c3c\u65af':[73,114],'\u8cfd\u5c3c\u65af2':[77,114],'\u8cfd\u5c3c\u65afF':[75,113],'\u90a3\u9b6f\u52a0\u5996\u9b54':[94,105],'\u90a3\u9b6f\u52a0\u5996\u9b542':[78,118],'\u90a3\u9b6f\u52a0\u5996\u9b54F':[96,114],'\u90fd\u9054\u746a\u62c9\u5996\u9b54':[94,105],'\u90fd\u9054\u746a\u62c9\u5996\u9b542':[78,118],
    '\u90fd\u9054\u746a\u62c9\u5996\u9b54F':[96,114],'\u91cd\u88dd\u6b50\u59c6':[117,122],'\u91cd\u88dd\u6b50\u59c62':[109,125],'\u91cd\u88dd\u6b50\u59c6F':[114,125],'\u9280\u5149\u5de1\u5b88':[62,103],'\u9280\u5149\u5de1\u5b882':[66,104],'\u9280\u5149\u5de1\u5b88F':[63,104],'\u9280\u5149\u6cd5\u5e2b':[64,97],
    '\u9280\u5149\u6cd5\u5e2b2':[69,95],'\u9280\u5149\u6cd5\u5e2bF':[65,94],'\u9280\u5149\u9a0e\u58eb':[68,96],'\u9280\u5149\u9a0e\u58eb2':[66,96],'\u9280\u5149\u9a0e\u58ebF':[67,95],'\u9577\u8001':[78,88],'\u9577\u80012':[45,87],'\u9577\u8001F':[69,68],
    '\u963f\u5410\u5df4\u5996\u9b54':[60,98],'\u963f\u5410\u5df4\u5996\u9b542':[50,98],'\u963f\u5410\u5df4\u5996\u9b54F':[56,99],'\u963f\u9b6f\u5df4':[88,122],'\u963f\u9b6f\u5df42':[84,125],'\u963f\u9b6f\u5df4F':[87,124],'\u96ea\u602a':[67,81],'\u96ea\u602a2':[67,81],
    '\u96ea\u602aF':[67,82],'\u98df\u4eba\u5996\u7cbe':[93,118],'\u98df\u4eba\u5996\u7cbe2':[90,118],'\u98df\u4eba\u5996\u7cbeF':[92,119],'\u98df\u4eba\u5996\u7cbe\u738b':[93,112],'\u98df\u4eba\u5996\u7cbe\u738b2':[90,112],'\u98df\u4eba\u5996\u7cbe\u738bF':[92,111],'\u98df\u5c4d\u9b3c':[72,91],
    '\u98df\u5c4d\u9b3c2':[65,87],'\u98df\u5c4d\u9b3cF':[69,90],'\u99ac\u5eab\u723e':[93,92],'\u99ac\u5eab\u723e2':[55,97],'\u99ac\u5eab\u723eF':[75,95],'\u9a0e\u58eb\u8303\u5fb7':[117,109],'\u9a0e\u58eb\u8303\u5fb72':[114,111],'\u9a0e\u58eb\u8303\u5fb7F':[116,111],
    '\u9ab7\u9acf':[98,83],'\u9ab7\u9acf2':[92,84],'\u9ab7\u9acfF':[92,77],'\u9ab7\u9acf\u5f13\u7bad\u624b':[57,76],'\u9ab7\u9acf\u5f13\u7bad\u624b2':[40,80],'\u9ab7\u9acf\u5f13\u7bad\u624bF':[50,79],'\u9ab7\u9acf\u65a7\u624b':[54,76],'\u9ab7\u9acf\u65a7\u624b2':[40,78],
    '\u9ab7\u9acf\u65a7\u624bF':[48,77],'\u9ab7\u9acf\u69cd\u5175':[68,81],'\u9ab7\u9acf\u69cd\u51752':[67,82],'\u9ab7\u9acf\u69cd\u5175F':[64,82],'\u9ec3\u91d1\u5de1\u5b88':[66,104],'\u9ec3\u91d1\u5de1\u5b882':[70,105],'\u9ec3\u91d1\u5de1\u5b88F':[67,105],'\u9ec3\u91d1\u6cd5\u5e2b':[64,97],
    '\u9ec3\u91d1\u6cd5\u5e2b2':[69,95],'\u9ec3\u91d1\u6cd5\u5e2bF':[65,94],'\u9ec3\u91d1\u9a0e\u58eb':[90,113],'\u9ec3\u91d1\u9a0e\u58eb2':[86,113],'\u9ec3\u91d1\u9a0e\u58ebF':[88,112],'\u9ed1\u6697\u5996\u7cbe\u523a\u5ba2':[64,103],'\u9ed1\u6697\u5996\u7cbe\u523a\u5ba22':[66,103],'\u9ed1\u6697\u5996\u7cbe\u523a\u5ba2F':[65,101],
    '\u9ed1\u6697\u5996\u7cbe\u904b\u9001\u54e1':[70,73],'\u9ed1\u6697\u5996\u7cbe\u904b\u9001\u54e12':[67,71],'\u9ed1\u6697\u5996\u7cbe\u904b\u9001\u54e1F':[68,73],'\u9ed1\u6697\u5de1\u5b88':[62,103],'\u9ed1\u6697\u5de1\u5b882':[66,104],'\u9ed1\u6697\u5de1\u5b88F':[63,104],'\u9ed1\u6697\u6cd5\u5e2b':[59,97],'\u9ed1\u6697\u6cd5\u5e2b2':[65,95],
    '\u9ed1\u6697\u6cd5\u5e2bF':[61,94],'\u9ed1\u6697\u7cbe\u9748':[94,115],'\u9ed1\u6697\u7cbe\u97482':[94,114],'\u9ed1\u6697\u7cbe\u9748F':[93,115],'\u9ed1\u6697\u9a0e\u58eb':[62,93],'\u9ed1\u6697\u9a0e\u58eb2':[59,93],'\u9ed1\u6697\u9a0e\u58ebF':[61,92],'\u9ed1\u9577\u8005':[93,92],
    '\u9ed1\u9577\u80052':[55,97],'\u9ed1\u9577\u8005F':[75,95],'\u9ed1\u9a0e\u58eb':[113,129],'\u9ed1\u9a0e\u58eb2':[104,127],'\u9ed1\u9a0e\u58ebF':[107,129],
};
function _playerBattleCrownApply(crown, form, act) {
    if (!crown) return;
    if (!_playerCastleCrownOn()) { crown.style.visibility = 'hidden'; return; }
    let k = (form && form.key) || '', mk = /^class:([^:]+):([^:]+)$/.exec(k), mm = mk ? null : /^morph:(.+)$/.exec(k);
    let a = mk ? PM_CROWN_ANCHOR[mk[1] + ':' + mk[2]] : (mm && PM_CROWN_ANCHOR[mm[1]]);
    if (!a || act === 'death') { crown.style.visibility = 'hidden'; return; }   
    if (crown.style.visibility === 'hidden') crown.style.visibility = '';
    crown.style.left = a[0] + 'px';
    crown.style.bottom = a[1] + 'px';
}
function _playerMorphYOffset(form) {
    let k = (form && form.key) || '';
    return /^morph:\u840a\u80af(?:F|2)?$/.test(k) ? 18 : 0;
}



function _atkFrameMs(intervalSec, seqLen) {
    let base = 1000 / MOB_ANIM_FPS;   
    if (!(intervalSec > 0) || !(seqLen > 0)) return base;
    return Math.max(45, Math.min(base, intervalSec * 1000 / seqLen));
}


function _skillFrameMs(seqLen, lockTicks) { return _atkFrameMs((lockTicks != null ? lockTicks : ((player && player.d && player.d.castLock) || 12)) / 10, seqLen); }


const PLAYER_BATTLE_WALK = false;




function _playerMoveStep(bv) {
    let st = _pmState;
    if (st.mx == null) { let p0 = _partySpritePos().P; st.mx = parseFloat(p0.x) / 100; st.mb = p0.b; st.wx = null; st.wb = null; st.wt = 0; st.moving = false; }
    if (st.act === 'death') { st.moving = false; return; }
    let hr = _elRectCached(bv); if (!hr.width) return;
    let alive = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead) : [];
    if (alive.length) {
        let tgt = alive.find(m => m.uid === player._faceTgtUid) || alive[0];
        let r = (typeof _vfxSlotRect === 'function') ? _vfxSlotRect(tgt.uid) : null;
        if (r && r.width) {
            let txPx = r.left + r.width / 2 - hr.left;
            let tb = Math.max(2, Math.min(28, (hr.top + hr.height) - (r.top + r.height) + 6));   
            let px = st.mx * hr.width;
            let dx = txPx - px;
            let stopPx = Math.max(50, r.width * 0.35);   
            if (Math.abs(dx) > stopPx) {
                let step = Math.min(Math.abs(dx) - stopPx, hr.width * 0.012);   
                st.mx = (px + Math.sign(dx) * step) / hr.width;
                st.moving = true;
                player._faceD = _vec2dir(dx, -(tb - st.mb));   
            } else st.moving = false;
            st.mb += Math.max(-1.5, Math.min(1.5, tb - st.mb));   
        } else st.moving = false;
        st.wx = null; st.wt = 0;   
    } else {
        
        st.wt = (st.wt || 0) - 1;
        if (st.wt <= 0) {
            if (st.wx == null || Math.random() < 0.5) { st.wx = 0.08 + Math.random() * 0.84; st.wb = 2 + Math.random() * 26; st.wt = 30 + Math.floor(Math.random() * 50); }
            else { st.wx = null; st.wt = 15 + Math.floor(Math.random() * 40); }
        }
        if (st.wx != null) {
            let px = st.mx * hr.width, dx = st.wx * hr.width - px;
            if (Math.abs(dx) > 8 || Math.abs((st.wb || 2) - st.mb) > 2) {
                let step = Math.min(Math.abs(dx), hr.width * 0.0075);   
                let db = (st.wb || 2) - st.mb;
                st.mx = (px + Math.sign(dx) * step) / hr.width;
                st.mb += Math.max(-1, Math.min(1, db));
                st.moving = true;
                player._faceD = _vec2dir(dx, -db);   
            } else { st.wx = null; st.moving = false; player._faceD = 5; }   
        } else { st.moving = false; if (player._faceD !== 5 && Math.random() < 0.1) player._faceD = 5; }
    }
    st.mx = Math.max(0.05, Math.min(0.95, st.mx));
    st.mb = Math.max(2, Math.min(28, st.mb));
}
function _captainMeter(kind) {
    const bar = document.createElement('span');
    bar.className = 'captain-' + kind;
    bar.setAttribute('role', 'meter');
    bar.setAttribute('aria-label', '\u968a\u9577 ' + kind.toUpperCase());
    bar.setAttribute('aria-valuemin', '0');
    const fill = document.createElement('i');
    fill.setAttribute('aria-hidden', 'true');
    bar.append(fill);
    return bar;
}
function _updateCaptainMeter(bar, current, maximum) {
    const max = Math.max(0, Number(maximum) || 0);
    const value = Math.max(0, Math.min(max, Number(current) || 0));
    if (bar.lastValue === value && bar.lastMax === max) return;
    bar.lastValue = value;
    bar.lastMax = max;
    bar.setAttribute('aria-valuemax', String(max));
    bar.setAttribute('aria-valuenow', String(value));
    bar.firstElementChild.style.transform = 'scaleX(' + (max ? value / max : 0) + ')';
}
function _renderCaptainVitals(parent, height, visible = true) {
    let bars = parent.captainVitals;
    if (!_showCaptainVitals || !visible) {
        if (bars) { bars.remove(); parent.captainVitals = null; }
        return;
    }
    if (!bars) {
        bars = document.createElement('span');
        bars.className = 'captain-vitals';
        bars.append(_captainMeter('hp'), _captainMeter('mp'));
        parent.append(bars);
        parent.captainVitals = bars;
    }
    const bottom = Math.round(height) + 2;
    if (bars.lastBottom !== bottom) {
        bars.lastBottom = bottom;
        bars.style.bottom = bottom + 'px';
    }
    _updateCaptainMeter(bars.firstElementChild, player.dead ? 0 : player.hp, player.mhp);
    _updateCaptainMeter(bars.lastElementChild, player.mp, player.mmp);
}
function _playerMorphApply() {   
    let form = _playerBattleForm();
    let bv = document.getElementById('battle-view');
    let inBattle = bv && !bv.classList.contains('hidden') && bv.classList.contains('area-fit');
    if (!form || !inBattle) { if (_pmState.el) _playerMorphRemove(); return; }
    
    if (_teleportFxUntil > Date.now()) { if (_pmState.el) _pmState.el.style.visibility = 'hidden'; return; }
    if (_pmState.el && _pmState.el.style.visibility === 'hidden') _pmState.el.style.visibility = '';
    let a = _morphBattleCache[form.key];
    if (a === undefined) { _battleSpriteProbe(form); return; }
    if (!a || a === 'probing') return;
    if (_pmState.name !== form.domKey) { _playerMorphRemove(); _pmState.name = form.domKey; }   
    
    let hp = player.hp;
    if (_pmState.prevHp != null && hp < _pmState.prevHp && hp > 0) _playerMorphTrigger('hurt');
    _pmState.prevHp = hp;
    
    let _dead = !!player.dead || hp <= 0;
    if (_dead) { if (_pmState.act !== 'death') { _pmState.act = 'death'; _pmState.t = Date.now(); _pmState.pendAtk = false; try { if (typeof playMorphDeathSfx === 'function') playMorphDeathSfx(); } catch (e) {} } }   
    else if (_pmState.act === 'death') _pmState.act = null;
    
    if (!_pmState.el) {
        let el = document.createElement('div');
        el.id = 'player-morph-sprite';
        let sh = document.createElement('img'); sh.className = 'pm-shadow';
        let bd = document.createElement('img'); bd.className = 'pm-body';
        let wp = document.createElement('img'); wp.className = 'pm-weapon';
        let cr = document.createElement('img'); cr.className = 'pm-castle-crown'; cr.src = 'assets/ui/castle-crown.gif?v=v3.6.22'; cr.style.visibility = 'hidden';
        [sh, bd, wp, cr].forEach(i => { i.alt = ''; i.draggable = false; });
        el.append(sh, bd, wp, cr);
        bv.appendChild(el);
        _pmState.el = el; _pmState.imgs = { sh: sh, bd: bd, wp: wp, cr: cr };
        let w = (a.idle && a.idle[0]) ? a.idle[0].naturalWidth : 100;
        el.style.width = w + 'px';
    } else if (_pmState.el.parentElement !== bv) bv.appendChild(_pmState.el);
    
    
    { const _iw = (a.idle && a.idle[0] && a.idle[0].naturalWidth) || 0; if (_iw && _pmState.el._afkW !== _iw) { _pmState.el._afkW = _iw; _pmState.el.style.width = _iw + 'px'; } }
    if (document.documentElement.dataset.playMode === 'dimension' && (_showCaptainVitals || _pmState.el.captainVitals)) {
        const idle = a.idle?.[0];
        
        const height = _showCaptainVitals && idle ? idle.naturalHeight * (1 - _mobImgAnchor(idle).tc) : 60;
        _renderCaptainVitals(_pmState.el, height);
    }
    
    
    if (!bv.classList.contains('dm-map') || !_pmState.el.classList.contains('dm-placed')) {
        let _pw = (a.idle && a.idle[0]) ? a.idle[0].naturalWidth : 100;
        if (PLAYER_BATTLE_WALK) {
            _playerMoveStep(bv);
            if (!_pmState.el._moveTrans) { _pmState.el.style.transition = 'left .14s linear, bottom .14s linear'; _pmState.el._moveTrans = true; }
            _pmState.el.style.left = 'calc(' + (_pmState.mx * 100).toFixed(2) + '% - ' + Math.round(_pw / 2) + 'px)';
            _pmState.el.style.bottom = (Math.round(_pmState.mb) - _playerMorphYOffset(form)) + 'px';
            _pmState.el.style.zIndex = String(Math.max(1, 30 - Math.round(_pmState.mb)));
        } else {   
            let _pp = _partySpritePos().P;
            if (_pmState.el._moveTrans) { _pmState.el.style.transition = ''; _pmState.el._moveTrans = false; }
            _pmState.moving = false; _pmState.mx = null;   
            _pmState.el.style.left = 'calc(' + _pp.x + ' - ' + Math.round(_pw / 2) + 'px)';
            _pmState.el.style.bottom = (_pp.b - _playerMorphYOffset(form)) + 'px';
            _pmState.el.style.zIndex = String(30 - _pp.b);
        }
    }
    
    
    if (!_pmState.moving && (CLASS_ANIM_8DIR.has(player.avatar) || MORPH_ANIM_3DIR.has(_playerMorphName() || ''))) _classFacing8(player, _pmState.el);
    
    let act = null, f = 0, _useW = false;
    if (_pmState.act) {
        let seq = a[_pmState.act];
        if (_pmState.act === 'skill' && !_pmState.skGen && a.wskill) { seq = a.wskill; _useW = true; }   
        if (seq) {
            let _fms = (_pmState.act === 'attack') ? _atkFrameMs((player.d && player.d.aspd) || 0, seq.length)   
                : (_pmState.act === 'skill') ? _skillFrameMs(seq.length)   
                : (1000 / MOB_ANIM_FPS);
            let ff = Math.floor((Date.now() - _pmState.t) / _fms);
            if (_pmState.act === 'death') { act = 'death'; f = Math.min(ff, seq.length - 1); }
            else if (ff < seq.length) { act = _pmState.act; f = ff; }
            else {
                _pmState.act = null;
                if (_pmState.pendAtk && a.attack) { _pmState.pendAtk = false; _pmState.act = 'attack'; _pmState.t = Date.now(); act = 'attack'; f = 0; _useW = false; }   
                else _pmState.pendAtk = false;
            }
        } else if (_pmState.act !== 'death') _pmState.act = null;   
        else act = null;
    }
    
    if (act === null) {
        let mv = _pmState.moving && a.walk && a.walk.length;
        let base = mv ? a.walk : a.idle;
        if (base) { act = mv ? 'walk' : 'idle'; f = Math.floor(Date.now() / (1000 / MOB_ANIM_FPS)) % base.length; _useW = false; }
    }
    if (act === null) return;
    let seq = (act === 'skill' && _useW) ? a.wskill : a[act]; if (!seq || !seq[f]) return;
    let I = _pmState.imgs;
    if (!I.cr && _pmState.el) {
        let cr = document.createElement('img'); cr.className = 'pm-castle-crown'; cr.src = 'assets/ui/castle-crown.gif?v=v3.6.22'; cr.alt = ''; cr.draggable = false; cr.style.visibility = 'hidden';
        _pmState.el.appendChild(cr); I.cr = cr;
    }
    _playerBattleCrownApply(I.cr, form, act);
    if (I.bd.complete && I.bd.naturalWidth && (act==='idle'||act==='attack'||act==='skill') &&
        bv.classList.contains('dm-map') && (_pmState.el.classList.contains('dm-performing') || _pmState.el.classList.contains('dm-walking'))) return;
    if (I.bd.src !== seq[f].src) I.bd.src = seq[f].src;
    let ss = (act === 'skill' && _useW) ? a.shadow.wskill : a.shadow[act];   
    if (ss && ss.length) { let sf = f < ss.length ? f : (f % ss.length); if (I.sh.style.visibility === 'hidden') I.sh.style.visibility = ''; if (I.sh.src !== ss[sf].src) I.sh.src = ss[sf].src; }
    else if (I.sh.style.visibility !== 'hidden') I.sh.style.visibility = 'hidden';
    let ws = a.weapon[act];   
    if (ws && ws[f]) { if (I.wp.style.visibility === 'hidden') I.wp.style.visibility = ''; if (I.wp.src !== ws[f].src) I.wp.src = ws[f].src; }
    else if (I.wp.style.visibility !== 'hidden') I.wp.style.visibility = 'hidden';
}

if (typeof manualCast === 'function' && !manualCast._pmWrapped) {
    let _pmOrigManualCast = manualCast;
    manualCast = function (skId) { try { if (typeof _playerMorphTrigger === 'function') _playerMorphTrigger('skill', skId); } catch (e) {} return _pmOrigManualCast.apply(this, arguments); };
    manualCast._pmWrapped = true;
}





function _partySpritePos() {
    let five = true; try { five = (typeof backSlotsActive !== 'function') || backSlotsActive(); } catch (e) {}
    return five ? { P: { x: '45.5%', b: 2 }, A: [{ x: '23%', b: 2 }, { x: '66%', b: 2 }, { x: '83.5%', b: 2 }, { x: '28%', b: 26 }, { x: '51%', b: 26 }, { x: '70.5%', b: 26 }, { x: '7%', b: 26 }] }
                : { P: { x: '39%', b: 2 },   A: [{ x: '28%', b: 2 }, { x: '62%', b: 2 }, { x: '72%', b: 2 }, { x: '33.5%', b: 26 }, { x: '57%', b: 26 }, { x: '77.5%', b: 26 }, { x: '23%', b: 26 }] };
}
let _allySpriteStates = {};   
function _allySpriteTrigger(ally, k, skId) {   
    try {
        if (!ally || ally._slot == null) return;
        if (!GiranPartyView.shows(ally)) return;
        if (k === 'skill') window.__dimMapMemberCast?.(ally);
        let st = _allySpriteStates[String(ally._slot)];
        if (!st || st.act === 'death') return;
        if (st.act === 'skill' && k === 'attack') {   
            let a = _morphBattleCache[st.key];
            let seq = (a && a !== 'probing') ? ((!st.skGen && a.wskill) ? a.wskill : a.skill) : null;
            if (seq && (Date.now() - st.t) < seq.length * _skillFrameMs(seq.length, (ally.d && ally.d.castLock) || 12)) { st.pendAtk = true; return; }
        }
        if (k === 'skill') st.skGen = (skId === 'sk_warrior_roar' || skId === '\u5486\u54ee');   
        st.act = k; st.t = Date.now(); st.pendAtk = false;   
    } catch (e) {}
}
function _allySpritesApply() {   
    let bv = document.getElementById('battle-view');
    let inBattle = bv && !bv.classList.contains('hidden') && bv.classList.contains('area-fit');
    let allies = (typeof player !== 'undefined' && player) ? GiranPartyView.visibleAllies() : [];
    for (let slot in _allySpriteStates) {   
        if (!inBattle || !allies.some(a => a && String(a._slot) === slot)) {
            let st = _allySpriteStates[slot];
            if (st && st.el) { try { st.el.remove(); } catch (e) {} }
            delete _allySpriteStates[slot];
        }
    }
    if (!inBattle) return;
    allies.forEach((ally, i) => {
        if (!ally) return;
        let form = _actorBattleForm(ally, i > 0);
        if (window.__dimMapForm) form = window.__dimMapForm(form, ally, i > 0);   
        if (!form) return;
        let a = _morphBattleCache[form.key];
        if (a === undefined) { _battleSpriteProbe(form); return; }
        if (!a || a === 'probing') return;
        let slot = String(ally._slot);
        let st = _allySpriteStates[slot] || (_allySpriteStates[slot] = { act: null, t: 0, prevHp: null, el: null, imgs: null, key: null, dkey: null, skGen: false, pendAtk: false });
        st.key = form.key;   
        if (st.dkey !== form.domKey) { if (st.el) { try { st.el.remove(); } catch (e) {} } st.el = null; st.imgs = null; st.act = null; st.dkey = form.domKey; st.pendAtk = false; }   
        
        let hp = ally.curHp || 0;
        if (st.prevHp != null && hp < st.prevHp && hp > 0 && st.act !== 'death') { st.act = 'hurt'; st.t = Date.now(); st.pendAtk = false; }
        st.prevHp = hp;
        
        if (ally._downed || hp <= 0) { if (st.act !== 'death') { st.act = 'death'; st.t = Date.now(); st.pendAtk = false; } }   
        else if (st.act === 'death') st.act = null;
        
        if (!st.el) {
            let el = document.createElement('div');
            el.className = 'party-sprite';
            el.dataset.memberSlot = String(ally._slot);
            let sh = document.createElement('img'); sh.className = 'pm-shadow';
            let bd = document.createElement('img'); bd.className = 'pm-body';
            let wp = document.createElement('img'); wp.className = 'pm-weapon';   
            [sh, bd, wp].forEach(im => { im.alt = ''; im.draggable = false; });
            el.append(sh, bd, wp);
            bv.appendChild(el);
            st.el = el; st.imgs = { sh: sh, bd: bd, wp: wp };
        } else if (st.el.parentElement !== bv) bv.appendChild(st.el);
        let w = (a.idle && a.idle[0]) ? a.idle[0].naturalWidth : 100;
        st.el.style.width = w + 'px';
        if (!st.el.classList.contains('dm-placed')) { let _ps = _partySpritePos().A, _pp = _ps[Math.min(i, _ps.length - 1)]; st.el.style.left = 'calc(' + _pp.x + ' - ' + Math.round(w / 2) + 'px)'; st.el.style.bottom = _pp.b + 'px'; st.el.style.zIndex = String(30 - _pp.b); }
        if (CLASS_ANIM_8DIR.has(ally.avatar) || MORPH_ANIM_3DIR.has(_actorMorphName(ally) || '')) _classFacing8(ally, st.el);   
        
        let act = null, f = 0, _useW = false;
        if (st.act) {
            let seq = a[st.act];
            if (st.act === 'skill' && !st.skGen && a.wskill) { seq = a.wskill; _useW = true; }
            if (seq) {
                let _fms = (st.act === 'attack') ? _atkFrameMs(((ally.d && ally.d.aspd) ? ally.d.aspd : (typeof atkSpdBaseItv === 'function' ? atkSpdBaseItv(ally) : 0)), seq.length)   
                    : (st.act === 'skill') ? _skillFrameMs(seq.length, (ally.d && ally.d.castLock) || 12)   
                    : (1000 / MOB_ANIM_FPS);
                let ff = Math.floor((Date.now() - st.t) / _fms);
                if (st.act === 'death') { act = 'death'; f = Math.min(ff, seq.length - 1); }
                else if (ff < seq.length) { act = st.act; f = ff; }
                else {
                    let _wasSkill = (st.act === 'skill');
                    st.act = null;
                    if (_wasSkill && st.pendAtk && a.attack) { st.pendAtk = false; st.act = 'attack'; st.t = Date.now(); act = 'attack'; f = 0; _useW = false; }   
                    else st.pendAtk = false;
                }
            } else if (st.act !== 'death') st.act = null;
            else act = null;
        }
        if (act === null && a.idle) { act = 'idle'; f = (Math.floor(Date.now() / (1000 / MOB_ANIM_FPS)) + i * 3) % a.idle.length; _useW = false; }   
        if (act === null) return;
        let seq = (act === 'skill' && _useW) ? a.wskill : a[act]; if (!seq || !seq[f]) return;
        
        
        if (st.imgs.bd.complete && st.imgs.bd.naturalWidth && (act==='idle'||act==='attack'||act==='skill') &&
            (st.el.classList.contains('dm-performing') || st.el.classList.contains('dm-walking'))) return;
        if (st.imgs.bd.src !== seq[f].src) st.imgs.bd.src = seq[f].src;
        let ss = (act === 'skill' && _useW) ? a.shadow.wskill : a.shadow[act];
        if (ss && ss.length) { let sf = f < ss.length ? f : (f % ss.length); if (st.imgs.sh.style.visibility === 'hidden') st.imgs.sh.style.visibility = ''; if (st.imgs.sh.src !== ss[sf].src) st.imgs.sh.src = ss[sf].src; }
        else if (st.imgs.sh.style.visibility !== 'hidden') st.imgs.sh.style.visibility = 'hidden';
        if (st.imgs.wp) {   
            let ws = a.weapon && a.weapon[act];
            if (ws && ws[f]) { if (st.imgs.wp.style.visibility === 'hidden') st.imgs.wp.style.visibility = ''; if (st.imgs.wp.src !== ws[f].src) st.imgs.wp.src = ws[f].src; }
            else if (st.imgs.wp.style.visibility !== 'hidden') st.imgs.wp.style.visibility = 'hidden';
        }
    });
}
let battleFrameRequest=0, refreshPartyFrames=false;
function paintBattleFrames(){
    battleFrameRequest=0;
    const party=refreshPartyFrames;
    refreshPartyFrames=false;
    if(document.hidden || (typeof catchupActive==='function' && catchupActive() && !_ffAcc?.fg))return;
    try { _mobAnimApply(); } catch(e){}
    if(!party)return;
    try { _updateFreezeFx(); } catch(e){}
    try { _updateMobSkillFx(); } catch(e){}
    try { _allySpritesApply(); } catch(e){}
    try { _playerMorphApply(); } catch(e){}
}
function refreshBattleFrames(party){
    refreshPartyFrames=refreshPartyFrames||party;
    if(battleFrameRequest)return;
    
    
    if(window.GiranCombat?.field?.ready()&&!document.hidden){
        battleFrameRequest=requestAnimationFrame(paintBattleFrames);
    }else paintBattleFrames();
}
setInterval(()=>{if(!document.hidden)refreshBattleFrames(true);},Math.floor(1000/MOB_ANIM_FPS));






document.addEventListener('visibilitychange', () => { if (document.hidden) { try { _vfxClearAll(); } catch (e) {} try { _vfxPending = []; } catch (e) {} } });




window.addEventListener('load',function(){ try { if (localStorage.getItem('lineage_vfx_num_cap')==='15' && window.AFK_TOGGLES) AFK_TOGGLES.set('vfxnum15',true); localStorage.removeItem('lineage_vfx_num_cap'); } catch (e) {} });
