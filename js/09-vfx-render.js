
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
    '光箭': { dir:'光箭', dirPrefix:'167-', dirs:4, n:4, fps:12, blend:'screen', proj:true, nw:32, nh:40, ax:0.50, ay:0.50 },
    '冰矛圍籬': { dir:'冰矛圍籬', dirPrefix:'756-', dirs:8, n:4, fps:12, blend:'screen', proj:true, nw:49, nh:44, ax:0.50, ay:0.50 },
    '冰箭': { dir:'冰箭', dirPrefix:'1797-', dirs:8, n:4, fps:12, blend:'screen', proj:true, nw:15, nh:21, ax:0.50, ay:0.50 },
    '冰錐': { dir:'冰錐', dirPrefix:'1809-', dirs:8, n:3, fps:12, blend:'screen', proj:true, nw:35, nh:59, ax:0.50, ay:0.50 },
    
    
    
    '冰裂術': { dir:'冰裂術', dirPrefix:'3685-', shadowDirPrefix:'3686-', dirs:8, n:13, fps:16, w:0.85, ax:0.255, ay:0.740, targetVc:0.90 },
    '冰雪暴': { dir:'冰雪暴', prefix:'757-0', n:23, fps:16, blend:'screen', h:1.35, ax:0.50, ay:0.55 },
    '吸血鬼之吻': { dir:'吸血鬼之吻', dirPrefix:'236-', dirs:8, n:6, fps:12, blend:'screen', proj:true, nw:63, nh:96, ax:0.50, ay:0.50 },
    '呼喚盟友': { dir:'呼喚盟友', prefix:'2281-0', n:7, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '地獄之牙': { dir:'地獄之牙', prefix:'1801-0', n:9, fps:14, blend:'screen', h:0.7, ax:0.50, ay:0.55 },
    
    
    
    '地獄火': { dir:'大地崩裂', prefix:'dk', n:9, fps:14, w:0.95, ax:0.50, ay:0.68, targetVc:0.85, blend:'screen' },
    '地裂術': { dir:'地裂術', prefix:'129-1', n:10, fps:14, w:0.85, ax:0.50, ay:0.82, targetVc:0.92 },
    '污濁之水': { dir:'污濁之水', prefix:'mw', n:10, fps:12, h:1.1, ax:0.50, ay:0.55 },
    '復仇尖石': { dir:'地裂術', prefix:'129-1', n:10, fps:14, w:0.85, ax:0.50, ay:0.82, targetVc:0.92 },   
    '大地崩裂': { dir:'大地崩裂', prefix:'dk', n:9, fps:14, w:0.95, ax:0.50, ay:0.68, targetVc:0.85, blend:'screen' },   
    '煉獄火': { dir:'大地崩裂', prefix:'dk', n:9, fps:14, w:0.95, ax:0.50, ay:0.68, targetVc:0.85, blend:'screen' },   
    '地面障礙': { dir:'地面障礙', prefix:'2250-0', n:13, fps:14, blend:'screen', w:0.9, ax:0.50, ay:0.82, targetVc:0.9 },
    '壞物術': { dir:'壞物術', prefix:'172-0', n:15, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '寒冰氣息': { dir:'寒冰氣息', prefix:'1804-0', n:21, fps:16, blend:'screen', h:1.2, ax:0.50, ay:0.55 },
    
    '寒冰尖刺': { dir:'寒冰尖刺', prefix:'3687-0', shadowPrefix:'3688-0', n:12, fps:14, w:0.95, ax:0.366, ay:0.651, targetVc:0.90 },
    '寒冷戰慄': { dir:'寒冷戰慄', dirPrefix:'252-', dirs:8, n:6, fps:12, blend:'screen', proj:true, nw:63, nh:96, ax:0.50, ay:0.50 },
    '封印禁地': { dir:'封印禁地', prefix:'2241-0', n:13, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '岩牢': { dir:'岩牢', prefix:'1805-0', n:17, fps:14, blend:'screen', h:1.2, ax:0.50, ay:0.55 },
    '弱化術': { dir:'弱化術', prefix:'2228-0', n:9, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '會心一擊': { dir:'會心一擊', prefix:'2952-0', n:16, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '木乃伊的詛咒': { dir:'木乃伊的詛咒', prefix:'746-0', n:8, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '極光雷電': { dir:'極光雷電', dirPrefix:'170-', dirs:8, n:6, fps:12, blend:'screen', proj:true, nw:122, nh:255, projScale:0.5, ax:0.50, ay:0.50 },
    '極道落雷': { dir:'極道落雷', prefix:'10-0', n:6, fps:14, blend:'screen', h:2, ax:0.50, ay:0.98 },
    
    '審判落雷': { dir:'審判落雷', prefix:'jl', n:12, fps:14, blend:'screen', h:2, ax:0.413, ay:0.762 },
    
    
    '致命落雷': { dir:'審判落雷', prefix:'jl', n:12, fps:14, blend:'screen', h:2, ax:0.413, ay:0.762 },
    '毒咒': { dir:'毒咒', prefix:'745-0', n:8, fps:14, blend:'screen', h:0.8, ax:0.50, ay:0.55 },
    '沉睡之霧': { dir:'沉睡之霧', prefix:'760-0', n:21, fps:16, blend:'screen', h:0.9, ax:0.50, ay:0.55 },
    '流星雨': { dir:'流星雨', prefix:'762-0', n:20, fps:16, blend:'screen', h:1.9, ax:0.50, ay:0.88 },
    '火箭': { dir:'火箭', dirPrefix:'1583-', dirs:4, n:4, fps:12, blend:'screen', proj:true, nw:31, nh:40, ax:0.50, ay:0.50 },
    '火風暴': { dir:'火風暴', prefix:'1819-0', n:14, fps:14, blend:'screen', h:1.3, ax:0.50, ay:0.55 },
    '烈炎術': { dir:'烈炎術', prefix:'1811-0', n:19, fps:16, blend:'screen', h:1.2, ax:0.50, ay:0.55 },
    
    
    
    
    '熾焰地裂術': { dir:'熾焰地裂術', dirPrefix:'1783-', dirs:8, n:9, fps:14, blend:'screen', w:1.0, ax:0.50, ay:0.80, targetVc:0.88 },
    '燃燒的火球': { dir:'燃燒的火球', dirPrefix:'171-', dirs:8, n:5, fps:12, blend:'screen', proj:true, nw:43, nh:49, ax:0.50, ay:0.50 },
    '爆裂的火球': { dir:'燃燒的火球', dirPrefix:'171-', dirs:8, n:5, fps:12, blend:'screen', proj:true, nw:43, nh:49, ax:0.50, ay:0.50 },   
    '疾病術': { dir:'疾病術', prefix:'2230-0', n:11, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '究極光裂術': { dir:'究極光裂術', prefix:'1815-0', layers:['1816-0', '1817-0'], n:21, fps:16, blend:'screen', h:1.9, ax:0.50, ay:0.85 },
    '緩速術': { dir:'緩速術', prefix:'752-0', n:8, fps:14, blend:'screen', h:0.85, ax:0.50, ay:0.55 },
    '衝擊之暈': { dir:'衝擊之暈', prefix:'4434-0', n:6, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '起死回生術': { dir:'起死回生術', prefix:'754-0', n:21, fps:16, blend:'screen', h:1.3, ax:0.50, ay:0.55 },
    '迷魅術': { dir:'迷魅術', prefix:'228-0', n:7, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '闇盲咒術': { dir:'闇盲咒術', prefix:'746-0', n:8, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '雷霆風暴': { dir:'雷霆風暴', prefix:'3924-0', n:13, fps:14, blend:'screen', h:1.3, ax:0.50, ay:0.55 },
    '震裂術': { dir:'震裂術', prefix:'1812-0', n:16, fps:14, blend:'screen', h:1.25, ax:0.50, ay:0.6 },
    '風刃': { dir:'風刃', prefix:'1799-0', n:5, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '魔法封印': { dir:'魔法封印', prefix:'2177-0', n:17, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '魔法消除': { dir:'魔法消除', prefix:'2181-0', n:19, fps:16, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '黑闇之影': { dir:'黑闇之影', prefix:'2175-0', n:8, fps:14, blend:'screen', h:1, ax:0.50, ay:0.55 },
    '龍捲風': { dir:'龍捲風', prefix:'758-0', n:20, fps:16, h:1.5, ax:0.50, ay:0.82, targetVc:0.9 },   
    
    '能量感測':   { dir: '能量感測',   n: 8, fps: 12, blend: 'screen', h: 0.85, ax: 0.50, ay: 0.55,
                    byEle: { fire: { prefix: '火' }, water: { prefix: '水' }, earth: { prefix: '地' }, wind: { prefix: '風' } } },
};



function _pickFxDir(dirs, base) {
    if (dirs >= 8) return { idx: (base + 1) % 8, flip: false };
    let T = { 0: { idx: 1, flip: false }, 1: { idx: 2, flip: false }, 2: { idx: 3, flip: false }, 3: { idx: 3, flip: false }, 4: { idx: 1, flip: false }, 5: { idx: 3, flip: true }, 6: { idx: 3, flip: true }, 7: { idx: 2, flip: true } };
    return T[base] || { idx: 1, flip: false };
}

const MOB_ANIM_DEATH_FX = {
    '冰之女王侍女': { n: 25, ew: 158, eh: 115, anchored: { ox: -26, oy: 10, bw: 101, bh: 114 } },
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
    '中級治癒術': { dir:'中級治癒術', prefix:'744-0', n:21, fps:16, blend:'screen', h:0.5 },
    '保護罩': { dir:'保護罩', prefix:'221-0', n:5, fps:14, blend:'screen', h:0.50, overHead:true },
    '全部治癒術': { dir:'全部治癒術', prefix:'744-0', n:21, fps:16, blend:'screen', h:0.62 },
    '冥想術': { dir:'冥想術', prefix:'2173-0', n:17, fps:14, blend:'screen', h:0.50, overHead:true },
    '冰雪颶風': { dir:'冰雪颶風', prefix:'3933-0', n:31, fps:14, blend:'screen', h:0.50, overHead:true },
    '初級治癒術': { dir:'初級治癒術', prefix:'744-0', n:21, fps:16, blend:'screen', h:0.42 },
    '力量提升': { dir:'力量提升', prefix:'3909-0', n:18, fps:14, blend:'screen', h:0.50, overHead:true },
    '加速術': { dir:'加速術', prefix:'755-0', n:6, fps:14, blend:'screen', h:0.50, overHead:true },
    '反擊屏障': { dir:'反擊屏障', prefix:'5832-0', n:17, fps:14, blend:'screen', h:0.50, overHead:true },
    '單屬性防禦': { dir:'單屬性防禦', prefix:'2285-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '堅固防護': { dir:'堅固防護', prefix:'5831-0', n:14, fps:14, blend:'screen', h:0.50, overHead:true },
    '增幅防禦': { dir:'增幅防禦', prefix:'4824-0', n:19, fps:14, blend:'screen', h:0.50, overHead:true },
    '大地屏障': { dir:'大地屏障', prefix:'2251-0', n:21, fps:14, blend:'screen', h:0.50, overHead:true },
    '大地的祝福': { dir:'大地的祝福', prefix:'2287-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '大地防護': { dir:'大地防護', prefix:'2249-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '尖刺盔甲': { dir:'尖刺盔甲', prefix:'4648-0', n:22, fps:14, blend:'screen', h:0.50, overHead:true },
    '屬性之火': { dir:'屬性之火', prefix:'4402-0', n:17, fps:14, blend:'screen', h:0.50, overHead:true },
    '屬性防禦': { dir:'屬性防禦', prefix:'2184-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '強力加速術': { dir:'強力加速術', prefix:'3104-0', n:6, fps:14, blend:'screen', h:0.50, overHead:true },
    '影之防護': { dir:'影之防護', prefix:'2943-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '心靈轉換': { dir:'心靈轉換', prefix:'2179-0', n:19, fps:14, blend:'screen', h:0.50, overHead:true },
    '擬似魔法武器': { dir:'擬似魔法武器', prefix:'747-0', n:19, fps:14, blend:'screen', h:0.50, overHead:true },
    '敏捷提升': { dir:'敏捷提升', prefix:'3910-0', n:18, fps:14, blend:'screen', h:0.50, overHead:true },
    '暗影之牙': { dir:'暗影之牙', prefix:'2951-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '暗影閃避': { dir:'暗影閃避', prefix:'2950-0', n:15, fps:14, blend:'screen', h:0.50, overHead:true },
    '暗隱術': { dir:'暗隱術', prefix:'2944-0', n:9, fps:14, blend:'screen', h:0.50, overHead:true },
    '暴風之眼': { dir:'暴風之眼', prefix:'2288-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '暴風神射': { dir:'暴風神射', prefix:'2248-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '毒性抵抗': { dir:'毒性抵抗', prefix:'2948-0', n:11, fps:14, blend:'screen', h:0.50, overHead:true },
    '水之元氣': { dir:'水之元氣', prefix:'4401-0', n:21, fps:14, blend:'screen', h:0.50, overHead:true },
    '治癒能量風暴': { dir:'治癒能量風暴', prefix:'hs', n:19, fps:14, blend:'screen', h:0.60, overHead:true },
    '淨化精神': { dir:'淨化精神', prefix:'2180-0', n:11, fps:14, blend:'screen', h:0.50, overHead:true },
    '火焰武器': { dir:'火焰武器', prefix:'2182-0', n:11, fps:14, blend:'screen', h:0.50, overHead:true },
    '火牢': { dir:'火牢', prefix:'168-0', n:11, fps:14, blend:'screen', h:0.50, overHead:true },
    '烈炎武器': { dir:'烈炎武器', prefix:'2242-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '烈焰之魂': { dir:'烈焰之魂', prefix:'5833-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '無所遁形術': { dir:'無所遁形術', prefix:'749-0', n:23, fps:14, blend:'screen', h:0.50, overHead:true },
    '燃燒鬥志': { dir:'燃燒鬥志', prefix:'2946-0', n:9, fps:14, blend:'screen', h:0.50, overHead:true },
    '狂暴術': { dir:'狂暴術', prefix:'3943-0', n:27, fps:14, blend:'screen', h:0.50, overHead:true },
    '生命之泉': { dir:'生命之泉', prefix:'2243-0', n:16, fps:16, blend:'screen', h:0.5 },
    '生命的祝福': { dir:'生命的祝福', prefix:'2244-0', n:16, fps:16, blend:'screen', h:0.5 },
    '祝福魔法武器': { dir:'祝福魔法武器', prefix:'2176-0', n:17, fps:14, blend:'screen', h:0.50, overHead:true },
    '神聖武器': { dir:'神聖武器', prefix:'2165-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '神聖疾走': { dir:'神聖疾走', prefix:'3936-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '精準射擊': { dir:'精準射擊', prefix:'5826-0', n:12, fps:14, blend:'screen', h:0.50, overHead:true },
    '精準目標': { dir:'精準目標', prefix:'1765-0', n:31, fps:14, blend:'screen', h:0.50, overHead:true },
    '絕對屏障': { dir:'絕對屏障', prefix:'2234-0', n:31, fps:14, blend:'screen', h:0.50, overHead:true },
    '聖潔之光': { dir:'聖潔之光', prefix:'227-0', n:7, fps:16, blend:'screen', h:0.5 },
    '聖結界': { dir:'聖結界', prefix:'228-0', n:7, fps:14, blend:'screen', h:0.50, overHead:true },
    '能量激發': { dir:'能量激發', prefix:'5825-0', n:16, fps:14, blend:'screen', h:0.50, overHead:true },
    '行走加速': { dir:'行走加速', prefix:'2945-0', n:6, fps:14, blend:'screen', h:0.50, overHead:true },
    '負重強化': { dir:'負重強化', prefix:'2170-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '返生術': { dir:'返生術', prefix:'3944-0', n:24, fps:14, blend:'screen', h:0.55 },
    '通暢氣脈術': { dir:'通暢氣脈術', prefix:'750-0', n:11, fps:14, blend:'screen', h:0.50, overHead:true },
    '造屍術': { dir:'造屍術', prefix:'226-0', n:7, fps:14, blend:'screen', h:0.50, overHead:true },
    '鋼鐵防護': { dir:'鋼鐵防護', prefix:'2252-0', n:15, fps:14, blend:'screen', h:0.50, overHead:true },
    '鎧甲護持': { dir:'鎧甲護持', prefix:'748-0', n:20, fps:14, blend:'screen', h:0.50, overHead:true },
    '鏡反射': { dir:'鏡反射', prefix:'4395-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '附加劇毒': { dir:'附加劇毒', prefix:'2942-0', n:9, fps:14, blend:'screen', h:0.50, overHead:true },
    '雙重破壞': { dir:'雙重破壞', prefix:'2949-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '靈魂昇華': { dir:'靈魂昇華', prefix:'3935-0', n:19, fps:14, blend:'screen', h:0.50, overHead:true },
    '風之疾走': { dir:'風之疾走', prefix:'2247-0', n:14, fps:14, blend:'screen', h:0.50, overHead:true },
    '風之神射': { dir:'風之神射', prefix:'2246-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    '體力回復術': { dir:'體力回復術', prefix:'759-0', n:10, fps:16, blend:'screen', h:0.5 },
    '體能激發': { dir:'體能激發', prefix:'4400-0', n:16, fps:14, blend:'screen', h:0.50, overHead:true },
    '體魄強健術': { dir:'體魄強健術', prefix:'751-0', n:11, fps:14, blend:'screen', h:0.50, overHead:true },
    '高級治癒術': { dir:'高級治癒術', prefix:'744-0', n:21, fps:16, blend:'screen', h:0.58 },
    '魂體轉換': { dir:'魂體轉換', prefix:'2178-0', n:19, fps:14, blend:'screen', h:0.50, overHead:true },
    '魔力奪取': { dir:'魔力奪取', prefix:'2171-0', n:9, fps:14, blend:'screen', h:0.50, overHead:true },
    '魔法屏障': { dir:'魔法屏障', prefix:'2174-0', n:15, fps:14, blend:'screen', h:0.50, overHead:true },
    '魔法相消術': { dir:'魔法相消術', prefix:'870-0', n:1, fps:16, blend:'screen', h:0.5 },
    '魔法防禦': { dir:'魔法防禦', prefix:'2186-0', n:13, fps:14, blend:'screen', h:0.50, overHead:true },
    
    '傳送術':       { dir: '傳送術',     prefix: '169-0', n: 7,  fps: 14, blend: 'screen', h: 0.85, cy: 0.55 },
};
function playSelfFx(name, anchorRect, caster = player) {
    if (_vfxMute()) return false;
    return GiranBattleFx.queue(name, caster, null, {self:true, kind:'buff', rect:anchorRect || _partyMemberRect(caster)});
}

let _teleportFxUntil = 0;   
function playTeleportFx() {
    try {
        let cfg = SELF_FX['傳送術'];
        let durMs = cfg ? (cfg.n / (cfg.fps || 14) * 1000) : 500;
        _teleportFxUntil = Date.now() + durMs + 80;   
        if (typeof playSelfFx === 'function') playSelfFx('傳送術');   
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



const FREEZE_FX = { dir: '冰凍狀態', stateN: 8, endN: 4, fps: 8, h: 0.38, ax: 0.5, ay: 0.5 };   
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
            if (hit.miss) _vfxNumber(x + Math.random() * 18 - 9, y, '未命中', 'miss', false, numbers);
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
    if (tagged) el.dmTag.data=big==='crit'?'爆擊':'重擊';
    el.dmValue.data=ele==='shield'?'護盾 '+dmgText:dmgText;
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
        GiranBattleFx.spell(ele === 'axe' ? '戰斧投擲' : '魔力彈', player, [{rect}], {element:ele});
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
        t.textContent = '✦ ' + (name || '稀有掉落') + ' ✦';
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
    '安塔瑞斯':                 { m:'earth', a: '#e6c15a', b: '#7c4a1e', label: '大地之龍　安塔瑞斯' },
    '法利昂':                   { m:'water', a: '#38bdf8', b: '#075985', label: '深淵之龍　法利昂' },
    '巴拉卡斯':                 { m:'fire', a: '#ff6a2a', b: '#9a1616', label: '炎之龍王　巴拉卡斯' },
    '林德拜爾':                 { m:'wind', a: '#6ff0d6', b: '#0f766e', label: '暴風之龍　林德拜爾' },
    
    '被侵蝕的安塔瑞斯':         { m:'earth', a: '#fcd34d', b: '#92400e', label: '侵蝕之龍　被侵蝕的安塔瑞斯' },
    '被侵蝕的狂怒安塔瑞斯':     { m:'fire', a: '#fb923c', b: '#9a3412', label: '狂怒之龍　被侵蝕的狂怒安塔瑞斯' },
    '被侵蝕的瘋狂安塔瑞斯':     { m:'dark', a: '#f87171', b: '#7f1d1d', label: '瘋狂之龍　被侵蝕的瘋狂安塔瑞斯' },
    '喀瑪焰王':                 { m:'lightning', a: '#93c5fd', b: '#1e3a8a', label: '喀瑪焰王' },
    '喀瑪南王':                 { m:'fire', a: '#fca5a5', b: '#7f1d1d', label: '喀瑪南王' },
    '喀瑪王':                   { m:'light', a: '#e7e5e4', b: '#44403c', label: '喀瑪王' },
    '吉爾塔斯':                 { m:'lightning', a: '#2dd4f0', b: '#7c3aed', label: '異界霸主　吉爾塔斯' },
    '真‧死亡騎士 冥皇丹特斯':   { m:'dark', a: '#c98bff', b: '#4c1d95', label: '冥皇　丹特斯' },
    
    '白面金毛九尾狐・玉藻':     { m:'dark', a: '#c084fc', b: '#701a75', label: '白面金毛九尾狐　玉藻' },
    '白面金毛九尾狐・九尾':     { m:'light', a: '#fbbf24', b: '#b45309', label: '白面金毛九尾狐　九尾' },
    '白面金毛九尾狐・殺生石':   { m:'earth', a: '#a8a29e', b: '#44403c', label: '白面金毛九尾狐　殺生石' },
    '牛鬼':                     { m:'wind', a: '#a3e635', b: '#3f6212', label: '大妖　牛鬼' },
    '巨大骷髏':                 { m:'water', a: '#7dd3fc', b: '#1e3a8a', label: '巨大骷髏　餓者髑髏' },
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
        banner.innerHTML = '<div class="vfx-boss-sub">◆　頭 目 狂 暴　◆</div><div class="vfx-boss-name">' + (cfg.label || mob.n) + '　陷入狂暴！</div>';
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
        b.textContent = off ? '✨ 戰鬥特效：關閉' : '✨ 戰鬥特效：開啟';
        b.className = 'btn text-base w-72 py-2.5 ' + (off
            ? 'bg-rose-900 hover:bg-rose-800 border-rose-700'
            : 'bg-emerald-800 hover:bg-emerald-700 border-emerald-600');
    }
    
    let numOff = false;
    try { numOff = localStorage.getItem(_VFX_NUM_PREF_KEY) === '1'; } catch (e) {}
    window.__vfxNumOff = numOff;
    let bn = document.getElementById('btn-vfxnum-toggle');
    if (bn) {
        bn.textContent = numOff ? '🔢 傷害數字：關閉' : '🔢 傷害數字：開啟';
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
                ? `<span class="px-1 rounded text-[10px] font-bold border" style="color:${(typeof RELIC_ELE_COLOR !== 'undefined' && RELIC_ELE_COLOR[m.e]) || '#cbd5e1'};background:rgba(15,23,42,.72);border-color:${(typeof RELIC_ELE_COLOR !== 'undefined' && RELIC_ELE_COLOR[m.e]) || '#cbd5e1'};" title="敵人屬性（巨大螞蟻的複眼）">${(typeof RELIC_ELE_LABEL !== 'undefined' && RELIC_ELE_LABEL[m.e]) || ''}屬性</span>`
                : '';
            if(_showMobStatus && m.st) {   
                let order = ['freeze','stun','stone','sleep','paralyze','bind','blind','weaken','disease','vacuum','broken','slow','mrhalf','magicseal','fragile','shatter','armorbreak','confuse','panic','guardbreak','terror','doom','muddywater'];   
                _badgeTags = order.filter(k => m.st[k] > 0).map(k =>
                    `<span class="px-1 rounded bg-purple-900/70 text-purple-200 text-[10px]">${STATUS_NAME[k]}</span>`).join(' ');
            }
            
            if(_showMobStatus && m.weakExpose > 0) _badgeTags = (_badgeTags ? _badgeTags + ' ' : '') + `<span class="px-1 rounded bg-amber-900/70 text-amber-200 text-[10px] font-bold">弱點${m.weakExpose}</span>`;
            
            if(_showMobStatus && m._grace) _badgeTags = `<span class="px-1 rounded bg-red-950/80 grace-badge text-[10px] font-bold">席琳恩賜</span>` + (_badgeTags ? ' ' + _badgeTags : '');
            if(_showMobStatus && m._reflectWall && state.ticks <= m._reflectWall.until) { let _rwK = { melee: '近距離', ranged: '遠距離', magic: '魔法' }[m._reflectWall.kind] || ''; _badgeTags = `<span class="px-1 rounded ${m._reflectWall.block ? 'bg-violet-950/80 text-violet-300' : 'bg-red-950/80 text-red-300'} text-[10px] font-bold">${m._reflectWall.block ? '免疫' : '反射'}${_rwK}</span>` + (_badgeTags ? ' ' + _badgeTags : ''); }   
            
            if(_showMobStatus && m.boss) _badgeTags = `<span class="px-1 rounded bg-amber-900/80 text-amber-200 text-[10px] font-bold border border-amber-500/60">頭目</span>` + (_badgeTags ? ' ' + _badgeTags : '');
            if(_showMobStatus && _rageNow) _badgeTags = `<span class="px-1 rounded text-[10px] font-bold border" style="color:#fecdd3;background:rgba(127,29,29,.88);border-color:#fb7185;text-shadow:0 0 5px #ef4444;">狂暴</span>` + (_badgeTags ? ' ' + _badgeTags : '');
            if(_eleBadge) _badgeTags = _badgeTags ? (_badgeTags + ' ' + _eleBadge) : _eleBadge;
            
            let badges = `<div class="mob-badge-row">${_badgeTags}</div>`;
            
            let _statRow = !_showMobStatus ? '' : `${(m.bleeds && m.bleeds.length) ? `<span class="text-[11px] font-bold" style="display:inline-flex;align-items:center;line-height:1;" title="出血層數">🩸×${m.bleeds.length}</span>` : ''}${(m._burstPoison && m._burstPoison.left > 0) ? `<span class="text-[11px] font-bold" style="display:inline-flex;align-items:center;line-height:1;color:#a3e635;" title="猛爆劇毒：每秒100固定傷害（5秒）">💥毒</span>` : ''}${(m._bluntShow && state.ticks < m._bluntShow) ? `<span class="text-[11px] font-bold text-amber-300" style="display:inline-flex;align-items:center;line-height:1;" title="鈍擊：攻擊延遲中">🔨鈍</span>` : ''}${(m.hardSkin > 0) ? `<span class="text-[11px] font-bold text-stone-300" style="display:inline-flex;align-items:center;line-height:1;" title="硬皮值：額外物理減傷（魔法不減），可用鈍器/重擊消磨">🛡${m.hardSkin}</span>` : ''}`;

            let _hpBar = !_showMobHp ? '' : `<div class="mob-hp-bar flex justify-center mb-1" style="height:6px;"><div style="width:50px;height:5px;background:#475569;border-radius:3px;overflow:hidden;"><div style="height:100%;background:#ef4444;width:${Math.max(0, Math.min(100, Math.round((m.curHp / (m.hp || 1)) * 100)))}%;"></div></div></div>`;
            let _isBossUnit = BOSS_BIG_MAPS.includes(mapState.current) || m.boss;   
            let _scat = '';   
            let _yLift = (typeof MOB_YLIFT !== 'undefined' && MOB_YLIFT[m.n]) || 0;   
            if (!_isBossUnit && m._yScat == null) m._yScat = Math.floor(Math.random() * 40);   
            let _yTot = (_isBossUnit ? 0 : (m._yScat || 0)) + _yLift;
            if (_yTot) _scat = ` style="transform:translateY(-${_yTot}px);"`;
            
            let _sfCls = '';
            if (m.siegeEnemy && m.race === '建築' && typeof SIEGE_BUILD_POS !== 'undefined' && SIEGE_BUILD_POS[m.n]) {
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
                let _crownAvatar = m._pvpAvatar === '公主' ? '公主' : '王子';
                let _crownAnchor = _crownAvatar === '公主' ? [33, 82] : [58, 87];
                _npcClanCrown = `<img class="npc-clan-castle-crown" src="assets/ui/castle-crown.gif?v=v3.6.22" alt="" aria-hidden="true" draggable="false" style="left:${_crownAnchor[0]}px;bottom:${_crownAnchor[1]}px;">`;
            }
            let _npcClanNameTag = m._npcClanName
                ? `<span class="text-[10px] font-bold text-cyan-200 whitespace-nowrap">［${m._npcClanLeader ? '盟主・' : ''}${m._npcClanName}］</span>`
                : '';
            _slotHtmls[_k] = `<div class="mob-target ${act}${_rageNow ? ' mob-raging' : ''}${_rowCls}${BOSS_BIG_MAPS.includes(mapState.current) ? ' boss-slot' : (m.boss ? ' boss-zoom' : '')}${_sfCls}" data-uid="${m.uid}"${_scat}>
                        <div class="flex flex-wrap justify-center items-center gap-1 text-sm mb-1 mob-name">
                            <span class="${getMobNameClass(m)}" title="${m.n}${m._npcClanName ? '・' + m._npcClanName : ''}"${(typeof pvpNameStyle === 'function') ? pvpNameStyle(m) : ''}>${m.n}</span>${_npcClanNameTag}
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
            if (typeof logCombat === 'function') logCombat(`<span class="font-bold" style="color:#fecdd3;text-shadow:0 0 7px #ef4444;">【頭目狂暴】</span><span class="${getMobColor(m.lv)}">${m.n}</span> 的力量失控！命中提升 ${hitUp}%、傷害提升 ${dmgUp}%！`, 'enemy', 'enemy');
        } catch(e) {}
        try { vfxBossRage(m); } catch(e) {}
    }
    _vfxRequestFlush();
}














const MOB_ANIM_FPS = 8;            
const MOB_ANIM_MAX_FRAMES = 60;    

const MOB_YLIFT = { '法利昂': 30 };   







const PVP_DUEL_FOE_POS = { left: 58, top: 70 };
const SIEGE_BUILD_POS = {
    '肯特城門': { left: 40, top: 33 }, '風木城門': { left: 41, top: 23 }, '海音城門': { left: 39, top: 23 },
    '肯特守護塔': { left: 50, top: 48 }, '風木守護塔': { left: 50, top: 48 }, '海音守護塔': { left: 50, top: 48 }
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


const MOB_ANIM_NAMES = new Set([  '提卡爾杰弗雷庫(雄)', '提卡爾杰弗雷庫(雌)', '提卡爾艾庫卡伊拉(藍)', '提卡爾艾庫卡伊拉(黃)', '提卡爾艾庫尤卡(白)', '提卡爾艾庫尤卡(藍)', '提卡爾艾庫巴拉', '提卡爾艾庫巴拉(紅)', '提卡爾艾庫艾托', '提卡爾艾庫艾托(枯竭)', '提卡爾艾庫阿茲特', '提卡爾艾庫阿茲特(黃)', '提卡爾薩德司卡(紅)', '提卡爾薩德司卡(紫)', '提卡爾薩德提歐(藍)', '提卡爾薩德提歐(黃)', '提卡爾薩德泥偶', '提卡爾薩德泥偶(黑)', '海音守護塔','肯特守護塔', '風木守護塔', '長老．巴塔斯', '長老．艾迪爾', '長老．安迪斯', '長老．拉曼斯', '長老．泰瑪斯', '狂暴的歐姆裝甲兵', '重裝歐姆戰士', '血色術士', '長老隨從', '魂騎士', '闇黑君王', '地獄束縛犬', '地元素守護者', '火元素守護者', '血騎士', '拉斯塔巴德近衛隊隊長', '歐姆民兵', '混沌', '死亡', '混沌的司祭(野獸)', '冥法軍王海露拜', '暗殺軍王史雷佛', '混沌的司祭(飛翼)', '墳墓守護者法師', '海賊骷髏首領', '德雷克', '巨大墳墓守護者', '水元素守護者', '風元素守護者', '狂野毒牙', '狂野之毒', '狂野之魔', '高等蜥蜴人', '海賊骷髏士兵', '海賊骷髏刀手', '海賊骷髏', '曼波兔', '重裝蜥蜴人', '狂暴蜥蜴人', '奇異鸚鵡', '藍尾蜥蜴', '墮落', '楊果里恩', '變種楊果里恩', '遺忘之島楊果里恩', '墳墓守護者騎士', '深淵之主', '火焰之魔法師', '污染的地精靈', '墮落的司祭(三階)', '墮落的司祭(四階)', '墮落的司祭(五階)', '魔族暗殺團', '黑暗棲林者', '法令軍王蕾雅', '黑法師', '喚獸師', '魔獸軍王巴蘭卡', '黑暗復仇者', '金屬蜈蚣', '犰狳', '歐姆', '歐姆裝甲兵', '深淵弓箭手', '黑虎', '藏寶箱', '受詛咒的馴獸師', '拉斯塔巴德馴獸師', '馴獸師', '象牙塔惡靈', '遺忘之島多羅', '拉斯塔巴德守門人', '拉斯塔巴德近衛隊', '黑暗妖精警衛(矛)', '黑暗妖精殘兵(十字弓)', '黑暗妖精盜賊', '黑暗妖精警衛(十字弓)', '黑暗妖精殘兵(雙手劍)', '黑暗妖精殘兵(弓)', '黑暗妖精法師', '黑暗妖精士兵', '恐怖的地獄犬', '喬', '闇之精靈', '黑暗精靈使', '魔熊', '冷酷的艾莉絲', '艾莉絲', '邪惡的鐮刀死神', '不死的木乃伊王', '木乃伊王', '闇黑的騎士范德', '騎士范德', '黑暗妖精將軍', '地獄的黑豹', '黑暗妖精巡守', '黑暗妖精殘兵(法師)', '黑暗妖精魔法學徒', '黑暗妖精殘兵(劍)', '殘暴的食屍鬼', '深淵食屍鬼', '食屍鬼', '象牙塔密密', '邪惡密密', '傲慢的潔尼斯女王', '扭曲的潔尼斯女王', '夢幻之島殺人蜂', '闇影格立特', '闇精靈王', '不幸的幻象眼魔', '小幻象眼魔', '夢幻之島鎧甲守衛', '象牙塔炎魔的奴隸', '夢幻之島蘑菇', '恐怖的吸血鬼', '馬昆斯吸血鬼', '獨角獸', '夢幻之島大鬼火', '地靈之主', '深淵地靈', '深淵火靈', '火靈之主', '深淵風靈', '風靈之主', '水靈之主', '深淵水靈', '夢幻之島暴走兔', '夢幻之島鬼火', '夢幻之島閃電球', '象牙塔閃電球', '象牙塔果凍怪', '炎魔的分身', '象牙塔炎魔之影', '梅杜莎', '小惡魔', '炎魔的小惡魔', '象牙塔小惡魔', '死亡之劍', '象牙塔死亡之劍', '不滅的巫妖', '強盜', '古代巨人', '強盜頭目', '骨龍', '奇美拉', '象牙塔奇美拉', '遺忘之島巨大牛人', '殘暴的史巴托', '變形怪首領', '遺忘之島變形怪', '魔狼', '幼龍', '夢魘', '恐怖夢魘', '象牙塔翼魔', '火精靈王', '水精靈王', '土精靈王', '風精靈王', '夢幻之島火精靈王', '夢幻之島水精靈王', '夢幻之島地精靈王', '夢幻之島風精靈王', '火之牙', '風之牙', '水之牙', '地之牙', '冰人', '夢幻之島冰人', '艾爾摩士兵', '受詛咒的艾爾摩士兵', '艾爾摩將軍', '受詛咒的艾爾摩將軍', '鋼鐵高崙', '恐怖的鋼鐵高崙', '象牙塔鋼鐵高崙', '雪怪', '冰之女王', '冰之女王侍女', '冰原老虎', '冷酷冰原老虎', '夢幻之島火炎蛋', '恐怖的火炎蛋', '暗黑火焰弓箭手', '火炎蛋', '火焰弓箭手', '火焰阿西塔基奧', '爆彈花', '阿西塔基奧', '雪人', '龍蠅', '不死鳥', '伊弗利特', '恐怖的伊弗利特', '火焰烈炎獸', '烈炎獸', '暗黑火焰戰士', '火焰戰士', '夢幻之島火蜥蜴', '海星', '火蜥蜴', '熔岩高崙', '鯊魚', '龍龜', '人魚', '伊萊克頓', '奎斯坦修', '希爾黛斯', '活鎧甲', '穴居人', '蛇女', '蟹人', '變種蛇女', '象牙塔活鎧甲', '象牙塔蛇女', '遺忘之島蛇女', '鼠人', '亞力安', '人形殭屍', '侏儒', '侏儒戰士', '依詩蒂', '依詩蒂公主', '克特', '冰原狼人', '冰石高崙', '卡司特', '卡司特王', '卡士柏', '卡瑞', '受詛咒的妖魔殭屍', '史巴托', '哈士奇', '哈柏哥布林', '哈維', '哥布林', '地獄犬', '地靈', '夏洛伯', '多眼怪', '多羅', '夢幻之島冰石高崙', '妖魔', '妖魔巡守', '妖魔弓箭手', '妖魔殭屍', '妖魔法師', '妖魔鬥士', '安塔瑞斯', '安普長老', '密密', '巨人', '巨人戰士', '巨人長老', '巨大兵蟻', '巨大突擊螞蟻', '巨大鱷魚', '巨蟻', '巨蟻女皇', '巫師', '巴列斯', '巴土瑟', '巴拉卡斯', '巴風特', '強化巨蟻', '思克巴', '思克巴女皇', '怪手', '恐怖的殭屍王', '惡魔', '暗黑思克巴女皇', '暗黑萊肯', '暗黑黑騎士', '月之精靈歐薇', '月光朱利安', '朱利安', '杜賓狗', '林德拜爾', '格利芬', '歐吉', '歐熊', '歐薇', '死亡的司祭(巴風特)', '死亡的司祭(思克巴)', '死亡的殭屍王', '死亡騎士', '死神', '殘暴的骷髏斧兵', '殘暴的骷髏槍兵', '殘暴的骷髏神射手', '殘暴的骷髏鬥士', '毒蠍', '污染的安特', '污染的潘', '法利昂', '漂浮之眼', '火焰之影親衛隊(巴風特)', '火焰之靈魂(紅)', '火焰之靈魂(藍)', '炎魔的巴列斯', '炎魔的巴風特', '炎魔的思克巴', '炎魔的思克巴女皇', '炎魔的惡魔', '熊', '牧羊犬', '特羅斯王子', '狼', '狼人', '獨眼巨人', '甘地妖魔', '石頭高崙', '紅鬼魂', '紙人', '羅孚妖魔', '莫妮亞', '萊肯', '蘑菇', '蜥蜴人', '蟑螂人', '西斯', '西瑪', '變形怪', '象牙塔巴列斯之影', '象牙塔巴風特之影', '象牙塔惡魔之影', '象牙塔死神', '象牙塔石頭高崙', '象牙塔紙人', '象牙塔長者', '象牙塔黑長者', '象牙塔黑魔法師', '卡魯塔', '地獄奴隸', '巨大守護螞蟻', '白螞蟻群', '強化白螞蟻群', '巨大白螞蟻', '巨大強化白螞蟻', '冰魔', '底比斯 尖碑石奴', '底比斯 尖碑石奴(黑)', '底比斯 賀洛斯', '底比斯 凱比斯(紅)', '底比斯 凱比斯(黑)', '底比斯 聖甲蟲', '底比斯 聖甲蟲(藍)', '底比斯 巴斯', '底比斯 巴斯(紅)', '底比斯 曼陀羅草', '底比斯 曼陀羅草(白)', '底比斯 阿努比斯', '底比斯 斯芬克斯', '底比斯 斯芬克斯(黑)', '底比斯 阿努斯', '底比斯 阿努斯(黑)', '底比斯 尼荷斯', '底比斯 尼荷斯(藍)', '影魔', '象牙塔影魔', '墮落的司祭(一階)', '墮落的司祭(二階)', '艾爾摩法師', '受詛咒的艾爾摩法師', '狂暴的歐姆', '歐姆戰士', '魔蝙蝠', '墳墓守護者', '哈汀之影', '長老．琪娜', '長老．巴洛斯', '長老．巴陸德', '賽尼斯', '遺忘之島亞力安', '遺忘之島卡司特', '遺忘之島卡司特王', '遺忘之島哈維', '遺忘之島夏洛伯', '遺忘之島巨大鱷魚', '遺忘之島巨斧牛人', '遺忘之島格利芬', '遺忘之島歐熊', '遺忘之島狼人', '遺忘之島獨眼巨人', '遺忘之島萊肯', '遺忘之島蜥蜴人', '遺忘之島邪惡蜥蜴', '遺忘之島鏈鎚牛人', '遺忘之島阿魯巴', '遺忘之島飛龍', '遺忘之島食人妖精', '遺忘之島食人妖精王', '遺忘之島鱷魚', '遺忘之島黑暗精靈', '那魯加妖魔', '邪惡多眼怪', '邪惡蜥蜴', '都達瑪拉妖魔', '鋼鐵阿頓', '長老', '阿吐巴妖魔', '阿頓', '阿魯巴', '飛龍', '食人妖精', '食人妖精王', '馬庫爾', '骷髏', '骷髏弓箭手', '骷髏斧手', '骷髏槍兵', '骷髏神射手', '骷髏警衛', '骷髏鬥士', '鬼魂', '魔女賽尼斯', '魔法師喬', '鱷魚', '黑暗精靈', '黑長者', '黑騎士', '黑騎士搜索隊',   '老虎', '貓', '熊貓', '高麗幼犬', '浣熊', '聖伯納犬', '狐狸', '暴走兔', '小獵犬', '柯利', '袋鼠', '猴子',   '肯特城門', '風木城門', '海音城門',   '受詛咒的黑暗妖精鬥士', '受詛咒的黑暗妖精法師', '受詛咒的黑暗妖精騎士', '食腐獸', '特提斯', '翼龍', '吉爾塔斯', '真‧死亡騎士 冥皇丹特斯',   '嗚釜', '憤怒的嗚釜', '鎌鼬', '鎌鼬長兄', '轆轤首', '唐傘小僧', '牛鬼之子', '河童', '赤鬼', '青鬼', '鵺', '天狗', '阿修羅像', '牛鬼', '白面金毛九尾狐・玉藻', '白面金毛九尾狐・九尾', '白面金毛九尾狐・殺生石', '巨大骷髏',   '喀瑪南', '喀瑪焰', '喀瑪南王', '喀瑪焰王', '喀瑪王', '大地荒龍', '被侵蝕的安塔瑞斯', '被侵蝕的狂怒安塔瑞斯', '被侵蝕的瘋狂安塔瑞斯']);   




const MOB_ANIM_BAKED_SHADOW = new Set(['食屍鬼', '殘暴的食屍鬼', '深淵食屍鬼', '妖魔', '妖魔弓箭手', '漂浮之眼', '人形殭屍', '長老', '象牙塔長者', '卡魯塔',   '肯特城門', '風木城門', '海音城門']);   

const MOB_SHADOW_TINT = new Set(['影魔', '象牙塔影魔']);

const MOB_ANIM_BIG = new Set(['遺忘之島飛龍', '哈維', '遺忘之島哈維', '希爾黛斯']);   


const MOB_ANIM_SMALL = new Set([]);



const MOB_ANIM_SPRITE_SHADOW = new Set([  '老虎', '貓', '熊貓', '高麗幼犬', '浣熊', '聖伯納犬', '狐狸', '暴走兔', '小獵犬', '柯利', '袋鼠', '猴子',   '提卡爾杰弗雷庫(雄)', '提卡爾杰弗雷庫(雌)', '提卡爾艾庫卡伊拉(藍)', '提卡爾艾庫卡伊拉(黃)', '提卡爾艾庫尤卡(白)', '提卡爾艾庫尤卡(藍)', '提卡爾艾庫巴拉', '提卡爾艾庫巴拉(紅)', '提卡爾艾庫艾托', '提卡爾艾庫艾托(枯竭)', '提卡爾艾庫阿茲特', '提卡爾艾庫阿茲特(黃)', '提卡爾薩德司卡(紅)', '提卡爾薩德司卡(紫)', '提卡爾薩德提歐(藍)', '提卡爾薩德提歐(黃)', '提卡爾薩德泥偶', '提卡爾薩德泥偶(黑)', '長老．巴塔斯','長老．艾迪爾', '長老．安迪斯', '長老．拉曼斯', '長老．泰瑪斯', '狂暴的歐姆裝甲兵', '重裝歐姆戰士', '血色術士', '長老隨從', '魂騎士', '闇黑君王', '地獄束縛犬', '地元素守護者', '火元素守護者', '血騎士', '拉斯塔巴德近衛隊隊長', '歐姆民兵', '混沌', '死亡', '混沌的司祭(野獸)', '冥法軍王海露拜', '暗殺軍王史雷佛', '混沌的司祭(飛翼)', '墳墓守護者法師', '海賊骷髏首領', '德雷克', '巨大墳墓守護者', '水元素守護者', '風元素守護者', '狂野毒牙', '狂野之毒', '狂野之魔', '高等蜥蜴人', '海賊骷髏士兵', '海賊骷髏刀手', '海賊骷髏', '曼波兔', '重裝蜥蜴人', '狂暴蜥蜴人', '奇異鸚鵡', '藍尾蜥蜴', '墮落', '墳墓守護者騎士', '火焰之魔法師', '墮落的司祭(三階)', '墮落的司祭(四階)', '墮落的司祭(五階)', '魔族暗殺團', '黑暗棲林者', '法令軍王蕾雅', '黑法師', '喚獸師', '魔獸軍王巴蘭卡', '黑暗復仇者', '金屬蜈蚣', '犰狳', '歐姆', '歐姆裝甲兵', '深淵弓箭手', '石頭高崙', '象牙塔石頭高崙', '黑虎', '藏寶箱', '受詛咒的馴獸師', '拉斯塔巴德馴獸師', '馴獸師', '遺忘之島多羅', '月之精靈歐薇', '歐薇', '拉斯塔巴德守門人', '拉斯塔巴德近衛隊', '黑暗妖精警衛(矛)', '黑暗妖精殘兵(十字弓)', '黑暗妖精盜賊', '黑暗妖精警衛(十字弓)', '黑暗妖精殘兵(雙手劍)', '黑暗妖精殘兵(弓)', '黑暗妖精法師', '黑暗妖精士兵', '恐怖的地獄犬', '喬', '黑暗精靈使', '魔熊', '特羅斯王子', '依詩蒂公主', '依詩蒂', '冷酷的艾莉絲', '艾莉絲', '阿頓', '鋼鐵阿頓', '邪惡的鐮刀死神', '不死的木乃伊王', '木乃伊王', '闇黑的騎士范德', '騎士范德', '黑暗妖精將軍', '地獄的黑豹', '黑暗妖精巡守', '黑暗妖精殘兵(法師)', '黑暗妖精魔法學徒', '黑暗妖精殘兵(劍)', '象牙塔密密', '邪惡密密', '傲慢的潔尼斯女王', '扭曲的潔尼斯女王', '夢幻之島殺人蜂', '闇影格立特', '不幸的幻象眼魔', '小幻象眼魔', '夢幻之島鎧甲守衛', '象牙塔炎魔的奴隸', '夢幻之島蘑菇', '恐怖的殭屍王', '死亡的殭屍王', '恐怖的吸血鬼', '馬昆斯吸血鬼', '獨角獸', '夢幻之島暴走兔', '象牙塔果凍怪', '林德拜爾', '炎魔的分身', '象牙塔炎魔之影', '梅杜莎', '小惡魔', '炎魔的小惡魔', '象牙塔小惡魔', '死亡之劍', '象牙塔死亡之劍', '不滅的巫妖', '強盜', '古代巨人', '強盜頭目', '骨龍', '奇美拉', '象牙塔奇美拉', '遺忘之島巨大牛人', '變形怪', '哈士奇', '變形怪首領', '遺忘之島變形怪', '魔狼', '幼龍', '夢魘', '恐怖夢魘', '象牙塔翼魔', '冰人', '夢幻之島冰人', '艾爾摩士兵', '受詛咒的艾爾摩士兵', '艾爾摩將軍', '受詛咒的艾爾摩將軍', '鋼鐵高崙', '恐怖的鋼鐵高崙', '象牙塔鋼鐵高崙', '雪怪', '冰之女王', '冰之女王侍女', '冰原老虎', '冷酷冰原老虎', '夢幻之島火炎蛋', '恐怖的火炎蛋', '暗黑火焰弓箭手', '火炎蛋', '火焰弓箭手', '火焰阿西塔基奧', '爆彈花', '阿西塔基奧', '雪人', '龍蠅', '巴拉卡斯', '不死鳥', '伊弗利特', '恐怖的伊弗利特', '火焰烈炎獸', '烈炎獸', '暗黑火焰戰士', '火焰戰士', '夢幻之島火蜥蜴', '海星', '火蜥蜴', '熔岩高崙', '鯊魚', '龍龜', '熊', '人魚', '伊萊克頓', '奎斯坦修', '希爾黛斯', '活鎧甲', '穴居人', '蛇女', '蟹人', '變種蛇女', '象牙塔活鎧甲', '象牙塔蛇女', '遺忘之島蛇女', '鼠人', '法利昂', '蟑螂人', '亞力安', '侏儒戰士', '克特', '冰原狼人', '冰石高崙', '卡司特', '卡司特王', '卡士柏', '卡瑞', '受詛咒的妖魔殭屍', '史巴托', '殘暴的史巴托', '哈柏哥布林', '哈維', '哥布林', '地獄犬', '地靈', '多眼怪', '多羅', '夢幻之島冰石高崙', '妖魔巡守', '妖魔殭屍', '妖魔法師', '安塔瑞斯', '安普長老', '密密', '巨人', '巨人戰士', '巨人長老', '巨大兵蟻', '巨大突擊螞蟻', '巨大鱷魚', '巨蟻', '巨蟻女皇', '巫師', '巴列斯', '巴土瑟', '巴風特', '強化巨蟻', '思克巴', '思克巴女皇', '怪手', '惡魔', '暗黑思克巴女皇', '暗黑萊肯', '暗黑黑騎士', '月光朱利安', '朱利安', '杜賓狗', '格利芬', '歐吉', '歐熊', '死亡的司祭(巴風特)', '死亡的司祭(思克巴)', '死亡騎士', '死神', '殘暴的骷髏斧兵', '殘暴的骷髏槍兵', '殘暴的骷髏神射手', '殘暴的骷髏鬥士', '毒蠍', '污染的安特', '污染的潘', '火焰之影親衛隊(巴風特)', '火焰之靈魂(紅)', '火焰之靈魂(藍)', '炎魔的巴列斯', '炎魔的巴風特', '炎魔的思克巴', '炎魔的思克巴女皇', '炎魔的惡魔', '牧羊犬', '狼', '狼人', '獨眼巨人', '甘地妖魔', '紅鬼魂', '紙人', '羅孚妖魔', '莫妮亞', '萊肯', '蘑菇', '蜥蜴人', '西斯', '西瑪', '象牙塔巴列斯之影', '象牙塔巴風特之影', '象牙塔惡魔之影', '象牙塔死神', '象牙塔紙人', '象牙塔黑長者', '象牙塔黑魔法師', '地獄奴隸', '巨大守護螞蟻', '白螞蟻群', '強化白螞蟻群', '巨大白螞蟻', '巨大強化白螞蟻', '冰魔', '底比斯 尖碑石奴', '底比斯 尖碑石奴(黑)', '底比斯 賀洛斯', '底比斯 凱比斯(紅)', '底比斯 凱比斯(黑)', '底比斯 聖甲蟲', '底比斯 聖甲蟲(藍)', '底比斯 巴斯', '底比斯 巴斯(紅)', '底比斯 曼陀羅草', '底比斯 曼陀羅草(白)', '底比斯 阿努比斯', '底比斯 斯芬克斯', '底比斯 斯芬克斯(黑)', '底比斯 阿努斯', '底比斯 阿努斯(黑)', '底比斯 尼荷斯', '底比斯 尼荷斯(藍)', '墮落的司祭(一階)', '墮落的司祭(二階)', '艾爾摩法師', '受詛咒的艾爾摩法師', '狂暴的歐姆', '歐姆戰士', '魔蝙蝠', '墳墓守護者', '哈汀之影', '長老．琪娜', '長老．巴洛斯', '長老．巴陸德', '賽尼斯', '遺忘之島亞力安', '遺忘之島卡司特', '遺忘之島卡司特王', '遺忘之島哈維', '遺忘之島巨大鱷魚', '遺忘之島巨斧牛人', '遺忘之島格利芬', '遺忘之島歐熊', '遺忘之島狼人', '遺忘之島獨眼巨人', '遺忘之島萊肯', '遺忘之島蜥蜴人', '遺忘之島邪惡蜥蜴', '遺忘之島鏈鎚牛人', '遺忘之島阿魯巴', '遺忘之島飛龍', '遺忘之島食人妖精', '遺忘之島食人妖精王', '遺忘之島鱷魚', '遺忘之島黑暗精靈', '那魯加妖魔', '邪惡多眼怪', '邪惡蜥蜴', '都達瑪拉妖魔', '阿吐巴妖魔', '阿魯巴', '飛龍', '食人妖精', '食人妖精王', '馬庫爾', '骷髏', '骷髏弓箭手', '骷髏斧手', '骷髏槍兵', '骷髏神射手', '骷髏警衛', '骷髏鬥士', '鬼魂', '魔女賽尼斯', '魔法師喬', '鱷魚', '黑暗精靈', '黑長者', '黑騎士', '黑騎士搜索隊',   '受詛咒的黑暗妖精鬥士', '受詛咒的黑暗妖精法師', '受詛咒的黑暗妖精騎士', '食腐獸', '特提斯', '翼龍', '吉爾塔斯', '真‧死亡騎士 冥皇丹特斯',   '嗚釜', '憤怒的嗚釜', '鎌鼬', '鎌鼬長兄', '轆轤首', '唐傘小僧', '牛鬼之子', '河童', '赤鬼', '青鬼', '鵺', '天狗', '阿修羅像', '牛鬼', '白面金毛九尾狐・玉藻', '白面金毛九尾狐・九尾', '白面金毛九尾狐・殺生石', '巨大骷髏',   '喀瑪南', '喀瑪焰', '喀瑪南王', '喀瑪焰王', '喀瑪王', '大地荒龍', '被侵蝕的安塔瑞斯', '被侵蝕的狂怒安塔瑞斯', '被侵蝕的瘋狂安塔瑞斯']);   

const MOB_ANIM_WEAPON_FX = new Set([  '提卡爾艾庫巴拉', '提卡爾艾庫巴拉(紅)', '提卡爾艾庫阿茲特', '提卡爾艾庫阿茲特(黃)', '提卡爾薩德司卡(紅)', '提卡爾薩德司卡(紫)', '提卡爾薩德提歐(藍)', '提卡爾薩德提歐(黃)', '長老．艾迪爾','長老．拉曼斯', '血色術士', '長老隨從', '魂騎士', '闇黑君王', '地獄束縛犬', '地元素守護者', '火元素守護者', '血騎士', '混沌', '死亡', '暗殺軍王史雷佛', '德雷克', '巨大墳墓守護者', '風元素守護者', '墳墓守護者騎士', '深淵之主', '深淵風靈', '火靈之主', '水靈之主', '墮落的司祭(四階)', '墮落的司祭(五階)', '魔族暗殺團', '黑暗棲林者', '法令軍王蕾雅', '黑法師', '喚獸師', '魔獸軍王巴蘭卡', '黑虎', '魔熊', '邪惡的鐮刀死神', '不死的木乃伊王', '闇黑的騎士范德', '夢幻之島殺人蜂', '恐怖的吸血鬼', '馬昆斯吸血鬼', '炎魔的分身', '象牙塔炎魔之影', '死亡之劍', '象牙塔死亡之劍', '遺忘之島巨大牛人', '變形怪首領', '夢魘', '恐怖夢魘', '象牙塔翼魔', '鋼鐵高崙', '恐怖的鋼鐵高崙', '象牙塔鋼鐵高崙', '死亡騎士', '卡瑞', '巨蟻女皇', '伊萊克頓', '希爾黛斯', '法利昂', '夢幻之島火蜥蜴', '火蜥蜴', '熔岩高崙', '伊弗利特', '恐怖的伊弗利特', '火焰烈炎獸', '烈炎獸', '暗黑火焰戰士', '火焰戰士', '不死鳥', '暗黑火焰弓箭手', '火焰弓箭手', '火焰阿西塔基奧', '阿西塔基奧', '爆彈花', '龍蠅', '巴拉卡斯', '冰之女王侍女', '底比斯 尖碑石奴', '底比斯 尖碑石奴(黑)', '底比斯 賀洛斯', '底比斯 阿努比斯', '底比斯 阿努斯', '底比斯 阿努斯(黑)', '墳墓守護者', '哈汀之影', '長老．琪娜', '長老．巴洛斯', '墮落的司祭(二階)', '惡魔', '炎魔的惡魔', '象牙塔惡魔之影', '象牙塔果凍怪',   '鎌鼬', '鎌鼬長兄', '白面金毛九尾狐・九尾']);   

const MOB_ANIM_WEAPON_FX2 = new Set(['德雷克', '夢幻之島殺人蜂', '伊弗利特', '恐怖的伊弗利特', '龍蠅', '冰之女王侍女']);   



const MOB_ANIM_SKILL_FX = {
    
    '被侵蝕的安塔瑞斯':       { startPfx: 'skill_effect', anchored: { ox: -50, oy: 162, bw: 371, bh: 332 } },
    '被侵蝕的狂怒安塔瑞斯':   { startPfx: 'skill_effect', anchored: { ox: -50, oy: 162, bw: 371, bh: 332 } },
    '被侵蝕的瘋狂安塔瑞斯':   { startPfx: 'skill_effect', anchored: { ox: -50, oy: 162, bw: 371, bh: 332 } },
    '死亡騎士':     { startPfx: 'skill_effect_start', endPfx: 'skill_effect_end', h: 1.6, ay: 0.55 },
    '真‧死亡騎士 冥皇丹特斯': { startPfx: 'skill_effect_start', endPfx: 'skill_effect_end', h: 1.6, ay: 0.55 },   
    '卡瑞':         { startPfx: 'skill_effect_start', endPfx: 'skill_effect_end', h: 1.6, ay: 0.55 },
    '卡士柏':       { startPfx: 'cast', h: 0.45, ay: 0.5, feet: true, lift: 0.2 },   
    '巴土瑟':       { startPfx: 'cast', h: 0.45, ay: 0.5, feet: true, lift: 0.2 },
    '馬庫爾':       { startPfx: 'cast', h: 0.45, ay: 0.5, feet: true, lift: 0.2 },
    '黑長者':       { startPfx: 'cast', h: 0.45, ay: 0.5, feet: true, lift: 0.2 },
    '巫師':         { startPfx: 'cast', h: 0.45, ay: 0.5, feet: true, lift: 0.2 },
    '西瑪':         { startPfx: 'cast', h: 0.45, ay: 0.5, feet: true, lift: 0.2 },
    '象牙塔黑長者':  { startPfx: 'cast', h: 0.45, ay: 0.5, feet: true, lift: 0.2 },
    '地獄犬':       { startPfx: 'skill_effect', anchored: { ox: -37, oy: 28, bw: 69, bh: 65 } },   
    
    
    
    '安塔瑞斯':     { startPfx: 'skill_effect', anchored: { ox: 161, oy: 135, bw: 425, bh: 307 }, delayF: 8, endHoldF: 2 },   
    '吉爾塔斯':     { startPfx: 'skill_effect', anchored: { ox: 111, oy: 67, bw: 463, bh: 377 } },   
    
    '亞力安':       { startPfx: 'skill_effect', anchored: { ox: 44, oy: 31, bw: 134, bh: 114 } },
    '遺忘之島亞力安': { startPfx: 'skill_effect', anchored: { ox: 44, oy: 31, bw: 134, bh: 114 } },
    '安普長老':     { startPfx: 'skill_effect', anchored: { ox: -13, oy: 25, bw: 66, bh: 46 } },
    '思克巴':       { startPfx: 'skill_effect', anchored: { ox: -42, oy: -51, bw: 89, bh: 98 } },
    '思克巴女皇':    { startPfx: 'skill_effect', anchored: { ox: -42, oy: -51, bw: 89, bh: 98 } },
    '暗黑思克巴女皇':  { startPfx: 'skill_effect', anchored: { ox: -42, oy: -51, bw: 89, bh: 98 } },
    '死亡的司祭(思克巴)': { startPfx: 'skill_effect', anchored: { ox: -42, oy: -51, bw: 89, bh: 98 } },
    '炎魔的思克巴':   { startPfx: 'skill_effect', anchored: { ox: -42, oy: -51, bw: 89, bh: 98 } },
    '炎魔的思克巴女皇': { startPfx: 'skill_effect', anchored: { ox: -42, oy: -51, bw: 89, bh: 98 } },
    '惡魔':         { startPfx: 'skill_effect', anchored: { ox: -106, oy: -99, bw: 157, bh: 149 } },
    '炎魔的惡魔':     { startPfx: 'skill_effect', anchored: { ox: -106, oy: -99, bw: 157, bh: 149 } },
    '象牙塔惡魔之影':  { startPfx: 'skill_effect', anchored: { ox: -106, oy: -99, bw: 157, bh: 149 } },
    '邪惡蜥蜴':     { startPfx: 'skill_effect', anchored: { ox: 68, oy: -40, bw: 186, bh: 123 } },
    '遺忘之島邪惡蜥蜴': { startPfx: 'skill_effect', anchored: { ox: 68, oy: -40, bw: 186, bh: 123 } },
    '飛龍':         { startPfx: 'skill_effect', anchored: { ox: -179, oy: -2, bw: 370, bh: 307 } },
    '遺忘之島飛龍':   { startPfx: 'skill_effect', anchored: { ox: -179, oy: -2, bw: 370, bh: 307 } },
    '黑暗精靈':     { startPfx: 'skill_effect', anchored: { ox: -45, oy: 30, bw: 56, bh: 85 } },
    '遺忘之島黑暗精靈': { startPfx: 'skill_effect', anchored: { ox: -45, oy: 30, bw: 56, bh: 85 } },
    '黑法師':       { startPfx: 'skill_effect', anchored: { ox: 39, oy: 50, bw: 97, bh: 130 } },   
    
    '伊萊克頓':     { startPfx: 'skill_effect', anchored: { ox: 27, oy: -13, bw: 217, bh: 150 } },
    '希爾黛斯':     { startPfx: 'skill_effect', anchored: { ox: 184, oy: 159, bw: 399, bh: 300 } },   
    '法利昂':       { startPfx: 'skill_effect', anchored: { ox: 39, oy: 129, bw: 375, bh: 249 } },
    
    '伊弗利特':     { startPfx: 'skill_effect', anchored: { ox: 19, oy: 77, bw: 135, bh: 203 } },
    '恐怖的伊弗利特': { startPfx: 'skill_effect', anchored: { ox: 19, oy: 77, bw: 135, bh: 203 } },
    '火焰烈炎獸':   { startPfx: 'skill_effect', anchored: { ox: 59, oy: 31, bw: 133, bh: 124 } },
    '烈炎獸':       { startPfx: 'skill_effect', anchored: { ox: 59, oy: 31, bw: 133, bh: 124 } },
    
    '不死鳥':       { startPfx: 'skill_effect', startPfx2: 'skill_effect2', anchored: { ox: 252, oy: 8, bw: 640, bh: 477 } },
    
    '巴拉卡斯':     { startPfx: 'skill_effect', anchored: { ox: 286, oy: 189, bw: 578, bh: 407 } },
    
    '梅杜莎':       { startPfx: 'skill_effect', anchored: { ox: 18, oy: -10, bw: 101, bh: 71 } },
    '小惡魔':       { startPfx: 'skill_effect', anchored: { ox: 7, oy: -5, bw: 81, bh: 114 } },
    '炎魔的小惡魔':   { startPfx: 'skill_effect', anchored: { ox: 7, oy: -5, bw: 81, bh: 114 } },
    '象牙塔小惡魔':   { startPfx: 'skill_effect', anchored: { ox: 7, oy: -5, bw: 81, bh: 114 } },
    '不滅的巫妖':     { startPfx: 'skill_effect', anchored: { ox: 1, oy: -9, bw: 173, bh: 212 } },
    
    '林德拜爾':     { startPfx: 'skill_effect', anchored: { ox: 226, oy: 338, bw: 441, bh: 497 } },
    
    '水靈之主':     { startPfx: 'skill_effect', anchored: { ox: 184, oy: 159, bw: 399, bh: 256 } },   
    '深淵水靈':     { startPfx: 'skill_effect', anchored: { ox: 43, oy: 76, bw: 163, bh: 156 } },
    '深淵之主':     { startPfx: 'skill_effect', anchored: { ox: -120, oy: -98, bw: 142, bh: 149 } },   
    '高等蜥蜴人':   { startPfx: 'skill_effect', anchored: { ox: 21, oy: 3, bw: 87, bh: 101 } },   
    '曼波兔':       { startPfx: 'skill_effect', anchored: { ox: -93, oy: 20, bw: 74, bh: 134 } },   
    '墮落':         { startPfx: 'skill_effect', anchored: { ox: 50, oy: -30, bw: 221, bh: 283 } },   
    '德雷克':       { startPfx: 'skill_effect', anchored: { ox: 25, oy: 23, bw: 167, bh: 158 } },   
    '血色術士':     { startPfx: 'skill_effect', anchored: { ox: 70, oy: 108, bw: 163, bh: 214 } },   
    '長老．艾迪爾':  { startPfx: 'skill_effect', anchored: { ox: 71, oy: 34, bw: 135, bh: 131 } },   
    '闇黑君王':     { startPfx: 'skill_effect', anchored: { ox: -19, oy: 19, bw: 156, bh: 203 } },   
    '死亡':         { startPfx: 'skill_effect', anchored: { ox: 3, oy: -36, bw: 153, bh: 122 } },   
    '冥法軍王海露拜': { startPfx: 'skill_effect', anchored: { ox: -17, oy: 3, bw: 115, bh: 117 } },   
    
    '恐怖的吸血鬼': { startPfx: 'skill_effect', anchored: { ox: -40, oy: -39, bw: 74, bh: 92 } },
    '馬昆斯吸血鬼': { startPfx: 'skill_effect', anchored: { ox: -40, oy: -39, bw: 74, bh: 92 } },
    
    '不幸的幻象眼魔': { startPfx: 'skill_effect', anchored: { ox: -24, oy: -31, bw: 172, bh: 246 } },
    '小幻象眼魔':   { startPfx: 'skill_effect', anchored: { ox: -24, oy: -31, bw: 172, bh: 246 } },
    
    '傲慢的潔尼斯女王': { startPfx: 'skill_effect', anchored: { ox: -58, oy: -30, bw: 128, bh: 116 } },   
    '扭曲的潔尼斯女王': { startPfx: 'skill_effect', anchored: { ox: 45, oy: 36, bw: 128, bh: 118 } },
    
    '黑暗精靈使': { startPfx: 'skill_effect', anchored: { ox: 11, oy: -28, bw: 54, bh: 83 } },
    
    '黑暗妖精法師': { startPfx: 'skill_effect', anchored: { ox: 22, oy: -22, bw: 78, bh: 133 } },
    '恐怖的地獄犬': { startPfx: 'skill_effect', anchored: { ox: -37, oy: 28, bw: 69, bh: 65 } },
    
    '哈汀之影':     { startPfx: 'skill_effect', anchored: { ox: 21, oy: 75, bw: 100, bh: 183 } },   
    '長老．琪娜':   { startPfx: 'skill_effect', anchored: { ox: 71, oy: -4, bw: 186, bh: 185 } },   
    '長老．巴洛斯': { startPfx: 'skill_effect', anchored: { ox: -19, oy: -14, bw: 178, bh: 141 } }, 
    '長老．巴陸德': { startPfx: 'skill_effect', anchored: { ox: 26, oy: 87, bw: 130, bh: 220 } },   
    
    '冰之女王':       { startPfx: 'skill_effect', endPfx: 'skill_effect2', anchored: { ox: -48, oy: 50, bw: 165, bh: 162 } },   
    '底比斯 賀洛斯':   { startPfx: 'skill_effect', anchored: { ox: 16, oy: -41, bw: 221, bh: 174 } },   
    '底比斯 阿努比斯': { startPfx: 'skill_effect1', startPfx2: 'skill_effect2', startPfx3: 'skill_effect3', anchored: { ox: -67, oy: -152, bw: 97, bh: 189 } },   
    
    '底比斯 斯芬克斯':     { startPfx: 'skill_effect', anchored: { ox: 52, oy: 0, bw: 128, bh: 139 } },   
    '底比斯 斯芬克斯(黑)': { startPfx: 'skill_effect', anchored: { ox: 23, oy: 48, bw: 133, bh: 117 } },  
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


const MOB_ANIM_ALIAS = { '老虎': '虎男',   
    '被侵蝕的狂怒安塔瑞斯': '被侵蝕的安塔瑞斯', '被侵蝕的瘋狂安塔瑞斯': '被侵蝕的安塔瑞斯',   
    
    
    '阿頓': '玩家男騎士', '鋼鐵阿頓': '玩家男騎士', '依詩蒂': '玩家女騎士',
    '特羅斯王子': '玩家王子', '依詩蒂公主': '玩家公主',
    '朱利安': '玩家男妖精', '月光朱利安': '玩家男妖精', '歐薇': '玩家女妖精', '月之精靈歐薇': '玩家女妖精',
    '喬': '玩家男法師', '魔法師喬': '玩家男法師', '賽尼斯': '玩家女法師', '魔女賽尼斯': '玩家女法師',
    '闇影格立特': '玩家男黑暗妖精' };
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





const MOB_ANIM_8DIR = new Set(['杜賓狗',     '哈柏哥布林', '甘地妖魔', '都達瑪拉妖魔', '妖魔巡守', '狂野毒牙', '狂野之毒', '狂野之魔', '食人妖精', '食人妖精王', '狂暴蜥蜴人', '重裝蜥蜴人', '魔狼', '魔蝙蝠', '巨大守護螞蟻', '強化白螞蟻群', '巨大強化白螞蟻', '地獄奴隸', '闇精靈王', '狼', '熊', '哈士奇', '牧羊犬',  '老虎', '貓', '熊貓', '高麗幼犬', '浣熊', '聖伯納犬', '狐狸', '暴走兔', '小獵犬', '柯利', '袋鼠', '猴子']);   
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






const MORPH_BATTLE_ANIM = new Set(['克特', '卡司特王', '思克巴女皇', '死亡騎士', '炎魔', '白金法師', '白金騎士', '艾莉絲', '銀光法師', '銀光騎士', '騎士范德', '黃金法師', '黃金騎士', '黑暗法師', '黑暗騎士',
    '亞力安', '人形殭屍', '侏儒', '哥布林', '地靈', '多羅', '妖魔', '妖魔弓箭手', '小惡魔', '巴列斯', '巴風特', '思克巴', '惡魔', '歐吉', '死亡', '狼人', '萊肯', '食人妖精王', '食屍鬼', '骷髏弓箭手', '骷髏斧手', '骷髏槍兵', '黑暗妖精刺客',   
    '反王肯恩', '吸血鬼', '巨人', '白金巡守', '賽尼斯', '銀光巡守', '阿魯巴', '黃金巡守', '黑暗巡守', '黑暗精靈',   
    '卡士柏', '史巴托', '妖魔巡守', '妖魔鬥士', '巨大牛人', '巴土瑟', '暴走兔', '果凍怪', '格利芬', '歐姆民兵', '獨眼巨人', '甘地妖魔', '石頭高崙', '紙人', '羅孚妖魔', '西瑪', '那魯加妖魔', '都達瑪拉妖魔', '重裝歐姆', '長老', '阿吐巴妖魔', '雪怪', '食人妖精', '馬庫爾', '骷髏', '黑暗妖精運送員', '黑長者', '黑騎士',   
    '真死亡騎士 冥皇丹特斯', '烈焰的死亡騎士', '莉絲安']);   
const MORPH_BATTLE_ALIAS = { '真‧死亡騎士': '死亡騎士', '真‧克特': '克特', '高等黑暗精靈': '黑暗精靈' };   




const MORPH_ANIM_3DIR = new Set(['烈焰的死亡騎士', '真死亡騎士 冥皇丹特斯', '莉絲安',
    '人形殭屍', '侏儒', '克特', '卡司特王', '卡士柏', '反王肯恩', '吸血鬼', '哥布林', '地靈', '多羅', '妖魔', '妖魔鬥士', '小惡魔', '巨人', '巴列斯', '巴土瑟', '巴風特', '思克巴', '思克巴女皇', '惡魔', '暴走兔', '果凍怪', '格利芬', '歐吉', '歐姆民兵', '死亡', '死亡騎士', '炎魔', '獨眼巨人', '甘地妖魔', '白金巡守', '白金法師', '白金騎士', '石頭高崙', '紙人', '艾莉絲', '萊肯', '西瑪', '賽尼斯', '銀光巡守', '銀光法師', '銀光騎士', '長老', '阿魯巴', '雪怪', '食人妖精', '食屍鬼', '馬庫爾', '騎士范德', '骷髏弓箭手', '骷髏斧手', '骷髏槍兵', '黃金巡守', '黃金法師', '黃金騎士', '黑暗巡守', '黑暗法師', '黑暗精靈', '黑暗騎士', '黑長者', '黑騎士',
    '骷髏', '史巴托',   
    '妖魔巡守', '羅孚妖魔', '那魯加妖魔', '都達瑪拉妖魔', '阿吐巴妖魔',   
    '狼人', '巨大牛人', '重裝歐姆', '食人妖精王', '黑暗妖精刺客', '黑暗妖精運送員',   
    '妖魔弓箭手',   
    '亞力安']);   




const CLASS_BATTLE_ANIM = new Set(['男騎士', '女騎士', '男妖精', '女妖精', '王子', '公主', '男法師', '女法師', '男黑暗妖精', '女黑暗妖精', '男龍騎士', '女龍騎士', '男幻術士', '女幻術士', '男戰士', '女戰士']);   
const CLASS_ANIM_WPN_KEY = { '匕首': 'dagger', '單手劍': 'sword1', '雙手劍': 'sword2', '單手鈍器': 'blunt', '雙手鈍器': 'blunt', '弓': 'bow', '十字弓': 'bow', '單手矛': 'spear', '雙手矛': 'spear', '魔杖': 'wand', '雙刀': 'dual', '鋼爪': 'claw', '鎖鏈劍': 'chainsword', '奇古獸': 'qigu' };   

const CLASS_ANIM_SETS = {
    '男騎士':     { w: ['unarmed','sword2','dagger','sword1','blunt','bow','spear'], fb: 'sword1' },
    '女騎士':     { w: ['unarmed','sword2','dagger','sword1','blunt','bow','spear'], fb: 'sword1' },
    '男妖精':     { w: ['unarmed','bow','dagger','sword1','blunt','spear'], fb: 'sword1' },
    '女妖精':     { w: ['unarmed','bow','dagger','sword1','blunt','spear'], fb: 'sword1' },
    '王子':       { w: ['unarmed','sword1','dagger','spear','bow','blunt','sword2'], fb: 'sword1' },
    '公主':       { w: ['unarmed','sword1','blunt','dagger','spear','sword2','bow'], fb: 'sword1' },
    '男法師':     { w: ['unarmed','dagger','sword1','wand','bow','spear','blunt'], fb: 'wand' },
    '女法師':     { w: ['unarmed','wand','dagger','sword1','spear','bow','blunt'], fb: 'wand' },
    '男黑暗妖精': { w: ['unarmed','dagger','sword1','bow','dual','claw','gauntlet'], fb: 'dagger' },
    '女黑暗妖精': { w: ['unarmed','dagger','sword1','bow','dual','claw','gauntlet'], fb: 'dagger' },
    '男龍騎士':   { w: ['unarmed','sword1','sword2','blunt','chainsword','gauntlet'], fb: 'sword1' },
    '女龍騎士':   { w: ['unarmed','sword2','sword1','blunt','chainsword','gauntlet'], fb: 'sword1' },
    '男幻術士':   { w: ['unarmed','blunt','wand','bow','qigu'], fb: 'wand' },
    '女幻術士':   { w: ['unarmed','blunt','wand','bow','qigu'], fb: 'wand' },
    '男戰士':     { w: ['unarmed','dblunt','blunt','spear','sword2'], fb: 'sword2' },
    '女戰士':     { w: ['unarmed','blunt','dblunt','spear','sword2'], fb: 'sword2' }
};



const TRUE_SHANNA_ANIM_SETS = {
    '王子':       { w: ['unarmed','sword1','dagger','spear','bow','blunt','sword2'], fb: 'sword1' },
    '公主':       { w: ['unarmed','sword1','dagger','spear','bow','blunt','sword2'], fb: 'sword1' },
    '男騎士':     { w: ['unarmed','sword1','dagger','spear','bow','blunt','sword2'], fb: 'sword1' },
    '女騎士':     { w: ['unarmed','sword1','dagger','spear','bow','blunt','sword2'], fb: 'sword1' },
    '男妖精':     { w: ['unarmed','bow','dagger','sword1','blunt','spear'], fb: 'sword1' },
    '女妖精':     { w: ['unarmed','bow','dagger','sword1','blunt','spear'], fb: 'sword1' },
    '男法師':     { w: ['unarmed','dagger','sword1','wand','bow','spear','blunt'], fb: 'wand' },
    '女法師':     { w: ['unarmed','dagger','sword1','wand','bow','spear','blunt'], fb: 'wand' },
    '男黑暗妖精': { w: ['unarmed','dagger','sword1','bow','dual','claw','blunt'], fb: 'dagger' },
    '女黑暗妖精': { w: ['unarmed','dagger','sword1','bow','dual','claw','blunt'], fb: 'dagger' },
    '男龍騎士':   { w: ['unarmed','sword1','sword2','blunt','chainsword','spear'], fb: 'sword1' },
    '女龍騎士':   { w: ['unarmed','sword1','sword2','blunt','chainsword','spear'], fb: 'sword1' },
    '男幻術士':   { w: ['unarmed','blunt','wand','bow','qigu'], fb: 'wand' },
    '女幻術士':   { w: ['unarmed','blunt','wand','bow','qigu'], fb: 'wand' },
    '男戰士':     { w: ['unarmed','blunt','spear','dblunt'], fb: 'blunt' },
    '女戰士':     { w: ['unarmed','blunt','spear','dblunt'], fb: 'blunt' }
};





const CLASS_ANIM_8DIR = new Set(['男騎士', '女騎士', '男妖精', '女妖精', '王子', '公主', '男法師', '女法師', '男黑暗妖精', '女黑暗妖精', '男龍騎士', '女龍騎士', '男幻術士', '女幻術士', '男戰士', '女戰士']);   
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
        return !!(player && (player.cls === 'royal' || player.avatar === '王子' || player.avatar === '公主'));
    } catch (e) { return false; }
}




const PM_CROWN_ANCHOR = {
    '王子2:blunt':[92,92],'王子2:bow':[90,92],'王子2:dagger':[90,92],'王子2:spear':[89,91],'王子2:sword1':[92,92],'王子2:sword2':[94,94],'王子2:unarmed':[91,95],
    '王子F:blunt':[88,92],'王子F:bow':[85,93],'王子F:dagger':[84,93],'王子F:spear':[85,93],'王子F:sword1':[89,93],'王子F:sword2':[93,92],'王子F:unarmed':[89,95],
    '王子:blunt':[85,94],'王子:bow':[84,95],'王子:dagger':[83,95],'王子:spear':[86,95],'王子:sword1':[86,94],'王子:sword2':[82,94],'王子:unarmed':[90,95],
    '王子d3:blunt':[88,95],'王子d3:bow':[87,97],'王子d3:dagger':[87,97],'王子d3:spear':[87,97],'王子d3:sword1':[88,95],'王子d3:sword2':[81,101],'王子d3:unarmed':[90,96],
    '王子d4:blunt':[91,96],'王子d4:bow':[92,98],'王子d4:dagger':[93,98],'王子d4:spear':[91,98],'王子d4:sword1':[91,96],'王子d4:sword2':[90,97],'王子d4:unarmed':[91,95],
    '王子d5:blunt':[93,96],'王子d5:bow':[95,96],'王子d5:dagger':[96,96],'王子d5:spear':[95,96],'王子d5:sword1':[92,95],'王子d5:sword2':[96,100],'王子d5:unarmed':[91,95],
    '王子d6:blunt':[94,95],'王子d6:bow':[97,94],'王子d6:dagger':[97,94],'王子d6:spear':[98,94],'王子d6:sword1':[94,94],'王子d6:sword2':[94,95],'王子d6:unarmed':[90,96],
    '王子d7:blunt':[94,94],'王子d7:bow':[96,92],'王子d7:dagger':[96,92],'王子d7:spear':[96,92],'王子d7:sword1':[94,93],'王子d7:sword2':[94,95],'王子d7:unarmed':[90,95],
    '公主2:blunt':[80,94],'公主2:bow':[80,94],'公主2:dagger':[80,94],'公主2:spear':[80,94],'公主2:sword1':[80,94],'公主2:sword2':[80,94],'公主2:unarmed':[79,94],
    '公主F:blunt':[80,90],'公主F:bow':[81,91],'公主F:dagger':[80,90],'公主F:spear':[80,90],'公主F:sword1':[80,90],'公主F:sword2':[80,90],'公主F:unarmed':[79,92],
    '公主:blunt':[79,92],'公主:bow':[80,92],'公主:dagger':[79,92],'公主:spear':[76,92],'公主:sword1':[79,92],'公主:sword2':[79,92],'公主:unarmed':[78,93],
    '公主d3:blunt':[77,91],'公主d3:bow':[77,91],'公主d3:dagger':[77,91],'公主d3:spear':[74,91],'公主d3:sword1':[77,91],'公主d3:sword2':[78,91],'公主d3:unarmed':[78,92],
    '公主d4:blunt':[75,91],'公主d4:bow':[74,91],'公主d4:dagger':[75,91],'公主d4:spear':[75,91],'公主d4:sword1':[75,91],'公主d4:sword2':[75,91],'公主d4:unarmed':[76,92],
    '公主d5:blunt':[75,90],'公主d5:bow':[73,90],'公主d5:dagger':[75,90],'公主d5:spear':[78,92],'公主d5:sword1':[75,90],'公主d5:sword2':[75,90],'公主d5:unarmed':[76,91],
    '公主d6:blunt':[75,93],'公主d6:bow':[76,93],'公主d6:dagger':[75,93],'公主d6:spear':[76,93],'公主d6:sword1':[75,93],'公主d6:sword2':[75,93],'公主d6:unarmed':[76,93],
    '公主d7:blunt':[77,94],'公主d7:bow':[78,94],'公主d7:dagger':[77,94],'公主d7:spear':[77,94],'公主d7:sword1':[77,94],'公主d7:sword2':[77,94],'公主d7:unarmed':[77,94],
    '真夏納王子2:blunt':[122,118],'真夏納王子2:bow':[121,117],'真夏納王子2:dagger':[121,117],'真夏納王子2:spear':[120,116],'真夏納王子2:sword1':[122,118],'真夏納王子2:sword2':[124,121],'真夏納王子2:unarmed':[122,118],
    '真夏納王子F:blunt':[123,118],'真夏納王子F:bow':[119,118],'真夏納王子F:dagger':[119,119],'真夏納王子F:spear':[119,117],'真夏納王子F:sword1':[123,118],'真夏納王子F:sword2':[123,119],'真夏納王子F:unarmed':[123,118],
    '真夏納王子:blunt':[121,119],'真夏納王子:bow':[119,120],'真夏納王子:dagger':[118,120],'真夏納王子:spear':[120,119],'真夏納王子:sword1':[122,119],'真夏納王子:sword2':[111,121],'真夏納王子:unarmed':[122,119],
    '真夏納王子d3:blunt':[123,118],'真夏納王子d3:bow':[124,120],'真夏納王子d3:dagger':[123,120],'真夏納王子d3:spear':[122,121],'真夏納王子d3:sword1':[123,118],'真夏納王子d3:sword2':[107,131],'真夏納王子d3:unarmed':[123,118],
    '真夏納王子d4:blunt':[125,117],'真夏納王子d4:bow':[127,119],'真夏納王子d4:dagger':[128,119],'真夏納王子d4:spear':[127,120],'真夏納王子d4:sword1':[124,117],'真夏納王子d4:sword2':[123,134],'真夏納王子d4:unarmed':[124,117],
    '真夏納王子d5:blunt':[126,116],'真夏納王子d5:bow':[129,117],'真夏納王子d5:dagger':[130,117],'真夏納王子d5:spear':[130,117],'真夏納王子d5:sword1':[126,116],'真夏納王子d5:sword2':[135,128],'真夏納王子d5:unarmed':[126,116],
    '真夏納王子d6:blunt':[125,116],'真夏納王子d6:bow':[126,116],'真夏納王子d6:dagger':[127,116],'真夏納王子d6:spear':[128,116],'真夏納王子d6:sword1':[125,116],'真夏納王子d6:sword2':[126,119],'真夏納王子d6:unarmed':[125,116],
    '真夏納王子d7:blunt':[123,118],'真夏納王子d7:bow':[123,116],'真夏納王子d7:dagger':[122,116],'真夏納王子d7:spear':[125,115],'真夏納王子d7:sword1':[122,117],'真夏納王子d7:sword2':[123,122],'真夏納王子d7:unarmed':[122,117],
    '真夏納公主2:blunt':[88,92],'真夏納公主2:bow':[88,92],'真夏納公主2:dagger':[88,92],'真夏納公主2:spear':[83,92],'真夏納公主2:sword1':[88,92],'真夏納公主2:sword2':[87,92],'真夏納公主2:unarmed':[88,92],
    '真夏納公主F:blunt':[85,91],'真夏納公主F:bow':[84,90],'真夏納公主F:dagger':[85,91],'真夏納公主F:spear':[86,91],'真夏納公主F:sword1':[85,91],'真夏納公主F:sword2':[86,91],'真夏納公主F:unarmed':[85,91],
    '真夏納公主:blunt':[83,92],'真夏納公主:bow':[82,91],'真夏納公主:dagger':[83,92],'真夏納公主:spear':[88,92],'真夏納公主:sword1':[83,92],'真夏納公主:sword2':[84,92],'真夏納公主:unarmed':[83,92],
    '真夏納公主d3:blunt':[84,93],'真夏納公主d3:bow':[83,93],'真夏納公主d3:dagger':[84,93],'真夏納公主d3:spear':[83,93],'真夏納公主d3:sword1':[84,93],'真夏納公主d3:sword2':[83,93],'真夏納公主d3:unarmed':[84,93],
    '真夏納公主d4:blunt':[84,93],'真夏納公主d4:bow':[84,93],'真夏納公主d4:dagger':[84,93],'真夏納公主d4:spear':[84,93],'真夏納公主d4:sword1':[84,93],'真夏納公主d4:sword2':[84,93],'真夏納公主d4:unarmed':[84,93],
    '真夏納公主d5:blunt':[85,93],'真夏納公主d5:bow':[85,93],'真夏納公主d5:dagger':[86,93],'真夏納公主d5:spear':[86,92],'真夏納公主d5:sword1':[85,93],'真夏納公主d5:sword2':[86,92],'真夏納公主d5:unarmed':[85,93],
    '真夏納公主d6:blunt':[87,92],'真夏納公主d6:bow':[89,93],'真夏納公主d6:dagger':[87,92],'真夏納公主d6:spear':[87,93],'真夏納公主d6:sword1':[87,92],'真夏納公主d6:sword2':[87,93],'真夏納公主d6:unarmed':[87,92],
    '真夏納公主d7:blunt':[87,93],'真夏納公主d7:bow':[88,93],'真夏納公主d7:dagger':[87,93],'真夏納公主d7:spear':[89,92],'真夏納公主d7:sword1':[87,93],'真夏納公主d7:sword2':[89,92],'真夏納公主d7:unarmed':[87,93],
    '亞力安':[94,94],'亞力安2':[45,96],'亞力安F':[94,94],'人形殭屍':[72,91],'人形殭屍2':[65,87],'人形殭屍F':[69,90],'侏儒':[57,73],'侏儒2':[52,76],
    '侏儒F':[55,73],'克特':[95,91],'克特2':[95,88],'克特F':[93,92],'卡司特王':[82,47],'卡司特王2':[69,46],'卡司特王F':[75,49],'卡士柏':[93,92],
    '卡士柏2':[55,97],'卡士柏F':[75,95],'反王肯恩':[68,84],'反王肯恩2':[72,84],'反王肯恩F':[68,83],'史巴托':[98,83],'史巴托2':[92,84],'史巴托F':[92,77],
    '吸血鬼':[40,76],'吸血鬼2':[43,76],'吸血鬼F':[43,76],'哥布林':[57,63],'哥布林2':[51,63],'哥布林F':[52,66],'地靈':[49,63],'地靈2':[44,63],
    '地靈F':[47,63],'多羅':[98,86],'多羅2':[95,88],'多羅F':[97,87],'妖魔':[63,80],'妖魔2':[56,82],'妖魔F':[58,82],'妖魔巡守':[62,98],
    '妖魔巡守2':[53,98],'妖魔巡守F':[56,99],'妖魔弓箭手':[69,82],'妖魔弓箭手2':[68,79],'妖魔弓箭手F':[67,80],'妖魔鬥士':[56,72],'妖魔鬥士2':[54,71],'妖魔鬥士F':[53,67],
    '小惡魔':[64,79],'小惡魔2':[79,80],'小惡魔F':[72,78],'巨人':[80,110],'巨人2':[88,110],'巨人F':[87,111],'巨大牛人':[100,147],'巨大牛人2':[104,156],
    '巨大牛人F':[113,153],'巴列斯':[79,121],'巴列斯2':[76,120],'巴列斯F':[79,119],'巴土瑟':[93,92],'巴土瑟2':[55,97],'巴土瑟F':[75,95],'巴風特':[107,141],
    '巴風特2':[105,141],'巴風特F':[106,139],'思克巴':[73,114],'思克巴2':[96,112],'思克巴F':[80,110],'思克巴女皇':[73,115],'思克巴女皇2':[96,113],'思克巴女皇F':[80,111],
    '惡魔':[78,109],'惡魔2':[109,108],'惡魔F':[94,104],'暴走兔':[41,29],'暴走兔2':[40,29],'暴走兔F':[41,29],'果凍怪':[67,80],'果凍怪2':[67,81],
    '果凍怪F':[67,78],'格利芬':[82,72],'格利芬2':[76,72],'格利芬F':[79,72],'歐吉':[94,140],'歐吉2':[99,140],'歐吉F':[96,141],'歐姆民兵':[70,53],
    '歐姆民兵2':[65,53],'歐姆民兵F':[67,54],'死亡':[80,133],'死亡2':[64,123],'死亡F':[77,129],'死亡騎士':[100,113],'死亡騎士2':[90,115],'死亡騎士F':[96,115],
    '炎魔':[102,138],'炎魔2':[156,139],'炎魔F':[129,136],'烈焰的死亡騎士':[101,112],'烈焰的死亡騎士2':[90,114],'烈焰的死亡騎士F':[95,115],'狼人':[95,112],'狼人2':[96,111],
    '狼人F':[96,112],'獨眼巨人':[101,109],'獨眼巨人2':[111,109],'獨眼巨人F':[107,108],'甘地妖魔':[59,98],'甘地妖魔2':[59,98],'甘地妖魔F':[59,98],'白金巡守':[65,109],
    '白金巡守2':[69,110],'白金巡守F':[66,110],'白金法師':[63,100],'白金法師2':[69,98],'白金法師F':[63,98],'白金騎士':[91,114],'白金騎士2':[85,113],'白金騎士F':[87,115],
    '真死亡騎士 冥皇丹特斯':[101,112],'真死亡騎士 冥皇丹特斯2':[90,114],'真死亡騎士 冥皇丹特斯F':[95,115],'石頭高崙':[77,93],'石頭高崙2':[74,93],'石頭高崙F':[76,89],'紙人':[58,72],'紙人2':[54,73],
    '紙人F':[56,77],'羅孚妖魔':[60,98],'羅孚妖魔2':[50,98],'羅孚妖魔F':[56,99],'艾莉絲':[92,114],'艾莉絲2':[92,115],'艾莉絲F':[92,114],'莉絲安':[97,108],
    '莉絲安2':[101,108],'莉絲安F':[98,106],'萊肯':[95,112],'萊肯2':[96,111],'萊肯F':[96,112],'西瑪':[93,92],'西瑪2':[55,97],'西瑪F':[75,95],
    '賽尼斯':[73,114],'賽尼斯2':[77,114],'賽尼斯F':[75,113],'那魯加妖魔':[94,105],'那魯加妖魔2':[78,118],'那魯加妖魔F':[96,114],'都達瑪拉妖魔':[94,105],'都達瑪拉妖魔2':[78,118],
    '都達瑪拉妖魔F':[96,114],'重裝歐姆':[117,122],'重裝歐姆2':[109,125],'重裝歐姆F':[114,125],'銀光巡守':[62,103],'銀光巡守2':[66,104],'銀光巡守F':[63,104],'銀光法師':[64,97],
    '銀光法師2':[69,95],'銀光法師F':[65,94],'銀光騎士':[68,96],'銀光騎士2':[66,96],'銀光騎士F':[67,95],'長老':[78,88],'長老2':[45,87],'長老F':[69,68],
    '阿吐巴妖魔':[60,98],'阿吐巴妖魔2':[50,98],'阿吐巴妖魔F':[56,99],'阿魯巴':[88,122],'阿魯巴2':[84,125],'阿魯巴F':[87,124],'雪怪':[67,81],'雪怪2':[67,81],
    '雪怪F':[67,82],'食人妖精':[93,118],'食人妖精2':[90,118],'食人妖精F':[92,119],'食人妖精王':[93,112],'食人妖精王2':[90,112],'食人妖精王F':[92,111],'食屍鬼':[72,91],
    '食屍鬼2':[65,87],'食屍鬼F':[69,90],'馬庫爾':[93,92],'馬庫爾2':[55,97],'馬庫爾F':[75,95],'騎士范德':[117,109],'騎士范德2':[114,111],'騎士范德F':[116,111],
    '骷髏':[98,83],'骷髏2':[92,84],'骷髏F':[92,77],'骷髏弓箭手':[57,76],'骷髏弓箭手2':[40,80],'骷髏弓箭手F':[50,79],'骷髏斧手':[54,76],'骷髏斧手2':[40,78],
    '骷髏斧手F':[48,77],'骷髏槍兵':[68,81],'骷髏槍兵2':[67,82],'骷髏槍兵F':[64,82],'黃金巡守':[66,104],'黃金巡守2':[70,105],'黃金巡守F':[67,105],'黃金法師':[64,97],
    '黃金法師2':[69,95],'黃金法師F':[65,94],'黃金騎士':[90,113],'黃金騎士2':[86,113],'黃金騎士F':[88,112],'黑暗妖精刺客':[64,103],'黑暗妖精刺客2':[66,103],'黑暗妖精刺客F':[65,101],
    '黑暗妖精運送員':[70,73],'黑暗妖精運送員2':[67,71],'黑暗妖精運送員F':[68,73],'黑暗巡守':[62,103],'黑暗巡守2':[66,104],'黑暗巡守F':[63,104],'黑暗法師':[59,97],'黑暗法師2':[65,95],
    '黑暗法師F':[61,94],'黑暗精靈':[94,115],'黑暗精靈2':[94,114],'黑暗精靈F':[93,115],'黑暗騎士':[62,93],'黑暗騎士2':[59,93],'黑暗騎士F':[61,92],'黑長者':[93,92],
    '黑長者2':[55,97],'黑長者F':[75,95],'黑騎士':[113,129],'黑騎士2':[104,127],'黑騎士F':[107,129],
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
    return /^morph:萊肯(?:F|2)?$/.test(k) ? 18 : 0;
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
    bar.setAttribute('aria-label', '隊長 ' + kind.toUpperCase());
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
        if (k === 'skill') st.skGen = (skId === 'sk_warrior_roar' || skId === '咆哮');   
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
