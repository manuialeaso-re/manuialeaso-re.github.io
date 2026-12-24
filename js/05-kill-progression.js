let _audit = { start: Date.now(), gold0: 0, exp: 0, kills: 0, scrollWpn: 0, scrollArm: 0, watch: [], watchCnt: {} };
let _auditView = 'stats';   
const AUDIT_WATCH_KEY = 'lineage_idle_audit_watch';


const AUDIT_HIST_KEY = 'lineage_idle_audit_hist';
const AUDIT_MAX = 5, AUDIT_HIST_MAX = 10;
const AUDIT_TIERS = { s: '銀卡', g: '金卡', w: '白金卡', d: '鑽石卡' };
let _auditHist = [];
function auditKeyOf(x) { x = String(x || '').trim(); if (!x) return ''; return /^(tier|id|txt):/.test(x) ? x : 'txt:' + x; }
function auditLabel(k) {
    if (k.startsWith('tier:')) return AUDIT_TIERS[k.slice(5)] || k;
    if (k.startsWith('id:')) { let id = k.slice(3); return (typeof DB !== 'undefined' && DB.items[id] && DB.items[id].n) || id; }
    return '「' + k.slice(4) + '」';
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
    '對方悻悻然地下線了。',
    '對方抱頭鼠竄地躲回村。',
    '對方怒拔線，畫面直接斷線了。',
    '對方開始對你客氣，連買藥水都先問好。',
    '對方默默把剛剛的狠話全刪了。',
    '對方裝作沒事，轉身就按了回卷。',
    '對方在頻道打到一半突然安靜了。',
    '對方說剛剛只是測試你的傷害。',
    '對方改口說大家都是朋友。',
    '對方的氣勢當場掉到負重超過 100%。',
    '對方把 PK 宣言收回倉庫了。',
    '對方嘴上說還好，腳步已經往村莊跑。',
    '對方開始研究和平相處的可能性。',
    '對方承認今天鍵盤比較滑。',
    '對方一邊退後一邊說有話好說。',
    '對方突然想起自己還有村莊任務要解。',
    '對方把你加入了「先不要惹」名單。',
    '對方的狠話被你的最後一擊打散了。',
    '對方假裝剛剛不是本人操作。',
    '對方說網路延遲，但大家都看見了。',
    '對方立刻改名想重新做人。',
    '對方開始檢討為什麼要嘴那麼快。',
    '對方回村後默默補滿紅水。',
    '對方從此學會先看裝備再說話。',
    '對方輸到開始稱讚你的操作。',
    '對方表示剛剛只是友情切磋。',
    '對方嘴硬三秒後選擇沉默。',
    '對方的戰意被打成未鑑定狀態。',
    '對方把剛剛的挑釁當成誤會。',
    '對方開始用敬語跟你講話。',
    '對方說下次一定，但先回村整理背包。',
    '對方的勇氣藥水效果像是提前結束了。',
    '對方在地上留下了一句「我只是路過」。',
    '對方很快學會什麼叫頻道禮貌。',
    '對方的自信被你打到需要修理。',
    '對方表示今天手感不好，明天再兇。',
    '對方開始懷疑剛剛是不是不該那麼嗆。',
    '對方回村後把廣播音量調小了。',
    '對方說要叫人，結果先叫了傳送師。',
    '對方的嘴砲冷卻時間被延長了。',
    '對方把「來 PK」改成「先不要」。',
    '對方裝忙，說剛好要下線吃飯。',
    '對方從戰鬥頻道消失得非常自然。',
    '對方的囂張被打成稀有掉落。',
    '對方開始覺得安靜也是一種美德。',
    '對方說剛剛那句不是對你講的。',
    '對方回村後站在倉庫前思考人生。',
    '對方把你尊稱為大哥，語氣非常真誠。',
    '對方的下一句垃圾話卡在輸入框裡。',
    '對方決定暫時當個有禮貌的玩家。',
    '對方留下敗者的背影，消失在傳送光裡。'
];
function _killLogEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
function _trollDefeatNameHtml(mob) {
    if (typeof pvpNameHtml === 'function') return pvpNameHtml(mob.n, mob._pvpAlignment || 0, 'font-bold');
    return `<span class="font-bold">${_killLogEsc(mob && mob.n)}</span>`;
}
function _trollDefeatEnding() {
    return TROLL_DEFEAT_ENDINGS[Math.floor(Math.random() * TROLL_DEFEAT_ENDINGS.length)] || '對方悻悻然地下線了。';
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
        if (_audit.watch.length >= AUDIT_MAX) { try { logSys('<span class="text-amber-300">掉落追蹤最多 ' + AUDIT_MAX + ' 種，請先移除一個</span>'); } catch(e) {} renderAuditTab(); return; }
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
    let html = '<optgroup label="卡片（不分怪物）">' + Object.keys(AUDIT_TIERS).map(t => `<option value="tier:${t}">${AUDIT_TIERS[t]}</option>`).join('') + '</optgroup>';
    let pool = (typeof DB !== 'undefined' && DB.maps && DB.maps[key]) || [];
    let items = [], cards = [];
    pool.forEach(mid => {
        let mob = DB.mobs[mid]; if (!mob) return;
        (typeof _auditMobDrops === 'function' ? _auditMobDrops(mob.n) : []).forEach(id => { if (items.indexOf(id) < 0) items.push(id); });
        ['s', 'g', 'w', 'd'].forEach(t => ['card_', 'bcard_'].forEach(pre => { let id = pre + t + '_' + mob.n; if (DB.items[id] && cards.indexOf(id) < 0) cards.push(id); }));
    });
    if (items.length) html += '<optgroup label="本圖掉落">' + items.map(id => `<option value="id:${esc(id)}">${esc(DB.items[id].n)}</option>`).join('') + '</optgroup>';
    if (cards.length) html += '<optgroup label="本圖怪物卡片（單獨顯示）">' + cards.map(id => `<option value="id:${esc(id)}">${esc(DB.items[id].n)}</option>`).join('') + '</optgroup>';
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
    let expNote = player && (player.lv || 1) >= levelCap ? '<span class="text-slate-500">（滿等·參考值）</span>' : '';
    let _esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    let watchHtml = _audit.watch.length ? _audit.watch.map((t, i) => {
        let c = _audit.watchCnt[t] || 0;
        return `<div class="flex justify-between items-center bg-slate-900/60 rounded px-2 py-1"><span>🎯 ${_esc(auditLabel(t))}：<b class="${c>0?'text-green-400':'text-slate-300'}">${c.toLocaleString()}</b> 個</span><button onclick="auditRemoveIdx(${i})" class="btn px-2 py-0.5 text-xs bg-rose-900 border-rose-700 text-rose-200">移除</button></div>`;
    }).join('') : '<div class="text-slate-500 text-xs">尚未追蹤任何掉落，從下方選單選擇或輸入名稱。</div>';
    let histHtml = _auditHist.filter(k => !_audit.watch.includes(k)).length ? '<div class="flex flex-wrap items-center gap-1 text-xs"><span class="text-slate-500">最近追蹤：</span>' + _auditHist.map((k, i) => _audit.watch.includes(k) ? '' : `<button onclick="auditAddHist(${i})" class="btn px-2 py-0.5 text-xs bg-slate-700 border-slate-500 text-slate-200">${_esc(auditLabel(k))}</button>`).join('') + '</div>' : '';
    
    let _dpsSecs = Math.max(0.001, (Date.now() - _audit.start) / 1000);
    let _dpsRows = [{ name: '玩家', dps: (_dps.player || 0) / _dpsSecs, color: '#38bdf8' }];   
    if (typeof player !== 'undefined' && player && Array.isArray(player.allies)) {
        player.allies.forEach(a => {
            if (!a) return;
            let k = a._slot != null ? String(a._slot) : (a._allyName || '');
            let rec = _dps.allies[k];
            let nm = a._allyName || (typeof allyName === 'function' ? allyName(a) : '傭兵');
            _dpsRows.push({ name: '傭兵·' + nm, dps: (rec ? rec.dmg : 0) / _dpsSecs, color: '#fbbf24' });   
        });
    }
    if ((_dps.summon || 0) > 0) _dpsRows.push({ name: '召喚', dps: _dps.summon / _dpsSecs, color: '#c084fc' });   
    if ((_dps.pet || 0) > 0) _dpsRows.push({ name: '夥伴', dps: _dps.pet / _dpsSecs, color: '#4ade80' });        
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
            <span class="text-purple-300 font-bold text-base">本圖效率統計</span>
            <div class="flex items-center gap-2">
                <button onclick="toggleAuditView()" class="btn px-3 py-1 text-xs bg-indigo-900 border-indigo-600 text-indigo-200 font-bold">掉落物</button>
                <button onclick="auditReset()" class="btn px-3 py-1 text-xs bg-slate-700 border-slate-500 text-slate-200">重置</button>
            </div>
        </div>
        <div class="text-slate-400 text-xs">已觀測 ${mins.toFixed(2)} 分鐘・擊殺 ${_audit.kills.toLocaleString()}（換地圖會自動重置）</div>
        <div class="bg-slate-800/60 rounded p-2 flex flex-col gap-1.5">
            <div class="text-cyan-300 font-bold">掉落追蹤 <span class="text-slate-500 text-xs font-normal">（最多 ${AUDIT_MAX} 種）</span></div>
            <div class="flex flex-col gap-1">${watchHtml}</div>
            ${histHtml}
            <div class="flex items-center gap-2">
                <select id="audit-pick" class="flex-1 min-w-0 bg-slate-900 border border-slate-600 text-white rounded px-2 py-1 text-sm"><option value="">選擇要追蹤的掉落…</option>${auditPickOptions()}</select>
                <button onclick="auditAddPick()" class="btn px-3 py-1 text-sm bg-cyan-900 border-cyan-700 text-cyan-200 font-bold">追蹤</button>
            </div>
            <div class="flex items-center gap-2">
                <input id="audit-add-input" type="text" placeholder="或輸入物品名稱（如：死亡騎士 的鑽石卡）" class="flex-1 min-w-0 bg-slate-900 border border-slate-600 text-white rounded px-2 py-1 text-sm" value="${_val.replace(/"/g,'&quot;')}">
                <button onclick="auditAddFromInput()" class="btn px-3 py-1 text-sm bg-cyan-900 border-cyan-700 text-cyan-200 font-bold">新增</button>
            </div>
        </div>
        <div class="grid grid-cols-2 gap-2">
            <div class="bg-slate-800/60 rounded p-2"><div class="text-slate-400 text-xs">累積經驗${expNote}</div><div class="text-yellow-300 font-bold text-base">${_audit.exp.toLocaleString()}</div></div>
            <div class="bg-slate-800/60 rounded p-2"><div class="text-slate-400 text-xs">純金幣淨增</div><div class="text-yellow-400 font-bold text-base">${gold.toLocaleString()}</div></div>
            <div class="bg-slate-800/60 rounded p-2"><div class="text-slate-400 text-xs">經驗 / 10分</div><div class="text-amber-300 font-bold text-base">${exp10.toLocaleString()}</div></div>
            <div class="bg-slate-800/60 rounded p-2"><div class="text-slate-400 text-xs">金幣 / 10分</div><div class="text-green-300 font-bold text-base">${gold10.toLocaleString()}</div></div>
        </div>
        <div class="border-t border-slate-700 pt-2">
            <div class="text-emerald-300 font-bold mb-2">DPS 統計 <span class="text-slate-500 text-xs font-normal">（本圖每秒輸出·各傭兵獨立）</span></div>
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
        body = '<div class="text-slate-500 text-sm">目前地圖沒有怪物掉落資料。</div>';
    } else {
        
        let sorted = pool.slice().sort((a, b) => ((DB.mobs[a] && DB.mobs[a].lv) || 0) - ((DB.mobs[b] && DB.mobs[b].lv) || 0));
        body = sorted.map(mid => {
            let mob = DB.mobs[mid]; if (!mob) return '';
            let drops = _auditMobDrops(mob.n);
            
            let _seen = { [mid]: 1 }, _t = mob.transformTo;
            while (_t && DB.mobs[_t] && !_seen[_t]) { _seen[_t] = 1; _auditMobDrops(DB.mobs[_t].n).forEach(id => { if (drops.indexOf(id) === -1) drops.push(id); }); _t = DB.mobs[_t].transformTo; }
            let dropHtml = drops.length
                ? drops.map(id => `<span class="${getItemColor({ id })}">${DB.items[id].n}</span>`).join('、')
                : '<span class="text-slate-500">（無掉落物）</span>';
            let _nameCls = mob.boss ? 'text-orange-400' : getMobColor(mob.lv);   
            return `<div class="bg-slate-800/60 rounded p-2">
                <div class="font-bold ${_nameCls} mb-1">${mob.boss ? '👑 ' : ''}${mob.n} <span class="text-slate-500 text-xs">Lv.${mob.lv}</span></div>
                <div class="text-xs leading-relaxed">${dropHtml}</div>
            </div>`;
        }).join('');
    }
    el.innerHTML = `<div class="flex flex-col gap-3 text-sm">
        <div class="flex items-center justify-between">
            <span class="text-purple-300 font-bold text-base">本圖掉落物品</span>
            <button onclick="toggleAuditView()" class="btn px-3 py-1 text-xs bg-indigo-900 border-indigo-600 text-indigo-200 font-bold">統計表</button>
        </div>
        <div class="text-slate-400 text-xs">目前地圖出沒的怪物與其掉落物品（不含機率）。</div>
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
    if (result && result.main) return names.length ? `你與隊員 ${names.join('、')}` : '你';
    return names.length ? `隊長（隊員 ${names.join('、')}）` : '你';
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
        ? `<span class="${getMobColor(mob.lv)}">${mob.n}</span> ${mob.transformLogText}！`
        : `<span class="${getMobColor(mob.lv)}">${mob.n}</span> 的身軀迸發妖力——變身為 <span class="${getMobColor(next.lv)} font-bold">${next.n}</span>！`, 'enemy');   
    if (typeof vfxBossEntrance === 'function') { try { vfxBossEntrance(next, mob.transformFxText ? { sub: '◈　頭 目 變 身　◈', name: mob.transformFxText } : null); } catch (e) {} }   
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
    if (state.antharas && mapState.current === 'antharas_lair' && mob.n === (window.__afkAntFinal || '被侵蝕的瘋狂安塔瑞斯') &&    
       
        typeof antharasClaimDailyClear === 'function') {
        let _antClaim = antharasClaimDailyClear();
        if (!_antClaim.ok) {
            if (_antClaim.storageError) {
                mob.curHp = 1;
                logSys('<span class="text-red-400 font-bold">安塔瑞斯通關紀錄暫時無法寫入，頭目恢復 1 HP；請再次攻擊重試。</span>');
                return;
            }
            mob._dead = true; mob.curHp = 0;
            state.antharas = 0; state._antAdvance = false;
            let _usedNames = (_antClaim.names || []).join('、') || '隊伍中的角色';
            logSys(`<span class="text-amber-300 font-bold">${_usedNames} 今日已完成過安塔瑞斯副本，本次不重複結算通關與掉落。</span>`);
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
    
    let _hideKillMsg = (mob.race === '建築' && mob.noAutoTeleport);
    if(!_hideKillMsg) logCombat(`擊敗了 <span class="${getMobColor(mob.lv)}">${mob.n}</span>！`, 'player-heavy');  
    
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
            if (_up > 0) { try { if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(a); } catch (e) {} logCombat(`<span class="text-yellow-300 font-bold">協力傭兵 ${a._allyName} 升級了！目前 Lv.${a.lv}</span>`, 'mercenary'); try { renderSquadPanel(); } catch (e) {} }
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
    if (mob.n === '卡瑞') {
        ['item_dragon_claw', 'item_lizard_horn', 'item_crystal_ball', 'item_orc_amulet'].forEach(q => {
            let st = player.inv.find(i => i.id === q && i.cnt > 0);
            if (st) st.cnt--;
        });
        player.inv = player.inv.filter(i => i.cnt == null || i.cnt > 0);   
        logSys('<span class="text-amber-300 font-bold">封印之物失去了力量：</span><span class="text-amber-200">飛龍的爪子、蜥蜴的角、水晶球、妖魔戰士護身符 各消耗了 1 個。</span>');
    }

    
    if (player.masteryQuest === 'active' && MASTERY_DATA[player.cls] && mob.n === MASTERY_DATA[player.cls].boss
        && !player.inv.some(i => i.id === 'item_mastery_proof')) {
        gainItem('item_mastery_proof', 1);
        logSys('<span class="text-amber-300 font-bold">✦ 你從強敵的殘骸中拾起了「精通之證」——回威頓村找漢吧。</span>');
    }

    
    { let main = questCls(player) === 'knight' && player.trialStage === 1 && mob.n === '黑暗妖精將軍' && !player.inv.some(i => i.id === 'item_dantes_letter');
      let ally = mob.n === '黑暗妖精將軍' && typeof allyStageQuestItemActive === 'function' && allyStageQuestItemActive('item_dantes_letter');
      if ((main || ally) && Math.random() < partyDropRate(0.01)) { let got = grantPartyStageQuestDrop('item_dantes_letter', main); if (got.main || got.allies.length) logSys(`<span class="text-amber-300 font-bold">✦ ${partyQuestDropSubject(got)}取得了 丹特斯的召書。</span>`); } }
    { let main = questCls(player) === 'elf' && player.trialStage === 1 && mob.n === '巨大兵蟻' && !player.inv.some(i => i.id === 'item_ancient_book');
      let ally = mob.n === '巨大兵蟻' && typeof allyStageQuestItemActive === 'function' && allyStageQuestItemActive('item_ancient_book');
      if ((main || ally) && Math.random() < partyDropRate(0.05))     { let got = grantPartyStageQuestDrop('item_ancient_book', main); if (got.main || got.allies.length) logSys(`<span class="text-amber-300 font-bold">✦ ${partyQuestDropSubject(got)}取得了 古代黑妖之秘笈。</span>`); } }
    { let main = questCls(player) === 'dark' && player.trialStage === 1 && mob.n === '黑暗棲林者' && !player.inv.some(i => i.id === 'item_chaos_key');
      let ally = mob.n === '黑暗棲林者' && typeof allyStageQuestItemActive === 'function' && allyStageQuestItemActive('item_chaos_key');
      if ((main || ally) && Math.random() < partyDropRate(0.01)) { let got = grantPartyStageQuestDrop('item_chaos_key', main); if (got.main || got.allies.length) logSys(`<span class="text-amber-300 font-bold">✦ ${partyQuestDropSubject(got)}取得了 混沌鑰匙。</span>`); } }
    { let main = questCls(player) === 'royal' && player.trialStage === 1 && mob.n === '小惡魔' && !player.inv.some(i => i.id === 'item_royal_order');
      let ally = mob.n === '小惡魔' && typeof allyStageQuestItemActive === 'function' && allyStageQuestItemActive('item_royal_order');
      if ((main || ally) && Math.random() < partyDropRate(0.01)) { let got = grantPartyStageQuestDrop('item_royal_order', main); if (got.main || got.allies.length) logSys(`<span class="text-amber-300 font-bold">✦ ${partyQuestDropSubject(got)}取得了 調職命令書。</span>`); } }   
    { let main = questCls(player) === 'knight' && player.trialStage === 2 && mapState.current === 'elf_grave' && (player.inv || []).reduce((s, i) => s + (i.id === 'item_elf_whisper' ? (i.cnt || 0) : 0), 0) < 10;
      let ally = mapState.current === 'elf_grave' && typeof allyStageQuestItemActive === 'function' && allyStageQuestItemActive('item_elf_whisper');
      if ((main || ally) && Math.random() < partyDropRate(0.01)) { let got = grantPartyStageQuestDrop('item_elf_whisper', main); if (got.main || got.allies.length) logSys(`<span class="text-amber-300 font-bold">✦ ${partyQuestDropSubject(got)}拾起了 精靈的私語。</span>`); } }   
    if (mob.n === '魔族暗殺團') {
        { let main = questCls(player) === 'elf' && player.trialStage === 2 && !player.inv.some(i => i.id === 'item_sealed_intel'); let ally = typeof allyStageQuestItemActive === 'function' && allyStageQuestItemActive('item_sealed_intel'); if (main || ally) { let got = grantPartyStageQuestDrop('item_sealed_intel', main); if (got.main || got.allies.length) logSys(`<span class="text-amber-300 font-bold">✦ ${partyQuestDropSubject(got)}從魔族暗殺團身上取得了 密封的情報書。</span>`); } }
        { let main = questCls(player) === 'mage' && player.trialStage === 1 && !player.inv.some(i => i.id === 'item_spy_report'); let ally = typeof allyStageQuestItemActive === 'function' && allyStageQuestItemActive('item_spy_report'); if (main || ally) { let got = grantPartyStageQuestDrop('item_spy_report', main); if (got.main || got.allies.length) logSys(`<span class="text-amber-300 font-bold">✦ ${partyQuestDropSubject(got)}從魔族暗殺團身上取得了 間諜報告書。</span>`); } }
    }

    
    if (mapState.current === 'demon_temple') player.flameAffinity = (player.flameAffinity || 0) + 1;

    
    if (mob.siegeEnemy && !mob.trollPlayer && !mob.siegeV2) pledgeBonusDrop(mob);   
    if (mob.trollPlayer) {   
        if (!mob._siegePlayer && player.trollPlayers) player.trollPlayers = player.trollPlayers.filter(t => t && t.n !== mob.n);
        if (!mob._siegePlayer && typeof pvpReleaseAlignLock === 'function') pvpReleaseAlignLock(mob.n);
        logSys(`<span class="text-amber-300 font-bold">你擊敗了 ${_trollDefeatNameHtml(mob)}，${_trollDefeatEnding()}</span>`);
        pledgeBonusDrop(mob, (typeof playerNpcDropRate === 'function') ? playerNpcDropRate(mob) : 0.10);   
        if (typeof playerNpcRelicDrop === 'function') playerNpcRelicDrop(mob);   
    }

    
    const dedicatedDropName = mob._giranGeneralLoot ? null : mob.n;
    if (['安塔瑞斯', '法利昂', '巴拉卡斯', '林德拜爾'].includes(dedicatedDropName)) {
        if (Math.random() < partyDropRate(0.10)) {
            gainItem('item_dragon_egg', 1);
            logSys('<span class="text-amber-300 font-bold">✦ 你從巨龍的殘骸中拾起了一顆「頑皮幼龍蛋」——它似乎在呼喚著什麼……</span>');
        }
        if (Math.random() < partyDropRate(0.10)) {
            gainItem('item_dragon_egg2', 1);
            logSys('<span class="text-sky-300 font-bold">✦ 你從巨龍的殘骸中拾起了一顆「淘氣幼龍蛋」——蛋殼裡傳來調皮的騷動……</span>');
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
        let _clMult = (mob.n === '卡瑞' && itemId === 'wpn_dragonslayer') ? 1 : trialItemDropMult(itemId);   
        let _relicX2 = !DB.items[itemId].relic ? 1 : (typeof window.__afkRelicDropMult === 'function' ? window.__afkRelicDropMult() : ((typeof mainPlayerHasEquippedEffect === 'function' && mainPlayerHasEquippedEffect('relicDropX2')) ? 2 : 1));       
        { let _rr = (typeof window.__afkRiftDrop === 'function') ? window.__afkRiftDrop(itemId, ratePct, mob) : null; if (_rr != null) { if (_rr > 0 && typeof window.__afkDropOdds === 'function') window.__afkDropOdds(itemId, Math.min(1, _rr / 100), ratePct); if (_rr > 0 && Math.random() < _rr / 100) { if (_afkDropBag) _afkDropBag.push([itemId, _rr / 100, ratePct]); else gainItem(itemId, 1); } return; } }  
        { let _pp = partyDropRate((ratePct * _dropBase * _clMult * _relicX2) / 100); if (typeof window.__afkDropOdds === 'function') window.__afkDropOdds(itemId, _pp, ratePct);     if(Math.random() < _pp) { if (_afkDropBag) _afkDropBag.push([itemId, _pp, ratePct]); else gainItem(itemId, 1); } }
    });
    if (_afkDropBag) { try { window.__afkDropCap(_afkDropBag, mob); } catch (e) { _afkDropBag.forEach(x => gainItem(x[0], 1)); } }

    
    if (!_kbNoReward && !mob.siegeV2 && (mob.lv || 0) >= 40 && mob.race !== '血盟') {   
        let _panRate = mob.boss ? (mapState.current === 'dream_island' ? 0 : 0.01) : 0.0001;   
        let _panP = _panRate > 0 ? partyDropRate(_panRate * classicDropMult()) : 0;
        if (_panP > 0 && typeof window.__afkDropOdds === 'function') window.__afkDropOdds('*pan', _panP, 100);    
        if (_panRate > 0 && Math.random() < _panP) {
            const _PANACEA = ['panacea_str', 'panacea_dex', 'panacea_con', 'panacea_int', 'panacea_wis', 'panacea_cha'];
            let _pid = _PANACEA[Math.floor(Math.random() * _PANACEA.length)];
            gainItem(_pid, 1);
            logSys(`<span class="text-pink-300 font-bold">✦ 罕見掉落！</span>你獲得了 <span class="text-pink-300 font-bold">${DB.items[_pid].n}</span>。`);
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
        let _oreRates = { '石頭高崙':100, '鋼鐵高崙':100, '侏儒':50, '侏儒戰士':50, '黑騎士':50, '哈柏哥布林':50, '蜥蜴人':50 };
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
            logSys(`<span class="c-sherine font-bold">✦✦ 席琳結晶 從 ${mob.n} 的殘骸中浮現！✦✦</span>`);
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
        let _keyNm = DB.items[_keyId] ? DB.items[_keyId].n : '鑰匙';
        let _hasKey = _krm && player.inv.some(i => i.id === _keyId && (i.cnt || 1) >= 1);
        if (_hasKey) {
            mapState.mobs = [null, null, null, null, null];
            mapState.spawnAt = [null, null, null, null, null];
            mapState.targetIdx = -1;
            state._kbRespawnAt = state.ticks + 50;   
            if (!state.ff) { renderMobs(); updateUI(); }   
            logSys(`<span class="text-amber-300 font-bold">⚔ ${_krm.dual ? '兩位神祇' : '軍王'}已倒下！室內怪物盡數消散…</span> 5 秒後將消耗 <span class="text-amber-300">1 把${_keyNm}</span>，${_krm.dual ? '神祇' : '軍王'}再度甦醒。`);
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
    logSys('<span class="text-amber-300 font-bold">⚔ 你擊敗了軍王！封印之力消散，將你送回了安全之地。</span>');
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
    let _keyNm = DB.items[_keyId] ? DB.items[_keyId].n : '鑰匙';
    let _ki = player.inv.findIndex(i => i.id === _keyId && (i.cnt || 1) >= 1);
    if (_ki < 0) { kbVictoryTeleport(); return; }   
    let _kit = player.inv[_ki];
    if ((_kit.cnt || 1) > 1) _kit.cnt -= 1; else player.inv.splice(_ki, 1);
    if (_kr.dual) { _kr.bosses.forEach((bid, k) => spawnMob(k)); }   
    else { spawnMob(1); spawnMob(0); spawnMob(2); }                  
    mapState.spawnAt = [null, null, null, null, null];
    mapState.targetIdx = -1;
    logSys(`<span class="text-amber-300 font-bold">你消耗了 1 把 ${_keyNm}，${_kr.dual ? '兩位神祇' : '軍王'}再度甦醒！</span>`);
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
        logSys(`<span class="text-rose-200 font-bold">--- 傲慢之塔 ${n}F ---</span>`);
        renderMobs();
        syncMapSelectors();
        updateUI();
    }
}

function startPrideClimb(ranked) {
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked('pride_f2')) return;
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        logSys('你目前無法行動（石化／麻痺／冰凍／暈眩），無法進入傲慢之塔。'); return;
    }
    state.prideClimb = true;
    state.prideRanked = !!ranked;
    state.prideFloor = 2;
    state.prideStartMs = Date.now();
    logSys(ranked
        ? '<span class="text-amber-300 font-bold">🏆 排名挑戰開始！</span><span class="text-amber-200"> 即使持有支配符也無法使用傳送術與瞬間移動卷軸；回村或擊敗 100 樓頭目時結算。</span>'
        : '<span class="text-rose-300 font-bold">🗼 你踏入傲慢之塔，開始向上攀登……</span>');
    enterPrideFloor(2);
    saveGame();
}

function prideOnBossKill() {
    let floor = state.prideFloor || 2;
    let isBossFloor = (floor % 10 === 0);   
    if (isBossFloor) {
        if (floor === 10) player.prideBeatJenis = true;   
        logSys(`<span class="text-amber-300 font-bold">⚔ 你擊敗了 傲慢之塔 ${floor} 樓的頭目！</span>` + (floor === 10 ? '<span class="text-amber-200"> 傲慢之塔 2~10 樓 已開放，可於入口直接挑戰。</span>' : ''));
    }
    let next = floor + 1;
    if (DB.maps['pride_f' + next]) {   
        logSys(isBossFloor
            ? `<span class="text-rose-300 font-bold">封印解除，你前往 傲慢之塔 ${next}F！</span>`
            : `<span class="text-rose-300 font-bold">你踏上往上層的樓梯，前往 傲慢之塔 ${next}F！</span>`);
        enterPrideFloor(next);
        if (!state.ff) saveGame();
    } else {   
        prideRecord(floor);
        prideEndClimb(`<span class="text-rose-200">你已抵達目前開放樓層的頂端（${floor}F），被送回了傲慢之塔入口。（更高樓層敬請期待後續更新）</span>`);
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
            (mapKey==='oblivion_island'?'遺忘之島':mapKey==='oblivion_travel'?'遺忘之島途中':mapKey);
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
        logSys('你目前無法行動（石化／麻痺／冰凍／暈眩），無法出發。'); return;
    }
    if ((player.gold || 0) < 100000) { logSys('<span class="text-red-400">金幣不足（前往遺忘之島需 100,000 金幣）。</span>'); return; }
    player.gold -= 100000;
    state.oblivion = 'travel';
    state._oblivionAdvance = false;
    logSys('<span class="text-cyan-300 font-bold">⛵ 你搭上依斯巴的船，前往遺忘之島……</span><span class="text-cyan-200"> 旅途中無法選擇地圖，也無法使用傳送術與瞬間移動卷軸。</span>');
    enterOblivionMap('oblivion_travel');
    updateUI();
    saveGame();
}




const ANTHARAS_AREAS = ['antharas_nest_1', 'antharas_nest_2', 'antharas_nest_3', 'antharas_lair'];
const ANTHARAS_AREA_NAMES = { antharas_nest_1: '侵蝕的安塔瑞斯巢穴入口', antharas_nest_2: '侵蝕的安塔瑞斯巢穴通道', antharas_nest_3: '侵蝕的安塔瑞斯巢穴深處', antharas_lair: '侵蝕的安塔瑞斯棲息地' };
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
        name: role.name || role._allyName || ('存檔 ' + (slot || '?')),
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
    if (state.antharas) { logSys('你已身在侵蝕的安塔瑞斯巢穴之中。'); return; }
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked('antharas_nest_1')) return;
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        logSys('你目前無法行動（石化／麻痺／冰凍／暈眩），無法進入。'); return;
    }
    let used = antharasPartyUsedToday();
    if (used.length) {
        logSys(`<span class="text-amber-300">隊伍中的 ${used.map(ref => ref.name).join('、')} 今日已通關；請更換或解散已使用次數的傭兵後再進入（UTC+8 凌晨 12 點重置）。</span>`);
        return;
    }
    state.antharas = 1; state._antAdvance = false;
    logSys('<span class="text-amber-300 font-bold">🐉 你踏入了侵蝕的安塔瑞斯巢穴……</span><span class="text-amber-200"> 區內無法選擇地圖，也無法使用傳送術與瞬間移動卷軸；擊敗各區頭目將自動深入。</span>');
    enterOblivionMap('antharas_nest_1');
    try { if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal(); } catch (e) {}
    updateUI(); saveGame();
}
function antharasOnBossKill(bossName) {   
    if (!state.antharas) return;
    if (bossName === (window.__afkAntFinal || '被侵蝕的瘋狂安塔瑞斯')) {    
        state.antharas = 0; state._antAdvance = false;
        logSys('<span class="text-amber-300 font-bold">🏆 你擊敗了' + (window.__afkAntFinal || '被侵蝕的瘋狂安塔瑞斯') + '，淨化了巢穴！</span>主戰角色與本次出戰傭兵的今日通關次數均已消耗，自動返回威頓村。');
        setMapSelectors('town_witon'); changeMap(true);
        if (!state.ff) saveGame();
        return;
    }
    let next = Math.min(ANTHARAS_AREAS.length, (state.antharas || 1) + 1);
    state.antharas = next;
    let key = ANTHARAS_AREAS[next - 1];
    logSys(`<span class="text-amber-300 font-bold">🐉 頭目倒下，你繼續深入——${ANTHARAS_AREA_NAMES[key]}。</span>`);
    enterOblivionMap(key);
    if (!state.ff) saveGame();
}

const ANT_HELPER_ROLES = { guard: '護衛', resist: '抵抗', precision: '精準', destroy: '破壞' };
const ANT_HELPER_DESC = {
    guard: '主玩家額外獲得指定傭兵 10% MR 的傷害減免（最高 20%）',
    resist: '主玩家額外獲得指定傭兵 100% 的地屬性抗性（最高 +30）',
    precision: '主玩家額外獲得指定傭兵 5% 等級的額外命中（最高 +20）',
    destroy: '主玩家額外獲得指定傭兵 5% 的近距離傷害、遠距離傷害、魔法傷害、額外魔法點數（每項最高 +20）'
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
        return { slot: String(slotN), enSeed: p.enSeed || ('legacy|' + (p.name || '') + '|' + p.cls), name: p.name || ('存檔' + slotN), lv: p.lv || 1, mr: d.mr || 0, resEarth: d.resEarth || 0,
                 meleeDmg: d.meleeDmg || 0, rangedDmg: d.rangedDmg || 0, magicDmg: d.magicDmg || 0, sp: (d.intSp || 0) + (d.itemSp || 0) };
    } catch (e) { return null; }
}
function antharasHelperAssign(role, slotN) {
    if (!ANT_HELPER_ROLES[role]) return;
    player.antharasHelpers = player.antharasHelpers || {};
    if (player.allies && player.allies.some(a => a && String(a._slot) === String(slotN))) { logSys('<span class="text-red-400">該角色已受僱為傭兵，請先解僱再指定為助戰者。</span>'); return; }
    if (antharasHelperSlots().includes(String(slotN))) { logSys('<span class="text-red-400">該角色已擔任其他職務的助戰者。</span>'); return; }
    let snap = _antReadSlotStats(slotN);
    if (!snap) { logSys('<span class="text-red-400">該存檔位沒有可用的同模式角色。</span>'); return; }
    player.antharasHelpers[role] = snap;
    logSys(`<span class="text-emerald-300">已指定 ${snap.name}（Lv.${snap.lv}）擔任「${ANT_HELPER_ROLES[role]}」助戰者。</span>`);
    calcStats(); saveGame(); updateUI();
    let _c = document.getElementById('interaction-content'); if (_c) renderDorugaBell(_c);
}
function antharasHelperRemove(role) {
    if (!player.antharasHelpers || !player.antharasHelpers[role]) return;
    logSys(`已解除「${ANT_HELPER_ROLES[role]}」助戰者 ${player.antharasHelpers[role].name}。`);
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
            removed.push(`${ANT_HELPER_ROLES[role]}：${cur.name || ('存檔' + cur.slot)}`);
            delete h[role]; changed = true; return;
        }
        if (JSON.stringify(cur) !== JSON.stringify(fresh)) { h[role] = fresh; changed = true; }
    });
    if (changed) {
        player.antharasHelpers = h;
        calcStats(); saveGame(); updateUI();
    }
    if (removed.length) logSys(`<span class="text-amber-300">助戰來源角色已刪除或重建，已自動解除：${removed.join('、')}。</span>`);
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
        let curTxt = cur ? `<span class="text-emerald-300 font-bold">${cur.name}</span><span class="text-slate-400">（Lv.${cur.lv}·存檔${cur.slot}）</span> <button onclick="antharasHelperRemove('${role}')" class="btn bg-rose-800 hover:bg-rose-700 border-rose-600 text-xs px-2 py-0.5 rounded">解除</button>`
                         : (avail.length ? avail.map(s => { let st = _antReadSlotStats(s); return `<button onclick="antharasHelperAssign('${role}','${s}')" class="btn bg-slate-700 hover:bg-slate-600 border-slate-500 text-xs px-2 py-0.5 rounded">${st.name} Lv.${st.lv}</button>`; }).join(' ') : '<span class="text-slate-500">（沒有可指定的未雇傭角色）</span>');
        return `<div class="mb-2"><div class="font-bold text-amber-200">${ANT_HELPER_ROLES[role]}</div><div class="text-xs text-slate-400 mb-1">${ANT_HELPER_DESC[role]}</div><div>${curTxt}</div></div>`;
    }).join('');
    div.innerHTML = `
      <div class="text-sm space-y-3">
        <div class="text-slate-300">被侵蝕的龍之巢穴就在村外的地底深處。每個角色每天可擔任主戰或傭兵通關一次；成功時主戰與所有出戰傭兵都會消耗今日次數（UTC+8 凌晨 12 點重置），挑戰失敗不消耗。區內無法選擇地圖，也無法使用傳送術與瞬間移動卷軸。</div>
        ${cleared ? `<div class="text-xs text-amber-300">今日已使用次數：${usedToday.map(ref => ref.name).join('、')}</div>` : ''}
        <button onclick="antharasEnter()" ${cleared ? 'disabled' : ''} class="btn w-full font-bold py-2 rounded ${cleared ? 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed' : 'bg-amber-700 hover:bg-amber-600 border-amber-500'}">${cleared ? '隊伍有角色今日已通關' : '🐉 進入 侵蝕的安塔瑞斯巢穴'}</button>
        <div class="border-t border-slate-700 pt-2"><div class="font-bold text-amber-300 mb-2">助戰者設定（最多 4 位·未雇傭角色）</div><div class="text-xs text-slate-400 mb-2">每次對話都會依來源角色的最新存檔刷新助戰能力；若角色遭刪除或在同一存檔位重建，將自動解除。助戰限制只套用目前角色的傭兵名單，不影響同模式其他角色。</div>${rows}</div>
      </div>`;
}

function antEyeTryTrigger() {
    let e = player.eq && player.eq.eye; if (!e) return false;
    let dd = DB.items[e.id]; if (!dd || !dd.eyePetrify) return false;
    if ((player._eyePetrifyCdUntil || 0) > state.ticks) return false;   
    player.statuses.stone = 0;                       
    player._eyePetrifyUntil = state.ticks + 6000;    
    player._eyePetrifyCdUntil = state.ticks + 36000; 
    logCombat('<span class="font-bold" style="color:#fcd34d;text-shadow:0 0 6px #b45309;">【地龍之魔眼】</span>魔眼睜開，石化瞬間崩解！10 分鐘內免疫石化，額外傷害／額外命中／ER +5。', 'player-special');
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
    if (!inst) { logSys('<span class="text-red-400">身上沒有這種材料。</span>'); return; }
    let cnt = inst.cnt || 1;
    player.inv = player.inv.filter(i => i.uid !== inst.uid);
    let total = antPointsAdd(per * cnt);
    logSys(`<span class="text-emerald-300">兌換 ${DB.items[itemId].n} ×${cnt} → 積分 +${per * cnt}（目前 ${total} 分）。</span>`);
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
    if (antPointsGet() < 10) { logSys('<span class="text-red-400">積分不足（開啟一次需 10 積分）。</span>'); return; }
    _lzSet(_antPointsKey(), String(antPointsGet() - 10));
    player.antHeirSeq = (player.antHeirSeq || 0) + 1;   
    let r = _seededFloat((player.seedOrigin || player.enSeed) + '|antheir|' + player.antHeirSeq) * 100, acc = 0, pick = null;
    for (let i = 0; i < ANT_HEIRLOOM_POOL.length; i++) { acc += ANT_HEIRLOOM_POOL[i][1]; if (r < acc) { pick = ANT_HEIRLOOM_POOL[i][0]; break; } }
    if (!pick) pick = 'gold_1m';
    if (pick === 'gold_1m') {
        player.gold += 1000000;
        logSys('<span class="text-yellow-300 font-bold">📦 多魯嘉7世傳家之寶：1,000,000 金幣！</span>');
    } else {
        gainItem(pick, 1);
        let dd = DB.items[pick];
        if (dd && (dd.type === 'wpn' || dd.type === 'arm' || dd.type === 'acc') && _seededFloat((player.seedOrigin || player.enSeed) + '|antheirb|' + player.antHeirSeq) < 0.10) {
            let inst = player.inv.slice().reverse().find(i => i.id === pick);
            if (inst) { inst.bless = true; logSys('<span class="text-cyan-300 font-bold">✨ 寶物受到祝福！</span>'); }
        }
        logSys(`<span class="text-yellow-300 font-bold">📦 多魯嘉7世傳家之寶：</span>獲得 <span class="text-amber-200">${dd ? dd.n : pick}</span>！`);
    }
    saveGame(); updateUI(); renderTabs();
    let _c = document.getElementById('interaction-content'); if (_c) renderRileyAide(_c);
}
function renderRileyAide(div) {
    let rows = Object.keys(ANT_POINT_VALUES).map(id => {
        let have = player.inv.filter(i => i.id === id).reduce((s, i) => s + (i.cnt || 0), 0);
        return `<div class="flex items-center justify-between mb-1"><span>${DB.items[id].n} <span class="text-slate-400 text-xs">+${ANT_POINT_VALUES[id]}分/個·持有 ${have}</span></span><button onclick="antPointsExchange('${id}')" ${have ? '' : 'disabled'} class="btn text-xs px-2 py-0.5 rounded ${have ? 'bg-slate-700 hover:bg-slate-600 border-slate-500' : 'bg-slate-800 border-slate-700 opacity-50 cursor-not-allowed'}">兌換全部</button></div>`;
    }).join('');
    let pts = antPointsGet();
    div.innerHTML = `
      <div class="text-sm space-y-3">
        <div class="text-amber-300 font-bold">目前積分：${pts}（同一模式角色共通累積）</div>
        <div class="border border-slate-700 rounded p-2">${rows}</div>
        <button onclick="antHeirloomOpen()" ${pts >= 10 ? '' : 'disabled'} class="btn w-full font-bold py-2 rounded ${pts >= 10 ? 'bg-purple-700 hover:bg-purple-600 border-purple-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed'}">📦 開啟 多魯嘉7世傳家之寶（10 積分）</button>
        <div class="text-xs text-slate-400">依機率獲得金幣、四靈戒指、各式名武具、古代龍鱗盔甲、古代臂甲，稀有時甚至有賢者之戒與底比斯遺產；若是裝備，有一成機率附加祝福。</div>
      </div>`;
}

function oblivionOnPortalKill() {
    state.oblivion = 'island';
    logSys('<span class="text-cyan-300 font-bold">🏝️ 迷霧散去，你發現了遺忘之島！</span>');
    enterOblivionMap('oblivion_island');
    if (!state.ff) saveGame();
}

function renderIsbaTravel(el) {
    el.innerHTML = `
        <div class="flex flex-col gap-3 p-1">
            <div class="text-slate-300 text-sm leading-relaxed">依斯巴：要搭船前往遺忘之島嗎？那是一座被迷霧籠罩的孤島……航程中無法選擇地圖，也無法使用傳送。</div>
            <div class="flex items-center justify-between gap-2 bg-slate-800/60 border border-slate-600 rounded p-3">
                <div class="text-sm text-slate-200 leading-relaxed">前往 <span class="text-cyan-300 font-bold">遺忘之島</span><br><span class="text-xs text-slate-400">費用：100,000 金幣（目前持有：${(player.gold||0).toLocaleString()}）</span></div>
                <button class="btn bg-cyan-700 hover:bg-cyan-600 border-cyan-500 py-2 px-4 font-bold shrink-0" onclick="startOblivion()">⛵ 前往遺忘之島</button>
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
const RIFT_DRAGON_NAMES = ['安塔瑞斯', '法利昂', '巴拉卡斯', '林德拜爾'];
function riftCoreCount() { return player.inv.reduce((s, i) => s + (i.id === 'mat_crack_core' ? (i.cnt || 1) : 0), 0); }
function enterRift() {
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked('rift_battle')) return;
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        logSys('你目前無法行動（石化／麻痺／冰凍／暈眩），無法進入時空裂痕。'); return;
    }
    if (player.riftRewardMs != null) { logSys('<span class="text-amber-300">請先在時空裂痕入口「領取獎勵」，才能再次進入。</span>'); return; }
    let _ci = player.inv.findIndex(i => i.id === 'mat_crack_core' && (i.cnt || 1) >= 1);
    if (_ci < 0) { logSys('<span class="text-red-400">需要 1 顆 龜裂之核 才能進入時空裂痕（希培利亞村莊・巴特爾，以時空裂痕碎片×100 製作）。</span>'); return; }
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
        logSys('<span class="font-bold" style="color:#c4b5fd;">--- 🌀 你撕開時空，踏入了裂痕…… ---</span>');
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
    logSys(`<span class="font-bold" style="color:#c4b5fd;">🌀 你離開了時空裂痕，本次停留 ${fmtPrideTime(stayMs)}。請至時空裂痕入口「領取獎勵」。</span>`);
}
function riftEvacuate() {   
    if (!state.riftRun) return;
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
        logSys('你目前無法行動（石化／麻痺／冰凍／暈眩），無法撤離。'); return;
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
    if (player.riftRewardMs == null) { logSys('<span class="text-slate-400">目前沒有可領取的時空裂痕獎勵。</span>'); return; }
    let stayMin = Math.floor(player.riftRewardMs / 60000);
    let itemId = drawRiftReward(stayMin);
    player.riftRewardMs = null;
    if (itemId && DB.items[itemId]) {
        gainItem(itemId, 1);
        logSys(`<span class="text-amber-300 font-bold">🎁 時空裂痕獎勵（停留 ${stayMin} 分）：</span>你獲得了 <span class="${DB.items[itemId].c || 'text-white'} font-bold">${DB.items[itemId].n}</span>！`);
    } else {
        logSys('<span class="text-slate-400">這次的時空裂痕未凝聚出任何獎勵。</span>');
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
    
    if (sherineWorldActive() && !isSiegeArea(mapState.current) && _m.race !== '血盟') {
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
        && mapState.mobs[idx] && mapState.mobs[idx].race !== '血盟'
        && (_mad || state.ticks >= (mapState.graceCdAt || 0))
        && (_mad || !mapState.mobs.some(m => m && m._grace))
        && Math.random() < 0.01) {
        let _gc = mapState.mobs.filter(m => m && !m._dead && m.curHp > 0 && m.race !== '血盟' && !m._grace && (_mad || !m.boss));   
        if (_gc.length) {
            let g = _gc[Math.floor(Math.random() * _gc.length)];
            g._grace = true;
            g.hp = Math.floor(g.hp * 10); g.curHp = g.hp;        
            g.exp = Math.floor((g.exp || 0) * 10);
            g.goldMin = Math.floor((g.goldMin || 0) * 10);
            g.goldMax = Math.floor((g.goldMax || 0) * 10);
            if (!_mad) mapState.graceCdAt = state.ticks + 1800;  
            logSys(`<span class="grace-badge font-bold">✦ 席琳的恩賜降臨！</span><span class="c-sherine font-bold">${g.n}</span><span class="text-red-300"> 獲得了席琳的力量……擊敗它以奪取豐厚的報酬！</span>`);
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
        if (m.siegeEnemy || m.pledgeEnemy || m.race === '建築' || id === 'kari') continue;   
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
        let lastTxt = r.last ? `停留時間 ${fmtPrideTime(r.last.ms)}` : '尚無紀錄';
        let bestTxt = r.best ? `停留時間 ${fmtPrideTime(r.best.ms)}` : '尚無紀錄';
        let newBadge = (r.isNew && r.best) ? ' <span class="text-yellow-300 font-bold animate-pulse">new</span>' : '';
        let titleCls = sherine ? 'c-sherine' : 'text-amber-300';
        let bodyCls = sherine ? 'text-green-300' : 'text-slate-200';
        let title = sherine ? '排名紀錄（席琳的世界）' : '排名紀錄（一般）';
        return `<div class="bg-slate-900/70 border ${sherine ? 'border-green-700/60' : 'border-slate-700'} rounded-lg p-3 text-sm leading-relaxed">
            <div class="${titleCls} font-bold mb-1">${title}</div>
            <div class="${bodyCls}">本次紀錄　${lastTxt}</div>
            <div class="${bodyCls}">最高紀錄　${bestTxt}${newBadge}</div>
        </div>`;
    };
    let cores = riftCoreCount();
    let pending = (player.riftRewardMs != null);
    let box = document.createElement('div');
    box.className = 'w-full mt-2 flex flex-col gap-3';
    box.innerHTML = `
        <button onclick="enterRift()" class="btn w-full py-4 text-xl font-bold bg-violet-800 hover:bg-violet-700 border border-violet-400 text-white shadow-lg">🌀 進入時空裂痕</button>
        <button onclick="claimRiftReward()" class="btn w-full py-4 text-xl font-bold ${pending ? 'bg-amber-700 hover:bg-amber-600 border-amber-400' : 'bg-slate-700 border-slate-500'} text-white shadow-lg">🎁 領取獎勵${pending ? '（可領取）' : '（無）'}</button>
        ${rankBlock(player.riftRank, false)}
        ${player.classicMode ? '' : rankBlock(player.riftRankSherine, true)}
        <div class="text-slate-500 text-xs">進入需消耗 <span class="text-amber-300">1 顆 龜裂之核</span>（目前持有 ${cores}）。停留越久排名越前、獎勵越好；裂痕內無法傳送，離開後須先領取上次獎勵才能再次進入。${player.classicMode ? '' : '一般與席琳的世界排名各自獨立。'}</div>`;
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
        logSys(`<span class="text-yellow-400 font-bold text-lg">★★★ 升級了！目前等級 ${player.lv} ★★★</span>`);
        calcStats();
        player.hp = player.mhp; player.mp = player.mmp;
        try { vfxLevelUp(); } catch(e){}   
        try { playSfx('levelup'); } catch(e){}   
    }
}





function giltasKeepOnLeave() {
    if (!mapState || mapState.current !== 'cursed_dark_elf_sanctuary') return;
    let _gb = mapState.mobs && mapState.mobs.find(m => m && m.n === '吉爾塔斯' && m.curHp > 0);
    let _oi = player.inv.findIndex(i => i.id === 'item_summonorb_full' && (i.cnt || 1) >= 1);
    if (_gb && _gb.curHp < _gb.hp && _oi >= 0) {
        let _ob = player.inv[_oi];
        if ((_ob.cnt || 1) > 1) _ob.cnt -= 1; else player.inv.splice(_oi, 1);
        player.giltasKeep = { hp: Math.max(1, Math.floor(_gb.curHp)) };
        logSys(`<span class="text-cyan-300">完整的召喚球碎裂，將吉爾塔斯的傷勢（剩餘 HP ${player.giltasKeep.hp.toLocaleString()}）封印在原地——直到你再次進入前，牠不會恢復。</span>`);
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
    if (player.allies && player.allies.length) logSys('<span class="text-emerald-300">回城復活，協力傭兵仍在你身邊。</span>');   
    player.skills.forEach(s => { if(DB.skills[s] && DB.skills[s].summon) player.buffs[s] = 0; });   
    document.getElementById('btn-revive').classList.add('hidden');
    { let ip = document.getElementById('btn-revive-inplace'); if(ip) ip.classList.add('hidden'); }
    
    
    if (state.prideClimb) {
        if (state.prideRanked) prideRecord(state.prideFloor || 2);
        state.prideClimb = false; state.prideRanked = false; state.prideFloor = 0;
    }
    if (state.riftRun) riftEndRun();   
    if (state.oblivion) { state.oblivion = null; state._oblivionAdvance = false; }   
    if (state.antharas) { state.antharas = 0; state._antAdvance = false; logSys('<span class="text-amber-300">🐉 你在侵蝕的安塔瑞斯巢穴倒下了……挑戰失敗不消耗每日次數，隨時可再次挑戰。</span>'); }   
    
    setMapSelectors(target);

    calcStats();
    changeMap(true);
    
    logSys(`<span class="text-green-300">一股神聖的力量將你的靈魂自虛空中召回，你在村莊甦醒了...</span>`);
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
        logCombat('<span class="text-yellow-300 font-bold">返生術 發動！你從死亡邊緣原地復活了。</span>', 'heal');
    } else if(scroll) {
        scroll.cnt=(scroll.cnt??1)-1;
        if(!scroll.cnt)player.inv.splice(player.inv.indexOf(scroll),1);
        player.reviveScrollCd = 15;   
        logCombat('<span class="text-yellow-300 font-bold">復活卷軸 發動！你從死亡邊緣原地復活了。</span>', 'heal');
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
    if (typeof playSelfFx === 'function') { try { playSelfFx('返生術', (typeof _partyMemberRect === 'function') ? _partyMemberRect(player) : null); } catch (e) {} }   
    if (player.allies && player.allies.length) logSys('<span class="text-emerald-300">原地復活，協力傭兵仍在你身邊。</span>');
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


