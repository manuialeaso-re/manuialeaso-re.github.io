

(function () {
  'use strict';
  var W = window, SRC = W.__AFK_LAZY_SRC || {};
  var loading = {};
  var loadOne = function (url) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = url; s.async = false;
      s.onload = function () { res(); }; s.onerror = function () { rej(new Error('\u8f09\u5165\u5931\u6557\uff1a' + url)); };
      document.body.appendChild(s);
    });
  };
  var load = function (name) {
    if (loading[name]) return loading[name];
    var list = SRC[name] || [];
    loading[name] = list.reduce(function (p, u) { return p.then(function () { return loadOne(u); }); }, Promise.resolve());
    loading[name].catch(function (e) { loading[name] = null; try { if (typeof logSys === 'function') logSys('<span class="text-red-400">' + e.message + '\uff0c\u8acb\u91cd\u65b0\u6574\u7406\u518d\u8a66\u4e00\u6b21\u3002</span>'); } catch (e2) {} });
    return loading[name];
  };

  
  var isStandalone = function () { try { return new URLSearchParams(location.search).get('view') === 'wiki'; } catch (e) { return false; } };
  var stub = null;
  var real = function () { return W.AFK_WIKI_API && W.AFK_WIKI_API !== stub ? W.AFK_WIKI_API : null; };
  var withWiki = function (fn, btn) {
    var r = real(); if (r) { fn(r); return; }
    var old = btn && btn.textContent; if (btn) { btn.disabled = true; btn.textContent = '\ud83d\udcda \u8f09\u5165\u4e2d\u2026'; }
    load('wiki').then(function () { return new Promise(function (r) { setTimeout(r, 0); }); }).then(function () { if (btn) { btn.disabled = false; btn.textContent = old; } var r2 = real(); if (r2) fn(r2); }, function () { if (btn) { btn.disabled = false; btn.textContent = old; } });
  };
  stub = W.AFK_WIKI_API = {
    lazy: true,
    goto: function (opts) { withWiki(function (r) { r.goto(opts || {}); }); },
    close: function () {}, isOpen: function () { return false; },
    searchHits: function () { return []; }, searchReady: function () { return false; },
    searchHitsAsync: function (q, n, cb) { withWiki(function (r) { if (r.searchHitsAsync) r.searchHitsAsync(q, n, cb); else if (cb) cb(r.searchHits ? r.searchHits(q, n) : []); }); },
    warmSearch: function () { withWiki(function (r) { if (r.warmSearch) r.warmSearch(); }); }
  };
  var openWiki = function (e) { withWiki(function (r) { r.goto({}); }, e && e.currentTarget); };
  var injectButtons = function () {
    var menu = document.getElementById('main-menu');
    if (menu && !document.getElementById('m-wiki-open')) {
      var row = document.createElement('div'); row.className = 'm-wiki-entry-row';
      var b = document.createElement('button'); b.id = 'm-wiki-open'; b.type = 'button';
      b.className = 'btn text-xl py-4 bg-indigo-700 hover:bg-indigo-600 border-indigo-500 m-wiki-entry-main'; b.textContent = '\ud83d\udcda \u5c0f\u767e\u79d1';
      b.addEventListener('click', openWiki);
      var nt = document.createElement('button'); nt.id = 'm-wiki-newtab'; nt.type = 'button';
      nt.className = 'btn py-4 bg-indigo-700 hover:bg-indigo-600 border-indigo-500 m-wiki-entry-newtab'; nt.textContent = '\u2197';
      nt.title = '\u5728\u65b0\u5206\u9801\u958b\u555f\u5c0f\u767e\u79d1'; nt.setAttribute('aria-label', '\u5728\u65b0\u5206\u9801\u958b\u555f\u5c0f\u767e\u79d1');
      nt.addEventListener('click', function () { window.open(location.href.split('?')[0].split('#')[0] + '?view=wiki', '_blank'); });
      row.appendChild(b); row.appendChild(nt); menu.appendChild(row);
      
      if (!document.getElementById('afk-lazy-css')) { var st = document.createElement('style'); st.id = 'afk-lazy-css'; st.textContent = '.m-wiki-entry-row{display:flex;gap:8px}.m-wiki-entry-main{flex:1}.m-wiki-entry-newtab{width:56px}'; document.head.appendChild(st); }
    }
    var panel = document.getElementById('tab-automation');
    if (panel && !document.getElementById('m-afk-nav-wiki')) {
      var row2 = document.getElementById('m-afk-navrow');
      if (!row2) {
        row2 = document.createElement('div'); row2.id = 'm-afk-navrow'; row2.className = 'bg-slate-800 p-3 rounded-lg border border-slate-700';
        row2.innerHTML = '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">\ud83d\udd0c \u5916\u639b</div><div id="m-afk-navrow-btns" style="display:flex;gap:8px;"></div>';
        panel.appendChild(row2);
      }
      var b2 = document.createElement('button'); b2.id = 'm-afk-nav-wiki'; b2.type = 'button';
      b2.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500'; b2.style.flex = '1'; b2.textContent = '\ud83d\udcda \u5c0f\u767e\u79d1';
      b2.addEventListener('click', openWiki);
      row2.querySelector('#m-afk-navrow-btns').appendChild(b2);
    }
  };
  var ready = function (fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); };
  ready(function () { if (isStandalone()) load('wiki'); else injectButtons(); });

  W.__afkLazy = { load: load, SRC: SRC };
})();
