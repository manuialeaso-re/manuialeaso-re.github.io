 
;try{ 


(function () {
    'use strict';
    if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('mobile')) return;   

    function detectMobile() {
        if (document.documentElement.dataset.mobileShell === 'unified') return innerWidth <= 820 || (innerWidth <= 1024 && innerHeight <= 520 && matchMedia('(pointer: coarse)').matches);
        try {
            return (matchMedia && matchMedia('(pointer:coarse)').matches) ||
                /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '') ||
                (window.innerWidth || 9999) <= 820;
        } catch (e) { return false; }
    }

    
    
    
    
    
    
    
    
    
    
    
    var MODAL_HOSTS = (window.AFK_BANNER && AFK_BANNER.MODAL_HOSTS) || '#afk-no-such-element';
    var MODAL_BOXES = (window.AFK_BANNER && AFK_BANNER.MODAL_BOXES) || '#afk-no-such-element';
    
    
    
    var MOBILE_GEOM_MQ = '(max-width: 768px), (max-height: 520px) and (pointer: coarse)';
    var _styleInjected = false;
    function ensureOffsetStyle() {
        if (_styleInjected) return; _styleInjected = true;
        var st = document.createElement('style');
        st.id = 'afk-mobile-bar-offset';
        
        st.textContent =
            
            
            
            'body.m-mobile:not(.m-unified) #load-select-panel:not(.hidden){ min-height: calc(100dvh - var(--orig-bar-h, 0px)) !important; overscroll-behavior: contain !important; }\n'
            
            + 'body.m-mobile:not(.m-unified) #creation-screen:has(#load-select-panel:not(.hidden)){ overflow: hidden !important; }\n'
            
            + 'body.m-mobile:not(.m-unified) .fixed.inset-0{ padding-top: var(--orig-bar-h, 0px); padding-bottom: var(--m-nav-h, 0px); }\n'
            
            
            
            
            
            
            
            
            + '@media ' + MOBILE_GEOM_MQ + '{\n'
            + '  body.m-mobile:not(.m-unified) #warehouse-window-frame, body.m-mobile:not(.m-unified) #item-modal:not(.hidden), body.m-mobile:not(.m-unified) #town-interaction-container:not(.hidden){ top: calc(8px + var(--orig-bar-h, 0px)) !important; height: calc(100dvh - 16px - var(--orig-bar-h, 0px) - var(--m-nav-h, 0px)) !important; }\n'
            + '}\n'
            
            + 'body.m-mobile:not(.m-unified) :is(' + MODAL_HOSTS + '){ padding-top: calc(var(--orig-bar-h, 0px) + 8px) !important; padding-bottom: calc(var(--m-nav-h, 0px) + 8px) !important; }\n'
            
            + '@media (orientation: landscape) and (max-height: 520px){'
            + 'body.m-mobile:not(.m-unified) #map-view-panel>.panel-header{display:flex !important;align-items:center !important;padding:3px 8px !important;flex-wrap:nowrap !important;gap:8px !important;min-height:38px !important;height:auto !important;flex:0 0 auto !important;}'
            + 'body.m-mobile:not(.m-unified) #map-view-panel>.panel-header>span:first-child{font-size:14px !important;white-space:nowrap !important;gap:6px !important;}'
            + 'body.m-mobile:not(.m-unified) #map-view-panel>.panel-header>div{display:flex !important;flex-wrap:nowrap !important;gap:6px !important;width:auto !important;flex:1 1 auto !important;justify-content:flex-end !important;}'
            + 'body.m-mobile:not(.m-unified) #map-view-panel>.panel-header>div>:is(button,select,span){padding:2px 8px !important;font-size:13px !important;min-height:0 !important;height:30px !important;width:auto !important;min-width:0 !important;flex:0 1 auto !important;}'
            + '}\n'
            + 'body.m-mobile:not(.m-unified) :is(' + MODAL_BOXES + '){ max-height: calc(100dvh - var(--orig-bar-h, 0px) - var(--m-nav-h, 0px) - 16px) !important; }\n'
            
            
            
            + 'body.m-mobile:not(.m-unified) #equipment-window:not(.equipment-window-embedded) .equipment-window-frame{ top: calc(50% + var(--orig-bar-h, 0px) / 2 - var(--m-nav-h, 0px) / 2) !important; max-height: calc(100dvh - 16px - var(--orig-bar-h, 0px) - var(--m-nav-h, 0px)) !important; }\n'
            
            
            
            
            
            
            
            
            
            
            
            + '@media ' + MOBILE_GEOM_MQ + '{\n'
            + '  body.m-mobile:not(.m-unified) #tab-content-panel:not(.equipment-panel-host){ height: auto !important; min-height: 0 !important; overflow: visible !important; }\n'
            + '  body.m-mobile:not(.m-unified) #tab-content-panel:not(.equipment-panel-host) > .ability-window-tab, body.m-mobile:not(.m-unified) #tab-content-panel:not(.equipment-panel-host) > [id^="tab-"]{ height: auto !important; overflow: visible !important; }\n'
            
            
            
            
            
            + '  body.m-mobile:not(.m-unified) #tab-content-panel:not(.equipment-panel-host) .classic-inventory-shell{ height: auto !important; }\n'
            + '  body.m-mobile:not(.m-unified) #tab-content-panel:not(.equipment-panel-host) .classic-inventory-viewport{ height: auto !important; overflow: visible !important; overscroll-behavior: auto !important; touch-action: manipulation !important; }\n'
            + '}\n'
            
            
            + 'body.m-mobile:not(.m-unified) :is(.classic-skill-grid-scroll, #warehouse-window-content, #interaction-content, .as-box, #combat-log, #sys-log, #card-book-body, #equip-book-body, #misc-book-body, #relic-book-body, #modal-compare, #item-modal > div:not(#modal-compare)){ -webkit-overflow-scrolling: touch; touch-action: pan-y pinch-zoom; overscroll-behavior: contain; }\n'
            
            
            
            
            
            + 'body.m-mobile:not(.m-unified) #modal-item-desc{ flex: 0 0 auto !important; }\n'
            
            
            + 'body.m-mobile:not(.m-unified) #equipment-window.equipment-window-embedded:not(.hidden){ touch-action: pinch-zoom; }\n'
            
            
            
            + 'body.m-mobile:not(.m-unified) :is(.equipment-window-frame, .warehouse-window-frame){ touch-action: pinch-zoom !important; }\n'
            
            
            
            + 'body.m-mobile:not(.m-unified) #login-art-stage{ height:auto !important; min-height:100dvh; aspect-ratio:auto !important; display:flex !important; flex-direction:column !important; justify-content:flex-start !important; }\n'
            + 'body.m-mobile:not(.m-unified) #login-title-layer, body.m-mobile:not(.m-unified) #main-menu, body.m-mobile:not(.m-unified) #login-meta-layer{ position:static !important; left:auto !important; right:auto !important; top:auto !important; bottom:auto !important; width:auto !important; transform:none !important; }\n'
            + 'body.m-mobile:not(.m-unified) #login-title-layer{ margin-top:14px; }\n'
            + 'body.m-mobile:not(.m-unified) #login-meta-layer{ margin:10px auto 18px !important; text-align:center; }';
        (document.head || document.documentElement).appendChild(st);
    }

    
    
    
    
    var LOAD_STAGE_PAD = 16;                                        
    var LOAD_MOBILE_MQ = '(max-width: 600px) and (orientation: portrait)';   
    var _loadMQ = null, _loadRO = null;
    function fitLoadStage() {
        var stage = document.getElementById('load-art-stage');
        var panel = document.getElementById('load-action-panel');
        if (!stage || !panel) return;
        if (!_loadMQ) { try { _loadMQ = matchMedia(LOAD_MOBILE_MQ); } catch (e) { return; } }
        if (!_loadMQ.matches) { stage.style.minHeight = ''; return; }   
        stage.style.minHeight = (panel.offsetTop + panel.offsetHeight + LOAD_STAGE_PAD) + 'px';
    }
    function watchLoadStage() {
        var panel = document.getElementById('load-action-panel');
        if (!panel) return;
        fitLoadStage();
        if (_loadRO || typeof ResizeObserver !== 'function') return;
        try { _loadRO = new ResizeObserver(fitLoadStage); _loadRO.observe(panel); } catch (e) {}
    }

    
    
    function syncMobileClass() {
        if (!document.body) return;
        document.body.classList.toggle('m-mobile', detectMobile());
    }

    function run() {
        syncMobileClass();
        ensureOffsetStyle();
        watchLoadStage();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
    else run();
    window.addEventListener('resize', function () { syncMobileClass(); fitLoadStage(); });

    
    
    
    
    var VIEWS = [
        { id: 'center', label: '⚔️ 戰鬥' },
        { id: 'left', label: '👥 隊伍' },
        { id: 'right', label: '🎒 背包' },
        { id: 'log', label: '📜 日誌' },
        { id: 'logout', label: '🚪 登出' }   
    ];
    var _navStyled = false;
    function ensureNavStyle() {
        if (_navStyled) return; _navStyled = true;
        var css = [
            'body:not(.m-mobile) #m-nav,body:not(.m-mobile) #m-log-sheet{display:none !important;}',
            'body.m-mobile:not(.m-unified) #m-nav{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:9600;background:#0f172a;border-top:1px solid #334155;padding-bottom:env(safe-area-inset-bottom,0px);}',
            'body.m-mobile:not(.m-unified) #m-nav .m-nav-btn{flex:1;background:transparent;border:none;color:#94a3b8;font-size:12px;font-weight:600;padding:10px 2px;cursor:pointer;}',
            'body.m-mobile:not(.m-unified) #m-nav .m-nav-btn.on{color:#38bdf8;background:rgba(56,189,248,.08);}',
            
            'body.m-mobile:not(.m-unified) #col-left,body.m-mobile:not(.m-unified) #col-center,body.m-mobile:not(.m-unified) #col-right{display:none !important;width:100% !important;max-width:none !important;}',
            'body.m-mobile:not(.m-unified).mview-left #col-left{display:flex !important;}',
            'body.m-mobile:not(.m-unified).mview-center #col-center{display:flex !important;}',
            'body.m-mobile:not(.m-unified).mview-right #col-right{display:flex !important;}',
            
            
            'body.m-mobile:not(.m-unified) #game-screen{padding-bottom:calc(8px + var(--m-nav-h,0px)) !important;}',
            
            'body.m-mobile:not(.m-unified) #ff-progress-indicator{bottom:calc(10px + var(--m-nav-h,0px)) !important;}',
            
            'body.m-mobile:not(.m-unified) #m-log-sheet{display:none;position:fixed;left:0;right:0;bottom:var(--m-nav-h,0px);height:46vh;z-index:9500;background:#0b1222;border-top:2px solid #475569;box-shadow:0 -10px 30px rgba(0,0,0,.6);flex-direction:column;}',
            'body.m-mobile:not(.m-unified).mlog-open #m-log-sheet{display:flex;}',
            'body.m-mobile:not(.m-unified) #m-log-hd{display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid #334155;color:#cbd5e1;font-weight:700;flex:0 0 auto;}',
            'body.m-mobile:not(.m-unified) #m-log-hd button{background:#1e293b;border:1px solid #334155;color:#e2e8f0;border-radius:6px;padding:2px 12px;cursor:pointer;}',
            'body.m-mobile:not(.m-unified) #m-log-body{flex:1;overflow:auto;padding:6px;min-height:0;}',
            'body.m-mobile:not(.m-unified) #m-log-body #log-row{flex-direction:column !important;height:100%;gap:0;}',
            
            'body.m-mobile:not(.m-unified) #m-log-body #combat-log-panel,body.m-mobile:not(.m-unified) #m-log-body #syslog-panel{height:100% !important;flex:1 1 100% !important;min-height:0;}',
            'body.m-mobile:not(.m-unified).mlog-sys #m-log-body #combat-log-panel{display:none !important;}',
            'body.m-mobile:not(.m-unified):not(.mlog-sys) #m-log-body #syslog-panel{display:none !important;}',
            'body.m-mobile:not(.m-unified) #m-log-hd .m-log-sw{background:#1e293b;border:1px solid #334155;color:#7dd3fc;border-radius:6px;padding:2px 10px;margin-right:6px;cursor:pointer;}',
            
            
            
            
            'body.m-mobile:not(.m-unified) .wandering-shout-menu,body.m-mobile:not(.m-unified) .wandering-taunt-menu,body.m-mobile:not(.m-unified) .pvp-kill-whisper-menu{z-index:9700 !important;max-height:60vh;overflow-y:auto;}',
            
            
            
            
            '#m-logout-modal{display:none;position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:99998;background:rgba(2,6,23,0.7);align-items:center;justify-content:center;padding:24px 24px calc(24px + var(--m-nav-h,0px));}',
            '#m-logout-modal.open{display:flex;}',
            '#m-logout-card{display:flex;flex-direction:column;max-height:100%;width:min(520px,94vw);background:#0f172a;border:1px solid #334155;border-radius:12px;padding:20px;box-shadow:0 20px 60px rgba(0,0,0,.6);}',
            '#m-logout-card>*{flex:none;}',   
            '#m-logout-msg{color:#e2e8f0;font-size:15px;line-height:1.7;text-align:center;margin-bottom:18px;}',
            
            '#m-logout-roster-t{color:#94a3b8;font-size:12px;margin-bottom:6px;}',
            '#m-logout-card #m-logout-slots{flex:0 1 auto;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:6px;align-content:start;overflow-y:auto;margin-bottom:16px;padding-bottom:2px;}',
            '#m-logout-hr{border:none;border-top:1px solid #334155;margin:0 0 16px;}',
            '.m-logout-slot{display:flex;align-items:center;gap:6px;min-width:0;background:#1e293b;border:1px solid #334155;border-radius:8px;padding:6px 8px;}',
            '.m-logout-slot-n{flex:1;min-width:0;color:#e2e8f0;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
            '.m-logout-slot-go{flex:none;background:#334155;border:1px solid #475569;color:#cbd5e1;border-radius:6px;padding:3px 9px;font-size:12px;font-family:inherit;cursor:pointer;touch-action:manipulation;}',
            '.m-logout-slot-go:active{background:#475569;}',
            '.m-logout-slot-cur{flex:none;color:#38bdf8;font-size:12px;font-weight:bold;}',
            '#m-logout-btns{display:flex;gap:10px;}',
            '#m-logout-btns button{flex:1;padding:11px;border-radius:8px;font-size:15px;font-weight:bold;cursor:pointer;font-family:inherit;border:1px solid #334155;touch-action:manipulation;}',
            '#m-logout-cancel{background:#1e293b;color:#cbd5e1;}',
            '#m-logout-cancel:active{background:#334155;}',
            '#m-logout-ok{background:#b45309;color:#fff;border-color:#d97706;}',
            '#m-logout-ok:active{background:#92400e;}',
            
            '#m-logout-overlay{position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:100000;background:#020617;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;}',
            '#m-logout-overlay-spin{width:38px;height:38px;border:3px solid #334155;border-top-color:#f59e0b;border-radius:50%;animation:m-logout-spin 0.8s linear infinite;}',
            '#m-logout-overlay-txt{color:#e2e8f0;font-size:15px;letter-spacing:0.5px;}',
            '@keyframes m-logout-spin{to{transform:rotate(360deg);}}'
        ].join('\n');
        var st = document.createElement('style'); st.id = 'afk-mobile-nav-style'; st.textContent = css;
        (document.head || document.documentElement).appendChild(st);
    }

    
    var _logHome = null;
    function ensureLogSheet() {
        var sheet = document.getElementById('m-log-sheet');
        if (!sheet) {
            sheet = document.createElement('div'); sheet.id = 'm-log-sheet';
            sheet.innerHTML = '<div id="m-log-hd"><span id="m-log-title">📜 戰鬥／系統日誌</span><span style="display:flex;align-items:center;"><button type="button" class="m-log-sw">⇆ 切換</button><button type="button" id="m-log-close">✕ 關閉</button></span></div><div id="m-log-body"></div>';
            document.body.appendChild(sheet);
            sheet.querySelector('#m-log-close').addEventListener('click', closeLog);
            sheet.querySelector('.m-log-sw').addEventListener('click', switchLog);
        }
        return sheet;
    }
    function moveLogToSheet() {
        var row = document.getElementById('log-row'); if (!row) return;
        var body = ensureLogSheet().querySelector('#m-log-body');
        if (row.parentNode !== body) { if (!_logHome) _logHome = row.parentNode; body.appendChild(row); }
    }
    function restoreLog() {
        var row = document.getElementById('log-row');
        if (row && _logHome && row.parentNode !== _logHome) _logHome.appendChild(row);
        var sheet = document.getElementById('m-log-sheet'); if (sheet) sheet.remove();
        document.body.classList.remove('mlog-open');
    }
    
    
    
    function setLogTitle() {
        var t = document.getElementById('m-log-title'); if (!t) return;
        t.textContent = document.body.classList.contains('mlog-sys') ? '🌐 世界頻道' : '📜 戰鬥／系統日誌';
    }
    function switchLog() {
        document.body.classList.toggle('mlog-sys');
        setLogTitle();
    }
    function openLog() { moveLogToSheet(); document.body.classList.add('mlog-open'); updateNavActive(); }
    function closeLog() { document.body.classList.remove('mlog-open'); updateNavActive(); }
    function toggleLog() { if (document.body.classList.contains('mlog-open')) closeLog(); else openLog(); }

    
    function saveBeforeLeaving() {
        var previous = window.__fb5CloseFlush, saved = false;
        try { window.__fb5CloseFlush = true; saved = typeof window.saveGame === 'function' && window.saveGame() === true; }
        catch (e) { saved = false; }
        finally { window.__fb5CloseFlush = previous; }
        if (!saved) alert('進度尚未成功保存，已停止登出或切換角色。請保留目前畫面，先檢查存檔與修復。');
        return saved;
    }
    function doLogout() {
        ensureNavStyle();
        var m = document.getElementById('m-logout-modal') || buildLogoutModal();
        renderLogoutRoster();   
        try { var mm = m.querySelector('#m-logout-msg'); if (mm) mm.innerHTML = logoutMsg(); } catch (e) {}   
        m.classList.add('open');
    }
    function logoutMsg() {
        var cap = (window.__afk && window.__afk.capHours) || 48, why = '';
        try { if (typeof currentRoleIsMercenary === 'function' && currentRoleIsMercenary()) why = '這隻角色目前受僱為其他角色的傭兵，登出後<b>不會</b>離線掛機。'; } catch (e) {}
        try { if (!why && typeof mapState !== 'undefined' && String(mapState.current || '').indexOf('town_') === 0) why = '目前人在村莊（安全區），登出後<b>不會</b>有離線收益；要離線掛機請先到狩獵地圖。'; } catch (e) {}
        return '回首頁前會<b>自動幫你存檔</b>，進度不會遺失。<br>' + (why || '登出後會開始離線掛機（上限 ' + cap + ' 小時）。') + '<br>確定回首頁？';
    }
    function buildLogoutModal() {
        var m = document.createElement('div');
        m.id = 'm-logout-modal';
        m.innerHTML =
            '<div id="m-logout-card">' +
            '<div id="m-logout-roster-t">切換角色</div>' +
            '<div id="m-logout-slots"></div>' +
            '<hr id="m-logout-hr">' +
            '<div id="m-logout-msg">回首頁前會<b>自動幫你存檔</b>，進度不會遺失。<br>登出後會開始離線掛機（上限 ' + ((window.__afk && window.__afk.capHours) || 48) + ' 小時）。<br>確定回首頁？</div>' +
            '<div id="m-logout-btns"><button id="m-logout-cancel" type="button">取消</button><button id="m-logout-ok" type="button">確定回首頁</button></div>' +
            '</div>';
        document.body.appendChild(m);
        function close() { m.classList.remove('open'); }
        m.addEventListener('click', function (e) { if (e.target === m) close(); });
        m.querySelector('#m-logout-cancel').addEventListener('click', close);
        m.querySelector('#m-logout-ok').addEventListener('click', function () {
            if (!saveBeforeLeaving()) return;   
            try { if (window.__afk && window.__afk.stamp) window.__afk.stamp(); } catch (e) {}   
            showLogoutOverlay();   
            requestAnimationFrame(function () { requestAnimationFrame(function () { try { location.reload(); } catch (e) {} }); });
        });
        return m;
    }
    function showLogoutOverlay(msg) {
        if (document.getElementById('m-logout-overlay')) return;
        var o = document.createElement('div');
        o.id = 'm-logout-overlay';
        o.innerHTML = '<div id="m-logout-overlay-spin"></div><div id="m-logout-overlay-txt"></div>';
        o.querySelector('#m-logout-overlay-txt').textContent = msg || '已自動存檔，正在回首頁…';
        document.body.appendChild(o);
    }
    
    function hideLogoutOverlay() {
        var o = document.getElementById('m-logout-overlay'); if (o) o.remove();
    }

    
    
    
    
    
    
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    
    
    
    function settling() {
        try { if (window.__afk && typeof __afk.busy === 'function' && __afk.busy()) return true; } catch (e) {}
        try { if (typeof catchupActive === 'function' && catchupActive()) return true; } catch (e) {}
        return false;
    }
    
    
    var UPSTREAM_SLOT_MAX = 8;
    function slotMax() { return (typeof SAVE_SLOT_MAX !== 'undefined') ? SAVE_SLOT_MAX : UPSTREAM_SLOT_MAX; }
    function showRoster(show, box, t, hr) {
        box.style.display = show ? '' : 'none';
        if (t) t.style.display = show ? '' : 'none';
        if (hr) hr.style.display = show ? '' : 'none';
    }
    function renderLogoutRoster() {
        var box = document.getElementById('m-logout-slots'), t = document.getElementById('m-logout-roster-t'), hr = document.getElementById('m-logout-hr');
        if (!box) return;
        if (typeof slotSummary !== 'function') {   
            showRoster(false, box, t, hr);
            return;
        }
        var cur = (typeof currentSlot !== 'undefined') ? String(currentSlot) : '', html = '', n, sum, nm, others = 0;
        var busy = settling();   
        for (n = 1; n <= slotMax(); n++) {
            sum = null;
            try { sum = slotSummary(n); } catch (e) { sum = null; }
            if (!sum) continue;   
            nm = esc(sum.name || sum.cls || ('存檔 ' + n));
            if (String(n) !== cur) others++;
            html += '<div class="m-logout-slot"><span class="m-logout-slot-n" title="' + nm + '">' + nm + '</span>' +
                (String(n) === cur ? '<span class="m-logout-slot-cur">目前</span>'
                    : (busy ? '' : '<button type="button" class="m-logout-slot-go" data-slot="' + n + '">切換</button>')) + '</div>';
        }
        showRoster(others > 0, box, t, hr);   
        if (!others) { box.innerHTML = ''; return; }
        if (t) t.textContent = busy ? '切換角色（離線結算中，結束後才能切換）' : '切換角色';
        box.innerHTML = html;
        box.querySelectorAll('.m-logout-slot-go').forEach(function (b) {
            b.addEventListener('click', function () { switchToSlot(parseInt(b.getAttribute('data-slot'), 10)); });
        });
    }

    
    
    
    
    
    
    
    function switchToSlot(n) {
        if (!(n > 0) || typeof window.loadGame !== 'function') return;
        var ok = false;
        try { ok = (typeof slotSummary === 'function') && !!slotSummary(n); } catch (e) { ok = false; }
        if (!ok) { renderLogoutRoster(); return; }   
        
        if (typeof player === 'undefined' || !player || !player.cls) return;
        if (settling()) { renderLogoutRoster(); return; }   
        if (!saveBeforeLeaving()) return;
        var m = document.getElementById('m-logout-modal'); if (m) m.classList.remove('open');
        showLogoutOverlay('已自動存檔，正在切換角色…');   
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                
                
                try { if (window.__afk && window.__afk.stamp) window.__afk.stamp(); } catch (e) {}
                
                
                var left = false;
                try { left = (typeof returnToCharacterSelect === 'function') && returnToCharacterSelect(); } catch (e) {}
                if (!left) { hideLogoutOverlay(); alert('角色切換尚未完成，已保留目前角色。請先檢查存檔與修復。'); return; }
                try { currentSlot = n; window.loadGame(); } catch (e) { try { console.warn('[AFK-mobile] 換角載入失敗', e); } catch (e2) {} }
                hideLogoutOverlay();
            });
        });
    }

    function setView(id) {
        if (document.body.classList.contains('mlog-open')) closeLog();   
        document.body.classList.remove('mview-left', 'mview-center', 'mview-right');
        document.body.classList.add('mview-' + id);
        updateNavActive();
    }
    function currentView() { var m = document.body.className.match(/mview-(left|center|right)/); return m ? m[1] : null; }
    function updateNavActive() {
        var nav = document.getElementById('m-nav'); if (!nav) return;
        var view = currentView(), logOpen = document.body.classList.contains('mlog-open');
        var btns = nav.querySelectorAll('.m-nav-btn');
        for (var i = 0; i < btns.length; i++) {
            var id = btns[i].getAttribute('data-view');
            btns[i].classList.toggle('on', id === 'log' ? logOpen : (!logOpen && id === view));
        }
    }
    
    function applyNavH() {
        var nav = document.getElementById('m-nav');
        var h = 0;
        if (nav && document.body.classList.contains('m-mobile')) {
            try { h = Math.ceil(nav.getBoundingClientRect().height); } catch (e) {}
        }
        document.documentElement.style.setProperty('--m-nav-h', h + 'px');
    }

    function buildNav() {
        if (!detectMobile()) return;
        var gs = document.getElementById('game-screen');
        if (!gs || gs.classList.contains('hidden')) return;   
        ensureNavStyle();
        moveLogToSheet();   
        if (!document.getElementById('m-nav')) {
            var nav = document.createElement('div'); nav.id = 'm-nav';
            VIEWS.forEach(function (v) {
                var btn = document.createElement('button');
                btn.className = 'm-nav-btn'; btn.type = 'button';
                btn.setAttribute('data-view', v.id); btn.textContent = v.label;
                btn.addEventListener('click', v.id === 'log' ? toggleLog : (v.id === 'logout' ? doLogout : function (id) { return function () { setView(id); }; }(v.id)));
                nav.appendChild(btn);
            });
            document.body.appendChild(nav);
            var justEntered = true;   
        }
        if (!currentView()) setView('center');   
        else updateNavActive();
        if (justEntered) autoOpenSysLog();   
    }
    
    
    
    
    function autoOpenSysLog() {
        openLog();
        if (document.body.classList.contains('mlog-sys')) switchLog();   
        try { if (typeof switchLogTab === 'function') switchLogTab('sys'); } catch (e) {}   
        setLogTitle();
    }
    function navTick() {
        if (document.documentElement.dataset.mobileShell === 'unified') return;
        var gs = document.getElementById('game-screen');
        var inGame = detectMobile() && gs && !gs.classList.contains('hidden');
        if (inGame) buildNav();
        else {
            var nav = document.getElementById('m-nav'); if (nav) nav.remove();
            restoreLog();   
            document.body.classList.remove('mview-left', 'mview-center', 'mview-right');
        }
        applyNavH();
    }
    
    
    
    function bindEquipTouchScroll() {
        var win = document.getElementById('equipment-window');
        if (!win || win.__afkTouchScroll) return; win.__afkTouchScroll = true;
        var y0 = 0, st0 = 0, moved = false;
        win.addEventListener('touchstart', function (e) {
            if (!document.body.classList.contains('m-mobile')) return;
            var gs = document.getElementById('game-screen'); if (!gs) return;
            y0 = e.touches[0].clientY; st0 = gs.scrollTop; moved = false;
        }, { passive: true });
        win.addEventListener('touchmove', function (e) {
            if (!document.body.classList.contains('m-mobile')) return;
            var gs = document.getElementById('game-screen'); if (!gs) return;
            var dy = e.touches[0].clientY - y0;
            if (Math.abs(dy) > 8) moved = true;
            gs.scrollTop = st0 - dy;
        }, { passive: true });
        win.addEventListener('click', function (e) {
            if (moved) { moved = false; e.stopPropagation(); e.preventDefault(); }
        }, true);
    }
    if (document.documentElement.dataset.mobileShell !== 'unified') bindEquipTouchScroll();

    if (document.documentElement.dataset.mobileShell !== 'unified') setInterval(function () { if (!document.hidden) navTick(); }, 1500);   
    navTick();
    
    
    
    (function () {
        var gs = document.getElementById('game-screen');
        if (!gs || typeof MutationObserver === 'undefined') return;
        try { new MutationObserver(function () { navTick(); }).observe(gs, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}
    })();

    
    
    window.__afkm = { version: '2.0.0', logout: doLogout, isMobile: detectMobile, setView: setView, openLog: openLog, setLog: function (which) { if (which === 'sys') autoOpenSysLog(); else openLog(); } };

    try { console.log('[AFK-mobile] hooks OK — 手機薄殼（橫幅讓位·版面用上游原版）。'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-mobile.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'uiscale', name: '畫面調整（縮放與框大小，電腦版）', group: '遊戲介面', def: true,
    desc: '遊戲畫面整體縮放（依視窗大小自動，也可手動 60%～100%），左右欄、地圖／日誌、戰鬥日誌／世界頻道都能拖曳調整大小；選角畫面不受影響；手機版不套用。設定只存在這台裝置' });
  if (T && !T.enabled('uiscale')) return;
  var KEY = 'afk_uiscale_v1';
  var DEF = { auto: true, scale: 1, left: 340, right: 380, log: 0, split: 50 };   
  var NEED_W = 1360, NEED_H = 640;
  var MIN = 0.6, MAX = 1, STEP = 0.05, WMIN = 240, WMAX = 640, HMIN = 140, HMAX = 900, SMIN = 20, SMAX = 80;
  var num = function (v, d) { v = Number(v); return isFinite(v) ? v : d; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var pick = function (w, h) { return clamp(Math.floor(Math.min(w / NEED_W, h / NEED_H) * 20 + 1e-6) / 20, MIN, MAX); };
  var load = function () {
    var o = null; try { o = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    o = o && typeof o === 'object' ? o : {};
    
    var auto = typeof o.auto === 'boolean' ? o.auto : (o.scale == null || Number(o.scale) === 0.8);
    return { auto: auto, scale: clamp(num(o.scale, DEF.scale) || DEF.scale, MIN, MAX), left: num(o.left, DEF.left) || DEF.left, right: num(o.right, DEF.right) || DEF.right, log: num(o.log, DEF.log), split: num(o.split, DEF.split) || DEF.split };
  };
  var cfg = load();
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (e) {} };
  var mobile = function () {
    try { if (W.__afkm && typeof W.__afkm.isMobile === 'function' && W.__afkm.isMobile()) return true; } catch (e) {}
    return W.innerWidth < 900 || document.documentElement.classList.contains('m-mobile') || (document.body && document.body.classList.contains('m-mobile'));
  };
  var $ = function (id) { return document.getElementById(id); };
  var css = document.createElement('style'); css.id = 'afk-uiscale-css';
  css.textContent = '.afk-ui-gutter{flex:0 0 8px;align-self:stretch;cursor:col-resize;border-radius:4px;background:transparent;outline:none;margin:0 -6px;position:relative;z-index:5}'
    + '.afk-ui-gutter::after{content:"";position:absolute;top:0;bottom:0;left:3px;width:2px;background:#47556966;border-radius:2px}'
    + '.afk-ui-gutter.h{flex:0 0 8px;cursor:row-resize;margin:-6px 0;align-self:auto;width:100%}'
    + '.afk-ui-gutter.h::after{top:3px;bottom:auto;left:0;right:0;width:auto;height:2px}'
    + '.afk-ui-gutter:hover::after,.afk-ui-gutter:focus::after,.afk-ui-gutter.drag::after{background:#fbbf24}'
    + 'body.afk-ui-dragging{user-select:none}body.afk-ui-dragging.col{cursor:col-resize}body.afk-ui-dragging.row{cursor:row-resize}'
    + 'body.afk-ui-on #game-screen #map-view-panel.afk-ui-maph{flex:1 1 0 !important;min-height:0 !important}'
    + 'body.afk-ui-on #game-screen #log-row.afk-ui-logh{flex:0 0 var(--afk-ui-log) !important;min-height:0 !important}'
    
    
    + 'body.afk-ui-on #game-screen #map-view-panel{overflow:hidden}'
    
    
    + '@keyframes afkFixedBattleStage{from{transform:none}to{transform:none}}'
    + 'body.afk-ui-on #game-screen #battle-view.vfx-shake,body.afk-ui-on #game-screen #battle-view.vfx-bossshake{animation-name:afkFixedBattleStage!important}'
    + 'body.afk-ui-on #game-screen #map-view-panel.afk-ui-maph #town-view:not(.hidden){flex:1 1 0 !important;min-height:0 !important;height:auto !important;width:auto !important;max-width:100% !important;aspect-ratio:16/9;align-self:center}'
    + 'body.afk-ui-on #game-screen #map-view-panel.afk-ui-maph #battle-view:not(.hidden){flex:1 1 0 !important;min-height:0 !important;height:auto !important;width:auto !important;max-width:100% !important;align-self:center}'
    + 'body.afk-ui-on.afk-npclist #game-screen #map-view-panel.afk-ui-maph #town-view:not(.hidden){width:100% !important;aspect-ratio:auto}'   
    + 'body.afk-ui-on #game-screen #combat-log-panel.afk-ui-split{flex:0 0 calc(var(--afk-ui-split) - 8px) !important}'
    + '#afk-ui-btn{position:fixed;left:8px;bottom:8px;z-index:60;font-size:12px;padding:3px 8px;border-radius:6px;background:#0f172acc;border:1px solid #475569;color:#e2e8f0;cursor:pointer}'
    + '#afk-ui-btn.in{position:absolute;left:8px;top:50%;bottom:auto;transform:translateY(-50%);z-index:2;font-weight:400;text-shadow:none;white-space:nowrap}'
    + '#afk-ui-pop{position:fixed;left:8px;bottom:38px;z-index:61;background:#0f172af2;border:1px solid #64748b;border-radius:8px;padding:10px 12px;color:#e2e8f0;font-size:13px;min-width:250px;max-width:340px;box-shadow:0 6px 24px #000a}'
    + '#afk-ui-pop input[type=range]{width:100%}#afk-ui-pop .row{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:6px}#afk-ui-pop button{padding:2px 8px;border:1px solid #64748b;border-radius:5px;background:#1e293b;color:#e2e8f0;cursor:pointer}';
  document.head.appendChild(css);

  var inGame = function () { var gs = $('game-screen'); return !!(gs && !gs.classList.contains('hidden')); };
  var apply = function () {
    var gs = $('game-screen'), L = $('col-left'), R = $('col-right'), M = $('map-view-panel'), LR = $('log-row'), CL = $('combat-log-panel');
    var on = !mobile();
    if (cfg.auto) cfg.scale = pick(W.innerWidth, W.innerHeight);
    document.body.classList.toggle('afk-ui-on', on);
    if (gs) gs.style.zoom = on && cfg.scale !== 1 ? String(cfg.scale) : '';
    if (L) { L.style.width = on ? cfg.left + 'px' : ''; L.style.flex = on ? '0 0 ' + cfg.left + 'px' : ''; }
    if (R) { R.style.width = on ? cfg.right + 'px' : ''; R.style.flex = on ? '0 0 ' + cfg.right + 'px' : ''; }
    var lh = on && cfg.log > 0;
    if (gs) gs.style.setProperty('--afk-ui-log', cfg.log + 'px');
    if (M) M.classList.toggle('afk-ui-maph', lh);
    if (LR) LR.classList.toggle('afk-ui-logh', lh);
    if (gs) gs.style.setProperty('--afk-ui-split', cfg.split + '%');
    if (CL) CL.classList.toggle('afk-ui-split', on && cfg.split !== DEF.split);
    document.querySelectorAll('.afk-ui-gutter').forEach(function (g) { g.style.display = on ? '' : 'none'; });
    var b = $('afk-ui-btn'); if (b) { b.textContent = '🖥 ' + (cfg.auto ? '自動 ' : '') + Math.round(cfg.scale * 100) + '%'; b.style.display = on && inGame() ? '' : 'none'; }
    if (!on) { var p = $('afk-ui-pop'); if (p) p.remove(); }
    try { W.dispatchEvent(new Event('resize')); } catch (e) {}
  };
  
  var SPEC = {
    left: { axis: 'x', sign: 1, min: WMIN, max: WMAX, label: '調整左欄寬度' },
    right: { axis: 'x', sign: -1, min: WMIN, max: WMAX, label: '調整右欄寬度' },
    log: { axis: 'y', sign: -1, min: HMIN, max: HMAX, label: '調整地圖與日誌的高度' },
    split: { axis: 'x', sign: 1, min: SMIN, max: SMAX, label: '調整戰鬥日誌與世界頻道的寬度', pct: true }
  };
  var gutter = function (key) {
    var sp = SPEC[key], g = document.createElement('div');
    g.className = 'afk-ui-gutter' + (sp.axis === 'y' ? ' h' : ''); g.tabIndex = 0; g.dataset.side = key;
    g.setAttribute('role', 'separator'); g.setAttribute('aria-orientation', sp.axis === 'y' ? 'horizontal' : 'vertical'); g.setAttribute('aria-label', sp.label + '（雙擊回到預設）');
    var start = 0, startV = 0, span = 1;
    var cur = function () {   
      if (key === 'log' && !(cfg.log > 0)) { var lr = $('log-row'); return lr ? Math.round(lr.getBoundingClientRect().height / (cfg.scale || 1)) : 340; }
      return cfg[key];
    };
    var move = function (ev) {
      var d = ((sp.axis === 'y' ? ev.clientY : ev.clientX) - start) / (cfg.scale || 1);
      if (sp.pct) d = d / span * 100;
      cfg[key] = clamp(Math.round(startV + sp.sign * d), sp.min, sp.max); apply();
    };
    var up = function () { g.classList.remove('drag'); document.body.classList.remove('afk-ui-dragging', 'col', 'row'); W.removeEventListener('pointermove', move); W.removeEventListener('pointerup', up); save(); };
    g.addEventListener('pointerdown', function (ev) {
      ev.preventDefault(); start = sp.axis === 'y' ? ev.clientY : ev.clientX; startV = cur();
      if (sp.pct) { var lr = $('log-row'); span = lr ? Math.max(1, lr.getBoundingClientRect().width / (cfg.scale || 1)) : 1; }
      g.classList.add('drag'); document.body.classList.add('afk-ui-dragging', sp.axis === 'y' ? 'row' : 'col');
      W.addEventListener('pointermove', move); W.addEventListener('pointerup', up);
    });
    g.addEventListener('dblclick', function () { cfg[key] = DEF[key]; apply(); save(); });
    g.addEventListener('keydown', function (ev) {
      var k = ev.key, d = 0;
      if (sp.axis === 'x') d = k === 'ArrowLeft' ? -1 : k === 'ArrowRight' ? 1 : 0; else d = k === 'ArrowUp' ? -1 : k === 'ArrowDown' ? 1 : 0;
      if (!d) return;
      ev.preventDefault(); cfg[key] = clamp(cur() + sp.sign * d * (sp.pct ? 2 : 10), sp.min, sp.max); apply(); save();
    });
    return g;
  };
  var pop = function () {
    var old = $('afk-ui-pop'); if (old) { old.remove(); return; }
    var p = document.createElement('div'); p.id = 'afk-ui-pop';
    p.innerHTML = '<b>畫面調整</b><div class="row"><span>整體縮放</span><span id="afk-ui-val"></span></div>'
      + '<input type="range" id="afk-ui-range" min="' + MIN * 100 + '" max="' + MAX * 100 + '" step="' + STEP * 100 + '" aria-label="整體縮放">'
      + '<div class="row"><button type="button" id="afk-ui-auto"></button></div>'
      + '<div class="row"><span id="afk-ui-sz" style="color:#cbd5e1"></span></div>'
      + '<div class="row"><button type="button" id="afk-ui-reset">全部重設</button><button type="button" id="afk-ui-close">關閉</button></div>'
      + '<div style="color:#94a3b8;font-size:12px;margin-top:6px">框的大小：拖曳框與框中間的細線，或點一下細線後用方向鍵；雙擊細線＝那條線回到預設。只縮放遊戲畫面，選角畫面不變。</div>';
    document.body.appendChild(p);
    var r = p.querySelector('#afk-ui-range'), sync = function () {
      r.value = Math.round(cfg.scale * 100); p.querySelector('#afk-ui-val').textContent = (cfg.auto ? '自動 ' : '') + Math.round(cfg.scale * 100) + '%';
      var a = p.querySelector('#afk-ui-auto'); a.textContent = cfg.auto ? '✓ 自動（依視窗大小）' : '改回自動（依視窗大小）'; a.setAttribute('aria-pressed', String(!!cfg.auto));
      p.querySelector('#afk-ui-sz').textContent = '左欄 ' + cfg.left + '／右欄 ' + cfg.right + '／日誌高 ' + (cfg.log > 0 ? cfg.log : '自動') + '／戰鬥日誌 ' + cfg.split + '%';
    };
    r.addEventListener('input', function () { cfg.auto = false; cfg.scale = clamp(Math.round(Number(r.value) / 5) * 5 / 100, MIN, MAX); apply(); sync(); save(); });
    p.querySelector('#afk-ui-auto').onclick = function () { cfg.auto = true; apply(); sync(); save(); };
    p._sync = sync;
    p.querySelector('#afk-ui-reset').onclick = function () { cfg = { auto: true, scale: DEF.scale, left: DEF.left, right: DEF.right, log: DEF.log, split: DEF.split }; apply(); sync(); save(); };
    p.querySelector('#afk-ui-close').onclick = function () { p.remove(); };
    sync();
  };
  var install = function () {
    var gs = $('game-screen'), L = $('col-left'), C = $('col-center'), R = $('col-right'), LR = $('log-row'), SY = $('syslog-panel');
    if (!gs || !L || !C || !R || document.querySelector('.afk-ui-gutter')) return;
    gs.insertBefore(gutter('left'), C); gs.insertBefore(gutter('right'), R);
    if (LR && LR.parentNode === C) C.insertBefore(gutter('log'), LR);
    if (LR && SY && SY.parentNode === LR) LR.insertBefore(gutter('split'), SY);
    var b = document.createElement('button'); b.type = 'button'; b.id = 'afk-ui-btn'; b.title = '畫面調整'; b.onclick = pop;
    
    var tb = $('squad-tab-btn-skill'), pn = tb && tb.closest('.panel'), hd = pn && pn.querySelector('.panel-header'); if (hd) { hd.style.position = 'relative'; b.className = 'in'; hd.appendChild(b); } else document.body.appendChild(b);
    apply();
    
    try { new MutationObserver(function () { var bb = $('afk-ui-btn'); if (bb) bb.style.display = !mobile() && inGame() ? '' : 'none'; if (!inGame()) { var pp = $('afk-ui-pop'); if (pp) pp.remove(); } }).observe(gs, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install); else install();
  var rt = 0, last = null;
  W.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { var m = mobile(), s = cfg.auto ? pick(W.innerWidth, W.innerHeight) : cfg.scale; if (m !== last || s !== cfg.scale) { last = m; apply(); var p = $('afk-ui-pop'); if (p && p._sync) p._sync(); } }, 150); });
  W.__afkUiScale = { cfg: function () { return cfg; }, apply: apply, mobile: mobile, pick: pick, DEF: DEF, set: function (o) { o = o || {}; if (o.scale != null && o.auto == null) o = Object.assign({ auto: false }, o); Object.assign(cfg, o); cfg.scale = clamp(cfg.scale, MIN, MAX); apply(); save(); } };
})();

}catch(e){try{console.error("[pack] afk-uiscale.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('backnav')) return;   

  function isMobile() {
    try {
      var sc = window.__mobileScaling;
      if (sc && typeof sc.isMobileDevice === 'function' && sc.isMobileDevice()) return true;
    } catch (e) {}
    return (navigator.maxTouchPoints || 0) > 0
      || (window.matchMedia && window.matchMedia('(max-width: 768px)').matches)
      || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)
      || navigator.standalone === true;
  }

  var SUBS = ['load-select-panel', 'creation-panel'];
  
  
  
  
  function vis(id) {
    var e = document.getElementById(id);
    return !!(e && !e.classList.contains('hidden') && e.getClientRects().length);
  }
  function subVisible() { for (var i = 0; i < SUBS.length; i++) if (vis(SUBS[i])) return true; return false; }

  var trap = null;   

  function pushTrap() {
    if (trap || !window.AFK_NAV) return;
    trap = AFK_NAV.push(onBack);
  }
  function consumeTrap() {
    if (!trap) return;
    var h = trap; trap = null;
    AFK_NAV.pop(h);
  }
  
  
  function onBack() {
    trap = null;
    if (!subVisible()) return;
    routeBack();
    syncTrap();
  }

  
  function syncTrap() {
    if (!isMobile()) return;
    if (subVisible()) pushTrap(); else consumeTrap();
  }

  function routeBack() {
    
    if (vis('creation-panel') && typeof window.backToMenu === 'function') window.backToMenu();
    else if (vis('load-select-panel') && typeof window.loadBackToMenu === 'function') window.loadBackToMenu();
  }

  
  

  
  function wrapEnter(name) {
    var orig = window[name];
    if (typeof orig !== 'function' || orig.__afkBack) return;
    var w = function () {
      var r = orig.apply(this, arguments);
      try { syncTrap(); } catch (e) {}
      return r;
    };
    w.__afkBack = true; window[name] = w;
  }
  
  function wrapLeave(name) {
    var orig = window[name];
    if (typeof orig !== 'function' || orig.__afkBack) return;
    var w = function () {
      var r = orig.apply(this, arguments);
      try { syncTrap(); } catch (e) {}
      return r;
    };
    w.__afkBack = true; window[name] = w;
  }

  function install() {
    if (typeof window.openLoadSelect !== 'function') return false;
    wrapEnter('openLoadSelect');   
    wrapEnter('showCreation');     
    wrapLeave('loadBackToMenu');   
    wrapLeave('backToMenu');       
    wrapLeave('startGame');        
    wrapLeave('loadGame');         
    return true;
  }

  
  
  function announce() {
    console.log('[AFK-backnav] hooks OK — 手機返回鍵/手勢在「角色選擇/創角」回上層已掛上。');
  }
  if (install()) announce();
  else {
    var n = 0, iv = setInterval(function () {
      if (install()) { clearInterval(iv); announce(); }
      else if (++n > 40) { clearInterval(iv); console.warn('[AFK-backnav] 找不到 openLoadSelect(上游可能改了選角畫面的函式名/面板 id),返回鍵處理停用。'); }
    }, 150);
  }
})();

}catch(e){try{console.error("[pack] afk-backnav.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('battlehud')) return;   

  
  
  
  
  
  var MOBILE_MQ = '(max-width: 768px), (max-height: 520px) and (pointer: coarse)';
  var MIRROR_MS = 300;   

  var SRC = {   
    name: 'st-class', nameFallback: 'st-classname',
    lv: 'st-lv', ac: 'st-ac', mr: 'st-mr', gold: 'st-gold',
    hp: 'txt-hp', mp: 'txt-mp', hpBar: 'bar-hp', mpBar: 'bar-mp', expBar: 'bar-exp'
  };

  
  
  
  
  
  
  var _banner = null;
  function findBanner() {
    if (_banner && _banner.isConnected) return _banner;
    _banner = findBannerScan();
    return _banner;
  }
  function findBannerScan() {
    var els = document.body ? document.body.children : [];
    for (var i = 0; i < els.length; i++) {
      var e = els[i], s;
      if (!e || e.tagName !== 'DIV') continue;
      try { s = getComputedStyle(e); } catch (_) { continue; }
      if (s.position === 'fixed' && s.top === '0px' && parseInt(s.zIndex || '0', 10) > 1000000) {
        if (/shines871|官方|非官方|轉載/.test(e.textContent || '')) return e;
      }
    }
    return null;
  }
  function fitTop() {
    var gs = document.getElementById('game-screen'), strip = document.getElementById('m-status');
    if (!gs || !strip) return;
    if (document.body.classList.contains('afk-hud-tab')) { strip.style.top = ''; }   
    var bar = findBanner(), barBottom = bar ? Math.max(0, Math.ceil(bar.getBoundingClientRect().bottom)) : 0;
    
    var top = Math.max(0, barBottom - Math.round(gs.getBoundingClientRect().top));
    var v = top + 'px';
    if (strip.style.top !== v) strip.style.top = v;
    
    document.documentElement.style.setProperty('--afk-hud-bar-h', barBottom + 'px');
  }

  
  var FIT_MIN_MS = 300;
  var _fitLast = 0, _fitPending = null;
  function fitTopThrottled() {
    var now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    var wait = FIT_MIN_MS - (now - _fitLast);
    if (wait <= 0) { _fitLast = now; fitTop(); return; }
    if (_fitPending) return;
    _fitPending = setTimeout(function () {
      _fitPending = null;
      _fitLast = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
      fitTop();
    }, wait);
  }

  
  function refitSoon() {
    try { requestAnimationFrame(function () { requestAnimationFrame(fitTop); }); } catch (e) { fitTop(); }
    [120, 400, 1200, 2500].forEach(function (ms) { setTimeout(fitTop, ms); });
  }

  function txt(id) { var e = document.getElementById(id); return e ? e.textContent.trim() : ''; }
  function barW(id) { var e = document.getElementById(id); return (e && e.style.width) ? e.style.width : '0%'; }
  function setTxt(el, v) { if (el && el.textContent !== v) el.textContent = v; }
  function setW(el, v) { if (el && el.style.width !== v) el.style.width = v; }

  function buildStrip() {
    var d = document.createElement('div');
    d.id = 'm-status';
    d.innerHTML =
      '<div class="ms-row ms-row1">' +
        '<span class="ms-seg ms-name"><b id="ms-name">--</b></span>' +
        '<span class="ms-seg ms-lv">Lv <b id="ms-lv">--</b></span>' +
        '<span class="ms-seg ms-ac">防 <b id="ms-ac">--</b></span>' +
        '<span class="ms-seg ms-mr">魔防 <b id="ms-mr">--</b></span>' +
        '<span class="ms-seg ms-gold">💰 <span id="ms-gold">--</span></span>' +
      '</div>' +
      '<div class="ms-row ms-row2">' +
        '<div class="ms-bar ms-hp"><i class="ms-bar-fill" id="ms-hp-bar"></i><span class="ms-bar-txt"><b>HP</b> <span id="ms-hp">--</span></span></div>' +
        '<div class="ms-bar ms-mp"><i class="ms-bar-fill" id="ms-mp-bar"></i><span class="ms-bar-txt"><b>MP</b> <span id="ms-mp">--</span></span></div>' +
        
        '<span class="ms-seg ms-sherine" id="ms-sherine" style="display:none"></span>' +
        '<span class="ms-seg ms-info" title="點狀態列看完整角色資訊">ⓘ</span>' +
      '</div>' +
      '<div id="ms-exp"></div>';
    return d;
  }

  
  
  
  
  
  var _statLayer = null;
  var _spHome = null;   
  function buildStatModal() {
    var m = document.createElement('div');
    m.id = 'm-stat-modal';
    m.innerHTML = '<div id="m-stat-card"><div id="m-stat-bar"><button type="button" id="m-stat-close" title="關閉">✕</button></div><div id="m-stat-body"></div></div>';
    m.addEventListener('click', function (e) { if (e.target === m) closeStatModal(); });   
    m.querySelector('#m-stat-close').addEventListener('click', function (e) { e.stopPropagation(); closeStatModal(); });
    document.body.appendChild(m);
    return m;
  }
  function openStatModal() {
    if (document.body.classList.contains('m-stat-open')) return;
    var sp = document.getElementById('status-panel');
    var m = document.getElementById('m-stat-modal') || buildStatModal();
    var body = m.querySelector('#m-stat-body');
    if (!sp || !body) return;
    if (!_spHome) _spHome = { parent: sp.parentNode, next: sp.nextSibling };
    body.appendChild(sp);
    document.body.classList.add('m-stat-open');
    
    _statLayer = (window.AFK_UI && AFK_UI.openLayer) ? AFK_UI.openLayer(dismissStatModal) : null;
  }
  function closeStatModal() {
    if (_statLayer && window.AFK_UI && AFK_UI.closeLayer) AFK_UI.closeLayer(_statLayer);
    else dismissStatModal();
  }
  
  function dismissStatModal() {
    _statLayer = null;
    document.body.classList.remove('m-stat-open');
    var sp = document.getElementById('status-panel');
    if (!sp || !_spHome || !_spHome.parent) return;
    
    var next = (_spHome.next && _spHome.next.parentNode === _spHome.parent) ? _spHome.next : null;
    _spHome.parent.insertBefore(sp, next);
  }

  function injectCSS() {
    if (document.getElementById('afk-battlehud-style')) return;
    var s = document.createElement('style');
    s.id = 'afk-battlehud-style';
    s.textContent = [
      '#m-status,#m-stat-modal{display:none;}',    
       
      '#m-status{flex-direction:column;flex:0 0 auto;gap:6px;width:100%;padding:6px 8px 8px;border:1px solid #8d6846;border-radius:4px;background:linear-gradient(180deg,rgba(48,47,57,.98),rgba(28,27,34,.98));box-shadow:0 4px 12px rgba(0,0,0,.72);font-size:13px;color:#e8e2d6;line-height:1.2;}',
       
      '@media ' + MOBILE_MQ + '{',
      '#mobile-vitals{display:none !important;}',
      '#m-status{display:flex !important;position:sticky;top:0;z-index:70;order:-11;}',
      '}',
      

      'body.afk-hud-tab #m-status{display:flex !important;position:sticky;top:0;z-index:70;order:0;margin:0 0 6px;}',
      'body.afk-hud-tab #mobile-vitals{display:none !important;}',
      

      '#m-status .ms-row{display:flex;align-items:center;}',
      '#m-status .ms-row1{gap:6px 12px;flex-wrap:wrap;}',
      '#m-status .ms-seg{white-space:nowrap;}',
       
      '#m-status #ms-name{display:inline-block;max-width:38vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:bottom;color:#fff;font-weight:bold;font-size:14px;}',
      '#m-status .ms-lv,#m-status .ms-ac,#m-status .ms-mr{color:#b3a893;}',
      '#m-status #ms-lv{color:#fff;font-size:15px;}',
      '#m-status #ms-ac,#m-status #ms-mr{color:#bfdbfe;font-size:14px;}',
      '#m-status .ms-gold{color:#fbbf24;font-weight:bold;}',
       
      '#m-status .ms-sherine{flex:0 0 auto;font-weight:bold;font-size:14px;color:#c4b5fd;text-shadow:0 0 6px rgba(196,181,253,.85);}',
      '#m-status .ms-sherine.ms-sherine-mad{color:#fca5a5;text-shadow:0 0 7px rgba(248,113,113,.9);}',
      '#m-status .ms-info{flex:0 0 auto;color:#b3a893;font-size:13px;}',
      '#m-status{cursor:pointer;touch-action:manipulation;}',
      '#m-status:active{filter:brightness(1.18);}',
       
      'body.m-stat-open #m-stat-modal{display:flex;position:fixed;left:0;right:0;bottom:0;top:var(--afk-hud-bar-h,0px);z-index:80;align-items:center;justify-content:center;background:rgba(2,6,23,.72);padding:16px 16px calc(16px + var(--m-nav-h,0px));}',
      '#m-stat-card{position:relative;width:min(92vw,420px);max-height:100%;overflow-y:auto;}',
      '#m-stat-bar{display:flex;justify-content:flex-end;margin-bottom:6px;}',
      '#m-stat-close{width:36px;height:36px;border:1px solid #5f5148;border-radius:8px;background:rgba(40,38,46,.95);color:#e8e2d6;font-size:17px;font-family:inherit;cursor:pointer;touch-action:manipulation;}',
      '#m-stat-close:active{background:rgba(72,66,80,.95);}',
      '#m-stat-body{width:100%;}',
       
      '#m-stat-body #status-panel{display:flex !important;width:100% !important;margin:0 !important;}',
      '#m-status .ms-row2{gap:8px;}',
      '#m-status .ms-bar{position:relative;flex:1 1 0;min-width:0;height:20px;overflow:hidden;border:1px solid #5f5148;border-radius:2px;background:#15151b;}',
      '#m-status .ms-bar-fill{position:absolute;left:0;top:0;bottom:0;width:0%;transition:width .25s;}',
      '#m-status .ms-hp .ms-bar-fill{background:#dc2626;}',
      '#m-status .ms-mp .ms-bar-fill{background:#2563eb;}',
      '#m-status .ms-bar-txt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:5px;font-size:11px;font-weight:800;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.75);}',
      '#m-status .ms-hp .ms-bar-txt b{color:#fecaca;}',
      '#m-status .ms-mp .ms-bar-txt b{color:#bfdbfe;}',
       
      '#m-status #ms-exp{position:absolute;left:0;bottom:0;height:3px;width:0%;background:#eab308;transition:width .25s;}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(s);
  }

  var el = {};
  function cache(strip) {
    el.name = strip.querySelector('#ms-name');
    el.lv = strip.querySelector('#ms-lv');
    el.ac = strip.querySelector('#ms-ac');
    el.mr = strip.querySelector('#ms-mr');
    el.gold = strip.querySelector('#ms-gold');
    el.hp = strip.querySelector('#ms-hp');
    el.mp = strip.querySelector('#ms-mp');
    el.hpBar = strip.querySelector('#ms-hp-bar');
    el.mpBar = strip.querySelector('#ms-mp-bar');
    el.exp = strip.querySelector('#ms-exp');
    el.sherine = strip.querySelector('#ms-sherine');
  }

  
  function sherineState() {
    try {
      if (typeof sherineMadActive === 'function' && sherineMadActive()) return 'mad';
      if (typeof sherineWorldActive === 'function' && sherineWorldActive()) return 'on';
    } catch (e) {}
    return '';
  }

  var _lastSherine = null;
  function mirror() {
    var gs = document.getElementById('game-screen');
    if (!gs || gs.classList.contains('hidden')) return;   
    
    
    try { if (window.state && state.ff && !state.ffSmall) return; } catch (e) {}

    setTxt(el.name, txt(SRC.name) || txt(SRC.nameFallback) || '--');
    setTxt(el.lv, txt(SRC.lv) || '--');
    setTxt(el.ac, txt(SRC.ac) || '--');
    setTxt(el.mr, txt(SRC.mr) || '--');
    setTxt(el.gold, txt(SRC.gold) || '--');
    setTxt(el.hp, txt(SRC.hp) || '--');
    setTxt(el.mp, txt(SRC.mp) || '--');
    setW(el.hpBar, barW(SRC.hpBar));   
    setW(el.mpBar, barW(SRC.mpBar));
    setW(el.exp, barW(SRC.expBar));

    var sh = sherineState();
    if (sh !== _lastSherine) {
      _lastSherine = sh;
      if (el.sherine) {
        el.sherine.textContent = sh === 'mad' ? '瘋' : (sh === 'on' ? '席' : '');
        el.sherine.title = sh === 'mad' ? '瘋狂的席琳世界' : (sh === 'on' ? '席琳的世界' : '');
        el.sherine.classList.toggle('ms-sherine-mad', sh === 'mad');
        el.sherine.style.display = sh ? '' : 'none';
      }
    }
  }

  
  
  
  
  function inTabletGap() {
    try {
      if (!document.body.classList.contains('m-mobile')) return false;
      return !matchMedia(MOBILE_MQ).matches;
    } catch (e) { return false; }
  }
  
  
  
  function visibleCol(gs) {
    var kids = gs.children;
    for (var i = 0; i < kids.length; i++) {
      var c = kids[i];
      if (c.id && c.id.indexOf('col-') === 0 && c.getBoundingClientRect().width > 0) return c;
    }
    return null;
  }
  function placeStrip() {
    var strip = document.getElementById('m-status'), gs = document.getElementById('game-screen');
    if (!strip || !gs) return;
    var tab = inTabletGap();
    document.body.classList.toggle('afk-hud-tab', tab);
    if (!tab) {
      if (strip.parentNode !== gs || gs.firstChild !== strip) gs.insertBefore(strip, gs.firstChild);
      return;
    }
    var col = visibleCol(gs);
    if (!col) return;                                          
    if (strip.parentNode === col && col.firstChild === strip) return;
    col.insertBefore(strip, col.firstChild);
    strip.style.top = '';                                      
  }

  function init() {
    var gs = document.getElementById('game-screen');
    if (!gs) { console.warn('[AFK-battlehud] 找不到 #game-screen，手機狀態列停用。'); return; }
    if (document.getElementById('m-status')) return;
    injectCSS();
    var strip = buildStrip();
    gs.insertBefore(strip, gs.firstChild);
    placeStrip();
    window.addEventListener('resize', placeStrip);
    window.addEventListener('orientationchange', placeStrip);
    setInterval(function () { if (!document.hidden) placeStrip(); }, 1000);   
    strip.addEventListener('click', openStatModal);   
    cache(strip);
    mirror();
    setInterval(function () { if (!document.hidden) mirror(); }, MIRROR_MS);   
    
    fitTop();
    var n = 0, iv = setInterval(function () { fitTop(); if (++n >= 12) clearInterval(iv); }, 1000);
    window.addEventListener('resize', fitTop);
    
    
    
    
    ['loadGame', 'startGame'].forEach(function (fn) {
      var orig = window[fn];
      if (typeof orig !== 'function' || orig.__afkHud) return;
      var w = function () {
        var r = orig.apply(this, arguments);
        try { refitSoon(); } catch (e) {}
        return r;
      };
      w.__afkHud = true; window[fn] = w;
    });
    try {
      
      
      if (window.ResizeObserver) new ResizeObserver(fitTopThrottled).observe(gs);
    } catch (e) {}
    console.log('[AFK-battlehud] hooks OK — 手機戰鬥狀態列已取代上游 #mobile-vitals。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-battlehud.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('mapbar')) return;   

  
  var MOBILE_MQ = '(max-width: 768px), (max-height: 520px) and (pointer: coarse)';
  var HDR = '#map-view-panel > .panel-header';

  function injectCSS() {
    if (document.getElementById('afk-mapbar-style')) return;
    var s = document.createElement('style');
    s.id = 'afk-mapbar-style';
    s.textContent = [
      '@media ' + MOBILE_MQ + '{',
       
      

      HDR + ' > span{font-size:0 !important;line-height:0 !important;gap:4px !important;}',
      HDR + ' > span > span:empty{display:none !important;}',
      HDR + ' > span > span{line-height:1.4 !important;}',
      

      HDR + ' > div > button{flex:1 1 calc(33.333% - 4px) !important;min-width:0 !important;padding:4px 6px !important;}',
       
      HDR + ' #btn-revive,' + HDR + ' #btn-revive-inplace{flex:1 0 100% !important;}',
      '}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(s);
  }

  function init() {
    if (!document.querySelector(HDR)) {
      console.warn('[AFK-mapbar] 找不到冒險地圖標題列（上游可能改了結構），壓排停用。');
      return;
    }
    injectCSS();
    console.log('[AFK-mapbar] hooks OK — 手機冒險地圖標題列已壓成兩排。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-mapbar.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var ID = 'mobile-scale';
  if (window.AFK_TOGGLES && AFK_TOGGLES.register) {
    AFK_TOGGLES.register({
      id: ID, name: '手機介面縮放', group: '遊戲介面', def: true,
      desc: '手機上字級與按鈕隨螢幕寬度調整，分頁列不被狀態列蓋住；可在設定裡選 90%～120% 與輕量模式'
    });
  }
  function on() { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled(ID); }

  
  var MOBILE_MQ = '(max-width: 768px), (max-height: 520px) and (pointer: coarse)';
  
  var LAND_MQ = '(max-height: 520px) and (pointer: coarse) and (orientation: landscape)';
  var LS_SCALE = 'afk_ui_scale', LS_LITE = 'afk_ui_lite';
  var SCALES = [0.9, 1, 1.1, 1.2, 1.3, 1.4];   
  var S = 'var(--afk-ui-scale, 1)';
  function px(n) { return 'calc(' + n + 'px * ' + S + ')'; }

  
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function getScale() {
    var v = parseFloat(lsGet(LS_SCALE));
    if (!(v > 0)) return 1;
    return Math.min(1.4, Math.max(0.9, v));
  }
  function setScale(v) {
    v = Math.min(1.4, Math.max(0.9, Number(v) || 1));
    lsSet(LS_SCALE, String(v));
    applyScale();
  }
  function autoLite() {
    try { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return true; } catch (e) {}
    var mem = Number(navigator.deviceMemory) || 0, cores = Number(navigator.hardwareConcurrency) || 0;
    return (mem > 0 && mem <= 4) || (cores > 0 && cores <= 4);
  }
  function liteOn() {
    var v = lsGet(LS_LITE);
    if (v === '1') return true;
    if (v === '0') return false;
    return autoLite();
  }
  
  
  
  
  var LS_VIEW = 'afk_view_scale', VIEWS = [1, 0.95, 0.9, 0.85, 0.8, 0.75, 0.7], viewBase = null;
  function viewOk() { try { return matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) <= 600; } catch (e) { return false; } }
  function getView() { var v = parseFloat(lsGet(LS_VIEW)); if (!(v > 0)) return 1; return Math.min(1, Math.max(0.7, v)); }
  
  
  function portrait() {
    try { var t = screen.orientation && screen.orientation.type; if (t) return t.indexOf('portrait') === 0; } catch (e) {}
    try { if (typeof window.orientation === 'number') return window.orientation === 0 || window.orientation === 180; } catch (e) {}
    try { return matchMedia('(orientation: portrait)').matches; } catch (e) { return innerWidth <= innerHeight; }
  }
  function applyView() {
    var m = document.querySelector('meta[name="viewport"]'); if (!m) return;
    if (viewBase == null) viewBase = m.getAttribute('content') || 'width=device-width, initial-scale=1.0, viewport-fit=cover';
    var v = getView(), c = viewBase;
    if (viewOk() && v < 0.999) {
      var sw = Math.min(screen.width, screen.height), sh = Math.max(screen.width, screen.height), w, scr;
      if (portrait()) { w = Math.min(760, Math.round(sw / v)); scr = sw; }
      else { w = Math.round(sh / Math.max(v, sw / 515)); scr = sh; }
      var isc = Math.round(scr / w * 1000) / 1000;
      c = 'width=' + w + ', initial-scale=' + isc + ', viewport-fit=cover';   
      
      if (isIOS()) c += ', maximum-scale=' + isc;
    } else if (isIOS() && !/maximum-scale/.test(c)) c += ', maximum-scale=1';
    if (m.getAttribute('content') !== c) m.setAttribute('content', c);
  }
  
  function reorient() {
    var m = document.querySelector('meta[name="viewport"]');
    if (m && viewBase != null && viewOk() && getView() < 0.999) m.setAttribute('content', viewBase);
    setTimeout(function () { applyView(); try { window.scrollTo(0, 0); } catch (e) {} }, 120);
    setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e) {} }, 450);
  }
  function setView(v) { lsSet(LS_VIEW, String(Math.min(1, Math.max(0.7, Number(v) || 1)))); applyView(); }
  function watchView() {
    var t = 0, last = null, f = function () { clearTimeout(t); t = setTimeout(function () { var pt = portrait(); if (last !== null && pt !== last) { last = pt; reorient(); return; } last = pt; applyView(); }, 250); };
    window.addEventListener('orientationchange', f); window.addEventListener('resize', f);
    try { if (screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener('change', f); } catch (e) {}
  }
  function setLite(onOff) { lsSet(LS_LITE, onOff ? '1' : '0'); applyScale(); }
  function applyScale() {
    var root = document.documentElement;
    if (!on() && !document.body?.classList.contains('m-unified')) { root.style.removeProperty('--afk-ui-scale'); if (document.body) document.body.classList.remove('afk-ms-lite'); return; }
    root.style.setProperty('--afk-ui-scale', String(getScale()));
    if (document.body) document.body.classList.toggle('afk-ms-lite', liteOn());
  }
  function inMobileGeom() { try { return matchMedia(MOBILE_MQ).matches; } catch (e) { return false; } }

  
  function buildCSS() {
    var GS = '#game-screen ';   
    var HDR = GS + '#map-view-panel > .panel-header';
    
    var HIT = '{position:relative;}';
    var SMALL_EX = ':not(#battle-view *):not(#m-status *):not(#mobile-vitals *):not(#afk-hotbar *):not(.mob-name):not(#m-nav *)';
    var HIT_AFTER = '::after{content:"";position:absolute;left:-4px;right:-4px;top:-8px;bottom:-8px;}';
    return [
      '@media ' + MOBILE_MQ + '{',
       
      'html{font-size:calc(clamp(14px, 4.1vw, 16px) * ' + S + ');}',
      'button{-webkit-tap-highlight-color:rgba(0,0,0,0);}',
       
      HDR + ' button,' + HDR + ' select{height:' + px(40) + ';min-height:max(40px,' + px(40) + ');font-size:' + px(13) + ' !important;}',
       
      GS + '#battle-view .mob-name{font-size:' + px(11) + ';}',
      GS + '#combat-log,' + GS + '#sys-log,#m-log-sheet #combat-log,#m-log-sheet #sys-log{font-size:' + px(13) + ' !important;}',
      GS + '#log-row .panel-header,#m-log-sheet #log-row .panel-header{font-size:' + px(14) + ' !important;}',
      GS + '#tab-stats{font-size:' + px(15) + ' !important;}',
      '#m-status{font-size:' + px(13) + ';}',
      '#m-status #ms-name{font-size:' + px(14) + ';}',
      '#m-status #ms-lv{font-size:' + px(15) + ';}',
      '#m-status #ms-ac,#m-status #ms-mr{font-size:' + px(14) + ';}',
      '#m-status .ms-bar{height:' + px(20) + ';}',
      '#m-status .ms-bar-txt{font-size:' + px(11) + ';}',
      GS + '#mobile-vitals .mv-bar{height:' + px(20) + ';}',
      GS + '#mobile-vitals .mv-bar > span,' + GS + '#mobile-vitals .mv-label{font-size:' + px(11) + ';}',
       
      GS + '#col-right > .tab-bar{grid-template-columns:repeat(4,minmax(0,1fr));gap:5px !important;padding:5px !important;top:calc(var(--afk-ms-hud-h, 54px) + 8px);}',
      GS + '#col-right > .tab-bar .btn{min-height:max(40px,' + px(42) + ');padding:4px 1px !important;font-size:' + px(13) + ' !important;line-height:1.15;letter-spacing:0;}',
       
      'body.m-mobile #m-nav .m-nav-btn{min-height:max(44px,' + px(46) + ');font-size:' + px(12) + ';padding:6px 2px;}',
      'body.m-mobile #m-log-hd button{min-height:36px;}',
      'body.m-mobile #m-log-hd button' + HIT, 'body.m-mobile #m-log-hd button' + HIT_AFTER,
      GS + '.logtab-btn' + HIT_AFTER,                        
      GS + '.cf-pill' + HIT, GS + '.cf-pill' + HIT_AFTER,
      '#m-log-sheet .logtab-btn' + HIT_AFTER, '#m-log-sheet .cf-pill' + HIT, '#m-log-sheet .cf-pill' + HIT_AFTER,
      GS + '.classic-sort-button{min-width:40px;min-height:40px;}',
      GS + ':is(#tab-weapons,#tab-armors,#tab-items) > .sticky button{min-height:40px;}',    
      '#afk-stg-gear,#afk-toggles-entry,#main-menu #afk-stg-menu button{min-height:40px;}',
      

      ':is(.text-xs,[style*="font-size:12px"],[style*="font-size: 12px"],[style*="font-size:11px"],[style*="font-size: 11px"],.text-\\[11px\\],.text-\\[10px\\])' + SMALL_EX + '{font-size:max(0.75rem, ' + px(13) + ') !important;}',
      '.afk-ax' + SMALL_EX + '{font-size:' + px(15) + ';}',
      '.afk-ax :is(.ax-note,.ax-desc,.ax-lore)' + SMALL_EX + '{font-size:' + px(14) + ';}',
       
      '.wc-private-dialog{height:min(560px, calc(100dvh - 24px));}',
      '#login-art-stage{width:min(100vw, calc(100dvh * 4 / 3));}',
      '#load-art-stage{width:min(100vw, calc(100dvh * 4 / 3));}',
       
      '#m-log-sheet #m-log-body,#m-log-sheet #world-log{-webkit-overflow-scrolling:touch;overscroll-behavior:contain;}',
      '#m-log-sheet #combat-log,#m-log-sheet #sys-log,#m-log-sheet #world-log{contain:content;}',
       
      GS + '#battle-view.area-fit .mob-target .mob-img-inner.mob-anim{will-change:transform;}',
      

      GS + '#pet-layer>div{scale:var(--afk-bvs,1);transform-origin:50% 100%;}',
      GS + '#player-morph-sprite,' + GS + '.party-sprite{scale:var(--afk-bvs,1);transform-origin:50% 100%;}',
      GS + '#battle-view.area-fit #mob-list{height:242px !important;zoom:var(--afk-bvs,1);}',
      '}',
       
      '@media ' + LAND_MQ + '{',
      '#m-status{flex-direction:row !important;align-items:center;gap:6px 12px;padding:4px 8px !important;}',
      '#m-status .ms-row1{flex:0 1 auto;}',
      '#m-status .ms-row2{flex:1 1 0;min-width:42%;}',
      GS + '#mobile-vitals{min-height:44px;}',
      HDR + '{padding:6px 8px;gap:5px;}',
      HDR + ' > div > button{flex:0 1 112px !important;}',
      HDR + ' > div > select{flex:1 1 150px !important;}',
      HDR + ' #btn-revive,' + HDR + ' #btn-revive-inplace{flex:1 0 100% !important;}',
      

      GS + '#battle-view.area-fit:not(.hidden),' + GS + '#battle-view:not(.area-fit):not(.hidden){width:auto;height:max(200px, calc(100dvh - var(--afk-ms-hud-h, 44px) - var(--afk-ms-maphdr-h, 52px) - var(--m-nav-h, 0px) - 47px));max-width:100%;aspect-ratio:16 / 9;align-self:center;}',
      GS + '#town-view:not(.hidden){aspect-ratio:auto;height:max(200px, calc(100dvh - var(--afk-ms-hud-h, 44px) - var(--afk-ms-maphdr-h, 52px) - var(--m-nav-h, 0px) - 47px));}',
      '}',
       
      '@media ' + MOBILE_MQ + '{',
      'body.afk-ms-lite .panel{box-shadow:inset 0 0 0 1px rgba(12,10,12,.78);}',
      'body.afk-ms-lite .panel-header,body.afk-ms-lite .tab-bar .btn,body.afk-ms-lite .btn{text-shadow:none;box-shadow:none;}',
      'body.afk-ms-lite #m-status,body.afk-ms-lite #mobile-vitals,body.afk-ms-lite #m-nav,body.afk-ms-lite #m-log-sheet,body.afk-ms-lite .list-item,body.afk-ms-lite .log-bg{box-shadow:none !important;}',
      'body.afk-ms-lite #m-status .ms-sherine,body.afk-ms-lite #m-status .ms-bar-txt,body.afk-ms-lite #mobile-vitals .mv-bar > span{text-shadow:none;}',
      'body.afk-ms-lite #m-status .ms-bar-fill,body.afk-ms-lite #m-status #ms-exp,body.afk-ms-lite .bar-fill,body.afk-ms-lite #mobile-vitals .mv-bar > div{transition:none !important;}',
      'body.afk-ms-lite .btn{transition:none;}',
      '}',
       
      '#m-afk-nav-mscale{display:none;}',
      '@media ' + MOBILE_MQ + '{#m-afk-nav-mscale{display:block;}}',
      panelCSS()
    ].join('\n');
  }
  function panelCSS() { return [
       
       
      '#afk-ms-overlay{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.66);display:flex;align-items:flex-start;justify-content:center;padding:calc(var(--orig-bar-h,0px) + 58px) 12px calc(12px + env(safe-area-inset-bottom,0px));}',
      '@media ' + LAND_MQ + '{#afk-ms-overlay{padding-top:calc(var(--orig-bar-h,0px) + 10px);padding-left:72px;}}',
      '#afk-ms-card{background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:14px;max-width:420px;width:100%;max-height:100%;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.6);font-size:15px;}',
      '#afk-ms-card .afk-ms-hd{padding:16px 18px;border-bottom:1px solid #1e293b;font-size:18px;font-weight:700;}',
      '#afk-ms-card .afk-ms-bd{padding:14px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;}',
      '#afk-ms-card .afk-ms-lbl{font-weight:600;margin-bottom:8px;}',
      '#afk-ms-card .afk-ms-seg{display:flex;gap:8px;margin-bottom:14px;}',
      '#afk-ms-card .afk-ms-seg button{flex:1;min-height:44px;border:1px solid #334155;border-radius:10px;background:#0b1222;color:#cbd5e1;font-size:15px;font-weight:600;font-family:inherit;cursor:pointer;touch-action:manipulation;}',
      '#afk-ms-card .afk-ms-view{flex-wrap:wrap;gap:6px}#afk-ms-card .afk-ms-view button{flex:1 0 calc(25% - 6px);min-height:40px;font-size:14px}',
      '#afk-ms-card .afk-ms-seg button.on{background:#0ea5e9;border-color:#0ea5e9;color:#04263a;}',
      '#afk-ms-card label{display:flex;align-items:center;gap:12px;padding:10px;border:1px solid #1e293b;border-radius:10px;background:#0b1222;cursor:pointer;min-height:44px;}',
      '#afk-ms-card label input{width:18px;height:18px;flex:none;accent-color:#22c55e;}',
      '#afk-ms-card label small{display:block;font-size:13px;line-height:1.5;color:#94a3b8;margin-top:2px;}',
      '#afk-ms-card .afk-ms-ft{padding:12px 16px;border-top:1px solid #1e293b;text-align:right;}',
      '#afk-ms-close{background:#0ea5e9;border:none;color:#04263a;font-weight:700;border-radius:8px;padding:10px 18px;min-height:40px;cursor:pointer;font-family:inherit;}'
    ].join('\n'); }
  function injectPanelCSS() {
    if(document.getElementById('afk-ms-panel-style'))return;
    var style=document.createElement('style');style.id='afk-ms-panel-style';style.textContent=panelCSS();document.head.appendChild(style);
  }
  function injectCSS() {
    if (document.getElementById('afk-mobile-scale-style')) return;
    var st = document.createElement('style');
    st.id = 'afk-mobile-scale-style';
    st.textContent = buildCSS();
    (document.head || document.documentElement).appendChild(st);
  }

  
  
  var _ro = null, _last = {};
  function setVar(name, v) {
    var gs = document.getElementById('game-screen'); if (!gs) return;
    v = Math.round(v);
    if (_last[name] === v) return;
    _last[name] = v;
    gs.style.setProperty(name, v + 'px');
  }
  function measure() {
    if (document.hidden || !on()) return;
    var hud = 0, ids = ['m-status', 'mobile-vitals'], i, e, r;
    for (i = 0; i < ids.length; i++) {
      e = document.getElementById(ids[i]);
      if (!e) continue;
      try { r = e.getBoundingClientRect(); } catch (err) { continue; }
      if (r.height > hud) hud = r.height;   
    }
    if (hud > 0) setVar('--afk-ms-hud-h', hud);
    var hdr = document.querySelector('#map-view-panel > .panel-header');
    if (hdr) { try { r = hdr.getBoundingClientRect(); if (r.height > 0) setVar('--afk-ms-maphdr-h', r.height); } catch (err) {} }
    var bv = document.getElementById('battle-view');
    if (bv) { try { r = bv.getBoundingClientRect(); if (r.width > 0 && r.height > 0) { var k = Math.max(0.45, Math.min(1, Math.max(r.width / 800, r.height / 450) * (window.__afkBvsBoost || 1.2))); k = Math.round(k * 100) / 100; if (_last.bvs !== k) { _last.bvs = k; var gs2 = document.getElementById('game-screen'); if (gs2) gs2.style.setProperty('--afk-bvs', String(k)); } } } catch (err) {} }
  }
  function watch() {
    if (typeof ResizeObserver !== 'function') { measure(); window.addEventListener('resize', measure); return; }
    if (_ro) return;
    try { _ro = new ResizeObserver(function () { measure(); }); } catch (e) { measure(); return; }
    ['m-status', 'mobile-vitals'].forEach(function (id) { var e = document.getElementById(id); if (e) _ro.observe(e); });
    var hdr = document.querySelector('#map-view-panel > .panel-header'); if (hdr) _ro.observe(hdr);
    var bvw = document.getElementById('battle-view'); if (bvw) _ro.observe(bvw);
    measure();
  }
  
  function watchLate() {
    var gs = document.getElementById('game-screen');
    if (!gs || typeof MutationObserver === 'undefined') return;
    try {
      new MutationObserver(function () {
        if (gs.classList.contains('hidden')) return;
        var ms = document.getElementById('m-status');
        if (ms && _ro && !ms.__afkMsObs) { ms.__afkMsObs = true; _ro.observe(ms); }
        measure();
      }).observe(gs, { attributes: true, attributeFilter: ['class'] });
    } catch (e) {}
  }

  
  function isIOS() { var ua = navigator.userAgent || ''; return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1); }
  
  if (isIOS()) document.addEventListener('focusout', function (e) {
    var t = e.target; if (!t || !/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) return;
    setTimeout(function () { var m = document.querySelector('meta[name="viewport"]'); if (!m) return; var c = m.getAttribute('content') || ''; m.setAttribute('content', c + ' '); setTimeout(function () { m.setAttribute('content', c); }, 30); }, 60);
  }, true);
  function iosViewport() {
    if (!isIOS()) return;
    var m = document.querySelector('meta[name="viewport"]'); if (!m) return;
    var c = m.getAttribute('content') || '';
    if (/maximum-scale/.test(c)) return;
    m.setAttribute('content', c + (c ? ', ' : '') + 'maximum-scale=1');
  }

  
  function openPanel() {
    injectPanelCSS();
    if (document.getElementById('afk-ms-overlay')) return;
    var ov = document.createElement('div'); ov.id = 'afk-ms-overlay';
    if (window.AFK_TOGGLES && AFK_TOGGLES.applyBannerPad) AFK_TOGGLES.applyBannerPad(ov);
    var card = document.createElement('div'); card.id = 'afk-ms-card';
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true');
    var cur = getScale();
    card.innerHTML =
      '<div class="afk-ms-hd">📱 介面縮放</div>' +
      '<div class="afk-ms-bd">' +
        '<div class="afk-ms-lbl">文字與按鈕大小</div>' +
        '<div class="afk-ms-seg">' + SCALES.map(function (v) {
          return '<button type="button" data-scale="' + v + '"' + (Math.abs(v - cur) < 0.01 ? ' class="on"' : '') + '>' + Math.round(v * 100) + '%</button>';
        }).join('') + '</div>' +
        (viewOk() ? '<div class="afk-ms-lbl">整體畫面大小（地圖、戰鬥畫面、圖片一起縮小，看得到更多東西）</div>' +
        '<div class="afk-ms-seg afk-ms-view">' + VIEWS.map(function (v) {
          return '<button type="button" data-view="' + v + '"' + (Math.abs(v - getView()) < 0.01 ? ' class="on"' : '') + '>' + Math.round(v * 100) + '%</button>';
        }).join('') + '</div>' : '') +
        '<label><input type="checkbox" id="afk-ms-lite"' + (liteOn() ? ' checked' : '') + '><span><span>輕量模式</span><small>減少陰影與動畫，舊手機較順；光暈與濾鏡在「省電模式」調整</small></span></label>' +
      '</div>' +
      '<div class="afk-ms-ft"><button type="button" id="afk-ms-close">完成</button></div>';
    ov.appendChild(card); document.body.appendChild(ov);
    var prev = document.activeElement, layer = null;
    function dismiss() { layer = null; if (ov.parentNode) ov.parentNode.removeChild(ov); if (prev && prev.isConnected && prev.focus) prev.focus(); }
    function close() { if (layer && window.AFK_UI) AFK_UI.closeLayer(layer); else dismiss(); }
    if (window.AFK_UI && AFK_UI.openLayer) layer = AFK_UI.openLayer(dismiss);   
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    card.querySelector('#afk-ms-close').addEventListener('click', close);
    card.querySelectorAll('[data-scale]').forEach(function (b) {
      b.addEventListener('click', function () {
        setScale(b.getAttribute('data-scale'));
        card.querySelectorAll('[data-scale]').forEach(function (x) { x.classList.toggle('on', x === b); });
      });
    });
    card.querySelectorAll('[data-view]').forEach(function (b) {
      b.addEventListener('click', function () {
        setView(b.getAttribute('data-view'));
        card.querySelectorAll('[data-view]').forEach(function (x) { x.classList.toggle('on', x === b); });
      });
    });
    card.querySelector('#afk-ms-lite').addEventListener('change', function () { setLite(this.checked); });
    card.querySelector('#afk-ms-close').focus();
  }
  
  function injectGameEntry() {
    var panel = document.getElementById('tab-automation');
    if (!panel || document.getElementById('m-afk-nav-mscale')) return;
    var row = document.getElementById('m-afk-navrow');
    if (!row) {
      row = document.createElement('div');
      row.id = 'm-afk-navrow';
      row.className = 'bg-slate-800 p-3 rounded-lg border border-slate-700';
      row.innerHTML = '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">🔌 外掛</div>' +
        '<div id="m-afk-navrow-btns" style="display:flex;gap:8px;flex-wrap:wrap;"></div>';
      panel.appendChild(row);
    }
    var b = document.createElement('button');
    b.id = 'm-afk-nav-mscale'; b.type = 'button';
    b.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500';
    b.style.width = '100%'; b.style.marginTop = '8px'; b.style.minHeight = '40px';
    b.textContent = '📱 介面縮放';
    b.addEventListener('click', openPanel);
    row.appendChild(b);
  }

  
  function init() {
    window.AFK_MOBILE_SCALE = { get: getScale, set: setScale, lite: liteOn, setLite: setLite, open: openPanel, measure: measure, refresh: applyScale, view: getView, setView: setView, version: '1.0.1' };
    if (!on()) { try { console.log('[AFK-mobile-scale] 已由外掛開關停用。'); } catch (e) {} return; }
    injectCSS();
    applyScale();
    iosViewport();
    applyView(); watchView();
    watch();
    watchLate();
    injectGameEntry();
    
    window.AFK_SETTINGS = window.AFK_SETTINGS || { _items: [], add: function (it) { this._items.push(it); } };
    AFK_SETTINGS.add({ label: '📱 介面縮放', onClick: openPanel, visible: inMobileGeom });
    try { console.log('[AFK-mobile-scale] hooks OK — 手機介面縮放 ' + Math.round(getScale() * 100) + '%' + (liteOn() ? '・輕量模式' : '') + '。'); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();




}catch(e){try{console.error("[pack] afk-mobile-scale.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('nozoom')) return;   

  var TOUCH_MQ = '(pointer: coarse)';   

  function init() {
    if (document.getElementById('afk-nozoom-style')) return;
    var s = document.createElement('style');
    s.id = 'afk-nozoom-style';
    s.textContent = '@media ' + TOUCH_MQ + '{body,body *{touch-action:manipulation;}}';
    (document.head || document.documentElement).appendChild(s);
    console.log('[AFK-nozoom] hooks OK — 手機已取消雙擊放大（兩指捏合縮放保留）。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-nozoom.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'noptr', name: '手機取消下拉重新整理', group: '遊戲介面',
    desc: '手機上捲到最上面再往下滑時，不會觸發瀏覽器的下拉重新整理（避免滑背包時整頁重開）' });
  if (T && !T.enabled('noptr')) return;
  var init = function () {
    if (document.getElementById('afk-noptr-style')) return;
    var s = document.createElement('style'); s.id = 'afk-noptr-style';
    s.textContent = '@media (pointer: coarse){html,body{overscroll-behavior-y:none;}#game-screen{overscroll-behavior-y:contain;}}';
    (document.head || document.documentElement).appendChild(s);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

}catch(e){try{console.error("[pack] afk-noptr.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'statusicon', name: '手機狀態圖示縮小', group: '遊戲介面', def: true,
      desc: '手機上的狀態圖示縮成一半，不會蓋住戰鬥畫面'
    });
    if (!AFK_TOGGLES.enabled('statusicon')) return;
  }

  
  var MOBILE_MQ = '(max-width: 768px), (max-height: 520px) and (pointer: coarse)';
  var SIZE = 14, GAP = 2, DOT = 4;   

  if (document.getElementById('afk-statusicon-style')) return;   
  var s = document.createElement('style');
  s.id = 'afk-statusicon-style';
  
  s.textContent = '@media ' + MOBILE_MQ + '{'
    + '#status-icon-bar{gap:' + GAP + 'px;}'
    + '#status-icon-bar .status-icon{width:' + SIZE + 'px;height:' + SIZE + 'px;flex:0 0 ' + SIZE + 'px;border-radius:3px;}'
    + '#status-icon-bar .status-icon--ally::after{width:' + DOT + 'px;height:' + DOT + 'px;top:0;right:0;}'
    + '}';
  (document.head || document.documentElement).appendChild(s);

  console.log('[AFK-statusicon] hooks OK — 手機狀態圖示 28→' + SIZE + 'px。');
})();

}catch(e){try{console.error("[pack] afk-statusicon.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';
    if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('petui')) return;   

    
    var MOBILE_MQ = '(max-width: 768px), (max-height: 520px) and (pointer: coarse)';
    var ROOT = '[data-petui]';
    var LIST = '[data-pet-storage-list]';

    function injectCSS() {
        if (document.getElementById('afk-petui-style')) return;
        var s = document.createElement('style');
        s.id = 'afk-petui-style';
        s.textContent = [
            '@media ' + MOBILE_MQ + '{',
             
            ROOT + ' > div:first-child{max-height:6em !important;overflow-y:auto !important;-webkit-overflow-scrolling:touch;}',
             
            ROOT + ' > div:nth-child(2){gap:2px 10px !important;padding:6px 8px !important;}',
             
            LIST + ' > div{flex-wrap:wrap !important;}',
            

            LIST + ' > div > span:last-child{flex:0 0 100% !important;max-width:none !important;'
                + 'justify-content:flex-start !important;margin-top:4px;}',
             
            LIST + ' > div > span.flex-1 span.text-xs{font-size:10px !important;line-height:1.35 !important;}',
            '}'
        ].join('\n');
        (document.head || document.documentElement).appendChild(s);
    }

    
    
    var checked = false;
    function selfCheck(div) {
        if (checked) return;
        var root = div && div.querySelector(ROOT);
        if (!root) return;   
        
        var row = [].slice.call(root.querySelectorAll(LIST + ' > div')).filter(function (x) { return x.querySelector('button'); })[0];
        if (!row) return;
        checked = true;
        var last = row.lastElementChild;
        if (!last || last.tagName !== 'SPAN' || !last.querySelector('button')) {
            console.warn('[AFK-petui] 寵物列的結構跟預期不同（上游可能改了 renderPetStorageNPC），兩排版面可能沒生效。');
        }
    }

    function init() {
        if (typeof renderPetStorageNPC !== 'function') {
            console.warn('[AFK-petui] 找不到 renderPetStorageNPC（上游可能移除了寵物保管），排版停用。');
            return;
        }
        injectCSS();
        var _orig = renderPetStorageNPC;
        renderPetStorageNPC = function (div) {
            var r = _orig.apply(this, arguments);
            try { selfCheck(div); } catch (e) {}
            return r;
        };
        console.log('[AFK-petui] hooks OK — 手機寵物保管面板已改成兩排版面。');
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();

}catch(e){try{console.error("[pack] afk-petui.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('slotinfo')) return;   
  
  function fmtIdle(ms) {
    if (ms < 0) ms = 0;
    var s = Math.floor(ms / 1000);
    if (s < 60) return '剛剛';
    var m = Math.floor(s / 60);
    if (m < 60) return m + ' 分鐘';
    var h = Math.floor(m / 60), rm = m % 60;
    if (h < 24) return rm ? (h + ' 小時 ' + rm + ' 分') : (h + ' 小時');
    var d = Math.floor(h / 24), rh = h % 24;
    return rh ? (d + ' 天 ' + rh + ' 小時') : (d + ' 天');
  }

  
  function read(slot) {
    
    var save = null;
    try {
      var _raw = (typeof _lzGet === 'function') ? _lzGet('lineage_idle_save_' + slot) : localStorage.getItem('lineage_idle_save_' + slot);
      if (_raw && typeof _saveUnwrap === 'function') _raw = _saveUnwrap(_raw).payload;
      if (_raw) save = JSON.parse(_raw);
    } catch (e) {}

    var mapId = '';
    try { mapId = localStorage.getItem('afk_map_' + slot) || ''; } catch (e) {}
    if (!mapId && save && save.ms) mapId = save.ms.current || '';
    var mapName = '';
    if (mapId) mapName = (window.__afk && typeof window.__afk.mapName === 'function') ? window.__afk.mapName(mapId) : mapId;

    var ts = 0; try { ts = +localStorage.getItem('afk_ts_' + slot) || 0; } catch (e) {}
    var idleText = '';
    if (ts > 0) {
      var idleMs = Date.now() - ts;
      var capH = (window.__afk && window.__afk.capHours) || 48;   
      idleText = '⏱ 已掛機 ' + fmtIdle(idleMs);
      if (idleMs >= capH * 3600000) idleText += '（收益上限 ' + capH + ' 小時）';   
    }

    
    var p = save && save.p;
    var sherine = p ? (p.sherineMad ? (p.sherineDream ? 'dream' : 'mad') : (p.sherineWorld ? 'world' : '')) : '';   

    return { mapName: mapName, idleText: idleText, sherine: sherine };
  }

  window.AFK_SLOTINFO = { version: '1.0.0', read: read };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  
  
  
  var CAP_BASE = 'position:absolute;z-index:3;pointer-events:none;display:flex;flex-flow:column;align-items:center;gap:1px;padding:4px 5px 5px;font-size:.64rem;line-height:1.3;font-weight:700;text-align:center;text-shadow:0 1px 2px #000;';
  var CAP_ALONE = 'left:0;right:0;bottom:0;background:linear-gradient(to top,rgba(2,6,23,.95),rgba(2,6,23,.72) 62%,transparent);';
  var UPSTREAM_DETAIL_BOTTOM_PCT = 0.025;   

  
  
  
  function placeCaption(card, cap) {
    var det = card.querySelector('.load-offline-detail');
    if (!det) { cap.style.cssText = CAP_BASE + CAP_ALONE; return; }
    var gap = card.getBoundingClientRect().height * UPSTREAM_DETAIL_BOTTOM_PCT;
    cap.style.cssText = CAP_BASE
      + 'left:4%;right:4%;bottom:' + Math.round(det.getBoundingClientRect().height + gap) + 'px;'
      + 'background:rgba(2,6,23,.9);';
  }

  function decorateCards() {
    var grid = document.getElementById('load-slot-grid');
    if (!grid) return;
    var cards = grid.querySelectorAll('.load-slot-card');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var old = card.querySelector('.afk-card-slotinfo'); if (old) old.remove();   
      var slot = parseInt(card.getAttribute('data-slot'), 10);
      if (!slot) continue;
      var info = read(slot);
      if (!info.mapName && !info.idleText && !info.sherine) continue;
      try { if (getComputedStyle(card).position === 'static') card.style.position = 'relative'; } catch (e) {}
      var html = '';
      if (info.sherine) html += '<span style="color:' + (info.sherine === 'dream' ? '#9d5ce0' : info.sherine === 'mad' ? '#fb7185' : '#4ade80') + ';' + (info.sherine === 'dream' ? 'font-weight:700;' : '') + '">' + (info.sherine === 'dream' ? '🪞 席琳夢域鏡' : info.sherine === 'mad' ? '🔥 瘋狂席琳' : '🔮 席琳世界') + '</span>';
      if (info.mapName) html += '<span style="color:#e2e8f0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">📍 ' + esc(info.mapName) + '</span>';
      if (info.idleText) html += '<span style="color:#cbd5e1;">' + esc(info.idleText.replace('⏱ 已掛機 ', '⏱ ')) + '</span>';
      var cap = document.createElement('span');
      cap.className = 'afk-card-slotinfo';
      cap.innerHTML = html;
      card.appendChild(cap);
      placeCaption(card, cap);
    }
    watchGrid(grid);
  }

  var _watched = null;
  function watchGrid(grid) {
    if (_watched === grid || typeof MutationObserver !== 'function') return;
    _watched = grid;
    new MutationObserver(function () {
      grid.querySelectorAll('.afk-card-slotinfo').forEach(function (cap) { placeCaption(cap.parentNode, cap); });
    }).observe(grid, { childList: true, subtree: true });
  }
  function wrapRenderLoad() {
    if (typeof window.renderLoadSelect !== 'function' || window.renderLoadSelect.__afkSlotInfo) return false;
    var orig = window.renderLoadSelect;
    var wrapped = function () { orig.apply(this, arguments); try { decorateCards(); } catch (e) {} };
    wrapped.__afkSlotInfo = true;
    window.renderLoadSelect = wrapped;
    return true;
  }

  if (wrapRenderLoad()) {            
    console.log('[AFK-slotinfo] hooks OK — 選角卡片附加掛機地點/已掛機時間。');
  } else {
    console.warn('[AFK-slotinfo] 找不到 renderLoadSelect,選角畫面掛機資訊停用。');
  }
})();

}catch(e){try{console.error("[pack] afk-slotinfo.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';
    if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('loadslots')) return;   
    if (typeof renderLoadSelect !== 'function' || typeof loadSetPage !== 'function' || typeof SAVE_SLOT_MAX === 'undefined') {
        try { console.warn('[AFK-loadslots] 缺 renderLoadSelect/loadSetPage/SAVE_SLOT_MAX，分頁擴充停用。'); } catch (e) {}
        return;
    }
    if (SAVE_SLOT_MAX <= 8) return;   

    var maxPage = Math.ceil(SAVE_SLOT_MAX / 4);

    
    
    
    
    
    
    
    
    
    var css = '#load-page-tabs{width:max-content !important;min-width:0 !important;height:auto !important;gap:8px !important;justify-content:center !important;padding:0 6px !important;flex-wrap:nowrap !important;}'
        + '#load-page-tabs button{position:relative !important;left:auto !important;right:auto !important;top:auto !important;bottom:auto !important;transform:none !important;min-width:34px;'
        + 'color:#e6d4a4;background:rgba(12,10,8,.82);border:1px solid rgba(180,139,65,.62);border-radius:50%;font-weight:700;font-family:Georgia,serif;text-shadow:0 1px 2px #000;}'
        
        
        + '#load-page-tabs button::after{content:none !important;}';
    
    
    
    
    var MOBILE_MQ = '(max-width: 600px) and (orientation: portrait)';   
    var ART4 = (maxPage === 4);
    if (ART4) {
        var R = 9.7, X0 = 274 - R, X1 = 373 + R, W = X1 - X0;
        var pct = function (v, of) { return (v / of * 100).toFixed(3) + '%'; };
        var D = 'html.afk-ls-desk ';   
        css = D + '#load-page-tabs{left:' + pct(X0, 640) + ';top:' + pct(287 - 14.6, 480) + ';width:' + pct(W, 640) + ';height:' + pct(29.2, 480) + ';display:block;}'
            + D + '#load-page-tabs button{position:absolute;top:50%;transform:translateY(-50%);width:' + pct(2 * R, W) + ';aspect-ratio:1;border:0;border-radius:50%;background:transparent;color:transparent;font-size:0;cursor:pointer;}'
            + [274, 307, 340, 373].map(function (cx, i) { return D + '#load-page-' + (i + 1) + '{left:' + pct(cx - R - X0, W) + ';right:auto;}'; }).join('')
            + D + '#load-page-tabs button::after{content:none !important;}'
            + '@media (pointer:coarse){' + D + '#load-page-tabs button::before{content:"";position:absolute;inset:-8px;}}'   
            + '@media ' + MOBILE_MQ + '{' + css + '}';   
        var mq = window.matchMedia(MOBILE_MQ);
        var syncMq = function () { document.documentElement.classList.toggle('afk-ls-desk', !mq.matches); };
        syncMq(); try { mq.addEventListener('change', syncMq); } catch (e) { mq.addListener(syncMq); }
        var swapBg = function () {
            var bg = document.getElementById('load-select-bg');
            if (bg && !/load-4p\./.test(bg.getAttribute('src'))) bg.setAttribute('src', bg.getAttribute('src').replace(/load\.(png|webp)/, 'load-4p.webp'));   
        };
        swapBg();
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', swapBg);
    }
    var st = document.createElement('style'); st.id = 'afk-loadslots-css'; st.textContent = css;
    (document.head || document.documentElement).appendChild(st);

    
    function ensureTabs() {
        var tabs = document.getElementById('load-page-tabs'); if (!tabs) return;
        var cur = (typeof _loadPage !== 'undefined') ? _loadPage : 0;
        for (var pg = 1; pg <= maxPage; pg++) {
            var t = document.getElementById('load-page-' + pg);
            if (!t) {
                t = document.createElement('button');
                t.type = 'button'; t.id = 'load-page-' + pg;
                t.setAttribute('onclick', 'loadSetPage(' + pg + ')');
                t.setAttribute('aria-label', '存檔 ' + ((pg - 1) * 4 + 1) + ' 到 ' + (pg * 4));
                tabs.appendChild(t);
            }
            t.textContent = String(pg);
            t.classList.toggle('active', cur === (pg - 1));
        }
    }

    var _render = window.renderLoadSelect;
    window.renderLoadSelect = function () { _render.apply(this, arguments); try { ensureTabs(); } catch (e) {} };

    
    window.loadSetPage = function (page) {
        try {
            _loadPage = Math.max(0, Math.min(maxPage - 1, (page || 1) - 1));
            var start = _loadPage * 4 + 1, sel = null;
            for (var n = start; n <= start + 3; n++) { if (typeof slotSummary === 'function' && slotSummary(n)) { sel = n; break; } }
            _loadSelectedSlot = sel || start;
        } catch (e) {}
        renderLoadSelect();
    };

    
    if (typeof window.returnToCharacterSelect === 'function') {
        var _ret = window.returnToCharacterSelect;
        window.returnToCharacterSelect = function () {
            var r = _ret.apply(this, arguments);
            try {
                var panel = document.getElementById('load-select-panel');
                if (panel && !panel.classList.contains('hidden')) {
                    _loadPage = Math.max(0, Math.min(maxPage - 1, Math.floor((currentSlot - 1) / 4)));
                    _loadSelectedSlot = currentSlot;
                    renderLoadSelect();
                }
            } catch (e) {}
            return r;
        };
    }

    try { console.log('[AFK-loadslots] hooks OK — 卡片選角分頁擴充到 ' + SAVE_SLOT_MAX + ' 格（' + maxPage + ' 頁）。'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-loadslots.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('dex')) return;   

  var MAX_RESULTS = 60;
  var DROP_LIST_CAP = 12;   
  var INDEX = [];   
  
  var SEARCH_DEBOUNCE_MS = 150;
  var _searchTimer = null;
  function debouncedSearch() { if (_searchTimer) clearTimeout(_searchTimer); _searchTimer = setTimeout(function () { _searchTimer = null; doSearch(); }, SEARCH_DEBOUNCE_MS); }
  var DROPPED_SET = {};   

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  ready(init);

  
  var VIEW = 'dex';
  function isStandalone() {
    try { return new URLSearchParams(location.search).get('view') === VIEW; } catch (e) { return false; }
  }
  function standaloneUrl() {
    return location.href.split('?')[0].split('#')[0] + '?view=' + VIEW;
  }
  
  function inStandaloneView() { try { return !!new URLSearchParams(location.search).get('view'); } catch (e) { return false; } }

  
  
  
  
  
  
  (function () {
    if (!inStandaloneView()) return;
    try {
      if (typeof window._bgmInit === 'function') window._bgmInit = function () {};
      if (typeof window._bgmSwitch === 'function') window._bgmSwitch = function () {};
      if (typeof window._bgmStopAll === 'function') { try { window._bgmStopAll(); } catch (e) {} }
    } catch (e) {}
  })();
  
  
  
  
  var navStack = [], _navLink = false;
  function navSnap() {
    var dm = document.getElementById('m-dex-modal');
    if (dm && _isOpenNow()) { var di = document.getElementById('m-dex-input'), dr = document.getElementById('m-dex-results'); return { w: 'dex', q: di ? di.value : '', sc: dr ? dr.scrollTop : 0 }; }
    if (window.AFK_WIKI_API && AFK_WIKI_API.isOpen && AFK_WIKI_API.isOpen() && AFK_WIKI_API.snap) { var s = AFK_WIKI_API.snap(); s.w = 'wiki'; return s; }
    return null;
  }
  function navPush() { var s = navSnap(); if (!s) return; var top = navStack[navStack.length - 1]; if (top && top.w === s.w && top.q === s.q && top.tab === s.tab) top.sc = s.sc; else navStack.push(s); if (navStack.length > 30) navStack.shift(); navBtn(); }
  function navBtn() { var b = document.getElementById('m-dex-back'); if (b) b.style.display = navStack.length ? '' : 'none'; }
  function navBack() {
    var s = navStack.pop(); navBtn(); if (!s) return;
    if (s.w === 'dex') {
      var i = document.getElementById('m-dex-input'); if (i) i.value = s.q || '';
      doSearch();
      setTimeout(function () { var r = document.getElementById('m-dex-results'); if (r) r.scrollTop = s.sc || 0; }, 60);
    } else if (window.AFK_WIKI_API && AFK_WIKI_API.goto) {
      AFK_WIKI_API.goto({ q: s.q, tab: s.tab, cls: s.cls });
      var y = s.sc || 0; [80, 400, 1200].forEach(function (ms) { setTimeout(function () { try { AFK_WIKI_API.scrollTo(y); } catch (e) {} }, ms); });
    }
  }
  function _isOpenNow() { var m = document.getElementById('m-dex-modal'); return !!(m && m.style.display !== 'none' && getComputedStyle(m).display !== 'none'); }
  function gotoDex(opts) {
    opts = opts || {};
    _navLink = true;
    if (inStandaloneView()) {   
      location.href = location.href.split('?')[0].split('#')[0] + '?view=' + VIEW + (opts.q ? '&q=' + encodeURIComponent(opts.q) : '');
      return;
    }
    var sib = !!(window.AFK_WIKI_API && AFK_WIKI_API.isOpen && AFK_WIKI_API.isOpen());   
    if (sib && AFK_WIKI_API.close) AFK_WIKI_API.close();   
    if (_isPop()) userCloseTop();   
    openModal(sib);   
    var i = document.getElementById('m-dex-input'); if (i) i.value = opts.q || '';
    doSearch();
    var r = document.getElementById('m-dex-results'); if (r) r.scrollTop = 0;
  }
  
  function closeForNav() {
    if (_isPop()) closeItemPop();               
    var h = _hModal; _hModal = null;
    _hideModal();
    if (h && window.AFK_NAV) AFK_NAV.handoff(h);   
  }
  
  function syncUrl() {
    if (!isStandalone()) return;
    try {
      var inp = document.getElementById('m-dex-input');
      var q = inp ? inp.value.trim() : '';
      history.replaceState(null, '', location.pathname + '?view=' + VIEW + (q ? '&q=' + encodeURIComponent(q) : ''));
    } catch (e) {}
  }

  function init() {
    if (typeof DB === 'undefined' || !DB || !DB.mobs || !DB.maps || !DB.items || typeof MOB_DROPS === 'undefined') {
      console.warn('[AFK-dex] 缺少遊戲資料(DB.mobs/maps/items/MOB_DROPS),查詢功能停用。');
      return;
    }
    injectCSS();
    buildIndexes();
    buildItemIndex();
    try { _dataSig = dataSig(); } catch (e) {}
    if (isStandalone()) { buildModal(); enterStandalone(); console.log('[AFK-dex] hooks OK — 掉落查詢獨立頁(' + INDEX.length + ' 隻怪)。'); return; }
    var menu = document.getElementById('main-menu');
    if (!menu) { console.warn('[AFK-dex] 找不到 #main-menu,查詢功能停用。'); return; }
    injectButton(menu);
    buildModal();
    injectAutoNav('m-afk-nav-dex', '📖 掉落查詢', openModal);   
    console.log('[AFK-dex] hooks OK — 怪物/掉落查詢已啟用(' + INDEX.length + ' 隻怪)。');
  }

  
  function enterStandalone() {
    var cs = document.getElementById('creation-screen'); if (cs) cs.style.display = 'none';
    var gs = document.getElementById('game-screen'); if (gs) gs.style.display = 'none';
    document.title = '怪物 / 掉落查詢 — 次元時空 : RE';
    var m = document.getElementById('m-dex-modal');
    if (m) {
      m.setAttribute('data-standalone', '1');
      var x = document.getElementById('m-dex-close'); if (x) x.style.display = 'none';
    }
    buildStandaloneNav('dex');
    openModal();
    
    try { var q0 = new URLSearchParams(location.search).get('q'); if (q0) { var inp = document.getElementById('m-dex-input'); if (inp) { inp.value = q0; doSearch(); } } } catch (e) {}
  }

  
  function buildStandaloneNav(active) {
    if (document.getElementById('m-standalone-nav')) return;
    var base = location.href.split('?')[0].split('#')[0];
    var nav = document.createElement('div');
    nav.id = 'm-standalone-nav';
    nav.innerHTML =
      '<a href="' + base + '">🏠 首頁</a>' +
      '<a href="' + base + '?view=wiki"' + (active === 'wiki' ? ' class="on"' : '') + '>📚 小百科</a>' +
      '<a href="' + base + '?view=dex"' + (active === 'dex' ? ' class="on"' : '') + '>📖 掉落查詢</a>';
    document.body.appendChild(nav);
  }

  
  
  
  
  
  function mapNameOf(id, name) { try { return (window.AFK_EXTRA && AFK_EXTRA.mapNameWithRegion) ? AFK_EXTRA.mapNameWithRegion(id, name) : ((window.AFK_EXTRA && AFK_EXTRA.mapName) ? AFK_EXTRA.mapName(id) : (name || id)); } catch (e) { return name || id; } }
  
  var _hiddenEntry = null;
  function hiddenEntryOf(mapName) {
    if (_hiddenEntry === null) {
      _hiddenEntry = {};
      try {
        if (typeof HIDDEN_AREA_NAMES !== 'undefined' && typeof HIDDEN_AREA_PARENT !== 'undefined') {
          var h2p = {}; for (var z in HIDDEN_AREA_PARENT) h2p[HIDDEN_AREA_PARENT[z]] = z;   
          for (var hid in HIDDEN_AREA_NAMES) { var pz = h2p[hid]; _hiddenEntry[mapNameOf(hid)] = pz ? ('隱藏區域：在「' + mapNameOf(pz) + '」手動施放傳送術／用瞬間移動卷軸進入') : '隱藏區域'; }
        }
      } catch (e) {}
    }
    return _hiddenEntry[mapName] || '';
  }
  
  var _castleCity = { windwood_dungeon: '風木城' };   
  var _castleEntry = null;
  function castleEntryOf(mapName) {
    if (_castleEntry === null) {
      _castleEntry = {};
      try {
        if (typeof CASTLE_EXTRA !== 'undefined') CASTLE_EXTRA.forEach(function (v) { _castleEntry[mapNameOf(v)] = '攻下' + (_castleCity[v] || '對應城池') + '後才開放（持有該城期間一直開著）'; });
      } catch (e) {}
    }
    return _castleEntry[mapName] || '';
  }
  
  function CL() { return window.AFK_CLASSIC && AFK_CLASSIC.mapEra ? AFK_CLASSIC : null; }
  function mobClassicEra(h) {   
    var c = CL(); if (!c || !h) return null;
    var best = null, anyStatic = false;
    (h.mapIds || []).forEach(function (v) { var e = c.mapEra(v); if (e === null) return; anyStatic = true; if (e >= 0 && (best === null || e < best)) best = e; });
    return best !== null ? best : (anyStatic ? -1 : null);
  }
  function classicTag(e) { if (e === null || e === undefined) return ''; var txt = e === 0 ? '經典：序章起' : e === 1 ? '經典：黑妖三部曲起' : '經典沒有'; return '<span class="m-dex-tag" style="background:#3b2f1a;color:' + (e < 0 ? '#a8a29e' : '#fcd34d') + '">⚔ ' + txt + '</span>'; }
  function itemNameOf(id) { return (DB.items[id] && DB.items[id].n) ? DB.items[id].n : id; }
  function itemAcquireOf(id) {
    var e=window.AFK_EXTRA,r=null;
    if(e)r=e.itemAcquireOf?e.itemAcquireOf(id):(e.itemAcquire&&e.itemAcquire[id]);
    if(!r){var x=extraAcq(id);if(x)r={short:x};}
    return r||null;
  }
  
  function _xr(){return window.AFK_DEX_EXTRA||null;}
  function extraAcq(id){var x=_xr();if(!x||!x.acquire)return null;var v=x.acquire[id];try{return typeof v==='function'?v(id):(v||null);}catch(e){return null;}}
  function extraDropsOf(nm){var x=_xr();return (x&&x.dropsOf)?x.dropsOf(nm):[];}
  
  var _CLS_CN = { knight: '騎士', mage: '法師', elf: '妖精', dark: '黑暗妖精', illusion: '幻術士', dragon: '龍騎士', warrior: '戰士', royal: '王族' };
  function trialClassOf(id) {
    try {
      if (typeof TRIAL_ITEM_CLASS !== 'undefined' && TRIAL_ITEM_CLASS[id]) {
        var c = TRIAL_ITEM_CLASS[id]; return (Array.isArray(c) ? c : [c]).map(function (x) { return _CLS_CN[x] || x; });
      }
    } catch (e) {}
    return null;
  }
  function trialClassNote(id) { var a = trialClassOf(id); return a ? ('🔒僅' + a.join('／')) : null; }

  
  function buildIndexes() {
    INDEX = [];
    DROPPED_SET = {};
    var mobToMaps = {};
    for (var mid in DB.maps) (DB.maps[mid] || []).forEach(function (mob) { (mobToMaps[mob] = mobToMaps[mob] || []).push(mid); });
    try { (window.__afkMapBoss && window.__afkMapBoss.LIST || []).forEach(function (b) { if (!b.mobId) return; var l = mobToMaps[b.mobId] = mobToMaps[b.mobId] || []; (b.maps || []).forEach(function (mid) { if (l.indexOf(mid) < 0) l.unshift(mid); }); }); } catch (e) {}   
    try { var RB = window.__afkRegionBoss; if (RB && RB.regionOf) Object.keys(DB.maps).forEach(function (mid) { if (/^town_/.test(mid)) return; var r = null; try { r = RB.regionOf(mid); if (r && RB.okMap && !RB.okMap(mid)) r = null; } catch (e) { r = null; } var id = r && 'afk_rb_' + r; if (!id || !DB.mobs[id]) return; var l = mobToMaps[id] = mobToMaps[id] || []; if (l.indexOf(mid) < 0) l.push(mid); }); } catch (e) {}   
    
    
    var chainDropsOf = {};   
    for (var rid in DB.mobs) {
      if (!DB.mobs[rid].transformTo || !mobToMaps[rid]) continue;   
      var seen = {}, t = DB.mobs[rid].transformTo, chain = [];
      seen[rid] = 1;
      while (t && DB.mobs[t] && !seen[t]) {
        seen[t] = 1; chain.push(t);
        if (!mobToMaps[t]) mobToMaps[t] = mobToMaps[rid].slice();   
        t = DB.mobs[t].transformTo;
      }
      chainDropsOf[rid] = chain;
    }
    for (var id in DB.mobs) {
      var mob = DB.mobs[id];
      
      
      var maps = (mobToMaps[id] || []).filter(function (mid) { try { return !(window.AFK_EXTRA && AFK_EXTRA.floorHidden && AFK_EXTRA.floorHidden(mid)); } catch (e) { return true; } }).map(function (mid) { return mapNameOf(mid); }).filter(function (n, i, a) { return a.indexOf(n) === i; });
      
      
      
      function _tagged(list) { return (list || []).map(function (e) { return [e[0], e[1], trialClassNote(e[0])]; }); }
      function _allTables(nm) {
        return [].concat(
          _tagged((typeof MOB_DROPS !== 'undefined') ? MOB_DROPS[nm] : null),
          _tagged((typeof DARK_WEAPON_DROPS !== 'undefined') ? DARK_WEAPON_DROPS[nm] : null),
          _tagged((typeof DARK_CRYSTAL_DROPS !== 'undefined') ? DARK_CRYSTAL_DROPS[nm] : null),
          _tagged((typeof DRAGON_DROPS !== 'undefined') ? DRAGON_DROPS[nm] : null),
          _tagged((typeof WARRIOR_DROPS !== 'undefined') ? WARRIOR_DROPS[nm] : null),
          _tagged((typeof MEM_DROPS !== 'undefined') ? MEM_DROPS[nm] : null),
          extraDropsOf(nm)   
        );
      }
      var raw = _allTables(mob.n);
      (chainDropsOf[id] || []).forEach(function (cid) {   
        _allTables(DB.mobs[cid].n).forEach(function (e) {
          if (!raw.some(function (x) { return x[0] === e[0]; })) raw.push(e);
        });
      });
      var drops = raw
        .map(function (e) { return [e[0], itemNameOf(e[0]), e[1], e[2], !!e[3]]; })   
        .filter(function (d) { return DB.items[d[0]]; });
      drops.forEach(function (d) { DROPPED_SET[d[0]] = true; });   
      drops.sort(function (a, b) { return b[2] - a[2]; });   
      var hay = (mob.n + ' ' + maps.join(' ') + ' ' + drops.map(function (d) { return d[1]; }).join(' ')).toLowerCase();
      var mapIds = (mobToMaps[id] || []).filter(function (v, i, a) { return a.indexOf(v) === i; });
      INDEX.push({ id: id, mob: mob, maps: maps, mapIds: mapIds, drops: drops, hay: hay });
    }
    
    INDEX.sort(function (a, b) { return (a.mob.lv || 0) - (b.mob.lv || 0) || String(a.mob.n).localeCompare(String(b.mob.n)); });
  }

  
  
  
  
  var ITEM_INDEX = [];
  function buildItemIndex() {
    ITEM_INDEX = [];
    if (_shopIndex === null) buildShopIndex();
    var shopSet = _shopIndex;
    if (_craftIndex === null) buildCraftIndex();   
    for (var id in DB.items) {
      var d = DB.items[id];
      if (!d || !d.n || d.gmOnly) continue;
      var isEquip = (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc');
      
      var hasAcq = !!itemAcquireOf(id);
      
      
      var inGacha = (d.gachaWeight > 0);
      
      
      var isDropped = !!DROPPED_SET[id];
      
      
      var isCraftable = !!(_craftIndex && _craftIndex[id]);
      if (!isEquip && !shopSet[id] && !hasAcq && !inGacha && !isDropped && !isCraftable) continue;
      ITEM_INDEX.push({ id: id, n: d.n, hay: String(d.n).toLowerCase() });
    }
    ITEM_INDEX.sort(function (a, b) { return a.n.length - b.n.length || a.n.localeCompare(b.n); });   
  }
  var ITEM_MATCH_MAX = 24;
  function itemMatchesHTML(q) {
    var ms = [];
    for (var i = 0; i < ITEM_INDEX.length && ms.length <= ITEM_MATCH_MAX; i++) if (ITEM_INDEX[i].hay.indexOf(q) >= 0) ms.push(ITEM_INDEX[i]);
    if (!ms.length) return '';
    var more = ms.length > ITEM_MATCH_MAX; if (more) ms = ms.slice(0, ITEM_MATCH_MAX);
    var names = ms.map(function (it) { return '<span class="m-dex-iname" data-id="' + esc(it.id) + '" title="看數值">' + hl(it.n, q) + '</span>'; }).join('、');
    return '<div class="m-dex-card"><div class="m-dex-imatch-h">🔎 符合的物品（點名稱看詳情）</div><div class="m-dex-imatch">' + names + (more ? '　…還有更多，請輸入更精確的名稱' : '') + '</div></div>';
  }

  
  
  function searchSummary(q, max) {
    q = String(q || '').trim().toLowerCase();
    if (!q || !INDEX.length) return null;
    max = max || 16;
    var qs = [q];
    if (q.indexOf(' ') >= 0) qs = qs.concat(q.split(/\s+/).filter(Boolean));   
    var mobs = [], items = [], seen = {};
    qs.forEach(function (w) {
      for (var i = 0; i < INDEX.length && mobs.length < max; i++) {
        var e = INDEX[i];
        if (e.hay.indexOf(w) >= 0 && !seen['m' + e.mob.n]) { seen['m' + e.mob.n] = 1; mobs.push({ n: e.mob.n, lv: e.mob.lv || 0 }); }
      }
      for (var j = 0; j < ITEM_INDEX.length && items.length < max; j++) {
        var it = ITEM_INDEX[j];
        if (it.hay.indexOf(w) >= 0 && !seen['i' + it.n]) { seen['i' + it.n] = 1; items.push(it.n); }
      }
    });
    return { mobs: mobs, items: items };
  }
  
  function wikiRowsHTML(ws, qRaw) {
    var rows = ws.map(function (w) { return '<div class="m-dex-wikihit" data-q="' + esc(qRaw) + '">【' + esc(w.label) + '】' + hl(w.title, qRaw.toLowerCase()) + '</div>'; }).join('');
    return '<div class="m-dex-card"><div class="m-dex-imatch-h">📚 小百科相關內容（點任一項前往搜尋）</div>' + rows + '</div>';
  }
  function wikiHitsHTML(qRaw) {
    try {
      if (!window.AFK_WIKI_API || !AFK_WIKI_API.searchHits) return '';
      var ws = AFK_WIKI_API.searchHits(qRaw, 8);
      if (!ws || !ws.length) return '';
      var rows = ws.map(function (w) {
        return '<div class="m-dex-wikihit" data-q="' + esc(qRaw) + '">【' + esc(w.label) + '】' + hl(w.title, qRaw.toLowerCase()) + '</div>';
      }).join('');
      return '<div class="m-dex-card"><div class="m-dex-imatch-h">📚 小百科相關內容（點任一項前往搜尋）</div>' + rows + '</div>';
    } catch (e) { return ''; }
  }

  
  function doSearch() {
    if (_searchTimer) { clearTimeout(_searchTimer); _searchTimer = null; }   
    var input = document.getElementById('m-dex-input');
    var results = document.getElementById('m-dex-results');
    if (!input || !results) return;
    syncUrl();   
    var modeEl = document.getElementById('m-dex-mode');
    var mult = modeEl ? (String(modeEl.value).charAt(0) === 'c' ? String(modeEl.value) : parseFloat(modeEl.value)) : 1;
    var cSel = typeof mult === 'string' ? Number(mult.slice(1)) : null;
    var clearBtn = document.getElementById('m-dex-clear');
    if (clearBtn) clearBtn.classList.toggle('show', !!input.value);   
    var q = (input.value || '').trim().toLowerCase();
    if (!q) { results.innerHTML = '<div class="m-dex-hint">輸入 怪物名 / 地圖 / 掉落物 開始搜尋；搜物品名可直接點看詳情</div>'; return; }
    
    var special = false, firstHit = null;
    Array.prototype.forEach.call(document.querySelectorAll('.m-dex-sp-item'), function (it) {
      it.classList.remove('m-dex-sp-hit'); clearMarksIn(it);
      var b = SPECIAL_BY_ID[it.getAttribute('data-spid')];
      var textMatch = it.textContent.toLowerCase().indexOf(q) >= 0;
      var keyMatch = b && b.keys.some(function (k) { k = k.toLowerCase(); return k.indexOf(q) >= 0 || q.indexOf(k) >= 0; });
      if (textMatch || keyMatch) { special = true; if (!firstHit) firstHit = it; it.open = true; it.classList.add('m-dex-sp-hit'); markIn(it, q); }
    });
    if (special) { var sp = document.getElementById('m-dex-special'); if (sp) sp.open = true; if (firstHit) try { firstHit.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
    var itemHTML = itemMatchesHTML(q);   
    
    var wikiHTML = '<div id="m-dex-wikislot"></div>', qNow = input.value.trim();
    if (window.AFK_WIKI_API && AFK_WIKI_API.searchReady && AFK_WIKI_API.searchReady()) wikiHTML = wikiHitsHTML(qNow);   
    else if (window.AFK_WIKI_API && AFK_WIKI_API.searchHitsAsync) {
      AFK_WIKI_API.searchHitsAsync(qNow, 8, function (ws) {
        var slot = document.getElementById('m-dex-wikislot'), inp = document.getElementById('m-dex-input');
        if (!slot || !inp || inp.value.trim() !== qNow || !ws || !ws.length) return;
        slot.outerHTML = wikiRowsHTML(ws, qNow);
      });
    } else wikiHTML = wikiHitsHTML(qNow);
    var hits = [];
    for (var i = 0; i < INDEX.length && hits.length <= MAX_RESULTS; i++) if (INDEX[i].hay.indexOf(q) >= 0) {
      if (cSel !== null) { var ce = mobClassicEra(INDEX[i]); if (ce === -1 || (ce !== null && ce > cSel)) continue; }   
      hits.push(INDEX[i]);
    }
    if (!hits.length) {
      if (itemHTML) { results.innerHTML = itemHTML + (special ? '<div class="m-dex-hint">另見下方<b>「全域特殊掉落規則」</b>。</div>' : '<div class="m-dex-hint">（上面這些物品沒有固定掉落的怪，多為商店／製作／兌換／任務取得）</div>') + wikiHTML; return; }
      results.innerHTML = (special
        ? '<div class="m-dex-hint">「' + esc(input.value.trim()) + '」沒有固定掉落的怪物，請見下方<b>「全域特殊掉落規則」</b>。</div>'
        : '<div class="m-dex-hint">找不到符合的怪物或裝備</div>') + wikiHTML;
      return;
    }
    var truncated = hits.length > MAX_RESULTS;
    if (truncated) hits = hits.slice(0, MAX_RESULTS);
    
    var FIRST_CARDS = 10, CHUNK_CARDS = 10, gen = ++_renderGen;
    var tail = (truncated ? '<div class="m-dex-hint">符合的太多,只顯示前 ' + MAX_RESULTS + ' 筆,請輸入更精確的關鍵字。</div>' : '') + wikiHTML;
    var cardsAt = function (a, b) { return hits.slice(a, b).map(function (h) { return cardHTML(h, mult, q); }).join(''); };
    results.innerHTML = itemHTML + cardsAt(0, FIRST_CARDS) + '<div id="m-dex-more"></div>' + tail;
    var at = FIRST_CARDS;
    var more = function () {
      if (gen !== _renderGen) return;
      var slot = document.getElementById('m-dex-more'); if (!slot) return;
      if (at >= hits.length) { slot.remove(); return; }
      slot.insertAdjacentHTML('beforebegin', cardsAt(at, at + CHUNK_CARDS)); at += CHUNK_CARDS;
      setTimeout(more, 16);
    };
    if (hits.length > FIRST_CARDS) setTimeout(more, 30); else { var ms = document.getElementById('m-dex-more'); if (ms) ms.remove(); }
  }
  var _renderGen = 0;

  var ELE = { fire: '🔥 火', water: '💧 水', earth: '🪨 地', wind: '🌪 風', none: '無' };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  
  function hl(text, q) {
    var s = esc(text);
    if (!q) return s;
    var eq = esc(q); if (!eq) return s;
    var low = s.toLowerCase(), elow = eq.toLowerCase(), out = '', i = 0, idx;
    while ((idx = low.indexOf(elow, i)) >= 0) {
      out += s.slice(i, idx) + '<mark class="m-dex-hl">' + s.slice(idx, idx + eq.length) + '</mark>';
      i = idx + eq.length;
    }
    return out + s.slice(i);
  }
  
  function clearMarksIn(el) {
    if (!el) return;
    var ms = el.querySelectorAll('mark.m-dex-hl');
    for (var i = 0; i < ms.length; i++) { var m = ms[i]; m.parentNode.replaceChild(document.createTextNode(m.textContent), m); }
    el.normalize();
  }
  function markIn(el, q) {
    clearMarksIn(el);
    if (!el || !q) return;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var txt = node.nodeValue, low = txt.toLowerCase(), idx = low.indexOf(q);
      if (idx < 0) return;
      var frag = document.createDocumentFragment(), pos = 0;
      while (idx >= 0) {
        if (idx > pos) frag.appendChild(document.createTextNode(txt.slice(pos, idx)));
        var mk = document.createElement('mark'); mk.className = 'm-dex-hl'; mk.textContent = txt.slice(idx, idx + q.length);
        frag.appendChild(mk);
        pos = idx + q.length; idx = low.indexOf(q, pos);
      }
      if (pos < txt.length) frag.appendChild(document.createTextNode(txt.slice(pos)));
      node.parentNode.replaceChild(frag, node);
    });
  }
  function fmt(n) { try { return (n == null ? '-' : Number(n).toLocaleString()); } catch (e) { return '' + n; } }
  function fmtPct(p) { return p < 0.01 ? (p < 0.001 ? p.toFixed(4) : p.toFixed(3)) : (p < 1 ? p.toFixed(2) : (Number.isInteger(p) ? '' + p : p.toFixed(1))); }
  function st(k, v) { return '<span class="m-dex-stat"><b>' + k + '</b> ' + esc(v) + '</span>'; }
  function sgn(v) { return (v > 0 ? '+' : '') + v; }   

  
  var _craftIndex = null;   
  var _craftUses = null;    
  var _npcInfo = null;      
  function buildCraftIndex() {
    _craftIndex = {};
    _craftUses = {};
    if (typeof CRAFT_RECIPES === 'undefined' || !CRAFT_RECIPES) return;
    for (var npcId in CRAFT_RECIPES) {
      (CRAFT_RECIPES[npcId] || []).forEach(function (r) {
        if (!r || !r.result) return;
        var out=DB.items[r.result],plain=out&&['wpn','arm','acc'].indexOf(out.type)>=0;
        (_craftIndex[r.result] = _craftIndex[r.result] || []).push({ npcId: npcId, req: r.req || [], yield: r.yield || 1, note:r.ttmiRecipeKind?'工坊金幣需求包含工資。'+(plain?'成品為 +0，無詞綴。':''):'' });
      });
    }
    
    if (typeof DEMONKING_RECIPES !== 'undefined' && DEMONKING_RECIPES) {
      var dkMats = (typeof DEMONKING_MATS !== 'undefined' && DEMONKING_MATS) ? DEMONKING_MATS : [];
      DEMONKING_RECIPES.forEach(function (r) {
        if (!r || !r.result) return;
        var req = [{ id: r.src, cnt: 1, plus11: true }].concat(dkMats);
        (_craftIndex[r.result] = _craftIndex[r.result] || []).push({ npcId: 'npc_flame_shadow', req: req, yield: 1, note: '消耗 +11 以上的指定惡魔武器，會繼承它的強化值／詞綴／席琳套裝效果' });
      });
    }
    
    if (typeof LUMIEL_RECIPES !== 'undefined' && LUMIEL_RECIPES) {
      LUMIEL_RECIPES.forEach(function (r) {
        if (!r || !r.result) return;
        var req = [{ id: r.src, cnt: 1, plus7: true }].concat(r.mats || []);
        (_craftIndex[r.result] = _craftIndex[r.result] || []).push({ npcId: 'npc_lumiel', req: req, yield: 1, note: '消耗 +7 以上的「' + (r.srcName || r.src) + '」，會繼承它的強化值／詞綴／席琳套裝效果' });
      });
    }
    
    if (typeof MYSTICWAND_RECIPES !== 'undefined' && MYSTICWAND_RECIPES) {
      var mwMats = (typeof MYSTICWAND_MATS !== 'undefined' && MYSTICWAND_MATS) ? MYSTICWAND_MATS : [];
      MYSTICWAND_RECIPES.forEach(function (r) {
        if (!r || !r.result) return;
        var req = [{ id: r.src, cnt: 1, plus7: true }].concat(mwMats);
        (_craftIndex[r.result] = _craftIndex[r.result] || []).push({ npcId: 'npc_mystic_mage', req: req, yield: 1, note: '消耗 +7 以上的「' + (r.srcName || r.src) + '」；成品為 +0 白板，不繼承強化值／詞綴／屬性' });
      });
    }
    
    if (typeof SLAYER_RECIPES !== 'undefined' && SLAYER_RECIPES) {
      SLAYER_RECIPES.forEach(function (r) {
        if (!r || !r.result) return;
        var req = (r.mats || []).concat([{ id: 'arm_69', cnt: 1, plus7: true }]);
        (_craftIndex[r.result] = _craftIndex[r.result] || []).push({ npcId: 'npc_zeus_golem', req: req, yield: 1, note: '另需消耗 +7 以上的「抗魔法鏈甲」×1；成品為 +0 白板' });
      });
    }
    Object.keys(_craftIndex).forEach(function(result){_craftIndex[result].forEach(function(r){r.req.forEach(function(m){if(m.id&&m.id!=='gold')(_craftUses[m.id]=_craftUses[m.id]||[]).push({result:result,npcId:r.npcId,count:m.cnt,yield:r.yield});});});});
  }
  function buildNpcInfo() {
    _npcInfo = {};
    try {
      if (typeof DB === 'undefined' || !DB.towns) return;
      for (var tid in DB.towns) {
        var t = DB.towns[tid]; if (!t || !t.npcs) continue;
        var tn = mapNameOf(tid, t.n);   
        t.npcs.forEach(function (n) { if (n && n.id && !_npcInfo[n.id]) _npcInfo[n.id] = { name: n.n, town: tn }; });
      }
    } catch (e) {}
  }
  function craftInfoHTML(id) {
    if (_craftIndex === null) buildCraftIndex();
    if (_npcInfo === null) buildNpcInfo();
    var recs = _craftIndex[id];
    if (!recs || !recs.length) return '';
    var blocks = recs.map(function (rec) {
      var npc = _npcInfo[rec.npcId] || { name: rec.npcId, town: '' };
      var where = esc(npc.name) + (npc.town ? '（' + esc(npc.town) + '）' : '');
      var mats = rec.req.map(function (m) {
        if (m.id === 'gold') return '金幣 ×' + m.cnt;   
        var mn = (DB.items[m.id] && DB.items[m.id].n) || m.id;
        return '<span class="m-dexlink" data-dexq="' + esc(mn) + '">' + esc(mn) + '</span>' + (m.plus11 ? '（須 +11 以上）' : m.plus7 ? '（須 +7 以上）' : '') + ' ×' + m.cnt;   
      }).join('、');
      var y = (rec.yield && rec.yield > 1) ? '（一次產出 ' + rec.yield + ' 個）' : '';
      return '<div class="m-dex-craft-where">在 <b>' + where + '</b> 製作' + y + '</div>' +
        '<div class="m-dex-craft-mats">材料：' + (mats || '—') + '</div>' +
        (rec.note ? '<div class="m-dex-craft-mats">' + esc(rec.note) + '</div>' : '');
    }).join('');
    return '<div class="m-dex-craft"><div class="m-dex-craft-h">🔨 製作</div>' + blocks + '</div>';
  }
  function craftUsesHTML(id){
    if(_craftIndex===null)buildCraftIndex();if(_npcInfo===null)buildNpcInfo();
    var uses=_craftUses[id];if(!uses||!uses.length)return '';
    function line(u){var npc=_npcInfo[u.npcId]||{name:u.npcId,town:''};return '<div class="m-dex-craft-mats">消耗 '+fmt(u.count)+' 個 → <span class="m-dex-iname" data-id="'+esc(u.result)+'">'+esc(itemNameOf(u.result))+'</span> ×'+fmt(u.yield)+'（'+esc(npc.name)+(npc.town?'・'+esc(npc.town):'')+'）</div>';}
    var h=uses.slice(0,8).map(line).join('');
    if(uses.length>8)h+='<details><summary>另有 '+(uses.length-8)+' 條製作用途</summary>'+uses.slice(8).map(line).join('')+'</details>';
    return '<div class="m-dex-craft"><div class="m-dex-craft-h">🧰 製作用途</div>'+h+'</div>';
  }

  
  
  
  
  var _shopIndex = null;   
  function buildShopIndex() {
    _shopIndex = {};
    if (typeof SHOP_LISTS === 'undefined' || !SHOP_LISTS) return;
    if (_npcInfo === null) buildNpcInfo();
    var defaultSet = {};
    (SHOP_LISTS.default || []).forEach(function (id) { defaultSet[id] = true; });
    for (var npcId in SHOP_LISTS) {
      if (npcId === 'default') continue;
      var info = _npcInfo[npcId] || { name: npcId, town: '' };
      (SHOP_LISTS[npcId] || []).forEach(function (id) {
        if (defaultSet[id]) return;   
        var e = (_shopIndex[id] = _shopIndex[id] || { specific: [], general: false });
        if (!e.specific.some(function (s) { return s.name === info.name && s.town === info.town; })) e.specific.push({ name: info.name, town: info.town });
      });
    }
    (SHOP_LISTS.default || []).forEach(function (id) {
      (_shopIndex[id] = _shopIndex[id] || { specific: [], general: false }).general = true;
    });
    try { var xr = _xr(); (xr && xr.shopLike || []).forEach(function (r) {   
      var like = _shopIndex[r.like]; if (!like) return;
      r.ids.forEach(function (id) { if (!DB.items[id]) return; var e = (_shopIndex[id] = _shopIndex[id] || { specific: [], general: false }); like.specific.forEach(function (s) { if (!e.specific.some(function (x) { return x.name === s.name && x.town === s.town; })) e.specific.push(s); }); if (like.general) e.general = true; });
    }); } catch (e) {}
    var tt=window.AFK_TTMI_ITEMS;
    if(tt&&tt.shopStock&&tt.acquisition)tt.shopStock().forEach(function(id){
      var d=DB.items[id],src=tt.acquisition(id),s=src&&src.shop;if(!d||d.gmOnly||!s)return;
      var npc=_npcInfo[s.npcId]||{name:s.npcId,town:mapNameOf(s.townId)};
      var e=(_shopIndex[id]=_shopIndex[id]||{specific:[],general:false});
      e.specific.push({name:npc.name,town:npc.town});e.customPrice=s.price;e.customCurrency=s.currency||null;e.discount=s.discount;
    });
  }
  
  var SHOP_BUNDLE_PRICE = {
    wpn_5: { base: 100, unit: '1000 根' }, wpn_22: { base: 200, unit: '1000 根' }, new_item_143: { base: 100, unit: '1000 個' }
  };
  function shopBuyPrice(id) {
    if (SHOP_BUNDLE_PRICE[id]) return SHOP_BUNDLE_PRICE[id];
    var d = DB.items[id];
    return (d && d.p) ? { base: d.p, unit: '' } : null;
  }
  function shopInfoHTML(id) {
    if (_shopIndex === null) buildShopIndex();
    var e = _shopIndex[id];
    if (!e) return '';
    var lines = e.specific.map(function (s) {
      return '<div class="m-dex-craft-where">在 <b>' + esc(s.name) + (s.town ? '（' + esc(s.town) + '）' : '') + '</b> 販售</div>';
    });
    if (e.general) lines.push('<div class="m-dex-craft-where">各村莊雜貨商人皆有販售</div>');
    if (!lines.length) return '';
    var pr = e.customPrice!=null?{base:e.customPrice,unit:''}:shopBuyPrice(id);
    var priceLine = pr ? '<div class="m-dex-craft-mats">售價：' + pr.base.toLocaleString() + (e.customCurrency === 'dia' ? ' 龍之鑽石' : ' 金幣') + (pr.unit ? '（' + pr.unit + '）' : '') + (e.discount===false?'；古物商人固定售價':'；攻城獲勝期間 8 折') + '</div>' : '';
    return '<div class="m-dex-craft"><div class="m-dex-craft-h">🏪 商店販售</div>' + priceLine + lines.join('') + '</div>';
  }

  
  
  function hasFixedSource(id) {
    if (cardSourceHTML(id)) return true;                                      
    if (DB.items[id] && DB.items[id].slot === 'doll') return true;            
    if (DROPPED_SET[id]) return true;                                         
    if (_craftIndex === null) buildCraftIndex();
    if (_craftIndex[id]) return true;                                         
    if (_shopIndex === null) buildShopIndex();
    if (_shopIndex[id]) return true;                                          
    var acq = itemAcquireOf(id);
    if (acq && acq.short) return true;                                        
    var bt = boxTiersOf(id); if (bt && bt.length) return true;                
    return !!trialSourceOf(id);                                               
  }

  
  
  var _dropBy = null;   
  function buildDropBy() {
    _dropBy = {};
    INDEX.forEach(function (h) {
      (h.drops || []).forEach(function (dr) {
        var iid = dr[0]; if (!iid) return;
        var arr = (_dropBy[iid] = _dropBy[iid] || []);
        if (!arr.some(function (x) { return x.n === h.mob.n; })) arr.push({ n: h.mob.n, lv: h.mob.lv || 0, pct: dr[2] });
      });
    });
    
    Object.keys(_dropBy).forEach(function (iid) { _dropBy[iid].sort(function (a, b) { return b.pct - a.pct || a.lv - b.lv; }); });
  }
  
  var _boxBy = null;   
  function buildBoxBy() {
    _boxBy = {};
    function add(tbl, label) { if (typeof tbl === 'undefined' || !tbl) return; tbl.forEach(function (e) { var iid = e[0]; if (!iid) return; (_boxBy[iid] = _boxBy[iid] || {})[label] = 1; }); }
    try {   
      if (typeof BOX_LOOT_BY_ID !== 'undefined') { Object.keys(BOX_LOOT_BY_ID).forEach(function (bid) { var bd = (typeof DB !== 'undefined' && DB.items) ? DB.items[bid] : null; add(BOX_LOOT_BY_ID[bid], (bd && bd.n) || bid); }); return; }
    } catch (e) {}
    try { add(OSIRIS_BOX_BASIC, '上鎖的歐西里斯初級寶箱'); } catch (e) {}   
    try { add(OSIRIS_BOX_HIGH, '上鎖的歐西里斯高級寶箱'); } catch (e) {}
  }
  function boxTiersOf(id) { if (_boxBy === null) buildBoxBy(); return _boxBy[id] ? Object.keys(_boxBy[id]) : null; }
  
  
  var _trialBy = null;   
  
  function npcTownName(npc) {
    try { for (var tid in DB.towns) { var tw = DB.towns[tid]; if ((tw.npcs || []).some(function (n) { return n && n.n === npc; })) return tw.n ? mapNameOf(tid, tw.n) : ''; } } catch (e) {}
    return '';
  }
  function npcWithTown(npc) { var t = npcTownName(npc); return (npc || '') + (t ? '（' + t + '）' : ''); }
  function buildTrialBy() {
    _trialBy = {};
    var put = function (id, label) { if (id && !_trialBy[id]) _trialBy[id] = label; };
    try { for (var c in TRIAL_50_CFG) { var t = TRIAL_50_CFG[c]; (t.rewards || []).forEach(function (r) { put(r.id || r, npcWithTown(t.npc) + ' 的 50 級試煉：以「' + (t.exMatNm || '指定材料') + '」兌換'); }); } } catch (e) {}
    
    try {
      for (var tq in TRIAL_Q) {
        var q = TRIAL_Q[tq];
        var reqNm = (q.reqs || []).map(function (r) { return itemNameOf(r[0]) + (r[1] > 1 ? ' ×' + r[1] : ''); }).join('、');
        var lbl = npcWithTown(q.npc) + ' 的 ' + q.lv + ' 級試煉（限' + (_CLS_CN[q.cls] || q.cls) + '）：交付 ' + (reqNm || '指定試煉道具');
        (q.rewards || []).forEach(function (id) { put(id, lbl); });
      }
    } catch (e) {}
    try { YURIA_REWARDS.forEach(function (r) { put(r.id, '尤麗婭（說話之島）：以「歐林的日記本」兌換（三選一）'); }); } catch (e) {}
    try { YURIA_HATIN_REWARDS.forEach(function (r) { put(r.id, '尤麗婭（說話之島）：以「黑暗哈汀的日記本」兌換（六選一）'); }); } catch (e) {}   
    try { SHIMIZHE_REWARDS.forEach(function (id) { put(id, '希米哲（海賊島村莊）：以「兒子的信＋遺骸＋肖像畫」各 1 兌換（五選一・無限次）'); }); } catch (e) {}   
    try { put('acc_summon_ctrl', '雷德（銀騎士村）：以五枚部下證明戒指＋魔法寶石 ×100 兌換'); } catch (e) {}   
  }
  function trialSourceOf(id) { if (_trialBy === null) buildTrialBy(); return _trialBy[id] || null; }
  
  var CARD_RATE_TXT = { 1: '0.1%', 2: '0.01%', 3: '0.001%', 4: '0.001%', 5: '0.001%' };
  function cardSourceHTML(id) { var h = cardSourceHTML0(id); return h ? h.replace(/<\/div><\/div>$/, '<br><span style="color:#fcd34d">⚔ 經典模式不會掉落卡片。</span></div></div>') : h; }
  function cardSourceHTML0(id) {
    var d = DB.items[id]; if (!d) return '';
    var box = function (h, t) { return '<div class="m-dex-craft"><div class="m-dex-craft-h">' + h + '</div><div class="m-dex-craft-mats">' + t + '</div></div>'; };
    if (d.eff === 'card' && d.cardMob && d.cardTier) {
      var nm = esc(d.cardMob), t = d.cardTier, rate = CARD_RATE_TXT[t] || '';
      if (t <= 3) return box('🎴 怪物卡片', '擊敗「<b>' + nm + '</b>」時 <b>' + rate + '</b> 掉落（普卡 0.1%／銀卡 0.01%／金卡 0.001%，再乘隊伍人數加成；不吃席琳倍率；變身中間階打倒也算一次）。圖鑑還沒開通時會自動登錄；同階 10 張可合成高一階。');
      if (t === 4) return box('🎴 白金卡', '<b>瘋狂的席琳世界</b>中擊敗「<b>' + nm + '</b>」時 <b>' + rate + '</b> 掉落（再乘隊伍人數加成，持幸運暴走兔腳 ×2）；四大龍副本最終王另有 0.001%（×隊伍人數）掉一張隨機怪物的白金卡。');
      return box('🎴 鑽石卡', '<b>席琳夢域鏡</b>中擊敗「<b>' + nm + '</b>」時 <b>' + rate + '</b> 掉落（持幸運暴走兔腳 ×2）；「鑽白金幻化」可自選任一隻怪的鑽石卡。');
    }
    if (d.eff === 'afk_pcard' && d.pcardForm) {
      var f = esc(d.pcardForm), r = ['0.3%', '0.1%', '0.03%'][(d.pcardTier || 1) - 1];
      
      var same = false; try { for (var k in DB.mobs) { var mm = DB.mobs[k]; if (mm && mm.n === d.pcardForm && !mm.pledgeEnemy && !mm.siegeEnemy && !mm.trollPlayer) { same = true; break; } } } catch (e) {}
      return box('🃏 變身卡', (same ? '擊敗同名怪物「<b>' + f + '</b>」時 <b>' + r + '</b> 掉落' : '沒有同名怪物：擊敗與你等級相差 5 級以內的怪物時隨機抽一種變身，機率 <b>' + r + '</b> 的一半') +
        '（乘上隊伍人數，最多 ×16）。條件：被打倒的怪在怪物卡冊已開到<b>銀卡</b>以上；每一款自己登錄青銅後才開始掉那一款的銅卡、登錄銅後才掉鐵卡（鐵卡登錄後仍會掉，當合成神話的材料）。');
    }
    return '';
  }
  function acquireHTML(id) {
    if (!INDEX.length) buildIndexes();
    if (_dropBy === null) buildDropBy();
    var d = DB.items[id]; if (!d) return '';
    var parts = [];
    var _tc = trialClassOf(id);
    if (_tc) parts.push('<div class="m-dex-craft"><div class="m-dex-craft-h">🔒 職業限定</div><div class="m-dex-craft-mats">只有 <b>' + _tc.join('／') + '</b> 擊殺對應怪物才會掉落（其他職業打同一隻怪不會掉、掉落查詢也標「🔒僅' + _tc.join('／') + '」）。</div></div>');
    var exa = itemAcquireOf(id);
    if (exa && exa.short) parts.push('<div class="m-dex-craft"><div class="m-dex-craft-h">🔑 取得方式</div><div class="m-dex-craft-mats">' + esc(exa.short) + '</div></div>');
    if (!(exa && exa.short && d.cardTier >= 4)) parts.push(cardSourceHTML(id));   
    parts.push(craftInfoHTML(id));
    parts.push(shopInfoHTML(id));
    var mobs = _dropBy[id];
    if (mobs && mobs.length) {
      var more = mobs.length > DROP_LIST_CAP;
      parts.push('<div class="m-dex-craft"><div class="m-dex-craft-h">👹 怪物掉落</div><div class="m-dex-craft-mats">' +
        mobs.slice(0, DROP_LIST_CAP).map(function (m) { return esc(m.n) + ' ' + fmtPct(m.pct) + '%'; }).join('、') + (more ? ' …等 ' + mobs.length + ' 種' : '') + '</div></div>');
    }
    var tiers = boxTiersOf(id);
    if (tiers && tiers.length) {
      parts.push('<div class="m-dex-craft"><div class="m-dex-craft-h">🎁 寶箱開出</div><div class="m-dex-craft-mats">開「' + tiers.map(esc).join('／') + '」隨機獲得，每開消耗 1 顆 龜裂之核（寶箱由碎片合成；碎片／高級寶箱由對應狩獵區怪物掉落）</div></div>');
    }
    var ts = (exa && exa.short) ? null : trialSourceOf(id);   
    if (ts) parts.push('<div class="m-dex-craft"><div class="m-dex-craft-h">🎓 試煉／兌換</div><div class="m-dex-craft-mats">' + esc(ts) + '</div></div>');
    if (d.slot === 'doll') parts.push('<div class="m-dex-craft"><div class="m-dex-craft-h">🎎 魔法娃娃</div><div class="m-dex-craft-mats">開「魔法娃娃的袋子／高級魔法娃娃的盒子」隨機取得，或由低一階娃娃合成。袋子用重複「銀卡」兌換、盒子用重複「金卡」兌換（需該怪卡片圖鑑已開到金階）。</div></div>');
    var body = parts.filter(Boolean).join('');
    var cl = CL(), csec = '';
    if (cl) {
      var ie = cl.itemEra(id), ctxt = ie < 0 ? '經典模式<b>拿不到</b>（遺物、魔法娃娃、新增的物品等當年還沒有的東西：不會掉、商店不賣）。'
        : ie === 1 ? '經典模式要到<b>黑妖三部曲</b>才會掉落／販售（序章還沒有黑暗妖精的武器與水晶）。'
        : '經典模式照常可以取得（掉落機率與一般模式相同；只能在當時已開放的地圖打到）。';
      csec = '<div class="m-dex-craft"><div class="m-dex-craft-h">⚔ 經典模式</div><div class="m-dex-craft-mats">' + ctxt + '</div></div>';
    }
    if (body) return body + csec;
    return '<div class="m-dex-craft"><div class="m-dex-craft-mats" style="color:#94a3b8;">目前沒有固定取得途徑</div></div>' + csec;
  }
  function refreshIndexes(){_craftIndex=null;_craftUses=null;_npcInfo=null;_shopIndex=null;_dropBy=null;_boxBy=null;_trialBy=null;buildIndexes();buildItemIndex();}
  
  function areaDrops(map, living, refresh) {
    if (!map || /^town_/.test(map)) return [];
    if(refresh)ensureFresh();
    const pool=new Set(DB.maps[map] || []);
    const king=typeof KING_ROOMS!=='undefined' && KING_ROOMS[map];
    if (king) for (const id of king.bosses || [king.boss]) if(id) pool.add(id);
    const rows=new Map(), active=new Map();
    for (const h of INDEX) if (pool.has(h.id)) rows.set(h.mob.n,h);
    for (const m of living) {
      if (!m || m.trollPlayer || m.siegeV2) continue;
      active.set(m.n,m);
      if(rows.has(m.n))continue;
      const h=INDEX.find(row=>row.id===m.mobId && row.mob.n===m.n) || INDEX.find(row=>row.mob.n===m.n);
      if(h)rows.set(m.n,h);
      else rows.set(m.n,{mob:m,drops:[]});
    }
    const result=[];
    for(const h of rows.values()){
      const mob=h.mob;
      const instance=active.get(mob.n)||mob;
      if(king && !instance.boss)continue;
      const primary=instance._giranGeneralLoot?[]:(MOB_DROPS[mob.n]||[]);
      const primaryIds=new Set(primary.map(row=>row[0]));
      const preview={...instance,_areaDropPreview:true};
      const filtered=window.__afkDropListFilter?.(preview,primary) || primary;
      const main=filtered.map(([id,pct])=>[id,itemNameOf(id),pct,trialClassNote(id),false]);
      const mergedIds=new Set([...primaryIds,...filtered.map(row=>row[0])]);
      
      
      const sources=main.concat(instance._giranGeneralLoot?[]:h.drops.filter(d=>!mergedIds.has(d[0])));
      const drops=sources.filter(([id,,pct])=>DB.items[id] && Number.isFinite(pct) && pct>0 &&
        (!window.LineageDropPolicy || LineageDropPolicy.allows(mob,id)) &&
        !(player.classicMode && CL()?.itemOutOfEra(id)));
      if(drops.length)result.push({mob,drops:drops.sort((a,b)=>b[2]-a[2])});
    }
    return result;
  }
  window.AFK_DEX_API = { acquireHTML: acquireHTML, itemDetailHTML: itemDetailHTML, goto: gotoDex, close: closeForNav, isOpen: _isModalClosable, searchSummary: searchSummary, refresh:refreshIndexes };   
  window.AFK_DEX_API.areaDrops=areaDrops;

  
  var IT_TYPE = { wpn: '武器', arm: '防具', acc: '飾品', pot: '藥水', scroll: '卷軸', skillbk: '魔法書', misc: '道具', etc: '道具' };
  var IT_SLOT = { helm: '頭盔', armor: '盔甲', shin: '脛甲', tshirt: '內衣', boots: '長靴', gloves: '手套', shield: '盾牌', cloak: '斗篷', belt: '腰帶', ring: '戒指', amulet: '項鍊', ear: '耳環', ear1: '耳環', ear2: '耳環', pet: '寵物裝備', petwpn: '寵物武器', petarm: '寵物防具', doll: '娃娃', eye: '魔眼',
    rem_claw: '席琳遺骸', rem_eye: '席琳遺骸', rem_blood: '席琳遺骸', rem_flesh: '席琳遺骸', rem_heart: '席琳遺骸', rem_bone: '席琳遺骸', rem_fang: '席琳遺骸', rem_scale: '席琳遺骸' };
  function _baseInst(id) { return { id: id, uid: 0, cnt: 1, en: 0, bless: false, anc: false, attr: false, seteff: false, lock: false, junk: false }; }
  
  
  function withClassNames(html) {
    return String(html).replace(/<img\b[^>]*\bclass="[^"]*class-eq-icon[^"]*"[^>]*>/g, function (tag) {
      var m = tag.match(/\balt="([^"]*)"/);
      return (m && m[1]) ? tag + '<span class="m-dex-clsname">' + esc(m[1]) + '</span>' : tag;
    });
  }
  function itemDetailHTML(id, opts) {
    opts = opts || {};   
    var d = DB.items[id];
    if (!d) return '<div class="m-dex-hint">查無此物品資料。</div>';
    var icon = '';
    try { icon = (typeof getIconUrl === 'function') ? getIconUrl(d) : ''; } catch (e) {}
    var img = icon ? '<img class="m-dex-iimg" src="' + esc(icon) + '" alt="" onerror="this.style.display=\'none\'">' : '';
    var nameCls = d.legend ? ' c-legend' : '';
    var head = opts.noHead ? '' : ('<div class="m-dex-ihead">' + img + '<div class="m-dex-iname-big' + nameCls + '">' + esc(d.n) + '</div></div>');
    var handTxt = (d.type === 'wpn' && typeof isTwoHandedWpn === 'function') ? ('・' + (isTwoHandedWpn(d) ? '雙手' : '單手')) : '';   
    var typeLine = '<div style="color:#94a3b8;font-size:12px;margin:2px 0 4px;">' + esc(IT_TYPE[d.type] || d.type || '道具') + (d.slot ? '・' + esc(d.armguard ? '臂甲' : (IT_SLOT[d.slot] || d.slot)) : '') + handTxt + '</div>';
    
    
    var gameHTML = '';
    try { if (typeof buildItemDescHTML === 'function') gameHTML = buildItemDescHTML(_baseInst(id)); } catch (e) {}
    if (!gameHTML) gameHTML = d.d || '';
    var body = gameHTML ? '<div style="line-height:1.8;margin:4px 0;">' + withClassNames(gameHTML) + '</div>' : '';
    
    var spdLine = '';
    if (d.type === 'wpn') {
      var spd = (d.spd != null) ? d.spd : 1.0;
      spdLine = '<div style="line-height:1.8;margin:4px 0;"><span class="text-orange-300">攻擊速度: 每 ' + spd + ' 秒一次（數值越低攻擊越快）</span></div>';
    }
    var priceLine = d.p ? '<div class="m-dex-craft-mats" style="color:#cbd5e1;">賣店價：' + Math.floor(d.p * 0.3).toLocaleString() + ' 金幣</div>' : '';
    
    
    var bmLine = '';
    var bm = (window.AFK_BM && AFK_BM.itemInfo) ? AFK_BM.itemInfo(id) : null;
    if (bm && bm.max) bmLine = '<div class="m-dex-craft-mats" style="color:#cbd5e1;">黑市成交價：<b style="color:#fde047;">' + bm.min.toLocaleString() + ' ~ ' + bm.max.toLocaleString() + '</b> 金幣</div>';
    else if (bm && bm.deny === 'relic') bmLine = '<div class="m-dex-craft-mats" style="color:#94a3b8;">黑市成交價：遺物不能用金幣收購，要在黑市用龍鑽搜索</div>';
    else if (bm && bm.deny) bmLine = '<div class="m-dex-craft-mats" style="color:#94a3b8;">黑市成交價：不可指定收購</div>';
    
    var acq = '';
    var exAcq = itemAcquireOf(id);
    var tiers = boxTiersOf(id);
    if (exAcq && exAcq.short) acq += '<div class="m-dex-craft"><div class="m-dex-craft-h">🔑 取得方式</div><div class="m-dex-craft-mats">' + esc(exAcq.short) + '</div></div>';
    if (tiers && tiers.length) acq += '<div class="m-dex-craft"><div class="m-dex-craft-h">🎁 寶箱開出</div><div class="m-dex-craft-mats">開「' + tiers.map(esc).join('／') + '」隨機獲得（每開消耗 1 顆 龜裂之核）</div></div>';
    var ts2 = (exAcq && exAcq.short) ? null : trialSourceOf(id);
    if (ts2) acq += '<div class="m-dex-craft"><div class="m-dex-craft-h">🎓 試煉／兌換</div><div class="m-dex-craft-mats">' + esc(ts2) + '</div></div>';
    if (!(exAcq && exAcq.short) && !(tiers && tiers.length) && !ts2 && !hasFixedSource(id)) acq += '<div class="m-dex-craft"><div class="m-dex-craft-mats" style="color:#94a3b8;">取得方式：目前沒有固定取得途徑</div></div>';
    var _tc = trialClassOf(id);
    var trialLine = _tc ? '<div class="m-dex-craft" style="margin:4px 0;border-left:3px solid #b45309;padding-left:7px;"><div class="m-dex-craft-h">🔒 職業限定</div><div class="m-dex-craft-mats">只有 <b>' + _tc.join('／') + '</b> 擊殺對應怪物才會掉落（其他職業打同一隻怪不會掉）。</div></div>' : '';
    
    if (_dropBy === null) buildDropBy();
    
    
    var dl = _dropBy[id] || [];
    var dropList = '';
    if (dl.length) {
      dropList = '<div class="m-dex-craft"><div class="m-dex-craft-h">👹 誰會掉這件</div><table class="m-dex-drops">' +
        dl.slice(0, DROP_LIST_CAP).map(function (m) {
          return '<tr><td><span class="m-dexlink" data-dexq="' + esc(m.n) + '">' + esc(m.n) + '</span> <span class="m-dex-ik">Lv' + m.lv + '</span></td>' +
            '<td class="m-dex-pct">' + fmtPct(m.pct) + '%</td></tr>';
        }).join('') + '</table>' +
        (dl.length > DROP_LIST_CAP ? '<div class="m-dex-craft-mats" style="margin-top:4px;">…等 ' + dl.length + ' 種怪物</div>' : '') + '</div>';
    }
    var tail = dl.length ? '<button class="m-dex-pop-search" data-item="' + esc(d.n) + '">🔍 查有哪些怪會掉這件</button>' : '';
    return head + typeLine + trialLine + body + spdLine + priceLine + bmLine + craftInfoHTML(id) + craftUsesHTML(id) + shopInfoHTML(id) + acq + dropList + tail;
  }
  function openItemPop(id) {
    var pop = document.getElementById('m-dex-itempop'); if (!pop) return;
    var wasOpen = pop.classList.contains('open');
    document.getElementById('m-dex-itempop-body').innerHTML = itemDetailHTML(id);
    pop.classList.add('open');
    var c = document.getElementById('m-dex-itempop-card'); if (c) c.scrollTop = 0;
    if (!wasOpen && window.AFK_NAV) _hPop = AFK_NAV.push(_hidePop);   
  }
  function closeItemPop() { var h = _hPop; _hPop = null; if (h && window.AFK_NAV) AFK_NAV.pop(h); else _hidePop(); }

  
  
  
  
  var _hModal = null, _hPop = null;
  function _isPop() { var p = document.getElementById('m-dex-itempop'); return !!(p && p.classList.contains('open')); }
  function _isModalClosable() { var m = document.getElementById('m-dex-modal'); return !!(m && m.classList.contains('open') && !m.getAttribute('data-standalone')); }   
  function _hidePop() { var p = document.getElementById('m-dex-itempop'); if (p) p.classList.remove('open'); _hPop = null; }
  function _hideModal() { var m = document.getElementById('m-dex-modal'); if (m && !m.getAttribute('data-standalone')) m.classList.remove('open'); _hModal = null; }
  function _pushNav() { if (window.AFK_NAV) _hModal = AFK_NAV.push(_hideModal); }
  function userCloseTop() {   
    if (_isPop()) { var h = _hPop; _hPop = null; if (h && window.AFK_NAV) AFK_NAV.pop(h); else _hidePop(); return; }
    if (_isModalClosable()) { var m = _hModal; _hModal = null; if (m && window.AFK_NAV) AFK_NAV.pop(m); else _hideModal(); }
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && (_isPop() || _isModalClosable())) { e.preventDefault(); userCloseTop(); }
  });

  function cardHTML(h, mult, q) {
    var modeLabel = mult >= 7 ? '（席琳夢域鏡 ×7・裝備 50% 祝福）' : (mult >= 5 ? '（瘋狂的席琳世界 ×5）' : (mult > 1 ? '（席琳的世界 ×3）' : ''));
    var m = h.mob;
    var tags = '';
    if (m.boss) tags += '<span class="m-dex-tag tag-boss">BOSS</span>';
    if (m.hard) tags += '<span class="m-dex-tag tag-hard">硬皮</span>';
    var cEra = mobClassicEra(h); tags += classicTag(cEra);
    var cMode = (typeof mult === 'string' && mult.charAt(0) === 'c') ? Number(mult.slice(1)) : null;
    if (cMode !== null) mult = 1;
    var dmg = m.dmg ? (m.dmg[0] + '~' + m.dmg[1]) : '-';
    var gold = (m.goldMin != null) ? (fmt(m.goldMin) + '~' + fmt(m.goldMax)) : '-';
    var stats = '<div class="m-dex-stats">' +
      st('等級', m.lv) + st('屬性', ELE[m.e] || m.e || '無') + st('種族', m.race || '-') + (window.LineageMobTags ? st('標籤', window.LineageMobTags.names(m).join('、') || '-') : '') + st('行為', m.beh || '-') +
      st('HP', fmt(m.hp)) + st('攻擊', dmg) + st('命中', m.hit != null ? m.hit : '-') +
      st('AC', m.ac != null ? m.ac : '-') + st('魔防', m.mr != null ? m.mr : '-') +
      st('經驗', fmt(m.exp)) + st('金幣', gold) + '</div>';
    var mapNames = h.maps;
    if (cMode !== null && CL()) mapNames = (h.mapIds || []).filter(function (v) { var e = CL().mapEra(v); return e === null || (e >= 0 && e <= cMode); }).map(function (v) { return mapNameOf(v); }).filter(function (n, i, a) { return a.indexOf(n) === i; });   
    var mapsHTML = mapNames.length
      ? mapNames.map(function (nm) {
          var link = '<span class="m-dex-maplink" data-map="' + esc(nm) + '">' + hl(nm, q) + '</span>';
          var ent = hiddenEntryOf(nm) || castleEntryOf(nm);   
          return link + (ent ? '<span class="m-dex-hidden-entry">（' + esc(ent) + '）</span>' : '');
        }).join('、')
      : '—';
    var cl = CL(), dropList = h.drops;
    if (cMode !== null && cl) dropList = dropList.filter(function (d) { var e = cl.itemEra(d[0]); return e >= 0 && e <= cMode; });
    var dropsHTML = dropList.length
      ? '<table class="m-dex-drops"><tbody>' + dropList.map(function (d) {
          var pct = d[4] ? d[2] : d[2] * mult; if (pct > 100) pct = 100;
          var tag = d[3] ? ' <span class="m-dex-droptag">' + esc(d[3]) + '</span>' : '';
          if (d[4] && mult > 1) tag += ' <span class="m-dex-droptag">不吃倍率</span>';
          if (cl && cMode === null) { var ie = cl.itemEra(d[0]); if (ie < 0) tag += ' <span class="m-dex-droptag" style="color:#a8a29e">經典不掉</span>'; else if (ie === 1) tag += ' <span class="m-dex-droptag" style="color:#fcd34d">經典三部曲起</span>'; }
          
          var forced = (typeof trialForced100 === 'function') && trialForced100(d[0]);
          return '<tr>' +
            '<td><span class="m-dex-iname" data-id="' + esc(d[0]) + '" title="看詳情">' + hl(d[1], q) + '</span>' + tag + '</td>' +
            '<td class="m-dex-pct">' + (forced ? '接取後必掉' : fmtPct(pct) + '%') + '</td>' +
            '</tr>';
        }).join('') + '</tbody></table>'
      : '<div class="m-dex-nodrop">無專屬掉落表</div>';
    return '<div class="m-dex-card">' +
      '<div class="m-dex-name">' + hl(m.n, q) + ' ' + tags + '</div>' + stats +
      '<div class="m-dex-sub">出沒地圖</div><div class="m-dex-maps">' + mapsHTML + '</div>' +
      '<div class="m-dex-sub">掉落' + (cMode !== null ? '（經典模式・' + (cMode ? '黑妖三部曲' : '序章') + '：只列這個時代會掉的；機率與一般相同）' : modeLabel) + '</div>' + dropsHTML +
      '</div>';
  }

  
  function injectButton(menu) {
    if (document.getElementById('m-dex-open')) return;
    var row = document.createElement('div');
    row.className = 'm-dex-entry-row';
    var b = document.createElement('button');
    b.id = 'm-dex-open';
    b.type = 'button';
    b.className = 'btn text-xl py-4 bg-amber-700 hover:bg-amber-600 border-amber-500 m-dex-entry-main';
    b.textContent = '📖 怪物 / 掉落查詢';
    b.addEventListener('click', openModal);
    var nt = document.createElement('button');
    nt.id = 'm-dex-newtab';
    nt.type = 'button';
    nt.className = 'btn py-4 bg-amber-700 hover:bg-amber-600 border-amber-500 m-dex-entry-newtab';
    nt.textContent = '↗';
    nt.title = '在新分頁開啟掉落查詢';
    nt.setAttribute('aria-label', '在新分頁開啟掉落查詢');
    nt.addEventListener('click', function () { window.open(standaloneUrl(), '_blank'); });
    row.appendChild(b);
    row.appendChild(nt);
    menu.appendChild(row);
  }

  
  
  
  function injectAutoNav(btnId, label, onClick) {
    var panel = document.getElementById('tab-automation');   
    if (!panel) return;
    var row = document.getElementById('m-afk-navrow');
    if (!row) {
      row = document.createElement('div');
      row.id = 'm-afk-navrow';
      row.className = 'bg-slate-800 p-3 rounded-lg border border-slate-700';
      row.innerHTML = '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">🔌 外掛</div>' +
        '<div id="m-afk-navrow-btns" style="display:flex;gap:8px;"></div>';
      panel.appendChild(row);
    }
    if (document.getElementById(btnId)) return;
    var b = document.createElement('button');
    b.id = btnId; b.type = 'button';
    b.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500';
    b.style.flex = '1';
    b.textContent = label;
    b.addEventListener('click', onClick);
    row.querySelector('#m-afk-navrow-btns').appendChild(b);
  }

  
  
  
  
  var SPECIAL_BLOCKS = [
    { id: 'dropmult', title: '🔮 掉落倍率：席琳的世界 ×3、瘋狂的席琳世界 ×5、恩賜怪 ×10、席琳夢域鏡 ×7', keys: ['掉落倍率', '倍率', '席琳的世界', '瘋狂的席琳世界', '經典模式', '恩賜怪', '恩賜'], lines: [
      '<b>怪物卡上顯示的是「一般」掉落機率</b>，下列狀態會整體放大／縮小：',
      '<b>席琳的世界</b>：被席琳化的怪掉落機率 <b>×3</b>（<b>瘋狂的席琳世界</b> <b>×5</b>）；其中「恩賜怪」更高，<b>×10</b>',
      '<b>席琳夢域鏡</b>：所有怪都是恩賜狀態，掉落機率 <b>×7</b>，掉到的裝備 <b>50% 祝福</b>；額外掉落見下方「席琳夢域鏡的額外掉落」',
      '<b>經典模式</b>：掉落機率<b>與一般模式完全相同</b>，不打任何折',
      '<b>掉落種類下修</b>：一次擊殺擲中的種類只給 7 成（擲中 10 種給 7 種、3 種給 2 種），掉落表上本來就 100% 的必掉物品不算；所以實際拿到的比卡上的機率少一些',
      '<b>固定、不受倍率影響的例外</b>：怪物卡片（普／銀／金卡）、萬能藥（屬性藥）、黑魔石、銀礦石（各條另有標註）；其餘怪卡掉落都會被倍率放大／縮小',
      '<b>席琳結晶</b>比較特別：不吃「席琳的世界 ×3」與「恩賜怪 ×10」（機率直接由怪物等級決定），只吃「瘋狂 ×3」；經典模式與它無關（經典角色進不了席琳神殿）——詳見下方席琳結晶那條',
      '上方的「<b>掉落率模式</b>」下拉可把席琳倍率直接套到怪卡的掉落數字'
    ] },
    { id: 'panacea', title: '🧪 萬能藥（屬性藥）', keys: ['萬能藥', '屬性藥'], lines: [
      '條件：怪物等級 40 以上、且不是血盟',
      '一般怪 0.01%、頭目 1%，掉落時隨機給 力量／敏捷／體質／智力／精神／魅力 萬能藥之一',
      '夢幻之島的頭目不走這條，改走自己的一般掉落表（搜該頭目可看到固定掉的萬能藥）',
      '機率固定，<b>不受</b>「席琳的世界 ×3」影響'
    ] },
    { id: 'sherine', title: '🔮 席琳結晶（席琳的世界限定）', keys: ['席琳結晶'], lines: [
      '條件：開啟「席琳的世界」後，被席琳化的怪掉（血盟怪不掉；沒有等級下限）',
      '機率直接由<b>怪物等級</b>決定：<b>一般怪 ＝ 0.001% × 等級</b>、<b>頭目 ＝ 0.01% × 等級</b>',
      '例：Lv30 一般怪 0.03%、Lv60 一般怪 0.06%；Lv60 頭目 0.6%、Lv100 頭目 1%',
      '倍率：<b>不受</b>「席琳的世界 ×3」與「恩賜怪 ×10」影響；<b>瘋狂的席琳世界 ×3</b>',
      '<b>經典模式</b>：與結晶無關——經典角色進不了席琳神殿，開不了席琳的世界，也就不會掉結晶',
      '用途：席琳神殿的「<b>伊奧</b>」處，1 顆換 1 件指定部位的<b>席琳遺骸</b>（詞綴隨機）'
    ] },
    { id: 'remains', title: '🦴 席琳遺骸（套裝效果的唯一來源）', keys: ['席琳遺骸', '遺骸', '之爪', '之眼', '之血', '之肉', '之心', '之骨', '之牙', '之鱗', '伊奧', '菈克希絲'], lines: [
      '<b>怪物不會掉遺骸</b>，裝備上也不會再自己長出席琳套裝詞綴。取得只有一條路：',
      '<b>席琳神殿・伊奧</b>：<b>席琳結晶 ×1</b> 換 1 件指定部位的遺骸（8 部位任選），附帶的席琳套裝詞綴<b>隨機一種</b>（共 12 組）',
      '遺骸裝在「裝備」分頁最下面的專屬 8 格（之爪／之眼／之血／之肉／之心／之骨／之牙／之鱗），本身沒有任何數值、不佔負重、不能強化',
      '<b>同一組名</b>的遺骸湊滿 <b>2／3／5</b> 格 → 發動該席琳套裝的 2／3／5 件效果（效果內容見小百科「席琳」分頁）',
      '<b>一般裝備上的舊詞綴已不再計入套裝件數</b>（只是留著顯示），也沒辦法轉成遺骸'
    ] },
    { id: 'blessscroll', title: '✦ 賦予祝福卷軸（等級 40 以上頭目）', keys: ['賦予祝福', '祝福卷軸'], lines: [
      '條件：等級 40 以上頭目，夢幻之島、攻城區除外',
      '賦予武器祝福卷軸 0.1%、賦予盔甲祝福卷軸 0.1%、賦予飾品祝福卷軸 0.01%',
      '會受「席琳的世界 ×3」加成'
    ] },
    { id: 'castscroll', title: '📜 施法卷軸掉落時變祝福／詛咒', keys: ['施法卷軸', '詛咒'], lines: [
      '打怪掉到「對武器施法的卷軸」或「對盔甲施法的卷軸」時，<b>各有 1% 變成「祝福的」、1% 變成「詛咒的」</b>（兩者互斥）。',
      '「對飾品施法的卷軸」沒有這個隨機（要靠肯特城伊賽馬利或活動取得）。祝福的／詛咒的效果見小百科「強化」分頁。'
    ] },
    { id: 'fruit', title: '🐾 進化果實（寵物進化用）', keys: ['進化果實', '勝利果實'], lines: [
      '<b>不再由怪物掉落</b>：改由<b>亞丁的「諾斯」製作</b>——進化果實＝光明的鱗片 ×100＋綠寶石 ×20＋金幣 20000；勝利果實（進化黃金龍用）另有配方。',
      '進化玩法（一般型態 Lv30↑ 用果實進化）見小百科「帶寵物」分頁。'
    ] },
    { id: 'areadrop', title: '🌿 區域額外掉落（妖精森林周邊、眠龍洞穴 1~3 樓）', keys: ['米索莉', '精靈玉', '元素石'], lines: [
      '該區所有怪：精靈玉 20%；粗糙的米索莉塊／元素石 各 2%',
      '學會「世界樹的呼喚」則為 精靈玉 30%；粗糙的米索莉塊／元素石 各 3%',
      '會受「席琳的世界 ×3」加成'
    ] },
    { id: 'blackstone', title: '⛏ 黑魔石（黑暗妖精素材）', keys: ['黑魔石'], lines: [
      '沉默洞穴周邊：二級黑魔石 20%、三級黑魔石 10%（學「提煉魔石」提高為 30%／15%）',
      '其他野外／地監：需學「提煉魔石」才掉，二級黑魔石 1%、三級黑魔石 0.5%、四級黑魔石 0.1%',
      '機率固定，<b>不受</b>席琳世界 ×3 影響'
    ] },
    { id: 'silverore', title: '🪙 銀礦石（黑暗妖精製作材料）', keys: ['銀礦石'], lines: [
      '石頭高崙／鋼鐵高崙：100%',
      '侏儒／侏儒戰士／黑騎士／哈柏哥布林／蜥蜴人：各 50%'
    ] },
    { id: 'dragonegg', title: '🐉 幼龍蛋（四大龍掉落·孵龍寵／引來林德拜爾）', keys: ['幼龍蛋', '頑皮幼龍蛋', '淘氣幼龍蛋', '林德拜爾', '頑皮龍', '淘氣龍'], lines: [
      '打<b>四大龍</b>（安塔瑞斯／法利昂／巴拉卡斯／<b>林德拜爾</b>）時，各有 <b>10%</b> 掉「頑皮幼龍蛋」、另 <b>10%</b> 掉「淘氣幼龍蛋」（兩顆各自獨立判定、可重複取得、不吃經典掉率）',
      '蛋可<b>直接孵化</b>（寵物保管未滿時）：<b>頑皮幼龍蛋→頑皮龍</b>、<b>淘氣幼龍蛋→淘氣龍</b>；也可<b>存進倉庫</b>或賣掉',
      '身上<b>帶著任一種幼龍蛋</b>時，於<b>任何野外地圖</b>有<b>極微小機率</b>刷出隱藏 BOSS 風龍「林德拜爾」（Lv90）——場上沒有其他頭目時才出現、同時最多一隻；把蛋<b>全數收進倉庫或賣光</b>後即不再引來'
    ] },
    { id: 'pledgedrop', title: '🎁 攻城敵人／玩家 NPC 額外掉落（攜帶物）', keys: ['攜帶物', '白目玩家', '玩家NPC', '玩家 NPC'], lines: [
      '<b>攻城敵人</b>：擊殺時 <b>1%</b> 機率額外掉一件物品',
      '<b>玩家 NPC（看起來像其他玩家的人形怪）</b>：機率<b>依對方性向值</b>而定——−30000 以下 <b>10%</b>、−20000~ 9%、−10000~ 8%、0~−9999 <b>7%</b>、+1~9999 6%、+10000~ 5%、+20000~ 4%、+30000 以上 <b>3%</b>',
      '掉什麼：從幾乎所有可掉物依稀有度隨機抽（越稀有越難中、常見物權重加倍）',
      '抽到裝備一定帶強化：多在 +0～該裝備安定值；超出安定值的機率 +1 為 0.1%、+2 0.01%、+3 0.001%、+4 0.0001%。另 1% 帶「祝福的」',
      '⚠️ <b>攻城區內擊殺玩家 NPC 一律不掉</b>'
    ] },
    { id: 'npcrelic', title: '🏺 玩家 NPC 掉遺物（獨立判定）', keys: ['玩家NPC', '玩家 NPC', '白目玩家', '遺物'], lines: [
      '擊殺玩家 NPC 時另有一次<b>完全獨立</b>的判定：<b>0.001%</b> 機率掉落一件遺物',
      '<b>從全部遺物裡等機率抽</b>（不看稀有度、不限該怪專屬），持有<b>幸運暴走兔腳</b>時機率翻倍',
      '與上面的「攜帶物」互不排擠，可能同時中；<b>攻城區內不掉</b>。玩法詳見小百科「PVP／性向值」分頁'
    ] },
    { id: 'holyrelic', title: '🏛️ 聖地遺物（拉斯塔巴德傳說武器材料）', keys: ['聖地遺物', '聖地的遺物', '死亡騎士之印記'], lines: [
      '<b>取得①</b>：持有「死亡騎士之印記」時，在<b>拉斯塔巴德區域</b>擊敗<b>任何</b>怪物，<b>0.1%</b> 機率掉落（此條不在固定掉落表、只能搜「聖地遺物」）。',
      '<b>取得②</b>：<b>黑暗妖精聖地</b>的怪物（地獄奴隸／受詛咒的黑暗妖精鬥士·法師·騎士／食腐獸／特提斯／翼龍）固定 <b>0.5%</b> 掉（在一般掉落表內，直接搜怪名即可）。',
      '「死亡騎士之印記」哪來：格蘭肯神殿．長老之室的八位長老（長老．琪娜、長老．安迪斯、長老．巴塔斯、長老．巴洛斯、長老．巴陸德、長老．拉曼斯、長老．泰瑪斯、長老．艾迪爾）各 3% 掉落。印記只能持有一個，不能放進倉庫，可以賣給商人。',
      '用途：可羅蘭斯（沉默洞穴）製作拉斯塔巴德五件傳說武器（每件需聖地遺物 ×100）。'
    ] },
    { id: 'dreamhell', title: '🔥 席琳夢域鏡的額外掉落（昇華支配材料）', keys: ['席琳夢域鏡', '夢艷結晶', '地獄精華', '滅魔蔑視', '昇華支配', '失去光輝', '闇龍的抵抗者', '境滅亡域鑰匙'], lines: [
      '席琳夢域鏡中<b>經驗 ×10、金幣 ×3</b>；一般掉落機率 <b>×7</b>，裝備掉落 <b>50% 祝福</b>，席琳結晶 ×5',
      '每殺一隻 0.1% 掉<b>龍之鑽石</b>（一半是 1～499 隨機、一半是 500）',
      '<b>夢艷結晶</b>：一般怪 10%、頭目必掉 3 顆｜<b>地獄精華</b>：頭目必掉｜<b>滅魔蔑視水晶</b>：Lv80 以上頭目必掉一顆（四屬性隨機）｜<b>滅魔蔑視水晶碎片</b>：一般怪 1%（100 個合 1 顆）',
      '<b>白金卡全部收集滿</b>時：每殺一隻 0.05% 昇華支配強化石、0.1% 昇華支配碎片',
      '<b>失去光輝的○○碎片</b>：一般怪 1%（隨機一種）、頭目必掉 5 個；<b>闇龍的抵抗者意志傳承碎片</b>：一般怪 0.1%、頭目必掉 1 個',
      '四大龍副本任何怪：<b>境滅亡域鑰匙</b> 瘋狂的席琳世界 0.01%、席琳夢域鏡 1%',
      '以上都是條件觸發，<b>不列在各怪的掉落表</b>；搜材料名可看完整取得方式'
    ] },
    { id: 'soulstone', title: '🟣 靈魂石與手環材料（靈魂石訓練所）', keys: ['靈魂石', '靈魂石碎片', '深淵靈魂', '意志抵抗精華', '胤魂石', '手環', '扎爾', '赫菲', '失去光芒的'], lines: [
      '<b>靈魂石</b>：Lv60 以上一般怪 0.02%、頭目 5% 掉一顆隨機靈魂石；Lv60 以上一般怪 2% 掉<b>靈魂石碎片</b>（野外、地監、傲慢之塔；攻城、時空裂痕、暗夢星迴、世界王、多人討伐不掉）',
      '<b>失去光芒的傳說裝備</b>：打倒掉落表裡有傳說裝備的怪時，另外照那件的機率 ×5（最多 20%）掉；席琳神殿的<b>扎爾</b>收碎片或這些裝備換靈魂石',
      '用靈魂石進<b>靈魂石訓練所</b>單挑那隻頭目：掉落跟原本一樣，另外<b>必掉深淵靈魂</b>（頭目等級 ÷ 4，最少 5 個）、1% 掉<b>意志抵抗精華</b>',
      '<b>深淵靈魂</b> 1,000 個：在席琳神殿的<b>手環工匠 赫菲</b>換一個手環或一顆<b>胤魂石</b>；手環效果與升階見小百科「靈魂石」分頁',
      '以上都是條件觸發，<b>不列在各怪的掉落表</b>；經典模式沒有'
    ] },
    { id: 'mio', title: '🃏 密奧碎片（席琳夢域鏡）與聖紋（副本、靈魂石王）', keys: ['密奧', '密奧碎片', '密奧之卡', '塔羅', '聖紋'], lines: [
      '<b>密奧碎片</b>：席琳夢域鏡裡一般怪物 0.001%、頭目 0.1%，乘隊伍人數（最多 ×16）。10 個點亮一張密奧之卡、20 個升托特、30 個升馬賽（見小百科「密奧與聖紋」分頁）',
      '<b>聖紋</b>：副本裡的怪物、靈魂石訓練所叫出來的王、靈魂石名單上的王；每個字母 0.0005%～0.001%（越強越難掉），乘隊伍人數',
      '以上都是條件觸發，<b>不列在各怪的掉落表</b>；經典模式沒有'
    ] },
    { id: 'relic', title: '🏺 遺物（各怪專屬的極稀有裝備）', keys: ['遺物', 'relic', '遺物收集冊'], lines: [
      '<b>每隻怪物各有一件專屬遺物</b>，擊殺時 <b>0.0001%</b>（百萬分之一）機率掉落——搜怪物名，該怪的掉落表就會列出那件遺物',
      '機率<b>會吃掉落倍率</b>：席琳的世界 <b>×3</b>、瘋狂的席琳世界 <b>×5</b>、恩賜怪 <b>×10</b>',
      function () {
        var on = !window.AFK_TOGGLES || AFK_TOGGLES.enabled('relicplus');
        return on && window.__afkRelicPlus
          ? '遺物不使用一般強化卷軸。前往<b>燃柳村的哈瑪大師</b>強化：武器／防具最高 +15，飾品最高 +10；之後依條件進入<b>昇華支配</b>。+5、+10 與昇華階段的專屬效果，以物品說明為準。'
          : '遺物不使用一般強化卷軸；<b>遺物強化功能目前停用</b>。已持有的強化遺物與收藏仍會保留。';
      },
      function () {
        var on = !window.AFK_TOGGLES || AFK_TOGGLES.enabled('relicaffix');
        return on && typeof window.__afkRelicAffix === 'function'
          ? '首次取得的遺物維持基本版本；已收錄後<b>再次打到</b>時，<b>祝福</b>與<b>遠古系詞綴</b>各有 50% 機會，武器另有 50% 機會附上<b>屬性詞綴</b>，三者各自判定（兌換、抽獎拿到的不帶詞綴）。黑市買到的是基本版本。'
          : '<b>重複遺物詞綴功能目前停用</b>，新取得的遺物不會因此附上祝福、遠古系或屬性詞綴；已持有的詞綴保留。';
      },
      '<b>第二種取得途徑：潘朵拉黑市</b>——黑市換貨時偶爾會上架 +0 遺物，用血龍鑽購買；也可以在黑市「遺物自選」分頁用血龍鑽挑。玩法詳見小百科「遺物市場」分頁',
      '能給哪些職業用，以裝備卡上標示的職業為準',
      '取得任何遺物會登錄「<b>遺物收集冊</b>」（遊戲內「收藏」面板第 4 本；進度依一般／經典兩種模式各自一份、與倉庫同規則；只記錄進度、無全收集加成）',
      '自動賣出<b>預設保護遺物</b>不賣（可在自動賣出設定關閉；對單件設「永遠販賣」則照賣）'
    ] }
  ];
  var SPECIAL_KEYS = SPECIAL_BLOCKS.reduce(function (a, b) { return a.concat(b.keys); }, []);
  var SPECIAL_BY_ID = {}; SPECIAL_BLOCKS.forEach(function (b) { SPECIAL_BY_ID[b.id] = b; });
  function matchSpecialId(q) {
    if (!q) return null;
    
    for (var i = 0; i < SPECIAL_BLOCKS.length; i++) { var b = SPECIAL_BLOCKS[i]; for (var j = 0; j < b.keys.length; j++) { var k = b.keys[j].toLowerCase(); if (k.indexOf(q) >= 0 || q.indexOf(k) >= 0) return b.id; } }
    return null;
  }
  function matchesSpecial(q) { return matchSpecialId(q) !== null; }
  function specialPanelHTML() {
    var body = SPECIAL_BLOCKS.map(function (b) {
      return '<details class="m-dex-sp-item" data-spid="' + b.id + '"><summary class="m-dex-sp-h">' + b.title + '</summary>' +
        '<ul>' + b.lines.map(function (l) { return '<li>' + (typeof l === 'function' ? l() : l) + '</li>'; }).join('') + '</ul></details>';
    }).join('');
    return '<details id="m-dex-special">' +
      '<summary><span class="m-dex-sp-label">📋 全域特殊掉落規則（依條件觸發，不列在各怪掉落表內）</span></summary>' +
      '<div class="m-dex-sp-body">' + body + '</div>' +
      '</details>';
  }

  
  function buildModal() {
    if (document.getElementById('m-dex-modal')) return;
    var m = document.createElement('div');
    m.id = 'm-dex-modal';
    m.innerHTML =
      '<div id="m-dex-card-wrap">' +
        '<div id="m-dex-head">' +
          '<button id="m-dex-back" type="button" title="回到上一步" aria-label="回到上一步" style="display:none">◀</button>' +
          '<span id="m-dex-inwrap">' +
            '<input id="m-dex-input" type="text" placeholder="搜尋 怪物 / 地圖 / 掉落物 / 物品…" autocomplete="off">' +
            '<button id="m-dex-clear" type="button" title="清除" aria-label="清除">✕</button>' +
          '</span>' +
          '<button id="m-dex-close" type="button" title="關閉">✕</button>' +
        '</div>' +
        '<div id="m-dex-sherine-row"><label for="m-dex-mode">掉落率模式</label>' +
          '<select id="m-dex-mode"><option value="1">一般模式</option><option value="3">席琳的世界（×3）</option><option value="5">瘋狂的席琳世界（×5）</option><option value="7">席琳夢域鏡（×7）</option><option value="c0">⚔ 經典模式・序章</option><option value="c1">⚔ 經典模式・黑妖三部曲</option></select></div>' +
        '<div id="m-dex-results"><div class="m-dex-hint">輸入 怪物名 / 地圖 / 掉落物 開始搜尋；搜物品名可直接點看詳情</div></div>' +
        specialPanelHTML() +
      '</div>' +
      '<div id="m-dex-itempop"><div id="m-dex-itempop-card"><button id="m-dex-itempop-close" type="button" title="關閉" aria-label="關閉">✕</button><div id="m-dex-itempop-body"></div></div></div>';
    document.body.appendChild(m);
    document.getElementById('m-dex-input').addEventListener('input', debouncedSearch);
    document.getElementById('m-dex-mode').addEventListener('change', doSearch);
    document.getElementById('m-dex-close').addEventListener('click', function () { navStack = []; navBtn(); userCloseTop(); });
    document.getElementById('m-dex-back').addEventListener('click', navBack);
    document.getElementById('m-dex-clear').addEventListener('click', function () {
      var i = document.getElementById('m-dex-input');
      i.value = ''; doSearch(); i.focus();
    });
    
    document.getElementById('m-dex-results').addEventListener('click', function (e) {
      if (!e.target.closest) return;
      var iname = e.target.closest('.m-dex-iname');
      if (iname) { openItemPop(iname.getAttribute('data-id')); return; }   
      var link = e.target.closest('.m-dex-maplink');   
      if (!link) return;
      var i = document.getElementById('m-dex-input');
      i.value = link.getAttribute('data-map') || '';
      doSearch();
      var r = document.getElementById('m-dex-results'); if (r) r.scrollTop = 0;
    });
    m.addEventListener('click', function (e) { if (e.target === m) userCloseTop(); });   
    document.getElementById('m-dex-itempop-close').addEventListener('click', userCloseTop);
    document.getElementById('m-dex-itempop').addEventListener('click', function (e) { if (e.target.id === 'm-dex-itempop') userCloseTop(); });   
    
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.m-dex-pop-search,[data-dexq]') : null;
      if (!b) return;
      navPush();
      gotoDex({ q: b.getAttribute('data-dexq') || b.getAttribute('data-item') || '' });
    });
    
    document.addEventListener('click', function (e) {
      var w = e.target.closest ? e.target.closest('.m-dex-wikihit') : null;
      if (!w || !window.AFK_WIKI_API || !AFK_WIKI_API.goto) return;
      AFK_WIKI_API.goto({ q: w.getAttribute('data-q') || '' });
    });
  }
  
  
  
  var _dataSig = '';
  function dataSig() {
    var n = 0; try { for (var k in MOB_DROPS) n += (MOB_DROPS[k] || []).length; } catch (e) {}
    var x = _xr(); return Object.keys(DB.mobs).length + '/' + Object.keys(DB.items).length + '/' + n + '/' + ((x && x.rev) || 0);
  }
  function ensureFresh() { var s = dataSig(); if (s !== _dataSig) { var first = !_dataSig; _dataSig = s; if (!first) refreshIndexes(); } }
  function openModal(adopt) {
    var m = document.getElementById('m-dex-modal'); if (!m) return;
    if (!_navLink) navStack = []; _navLink = false; navBtn();   
    try { ensureFresh(); } catch (e) {}
    
    var oldRules = document.getElementById('m-dex-special');
    if (oldRules) {
      var wasExpanded = oldRules.open;
      var expanded = Array.prototype.map.call(oldRules.querySelectorAll('details[open][data-spid]'), function (d) { return d.getAttribute('data-spid'); });
      oldRules.outerHTML = specialPanelHTML();
      var newRules = document.getElementById('m-dex-special'); newRules.open = wasExpanded;
      expanded.forEach(function (id) { var d = newRules.querySelector('[data-spid="' + id + '"]'); if (d) d.open = true; });
    }
    var wasOpen = m.classList.contains('open');
    m.classList.add('open');
    var i = document.getElementById('m-dex-input'); if (i) i.focus();
    try { if (window.AFK_WIKI_API && AFK_WIKI_API.warmSearch) setTimeout(AFK_WIKI_API.warmSearch, 300); } catch (e) {}   
    if (wasOpen || m.getAttribute('data-standalone')) return;
    if (adopt === true && window.AFK_NAV) _hModal = AFK_NAV.claim(_hideModal);
    if (!_hModal) _pushNav();
  }
  function closeModal() { if (_isModalClosable()) userCloseTop(); }   

  
  function injectCSS() {
    if (document.getElementById('m-dex-style')) return;
    var css = [
      '#main-menu .m-dex-entry-row{display:flex;gap:8px;align-items:stretch;justify-content:center;width:100%;max-width:18rem;margin:0 auto;}',    
      '#main-menu .m-dex-entry-row > button{width:auto !important;max-width:none !important;}',
      '#main-menu .m-dex-entry-main{flex:1 1 auto;}',
      '#main-menu .m-dex-entry-newtab{flex:0 0 auto;font-size:1.4rem;line-height:1;padding-left:16px;padding-right:16px;}',
      '#m-standalone-nav{position:fixed;top:var(--orig-bar-h,0px);left:0;right:0;height:46px;z-index:1001;display:flex;align-items:center;gap:6px;padding:0 10px;background:#0b1220;border-bottom:1px solid #334155;font-family:system-ui,"Segoe UI",sans-serif;}',
      '#m-standalone-nav a{color:#cbd5e1;text-decoration:none;font-size:14px;font-weight:bold;padding:7px 12px;border-radius:8px;border:1px solid transparent;white-space:nowrap;}',
      '#m-standalone-nav a:hover{background:#1e293b;}',
      '#m-standalone-nav a.on{background:#1e293b;color:#fcd34d;border-color:#475569;}',
      '#m-dex-modal{display:none;position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:1000;background:rgba(2,6,23,0.82);align-items:flex-start;justify-content:center;padding:20px 10px;}',
      '#m-dex-modal.open{display:flex;}',
      '#m-dex-modal[data-standalone]{padding-top:58px;}',
      '#m-dex-card-wrap{width:min(680px,96vw);max-height:calc((100vh - var(--orig-bar-h,0px)) * .92);max-height:calc(100dvh - var(--orig-bar-h,0px) - 40px);display:flex;flex-direction:column;background:#0f172a;border:1px solid #334155;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.6);overflow:hidden;font-family:system-ui,"Segoe UI",sans-serif;}',
      '#m-dex-modal[data-standalone] #m-dex-card-wrap{max-height:calc(100dvh - var(--orig-bar-h,0px) - 78px);}',    
      '#m-dex-modal[data-standalone] #m-dex-itempop{top:58px;}',    
      '#m-dex-modal[data-standalone] #m-dex-itempop-card{max-height:calc(100dvh - var(--orig-bar-h,0px) - 110px);}',
      '#m-dex-head{display:flex;gap:8px;padding:12px;border-bottom:1px solid #1e293b;flex:0 0 auto;}',
      '#m-dex-inwrap{position:relative;flex:1 1 auto;min-width:0;display:flex;}',
      '#m-dex-input{flex:1 1 auto;min-width:0;background:#1e293b;border:1px solid #334155;color:#e2e8f0;border-radius:8px;padding:10px 40px 10px 12px;font-size:16px;outline:none;font-family:inherit;}',    
      '#m-dex-input:focus{border-color:#eab308;}',
      '#m-dex-clear{display:none;position:absolute;right:6px;top:50%;transform:translateY(-50%);width:26px;height:26px;border:none;background:#475569;color:#e2e8f0;border-radius:50%;font-size:12px;line-height:1;cursor:pointer;padding:0;}',
      '#m-dex-clear.show{display:block;}',
      '#m-dex-clear:active{background:#64748b;}',
      '#m-dex-back{flex:0 0 auto;width:42px;border:1px solid #0e7490;background:#164e63;color:#e0f2fe;border-radius:8px;font-size:16px;cursor:pointer;font-family:inherit;}',
      '#m-dex-close{flex:0 0 auto;width:42px;border:1px solid #334155;background:#1e293b;color:#e2e8f0;border-radius:8px;font-size:16px;cursor:pointer;font-family:inherit;}',
      '#m-dex-close:active{background:#334155;}',
      '#m-dex-sherine-row{display:flex;align-items:center;gap:8px;padding:9px 14px;color:#cbd5e1;font-size:14px;border-bottom:1px solid #1e293b;flex:0 0 auto;}',
      '#m-dex-sherine-row label{flex:0 0 auto;}',
      '#m-dex-mode{background:#1e293b;border:1px solid #334155;color:#e2e8f0;border-radius:6px;padding:4px 8px;font-size:14px;font-family:inherit;outline:none;cursor:pointer;}',
      '#m-dex-mode option{background:#1e293b;color:#e2e8f0;}',
      '#m-dex-results{flex:1 1 auto;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px;}',
      '.m-dex-hint{color:#94a3b8;text-align:center;padding:22px 8px;font-size:14px;line-height:1.6;}',
      '.m-dex-card{background:#111c30;border:1px solid #334155;border-radius:10px;padding:12px;}',
      '#m-dex-results>.m-dex-card{content-visibility:auto;contain-intrinsic-size:auto 260px;}',   
      '.m-dex-name{font-size:16px;font-weight:bold;color:#fff;margin-bottom:8px;}',
      '.m-dex-hl{background:#fde047;color:#1e293b;border-radius:3px;padding:0 2px;font-weight:bold;}',
      '.m-dex-tag{font-size:11px;font-weight:bold;padding:1px 6px;border-radius:6px;margin-left:6px;vertical-align:middle;}',
      '.tag-boss{background:#7f1d1d;color:#fecaca;}',
      '.tag-hard{background:#1e3a5f;color:#bfdbfe;}',
      '.m-dex-stats{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:13px;color:#cbd5e1;margin-bottom:6px;}',
      '.m-dex-stat b{color:#94a3b8;font-weight:normal;margin-right:2px;}',
      '.m-dex-sub{font-size:12px;color:#fcd34d;font-weight:bold;margin:8px 0 3px;}',
      '.m-dex-maps{font-size:13px;color:#e2e8f0;line-height:1.6;}',
      '.m-dex-droptag{font-size:11px;color:#fca5a5;background:#3b1d2a;border:1px solid #7f3a4a;border-radius:4px;padding:0 5px;margin-left:2px;white-space:nowrap;}',
      '.m-dex-maplink{color:#7dd3fc;text-decoration:underline;cursor:pointer;}',
      '.m-dex-hidden-entry{color:#94a3b8;font-size:11px;}',   
      '.m-dex-maplink:active{color:#38bdf8;}',
       
      '.m-dex-iname{color:#7dd3fc;text-decoration:underline;cursor:pointer;}',
      '.m-dex-iname:active{color:#38bdf8;}',
      '.m-dex-imatch-h{color:#fcd34d;font-weight:bold;font-size:13.5px;margin-bottom:6px;}',
      '.m-dex-wikihit{color:#cbd5e1;font-size:13.5px;padding:5px 6px;border-radius:6px;cursor:pointer;}',
      '.m-dex-wikihit:hover{background:#1e293b;color:#fcd34d;}',
      '.m-dex-imatch{font-size:13.5px;line-height:1.9;color:#64748b;}',
      '#m-dex-itempop{display:none;position:absolute;inset:0;z-index:1002;background:rgba(2,6,23,.66);align-items:center;justify-content:center;padding:24px 14px;}',
      '#m-dex-itempop.open{display:flex;}',
      '#m-dex-itempop-card{position:relative;width:min(420px,94vw);max-height:calc((100vh - var(--orig-bar-h,0px)) * .84);overflow-y:auto;background:#0f172a;border:1px solid #475569;border-radius:12px;padding:16px;box-shadow:0 16px 50px rgba(0,0,0,.6);}',
      '#m-dex-itempop-close{position:absolute;top:8px;right:8px;width:30px;height:30px;border:1px solid #334155;background:#1e293b;color:#e2e8f0;border-radius:8px;cursor:pointer;font-size:14px;line-height:1;}',
      '#m-dex-itempop-close:active{background:#334155;}',
      '.m-dex-ihead{display:flex;align-items:center;gap:12px;margin-bottom:10px;padding-right:34px;}',
      '.m-dex-iimg{width:56px;height:56px;object-fit:contain;background:#1e293b;border:1px solid #334155;border-radius:8px;flex:0 0 auto;}',
      '.m-dex-iname-big{font-size:17px;font-weight:bold;color:#fff;}',
      '.m-dex-itable{width:100%;border-collapse:collapse;font-size:13px;margin-bottom:8px;}',
      '.m-dex-itable td{padding:4px 6px;border-bottom:1px solid #1e293b;color:#e2e8f0;vertical-align:top;}',
      '.m-dex-ik{color:#94a3b8;white-space:nowrap;width:1%;}',
      '.m-dex-idesc{font-size:12.5px;color:#cbd5e1;line-height:1.6;background:#111c30;border:1px solid #1e293b;border-radius:8px;padding:9px 11px;}',
      '.m-dex-craft{margin-top:10px;background:#111c30;border:1px solid #1e293b;border-radius:8px;padding:9px 11px;font-size:12.5px;line-height:1.55;}',
      '.m-dex-craft-h{color:#fcd34d;font-weight:bold;margin-bottom:3px;}',
      '.m-dex-craft-where{color:#e2e8f0;}',
      '.m-dex-craft-mats{color:#94a3b8;}',
      '.m-dex-pop-search{margin-top:12px;width:100%;border:1px solid #334155;background:#1e293b;color:#7dd3fc;border-radius:8px;padding:11px;font-size:13.5px;font-weight:bold;cursor:pointer;font-family:inherit;}',
      '.m-dex-pop-search:active{background:#334155;}',
      '.m-dexlink{color:#7dd3fc;cursor:pointer;border-bottom:1px dotted #38bdf8;}',   
      '.m-dexlink:active{color:#bae6fd;}',
      '.m-dex-nodrop{font-size:13px;color:#64748b;}',
      '.m-dex-drops{width:100%;border-collapse:collapse;font-size:13px;}',
      '.m-dex-drops td{padding:3px 4px;border-bottom:1px solid #1e293b;color:#e2e8f0;}',
      '.m-dex-pct{text-align:right;color:#fcd34d;white-space:nowrap;width:1%;}',
      '.m-dex-clsname{font-size:11.5px;color:#cbd5e1;margin:0 7px 0 2px;vertical-align:middle;}',   
      '#m-dex-special{flex:0 0 auto;border-top:1px solid #1e293b;}',
      '#m-dex-special > summary{padding:10px 14px;color:#fcd34d;font-size:12.5px;font-weight:bold;cursor:pointer;list-style:none;user-select:none;}',
      '.m-dex-sp-label{text-decoration:underline;}',    
      '#m-dex-special > summary::-webkit-details-marker{display:none;}',
      '#m-dex-special > summary::before{content:"▸ ";color:#94a3b8;}',
      '#m-dex-special[open] > summary::before{content:"▾ ";}',
      '#m-dex-special > summary:hover{color:#fde047;}',
      '.m-dex-sp-body{max-height:42vh;overflow-y:auto;padding:6px 12px 12px;}',
      '.m-dex-sp-item{margin-top:6px;border:1px solid #1e293b;border-radius:7px;background:#0f1a2e;overflow:hidden;}',
      '.m-dex-sp-item > summary.m-dex-sp-h{font-size:13px;font-weight:bold;color:#e2e8f0;padding:7px 10px;cursor:pointer;list-style:none;user-select:none;}',
      '.m-dex-sp-item > summary::-webkit-details-marker{display:none;}',
      '.m-dex-sp-item > summary.m-dex-sp-h::before{content:"▸ ";color:#64748b;}',
      '.m-dex-sp-item[open] > summary.m-dex-sp-h::before{content:"▾ ";}',
      '.m-dex-sp-item > summary.m-dex-sp-h:hover{color:#fde047;}',
      '.m-dex-sp-item.m-dex-sp-hit{border-color:#fcd34d;box-shadow:0 0 0 1px rgba(252,211,77,.35);}',
      '.m-dex-sp-item ul{margin:0;padding:0 12px 9px 28px;list-style:disc;}',
      '.m-dex-sp-item li{font-size:12px;color:#94a3b8;line-height:1.55;margin:1px 0;}',
      '.m-dex-sp-item b{color:#cbd5e1;}'
    ].join('\n');
    var s = document.createElement('style');
    s.id = 'm-dex-style';
    s.textContent = css;
    document.head.appendChild(s);
  }
})();

}catch(e){try{console.error("[pack] afk-dex.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'illufix', name: '幻術士修補（疼痛的歡愉、立方：燃燒、立方：和諧、粉碎能量）', group: '遊戲玩法',
    desc: '疼痛的歡愉：受到傷害 −50%、反彈 100%（夢域鏡反彈減傷後的傷害），並掛蝕刻印記；立方：燃燒：每 2 秒 5～50 火傷、掛灼熱印記，每次燃燒以打得最重的一隻傷害 2 倍補血、回 1 MP；立方：和諧：每次觸發全隊回 MP 5 → 15；粉碎能量：打破目標的魔法免疫' });
  if (T && !T.enabled('illufix')) return;
  if (typeof DB === 'undefined' || !DB.skills) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var tk = function () { return (typeof state !== 'undefined' && state) ? Number(state.ticks) || 0 : 0; };
  var dream = function () { var p = P(); return !!(p && p.sherineDream && p.sherineMad); };
  var markOn = function (m, key) { if (m && m.curHp > 0) m[key] = Math.max(Number(m[key]) || 0, tk() + 100); };

  
  var pain = function (ent) { return !!(ent && ent.buffs && ent.buffs.sk_illu_pain > 0); };
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent) { return pain(ent) ? 0.5 : 1; });
  W.__afkPainRf = function (ent, taken, mob) {
    markOn(mob, '_afkExpose');   
    return dream() ? taken : taken * 2;
  };

  
  var harmony = DB.skills.sk_illu_cube_harmony;
  if (harmony && harmony.cube && harmony.cube.kind === 'dmgmp') harmony.cube.val = 15;
  W.__afkClassTweak = { harmonyMp: harmony && harmony.cube ? harmony.cube.val : null };   

  
  var breakMagic = function (t, who) {
    var w = t && t._reflectWall, tk2 = (typeof state !== 'undefined' && state) ? state.ticks : 0;
    if (!w || !w.block || w.kind !== 'magic' || tk2 > (w.until || 0)) return false;
    t._reflectWall = null;
    try { if (typeof logCombat === 'function') logCombat('<span class="text-fuchsia-300 font-bold">【粉碎能量】</span>' + who + '粉碎了 ' + (t.n || '目標') + ' 的魔法免疫。', 'magic'); if (typeof renderMobs === 'function') renderMobs(); } catch (e) {}
    return true;
  };
  var curTarget = function () { try { return typeof getTarget === 'function' ? getTarget() : null; } catch (e) { return null; } };
  if (typeof W.castSkill === 'function') {
    var oCastC = W.castSkill;
    W.castSkill = function (skId) {
      if (skId !== 'sk_illu_crush') return oCastC.apply(this, arguments);
      var t = curTarget(), r = oCastC.apply(this, arguments);
      if (r) breakMagic(t, '你');
      return r;
    };
  }
  if (typeof W.allyCastCrush === 'function') {
    var oAllyC = W.allyCastCrush;
    W.allyCastCrush = function (ally, s) {
      var isCrush = s && (s === DB.skills.sk_illu_crush || s.n === '粉碎能量');
      var t = isCrush ? curTarget() : null, r = oAllyC.apply(this, arguments);
      if (isCrush && r) breakMagic(t, '協力·' + ((ally && ally._allyName) || '傭兵'));
      return r;
    };
  }
  W.__afkCrushBreak = breakMagic;
  try { var cr = DB.skills.sk_illu_crush; if (cr && cr.d && cr.d.indexOf('魔法免疫') < 0) cr.d += '命中時打破目標的魔法免疫。'; } catch (e) {}

  
  var sk = DB.skills.sk_illu_cube_burn, DICE = [5, 10];
  if (sk && sk.cube) { sk.cube.iv = 20; sk.cube.dice = DICE; }
  var pending = null;
  if (typeof W.summonElementDamage === 'function') {
    var oSed = W.summonElementDamage;
    W.summonElementDamage = function (dice, ele, target) { if (dice === DICE) pending = target; return oSed.apply(this, arguments); };
  }
  var burnBatch = new WeakMap();
  var afterBurn = function (actor, target, v) {
    markOn(target, '_afkScorch');   
    var p = P(); if (!actor || !(v > 0)) return;
    
    var t = (typeof state !== 'undefined' && state && state.ticks) || 0, b = burnBatch.get(actor);
    if (!b || b.t !== t) { b = { t: t, best: 0, mp: false }; burnBatch.set(actor, b); }
    var add = Math.max(0, v - b.best) * 2, mp = b.mp ? 0 : 1; b.best = Math.max(b.best, v); b.mp = true;
    if (!(add > 0) && !mp) return;
    if (actor === p) { p.hp = Math.min(p.mhp || p.hp, (p.hp || 0) + add); p.mp = Math.min(p.mmp || p.mp, (p.mp || 0) + mp); }
    else if (!actor._downed) { actor.curHp = Math.min(actor.mhp || actor.curHp, (actor.curHp || 0) + add); if (actor.mmp != null) actor.mp = Math.min(actor.mmp, (actor.mp || 0) + mp); }
  };
  var hooked = false;
  var hook = function () {
    var C = W.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function') return; hooked = true;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var v = o.apply(this, arguments);
      try { if (pending && target === pending && opt && opt.kind === 'dot') { pending = null; afterBurn(actor, target, v); } } catch (e) {}
      return v;
    };
  };
  hook(); W.addEventListener('load', hook);

  
  W.__afkIlluFix = { pain: pain, painRf: W.__afkPainRf, burnDice: DICE, burnIv: 20, afterBurn: afterBurn, harmonyMp: W.__afkClassTweak.harmonyMp };
})();

}catch(e){try{console.error("[pack] afk-illufix.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
