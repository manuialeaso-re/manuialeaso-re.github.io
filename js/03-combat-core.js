



let _dps = { player: 0, summon: 0, pet: 0, allies: {} };
let _dpsAllyTurn = false;   



function magicIntSp(dStats) {
    if (!dStats) return 0;
    if (dStats.intSp != null) return Math.max(0, Math.min(33, Number(dStats.intSp) || 0));
    let raw = (typeof getIntExtraMp === 'function') ? getIntExtraMp(Number(dStats.int) || 0) : 0;
    return Math.max(0, Math.min(33, Number(raw) || 0));
}
function magicItemSp(dStats) {
    if (!dStats) return 0;
    if (dStats.itemSp != null) return Math.max(0, Number(dStats.itemSp) || 0);
    let rawIntSp = (typeof getIntExtraMp === 'function') ? getIntExtraMp(Number(dStats.int) || 0) : 0;
    return Math.max(0, (Number(dStats.extraMp) || 0) - (Number(rawIntSp) || 0));
}
function magicAttrDefense(target, ele) {
    if (!target) return 0;
    let d = target.d || target;
    let key = ele === 'fire' ? 'resFire' : ele === 'water' ? 'resWater' : ele === 'wind' ? 'resWind' : ele === 'earth' ? 'resEarth' : 'resNone';
    let raw = Number(d[key]) || 0;
    let effective = (typeof effResistPct === 'function') ? effResistPct(raw) : raw;
    return Math.max(0, Math.min(1, effective / 100));
}
function magicTierMult(tier) {
    return 1 + Math.max(0, Number(tier) || 0) / 10;
}
function magicDamageCoef(dStats, attrDefense, spellTier) {
    let sp = Math.max(1, magicIntSp(dStats) + magicItemSp(dStats));
    let attr = Math.max(0, Math.min(1, Number(attrDefense) || 0));
    let base = Math.max(0, 1 - attr + 3 * sp / 32);
    return base * (spellTier == null ? 1 : magicTierMult(spellTier));
}

function magicBaseDamage(rolled, dStats, flatBase, includeStat) {
    let stat = includeStat === false ? 0 : Math.max(0, Number(dStats && dStats.magicDmg) || 0);
    return Math.max(0, Number(rolled) || 0) + Math.max(0, Number(flatBase) || 0) + stat;
}



function classicHealMagicBonus(dStats) {
    let int = Math.max(0, Math.floor(Number(dStats && dStats.int) || 0));
    if (int <= 9) return -1;
    if (int <= 11) return 0;
    if (int <= 14) return 1;
    if (int <= 17) return 2;
    if (int === 18) return 3;
    if (int <= 25) return int - 15;   
    return Math.min(21, 10 + Math.floor((int - 25) / 5));   
}
function healingSpellTargetHp(target) {
    if (!target) return 0;
    if (typeof _supHp === 'function') return Math.max(0, Number(_supHp(target)) || 0);
    return Math.max(0, Number(target === player ? target.hp : (target.curHp != null ? target.curHp : target.hp)) || 0);
}
function healingSpellTargetMhp(target) {
    if (!target) return 1;
    if (typeof _supMhp === 'function') return Math.max(1, Number(_supMhp(target)) || 1);
    return Math.max(1, Number(target.mhp) || 1);
}
function healingSpellCasterMult(sk, caster) {
    if (!sk || !sk.groupHeal || !caster || !caster.eq || !caster.eq.wpn || typeof DB === 'undefined') return 1;
    let w = DB.items[caster.eq.wpn.id];
    return Math.max(0, Number(w && w.groupHealMult) || 1);
}



function foulWaterHealMult(target) {
    if (!target) return 1;
    let st = (typeof player !== 'undefined' && target === player) ? player.statuses : (target.statuses || target._statuses);
    return (st && (st.foulWater || 0) > 0) ? 0.5 : 1;
}
function rollHealingSpell(sk, dStats, caster, target) {
    if (!sk) return 0;
    let _fw = foulWaterHealMult(target);
    if (sk.fullRestore) return Math.max(0, Math.floor((healingSpellTargetMhp(target) - healingSpellTargetHp(target)) * _fw));
    
    
    let _jm = 1;
    if (sk.justiceHeal && typeof pvpJusticeHealMultValue === 'function') {
        if (typeof player !== 'undefined' && caster === player) _jm = pvpJusticeHealMult();
        else if (caster && (typeof player === 'undefined' || caster !== player) && caster.alignmentValue != null) _jm = pvpJusticeHealMultValue(caster.alignmentValue);
    }
    if (sk.classicHeal) {
        let c = sk.classicHeal;
        let count = Math.max(1, Math.floor(Number(c.baseDice) || 0) + classicHealMagicBonus(dStats));
        let sides = Math.max(1, Math.floor(Number(c.sides) || 1));
        let rolled = 0;
        for (let i = 0; i < count; i++) rolled += roll(1, sides);
        let mult = 2 * Math.max(0, Number(c.mult) || 1) * healingSpellCasterMult(sk, caster);
        return Math.max(1, Math.floor(rolled * mult * _jm * _fw));
    }
    
    if (sk.healDice) return Math.max(1, Math.floor((rollDice(sk.healDice[0], sk.healDice[1]) + (sk.healBase || 0)) * (1 + 3 * (Number(dStats && dStats.magicDmg) || 0) / 32) * _jm * _fw));
    if (sk.valDice) return Math.max(1, Math.floor(((sk.valBase || 0) + roll(sk.valDice[0], sk.valDice[1]) + (Number(dStats && dStats.magicDmg) || 0)) * _jm * _fw));
    return 0;
}

function weaponMagicTier(wpn) {
    if (!wpn) return 0;
    let w = Number(wpn.gachaWeight) || 0;
    if (wpn.legend || wpn.relic || w === 1) return 5;
    if (w >= 2 && w <= 20) return 4;
    if (w <= 40 && w >= 21) return 3;
    if (w <= 60 && w >= 41) return 2;
    if (w <= 80 && w >= 61) return 1;
    return 0;
}
function weaponMagicDamageCoef(dStats, wpn, target, ele) {
    return magicDamageCoef(dStats, magicAttrDefense(target, ele), weaponMagicTier(wpn));
}
function _dpsReset() { _dps = { player: 0, summon: 0, pet: 0, allies: {} }; _dpsReactAllyAccum = 0; }
function _dpsSnap() {   
    if (typeof mapState === 'undefined' || !mapState || !mapState.mobs) return null;
    return mapState.mobs.map(m => (m && !m._dead) ? (m.curHp || 0) : null);
}
function _dpsDealt(snap) {   
    if (!snap || typeof mapState === 'undefined' || !mapState || !mapState.mobs) return 0;
    let mobs = mapState.mobs, d = 0;
    for (let i = 0; i < snap.length; i++) {
        if (snap[i] == null) continue;
        let m = mobs[i];
        let after = (m && !m._dead) ? Math.max(0, m.curHp || 0) : 0;
        let lost = snap[i] - after;
        if (lost > 0) d += lost;
    }
    return d;
}
function _dpsAddAlly(ally, amt) {   
    if (!(amt > 0) || !ally) return;
    let k = ally._slot != null ? String(ally._slot) : (ally._allyName || 'ally');
    if (!_dps.allies[k]) _dps.allies[k] = { name: ally._allyName || (typeof allyName === 'function' ? allyName(ally) : '傭兵'), dmg: 0 };
    else if (ally._allyName) _dps.allies[k].name = ally._allyName;
    _dps.allies[k].dmg += amt;
}


let _dpsReactAllyAccum = 0;   
function _dpsReactWrap(fn) {   
    if (typeof mapState === 'undefined' || !mapState || !mapState.mobs) { fn(); return; }
    let _s = _dpsSnap(), _a0 = _dpsReactAllyAccum;
    fn();
    let _d = _dpsDealt(_s) - (_dpsReactAllyAccum - _a0);
    if (_d > 0) _dps.player += _d;
}
function _dpsAllySrc(ally) {   
    if (!ally) return 'player';
    return { slot: (ally._slot != null ? String(ally._slot) : (ally._allyName || 'ally')), name: ally._allyName || '傭兵' };
}
function _dpsAllyReact(ally, preHp, dmg) {   
    let amt = Math.max(0, Math.min(dmg, preHp));
    if (amt > 0) { _dpsAddAlly(ally, amt); _dpsReactAllyAccum += amt; }
}
function _dpsAllyReactWrap(ally, fn) {   
    if (typeof mapState === 'undefined' || !mapState || !mapState.mobs) { fn(); return; }
    let _s = _dpsSnap(), _a0 = _dpsReactAllyAccum;
    fn();
    let _net = _dpsDealt(_s) - (_dpsReactAllyAccum - _a0);
    if (_net > 0) { _dpsAddAlly(ally, _net); _dpsReactAllyAccum += _net; }
}
function _dpsCreditDot(src, amt) {   
    if (!(amt > 0)) return;
    if (src === 'pet') { _dps.pet += amt; return; }
    if (src === 'summon') { _dps.summon += amt; return; }
    if (src && typeof src === 'object' && src.slot != null) {
        let k = String(src.slot);
        if (!_dps.allies[k]) _dps.allies[k] = { name: src.name || '傭兵', dmg: 0 };
        else if (src.name) _dps.allies[k].name = src.name;
        _dps.allies[k].dmg += amt;
        return;
    }
    _dps.player += amt;
}



function serviceForegroundClock() {
    if (_gameLoopId === null || _loopLast === null || state.inTick || state.ff ||
        player.dead || !state.running || document.hidden || _perfNow() - _loopLast < TICK_MS * 2) return;
    if (_ffAcc && !(_ffAcc.fg && _ffAcc.spatial)) return;
    if (_ffResumeTimer !== null) {
        if (!_ffAcc?.fg || !_ffAcc.spatial) return;
        _ffCancelScheduledLoop();
    }
    gameLoop();
}
function gameLoop() {
    if (_ffResumeTimer !== null && _tickDebt >= TICK_MS) return;   
    
    if (typeof _origEnforce === 'function') _origEnforce();
    let now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
    if (_loopLast == null) {
        _loopLast = now;
        _tickDebt = 0;
        return;
    }
    let elapsed = now - _loopLast;
    _loopLast = now;
    let _hidden = typeof document !== 'undefined' && document.hidden;

    
    
    if (!state.running || player.dead) {
        _ffCancelScheduledLoop();
        _tickDebt = 0;
        if (_ffAcc && !_hidden) _ffFinishCatchup();
        else {
            _ffAcc = null;
            if (typeof resetCatchupGainItemIndex === 'function') resetCatchupGainItemIndex();
            if (typeof discardCatchupAutoSort === 'function') discardCatchupAutoSort();
            _ffProgressHide();
        }
        _ffErrorStreak = 0;
        state.ff = false;
        state.ffSmall = false;
        state.inTick = false;
        if (typeof takeCatchupSaveRequest === 'function') takeCatchupSaveRequest();
        return;
    }

    const field = window.GiranCombat?.field;
    
    if (!_hidden && !_ffAcc && !state.ff && _tickDebt < TICK_MS && field &&
        !mapState.current.startsWith('town_') && !window.__afkOfflineNow?.() && !field.ready()) return;
    if (!Number.isFinite(elapsed) || elapsed < 0) elapsed = 0;
    _tickDebt += _hidden ? elapsed : Math.min(elapsed, FF_MAX_ELAPSED_MS);   
    if (typeof window.__afkFgCarryTake === 'function') _tickDebt += window.__afkFgCarryTake();    
    if (_tickDebt < TICK_MS) {
        if (!_hidden && _ffAcc) _ffFinishCatchup();
        return;
    }

    
    if (_tickDebt >= TICK_MS * 2 && typeof mapState !== 'undefined' && mapState && /^town_/.test(mapState.current || '') && !_ffAcc) _tickDebt = TICK_MS;
    let owed = Math.floor(_tickDebt / TICK_MS);
    const spatialDebt=!_hidden && field?.map===mapState.current && !window.__afkOfflineNow?.() && window.__giranForegroundDebt?.(owed);
    let _fg = owed > 1 && !_hidden && (!_ffAcc || _ffAcc.fg) && typeof window.__afkFgLag === 'function' && !!window.__afkFgLag(owed);    
    if (owed <= 1 && !_hidden && !_ffAcc) {   
        _tickDebt -= TICK_MS;
        state.inTick = true;
        try { tick(); } finally { state.inTick = false; settleDeadMobs(); }
        flushTickRender();
        return;
    }

    
    
    
    if (!_ffAcc) {
        if (typeof resetCatchupGainItemIndex === 'function') resetCatchupGainItemIndex();
        _ffAcc = { t0: Date.now(), ticks: 0, gold: (player.gold || 0), invStart: _fg ? null : _ffInventoryCounts(), spatial:spatialDebt };
        if (_fg) _ffAcc.fg = true; else try { if (typeof _vfxClearAll === 'function') _vfxClearAll(); } catch (e) {}   
    }
    if(_hidden)_ffAcc.spatial=false;
    
    if (!_fg && !_hidden && !_ffAcc.progressPrimed && (_ffAcc.ticks * TICK_MS + _tickDebt) >= FF_PROGRESS_MIN_MS) {
        _ffAcc.progressPrimed = true;
        _ffProgressUpdate(_ffAcc, _tickDebt);
        _ffScheduleNext();
        return;
    }
    
    if (typeof resetCatchupGainItemIndex === 'function') resetCatchupGainItemIndex();   
    state.ff = true;
    state.ffSmall = false;   
    let ran = 0, budget0 = now;
    let _burstMax = _fg ? owed - 1 : owed;    
    
    
    const pacedTicks = _fg && spatialDebt ? Math.min(_burstMax, 8, Math.ceil(elapsed / TICK_MS)) : 0;
    try {
        while (ran < _burstMax && ran < FF_HARD_CAP) {
            let tickError = null;
            state.inTick = true;
            try {
                tick();
            } catch (e) {
                tickError = e;
            } finally {
                state.inTick = false;
                try { settleDeadMobs(); } catch (e) { if (!tickError) tickError = e; }
                ran++;   
            }
            if (tickError) {
                _ffErrorStreak++;
                _ffAcc.failed = true;
                try { console.error('[catchup] tick failed', tickError); } catch (e) {}
                break;
            }
            if (player.dead) break;   
            _ffErrorStreak = 0;
            if ((ran & 3) === 0) {
                let t = (typeof performance !== 'undefined' ? performance.now() : Date.now());
                if (ran >= pacedTicks && t - budget0 >= FF_BUDGET_MS) break;
            }
        }
    } finally {
        _tickDebt = Math.max(0, _tickDebt - ran * TICK_MS);
        _ffAcc.ticks += ran;
        if (_ffErrorStreak >= FF_ERROR_STREAK_MAX) {
            _tickDebt = 0;
            _ffAcc.aborted = true;
        }
        state.ff = false;
        state.ffSmall = false;
    }
    if (player.dead) _tickDebt = 0;   
    if (!_hidden) _ffProgressUpdate(_ffAcc, _tickDebt);
    if (_fg && !_hidden && !_ffAcc.failed && !_ffAcc.aborted && !player.dead && state.running && typeof window.__afkFgShow === 'function' && window.__afkFgShow()) {    
        let _live = _tickDebt >= TICK_MS, _rest = _live ? _tickDebt - TICK_MS : _tickDebt, _carry = _rest - (_rest % TICK_MS);
        if (_carry > 0) { _tickDebt -= _carry; window.__afkFgCarryPut(_carry); }
        if (_live) { _tickDebt -= TICK_MS; state.inTick = true; try { tick(); _ffAcc.ticks++; } finally { state.inTick = false; settleDeadMobs(); } }
        _ffFinishCatchup();
        return;
    }
    if (_tickDebt < TICK_MS) {   
        if (!_hidden) _ffFinishCatchup();   
    } else {
        _ffScheduleNext();   
    }
}

function _ffFinishCatchup() {
    let _acc = _ffAcc;
    if (!_acc) { flushTickRender(); return; }
    let _longCatchup = _acc.ticks >= 30 && !_acc.fg;    
    let _deferredSave = typeof takeCatchupSaveRequest === 'function' && takeCatchupSaveRequest();
    try { if (typeof flushCatchupAutoSort === 'function') flushCatchupAutoSort(); } catch (e) {}
    if (_longCatchup) {   
        try { renderMobs(); updateUI(); renderTabs(true); } catch (e) {}
    } else {
        flushTickRender();
    }
    let _needsSave = _longCatchup || _deferredSave || _acc.failed;
    let _saveOk = false;
    if (_needsSave) {
        try { _saveOk = saveGame() === true; } catch (e) {}
    }
    
    if (_longCatchup) {
        try {
            let _gd = (player.gold || 0) - _acc.gold;
            let _sec = Math.round(_acc.ticks / 10);
            let _dur = _sec >= 60 ? Math.floor(_sec / 60) + ' 分 ' + (_sec % 60) + ' 秒' : _sec + ' 秒';
            logSys('<span class="text-cyan-300 font-bold">⏩ 掛機補跑完成：</span>已補上 ' + _dur + ' 的進度' + (_gd > 0 ? ('，金幣 +' + _gd.toLocaleString()) : '') + '。');
            
            let _gains = [];
            let _invAfter = _ffInventoryCounts();
            new Set([...Object.keys(_acc.invStart || {}), ...Object.keys(_invAfter)]).forEach(id => {
                let n = (_invAfter[id] || 0) - ((_acc.invStart || {})[id] || 0);
                if (n > 0 && DB.items[id]) _gains.push({ id: id, n: n });
            });
            if (_gains.length) {
                logSys(`<span class="sys-item-gain">掛機期間獲得：` + _gains
                    .map(g => `<span class="${getItemColor({ id: g.id, en: 0 })} font-bold">${DB.items[g.id].n} ×${g.n}</span>`)
                    .join('、') + `</span>`);
            }
        } catch (e) {}
    }
    if (_acc.aborted && typeof logSys === 'function') {
        logSys('<span class="text-red-400 font-bold">補跑連續發生錯誤，已停止剩餘補跑，避免進度卡在重複補跑；請重新整理後確認。</span>');
    }
    _ffAcc = null;
    if (typeof resetCatchupGainItemIndex === 'function') resetCatchupGainItemIndex();
    _ffErrorStreak = 0;
    _ffProgressHide();
}

const FF_BUDGET_MS = 80;
const FF_YIELD_MS = 8;
const FF_HARD_CAP = 6000;
const FF_MAX_ELAPSED_MS = 300000;
const FF_ERROR_STREAK_MAX = 3;
const FF_PROGRESS_MIN_MS = 3000;
let _ffAcc = null;   
let _ffErrorStreak = 0;
let _ffResumeTimer = null;
let _ffProgressEl = null;

function _ffProgressEnsure() {
    if (typeof document === 'undefined' || !document.body) return null;
    if (_ffProgressEl && _ffProgressEl.isConnected) return _ffProgressEl;
    if (!document.getElementById('ff-progress-style')) {
        let style = document.createElement('style');
        style.id = 'ff-progress-style';
        style.textContent = `
            @keyframes ffProgressSpin { to { transform: rotate(360deg); } }
            #ff-progress-indicator { position:fixed; left:50%; bottom:max(18px, env(safe-area-inset-bottom)); z-index:90; width:min(360px, calc(100vw - 28px)); transform:translate(-50%, 12px); opacity:0; pointer-events:none; transition:opacity .16s ease, transform .16s ease; padding:10px 12px; border:1px solid rgba(180,140,62,.72); border-radius:6px; color:#f5e7bd; background:rgba(20,18,24,.94); box-shadow:0 6px 22px rgba(0,0,0,.5); font-size:14px; }
            #ff-progress-indicator.is-visible { opacity:1; transform:translate(-50%, 0); }
            #ff-progress-indicator .ff-progress-head { display:flex; align-items:center; gap:9px; min-width:0; }
            #ff-progress-indicator .ff-progress-spinner { width:16px; height:16px; flex:0 0 16px; border:2px solid rgba(245,231,189,.28); border-top-color:#e5bd63; border-radius:50%; animation:ffProgressSpin .75s linear infinite; }
            #ff-progress-indicator .ff-progress-title { flex:1 1 auto; min-width:0; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; font-weight:700; }
            #ff-progress-indicator .ff-progress-percent { flex:0 0 auto; color:#f8d477; font-variant-numeric:tabular-nums; font-weight:700; }
            #ff-progress-indicator .ff-progress-track { height:5px; margin-top:8px; overflow:hidden; border-radius:3px; background:#34303a; }
            #ff-progress-indicator .ff-progress-fill { height:100%; width:0; border-radius:inherit; background:linear-gradient(90deg, #9b6e27, #e4bd62); transition:width .12s linear; }
            @media (prefers-reduced-motion: reduce) { #ff-progress-indicator, #ff-progress-indicator .ff-progress-fill { transition:none; } #ff-progress-indicator .ff-progress-spinner { animation:none; } }
        `;
        document.head.appendChild(style);
    }
    let el = document.createElement('div');
    el.id = 'ff-progress-indicator';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-atomic', 'true');
    el.innerHTML = '<div class="ff-progress-head"><span class="ff-progress-spinner" aria-hidden="true"></span><span class="ff-progress-title">補跑中</span><span class="ff-progress-percent">0%</span></div><div class="ff-progress-track"><div class="ff-progress-fill"></div></div>';
    document.body.appendChild(el);
    _ffProgressEl = el;
    return el;
}

function _ffProgressDuration(ms) {
    let seconds = Math.max(0, Math.ceil((Number(ms) || 0) / 1000));
    if (seconds >= 60) return Math.floor(seconds / 60) + ' 分 ' + (seconds % 60) + ' 秒';
    return seconds + ' 秒';
}

function _ffProgressUpdate(acc, remainingMs) {
    if (!acc || typeof document === 'undefined' || document.hidden) return;
    let doneMs = Math.max(0, Number(acc.ticks) || 0) * TICK_MS;
    let remainMs = Math.max(0, Math.floor((Number(remainingMs) || 0) / TICK_MS) * TICK_MS);
    let totalMs = doneMs + remainMs;
    if (totalMs < FF_PROGRESS_MIN_MS) { _ffProgressHide(); return; }
    let el = _ffProgressEnsure();
    if (!el) return;
    let percent = remainMs < TICK_MS ? 100 : Math.max(1, Math.min(99, Math.floor(doneMs * 100 / Math.max(TICK_MS, totalMs))));
    let title = el.querySelector('.ff-progress-title');
    let pct = el.querySelector('.ff-progress-percent');
    let fill = el.querySelector('.ff-progress-fill');
    if (title) title.textContent = remainMs >= TICK_MS ? '補跑中，剩餘 ' + _ffProgressDuration(remainMs) : '補跑完成，正在整理收益';
    if (pct) pct.textContent = percent + '%';
    if (fill) fill.style.width = percent + '%';
    el.classList.add('is-visible');
}

function _ffProgressHide() {
    if (_ffProgressEl) _ffProgressEl.classList.remove('is-visible');
}

function _ffScheduleNext() {
    if (_ffResumeTimer !== null || _tickDebt < TICK_MS || !state || !state.running || !player || player.dead) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    _ffResumeTimer = setTimeout(function () {
        _ffResumeTimer = null;
        if (_tickDebt >= TICK_MS && state && state.running && player && !player.dead) gameLoop();
    }, FF_YIELD_MS);
}
function _ffCancelScheduledLoop() {
    if (_ffResumeTimer !== null) clearTimeout(_ffResumeTimer);
    _ffResumeTimer = null;
}

function resetCatchupForRoleSwitch() {
    _ffCancelScheduledLoop();
    _ffAcc = null;
    _ffErrorStreak = 0;
    if (typeof resetCatchupGainItemIndex === 'function') resetCatchupGainItemIndex();
    if (typeof discardCatchupAutoSort === 'function') discardCatchupAutoSort();
    _ffProgressHide();
    if (typeof state !== 'undefined' && state) {
        state.ff = false;
        state.ffSmall = false;
        state.inTick = false;
    }
}
function _ffInventoryCounts() {
    let counts = {};
    try { (player.inv || []).forEach(i => { counts[i.id] = (counts[i.id] || 0) + (Number(i.cnt) || 0); }); } catch (e) {}
    return counts;
}


function _ffExpProgress() {
    let lv = Math.max(1, Math.min(100, Math.floor(Number(player.lv) || 1)));
    let total = Math.max(0, Number(player.exp) || 0);
    if (typeof getExpReq !== 'function') return total;
    for (let n = 1; n < lv; n++) { let r = Number(getExpReq(n)); if (Number.isFinite(r) && r > 0) total += r; }
    return total;
}
function _ffAllyProgress(a) {
    let lv = Math.max(1, Math.min(100, Math.floor(Number(a.lv) || 1)));
    let total = Math.max(0, Number(a.exp) || 0);
    if (typeof getExpReq !== 'function') return total;
    for (let n = 1; n < lv; n++) { let r = Number(getExpReq(n)); if (Number.isFinite(r) && r > 0) total += r; }
    return total;
}
function _ffPetProgressSum() {
    if (typeof petsOutList !== 'function' || typeof petExpReq !== 'function') return 0;
    let sum = 0;
    try {
        petsOutList().forEach(p => {
            let t = Math.max(0, Number(p.exp) || 0);
            for (let n = 1; n < (p.lv || 1); n++) { let r = Number(petExpReq(n)); if (Number.isFinite(r) && r > 0) t += r; }
            sum += t;
        });
    } catch (e) {}
    return sum;
}

function inAbsBarrier() { return !!(player.buffs && player.buffs.sk_abs_barrier > 0); }


let _uiDirty = false, _mobsDirty = false;
let worldRenderDepth=0;
function batchWorldRender(fn,...args) {
    worldRenderDepth++;
    try { return fn(...args); }
    finally {
        worldRenderDepth--;
        if (!worldRenderDepth && !state.inTick && (_mobsDirty || _uiDirty)) flushTickRender();
    }
}
function updateUI() { if (worldRenderDepth || state.inTick || (typeof catchupActive === 'function' && catchupActive())) { _uiDirty = true; return; } _uiDirty = false; _updateUIImpl(); }
function renderMobs() {
    if (state.inTick || (typeof catchupActive === 'function' && catchupActive())) { _mobsDirty=true; return; }
    if (worldRenderDepth) {
        
        
        if (!state.ff && !_mobPointerDown) {
            for (const mob of mapState.mobs) if (mob) _captureMobHit(mob);
        }
        _mobsDirty=true;return;
    }
    _mobsDirty=false;_renderMobsImpl();
}
function flushTickRender() { if (worldRenderDepth || (typeof catchupActive === 'function' && catchupActive())) return; if (_uiDirty) { _uiDirty = false; _updateUIImpl(); } if (_mobsDirty) { _mobsDirty = false; _renderMobsImpl(); } }

let _hoverMobUid = null, _mobPointerDown = false, _mobRebuildPending = false;
function _applyHoverName() {   
    let ml = document.getElementById('mob-list'); if (!ml) return;
    ml.querySelectorAll('.mob-target').forEach(c => c.classList.toggle('name-show', !!_hoverMobUid && c.getAttribute('data-uid') === _hoverMobUid));
}
function _initMobListGuard() {   
    let ml = document.getElementById('mob-list'); if (!ml || ml._guardInit) return;
    ml._guardInit = true;
    ml.addEventListener('pointerdown', () => { _mobPointerDown = true; });
    ml.addEventListener('mouseover', e => {   
        let inImg = e.target.closest && e.target.closest('.mob-img-wrap');
        let card = e.target.closest && e.target.closest('.mob-target');
        let uid = (card && inImg) ? card.getAttribute('data-uid') : null;
        if (uid !== _hoverMobUid) { _hoverMobUid = uid; _applyHoverName(); }
    });
    ml.addEventListener('mouseleave', () => { if (_hoverMobUid !== null) { _hoverMobUid = null; _applyHoverName(); } });   
    ml.addEventListener('click', e => {   
        let card = e.target.closest && e.target.closest('.mob-target');
        if (!card) return;
        let uid = card.getAttribute('data-uid');
        if (!uid) return;   
        let idx = mapState.mobs.findIndex(m => m && String(m.uid) === String(uid) && !m._dead);
        if (idx >= 0) {
            if (window.GiranRoam) GiranRoam.choose(mapState.mobs[idx]);
            else if (idx !== mapState.targetIdx) setTarget(idx);
        }
    });
    let release = () => { if (!_mobPointerDown) return; _mobPointerDown = false; if (_mobRebuildPending) { _mobRebuildPending = false; setTimeout(() => _renderMobsImpl(), 0); } };   
    document.addEventListener('pointerup', release);
    document.addEventListener('pointercancel', release);
}


function playerAttackIntervalTicks(includeTemporarySlow, rawTicks) {
    let aspd = (player && player.d) ? Number(player.d.aspd) : 0.1;
    if (!Number.isFinite(aspd) || aspd <= 0) aspd = 0.1;
    let ticks = rawTicks ? aspd * 10 : Math.max(1, aspd * 10);
    if (includeTemporarySlow !== false && player.statuses && player.statuses.slowAtk > 0) ticks *= 2;
    return ticks;
}


function playerExtraHitCount(rawTicks) {
    if (!(rawTicks > 0) || rawTicks > 0.5 + 1e-9) return 0;
    return Math.max(0, Math.min(9, Math.floor(1 / rawTicks + 1e-6) - 1));
}
function playerExtraPlainHits(n, offhand) {   
    for (let k = 0; k < n; k++) {
        let t = getTarget();
        if (!t || !(t.curHp > 0) || t._dead) return;
        if (t.er && roll(1, 100) <= t.er) continue;
        let inst = offhand ? player.eq.offwpn : player.eq.wpn;
        let wpn = inst ? DB.items[inst.id] : null;
        if (offhand && !wpn) return;
        let arrow = null;
        if (wpn && wpn.isBow) { arrow = (player.eq.arrow && player.eq.arrow.cnt > 0) ? DB.items[player.eq.arrow.id] : null; if (!arrow) return; }
        let large = t.s === 'L';
        let dice = wpn ? (large ? wpn.dmgL : wpn.dmgS) : 2;
        if (arrow) dice = large ? (wpn.dmgL + (arrow.dmgL || 0)) : (wpn.dmgS + (arrow.dmgS || 0));
        let d = player.d, mc = d.meleeCrit, rc = d.rangedCrit, res;
        try { d.meleeCrit = 0; d.rangedCrit = 0; res = __nativePhysDmg(dice, t, wpn, arrow, false, true, false, false, offhand ? inst : null, false, true); }
        finally { d.meleeCrit = mc; d.rangedCrit = rc; }
        if (!res || !res.hit) continue;
        let dmg = res.dmg;
        if (window.AFK_CARD_COMBAT) dmg = window.AFK_CARD_COMBAT.damage(player, t, dmg, { nativeRefund: null, kind: window.AFK_CARD_COMBAT.physicalKind(player) });
        t.curHp -= dmg;
        if (t.curHp <= 0) { let i = mapState.mobs.findIndex(x => x && x.uid === t.uid); if (i !== -1) killMob(i); return; }
    }
}


function playerOffhandIntervalTicks(includeTemporarySlow, rawTicks) {
    if (!player || !player.eq || !player.eq.offwpn) return 0;
    let aspd = (player.d) ? Number(player.d.aspdOff) : 0;
    if (!Number.isFinite(aspd) || aspd <= 0) return 0;
    let ticks = rawTicks ? aspd * 10 : Math.max(1, aspd * 10);
    if (includeTemporarySlow !== false && player.statuses && player.statuses.slowAtk > 0) ticks *= 2;   
    return ticks;
}

function applyPlayerHitstun() {
    if (!state || state._pStunCycle || player.dead) return;
    let hs = (player.d && player.d.hitstun) || 0;
    if (hs <= 0) return;
    state.pDmgTick = (state.pDmgTick || 0) - hs;   
    state._pStunCycle = true;
}

function maybeSpawnMobs() {
        if (window.GiranRoam?.owns()) return;
        let isPureBossMap = !KING_ROOMS[mapState.current] && (PURE_BOSS_MAPS.includes(mapState.current) || window.GiranBossRooms?.singleSlot(mapState.current,DB.maps[mapState.current]));
        if(!mapState.spawnAt) mapState.spawnAt = [null, null, null, null, null];
        let nowT = state.ticks;
        if(KING_ROOMS[mapState.current] && state._kbRespawnAt != null) {
            
            if(nowT >= state._kbRespawnAt) { state._kbRespawnAt = null; kbRoomRespawn(); }
        } else if(KING_ROOMS[mapState.current] && KING_ROOMS[mapState.current].dual) {
            
            if(state._kbVictory !== true && !mapState.mobs.some(m => m && m.boss)) state._kbVictory = true;
        } else {
            const instanceSlots=window.GiranRoam?.instanceSlots()||0;
            const slotCount=instanceSlots||(backSlotsActive()?5:3);
            let budget=instanceSlots?Math.min(8,slotCount-mapState.mobs.filter(m=>m&&!m._dead&&m.curHp>0).length):Infinity;
            for(let i=0; i<slotCount; i++) {
                if(budget<=0)break;
                if(mapState.mobs[i]) { mapState.spawnAt[i] = null; continue; } 
                if(isPureBossMap && i !== 1) continue;                          
                let delay;
                if(isPureBossMap) {
                    delay = 50;                                                 
                } else if(KING_ROOMS[mapState.current]) {
                    delay = 50;                                                 
                } else if(mapState.current === 'antharas_lair') {
                    delay = 50;                                                 
                } else {
                    
                    
                    
                    
                    
                    
                    let _mv = playerMoveDelayMultiplier();
                    if (player.buffs.sk_sunlight > 0) _mv *= 0.8;                     
                    if (sherineWorldActive() && !isSiegeArea(mapState.current)) _mv *= 0.8;   
                    delay = Math.max(5, Math.round(50 * _mv));                       
                    if (typeof window.__afkSpawnDelayAdj === 'function') delay = window.__afkSpawnDelayAdj(delay);    
                    if (isSiegeArea(mapState.current) && typeof npcClanSiegeRespawnMultiplier === 'function') {
                        delay = Math.max(1, Math.round(delay * npcClanSiegeRespawnMultiplier()));
                    }
                }
                if(mapState.spawnAt[i] == null) mapState.spawnAt[i] = nowT + delay; 
                if(nowT >= mapState.spawnAt[i]) {
                    
                    if(isPureBossMap && i === 1 && typeof SANCT_RESPAWN_COST !== 'undefined' && SANCT_RESPAWN_COST[mapState.current]) {
                        if(mapState._sanctBossSpawned) { if(!sanctBossRespawnCharge()) { mapState.spawnAt[i] = null; break; } }   
                        else mapState._sanctBossSpawned = true;                                                                   
                    }
                    spawnMob(i); mapState.spawnAt[i] = null;
                    if(mapState.mobs[i])budget--;
                }
            }
        }
    }
function tick() {
    if(!state.running || player.dead) return;
    if(player.giranHunt&&state.ticks%10===0&&window.GiranHunt?.step()){
        state.ticks++;return;
    }
    state.ticks++; if(window.AFK_CARD_COMBAT)window.AFK_CARD_COMBAT.tick();  
    if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.tick();  
    
    
    let _giltasWandExpired = [];
    let _tickExpireFields = ['_giltasWandFuryUntil', '_golemMrDebuffUntil', '_fangFuryUntil', '_spellbladeUntil', '_eyePetrifyUntil'];   
    _tickExpireFields.forEach(f => {
        if (player[f] && state.ticks >= player[f]) { player[f] = 0; if (!_giltasWandExpired.includes(player)) _giltasWandExpired.push(player); }
        if (player.allies && player.allies.length) player.allies.forEach(a => { if (a && a[f] && state.ticks >= a[f]) { a[f] = 0; if (!_giltasWandExpired.includes(a)) _giltasWandExpired.push(a); } });
    });
    if (_giltasWandExpired.length) {
        if (_giltasWandExpired.includes(player)) calcStats();
        _giltasWandExpired.forEach(a => { if (a !== player && typeof _allyLevelRecompute === 'function') _allyLevelRecompute(a); });
    }
    _combatSrc = null;   
    _dpsAllyTurn = false; let _dpsPlayerSnap = _dpsSnap();   
    for(let k in player.manualCd) if(player.manualCd[k] > 0) player.manualCd[k]--;
    
    let canAct = true;
    for(let k in player.statuses) {
        if (player.statuses[k] > 0 && k !== 'poisonDmg' && k !== 'poisonTick' && k !== 'burnDmg' && k !== 'burnTick' && k !== 'scaldDmg' && k !== 'scaldTick' && k !== 'bleedDmg' && k !== 'bleedTick' && k !== 'armorBreakPct') {   
            player.statuses[k]--; if(player.statuses[k]===0&&window.AFK_RELIC_DEFENSE_BRIDGE) window.AFK_RELIC_DEFENSE_BRIDGE.statusEnded(player,k,'natural');  
            if(k === 'cleave' && player.statuses.cleave === 0) calcStats();   
            if(k === 'evilAura' && player.statuses.evilAura === 0) calcStats();   
            if(k === 'stun' || k === 'freeze' || k === 'stone' || k === 'paralyze' || k === 'sleep') canAct = false;
        }
    }
    if (inAbsBarrier()) canAct = false;   

    if (!inAbsBarrier()) {   
        let _hpIv = Math.max(30, 160 - 10 * ((player.d && player.d.hpRegenFaster) || 0));   
        if (player.buffs && (player.buffs.sk_heal_energy_storm || 0) > 0) _hpIv = Math.min(_hpIv, (DB.skills.sk_heal_energy_storm && DB.skills.sk_heal_energy_storm.hpRegenIv) || 30);   
        let _mpIv = wisMpRegenIntervalTicks((player.d && player.d.wis) || 0);
        let _hpDue = (state.ticks % _hpIv === 0), _mpDue = (state.ticks % _mpIv === 0);
        if (_hpDue) _regenHP();
        if (_mpDue) _regenMP();
        if ((_hpDue || _mpDue) && typeof updateUI === 'function') updateUI();
    }
    if (state.ticks % 50 === 0 && player._hardSkinPool != null && player._hardSkinPool < 20) player._hardSkinPool++;   
    if (player._crushFuryUntil && state.ticks >= player._crushFuryUntil) { player._crushFuryUntil = 0; calcStats(); }   
    if (state.ticks % 10 === 0) {
        siegeTick();   
        pvpPostKillWhisperTick();   
    }
    if (state.ticks % 100 === 0) { try { refreshPandoraMarket(false); } catch (e) {} }   
    if (state._junkSellAt == null) state._junkSellAt = state.ticks + JUNK_AUTOSELL_TICKS;   
    if (state.ticks >= state._junkSellAt) { try { if (typeof autoSellJunk === 'function' && (!player || player.autoSellOn !== false)) autoSellJunk(); } catch (e) {} state._junkSellAt = state.ticks + JUNK_AUTOSELL_TICKS; }   
    
    if(player.statuses.poison > 0 && state.ticks % player.statuses.poisonTick === 0 && !inAbsBarrier()) {
        let _pdmg = player.statuses.poisonDmg;
        if (player.buffs && player.buffs.sk_dark_poisonres > 0) _pdmg = Math.max(1, Math.floor(_pdmg / 2));   
        if (player.d && player.d.poisonHealMult > 0) {
            
            if (window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.enabled()) {
                const before = player.hp, rd = window.AFK_RELIC_RUNTIME.incoming(player,_pdmg,null,{kind:'dot',dotKind:'poison',direct:false});
                player.hp -= rd; window.AFK_RELIC_RUNTIME.afterIncoming(player,rd,null);
                const gained = Math.max(0,player.hp-before);
                if(gained>0)logCombat('毒液化身汲取毒素，恢復 '+gained+' 點HP。','player');
                if(player.hp<=0){killPlayer();return;}
            } else {
                let _pheal = Math.max(1,Math.floor(_pdmg*player.d.poisonHealMult));
                player.hp = Math.min(player.mhp,player.hp-_pdmg+_pheal);
                logCombat('毒液化身汲取毒素：受到劇毒傷害 '+_pdmg+' 點，恢復 '+_pheal+' 點HP。','player');
            }  
            updateUI();
        } else {
            { let rd=_pdmg; if (window.AFK_RELIC_RUNTIME) rd=window.AFK_RELIC_RUNTIME.incoming(player,rd,null,{kind:'dot',dotKind:'poison',direct:false}); player.hp-=rd; if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.afterIncoming(player,rd,null); }  
            if (typeof dotMpRefundTo === 'function') dotMpRefundTo(player, _pdmg);   
            logCombat(`你受到劇毒傷害 ${_pdmg} 點。`, 'enemy');
            if(player.hp <= 0) { killPlayer(); return; }
            updateUI();
        }
    }
    if(player.statuses.burn > 0 && state.ticks % player.statuses.burnTick === 0 && !inAbsBarrier()) {
        { let rd=player.statuses.burnDmg; if (window.AFK_RELIC_RUNTIME) rd=window.AFK_RELIC_RUNTIME.incoming(player,rd,null,{kind:'dot',dotKind:'burn',direct:false}); player.hp-=rd; if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.afterIncoming(player,rd,null); }  
        if (typeof dotMpRefundTo === 'function') dotMpRefundTo(player, player.statuses.burnDmg);   
        logCombat(`你受到灼燒傷害 ${player.statuses.burnDmg} 點。`, 'enemy');
        if(player.hp <= 0) { killPlayer(); return; }
        updateUI();
    }
    if(player.statuses.scald > 0 && state.ticks % player.statuses.scaldTick === 0 && !inAbsBarrier()) {
        { let rd=player.statuses.scaldDmg; if (window.AFK_RELIC_RUNTIME) rd=window.AFK_RELIC_RUNTIME.incoming(player,rd,null,{kind:'dot',dotKind:'scald',direct:false}); player.hp-=rd; if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.afterIncoming(player,rd,null); }  
        if (typeof dotMpRefundTo === 'function') dotMpRefundTo(player, player.statuses.scaldDmg);   
        logCombat(`你受到燙傷傷害 ${player.statuses.scaldDmg} 點。`, 'enemy');
        if(player.hp <= 0) { killPlayer(); return; }
        updateUI();
    }
    if(player.statuses.bleed > 0 && state.ticks % player.statuses.bleedTick === 0 && !inAbsBarrier()) {
        { let rd=player.statuses.bleedDmg; if (window.AFK_RELIC_RUNTIME) rd=window.AFK_RELIC_RUNTIME.incoming(player,rd,null,{kind:'dot',dotKind:'bleed',direct:false}); player.hp-=rd; if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.afterIncoming(player,rd,null); }  
        if (typeof dotMpRefundTo === 'function') dotMpRefundTo(player, player.statuses.bleedDmg);   
        logCombat(`你受到出血傷害 ${player.statuses.bleedDmg} 點。`, 'enemy');
        if(player.hp <= 0) { killPlayer(); return; }
        updateUI();
    }

    
    if (player.buffs) for (let _ssid of STORM_BUFF_SKILLS) { let _ssk = DB.skills[_ssid]; if (player.buffs[_ssid] > 0 && _ssk && state.ticks % (_ssk.stormInterval || 40) === 0) stormBuffTick(_ssk); }

    let alerts = [];
    if(player.statuses.stun > 0) alerts.push("暈眩中");
    if(player.statuses.freeze > 0) alerts.push("冰凍中");
    if(player.statuses.stone > 0) alerts.push("石化中");
    if(player.statuses.paralyze > 0) alerts.push("麻痺中");
    if(player.statuses.bind > 0) alerts.push(isRangedArmed(player) ? "束縛中（遠距離不受影響）" : "束縛中（無法一般攻擊）");   
    if(player.statuses.silence > 0) alerts.push("沉默中");
    if(player.statuses.magicseal > 0) alerts.push("魔法封印中");
    if(player.statuses.poison > 0) alerts.push("中毒");
    if(player.statuses.burn > 0) alerts.push("灼燒");
    if(player.statuses.scald > 0) alerts.push("燙傷");
    if(player.statuses.bleed > 0) alerts.push("出血");
    if(player.statuses.sleep > 0) alerts.push("沉睡中");
    if(player.statuses.weaken > 0) alerts.push("弱化");
    if(player.statuses.disease > 0) alerts.push("疾病");
    if(player.statuses.blind > 0) alerts.push("目盲");
    if(player.statuses.potionFrost > 0) alerts.push("藥水霜化");
    if(player.statuses.foulWater > 0) alerts.push("汙濁之水");   
    if(!state.ff) {
        document.getElementById('status-alerts').innerText = alerts.length > 0 ? "[" + alerts.join(", ") + "]" : "";
        document.getElementById('status-alerts').className = alerts.length > 0 ? "text-red-400 text-sm font-bold anim-flash" : "text-sm font-normal";
        renderStatusEffects(); 
    }
    
    
    if(player.cds.atkSk > 0) player.cds.atkSk--;
    if(player.cds.healSk > 0) player.cds.healSk--;
    if(player.cds.healSkillCds) for (let _hk in player.cds.healSkillCds) { if (player.cds.healSkillCds[_hk] > 0) player.cds.healSkillCds[_hk]--; }
    if((player.cds.purifySk || 0) > 0) player.cds.purifySk--;   
    if((player.cds.convertSk || 0) > 0) player.cds.convertSk--;   
    if((player.cds.castLock || 0) > 0) player.cds.castLock--;   
    if(canAct) autoCastSpells();   

    if(state.ticks % 10 === 0) {
        if(player.cds.pot > 0) player.cds.pot--;   
        if(player.reviveScrollCd > 0) player.reviveScrollCd--;   
        if(player.magicShieldCd > 0) player.magicShieldCd--;     
        
        
        
        let _buffEnded = false;
        for(let k in player.buffs) {
            if(player.buffs[k] > 0) {
                player.buffs[k]--;
                if(player.buffs[k] <= 0) {
                    player.buffs[k] = 0;
                    _buffEnded = true;
                    let buffName = DB.skills[k] ? DB.skills[k].n
                        : ((typeof PET_LURES !== 'undefined' && PET_LURES[k]) ? PET_LURES[k].n : (BUFF_NAMES[k] || k));
                    logSys(`狀態 [${buffName}] 結束了。`);
                }
            }
        }
        if(player._waterVitalCd > 0) player._waterVitalCd--;   
        if(_buffEnded) calcStats();   
        window.GiranPartyEffects?.sync(player);
        if(canAct) autoActions();   
    }

    
    
    { maybeSpawnMobs(); }
    
    
    if(canAct) {
        let _rawAtkTicks = playerAttackIntervalTicks(true, true);
        let aspdTicks = Math.max(1, Number(_rawAtkTicks) || 1);
        let attackProgress = Number(state.pDmgTick);
        if (!Number.isFinite(attackProgress)) attackProgress = 0;
        let previousInterval = Number(state._pAtkIntervalTicks);
        
        if (attackProgress > 0 && Number.isFinite(previousInterval) && previousInterval > 0 && previousInterval !== aspdTicks) {
            attackProgress = Math.min(1, attackProgress / previousInterval) * aspdTicks;
        }
        state._pAtkIntervalTicks = aspdTicks;
        state.pDmgTick = attackProgress + 1;
        if(state.pDmgTick >= aspdTicks) {
            if (!bindSelfBlocked(player)) { playerAttack(); let _xh = playerExtraHitCount(_rawAtkTicks); if (_xh > 0 && !player.dead) playerExtraPlainHits(_xh); }   
            state.pDmgTick = Math.max(0, state.pDmgTick - aspdTicks);   
            state._pStunCycle = false;   
        }

        
        
        let _rawOffTicks = playerOffhandIntervalTicks(true, true);
        let offTicks = _rawOffTicks > 0 ? Math.max(1, _rawOffTicks) : 0;
        if (offTicks > 0) {
            let offProgress = Number(state.pOffDmgTick);
            if (!Number.isFinite(offProgress)) offProgress = 0;
            let prevOff = Number(state._pOffAtkIntervalTicks);
            if (offProgress > 0 && Number.isFinite(prevOff) && prevOff > 0 && prevOff !== offTicks) {
                offProgress = Math.min(1, offProgress / prevOff) * offTicks;   
            }
            state._pOffAtkIntervalTicks = offTicks;
            state.pOffDmgTick = offProgress + 1;
            if (state.pOffDmgTick >= offTicks) {
                let _ot = getTarget();   
                if (_ot && !bindSelfBlocked(player)) { dualWieldOffhandAttack(_ot); let _xo = playerExtraHitCount(_rawOffTicks); if (_xo > 0 && !player.dead) playerExtraPlainHits(_xo, true); }   
                state.pOffDmgTick = Math.max(0, state.pOffDmgTick - offTicks);
            }
        } else { state.pOffDmgTick = 0; state._pOffAtkIntervalTicks = 0; }   
    }
    
    { let _pd = _dpsDealt(_dpsPlayerSnap); if (_pd > 0) _dps.player += _pd; }   
    if (typeof threatCommitDiff === 'function') threatCommitDiff(_dpsPlayerSnap, player);   
    for(let i=0; i<mapState.mobs.length; i++) {   
        let m = mapState.mobs[i];
        if(!m) continue;
        if(m._hasteTicks > 0) { m._hasteTicks--; if(m._hasteTicks <= 0 && m._baseAtkSpd !== undefined) { m.atkSpd = m._baseAtkSpd; m._baseAtkSpd = undefined; } }  

        
        if (m.beh === '被動' && m.curHp === m.hp) continue;

        
        if (m._delayTicks > 0) {
            m._delayTicks--;
            continue; 
        }

        
        if (m.transformTo && m.curHp > 0 && !m._dead && m.curHp < m.hp * (m.transformHpPct || 0.5)) { doMobTransform(i); continue; }

        
        if (processMobStatusTick(m, i)) continue;
        
        if (m.boss && !m.siegeEnemy && !m._noBossRegen && m.race !== '建築' && state.ticks % 50 === 0 && m.curHp > 0 && m.curHp < m.hp) {    
            let recentPhysicalHit = m._lastPhysicalHitTick != null && state.ticks - m._lastPhysicalHitTick <= 50;
            let regenPct = recentPhysicalHit ? 0.005 : 0.025;
            if (m.st && (m.st.muddywater || 0) > 0) regenPct *= 0.5;   
            m.curHp = Math.min(m.hp, m.curHp + Math.max(1, Math.floor(m.hp * regenPct)));
            if (!state.ff) renderMobs();
        }
        
        if (m.regenHp && state.ticks % (m.regenEvery || 10) === 0 && m.curHp > 0 && m.curHp < m.hp) {
            m.curHp = Math.min(m.hp, m.curHp + m.regenHp);
            if (!state.ff) renderMobs();
        }
        
        if (m.hardSkinMax > 0 && state.ticks % 100 === 0 && m.hardSkin < m.hardSkinMax) {
            m.hardSkin = Math.min(m.hardSkinMax, m.hardSkin + Math.max(1, Math.ceil(m.hardSkinMax * 0.03)));
        }
        
        if (mobActDisabled(m)) continue;
        
        
        if(!m.boss && isInvisible() && m.curHp === m.hp) continue;
        
        
        if(m.n === "史巴托" && (player.buffs.sk_reveal > 0 || player.buffs.sk_helm_str2 > 0) && m.curHp === m.hp) continue;

        
        if (m.wild && m.race === '血盟' && m.curHp > 0) {
            if (m.curHp < m.hp * 0.2) {
                if (m._tpCd === undefined) m._tpCd = 30;
                if (--m._tpCd <= 0) {
                    m._tpCd = 30;
                    if (Math.random() < 0.1) {
                        logCombat(`<span class="${getMobColor(m.lv)}">${m.n}</span> 施放 傳送術，脫離了戰鬥（未被擊殺，你沒有獲得經驗值、金錢與掉落物）。`, 'enemy');
                        mapState.mobs[i] = null;
                        if (mapState.spawnAt) mapState.spawnAt[i] = null;   
                        if (mapState.targetIdx === i) mapState.targetIdx = -1;
                        if (!state.ff) renderMobs();
                        continue;
                    }
                }
            } else {
                m._tpCd = 30;   
            }
        }

        
        if (m.noAttack) continue;
        if(m._atkCd === undefined) m._atkCd = Math.max(1, Math.floor(m.atkSpd * 10));
        m._atkCd--;
        

        let slowAdd = (m.st && m.st.slow > 0) ? 10 : 0; 
        if(m._atkCd <= 0) {
            _dpsReactWrap(() => enemyAttackChooseVictim(m, i));   
            m._atkCd = Math.max(1, Math.floor(m.atkSpd * 10)) + slowAdd; if(window.AFK_RELIC_RUNTIME) m._atkCd=Math.ceil(m._atkCd/(1-Math.min(.9,window.AFK_RELIC_RUNTIME.statusValue(m,'attackSlow'))));  
            m._bluntDelayed = false;   
        }

        if(player.dead) break;
        if(m.curHp <= 0) continue;   
        if(m.st && (m.st.vacuum > 0 || m.st.magicseal > 0)) continue; 
        if(!m._magCd) m._magCd = {};
        
        if (m.boss && Array.isArray(m.dmg)) {
            m._magCd._wave = (m._magCd._wave === undefined ? 150 : m._magCd._wave) - 1;
            if (m._magCd._wave <= 0) {
                m._magCd._wave = 150;
                let _we = ['fire','water','wind','earth'].includes(m.e) ? m.e : null;
                let _wsk = { skn: '王者震盪', dmg: [m.dmg[0], Math.max(1, Math.round(m.dmg[1] * 1.2))], db: Math.round((m.db || 0) * 1.2), alwaysHit: true };
                if (_we) _wsk.ele = _we;
                if (!player.dead) _dpsReactWrap(() => castMobMagic(m, _wsk));
                if (player.dead) break;
                if (m.curHp <= 0) continue;
            }
        }
        
        
        let _magBest = (m._pvpDuelFoe && typeof pvpDuelBestSpellKey === 'function') ? pvpDuelBestSpellKey(m) : null;
        let _magKeys = ['mag','mag2','mag3','mag4','mag5'];
        if (_magBest) _magKeys = [_magBest].concat(_magKeys.filter(k => k !== _magBest));   
        _dpsReactWrap(() => _magKeys.forEach(mk => {   
            if(!m[mk]) return;
            if(m[mk].reqAlign != null && pvpClampAlignment(m._pvpAlignment || 0) < m[mk].reqAlign) return;   
            
            if(m[mk].chance !== undefined) {
                 if(m._magCd[mk] === undefined) m._magCd[mk] = m[mk].cd;
                 m._magCd[mk]--;
                 if(m._magCd[mk] <= 0) {
                     m._magCd[mk] = m[mk].cd;
                     if(mk === _magBest || Math.random() <= m[mk].chance) {   
                         if(!player.dead) castMobMagic(m, m[mk]);   
                     }
                 }
            } else {
                 if(m._magCd[mk] === undefined) m._magCd[mk] = m[mk].cd;
                 m._magCd[mk]--;
                 if(m._magCd[mk] <= 0) {
                     m._magCd[mk] = m[mk].cd;
                     if(!player.dead) castMobMagic(m, m[mk]);   
                 }
            }
        }));
        if(player.dead) break;
    }

    if(!player.dead) { let _auraSnap = _dpsSnap(); try { relicAuraTick(); } catch(e){} let _auraDealt = _dpsDealt(_auraSnap); if(_auraDealt > 0) _dps.player += _auraDealt; }   
    if(!player.dead) { _combatSrc = 'summon'; let _dpsSumSnap = _dpsSnap(); summonTick(player.summon, () => { player.summon = null; }); summonTick(player.charmed, () => { player.charmed = null; }); if (typeof summonV2Tick === 'function') { try { summonV2Tick(); } catch (e) {} }     if (typeof castleGuardTick === 'function') { try { castleGuardTick(); } catch (e) {} }     if(player.cls === 'illusion') { cubeTick(); illuSummonTick(); } { let _sd = _dpsDealt(_dpsSumSnap); if (_sd > 0) _dps.summon += _sd; }     _combatSrc = 'mercenary'; alliesTick(); _combatSrc = null; }   
    if(!player.dead) pledgeBlessTick();   
    





    if(player.hots && !player.dead) {   
        let _hotAllies = GiranPartyView.combatAllies().filter(a => a && !a._downed && (a.curHp || 0) > 0);
        for(let _hsk in player.hots) {
            let _h = player.hots[_hsk];
            if(--_h.cd <= 0) {
                _h.cd = _h.interval;
                let heal = _h.healDice
                    ? Math.max(1, Math.floor((rollDice(_h.healDice[0], _h.healDice[1]) + (_h.healBase || 0)) * _h.spCoef * (_h.healMult || 1)))
                    : Math.max(1, Math.floor((roll(_h.valDice[0], _h.valDice[1]) + (_h.magicDmg || 0)) * (_h.healMult || 1)));   
                if (typeof window.__afkGdHealMult === 'function') heal = Math.max(1, Math.floor(heal * window.__afkGdHealMult()));    
                player.hp = Math.min(player.mhp, player.hp + heal);   
                _hotAllies.forEach(a => { a.curHp = Math.min(a.mhp || 1, (a.curHp || 0) + heal); });   
                try { if (typeof petsOutList === 'function') petsOutList().forEach(p => { if (p && !p._downed && (p.hp || 0) > 0) p.hp = Math.min(p.mhp || 1, (p.hp || 0) + heal); }); } catch (e) {}   
                try { if (typeof summonV2List === 'function') summonV2List().forEach(s => { if (s && !s._downed && (s.hp || 0) > 0) s.hp = Math.min(s.mhp || 1, (s.hp || 0) + heal); }); } catch (e) {}   
                try { if (typeof mercSummonList === 'function') mercSummonList().forEach(s => { if (s && !s._downed && (s.hp || 0) > 0) s.hp = Math.min(s.mhp || 1, (s.hp || 0) + heal); }); } catch (e) {}   
                try { if (typeof guardAliveList === 'function') guardAliveList().forEach(g => { if (g && !g._downed && (g.hp || 0) > 0) g.hp = Math.min(g.mhp || 1, (g.hp || 0) + heal); }); } catch (e) {}   
                _h.ticksLeft--;
                logCombat(`${_h.skName} 為全隊回復了 ${heal} 點 HP。${_h.msg || ''}`, 'heal');
                if(_h.ticksLeft <= 0) { delete player.hots[_hsk]; logCombat(`${_h.skName} 的持續回復效果結束。`, 'heal'); }
                else updateUI();
            }
        }
    }
    

    
    if (typeof petsTick === 'function') { _combatSrc = 'pet'; try { petsTick(); } catch (e) {} _combatSrc = null; }
}


function hasLoadFreeRegen() {
    if(!player.buffs) return false;
    for(let _sid in player.buffs) {
        if(player.buffs[_sid] > 0 && DB.skills[_sid] && DB.skills[_sid].loadFreeRegen) return true;
    }
    return false;
}


function _regenHP() {
    if(!state.running || player.dead) return;
    let _loadFreeRegen = hasLoadFreeRegen();
    if(player.hp < player.mhp && !(player.buffs.sk_berserk > 0) && (_loadFreeRegen || (player.d.loadTier||0) < 1)) {
        let baseHpRegen = player.d.hpRegenMax > 0 ? roll(1, player.d.hpRegenMax) : 0;
        
        let totalHpRegen = Number(baseHpRegen) + Number(player.d.hpR || 0);
        if (window.AFK_RELIC_COMPANIONS) totalHpRegen=window.AFK_RELIC_COMPANIONS.regenAmount(player,totalHpRegen,'hp');
        if (totalHpRegen > 0)   {
            player.hp = Math.min(player.mhp, player.hp + totalHpRegen);
        }
    }
}
function _regenMP() {
    if(!state.running || player.dead) return;
    let _loadFreeRegen = hasLoadFreeRegen();
    if(player.mp < player.mmp && (_loadFreeRegen || (player.d.loadTier||0) < 1)) {
        
        let totalMpRegen = Number(player.d.mpR || 0);
        if (player.d.lowMpRegenBonus && player.mp < player.mmp * 0.15) totalMpRegen += player.d.lowMpRegenBonus;   
        if (window.AFK_RELIC_COMPANIONS) totalMpRegen=window.AFK_RELIC_COMPANIONS.regenAmount(player,totalMpRegen,'mp');
        if (totalMpRegen > 0)   {
            player.mp = Math.min(player.mmp, player.mp + totalMpRegen);
        }
    }
}




const KING_ROOMS = {
    king_baranka_room:  { boss: 'de_king_baranka', minion: 'de_train_hellhound', name: '魔獸軍王之室' },
    law_king_room:      { boss: 'de_king_laia',    minion: 'de_lab_mage',        name: '法令軍王之室' },
    necro_king_room:    { boss: 'de_king_heruby',  minion: 'de_necro_warlock',   name: '冥法軍王之室' },
    assassin_king_room: { boss: 'de_king_slayer',  minion: 'de_gate_soldier',    name: '暗殺軍王之室' },
    
    thebes_temple:      { dual: true, bosses: ['thebes_horus', 'thebes_anubis'], key: 'item_thebes_altar_key', name: '底比斯歐西里斯祭壇' },
    
    tikal_altar:        { dual: true, bosses: ['tikal_boss_m', 'tikal_boss_f'], key: 'item_tikal_altar_key', name: '提卡爾 庫庫爾坎祭壇' }
};
const PURE_BOSS_MAPS = ['antaras_lair', 'fafurion_lair', 'valakas_lair', 'king_baranka_room', 'law_king_room', 'necro_king_room', 'assassin_king_room', 'thebes_temple', 'tikal_altar', 'cursed_dark_elf_sanctuary', 'collapsed_elder_council_hall'];   

const SANCT_RESPAWN_COST = { cursed_dark_elf_sanctuary: 'item_dk_book', collapsed_elder_council_hall: 'item_giltas_seal' };

function sanctBossRespawnCharge() {
    let cost = SANCT_RESPAWN_COST[mapState.current];
    if(!cost) return true;
    let d0 = DB.items[cost];
    let bossName = (mapState.current === 'collapsed_elder_council_hall') ? '冥皇丹特斯' : '吉爾塔斯';
    let ci = player.inv.findIndex(x => x && x.id === cost && (x.cnt || 1) >= 1);
    if(ci < 0) {   
        logSys(`<span class="text-amber-300">你身上已沒有 ${d0 ? d0.n : cost} 可再獻祭——${bossName} 的封印之力將你逐出了此地。</span>`);
        if(typeof setMapSelectors === 'function' && typeof getLastTown === 'function') setMapSelectors(getLastTown());
        if(typeof changeMap === 'function') changeMap(true);
        return false;
    }
    let it = player.inv[ci];
    if((it.cnt || 1) > 1) it.cnt -= 1; else player.inv.splice(ci, 1);
    logSys(`<span class="text-cyan-300">你獻祭了 1 個 ${d0 ? d0.n : cost}，${bossName} 再度降臨……</span>`);
    try { renderTabs(true); saveGame(); } catch(e){}
    return true;
}
const BOSS_BIG_MAPS = ['antaras_lair', 'fafurion_lair', 'valakas_lair'];   



function backSlotsActive() {
    let kingRoom = KING_ROOMS[mapState.current];
    return mapState.current === 'rift_battle'
        || !!(kingRoom && !kingRoom.dual)
        || !PURE_BOSS_MAPS.includes(mapState.current);
}


function applySiegeEnemyScaling(mob) {
    let L = Math.max(1, player.lv);
    let s = mob.siege || {};
    if (s.fixed) {                                  
        mob.lv = 1;
        mob.hp = s.hpPerLv ? s.hpPerLv * L : s.hp; mob.curHp = mob.hp;   
        mob.ac = s.ac; mob.mr = s.mr;
        mob.exp = 0; mob.goldMin = 0; mob.goldMax = 0;
        if (s.dr) mob.dr = s.dr;
        return;
    }
    mob.lv = L;
    mob.hp = (s.hpC || 10) * L; mob.curHp = mob.hp;
    mob.ac = (s.acBase !== undefined ? s.acBase : -10) - Math.floor(L / (s.acDiv || 4));
    mob.mr = (s.mrBase || 0) + Math.floor(L / (s.mrDiv || 5));
    mob.exp = 30 * L;                               
    mob.goldMin = 0; mob.goldMax = 0;               
    mob.dmg = [1, s.dmgSides || 10];
    mob.db = s.dbHalf ? Math.floor(L / 2) : L;      
    mob.hit = (s.hitBase || 0) + Math.floor(L / 2); 
    mob.atkSpd = s.atkSpd || 0.67;
    
    mob.regenHp = (L >= 50) ? 60 : 40;
    mob.regenEvery = 20;
    if (s.er) mob.er = s.er;
}



const TROLL_CLASS_BY_AVATAR = { "王子": "troll_royal", "公主": "troll_royal", "男騎士": "troll_knight", "女騎士": "troll_knight", "男妖精": "troll_elf", "女妖精": "troll_elf", "男法師": "troll_mage", "女法師": "troll_mage", "男黑暗妖精": "troll_dark", "女黑暗妖精": "troll_dark", "男幻術士": "troll_illusion", "女幻術士": "troll_illusion", "男龍騎士": "troll_dragon", "女龍騎士": "troll_dragon", "男戰士": "troll_warrior", "女戰士": "troll_warrior" };

const TROLL_TEMPLATE2_CHANCE = 0.3;
const TROLL_CLASS_TEMPLATE2 = { troll_royal: "troll2_royal", troll_knight: "troll2_knight", troll_elf: "troll2_elf", troll_mage: "troll2_mage", troll_dark: "troll2_dark", troll_dragon: "troll2_dragon", troll_illusion: "troll2_illusion", troll_warrior: "troll2_warrior" };
function trollPickClassMob(avatar) {
    let base = TROLL_CLASS_BY_AVATAR[avatar] || "troll_warrior";
    return (Math.random() < TROLL_TEMPLATE2_CHANCE && TROLL_CLASS_TEMPLATE2[base] && DB.mobs[TROLL_CLASS_TEMPLATE2[base]]) ? TROLL_CLASS_TEMPLATE2[base] : base;
}
const PVP_ALIGN_MIN = -32767;
const PVP_ALIGN_MAX = 32767;
const PVP_ALIGN_EVIL = -1000;
const PVP_ALIGN_JUSTICE = 1000;
const PVP_REVENGE_COST = 100000;
const PVP_REVENGE_MAX = 20;
const PVP_WILD_CHANCE = 0.01;
const PVP_KILL_WHISPER_LIFE_MS = 60 * 60 * 1000;
const PVP_KILL_WHISPER_INTERVAL_MS = 10 * 60 * 1000;
const PVP_KILL_WHISPER_CHANCE = 0.20;
const PVP_KILL_WHISPER_REVENGE_CHANCE = 0.50;
const PVP_KILL_WHISPER_REVENGE_MAX = 3;
const PVP_KILL_WHISPER_RECORD_MAX = 20;
const PVP_AVATARS = Object.keys(TROLL_CLASS_BY_AVATAR);
const PVP_NAME_HEAD = ['煞氣ㄟ', '最愛', '闇の', '破滅', '終焉', '霸氣', '覺醒', '無敵', '爆裂', '狂氣', '孤高', '夜月', '紅名', '藍名', '天堂', '亞丁', '奇岩', '海音', '肯特', '風木', '沉默', '法書', '祝武', '祝防', '掛網', '回卷', '勇水', '白水'];
const PVP_NAME_CORE = ['刀神', '法皇', '妖弓', '黑妖', '龍騎', '戰王', '王子', '公主', '盟主', '騎士', '補師', '歐洲人', '倉庫王', '紅水仔', '打寶哥', '奇岩王', '海音霸主', '肯特劍魂', '風木狂人', '傲塔住民', '古魯丁路霸', '說島老手'];
const PVP_NAME_TAIL = ['前輩', '之夢', '公主', '王子', '大人', 'さま', '先輩', '總長', '煞星', '魔王', '本尊', '分身', '不回卷', '專殺掛機', '只打紅人', '單挑啦', '包場中', '撿骨人', '補刀王', '掉寶王', '盟倉守護者', '安定值零'];
const PVP_NAME_SHORT = PVP_NAME_HEAD.concat(PVP_NAME_TAIL).filter((name, index, list) => name.length === 2 && list.indexOf(name) === index);
const PVP_NAME_WRAPPERS = [
    ['Oo', 'oO'], ['oO', 'Oo'], ['O0', '0O'], ['Xx', 'xX'], ['xX', 'Xx'], ['Xxx', 'xxX'],
    ['卍', '卍'], ['乂', '乂'], ['一', '一'], ['丨', '丨'], ['灬', '灬'], ['丶', '丶'],
    ['メ', 'メ'], ['ミ', 'ミ'], ['彡', '彡'], ['艸', '艸'], ['ㄨ', 'ㄨ'], ['★', '★'],
    ['☆', '☆'], ['◆', '◆'], ['◇', '◇'], ['煞氣a', 'a煞氣'], ['可愛a', 'a可愛'],
    ['霸氣a', 'a霸氣'], ['最愛a', 'a最愛'], ['闇夜a', 'a闇夜'], ['神之', '之神'],
    ['惡魔a', 'a惡魔'], ['天使a', 'a天使'], ['戀愛a', 'a戀愛']
];
function pvpClampAlignment(v) {
    v = Math.round(Number(v) || 0);
    return Math.max(PVP_ALIGN_MIN, Math.min(PVP_ALIGN_MAX, v));
}
function _pvpNormalizeKillWhisperRecord(raw) {
    if (!raw || !raw.n) return null;
    let whisperSeq = Math.max(0, Math.floor(Number(raw.whisperSeq) || 0));
    let revengeCount = Math.max(0, Math.min(PVP_KILL_WHISPER_REVENGE_MAX, Math.floor(Number(raw.revengeCount) || 0)));
    return {
        n: String(raw.n).slice(0, 24),
        avatar: TROLL_CLASS_BY_AVATAR[raw.avatar] ? raw.avatar : '男戰士',
        alignmentValue: pvpClampAlignment(raw.alignmentValue),
        levelOffset: Number.isFinite(Number(raw.levelOffset)) ? Math.max(-10, Math.min(10, Math.round(Number(raw.levelOffset)))) : undefined,
        clanId: raw.clanId == null ? null : String(raw.clanId).slice(0, 64),
        revengeCount: revengeCount,
        awaitingRevenge: revengeCount < PVP_KILL_WHISPER_REVENGE_MAX && !!raw.awaitingRevenge,
        expiresAt: Math.max(0, Math.floor(Number(raw.expiresAt) || 0)),
        nextCheckAt: Math.max(0, Math.floor(Number(raw.nextCheckAt) || 0)),
        whisperSeq: whisperSeq,
        repliedSeq: Math.max(0, Math.min(whisperSeq, Math.floor(Number(raw.repliedSeq) || 0))),
        updatedAt: Math.max(0, Math.floor(Number(raw.updatedAt) || 0))
    };
}



const PVP_ALIGN_LOCK_MAX = 200;   
function pvpAlignLockAll() {
    if (!player.pvpAlignLock || typeof player.pvpAlignLock !== 'object' || Array.isArray(player.pvpAlignLock)) player.pvpAlignLock = {};
    return player.pvpAlignLock;
}



function pvpAlignLockFrozen(rec) {
    if (!rec || !rec.c) return false;
    try {
        if (typeof npcClanWarIds !== 'function') return false;
        return npcClanWarIds(player).indexOf(rec.c) >= 0;
    } catch (e) { return false; }
}
function pvpAlignmentInUse(name) {
    if (!player || !player.cls || !name) return false;
    let key = String(name).slice(0, 24);
    let same = rec => rec && String(rec.n || '').slice(0, 24) === key;
    if (Array.isArray(player.trollPlayers) && player.trollPlayers.some(same)) return true;
    if (Array.isArray(player.pvpRevengeList) && player.pvpRevengeList.some(same)) return true;
    if (Array.isArray(player.socialNpcContacts) && player.socialNpcContacts.some(same)) return true;
    let now = Date.now();
    return Array.isArray(player.pvpKillWhispers) && player.pvpKillWhispers.some(rec =>
        same(rec) && (!!rec.awaitingRevenge || Math.max(0, Number(rec.expiresAt) || 0) > now)
    );
}
function pvpLockAlignment(name, align, clanId) {
    if (!player || !player.cls || !name) return pvpClampAlignment(align);
    let all = pvpAlignLockAll(), key = String(name).slice(0, 24);
    if (all[key]) {
        if (clanId) all[key].c = String(clanId).slice(0, 64);
        all[key].t = Date.now();
        return pvpClampAlignment(all[key].v);
    }
    let keys = Object.keys(all);
    if (keys.length >= PVP_ALIGN_LOCK_MAX) {
        keys.sort((a, b) => (Number(all[a] && all[a].t) || 0) - (Number(all[b] && all[b].t) || 0));
        for (let i = 0, left = keys.length; i < keys.length && left >= PVP_ALIGN_LOCK_MAX; i++) {
            if (!pvpAlignLockFrozen(all[keys[i]]) && !pvpAlignmentInUse(keys[i])) { delete all[keys[i]]; left--; }
        }
    }
    all[key] = { v: pvpClampAlignment(align), t: Date.now(), c: clanId ? String(clanId).slice(0, 64) : null };
    return all[key].v;
}
function pvpSetNpcAlignment(name, align, clanId) {
    if (!player || !player.cls || !name) return pvpClampAlignment(align);
    let key = String(name).slice(0, 24);
    let value = pvpClampAlignment(align);
    let all = pvpAlignLockAll();
    let old = all[key];
    let resolvedClanId = clanId ? String(clanId).slice(0, 64) : (old && old.c ? old.c : null);
    all[key] = { v:value, t:Date.now(), c:resolvedClanId };
    let sync = rec => {
        if (!rec || String(rec.n || '').slice(0, 24) !== key) return;
        rec.alignmentValue = value;
        if (resolvedClanId && !rec.clanId) rec.clanId = resolvedClanId;
    };
    if (Array.isArray(player.trollPlayers)) player.trollPlayers.forEach(sync);
    if (Array.isArray(player.pvpRevengeList)) player.pvpRevengeList.forEach(sync);
    if (Array.isArray(player.socialNpcContacts)) player.socialNpcContacts.forEach(sync);
    if (Array.isArray(player.pvpKillWhispers)) player.pvpKillWhispers.forEach(sync);
    try {
        if (typeof mapState !== 'undefined' && mapState && Array.isArray(mapState.mobs)) {
            mapState.mobs.forEach(mob => {
                if (mob && mob.trollPlayer && String(mob.n || '').slice(0, 24) === key) mob._pvpAlignment = value;
            });
        }
    } catch (e) {}
    try {
        if (typeof _wcNpcs !== 'undefined' && _wcNpcs) {
            Object.keys(_wcNpcs).forEach(id => {
                let npc = _wcNpcs[id];
                if (npc && String(npc.name || '').slice(0, 24) === key) npc.alignmentValue = value;
            });
        }
    } catch (e) {}
    try { if (typeof npcClanUpdateMemberAlignment === 'function') npcClanUpdateMemberAlignment(key, value, player); } catch (e) {}
    try { if (typeof pandoraUpdateWandererAlignment === 'function') pandoraUpdateWandererAlignment(key, value); } catch (e) {}
    return value;
}
function pvpLockedAlignment(name, fallback) {
    if (!player || !player.cls || !name) return pvpClampAlignment(fallback);
    let rec = pvpAlignLockAll()[String(name).slice(0, 24)];
    return rec ? pvpClampAlignment(rec.v) : pvpClampAlignment(fallback);
}
function pvpIsAlignLocked(name) {
    if (!player || !player.cls || !name) return false;
    return !!pvpAlignLockAll()[String(name).slice(0, 24)];
}
function pvpReleaseAlignLock(name) {
    if (!player || !player.cls || !name) return false;
    let all = pvpAlignLockAll(), key = String(name).slice(0, 24), rec = all[key];
    if (!rec || pvpAlignLockFrozen(rec) || pvpAlignmentInUse(key)) return false;
    delete all[key];
    return true;
}


let _pvpEnsMemo = null;
function pvpEnsureState() {
    if (!player || !player.cls) return;
    {
        const m = _pvpEnsMemo, tk = (typeof state !== 'undefined' && state && Number(state.ticks)) || 0;
        if (m && m.p === player && tk >= m.t && tk - m.t < 10 && player.pvpRevengeList === m.rev && player.socialNpcContacts === m.soc && player.pvpKillWhispers === m.wh && player.pvpOn !== undefined) return;
    }
    player.alignmentValue = pvpClampAlignment(player.alignmentValue);
    {   
        let all = pvpAlignLockAll();
        for (let k in all) {
            let r = all[k];
            if (!r || typeof r !== 'object' || !Number.isFinite(Number(r.v))) { delete all[k]; continue; }
            r.v = pvpClampAlignment(r.v);
            r.t = Number(r.t) || Date.now();
            r.c = r.c == null ? null : String(r.c).slice(0, 64);
        }
    }
    if (player.pvpOn === undefined) player.pvpOn = false;
    if (typeof npcClanWarActive === 'function' && npcClanWarActive(player)) player.pvpOn = true;
    if (!Array.isArray(player.pvpRevengeList)) player.pvpRevengeList = [];
    player.pvpRevengeList = player.pvpRevengeList.filter(r => r && r.n).slice(0, PVP_REVENGE_MAX).map(r => ({
        n: String(r.n).slice(0, 24),
        avatar: TROLL_CLASS_BY_AVATAR[r.avatar] ? r.avatar : '男戰士',
        alignmentValue: pvpClampAlignment(r.alignmentValue),
        levelOffset: Number.isFinite(Number(r.levelOffset)) ? Math.max(-10, Math.min(10, Math.round(Number(r.levelOffset)))) : undefined,
        clanId: r.clanId == null ? null : String(r.clanId).slice(0, 64),
        deaths: Math.max(1, Number(r.deaths) || 1),
        t: Number(r.t) || Date.now()
    }));
    player.pvpRevengeList.forEach(rec => {
        rec.alignmentValue = pvpLockAlignment(rec.n, rec.alignmentValue, rec.clanId);
    });
    if (Array.isArray(player.trollPlayers)) player.trollPlayers.forEach(rec => {
        if (rec && rec.n) rec.alignmentValue = pvpLockAlignment(rec.n, rec.alignmentValue, rec.clanId);
    });
    let socialByName = Object.create(null);
    (Array.isArray(player.socialNpcContacts) ? player.socialNpcContacts : []).forEach(raw => {
        if (!raw || !raw.n) return;
        let name = String(raw.n).trim().slice(0, 24);
        if (!name) return;
        let messages = (Array.isArray(raw.privateMessages) ? raw.privateMessages : []).slice(-12).map(entry => ({
            role:entry && entry.role === 'player' ? 'player' : (entry && entry.role === 'system' ? 'system' : 'npc'),
            text:String(entry && entry.text || '').trim().slice(0, 240),
            at:Math.max(0, Math.floor(Number(entry && entry.at) || 0))
        })).filter(entry => entry.text);
        let rec = {
            n:name,
            persona:['helpful', 'veteran', 'sarcastic', 'newbie', 'trader'].includes(raw.persona) ? raw.persona : 'helpful',
            cls:(typeof CLAN_CLASS_NAMES === 'object' && CLAN_CLASS_NAMES[raw.cls]) ? raw.cls : 'knight',
            avatar:TROLL_CLASS_BY_AVATAR[raw.avatar] ? raw.avatar : '男戰士',
            alignmentValue:pvpClampAlignment(raw.alignmentValue),
            levelOffset:Number.isFinite(Number(raw.levelOffset)) ? pvpClampLevelOffset(raw.levelOffset) : 0,
            clanId:raw.clanId == null ? null : String(raw.clanId).slice(0, 64),
            clanName:String(raw.clanName || '').trim().slice(0, 20),
            clanLeader:!!raw.clanLeader,
            blocked:!!raw.blocked,
            privateHatred:Math.max(0, Math.min(100, Math.round(Number(raw.privateHatred) || 0))),
            privateMessages:messages,
            privateImpactTexts:(Array.isArray(raw.privateImpactTexts) ? raw.privateImpactTexts : []).map(s => String(s || '').slice(0, 120)).filter(Boolean).slice(-12),
            privateImpactTimes:(Array.isArray(raw.privateImpactTimes) ? raw.privateImpactTimes : []).map(Number).filter(Number.isFinite).slice(-6),
            lastChatAt:Math.max(0, Math.floor(Number(raw.lastChatAt) || 0))
        };
        if (!socialByName[name] || rec.lastChatAt >= socialByName[name].lastChatAt) socialByName[name] = rec;
    });
    player.socialNpcContacts = Object.keys(socialByName)
        .map(name => socialByName[name])
        .sort((a, b) => b.lastChatAt - a.lastChatAt)
        .slice(0, 20);
    player.socialNpcContacts.forEach(rec => {
        rec.alignmentValue = pvpLockAlignment(rec.n, rec.alignmentValue, rec.clanId);
    });
    let whisperByName = Object.create(null);
    (Array.isArray(player.pvpKillWhispers) ? player.pvpKillWhispers : []).forEach(raw => {
        let rec = _pvpNormalizeKillWhisperRecord(raw);
        if (!rec) return;
        if (!whisperByName[rec.n] || rec.updatedAt >= whisperByName[rec.n].updatedAt) whisperByName[rec.n] = rec;
    });
    player.pvpKillWhispers = Object.keys(whisperByName)
        .map(n => whisperByName[n])
        .sort((a, b) => b.updatedAt - a.updatedAt)
        .slice(0, PVP_KILL_WHISPER_RECORD_MAX);
    player.pvpKillWhispers.forEach(rec => {
        rec.alignmentValue = pvpLockAlignment(rec.n, rec.alignmentValue, rec.clanId);
    });
    _pvpEnsMemo = { p: player, t: (typeof state !== 'undefined' && state && Number(state.ticks)) || 0, rev: player.pvpRevengeList, soc: player.socialNpcContacts, wh: player.pvpKillWhispers };
}
function pvpAlignmentKind(v) {
    v = pvpClampAlignment(v);
    if (v >= PVP_ALIGN_JUSTICE) return 'justice';
    if (v <= PVP_ALIGN_EVIL) return 'evil';
    return 'neutral';
}
function pvpAlignmentLabel(v) {
    let k = pvpAlignmentKind(v);
    return k === 'justice' ? '正義' : (k === 'evil' ? '邪惡' : '中立');
}
function _pvpMix(a, b, t) {
    let ah = parseInt(a.slice(1), 16), bh = parseInt(b.slice(1), 16);
    let ar = (ah >> 16) & 255, ag = (ah >> 8) & 255, ab = ah & 255;
    let br = (bh >> 16) & 255, bg = (bh >> 8) & 255, bb = bh & 255;
    let rr = Math.round(ar + (br - ar) * t), rg = Math.round(ag + (bg - ag) * t), rb = Math.round(ab + (bb - ab) * t);
    return '#' + [rr, rg, rb].map(x => x.toString(16).padStart(2, '0')).join('');
}
function pvpAlignmentColor(v) {
    v = pvpClampAlignment(v);
    if (v >= PVP_ALIGN_JUSTICE) return _pvpMix('#ffffff', '#3b82f6', (v - PVP_ALIGN_JUSTICE) / (PVP_ALIGN_MAX - PVP_ALIGN_JUSTICE));
    if (v <= PVP_ALIGN_EVIL) return _pvpMix('#ffffff', '#ff4d4d', (Math.abs(v) - Math.abs(PVP_ALIGN_EVIL)) / (PVP_ALIGN_MAX - Math.abs(PVP_ALIGN_EVIL)));
    return '#ffffff';
}
function pvpNameStyleByValue(v) {
    let c = pvpAlignmentColor(v);
    return `color:${c}!important;text-shadow:1px 1px 0 #000,-1px 1px 0 #000,1px -1px 0 #000,-1px -1px 0 #000,0 0 5px ${c}!important;`;
}
function pvpNameStyle(m) {
    if (!m || !m.trollPlayer) return '';
    return ` style="${pvpNameStyleByValue(m._pvpAlignment || 0)}"`;
}
function pvpNameHtml(name, align, cls) {
    return `<span class="${cls || 'font-bold'}" style="${pvpNameStyleByValue(align)}">${_trollEncounterEsc(name)}</span>`;
}
function pvpEvilBonus(max) {
    if (!player) return 0;
    return Math.floor((max || 0) * Math.max(0, -pvpClampAlignment(player.alignmentValue)) / Math.abs(PVP_ALIGN_MIN));
}

function pvpIsJustice() {
    if (typeof player === 'undefined' || !player) return false;
    return pvpClampAlignment(player.alignmentValue) >= PVP_ALIGN_JUSTICE;
}



function pvpJusticeHealMultValue(a) {
    a = pvpClampAlignment(a);
    if (a < PVP_ALIGN_JUSTICE) return 1;
    return 1 + 0.2 * (a - PVP_ALIGN_JUSTICE) / (PVP_ALIGN_MAX - PVP_ALIGN_JUSTICE);
}
function pvpJusticeHealMult() {
    if (typeof player === 'undefined' || !player || !player.cls) return 1;
    return pvpJusticeHealMultValue(player.alignmentValue);
}
function pvpChangeAlignment(delta) {
    pvpEnsureState();
    if (!player || !player.cls || !delta) return 0;
    let before = pvpClampAlignment(player.alignmentValue);
    player.alignmentValue = pvpClampAlignment(before + delta);
    if (typeof alliesChangeAlignment === 'function') alliesChangeAlignment(delta);
    return player.alignmentValue - before;
}
function _pvpNameRand(rand) {
    let n = (typeof rand === 'function') ? Number(rand()) : Math.random();
    if (!Number.isFinite(n)) n = Math.random();
    return Math.max(0, Math.min(0.999999999, n));
}
function _pvpNamePick(list, rand) {
    if (!list || !list.length) return '';
    return list[Math.floor(_pvpNameRand(rand) * list.length)];
}
function pvpRandomNameWith(rand) {
    rand = (typeof rand === 'function') ? rand : Math.random;
    let name;
    if (_pvpNameRand(rand) < 0.45) {
        name = _pvpNamePick(PVP_NAME_SHORT, rand);
    } else {
        let h = _pvpNamePick(PVP_NAME_HEAD, rand);
        let c = _pvpNamePick(PVP_NAME_CORE, rand);
        let t = _pvpNamePick(PVP_NAME_TAIL, rand);
        let style = Math.floor(_pvpNameRand(rand) * 4);
        name = style === 0 ? `${h}${c}`
            : style === 1 ? `${c}${t}`
            : style === 2 ? `${h}${c}${t}`
            : `${c}oO${h}`;
    }
    if (_pvpNameRand(rand) < 0.15) {
        let wrapper = _pvpNamePick(PVP_NAME_WRAPPERS, rand);
        name = wrapper[0] + name + wrapper[1];
    }
    return name;
}
function pvpRandomName() {
    return pvpRandomNameWith(Math.random);
}
function pvpRandomAlignment() {
    return pvpClampAlignment(Math.floor(PVP_ALIGN_MIN + Math.random() * (PVP_ALIGN_MAX - PVP_ALIGN_MIN + 1)));
}
function pvpRandomLevelOffset() {
    return Math.floor(Math.random() * 21) - 10;
}
function pvpClampLevelOffset(offset) {
    return Math.max(-10, Math.min(10, Math.round(offset)));
}
function pvpResolveLevelOffset(entry) {
    let offset = Number(entry && entry.levelOffset);
    if (!Number.isFinite(offset)) offset = pvpRandomLevelOffset();
    offset = pvpClampLevelOffset(offset);
    if (entry) entry.levelOffset = offset;
    return offset;
}
function pvpCreateRandomOpponent(onFieldNames, clanOptions) {
    let tries = 0, n = '';
    do { n = pvpRandomName(); tries++; } while (onFieldNames && onFieldNames.includes(n) && tries < 8);
    let entry = {
        n: n,
        avatar: PVP_AVATARS[Math.floor(Math.random() * PVP_AVATARS.length)] || '男戰士',
        alignmentValue: pvpRandomAlignment(),
        levelOffset: pvpRandomLevelOffset(),
        pvpRandom: true
    };
    if (!(clanOptions && clanOptions.skipClanAssign) && typeof npcClanAssignOpponent === 'function') {
        let opts = Object.assign({}, clanOptions || {}, { onFieldNames:onFieldNames || [] });
        entry = npcClanAssignOpponent(entry, opts) || entry;
    }
    if (!(clanOptions && clanOptions.skipClanAssign)) {
        entry.alignmentValue = pvpLockAlignment(entry.n, entry.alignmentValue, entry.clanId);
    }
    return entry;
}
function pvpMarkForChase(entry) {
    if (!entry || !entry.n) return;
    pvpEnsureState();
    if (!Array.isArray(player.trollPlayers)) player.trollPlayers = [];
    let old = player.trollPlayers.find(t => t && t.n === entry.n);
    if (!Number.isFinite(Number(entry.levelOffset)) && old && Number.isFinite(Number(old.levelOffset))) {
        entry.levelOffset = old.levelOffset;
    }
    let clanId = entry.clanId || (old && old.clanId) || null;
    let alignmentValue = pvpLockAlignment(entry.n, entry.alignmentValue, clanId);
    let rec = {
        n: String(entry.n).slice(0, 24),
        avatar: TROLL_CLASS_BY_AVATAR[entry.avatar] ? entry.avatar : '男戰士',
        alignmentValue: alignmentValue,
        levelOffset: pvpResolveLevelOffset(entry),
        clanId: clanId,
        revengeCount: Math.max(0, Math.min(PVP_KILL_WHISPER_REVENGE_MAX, Math.floor(Number(entry.revengeCount) || 0))),
        pvpRevenge: true,
        noExpire: true,
        until: Date.now() + 3650 * 24 * 60 * 60 * 1000
    };
    player.trollPlayers = player.trollPlayers.filter(t => t && t.n !== rec.n);
    player.trollPlayers.push(rec);
}
function pvpOpponentLevel(siegeConfigured, siegeLevel, playerLevel, levelOffset, revengeCount, revengeMax, clanAtWar, groupBattle) {
    let normalizedPlayerLevel = Math.max(1, Math.round(Number(playerLevel) || 1));
    let normalizedRevengeCount = Math.max(0, Math.min(revengeMax, Math.floor(Number(revengeCount) || 0)));
    let baseLevel = siegeConfigured
        ? siegeLevel
        : normalizedPlayerLevel + levelOffset + normalizedRevengeCount * 3;
    return Math.max(1, baseLevel + (clanAtWar ? 5 : 0) + (groupBattle ? 3 : 0));
}
function pvpTrollLevelOverride(entry) {
    let siegeLevel = Number(entry && entry.siegeLevel);
    let siegeConfigured = Number.isFinite(siegeLevel);
    let levelOffset = siegeConfigured ? 0 : pvpResolveLevelOffset(entry);
    return pvpOpponentLevel(
        siegeConfigured,
        siegeLevel,
        Number(player.lv),
        levelOffset,
        Number(entry && entry.revengeCount),
        PVP_KILL_WHISPER_REVENGE_MAX,
        !!(entry && entry.clanAtWar),
        !!(entry && entry._npcClanBattle)
    );
}
function pvpRegisterKillWhisper(mob) {
    if (!mob || !mob.trollPlayer || mob._siegePlayer || !mob.n || !player || !player.cls) return;
    pvpEnsureState();
    let now = Date.now();
    let list = player.pvpKillWhispers || [];
    let rec = list.find(entry => entry && entry.n === mob.n);
    if (!rec) {
        rec = {
            n: String(mob.n).slice(0, 24),
            avatar: '男戰士',
            alignmentValue: 0,
            levelOffset: pvpRandomLevelOffset(),
            revengeCount: 0,
            awaitingRevenge: false,
            expiresAt: 0,
            nextCheckAt: 0,
            whisperSeq: 0,
            repliedSeq: 0,
            updatedAt: now
        };
    }
    rec.avatar = TROLL_CLASS_BY_AVATAR[mob._pvpAvatar] ? mob._pvpAvatar : '男戰士';
    rec.clanId = mob._npcClanId || rec.clanId || null;
    rec.alignmentValue = pvpLockAlignment(mob.n, mob._pvpAlignment || 0, rec.clanId);
    mob._pvpAlignment = rec.alignmentValue;
    if (Number.isFinite(Number(mob._pvpLevelOffset))) rec.levelOffset = pvpResolveLevelOffset({ levelOffset: mob._pvpLevelOffset });
    rec.awaitingRevenge = false;
    rec.repliedSeq = rec.whisperSeq;
    rec.updatedAt = now;
    if (rec.revengeCount >= PVP_KILL_WHISPER_REVENGE_MAX) {
        rec.expiresAt = now;
        rec.nextCheckAt = 0;
    } else {
        rec.expiresAt = now + PVP_KILL_WHISPER_LIFE_MS;
        rec.nextCheckAt = now + PVP_KILL_WHISPER_INTERVAL_MS;
    }
    player.pvpKillWhispers = [rec].concat(list.filter(entry => entry && entry.n !== rec.n)).slice(0, PVP_KILL_WHISPER_RECORD_MAX);
}
function pvpAddRevengeFromMob(mob) {
    if (!mob || !mob.trollPlayer || !mob.n) return;
    pvpEnsureState();
    let clanId = mob._npcClanId || null;
    let align = pvpLockAlignment(mob.n, mob._pvpAlignment || 0, clanId);
    if (pvpClampAlignment(player.alignmentValue) > PVP_ALIGN_EVIL) {
        let evilAlignment = Math.min(align, -12000);
        if (evilAlignment !== align) align = pvpSetNpcAlignment(mob.n, evilAlignment, clanId);
    }
    mob._pvpAlignment = align;
    let avatar = mob._pvpAvatar || '男戰士';
    let list = player.pvpRevengeList || [];
    let old = list.find(r => r && r.n === mob.n);
    if (old) {
        old.avatar = avatar;
        old.alignmentValue = align;
        if (Number.isFinite(Number(mob._pvpLevelOffset))) old.levelOffset = pvpResolveLevelOffset({ levelOffset: mob._pvpLevelOffset });
        old.clanId = clanId || old.clanId || null;
        old.deaths = (old.deaths || 1) + 1;
        old.t = Date.now();
    } else {
        list.unshift({
            n: mob.n,
            avatar: avatar,
            alignmentValue: align,
            levelOffset: Number.isFinite(Number(mob._pvpLevelOffset)) ? pvpResolveLevelOffset({ levelOffset: mob._pvpLevelOffset }) : pvpRandomLevelOffset(),
            clanId: clanId,
            deaths: 1,
            t: Date.now()
        });
    }
    player.pvpRevengeList = list.slice(0, PVP_REVENGE_MAX);
}
function pvpOnPlayerDeath(killers) {
    if (!Array.isArray(killers) || !killers.length) return;
    if (typeof npcClanOnPlayerKilledBy === 'function') npcClanOnPlayerKilledBy(killers);
    killers.forEach(m => pvpAddRevengeFromMob(m));
    try { if (typeof renderPvpTab === 'function') renderPvpTab(); } catch (e) {}
}
function pvpOnKillMob(mob) {
    if (!mob || !player || !player.cls) return;
    pvpEnsureState();
    if (mob.trollPlayer && mob._wcMassTauntBattle && typeof wcMassTauntGroupBattleOnKill === 'function') wcMassTauntGroupBattleOnKill(mob);
    if (mob.trollPlayer && mob._npcClanId && typeof npcClanOnNpcKilled === 'function') npcClanOnNpcKilled(mob);
    if (mob.pledgeEnemy || mob.siegeEnemy || mob.race === '血盟' || (typeof isSiegeArea === 'function' && typeof mapState !== 'undefined' && mapState && isSiegeArea(mapState.current))) return;
    if (mob.trollPlayer) {
        if (typeof npcClanKillIgnoresAlignment === 'function' && npcClanKillIgnoresAlignment(mob)) return;
        let a = pvpClampAlignment(mob._pvpAlignment || 0);
        if (a >= PVP_ALIGN_JUSTICE) pvpChangeAlignment(-10000);
        else if (a > PVP_ALIGN_EVIL) pvpChangeAlignment(-5000);
        pvpRegisterKillWhisper(mob);
        if (player.pvpRevengeList && player.pvpRevengeList.length) {
            let _n0 = player.pvpRevengeList.length;
            player.pvpRevengeList = player.pvpRevengeList.filter(r => r && r.n !== mob.n);
            if (player.pvpRevengeList.length !== _n0) { try { if (typeof renderPvpTab === 'function') renderPvpTab(); } catch (e) {} }   
        }
        return;
    }
    pvpChangeAlignment(1);
    if (typeof npcClanMaybeStartGroupBattle === 'function') npcClanMaybeStartGroupBattle(mob);
}
const TROLL_ENCOUNTER_PLAYER_TAUNTS = [
    '剛剛不是很會喊？出來講啊', '別躲安全區，現在換我找你', '你不是要 PK？我到門口了', '座標不用報，我自己來了', '剛剛嘴很快，手有跟上嗎', '少裝路過，看到你了',
    '你的廣播比掉寶還煩', '不是很嗆？紅水帶夠沒', '你先別飛，打完再說', '來，讓我看看你幾等', '剛剛那句再講一次', '安全區外還這麼大聲嗎',
    '你買裝很派，打架會不會', '別光會洗頻，動手啊', '我傳卷都撕了，你別跑', '今天不清你不回村', '你那張嘴比武器還亮', '補機在嗎？等等別哭',
    '你剛喊價喊很秋嘛', '來單挑，別叫盟友', '你那名字我記住了', '先把祝順拿出來吧', '別急著回卷，先躺一下', '天堂不是只有市場啦',
    '你是不是只會在村裡大聲', '我看你比怪還欠打', '打完再讓你廣播', '來啊，奇岩外面那套拿出來'
];
const TROLL_ENCOUNTER_NPC_TAUNTS = [
    '來啊，補紅水別哭', '你算哪根蔥，也敢找我', '笑死，剛出村就想當英雄', '先看清楚我幾等再嘴', '你這裝備也敢出來巡田水', '不服就貼上來',
    '少廢話，按攻擊啦', '我站著讓你砍三刀啦', '你盟徽看起來很會躺', '打輸不要密我道歉', '有種別按回卷', '你剛剛不是很派？',
    '紅水帶夠沒，等等噴到沒重量', '別叫補機，我怕你丟臉', '我收購只是副業，清人是興趣', '你這命中打得到嗎', '別只會嘴，刀拿穩',
    '來 PK 啊，誰飛誰孬', '你先想好墓碑要寫什麼', '你的勇水喝到膽子上了？', '這區我包了，你旁邊蹲', '笑你不敢貼身', '你那傷害像沒點蠟燭',
    '別演強者了，大家都在看', '我在這等你掉經驗', '你回村路線我都幫你排好了', '打我之前先買保險', '你這套話術我昨天殺過'
];
const PVP_KILL_WHISPER_LINES = [
    '剛剛那場只是你運氣好，有種再遇一次。',
    '撿到一次尾刀就以為自己很強？',
    '我剛才網路延遲，再碰到你就知道。',
    '先別急著得意，我補完紅水就回去。',
    '剛才我沒開變身，重來你就躺。',
    '裝備先別收，我等等親自拿回來。',
    '你那最後一下我記住了。',
    '剛才是我按錯回卷，不然躺的是你。',
    '敢不敢離開安全區再打一場？',
    '你最好祈禱下次先看到我。',
    '剛才旁邊怪太多，別把那場當實力。',
    '笑得很大聲嘛，等等別先飛。',
    '我已經記住你的練功路線了。',
    '贏一場就在頻道裝高手喔？',
    '剛才只是讓你，下次不會了。',
    '紅水買滿了嗎？我可不想你又找理由。',
    '你的名字我先記著，這件事還沒完。',
    '別急著下線，我很快就會找到你。',
    '那一下很痛是不是？等等換你試試。',
    '你以為回村就結束了？想太多。'
];
const PVP_KILL_WHISPER_PLAYER_REPLIES = [
    '躺在地上的人話還這麼多？',
    '先把噴掉的自尊撿回來再密。',
    '要來就來，別只會躲在密語裡。',
    '剛才地板舒服嗎？還想再躺一次？',
    '理由很多，勝負畫面只有一個。',
    '你補多少紅水都補不回那場面子。',
    '別急，我原地等你回來送。',
    '網路延遲會讓你嘴巴變快喔？',
    '下次記得先買回卷，至少跑得掉。',
    '我還以為你下線了，原來在打字。',
    '再來一次也只是多一個趣味結局。',
    '你不是來尋仇，是來補我的擊殺數。',
    '裝備修好了再來，嘴巴不用修。',
    '位置報給你了，敢不敢真的出現？',
    '先練等吧，你現在只適合練嘴。',
    '剛才那場不夠清楚，要不要再示範？',
    '你慢慢找理由，我先繼續打怪。',
    '輸家密語這麼勤，戰鬥倒是挺快結束。'
];
const PVP_KILL_WHISPER_REVENGE_REPLIES = [
    '很好，這句我記住了，你等著。',
    '有種別換圖，我現在就去找你。',
    '嘴硬是吧？等我抓到你就知道。',
    '座標不用報，我自己查得到。',
    '行，紅水帶滿，我馬上回來。',
    '你成功惹到我了，這次別想飛。',
    '先別下線，我的回卷已經撕了。',
    '很好笑嗎？等等換我看你躺。',
    '我最喜歡嘴硬的，等著收密語。',
    '這句算你下的戰帖，我接了。'
];
const PVP_KILL_WHISPER_DISMISS_REPLIES = [
    '算了，跟你浪費時間。',
    '你慢慢得意，我懶得理你。',
    '嘴成這樣也沒比較強，先這樣。',
    '今天先放你一馬，別想太多。',
    '我還有事，沒空陪你打字。',
    '你就繼續在頻道自我安慰吧。',
    '算你會嘴，下次再說。',
    '我去練等了，你慢慢回味。',
    '懶得跟你爭，當你贏兩次。',
    '先不找你，不代表這場算了。'
];
let _pvpKillWhisperMenu = null;
let _pvpKillWhisperMenuHandler = null;
let _pvpKillWhisperChoiceState = null;
function _trollEncounterPick(list) {
    return list[Math.floor(Math.random() * list.length)] || '';
}
function _trollEncounterEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
}
function logTrollEncounterTrashTalk(entry) {
    let name = entry && entry.n ? entry.n : entry;
    if (typeof logWorld !== 'function' || !name) return;
    let align = entry && entry.alignmentValue != null ? pvpClampAlignment(entry.alignmentValue) : 0;
    let nameHtml = pvpNameHtml(name, align, 'font-bold');
    logWorld(`<span class="wander-chat-out"><span class="wander-chat-arrow">-&gt;</span> <span class="wander-chat-target">[${nameHtml}]</span> ${_trollEncounterEsc(_trollEncounterPick(TROLL_ENCOUNTER_PLAYER_TAUNTS))}</span>`);
    logWorld(`<span class="wander-chat-in"><span class="wander-chat-speaker">[${nameHtml}]</span> ${_trollEncounterEsc(_trollEncounterPick(TROLL_ENCOUNTER_NPC_TAUNTS))}</span>`);
}
function logPvpRevengeTrashTalk(entry) {
    if (typeof logWorld !== 'function') return;
    let name = entry && entry.n ? entry.n : entry;
    if (!name) return;
    let align = entry && entry.alignmentValue != null ? pvpClampAlignment(entry.alignmentValue) : 0;
    let nameHtml = pvpNameHtml(name, align, 'font-bold');
    logWorld(`<span class="wander-chat-out"><span class="wander-chat-arrow">-&gt;</span> <span class="wander-chat-target">[${nameHtml}]</span> ${_trollEncounterEsc(_trollEncounterPick(PVP_KILL_WHISPER_PLAYER_REPLIES))}</span>`);
    logWorld(`<span class="wander-chat-in"><span class="wander-chat-speaker">[${nameHtml}]</span> ${_trollEncounterEsc(_trollEncounterPick(PVP_KILL_WHISPER_REVENGE_REPLIES))}</span>`);
}
function _pvpKillWhisperRecord(name) {
    pvpEnsureState();
    return (player.pvpKillWhispers || []).find(rec => rec && rec.n === name) || null;
}
function _pvpKillWhisperArg(name) {
    return encodeURIComponent(String(name || '')).replace(/'/g, '%27');
}
function _pvpKillWhisperTestBuild() {
    return !!(typeof window !== 'undefined' && window.__FB5_TEST_BUILD);
}
function _pvpKillWhisperPickThree() {
    let pool = PVP_KILL_WHISPER_PLAYER_REPLIES.slice();
    for (let i = pool.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    return pool.slice(0, 3);
}
function _pvpKillWhisperLog(rec) {
    if (!rec || typeof logWorld !== 'function') return;
    let arg = _pvpKillWhisperArg(rec.n);
    let name = pvpNameHtml(rec.n, rec.alignmentValue, 'font-bold');
    let line = _trollEncounterPick(PVP_KILL_WHISPER_LINES);
    logWorld(
        `<span class="wander-chat-in"><button type="button" class="pvp-kill-whisper-name" ` +
        `onclick="openPvpKillWhisperMenu(decodeURIComponent('${arg}'),${rec.whisperSeq},event)">[${name}]</button> ` +
        `${_trollEncounterEsc(line)}</span>`
    );
}
function pvpPostKillWhisperTick() {
    if (!player || !player.cls) return;
    pvpEnsureState();
    let now = Date.now();
    let changed = false;
    let list = player.pvpKillWhispers || [];
    let kept = [];
    let expiredNames = [];
    list.forEach(rec => {
        if (!rec) { changed = true; return; }
        if (!rec.awaitingRevenge && rec.expiresAt && now >= rec.expiresAt) {
            expiredNames.push(rec.n);
            changed = true;
            return;
        }
        kept.push(rec);
        if (rec.revengeCount >= PVP_KILL_WHISPER_REVENGE_MAX || rec.awaitingRevenge) return;
        if (!rec.nextCheckAt || now < rec.nextCheckAt || now >= rec.expiresAt) return;
        let dueCount = 1 + Math.floor((now - rec.nextCheckAt) / PVP_KILL_WHISPER_INTERVAL_MS);
        let remainingChecks = Math.max(0, Math.ceil((rec.expiresAt - rec.nextCheckAt) / PVP_KILL_WHISPER_INTERVAL_MS));
        dueCount = Math.min(dueCount, remainingChecks);
        if (dueCount <= 0) return;
        rec.nextCheckAt += dueCount * PVP_KILL_WHISPER_INTERVAL_MS;
        rec.updatedAt = now;
        changed = true;
        let combinedChance = 1 - Math.pow(1 - PVP_KILL_WHISPER_CHANCE, dueCount);
        if (_pvpKillWhisperTestBuild() || Math.random() < combinedChance) {
            rec.whisperSeq += 1;
            _pvpKillWhisperLog(rec);
        }
    });
    if (kept.length !== list.length) {
        player.pvpKillWhispers = kept;
        expiredNames.forEach(name => pvpReleaseAlignLock(name));
    }
    if (changed) {
        try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
    }
}
function _closePvpKillWhisperMenu() {
    if (_pvpKillWhisperMenu && _pvpKillWhisperMenu.parentNode) _pvpKillWhisperMenu.parentNode.removeChild(_pvpKillWhisperMenu);
    _pvpKillWhisperMenu = null;
    _pvpKillWhisperChoiceState = null;
    if (_pvpKillWhisperMenuHandler) {
        try { document.removeEventListener('click', _pvpKillWhisperMenuHandler); } catch (e) {}
        _pvpKillWhisperMenuHandler = null;
    }
}
function _mountPvpKillWhisperMenu(menu, ev) {
    document.body.appendChild(menu);
    let x = ev && Number.isFinite(ev.clientX) ? ev.clientX : Math.round(window.innerWidth / 2);
    let y = ev && Number.isFinite(ev.clientY) ? ev.clientY : Math.round(window.innerHeight / 2);
    let rect = menu.getBoundingClientRect();
    menu.style.left = Math.max(8, Math.min(x, window.innerWidth - rect.width - 8)) + 'px';
    menu.style.top = Math.max(8, Math.min(y + 8, window.innerHeight - rect.height - 8)) + 'px';
    _pvpKillWhisperMenu = menu;
    setTimeout(() => {
        if (_pvpKillWhisperMenu !== menu) return;
        _pvpKillWhisperMenuHandler = e => {
            if (!_pvpKillWhisperMenu || !_pvpKillWhisperMenu.contains(e.target)) _closePvpKillWhisperMenu();
        };
        document.addEventListener('click', _pvpKillWhisperMenuHandler);
    }, 0);
}
function openPvpKillWhisperMenu(name, whisperSeq, ev) {
    if (ev) {
        ev.preventDefault();
        ev.stopPropagation();
    }
    _closePvpKillWhisperMenu();
    let rec = _pvpKillWhisperRecord(name);
    let now = Date.now();
    whisperSeq = Math.max(0, Math.floor(Number(whisperSeq) || 0));
    if (!rec || rec.revengeCount >= PVP_KILL_WHISPER_REVENGE_MAX || rec.awaitingRevenge ||
        now >= rec.expiresAt || rec.whisperSeq !== whisperSeq || rec.repliedSeq >= whisperSeq) {
        if (typeof logSys === 'function') logSys('<span class="text-slate-400">這則密語已無法回覆。</span>');
        return;
    }
    let choices = _pvpKillWhisperPickThree();
    _pvpKillWhisperChoiceState = { name: rec.n, whisperSeq: whisperSeq, choices: choices, createdAt: now };
    let arg = _pvpKillWhisperArg(rec.n);
    let menu = document.createElement('div');
    menu.id = 'pvp-kill-whisper-menu';
    menu.className = 'pvp-kill-whisper-menu';
    menu.innerHTML =
        `<div class="pvp-kill-whisper-heading">選一句回 ${pvpNameHtml(rec.n, rec.alignmentValue, 'font-bold')}</div>` +
        choices.map((line, index) =>
            `<button type="button" onclick="pvpReplyToKillWhisper(decodeURIComponent('${arg}'),${whisperSeq},${index})">${_trollEncounterEsc(line)}</button>`
        ).join('');
    _mountPvpKillWhisperMenu(menu, ev);
}
function pvpReplyToKillWhisper(name, whisperSeq, choiceIndex) {
    let active = _pvpKillWhisperChoiceState;
    let line = active && active.name === name && active.whisperSeq === whisperSeq && Date.now() - active.createdAt < 5 * 60 * 1000
        ? active.choices[Math.max(0, Math.floor(Number(choiceIndex) || 0))]
        : '';
    _closePvpKillWhisperMenu();
    let rec = _pvpKillWhisperRecord(name);
    let now = Date.now();
    if (!line || !rec || rec.revengeCount >= PVP_KILL_WHISPER_REVENGE_MAX || rec.awaitingRevenge ||
        now >= rec.expiresAt || rec.whisperSeq !== whisperSeq || rec.repliedSeq >= whisperSeq) {
        if (typeof logSys === 'function') logSys('<span class="text-slate-400">這則密語已無法回覆。</span>');
        return;
    }
    rec.repliedSeq = whisperSeq;
    rec.updatedAt = now;
    let nameHtml = pvpNameHtml(rec.n, rec.alignmentValue, 'font-bold');
    if (typeof logSys === 'function') {
        logWorld(`<span class="wander-chat-out"><span class="wander-chat-arrow">-&gt;</span> <span class="wander-chat-target">[${nameHtml}]</span> ${_trollEncounterEsc(line)}</span>`);
    }
    let seeksRevenge = _pvpKillWhisperTestBuild() || Math.random() < PVP_KILL_WHISPER_REVENGE_CHANCE;
    if (seeksRevenge) {
        rec.revengeCount = Math.min(PVP_KILL_WHISPER_REVENGE_MAX, rec.revengeCount + 1);
        rec.awaitingRevenge = true;
        rec.expiresAt = now;
        rec.nextCheckAt = 0;
        pvpMarkForChase(rec);
        if (typeof logSys === 'function') {
            logWorld(`<span class="wander-chat-in"><span class="wander-chat-speaker">[${nameHtml}]</span> ${_trollEncounterEsc(_trollEncounterPick(PVP_KILL_WHISPER_REVENGE_REPLIES))}</span>`);
            let last = rec.revengeCount >= PVP_KILL_WHISPER_REVENGE_MAX;
            logSys(`<span class="text-rose-400 font-bold">${last ? '這是對方第 3 次也是最後一次尋仇；之後不再密語。' : '對方再次開始追殺你。'}</span>`);
        }
    } else if (typeof logSys === 'function') {
        logWorld(`<span class="wander-chat-in"><span class="wander-chat-speaker">[${nameHtml}]</span> ${_trollEncounterEsc(_trollEncounterPick(PVP_KILL_WHISPER_DISMISS_REPLIES))}</span>`);
    }
    try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
}




const _TROLL_CURVE_AC_PTS = [[1, -4], [20, -13], [40, -42], [60, -68], [65, -83], [75, -95], [90, -110]];
function _trollCurveGearedAC(L) {
    if (L <= 1) return -4;
    for (let i = 1; i < _TROLL_CURVE_AC_PTS.length; i++) {
        let x1 = _TROLL_CURVE_AC_PTS[i - 1][0], y1 = _TROLL_CURVE_AC_PTS[i - 1][1], x2 = _TROLL_CURVE_AC_PTS[i][0], y2 = _TROLL_CURVE_AC_PTS[i][1];
        if (L <= x2) return y1 + (L - x1) * (y2 - y1) / (x2 - x1);
    }
    return -110;
}
function _trollCurveStretchHv(raw) { if (raw >= 8) return Math.min(20, raw); let e = Math.min(30, 8 - raw), f = e / 30, h = 2 * f - f * f; return 8 - 7 * h; }


function _trollCurveDmgRaw(lv, atkSpd, mult) {
    lv = Math.max(1, Math.round(lv)); atkSpd = +atkSpd || 0.67;
    mult = (Number(mult) > 0) ? Number(mult) : 1;
    let fast = atkSpd < 2, sd = fast ? 5 / 6 : 2 / 3, n = fast ? 1 : 2;
    let S = lv < 25 ? 15 : lv < 50 ? 40 : 60.5;
    let A, dpsPerMob;
    if (lv <= 10)      { A = 8 - Math.floor(lv / 7); dpsPerMob = 0.80 * 15 / 5; }
    else if (lv <= 20) { A = 8 - Math.floor(lv / 7); dpsPerMob = 1.00 * 15 / 5; }
    else if (lv <= 25) { let t = (lv - 20) / 6; A = 6 + t * (-21.7 - 6); dpsPerMob = (1.0 + t * 0.25) * (15 + t * 25) / 5; }
    else               { A = _trollCurveGearedAC(lv); dpsPerMob = 1.25 * S / 5; }
    let hit = Math.max(0, Math.round((fast ? 8 : 0.56) - A));   
    let blk = lv < 30 ? 0 : lv < 55 ? 60 : 100, bN = 1 - 0.5 * (blk * 0.3 / 100), bH = 1 - 0.5 * (blk / 100);
    let acGap = Math.max(0, 10 - A), rMax = Math.floor(acGap / 5), rMin = Math.floor(rMax / 3), M = (rMin + rMax) / 2;
    let shv = Math.max(1, Math.min(20, _trollCurveStretchHv(hit + A)));
    let pN0 = (1 + Math.max(0, Math.min(shv, 19) - 1)) / 20 - 0.05;
    let B = (dpsPerMob * atkSpd + (pN0 * bN + 0.05 * bH) * M + 0.05 * bH * n) / (pN0 * bN + 0.05 * bH * (1 + sd));
    let mhp = 14 + (lv - 1) * 11.5 + (lv >= 55 ? 100 : 0);
    let capFrac = lv <= 20 ? (fast ? 0.12 : 0.25) : lv <= 25 ? (fast ? (0.12 + (lv - 20) / 6 * 0.03) : (0.25 + (lv - 20) / 6 * 0.05)) : (fast ? 0.15 : 0.30);
    let Bcap = (capFrac * mhp + n + rMin) / (1 + sd);
    if (B > Bcap) B = Bcap;
    B *= mult;   
    let db = Math.max(0, Math.round((1 - sd) * B));
    let eRoll = sd * B;
    let sides = Math.max(2, Math.round(2 * eRoll / n - 1));
    while (sides > 99) { n++; sides = Math.max(2, Math.round(2 * eRoll / n - 1)); }
    return { dmg: [n, sides], db: db };
}
function trollCurveDmgJson(lv, atkSpd, mult) {
    return JSON.stringify(_trollCurveDmgRaw(lv, atkSpd, mult));
}
function trollCurveDmg(lv, atkSpd, mult) {
    try {
        let parsed = JSON.parse(trollCurveDmgJson(lv, atkSpd, mult));
        if (parsed && Array.isArray(parsed.dmg) && parsed.dmg.length === 2
            && parsed.dmg.every(Number.isFinite) && Number.isFinite(parsed.db)) return parsed;
    } catch (e) {}
    return _trollCurveDmgRaw(lv, atkSpd, mult);
}
function scaledEnemyHp(level, coefficient) {
    return coefficient * level;
}
function scaledEnemyArmorClass(level, baseArmorClass, divisor) {
    return baseArmorClass - Math.floor(level / divisor);
}
function scaledEnemyMagicResistance(level, baseResistance, divisor) {
    return baseResistance + Math.floor(level / divisor);
}
function scaledEnemyDamageBonus(level, halfLevel, extra) {
    return (halfLevel ? Math.floor(level / 2) : level) + extra;
}
function scaledEnemyHit(level, baseHit) {
    return baseHit + Math.floor(level / 2);
}
function scaledEnemyThresholdValue(level, threshold, lowValue, highValue) {
    return level >= threshold ? highValue : lowValue;
}
function applyTrollScaling(mob, levelOverride) {
    let requested = Number(levelOverride);
    let L = Number.isFinite(requested) ? Math.round(requested) : Math.round(Number(player.lv) || 1) + pvpRandomLevelOffset();
    L = Math.max(1, L);
    let s = mob.scale || {};
    mob.lv = L;
    mob.hp = scaledEnemyHp(L, s.hpC || 12); mob.curHp = mob.hp;
    mob.ac = scaledEnemyArmorClass(L, s.acBase !== undefined ? s.acBase : -10, s.acDiv || 4);
    mob.mr = scaledEnemyMagicResistance(L, s.mrBase || 0, s.mrDiv || 5);
    mob.exp = 0; mob.goldMin = 0; mob.goldMax = 0;
    mob.atkSpd = s.atkSpd || 0.67;
    if (s.curveDmg) {   
        let _cv = trollCurveDmg(L, mob.atkSpd, s.dmgMult);
        mob.dmg = _cv.dmg;
        mob.db = _cv.db + (s.dbPlus || 0);
    } else {
        mob.dmg = [1, s.dmgSides || 10];
        mob.db = scaledEnemyDamageBonus(L, !!s.dbHalf, s.dbPlus || 0);
    }
    mob.hit = scaledEnemyHit(L, s.hitBase || 0);
    mob.regenHp = mob.regenFix || scaledEnemyThresholdValue(L, 50, 40, 60);
    mob.regenEvery = 20;
    if (s.er) mob.er = s.er;
}

function applyPledgeEnemyScaling(mob) {
    let L = Math.max(1, player.lv);
    let s = mob.scale || {};
    mob.lv = L;
    mob.hp = scaledEnemyHp(L, s.hpC || 20);
    mob.curHp = mob.hp;
    mob.ac = scaledEnemyArmorClass(L, s.acBase !== undefined ? s.acBase : -10, s.acDiv || 2);
    mob.mr = scaledEnemyMagicResistance(L, s.mrBase || 0, s.mrDiv || 10);
    mob.exp = 0;        
    mob.goldMin = 0;    
    mob.goldMax = 0;
    mob.dmg = [1, s.dmgSides || 10];
    mob.db = scaledEnemyDamageBonus(L, !!s.dbHalf, 0);   
    mob.hit = scaledEnemyHit(L, s.hitBase || 0);      
    mob.atkSpd = s.atkSpd || 0.67;
    mob.regenHp = scaledEnemyThresholdValue(L, 50, 15, 40);            
    mob.regenEvery = scaledEnemyThresholdValue(L, 50, 10, 20);        
}


function pledgeBlessTick() {
    let pb = mapState.pledgeBless;
    if(!pb) return;
    pb.left--;
    pb.nextIn--;
    if(pb.nextIn <= 0) {
        pb.nextIn = pb.interval;
        let healed = false;
        mapState.mobs.forEach(m => {
            if(m && m.race === '血盟' && m.curHp > 0 && m.curHp < m.hp) {
                m.curHp = Math.min(m.hp, m.curHp + roll(pb.dice[0], pb.dice[1]) + pb.bonus);
                healed = true;
            }
        });
        if(healed && !state.ff) renderMobs();
    }
    if(pb.left <= 0) mapState.pledgeBless = null;
}

function spawnMob(idx) {
    if (mapState.current === 'rift_battle') { spawnRiftMob(idx); return; }   
    let pool = DB.maps[mapState.current];
    if(window.GiranBossRooms?.singleSlot(mapState.current,pool) && !KING_ROOMS[mapState.current] &&
        (idx!==1 || mapState.mobs.some((m,i)=>i!==idx && m?.boss && !m._dead && m.curHp>0)))return;
    if(window.GiranWorldBosses?.spawn(idx))return;
    if(Array.isArray(pool)&&!pool.length&&String(mapState.current).startsWith('giran_floor_'))return;
    if(!pool) return;
    
    
    let _antharasDungeon = typeof ANTHARAS_AREA_BOSS !== 'undefined' && !!ANTHARAS_AREA_BOSS[mapState.current];
    if (_antharasDungeon) {
        let _aid = null;
        if (mapState.current === 'antharas_lair') _aid = (idx === 1) ? ANTHARAS_AREA_BOSS.antharas_lair : 'ant_earth_wild_dragon';
        else if (idx === 1 && !mapState.mobs.some(m => m && m.boss && !m._dead)) _aid = ANTHARAS_AREA_BOSS[mapState.current];
        if (_aid) {
            let _ab = DB.mobs[_aid]; if (!_ab) return;
            mapState.mobs[idx] = { ..._ab, curHp: _ab.hp, uid: uid(), _born: ++_mobBornSeq, _bornMs: Date.now(), _magCd: {}, justHit: false, st: newMobStatus() };
            applySherineBuff(idx);   
            if (_ab.hard) initHardSkin(mapState.mobs[idx]);
            if (_ab.boss && typeof vfxBossEntrance === 'function') vfxBossEntrance(mapState.mobs[idx]);
            renderMobs(); return;
        }
        
    }
    
    if(KING_ROOMS[mapState.current]) {
        let _kr = KING_ROOMS[mapState.current];
        let _id;
        if(_kr.dual) { _id = _kr.bosses[idx]; if(!_id) { mapState.mobs[idx] = null; return; } }   
        else _id = (idx === 1) ? _kr.boss : _kr.minion;
        let _b = DB.mobs[_id]; if(!_b) return;
        mapState.mobs[idx] = { ..._b, curHp: _b.hp, uid: uid(), _born: ++_mobBornSeq, _bornMs: Date.now(), _magCd: {}, justHit: false, st: newMobStatus() };
        applySherineBuff(idx);   
        if(mapState.mobs[idx].hard) initHardSkin(mapState.mobs[idx]);
        if (_b.boss && typeof vfxBossEntrance === 'function') { try { vfxBossEntrance(mapState.mobs[idx]); } catch (e) {} }   
        return;
    }
    
    const expandedFieldSlot=idx>=5 && (window.GiranRoam?.spawning||window.GiranRoam?.instanceSlots());
    const summonBossByItem=!expandedFieldSlot && !!mapState.forceBoss;
    if(!summonBossByItem && window.GiranWorldBosses)pool=GiranWorldBosses.fieldPool(pool);
    if(!pool.length)return;
    let bossInBattle = mapState.mobs.some(m => m && m.boss);
    let bossPool = pool.filter(id => DB.mobs[id] && DB.mobs[id].boss);
    let normalPool = pool.filter(id => DB.mobs[id] && !DB.mobs[id].boss);
    let mobId;
    let siegeArea = isSiegeArea(mapState.current);
    let npcClanBattle = !_antharasDungeon && typeof npcClanGroupBattleActive === 'function' && npcClanGroupBattleActive();
    let wcMassTauntBattle = !_antharasDungeon && typeof wcMassTauntGroupBattleActive === 'function' && wcMassTauntGroupBattleActive();
    let wantBoss=false;
    if(expandedFieldSlot){
        if(!normalPool.length)return;
        mobId=normalPool[Math.floor(Math.random()*normalPool.length)];
    }else{
        let allowMultiBoss = backSlotsActive() && !siegeArea;   
        
        let _elderRoom = mapState.current === 'elder_room';
        let _elderBossOk = true;
        if (_elderRoom) {
            let _ab = mapState.mobs.filter(m => m && m.boss && m.curHp > 0 && !m._dead);
            if (_ab.length >= 2) _elderBossOk = false;
            else if (_ab.length === 1) _elderBossOk = (Date.now() - (_ab[0]._bornMs || Date.now())) >= 180000;
        }
        let _normalBossChance = Math.max(0.01, Math.min(1, (((player && player.d && player.d.bossEncounterPct) || 1) / 100)));
        if (typeof window.__afkBossChanceAdj === 'function') _normalBossChance = window.__afkBossChanceAdj(_normalBossChance);    
        wantBoss = !npcClanBattle && !wcMassTauntBattle && (allowMultiBoss || !bossInBattle) && bossPool.length > 0 && (!_elderRoom || _elderBossOk) && (mapState.forceBoss || (siegeArea ? (!mapState.suppressSiegeBoss && Math.random() < 0.10) : (_elderRoom ? Math.random() < 0.05 : Math.random() < _normalBossChance)));
        if(mapState.forceBoss) mapState.forceBoss = false;   
        if(wantBoss) {
            
            let _onFieldBoss = mapState.mobs.filter(m => m && m.boss).map(m => m.n);
            let _bossPick = bossPool.filter(id => !_onFieldBoss.includes(DB.mobs[id].n));
            if (_bossPick.length > 0) mobId = _bossPick[Math.floor(Math.random() * _bossPick.length)];
            else wantBoss = false;
        }
        if(!wantBoss) {
            let safePool = normalPool.length > 0 ? normalPool : pool;
            if (siegeArea) {   
                let onFieldNames = mapState.mobs.filter(m => m).map(m => m.n);
                let uniquePool = safePool.filter(id => DB.mobs[id] && !onFieldNames.includes(DB.mobs[id].n));
                if (uniquePool.length > 0) safePool = uniquePool;
            }
            mobId = safePool[Math.floor(Math.random() * safePool.length)];
            if (siegeArea) {
                let _onF = mapState.mobs.filter(m => m).map(m => m.n);
                let _defClanId = typeof npcClanSiegeDefenderId === 'function' ? npcClanSiegeDefenderId() : null;
                let _siegePvp = pvpCreateRandomOpponent(_onF, _defClanId ? {
                    defenderClanId:_defClanId,
                    defenderChance:0.5
                } : null);
                _siegePvp.siegePlayer = true;
                _siegePvp.siegeLevel = Math.max(1, player.lv + Math.floor(Math.random() * 21) - 10);
                mobId = trollPickClassMob(_siegePvp.avatar);   
                mapState._trollSpawn = _siegePvp;
            }
            
            if (typeof pvpEnsureState === 'function') pvpEnsureState();
            let _clanEncounter = typeof npcClanEncounterProfile === 'function'
                ? npcClanEncounterProfile(player)
                : null;
            let _wildPvpChance = _clanEncounter && _clanEncounter.active
                ? _clanEncounter.chance
                : PVP_WILD_CHANCE;
            let _wildPvpAllowed = !!player.pvpOn || !!(_clanEncounter && _clanEncounter.npcInitiated);
            if (_wildPvpAllowed && typeof MAP_CATEGORIES !== 'undefined' && MAP_CATEGORIES.wild
                && MAP_CATEGORIES.wild.some(m => m.v === mapState.current)
                && !PURE_BOSS_MAPS.includes(mapState.current) && !isSiegeArea(mapState.current)
                && Math.random() < _wildPvpChance) {
                let _onF = mapState.mobs.filter(m => m).map(m => m.n);
                let _clanOpts = _clanEncounter && _clanEncounter.active ? {
                    warEncounter:true,
                    encounterClanIds:_clanEncounter.clanIds,
                    enemyClanChance:_clanEncounter.enemyClanChance
                } : null;
                let _pvp = pvpCreateRandomOpponent(_onF, _clanOpts);
                if (_pvp && !_onF.includes(_pvp.n)) {
                    mobId = trollPickClassMob(_pvp.avatar);   
                    mapState._trollSpawn = _pvp;
                }
            }
            
            if (!_antharasDungeon && player.trollPlayers && player.trollPlayers.length) {
                let _now = Date.now();
                let _tl = player.trollPlayers.filter(t => t && (t.noExpire || t.pvpRevenge || t.until > _now));
                if (_tl.length !== player.trollPlayers.length) {
                    let _keep = new Set(_tl.map(t => t && t.n));
                    let _expiredNames = player.trollPlayers.filter(t => t && t.n && !_keep.has(t.n)).map(t => t.n);
                    player.trollPlayers = _tl;
                    _expiredNames.forEach(n => { if (typeof pvpReleaseAlignLock === 'function') pvpReleaseAlignLock(n); });
                }
                if (_tl.length && !PURE_BOSS_MAPS.includes(mapState.current) && !isSiegeArea(mapState.current) && Math.random() < ((typeof window !== 'undefined' && window.__FB5_TEST_BUILD) ? 1 : 0.05)) {   
                    let _onF = mapState.mobs.filter(m => m).map(m => m.n);
                    let _cand = _tl.filter(t => !_onF.includes(t.n));
                    if (_cand.length) {
                        let _t = _cand[Math.floor(Math.random() * _cand.length)]; mobId = trollPickClassMob(_t.avatar); mapState._trollSpawn = _t;   
                        if (typeof pvpLockAlignment === 'function') _t.alignmentValue = pvpLockAlignment(_t.n, _t.alignmentValue, _t.clanId);
                    }
                }
            }
        }
        
        
        if(player.tracking && player.tracking.until > Date.now() && player.tracking.map === mapState.current
           && DB.maps[mapState.current] && DB.maps[mapState.current].includes(player.tracking.mob)
           && DB.mobs[player.tracking.mob] && !DB.mobs[player.tracking.mob].boss) {
            let _trkRate = 0.5;
            try { for (let _k in player.eq) { let _e = player.eq[_k]; if (_e && DB.items[_e.id] && DB.items[_e.id].trackBoost) { _trkRate = 0.7; break; } } } catch (e) {}
            if (Math.random() < (window.AFK_RELIC_COMPANIONS?window.AFK_RELIC_COMPANIONS.trackingChance(_trkRate):_trkRate))   mobId = player.tracking.mob;
        }
        
        
        if (mapState.current === 'zone_31'
            && !bossInBattle
            && !mapState.mobs.some(m => m && m.n === '卡瑞')
            && ['item_dragon_claw', 'item_lizard_horn', 'item_crystal_ball', 'item_orc_amulet'].every(q => player.inv.some(i => i.id === q && i.cnt > 0))
            && Math.random() < 0.01) {
            mobId = 'kari';
        }
        
        if (mapState.current === 'hidden_cave' && !mapState.mobs.some(m => m && m.n === '魔族暗殺團')
            && ((player.cls === 'elf' && player.trialStage === 2 && !player.inv.some(i => i.id === 'item_sealed_intel'))
                || (player.cls === 'mage' && player.trialStage === 1 && !player.inv.some(i => i.id === 'item_spy_report')))
            && Math.random() < 0.10) {   
            mobId = 'demon_assassin';
        }
        
        
        if (!bossInBattle
            && MAP_CATEGORIES.wild.some(m => m.v === mapState.current)
            && !mapState.mobs.some(m => m && m.n === '林德拜爾')
            && Math.random() < 0.01
            && player.inv.some(i => (i.id === 'item_dragon_egg' || i.id === 'item_dragon_egg2') && i.cnt > 0)) {    
            mobId = 'lindvior';
        }
        if (typeof window.__afkForceTroll === 'function' && !_antharasDungeon) { try { let _ft = window.__afkForceTroll(idx, mobId); if (_ft && _ft.spawn && DB.mobs[_ft.mobId] && DB.mobs[_ft.mobId].trollPlayer) { mobId = _ft.mobId; mapState._trollSpawn = _ft.spawn; } } catch (e) {} }    
        let _actualPlayerEncounter = mapState._trollSpawn && DB.mobs[mobId] && DB.mobs[mobId].trollPlayer;
        if (!npcClanBattle && !wcMassTauntBattle && _actualPlayerEncounter && typeof wcMassTauntMaybeStartGroupBattle === 'function' &&
            wcMassTauntMaybeStartGroupBattle(mapState._trollSpawn)) wcMassTauntBattle = true;
        if (wcMassTauntBattle && typeof wcMassTauntGroupBattleNextOpponent === 'function') {
            let _massPvp = wcMassTauntGroupBattleNextOpponent();
            if (!_massPvp) { delete mapState._trollSpawn; mapState.mobs[idx] = null; return; }
            mobId = trollPickClassMob(_massPvp.avatar);
            mapState._trollSpawn = _massPvp;
        } else if (npcClanBattle && typeof npcClanCreateGroupBattleOpponent === 'function') {
            let _battle = mapState.npcClanBattle;
            let _groupPvp = npcClanCreateGroupBattleOpponent(_battle && _battle.clanId);
            if (_groupPvp) {
                mobId = trollPickClassMob(_groupPvp.avatar);
                mapState._trollSpawn = _groupPvp;
            }
        }
    }
    if (mapState._trollSpawn && (!DB.mobs[mobId] || !DB.mobs[mobId].trollPlayer)) delete mapState._trollSpawn;
    const tracked=!expandedFieldSlot&&player.tracking?.until>Date.now()&&player.tracking.map===mapState.current&&player.tracking.mob===mobId;
    const specialEncounter=siegeArea||npcClanBattle||wcMassTauntBattle||mapState._trollSpawn||tracked||summonBossByItem||['lindvior','kari','demon_assassin'].includes(mobId);
    const groundEncounter=specialEncounter||wantBoss?null:(window.GiranRoam?.given(idx) ||
        (!wantBoss&&normalPool.includes(mobId)?window.GiranWorldBosses?.ordinary(idx):null));
    if(groundEncounter?.id)mobId=groundEncounter.id;
    let base = DB.mobs[mobId];
    if(!base) return;
    if(groundEncounter&&base.boss)base={...base,boss:false};
    mapState.mobs[idx] = { ...base, mobId: mobId, curHp: base.hp, uid: uid(),   _born: ++_mobBornSeq, _magCd: {}, justHit: false, st: newMobStatus(), _bornMs: Date.now() };   
    if(groundEncounter)mapState.mobs[idx]._giranSpawn=groundEncounter.point;
    
    if(!base.boss && player.eq.wpn && DB.items[player.eq.wpn.id] && DB.items[player.eq.wpn.id].isBow && !mapState.mobs.some((m, j) => m && j !== idx)) {
        mapState.mobs[idx].beh = '被動';   
    }
    if(base.pledgeEnemy) applyPledgeEnemyScaling(mapState.mobs[idx]);   
    if(base.trollPlayer) {   
        let _t = mapState._trollSpawn;
        if (_t && !_t._npcClanAssigned && typeof npcClanAssignOpponent === 'function') {
            _t = npcClanAssignOpponent(_t) || _t;
            mapState._trollSpawn = _t;
        }
        if (_t && typeof pvpLockAlignment === 'function') {
            _t.alignmentValue = pvpLockAlignment(_t.n, _t.alignmentValue, _t.clanId);
        }
        applyTrollScaling(mapState.mobs[idx], pvpTrollLevelOverride(_t));
        if (_t) {
            mapState.mobs[idx].n = _t.n;
            mapState.mobs[idx]._pvpAlignment = pvpClampAlignment(_t.alignmentValue);
            mapState.mobs[idx]._pvpAvatar = TROLL_CLASS_BY_AVATAR[_t.avatar] ? _t.avatar : "男戰士";
            mapState.mobs[idx]._pvpLevelOffset = pvpResolveLevelOffset(_t);
            mapState.mobs[idx]._pvpRandom = !!_t.pvpRandom;
            mapState.mobs[idx]._pvpRevenge = !!_t.pvpRevenge;
            mapState.mobs[idx]._npcClanId = _t.clanId || null;
            mapState.mobs[idx]._npcClanName = _t.clanName || '';
            mapState.mobs[idx]._npcClanLeader = !!_t.clanLeader;
            mapState.mobs[idx]._npcClanAtWar = !!_t.clanAtWar;
            mapState.mobs[idx]._npcClanConflict = !!_t.clanConflict;
            mapState.mobs[idx]._npcClanHasCastle = !!_t.clanHasCastle;
            mapState.mobs[idx]._npcClanBattle = !!_t._npcClanBattle;
            mapState.mobs[idx]._wcMassTauntBattle = !!_t._wcMassTauntBattle;
            mapState.mobs[idx]._wcMassTauntBattleKey = _t._wcMassTauntBattleKey || '';
            if (_t.siegePlayer) {
                mapState.mobs[idx].siegeEnemy = true;
                mapState.mobs[idx]._siegePlayer = true;
                mapState.mobs[idx].race = '玩家';
                mapState.mobs[idx].exp = 30 * mapState.mobs[idx].lv;
                mapState.mobs[idx].goldMin = 0;
                mapState.mobs[idx].goldMax = 0;
            }
            mapState.mobs[idx].img = "assets/classanim/" + (mapState.mobs[idx]._pvpAvatar || "男戰士") + "F/unarmed_idle_0.png";   
            if (typeof MOB_ANIM_NAMES !== "undefined" && typeof MOB_ANIM_ALIAS !== "undefined") {
                let _dir = "玩家" + (mapState.mobs[idx]._pvpAvatar || "男戰士");
                if (MOB_ANIM_ALIAS[_t.n] !== _dir) {   
                    MOB_ANIM_ALIAS[_t.n] = _dir;
                    if (typeof _mobAnimCache !== "undefined") delete _mobAnimCache[_t.n];
                }
                MOB_ANIM_NAMES.add(_t.n);
                if (typeof MOB_ANIM_SPRITE_SHADOW !== "undefined") MOB_ANIM_SPRITE_SHADOW.add(_t.n);   
            }
            if (!_t._wcMassTauntBattle) logTrollEncounterTrashTalk(_t);
        }
        delete mapState._trollSpawn;
    }
    if(base.siegeEnemy) applySiegeEnemyScaling(mapState.mobs[idx]);   
    applySherineBuff(idx);   
    if(mapState.mobs[idx].hard) initHardSkin(mapState.mobs[idx]);   
    
    if(base.siegeEnemy && player.siege) {
        let _sc = siegeCityCfg();
        if(base.n === _sc.gate && player.siege.gateHp > 0) mapState.mobs[idx].curHp = Math.min(mapState.mobs[idx].hp, player.siege.gateHp);
        if(base.n === _sc.tower && player.siege.towerHp > 0) mapState.mobs[idx].curHp = Math.min(mapState.mobs[idx].hp, player.siege.towerHp);
    }
    
    
    if(mobId === 'sanct_giltas' && player.giltasKeep && player.giltasKeep.hp > 0) {
        mapState.mobs[idx].curHp = Math.min(mapState.mobs[idx].hp, player.giltasKeep.hp);
        player.giltasKeep = null;
        logSys('<span class="text-red-300">完整的召喚球之力仍束縛著吉爾塔斯——牠的傷勢沒有癒合！</span>');
    }

    applySherineGrace(idx);   
    if (base.boss && typeof vfxBossEntrance === 'function') { try { vfxBossEntrance(mapState.mobs[idx]); } catch (e) {} }   
    if (mapState.mobs[idx]._wcMassTauntBattle && typeof wcMassTauntGroupBattleFill === 'function') wcMassTauntGroupBattleFill();
    if (!state.ff && !mapState._wcMassTauntBattleFilling && !window.GiranRoam?.spawning) renderMobs();
}

function getMobColor(mobLv) {
    return "mc-mobname";   
}





function getMobNameClass(m) {
    
    if (m && m.boss) return 'mc-white font-bold mob-name-boss';
    return 'mc-white font-bold';
}

function getTarget() {
    if(window.GiranCombat?.pinned)return GiranCombat.pinned;
    if(window.GiranRoam && (GiranRoam.manual() || GiranRoam.owns() || GiranCombat.inWorld() && window.GiranBossRooms?.room(mapState.current))) {
        const choice=GiranRoam.selectTarget(), target=(choice && window.__afkHardin?.protectingClone?.(choice)) || choice;
        const idx=target?mapState.mobs.indexOf(target):-1;
        if(mapState.targetIdx!==idx)setTarget(idx);
        return target;
    }
    let t = mapState.mobs[mapState.targetIdx];
    if (t && (t._dead || player.giranHunt && !GiranHunt.allows(t))) t = null;
    
    
    
    if(!t) {
        let best = -1, bestBorn = Infinity;
        for(let i = 0; i < mapState.mobs.length; i++) {
            let m = mapState.mobs[i];
            if(!m || m._dead || player.giranHunt && !GiranHunt.allows(m)) continue;
            let b = (m._born != null) ? m._born : Infinity;
            if(best < 0 || b < bestBorn) { bestBorn = b; best = i; }
        }
        if(best >= 0) {
            t = mapState.mobs[best];
            setTarget(best);
        }
        else if(player.giranHunt && mapState.targetIdx>=0)setTarget(-1);
    }
    const guard=window.__afkHardin?.protectingClone?.(t);
    if(guard && (!player.giranHunt || GiranHunt.allows(guard))){
        setTarget(mapState.mobs.indexOf(guard));
        return guard;
    }
    return t;
}

function setTarget(idx) {
    mapState.targetIdx = idx;
    renderMobs();
}






function stretchedHitExpectedValue(raw) {
    let hv;
    if (raw >= 8) hv = Math.min(20, raw);
    else {
        let e = Math.min(30, 8 - raw);      
        let frac = e / 30;                  
        let h = 2 * frac - frac * frac;     
        hv = 8 - 7 * h;                     
    }
    return hv;
}
function stretchHitValue(raw) {
    let hv = stretchedHitExpectedValue(raw);
    let lo = Math.floor(hv);
    let hvInt = lo + ((Math.random() < (hv - lo)) ? 1 : 0);
    return Math.max(1, Math.min(20, hvInt));
}



function physicalHitSoftFloor(hitBonus, target) {
    if (!target || !(target.boss || target.hard || target._sherine)) return 1;
    return Math.max(1, Math.min(5,
        1 + Math.floor(Math.max(0, Number(hitBonus) || 0) / 20)
    ));
}

function consumeWetMult(target, ele) {
    if (target && ele === 'wind' && (target._wetUntil || 0) > state.ticks) { target._wetUntil = 0; return 2; }
    return 1;
}
function getPhysicalDmg(diceStr, target, wpn, arrowData, forceHeavy, forceHit, forceLand, forceCrit, wpnInst, forceGraze, probe) {
    let isRanged = !!(wpn && wpn.ranged);
    let hitBonus = (isRanged ? player.d.rangedHit : player.d.meleeHit) + player.d.extraHit + (player._skillHitBonus || 0);   
    if(window.LineageTalents)hitBonus+=window.LineageTalents.hitBonus(player,isRanged?'ranged':'melee',probe);
    if(window.LineageClassCombat)hitBonus+=window.LineageClassCombat.hitBonus(player,target,probe);
    let dmgBonus = (isRanged ? player.d.rangedDmg : player.d.meleeDmg);
    
    if (player.statuses) {
        if (player.statuses.weaken > 0) { dmgBonus -= 5; hitBonus -= 2; }
        if (player.statuses.disease > 0) hitBonus -= 4;
        if (player.statuses.blind > 0) hitBonus -= 6;
    }
    if (player.buffs && player.buffs.haste > 0 && wpn && wpn.hasteStrike) { hitBonus += 30; dmgBonus += 30; }   
    let critRate = isRanged ? player.d.rangedCrit : player.d.meleeCrit;
    let critDmg  = isRanged ? player.d.rangedCritDmg : player.d.meleeCritDmg;
    if (!isRanged && player.d.critDmgLowHp && player.hp < player.d.critDmgLowHp.hp) critDmg += (player.d.critDmgLowHp.add || 0);   

    
    let rawHitValue = player.lv + hitBonus - target.lv + mobEffAC(target);
    let hitValue = stretchHitValue(rawHitValue);
    hitValue = Math.max(hitValue, physicalHitSoftFloor(hitBonus, target));
    if (player.buffs && player.buffs.sk_warrior_outlaw > 0) hitValue = Math.max(hitValue, 10); hitValue = Math.min(hitValue, window.__afkHitHv || 20);     

    
    
    
    
    let _cw = (wpnInst && DB.items[wpnInst.id]) || (player.eq.wpn && DB.items[player.eq.wpn.id]);
    let isCrush = !!(_cw && _cw.eff === 'crush');
    let rollHit = roll(1, 20); if (window.AFK_RELIC_WEAPON_BRIDGE) rollHit=window.AFK_RELIC_WEAPON_BRIDGE.hitRoll(rollHit,wpn);  
    let hit = false, heavy = false, graze = false, crush = false;
    if (forceGraze) { hit = true; graze = true; }   
    else if (forceHeavy) { hit = true; heavy = true; }   
    else if (forceHit) { hit = true; }   
    else if (forceLand) { hit = true; if (rollHit === 20) heavy = true; }   
    else if (rollHit === 20) { hit = true; heavy = true; }
    else if (isCrush && rollHit >= 19 - Math.round(((_cw && _cw.heavyRatePct) || 0) / 5) && (!player.classicMode || (_cw && _cw.classicOk) || rollHit !== 19)) { hit = true; heavy = true; crush = true; }   
    else if (player.buffs && player.buffs.sk_elf_preciseshot > 0 && rollHit === 1) hit = true;   
    else if (rollHit !== 1 && hitValue >= rollHit) hit = true;
    else if (rollHit === 19) { hit = true; graze = true; }   
    if(!hit) return { dmg: 0, hit: false, heavy: false, crit: false, graze: false, crush: false, ranged: isRanged };

    
    
    let _natRoll = !forceHeavy && !forceHit && !forceLand;
    let _swingId = (wpnInst && wpnInst.id) || (player.eq.wpn && player.eq.wpn.id) || '';
    if (_natRoll && !heavy && !graze && (!player.classicMode || (typeof window.__afkClassicDE === 'function' && window.__afkClassicDE())) && getWeaponTags(_swingId).includes('鋼爪') && Math.random() < 0.05) heavy = true;    

    
    let isCrit = !!forceCrit || (Math.random() * 100 < critRate);
    if (window.AFK_RELIC_WEAPON_BRIDGE) heavy=heavy||window.AFK_RELIC_WEAPON_BRIDGE.grazeHeavy(graze,wpn);
    if (graze) isCrit = false;     
    if (target && !probe) { if (isCrit) target._vfxBig = 'crit'; else if (heavy) target._vfxBig = 'heavy'; }   
    let critMult = isCrit ? (1 + critDmg / 100) : 1; if (isCrit && !probe && target) player._afkCrit = { t: target, at: state.ticks, r: !!isRanged };    

    
    let _flameSoulMax = (!isRanged && player.buffs && player.buffs.sk_elf_flamesoul > 0);
    let weaponRoll = (heavy || _flameSoulMax) ? diceStr : roll(1, diceStr); if (window.AFK_RELIC_WEAPON_BRIDGE) weaponRoll=window.AFK_RELIC_WEAPON_BRIDGE.weaponRoll(weaponRoll,heavy,wpn);  

    
    let nearFar = weaponRoll + dmgBonus;
    let _ignHard = !!(_cw && _cw.ignHardSkin);   
    let inner = Math.floor(nearFar * critMult) + player.d.extraDmg - (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.flatReduction(target,wpn,((target.dr || 0) + (_ignHard ? 0 : mobHardSkin(target)) + ((target._siegeDrEnd > state.ticks) ? (target._siegeDrVal || 0) : 0))) : ((target.dr || 0) + (_ignHard ? 0 : mobHardSkin(target)) + ((target._siegeDrEnd > state.ticks) ? (target._siegeDrVal || 0) : 0)))  ;   
    inner = Math.max(1, inner);
    if (target._trauma && target._trauma.until > state.ticks) inner += (target._trauma.dmg || 5) * (target._trauma.s || 1);   

    
    let fixed = 0;

    
    let _attrInst = (wpnInst && wpnInst.attr) ? wpnInst : player.eq.wpn;   
    let _wAff = getAttrAffix(_attrInst && _attrInst.attr); if (window.AFK_RELIC_WEAPON_BRIDGE) _wAff=window.AFK_RELIC_WEAPON_BRIDGE.affix(_wAff);  


    
    let hasUnBonus = false;
    
    if (arrowData && arrowData.unBonus) hasUnBonus = true;   
    
    if (wpn && !arrowData && wpn.unBonus) hasUnBonus = true;   

    
    if (hasUnBonus && (target.un || target.isWolf)) {
        fixed += roll(1, 20);
    }
    
    
    else if (player.buffs.sk_holy_wpn > 0 && target.un) {
        fixed += roll(1, 20);
    }
    
    if (wpn && wpn.giantBonus && target.race === '巨人') fixed += roll(1, 20);
    
    if (player._giltasFuryUntil > state.ticks && _swingId === 'wpn_giltas_sword') fixed += (typeof pvpEvilBonus === 'function' ? pvpEvilBonus(10) : 0);

    let _outDmg = inner + fixed;
    if (graze) _outDmg = Math.max(1, Math.floor(_outDmg * (((_cw && _cw.grazeDmgPct) || 50) / 100)));   
    _outDmg = Math.max(1, Math.floor(_outDmg * fragileMult(target)));   
    _outDmg = Math.max(1, Math.floor(_outDmg * wpnEnFinalMult(wpnInst || player.eq.wpn)));   
    _outDmg = Math.max(1, Math.floor(_outDmg * rlFuryMult()));   
    { let _ecm = elementCounterMult(_wAff ? _wAff.ele : getWpnEle(null, DB.items[_swingId]), target.e); _ecm = wpnEleMult(_ecm, player, _attrInst, target.e);  
      if (wpn && wpn.counterAllEle && target.e && target.e !== 'none') _ecm = Math.max(_ecm, 1.4);   
      if (wpn && wpn.counterEles && target.e && wpn.counterEles.includes(target.e)) _ecm = Math.max(_ecm, 1.4);   
      if (window.AFK_RELIC_WEAPON_BRIDGE) _ecm=window.AFK_RELIC_WEAPON_BRIDGE.counterElementMult(wpn,target,_ecm); _outDmg = Math.max(1, Math.floor(_outDmg * _ecm)); }     
    _outDmg = Math.max(1, Math.floor(_outDmg * (probe ? 1 : consumeWetMult(target, wpnEleAs(_wAff ? _wAff.ele : getWpnEle(null, DB.items[_swingId]), 'wind', player, _attrInst)))));   
    if (target && target._fireVulnUntil > state.ticks && wpnEleIs(_wAff ? _wAff.ele : getWpnEle(null, DB.items[_swingId]), 'fire', player, _attrInst)) _outDmg = Math.max(1, Math.floor(_outDmg * 1.3));   
    if (_natRoll && player.d.eleWpnMult && wpnEleIs(_wAff ? _wAff.ele : getWpnEle(null, DB.items[_swingId]), player.d.eleWpnMult.ele, player, _attrInst)) _outDmg = Math.max(1, Math.floor(_outDmg * player.d.eleWpnMult.mult));   
    if (heavy && (typeof _afkM === 'function' ? _afkM(player, 'k_cleave') : player.mastery === 'k_cleave') && _cw && _cw.eff === 'cleave') _outDmg = Math.max(1, Math.floor(_outDmg * 1.2));   
    if (heavy && _cw && _cw.heavyMult) _outDmg = Math.max(1, Math.floor(_outDmg * _cw.heavyMult));   
    if (heavy && _cw && _cw.heavyBonusDmg) _outDmg += _cw.heavyBonusDmg;   
    if (player.statuses && player.statuses.broken > 0) _outDmg = Math.max(1, Math.floor(_outDmg * 0.8));   
    let _dualX2 = false;   
    if (_natRoll && !graze && (!player.classicMode || (typeof window.__afkClassicDE === 'function' && window.__afkClassicDE())) && getWeaponTags(_swingId).includes('雙刀') && Math.random() < 0.05) { _dualX2 = true; _outDmg = Math.max(1, _outDmg * 2); }    
    if (_natRoll && !graze && _cw && _cw.dblStrikeRate && Math.random() * 100 < _cw.dblStrikeRate) { _dualX2 = true; _outDmg = Math.max(1, _outDmg * 2); }   
    markBossPhysicalHit(target);
    return { dmg: _outDmg, hit: true, heavy: heavy, crit: isCrit, graze: graze, crush: crush, dualx2: _dualX2, ranged: isRanged };
}


function markBossPhysicalHit(m) {
    if (m && m.boss && typeof state !== 'undefined') m._lastPhysicalHitTick = state.ticks;
}

var __nativePhysDmg = getPhysicalDmg;   
function consumeArrow() {
    if (!player.eq.arrow || player.eq.arrow.cnt <= 0) {
        
        let invArrow = player.inv.find(i => DB.items[i.id] && DB.items[i.id].isArrow);
        if (invArrow) {
            equipItem(invArrow);
            logSys(`自動裝備了 ${DB.items[invArrow.id].n}。`);
        } else {
            
            let autoBuyCheckbox = document.getElementById('set-auto-buy-arrow');
            if (autoBuyCheckbox && autoBuyCheckbox.checked) {
                let cost = shopPrice(200); 
                if (player.gold >= cost) {
                    player.gold -= cost;
                    gainItem('wpn_22', 1000, true, true);
                    logSys(`自動花費 ${cost} 金幣購買了 1000 銀箭。`);
                    let freshArrow = player.inv.find(i => i.id === 'wpn_22');
                    if (freshArrow) equipItem(freshArrow);
                } else {
                    logCombat(`沒有箭矢，且金幣不足無法自動購買！`, 'miss');
                    return null;
                }
            } else {
                logCombat(`沒有箭矢，無法進行攻擊！`, 'miss');
                return null;
            }
        }
    }
    
    
    let arrowId = player.eq.arrow.id;
    if (arrowId !== 'wpn_shaha_arrow' && !(DB.items[arrowId] && DB.items[arrowId].noConsume)) {   
        player.eq.arrow.cnt--;
        if (player.eq.arrow.cnt <= 0) {
            player.eq.arrow = null; 
        }
    }
    renderTabs(); 
    return DB.items[arrowId];
}


const WAND_LIGHTARROW_IDS = ['wpn_oakwand', 'wpn_38', 'wpn_witchwand', 'wpn_manawand', 'wpn_crystalwand', 'wpn_baless', 'wpn_wand_rasta', 'wpn_red_crystalwand', 'wpn_laia_wand', 'wpn_icequeen_wand', 'wpn_demon_scythe', 'wpn_darkmage_wand', 'wpn_baphomet_wand', 'wpn_illu_wand', 'wpn_demon_wand_hidden', 'wpn_dark_crystalball', 'wpn_steel_manawand_blue', 'relic_amp_staff', 'relic_elder_thunder', 'relic_cerberus_wand', 'relic_evillizard_eye', 'relic_lightbeam_wand', 'relic_warlock_grimoire', 'relic_windking_roar', 'relic_rockmage_secret', 'wpn_onmyoji_fan', 'relic_sr_kyuubi_wand', 'relic_water_orb', 'relic_unsealed_baphomet_wand', 'wpn_angel_wand'];   

function equipmentBaseId(item) {
    const id = typeof item === 'string' ? item : item && item.id;
    const def = id && DB.items[id];
    return def && def.relicBase && DB.items[def.relicBase] ? def.relicBase : id;
}
const RESONANCE_WEAPON_BASES = new Set(WAND_LIGHTARROW_IDS);
function isResonanceWeapon(item) { return RESONANCE_WEAPON_BASES.has(equipmentBaseId(item)); }
function wandLightArrowProc(target) {
    if (player.classicMode) return;   
    let wpn = player.eq.wpn;
    if (!wpn || !isResonanceWeapon(wpn.id)) return;
    let _ms = hasMastery('m_strike');   
    if (Math.random() >= (((_ms ? player.d.str : player.d.int) || 0) / 60)) return;   
    
    let t = (target && target.curHp > 0) ? target : null;
    if (!t) {
        let alive = mapState.mobs.filter(m => m && m.curHp > 0);
        if (alive.length === 0) return;
        t = alive[Math.floor(Math.random() * alive.length)];
    }
    if (_ms) { procMagicStrike(t); return; }   
    procLightArrow(t);
}

function procLightArrow(t) {
    let sk = DB.skills['sk_lightarrow'];
    if (!sk || !t || t.curHp <= 0) return;
    let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
    let mrFactor = hasMastery('m_resonance') ? 1 : mrMult(effMr);   
    let isCrit = Math.random() * 100 < player.d.magicCrit;
    let _procWpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    let spCoef = weaponMagicDamageCoef(player.d, _procWpn, t, sk.ele || 'none');
    let mageDmgMult = 1.0;
    let magicCritMult = isCrit ? (1 + player.d.magicCritDmg / 100) : 1.0;
    let baseMagicDmg = roll(sk.dmgDice[0], sk.dmgDice[1]);
    let core = magicBaseDamage(baseMagicDmg, player.d, sk.dmgBase || 0, true) * spCoef * magicCritMult;
    let d = Math.floor(core * mrFactor);
    d = Math.max(1, d);   
    d = Math.floor(d * mageDmgMult);
    d = Math.max(1, Math.floor(d * wpnEnFinalMult(player.eq.wpn)));   
    d = Math.max(1, Math.floor(d * fragileMult(t)));   
    if (hasMastery('m_resonance')) d = Math.max(1, d + 5);   
    if (typeof equipSkillDmgMult === 'function') d = Math.max(1, Math.floor(d * equipSkillDmgMult(sk, 'sk_lightarrow')));   
    d = Math.max(1, Math.floor(d * rlFuryMult()));   
    if (typeof window.__afkResoMult === 'function') d = Math.max(1, Math.floor(d * window.__afkResoMult(player)));  
    d = illusionMagicDmg(d, false);   
    if (window.AFK_RELIC_WEAPON_BRIDGE) d=window.AFK_RELIC_WEAPON_BRIDGE.nativeSpellHit(t,d,sk,{skillId:'sk_lightarrow',origin:'resonance'});
    t.curHp -= (d=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,d,{nativeRefund:'terror',kind:'magic'}):d));    
    if (window.AFK_RELIC_WEAPON_BRIDGE) window.AFK_RELIC_WEAPON_BRIDGE.nativeSpellAfter(t,d,'magic');
    if (player.dead) return;  
    if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, d, 'magic');   
    t.justHit = 'magic';
    if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
    mobWake(t);
    player.mp = Math.min(player.mmp, player.mp + Math.max(1, Math.floor(d / (hasMastery('m_resonance') ? 5 : 10))));   
    updateUI();
    logCombat(`<span class="text-cyan-300 font-bold">【共鳴】</span>光箭對 <span class="${getMobColor(t.lv)}">${t.n}</span> 造成 <span class="${isCrit ? 'text-yellow-500 font-bold' : 'text-cyan-300'}">${d}</span> 點傷害。${isCrit ? ' (爆擊!)' : ''}`, 'magic');
    if (t.curHp <= 0) {
        let realIdx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
        if (realIdx !== -1) killMob(realIdx);
    } else {
        renderMobs();
    }
    
    if (player._setWitch5) {
        player._witchResCnt = (player._witchResCnt || 0) + 1;
        if (player._witchResCnt >= 5) { player._witchResCnt = 0; if (typeof stormBuffTick === 'function' && DB.skills['sk_blizzard']) stormBuffTick(DB.skills['sk_blizzard'], true); }
    }
}

function procMoonburst(t) {
    if (!t || t.curHp <= 0) return;
    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    let en = capWpnEn((player.eq.wpn && player.eq.wpn.en) || 0);
    let _cm = elementCounterMult('wind', t.e);   
    let counterTxt = (_cm > 1) ? ' <span class="text-emerald-300 font-bold">(剋屬性!)</span>' : (_cm < 1 ? ' <span class="text-rose-300 font-bold">(被剋!)</span>' : '');
    let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;   
    let core = magicBaseDamage(roll(1, 30) + 2 * en, player.d, 0, true) * weaponMagicDamageCoef(player.d, wpn, t, 'wind');   
    let mbDmg = Math.max(1, Math.floor(core * mrMult(effMr)));   
    mbDmg = Math.max(1, Math.floor(mbDmg * fragileMult(t) * _cm));   
    mbDmg = Math.max(1, Math.floor(mbDmg * enhanceWpnFinalMult(en, wpn)));   
    mbDmg = Math.max(1, Math.floor(mbDmg * rlFuryMult()));   
    if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;   
    if (window.AFK_RELIC_WEAPON_BRIDGE) mbDmg=window.AFK_RELIC_WEAPON_BRIDGE.nativeSpellHit(t,mbDmg,{ele:'wind',n:'月光爆裂'},{origin:'proc'});
    t.curHp -= (mbDmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,mbDmg,{nativeRefund:'terror',kind:'magic'}):mbDmg));    
    if (window.AFK_RELIC_WEAPON_BRIDGE) window.AFK_RELIC_WEAPON_BRIDGE.nativeSpellAfter(t,mbDmg,'magic');
    if (player.dead) return;  
    if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, mbDmg, 'magic');   
    t.justHit = 'wind';
    logCombat(`<span class="font-bold" style="color:#67e8f9;text-shadow:0 0 6px #06b6d4;">【月光爆裂】</span>對 <span class="${getMobColor(t.lv)}">${t.n}</span> 造成 ${mbDmg} 點風屬性傷害！${counterTxt}`, 'player-special');
    if (t.curHp <= 0) {
        let realIdx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
        if (realIdx !== -1) killMob(realIdx);
    } else {
        renderMobs();
    }
}

function moonburstProc(target) {
    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    if (!wpn || wpn.eff !== 'moonburst') return;
    if (Math.random() >= 0.08) return;
    let t = (target && target.curHp > 0) ? target : null;
    if (!t) {
        let alive = mapState.mobs.filter(m => m && m.curHp > 0);
        if (alive.length === 0) return;
        t = alive[Math.floor(Math.random() * alive.length)];
    }
    procMoonburst(t);
}


function procMagicStrike(t, isSpread) {
    if (!t || t.curHp <= 0) return;
    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    let dice = wpn ? (t.s === 'L' ? wpn.dmgL : wpn.dmgS) : 2;
    let res = getPhysicalDmg(dice, t, wpn, null, true);   
    t.curHp -= (res.dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,res.dmg,{kind:'melee'}):res.dmg));  
    t.justHit = getWpnEle(player.eq.wpn, wpn);
    mobWake(t);
    
    let mark = res.crit ? '會心一擊' : '重擊';
    logCombat(`<span class="font-bold" style="color:#d8b4fe;text-shadow:0 0 6px #a855f7;">【${isSpread ? '擴散魔擊' : '魔擊'}】</span>對 <span class="${getMobColor(t.lv)}">${t.n}</span> 造成 ${res.dmg} 點傷害（${mark}!）。`, res.crit ? 'player-crit' : 'player-special');
    if (t.curHp <= 0) {
        let realIdx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
        if (realIdx !== -1) killMob(realIdx);
    } else {
        renderMobs();
    }
    if (!isSpread && hasMastery('m_strike')) {   
        let _all = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead);
        if (_all.length) {
            logCombat(`<span class="font-bold" style="color:#e9d5ff;text-shadow:0 0 8px #a855f7;">【魔擊精通】</span>魔力向四方擴散！`, 'player-special');
            _all.forEach(m => procMagicStrike(m, true));
        }
    }
}


function relicAuraTick() {
    if (!player || player.dead || !player.eq) return;
    let live = mapState.mobs ? mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead) : [];
    if (!live.length) return;
    
    let _auraSrcs = [{ eq: player.eq, tag: '' }];
    GiranPartyView.combatAllies().forEach(a => { if (a && !a._downed && (a.curHp || 0) > 0 && a.eq) _auraSrcs.push({ eq: a.eq, tag: `協力·${a._allyName}·` }); });
    for (let _s of _auraSrcs) for (let k in _s.eq) {
        let e = _s.eq[k]; if (!e) continue; let d = DB.items[e.id];
        
        
        if (d && d.auraSkill && d.auraSkill.skId && (state.ticks % (d.auraSkill.interval || 100)) === 0) {
            let _fm = mapState.mobs.find(m => m && m.curHp > 0 && !m._dead);
            if (_fm && typeof procFreeMagicSkill === 'function') {
                logCombat(`<span class="font-bold" style="color:#facc15;text-shadow:0 0 6px #ca8a04;">【${_s.tag}${d.n}】</span>雷雲翻湧，${DB.skills[d.auraSkill.skId] ? DB.skills[d.auraSkill.skId].n : ''}傾瀉而下！`, 'player-special');
                procFreeMagicSkill(_fm, d.auraSkill.skId, 0, false, d);
            }
        }
        if (!d || !d.auraDmg) continue;
        let a = d.auraDmg, iv = a.interval || 20, dmg = a.dmg || 0;
        if (dmg <= 0 || (state.ticks % iv) !== 0) continue;
        let names = [];
        mapState.mobs.forEach(m => {
            if (!m || m.curHp <= 0 || m._dead) return;
            let _cardAura=window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(window.AFK_CARD_COMBAT.ownerOfEquipment(_s.eq),m,dmg,{kind:'dot'}):dmg; m.curHp -= _cardAura; m.justHit   = (a.ele && a.ele !== 'none') ? a.ele : 'magic'; mobWake(m);
            names.push(`<span class="${getMobColor(m.lv)}">${m.n}</span> ${_cardAura}`);  
        });
        if (names.length) logCombat(`<span class="font-bold" style="color:#a3e635;text-shadow:0 0 6px #65a30d;">【${_s.tag}${d.n}】</span>${names.join('、')}`, 'dot');
        
        mapState.mobs.filter(m => m && m.curHp <= 0 && !m._dead).map(m => m.uid).forEach(uid => {
            let idx = mapState.mobs.findIndex(m => m && m.uid === uid && m.curHp <= 0 && !m._dead);
            if (idx !== -1) killMob(idx);
        });
    }
    if (!state.ff) renderMobs();
}

function magicStrikeProc(target) {
    if (player.classicMode) return;   
    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    if (!wpn || wpn.eff !== 'magicstrike') return;
    if (Math.random() >= ((player.d.str || 0) / 60)) return;   
    let t = (target && target.curHp > 0) ? target : null;
    if (!t) {
        let alive = mapState.mobs.filter(m => m && m.curHp > 0);
        if (alive.length === 0) return;
        t = alive[Math.floor(Math.random() * alive.length)];
    }
    procMagicStrike(t);
}

function rapidfireProc(arrowData, forceProc, classicOk) {
    if (player.classicMode && !classicOk) return;   
    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    if (!wpn || !wpn.rapidfire) return;
    if (!forceProc && roll(1, 100) > wpn.rapidfire) return;
    let _rfMax = hasMastery('e_rapid') ? 5 : 3;
    let _rfN = wpn.rapidCount ? (wpn.rapidFixed ? wpn.rapidCount : roll(1, Math.max(_rfMax, wpn.rapidCount))) : (wpn.rapidMax ? _rfMax : roll(1, _rfMax));       
    for (let _r = 0; _r < _rfN; _r++) {
        let _alive = [];
        mapState.mobs.forEach((m, i) => { if (m && m.curHp > 0) _alive.push(i); });
        if (_alive.length === 0) break;
        let _ti = _alive[Math.floor(Math.random() * _alive.length)];
        let _t = mapState.mobs[_ti];
        if (typeof playArrowFx === 'function') playArrowFx(player, _t, _r * 45);   
        
        let _dice = _t.s === 'L' ? wpn.dmgL : wpn.dmgS;
        if (arrowData) _dice = _t.s === 'L' ? (wpn.dmgL + arrowData.dmgL) : (wpn.dmgS + arrowData.dmgS);
        let _res = getPhysicalDmg(_dice, _t, wpn, arrowData);
        if (!_res.hit) {
            if (typeof vfxMiss === 'function') vfxMiss(_t);
            logCombat(`【連射】箭矢射向 <span class="${getMobColor(_t.lv)}">${_t.n}</span> 但未命中。`, 'miss');
            continue;
        }
        let _rfMult = player._setGale5 ? (hasMastery('e_rapid') ? 1.00 : 0.80) : (hasMastery('e_rapid') ? 0.50 : 0.30);
        if (wpn.rapidArrowPct) _rfMult = Math.max(_rfMult, wpn.rapidArrowPct / 100);       
        let _rfDmg = Math.max(1, Math.floor(_res.dmg * _rfMult));
        if (wpn.rapidTrue) _rfDmg = Math.max(_rfDmg, Math.floor(((_t.s === 'L' ? wpn.dmgL : wpn.dmgS) + (wpn.dmgBonus || 0) + ((player.d && player.d.rangedDmg) || 0)) * _rfMult));    
        _t.curHp -= (_rfDmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,_t,_rfDmg,{nativeRefund:'terror',kind:'ranged'}):_rfDmg));    
        if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(_t, _rfDmg, 'ranged');   
        if (wpn.bonespike && _t.curHp > 0) _t._bonespike = Math.min(10, (_t._bonespike || 0) + 1);   
        _t.justHit = getWpnEle(player.eq.wpn, wpn);
        mobWake(_t);
        
        let _mark = (_res.heavy && _res.crit) ? '會心一擊' : (_res.crit ? '爆擊' : (_res.heavy ? '重擊' : ''));
        logCombat(`【連射】箭矢命中 <span class="${getMobColor(_t.lv)}">${_t.n}</span>，造成 ${_rfDmg} 點傷害${_mark ? '（' + _mark + '!）' : ''}。`, _res.crit ? 'player-crit' : (_res.heavy ? 'player-heavy' : 'player'));
        if (_t.curHp <= 0) killMob(_ti);
        moonburstProc(_t);   
    }
    renderMobs();
}

function hurtRapidfireProc() {
    if (!player || player.dead || player.hp <= 0 || !player.eq || !player.eq.wpn) return;
    let wpn = DB.items[player.eq.wpn.id];
    if (!wpn || !wpn.hurtRapidfire || !wpn.isBow) return;
    let arrowData = consumeArrow();
    if (!arrowData) return;
    logCombat(`<span class="font-bold" style="color:#fcd34d;text-shadow:0 0 6px #a16207;">【${wpn.n}】</span>承受衝擊後立刻反射連射！`, 'player-special');
    rapidfireProc(arrowData, true, true);
}

function _isArmguard(shRef) { return !!(shRef && DB.items[shRef.id] && DB.items[shRef.id].armguard); }

function procCounter(t) {
    if (player.classicMode) return;   
    if (!t || t.curHp <= 0) return;
    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    let dice = wpn ? (t.s === 'L' ? wpn.dmgL : wpn.dmgS) : 2;
    let res = getPhysicalDmg(dice, t, wpn, null, false, true, false, hasMastery('k_counter'));   
    let dmg = Math.max(1, Math.floor(res.dmg * (hasMastery('k_counter') ? 0.65 : 0.50)));   
    if (player.buffs.sk_counter_barrier > 0 && player.eq.wpn && getWeaponTags(player.eq.wpn.id).includes('單手劍')) dmg = Math.max(1, Math.floor(dmg * 2));   
    if (player.buffs.sk_counter_barrier > 0 && wpn && wpn.counterBarrierX2) dmg = Math.max(1, Math.floor(dmg * 2));   
    t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,dmg,{kind:window.AFK_CARD_COMBAT.physicalKind(player)}):dmg));  
    t.justHit = getWpnEle(player.eq.wpn, wpn);
    mobWake(t);
    if (t.curHp > 0 && hasMastery('k_counter')) wearHardSkin(t, null, false, false, true);   
    let mark = res.crit ? '（爆擊!）' : '';
    logCombat(`<span class="font-bold" style="color:#fbbf24;text-shadow:0 0 6px #f59e0b;">【反擊】</span>對 <span class="${getMobColor(t.lv)}">${t.n}</span> 造成 ${dmg} 點傷害${mark}。`, 'player');
    let idx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (t.curHp <= 0) { if (idx !== -1) killMob(idx); }
    else renderMobs();
}

function procIai(t) {
    if (player.classicMode) return;   
    if (!t || t.curHp <= 0) return;
    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    let dice = wpn ? (t.s === 'L' ? wpn.dmgL : wpn.dmgS) : 2;
    let res = getPhysicalDmg(dice, t, wpn, null, false, false, true, hasMastery('k_counter') || !!(wpn && wpn.iaiCrit));   
    if (hasMastery('k_counter')) res.dmg = Math.max(1, Math.floor(res.dmg * 1.3));   
    if (player.buffs.sk_counter_barrier > 0 && player.eq.wpn && getWeaponTags(player.eq.wpn.id).includes('武士刀')) res.dmg = Math.max(1, Math.floor(res.dmg * 2));   
    t.curHp -= (res.dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,res.dmg,{kind:window.AFK_CARD_COMBAT.physicalKind(player)}):res.dmg));  
    t.justHit = getWpnEle(player.eq.wpn, wpn);
    mobWake(t);
    wearHardSkin(t, null, res.heavy, false, hasMastery('k_counter'));   
    let mark = (res.heavy && res.crit) ? '會心一擊' : (res.crit ? '爆擊' : (res.heavy ? '重擊' : ''));
    logCombat(`<span class="font-bold" style="color:#a5f3fc;text-shadow:0 0 6px #06b6d4;">【居合】</span>對 <span class="${getMobColor(t.lv)}">${t.n}</span> 造成 ${res.dmg} 點傷害${mark ? '（' + mark + '!）' : ''}。`, 'player');
    let idx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (t.curHp <= 0) { if (idx !== -1) killMob(idx); }
    else renderMobs();
}

function comboTriggerChance(owner, wpn, wpnRef) {
    if (!wpn || wpn.eff !== 'combo') return 0;
    let chance = Math.max(0, Number(wpn.comboRate) || 0);
    let ref = wpnRef || (owner && owner.eq && owner.eq.wpn);
    let tags = ref && typeof getWeaponTags === 'function' ? getWeaponTags(ref.id) : [];
    if (owner && owner._setShadow3 && (tags.includes('鋼爪') || tags.includes('雙刀'))) chance += 20;
    return Math.min(100, chance);
}


function weakExposeMaxLayers() { return hasMastery('k_chainblade') ? 5 : 3; }   
function playerCanWeakExpose() {
    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    if (!wpn || wpn.isBow || wpn.ranged) return false;   
    return !!wpn.weakExpose || hasMastery('k_weakness');   
}
function applyPlayerWeakExpose(target) {
    if (!target || target.curHp <= 0) return;
    if (!playerCanWeakExpose()) return;
    let always = hasMastery('k_chainblade') || hasMastery('k_weakness');   
    if (!always && Math.random() >= 0.12) return;
    let before = target.weakExpose || 0;
    target.weakExpose = Math.min(weakExposeMaxLayers(), before + 1);
}

function weakExposeDmgMult(m) { return (hasMastery('k_chainblade') && m && m.weakExpose > 0) ? (1 + 0.1 * Math.min(5, m.weakExpose)) : 1; }

function effHpCost(sk) {
    if (sk && sk.hpCost && player && player._setDragonblood3 && player.buffs) player.buffs.sk_set_dragonscion = 100;   
    return Math.ceil((sk.hpCost || 0) * (hasMastery('k_dragonblood') ? 0.5 : 1));
}

function dragonExtraAttackProc(target) {
    let n = (player.d && player.d.equipExtraAtk) || 0;
    if (n <= 0) return;
    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    if (!wpn || wpn.isBow || wpn.ranged) return;   
    for (let i = 0; i < n; i++) {
        let t = (target && target.curHp > 0 && !target._dead) ? target : getTarget();
        if (!t || t.curHp <= 0) return;
        let dice = t.s === 'L' ? wpn.dmgL : wpn.dmgS;
        let res = getPhysicalDmg(dice, t, wpn, null, false, false, false);
        if (!res.hit) { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`<span class="font-bold" style="color:#fbbf24;">【額外攻擊】</span>對 <span class="${getMobColor(t.lv)}">${t.n}</span> 未命中。`, 'miss'); continue; }
        
        t.curHp -= (res.dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,res.dmg,{kind:'melee'}):res.dmg));   t.justHit = getWpnEle(player.eq.wpn, wpn); mobWake(t);
        if (t.curHp > 0) { wearHardSkin(t, player.eq.wpn ? player.eq.wpn.id : null, res.heavy, false, true, player.classicMode); applyPlayerWeakExpose(t); }
        if (wpn.vampPct && res.dmg > 0) (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(player,Math.floor(res.dmg * wpn.vampPct),wpn) : (player.hp = Math.min(player.mhp, player.hp + Math.floor(res.dmg * wpn.vampPct))))  ;
        let mark = (res.heavy && res.crit) ? '會心一擊' : (res.crit ? '爆擊' : (res.heavy ? '重擊' : ''));
        logCombat(`<span class="font-bold" style="color:#fbbf24;text-shadow:0 0 6px #d97706;">【額外攻擊】</span>追擊 <span class="${getMobColor(t.lv)}">${t.n}</span>，造成 ${res.dmg} 點傷害${mark ? '（' + mark + '!）' : ''}。`, 'player');
        let idx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
        if (t.curHp <= 0) { if (idx !== -1) killMob(idx); }
        else renderMobs();
    }
}
function procCombo(t, fullDmg) {
    if (!t || t.curHp <= 0 || t._dead) return;
    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    let dice = wpn ? (t.s === 'L' ? wpn.dmgL : wpn.dmgS) : 2;
    let res = getPhysicalDmg(dice, t, wpn, null, false, false, false, fullDmg && !!(wpn && wpn.comboForceCrit));   
    if (!res.hit) { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`<span class="font-bold" style="color:#c4b5fd;">【雙擊】</span>追擊 <span class="${getMobColor(t.lv)}">${t.n}</span> 未命中。`, 'miss'); return; }
    if (res.crit && typeof grantCritFuryHaste === 'function') grantCritFuryHaste(player, wpn);   
    
    let _cdmg = res.dmg;
    if (player.buffs && player.buffs.sk_dark_burn > 0 && Math.random() < 0.30) _cdmg = Math.floor(_cdmg * 1.5);
    if (player.buffs && player.buffs.sk_dark_double > 0) {
        let _ct = getWeaponTags(player.eq.wpn ? player.eq.wpn.id : '');
        if (_ct.includes('雙刀') || _ct.includes('鋼爪')) {
            let _cch = 10 + (player.lv >= 45 ? Math.floor((player.lv - 45) / 5) : 0);
            if (Math.random() * 100 < _cch) _cdmg *= 2;
        }
    }
    let dmg = Math.max(1, Math.floor(_cdmg * (fullDmg ? (player._setShadow5 ? 2.0 : 1.0) : (player._setShadow5 ? 1.0 : 0.5))));   
    t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,dmg,{nativeRefund:'terror',kind:window.AFK_CARD_COMBAT.physicalKind(player)}):dmg));    
    if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, dmg, 'melee');   
    t.justHit = getWpnEle(player.eq.wpn, wpn);
    mobWake(t);
    if (t.curHp > 0) wearHardSkin(t, player.eq.wpn ? player.eq.wpn.id : null, res.heavy, false, true, player.classicMode);   
    if (fullDmg && wpn && wpn.mpOnComboHit && player.d) player.mp = Math.min(player.d.mmp || player.mmp || player.mp, player.mp + wpn.mpOnComboHit);   
    let mark = (res.heavy && res.crit) ? '會心一擊' : (res.crit ? '爆擊' : (res.heavy ? '重擊' : ''));
    logCombat(`<span class="font-bold" style="color:#c4b5fd;text-shadow:0 0 6px #8b5cf6;">【雙擊】</span>追擊 <span class="${getMobColor(t.lv)}">${t.n}</span>，造成 ${dmg} 點傷害${mark?'（'+mark+'!）':''}。`, 'player');
    let idx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (t.curHp <= 0) { if (idx !== -1) killMob(idx); }
    else renderMobs();
}

function warriorDualWieldWpnOk(id) {
    if (!id) return false;
    let tags = getWeaponTags(id);
    if (tags.includes('單手鈍器')) return true;
    return player.cls === 'warrior' && hasMastery('k_giantaxe') && tags.includes('雙手鈍器');
}

function effTwoHanded(d, id) {
    if (player.cls === 'warrior' && hasMastery('k_giantaxe') && d && d.type === 'wpn' && getWeaponTags(id).includes('雙手鈍器')) return false;
    return isTwoHandedWpn(d);
}

function titanThreshold() { return (player.cls === 'warrior' && hasMastery('k_rebound')) ? 0.8 : 0.4; }

function dualWieldOffhandOk() {
    return player.cls === 'warrior' && player.skills.includes('sk_warrior_dualaxe')
        && player.eq.wpn && warriorDualWieldWpnOk(player.eq.wpn.id);
}

function dualWieldOffhandAttack(t) {
    if (!t || t.curHp <= 0 || t._dead) return;
    if (!dualWieldOffhandOk() || !player.eq.offwpn) return;
    let owpn = DB.items[player.eq.offwpn.id];
    let dice = owpn ? (t.s === 'L' ? owpn.dmgL : owpn.dmgS) : 2;
    let res = getPhysicalDmg(dice, t, owpn, null, false, false, false, false, player.eq.offwpn);   
    if (!res.hit) { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`<span class="font-bold" style="color:#fbbf24;">【迅猛雙斧】</span>副手追擊 <span class="${getMobColor(t.lv)}">${t.n}</span> 未命中。`, 'miss'); return; }
    
    if (typeof offhandInstakillProc === 'function' && offhandInstakillProc(player.eq.offwpn, owpn, t)) return;
    let dmg = res.dmg;
    if (player.skills.includes('sk_warrior_berserk') && Math.random() < 0.05) dmg *= 2;   
    if (typeof offhandDmgMods === 'function') dmg = offhandDmgMods(owpn, t, dmg);   
    dmg = Math.max(1, dmg);
    t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,dmg,{nativeRefund:'terror',kind:'melee'}):dmg));     if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, dmg, 'melee'); t.justHit = getWpnEle(player.eq.offwpn, owpn); mobWake(t);   
    if (t.curHp > 0) wearHardSkin(t, player.eq.offwpn.id, res.heavy, false, true, player.classicMode);
    if (typeof offhandAfterHit === 'function') offhandAfterHit(player.eq.offwpn, owpn, t, dmg);   
    let mark = (res.heavy && res.crit) ? '會心一擊' : (res.crit ? '爆擊' : (res.heavy ? '重擊' : ''));
    logCombat(`<span class="font-bold" style="color:#fbbf24;text-shadow:0 0 6px #d97706;">【迅猛雙斧】</span>副手 ${owpn.n} 追擊 <span class="${getMobColor(t.lv)}">${t.n}</span>，造成 ${dmg} 點傷害${mark?'（'+mark+'!）':''}。`, 'player');
    let idx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (t.curHp <= 0) { if (idx !== -1) killMob(idx); }
    else renderMobs();
    
    
    if (typeof weaponSpellProc === 'function') weaponSpellProc(t, true, player.eq.offwpn);
}

function syncDualWield() {
    if (player.eq.offwpn && (!dualWieldOffhandOk() || !warriorDualWieldWpnOk(player.eq.offwpn.id))) {
        let e = player.eq.offwpn;
        if (!invMergeBack(e)) player.inv.push(e);   
        player.eq.offwpn = null;
        logSys('副手武器已卸下（不符迅猛雙斧雙持條件）。');
    }
}

function reboundExtraAttack(mob) {
    if (!mob || mob.curHp <= 0 || mob._dead) return;
    let wpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    if (wpn && !wpn.isBow && !wpn.ranged) {
        let dice = mob.s === 'L' ? wpn.dmgL : wpn.dmgS;
        let res = getPhysicalDmg(dice, mob, wpn, null, false, false, false);
        if (res.hit) {
            let dmg = res.dmg;
            if (player.skills.includes('sk_warrior_berserk') && Math.random() < 0.05) dmg *= 2;
            dmg = Math.max(1, dmg);
            mob.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,mob,dmg,{kind:'melee'}):dmg));   mob.justHit = getWpnEle(player.eq.wpn, wpn); mobWake(mob);
            if (mob.curHp > 0) wearHardSkin(mob, player.eq.wpn.id, res.heavy, false, true, player.classicMode);
            logCombat(`<span class="font-bold" style="color:#d6d3d1;text-shadow:0 0 6px #78716c;">【反彈】</span>反擊追打 <span class="${getMobColor(mob.lv)}">${mob.n}</span>，造成 ${dmg} 點傷害。`, 'player');
        } else { if (typeof vfxMiss === 'function') vfxMiss(mob); logCombat(`<span class="font-bold" style="color:#d6d3d1;">【反彈】</span>反擊追打未命中。`, 'miss'); }
    }
    
    
    if (mob.curHp > 0 && player.eq.offwpn && warriorDualWieldWpnOk(player.eq.offwpn.id)) dualWieldOffhandAttack(mob);   
    let idx = mapState.mobs.findIndex(m => m && m.uid === mob.uid);
    if (mob.curHp <= 0 && idx !== -1) killMob(idx);
}


function witchIceLance() {
    let sk = DB.skills['sk_ice_lance'];
    if (!sk) return;
    let t = getTarget();
    if (!t || t.curHp <= 0 || t._dead) {
        let alive = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead);
        if (!alive.length) return;
        t = alive[Math.floor(Math.random() * alive.length)];
    }
    let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;
    let mrFactor = mrMult(effMr);
    let isCrit = Math.random()*100 < player.d.magicCrit;
    let _procWpn = player.eq.wpn ? DB.items[player.eq.wpn.id] : null;
    let spCoef = weaponMagicDamageCoef(player.d, _procWpn, t, 'water');
    let mageMult = 1.0;   
    let critMult = isCrit ? (1 + player.d.magicCritDmg/100) : 1;
    let core = magicBaseDamage(roll(sk.dmgDice[0], sk.dmgDice[1]), player.d, sk.dmgBase || 0, true) * spCoef * critMult;
    let dmg = Math.max(1, Math.floor(core * mrFactor));
    dmg = Math.max(1, Math.floor(dmg * elementCounterMult('water', t.e)));   
    dmg = Math.floor(dmg * mageMult);
    dmg = Math.max(1, Math.floor(dmg * rlFuryMult()));   
    dmg = Math.max(1, Math.floor(dmg * fragileMult(t)));
    dmg = Math.max(1, Math.floor(dmg * wpnEnFinalMult(player.eq.wpn)));   
    t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,dmg,{kind:'magic'}):dmg));  
    t.justHit = 'water';
    if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;
    mobWake(t);
    if (sk.freeze) applyMobStatus(t, { kind:'freeze', pbase:sk.freeze, dur:6 }, sk.n);
    logCombat(`<span class="font-bold" style="color:#7dd3fc;text-shadow:0 0 6px #0ea5e9;">【冰矛圍籬】</span>對 <span class="${getMobColor(t.lv)}">${t.n}</span> 造成 ${dmg} 點傷害。${isCrit ? ' (爆擊!)' : ''}`, 'magic');
    if (t.curHp <= 0) { let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid); if (ri !== -1) killMob(ri); }
    else renderMobs();
}


function waterVitalHeal(heal, target) {
    let t = target || (typeof player !== 'undefined' ? player : null);   
    if (heal > 0 && t && t.buffs && (t.buffs.sk_elf_watervital || 0) > 0 && (t._waterVitalCd || 0) <= 0) {   
        t._waterVitalCd = 7;   
        try { logCombat('💧 水之元氣發動：治療恢復量加倍！', 'heal'); } catch (e) {}
        return heal * 2;
    }
    return heal;
}


function manaMasteryRefund(spent) {
    if (!spent || spent <= 0) return;
    let give = Math.max(1, Math.floor(spent * 0.10));
    if (player.allies) GiranPartyView.combatAllies().forEach(a => { if (a && (a.mmp || 0) > 0) a.mp = Math.min(a.mmp, (a.mp || 0) + give); });
}


function isWandWeapon(d) { return !!(d && d.type === 'wpn' && (d.isWand || /魔杖|法杖/.test(d.n || '') || (/杖/.test(d.n || '') && !/權杖/.test(d.n || '')))); }   


function mpOnHitAmount(wpn, en) {
    if (!wpn) return 0;
    if (wpn.mpOnHitAmt != null) return wpn.mpOnHitAmt;
    return (wpn.mpOnHitBase || 1) + Math.max(0, (en || 0) - 6);
}



function illuLvMult(a){ return 1; }   
function qiguPlayerAttack(target, wpn) {
    let d = player.d;
    if (target.curHp === target.hp && target.beh === '被動') target._delayTicks = 30;   
    if (wpn && wpn.procInstakill) { let _pk = wpn.procInstakill; let _thp = target.hp || 1; if ((!_pk.maxLv || target.lv <= _pk.maxLv) && tryInstakill(target, { p: _pk.p, tag: _pk.tag || null }, wpn.n, mapState.targetIdx)) { if (_pk.healPct) { (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(player,Math.max(1, Math.floor(_thp * _pk.healPct)),wpn) : (player.hp = Math.min(player.mhp, player.hp + Math.max(1, Math.floor(_thp * _pk.healPct)))))  ; updateUI(); } return; } }   
    if (player.d.instakillFull && target.curHp === target.hp && tryInstakill(target, { p: player.d.instakillFull, tag: null }, '隱蔽的死亡草葉', mapState.targetIdx)) return;   
    let dice = (target.s === 'L') ? wpn.dmgL : wpn.dmgS;
    let ele = 'none';
    { let _qa = player.eq.wpn && getAttrAffix(player.eq.wpn.attr); if (_qa) ele = _qa.ele; }   
    let raw = magicBaseDamage(window.AFK_RELIC_WEAPON_BRIDGE?window.AFK_RELIC_WEAPON_BRIDGE.qiguRoll(player,target,wpn,dice):roll(1,dice),d,d.extraDmg||0,true)   * (window.AFK_RELIC_WEAPON_BRIDGE?window.AFK_RELIC_WEAPON_BRIDGE.qiguCoef(player,wpn,target,ele):weaponMagicDamageCoef(d,wpn,target,ele))  ;
    if (typeof window.__afkQiguFlat === 'function') raw = window.__afkQiguFlat(raw, player, wpn, target, ele);    
    if(window.AFK_RELIC_WEAPON_BRIDGE)raw*=window.AFK_RELIC_WEAPON_BRIDGE.qiguCritMult(player,target,wpn);
    let effMr =   (target.st && target.st.mrhalf > 0) ? (target.mr / 2) : target.mr;
    if (target.st && (target.st.confuse > 0 || target.st.panic > 0)) effMr = Math.max(0, effMr - 10);   
    let ignoreMr = ((typeof _afkM === 'function' ? _afkM(player, 'i_qigu') : player.mastery === 'i_qigu') && wpn.qigu);   
    let dmg = Math.max(1,Math.floor(raw*(ignoreMr?1:mrMult(window.AFK_RELIC_WEAPON_BRIDGE?window.AFK_RELIC_WEAPON_BRIDGE.spellMr(player,wpn,'@qigu',effMr):effMr))));  
    dmg = Math.max(1, Math.floor(dmg * elementCounterMult(ele, target.e)));   
    dmg = Math.max(1, Math.floor(dmg * wpnEnFinalMult(player.eq.wpn)));   
    dmg = Math.max(1, Math.floor(dmg * rlFuryMult()));   
    dmg = Math.max(1, Math.floor(dmg * fragileMult(target) * illuLvMult(player)));   
    if (window.AFK_RELIC_RUNTIME) dmg=window.AFK_RELIC_RUNTIME.spellDamage(player,target,dmg,{ele:wpn.ele||'none'},{main:true,origin:'normal'}); target.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,target,dmg,{nativeRefund:'full',kind:'magic'}):dmg));    
    target.justHit = (ele !== 'none') ? ele : 'magic';
    if (typeof moonShatterOnDamage === 'function') moonShatterOnDamage(player, target, dmg);
    if (target.st && target.st.mrhalf > 0) target.st.mrhalf = 0;
    mobWake(target);
    if (typeof reflectWallOnDamage === 'function') reflectWallOnDamage(target, dmg, 'magic', null);   
    if (player.dead) return;   
    if (target.curHp > 0 && player._setIron5 && typeof ironGuardTaunt === 'function' && ironGuardTaunt(target, player)) logCombat(`<span class="font-bold" style="color:#93c5fd;text-shadow:0 0 6px #3b82f6;">【鐵衛 5/5】</span>嘲諷 <span class="${getMobColor(target.lv)}">${target.n}</span>！（3 秒）`, 'player-special');
    logCombat(`<span class="font-bold" style="color:#c4b5fd;text-shadow:0 0 6px #8b5cf6;">【幻術士】</span>奇古獸對 <span class="${getMobColor(target.lv)}">${target.n}</span> 造成 ${dmg} 點魔法傷害。`, 'magic');
    if (target.curHp <= 0) killMob(mapState.targetIdx); else renderMobs();   
    qiguWeaponProc(target, wpn);        
    wandLightArrowProc(target);         
    
    if (wpn.eff === 'mp_drain' || wpn.mpOnHit) {   
        let _en = capWpnEn((player.eq.wpn && player.eq.wpn.en) || 0);
        player.mp = Math.min(player.mmp, player.mp + mpOnHitAmount(wpn, _en)); updateUI();
    }
    magicStrikeProc(target);            
    weaponSpellProc(target);            
}

 

function qiguWeaponProc(target, wpn) {
    if (!wpn || !wpn.qiguProc || !target || target.curHp <= 0) return;
    let en = capWpnEn((player.eq.wpn && player.eq.wpn.en) || 0);
    if (Math.random() >= (1 + en) / 100) return;   
    let ignoreMr = ((typeof _afkM === 'function' ? _afkM(player, 'i_qigu') : player.mastery === 'i_qigu') && wpn.qigu);   
    let dmg = 0, label = '', cls = 'magic';
    if (wpn.qiguProc === 'phantom') {
        dmg = magicBaseDamage(79 + roll(1, 81), player.d, 0, true) * weaponMagicDamageCoef(player.d, wpn, target, 'none');   
        label = '幻影衝擊'; cls = 'player-special';
    } else if (wpn.qiguProc === 'mindbreak') {
        let effMr = (target.st && target.st.mrhalf > 0) ? (target.mr / 2) : target.mr;
        dmg = Math.max(1, Math.floor(magicBaseDamage((player.mmp || 0) * 0.05, player.d, 0, true) * weaponMagicDamageCoef(player.d, wpn, target, 'none') * (ignoreMr ? 1 : mrMult(effMr))));   
        label = '心靈破壞';
    } else return;
    dmg = Math.max(1, Math.floor(dmg * fragileMult(target) * illuLvMult(player) * enhanceWpnFinalMult(en, wpn)));   
    dmg = (typeof window.__afkIlluWpnFix === 'function' && window.__afkIlluWpnFix()) ? illusionMagicDmg(dmg, true) : dmg;     target.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,target,dmg,{nativeRefund:'terror',kind:'magic'}):dmg));     if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(target, dmg, 'magic'); target.justHit = 'magic'; mobWake(target);   
    logCombat(`<span class="font-bold" style="color:#a78bfa;text-shadow:0 0 6px #7c3aed;">【${label}】</span>對 <span class="${getMobColor(target.lv)}">${target.n}</span> 造成 ${dmg} 點傷害！`, cls);
    if (target.curHp <= 0) killMob(mapState.targetIdx); else renderMobs();
}
