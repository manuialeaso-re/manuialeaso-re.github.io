 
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
        { id: 'center', label: '\u2694\ufe0f \u6230\u9b25' },
        { id: 'left', label: '\ud83d\udc65 \u968a\u4f0d' },
        { id: 'right', label: '\ud83c\udf92 \u80cc\u5305' },
        { id: 'log', label: '\ud83d\udcdc \u65e5\u8a8c' },
        { id: 'logout', label: '\ud83d\udeaa \u767b\u51fa' }   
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
            sheet.innerHTML = '<div id="m-log-hd"><span id="m-log-title">\ud83d\udcdc \u6230\u9b25\uff0f\u7cfb\u7d71\u65e5\u8a8c</span><span style="display:flex;align-items:center;"><button type="button" class="m-log-sw">\u21c6 \u5207\u63db</button><button type="button" id="m-log-close">\u2715 \u95dc\u9589</button></span></div><div id="m-log-body"></div>';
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
        t.textContent = document.body.classList.contains('mlog-sys') ? '\ud83c\udf10 \u4e16\u754c\u983b\u9053' : '\ud83d\udcdc \u6230\u9b25\uff0f\u7cfb\u7d71\u65e5\u8a8c';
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
        if (!saved) alert('\u9032\u5ea6\u5c1a\u672a\u6210\u529f\u4fdd\u5b58\uff0c\u5df2\u505c\u6b62\u767b\u51fa\u6216\u5207\u63db\u89d2\u8272\u3002\u8acb\u4fdd\u7559\u76ee\u524d\u756b\u9762\uff0c\u5148\u6aa2\u67e5\u5b58\u6a94\u8207\u4fee\u5fa9\u3002');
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
        try { if (typeof currentRoleIsMercenary === 'function' && currentRoleIsMercenary()) why = '\u9019\u96bb\u89d2\u8272\u76ee\u524d\u53d7\u50f1\u70ba\u5176\u4ed6\u89d2\u8272\u7684\u50ad\u5175\uff0c\u767b\u51fa\u5f8c<b>\u4e0d\u6703</b>\u96e2\u7dda\u639b\u6a5f\u3002'; } catch (e) {}
        try { if (!why && typeof mapState !== 'undefined' && String(mapState.current || '').indexOf('town_') === 0) why = '\u76ee\u524d\u4eba\u5728\u6751\u838a\uff08\u5b89\u5168\u5340\uff09\uff0c\u767b\u51fa\u5f8c<b>\u4e0d\u6703</b>\u6709\u96e2\u7dda\u6536\u76ca\uff1b\u8981\u96e2\u7dda\u639b\u6a5f\u8acb\u5148\u5230\u72e9\u7375\u5730\u5716\u3002'; } catch (e) {}
        return '\u56de\u9996\u9801\u524d\u6703<b>\u81ea\u52d5\u5e6b\u4f60\u5b58\u6a94</b>\uff0c\u9032\u5ea6\u4e0d\u6703\u907a\u5931\u3002<br>' + (why || '\u767b\u51fa\u5f8c\u6703\u958b\u59cb\u96e2\u7dda\u639b\u6a5f\uff08\u4e0a\u9650 ' + cap + ' \u5c0f\u6642\uff09\u3002') + '<br>\u78ba\u5b9a\u56de\u9996\u9801\uff1f';
    }
    function buildLogoutModal() {
        var m = document.createElement('div');
        m.id = 'm-logout-modal';
        m.innerHTML =
            '<div id="m-logout-card">' +
            '<div id="m-logout-roster-t">\u5207\u63db\u89d2\u8272</div>' +
            '<div id="m-logout-slots"></div>' +
            '<hr id="m-logout-hr">' +
            '<div id="m-logout-msg">\u56de\u9996\u9801\u524d\u6703<b>\u81ea\u52d5\u5e6b\u4f60\u5b58\u6a94</b>\uff0c\u9032\u5ea6\u4e0d\u6703\u907a\u5931\u3002<br>\u767b\u51fa\u5f8c\u6703\u958b\u59cb\u96e2\u7dda\u639b\u6a5f\uff08\u4e0a\u9650 ' + ((window.__afk && window.__afk.capHours) || 48) + ' \u5c0f\u6642\uff09\u3002<br>\u78ba\u5b9a\u56de\u9996\u9801\uff1f</div>' +
            '<div id="m-logout-btns"><button id="m-logout-cancel" type="button">\u53d6\u6d88</button><button id="m-logout-ok" type="button">\u78ba\u5b9a\u56de\u9996\u9801</button></div>' +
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
        o.querySelector('#m-logout-overlay-txt').textContent = msg || '\u5df2\u81ea\u52d5\u5b58\u6a94\uff0c\u6b63\u5728\u56de\u9996\u9801\u2026';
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
            nm = esc(sum.name || sum.cls || ('\u5b58\u6a94 ' + n));
            if (String(n) !== cur) others++;
            html += '<div class="m-logout-slot"><span class="m-logout-slot-n" title="' + nm + '">' + nm + '</span>' +
                (String(n) === cur ? '<span class="m-logout-slot-cur">\u76ee\u524d</span>'
                    : (busy ? '' : '<button type="button" class="m-logout-slot-go" data-slot="' + n + '">\u5207\u63db</button>')) + '</div>';
        }
        showRoster(others > 0, box, t, hr);   
        if (!others) { box.innerHTML = ''; return; }
        if (t) t.textContent = busy ? '\u5207\u63db\u89d2\u8272\uff08\u96e2\u7dda\u7d50\u7b97\u4e2d\uff0c\u7d50\u675f\u5f8c\u624d\u80fd\u5207\u63db\uff09' : '\u5207\u63db\u89d2\u8272';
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
        showLogoutOverlay('\u5df2\u81ea\u52d5\u5b58\u6a94\uff0c\u6b63\u5728\u5207\u63db\u89d2\u8272\u2026');   
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                
                
                try { if (window.__afk && window.__afk.stamp) window.__afk.stamp(); } catch (e) {}
                
                
                var left = false;
                try { left = (typeof returnToCharacterSelect === 'function') && returnToCharacterSelect(); } catch (e) {}
                if (!left) { hideLogoutOverlay(); alert('\u89d2\u8272\u5207\u63db\u5c1a\u672a\u5b8c\u6210\uff0c\u5df2\u4fdd\u7559\u76ee\u524d\u89d2\u8272\u3002\u8acb\u5148\u6aa2\u67e5\u5b58\u6a94\u8207\u4fee\u5fa9\u3002'); return; }
                try { currentSlot = n; window.loadGame(); } catch (e) { try { console.warn('[AFK-mobile] \u63db\u89d2\u8f09\u5165\u5931\u6557', e); } catch (e2) {} }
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

    try { console.log('[AFK-mobile] hooks OK \u2014 \u624b\u6a5f\u8584\u6bbc\uff08\u6a6b\u5e45\u8b93\u4f4d·\u7248\u9762\u7528\u4e0a\u6e38\u539f\u7248\uff09\u3002'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-mobile.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'uiscale', name: '\u756b\u9762\u8abf\u6574\uff08\u7e2e\u653e\u8207\u6846\u5927\u5c0f\uff0c\u96fb\u8166\u7248\uff09', group: '\u904a\u6232\u4ecb\u9762', def: true,
    desc: '\u904a\u6232\u756b\u9762\u6574\u9ad4\u7e2e\u653e\uff08\u4f9d\u8996\u7a97\u5927\u5c0f\u81ea\u52d5\uff0c\u4e5f\u53ef\u624b\u52d5 60%\uff5e100%\uff09\uff0c\u5de6\u53f3\u6b04\u3001\u5730\u5716\uff0f\u65e5\u8a8c\u3001\u6230\u9b25\u65e5\u8a8c\uff0f\u4e16\u754c\u983b\u9053\u90fd\u80fd\u62d6\u66f3\u8abf\u6574\u5927\u5c0f\uff1b\u9078\u89d2\u756b\u9762\u4e0d\u53d7\u5f71\u97ff\uff1b\u624b\u6a5f\u7248\u4e0d\u5957\u7528\u3002\u8a2d\u5b9a\u53ea\u5b58\u5728\u9019\u53f0\u88dd\u7f6e' });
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
    var b = $('afk-ui-btn'); if (b) { b.textContent = '\ud83d\udda5 ' + (cfg.auto ? '\u81ea\u52d5 ' : '') + Math.round(cfg.scale * 100) + '%'; b.style.display = on && inGame() ? '' : 'none'; }
    if (!on) { var p = $('afk-ui-pop'); if (p) p.remove(); }
    try { W.dispatchEvent(new Event('resize')); } catch (e) {}
  };
  
  var SPEC = {
    left: { axis: 'x', sign: 1, min: WMIN, max: WMAX, label: '\u8abf\u6574\u5de6\u6b04\u5bec\u5ea6' },
    right: { axis: 'x', sign: -1, min: WMIN, max: WMAX, label: '\u8abf\u6574\u53f3\u6b04\u5bec\u5ea6' },
    log: { axis: 'y', sign: -1, min: HMIN, max: HMAX, label: '\u8abf\u6574\u5730\u5716\u8207\u65e5\u8a8c\u7684\u9ad8\u5ea6' },
    split: { axis: 'x', sign: 1, min: SMIN, max: SMAX, label: '\u8abf\u6574\u6230\u9b25\u65e5\u8a8c\u8207\u4e16\u754c\u983b\u9053\u7684\u5bec\u5ea6', pct: true }
  };
  var gutter = function (key) {
    var sp = SPEC[key], g = document.createElement('div');
    g.className = 'afk-ui-gutter' + (sp.axis === 'y' ? ' h' : ''); g.tabIndex = 0; g.dataset.side = key;
    g.setAttribute('role', 'separator'); g.setAttribute('aria-orientation', sp.axis === 'y' ? 'horizontal' : 'vertical'); g.setAttribute('aria-label', sp.label + '\uff08\u96d9\u64ca\u56de\u5230\u9810\u8a2d\uff09');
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
    p.innerHTML = '<b>\u756b\u9762\u8abf\u6574</b><div class="row"><span>\u6574\u9ad4\u7e2e\u653e</span><span id="afk-ui-val"></span></div>'
      + '<input type="range" id="afk-ui-range" min="' + MIN * 100 + '" max="' + MAX * 100 + '" step="' + STEP * 100 + '" aria-label="\u6574\u9ad4\u7e2e\u653e">'
      + '<div class="row"><button type="button" id="afk-ui-auto"></button></div>'
      + '<div class="row"><span id="afk-ui-sz" style="color:#cbd5e1"></span></div>'
      + '<div class="row"><button type="button" id="afk-ui-reset">\u5168\u90e8\u91cd\u8a2d</button><button type="button" id="afk-ui-close">\u95dc\u9589</button></div>'
      + '<div style="color:#94a3b8;font-size:12px;margin-top:6px">\u6846\u7684\u5927\u5c0f\uff1a\u62d6\u66f3\u6846\u8207\u6846\u4e2d\u9593\u7684\u7d30\u7dda\uff0c\u6216\u9ede\u4e00\u4e0b\u7d30\u7dda\u5f8c\u7528\u65b9\u5411\u9375\uff1b\u96d9\u64ca\u7d30\u7dda\uff1d\u90a3\u689d\u7dda\u56de\u5230\u9810\u8a2d\u3002\u53ea\u7e2e\u653e\u904a\u6232\u756b\u9762\uff0c\u9078\u89d2\u756b\u9762\u4e0d\u8b8a\u3002</div>';
    document.body.appendChild(p);
    var r = p.querySelector('#afk-ui-range'), sync = function () {
      r.value = Math.round(cfg.scale * 100); p.querySelector('#afk-ui-val').textContent = (cfg.auto ? '\u81ea\u52d5 ' : '') + Math.round(cfg.scale * 100) + '%';
      var a = p.querySelector('#afk-ui-auto'); a.textContent = cfg.auto ? '\u2713 \u81ea\u52d5\uff08\u4f9d\u8996\u7a97\u5927\u5c0f\uff09' : '\u6539\u56de\u81ea\u52d5\uff08\u4f9d\u8996\u7a97\u5927\u5c0f\uff09'; a.setAttribute('aria-pressed', String(!!cfg.auto));
      p.querySelector('#afk-ui-sz').textContent = '\u5de6\u6b04 ' + cfg.left + '\uff0f\u53f3\u6b04 ' + cfg.right + '\uff0f\u65e5\u8a8c\u9ad8 ' + (cfg.log > 0 ? cfg.log : '\u81ea\u52d5') + '\uff0f\u6230\u9b25\u65e5\u8a8c ' + cfg.split + '%';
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
    var b = document.createElement('button'); b.type = 'button'; b.id = 'afk-ui-btn'; b.title = '\u756b\u9762\u8abf\u6574'; b.onclick = pop;
    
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
    console.log('[AFK-backnav] hooks OK \u2014 \u624b\u6a5f\u8fd4\u56de\u9375/\u624b\u52e2\u5728\u300c\u89d2\u8272\u9078\u64c7/\u5275\u89d2\u300d\u56de\u4e0a\u5c64\u5df2\u639b\u4e0a\u3002');
  }
  if (install()) announce();
  else {
    var n = 0, iv = setInterval(function () {
      if (install()) { clearInterval(iv); announce(); }
      else if (++n > 40) { clearInterval(iv); console.warn('[AFK-backnav] \u627e\u4e0d\u5230 openLoadSelect(\u4e0a\u6e38\u53ef\u80fd\u6539\u4e86\u9078\u89d2\u756b\u9762\u7684\u51fd\u5f0f\u540d/\u9762\u677f id),\u8fd4\u56de\u9375\u8655\u7406\u505c\u7528\u3002'); }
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
        if (/shines871|\u5b98\u65b9|\u975e\u5b98\u65b9|\u8f49\u8f09/.test(e.textContent || '')) return e;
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
        '<span class="ms-seg ms-ac">\u9632 <b id="ms-ac">--</b></span>' +
        '<span class="ms-seg ms-mr">\u9b54\u9632 <b id="ms-mr">--</b></span>' +
        '<span class="ms-seg ms-gold">\ud83d\udcb0 <span id="ms-gold">--</span></span>' +
      '</div>' +
      '<div class="ms-row ms-row2">' +
        '<div class="ms-bar ms-hp"><i class="ms-bar-fill" id="ms-hp-bar"></i><span class="ms-bar-txt"><b>HP</b> <span id="ms-hp">--</span></span></div>' +
        '<div class="ms-bar ms-mp"><i class="ms-bar-fill" id="ms-mp-bar"></i><span class="ms-bar-txt"><b>MP</b> <span id="ms-mp">--</span></span></div>' +
        
        '<span class="ms-seg ms-sherine" id="ms-sherine" style="display:none"></span>' +
        '<span class="ms-seg ms-info" title="\u9ede\u72c0\u614b\u5217\u770b\u5b8c\u6574\u89d2\u8272\u8cc7\u8a0a">\u24d8</span>' +
      '</div>' +
      '<div id="ms-exp"></div>';
    return d;
  }

  
  
  
  
  
  var _statLayer = null;
  var _spHome = null;   
  function buildStatModal() {
    var m = document.createElement('div');
    m.id = 'm-stat-modal';
    m.innerHTML = '<div id="m-stat-card"><div id="m-stat-bar"><button type="button" id="m-stat-close" title="\u95dc\u9589">\u2715</button></div><div id="m-stat-body"></div></div>';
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
        el.sherine.textContent = sh === 'mad' ? '\u760b' : (sh === 'on' ? '\u5e2d' : '');
        el.sherine.title = sh === 'mad' ? '\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c' : (sh === 'on' ? '\u5e2d\u7433\u7684\u4e16\u754c' : '');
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
    if (!gs) { console.warn('[AFK-battlehud] \u627e\u4e0d\u5230 #game-screen\uff0c\u624b\u6a5f\u72c0\u614b\u5217\u505c\u7528\u3002'); return; }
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
    console.log('[AFK-battlehud] hooks OK \u2014 \u624b\u6a5f\u6230\u9b25\u72c0\u614b\u5217\u5df2\u53d6\u4ee3\u4e0a\u6e38 #mobile-vitals\u3002');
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
      console.warn('[AFK-mapbar] \u627e\u4e0d\u5230\u5192\u96aa\u5730\u5716\u6a19\u984c\u5217\uff08\u4e0a\u6e38\u53ef\u80fd\u6539\u4e86\u7d50\u69cb\uff09\uff0c\u58d3\u6392\u505c\u7528\u3002');
      return;
    }
    injectCSS();
    console.log('[AFK-mapbar] hooks OK \u2014 \u624b\u6a5f\u5192\u96aa\u5730\u5716\u6a19\u984c\u5217\u5df2\u58d3\u6210\u5169\u6392\u3002');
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
      id: ID, name: '\u624b\u6a5f\u4ecb\u9762\u7e2e\u653e', group: '\u904a\u6232\u4ecb\u9762', def: true,
      desc: '\u624b\u6a5f\u4e0a\u5b57\u7d1a\u8207\u6309\u9215\u96a8\u87a2\u5e55\u5bec\u5ea6\u8abf\u6574\uff0c\u5206\u9801\u5217\u4e0d\u88ab\u72c0\u614b\u5217\u84cb\u4f4f\uff1b\u53ef\u5728\u8a2d\u5b9a\u88e1\u9078 90%\uff5e120% \u8207\u8f15\u91cf\u6a21\u5f0f'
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
      '<div class="afk-ms-hd">\ud83d\udcf1 \u4ecb\u9762\u7e2e\u653e</div>' +
      '<div class="afk-ms-bd">' +
        '<div class="afk-ms-lbl">\u6587\u5b57\u8207\u6309\u9215\u5927\u5c0f</div>' +
        '<div class="afk-ms-seg">' + SCALES.map(function (v) {
          return '<button type="button" data-scale="' + v + '"' + (Math.abs(v - cur) < 0.01 ? ' class="on"' : '') + '>' + Math.round(v * 100) + '%</button>';
        }).join('') + '</div>' +
        (viewOk() ? '<div class="afk-ms-lbl">\u6574\u9ad4\u756b\u9762\u5927\u5c0f\uff08\u5730\u5716\u3001\u6230\u9b25\u756b\u9762\u3001\u5716\u7247\u4e00\u8d77\u7e2e\u5c0f\uff0c\u770b\u5f97\u5230\u66f4\u591a\u6771\u897f\uff09</div>' +
        '<div class="afk-ms-seg afk-ms-view">' + VIEWS.map(function (v) {
          return '<button type="button" data-view="' + v + '"' + (Math.abs(v - getView()) < 0.01 ? ' class="on"' : '') + '>' + Math.round(v * 100) + '%</button>';
        }).join('') + '</div>' : '') +
        '<label><input type="checkbox" id="afk-ms-lite"' + (liteOn() ? ' checked' : '') + '><span><span>\u8f15\u91cf\u6a21\u5f0f</span><small>\u6e1b\u5c11\u9670\u5f71\u8207\u52d5\u756b\uff0c\u820a\u624b\u6a5f\u8f03\u9806\uff1b\u5149\u6688\u8207\u6ffe\u93e1\u5728\u300c\u7701\u96fb\u6a21\u5f0f\u300d\u8abf\u6574</small></span></label>' +
      '</div>' +
      '<div class="afk-ms-ft"><button type="button" id="afk-ms-close">\u5b8c\u6210</button></div>';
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
      row.innerHTML = '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">\ud83d\udd0c \u5916\u639b</div>' +
        '<div id="m-afk-navrow-btns" style="display:flex;gap:8px;flex-wrap:wrap;"></div>';
      panel.appendChild(row);
    }
    var b = document.createElement('button');
    b.id = 'm-afk-nav-mscale'; b.type = 'button';
    b.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500';
    b.style.width = '100%'; b.style.marginTop = '8px'; b.style.minHeight = '40px';
    b.textContent = '\ud83d\udcf1 \u4ecb\u9762\u7e2e\u653e';
    b.addEventListener('click', openPanel);
    row.appendChild(b);
  }

  
  function init() {
    window.AFK_MOBILE_SCALE = { get: getScale, set: setScale, lite: liteOn, setLite: setLite, open: openPanel, measure: measure, refresh: applyScale, view: getView, setView: setView, version: '1.0.1' };
    if (!on()) { try { console.log('[AFK-mobile-scale] \u5df2\u7531\u5916\u639b\u958b\u95dc\u505c\u7528\u3002'); } catch (e) {} return; }
    injectCSS();
    applyScale();
    iosViewport();
    applyView(); watchView();
    watch();
    watchLate();
    injectGameEntry();
    
    window.AFK_SETTINGS = window.AFK_SETTINGS || { _items: [], add: function (it) { this._items.push(it); } };
    AFK_SETTINGS.add({ label: '\ud83d\udcf1 \u4ecb\u9762\u7e2e\u653e', onClick: openPanel, visible: inMobileGeom });
    try { console.log('[AFK-mobile-scale] hooks OK \u2014 \u624b\u6a5f\u4ecb\u9762\u7e2e\u653e ' + Math.round(getScale() * 100) + '%' + (liteOn() ? '\u30fb\u8f15\u91cf\u6a21\u5f0f' : '') + '\u3002'); } catch (e) {}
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
    console.log('[AFK-nozoom] hooks OK \u2014 \u624b\u6a5f\u5df2\u53d6\u6d88\u96d9\u64ca\u653e\u5927\uff08\u5169\u6307\u634f\u5408\u7e2e\u653e\u4fdd\u7559\uff09\u3002');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-nozoom.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'noptr', name: '\u624b\u6a5f\u53d6\u6d88\u4e0b\u62c9\u91cd\u65b0\u6574\u7406', group: '\u904a\u6232\u4ecb\u9762',
    desc: '\u624b\u6a5f\u4e0a\u6372\u5230\u6700\u4e0a\u9762\u518d\u5f80\u4e0b\u6ed1\u6642\uff0c\u4e0d\u6703\u89f8\u767c\u700f\u89bd\u5668\u7684\u4e0b\u62c9\u91cd\u65b0\u6574\u7406\uff08\u907f\u514d\u6ed1\u80cc\u5305\u6642\u6574\u9801\u91cd\u958b\uff09' });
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
      id: 'statusicon', name: '\u624b\u6a5f\u72c0\u614b\u5716\u793a\u7e2e\u5c0f', group: '\u904a\u6232\u4ecb\u9762', def: true,
      desc: '\u624b\u6a5f\u4e0a\u7684\u72c0\u614b\u5716\u793a\u7e2e\u6210\u4e00\u534a\uff0c\u4e0d\u6703\u84cb\u4f4f\u6230\u9b25\u756b\u9762'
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

  console.log('[AFK-statusicon] hooks OK \u2014 \u624b\u6a5f\u72c0\u614b\u5716\u793a 28\u2192' + SIZE + 'px\u3002');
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
            console.warn('[AFK-petui] \u5bf5\u7269\u5217\u7684\u7d50\u69cb\u8ddf\u9810\u671f\u4e0d\u540c\uff08\u4e0a\u6e38\u53ef\u80fd\u6539\u4e86 renderPetStorageNPC\uff09\uff0c\u5169\u6392\u7248\u9762\u53ef\u80fd\u6c92\u751f\u6548\u3002');
        }
    }

    function init() {
        if (typeof renderPetStorageNPC !== 'function') {
            console.warn('[AFK-petui] \u627e\u4e0d\u5230 renderPetStorageNPC\uff08\u4e0a\u6e38\u53ef\u80fd\u79fb\u9664\u4e86\u5bf5\u7269\u4fdd\u7ba1\uff09\uff0c\u6392\u7248\u505c\u7528\u3002');
            return;
        }
        injectCSS();
        var _orig = renderPetStorageNPC;
        renderPetStorageNPC = function (div) {
            var r = _orig.apply(this, arguments);
            try { selfCheck(div); } catch (e) {}
            return r;
        };
        console.log('[AFK-petui] hooks OK \u2014 \u624b\u6a5f\u5bf5\u7269\u4fdd\u7ba1\u9762\u677f\u5df2\u6539\u6210\u5169\u6392\u7248\u9762\u3002');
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
    if (s < 60) return '\u525b\u525b';
    var m = Math.floor(s / 60);
    if (m < 60) return m + ' \u5206\u9418';
    var h = Math.floor(m / 60), rm = m % 60;
    if (h < 24) return rm ? (h + ' \u5c0f\u6642 ' + rm + ' \u5206') : (h + ' \u5c0f\u6642');
    var d = Math.floor(h / 24), rh = h % 24;
    return rh ? (d + ' \u5929 ' + rh + ' \u5c0f\u6642') : (d + ' \u5929');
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
      idleText = '\u23f1 \u5df2\u639b\u6a5f ' + fmtIdle(idleMs);
      if (idleMs >= capH * 3600000) idleText += '\uff08\u6536\u76ca\u4e0a\u9650 ' + capH + ' \u5c0f\u6642\uff09';   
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
      if (info.sherine) html += '<span style="color:' + (info.sherine === 'dream' ? '#9d5ce0' : info.sherine === 'mad' ? '#fb7185' : '#4ade80') + ';' + (info.sherine === 'dream' ? 'font-weight:700;' : '') + '">' + (info.sherine === 'dream' ? '\ud83e\ude9e \u5e2d\u7433\u5922\u57df\u93e1' : info.sherine === 'mad' ? '\ud83d\udd25 \u760b\u72c2\u5e2d\u7433' : '\ud83d\udd2e \u5e2d\u7433\u4e16\u754c') + '</span>';
      if (info.mapName) html += '<span style="color:#e2e8f0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">\ud83d\udccd ' + esc(info.mapName) + '</span>';
      if (info.idleText) html += '<span style="color:#cbd5e1;">' + esc(info.idleText.replace('\u23f1 \u5df2\u639b\u6a5f ', '\u23f1 ')) + '</span>';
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
    console.log('[AFK-slotinfo] hooks OK \u2014 \u9078\u89d2\u5361\u7247\u9644\u52a0\u639b\u6a5f\u5730\u9ede/\u5df2\u639b\u6a5f\u6642\u9593\u3002');
  } else {
    console.warn('[AFK-slotinfo] \u627e\u4e0d\u5230 renderLoadSelect,\u9078\u89d2\u756b\u9762\u639b\u6a5f\u8cc7\u8a0a\u505c\u7528\u3002');
  }
})();

}catch(e){try{console.error("[pack] afk-slotinfo.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';
    if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('loadslots')) return;   
    if (typeof renderLoadSelect !== 'function' || typeof loadSetPage !== 'function' || typeof SAVE_SLOT_MAX === 'undefined') {
        try { console.warn('[AFK-loadslots] \u7f3a renderLoadSelect/loadSetPage/SAVE_SLOT_MAX\uff0c\u5206\u9801\u64f4\u5145\u505c\u7528\u3002'); } catch (e) {}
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
                t.setAttribute('aria-label', '\u5b58\u6a94 ' + ((pg - 1) * 4 + 1) + ' \u5230 ' + (pg * 4));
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

    try { console.log('[AFK-loadslots] hooks OK \u2014 \u5361\u7247\u9078\u89d2\u5206\u9801\u64f4\u5145\u5230 ' + SAVE_SLOT_MAX + ' \u683c\uff08' + maxPage + ' \u9801\uff09\u3002'); } catch (e) {}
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
      console.warn('[AFK-dex] \u7f3a\u5c11\u904a\u6232\u8cc7\u6599(DB.mobs/maps/items/MOB_DROPS),\u67e5\u8a62\u529f\u80fd\u505c\u7528\u3002');
      return;
    }
    injectCSS();
    buildIndexes();
    buildItemIndex();
    try { _dataSig = dataSig(); } catch (e) {}
    if (isStandalone()) { buildModal(); enterStandalone(); console.log('[AFK-dex] hooks OK \u2014 \u6389\u843d\u67e5\u8a62\u7368\u7acb\u9801(' + INDEX.length + ' \u96bb\u602a)\u3002'); return; }
    var menu = document.getElementById('main-menu');
    if (!menu) { console.warn('[AFK-dex] \u627e\u4e0d\u5230 #main-menu,\u67e5\u8a62\u529f\u80fd\u505c\u7528\u3002'); return; }
    injectButton(menu);
    buildModal();
    injectAutoNav('m-afk-nav-dex', '\ud83d\udcd6 \u6389\u843d\u67e5\u8a62', openModal);   
    console.log('[AFK-dex] hooks OK \u2014 \u602a\u7269/\u6389\u843d\u67e5\u8a62\u5df2\u555f\u7528(' + INDEX.length + ' \u96bb\u602a)\u3002');
  }

  
  function enterStandalone() {
    var cs = document.getElementById('creation-screen'); if (cs) cs.style.display = 'none';
    var gs = document.getElementById('game-screen'); if (gs) gs.style.display = 'none';
    document.title = '\u602a\u7269 / \u6389\u843d\u67e5\u8a62 \u2014 \u6b21\u5143\u6642\u7a7a : RE';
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
      '<a href="' + base + '">\ud83c\udfe0 \u9996\u9801</a>' +
      '<a href="' + base + '?view=wiki"' + (active === 'wiki' ? ' class="on"' : '') + '>\ud83d\udcda \u5c0f\u767e\u79d1</a>' +
      '<a href="' + base + '?view=dex"' + (active === 'dex' ? ' class="on"' : '') + '>\ud83d\udcd6 \u6389\u843d\u67e5\u8a62</a>';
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
          for (var hid in HIDDEN_AREA_NAMES) { var pz = h2p[hid]; _hiddenEntry[mapNameOf(hid)] = pz ? ('\u96b1\u85cf\u5340\u57df\uff1a\u5728\u300c' + mapNameOf(pz) + '\u300d\u624b\u52d5\u65bd\u653e\u50b3\u9001\u8853\uff0f\u7528\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\u9032\u5165') : '\u96b1\u85cf\u5340\u57df'; }
        }
      } catch (e) {}
    }
    return _hiddenEntry[mapName] || '';
  }
  
  var _castleCity = { windwood_dungeon: '\u98a8\u6728\u57ce' };   
  var _castleEntry = null;
  function castleEntryOf(mapName) {
    if (_castleEntry === null) {
      _castleEntry = {};
      try {
        if (typeof CASTLE_EXTRA !== 'undefined') CASTLE_EXTRA.forEach(function (v) { _castleEntry[mapNameOf(v)] = '\u653b\u4e0b' + (_castleCity[v] || '\u5c0d\u61c9\u57ce\u6c60') + '\u5f8c\u624d\u958b\u653e\uff08\u6301\u6709\u8a72\u57ce\u671f\u9593\u4e00\u76f4\u958b\u8457\uff09'; });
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
  function classicTag(e) { if (e === null || e === undefined) return ''; var txt = e === 0 ? '\u7d93\u5178\uff1a\u5e8f\u7ae0\u8d77' : e === 1 ? '\u7d93\u5178\uff1a\u9ed1\u5996\u4e09\u90e8\u66f2\u8d77' : '\u7d93\u5178\u6c92\u6709'; return '<span class="m-dex-tag" style="background:#3b2f1a;color:' + (e < 0 ? '#a8a29e' : '#fcd34d') + '">\u2694 ' + txt + '</span>'; }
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
  
  var _CLS_CN = { knight: '\u9a0e\u58eb', mage: '\u6cd5\u5e2b', elf: '\u5996\u7cbe', dark: '\u9ed1\u6697\u5996\u7cbe', illusion: '\u5e7b\u8853\u58eb', dragon: '\u9f8d\u9a0e\u58eb', warrior: '\u6230\u58eb', royal: '\u738b\u65cf' };
  function trialClassOf(id) {
    try {
      if (typeof TRIAL_ITEM_CLASS !== 'undefined' && TRIAL_ITEM_CLASS[id]) {
        var c = TRIAL_ITEM_CLASS[id]; return (Array.isArray(c) ? c : [c]).map(function (x) { return _CLS_CN[x] || x; });
      }
    } catch (e) {}
    return null;
  }
  function trialClassNote(id) { var a = trialClassOf(id); return a ? ('\ud83d\udd12\u50c5' + a.join('\uff0f')) : null; }

  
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
    var names = ms.map(function (it) { return '<span class="m-dex-iname" data-id="' + esc(it.id) + '" title="\u770b\u6578\u503c">' + hl(it.n, q) + '</span>'; }).join('\u3001');
    return '<div class="m-dex-card"><div class="m-dex-imatch-h">\ud83d\udd0e \u7b26\u5408\u7684\u7269\u54c1\uff08\u9ede\u540d\u7a31\u770b\u8a73\u60c5\uff09</div><div class="m-dex-imatch">' + names + (more ? '\u3000\u2026\u9084\u6709\u66f4\u591a\uff0c\u8acb\u8f38\u5165\u66f4\u7cbe\u78ba\u7684\u540d\u7a31' : '') + '</div></div>';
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
    var rows = ws.map(function (w) { return '<div class="m-dex-wikihit" data-q="' + esc(qRaw) + '">\u3010' + esc(w.label) + '\u3011' + hl(w.title, qRaw.toLowerCase()) + '</div>'; }).join('');
    return '<div class="m-dex-card"><div class="m-dex-imatch-h">\ud83d\udcda \u5c0f\u767e\u79d1\u76f8\u95dc\u5167\u5bb9\uff08\u9ede\u4efb\u4e00\u9805\u524d\u5f80\u641c\u5c0b\uff09</div>' + rows + '</div>';
  }
  function wikiHitsHTML(qRaw) {
    try {
      if (!window.AFK_WIKI_API || !AFK_WIKI_API.searchHits) return '';
      var ws = AFK_WIKI_API.searchHits(qRaw, 8);
      if (!ws || !ws.length) return '';
      var rows = ws.map(function (w) {
        return '<div class="m-dex-wikihit" data-q="' + esc(qRaw) + '">\u3010' + esc(w.label) + '\u3011' + hl(w.title, qRaw.toLowerCase()) + '</div>';
      }).join('');
      return '<div class="m-dex-card"><div class="m-dex-imatch-h">\ud83d\udcda \u5c0f\u767e\u79d1\u76f8\u95dc\u5167\u5bb9\uff08\u9ede\u4efb\u4e00\u9805\u524d\u5f80\u641c\u5c0b\uff09</div>' + rows + '</div>';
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
    if (!q) { results.innerHTML = '<div class="m-dex-hint">\u8f38\u5165 \u602a\u7269\u540d / \u5730\u5716 / \u6389\u843d\u7269 \u958b\u59cb\u641c\u5c0b\uff1b\u641c\u7269\u54c1\u540d\u53ef\u76f4\u63a5\u9ede\u770b\u8a73\u60c5</div>'; return; }
    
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
      if (itemHTML) { results.innerHTML = itemHTML + (special ? '<div class="m-dex-hint">\u53e6\u898b\u4e0b\u65b9<b>\u300c\u5168\u57df\u7279\u6b8a\u6389\u843d\u898f\u5247\u300d</b>\u3002</div>' : '<div class="m-dex-hint">\uff08\u4e0a\u9762\u9019\u4e9b\u7269\u54c1\u6c92\u6709\u56fa\u5b9a\u6389\u843d\u7684\u602a\uff0c\u591a\u70ba\u5546\u5e97\uff0f\u88fd\u4f5c\uff0f\u514c\u63db\uff0f\u4efb\u52d9\u53d6\u5f97\uff09</div>') + wikiHTML; return; }
      results.innerHTML = (special
        ? '<div class="m-dex-hint">\u300c' + esc(input.value.trim()) + '\u300d\u6c92\u6709\u56fa\u5b9a\u6389\u843d\u7684\u602a\u7269\uff0c\u8acb\u898b\u4e0b\u65b9<b>\u300c\u5168\u57df\u7279\u6b8a\u6389\u843d\u898f\u5247\u300d</b>\u3002</div>'
        : '<div class="m-dex-hint">\u627e\u4e0d\u5230\u7b26\u5408\u7684\u602a\u7269\u6216\u88dd\u5099</div>') + wikiHTML;
      return;
    }
    var truncated = hits.length > MAX_RESULTS;
    if (truncated) hits = hits.slice(0, MAX_RESULTS);
    
    var FIRST_CARDS = 10, CHUNK_CARDS = 10, gen = ++_renderGen;
    var tail = (truncated ? '<div class="m-dex-hint">\u7b26\u5408\u7684\u592a\u591a,\u53ea\u986f\u793a\u524d ' + MAX_RESULTS + ' \u7b46,\u8acb\u8f38\u5165\u66f4\u7cbe\u78ba\u7684\u95dc\u9375\u5b57\u3002</div>' : '') + wikiHTML;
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

  var ELE = { fire: '\ud83d\udd25 \u706b', water: '\ud83d\udca7 \u6c34', earth: '\ud83e\udea8 \u5730', wind: '\ud83c\udf2a \u98a8', none: '\u7121' };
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
        (_craftIndex[r.result] = _craftIndex[r.result] || []).push({ npcId: npcId, req: r.req || [], yield: r.yield || 1, note:r.ttmiRecipeKind?'\u5de5\u574a\u91d1\u5e63\u9700\u6c42\u5305\u542b\u5de5\u8cc7\u3002'+(plain?'\u6210\u54c1\u70ba +0\uff0c\u7121\u8a5e\u7db4\u3002':''):'' });
      });
    }
    
    if (typeof DEMONKING_RECIPES !== 'undefined' && DEMONKING_RECIPES) {
      var dkMats = (typeof DEMONKING_MATS !== 'undefined' && DEMONKING_MATS) ? DEMONKING_MATS : [];
      DEMONKING_RECIPES.forEach(function (r) {
        if (!r || !r.result) return;
        var req = [{ id: r.src, cnt: 1, plus11: true }].concat(dkMats);
        (_craftIndex[r.result] = _craftIndex[r.result] || []).push({ npcId: 'npc_flame_shadow', req: req, yield: 1, note: '\u6d88\u8017 +11 \u4ee5\u4e0a\u7684\u6307\u5b9a\u60e1\u9b54\u6b66\u5668\uff0c\u6703\u7e7c\u627f\u5b83\u7684\u5f37\u5316\u503c\uff0f\u8a5e\u7db4\uff0f\u5e2d\u7433\u5957\u88dd\u6548\u679c' });
      });
    }
    
    if (typeof LUMIEL_RECIPES !== 'undefined' && LUMIEL_RECIPES) {
      LUMIEL_RECIPES.forEach(function (r) {
        if (!r || !r.result) return;
        var req = [{ id: r.src, cnt: 1, plus7: true }].concat(r.mats || []);
        (_craftIndex[r.result] = _craftIndex[r.result] || []).push({ npcId: 'npc_lumiel', req: req, yield: 1, note: '\u6d88\u8017 +7 \u4ee5\u4e0a\u7684\u300c' + (r.srcName || r.src) + '\u300d\uff0c\u6703\u7e7c\u627f\u5b83\u7684\u5f37\u5316\u503c\uff0f\u8a5e\u7db4\uff0f\u5e2d\u7433\u5957\u88dd\u6548\u679c' });
      });
    }
    
    if (typeof MYSTICWAND_RECIPES !== 'undefined' && MYSTICWAND_RECIPES) {
      var mwMats = (typeof MYSTICWAND_MATS !== 'undefined' && MYSTICWAND_MATS) ? MYSTICWAND_MATS : [];
      MYSTICWAND_RECIPES.forEach(function (r) {
        if (!r || !r.result) return;
        var req = [{ id: r.src, cnt: 1, plus7: true }].concat(mwMats);
        (_craftIndex[r.result] = _craftIndex[r.result] || []).push({ npcId: 'npc_mystic_mage', req: req, yield: 1, note: '\u6d88\u8017 +7 \u4ee5\u4e0a\u7684\u300c' + (r.srcName || r.src) + '\u300d\uff1b\u6210\u54c1\u70ba +0 \u767d\u677f\uff0c\u4e0d\u7e7c\u627f\u5f37\u5316\u503c\uff0f\u8a5e\u7db4\uff0f\u5c6c\u6027' });
      });
    }
    
    if (typeof SLAYER_RECIPES !== 'undefined' && SLAYER_RECIPES) {
      SLAYER_RECIPES.forEach(function (r) {
        if (!r || !r.result) return;
        var req = (r.mats || []).concat([{ id: 'arm_69', cnt: 1, plus7: true }]);
        (_craftIndex[r.result] = _craftIndex[r.result] || []).push({ npcId: 'npc_zeus_golem', req: req, yield: 1, note: '\u53e6\u9700\u6d88\u8017 +7 \u4ee5\u4e0a\u7684\u300c\u6297\u9b54\u6cd5\u93c8\u7532\u300d×1\uff1b\u6210\u54c1\u70ba +0 \u767d\u677f' });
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
      var where = esc(npc.name) + (npc.town ? '\uff08' + esc(npc.town) + '\uff09' : '');
      var mats = rec.req.map(function (m) {
        if (m.id === 'gold') return '\u91d1\u5e63 ×' + m.cnt;   
        var mn = (DB.items[m.id] && DB.items[m.id].n) || m.id;
        return '<span class="m-dexlink" data-dexq="' + esc(mn) + '">' + esc(mn) + '</span>' + (m.plus11 ? '\uff08\u9808 +11 \u4ee5\u4e0a\uff09' : m.plus7 ? '\uff08\u9808 +7 \u4ee5\u4e0a\uff09' : '') + ' ×' + m.cnt;   
      }).join('\u3001');
      var y = (rec.yield && rec.yield > 1) ? '\uff08\u4e00\u6b21\u7522\u51fa ' + rec.yield + ' \u500b\uff09' : '';
      return '<div class="m-dex-craft-where">\u5728 <b>' + where + '</b> \u88fd\u4f5c' + y + '</div>' +
        '<div class="m-dex-craft-mats">\u6750\u6599\uff1a' + (mats || '\u2014') + '</div>' +
        (rec.note ? '<div class="m-dex-craft-mats">' + esc(rec.note) + '</div>' : '');
    }).join('');
    return '<div class="m-dex-craft"><div class="m-dex-craft-h">\ud83d\udd28 \u88fd\u4f5c</div>' + blocks + '</div>';
  }
  function craftUsesHTML(id){
    if(_craftIndex===null)buildCraftIndex();if(_npcInfo===null)buildNpcInfo();
    var uses=_craftUses[id];if(!uses||!uses.length)return '';
    function line(u){var npc=_npcInfo[u.npcId]||{name:u.npcId,town:''};return '<div class="m-dex-craft-mats">\u6d88\u8017 '+fmt(u.count)+' \u500b \u2192 <span class="m-dex-iname" data-id="'+esc(u.result)+'">'+esc(itemNameOf(u.result))+'</span> ×'+fmt(u.yield)+'\uff08'+esc(npc.name)+(npc.town?'\u30fb'+esc(npc.town):'')+'\uff09</div>';}
    var h=uses.slice(0,8).map(line).join('');
    if(uses.length>8)h+='<details><summary>\u53e6\u6709 '+(uses.length-8)+' \u689d\u88fd\u4f5c\u7528\u9014</summary>'+uses.slice(8).map(line).join('')+'</details>';
    return '<div class="m-dex-craft"><div class="m-dex-craft-h">\ud83e\uddf0 \u88fd\u4f5c\u7528\u9014</div>'+h+'</div>';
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
    wpn_5: { base: 100, unit: '1000 \u6839' }, wpn_22: { base: 200, unit: '1000 \u6839' }, new_item_143: { base: 100, unit: '1000 \u500b' }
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
      return '<div class="m-dex-craft-where">\u5728 <b>' + esc(s.name) + (s.town ? '\uff08' + esc(s.town) + '\uff09' : '') + '</b> \u8ca9\u552e</div>';
    });
    if (e.general) lines.push('<div class="m-dex-craft-where">\u5404\u6751\u838a\u96dc\u8ca8\u5546\u4eba\u7686\u6709\u8ca9\u552e</div>');
    if (!lines.length) return '';
    var pr = e.customPrice!=null?{base:e.customPrice,unit:''}:shopBuyPrice(id);
    var priceLine = pr ? '<div class="m-dex-craft-mats">\u552e\u50f9\uff1a' + pr.base.toLocaleString() + (e.customCurrency === 'dia' ? ' \u9f8d\u4e4b\u947d\u77f3' : ' \u91d1\u5e63') + (pr.unit ? '\uff08' + pr.unit + '\uff09' : '') + (e.discount===false?'\uff1b\u53e4\u7269\u5546\u4eba\u56fa\u5b9a\u552e\u50f9':'\uff1b\u653b\u57ce\u7372\u52dd\u671f\u9593 8 \u6298') + '</div>' : '';
    return '<div class="m-dex-craft"><div class="m-dex-craft-h">\ud83c\udfea \u5546\u5e97\u8ca9\u552e</div>' + priceLine + lines.join('') + '</div>';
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
    try { add(OSIRIS_BOX_BASIC, '\u4e0a\u9396\u7684\u6b50\u897f\u91cc\u65af\u521d\u7d1a\u5bf6\u7bb1'); } catch (e) {}   
    try { add(OSIRIS_BOX_HIGH, '\u4e0a\u9396\u7684\u6b50\u897f\u91cc\u65af\u9ad8\u7d1a\u5bf6\u7bb1'); } catch (e) {}
  }
  function boxTiersOf(id) { if (_boxBy === null) buildBoxBy(); return _boxBy[id] ? Object.keys(_boxBy[id]) : null; }
  
  
  var _trialBy = null;   
  
  function npcTownName(npc) {
    try { for (var tid in DB.towns) { var tw = DB.towns[tid]; if ((tw.npcs || []).some(function (n) { return n && n.n === npc; })) return tw.n ? mapNameOf(tid, tw.n) : ''; } } catch (e) {}
    return '';
  }
  function npcWithTown(npc) { var t = npcTownName(npc); return (npc || '') + (t ? '\uff08' + t + '\uff09' : ''); }
  function buildTrialBy() {
    _trialBy = {};
    var put = function (id, label) { if (id && !_trialBy[id]) _trialBy[id] = label; };
    try { for (var c in TRIAL_50_CFG) { var t = TRIAL_50_CFG[c]; (t.rewards || []).forEach(function (r) { put(r.id || r, npcWithTown(t.npc) + ' \u7684 50 \u7d1a\u8a66\u7149\uff1a\u4ee5\u300c' + (t.exMatNm || '\u6307\u5b9a\u6750\u6599') + '\u300d\u514c\u63db'); }); } } catch (e) {}
    
    try {
      for (var tq in TRIAL_Q) {
        var q = TRIAL_Q[tq];
        var reqNm = (q.reqs || []).map(function (r) { return itemNameOf(r[0]) + (r[1] > 1 ? ' ×' + r[1] : ''); }).join('\u3001');
        var lbl = npcWithTown(q.npc) + ' \u7684 ' + q.lv + ' \u7d1a\u8a66\u7149\uff08\u9650' + (_CLS_CN[q.cls] || q.cls) + '\uff09\uff1a\u4ea4\u4ed8 ' + (reqNm || '\u6307\u5b9a\u8a66\u7149\u9053\u5177');
        (q.rewards || []).forEach(function (id) { put(id, lbl); });
      }
    } catch (e) {}
    try { YURIA_REWARDS.forEach(function (r) { put(r.id, '\u5c24\u9e97\u5a6d\uff08\u8aaa\u8a71\u4e4b\u5cf6\uff09\uff1a\u4ee5\u300c\u6b50\u6797\u7684\u65e5\u8a18\u672c\u300d\u514c\u63db\uff08\u4e09\u9078\u4e00\uff09'); }); } catch (e) {}
    try { YURIA_HATIN_REWARDS.forEach(function (r) { put(r.id, '\u5c24\u9e97\u5a6d\uff08\u8aaa\u8a71\u4e4b\u5cf6\uff09\uff1a\u4ee5\u300c\u9ed1\u6697\u54c8\u6c40\u7684\u65e5\u8a18\u672c\u300d\u514c\u63db\uff08\u516d\u9078\u4e00\uff09'); }); } catch (e) {}   
    try { SHIMIZHE_REWARDS.forEach(function (id) { put(id, '\u5e0c\u7c73\u54f2\uff08\u6d77\u8cca\u5cf6\u6751\u838a\uff09\uff1a\u4ee5\u300c\u5152\u5b50\u7684\u4fe1\uff0b\u907a\u9ab8\uff0b\u8096\u50cf\u756b\u300d\u5404 1 \u514c\u63db\uff08\u4e94\u9078\u4e00\u30fb\u7121\u9650\u6b21\uff09'); }); } catch (e) {}   
    try { put('acc_summon_ctrl', '\u96f7\u5fb7\uff08\u9280\u9a0e\u58eb\u6751\uff09\uff1a\u4ee5\u4e94\u679a\u90e8\u4e0b\u8b49\u660e\u6212\u6307\uff0b\u9b54\u6cd5\u5bf6\u77f3 ×100 \u514c\u63db'); } catch (e) {}   
  }
  function trialSourceOf(id) { if (_trialBy === null) buildTrialBy(); return _trialBy[id] || null; }
  
  var CARD_RATE_TXT = { 1: '0.1%', 2: '0.01%', 3: '0.001%', 4: '0.001%', 5: '0.001%' };
  function cardSourceHTML(id) { var h = cardSourceHTML0(id); return h ? h.replace(/<\/div><\/div>$/, '<br><span style="color:#fcd34d">\u2694 \u7d93\u5178\u6a21\u5f0f\u4e0d\u6703\u6389\u843d\u5361\u7247\u3002</span></div></div>') : h; }
  function cardSourceHTML0(id) {
    var d = DB.items[id]; if (!d) return '';
    var box = function (h, t) { return '<div class="m-dex-craft"><div class="m-dex-craft-h">' + h + '</div><div class="m-dex-craft-mats">' + t + '</div></div>'; };
    if (d.eff === 'card' && d.cardMob && d.cardTier) {
      var nm = esc(d.cardMob), t = d.cardTier, rate = CARD_RATE_TXT[t] || '';
      if (t <= 3) return box('\ud83c\udfb4 \u602a\u7269\u5361\u7247', '\u64ca\u6557\u300c<b>' + nm + '</b>\u300d\u6642 <b>' + rate + '</b> \u6389\u843d\uff08\u666e\u5361 0.1%\uff0f\u9280\u5361 0.01%\uff0f\u91d1\u5361 0.001%\uff0c\u518d\u4e58\u968a\u4f0d\u4eba\u6578\u52a0\u6210\uff1b\u4e0d\u5403\u5e2d\u7433\u500d\u7387\uff1b\u8b8a\u8eab\u4e2d\u9593\u968e\u6253\u5012\u4e5f\u7b97\u4e00\u6b21\uff09\u3002\u5716\u9451\u9084\u6c92\u958b\u901a\u6642\u6703\u81ea\u52d5\u767b\u9304\uff1b\u540c\u968e 10 \u5f35\u53ef\u5408\u6210\u9ad8\u4e00\u968e\u3002');
      if (t === 4) return box('\ud83c\udfb4 \u767d\u91d1\u5361', '<b>\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c</b>\u4e2d\u64ca\u6557\u300c<b>' + nm + '</b>\u300d\u6642 <b>' + rate + '</b> \u6389\u843d\uff08\u518d\u4e58\u968a\u4f0d\u4eba\u6578\u52a0\u6210\uff0c\u6301\u5e78\u904b\u66b4\u8d70\u5154\u8173 ×2\uff09\uff1b\u56db\u5927\u9f8d\u526f\u672c\u6700\u7d42\u738b\u53e6\u6709 0.001%\uff08×\u968a\u4f0d\u4eba\u6578\uff09\u6389\u4e00\u5f35\u96a8\u6a5f\u602a\u7269\u7684\u767d\u91d1\u5361\u3002');
      return box('\ud83c\udfb4 \u947d\u77f3\u5361', '<b>\u5e2d\u7433\u5922\u57df\u93e1</b>\u4e2d\u64ca\u6557\u300c<b>' + nm + '</b>\u300d\u6642 <b>' + rate + '</b> \u6389\u843d\uff08\u6301\u5e78\u904b\u66b4\u8d70\u5154\u8173 ×2\uff09\uff1b\u300c\u947d\u767d\u91d1\u5e7b\u5316\u300d\u53ef\u81ea\u9078\u4efb\u4e00\u96bb\u602a\u7684\u947d\u77f3\u5361\u3002');
    }
    if (d.eff === 'afk_pcard' && d.pcardForm) {
      var f = esc(d.pcardForm), r = ['0.3%', '0.1%', '0.03%'][(d.pcardTier || 1) - 1];
      
      var same = false; try { for (var k in DB.mobs) { var mm = DB.mobs[k]; if (mm && mm.n === d.pcardForm && !mm.pledgeEnemy && !mm.siegeEnemy && !mm.trollPlayer) { same = true; break; } } } catch (e) {}
      return box('\ud83c\udccf \u8b8a\u8eab\u5361', (same ? '\u64ca\u6557\u540c\u540d\u602a\u7269\u300c<b>' + f + '</b>\u300d\u6642 <b>' + r + '</b> \u6389\u843d' : '\u6c92\u6709\u540c\u540d\u602a\u7269\uff1a\u64ca\u6557\u8207\u4f60\u7b49\u7d1a\u76f8\u5dee 5 \u7d1a\u4ee5\u5167\u7684\u602a\u7269\u6642\u96a8\u6a5f\u62bd\u4e00\u7a2e\u8b8a\u8eab\uff0c\u6a5f\u7387 <b>' + r + '</b> \u7684\u4e00\u534a') +
        '\uff08\u4e58\u4e0a\u968a\u4f0d\u4eba\u6578\uff0c\u6700\u591a ×16\uff09\u3002\u689d\u4ef6\uff1a\u88ab\u6253\u5012\u7684\u602a\u5728\u602a\u7269\u5361\u518a\u5df2\u958b\u5230<b>\u9280\u5361</b>\u4ee5\u4e0a\uff1b\u6bcf\u4e00\u6b3e\u81ea\u5df1\u767b\u9304\u9752\u9285\u5f8c\u624d\u958b\u59cb\u6389\u90a3\u4e00\u6b3e\u7684\u9285\u5361\u3001\u767b\u9304\u9285\u5f8c\u624d\u6389\u9435\u5361\uff08\u9435\u5361\u767b\u9304\u5f8c\u4ecd\u6703\u6389\uff0c\u7576\u5408\u6210\u795e\u8a71\u7684\u6750\u6599\uff09\u3002');
    }
    return '';
  }
  function acquireHTML(id) {
    if (!INDEX.length) buildIndexes();
    if (_dropBy === null) buildDropBy();
    var d = DB.items[id]; if (!d) return '';
    var parts = [];
    var _tc = trialClassOf(id);
    if (_tc) parts.push('<div class="m-dex-craft"><div class="m-dex-craft-h">\ud83d\udd12 \u8077\u696d\u9650\u5b9a</div><div class="m-dex-craft-mats">\u53ea\u6709 <b>' + _tc.join('\uff0f') + '</b> \u64ca\u6bba\u5c0d\u61c9\u602a\u7269\u624d\u6703\u6389\u843d\uff08\u5176\u4ed6\u8077\u696d\u6253\u540c\u4e00\u96bb\u602a\u4e0d\u6703\u6389\u3001\u6389\u843d\u67e5\u8a62\u4e5f\u6a19\u300c\ud83d\udd12\u50c5' + _tc.join('\uff0f') + '\u300d\uff09\u3002</div></div>');
    var exa = itemAcquireOf(id);
    if (exa && exa.short) parts.push('<div class="m-dex-craft"><div class="m-dex-craft-h">\ud83d\udd11 \u53d6\u5f97\u65b9\u5f0f</div><div class="m-dex-craft-mats">' + esc(exa.short) + '</div></div>');
    if (!(exa && exa.short && d.cardTier >= 4)) parts.push(cardSourceHTML(id));   
    parts.push(craftInfoHTML(id));
    parts.push(shopInfoHTML(id));
    var mobs = _dropBy[id];
    if (mobs && mobs.length) {
      var more = mobs.length > DROP_LIST_CAP;
      parts.push('<div class="m-dex-craft"><div class="m-dex-craft-h">\ud83d\udc79 \u602a\u7269\u6389\u843d</div><div class="m-dex-craft-mats">' +
        mobs.slice(0, DROP_LIST_CAP).map(function (m) { return esc(m.n) + ' ' + fmtPct(m.pct) + '%'; }).join('\u3001') + (more ? ' \u2026\u7b49 ' + mobs.length + ' \u7a2e' : '') + '</div></div>');
    }
    var tiers = boxTiersOf(id);
    if (tiers && tiers.length) {
      parts.push('<div class="m-dex-craft"><div class="m-dex-craft-h">\ud83c\udf81 \u5bf6\u7bb1\u958b\u51fa</div><div class="m-dex-craft-mats">\u958b\u300c' + tiers.map(esc).join('\uff0f') + '\u300d\u96a8\u6a5f\u7372\u5f97\uff0c\u6bcf\u958b\u6d88\u8017 1 \u9846 \u9f9c\u88c2\u4e4b\u6838\uff08\u5bf6\u7bb1\u7531\u788e\u7247\u5408\u6210\uff1b\u788e\u7247\uff0f\u9ad8\u7d1a\u5bf6\u7bb1\u7531\u5c0d\u61c9\u72e9\u7375\u5340\u602a\u7269\u6389\u843d\uff09</div></div>');
    }
    var ts = (exa && exa.short) ? null : trialSourceOf(id);   
    if (ts) parts.push('<div class="m-dex-craft"><div class="m-dex-craft-h">\ud83c\udf93 \u8a66\u7149\uff0f\u514c\u63db</div><div class="m-dex-craft-mats">' + esc(ts) + '</div></div>');
    if (d.slot === 'doll') parts.push('<div class="m-dex-craft"><div class="m-dex-craft-h">\ud83c\udf8e \u9b54\u6cd5\u5a03\u5a03</div><div class="m-dex-craft-mats">\u958b\u300c\u9b54\u6cd5\u5a03\u5a03\u7684\u888b\u5b50\uff0f\u9ad8\u7d1a\u9b54\u6cd5\u5a03\u5a03\u7684\u76d2\u5b50\u300d\u96a8\u6a5f\u53d6\u5f97\uff0c\u6216\u7531\u4f4e\u4e00\u968e\u5a03\u5a03\u5408\u6210\u3002\u888b\u5b50\u7528\u91cd\u8907\u300c\u9280\u5361\u300d\u514c\u63db\u3001\u76d2\u5b50\u7528\u91cd\u8907\u300c\u91d1\u5361\u300d\u514c\u63db\uff08\u9700\u8a72\u602a\u5361\u7247\u5716\u9451\u5df2\u958b\u5230\u91d1\u968e\uff09\u3002</div></div>');
    var body = parts.filter(Boolean).join('');
    var cl = CL(), csec = '';
    if (cl) {
      var ie = cl.itemEra(id), ctxt = ie < 0 ? '\u7d93\u5178\u6a21\u5f0f<b>\u62ff\u4e0d\u5230</b>\uff08\u907a\u7269\u3001\u9b54\u6cd5\u5a03\u5a03\u3001\u65b0\u589e\u7684\u7269\u54c1\u7b49\u7576\u5e74\u9084\u6c92\u6709\u7684\u6771\u897f\uff1a\u4e0d\u6703\u6389\u3001\u5546\u5e97\u4e0d\u8ce3\uff09\u3002'
        : ie === 1 ? '\u7d93\u5178\u6a21\u5f0f\u8981\u5230<b>\u9ed1\u5996\u4e09\u90e8\u66f2</b>\u624d\u6703\u6389\u843d\uff0f\u8ca9\u552e\uff08\u5e8f\u7ae0\u9084\u6c92\u6709\u9ed1\u6697\u5996\u7cbe\u7684\u6b66\u5668\u8207\u6c34\u6676\uff09\u3002'
        : '\u7d93\u5178\u6a21\u5f0f\u7167\u5e38\u53ef\u4ee5\u53d6\u5f97\uff08\u6389\u843d\u6a5f\u7387\u8207\u4e00\u822c\u6a21\u5f0f\u76f8\u540c\uff1b\u53ea\u80fd\u5728\u7576\u6642\u5df2\u958b\u653e\u7684\u5730\u5716\u6253\u5230\uff09\u3002';
      csec = '<div class="m-dex-craft"><div class="m-dex-craft-h">\u2694 \u7d93\u5178\u6a21\u5f0f</div><div class="m-dex-craft-mats">' + ctxt + '</div></div>';
    }
    if (body) return body + csec;
    return '<div class="m-dex-craft"><div class="m-dex-craft-mats" style="color:#94a3b8;">\u76ee\u524d\u6c92\u6709\u56fa\u5b9a\u53d6\u5f97\u9014\u5f91</div></div>' + csec;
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

  
  var IT_TYPE = { wpn: '\u6b66\u5668', arm: '\u9632\u5177', acc: '\u98fe\u54c1', pot: '\u85e5\u6c34', scroll: '\u5377\u8ef8', skillbk: '\u9b54\u6cd5\u66f8', misc: '\u9053\u5177', etc: '\u9053\u5177' };
  var IT_SLOT = { helm: '\u982d\u76d4', armor: '\u76d4\u7532', shin: '\u811b\u7532', tshirt: '\u5167\u8863', boots: '\u9577\u9774', gloves: '\u624b\u5957', shield: '\u76fe\u724c', cloak: '\u6597\u7bf7', belt: '\u8170\u5e36', ring: '\u6212\u6307', amulet: '\u9805\u934a', ear: '\u8033\u74b0', ear1: '\u8033\u74b0', ear2: '\u8033\u74b0', pet: '\u5bf5\u7269\u88dd\u5099', petwpn: '\u5bf5\u7269\u6b66\u5668', petarm: '\u5bf5\u7269\u9632\u5177', doll: '\u5a03\u5a03', eye: '\u9b54\u773c',
    rem_claw: '\u5e2d\u7433\u907a\u9ab8', rem_eye: '\u5e2d\u7433\u907a\u9ab8', rem_blood: '\u5e2d\u7433\u907a\u9ab8', rem_flesh: '\u5e2d\u7433\u907a\u9ab8', rem_heart: '\u5e2d\u7433\u907a\u9ab8', rem_bone: '\u5e2d\u7433\u907a\u9ab8', rem_fang: '\u5e2d\u7433\u907a\u9ab8', rem_scale: '\u5e2d\u7433\u907a\u9ab8' };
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
    if (!d) return '<div class="m-dex-hint">\u67e5\u7121\u6b64\u7269\u54c1\u8cc7\u6599\u3002</div>';
    var icon = '';
    try { icon = (typeof getIconUrl === 'function') ? getIconUrl(d) : ''; } catch (e) {}
    var img = icon ? '<img class="m-dex-iimg" src="' + esc(icon) + '" alt="" onerror="this.style.display=\'none\'">' : '';
    var nameCls = d.legend ? ' c-legend' : '';
    var head = opts.noHead ? '' : ('<div class="m-dex-ihead">' + img + '<div class="m-dex-iname-big' + nameCls + '">' + esc(d.n) + '</div></div>');
    var handTxt = (d.type === 'wpn' && typeof isTwoHandedWpn === 'function') ? ('\u30fb' + (isTwoHandedWpn(d) ? '\u96d9\u624b' : '\u55ae\u624b')) : '';   
    var typeLine = '<div style="color:#94a3b8;font-size:12px;margin:2px 0 4px;">' + esc(IT_TYPE[d.type] || d.type || '\u9053\u5177') + (d.slot ? '\u30fb' + esc(d.armguard ? '\u81c2\u7532' : (IT_SLOT[d.slot] || d.slot)) : '') + handTxt + '</div>';
    
    
    var gameHTML = '';
    try { if (typeof buildItemDescHTML === 'function') gameHTML = buildItemDescHTML(_baseInst(id)); } catch (e) {}
    if (!gameHTML) gameHTML = d.d || '';
    var body = gameHTML ? '<div style="line-height:1.8;margin:4px 0;">' + withClassNames(gameHTML) + '</div>' : '';
    
    var spdLine = '';
    if (d.type === 'wpn') {
      var spd = (d.spd != null) ? d.spd : 1.0;
      spdLine = '<div style="line-height:1.8;margin:4px 0;"><span class="text-orange-300">\u653b\u64ca\u901f\u5ea6: \u6bcf ' + spd + ' \u79d2\u4e00\u6b21\uff08\u6578\u503c\u8d8a\u4f4e\u653b\u64ca\u8d8a\u5feb\uff09</span></div>';
    }
    var priceLine = d.p ? '<div class="m-dex-craft-mats" style="color:#cbd5e1;">\u8ce3\u5e97\u50f9\uff1a' + Math.floor(d.p * 0.3).toLocaleString() + ' \u91d1\u5e63</div>' : '';
    
    
    var bmLine = '';
    var bm = (window.AFK_BM && AFK_BM.itemInfo) ? AFK_BM.itemInfo(id) : null;
    if (bm && bm.max) bmLine = '<div class="m-dex-craft-mats" style="color:#cbd5e1;">\u9ed1\u5e02\u6210\u4ea4\u50f9\uff1a<b style="color:#fde047;">' + bm.min.toLocaleString() + ' ~ ' + bm.max.toLocaleString() + '</b> \u91d1\u5e63</div>';
    else if (bm && bm.deny === 'relic') bmLine = '<div class="m-dex-craft-mats" style="color:#94a3b8;">\u9ed1\u5e02\u6210\u4ea4\u50f9\uff1a\u907a\u7269\u4e0d\u80fd\u7528\u91d1\u5e63\u6536\u8cfc\uff0c\u8981\u5728\u9ed1\u5e02\u7528\u9f8d\u947d\u641c\u7d22</div>';
    else if (bm && bm.deny) bmLine = '<div class="m-dex-craft-mats" style="color:#94a3b8;">\u9ed1\u5e02\u6210\u4ea4\u50f9\uff1a\u4e0d\u53ef\u6307\u5b9a\u6536\u8cfc</div>';
    
    var acq = '';
    var exAcq = itemAcquireOf(id);
    var tiers = boxTiersOf(id);
    if (exAcq && exAcq.short) acq += '<div class="m-dex-craft"><div class="m-dex-craft-h">\ud83d\udd11 \u53d6\u5f97\u65b9\u5f0f</div><div class="m-dex-craft-mats">' + esc(exAcq.short) + '</div></div>';
    if (tiers && tiers.length) acq += '<div class="m-dex-craft"><div class="m-dex-craft-h">\ud83c\udf81 \u5bf6\u7bb1\u958b\u51fa</div><div class="m-dex-craft-mats">\u958b\u300c' + tiers.map(esc).join('\uff0f') + '\u300d\u96a8\u6a5f\u7372\u5f97\uff08\u6bcf\u958b\u6d88\u8017 1 \u9846 \u9f9c\u88c2\u4e4b\u6838\uff09</div></div>';
    var ts2 = (exAcq && exAcq.short) ? null : trialSourceOf(id);
    if (ts2) acq += '<div class="m-dex-craft"><div class="m-dex-craft-h">\ud83c\udf93 \u8a66\u7149\uff0f\u514c\u63db</div><div class="m-dex-craft-mats">' + esc(ts2) + '</div></div>';
    if (!(exAcq && exAcq.short) && !(tiers && tiers.length) && !ts2 && !hasFixedSource(id)) acq += '<div class="m-dex-craft"><div class="m-dex-craft-mats" style="color:#94a3b8;">\u53d6\u5f97\u65b9\u5f0f\uff1a\u76ee\u524d\u6c92\u6709\u56fa\u5b9a\u53d6\u5f97\u9014\u5f91</div></div>';
    var _tc = trialClassOf(id);
    var trialLine = _tc ? '<div class="m-dex-craft" style="margin:4px 0;border-left:3px solid #b45309;padding-left:7px;"><div class="m-dex-craft-h">\ud83d\udd12 \u8077\u696d\u9650\u5b9a</div><div class="m-dex-craft-mats">\u53ea\u6709 <b>' + _tc.join('\uff0f') + '</b> \u64ca\u6bba\u5c0d\u61c9\u602a\u7269\u624d\u6703\u6389\u843d\uff08\u5176\u4ed6\u8077\u696d\u6253\u540c\u4e00\u96bb\u602a\u4e0d\u6703\u6389\uff09\u3002</div></div>' : '';
    
    if (_dropBy === null) buildDropBy();
    
    
    var dl = _dropBy[id] || [];
    var dropList = '';
    if (dl.length) {
      dropList = '<div class="m-dex-craft"><div class="m-dex-craft-h">\ud83d\udc79 \u8ab0\u6703\u6389\u9019\u4ef6</div><table class="m-dex-drops">' +
        dl.slice(0, DROP_LIST_CAP).map(function (m) {
          return '<tr><td><span class="m-dexlink" data-dexq="' + esc(m.n) + '">' + esc(m.n) + '</span> <span class="m-dex-ik">Lv' + m.lv + '</span></td>' +
            '<td class="m-dex-pct">' + fmtPct(m.pct) + '%</td></tr>';
        }).join('') + '</table>' +
        (dl.length > DROP_LIST_CAP ? '<div class="m-dex-craft-mats" style="margin-top:4px;">\u2026\u7b49 ' + dl.length + ' \u7a2e\u602a\u7269</div>' : '') + '</div>';
    }
    var tail = dl.length ? '<button class="m-dex-pop-search" data-item="' + esc(d.n) + '">\ud83d\udd0d \u67e5\u6709\u54ea\u4e9b\u602a\u6703\u6389\u9019\u4ef6</button>' : '';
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
    var modeLabel = mult >= 7 ? '\uff08\u5e2d\u7433\u5922\u57df\u93e1 ×7\u30fb\u88dd\u5099 50% \u795d\u798f\uff09' : (mult >= 5 ? '\uff08\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c ×5\uff09' : (mult > 1 ? '\uff08\u5e2d\u7433\u7684\u4e16\u754c ×3\uff09' : ''));
    var m = h.mob;
    var tags = '';
    if (m.boss) tags += '<span class="m-dex-tag tag-boss">BOSS</span>';
    if (m.hard) tags += '<span class="m-dex-tag tag-hard">\u786c\u76ae</span>';
    var cEra = mobClassicEra(h); tags += classicTag(cEra);
    var cMode = (typeof mult === 'string' && mult.charAt(0) === 'c') ? Number(mult.slice(1)) : null;
    if (cMode !== null) mult = 1;
    var dmg = m.dmg ? (m.dmg[0] + '~' + m.dmg[1]) : '-';
    var gold = (m.goldMin != null) ? (fmt(m.goldMin) + '~' + fmt(m.goldMax)) : '-';
    var stats = '<div class="m-dex-stats">' +
      st('\u7b49\u7d1a', m.lv) + st('\u5c6c\u6027', ELE[m.e] || m.e || '\u7121') + st('\u7a2e\u65cf', m.race || '-') + (window.LineageMobTags ? st('\u6a19\u7c64', window.LineageMobTags.names(m).join('\u3001') || '-') : '') + st('\u884c\u70ba', m.beh || '-') +
      st('HP', fmt(m.hp)) + st('\u653b\u64ca', dmg) + st('\u547d\u4e2d', m.hit != null ? m.hit : '-') +
      st('AC', m.ac != null ? m.ac : '-') + st('\u9b54\u9632', m.mr != null ? m.mr : '-') +
      st('\u7d93\u9a57', fmt(m.exp)) + st('\u91d1\u5e63', gold) + '</div>';
    var mapNames = h.maps;
    if (cMode !== null && CL()) mapNames = (h.mapIds || []).filter(function (v) { var e = CL().mapEra(v); return e === null || (e >= 0 && e <= cMode); }).map(function (v) { return mapNameOf(v); }).filter(function (n, i, a) { return a.indexOf(n) === i; });   
    var mapsHTML = mapNames.length
      ? mapNames.map(function (nm) {
          var link = '<span class="m-dex-maplink" data-map="' + esc(nm) + '">' + hl(nm, q) + '</span>';
          var ent = hiddenEntryOf(nm) || castleEntryOf(nm);   
          return link + (ent ? '<span class="m-dex-hidden-entry">\uff08' + esc(ent) + '\uff09</span>' : '');
        }).join('\u3001')
      : '\u2014';
    var cl = CL(), dropList = h.drops;
    if (cMode !== null && cl) dropList = dropList.filter(function (d) { var e = cl.itemEra(d[0]); return e >= 0 && e <= cMode; });
    var dropsHTML = dropList.length
      ? '<table class="m-dex-drops"><tbody>' + dropList.map(function (d) {
          var pct = d[4] ? d[2] : d[2] * mult; if (pct > 100) pct = 100;
          var tag = d[3] ? ' <span class="m-dex-droptag">' + esc(d[3]) + '</span>' : '';
          if (d[4] && mult > 1) tag += ' <span class="m-dex-droptag">\u4e0d\u5403\u500d\u7387</span>';
          if (cl && cMode === null) { var ie = cl.itemEra(d[0]); if (ie < 0) tag += ' <span class="m-dex-droptag" style="color:#a8a29e">\u7d93\u5178\u4e0d\u6389</span>'; else if (ie === 1) tag += ' <span class="m-dex-droptag" style="color:#fcd34d">\u7d93\u5178\u4e09\u90e8\u66f2\u8d77</span>'; }
          
          var forced = (typeof trialForced100 === 'function') && trialForced100(d[0]);
          return '<tr>' +
            '<td><span class="m-dex-iname" data-id="' + esc(d[0]) + '" title="\u770b\u8a73\u60c5">' + hl(d[1], q) + '</span>' + tag + '</td>' +
            '<td class="m-dex-pct">' + (forced ? '\u63a5\u53d6\u5f8c\u5fc5\u6389' : fmtPct(pct) + '%') + '</td>' +
            '</tr>';
        }).join('') + '</tbody></table>'
      : '<div class="m-dex-nodrop">\u7121\u5c08\u5c6c\u6389\u843d\u8868</div>';
    return '<div class="m-dex-card">' +
      '<div class="m-dex-name">' + hl(m.n, q) + ' ' + tags + '</div>' + stats +
      '<div class="m-dex-sub">\u51fa\u6c92\u5730\u5716</div><div class="m-dex-maps">' + mapsHTML + '</div>' +
      '<div class="m-dex-sub">\u6389\u843d' + (cMode !== null ? '\uff08\u7d93\u5178\u6a21\u5f0f\u30fb' + (cMode ? '\u9ed1\u5996\u4e09\u90e8\u66f2' : '\u5e8f\u7ae0') + '\uff1a\u53ea\u5217\u9019\u500b\u6642\u4ee3\u6703\u6389\u7684\uff1b\u6a5f\u7387\u8207\u4e00\u822c\u76f8\u540c\uff09' : modeLabel) + '</div>' + dropsHTML +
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
    b.textContent = '\ud83d\udcd6 \u602a\u7269 / \u6389\u843d\u67e5\u8a62';
    b.addEventListener('click', openModal);
    var nt = document.createElement('button');
    nt.id = 'm-dex-newtab';
    nt.type = 'button';
    nt.className = 'btn py-4 bg-amber-700 hover:bg-amber-600 border-amber-500 m-dex-entry-newtab';
    nt.textContent = '\u2197';
    nt.title = '\u5728\u65b0\u5206\u9801\u958b\u555f\u6389\u843d\u67e5\u8a62';
    nt.setAttribute('aria-label', '\u5728\u65b0\u5206\u9801\u958b\u555f\u6389\u843d\u67e5\u8a62');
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
      row.innerHTML = '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">\ud83d\udd0c \u5916\u639b</div>' +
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
    { id: 'dropmult', title: '\ud83d\udd2e \u6389\u843d\u500d\u7387\uff1a\u5e2d\u7433\u7684\u4e16\u754c ×3\u3001\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c ×5\u3001\u6069\u8cdc\u602a ×10\u3001\u5e2d\u7433\u5922\u57df\u93e1 ×7', keys: ['\u6389\u843d\u500d\u7387', '\u500d\u7387', '\u5e2d\u7433\u7684\u4e16\u754c', '\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c', '\u7d93\u5178\u6a21\u5f0f', '\u6069\u8cdc\u602a', '\u6069\u8cdc'], lines: [
      '<b>\u602a\u7269\u5361\u4e0a\u986f\u793a\u7684\u662f\u300c\u4e00\u822c\u300d\u6389\u843d\u6a5f\u7387</b>\uff0c\u4e0b\u5217\u72c0\u614b\u6703\u6574\u9ad4\u653e\u5927\uff0f\u7e2e\u5c0f\uff1a',
      '<b>\u5e2d\u7433\u7684\u4e16\u754c</b>\uff1a\u88ab\u5e2d\u7433\u5316\u7684\u602a\u6389\u843d\u6a5f\u7387 <b>×3</b>\uff08<b>\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c</b> <b>×5</b>\uff09\uff1b\u5176\u4e2d\u300c\u6069\u8cdc\u602a\u300d\u66f4\u9ad8\uff0c<b>×10</b>',
      '<b>\u5e2d\u7433\u5922\u57df\u93e1</b>\uff1a\u6240\u6709\u602a\u90fd\u662f\u6069\u8cdc\u72c0\u614b\uff0c\u6389\u843d\u6a5f\u7387 <b>×7</b>\uff0c\u6389\u5230\u7684\u88dd\u5099 <b>50% \u795d\u798f</b>\uff1b\u984d\u5916\u6389\u843d\u898b\u4e0b\u65b9\u300c\u5e2d\u7433\u5922\u57df\u93e1\u7684\u984d\u5916\u6389\u843d\u300d',
      '<b>\u7d93\u5178\u6a21\u5f0f</b>\uff1a\u6389\u843d\u6a5f\u7387<b>\u8207\u4e00\u822c\u6a21\u5f0f\u5b8c\u5168\u76f8\u540c</b>\uff0c\u4e0d\u6253\u4efb\u4f55\u6298',
      '<b>\u6389\u843d\u7a2e\u985e\u4e0b\u4fee</b>\uff1a\u4e00\u6b21\u64ca\u6bba\u64f2\u4e2d\u7684\u7a2e\u985e\u53ea\u7d66 7 \u6210\uff08\u64f2\u4e2d 10 \u7a2e\u7d66 7 \u7a2e\u30013 \u7a2e\u7d66 2 \u7a2e\uff09\uff0c\u6389\u843d\u8868\u4e0a\u672c\u4f86\u5c31 100% \u7684\u5fc5\u6389\u7269\u54c1\u4e0d\u7b97\uff1b\u6240\u4ee5\u5be6\u969b\u62ff\u5230\u7684\u6bd4\u5361\u4e0a\u7684\u6a5f\u7387\u5c11\u4e00\u4e9b',
      '<b>\u56fa\u5b9a\u3001\u4e0d\u53d7\u500d\u7387\u5f71\u97ff\u7684\u4f8b\u5916</b>\uff1a\u602a\u7269\u5361\u7247\uff08\u666e\uff0f\u9280\uff0f\u91d1\u5361\uff09\u3001\u842c\u80fd\u85e5\uff08\u5c6c\u6027\u85e5\uff09\u3001\u9ed1\u9b54\u77f3\u3001\u9280\u7926\u77f3\uff08\u5404\u689d\u53e6\u6709\u6a19\u8a3b\uff09\uff1b\u5176\u9918\u602a\u5361\u6389\u843d\u90fd\u6703\u88ab\u500d\u7387\u653e\u5927\uff0f\u7e2e\u5c0f',
      '<b>\u5e2d\u7433\u7d50\u6676</b>\u6bd4\u8f03\u7279\u5225\uff1a\u6a5f\u7387\u7531\u602a\u7269\u7b49\u7d1a\u6c7a\u5b9a\uff0c\u5e2d\u7433\u7684\u4e16\u754c\u8207\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c\u90fd\u662f ×3\uff0c\u5e2d\u7433\u5922\u57df\u93e1\u4e0d\u52a0\u500d\uff1b\u4e0d\u5403\u300c\u6069\u8cdc\u602a ×10\u300d\uff1b\u7d93\u5178\u6a21\u5f0f\u8207\u5b83\u7121\u95dc\uff08\u7d93\u5178\u89d2\u8272\u9032\u4e0d\u4e86\u5e2d\u7433\u795e\u6bbf\uff09\u2014\u2014\u8a73\u898b\u4e0b\u65b9\u5e2d\u7433\u7d50\u6676\u90a3\u689d',
      '\u4e0a\u65b9\u7684\u300c<b>\u6389\u843d\u7387\u6a21\u5f0f</b>\u300d\u4e0b\u62c9\u53ef\u628a\u5e2d\u7433\u500d\u7387\u76f4\u63a5\u5957\u5230\u602a\u5361\u7684\u6389\u843d\u6578\u5b57'
    ] },
    { id: 'panacea', title: '\ud83e\uddea \u842c\u80fd\u85e5\uff08\u5c6c\u6027\u85e5\uff09', keys: ['\u842c\u80fd\u85e5', '\u5c6c\u6027\u85e5'], lines: [
      '\u689d\u4ef6\uff1a\u602a\u7269\u7b49\u7d1a 40 \u4ee5\u4e0a\u3001\u4e14\u4e0d\u662f\u8840\u76df',
      '\u4e00\u822c\u602a 0.01%\u3001\u982d\u76ee 1%\uff0c\u6389\u843d\u6642\u96a8\u6a5f\u7d66 \u529b\u91cf\uff0f\u654f\u6377\uff0f\u9ad4\u8cea\uff0f\u667a\u529b\uff0f\u7cbe\u795e\uff0f\u9b45\u529b \u842c\u80fd\u85e5\u4e4b\u4e00',
      '\u5922\u5e7b\u4e4b\u5cf6\u7684\u982d\u76ee\u4e0d\u8d70\u9019\u689d\uff0c\u6539\u8d70\u81ea\u5df1\u7684\u4e00\u822c\u6389\u843d\u8868\uff08\u641c\u8a72\u982d\u76ee\u53ef\u770b\u5230\u56fa\u5b9a\u6389\u7684\u842c\u80fd\u85e5\uff09',
      '\u6a5f\u7387\u56fa\u5b9a\uff0c<b>\u4e0d\u53d7</b>\u300c\u5e2d\u7433\u7684\u4e16\u754c ×3\u300d\u5f71\u97ff'
    ] },
    { id: 'sherine', title: '\ud83d\udd2e \u5e2d\u7433\u7d50\u6676\uff08\u5e2d\u7433\u7684\u4e16\u754c\u9650\u5b9a\uff09', keys: ['\u5e2d\u7433\u7d50\u6676'], lines: [
      '\u689d\u4ef6\uff1a\u958b\u555f\u300c\u5e2d\u7433\u7684\u4e16\u754c\u300d\u5f8c\uff0c\u88ab\u5e2d\u7433\u5316\u7684\u602a\u6389\uff08\u8840\u76df\u602a\u4e0d\u6389\uff1b\u6c92\u6709\u7b49\u7d1a\u4e0b\u9650\uff09',
      '\u6a5f\u7387\u76f4\u63a5\u7531<b>\u602a\u7269\u7b49\u7d1a</b>\u6c7a\u5b9a\uff1a<b>\u4e00\u822c\u602a \uff1d 0.001% × \u7b49\u7d1a</b>\u3001<b>\u982d\u76ee \uff1d 0.01% × \u7b49\u7d1a</b>',
      '\u4f8b\uff1aLv30 \u4e00\u822c\u602a 0.03%\u3001Lv60 \u4e00\u822c\u602a 0.06%\uff1bLv60 \u982d\u76ee 0.6%\u3001Lv100 \u982d\u76ee 1%',
      '\u500d\u7387\uff1a<b>\u5e2d\u7433\u7684\u4e16\u754c ×3</b>\u3001<b>\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c ×3</b>\u3001\u5e2d\u7433\u5922\u57df\u93e1\uff08\u542b\u88e1\u9762\u7684\u6642\u7a7a\u88c2\u7e2b\uff09\u4e0d\u52a0\u500d\uff1b<b>\u4e0d\u53d7</b>\u300c\u6069\u8cdc\u602a ×10\u300d\u5f71\u97ff',
      '<b>\u7d93\u5178\u6a21\u5f0f</b>\uff1a\u8207\u7d50\u6676\u7121\u95dc\u2014\u2014\u7d93\u5178\u89d2\u8272\u9032\u4e0d\u4e86\u5e2d\u7433\u795e\u6bbf\uff0c\u958b\u4e0d\u4e86\u5e2d\u7433\u7684\u4e16\u754c\uff0c\u4e5f\u5c31\u4e0d\u6703\u6389\u7d50\u6676',
      '\u7528\u9014\uff1a\u5e2d\u7433\u795e\u6bbf\u7684\u300c<b>\u4f0a\u5967</b>\u300d\u8655\uff0c1 \u9846\u63db 1 \u4ef6\u6307\u5b9a\u90e8\u4f4d\u7684<b>\u5e2d\u7433\u907a\u9ab8</b>\uff08\u8a5e\u7db4\u96a8\u6a5f\uff09'
    ] },
    { id: 'remains', title: '\ud83e\uddb4 \u5e2d\u7433\u907a\u9ab8\uff08\u5957\u88dd\u6548\u679c\u7684\u552f\u4e00\u4f86\u6e90\uff09', keys: ['\u5e2d\u7433\u907a\u9ab8', '\u907a\u9ab8', '\u4e4b\u722a', '\u4e4b\u773c', '\u4e4b\u8840', '\u4e4b\u8089', '\u4e4b\u5fc3', '\u4e4b\u9aa8', '\u4e4b\u7259', '\u4e4b\u9c57', '\u4f0a\u5967', '\u83c8\u514b\u5e0c\u7d72'], lines: [
      '<b>\u602a\u7269\u4e0d\u6703\u6389\u907a\u9ab8</b>\uff0c\u88dd\u5099\u4e0a\u4e5f\u4e0d\u6703\u518d\u81ea\u5df1\u9577\u51fa\u5e2d\u7433\u5957\u88dd\u8a5e\u7db4\u3002\u53d6\u5f97\u53ea\u6709\u4e00\u689d\u8def\uff1a',
      '<b>\u5e2d\u7433\u795e\u6bbf\u30fb\u4f0a\u5967</b>\uff1a<b>\u5e2d\u7433\u7d50\u6676 ×1</b> \u63db 1 \u4ef6\u6307\u5b9a\u90e8\u4f4d\u7684\u907a\u9ab8\uff088 \u90e8\u4f4d\u4efb\u9078\uff09\uff0c\u9644\u5e36\u7684\u5e2d\u7433\u5957\u88dd\u8a5e\u7db4<b>\u96a8\u6a5f\u4e00\u7a2e</b>\uff08\u5171 12 \u7d44\uff09',
      '\u907a\u9ab8\u88dd\u5728\u300c\u88dd\u5099\u300d\u5206\u9801\u6700\u4e0b\u9762\u7684\u5c08\u5c6c 8 \u683c\uff08\u4e4b\u722a\uff0f\u4e4b\u773c\uff0f\u4e4b\u8840\uff0f\u4e4b\u8089\uff0f\u4e4b\u5fc3\uff0f\u4e4b\u9aa8\uff0f\u4e4b\u7259\uff0f\u4e4b\u9c57\uff09\uff0c\u672c\u8eab\u6c92\u6709\u4efb\u4f55\u6578\u503c\u3001\u4e0d\u4f54\u8ca0\u91cd\u3001\u4e0d\u80fd\u5f37\u5316',
      '<b>\u540c\u4e00\u7d44\u540d</b>\u7684\u907a\u9ab8\u6e4a\u6eff <b>2\uff0f3\uff0f5</b> \u683c \u2192 \u767c\u52d5\u8a72\u5e2d\u7433\u5957\u88dd\u7684 2\uff0f3\uff0f5 \u4ef6\u6548\u679c\uff08\u6548\u679c\u5167\u5bb9\u898b\u5c0f\u767e\u79d1\u300c\u5e2d\u7433\u300d\u5206\u9801\uff09',
      '<b>\u4e00\u822c\u88dd\u5099\u4e0a\u7684\u820a\u8a5e\u7db4\u5df2\u4e0d\u518d\u8a08\u5165\u5957\u88dd\u4ef6\u6578</b>\uff08\u53ea\u662f\u7559\u8457\u986f\u793a\uff09\uff0c\u4e5f\u6c92\u8fa6\u6cd5\u8f49\u6210\u907a\u9ab8'
    ] },
    { id: 'blessscroll', title: '\u2726 \u8ce6\u4e88\u795d\u798f\u5377\u8ef8\uff08\u7b49\u7d1a 40 \u4ee5\u4e0a\u982d\u76ee\uff09', keys: ['\u8ce6\u4e88\u795d\u798f', '\u795d\u798f\u5377\u8ef8'], lines: [
      '\u689d\u4ef6\uff1a\u7b49\u7d1a 40 \u4ee5\u4e0a\u982d\u76ee\uff0c\u5922\u5e7b\u4e4b\u5cf6\u3001\u653b\u57ce\u5340\u9664\u5916',
      '\u8ce6\u4e88\u6b66\u5668\u795d\u798f\u5377\u8ef8 0.1%\u3001\u8ce6\u4e88\u76d4\u7532\u795d\u798f\u5377\u8ef8 0.1%\u3001\u8ce6\u4e88\u98fe\u54c1\u795d\u798f\u5377\u8ef8 0.01%',
      '\u6703\u53d7\u300c\u5e2d\u7433\u7684\u4e16\u754c ×3\u300d\u52a0\u6210'
    ] },
    { id: 'castscroll', title: '\ud83d\udcdc \u65bd\u6cd5\u5377\u8ef8\u6389\u843d\u6642\u8b8a\u795d\u798f\uff0f\u8a5b\u5492', keys: ['\u65bd\u6cd5\u5377\u8ef8', '\u8a5b\u5492'], lines: [
      '\u6253\u602a\u6389\u5230\u300c\u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8\u300d\u6216\u300c\u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8\u300d\u6642\uff0c<b>\u5404\u6709 1% \u8b8a\u6210\u300c\u795d\u798f\u7684\u300d\u30011% \u8b8a\u6210\u300c\u8a5b\u5492\u7684\u300d</b>\uff08\u5169\u8005\u4e92\u65a5\uff09\u3002',
      '\u300c\u5c0d\u98fe\u54c1\u65bd\u6cd5\u7684\u5377\u8ef8\u300d\u6c92\u6709\u9019\u500b\u96a8\u6a5f\uff08\u8981\u9760\u80af\u7279\u57ce\u4f0a\u8cfd\u99ac\u5229\u6216\u6d3b\u52d5\u53d6\u5f97\uff09\u3002\u795d\u798f\u7684\uff0f\u8a5b\u5492\u7684\u6548\u679c\u898b\u5c0f\u767e\u79d1\u300c\u5f37\u5316\u300d\u5206\u9801\u3002'
    ] },
    { id: 'fruit', title: '\ud83d\udc3e \u9032\u5316\u679c\u5be6\uff08\u5bf5\u7269\u9032\u5316\u7528\uff09', keys: ['\u9032\u5316\u679c\u5be6', '\u52dd\u5229\u679c\u5be6'], lines: [
      '<b>\u4e0d\u518d\u7531\u602a\u7269\u6389\u843d</b>\uff1a\u6539\u7531<b>\u4e9e\u4e01\u7684\u300c\u8afe\u65af\u300d\u88fd\u4f5c</b>\u2014\u2014\u9032\u5316\u679c\u5be6\uff1d\u5149\u660e\u7684\u9c57\u7247 ×100\uff0b\u7da0\u5bf6\u77f3 ×20\uff0b\u91d1\u5e63 20000\uff1b\u52dd\u5229\u679c\u5be6\uff08\u9032\u5316\u9ec3\u91d1\u9f8d\u7528\uff09\u53e6\u6709\u914d\u65b9\u3002',
      '\u9032\u5316\u73a9\u6cd5\uff08\u4e00\u822c\u578b\u614b Lv30\u2191 \u7528\u679c\u5be6\u9032\u5316\uff09\u898b\u5c0f\u767e\u79d1\u300c\u5e36\u5bf5\u7269\u300d\u5206\u9801\u3002'
    ] },
    { id: 'areadrop', title: '\ud83c\udf3f \u5340\u57df\u984d\u5916\u6389\u843d\uff08\u5996\u7cbe\u68ee\u6797\u5468\u908a\u3001\u7720\u9f8d\u6d1e\u7a74 1~3 \u6a13\uff09', keys: ['\u7c73\u7d22\u8389', '\u7cbe\u9748\u7389', '\u5143\u7d20\u77f3'], lines: [
      '\u8a72\u5340\u6240\u6709\u602a\uff1a\u7cbe\u9748\u7389 20%\uff1b\u7c97\u7cd9\u7684\u7c73\u7d22\u8389\u584a\uff0f\u5143\u7d20\u77f3 \u5404 2%',
      '\u5b78\u6703\u300c\u4e16\u754c\u6a39\u7684\u547c\u559a\u300d\u5247\u70ba \u7cbe\u9748\u7389 30%\uff1b\u7c97\u7cd9\u7684\u7c73\u7d22\u8389\u584a\uff0f\u5143\u7d20\u77f3 \u5404 3%',
      '\u6703\u53d7\u300c\u5e2d\u7433\u7684\u4e16\u754c ×3\u300d\u52a0\u6210'
    ] },
    { id: 'blackstone', title: '\u26cf \u9ed1\u9b54\u77f3\uff08\u9ed1\u6697\u5996\u7cbe\u7d20\u6750\uff09', keys: ['\u9ed1\u9b54\u77f3'], lines: [
      '\u6c89\u9ed8\u6d1e\u7a74\u5468\u908a\uff1a\u4e8c\u7d1a\u9ed1\u9b54\u77f3 20%\u3001\u4e09\u7d1a\u9ed1\u9b54\u77f3 10%\uff08\u5b78\u300c\u63d0\u7149\u9b54\u77f3\u300d\u63d0\u9ad8\u70ba 30%\uff0f15%\uff09',
      '\u5176\u4ed6\u91ce\u5916\uff0f\u5730\u76e3\uff1a\u9700\u5b78\u300c\u63d0\u7149\u9b54\u77f3\u300d\u624d\u6389\uff0c\u4e8c\u7d1a\u9ed1\u9b54\u77f3 1%\u3001\u4e09\u7d1a\u9ed1\u9b54\u77f3 0.5%\u3001\u56db\u7d1a\u9ed1\u9b54\u77f3 0.1%',
      '\u6a5f\u7387\u56fa\u5b9a\uff0c<b>\u4e0d\u53d7</b>\u5e2d\u7433\u4e16\u754c ×3 \u5f71\u97ff'
    ] },
    { id: 'silverore', title: '\ud83e\ude99 \u9280\u7926\u77f3\uff08\u9ed1\u6697\u5996\u7cbe\u88fd\u4f5c\u6750\u6599\uff09', keys: ['\u9280\u7926\u77f3'], lines: [
      '\u77f3\u982d\u9ad8\u5d19\uff0f\u92fc\u9435\u9ad8\u5d19\uff1a100%',
      '\u4f8f\u5112\uff0f\u4f8f\u5112\u6230\u58eb\uff0f\u9ed1\u9a0e\u58eb\uff0f\u54c8\u67cf\u54e5\u5e03\u6797\uff0f\u8725\u8734\u4eba\uff1a\u5404 50%'
    ] },
    { id: 'dragonegg', title: '\ud83d\udc09 \u5e7c\u9f8d\u86cb\uff08\u56db\u5927\u9f8d\u6389\u843d·\u5b75\u9f8d\u5bf5\uff0f\u5f15\u4f86\u6797\u5fb7\u62dc\u723e\uff09', keys: ['\u5e7c\u9f8d\u86cb', '\u9811\u76ae\u5e7c\u9f8d\u86cb', '\u6dd8\u6c23\u5e7c\u9f8d\u86cb', '\u6797\u5fb7\u62dc\u723e', '\u9811\u76ae\u9f8d', '\u6dd8\u6c23\u9f8d'], lines: [
      '\u6253<b>\u56db\u5927\u9f8d</b>\uff08\u5b89\u5854\u745e\u65af\uff0f\u6cd5\u5229\u6602\uff0f\u5df4\u62c9\u5361\u65af\uff0f<b>\u6797\u5fb7\u62dc\u723e</b>\uff09\u6642\uff0c\u5404\u6709 <b>10%</b> \u6389\u300c\u9811\u76ae\u5e7c\u9f8d\u86cb\u300d\u3001\u53e6 <b>10%</b> \u6389\u300c\u6dd8\u6c23\u5e7c\u9f8d\u86cb\u300d\uff08\u5169\u9846\u5404\u81ea\u7368\u7acb\u5224\u5b9a\u3001\u53ef\u91cd\u8907\u53d6\u5f97\u3001\u4e0d\u5403\u7d93\u5178\u6389\u7387\uff09',
      '\u86cb\u53ef<b>\u76f4\u63a5\u5b75\u5316</b>\uff08\u5bf5\u7269\u4fdd\u7ba1\u672a\u6eff\u6642\uff09\uff1a<b>\u9811\u76ae\u5e7c\u9f8d\u86cb\u2192\u9811\u76ae\u9f8d</b>\u3001<b>\u6dd8\u6c23\u5e7c\u9f8d\u86cb\u2192\u6dd8\u6c23\u9f8d</b>\uff1b\u4e5f\u53ef<b>\u5b58\u9032\u5009\u5eab</b>\u6216\u8ce3\u6389',
      '\u8eab\u4e0a<b>\u5e36\u8457\u4efb\u4e00\u7a2e\u5e7c\u9f8d\u86cb</b>\u6642\uff0c\u65bc<b>\u4efb\u4f55\u91ce\u5916\u5730\u5716</b>\u6709<b>\u6975\u5fae\u5c0f\u6a5f\u7387</b>\u5237\u51fa\u96b1\u85cf BOSS \u98a8\u9f8d\u300c\u6797\u5fb7\u62dc\u723e\u300d\uff08Lv90\uff09\u2014\u2014\u5834\u4e0a\u6c92\u6709\u5176\u4ed6\u982d\u76ee\u6642\u624d\u51fa\u73fe\u3001\u540c\u6642\u6700\u591a\u4e00\u96bb\uff1b\u628a\u86cb<b>\u5168\u6578\u6536\u9032\u5009\u5eab\u6216\u8ce3\u5149</b>\u5f8c\u5373\u4e0d\u518d\u5f15\u4f86'
    ] },
    { id: 'pledgedrop', title: '\ud83c\udf81 \u653b\u57ce\u6575\u4eba\uff0f\u73a9\u5bb6 NPC \u984d\u5916\u6389\u843d\uff08\u651c\u5e36\u7269\uff09', keys: ['\u651c\u5e36\u7269', '\u767d\u76ee\u73a9\u5bb6', '\u73a9\u5bb6NPC', '\u73a9\u5bb6 NPC'], lines: [
      '<b>\u653b\u57ce\u6575\u4eba</b>\uff1a\u64ca\u6bba\u6642 <b>1%</b> \u6a5f\u7387\u984d\u5916\u6389\u4e00\u4ef6\u7269\u54c1',
      '<b>\u73a9\u5bb6 NPC\uff08\u770b\u8d77\u4f86\u50cf\u5176\u4ed6\u73a9\u5bb6\u7684\u4eba\u5f62\u602a\uff09</b>\uff1a\u6a5f\u7387<b>\u4f9d\u5c0d\u65b9\u6027\u5411\u503c</b>\u800c\u5b9a\u2014\u2014\u221230000 \u4ee5\u4e0b <b>10%</b>\u3001\u221220000~ 9%\u3001\u221210000~ 8%\u30010~\u22129999 <b>7%</b>\u3001+1~9999 6%\u3001+10000~ 5%\u3001+20000~ 4%\u3001+30000 \u4ee5\u4e0a <b>3%</b>',
      '\u6389\u4ec0\u9ebc\uff1a\u5f9e\u5e7e\u4e4e\u6240\u6709\u53ef\u6389\u7269\u4f9d\u7a00\u6709\u5ea6\u96a8\u6a5f\u62bd\uff08\u8d8a\u7a00\u6709\u8d8a\u96e3\u4e2d\u3001\u5e38\u898b\u7269\u6b0a\u91cd\u52a0\u500d\uff09',
      '\u62bd\u5230\u88dd\u5099\u4e00\u5b9a\u5e36\u5f37\u5316\uff1a\u591a\u5728 +0\uff5e\u8a72\u88dd\u5099\u5b89\u5b9a\u503c\uff1b\u8d85\u51fa\u5b89\u5b9a\u503c\u7684\u6a5f\u7387 +1 \u70ba 0.1%\u3001+2 0.01%\u3001+3 0.001%\u3001+4 0.0001%\u3002\u53e6 1% \u5e36\u300c\u795d\u798f\u7684\u300d',
      '\u26a0\ufe0f <b>\u653b\u57ce\u5340\u5167\u64ca\u6bba\u73a9\u5bb6 NPC \u4e00\u5f8b\u4e0d\u6389</b>'
    ] },
    { id: 'npcrelic', title: '\ud83c\udffa \u73a9\u5bb6 NPC \u6389\u907a\u7269\uff08\u7368\u7acb\u5224\u5b9a\uff09', keys: ['\u73a9\u5bb6NPC', '\u73a9\u5bb6 NPC', '\u767d\u76ee\u73a9\u5bb6', '\u907a\u7269'], lines: [
      '\u64ca\u6bba\u73a9\u5bb6 NPC \u6642\u53e6\u6709\u4e00\u6b21<b>\u5b8c\u5168\u7368\u7acb</b>\u7684\u5224\u5b9a\uff1a<b>0.001%</b> \u6a5f\u7387\u6389\u843d\u4e00\u4ef6\u907a\u7269',
      '<b>\u5f9e\u5168\u90e8\u907a\u7269\u88e1\u7b49\u6a5f\u7387\u62bd</b>\uff08\u4e0d\u770b\u7a00\u6709\u5ea6\u3001\u4e0d\u9650\u8a72\u602a\u5c08\u5c6c\uff09\uff0c\u6301\u6709<b>\u5e78\u904b\u66b4\u8d70\u5154\u8173</b>\u6642\u6a5f\u7387\u7ffb\u500d',
      '\u8207\u4e0a\u9762\u7684\u300c\u651c\u5e36\u7269\u300d\u4e92\u4e0d\u6392\u64e0\uff0c\u53ef\u80fd\u540c\u6642\u4e2d\uff1b<b>\u653b\u57ce\u5340\u5167\u4e0d\u6389</b>\u3002\u73a9\u6cd5\u8a73\u898b\u5c0f\u767e\u79d1\u300cPVP\uff0f\u6027\u5411\u503c\u300d\u5206\u9801'
    ] },
    { id: 'holyrelic', title: '\ud83c\udfdb\ufe0f \u8056\u5730\u907a\u7269\uff08\u62c9\u65af\u5854\u5df4\u5fb7\u50b3\u8aaa\u6b66\u5668\u6750\u6599\uff09', keys: ['\u8056\u5730\u907a\u7269', '\u8056\u5730\u7684\u907a\u7269', '\u6b7b\u4ea1\u9a0e\u58eb\u4e4b\u5370\u8a18'], lines: [
      '<b>\u53d6\u5f97\u2460</b>\uff1a\u6301\u6709\u300c\u6b7b\u4ea1\u9a0e\u58eb\u4e4b\u5370\u8a18\u300d\u6642\uff0c\u5728<b>\u62c9\u65af\u5854\u5df4\u5fb7\u5340\u57df</b>\u64ca\u6557<b>\u4efb\u4f55</b>\u602a\u7269\uff0c<b>0.1%</b> \u6a5f\u7387\u6389\u843d\uff08\u6b64\u689d\u4e0d\u5728\u56fa\u5b9a\u6389\u843d\u8868\u3001\u53ea\u80fd\u641c\u300c\u8056\u5730\u907a\u7269\u300d\uff09\u3002',
      '<b>\u53d6\u5f97\u2461</b>\uff1a<b>\u9ed1\u6697\u5996\u7cbe\u8056\u5730</b>\u7684\u602a\u7269\uff08\u5730\u7344\u5974\u96b8\uff0f\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u9b25\u58eb·\u6cd5\u5e2b·\u9a0e\u58eb\uff0f\u98df\u8150\u7378\uff0f\u7279\u63d0\u65af\uff0f\u7ffc\u9f8d\uff09\u56fa\u5b9a <b>0.5%</b> \u6389\uff08\u5728\u4e00\u822c\u6389\u843d\u8868\u5167\uff0c\u76f4\u63a5\u641c\u602a\u540d\u5373\u53ef\uff09\u3002',
      '\u300c\u6b7b\u4ea1\u9a0e\u58eb\u4e4b\u5370\u8a18\u300d\u54ea\u4f86\uff1a\u683c\u862d\u80af\u795e\u6bbf\uff0e\u9577\u8001\u4e4b\u5ba4\u7684\u516b\u4f4d\u9577\u8001\uff08\u9577\u8001\uff0e\u742a\u5a1c\u3001\u9577\u8001\uff0e\u5b89\u8fea\u65af\u3001\u9577\u8001\uff0e\u5df4\u5854\u65af\u3001\u9577\u8001\uff0e\u5df4\u6d1b\u65af\u3001\u9577\u8001\uff0e\u5df4\u9678\u5fb7\u3001\u9577\u8001\uff0e\u62c9\u66fc\u65af\u3001\u9577\u8001\uff0e\u6cf0\u746a\u65af\u3001\u9577\u8001\uff0e\u827e\u8fea\u723e\uff09\u5404 3% \u6389\u843d\u3002\u5370\u8a18\u53ea\u80fd\u6301\u6709\u4e00\u500b\uff0c\u4e0d\u80fd\u653e\u9032\u5009\u5eab\uff0c\u53ef\u4ee5\u8ce3\u7d66\u5546\u4eba\u3002',
      '\u7528\u9014\uff1a\u53ef\u7f85\u862d\u65af\uff08\u6c89\u9ed8\u6d1e\u7a74\uff09\u88fd\u4f5c\u62c9\u65af\u5854\u5df4\u5fb7\u4e94\u4ef6\u50b3\u8aaa\u6b66\u5668\uff08\u6bcf\u4ef6\u9700\u8056\u5730\u907a\u7269 ×100\uff09\u3002'
    ] },
    { id: 'dreamhell', title: '\ud83d\udd25 \u5e2d\u7433\u5922\u57df\u93e1\u7684\u984d\u5916\u6389\u843d\uff08\u6607\u83ef\u652f\u914d\u6750\u6599\uff09', keys: ['\u5e2d\u7433\u5922\u57df\u93e1', '\u5922\u8277\u7d50\u6676', '\u5730\u7344\u7cbe\u83ef', '\u6ec5\u9b54\u8511\u8996', '\u6607\u83ef\u652f\u914d', '\u5931\u53bb\u5149\u8f1d', '\u95c7\u9f8d\u7684\u62b5\u6297\u8005', '\u5883\u6ec5\u4ea1\u57df\u9470\u5319'], lines: [
      '\u5e2d\u7433\u5922\u57df\u93e1\u4e2d<b>\u7d93\u9a57 ×10\u3001\u91d1\u5e63 ×3</b>\uff1b\u4e00\u822c\u6389\u843d\u6a5f\u7387 <b>×7</b>\uff0c\u88dd\u5099\u6389\u843d <b>50% \u795d\u798f</b>\uff0c\u5e2d\u7433\u7d50\u6676\u4e0d\u52a0\u500d',
      '\u6bcf\u6bba\u4e00\u96bb 0.1% \u6389<b>\u9f8d\u4e4b\u947d\u77f3</b>\uff08\u4e00\u534a\u662f 1\uff5e499 \u96a8\u6a5f\u3001\u4e00\u534a\u662f 500\uff09',
      '<b>\u5922\u8277\u7d50\u6676</b>\uff1a\u4e00\u822c\u602a\u6a5f\u7387\u8ddf<b>\u5e2d\u7433\u7d50\u6676</b>\u4e00\u6a23\uff080.001% × \u602a\u7269\u7b49\u7d1a × \u968a\u4f0d\u4eba\u6578\uff0c\u6700\u591a\u7b97 16 \u4eba\uff09\u3001\u982d\u76ee\u5fc5\u6389 1 \u9846\uff5c<b>\u5730\u7344\u7cbe\u83ef</b>\uff1a\u982d\u76ee\u5fc5\u6389\uff5c<b>\u6ec5\u9b54\u8511\u8996\u6c34\u6676</b>\uff1aLv80 \u4ee5\u4e0a\u982d\u76ee\u5fc5\u6389\u4e00\u9846\uff08\u56db\u5c6c\u6027\u96a8\u6a5f\uff09\uff5c<b>\u6ec5\u9b54\u8511\u8996\u6c34\u6676\u788e\u7247</b>\uff1a\u4e00\u822c\u602a 1%\uff08100 \u500b\u5408 1 \u9846\uff09',
      '<b>\u767d\u91d1\u5361\u5168\u90e8\u6536\u96c6\u6eff</b>\u6642\uff1a\u6bcf\u6bba\u4e00\u96bb 0.05% \u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3\u30010.1% \u6607\u83ef\u652f\u914d\u788e\u7247',
      '<b>\u5931\u53bb\u5149\u8f1d\u7684\u25cb\u25cb\u788e\u7247</b>\uff1a\u4e00\u822c\u602a 1%\uff08\u96a8\u6a5f\u4e00\u7a2e\uff09\u3001\u982d\u76ee\u5fc5\u6389 5 \u500b\uff1b<b>\u95c7\u9f8d\u7684\u62b5\u6297\u8005\u610f\u5fd7\u50b3\u627f\u788e\u7247</b>\uff1a\u4e00\u822c\u602a 0.1%\u3001\u982d\u76ee\u5fc5\u6389 1 \u500b',
      '\u56db\u5927\u9f8d\u526f\u672c\u4efb\u4f55\u602a\uff1a<b>\u5883\u6ec5\u4ea1\u57df\u9470\u5319</b> \u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c 0.01%\u3001\u5e2d\u7433\u5922\u57df\u93e1 1%',
      '\u4ee5\u4e0a\u90fd\u662f\u689d\u4ef6\u89f8\u767c\uff0c<b>\u4e0d\u5217\u5728\u5404\u602a\u7684\u6389\u843d\u8868</b>\uff1b\u641c\u6750\u6599\u540d\u53ef\u770b\u5b8c\u6574\u53d6\u5f97\u65b9\u5f0f'
    ] },
    { id: 'soulstone', title: '\ud83d\udfe3 \u9748\u9b42\u77f3\u8207\u624b\u74b0\u6750\u6599\uff08\u9748\u9b42\u77f3\u8a13\u7df4\u6240\uff09', keys: ['\u9748\u9b42\u77f3', '\u9748\u9b42\u77f3\u788e\u7247', '\u6df1\u6df5\u9748\u9b42', '\u610f\u5fd7\u62b5\u6297\u7cbe\u83ef', '\u80e4\u9b42\u77f3', '\u624b\u74b0', '\u624e\u723e', '\u8d6b\u83f2', '\u5931\u53bb\u5149\u8292\u7684'], lines: [
      '<b>\u9748\u9b42\u77f3</b>\uff1aLv60 \u4ee5\u4e0a\u4e00\u822c\u602a 0.02%\u3001\u982d\u76ee 5% \u6389\u4e00\u9846\u96a8\u6a5f\u9748\u9b42\u77f3\uff1bLv60 \u4ee5\u4e0a\u4e00\u822c\u602a 2% \u6389<b>\u9748\u9b42\u77f3\u788e\u7247</b>\uff08\u91ce\u5916\u3001\u5730\u76e3\u3001\u50b2\u6162\u4e4b\u5854\uff1b\u653b\u57ce\u3001\u6642\u7a7a\u88c2\u75d5\u3001\u6697\u5922\u661f\u8ff4\u3001\u4e16\u754c\u738b\u3001\u591a\u4eba\u8a0e\u4f10\u4e0d\u6389\uff09',
      '<b>\u5931\u53bb\u5149\u8292\u7684\u50b3\u8aaa\u88dd\u5099</b>\uff1a\u6253\u5012\u6389\u843d\u8868\u88e1\u6709\u50b3\u8aaa\u88dd\u5099\u7684\u602a\u6642\uff0c\u53e6\u5916\u7167\u90a3\u4ef6\u7684\u6a5f\u7387 ×5\uff08\u6700\u591a 20%\uff09\u6389\uff1b\u5e2d\u7433\u795e\u6bbf\u7684<b>\u624e\u723e</b>\u6536\u788e\u7247\u6216\u9019\u4e9b\u88dd\u5099\u63db\u9748\u9b42\u77f3',
      '\u7528\u9748\u9b42\u77f3\u9032<b>\u9748\u9b42\u77f3\u8a13\u7df4\u6240</b>\u55ae\u6311\u90a3\u96bb\u982d\u76ee\uff1a\u6389\u843d\u8ddf\u539f\u672c\u4e00\u6a23\uff0c\u53e6\u5916<b>\u5fc5\u6389\u6df1\u6df5\u9748\u9b42</b>\uff08\u982d\u76ee\u7b49\u7d1a ÷ 4\uff0c\u6700\u5c11 5 \u500b\uff09\u30011% \u6389<b>\u610f\u5fd7\u62b5\u6297\u7cbe\u83ef</b>',
      '<b>\u6df1\u6df5\u9748\u9b42</b> 1,000 \u500b\uff1a\u5728\u5e2d\u7433\u795e\u6bbf\u7684<b>\u624b\u74b0\u5de5\u5320 \u8d6b\u83f2</b>\u63db\u4e00\u500b\u624b\u74b0\u6216\u4e00\u9846<b>\u80e4\u9b42\u77f3</b>\uff1b\u624b\u74b0\u6548\u679c\u8207\u5347\u968e\u898b\u5c0f\u767e\u79d1\u300c\u9748\u9b42\u77f3\u300d\u5206\u9801',
      '\u4ee5\u4e0a\u90fd\u662f\u689d\u4ef6\u89f8\u767c\uff0c<b>\u4e0d\u5217\u5728\u5404\u602a\u7684\u6389\u843d\u8868</b>\uff1b\u7d93\u5178\u6a21\u5f0f\u6c92\u6709'
    ] },
    { id: 'mio', title: '\ud83c\udccf \u5bc6\u5967\u788e\u7247\uff08\u5e2d\u7433\u5922\u57df\u93e1\uff09\u8207\u8056\u7d0b\uff08\u526f\u672c\u3001\u9748\u9b42\u77f3\u738b\uff09', keys: ['\u5bc6\u5967', '\u5bc6\u5967\u788e\u7247', '\u5bc6\u5967\u4e4b\u5361', '\u5854\u7f85', '\u8056\u7d0b'], lines: [
      '<b>\u5bc6\u5967\u788e\u7247</b>\uff1a\u5e2d\u7433\u5922\u57df\u93e1\u88e1\u4e00\u822c\u602a\u7269 0.001%\u3001\u982d\u76ee 0.1%\uff0c\u4e58\u968a\u4f0d\u4eba\u6578\uff08\u6700\u591a ×16\uff09\u300210 \u500b\u9ede\u4eae\u4e00\u5f35\u5bc6\u5967\u4e4b\u5361\u300120 \u500b\u5347\u6258\u7279\u300130 \u500b\u5347\u99ac\u8cfd\uff08\u898b\u5c0f\u767e\u79d1\u300c\u5bc6\u5967\u8207\u8056\u7d0b\u300d\u5206\u9801\uff09',
      '<b>\u8056\u7d0b</b>\uff1a\u526f\u672c\u88e1\u7684\u602a\u7269\u3001\u9748\u9b42\u77f3\u8a13\u7df4\u6240\u53eb\u51fa\u4f86\u7684\u738b\u3001\u9748\u9b42\u77f3\u540d\u55ae\u4e0a\u7684\u738b\uff1b\u6bcf\u500b\u5b57\u6bcd 0.0005%\uff5e0.001%\uff08\u8d8a\u5f37\u8d8a\u96e3\u6389\uff09\uff0c\u4e58\u968a\u4f0d\u4eba\u6578',
      '\u4ee5\u4e0a\u90fd\u662f\u689d\u4ef6\u89f8\u767c\uff0c<b>\u4e0d\u5217\u5728\u5404\u602a\u7684\u6389\u843d\u8868</b>\uff1b\u7d93\u5178\u6a21\u5f0f\u6c92\u6709'
    ] },
    { id: 'relic', title: '\ud83c\udffa \u907a\u7269\uff08\u5404\u602a\u5c08\u5c6c\u7684\u6975\u7a00\u6709\u88dd\u5099\uff09', keys: ['\u907a\u7269', 'relic', '\u907a\u7269\u6536\u96c6\u518a'], lines: [
      '<b>\u6bcf\u96bb\u602a\u7269\u5404\u6709\u4e00\u4ef6\u5c08\u5c6c\u907a\u7269</b>\uff0c\u64ca\u6bba\u6642 <b>0.0001%</b>\uff08\u767e\u842c\u5206\u4e4b\u4e00\uff09\u6a5f\u7387\u6389\u843d\u2014\u2014\u641c\u602a\u7269\u540d\uff0c\u8a72\u602a\u7684\u6389\u843d\u8868\u5c31\u6703\u5217\u51fa\u90a3\u4ef6\u907a\u7269',
      '\u6a5f\u7387<b>\u6703\u5403\u6389\u843d\u500d\u7387</b>\uff1a\u5e2d\u7433\u7684\u4e16\u754c <b>×3</b>\u3001\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c <b>×5</b>\u3001\u6069\u8cdc\u602a <b>×10</b>',
      function () {
        var on = !window.AFK_TOGGLES || AFK_TOGGLES.enabled('relicplus');
        return on && window.__afkRelicPlus
          ? '\u907a\u7269\u4e0d\u4f7f\u7528\u4e00\u822c\u5f37\u5316\u5377\u8ef8\u3002\u524d\u5f80<b>\u71c3\u67f3\u6751\u7684\u54c8\u746a\u5927\u5e2b</b>\u5f37\u5316\uff1a\u6b66\u5668\uff0f\u9632\u5177\u6700\u9ad8 +15\uff0c\u98fe\u54c1\u6700\u9ad8 +10\uff1b\u4e4b\u5f8c\u4f9d\u689d\u4ef6\u9032\u5165<b>\u6607\u83ef\u652f\u914d</b>\u3002+5\u3001+10 \u8207\u6607\u83ef\u968e\u6bb5\u7684\u5c08\u5c6c\u6548\u679c\uff0c\u4ee5\u7269\u54c1\u8aaa\u660e\u70ba\u6e96\u3002'
          : '\u907a\u7269\u4e0d\u4f7f\u7528\u4e00\u822c\u5f37\u5316\u5377\u8ef8\uff1b<b>\u907a\u7269\u5f37\u5316\u529f\u80fd\u76ee\u524d\u505c\u7528</b>\u3002\u5df2\u6301\u6709\u7684\u5f37\u5316\u907a\u7269\u8207\u6536\u85cf\u4ecd\u6703\u4fdd\u7559\u3002';
      },
      function () {
        var on = !window.AFK_TOGGLES || AFK_TOGGLES.enabled('relicaffix');
        return on && typeof window.__afkRelicAffix === 'function'
          ? '\u9996\u6b21\u53d6\u5f97\u7684\u907a\u7269\u7dad\u6301\u57fa\u672c\u7248\u672c\uff1b\u5df2\u6536\u9304\u5f8c<b>\u518d\u6b21\u6253\u5230</b>\u6642\uff0c<b>\u795d\u798f</b>\u8207<b>\u9060\u53e4\u7cfb\u8a5e\u7db4</b>\u5404\u6709 50% \u6a5f\u6703\uff0c\u6b66\u5668\u53e6\u6709 50% \u6a5f\u6703\u9644\u4e0a<b>\u5c6c\u6027\u8a5e\u7db4</b>\uff0c\u4e09\u8005\u5404\u81ea\u5224\u5b9a\uff08\u514c\u63db\u3001\u62bd\u734e\u62ff\u5230\u7684\u4e0d\u5e36\u8a5e\u7db4\uff09\u3002\u9ed1\u5e02\u8cb7\u5230\u7684\u662f\u57fa\u672c\u7248\u672c\u3002'
          : '<b>\u91cd\u8907\u907a\u7269\u8a5e\u7db4\u529f\u80fd\u76ee\u524d\u505c\u7528</b>\uff0c\u65b0\u53d6\u5f97\u7684\u907a\u7269\u4e0d\u6703\u56e0\u6b64\u9644\u4e0a\u795d\u798f\u3001\u9060\u53e4\u7cfb\u6216\u5c6c\u6027\u8a5e\u7db4\uff1b\u5df2\u6301\u6709\u7684\u8a5e\u7db4\u4fdd\u7559\u3002';
      },
      '<b>\u7b2c\u4e8c\u7a2e\u53d6\u5f97\u9014\u5f91\uff1a\u6f58\u6735\u62c9\u9ed1\u5e02</b>\u2014\u2014\u9ed1\u5e02\u63db\u8ca8\u6642\u5076\u723e\u6703\u4e0a\u67b6 +0 \u907a\u7269\uff0c\u7528\u8840\u9f8d\u947d\u8cfc\u8cb7\uff1b\u4e5f\u53ef\u4ee5\u5728\u9ed1\u5e02\u300c\u907a\u7269\u81ea\u9078\u300d\u5206\u9801\u7528\u8840\u9f8d\u947d\u6311\u3002\u73a9\u6cd5\u8a73\u898b\u5c0f\u767e\u79d1\u300c\u907a\u7269\u5e02\u5834\u300d\u5206\u9801',
      '\u80fd\u7d66\u54ea\u4e9b\u8077\u696d\u7528\uff0c\u4ee5\u88dd\u5099\u5361\u4e0a\u6a19\u793a\u7684\u8077\u696d\u70ba\u6e96',
      '\u53d6\u5f97\u4efb\u4f55\u907a\u7269\u6703\u767b\u9304\u300c<b>\u907a\u7269\u6536\u96c6\u518a</b>\u300d\uff08\u904a\u6232\u5167\u300c\u6536\u85cf\u300d\u9762\u677f\u7b2c 4 \u672c\uff1b\u9032\u5ea6\u4f9d\u4e00\u822c\uff0f\u7d93\u5178\u5169\u7a2e\u6a21\u5f0f\u5404\u81ea\u4e00\u4efd\u3001\u8207\u5009\u5eab\u540c\u898f\u5247\uff1b\u53ea\u8a18\u9304\u9032\u5ea6\u3001\u7121\u5168\u6536\u96c6\u52a0\u6210\uff09',
      '\u81ea\u52d5\u8ce3\u51fa<b>\u9810\u8a2d\u4fdd\u8b77\u907a\u7269</b>\u4e0d\u8ce3\uff08\u53ef\u5728\u81ea\u52d5\u8ce3\u51fa\u8a2d\u5b9a\u95dc\u9589\uff1b\u5c0d\u55ae\u4ef6\u8a2d\u300c\u6c38\u9060\u8ca9\u8ce3\u300d\u5247\u7167\u8ce3\uff09'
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
      '<summary><span class="m-dex-sp-label">\ud83d\udccb \u5168\u57df\u7279\u6b8a\u6389\u843d\u898f\u5247\uff08\u4f9d\u689d\u4ef6\u89f8\u767c\uff0c\u4e0d\u5217\u5728\u5404\u602a\u6389\u843d\u8868\u5167\uff09</span></summary>' +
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
          '<button id="m-dex-back" type="button" title="\u56de\u5230\u4e0a\u4e00\u6b65" aria-label="\u56de\u5230\u4e0a\u4e00\u6b65" style="display:none">\u25c0</button>' +
          '<span id="m-dex-inwrap">' +
            '<input id="m-dex-input" type="text" placeholder="\u641c\u5c0b \u602a\u7269 / \u5730\u5716 / \u6389\u843d\u7269 / \u7269\u54c1\u2026" autocomplete="off">' +
            '<button id="m-dex-clear" type="button" title="\u6e05\u9664" aria-label="\u6e05\u9664">\u2715</button>' +
          '</span>' +
          '<button id="m-dex-close" type="button" title="\u95dc\u9589">\u2715</button>' +
        '</div>' +
        '<div id="m-dex-sherine-row"><label for="m-dex-mode">\u6389\u843d\u7387\u6a21\u5f0f</label>' +
          '<select id="m-dex-mode"><option value="1">\u4e00\u822c\u6a21\u5f0f</option><option value="3">\u5e2d\u7433\u7684\u4e16\u754c\uff08×3\uff09</option><option value="5">\u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c\uff08×5\uff09</option><option value="7">\u5e2d\u7433\u5922\u57df\u93e1\uff08×7\uff09</option><option value="c0">\u2694 \u7d93\u5178\u6a21\u5f0f\u30fb\u5e8f\u7ae0</option><option value="c1">\u2694 \u7d93\u5178\u6a21\u5f0f\u30fb\u9ed1\u5996\u4e09\u90e8\u66f2</option></select></div>' +
        '<div id="m-dex-results"><div class="m-dex-hint">\u8f38\u5165 \u602a\u7269\u540d / \u5730\u5716 / \u6389\u843d\u7269 \u958b\u59cb\u641c\u5c0b\uff1b\u641c\u7269\u54c1\u540d\u53ef\u76f4\u63a5\u9ede\u770b\u8a73\u60c5</div></div>' +
        specialPanelHTML() +
      '</div>' +
      '<div id="m-dex-itempop"><div id="m-dex-itempop-card"><button id="m-dex-itempop-close" type="button" title="\u95dc\u9589" aria-label="\u95dc\u9589">\u2715</button><div id="m-dex-itempop-body"></div></div></div>';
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
      '#m-dex-special > summary::before{content:"\u25b8 ";color:#94a3b8;}',
      '#m-dex-special[open] > summary::before{content:"\u25be ";}',
      '#m-dex-special > summary:hover{color:#fde047;}',
      '.m-dex-sp-body{max-height:42vh;overflow-y:auto;padding:6px 12px 12px;}',
      '.m-dex-sp-item{margin-top:6px;border:1px solid #1e293b;border-radius:7px;background:#0f1a2e;overflow:hidden;}',
      '.m-dex-sp-item > summary.m-dex-sp-h{font-size:13px;font-weight:bold;color:#e2e8f0;padding:7px 10px;cursor:pointer;list-style:none;user-select:none;}',
      '.m-dex-sp-item > summary::-webkit-details-marker{display:none;}',
      '.m-dex-sp-item > summary.m-dex-sp-h::before{content:"\u25b8 ";color:#64748b;}',
      '.m-dex-sp-item[open] > summary.m-dex-sp-h::before{content:"\u25be ";}',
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
  if (T && T.register) T.register({ id: 'illufix', name: '\u5e7b\u8853\u58eb\u4fee\u88dc\uff08\u75bc\u75db\u7684\u6b61\u6109\u3001\u7acb\u65b9\uff1a\u71c3\u71d2\u3001\u7acb\u65b9\uff1a\u548c\u8ae7\u3001\u7c89\u788e\u80fd\u91cf\uff09', group: '\u904a\u6232\u73a9\u6cd5',
    desc: '\u75bc\u75db\u7684\u6b61\u6109\uff1a\u53d7\u5230\u50b7\u5bb3 \u221250%\u3001\u53cd\u5f48 100%\uff08\u5922\u57df\u93e1\u53cd\u5f48\u6e1b\u50b7\u5f8c\u7684\u50b7\u5bb3\uff09\uff0c\u4e26\u639b\u8755\u523b\u5370\u8a18\uff1b\u7acb\u65b9\uff1a\u71c3\u71d2\uff1a\u6bcf 2 \u79d2 5\uff5e50 \u706b\u50b7\u3001\u639b\u707c\u71b1\u5370\u8a18\uff0c\u6bcf\u6b21\u71c3\u71d2\u4ee5\u6253\u5f97\u6700\u91cd\u7684\u4e00\u96bb\u50b7\u5bb3 2 \u500d\u88dc\u8840\u3001\u56de 1 MP\uff1b\u7acb\u65b9\uff1a\u548c\u8ae7\uff1a\u6bcf\u6b21\u89f8\u767c\u5168\u968a\u56de MP 5 \u2192 15\uff1b\u7c89\u788e\u80fd\u91cf\uff1a\u6253\u7834\u76ee\u6a19\u7684\u9b54\u6cd5\u514d\u75ab' });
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
    try { if (typeof logCombat === 'function') logCombat('<span class="text-fuchsia-300 font-bold">\u3010\u7c89\u788e\u80fd\u91cf\u3011</span>' + who + '\u7c89\u788e\u4e86 ' + (t.n || '\u76ee\u6a19') + ' \u7684\u9b54\u6cd5\u514d\u75ab\u3002', 'magic'); if (typeof renderMobs === 'function') renderMobs(); } catch (e) {}
    return true;
  };
  var curTarget = function () { try { return typeof getTarget === 'function' ? getTarget() : null; } catch (e) { return null; } };
  if (typeof W.castSkill === 'function') {
    var oCastC = W.castSkill;
    W.castSkill = function (skId) {
      if (skId !== 'sk_illu_crush') return oCastC.apply(this, arguments);
      var t = curTarget(), r = oCastC.apply(this, arguments);
      if (r) breakMagic(t, '\u4f60');
      return r;
    };
  }
  if (typeof W.allyCastCrush === 'function') {
    var oAllyC = W.allyCastCrush;
    W.allyCastCrush = function (ally, s) {
      var isCrush = s && (s === DB.skills.sk_illu_crush || s.n === '\u7c89\u788e\u80fd\u91cf');
      var t = isCrush ? curTarget() : null, r = oAllyC.apply(this, arguments);
      if (isCrush && r) breakMagic(t, '\u5354\u529b·' + ((ally && ally._allyName) || '\u50ad\u5175'));
      return r;
    };
  }
  W.__afkCrushBreak = breakMagic;
  try { var cr = DB.skills.sk_illu_crush; if (cr && cr.d && cr.d.indexOf('\u9b54\u6cd5\u514d\u75ab') < 0) cr.d += '\u547d\u4e2d\u6642\u6253\u7834\u76ee\u6a19\u7684\u9b54\u6cd5\u514d\u75ab\u3002'; } catch (e) {}

  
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
