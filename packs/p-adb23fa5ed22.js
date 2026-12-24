 
;try{ 


(function () {
  'use strict';

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'quotawarn', name: '\u5b58\u6a94\u7a7a\u9593\u8b66\u544a', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', def: true,
      desc: '\u5b58\u6a94\u7a7a\u9593\u5feb\u6eff\u6642\u5728\u9996\u9801\u63d0\u9192\uff0c\u907f\u514d\u7206\u6eff\u5bb3\u89d2\u8272\u6216\u5009\u5eab\u6d88\u5931'
    });
    if (!AFK_TOGGLES.enabled('quotawarn')) return;
  }

  var WARN_PCT = 80;                 
  var CAP_CHARS = 5 * 1024 * 1024;   

  function usagePct() {
    var total = 0;
    try {
      for (var k in localStorage) {
        if (!Object.prototype.hasOwnProperty.call(localStorage, k)) continue;
        var v = null;
        try { v = localStorage.getItem(k); } catch (e) {}
        total += k.length + (v ? v.length : 0);
      }
    } catch (e) { return 0; }
    return total / CAP_CHARS * 100;
  }

  function ensureBanner(pct) {
    var menu = document.getElementById('main-menu');
    if (!menu) return;
    var el = document.getElementById('afk-quotawarn');
    if (pct < WARN_PCT) { if (el) el.remove(); return; }
    if (!el) {
      el = document.createElement('div');
      el.id = 'afk-quotawarn';
      el.style.cssText = 'width:100%;max-width:18rem;margin:0 auto 10px;padding:10px 12px;box-sizing:border-box;'
        + 'background:#450a0a;border:2px solid #dc2626;border-radius:10px;color:#fecaca;'
        + 'font-size:13px;line-height:1.7;text-align:left;';
      menu.insertBefore(el, menu.firstChild);
    }
    el.innerHTML = '<div style="font-weight:700;font-size:14px;color:#fca5a5;margin-bottom:4px;">\u26a0\ufe0f \u5b58\u6a94\u7a7a\u9593\u5feb\u6eff\u4e86\uff08\u5df2\u7528\u7d04 ' + Math.round(pct) + '%\uff09</div>'
      + '\u700f\u89bd\u5668\u7d66\u9019\u500b\u904a\u6232\u7684\u5132\u5b58\u7a7a\u9593\u5feb\u7528\u5b8c\u4e86\uff0c<b>\u6eff\u4e86\u4e4b\u5f8c\u65b0\u7684\u9032\u5ea6\u6703\u5b58\u4e0d\u9032\u53bb\uff0c\u89d2\u8272\u6216\u5009\u5eab\u8cc7\u6599\u53ef\u80fd\u6703\u6d88\u5931</b>\u3002'
      + '<br><b>\u5148\u8a66\u9019\u500b</b>\uff1a\u5230\u300c\u2699 \u8a2d\u5b9a \u2192 \u6aa2\u67e5\u5b58\u6a94\u5927\u5c0f\u300d\u770b\u770b\uff0c\u82e5\u6709\u5f88\u591a<b>\u672a\u58d3\u7e2e</b>\u7684\u5b58\u6a94\uff0c'
      + '\u5c31\u5230\u9996\u9801\u5de6\u4e0a\u89d2<b>\ud83c\udf9a\ufe0f \u4ecb\u9762</b>\u6253\u958b<b>\u300c\u5b58\u6a94\u5373\u6642\u58d3\u7e2e\u300d</b>\uff0c\u4f54\u7528\u80fd\u7e2e\u5230\u7d04 1/10\uff08\u4ee3\u50f9\u662f\u6bcf\u6b21\u5b58\u6a94\u6703\u591a\u82b1\u4e00\u9ede\u6642\u9593\u58d3\u7e2e\uff09\u3002'
      + '<br><span style="color:#fca5a5;">\u9084\u662f\u4e0d\u5920\u7684\u8a71\uff0c\u518d<b>\u522a\u6389\u5e7e\u500b\u4e0d\u73a9\u7684\u89d2\u8272</b>\u91cb\u653e\u7a7a\u9593\uff08\u60f3\u7559\u4e0b\u7684\u89d2\u8272\u53ef\u5148\u5728\u9078\u89d2\u756b\u9762\u9ede\u300c\u532f\u51fa\u9032\u5ea6\u300d\u5b58\u6210\u5099\u4efd\u6a94\uff09\u3002</span>';
  }

  
  var _wasVisible = false;
  function tick() {
    var menu = document.getElementById('main-menu');
    var visible = !!menu && !menu.classList.contains('hidden');
    if (visible && !_wasVisible) ensureBanner(usagePct());
    _wasVisible = visible;
  }
  tick();
  setInterval(function () { if (!document.hidden) tick(); }, 1000);   

  console.log('[AFK-quotawarn] hooks OK \u2014 \u5b58\u6a94\u7a7a\u9593\u8d85\u904e ' + WARN_PCT + '% \u6642\u9996\u9801\u6703\u986f\u793a\u8b66\u544a\u3002');
})();

}catch(e){try{console.error("[pack] afk-quotawarn.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  
  
  
  
  
  
  
  
  
  var NOTICE = null;   

  if (!NOTICE) {   
    console.log('[AFK-notice] hooks OK \u2014 \u76ee\u524d\u6c92\u6709\u516c\u544a\uff0c\u672a\u986f\u793a\u4efb\u4f55\u5361\u7247\u3002');
    return;
  }

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'notice', name: '\u9996\u9801\u516c\u544a', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', def: true,
      desc: '\u9996\u9801\u986f\u793a\u516c\u544a\uff08\u6709\u516c\u544a\u6642\u624d\u51fa\u73fe\uff09'
    });
    if (!AFK_TOGGLES.enabled('notice')) return;
  }

  function ensureCard() {
    if (document.getElementById('afk-notice')) return;
    
    var host = document.getElementById('main-menu') || document.getElementById('login-title-layer');   
    if (!host) return;
    var el = document.createElement('div');
    el.id = 'afk-notice';
    el.style.cssText = 'width:100%;max-width:20rem;margin:12px auto 8px;padding:10px 12px;box-sizing:border-box;'
      + 'background:#1e293b;border:2px solid #38bdf8;border-radius:10px;color:#e0f2fe;'
      + 'font-size:13px;line-height:1.7;text-align:left;';
    var html = '<div style="font-weight:700;font-size:14px;color:#7dd3fc;margin-bottom:4px;">' + NOTICE.title + '</div>' + NOTICE.html;
    if (NOTICE.action) {
      html += '<br><button type="button" id="afk-notice-go" style="display:inline-block;margin-top:6px;padding:5px 12px;background:#0284c7;color:#fff;border:0;border-radius:6px;font-weight:700;cursor:pointer;">' + (NOTICE.linkText || '\ud83d\udc49 \u9ede\u6211\u770b\u770b') + '</button>';
    } else if (NOTICE.linkUrl) {
      html += '<br><a href="' + NOTICE.linkUrl + '" target="_blank" rel="noopener" style="display:inline-block;margin-top:6px;padding:5px 12px;background:#0284c7;color:#fff;border-radius:6px;font-weight:700;text-decoration:none;">'
        + (NOTICE.linkText || '\ud83d\udc49 \u9ede\u6211\u770b\u770b') + '</a>';
    }
    el.innerHTML = html;
    if (host.id === 'main-menu' && host.firstChild) host.insertBefore(el, host.firstChild); else host.appendChild(el);
    var go = el.querySelector('#afk-notice-go'); if (go) go.addEventListener('click', NOTICE.action);
  }

  
  
  var _wasVisible = false;
  function tick() {
    var menu = document.getElementById('main-menu');
    var visible = !!menu && !menu.classList.contains('hidden');
    if (visible && !_wasVisible) ensureCard();
    _wasVisible = visible;
  }
  tick();
  setInterval(tick, 1000);

  console.log('[AFK-notice] hooks OK \u2014 \u9996\u9801\u516c\u544a\u5361\u5df2\u555f\u7528\u3002');
})();

}catch(e){try{console.error("[pack] afk-notice.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('history')) return;   

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  var HIST_RE = /^afk_hist_(\d+)$/;
  var CLS_NAME = { knight: '\u9a0e\u58eb', mage: '\u6cd5\u5e2b', elf: '\u5996\u7cbe', dark: '\u9ed1\u6697\u5996\u7cbe', illusion: '\u5e7b\u8853\u58eb', dragon: '\u9f8d\u9a0e\u58eb', warrior: '\u6230\u58eb', royal: '\u738b\u65cf' };
  var FIELD_DEFS = [{ k: 'exp', label: '\u7d93\u9a57' }, { k: 'gold', label: '\u91d1\u9322' }, { k: 'items', label: '\u9053\u5177' }, { k: 'kills', label: '\u64ca\u6bba' }, { k: 'perf', label: '\u7d50\u7b97\u8017\u6642' }];

  
  var slotFilter = 'all';
  var sortMode = 'slot';   
  var fState = { exp: true, gold: true, items: true, kills: true, perf: false };   

  var PREFS_KEY = 'afk_hist_prefs';
  function loadPrefs() {
    try {
      var p = JSON.parse(localStorage.getItem(PREFS_KEY));
      if (!p || typeof p !== 'object') return;
      if (typeof p.slotFilter === 'string') slotFilter = p.slotFilter;   
      if (p.sortMode === 'slot' || p.sortMode === 'time') sortMode = p.sortMode;
      if (p.fState && typeof p.fState === 'object') FIELD_DEFS.forEach(function (f) { if (typeof p.fState[f.k] === 'boolean') fState[f.k] = p.fState[f.k]; });
    } catch (e) {}
  }
  function savePrefs() {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify({ slotFilter: slotFilter, sortMode: sortMode, fState: fState })); } catch (e) {}
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function fmtNum(n) { try { return (n || 0).toLocaleString(); } catch (e) { return '' + (n || 0); } }

  
  function fmtClock(ms) {
    var d = new Date(ms);
    if (isNaN(d.getTime())) return '?';
    var hh = ('0' + d.getHours()).slice(-2), mm = ('0' + d.getMinutes()).slice(-2);
    return (d.getMonth() + 1) + '\u6708' + d.getDate() + '\u65e5 ' + hh + ':' + mm;
  }
  
  function fmtDur(ms) {
    var totalMin = Math.floor(ms / 60000);
    if (totalMin < 1) return Math.max(1, Math.round(ms / 1000)) + ' \u79d2';
    var h = Math.floor(totalMin / 60), m = totalMin % 60;
    if (h <= 0) return m + ' \u5206';
    return h + ' \u6642' + (m ? ' ' + m + ' \u5206' : '');
  }
  
  function per10(val, settledMs) {
    if (!settledMs || settledMs <= 0) return 0;
    return Math.floor(val / (settledMs / 600000));
  }

  
  function collectSlots() {
    var slots = [];
    for (var k in localStorage) {
      if (!Object.prototype.hasOwnProperty.call(localStorage, k)) continue;
      var m = HIST_RE.exec(k);
      if (!m) continue;
      var recs = [];
      try { recs = JSON.parse(localStorage.getItem(k)) || []; } catch (e) { recs = []; }
      if (!Array.isArray(recs) || !recs.length) continue;
      slots.push({ slot: m[1], recs: recs });
    }
    slots.sort(function (a, b) { return (+a.slot) - (+b.slot); });
    return slots;
  }

  
  function slotInfo(slot) {
    var sum = null;
    try { if (typeof slotSummary === 'function') sum = slotSummary(slot); } catch (e) {}
    if (!sum) return null;
    var cls = sum.cls || ''; if (CLS_NAME[cls]) cls = CLS_NAME[cls];
    return { name: sum.name || '\u672a\u547d\u540d', cls: cls, lv: sum.lv || 1 };
  }
  function slotHeadHTML(slot, count) {
    var info = slotInfo(slot);
    var title = info
      ? '\u5b58\u6a94 ' + slot + ' · <span class="m-hist-cname">' + esc(info.name) + '</span> <span class="m-hist-cmeta">' + esc(info.cls) + ' Lv.' + info.lv + '</span>'
      : '\u5b58\u6a94 ' + slot;
    return '<div class="m-hist-slot-head">' + title + '<span class="m-hist-count">\u6700\u8fd1 ' + count + ' \u7b46</span></div>';
  }
  
  function slotOptLabel(slot) {
    var info = slotInfo(slot);
    return info ? ('\u5b58\u6a94 ' + slot + ' · ' + info.name + '\uff08' + info.cls + ' Lv.' + info.lv + '\uff09') : ('\u5b58\u6a94 ' + slot);
  }

  function kindBadge(r) {
    var kind = r.kind;
    if (kind === 'climb') return '<span class="m-hist-badge bg-sky">\u6500\u767b</span>';
    if (kind === 'oblivion') return '<span class="m-hist-badge bg-teal">\u907a\u5fd8\u4e4b\u5cf6</span>';
    
    
    if (kind === 'king') {
      var label = (r.map && r.map.indexOf('\u796d\u58c7') >= 0) ? '\u796d\u58c7' : '\u8ecd\u738b\u4e4b\u5ba4';
      return '<span class="m-hist-badge bg-amber">' + label + '</span>';
    }
    return '';
  }

  
  function cardSlotTag(slot) {
    var info = slotInfo(slot);
    var t = info
      ? '\u5b58\u6a94 ' + slot + ' · <span class="m-hist-cname">' + esc(info.name) + '</span> <span class="m-hist-cmeta">' + esc(info.cls) + ' Lv.' + info.lv + '</span>'
      : '\u5b58\u6a94 ' + slot;
    return '<div class="m-hist-cardslot">' + t + '</div>';
  }

  function recordCard(r, slotTagHTML) {
    var html = '<div class="m-hist-card">';
    if (slotTagHTML) html += slotTagHTML;   
    
    html += '<div class="m-hist-time">\ud83d\udd52 <b>' + fmtClock(r.closeTs) + '</b> \u2192 <b>' + fmtClock(r.loginTs) + '</b>'
      + '<span class="m-hist-dur">\uff08\u5171 ' + fmtDur(r.realMs) + '\uff09</span>';
    if (r.capped) {   
      var _capH = r.capH || 24;
      html += '<span class="m-hist-flag flag-cap" title="\u96e2\u7dda\u8d85\u904e ' + _capH + ' \u5c0f\u6642,\u5be6\u969b\u53ea\u7d50\u7b97\u5230\u4e0a\u9650">\u5df2\u9054 ' + _capH + 'h \u4e0a\u9650</span>';
    }
    if (r.died) html += '<span class="m-hist-flag flag-died">\u9663\u4ea1</span>';
    html += '</div>';
    
    html += '<div class="m-hist-map">\ud83d\udccd ' + esc(r.map || '?') + ' ' + kindBadge(r) + '</div>';
    
    var stats = [];
    if (fState.exp && r.exp > 0) stats.push('<span class="m-hist-stat"><span class="lbl">\u7d93\u9a57</span> <b class="v-exp">+' + fmtNum(r.exp) + '</b>'
      + '<span class="avg">\u5e73\u5747 ' + fmtNum(per10(r.exp, r.settledMs)) + ' / 10\u5206</span></span>');
    if (fState.exp && r.lv > 0) stats.push('<span class="m-hist-stat"><span class="lbl">\u5347\u7d1a</span> <b class="v-lv">+' + r.lv + ' \u7d1a</b></span>');
    if (fState.gold && r.gold > 0) stats.push('<span class="m-hist-stat"><span class="lbl">\u91d1\u9322</span> <b class="v-gold">+' + fmtNum(r.gold) + '</b>'
      + '<span class="avg">\u5e73\u5747 ' + fmtNum(per10(r.gold, r.settledMs)) + ' / 10\u5206</span></span>');
    if (stats.length) html += '<div class="m-hist-stats">' + stats.join('') + '</div>';
    
    
    if (fState.perf && r.settleMs != null) {
      var _simMs = (r.simTicks || 0) * 100;                          
      var _fastMs = Math.max(0, (r.settledMs || 0) - _simMs);        
      var _why = '';
      try { if (r.fastWhy && window.__afk && __afk.fastWhyText) _why = __afk.fastWhyText(r.fastWhy); } catch (e) {}
      
      var _cost = [];
      if (r.fastEvents) _cost.push('\u5feb\u8f49\u4e8b\u4ef6 ' + fmtNum(r.fastEvents) + ' \u500b\uff0c\u5e73\u5747 ' + (r.settleMs / r.fastEvents).toFixed(2) + ' \u6beb\u79d2');
      if (r.ckptMs != null && r.ckptN) _cost.push('\u4e2d\u9014\u5b58\u6a94 ' + r.ckptN + ' \u6b21\u5171 ' + (r.ckptMs / 1000).toFixed(1) + ' \u79d2\uff08\u5360 ' + Math.round(r.ckptMs / Math.max(1, r.settleMs) * 100) + '%\uff09');
      
      if (r.hiddenMs) _cost.push('\u5207\u5230\u80cc\u666f ' + (r.hiddenMs / 1000).toFixed(1) + ' \u79d2');
      if (r.paceMs != null) _cost.push('\u7b49\u756b\u9762 ' + (r.paceMs / 1000).toFixed(1) + ' \u79d2');
      if (r.sliceN) _cost.push('\u6700\u4e45\u4e00\u6bb5 ' + r.sliceMax + ' \u6beb\u79d2');
      if (r.settleSeq) _cost.push('\u672c\u6b21\u958b\u555f\u7b2c ' + r.settleSeq + ' \u6b21\u7d50\u7b97');
      html += '<div class="m-hist-perf">\u23f1 \u7d50\u7b97\u8017\u6642 ' + (r.settleMs / 1000).toFixed(1) + ' \u79d2\uff08\u5b8c\u6574\u6a21\u64ec ' + fmtDur(_simMs) + ' · \u5feb\u8f49 ' + fmtDur(_fastMs) + '\uff09'
        + (_why ? '<br>\u2514 ' + esc(_why) : '')
        + (_cost.length ? '<br>\u2514 ' + esc(_cost.join(' · ')) : '') + '</div>';
    }
    
    if (fState.items && r.items && r.items.length) {
      var its = r.items.map(function (it) {
        return '<span class="m-hist-item ' + esc(it.c || 'text-slate-200') + '">' + esc(it.n) + ' ×' + fmtNum(it.cnt) + '</span>';
      }).join('');
      html += '<div class="m-hist-row"><span class="m-hist-rowlbl">\u9053\u5177</span><span class="m-hist-rowval">' + its + '</span></div>';
    }
    
    if (fState.kills && r.kills && r.kills.length) {
      var ks = r.kills.slice().sort(function (a, b) { return b.cnt - a.cnt; }).map(function (k) {
        return '<span class="m-hist-kill">' + esc(k.n) + ' ×' + fmtNum(k.cnt) + '</span>';
      }).join('');
      html += '<div class="m-hist-row"><span class="m-hist-rowlbl">\u64ca\u6bba</span><span class="m-hist-rowval">' + ks + '</span></div>';
    }
    if (r.keysUsed > 0) html += '<div class="m-hist-keys">\ud83d\udd11 \u6d88\u8017\u8ecd\u738b\u7684\u9470\u5319 ' + r.keysUsed + ' \u628a</div>';
    html += '</div>';
    return html;
  }

  
  function renderToolbar() {
    var tb = document.getElementById('m-hist-toolbar');
    if (!tb) return;
    var slots = collectSlots();
    if (slotFilter !== 'all' && !slots.some(function (s) { return s.slot === slotFilter; })) slotFilter = 'all';   
    var opts = '<option value="all">\u5168\u90e8\u5b58\u6a94</option>';
    slots.forEach(function (s) { opts += '<option value="' + s.slot + '">' + esc(slotOptLabel(s.slot)) + '</option>'; });
    var chips = FIELD_DEFS.map(function (f) {
      return '<span class="m-hist-chip' + (fState[f.k] ? ' on' : '') + '" data-field="' + f.k + '">' + f.label + '</span>';
    }).join('');
    tb.innerHTML =
      '<div class="m-hist-tb-row"><span class="m-hist-tb-lbl">\u5b58\u6a94</span>' +
        '<select id="m-hist-slot-sel" class="m-hist-sel">' + opts + '</select></div>' +
      '<div class="m-hist-tb-row"><span class="m-hist-tb-lbl">\u6392\u5e8f</span>' +
        '<select id="m-hist-sort-sel" class="m-hist-sel">' +
          '<option value="slot">\u4f9d\u5b58\u6a94\u5206\u7d44</option>' +
          '<option value="time">\u4f9d\u6642\u9593\uff08\u65b0 \u2192 \u820a\uff09</option>' +
        '</select></div>' +
      '<div class="m-hist-tb-row"><span class="m-hist-tb-lbl">\u986f\u793a</span>' +
        '<div class="m-hist-chips">' + chips + '</div></div>';
    var sel = tb.querySelector('#m-hist-slot-sel');
    sel.value = slotFilter;
    sel.addEventListener('change', function () { slotFilter = this.value; savePrefs(); renderList(); });
    var sortSel = tb.querySelector('#m-hist-sort-sel');
    sortSel.value = sortMode;
    sortSel.addEventListener('change', function () { sortMode = this.value; savePrefs(); renderList(); });
    tb.querySelectorAll('.m-hist-chip').forEach(function (c) {
      c.addEventListener('click', function () {
        var k = this.getAttribute('data-field');
        fState[k] = !fState[k];
        this.classList.toggle('on', fState[k]);
        savePrefs();
        renderList();
      });
    });
  }

  function renderList() {
    var list = document.getElementById('m-hist-list');
    if (!list) return;
    var slots = collectSlots().filter(function (s) { return slotFilter === 'all' || s.slot === slotFilter; });
    if (!slots.length) {
      list.innerHTML = '<div class="m-hist-none">\u76ee\u524d\u9084\u6c92\u6709\u4efb\u4f55\u96e2\u7dda\u639b\u6a5f\u7d00\u9304\u3002<br>\u96e2\u7dda\u639b\u6a5f\u4e26\u91cd\u65b0\u767b\u5165\u7d50\u7b97\u5f8c,\u9019\u88e1\u5c31\u6703\u9010\u7b46\u7d2f\u7a4d(\u6bcf\u500b\u89d2\u8272\u4fdd\u7559\u6700\u8fd1 5 \u7b46)\u3002</div>';
      return;
    }
    if (sortMode === 'time') {
      
      var flat = [];
      slots.forEach(function (s) { s.recs.forEach(function (r) { flat.push({ slot: s.slot, r: r }); }); });
      flat.sort(function (a, b) { return (b.r.loginTs || b.r.closeTs || 0) - (a.r.loginTs || a.r.closeTs || 0); });
      var showTag = (slotFilter === 'all');
      var thtml = '';
      flat.forEach(function (x) { thtml += recordCard(x.r, showTag ? cardSlotTag(x.slot) : ''); });
      list.innerHTML = thtml;
      return;
    }
    var html = '';
    slots.forEach(function (s) {
      html += '<div class="m-hist-slot">' + slotHeadHTML(s.slot, s.recs.length);
      s.recs.forEach(function (r) { html += recordCard(r); });
      html += '</div>';
    });
    list.innerHTML = html;
  }

  var _layer = null;
  function openModal() {
    var m = document.getElementById('m-hist-modal'); if (!m) return;
    renderToolbar();
    renderList();
    m.classList.add('open');
    _layer = window.AFK_UI ? AFK_UI.openLayer(hideModal) : null;
  }
  function hideModal() { var m = document.getElementById('m-hist-modal'); if (m) m.classList.remove('open'); _layer = null; }
  function closeModal() { if (_layer && window.AFK_UI) AFK_UI.closeLayer(_layer); else hideModal(); }

  function buildModal() {
    if (document.getElementById('m-hist-modal')) return;
    var modal = document.createElement('div');
    modal.id = 'm-hist-modal';
    modal.innerHTML =
      '<div id="m-hist-card">' +
        '<div id="m-hist-head">' +
          '<span id="m-hist-title">\ud83d\udcdc \u96e2\u7dda\u639b\u6a5f\u7d00\u9304</span>' +
          '<button id="m-hist-close" title="\u95dc\u9589">\u2715</button>' +
        '</div>' +
        '<div id="m-hist-body">' +
          '<div id="m-hist-toolbar"></div>' +
          '<div id="m-hist-list"></div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    document.getElementById('m-hist-close').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  }

  function injectCSS() {
    if (document.getElementById('m-hist-style')) return;
    var s = document.createElement('style');
    s.id = 'm-hist-style';
    s.textContent = [
      '#m-hist-modal{display:none;position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:1000;background:rgba(2,6,23,0.82);align-items:flex-start;justify-content:center;padding:24px 12px;font-family:system-ui,"Segoe UI",sans-serif;}',
      '#m-hist-modal.open{display:flex;}',
      '#m-hist-card{width:min(620px,96vw);max-height:calc(100dvh - var(--orig-bar-h,0px) - 48px);display:flex;flex-direction:column;background:#0f172a;border:1px solid #334155;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.6);overflow:hidden;}',
      '#m-hist-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid #1e293b;flex:0 0 auto;}',
      '#m-hist-title{font-size:16px;font-weight:bold;color:#fff;}',
      '#m-hist-close{width:34px;height:34px;border:1px solid #334155;background:#1e293b;color:#e2e8f0;border-radius:8px;font-size:15px;cursor:pointer;line-height:1;}',
      '#m-hist-close:active{background:#334155;}',
      '#m-hist-body{flex:1 1 auto;overflow-y:auto;padding:14px;}',
      
      '#m-hist-toolbar{position:sticky;top:0;z-index:2;background:#0f172a;margin:-14px -14px 12px;padding:12px 14px;border-bottom:1px solid #1e293b;display:flex;flex-direction:column;gap:8px;}',
      '.m-hist-tb-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
      '.m-hist-tb-lbl{color:#94a3b8;font-size:12px;flex:0 0 auto;width:30px;}',
      '.m-hist-sel{flex:1 1 auto;min-width:0;background:#1e293b;border:1px solid #334155;color:#e2e8f0;border-radius:7px;padding:6px 9px;font-size:13px;font-family:inherit;}',
      '.m-hist-chips{display:flex;flex-wrap:wrap;gap:6px;}',
      '.m-hist-chip{cursor:pointer;user-select:none;font-size:12.5px;border-radius:999px;padding:4px 13px;border:1px solid #334155;background:#1e293b;color:#64748b;}',
      '.m-hist-chip.on{background:#1d4ed8;border-color:#3b82f6;color:#fff;font-weight:bold;}',
      '.m-hist-none{color:#94a3b8;text-align:center;padding:26px 10px;font-size:14px;line-height:1.8;}',
      '.m-hist-slot{margin-bottom:18px;}',
      '.m-hist-slot:last-child{margin-bottom:0;}',
      '.m-hist-slot-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;font-size:14px;color:#e2e8f0;font-weight:bold;padding:0 2px 7px;border-bottom:1px solid #1e293b;margin-bottom:9px;}',
      '.m-hist-cname{color:#fcd34d;}',
      '.m-hist-cmeta{color:#94a3b8;font-weight:normal;font-size:12px;}',
      '.m-hist-count{flex:0 0 auto;color:#64748b;font-size:11.5px;font-weight:normal;}',
      '.m-hist-card{background:#111c30;border:1px solid #1e293b;border-radius:9px;padding:10px 11px;margin-bottom:9px;}',
      '.m-hist-card:last-child{margin-bottom:0;}',
      '.m-hist-cardslot{font-size:12.5px;color:#e2e8f0;font-weight:bold;margin-bottom:7px;padding-bottom:6px;border-bottom:1px dashed #334155;}',
      '.m-hist-time{font-size:13px;color:#cbd5e1;display:flex;align-items:center;flex-wrap:wrap;gap:4px 6px;}',
      '.m-hist-time b{color:#e2e8f0;}',
      '.m-hist-dur{color:#7dd3fc;}',
      '.m-hist-flag{font-size:11px;font-weight:bold;border-radius:6px;padding:1px 7px;}',
      '.flag-cap{background:rgba(180,83,9,.22);color:#fcd34d;border:1px solid #b45309;}',
      '.flag-died{background:rgba(220,38,38,.18);color:#fca5a5;border:1px solid #b91c1c;}',
      '.m-hist-map{font-size:13.5px;color:#fda4af;margin-top:6px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;}',
      '.m-hist-badge{font-size:11px;font-weight:bold;border-radius:6px;padding:1px 7px;color:#0f172a;}',
      '.m-hist-badge.bg-sky{background:#7dd3fc;}',
      '.m-hist-badge.bg-teal{background:#5eead4;}',
      '.m-hist-badge.bg-amber{background:#fcd34d;}',
      '.m-hist-stats{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:8px;}',
      '.m-hist-stat{font-size:13px;color:#cbd5e1;display:inline-flex;align-items:baseline;gap:5px;}',
      '.m-hist-stat .lbl{color:#94a3b8;font-size:12px;}',
      '.m-hist-stat .v-exp{color:#c4b5fd;}',
      '.m-hist-stat .v-gold{color:#fde047;}',
      '.m-hist-stat .v-lv{color:#86efac;}',
      '.m-hist-stat .avg{color:#64748b;font-size:11.5px;margin-left:3px;}',
      '.m-hist-perf{color:#64748b;font-size:11.5px;margin-top:4px;}',
      '.m-hist-row{display:flex;gap:8px;margin-top:8px;font-size:13px;}',
      '.m-hist-rowlbl{flex:0 0 auto;color:#94a3b8;font-size:12px;padding-top:1px;}',
      '.m-hist-rowval{flex:1 1 auto;display:flex;flex-wrap:wrap;gap:4px 8px;}',
      '.m-hist-item{font-weight:bold;}',
      '.m-hist-kill{color:#e2e8f0;}',
      '.m-hist-keys{margin-top:7px;font-size:12.5px;color:#fcd34d;}'
    ].join('');
    document.head.appendChild(s);
  }

  function init() {
    var menu = document.getElementById('main-menu');
    if (!menu) { console.warn('[AFK-history] \u627e\u4e0d\u5230 #main-menu,\u96e2\u7dda\u7d00\u9304\u505c\u7528\u3002'); return; }
    loadPrefs();   
    injectCSS();
    buildModal();
    
    window.AFK_SETTINGS = window.AFK_SETTINGS || { _items: [], add: function (it) { this._items.push(it); } };
    AFK_SETTINGS.add({ label: '\ud83d\udcdc \u96e2\u7dda\u639b\u6a5f\u7d00\u9304', onClick: openModal });
    console.log('[AFK-history] hooks OK \u2014 \u96e2\u7dda\u639b\u6a5f\u7d00\u9304\u5df2\u52a0\u5165\u9996\u9801\u8a2d\u5b9a\u9078\u55ae\u3002');
  }

  ready(init);
})();

}catch(e){try{console.error("[pack] afk-history.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
