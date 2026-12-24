let _tabForcePending = false, _tabPointerDown = false, _tabWheelActive = false, _tabWheelTimer = null, _tabRebuildPending = false, _tabThrottleTimer = null;
const TAB_REBUILD_THROTTLE_MS = 250;
const TAB_WHEEL_IDLE_MS = 180;
const CLASSIC_GRID_COLUMNS = 4;
const CLASSIC_GRID_ROWS = 6;
const CLASSIC_PAGE_CELLS = CLASSIC_GRID_COLUMNS * CLASSIC_GRID_ROWS;

function _initTabGuard() {
    let panel = document.getElementById('tab-content-panel');
    if (!panel || panel._tabGuardInit) return;
    panel._tabGuardInit = true;
    panel.addEventListener('pointerdown', function(){ _tabPointerDown = true; });
    
    
    panel.addEventListener('wheel', function(){
        _tabWheelActive = true;
        if (_tabWheelTimer) clearTimeout(_tabWheelTimer);
        _tabWheelTimer = setTimeout(function(){
            _tabWheelTimer = null;
            _tabWheelActive = false;
            if (_tabRebuildPending) {
                _tabRebuildPending = false;
                var f = _tabForcePending; _tabForcePending = false;
                renderTabs(f);
            }
        }, TAB_WHEEL_IDLE_MS);
    }, { passive:true, capture:true });
    
    
    
    document.addEventListener('scroll', function(ev){
        var t = ev.target;
        if (!t || t === document || !t.closest || !t.closest('#tab-content-panel,[id^="tab-"],#game-screen')) return;   
        _tabWheelActive = true;
        if (_tabWheelTimer) clearTimeout(_tabWheelTimer);
        _tabWheelTimer = setTimeout(function(){
            _tabWheelTimer = null;
            _tabWheelActive = false;
            if (_tabRebuildPending) { _tabRebuildPending = false; var f = _tabForcePending; _tabForcePending = false; renderTabs(f); }
        }, 250);
    }, { passive:true, capture:true });
    let _release = function(){ if (!_tabPointerDown) return; _tabPointerDown = false; if (_tabRebuildPending && !_tabWheelActive) { _tabRebuildPending = false; var f = _tabForcePending; _tabForcePending = false; setTimeout(function(){ renderTabs(f); }, 0); } };   
    document.addEventListener('pointerup', _release);
    document.addEventListener('pointercancel', _release);
}





let classicSkillBookState = { mode: 'general', tier: 1, page: 0 };
function refreshClassicSkillBookOnly() {
    let div = document.getElementById('tab-skill');
    if (div) renderClassicSkillBook(div);
    if (typeof updateSummonLock === 'function') updateSummonLock();
}
function classicSkillChooseTier(tier) {
    classicSkillBookState.mode = 'general';
    classicSkillBookState.tier = Math.max(1, Math.min(10, parseInt(tier, 10) || 1));
    const keepFocus=document.activeElement?.hasAttribute('data-skill-tier');
    refreshClassicSkillBookOnly();
    if (keepFocus) document.querySelector('#tab-skill [data-skill-tier][aria-pressed="true"]')?.focus({preventScroll:true});
}
function classicSkillScrollRows(direction) {
    let view = document.querySelector('#tab-skill .classic-skill-grid-scroll');
    if (!view) return;
    view.scrollBy({ top:(direction < 0 ? -1 : 1) * (view.clientHeight / CLASSIC_GRID_ROWS), behavior:'smooth' });
}
function classicSkillChooseMode(mode) {
    classicSkillBookState.mode = mode;
    classicSkillBookState.page = 0;
    if (mode === 'general') classicSkillChooseTier(classicSkillBookState.tier);
    else refreshClassicSkillBookOnly();
}
function classicSkillClassLabel() {
    return ({ knight:'\u9a0e\u58eb\u6280\u8853', mage:'\u6cd5\u5e2b\u9b54\u6cd5', elf:'\u7cbe\u9748\u9b54\u6cd5', dark:'\u9ed1\u5996\u9b54\u6cd5', illusion:'\u5e7b\u8853\u9b54\u6cd5', dragon:'\u9f8d\u9a0e\u9b54\u6cd5', warrior:'\u6230\u58eb\u6280\u80fd', royal:'\u738b\u65cf\u9b54\u6cd5' })[player.cls] || '\u8077\u696d\u6280\u80fd';
}
function classicSkillIsClassSkill(sk) {
    if (!sk || sk.procOnly) return false;
    if (player.cls === 'knight') return sk.reqK !== undefined && sk.reqM === undefined;
    if (player.cls === 'elf') return sk.reqE !== undefined && sk.reqM === undefined;
    if (player.cls === 'dark') return sk.reqD !== undefined;
    if (player.cls === 'illusion') return sk.reqI !== undefined && sk.reqM === undefined;
    if (player.cls === 'dragon') return sk.reqDk !== undefined && sk.reqM === undefined;
    if (player.cls === 'warrior') return sk.reqW !== undefined;
    if (player.cls === 'royal') return sk.reqRoy !== undefined;
    return false;
}
function renderClassicSkillBook(sDiv) {
    if (!sDiv || typeof player === 'undefined' || !player) return;
    let stateBook = classicSkillBookState;
    let inherited = new Set(window.LineageClassUI?.inheritedSpells(player) || []);
    let allIds = Object.keys(DB.skills).filter(id => !inherited.has(id) && DB.skills[id] && !DB.skills[id].procOnly && id.indexOf('sk_helm_') !== 0);
    let accessibleGeneral = allIds.filter(id => { let sk = DB.skills[id]; return sk.reqM !== undefined && skillReqLv(sk, id) !== undefined; });
    let classSkills = allIds.filter(id => classicSkillIsClassSkill(DB.skills[id]));
    let granted = [...new Set(player.grantedSkills || [])].filter(id => DB.skills[id] && !inherited.has(id));
    classSkills = classSkills.filter(id => !granted.includes(id));
    accessibleGeneral = accessibleGeneral.filter(id => !granted.includes(id) && !classSkills.includes(id));
    let classLabel = classicSkillClassLabel();
    if (stateBook.mode === 'class' && !classSkills.length) stateBook.mode = 'general';
    if (stateBook.mode === 'equipment' && !granted.length) stateBook.mode = 'general';
    if (stateBook.mode === 'general' && !accessibleGeneral.length && classSkills.length) stateBook.mode = 'class';   

    const tiers = [...new Set(accessibleGeneral.map(id => Number(DB.skills[id].tier)))].filter(Number.isInteger).sort((a,b) => a-b);
    if (tiers.length && !tiers.includes(stateBook.tier)) stateBook.tier = tiers[0];
    let list = [];
    if (stateBook.mode === 'class') list = classSkills.map(id => ({ id:id, tier:null }));
    else if (stateBook.mode === 'equipment') list = granted.map(id => ({ id:id, tier:null }));
    else {
        list = accessibleGeneral.filter(id => Number(DB.skills[id].tier) === stateBook.tier)
            .map(id => ({ id, tier: stateBook.tier }));
    }
    if (stateBook.mode === 'class' || !classSkills.length) (player._xs || []).forEach(x => list.push({ id:x.id, tier:null, xv:1 }));
    while (list.length < CLASSIC_PAGE_CELLS) list.push({ id:null, tier:null });
    let cells = list.map(entry => {
        let id = entry.id;
        if (!id) return '<div class="classic-skill-cell classic-skill-empty"></div>';
        if (entry.xv) return `<div class="classic-skill-cell afk-xver" title="${AfkXver.esc(AfkXver.skillName(id))}"><img src="${AfkXver.ICON}" alt="\u7121\u6cd5\u4f7f\u7528" style="width:80%;height:80%;margin:10%;"></div>`;
        let sk = DB.skills[id];
        let learned = (player.skills || []).includes(id);
        let grantedSkill = granted.includes(id);
        let needLv = grantedSkill ? 0 : skillReqLv(sk, id);
        let elementOk = !sk.reqEle || player.elfEle === sk.reqEle;
        let elementChosen = !sk.reqEleAny || !!player.elfEle;
        let usable = learned && elementOk && elementChosen && (grantedSkill || needLv === undefined || player.lv >= needLv);
        let dim = learned ? (usable ? '' : ' classic-skill-unavailable') : ' classic-skill-unlearned';
        let img = '<img src="' + getIconUrl(sk, true) + '" onerror="this.style.display=\'none\';" alt="' + sk.n + '">';
        img += '<span class="classic-skill-name">' + sk.n + '</span><span class="classic-skill-status">' + (!learned ? '\u672a\u5b78\u7fd2' : (usable ? '\u5df2\u5b78\u7fd2' : '\u689d\u4ef6\u4e0d\u8db3')) + '</span>';
        let tierAttr = entry.tier ? ' data-tier="' + entry.tier + '"' : '';
        if (learned && usable && sk.type === 'manual') return '<button class="classic-skill-cell tip-host' + dim + '"' + tierAttr + ' data-tip-skill="' + id + '" title="' + sk.n + '" onclick="manualCast(\'' + id + '\')">' + img + '</button>';
        return '<div class="classic-skill-cell tip-host' + dim + '"' + tierAttr + ' data-tip-skill="' + id + '" title="' + sk.n + '">' + img + (!learned ? '<span class="classic-skill-lock">\u25c6</span>' : '') + '</div>';
    }).join('');

    let tierButtons = '';
    if (stateBook.mode === 'general' && tiers.length > 1) {
        tierButtons = tiers.map(t => '<button type="button" data-skill-tier="' + t + '" aria-pressed="' + (stateBook.tier === t) + '" class="classic-skill-tier-hit tier-' + t + '" onclick="classicSkillChooseTier(' + t + ')" aria-label="' + t + '\u968e\u4e00\u822c\u9b54\u6cd5"><span class="classic-skill-tier-label">' + t + '\u968e</span></button>').join('');
    }
    let sprite = 538 + stateBook.tier;
    let modeButtons = '<button class="' + (stateBook.mode === 'general' ? 'active' : '') + '" onclick="classicSkillChooseMode(\'general\')">\u4e00\u822c</button>'
        + (classSkills.length ? '<button class="' + (stateBook.mode === 'class' ? 'active' : '') + '" onclick="classicSkillChooseMode(\'class\')">' + (player.cls === 'elf' ? '\u7cbe\u9748' : '\u8077\u696d') + '</button>' : '')
        + (granted.length ? '<button class="' + (stateBook.mode === 'equipment' ? 'active' : '') + '" onclick="classicSkillChooseMode(\'equipment\')">\u88dd\u5099</button>' : '');
    let heading = stateBook.mode === 'general' ? (stateBook.tier + '\u968e\u4e00\u822c\u9b54\u6cd5') : (stateBook.mode === 'equipment' ? '\u88dd\u5099\u6388\u4e88\u9b54\u6cd5' : classLabel);
    let _spv = (player.d && player.d.magicDmg != null) ? Math.round(player.d.magicDmg) : 0;
    let _mrv = (player.d && player.d.mr != null) ? Math.round(player.d.mr) : 0;
    sDiv.innerHTML = '<div class="classic-skill-window" data-skill-mode="' + stateBook.mode + '">'
        + '<div class="classic-skill-heading">' + heading + '</div>'
        + '<div class="classic-skill-mode">' + modeButtons + '</div>'
        + (tierButtons ? '<div class="classic-skill-tier-strip" style="background-image:url(\'assets/ui/skill-level/' + sprite + '.webp\')">' + tierButtons + '</div>' : '')
        + '<div class="classic-skill-grid-scroll"><div class="classic-skill-grid">' + cells + '</div></div>'
        + '<button type="button" class="classic-skill-scroll classic-skill-scroll-up" aria-label="\u6280\u80fd\u5411\u4e0a\u6372\u52d5" onclick="classicSkillScrollRows(-1)"></button>'
        + '<button type="button" class="classic-skill-scroll classic-skill-scroll-down" aria-label="\u6280\u80fd\u5411\u4e0b\u6372\u52d5" onclick="classicSkillScrollRows(1)"></button>'
        + '<div class="classic-skill-stat classic-skill-stat-sp">' + _spv + '</div>'
        + '<div class="classic-skill-stat classic-skill-stat-mr">' + _mrv + '</div>'
        + '</div>';
    window.LineageClassUI?.tabSkills();
}
function renderTabs(force, visibleScope) {
    if(state.ff || (typeof catchupActive === 'function' && catchupActive())) return; 
    
    if(!force && (_tabPointerDown || _tabWheelActive)) { _tabRebuildPending = true; return; }
    
    if(force && _tabWheelActive) { _tabRebuildPending = true; _tabForcePending = true; return; }
    
    if(!force && state.inTick) { if(!_tabThrottleTimer) _tabThrottleTimer = setTimeout(function(){ _tabThrottleTimer = null; renderTabs(); }, TAB_REBUILD_THROTTLE_MS); return; }
    if(_tabThrottleTimer) { clearTimeout(_tabThrottleTimer); _tabThrottleTimer = null; }
    
    
    let _sig = (function(){
        let inv = player.inv.map(i => itemSig(i) + '.' + (i.cnt||1) + '.' + (i.lock?1:0) + '.' + (i.junk?1:0)).join(';');   
        let eq = Object.keys(player.eq).map(k => { let e = player.eq[k]; return e ? `${k}:${itemSig(e)}.${e.cnt||0}` : k+':'; }).join(',');   
        let dd = player.d;
        
        
        return `${inv}#${eq}#${(player.skills||[]).join(',')}#${(player.grantedSkills||[]).join(',')}#${player.cls}#${player.lv}#${player.elfEle||''}#${player.mastery||''}#${dd.str+dd.dex+dd.con+dd.int+dd.wis}#${dd.weightPct||0}.${dd.loadTier||0}.${Math.round(dd.magicDmg||0)}.${Math.round(dd.mr||0)}`;
    })();
    if(!force && _sig === renderTabs._sig) return;
    renderTabs._sig = _sig;
    if (visibleScope === 'skill') {
        const skill = document.getElementById('tab-skill');
        const view = skill.querySelector('.classic-skill-grid-scroll');
        const top = view ? view.scrollTop : skill.scrollTop;
        renderClassicSkillBook(skill);
        const next = skill.querySelector('.classic-skill-grid-scroll');
        if (next) next.scrollTop = top; else skill.scrollTop = top;
        updateSummonLock();
        return;
    }
    
    let _scroll = {};
    ['tab-items','tab-weapons','tab-armors','tab-equip','tab-skill'].forEach(id => { let el = document.getElementById(id); if(el) { let sc=el.querySelector('.classic-inventory-viewport,.classic-skill-grid-scroll'); _scroll[id] = sc ? sc.scrollTop : el.scrollTop; } });   

    let eDiv = document.getElementById('tab-equip');
    if (!visibleScope || visibleScope === 'equip') {
    eDiv.innerHTML = '';
    { let _wd = player.d || {}; let _t = _wd.loadTier || 0; let _hdr = document.createElement('div'); _hdr.className = 'classic-list-toolbar text-center py-0.5 rounded bg-slate-900/60 border border-slate-700 text-sm font-bold leading-tight' + (_t >= 1 ? ' cursor-help' : ''); if (_t >= 1) { _hdr.title = _t === 1 ? '\u8ca0\u91cd50%\u2191\uff1aHP/MP\u4e0d\u81ea\u7136\u6062\u5fa9' : (_t === 2 ? '\u8ca0\u91cd82%\u2191\uff1aHP/MP\u4e0d\u81ea\u7136\u6062\u5fa9\u3001\u505c\u81ea\u52d5\u65bd\u6cd5\u3001\u653b\u901f\u8b8a\u6162' : '\u8ca0\u91cd100%\u2191\uff1aHP/MP\u4e0d\u81ea\u7136\u6062\u5fa9\u3001\u505c\u81ea\u52d5\u65bd\u6cd5\u3001\u653b\u901f\u5927\u5e45\u8b8a\u6162'); } _hdr.innerHTML = `<span class="${getLoadColor(_t)}">\u8ca0\u91cd ${_wd.weightPct||0}%</span>`; eDiv.appendChild(_hdr); }
    const _baseSlots = [{k:'wpn',n:'\u6b66\u5668'}, ...(((player.cls === 'warrior' && player.skills.includes('sk_warrior_dualaxe')) || player.eq.offwpn || (typeof dualWieldOffhandOk === 'function' && dualWieldOffhandOk())) ? [{k:'offwpn',n:'\u526f\u624b\u6b66\u5668'}] : [])  , {k:'shield',n:'\u526f\u624b'},{k:'helm',n:'\u982d\u76d4'},{k:'armor',n:'\u76d4\u7532'},{k:'shin',n:'\u811b\u7532'},{k:'tshirt',n:'T\u6064'},{k:'cloak',n:'\u6597\u7bf7'},{k:'gloves',n:'\u624b\u5957'},{k:'boots',n:'\u9577\u9774'},{k:'amulet',n:'\u9805\u934a'},{k:'ear1',n:'\u8033\u74b0'},{k:'ear2',n:'\u8033\u74b0'},{k:'ring1',n:'\u6212\u6307'},{k:'ring2',n:'\u6212\u6307'},{k:'ring3',n:'\u6212\u6307'},{k:'ring4',n:'\u6212\u6307'},{k:'belt',n:'\u8170\u5e36'},{k:'doll',n:'\u9b54\u6cd5\u5a03\u5a03'},{k:'arrow',n:'\u7bad\u77e2'},{k:'eye',n:'\u9b54\u773c'}, ...((typeof window.__afkRebirthSlotOn === 'function' && window.__afkRebirthSlotOn(player)) ? [{k:'bracelet',n:'\u624b\u74b0 1'},{k:'bracelet2',n:'\u624b\u74b0 2'},{k:'engrave',n:'\u9060\u5f81\u5fbd\u8a18'}]     : []), ...((typeof window.__afkHolySlotOn === 'function' && window.__afkHolySlotOn(player)) ? [{k:'holy',n:'\u8056\u7269'}] : [])  , ...((typeof window.__afkSigilSlotOn === 'function' && window.__afkSigilSlotOn(player)) ? [{k:'sigil',n:'\u8056\u7d0b'}] : []), ...((typeof window.__afkMioSlotOn === 'function' && window.__afkMioSlotOn(player)) ? [{k:'mio',n:'\u5bc6\u5967\u4e4b\u5361'}] : [])  , ...((typeof window.__afkGuardSlotOn === 'function' && window.__afkGuardSlotOn(player)) ? [{k:'guard',n:'\u5b88\u8b77\u8005'}] : [])  ];       
    const _remSlots = (typeof SHERINE_REMAINS !== 'undefined') ? SHERINE_REMAINS.map(r => ({ k: r.id, n: '\u907a\u9ab8' + r.n })) : [];   
    
    const _padCells = Math.max(0, CLASSIC_PAGE_CELLS - _baseSlots.length);
    const slots = [..._baseSlots, ...Array.from({ length: _remSlots.length ? _padCells : 0 }, () => ({ filler: true })), ..._remSlots];
    
    let setCheck = {}, _setSeen = {};
    for (let k in player.eq) {
        let e = player.eq[k];
        if(e) {
            let ed = DB.items[e.id];
            if(ed.set && !_setSeen[e.id]) { _setSeen[e.id] = true; setCheck[ed.set] = (setCheck[ed.set]||0) + 1; }   
        }
    }
    let activeSets = [];
    if(setCheck['leather'] >= 4) activeSets.push('leather');   
    if(setCheck['bone'] >= 3) activeSets.push('bone');
    if(setCheck['dk'] >= 4) activeSets.push('dk');
    if(setCheck['silver'] >= 4) activeSets.push('silver');
    if(setCheck['oasis'] >= 4) activeSets.push('oasis');
    if(setCheck['gnome'] >= 3) activeSets.push('gnome');
    if(setCheck['mage'] >= 2) activeSets.push('mage');
    if(setCheck['kurt'] >= 4) activeSets.push('kurt');
    if(setCheck['mr'] >= 2) activeSets.push('mr');   
    if(setCheck['guard'] >= 3) activeSets.push('guard');
    if(setCheck['steel'] >= 5) activeSets.push('steel');
    if(setCheck['kinglord'] >= 4) activeSets.push('kinglord');   
    if(setCheck['demon'] >= 4) activeSets.push('demon');   
    if(setCheck['orin'] >= 2) activeSets.push('orin');   
    if(setCheck['icequeen_charm'] >= 3) activeSets.push('icequeen_charm');   
    if(setCheck['frost'] >= 3) activeSets.push('frost');   
    if(setCheck['bluepirate'] >= 4) activeSets.push('bluepirate');   
    if(setCheck['priest'] >= 5) activeSets.push('priest');   

    slots.forEach(s => {
        if (s.filler) {   
            let f = document.createElement('div');
            f.className = 'classic-grid-empty'; f.setAttribute('aria-hidden', 'true');
            eDiv.appendChild(f);
            return;
        }
        let eq = player.eq[s.k];
        let isSetActive = false, _setN = 0;
        if(eq && DB.items[eq.id].set && activeSets.includes(DB.items[eq.id].set)) { isSetActive = true; _setN = setCheck[DB.items[eq.id].set] || 0; }
        
        
        
        let _remGrp = (s.k.startsWith('rem_') && eq && eq.seteff) ? eq.seteff.slice(0, 2) : null;
        let _remN = _remGrp ? ((player._sherineSetCnt && player._sherineSetCnt[_remGrp]) || 0) : 0;
        let isSherineActive = _remN >= 2;
        let _remCls = !_remGrp ? ''
            : (isSherineActive ? ` rem-slot-lit ${_remN >= 5 ? 'rem-tier-5' : (_remN >= 3 ? 'rem-tier-3' : 'rem-tier-2')}` : ' rem-slot-dim');
        
        let _setCls = isSetActive ? ` set-slot-lit ${_setN >= 5 ? 'set-tier-5' : (_setN >= 3 ? 'set-tier-3' : 'set-tier-2')}` : '';

        let el = document.createElement('div');
        el.dataset.equipSlot=s.k;el.dataset.slotLabel=s.n;
        
        el.className = `list-item text-base rounded mb-1 ${isSherineActive
            ? 'bg-green-900 border border-green-400 ring-1 ring-green-400/60 shadow-[0_0_10px_rgba(74,222,128,0.6)]'
            : (isSetActive ? 'bg-amber-900 border border-amber-400 ring-1 ring-amber-400/60 shadow-[0_0_10px_rgba(245,158,11,0.55)]' : 'bg-slate-800')}${_remCls}${_setCls}`;
        if(eq) {
            let d = DB.items[eq.id];
            let imgUrl = getIconUrl(d);
            
            let glowClass = getGlowClass(eq, d);
            let imgHtml = `<img src="${imgUrl}" onerror="this.style.opacity='0';" class="object-contain pointer-events-none ${glowClass}">`;
            let _showEquipped = (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') && !d.isArrow;
            let _cornerValue = (Number(eq.en) || 0) > 0
                ? `<span class="classic-icon-corner-value is-enhance">+${capEn(eq.en, d)}</span>`
                : ((eq.cnt || 1) > 1 ? `<span class="classic-icon-corner-value is-count">${(eq.cnt || 1).toLocaleString()}</span>` : '');
            let _equippedBadge = _showEquipped ? '<span class="classic-equipped-badge" aria-hidden="true">E</span>' : '';
            el.classList.add('tip-host');
            el.setAttribute('data-tip-uid', eq.uid); el.setAttribute('data-tip-src', 'eq');   
            if (eq.lock) el.classList.add('classic-item-locked');
            el.innerHTML = `<div class="classic-icon-box">${imgHtml}${_equippedBadge}${_cornerValue}</div><div class="classic-name-box"><span class="classic-slot-name">${s.n}</span><span class="${getItemColor(eq)} font-bold">${getItemFullName(eq)}</span></div>${eq.lock ? '<span class="classic-item-lock-badge" aria-hidden="true">\ud83d\udd12</span>' : ''}`;
            el.setAttribute('aria-label',s.n+'\u30fb'+d.n);el.setAttribute('role','button');el.tabIndex=0;
            el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();}};
            el.onclick = () => openModal(eq, true, s.k);
        } else {
            let _rlv = (s.k === 'ring3') ? 76 : (s.k === 'ring4') ? 81 : (s.k === 'ear2') ? 59 : 0;   
            let _locked = _rlv && player.lv < _rlv;
            el.title = _locked ? `${s.n}\uff08\u9700 Lv${_rlv}\uff09` : `${s.n}\uff08\u7a7a\uff09`;
            el.innerHTML = `<div class="classic-icon-box"></div><div class="classic-name-box"><span class="classic-slot-name">${s.n}</span><span class="${_locked ? 'text-red-400' : 'text-slate-500'}">${_locked ? '\u9700 Lv' + _rlv : '- \u7a7a -'}</span></div>`;
        }
        eDiv.appendChild(el);
    });
    
    }
    
    let wDiv = document.getElementById('tab-weapons');
    let aDiv = document.getElementById('tab-armors');
    let iDiv = document.getElementById('tab-items');

    
    [[wDiv,'weapons','wpn'],[aDiv,'armors','arm'],[iDiv,'items','item']].forEach(([div,tab,type])=>{
        if (!visibleScope || visibleScope === tab) { div.innerHTML='';div.appendChild(buildQuickHeader(type)); }
    });

if (window.AfkXver) AfkXver.free(player);
player.inv.forEach(i => {
    if(!DB.items[i.id]) return;
    let d = DB.items[i.id];

    
    let statusTag = '';
    let itemBg = 'bg-slate-800'; 
    let dimIcon = false; 
    if (d.xv) { statusTag = '<span class="text-red-500 text-[10px] font-bold">[\u7121\u6cd5\u4f7f\u7528]</span>'; itemBg = 'bg-slate-900'; }

    if (d.type === 'skillbk') {
        let sk = DB.skills[d.sk];
        
        let isClsPossible = skillReqLv(sk, d.sk) !== undefined;   
        
        if (player.skills.includes(d.sk)) {
            statusTag = '<span class="text-slate-500 text-[10px] font-bold">[\u5df2\u5b78\u7fd2]</span>';
            itemBg = 'bg-slate-900 opacity-70'; 
        } else if (!isClsPossible) {
            statusTag = '<span class="text-red-500 text-[10px] font-bold">[\u7121\u6cd5\u5b78\u7fd2]</span>';
            itemBg = 'bg-red-950/40'; 
        }
    } 
    
    else if (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') {
    
    let canEquip = checkCanEquip(i);
    
    if (!canEquip) {
        statusTag = '<span class="text-red-500 text-[10px] font-bold">[' + ((window.__afkEquipWhy && window.__afkEquipWhy(i, true)) || '\u7121\u6cd5\u88dd\u5099') + ']</span>';  
        itemBg = 'bg-red-950/40'; 
        dimIcon = true; 
    }
}

    
    let el = document.createElement('div'); 
    
    el.className = `list-item tip-host text-base ${itemBg} rounded mb-1 ${i.lock && !d.xv ? 'border-red-900 border-2' : ''}`;
    el.setAttribute('data-tip-uid', i.uid); el.setAttribute('data-tip-src', 'inv');   
    if (d.xv) el.classList.add('afk-xver'); else if (i.lock) el.classList.add('classic-item-locked');
    else if (i.junk) el.classList.add('classic-item-junk');
    
    
    let imgUrl = getIconUrl(d);
    let glowClass = getGlowClass(i, d);
    let _dimStyle = dimIcon ? ' style="opacity:0.3;filter:grayscale(0.6);"' : '';   
    let imgHtml = `<img src="${imgUrl}" onerror="this.style.opacity='0';" class="w-6 h-6 object-contain pointer-events-none ${glowClass}"${_dimStyle}>`;
    let _invCornerValue = (Number(i.en) || 0) > 0
        ? `<span class="classic-icon-corner-value is-enhance">+${capEn(i.en, d)}</span>`
        : ((i.cnt || 1) > 1 ? `<span class="classic-icon-corner-value is-count">${(i.cnt || 1).toLocaleString()}</span>` : '');
    
    
    let _rowInner = `<div class="classic-item-main"><div class="classic-icon-box">${imgHtml}${_invCornerValue}</div><div class="classic-name-box"><span class="${getItemColor(i)} font-bold">${getItemFullName(i)}</span><span class="classic-item-flags">${statusTag}</span></div>${i.lock && !d.xv ? '<span class="classic-item-lock-badge" aria-hidden="true">\ud83d\udd12</span>' : ''}${(i.junk && !i.lock) ? '<span class="classic-item-junk-label">\u5ee2\u54c1</span>' : ''}</div>`;   

    
    let _qeType = (d.type === 'wpn' && !d.isArrow) ? 'wpn' : ((d.type === 'arm' || d.type === 'acc') ? 'arm' : null);
    let _qjType = (d.type === 'wpn') ? 'wpn' : ((d.type === 'arm' || d.type === 'acc') ? 'arm' : 'item');   
    if (_qeType && quickEnh[_qeType].active && _qeCanSelect(d, i, _qeType)) {   
        let _checked = !!quickEnh[_qeType].sel[i.uid];
        el.innerHTML = `<div class="flex items-center justify-between gap-2">${_rowInner}<input type="checkbox" class="pointer-events-none w-4 h-4 mr-1 flex-shrink-0" ${_checked ? 'checked' : ''}></div>`;
        if (_checked) el.className += ' ring-2 ring-blue-500/70';
        el.onclick = () => toggleQuickItem(_qeType, i.uid);
    } else if (quickJunk[_qjType].active && _qjCanSelect(d, i, _qjType)) {   
        let _checked = !!quickJunk[_qjType].sel[i.uid];
        el.innerHTML = `<div class="flex items-center justify-between gap-2">${_rowInner}<input type="checkbox" class="pointer-events-none w-4 h-4 mr-1 flex-shrink-0" ${_checked ? 'checked' : ''}></div>`;
        if (_checked) el.className += ' ring-2 ring-amber-500/70';
        el.onclick = () => toggleQuickJunkItem(_qjType, i.uid);
    } else {
        el.innerHTML = _rowInner;
        
        
        
        const _dblAct = (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') ? 'equip'
            : ((i.id !== 'candle' && (d.type === 'pot' || d.type === 'skillbk' || d.type === 'scroll' || ((d.type === 'misc' || d.type === 'etc') && d.eff && !d.noUse))) ? 'use' : null);  
        if (_dblAct) {
            el.onclick = () => { clearTimeout(window._invClickTimer); window._invClickTimer = setTimeout(() => openModal(i, false), 230); };
            el.ondblclick = (ev) => {
                clearTimeout(window._invClickTimer);
                ev.preventDefault(); ev.stopPropagation();
                if (_dblAct === 'equip') equipItem(i); else useItem(i.uid);
            };
        } else {
            
            el.onclick = () => openModal(i, false);
        }
    }
    
    
    const _tabType = d.xvTab || d.type;
    if (_tabType === 'wpn') {
        wDiv.appendChild(el); 
    } else if (_tabType === 'arm' || _tabType === 'acc') {
        aDiv.appendChild(el); 
    } else {
        iDiv.appendChild(el); 
    }
});
    
    [eDiv,wDiv,aDiv,iDiv].filter(div=>!visibleScope||div.id==='tab-'+visibleScope).forEach(decorateClassicInventoryTab);

    
    
    let sDiv = document.getElementById('tab-skill');
    
    if (!visibleScope || visibleScope === 'skill') renderClassicSkillBook(sDiv);
    
    ['tab-items','tab-weapons','tab-armors','tab-equip','tab-skill'].forEach(id => { let el = document.getElementById(id); if(el && _scroll[id] != null) { let sc=el.querySelector('.classic-inventory-viewport,.classic-skill-grid-scroll'); if(sc)sc.scrollTop=_scroll[id]; else el.scrollTop=_scroll[id]; } });   
    updateSummonLock();
    if ((!visibleScope || visibleScope === 'equip') && typeof refreshEquipmentWindow === 'function') refreshEquipmentWindow();
}




let _invSortMenuOpen = false;
if (typeof document !== 'undefined' && document.addEventListener && !document._invSortOutsideBound) {
    document.addEventListener('click', function(ev){
        if (!_invSortMenuOpen) return;
        if (ev.target && ev.target.closest && ev.target.closest('.classic-sort-wrap')) return;   
        _invSortMenuOpen = false;
        try { document.querySelectorAll('.classic-sort-menu.open').forEach(function(m){ m.classList.remove('open'); }); } catch(e){}
    });
    document._invSortOutsideBound = true;
}
function decorateClassicInventoryTab(div){
    if(!div)return;
    div.classList.add('classic-inventory-tab');
    let shell=document.createElement('div');
    shell.className='classic-inventory-shell';
    let viewport=document.createElement('div');
    viewport.className='classic-inventory-viewport';
    Array.from(div.children).filter(x=>!x.classList.contains('classic-list-toolbar')&&!x.classList.contains('sticky')).forEach(x=>viewport.appendChild(x));
    
    let used=viewport.querySelectorAll('.list-item,.classic-grid-empty').length;   
    for(let n=used;n<CLASSIC_PAGE_CELLS;n++){
        let empty=document.createElement('div');
        empty.className='classic-grid-empty';
        empty.setAttribute('aria-hidden','true');
        viewport.appendChild(empty);
    }
    let up=document.createElement('button');
    up.type='button'; up.className='classic-inventory-scroll classic-inventory-scroll-up'; up.setAttribute('aria-label','\u5411\u4e0a\u6372\u52d5');
    up.onclick=()=>viewport.scrollBy({top:-Math.max(32,viewport.clientHeight/CLASSIC_GRID_ROWS),behavior:'smooth'});
    let down=document.createElement('button');
    down.type='button'; down.className='classic-inventory-scroll classic-inventory-scroll-down'; down.setAttribute('aria-label','\u5411\u4e0b\u6372\u52d5');
    down.onclick=()=>viewport.scrollBy({top:Math.max(32,viewport.clientHeight/CLASSIC_GRID_ROWS),behavior:'smooth'});
    let sortWrap=document.createElement('div');
    sortWrap.className='classic-sort-wrap';
    let sortBtn=document.createElement('button');
    sortBtn.type='button'; sortBtn.className='classic-sort-button'; sortBtn.title='\u6574\u7406\u80cc\u5305'; sortBtn.setAttribute('aria-label','\u6574\u7406\u80cc\u5305'); sortBtn.textContent='\u2195';
    let sortMenu=document.createElement('div');
    sortMenu.className='classic-sort-menu';
    if(_invSortMenuOpen)sortMenu.classList.add('open');   
    let mode=inventorySortMode();
    sortMenu.innerHTML=`<button type="button" data-sort="category" class="${mode==='category'?'active':''}">\u5206\u985e\u6574\u7406</button><button type="button" data-sort="quality" class="${mode==='quality'?'active':''}">\u54c1\u8cea\u6574\u7406</button><button type="button" data-sort="name" class="${mode==='name'?'active':''}">\u540d\u7a31\u6574\u7406</button><label><input type="checkbox" ${player.inventoryAutoSort===false?'':'checked'}> \u53d6\u5f97\u7269\u54c1\u6642\u81ea\u52d5\u6574\u7406</label>`;
    sortBtn.onclick=(ev)=>{ev.stopPropagation();_invSortMenuOpen=!_invSortMenuOpen;sortMenu.classList.toggle('open',_invSortMenuOpen);};
    sortMenu.querySelectorAll('[data-sort]').forEach(b=>b.onclick=(ev)=>{ev.stopPropagation();_invSortMenuOpen=false;setInventorySortMode(b.dataset.sort);});
    let auto=sortMenu.querySelector('input');if(auto)auto.onchange=()=>toggleInventoryAutoSort(auto.checked);
    sortWrap.appendChild(sortBtn);sortWrap.appendChild(sortMenu);
    shell.appendChild(viewport); shell.appendChild(up); shell.appendChild(down); shell.appendChild(sortWrap);
    let quick=Array.from(div.children).find(x=>x.classList.contains('sticky'));
    if(quick)quick.classList.add('classic-list-toolbar');
    
    
    
    let quickRow=quick&&document.body&&document.body.classList.contains('afk-invlist')?(quick.querySelector(':scope > .flex')||quick):null;
    if(quickRow){sortWrap.classList.add('classic-sort-wrap--bar');quickRow.classList.add('classic-sort-row');quickRow.appendChild(sortWrap);}
    div.appendChild(shell);
}


const SUMMON_BUFF_IDS = ['sk_zombie', 'sk_summon', 'sk_elf_summon', 'sk_elf_summon2'];
function summonBuffChecked() {
    for (let id of SUMMON_BUFF_IDS) { let c = document.getElementById('auto-sk-' + id); if (c && c.checked) return id; }
    return null;
}
function updateSummonLock() {
    let checkedBuff = summonBuffChecked();
    
    SUMMON_BUFF_IDS.forEach(id => {
        let c = document.getElementById('auto-sk-' + id);
        if (!c) return;
        let unavail = c.dataset.unavail === '1';
        let lock = checkedBuff ? (checkedBuff !== id) : false;
        c.disabled = unavail || lock;
        let lbl = c.closest('label');
        if (lbl) lbl.classList.toggle('opacity-50', unavail || lock);
    });
    
    let charmBtn = document.getElementById('manual-btn-sk_charm');
    if (charmBtn) {
        let unavail = charmBtn.dataset.unavail === '1';
        charmBtn.disabled = unavail;
        charmBtn.classList.toggle('opacity-50', unavail);
        charmBtn.classList.toggle('cursor-not-allowed', unavail);
    }
}
function onSummonToggle(sid) {
    let c = document.getElementById('auto-sk-' + sid);
    if (c && c.checked) {
        
        SUMMON_BUFF_IDS.forEach(id => { if (id !== sid) { let o = document.getElementById('auto-sk-' + id); if (o) o.checked = false; } });
    } else {
        
        player.buffs[sid] = 0;
        if (player.summon && player.summon.skId === sid) {
            logCombat(`<span class="text-purple-300">${player.summon.n}</span> \u6d88\u5931\u4e86\u3002`, 'magic', 'summon');
            player.summon = null;
            calcStats();
            renderStatusEffects();
        }
        if (typeof summonV2DismissAll === 'function' && ((player._summonV2Sk || 'sk_summon') === sid)) summonV2DismissAll();   
        if (sid === 'sk_zombie' && typeof necroDismissOwner === 'function') necroDismissOwner(player);
    }
    updateSummonLock();
}

function onAwakenToggle(sid) {
    let c = document.getElementById('auto-sk-' + sid);
    if (c && c.checked && !(typeof _afkM === 'function' ? _afkM(player, 'k_awaken') : player.mastery === 'k_awaken')) {
        ['sk_dragon_awaken_antares','sk_dragon_awaken_falion','sk_dragon_awaken_baraka'].forEach(id => {
            if (id !== sid) { let o = document.getElementById('auto-sk-' + id); if (o) o.checked = false; }
        });
    } else if (c && !c.checked) {
        endAutoBuffNow(sid);   
    }
    renderSkillSelects();
}

function endAutoBuffNow(sid) {
    let sk = DB.skills[sid]; if (!sk) return false;
    let ended = false;
    if (sk.type === 'heal' && sk.autoBuff) {   
        if (player.hots && player.hots[sid]) { delete player.hots[sid]; ended = true; }
    } else {   
        if ((player.buffs[sid] || 0) > 0) { player.buffs[sid] = 0; ended = true; }
    }
    if (ended) { if (typeof calcStats === 'function') calcStats(); if (typeof renderStatusEffects === 'function') renderStatusEffects(); if (typeof updateUI === 'function') updateUI(); }
    return ended;
}

function onAutoBuffToggle(sid) {
    let c = document.getElementById('auto-sk-' + sid);
    if (!c) return;
    if (c.checked && (sid === 'sk_holy_dash' || sid === 'sk_elf_winddash')) {
        let other = sid === 'sk_holy_dash' ? 'sk_elf_winddash' : 'sk_holy_dash';
        let o = document.getElementById('auto-sk-' + other);
        if (o) o.checked = false;
        endAutoBuffNow(other);
    } else if (!c.checked) {
        endAutoBuffNow(sid);
    }
}

const POTION_BUFF_ENDERS = [['set-haste','haste'],['set-brave','brave'],['set-blue','blue'],['set-cautious','cautious'],['set-elfcookie','elfcookie'],['set-poly','poly'],['set-magicbarrier','sk_magic_shield']];
function wireBuffEnders() {
    POTION_BUFF_ENDERS.forEach(function(pair){
        let el = document.getElementById(pair[0]);
        if (el && !el._buffEnderWired) {
            el._buffEnderWired = true;
            el.addEventListener('change', function(){
                if (!el.checked && player.buffs && (player.buffs[pair[1]] || 0) > 0) {
                    player.buffs[pair[1]] = 0;   
                    if (typeof calcStats === 'function') calcStats();
                    if (typeof renderStatusEffects === 'function') renderStatusEffects();
                    if (typeof updateUI === 'function') updateUI();
                }
            });
        }
    });
}

function renderSkillSelects() {
    
    let prevAtk = document.getElementById('sel-atk-skill') ? document.getElementById('sel-atk-skill').value : '';
    let prevHeal = document.getElementById('sel-heal-skill') ? document.getElementById('sel-heal-skill').value : '';
    let prevConvert = document.getElementById('sel-convert-skill') ? document.getElementById('sel-convert-skill').value : '';
    let aHtml = '<option value="">\u7121</option>', hHtml = '<option value="">\u7121</option>', cHtml = '<option value="">\u7121</option>';
    let buffHtml = '';
    let sortedSkills = [...player.skills].filter(s => DB.skills[s] && !DB.skills[s].procOnly).sort((a,b) => DB.skills[a].tier - DB.skills[b].tier);   
    
    sortedSkills.forEach(sid => {
        let sk = DB.skills[sid];
        let skillDisplayName = (sid === 'sk_zombie' && player.eq && player.eq.shield && equipmentBaseId(player.eq.shield) === 'relic_necro_book') ? '\u9ab7\u9acf\u5fa9\u751f' : sk.n;
        let isAvail = true;
        let __granted = player.grantedSkills && player.grantedSkills.includes(sid);
        let needLv = skillReqLv(sk, sid);   
        if(!__granted && (needLv === undefined || player.lv < needLv)) isAvail = false;
        if(!__granted && sk.reqEle && player.elfEle !== sk.reqEle) isAvail = false;
        if(!__granted && sk.reqEleAny && !player.elfEle) isAvail = false;
        
        let dis = isAvail ? '' : 'disabled class="text-slate-500"';
        
        if(sk.type === 'atk' && !sk.healSlot) aHtml += `<option value="${sid}" ${dis}>${skillDisplayName}</option>`;
        if((sk.type === 'heal' && !sk.autoBuff && !['sk_antidote','sk_holy_light','sk_cancel'].includes(sid)) || (sk.type === 'atk' && sk.healSlot)) hHtml += `<option value="${sid}" ${dis}>${skillDisplayName}</option>`;
        let __isPurify = (sid === 'sk_antidote' || sid === 'sk_holy_light' || sid === 'sk_cancel');
        if(sk.type === 'buff' || (sk.type === 'heal' && sk.autoBuff) || __isPurify) {
            let checked = document.getElementById(`auto-sk-${sid}`)?.checked ? 'checked' : '';
            let sumAttr = sk.summon ? ` onchange="onSummonToggle('${sid}')" data-summon="1" data-unavail="${isAvail?'0':'1'}"` : '';
            
            let __cancelOn = player.skills.includes('sk_cancel') && document.getElementById('auto-sk-sk_cancel')?.checked;
            let __locked = (sid === 'sk_antidote' || sid === 'sk_holy_light') && __cancelOn;
            
            let __awakenLocked = sk.awaken && !(typeof _afkM === 'function' ? _afkM(player, 'k_awaken') : player.mastery === 'k_awaken') && !document.getElementById('auto-sk-'+sid)?.checked && ['sk_dragon_awaken_antares','sk_dragon_awaken_falion','sk_dragon_awaken_baraka'].some(a => document.getElementById('auto-sk-'+a)?.checked);
            let __awakenAttr = sk.awaken ? ` onchange="onAwakenToggle('${sid}')"` : '';
            let __dis = (!isAvail || __locked || __awakenLocked) ? 'disabled' : '';
            let __purAttr = (sid === 'sk_cancel') ? ` onchange="renderSkillSelects()"` : '';
            
            let __autoBuffAttr = (!__isPurify && !sk.summon && !sk.awaken && (sk.type === 'buff' || (sk.type === 'heal' && sk.autoBuff))) ? ` onchange="onAutoBuffToggle('${sid}')"` : '';
            let __span = __isPurify ? 'text-teal-300' : 'text-purple-300';
            let __ttl = __locked ? ' title="\u9b54\u6cd5\u76f8\u6d88\u8853\u5df2\u6db5\u84cb\u6b64\u6548\u679c"' : (__awakenLocked ? ' title="\u540c\u6642\u53ea\u80fd\u4f7f\u7528\u4e00\u7a2e\u89ba\u9192\uff08\u9700\u300c\u89ba\u9192\u7cbe\u901a\u300d\u624d\u80fd\u4e09\u7a2e\u4e26\u7528\uff09"' : '');
            
            let __sumSel = '';
            if (sid === 'sk_summon' && isAvail && typeof summonV2ActiveForm === 'function') {
                let __ring = (typeof hasSummonCtrlRing === 'function') && hasSummonCtrlRing(player);
                let __cur = summonV2ActiveForm() || '\u2014';
                __sumSel = __ring
                    ? ` <button onclick="openSummonSelect()" class="text-cyan-300 underline" style="font-size:11px;" title="\u53ec\u559a\u63a7\u5236\u6212\u6307\uff1a\u6311\u9078\u53ec\u559a\u7269">\uff3b${__cur}\u25be\uff3d</button>`
                    : ` <span class="text-slate-500" style="font-size:11px;" title="\u88dd\u5099\u53ec\u559a\u63a7\u5236\u6212\u6307\u53ef\u6311\u9078\u53ec\u559a\u7269">\uff3b${__cur}\uff3d</span>`;
            }
            buffHtml += `<label class="cursor-pointer flex items-center gap-2 ${(isAvail && !__locked && !__awakenLocked)?'':'opacity-50'}"${__ttl}><input type="checkbox" id="auto-sk-${sid}" ${checked} ${__dis}${sumAttr}${__awakenAttr}${__purAttr}${__autoBuffAttr}> <span class="${__span}">${skillDisplayName}</span>${__sumSel}</label>`;
        }
        if(sk.type === 'convert') {
            if (needLv !== undefined) cHtml += `<option value="${sid}" ${dis}>${sk.n}</option>`;   
        }
    });
    
    document.getElementById('sel-atk-skill').innerHTML = aHtml;
    document.getElementById('sel-heal-skill').innerHTML = hHtml;
    
    let _atkEl = document.getElementById('sel-atk-skill');
    let _healEl = document.getElementById('sel-heal-skill');
    if(prevAtk && _atkEl.querySelector(`option[value="${prevAtk}"]`)) _atkEl.value = prevAtk;
    if(prevHeal && _healEl.querySelector(`option[value="${prevHeal}"]`)) _healEl.value = prevHeal;
    let _convEl = document.getElementById('sel-convert-skill');
    if(_convEl) {
        _convEl.innerHTML = cHtml;
        if(prevConvert && _convEl.querySelector(`option[value="${prevConvert}"]`)) _convEl.value = prevConvert;
    }
    let _convRow = document.getElementById('ui-convert-row');
    if(_convRow) _convRow.classList.toggle('hidden', player.cls !== 'elf' && player.cls !== 'mage' && !(player.cls === 'royal' && hasMastery('k_royal_magic')));   
    document.getElementById('auto-buff-skills').innerHTML = buffHtml;
    updateSummonLock();
    if (typeof wireBuffEnders === 'function') wireBuffEnders();   
}


function formatStatNumber(val) { const n=Number(val); return Number.isFinite(n)?String(Number(n.toFixed(2))):'\u2014'; }
function formatBonus(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return '\u2014';
    const text = String(Number(n.toFixed(2)));
    return n >= 0 ? `+${text}` : text;
}


const WEAPON_TAGS = {
    wpn_katana: ['\u55ae\u624b\u528d','\u6b66\u58eb\u5200'], wpn_siruge: ['\u55ae\u624b\u528d','\u6b66\u58eb\u5200'], wpn_golden_scepter: ['\u55ae\u624b\u528d','\u6b66\u58eb\u5200'],   
    wpn_dagger2: ['\u5315\u9996'], wpn_dagger1: ['\u5315\u9996'], wpn_11: ['\u5315\u9996'], wpn_33: ['\u5315\u9996'],
    wpn_longsword: ['\u55ae\u624b\u528d'], wpn_9: ['\u55ae\u624b\u528d'], wpn_scimitar: ['\u55ae\u624b\u528d'], wpn_26: ['\u55ae\u624b\u528d'], wpn_damascus: ['\u55ae\u624b\u528d'],
    wpn_elfsword: ['\u55ae\u624b\u528d'], wpn_27: ['\u55ae\u624b\u528d'], wpn_shortsword: ['\u55ae\u624b\u528d'], wpn_redknight: ['\u55ae\u624b\u528d'],
    wpn_invader: ['\u55ae\u624b\u528d'], wpn_34: ['\u55ae\u624b\u528d'], wpn_35: ['\u55ae\u624b\u528d'],
    wpn_36: ['\u55ae\u624b\u528d'], wpn_rapier: ['\u55ae\u624b\u528d'], wpn_mailbreaker: ['\u55ae\u624b\u528d'], wpn_silversword: ['\u55ae\u624b\u528d'], wpn_37: ['\u55ae\u624b\u528d'],
    wpn_21: ['\u77db'], wpn_24: ['\u77db'], wpn_25: ['\u77db'], wpn_28: ['\u77db'], wpn_39: ['\u77db'], wpn_40: ['\u77db'], wpn_41: ['\u77db'], wpn_17: ['\u77db'], wpn_4: ['\u77db'], wpn_halberd: ['\u77db'],   
    wpn_6: ['\u77db'], wpn_7: ['\u77db'], wpn_12: ['\u77db'], wpn_15: ['\u77db'], wpn_18: ['\u77db'],   
    wpn_14: ['\u77db'], wpn_16: ['\u77db'], wpn_demonking_spear: ['\u77db'], wpn_ancient_spear: ['\u77db'],   
    relic_bk_lance: ['\u77db'],   
    
    relic_earthshatter_sword: ['\u55ae\u624b\u528d'], relic_gale_fistblade: ['\u92fc\u722a'], relic_hellfire_hammer: ['\u55ae\u624b\u920d\u5668'], relic_blood_ritual_dagger: ['\u5315\u9996'],
    relic_scorch_greatsword: ['\u96d9\u624b\u528d'], relic_bloodknight_dual: ['\u96d9\u5200'], relic_elmo_spear: ['\u77db'],
    
    relic_crusher_hammer: ['\u96d9\u624b\u920d\u5668'],
    
    relic_maze_demon_glare: ['\u96d9\u624b\u920d\u5668'], relic_warrior_blackblade: ['\u55ae\u624b\u528d', '\u6b66\u58eb\u5200'],
    relic_elmore_greatsword: ['\u96d9\u624b\u528d'], relic_beheading_scythe: ['\u96d9\u624b\u528d'],
    
    relic_serrated_fangs: ['\u96d9\u5200'], relic_mageblade_knife: ['\u55ae\u624b\u528d', '\u6b66\u58eb\u5200'],
    relic_true_dragonslayer: ['\u96d9\u624b\u528d'], relic_flame_dk_sword: ['\u55ae\u624b\u528d', '\u6b66\u58eb\u5200'],
    wpn_20: ['\u55ae\u624b\u920d\u5668'], wpn_10: ['\u55ae\u624b\u920d\u5668'], wpn_13: ['\u55ae\u624b\u920d\u5668'], wpn_alien: ['\u55ae\u624b\u920d\u5668'], wpn_1: ['\u55ae\u624b\u920d\u5668'], wpn_2: ['\u55ae\u624b\u920d\u5668'], wpn_ancient_axe: ['\u55ae\u624b\u920d\u5668'], wpn_warrior_trial_axe: ['\u55ae\u624b\u920d\u5668'], wpn_master_axe: ['\u55ae\u624b\u920d\u5668'], wpn_demon_axehead: ['\u55ae\u624b\u920d\u5668'], wpn_iron_axehead: ['\u55ae\u624b\u920d\u5668'], wpn_giant_axehead: ['\u55ae\u624b\u920d\u5668'],   
    wpn_2hsword: ['\u96d9\u624b\u528d'], wpn_dragonslayer: ['\u96d9\u624b\u528d'], wpn_official_2h: ['\u96d9\u624b\u528d'],   
    
    wpn_battleaxe: ['\u96d9\u624b\u920d\u5668'], wpn_19: ['\u96d9\u624b\u920d\u5668'], wpn_23: ['\u96d9\u624b\u920d\u5668'], wpn_giantaxe: ['\u96d9\u624b\u920d\u5668'], wpn_berserker: ['\u96d9\u624b\u920d\u5668'], wpn_silveraxe: ['\u96d9\u624b\u920d\u5668'], wpn_taurus_axe: ['\u96d9\u624b\u920d\u5668'],   
    
    wpn_claw_bronze:['\u92fc\u722a'], wpn_claw_steel:['\u92fc\u722a'], wpn_claw_shadow:['\u92fc\u722a'], wpn_claw_silver:['\u92fc\u722a'], wpn_claw_dark:['\u92fc\u722a'], wpn_claw_gloom:['\u92fc\u722a'], wpn_claw_damascus:['\u92fc\u722a'], wpn_claw_abyss:['\u92fc\u722a'],
    wpn_baranka_claw:['\u92fc\u722a'], wpn_baranka_steelclaw:['\u92fc\u722a'],   
    wpn_blood_2hsword:['\u96d9\u624b\u528d'], wpn_dark_sword:['\u55ae\u624b\u528d'],   
    wpn_dk_flameblade:['\u55ae\u624b\u528d'], wpn_kurt_sword:['\u55ae\u624b\u528d'],   
    wpn_assassin_mark:['\u96d9\u5200'],   
    wpn_dual_bronze:['\u96d9\u5200'], wpn_dual_steel:['\u96d9\u5200'], wpn_dual_silver:['\u96d9\u5200'], wpn_dual_gloom:['\u96d9\u5200'], wpn_dual_dark:['\u96d9\u5200'], wpn_dual_shadow:['\u96d9\u5200'], wpn_dual_damascus:['\u96d9\u5200'], wpn_dual_abyss:['\u96d9\u5200'], wpn_thebes_dual:['\u96d9\u5200'],
    wpn_rond_dual:['\u96d9\u5200'],   
    wpn_manadagger:['\u5315\u9996'], wpn_crystal_dagger:['\u5315\u9996'],
    wpn_chaos_thorn:['\u5315\u9996'], wpn_demonking_dual:['\u96d9\u5200'], wpn_demonking_2hsword:['\u96d9\u624b\u528d'],   
    
    wpn_small_katana:['\u5315\u9996'], wpn_dagger_rasta:['\u5315\u9996'], wpn_sword_rasta:['\u55ae\u624b\u528d'], wpn_dual_rasta:['\u96d9\u5200'], wpn_spear_rasta:['\u77db'],
    wpn_dual_spike:['\u96d9\u5200'], wpn_official_blade:['\u55ae\u624b\u528d'],   
    wpn_emperor_blade:['\u96d9\u624b\u528d'], wpn_windblade_dagger:['\u5315\u9996'], wpn_redshadow_dual:['\u96d9\u5200'], wpn_beastking_claw:['\u92fc\u722a'],   
    
    wpn_mithril_dagger:['\u5315\u9996'], wpn_ori_dagger:['\u5315\u9996'], wpn_crimson_spear:['\u77db'], wpn_demon_axe:['\u96d9\u624b\u920d\u5668'],
    wpn_frost_spear:['\u77db'], wpn_thunder_sword:['\u55ae\u624b\u528d'],   
    wpn_vengeance:['\u96d9\u624b\u528d'], wpn_blackflame_sword:['\u55ae\u624b\u528d','\u6b66\u58eb\u5200'], wpn_hate_claw:['\u92fc\u722a'], wpn_demon_claw:['\u92fc\u722a'], wpn_death_finger:['\u92fc\u722a'],
    wpn_demon_sword:['\u55ae\u624b\u528d'], wpn_redflame_sword:['\u55ae\u624b\u528d','\u6b66\u58eb\u5200'], wpn_demon_dual:['\u96d9\u5200'],
    wpn_dual_destroy:['\u96d9\u5200'], wpn_claw_destroy:['\u92fc\u722a'],   
    wpn_old_sword:['\u55ae\u624b\u528d','\u6b66\u58eb\u5200'],   
    wpn_cursed_emperor_blade:['\u55ae\u624b\u528d','\u6b66\u58eb\u5200'],   
    wpn_uncursed_emperor_blade:['\u55ae\u624b\u528d','\u6b66\u58eb\u5200'],   
    wpn_ancient_darkelf_sword:['\u55ae\u624b\u528d'],   
    wpn_demon_sword_hidden:['\u55ae\u624b\u528d'],   
    wpn_demon_claw_hidden:['\u92fc\u722a'],   
    
    wpn_pirate_dagger:['\u5315\u9996'], wpn_glory_sword:['\u55ae\u624b\u528d'], wpn_pirate_shortblade:['\u55ae\u624b\u528d'], wpn_pirate_cutlass:['\u55ae\u624b\u528d'], wpn_abyss_dualblade:['\u96d9\u5200'],
    
    wpn_thor_hammer:['\u55ae\u624b\u920d\u5668'], wpn_osis_hammer:['\u55ae\u624b\u920d\u5668'], wpn_mapler_punish:['\u96d9\u624b\u920d\u5668'], wpn_pagrio_wrath:['\u55ae\u624b\u528d'], wpn_eva_scold:['\u55ae\u624b\u528d'],
    
    relic_goblin_blade:['\u55ae\u624b\u528d'], relic_gremlin_club:['\u55ae\u624b\u920d\u5668'], relic_husky_bone:['\u55ae\u624b\u920d\u5668'], relic_doberman_fang:['\u5315\u9996'],
    relic_gladiator_scimitar:['\u55ae\u624b\u528d'], relic_icefield_pick:['\u55ae\u624b\u920d\u5668'], relic_werewolf_mace:['\u55ae\u624b\u920d\u5668'], relic_orc_nail:['\u5315\u9996'], relic_pan_staff:['\u77db'], relic_elastic_rib:['\u96d9\u5200'],
    relic_golem_fist:['\u96d9\u624b\u920d\u5668'], relic_orc_cleaver:['\u55ae\u624b\u528d'], relic_strong_femur:['\u55ae\u624b\u920d\u5668'], relic_forgotten_spear:['\u77db'], relic_spider_claw:['\u92fc\u722a'], relic_hobgoblin_grinder:['\u55ae\u624b\u528d'], relic_orc_butcher:['\u55ae\u624b\u528d'], relic_orc_pole:['\u77db'], relic_sparta_grudge:['\u96d9\u5200'], relic_shark_teeth:['\u5315\u9996'],
    
    relic_guard_spear:['\u77db'], relic_crab_claw:['\u92fc\u722a'], relic_venom_fang:['\u96d9\u624b\u528d'], relic_ratman_skewer:['\u77db'], relic_lizardman_cleaver:['\u77db'],
    
    relic_ohm_maul:['\u96d9\u624b\u920d\u5668'], relic_parrot_beak:['\u96d9\u624b\u528d'], relic_pirate_scimitar:['\u55ae\u624b\u528d'], relic_scorpion_sting:['\u5315\u9996'], relic_harvey_claw:['\u55ae\u624b\u528d'], relic_guard_pike:['\u77db'], relic_ogi_greataxe:['\u96d9\u624b\u920d\u5668'],
    
    relic_darkthief_claw:['\u92fc\u722a'], relic_fighter_axe:['\u96d9\u624b\u920d\u5668'],
    
    relic_darkelf_grindblade:['\u55ae\u624b\u528d','\u6b66\u58eb\u5200'],
    
    relic_wisp_remnant:['\u55ae\u624b\u528d','\u6b66\u58eb\u5200'], relic_summoner_whip:['\u55ae\u624b\u920d\u5668'], relic_griffin_claw:['\u92fc\u722a'], relic_croc_fang:['\u96d9\u624b\u528d'], relic_icestone_maul:['\u96d9\u624b\u920d\u5668'],
    
    relic_mutant_lamia_scale:['\u5315\u9996'], relic_thorn_needle:['\u5315\u9996'], relic_giant_toothpick:['\u96d9\u624b\u528d'], relic_veteran_greatsword:['\u96d9\u624b\u528d'], relic_giant_throwstone:['\u96d9\u624b\u920d\u5668'], relic_armor_spareblade:['\u96d9\u5200'],
    relic_aruba_haste:['\u55ae\u624b\u920d\u5668'], relic_ashwarrior_flamesword:['\u55ae\u624b\u528d'], relic_deadgeneral_greatsword:['\u96d9\u624b\u528d'], relic_darkscorpion_pincers:['\u96d9\u5200'],
    relic_medusa_stinger:['\u55ae\u624b\u920d\u5668'], relic_silent_venom:['\u77db'],
    
    relic_axetaurus_brutalaxe:['\u96d9\u624b\u920d\u5668'],
    
    relic_lizard_tongue:['\u77db'], relic_killerbee_sting:['\u5315\u9996'], relic_ancient_spider_claw:['\u55ae\u624b\u528d','\u6b66\u58eb\u5200'], relic_guardian_greatsword:['\u96d9\u624b\u528d'],
    
    wpn_kukulkan_spear:['\u77db'], relic_eto_whip:['\u77db'], relic_serpent_fang:['\u77db'], relic_kaira_fang:['\u5315\u9996'], relic_mud_idol:['\u96d9\u624b\u920d\u5668'], relic_teo_hammer:['\u55ae\u624b\u920d\u5668'],
    
    
    relic_executor_axe:['\u55ae\u624b\u920d\u5668'], relic_healer_wand:['\u55ae\u624b\u920d\u5668'], relic_minotaur_flail:['\u55ae\u624b\u920d\u5668'],
    relic_executor_skewer:['\u77db'], relic_weathered_obelisk:['\u96d9\u624b\u920d\u5668'], relic_shadow_stinger:['\u5315\u9996'], relic_soulreaper_dual:['\u96d9\u5200'],
    
    relic_ghoul_fang:['\u55ae\u624b\u528d'], relic_sparto_shard:['\u55ae\u624b\u528d'], relic_pirate_dual:['\u96d9\u5200'], relic_lava_fists:['\u55ae\u624b\u920d\u5668'],
    
    relic_fireking_blast:['\u96d9\u624b\u528d'], relic_waterking_caress:['\u92fc\u722a'],
    
    relic_cerberus_pin:['\u92fc\u722a'], relic_dark_metal_club:['\u55ae\u624b\u920d\u5668'], relic_ash_fist:['\u55ae\u624b\u920d\u5668'], relic_ant_pincer:['\u55ae\u624b\u528d','\u6b66\u58eb\u5200'], relic_reaper_scythe:['\u96d9\u624b\u528d'],
    
    relic_mage_dagger:['\u5315\u9996'],
    
    relic_sr_kettle_maul:['\u96d9\u624b\u920d\u5668'], relic_sr_kama_blade:['\u55ae\u624b\u528d','\u6b66\u58eb\u5200'], relic_sr_ushioni_horn:['\u77db']
};
function getWeaponTags(id){ return WEAPON_TAGS[id] || []; }

Object.keys(DB.items).forEach(function(id){ let d = DB.items[id]; if (d && d.eff === 'combo' && d.comboRate == null) { let tg = getWeaponTags(id); d.comboRate = tg.includes('\u92fc\u722a') ? 33 : (tg.includes('\u96d9\u5200') ? 25 : 0); } });


(function(){
    Object.keys(DB.items).forEach(function(id){
        let d = DB.items[id]; if (!d || d.type !== 'wpn') return;
        let tg = getWeaponTags(id);
        if (tg.includes('\u55ae\u624b\u920d\u5668') || tg.includes('\u96d9\u624b\u920d\u5668') || tg.includes('\u92fc\u722a')) d.ignHardSkin = true;   
        if (d.chainsword) d.ignHardSkin = true;                                                              
        if (/\u9b54\u6756|\u6cd5\u6756/.test(d.n) || (/\u6756/.test(d.n) && !/\u6b0a\u6756/.test(d.n))) d.ignHardSkin = true;            
    });
    ['wpn_dual_dark','wpn_assassin_mark','wpn_dual_damascus','wpn_dual_gloom','wpn_dual_rasta','wpn_dual_abyss','wpn_demon_dual','wpn_thebes_dual','wpn_dual_destroy','wpn_demonking_dual',
     'wpn_ori_dagger','wpn_damascus','wpn_blackflame_sword','wpn_kurt_sword','wpn_demon_sword','wpn_vander_sword','wpn_demonking_2hsword',
     'wpn_18','wpn_16','wpn_halberd','wpn_12','wpn_crimson_spear'
    ].forEach(function(id){ if (DB.items[id]) DB.items[id].ignHardSkin = true; });   
    if (DB.items['wpn_death_finger']) delete DB.items['wpn_death_finger'].ignHardSkin;   
    
})();

const CLASSIC_HIDDEN_EFF_LABELS = ['\u5171\u9cf4','\u9b54\u7206','\u9023\u5c04','\u53cd\u64ca','\u51fa\u8840','\u7a7f\u900f','\u5207\u5272','\u5c45\u5408','\u9b54\u64ca','\u920d\u64ca','\u91cd\u64ca','\u683c\u6a94','\u96d9\u5203'];   
function filterClassicEffLabels(effArr, d){ return (player && player.classicMode && !(d && d.classicOk)) ? effArr.filter(e => !CLASSIC_HIDDEN_EFF_LABELS.some(h => e.startsWith(h))) : effArr; }   
function weaponHasBleed(id){ let d = DB.items[id]; if (d && d.noBleed) return false; let t = getWeaponTags(id); return t.includes('\u5315\u9996') || (t.includes('\u77db') && !(d && d.w2h)); }   



function weaponPurposeLabels(d) {
    if (!d || d.type !== 'wpn') return [];
    const out = [];
    if (d.qigu) out.push('\u5947\u53e4\u7378\u653b\u64ca\uff08\u4e00\u822c\u653b\u64ca\u5fc5\u5b9a\u547d\u4e2d\u4e26\u8996\u70ba\u9b54\u6cd5\u50b7\u5bb3\uff0c\u53d7MR\u6e1b\u514d\uff1b\u5947\u53e4\u7378\u7cbe\u901a\u6642\u7121\u8996MR\uff09');
    if (d.qiguProc === 'phantom') out.push('\u5e7b\u5f71\u885d\u64ca 1%\uff0b\u6bcf\u5f37\u53161%\uff08\u9020\u6210\u57fa\u790e80\uff5e160\u7684\u7121\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\uff0c\u4e0d\u53d7MR\u6e1b\u514d\uff09');
    if (d.qiguProc === 'mindbreak') out.push('\u5fc3\u9748\u7834\u58de 1%\uff0b\u6bcf\u5f37\u53161%\uff08\u4ee5\u81ea\u8eab\u6700\u5927MP 5%\u70ba\u57fa\u790e\u9b54\u6cd5\u50b7\u5bb3\uff0c\u4e0d\u6d88\u8017MP\uff1b\u5947\u53e4\u7378\u7cbe\u901a\u6642\u7121\u8996MR\uff09');
    if (d.mpRPerEn) out.push(`MP\u81ea\u7136\u6062\u5fa9\u6bcf\u5f37\u5316+${d.mpRPerEn}`);
    if (d.mdmgEnFrom7Max3) out.push('\u9b54\u6cd5\u50b7\u5bb3\u6210\u9577\uff08+7\u8d77\u9b54\u6cd5\u50b7\u5bb3+1\uff0c\u4e4b\u5f8c\u6bcf\u5f37\u5316+1\uff0c\u6700\u9ad8+3\uff09');
    if (d.equipHaste) out.push('\u88dd\u5099\u52a0\u901f\uff08\u5e38\u99d0\u52a0\u901f\uff0c\u8207\u52a0\u901f\u8853\uff0f\u81ea\u6211\u52a0\u901f\u85e5\u6c34\u4e0d\u91cd\u758a\uff09');
    if (d.dragonStrike) out.push(`\u9f8d\u7684\u4e00\u64ca ${d.dragonStrike}%\uff08\u6bcf\u6b21\u4e00\u822c\u653b\u64ca\u7686\u5224\u5b9a\u4e14\u4e0d\u8ad6\u547d\u4e2d\uff1b\u5c0d\u5168\u9ad4\u9020\u62103D\u529b\u91cf+30\u56fa\u5b9a\u7269\u7406\u50b7\u5bb3\uff09`);
    if (d.procBurstPoison) {
        let p = d.procBurstPoison;
        out.push(`\u731b\u7206\u5287\u6bd2 ${p.rateBase == null ? 1 : p.rateBase}%\uff0b\u6bcf\u5f37\u5316${p.ratePerEn == null ? 1 : p.ratePerEn}%\uff08\u6bcf\u79d2100\u9ede\u771f\u5be6\u50b7\u5bb3\uff0c\u6301\u7e8c5\u79d2\uff0c\u6700\u591a1\u5c64\uff09`);
    }
    if (d.hardWear) out.push(`\u788e\u7532\uff08\u547d\u4e2d\u6642\u984d\u5916\u524a\u6e1b${d.hardWear}\u9ede\u786c\u76ae\uff09`);
    if (d.strawCurse) out.push(`\u7a3b\u8349\u8a5b\u5492 ${d.strawCurse.rate}%\uff08\u547d\u4e2d\u6642\u9644\u52a0${d.strawCurse.stacks || 3}\u5c64\uff1b\u5f8c\u7e8c\u6bcf\u6b21\u53d7\u653b\u64ca\u6d88\u80171\u5c64\u4e26\u8ffd\u52a080\u9ede\u6c34\u5c6c\u6027\u56fa\u5b9a\u9b54\u6cd5\u50b7\u5bb3\uff09`);
    if (d.stunHitBonus) out.push(`\u885d\u64ca\u4e4b\u6688\u5f37\u5316\uff08\u6688\u7729\u547d\u4e2d\u7387+${d.stunHitBonus}%\uff09`);
    if (d.vanderStunHit) out.push('\u8303\u5fb7\u528d\u8853\uff08\u65bd\u653e\u885d\u64ca\u4e4b\u6688\u6642\uff0c\u672c\u6b21\u8fd1\u8ddd\u96e2\u547d\u4e2d+1\uff09');
    if (d.shahaBow) out.push('\u6c99\u54c8\u4e4b\u7bad\uff08\u88dd\u5099\u6642\u81ea\u52d5\u63d0\u4f9b\u4e0d\u6703\u6d88\u8017\u7684\u5c08\u7528\u7bad\u77e2\uff0c\u5378\u4e0b\u5f13\u6642\u6d88\u5931\uff09');
    if (d.shahaArrow) out.push('\u7121\u9650\u7bad\u77e2\uff08\u4e0d\u6703\u6d88\u8017\uff1b\u5378\u4e0b\u6c99\u54c8\u4e4b\u5f13\u6642\u6d88\u5931\uff09');
    return out;
}



function relicPurposeLabels(d) {
    if (!d || !d.relic) return [];
    const out = [];
    const eleName = e => ({ fire:'\u706b', water:'\u6c34', wind:'\u98a8', earth:'\u5730', none:'\u7121' }[e] || e || '\u6307\u5b9a');
    const skillName = id => (DB.skills[id] && DB.skills[id].n) || '\u6280\u80fd';
    const pctText = v => `${Math.round(v * 100)}%`;

    if (d.reqAvatar) out.push(`\u88dd\u5099\u9650\u5236\uff08\u50c5\u9650${d.reqAvatar}\uff1b\u5176\u4ed6\u89d2\u8272\u7121\u6cd5\u88dd\u5099\uff09`);
    if (window.__afkEquipReqText) { let _lt = window.__afkEquipReqText(d); if (_lt) out.push(_lt); }  
    if (d.petDmgReduce) out.push(`\u5bf5\u7269\u8b77\u7532\uff08\u88dd\u5099\u7684\u5bf5\u7269\u53d7\u5230\u50b7\u5bb3-${Math.round(d.petDmgReduce * 100)}%\uff09`);
    if (d.petBleed) out.push('\u5bf5\u7269\u51fa\u8840\uff08\u4e00\u822c\u653b\u64ca\u547d\u4e2d\u758a\u52a08\u79d2\u51fa\u8840\uff1b\u6bcf\u5c64\u6bcf\u79d2\u9020\u6210\u8a72\u6b21\u50b7\u5bb320%\uff0c\u6700\u591a5\u5c64\uff09');
    if (d.armguard) out.push('\u81c2\u7532\uff08\u88dd\u65bc\u526f\u624b\uff0c\u53ef\u8207\u96d9\u624b\u6b66\u5668\u4e26\u7528\uff09');
    if (d.resNone) out.push(`\u7121\u5c6c\u6027\u9b54\u6cd5\u6297\u6027+${d.resNone}%`);
    if (d.mrPerWis) out.push(`\u7cbe\u795e\u5c4f\u969c\uff08\u6bcf1\u9ede\u6700\u7d42\u7cbe\u795e\uff0cMR+${d.mrPerWis}\uff09`);
    if (d.type === 'wpn' && d.mr) out.push(`\u9b54\u9632(MR)+${d.mr}`);
    if (d.mcrit) out.push(`\u8fd1\u8ddd\u96e2\u7206\u64ca\u7387+${d.mcrit}%`);
    if (d.mcritDmg) out.push(`\u8fd1\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3+${d.mcritDmg}%`);
    if (d.rcrit) out.push(`\u9060\u8ddd\u96e2\u7206\u64ca\u7387+${d.rcrit}%`);
    if (d.abnormalResist) out.push(`\u7570\u5e38\u72c0\u614b\u62b5\u6297+${d.abnormalResist}%`);
    if (d.immStone) out.push('\u514d\u75ab\u77f3\u5316');
    if (d.immPoison) out.push('\u514d\u75ab\u4e2d\u6bd2');
    if (d.immParalyze) out.push('\u514d\u75ab\u9ebb\u75fa');
    if (d.immBurn) out.push('\u514d\u75ab\u707c\u71d2');
    if (d.immFreeze) out.push('\u514d\u75ab\u51b0\u51cd');
    if (d.atkSpdPct) out.push(`\u653b\u64ca\u901f\u5ea6${d.atkSpdPct > 0 ? '+' : ''}${d.atkSpdPct}%`);
    if (d.hpRegenFaster) out.push(`\u5feb\u901f\u518d\u751f\uff08HP\u81ea\u7136\u6062\u5fa9\u9593\u9694\u7e2e\u77ed${d.hpRegenFaster}\u79d2\uff09`);
    if (d.fireballBurst) out.push('\u7206\u88c2\u706b\u7403\uff08\u5c07\u5df2\u5b78\u6703\u7684\u300c\u71c3\u71d2\u7684\u706b\u7403\u300d\u5347\u7d1a\u70ba\u5a01\u529b\u66f4\u5f37\u7684\u300c\u7206\u88c2\u7684\u706b\u7403\u300d\uff09');
    if (d.noEvade) out.push('\u6c89\u91cd\u4ee3\u50f9\uff08\u7121\u6cd5\u9032\u884c\u4e00\u822c\u8ff4\u907f\uff1b\u6697\u96b1\u8853\u7684\u5fc5\u5b9a\u8ff4\u907f\u4e0d\u53d7\u5f71\u97ff\uff09');
    if (d.summonCtrl) out.push('\u53ec\u559a\u63a7\u5236\uff08\u53ef\u6307\u5b9a\u53ec\u559a\u7269\uff1b28\uff5e48\u7d1a\u53ec\u559a\u4e0a\u9650\u75315\u96bb\u63d0\u9ad8\u81f36\u96bb\uff09');
    if (d.autoReviveScroll) out.push('\u5de8\u9748\u5b88\u8b77\uff08\u50ad\u5175\u6216\u5bf5\u7269\u6b7b\u4ea1\u6642\u7acb\u5373\u6d88\u80171\u5f35\u5fa9\u6d3b\u5377\u8ef8\u4f7f\u5176\u5fa9\u6d3b\uff09');
    if (d.meleeHaste) out.push(`\u88dd\u5099\u8fd1\u6230\u6b66\u5668\u6642\u653b\u901f+${d.meleeHaste}%`);
    if (d.polyAtkSpdPct) out.push(`\u8b8a\u8eab\u6642\u653b\u901f+${d.polyAtkSpdPct}%`);
    if (d.moveSpeedPct) out.push(`\u79fb\u52d5\u901f\u5ea6${d.moveSpeedPct > 0 ? '+' : ''}${d.moveSpeedPct}%`);
    if (d.hitstunReduce) out.push(`\u53d7\u64ca\u786c\u76f4\u7e2e\u77ed${(d.hitstunReduce / 10).toFixed(1)}\u79d2`);
    if (d.aggroHide) out.push('\u96b1\u533f\u4ec7\u6068\uff08\u8f03\u4e0d\u5bb9\u6613\u6210\u70ba\u6575\u4eba\u76ee\u6a19\uff09');
    if (d.aggroWeight) out.push(`${d.aggroWeight > 0 ? '\u63d0\u9ad8' : '\u964d\u4f4e'}\u4ec7\u6068\uff08${d.aggroWeight > 0 ? '\u66f4' : '\u8f03\u4e0d'}\u5bb9\u6613\u88ab\u653b\u64ca\uff09`);
    if (d.aggroMin) out.push('\u88ab\u653b\u64ca\u6b0a\u91cd\u5fc5\u5b9a\u70ba 1\uff08\u6700\u4f4e·\u7121\u8996\u8077\u696d\u8207\u5176\u4ed6\u4ec7\u6068\u88dd\u5099\uff09');   

    if (d.auraDmg) out.push(`\u50b7\u5bb3\u5149\u74b0\uff08\u6bcf${((d.auraDmg.interval || 10) / 10).toFixed(1)}\u79d2\u5c0d\u5168\u9ad4\u6575\u4eba\u9020\u6210${d.auraDmg.dmg}\u9ede\u50b7\u5bb3\uff09`);
    if (d.thorns) out.push(`\u53d7\u64ca\u53cd\u50b7\uff08\u53cd\u5f48${d.thorns}\u9ede\u50b7\u5bb3\uff09`);
    if (d.dmgReflect) out.push(`\u50b7\u5bb3\u53cd\u5c04 ${d.dmgReflect}%\uff08\u514d\u75ab\u8a72\u6b21\u4e00\u822c\u653b\u64ca\u4e26\u53cd\u5c04\u50b7\u5bb3\uff09`);
    if (d.hurtExplode) out.push(`\u53d7\u64ca\u7206\u88c2\uff08\u81ea\u5df1\u8207\u5168\u9ad4\u6575\u4eba\u53d7\u5230${d.hurtExplode}\u9ede\u706b\u7130\u9b54\u6cd5\u50b7\u5bb3\uff09`);
    if (d.hurtRapidfire) out.push('\u53d7\u64ca\u53cd\u5236\uff08\u53d7\u5230\u50b7\u5bb3\u6642\u7acb\u5373\u89f8\u767c\u4e00\u6b21\u9023\u5c04\uff1b\u7d93\u5178\u6a21\u5f0f\u4ea6\u751f\u6548\uff09');
    if (d.counterBarrierX2) out.push('\u53cd\u64ca\u5c4f\u969c\u5f37\u5316\uff08\u53cd\u64ca\u50b7\u5bb3×2\uff09');
    if (d.crushDr) out.push(`\u91cd\u64ca\u9632\u8b77\uff08\u53d7\u5230\u91cd\u64ca\u50b7\u5bb3-${d.crushDr}%\uff09`);
    if (d.physDrGated) out.push(`\u7269\u7406\u9632\u8b77\uff08\u4e00\u822c\u653b\u64ca\u50b7\u5bb3-${d.physDrGated}%\uff0c\u6bcf3\u79d2\u4e00\u6b21\uff09`);
    if (d.fireNullify) out.push((d.fireNullifyTicks || 100) <= 1 ? '\u706b\u7130\u5316\u89e3\uff08\u514d\u75ab\u706b\u5c6c\u6027\u50b7\u5bb3\uff09' : '\u706b\u7130\u5316\u89e3\uff08\u6bcf' + ((d.fireNullifyTicks || 100) / 10) + '\u79d2\u53ef\u514d\u75ab\u4e00\u6b21\u706b\u5c6c\u6027\u50b7\u5bb3\uff09');
    if (d.wearerEle === 'wind') out.push('\u98a8\u4e4b\u5316\u8eab\uff08\u81ea\u8eab\u8f49\u70ba\u98a8\u5c6c\u6027\uff1b\u53d7\u5230\u5730\u5c6c\u6027\u50b7\u5bb3\u589e\u52a0\u3001\u53d7\u5230\u6c34\u5c6c\u6027\u50b7\u5bb3\u6e1b\u5c11\uff09');
    else if (d.wearerEle) out.push(`${eleName(d.wearerEle)}\u4e4b\u5316\u8eab\uff08\u81ea\u8eab\u8f49\u70ba${eleName(d.wearerEle)}\u5c6c\u6027\uff0c\u627f\u53d7\u50b7\u5bb3\u5957\u7528\u5c6c\u6027\u524b\u5236\uff09`);
    if (d.necroBook) out.push('\u9ab7\u9acf\u5fa9\u751f\uff08\u9020\u5c4d\u8853\u6539\u70ba\u4e0d\u6d88\u8017MP\uff1b\u6575\u4eba\u88ab\u64ca\u6557\u6642\u81ea\u52d5\u53ec\u559a1\u96bb\u9ab7\u9acf\uff0c\u5168\u968a\u5834\u4e0a\u6700\u591a6\u96bb\uff1b\u5df2\u9054\u4e0a\u9650\u6642\u5b8c\u5168\u6062\u5fa9HP\u6700\u4f4e\u7684\u9ab7\u9acf\uff09');
    if (d.killTeamHealPct) out.push(`\u4ea1\u8005\u993d\u8d08\uff08\u64ca\u6bba\u6575\u4eba\u6642\uff0c\u5168\u9ad4\u73a9\u5bb6\u3001\u50ad\u5175\u3001\u53ec\u559a\u7269\u3001\u5bf5\u7269\u8207\u8b77\u885b\u6062\u5fa9${d.killTeamHealPct}%\u6700\u5927HP\uff09`);
    if (d.stealth) out.push('\u5e38\u99d0\u96b1\u8eab\uff08\u4e0d\u4e3b\u52d5\u5438\u5f15\u4e00\u822c\u602a\u7269\uff09');

    if (d.fullHpMult) out.push(`\u6eff\u8840\u72d9\u64ca\uff08\u5c0d\u6eff\u8840\u6575\u4eba\u4e00\u822c\u653b\u64ca\u50b7\u5bb3×${d.fullHpMult}\uff09`);
    if (d.fullHpMultTriple) out.push(`\u6eff\u8840\u4e09\u91cd\u77e2\uff08\u9996\u7bad\u50b7\u5bb3×${d.fullHpMultTriple}\uff09`);
    if (d.fullHpMpHalf) out.push('\u6eff\u8840\u65bd\u6cd5\uff08\u81ea\u8eab\u6eff\u8840\u6642\u9b54\u529b\u6d88\u8017\u6e1b\u534a\uff09');
    if (d.lowHpPotionX2) out.push('\u7015\u5371\u6025\u6551\uff08\u4f4eHP\u6642\u85e5\u6c34\u6062\u5fa9\u91cf×2\uff09');
    if (d.lowMpRegenBonus) out.push(`\u9b54\u529b\u67af\u7aed\u56de\u5fa9\uff08MP\u4f4e\u65bc15%\u6642\uff0cMP\u81ea\u7136\u6062\u5fa9+${d.lowMpRegenBonus}\uff09`);
    if (d.groupHealMult) out.push(`\u5718\u9ad4\u6cbb\u7652\u5f37\u5316\uff08\u9ad4\u529b\u56de\u5fa9\u8853\u3001\u751f\u547d\u7684\u795d\u798f\u6062\u5fa9\u91cf×${d.groupHealMult}\uff09`);
    if (d.onDmgHeal) out.push(`\u53d7\u64ca\u81ea\u7652\uff08\u6bcf${d.onDmgHealCd || 5}\u79d2\u81ea\u52d5\u65bd\u653e${skillName(d.onDmgHeal)}\uff09`);
    if (d.poisonHealMult) out.push(`\u6bd2\u7d20\u8f49\u751f\uff08\u53d7\u5230\u6bd2\u6027\u6301\u7e8c\u50b7\u5bb3\u6642\uff0c\u6539\u70ba\u6062\u5fa9\u5176${pctText(d.poisonHealMult)}\u7684HP\uff09`);
    if (d.poisonMult) out.push(`\u5287\u6bd2\u589e\u5e45\uff08\u9644\u52a0\u5287\u6bd2\u50b7\u5bb3×${d.poisonMult}\uff09`);

    if (d.dotCrit) out.push('\u6301\u7e8c\u50b7\u5bb3\u7206\u64ca\uff08\u6211\u65b9\u4e2d\u6bd2\u3001\u51fa\u8840\u7b49\u6301\u7e8c\u50b7\u5bb3\u53ef\u7206\u64ca\uff09');
    if (d.eleWpnMult) out.push(`${eleName(d.eleWpnMult.ele)}\u6b66\u5668\u5f37\u5316\uff08\u5c0d\u61c9\u5c6c\u6027\u4e00\u822c\u653b\u64ca\u50b7\u5bb3×${d.eleWpnMult.mult}\uff09`);
    if (d.hardSkinMult) out.push(`\u7834\u7532\u5c08\u653b\uff08\u653b\u64ca\u6709\u786c\u76ae\u7684\u6575\u4eba\u50b7\u5bb3×${d.hardSkinMult}\uff09`);
    if (d.softMult) out.push(`\u67d4\u8edf\u5c08\u653b\uff08\u653b\u64ca\u7121\u786c\u76ae\u7684\u6575\u4eba\u50b7\u5bb3×${d.softMult}\uff09`);
    if (d.heavyRatePct) out.push(`\u91cd\u64ca\u7387\u984d\u5916+${d.heavyRatePct}%`);
    if (d.heavyMult) out.push(`\u91cd\u64ca\u5a01\u529b\uff08\u91cd\u64ca\u50b7\u5bb3×${d.heavyMult}\uff09`);
    if (d.heavyBonusDmg) out.push(`\u91cd\u64ca\u6642\u984d\u5916\u50b7\u5bb3+${d.heavyBonusDmg}`);
    if (d.iaiCrit) out.push('\u5c45\u5408\u5fc5\u5b9a\u7206\u64ca');
    if (d.procPoisonPct) out.push(`\u9644\u6bd2\uff08\u4e00\u822c\u653b\u64ca\u547d\u4e2d\u9644\u52a0\u6bcf\u79d2\u8a72\u6b21\u50b7\u5bb3${d.procPoisonPct.pct || 50}%\u7684\u4e2d\u6bd2\uff0c\u6700\u591a1\u5c64\uff0c\u6301\u7e8c${d.procPoisonPct.dur || 6}\u79d2\uff09`);
    if (d.statusHealHp) out.push(`\u53d7\u5230\u7570\u5e38\u72c0\u614b\u5f71\u97ff\u6642\uff0c\u6062\u5fa9${d.statusHealHp}HP`);
    if (d.potionBonus && !d.doll) out.push(`\u6cbb\u7652\u85e5\u6c34\u6062\u5fa9\u91cf+${d.potionBonus}%`);
    if (d.missGrazeRate) out.push(`\u64e6\u50b7\u88dc\u6b63\uff08\u672a\u547d\u4e2d\u6642${d.missGrazeRate}%\u6539\u5224\u70ba\u64e6\u50b7\uff0c\u9020\u6210${d.grazeDmgPct || 50}%\u50b7\u5bb3\u4e14\u4e0d\u6703\u7206\u64ca\uff09`);
    if (d.hitEchoMagic) out.push(`\u5143\u7d20\u7206\u7834 ${d.hitEchoMagic.rate}%\uff08\u547d\u4e2d\u5f8c\u8ffd\u52a0\u7b49\u540c\u672c\u6b21\u4e00\u822c\u653b\u64ca\u50b7\u5bb3\u7684${eleName(d.hitEchoMagic.ele)}\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3\uff09`);
    if (d.onHitWet) out.push('\u6f6e\u6fd5\uff08\u547d\u4e2d\u5f8c\u6301\u7e8c10\u79d2\uff1b\u4e0b\u4e00\u6b21\u98a8\u5c6c\u6027\u50b7\u5bb3×2\u4e26\u89e3\u9664\uff09');
    if (d.onHitCastSkill) out.push(`\u547d\u4e2d\u65bd\u6cd5\uff08\u6bcf${d.onHitCastSkill.cdSec || 5}\u79d2\u89f8\u767c${skillName(d.onHitCastSkill.skId)}\uff09`);
    if (d.onHitEleVuln) out.push(`\u5143\u7d20\u5f31\u9ede\uff08\u547d\u4e2d\u4f7f\u76ee\u6a19\u53d7\u5230\u7684${eleName(d.onHitEleVuln)}\u5c6c\u6027\u50b7\u5bb3\u63d0\u9ad8\uff09`);
    if (d.windSpellProcRate) out.push(`\u98a8\u9b54\u6cd5\u5171\u632f ${d.windSpellProcRate}%\uff08\u4e3b\u52d5\u65bd\u653e\u98a8\u5c6c\u6027\u50b7\u5bb3\u9b54\u6cd5\u6642\u8ffd\u52a0\u9f8d\u6372\u98a8\uff09`);
    if (d.hasteStrike) out.push('\u52a0\u901f\u7a81\u64ca\uff08\u52a0\u901f\u6642\u547d\u4e2d\u8207\u50b7\u5bb3+30\uff1b\u547d\u4e2d\u5f8c\u5931\u53bb\u52a0\u901f\uff09');
    if (d.selfBreakProc) out.push(`\u6613\u788e\u7206\u767c\uff083%\u9020\u62101.5\u500d\u50b7\u5bb3\uff0c\u4f46\u81ea\u8eab\u50b7\u5bb3\u964d\u4f4e${d.selfBreakProc.dur || 5}\u79d2\uff09`);
    if (d.stoneInstakill) out.push('\u77f3\u5316\u65ac\u6bba\uff08\u547d\u4e2d\u77f3\u5316\u4e2d\u7684\u975e\u9996\u9818\u6575\u4eba\u6642\u5373\u6b7b\uff09');
    if (d.instakillFull) out.push(`\u6eff\u8840\u65ac\u6bba ${pctText(d.instakillFull)}\uff08\u547d\u4e2d\u6eff\u8840\u975e\u9996\u9818\u6575\u4eba\u6642\u5373\u6b7b\uff09`);
    if (d.procFireSkillRate) out.push(`\u706b\u7130\u6cd5\u8853 ${d.procFireSkillRate}%\uff08\u653b\u64ca\u6642\u96a8\u6a5f\u65bd\u653e\u706b\u5c6c\u6027\u50b7\u5bb3\u9b54\u6cd5\uff09`);
    if (d.procHealFlat) out.push(`\u547d\u4e2d\u6cbb\u7652 ${d.procHealFlat.rate}%\uff08\u6062\u5fa9${d.procHealFlat.hp}\u9edeHP\uff09`);
    if (d.rapidMax) out.push('\u6700\u5927\u9023\u5c04\uff08\u9023\u5c04\u767c\u52d5\u6642\uff0c\u56fa\u5b9a\u5c04\u51fa\u76ee\u524d\u53ef\u7528\u7684\u6700\u5927\u984d\u5916\u7bad\u6578\uff09');
    if (d.bonespike) out.push('\u9aa8\u523a\u7206\u88c2\uff08\u9023\u5c04\u984d\u5916\u7bad\u547d\u4e2d\u7d2f\u7a4d\u9aa8\u523a\uff0c\u6700\u591a10\u5c64\uff1b\u4e0b\u4e00\u6b21\u4e00\u822c\u653b\u64ca\u547d\u4e2d\u5f15\u7206\uff0c\u6bcf\u5c6420\u9ede\u56fa\u5b9a\u50b7\u5bb3\uff09');
    if (d.critDmgLowHp) out.push(`\u80cc\u6c34\u7206\u64ca\uff08HP\u4f4e\u65bc${d.critDmgLowHp.hp}\u6642\uff0c\u8fd1\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3+${d.critDmgLowHp.add}%\uff09`);
    if (d.castOnHurt) out.push(`\u8b77\u8eab\u53cd\u64ca ${d.castOnHurt.rate}%\uff08\u73a9\u5bb6\u53d7\u5230\u7269\u7406\u6216\u9b54\u6cd5\u50b7\u5bb3\u6642\uff0c\u514d\u8cbb\u65bd\u653e\u76ee\u524d\u8a2d\u5b9a\u7684\u81ea\u52d5\u653b\u64ca\u50b7\u5bb3\u6cd5\u8853\uff09`);

    if (d.lvDmgDiv || d.lvHitDiv) out.push(`\u7b49\u7d1a\u6210\u9577\uff08\u6bcf${d.lvDmgDiv || d.lvHitDiv}\u7d1a\uff0c\u50b7\u5bb3\u8207\u547d\u4e2d\u63d0\u9ad8\uff09`);
    if (d.highestAttrPlus) out.push('\u4e3b\u5c6c\u6027\u5f37\u5316\uff08\u76ee\u524d\u6700\u9ad8\u7684\u516d\u7dad\u5c6c\u6027+' + (d.highestAttrPlus === true ? 1 : d.highestAttrPlus) + '\uff1b\u4e26\u5217\u7686\u589e\u52a0\uff09');
    if (d.swordStr) out.push(`\u63e1\u528d\u5f37\u5316\uff08\u4e3b\u624b\u88dd\u5099\u55ae\u624b\u528d\u6216\u96d9\u624b\u528d\u6642\uff0c\u529b\u91cf+${d.swordStr}\uff09`);
    if (d.raceBonus) out.push(`${d.raceBonus.race}\u524b\u661f\uff08\u5c0d${d.raceBonus.race}\u50b7\u5bb3×${d.raceBonus.mult}\uff09`);
    if (d.raceFlat) out.push(`${d.raceFlat.race}\u524b\u661f\uff08\u5c0d${d.raceFlat.race}\u984d\u5916\u50b7\u5bb3+${d.raceFlat.add}\uff09`);
    if (d.giantBonus) out.push('\u5de8\u4eba\u524b\u661f\uff08\u653b\u64ca\u5de8\u4eba\u984d\u5916\u9020\u62101D20\u50b7\u5bb3\uff09');
    if (d.weakHitBonus) out.push(`\u5f31\u9ede\u6d1e\u5bdf\uff08\u5c6c\u6027\u524b\u5236\u6642\u984d\u5916\u50b7\u5bb3+${d.weakHitBonus}\uff09`);

    if (d.petDmgAll) out.push(`\u5bf5\u7269\u50b7\u5bb3+${d.petDmgAll}`);
    if (d.petHitAll) out.push(`\u5bf5\u7269\u547d\u4e2d+${d.petHitAll}`);
    if (d.petSkillDmgMult) out.push(`\u5bf5\u7269\u6280\u80fd\u50b7\u5bb3×${d.petSkillDmgMult}`);
    if (d.summonDmg) out.push(`\u53ec\u559a\u7269\u50b7\u5bb3+${d.summonDmg}`);
    if (d.summonHit) out.push(`\u53ec\u559a\u7269\u547d\u4e2d+${d.summonHit}`);
    if (d.partnerHit) {
        let names = Object.keys(d.partnerHit).map(n => `${n}\u547d\u4e2d+${d.partnerHit[n]}`);
        if (names.length) out.push(`\u5925\u4f34\u5f37\u5316\uff08${names.join('\u3001')}\uff09`);
    }
    if (d.trackBoost) out.push('\u8ffd\u8e64\u5f37\u5316\uff08\u6307\u5b9a\u602a\u7269\u51fa\u73fe\u7387\u753150%\u63d0\u9ad8\u81f370%\uff09');
    if (d.showMobEle) out.push('\u5143\u7d20\u6d1e\u5bdf\uff08\u986f\u793a\u6575\u4eba\u7684\u5c6c\u6027\uff09');
    if (d.relicDropX2) out.push('\u907a\u7269\u5c0b\u5bf6\uff08\u907a\u7269\u6389\u843d\u5224\u5b9a\u6b21\u6578×2\uff09');

    return out;
}
function tooltipEscRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}



function tooltipItemDescription(d, itemId) {
    let desc = String((d && d.d) || '');
    if (!desc) return '';

    const statPatterns = [];
    const addValue = (label, value, suffix) => {
        let n = Math.abs(Number(value));
        if (!Number.isFinite(n) || n === 0) return;
        statPatterns.push(`${label}\\s*[+\uff0b\\-\uff0d]\\s*${tooltipEscRegExp(n)}${suffix || ''}(?!\\d)`);
    };
    addValue('\u529b\u91cf', d.str); addValue('\u654f\u6377', d.dex); addValue('\u9ad4\u8cea', d.con);
    addValue('\u667a\u529b', d.int); addValue('\u7cbe\u795e', d.wis); addValue('\u9b45\u529b', d.cha);
    addValue('HP\\s*(?:\u4e0a\u9650)?', d.mhp); addValue('MP\\s*(?:\u4e0a\u9650)?', d.mmp);
    addValue('HP\\s*(?:\u81ea\u7136)?(?:\u6062\u5fa9|\u56de\u5fa9)(?:\u91cf)?', d.hpR);
    addValue('MP\\s*(?:\u81ea\u7136)?(?:\u6062\u5fa9|\u56de\u5fa9)(?:\u91cf)?', d.mpR);
    addValue('\u9b54\u6cd5\u50b7\u5bb3', d.mdmg); addValue('\u9b54\u6cd5\u547d\u4e2d', d.magicHit);
    addValue('\u984d\u5916\u9b54\u6cd5\u9ede\u6578', d.extraMp); addValue('\u984d\u5916\u50b7\u5bb3', d.extraDmg); addValue('\u984d\u5916\u547d\u4e2d', d.extraHit);
    addValue('(?:\u50b7\u5bb3\u6e1b\u514d|\u6e1b\u50b7)', d.dr); addValue('(?:\u8ff4\u907f|ER)', d.er); addValue('\u8ca0\u91cd(?:\u4e0a\u9650)?', d.weightCap);
    addValue('(?:\u8fd1\u8ddd\u96e2|\u9060\u8ddd\u96e2)\u547d\u4e2d', d.hit); addValue('(?:\u8fd1\u8ddd\u96e2|\u9060\u8ddd\u96e2)\u50b7\u5bb3', d.dmgBonus);
    addValue('\u8fd1\u8ddd\u96e2\u547d\u4e2d', d.meleeHit); addValue('\u9060\u8ddd\u96e2\u547d\u4e2d', d.rangedHit);
    addValue('\u8fd1\u8ddd\u96e2\u50b7\u5bb3', d.meleeDmg); addValue('\u9060\u8ddd\u96e2\u50b7\u5bb3', d.rangedDmg);
    addValue('(?:MR|\u9b54\u9632|\u9b54\u6cd5\u9632\u79a6)', d.mr); addValue('(?:AC|\u9632\u79a6)', Math.round(Number(d.ac) || 0));
    addValue('\u706b\u5c6c\u6027\u6297\u6027', d.resFire); addValue('\u6c34\u5c6c\u6027\u6297\u6027', d.resWater);
    addValue('\u98a8\u5c6c\u6027\u6297\u6027', d.resWind); addValue('\u5730\u5c6c\u6027\u6297\u6027', d.resEarth);
    if (d.potionBonus) statPatterns.push(`(?:\u85e5\u6c34|\u6cbb\u7652\u85e5\u6c34).{0,12}(?:\u6062\u5fa9|\u56de\u5fa9).{0,12}[+\uff0b]\\s*${tooltipEscRegExp(d.potionBonus)}\\s*%`);
    for (const pattern of statPatterns) desc = desc.replace(new RegExp(pattern, 'g'), '');

    const tags = typeof getWeaponTags === 'function' ? getWeaponTags(itemId) : [];
    const legacyTags = [];
    const byEff = { pierce:'\u7a7f\u900f', moonburst:'\u6708\u5149\u7206\u88c2', dice_death:'\u5373\u6b7b', haste:'\u52a0\u901f', crush:'\u91cd\u64ca', cleave:'\u5207\u5272', combo:'\u96d9\u64ca', magicstrike:'\u9b54\u64ca', magicburst:'\u9b54\u7206' };
    if (byEff[d.eff]) legacyTags.push(byEff[d.eff]);
    if (d.alsoPierce) legacyTags.push('\u7a7f\u900f');
    if (d.ignHardSkin) legacyTags.push('\u8cab\u7a7f');
    if (d.rapidfire) legacyTags.push('\u9023\u5c04(?:\\d+%?)?');
    if (d.oneHand && d.isBow) legacyTags.push('\u53ef\u55ae\u624b\u6301\u63e1');
    if (tags.includes('\u55ae\u624b\u528d')) legacyTags.push('\u53cd\u64ca');
    if (tags.includes('\u6b66\u58eb\u5200')) legacyTags.push('\u5c45\u5408');
    if (tags.includes('\u55ae\u624b\u920d\u5668')) legacyTags.push('\u9264\u64ca');
    if (tags.includes('\u96d9\u5200')) legacyTags.push('\u96d9\u5203');
    if (typeof weaponHasBleed === 'function' && weaponHasBleed(itemId)) legacyTags.push('(?:\u5e36)?\u51fa\u8840');
    for (const tag of legacyTags) {
        desc = desc.replace(new RegExp(`(^|[\u3001\uff1b;\u3002])\\s*${tag}(?:\uff08[^\uff09]*\uff09)?(?=[\u3001\uff1b;\u3002]|$)`, 'g'), '$1');
    }
    if (d.unBonus) desc = desc.replace(/(?:[\u3001\uff1b;\u3002]\s*)?\u5c0d\u4e0d\u6b7b\s*[/\uff0f]\s*\u72fc\u4eba\u52a0\u6210(?=[\u3001\uff1b;\u3002]|$)/g, '');   
    if (d.relic && d.armguard) desc = desc.replace(/(?:[\u3001\uff1b;\u3002]\s*)?\u81c2\u7532\uff08\u88dd\u65bc\u526f\u624b\uff0c\u53ef\u8207\u96d9\u624b\u6b66\u5668\u4e26\u7528\uff09[\u3002\uff1b;]?/g, '');

    return desc
        .replace(/[\u3001\uff0c\uff1b;]\s*[\u3001\uff0c\uff1b;]+/g, '\u3001')
        .replace(/[\u3001\uff0c\uff1b;]\s*\u3002/g, '\u3002')
        .replace(/\u3002\s*[\u3002\uff1b;\u3001\uff0c]+/g, '\u3002')
        .replace(/\s{2,}/g, ' ')
        .trim();
}

function dedupeGeneratedTooltipEffects(effects, d, options) {
    if (d.procPoisonPct) effects = effects.filter(label => !label.startsWith('\u9644\u6bd2\uff08\u4e00\u822c\u653b\u64ca\u547d\u4e2d\u9644\u52a0'));
    if (!options || !options.main) return effects;
    return effects.filter(label => {
        if (d.potionBonus && label.startsWith('\u6cbb\u7652\u85e5\u6c34\u6062\u5fa9\u91cf+')) return false;
        if (d.abnormalResist && label.startsWith('\u7570\u5e38\u72c0\u614b\u62b5\u6297+')) return false;
        if (d.immParalyze && label === '\u514d\u75ab\u9ebb\u75fa') return false;
        if (d.immBurn && label === '\u514d\u75ab\u71c3\u71d2') return false;
        if (d.immFreeze && label === '\u514d\u75ab\u51b0\u51cd') return false;
        if (d.resNone && (d.type === 'arm' || d.type === 'acc') && label.startsWith('\u7121\u5c6c\u6027\u9b54\u6cd5\u6297\u6027+')) return false;
        return true;
    });
}

const GENIE_WISH_LABEL = { hp60: 'HP +60', mp30: 'MP +30', md3: '\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +3', rd3: '\u9060\u8ddd\u96e2\u50b7\u5bb3 +3', mdmg2: '\u9b54\u6cd5\u50b7\u5bb3 +2', sp6: '\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +6', hpr10: 'HP \u81ea\u7136\u6062\u5fa9\u91cf +10', mpr5: 'MP \u81ea\u7136\u6062\u5fa9\u91cf +5', dr3: '\u50b7\u5bb3\u6e1b\u514d +3', ac3: 'AC -3', mr6: 'MR +6', str1: '\u529b\u91cf +1', dex1: '\u654f\u6377 +1', int1: '\u667a\u529b +1', wis1: '\u7cbe\u795e +1', con1: '\u9ad4\u8cea +1', cha1: '\u9b45\u529b +1' };   
function buildItemDescHTML(item) {
    let d = DB.items[item.id];
    if(!d) return '';
    let desc = tooltipItemDescription(d, item.id);
    if (item.gw && Array.isArray(item.gw)) desc += `<br><span class="text-amber-300 font-bold">\u2726 \u8a31\u4e0b\u7684\u4e09\u500b\u9858\u671b\uff1a</span><br>` + item.gw.map(w => `<span class="text-amber-200">\u30fb${GENIE_WISH_LABEL[w] || w}</span>`).join('<br>');   
    
    
    if (item.seteff) {
        let _g = item.seteff.slice(0, 2);
        let _lines = (SHERINE_SET_TEXT[_g] || []).map(t => `<span class="text-green-200">\u30fb${t}</span>`).join('<br>');
        let _legacy = d.remains ? '' : `<br><span class="text-amber-300 text-sm">\uff08\u820a\u8a5e\u7db4\uff1a\u5df2\u4e0d\u8a08\u5165\u5957\u88dd\u6548\u679c\uff0c\u53ef\u8acb\u5e2d\u7433\u795e\u6bbf\u7684\u83c8\u514b\u5e0c\u7d72\u62c6\u5206\u70ba\u907a\u9ab8\uff09</span>`;
        desc = `<span class="c-sherine font-bold">\u2726 \u5e2d\u7433\u5957\u88dd\u6548\u679c\uff1a${_g}</span><br>${_lines}${_legacy}`
             + (desc ? `<br>${desc}` : '');
    }
    if(d.type === 'wpn') {
        desc += `<br><span class="text-orange-300">\u5c0f\u578b\u50b7\u5bb3: ${d.dmgS} / \u5927\u578b\u50b7\u5bb3: ${d.dmgL}</span>`;
        
        
        let isRanged = (d.ranged === true);
        let hitLabel = isRanged ? "\u9060\u8ddd\u96e2\u547d\u4e2d" : "\u8fd1\u8ddd\u96e2\u547d\u4e2d";
        let dmgLabel = isRanged ? "\u9060\u8ddd\u96e2\u50b7\u5bb3" : "\u8fd1\u8ddd\u96e2\u50b7\u5bb3";

        
        if(d.hit) desc += ` / ${hitLabel}: ${formatBonus(d.hit)}`;
        if(d.dmgBonus !== undefined) desc += ` / ${dmgLabel}: ${formatBonus(d.dmgBonus)}`; 
        
        if(d.mdmg) desc += ` / \u9b54\u6cd5\u50b7\u5bb3: ${formatBonus(d.mdmg)}`;
        
        if (typeof atkSpdApm === 'function' && typeof player !== 'undefined' && player && player.cls && atkSpdFamily(item.id)) {   
            let _apm = atkSpdApm(player, item.id);
            if (_apm) desc += `<br><span class="text-orange-200">\u653b\u64ca\u901f\u5ea6: \u6bcf\u5206\u9418 ${_apm} \u6b21\uff08${player.avatar || '\u4f9d\u8077\u696d\u6027\u5225'}\uff09</span>`;
            
            if (typeof hitstunTicks === 'function' && typeof castIntervalTicks === 'function') {
                let _castTicks = castIntervalTicks(player);
                desc += `<br><span class="text-slate-400 text-xs">\u786c\u76f4 ${(hitstunTicks(player)/10).toFixed(1)}\u79d2 · \u65bd\u6cd5\u901f\u5ea6\u6bcf\u5206\u9418 ${(600/_castTicks).toFixed(1)} \u6b21\uff08\u9593\u9694 ${(_castTicks/10).toFixed(1)}\u79d2\uff09</span>`;
            }
        }

        
        if(d.eff === 'mp_drain' || d.mpOnHit) {
            let en = capEn(item.en, d);
            let mpGain = mpOnHitAmount(d, en);   
            let _grow = (d.mpOnHitAmt == null) ? '\uff08+7 \u8d77\u6bcf\u5f37\u5316 +1\uff09' : '';   
            desc += `<br><span class="text-sky-300">\u547d\u4e2d\u6642\u6062\u5fa9 ${mpGain} \u9ede MP${_grow}\u3002</span>`;
        }
        if(d.mpROverSafe) {
            let en = capEn(item.en, d);
            let mpRegen = (d.mpR || 0) + Math.max(0, en - (d.safe || 0)) * d.mpROverSafe;
            desc += `<br><span class="text-sky-300">MP\u81ea\u7136\u6062\u5fa9 ${mpRegen}\uff08+0 \u70ba ${d.mpR || 0}\uff0c+${(d.safe || 0) + 1} \u8d77\u6bcf\u5f37\u5316 +${d.mpROverSafe}\uff09\u3002</span>`;
        }
        if(d.extraMpPerEn) {
            let en = capEn(item.en, d);
            desc += `<br><span class="text-sky-300">\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +${en * d.extraMpPerEn}\uff08\u6bcf\u5f37\u5316 +${d.extraMpPerEn}\uff09\u3002</span>`;
        }
        if(d.meleeHitPerEn) {
            let en = capEn(item.en, d);
            desc += `<br><span class="text-sky-300">\u8fd1\u8ddd\u96e2\u547d\u4e2d +${en * d.meleeHitPerEn}\uff08\u6bcf\u5f37\u5316 +${d.meleeHitPerEn}\uff09\u3002</span>`;
        }
    }
    if(d.type === 'arm' || d.type === 'acc') {
        
        if(d.ac !== undefined) desc += `<br><span class="text-blue-300">\u9632\u79a6(AC): ${d.ac >= 0 ? '-' + d.ac : '+' + (-d.ac)}</span>`;   
        let isRanged = (d.ranged === true);
        let hitLabel = isRanged ? "\u9060\u8ddd\u96e2\u547d\u4e2d" : "\u8fd1\u8ddd\u96e2\u547d\u4e2d";
        let dmgLabel = isRanged ? "\u9060\u8ddd\u96e2\u50b7\u5bb3" : "\u8fd1\u8ddd\u96e2\u50b7\u5bb3";
        if(d.hit !== undefined)        desc += ` / ${hitLabel}: ${formatBonus(d.hit)}`;
        if(d.dmgBonus !== undefined)   desc += ` / ${dmgLabel}: ${formatBonus(d.dmgBonus)}`;
        if(d.mr || d.mrPerEn) { let _en = capEn(item.en, d); desc += ` / \u9b54\u9632(MR): ${formatBonus((d.mr||0) + (d.mrPerEn||0)*_en)}` + (d.mrPerEn ? `\uff08\u6bcf\u5f37\u5316 +${d.mrPerEn}\uff09` : ''); }
        if(d.resFire)  desc += ` / \u706b\u5c6c\u6027\u6297\u6027: ${formatBonus(d.resFire)}`;
        if(d.resWater) desc += ` / \u6c34\u5c6c\u6027\u6297\u6027: ${formatBonus(d.resWater)}`;
        if(d.resWind)  desc += ` / \u98a8\u5c6c\u6027\u6297\u6027: ${formatBonus(d.resWind)}`;
        if(d.resEarth) desc += ` / \u5730\u5c6c\u6027\u6297\u6027: ${formatBonus(d.resEarth)}`;
        if(d.resNone)  desc += ` / \u7121\u5c6c\u6027\u6297\u6027: ${formatBonus(d.resNone)}\uff08\u53ea\u5c0d\u9b54\u6cd5\uff09`;   
        if(d.meleeHit)  desc += ` / \u8fd1\u8ddd\u96e2\u547d\u4e2d: ${formatBonus(d.meleeHit)}`;
        if(d.rangedHit) desc += ` / \u9060\u8ddd\u96e2\u547d\u4e2d: ${formatBonus(d.rangedHit)}`;
        if(d.meleeDmg)  desc += ` / \u8fd1\u8ddd\u96e2\u50b7\u5bb3: ${formatBonus(d.meleeDmg)}`;
        if(d.rangedDmg) desc += ` / \u9060\u8ddd\u96e2\u50b7\u5bb3: ${formatBonus(d.rangedDmg)}`;
        
        if(d.petDmg || d.petHit) {
            let en = capEn(item.en, d);
            let _pd = (d.petDmg || 0) + en, _ph = (d.petHit || 0) + en, _parts = [];
            if(_pd > 0) _parts.push('\u984d\u5916\u50b7\u5bb3 +' + _pd);
            if(_ph > 0) _parts.push('\u984d\u5916\u547d\u4e2d +' + _ph);
            if(_parts.length) desc += `<br><span class="text-amber-300">\u88dd\u5099\u7684\u5bf5\u7269${_parts.join('\u3001')}\uff08\u6bcf\u5f37\u5316 +1\uff0c\u4e0a\u9650 +5\uff09\u3002</span>`;
        }
        
        if(d.petAc || d.petMr || d.petInt || d.petWis) {
            let en = capEn(item.en, d);
            let _parts = [];
            if(d.petAc) _parts.push('\u9632\u79a6 -' + ((d.petAc || 0) + en));
            if(d.petMr) _parts.push('\u9b54\u6cd5\u9632\u79a6 +' + d.petMr);
            if(d.petInt) _parts.push('\u667a\u529b +' + d.petInt + '\uff08\u6280\u80fd\u50b7\u5bb3 +' + d.petInt + '\uff09');
            if(d.petWis) _parts.push('\u7cbe\u795e +' + d.petWis + '\uff08MP\u4e0a\u9650 +' + (d.petWis * 5) + '·MP\u6062\u5fa9 +' + d.petWis + '\uff09');
            if(_parts.length) desc += `<br><span class="text-amber-300">\u88dd\u5099\u7684\u5bf5\u7269${_parts.join('\u3001')}\uff08\u6bcf\u5f37\u5316 \u9632\u79a6\u518d -1\uff0c\u4e0a\u9650 +5\uff09\u3002</span>`;
        }
        
        if(d.armguard && !d.noEnhance) {
            let en = capEn(item.en, d);
            let ag = d.armguard;
            let thresholds = Array.isArray(ag.th) ? ag.th : [0, 0, 0];
            let tier = en >= 9 ? thresholds[2] : en >= 7 ? thresholds[1] : en >= 5 ? thresholds[0] : 0;
            let val = (ag.base || 0) + tier;
            let perEnHp = en * 10;
            if(ag.stat === 'mhp') desc += `<br><span class="text-amber-300">HP +${val + perEnHp}\uff08\u7279\u6548 +${val}\u3001\u6bcf\u5f37\u5316 HP+10 \u5171 +${perEnHp}\uff09</span>`;
            else if(ag.stat && ag.stat !== 'none' && val) { let _agLbl = ag.stat === 'dr' ? '\u984d\u5916\u6e1b\u50b7' : ag.stat === 'magicDmg' ? '\u9b54\u6cd5\u50b7\u5bb3' : ag.stat === 'rangedDmg' ? '\u9060\u8ddd\u96e2\u50b7\u5bb3' : ag.stat === 'meleeDmg' ? '\u8fd1\u8ddd\u96e2\u50b7\u5bb3' : ag.stat; desc += `<br><span class="text-amber-300">${_agLbl} +${val}\u3000HP +${perEnHp}\uff08\u6bcf\u5f37\u5316+1\uff0cHP+10\uff09</span>`; }
            else desc += `<br><span class="text-amber-300">HP +${perEnHp}\uff08\u6bcf\u5f37\u5316+1\uff0cHP+10\uff09</span>`;   
        }
    }

    
    if (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') {
        let _eff = [];
        if (d.unBonus) _eff.push('\u4e0d\u6b7b\uff0f\u72fc\u4eba\u52a0\u6210\uff08\u984d\u5916\u9020\u62101D20\u50b7\u5bb3\uff09');   
        if (d.eff === 'pierce')     _eff.push('\u7a7f\u900f ' + (d.pierceChance !== undefined ? d.pierceChance : 100) + '%\uff08\u547d\u4e2d\u5f8c\u8ffd\u52a0\u653b\u64ca\u53e6\u4e00\u540d\u6575\u4eba\uff09');
        if (d.alsoPierce)           _eff.push('\u7a7f\u900f ' + (d.pierceChance !== undefined ? d.pierceChance : 100) + '%\uff08\u547d\u4e2d\u5f8c\u8ffd\u52a0\u653b\u64ca\u53e6\u4e00\u540d\u6575\u4eba\uff09');   
        if (d.eff === 'moonburst')  _eff.push('\u6708\u5149\u7206\u88c2\uff08\u547d\u4e2d\u66428%\u9020\u62101D30\uff0b\u5f37\u5316×2\u98a8\u5c6c\u6027\u9b54\u6cd5\u50b7\u5bb3·\u53d7\u9b54\u6cd5\u50b7\u5bb3\u516c\u5f0f\u8207MR\u5f71\u97ff\uff09');
        if (d.eff === 'dice_death') _eff.push('\u5373\u6b7b\uff08\u547d\u4e2d\u66421%\u4f7f\u975e\u9996\u9818\u76ee\u6a19\u6b7b\u4ea1\uff09');
        if (d.eff === 'haste')      _eff.push('\u81ea\u6211\u52a0\u901f\uff08\u88dd\u5099\u6642\u5e38\u99d0\u52a0\u901f\uff09');
        if (d.eff === 'crush')      _eff.push('\u91cd\u64ca\uff08\u63d0\u9ad8\u91cd\u64ca\u6a5f\u7387\uff0c\u91cd\u64ca\u53d6\u6b66\u5668\u6700\u5927\u50b7\u5bb3\uff09');
        if (d.eff === 'cleave')     _eff.push('\u5207\u5272\uff08\u91cd\u64ca\u6642\u653b\u901f+20%\uff0c\u6301\u7e8c2\u79d2\uff09');
        if (d.eff === 'combo')      _eff.push('\u96d9\u64ca ' + (d.comboRate || 0) + '%\uff08\u8ffd\u52a0\u4e00\u6b21\u5b8c\u6574\u4e00\u822c\u653b\u64ca\uff09');
        if (d.weakExpose)           _eff.push('\u5f31\u9ede\u66dd\u5149\uff08\u547d\u4e2d12%\u758a\u52a0\uff0c\u4f9b\u5c60\u5bb0\u8005\u589e\u50b7\uff09');   
        if (d.vampPct)              _eff.push('\u5438\u53d6HP ' + Math.round(d.vampPct * 100) + '%\uff08\u4f9d\u672c\u6b21\u50b7\u5bb3\u6062\u5fa9\uff09');
        if (d.ignHardSkin)          _eff.push('\u8cab\u7a7f\uff08\u7121\u8996\u786c\u76ae\u984d\u5916\u6e1b\u50b7\uff09');   
        if (d.redSpecter)           _eff.push('\u7d05\u60e1\u9748\u9006\u8972\uff084%\uff0b\u6bcf\u5f37\u53161%\uff0c\u9020\u6210\u6c34\u9b54\u50b7\u4e26\u5438\u53d610%HP\uff09');   
        if (d.blueSpecter)          _eff.push('\u85cd\u60e1\u9748\u596a\u9b54\uff084%\uff0b\u6bcf\u5f37\u53161%\uff0c\u6062\u5fa93D6 MP\uff09');   
        if (d.rapidfire)            _eff.push('\u9023\u5c04 ' + d.rapidfire + '%\uff08\u8ffd\u52a01\uff5e3\u7bad\uff0c\u6bcf\u7bad30%\u50b7\u5bb3\uff09');
        if (d.block)                _eff.push('\u683c\u6a94 ' + d.block + '%\uff08\u91cd\u64ca\u6642\u4f9d\u6b64\u6a5f\u7387\u6e1b\u534a\u50b7\u5bb3\uff1b\u4e00\u822c\u653b\u64ca\u70ba\u4e0a\u8ff0\u6a5f\u7387\u768430%\uff09');
        if (d.immStone)             _eff.push('\u514d\u75ab\u77f3\u5316');
        if (d.immPoison)            _eff.push('\u514d\u75ab\u4e2d\u6bd2');
        if (d.unique)               _eff.push('\u552f\u4e00\uff08\u6700\u591a\u88dd\u50991\u500b\uff09');
        if (d.eff === 'magicstrike') _eff.push('\u9b54\u64ca\uff08\u653b\u64ca\u6642\u4f9d\u529b\u91cf\u89f8\u767c\u5fc5\u4e2d\u91cd\u64ca\uff09');
        if (d.eff === 'magicburst') _eff.push('\u9b54\u7206\uff08\u50b7\u5bb3\u9b54\u6cd5\u6642\u4f9d\u667a\u529b\u89f8\u767c\uff0c\u8ffd\u52a0\u8a72\u6b21\u7e3d\u50b7\u5bb330%\u7684\u7121\u5c6c\u6027\u50b7\u5bb3\uff09');   
        if (d.meleeHitSpell)        _eff.push('\u547d\u4e2d\u65bd\u6cd5\uff08\u653b\u64ca\u547d\u4e2d\u6642\u65bd\u653e' + (d.meleeHitSpell.skn || '\u9644\u52a0\u6cd5\u8853') + '\uff09');
        if (d.spellProc) {
            let _spellRate = (d.procRateBase || 1) + (d.procRatePerEn || 0) * capWpnEn(item.en || 0);
            _eff.push(`\u653b\u64ca\u65bd\u6cd5 ${_spellRate}%\uff08\u89f8\u767c${d.spellProc.skn || '\u9644\u52a0\u6cd5\u8853'}\uff09`);
        }
        if (d.procSkill) {
            let _procName = (DB.skills[d.procSkill] && DB.skills[d.procSkill].n) || '\u6280\u80fd';
            let _procRate = (d.procRateBase || 1) + (d.procRatePerEn || 0) * capWpnEn(item.en || 0);
            _eff.push(`${d.procOnHit ? '\u547d\u4e2d\u65bd\u6cd5' : '\u653b\u64ca\u65bd\u6cd5'} ${_procRate}%\uff08\u89f8\u767c${_procName}\uff09`);
        }
        if (d.procSkill2 && d.procSkill2.skId) _eff.push(`\u653b\u64ca\u65bd\u6cd5 ${d.procSkill2.rate || 5}%\uff08\u89f8\u767c${(DB.skills[d.procSkill2.skId] && DB.skills[d.procSkill2.skId].n) || '\u6280\u80fd'}\uff09`);   
        if (d.procPoisonPct) _eff.push(`\u9644\u6bd2\uff08\u547d\u4e2d\u9644\u52a0\u6bcf\u79d2\u8a72\u6b21\u50b7\u5bb3${d.procPoisonPct.pct || 50}%\u7684\u4e2d\u6bd2\uff0c\u6700\u591a1\u5c64\uff0c\u6301\u7e8c${d.procPoisonPct.dur || 6}\u79d2\uff09`);   
        if (d.iaiCrit) _eff.push('\u5c45\u5408\u5fc5\u5b9a\u7206\u64ca');   
        if (d.heavyBonusDmg) _eff.push(`\u91cd\u64ca\u6642\u984d\u5916\u50b7\u5bb3+${d.heavyBonusDmg}`);   
        if (d.procStatusSkill) {
            let _statusName = (DB.skills[d.procStatusSkill.skId] && DB.skills[d.procStatusSkill.skId].n) || '\u7570\u5e38\u72c0\u614b';
            _eff.push(`\u7570\u5e38\u653b\u64ca ${d.procStatusSkill.rate || 0}%\uff08\u547d\u4e2d\u6642\u9020\u6210${_statusName}\uff09`);
        }
        if (d.procStatus && d.procStatus.kind) _eff.push(`\u7570\u5e38\u653b\u64ca ${d.procStatus.rate || 0}%\uff08\u653b\u64ca\u6642\u4f7f\u76ee\u6a19${(typeof STATUS_NAME !== 'undefined' && STATUS_NAME[d.procStatus.kind]) || '\u7570\u5e38\u72c0\u614b'} ${d.procStatus.dur || 6} \u79d2\uff09`);   
        if (d.procPoison)            _eff.push(`\u4e2d\u6bd2 ${d.procPoison.rate || 0}%\uff08\u547d\u4e2d\u6642\u4f7f\u76ee\u6a19\u4e2d\u6bd2${d.procPoison.dur ? `\uff0c\u6301\u7e8c${d.procPoison.dur}\u79d2` : ''}\uff09`);
        else if (d.procPoisonRate)   _eff.push(`\u4e2d\u6bd2 ${d.procPoisonRate}%\uff08\u547d\u4e2d\u6642\u4f7f\u76ee\u6a19\u4e2d\u6bd2\uff09`);
        if (d.procInstakill) {
            let _ik = d.procInstakill, _ikCond = _ik.tag === 'undead' ? '\u4e0d\u6b7b\u7cfb' : (_ik.hpBelow ? `HP\u4f4e\u65bc${Math.round(_ik.hpBelow * 100)}%` : '\u975e\u9996\u9818');
            _eff.push(`\u5373\u6b7b ${Math.round((_ik.p || 0) * 100)}%\uff08\u547d\u4e2d${_ikCond}\u76ee\u6a19\u6642\u767c\u52d5\uff09`);
        }
        if (d.procBonusDmg)          _eff.push(`\u984d\u5916\u50b7\u5bb3 ${d.procBonusDmg.rate}%\uff08\u653b\u64ca\u6642\u8ffd\u52a0${d.procBonusDmg.dmg}\u9ede\u50b7\u5bb3\uff09`);
        if (d.procDmgReduce)         _eff.push(`\u50b7\u5bb3\u6e1b\u514d ${d.procDmgReduce.rate}%\uff08\u53d7\u50b7\u6642\u6e1b\u5c11${d.procDmgReduce.amount}\u9ede\u50b7\u5bb3\uff09`);
        if (d.allLures)              _eff.push('\u8996\u70ba\u6301\u6709\u5168\u90e8\u8a98\u6355\u72c0\u614b');
        if (d.eleBonusDmg) {
            let _bonusEleName = { fire:'\u706b', water:'\u6c34', wind:'\u98a8', earth:'\u5730' }[d.eleBonusDmg.ele] || '\u7279\u5b9a\u5c6c\u6027';
            _eff.push(`\u5c6c\u6027\u5c08\u653b\uff08\u653b\u64ca${_bonusEleName}\u5c6c\u6027\u6575\u4eba\u6642\u984d\u5916\u50b7\u5bb3+${d.eleBonusDmg.dmg || d.eleBonusDmg.add || 0}\uff09`);
        }
        if (d.counterAllEle)         _eff.push('\u4e00\u822c\u653b\u64ca\u524b\u5236\u6240\u6709\u5c6c\u6027\u6575\u4eba');
        if (d.counterEles)           _eff.push(`\u4e00\u822c\u653b\u64ca\u524b\u5236${d.counterEles.map(e => ({ earth: '\u5730', wind: '\u98a8', fire: '\u706b', water: '\u6c34' }[e] || e)).join('\u3001')}\u5c6c\u6027\u6575\u4eba\uff08×1.4\uff09`);
        if (d.procBurn)              _eff.push(`\u707c\u71d2${d.procBurn.rate ? ` ${d.procBurn.rate}%` : ''}\uff08\u547d\u4e2d\u5f8c\u6bcf\u79d2${d.procBurn.dmg || 10}\u9ede\u706b\u50b7\uff0c\u6301\u7e8c${d.procBurn.dur || 6}\u79d2\uff09`);
        if (d.onHitEleDmg) {
            let _eleName = { fire:'\u706b\u7130', water:'\u5bd2\u51b0', wind:'\u98a8\u96f7', earth:'\u5927\u5730', none:'\u7121\u5c6c\u6027' }[d.onHitEleDmg.ele] || '\u5c6c\u6027';
            _eff.push(`${_eleName}\u9644\u50b7${d.onHitEleDmg.rate ? ` ${d.onHitEleDmg.rate}%` : ''}\uff08\u547d\u4e2d\u6642\u8ffd\u52a0${d.onHitEleDmg.dmg}\u9ede\u50b7\u5bb3\uff09`);
        }
        if (d.freeChill)             _eff.push('\u65bd\u653e\u5bd2\u51b0\u6c23\u606f\u4e0d\u6d88\u8017\u9b54\u529b');
        if (d.windHelm)              _eff.push('\u65bd\u653e\u52a0\u901f\u8853\uff0f\u5f37\u529b\u52a0\u901f\u8853\u4e0d\u6d88\u8017\u9b54\u529b\uff08\u88dd\u5099\u6216\u653e\u5728\u80cc\u5305\u7686\u6709\u6548\uff09');   
        if (d.noConsume && d.isArrow) _eff.push('\u7bad\u77e2\u4e0d\u6703\u6d88\u8017');
        if (d.oneHand && d.isBow)    _eff.push('\u53ef\u55ae\u624b\u6301\u63e1');
        if (d.ele && d.ele !== 'none') {
            let _wpnEleName = { fire:'\u706b', water:'\u6c34', wind:'\u98a8', earth:'\u5730' }[d.ele] || d.ele;
            _eff.push('\u4e00\u822c\u653b\u64ca\u5316\u70ba' + _wpnEleName + '\u5c6c\u6027');
        }
        if (d.skillDmgMult) {
            let _skillNames = Object.keys(d.skillDmgMult).map(skId => `${(DB.skills[skId] && DB.skills[skId].n) || skId}×${d.skillDmgMult[skId]}`);
            if (_skillNames.length) _eff.push('\u6280\u80fd\u589e\u5e45\uff08' + _skillNames.join('\u3001') + '\uff09');
        }
        if (d.autoCastMpMult && d.autoCastMpMult > 1) _eff.push(`\u81ea\u52d5\u65bd\u6cd5\u4ee3\u50f9\uff08MP\u6d88\u8017×${d.autoCastMpMult}\uff09`);
        if (d.autoCastDmgMult && d.autoCastDmgMult > 1) _eff.push(`\u81ea\u52d5\u65bd\u6cd5\u589e\u5e45\uff08\u50b7\u5bb3×${d.autoCastDmgMult}\uff09`);
        if (d.silencedBonusDmg)      _eff.push(`\u6c89\u9ed8\u5c08\u653b\uff08\u653b\u64ca\u6c89\u9ed8\u76ee\u6a19\u984d\u5916\u50b7\u5bb3+${d.silencedBonusDmg}\uff09`);
        if (d.poisonedBonusDmg)      _eff.push(`\u4e2d\u6bd2\u5c08\u653b\uff08\u653b\u64ca\u4e2d\u6bd2\u76ee\u6a19\u984d\u5916\u50b7\u5bb3+${d.poisonedBonusDmg}\uff09`);
        if (d.slowedBonusDmg)        _eff.push(`\u7de9\u901f\u5c08\u653b\uff08\u653b\u64ca\u7de9\u901f\u76ee\u6a19\u984d\u5916\u50b7\u5bb3+${d.slowedBonusDmg}\uff09`);
        if (d.immParalyzeBonusDmg)   _eff.push(`\u5f37\u97cc\u5c08\u653b\uff08\u653b\u64ca\u514d\u75ab\u9ebb\u75fa\u76ee\u6a19\u984d\u5916\u50b7\u5bb3+${d.immParalyzeBonusDmg}\uff09`);
        if (typeof weaponHasBleed === 'function' && weaponHasBleed(item.id)) _eff.push('\u51fa\u8840\uff08\u547d\u4e2d\u758a\u52a08\u79d2\u6d41\u8840\uff0c\u6bcf\u79d2\u9020\u6210\u8a72\u6b21\u50b7\u5bb3' + (20 + ((DB.items[item.id] || {}).relicBleedBonus || 0)) + '%\uff09');    
        if (typeof getWeaponTags === 'function' && getWeaponTags(item.id).includes('\u55ae\u624b\u528d')) _eff.push('\u53cd\u64ca\uff08\u53d7\u4e00\u822c\u653b\u64ca\u547d\u4e2d\u664250%\u53cd\u64ca\uff1b\u683c\u6a94\u6642\u5fc5\u5b9a\uff09');
        if (typeof getWeaponTags === 'function' && getWeaponTags(item.id).includes('\u6b66\u58eb\u5200')) _eff.push('\u5c45\u5408\uff08\u7121\u76fe\u4e14\u8ff4\u907f\uff0f\u6575\u4eba\u672a\u547d\u4e2d\u664250%\u53cd\u64ca\uff09');
        if (typeof getWeaponTags === 'function' && getWeaponTags(item.id).includes('\u55ae\u624b\u920d\u5668')) _eff.push('\u920d\u64ca\uff08\u547d\u4e2d\u6642\u5ef6\u9072\u76ee\u6a19\u653b\u64ca1\u79d2\uff09');
        if (typeof getWeaponTags === 'function' && getWeaponTags(item.id).includes('\u96d9\u5200')) _eff.push('\u96d9\u5203\uff08\u6709\u6a5f\u7387\u9020\u6210\u96d9\u500d\u50b7\u5bb3\uff09');
        if (typeof getWeaponTags === 'function' && getWeaponTags(item.id).includes('\u92fc\u722a')) _eff.push('\u91cd\u64ca +5%\uff08\u91cd\u64ca\u53d6\u6b66\u5668\u6700\u5927\u50b7\u5bb3\uff09');
        if (typeof WAND_LIGHTARROW_IDS !== 'undefined' && isResonanceWeapon(item.id)) _eff.push('\u5171\u9cf4\uff08\u4f9d\u667a\u529b\u89f8\u767c\u5149\u7bad\u4e26\u56de\u9b54\uff1b\u9b54\u64ca\u7cbe\u901a\u6539\u70ba\u4f9d\u529b\u91cf\u89f8\u767c\u9b54\u64ca\uff0c\u4e0d\u518d\u5149\u7bad\u56de\u9b54\uff09');
        _eff.push(...weaponPurposeLabels(d));
        if (d.relic) _eff.push(...relicPurposeLabels(d));
        _eff = dedupeGeneratedTooltipEffects([...new Set(_eff)], d, { main:true });
        _eff = filterClassicEffLabels(_eff, d);   
        if (_eff.length) desc += `<br><span class="text-rose-300 font-bold">\u7279\u6548\uff1a${_eff.join(' / ')}</span>`;
    }
    

    
    let statsArr = [];
    if(d.str) statsArr.push(`\u529b\u91cf(STR)${formatBonus(d.str)}`);
    if(d.dex) statsArr.push(`\u654f\u6377(DEX)${formatBonus(d.dex)}`);
    if(d.con) statsArr.push(`\u9ad4\u8cea(CON)${formatBonus(d.con)}`);
    if(d.int) statsArr.push(`\u667a\u529b(INT)${formatBonus(d.int)}`);
    if(d.wis) statsArr.push(`\u7cbe\u795e(WIS)${formatBonus(d.wis)}`);
    if(d.cha) statsArr.push(`\u9b45\u529b(CHA)${formatBonus(d.cha)}`);
    if(d.mhp) statsArr.push(`HP\u4e0a\u9650${formatBonus(d.mhp)}`);
    if(d.mmp) statsArr.push(`MP\u4e0a\u9650${formatBonus(d.mmp)}`);
    if(d.hpR) statsArr.push(`HP\u6062\u5fa9${formatBonus(d.hpR)}`);
    if(d.mpR) statsArr.push(`MP\u6062\u5fa9${formatBonus(d.mpR)}`);
    
    if(d.mdmg && d.type !== 'wpn') statsArr.push(`\u9b54\u6cd5\u50b7\u5bb3${formatBonus(d.mdmg)}`);
    if(d.extraMp) statsArr.push(`\u984d\u5916\u9b54\u6cd5\u9ede\u6578${formatBonus(d.extraMp)}`);
    if(d.magicHit) statsArr.push(`\u9b54\u6cd5\u547d\u4e2d${formatBonus(d.magicHit)}`);
    if(d.extraDmg) statsArr.push(`\u984d\u5916\u50b7\u5bb3${formatBonus(d.extraDmg)}`);
    if(d.extraHit) statsArr.push(`\u984d\u5916\u547d\u4e2d${formatBonus(d.extraHit)}`);
    if(d.dr) {
        
        let _drGrow = d.drEnFrom7Max3 ? Math.min(3, Math.max(0, (typeof capEn === 'function' ? capEn(item && item.en, d) : (item && item.en) || 0) - 6)) : 0;
        statsArr.push(`\u50b7\u5bb3\u6e1b\u514d${formatBonus(d.dr + _drGrow)}` + (d.drEnFrom7Max3 ? `\uff08\u5f37\u5316 +7 \u8d77\u6bcf +1 \u518d\u589e\u52a0 1\uff0c\u6700\u9ad8 +${d.dr + 3}\uff09` : ''));
    }
    if(d.er) statsArr.push(`\u8ff4\u907f(ER)${formatBonus(d.er)}`);
    if(d.weightCap) statsArr.push(`\u8ca0\u91cd\u4e0a\u9650${formatBonus(d.weightCap)}`);
    if(d.potionBonus) statsArr.push(`\u85e5\u6c34\u6062\u5fa9\u91cf+${d.potionBonus}%`);
    if(d.expBonus) statsArr.push(`\u7d93\u9a57\u503c\u7372\u5f97\u91cf+${d.expBonus}%`);
    if(d.goldBonus) statsArr.push(`\u91d1\u5e63\u7372\u5f97\u91cf+${d.goldBonus}%`);

    
    if(d.abnormalResist) statsArr.push(`\u7570\u5e38\u72c0\u614b\u62b5\u6297+${d.abnormalResist}%`);
    if(d.freezeResist) statsArr.push(d.freezeResist >= 100 ? '\u514d\u75ab\u51b0\u51cd' : `\u51b0\u51cd\u62b5\u6297+${d.freezeResist}%`);
    if(d.stunResist) statsArr.push(d.stunResist >= 100 ? '\u514d\u75ab\u6688\u7729' : `\u6688\u7729\u62b5\u6297+${d.stunResist}%`);
    if(d.sleepResist) statsArr.push(d.sleepResist >= 100 ? '\u514d\u75ab\u7761\u7720' : `\u7761\u7720\u62b5\u6297+${d.sleepResist}%`);
    if(d.immParalyze) statsArr.push('\u514d\u75ab\u9ebb\u75fa');
    if(d.immSlow) statsArr.push('\u514d\u75ab\u7de9\u901f');
    if(d.immBurn) statsArr.push('\u514d\u75ab\u707c\u71d2');
    if(d.immFreeze) statsArr.push('\u514d\u75ab\u51b0\u51cd');
    if(d.immStun) statsArr.push('\u514d\u75ab\u6688\u7729');
    if(d.immSleep) statsArr.push('\u514d\u75ab\u7761\u7720');
    if(d.paralyzeResist) statsArr.push(d.paralyzeResist >= 100 ? '\u514d\u75ab\u9ebb\u75fa' : `\u9ebb\u75fa\u62b5\u6297+${d.paralyzeResist}%`);
    if(d.slowResist) statsArr.push(d.slowResist >= 100 ? '\u514d\u75ab\u7de9\u901f' : `\u7de9\u901f\u62b5\u6297+${d.slowResist}%`);
    if(d.poisonResist) statsArr.push(d.poisonResist >= 100 ? '\u514d\u75ab\u4e2d\u6bd2' : `\u4e2d\u6bd2\u62b5\u6297+${d.poisonResist}%`);
    
    if (statsArr.length > 0) {
        
        if (!desc.includes('<br>')) desc += '<br>';
        else desc += ' / ';
        desc += `<span class="text-violet-400 font-bold">${statsArr.join(' / ')}</span>`;
    }
    

    if(item.bless) {
        if(item.bless === 'cursed') {
            let _ct;
            if(d.type === 'wpn') _ct = '\u984d\u5916\u50b7\u5bb3-1\uff0c\u547d\u4e2d-1\uff0c\u984d\u5916\u9b54\u6cd5\u9ede\u6578-2';
            else { let _acc = (d.slot==='ring'||d.slot==='amulet'||d.slot==='belt'||d.slot==='ear'); _ct = _acc ? '\u9632\u79a6(AC)+1\uff0c\u9b54\u9632(MR)-1' : '\u9632\u79a6(AC)+1\uff0c\u50b7\u5bb3\u6e1b\u514d-1'; }
            desc += `<br><span class="c-cursed">\u8a5b\u5492\u7684\uff1a${_ct}</span>`;
        } else {
            let _bt;
            if(d.type === 'wpn') _bt = '\u984d\u5916\u50b7\u5bb3+1\uff0c\u984d\u5916\u9b54\u6cd5\u9ede\u6578+2\uff0c\u984d\u5916\u547d\u4e2d+1';
            else { let _acc = (d.slot==='ring'||d.slot==='amulet'||d.slot==='belt'||d.slot==='ear'); _bt = _acc ? '\u9632\u79a6(AC)-1\uff0c\u9b54\u9632(MR)+1' : '\u9632\u79a6(AC)-1\uff0c\u50b7\u5bb3\u6e1b\u514d+1'; }
            desc += `<br><span class="text-yellow-400">\u795d\u798f\u7684\uff1a${_bt}</span>`;
        }
    }
    if(item.anc) {
        let _acc = (d.slot==='ring'||d.slot==='amulet'||d.slot==='belt'||d.slot==='ear');
        let _slot = (d.type === 'wpn') ? 'wpn' : (_acc ? 'acc' : 'arm');
        let _v = (item.anc === true) ? 'ancient' : item.anc;
        let _at;
        if(_slot === 'wpn')      _at = (_v==='eternal') ? '\u984d\u5916\u50b7\u5bb3+4' : (_v==='immortal') ? '\u984d\u5916\u547d\u4e2d+4' : (_v==='primordial') ? '\u9b54\u6cd5\u50b7\u5bb3+2' : '\u984d\u5916\u50b7\u5bb3+2\uff0c\u9b54\u6cd5\u50b7\u5bb3+1';
        else if(_slot === 'arm') _at = (_v==='eternal') ? '\u9632\u79a6(AC)-2' : (_v==='immortal') ? '\u8ff4\u907f(ER)+2' : (_v==='primordial') ? '\u9b54\u9632(MR)+4' : '\u50b7\u5bb3\u6e1b\u514d+2';
        else                     _at = (_v==='eternal') ? '\u984d\u5916\u50b7\u5bb3+1\uff0c\u9632\u79a6(AC)-1' : (_v==='immortal') ? '\u984d\u5916\u50b7\u5bb3+1\uff0c\u984d\u5916\u547d\u4e2d+1' : (_v==='primordial') ? '\u9b54\u9632(MR)+2\uff0c\u984d\u5916\u9b54\u6cd5\u9ede\u6578+2' : '\u50b7\u5bb3\u6e1b\u514d+1\uff0c\u9b54\u9632(MR)+1';
        desc += `<br><span class="${ancColorClass(item.anc)}">${ancName(item.anc)}\uff1a${_at}</span>`;
    }
    let _aff = getAttrAffix(item.attr);
    if(_aff) {
        let eleName = { fire:'\u706b', water:'\u6c34', wind:'\u98a8', earth:'\u5730' }[_aff.ele];
        let counterName = { fire:'\u5730', water:'\u706b', wind:'\u6c34', earth:'\u98a8' }[_aff.ele];
        desc += `<br><span class="c-attr-${attrCanon(item.attr)}">${_aff.n}\uff08\u5c6c\u6027\u7b2c${_aff.tier}\u968e\uff09\uff1a\u984d\u5916\u50b7\u5bb3+${_aff.dmg}\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578+${_aff.mp}\uff0c\u4e00\u822c\u653b\u64ca\u8f49\u70ba${eleName}\u5c6c\u6027\uff08\u524b${counterName} ×1.4\uff09\u3002</span>`;   
    }
    let _attrMagic = getAttrMagicProc(item);
    if (_attrMagic) {
        let _attrMagicName = (DB.skills[_attrMagic.skId] && DB.skills[_attrMagic.skId].n) || _attrMagic.skId;
        let _attrMagicStars = '\u2605'.repeat(_attrMagic.star);
        let _attrMagicRateNote = _attrMagic.star > 1 ? `\uff08\u57fa\u790e ${_attrMagic.baseRate}% × ${_attrMagic.star}\uff09` : '';
        desc += `<br><span class="text-yellow-300 font-bold">${_attrMagicStars} \u5c6c\u6027\u9644\u52a0\u9b54\u6cd5\uff1a\u653b\u64ca\u6642 ${_attrMagic.rate}% \u6a5f\u7387\u89f8\u767c${_attrMagicName}${_attrMagicRateNote}\u3002</span>`;
    }

    
    
    if (d.grantSkills && d.grantSkills.length) {
        let _gsk = d.grantSkills.map(sk => (DB.skills[sk] && DB.skills[sk].n) || sk).join('\u3001');
        desc += `<br><span class="text-emerald-300 font-bold">\u53ef\u984d\u5916\u4f7f\u7528\u9b54\u6cd5\uff1a${_gsk}</span>`;
        desc += `<br><span class="text-slate-400 text-xs">${d.grantSkillsEquipOnly ? '\u5fc5\u9808\u88dd\u5099\u624d\u53ef\u4f7f\u7528\u3002' : '\u9a0e\u58eb\uff0f\u738b\u65cf\uff0f\u6230\u58eb\u653e\u5728\u80cc\u5305\u5373\u53ef\u4f7f\u7528\uff1b\u5176\u4ed6\u8077\u696d\u9700\u88dd\u5099\u3002'}</span>`;
    }

    
    if (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') {
        const _EQ_CLASSES = [['knight','\u9a0e\u58eb'], ['elf','\u5996\u7cbe'], ['mage','\u6cd5\u5e2b'], ['dark','\u9ed1\u6697\u5996\u7cbe'], ['illusion','\u5e7b\u8853\u58eb'], ['dragon','\u9f8d\u9a0e\u58eb'], ['warrior','\u6230\u58eb'], ['royal','\u738b\u65cf']];
        let _logos = _EQ_CLASSES
            .filter(([c]) => isRelic(d) ? reqAllowsClass(d, c) : (c === 'dark') ? darkEquipOk(d, item.id) : (c === 'illusion') ? illusionEquipOk(d, item.id) : (c === 'dragon') ? dragonEquipOk(d, item.id) : (c === 'warrior') ? warriorEquipOk(d, item.id) : (c === 'royal') ? royalEquipOk(d, item.id) : reqAllowsClass(d, c))   
            .map(([, nm]) => `<img src="assets/logo/${nm}icon.webp" alt="${nm}" title="${nm}" class="class-eq-icon" onerror="this.style.display='none';">`)
            .join('');
        if (_logos) desc += `<br><span class="text-slate-400">\u9069\u7528\u8077\u696d\uff1a</span>${_logos}`;
    }

    
    if ((d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') && ITEM_WEIGHTS[d.n] !== undefined) {
        desc += `<br><span class="text-amber-300">\u91cd\u91cf: ${ITEM_WEIGHTS[d.n]}</span>`;
    }

    
    if (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') {
        if (d.noEnhance) desc += `<br><span class="text-rose-300 font-bold">\u7121\u6cd5\u5f37\u5316</span>`;
        else desc += `<br><span class="text-slate-400">\u5b89\u5b9a\u503c: ${d.safe || 0}</span>`;
    }

    return desc;
}

function compareCardHTML(eqItem, slotLabel) {
    let ed = DB.items[eqItem.id];
    if(!ed) return `<div class="text-emerald-300 text-xs font-bold mb-1">\u3010${slotLabel}\u3011</div><div class="text-slate-500 text-sm">\uff08\u7121\u8cc7\u6599\uff09</div>`;
    let glow = getGlowClass(eqItem, ed);
    let icon = `<img src="${getIconUrl(ed)}" onerror="this.style.display='none';" class="w-7 h-7 mr-2 object-contain pointer-events-none ${glow}">`;
    let header = `<div class="flex items-center font-bold text-lg ${getItemColor(eqItem)} border-b border-slate-700 pb-2 mb-2">${icon}<span>${getItemFullName(eqItem)}</span></div>`;
    let body = buildItemDescHTML(eqItem);
    return `<div class="text-emerald-300 text-xs font-bold mb-1">\u3010${slotLabel}\u3011</div>${header}<div class="text-sm text-slate-300 leading-relaxed">${body}</div>`;
}

function openModal(item, isEq, slot) {
    let d = DB.items[item.id];
    if(!d) return;
    if (!isEq && item.id === 'candle') { startRespec(); return; }   

    let lockIcon = item.lock ? '\ud83d\udd12' : '\ud83d\udd13';
    let lockBtnHTML = !isEq && !d.xv ? `<span id="modal-lock-icon" class="text-xl cursor-pointer hover:text-red-400" onclick="toggleLock('${item.uid}')">${lockIcon}</span>` : '';
    
    let imgUrl = getIconUrl(d);
    
    let glowClass = getGlowClass(item, d);
    let iconHtml = `<img src="${imgUrl}" onerror="this.style.display='none';" class="w-8 h-8 mr-2 object-contain pointer-events-none ${glowClass}">`;
    
    let _legendTag = (d && d.legend) ? ` <span class="c-legend text-sm font-bold border border-amber-600/70 rounded px-1.5 py-0.5">\u50b3\u8aaa</span>` : '';   
    document.getElementById('modal-item-name').innerHTML = `<div class="flex items-center">${iconHtml}<span>${getItemFullName(item)}${_legendTag}</span></div> ${lockBtnHTML}`;
    document.getElementById('modal-item-name').className = `text-2xl font-bold mb-3 border-b border-slate-600 pb-3 flex justify-between items-center ${getItemColor(item)}`;
    
    let desc = buildItemDescHTML(item);
    let _modalEquipItem = d.type === 'wpn' || d.type === 'arm' || d.type === 'acc';
    let _modalCanEquip = !_modalEquipItem || checkCanEquip(item);
    if (!isEq && _modalEquipItem && !_modalCanEquip) desc += `<br><span class="text-red-400 font-bold">\u7121\u6cd5\u88dd\u5099${(window.__afkEquipWhy && window.__afkEquipWhy(item)) ? '\uff1a' + window.__afkEquipWhy(item) : (d.reqAvatar ? `\uff1a\u50c5\u9650${d.reqAvatar}` : '')}</span>`;  
    
    let sellPrice = getSellPrice(item);

    
    if (!isEq && !d.xv) {
         desc += `<br><span class="text-yellow-400 mt-2 block">\u8ca9\u8ce3\u50f9\u683c: ${sellPrice} \u91d1\u5e63</span>`;
    }
    
    document.getElementById('modal-item-desc').innerHTML = desc;
    
    let act = '';
    if (d.xv) {}   
    else if (isEq) {
        
        if (item.bless === 'cursed') {
            act += `<button class="col-span-2 w-full btn border-slate-600 bg-slate-700 text-slate-400 py-3 text-lg font-bold cursor-not-allowed" disabled title="\u88ab\u8a5b\u5492\u7684\u88dd\u5099\u7121\u6cd5\u5378\u4e0b\uff0c\u9700\u5148\u89e3\u9664\u8a5b\u5492">\ud83d\udd12 \u8a5b\u5492\u4e2d\u30fb\u7121\u6cd5\u5378\u9664</button>`;
        } else {
            act += `<button class="col-span-2 w-full btn border-red-700 bg-red-900 hover:bg-red-800 text-red-200 py-3 text-lg font-bold" onclick="unequipItem('${slot}')">\u5378\u9664</button>`;
        }
    } else {
        if(d.type === 'pot' || d.type === 'skillbk' || ((d.type === 'misc' || d.type === 'etc') && d.eff && !d.noUse)) {   
            act += `<button class="col-span-2 w-full btn border-green-700 bg-emerald-800 hover:bg-emerald-700 text-green-100 py-3 text-lg font-bold" onclick="useItem('${item.uid}')">\u4f7f\u7528</button>`;
            if (d.batchUse && item.cnt > 1) act += `<button class="col-span-2 w-full btn border-sky-700 bg-sky-900 hover:bg-sky-800 text-sky-100 py-3 text-lg font-bold" onclick="batchUseItem('${item.uid}')">\u6279\u91cf\u4f7f\u7528\uff08\u53ef\u8f38\u5165\u6578\u91cf\uff09</button>`;   
        }
        if(d.type === 'scroll') {
            act += `<button class="col-span-2 w-full btn border-green-700 bg-emerald-800 hover:bg-emerald-700 text-green-100 py-3 text-lg font-bold" onclick="useItem('${item.uid}')">\u4f7f\u7528\u5377\u8ef8</button>`;
        }
        if(d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') {
            if (_modalCanEquip) act += `<button class="col-span-2 w-full btn border-blue-700 bg-blue-900 hover:bg-blue-800 text-blue-200 py-3 text-lg font-bold" onclick="equipItem(${JSON.stringify(item).replace(/"/g, '&quot;')})">\u88dd\u5099</button>`;
            else act += `<button class="col-span-2 w-full btn border-red-900 bg-red-950 text-red-400 py-3 text-lg font-bold cursor-not-allowed" disabled>${(window.__afkEquipWhy && window.__afkEquipWhy(item, true)) || ('\u7121\u6cd5\u88dd\u5099' + (d.reqAvatar ? `\u30fb\u50c5\u9650${d.reqAvatar}` : ''))}</button>`;  
        }
        
        
        if (!item.lock) {
            act += `<button class="btn border-orange-700 bg-orange-900 hover:bg-orange-800 py-2 text-base font-bold" onclick="sellItem('${item.uid}', 1, ${sellPrice})">\u8ca9\u8ce3</button>
                    <button class="btn border-orange-700 bg-orange-900 hover:bg-orange-800 py-2 text-base font-bold" onclick="sellItem('${item.uid}', ${item.cnt}, ${sellPrice})">\u5168\u90e8\u8ce3\u51fa</button>`;
        }
    }

    
    if (((d.type === 'wpn' && !d.isArrow) || d.type === 'arm' || d.type === 'acc') && !isMaxEnhanced(item) && !d.noEnhance) {   
        act += `<button class="col-span-2 w-full btn border-purple-700 bg-purple-900 hover:bg-purple-800 text-purple-200 py-3 text-lg font-bold mt-2" onclick="showEnhanceOptions('${item.uid}', ${isEq})">\u5f37\u5316</button>`;
    }

    
    
    if (!isEq && !(DB.items[item.id] && DB.items[item.id].noJunk)) {   
        let locked = !!item.lock;
        let checked = (item.junk && !locked) ? 'checked' : '';
        act += `<label class="col-span-2 w-full btn ${locked ? 'border-slate-700 bg-slate-800/50 opacity-50 cursor-not-allowed' : 'border-amber-700 bg-amber-950 hover:bg-amber-900 cursor-pointer'} py-2 text-base font-bold flex items-center justify-center gap-2 mt-2">`
             + `<input type="checkbox" class="w-4 h-4" ${checked} ${locked ? 'disabled' : ''} onchange="toggleJunk('${item.uid}')">`
             + `<span class="text-amber-200">\u6a19\u8a18\u70ba\u5ee2\u54c1${locked ? '\uff08\u9396\u5b9a\u4e2d\u7121\u6cd5\u6a19\u8a18\uff09' : ''}</span></label>`;
    }

    document.getElementById('modal-actions').innerHTML = act;

    
    let _cmp = document.getElementById('modal-compare');
    if(_cmp) {
        const SLOT_LABEL = { wpn:'\u6b66\u5668', offwpn:'\u526f\u624b\u6b66\u5668', helm:'\u982d\u76d4', armor:'\u76d4\u7532', shin:'\u811b\u7532', shield:'\u526f\u624b', cloak:'\u6597\u7bf7', tshirt:'\u5167\u8863', gloves:'\u624b\u5957', boots:'\u978b\u5b50', ring1:'\u6212\u6307 1', ring2:'\u6212\u6307 2', ring3:'\u6212\u6307 3', ring4:'\u6212\u6307 4', amulet:'\u9805\u934a', ear1:'\u8033\u74b0 1', ear2:'\u8033\u74b0 2', belt:'\u8170\u5e36' };   
        if(!isEq && !d.isArrow && d.slot !== 'petwpn' && d.slot !== 'petarm' && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc')) {   
            let slots = (d.type === 'wpn') ? ['wpn'] : (d.slot === 'ring' ? ['ring1','ring2','ring3','ring4'] : (d.slot === 'ear' ? ['ear1','ear2'] : [d.slot]));
            let cards = slots.map(sl => {
                let eq = player.eq[sl];
                let label = SLOT_LABEL[sl] || sl;
                return eq ? compareCardHTML(eq, label)
                          : `<div class="text-emerald-300 text-xs font-bold mb-1">\u3010${label}\u3011</div><div class="text-slate-500 text-sm">\uff08\u6b64\u6b04\u4f4d\u76ee\u524d\u672a\u88dd\u5099\uff09</div>`;
            });
            _cmp.innerHTML = `<div class="text-slate-300 text-sm font-bold border-b border-slate-600 pb-2 mb-3">\u76ee\u524d\u88dd\u5099\u4e2d\uff08\u6bd4\u5c0d\uff09</div>`
                           + cards.join('<div class="my-3 border-t border-dashed border-slate-700"></div>');
            _cmp.classList.remove('hidden');
        } else {
            _cmp.classList.add('hidden');
            _cmp.innerHTML = '';
        }
    }

    document.getElementById('item-modal').dataset.itemUid=item.uid;
    document.getElementById('item-modal').classList.remove('hidden');
}

function returnToItemModal(uid, isEq) {
    let item = isEq ? Object.values(player.eq).find(e => e && e.uid === uid) : player.inv.find(i => i.uid === uid);
    if (item) {
        let slot = isEq ? Object.keys(player.eq).find(k => player.eq[k] === item) : undefined;
        openModal(item, isEq, slot);
    } else {
        closeModal();
    }
}


function showEnhanceOptions(uid, isEq) {
    let item = isEq ? Object.values(player.eq).find(e => e && e.uid === uid) : player.inv.find(i => i.uid === uid);
    if (!item) return;
    let d = DB.items[item.id];
    
    let scrollNorm, scrollBless, scrollCurse;
    let scrollNormId = ''; 
    let scrollCurseId = ''; 

    if (d.type === 'wpn') {
        scrollNormId = 'scroll_weapon';
        scrollNorm = player.inv.find(i => i.id === 'scroll_weapon');
        scrollBless = player.inv.find(i => i.id === 'scroll_weapon_b');
        scrollCurseId = 'scroll_weapon_c';
        scrollCurse = player.inv.find(i => i.id === 'scroll_weapon_c');
    } else if (d.type === 'arm') {
        scrollNormId = 'scroll_armor';
        scrollNorm = player.inv.find(i => i.id === 'scroll_armor');
        scrollBless = player.inv.find(i => i.id === 'scroll_armor_b');
        scrollCurseId = 'scroll_armor_c';
        scrollCurse = player.inv.find(i => i.id === 'scroll_armor_c');
    } else if (d.type === 'acc') {
        scrollNormId = 'scroll_acc';
        scrollNorm = player.inv.find(i => i.id === 'scroll_acc');
    }
    
    
    if (d.type === 'acc') {
        if (!scrollNorm) {
            logSys(`<span class="text-red-400 font-bold">\u5f37\u5316\u5377\u8ef8\u4e0d\u8db3\u3002</span>`);
            return;
        }
        activeScroll = scrollNorm;
        doEnhance(item.uid, isEq);
        return;
    }
    
    
    if (!scrollNorm && !scrollBless && !scrollCurse) {
        logSys(`<span class="text-red-400 font-bold">\u5f37\u5316\u5377\u8ef8\u4e0d\u8db3\u3002</span>`);
        return;
    }
    
    
    document.getElementById('modal-item-name').innerHTML = `\u5f37\u5316 ${getItemFullName(item)}`;
    document.getElementById('modal-item-name').className = `text-xl font-bold mb-3 border-b border-slate-600 pb-3 text-purple-300`;
    document.getElementById('modal-item-desc').innerHTML = "\u8acb\u9078\u64c7\u4f60\u8981\u4f7f\u7528\u7684\u5f37\u5316\u5377\u8ef8\uff1a";
    
    let act = '';
    if (scrollNorm) {
        act += `<button class="col-span-2 w-full btn border-slate-600 bg-slate-800 hover:bg-slate-700 py-3 text-base font-bold text-white shadow" onclick="executeEnhance('${scrollNorm.uid}', '${item.uid}', ${isEq})">\u4f7f\u7528 ${DB.items[scrollNorm.id].n} (\u64c1\u6709: ${scrollNorm.cnt})</button>`;
    }
    if (scrollBless) {
        act += `<button class="col-span-2 w-full btn border-yellow-600 bg-yellow-900 hover:bg-yellow-800 py-3 text-base font-bold text-yellow-300 shadow" onclick="executeEnhance('${scrollBless.uid}', '${item.uid}', ${isEq})">\u4f7f\u7528 ${DB.items[scrollBless.id].n} (\u64c1\u6709: ${scrollBless.cnt})</button>`;
    }
    if (scrollCurse) {
        act += `<button class="col-span-2 w-full btn border-red-800 bg-red-950 hover:bg-red-900 py-3 text-base font-bold c-cursed shadow" onclick="executeCurseDeEnhance('${item.uid}', ${isEq}, '${scrollCurseId}')">\u4f7f\u7528 ${DB.items[scrollCurse.id].n} (\u64c1\u6709: ${scrollCurse.cnt})\uff5c\u5f37\u5316\u503c -1</button>`;
    }
    
    
    let safe = d.safe || 0;
    if (scrollNorm && (d.type === 'wpn' || d.type === 'arm')) {
        let _cur = Number(item.en) || 0;
        let _max = Math.min(enhanceCap(d), Math.max(safe, _cur) + 6);   
        let _def = Math.min(_max, Math.max(safe, _cur + 1));
        let _opts = '';
        for (let _t = _cur + 1; _t <= _max; _t++) {
            _opts += `<option value="${_t}" ${_t === _def ? 'selected' : ''}>+${_t}${_t <= safe ? '\uff08\u5b89\u5b9a\uff09' : ''}</option>`;
        }
        act += `<div class="col-span-2 flex gap-2 mt-2">`
            + `<button class="flex-1 btn border-blue-600 bg-blue-900 hover:bg-blue-800 py-3 text-base font-bold text-blue-300 shadow" onclick="executeAutoSafeEnhance('${item.uid}', ${isEq}, '${scrollNormId}', Number(document.getElementById('auto-enh-target').value))">\u4e00\u9375\u5f37\u5316\u5230\u6307\u5b9a\u503c</button>`
            + `<select id="auto-enh-target" class="btn border-blue-700 bg-slate-800 text-blue-200 font-bold px-2 py-3 rounded shadow">${_opts}</select>`
            + `</div>`;
    }
    
    act += `<button class="col-span-2 w-full btn py-3 bg-slate-700 text-lg font-bold mt-2" onclick="returnToItemModal('${item.uid}', ${isEq})">\u8fd4\u56de</button>`;
    
    document.getElementById('modal-actions').innerHTML = act;
}



function executeAutoSafeEnhance(targetUid, isEq, scrollId, goal) {
    let target;
    if (isEq) {
        target = Object.values(player.eq).find(e => e && e.uid === targetUid);
    } else {
        target = player.inv.find(i => i.uid === targetUid);
    }

    if (!target) return;
    target.en = Number(target.en) || 0;   

    let d = DB.items[target.id];
    if (!_enhScrollOk(target, scrollId, 'a') || isRelic(d)) { logSys('<span class="text-red-400">\u9019\u5f35\u5377\u8ef8\u4e0d\u80fd\u7528\u5728\u9019\u4ef6\u88dd\u5099\u4e0a\u3002</span>'); return; }   
    let safe = d.safe || 0;
    let slot = isEq ? Object.keys(player.eq).find(k => player.eq[k] === target) : null;

    
    goal = Math.min(Number(goal) || 0, enhanceCap(d));
    if (goal <= target.en) {
        logSys(`<span class="text-red-400 font-bold">\u76ee\u6a19\u5f37\u5316\u503c\u5fc5\u9808\u9ad8\u65bc\u76ee\u524d (+${target.en})\u3002</span>`);
        return;
    }

    
    let scrollItem = player.inv.find(i => i.id === scrollId);
    let scrollName = DB.items[scrollId] ? DB.items[scrollId].n : "\u5f37\u5316\u5377\u8ef8";
    if (!scrollItem || scrollItem.cnt <= 0) {
        logSys(`<span class="text-red-400 font-bold">${scrollName} \u6578\u91cf\u4e0d\u8db3\u3002</span>`);
        return;
    }

    
    if (!isEq && target.cnt > 1) {
        target.cnt -= 1;
        let singleItem = { ...target, cnt: 1, uid: uid() };
        player.inv.push(singleItem);
        target = singleItem;
    }

    let fn0 = getItemFullName(target);
    let used = 0, destroyed = false, hadRisk = false, ranOut = false;

    
    while (target.en < goal) {
        if (!scrollItem || scrollItem.cnt <= 0) { ranOut = true; break; }
        
        scrollItem.cnt -= 1; used += 1;
        if (scrollItem.cnt <= 0) {
            player.inv = player.inv.filter(i => i.uid !== scrollItem.uid);
            scrollItem = null;
        }

        if (target.en < safe) {
            target.en += 1;   
        } else {
            hadRisk = true;
            let _oc = enhanceRollOutcome(d, target.en);   
            if (_oc === 'ok') target.en += 1;             
            else if (_oc === 'none') continue;            
            else { destroyed = true; break; }             
        }
    }

    if (destroyed) {
        if (isEq) { if (slot) player.eq[slot] = null; if (typeof syncShahaArrow === 'function') syncShahaArrow(); if (typeof syncDualWield === 'function') syncDualWield(); }   
        else { player.inv = player.inv.filter(i => i.uid !== target.uid); }
        logSys(`\u6d88\u8017\u4e86 ${used} \u5f35 ${scrollName}\u3002<span class="text-red-500 font-bold">${fn0} \u5f37\u70c8\u7684\u767c\u51fa\u9280\u8272\u7684\u5149\u8292\u5c31\u6d88\u5931\u4e86\u3002</span>`);
    } else if (ranOut) {
        logSys(`${scrollName} \u4e0d\u8db3\uff0c\u6d88\u8017\u4e86 ${used} \u5f35\uff0c<span class="text-yellow-400 font-bold">+${target.en} ${d.n} \u767c\u51fa\u9280\u8272\u7684\u5149\u8292\u3002</span>`);
    } else {
        let prefix = hadRisk ? `<span class="text-green-300 font-bold">\u5f37\u5316\u6210\u529f\uff01</span>` : '';
        logSys(`${prefix}\u6d88\u8017\u4e86 ${used} \u5f35 ${scrollName}\uff0c<span class="text-yellow-400 font-bold">+${target.en} ${d.n} \u767c\u51fa\u9280\u8272\u7684\u5149\u8292\u3002</span>`);
    }

    calcStats();
    renderTabs();
    closeModal();
    saveGame();
}



const _ENH_SCROLL_OK = {
    wpn: { n: ['scroll_weapon', 'scroll_weapon_b'], c: ['scroll_weapon_c'], a: ['scroll_weapon'] },
    arm: { n: ['scroll_armor', 'scroll_armor_b'], c: ['scroll_armor_c'], a: ['scroll_armor'] },
    acc: { n: ['scroll_acc'], c: [], a: [] }
};
function _enhScrollOk(target, scrollId, kind) {
    let d = target && DB.items[target.id];
    if (!d || d.noEnhance || (d.type === 'wpn' && d.isArrow)) return false;
    let m = Object.prototype.hasOwnProperty.call(_ENH_SCROLL_OK, d.type) ? _ENH_SCROLL_OK[d.type] : null;
    return !!(m && m[kind].indexOf(scrollId) >= 0);
}
function _enhTarget(targetUid, isEq) { return isEq ? Object.values(player.eq).find(e => e && e.uid === targetUid) : player.inv.find(i => i.uid === targetUid); }

function executeEnhance(scrollUid, targetUid, isEq) {
    let scroll = player.inv.find(i => i.uid === scrollUid);
    if (!scroll) return;
    if (!_enhScrollOk(_enhTarget(targetUid, isEq), scroll.id, 'n')) { logSys('<span class="text-red-400">\u9019\u5f35\u5377\u8ef8\u4e0d\u80fd\u7528\u5728\u9019\u4ef6\u88dd\u5099\u4e0a\u3002</span>'); return; }   
    activeScroll = scroll;
    doEnhance(targetUid, isEq);
}


function executeCurseDeEnhance(targetUid, isEq, scrollId) {
    let target = isEq ? Object.values(player.eq).find(e => e && e.uid === targetUid) : player.inv.find(i => i.uid === targetUid);
    if (!target) return;
    target.en = Number(target.en) || 0;
    let d = DB.items[target.id];
    if (!_enhScrollOk(target, scrollId, 'c')) { logSys('<span class="text-red-400">\u9019\u5f35\u5377\u8ef8\u4e0d\u80fd\u7528\u5728\u9019\u4ef6\u88dd\u5099\u4e0a\u3002</span>'); return; }   
    if (target.en <= -1) { logSys(`<span class="text-red-400 font-bold">${d.n} \u5df2\u662f -1\uff0c\u7121\u6cd5\u518d\u964d\u4f4e\u5f37\u5316\u503c\u3002</span>`); return; }   

    let scrollItem = player.inv.find(i => i.id === scrollId);
    let scrollName = DB.items[scrollId] ? DB.items[scrollId].n : "\u8a5b\u5492\u5377\u8ef8";
    if (!scrollItem || scrollItem.cnt <= 0) { logSys(`<span class="text-red-400 font-bold">${scrollName} \u6578\u91cf\u4e0d\u8db3\u3002</span>`); return; }

    
    if (!isEq && target.cnt > 1) {
        target.cnt -= 1;
        let single = { ...target, cnt: 1, uid: uid() };
        player.inv.push(single);
        target = single;
    }

    
    scrollItem.cnt -= 1;
    if (scrollItem.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== scrollItem.uid);

    target.en -= 1;   
    logSys(`\u6d88\u8017\u4e86 1 \u500b <span class="c-cursed">${scrollName}</span>\uff0c<span class="text-red-300 font-bold">${target.en < 0 ? target.en : '+' + target.en} ${d.n} \u6563\u767c\u51fa\u9eef\u6de1\u7684\u5149\u8292\u3002</span>`);

    calcStats();
    renderTabs();
    closeModal();
    saveGame();
}






function _qeCanSelect(d, i, type) {
    if (!d || i.lock || d.noEnhance) return false;   
    if (type === 'wpn') return d.type === 'wpn' && !d.isArrow;
    return d.type === 'arm' || d.type === 'acc';
}

function _qeEligibleItems(type) {
    return player.inv.filter(i => _qeCanSelect(DB.items[i.id], i, type));
}



function _quickEnhanceUnit(d, startEn, goal, scrollStacks, useBless) {
    let en = startEn, used = 0, destroyed = false;
    let safe = d.safe || 0;
    let cap = enhanceCap(d);
    goal = Math.min(goal, cap);   
    let normalId = d.type === 'wpn' ? 'scroll_weapon' : (d.type === 'acc' ? 'scroll_acc' : 'scroll_armor');
    let blessId = d.type === 'wpn' ? 'scroll_weapon_b' : (d.type === 'arm' ? 'scroll_armor_b' : null);   
    let bless = !!(useBless && blessId && DB.items[blessId]);   
    let scrollId = bless ? blessId : normalId;
    while (en < goal) {
        let st = scrollStacks[scrollId];
        if (!st || st.cnt <= 0) break;   
        st.cnt -= 1; used += 1;
        let _oc = enhanceRollOutcome(d, en);   
        if (_oc === 'break') { destroyed = true; break; }   
        if (_oc === 'none') continue;   
        let add = bless ? blessEnhanceGain(en) : 1;   
        en = Math.min(cap, en + add);   
    }
    return { en, destroyed, used };
}

function buildQuickEnhanceHeader(type) {
    let st = quickEnh[type];
    let hdr = document.createElement('div');
    hdr.className = 'classic-list-toolbar sticky top-0 z-10 bg-slate-800 pb-2';   
    
    hdr.style.top = '-12px'; hdr.style.marginTop = '-12px'; hdr.style.paddingTop = '12px';
    if (!st.active) {
        hdr.innerHTML = `<button onclick="toggleQuickEnhance('${type}')" class="w-full btn border-blue-700 bg-blue-900/70 hover:bg-blue-800 py-1.5 text-sm font-bold text-blue-200 rounded shadow">\u26a1 \u5feb\u901f\u5f37\u5316</button>`;
        return hdr;
    }
    let eligible = _qeEligibleItems(type);
    let allSel = eligible.length > 0 && eligible.every(i => st.sel[i.uid]);
    let someSel = eligible.some(i => st.sel[i.uid]);
    let target = st.target || 6;
    let opts = '';
    for (let t = 1; t <= 12; t++) opts += `<option value="${t}" ${t === target ? 'selected' : ''}>+${t}</option>`;
    let _blessId = type === 'wpn' ? 'scroll_weapon_b' : 'scroll_armor_b';   
    let _blessCnt = (player.inv.find(i => i.id === _blessId) || {}).cnt || 0;
    hdr.innerHTML = `<div class="flex items-center gap-1 bg-slate-900/80 border border-slate-700 rounded p-1">
        <button onclick="cancelQuickEnhance('${type}')" class="btn border-slate-600 bg-slate-700 hover:bg-slate-600 px-2 py-1 text-xs font-bold text-white rounded">\u53d6\u6d88</button>
        <button onclick="runQuickEnhance('${type}')" class="btn border-blue-600 bg-blue-800 hover:bg-blue-700 px-2 py-1 text-xs font-bold text-blue-200 rounded">\u5f37\u5316</button>
        <label class="flex items-center gap-1 text-xs ${_blessCnt > 0 ? 'text-yellow-300' : 'text-slate-500'} cursor-pointer select-none whitespace-nowrap" title="\u52fe\u9078\uff1d\u4f7f\u7528\u300e\u795d\u798f\u7684\u5377\u8ef8\u300f\u5f37\u5316\uff08\u6210\u529f\u6642\u96a8\u6a5f +1~+3\uff09\uff1b\u4e0d\u52fe\uff1d\u4e00\u822c\u5377\u8ef8\uff08+1\uff09\u3002\u98fe\u54c1\u7121\u795d\u798f\u5377\uff0c\u6046\u4ee5\u4e00\u822c\u5377\u5f37\u5316\u3002"><input type="checkbox" ${st.useBless ? 'checked' : ''} onchange="quickEnh['${type}'].useBless=this.checked"> \u795d\u798f\u5377(${_blessCnt})</label>
        <select id="qe-target-${type}" onchange="quickEnh['${type}'].target=Number(this.value)" class="bg-slate-800 border border-slate-600 text-blue-200 text-xs font-bold rounded px-1 py-1 ml-auto">${opts}</select>
        <label class="flex items-center gap-1 text-xs text-slate-300 cursor-pointer select-none whitespace-nowrap"><input type="checkbox" ${allSel ? 'checked' : ''} onchange="quickEnhanceSelectAll('${type}', this.checked)"> \u5168\u9078</label>
    </div>`;
    let cb = hdr.querySelector('input[onchange*="quickEnhanceSelectAll"]'); if (cb) cb.indeterminate = someSel && !allSel;   
    return hdr;
}



function toggleQuickEnhance(type) { if (quickJunk[type] && quickJunk[type].active) { quickJunk[type].active = false; quickJunk[type].sel = {}; } let st = quickEnh[type]; st.active = true; if (st.target == null) st.target = 6; st.sel = {}; renderTabs(true); }
function cancelQuickEnhance(type) { let st = quickEnh[type]; st.active = false; st.sel = {}; renderTabs(true); }
function quickEnhanceSelectAll(type, checked) { let st = quickEnh[type]; st.sel = {}; if (checked) _qeEligibleItems(type).forEach(i => st.sel[i.uid] = true); renderTabs(true); }
function toggleQuickItem(type, uid) { let st = quickEnh[type]; if (st.sel[uid]) delete st.sel[uid]; else st.sel[uid] = true; renderTabs(true); }

function runQuickEnhance(type) {
    let st = quickEnh[type];
    let goal = Number((document.getElementById('qe-target-' + type) || {}).value) || st.target || 0;
    let entries = _qeEligibleItems(type).filter(i => st.sel[i.uid]);
    if (!entries.length) { logSys(`<span class="text-red-400 font-bold">\u5c1a\u672a\u52fe\u9078\u4efb\u4f55\u88dd\u5099\u3002</span>`); return; }

    
    let scrollStacks = {};
    ['scroll_weapon', 'scroll_armor', 'scroll_acc', 'scroll_weapon_b', 'scroll_armor_b'].forEach(sid => {   
        let it = player.inv.find(i => i.id === sid);
        scrollStacks[sid] = { cnt: it ? (it.cnt || 0) : 0 };
    });

    let reached = 0, destroyed = 0, partial = 0, skipped = 0, usedTotal = 0;
    let removeUids = new Set();
    let survivors = [];

    entries.forEach(entry => {
        let d = DB.items[entry.id];
        let cnt = entry.cnt || 1;
        removeUids.add(entry.uid);
        for (let u = 0; u < cnt; u++) {
            if ((entry.en || 0) >= Math.min(goal, enhanceCap(d))) { skipped++; survivors.push({ ...entry, cnt: 1, uid: uid() }); continue; }   
            let r = _quickEnhanceUnit(d, entry.en || 0, goal, scrollStacks, st.useBless);   
            usedTotal += r.used;
            if (r.destroyed) { destroyed++; continue; }   
            if (r.en >= goal) reached++; else partial++;  
            survivors.push({ ...entry, cnt: 1, uid: uid(), en: r.en, lock: false });
        }
    });

    
    player.inv = player.inv.filter(i => !removeUids.has(i.uid));
    ['scroll_weapon', 'scroll_armor', 'scroll_acc', 'scroll_weapon_b', 'scroll_armor_b'].forEach(sid => {   
        let it = player.inv.find(i => i.id === sid);
        if (it) { it.cnt = scrollStacks[sid].cnt; if (it.cnt <= 0) player.inv = player.inv.filter(x => x.uid !== it.uid); }
    });
    survivors.forEach(s => { let ex = player.inv.find(x => sameItemSig(x, s)); if (ex) ex.cnt = (ex.cnt || 1) + 1; else player.inv.push(s); });

    st.active = false; st.sel = {};
    let parts = [`\u6210\u529f ${reached} \u4ef6`];
    if (partial) parts.push(`\u5377\u8ef8\u4e0d\u8db3\u505c ${partial} \u4ef6`);
    if (skipped) parts.push(`\u5df2\u9054\u6a19 ${skipped} \u4ef6`);
    parts.push(`<span class="text-red-400">\u7206\u88dd ${destroyed} \u4ef6</span>`);
    logSys(`<span class="text-blue-300 font-bold">\u5feb\u901f\u5f37\u5316\u5b8c\u6210\uff08\u76ee\u6a19 +${goal}${st.useBless ? '·\u795d\u798f\u5377' : ''}\uff09\uff1a</span>${parts.join('\u3001')}\uff0c\u6d88\u8017 ${usedTotal} \u5f35${st.useBless ? '\u795d\u798f' : ''}\u5377\u8ef8\u3002`);
    calcStats();
    renderTabs(true);
    saveGame();
}







function _qjCanSelect(d, i, type) {
    if (!d || i.lock || d.noJunk) return false;   
    if (type === 'wpn') return d.type === 'wpn';
    if (type === 'arm') return d.type === 'arm' || d.type === 'acc';
    return d.type !== 'wpn' && d.type !== 'arm' && d.type !== 'acc';
}

function _qjEligibleItems(type) {
    return player.inv.filter(i => _qjCanSelect(DB.items[i.id], i, type));
}

function buildQuickHeader(type) {
    let hasEnh = (type === 'wpn' || type === 'arm');
    if (hasEnh && quickEnh[type].active) return buildQuickEnhanceHeader(type);   
    let jnk = quickJunk[type];
    if (jnk.active) _qjSync(type);   
    let hdr = document.createElement('div');
    hdr.className = 'sticky top-0 z-10 bg-slate-800 pb-2';   
    
    hdr.style.top = '-12px'; hdr.style.marginTop = '-12px'; hdr.style.paddingTop = '12px';
    if (jnk.active) {   
        let eligible = _qjEligibleItems(type);
        let allSel = eligible.length > 0 && eligible.every(i => jnk.sel[i.uid]);
        let someSel = eligible.some(i => jnk.sel[i.uid]);
        hdr.innerHTML = `<div class="flex items-center gap-1 bg-slate-900/80 border border-amber-800/60 rounded p-1">
            <button onclick="cancelQuickJunk('${type}')" class="btn border-slate-600 bg-slate-700 hover:bg-slate-600 px-2 py-1 text-xs font-bold text-white rounded">\u53d6\u6d88</button>
            <button onclick="runQuickJunk('${type}')" class="btn border-amber-600 bg-amber-800 hover:bg-amber-700 px-2 py-1 text-xs font-bold text-amber-100 rounded">\u78ba\u8a8d</button>
            <label class="flex items-center gap-1 text-xs text-slate-300 cursor-pointer select-none whitespace-nowrap ml-auto"><input type="checkbox" ${allSel ? 'checked' : ''} onchange="quickJunkSelectAll('${type}', this.checked)"> \u5168\u9078</label>
        </div>`;
        let cb = hdr.querySelector('label input'); if (cb) cb.indeterminate = someSel && !allSel;
        return hdr;
    }
    
    let btns = '';
    if (hasEnh) btns += `<button onclick="toggleQuickEnhance('${type}')" class="flex-1 btn border-blue-700 bg-blue-900/70 hover:bg-blue-800 py-1.5 text-sm font-bold text-blue-200 rounded shadow">\u26a1 \u5feb\u901f\u5f37\u5316</button>`;
    btns += `<button onclick="toggleQuickJunk('${type}')" class="flex-1 btn border-amber-700 bg-amber-900/60 hover:bg-amber-800 py-1.5 text-sm font-bold text-amber-200 rounded shadow">\ud83d\uddd1\ufe0f \u5feb\u901f\u5ee2\u54c1</button>`;
    
    if (document.body && document.body.classList.contains('m-unified')) btns += `<button onclick="openAutoSellRules()" class="flex-1 btn border-violet-600 bg-violet-950/70 hover:bg-violet-900 py-1.5 text-sm font-bold text-violet-200 rounded shadow whitespace-nowrap">\ud83d\udcb0 \u81ea\u52d5\u8ca9\u8ce3</button>`;
    hdr.innerHTML = `<div class="flex gap-1">${btns}</div>`;
    return hdr;
}

function toggleQuickJunk(type) {
    if ((type === 'wpn' || type === 'arm') && quickEnh[type].active) { quickEnh[type].active = false; quickEnh[type].sel = {}; }
    let st = quickJunk[type]; st.active = true; st.sel = {}; st.known = {};
    _qjEligibleItems(type).forEach(i => { st.known[i.uid] = true; if (i.junk) st.sel[i.uid] = true; });   
    renderTabs(true);
}


function _qjSync(type) {
    let st = quickJunk[type]; if (!st.active) return;
    if (!st.known) st.known = {};
    _qjEligibleItems(type).forEach(i => { if (!st.known[i.uid]) { st.known[i.uid] = true; if (i.junk) st.sel[i.uid] = true; } });
}
function cancelQuickJunk(type) { let st = quickJunk[type]; st.active = false; st.sel = {}; st.known = {}; renderTabs(true); }
function quickJunkSelectAll(type, checked) { let st = quickJunk[type]; st.sel = {}; if (checked) _qjEligibleItems(type).forEach(i => st.sel[i.uid] = true); renderTabs(true); }
function toggleQuickJunkItem(type, uid) { let st = quickJunk[type]; if (st.sel[uid]) delete st.sel[uid]; else st.sel[uid] = true; renderTabs(true); }

function runQuickJunk(type) {
    let st = quickJunk[type];
    _qjSync(type);   
    if (!player.junkPrefs) player.junkPrefs = {};
    let marked = 0, unmarked = 0;
    _qjEligibleItems(type).forEach(i => {
        let want = !!st.sel[i.uid];
        if (want === !!i.junk) return;   
        i.junk = want;
        if (want) { player.junkPrefs[itemSig(i)] = true; delete i._userKeep; marked++; }
        else { delete player.junkPrefs[itemSig(i)]; unmarked++; if (i._ruleJunk) { i._userKeep = true; i._ruleJunk = false; delete i.junkSince; delete i._autoSellQty; } }   
    });
    if (marked > 0) _bumpJunkSellTimer();   
    st.active = false; st.sel = {}; st.known = {};
    logSys(`<span class="text-amber-300 font-bold">\u5feb\u901f\u5ee2\u54c1\u5b8c\u6210\uff1a</span>\u6a19\u8a18 ${marked} \u4ef6\u3001\u53d6\u6d88 ${unmarked} \u4ef6\u3002`);
    renderTabs(true);
    saveGame();
}


function getSellPrice(item) {
    let d = DB.items[item.id];
    if (!d) return 0;
    let price = Math.floor((d.p || 0) * 0.3);   
    let mult = 1;
    if (getAttrAffix(item.attr)) mult *= 10;
    if (item.bless === true) mult *= 10;   
    if (item.anc)   mult *= 10;
    return price * mult;
}



function _bumpJunkSellTimer() {
    if (typeof state !== 'undefined' && state) state._junkSellAt = (state.ticks || 0) + JUNK_AUTOSELL_TICKS;
}


function toggleJunk(uid) {
    let item = player.inv.find(i => i.uid === uid);
    if (!item) return;
    let d = DB.items[item.id];
    if (!d) return;
    if (!player.junkPrefs) player.junkPrefs = {};
    if (item.lock) { item.junk = false; openModal(item, false); return; }
    if (d.noJunk) { item.junk = false; delete player.junkPrefs[itemSig(item)]; openModal(item, false); return; }   
    item.junk = !item.junk;
    
    if (item.junk) { player.junkPrefs[itemSig(item)] = true; delete item._userKeep; _bumpJunkSellTimer(); }   
    else { delete player.junkPrefs[itemSig(item)]; if (item._ruleJunk) { item._userKeep = true; item._ruleJunk = false; delete item.junkSince; delete item._autoSellQty; } }   
    openModal(item, false);
    renderTabs();
}









const INV_SORT_MODE_KEY = 'inventorySortMode';
function inventorySortMode(){ return (player && player[INV_SORT_MODE_KEY]) || 'category'; }
function inventoryDef(i){ return (i && DB.items[i.id]) || {}; }
function inventoryTypeRank(i,d){ return d.type==='wpn'?0:((d.type==='arm'||d.type==='acc'||d.doll||d.slot==='doll')?1:2); }
function weaponSortRank(i,d){
    let s=(i.id||'')+'|'+(d.n||'')+'|'+(typeof getWeaponTags==='function'?getWeaponTags(i.id).join('|'):'');
    if(/dagger|\u5315\u9996/.test(s))return 0; if(/katana|\u6b66\u58eb\u5200/.test(s))return 1;
    if(/2hsword|\u96d9\u624b\u528d/.test(s))return 3; if(/sword|\u528d/.test(s))return 2;
    if(/spear|\u77db|\u69cd/.test(s))return 4; if(/2h.*axe|giantaxe|battleaxe|\u96d9\u624b\u920d\u5668|\u96d9\u624b\u65a7/.test(s))return 6;
    if(/axe|hammer|mace|\u920d\u5668|\u65a7/.test(s))return 5; if(/bow|\u5f13/.test(s))return 7;
    if(/claw|\u92fc\u722a/.test(s))return 8; if(/dual|\u96d9\u5200/.test(s))return 9;
    if(/chain|\u9396\u93c8\u528d/.test(s))return 10; if(/wand|staff|\u6cd5\u6756/.test(s))return 11; return 90;
}
function armorSortRank(i,d){
    let s=(d.slot||'')+'|'+(i.id||'')+'|'+(d.n||'');
    if(/helm|head|\u982d\u76d4/.test(s))return 0; if(/shirt|\u5167\u8863|T\u6064/.test(s))return 1;
    if(/armor|body|\u76d4\u7532/.test(s))return 2; if(/cloak|\u6597\u7bf7/.test(s))return 3;
    if(/shield|\u76fe/.test(s))return 4; if(/glove|\u624b\u5957/.test(s))return 5;
    if(/boot|shoe|\u9577\u9774|\u9774/.test(s))return 6; if(/ear|\u8033\u74b0/.test(s))return 7;
    if(/amulet|neck|\u9805\u934a/.test(s))return 8; if(/ring|\u6212\u6307/.test(s))return 9;
    if(/belt|\u8170\u5e36/.test(s))return 10; if(d.doll||/doll|\u5a03\u5a03/.test(s))return 11; return 90;
}
function itemSortRank(i,d){
    if(d.eff==='card')return 0;
    let s=(d.type||'')+'|'+(i.id||'')+'|'+(d.n||'');
    if(/pot|potion|\u85e5\u6c34/.test(s))return 1; if(/scroll|\u5377\u8ef8/.test(s))return 2;
    if(/skillbk|\u9b54\u6cd5\u66f8|\u6cd5\u8853\u66f8|\u7cbe\u9748\u6c34\u6676|\u6280\u80fd\u66f8/.test(s))return 3;
    if(/gem|crystal|\u5bf6\u77f3|\u6c34\u6676/.test(s))return 4; if(/material|\u6750\u6599/.test(s))return 5;
    if(/quest|\u4efb\u52d9/.test(s))return 6; return 90;
}
function inventorySubRank(i,d){ let c=inventoryTypeRank(i,d); return c===0?weaponSortRank(i,d):(c===1?armorSortRank(i,d):itemSortRank(i,d)); }
function inventoryNameCmp(a,b){ return (inventoryDef(a).n||a.id||'').localeCompare(inventoryDef(b).n||b.id||'','zh-Hant'); }
function ancientSortRank(v){ return v==='primordial'?4:(v==='immortal'?3:(v==='eternal'?2:(v?1:0))); }
function attributeSortRank(v){ if(!v||(typeof getAttrAffix==='function'&&!getAttrAffix(v)))return 0; let m=String(v).match(/(\d+)/g); return 1+(m?Number(m[m.length-1]):0); }
function inventoryQualityCmp(a,b){
    if(!!a.lock!==!!b.lock)return a.lock?-1:1; if(!!a.junk!==!!b.junk)return a.junk?1:-1;
    if((b.en||0)!==(a.en||0))return (b.en||0)-(a.en||0);
    if(!!a.seteff!==!!b.seteff)return a.seteff?-1:1;
    if(a.seteff&&b.seteff){let s=String(a.seteff).localeCompare(String(b.seteff),'zh-Hant');if(s)return s;}
    let aa=ancientSortRank(a.anc),ab=ancientSortRank(b.anc);if(aa!==ab)return ab-aa;
    let xa=attributeSortRank(a.attr),xb=attributeSortRank(b.attr);if(xa!==xb)return xb-xa;
    let ba=a.bless===true?1:0,bb=b.bless===true?1:0;if(ba!==bb)return bb-ba;
    let la=inventoryDef(a).legend?1:0,lb=inventoryDef(b).legend?1:0;if(la!==lb)return lb-la;
    let ca=a.bless==='cursed'?1:0,cb=b.bless==='cursed'?1:0;if(ca!==cb)return ca-cb;
    let ta=inventoryDef(a).cardTier||0,tb=inventoryDef(b).cardTier||0;if(ta!==tb)return tb-ta;
    return inventoryNameCmp(a,b);
}
const invSortCmp=function(a,b){
    let da=inventoryDef(a),db=inventoryDef(b),mode=inventorySortMode();
    if(!!a.lock!==!!b.lock)return a.lock?-1:1; if(!!a.junk!==!!b.junk)return a.junk?1:-1;
    let ca=inventoryTypeRank(a,da),cb=inventoryTypeRank(b,db);if(ca!==cb)return ca-cb;
    let sa=inventorySubRank(a,da),sb=inventorySubRank(b,db);
    if(mode==='name'){let n=inventoryNameCmp(a,b);return n||inventoryQualityCmp(a,b);}
    if(mode==='quality'){let q=inventoryQualityCmp(a,b);return q||(sa-sb)||inventoryNameCmp(a,b);}
    if(sa!==sb)return sa-sb; return inventoryQualityCmp(a,b);
};
function setInventorySortMode(mode){
    if(!player||!['category','quality','name'].includes(mode))return;
    player[INV_SORT_MODE_KEY]=mode; player.inv.sort(invSortCmp);
    if(typeof resetCatchupGainItemIndex==='function')resetCatchupGainItemIndex();
    if(typeof saveGame==='function')saveGame(); renderTabs(true);
}
function toggleInventoryAutoSort(on){ if(!player)return;player.inventoryAutoSort=!!on;if(typeof saveGame==='function')saveGame(); }

let _autoSortAt = -99999;
function autoSortInventory() {
    if (!player || !Array.isArray(player.inv) || typeof state === 'undefined' || !state.running) return;   
    if (player.inventoryAutoSort === false) return;   
    if (state.ticks - _autoSortAt < 100) return;   
    _autoSortAt = state.ticks;
    player.inv.sort(invSortCmp);
    if (typeof resetCatchupGainItemIndex === 'function') resetCatchupGainItemIndex();
    renderTabs(true);
}

function sortInventoryNow() {
    if (!player || !Array.isArray(player.inv)) return;
    player.inv.sort(invSortCmp);
    if (typeof resetCatchupGainItemIndex === 'function') resetCatchupGainItemIndex();
    renderTabs(true);
    logSys('<span class="text-cyan-300 font-bold">\u80cc\u5305\u5df2\u91cd\u65b0\u6392\u5217\u3002</span>');
}







function autoSellJunk(manual) {   
    if (!player || !Array.isArray(player.inv)) return;
    
    
    
    if (!manual && _asBackup) return;
    if (!manual && typeof applyAutoSellRules === 'function') applyAutoSellRules();
    let _delayMs = manual ? 0 : ((typeof getAutoSellRules === 'function' ? getAutoSellRules().delaySec : 10) * 1000);
    let _now = Date.now();
    let toSell = player.inv.filter(i => {
        let d = DB.items[i.id];
        if (i.junk && !i.junkSince) i.junkSince = _now;
        return i.junk && !i.lock && d && !d.noSell && (manual || (_now - i.junkSince >= _delayMs));
    });
    if (toSell.length === 0) { if (manual) logSys('<span class="text-slate-400">\u76ee\u524d\u6c92\u6709\u6a19\u8a18\u70ba\u5ee2\u54c1\u7684\u7269\u54c1\u53ef\u8ce3\u51fa\uff08\u8acb\u5148\u5728 \u6b66\u5668\uff0f\u9632\u5177\uff0f\u9053\u5177 \u5206\u9801\u7528\u300c\ud83d\uddd1\ufe0f \u5feb\u901f\u5ee2\u54c1\u300d\u6a19\u8a18\uff09\u3002</span>'); return; }   
    let totalGold = 0, totalCount = 0;
    toSell.forEach(i => { let q = Math.min(i.cnt, i._autoSellQty || i.cnt); totalGold += getSellPrice(i) * q; totalCount += q; });
    let _grantSold = toSell.some(i => DB.items[i.id] && DB.items[i.id].grantSkills);
    
    
    let _gone = new Set();
    toSell.forEach(i => { let q = Math.min(i.cnt, i._autoSellQty || i.cnt); i.cnt -= q; delete i._autoSellQty; if (i.cnt > 0) { i.junk = false; delete i.junkSince; } else _gone.add(i.uid); });
    if (_gone.size) player.inv = player.inv.filter(i => !_gone.has(i.uid));
    player.gold += totalGold;
    logSys(`<span class="text-amber-300">${manual ? '\u4e00\u9375\u8ce3\u51fa' : '\u7cfb\u7d71\u81ea\u52d5\u8ce3\u51fa'} ${toSell.length} \u4ef6(\u5171 ${totalCount} \u500b)\u5ee2\u54c1\uff0c\u7372\u5f97 <span class="text-yellow-400 font-bold">${totalGold}</span> \u91d1\u5e63\u3002</span>`);
    renderTabs();
    updateUI();
    if(_grantSold) { calcStats(); renderSkillSelects(); }
    if(manual) saveGame();   
}








function _renderAutoSellBtn() {
    let b = document.getElementById('btn-autosell'); if (!b) return;
    let on = !player || player.autoSellOn !== false;   
    b.textContent = on ? '\u81ea\u52d5\u8ce3\u51fa' : '\u505c\u6b62\u8ce3\u51fa';
    b.style.opacity = on ? '' : '0.4';            
    b.style.filter = on ? '' : 'grayscale(0.85)';
    b.title = on ? '\u81ea\u52d5\u8ca9\u8ce3\u5df2\u958b\u555f\u3002' : '\u81ea\u52d5\u8ca9\u8ce3\u5df2\u505c\u6b62\u3002';
}


function getAutoSellRules() {
    if (!player.autoSellRules) player.autoSellRules = {
        delaySec: 60,
        protectBless: true, protectAnc: true, protectAttr: true, protectSet: true, protectLegend: true, protectOldSeries: true,
        protectRelic: true,
        protectCraftEquip: true, craftSets: 1,
        equip: { wpn: { on:false, max:0 }, arm: { on:false, max:0 }, acc: { on:false, max:0 } },
        misc: {}, overrides: {}
    };
    let r = player.autoSellRules;
    if (!r.equip) r.equip = {};
    ['wpn','arm','acc'].forEach(k => { if (!r.equip[k]) r.equip[k] = { on:false, max:0 }; });
    if (!r.misc) r.misc = {};
    if (!r.overrides) r.overrides = {};
    if (r.delaySec == null) r.delaySec = 60;
    ['protectBless','protectAnc','protectAttr','protectSet','protectLegend'].forEach(k => { if (r[k] == null) r[k] = true; });   
    if (r.protectOldSeries == null) r.protectOldSeries = true;   
    if (r.protectRelic == null) r.protectRelic = true;   
    if (r.protectCraftEquip == null) r.protectCraftEquip = true;
    if (r.craftSets == null) r.craftSets = 1;
    return r;
}


const AUTOSELL_GLOBAL_KEY = 'lineage_idle_autosell_global_v1';
function _autoSellClone(v){ return JSON.parse(JSON.stringify(v)); }
function _getGlobalAutoSellSettings(){
    try { let s=_lzGet(AUTOSELL_GLOBAL_KEY); if(!s)return null; let x=JSON.parse(s); return x&&x.enabled&&x.rules?x:null; } catch(e){ return null; }
}
function applyGlobalAutoSellSettings(){
    let x=_getGlobalAutoSellSettings();
    if(x){ player.autoSellRules=_autoSellClone(x.rules); player.autoSellOn=x.on!==false; player.autoSellGlobal=true; }
    else player.autoSellGlobal=false;
}
function _saveGlobalAutoSellSettings(enabled){
    player.autoSellGlobal=!!enabled;
    if(enabled) _lzSet(AUTOSELL_GLOBAL_KEY,JSON.stringify({enabled:true,on:player.autoSellOn!==false,rules:_autoSellClone(getAutoSellRules())}));
    else _lsRemove(AUTOSELL_GLOBAL_KEY);
}

Object.values(DB.items).forEach(d=>{if(d&&(d.doll||d.slot==='doll')){d.noSell=true;d.noJunk=true;}});

let _craftEquipNeedCache=null;
function _craftEquipNeeds(){
    if(_craftEquipNeedCache)return _craftEquipNeedCache;
    let out={};
    let add=rec=>{let mats=(rec&&((rec.req)||(rec.mats)))||[];if(rec&&rec.src)mats=mats.concat([{id:rec.src,cnt:1}]);mats.forEach(m=>{let id=m.id||m[0],n=Number(m.n||m.cnt||m[1]||0),d=DB.items[id];if(id&&n>0&&_asEquipType(d))out[id]=Math.max(out[id]||0,n);});};
    try{if(typeof CRAFT_RECIPES!=='undefined')Object.values(CRAFT_RECIPES).flat().forEach(add);}catch(e){}
    try{if(typeof DEMONKING_RECIPES!=='undefined')DEMONKING_RECIPES.forEach(add);}catch(e){}
    try{if(typeof LUMIEL_RECIPES!=='undefined')LUMIEL_RECIPES.forEach(add);}catch(e){}
    return (_craftEquipNeedCache=out);
}
function _craftReserveMap(r){let x={};if(r.protectCraftEquip){let sets=Math.max(1,Number(r.craftSets)||1);Object.entries(_craftEquipNeeds()).forEach(([id,n])=>x[id]=n*sets);}return x;}
function _asTypeLabel(t) {
    return ({pot:'\u85e5\u6c34',scroll:'\u5377\u8ef8',book:'\u9b54\u6cd5\u66f8\uff0f\u6280\u80fd\u66f8',skillbk:'\u6280\u80fd\u66f8',mat:'\u6750\u6599',gem:'\u5bf6\u77f3',etc:'\u88fd\u4f5c\u6750\u6599',misc:'\u7279\u6b8a\u9053\u5177',quest:'\u4efb\u52d9\u9053\u5177',wpn:'\u6b66\u5668',arm:'\u9632\u5177',acc:'\u98fe\u54c1'})[t] || t;
}
function _asEquipType(d) {
    if (!d) return null;
    if (d.type === 'wpn' && !d.isArrow) return 'wpn';
    if (d.type === 'arm') return 'arm';
    if (d.type === 'acc') return 'acc';
    return null;
}
function _autoSellDecision(i, ruleSnapshot, craftRemain) {   
    let r = ruleSnapshot || getAutoSellRules(), d = DB.items[i.id];
    if (!d || i.lock || d.noSell || d.noJunk) return { sell:false };
    if (i._userKeep) return { sell:false };   
    let ov = r.overrides[i.id];
    if (ov === 'keep') return { sell:false };
    if (ov === 'sell') return { sell:true, qty:i.cnt };
    
    if (r.protectOldSeries && (String(i.id).startsWith('wpn_old_') || String(i.id).startsWith('amr_old_'))) return { sell:false };
    if (r.protectRelic !== false && typeof isRelic === 'function' && isRelic(d)) return { sell:false };   
    let et = _asEquipType(d);
    if (et) {
        let protectedQty=0;   
        if(craftRemain&&craftRemain[i.id]>0){protectedQty=Math.min(Number(i.cnt)||1,craftRemain[i.id]);craftRemain[i.id]-=protectedQty;}
        let er = r.equip[et];
        if (!er || !er.on || (i.en || 0) > Number(er.max || 0)) return { sell:false };
        if ((r.protectBless && i.bless) || (r.protectAnc && i.anc) || (r.protectAttr && i.attr) || (r.protectSet && i.seteff) || (r.protectLegend && d.legend)) return { sell:false };   
        return { sell:(Number(i.cnt)||1)>protectedQty, qty:Math.max(0,(Number(i.cnt)||1)-protectedQty) };
    }
    let mr = r.misc[d.type];
    if (!mr || !mr.on) return { sell:false };
    let keep = Math.max(0, Number(mr.keep || 0));
    return { sell:i.cnt > keep, qty:Math.max(0, i.cnt - keep) };
}
function applyAutoSellRules(force) {
    if (!player || !Array.isArray(player.inv)) return;
    if(player.autoSellOn===false&&!force){player.inv.forEach(i=>{if(i._ruleJunk){i.junk=false;delete i.junkSince;delete i._autoSellQty;delete i._ruleJunk;}});return;}   
    let now = Date.now();
    let craftRemain=_craftReserveMap(getAutoSellRules());   
    player.inv.forEach(i => {
        let x = _autoSellDecision(i,null,craftRemain);
        if (x.sell) {
            if (!i.junk) i.junkSince = now;
            i.junk = true; i._autoSellQty = x.qty;
        } else if (i._ruleJunk) {
            i.junk = false; delete i.junkSince; delete i._autoSellQty;
        }
        i._ruleJunk = !!x.sell;
    });
}
let _asBackup = null;   
function openAutoSellRules() {
    let r = getAutoSellRules();
    if (!_asBackup) _asBackup = { rules: JSON.parse(JSON.stringify(r)), on: player.autoSellOn, global:!!player.autoSellGlobal };   
    let old = document.getElementById('autosell-rule-modal'); if (old) old.remove();
    let miscTypes = [...new Set(Object.values(DB.items).filter(d => d && !_asEquipType(d)).map(d => d.type).filter(Boolean))].sort();
    let ids = Object.keys(DB.items).filter(id => DB.items[id]).sort((a,b) => (DB.items[a]?.n || a).localeCompare(DB.items[b]?.n || b, 'zh-Hant'));
    let exceptionTypes = [...new Set(ids.map(id => _asEquipType(DB.items[id]) || DB.items[id].type).filter(Boolean))].sort();
    let equipRows = [['wpn','\u6b66\u5668'],['arm','\u9632\u5177'],['acc','\u98fe\u54c1']].map(([k,n]) => `<label class="as-row"><input id="as-e-${k}" type="checkbox" ${r.equip[k].on?'checked':''}> ${n}\uff0c\u5f37\u5316\u503c \u2264 <input id="as-em-${k}" type="number" min="0" max="99" value="${r.equip[k].max}"> \u81ea\u52d5\u8ca9\u8ce3</label>`).join('');
    let miscRows = miscTypes.map(t => { let x=r.misc[t]||{on:false,keep:0}; return `<label class="as-row"><input class="as-misc" data-type="${t}" type="checkbox" ${x.on?'checked':''}> ${_asTypeLabel(t)}\uff1a\u6bcf\u7a2e\u4fdd\u7559 <input class="as-keep" data-type="${t}" type="number" min="0" value="${x.keep}"> \u500b\uff0c\u591a\u9918\u8ca9\u8ce3</label>`; }).join('');
    let itemRows = ids.map(id => `<option value="${id}">${DB.items[id]?.n || id}</option>`).join('');
    let exceptionTypeRows = exceptionTypes.map(t => `<option value="${t}">${_asTypeLabel(t)}</option>`).join('');
    let rules = Object.entries(r.overrides).map(([id,v]) => `<div class="as-ex"><span>${DB.items[id]?.n || id}</span><b>${v==='keep'?'\u6c38\u9060\u4fdd\u7559':'\u6c38\u9060\u8ca9\u8ce3'}</b><button onclick="deleteAutoSellOverride('${id}')">\u522a\u9664</button></div>`).join('') || '<div class="as-muted">\u76ee\u524d\u6c92\u6709\u500b\u5225\u4f8b\u5916</div>';
    let el=document.createElement('div'); el.id='autosell-rule-modal'; el.innerHTML=`<style>
      #autosell-rule-modal{position:fixed;inset:0;background:#020617aa;z-index:10050;display:flex;align-items:center;justify-content:center;color:#e2e8f0}
      .as-box{width:min(720px,92vw);max-height:88vh;overflow:auto;background:#172033;border:2px solid #b7791f;border-radius:14px;padding:18px;box-shadow:0 18px 60px #000}
      .as-head{display:flex;justify-content:space-between;align-items:center;font-size:23px;font-weight:bold;color:#fde68a}.as-sec{background:#0f172acc;border:1px solid #475569;border-radius:10px;padding:12px;margin-top:12px}.as-title{font-weight:bold;color:#fbbf24;margin-bottom:7px}.as-row{display:block;padding:5px 0}.as-row input[type=number]{width:72px;background:#020617;border:1px solid #64748b;border-radius:5px;padding:3px;text-align:center}.as-row input[type=checkbox]{width:18px;height:18px;vertical-align:middle}.as-help,.as-muted{font-size:13px;color:#94a3b8}.as-actions{display:flex;gap:8px;margin-top:12px}.as-actions button,.as-head button,.as-ex button,.as-ex-tools button{background:#334155;border:1px solid #64748b;border-radius:6px;padding:6px 12px}.as-actions .primary{background:#92400e;border-color:#f59e0b}.as-ex{display:flex;gap:10px;align-items:center;padding:5px;border-bottom:1px solid #334155}.as-ex span{flex:1}.as-ex b{color:#fcd34d}.as-ex-tools{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}.as-ex-tools input,.as-ex-tools select,select{background:#020617;border:1px solid #64748b;padding:6px;border-radius:6px}.as-ex-tools input{min-width:180px;flex:1}.as-btnrow{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.as-quick-actions{display:inline-flex;align-items:center;gap:8px;flex:0 0 auto}.as-sell-now-btn{margin-left:0;height:38px;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;line-height:1;padding:0 12px;border:2px solid #fb923c;border-radius:7px;background:#7c2d12;color:#ffedd5;font-weight:bold;cursor:pointer;box-shadow:0 2px 7px #0008}.as-sell-now-btn:hover{filter:brightness(1.25)}.as-sort-now-btn{border-color:#22d3ee;background:#164e63;color:#cffafe}.as-override-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.as-override-actions button{padding:7px 13px;border:2px solid;border-radius:7px;font-weight:bold;cursor:pointer;box-shadow:0 2px 7px #0008;transition:filter .15s,transform .15s}.as-override-actions button:hover{filter:brightness(1.25);transform:translateY(-1px)}.as-keep-btn{color:#bbf7d0;background:#14532d;border-color:#4ade80!important}.as-sell-btn{color:#fecaca;background:#7f1d1d;border-color:#f87171!important}#as-item{width:min(100%,390px);margin-bottom:7px}
    </style><div class="as-box"><div class="as-head"><span>\u81ea\u52d5\u8ca9\u8ce3\u898f\u5247</span><button onclick="closeAutoSellRules()">Close</button></div>
      <div class="as-sec"><label class="as-row"><input id="as-on" type="checkbox" ${player.autoSellOn!==false?'checked':''}> \u555f\u7528\u81ea\u52d5\u8ca9\u8ce3</label><label class="as-row"><input id="as-global" type="checkbox" ${player.autoSellGlobal?'checked':''}> \u5957\u7528\u5168\u90e8\u5b58\u6a94\uff088 \u500b\u89d2\u8272\u5171\u7528\u6b64\u8a2d\u5b9a\uff09</label><div class="as-row as-btnrow"><span>\u7269\u54c1\u53d6\u5f97\uff0f\u7b26\u5408\u898f\u5247\u5f8c\uff0c\u7b49\u5f85</span><input id="as-delay" type="number" min="10" max="86400" value="${r.delaySec}"><span>\u79d2\u624d\u8ca9\u8ce3</span><span class="as-quick-actions"><button type="button" class="as-sell-now-btn" onclick="sellAutoSellItemsNow()">\u7acb\u5373\u8ce3\u51fa</button><button type="button" class="as-sell-now-btn as-sort-now-btn" onclick="sortInventoryNow()">\u7acb\u5373\u6392\u5217</button></span></div><div class="as-help">\u7b49\u5f85\u671f\u9593\u53ef\u53d6\u6d88\u5ee2\u54c1\u6a19\u8a18\u6216\u9396\u5b9a\u7269\u54c1\uff1b\u300c\u7acb\u5373\u8ce3\u51fa\u300d\u6703\u8df3\u904e\u7b49\u5f85\u79d2\u6578\u3002\u80cc\u5305\u6574\u7406\u65b9\u5f0f\u8207\u81ea\u52d5\u6574\u7406\u958b\u95dc\u8acb\u5728\u80cc\u5305\u5de6\u5074\u7684\u6574\u7406\u6309\u9215\u8a2d\u5b9a\uff0c\u8207\u81ea\u52d5\u8ca9\u8ce3\u4e92\u4e0d\u5f71\u97ff\u3002</div></div>
      <div class="as-sec"><div class="as-title">\u88dd\u5099\u689d\u4ef6</div>${equipRows}<label class="as-row"><input id="as-pb" type="checkbox" ${r.protectBless?'checked':''}> \u4fdd\u8b77\u795d\u798f\u88dd\u5099</label><label class="as-row"><input id="as-pa" type="checkbox" ${r.protectAnc?'checked':''}> \u4fdd\u8b77\u53e4\u4ee3\u88dd\u5099</label><label class="as-row"><input id="as-pt" type="checkbox" ${r.protectAttr?'checked':''}> \u4fdd\u8b77\u5c6c\u6027\u88dd\u5099</label><label class="as-row"><input id="as-ps" type="checkbox" ${r.protectSet?'checked':''}> \u4fdd\u8b77\u5957\u88dd\u8a5e\u7db4\u88dd\u5099</label><label class="as-row"><input id="as-pl" type="checkbox" ${r.protectLegend?'checked':''}> \u4fdd\u8b77\u50b3\u8aaa\u88dd\u5099</label><label class="as-row"><input id="as-prelic" type="checkbox" ${r.protectRelic!==false?'checked':''}> \u4fdd\u8b77\u907a\u7269</label><label class="as-row"><input id="as-pold" type="checkbox" ${r.protectOldSeries?'checked':''}> \u4fdd\u8b77\u89e3\u5c01\u5f8c\u7684\u300c\u53e4\u8001\u7684\u300d\u7cfb\u5217\u88dd\u5099</label><div class="as-help">\u89e3\u9664\u5c01\u5370\u5b8c\u6210\u5f8c\u7acb\u5373\u4fdd\u8b77\u53e4\u8001\u7684\u528d\u3001\u5de8\u528d\u3001\u5f29\u69cd\u3001\u9c57\u7532\u3001\u76ae\u76d4\u7532\u3001\u9577\u888d\u53ca\u91d1\u5c6c\u76d4\u7532\uff0c\u907f\u514d\u6210\u54c1\u5728\u53d6\u5f97\u77ac\u9593\u88ab\u898f\u5247\u6a19\u70ba\u5ee2\u54c1\u3002</div><label class="as-row"><input id="as-pcraft" type="checkbox" ${r.protectCraftEquip?'checked':''}> \u4fdd\u8b77\u88fd\u4f5c\u7d20\u6750\u88dd\u5099\uff1b\u4fdd\u7559\u53ef\u88fd\u4f5c <input id="as-craftsets" type="number" min="1" max="99" value="${r.craftSets}"> \u6b21\u7684\u6578\u91cf</label><div class="as-help">\u7cfb\u7d71\u6703\u6383\u63cf\u5168\u90e8\u88fd\u4f5c\u914d\u65b9\uff0c\u4f8b\u5982\u914d\u65b9\u9700\u8981\u300c\u6697\u6bba\u8ecd\u738b\u4e4b\u75d5 ×1\u300d\uff0c\u4fdd\u7559 1 \u6b21\u5c31\u81f3\u5c11\u7559 1 \u4ef6\uff0c\u591a\u9918\u6578\u91cf\u624d\u4f9d\u6b66\u5668\u898f\u5247\u8655\u7406\u3002</div></div>
      <div class="as-sec"><div class="as-title">\u6750\u6599\u8207\u4e00\u822c\u7269\u54c1</div>${miscRows}<div class="as-help">\u4efb\u52d9\u7269\u54c1\u3001\u4e0d\u53ef\u8ca9\u8ce3\u7269\u54c1\u8207\u7cfb\u7d71\u4fdd\u8b77\u7269\u54c1\u4e0d\u6703\u88ab\u8655\u7406\u3002</div></div>
      <div class="as-sec"><div class="as-title">\u500b\u5225\u4f8b\u5916\uff08\u5168\u904a\u6232\u7269\u54c1\uff09</div><div class="as-ex-tools"><input id="as-item-search" type="search" placeholder="\u8f38\u5165\u7269\u54c1\u540d\u7a31\u641c\u5c0b" oninput="refreshAutoSellItemOptions()"><select id="as-item-type" onchange="refreshAutoSellItemOptions()"><option value="all">\u5168\u90e8\u5206\u985e</option>${exceptionTypeRows}</select><select id="as-item-scope" onchange="refreshAutoSellItemOptions()"><option value="all">\u5168\u90e8\u7269\u54c1</option><option value="held">\u76ee\u524d\u6301\u6709</option></select></div><div class="as-override-actions"><select id="as-item">${itemRows}</select><button class="as-keep-btn" onclick="setAutoSellOverride('keep')">\u6c38\u9060\u4fdd\u7559</button><button class="as-sell-btn" onclick="setAutoSellOverride('sell')">\u6c38\u9060\u8ca9\u8ce3</button></div><div class="as-help">\u4f8b\u5916\u4f9d\u7269\u54c1\u672c\u9ad4\u5168\u5c40\u5957\u7528\uff0c\u5305\u542b\u672a\u53d6\u5f97\u7269\u54c1\u53ca\u5176\u6240\u6709\u5f37\u5316\u3001\u795d\u798f\u3001\u5c6c\u6027\u8207\u5957\u88dd\u7248\u672c\u3002</div><div id="as-overrides">${rules}</div></div>
      <div class="as-actions"><button onclick="previewAutoSellRules()">\u9810\u89bd\u7b26\u5408\u7269\u54c1</button><button class="primary" onclick="saveAutoSellRules()">\u5132\u5b58\u898f\u5247</button></div></div>`;
    document.body.appendChild(el);
}
function closeAutoSellRules(){ if(_asBackup){ player.autoSellRules=_asBackup.rules; player.autoSellOn=_asBackup.on; player.autoSellGlobal=_asBackup.global; _asBackup=null; try{_renderAutoSellBtn();}catch(e){} }   
    let e=document.getElementById('autosell-rule-modal'); if(e)e.remove(); }
function _readAutoSellForm(ruleSnapshot){   
    let r=ruleSnapshot || getAutoSellRules(); r.delaySec=Math.max(10,Number(document.getElementById('as-delay').value)||60); if(!ruleSnapshot) player.autoSellOn=document.getElementById('as-on').checked;
    ['wpn','arm','acc'].forEach(k=>{r.equip[k].on=document.getElementById('as-e-'+k).checked;r.equip[k].max=Math.max(0,Number(document.getElementById('as-em-'+k).value)||0)});
    r.protectBless=document.getElementById('as-pb').checked;r.protectAnc=document.getElementById('as-pa').checked;r.protectAttr=document.getElementById('as-pt').checked;r.protectSet=document.getElementById('as-ps').checked;r.protectLegend=document.getElementById('as-pl').checked;r.protectRelic=document.getElementById('as-prelic').checked;r.protectOldSeries=document.getElementById('as-pold').checked;r.protectCraftEquip=document.getElementById('as-pcraft').checked;r.craftSets=Math.max(1,Number(document.getElementById('as-craftsets').value)||1);if(!ruleSnapshot)player.autoSellGlobal=document.getElementById('as-global').checked;
    document.querySelectorAll('.as-misc').forEach(x=>{let t=x.dataset.type,k=document.querySelector(`.as-keep[data-type="${t}"]`);r.misc[t]={on:x.checked,keep:Math.max(0,Number(k.value)||0)}}); return r;
}
function saveAutoSellRules(){_readAutoSellForm();(player.inv||[]).forEach(i=>{delete i._userKeep;});_saveGlobalAutoSellSettings(player.autoSellGlobal);_asBackup=null;applyAutoSellRules();_renderAutoSellBtn();saveGame();renderTabs();closeAutoSellRules();logSys('<span class="text-amber-300">\u5df2\u5132\u5b58\u81ea\u52d5\u8ca9\u8ce3\u898f\u5247\uff1b\u7b26\u5408\u7684\u7269\u54c1\u6703\u5148\u9032\u5165\u9632\u5446\u7b49\u5f85\u671f\u3002</span>')}   

function sellAutoSellItemsNow(){_readAutoSellForm();_asBackup=null;applyAutoSellRules(player.autoSellOn!==false);    _renderAutoSellBtn();closeAutoSellRules();autoSellJunk(true)}   
function _autoSellPlainItemName(item) {   
    let box = document.createElement('div');
    box.innerHTML = getItemFullName(item);
    return (box.textContent || box.innerText || DB.items[item.id]?.n || item.id).trim();
}
function closeAutoSellPreview(){let e=document.getElementById('autosell-preview-modal');if(e)e.remove()}

function previewAutoSellRules(){
    let previewRules=JSON.parse(JSON.stringify(getAutoSellRules()));
    _readAutoSellForm(previewRules);
    closeAutoSellPreview();
    let previewCraftRemain=_craftReserveMap(previewRules);let a=(player.inv||[]).map(i=>({i,x:_autoSellDecision(i,previewRules,previewCraftRemain)})).filter(o=>o.x.sell);   
    let overlay=document.createElement('div');
    overlay.id='autosell-preview-modal';
    Object.assign(overlay.style,{position:'fixed',inset:'0',zIndex:'10060',display:'flex',alignItems:'center',justifyContent:'center',background:'#02061799',padding:'20px'});
    let panel=document.createElement('div');
    Object.assign(panel.style,{width:'min(620px,92vw)',maxHeight:'80vh',display:'flex',flexDirection:'column',background:'#172033',border:'2px solid #d69e2e',borderRadius:'12px',boxShadow:'0 20px 70px #000',color:'#e2e8f0'});
    let head=document.createElement('div');
    Object.assign(head.style,{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'14px 16px',borderBottom:'1px solid #475569'});
    let title=document.createElement('strong'); title.textContent='\u7b26\u5408\u81ea\u52d5\u8ca9\u8ce3\u898f\u5247\u7684\u7269\u54c1'; title.style.color='#fde68a'; title.style.fontSize='20px';
    let close=document.createElement('button'); close.textContent='Close'; close.onclick=closeAutoSellPreview;
    Object.assign(close.style,{background:'#334155',border:'1px solid #64748b',borderRadius:'6px',padding:'6px 12px',color:'#fff'});
    head.append(title,close); panel.appendChild(head);
    let body=document.createElement('div'); Object.assign(body.style,{padding:'14px 16px',overflow:'auto',lineHeight:'1.65'});
    if(!a.length){body.textContent='\u76ee\u524d\u6c92\u6709\u7b26\u5408\u898f\u5247\u7684\u7269\u54c1\u3002'}
    else {
        let summary=document.createElement('div'); summary.textContent=`\u76ee\u524d\u7b26\u5408 ${a.length} \u7a2e\u7269\u54c1\uff1a`; summary.style.marginBottom='8px'; body.appendChild(summary);
        a.forEach(o=>{let row=document.createElement('div');row.textContent=`${_autoSellPlainItemName(o.i)} × ${o.x.qty}`;row.style.padding='4px 0';row.style.borderBottom='1px solid #263449';body.appendChild(row)});
    }
    panel.appendChild(body); overlay.appendChild(panel); document.body.appendChild(overlay);
}
function refreshAutoSellItemOptions(){
    let select=document.getElementById('as-item'); if(!select)return;
    let q=(document.getElementById('as-item-search')?.value||'').trim().toLowerCase();
    let type=document.getElementById('as-item-type')?.value||'all';
    let scope=document.getElementById('as-item-scope')?.value||'all';
    let held=new Set((player.inv||[]).map(i=>i.id));
    let ids=Object.keys(DB.items).filter(id=>{let d=DB.items[id];if(!d)return false;let cat=_asEquipType(d)||d.type;if(type!=='all'&&cat!==type)return false;if(scope==='held'&&!held.has(id))return false;return !q||((d.n||id)+' '+id).toLowerCase().includes(q)}).sort((a,b)=>(DB.items[a]?.n||a).localeCompare(DB.items[b]?.n||b,'zh-Hant'));
    select.innerHTML=ids.map(id=>`<option value="${id}">${DB.items[id]?.n||id}${DB.items[id]?.noSell?'\uff08\u4e0d\u53ef\u8ca9\u8ce3\uff09':''}</option>`).join('');
    if(!ids.length)select.innerHTML='<option value="">\u6c92\u6709\u7b26\u5408\u7684\u7269\u54c1</option>';
}
function setAutoSellOverride(v){let id=document.getElementById('as-item').value;if(!id)return;_readAutoSellForm();getAutoSellRules().overrides[id]=v;openAutoSellRules()}
function deleteAutoSellOverride(id){_readAutoSellForm();delete getAutoSellRules().overrides[id];openAutoSellRules()}
function toggleLock(uid) {
    let item = player.inv.find(i => i.uid === uid);
    if (item && !(window.AfkXver && AfkXver.is(item))) {
        item.lock = !item.lock;
        if (item.lock) item.junk = false;   
        
        
        
        
        
        if (!item.gw) {
            let host = player.inv.find(i => i !== item && !i.gw && (item.lock || !i.lock) && sameItemSig(i, item));
            if (host) {
                host.cnt = (host.cnt || 1) + (item.cnt || 1);
                if (item.lock) { host.lock = true; host.junk = false; }   
                player.inv.splice(player.inv.indexOf(item), 1);
                item = host;
            }
        }
        openModal(item, false);
        renderTabs();
    }
}

function sellItem(uid, count, unitPrice) {
    let item = player.inv.find(i => i.uid === uid);
    if (!item || item.lock) return;
    if (DB.items[item.id] && DB.items[item.id].noSell && !(typeof trialDropBlocked === 'function' && trialDropBlocked(item.id))) { logSys('\u6b64\u7269\u54c1\u7121\u6cd5\u8ca9\u552e\u3002'); return; }   
    let _wasGrant = !!(DB.items[item.id] && DB.items[item.id].grantSkills);   
    
    count = Math.floor(Number(count));
    if (!(count >= 1)) return;
    unitPrice = Math.max(0, Math.floor(Number(getSellPrice(item)) || 0));
    let sellCount = Math.min(count, item.cnt);
    let totalGot = sellCount * unitPrice;
    player.gold += totalGot;
    item.cnt -= sellCount;
    logSys(`\u8ce3\u51fa\u4e86 ${sellCount} \u500b ${DB.items[item.id].n}\uff0c\u7372\u5f97 ${totalGot} \u91d1\u5e63\u3002`);
    if (item.cnt <= 0) {
        player.inv = player.inv.filter(i => i.uid !== uid);
        closeModal();
    } else {
        openModal(item, false);
    }
    renderTabs();
    updateUI();
    if(_wasGrant) { calcStats(); renderSkillSelects(); }   
}

function closeModal() { document.getElementById('item-modal').classList.add('hidden'); }
function _pvpTabEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
}
function _pvpTabMix(a, b, t) {
    t = Math.max(0, Math.min(1, Number(t) || 0));
    let pa = [parseInt(a.slice(1,3),16), parseInt(a.slice(3,5),16), parseInt(a.slice(5,7),16)];
    let pb = [parseInt(b.slice(1,3),16), parseInt(b.slice(3,5),16), parseInt(b.slice(5,7),16)];
    return '#' + pa.map((x, i) => Math.round(x + (pb[i] - x) * t).toString(16).padStart(2, '0')).join('');
}
function updatePvpButtonTone() {
    let btn = document.getElementById('btn-pvp');
    if (!btn) return;
    let align = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(player && player.alignmentValue) : Math.max(-32767, Math.min(32767, Math.round(Number(player && player.alignmentValue) || 0)));
    let kind = (typeof pvpAlignmentKind === 'function') ? pvpAlignmentKind(align) : (align >= 1000 ? 'justice' : (align <= -1000 ? 'evil' : 'neutral'));
    let bg = '#4b5563', border = '#6b7280', fg = '#f1f5f9';
    if (kind === 'justice') {
        let t = Math.max(0, Math.min(1, (align - 1000) / (32767 - 1000)));
        bg = _pvpTabMix('#1e3a8a', '#3b82f6', t);
        border = _pvpTabMix('#2563eb', '#93c5fd', t);
        fg = '#eff6ff';
    } else if (kind === 'evil') {
        let t = Math.max(0, Math.min(1, (Math.abs(align) - 1000) / (32767 - 1000)));
        bg = _pvpTabMix('#7f1d1d', '#ef4444', t);
        border = _pvpTabMix('#b91c1c', '#fecaca', t);
        fg = '#fff1f2';
    }
    let top = _pvpTabMix(bg, '#e2e8f0', 0.14);
    let shine = _pvpTabMix(bg, '#f8fafc', 0.24);
    let notch = _pvpTabMix(bg, '#020617', 0.26);
    let lower = _pvpTabMix(bg, '#f8fafc', 0.10);
    let bottom = _pvpTabMix(bg, '#020617', 0.34);
    btn.style.background = (kind === 'neutral')
        ? 'linear-gradient(135deg, #565d68 0%, #6b7280 26%, #3f4651 48%, #5a6270 72%, #313740 100%)'
        : `linear-gradient(135deg, ${top} 0%, ${shine} 26%, ${notch} 48%, ${lower} 72%, ${bottom} 100%)`;
    btn.style.color = fg;
    btn.style.borderColor = border;
    btn.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,.16), inset 0 -1px 0 rgba(0,0,0,.22), 0 1px 2px rgba(0,0,0,.35)';
}
let _socialPanelMode = 'pvp';
function setSocialPanelMode(mode) {
    _socialPanelMode = mode === 'private' ? 'private' : 'pvp';
    renderPvpTab();
}
function _socialNpcRow(rec) {
    if (!rec || !rec.n) return '';
    let align = typeof pvpClampAlignment === 'function' ? pvpClampAlignment(rec.alignmentValue) : Number(rec.alignmentValue) || 0;
    let name = typeof pvpNameHtml === 'function'
        ? pvpNameHtml(rec.n, align, 'font-bold')
        : `<span class="font-bold">${_pvpTabEsc(rec.n)}</span>`;
    let arg = encodeURIComponent(rec.n).replace(/'/g, '%27');
    let clan = rec.clanName ? `${rec.clanLeader ? '\u76df\u4e3b\u30fb' : ''}${_pvpTabEsc(rec.clanName)}` : '\u7121\u8840\u76df';
    return `<div class="bg-slate-900/80 border border-slate-700 rounded p-3 flex items-center justify-between gap-3">
        <div class="min-w-0">
            <div class="truncate">${name}${rec.clanLeader ? '<span class="ml-2 text-xs text-amber-300">\u76df\u4e3b</span>' : ''}</div>
            <div class="text-xs text-slate-500 mt-1 truncate">${_pvpTabEsc(rec.avatar || '\u7537\u6230\u58eb')}\u30fb${clan}</div>
        </div>
        <button class="btn shrink-0 px-3 py-2 text-sm font-bold bg-cyan-950 hover:bg-cyan-900 border-cyan-700 text-cyan-100" onclick="socialOpenPrivateByName('${arg}')">\u79c1\u8a0a</button>
    </div>`;
}
function _socialPrivatePanelHtml() {
    let recent = typeof socialGetRecentContacts === 'function' ? socialGetRecentContacts() : [];
    return `<div class="flex flex-col gap-3">
        <div class="bg-slate-900/80 border border-slate-700 rounded p-3">
            <div class="text-sm font-bold text-slate-200 mb-2">\u641c\u5c0b\u73a9\u5bb6 NPC</div>
            <input id="social-npc-search" type="search" maxlength="24" autocomplete="off"
                class="w-full bg-slate-950 border border-slate-600 rounded px-3 py-2 text-slate-100 outline-none focus:border-cyan-500"
                placeholder="\u8f38\u5165\u81f3\u5c11 2 \u500b\u5b57" oninput="renderSocialNpcSearch(this.value)">
            <div id="social-npc-search-results" class="flex flex-col gap-2 mt-3"></div>
        </div>
        <div class="flex items-center justify-between">
            <div class="font-bold text-cyan-200">\u6700\u8fd1\u79c1\u8a0a</div>
            <div class="text-xs text-slate-500">${recent.length} / 20</div>
        </div>
        <div class="flex flex-col gap-2">
            ${recent.map(_socialNpcRow).join('') || '<div class="text-slate-500 text-sm bg-slate-900/60 border border-slate-800 rounded p-4 text-center">\u76ee\u524d\u6c92\u6709\u79c1\u8a0a\u7d00\u9304\u3002</div>'}
        </div>
    </div>`;
}
function renderSocialNpcSearch(query) {
    let box = document.getElementById('social-npc-search-results');
    if (!box) return;
    let clean = String(query || '').trim();
    if (clean.replace(/\s+/g, '').length < 2) {
        box.innerHTML = '';
        return;
    }
    let rows = typeof socialSearchNpcCandidates === 'function' ? socialSearchNpcCandidates(clean) : [];
    box.innerHTML = rows.map(_socialNpcRow).join('') ||
        '<div class="text-slate-500 text-sm border border-slate-800 rounded p-3 text-center">\u627e\u4e0d\u5230\u7b26\u5408\u7684\u73a9\u5bb6 NPC\u3002</div>';
}
function renderPvpTab() {
    let div = document.getElementById('tab-pvp');
    if (!div || !player || !player.cls) return;
    if (typeof pvpEnsureState === 'function') pvpEnsureState();
    updatePvpButtonTone();
    let socialNav = `<div class="grid grid-cols-2 gap-2 mb-3">
        <button class="btn py-2 font-bold ${_socialPanelMode === 'pvp' ? 'bg-red-950 border-red-600 text-red-100' : 'bg-slate-900 border-slate-700 text-slate-400'}" onclick="setSocialPanelMode('pvp')">PVP</button>
        <button class="btn py-2 font-bold ${_socialPanelMode === 'private' ? 'bg-cyan-950 border-cyan-600 text-cyan-100' : 'bg-slate-900 border-slate-700 text-slate-400'}" onclick="setSocialPanelMode('private')">\u79c1\u8a0a</button>
    </div>`;
    if (_socialPanelMode === 'private') {
        div.innerHTML = socialNav + _socialPrivatePanelHtml();
        return;
    }
    let align = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(player.alignmentValue) : (Number(player.alignmentValue) || 0);
    let color = (typeof pvpAlignmentColor === 'function') ? pvpAlignmentColor(align) : '#fff';
    let label = (typeof pvpAlignmentLabel === 'function') ? pvpAlignmentLabel(align) : '\u4e2d\u7acb';
    let clanConflict = typeof npcClanEncounterProfile === 'function' ? npcClanEncounterProfile(player) : null;
    let warForced = clanConflict ? clanConflict.forcePvp : (typeof npcClanWarActive === 'function' && npcClanWarActive(player));
    if (warForced) player.pvpOn = true;
    let pvpOn = !!player.pvpOn;
    let pvpBoxCls = pvpOn ? 'bg-red-950/70 border-red-600' : 'bg-slate-900/80 border-slate-700';
    let pvpTextCls = pvpOn ? 'text-red-300' : 'text-slate-100';
    let pvpHintCls = pvpOn ? 'text-red-200' : 'text-slate-400';
    let pvpHint = '\u958b\u555f\u5f8c\uff0c\u91ce\u5916\u6230\u9b25\u6709 1% \u6a5f\u7387\u906d\u9047\u73a9\u5bb6 NPC\u3002';
    if (clanConflict && clanConflict.hasMutual) {
        pvpHint = '\u96d9\u65b9\u4e92\u5ba3\uff1a\u540c\u6a21\u5f0f\u89d2\u8272\u5f37\u5236\u958b\u555f PVP\uff0c\u91ce\u5916\u906d\u9047\u7387\u70ba 3%\uff0c\u5176\u4e2d 80% \u70ba\u4e92\u5ba3\u8840\u76df\u3002';
    } else if (clanConflict && clanConflict.hasPlayerOnly) {
        pvpHint = '\u73a9\u5bb6\u55ae\u65b9\u9762\u5ba3\u6230\uff1a\u540c\u6a21\u5f0f\u89d2\u8272\u5f37\u5236\u958b\u555f PVP\uff0c\u91ce\u5916\u906d\u9047\u7387\u7dad\u6301 1%\uff0c\u5176\u4e2d 50% \u70ba\u5ba3\u6230\u8840\u76df\u3002';
    } else if (clanConflict && clanConflict.hasNpcOnly) {
        pvpHint = 'NPC\u55ae\u65b9\u9762\u5ba3\u6230\uff1a\u5373\u4f7f\u95dc\u9589 PVP\uff0c\u91ce\u5916\u4ecd\u6709 1% \u6a5f\u7387\u906d\u9047\u8a72\u6575\u76df\u3002';
    }
    let rows = (player.pvpRevengeList || []).map((r, i) => {
        let a = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(r.alignmentValue) : (Number(r.alignmentValue) || 0);
        let n = (typeof pvpNameHtml === 'function') ? pvpNameHtml(r.n, a, 'font-bold') : `<span class="font-bold">${_pvpTabEsc(r.n)}</span>`;
        let chasing = player.trollPlayers && player.trollPlayers.some(t => t && t.n === r.n && (t.pvpRevenge || t.noExpire));
        let disabled = chasing ? 'disabled' : '';   
        let _nArg = encodeURIComponent(r.n).replace(/'/g, '%27');   
        return `<div class="bg-slate-900/80 border border-slate-700 rounded p-3 flex items-center justify-between gap-3">
            <div class="min-w-0">
                <div class="truncate">${n}</div>
                <div class="text-xs text-slate-500 mt-1">${_pvpTabEsc(r.avatar || '\u7537\u6230\u58eb')}\u30fb\u6b7b\u4ea1\u7d00\u9304 ${Math.max(1, Number(r.deaths) || 1)}${chasing ? '\u30fb\u8ffd\u6bba\u4e2d' : ''}</div>
            </div>
            <button class="btn shrink-0 px-3 py-2 text-sm font-bold ${disabled ? 'opacity-50' : 'bg-red-900 hover:bg-red-800 border-red-600 text-red-100'}" ${disabled} onclick="openPvpRevengeTauntMenu(decodeURIComponent('${_nArg}'),event)">${chasing ? '\u8ffd\u6bba\u4e2d' : '\u55c6\u4ed6'}</button>
        </div>`;
    }).join('');
    div.innerHTML = socialNav + `
        <div class="flex flex-col gap-3">
            <div class="bg-slate-900/80 border border-slate-700 rounded p-3">
                <div class="flex items-center justify-between gap-3">
                    <div>
                        <div class="text-slate-400 text-xs">\u6027\u5411\u503c</div>
                        <div class="text-lg font-bold" style="color:${color};text-shadow:0 0 8px rgba(0,0,0,.75);">${label} ${align.toLocaleString()}</div>
                    </div>
                </div>
            </div>
            <div class="${pvpBoxCls} border rounded p-3">
                <label class="flex items-center justify-between gap-3 cursor-pointer">
                    <span class="font-bold ${pvpTextCls}">\u662f\u5426\u958b\u555f PVP</span>
                    <input type="checkbox" class="w-5 h-5 accent-red-600" ${pvpOn ? 'checked' : ''} ${warForced ? 'disabled' : ''} onchange="setPvpMode(this.checked)">
                </label>
                <div class="text-xs ${pvpHintCls} mt-2">${pvpHint}</div>
            </div>
            <div class="flex items-center justify-between">
                <div class="font-bold text-amber-200">\u5fa9\u4ec7\u540d\u55ae</div>
                <div class="text-xs text-slate-500">${(player.pvpRevengeList || []).length} / 20</div>
            </div>
            ${rows || '<div class="text-slate-500 text-sm bg-slate-900/60 border border-slate-800 rounded p-4 text-center">\u76ee\u524d\u6c92\u6709\u5fa9\u4ec7\u76ee\u6a19\u3002</div>'}
        </div>`;
}
function setPvpMode(on) {
    if (typeof pvpEnsureState === 'function') pvpEnsureState();
    if (!on && typeof npcClanWarActive === 'function' && npcClanWarActive(player)) {
        player.pvpOn = true;
        renderPvpTab();
        return;
    }
    player.pvpOn = !!on;
    saveGame();
    renderPvpTab();
}
const PVP_REVENGE_TAUNT_LINES = [
    '\u525b\u525b\u90a3\u5200\u6211\u8a18\u4f4f\u4e86\uff0c\u73fe\u5728\u63db\u4f60\u6e96\u5099\u56de\u6751\u3002',
    '\u6bba\u6211\u4e00\u6b21\u5f88\u958b\u5fc3\uff1f\u7b49\u4e00\u4e0b\u770b\u4f60\u9084\u7b11\u4e0d\u7b11\u5f97\u51fa\u4f86\u3002',
    '\u5225\u6025\u8457\u88dc\u7d05\u6c34\uff0c\u6211\u5df2\u7d93\u5728\u627e\u4f60\u4e86\u3002',
    '\u4f60\u525b\u525b\u5f88\u6703\u6253\uff0c\u73fe\u5728\u63db\u6211\u5f88\u6703\u5634\u3002',
    '\u525b\u6bba\u5b8c\u5c31\u60f3\u88dd\u6c92\u4e8b\uff1f\u51fa\u4f86\u628a\u5e33\u7b97\u4e00\u7b97\u3002',
    '\u4f60\u90a3\u4e00\u4e0b\u4e0d\u662f\u5be6\u529b\uff0c\u662f\u6211\u525b\u597d\u5206\u5fc3\u3002',
    '\u5077\u5230\u4e00\u689d\u547d\u5f88\u723d\u662f\u4e0d\u662f\uff1f\u6e96\u5099\u9084\u5169\u689d\u3002',
    '\u6211\u5fa9\u6d3b\u4e0d\u662f\u70ba\u4e86\u7df4\u529f\uff0c\u662f\u70ba\u4e86\u627e\u4f60\u3002',
    '\u4f60\u525b\u525b\u4e0b\u624b\u5f88\u5feb\uff0c\u7b49\u7b49\u9003\u8dd1\u4e5f\u8a18\u5f97\u5feb\u4e00\u9ede\u3002',
    '\u8eba\u4e00\u6b21\u4e0d\u4ee3\u8868\u8f38\uff0c\u8b93\u4f60\u8eba\u56de\u53bb\u624d\u7b97\u7d50\u675f\u3002',
    '\u6211\u56de\u6751\u88dc\u5b8c\u4e86\uff0c\u63db\u4f60\u56de\u6751\u5831\u5230\u4e86\u3002',
    '\u5225\u8eb2\u4e86\uff0c\u525b\u525b\u4e0d\u662f\u5f88\u52c7\uff1f',
    '\u525b\u525b\u90a3\u5834\u7b97\u4f60\u64bf\u5230\uff0c\u4e0b\u4e00\u5834\u7b97\u6211\u8a0e\u56de\u4f86\u3002',
    '\u4f60\u6700\u597d\u7948\u79b1\u6211\u627e\u4e0d\u5230\u4f60\u3002',
    '\u6211\u4e0d\u662f\u4f86\u8a0e\u516c\u9053\uff0c\u6211\u662f\u4f86\u8a0e\u4f60\u3002',
    '\u525b\u525b\u6bba\u6211\u90a3\u9ebc\u7528\u529b\uff0c\u73fe\u5728\u5225\u88dd\u8def\u904e\u3002',
    '\u4f60\u90a3\u540d\u5b57\u6211\u5df2\u7d93\u6a19\u8a18\u4e86\uff0c\u5225\u60f3\u6df7\u5728\u4eba\u7fa4\u88e1\u3002',
    '\u4f60\u6bba\u7684\u662f\u6211\u7684\u89d2\u8272\uff0c\u4e0d\u662f\u6211\u7684\u813e\u6c23\u3002',
    '\u6211\u6b7b\u4e00\u6b21\uff0c\u4f60\u7b49\u4e00\u4e0b\u6b7b\u5230\u8a18\u5f97\u6211\u540d\u5b57\u3002',
    '\u5225\u6025\u8457\u4e0b\u7dda\uff0c\u6211\u9084\u6c92\u8b1b\u5b8c\u3002',
    '\u525b\u525b\u8b93\u4f60\u8868\u6f14\u5b8c\u4e86\uff0c\u73fe\u5728\u8f2a\u5230\u6211\u3002',
    '\u4f60\u9019\u7b46\u5e33\u6211\u5148\u5beb\u5728\u6b66\u5668\u4e0a\u3002',
    '\u4f60\u6562\u6bba\uff0c\u6211\u5c31\u6562\u8ffd\u3002',
    '\u5c11\u8eb2\u5b89\u5168\u5340\uff0c\u525b\u525b\u4e0d\u662f\u5f88\u6709\u7a2e\uff1f',
    '\u9019\u6b21\u4e0d\u6536\u88dd\uff0c\u6211\u6536\u4f60\u3002',
    '\u4f60\u525b\u525b\u6253\u5f97\u50cf\u5077\u8972\uff0c\u7b49\u7b49\u6211\u8b93\u4f60\u77e5\u9053\u4ec0\u9ebc\u53eb\u6b63\u9762\u3002',
    '\u5225\u4ee5\u70ba\u6bba\u4e00\u6b21\u5c31\u80fd\u88dd\u9ad8\u624b\u3002',
    '\u6211\u56de\u4f86\u4e86\uff0c\u4f60\u7684\u597d\u65e5\u5b50\u7d50\u675f\u4e86\u3002',
    '\u4f60\u525b\u525b\u90a3\u4e00\u4e0b\u503c\u591a\u5c11\uff1f\u6211\u7528\u6b7b\u4ea1\u7d00\u9304\u8ddf\u4f60\u7b97\u3002',
    '\u5148\u5225\u6176\u795d\uff0c\u5fa9\u4ec7\u540d\u55ae\u624d\u525b\u958b\u5f35\u3002',
    '\u525b\u525b\u8b93\u4f60\u62ff\u4e00\u9846\u982d\uff0c\u73fe\u5728\u6211\u8981\u62ff\u56de\u6574\u5834\u9762\u5b50\u3002',
    '\u4f60\u6bba\u6211\u53ef\u4ee5\uff0c\u5225\u5f8c\u6094\u6211\u958b\u59cb\u8a18\u4ec7\u3002',
    '\u525b\u525b\u90a3\u6b21\u7b97\u4f60\u904b\u6c23\u597d\uff0c\u9019\u6b21\u6211\u4e0d\u6703\u8b93\u4f60\u6709\u7b2c\u4e8c\u53e5\u53f0\u8a5e\u3002',
    '\u6211\u4e0d\u662f\u8f38\u4e0d\u8d77\uff0c\u6211\u662f\u5c08\u9580\u56de\u4f86\u8b93\u4f60\u8f38\u4e00\u6b21\u3002',
    '\u4f60\u525b\u525b\u780d\u5f97\u5f88\u723d\u5427\uff1f\u7b49\u7b49\u63db\u6211\u8b93\u4f60\u9ad4\u9a57\u3002',
    '\u5225\u6025\u8457\u63db\u5730\u5716\uff0c\u6211\u5df2\u7d93\u628a\u4f60\u540d\u5b57\u5708\u8d77\u4f86\u4e86\u3002',
    '\u4f60\u4ee5\u70ba\u6211\u5012\u4e0b\u5c31\u7d50\u675f\uff1f\u6211\u53ea\u662f\u56de\u6751\u62ff\u85e5\u6c34\u3002',
    '\u9019\u7b46\u5e33\u4e0d\u9760\u7cfb\u7d71\u8a18\uff0c\u6211\u81ea\u5df1\u8a18\u3002',
    '\u525b\u525b\u90a3\u5834\u4f60\u5148\u624b\uff0c\u4e0b\u4e00\u5834\u6211\u5148\u958b\u5634\u3002',
    '\u5225\u8eb2\u5728\u4eba\u7fa4\u5f8c\u9762\uff0c\u525b\u525b\u6bba\u4eba\u7684\u6c23\u52e2\u62ff\u51fa\u4f86\u3002',
    '\u4f60\u6562\u8b93\u6211\u8eba\uff0c\u6211\u5c31\u6562\u8b93\u4f60\u6392\u968a\u5fa9\u6d3b\u3002',
    '\u6211\u73fe\u5728\u4e0d\u662f\u627e\u602a\uff0c\u662f\u627e\u4f60\u3002',
    '\u4f60\u525b\u525b\u90a3\u5200\u5f88\u5435\uff0c\u7b49\u7b49\u6211\u8b93\u4f60\u5b89\u975c\u3002',
    '\u5225\u88dd\u6c92\u770b\u5230\uff0c\u5fa9\u4ec7\u540d\u55ae\u7b2c\u4e00\u500b\u5c31\u662f\u4f60\u3002',
    '\u6211\u56de\u4f86\u4e0d\u662f\u70ba\u4e86\u5831\u4ec7\u800c\u5df2\uff0c\u662f\u70ba\u4e86\u8b93\u4f60\u77e5\u9053\u5225\u4e82\u6bba\u3002',
    '\u4f60\u525b\u525b\u6bba\u5f97\u5f88\u6f02\u4eae\uff0c\u7b49\u7b49\u6b7b\u5f97\u4e5f\u8981\u6f02\u4eae\u4e00\u9ede\u3002',
    '\u9019\u6b21\u4e0d\u7528\u558a\u50f9\uff0c\u6211\u76f4\u63a5\u6536\u4f60\u7684\u4eba\u982d\u3002',
    '\u525b\u525b\u90a3\u4e00\u4e0b\u6211\u8a8d\u4e86\uff0c\u63a5\u4e0b\u4f86\u4f60\u4e5f\u8981\u8a8d\u3002',
    '\u4f60\u5148\u5225\u8dd1\uff0c\u8b93\u6211\u770b\u770b\u4f60\u525b\u525b\u90a3\u80a1\u52c7\u6c23\u9084\u5269\u591a\u5c11\u3002',
    '\u6bba\u5b8c\u4eba\u5c31\u60f3\u7576\u8def\u4eba\uff1f\u540d\u5b57\u90fd\u7d05\u5230\u6211\u773c\u88e1\u4e86\u3002'
];
let _pvpRevengeTauntMenu = null, _pvpRevengeTauntMenuHandler = null, _pvpRevengeTauntChoiceState = null;
function _pvpRevengeTauntArg(name) {
    return encodeURIComponent(String(name || '')).replace(/'/g, '%27');
}
function _pvpRevengeTauntPickThree() {
    let pool = PVP_REVENGE_TAUNT_LINES.slice();
    for (let i = pool.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    return pool.slice(0, 3);
}
function _closePvpRevengeTauntMenu() {
    if (_pvpRevengeTauntMenu && _pvpRevengeTauntMenu.parentNode) _pvpRevengeTauntMenu.parentNode.removeChild(_pvpRevengeTauntMenu);
    _pvpRevengeTauntMenu = null;
    _pvpRevengeTauntChoiceState = null;
    if (_pvpRevengeTauntMenuHandler) {
        try { document.removeEventListener('click', _pvpRevengeTauntMenuHandler); } catch (e) {}
        _pvpRevengeTauntMenuHandler = null;
    }
}
function _mountPvpRevengeTauntMenu(menu, ev) {
    document.body.appendChild(menu);
    let x = ev && Number.isFinite(ev.clientX) ? ev.clientX : Math.round(window.innerWidth / 2);
    let y = ev && Number.isFinite(ev.clientY) ? ev.clientY : Math.round(window.innerHeight / 2);
    let rect = menu.getBoundingClientRect();
    menu.style.left = Math.max(8, Math.min(x, window.innerWidth - rect.width - 8)) + 'px';
    menu.style.top = Math.max(8, Math.min(y + 8, window.innerHeight - rect.height - 8)) + 'px';
    _pvpRevengeTauntMenu = menu;
    setTimeout(() => {
        if (_pvpRevengeTauntMenu !== menu) return;
        _pvpRevengeTauntMenuHandler = e => {
            if (!_pvpRevengeTauntMenu || !_pvpRevengeTauntMenu.contains(e.target)) _closePvpRevengeTauntMenu();
        };
        document.addEventListener('click', _pvpRevengeTauntMenuHandler);
    }, 0);
}
function openPvpRevengeTauntMenu(i, ev) {
    if (ev) {
        ev.preventDefault();
        ev.stopPropagation();
    }
    if (typeof pvpEnsureState === 'function') pvpEnsureState();
    _closePvpRevengeTauntMenu();
    let list = player.pvpRevengeList || [];
    let r = (typeof i === 'string') ? list.find(x => x && x.n === i) : list[i];
    if (!r) return;
    if (player.trollPlayers && player.trollPlayers.some(t => t && t.n === r.n && (t.pvpRevenge || t.noExpire))) { renderPvpTab(); return; }
    let a = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(r.alignmentValue) : (Number(r.alignmentValue) || 0);
    let nameHtml = (typeof pvpNameHtml === 'function') ? pvpNameHtml(r.n, a, 'font-bold') : `<span class="font-bold">${_pvpTabEsc(r.n)}</span>`;
    let choices = _pvpRevengeTauntPickThree();
    _pvpRevengeTauntChoiceState = { name: r.n, choices: choices, createdAt: Date.now() };
    let arg = _pvpRevengeTauntArg(r.n);
    let esc = (typeof _trollEncounterEsc === 'function') ? _trollEncounterEsc : _pvpTabEsc;
    let menu = document.createElement('div');
    menu.id = 'pvp-revenge-taunt-menu';
    menu.className = 'pvp-kill-whisper-menu';
    menu.innerHTML =
        `<div class="pvp-kill-whisper-heading">\u9078\u4e00\u53e5\u55c6 ${nameHtml}</div>` +
        choices.map((line, index) =>
            `<button type="button" onclick="pvpRevenge(decodeURIComponent('${arg}'),${index})">${esc(line)}</button>`
        ).join('');
    _mountPvpRevengeTauntMenu(menu, ev);
}
function pvpRevenge(i, choiceIndex) {
    if (typeof pvpEnsureState === 'function') pvpEnsureState();
    let list = player.pvpRevengeList || [];
    let r = (typeof i === 'string') ? list.find(x => x && x.n === i) : list[i];   
    if (!r) return;
    if (player.trollPlayers && player.trollPlayers.some(t => t && t.n === r.n && (t.pvpRevenge || t.noExpire))) { renderPvpTab(); return; }   
    let active = _pvpRevengeTauntChoiceState;
    let line = active && active.name === r.n && Date.now() - active.createdAt < 5 * 60 * 1000
        ? active.choices[Math.max(0, Math.floor(Number(choiceIndex) || 0))]
        : _pvpRevengeTauntPickThree()[0];
    _closePvpRevengeTauntMenu();
    if (typeof pvpMarkForChase === 'function') pvpMarkForChase(r);
    let a = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(r.alignmentValue) : (Number(r.alignmentValue) || 0);
    let nameHtml = (typeof pvpNameHtml === 'function') ? pvpNameHtml(r.n, a, 'font-bold') : `<span class="font-bold">${_pvpTabEsc(r.n)}</span>`;
    let esc = (typeof _trollEncounterEsc === 'function') ? _trollEncounterEsc : _pvpTabEsc;
    if (typeof logSys === 'function') {
        logSys(`<span class="wander-chat-out"><span class="wander-chat-arrow">-&gt;</span> <span class="wander-chat-target">[${nameHtml}]</span> ${esc(line)}</span>`);
        let replies = (typeof PVP_KILL_WHISPER_REVENGE_REPLIES !== 'undefined') ? PVP_KILL_WHISPER_REVENGE_REPLIES : [];
        let reply = (replies.length && typeof _trollEncounterPick === 'function') ? _trollEncounterPick(replies) : '\u4f86\u554a\uff0c\u8ab0\u6015\u8ab0\u3002';
        logSys(`<span class="wander-chat-in"><span class="wander-chat-speaker">[${nameHtml}]</span> ${esc(reply)}</span>`);
    }
    logSys(`<span class="text-red-300 font-bold">\u4f60\u5c0d ${_pvpTabEsc(r.n)} \u55c6\u8072\uff0c\u5c0d\u65b9\u518d\u6b21\u958b\u59cb\u8ffd\u6bba\u4f60\u3002</span>`);
    saveGame();
    updateUI();
    renderPvpTab();
}
function switchTab(t, btn) {
    Array.from(btn.parentElement.children).forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    ['stats', 'equip', 'weapons', 'skill', 'armors', 'items', 'audit', 'pvp', 'clan', 'automation', 'wallet'].forEach(id => { let _e = document.getElementById(`tab-${id}`); if(_e) _e.classList.add('hidden'); });   
    document.getElementById(`tab-${t}`).classList.remove('hidden');
    if(typeof setEquipmentPanelEmbedded === 'function') setEquipmentPanelEmbedded(t === 'equip');
    if(t === 'audit' && typeof renderAuditTab === 'function') renderAuditTab();
    if(t === 'pvp' && typeof renderPvpTab === 'function') renderPvpTab();
    if(t === 'clan' && typeof renderClanTab === 'function') renderClanTab();
    if(t === 'automation' && typeof syncNpcLanguageSetting === 'function') syncNpcLanguageSetting();
    if(t === 'wallet' && window.__afkWallet) window.__afkWallet.render();   
}


let _squadSigTeam = '';      
let _squadSigSkill = '';     
let _squadTab = 'team';      
let _autoCollapseInit = false;   


function _allySkillOptions(ally, kind, cur) {
    let opts = '<option value="">\u7121</option>';
    let skills = (ally && ally.skills) ? ally.skills : [];
    let sorted = [...skills].filter(s => DB.skills[s] && !DB.skills[s].procOnly).sort((a, b) => (DB.skills[a].tier || 0) - (DB.skills[b].tier || 0));
    sorted.forEach(sid => {
        let sk = DB.skills[sid];
        
        
        
        if (typeof allySkillElementOk === 'function' && !allySkillElementOk(ally, sid)) return;
        let match = (kind === 'atk')
            ? (sk.type === 'atk' && !sk.healSlot)
            : (kind === 'convert')
            ? (sk.type === 'convert' || sid === 'sk_illu_cube_harmony')   
            : ((sk.type === 'heal' && !sk.autoBuff && !['sk_antidote', 'sk_holy_light', 'sk_cancel'].includes(sid)) || (sk.type === 'atk' && sk.healSlot));
        if (!match) return;
        opts += `<option value="${sid}"${cur === sid ? ' selected' : ''}>${sk.n}</option>`;
    });
    return opts;
}


function _allyAutoBuffChips(a) {
    let list = (typeof allyAutoCastableSkills === 'function') ? allyAutoCastableSkills(a) : [];
    if (!list.length) return '';
    let s = a._slot;
    let chips = list.map(it => {
        let on = (typeof _mercAutoOn === 'function') ? _mercAutoOn(a, it.sid) : false;
        let name = (it.sid === 'sk_zombie' && a.eq && a.eq.shield && equipmentBaseId(a.eq.shield) === 'relic_necro_book') ? '\u9ab7\u9acf\u5fa9\u751f' : it.n;
        return `<label class="flex items-center gap-0.5 px-1 rounded border cursor-pointer" style="border-color:${on ? '#0891b2' : '#475569'};background:${on ? 'rgba(8,145,178,0.18)' : 'rgba(15,23,42,0.4)'};" title="\u81ea\u52d5\u7dad\u6301 ${name}\uff08${it.cat}\uff09"><input type="checkbox" ${on ? 'checked' : ''} onchange="setAllyAutoBuff('${s}','${it.sid}',this.checked)" style="width:11px;height:11px;margin:0;"><span style="color:${on ? '#67e8f9' : '#94a3b8'};">${name}</span></label>`;
    }).join('');
    return `<div class="flex flex-col gap-0.5" style="margin-top:1px;"><span class="text-cyan-400 font-bold" style="font-size:10px;">\u81ea\u52d5\u7dad\u6301\uff08\u589e\u76ca\uff0f\u53ec\u559a\uff0f\u56de\u5fa9\uff0f\u6de8\u5316\uff09</span><div class="flex flex-wrap gap-1" style="font-size:10px;line-height:1.4;">${chips}</div></div>`;
}

function renderSquadPanel() {
    
    
    if (window.GiranPanels?.nativeSquadHidden()) return;
    
    
    
    if (typeof catchupActive === 'function' && catchupActive()) return;
    let panel = document.getElementById('squad-panel');
    if (!panel) return;
    if (!_autoCollapseInit) { _autoCollapseInit = true; }   
    let allies = (player && player.allies) ? player.allies.filter(Boolean) : [];
    let _pets = (typeof petsOutList === 'function' && player && player.cls) ? petsOutList() : [];   
    let _summons = (typeof summonV2List === 'function' && player && player.cls) ? summonV2List().filter(s => s && !s._downed && (s.hp || 0) > 0) : [];
    if (typeof necroSkeletonList === 'function' && player && player.cls) _summons = _summons.concat(necroSkeletonList().filter(s => s && !s._downed && (s.hp || 0) > 0));
    let _summonSk = (typeof summonV2ActiveSk === 'function') ? summonV2ActiveSk() : '';
    let _summonVisible = _summons.length > 0 || !!(player && player._summonV2On && _summonSk && typeof summonV2Knows === 'function' && summonV2Knows(_summonSk));
    let _guards = (typeof guardV2List === 'function' && player && player.cls) ? guardV2List() : [];   
    if (!allies.length && !_pets.length && !_summonVisible && !_guards.length) { panel.style.display = 'none'; _squadSigTeam = ''; _squadSigSkill = ''; return; }
    panel.style.display = '';
    let _sigAllies = allies.map(a => a._slot + ':' + (a._allyName || '') + ':' + (a._downed ? 'D' : '') + ':' + (a.lv || 1)).join('|');
    let sigTeam = _sigAllies + '|lineup:' + GiranPartyView.limit + '/' + GiranPartyView.combatLimit
        + '||P:' + _pets.map(p => p.uid + ':' + p.lv + ':' + (p._downed ? 'D' : '') + ':' + Math.round(p.hp / Math.max(1, p.mhp) * 20) + ':' + Math.round(p.mp / Math.max(1, p.mmp) * 20) + ':' + Math.round((p.exp || 0) / Math.max(1, petExpReq(p.lv)) * 20) + ':' + (p.potPct || 0) + ':' + Math.ceil((p._reviveCd || 0) / 10)).join('|')
        + '||S:' + ((typeof summonTeamSignature === 'function') ? summonTeamSignature() : '')   
        + '||G:' + ((typeof guardTeamSignature === 'function') ? guardTeamSignature() : '');   
    let sigSkill = _sigAllies + '||E:' + allies.map(a => a.elfEle || '').join(',');   
    
    
    
    if (!window._squadTypeHook) {
        window._squadTypeHook = true;
        ['focusin', 'input', 'keydown', 'pointerdown'].forEach(ev => document.addEventListener(ev, e => { let t = e.target; if (t && t.tagName === 'INPUT' && t.closest && t.closest('#squad-tab-team')) window._squadTypingAt = Date.now(); }, true));
    }
    { let _ae = document.activeElement; if (_ae && _ae.tagName === 'INPUT' && _ae.closest && _ae.closest('#squad-tab-team') && Date.now() - (window._squadTypingAt || 0) < 6000) return; }
    let _squadRebuilt = false;
    if (sigTeam !== _squadSigTeam) {
        _squadSigTeam = sigTeam;
        document.getElementById('squad-tab-team').innerHTML = allies.map((a, i) => {
            let s = a._slot;
            const rank = i + 2;
            const place = rank > GiranPartyView.combatLimit ? '\uff08\u5f8c\u5099\uff09' : rank > GiranPartyView.limit ? '\uff08\u53c3\u6230\uff09' : '';
            if (a._downed) {   
                return `<div data-squad-slot="${s}" class="bg-slate-900/70 border border-red-900 rounded p-2 flex items-center justify-between gap-2" style="opacity:0.85;">
                    <div class="text-sm"><span class="font-bold text-slate-400">${a._allyName}${place}</span> <span class="text-slate-600 text-xs">Lv.${a.lv || 1}</span> <span class="text-red-400 font-bold">\u3010\u5012\u5730\u3011</span></div>
                    <div class="flex items-center gap-1 shrink-0">
                        <button type="button" data-member-buffs="${s}">\u67e5\u770b\u968a\u54e1</button>
                        <button id="squad-rez-${s}" class="py-1 px-2 text-xs font-bold rounded border whitespace-nowrap" style="background:#1e3a8a;border-color:#3b82f6;color:#bfdbfe;" onclick="reviveMercenary('${s}','rez')">\u8fd4\u751f\u8853</button>
                        <span id="squad-revive-${s}" class="py-1 px-2 text-xs font-bold rounded border whitespace-nowrap" style="background:#3f1d1d;border-color:#7f1d1d;color:#fca5a5;cursor:default;" title="\u5012\u5730 15 \u79d2\u5f8c\uff0c\u82e5\u8eab\u4e0a\u6709\u5fa9\u6d3b\u5377\u8ef8\u5c07\u81ea\u52d5\u4f7f\u7528\u3002">\u5377\u8ef8</span>
                    </div>
                </div>`;
            }
            return `<div data-squad-slot="${s}" class="bg-slate-800/60 border border-slate-600 rounded p-2 flex flex-col gap-1 ally-compact-card">
                <div class="ally-compact-head text-sm">
                    <span class="font-bold text-amber-200 ally-compact-name">${a._allyName}${place}</span>
                    <button type="button" class="ga-member-link" data-member-buffs="${s}">\u67e5\u770b\u968a\u54e1</button>
                    <span class="text-slate-400 text-xs whitespace-nowrap">Lv.${a.lv || 1}</span>
                    <div class="bar-bg ally-exp-bar"><div id="squad-exp-${s}" class="bar-fill bg-yellow-500" style="width:0%"></div><div id="squad-exp-txt-${s}" class="bar-text text-white">0%</div></div>
                </div>
                <div id="squad-status-${s}" class="text-xs" style="color:#fca5a5;line-height:1.2;"></div>
                <div class="compact-dual-vitals">
                    <div class="bar-bg compact-team-bar" title="HP"><div id="squad-hp-${s}" class="bar-fill bg-red-600" style="width:100%"></div><div id="squad-hp-txt-${s}" class="bar-text text-white">0/0</div></div>
                    <div class="bar-bg compact-team-bar" title="MP"><div id="squad-mp-${s}" class="bar-fill bg-blue-600" style="width:100%"></div><div id="squad-mp-txt-${s}" class="bar-text text-white">0/0</div></div>
                </div>
            </div>`;
        }).join('')
            + ((typeof renderPetTeamHTML === 'function') ? renderPetTeamHTML() : '')
            + ((typeof renderSummonTeamHTML === 'function') ? renderSummonTeamHTML() : '')
            + ((typeof renderMercSummonTeamHTML === 'function') ? renderMercSummonTeamHTML() : '')
            + ((typeof renderGuardTeamHTML === 'function') ? renderGuardTeamHTML() : '');   
        _squadRebuilt = true;
    }
    if (sigSkill !== _squadSigSkill) {
        _squadSigSkill = sigSkill;
        const potionButton=allies.length?'<button type="button" id="giran-squad-potions" class="py-1 px-2 text-sm rounded border" onclick="applySquadPotionThreshold()">\u5c07\u968a\u9577\u559d\u6c34\u9580\u6abb\u5957\u7528\u81f3\u5168\u968a</button>':'';
        document.getElementById('squad-tab-skill').innerHTML = potionButton + allies.map(a => {
            let s = a._slot;
            let hpPct = (a._healHpPct != null) ? a._healHpPct : 70;
            let potPct = (a._potHpPct != null) ? a._potHpPct : ((a._hpSafePct != null) ? a._hpSafePct : 0);
            let skillPct = (a._hpSkillPct != null) ? a._hpSkillPct : ((a._hpSafePct != null) ? a._hpSafePct : 0);
            let mpPct = (a._castMpPct != null) ? a._castMpPct : 0;   
            return `<div class="bg-slate-800/60 border border-slate-600 rounded p-2 flex flex-col gap-1">
                <div class="text-sm font-bold text-amber-200">${a._allyName} <span class="text-slate-500 text-xs">Lv.${a.lv || 1}</span></div>
                <div class="flex items-center gap-1 text-xs"><span class="text-cyan-400 font-bold shrink-0" style="width:3rem;">\u653b\u64ca\u6280\u80fd</span><select class="flex-1 min-w-0 bg-slate-900 border border-slate-600 text-cyan-300 px-1 py-1 rounded text-xs outline-none" onchange="setAllyAtkSkill('${s}', this.value)">${_allySkillOptions(a, 'atk', a._atkSkill || '')}</select><span class="shrink-0 flex items-center text-blue-300 whitespace-nowrap" title="MP\uff05 \u9ad8\u65bc\u6b64\u503c\u624d\u65bd\u653e\u653b\u64ca\u6280\uff080 = \u4e0d\u9650\uff09\u3002">MP&gt;<input type="number" inputmode="numeric" aria-label="\u653b\u64ca\u6280\u80fd MP \u9580\u6abb" min="0" max="100" value="${mpPct}" class="w-10 bg-slate-900 border border-blue-700 text-center text-white rounded" onchange="setAllyCastMp('${s}', this.value)">%</span></div>
                <div class="flex items-center gap-1 text-xs"><span class="text-green-400 font-bold shrink-0" style="width:3rem;">\u6cbb\u7652\u9b54\u6cd5</span><select class="flex-1 min-w-0 bg-slate-900 border border-slate-600 text-green-300 px-1 py-1 rounded text-xs outline-none" onchange="setAllyHealSkill('${s}', this.value)">${_allySkillOptions(a, 'heal', a._healSkill || '')}</select><span class="shrink-0 flex items-center text-green-300 whitespace-nowrap" title="HP\uff05 \u4f4e\u65bc\u6b64\u503c\u624d\u65bd\u653e\u6cbb\u7652\u3002">HP&lt;<input type="number" inputmode="numeric" aria-label="\u6cbb\u7642\u9b54\u6cd5 HP \u9580\u6abb" min="0" max="100" value="${hpPct}" class="w-10 bg-slate-900 border border-green-700 text-center text-white rounded" onchange="setAllyHealHp('${s}', this.value)">%</span></div>
                <div class="flex items-center gap-1 text-xs"><span class="text-purple-400 font-bold shrink-0" style="width:3rem;">\u8f49\u63db\u6280\u80fd</span><select class="flex-1 min-w-0 bg-slate-900 border border-slate-600 text-purple-300 px-1 py-1 rounded text-xs outline-none" onchange="setAllyConvertSkill('${s}', this.value)">${_allySkillOptions(a, 'convert', a._convertSkill || '')}</select></div>
                <div class="giran-hp-thresholds flex items-stretch gap-1 text-xs">
                    <span class="flex-1 flex items-center justify-center gap-0.5 text-amber-400 bg-slate-900/40 border border-amber-800 rounded py-0.5" title="\u4f4e\u65bc\u6b64\uff05\u6642\uff0c\u559d\u968a\u9577\u8a2d\u5b9a\u7684\u85e5\u6c34\u56de\u8840\u30020 = \u95dc\u9589\u3002">HP&lt;<input type="number" inputmode="numeric" aria-label="\u559d\u6c34 HP \u9580\u6abb" min="0" max="100" value="${potPct}" class="w-10 bg-slate-900 border border-amber-700 text-center text-white rounded" onchange="setAllyPotHp('${s}', this.value)">%\u559d\u6c34</span>
                    <span class="flex-1 flex items-center justify-center gap-0.5 text-rose-400 bg-slate-900/40 border border-rose-800 rounded py-0.5" title="\u4f4e\u65bc\u6b64\uff05\u6642\uff0c\u66ab\u505c\u65bd\u653e\u6d88\u8017 HP \u7684\u6280\u80fd\uff08\u9f8d\u9a0e\u58eb HP \u6280\uff0f\u8f49\u63db\u6280\u80fd\uff0f\u7acb\u65b9\u548c\u8ae7\uff09\uff0c\u9000\u56de\u666e\u653b\u30020 = \u95dc\u9589\u3002">HP&lt;<input type="number" inputmode="numeric" aria-label="\u505c\u6280 HP \u9580\u6abb" min="0" max="100" value="${skillPct}" class="w-10 bg-slate-900 border border-rose-700 text-center text-white rounded" onchange="setAllyHpSkill('${s}', this.value)">%\u505c\u6280</span>
                </div>
                ${_allyAutoBuffChips(a)}
            </div>`;
        }).join('');
        _squadRebuilt = true;
    }
    if (_squadRebuilt) switchSquadTab(_squadTab);   
    _squadLiveBars();
    
    allies.forEach(a => {
        let s = a._slot, el;
        if (a._downed) {   
            let rb = document.getElementById('squad-rez-' + s);
            if (rb) {
                let learned = !!(player.skills && player.skills.includes('sk_resurrection'));
                let rk = DB.skills.sk_resurrection;
                let cost = rk ? player.d.getMpCost(rk.mp, rk.tier) : Infinity;
                let ok = learned && !player.dead && (player.mp || 0) >= cost;
                rb.style.display = learned ? '' : 'none';   
                rb.style.opacity = ok ? '1' : '0.45';
                rb.title = !learned ? '\u5c1a\u672a\u5b78\u6703\u8fd4\u751f\u8853' : (player.dead ? '\u4f60\u5df2\u6b7b\u4ea1' : ((player.mp || 0) >= cost ? ('\u7acb\u5373\u5fa9\u6d3b\uff08\u6d88\u8017 ' + cost + ' MP·\u7121\u51b7\u537b\uff09') : ('MP \u4e0d\u8db3\uff08\u9700 ' + cost + '\uff09')));
            }
            let b = document.getElementById('squad-revive-' + s);
            if (b) {   
                let cd = a._reviveCd || 0;
                if (cd > 0) { b.textContent = '\u81ea\u52d5 ' + Math.ceil(cd / 10) + 's'; b.style.opacity = '0.7'; b.title = '\u5012\u5730 15 \u79d2\u5f8c\uff0c\u82e5\u8eab\u4e0a\u6709\u5fa9\u6d3b\u5377\u8ef8\u5c07\u81ea\u52d5\u4f7f\u7528\uff08\u8fd4\u751f\u8853\u53ef\u624b\u52d5\u7acb\u5373\u5fa9\u6d3b\uff09\u3002'; }
                else { let sc = player.inv && player.inv.find(i => i.id === 'scroll_revive'); let n = sc ? (sc.cnt || 0) : 0; b.textContent = n > 0 ? ('\u5377\u8ef8×' + n) : '\u7121\u5377\u8ef8'; b.style.opacity = n > 0 ? '1' : '0.6'; b.title = n > 0 ? '\u51b7\u537b\u7d50\u675f\uff0c\u5c07\u81ea\u52d5\u4f7f\u7528\u5fa9\u6d3b\u5377\u8ef8\u5fa9\u6d3b\u3002' : '\u8eab\u4e0a\u7121\u5fa9\u6d3b\u5377\u8ef8\uff1b\u88dc\u5145\u5f8c\u5c07\u81ea\u52d5\u5fa9\u6d3b\uff08\u6216\u7528\u8fd4\u751f\u8853\u7acb\u5373\u5fa9\u6d3b\uff09\u3002'; }
            }
            return;   
        }
        if ((el = document.getElementById('squad-hp-' + s))) {
            let mhp = Math.max(1, Math.floor(a.mhp || 1)), cur = Math.max(0, Math.floor(a.curHp || 0));
            let w = Math.max(0, (cur / mhp) * 100) + '%'; if (el.style.width !== w) el.style.width = w;
            let t = document.getElementById('squad-hp-txt-' + s), tv = cur + '/' + mhp; if (t && t.textContent !== tv) t.textContent = tv;
        }
        if ((el = document.getElementById('squad-mp-' + s))) {
            let mmp = Math.max(1, Math.floor(a.mmp || 1)), cur = Math.max(0, Math.floor(a.mp || 0));
            let w = Math.max(0, (cur / mmp) * 100) + '%'; if (el.style.width !== w) el.style.width = w;
            let t = document.getElementById('squad-mp-txt-' + s), tv = cur + '/' + mmp; if (t && t.textContent !== tv) t.textContent = tv;
        }
        if ((el = document.getElementById('squad-exp-' + s))) {
            let req = (typeof getExpReq === 'function') ? getExpReq(a.lv || 1) : 0;
            let pct = (req > 0 && isFinite(req)) ? ((a.exp || 0) / req) * 100 : 0;
            let w = Math.min(100, Math.max(0, pct)) + '%'; if (el.style.width !== w) el.style.width = w;
            let t = document.getElementById('squad-exp-txt-' + s), tv = pct >= 100 ? '\u6eff' : pct.toFixed(1) + '%'; if (t && t.textContent !== tv) t.textContent = tv;   
        }
        if ((el = document.getElementById('squad-status-' + s))) {   
            let _ss = a.statuses || {}, _out = [];
            [['stun', '\u6688\u7729'], ['freeze', '\u51b0\u51cd'], ['stone', '\u77f3\u5316'], ['paralyze', '\u9ebb\u75fa'], ['sleep', '\u6c89\u7761'], ['silence', '\u6c89\u9ed8'], ['magicseal', '\u9b54\u5c01'], ['poison', '\u4e2d\u6bd2'], ['burn', '\u707c\u71d2'], ['scald', '\u71d9\u50b7'], ['bleed', '\u51fa\u8840'], ['slowAtk', '\u7de9\u901f'], ['weaken', '\u5f31\u5316'], ['disease', '\u75be\u75c5'], ['blind', '\u76ee\u76f2'], ['potionFrost', '\u85e5\u6c34\u971c\u5316'], ['foulWater', '\u6c59\u6fc1\u4e4b\u6c34']].forEach(p => { if ((_ss[p[0]] || 0) > 0) _out.push(p[1]); });   
            el.textContent = _out.length ? ('\u26a0 ' + _out.join('·')) : '';
        }
    });
}


function _squadLiveBars() {
    try {
        const box = document.getElementById('squad-tab-team');
        if (!box || !box.firstChild || typeof player === 'undefined' || !player || !player.cls) return;
        const bars = box.querySelectorAll('[data-live-hp]');
        const timeEl = box.querySelector('[data-live-sumtime]');
        if (!bars.length && !timeEl) return;
        const byUid = new Map();
        const add = s => { if (s && s.uid != null) byUid.set(String(s.uid), s); };
        try { if (typeof summonV2List === 'function') summonV2List().forEach(add); } catch (e) {}
        try { if (typeof necroSkeletonList === 'function') necroSkeletonList().forEach(add); } catch (e) {}
        try { if (typeof mercSummonList === 'function') mercSummonList().forEach(add); } catch (e) {}
        try { (player.allies || []).forEach(a => { if (a && a.summon) add(a.summon); }); } catch (e) {}
        try { if (typeof guardV2List === 'function') guardV2List().forEach(add); } catch (e) {}
        const now = Date.now();
        bars.forEach(el => {
            const s = byUid.get(el.dataset.liveHp); if (!s) return;
            const pct = s._downed ? 0 : Math.max(0, Math.min(100, Math.floor((s.hp || 0) / Math.max(1, s.mhp || 1) * 100)));
            const w = pct + '%'; if (el.style.width !== w) el.style.width = w;
        });
        box.querySelectorAll('[data-live-hptxt]').forEach(el => {
            const s = byUid.get(el.dataset.liveHptxt); if (!s) return;
            const t = s._downed ? ('\u5fa9\u6d3b ' + (s._reviveAt ? Math.max(0, Math.ceil((s._reviveAt - now) / 1000)) : 0) + 's') : ((s.hp || 0) + '/' + (s.mhp || 0));
            if (el.textContent !== t) el.textContent = t;
        });
        if (timeEl && typeof summonV2ActiveSk === 'function') {
            const sk = summonV2ActiveSk(), remain = Math.max(0, Math.ceil((player.buffs && player.buffs[sk]) || 0));
            const t = remain > 0 ? Math.floor(remain / 60) + ':' + String(remain % 60).padStart(2, '0') : '';
            if (timeEl.textContent !== t) timeEl.textContent = t;
        }
    } catch (e) {}
}
setInterval(() => { if (!document.hidden && !(typeof catchupActive === 'function' && catchupActive())) _squadLiveBars(); }, 500);

function switchSquadTab(t) {
    _squadTab = t;
    ['team', 'skill'].forEach(id => {
        let e = document.getElementById('squad-tab-' + id); if (e) e.classList.toggle('hidden', id !== t);
        let b = document.getElementById('squad-tab-btn-' + id);
        if (b) {
            let on = (id === t);
            b.style.background = on ? '#b45309' : '#334155';      
            b.style.borderColor = on ? '#f59e0b' : '#475569';     
            b.style.color = on ? '#ffffff' : '#cbd5e1';
        }
    });
}

function _findAlly(slot) { return (player.allies || []).find(a => a && String(a._slot) === String(slot)); }
function setAllyAtkSkill(slot, val) { let a = _findAlly(slot); if (a) { a._atkSkill = val || ''; saveGame(); } }   
function setAllyHealSkill(slot, val) { let a = _findAlly(slot); if (a) { a._healSkill = val || ''; saveGame(); } }   
function setAllyConvertSkill(slot, val) { let a = _findAlly(slot); if (a) { a._convertSkill = val || ''; saveGame(); } }   
function applySquadPotionThreshold() {
    if (!state.running || document.body.classList.contains('giran-guest')) return false;
    const allies=(player.allies||[]).filter(Boolean), control=document.getElementById('set-hp-pot');
    if(!allies.length || !control || !Number.isFinite(Number.parseInt(control.value,10)))return false;
    const threshold=Math.max(0,Math.min(100,Number.parseInt(control.value,10)));
    const prior=allies.map(a=>a._potHpPct);
    for(const ally of allies)ally._potHpPct=threshold;
    if(!saveGame()){
        allies.forEach((a,i)=>{if(prior[i]===undefined)delete a._potHpPct;else a._potHpPct=prior[i];});
        return false;
    }
    _squadSigSkill='';renderSquadPanel();
    logSys(allies.length+' \u540d\u968a\u54e1\u7684\u559d\u6c34\u9580\u6abb\u5df2\u8a2d\u70ba '+threshold+'%\u3002');return true;
}
function setAllyHealHp(slot, val) { let a = _findAlly(slot); if (a) { a._healHpPct = Math.max(0, Math.min(100, parseInt(val) || 0)); saveGame(); } }
function setAllyPotHp(slot, val) { let a = _findAlly(slot); if (a) { a._potHpPct = Math.max(0, Math.min(100, parseInt(val) || 0)); saveGame(); } }   
function setAllyHpSkill(slot, val) { let a = _findAlly(slot); if (a) { a._hpSkillPct = Math.max(0, Math.min(100, parseInt(val) || 0)); saveGame(); } }   
function setAllyCastMp(slot, val) { let a = _findAlly(slot); if (a) { a._castMpPct = Math.max(0, Math.min(100, parseInt(val) || 0)); saveGame(); } }   

function setAllyAutoBuff(slot, sid, on) {
    let a = _findAlly(slot); if (!a || !sid) return;
    if (!a._autoBuff) a._autoBuff = {};
    a._autoBuff[sid] = !!on;
    if (!on && a.buffs && (a.buffs[sid] || 0) > 0) {   
        let sk = DB.skills[sid]; a.buffs[sid] = 0; if (sk && sk.haste) a.buffs.haste = 0;
        try { if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(a); } catch (e) {}
    }
    if ((typeof TEAM_AURA_SKILLS !== 'undefined' && TEAM_AURA_SKILLS.includes(sid)) || (DB.skills[sid] && DB.skills[sid].illuSummon)) { try { if (typeof calcStats === 'function') calcStats(); } catch (e) {} }   
    try { saveGame(); } catch (e) {}
    _squadSigSkill = '';   
    try { renderSquadPanel(); } catch (e) {}
}






