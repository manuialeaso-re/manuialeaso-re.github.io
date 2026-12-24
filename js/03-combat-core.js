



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
    if (!_dps.allies[k]) _dps.allies[k] = { name: ally._allyName || (typeof allyName === 'function' ? allyName(ally) : '\u50ad\u5175'), dmg: 0 };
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
    return { slot: (ally._slot != null ? String(ally._slot) : (ally._allyName || 'ally')), name: ally._allyName || '\u50ad\u5175' };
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
        if (!_dps.allies[k]) _dps.allies[k] = { name: src.name || '\u50ad\u5175', dmg: 0 };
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
            let _dur = _sec >= 60 ? Math.floor(_sec / 60) + ' \u5206 ' + (_sec % 60) + ' \u79d2' : _sec + ' \u79d2';
            logSys('<span class="text-cyan-300 font-bold">\u23e9 \u639b\u6a5f\u88dc\u8dd1\u5b8c\u6210\uff1a</span>\u5df2\u88dc\u4e0a ' + _dur + ' \u7684\u9032\u5ea6' + (_gd > 0 ? ('\uff0c\u91d1\u5e63 +' + _gd.toLocaleString()) : '') + '\u3002');
            
            let _gains = [];
            let _invAfter = _ffInventoryCounts();
            new Set([...Object.keys(_acc.invStart || {}), ...Object.keys(_invAfter)]).forEach(id => {
                let n = (_invAfter[id] || 0) - ((_acc.invStart || {})[id] || 0);
                if (n > 0 && DB.items[id]) _gains.push({ id: id, n: n });
            });
            if (_gains.length) {
                logSys(`<span class="sys-item-gain">\u639b\u6a5f\u671f\u9593\u7372\u5f97\uff1a` + _gains
                    .map(g => `<span class="${getItemColor({ id: g.id, en: 0 })} font-bold">${DB.items[g.id].n} ×${g.n}</span>`)
                    .join('\u3001') + `</span>`);
            }
        } catch (e) {}
    }
    if (_acc.aborted && typeof logSys === 'function') {
        logSys('<span class="text-red-400 font-bold">\u88dc\u8dd1\u9023\u7e8c\u767c\u751f\u932f\u8aa4\uff0c\u5df2\u505c\u6b62\u5269\u9918\u88dc\u8dd1\uff0c\u907f\u514d\u9032\u5ea6\u5361\u5728\u91cd\u8907\u88dc\u8dd1\uff1b\u8acb\u91cd\u65b0\u6574\u7406\u5f8c\u78ba\u8a8d\u3002</span>');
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
    el.innerHTML = '<div class="ff-progress-head"><span class="ff-progress-spinner" aria-hidden="true"></span><span class="ff-progress-title">\u88dc\u8dd1\u4e2d</span><span class="ff-progress-percent">0%</span></div><div class="ff-progress-track"><div class="ff-progress-fill"></div></div>';
    document.body.appendChild(el);
    _ffProgressEl = el;
    return el;
}

function _ffProgressDuration(ms) {
    let seconds = Math.max(0, Math.ceil((Number(ms) || 0) / 1000));
    if (seconds >= 60) return Math.floor(seconds / 60) + ' \u5206 ' + (seconds % 60) + ' \u79d2';
    return seconds + ' \u79d2';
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
    if (title) title.textContent = remainMs >= TICK_MS ? '\u88dc\u8dd1\u4e2d\uff0c\u5269\u9918 ' + _ffProgressDuration(remainMs) : '\u88dc\u8dd1\u5b8c\u6210\uff0c\u6b63\u5728\u6574\u7406\u6536\u76ca';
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
                if(gained>0)logCombat('\u6bd2\u6db2\u5316\u8eab\u6c72\u53d6\u6bd2\u7d20\uff0c\u6062\u5fa9 '+gained+' \u9edeHP\u3002','player');
                if(player.hp<=0){killPlayer();return;}
            } else {
                let _pheal = Math.max(1,Math.floor(_pdmg*player.d.poisonHealMult));
                player.hp = Math.min(player.mhp,player.hp-_pdmg+_pheal);
                logCombat('\u6bd2\u6db2\u5316\u8eab\u6c72\u53d6\u6bd2\u7d20\uff1a\u53d7\u5230\u5287\u6bd2\u50b7\u5bb3 '+_pdmg+' \u9ede\uff0c\u6062\u5fa9 '+_pheal+' \u9edeHP\u3002','player');
            }  
            updateUI();
        } else {
            { let rd=_pdmg; if (window.AFK_RELIC_RUNTIME) rd=window.AFK_RELIC_RUNTIME.incoming(player,rd,null,{kind:'dot',dotKind:'poison',direct:false}); player.hp-=rd; if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.afterIncoming(player,rd,null); }  
            if (typeof dotMpRefundTo === 'function') dotMpRefundTo(player, _pdmg);   
            logCombat(`\u4f60\u53d7\u5230\u5287\u6bd2\u50b7\u5bb3 ${_pdmg} \u9ede\u3002`, 'enemy');
            if(player.hp <= 0) { killPlayer(); return; }
            updateUI();
        }
    }
    if(player.statuses.burn > 0 && state.ticks % player.statuses.burnTick === 0 && !inAbsBarrier()) {
        { let rd=player.statuses.burnDmg; if (window.AFK_RELIC_RUNTIME) rd=window.AFK_RELIC_RUNTIME.incoming(player,rd,null,{kind:'dot',dotKind:'burn',direct:false}); player.hp-=rd; if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.afterIncoming(player,rd,null); }  
        if (typeof dotMpRefundTo === 'function') dotMpRefundTo(player, player.statuses.burnDmg);   
        logCombat(`\u4f60\u53d7\u5230\u707c\u71d2\u50b7\u5bb3 ${player.statuses.burnDmg} \u9ede\u3002`, 'enemy');
        if(player.hp <= 0) { killPlayer(); return; }
        updateUI();
    }
    if(player.statuses.scald > 0 && state.ticks % player.statuses.scaldTick === 0 && !inAbsBarrier()) {
        { let rd=player.statuses.scaldDmg; if (window.AFK_RELIC_RUNTIME) rd=window.AFK_RELIC_RUNTIME.incoming(player,rd,null,{kind:'dot',dotKind:'scald',direct:false}); player.hp-=rd; if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.afterIncoming(player,rd,null); }  
        if (typeof dotMpRefundTo === 'function') dotMpRefundTo(player, player.statuses.scaldDmg);   
        logCombat(`\u4f60\u53d7\u5230\u71d9\u50b7\u50b7\u5bb3 ${player.statuses.scaldDmg} \u9ede\u3002`, 'enemy');
        if(player.hp <= 0) { killPlayer(); return; }
        updateUI();
    }
    if(player.statuses.bleed > 0 && state.ticks % player.statuses.bleedTick === 0 && !inAbsBarrier()) {
        { let rd=player.statuses.bleedDmg; if (window.AFK_RELIC_RUNTIME) rd=window.AFK_RELIC_RUNTIME.incoming(player,rd,null,{kind:'dot',dotKind:'bleed',direct:false}); player.hp-=rd; if (window.AFK_RELIC_RUNTIME) window.AFK_RELIC_RUNTIME.afterIncoming(player,rd,null); }  
        if (typeof dotMpRefundTo === 'function') dotMpRefundTo(player, player.statuses.bleedDmg);   
        logCombat(`\u4f60\u53d7\u5230\u51fa\u8840\u50b7\u5bb3 ${player.statuses.bleedDmg} \u9ede\u3002`, 'enemy');
        if(player.hp <= 0) { killPlayer(); return; }
        updateUI();
    }

    
    if (player.buffs) for (let _ssid of STORM_BUFF_SKILLS) { let _ssk = DB.skills[_ssid]; if (player.buffs[_ssid] > 0 && _ssk && state.ticks % (_ssk.stormInterval || 40) === 0) stormBuffTick(_ssk); }

    let alerts = [];
    if(player.statuses.stun > 0) alerts.push("\u6688\u7729\u4e2d");
    if(player.statuses.freeze > 0) alerts.push("\u51b0\u51cd\u4e2d");
    if(player.statuses.stone > 0) alerts.push("\u77f3\u5316\u4e2d");
    if(player.statuses.paralyze > 0) alerts.push("\u9ebb\u75fa\u4e2d");
    if(player.statuses.bind > 0) alerts.push(isRangedArmed(player) ? "\u675f\u7e1b\u4e2d\uff08\u9060\u8ddd\u96e2\u4e0d\u53d7\u5f71\u97ff\uff09" : "\u675f\u7e1b\u4e2d\uff08\u7121\u6cd5\u4e00\u822c\u653b\u64ca\uff09");   
    if(player.statuses.silence > 0) alerts.push("\u6c89\u9ed8\u4e2d");
    if(player.statuses.magicseal > 0) alerts.push("\u9b54\u6cd5\u5c01\u5370\u4e2d");
    if(player.statuses.poison > 0) alerts.push("\u4e2d\u6bd2");
    if(player.statuses.burn > 0) alerts.push("\u707c\u71d2");
    if(player.statuses.scald > 0) alerts.push("\u71d9\u50b7");
    if(player.statuses.bleed > 0) alerts.push("\u51fa\u8840");
    if(player.statuses.sleep > 0) alerts.push("\u6c89\u7761\u4e2d");
    if(player.statuses.weaken > 0) alerts.push("\u5f31\u5316");
    if(player.statuses.disease > 0) alerts.push("\u75be\u75c5");
    if(player.statuses.blind > 0) alerts.push("\u76ee\u76f2");
    if(player.statuses.potionFrost > 0) alerts.push("\u85e5\u6c34\u971c\u5316");
    if(player.statuses.foulWater > 0) alerts.push("\u6c59\u6fc1\u4e4b\u6c34");   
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
                    logSys(`\u72c0\u614b [${buffName}] \u7d50\u675f\u4e86\u3002`);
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

        
        if (m.beh === '\u88ab\u52d5' && m.curHp === m.hp) continue;

        
        if (m._delayTicks > 0) {
            m._delayTicks--;
            continue; 
        }

        
        if (m.transformTo && m.curHp > 0 && !m._dead && m.curHp < m.hp * (m.transformHpPct || 0.5)) { doMobTransform(i); continue; }

        
        if (processMobStatusTick(m, i)) continue;
        
        if (m.boss && !m.siegeEnemy && !m._noBossRegen && m.race !== '\u5efa\u7bc9' && state.ticks % 50 === 0 && m.curHp > 0 && m.curHp < m.hp) {    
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
        
        
        if(m.n === "\u53f2\u5df4\u6258" && (player.buffs.sk_reveal > 0 || player.buffs.sk_helm_str2 > 0) && m.curHp === m.hp) continue;

        
        if (m.wild && m.race === '\u8840\u76df' && m.curHp > 0) {
            if (m.curHp < m.hp * 0.2) {
                if (m._tpCd === undefined) m._tpCd = 30;
                if (--m._tpCd <= 0) {
                    m._tpCd = 30;
                    if (Math.random() < 0.1) {
                        logCombat(`<span class="${getMobColor(m.lv)}">${m.n}</span> \u65bd\u653e \u50b3\u9001\u8853\uff0c\u812b\u96e2\u4e86\u6230\u9b25\uff08\u672a\u88ab\u64ca\u6bba\uff0c\u4f60\u6c92\u6709\u7372\u5f97\u7d93\u9a57\u503c\u3001\u91d1\u9322\u8207\u6389\u843d\u7269\uff09\u3002`, 'enemy');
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
                let _wsk = { skn: '\u738b\u8005\u9707\u76ea', dmg: [m.dmg[0], Math.max(1, Math.round(m.dmg[1] * 1.2))], db: Math.round((m.db || 0) * 1.2), alwaysHit: true };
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
                logCombat(`${_h.skName} \u70ba\u5168\u968a\u56de\u5fa9\u4e86 ${heal} \u9ede HP\u3002${_h.msg || ''}`, 'heal');
                if(_h.ticksLeft <= 0) { delete player.hots[_hsk]; logCombat(`${_h.skName} \u7684\u6301\u7e8c\u56de\u5fa9\u6548\u679c\u7d50\u675f\u3002`, 'heal'); }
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
    king_baranka_room:  { boss: 'de_king_baranka', minion: 'de_train_hellhound', name: '\u9b54\u7378\u8ecd\u738b\u4e4b\u5ba4' },
    law_king_room:      { boss: 'de_king_laia',    minion: 'de_lab_mage',        name: '\u6cd5\u4ee4\u8ecd\u738b\u4e4b\u5ba4' },
    necro_king_room:    { boss: 'de_king_heruby',  minion: 'de_necro_warlock',   name: '\u51a5\u6cd5\u8ecd\u738b\u4e4b\u5ba4' },
    assassin_king_room: { boss: 'de_king_slayer',  minion: 'de_gate_soldier',    name: '\u6697\u6bba\u8ecd\u738b\u4e4b\u5ba4' },
    
    thebes_temple:      { dual: true, bosses: ['thebes_horus', 'thebes_anubis'], key: 'item_thebes_altar_key', name: '\u5e95\u6bd4\u65af\u6b50\u897f\u91cc\u65af\u796d\u58c7' },
    
    tikal_altar:        { dual: true, bosses: ['tikal_boss_m', 'tikal_boss_f'], key: 'item_tikal_altar_key', name: '\u63d0\u5361\u723e \u5eab\u5eab\u723e\u574e\u796d\u58c7' }
};
const PURE_BOSS_MAPS = ['antaras_lair', 'fafurion_lair', 'valakas_lair', 'king_baranka_room', 'law_king_room', 'necro_king_room', 'assassin_king_room', 'thebes_temple', 'tikal_altar', 'cursed_dark_elf_sanctuary', 'collapsed_elder_council_hall'];   

const SANCT_RESPAWN_COST = { cursed_dark_elf_sanctuary: 'item_dk_book', collapsed_elder_council_hall: 'item_giltas_seal' };

function sanctBossRespawnCharge() {
    let cost = SANCT_RESPAWN_COST[mapState.current];
    if(!cost) return true;
    let d0 = DB.items[cost];
    let bossName = (mapState.current === 'collapsed_elder_council_hall') ? '\u51a5\u7687\u4e39\u7279\u65af' : '\u5409\u723e\u5854\u65af';
    let ci = player.inv.findIndex(x => x && x.id === cost && (x.cnt || 1) >= 1);
    if(ci < 0) {   
        logSys(`<span class="text-amber-300">\u4f60\u8eab\u4e0a\u5df2\u6c92\u6709 ${d0 ? d0.n : cost} \u53ef\u518d\u737b\u796d\u2014\u2014${bossName} \u7684\u5c01\u5370\u4e4b\u529b\u5c07\u4f60\u9010\u51fa\u4e86\u6b64\u5730\u3002</span>`);
        if(typeof setMapSelectors === 'function' && typeof getLastTown === 'function') setMapSelectors(getLastTown());
        if(typeof changeMap === 'function') changeMap(true);
        return false;
    }
    let it = player.inv[ci];
    if((it.cnt || 1) > 1) it.cnt -= 1; else player.inv.splice(ci, 1);
    logSys(`<span class="text-cyan-300">\u4f60\u737b\u796d\u4e86 1 \u500b ${d0 ? d0.n : cost}\uff0c${bossName} \u518d\u5ea6\u964d\u81e8\u2026\u2026</span>`);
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



const TROLL_CLASS_BY_AVATAR = { "\u738b\u5b50": "troll_royal", "\u516c\u4e3b": "troll_royal", "\u7537\u9a0e\u58eb": "troll_knight", "\u5973\u9a0e\u58eb": "troll_knight", "\u7537\u5996\u7cbe": "troll_elf", "\u5973\u5996\u7cbe": "troll_elf", "\u7537\u6cd5\u5e2b": "troll_mage", "\u5973\u6cd5\u5e2b": "troll_mage", "\u7537\u9ed1\u6697\u5996\u7cbe": "troll_dark", "\u5973\u9ed1\u6697\u5996\u7cbe": "troll_dark", "\u7537\u5e7b\u8853\u58eb": "troll_illusion", "\u5973\u5e7b\u8853\u58eb": "troll_illusion", "\u7537\u9f8d\u9a0e\u58eb": "troll_dragon", "\u5973\u9f8d\u9a0e\u58eb": "troll_dragon", "\u7537\u6230\u58eb": "troll_warrior", "\u5973\u6230\u58eb": "troll_warrior" };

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
const PVP_NAME_HEAD = ['\u715e\u6c23\u311f', '\u6700\u611b', '\u95c7\u306e', '\u7834\u6ec5', '\u7d42\u7109', '\u9738\u6c23', '\u89ba\u9192', '\u7121\u6575', '\u7206\u88c2', '\u72c2\u6c23', '\u5b64\u9ad8', '\u591c\u6708', '\u7d05\u540d', '\u85cd\u540d', '\u5929\u5802', '\u4e9e\u4e01', '\u5947\u5ca9', '\u6d77\u97f3', '\u80af\u7279', '\u98a8\u6728', '\u6c89\u9ed8', '\u6cd5\u66f8', '\u795d\u6b66', '\u795d\u9632', '\u639b\u7db2', '\u56de\u5377', '\u52c7\u6c34', '\u767d\u6c34'];
const PVP_NAME_CORE = ['\u5200\u795e', '\u6cd5\u7687', '\u5996\u5f13', '\u9ed1\u5996', '\u9f8d\u9a0e', '\u6230\u738b', '\u738b\u5b50', '\u516c\u4e3b', '\u76df\u4e3b', '\u9a0e\u58eb', '\u88dc\u5e2b', '\u6b50\u6d32\u4eba', '\u5009\u5eab\u738b', '\u7d05\u6c34\u4ed4', '\u6253\u5bf6\u54e5', '\u5947\u5ca9\u738b', '\u6d77\u97f3\u9738\u4e3b', '\u80af\u7279\u528d\u9b42', '\u98a8\u6728\u72c2\u4eba', '\u50b2\u5854\u4f4f\u6c11', '\u53e4\u9b6f\u4e01\u8def\u9738', '\u8aaa\u5cf6\u8001\u624b'];
const PVP_NAME_TAIL = ['\u524d\u8f29', '\u4e4b\u5922', '\u516c\u4e3b', '\u738b\u5b50', '\u5927\u4eba', '\u3055\u307e', '\u5148\u8f29', '\u7e3d\u9577', '\u715e\u661f', '\u9b54\u738b', '\u672c\u5c0a', '\u5206\u8eab', '\u4e0d\u56de\u5377', '\u5c08\u6bba\u639b\u6a5f', '\u53ea\u6253\u7d05\u4eba', '\u55ae\u6311\u5566', '\u5305\u5834\u4e2d', '\u64bf\u9aa8\u4eba', '\u88dc\u5200\u738b', '\u6389\u5bf6\u738b', '\u76df\u5009\u5b88\u8b77\u8005', '\u5b89\u5b9a\u503c\u96f6'];
const PVP_NAME_SHORT = PVP_NAME_HEAD.concat(PVP_NAME_TAIL).filter((name, index, list) => name.length === 2 && list.indexOf(name) === index);
const PVP_NAME_WRAPPERS = [
    ['Oo', 'oO'], ['oO', 'Oo'], ['O0', '0O'], ['Xx', 'xX'], ['xX', 'Xx'], ['Xxx', 'xxX'],
    ['\u534d', '\u534d'], ['\u4e42', '\u4e42'], ['\u4e00', '\u4e00'], ['\u4e28', '\u4e28'], ['\u706c', '\u706c'], ['\u4e36', '\u4e36'],
    ['\u30e1', '\u30e1'], ['\u30df', '\u30df'], ['\u5f61', '\u5f61'], ['\u8278', '\u8278'], ['\u3128', '\u3128'], ['\u2605', '\u2605'],
    ['\u2606', '\u2606'], ['\u25c6', '\u25c6'], ['\u25c7', '\u25c7'], ['\u715e\u6c23a', 'a\u715e\u6c23'], ['\u53ef\u611ba', 'a\u53ef\u611b'],
    ['\u9738\u6c23a', 'a\u9738\u6c23'], ['\u6700\u611ba', 'a\u6700\u611b'], ['\u95c7\u591ca', 'a\u95c7\u591c'], ['\u795e\u4e4b', '\u4e4b\u795e'],
    ['\u60e1\u9b54a', 'a\u60e1\u9b54'], ['\u5929\u4f7fa', 'a\u5929\u4f7f'], ['\u6200\u611ba', 'a\u6200\u611b']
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
        avatar: TROLL_CLASS_BY_AVATAR[raw.avatar] ? raw.avatar : '\u7537\u6230\u58eb',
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
        avatar: TROLL_CLASS_BY_AVATAR[r.avatar] ? r.avatar : '\u7537\u6230\u58eb',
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
            avatar:TROLL_CLASS_BY_AVATAR[raw.avatar] ? raw.avatar : '\u7537\u6230\u58eb',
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
    return k === 'justice' ? '\u6b63\u7fa9' : (k === 'evil' ? '\u90aa\u60e1' : '\u4e2d\u7acb');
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
        avatar: PVP_AVATARS[Math.floor(Math.random() * PVP_AVATARS.length)] || '\u7537\u6230\u58eb',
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
        avatar: TROLL_CLASS_BY_AVATAR[entry.avatar] ? entry.avatar : '\u7537\u6230\u58eb',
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
            avatar: '\u7537\u6230\u58eb',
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
    rec.avatar = TROLL_CLASS_BY_AVATAR[mob._pvpAvatar] ? mob._pvpAvatar : '\u7537\u6230\u58eb';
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
    let avatar = mob._pvpAvatar || '\u7537\u6230\u58eb';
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
    if (mob.pledgeEnemy || mob.siegeEnemy || mob.race === '\u8840\u76df' || (typeof isSiegeArea === 'function' && typeof mapState !== 'undefined' && mapState && isSiegeArea(mapState.current))) return;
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
    '\u525b\u525b\u4e0d\u662f\u5f88\u6703\u558a\uff1f\u51fa\u4f86\u8b1b\u554a', '\u5225\u8eb2\u5b89\u5168\u5340\uff0c\u73fe\u5728\u63db\u6211\u627e\u4f60', '\u4f60\u4e0d\u662f\u8981 PK\uff1f\u6211\u5230\u9580\u53e3\u4e86', '\u5ea7\u6a19\u4e0d\u7528\u5831\uff0c\u6211\u81ea\u5df1\u4f86\u4e86', '\u525b\u525b\u5634\u5f88\u5feb\uff0c\u624b\u6709\u8ddf\u4e0a\u55ce', '\u5c11\u88dd\u8def\u904e\uff0c\u770b\u5230\u4f60\u4e86',
    '\u4f60\u7684\u5ee3\u64ad\u6bd4\u6389\u5bf6\u9084\u7169', '\u4e0d\u662f\u5f88\u55c6\uff1f\u7d05\u6c34\u5e36\u5920\u6c92', '\u4f60\u5148\u5225\u98db\uff0c\u6253\u5b8c\u518d\u8aaa', '\u4f86\uff0c\u8b93\u6211\u770b\u770b\u4f60\u5e7e\u7b49', '\u525b\u525b\u90a3\u53e5\u518d\u8b1b\u4e00\u6b21', '\u5b89\u5168\u5340\u5916\u9084\u9019\u9ebc\u5927\u8072\u55ce',
    '\u4f60\u8cb7\u88dd\u5f88\u6d3e\uff0c\u6253\u67b6\u6703\u4e0d\u6703', '\u5225\u5149\u6703\u6d17\u983b\uff0c\u52d5\u624b\u554a', '\u6211\u50b3\u5377\u90fd\u6495\u4e86\uff0c\u4f60\u5225\u8dd1', '\u4eca\u5929\u4e0d\u6e05\u4f60\u4e0d\u56de\u6751', '\u4f60\u90a3\u5f35\u5634\u6bd4\u6b66\u5668\u9084\u4eae', '\u88dc\u6a5f\u5728\u55ce\uff1f\u7b49\u7b49\u5225\u54ed',
    '\u4f60\u525b\u558a\u50f9\u558a\u5f88\u79cb\u561b', '\u4f86\u55ae\u6311\uff0c\u5225\u53eb\u76df\u53cb', '\u4f60\u90a3\u540d\u5b57\u6211\u8a18\u4f4f\u4e86', '\u5148\u628a\u795d\u9806\u62ff\u51fa\u4f86\u5427', '\u5225\u6025\u8457\u56de\u5377\uff0c\u5148\u8eba\u4e00\u4e0b', '\u5929\u5802\u4e0d\u662f\u53ea\u6709\u5e02\u5834\u5566',
    '\u4f60\u662f\u4e0d\u662f\u53ea\u6703\u5728\u6751\u88e1\u5927\u8072', '\u6211\u770b\u4f60\u6bd4\u602a\u9084\u6b20\u6253', '\u6253\u5b8c\u518d\u8b93\u4f60\u5ee3\u64ad', '\u4f86\u554a\uff0c\u5947\u5ca9\u5916\u9762\u90a3\u5957\u62ff\u51fa\u4f86'
];
const TROLL_ENCOUNTER_NPC_TAUNTS = [
    '\u4f86\u554a\uff0c\u88dc\u7d05\u6c34\u5225\u54ed', '\u4f60\u7b97\u54ea\u6839\u8525\uff0c\u4e5f\u6562\u627e\u6211', '\u7b11\u6b7b\uff0c\u525b\u51fa\u6751\u5c31\u60f3\u7576\u82f1\u96c4', '\u5148\u770b\u6e05\u695a\u6211\u5e7e\u7b49\u518d\u5634', '\u4f60\u9019\u88dd\u5099\u4e5f\u6562\u51fa\u4f86\u5de1\u7530\u6c34', '\u4e0d\u670d\u5c31\u8cbc\u4e0a\u4f86',
    '\u5c11\u5ee2\u8a71\uff0c\u6309\u653b\u64ca\u5566', '\u6211\u7ad9\u8457\u8b93\u4f60\u780d\u4e09\u5200\u5566', '\u4f60\u76df\u5fbd\u770b\u8d77\u4f86\u5f88\u6703\u8eba', '\u6253\u8f38\u4e0d\u8981\u5bc6\u6211\u9053\u6b49', '\u6709\u7a2e\u5225\u6309\u56de\u5377', '\u4f60\u525b\u525b\u4e0d\u662f\u5f88\u6d3e\uff1f',
    '\u7d05\u6c34\u5e36\u5920\u6c92\uff0c\u7b49\u7b49\u5674\u5230\u6c92\u91cd\u91cf', '\u5225\u53eb\u88dc\u6a5f\uff0c\u6211\u6015\u4f60\u4e1f\u81c9', '\u6211\u6536\u8cfc\u53ea\u662f\u526f\u696d\uff0c\u6e05\u4eba\u662f\u8208\u8da3', '\u4f60\u9019\u547d\u4e2d\u6253\u5f97\u5230\u55ce', '\u5225\u53ea\u6703\u5634\uff0c\u5200\u62ff\u7a69',
    '\u4f86 PK \u554a\uff0c\u8ab0\u98db\u8ab0\u5b6c', '\u4f60\u5148\u60f3\u597d\u5893\u7891\u8981\u5beb\u4ec0\u9ebc', '\u4f60\u7684\u52c7\u6c34\u559d\u5230\u81bd\u5b50\u4e0a\u4e86\uff1f', '\u9019\u5340\u6211\u5305\u4e86\uff0c\u4f60\u65c1\u908a\u8e72', '\u7b11\u4f60\u4e0d\u6562\u8cbc\u8eab', '\u4f60\u90a3\u50b7\u5bb3\u50cf\u6c92\u9ede\u881f\u71ed',
    '\u5225\u6f14\u5f37\u8005\u4e86\uff0c\u5927\u5bb6\u90fd\u5728\u770b', '\u6211\u5728\u9019\u7b49\u4f60\u6389\u7d93\u9a57', '\u4f60\u56de\u6751\u8def\u7dda\u6211\u90fd\u5e6b\u4f60\u6392\u597d\u4e86', '\u6253\u6211\u4e4b\u524d\u5148\u8cb7\u4fdd\u96aa', '\u4f60\u9019\u5957\u8a71\u8853\u6211\u6628\u5929\u6bba\u904e'
];
const PVP_KILL_WHISPER_LINES = [
    '\u525b\u525b\u90a3\u5834\u53ea\u662f\u4f60\u904b\u6c23\u597d\uff0c\u6709\u7a2e\u518d\u9047\u4e00\u6b21\u3002',
    '\u64bf\u5230\u4e00\u6b21\u5c3e\u5200\u5c31\u4ee5\u70ba\u81ea\u5df1\u5f88\u5f37\uff1f',
    '\u6211\u525b\u624d\u7db2\u8def\u5ef6\u9072\uff0c\u518d\u78b0\u5230\u4f60\u5c31\u77e5\u9053\u3002',
    '\u5148\u5225\u6025\u8457\u5f97\u610f\uff0c\u6211\u88dc\u5b8c\u7d05\u6c34\u5c31\u56de\u53bb\u3002',
    '\u525b\u624d\u6211\u6c92\u958b\u8b8a\u8eab\uff0c\u91cd\u4f86\u4f60\u5c31\u8eba\u3002',
    '\u88dd\u5099\u5148\u5225\u6536\uff0c\u6211\u7b49\u7b49\u89aa\u81ea\u62ff\u56de\u4f86\u3002',
    '\u4f60\u90a3\u6700\u5f8c\u4e00\u4e0b\u6211\u8a18\u4f4f\u4e86\u3002',
    '\u525b\u624d\u662f\u6211\u6309\u932f\u56de\u5377\uff0c\u4e0d\u7136\u8eba\u7684\u662f\u4f60\u3002',
    '\u6562\u4e0d\u6562\u96e2\u958b\u5b89\u5168\u5340\u518d\u6253\u4e00\u5834\uff1f',
    '\u4f60\u6700\u597d\u7948\u79b1\u4e0b\u6b21\u5148\u770b\u5230\u6211\u3002',
    '\u525b\u624d\u65c1\u908a\u602a\u592a\u591a\uff0c\u5225\u628a\u90a3\u5834\u7576\u5be6\u529b\u3002',
    '\u7b11\u5f97\u5f88\u5927\u8072\u561b\uff0c\u7b49\u7b49\u5225\u5148\u98db\u3002',
    '\u6211\u5df2\u7d93\u8a18\u4f4f\u4f60\u7684\u7df4\u529f\u8def\u7dda\u4e86\u3002',
    '\u8d0f\u4e00\u5834\u5c31\u5728\u983b\u9053\u88dd\u9ad8\u624b\u5594\uff1f',
    '\u525b\u624d\u53ea\u662f\u8b93\u4f60\uff0c\u4e0b\u6b21\u4e0d\u6703\u4e86\u3002',
    '\u7d05\u6c34\u8cb7\u6eff\u4e86\u55ce\uff1f\u6211\u53ef\u4e0d\u60f3\u4f60\u53c8\u627e\u7406\u7531\u3002',
    '\u4f60\u7684\u540d\u5b57\u6211\u5148\u8a18\u8457\uff0c\u9019\u4ef6\u4e8b\u9084\u6c92\u5b8c\u3002',
    '\u5225\u6025\u8457\u4e0b\u7dda\uff0c\u6211\u5f88\u5feb\u5c31\u6703\u627e\u5230\u4f60\u3002',
    '\u90a3\u4e00\u4e0b\u5f88\u75db\u662f\u4e0d\u662f\uff1f\u7b49\u7b49\u63db\u4f60\u8a66\u8a66\u3002',
    '\u4f60\u4ee5\u70ba\u56de\u6751\u5c31\u7d50\u675f\u4e86\uff1f\u60f3\u592a\u591a\u3002'
];
const PVP_KILL_WHISPER_PLAYER_REPLIES = [
    '\u8eba\u5728\u5730\u4e0a\u7684\u4eba\u8a71\u9084\u9019\u9ebc\u591a\uff1f',
    '\u5148\u628a\u5674\u6389\u7684\u81ea\u5c0a\u64bf\u56de\u4f86\u518d\u5bc6\u3002',
    '\u8981\u4f86\u5c31\u4f86\uff0c\u5225\u53ea\u6703\u8eb2\u5728\u5bc6\u8a9e\u88e1\u3002',
    '\u525b\u624d\u5730\u677f\u8212\u670d\u55ce\uff1f\u9084\u60f3\u518d\u8eba\u4e00\u6b21\uff1f',
    '\u7406\u7531\u5f88\u591a\uff0c\u52dd\u8ca0\u756b\u9762\u53ea\u6709\u4e00\u500b\u3002',
    '\u4f60\u88dc\u591a\u5c11\u7d05\u6c34\u90fd\u88dc\u4e0d\u56de\u90a3\u5834\u9762\u5b50\u3002',
    '\u5225\u6025\uff0c\u6211\u539f\u5730\u7b49\u4f60\u56de\u4f86\u9001\u3002',
    '\u7db2\u8def\u5ef6\u9072\u6703\u8b93\u4f60\u5634\u5df4\u8b8a\u5feb\u5594\uff1f',
    '\u4e0b\u6b21\u8a18\u5f97\u5148\u8cb7\u56de\u5377\uff0c\u81f3\u5c11\u8dd1\u5f97\u6389\u3002',
    '\u6211\u9084\u4ee5\u70ba\u4f60\u4e0b\u7dda\u4e86\uff0c\u539f\u4f86\u5728\u6253\u5b57\u3002',
    '\u518d\u4f86\u4e00\u6b21\u4e5f\u53ea\u662f\u591a\u4e00\u500b\u8da3\u5473\u7d50\u5c40\u3002',
    '\u4f60\u4e0d\u662f\u4f86\u5c0b\u4ec7\uff0c\u662f\u4f86\u88dc\u6211\u7684\u64ca\u6bba\u6578\u3002',
    '\u88dd\u5099\u4fee\u597d\u4e86\u518d\u4f86\uff0c\u5634\u5df4\u4e0d\u7528\u4fee\u3002',
    '\u4f4d\u7f6e\u5831\u7d66\u4f60\u4e86\uff0c\u6562\u4e0d\u6562\u771f\u7684\u51fa\u73fe\uff1f',
    '\u5148\u7df4\u7b49\u5427\uff0c\u4f60\u73fe\u5728\u53ea\u9069\u5408\u7df4\u5634\u3002',
    '\u525b\u624d\u90a3\u5834\u4e0d\u5920\u6e05\u695a\uff0c\u8981\u4e0d\u8981\u518d\u793a\u7bc4\uff1f',
    '\u4f60\u6162\u6162\u627e\u7406\u7531\uff0c\u6211\u5148\u7e7c\u7e8c\u6253\u602a\u3002',
    '\u8f38\u5bb6\u5bc6\u8a9e\u9019\u9ebc\u52e4\uff0c\u6230\u9b25\u5012\u662f\u633a\u5feb\u7d50\u675f\u3002'
];
const PVP_KILL_WHISPER_REVENGE_REPLIES = [
    '\u5f88\u597d\uff0c\u9019\u53e5\u6211\u8a18\u4f4f\u4e86\uff0c\u4f60\u7b49\u8457\u3002',
    '\u6709\u7a2e\u5225\u63db\u5716\uff0c\u6211\u73fe\u5728\u5c31\u53bb\u627e\u4f60\u3002',
    '\u5634\u786c\u662f\u5427\uff1f\u7b49\u6211\u6293\u5230\u4f60\u5c31\u77e5\u9053\u3002',
    '\u5ea7\u6a19\u4e0d\u7528\u5831\uff0c\u6211\u81ea\u5df1\u67e5\u5f97\u5230\u3002',
    '\u884c\uff0c\u7d05\u6c34\u5e36\u6eff\uff0c\u6211\u99ac\u4e0a\u56de\u4f86\u3002',
    '\u4f60\u6210\u529f\u60f9\u5230\u6211\u4e86\uff0c\u9019\u6b21\u5225\u60f3\u98db\u3002',
    '\u5148\u5225\u4e0b\u7dda\uff0c\u6211\u7684\u56de\u5377\u5df2\u7d93\u6495\u4e86\u3002',
    '\u5f88\u597d\u7b11\u55ce\uff1f\u7b49\u7b49\u63db\u6211\u770b\u4f60\u8eba\u3002',
    '\u6211\u6700\u559c\u6b61\u5634\u786c\u7684\uff0c\u7b49\u8457\u6536\u5bc6\u8a9e\u3002',
    '\u9019\u53e5\u7b97\u4f60\u4e0b\u7684\u6230\u5e16\uff0c\u6211\u63a5\u4e86\u3002'
];
const PVP_KILL_WHISPER_DISMISS_REPLIES = [
    '\u7b97\u4e86\uff0c\u8ddf\u4f60\u6d6a\u8cbb\u6642\u9593\u3002',
    '\u4f60\u6162\u6162\u5f97\u610f\uff0c\u6211\u61f6\u5f97\u7406\u4f60\u3002',
    '\u5634\u6210\u9019\u6a23\u4e5f\u6c92\u6bd4\u8f03\u5f37\uff0c\u5148\u9019\u6a23\u3002',
    '\u4eca\u5929\u5148\u653e\u4f60\u4e00\u99ac\uff0c\u5225\u60f3\u592a\u591a\u3002',
    '\u6211\u9084\u6709\u4e8b\uff0c\u6c92\u7a7a\u966a\u4f60\u6253\u5b57\u3002',
    '\u4f60\u5c31\u7e7c\u7e8c\u5728\u983b\u9053\u81ea\u6211\u5b89\u6170\u5427\u3002',
    '\u7b97\u4f60\u6703\u5634\uff0c\u4e0b\u6b21\u518d\u8aaa\u3002',
    '\u6211\u53bb\u7df4\u7b49\u4e86\uff0c\u4f60\u6162\u6162\u56de\u5473\u3002',
    '\u61f6\u5f97\u8ddf\u4f60\u722d\uff0c\u7576\u4f60\u8d0f\u5169\u6b21\u3002',
    '\u5148\u4e0d\u627e\u4f60\uff0c\u4e0d\u4ee3\u8868\u9019\u5834\u7b97\u4e86\u3002'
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
        if (typeof logSys === 'function') logSys('<span class="text-slate-400">\u9019\u5247\u5bc6\u8a9e\u5df2\u7121\u6cd5\u56de\u8986\u3002</span>');
        return;
    }
    let choices = _pvpKillWhisperPickThree();
    _pvpKillWhisperChoiceState = { name: rec.n, whisperSeq: whisperSeq, choices: choices, createdAt: now };
    let arg = _pvpKillWhisperArg(rec.n);
    let menu = document.createElement('div');
    menu.id = 'pvp-kill-whisper-menu';
    menu.className = 'pvp-kill-whisper-menu';
    menu.innerHTML =
        `<div class="pvp-kill-whisper-heading">\u9078\u4e00\u53e5\u56de ${pvpNameHtml(rec.n, rec.alignmentValue, 'font-bold')}</div>` +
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
        if (typeof logSys === 'function') logSys('<span class="text-slate-400">\u9019\u5247\u5bc6\u8a9e\u5df2\u7121\u6cd5\u56de\u8986\u3002</span>');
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
            logSys(`<span class="text-rose-400 font-bold">${last ? '\u9019\u662f\u5c0d\u65b9\u7b2c 3 \u6b21\u4e5f\u662f\u6700\u5f8c\u4e00\u6b21\u5c0b\u4ec7\uff1b\u4e4b\u5f8c\u4e0d\u518d\u5bc6\u8a9e\u3002' : '\u5c0d\u65b9\u518d\u6b21\u958b\u59cb\u8ffd\u6bba\u4f60\u3002'}</span>`);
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
            if(m && m.race === '\u8840\u76df' && m.curHp > 0 && m.curHp < m.hp) {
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
            && !mapState.mobs.some(m => m && m.n === '\u5361\u745e')
            && ['item_dragon_claw', 'item_lizard_horn', 'item_crystal_ball', 'item_orc_amulet'].every(q => player.inv.some(i => i.id === q && i.cnt > 0))
            && Math.random() < 0.01) {
            mobId = 'kari';
        }
        
        if (mapState.current === 'hidden_cave' && !mapState.mobs.some(m => m && m.n === '\u9b54\u65cf\u6697\u6bba\u5718')
            && ((player.cls === 'elf' && player.trialStage === 2 && !player.inv.some(i => i.id === 'item_sealed_intel'))
                || (player.cls === 'mage' && player.trialStage === 1 && !player.inv.some(i => i.id === 'item_spy_report')))
            && Math.random() < 0.10) {   
            mobId = 'demon_assassin';
        }
        
        
        if (!bossInBattle
            && MAP_CATEGORIES.wild.some(m => m.v === mapState.current)
            && !mapState.mobs.some(m => m && m.n === '\u6797\u5fb7\u62dc\u723e')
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
        mapState.mobs[idx].beh = '\u88ab\u52d5';   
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
            mapState.mobs[idx]._pvpAvatar = TROLL_CLASS_BY_AVATAR[_t.avatar] ? _t.avatar : "\u7537\u6230\u58eb";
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
                mapState.mobs[idx].race = '\u73a9\u5bb6';
                mapState.mobs[idx].exp = 30 * mapState.mobs[idx].lv;
                mapState.mobs[idx].goldMin = 0;
                mapState.mobs[idx].goldMax = 0;
            }
            mapState.mobs[idx].img = "assets/classanim/" + (mapState.mobs[idx]._pvpAvatar || "\u7537\u6230\u58eb") + "F/unarmed_idle_0.png";   
            if (typeof MOB_ANIM_NAMES !== "undefined" && typeof MOB_ANIM_ALIAS !== "undefined") {
                let _dir = "\u73a9\u5bb6" + (mapState.mobs[idx]._pvpAvatar || "\u7537\u6230\u58eb");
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
        logSys('<span class="text-red-300">\u5b8c\u6574\u7684\u53ec\u559a\u7403\u4e4b\u529b\u4ecd\u675f\u7e1b\u8457\u5409\u723e\u5854\u65af\u2014\u2014\u7260\u7684\u50b7\u52e2\u6c92\u6709\u7652\u5408\uff01</span>');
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
    if (_natRoll && !heavy && !graze && (!player.classicMode || (typeof window.__afkClassicDE === 'function' && window.__afkClassicDE())) && getWeaponTags(_swingId).includes('\u92fc\u722a') && Math.random() < 0.05) heavy = true;    

    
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
    
    if (wpn && wpn.giantBonus && target.race === '\u5de8\u4eba') fixed += roll(1, 20);
    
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
    if (_natRoll && !graze && (!player.classicMode || (typeof window.__afkClassicDE === 'function' && window.__afkClassicDE())) && getWeaponTags(_swingId).includes('\u96d9\u5200') && Math.random() < 0.05) { _dualX2 = true; _outDmg = Math.max(1, _outDmg * 2); }    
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
            logSys(`\u81ea\u52d5\u88dd\u5099\u4e86 ${DB.items[invArrow.id].n}\u3002`);
        } else {
            
            let autoBuyCheckbox = document.getElementById('set-auto-buy-arrow');
            if (autoBuyCheckbox && autoBuyCheckbox.checked) {
                let cost = shopPrice(200); 
                if (player.gold >= cost) {
                    player.gold -= cost;
                    gainItem('wpn_22', 1000, true, true);
                    logSys(`\u81ea\u52d5\u82b1\u8cbb ${cost} \u91d1\u5e63\u8cfc\u8cb7\u4e86 1000 \u9280\u7bad\u3002`);
                    let freshArrow = player.inv.find(i => i.id === 'wpn_22');
                    if (freshArrow) equipItem(freshArrow);
                } else {
                    logCombat(`\u6c92\u6709\u7bad\u77e2\uff0c\u4e14\u91d1\u5e63\u4e0d\u8db3\u7121\u6cd5\u81ea\u52d5\u8cfc\u8cb7\uff01`, 'miss');
                    return null;
                }
            } else {
                logCombat(`\u6c92\u6709\u7bad\u77e2\uff0c\u7121\u6cd5\u9032\u884c\u653b\u64ca\uff01`, 'miss');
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
    logCombat(`<span class="text-cyan-300 font-bold">\u3010\u5171\u9cf4\u3011</span>\u5149\u7bad\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 <span class="${isCrit ? 'text-yellow-500 font-bold' : 'text-cyan-300'}">${d}</span> \u9ede\u50b7\u5bb3\u3002${isCrit ? ' (\u7206\u64ca!)' : ''}`, 'magic');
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
    let counterTxt = (_cm > 1) ? ' <span class="text-emerald-300 font-bold">(\u524b\u5c6c\u6027!)</span>' : (_cm < 1 ? ' <span class="text-rose-300 font-bold">(\u88ab\u524b!)</span>' : '');
    let effMr = (t.st && t.st.mrhalf > 0) ? (t.mr / 2) : t.mr;   
    let core = magicBaseDamage(roll(1, 30) + 2 * en, player.d, 0, true) * weaponMagicDamageCoef(player.d, wpn, t, 'wind');   
    let mbDmg = Math.max(1, Math.floor(core * mrMult(effMr)));   
    mbDmg = Math.max(1, Math.floor(mbDmg * fragileMult(t) * _cm));   
    mbDmg = Math.max(1, Math.floor(mbDmg * enhanceWpnFinalMult(en, wpn)));   
    mbDmg = Math.max(1, Math.floor(mbDmg * rlFuryMult()));   
    if (t.st && t.st.mrhalf > 0) t.st.mrhalf = 0;   
    if (window.AFK_RELIC_WEAPON_BRIDGE) mbDmg=window.AFK_RELIC_WEAPON_BRIDGE.nativeSpellHit(t,mbDmg,{ele:'wind',n:'\u6708\u5149\u7206\u88c2'},{origin:'proc'});
    t.curHp -= (mbDmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,mbDmg,{nativeRefund:'terror',kind:'magic'}):mbDmg));    
    if (window.AFK_RELIC_WEAPON_BRIDGE) window.AFK_RELIC_WEAPON_BRIDGE.nativeSpellAfter(t,mbDmg,'magic');
    if (player.dead) return;  
    if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, mbDmg, 'magic');   
    t.justHit = 'wind';
    logCombat(`<span class="font-bold" style="color:#67e8f9;text-shadow:0 0 6px #06b6d4;">\u3010\u6708\u5149\u7206\u88c2\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${mbDmg} \u9ede\u98a8\u5c6c\u6027\u50b7\u5bb3\uff01${counterTxt}`, 'player-special');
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
    
    let mark = res.crit ? '\u6703\u5fc3\u4e00\u64ca' : '\u91cd\u64ca';
    logCombat(`<span class="font-bold" style="color:#d8b4fe;text-shadow:0 0 6px #a855f7;">\u3010${isSpread ? '\u64f4\u6563\u9b54\u64ca' : '\u9b54\u64ca'}\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${res.dmg} \u9ede\u50b7\u5bb3\uff08${mark}!\uff09\u3002`, res.crit ? 'player-crit' : 'player-special');
    if (t.curHp <= 0) {
        let realIdx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
        if (realIdx !== -1) killMob(realIdx);
    } else {
        renderMobs();
    }
    if (!isSpread && hasMastery('m_strike')) {   
        let _all = mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead);
        if (_all.length) {
            logCombat(`<span class="font-bold" style="color:#e9d5ff;text-shadow:0 0 8px #a855f7;">\u3010\u9b54\u64ca\u7cbe\u901a\u3011</span>\u9b54\u529b\u5411\u56db\u65b9\u64f4\u6563\uff01`, 'player-special');
            _all.forEach(m => procMagicStrike(m, true));
        }
    }
}


function relicAuraTick() {
    if (!player || player.dead || !player.eq) return;
    let live = mapState.mobs ? mapState.mobs.filter(m => m && m.curHp > 0 && !m._dead) : [];
    if (!live.length) return;
    
    let _auraSrcs = [{ eq: player.eq, tag: '' }];
    GiranPartyView.combatAllies().forEach(a => { if (a && !a._downed && (a.curHp || 0) > 0 && a.eq) _auraSrcs.push({ eq: a.eq, tag: `\u5354\u529b·${a._allyName}·` }); });
    for (let _s of _auraSrcs) for (let k in _s.eq) {
        let e = _s.eq[k]; if (!e) continue; let d = DB.items[e.id];
        
        
        if (d && d.auraSkill && d.auraSkill.skId && (state.ticks % (d.auraSkill.interval || 100)) === 0) {
            let _fm = mapState.mobs.find(m => m && m.curHp > 0 && !m._dead);
            if (_fm && typeof procFreeMagicSkill === 'function') {
                logCombat(`<span class="font-bold" style="color:#facc15;text-shadow:0 0 6px #ca8a04;">\u3010${_s.tag}${d.n}\u3011</span>\u96f7\u96f2\u7ffb\u6e67\uff0c${DB.skills[d.auraSkill.skId] ? DB.skills[d.auraSkill.skId].n : ''}\u50be\u7009\u800c\u4e0b\uff01`, 'player-special');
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
        if (names.length) logCombat(`<span class="font-bold" style="color:#a3e635;text-shadow:0 0 6px #65a30d;">\u3010${_s.tag}${d.n}\u3011</span>${names.join('\u3001')}`, 'dot');
        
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
            logCombat(`\u3010\u9023\u5c04\u3011\u7bad\u77e2\u5c04\u5411 <span class="${getMobColor(_t.lv)}">${_t.n}</span> \u4f46\u672a\u547d\u4e2d\u3002`, 'miss');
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
        
        let _mark = (_res.heavy && _res.crit) ? '\u6703\u5fc3\u4e00\u64ca' : (_res.crit ? '\u7206\u64ca' : (_res.heavy ? '\u91cd\u64ca' : ''));
        logCombat(`\u3010\u9023\u5c04\u3011\u7bad\u77e2\u547d\u4e2d <span class="${getMobColor(_t.lv)}">${_t.n}</span>\uff0c\u9020\u6210 ${_rfDmg} \u9ede\u50b7\u5bb3${_mark ? '\uff08' + _mark + '!\uff09' : ''}\u3002`, _res.crit ? 'player-crit' : (_res.heavy ? 'player-heavy' : 'player'));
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
    logCombat(`<span class="font-bold" style="color:#fcd34d;text-shadow:0 0 6px #a16207;">\u3010${wpn.n}\u3011</span>\u627f\u53d7\u885d\u64ca\u5f8c\u7acb\u523b\u53cd\u5c04\u9023\u5c04\uff01`, 'player-special');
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
    if (player.buffs.sk_counter_barrier > 0 && player.eq.wpn && getWeaponTags(player.eq.wpn.id).includes('\u55ae\u624b\u528d')) dmg = Math.max(1, Math.floor(dmg * 2));   
    if (player.buffs.sk_counter_barrier > 0 && wpn && wpn.counterBarrierX2) dmg = Math.max(1, Math.floor(dmg * 2));   
    t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,dmg,{kind:window.AFK_CARD_COMBAT.physicalKind(player)}):dmg));  
    t.justHit = getWpnEle(player.eq.wpn, wpn);
    mobWake(t);
    if (t.curHp > 0 && hasMastery('k_counter')) wearHardSkin(t, null, false, false, true);   
    let mark = res.crit ? '\uff08\u7206\u64ca!\uff09' : '';
    logCombat(`<span class="font-bold" style="color:#fbbf24;text-shadow:0 0 6px #f59e0b;">\u3010\u53cd\u64ca\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3${mark}\u3002`, 'player');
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
    if (player.buffs.sk_counter_barrier > 0 && player.eq.wpn && getWeaponTags(player.eq.wpn.id).includes('\u6b66\u58eb\u5200')) res.dmg = Math.max(1, Math.floor(res.dmg * 2));   
    t.curHp -= (res.dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,res.dmg,{kind:window.AFK_CARD_COMBAT.physicalKind(player)}):res.dmg));  
    t.justHit = getWpnEle(player.eq.wpn, wpn);
    mobWake(t);
    wearHardSkin(t, null, res.heavy, false, hasMastery('k_counter'));   
    let mark = (res.heavy && res.crit) ? '\u6703\u5fc3\u4e00\u64ca' : (res.crit ? '\u7206\u64ca' : (res.heavy ? '\u91cd\u64ca' : ''));
    logCombat(`<span class="font-bold" style="color:#a5f3fc;text-shadow:0 0 6px #06b6d4;">\u3010\u5c45\u5408\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${res.dmg} \u9ede\u50b7\u5bb3${mark ? '\uff08' + mark + '!\uff09' : ''}\u3002`, 'player');
    let idx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (t.curHp <= 0) { if (idx !== -1) killMob(idx); }
    else renderMobs();
}

function comboTriggerChance(owner, wpn, wpnRef) {
    if (!wpn || wpn.eff !== 'combo') return 0;
    let chance = Math.max(0, Number(wpn.comboRate) || 0);
    let ref = wpnRef || (owner && owner.eq && owner.eq.wpn);
    let tags = ref && typeof getWeaponTags === 'function' ? getWeaponTags(ref.id) : [];
    if (owner && owner._setShadow3 && (tags.includes('\u92fc\u722a') || tags.includes('\u96d9\u5200'))) chance += 20;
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
        if (!res.hit) { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`<span class="font-bold" style="color:#fbbf24;">\u3010\u984d\u5916\u653b\u64ca\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u672a\u547d\u4e2d\u3002`, 'miss'); continue; }
        
        t.curHp -= (res.dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,res.dmg,{kind:'melee'}):res.dmg));   t.justHit = getWpnEle(player.eq.wpn, wpn); mobWake(t);
        if (t.curHp > 0) { wearHardSkin(t, player.eq.wpn ? player.eq.wpn.id : null, res.heavy, false, true, player.classicMode); applyPlayerWeakExpose(t); }
        if (wpn.vampPct && res.dmg > 0) (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(player,Math.floor(res.dmg * wpn.vampPct),wpn) : (player.hp = Math.min(player.mhp, player.hp + Math.floor(res.dmg * wpn.vampPct))))  ;
        let mark = (res.heavy && res.crit) ? '\u6703\u5fc3\u4e00\u64ca' : (res.crit ? '\u7206\u64ca' : (res.heavy ? '\u91cd\u64ca' : ''));
        logCombat(`<span class="font-bold" style="color:#fbbf24;text-shadow:0 0 6px #d97706;">\u3010\u984d\u5916\u653b\u64ca\u3011</span>\u8ffd\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span>\uff0c\u9020\u6210 ${res.dmg} \u9ede\u50b7\u5bb3${mark ? '\uff08' + mark + '!\uff09' : ''}\u3002`, 'player');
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
    if (!res.hit) { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`<span class="font-bold" style="color:#c4b5fd;">\u3010\u96d9\u64ca\u3011</span>\u8ffd\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span> \u672a\u547d\u4e2d\u3002`, 'miss'); return; }
    if (res.crit && typeof grantCritFuryHaste === 'function') grantCritFuryHaste(player, wpn);   
    
    let _cdmg = res.dmg;
    if (player.buffs && player.buffs.sk_dark_burn > 0 && Math.random() < 0.30) _cdmg = Math.floor(_cdmg * 1.5);
    if (player.buffs && player.buffs.sk_dark_double > 0) {
        let _ct = getWeaponTags(player.eq.wpn ? player.eq.wpn.id : '');
        if (_ct.includes('\u96d9\u5200') || _ct.includes('\u92fc\u722a')) {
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
    let mark = (res.heavy && res.crit) ? '\u6703\u5fc3\u4e00\u64ca' : (res.crit ? '\u7206\u64ca' : (res.heavy ? '\u91cd\u64ca' : ''));
    logCombat(`<span class="font-bold" style="color:#c4b5fd;text-shadow:0 0 6px #8b5cf6;">\u3010\u96d9\u64ca\u3011</span>\u8ffd\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3${mark?'\uff08'+mark+'!\uff09':''}\u3002`, 'player');
    let idx = mapState.mobs.findIndex(m => m && m.uid === t.uid);
    if (t.curHp <= 0) { if (idx !== -1) killMob(idx); }
    else renderMobs();
}

function warriorDualWieldWpnOk(id) {
    if (!id) return false;
    let tags = getWeaponTags(id);
    if (tags.includes('\u55ae\u624b\u920d\u5668')) return true;
    return player.cls === 'warrior' && hasMastery('k_giantaxe') && tags.includes('\u96d9\u624b\u920d\u5668');
}

function effTwoHanded(d, id) {
    if (player.cls === 'warrior' && hasMastery('k_giantaxe') && d && d.type === 'wpn' && getWeaponTags(id).includes('\u96d9\u624b\u920d\u5668')) return false;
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
    if (!res.hit) { if (typeof vfxMiss === 'function') vfxMiss(t); logCombat(`<span class="font-bold" style="color:#fbbf24;">\u3010\u8fc5\u731b\u96d9\u65a7\u3011</span>\u526f\u624b\u8ffd\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span> \u672a\u547d\u4e2d\u3002`, 'miss'); return; }
    
    if (typeof offhandInstakillProc === 'function' && offhandInstakillProc(player.eq.offwpn, owpn, t)) return;
    let dmg = res.dmg;
    if (player.skills.includes('sk_warrior_berserk') && Math.random() < 0.05) dmg *= 2;   
    if (typeof offhandDmgMods === 'function') dmg = offhandDmgMods(owpn, t, dmg);   
    dmg = Math.max(1, dmg);
    t.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,t,dmg,{nativeRefund:'terror',kind:'melee'}):dmg));     if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(t, dmg, 'melee'); t.justHit = getWpnEle(player.eq.offwpn, owpn); mobWake(t);   
    if (t.curHp > 0) wearHardSkin(t, player.eq.offwpn.id, res.heavy, false, true, player.classicMode);
    if (typeof offhandAfterHit === 'function') offhandAfterHit(player.eq.offwpn, owpn, t, dmg);   
    let mark = (res.heavy && res.crit) ? '\u6703\u5fc3\u4e00\u64ca' : (res.crit ? '\u7206\u64ca' : (res.heavy ? '\u91cd\u64ca' : ''));
    logCombat(`<span class="font-bold" style="color:#fbbf24;text-shadow:0 0 6px #d97706;">\u3010\u8fc5\u731b\u96d9\u65a7\u3011</span>\u526f\u624b ${owpn.n} \u8ffd\u64ca <span class="${getMobColor(t.lv)}">${t.n}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3${mark?'\uff08'+mark+'!\uff09':''}\u3002`, 'player');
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
        logSys('\u526f\u624b\u6b66\u5668\u5df2\u5378\u4e0b\uff08\u4e0d\u7b26\u8fc5\u731b\u96d9\u65a7\u96d9\u6301\u689d\u4ef6\uff09\u3002');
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
            logCombat(`<span class="font-bold" style="color:#d6d3d1;text-shadow:0 0 6px #78716c;">\u3010\u53cd\u5f48\u3011</span>\u53cd\u64ca\u8ffd\u6253 <span class="${getMobColor(mob.lv)}">${mob.n}</span>\uff0c\u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3\u3002`, 'player');
        } else { if (typeof vfxMiss === 'function') vfxMiss(mob); logCombat(`<span class="font-bold" style="color:#d6d3d1;">\u3010\u53cd\u5f48\u3011</span>\u53cd\u64ca\u8ffd\u6253\u672a\u547d\u4e2d\u3002`, 'miss'); }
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
    logCombat(`<span class="font-bold" style="color:#7dd3fc;text-shadow:0 0 6px #0ea5e9;">\u3010\u51b0\u77db\u570d\u7c6c\u3011</span>\u5c0d <span class="${getMobColor(t.lv)}">${t.n}</span> \u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3\u3002${isCrit ? ' (\u7206\u64ca!)' : ''}`, 'magic');
    if (t.curHp <= 0) { let ri = mapState.mobs.findIndex(m => m && m.uid === t.uid); if (ri !== -1) killMob(ri); }
    else renderMobs();
}


function waterVitalHeal(heal, target) {
    let t = target || (typeof player !== 'undefined' ? player : null);   
    if (heal > 0 && t && t.buffs && (t.buffs.sk_elf_watervital || 0) > 0 && (t._waterVitalCd || 0) <= 0) {   
        t._waterVitalCd = 7;   
        try { logCombat('\ud83d\udca7 \u6c34\u4e4b\u5143\u6c23\u767c\u52d5\uff1a\u6cbb\u7642\u6062\u5fa9\u91cf\u52a0\u500d\uff01', 'heal'); } catch (e) {}
        return heal * 2;
    }
    return heal;
}


function manaMasteryRefund(spent) {
    if (!spent || spent <= 0) return;
    let give = Math.max(1, Math.floor(spent * 0.10));
    if (player.allies) GiranPartyView.combatAllies().forEach(a => { if (a && (a.mmp || 0) > 0) a.mp = Math.min(a.mmp, (a.mp || 0) + give); });
}


function isWandWeapon(d) { return !!(d && d.type === 'wpn' && (d.isWand || /\u9b54\u6756|\u6cd5\u6756/.test(d.n || '') || (/\u6756/.test(d.n || '') && !/\u6b0a\u6756/.test(d.n || '')))); }   


function mpOnHitAmount(wpn, en) {
    if (!wpn) return 0;
    if (wpn.mpOnHitAmt != null) return wpn.mpOnHitAmt;
    return (wpn.mpOnHitBase || 1) + Math.max(0, (en || 0) - 6);
}



function illuLvMult(a){ return 1; }   
function qiguPlayerAttack(target, wpn) {
    let d = player.d;
    if (target.curHp === target.hp && target.beh === '\u88ab\u52d5') target._delayTicks = 30;   
    if (wpn && wpn.procInstakill) { let _pk = wpn.procInstakill; let _thp = target.hp || 1; if ((!_pk.maxLv || target.lv <= _pk.maxLv) && tryInstakill(target, { p: _pk.p, tag: _pk.tag || null }, wpn.n, mapState.targetIdx)) { if (_pk.healPct) { (window.AFK_RELIC_WEAPON_BRIDGE ? window.AFK_RELIC_WEAPON_BRIDGE.procHeal(player,Math.max(1, Math.floor(_thp * _pk.healPct)),wpn) : (player.hp = Math.min(player.mhp, player.hp + Math.max(1, Math.floor(_thp * _pk.healPct)))))  ; updateUI(); } return; } }   
    if (player.d.instakillFull && target.curHp === target.hp && tryInstakill(target, { p: player.d.instakillFull, tag: null }, '\u96b1\u853d\u7684\u6b7b\u4ea1\u8349\u8449', mapState.targetIdx)) return;   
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
    if (target.curHp > 0 && player._setIron5 && typeof ironGuardTaunt === 'function' && ironGuardTaunt(target, player)) logCombat(`<span class="font-bold" style="color:#93c5fd;text-shadow:0 0 6px #3b82f6;">\u3010\u9435\u885b 5/5\u3011</span>\u5632\u8af7 <span class="${getMobColor(target.lv)}">${target.n}</span>\uff01\uff083 \u79d2\uff09`, 'player-special');
    logCombat(`<span class="font-bold" style="color:#c4b5fd;text-shadow:0 0 6px #8b5cf6;">\u3010\u5e7b\u8853\u58eb\u3011</span>\u5947\u53e4\u7378\u5c0d <span class="${getMobColor(target.lv)}">${target.n}</span> \u9020\u6210 ${dmg} \u9ede\u9b54\u6cd5\u50b7\u5bb3\u3002`, 'magic');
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
        label = '\u5e7b\u5f71\u885d\u64ca'; cls = 'player-special';
    } else if (wpn.qiguProc === 'mindbreak') {
        let effMr = (target.st && target.st.mrhalf > 0) ? (target.mr / 2) : target.mr;
        dmg = Math.max(1, Math.floor(magicBaseDamage((player.mmp || 0) * 0.05, player.d, 0, true) * weaponMagicDamageCoef(player.d, wpn, target, 'none') * (ignoreMr ? 1 : mrMult(effMr))));   
        label = '\u5fc3\u9748\u7834\u58de';
    } else return;
    dmg = Math.max(1, Math.floor(dmg * fragileMult(target) * illuLvMult(player) * enhanceWpnFinalMult(en, wpn)));   
    dmg = (typeof window.__afkIlluWpnFix === 'function' && window.__afkIlluWpnFix()) ? illusionMagicDmg(dmg, true) : dmg;     target.curHp -= (dmg=(window.AFK_CARD_COMBAT?window.AFK_CARD_COMBAT.damage(player,target,dmg,{nativeRefund:'terror',kind:'magic'}):dmg));     if (typeof terrorVisageOnDamage === 'function') terrorVisageOnDamage(target, dmg, 'magic'); target.justHit = 'magic'; mobWake(target);   
    logCombat(`<span class="font-bold" style="color:#a78bfa;text-shadow:0 0 6px #7c3aed;">\u3010${label}\u3011</span>\u5c0d <span class="${getMobColor(target.lv)}">${target.n}</span> \u9020\u6210 ${dmg} \u9ede\u50b7\u5bb3\uff01`, cls);
    if (target.curHp <= 0) killMob(mapState.targetIdx); else renderMobs();
}
