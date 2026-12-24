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
    return ({ knight:'騎士技術', mage:'法師魔法', elf:'精靈魔法', dark:'黑妖魔法', illusion:'幻術魔法', dragon:'龍騎魔法', warrior:'戰士技能', royal:'王族魔法' })[player.cls] || '職業技能';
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
    while (list.length < CLASSIC_PAGE_CELLS) list.push({ id:null, tier:null });
    let cells = list.map(entry => {
        let id = entry.id;
        if (!id) return '<div class="classic-skill-cell classic-skill-empty"></div>';
        let sk = DB.skills[id];
        let learned = (player.skills || []).includes(id);
        let grantedSkill = granted.includes(id);
        let needLv = grantedSkill ? 0 : skillReqLv(sk, id);
        let elementOk = !sk.reqEle || player.elfEle === sk.reqEle;
        let elementChosen = !sk.reqEleAny || !!player.elfEle;
        let usable = learned && elementOk && elementChosen && (grantedSkill || needLv === undefined || player.lv >= needLv);
        let dim = learned ? (usable ? '' : ' classic-skill-unavailable') : ' classic-skill-unlearned';
        let img = '<img src="' + getIconUrl(sk, true) + '" onerror="this.style.display=\'none\';" alt="' + sk.n + '">';
        img += '<span class="classic-skill-name">' + sk.n + '</span><span class="classic-skill-status">' + (!learned ? '未學習' : (usable ? '已學習' : '條件不足')) + '</span>';
        let tierAttr = entry.tier ? ' data-tier="' + entry.tier + '"' : '';
        if (learned && usable && sk.type === 'manual') return '<button class="classic-skill-cell tip-host' + dim + '"' + tierAttr + ' data-tip-skill="' + id + '" title="' + sk.n + '" onclick="manualCast(\'' + id + '\')">' + img + '</button>';
        return '<div class="classic-skill-cell tip-host' + dim + '"' + tierAttr + ' data-tip-skill="' + id + '" title="' + sk.n + '">' + img + (!learned ? '<span class="classic-skill-lock">◆</span>' : '') + '</div>';
    }).join('');

    let tierButtons = '';
    if (stateBook.mode === 'general' && tiers.length > 1) {
        tierButtons = tiers.map(t => '<button type="button" data-skill-tier="' + t + '" aria-pressed="' + (stateBook.tier === t) + '" class="classic-skill-tier-hit tier-' + t + '" onclick="classicSkillChooseTier(' + t + ')" aria-label="' + t + '階一般魔法"><span class="classic-skill-tier-label">' + t + '階</span></button>').join('');
    }
    let sprite = 538 + stateBook.tier;
    let modeButtons = '<button class="' + (stateBook.mode === 'general' ? 'active' : '') + '" onclick="classicSkillChooseMode(\'general\')">一般</button>'
        + (classSkills.length ? '<button class="' + (stateBook.mode === 'class' ? 'active' : '') + '" onclick="classicSkillChooseMode(\'class\')">' + (player.cls === 'elf' ? '精靈' : '職業') + '</button>' : '')
        + (granted.length ? '<button class="' + (stateBook.mode === 'equipment' ? 'active' : '') + '" onclick="classicSkillChooseMode(\'equipment\')">裝備</button>' : '');
    let heading = stateBook.mode === 'general' ? (stateBook.tier + '階一般魔法') : (stateBook.mode === 'equipment' ? '裝備授予魔法' : classLabel);
    let _spv = (player.d && player.d.magicDmg != null) ? Math.round(player.d.magicDmg) : 0;
    let _mrv = (player.d && player.d.mr != null) ? Math.round(player.d.mr) : 0;
    sDiv.innerHTML = '<div class="classic-skill-window" data-skill-mode="' + stateBook.mode + '">'
        + '<div class="classic-skill-heading">' + heading + '</div>'
        + '<div class="classic-skill-mode">' + modeButtons + '</div>'
        + (tierButtons ? '<div class="classic-skill-tier-strip" style="background-image:url(\'assets/ui/skill-level/' + sprite + '.webp\')">' + tierButtons + '</div>' : '')
        + '<div class="classic-skill-grid-scroll"><div class="classic-skill-grid">' + cells + '</div></div>'
        + '<button type="button" class="classic-skill-scroll classic-skill-scroll-up" aria-label="技能向上捲動" onclick="classicSkillScrollRows(-1)"></button>'
        + '<button type="button" class="classic-skill-scroll classic-skill-scroll-down" aria-label="技能向下捲動" onclick="classicSkillScrollRows(1)"></button>'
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
    { let _wd = player.d || {}; let _t = _wd.loadTier || 0; let _hdr = document.createElement('div'); _hdr.className = 'classic-list-toolbar text-center py-0.5 rounded bg-slate-900/60 border border-slate-700 text-sm font-bold leading-tight' + (_t >= 1 ? ' cursor-help' : ''); if (_t >= 1) { _hdr.title = _t === 1 ? '負重50%↑：HP/MP不自然恢復' : (_t === 2 ? '負重82%↑：HP/MP不自然恢復、停自動施法、攻速變慢' : '負重100%↑：HP/MP不自然恢復、停自動施法、攻速大幅變慢'); } _hdr.innerHTML = `<span class="${getLoadColor(_t)}">負重 ${_wd.weightPct||0}%</span>`; eDiv.appendChild(_hdr); }
    const _baseSlots = [{k:'wpn',n:'武器'}, ...(((player.cls === 'warrior' && player.skills.includes('sk_warrior_dualaxe')) || player.eq.offwpn || (typeof dualWieldOffhandOk === 'function' && dualWieldOffhandOk())) ? [{k:'offwpn',n:'副手武器'}] : [])  , {k:'shield',n:'副手'},{k:'helm',n:'頭盔'},{k:'armor',n:'盔甲'},{k:'shin',n:'脛甲'},{k:'tshirt',n:'T恤'},{k:'cloak',n:'斗篷'},{k:'gloves',n:'手套'},{k:'boots',n:'長靴'},{k:'amulet',n:'項鍊'},{k:'ear1',n:'耳環'},{k:'ear2',n:'耳環'},{k:'ring1',n:'戒指'},{k:'ring2',n:'戒指'},{k:'ring3',n:'戒指'},{k:'ring4',n:'戒指'},{k:'belt',n:'腰帶'},{k:'doll',n:'魔法娃娃'},{k:'arrow',n:'箭矢'},{k:'eye',n:'魔眼'}, ...((typeof window.__afkRebirthSlotOn === 'function' && window.__afkRebirthSlotOn(player)) ? [{k:'bracelet',n:'手環 1'},{k:'bracelet2',n:'手環 2'},{k:'engrave',n:'遠征徽記'}]     : []), ...((typeof window.__afkHolySlotOn === 'function' && window.__afkHolySlotOn(player)) ? [{k:'holy',n:'聖物'}] : [])  , ...((typeof window.__afkSigilSlotOn === 'function' && window.__afkSigilSlotOn(player)) ? [{k:'sigil',n:'聖紋'}] : []), ...((typeof window.__afkMioSlotOn === 'function' && window.__afkMioSlotOn(player)) ? [{k:'mio',n:'密奧之卡'}] : [])  , ...((typeof window.__afkGuardSlotOn === 'function' && window.__afkGuardSlotOn(player)) ? [{k:'guard',n:'守護者'}] : [])  ];       
    const _remSlots = (typeof SHERINE_REMAINS !== 'undefined') ? SHERINE_REMAINS.map(r => ({ k: r.id, n: '遺骸' + r.n })) : [];   
    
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
            el.innerHTML = `<div class="classic-icon-box">${imgHtml}${_equippedBadge}${_cornerValue}</div><div class="classic-name-box"><span class="classic-slot-name">${s.n}</span><span class="${getItemColor(eq)} font-bold">${getItemFullName(eq)}</span></div>${eq.lock ? '<span class="classic-item-lock-badge" aria-hidden="true">🔒</span>' : ''}`;
            el.setAttribute('aria-label',s.n+'・'+d.n);el.setAttribute('role','button');el.tabIndex=0;
            el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();}};
            el.onclick = () => openModal(eq, true, s.k);
        } else {
            let _rlv = (s.k === 'ring3') ? 76 : (s.k === 'ring4') ? 81 : (s.k === 'ear2') ? 59 : 0;   
            let _locked = _rlv && player.lv < _rlv;
            el.title = _locked ? `${s.n}（需 Lv${_rlv}）` : `${s.n}（空）`;
            el.innerHTML = `<div class="classic-icon-box"></div><div class="classic-name-box"><span class="classic-slot-name">${s.n}</span><span class="${_locked ? 'text-red-400' : 'text-slate-500'}">${_locked ? '需 Lv' + _rlv : '- 空 -'}</span></div>`;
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

player.inv.forEach(i => {
    if(!DB.items[i.id]) return;
    let d = DB.items[i.id];

    
    let statusTag = '';
    let itemBg = 'bg-slate-800'; 
    let dimIcon = false; 

    if (d.type === 'skillbk') {
        let sk = DB.skills[d.sk];
        
        let isClsPossible = skillReqLv(sk, d.sk) !== undefined;   
        
        if (player.skills.includes(d.sk)) {
            statusTag = '<span class="text-slate-500 text-[10px] font-bold">[已學習]</span>';
            itemBg = 'bg-slate-900 opacity-70'; 
        } else if (!isClsPossible) {
            statusTag = '<span class="text-red-500 text-[10px] font-bold">[無法學習]</span>';
            itemBg = 'bg-red-950/40'; 
        }
    } 
    
    else if (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') {
    
    let canEquip = checkCanEquip(i);
    
    if (!canEquip) {
        statusTag = '<span class="text-red-500 text-[10px] font-bold">[' + ((window.__afkEquipWhy && window.__afkEquipWhy(i, true)) || '無法裝備') + ']</span>';  
        itemBg = 'bg-red-950/40'; 
        dimIcon = true; 
    }
}

    
    let el = document.createElement('div'); 
    
    el.className = `list-item tip-host text-base ${itemBg} rounded mb-1 ${i.lock ? 'border-red-900 border-2' : ''}`;
    el.setAttribute('data-tip-uid', i.uid); el.setAttribute('data-tip-src', 'inv');   
    if (i.lock) el.classList.add('classic-item-locked');
    else if (i.junk) el.classList.add('classic-item-junk');
    
    
    let imgUrl = getIconUrl(d);
    let glowClass = getGlowClass(i, d);
    let _dimStyle = dimIcon ? ' style="opacity:0.3;filter:grayscale(0.6);"' : '';   
    let imgHtml = `<img src="${imgUrl}" onerror="this.style.opacity='0';" class="w-6 h-6 object-contain pointer-events-none ${glowClass}"${_dimStyle}>`;
    let _invCornerValue = (Number(i.en) || 0) > 0
        ? `<span class="classic-icon-corner-value is-enhance">+${capEn(i.en, d)}</span>`
        : ((i.cnt || 1) > 1 ? `<span class="classic-icon-corner-value is-count">${(i.cnt || 1).toLocaleString()}</span>` : '');
    
    
    let _rowInner = `<div class="classic-item-main"><div class="classic-icon-box">${imgHtml}${_invCornerValue}</div><div class="classic-name-box"><span class="${getItemColor(i)} font-bold">${getItemFullName(i)}</span><span class="classic-item-flags">${statusTag}</span></div>${i.lock ? '<span class="classic-item-lock-badge" aria-hidden="true">🔒</span>' : ''}${(i.junk && !i.lock) ? '<span class="classic-item-junk-label">廢品</span>' : ''}</div>`;   

    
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
    
    
    if (d.type === 'wpn') {
        wDiv.appendChild(el); 
    } else if (d.type === 'arm' || d.type === 'acc') {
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
    up.type='button'; up.className='classic-inventory-scroll classic-inventory-scroll-up'; up.setAttribute('aria-label','向上捲動');
    up.onclick=()=>viewport.scrollBy({top:-Math.max(32,viewport.clientHeight/CLASSIC_GRID_ROWS),behavior:'smooth'});
    let down=document.createElement('button');
    down.type='button'; down.className='classic-inventory-scroll classic-inventory-scroll-down'; down.setAttribute('aria-label','向下捲動');
    down.onclick=()=>viewport.scrollBy({top:Math.max(32,viewport.clientHeight/CLASSIC_GRID_ROWS),behavior:'smooth'});
    let sortWrap=document.createElement('div');
    sortWrap.className='classic-sort-wrap';
    let sortBtn=document.createElement('button');
    sortBtn.type='button'; sortBtn.className='classic-sort-button'; sortBtn.title='整理背包'; sortBtn.setAttribute('aria-label','整理背包'); sortBtn.textContent='↕';
    let sortMenu=document.createElement('div');
    sortMenu.className='classic-sort-menu';
    if(_invSortMenuOpen)sortMenu.classList.add('open');   
    let mode=inventorySortMode();
    sortMenu.innerHTML=`<button type="button" data-sort="category" class="${mode==='category'?'active':''}">分類整理</button><button type="button" data-sort="quality" class="${mode==='quality'?'active':''}">品質整理</button><button type="button" data-sort="name" class="${mode==='name'?'active':''}">名稱整理</button><label><input type="checkbox" ${player.inventoryAutoSort===false?'':'checked'}> 取得物品時自動整理</label>`;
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
            logCombat(`<span class="text-purple-300">${player.summon.n}</span> 消失了。`, 'magic', 'summon');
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
    let aHtml = '<option value="">無</option>', hHtml = '<option value="">無</option>', cHtml = '<option value="">無</option>';
    let buffHtml = '';
    let sortedSkills = [...player.skills].filter(s => DB.skills[s] && !DB.skills[s].procOnly).sort((a,b) => DB.skills[a].tier - DB.skills[b].tier);   
    
    sortedSkills.forEach(sid => {
        let sk = DB.skills[sid];
        let skillDisplayName = (sid === 'sk_zombie' && player.eq && player.eq.shield && equipmentBaseId(player.eq.shield) === 'relic_necro_book') ? '骷髏復生' : sk.n;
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
            let __ttl = __locked ? ' title="魔法相消術已涵蓋此效果"' : (__awakenLocked ? ' title="同時只能使用一種覺醒（需「覺醒精通」才能三種並用）"' : '');
            
            let __sumSel = '';
            if (sid === 'sk_summon' && isAvail && typeof summonV2ActiveForm === 'function') {
                let __ring = (typeof hasSummonCtrlRing === 'function') && hasSummonCtrlRing(player);
                let __cur = summonV2ActiveForm() || '—';
                __sumSel = __ring
                    ? ` <button onclick="openSummonSelect()" class="text-cyan-300 underline" style="font-size:11px;" title="召喚控制戒指：挑選召喚物">［${__cur}▾］</button>`
                    : ` <span class="text-slate-500" style="font-size:11px;" title="裝備召喚控制戒指可挑選召喚物">［${__cur}］</span>`;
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


function formatStatNumber(val) { const n=Number(val); return Number.isFinite(n)?String(Number(n.toFixed(2))):'—'; }
function formatBonus(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return '—';
    const text = String(Number(n.toFixed(2)));
    return n >= 0 ? `+${text}` : text;
}


const WEAPON_TAGS = {
    wpn_katana: ['單手劍','武士刀'], wpn_siruge: ['單手劍','武士刀'], wpn_golden_scepter: ['單手劍','武士刀'],   
    wpn_dagger2: ['匕首'], wpn_dagger1: ['匕首'], wpn_11: ['匕首'], wpn_33: ['匕首'],
    wpn_longsword: ['單手劍'], wpn_9: ['單手劍'], wpn_scimitar: ['單手劍'], wpn_26: ['單手劍'], wpn_damascus: ['單手劍'],
    wpn_elfsword: ['單手劍'], wpn_27: ['單手劍'], wpn_shortsword: ['單手劍'], wpn_redknight: ['單手劍'],
    wpn_invader: ['單手劍'], wpn_34: ['單手劍'], wpn_35: ['單手劍'],
    wpn_36: ['單手劍'], wpn_rapier: ['單手劍'], wpn_mailbreaker: ['單手劍'], wpn_silversword: ['單手劍'], wpn_37: ['單手劍'],
    wpn_21: ['矛'], wpn_24: ['矛'], wpn_25: ['矛'], wpn_28: ['矛'], wpn_39: ['矛'], wpn_40: ['矛'], wpn_41: ['矛'], wpn_17: ['矛'], wpn_4: ['矛'], wpn_halberd: ['矛'],   
    wpn_6: ['矛'], wpn_7: ['矛'], wpn_12: ['矛'], wpn_15: ['矛'], wpn_18: ['矛'],   
    wpn_14: ['矛'], wpn_16: ['矛'], wpn_demonking_spear: ['矛'], wpn_ancient_spear: ['矛'],   
    relic_bk_lance: ['矛'],   
    
    relic_earthshatter_sword: ['單手劍'], relic_gale_fistblade: ['鋼爪'], relic_hellfire_hammer: ['單手鈍器'], relic_blood_ritual_dagger: ['匕首'],
    relic_scorch_greatsword: ['雙手劍'], relic_bloodknight_dual: ['雙刀'], relic_elmo_spear: ['矛'],
    
    relic_crusher_hammer: ['雙手鈍器'],
    
    relic_maze_demon_glare: ['雙手鈍器'], relic_warrior_blackblade: ['單手劍', '武士刀'],
    relic_elmore_greatsword: ['雙手劍'], relic_beheading_scythe: ['雙手劍'],
    
    relic_serrated_fangs: ['雙刀'], relic_mageblade_knife: ['單手劍', '武士刀'],
    relic_true_dragonslayer: ['雙手劍'], relic_flame_dk_sword: ['單手劍', '武士刀'],
    wpn_20: ['單手鈍器'], wpn_10: ['單手鈍器'], wpn_13: ['單手鈍器'], wpn_alien: ['單手鈍器'], wpn_1: ['單手鈍器'], wpn_2: ['單手鈍器'], wpn_ancient_axe: ['單手鈍器'], wpn_warrior_trial_axe: ['單手鈍器'], wpn_master_axe: ['單手鈍器'], wpn_demon_axehead: ['單手鈍器'], wpn_iron_axehead: ['單手鈍器'], wpn_giant_axehead: ['單手鈍器'],   
    wpn_2hsword: ['雙手劍'], wpn_dragonslayer: ['雙手劍'], wpn_official_2h: ['雙手劍'],   
    
    wpn_battleaxe: ['雙手鈍器'], wpn_19: ['雙手鈍器'], wpn_23: ['雙手鈍器'], wpn_giantaxe: ['雙手鈍器'], wpn_berserker: ['雙手鈍器'], wpn_silveraxe: ['雙手鈍器'], wpn_taurus_axe: ['雙手鈍器'],   
    
    wpn_claw_bronze:['鋼爪'], wpn_claw_steel:['鋼爪'], wpn_claw_shadow:['鋼爪'], wpn_claw_silver:['鋼爪'], wpn_claw_dark:['鋼爪'], wpn_claw_gloom:['鋼爪'], wpn_claw_damascus:['鋼爪'], wpn_claw_abyss:['鋼爪'],
    wpn_baranka_claw:['鋼爪'], wpn_baranka_steelclaw:['鋼爪'],   
    wpn_blood_2hsword:['雙手劍'], wpn_dark_sword:['單手劍'],   
    wpn_dk_flameblade:['單手劍'], wpn_kurt_sword:['單手劍'],   
    wpn_assassin_mark:['雙刀'],   
    wpn_dual_bronze:['雙刀'], wpn_dual_steel:['雙刀'], wpn_dual_silver:['雙刀'], wpn_dual_gloom:['雙刀'], wpn_dual_dark:['雙刀'], wpn_dual_shadow:['雙刀'], wpn_dual_damascus:['雙刀'], wpn_dual_abyss:['雙刀'], wpn_thebes_dual:['雙刀'],
    wpn_rond_dual:['雙刀'],   
    wpn_manadagger:['匕首'], wpn_crystal_dagger:['匕首'],
    wpn_chaos_thorn:['匕首'], wpn_demonking_dual:['雙刀'], wpn_demonking_2hsword:['雙手劍'],   
    
    wpn_small_katana:['匕首'], wpn_dagger_rasta:['匕首'], wpn_sword_rasta:['單手劍'], wpn_dual_rasta:['雙刀'], wpn_spear_rasta:['矛'],
    wpn_dual_spike:['雙刀'], wpn_official_blade:['單手劍'],   
    wpn_emperor_blade:['雙手劍'], wpn_windblade_dagger:['匕首'], wpn_redshadow_dual:['雙刀'], wpn_beastking_claw:['鋼爪'],   
    
    wpn_mithril_dagger:['匕首'], wpn_ori_dagger:['匕首'], wpn_crimson_spear:['矛'], wpn_demon_axe:['雙手鈍器'],
    wpn_frost_spear:['矛'], wpn_thunder_sword:['單手劍'],   
    wpn_vengeance:['雙手劍'], wpn_blackflame_sword:['單手劍','武士刀'], wpn_hate_claw:['鋼爪'], wpn_demon_claw:['鋼爪'], wpn_death_finger:['鋼爪'],
    wpn_demon_sword:['單手劍'], wpn_redflame_sword:['單手劍','武士刀'], wpn_demon_dual:['雙刀'],
    wpn_dual_destroy:['雙刀'], wpn_claw_destroy:['鋼爪'],   
    wpn_old_sword:['單手劍','武士刀'],   
    wpn_cursed_emperor_blade:['單手劍','武士刀'],   
    wpn_uncursed_emperor_blade:['單手劍','武士刀'],   
    wpn_ancient_darkelf_sword:['單手劍'],   
    wpn_demon_sword_hidden:['單手劍'],   
    wpn_demon_claw_hidden:['鋼爪'],   
    
    wpn_pirate_dagger:['匕首'], wpn_glory_sword:['單手劍'], wpn_pirate_shortblade:['單手劍'], wpn_pirate_cutlass:['單手劍'], wpn_abyss_dualblade:['雙刀'],
    
    wpn_thor_hammer:['單手鈍器'], wpn_osis_hammer:['單手鈍器'], wpn_mapler_punish:['雙手鈍器'], wpn_pagrio_wrath:['單手劍'], wpn_eva_scold:['單手劍'],
    
    relic_goblin_blade:['單手劍'], relic_gremlin_club:['單手鈍器'], relic_husky_bone:['單手鈍器'], relic_doberman_fang:['匕首'],
    relic_gladiator_scimitar:['單手劍'], relic_icefield_pick:['單手鈍器'], relic_werewolf_mace:['單手鈍器'], relic_orc_nail:['匕首'], relic_pan_staff:['矛'], relic_elastic_rib:['雙刀'],
    relic_golem_fist:['雙手鈍器'], relic_orc_cleaver:['單手劍'], relic_strong_femur:['單手鈍器'], relic_forgotten_spear:['矛'], relic_spider_claw:['鋼爪'], relic_hobgoblin_grinder:['單手劍'], relic_orc_butcher:['單手劍'], relic_orc_pole:['矛'], relic_sparta_grudge:['雙刀'], relic_shark_teeth:['匕首'],
    
    relic_guard_spear:['矛'], relic_crab_claw:['鋼爪'], relic_venom_fang:['雙手劍'], relic_ratman_skewer:['矛'], relic_lizardman_cleaver:['矛'],
    
    relic_ohm_maul:['雙手鈍器'], relic_parrot_beak:['雙手劍'], relic_pirate_scimitar:['單手劍'], relic_scorpion_sting:['匕首'], relic_harvey_claw:['單手劍'], relic_guard_pike:['矛'], relic_ogi_greataxe:['雙手鈍器'],
    
    relic_darkthief_claw:['鋼爪'], relic_fighter_axe:['雙手鈍器'],
    
    relic_darkelf_grindblade:['單手劍','武士刀'],
    
    relic_wisp_remnant:['單手劍','武士刀'], relic_summoner_whip:['單手鈍器'], relic_griffin_claw:['鋼爪'], relic_croc_fang:['雙手劍'], relic_icestone_maul:['雙手鈍器'],
    
    relic_mutant_lamia_scale:['匕首'], relic_thorn_needle:['匕首'], relic_giant_toothpick:['雙手劍'], relic_veteran_greatsword:['雙手劍'], relic_giant_throwstone:['雙手鈍器'], relic_armor_spareblade:['雙刀'],
    relic_aruba_haste:['單手鈍器'], relic_ashwarrior_flamesword:['單手劍'], relic_deadgeneral_greatsword:['雙手劍'], relic_darkscorpion_pincers:['雙刀'],
    relic_medusa_stinger:['單手鈍器'], relic_silent_venom:['矛'],
    
    relic_axetaurus_brutalaxe:['雙手鈍器'],
    
    relic_lizard_tongue:['矛'], relic_killerbee_sting:['匕首'], relic_ancient_spider_claw:['單手劍','武士刀'], relic_guardian_greatsword:['雙手劍'],
    
    wpn_kukulkan_spear:['矛'], relic_eto_whip:['矛'], relic_serpent_fang:['矛'], relic_kaira_fang:['匕首'], relic_mud_idol:['雙手鈍器'], relic_teo_hammer:['單手鈍器'],
    
    
    relic_executor_axe:['單手鈍器'], relic_healer_wand:['單手鈍器'], relic_minotaur_flail:['單手鈍器'],
    relic_executor_skewer:['矛'], relic_weathered_obelisk:['雙手鈍器'], relic_shadow_stinger:['匕首'], relic_soulreaper_dual:['雙刀'],
    
    relic_ghoul_fang:['單手劍'], relic_sparto_shard:['單手劍'], relic_pirate_dual:['雙刀'], relic_lava_fists:['單手鈍器'],
    
    relic_fireking_blast:['雙手劍'], relic_waterking_caress:['鋼爪'],
    
    relic_cerberus_pin:['鋼爪'], relic_dark_metal_club:['單手鈍器'], relic_ash_fist:['單手鈍器'], relic_ant_pincer:['單手劍','武士刀'], relic_reaper_scythe:['雙手劍'],
    
    relic_mage_dagger:['匕首'],
    
    relic_sr_kettle_maul:['雙手鈍器'], relic_sr_kama_blade:['單手劍','武士刀'], relic_sr_ushioni_horn:['矛']
};
function getWeaponTags(id){ return WEAPON_TAGS[id] || []; }

Object.keys(DB.items).forEach(function(id){ let d = DB.items[id]; if (d && d.eff === 'combo' && d.comboRate == null) { let tg = getWeaponTags(id); d.comboRate = tg.includes('鋼爪') ? 33 : (tg.includes('雙刀') ? 25 : 0); } });


(function(){
    Object.keys(DB.items).forEach(function(id){
        let d = DB.items[id]; if (!d || d.type !== 'wpn') return;
        let tg = getWeaponTags(id);
        if (tg.includes('單手鈍器') || tg.includes('雙手鈍器') || tg.includes('鋼爪')) d.ignHardSkin = true;   
        if (d.chainsword) d.ignHardSkin = true;                                                              
        if (/魔杖|法杖/.test(d.n) || (/杖/.test(d.n) && !/權杖/.test(d.n))) d.ignHardSkin = true;            
    });
    ['wpn_dual_dark','wpn_assassin_mark','wpn_dual_damascus','wpn_dual_gloom','wpn_dual_rasta','wpn_dual_abyss','wpn_demon_dual','wpn_thebes_dual','wpn_dual_destroy','wpn_demonking_dual',
     'wpn_ori_dagger','wpn_damascus','wpn_blackflame_sword','wpn_kurt_sword','wpn_demon_sword','wpn_vander_sword','wpn_demonking_2hsword',
     'wpn_18','wpn_16','wpn_halberd','wpn_12','wpn_crimson_spear'
    ].forEach(function(id){ if (DB.items[id]) DB.items[id].ignHardSkin = true; });   
    if (DB.items['wpn_death_finger']) delete DB.items['wpn_death_finger'].ignHardSkin;   
    
})();

const CLASSIC_HIDDEN_EFF_LABELS = ['共鳴','魔爆','連射','反擊','出血','穿透','切割','居合','魔擊','鈍擊','重擊','格檔','雙刃'];   
function filterClassicEffLabels(effArr, d){ return (player && player.classicMode && !(d && d.classicOk)) ? effArr.filter(e => !CLASSIC_HIDDEN_EFF_LABELS.some(h => e.startsWith(h))) : effArr; }   
function weaponHasBleed(id){ let d = DB.items[id]; if (d && d.noBleed) return false; let t = getWeaponTags(id); return t.includes('匕首') || (t.includes('矛') && !(d && d.w2h)); }   



function weaponPurposeLabels(d) {
    if (!d || d.type !== 'wpn') return [];
    const out = [];
    if (d.qigu) out.push('奇古獸攻擊（一般攻擊必定命中並視為魔法傷害，受MR減免；奇古獸精通時無視MR）');
    if (d.qiguProc === 'phantom') out.push('幻影衝擊 1%＋每強化1%（造成基礎80～160的無屬性魔法傷害，不受MR減免）');
    if (d.qiguProc === 'mindbreak') out.push('心靈破壞 1%＋每強化1%（以自身最大MP 5%為基礎魔法傷害，不消耗MP；奇古獸精通時無視MR）');
    if (d.mpRPerEn) out.push(`MP自然恢復每強化+${d.mpRPerEn}`);
    if (d.mdmgEnFrom7Max3) out.push('魔法傷害成長（+7起魔法傷害+1，之後每強化+1，最高+3）');
    if (d.equipHaste) out.push('裝備加速（常駐加速，與加速術／自我加速藥水不重疊）');
    if (d.dragonStrike) out.push(`龍的一擊 ${d.dragonStrike}%（每次一般攻擊皆判定且不論命中；對全體造成3D力量+30固定物理傷害）`);
    if (d.procBurstPoison) {
        let p = d.procBurstPoison;
        out.push(`猛爆劇毒 ${p.rateBase == null ? 1 : p.rateBase}%＋每強化${p.ratePerEn == null ? 1 : p.ratePerEn}%（每秒100點真實傷害，持續5秒，最多1層）`);
    }
    if (d.hardWear) out.push(`碎甲（命中時額外削減${d.hardWear}點硬皮）`);
    if (d.strawCurse) out.push(`稻草詛咒 ${d.strawCurse.rate}%（命中時附加${d.strawCurse.stacks || 3}層；後續每次受攻擊消耗1層並追加80點水屬性固定魔法傷害）`);
    if (d.stunHitBonus) out.push(`衝擊之暈強化（暈眩命中率+${d.stunHitBonus}%）`);
    if (d.vanderStunHit) out.push('范德劍術（施放衝擊之暈時，本次近距離命中+1）');
    if (d.shahaBow) out.push('沙哈之箭（裝備時自動提供不會消耗的專用箭矢，卸下弓時消失）');
    if (d.shahaArrow) out.push('無限箭矢（不會消耗；卸下沙哈之弓時消失）');
    return out;
}



function relicPurposeLabels(d) {
    if (!d || !d.relic) return [];
    const out = [];
    const eleName = e => ({ fire:'火', water:'水', wind:'風', earth:'地', none:'無' }[e] || e || '指定');
    const skillName = id => (DB.skills[id] && DB.skills[id].n) || '技能';
    const pctText = v => `${Math.round(v * 100)}%`;

    if (d.reqAvatar) out.push(`裝備限制（僅限${d.reqAvatar}；其他角色無法裝備）`);
    if (window.__afkEquipReqText) { let _lt = window.__afkEquipReqText(d); if (_lt) out.push(_lt); }  
    if (d.petDmgReduce) out.push(`寵物護甲（裝備的寵物受到傷害-${Math.round(d.petDmgReduce * 100)}%）`);
    if (d.petBleed) out.push('寵物出血（一般攻擊命中疊加8秒出血；每層每秒造成該次傷害20%，最多5層）');
    if (d.armguard) out.push('臂甲（裝於副手，可與雙手武器並用）');
    if (d.resNone) out.push(`無屬性魔法抗性+${d.resNone}%`);
    if (d.mrPerWis) out.push(`精神屏障（每1點最終精神，MR+${d.mrPerWis}）`);
    if (d.type === 'wpn' && d.mr) out.push(`魔防(MR)+${d.mr}`);
    if (d.mcrit) out.push(`近距離爆擊率+${d.mcrit}%`);
    if (d.mcritDmg) out.push(`近距離爆擊傷害+${d.mcritDmg}%`);
    if (d.rcrit) out.push(`遠距離爆擊率+${d.rcrit}%`);
    if (d.abnormalResist) out.push(`異常狀態抵抗+${d.abnormalResist}%`);
    if (d.immStone) out.push('免疫石化');
    if (d.immPoison) out.push('免疫中毒');
    if (d.immParalyze) out.push('免疫麻痺');
    if (d.immBurn) out.push('免疫灼燒');
    if (d.immFreeze) out.push('免疫冰凍');
    if (d.atkSpdPct) out.push(`攻擊速度${d.atkSpdPct > 0 ? '+' : ''}${d.atkSpdPct}%`);
    if (d.hpRegenFaster) out.push(`快速再生（HP自然恢復間隔縮短${d.hpRegenFaster}秒）`);
    if (d.fireballBurst) out.push('爆裂火球（將已學會的「燃燒的火球」升級為威力更強的「爆裂的火球」）');
    if (d.noEvade) out.push('沉重代價（無法進行一般迴避；暗隱術的必定迴避不受影響）');
    if (d.summonCtrl) out.push('召喚控制（可指定召喚物；28～48級召喚上限由5隻提高至6隻）');
    if (d.autoReviveScroll) out.push('巨靈守護（傭兵或寵物死亡時立即消耗1張復活卷軸使其復活）');
    if (d.meleeHaste) out.push(`裝備近戰武器時攻速+${d.meleeHaste}%`);
    if (d.polyAtkSpdPct) out.push(`變身時攻速+${d.polyAtkSpdPct}%`);
    if (d.moveSpeedPct) out.push(`移動速度${d.moveSpeedPct > 0 ? '+' : ''}${d.moveSpeedPct}%`);
    if (d.hitstunReduce) out.push(`受擊硬直縮短${(d.hitstunReduce / 10).toFixed(1)}秒`);
    if (d.aggroHide) out.push('隱匿仇恨（較不容易成為敵人目標）');
    if (d.aggroWeight) out.push(`${d.aggroWeight > 0 ? '提高' : '降低'}仇恨（${d.aggroWeight > 0 ? '更' : '較不'}容易被攻擊）`);
    if (d.aggroMin) out.push('被攻擊權重必定為 1（最低·無視職業與其他仇恨裝備）');   

    if (d.auraDmg) out.push(`傷害光環（每${((d.auraDmg.interval || 10) / 10).toFixed(1)}秒對全體敵人造成${d.auraDmg.dmg}點傷害）`);
    if (d.thorns) out.push(`受擊反傷（反彈${d.thorns}點傷害）`);
    if (d.dmgReflect) out.push(`傷害反射 ${d.dmgReflect}%（免疫該次一般攻擊並反射傷害）`);
    if (d.hurtExplode) out.push(`受擊爆裂（自己與全體敵人受到${d.hurtExplode}點火焰魔法傷害）`);
    if (d.hurtRapidfire) out.push('受擊反制（受到傷害時立即觸發一次連射；經典模式亦生效）');
    if (d.counterBarrierX2) out.push('反擊屏障強化（反擊傷害×2）');
    if (d.crushDr) out.push(`重擊防護（受到重擊傷害-${d.crushDr}%）`);
    if (d.physDrGated) out.push(`物理防護（一般攻擊傷害-${d.physDrGated}%，每3秒一次）`);
    if (d.fireNullify) out.push((d.fireNullifyTicks || 100) <= 1 ? '火焰化解（免疫火屬性傷害）' : '火焰化解（每' + ((d.fireNullifyTicks || 100) / 10) + '秒可免疫一次火屬性傷害）');
    if (d.wearerEle === 'wind') out.push('風之化身（自身轉為風屬性；受到地屬性傷害增加、受到水屬性傷害減少）');
    else if (d.wearerEle) out.push(`${eleName(d.wearerEle)}之化身（自身轉為${eleName(d.wearerEle)}屬性，承受傷害套用屬性剋制）`);
    if (d.necroBook) out.push('骷髏復生（造屍術改為不消耗MP；敵人被擊敗時自動召喚1隻骷髏，全隊場上最多6隻；已達上限時完全恢復HP最低的骷髏）');
    if (d.killTeamHealPct) out.push(`亡者餽贈（擊殺敵人時，全體玩家、傭兵、召喚物、寵物與護衛恢復${d.killTeamHealPct}%最大HP）`);
    if (d.stealth) out.push('常駐隱身（不主動吸引一般怪物）');

    if (d.fullHpMult) out.push(`滿血狙擊（對滿血敵人一般攻擊傷害×${d.fullHpMult}）`);
    if (d.fullHpMultTriple) out.push(`滿血三重矢（首箭傷害×${d.fullHpMultTriple}）`);
    if (d.fullHpMpHalf) out.push('滿血施法（自身滿血時魔力消耗減半）');
    if (d.lowHpPotionX2) out.push('瀕危急救（低HP時藥水恢復量×2）');
    if (d.lowMpRegenBonus) out.push(`魔力枯竭回復（MP低於15%時，MP自然恢復+${d.lowMpRegenBonus}）`);
    if (d.groupHealMult) out.push(`團體治癒強化（體力回復術、生命的祝福恢復量×${d.groupHealMult}）`);
    if (d.onDmgHeal) out.push(`受擊自癒（每${d.onDmgHealCd || 5}秒自動施放${skillName(d.onDmgHeal)}）`);
    if (d.poisonHealMult) out.push(`毒素轉生（受到毒性持續傷害時，改為恢復其${pctText(d.poisonHealMult)}的HP）`);
    if (d.poisonMult) out.push(`劇毒增幅（附加劇毒傷害×${d.poisonMult}）`);

    if (d.dotCrit) out.push('持續傷害爆擊（我方中毒、出血等持續傷害可爆擊）');
    if (d.eleWpnMult) out.push(`${eleName(d.eleWpnMult.ele)}武器強化（對應屬性一般攻擊傷害×${d.eleWpnMult.mult}）`);
    if (d.hardSkinMult) out.push(`破甲專攻（攻擊有硬皮的敵人傷害×${d.hardSkinMult}）`);
    if (d.softMult) out.push(`柔軟專攻（攻擊無硬皮的敵人傷害×${d.softMult}）`);
    if (d.heavyRatePct) out.push(`重擊率額外+${d.heavyRatePct}%`);
    if (d.heavyMult) out.push(`重擊威力（重擊傷害×${d.heavyMult}）`);
    if (d.heavyBonusDmg) out.push(`重擊時額外傷害+${d.heavyBonusDmg}`);
    if (d.iaiCrit) out.push('居合必定爆擊');
    if (d.procPoisonPct) out.push(`附毒（一般攻擊命中附加每秒該次傷害${d.procPoisonPct.pct || 50}%的中毒，最多1層，持續${d.procPoisonPct.dur || 6}秒）`);
    if (d.statusHealHp) out.push(`受到異常狀態影響時，恢復${d.statusHealHp}HP`);
    if (d.potionBonus && !d.doll) out.push(`治癒藥水恢復量+${d.potionBonus}%`);
    if (d.missGrazeRate) out.push(`擦傷補正（未命中時${d.missGrazeRate}%改判為擦傷，造成${d.grazeDmgPct || 50}%傷害且不會爆擊）`);
    if (d.hitEchoMagic) out.push(`元素爆破 ${d.hitEchoMagic.rate}%（命中後追加等同本次一般攻擊傷害的${eleName(d.hitEchoMagic.ele)}屬性魔法傷害）`);
    if (d.onHitWet) out.push('潮濕（命中後持續10秒；下一次風屬性傷害×2並解除）');
    if (d.onHitCastSkill) out.push(`命中施法（每${d.onHitCastSkill.cdSec || 5}秒觸發${skillName(d.onHitCastSkill.skId)}）`);
    if (d.onHitEleVuln) out.push(`元素弱點（命中使目標受到的${eleName(d.onHitEleVuln)}屬性傷害提高）`);
    if (d.windSpellProcRate) out.push(`風魔法共振 ${d.windSpellProcRate}%（主動施放風屬性傷害魔法時追加龍捲風）`);
    if (d.hasteStrike) out.push('加速突擊（加速時命中與傷害+30；命中後失去加速）');
    if (d.selfBreakProc) out.push(`易碎爆發（3%造成1.5倍傷害，但自身傷害降低${d.selfBreakProc.dur || 5}秒）`);
    if (d.stoneInstakill) out.push('石化斬殺（命中石化中的非首領敵人時即死）');
    if (d.instakillFull) out.push(`滿血斬殺 ${pctText(d.instakillFull)}（命中滿血非首領敵人時即死）`);
    if (d.procFireSkillRate) out.push(`火焰法術 ${d.procFireSkillRate}%（攻擊時隨機施放火屬性傷害魔法）`);
    if (d.procHealFlat) out.push(`命中治癒 ${d.procHealFlat.rate}%（恢復${d.procHealFlat.hp}點HP）`);
    if (d.rapidMax) out.push('最大連射（連射發動時，固定射出目前可用的最大額外箭數）');
    if (d.bonespike) out.push('骨刺爆裂（連射額外箭命中累積骨刺，最多10層；下一次一般攻擊命中引爆，每層20點固定傷害）');
    if (d.critDmgLowHp) out.push(`背水爆擊（HP低於${d.critDmgLowHp.hp}時，近距離爆擊傷害+${d.critDmgLowHp.add}%）`);
    if (d.castOnHurt) out.push(`護身反擊 ${d.castOnHurt.rate}%（玩家受到物理或魔法傷害時，免費施放目前設定的自動攻擊傷害法術）`);

    if (d.lvDmgDiv || d.lvHitDiv) out.push(`等級成長（每${d.lvDmgDiv || d.lvHitDiv}級，傷害與命中提高）`);
    if (d.highestAttrPlus) out.push('主屬性強化（目前最高的六維屬性+' + (d.highestAttrPlus === true ? 1 : d.highestAttrPlus) + '；並列皆增加）');
    if (d.swordStr) out.push(`握劍強化（主手裝備單手劍或雙手劍時，力量+${d.swordStr}）`);
    if (d.raceBonus) out.push(`${d.raceBonus.race}剋星（對${d.raceBonus.race}傷害×${d.raceBonus.mult}）`);
    if (d.raceFlat) out.push(`${d.raceFlat.race}剋星（對${d.raceFlat.race}額外傷害+${d.raceFlat.add}）`);
    if (d.giantBonus) out.push('巨人剋星（攻擊巨人額外造成1D20傷害）');
    if (d.weakHitBonus) out.push(`弱點洞察（屬性剋制時額外傷害+${d.weakHitBonus}）`);

    if (d.petDmgAll) out.push(`寵物傷害+${d.petDmgAll}`);
    if (d.petHitAll) out.push(`寵物命中+${d.petHitAll}`);
    if (d.petSkillDmgMult) out.push(`寵物技能傷害×${d.petSkillDmgMult}`);
    if (d.summonDmg) out.push(`召喚物傷害+${d.summonDmg}`);
    if (d.summonHit) out.push(`召喚物命中+${d.summonHit}`);
    if (d.partnerHit) {
        let names = Object.keys(d.partnerHit).map(n => `${n}命中+${d.partnerHit[n]}`);
        if (names.length) out.push(`夥伴強化（${names.join('、')}）`);
    }
    if (d.trackBoost) out.push('追蹤強化（指定怪物出現率由50%提高至70%）');
    if (d.showMobEle) out.push('元素洞察（顯示敵人的屬性）');
    if (d.relicDropX2) out.push('遺物尋寶（遺物掉落判定次數×2）');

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
        statPatterns.push(`${label}\\s*[+＋\\-－]\\s*${tooltipEscRegExp(n)}${suffix || ''}(?!\\d)`);
    };
    addValue('力量', d.str); addValue('敏捷', d.dex); addValue('體質', d.con);
    addValue('智力', d.int); addValue('精神', d.wis); addValue('魅力', d.cha);
    addValue('HP\\s*(?:上限)?', d.mhp); addValue('MP\\s*(?:上限)?', d.mmp);
    addValue('HP\\s*(?:自然)?(?:恢復|回復)(?:量)?', d.hpR);
    addValue('MP\\s*(?:自然)?(?:恢復|回復)(?:量)?', d.mpR);
    addValue('魔法傷害', d.mdmg); addValue('魔法命中', d.magicHit);
    addValue('額外魔法點數', d.extraMp); addValue('額外傷害', d.extraDmg); addValue('額外命中', d.extraHit);
    addValue('(?:傷害減免|減傷)', d.dr); addValue('(?:迴避|ER)', d.er); addValue('負重(?:上限)?', d.weightCap);
    addValue('(?:近距離|遠距離)命中', d.hit); addValue('(?:近距離|遠距離)傷害', d.dmgBonus);
    addValue('近距離命中', d.meleeHit); addValue('遠距離命中', d.rangedHit);
    addValue('近距離傷害', d.meleeDmg); addValue('遠距離傷害', d.rangedDmg);
    addValue('(?:MR|魔防|魔法防禦)', d.mr); addValue('(?:AC|防禦)', Math.round(Number(d.ac) || 0));
    addValue('火屬性抗性', d.resFire); addValue('水屬性抗性', d.resWater);
    addValue('風屬性抗性', d.resWind); addValue('地屬性抗性', d.resEarth);
    if (d.potionBonus) statPatterns.push(`(?:藥水|治癒藥水).{0,12}(?:恢復|回復).{0,12}[+＋]\\s*${tooltipEscRegExp(d.potionBonus)}\\s*%`);
    for (const pattern of statPatterns) desc = desc.replace(new RegExp(pattern, 'g'), '');

    const tags = typeof getWeaponTags === 'function' ? getWeaponTags(itemId) : [];
    const legacyTags = [];
    const byEff = { pierce:'穿透', moonburst:'月光爆裂', dice_death:'即死', haste:'加速', crush:'重擊', cleave:'切割', combo:'雙擊', magicstrike:'魔擊', magicburst:'魔爆' };
    if (byEff[d.eff]) legacyTags.push(byEff[d.eff]);
    if (d.alsoPierce) legacyTags.push('穿透');
    if (d.ignHardSkin) legacyTags.push('貫穿');
    if (d.rapidfire) legacyTags.push('連射(?:\\d+%?)?');
    if (d.oneHand && d.isBow) legacyTags.push('可單手持握');
    if (tags.includes('單手劍')) legacyTags.push('反擊');
    if (tags.includes('武士刀')) legacyTags.push('居合');
    if (tags.includes('單手鈍器')) legacyTags.push('鉤擊');
    if (tags.includes('雙刀')) legacyTags.push('雙刃');
    if (typeof weaponHasBleed === 'function' && weaponHasBleed(itemId)) legacyTags.push('(?:帶)?出血');
    for (const tag of legacyTags) {
        desc = desc.replace(new RegExp(`(^|[、；;。])\\s*${tag}(?:（[^）]*）)?(?=[、；;。]|$)`, 'g'), '$1');
    }
    if (d.unBonus) desc = desc.replace(/(?:[、；;。]\s*)?對不死\s*[/／]\s*狼人加成(?=[、；;。]|$)/g, '');   
    if (d.relic && d.armguard) desc = desc.replace(/(?:[、；;。]\s*)?臂甲（裝於副手，可與雙手武器並用）[。；;]?/g, '');

    return desc
        .replace(/[、，；;]\s*[、，；;]+/g, '、')
        .replace(/[、，；;]\s*。/g, '。')
        .replace(/。\s*[。；;、，]+/g, '。')
        .replace(/\s{2,}/g, ' ')
        .trim();
}

function dedupeGeneratedTooltipEffects(effects, d, options) {
    if (d.procPoisonPct) effects = effects.filter(label => !label.startsWith('附毒（一般攻擊命中附加'));
    if (!options || !options.main) return effects;
    return effects.filter(label => {
        if (d.potionBonus && label.startsWith('治癒藥水恢復量+')) return false;
        if (d.abnormalResist && label.startsWith('異常狀態抵抗+')) return false;
        if (d.immParalyze && label === '免疫麻痺') return false;
        if (d.immBurn && label === '免疫燃燒') return false;
        if (d.immFreeze && label === '免疫冰凍') return false;
        if (d.resNone && (d.type === 'arm' || d.type === 'acc') && label.startsWith('無屬性魔法抗性+')) return false;
        return true;
    });
}

const GENIE_WISH_LABEL = { hp60: 'HP +60', mp30: 'MP +30', md3: '近距離傷害 +3', rd3: '遠距離傷害 +3', mdmg2: '魔法傷害 +2', sp6: '額外魔法點數 +6', hpr10: 'HP 自然恢復量 +10', mpr5: 'MP 自然恢復量 +5', dr3: '傷害減免 +3', ac3: 'AC -3', mr6: 'MR +6', str1: '力量 +1', dex1: '敏捷 +1', int1: '智力 +1', wis1: '精神 +1', con1: '體質 +1', cha1: '魅力 +1' };   
function buildItemDescHTML(item) {
    let d = DB.items[item.id];
    if(!d) return '';
    let desc = tooltipItemDescription(d, item.id);
    if (item.gw && Array.isArray(item.gw)) desc += `<br><span class="text-amber-300 font-bold">✦ 許下的三個願望：</span><br>` + item.gw.map(w => `<span class="text-amber-200">・${GENIE_WISH_LABEL[w] || w}</span>`).join('<br>');   
    
    
    if (item.seteff) {
        let _g = item.seteff.slice(0, 2);
        let _lines = (SHERINE_SET_TEXT[_g] || []).map(t => `<span class="text-green-200">・${t}</span>`).join('<br>');
        let _legacy = d.remains ? '' : `<br><span class="text-amber-300 text-sm">（舊詞綴：已不計入套裝效果，可請席琳神殿的菈克希絲拆分為遺骸）</span>`;
        desc = `<span class="c-sherine font-bold">✦ 席琳套裝效果：${_g}</span><br>${_lines}${_legacy}`
             + (desc ? `<br>${desc}` : '');
    }
    if(d.type === 'wpn') {
        desc += `<br><span class="text-orange-300">小型傷害: ${d.dmgS} / 大型傷害: ${d.dmgL}</span>`;
        
        
        let isRanged = (d.ranged === true);
        let hitLabel = isRanged ? "遠距離命中" : "近距離命中";
        let dmgLabel = isRanged ? "遠距離傷害" : "近距離傷害";

        
        if(d.hit) desc += ` / ${hitLabel}: ${formatBonus(d.hit)}`;
        if(d.dmgBonus !== undefined) desc += ` / ${dmgLabel}: ${formatBonus(d.dmgBonus)}`; 
        
        if(d.mdmg) desc += ` / 魔法傷害: ${formatBonus(d.mdmg)}`;
        
        if (typeof atkSpdApm === 'function' && typeof player !== 'undefined' && player && player.cls && atkSpdFamily(item.id)) {   
            let _apm = atkSpdApm(player, item.id);
            if (_apm) desc += `<br><span class="text-orange-200">攻擊速度: 每分鐘 ${_apm} 次（${player.avatar || '依職業性別'}）</span>`;
            
            if (typeof hitstunTicks === 'function' && typeof castIntervalTicks === 'function') {
                let _castTicks = castIntervalTicks(player);
                desc += `<br><span class="text-slate-400 text-xs">硬直 ${(hitstunTicks(player)/10).toFixed(1)}秒 · 施法速度每分鐘 ${(600/_castTicks).toFixed(1)} 次（間隔 ${(_castTicks/10).toFixed(1)}秒）</span>`;
            }
        }

        
        if(d.eff === 'mp_drain' || d.mpOnHit) {
            let en = capEn(item.en, d);
            let mpGain = mpOnHitAmount(d, en);   
            let _grow = (d.mpOnHitAmt == null) ? '（+7 起每強化 +1）' : '';   
            desc += `<br><span class="text-sky-300">命中時恢復 ${mpGain} 點 MP${_grow}。</span>`;
        }
        if(d.mpROverSafe) {
            let en = capEn(item.en, d);
            let mpRegen = (d.mpR || 0) + Math.max(0, en - (d.safe || 0)) * d.mpROverSafe;
            desc += `<br><span class="text-sky-300">MP自然恢復 ${mpRegen}（+0 為 ${d.mpR || 0}，+${(d.safe || 0) + 1} 起每強化 +${d.mpROverSafe}）。</span>`;
        }
        if(d.extraMpPerEn) {
            let en = capEn(item.en, d);
            desc += `<br><span class="text-sky-300">額外魔法點數 +${en * d.extraMpPerEn}（每強化 +${d.extraMpPerEn}）。</span>`;
        }
        if(d.meleeHitPerEn) {
            let en = capEn(item.en, d);
            desc += `<br><span class="text-sky-300">近距離命中 +${en * d.meleeHitPerEn}（每強化 +${d.meleeHitPerEn}）。</span>`;
        }
    }
    if(d.type === 'arm' || d.type === 'acc') {
        
        if(d.ac !== undefined) desc += `<br><span class="text-blue-300">防禦(AC): ${d.ac >= 0 ? '-' + d.ac : '+' + (-d.ac)}</span>`;   
        let isRanged = (d.ranged === true);
        let hitLabel = isRanged ? "遠距離命中" : "近距離命中";
        let dmgLabel = isRanged ? "遠距離傷害" : "近距離傷害";
        if(d.hit !== undefined)        desc += ` / ${hitLabel}: ${formatBonus(d.hit)}`;
        if(d.dmgBonus !== undefined)   desc += ` / ${dmgLabel}: ${formatBonus(d.dmgBonus)}`;
        if(d.mr || d.mrPerEn) { let _en = capEn(item.en, d); desc += ` / 魔防(MR): ${formatBonus((d.mr||0) + (d.mrPerEn||0)*_en)}` + (d.mrPerEn ? `（每強化 +${d.mrPerEn}）` : ''); }
        if(d.resFire)  desc += ` / 火屬性抗性: ${formatBonus(d.resFire)}`;
        if(d.resWater) desc += ` / 水屬性抗性: ${formatBonus(d.resWater)}`;
        if(d.resWind)  desc += ` / 風屬性抗性: ${formatBonus(d.resWind)}`;
        if(d.resEarth) desc += ` / 地屬性抗性: ${formatBonus(d.resEarth)}`;
        if(d.resNone)  desc += ` / 無屬性抗性: ${formatBonus(d.resNone)}（只對魔法）`;   
        if(d.meleeHit)  desc += ` / 近距離命中: ${formatBonus(d.meleeHit)}`;
        if(d.rangedHit) desc += ` / 遠距離命中: ${formatBonus(d.rangedHit)}`;
        if(d.meleeDmg)  desc += ` / 近距離傷害: ${formatBonus(d.meleeDmg)}`;
        if(d.rangedDmg) desc += ` / 遠距離傷害: ${formatBonus(d.rangedDmg)}`;
        
        if(d.petDmg || d.petHit) {
            let en = capEn(item.en, d);
            let _pd = (d.petDmg || 0) + en, _ph = (d.petHit || 0) + en, _parts = [];
            if(_pd > 0) _parts.push('額外傷害 +' + _pd);
            if(_ph > 0) _parts.push('額外命中 +' + _ph);
            if(_parts.length) desc += `<br><span class="text-amber-300">裝備的寵物${_parts.join('、')}（每強化 +1，上限 +5）。</span>`;
        }
        
        if(d.petAc || d.petMr || d.petInt || d.petWis) {
            let en = capEn(item.en, d);
            let _parts = [];
            if(d.petAc) _parts.push('防禦 -' + ((d.petAc || 0) + en));
            if(d.petMr) _parts.push('魔法防禦 +' + d.petMr);
            if(d.petInt) _parts.push('智力 +' + d.petInt + '（技能傷害 +' + d.petInt + '）');
            if(d.petWis) _parts.push('精神 +' + d.petWis + '（MP上限 +' + (d.petWis * 5) + '·MP恢復 +' + d.petWis + '）');
            if(_parts.length) desc += `<br><span class="text-amber-300">裝備的寵物${_parts.join('、')}（每強化 防禦再 -1，上限 +5）。</span>`;
        }
        
        if(d.armguard && !d.noEnhance) {
            let en = capEn(item.en, d);
            let ag = d.armguard;
            let thresholds = Array.isArray(ag.th) ? ag.th : [0, 0, 0];
            let tier = en >= 9 ? thresholds[2] : en >= 7 ? thresholds[1] : en >= 5 ? thresholds[0] : 0;
            let val = (ag.base || 0) + tier;
            let perEnHp = en * 10;
            if(ag.stat === 'mhp') desc += `<br><span class="text-amber-300">HP +${val + perEnHp}（特效 +${val}、每強化 HP+10 共 +${perEnHp}）</span>`;
            else if(ag.stat && ag.stat !== 'none' && val) { let _agLbl = ag.stat === 'dr' ? '額外減傷' : ag.stat === 'magicDmg' ? '魔法傷害' : ag.stat === 'rangedDmg' ? '遠距離傷害' : ag.stat === 'meleeDmg' ? '近距離傷害' : ag.stat; desc += `<br><span class="text-amber-300">${_agLbl} +${val}　HP +${perEnHp}（每強化+1，HP+10）</span>`; }
            else desc += `<br><span class="text-amber-300">HP +${perEnHp}（每強化+1，HP+10）</span>`;   
        }
    }

    
    if (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') {
        let _eff = [];
        if (d.unBonus) _eff.push('不死／狼人加成（額外造成1D20傷害）');   
        if (d.eff === 'pierce')     _eff.push('穿透 ' + (d.pierceChance !== undefined ? d.pierceChance : 100) + '%（命中後追加攻擊另一名敵人）');
        if (d.alsoPierce)           _eff.push('穿透 ' + (d.pierceChance !== undefined ? d.pierceChance : 100) + '%（命中後追加攻擊另一名敵人）');   
        if (d.eff === 'moonburst')  _eff.push('月光爆裂（命中時8%造成1D30＋強化×2風屬性魔法傷害·受魔法傷害公式與MR影響）');
        if (d.eff === 'dice_death') _eff.push('即死（命中時1%使非首領目標死亡）');
        if (d.eff === 'haste')      _eff.push('自我加速（裝備時常駐加速）');
        if (d.eff === 'crush')      _eff.push('重擊（提高重擊機率，重擊取武器最大傷害）');
        if (d.eff === 'cleave')     _eff.push('切割（重擊時攻速+20%，持續2秒）');
        if (d.eff === 'combo')      _eff.push('雙擊 ' + (d.comboRate || 0) + '%（追加一次完整一般攻擊）');
        if (d.weakExpose)           _eff.push('弱點曝光（命中12%疊加，供屠宰者增傷）');   
        if (d.vampPct)              _eff.push('吸取HP ' + Math.round(d.vampPct * 100) + '%（依本次傷害恢復）');
        if (d.ignHardSkin)          _eff.push('貫穿（無視硬皮額外減傷）');   
        if (d.redSpecter)           _eff.push('紅惡靈逆襲（4%＋每強化1%，造成水魔傷並吸取10%HP）');   
        if (d.blueSpecter)          _eff.push('藍惡靈奪魔（4%＋每強化1%，恢復3D6 MP）');   
        if (d.rapidfire)            _eff.push('連射 ' + d.rapidfire + '%（追加1～3箭，每箭30%傷害）');
        if (d.block)                _eff.push('格檔 ' + d.block + '%（重擊時依此機率減半傷害；一般攻擊為上述機率的30%）');
        if (d.immStone)             _eff.push('免疫石化');
        if (d.immPoison)            _eff.push('免疫中毒');
        if (d.unique)               _eff.push('唯一（最多裝備1個）');
        if (d.eff === 'magicstrike') _eff.push('魔擊（攻擊時依力量觸發必中重擊）');
        if (d.eff === 'magicburst') _eff.push('魔爆（傷害魔法時依智力觸發，追加該次總傷害30%的無屬性傷害）');   
        if (d.meleeHitSpell)        _eff.push('命中施法（攻擊命中時施放' + (d.meleeHitSpell.skn || '附加法術') + '）');
        if (d.spellProc) {
            let _spellRate = (d.procRateBase || 1) + (d.procRatePerEn || 0) * capWpnEn(item.en || 0);
            _eff.push(`攻擊施法 ${_spellRate}%（觸發${d.spellProc.skn || '附加法術'}）`);
        }
        if (d.procSkill) {
            let _procName = (DB.skills[d.procSkill] && DB.skills[d.procSkill].n) || '技能';
            let _procRate = (d.procRateBase || 1) + (d.procRatePerEn || 0) * capWpnEn(item.en || 0);
            _eff.push(`${d.procOnHit ? '命中施法' : '攻擊施法'} ${_procRate}%（觸發${_procName}）`);
        }
        if (d.procSkill2 && d.procSkill2.skId) _eff.push(`攻擊施法 ${d.procSkill2.rate || 5}%（觸發${(DB.skills[d.procSkill2.skId] && DB.skills[d.procSkill2.skId].n) || '技能'}）`);   
        if (d.procPoisonPct) _eff.push(`附毒（命中附加每秒該次傷害${d.procPoisonPct.pct || 50}%的中毒，最多1層，持續${d.procPoisonPct.dur || 6}秒）`);   
        if (d.iaiCrit) _eff.push('居合必定爆擊');   
        if (d.heavyBonusDmg) _eff.push(`重擊時額外傷害+${d.heavyBonusDmg}`);   
        if (d.procStatusSkill) {
            let _statusName = (DB.skills[d.procStatusSkill.skId] && DB.skills[d.procStatusSkill.skId].n) || '異常狀態';
            _eff.push(`異常攻擊 ${d.procStatusSkill.rate || 0}%（命中時造成${_statusName}）`);
        }
        if (d.procStatus && d.procStatus.kind) _eff.push(`異常攻擊 ${d.procStatus.rate || 0}%（攻擊時使目標${(typeof STATUS_NAME !== 'undefined' && STATUS_NAME[d.procStatus.kind]) || '異常狀態'} ${d.procStatus.dur || 6} 秒）`);   
        if (d.procPoison)            _eff.push(`中毒 ${d.procPoison.rate || 0}%（命中時使目標中毒${d.procPoison.dur ? `，持續${d.procPoison.dur}秒` : ''}）`);
        else if (d.procPoisonRate)   _eff.push(`中毒 ${d.procPoisonRate}%（命中時使目標中毒）`);
        if (d.procInstakill) {
            let _ik = d.procInstakill, _ikCond = _ik.tag === 'undead' ? '不死系' : (_ik.hpBelow ? `HP低於${Math.round(_ik.hpBelow * 100)}%` : '非首領');
            _eff.push(`即死 ${Math.round((_ik.p || 0) * 100)}%（命中${_ikCond}目標時發動）`);
        }
        if (d.procBonusDmg)          _eff.push(`額外傷害 ${d.procBonusDmg.rate}%（攻擊時追加${d.procBonusDmg.dmg}點傷害）`);
        if (d.procDmgReduce)         _eff.push(`傷害減免 ${d.procDmgReduce.rate}%（受傷時減少${d.procDmgReduce.amount}點傷害）`);
        if (d.allLures)              _eff.push('視為持有全部誘捕狀態');
        if (d.eleBonusDmg) {
            let _bonusEleName = { fire:'火', water:'水', wind:'風', earth:'地' }[d.eleBonusDmg.ele] || '特定屬性';
            _eff.push(`屬性專攻（攻擊${_bonusEleName}屬性敵人時額外傷害+${d.eleBonusDmg.dmg || d.eleBonusDmg.add || 0}）`);
        }
        if (d.counterAllEle)         _eff.push('一般攻擊剋制所有屬性敵人');
        if (d.counterEles)           _eff.push(`一般攻擊剋制${d.counterEles.map(e => ({ earth: '地', wind: '風', fire: '火', water: '水' }[e] || e)).join('、')}屬性敵人（×1.4）`);
        if (d.procBurn)              _eff.push(`灼燒${d.procBurn.rate ? ` ${d.procBurn.rate}%` : ''}（命中後每秒${d.procBurn.dmg || 10}點火傷，持續${d.procBurn.dur || 6}秒）`);
        if (d.onHitEleDmg) {
            let _eleName = { fire:'火焰', water:'寒冰', wind:'風雷', earth:'大地', none:'無屬性' }[d.onHitEleDmg.ele] || '屬性';
            _eff.push(`${_eleName}附傷${d.onHitEleDmg.rate ? ` ${d.onHitEleDmg.rate}%` : ''}（命中時追加${d.onHitEleDmg.dmg}點傷害）`);
        }
        if (d.freeChill)             _eff.push('施放寒冰氣息不消耗魔力');
        if (d.windHelm)              _eff.push('施放加速術／強力加速術不消耗魔力（裝備或放在背包皆有效）');   
        if (d.noConsume && d.isArrow) _eff.push('箭矢不會消耗');
        if (d.oneHand && d.isBow)    _eff.push('可單手持握');
        if (d.ele && d.ele !== 'none') {
            let _wpnEleName = { fire:'火', water:'水', wind:'風', earth:'地' }[d.ele] || d.ele;
            _eff.push('一般攻擊化為' + _wpnEleName + '屬性');
        }
        if (d.skillDmgMult) {
            let _skillNames = Object.keys(d.skillDmgMult).map(skId => `${(DB.skills[skId] && DB.skills[skId].n) || skId}×${d.skillDmgMult[skId]}`);
            if (_skillNames.length) _eff.push('技能增幅（' + _skillNames.join('、') + '）');
        }
        if (d.autoCastMpMult && d.autoCastMpMult > 1) _eff.push(`自動施法代價（MP消耗×${d.autoCastMpMult}）`);
        if (d.autoCastDmgMult && d.autoCastDmgMult > 1) _eff.push(`自動施法增幅（傷害×${d.autoCastDmgMult}）`);
        if (d.silencedBonusDmg)      _eff.push(`沉默專攻（攻擊沉默目標額外傷害+${d.silencedBonusDmg}）`);
        if (d.poisonedBonusDmg)      _eff.push(`中毒專攻（攻擊中毒目標額外傷害+${d.poisonedBonusDmg}）`);
        if (d.slowedBonusDmg)        _eff.push(`緩速專攻（攻擊緩速目標額外傷害+${d.slowedBonusDmg}）`);
        if (d.immParalyzeBonusDmg)   _eff.push(`強韌專攻（攻擊免疫麻痺目標額外傷害+${d.immParalyzeBonusDmg}）`);
        if (typeof weaponHasBleed === 'function' && weaponHasBleed(item.id)) _eff.push('出血（命中疊加8秒流血，每秒造成該次傷害' + (20 + ((DB.items[item.id] || {}).relicBleedBonus || 0)) + '%）');    
        if (typeof getWeaponTags === 'function' && getWeaponTags(item.id).includes('單手劍')) _eff.push('反擊（受一般攻擊命中時50%反擊；格檔時必定）');
        if (typeof getWeaponTags === 'function' && getWeaponTags(item.id).includes('武士刀')) _eff.push('居合（無盾且迴避／敵人未命中時50%反擊）');
        if (typeof getWeaponTags === 'function' && getWeaponTags(item.id).includes('單手鈍器')) _eff.push('鈍擊（命中時延遲目標攻擊1秒）');
        if (typeof getWeaponTags === 'function' && getWeaponTags(item.id).includes('雙刀')) _eff.push('雙刃（有機率造成雙倍傷害）');
        if (typeof getWeaponTags === 'function' && getWeaponTags(item.id).includes('鋼爪')) _eff.push('重擊 +5%（重擊取武器最大傷害）');
        if (typeof WAND_LIGHTARROW_IDS !== 'undefined' && isResonanceWeapon(item.id)) _eff.push('共鳴（依智力觸發光箭並回魔；魔擊精通改為依力量觸發魔擊，不再光箭回魔）');
        _eff.push(...weaponPurposeLabels(d));
        if (d.relic) _eff.push(...relicPurposeLabels(d));
        _eff = dedupeGeneratedTooltipEffects([...new Set(_eff)], d, { main:true });
        _eff = filterClassicEffLabels(_eff, d);   
        if (_eff.length) desc += `<br><span class="text-rose-300 font-bold">特效：${_eff.join(' / ')}</span>`;
    }
    

    
    let statsArr = [];
    if(d.str) statsArr.push(`力量(STR)${formatBonus(d.str)}`);
    if(d.dex) statsArr.push(`敏捷(DEX)${formatBonus(d.dex)}`);
    if(d.con) statsArr.push(`體質(CON)${formatBonus(d.con)}`);
    if(d.int) statsArr.push(`智力(INT)${formatBonus(d.int)}`);
    if(d.wis) statsArr.push(`精神(WIS)${formatBonus(d.wis)}`);
    if(d.cha) statsArr.push(`魅力(CHA)${formatBonus(d.cha)}`);
    if(d.mhp) statsArr.push(`HP上限${formatBonus(d.mhp)}`);
    if(d.mmp) statsArr.push(`MP上限${formatBonus(d.mmp)}`);
    if(d.hpR) statsArr.push(`HP恢復${formatBonus(d.hpR)}`);
    if(d.mpR) statsArr.push(`MP恢復${formatBonus(d.mpR)}`);
    
    if(d.mdmg && d.type !== 'wpn') statsArr.push(`魔法傷害${formatBonus(d.mdmg)}`);
    if(d.extraMp) statsArr.push(`額外魔法點數${formatBonus(d.extraMp)}`);
    if(d.magicHit) statsArr.push(`魔法命中${formatBonus(d.magicHit)}`);
    if(d.extraDmg) statsArr.push(`額外傷害${formatBonus(d.extraDmg)}`);
    if(d.extraHit) statsArr.push(`額外命中${formatBonus(d.extraHit)}`);
    if(d.dr) {
        
        let _drGrow = d.drEnFrom7Max3 ? Math.min(3, Math.max(0, (typeof capEn === 'function' ? capEn(item && item.en, d) : (item && item.en) || 0) - 6)) : 0;
        statsArr.push(`傷害減免${formatBonus(d.dr + _drGrow)}` + (d.drEnFrom7Max3 ? `（強化 +7 起每 +1 再增加 1，最高 +${d.dr + 3}）` : ''));
    }
    if(d.er) statsArr.push(`迴避(ER)${formatBonus(d.er)}`);
    if(d.weightCap) statsArr.push(`負重上限${formatBonus(d.weightCap)}`);
    if(d.potionBonus) statsArr.push(`藥水恢復量+${d.potionBonus}%`);
    if(d.expBonus) statsArr.push(`經驗值獲得量+${d.expBonus}%`);
    if(d.goldBonus) statsArr.push(`金幣獲得量+${d.goldBonus}%`);

    
    if(d.abnormalResist) statsArr.push(`異常狀態抵抗+${d.abnormalResist}%`);
    if(d.freezeResist) statsArr.push(d.freezeResist >= 100 ? '免疫冰凍' : `冰凍抵抗+${d.freezeResist}%`);
    if(d.stunResist) statsArr.push(d.stunResist >= 100 ? '免疫暈眩' : `暈眩抵抗+${d.stunResist}%`);
    if(d.sleepResist) statsArr.push(d.sleepResist >= 100 ? '免疫睡眠' : `睡眠抵抗+${d.sleepResist}%`);
    if(d.immParalyze) statsArr.push('免疫麻痺');
    if(d.immSlow) statsArr.push('免疫緩速');
    if(d.immBurn) statsArr.push('免疫灼燒');
    if(d.immFreeze) statsArr.push('免疫冰凍');
    if(d.immStun) statsArr.push('免疫暈眩');
    if(d.immSleep) statsArr.push('免疫睡眠');
    if(d.paralyzeResist) statsArr.push(d.paralyzeResist >= 100 ? '免疫麻痺' : `麻痺抵抗+${d.paralyzeResist}%`);
    if(d.slowResist) statsArr.push(d.slowResist >= 100 ? '免疫緩速' : `緩速抵抗+${d.slowResist}%`);
    if(d.poisonResist) statsArr.push(d.poisonResist >= 100 ? '免疫中毒' : `中毒抵抗+${d.poisonResist}%`);
    
    if (statsArr.length > 0) {
        
        if (!desc.includes('<br>')) desc += '<br>';
        else desc += ' / ';
        desc += `<span class="text-violet-400 font-bold">${statsArr.join(' / ')}</span>`;
    }
    

    if(item.bless) {
        if(item.bless === 'cursed') {
            let _ct;
            if(d.type === 'wpn') _ct = '額外傷害-1，命中-1，額外魔法點數-2';
            else { let _acc = (d.slot==='ring'||d.slot==='amulet'||d.slot==='belt'||d.slot==='ear'); _ct = _acc ? '防禦(AC)+1，魔防(MR)-1' : '防禦(AC)+1，傷害減免-1'; }
            desc += `<br><span class="c-cursed">詛咒的：${_ct}</span>`;
        } else {
            let _bt;
            if(d.type === 'wpn') _bt = '額外傷害+1，額外魔法點數+2，額外命中+1';
            else { let _acc = (d.slot==='ring'||d.slot==='amulet'||d.slot==='belt'||d.slot==='ear'); _bt = _acc ? '防禦(AC)-1，魔防(MR)+1' : '防禦(AC)-1，傷害減免+1'; }
            desc += `<br><span class="text-yellow-400">祝福的：${_bt}</span>`;
        }
    }
    if(item.anc) {
        let _acc = (d.slot==='ring'||d.slot==='amulet'||d.slot==='belt'||d.slot==='ear');
        let _slot = (d.type === 'wpn') ? 'wpn' : (_acc ? 'acc' : 'arm');
        let _v = (item.anc === true) ? 'ancient' : item.anc;
        let _at;
        if(_slot === 'wpn')      _at = (_v==='eternal') ? '額外傷害+4' : (_v==='immortal') ? '額外命中+4' : (_v==='primordial') ? '魔法傷害+2' : '額外傷害+2，魔法傷害+1';
        else if(_slot === 'arm') _at = (_v==='eternal') ? '防禦(AC)-2' : (_v==='immortal') ? '迴避(ER)+2' : (_v==='primordial') ? '魔防(MR)+4' : '傷害減免+2';
        else                     _at = (_v==='eternal') ? '額外傷害+1，防禦(AC)-1' : (_v==='immortal') ? '額外傷害+1，額外命中+1' : (_v==='primordial') ? '魔防(MR)+2，額外魔法點數+2' : '傷害減免+1，魔防(MR)+1';
        desc += `<br><span class="${ancColorClass(item.anc)}">${ancName(item.anc)}：${_at}</span>`;
    }
    let _aff = getAttrAffix(item.attr);
    if(_aff) {
        let eleName = { fire:'火', water:'水', wind:'風', earth:'地' }[_aff.ele];
        let counterName = { fire:'地', water:'火', wind:'水', earth:'風' }[_aff.ele];
        desc += `<br><span class="c-attr-${attrCanon(item.attr)}">${_aff.n}（屬性第${_aff.tier}階）：額外傷害+${_aff.dmg}、額外魔法點數+${_aff.mp}，一般攻擊轉為${eleName}屬性（剋${counterName} ×1.4）。</span>`;   
    }
    let _attrMagic = getAttrMagicProc(item);
    if (_attrMagic) {
        let _attrMagicName = (DB.skills[_attrMagic.skId] && DB.skills[_attrMagic.skId].n) || _attrMagic.skId;
        let _attrMagicStars = '★'.repeat(_attrMagic.star);
        let _attrMagicRateNote = _attrMagic.star > 1 ? `（基礎 ${_attrMagic.baseRate}% × ${_attrMagic.star}）` : '';
        desc += `<br><span class="text-yellow-300 font-bold">${_attrMagicStars} 屬性附加魔法：攻擊時 ${_attrMagic.rate}% 機率觸發${_attrMagicName}${_attrMagicRateNote}。</span>`;
    }

    
    
    if (d.grantSkills && d.grantSkills.length) {
        let _gsk = d.grantSkills.map(sk => (DB.skills[sk] && DB.skills[sk].n) || sk).join('、');
        desc += `<br><span class="text-emerald-300 font-bold">可額外使用魔法：${_gsk}</span>`;
        desc += `<br><span class="text-slate-400 text-xs">${d.grantSkillsEquipOnly ? '必須裝備才可使用。' : '騎士／王族／戰士放在背包即可使用；其他職業需裝備。'}</span>`;
    }

    
    if (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') {
        const _EQ_CLASSES = [['knight','騎士'], ['elf','妖精'], ['mage','法師'], ['dark','黑暗妖精'], ['illusion','幻術士'], ['dragon','龍騎士'], ['warrior','戰士'], ['royal','王族']];
        let _logos = _EQ_CLASSES
            .filter(([c]) => isRelic(d) ? reqAllowsClass(d, c) : (c === 'dark') ? darkEquipOk(d, item.id) : (c === 'illusion') ? illusionEquipOk(d, item.id) : (c === 'dragon') ? dragonEquipOk(d, item.id) : (c === 'warrior') ? warriorEquipOk(d, item.id) : (c === 'royal') ? royalEquipOk(d, item.id) : reqAllowsClass(d, c))   
            .map(([, nm]) => `<img src="assets/logo/${nm}icon.webp" alt="${nm}" title="${nm}" class="class-eq-icon" onerror="this.style.display='none';">`)
            .join('');
        if (_logos) desc += `<br><span class="text-slate-400">適用職業：</span>${_logos}`;
    }

    
    if ((d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') && ITEM_WEIGHTS[d.n] !== undefined) {
        desc += `<br><span class="text-amber-300">重量: ${ITEM_WEIGHTS[d.n]}</span>`;
    }

    
    if (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') {
        if (d.noEnhance) desc += `<br><span class="text-rose-300 font-bold">無法強化</span>`;
        else desc += `<br><span class="text-slate-400">安定值: ${d.safe || 0}</span>`;
    }

    return desc;
}

function compareCardHTML(eqItem, slotLabel) {
    let ed = DB.items[eqItem.id];
    if(!ed) return `<div class="text-emerald-300 text-xs font-bold mb-1">【${slotLabel}】</div><div class="text-slate-500 text-sm">（無資料）</div>`;
    let glow = getGlowClass(eqItem, ed);
    let icon = `<img src="${getIconUrl(ed)}" onerror="this.style.display='none';" class="w-7 h-7 mr-2 object-contain pointer-events-none ${glow}">`;
    let header = `<div class="flex items-center font-bold text-lg ${getItemColor(eqItem)} border-b border-slate-700 pb-2 mb-2">${icon}<span>${getItemFullName(eqItem)}</span></div>`;
    let body = buildItemDescHTML(eqItem);
    return `<div class="text-emerald-300 text-xs font-bold mb-1">【${slotLabel}】</div>${header}<div class="text-sm text-slate-300 leading-relaxed">${body}</div>`;
}

function openModal(item, isEq, slot) {
    let d = DB.items[item.id];
    if(!d) return;
    if (!isEq && item.id === 'candle') { startRespec(); return; }   

    let lockIcon = item.lock ? '🔒' : '🔓';
    let lockBtnHTML = !isEq ? `<span id="modal-lock-icon" class="text-xl cursor-pointer hover:text-red-400" onclick="toggleLock('${item.uid}')">${lockIcon}</span>` : '';
    
    let imgUrl = getIconUrl(d);
    
    let glowClass = getGlowClass(item, d);
    let iconHtml = `<img src="${imgUrl}" onerror="this.style.display='none';" class="w-8 h-8 mr-2 object-contain pointer-events-none ${glowClass}">`;
    
    let _legendTag = (d && d.legend) ? ` <span class="c-legend text-sm font-bold border border-amber-600/70 rounded px-1.5 py-0.5">傳說</span>` : '';   
    document.getElementById('modal-item-name').innerHTML = `<div class="flex items-center">${iconHtml}<span>${getItemFullName(item)}${_legendTag}</span></div> ${lockBtnHTML}`;
    document.getElementById('modal-item-name').className = `text-2xl font-bold mb-3 border-b border-slate-600 pb-3 flex justify-between items-center ${getItemColor(item)}`;
    
    let desc = buildItemDescHTML(item);
    let _modalEquipItem = d.type === 'wpn' || d.type === 'arm' || d.type === 'acc';
    let _modalCanEquip = !_modalEquipItem || checkCanEquip(item);
    if (!isEq && _modalEquipItem && !_modalCanEquip) desc += `<br><span class="text-red-400 font-bold">無法裝備${(window.__afkEquipWhy && window.__afkEquipWhy(item)) ? '：' + window.__afkEquipWhy(item) : (d.reqAvatar ? `：僅限${d.reqAvatar}` : '')}</span>`;  
    
    let sellPrice = getSellPrice(item);

    
    if (!isEq) {
         desc += `<br><span class="text-yellow-400 mt-2 block">販賣價格: ${sellPrice} 金幣</span>`;
    }
    
    document.getElementById('modal-item-desc').innerHTML = desc;
    
    let act = '';
    if (isEq) {
        
        if (item.bless === 'cursed') {
            act += `<button class="col-span-2 w-full btn border-slate-600 bg-slate-700 text-slate-400 py-3 text-lg font-bold cursor-not-allowed" disabled title="被詛咒的裝備無法卸下，需先解除詛咒">🔒 詛咒中・無法卸除</button>`;
        } else {
            act += `<button class="col-span-2 w-full btn border-red-700 bg-red-900 hover:bg-red-800 text-red-200 py-3 text-lg font-bold" onclick="unequipItem('${slot}')">卸除</button>`;
        }
    } else {
        if(d.type === 'pot' || d.type === 'skillbk' || ((d.type === 'misc' || d.type === 'etc') && d.eff && !d.noUse)) {   
            act += `<button class="col-span-2 w-full btn border-green-700 bg-emerald-800 hover:bg-emerald-700 text-green-100 py-3 text-lg font-bold" onclick="useItem('${item.uid}')">使用</button>`;
            if (d.batchUse && item.cnt > 1) act += `<button class="col-span-2 w-full btn border-sky-700 bg-sky-900 hover:bg-sky-800 text-sky-100 py-3 text-lg font-bold" onclick="batchUseItem('${item.uid}')">批量使用（可輸入數量）</button>`;   
        }
        if(d.type === 'scroll') {
            act += `<button class="col-span-2 w-full btn border-green-700 bg-emerald-800 hover:bg-emerald-700 text-green-100 py-3 text-lg font-bold" onclick="useItem('${item.uid}')">使用卷軸</button>`;
        }
        if(d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') {
            if (_modalCanEquip) act += `<button class="col-span-2 w-full btn border-blue-700 bg-blue-900 hover:bg-blue-800 text-blue-200 py-3 text-lg font-bold" onclick="equipItem(${JSON.stringify(item).replace(/"/g, '&quot;')})">裝備</button>`;
            else act += `<button class="col-span-2 w-full btn border-red-900 bg-red-950 text-red-400 py-3 text-lg font-bold cursor-not-allowed" disabled>${(window.__afkEquipWhy && window.__afkEquipWhy(item, true)) || ('無法裝備' + (d.reqAvatar ? `・僅限${d.reqAvatar}` : ''))}</button>`;  
        }
        
        
        if (!item.lock) {
            act += `<button class="btn border-orange-700 bg-orange-900 hover:bg-orange-800 py-2 text-base font-bold" onclick="sellItem('${item.uid}', 1, ${sellPrice})">販賣</button>
                    <button class="btn border-orange-700 bg-orange-900 hover:bg-orange-800 py-2 text-base font-bold" onclick="sellItem('${item.uid}', ${item.cnt}, ${sellPrice})">全部賣出</button>`;
        }
    }

    
    if (((d.type === 'wpn' && !d.isArrow) || d.type === 'arm' || d.type === 'acc') && !isMaxEnhanced(item) && !d.noEnhance) {   
        act += `<button class="col-span-2 w-full btn border-purple-700 bg-purple-900 hover:bg-purple-800 text-purple-200 py-3 text-lg font-bold mt-2" onclick="showEnhanceOptions('${item.uid}', ${isEq})">強化</button>`;
    }

    
    
    if (!isEq && !(DB.items[item.id] && DB.items[item.id].noJunk)) {   
        let locked = !!item.lock;
        let checked = (item.junk && !locked) ? 'checked' : '';
        act += `<label class="col-span-2 w-full btn ${locked ? 'border-slate-700 bg-slate-800/50 opacity-50 cursor-not-allowed' : 'border-amber-700 bg-amber-950 hover:bg-amber-900 cursor-pointer'} py-2 text-base font-bold flex items-center justify-center gap-2 mt-2">`
             + `<input type="checkbox" class="w-4 h-4" ${checked} ${locked ? 'disabled' : ''} onchange="toggleJunk('${item.uid}')">`
             + `<span class="text-amber-200">標記為廢品${locked ? '（鎖定中無法標記）' : ''}</span></label>`;
    }

    document.getElementById('modal-actions').innerHTML = act;

    
    let _cmp = document.getElementById('modal-compare');
    if(_cmp) {
        const SLOT_LABEL = { wpn:'武器', offwpn:'副手武器', helm:'頭盔', armor:'盔甲', shin:'脛甲', shield:'副手', cloak:'斗篷', tshirt:'內衣', gloves:'手套', boots:'鞋子', ring1:'戒指 1', ring2:'戒指 2', ring3:'戒指 3', ring4:'戒指 4', amulet:'項鍊', ear1:'耳環 1', ear2:'耳環 2', belt:'腰帶' };   
        if(!isEq && !d.isArrow && d.slot !== 'petwpn' && d.slot !== 'petarm' && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc')) {   
            let slots = (d.type === 'wpn') ? ['wpn'] : (d.slot === 'ring' ? ['ring1','ring2','ring3','ring4'] : (d.slot === 'ear' ? ['ear1','ear2'] : [d.slot]));
            let cards = slots.map(sl => {
                let eq = player.eq[sl];
                let label = SLOT_LABEL[sl] || sl;
                return eq ? compareCardHTML(eq, label)
                          : `<div class="text-emerald-300 text-xs font-bold mb-1">【${label}】</div><div class="text-slate-500 text-sm">（此欄位目前未裝備）</div>`;
            });
            _cmp.innerHTML = `<div class="text-slate-300 text-sm font-bold border-b border-slate-600 pb-2 mb-3">目前裝備中（比對）</div>`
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
            logSys(`<span class="text-red-400 font-bold">強化卷軸不足。</span>`);
            return;
        }
        activeScroll = scrollNorm;
        doEnhance(item.uid, isEq);
        return;
    }
    
    
    if (!scrollNorm && !scrollBless && !scrollCurse) {
        logSys(`<span class="text-red-400 font-bold">強化卷軸不足。</span>`);
        return;
    }
    
    
    document.getElementById('modal-item-name').innerHTML = `強化 ${getItemFullName(item)}`;
    document.getElementById('modal-item-name').className = `text-xl font-bold mb-3 border-b border-slate-600 pb-3 text-purple-300`;
    document.getElementById('modal-item-desc').innerHTML = "請選擇你要使用的強化卷軸：";
    
    let act = '';
    if (scrollNorm) {
        act += `<button class="col-span-2 w-full btn border-slate-600 bg-slate-800 hover:bg-slate-700 py-3 text-base font-bold text-white shadow" onclick="executeEnhance('${scrollNorm.uid}', '${item.uid}', ${isEq})">使用 ${DB.items[scrollNorm.id].n} (擁有: ${scrollNorm.cnt})</button>`;
    }
    if (scrollBless) {
        act += `<button class="col-span-2 w-full btn border-yellow-600 bg-yellow-900 hover:bg-yellow-800 py-3 text-base font-bold text-yellow-300 shadow" onclick="executeEnhance('${scrollBless.uid}', '${item.uid}', ${isEq})">使用 ${DB.items[scrollBless.id].n} (擁有: ${scrollBless.cnt})</button>`;
    }
    if (scrollCurse) {
        act += `<button class="col-span-2 w-full btn border-red-800 bg-red-950 hover:bg-red-900 py-3 text-base font-bold c-cursed shadow" onclick="executeCurseDeEnhance('${item.uid}', ${isEq}, '${scrollCurseId}')">使用 ${DB.items[scrollCurse.id].n} (擁有: ${scrollCurse.cnt})｜強化值 -1</button>`;
    }
    
    
    let safe = d.safe || 0;
    if (scrollNorm && (d.type === 'wpn' || d.type === 'arm')) {
        let _cur = Number(item.en) || 0;
        let _max = Math.min(enhanceCap(d), Math.max(safe, _cur) + 6);   
        let _def = Math.min(_max, Math.max(safe, _cur + 1));
        let _opts = '';
        for (let _t = _cur + 1; _t <= _max; _t++) {
            _opts += `<option value="${_t}" ${_t === _def ? 'selected' : ''}>+${_t}${_t <= safe ? '（安定）' : ''}</option>`;
        }
        act += `<div class="col-span-2 flex gap-2 mt-2">`
            + `<button class="flex-1 btn border-blue-600 bg-blue-900 hover:bg-blue-800 py-3 text-base font-bold text-blue-300 shadow" onclick="executeAutoSafeEnhance('${item.uid}', ${isEq}, '${scrollNormId}', Number(document.getElementById('auto-enh-target').value))">一鍵強化到指定值</button>`
            + `<select id="auto-enh-target" class="btn border-blue-700 bg-slate-800 text-blue-200 font-bold px-2 py-3 rounded shadow">${_opts}</select>`
            + `</div>`;
    }
    
    act += `<button class="col-span-2 w-full btn py-3 bg-slate-700 text-lg font-bold mt-2" onclick="returnToItemModal('${item.uid}', ${isEq})">返回</button>`;
    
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
    if (!_enhScrollOk(target, scrollId, 'a') || isRelic(d)) { logSys('<span class="text-red-400">這張卷軸不能用在這件裝備上。</span>'); return; }   
    let safe = d.safe || 0;
    let slot = isEq ? Object.keys(player.eq).find(k => player.eq[k] === target) : null;

    
    goal = Math.min(Number(goal) || 0, enhanceCap(d));
    if (goal <= target.en) {
        logSys(`<span class="text-red-400 font-bold">目標強化值必須高於目前 (+${target.en})。</span>`);
        return;
    }

    
    let scrollItem = player.inv.find(i => i.id === scrollId);
    let scrollName = DB.items[scrollId] ? DB.items[scrollId].n : "強化卷軸";
    if (!scrollItem || scrollItem.cnt <= 0) {
        logSys(`<span class="text-red-400 font-bold">${scrollName} 數量不足。</span>`);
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
        logSys(`消耗了 ${used} 張 ${scrollName}。<span class="text-red-500 font-bold">${fn0} 強烈的發出銀色的光芒就消失了。</span>`);
    } else if (ranOut) {
        logSys(`${scrollName} 不足，消耗了 ${used} 張，<span class="text-yellow-400 font-bold">+${target.en} ${d.n} 發出銀色的光芒。</span>`);
    } else {
        let prefix = hadRisk ? `<span class="text-green-300 font-bold">強化成功！</span>` : '';
        logSys(`${prefix}消耗了 ${used} 張 ${scrollName}，<span class="text-yellow-400 font-bold">+${target.en} ${d.n} 發出銀色的光芒。</span>`);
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
    if (!_enhScrollOk(_enhTarget(targetUid, isEq), scroll.id, 'n')) { logSys('<span class="text-red-400">這張卷軸不能用在這件裝備上。</span>'); return; }   
    activeScroll = scroll;
    doEnhance(targetUid, isEq);
}


function executeCurseDeEnhance(targetUid, isEq, scrollId) {
    let target = isEq ? Object.values(player.eq).find(e => e && e.uid === targetUid) : player.inv.find(i => i.uid === targetUid);
    if (!target) return;
    target.en = Number(target.en) || 0;
    let d = DB.items[target.id];
    if (!_enhScrollOk(target, scrollId, 'c')) { logSys('<span class="text-red-400">這張卷軸不能用在這件裝備上。</span>'); return; }   
    if (target.en <= -1) { logSys(`<span class="text-red-400 font-bold">${d.n} 已是 -1，無法再降低強化值。</span>`); return; }   

    let scrollItem = player.inv.find(i => i.id === scrollId);
    let scrollName = DB.items[scrollId] ? DB.items[scrollId].n : "詛咒卷軸";
    if (!scrollItem || scrollItem.cnt <= 0) { logSys(`<span class="text-red-400 font-bold">${scrollName} 數量不足。</span>`); return; }

    
    if (!isEq && target.cnt > 1) {
        target.cnt -= 1;
        let single = { ...target, cnt: 1, uid: uid() };
        player.inv.push(single);
        target = single;
    }

    
    scrollItem.cnt -= 1;
    if (scrollItem.cnt <= 0) player.inv = player.inv.filter(i => i.uid !== scrollItem.uid);

    target.en -= 1;   
    logSys(`消耗了 1 個 <span class="c-cursed">${scrollName}</span>，<span class="text-red-300 font-bold">${target.en < 0 ? target.en : '+' + target.en} ${d.n} 散發出黯淡的光芒。</span>`);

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
        hdr.innerHTML = `<button onclick="toggleQuickEnhance('${type}')" class="w-full btn border-blue-700 bg-blue-900/70 hover:bg-blue-800 py-1.5 text-sm font-bold text-blue-200 rounded shadow">⚡ 快速強化</button>`;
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
        <button onclick="cancelQuickEnhance('${type}')" class="btn border-slate-600 bg-slate-700 hover:bg-slate-600 px-2 py-1 text-xs font-bold text-white rounded">取消</button>
        <button onclick="runQuickEnhance('${type}')" class="btn border-blue-600 bg-blue-800 hover:bg-blue-700 px-2 py-1 text-xs font-bold text-blue-200 rounded">強化</button>
        <label class="flex items-center gap-1 text-xs ${_blessCnt > 0 ? 'text-yellow-300' : 'text-slate-500'} cursor-pointer select-none whitespace-nowrap" title="勾選＝使用『祝福的卷軸』強化（成功時隨機 +1~+3）；不勾＝一般卷軸（+1）。飾品無祝福卷，恆以一般卷強化。"><input type="checkbox" ${st.useBless ? 'checked' : ''} onchange="quickEnh['${type}'].useBless=this.checked"> 祝福卷(${_blessCnt})</label>
        <select id="qe-target-${type}" onchange="quickEnh['${type}'].target=Number(this.value)" class="bg-slate-800 border border-slate-600 text-blue-200 text-xs font-bold rounded px-1 py-1 ml-auto">${opts}</select>
        <label class="flex items-center gap-1 text-xs text-slate-300 cursor-pointer select-none whitespace-nowrap"><input type="checkbox" ${allSel ? 'checked' : ''} onchange="quickEnhanceSelectAll('${type}', this.checked)"> 全選</label>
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
    if (!entries.length) { logSys(`<span class="text-red-400 font-bold">尚未勾選任何裝備。</span>`); return; }

    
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
    let parts = [`成功 ${reached} 件`];
    if (partial) parts.push(`卷軸不足停 ${partial} 件`);
    if (skipped) parts.push(`已達標 ${skipped} 件`);
    parts.push(`<span class="text-red-400">爆裝 ${destroyed} 件</span>`);
    logSys(`<span class="text-blue-300 font-bold">快速強化完成（目標 +${goal}${st.useBless ? '·祝福卷' : ''}）：</span>${parts.join('、')}，消耗 ${usedTotal} 張${st.useBless ? '祝福' : ''}卷軸。`);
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
            <button onclick="cancelQuickJunk('${type}')" class="btn border-slate-600 bg-slate-700 hover:bg-slate-600 px-2 py-1 text-xs font-bold text-white rounded">取消</button>
            <button onclick="runQuickJunk('${type}')" class="btn border-amber-600 bg-amber-800 hover:bg-amber-700 px-2 py-1 text-xs font-bold text-amber-100 rounded">確認</button>
            <label class="flex items-center gap-1 text-xs text-slate-300 cursor-pointer select-none whitespace-nowrap ml-auto"><input type="checkbox" ${allSel ? 'checked' : ''} onchange="quickJunkSelectAll('${type}', this.checked)"> 全選</label>
        </div>`;
        let cb = hdr.querySelector('label input'); if (cb) cb.indeterminate = someSel && !allSel;
        return hdr;
    }
    
    let btns = '';
    if (hasEnh) btns += `<button onclick="toggleQuickEnhance('${type}')" class="flex-1 btn border-blue-700 bg-blue-900/70 hover:bg-blue-800 py-1.5 text-sm font-bold text-blue-200 rounded shadow">⚡ 快速強化</button>`;
    btns += `<button onclick="toggleQuickJunk('${type}')" class="flex-1 btn border-amber-700 bg-amber-900/60 hover:bg-amber-800 py-1.5 text-sm font-bold text-amber-200 rounded shadow">🗑️ 快速廢品</button>`;
    
    if (document.body && document.body.classList.contains('m-unified')) btns += `<button onclick="openAutoSellRules()" class="flex-1 btn border-violet-600 bg-violet-950/70 hover:bg-violet-900 py-1.5 text-sm font-bold text-violet-200 rounded shadow whitespace-nowrap">💰 自動販賣</button>`;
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
    logSys(`<span class="text-amber-300 font-bold">快速廢品完成：</span>標記 ${marked} 件、取消 ${unmarked} 件。`);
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
    if(/dagger|匕首/.test(s))return 0; if(/katana|武士刀/.test(s))return 1;
    if(/2hsword|雙手劍/.test(s))return 3; if(/sword|劍/.test(s))return 2;
    if(/spear|矛|槍/.test(s))return 4; if(/2h.*axe|giantaxe|battleaxe|雙手鈍器|雙手斧/.test(s))return 6;
    if(/axe|hammer|mace|鈍器|斧/.test(s))return 5; if(/bow|弓/.test(s))return 7;
    if(/claw|鋼爪/.test(s))return 8; if(/dual|雙刀/.test(s))return 9;
    if(/chain|鎖鏈劍/.test(s))return 10; if(/wand|staff|法杖/.test(s))return 11; return 90;
}
function armorSortRank(i,d){
    let s=(d.slot||'')+'|'+(i.id||'')+'|'+(d.n||'');
    if(/helm|head|頭盔/.test(s))return 0; if(/shirt|內衣|T恤/.test(s))return 1;
    if(/armor|body|盔甲/.test(s))return 2; if(/cloak|斗篷/.test(s))return 3;
    if(/shield|盾/.test(s))return 4; if(/glove|手套/.test(s))return 5;
    if(/boot|shoe|長靴|靴/.test(s))return 6; if(/ear|耳環/.test(s))return 7;
    if(/amulet|neck|項鍊/.test(s))return 8; if(/ring|戒指/.test(s))return 9;
    if(/belt|腰帶/.test(s))return 10; if(d.doll||/doll|娃娃/.test(s))return 11; return 90;
}
function itemSortRank(i,d){
    if(d.eff==='card')return 0;
    let s=(d.type||'')+'|'+(i.id||'')+'|'+(d.n||'');
    if(/pot|potion|藥水/.test(s))return 1; if(/scroll|卷軸/.test(s))return 2;
    if(/skillbk|魔法書|法術書|精靈水晶|技能書/.test(s))return 3;
    if(/gem|crystal|寶石|水晶/.test(s))return 4; if(/material|材料/.test(s))return 5;
    if(/quest|任務/.test(s))return 6; return 90;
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
    logSys('<span class="text-cyan-300 font-bold">背包已重新排列。</span>');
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
    if (toSell.length === 0) { if (manual) logSys('<span class="text-slate-400">目前沒有標記為廢品的物品可賣出（請先在 武器／防具／道具 分頁用「🗑️ 快速廢品」標記）。</span>'); return; }   
    let totalGold = 0, totalCount = 0;
    toSell.forEach(i => { let q = Math.min(i.cnt, i._autoSellQty || i.cnt); totalGold += getSellPrice(i) * q; totalCount += q; });
    let _grantSold = toSell.some(i => DB.items[i.id] && DB.items[i.id].grantSkills);
    
    
    let _gone = new Set();
    toSell.forEach(i => { let q = Math.min(i.cnt, i._autoSellQty || i.cnt); i.cnt -= q; delete i._autoSellQty; if (i.cnt > 0) { i.junk = false; delete i.junkSince; } else _gone.add(i.uid); });
    if (_gone.size) player.inv = player.inv.filter(i => !_gone.has(i.uid));
    player.gold += totalGold;
    logSys(`<span class="text-amber-300">${manual ? '一鍵賣出' : '系統自動賣出'} ${toSell.length} 件(共 ${totalCount} 個)廢品，獲得 <span class="text-yellow-400 font-bold">${totalGold}</span> 金幣。</span>`);
    renderTabs();
    updateUI();
    if(_grantSold) { calcStats(); renderSkillSelects(); }
    if(manual) saveGame();   
}








function _renderAutoSellBtn() {
    let b = document.getElementById('btn-autosell'); if (!b) return;
    let on = !player || player.autoSellOn !== false;   
    b.textContent = on ? '自動賣出' : '停止賣出';
    b.style.opacity = on ? '' : '0.4';            
    b.style.filter = on ? '' : 'grayscale(0.85)';
    b.title = on ? '自動販賣已開啟。' : '自動販賣已停止。';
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
    return ({pot:'藥水',scroll:'卷軸',book:'魔法書／技能書',skillbk:'技能書',mat:'材料',gem:'寶石',etc:'製作材料',misc:'特殊道具',quest:'任務道具',wpn:'武器',arm:'防具',acc:'飾品'})[t] || t;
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
    let equipRows = [['wpn','武器'],['arm','防具'],['acc','飾品']].map(([k,n]) => `<label class="as-row"><input id="as-e-${k}" type="checkbox" ${r.equip[k].on?'checked':''}> ${n}，強化值 ≤ <input id="as-em-${k}" type="number" min="0" max="99" value="${r.equip[k].max}"> 自動販賣</label>`).join('');
    let miscRows = miscTypes.map(t => { let x=r.misc[t]||{on:false,keep:0}; return `<label class="as-row"><input class="as-misc" data-type="${t}" type="checkbox" ${x.on?'checked':''}> ${_asTypeLabel(t)}：每種保留 <input class="as-keep" data-type="${t}" type="number" min="0" value="${x.keep}"> 個，多餘販賣</label>`; }).join('');
    let itemRows = ids.map(id => `<option value="${id}">${DB.items[id]?.n || id}</option>`).join('');
    let exceptionTypeRows = exceptionTypes.map(t => `<option value="${t}">${_asTypeLabel(t)}</option>`).join('');
    let rules = Object.entries(r.overrides).map(([id,v]) => `<div class="as-ex"><span>${DB.items[id]?.n || id}</span><b>${v==='keep'?'永遠保留':'永遠販賣'}</b><button onclick="deleteAutoSellOverride('${id}')">刪除</button></div>`).join('') || '<div class="as-muted">目前沒有個別例外</div>';
    let el=document.createElement('div'); el.id='autosell-rule-modal'; el.innerHTML=`<style>
      #autosell-rule-modal{position:fixed;inset:0;background:#020617aa;z-index:10050;display:flex;align-items:center;justify-content:center;color:#e2e8f0}
      .as-box{width:min(720px,92vw);max-height:88vh;overflow:auto;background:#172033;border:2px solid #b7791f;border-radius:14px;padding:18px;box-shadow:0 18px 60px #000}
      .as-head{display:flex;justify-content:space-between;align-items:center;font-size:23px;font-weight:bold;color:#fde68a}.as-sec{background:#0f172acc;border:1px solid #475569;border-radius:10px;padding:12px;margin-top:12px}.as-title{font-weight:bold;color:#fbbf24;margin-bottom:7px}.as-row{display:block;padding:5px 0}.as-row input[type=number]{width:72px;background:#020617;border:1px solid #64748b;border-radius:5px;padding:3px;text-align:center}.as-row input[type=checkbox]{width:18px;height:18px;vertical-align:middle}.as-help,.as-muted{font-size:13px;color:#94a3b8}.as-actions{display:flex;gap:8px;margin-top:12px}.as-actions button,.as-head button,.as-ex button,.as-ex-tools button{background:#334155;border:1px solid #64748b;border-radius:6px;padding:6px 12px}.as-actions .primary{background:#92400e;border-color:#f59e0b}.as-ex{display:flex;gap:10px;align-items:center;padding:5px;border-bottom:1px solid #334155}.as-ex span{flex:1}.as-ex b{color:#fcd34d}.as-ex-tools{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}.as-ex-tools input,.as-ex-tools select,select{background:#020617;border:1px solid #64748b;padding:6px;border-radius:6px}.as-ex-tools input{min-width:180px;flex:1}.as-btnrow{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.as-quick-actions{display:inline-flex;align-items:center;gap:8px;flex:0 0 auto}.as-sell-now-btn{margin-left:0;height:38px;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;line-height:1;padding:0 12px;border:2px solid #fb923c;border-radius:7px;background:#7c2d12;color:#ffedd5;font-weight:bold;cursor:pointer;box-shadow:0 2px 7px #0008}.as-sell-now-btn:hover{filter:brightness(1.25)}.as-sort-now-btn{border-color:#22d3ee;background:#164e63;color:#cffafe}.as-override-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.as-override-actions button{padding:7px 13px;border:2px solid;border-radius:7px;font-weight:bold;cursor:pointer;box-shadow:0 2px 7px #0008;transition:filter .15s,transform .15s}.as-override-actions button:hover{filter:brightness(1.25);transform:translateY(-1px)}.as-keep-btn{color:#bbf7d0;background:#14532d;border-color:#4ade80!important}.as-sell-btn{color:#fecaca;background:#7f1d1d;border-color:#f87171!important}#as-item{width:min(100%,390px);margin-bottom:7px}
    </style><div class="as-box"><div class="as-head"><span>自動販賣規則</span><button onclick="closeAutoSellRules()">Close</button></div>
      <div class="as-sec"><label class="as-row"><input id="as-on" type="checkbox" ${player.autoSellOn!==false?'checked':''}> 啟用自動販賣</label><label class="as-row"><input id="as-global" type="checkbox" ${player.autoSellGlobal?'checked':''}> 套用全部存檔（8 個角色共用此設定）</label><div class="as-row as-btnrow"><span>物品取得／符合規則後，等待</span><input id="as-delay" type="number" min="10" max="86400" value="${r.delaySec}"><span>秒才販賣</span><span class="as-quick-actions"><button type="button" class="as-sell-now-btn" onclick="sellAutoSellItemsNow()">立即賣出</button><button type="button" class="as-sell-now-btn as-sort-now-btn" onclick="sortInventoryNow()">立即排列</button></span></div><div class="as-help">等待期間可取消廢品標記或鎖定物品；「立即賣出」會跳過等待秒數。背包整理方式與自動整理開關請在背包左側的整理按鈕設定，與自動販賣互不影響。</div></div>
      <div class="as-sec"><div class="as-title">裝備條件</div>${equipRows}<label class="as-row"><input id="as-pb" type="checkbox" ${r.protectBless?'checked':''}> 保護祝福裝備</label><label class="as-row"><input id="as-pa" type="checkbox" ${r.protectAnc?'checked':''}> 保護古代裝備</label><label class="as-row"><input id="as-pt" type="checkbox" ${r.protectAttr?'checked':''}> 保護屬性裝備</label><label class="as-row"><input id="as-ps" type="checkbox" ${r.protectSet?'checked':''}> 保護套裝詞綴裝備</label><label class="as-row"><input id="as-pl" type="checkbox" ${r.protectLegend?'checked':''}> 保護傳說裝備</label><label class="as-row"><input id="as-prelic" type="checkbox" ${r.protectRelic!==false?'checked':''}> 保護遺物</label><label class="as-row"><input id="as-pold" type="checkbox" ${r.protectOldSeries?'checked':''}> 保護解封後的「古老的」系列裝備</label><div class="as-help">解除封印完成後立即保護古老的劍、巨劍、弩槍、鱗甲、皮盔甲、長袍及金屬盔甲，避免成品在取得瞬間被規則標為廢品。</div><label class="as-row"><input id="as-pcraft" type="checkbox" ${r.protectCraftEquip?'checked':''}> 保護製作素材裝備；保留可製作 <input id="as-craftsets" type="number" min="1" max="99" value="${r.craftSets}"> 次的數量</label><div class="as-help">系統會掃描全部製作配方，例如配方需要「暗殺軍王之痕 ×1」，保留 1 次就至少留 1 件，多餘數量才依武器規則處理。</div></div>
      <div class="as-sec"><div class="as-title">材料與一般物品</div>${miscRows}<div class="as-help">任務物品、不可販賣物品與系統保護物品不會被處理。</div></div>
      <div class="as-sec"><div class="as-title">個別例外（全遊戲物品）</div><div class="as-ex-tools"><input id="as-item-search" type="search" placeholder="輸入物品名稱搜尋" oninput="refreshAutoSellItemOptions()"><select id="as-item-type" onchange="refreshAutoSellItemOptions()"><option value="all">全部分類</option>${exceptionTypeRows}</select><select id="as-item-scope" onchange="refreshAutoSellItemOptions()"><option value="all">全部物品</option><option value="held">目前持有</option></select></div><div class="as-override-actions"><select id="as-item">${itemRows}</select><button class="as-keep-btn" onclick="setAutoSellOverride('keep')">永遠保留</button><button class="as-sell-btn" onclick="setAutoSellOverride('sell')">永遠販賣</button></div><div class="as-help">例外依物品本體全局套用，包含未取得物品及其所有強化、祝福、屬性與套裝版本。</div><div id="as-overrides">${rules}</div></div>
      <div class="as-actions"><button onclick="previewAutoSellRules()">預覽符合物品</button><button class="primary" onclick="saveAutoSellRules()">儲存規則</button></div></div>`;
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
function saveAutoSellRules(){_readAutoSellForm();(player.inv||[]).forEach(i=>{delete i._userKeep;});_saveGlobalAutoSellSettings(player.autoSellGlobal);_asBackup=null;applyAutoSellRules();_renderAutoSellBtn();saveGame();renderTabs();closeAutoSellRules();logSys('<span class="text-amber-300">已儲存自動販賣規則；符合的物品會先進入防呆等待期。</span>')}   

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
    let title=document.createElement('strong'); title.textContent='符合自動販賣規則的物品'; title.style.color='#fde68a'; title.style.fontSize='20px';
    let close=document.createElement('button'); close.textContent='Close'; close.onclick=closeAutoSellPreview;
    Object.assign(close.style,{background:'#334155',border:'1px solid #64748b',borderRadius:'6px',padding:'6px 12px',color:'#fff'});
    head.append(title,close); panel.appendChild(head);
    let body=document.createElement('div'); Object.assign(body.style,{padding:'14px 16px',overflow:'auto',lineHeight:'1.65'});
    if(!a.length){body.textContent='目前沒有符合規則的物品。'}
    else {
        let summary=document.createElement('div'); summary.textContent=`目前符合 ${a.length} 種物品：`; summary.style.marginBottom='8px'; body.appendChild(summary);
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
    select.innerHTML=ids.map(id=>`<option value="${id}">${DB.items[id]?.n||id}${DB.items[id]?.noSell?'（不可販賣）':''}</option>`).join('');
    if(!ids.length)select.innerHTML='<option value="">沒有符合的物品</option>';
}
function setAutoSellOverride(v){let id=document.getElementById('as-item').value;if(!id)return;_readAutoSellForm();getAutoSellRules().overrides[id]=v;openAutoSellRules()}
function deleteAutoSellOverride(id){_readAutoSellForm();delete getAutoSellRules().overrides[id];openAutoSellRules()}
function toggleLock(uid) {
    let item = player.inv.find(i => i.uid === uid);
    if (item) {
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
    if (DB.items[item.id] && DB.items[item.id].noSell && !(typeof trialDropBlocked === 'function' && trialDropBlocked(item.id))) { logSys('此物品無法販售。'); return; }   
    let _wasGrant = !!(DB.items[item.id] && DB.items[item.id].grantSkills);   
    
    count = Math.floor(Number(count));
    if (!(count >= 1)) return;
    unitPrice = Math.max(0, Math.floor(Number(getSellPrice(item)) || 0));
    let sellCount = Math.min(count, item.cnt);
    let totalGot = sellCount * unitPrice;
    player.gold += totalGot;
    item.cnt -= sellCount;
    logSys(`賣出了 ${sellCount} 個 ${DB.items[item.id].n}，獲得 ${totalGot} 金幣。`);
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
    let clan = rec.clanName ? `${rec.clanLeader ? '盟主・' : ''}${_pvpTabEsc(rec.clanName)}` : '無血盟';
    return `<div class="bg-slate-900/80 border border-slate-700 rounded p-3 flex items-center justify-between gap-3">
        <div class="min-w-0">
            <div class="truncate">${name}${rec.clanLeader ? '<span class="ml-2 text-xs text-amber-300">盟主</span>' : ''}</div>
            <div class="text-xs text-slate-500 mt-1 truncate">${_pvpTabEsc(rec.avatar || '男戰士')}・${clan}</div>
        </div>
        <button class="btn shrink-0 px-3 py-2 text-sm font-bold bg-cyan-950 hover:bg-cyan-900 border-cyan-700 text-cyan-100" onclick="socialOpenPrivateByName('${arg}')">私訊</button>
    </div>`;
}
function _socialPrivatePanelHtml() {
    let recent = typeof socialGetRecentContacts === 'function' ? socialGetRecentContacts() : [];
    return `<div class="flex flex-col gap-3">
        <div class="bg-slate-900/80 border border-slate-700 rounded p-3">
            <div class="text-sm font-bold text-slate-200 mb-2">搜尋玩家 NPC</div>
            <input id="social-npc-search" type="search" maxlength="24" autocomplete="off"
                class="w-full bg-slate-950 border border-slate-600 rounded px-3 py-2 text-slate-100 outline-none focus:border-cyan-500"
                placeholder="輸入至少 2 個字" oninput="renderSocialNpcSearch(this.value)">
            <div id="social-npc-search-results" class="flex flex-col gap-2 mt-3"></div>
        </div>
        <div class="flex items-center justify-between">
            <div class="font-bold text-cyan-200">最近私訊</div>
            <div class="text-xs text-slate-500">${recent.length} / 20</div>
        </div>
        <div class="flex flex-col gap-2">
            ${recent.map(_socialNpcRow).join('') || '<div class="text-slate-500 text-sm bg-slate-900/60 border border-slate-800 rounded p-4 text-center">目前沒有私訊紀錄。</div>'}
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
        '<div class="text-slate-500 text-sm border border-slate-800 rounded p-3 text-center">找不到符合的玩家 NPC。</div>';
}
function renderPvpTab() {
    let div = document.getElementById('tab-pvp');
    if (!div || !player || !player.cls) return;
    if (typeof pvpEnsureState === 'function') pvpEnsureState();
    updatePvpButtonTone();
    let socialNav = `<div class="grid grid-cols-2 gap-2 mb-3">
        <button class="btn py-2 font-bold ${_socialPanelMode === 'pvp' ? 'bg-red-950 border-red-600 text-red-100' : 'bg-slate-900 border-slate-700 text-slate-400'}" onclick="setSocialPanelMode('pvp')">PVP</button>
        <button class="btn py-2 font-bold ${_socialPanelMode === 'private' ? 'bg-cyan-950 border-cyan-600 text-cyan-100' : 'bg-slate-900 border-slate-700 text-slate-400'}" onclick="setSocialPanelMode('private')">私訊</button>
    </div>`;
    if (_socialPanelMode === 'private') {
        div.innerHTML = socialNav + _socialPrivatePanelHtml();
        return;
    }
    let align = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(player.alignmentValue) : (Number(player.alignmentValue) || 0);
    let color = (typeof pvpAlignmentColor === 'function') ? pvpAlignmentColor(align) : '#fff';
    let label = (typeof pvpAlignmentLabel === 'function') ? pvpAlignmentLabel(align) : '中立';
    let clanConflict = typeof npcClanEncounterProfile === 'function' ? npcClanEncounterProfile(player) : null;
    let warForced = clanConflict ? clanConflict.forcePvp : (typeof npcClanWarActive === 'function' && npcClanWarActive(player));
    if (warForced) player.pvpOn = true;
    let pvpOn = !!player.pvpOn;
    let pvpBoxCls = pvpOn ? 'bg-red-950/70 border-red-600' : 'bg-slate-900/80 border-slate-700';
    let pvpTextCls = pvpOn ? 'text-red-300' : 'text-slate-100';
    let pvpHintCls = pvpOn ? 'text-red-200' : 'text-slate-400';
    let pvpHint = '開啟後，野外戰鬥有 1% 機率遭遇玩家 NPC。';
    if (clanConflict && clanConflict.hasMutual) {
        pvpHint = '雙方互宣：同模式角色強制開啟 PVP，野外遭遇率為 3%，其中 80% 為互宣血盟。';
    } else if (clanConflict && clanConflict.hasPlayerOnly) {
        pvpHint = '玩家單方面宣戰：同模式角色強制開啟 PVP，野外遭遇率維持 1%，其中 50% 為宣戰血盟。';
    } else if (clanConflict && clanConflict.hasNpcOnly) {
        pvpHint = 'NPC單方面宣戰：即使關閉 PVP，野外仍有 1% 機率遭遇該敵盟。';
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
                <div class="text-xs text-slate-500 mt-1">${_pvpTabEsc(r.avatar || '男戰士')}・死亡紀錄 ${Math.max(1, Number(r.deaths) || 1)}${chasing ? '・追殺中' : ''}</div>
            </div>
            <button class="btn shrink-0 px-3 py-2 text-sm font-bold ${disabled ? 'opacity-50' : 'bg-red-900 hover:bg-red-800 border-red-600 text-red-100'}" ${disabled} onclick="openPvpRevengeTauntMenu(decodeURIComponent('${_nArg}'),event)">${chasing ? '追殺中' : '嗆他'}</button>
        </div>`;
    }).join('');
    div.innerHTML = socialNav + `
        <div class="flex flex-col gap-3">
            <div class="bg-slate-900/80 border border-slate-700 rounded p-3">
                <div class="flex items-center justify-between gap-3">
                    <div>
                        <div class="text-slate-400 text-xs">性向值</div>
                        <div class="text-lg font-bold" style="color:${color};text-shadow:0 0 8px rgba(0,0,0,.75);">${label} ${align.toLocaleString()}</div>
                    </div>
                </div>
            </div>
            <div class="${pvpBoxCls} border rounded p-3">
                <label class="flex items-center justify-between gap-3 cursor-pointer">
                    <span class="font-bold ${pvpTextCls}">是否開啟 PVP</span>
                    <input type="checkbox" class="w-5 h-5 accent-red-600" ${pvpOn ? 'checked' : ''} ${warForced ? 'disabled' : ''} onchange="setPvpMode(this.checked)">
                </label>
                <div class="text-xs ${pvpHintCls} mt-2">${pvpHint}</div>
            </div>
            <div class="flex items-center justify-between">
                <div class="font-bold text-amber-200">復仇名單</div>
                <div class="text-xs text-slate-500">${(player.pvpRevengeList || []).length} / 20</div>
            </div>
            ${rows || '<div class="text-slate-500 text-sm bg-slate-900/60 border border-slate-800 rounded p-4 text-center">目前沒有復仇目標。</div>'}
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
    '剛剛那刀我記住了，現在換你準備回村。',
    '殺我一次很開心？等一下看你還笑不笑得出來。',
    '別急著補紅水，我已經在找你了。',
    '你剛剛很會打，現在換我很會嘴。',
    '剛殺完就想裝沒事？出來把帳算一算。',
    '你那一下不是實力，是我剛好分心。',
    '偷到一條命很爽是不是？準備還兩條。',
    '我復活不是為了練功，是為了找你。',
    '你剛剛下手很快，等等逃跑也記得快一點。',
    '躺一次不代表輸，讓你躺回去才算結束。',
    '我回村補完了，換你回村報到了。',
    '別躲了，剛剛不是很勇？',
    '剛剛那場算你撿到，下一場算我討回來。',
    '你最好祈禱我找不到你。',
    '我不是來討公道，我是來討你。',
    '剛剛殺我那麼用力，現在別裝路過。',
    '你那名字我已經標記了，別想混在人群裡。',
    '你殺的是我的角色，不是我的脾氣。',
    '我死一次，你等一下死到記得我名字。',
    '別急著下線，我還沒講完。',
    '剛剛讓你表演完了，現在輪到我。',
    '你這筆帳我先寫在武器上。',
    '你敢殺，我就敢追。',
    '少躲安全區，剛剛不是很有種？',
    '這次不收裝，我收你。',
    '你剛剛打得像偷襲，等等我讓你知道什麼叫正面。',
    '別以為殺一次就能裝高手。',
    '我回來了，你的好日子結束了。',
    '你剛剛那一下值多少？我用死亡紀錄跟你算。',
    '先別慶祝，復仇名單才剛開張。',
    '剛剛讓你拿一顆頭，現在我要拿回整場面子。',
    '你殺我可以，別後悔我開始記仇。',
    '剛剛那次算你運氣好，這次我不會讓你有第二句台詞。',
    '我不是輸不起，我是專門回來讓你輸一次。',
    '你剛剛砍得很爽吧？等等換我讓你體驗。',
    '別急著換地圖，我已經把你名字圈起來了。',
    '你以為我倒下就結束？我只是回村拿藥水。',
    '這筆帳不靠系統記，我自己記。',
    '剛剛那場你先手，下一場我先開嘴。',
    '別躲在人群後面，剛剛殺人的氣勢拿出來。',
    '你敢讓我躺，我就敢讓你排隊復活。',
    '我現在不是找怪，是找你。',
    '你剛剛那刀很吵，等等我讓你安靜。',
    '別裝沒看到，復仇名單第一個就是你。',
    '我回來不是為了報仇而已，是為了讓你知道別亂殺。',
    '你剛剛殺得很漂亮，等等死得也要漂亮一點。',
    '這次不用喊價，我直接收你的人頭。',
    '剛剛那一下我認了，接下來你也要認。',
    '你先別跑，讓我看看你剛剛那股勇氣還剩多少。',
    '殺完人就想當路人？名字都紅到我眼裡了。'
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
        `<div class="pvp-kill-whisper-heading">選一句嗆 ${nameHtml}</div>` +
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
        let reply = (replies.length && typeof _trollEncounterPick === 'function') ? _trollEncounterPick(replies) : '來啊，誰怕誰。';
        logSys(`<span class="wander-chat-in"><span class="wander-chat-speaker">[${nameHtml}]</span> ${esc(reply)}</span>`);
    }
    logSys(`<span class="text-red-300 font-bold">你對 ${_pvpTabEsc(r.n)} 嗆聲，對方再次開始追殺你。</span>`);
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
    let opts = '<option value="">無</option>';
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
        let name = (it.sid === 'sk_zombie' && a.eq && a.eq.shield && equipmentBaseId(a.eq.shield) === 'relic_necro_book') ? '骷髏復生' : it.n;
        return `<label class="flex items-center gap-0.5 px-1 rounded border cursor-pointer" style="border-color:${on ? '#0891b2' : '#475569'};background:${on ? 'rgba(8,145,178,0.18)' : 'rgba(15,23,42,0.4)'};" title="自動維持 ${name}（${it.cat}）"><input type="checkbox" ${on ? 'checked' : ''} onchange="setAllyAutoBuff('${s}','${it.sid}',this.checked)" style="width:11px;height:11px;margin:0;"><span style="color:${on ? '#67e8f9' : '#94a3b8'};">${name}</span></label>`;
    }).join('');
    return `<div class="flex flex-col gap-0.5" style="margin-top:1px;"><span class="text-cyan-400 font-bold" style="font-size:10px;">自動維持（增益／召喚／回復／淨化）</span><div class="flex flex-wrap gap-1" style="font-size:10px;line-height:1.4;">${chips}</div></div>`;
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
            const place = rank > GiranPartyView.combatLimit ? '（後備）' : rank > GiranPartyView.limit ? '（參戰）' : '';
            if (a._downed) {   
                return `<div data-squad-slot="${s}" class="bg-slate-900/70 border border-red-900 rounded p-2 flex items-center justify-between gap-2" style="opacity:0.85;">
                    <div class="text-sm"><span class="font-bold text-slate-400">${a._allyName}${place}</span> <span class="text-slate-600 text-xs">Lv.${a.lv || 1}</span> <span class="text-red-400 font-bold">【倒地】</span></div>
                    <div class="flex items-center gap-1 shrink-0">
                        <button type="button" data-member-buffs="${s}">查看隊員</button>
                        <button id="squad-rez-${s}" class="py-1 px-2 text-xs font-bold rounded border whitespace-nowrap" style="background:#1e3a8a;border-color:#3b82f6;color:#bfdbfe;" onclick="reviveMercenary('${s}','rez')">返生術</button>
                        <span id="squad-revive-${s}" class="py-1 px-2 text-xs font-bold rounded border whitespace-nowrap" style="background:#3f1d1d;border-color:#7f1d1d;color:#fca5a5;cursor:default;" title="倒地 15 秒後，若身上有復活卷軸將自動使用。">卷軸</span>
                    </div>
                </div>`;
            }
            return `<div data-squad-slot="${s}" class="bg-slate-800/60 border border-slate-600 rounded p-2 flex flex-col gap-1 ally-compact-card">
                <div class="ally-compact-head text-sm">
                    <span class="font-bold text-amber-200 ally-compact-name">${a._allyName}${place}</span>
                    <button type="button" class="ga-member-link" data-member-buffs="${s}">查看隊員</button>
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
        const potionButton=allies.length?'<button type="button" id="giran-squad-potions" class="py-1 px-2 text-sm rounded border" onclick="applySquadPotionThreshold()">將隊長喝水門檻套用至全隊</button>':'';
        document.getElementById('squad-tab-skill').innerHTML = potionButton + allies.map(a => {
            let s = a._slot;
            let hpPct = (a._healHpPct != null) ? a._healHpPct : 70;
            let potPct = (a._potHpPct != null) ? a._potHpPct : ((a._hpSafePct != null) ? a._hpSafePct : 0);
            let skillPct = (a._hpSkillPct != null) ? a._hpSkillPct : ((a._hpSafePct != null) ? a._hpSafePct : 0);
            let mpPct = (a._castMpPct != null) ? a._castMpPct : 0;   
            return `<div class="bg-slate-800/60 border border-slate-600 rounded p-2 flex flex-col gap-1">
                <div class="text-sm font-bold text-amber-200">${a._allyName} <span class="text-slate-500 text-xs">Lv.${a.lv || 1}</span></div>
                <div class="flex items-center gap-1 text-xs"><span class="text-cyan-400 font-bold shrink-0" style="width:3rem;">攻擊技能</span><select class="flex-1 min-w-0 bg-slate-900 border border-slate-600 text-cyan-300 px-1 py-1 rounded text-xs outline-none" onchange="setAllyAtkSkill('${s}', this.value)">${_allySkillOptions(a, 'atk', a._atkSkill || '')}</select><span class="shrink-0 flex items-center text-blue-300 whitespace-nowrap" title="MP％ 高於此值才施放攻擊技（0 = 不限）。">MP&gt;<input type="number" inputmode="numeric" aria-label="攻擊技能 MP 門檻" min="0" max="100" value="${mpPct}" class="w-10 bg-slate-900 border border-blue-700 text-center text-white rounded" onchange="setAllyCastMp('${s}', this.value)">%</span></div>
                <div class="flex items-center gap-1 text-xs"><span class="text-green-400 font-bold shrink-0" style="width:3rem;">治癒魔法</span><select class="flex-1 min-w-0 bg-slate-900 border border-slate-600 text-green-300 px-1 py-1 rounded text-xs outline-none" onchange="setAllyHealSkill('${s}', this.value)">${_allySkillOptions(a, 'heal', a._healSkill || '')}</select><span class="shrink-0 flex items-center text-green-300 whitespace-nowrap" title="HP％ 低於此值才施放治癒。">HP&lt;<input type="number" inputmode="numeric" aria-label="治療魔法 HP 門檻" min="0" max="100" value="${hpPct}" class="w-10 bg-slate-900 border border-green-700 text-center text-white rounded" onchange="setAllyHealHp('${s}', this.value)">%</span></div>
                <div class="flex items-center gap-1 text-xs"><span class="text-purple-400 font-bold shrink-0" style="width:3rem;">轉換技能</span><select class="flex-1 min-w-0 bg-slate-900 border border-slate-600 text-purple-300 px-1 py-1 rounded text-xs outline-none" onchange="setAllyConvertSkill('${s}', this.value)">${_allySkillOptions(a, 'convert', a._convertSkill || '')}</select></div>
                <div class="giran-hp-thresholds flex items-stretch gap-1 text-xs">
                    <span class="flex-1 flex items-center justify-center gap-0.5 text-amber-400 bg-slate-900/40 border border-amber-800 rounded py-0.5" title="低於此％時，喝隊長設定的藥水回血。0 = 關閉。">HP&lt;<input type="number" inputmode="numeric" aria-label="喝水 HP 門檻" min="0" max="100" value="${potPct}" class="w-10 bg-slate-900 border border-amber-700 text-center text-white rounded" onchange="setAllyPotHp('${s}', this.value)">%喝水</span>
                    <span class="flex-1 flex items-center justify-center gap-0.5 text-rose-400 bg-slate-900/40 border border-rose-800 rounded py-0.5" title="低於此％時，暫停施放消耗 HP 的技能（龍騎士 HP 技／轉換技能／立方和諧），退回普攻。0 = 關閉。">HP&lt;<input type="number" inputmode="numeric" aria-label="停技 HP 門檻" min="0" max="100" value="${skillPct}" class="w-10 bg-slate-900 border border-rose-700 text-center text-white rounded" onchange="setAllyHpSkill('${s}', this.value)">%停技</span>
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
                rb.title = !learned ? '尚未學會返生術' : (player.dead ? '你已死亡' : ((player.mp || 0) >= cost ? ('立即復活（消耗 ' + cost + ' MP·無冷卻）') : ('MP 不足（需 ' + cost + '）')));
            }
            let b = document.getElementById('squad-revive-' + s);
            if (b) {   
                let cd = a._reviveCd || 0;
                if (cd > 0) { b.textContent = '自動 ' + Math.ceil(cd / 10) + 's'; b.style.opacity = '0.7'; b.title = '倒地 15 秒後，若身上有復活卷軸將自動使用（返生術可手動立即復活）。'; }
                else { let sc = player.inv && player.inv.find(i => i.id === 'scroll_revive'); let n = sc ? (sc.cnt || 0) : 0; b.textContent = n > 0 ? ('卷軸×' + n) : '無卷軸'; b.style.opacity = n > 0 ? '1' : '0.6'; b.title = n > 0 ? '冷卻結束，將自動使用復活卷軸復活。' : '身上無復活卷軸；補充後將自動復活（或用返生術立即復活）。'; }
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
            let t = document.getElementById('squad-exp-txt-' + s), tv = pct >= 100 ? '滿' : pct.toFixed(1) + '%'; if (t && t.textContent !== tv) t.textContent = tv;   
        }
        if ((el = document.getElementById('squad-status-' + s))) {   
            let _ss = a.statuses || {}, _out = [];
            [['stun', '暈眩'], ['freeze', '冰凍'], ['stone', '石化'], ['paralyze', '麻痺'], ['sleep', '沉睡'], ['silence', '沉默'], ['magicseal', '魔封'], ['poison', '中毒'], ['burn', '灼燒'], ['scald', '燙傷'], ['bleed', '出血'], ['slowAtk', '緩速'], ['weaken', '弱化'], ['disease', '疾病'], ['blind', '目盲'], ['potionFrost', '藥水霜化'], ['foulWater', '汙濁之水']].forEach(p => { if ((_ss[p[0]] || 0) > 0) _out.push(p[1]); });   
            el.textContent = _out.length ? ('⚠ ' + _out.join('·')) : '';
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
            const t = s._downed ? ('復活 ' + (s._reviveAt ? Math.max(0, Math.ceil((s._reviveAt - now) / 1000)) : 0) + 's') : ((s.hp || 0) + '/' + (s.mhp || 0));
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
    logSys(allies.length+' 名隊員的喝水門檻已設為 '+threshold+'%。');return true;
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






