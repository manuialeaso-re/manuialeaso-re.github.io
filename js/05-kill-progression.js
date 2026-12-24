let _audit = { start: Date.now(), gold0: 0, exp: 0, kills: 0, scrollWpn: 0, scrollArm: 0, watch: [], watchCnt: {} };
let _auditView = 'stats';   
const AUDIT_WATCH_KEY = 'lineage_idle_audit_watch';


const AUDIT_HIST_KEY = 'lineage_idle_audit_hist';
const AUDIT_MAX = 5, AUDIT_HIST_MAX = 10;
const AUDIT_TIERS = { s: '\u9280\u5361', g: '\u91d1\u5361', w: '\u767d\u91d1\u5361', d: '\u947d\u77f3\u5361' };
let _auditHist = [];
function auditKeyOf(x) { x = String(x || '').trim(); if (!x) return ''; return /^(tier|id|txt):/.test(x) ? x : 'txt:' + x; }
function auditLabel(k) {
    if (k.startsWith('tier:')) return AUDIT_TIERS[k.slice(5)] || k;
    if (k.startsWith('id:')) { let id = k.slice(3); return (typeof DB !== 'undefined' && DB.items[id] && DB.items[id].n) || id; }
    return '\u300c' + k.slice(4) + '\u300d';
}
function auditMatch(k, id, nm) {
    if (k.startsWith('tier:')) return new RegExp('^b?card_' + k.slice(5) + '_').test(id);
    if (k.startsWith('id:')) return id === k.slice(3);
    return !!nm && nm.toLowerCase().includes(k.slice(4).toLowerCase());
}
function saveAuditWatch() { try { localStorage.setItem(AUDIT_WATCH_KEY, JSON.stringify(_audit.watch)); localStorage.setItem(AUDIT_HIST_KEY, JSON.stringify(_auditHist)); } catch(e) {} }
(function loadAuditWatch() {   
    try {
        let arr = JSON.parse(localStorage.getItem(AUDIT_WATCH_KEY));
        if (Array.isArray(arr)) _audit.watch = arr.filter(x => typeof x === 'string').map(auditKeyOf).filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).slice(0, AUDIT_MAX);
        let h = JSON.parse(localStorage.getItem(AUDIT_HIST_KEY));
        if (Array.isArray(h)) _auditHist = h.filter(x => typeof x === 'string').map(auditKeyOf).filter(Boolean).slice(0, AUDIT_HIST_MAX);
    } catch(e) {}
    _audit.watch.forEach(t => { _audit.watchCnt[t] = 0; });
})();
const TROLL_DEFEAT_ENDINGS = [
    '\u5c0d\u65b9\u60bb\u60bb\u7136\u5730\u4e0b\u7dda\u4e86\u3002',
    '\u5c0d\u65b9\u62b1\u982d\u9f20\u7ac4\u5730\u8eb2\u56de\u6751\u3002',
    '\u5c0d\u65b9\u6012\u62d4\u7dda\uff0c\u756b\u9762\u76f4\u63a5\u65b7\u7dda\u4e86\u3002',
    '\u5c0d\u65b9\u958b\u59cb\u5c0d\u4f60\u5ba2\u6c23\uff0c\u9023\u8cb7\u85e5\u6c34\u90fd\u5148\u554f\u597d\u3002',
    '\u5c0d\u65b9\u9ed8\u9ed8\u628a\u525b\u525b\u7684\u72e0\u8a71\u5168\u522a\u4e86\u3002',
    '\u5c0d\u65b9\u88dd\u4f5c\u6c92\u4e8b\uff0c\u8f49\u8eab\u5c31\u6309\u4e86\u56de\u5377\u3002',
    '\u5c0d\u65b9\u5728\u983b\u9053\u6253\u5230\u4e00\u534a\u7a81\u7136\u5b89\u975c\u4e86\u3002',
    '\u5c0d\u65b9\u8aaa\u525b\u525b\u53ea\u662f\u6e2c\u8a66\u4f60\u7684\u50b7\u5bb3\u3002',
    '\u5c0d\u65b9\u6539\u53e3\u8aaa\u5927\u5bb6\u90fd\u662f\u670b\u53cb\u3002',
    '\u5c0d\u65b9\u7684\u6c23\u52e2\u7576\u5834\u6389\u5230\u8ca0\u91cd\u8d85\u904e 100%\u3002',
    '\u5c0d\u65b9\u628a PK \u5ba3\u8a00\u6536\u56de\u5009\u5eab\u4e86\u3002',
    '\u5c0d\u65b9\u5634\u4e0a\u8aaa\u9084\u597d\uff0c\u8173\u6b65\u5df2\u7d93\u5f80\u6751\u838a\u8dd1\u3002',
    '\u5c0d\u65b9\u958b\u59cb\u7814\u7a76\u548c\u5e73\u76f8\u8655\u7684\u53ef\u80fd\u6027\u3002',
    '\u5c0d\u65b9\u627f\u8a8d\u4eca\u5929\u9375\u76e4\u6bd4\u8f03\u6ed1\u3002',
    '\u5c0d\u65b9\u4e00\u908a\u9000\u5f8c\u4e00\u908a\u8aaa\u6709\u8a71\u597d\u8aaa\u3002',
    '\u5c0d\u65b9\u7a81\u7136\u60f3\u8d77\u81ea\u5df1\u9084\u6709\u6751\u838a\u4efb\u52d9\u8981\u89e3\u3002',
    '\u5c0d\u65b9\u628a\u4f60\u52a0\u5165\u4e86\u300c\u5148\u4e0d\u8981\u60f9\u300d\u540d\u55ae\u3002',
    '\u5c0d\u65b9\u7684\u72e0\u8a71\u88ab\u4f60\u7684\u6700\u5f8c\u4e00\u64ca\u6253\u6563\u4e86\u3002',
    '\u5c0d\u65b9\u5047\u88dd\u525b\u525b\u4e0d\u662f\u672c\u4eba\u64cd\u4f5c\u3002',
    '\u5c0d\u65b9\u8aaa\u7db2\u8def\u5ef6\u9072\uff0c\u4f46\u5927\u5bb6\u90fd\u770b\u898b\u4e86\u3002',
    '\u5c0d\u65b9\u7acb\u523b\u6539\u540d\u60f3\u91cd\u65b0\u505a\u4eba\u3002',
    '\u5c0d\u65b9\u958b\u59cb\u6aa2\u8a0e\u70ba\u4ec0\u9ebc\u8981\u5634\u90a3\u9ebc\u5feb\u3002',
    '\u5c0d\u65b9\u56de\u6751\u5f8c\u9ed8\u9ed8\u88dc\u6eff\u7d05\u6c34\u3002',
    '\u5c0d\u65b9\u5f9e\u6b64\u5b78\u6703\u5148\u770b\u88dd\u5099\u518d\u8aaa\u8a71\u3002',
    '\u5c0d\u65b9\u8f38\u5230\u958b\u59cb\u7a31\u8b9a\u4f60\u7684\u64cd\u4f5c\u3002',
    '\u5c0d\u65b9\u8868\u793a\u525b\u525b\u53ea\u662f\u53cb\u60c5\u5207\u78cb\u3002',
    '\u5c0d\u65b9\u5634\u786c\u4e09\u79d2\u5f8c\u9078\u64c7\u6c89\u9ed8\u3002',
    '\u5c0d\u65b9\u7684\u6230\u610f\u88ab\u6253\u6210\u672a\u9451\u5b9a\u72c0\u614b\u3002',
    '\u5c0d\u65b9\u628a\u525b\u525b\u7684\u6311\u91c1\u7576\u6210\u8aa4\u6703\u3002',
    '\u5c0d\u65b9\u958b\u59cb\u7528\u656c\u8a9e\u8ddf\u4f60\u8b1b\u8a71\u3002',
    '\u5c0d\u65b9\u8aaa\u4e0b\u6b21\u4e00\u5b9a\uff0c\u4f46\u5148\u56de\u6751\u6574\u7406\u80cc\u5305\u3002',
    '\u5c0d\u65b9\u7684\u52c7\u6c23\u85e5\u6c34\u6548\u679c\u50cf\u662f\u63d0\u524d\u7d50\u675f\u4e86\u3002',
    '\u5c0d\u65b9\u5728\u5730\u4e0a\u7559\u4e0b\u4e86\u4e00\u53e5\u300c\u6211\u53ea\u662f\u8def\u904e\u300d\u3002',
    '\u5c0d\u65b9\u5f88\u5feb\u5b78\u6703\u4ec0\u9ebc\u53eb\u983b\u9053\u79ae\u8c8c\u3002',
    '\u5c0d\u65b9\u7684\u81ea\u4fe1\u88ab\u4f60\u6253\u5230\u9700\u8981\u4fee\u7406\u3002',
    '\u5c0d\u65b9\u8868\u793a\u4eca\u5929\u624b\u611f\u4e0d\u597d\uff0c\u660e\u5929\u518d\u5147\u3002',
    '\u5c0d\u65b9\u958b\u59cb\u61f7\u7591\u525b\u525b\u662f\u4e0d\u662f\u4e0d\u8a72\u90a3\u9ebc\u55c6\u3002',
    '\u5c0d\u65b9\u56de\u6751\u5f8c\u628a\u5ee3\u64ad\u97f3\u91cf\u8abf\u5c0f\u4e86\u3002',
    '\u5c0d\u65b9\u8aaa\u8981\u53eb\u4eba\uff0c\u7d50\u679c\u5148\u53eb\u4e86\u50b3\u9001\u5e2b\u3002',
    '\u5c0d\u65b9\u7684\u5634\u7832\u51b7\u537b\u6642\u9593\u88ab\u5ef6\u9577\u4e86\u3002',
    '\u5c0d\u65b9\u628a\u300c\u4f86 PK\u300d\u6539\u6210\u300c\u5148\u4e0d\u8981\u300d\u3002',
    '\u5c0d\u65b9\u88dd\u5fd9\uff0c\u8aaa\u525b\u597d\u8981\u4e0b\u7dda\u5403\u98ef\u3002',
    '\u5c0d\u65b9\u5f9e\u6230\u9b25\u983b\u9053\u6d88\u5931\u5f97\u975e\u5e38\u81ea\u7136\u3002',
    '\u5c0d\u65b9\u7684\u56c2\u5f35\u88ab\u6253\u6210\u7a00\u6709\u6389\u843d\u3002',
    '\u5c0d\u65b9\u958b\u59cb\u89ba\u5f97\u5b89\u975c\u4e5f\u662f\u4e00\u7a2e\u7f8e\u5fb7\u3002',
    '\u5c0d\u65b9\u8aaa\u525b\u525b\u90a3\u53e5\u4e0d\u662f\u5c0d\u4f60\u8b1b\u7684\u3002',
    '\u5c0d\u65b9\u56de\u6751\u5f8c\u7ad9\u5728\u5009\u5eab\u524d\u601d\u8003\u4eba\u751f\u3002',
    '\u5c0d\u65b9\u628a\u4f60\u5c0a\u7a31\u70ba\u5927\u54e5\uff0c\u8a9e\u6c23\u975e\u5e38\u771f\u8aa0\u3002',
    '\u5c0d\u65b9\u7684\u4e0b\u4e00\u53e5\u5783\u573e\u8a71\u5361\u5728\u8f38\u5165\u6846\u88e1\u3002',
    '\u5c0d\u65b9\u6c7a\u5b9a\u66ab\u6642\u7576\u500b\u6709\u79ae\u8c8c\u7684\u73a9\u5bb6\u3002',
    '\u5c0d\u65b9\u7559\u4e0b\u6557\u8005\u7684\u80cc\u5f71\uff0c\u6d88\u5931\u5728\u50b3\u9001\u5149\u88e1\u3002'
];
function _killLogEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
function _trollDefeatNameHtml(mob) {
    if (typeof pvpNameHtml === 'function') return pvpNameHtml(mob.n, mob._pvpAlignment || 0, 'font-bold');
    return `<span class="font-bold">${_killLogEsc(mob && mob.n)}</span>`;
}
function _trollDefeatEnding() {
    return TROLL_DEFEAT_ENDINGS[Math.floor(Math.random() * TROLL_DEFEAT_ENDINGS.length)] || '\u5c0d\u65b9\u60bb\u60bb\u7136\u5730\u4e0b\u7dda\u4e86\u3002';
}
function auditReset() {
    _audit.start = Date.now();
    _audit.gold0 = (typeof player !== 'undefined' && player) ? (player.gold || 0) : 0;
    _audit.exp = 0; _audit.kills = 0;
    _audit.watch.forEach(t => _audit.watchCnt[t] = 0);
    if (typeof _dpsReset === 'function') _dpsReset();   
    renderAuditTab();
}
function auditTrackKill(mob) {
    if (!mob || typeof getExpGainMult !== 'function') return;
    
    
    
    
    let g = Math.floor((mob.exp || 0) * (1 + partyExpBonusPct() / 100) * (1 + (typeof dollFieldVal === 'function' ? dollFieldVal('expBonus') : 0) / 100));   
    if (g > 0) _audit.exp += g;
    _audit.kills++;
}
function auditTrackGain(res) {
    if (!res || !res.id || typeof DB === 'undefined' || !DB.items[res.id]) return;
    let nm = DB.items[res.id].n || '';
    let amt = Number(res.cnt) || 1;
    _audit.watch.forEach(t => { if (auditMatch(t, res.id, nm)) _audit.watchCnt[t] = (_audit.watchCnt[t] || 0) + amt; });
}
function auditAddTarget(name) {
    let k = auditKeyOf(name); if (!k) return;
    if (!_audit.watch.includes(k)) {
        if (_audit.watch.length >= AUDIT_MAX) { try { logSys('<span class="text-amber-300">\u6389\u843d\u8ffd\u8e64\u6700\u591a ' + AUDIT_MAX + ' \u7a2e\uff0c\u8acb\u5148\u79fb\u9664\u4e00\u500b</span>'); } catch(e) {} renderAuditTab(); return; }
        _audit.watch.push(k); _audit.watchCnt[k] = 0;
    }
    _auditHist = [k].concat(_auditHist.filter(x => x !== k)).slice(0, AUDIT_HIST_MAX);
    saveAuditWatch(); renderAuditTab();
}
function auditRemoveIdx(i) {
    let t = _audit.watch[i];
    if (t !== undefined) { _audit.watch.splice(i, 1); delete _audit.watchCnt[t]; saveAuditWatch(); }
    renderAuditTab();
}
function auditAddHist(i) { if (_auditHist[i]) auditAddTarget(_auditHist[i]); }
function auditAddPick() { let el = document.getElementById('audit-pick'); if (el && el.value) auditAddTarget(el.value); }
function auditAddFromInput() {
    let inp = document.getElementById('audit-add-input'); if (!inp) return;
    let v = inp.value.trim(); if (!v) return;
    let norm = x => String(x || '').replace(/\s+/g, '');
    let hit = Object.keys(DB.items).find(id => norm(DB.items[id].n) === norm(v));   
    inp.value = '';
    auditAddTarget(hit ? 'id:' + hit : 'txt:' + v);
}
let _auditPickCache = { map: null, html: '' };
function auditPickOptions() {
    let key = typeof mapState !== 'undefined' ? mapState.current : '';
    if (_auditPickCache.map === key) return _auditPickCache.html;
    let esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    let html = '<optgroup label="\u5361\u7247\uff08\u4e0d\u5206\u602a\u7269\uff09">' + Object.keys(AUDIT_TIERS).map(t => `<option value="tier:${t}">${AUDIT_TIERS[t]}</option>`).join('') + '</optgroup>';
    let pool = (typeof DB !== 'undefined' && DB.maps && DB.maps[key]) || [];
    let items = [], cards = [];
    pool.forEach(mid => {
        let mob = DB.mobs[mid]; if (!mob) return;
        (typeof _auditMobDrops === 'function' ? _auditMobDrops(mob.n) : []).forEach(id => { if (items.indexOf(id) < 0) items.push(id); });
        ['s', 'g', 'w', 'd'].forEach(t => ['card_', 'bcard_'].forEach(pre => { let id = pre + t + '_' + mob.n; if (DB.items[id] && cards.indexOf(id) < 0) cards.push(id); }));
    });
    if (items.length) html += '<optgroup label="\u672c\u5716\u6389\u843d">' + items.map(id => `<option value="id:${esc(id)}">${esc(DB.items[id].n)}</option>`).join('') + '</optgroup>';
    if (cards.length) html += '<optgroup label="\u672c\u5716\u602a\u7269\u5361\u7247\uff08\u55ae\u7368\u986f\u793a\uff09">' + cards.map(id => `<option value="id:${esc(id)}">${esc(DB.items[id].n)}</option>`).join('') + '</optgroup>';
    _auditPickCache = { map: key, html: html };
    return html;
}
function renderAuditTab() {
    let el = document.getElementById('tab-audit');
    if (!el || el.classList.contains('hidden')) return;
    if (_auditView === 'drops') { renderAuditDrops(el); return; }   
    let inp = document.getElementById('audit-add-input');
    if (inp && document.activeElement === inp) return;   
    let _pick = document.getElementById('audit-pick');
    if (_pick && document.activeElement === _pick) return;   
    let _val = inp ? inp.value : '';
    let mins = (Date.now() - _audit.start) / 60000;
    let gold = (typeof player !== 'undefined' && player) ? ((player.gold || 0) - _audit.gold0) : 0;
    let sf = 10 / (mins || 0.001);
    let exp10 = Math.floor(_audit.exp * sf), gold10 = Math.floor(gold * sf);
    
    const levelCap = typeof window.__afkLvCap === 'function' ? window.__afkLvCap(player) : 100;
    let expNote = player && (player.lv || 1) >= levelCap ? '<span class="text-slate-500">\uff08\u6eff\u7b49·\u53c3\u8003\u503c\uff09</span>' : '';
    let _esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    let watchHtml = _audit.watch.length ? _audit.watch.map((t, i) => {
        let c = _audit.watchCnt[t] || 0;
        return `<div class="flex justify-between items-center bg-slate-900/60 rounded px-2 py-1"><span>\ud83c\udfaf ${_esc(auditLabel(t))}\uff1a<b class="${c>0?'text-green-400':'text-slate-300'}">${c.toLocaleString()}</b> \u500b</span><button onclick="auditRemoveIdx(${i})" class="btn px-2 py-0.5 text-xs bg-rose-900 border-rose-700 text-rose-200">\u79fb\u9664</button></div>`;
    }).join('') : '<div class="text-slate-500 text-xs">\u5c1a\u672a\u8ffd\u8e64\u4efb\u4f55\u6389\u843d\uff0c\u5f9e\u4e0b\u65b9\u9078\u55ae\u9078\u64c7\u6216\u8f38\u5165\u540d\u7a31\u3002</div>';
    let histHtml = _auditHist.filter(k => !_audit.watch.includes(k)).length ? '<div class="flex flex-wrap items-center gap-1 text-xs"><span class="text-slate-500">\u6700\u8fd1\u8ffd\u8e64\uff1a</span>' + _auditHist.map((k, i) => _audit.watch.includes(k) ? '' : `<button onclick="auditAddHist(${i})" class="btn px-2 py-0.5 text-xs bg-slate-700 border-slate-500 text-slate-200">${_esc(auditLabel(k))}</button>`).join('') + '</div>' : '';
    
    let _dpsSecs = Math.max(0.001, (Date.now() - _audit.start) / 1000);
    let _dpsRows = [{ name: '\u73a9\u5bb6', dps: (_dps.player || 0) / _dpsSecs, color: '#38bdf8' }];   
    if (typeof player !== 'undefined' && player && Array.isArray(player.allies)) {
        player.allies.forEach(a => {
            if (!a) return;
            let k = a._slot != null ? String(a._slot) : (a._allyName || '');
            let rec = _dps.allies[k];
            let nm = a._allyName || (typeof allyName === 'function' ? allyName(a) : '\u50ad\u5175');
            _dpsRows.push({ name: '\u50ad\u5175·' + nm, dps: (rec ? rec.dmg : 0) / _dpsSecs, color: '#fbbf24' });   
        });
    }
    if ((_dps.summon || 0) > 0) _dpsRows.push({ name: '\u53ec\u559a', dps: _dps.summon / _dpsSecs, color: '#c084fc' });   
    if ((_dps.pet || 0) > 0) _dpsRows.push({ name: '\u5925\u4f34', dps: _dps.pet / _dpsSecs, color: '#4ade80' });        
    let _dpsMax = Math.max(1, ..._dpsRows.map(r => r.dps));
    let _dpsHtml = _dpsRows.map(r => {
        let pct = Math.max(2, Math.round(r.dps / _dpsMax * 100));
        return `<div class="flex items-center gap-2">`
            + `<span class="shrink-0 text-slate-300 text-xs" style="width:88px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${r.name}">${r.name}</span>`
            + `<div class="flex-1 bg-slate-900 rounded h-4 overflow-hidden"><div style="width:${pct}%;height:100%;background:${r.color};transition:width .3s;"></div></div>`
            + `<span class="shrink-0 font-bold text-right text-xs" style="width:60px;color:${r.color};">${Math.round(r.dps).toLocaleString()}</span>`
            + `</div>`;
    }).join('');
    el.innerHTML = `
    <div class="flex flex-col gap-3 text-sm">
        <div class="flex items-center justify-between">
            <span class="text-purple-300 font-bold text-base">\u672c\u5716\u6548\u7387\u7d71\u8a08</span>
            <div class="flex items-center gap-2">
                <button onclick="toggleAuditView()" class="btn px-3 py-1 text-xs bg-indigo-900 border-indigo-600 text-indigo-200 font-bold">\u6389\u843d\u7269</button>
                <button onclick="auditReset()" class="btn px-3 py-1 text-xs bg-slate-700 border-slate-500 text-slate-200">\u91cd\u7f6e</button>
            </div>
        </div>
        <div class="text-slate-400 text-xs">\u5df2\u89c0\u6e2c ${mins.toFixed(2)} \u5206\u9418\u30fb\u64ca\u6bba ${_audit.kills.toLocaleString()}\uff08\u63db\u5730\u5716\u6703\u81ea\u52d5\u91cd\u7f6e\uff09</div>
        <div class="bg-slate-800/60 rounded p-2 flex flex-col gap-1.5">
            <div class="text-cyan-300 font-bold">\u6389\u843d\u8ffd\u8e64 <span class="text-slate-500 text-xs font-normal">\uff08\u6700\u591a ${AUDIT_MAX} \u7a2e\uff09</span></div>
            <div class="flex flex-col gap-1">${watchHtml}</div>
            ${histHtml}
            <div class="flex items-center gap-2">
                <select id="audit-pick" class="flex-1 min-w-0 bg-slate-900 border border-slate-600 text-white rounded px-2 py-1 text-sm"><option value="">\u9078\u64c7\u8981\u8ffd\u8e64\u7684\u6389\u843d\u2026</option>${auditPickOptions()}</select>
                <button onclick="auditAddPick()" class="btn px-3 py-1 text-sm bg-cyan-900 border-cyan-700 text-cyan-200 font-bold">\u8ffd\u8e64</button>
            </div>
            <div class="flex items-center gap-2">
                <input id="audit-add-input" type="text" placeholder="\u6216\u8f38\u5165\u7269\u54c1\u540d\u7a31\uff08\u5982\uff1a\u6b7b\u4ea1\u9a0e\u58eb \u7684\u947d\u77f3\u5361\uff09" class="flex-1 min-w-0 bg-slate-900 border border-slate-600 text-white rounded px-2 py-1 text-sm" value="${_val.replace(/"/g,'&quot;')}">
                <button onclick="auditAddFromInput()" class="btn px-3 py-1 text-sm bg-cyan-900 border-cyan-700 text-cyan-200 font-bold">\u65b0\u589e</button>
            </div>
        </div>
        <div class="grid grid-cols-2 gap-2">
            <div class="bg-slate-800/60 rounded p-2"><div class="text-slate-400 text-xs">\u7d2f\u7a4d\u7d93\u9a57${expNote}</div><div class="text-yellow-300 font-bold text-base">${_audit.exp.toLocaleString()}</div></div>
            <div class="bg-slate-800/60 rounded p-2"><div class="text-slate-400 text-xs">\u7d14\u91d1\u5e63\u6de8\u589e</div><div class="text-yellow-400 font-bold text-base">${gold.toLocaleString()}</div></div>
            <div class="bg-slate-800/60 rounded p-2"><div class="text-slate-400 text-xs">\u7d93\u9a57 / 10\u5206</div><div class="text-amber-300 font-bold text-base">${exp10.toLocaleString()}</div></div>
            <div class="bg-slate-800/60 rounded p-2"><div class="text-slate-400 text-xs">\u91d1\u5e63 / 10\u5206</div><div class="text-green-300 font-bold text-base">${gold10.toLocaleString()}</div></div>
        </div>
        <div class="border-t border-slate-700 pt-2">
            <div class="text-emerald-300 font-bold mb-2">DPS \u7d71\u8a08 <span class="text-slate-500 text-xs font-normal">\uff08\u672c\u5716\u6bcf\u79d2\u8f38\u51fa·\u5404\u50ad\u5175\u7368\u7acb\uff09</span></div>
            <div class="flex flex-col gap-1.5">${_dpsHtml}</div>
        </div>
    </div>`;
}

function toggleAuditView() { _auditView = (_auditView === 'stats') ? 'drops' : 'stats'; try { renderAuditTab(); } catch(e) {} }

function _auditMobDrops(mobName) {
    let ids = [];
    let push = (tbl) => { if (tbl && tbl[mobName]) tbl[mobName].forEach(e => { let id = Array.isArray(e) ? e[0] : e; if (id && DB.items[id] && ids.indexOf(id) === -1 && !trialDropBlocked(id)) ids.push(id); }); };   
    if (typeof MOB_DROPS !== 'undefined') push(MOB_DROPS);
    if (typeof DARK_WEAPON_DROPS !== 'undefined') push(DARK_WEAPON_DROPS);
    if (typeof DARK_CRYSTAL_DROPS !== 'undefined') push(DARK_CRYSTAL_DROPS);
    if (typeof DRAGON_DROPS !== 'undefined') push(DRAGON_DROPS);   
    if (typeof WARRIOR_DROPS !== 'undefined') push(WARRIOR_DROPS);   
    if (typeof MEM_DROPS !== 'undefined') push(MEM_DROPS);   
    return ids;
}
function renderAuditDrops(el) {
    let pool = (typeof DB !== 'undefined' && DB.maps && typeof mapState !== 'undefined') ? (DB.maps[mapState.current] || null) : null;
    let body;
    if (!pool || !pool.length) {
        body = '<div class="text-slate-500 text-sm">\u76ee\u524d\u5730\u5716\u6c92\u6709\u602a\u7269\u6389\u843d\u8cc7\u6599\u3002</div>';
    } else {
        
        let sorted = pool.slice().sort((a, b) => ((DB.mobs[a] && DB.mobs[a].lv) || 0) - ((DB.mobs[b] && DB.mobs[b].lv) || 0));
        body = sorted.map(mid => {
            let mob = DB.mobs[mid]; if (!mob) return '';
            let drops = _auditMobDrops(mob.n);
            
            let _seen = { [mid]: 1 }, _t = mob.transformTo;
            while (_t && DB.mobs[_t] && !_seen[_t]) { _seen[_t] = 1; _auditMobDrops(DB.mobs[_t].n).forEach(id => { if (drops.indexOf(id) === -1) drops.push(id); }); _t = DB.mobs[_t].transformTo; }
            let dropHtml = drops.length
                ? drops.map(id => `<span class="${getItemColor({ id })}">${DB.items[id].n}</span>`).join('\u3001')
                : '<span class="text-slate-500">\uff08\u7121\u6389\u843d\u7269\uff09</span>';
            let _nameCls = mob.boss ? 'text-orange-400' : getMobColor(mob.lv);   
            return `<div class="bg-slate-800/60 rounded p-2">
                <div class="font-bold ${_nameCls} mb-1">${mob.boss ? '\ud83d\udc51 ' : ''}${mob.n} <span class="text-slate-500 text-xs">Lv.${mob.lv}</span></div>
                <div class="text-xs leading-relaxed">${dropHtml}</div>
            </div>`;
        }).join('');
    }
    el.innerHTML = `<div class="flex flex-col gap-3 text-sm">
        <div class="flex items-center justify-between">
            <span class="text-purple-300 font-bold text-base">\u672c\u5716\u6389\u843d\u7269\u54c1</span>
            <button onclick="toggleAuditView()" class="btn px-3 py-1 text-xs bg-indigo-900 border-indigo-600 text-indigo-200 font-bold">\u7d71\u8a08\u8868</button>
        </div>
        <div class="text-slate-400 text-xs">\u76ee\u524d\u5730\u5716\u51fa\u6c92\u7684\u602a\u7269\u8207\u5176\u6389\u843d\u7269\u54c1\uff08\u4e0d\u542b\u6a5f\u7387\uff09\u3002</div>
        ${body}
    </div>`;
}
setInterval(() => { try { renderAuditTab(); } catch(e) {} }, 2000);   







function classicDropMult() { return 1; }
function trialItemDropMult(id) { return 1; }

function partyActiveMemberCount() { return Math.min(8, 1 + GiranPartyView.combatAllies().filter(a => a && !a._downed).length); }
function partyExpShareCount() { return partyActiveMemberCount(); }   
function partyRewardMult() { return partyActiveMemberCount(); }
function partyDropRate(rate) { return Math.min(1, Math.max(0, Number(rate) || 0) * partyRewardMult()); }

function grantPartyTrialQuestDrop(itemId, cnt) {
    cnt = Math.max(1, Math.floor(Number(cnt) || 1));
    let mainActive = typeof trialItemActive !== 'function' || trialItemActive(itemId);
    let main = false;
    if (mainActive) {
        let gained = gainItem(itemId, cnt);
        main = !!(gained && (gained.cnt || 0) > 0);
    }
    let capped = DB.items[itemId] && DB.items[itemId].maxHold;
    let allies = (!mainActive || !capped) && typeof allyQueueTrialQuestItem === 'function' ? allyQueueTrialQuestItem(itemId, cnt) : [];
    return { main: main, allies: allies || [] };
}
function grantPartyStageQuestDrop(itemId, mainActive, cnt) {
    cnt = Math.max(1, Math.floor(Number(cnt) || 1));
    let main = false;
    if (mainActive) {
        let gained = gainItem(itemId, cnt);
        main = !!(gained && (gained.cnt || 0) > 0);
    }
    let capped = DB.items[itemId] && DB.items[itemId].maxHold;
    let allies = (!mainActive || !capped) && typeof allyQueueStageQuestItem === 'function' ? allyQueueStageQuestItem(itemId, cnt) : [];
    return { main: main, allies: allies || [] };
}
function partyQuestDropSubject(result) {
    let names = (result && result.allies) || [];
    if (result && result.main) return names.length ? `\u4f60\u8207\u968a\u54e1 ${names.join('\u3001')}` : '\u4f60';
    return names.length ? `\u968a\u9577\uff08\u968a\u54e1 ${names.join('\u3001')}\uff09` : '\u4f60';
}

function partyExpBonusPct() {
    let _mates = GiranPartyView.combatAllies().filter(a => a && !a._downed).length;
    if (_mates <= 0) return 0;
    return _mates * ((player && player.cls === 'royal') ? 8 : 4);   
}





function doMobTransform(idx) {
    let mob = mapState.mobs[idx];
    if (!mob || mob._dead || !mob.transformTo) return;
    let base = DB.mobs[mob.transformTo];
    if (!base) return;
    
    let next = { ...base, curHp: base.hp, uid: uid(), _born: mob._born, _magCd: {}, justHit: false, st: newMobStatus(), _bornMs: mob._bornMs || Date.now(), _justTransformedTick: state.ticks };
    if (window.AFK_CARD_COMBAT) window.AFK_CARD_COMBAT.inheritTarget(mob, next);
    mapState.mobs[idx] = next;  
    if (typeof applySherineBuff === 'function') { try { applySherineBuff(idx); } catch (e) {} }   
    if (base.hard) initHardSkin(next);
    logCombat(mob.transformLogText
        ? `<span class="${getMobColor(mob.lv)}">${mob.n}</span> ${mob.transformLogText}\uff01`
        : `<span class="${getMobColor(mob.lv)}">${mob.n}</span> \u7684\u8eab\u8ec0\u8ff8\u767c\u5996\u529b\u2014\u2014\u8b8a\u8eab\u70ba <span class="${getMobColor(next.lv)} font-bold">${next.n}</span>\uff01`, 'enemy');   
    if (typeof vfxBossEntrance === 'function') { try { vfxBossEntrance(next, mob.transformFxText ? { sub: '\u25c8\u3000\u982d \u76ee \u8b8a \u8eab\u3000\u25c8', name: mob.transformFxText } : null); } catch (e) {} }   
    renderMobs(); updateUI();
}


function monsterGoldRange(mob) {
    let lv = Math.max(1, Number(mob && mob.lv) || 1);
    let mean = 20 + 3 * lv + 0.06 * lv * lv;
    let diffMult = (mob && mob.hard && !mob.boss) ? 1.25 : 1;
    let gMin, gMax;
    let cfgMin = Number(mob && mob.goldMin), cfgMax = Number(mob && mob.goldMax);
    let bossHasConfiguredGold = !!(mob && mob.boss && Number.isFinite(cfgMin) && Number.isFinite(cfgMax) && cfgMin > 0 && cfgMax >= cfgMin);
    if (bossHasConfiguredGold) {
        
        gMin = Math.floor(cfgMin); gMax = Math.floor(cfgMax);
    } else {
        let worldMult = 1;
        if (mob && mob._sherine) worldMult *= mob._sherineMad ? 10 : 5;
        if (mob && mob._grace) worldMult *= 10;
        gMin = Math.round(mean * 0.65 * diffMult * worldMult);
        gMax = Math.round(mean * 1.35 * diffMult * worldMult);
    }
    return { min: Math.max(1, gMin), max: Math.max(Math.max(1, gMin), gMax) };
}
function killMob(idx) {
    let mob = mapState.mobs[idx];
    if (!mob || mob._dead) return;        
    if (mob._justTransformedTick != null && state.ticks - mob._justTransformedTick <= 5 && mob.curHp > 0) return;   
    if (mob.transformTo && DB.mobs[mob.transformTo]) { doMobTransform(idx); return; }   
    if (state.antharas && mapState.current === 'antharas_lair' && mob.n === (window.__afkAntFinal || '\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af') &&    
       
        typeof antharasClaimDailyClear === 'function') {
        let _antClaim = antharasClaimDailyClear();
        if (!_antClaim.ok) {
            if (_antClaim.storageError) {
                mob.curHp = 1;
                logSys('<span class="text-red-400 font-bold">\u5b89\u5854\u745e\u65af\u901a\u95dc\u7d00\u9304\u66ab\u6642\u7121\u6cd5\u5beb\u5165\uff0c\u982d\u76ee\u6062\u5fa9 1 HP\uff1b\u8acb\u518d\u6b21\u653b\u64ca\u91cd\u8a66\u3002</span>');
                return;
            }
            mob._dead = true; mob.curHp = 0;
            state.antharas = 0; state._antAdvance = false;
            let _usedNames = (_antClaim.names || []).join('\u3001') || '\u968a\u4f0d\u4e2d\u7684\u89d2\u8272';
            logSys(`<span class="text-amber-300 font-bold">${_usedNames} \u4eca\u65e5\u5df2\u5b8c\u6210\u904e\u5b89\u5854\u745e\u65af\u526f\u672c\uff0c\u672c\u6b21\u4e0d\u91cd\u8907\u7d50\u7b97\u901a\u95dc\u8207\u6389\u843d\u3002</span>`);
            setMapSelectors('town_witon'); changeMap(true);
            try { saveGame(); } catch (e) {}
            return;
        }
    }
    mob._dead = true;
    window.GiranWorldBosses?.defeated(mob);
    try { vfxKill(mob); } catch(e){}   
    try { playMobKill(mob); } catch(e){}   
    if (mob.curHp > 0) mob.curHp = 0;     
    let _kbRoom = !!KING_ROOMS[mapState.current];   
    let _kbNoReward = _kbRoom && !mob.boss;                     
    _sherineLootCtx = mob._sherine ? { mad: !!mob._sherineMad } : null;   
    _tradLootCtx = traditionalActive();   
    _vfxLootCtx = true;   
    _lootMobInfo = { n: mob.n, lv: mob.lv, boss: !!mob.boss };   
    
    
    
    
    let _svKillSrc = _combatSrc; _combatSrc = 'player';
    try {
    if (typeof pvpOnKillMob === 'function') pvpOnKillMob(mob);
    if (typeof necroBookOnKill === 'function') necroBookOnKill(mob);   
    if(typeof auditTrackKill === 'function') auditTrackKill(mob);   
    
    let _hideKillMsg = (mob.race === '\u5efa\u7bc9' && mob.noAutoTeleport);
    if(!_hideKillMsg) logCombat(`\u64ca\u6557\u4e86 <span class="${getMobColor(mob.lv)}">${mob.n}</span>\uff01`, 'player-heavy');  
    
    let _expEach = mob.exp * (1 + partyExpBonusPct() / 100);
    let _petExpGain = Math.floor(_expEach * (1 + dollFieldVal('expBonus') / 100));   
    let _playerExpGain = Math.floor(_petExpGain * getExpGainMult(player.lv) * (typeof window.__afkTtmiExpMult === 'function' ? window.__afkTtmiExpMult(player) : 1))  ;   
    if (typeof window.__afkExpShare === 'function') _playerExpGain = (typeof window.__afkExpCarry === 'function') ? window.__afkExpCarry(player, _playerExpGain * window.__afkExpShare(player)) : Math.floor(_playerExpGain * window.__afkExpShare(player));        
    if (window.LineageGrowth) {
        
        let _pg = Math.floor(_petExpGain * (typeof window.__afkTtmiExpMult === 'function' ? window.__afkTtmiExpMult(player) : 1));
        if (typeof window.__afkExpShare === 'function') _pg *= window.__afkExpShare(player);
        window.LineageGrowth.gainXP(_pg);
    }
    if(player.d.giranBookXp)_playerExpGain=Math.floor(_playerExpGain*(100+player.d.giranBookXp)/100);
    player.exp += _playerExpGain;
    checkLvUp();
    
    if (typeof petsGainExp === 'function') petsGainExp(_petExpGain);
    
    if (mob.exp) {
        GiranPartyView.combatAllies().forEach(a => {
            if (!a || a._downed) return;
            let _gain = (typeof window.__afkExpCarry === 'function' && typeof window.__afkExpShare === 'function') ? window.__afkExpCarry(a, _expEach * getExpGainMult(a.lv || 1) * window.__afkExpShare(a)) : Math.floor(_expEach * getExpGainMult(a.lv || 1) * (typeof window.__afkExpShare === 'function' ? window.__afkExpShare(a) : 1));        
            if(a.d?.giranBookXp)_gain=Math.floor(_gain*(100+a.d.giranBookXp)/100);
            if (_gain <= 0) return;
            a.exp = (a.exp || 0) + _gain;
            a._expGained = (a._expGained || 0) + _gain;
            let _up = 0;
            while ((a.lv || 1) < (typeof window.__afkLvCap === 'function' ? window.__afkLvCap(a) : 100) && a.exp >= getExpReq(a.lv)) {     a.exp -= getExpReq(a.lv); a.lv++; if (a.lv >= 50) a.bonus = (a.bonus || 0) + 1; _up++; }   
            if ((a.lv || 1) >= (typeof window.__afkLvCap === 'function' ? window.__afkLvCap(a) : 100)) a.exp = 0;    
            if (_up > 0) { try { if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(a); } catch (e) {} logCombat(`<span class="text-yellow-300 font-bold">\u5354\u529b\u50ad\u5175 ${a._allyName} \u5347\u7d1a\u4e86\uff01\u76ee\u524d Lv.${a.lv}</span>`, 'mercenary'); try { renderSquadPanel(); } catch (e) {} }
        });
    }
    let _goldDropRate = mob.boss ? 1 : ((typeof window.__afkGoldRate === 'function') ? window.__afkGoldRate(mob) : 0.7);       
    if (!_kbNoReward && !mob.noGold && Math.random() < _goldDropRate) {
        let _goldRange = monsterGoldRange(mob);
        let g = _goldRange.min + Math.floor(Math.random() * (_goldRange.max - _goldRange.min + 1));
        g = Math.max(1, Math.floor(g * (0.9 + Math.random() * 0.2)));   
        
        g = Math.floor(g * (1 + dollFieldVal('goldBonus') / 100) * partyRewardMult());   
        player.gold += g;
        

    }
    
    
    
    
    if (typeof petCaptureOnKill === 'function') petCaptureOnKill(mob);
    
    if (player.eq && player.eq.wpn && player.eq.wpn.id === 'wpn_giltas_sword') player._giltasFuryUntil = state.ticks + 100;
    if (player.allies && player.allies.length) GiranPartyView.combatAllies().forEach(a => { if (a && !a._downed && a.eq && a.eq.wpn && a.eq.wpn.id === 'wpn_giltas_sword') a._giltasFuryUntil = state.ticks + 100; });
    
    if (player.eq && player.eq.helm && (DB.items[player.eq.helm.id] || {}).killHealHp && !player.dead && player.hp > 0) {let hd=DB.items[player.eq.helm.id];if(window.AFK_RELIC_RUNTIME)window.AFK_RELIC_RUNTIME.procHeal(player,hd.killHealHp,hd.relicBase||player.eq.helm.id);else player.hp=Math.min(player.mhp,player.hp+hd.killHealHp);}  
    if (player.allies && player.allies.length) GiranPartyView.combatAllies().forEach(a => { if (a && !a._downed && a.eq && a.eq.helm && (DB.items[a.eq.helm.id] || {}).killHealHp) {let hd=DB.items[a.eq.helm.id];if(window.AFK_RELIC_RUNTIME)window.AFK_RELIC_RUNTIME.procHeal(a,hd.killHealHp,hd.relicBase||a.eq.helm.id);else a.curHp=Math.min(a.mhp||1,(a.curHp||0)+hd.killHealHp);}   });
    
    let _giltasWandTriggered = [];
    if (player.eq && player.eq.wpn && player.eq.wpn.id === 'wpn_giltas_wand') { let _gwB = (typeof pvpEvilBonus === 'function' ? pvpEvilBonus(20) : 0); let _gwSame = player._giltasWandFuryUntil > state.ticks && player._giltasWandBonus === _gwB; player._giltasWandFuryUntil = state.ticks + 100; player._giltasWandBonus = _gwB; if (!_gwSame) _giltasWandTriggered.push(player); }   
    if (player.allies && player.allies.length) GiranPartyView.combatAllies().forEach(a => { if (a && !a._downed && a.eq && a.eq.wpn && a.eq.wpn.id === 'wpn_giltas_wand') { let _gwP = player, _gwB = 0; player = a;   try { _gwB = (typeof pvpEvilBonus === 'function' ? pvpEvilBonus(20) : 0); } finally { player = _gwP; } let _gwSame = a._giltasWandFuryUntil > state.ticks && a._giltasWandBonus === _gwB; a._giltasWandFuryUntil = state.ticks + 100; a._giltasWandBonus = _gwB; if (!_gwSame) _giltasWandTriggered.push(a); }  });
    if (_giltasWandTriggered.includes(player)) calcStats();
    _giltasWandTriggered.forEach(a => { if (a !== player && typeof _allyLevelRecompute === 'function') _allyLevelRecompute(a); });

    
    {
    if (mob.n === '\u5361\u745e') {
        ['item_dragon_claw', 'item_lizard_horn', 'item_crystal_ball', 'item_orc_amulet'].forEach(q => {
            let st = player.inv.find(i => i.id === q && i.cnt > 0);
            if (st) st.cnt--;
        });
        player.inv = player.inv.filter(i => i.cnt == null || i.cnt > 0);   
        logSys('<span class="text-amber-300 font-bold">\u5c01\u5370\u4e4b\u7269\u5931\u53bb\u4e86\u529b\u91cf\uff1a</span><span class="text-amber-200">\u98db\u9f8d\u7684\u722a\u5b50\u3001\u8725\u8734\u7684\u89d2\u3001\u6c34\u6676\u7403\u3001\u5996\u9b54\u6230\u58eb\u8b77\u8eab\u7b26 \u5404\u6d88\u8017\u4e86 1 \u500b\u3002</span>');
    }

    
    if (player.masteryQuest === 'active' && MASTERY_DATA[player.cls] && mob.n === MASTERY_DATA[player.cls].boss
        && !player.inv.some(i => i.id === 'item_mastery_proof')) {
        gainItem('item_mastery_proof', 1);
        logSys('<span class="text-amber-300 font-bold">\u2726 \u4f60\u5f9e\u5f37\u6575\u7684\u6b98\u9ab8\u4e2d\u62fe\u8d77\u4e86\u300c\u7cbe\u901a\u4e4b\u8b49\u300d\u2014\u2014\u56de\u5a01\u9813\u6751\u627e\u6f22\u5427\u3002</span>');
    }

    
    { let main = questCls(player) === 'knight' && player.trialStage === 1 && mob.n === '\u9ed1\u6697\u5996\u7cbe\u5c07\u8ecd' && !player.inv.some(i => i.id === 'item_dantes_letter');
      let ally = mob.n === '\u9ed1\u6697\u5996\u7cbe\u5c07\u8ecd' && typeof allyStageQuestItemActive === 'function' && allyStageQuestItemActive('item_dantes_letter');
      if ((main || ally) && Math.random() < partyDropRate(0.01)) { let got = grantPartyStageQuestDrop('item_dantes_letter', main); if (got.main || got.allies.length) logSys(`<span class="text-amber-300 font-bold">\u2726 ${partyQuestDropSubject(got)}\u53d6\u5f97\u4e86 \u4e39\u7279\u65af\u7684\u53ec\u66f8\u3002</span>`); } }
    { let main = questCls(player) === 'elf' && player.trialStage === 1 && mob.n === '\u5de8\u5927\u5175\u87fb' && !player.inv.some(i => i.id === 'item_ancient_book');
      let ally = mob.n === '\u5de8\u5927\u5175\u87fb' && typeof allyStageQuestItemActive === 'function' && allyStageQuestItemActive('item_ancient_book');
      if ((main || ally) && Math.random() < partyDropRate(0.05))     { let got = grantPartyStageQuestDrop('item_ancient_book', main); if (got.main || got.allies.length) logSys(`<span class="text-amber-300 font-bold">\u2726 ${partyQuestDropSubject(got)}\u53d6\u5f97\u4e86 \u53e4\u4ee3\u9ed1\u5996\u4e4b\u79d8\u7b08\u3002</span>`); } }
    { let main = questCls(player) === 'dark' && player.trialStage === 1 && mob.n === '\u9ed1\u6697\u68f2\u6797\u8005' && !player.inv.some(i => i.id === 'item_chaos_key');
      let ally = mob.n === '\u9ed1\u6697\u68f2\u6797\u8005' && typeof allyStageQuestItemActive === 'function' && allyStageQuestItemActive('item_chaos_key');
      if ((main || ally) && Math.random() < partyDropRate(0.01)) { let got = grantPartyStageQuestDrop('item_chaos_key', main); if (got.main || got.allies.length) logSys(`<span class="text-amber-300 font-bold">\u2726 ${partyQuestDropSubject(got)}\u53d6\u5f97\u4e86 \u6df7\u6c8c\u9470\u5319\u3002</span>`); } }
    { let main = questCls(player) === 'royal' && player.trialStage === 1 && mob.n === '\u5c0f\u60e1\u9b54' && !player.inv.some(i => i.id === 'item_royal_order');
      let ally = mob.n === '\u5c0f\u60e1\u9b54' && typeof allyStageQuestItemActive === 'function' && allyStageQuestItemActive('item_royal_order');
      if ((main || ally) && Math.random() < partyDropRate(0.01)) { let got = grantPartyStageQuestDrop('item_royal_order', main); if (got.main || got.allies.length) logSys(`<span class="text-amber-300 font-bold">\u2726 ${partyQuestDropSubject(got)}\u53d6\u5f97\u4e86 \u8abf\u8077\u547d\u4ee4\u66f8\u3002</span>`); } }   
    { let main = questCls(player) === 'knight' && player.trialStage === 2 && mapState.current === 'elf_grave' && (player.inv || []).reduce((s, i) => s + (i.id === 'item_elf_whisper' ? (i.cnt || 0) : 0), 0) < 10;
      let ally = mapState.current === 'elf_grave' && typeof allyStageQuestItemActive === 'function' && allyStageQuestItemActive('item_elf_whisper');
      if ((main || ally) && Math.random() < partyDropRate(0.01)) { let got = grantPartyStageQuestDrop('item_elf_whisper', main); if (got.main || got.allies.length) logSys(`<span class="text-amber-300 font-bold">\u2726 ${partyQuestDropSubject(got)}\u62fe\u8d77\u4e86 \u7cbe\u9748\u7684\u79c1\u8a9e\u3002</span>`); } }   
    if (mob.n === '\u9b54\u65cf\u6697\u6bba\u5718') {
        { let main = questCls(player) === 'elf' && player.trialStage === 2 && !player.inv.some(i => i.id === 'item_sealed_intel'); let ally = typeof allyStageQuestItemActive === 'function' && allyStageQuestItemActive('item_sealed_intel'); if (main || ally) { let got = grantPartyStageQuestDrop('item_sealed_intel', main); if (got.main || got.allies.length) logSys(`<span class="text-amber-300 font-bold">\u2726 ${partyQuestDropSubject(got)}\u5f9e\u9b54\u65cf\u6697\u6bba\u5718\u8eab\u4e0a\u53d6\u5f97\u4e86 \u5bc6\u5c01\u7684\u60c5\u5831\u66f8\u3002</span>`); } }
        { let main = questCls(player) === 'mage' && player.trialStage === 1 && !player.inv.some(i => i.id === 'item_spy_report'); let ally = typeof allyStageQuestItemActive === 'function' && allyStageQuestItemActive('item_spy_report'); if (main || ally) { let got = grantPartyStageQuestDrop('item_spy_report', main); if (got.main || got.allies.length) logSys(`<span class="text-amber-300 font-bold">\u2726 ${partyQuestDropSubject(got)}\u5f9e\u9b54\u65cf\u6697\u6bba\u5718\u8eab\u4e0a\u53d6\u5f97\u4e86 \u9593\u8adc\u5831\u544a\u66f8\u3002</span>`); } }
    }

    
    if (mapState.current === 'demon_temple') player.flameAffinity = (player.flameAffinity || 0) + 1;

    
    if (mob.siegeEnemy && !mob.trollPlayer && !mob.siegeV2) pledgeBonusDrop(mob);   
    if (mob.trollPlayer) {   
        if (!mob._siegePlayer && player.trollPlayers) player.trollPlayers = player.trollPlayers.filter(t => t && t.n !== mob.n);
        if (!mob._siegePlayer && typeof pvpReleaseAlignLock === 'function') pvpReleaseAlignLock(mob.n);
        logSys(`<span class="text-amber-300 font-bold">\u4f60\u64ca\u6557\u4e86 ${_trollDefeatNameHtml(mob)}\uff0c${_trollDefeatEnding()}</span>`);
        pledgeBonusDrop(mob, (typeof playerNpcDropRate === 'function') ? playerNpcDropRate(mob) : 0.10);   
        if (typeof playerNpcRelicDrop === 'function') playerNpcRelicDrop(mob);   
    }

    
    const dedicatedDropName = mob._giranGeneralLoot ? null : mob.n;
    if (['\u5b89\u5854\u745e\u65af', '\u6cd5\u5229\u6602', '\u5df4\u62c9\u5361\u65af', '\u6797\u5fb7\u62dc\u723e'].includes(dedicatedDropName)) {
        if (Math.random() < partyDropRate(0.10)) {
            gainItem('item_dragon_egg', 1);
            logSys('<span class="text-amber-300 font-bold">\u2726 \u4f60\u5f9e\u5de8\u9f8d\u7684\u6b98\u9ab8\u4e2d\u62fe\u8d77\u4e86\u4e00\u9846\u300c\u9811\u76ae\u5e7c\u9f8d\u86cb\u300d\u2014\u2014\u5b83\u4f3c\u4e4e\u5728\u547c\u559a\u8457\u4ec0\u9ebc\u2026\u2026</span>');
        }
        if (Math.random() < partyDropRate(0.10)) {
            gainItem('item_dragon_egg2', 1);
            logSys('<span class="text-sky-300 font-bold">\u2726 \u4f60\u5f9e\u5de8\u9f8d\u7684\u6b98\u9ab8\u4e2d\u62fe\u8d77\u4e86\u4e00\u9846\u300c\u6dd8\u6c23\u5e7c\u9f8d\u86cb\u300d\u2014\u2014\u86cb\u6bbc\u88e1\u50b3\u4f86\u8abf\u76ae\u7684\u9a37\u52d5\u2026\u2026</span>');
        }
    }

    
    let dropList = (_kbNoReward || !dedicatedDropName) ? [] : (MOB_DROPS[dedicatedDropName] || []);
    
    
    if (!_kbNoReward && mob._giranGeneralLoot) dropList = (MOB_DROPS[mob.n] || []).filter(e => typeof e[0] === 'string' && e[0].indexOf('relic_r126_') === 0);   
    if (dedicatedDropName && typeof window.__afkDropListFilter === 'function') { try { dropList = window.__afkDropListFilter(mob, dropList) || dropList; } catch (e) {} }    
    let _dropBase = (mob._dream ? 8 : (mob._grace ? 10 : (mob._sherine ? (mob._sherineMad ? 5 : 3) : 1)));       
    if (mob._dream && typeof window.__afkDreamDropBase === 'function') _dropBase = window.__afkDreamDropBase();    
    let _dropMult = _dropBase * classicDropMult() * partyRewardMult();   
    let _afkDropBag = (typeof window.__afkDropCap === 'function') ? [] : null;  
    dropList.forEach(entry => {
        let itemId = entry[0];
        let ratePct = entry[1];               
        if (typeof window.__afkDropRateMult === 'function') { try { ratePct *= (Number(window.__afkDropRateMult(mob, itemId)) || 1); } catch (e) {} }    
        if(!DB.items[itemId]) return;          
        if(trialDropBlocked(itemId)) return;   
        if (typeof trialForced100 === 'function' && trialForced100(itemId)) { grantPartyTrialQuestDrop(itemId, 1); return; }   
        let _clMult = (mob.n === '\u5361\u745e' && itemId === 'wpn_dragonslayer') ? 1 : trialItemDropMult(itemId);   
        let _relicX2 = !DB.items[itemId].relic ? 1 : (typeof window.__afkRelicDropMult === 'function' ? window.__afkRelicDropMult() : ((typeof mainPlayerHasEquippedEffect === 'function' && mainPlayerHasEquippedEffect('relicDropX2')) ? 2 : 1));       
        { let _rr = (typeof window.__afkRiftDrop === 'function') ? window.__afkRiftDrop(itemId, ratePct, mob) : null; if (_rr != null) { if (_rr > 0 && typeof window.__afkDropOdds === 'function') window.__afkDropOdds(itemId, Math.min(1, _rr / 100), ratePct); if (_rr > 0 && Math.random() < _rr / 100) { if (_afkDropBag) _afkDropBag.push([itemId, _rr / 100, ratePct]); else gainItem(itemId, 1); } return; } }  
        { let _pp = partyDropRate((ratePct * _dropBase * _clMult * _relicX2) / 100); if (typeof window.__afkDropOdds === 'function') window.__afkDropOdds(itemId, _pp, ratePct);     if(Math.random() < _pp) { if (_afkDropBag) _afkDropBag.push([itemId, _pp, ratePct]); else gainItem(itemId, 1); } }
    });
    if (_afkDropBag) { try { window.__afkDropCap(_afkDropBag, mob); } catch (e) { _afkDropBag.forEach(x => gainItem(x[0], 1)); } }

    
    if (!_kbNoReward && !mob.siegeV2 && (mob.lv || 0) >= 40 && mob.race !== '\u8840\u76df') {   
        let _panRate = mob.boss ? (mapState.current === 'dream_island' ? 0 : 0.01) : 0.0001;   
        let _panP = _panRate > 0 ? partyDropRate(_panRate * classicDropMult()) : 0;
        if (_panP > 0 && typeof window.__afkDropOdds === 'function') window.__afkDropOdds('*pan', _panP, 100);    
        if (_panRate > 0 && Math.random() < _panP) {
            const _PANACEA = ['panacea_str', 'panacea_dex', 'panacea_con', 'panacea_int', 'panacea_wis', 'panacea_cha'];
            let _pid = _PANACEA[Math.floor(Math.random() * _PANACEA.length)];
            gainItem(_pid, 1);
            logSys(`<span class="text-pink-300 font-bold">\u2726 \u7f55\u898b\u6389\u843d\uff01</span>\u4f60\u7372\u5f97\u4e86 <span class="text-pink-300 font-bold">${DB.items[_pid].n}</span>\u3002`);
        }
    }

    
    {
        
        let _refine = player.skills.includes('sk_dark_refine')
            || GiranPartyView.combatAllies().some(a => a && !a._downed && (a.curHp || 0) > 0
                && a.cls === 'dark' && a.skills && a.skills.includes('sk_dark_refine'));
        let _cdm = classicDropMult();   
        if (mapState.current === 'silent_outer') {
            if (Math.random() < partyDropRate((_refine ? 0.30 : 0.20) * _cdm)) gainItem('mat_blackstone2', 1);
            if (Math.random() < partyDropRate((_refine ? 0.15 : 0.10) * _cdm)) gainItem('mat_blackstone3', 1);
        } else if (_refine && typeof mapCategoryOf === 'function' && ['wild','dungeon'].includes(mapCategoryOf(mapState.current))) {   
            if (Math.random() < partyDropRate(0.01 * _cdm))  gainItem('mat_blackstone2', 1);
            if (Math.random() < partyDropRate(0.005 * _cdm)) gainItem('mat_blackstone3', 1);
            if (Math.random() < partyDropRate(0.001 * _cdm)) gainItem('mat_blackstone4', 1);
        }
    }
    
    {
        let _oreRates = { '\u77f3\u982d\u9ad8\u5d19':100, '\u92fc\u9435\u9ad8\u5d19':100, '\u4f8f\u5112':50, '\u4f8f\u5112\u6230\u58eb':50, '\u9ed1\u9a0e\u58eb':50, '\u54c8\u67cf\u54e5\u5e03\u6797':50, '\u8725\u8734\u4eba':50 };
        let _or = _oreRates[dedicatedDropName];
        if (!_kbNoReward && _or && Math.random() < partyDropRate(_or / 100 * classicDropMult())) gainItem('mat_silverore', 1);   
    }
    
    if (!_kbNoReward && typeof mapRegionOf === 'function' && mapRegionOf(mapState.current) === 'rastabad' && player.inv.some(i => i.id === 'item_dk_insignia')) {   
        if (Math.random() < partyDropRate(0.001 * classicDropMult())) gainItem('mat_holy_relic', 1);
    }
    
    { let _dwd = (dedicatedDropName && typeof DARK_WEAPON_DROPS !== 'undefined') ? DARK_WEAPON_DROPS[dedicatedDropName] : null;
      if (_dwd && !_kbNoReward) _dwd.forEach(e => { if (DB.items[e[0]] && Math.random() < (e[1] * _dropMult) / 100) gainItem(e[0], 1); }); }
    
    { let _dcd = (dedicatedDropName && typeof DARK_CRYSTAL_DROPS !== 'undefined') ? DARK_CRYSTAL_DROPS[dedicatedDropName] : null;
      if (_dcd && !_kbNoReward) _dcd.forEach(e => { if (DB.items[e[0]] && Math.random() < (e[1] * _dropMult) / 100) gainItem(e[0], 1); }); }
    
    { let _drd = (dedicatedDropName && typeof DRAGON_DROPS !== 'undefined') ? DRAGON_DROPS[dedicatedDropName] : null;   
      if (_drd && !_kbNoReward) _drd.forEach(e => { if (!DB.items[e[0]] || trialDropBlocked(e[0])) return;
          if (typeof trialForced100 === 'function' && trialForced100(e[0])) { grantPartyTrialQuestDrop(e[0], 1); return; }   
          if (Math.random() < (e[1] * _dropBase * partyRewardMult() * trialItemDropMult(e[0])) / 100) gainItem(e[0], 1); }); }   
    
    { let _wrd = (dedicatedDropName && typeof WARRIOR_DROPS !== 'undefined') ? WARRIOR_DROPS[dedicatedDropName] : null;
      if (_wrd && !_kbNoReward) _wrd.forEach(e => { if (!DB.items[e[0]] || trialDropBlocked(e[0])) return;   
          if (typeof trialForced100 === 'function' && trialForced100(e[0])) { grantPartyTrialQuestDrop(e[0], 1); return; }
          if (Math.random() < (e[1] * _dropMult) / 100) gainItem(e[0], 1); }); }
    
    { let _memd = (dedicatedDropName && typeof MEM_DROPS !== 'undefined') ? MEM_DROPS[dedicatedDropName] : null;
      if (_memd && !_kbNoReward) _memd.forEach(e => { if (DB.items[e[0]] && Math.random() < (e[1] * _dropMult) / 100) gainItem(e[0], 1); }); }
    
    if (!_kbNoReward && typeof rollCardDrops === 'function') rollCardDrops(mob);   

    
    
    if (!_kbNoReward && AREA_BONUS_MAPS.includes(mapState.current)) {   
        let hasWorldTree = player.skills.includes('sk_elf_worldtree');
        AREA_BONUS_ITEMS.forEach(itemId => {
            let baseRate = (itemId === 'new_item_195') ? (hasWorldTree ? 0.30 : 0.20) : (hasWorldTree ? 0.03 : 0.02);
            let bonusRate = baseRate * _dropMult;   
            if(DB.items[itemId] && Math.random() < Math.min(1, bonusRate)) gainItem(itemId, 1);
        });
    }

    
    
    
    
    if (!_kbNoReward && mob._sherine) {   
        let _cr = (mob.boss ? 0.0001 : 0.00001) * (mob.lv || 1) * (mob._dream ? 5 : (mob._sherineMad ? 3 : 1));    
        if (typeof window.__afkCrystalRate === 'function') _cr = window.__afkCrystalRate(mob, _cr);    
        if (_cr > 0 && Math.random() < partyDropRate(_cr * classicDropMult())) {
            gainItem('sherine_crystal', 1);
            logSys(`<span class="c-sherine font-bold">\u2726\u2726 \u5e2d\u7433\u7d50\u6676 \u5f9e ${mob.n} \u7684\u6b98\u9ab8\u4e2d\u6d6e\u73fe\uff01\u2726\u2726</span>`);
        }
    }
    
    } 
    } finally {
        _combatSrc = _svKillSrc;   
        _sherineLootCtx = null;   
        _tradLootCtx = false;     
        _vfxLootCtx = false;      
        _lootMobInfo = null;      
    }
    renderMobs();
    updateUI();
    if(isSiegeArea(mapState.current)) mapState.suppressSiegeBoss = false;   
    handleSiegeKill(mob);   
    if ((mob.boss || (mob.trollPlayer && !mob._siegePlayer)) && !player.dead) saveGame();   
    if (_kbRoom && mob.boss && !player.dead) {   
        let _krm = KING_ROOMS[mapState.current];
        if (!_krm.dual || !mapState.mobs.some(m => m && m.boss && !m._dead && m.uid !== mob.uid)) state._kbVictory = true;
    }
    if (state.prideClimb && mob.boss && !mob._giranSpawn?.sourceFallback && !player.dead) state._prideAdvance = true;   
    if (state.oblivion === 'travel' && mob.boss && !player.dead) state._oblivionAdvance = true;   
    if (state.antharas && mob.boss && !player.dead) state._antAdvance = mob.n;   
    
    
    
    
    if (!state.inTick) settleDeadMobs();
}



function settleDeadMobs() {
    if (window._allyCalcDirty) { window._allyCalcDirty = false; try { calcStats(); } catch (e) {} }   
    let changed = false;
    
    
    let _tgtDied = mapState.targetIdx >= 0 && mapState.mobs[mapState.targetIdx] && mapState.mobs[mapState.targetIdx]._dead;
    for (let i = 0; i < mapState.mobs.length; i++) {
        if (mapState.mobs[i] && mapState.mobs[i]._dead) { mapState.mobs[i] = null; if (mapState.spawnAt) mapState.spawnAt[i] = null; changed = true; }
    }
    if (_tgtDied) mapState.targetIdx = -1;
    if (typeof npcClanGroupBattleActive === 'function' && npcClanGroupBattleActive() &&
        typeof npcClanGroupBattleFill === 'function') npcClanGroupBattleFill();
    if (typeof wcMassTauntGroupBattleActive === 'function' && wcMassTauntGroupBattleActive() &&
        typeof wcMassTauntGroupBattleFill === 'function') wcMassTauntGroupBattleFill();
    if (changed) renderMobs();
    
    
    
    if (state._kbVictory) {   
        state._kbVictory = false;
        let _krm = KING_ROOMS[mapState.current];
        let _keyId = (_krm && _krm.key) || 'item_king_key';
        let _keyNm = DB.items[_keyId] ? DB.items[_keyId].n : '\u9470\u5319';
        let _hasKey = _krm && player.inv.some(i => i.id === _keyId && (i.cnt || 1) >= 1);
        if (_hasKey) {
            mapState.mobs = [null, null, null, null, null];
            mapState.spawnAt = [null, null, null, null, null];
            mapState.targetIdx = -1;
            state._kbRespawnAt = state.ticks + 50;   
            if (!state.ff) { renderMobs(); updateUI(); }   
            logSys(`<span class="text-amber-300 font-bold">\u2694 ${_krm.dual ? '\u5169\u4f4d\u795e\u7947' : '\u8ecd\u738b'}\u5df2\u5012\u4e0b\uff01\u5ba4\u5167\u602a\u7269\u76e1\u6578\u6d88\u6563\u2026</span> 5 \u79d2\u5f8c\u5c07\u6d88\u8017 <span class="text-amber-300">1 \u628a${_keyNm}</span>\uff0c${_krm.dual ? '\u795e\u7947' : '\u8ecd\u738b'}\u518d\u5ea6\u7526\u9192\u3002`);
        } else {
            kbVictoryTeleport();
        }
    }
    
    if (state._prideAdvance) {
        state._prideAdvance = false;
        prideOnBossKill();
    }
    
    if (state._oblivionAdvance) {
        state._oblivionAdvance = false;
        oblivionOnPortalKill();
    }
    
    if (state._antAdvance) {
        let _an = state._antAdvance; state._antAdvance = false;
        antharasOnBossKill(_an);
    }
}

function kbVictoryTeleport() {
    logSys('<span class="text-amber-300 font-bold">\u2694 \u4f60\u64ca\u6557\u4e86\u8ecd\u738b\uff01\u5c01\u5370\u4e4b\u529b\u6d88\u6563\uff0c\u5c07\u4f60\u9001\u56de\u4e86\u5b89\u5168\u4e4b\u5730\u3002</span>');
    let _kingRegion = (typeof mapRegionOf === 'function') ? mapRegionOf(mapState.current) : null;   
    setMapSelectors(siegeVictoryActive() ? victoryCityCfg().castle : getLastTown());   
    changeMap(true);   
    
    
    if (!player.lastMapByCat) player.lastMapByCat = {};
    if (_kingRegion) delete player.lastMapByCat[_kingRegion];
    saveGame();        
}

function kbRoomRespawn() {
    let _kr = KING_ROOMS[mapState.current];
    if (!_kr) { state._kbRespawnAt = null; return; }
    let _keyId = _kr.key || 'item_king_key';
    let _keyNm = DB.items[_keyId] ? DB.items[_keyId].n : '\u9470\u5319';
    let _ki = player.inv.findIndex(i => i.id === _keyId && (i.cnt || 1) >= 1);
    if (_ki < 0) { kbVictoryTeleport(); return; }   
    let _kit = player.inv[_ki];
    if ((_kit.cnt || 1) > 1) _kit.cnt -= 1; else player.inv.splice(_ki, 1);
    if (_kr.dual) { _kr.bosses.forEach((bid, k) => spawnMob(k)); }   
    else { spawnMob(1); spawnMob(0); spawnMob(2); }                  
    mapState.spawnAt = [null, null, null, null, null];
    mapState.targetIdx = -1;
    logSys(`<span class="text-amber-300 font-bold">\u4f60\u6d88\u8017\u4e86 1 \u628a ${_keyNm}\uff0c${_kr.dual ? '\u5169\u4f4d\u795e\u7947' : '\u8ecd\u738b'}\u518d\u5ea6\u7526\u9192\uff01</span>`);
    if (!state.ff) { renderTabs(true); renderMobs(); updateUI(); saveGame(); }   
}




function prideTeleportBlocked() {
    if (state.riftRun) return true;   
    if (state.prideRanked) return true;
    let cur = mapState.current;
    if (typeof cur === 'string') {
        let m = cur.match(/^pride_(\d+)_\d+$/);
        if (m) { let tier = parseInt(m[1]); if (tier >= 11 && !prideHasTalisman(tier, ['dom'])) return true; }
    }
    return false;
}

function enterPrideFloor(n) {
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked('pride_f' + n)) return false;
    saveSiegeBossHp();
    mapState.current = 'pride_f' + n;
    player.lastBattleMap = mapState.current;   
    state.prideFloor = n;
    mapState.mobs = [null, null, null, null, null];
    state._kbRespawnAt = null;
    mapState.forceBoss = false;
    mapState.targetIdx = -1;
    let t0 = state.ticks;
    mapState.spawnAt = [t0 + 70, t0 + 50, t0 + 90];
    mapState.suppressSiegeBoss = true;
    if (typeof auditReset === 'function') auditReset();
    try { if (typeof closeWarehouseWindow === 'function') closeWarehouseWindow(); } catch (e) {}   
    if (!state.ff) {
        let mapPanel = document.getElementById('town-view').parentElement;
        document.getElementById('battle-view').classList.remove('hidden');
        document.getElementById('combat-log-panel').classList.remove('hidden');
        document.getElementById('town-view').classList.add('hidden');
        document.getElementById('town-view').classList.remove('flex');
        mapPanel.classList.remove('flex-1', 'overflow-hidden');
        logSys(`<span class="text-rose-200 font-bold">--- \u50b2\u6162\u4e4b\u5854 ${n}F ---</span>`);
        renderMobs();
        syncMapSelectors();
        updateUI();
    }
}

function startPrideClimb(ranked) {
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked('pride_f2')) return;
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        logSys('\u4f60\u76ee\u524d\u7121\u6cd5\u884c\u52d5\uff08\u77f3\u5316\uff0f\u9ebb\u75fa\uff0f\u51b0\u51cd\uff0f\u6688\u7729\uff09\uff0c\u7121\u6cd5\u9032\u5165\u50b2\u6162\u4e4b\u5854\u3002'); return;
    }
    state.prideClimb = true;
    state.prideRanked = !!ranked;
    state.prideFloor = 2;
    state.prideStartMs = Date.now();
    logSys(ranked
        ? '<span class="text-amber-300 font-bold">\ud83c\udfc6 \u6392\u540d\u6311\u6230\u958b\u59cb\uff01</span><span class="text-amber-200"> \u5373\u4f7f\u6301\u6709\u652f\u914d\u7b26\u4e5f\u7121\u6cd5\u4f7f\u7528\u50b3\u9001\u8853\u8207\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\uff1b\u56de\u6751\u6216\u64ca\u6557 100 \u6a13\u982d\u76ee\u6642\u7d50\u7b97\u3002</span>'
        : '<span class="text-rose-300 font-bold">\ud83d\uddfc \u4f60\u8e0f\u5165\u50b2\u6162\u4e4b\u5854\uff0c\u958b\u59cb\u5411\u4e0a\u6500\u767b\u2026\u2026</span>');
    enterPrideFloor(2);
    saveGame();
}

function prideOnBossKill() {
    let floor = state.prideFloor || 2;
    let isBossFloor = (floor % 10 === 0);   
    if (isBossFloor) {
        if (floor === 10) player.prideBeatJenis = true;   
        logSys(`<span class="text-amber-300 font-bold">\u2694 \u4f60\u64ca\u6557\u4e86 \u50b2\u6162\u4e4b\u5854 ${floor} \u6a13\u7684\u982d\u76ee\uff01</span>` + (floor === 10 ? '<span class="text-amber-200"> \u50b2\u6162\u4e4b\u5854 2~10 \u6a13 \u5df2\u958b\u653e\uff0c\u53ef\u65bc\u5165\u53e3\u76f4\u63a5\u6311\u6230\u3002</span>' : ''));
    }
    let next = floor + 1;
    if (DB.maps['pride_f' + next]) {   
        logSys(isBossFloor
            ? `<span class="text-rose-300 font-bold">\u5c01\u5370\u89e3\u9664\uff0c\u4f60\u524d\u5f80 \u50b2\u6162\u4e4b\u5854 ${next}F\uff01</span>`
            : `<span class="text-rose-300 font-bold">\u4f60\u8e0f\u4e0a\u5f80\u4e0a\u5c64\u7684\u6a13\u68af\uff0c\u524d\u5f80 \u50b2\u6162\u4e4b\u5854 ${next}F\uff01</span>`);
        enterPrideFloor(next);
        if (!state.ff) saveGame();
    } else {   
        prideRecord(floor);
        prideEndClimb(`<span class="text-rose-200">\u4f60\u5df2\u62b5\u9054\u76ee\u524d\u958b\u653e\u6a13\u5c64\u7684\u9802\u7aef\uff08${floor}F\uff09\uff0c\u88ab\u9001\u56de\u4e86\u50b2\u6162\u4e4b\u5854\u5165\u53e3\u3002\uff08\u66f4\u9ad8\u6a13\u5c64\u656c\u8acb\u671f\u5f85\u5f8c\u7e8c\u66f4\u65b0\uff09</span>`);
    }
}

function prideEndClimb(msg) {
    state.prideClimb = false; state.prideRanked = false; state.prideFloor = 0;
    setMapSelectors('town_pride');
    changeMap(true);
    if (msg) logSys(msg);
    saveGame();
}




function enterOblivionMap(mapKey) {
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(mapKey)) return false;
    saveSiegeBossHp();
    mapState.current = mapKey;
    player.lastBattleMap = mapKey;
    mapState.mobs = [null, null, null, null, null];
    state._kbRespawnAt = null;
    mapState.forceBoss = false;
    mapState.targetIdx = -1;
    let t0 = state.ticks;
    mapState.spawnAt = [t0 + 70, t0 + 50, t0 + 90];
    mapState.suppressSiegeBoss = true;
    if (typeof auditReset === 'function') auditReset();
    try { if (typeof closeWarehouseWindow === 'function') closeWarehouseWindow(); } catch (e) {}   
    if (!state.ff) {
        let mapPanel = document.getElementById('town-view').parentElement;
        document.getElementById('battle-view').classList.remove('hidden');
        document.getElementById('combat-log-panel').classList.remove('hidden');
        document.getElementById('town-view').classList.add('hidden');
        document.getElementById('town-view').classList.remove('flex');
        mapPanel.classList.remove('flex-1', 'overflow-hidden');
        const areaName=ANTHARAS_AREA_NAMES[mapKey] || mapDisplayName(mapKey) ||
            (mapKey==='oblivion_island'?'\u907a\u5fd8\u4e4b\u5cf6':mapKey==='oblivion_travel'?'\u907a\u5fd8\u4e4b\u5cf6\u9014\u4e2d':mapKey);
        logSys(`<span class="text-cyan-200 font-bold">--- ${areaName} ---</span>`);
        renderMobs();
        syncMapSelectors();
        updatePrideFloorIndicator();
        updateUI();
    }
}

function startOblivion() {
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked('oblivion_travel')) return;
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        logSys('\u4f60\u76ee\u524d\u7121\u6cd5\u884c\u52d5\uff08\u77f3\u5316\uff0f\u9ebb\u75fa\uff0f\u51b0\u51cd\uff0f\u6688\u7729\uff09\uff0c\u7121\u6cd5\u51fa\u767c\u3002'); return;
    }
    if ((player.gold || 0) < 100000) { logSys('<span class="text-red-400">\u91d1\u5e63\u4e0d\u8db3\uff08\u524d\u5f80\u907a\u5fd8\u4e4b\u5cf6\u9700 100,000 \u91d1\u5e63\uff09\u3002</span>'); return; }
    player.gold -= 100000;
    state.oblivion = 'travel';
    state._oblivionAdvance = false;
    logSys('<span class="text-cyan-300 font-bold">\u26f5 \u4f60\u642d\u4e0a\u4f9d\u65af\u5df4\u7684\u8239\uff0c\u524d\u5f80\u907a\u5fd8\u4e4b\u5cf6\u2026\u2026</span><span class="text-cyan-200"> \u65c5\u9014\u4e2d\u7121\u6cd5\u9078\u64c7\u5730\u5716\uff0c\u4e5f\u7121\u6cd5\u4f7f\u7528\u50b3\u9001\u8853\u8207\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\u3002</span>');
    enterOblivionMap('oblivion_travel');
    updateUI();
    saveGame();
}




const ANTHARAS_AREAS = ['antharas_nest_1', 'antharas_nest_2', 'antharas_nest_3', 'antharas_lair'];
const ANTHARAS_AREA_NAMES = { antharas_nest_1: '\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u5165\u53e3', antharas_nest_2: '\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u901a\u9053', antharas_nest_3: '\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u6df1\u8655', antharas_lair: '\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u68f2\u606f\u5730' };
const ANTHARAS_AREA_BOSS = { antharas_nest_1: 'ant_kama_flame_king', antharas_nest_2: 'ant_kama_nan_king', antharas_nest_3: 'ant_kama_king', antharas_lair: 'ant_antharas_eroded' };
const ANTHARAS_ROLE_DAY_KEY = 'fb5_antharas_role_clear_day_v2_';
function antharasDayKey() { return Math.floor((Date.now() + 8 * 3600000) / 86400000); }   
function antharasRoleRef(role, slotN) {
    if (!role || !role.cls) return null;
    let slot = String(slotN == null ? '' : slotN);
    let seed = String(role.enSeed || '').trim();
    let identity = seed
        ? 'seed|' + seed
        : ['legacy', slot, role.name || '', role.cls || ''].join('|');
    return {
        role: role,
        slot: slot,
        name: role.name || role._allyName || ('\u5b58\u6a94 ' + (slot || '?')),
        identity: identity,
        classicMode: !!role.classicMode,
        savedDay: Math.max(0, Math.floor(Number(role.antharasClearDay) || 0))
    };
}
function antharasRoleClearKey(ref) {
    return ANTHARAS_ROLE_DAY_KEY + (ref.classicMode ? 'classic_' : 'normal_') + encodeURIComponent(ref.identity);
}
function antharasRoleClearDay(ref) {
    if (!ref) return 0;
    let sharedDay = Math.max(0, Math.floor(Number(_lsGet(antharasRoleClearKey(ref))) || 0));
    return Math.max(ref.savedDay, sharedDay);
}
function antharasForgetRoleClear(role, slotN) {
    let ref = antharasRoleRef(role, slotN);
    if (!ref) return;
    _lsRemove(antharasRoleClearKey(ref));
}
function antharasPartyParticipants() {
    let refs = [], seen = new Set();
    let add = (role, slotN) => {
        let ref = antharasRoleRef(role, slotN);
        if (!ref || seen.has(ref.identity)) return;
        seen.add(ref.identity); refs.push(ref);
    };
    add(player, currentSlot);
    GiranPartyView.combatAllies().forEach(a => { if (a && a._slot != null) add(a, a._slot); });
    return refs;
}
function antharasPartyUsedToday() {
    let today = antharasDayKey();
    return antharasPartyParticipants().filter(ref => antharasRoleClearDay(ref) === today);
}
function antharasClearedToday() {
    let ref = antharasRoleRef(player, currentSlot);
    let cleared = antharasRoleClearDay(ref) === antharasDayKey();
    if (cleared && Number(player.antharasClearDay) !== antharasDayKey()) player.antharasClearDay = antharasDayKey();
    return cleared;
}
function antharasClaimDailyClear() {
    let today = antharasDayKey();
    let refs = antharasPartyParticipants();
    let used = refs.filter(ref => antharasRoleClearDay(ref) === today);
    if (used.length) return { ok: false, names: used.map(ref => ref.name), storageError: false };

    let written = [];
    for (let ref of refs) {
        let key = antharasRoleClearKey(ref);
        let oldValue = _lsGet(key);
        if (!_lsSet(key, String(today))) {
            written.reverse().forEach(rec => {
                try {
                    if (rec.oldValue == null) _lsRemove(rec.key);
                    else _lsSet(rec.key, rec.oldValue);
                } catch (e) {}
            });
            return { ok: false, names: [], storageError: true };
        }
        written.push({ key: key, oldValue: oldValue });
    }
    refs.forEach(ref => { ref.role.antharasClearDay = today; });
    player.antharasClearDay = today;   
    return { ok: true, names: refs.map(ref => ref.name), storageError: false };
}
function antharasEnter() {   
    if (state.antharas) { logSys('\u4f60\u5df2\u8eab\u5728\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u4e4b\u4e2d\u3002'); return; }
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked('antharas_nest_1')) return;
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        logSys('\u4f60\u76ee\u524d\u7121\u6cd5\u884c\u52d5\uff08\u77f3\u5316\uff0f\u9ebb\u75fa\uff0f\u51b0\u51cd\uff0f\u6688\u7729\uff09\uff0c\u7121\u6cd5\u9032\u5165\u3002'); return;
    }
    let used = antharasPartyUsedToday();
    if (used.length) {
        logSys(`<span class="text-amber-300">\u968a\u4f0d\u4e2d\u7684 ${used.map(ref => ref.name).join('\u3001')} \u4eca\u65e5\u5df2\u901a\u95dc\uff1b\u8acb\u66f4\u63db\u6216\u89e3\u6563\u5df2\u4f7f\u7528\u6b21\u6578\u7684\u50ad\u5175\u5f8c\u518d\u9032\u5165\uff08UTC+8 \u51cc\u6668 12 \u9ede\u91cd\u7f6e\uff09\u3002</span>`);
        return;
    }
    state.antharas = 1; state._antAdvance = false;
    logSys('<span class="text-amber-300 font-bold">\ud83d\udc09 \u4f60\u8e0f\u5165\u4e86\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u2026\u2026</span><span class="text-amber-200"> \u5340\u5167\u7121\u6cd5\u9078\u64c7\u5730\u5716\uff0c\u4e5f\u7121\u6cd5\u4f7f\u7528\u50b3\u9001\u8853\u8207\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\uff1b\u64ca\u6557\u5404\u5340\u982d\u76ee\u5c07\u81ea\u52d5\u6df1\u5165\u3002</span>');
    enterOblivionMap('antharas_nest_1');
    try { if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal(); } catch (e) {}
    updateUI(); saveGame();
}
function antharasOnBossKill(bossName) {   
    if (!state.antharas) return;
    if (bossName === (window.__afkAntFinal || '\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af')) {    
        state.antharas = 0; state._antAdvance = false;
        logSys('<span class="text-amber-300 font-bold">\ud83c\udfc6 \u4f60\u64ca\u6557\u4e86' + (window.__afkAntFinal || '\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af') + '\uff0c\u6de8\u5316\u4e86\u5de2\u7a74\uff01</span>\u4e3b\u6230\u89d2\u8272\u8207\u672c\u6b21\u51fa\u6230\u50ad\u5175\u7684\u4eca\u65e5\u901a\u95dc\u6b21\u6578\u5747\u5df2\u6d88\u8017\uff0c\u81ea\u52d5\u8fd4\u56de\u5a01\u9813\u6751\u3002');
        setMapSelectors('town_witon'); changeMap(true);
        if (!state.ff) saveGame();
        return;
    }
    let next = Math.min(ANTHARAS_AREAS.length, (state.antharas || 1) + 1);
    state.antharas = next;
    let key = ANTHARAS_AREAS[next - 1];
    logSys(`<span class="text-amber-300 font-bold">\ud83d\udc09 \u982d\u76ee\u5012\u4e0b\uff0c\u4f60\u7e7c\u7e8c\u6df1\u5165\u2014\u2014${ANTHARAS_AREA_NAMES[key]}\u3002</span>`);
    enterOblivionMap(key);
    if (!state.ff) saveGame();
}

const ANT_HELPER_ROLES = { guard: '\u8b77\u885b', resist: '\u62b5\u6297', precision: '\u7cbe\u6e96', destroy: '\u7834\u58de' };
const ANT_HELPER_DESC = {
    guard: '\u4e3b\u73a9\u5bb6\u984d\u5916\u7372\u5f97\u6307\u5b9a\u50ad\u5175 10% MR \u7684\u50b7\u5bb3\u6e1b\u514d\uff08\u6700\u9ad8 20%\uff09',
    resist: '\u4e3b\u73a9\u5bb6\u984d\u5916\u7372\u5f97\u6307\u5b9a\u50ad\u5175 100% \u7684\u5730\u5c6c\u6027\u6297\u6027\uff08\u6700\u9ad8 +30\uff09',
    precision: '\u4e3b\u73a9\u5bb6\u984d\u5916\u7372\u5f97\u6307\u5b9a\u50ad\u5175 5% \u7b49\u7d1a\u7684\u984d\u5916\u547d\u4e2d\uff08\u6700\u9ad8 +20\uff09',
    destroy: '\u4e3b\u73a9\u5bb6\u984d\u5916\u7372\u5f97\u6307\u5b9a\u50ad\u5175 5% \u7684\u8fd1\u8ddd\u96e2\u50b7\u5bb3\u3001\u9060\u8ddd\u96e2\u50b7\u5bb3\u3001\u9b54\u6cd5\u50b7\u5bb3\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578\uff08\u6bcf\u9805\u6700\u9ad8 +20\uff09'
};
function antharasHelperSlots() { let h = player.antharasHelpers || {}; return Object.keys(h).map(k => h[k] && String(h[k].slot)).filter(Boolean); }
function _antReadSlotStats(slotN) {   
    try {
        let raw = _saveUnwrap(_lzGet('lineage_idle_save_' + String(slotN))).payload;
        if (!raw) return null;
        let p = JSON.parse(raw).p;
        if (!p || !p.cls) return null;
        if (!!p.classicMode !== !!player.classicMode) return null;
        let d = p.d || {};
        return { slot: String(slotN), enSeed: p.enSeed || ('legacy|' + (p.name || '') + '|' + p.cls), name: p.name || ('\u5b58\u6a94' + slotN), lv: p.lv || 1, mr: d.mr || 0, resEarth: d.resEarth || 0,
                 meleeDmg: d.meleeDmg || 0, rangedDmg: d.rangedDmg || 0, magicDmg: d.magicDmg || 0, sp: (d.intSp || 0) + (d.itemSp || 0) };
    } catch (e) { return null; }
}
function antharasHelperAssign(role, slotN) {
    if (!ANT_HELPER_ROLES[role]) return;
    player.antharasHelpers = player.antharasHelpers || {};
    if (player.allies && player.allies.some(a => a && String(a._slot) === String(slotN))) { logSys('<span class="text-red-400">\u8a72\u89d2\u8272\u5df2\u53d7\u50f1\u70ba\u50ad\u5175\uff0c\u8acb\u5148\u89e3\u50f1\u518d\u6307\u5b9a\u70ba\u52a9\u6230\u8005\u3002</span>'); return; }
    if (antharasHelperSlots().includes(String(slotN))) { logSys('<span class="text-red-400">\u8a72\u89d2\u8272\u5df2\u64d4\u4efb\u5176\u4ed6\u8077\u52d9\u7684\u52a9\u6230\u8005\u3002</span>'); return; }
    let snap = _antReadSlotStats(slotN);
    if (!snap) { logSys('<span class="text-red-400">\u8a72\u5b58\u6a94\u4f4d\u6c92\u6709\u53ef\u7528\u7684\u540c\u6a21\u5f0f\u89d2\u8272\u3002</span>'); return; }
    player.antharasHelpers[role] = snap;
    logSys(`<span class="text-emerald-300">\u5df2\u6307\u5b9a ${snap.name}\uff08Lv.${snap.lv}\uff09\u64d4\u4efb\u300c${ANT_HELPER_ROLES[role]}\u300d\u52a9\u6230\u8005\u3002</span>`);
    calcStats(); saveGame(); updateUI();
    let _c = document.getElementById('interaction-content'); if (_c) renderDorugaBell(_c);
}
function antharasHelperRemove(role) {
    if (!player.antharasHelpers || !player.antharasHelpers[role]) return;
    logSys(`\u5df2\u89e3\u9664\u300c${ANT_HELPER_ROLES[role]}\u300d\u52a9\u6230\u8005 ${player.antharasHelpers[role].name}\u3002`);
    delete player.antharasHelpers[role];
    calcStats(); saveGame(); updateUI();
    let _c = document.getElementById('interaction-content'); if (_c) renderDorugaBell(_c);
}
function antharasRefreshHelpers() {   
    let h = player.antharasHelpers || {};
    let changed = false, removed = [];
    Object.keys(ANT_HELPER_ROLES).forEach(role => {
        let cur = h[role]; if (!cur) return;
        let fresh = _antReadSlotStats(cur.slot);
        if (!fresh || (cur.enSeed && fresh.enSeed && cur.enSeed !== fresh.enSeed)) {
            removed.push(`${ANT_HELPER_ROLES[role]}\uff1a${cur.name || ('\u5b58\u6a94' + cur.slot)}`);
            delete h[role]; changed = true; return;
        }
        if (JSON.stringify(cur) !== JSON.stringify(fresh)) { h[role] = fresh; changed = true; }
    });
    if (changed) {
        player.antharasHelpers = h;
        calcStats(); saveGame(); updateUI();
    }
    if (removed.length) logSys(`<span class="text-amber-300">\u52a9\u6230\u4f86\u6e90\u89d2\u8272\u5df2\u522a\u9664\u6216\u91cd\u5efa\uff0c\u5df2\u81ea\u52d5\u89e3\u9664\uff1a${removed.join('\u3001')}\u3002</span>`);
}
function renderDorugaBell(div) {   
    antharasRefreshHelpers();
    let usedToday = antharasPartyUsedToday();
    let cleared = usedToday.length > 0;
    let hired = (player.allies || []).filter(Boolean).map(a => String(a._slot));
    let used = antharasHelperSlots();
    let avail = (typeof allySlotList === 'function' ? allySlotList() : []).filter(s => !hired.includes(String(s)) && !used.includes(String(s)) && _antReadSlotStats(s));
    let h = player.antharasHelpers || {};
    let rows = Object.keys(ANT_HELPER_ROLES).map(role => {
        let cur = h[role];
        let curTxt = cur ? `<span class="text-emerald-300 font-bold">${cur.name}</span><span class="text-slate-400">\uff08Lv.${cur.lv}·\u5b58\u6a94${cur.slot}\uff09</span> <button onclick="antharasHelperRemove('${role}')" class="btn bg-rose-800 hover:bg-rose-700 border-rose-600 text-xs px-2 py-0.5 rounded">\u89e3\u9664</button>`
                         : (avail.length ? avail.map(s => { let st = _antReadSlotStats(s); return `<button onclick="antharasHelperAssign('${role}','${s}')" class="btn bg-slate-700 hover:bg-slate-600 border-slate-500 text-xs px-2 py-0.5 rounded">${st.name} Lv.${st.lv}</button>`; }).join(' ') : '<span class="text-slate-500">\uff08\u6c92\u6709\u53ef\u6307\u5b9a\u7684\u672a\u96c7\u50ad\u89d2\u8272\uff09</span>');
        return `<div class="mb-2"><div class="font-bold text-amber-200">${ANT_HELPER_ROLES[role]}</div><div class="text-xs text-slate-400 mb-1">${ANT_HELPER_DESC[role]}</div><div>${curTxt}</div></div>`;
    }).join('');
    div.innerHTML = `
      <div class="text-sm space-y-3">
        <div class="text-slate-300">\u88ab\u4fb5\u8755\u7684\u9f8d\u4e4b\u5de2\u7a74\u5c31\u5728\u6751\u5916\u7684\u5730\u5e95\u6df1\u8655\u3002\u6bcf\u500b\u89d2\u8272\u6bcf\u5929\u53ef\u64d4\u4efb\u4e3b\u6230\u6216\u50ad\u5175\u901a\u95dc\u4e00\u6b21\uff1b\u6210\u529f\u6642\u4e3b\u6230\u8207\u6240\u6709\u51fa\u6230\u50ad\u5175\u90fd\u6703\u6d88\u8017\u4eca\u65e5\u6b21\u6578\uff08UTC+8 \u51cc\u6668 12 \u9ede\u91cd\u7f6e\uff09\uff0c\u6311\u6230\u5931\u6557\u4e0d\u6d88\u8017\u3002\u5340\u5167\u7121\u6cd5\u9078\u64c7\u5730\u5716\uff0c\u4e5f\u7121\u6cd5\u4f7f\u7528\u50b3\u9001\u8853\u8207\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\u3002</div>
        ${cleared ? `<div class="text-xs text-amber-300">\u4eca\u65e5\u5df2\u4f7f\u7528\u6b21\u6578\uff1a${usedToday.map(ref => ref.name).join('\u3001')}</div>` : ''}
        <button onclick="antharasEnter()" ${cleared ? 'disabled' : ''} class="btn w-full font-bold py-2 rounded ${cleared ? 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed' : 'bg-amber-700 hover:bg-amber-600 border-amber-500'}">${cleared ? '\u968a\u4f0d\u6709\u89d2\u8272\u4eca\u65e5\u5df2\u901a\u95dc' : '\ud83d\udc09 \u9032\u5165 \u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74'}</button>
        <div class="border-t border-slate-700 pt-2"><div class="font-bold text-amber-300 mb-2">\u52a9\u6230\u8005\u8a2d\u5b9a\uff08\u6700\u591a 4 \u4f4d·\u672a\u96c7\u50ad\u89d2\u8272\uff09</div><div class="text-xs text-slate-400 mb-2">\u6bcf\u6b21\u5c0d\u8a71\u90fd\u6703\u4f9d\u4f86\u6e90\u89d2\u8272\u7684\u6700\u65b0\u5b58\u6a94\u5237\u65b0\u52a9\u6230\u80fd\u529b\uff1b\u82e5\u89d2\u8272\u906d\u522a\u9664\u6216\u5728\u540c\u4e00\u5b58\u6a94\u4f4d\u91cd\u5efa\uff0c\u5c07\u81ea\u52d5\u89e3\u9664\u3002\u52a9\u6230\u9650\u5236\u53ea\u5957\u7528\u76ee\u524d\u89d2\u8272\u7684\u50ad\u5175\u540d\u55ae\uff0c\u4e0d\u5f71\u97ff\u540c\u6a21\u5f0f\u5176\u4ed6\u89d2\u8272\u3002</div>${rows}</div>
      </div>`;
}

function antEyeTryTrigger() {
    let e = player.eq && player.eq.eye; if (!e) return false;
    let dd = DB.items[e.id]; if (!dd || !dd.eyePetrify) return false;
    if ((player._eyePetrifyCdUntil || 0) > state.ticks) return false;   
    player.statuses.stone = 0;                       
    player._eyePetrifyUntil = state.ticks + 6000;    
    player._eyePetrifyCdUntil = state.ticks + 36000; 
    logCombat('<span class="font-bold" style="color:#fcd34d;text-shadow:0 0 6px #b45309;">\u3010\u5730\u9f8d\u4e4b\u9b54\u773c\u3011</span>\u9b54\u773c\u775c\u958b\uff0c\u77f3\u5316\u77ac\u9593\u5d29\u89e3\uff0110 \u5206\u9418\u5167\u514d\u75ab\u77f3\u5316\uff0c\u984d\u5916\u50b7\u5bb3\uff0f\u984d\u5916\u547d\u4e2d\uff0fER +5\u3002', 'player-special');
    calcStats();
    return true;
}

const ANT_POINT_VALUES = { mat_antharas_scale: 1, mat_antharas_bone: 2, mat_antharas_claw: 3, mat_antharas_blood: 4, mat_antharas_flesh: 5, mat_antharas_fang: 6, mat_antharas_eye: 7 };
function _antPointsKey() { return 'lineage_idle_antharas_points' + modeSuffix(!!player.classicMode); }
function antPointsGet() { return Math.max(0, parseInt(_lzGet(_antPointsKey()) || '0', 10) || 0); }
function antPointsAdd(n) { let v = antPointsGet() + Math.floor(n); _lzSet(_antPointsKey(), String(Math.max(0, v))); return v; }
function antPointsExchange(itemId) {   
    let per = ANT_POINT_VALUES[itemId]; if (!per) return;
    let inst = player.inv.find(i => i.id === itemId && (i.cnt || 0) > 0);
    if (!inst) { logSys('<span class="text-red-400">\u8eab\u4e0a\u6c92\u6709\u9019\u7a2e\u6750\u6599\u3002</span>'); return; }
    let cnt = inst.cnt || 1;
    player.inv = player.inv.filter(i => i.uid !== inst.uid);
    let total = antPointsAdd(per * cnt);
    logSys(`<span class="text-emerald-300">\u514c\u63db ${DB.items[itemId].n} ×${cnt} \u2192 \u7a4d\u5206 +${per * cnt}\uff08\u76ee\u524d ${total} \u5206\uff09\u3002</span>`);
    saveGame(); updateUI(); renderTabs();
    let _c = document.getElementById('interaction-content'); if (_c) renderRileyAide(_c);
}

const ANT_HEIRLOOM_POOL = [
    ['gold_1m', 20],
    ['rng_water', 6], ['rng_earth', 6], ['rng_wind', 6], ['rng_fire', 6],
    ['wpn_demon_axe', 4], ['wpn_ori_dagger', 4], ['wpn_official_2h', 4], ['wpn_dual_silver', 4], ['wpn_chain_destroyer', 4],
    ['wpn_qigu_obsidian', 4], ['wpn_steel_manawand_red', 4], ['wpn_steel_manawand_blue', 4], ['wpn_rotten_longbow', 4],
    ['arm_ancient_dragonscale_wind', 3], ['arm_ancient_dragonscale_fire', 3], ['arm_ancient_dragonscale_earth', 3], ['arm_ancient_dragonscale_water', 3],
    ['armguard_archer', 3], ['armguard_fighter', 3],
    ['rng_sage', 0.5], ['acc_thebes_horus', 0.5], ['acc_thebes_anubis', 0.5], ['blt_thebes_osiris', 0.5]
];
function antHeirloomOpen() {
    if (antPointsGet() < 10) { logSys('<span class="text-red-400">\u7a4d\u5206\u4e0d\u8db3\uff08\u958b\u555f\u4e00\u6b21\u9700 10 \u7a4d\u5206\uff09\u3002</span>'); return; }
    _lzSet(_antPointsKey(), String(antPointsGet() - 10));
    player.antHeirSeq = (player.antHeirSeq || 0) + 1;   
    let r = _seededFloat((player.seedOrigin || player.enSeed) + '|antheir|' + player.antHeirSeq) * 100, acc = 0, pick = null;
    for (let i = 0; i < ANT_HEIRLOOM_POOL.length; i++) { acc += ANT_HEIRLOOM_POOL[i][1]; if (r < acc) { pick = ANT_HEIRLOOM_POOL[i][0]; break; } }
    if (!pick) pick = 'gold_1m';
    if (pick === 'gold_1m') {
        player.gold += 1000000;
        logSys('<span class="text-yellow-300 font-bold">\ud83d\udce6 \u591a\u9b6f\u56097\u4e16\u50b3\u5bb6\u4e4b\u5bf6\uff1a1,000,000 \u91d1\u5e63\uff01</span>');
    } else {
        gainItem(pick, 1);
        let dd = DB.items[pick];
        if (dd && (dd.type === 'wpn' || dd.type === 'arm' || dd.type === 'acc') && _seededFloat((player.seedOrigin || player.enSeed) + '|antheirb|' + player.antHeirSeq) < 0.10) {
            let inst = player.inv.slice().reverse().find(i => i.id === pick);
            if (inst) { inst.bless = true; logSys('<span class="text-cyan-300 font-bold">\u2728 \u5bf6\u7269\u53d7\u5230\u795d\u798f\uff01</span>'); }
        }
        logSys(`<span class="text-yellow-300 font-bold">\ud83d\udce6 \u591a\u9b6f\u56097\u4e16\u50b3\u5bb6\u4e4b\u5bf6\uff1a</span>\u7372\u5f97 <span class="text-amber-200">${dd ? dd.n : pick}</span>\uff01`);
    }
    saveGame(); updateUI(); renderTabs();
    let _c = document.getElementById('interaction-content'); if (_c) renderRileyAide(_c);
}
function renderRileyAide(div) {
    let rows = Object.keys(ANT_POINT_VALUES).map(id => {
        let have = player.inv.filter(i => i.id === id).reduce((s, i) => s + (i.cnt || 0), 0);
        return `<div class="flex items-center justify-between mb-1"><span>${DB.items[id].n} <span class="text-slate-400 text-xs">+${ANT_POINT_VALUES[id]}\u5206/\u500b·\u6301\u6709 ${have}</span></span><button onclick="antPointsExchange('${id}')" ${have ? '' : 'disabled'} class="btn text-xs px-2 py-0.5 rounded ${have ? 'bg-slate-700 hover:bg-slate-600 border-slate-500' : 'bg-slate-800 border-slate-700 opacity-50 cursor-not-allowed'}">\u514c\u63db\u5168\u90e8</button></div>`;
    }).join('');
    let pts = antPointsGet();
    div.innerHTML = `
      <div class="text-sm space-y-3">
        <div class="text-amber-300 font-bold">\u76ee\u524d\u7a4d\u5206\uff1a${pts}\uff08\u540c\u4e00\u6a21\u5f0f\u89d2\u8272\u5171\u901a\u7d2f\u7a4d\uff09</div>
        <div class="border border-slate-700 rounded p-2">${rows}</div>
        <button onclick="antHeirloomOpen()" ${pts >= 10 ? '' : 'disabled'} class="btn w-full font-bold py-2 rounded ${pts >= 10 ? 'bg-purple-700 hover:bg-purple-600 border-purple-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed'}">\ud83d\udce6 \u958b\u555f \u591a\u9b6f\u56097\u4e16\u50b3\u5bb6\u4e4b\u5bf6\uff0810 \u7a4d\u5206\uff09</button>
        <div class="text-xs text-slate-400">\u4f9d\u6a5f\u7387\u7372\u5f97\u91d1\u5e63\u3001\u56db\u9748\u6212\u6307\u3001\u5404\u5f0f\u540d\u6b66\u5177\u3001\u53e4\u4ee3\u9f8d\u9c57\u76d4\u7532\u3001\u53e4\u4ee3\u81c2\u7532\uff0c\u7a00\u6709\u6642\u751a\u81f3\u6709\u8ce2\u8005\u4e4b\u6212\u8207\u5e95\u6bd4\u65af\u907a\u7522\uff1b\u82e5\u662f\u88dd\u5099\uff0c\u6709\u4e00\u6210\u6a5f\u7387\u9644\u52a0\u795d\u798f\u3002</div>
      </div>`;
}

function oblivionOnPortalKill() {
    state.oblivion = 'island';
    logSys('<span class="text-cyan-300 font-bold">\ud83c\udfdd\ufe0f \u8ff7\u9727\u6563\u53bb\uff0c\u4f60\u767c\u73fe\u4e86\u907a\u5fd8\u4e4b\u5cf6\uff01</span>');
    enterOblivionMap('oblivion_island');
    if (!state.ff) saveGame();
}

function renderIsbaTravel(el) {
    el.innerHTML = `
        <div class="flex flex-col gap-3 p-1">
            <div class="text-slate-300 text-sm leading-relaxed">\u4f9d\u65af\u5df4\uff1a\u8981\u642d\u8239\u524d\u5f80\u907a\u5fd8\u4e4b\u5cf6\u55ce\uff1f\u90a3\u662f\u4e00\u5ea7\u88ab\u8ff7\u9727\u7c60\u7f69\u7684\u5b64\u5cf6\u2026\u2026\u822a\u7a0b\u4e2d\u7121\u6cd5\u9078\u64c7\u5730\u5716\uff0c\u4e5f\u7121\u6cd5\u4f7f\u7528\u50b3\u9001\u3002</div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">\u524d\u5f80 <span class="text-cyan-300 font-bold">\u907a\u5fd8\u4e4b\u5cf6</span><br><span class="text-xs text-slate-400">\u8cbb\u7528\uff1a100,000 \u91d1\u5e63\uff08\u76ee\u524d\u6301\u6709\uff1a${(player.gold||0).toLocaleString()}\uff09</span></div>
                <button class="btn bg-cyan-700 hover:bg-cyan-600 border-cyan-500 py-2 px-4 font-bold shrink-0" onclick="startOblivion()">\u26f5 \u524d\u5f80\u907a\u5fd8\u4e4b\u5cf6</button>
            </div>
        </div>`;
}


function prideRecord(floor) {
    let key = sherineWorldActive() ? 'prideRankSherine' : 'prideRank';
    if (!player[key]) player[key] = { best: null, last: null, isNew: false };
    let r = player[key];
    let ms = state.prideStartMs ? (Date.now() - state.prideStartMs) : 0;
    r.last = { floor: floor, ms: ms };
    let b = r.best;
    if (!b || floor > b.floor || (floor === b.floor && ms < b.ms)) {
        r.best = { floor: floor, ms: ms };
        r.isNew = true;
    } else {
        r.isNew = false;
    }
}




const RIFT_DRAGONS = ['antaras', 'fafurion', 'valakas', 'lindvior'];           
const RIFT_DRAGON_NAMES = ['\u5b89\u5854\u745e\u65af', '\u6cd5\u5229\u6602', '\u5df4\u62c9\u5361\u65af', '\u6797\u5fb7\u62dc\u723e'];
function riftCoreCount() { return player.inv.reduce((s, i) => s + (i.id === 'mat_crack_core' ? (i.cnt || 1) : 0), 0); }
function enterRift() {
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked('rift_battle')) return;
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        logSys('\u4f60\u76ee\u524d\u7121\u6cd5\u884c\u52d5\uff08\u77f3\u5316\uff0f\u9ebb\u75fa\uff0f\u51b0\u51cd\uff0f\u6688\u7729\uff09\uff0c\u7121\u6cd5\u9032\u5165\u6642\u7a7a\u88c2\u75d5\u3002'); return;
    }
    if (player.riftRewardMs != null) { logSys('<span class="text-amber-300">\u8acb\u5148\u5728\u6642\u7a7a\u88c2\u75d5\u5165\u53e3\u300c\u9818\u53d6\u734e\u52f5\u300d\uff0c\u624d\u80fd\u518d\u6b21\u9032\u5165\u3002</span>'); return; }
    let _ci = player.inv.findIndex(i => i.id === 'mat_crack_core' && (i.cnt || 1) >= 1);
    if (_ci < 0) { logSys('<span class="text-red-400">\u9700\u8981 1 \u9846 \u9f9c\u88c2\u4e4b\u6838 \u624d\u80fd\u9032\u5165\u6642\u7a7a\u88c2\u75d5\uff08\u5e0c\u57f9\u5229\u4e9e\u6751\u838a\u30fb\u5df4\u7279\u723e\uff0c\u4ee5\u6642\u7a7a\u88c2\u75d5\u788e\u7247×100 \u88fd\u4f5c\uff09\u3002</span>'); return; }
    let _c = player.inv[_ci]; if ((_c.cnt || 1) > 1) _c.cnt -= 1; else player.inv.splice(_ci, 1);
    renderTabs(true);
    state.riftRun = true;
    state.riftStartMs = Date.now();
    state.riftBossDue = Date.now() + 300000;   
    enterRiftMap();
    saveGame();
}
function enterRiftMap() {   
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked('rift_battle')) return false;
    saveSiegeBossHp();
    mapState.current = 'rift_battle';
    player.lastBattleMap = 'rift_battle';
    mapState.mobs = [null, null, null, null, null];
    state._kbRespawnAt = null;
    mapState.forceBoss = false;
    mapState.targetIdx = -1;
    let t0 = state.ticks;
    mapState.spawnAt = [t0 + 30, t0 + 15, t0 + 45];
    mapState.suppressSiegeBoss = true;
    if (typeof auditReset === 'function') auditReset();
    try { if (typeof closeWarehouseWindow === 'function') closeWarehouseWindow(); } catch (e) {}   
    if (!state.ff) {
        let mapPanel = document.getElementById('town-view').parentElement;
        document.getElementById('battle-view').classList.remove('hidden');
        document.getElementById('combat-log-panel').classList.remove('hidden');
        document.getElementById('town-view').classList.add('hidden');
        document.getElementById('town-view').classList.remove('flex');
        mapPanel.classList.remove('flex-1', 'overflow-hidden');
        try { applyAreaBackground(); } catch (e) {}
        logSys('<span class="font-bold" style="color:#c4b5fd;">--- \ud83c\udf00 \u4f60\u6495\u958b\u6642\u7a7a\uff0c\u8e0f\u5165\u4e86\u88c2\u75d5\u2026\u2026 ---</span>');
        renderMobs();
        syncMapSelectors();
        updateUI();
    }
}
function riftEndRun() {   
    if (!state.riftRun) return;
    let stayMs = Math.max(0, Date.now() - (state.riftStartMs || Date.now()));
    riftRecord(stayMs);
    player.riftRewardMs = stayMs;
    state.riftRun = false; state.riftStartMs = 0; state.riftBossDue = 0;
    logSys(`<span class="font-bold" style="color:#c4b5fd;">\ud83c\udf00 \u4f60\u96e2\u958b\u4e86\u6642\u7a7a\u88c2\u75d5\uff0c\u672c\u6b21\u505c\u7559 ${fmtPrideTime(stayMs)}\u3002\u8acb\u81f3\u6642\u7a7a\u88c2\u75d5\u5165\u53e3\u300c\u9818\u53d6\u734e\u52f5\u300d\u3002</span>`);
}
function riftEvacuate() {   
    if (!state.riftRun) return;
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        logSys('\u4f60\u76ee\u524d\u7121\u6cd5\u884c\u52d5\uff08\u77f3\u5316\uff0f\u9ebb\u75fa\uff0f\u51b0\u51cd\uff0f\u6688\u7729\uff09\uff0c\u7121\u6cd5\u64a4\u96e2\u3002'); return;
    }
    riftEndRun();            
    setMapSelectors('town_rift');
    changeMap(true);         
    saveGame();
}
function riftRecord(ms) {
    let key = sherineWorldActive() ? 'riftRankSherine' : 'riftRank';
    if (!player[key]) player[key] = { best: null, last: null, isNew: false };
    let r = player[key];
    r.last = { ms: ms };
    if (!r.best || ms > r.best.ms) { r.best = { ms: ms }; r.isNew = true; } else { r.isNew = false; }
}
function claimRiftReward() {
    if (player.riftRewardMs == null) { logSys('<span class="text-slate-400">\u76ee\u524d\u6c92\u6709\u53ef\u9818\u53d6\u7684\u6642\u7a7a\u88c2\u75d5\u734e\u52f5\u3002</span>'); return; }
    let stayMin = Math.floor(player.riftRewardMs / 60000);
    let itemId = drawRiftReward(stayMin);
    player.riftRewardMs = null;
    if (itemId && DB.items[itemId]) {
        gainItem(itemId, 1);
        logSys(`<span class="text-amber-300 font-bold">\ud83c\udf81 \u6642\u7a7a\u88c2\u75d5\u734e\u52f5\uff08\u505c\u7559 ${stayMin} \u5206\uff09\uff1a</span>\u4f60\u7372\u5f97\u4e86 <span class="${DB.items[itemId].c || 'text-white'} font-bold">${DB.items[itemId].n}</span>\uff01`);
    } else {
        logSys('<span class="text-slate-400">\u9019\u6b21\u7684\u6642\u7a7a\u88c2\u75d5\u672a\u51dd\u805a\u51fa\u4efb\u4f55\u734e\u52f5\u3002</span>');
    }
    saveGame();
    
    
    
    
    let _c = document.getElementById('interaction-content');
    if (_c) { _c.innerHTML = ''; renderRiftEntrance(_c); }
    updateUI();
}
function drawRiftReward(stayMin) {   
    let includeW1 = stayMin >= 30;
    let w1w = includeW1 ? Math.max(1, stayMin - 30) : 0;   
    let total = 0, pool = [];
    for (let id in DB.items) {
        if (DB.items[id].eff === 'card') continue;   
        let w = DB.items[id].gachaWeight;
        if (w === undefined) w = 100;
        if (w <= 0) continue;
        if (w === 1) { if (!includeW1) continue; w = w1w; }
        total += w; pool.push({ id: id, w: w });
    }
    if (total <= 0) return null;
    let rand = lootRng('rift') * total, acc = 0;   
    for (let it of pool) { acc += it.w; if (rand <= acc) return it.id; }
    return pool[pool.length - 1].id;
}


function riftDamageMult() {
    if (!state.riftRun) return 1;
    let minutes = Math.floor((Date.now() - (state.riftStartMs || Date.now())) / 60000);
    return 1 + 0.2 * Math.max(0, minutes - 30);
}

function applySherineBuff(idx) {
    let _m = mapState.mobs[idx];
    if (!_m) return;
    
    if (sherineWorldActive() && !isSiegeArea(mapState.current) && _m.race !== '\u8840\u76df') {
        let _mad = sherineMadActive();   
        _m.hp = Math.floor(_m.hp * (_mad ? 5 : 3)); _m.curHp = _m.hp;   
        _m.ac = (_m.ac || 0) - (_m.boss ? 20 : 10);                    
        let _baseMr = Math.max(0, Number(_m.mr) || 0);
        _m.mr = Math.floor(_mad
            ? _baseMr + Math.min(_baseMr, 200)                           
            : _baseMr * 1.5);                                           
        _m.exp = Math.floor((_m.exp || 0) * (_mad ? 10 : 5));           
        _m.goldMin = Math.floor((_m.goldMin || 0) * (_mad ? 10 : 5));   
        _m.goldMax = Math.floor((_m.goldMax || 0) * (_mad ? 10 : 5));
        _m.hit = Math.floor((_m.hit || 0) * (_mad ? 2 : 1.5));          
        if (window.__afkDreamHell && window.__afkDreamHell.on && window.__afkDreamHell.on()) _m.dr = (_m.dr || 0) + Math.floor((_m.lv || 1) / 3);   
        _m._sherine = true;   
        if (_mad) _m._sherineMad = true;   
    }
}


function applySherineGrace(idx) {
    let _mad = sherineMadActive();   
    if (sherineWorldActive() && !isSiegeArea(mapState.current)
        && mapState.mobs[idx] && mapState.mobs[idx].race !== '\u8840\u76df'
        && (_mad || state.ticks >= (mapState.graceCdAt || 0))
        && (_mad || !mapState.mobs.some(m => m && m._grace))
        && Math.random() < 0.01) {
        let _gc = mapState.mobs.filter(m => m && !m._dead && m.curHp > 0 && m.race !== '\u8840\u76df' && !m._grace && (_mad || !m.boss));   
        if (_gc.length) {
            let g = _gc[Math.floor(Math.random() * _gc.length)];
            g._grace = true;
            g.hp = Math.floor(g.hp * 10); g.curHp = g.hp;        
            g.exp = Math.floor((g.exp || 0) * 10);
            g.goldMin = Math.floor((g.goldMin || 0) * 10);
            g.goldMax = Math.floor((g.goldMax || 0) * 10);
            if (!_mad) mapState.graceCdAt = state.ticks + 1800;  
            logSys(`<span class="grace-badge font-bold">\u2726 \u5e2d\u7433\u7684\u6069\u8cdc\u964d\u81e8\uff01</span><span class="c-sherine font-bold">${g.n}</span><span class="text-red-300"> \u7372\u5f97\u4e86\u5e2d\u7433\u7684\u529b\u91cf\u2026\u2026\u64ca\u6557\u5b83\u4ee5\u596a\u53d6\u8c50\u539a\u7684\u5831\u916c\uff01</span>`);
        }
    }
}
function spawnRiftMob(idx) {
    let elapsedSec = (Date.now() - (state.riftStartMs || Date.now())) / 1000;
    let inc = Math.floor(elapsedSec / 30);                 
    let minLv = Math.min(40, 1 + inc);                     
    let maxLv = Math.min(100, 40 + inc);                   
    let isBoss;
    const ordinarySlot=idx>=5&&window.GiranRoam?.instanceSlots();
    if (ordinarySlot) isBoss=false;
    else if (elapsedSec >= 1200) {                         
        isBoss = Math.random() < 0.5;
    } else {                                               
        if (Date.now() >= (state.riftBossDue || Infinity)) { isBoss = true; state.riftBossDue = Date.now() + 300000; }
        else isBoss = false;
    }
    let mobId = pickRiftMob(isBoss, minLv, maxLv, elapsedSec) || (!ordinarySlot && pickRiftMob(!isBoss, minLv, maxLv, elapsedSec));
    if (!mobId) return;
    let base = DB.mobs[mobId];
    mapState.mobs[idx] = { ...base, mobId, curHp: base.hp, uid: uid(), _born: ++_mobBornSeq, _magCd: {}, justHit: false, st: newMobStatus() };
    applySherineBuff(idx);   
    if (mapState.mobs[idx].hard) initHardSkin(mapState.mobs[idx]);
    applySherineGrace(idx);   
    if (base.boss && typeof vfxBossEntrance === 'function') { try { vfxBossEntrance(mapState.mobs[idx]); } catch (e) {} }   
    if (!state.ff) renderMobs();
}

const _TRANSFORM_STAGE_IDS = (() => { const s = new Set(); for (const k in DB.mobs) { const t = DB.mobs[k] && DB.mobs[k].transformTo; if (t) s.add(t); } return s; })();
function pickRiftMob(boss, minLv, maxLv, elapsedSec) {
    let dragonOnField = mapState.mobs.some(m => m && RIFT_DRAGON_NAMES.includes(m.n));
    let pool = [];
    for (let id in DB.mobs) {
        let m = DB.mobs[id];
        if (!m || typeof m.lv !== 'number') continue;
        if (!!m.boss !== !!boss) continue;
        if (m.lv < minLv || m.lv > maxLv) continue;
        if (m.siegeEnemy || m.pledgeEnemy || m.race === '\u5efa\u7bc9' || id === 'kari') continue;   
        if (_TRANSFORM_STAGE_IDS.has(id)) continue;   
        if (RIFT_DRAGONS.includes(id)) {
            if (elapsedSec < 1800) continue;     
            if (dragonOnField) continue;          
        }
        pool.push(id);
    }
    if (!pool.length) return null;
    return pool[Math.floor(Math.random() * pool.length)];
}
function renderRiftEntrance(container) {
    let rankBlock = (r, sherine) => {
        r = r || { best: null, last: null, isNew: false };
        let lastTxt = r.last ? `\u505c\u7559\u6642\u9593 ${fmtPrideTime(r.last.ms)}` : '\u5c1a\u7121\u7d00\u9304';
        let bestTxt = r.best ? `\u505c\u7559\u6642\u9593 ${fmtPrideTime(r.best.ms)}` : '\u5c1a\u7121\u7d00\u9304';
        let newBadge = (r.isNew && r.best) ? ' <span class="text-yellow-300 font-bold animate-pulse">new</span>' : '';
        let titleCls = sherine ? 'c-sherine' : 'text-amber-300';
        let bodyCls = sherine ? 'text-green-300' : 'text-slate-200';
        let title = sherine ? '\u6392\u540d\u7d00\u9304\uff08\u5e2d\u7433\u7684\u4e16\u754c\uff09' : '\u6392\u540d\u7d00\u9304\uff08\u4e00\u822c\uff09';
        return `<div class="bg-slate-900/70 border ${sherine ? 'border-green-700/60' : 'border-slate-700'} rounded-lg p-3 text-sm leading-relaxed">
            <div class="${titleCls} font-bold mb-1">${title}</div>
            <div class="${bodyCls}">\u672c\u6b21\u7d00\u9304\u3000${lastTxt}</div>
            <div class="${bodyCls}">\u6700\u9ad8\u7d00\u9304\u3000${bestTxt}${newBadge}</div>
        </div>`;
    };
    let cores = riftCoreCount();
    let pending = (player.riftRewardMs != null);
    let box = document.createElement('div');
    box.className = 'w-full mt-2 flex flex-col gap-3';
    box.innerHTML = `
        <button onclick="enterRift()" class="btn w-full py-4 text-xl font-bold bg-violet-800 hover:bg-violet-700 border border-violet-400 text-white shadow-lg">\ud83c\udf00 \u9032\u5165\u6642\u7a7a\u88c2\u75d5</button>
        <button onclick="claimRiftReward()" class="btn w-full py-4 text-xl font-bold ${pending ? 'bg-amber-700 hover:bg-amber-600 border-amber-400' : 'bg-slate-700 border-slate-500'} text-white shadow-lg">\ud83c\udf81 \u9818\u53d6\u734e\u52f5${pending ? '\uff08\u53ef\u9818\u53d6\uff09' : '\uff08\u7121\uff09'}</button>
        ${rankBlock(player.riftRank, false)}
        ${player.classicMode ? '' : rankBlock(player.riftRankSherine, true)}
        <div class="text-slate-500 text-xs">\u9032\u5165\u9700\u6d88\u8017 <span class="text-amber-300">1 \u9846 \u9f9c\u88c2\u4e4b\u6838</span>\uff08\u76ee\u524d\u6301\u6709 ${cores}\uff09\u3002\u505c\u7559\u8d8a\u4e45\u6392\u540d\u8d8a\u524d\u3001\u734e\u52f5\u8d8a\u597d\uff1b\u88c2\u75d5\u5167\u7121\u6cd5\u50b3\u9001\uff0c\u96e2\u958b\u5f8c\u9808\u5148\u9818\u53d6\u4e0a\u6b21\u734e\u52f5\u624d\u80fd\u518d\u6b21\u9032\u5165\u3002${player.classicMode ? '' : '\u4e00\u822c\u8207\u5e2d\u7433\u7684\u4e16\u754c\u6392\u540d\u5404\u81ea\u7368\u7acb\u3002'}</div>`;
    container.appendChild(box);
}

function checkLvUp() {
    let up = false;
    while(player.lv < (typeof window.__afkLvCap === 'function' ? window.__afkLvCap(player) : 100) && player.exp >= getExpReq(player.lv)) {    
        player.exp -= getExpReq(player.lv);   
        player.lv++;
        if(player.lv >= 50) player.bonus++;
        up = true;
    }
    if (up) {
        logSys(`<span class="text-yellow-400 font-bold text-lg">\u2605\u2605\u2605 \u5347\u7d1a\u4e86\uff01\u76ee\u524d\u7b49\u7d1a ${player.lv} \u2605\u2605\u2605</span>`);
        calcStats();
        player.hp = player.mhp; player.mp = player.mmp;
        try { vfxLevelUp(); } catch(e){}   
        try { playSfx('levelup'); } catch(e){}   
    }
}





function giltasKeepOnLeave() {
    if (!mapState || mapState.current !== 'cursed_dark_elf_sanctuary') return;
    let _gb = mapState.mobs && mapState.mobs.find(m => m && m.n === '\u5409\u723e\u5854\u65af' && m.curHp > 0);
    let _oi = player.inv.findIndex(i => i.id === 'item_summonorb_full' && (i.cnt || 1) >= 1);
    if (_gb && _gb.curHp < _gb.hp && _oi >= 0) {
        let _ob = player.inv[_oi];
        if ((_ob.cnt || 1) > 1) _ob.cnt -= 1; else player.inv.splice(_oi, 1);
        player.giltasKeep = { hp: Math.max(1, Math.floor(_gb.curHp)) };
        logSys(`<span class="text-cyan-300">\u5b8c\u6574\u7684\u53ec\u559a\u7403\u788e\u88c2\uff0c\u5c07\u5409\u723e\u5854\u65af\u7684\u50b7\u52e2\uff08\u5269\u9918 HP ${player.giltasKeep.hp.toLocaleString()}\uff09\u5c01\u5370\u5728\u539f\u5730\u2014\u2014\u76f4\u5230\u4f60\u518d\u6b21\u9032\u5165\u524d\uff0c\u7260\u4e0d\u6703\u6062\u5fa9\u3002</span>`);
        try { renderTabs(true); } catch (e) {}
    } else if (player.giltasKeep) {
        player.giltasKeep = null;   
    }
}
function reviveTownDestination() {
    const death=player.giranDeath;
    const savedTown=death&&death.map===mapState.current?death.home:null;
    return window.GiranGates?.homeDestination(savedTown||mapState.current)||getHomeTown();
}
function revive() {
    if(!player.dead || document.body.classList.contains('giran-guest'))return;
    const target=reviveTownDestination();
    player.dead = false;
    delete player.giranDeath;
    player.statuses = { stun: 0, freeze: 0, stone: 0, poison: 0, poisonDmg: 0, poisonTick: 0, burn: 0, burnDmg: 0, burnTick: 0, scald: 0, scaldDmg: 0, scaldTick: 0, bleed: 0, bleedDmg: 0, bleedTick: 0, sleep: 0, silence: 0, paralyze: 0, magicseal: 0 };  
    player.summon = null; player.charmed = null; player.manualCd = {}; player.hots = {}; player.buffs.sk_charm = 0;   
    if (player.allies && player.allies.length) logSys('<span class="text-emerald-300">\u56de\u57ce\u5fa9\u6d3b\uff0c\u5354\u529b\u50ad\u5175\u4ecd\u5728\u4f60\u8eab\u908a\u3002</span>');   
    player.skills.forEach(s => { if(DB.skills[s] && DB.skills[s].summon) player.buffs[s] = 0; });   
    document.getElementById('btn-revive').classList.add('hidden');
    { let ip = document.getElementById('btn-revive-inplace'); if(ip) ip.classList.add('hidden'); }
    
    
    if (state.prideClimb) {
        if (state.prideRanked) prideRecord(state.prideFloor || 2);
        state.prideClimb = false; state.prideRanked = false; state.prideFloor = 0;
    }
    if (state.riftRun) riftEndRun();   
    if (state.oblivion) { state.oblivion = null; state._oblivionAdvance = false; }   
    if (state.antharas) { state.antharas = 0; state._antAdvance = false; logSys('<span class="text-amber-300">\ud83d\udc09 \u4f60\u5728\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u5012\u4e0b\u4e86\u2026\u2026\u6311\u6230\u5931\u6557\u4e0d\u6d88\u8017\u6bcf\u65e5\u6b21\u6578\uff0c\u96a8\u6642\u53ef\u518d\u6b21\u6311\u6230\u3002</span>'); }   
    
    setMapSelectors(target);

    calcStats();
    changeMap(true);
    
    logSys(`<span class="text-green-300">\u4e00\u80a1\u795e\u8056\u7684\u529b\u91cf\u5c07\u4f60\u7684\u9748\u9b42\u81ea\u865b\u7a7a\u4e2d\u53ec\u56de\uff0c\u4f60\u5728\u6751\u838a\u7526\u9192\u4e86...</span>`);
    saveGame();   
}


function reviveInPlace() {
    if(!player.dead || document.body.classList.contains('giran-guest')) return;
    if((player.reviveScrollCd || 0) > 0) return;   
    let rk = DB.skills.sk_resurrection;
    let cost = rk ? player.d.getMpCost(rk.mp, rk.tier) : Infinity;
    let hasRez = player.skills.includes('sk_resurrection') && player.mp >= cost;
    let scroll = player.inv.find(i => i.id === 'scroll_revive' && (i.cnt==null||i.cnt>0));
    if(hasRez) {
        player.mp -= cost;   
        logCombat('<span class="text-yellow-300 font-bold">\u8fd4\u751f\u8853 \u767c\u52d5\uff01\u4f60\u5f9e\u6b7b\u4ea1\u908a\u7de3\u539f\u5730\u5fa9\u6d3b\u4e86\u3002</span>', 'heal');
    } else if(scroll) {
        scroll.cnt=(scroll.cnt??1)-1;
        if(!scroll.cnt)player.inv.splice(player.inv.indexOf(scroll),1);
        player.reviveScrollCd = 15;   
        logCombat('<span class="text-yellow-300 font-bold">\u5fa9\u6d3b\u5377\u8ef8 \u767c\u52d5\uff01\u4f60\u5f9e\u6b7b\u4ea1\u908a\u7de3\u539f\u5730\u5fa9\u6d3b\u4e86\u3002</span>', 'heal');
    } else {
        return;
    }
    player.dead = false;
    delete player.giranDeath;
    player.statuses = { stun: 0, freeze: 0, stone: 0, poison: 0, poisonDmg: 0, poisonTick: 0, burn: 0, burnDmg: 0, burnTick: 0, scald: 0, scaldDmg: 0, scaldTick: 0, bleed: 0, bleedDmg: 0, bleedTick: 0, sleep: 0, silence: 0, paralyze: 0, magicseal: 0 };  
    player.hp = Math.min(player.mhp, roll(1, 200));   
    player.summon = null; player.charmed = null; player.manualCd = {}; player.hots = {}; player.buffs.sk_charm = 0;   
    player.skills.forEach(s => { if(DB.skills[s] && DB.skills[s].summon) player.buffs[s] = 0; });   
    document.getElementById('btn-revive').classList.add('hidden');
    { let ip = document.getElementById('btn-revive-inplace'); if(ip) ip.classList.add('hidden'); }
    calcStats(); updateUI();
    if (typeof playSelfFx === 'function') { try { playSelfFx('\u8fd4\u751f\u8853', (typeof _partyMemberRect === 'function') ? _partyMemberRect(player) : null); } catch (e) {} }   
    if (player.allies && player.allies.length) logSys('<span class="text-emerald-300">\u539f\u5730\u5fa9\u6d3b\uff0c\u5354\u529b\u50ad\u5175\u4ecd\u5728\u4f60\u8eab\u908a\u3002</span>');
    const revived=player;
    
    queueMicrotask(()=>{if(player===revived)saveGame();});
}


function updateReviveInPlaceBtn() {
    let btn = document.getElementById('btn-revive-inplace');
    if(!btn) return;
    let onCd = (player.reviveScrollCd || 0) > 0;
    let rk = DB.skills.sk_resurrection;
    let cost = rk ? player.d.getMpCost(rk.mp, rk.tier) : Infinity;
    let hasRez = player.skills.includes('sk_resurrection') && player.mp >= cost;
    let hasScroll = player.inv.some(i => i.id === 'scroll_revive' && (i.cnt==null||i.cnt>0));
    if(player.dead && !onCd && (hasRez || hasScroll)) btn.classList.remove('hidden');
    else btn.classList.add('hidden');
}


