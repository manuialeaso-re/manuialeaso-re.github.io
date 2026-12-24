 
;try{ 


(function () {
    'use strict';

    if (window.AFK_TOGGLES) AFK_TOGGLES.register({
        id: 'whbatch', name: '\u5009\u5eab\u6279\u6b21\u5b58\u53d6', group: '\u904a\u6232\u4ecb\u9762', def: false,
        desc: '\u5009\u5eab\u53ef\u52fe\u9078\u3001\u5168\u9078\u3001\u4e00\u6b21\u642c\u5b8c\uff1b\u958b\u8457\u7684\u6642\u5019\u9ede\u6e05\u55ae\u662f\u52fe\u9078\uff0c\u4e0d\u6703\u76f4\u63a5\u642c'
    });
    
    function on() { try { return !!window.AFK_TOGGLES && AFK_TOGGLES.enabled('whbatch'); } catch (e) { return false; } }

    
    function core(name, fallback) { try { return eval(name); } catch (e) { return fallback; } }   

    var NEED = ['renderWarehouseNPC', 'loadWarehouse', 'whTxnSnapshot', 'whTxnCommit',
        '_whStackAbsorb', '_whClearJunkState', 'itemSig', 'uid', 'renderTabs', 'updateUI'];
    for (var i = 0; i < NEED.length; i++) {
        if (typeof window[NEED[i]] !== 'function') {
            try { console.warn('[AFK-whbatch] \u7f3a\u6838\u5fc3\u51fd\u5f0f ' + NEED[i] + ',\u5009\u5eab\u6279\u6b21\u5b58\u53d6\u505c\u7528\u3002'); } catch (e) {}
            return;
        }
    }

    var _batch = false;           
    var selInv = {}, selWh = {};  

    function n(o) { var c = 0; for (var k in o) if (o[k]) c++; return c; }
    function clear(o) { for (var k in o) delete o[k]; }
    function inTown() {
        try { return !!(typeof mapState !== 'undefined' && mapState.current && String(mapState.current).indexOf('town_') === 0); }
        catch (e) { return false; }
    }
    function noStore(id) { var L = core('WH_NO_STORE', []); return !!(L && L.indexOf && L.indexOf(id) >= 0); }
    function whMax() { var v = core('WH_MAX', 20000); return (typeof v === 'number' && v > 0) ? v : 20000; }
    function say(html) { try { if (typeof logSys === 'function') logSys(html); } catch (e) {} }

    
    
    
    
    
    
    var BUSY_MIN_ROWS = 500;   
    function rowsAbout() {
        try { return ((player && player.inv) || []).length + ((loadWarehouse() || {}).items || []).length; }
        catch (e) { return 0; }
    }
    function busy(work) {
        if (rowsAbout() < BUSY_MIN_ROWS) { work(); return; }
        var el = document.createElement('div');
        el.id = 'afk-whb-busy';
        el.innerHTML = '<div>\u642c\u79fb\u4e2d\uff0c\u8acb\u7a0d\u5019\u2026</div>';
        document.body.appendChild(el);
        
        requestAnimationFrame(function () {
            setTimeout(function () {
                try { work(); } finally { var e = document.getElementById('afk-whb-busy'); if (e) e.remove(); }
            }, 0);
        });
    }

    
    function buildSigIdx(arr) {
        var m = {};
        for (var i = 0; i < arr.length; i++) {
            var it = arr[i];
            if (!it || it.gw) continue;
            var k = itemSig(it);
            if (!(k in m)) m[k] = it;
        }
        return m;
    }
    function findStack(idx, it) { return (it && !it.gw) ? (idx[itemSig(it)] || null) : null; }
    function addStack(idx, it) { if (it && !it.gw) { var k = itemSig(it); if (!(k in idx)) idx[k] = it; } }
    function uidSet(arr) { var s = {}; for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].uid != null) s[arr[i].uid] = 1; return s; }

    
    
    
    
    
    function runWithdraw(uids) {
        if (!inTown()) { say('<span class="text-red-400">\u96e2\u958b\u5b89\u5168\u5340\u5f8c\u7121\u6cd5\u4f7f\u7528\u5009\u5eab\u3002</span>'); return; }
        var w = loadWarehouse();
        var snap = whTxnSnapshot();
        var sel = {};
        for (var s = 0; s < uids.length; s++) sel[uids[s]] = 1;
        var invIdx = buildSigIdx(player.inv || []);
        var invUids = uidSet(player.inv || []);
        var keep = [], moved = 0, ids = {};
        for (var i = 0; i < w.items.length; i++) {
            var it = w.items[i];
            if (!it || it.uid == null || !sel[it.uid]) { keep.push(it); continue; }
            
            if (invUids[it.uid]) it.uid = uid();
            invUids[it.uid] = 1;
            _whClearJunkState(it);
            var stack = findStack(invIdx, it);
            if (stack) _whStackAbsorb(stack, it, (it.cnt || 1));
            else { player.inv.push(it); addStack(invIdx, it); }
            ids[it.id] = 1; moved++;
        }
        if (!moved) { say('<span class="text-slate-400">\u6c92\u6709\u53ef\u53d6\u51fa\u7684\u7269\u54c1\u3002</span>'); return; }
        w.items = keep;
        if (!whTxnCommit(w, snap)) { refresh(); return; }
        
        for (var id in ids) {
            try { if (typeof registerEquipObtained === 'function') registerEquipObtained(id); } catch (e) {}
            try { if (typeof registerMiscObtained === 'function') registerMiscObtained(id); } catch (e) {}
            try { if (typeof registerRelicObtained === 'function') registerRelicObtained(id); } catch (e) {}
        }
        clear(selWh);
        refresh();
        say('<span class="text-amber-300 font-bold">\u6279\u6b21\u53d6\u51fa\uff1a\u5df2\u53d6\u51fa ' + moved + ' \u683c\u5230\u80cc\u5305\u3002</span>');
    }

    
    function runDeposit(uids) {
        if (!inTown()) { say('<span class="text-red-400">\u96e2\u958b\u5b89\u5168\u5340\u5f8c\u7121\u6cd5\u4f7f\u7528\u5009\u5eab\u3002</span>'); return; }
        var w = loadWarehouse();
        var snap = whTxnSnapshot();
        var MAX = whMax();
        var sel = {};
        for (var s = 0; s < uids.length; s++) sel[uids[s]] = 1;
        var whIdx = buildSigIdx(w.items);
        var keep = [], moved = 0, full = false, skipNoStore = 0, skipLock = 0;
        var inv = player.inv || [];
        for (var j = 0; j < inv.length; j++) {
            var it = inv[j];
            if (!it || it.uid == null || !sel[it.uid] || full) { keep.push(it); continue; }
            if (noStore(it.id)) { skipNoStore++; keep.push(it); continue; }
            if (it.lock) { skipLock++; keep.push(it); continue; }          
            if (window.__afkItemGuard && window.__afkItemGuard.blocked(it, 'store')) { skipLock++; keep.push(it); continue; }   
            var stack = findStack(whIdx, it);
            if (!stack && w.items.length >= MAX) { full = true; keep.push(it); continue; }   
            if (stack) _whStackAbsorb(stack, it, (it.cnt || 1));
            else { w.items.push(_whClearJunkState(it)); addStack(whIdx, it); }
            moved++;
        }
        if (!moved) {
            say(full ? '<span class="text-red-400">\u5009\u5eab\u5df2\u6eff\uff08\u4e0a\u9650 ' + MAX + ' \u683c\uff09\u3002</span>'
                : '<span class="text-slate-400">\u6c92\u6709\u53ef\u5b58\u5165\u7684\u7269\u54c1' + (skipNoStore ? '\uff08' + skipNoStore + ' \u9805\u4e0d\u53ef\u5b58\u5165\uff09' : '') + '\u3002</span>');
            return;
        }
        player.inv = keep;
        if (!whTxnCommit(w, snap)) { refresh(); return; }
        clear(selInv);
        refresh();
        say('<span class="text-cyan-300 font-bold">\u6279\u6b21\u5b58\u5165\uff1a\u5df2\u5b58\u5165 ' + moved + ' \u683c'
            + (full ? '\uff08\u5009\u5eab\u5df2\u6eff\uff0c\u5176\u9918\u672a\u5b58\u5165\uff09' : '')
            + (skipNoStore ? '\uff0c' + skipNoStore + ' \u9805\u4e0d\u53ef\u5b58\u5165\u5df2\u7565\u904e' : '')
            + (skipLock ? '\uff0c' + skipLock + ' \u9805\u9396\u5b9a\u6216\u53d7\u4fdd\u8b77\u5df2\u7565\u904e' : '') + '\u3002</span>');
    }

    function refresh() {
        try { renderTabs(true); } catch (e) {}
        try { updateUI(); } catch (e) {}
        try { renderWarehouseNPC(document.getElementById('interaction-content')); } catch (e) {}
    }

    
    function css() {
        if (document.getElementById('afk-whb-css')) return;
        var s = document.createElement('style'); s.id = 'afk-whb-css';
        s.textContent = [
            '#afk-whb-toggle.on{background:#0e7490 !important;color:#cffafe !important;border-color:#22d3ee !important;}',
            '.afk-whb-bar{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;padding:5px 7px;',
            '  background:#0b1220;border:1px solid #334155;border-radius:7px;font-size:12px;color:#cbd5e1;}',
            '.afk-whb-bar button{background:#1e293b;border:1px solid #475569;color:#e2e8f0;border-radius:6px;',
            '  padding:3px 9px;font-size:12px;font-weight:bold;cursor:pointer;font-family:inherit;line-height:1.5;}',
            '.afk-whb-bar button:hover{background:#273449;}',
            '.afk-whb-bar button:disabled{opacity:.45;cursor:not-allowed;}',
            '.afk-whb-go{background:#0e7490 !important;border-color:#0891b2 !important;color:#cffafe !important;}',
            '.afk-whb-cnt{color:#fcd34d;font-weight:bold;}',
             
            '.afk-whb-mode [data-tip-uid]::before{content:"\u2610 ";color:#94a3b8;font-weight:bold;}',
            '.afk-whb-mode [data-tip-uid].afk-whb-on::before{content:"\u2611 ";color:#22d3ee;}',
            '.afk-whb-mode [data-tip-uid].afk-whb-on{background:rgba(14,116,144,.45) !important;border-color:#22d3ee !important;}',
            '.afk-whb-mode [data-tip-uid].afk-whb-no{opacity:.4;}',
            '.afk-whb-mode [data-tip-uid].afk-whb-no::before{content:"\u2014 ";}',
             
            '#afk-whb-busy{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;',
            '  background:rgba(2,6,23,.72);}',
            '#afk-whb-busy>div{padding:14px 22px;border-radius:10px;background:#0b1220;border:1px solid #0891b2;',
            '  color:#cffafe;font-size:15px;font-weight:bold;}'
        ].join('');
        (document.head || document.documentElement).appendChild(s);
    }

    
    function rowItem(src, u) {
        try {
            if (src === 'wh') { var w = loadWarehouse(); return (w.items || []).find(function (x) { return x && String(x.uid) === String(u); }) || null; }
            return ((player && player.inv) || []).find(function (x) { return x && String(x.uid) === String(u); }) || null;
        } catch (e) { return null; }
    }

    function eachRow(host, fn) {
        if (!host) return;
        var rows = host.querySelectorAll('[data-tip-uid]');
        for (var i = 0; i < rows.length; i++) fn(rows[i], rows[i].getAttribute('data-tip-uid'));
    }

    function paint() {
        var pairs = [['wh-inv-list', selInv], ['wh-store-list', selWh]];
        for (var p = 0; p < pairs.length; p++) {
            var host = document.getElementById(pairs[p][0]); if (!host) continue;
            host.classList.toggle('afk-whb-mode', _batch);
            var sel = pairs[p][1];
            eachRow(host, function (row, u) { row.classList.toggle('afk-whb-on', !!sel[u]); });
        }
        bars();
    }

    
    function markNoStore() {
        var host = document.getElementById('wh-inv-list'); if (!host || !_batch) return;
        var inv = (player && player.inv) || [], map = {};
        for (var i = 0; i < inv.length; i++) if (inv[i] && inv[i].uid != null) map[inv[i].uid] = inv[i];
        eachRow(host, function (row, u) { var it = map[u]; if (it && noStore(it.id)) row.classList.add('afk-whb-no'); });
    }

    function selectAll(side) {
        var host = document.getElementById(side === 'wh' ? 'wh-store-list' : 'wh-inv-list');
        var sel = side === 'wh' ? selWh : selInv;
        eachRow(host, function (row, u) { if (!row.classList.contains('afk-whb-no')) sel[u] = 1; });
        paint();
    }

    function bars() {
        var defs = [
            { id: 'wh-inv-list', side: 'inv', sel: selInv, act: '\u5b58\u5165', cls: 'afk-whb-go' },
            { id: 'wh-store-list', side: 'wh', sel: selWh, act: '\u53d6\u51fa', cls: 'afk-whb-go' }
        ];
        for (var i = 0; i < defs.length; i++) {
            var d = defs[i];
            var list = document.getElementById(d.id); if (!list) continue;
            var bar = document.getElementById('afk-whb-bar-' + d.side);
            if (!_batch) { if (bar) bar.remove(); continue; }
            if (!bar) {
                bar = document.createElement('div');
                bar.id = 'afk-whb-bar-' + d.side;
                bar.className = 'afk-whb-bar';
                list.parentNode.insertBefore(bar, list);
            }
            var listed = 0, selectable = 0;
            eachRow(list, function (row) { listed++; if (!row.classList.contains('afk-whb-no')) selectable++; });
            var cnt = n(d.sel);
            bar.innerHTML = '';
            var mk = function (txt, cls, on, dis) {
                var b = document.createElement('button');
                b.type = 'button'; b.textContent = txt; if (cls) b.className = cls;
                b.disabled = !!dis; b.addEventListener('click', on); bar.appendChild(b); return b;
            };
            mk('\u5168\u9078\u6b64\u6e05\u55ae (' + selectable + ')', '', (function (side) { return function () { selectAll(side); }; })(d.side), !selectable);
            mk('\u6e05\u9664', '', (function (sel) { return function () { clear(sel); paint(); }; })(d.sel), !cnt);
            var lab = document.createElement('span');
            
            lab.innerHTML = cnt ? ('\u5df2\u52fe <span class="afk-whb-cnt">' + cnt + '</span> \u683c')
                : '<span style="color:#94a3b8;">\u9ede\u6e05\u55ae\uff1d\u52fe\u9078\uff08\u4e0d\u6703\u642c\u8d70\uff09</span>';
            bar.appendChild(lab);
            mk('\u6279\u6b21' + d.act + ' \u25b6', d.cls, (function (side, sel, act) {
                return function () {
                    var uids = []; for (var k in sel) if (sel[k]) uids.push(k);
                    if (!uids.length) return;
                    busy(function () { (side === 'wh' ? runWithdraw : runDeposit)(uids); });
                };
            })(d.side, d.sel, d.act), !cnt);
        }
    }

    
    function bindList(host) {
        if (!host || host.dataset.afkWhb) return;
        host.dataset.afkWhb = '1';   
        host.addEventListener('click', function (e) {
            if (!_batch) return;
            var cell = e.target && e.target.closest ? e.target.closest('[data-tip-uid]') : null;
            if (!cell || !host.contains(cell)) return;
            e.preventDefault(); e.stopPropagation();
            if (e.stopImmediatePropagation) e.stopImmediatePropagation();
            if (cell.classList.contains('afk-whb-no')) return;   
            var sel = cell.getAttribute('data-tip-src') === 'wh' ? selWh : selInv;
            var u = cell.getAttribute('data-tip-uid');
            if (sel[u]) delete sel[u]; else sel[u] = 1;
            cell.classList.toggle('afk-whb-on', !!sel[u]);
            bars();
        }, true);
    }

    function injectToggle() {
        var anchor = document.querySelector('button[onclick*="sortWarehouse"]');
        if (!anchor || document.getElementById('afk-whb-toggle')) return;
        var b = document.createElement('button');
        b.id = 'afk-whb-toggle';
        b.type = 'button';
        b.textContent = '\ud83d\uddc2\ufe0f \u6279\u6b21';
        b.className = 'btn px-4 text-sm font-bold h-8 inline-flex items-center justify-center';
        b.title = '\u6279\u6b21\u6a21\u5f0f\uff1a\u9ede\u6e05\u55ae\u53ea\u52fe\u9078\u4e0d\u642c\u79fb\uff0c\u52fe\u5b8c\u6309\u300c\u6279\u6b21\u5b58\u5165\uff0f\u53d6\u51fa\u300d\u4e00\u6b21\u642c\u5b8c\uff08\u6574\u758a\uff09\u3002\u642c\u5e7e\u767e\u683c\u4e5f\u53ea\u5b58\u6a94\u4e00\u6b21\uff0c\u6bd4\u4e00\u4ef6\u4e00\u4ef6\u9ede\u5feb\u5f97\u591a\u3002';
        b.setAttribute('style', 'background: linear-gradient(135deg, #164e63 0%, #0e7490 28%, #0c3f52 52%, #0891b2 76%, #082f3d 100%); color: #cffafe; border-color: #06b6d4;');
        if (_batch) b.classList.add('on');
        b.addEventListener('click', function () {
            _batch = !_batch;
            if (!_batch) { clear(selInv); clear(selWh); }
            b.classList.toggle('on', _batch);
            paint(); markNoStore(); bars();
        });
        anchor.parentNode.insertBefore(b, anchor.nextSibling);
    }

    
    function teardown() {
        _batch = false; clear(selInv); clear(selWh);
        var t = document.getElementById('afk-whb-toggle'); if (t) t.remove();
        ['afk-whb-bar-inv', 'afk-whb-bar-wh'].forEach(function (id) { var b = document.getElementById(id); if (b) b.remove(); });
        ['wh-inv-list', 'wh-store-list'].forEach(function (id) {
            var h = document.getElementById(id); if (!h) return;
            h.classList.remove('afk-whb-mode');
            eachRow(h, function (row) { row.classList.remove('afk-whb-on'); row.classList.remove('afk-whb-no'); });
        });
    }

    function afterRender() {
        if (!document.getElementById('wh-inv-list')) return;   
        if (!on()) { teardown(); return; }                     
        css();
        injectToggle();
        bindList(document.getElementById('wh-inv-list'));
        bindList(document.getElementById('wh-store-list'));
        markNoStore();
        paint();
    }

    var _render = window.renderWarehouseNPC;
    window.renderWarehouseNPC = function () {
        var r = _render.apply(this, arguments);
        try { afterRender(); } catch (e) { try { console.warn('[AFK-whbatch] afterRender', e); } catch (e2) {} }
        return r;
    };

    
    try { console.log('[AFK-whbatch] hooks OK \u2014 \u5009\u5eab\u6279\u6b21\u5b58\u53d6\u5df2\u639b\u4e0a\uff08\u9810\u8a2d\u95dc\uff0c\u65bc\u300c\ud83c\udf9a\ufe0f \u5916\u639b\u300d\u958b\u555f\uff09\u3002'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-whbatch.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('warehouse')) return;
  var need = ['loadWarehouse', 'whTxnSnapshot', 'whTxnCommit', 'renderWarehouseNPC', 'whMatchFilter', 'whMatchSearch', '_whSearchActive', 'whOneClickDeposit'];
  for (var i = 0; i < need.length; i++) if (typeof window[need[i]] !== 'function') { console.warn('[AFK-whall] \u7f3a\u5c11 ' + need[i] + '\uff0c\u7565\u904e'); return; }

  var inTown = function () { return typeof mapState !== 'undefined' && mapState.current && String(mapState.current).indexOf('town_') === 0; };
  var shown = function (it) { return _whSearchActive() ? whMatchSearch(it) : whMatchFilter(it.id); };
  var clearJunk = function (it) { if (typeof _whClearJunkState === 'function') return _whClearJunkState(it); delete it.junk; delete it.junkSince; return it; };
  var absorb = function (stack, src, n) { stack.cnt = (stack.cnt || 1) + n; if (src && src.lock) { stack.lock = true; stack.junk = false; } };
  var index = function (arr) { var m = new Map(); arr.forEach(function (x) { if (x && !x.gw) { var k = itemSig(x); if (!m.has(k)) m.set(k, x); } }); return m; };
  var redraw = function () {
    try { renderTabs(true); updateUI(); } catch (e) {}
    try { renderWarehouseNPC(document.getElementById('interaction-content')); } catch (e) {}
  };

  
  window.whDepositShown = function (pred) {
    if (!inTown()) { logSys('<span class="text-red-400">\u96e2\u958b\u5b89\u5168\u5340\u5f8c\u7121\u6cd5\u4f7f\u7528\u5009\u5eab\u3002</span>'); return; }
    var w = loadWarehouse(), snap = whTxnSnapshot(), cap = (typeof WH_MAX !== 'undefined') ? WH_MAX : 20000;
    var noStore = (typeof WH_NO_STORE !== 'undefined') ? WH_NO_STORE : [];
    var list = player.inv.filter(function (it) { return it && !it.lock && noStore.indexOf(it.id) < 0 && (typeof pred === 'function' ? pred(it) : shown(it)); });
    if (!list.length) { logSys(typeof pred === 'function' ? '\u80cc\u5305\u6c92\u6709\u7b26\u5408\u689d\u4ef6\u3001\u53ef\u5b58\u5165\u7684\u7269\u54c1\u3002' : '\u76ee\u524d\u5206\u985e\u7684\u80cc\u5305\u6c92\u6709\u53ef\u5b58\u5165\u7684\u7269\u54c1\u3002'); return; }
    var idx = index(w.items), moved = 0, full = false, gone = new Set();
    list.forEach(function (it) {
      if (full) return;
      var stack = it.gw ? null : idx.get(itemSig(it));
      if (!stack && w.items.length >= cap) { full = true; return; }
      gone.add(it.uid);
      var n = it.cnt || 1;
      if (stack) absorb(stack, it, n);
      else { clearJunk(it); w.items.push(it); if (!it.gw) idx.set(itemSig(it), it); }
      moved++;
    });
    player.inv = player.inv.filter(function (it) { return !gone.has(it.uid); });
    if (!whTxnCommit(w, snap)) { redraw(); return; }
    redraw();
    logSys('<span class="text-cyan-300 font-bold">' + (typeof pred === 'function' ? '\u689d\u4ef6\u5b58\u5165' : '\u4e00\u9375\u5b58\u5165') + '\uff1a\u5df2\u5b58\u5165 ' + moved + ' \u9805\u7269\u54c1' + (full ? '\uff08\u5009\u5eab\u5df2\u6eff\uff0c\u90e8\u5206\u672a\u5b58\u5165\uff09' : '') + '\u3002</span>');
  };

  window.whWithdrawShown = function () {
    if (!inTown()) { logSys('<span class="text-red-400">\u96e2\u958b\u5b89\u5168\u5340\u5f8c\u7121\u6cd5\u4f7f\u7528\u5009\u5eab\u3002</span>'); return; }
    var w = loadWarehouse(), snap = whTxnSnapshot();
    var list = w.items.filter(function (it) { return it && shown(it); });
    if (!list.length) { logSys('\u76ee\u524d\u5206\u985e\u7684\u5009\u5eab\u6c92\u6709\u7269\u54c1\u3002'); return; }
    var idx = index(player.inv), uids = new Set(player.inv.map(function (x) { return x.uid; })), gone = new Set(), ids = [];
    list.forEach(function (it) {
      gone.add(it);
      if (!it.uid || uids.has(it.uid)) it.uid = uid();
      uids.add(it.uid);
      clearJunk(it);
      var stack = it.gw ? null : idx.get(itemSig(it));
      if (stack) absorb(stack, it, it.cnt || 1);
      else { player.inv.push(it); if (!it.gw) idx.set(itemSig(it), it); }
      ids.push(it.id);
    });
    w.items = w.items.filter(function (it) { return !gone.has(it); });
    if (!whTxnCommit(w, snap)) { redraw(); return; }
    var seen = {};
    ids.forEach(function (id) {
      if (seen[id]) return; seen[id] = 1;
      try { if (typeof registerEquipObtained === 'function') registerEquipObtained(id); if (typeof registerMiscObtained === 'function') registerMiscObtained(id); if (typeof registerRelicObtained === 'function') registerRelicObtained(id); } catch (e) {}
    });
    redraw();
    logSys('<span class="text-amber-300 font-bold">\u4e00\u9375\u53d6\u51fa\uff1a\u5df2\u53d6\u51fa ' + list.length + ' \u9805\u7269\u54c1\u3002</span>');
  };

  
  var oRender = window.renderWarehouseNPC;
  window.renderWarehouseNPC = function () {
    var r = oRender.apply(this, arguments);
    try {
      var root = document.getElementById('warehouse-window-content') || document.getElementById('interaction-content');
      var old = root && Array.prototype.find.call(root.querySelectorAll('button'), function (b) { return (b.getAttribute('onclick') || '').indexOf('whOneClickDeposit') === 0; });
      if (old && !root.querySelector('#afk-wh-in')) {
        old.textContent = '\u5b58\u5165\u76f8\u540c\u7269\u54c1';
        var mk = function (id, txt, fn, bg, col, bd, tip) {
          var b = document.createElement('button'); b.id = id; b.type = 'button'; b.textContent = txt; b.title = tip;
          b.className = 'btn px-4 text-sm font-bold h-8 inline-flex items-center justify-center';
          b.style.cssText = 'background:' + bg + ';color:' + col + ';border-color:' + bd;
          b.addEventListener('click', fn); return b;
        };
        var bIn = mk('afk-wh-in', '\u4e00\u9375\u5b58\u5165', function () { window.whDepositShown(); }, 'linear-gradient(135deg,#0c4a5e,#0e7490)', '#a5f3fc', '#0891b2', '\u628a\u76ee\u524d\u5206\u985e\uff08\u6216\u641c\u5c0b\u7d50\u679c\uff09\u4e0b\u80cc\u5305\u88e1\u7684\u7269\u54c1\u5168\u90e8\u5b58\u5165\uff1b\u9396\u5b9a\u7269\u54c1\u4e0d\u6703\u5b58\u5165');
        var bOut = mk('afk-wh-out', '\u4e00\u9375\u53d6\u51fa', function () { window.whWithdrawShown(); }, 'linear-gradient(135deg,#6b2a10,#b3490e)', '#fed7aa', '#ea580c', '\u628a\u76ee\u524d\u5206\u985e\uff08\u6216\u641c\u5c0b\u7d50\u679c\uff09\u4e0b\u5009\u5eab\u88e1\u7684\u7269\u54c1\u5168\u90e8\u53d6\u51fa');
        old.parentNode.insertBefore(bIn, old); old.parentNode.insertBefore(bOut, old);
        old.classList.remove('ms-auto'); bIn.classList.add('ms-auto');
      }
    } catch (e) {}
    return r;
  };
  console.log('[AFK-whall] \u5df2\u555f\u7528\uff1a\u5009\u5eab\u4e00\u9375\u5b58\u5165\uff0f\u4e00\u9375\u53d6\u51fa\uff08\u76ee\u524d\u5206\u985e\uff09');
})();

}catch(e){try{console.error("[pack] afk-whall.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('warehouse')) return;   
  if (typeof window.renderWarehouseNPC !== 'function' || typeof window.whDepositShown !== 'function') { console.warn('[AFK-whfilter] \u627e\u4e0d\u5230\u5009\u5eab\u6279\u6b21\u5b58\u5165\uff0c\u7565\u904e'); return; }

  var KEY = 'afk_whfilter_v1';
  var st = { cat: 'all', bless: false, attr: false, anc: false, en: -1, open: false, affix: null, axOpen: false };
  try { var sv = JSON.parse(localStorage.getItem(KEY) || 'null'); if (sv && typeof sv === 'object') Object.keys(st).forEach(function (k) { if (sv[k] !== undefined) st[k] = sv[k]; }); } catch (e) {}
  
  if (!st.affix || typeof st.affix !== 'object') { st.affix = {}; if (st.bless) st.affix.bless = true; if (st.attr) st.affix.attr = true; if (st.anc) st.affix.anc = true; }
  var IG = function () { return window.__afkItemGuard || null; };
  var persist = function () { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

  var CATS = (typeof EQUIP_CATEGORIES !== 'undefined') ? EQUIP_CATEGORIES : [];
  var GROUP_OF = {}; CATS.forEach(function (c) { GROUP_OF[c.key] = c.group; });
  var QJ = function () { return window.__afkQuickJunk || null; };
  var catOf = function (it, d) { try { return equipCatKey(it.id, d); } catch (e) { return ''; } };
  var isGear = function (d) { return d && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc'); };

  
  var options = function () {
    var o = [['all', '\u5168\u90e8\u985e\u5225']];
    [['\u6b66\u5668', 'g:\u6b66\u5668', '\u6b66\u5668\uff08\u5168\u90e8\uff09'], ['\u9632\u5177', 'g:\u9632\u5177', '\u9632\u5177\uff08\u5168\u90e8\uff09'], ['\u98fe\u54c1', 'g:\u98fe\u54c1', '\u98fe\u54c1\uff08\u5168\u90e8\uff09']].forEach(function (g) {
      o.push([g[1], g[2]]);
      CATS.filter(function (c) { return c.group === g[0]; }).forEach(function (c) { o.push(['cat:' + c.key, '\u3000' + g[0] + '\u30fb' + c.name]); });
    });
    var q = QJ();
    if (q && q.itemCats) { o.push(['item', '\u9053\u5177\uff08\u5168\u90e8\uff09']); q.itemCats.forEach(function (c) { o.push(['ic:' + c[0], '\u3000\u9053\u5177\u30fb' + c[1]]); }); }
    else o.push(['item', '\u9053\u5177\uff08\u5168\u90e8\uff09']);
    return o;
  };

  var match = function (it) {
    if (!it) return false;
    var d = DB.items[it.id]; if (!d) return false;
    var c = st.cat;
    if (c !== 'all') {
      if (c === 'item') { if (isGear(d)) return false; }
      else if (c.indexOf('ic:') === 0) { if (isGear(d)) return false; var q = QJ(); if (!q || !q.itemCat || 'ic:' + q.itemCat(d, it.id) !== c) return false; }
      else {
        if (!isGear(d)) return false;
        var ck = catOf(it, d);
        if (c.indexOf('g:') === 0) { if (GROUP_OF[ck] !== c.slice(2)) return false; }
        else if (c.indexOf('cat:') === 0) { if (ck !== c.slice(4)) return false; }
      }
    }
    var ig = IG();
    if (ig) { for (var k in st.affix) if (st.affix[k] && !ig.has(it, k)) return false; }
    else {
      if (st.affix.bless && it.bless !== true) return false;
      if (st.affix.attr && !it.attr) return false;
      if (st.affix.anc && !it.anc) return false;
    }
    if (st.en >= 0 && (Number(it.en) || 0) < st.en) return false;
    return true;
  };
  var depositable = function () {
    var noStore = (typeof WH_NO_STORE !== 'undefined') ? WH_NO_STORE : [];
    var ig = IG();
    return (player.inv || []).filter(function (it) { return it && !it.lock && noStore.indexOf(it.id) < 0 && !(ig && ig.blocked(it, 'store')) && match(it); });
  };

  var redraw = function () { try { window.renderWarehouseNPC(document.getElementById('interaction-content')); } catch (e) {} };
  window.whFilterSet = function (k, v) {
    if (k === 'cat') st.cat = String(v); else if (k === 'en') st.en = Number(v); else if (k === 'open') st.open = !!v; else if (k === 'axOpen') st.axOpen = !!v; else if (k.indexOf('ax:') === 0) { if (v) st.affix[k.slice(3)] = true; else delete st.affix[k.slice(3)]; } else st[k] = !!v;
    persist(); if (k !== 'open' && k !== 'axOpen') redraw();
  };
  window.whFilterDeposit = function () { window.whDepositShown(match); };

  var rowHTML = function () {
    var n = depositable().length;
    var sel = 'class="bg-slate-900 border border-slate-600 text-white rounded py-1 px-2 text-sm"';
    var en = '<option value="-1"' + (st.en < 0 ? ' selected' : '') + '>\u5f37\u5316\u4e0d\u9650</option>';
    for (var k = 1; k <= 15; k++) en += '<option value="' + k + '"' + (st.en === k ? ' selected' : '') + '>+' + k + ' \u4ee5\u4e0a</option>';
    var cb = function (key, label, color) { return '<label class="flex items-center gap-1 whitespace-nowrap"><input type="checkbox"' + (st[key] ? ' checked' : '') + ' onchange="whFilterSet(\'' + key + '\',this.checked)"><span' + (color ? ' style="color:' + color + '"' : '') + '>' + label + '</span></label>'; };
    var AX = IG() ? IG().AFFIX : [['bless', '\u795d\u798f\u7684\uff08\u542b\u6607\u83ef\uff0f\u81f3\u9ad8\uff09', '#fcd34d'], ['attr', '\u6709\u5c6c\u6027', '#7dd3fc'], ['anc', '\u9060\u53e4\u7cfb\u8a5e\u7db4', '#c4b5fd']];
    var axOn = AX.filter(function (a) { return st.affix[a[0]]; });
    var axHTML = function () {
      return '<details class="relative"' + (st.axOpen ? ' open' : '') + ' ontoggle="whFilterSet(\'axOpen\',this.open)"><summary class="cursor-pointer select-none bg-slate-900 border border-slate-600 rounded px-2 py-1 whitespace-nowrap">\u8a5e\u689d\uff1a' + (axOn.length ? axOn.map(function (a) { return a[1]; }).join('\u3001') : '\u4e0d\u9650') + ' \u25be</summary>'
        + '<div class="mt-1 p-2 bg-slate-900 border border-cyan-800 rounded grid gap-1" style="grid-template-columns:repeat(2,minmax(0,max-content));column-gap:14px">'
        + AX.map(function (a) { return '<label class="flex items-center gap-1 whitespace-nowrap"><input type="checkbox"' + (st.affix[a[0]] ? ' checked' : '') + ' onchange="whFilterSet(\'ax:' + a[0] + '\',this.checked)"><span style="color:' + a[2] + '">' + a[1] + '</span></label>'; }).join('')
        + '<div class="text-slate-400" style="grid-column:1/-1;white-space:normal">\u52fe\u4e86\u5e7e\u500b\u5c31\u8981\u5168\u90e8\u90fd\u6709\u624d\u5b58</div></div></details>'
        + (window.openItemGuard ? '<button type="button" onclick="openItemGuard()" class="btn px-2 text-xs h-8" style="background:#1e293b;color:#fcd34d;border-color:#b45309" title="\u8a2d\u5b9a\u54ea\u4e9b\u8a5e\u689d\u7684\u7269\u54c1\u4e0d\u80fd\u5b58\u5009\u5eab">\ud83d\udee1 \u7269\u54c1\u4fdd\u8b77</button>' : '');
    };
    return '<details id="afk-whfilter"' + (st.open ? ' open' : '') + ' ontoggle="whFilterSet(\'open\',this.open)" class="bg-slate-800/60 border border-cyan-900 rounded p-2 text-sm">'
      + '<summary class="cursor-pointer select-none text-cyan-300 font-bold">\ud83d\udd0e \u689d\u4ef6\u5b58\u5165\uff08\u6bd4\u7167\u5feb\u901f\u5ee2\u54c1\uff1a\u4f9d\u985e\u5225\u3001\u90e8\u4f4d\u3001\u8a5e\u689d\u3001\u5f37\u5316\u503c\u6311\u9078\uff09</summary>'
      + '<div class="flex items-center gap-2 flex-wrap mt-2">'
      + '<select ' + sel + ' onchange="whFilterSet(\'cat\',this.value)">' + options().map(function (o) { return '<option value="' + o[0] + '"' + (st.cat === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>'
      + '<select ' + sel + ' onchange="whFilterSet(\'en\',this.value)">' + en + '</select>'
      + axHTML()
      + '<button type="button" onclick="whFilterDeposit()" class="btn px-4 text-sm font-bold h-8 inline-flex items-center justify-center ms-auto"' + (n ? '' : ' disabled')
      + ' style="background:linear-gradient(135deg,#0c4a5e,#0e7490);color:#a5f3fc;border-color:#0891b2" title="\u6574\u758a\u5b58\u5165\uff1b\u9396\u5b9a\u3001\u4e0d\u53ef\u5b58\u5165\u7684\u7269\u54c1\u4e0d\u6703\u5b58">\u5b58\u5165\u7b26\u5408\u7684 ' + n + ' \u4ef6</button>'
      + '</div><div class="text-xs text-slate-400 mt-1">\u52fe\u9078\u7684\u689d\u4ef6\u8981\u5168\u90e8\u7b26\u5408\u624d\u6703\u5b58\uff1b\u9396\u5b9a\u3001\u4e0d\u53ef\u5b58\u5165\u3001\ud83d\udee1 \u7269\u54c1\u4fdd\u8b77\u8a2d\u5b9a\u6210\u4e0d\u80fd\u5b58\u7684\u7269\u54c1\u4e0d\u6703\u5b58\u3002\u8207\u4e0a\u9762\u7684\u300c\u7269\u54c1\u5206\u985e\u300d\u7121\u95dc\u3002</div></details>';
  };

  var oRender = window.renderWarehouseNPC;
  window.renderWarehouseNPC = function () {
    
    
    var c0 = document.getElementById('warehouse-window-content'), s0 = c0 ? c0.scrollTop : 0;
    var r = oRender.apply(this, arguments);
    try {
      var root = document.getElementById('warehouse-window-content') || document.getElementById('interaction-content');
      var grid = root && root.querySelector('#wh-inv-list');
      grid = grid && grid.closest('.grid');
      if (grid && !root.querySelector('#afk-whfilter')) {
        var box = document.createElement('div'); box.innerHTML = rowHTML();
        grid.parentNode.insertBefore(box.firstChild, grid);
      }
    } catch (e) { console.warn('[AFK-whfilter] ui', e); }
    try { var c1 = document.getElementById('warehouse-window-content'); if (c1 && s0 > 0 && c1.scrollTop !== s0) c1.scrollTop = s0; } catch (e) {}
    return r;
  };
  window.__afkWhFilter = { match: match, state: st, depositable: depositable };
  console.log('[AFK-whfilter] \u5df2\u555f\u7528\uff1a\u5009\u5eab\u689d\u4ef6\u5b58\u5165');
})();

}catch(e){try{console.error("[pack] afk-whfilter.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 










(function () {
    'use strict';
    if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('dograce')) return;   

    
    
    (function () { if (document.getElementById('afk-dograce-css')) return; var st = document.createElement('style'); st.id = 'afk-dograce-css'; st.textContent = "\n/* ===== \ud83d\udc15 \u5947\u5ca9\u8cfd\u72d7\u5834\u6d6e\u52d5\u8996\u7a97 / \u7e2e\u7403 / U \u578b\u8cfd\u9053 ===== */\n/* \u53ef\u7528\u9ad8\u5ea6\uff1d\u756b\u9762 - \u9802\u7aef\u6a6b\u5e45 - \u5e95\u90e8\u5c0e\u89bd,\u516c\u5f0f\u8207 afk-mobile \u4e00\u81f4\u3002\n   \u26a0 \u4e00\u5b9a\u8981 dvh:\u624b\u6a5f\u700f\u89bd\u5668\u7684 100vh \u662f\u300c\u5de5\u5177\u5217\u6536\u8d77\u6642\u300d\u7684\u9ad8\u5ea6,\u6bd4\u5be6\u969b\u770b\u5f97\u5230\u7684\u9084\u5927 \u2192 \u5e95\u90e8\u6703\u88ab\u5c0e\u89bd\u5403\u6389,\n     \u800c\u4e14\u53ea\u5728\u771f\u6a5f\u4e0a\u624d\u770b\u5f97\u51fa\u4f86(\u684c\u6a5f/\u6a21\u64ec\u5668\u7684\u8996\u7a97\u9ad8\u5ea6\u56fa\u5b9a,vh \u8ddf dvh \u4e00\u6a23\u5927,\u6e2c\u4e0d\u51fa\u4f86)\u3002\n   \u524d\u4e00\u884c vh \u7248\u662f\u7d66\u4e0d\u8a8d\u5f97 dvh \u7684\u820a\u700f\u89bd\u5668\u588a\u5e95(\u4e0d\u7559\u7684\u8a71\u6574\u689d height \u6703\u5931\u6548\u3001\u8996\u7a97\u584c\u6210\u4e00\u689d)\u3002\n   --m-nav-h \u6c92\u4eba\u8a2d\u6642 fallback 0 \u525b\u597d\u6b63\u78ba:\u90a3\u4ee3\u8868 afk-mobile \u95dc\u8457\u3001\u6839\u672c\u6c92\u6709\u5e95\u90e8\u5c0e\u89bd\u3002 */\n.dograce-win{position:fixed;z-index:74;width:min(94vw,430px);display:flex;flex-direction:column;\n  height:min(calc((100vh - var(--orig-bar-h,0px) - var(--m-nav-h,0px)) * .92),760px);\n  height:min(calc((100dvh - var(--orig-bar-h,0px) - var(--m-nav-h,0px)) * .92),760px);\n  border:2px solid #8b6a2f;border-radius:12px;background:#0f1621f5;box-shadow:0 18px 40px #000c;color:#e2e8f0;\n  user-select:none;touch-action:none;font-family:Arial,\"Microsoft JhengHei\",sans-serif}\n.dograce-win.is-min{height:auto}\n.dograce-head{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:8px 10px;cursor:grab;\n  color:#fff3c4;border-bottom:1px solid #8b6a2f;border-radius:10px 10px 0 0;\n  background:linear-gradient(135deg,#3d2b0e,#9b7629,#5f4517,#b28c38,#34240d)}\n.dograce-title{font-weight:900;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.dograce-phase{font-weight:600;font-size:12px;color:#fde68a}\n.dograce-headbtns{display:flex;gap:4px;flex:0 0 auto}\n.dograce-hb{width:26px;height:26px;border:1px solid #d9bd70;border-radius:6px;background:#151b25;color:#fff3cf;font-size:13px;line-height:1;cursor:pointer;padding:0}\n.dograce-hb:hover{background:#243040}\n.dograce-body{flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden}\n/* \u5206\u9801 */\n.dograce-tabs{flex:0 0 auto;display:flex;border-bottom:1px solid #33414d}\n.dograce-tab{flex:1;padding:8px 4px;background:#141c28;color:#94a3b8;border:0;border-right:1px solid #33414d;font-size:13px;font-weight:700;cursor:pointer}\n.dograce-tab:last-child{border-right:0}\n.dograce-tab.is-active{background:#1e2b3d;color:#fde68a;box-shadow:inset 0 -2px 0 #b28c38}\n.dograce-panel{flex:1;min-height:0;position:relative;overflow:hidden}\n/* \u5927 U \u578b\u8cfd\u9053 */\n.dograce-trackview{position:relative;width:100%;height:100%;background:radial-gradient(ellipse at 50% 12%,#14241a,#0a1109);overflow:hidden}\n#dograce-svg{width:100%;height:100%;display:block}\n.dograce-band{fill:#1f3324;stroke:#3c5a3f;stroke-width:1.5;opacity:.95}\n.dograce-laneline{fill:none;stroke:#ffffff26;stroke-width:.8;stroke-dasharray:3 3}\n.dograce-line{stroke:#e2e8f0;stroke-width:3;stroke-dasharray:3 2;opacity:.85}\n.dograce-finish{stroke:#fbbf24;opacity:1;stroke-dasharray:none;stroke-width:4}\n.dograce-dogs{position:absolute;inset:0;pointer-events:none}\n.dograce-dog{position:absolute;transform:translate(-50%,-66%);display:flex;flex-direction:column;align-items:center;transition:left .08s linear,top .08s linear}\n.dograce-dog img{width:44px;height:44px;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 3px 3px #000b)}\n.dograce-plate{font-size:10px;font-weight:700;line-height:1;color:#f8fafc;background:#0b1220dd;border:1px solid;border-radius:4px;padding:1px 4px;margin-bottom:2px;white-space:nowrap;text-shadow:0 1px 2px #000}\n.dograce-plate b{display:inline-block;color:#0b1220;border-radius:3px;padding:0 3px;margin-right:2px;font-weight:900}\n.dograce-overlay{position:absolute;left:0;right:0;top:0;z-index:5;text-align:center;pointer-events:none;padding:6px 8px}\n/* \u7d42\u9ede\u5728\u8cfd\u9053\u4e0a\u65b9,\u6240\u4ee5\u7372\u52dd\u6846\u6539\u8cbc\u4e0b\u7de3(U \u578b\u5f4e\u9053\u4ee5\u4e0b\u672c\u4f86\u5c31\u662f\u7a7a\u7684),\u4e0d\u64cb\u885d\u7dda\u756b\u9762 */\n.dograce-overlay.is-result{top:auto;bottom:10px;z-index:500}\n.dograce-ov-top{display:inline-block;font-size:14px;font-weight:800;color:#fde68a;text-shadow:0 1px 3px #000,0 0 6px #000;background:#0b1220d9;border-radius:7px;padding:3px 9px}\n.dograce-ov-panel{display:inline-block;background:#0b1220e6;border:1px solid #8b6a2f;border-radius:9px;padding:5px 11px}\n.dograce-ov-mid{margin-top:38%;font-size:22px;font-weight:900;color:#fbbf24;text-shadow:0 2px 6px #000}\n.dograce-ov-win{font-size:20px;font-weight:900;color:#fff;text-shadow:0 2px 6px #000,0 0 10px #000}\n.dograce-ov-rank{margin-top:3px;font-size:13px;font-weight:700;color:#e2e8f0;text-shadow:0 1px 3px #000}\n.dograce-ov-rank span{margin:0 5px}\n/* \u4e0b\u6ce8 / \u7d00\u9304 \u5167\u5bb9\u5340\u53ef\u6372\u52d5 */\n.dograce-betwrap,.dograce-tkwrap{position:absolute;inset:0;overflow-y:auto;padding:9px;touch-action:manipulation;background:#0f1621}\n.dograce-prev{margin:2px 0 8px;padding:5px 8px;border:1px solid #33414d;border-radius:6px;background:#141c28;font-size:12px;color:#cbd5e1}\n.dograce-betbar{display:flex;align-items:center;gap:6px;margin-bottom:6px;font-size:13px;font-weight:800;color:#fde68a}\n.dograce-cur{flex:1;min-width:0;padding:5px 6px;border:1px solid #475569;border-radius:6px;background:#141c28;color:#cbd5e1;font-size:12.5px;font-weight:800;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.dograce-cur.is-on{border-color:#d9bd70;background:#2a2410;color:#fde68a}\n.dograce-chips{display:flex;align-items:center;gap:3px;margin-bottom:7px;font-size:11px;color:#94a3b8;font-weight:600}\n.dograce-chip{min-width:24px;height:22px;border:1px solid #475569;border-radius:5px;background:#1e293b;color:#e2e8f0;font-size:11px;cursor:pointer;padding:0 4px}\n.dograce-chip.is-on{background:#b28c38;color:#0b1220;border-color:#d9bd70;font-weight:800}\n.dograce-resultbar{margin-bottom:6px;padding:5px 7px;border:1px solid #475569;border-radius:6px;background:#141c28;font-size:12px;line-height:1.5}\n.dograce-resultbar b{margin-right:4px}\n.dograce-photo{color:#fca5a5;font-weight:800}\n.dograce-doglist{display:flex;flex-direction:column;gap:4px}\n.dograce-dogcard{display:flex;align-items:center;gap:6px;padding:5px 6px;border:1px solid #33414d;border-radius:7px;background:#161f2c}\n.dograce-num{flex:0 0 auto;width:20px;height:20px;border-radius:5px;color:#0b1220;font-weight:900;font-size:12px;display:flex;align-items:center;justify-content:center}\n.dograce-name{flex:1;min-width:0;font-size:13px;font-weight:700;line-height:1.15;display:flex;flex-direction:column}\n.dograce-name small{font-size:10px;font-weight:400;color:#94a3b8}\n.dograce-odds{flex:0 0 auto;font-size:13px;font-weight:800;color:#fbbf24;text-align:right}\n.dograce-odds small{display:block;font-size:9.5px;font-weight:600;color:#94a3b8}\n.dograce-mine{display:inline-block;font-size:10px;color:#6ee7b7;border:1px solid #10b981;border-radius:4px;padding:0 4px}\n.dograce-dry{display:inline-block;font-size:10px;color:#fcd34d;border:1px solid #b45309;border-radius:4px;padding:0 4px}\n.dograce-betbtn{flex:0 0 auto;padding:4px 9px;border:1px solid #16a34a;border-radius:6px;background:linear-gradient(135deg,#166534,#22c55e);color:#eafff1;font-weight:800;font-size:12px;cursor:pointer}\n.dograce-betbtn:hover{filter:brightness(1.12)}\n.dograce-lock{flex:0 0 auto;color:#64748b;width:44px;text-align:center}\n.dograce-foot{margin-top:7px;font-size:10px;color:#64748b;text-align:center}\n/* \u7d00\u9304\u9762\u677f */\n.dograce-tkhead{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;font-size:13px;font-weight:800;color:#fde68a}\n.dograce-clear{border:1px solid #475569;border-radius:5px;background:#1e293b;color:#cbd5e1;font-size:10px;padding:3px 6px;cursor:pointer}\n.dograce-empty{padding:22px 8px;text-align:center;color:#64748b;font-size:12px}\n.dograce-tklist{display:flex;flex-direction:column;gap:5px}\n.dograce-tk{display:grid;grid-template-columns:1fr auto;grid-template-areas:\"main right\" \"sub right\";gap:1px 8px;padding:6px 8px;border:1px solid #33414d;border-left-width:4px;border-radius:6px;background:#161f2c}\n.dograce-tk.pend{border-left-color:#64748b}\n.dograce-tk.win{border-left-color:#fbbf24;background:#2a2410}\n.dograce-tk.lose{border-left-color:#7f1d1d;opacity:.75}\n.dograce-tk-main{grid-area:main;font-size:13px}\n.dograce-tk-odds{font-size:11px;color:#94a3b8}\n.dograce-tk-sub{grid-area:sub;font-size:10px;color:#64748b}\n.dograce-tk-right{grid-area:right;display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:3px}\n.dograce-tk-badge{font-size:11px;font-weight:700}\n.dograce-tk-pay{font-size:11px;color:#6ee7b7;font-weight:700}\n/* \u7e2e\u7403 */\n.dograce-ball{position:fixed;z-index:74;width:56px;height:56px;border-radius:50%;border:2px solid #d9bd70;\n  background:radial-gradient(circle at 40% 35%,#3d2b0e,#0f1621);box-shadow:0 6px 16px #000b;color:#fde68a;\n  display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;touch-action:none;user-select:none}\n.dograce-ball-ico{font-size:20px;line-height:1}\n.dograce-ball-cd{font-size:10px;font-weight:800;line-height:1;margin-top:1px}\n/* \u7e2e\u7403\u968e\u6bb5\u8272\uff1a\u4e00\u773c\u770b\u51fa\u80fd\u4e0d\u80fd\u62bc\u6ce8 / \u958b\u8cfd\u5012\u6578 */\n.dograce-ball.db-bet{border-color:#22c55e;box-shadow:0 6px 16px #000b,0 0 10px #22c55e88;color:#bbf7d0}\n.dograce-ball.db-parade{border-color:#f59e0b;box-shadow:0 6px 16px #000b,0 0 12px #f59e0bcc;color:#fde68a;animation:dograce-pulse 1s ease-in-out infinite}\n.dograce-ball.db-race{border-color:#ef4444;box-shadow:0 6px 16px #000b,0 0 14px #ef4444cc;color:#fecaca;animation:dograce-pulse .7s ease-in-out infinite}\n.dograce-ball.db-result{border-color:#d9bd70;box-shadow:0 6px 16px #000b,0 0 10px #d9bd7099;color:#fde68a}\n@keyframes dograce-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}\n@media(max-width:760px){\n  .dograce-win{width:96vw;\n    height:calc((100vh - var(--orig-bar-h,0px) - var(--m-nav-h,0px)) * .96);\n    height:calc((100dvh - var(--orig-bar-h,0px) - var(--m-nav-h,0px)) * .96)}\n  .dograce-dog img{width:50px;height:50px}\n  .dograce-plate{font-size:11px}\n}\n"; (document.head || document.documentElement).appendChild(st); })();

    
    var CYCLE_MS = 300000;      
    var BET_MS = 240000;        
    var PARADE_MS = 250000;     
    var RACE_MS = 270000;       
    
    var RACE_DUR = RACE_MS - PARADE_MS;   

    
    var HOUSE_EDGE = 0.1;               
    var LEGACY_TICKET_PRICE = 10000;    
    var TICKET_KEEP = 40;               
    var CUR_GOLD = 'gold', CUR_DIA = 'dia';
    var GOLD_CHIPS = [                  
        { v: 10000, label: '1\u842c' }, { v: 100000, label: '10\u842c' },
        { v: 1000000, label: '100\u842c' }, { v: 10000000, label: '1000\u842c' }
    ];
    var DIA_CHIPS = [                   
        { v: 1, label: '1' }, { v: 5, label: '5' }, { v: 10, label: '10' }, { v: 50, label: '50' }
    ];

    
    var DOGS = [
        { name: '\u8a79\u4e15', form: '\u675c\u8cd3\u72d7', color: '#ef4444', baseRating: 10.0, variance: 0.15 },
        { name: '\u6770\u4f96', form: '\u72fc', color: '#3b82f6', baseRating: 8.6, variance: 0.22 },
        { name: '\u5361\u4e15\u5c3c', form: '\u67ef\u5229', color: '#22c55e', baseRating: 7.2, variance: 0.34 },
        { name: '\u5f37\u68ee', form: '\u7267\u7f8a\u72ac', color: '#eab308', baseRating: 6.1, variance: 0.42 },
        { name: '\u6478\u7d22', form: '\u54c8\u58eb\u5947', color: '#a855f7', baseRating: 5.2, variance: 0.52 },
        { name: '\u83ab\u5361\u59ae', form: '\u5c0f\u7375\u72ac', color: '#ec4899', baseRating: 4.1, variance: 0.70 },
        { name: '\u5b50\u5f48', form: '\u72d0\u72f8', color: '#f97316', baseRating: 3.1, variance: 0.85 },
        { name: '\u5feb\u6a02', form: '\u8056\u4f2f\u7d0d\u72ac', color: '#14b8a6', baseRating: 2.2, variance: 0.78 }
    ];
    var N_DOGS = DOGS.length;
    var STATES = [
        { label: '\u6975\u4f73', emoji: '\ud83d\udd25', mod: 2.4 },
        { label: '\u826f\u597d', emoji: '\ud83d\ude0a', mod: 1.1 },
        { label: '\u666e\u901a', emoji: '\ud83d\ude10', mod: 0.0 },
        { label: '\u6b20\u4f73', emoji: '\ud83d\ude30', mod: -1.2 },
        { label: '\u4f4e\u8ff7', emoji: '\ud83e\udd76', mod: -2.6 }
    ];
    var STATE_PICK_W = [1, 2, 3, 2, 1];
    var TEMP = 3.0;   

    
    
    
    var BASE_PROB = (function () {
        var w = [], s = 0, i;
        for (i = 0; i < DOGS.length; i++) { w.push(Math.exp(DOGS[i].baseRating / TEMP)); s += w[i]; }
        for (i = 0; i < w.length; i++) w[i] /= s;
        return w;
    })();

    
    
    var SCRIPTS = [
        { key: 'comeback', w: 32, wexp: [1.45, 1.75], sexp: [0.60, 0.80], gap: [0.010, 0.030] },   
        { key: 'nearmiss', w: 28, wexp: [0.95, 1.15], sexp: [1.50, 1.80], gap: [0.002, 0.008] },   
        { key: 'wire', w: 22, wexp: [0.60, 0.80], sexp: [1.35, 1.65], gap: [0.012, 0.038] },       
        { key: 'duel', w: 18, wexp: [0.95, 1.10], sexp: null, gap: [0.002, 0.006] }                
    ];
    var MID_WOBBLE = 2.5;   
    var WOB_SKEW = 0.7;     
    
    
    
    var LINEAR_MIX = 0.45;
    var DROUGHT_FACTOR = 2.5;             
    var DROUGHT_MIN_SHOW = 6;             
    var DROUGHT_MAX = 200;                
    var UPSET_ODDS = 15;                  

    
    var _nowOverride = null;
    function nowMs() { return (_nowOverride != null) ? _nowOverride : Date.now(); }

    
    function hash32(n) {
        n = n >>> 0;
        n = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
        n ^= n >>> 13; n = Math.imul(n, 0xc2b2ae35); n ^= n >>> 16;
        return n >>> 0;
    }
    function mulberry32(a) {
        return function () {
            a |= 0; a = (a + 0x6D2B79F5) | 0;
            var t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    function pickWeighted(rng, weights) {
        var s = 0, i; for (i = 0; i < weights.length; i++) s += weights[i];
        var r = rng() * s;
        for (i = 0; i < weights.length; i++) { r -= weights[i]; if (r < 0) return i; }
        return weights.length - 1;
    }
    function clamp01(x) { return x < 0 ? 0 : (x > 1 ? 1 : x); }
    function smooth(x) { x = clamp01(x); return x * x * (3 - 2 * x); }

    
    function phaseOf(now) {
        var raceId = Math.floor(now / CYCLE_MS);
        var e = now - raceId * CYCLE_MS;
        var phase;
        if (e < BET_MS) phase = 'bet';
        else if (e < PARADE_MS) phase = 'parade';
        else if (e < RACE_MS) phase = 'race';
        else phase = 'result';
        return { raceId: raceId, e: e, phase: phase };
    }

    
    
    
    
    var _raceCache = {}, _winnerCache = {};
    function raceHead(raceId) {
        var rng = mulberry32(hash32(raceId));
        var i, dogs = [];
        for (i = 0; i < N_DOGS; i++) {
            var base = DOGS[i];
            var st = pickWeighted(rng, STATE_PICK_W);
            var stateMod = STATES[st].mod * (0.6 + base.variance);
            var power = base.baseRating + stateMod;
            dogs.push({
                idx: i, name: base.name, form: base.form, color: base.color, variance: base.variance,
                stateIdx: st, state: STATES[st].label, stateEmoji: STATES[st].emoji, power: power
            });
        }
        var sumW = 0;
        for (i = 0; i < N_DOGS; i++) { dogs[i]._w = Math.exp(dogs[i].power / TEMP); sumW += dogs[i]._w; }
        for (i = 0; i < N_DOGS; i++) {
            dogs[i].prob = dogs[i]._w / sumW;
            dogs[i].odds = Math.max(1.2, Math.round((1 / dogs[i].prob) * (1 - HOUSE_EDGE) * 10) / 10);
        }
        var winner = pickWeighted(rng, dogs.map(function (d) { return d._w; }));
        _winnerCache[raceId] = winner;
        return { rng: rng, dogs: dogs, winner: winner };
    }
    function seededRace(raceId) {
        if (_raceCache[raceId]) return _raceCache[raceId];
        var head = raceHead(raceId), rng = head.rng, dogs = head.dogs, winner = head.winner;
        var i, rest = [];
        for (i = 0; i < N_DOGS; i++) if (i !== winner) rest.push({ idx: i, s: dogs[i].power + (rng() - 0.5) * 3 });
        rest.sort(function (a, b) { return b.s - a.s; });
        var order = [winner].concat(rest.map(function (o) { return o.idx; }));
        var rankOf = {}; for (i = 0; i < order.length; i++) rankOf[order[i]] = i;

        
        
        var sc = SCRIPTS[pickWeighted(rng, SCRIPTS.map(function (s) { return s.w; }))];
        var second = order[1];
        var charger = (sc.key === 'comeback') ? winner : second;
        var gap = sc.gap[0] + rng() * (sc.gap[1] - sc.gap[0]);       
        var spread = 0.012 + rng() * 0.033;                          
        var winnerExp = sc.wexp[0] + rng() * (sc.wexp[1] - sc.wexp[0]);
        var anim = [];
        for (i = 0; i < N_DOGS; i++) {
            var rank = rankOf[i];
            var finish = rank === 0 ? 1.0 : (1.0 - gap - (rank - 1) * spread);
            var exp;
            if (i === winner) exp = winnerExp;
            else if (i === second) exp = (sc.key === 'duel') ? winnerExp + (rng() - 0.5) * 0.1 : sc.sexp[0] + rng() * (sc.sexp[1] - sc.sexp[0]);
            else exp = 0.9 + rng() * 0.25;   
            
            
            var boosted = (i !== winner && i !== charger);
            anim.push({
                finish: Math.max(0.05, finish),
                exp: Math.max(0.5, Math.min(1.9, exp)),
                wAmp: (0.045 + dogs[i].variance * 0.075) * (boosted ? MID_WOBBLE : 1),
                wFreq: boosted ? (0.6 + rng() * 0.7) : (1.2 + rng() * 1.2),
                wPhase: rng() * Math.PI * 2
            });
        }
        var race = {
            raceId: raceId, startMs: raceId * CYCLE_MS, dogs: dogs, order: order, rankOf: rankOf,
            winner: winner, script: sc.key, charger: charger, gap: gap, anim: anim
        };
        
        race.chargerMidRank = rankAt(race, charger, 0.5);
        _raceCache[raceId] = race;
        return race;
    }

    
    function progressAt(race, dogIdx, u) {
        u = clamp01(u);
        var a = race.anim[dogIdx];
        var shape = (LINEAR_MIX * u + (1 - LINEAR_MIX) * Math.pow(u, a.exp)) * a.finish;
        var wob = a.wAmp * Math.sin(Math.PI * 2 * (a.wFreq * u + a.wPhase)) * Math.pow(u, WOB_SKEW) * (1 - u);
        var p = shape + wob;
        if (p < 0) p = 0;
        var cap = (dogIdx === race.winner) ? 1.0 : a.finish;   
        if (p > cap) p = cap;
        return p;
    }
    function rankAt(race, dogIdx, u) {
        var p = progressAt(race, dogIdx, u), r = 0;
        for (var i = 0; i < N_DOGS; i++) if (i !== dogIdx && progressAt(race, i, u) > p) r++;
        return r;
    }
    function orderAt(race, u) {
        var arr = [];
        for (var i = 0; i < N_DOGS; i++) arr.push({ i: i, p: progressAt(race, i, u) });
        arr.sort(function (a, b) { return b.p - a.p; });
        return arr;
    }
    function gapWord(g) {
        if (g < 0.005) return '\u4e00\u500b\u9f3b\u5c16';
        if (g < 0.014) return '\u534a\u500b\u8eab\u4f4d';
        if (g < 0.032) return '\u4e00\u500b\u8eab\u4f4d';
        return '\u597d\u5e7e\u500b\u8eab\u4f4d';
    }
    function winnerOf(raceId) {
        var w = _winnerCache[raceId];
        return (w === undefined) ? raceHead(raceId).winner : w;
    }
    function recentForm(dogIdx, curRaceId, K) {
        var w = 0, total = 0;
        for (var r = curRaceId - K; r < curRaceId; r++) { if (r < 0) continue; total++; if (winnerOf(r) === dogIdx) w++; }
        return { w: w, total: total };
    }
    
    function droughtOf(dogIdx, curRaceId) {
        var n = 0;
        for (var r = curRaceId - 1; r >= 0 && n < DROUGHT_MAX; r--) {
            if (winnerOf(r) === dogIdx) break;
            n++;
        }
        return n;
    }
    
    function droughtThreshold(dogIdx) {
        return Math.max(DROUGHT_MIN_SHOW, Math.round(DROUGHT_FACTOR / BASE_PROB[dogIdx]));
    }

    
    
    function diaReady() {
        return typeof window.pandoraGetSharedDiamonds === 'function' && typeof window.pandoraAdjustSharedDiamonds === 'function';
    }
    function diaBalance() {
        if (!diaReady()) return 0;
        var n = Number(window.pandoraGetSharedDiamonds());
        return isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
    }
    function diaAdjust(delta) {
        if (!diaReady()) return { ok: false, error: '\u9f8d\u4e4b\u947d\u77f3\u7cfb\u7d71\u672a\u5c31\u7dd2\u3002' };
        var r = window.pandoraAdjustSharedDiamonds(delta) || {};
        if (r.ok) return { ok: true };
        return { ok: false, error: r.error || (r.busy ? '\u5171\u7528\u8cc7\u6599\u5fd9\u788c\u4e2d\uff0c\u8acb\u7a0d\u5f8c\u518d\u8a66\u3002' : '\u9f8d\u4e4b\u947d\u77f3\u7570\u52d5\u5931\u6557\u3002') };
    }
    
    function persistOk() {
        try { return typeof saveGame === 'function' && saveGame() === true; }
        catch (e) { console.warn('[dograce] saveGame failed', e); return false; }
    }

    function ensureTickets() {
        if (typeof player === 'undefined' || !player) return null;
        if (!Array.isArray(player.raceTickets)) player.raceTickets = [];
        return player.raceTickets;
    }
    function ticketCur(tk) { return tk.cur === CUR_DIA ? CUR_DIA : CUR_GOLD; }   
    function ticketStake(tk) {
        if (tk.stake > 0) return Math.floor(tk.stake);
        return Math.floor((tk.count || 0) * LEGACY_TICKET_PRICE);   
    }
    function payoutOf(cur, stake, odds) {
        var raw = stake * odds;
        return cur === CUR_DIA ? Math.floor(raw) : Math.round(raw);   
    }
    function ticketPayout(tk) { return payoutOf(ticketCur(tk), ticketStake(tk), tk.odds || 0); }
    function betsThisRace(raceId) {
        var out = {};
        out[CUR_GOLD] = { total: 0, byDog: {} };
        out[CUR_DIA] = { total: 0, byDog: {} };
        var t = ensureTickets(); if (!t) return out;
        for (var i = 0; i < t.length; i++) {
            var tk = t[i]; if (tk.raceId !== raceId) continue;
            var side = out[ticketCur(tk)], s = ticketStake(tk);
            side.total += s;
            side.byDog[tk.dogIdx] = (side.byDog[tk.dogIdx] || 0) + s;
        }
        return out;
    }
    function goldBalance() { return (typeof player !== 'undefined' && player && player.gold) || 0; }
    function balanceOf(cur) { return cur === CUR_DIA ? diaBalance() : goldBalance(); }

    function placeBet(dogIdx, amount, cur) {
        cur = (cur === CUR_DIA) ? CUR_DIA : CUR_GOLD;
        amount = Math.floor(amount);
        if (typeof player === 'undefined' || !player || !player.cls) { logMsg('\u5c1a\u672a\u8f09\u5165\u89d2\u8272\uff0c\u7121\u6cd5\u4e0b\u6ce8\u3002', true); return false; }
        var ph = phaseOf(nowMs());
        if (ph.phase !== 'bet') { logMsg('\u5df2\u5c01\u76e4\uff0c\u7b49\u4e0b\u4e00\u5834\u518d\u4e0b\u6ce8\u3002', true); return false; }
        if (!(amount > 0)) return false;
        if (cur === CUR_DIA && !diaReady()) { logMsg('\u9f8d\u4e4b\u947d\u77f3\u7cfb\u7d71\u672a\u5c31\u7dd2\u3002', true); return false; }
        if (balanceOf(cur) < amount) { logMsg(cur === CUR_DIA ? '\u9f8d\u4e4b\u947d\u77f3\u4e0d\u8db3\u3002' : '\u91d1\u5e63\u4e0d\u8db3\u3002', true); return false; }
        var dog = seededRace(ph.raceId).dogs[dogIdx];
        var t = ensureTickets();
        var tk = { raceId: ph.raceId, dogIdx: dogIdx, dogName: dog.name, cur: cur, stake: amount, odds: dog.odds, claimed: false };
        if (cur === CUR_DIA) {
            var paid = diaAdjust(-amount);
            if (!paid.ok) { logMsg(paid.error, true); return false; }
            t.push(tk);
            if (!persistOk()) {
                t.pop(); diaAdjust(amount);
                logMsg('\u5b58\u6a94\u6c92\u6210\u529f\uff0c\u5df2\u9000\u56de ' + fmtAmt(cur, amount) + '\u3002', true);
                return false;
            }
            refreshUI();
        } else {
            player.gold -= amount;
            t.push(tk);
            afterGoldChange();
        }
        try { if (window.__afkGameHall && window.__afkGameHall.statAdd) window.__afkGameHall.statAdd('dog', cur, amount, 0, 0, true); } catch (e) {}   
        logMsg('\u4e0b\u6ce8 ' + dog.name + '\u3000' + fmtAmt(cur, amount));
        return true;
    }
    
    function ticketResult(tk, ph) {
        if (tk.raceId > ph.raceId || (tk.raceId === ph.raceId && ph.phase !== 'result')) return 'pending';
        return (winnerOf(tk.raceId) === tk.dogIdx) ? 'win' : 'lose';
    }
    
    
    function settleWins() {
        if (typeof player === 'undefined' || !player || !player.cls) return null;
        var t = ensureTickets(); if (!t || !t.length) return null;
        var ph = phaseOf(nowMs()), i, c;
        var hits = {}, sum = {}, paid = {};
        hits[CUR_GOLD] = []; hits[CUR_DIA] = [];
        sum[CUR_GOLD] = 0; sum[CUR_DIA] = 0;
        paid[CUR_GOLD] = 0; paid[CUR_DIA] = 0;
        for (i = 0; i < t.length; i++) {
            if (t[i].claimed || ticketResult(t[i], ph) !== 'win') continue;
            c = ticketCur(t[i]);
            hits[c].push(t[i]); sum[c] += ticketPayout(t[i]);
        }
        if (hits[CUR_DIA].length) {
            var got = diaAdjust(sum[CUR_DIA]);
            if (got.ok) {
                for (i = 0; i < hits[CUR_DIA].length; i++) hits[CUR_DIA][i].claimed = true;
                paid[CUR_DIA] = sum[CUR_DIA];
                try { var _st = 0; for (i = 0; i < hits[CUR_DIA].length; i++) _st += Number(ticketStake(hits[CUR_DIA][i])) || 0; if (sum[CUR_DIA] - _st > 10000000 && typeof window.__afkPet3DreamWin === 'function') window.__afkPet3DreamWin('dograce', sum[CUR_DIA] - _st); } catch (e) {}    
            } else logMsg(got.error + '\u3000\u4e2d\u734e\u7684\u9f8d\u4e4b\u947d\u77f3\u7a0d\u5f8c\u6703\u81ea\u52d5\u88dc\u5165\u3002', true);
        }
        if (hits[CUR_GOLD].length) {
            player.gold = goldBalance() + sum[CUR_GOLD];
            for (i = 0; i < hits[CUR_GOLD].length; i++) hits[CUR_GOLD][i].claimed = true;
            paid[CUR_GOLD] = sum[CUR_GOLD];
        }
        if (!paid[CUR_GOLD] && !paid[CUR_DIA]) return null;
        if (!persistOk() && paid[CUR_DIA]) {
            
            for (i = 0; i < hits[CUR_DIA].length; i++) hits[CUR_DIA][i].claimed = false;
            diaAdjust(-paid[CUR_DIA]);
            paid[CUR_DIA] = 0;
            logMsg('\u5b58\u6a94\u6c92\u6210\u529f\uff0c\u4e2d\u734e\u7684\u9f8d\u4e4b\u947d\u77f3\u7a0d\u5f8c\u6703\u81ea\u52d5\u88dc\u5165\u3002', true);
        }
        [CUR_GOLD, CUR_DIA].forEach(function (k) {
            if (!paid[k]) return;
            try { if (window.__afkGameHall && window.__afkGameHall.statAdd) { var bx = 0; hits[k].forEach(function (tk) { bx = Math.max(bx, tk.odds || 0); }); window.__afkGameHall.statAdd('dog', k, 0, paid[k], bx, false); } } catch (e) {}
            var list = hits[k];
            logMsg('\ud83c\udf89 ' + (list.length === 1 ? list[0].dogName + ' \u4e2d\u734e\uff01' : '\u8cfd\u72d7\u4e2d\u734e ' + list.length + ' \u7b46\uff01') +
                '\u81ea\u52d5\u5165\u888b ' + fmtAmt(k, paid[k]));
        });
        refreshUI();
        return paid;
    }
    function pruneTickets() {
        var t = ensureTickets(); if (!t) return;
        var ph = phaseOf(nowMs()), removable = [];
        for (var i = 0; i < t.length; i++) { var res = ticketResult(t[i], ph); if (t[i].claimed || res === 'lose') removable.push(i); }
        var over = removable.length - TICKET_KEEP;
        if (over > 0) {
            var kill = {};
            for (var k = 0; k < over; k++) kill[removable[k]] = true;
            player.raceTickets = t.filter(function (_, idx) { return !kill[idx]; });
        }
    }
    function clearFinishedTickets() {
        var t = ensureTickets(); if (!t) return;
        var ph = phaseOf(nowMs());
        player.raceTickets = t.filter(function (tk) { var res = ticketResult(tk, ph); return !(tk.claimed || res === 'lose'); });
        if (typeof saveGame === 'function') saveGame();
        renderTicketPanel();
    }
    function refreshUI() { if (typeof updateUI === 'function') { try { updateUI(); } catch (e) { } } }
    function afterGoldChange() {
        if (typeof saveGame === 'function') saveGame();
        refreshUI();
    }
    function logMsg(msg, warn) {
        if (typeof logSys === 'function') logSys(warn ? '<span class="text-amber-300">\ud83d\udc15 ' + msg + '</span>' : '\ud83d\udc15 ' + msg);
    }
    function fmtAmt(cur, n) {   
        return cur === CUR_DIA ? '\ud83d\udc8e ' + n.toLocaleString() + ' \u9846' : '\ud83d\udcb0 ' + n.toLocaleString();
    }
    function dogTag(i) { return '<b style="color:' + DOGS[i].color + '">' + DOGS[i].name + '</b>'; }
    function fmtShort(cur, n) {   
        if (cur === CUR_DIA) return String(n);
        if (n >= 1e8) return (n / 1e8).toFixed(1).replace(/\.0$/, '') + '\u5104';
        if (n >= 1e6) return Math.round(n / 1e4).toLocaleString() + '\u842c';
        if (n >= 1e4) return (n / 1e4).toFixed(1).replace(/\.0$/, '') + '\u842c';
        return String(n);
    }

    
    var WIN_POS = 'dograce_winpos', BALL_POS = 'dograce_ballpos';
    var _raf = null, _lastSec = -1, _tab = 'race';
    var _betCur = CUR_GOLD, _chipIdx = 0;   
    var _subview = '', _subviewRaceId = -1, _seenResult = {};

    function chipsOf(cur) { return cur === CUR_DIA ? DIA_CHIPS : GOLD_CHIPS; }
    function curChip() {
        var list = chipsOf(_betCur);
        return list[Math.max(0, Math.min(list.length - 1, _chipIdx))].v;
    }

    function el(id) { return document.getElementById(id); }
    function fmtCountdown(ms) {
        var s = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s / 60); s = s % 60;
        return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }
    function fmtRaceLabel(raceId) {
        var d = new Date(raceId * CYCLE_MS), p = function (n) { return (n < 10 ? '0' : '') + n; };
        return p(d.getMonth() + 1) + '/' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ' \u5834 #' + (((raceId % 10000) + 10000) % 10000);
    }

    window.openRaceWindow = function () {
        var win = el('dograce-win');
        if (!win) {
            win = document.createElement('div');
            win.id = 'dograce-win';
            win.className = 'dograce-win';
            win.innerHTML =
                '<div class="dograce-head" id="dograce-head">' +
                '<div class="dograce-title">\ud83d\udc15 \u8cfd\u72d7\u5834<span id="dograce-phase" class="dograce-phase"></span></div>' +
                '<div class="dograce-headbtns">' +
                '<button type="button" class="dograce-hb" data-act="ball" title="\u7e2e\u6210\u5c0f\u7403">\u25cf</button>' +
                '<button type="button" class="dograce-hb" data-act="min" title="\u6536\u5408/\u5c55\u958b">\uff0d</button>' +
                '<button type="button" class="dograce-hb" data-act="close" title="\u95dc\u9589">\u2716</button>' +
                '</div></div>' +
                '<div class="dograce-body" id="dograce-body">' +
                '<div class="dograce-tabs">' +
                '<button type="button" class="dograce-tab" data-tab="race">\ud83c\udfc1 \u8cfd\u4e8b</button>' +
                '<button type="button" class="dograce-tab" data-tab="tickets">\ud83d\udcdc \u7d00\u9304</button>' +
                '</div>' +
                '<div class="dograce-panel" id="dograce-panel"></div>' +
                '</div>';
            document.body.appendChild(win);
            makeDraggable(win, el('dograce-head'));
            restorePos(win, WIN_POS, { right: 12, top: 64 });
            win.addEventListener('click', onWinClick);
            ensureVisObserver();
        }
        win.style.display = '';
        var ball = el('dograce-ball'); if (ball) ball.style.display = 'none';
        _tab = 'race'; _subview = '';
        settleWins();   
        pruneTickets();
        syncTabs();
        applyView(nowMs());
        startLoop();
        updateVisibility();
    };

    function onWinClick(e) {
        var b = e.target.closest('[data-act]');
        if (b) {
            var act = b.getAttribute('data-act');
            if (act === 'close') return closeRace();
            if (act === 'min') {
                var body = el('dograce-body'), win = el('dograce-win');
                var hid = win.classList.toggle('is-min');
                body.style.display = hid ? 'none' : '';
                b.textContent = hid ? '\uff0b' : '\uff0d';
                return;
            }
            if (act === 'ball') return toBall();
            return;
        }
        var tab = e.target.closest('[data-tab]');
        if (tab) { _tab = tab.getAttribute('data-tab'); _subview = ''; syncTabs(); applyView(nowMs()); return; }
        var cur = e.target.closest('[data-cur]');
        if (cur) { _betCur = cur.getAttribute('data-cur') === CUR_DIA ? CUR_DIA : CUR_GOLD; renderBetPanel(); return; }
        var chip = e.target.closest('[data-chip]');
        if (chip) { _chipIdx = parseInt(chip.getAttribute('data-chip'), 10); renderBetPanel(); return; }
        var dogBet = e.target.closest('[data-bet]');
        if (dogBet) {
            placeBet(parseInt(dogBet.getAttribute('data-bet'), 10), curChip(), _betCur);
            renderBetPanel();
            return;
        }
        if (e.target.closest('[data-clearticket]')) { clearFinishedTickets(); return; }
    }

    function closeRace() {
        var win = el('dograce-win'); if (win) win.style.display = 'none';
        var ball = el('dograce-ball'); if (ball) ball.style.display = 'none';
        stopLoop();
    }
    function toBall() {
        var win = el('dograce-win'); if (win) win.style.display = 'none';
        var ball = el('dograce-ball');
        if (!ball) {
            ball = document.createElement('div');
            ball.id = 'dograce-ball';
            ball.className = 'dograce-ball';
            ball.innerHTML = '<div class="dograce-ball-ico" id="dograce-ball-ico">\ud83d\udc15</div><div class="dograce-ball-cd" id="dograce-ball-cd">--:--</div>';
            document.body.appendChild(ball);
            makeDraggable(ball, ball, true);
            restorePos(ball, BALL_POS, { right: 14, bottom: 90 });
            ball.addEventListener('click', function () { if (ball._dragged) { ball._dragged = false; return; } window.openRaceWindow(); });
        }
        ball.style.display = '';
        ensureVisObserver();
        startLoop();
        updateVisibility();
    }

    function isMobileHidden() {
        
        
        
        
        
        var b = document.body;
        if (!b.classList.contains('m-mobile') || b.classList.contains('m-unified')) return false;   
        return !b.classList.contains('mview-center') || b.classList.contains('mlog-open');
    }
    
    
    var _visObs = null;
    function ensureVisObserver() {
        if (_visObs || typeof MutationObserver !== 'function' || !document.body) return;
        _visObs = new MutationObserver(updateVisibility);
        _visObs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }
    function updateVisibility() {
        var hide = isMobileHidden();
        var win = el('dograce-win'), ball = el('dograce-ball');
        if (win && win.style.display !== 'none') win.style.visibility = hide ? 'hidden' : '';
        if (ball && ball.style.display !== 'none') ball.style.visibility = hide ? 'hidden' : '';
    }

    
    
    
    
    function barTop() {
        try { var b = document.getElementById('_orig_pbar'); if (b) { var h = b.getBoundingClientRect().height; if (h > 0) return Math.ceil(h) + 6; } } catch (_) { }
        return 0;
    }
    
    function usableBottom() {
        try { var n = document.getElementById('m-nav');
              if (n && getComputedStyle(n).display !== 'none') return n.getBoundingClientRect().top; } catch (_) {}
        return innerHeight;
    }

    function makeDraggable(node, handle, isBall) {
        var drag = null;
        handle.addEventListener('pointerdown', function (e) {
            if (e.target.closest('button')) return;
            var r = node.getBoundingClientRect();
            drag = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top, moved: false };
            node.style.left = r.left + 'px'; node.style.top = r.top + 'px';
            node.style.right = 'auto'; node.style.bottom = 'auto';
            try { handle.setPointerCapture(e.pointerId); } catch (_) { }
            e.preventDefault();
        });
        handle.addEventListener('pointermove', function (e) {
            if (!drag || drag.id !== e.pointerId) return;
            var bt = barTop();
            var maxX = Math.max(0, innerWidth - node.offsetWidth), maxY = Math.max(bt, usableBottom() - node.offsetHeight);
            node.style.left = Math.max(0, Math.min(maxX, e.clientX - drag.dx)) + 'px';
            node.style.top = Math.max(bt, Math.min(maxY, e.clientY - drag.dy)) + 'px';
            drag.moved = true; if (isBall) node._dragged = true;
        });
        function end(e) {
            if (!drag || drag.id !== e.pointerId) return;
            try { handle.releasePointerCapture(e.pointerId); } catch (_) { }
            if (drag.moved) savePos(node, isBall ? BALL_POS : WIN_POS);
            drag = null;
        }
        handle.addEventListener('pointerup', end);
        handle.addEventListener('pointercancel', end);
    }
    function savePos(node, key) {
        try { localStorage.setItem(key, JSON.stringify({ left: parseInt(node.style.left, 10), top: parseInt(node.style.top, 10) })); } catch (e) { }
    }
    function restorePos(node, key, def) {
        var p = null;
        try { p = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { }
        var bt = barTop();
        if (p && typeof p.left === 'number') {
            node.style.left = Math.max(0, Math.min(innerWidth - 60, p.left)) + 'px';
            
            
            node.style.top = Math.max(bt, Math.min(usableBottom() - (node.offsetHeight || 40), p.top)) + 'px';
            node.style.right = 'auto'; node.style.bottom = 'auto';
        } else {
            if (def.right != null) node.style.right = def.right + 'px';
            if (def.left != null) node.style.left = def.left + 'px';
            
            if (def.top != null) {
                var t = def.top + bt;
                var h = node.offsetHeight;
                if (h) t = Math.max(bt, Math.min(t, usableBottom() - h));
                node.style.top = t + 'px';
            }
            if (def.bottom != null) node.style.bottom = def.bottom + 'px';
        }
    }

    
    var TW = 200, TH = 300, CX = 100, TOP = 20, CURVE_Y = 196, R0 = 24, LANE_W = 9;
    var _lanePaths = [], _laneLens = [];
    var STAGGER = 0.02;   
    function laneRadius(j) { return R0 + j * LANE_W; }   
    function laneD(j) {
        var R = laneRadius(j), xl = CX - R, xr = CX + R;
        return 'M ' + xl + ' ' + TOP + ' L ' + xl + ' ' + CURVE_Y + ' A ' + R + ' ' + R + ' 0 0 0 ' + xr + ' ' + CURVE_Y + ' L ' + xr + ' ' + TOP;
    }
    function bandD() {
        var Ro = laneRadius(N_DOGS - 1) + LANE_W * 0.6, Ri = R0 - LANE_W * 0.6;
        var oL = CX - Ro, oR = CX + Ro, iL = CX - Ri, iR = CX + Ri;
        return 'M ' + oL + ' ' + TOP + ' L ' + oL + ' ' + CURVE_Y + ' A ' + Ro + ' ' + Ro + ' 0 0 0 ' + oR + ' ' + CURVE_Y + ' L ' + oR + ' ' + TOP +
            ' L ' + iR + ' ' + TOP + ' L ' + iR + ' ' + CURVE_Y + ' A ' + Ri + ' ' + Ri + ' 0 0 1 ' + iL + ' ' + CURVE_Y + ' L ' + iL + ' ' + TOP + ' Z';
    }
    function renderTrackView(ph) {
        var panel = el('dograce-panel'); if (!panel) return;
        var svg = '<svg id="dograce-svg" viewBox="0 0 ' + TW + ' ' + TH + '" preserveAspectRatio="xMidYMid meet">';
        svg += '<path class="dograce-band" d="' + bandD() + '"/>';
        for (var j = 0; j < N_DOGS; j++) svg += '<path class="dograce-laneline" id="dgl-' + j + '" d="' + laneD(j) + '"/>';
        var Ro = laneRadius(N_DOGS - 1), Ri = R0;
        svg += '<line class="dograce-line" x1="' + (CX - Ro - 5) + '" y1="' + TOP + '" x2="' + (CX - Ri + 5) + '" y2="' + TOP + '"/>';
        svg += '<line class="dograce-line dograce-finish" x1="' + (CX + Ri - 5) + '" y1="' + TOP + '" x2="' + (CX + Ro + 5) + '" y2="' + TOP + '"/>';
        svg += '</svg>';
        panel.innerHTML =
            '<div class="dograce-trackview">' +
            '<div class="dograce-overlay" id="dograce-overlay"></div>' + svg +
            '<div class="dograce-dogs" id="dograce-dogs"></div>' +
            '</div>';
        _lanePaths = []; _laneLens = [];
        for (var k = 0; k < N_DOGS; k++) { var pth = el('dgl-' + k); _lanePaths.push(pth); _laneLens.push(pth.getTotalLength()); }
        var html = '';
        for (var i = 0; i < N_DOGS; i++) {
            html += '<div class="dograce-dog" id="dgd-' + i + '">' +
                '<div class="dograce-plate" style="border-color:' + DOGS[i].color + '"><b style="background:' + DOGS[i].color + '">' + (i + 1) + '</b>' + DOGS[i].name + '</div>' +
                '<img alt="' + DOGS[i].name + '" src="assets/anim/' + encodeURIComponent(DOGS[i].form) + '/d6/idle_0.png" onerror="this.style.opacity=.4">' +
                '</div>';
        }
        el('dograce-dogs').innerHTML = html;
    }

    function _vecDir(dx, dy) {
        if (typeof _vec2dir === 'function') return _vec2dir(dx, dy);
        var oct = Math.round(Math.atan2(dy, dx) * 4 / Math.PI);
        var map = { '0': 3, '1': 4, '2': 5, '3': 6, '4': 7, '-4': 7, '-3': 0, '-2': 1, '-1': 2 };
        var r = map[String(oct)]; return (r == null) ? 6 : r;
    }
    
    function posOnLane(frac, along) {
        var a = Math.max(0, Math.min(N_DOGS - 1, Math.floor(frac)));
        var b = Math.max(0, Math.min(N_DOGS - 1, Math.ceil(frac)));
        var t = frac - a;
        var pa = _lanePaths[a].getPointAtLength(_laneLens[a] * along);
        var pb = _lanePaths[b].getPointAtLength(_laneLens[b] * along);
        return { x: pa.x + (pb.x - pa.x) * t, y: pa.y + (pb.y - pa.y) * t };
    }
    
    function placeDogs(race, u, animate) {
        var svgEl = el('dograce-svg'); if (!svgEl || !_lanePaths.length) return;
        var box = svgEl.getBoundingClientRect();
        var scale = Math.min(box.width / TW, box.height / TH);
        var offX = (box.width - TW * scale) / 2, offY = (box.height - TH * scale) / 2;
        var frame = animate ? (Math.floor(performance.now() / 120) % 4) : 0;
        var cut = smooth(u / 0.5);   
        for (var i = 0; i < N_DOGS; i++) {
            var startLane = i, targetLane = i * 0.45;
            var frac = startLane + (targetLane - startLane) * cut;
            var along = clamp01(progressAt(race, i, u) + STAGGER * startLane * (1 - u));
            var pt = posOnLane(frac, along);
            var pt2 = posOnLane(frac, Math.min(1, along + 0.012));
            var dir = _vecDir(pt2.x - pt.x, pt2.y - pt.y);
            var dog = el('dgd-' + i); if (!dog) continue;
            dog.style.left = (offX + pt.x * scale) + 'px';
            dog.style.top = (offY + pt.y * scale) + 'px';
            var img = dog.firstElementChild.nextElementSibling;
            var src = 'assets/anim/' + encodeURIComponent(DOGS[i].form) + '/d' + dir + '/' + (animate ? 'walk' : 'idle') + '_' + frame + '.png';
            if (img._src !== src) { img._src = src; img.src = src; }
            
            
            dog.style.zIndex = String(10 + Math.round(along * 400));
        }
    }
    function updateOverlay(ph, race, u) {
        var ov = el('dograce-overlay'); if (!ov) return;
        ov.className = 'dograce-overlay' + (ph.phase === 'result' ? ' is-result' : '');
        if (ph.phase === 'parade') { ov.innerHTML = '<div class="dograce-ov-mid">\ud83d\udea6 \u5165\u9598\u4e2d\u2026</div>'; return; }
        if (ph.phase === 'race') {
            var ord = orderAt(race, u), lead = ord[0].i, close = ord[0].p - ord[1].p;
            
            if (u > 0.85 && close < 0.03) {
                ov.innerHTML = '<div class="dograce-ov-top">\ud83d\udc40 ' + dogTag(ord[0].i) + '\u3001' + dogTag(ord[1].i) + ' \u5e7e\u4e4e\u4e26\u99d5\u9f4a\u9a45\uff01</div>';
                return;
            }
            
            var cRank = (u > 0.5 && race.chargerMidRank >= 2) ? rankAt(race, race.charger, u) : 99;
            var call = '';
            if (u < 0.07) call = '\ud83d\ude80 \u51fa\u9598\uff01';
            else if (cRank <= 2 && race.chargerMidRank - cRank >= 2) call = '\ud83d\udd25 ' + DOGS[race.charger].name + ' \u6bba\u4e0a\u4f86\u4e86\uff01';
            else if (u > 0.82) call = '\u6700\u5f8c\u76f4\u9053\uff01';
            ov.innerHTML = '<div class="dograce-ov-top">\ud83c\udfc3 \u9818\u5148\uff1a' + dogTag(lead) + (call ? '\u3000' + call : '') + '</div>';
            return;
        }
        if (ph.phase === 'result') {
            var champOdds = race.dogs[race.winner].odds;
            ov.innerHTML = '<div class="dograce-ov-panel">' +
                '<div class="dograce-ov-win">\ud83c\udfc6 <b style="color:' + DOGS[race.winner].color + '">' + DOGS[race.winner].name + '</b> \u7372\u52dd</div>' +
                '<div class="dograce-ov-rank">' + race.order.slice(0, 3).map(function (idx, r) { return '<span>' + (r + 1) + '. <b style="color:' + DOGS[idx].color + '">' + DOGS[idx].name + '</b></span>'; }).join('') + '</div>' +
                '<div class="dograce-ov-rank">\u9818\u5148 ' + DOGS[race.order[1]].name + ' ' + gapWord(race.gap) +
                (champOdds >= UPSET_ODDS ? '\u3000<b style="color:#fca5a5">\ud83d\udca5 \u5927\u7206\u51b7 ×' + champOdds.toFixed(1) + '</b>' : '') + '</div>' +
                '</div>';
            return;
        }
        ov.innerHTML = '';
    }

    
    function desiredSubview(ph) {
        if (_tab === 'tickets') return 'tickets';
        return ph.phase === 'bet' ? 'bet' : 'track';
    }
    function applyView(now) {
        var ph = phaseOf(now);
        var want = desiredSubview(ph);
        if (want !== _subview) {
            _subview = want; _subviewRaceId = ph.raceId;
            if (want === 'tickets') renderTicketPanel();
            else if (want === 'bet') renderBetPanel(ph);
            else renderTrackView(ph);
        } else if (want === 'bet' && ph.raceId !== _subviewRaceId) {
            _subviewRaceId = ph.raceId; renderBetPanel(ph);   
        }
    }
    
    
    var _slow = null;
    function startLoop() { if (_raf == null && _slow == null) _raf = requestAnimationFrame(loop); }
    function stopLoop() {
        if (_raf != null) { cancelAnimationFrame(_raf); _raf = null; }
        if (_slow != null) { clearTimeout(_slow); _slow = null; }
    }
    function loop() {
        _raf = null;
        if (_slow != null) { clearTimeout(_slow); _slow = null; }
        var win = el('dograce-win'), ball = el('dograce-ball');
        var winOpen = win && win.style.display !== 'none';
        var ballOpen = ball && ball.style.display !== 'none';
        if (!winOpen && !ballOpen) { stopLoop(); return; }
        if (winOpen) _raf = requestAnimationFrame(loop);
        else _slow = setTimeout(loop, 500);
        var now = nowMs(), ph = phaseOf(now), race = seededRace(ph.raceId);
        if (ballOpen) {
            var bi = ballInfo(ph), cd = el('dograce-ball-cd'), ico = el('dograce-ball-ico');
            if (cd) cd.textContent = bi.cd;
            if (ico) ico.textContent = bi.ico;
            if (ball.className.indexOf(bi.cls) < 0) ball.className = 'dograce-ball ' + bi.cls;
        }
        if (winOpen && !win.classList.contains('is-min')) {
            var sec = Math.floor(now / 1000);
            if (sec !== _lastSec) { _lastSec = sec; updatePhaseText(ph); }
            applyView(now);
            if (_subview === 'track') {
                var u = (ph.phase === 'race') ? (ph.e - PARADE_MS) / RACE_DUR : (ph.phase === 'result' ? 1 : 0);
                placeDogs(race, u, ph.phase === 'race' || ph.phase === 'parade');
                updateOverlay(ph, race, u);
            }
        }
        maybeAnnounceResult(ph);
    }
    function ballInfo(ph) {
        if (ph.phase === 'bet') return { ico: '\ud83c\udfab', cd: fmtCountdown(BET_MS - ph.e), cls: 'db-bet' };
        if (ph.phase === 'parade') return { ico: '\ud83d\udea6', cd: Math.ceil((PARADE_MS - ph.e) / 1000) + 's', cls: 'db-parade' };
        if (ph.phase === 'race') return { ico: '\ud83c\udfc1', cd: '\u958b\u8dd1', cls: 'db-race' };
        return { ico: '\ud83c\udfc6', cd: fmtCountdown(CYCLE_MS - ph.e), cls: 'db-result' };
    }
    function updatePhaseText(ph) {
        var pe = el('dograce-phase'); if (!pe) return;
        if (ph.phase === 'bet') pe.textContent = '\u3000\u4e0b\u6ce8\u4e2d ' + fmtCountdown(BET_MS - ph.e);
        else if (ph.phase === 'parade') pe.textContent = '\u3000\u5165\u9598\u2026 ' + fmtCountdown(PARADE_MS - ph.e);
        else if (ph.phase === 'race') pe.textContent = '\u3000\u6bd4\u8cfd\u4e2d';
        else pe.textContent = '\u3000\u4e0b\u4e00\u5834 ' + fmtCountdown(CYCLE_MS - ph.e);
    }
    function maybeAnnounceResult(ph) {
        if (ph.phase !== 'result' || _seenResult[ph.raceId]) return;
        _seenResult[ph.raceId] = true;
        settleWins();   
        if (_tab === 'tickets') renderTicketPanel();
    }

    
    function syncTabs() {
        var tabs = document.querySelectorAll('#dograce-win .dograce-tab');
        for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle('is-active', tabs[i].getAttribute('data-tab') === _tab);
    }
    function renderBetPanel(ph) {
        var panel = el('dograce-panel'); if (!panel) return;
        ph = ph || phaseOf(nowMs());
        var race = seededRace(ph.raceId), prev = seededRace(ph.raceId - 1);
        var cur = _betCur, chip = curChip(), side = betsThisRace(ph.raceId)[cur];
        var html = '<div class="dograce-betwrap">';
        html += '<div class="dograce-betbar">' +
            '<button type="button" class="dograce-cur' + (cur === CUR_GOLD ? ' is-on' : '') + '" data-cur="' + CUR_GOLD + '">' + fmtAmt(CUR_GOLD, goldBalance()) + '</button>' +
            (diaReady() ? '<button type="button" class="dograce-cur' + (cur === CUR_DIA ? ' is-on' : '') + '" data-cur="' + CUR_DIA + '">' + fmtAmt(CUR_DIA, diaBalance()) + '</button>' : '') +
            '</div>';
        html += '<div class="dograce-chips">\u6bcf\u6b21';
        chipsOf(cur).forEach(function (c, k) {
            html += '<button type="button" class="dograce-chip' + (_chipIdx === k ? ' is-on' : '') + '" data-chip="' + k + '">' + c.label + '</button>';
        });
        html += (cur === CUR_DIA ? '\u9846' : '') + '</div>';
        html += '<div class="dograce-prev">\u4e0a\u4e00\u5834\u51a0\u8ecd\uff1a' + dogTag(prev.winner) + '</div>';
        html += '<div class="dograce-doglist">';
        for (var i = 0; i < N_DOGS; i++) {
            var d = race.dogs[i], rf = recentForm(i, ph.raceId, 8), mine = side.byDog[i] || 0;
            var dry = droughtOf(i, ph.raceId);
            html += '<div class="dograce-dogcard">' +
                '<span class="dograce-num" style="background:' + d.color + '">' + (i + 1) + '</span>' +
                '<span class="dograce-name">' + d.name + '<small>' + d.stateEmoji + d.state + '\u3000\u8fd1' + rf.total + '\u5834' + rf.w + '\u52dd' +
                (dry >= droughtThreshold(i) ? '\u3000<span class="dograce-dry">\u26a1 \u9023' + dry + (dry >= DROUGHT_MAX ? '\u5834\u4ee5\u4e0a' : '\u5834') + '\u6c92\u8d0f</span>' : '') +
                (mine ? '\u3000<span class="dograce-mine">\u5df2\u62bc ' + fmtShort(cur, mine) + '</span>' : '') + '</small></span>' +
                '<span class="dograce-odds">×' + d.odds.toFixed(1) + '<small>\u8d0f ' + fmtShort(cur, payoutOf(cur, chip, d.odds)) + '</small></span>' +
                '<button type="button" class="dograce-betbtn" data-bet="' + i + '">\u62bc ' + fmtShort(cur, chip) + '</button>' +
                '</div>';
        }
        html += '</div>';
        html += '<div class="dograce-foot">\u672c\u5834\u5df2\u62bc ' + fmtAmt(cur, side.total) + '\u3000·\u3000\u958b\u734e\u5f8c\u4e2d\u734e\u81ea\u52d5\u5165\u888b</div>';
        html += '</div>';
        panel.innerHTML = html;
    }
    function renderTicketPanel() {
        if (_tab !== 'tickets') return;
        var panel = el('dograce-panel'); if (!panel) return;
        var t = ensureTickets() || [], ph = phaseOf(nowMs());
        var html = '<div class="dograce-tkwrap"><div class="dograce-tkhead"><span>\ud83d\udcdc \u4e0b\u6ce8\u7d00\u9304\uff08' + t.length + '\uff09</span><button type="button" class="dograce-clear" data-clearticket="1">\ud83d\uddd1 \u6e05\u9664\u5df2\u7d50\u7b97</button></div>';
        if (!t.length) { html += '<div class="dograce-empty">\u9084\u6c92\u6709\u7d00\u9304\u3002\u5230\u300c\u8cfd\u4e8b\u300d\u62bc\u4e00\u6ce8\u5427\uff01</div></div>'; panel.innerHTML = html; return; }
        html += '<div class="dograce-tklist">';
        for (var i = t.length - 1; i >= 0; i--) {
            var tk = t[i], c = ticketCur(tk), res = ticketResult(tk, ph), badge, cls;
            if (res === 'pending') { badge = '\ud83d\udd53 \u5f85\u958b\u734e'; cls = 'pend'; }
            else if (res === 'win') { badge = tk.claimed ? '\ud83c\udf89 \u4e2d\u734e' : '\ud83d\udd53 \u7d50\u7b97\u4e2d'; cls = tk.claimed ? 'win' : 'pend'; }
            else { badge = '\u274c \u672a\u4e2d'; cls = 'lose'; }
            html += '<div class="dograce-tk ' + cls + '">' +
                '<div class="dograce-tk-main"><b>' + tk.dogName + '</b> ' + fmtAmt(c, ticketStake(tk)) + '\u3000<span class="dograce-tk-odds">\u8ce0 ×' + tk.odds.toFixed(1) + '</span></div>' +
                '<div class="dograce-tk-sub">' + fmtRaceLabel(tk.raceId) + '</div>' +
                '<div class="dograce-tk-right"><span class="dograce-tk-badge">' + badge + '</span>' +
                (res === 'win' && tk.claimed ? '<span class="dograce-tk-pay">+' + fmtAmt(c, ticketPayout(tk)) + '</span>' : '') +
                '</div></div>';
        }
        html += '</div></div>';
        panel.innerHTML = html;
    }

    
    window.__race = {
        CYCLE_MS: CYCLE_MS,
        phases: { CYCLE: CYCLE_MS, BET: BET_MS, PARADE: PARADE_MS, RACE: RACE_MS },
        setNow: function (ms) { _nowOverride = ms; },
        offset: function (ms) { _nowOverride = Date.now() + ms; },
        clearNow: function () { _nowOverride = null; },
        phase: function () { return phaseOf(nowMs()); },
        race: function (id) { return seededRace(id == null ? phaseOf(nowMs()).raceId : id); },
        winner: winnerOf, placeBet: placeBet, settle: settleWins, tickets: ensureTickets,
        dia: diaBalance, DOGS: DOGS, CUR: { gold: CUR_GOLD, dia: CUR_DIA },
        progressAt: progressAt, orderAt: orderAt, rankAt: rankAt, SCRIPTS: SCRIPTS,
        drought: droughtOf, droughtThreshold: droughtThreshold, baseProb: BASE_PROB
    };

    
    
    
    function openRaceFromMenu() {
        try {
            if (document.body.classList.contains('m-mobile') && window.__afkm && typeof __afkm.setView === 'function') __afkm.setView('center');
        } catch (e) { }
        window.openRaceWindow();
    }

    
    function injectAutoNav() {
        var panel = document.getElementById('tab-automation');
        if (!panel) return false;
        if (window.AFK_TOGGLES && AFK_TOGGLES.enabled('gamehall')) return true;   
        if (document.getElementById('m-afk-nav-dograce')) return true;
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
        b.id = 'm-afk-nav-dograce'; b.type = 'button';
        b.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500';
        b.style.width = '100%';
        b.style.marginTop = '8px';
        b.textContent = '\ud83d\udc15 \u8cfd\u72d7\u5834';
        b.addEventListener('click', function () { openRaceFromMenu(); });
        row.appendChild(b);
        return true;
    }
    var _navTries = 0;
    (function tryInject() {
        if (injectAutoNav()) return;
        if (++_navTries < 40) setTimeout(tryInject, 500);
        else console.warn('[dograce] \u627e\u4e0d\u5230 automation \u9762\u677f\uff0c\u5165\u53e3\u672a\u6ce8\u5165\uff08\u958b\u904e\u7684\u8996\u7a97/\u7e2e\u7403\u4ecd\u53ef\u7528\uff09');
    })();

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { console.log('[dograce] ready \u2014 \u8cfd\u72d7\u5834\u5165\u53e3(\u81ea\u52d5\u5316\u5206\u9801)\u5df2\u5c31\u7dd2'); });
    else console.log('[dograce] ready \u2014 \u8cfd\u72d7\u5834\u5165\u53e3(\u81ea\u52d5\u5316\u5206\u9801)\u5df2\u5c31\u7dd2');
})();

}catch(e){try{console.error("[pack] afk-dograce.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
