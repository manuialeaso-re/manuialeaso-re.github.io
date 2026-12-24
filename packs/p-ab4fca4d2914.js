 
;try{ 




try { Object.defineProperty(window, '__afkOnlineClosed', { value: true, writable: false, configurable: false }); } catch (e) { window.__afkOnlineClosed = true; }
(function () {
    'use strict';
    var LS = 'afk_toggle_';
    var registry = [];   
    var byId = {};       
    
    
    var lsCache = {};
    
    
    
    var MERGED_TO = 'dreamhell';
    var MERGED = {};
    ['illufix', 'magefix', 'knightshock', 'stunfix', 'hitstun', 'debuffresist', 'bossfoul', 'resonancenerf', 'callallycd',
     'relicfx', 'resist', 'statcap', 'offhandstats', 'petinherit'].forEach(function (id) { MERGED[id] = MERGED_TO; });
    MERGED.mech1031 = 'hiddenbonus';
    MERGED.starweaver = 'hiddenbonus';   
    
    var UI_GROUPS = {};
    
    
    var UI_SECTIONS = {
        
        '\u7248\u9762\u5fae\u8abf': ['uiscale'],
        '\u756b\u9762': ['invlist', 'eqlist', 'npclist'],
        '\u8cc7\u8a0a\u986f\u793a': ['notip', 'killlog'],
        '\u6548\u80fd\u8207\u7701\u96fb': ['fpscap', 'lowend', 'autoreload', 'synccompress']
    };
    Object.keys(UI_SECTIONS).forEach(function (group) { UI_SECTIONS[group].forEach(function (id) { UI_GROUPS[id] = group; }); });
    
    var RETIRED = { battlebuffs: 1, battlehud: 1, skillbar: 1, mapbar: 1, statusicon: 1, heartbeat: 1, fullsavecode: 1, reissueid: 1 };   
    function adjustable(r) { return !!r && !!UI_GROUPS[r.id] && !r.locked; }
    
    
    var RIFT = 'riftpack', RIFT_GROUPS = { '\u904a\u6232\u5167\u5bb9': 1, '\u904a\u6232\u73a9\u6cd5': 1, '\u904a\u6232\u5e73\u8861': 1, '\u96b1\u85cf\u898f\u5247': 1, '\u5287\u60c5': 1, '\u6210\u9577': 1 };

    function find(id) { return byId[id] || null; }
    var memo = Object.create(null), memoOk = true;
    function enabledRaw(id) {
        var r = find(id), def = r ? r.def : true;
        if (r && r.locked || RETIRED[id]) return false;
        if (window.__afkTestAnyToggle) { var tv = lsCache[id]; if (tv == null) { try { tv = localStorage.getItem(LS + id); } catch (e) {} } if (tv === '0') return false; if (tv === '1') return !(r && r.parent && !api.enabled(r.parent)); }   
        if (MERGED[id]) return api.enabled(MERGED[id]);
        if (r && r.parent && !api.enabled(r.parent)) return false;
        
        
        if (r && !adjustable(r) && r.id !== 'nobanner' && !window.__afkTestAnyToggle) return def;   
        var v;
        if (id in lsCache) v = lsCache[id];
        else { try { v = lsCache[id] = localStorage.getItem(LS + id); } catch (e) { memoOk = false; return def; } }
        return v === null ? def : v === '1';
    }

    
    
    
    var SEAL_NAME = '\u6b21\u5143\u88c2\u7e2b';
    var SEAL_ORDER = ['\u904a\u6232\u5167\u5bb9', '\u904a\u6232\u73a9\u6cd5', '\u96b1\u85cf\u898f\u5247', '\u904a\u6232\u4ecb\u9762', '\u67e5\u8a62\u8207\u8cc7\u8a0a', '\u81ea\u52d5\u5316', '\u6548\u80fd', '\u5b58\u6a94\u5de5\u5177', '\u7cfb\u7d71\u8207\u5176\u4ed6', '\u5176\u4ed6'];
    var SEAL = {};
    [
        'readability', 'autoreload', 'droplog', 'dropcount', 'worldchat', 'buyerprice', 'marketnocard', 'relicplus', 'relicfx', 'ttmi-items',
        'dreamhell', 'dreamstar', 'corrupt', 'cardplus', 'card-ascension', 'card-aura', 'rebirth', 'arts', 'uifix', 'castlewar', 'sets', 'polys',
        'maps', 'hitstun', 'ringany', 'resist', 'stunfix', 'mapsync', 'perf', 'perf-log', 'perf-logmerge', 'perf-mem', 'perf-dom', 'perf-tabs', 'perf-vfx',
        'perf-pot', 'perf-dex', 'perf-render', 'art-v3', 'fpscap', 'updatenotice', 'autoupdate', 'offlinenodeath', 'uiscale', 'mobile-scale', 'illufix',
        'lowend', 'hades', 'knightshock', 'batchenh', 'junkquest', 'itemguard', 'dollaffix', 'saintcloth', 'debuffresist', 'bossfoul', 'affixplus',
        'traitor', 'hiddenbonus', 'dropcap', 'giltas', 'rebirth-quest', 'matprice', 'screen', 'petinherit', 'poly-codex', 'craftinfo', 'hotbar',
        'npcspace', 'heartbeat', 'clickaway', 'staticglow', 'killlog', 'sherinedream', 'runes', 'redguard', 'kurthunt', 'loremain', 'lorehardin',
        'lorehalpas', 'wesenis', 'weslayer', 'wedragon', 'wekenn', 'wewinter', 'ghostship', 'regionboss', 'hunter', 'fate', 'callallycd',
        'resonancenerf', 'savelite', 'arrowsmith', 'radio', 'relicreroll', 'bosstrack', 'noviceecon', 'rift2', 'finaltiers', 'statcap',
        'offhandstats', 'art-v3-wings', 'batchopen', 'boxkey', 'guardring'
    ].forEach(function (id) { SEAL[id] = 1; });

    var api = {
        
        register: function (spec) {
            if (!spec || !spec.id || find(spec.id)) return;
            var entry = {
                id: spec.id,
                name: spec.name || spec.id,
                desc: spec.desc || '',
                group: spec.group || '\u5176\u4ed6',
                def: spec.def !== false,  
                locked: spec.locked || '', 
                parent: spec.parent || '',  
                seal: !!(spec.seal || SEAL[spec.id]),   
                adjustable: !!UI_GROUPS[spec.id],
                merged: MERGED[spec.id] || ''           
            };
            if (!entry.merged && entry.id !== RIFT && entry.def && !entry.locked && RIFT_GROUPS[entry.group]) { MERGED[entry.id] = RIFT; entry.merged = RIFT; }
            registry.push(entry); memo = Object.create(null);
            byId[entry.id] = entry;
        },
        
        
        
        enabled: function (id) {
            var m = memo[id];
            if (m !== undefined) return m;
            memoOk = true;
            var r = enabledRaw(id);
            if (memoOk) memo[id] = r;
            return r;
        },
        set: function (id, on) { if (!adjustable(find(id)) && id !== 'nobanner' && !window.__afkTestAnyToggle) return false;     memo = Object.create(null); try { localStorage.setItem(LS + id, on ? '1' : '0'); lsCache[id] = on ? '1' : '0'; return true; } catch (e) { return false; } },

        list: function () { return registry.slice(); },
        options: function () { return registry.filter(adjustable); },
        merged: function () { return Object.keys(MERGED); },
        openPanel: openPanel
    };
    window.AFK_TOGGLES = api;

    
    
    
    
    
    (function () {
        var BOOT = 'afk_classic_boot', RES = 'afk_classic_resume';
        var boot = false;
        try { boot = sessionStorage.getItem(BOOT) === '1'; } catch (e) {}
        var GATE = { '\u904a\u6232\u5167\u5bb9': 1, '\u904a\u6232\u73a9\u6cd5': 1, '\u5287\u60c5': 1, '\u6210\u9577': 1, '\u96b1\u85cf\u898f\u5247': 1, '\u904a\u6232\u5e73\u8861': 1 };
        var KEEP = {};   
        ('offline offlinenodeath offlinechase newbiepvp castlewar maps corrupt traditional wpnfix magefix stunfix autosupply autocancel hotcast ' +
         'retrial attrbatch cursebatch trackmaps bosstrack matwh redguard ' +
         
         
         'dreamhell sherinedream').split(' ').forEach(function (k) { KEEP[k] = 1; });
        var curP = function () { try { return (typeof player !== 'undefined' && player && player.cls) ? player : null; } catch (e) { return null; } };
        var isClassic = function () { var p = curP(); return p ? !!p.classicMode : boot; };
        var oEnabled = api.enabled;
        var inner = 0;   
        api.enabled = function (id) {
            if (inner) return oEnabled(id);
            var r;
            inner++; try { r = oEnabled(id); } finally { inner--; }
            if (!r || KEEP[id]) return r;
            var e = byId[id];
            if (!e || !GATE[e.group]) return r;
            return isClassic() ? false : r;
        };
        api.classicBoot = function () { return boot; };
        api.classicGated = function (id) { var e = byId[id]; return !!(e && GATE[e.group] && !KEEP[id]); };

        var switching = false;
        var cover = function (c) {
            try {
                if (document.getElementById('afk-classic-cover')) return;
                var d = document.createElement('div'); d.id = 'afk-classic-cover';
                d.style.cssText = 'position:fixed;inset:0;z-index:2147483600;background:#05070b;color:#a39a8e;display:flex;align-items:center;justify-content:center;font:15px/1.6 system-ui,sans-serif;text-align:center;padding:20px';
                d.textContent = c ? '\ud83d\udd70\ufe0f \u6b63\u5728\u5207\u63db\u6210\u7d93\u5178\u6a21\u5f0f\uff0c\u99ac\u4e0a\u9032\u5165\u89d2\u8272\u2026' : '\ud83d\udd04 \u6b63\u5728\u5207\u63db\u56de\u4e00\u822c\u6a21\u5f0f\uff0c\u99ac\u4e0a\u9032\u5165\u89d2\u8272\u2026';
                (document.body || document.documentElement).appendChild(d);
                setTimeout(function () { try { d.remove(); } catch (e) {} }, 20000);
            } catch (e) {}
        };
        
        var page = document.documentElement.dataset.playMode || '';
        var wrongPage = function (c) { return false; };   
        var relaunch = function (slot, c) {
            if (switching) return; switching = true;
            try { sessionStorage.setItem(BOOT, c ? '1' : '0'); sessionStorage.setItem(RES, JSON.stringify({ slot: slot, at: Date.now(), c: c })); } catch (e) { switching = false; return false; }
            cover(c);
            setTimeout(function () {
                if (wrongPage(c)) {
                    var u = new URL('index.html', location.href);
                    u.search = location.search; u.searchParams.delete('selectCharacter');
                    location.assign(u.href);
                } else location.reload();
            }, 50);
            return true;
        };
        api.classicRelaunch = relaunch;

        
        if (typeof window.loadGame === 'function') {
            var oLoad = window.loadGame;
            window.loadGame = function () {
                try {
                    var slot = (typeof currentSlot !== 'undefined') ? currentSlot : null;
                    var sp = (slot && typeof _roleReadSavePlayer === 'function') ? _roleReadSavePlayer(slot) : null;
                    if (sp && (!!sp.classicMode !== boot || wrongPage(!!sp.classicMode)) && relaunch(slot, !!sp.classicMode)) return;
                } catch (e) {}
                return oLoad.apply(this, arguments);
            };
        }
        
        setInterval(function () {
            if (switching) return;
            var p = curP(); if (!p || (!!p.classicMode === boot && !wrongPage(!!p.classicMode))) return;
            var gs = document.getElementById('game-screen'); if (!gs || gs.classList.contains('hidden')) return;
            try { if (typeof state !== 'undefined' && state && state.ff) return; } catch (e) {}
            try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
            relaunch(typeof currentSlot !== 'undefined' ? currentSlot : null, !!p.classicMode);
        }, 1500);

        
        var raw = null;
        try { raw = sessionStorage.getItem(RES); sessionStorage.removeItem(RES); } catch (e) {}
        var info = null; try { info = raw ? JSON.parse(raw) : null; } catch (e) {}
        if (info && info.slot && Date.now() - info.at < 3 * 60 * 1000) {
            if (document.body) cover(info.c); else document.addEventListener('DOMContentLoaded', function () { cover(info.c); });
            var tries = 0;
            var enter = function () {
                tries++;
                var ready = typeof slotSummary === 'function' && document.readyState === 'complete';
                var drop = function () { var d = document.getElementById('afk-classic-cover'); if (d) d.remove(); };
                if (!ready) { if (tries < 60) setTimeout(enter, 500); else drop(); return; }
                try {
                    if (!slotSummary(info.slot)) { drop(); return; }
                    currentSlot = info.slot;
                    window.loadGame();
                } catch (e) { try { console.warn('[AFK-toggles] \u7d93\u5178\u5207\u63db\u5f8c\u9032\u5165\u89d2\u8272\u5931\u6557\uff1a', e); } catch (e2) {} }
                setTimeout(drop, 600);
            };
            setTimeout(enter, 800);
        }
    })();
    
    try { if (!window.__afkCoreSrc) window.__afkCoreSrc = { recomputeStats: typeof recomputeStats === 'function' ? String(recomputeStats) : '' }; } catch (e) {}

    
    
    
    
    
    
    
    [
        { id: 'vfxnum15', name: '\u50b7\u5bb3\u6578\u5b57\u540c\u6642 15 \u500b\uff08\u820a\u7248\uff09', desc: '\u756b\u9762\u4e0a\u540c\u6642\u6700\u591a 15 \u500b\u50b7\u5bb3\u6578\u5b57\u3002\u4e0d\u52fe\uff1d\u6700\u591a 8 \u500b\uff08\u8f03\u7701\u96fb\uff0c\u624b\u6a5f\u8f03\u9806\uff09\u3002', group: '\u904a\u6232\u4ecb\u9762', def: false },
        { id: 'statlist', name: '\u80fd\u529b\u9762\u677f\u689d\u5217\u5f0f', desc: '\u4ee5\u689d\u5217\u65b9\u5f0f\u986f\u793a\u8a73\u7d30\u80fd\u529b\u3002', group: '\u904a\u6232\u4ecb\u9762', def: true },
        { id: 'uiscale', name: '\u96fb\u8166\u756b\u9762\u7e2e\u653e', desc: '\u4f9d\u8996\u7a97\u5927\u5c0f\u81ea\u52d5\u7e2e\u653e\uff0c\u4e5f\u53ef\u624b\u52d5\u8abf\u6574\u6bd4\u4f8b\u8207\u6846\u683c\u5927\u5c0f\u3002', group: '\u904a\u6232\u4ecb\u9762', def: true },
        { id: 'mobile-scale', name: '\u624b\u6a5f\u5b57\u9ad4\u8207\u8f15\u91cf\u986f\u793a', desc: '\u958b\u555f\u624b\u6a5f\u5b57\u9ad4\u5927\u5c0f\u53ca\u8f15\u91cf\u6a21\u5f0f\u8a2d\u5b9a\u3002', group: '\u904a\u6232\u4ecb\u9762', def: true },
        { id: 'noptr', name: '\u907f\u514d\u4e0b\u62c9\u91cd\u65b0\u6574\u7406', desc: '\u907f\u514d\u624b\u6a5f\u64cd\u4f5c\u6e05\u55ae\u6642\u8aa4\u89f8\u6574\u9801\u91cd\u65b0\u6574\u7406\u3002', group: '\u904a\u6232\u4ecb\u9762', def: true },
        { id: 'touchtip', name: '\u9577\u6309\u67e5\u770b\u8cc7\u6599', desc: '\u624b\u6a5f\u9577\u6309\u7269\u54c1\u6216\u6280\u80fd\u6642\u986f\u793a\u8a73\u7d30\u8cc7\u6599\u3002', group: '\u904a\u6232\u4ecb\u9762', def: true },
        { id: 'notip', name: '\u95dc\u9589\u7269\u54c1\u6ed1\u904e\u63d0\u793a', desc: '\u6ed1\u9f20\u79fb\u5230\u7269\u54c1\u4e0a\u4e0d\u5f48\u51fa\u8cc7\u6599\u6846\uff1b\u6280\u80fd\u8207\u624b\u6a5f\u9577\u6309\u8aaa\u660e\u4fdd\u7559\u3002', group: '\u904a\u6232\u4ecb\u9762', def: false },
        { id: 'clickaway', name: '\u9ede\u7a97\u5916\u95dc\u9589\u8cc7\u8a0a', desc: '\u9ede\u64ca\u7269\u54c1\u8cc7\u8a0a\u6846\u5916\u5074\u5373\u53ef\u95dc\u9589\u3002', group: '\u904a\u6232\u4ecb\u9762', def: true },
        { id: 'staticglow', name: '\u7279\u6b8a\u7269\u54c1\u56fa\u5b9a\u6de1\u5149', desc: '\u4f7f\u7528\u7a69\u5b9a\u7684\u6de1\u5149\u6a19\u793a\u7279\u6b8a\u7269\u54c1\u3002', group: '\u904a\u6232\u4ecb\u9762', def: true },
        
        { id: 'dollcursor', name: '\u95dc\u9589\u9b54\u6cd5\u5a03\u5a03\u6e38\u6a19', desc: '\u96b1\u85cf\u8ddf\u96a8\u6e38\u6a19\u7684\u9b54\u6cd5\u5a03\u5a03\u3002', group: '\u904a\u6232\u4ecb\u9762', def: true },
        { id: 'killlog', name: '\u5408\u4f75\u64ca\u6bba\u8207\u6389\u843d\u7d00\u9304', desc: '\u5c07\u540c\u6b21\u64ca\u6bba\u548c\u6389\u843d\u5408\u4f75\u6210\u4e00\u884c\u3002', group: '\u904a\u6232\u4ecb\u9762', def: true },
        { id: 'fpscap', name: '\u756b\u9762\u5e40\u7387\u4e0a\u9650', desc: '\u5957\u7528\u300c\u7701\u96fb\u6a21\u5f0f\u300d\u5167\u7684\u5e40\u7387\u4e0a\u9650\uff0c\u964d\u4f4e\u756b\u9762\u8017\u96fb\uff1b\u6230\u9b25\u8a08\u7b97\u7167\u5e38\u3002', group: '\u904a\u6232\u4ecb\u9762', def: true },
        { id: 'lowend', name: '\u81ea\u52d5\u7701\u96fb\u986f\u793a', desc: '\u9996\u6b21\u5075\u6e2c\u4f4e\u968e\u88dd\u7f6e\u6642\u81ea\u52d5\u5957\u7528\u7701\u96fb\u986f\u793a\uff0c\u4e4b\u5f8c\u53ef\u5728\u300c\u7701\u96fb\u6a21\u5f0f\u300d\u8abf\u6574\u3002', group: '\u904a\u6232\u4ecb\u9762', def: true },
        { id: 'riftpack', name: '\u6b21\u5143\u88c2\u7e2b', desc: '\u6b21\u5143\u88c2\u7e2b\u7684\u904a\u6232\u5167\u5bb9\u3001\u73a9\u6cd5\u3001\u5e73\u8861\u3001\u5287\u60c5\u8207\u8077\u696d\u9032\u5316\uff0c\u7d71\u4e00\u555f\u7528\u3002', group: '\u904a\u6232\u5167\u5bb9', seal: true },
        { id: 'mobile', name: '\u624b\u6a5f\u7248\u9762', desc: '\u624b\u6a5f\u5c08\u7528\u7248\u9762\uff1a\u5e95\u90e8\u5206\u9801\u5207\u63db\u3001\u6d6e\u52d5\u65e5\u8a8c\u3001\u907f\u958b\u9802\u7aef\u6a6b\u5e45', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'npclabel', name: '\u6751\u838a\u540d\u724c\u4e0d\u51fa\u754c', desc: '\u6751\u838a\u88e1\u7ad9\u5f97\u9760\u908a\u7684 NPC\uff0c\u540d\u5b57\u4e0d\u6703\u88ab\u756b\u9762\u908a\u7de3\u5207\u6389', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'mobname', name: '\u602a\u7269\u540d\u7a31\u986f\u793a', desc: '\u602a\u7269\u540d\u5b57\u8981\u4e00\u76f4\u986f\u793a\u3001\u53ea\u5728\u9396\u5b9a\u6642\u986f\u793a\uff0c\u9084\u662f\u6ed1\u904e\u624d\u986f\u793a', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'statpts', name: '\u80fd\u529b\u503c\u4f86\u6e90\u5206\u89e3', desc: '\u80fd\u529b\u503c\u65c1\u5217\u51fa\u300c\u521d\u59cb\uff0f\u5347\u7d1a\uff0f\u85e5\u6c34\u300d\u5404\u7d66\u4e86\u591a\u5c11\u9ede', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'itemsearch', name: '\u80cc\u5305\u540d\u7a31\u641c\u5c0b', desc: '\u80cc\u5305\u5206\u9801\u52a0\u641c\u5c0b\u6846\uff0c\u6253\u5b57\u5c31\u627e\u5f97\u5230\u6771\u897f', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'invlist', name: '\u80cc\u5305\u689d\u5217\u5f0f', desc: '\u80cc\u5305\u6539\u6210\u4e00\u884c\u4e00\u4ef6\uff0c\u6bd4\u683c\u5b50\u597d\u627e', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'warehouse', name: '\u5009\u5eab\u64f4\u5145', desc: '\u5009\u5eab\u53ef\u4e00\u9375\u5b58\u5165\uff0f\u53d6\u51fa\u5168\u90e8\u91d1\u5e63\uff0c\u907a\u7269\u8207\u5e2d\u7433\u907a\u9ab8\u5206\u958b\u5217', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'eqlist', name: '\u88dd\u5099\u689d\u5217\u5f0f', desc: '\u88dd\u5099\u5206\u9801\u6539\u6210\u90e8\u4f4d\u689d\u5217\uff0c\u4e0d\u7528\u770b 12 \u683c\u5716', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'npclist', name: '\u6751\u838a NPC \u689d\u5217\u5f0f', desc: '\u6751\u838a\u6539\u6210 NPC \u6e05\u55ae\uff0c\u9ede\u540d\u5b57\u5c31\u80fd\u4e92\u52d5', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'mapbar', name: '\u624b\u6a5f\u5730\u5716\u5217\u58d3\u7e2e', desc: '\u5192\u96aa\u5730\u5716\u7684\u6a19\u984c\u5217\u58d3\u6210\u5169\u6392\uff0c\u5c11\u4f54\u756b\u9762', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'battlehud', name: '\u624b\u6a5f\u6230\u9b25\u72c0\u614b\u5217', desc: '\u6230\u9b25\u756b\u9762\u4e0a\u65b9\u591a\u4e00\u6392\uff1a\u7b49\u7d1a\u3001\u9632\u79a6\u3001\u91d1\u5e63\u3001\u7d93\u9a57\u8207\u8840\u9b54\u91cf', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'nozoom', name: '\u624b\u6a5f\u53d6\u6d88\u96d9\u64ca\u653e\u5927', desc: '\u9023\u9ede\u5169\u4e0b\u4e0d\u6703\u653e\u5927\u756b\u9762\uff08\u5169\u6307\u7e2e\u653e\u7167\u5e38\uff09', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'statusicon', name: '\u624b\u6a5f\u72c0\u614b\u5716\u793a\u7e2e\u5c0f', desc: '\u624b\u6a5f\u4e0a\u7684\u72c0\u614b\u5716\u793a\u7e2e\u6210\u4e00\u534a\uff0c\u4e0d\u6703\u84cb\u4f4f\u6230\u9b25\u756b\u9762', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'battlebuffs', name: '\u624b\u6a5f\u6230\u9b25\u72c0\u614b\u6b04', desc: '\u6230\u9b25\u6846\u4e0b\u65b9\u76f4\u63a5\u986f\u793a\u589e\u76ca\u3001\u7570\u5e38\u8207\u9b54\u7269\u8ffd\u8e64', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'skillbar', name: '\u624b\u6a5f\u4e3b\u52d5\u6280\u80fd\u5217', desc: '\u6230\u9b25\u6846\u4e0b\u65b9\u591a\u4e00\u5217\u5df2\u5b78\u6703\u7684\u624b\u52d5\u6280\u80fd\u6309\u9215\uff08\u7d55\u5c0d\u5c4f\u969c\u3001\u8ff7\u9b45\u8853\u2026\uff09\uff0c\u4e0d\u7528\u5207\u5230\u6280\u80fd\u5206\u9801', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'petui', name: '\u624b\u6a5f\u5bf5\u7269\u4fdd\u7ba1\u6392\u7248', desc: '\u5bf5\u7269\u4fdd\u7ba1\u7684\u6bcf\u4e00\u5217\u6539\u6210\u5169\u6392\uff0c\u4e00\u6b21\u770b\u5f97\u5230\u597d\u5e7e\u96bb', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'trackinfo', name: '\u72c0\u614b\u6b04\u88dc\u5145', desc: '\u300c\u72c0\u614b\u300d\u6b04\u88dc\u4e0a\u9b54\u7269\u8ffd\u8e64\u5269\u9918\u6642\u9593\u3001\u9f8d\u88d4\u3001\u8840\u76df Buff\u3001\u751f\u6548\u4e2d\u7684\u5957\u88dd\uff0c\u4ee5\u53ca\u627e\u738b\uff0f\u8ff4\u907f\u738b', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'locksafe', name: '\u4e0a\u9396\u88dd\u5099\u4e0d\u88ab\u6536\u8cfc', desc: '\u6f58\u6735\u62c9\u7684\u6536\u8cfc\u8207\u907a\u7269\u5e03\u544a\u6b04\u4e0d\u6703\u62ff\u8d70\u4f60\u4e0a\u9396\u7684\u88dd\u5099', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'relicguard', name: '\u5feb\u901f\u5ee2\u54c1\u4e0d\u9078\u907a\u7269', desc: '\u80cc\u5305\u300c\u5feb\u901f\u5ee2\u54c1\u300d\u6309\u5168\u9078\u6642\u81ea\u52d5\u8df3\u904e\u907a\u7269', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'junkmgr', name: '\u5ee2\u54c1\u6a19\u8a18\u7ba1\u7406', desc: '\u67e5\u770b\u8207\u522a\u9664\u300c\u4ee5\u5f8c\u6389\u5230\u540c\u6b3e\u5c31\u81ea\u52d5\u6a19\u5ee2\u54c1\u300d\u7684\u8a18\u61b6\uff08\u81ea\u52d5\u5316\u5206\u9801\u958b\u555f\uff09', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'backnav', name: '\u624b\u6a5f\u8fd4\u56de\u9375', desc: '\u6309\u8fd4\u56de\u9375\u56de\u4e0a\u4e00\u5c64\uff0c\u4e0d\u6703\u76f4\u63a5\u95dc\u6389 App', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'dex', name: '\u602a\u7269/\u6389\u843d\u67e5\u8a62', desc: '\u67e5\u602a\u7269\u3001\u5730\u5716\u8207\u6389\u843d\u7269\uff08\u9996\u9801\u5165\u53e3\uff09', group: '\u67e5\u8a62\u8207\u8cc7\u8a0a' },
        { id: 'wiki', name: '\u5c0f\u767e\u79d1', desc: '\u67e5\u8077\u696d\u3001\u88dd\u5099\u3001\u6a5f\u5236\u3001\u5730\u5716\u7b49\u8cc7\u6599\uff08\u9996\u9801\u5165\u53e3\uff09', group: '\u67e5\u8a62\u8207\u8cc7\u8a0a' },
        { id: 'readability', name: '\u6587\u5b57\u8207\u5c0d\u8a71\u6846\u6574\u7406', desc: '\u7d71\u4e00\u8aaa\u660e\u5b57\u7d1a\u3001\u52a0\u5927\u64cd\u4f5c\u5340\uff0c\u8b93\u9577\u8aaa\u660e\u8207\u5c0d\u8a71\u6846\u5728\u624b\u6a5f\u548c\u5e73\u677f\u5167\u5b8c\u6574\u6372\u52d5\u3002', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'slotinfo', name: '\u9078\u89d2\u639b\u6a5f\u8cc7\u8a0a', desc: '\u9078\u89d2\u756b\u9762\u986f\u793a\u6bcf\u500b\u89d2\u8272\u639b\u5728\u54ea\u5f35\u5716\u3001\u639b\u4e86\u591a\u4e45', group: '\u67e5\u8a62\u8207\u8cc7\u8a0a', parent: 'offline' },
        { id: 'loadslots', name: '\u9078\u89d2 16 \u683c\u5206\u9801', desc: '\u9078\u89d2\u756b\u9762\u5f9e 8 \u683c\u64f4\u5145\u5230 16 \u683c', group: '\u67e5\u8a62\u8207\u8cc7\u8a0a' },
        { id: 'history', name: '\u96e2\u7dda\u639b\u6a5f\u7d00\u9304', desc: '\u5728\u8a2d\u5b9a\u9078\u55ae\u67e5\u6700\u8fd1\u5e7e\u6b21\u7684\u96e2\u7dda\u7d50\u7b97\u7d00\u9304', group: '\u67e5\u8a62\u8207\u8cc7\u8a0a', parent: 'offline' },
        { id: 'diag', name: '\u5feb\u53d6\u8a3a\u65b7', desc: '\u56de\u5831\u554f\u984c\u6642\u7528\u7684\u53d6\u8b49\u5de5\u5177\uff08\u8a2d\u5b9a\u9078\u55ae\uff09', group: '\u67e5\u8a62\u8207\u8cc7\u8a0a', parent: 'storage' },
        { id: 'autobuy', name: '\u81ea\u52d5\u8cfc\u8cb7\u9b54\u6cd5\u5c4f\u969c', desc: '\u9b54\u6cd5\u5c4f\u969c\u5377\u8ef8\u7528\u5b8c\u81ea\u52d5\u8cb7', group: '\u81ea\u52d5\u5316' },
        { id: 'training', name: '\u6728\u4eba\u5834', desc: '\u6728\u4eba\u5834\uff1a\u5be6\u969b\u6253\u4e00\u6bb5\u6642\u9593\u91cf\u51fa\u4f60\u7684\u6bcf\u79d2\u50b7\u5bb3\uff08\u81ea\u52d5\u5316\u5206\u9801\u958b\u555f\uff09', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'bossring', name: '\u50b3\u9001\u63a7\u5236\u6212\u6307\u81ea\u52d5\u627e BOSS', desc: '\u50b3\u9001\u63a7\u5236\u6212\u6307\u653e\u80cc\u5305\u5c31\u751f\u6548\uff08\u4e0d\u5fc5\u88dd\u5099\uff09\uff1b\u5834\u4e0a\u6c92 BOSS \u5c31\u81ea\u52d5\u7528\u77ac\u79fb\u5377\u8ef8\u627e\u4e00\u96bb', group: '\u81ea\u52d5\u5316' },
        { id: 'bossavoid', name: '\u53ea\u8ff4\u907f\u6307\u5b9a\u982d\u76ee', desc: '\u300c\u8ff4\u907f\u982d\u76ee(\u77ac\u79fb\u5377\u8ef8)\u300d\u539f\u672c\u5168\u90e8\u90fd\u8eb2\uff1b\u958b\u4e86\u53ef\u4ee5\u6bcf\u5f35\u5730\u5716\u5404\u81ea\u6311\u8981\u8eb2\u54ea\u5e7e\u96bb', group: '\u81ea\u52d5\u5316' },
        
        { id: 'lzcache', name: '\u8cc7\u6599\u8a18\u61b6\u9ad4\u66ab\u5b58', desc: '\u6230\u9b25\u6bd4\u8f03\u4e0d\u5361\u3001\u96e2\u7dda\u7d50\u7b97\u5feb\u597d\u5e7e\u500d\uff1b\u6703\u591a\u7528\u4e00\u9ede\u8a18\u61b6\u9ad4', group: '\u7cfb\u7d71\u8207\u5176\u4ed6' },
        { id: 'autoreload', name: '\u5b9a\u6642\u81ea\u52d5\u91cd\u65b0\u6574\u7406', desc: '\u6bcf 4 \u5c0f\u6642\u5728\u5b89\u5168\u6642\u6a5f\u5b58\u6a94\u3001\u91cd\u65b0\u6574\u7406\u4e26\u81ea\u52d5\u56de\u5230\u539f\u89d2\u8272\uff0c\u6e05\u6389\u700f\u89bd\u5668\u7d2f\u7a4d\u7684\u8a18\u61b6\u9ad4\uff08\u9577\u6642\u9593\u639b\u6a5f\u7528\uff09', group: '\u7cfb\u7d71\u8207\u5176\u4ed6' },
        { id: 'droplog', name: '\u88dc\u8dd1\u6642\u7684\u64ca\u6bba\uff0f\u6389\u843d\u8a18\u9304', desc: '\u5361\u9813\u6216\u5207\u5230\u80cc\u666f\u5f8c\u904a\u6232\u6703\u5feb\u901f\u88dc\u8dd1\uff0c\u539f\u7248\u88dc\u8dd1\u4e2d\u4e0d\u5beb\u8a18\u9304\uff08\u80cc\u5305\u6709\u3001\u8a18\u9304\u6c92\u6709\uff09\uff1b\u958b\u4e86\u6703\u88dc\u4e0a\uff0c\u884c\u9996\u6709 \u23e9\uff0c\u9577\u6642\u9593\u88dc\u8dd1\u53e6\u9644\u9010\u7b46\u7d2f\u8a08\u7684\u6389\u843d\u5f59\u6574', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'dropcount', name: '\u672c\u5716\u6389\u843d\u5be6\u969b\u6578\u91cf', desc: '\u7d71\u8a08\u5206\u9801\u7684\u300c\u6389\u843d\u7269\u300d\u6e05\u55ae\uff0c\u6bcf\u500b\u7269\u54c1\u5f8c\u9762\u6a19\u4e0a\u9019\u6b21\u5728\u672c\u5716\u5be6\u969b\u6253\u5230\u5e7e\u500b\uff08×N\uff09\uff0c\u96e2\u958b\u5730\u5716\u81ea\u52d5\u6e05\u9664', group: '\u67e5\u8a62\u8207\u8cc7\u8a0a' },
        { id: 'worldchat', name: '\u4e16\u754c\u983b\u9053\u64f4\u5145', desc: '\u4e16\u754c\u983b\u9053 8 \u5340\u584a\u300158 \u7a2e\u8a71\u984c\u7d04 3.9 \u842c\u53e5\uff08\u7db2\u5496\u3001\u653b\u57ce\u55c6\u8072\u3001\u885d\u88dd\u4ea4\u6613\u3001\u51b7\u7b11\u8a71\u3001\u8ff7\u56e0\u3001\u8001\u73a9\u5bb6\u8b1b\u53e4\u3001PK \u7d04\u6230\u3001\u812b\u53e3\u79c0\u5730\u7344\u7b11\u8a71\uff0c\u5404\u5340\u518d\u7d30\u5206\u5bbf\u820d\u3001\u4e0a\u73ed\u6478\u9b5a\u3001\u9593\u8adc\u3001\u62cd\u8ce3\u3001\u76f4\u64ad\u3001\u661f\u5ea7\u3001\u5e2b\u5f92\u3001\u7d05\u4eba\u61fa\u6094\u3001\u793e\u755c\u7b49\uff09\uff0c\u6bcf 4 \u5c0f\u6642\u63db\u4e00\u5340\u3001\u4e00\u5340\u5167\u4e0d\u91cd\u8907\uff1b\u6bcf\u5206\u9418\u7d04 18 \u53e5\uff0c\u6536\u8cfc\u8005\u6bcf\u5206\u9418 3 \u53e5\uff1b\u983b\u9053\u8f38\u5165\u5217\u65c1\u53ef\u4e00\u9375\u95dc\u9589\u9592\u804a', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'buyerprice', name: '\u6536\u8cfc NPC \u65b0\u5b9a\u50f9', desc: '\u88dd\u5099\uff1a\u4f4e\u65bc\u5b89\u5b9a\u503c 200 \u842c\u3001\u5b89\u5b9a\u503c 500 \u842c\u3001\u4e4b\u5f8c\u6bcf +1 \u52a0 500 \u842c\uff1b+10 \u4ee5\u4e0a\u30018 \u7d1a\u4ee5\u4e0a\u6cd5\u8853\u66f8\u3001\u5361\u7247\u6539\u6536\u9f8d\u947d\uff1b\u6536\u8cfc\u8005\u6bcf\u5c0f\u6642\u63db\u4e00\u8f2a', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'marketnocard', name: '\u9ed1\u5e02\u4e0d\u8ce3\u5361\u7247', desc: '\u6f58\u6735\u62c9\u9ed1\u5e02\u96a8\u6a5f\u4e0a\u67b6\u4e0d\u518d\u51fa\u73fe\u5361\u7247\uff08\u5361\u7247\u6539\u7531\u9f8d\u947d\u6536\u8cfc NPC \u6536\uff09\uff1b\u81ea\u5df1\u639b\u7684\u6536\u8cfc\u55ae\u7167\u5e38', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'relicplus', name: '\u907a\u7269\u5f37\u5316', desc: '\u5230\u71c3\u67f3\u6751\u627e\u54c8\u746a\u5927\u5e2b\u5f37\u5316\u907a\u7269\uff1b\u6b66\u5668\u8207\u9632\u5177\u6700\u9ad8 +15\uff0c\u98fe\u54c1\u6700\u9ad8 +10\uff0c\u4e26\u53ef\u9032\u968e\u70ba\u6607\u83ef\u652f\u914d\u3002', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'relicfx', name: '\u907a\u7269\u5f37\u5316\u7279\u6548', desc: '\u555f\u7528\u5404\u4ef6\u907a\u7269\u7684\u5206\u968e\u7279\u6548\u3001\u5c6c\u6027\u5370\u8a18\u8207\u6bd2\u8840\u898f\u5247\uff1b\u907a\u7269\u6cbb\u7642\u6bcf\u4ef6\u81f3\u5c11\u9593\u9694 5 \u79d2\u3002\u5b8c\u6574\u6548\u679c\u53ef\u5728\u5c0f\u767e\u79d1\u67e5\u95b1\u3002', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'ttmi-items', name: '\u4e9e\u4e01\u53e4\u7269\u8207\u6750\u6599\u5de5\u574a', desc: '\u4e9e\u4e01\u53e4\u7269\u5546\u4eba\u6d1b\u4f9d\u3001\u5de5\u5320\u85a9\u514b\u8207\u6642\u7a7a\u88c2\u75d5\u88dc\u7d66\u3002', group: '\u904a\u6232\u5167\u5bb9' },
        { id: 'dreamhell', name: '\u5e2d\u7433\u5922\u57df\u93e1\u6a21\u5f0f', desc: '\u5e2d\u7433\u795e\u6bbf\u591a\u4e00\u500b\u7948\u79b1\u9078\u9805\uff1a\u602a\u7269 HP×50\u3001\u96a8\u6642\u72c2\u66b4\u3001\u6703\u56de\u8840\u3001\u51fa\u751f\u96a8\u6a5f\u514d\u75ab\uff1b\u7d93\u9a57×10\u3001\u91d1\u5e63×3\uff0c\u6389\u843d×50\u3001\u88dd\u5099 50% \u795d\u798f\uff0c\u4e26\u6389\u843d\u6607\u83ef\u652f\u914d\u6750\u6599\u3002\u53e6\u5916\u7d71\u4e00\u63a7\u5236\u6539\u6280\u80fd\u3001\u6539\u6230\u9b25\u6a5f\u5236\u7684\u898f\u5247\uff08\u5728\u5404\u6a21\u5f0f\u7167\u539f\u672c\u751f\u6548\uff09\uff0c\u95dc\u6389\u5c31\u5168\u90e8\u56de\u5230\u539f\u4f5c', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'dreamstar', name: '\u6697\u5922\u661f\u8ff4\uff08\u55ae\u6a5f\uff09', desc: '\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\uff1a\u6642\u7a7a\u88c2\u75d5\u5165\u53e3\u591a\u4e00\u500b\u6697\u5922\u661f\u8ff4\uff0c\u53ea\u51fa\u88c2\u7e2b\u5922\u5883\u8005\u6295\u5f71\u982d\u76ee\uff0c\u6709\u76f8\u6d88\u3001\u8056\u7d50\u754c\u3001\u53cd\u5c04\u3001\u56db\u5c6c\u6027\u98a8\u66b4\u300115 \u5206\u81ea\u7206\u7b49\u6642\u9593\u8ef8\uff1b\u6389\u6607\u83ef\u652f\u914d\u6750\u6599\u3001\u6607\u83ef\u652f\u914d\u907a\u7269\u3001\u5922\u57df\u5875', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'corrupt', name: '\u56db\u5927\u9f8d\u526f\u672c', desc: '\u5a01\u9813\u6751\u53ef\u6311\u6230\u56db\u5ea7\u9f8d\u5de2\uff1b\u9f8d\u738b\u6709\u4e03\u968e\u8b8a\u8eab\uff0c\u5de2\u7a74\u6301\u7e8c\u9020\u6210\u5c6c\u6027\u50b7\u5bb3\uff0c\u4e26\u6709\u53cd\u5c04\u8207\u6cbb\u7642\u8a5b\u5492\u3002', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'guardring', name: '\u5b88\u8b77\u8005\u4e4b\u6212', desc: '\u8f49\u751f\u5f8c\u5728\u6d77\u97f3\u627e\u4f0a\u5e2d\u863f\u8482\uff1a\u4e94\u540d\u9a0e\u58eb\u5404\u81ea\u7684\u5287\u60c5\u8207\u526f\u672c\uff0c\u6536\u96c6\u6750\u6599\u5347\u7d1a\u5b88\u8b77\u8005\u4e4b\u6212\uff0c\u914d\u6234\u4e00\u679a\u7576\u4e3b\u8a93\u7d04', group: '\u904a\u6232\u5167\u5bb9' },
        { id: 'cardplus', name: '\u767d\u91d1\uff0f\u947d\u77f3\u5361', desc: '\u5361\u7247\u591a\u5169\u968e\uff1a\u767d\u91d1\uff08\u760b\u72c2\u5e2d\u7433\u6389\u843d\uff09\u8207\u947d\u77f3\uff08\u5e2d\u7433\u5922\u57df\u93e1\u6389\u843d\uff09\uff0c\u5730\u5340\u52a0\u6210\u5f80\u4e0a\u4e00\u968e\uff1b\u5716\u9451\u5168\u6eff\u5728\u5e2d\u7433\u5922\u57df\u93e1\u52a0\u6210 ×3\uff1b\u947d\u767d\u91d1\u5e7b\u5316\u53ef\u81ea\u9078\u947d\u77f3\u5361', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'card-ascension', name: '\u947d\u77f3\u8b8a\u8eab\u8207\u9ad8\u968e\u5361\u5408\u6210', desc: '\u947d\u77f3\u5361\u89e3\u9396\u602a\u7269\u8b8a\u8eab\uff1b\u96c6\u6eff\u4efb\u4e00\u5730\u5340\u7684\u947d\u77f3\u5361\u53ef\u7528\u91cd\u8907\u5361\u5408\u6210\u795e\u8a71\uff0c\u518d\u9010\u968e\u89e3\u9396\u5929\u4e0a\u8207\u6642\u7a7a\u3002', group: '\u904a\u6232\u73a9\u6cd5', parent: 'cardplus' },
        { id: 'card-aura', name: '\u8b8a\u8eab\u5149\u74b0', desc: '\u986f\u793a\u947d\u77f3\u3001\u795e\u8a71\u3001\u5929\u4e0a\u8207\u6642\u7a7a\u8b8a\u8eab\u7684\u5149\u74b0\uff1b\u95dc\u9589\u5f8c\u4fdd\u7559\u5168\u90e8\u80fd\u529b\u3002', group: '\u904a\u6232\u4ecb\u9762', parent: 'card-ascension' },
        { id: 'rebirth', name: '\u8f2a\u8ff4\u8f49\u751f', desc: 'Lv100 \u96c6\u9f4a\u516d\u7a2e\u6642\u7a7a\u6750\u6599\u5f8c\u53ef\u8f49\u751f\uff1a\u56de\u5230 Lv1\u3001\u4fdd\u7559\u5c6c\u6027\uff0c\u80fd\u529b\u4e0a\u9650 200\uff0c\u9762\u677f\u80fd\u529b +50\uff0c\u6cbb\u7642\u85e5\u6c34\u57fa\u790e\u56de\u5fa9\u91cf\u8b8a\u70ba 3 \u500d\u3002', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'arts', name: '\u8f49\u751f\u6280\u85dd', desc: '\u8f49\u751f\u5f8c\u5230\u71c3\u67f3\u6751\u627e\u5967\u62c9\u5947\u91cc\u4e9e\uff0c\u6bcf\u500b\u8077\u696d\u5169\u9580\u6280\u85dd\u4e8c\u9078\u4e00\uff08\u514d\u8cbb\uff09\uff1b\u8f49\u751f\u5f8c\u62db\u50ad\u5175\u53e6\u6709\u540c\u888d\u6230\u9663\uff08\u6bcf 4 \u4eba\u5168\u968a\u591a 1 \u6b21\u666e\u653b\uff0c\u4e0a\u9650 5 \u6b21\uff09\u3002\u9700\u8981\u300c\u8f2a\u8ff4\u8f49\u751f\u300d\u3002', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'uifix', name: '\u5207\u63db\u5730\u5340\u5148\u5230\u6751\u838a', desc: '\u7528\u5de6\u908a\u7684\u5730\u5340\u9078\u55ae\u5207\u63db\u5730\u5340\u6642\uff0c\u512a\u5148\u98db\u5230\u8a72\u5730\u5340\u7684\u6751\u838a\uff08\u5b89\u5168\u5340\uff09\uff1b\u6c92\u6709\u6751\u838a\u7684\u5730\u5340\u7167\u539f\u672c\u898f\u5247', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'castlewar', name: '\u4e03\u57ce\u653b\u57ce\u8207\u7d71\u4e00\u5929\u4e0b', desc: '\u4e03\u5ea7\u57ce\u90fd\u80fd\u653b\u3001\u6253\u4e0b\u7684\u57ce\u4e00\u76f4\u6301\u6709\uff08\u6700\u591a 7 \u5ea7\uff09\uff1b3\uff0f5\uff0f7 \u5ea7\u6709\u6bcf\u5c0f\u6642\u6536\u6210\uff1b\u6301\u6709 2 \u5ea7\u4ee5\u4e0a\u6703\u6709\u8840\u76df\u5c0d\u4f60\u5ba3\u6230\uff0c\u6575\u4eba\u8d8a\u6bba\u8d8a\u5f37\uff0c\u7d71\u4e00\u5929\u4e0b\u5f8c\u64ca\u6bba 1 \u842c\u540d\u8b93\u5168\u4f3a\u670d\u5668\u6295\u964d', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'sets', name: '\u5957\u88dd\u88dc\u9f4a', desc: '\u88dc\u4e0a\u53cd\u738b\u3001\u8cfd\u5c3c\u65af\u3001\u706b\u7130\u4e4b\u5f71\u3001\u6ce1\u6c34\u3001\u66b4\u8d70\u7684\u8b8a\u7570\u3001\u5c4d\u9b42\u3001\u71df\u990a\u6eff\u5206\u3001\u61f7\u5ff5\u7684\u9ab7\u9acf\uff0f\u4f8f\u5112\uff0f\u6b50\u897f\u65af\u8207\u6d3b\u52d5\u98fe\u54c1\u5957\u88dd\uff1b\u65b0\u9996\u9818\u53cd\u738b\u80af\u6069\u3001\u8cfd\u5c3c\u65af(\u9996\u9818)\u3001\u8b8a\u7570\u5be6\u9a57\u9ad4\uff1b\u706b\u7130\u4e4b\u5f71\u5728\u708e\u9b54\u9435\u5320\u88fd\u4f5c', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'polys', name: '\u8b8a\u8eab\u88dc\u9f4a', desc: '\u88dc\u4e0a\u9053\u5177\u8b8a\u8eab\u3001\u65e5\u51fa\u4e4b\u570b\u3001\u7279\u6b8a\u6b7b\u9a0e\u300190 \u7d1a\u5377\u8ef8\u8b8a\u8eab\uff0c\u4ee5\u53ca\u53ea\u80fd\u7528\u8b8a\u5f62\u63a7\u5236\u6212\u6307\u9078\u7684\u5176\u4ed6\u8b8a\u8eab', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'maps', name: '\u5730\u5716\u88dc\u9f4a', desc: '\u88dc\u4e0a 37 \u5f35\u5730\u5716\uff08\u98a8\u9f8d\u68f2\u606f\u5730\u3001\u9f8d\u4e4b\u8c37\u5730\u76e37\u6a13\u3001\u95c7\u9f8d\u7684\u50b7\u75d5\u3001\u6b7b\u4ea1\u5ee2\u589f\u3001\u4ea1\u8005\u4e4b\u5893\u3001\u9ad8\u5d19\u7814\u7a76\u6240\u3001\u51b0\u4e4b\u5973\u738b\u7684\u5bae\u6bbf\u3001\u6697\u5f71\u795e\u6bbf1~3\u6a13\u3001\u8718\u86db\u68ee\u6797\u3001\u4fee\u7df4\u5730\u76e3\u3001\u617e\u671b\u6d1e\u7a74\u8207\u56db\u9818\u57df\u3001\u9b54\u65cf\u5be6\u9a57\u5ba4\u3001\u8239\u8236\u4e4b\u5893\u3001\u5730\u5e95\u6e56\u7b49\uff09\uff1b\u904a\u6232\u6c92\u6709\u7684\u602a\u7269\u501f\u7528\u76f8\u8fd1\u602a\u7269\u7684\u5916\u578b\u8207\u6389\u843d', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'hitstun', name: '\u53d7\u64ca\u786c\u76f4\u52a0\u5f37\u8207\u5e73\u8861', desc: '\u88ab\u76f4\u63a5\u6253\u4e2d\u6642\uff0c\u4e3b\u624b\u3001\u526f\u624b\u3001\u81ea\u52d5\u65bd\u653e\u7684\u653b\u64ca\u6280\u80fd\u90fd\u6703\u5ef6\u5f8c\uff08\u5404\u81ea\u6bcf\u500b\u9031\u671f\u6700\u591a\u4e00\u6b21\uff09\uff1b\u6bcf\u6b21\u6700\u591a\u5ef6\u5f8c\u8a72\u52d5\u4f5c\u9593\u9694\u7684 40%\uff0c\u88ab\u570d\u6bc6\u6642\u52d5\u4f5c\u983b\u7387\u6700\u4f4e\u7d04\u5269 71%\u3002\u50ad\u5175\u540c\u6a23\u6709 40% \u4e0a\u9650', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'ringany', name: '\u63a7\u5236\u6212\u6307\u4e0d\u7528\u88dd\u5099', desc: '\u53ec\u559a\u63a7\u5236\u6212\u6307\u3001\u50b3\u9001\u63a7\u5236\u6212\u6307\u3001\u8b8a\u5f62\u63a7\u5236\u6212\u6307\u653e\u5728\u80cc\u5305\u6216\u5009\u5eab\u5c31\u751f\u6548', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'resist', name: '\u6297\u6027\u65b0\u5236', desc: '\u5c6c\u6027\u6297\u6027\uff08\u4f60\u3001\u50ad\u5175\u3001\u602a\u7269\u90fd\u4e00\u6a23\uff09\uff1a0\uff1d\u53d7\u5230\u5c6c\u6027\u50b7\u5bb3 +50%\u300150\uff1d\u6b63\u5e38\u3001500\uff1d\u6e1b\u50b7 80%\uff0c\u8d85\u51fa 500 \u986f\u793a 500(+X)\uff0c+300\uff1d99%\u3001+500\uff1d\u5c6c\u6027\u514d\u75ab\u6539\u7b97\u7269\u7406\uff1b\u7121\u5c6c\u6027\u6297\u6027\u5728\u6700\u5f8c\u6263\u7269\u7406\u50b7\u5bb3\uff08\u6bcf\u9ede -1\uff0c\u53e6\u4f9d\u9580\u6abb 1%\uff5e36%\uff09\uff1b\u767e\u5206\u6bd4\u6e1b\u50b7\u7279\u6548\u4e0a\u9650 75%\uff08\u542b\u50ad\u5175\uff09', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'stunfix', name: '\u920d\u64ca\u6688\u7729\u8207\u5b8c\u5168\u505c\u64fa', desc: '\u55ae\u624b\u920d\u5668\u7684\u920d\u64ca\u6539\u6210\u6688\u7729 1 \u79d2\uff08100% \u7121\u6cd5\u884c\u52d5\uff09\uff1b\u982d\u76ee 50% \u514d\u75ab\uff0c\u6c92\u514d\u75ab\u6642\u518d\u5404 50% \u6a5f\u7387\u6642\u9593 -50%\u3001-30%\u3002\u4efb\u4f55\u602a\u7269\u9023\u7e8c\u6688\u7729 10 \u79d2\u9032\u5165 15 \u79d2\u5b8c\u5168\u505c\u64fa\uff1a\u4e0d\u884c\u52d5\u3001\u4e0d\u56de\u8840\u3001\u4e0d\u653e\u6280\u80fd\uff0c\u9023\u526f\u672c\u5b9a\u6642\u6280\u80fd\u4e5f\u505c', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'mapsync', name: '\u5730\u5716\u9078\u55ae\u81ea\u6211\u6821\u6b63', desc: '\u56de\u57ce\uff0f\u51fa\u767c\u5f8c\u5730\u5340\u8207\u5730\u5716\u4e0b\u62c9\u82e5\u8207\u6240\u5728\u5730\u4e0d\u7b26\uff0c\u81ea\u52d5\u6821\u6b63\uff08\u4e0d\u6539\u56de\u57ce\u898f\u5247\uff09', group: '\u904a\u6232\u4ecb\u9762' },
        { id: 'perf', name: '\u5361\u9813\u4fee\u6b63', desc: '\u5408\u4f75\u65e5\u8a8c\u8207\u4f4d\u7f6e\u91cf\u6e2c\uff0c\u6e1b\u5c11\u91cd\u8907\u756b\u9762\u66f4\u65b0\u4e26\u9650\u5236\u52d5\u756b\u5feb\u53d6\uff1b\u53ef\u5206\u5225\u8abf\u6574\u4e0b\u65b9\u9078\u9805\u3002', group: '\u7cfb\u7d71\u8207\u5176\u4ed6' },
        { id: 'perf-log', name: '\u65e5\u8a8c\u6279\u6b21\u5beb\u5165', desc: '\u6230\u9b25\uff0f\u7cfb\u7d71\uff0f\u4e16\u754c\u65e5\u8a8c\u6bcf\u4e00\u5e40\u5408\u4f75\u5beb\u5165\u4e00\u6b21', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', parent: 'perf' },
        { id: 'perf-logmerge', name: '\u50ad\u5175\u6230\u9b25\u7d00\u9304\u5408\u4f75', desc: '\u50ad\u5175\u8207\u53ec\u559a\u7269\u7684\u51fa\u624b\u3001\u6cbb\u7642\u6bcf 2 \u79d2\u5408\u4f75\u6210\u4e00\u884c\uff08\u6bcf\u4eba\u4e00\u884c\uff0c\u5217\u51fa\u6b21\u6578\u8207\u7e3d\u50b7\u5bb3\uff09\uff1b\u95dc\u6389\u5c31\u6062\u5fa9\u9010\u7b46\u986f\u793a', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', parent: 'perf' },
        { id: 'perf-mem', name: '\u52d5\u756b\u5feb\u53d6\u8a18\u61b6\u9ad4\u4e0a\u9650', desc: '\u4e0d\u5728\u756b\u9762\u4e0a\u7684\u52d5\u756b\u5716\u7247\u6700\u591a\u4fdd\u7559\u7d04 200MB\uff0c\u9577\u6642\u9593\u639b\u6a5f\u8a18\u61b6\u9ad4\u4e0d\u518d\u4e00\u76f4\u9577\uff08\u820a\u602a\u518d\u51fa\u73fe\u6642\u6703\u91cd\u65b0\u8f09\u5165\uff09', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', parent: 'perf' },
        { id: 'perf-dom', name: '\u5167\u5bb9\u76f8\u540c\u5c31\u4e0d\u91cd\u5beb', desc: '\u80fd\u529b\u5206\u9801\u3001\u72c0\u614b\u5217\u7b49\u6578\u503c\u6c92\u8b8a\u6642\u4e0d\u91cd\u5efa\u756b\u9762', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', parent: 'perf' },
        { id: 'perf-tabs', name: '\u80cc\u5305\u5206\u9801\u6309\u9700\u91cd\u5efa', desc: '\u64bf\u7269\u6642\u53ea\u91cd\u5efa\u6b63\u5728\u770b\u7684\u5206\u9801\uff1b\u5176\u4ed6\u5206\u9801\u5207\u904e\u53bb\u6642\u624d\u66f4\u65b0\uff08\u5927\u80cc\u5305\u5dee\u6700\u591a\uff09', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', parent: 'perf' },
        { id: 'perf-vfx', name: '\u7279\u6548\u8b80\u4f4d\u7f6e\u5408\u4f75', desc: '\u50b7\u5bb3\u6578\u5b57\uff0f\u672a\u547d\u4e2d\uff0f\u6cd5\u8853\u8d77\u9ede\u7684\u4f4d\u7f6e\u91cf\u6e2c\u5408\u4f75\u5230\u4e0b\u4e00\u5e40\u3001\u5bf5\u7269\u5716\u5c64\u5feb\u53d6\u6230\u5834\u5927\u5c0f', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', parent: 'perf' },
        { id: 'perf-pot', name: '\u6cbb\u7652\u85e5\u6c34\u4e0d\u91cd\u7b97', desc: '\u559d\u6cbb\u7652\u85e5\u6c34\u53ea\u88dc HP\uff0c\u4e0d\u518d\u6574\u5957\u91cd\u7b97\u80fd\u529b\u503c\uff08\u96e2\u7dda\u88dc\u8dd1\u6700\u591a\u7701\u7d04\u5169\u6210\u6642\u9593\uff09', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', parent: 'perf' },
        { id: 'perf-dex', name: '\u6536\u96c6\u518a\u5b8c\u6210\u5ea6\u5feb\u53d6', desc: '\u91cd\u7b97\u80fd\u529b\u503c\u6642\u4e0d\u518d\u9010\u4ef6\u7ffb\u88dd\u5099\uff0f\u9053\u5177\u6536\u96c6\u518a\uff0c\u8a18\u4f4f\u6bcf\u985e\u7684\u6536\u96c6\u6578\uff08\u6536\u96c6\u5230\u65b0\u6771\u897f\u624d\u91cd\u6578\uff09', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', parent: 'perf' },
        { id: 'perf-render', name: '\u756b\u9762\u91cd\u7e6a\u6e1b\u91cf', desc: '\u62ff\u6389\u89d2\u8272\uff0f\u602a\u7269\u5716\u4e0a\u770b\u4e0d\u51fa\u4f86\u7684\u6ffe\u93e1\u3001\u65e5\u8a8c\u88e1\u7684\u767c\u5149\u52d5\u756b\u6539\u975c\u614b\u3001\u65e5\u8a8c\u6bcf 0.2 \u79d2\u66f4\u65b0\u4e00\u6b21\u3001\u6ffa\u8840\u540c\u6642\u6700\u591a 40 \u9846\uff1b\u964d\u4f4e CPU\uff0f\u986f\u793a\u5361\u8ca0\u64d4', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', parent: 'perf' },
        { id: 'pwa', name: '\u5b89\u88dd\u6210 App / \u96e2\u7dda\u5feb\u53d6', desc: '\u628a\u904a\u6232\u88dd\u6210\u624b\u6a5f\uff0f\u96fb\u8166\u4e0a\u7684 App\uff0c\u5716\u7247\u5b58\u5728\u672c\u6a5f\u4e0d\u7528\u6bcf\u6b21\u91cd\u6293', group: '\u7cfb\u7d71\u8207\u5176\u4ed6' },
        { id: 'storage', name: '\u8a2d\u5b9a\u9078\u55ae', desc: '\u9996\u9801\u7684 \u2699 \u8a2d\u5b9a\u9078\u55ae\uff0c\u53ef\u6aa2\u67e5\u5b58\u6a94\u5927\u5c0f', group: '\u7cfb\u7d71\u8207\u5176\u4ed6' },
        { id: 'synccompress', name: '\u5b58\u6a94\u5373\u6642\u58d3\u7e2e', desc: '\u907f\u514d\u5b58\u6a94\u7206\u6389\u5bb3\u89d2\u8272\u6216\u5009\u5eab\u6d88\u5931\uff1b\u4ee3\u50f9\u662f\u5b58\u6a94\u6642\u591a\u82b1\u4e00\u9ede\u6642\u9593\uff08\u5efa\u8b70\u958b\u8457\uff09', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', def: true },   
        { id: 'powersave', name: '\u7701\u96fb\u6a21\u5f0f', desc: '\u63d0\u4f9b\u5b8c\u6574\u6548\u679c\u3001\u6d41\u66a2\u986f\u793a\u8207\u6975\u7701\u96fb\u4e09\u7a2e\u8a2d\u5b9a\uff1b\u4e5f\u53ef\u5206\u5225\u95dc\u9589\u52d5\u756b\u3001\u5149\u6688\u3001\u7279\u6548\u53ca\u8072\u97f3\u3002', group: '\u7cfb\u7d71\u8207\u5176\u4ed6' },
        { id: 'skin', name: '\u9996\u9801\u5916\u639b\u5165\u53e3/\u8cc7\u8a0a', desc: '\u6574\u7406\u9996\u9801\u7684\u5916\u639b\u5165\u53e3\uff0c\u4e26\u986f\u793a\u539f\u4f5c\u8005\u9023\u7d50', group: '\u7cfb\u7d71\u8207\u5176\u4ed6' },
        
        
        { id: 'nobanner', name: '\u96b1\u85cf\u975e\u5b98\u65b9\u7248\u672c\u6a6b\u5e45', desc: '\u85cf\u6389\u9802\u7aef\u90a3\u689d\u300c\u975e\u5b98\u65b9\u8f49\u8f09\u7248\u672c\u300d\u6a6b\u5e45\uff0c\u628a\u756b\u9762\u7a7a\u9593\u8b93\u56de\u4f86\uff08\u958b\u555f\u6642\u6703\u5148\u78ba\u8a8d\uff09', group: '\u7cfb\u7d71\u8207\u5176\u4ed6' },
        { id: 'offline', name: '\u96e2\u7dda\u5feb\u901f\u7d50\u7b97', desc: '\u95dc\u6389\u904a\u6232\u56de\u4f86\u81ea\u52d5\u7d50\u7b97\u639b\u6a5f\u6536\u76ca', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'traditional', name: '\u50b3\u7d71\u6a21\u5f0f(\u507d)', desc: '\u6253\u5230\u6216\u505a\u51fa\u4f86\u7684\u88dd\u5099\u81ea\u5e36\u96a8\u6a5f\u5f37\u5316\u503c\uff08\u5728\u9078\u89d2\u5361\u53f3\u4e0a\u89d2\u9010\u89d2\u8272\u958b\u95dc\uff09', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'dograce', name: '\u8cfd\u72d7\u5834', desc: '\u8ced\u54ea\u96bb\u72d7\u7b2c\u4e00\uff0c\u62bc\u91d1\u5e63\u6216\u9f8d\u947d\u3001\u4e2d\u4e86\u81ea\u52d5\u5165\u888b\uff08\u81ea\u52d5\u5316\u5206\u9801\u958b\u555f\uff09', group: '\u904a\u6232\u73a9\u6cd5' },
        { id: 'guardmats', name: '\u56db\u9f8d\u773c\u6dda\u6539\u5728\u56db\u9f8d\u526f\u672c\u6389', desc: '\u5730\uff0f\u706b\uff0f\u6c34\uff0f\u98a8\u9f8d\u4e4b\u6e34\u671b\u7684\u773c\u6dda\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\u7684\u56db\u9f8d\u526f\u672c\uff0c\u7531\u5c0f\u602a\u6389\u843d', group: '\u904a\u6232\u5167\u5bb9', seal: true },
        { id: 'exprebirth', name: '\u8f49\u751f\u5f8c\u7d93\u9a57\u85e5\u6c34\u7121\u6548', desc: '\u8f49\u751f\u5f8c\uff0c\u589e\u52a0\u72e9\u7375\u7d93\u9a57\u7684\u85e5\u6c34\u3001\u6599\u7406\u4e0d\u518d\u751f\u6548\uff08\u9b54\u6cd5\u5a03\u5a03\u3001\u7b26\u6587\u3001\u8056\u7d0b\u3001\u7d44\u968a\u52a0\u6210\u7167\u6a23\u6709\u6548\uff09', group: '\u904a\u6232\u73a9\u6cd5', seal: true },
        { id: 'pettank', name: '\u5bf5\u7269\u9811\u5f37\u62b5\u6297', desc: '\u51fa\u6230\u5bf5\u7269\u66ff\u968a\u4f0d\u5176\u4ed6\u4eba\u627f\u53d7\u602a\u7269\u50b7\u5bb3\u7684 10%\uff08AC \u2212800\u3001\u9b54\u9632 800 \u4ee5\u4e0a\uff1a20%\uff0c\u627f\u53d7\u7684\u90a3\u4efd\u5148\u6e1b 200\uff09\uff1b\u5bf5\u7269 HP \u4f4e\u65bc 30% \u5c31\u505c\u6b62', group: '\u904a\u6232\u73a9\u6cd5', seal: true },
        { id: 'bosslines', name: '\u982d\u76ee\u53f0\u8a5e', desc: '\u982d\u76ee\u767b\u5834\u3001\u8840\u91cf\u5269\u4e00\u534a\u3001\u5269\u56db\u5206\u4e4b\u4e00\u3001\u5012\u4e0b\u6642\uff0c\u5728\u6230\u9b25\u65e5\u8a8c\u8aaa\u4e00\u53e5\u8a71', group: '\u904a\u6232\u4ecb\u9762', seal: true },
        { id: 'gamehall', name: '\u904a\u6232\u5ef3\uff08\u767e\u5bb6\u6a02\u3001\u6c99\u6d77\u6cd5\u8001\u7684\u5bf6\u5eab\uff09', desc: '\u8a2d\u5b9a\u5206\u9801\u300c\ud83d\udd0c \u5916\u639b\u300d\u5217\u7684\u300c\ud83c\udfb0 \u904a\u6232\u5ef3\u300d\uff1a\u5fb7\u5dde\u64b2\u514b\u3001\u767e\u5bb6\u6a02\u3001\u6c99\u6d77\u6cd5\u8001\u7684\u5bf6\u5eab\uff08\u57c3\u53ca\u62c9\u9738\uff09\u3001\u8cfd\u72d7\u5834\u96c6\u4e2d\u5728\u4e00\u8d77\uff1b\u7528\u91d1\u5e63\u3001\u9f8d\u4e4b\u947d\u77f3\u6216\u8840\u9f8d\u947d\u4e0b\u6ce8', group: '\u904a\u6232\u5167\u5bb9', def: true, seal: true },
        { id: 'anyclass', name: '\u88dd\u5099\u4e0d\u9650\u8077\u696d/\u6027\u5225', desc: '\u6240\u6709\u88dd\u5099\u90fd\u4e0d\u770b\u8077\u696d\u8207\u6027\u5225\uff0c\u4efb\u4f55\u89d2\u8272\u90fd\u80fd\u88dd\uff1b\u95dc\u6389\u5f8c\u7a7f\u4e0d\u4e0a\u7684\u6703\u81ea\u52d5\u5378\u56de\u80cc\u5305', group: '\u904a\u6232\u73a9\u6cd5', def: false }
    ].forEach(api.register);

    
    
    function bannerPadPx() {
        try { var b = document.getElementById('_orig_pbar'); if (b) { var h = b.getBoundingClientRect().height; if (h > 0) return Math.ceil(h) + 14; } } catch (e) {}
        return 14;
    }
    function applyBannerPad(ov) { ov.style.paddingTop = bannerPadPx() + 'px'; }
    api.applyBannerPad = applyBannerPad;   

    
    function openPanel() {
        if (document.getElementById('afk-toggles-overlay')) return;
        var ov = document.createElement('div');
        ov.id = 'afk-toggles-overlay';
        ov.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.66);display:flex;align-items:flex-start;justify-content:center;padding:14px 12px 12px;';
        applyBannerPad(ov);   
        var card = document.createElement('div');
        
        card.style.cssText = 'background:#162624;color:#e2ddc9;border:1px solid #71826b;border-radius:2px;max-width:560px;width:100%;max-height:calc(100vh - var(--orig-bar-h,0px) - 30px);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.6);';
        
        
        card.style.maxHeight = 'calc(100dvh - ' + (bannerPadPx() + 16) + 'px - env(safe-area-inset-bottom, 0px))';

        var groups = {}, options = api.options();
        
        var gkey = function (r) { return UI_GROUPS[r.id]; };
        options.forEach(function (r) { if (!r.parent && !r.merged) (groups[gkey(r)] = groups[gkey(r)] || []).push(r); });
        options.forEach(function (r) {   
            if (!r.parent || r.merged) return;
            var pr = find(r.parent), g = groups[pr ? gkey(pr) : gkey(r)];
            if (!g) { (groups[gkey(r)] = groups[gkey(r)] || []).push(r); return; }
            var at = -1;
            for (var i = 0; i < g.length; i++) if (g[i].id === r.parent) { at = i; break; }
            if (at < 0) g.push(r); else g.splice(at + 1, 0, r);
        });

        var html = '<div style="padding:16px 18px;border-bottom:1px solid #293c35;display:flex;align-items:center;justify-content:space-between;gap:12px;flex:0 0 auto;">'
            + '<div><div style="font-size:17px;font-weight:700;">\ud83c\udf9a\ufe0f \u4ecb\u9762\u8a2d\u5b9a</div>'
            + '<div style="font-size:12px;color:#b2bdad;margin-top:3px;">\u7248\u578b\u8207\u57fa\u672c\u64cd\u4f5c\u5df2\u6574\u5408\uff0c\u9019\u88e1\u53ea\u8abf\u6574\u4ecb\u9762\u8207\u6548\u80fd\u504f\u597d\u3002\u6539\u5b8c\u6309\u300c\u91cd\u65b0\u6574\u7406\u300d\u5957\u7528\u3002</div></div>'
            + '<button id="afk-tg-close" style="flex:none;background:#293c35;border:1px solid #71826b;color:#e2ddc9;border-radius:2px;padding:6px 12px;cursor:pointer;">\u95dc\u9589</button></div>'
            
            
            + '<div style="padding:9px 14px 0;flex:0 0 auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">'
            + '<input id="afk-tg-search" type="search" placeholder="\u641c\u5c0b\u4ecb\u9762\u8a2d\u5b9a"'
            + ' style="flex:1 1 150px;min-width:0;background:#10201f;border:1px solid #71826b;color:#e2ddc9;border-radius:2px;padding:6px 10px;font-size:16px;font-family:inherit;">'
            + '<button id="afk-tg-onlychanged"'
            + ' style="flex:none;background:#293c35;border:1px solid #71826b;color:#cbd5e1;border-radius:2px;padding:6px 11px;font-size:12px;cursor:pointer;font-family:inherit;">'
            + '\u53ea\u770b\u6211\u6539\u904e\u7684\uff08' + changedCount() + '\uff09</button></div>'
            + '<div id="afk-tg-list" style="padding:10px 14px;flex:1 1 auto;overflow-y:auto;min-height:0;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;">'
            + '<div id="afk-tg-empty" style="display:none;color:#b2bdad;padding:14px;text-align:center;">\u76ee\u524d\u5168\u90e8\u90fd\u662f\u9810\u8a2d\u503c\u3002</div>';

        if (!options.length) {
            html += '<div style="color:#b2bdad;padding:14px;text-align:center;">\u76ee\u524d\u6c92\u6709\u53ef\u8abf\u6574\u7684\u4ecb\u9762\u9078\u9805\u3002</div>';
        } else {
            var sealRank = function (g) { var i = SEAL_ORDER.indexOf(g.slice(SEAL_NAME.length + 1)); return i < 0 ? SEAL_ORDER.length : i; };
            var gks = Object.keys(groups), plain = gks.filter(function (g) { return g.indexOf(SEAL_NAME + '\uff5c') !== 0; }),
                sealed = gks.filter(function (g) { return g.indexOf(SEAL_NAME + '\uff5c') === 0; }).sort(function (a, b) { return sealRank(a) - sealRank(b); });
            plain.concat(sealed).forEach(function (g) {
                var isSeal = g.indexOf(SEAL_NAME + '\uff5c') === 0;
                if (isSeal && g === sealed[0]) html += '<div data-tgseal="1" style="margin:22px 2px 4px;padding:9px 12px;border-radius:2px;background:linear-gradient(90deg,#3b0764,#1e1b4b);border:1px solid #7c3aed;color:#e9d5ff;font-weight:800;font-size:15px;letter-spacing:2px;">\ud83d\udd2e ' + esc(SEAL_NAME) + '</div>';
                html += isSeal ? '<div data-tggroup="' + esc(g) + '" style="font-size:11px;color:#c4b5fd;font-weight:700;margin:10px 4px 5px 8px;">\u30fb' + esc(g.slice(SEAL_NAME.length + 1)) + '</div>'
                    : '<div data-tggroup="' + esc(g) + '" style="font-size:12px;color:#d9c68e;font-weight:700;margin:12px 4px 6px;">' + esc(g) + '</div>';
                groups[g].forEach(function (r) {
                    var on = api.enabled(r.id);
                    html += '<label data-tgrow="' + esc(r.id) + '" data-tggrp="' + esc(g) + '" data-tgchanged="' + (isChanged(r) ? '1' : '0') + '"'
                        + ' style="display:flex;align-items:center;gap:12px;padding:9px 10px;border:1px solid #293c35;border-radius:2px;margin-bottom:6px;background:#10201f;' + (r.parent ? 'margin-left:22px;' : '')
                        + (r.locked ? 'cursor:not-allowed;opacity:.6;' : 'cursor:pointer;') + '">'
                        + '<input type="checkbox" data-tgid="' + esc(r.id) + '" ' + (on ? 'checked' : '') + (r.locked ? ' disabled' : '')
                        + ' style="width:18px;height:18px;flex:none;accent-color:#b99a58;">'
                        + '<span style="flex:1;min-width:0;"><span style="font-weight:600;">' + esc(r.name) + '</span>'
                        + (r.locked ? '<span style="font-size:11px;color:#fbbf24;margin-left:6px;">\u66ab\u505c\u4f7f\u7528</span>' : '')
                        + (r.desc ? '<span style="display:block;font-size:11px;color:#b2bdad;margin-top:2px;">' + esc(r.desc) + '</span>' : '')
                        + (r.locked ? '<span style="display:block;font-size:11px;color:#fbbf24;margin-top:2px;">' + esc(r.locked) + '</span>' : '')
                        + '</span></label>';
                });
            });
        }
        html += '</div>'
            + '<div id="afk-tg-note" style="display:none;padding:10px 16px;color:#fbbf24;font-size:13px;border-top:1px solid #293c35;flex:0 0 auto;">\u5df2\u8b8a\u66f4\uff0c\u6309\u4e0b\u65b9\u300c\u91cd\u65b0\u6574\u7406\u300d\u5957\u7528\u3002</div>'
            + '<div style="padding:12px 16px;border-top:1px solid #293c35;display:flex;gap:10px;justify-content:flex-end;flex:0 0 auto;">'
            + '<button id="afk-tg-reset" style="background:#293c35;border:1px solid #71826b;color:#e2ddc9;border-radius:2px;padding:8px 14px;cursor:pointer;">\u4ecb\u9762\u6062\u5fa9\u9810\u8a2d</button>'
            + '<button id="afk-tg-reload" style="background:#816633;border:none;color:#fff0bb;font-weight:700;border-radius:2px;padding:8px 16px;cursor:pointer;">\u91cd\u65b0\u6574\u7406</button></div>';

        card.innerHTML = html;
        ov.appendChild(card);
        document.body.appendChild(ov);

        var layer = null, previousFocus = document.activeElement;
        function dismiss() { layer = null; if (ov.parentNode) ov.parentNode.removeChild(ov); if (previousFocus && previousFocus.isConnected && previousFocus.focus) previousFocus.focus(); }
        function close() { if (layer && window.AFK_UI) AFK_UI.closeLayer(layer); else dismiss(); }
        
        if (!document.body.classList.contains('m-unified') && window.AFK_UI && AFK_UI.openLayer) layer = AFK_UI.openLayer(dismiss);
        ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
        card.querySelector('#afk-tg-close').addEventListener('click', close);
        var note = card.querySelector('#afk-tg-note');
        card.querySelectorAll('input[data-tgid]').forEach(function (cb) {
            cb.addEventListener('change', function () {
                var id = cb.getAttribute('data-tgid'); api.set(id, cb.checked);
                note.style.display = 'block';
            });
        });
        card.querySelector('#afk-tg-reset').addEventListener('click', function () {
            options.forEach(function (r) { try { localStorage.removeItem(LS + r.id); } catch (e) {} });
            lsCache = {}; memo = Object.create(null);
            card.querySelectorAll('input[data-tgid]').forEach(function (cb) { cb.checked = api.enabled(cb.getAttribute('data-tgid')); });
            note.style.display = 'block';
        });
        card.querySelector('#afk-tg-reload').addEventListener('click', function () { try { location.reload(); } catch (e) { close(); } });

        
        
        var onlyChanged = false, query = '', ocBtn = card.querySelector('#afk-tg-onlychanged');
        var searchBox = card.querySelector('#afk-tg-search'), emptyEl = card.querySelector('#afk-tg-empty');

        function matchQuery(r) {   
            if (!query) return true;
            var hay = ((r.name || '') + ' ' + (r.desc || '') + ' ' + (r.group || '') + ' ' + (r.seal ? SEAL_NAME : '') + ' ' + r.id).toLowerCase();
            var toks = query.split(/\s+/);
            for (var i = 0; i < toks.length; i++) if (toks[i] && hay.indexOf(toks[i]) < 0) return false;
            return true;
        }
        function applyFilter() {
            var vis = {};
            options.forEach(function (r) { vis[r.id] = (!onlyChanged || isChanged(r)) && matchQuery(r); });
            
            
            if (query && !onlyChanged) options.forEach(function (r) { if (r.parent && vis[r.id]) vis[r.parent] = true; });
            var n = 0;
            card.querySelectorAll('label[data-tgrow]').forEach(function (row) {
                var show = !!vis[row.getAttribute('data-tgrow')];
                row.style.display = show ? 'flex' : 'none';   
                if (show) n++;
            });
            card.querySelectorAll('[data-tggroup]').forEach(function (h) {   
                var g = h.getAttribute('data-tggroup');
                var any = [].slice.call(card.querySelectorAll('label[data-tggrp="' + g.replace(/"/g, '\\"') + '"]'))
                    .some(function (row) { return row.style.display !== 'none'; });
                h.style.display = any ? '' : 'none';
            });
            var sealHead = card.querySelector('[data-tgseal]');   
            if (sealHead) sealHead.style.display = [].slice.call(card.querySelectorAll('[data-tggroup^="' + SEAL_NAME + '\uff5c"]')).some(function (h) { return h.style.display !== 'none'; }) ? '' : 'none';
            if (emptyEl) {
                emptyEl.textContent = query ? '\u627e\u4e0d\u5230\u7b26\u5408\u7684\u4ecb\u9762\u8a2d\u5b9a\u3002' : '\u76ee\u524d\u5168\u90e8\u90fd\u662f\u9810\u8a2d\u503c\u3002';
                emptyEl.style.display = (options.length && n === 0) ? '' : 'none';
            }
        }

        ocBtn.addEventListener('click', function () {
            onlyChanged = !onlyChanged;
            ocBtn.textContent = onlyChanged ? '\u770b\u5168\u90e8\uff08\u6539\u904e ' + changedCount() + ' \u9805\uff09' : '\u53ea\u770b\u6211\u6539\u904e\u7684\uff08' + changedCount() + '\uff09';
            ocBtn.style.background = onlyChanged ? '#0e7490' : '#293c35';
            ocBtn.style.color = onlyChanged ? '#e0f2fe' : '#cbd5e1';
            applyFilter();
        });
        if (searchBox) searchBox.addEventListener('input', function () {
            query = String(searchBox.value || '').trim().toLowerCase();
            applyFilter();
        });
    }

    
    
    function isChanged(r) {
        if (!adjustable(r)) return false;
        var v = null;
        try { v = localStorage.getItem(LS + r.id); } catch (e) { return false; }
        if (v === null) return false;
        return (v === '1') !== !!r.def;
    }
    function changedCount() {
        var n = 0;
        registry.forEach(function (r) { if (isChanged(r)) n++; });
        return n;
    }

    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

    
    
    
    
    function bannerBottom() {
        try {
            var bar = document.getElementById('_orig_pbar');
            if (bar) { var h = bar.getBoundingClientRect().height; if (h > 0) return Math.ceil(h) + 6; }
        } catch (e) {}
        return 0;
    }
    function syncEntryTop() {
        var btn = document.getElementById('afk-toggles-entry'); if (!btn) return;
        var varPx = 0;
        try { varPx = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--orig-bar-h')) || 0; } catch (e) {}
        btn.style.top = (Math.max(varPx, bannerBottom()) + 6) + 'px';   
    }
    function injectEntry() {
        if (document.getElementById('afk-toggles-entry')) return true;
        if (!document.body) return false;
        var btn = document.createElement('button');
        btn.id = 'afk-toggles-entry';
        btn.textContent = '\ud83c\udf9a\ufe0f \u4ecb\u9762';
        btn.title = '\u4ecb\u9762\u8a2d\u5b9a';   
        btn.title = '\u5916\u639b\u958b\u95dc';
        btn.style.cssText = 'position:fixed;left:6px;top:calc(var(--orig-bar-h,0px) + 6px);z-index:100001;background:rgba(15,23,42,.92);border:1px solid #64748b;color:#e2ddc9;border-radius:2px;padding:4px 9px;font-size:14px;font-weight:700;line-height:1.35;cursor:pointer;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.5);';
        
        btn.addEventListener('click', function () {
            var ov = document.getElementById('afk-toggles-overlay');
            if (ov) { if (ov.parentNode) ov.parentNode.removeChild(ov); }
            else openPanel();
        });
        document.body.appendChild(btn);
        return true;
    }
    injectEntry();
    
    
    
    function inStandaloneView() { try { return !!new URLSearchParams(location.search).get('view'); } catch (e) { return false; } }
    
    function syncEntryVisibility() {
        var btn = document.getElementById('afk-toggles-entry');
        if (!btn) { injectEntry(); btn = document.getElementById('afk-toggles-entry'); if (!btn) return; }
        
        var gs = document.getElementById('game-screen');
        var inGame = gs && !gs.classList.contains('hidden');
        var hide = inGame || inStandaloneView();
        btn.style.display = hide ? 'none' : '';
        if (!hide) syncEntryTop();   
    }
    syncEntryVisibility();
    setInterval(function () { if (!document.hidden) syncEntryVisibility(); }, 1000);   
    try { console.log('[AFK-toggles] ready'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-toggles.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
window.AFK_WEBP_FRAMES = { on: true };

}catch(e){try{console.error("[pack] afk-webp-frames-data.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
