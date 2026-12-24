

(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'updatenotice', name: '\u65b0\u7248\u672c\u63d0\u793a', desc: '\u7db2\u7ad9\u767c\u5e03\u65b0\u7248\u672c\u6642\uff0c\u756b\u9762\u4e0a\u65b9\u63d0\u793a\u66f4\u65b0\uff08\u6309\u4e00\u4e0b\u5b58\u6a94\u4e26\u91cd\u65b0\u6574\u7406\uff0c\u81ea\u52d5\u56de\u5230\u539f\u89d2\u8272\uff09', group: '\u904a\u6232\u4ecb\u9762' });
  var on = function () { return !T || T.enabled('updatenotice'); };
  var FLAG = 'afk_autoreload_resume', LAST = 'afk_update_last';
  var POLL_MS = 10 * 60 * 1000, RETRY_MS = 60 * 1000, SETTLE_MS = 1500;
  try { var pm = Number(localStorage.getItem('afk_update_poll_ms')); if (pm >= 1000 && pm < POLL_MS) { POLL_MS = pm; RETRY_MS = Math.min(RETRY_MS, pm); } } catch (e) {}   
  var mine = null, latest = null, dismissed = null, ready = null, busy = false;

  var getText = function (u, o) { return fetch(u, Object.assign({ cache: 'no-store' }, o)).then(function (r) { if (!r.ok) throw Error(u + ' ' + r.status); return r.text(); }); };
  var read = function () {
    if (typeof fetch !== 'function') return Promise.resolve(null);
    return getText('version.json?t=' + Date.now()).then(JSON.parse).catch(function () { return null; });
  };

  
  var codeOf = function (doc, html) {
    var out = [], add = function (u) { try { u = new URL(u, document.baseURI); if (u.origin === location.origin && out.indexOf(u.href) < 0) out.push(u.href); } catch (e) {} };
    doc.querySelectorAll('script[src]').forEach(function (s) { add(s.getAttribute('src')); });
    doc.querySelectorAll('link[rel="stylesheet"][href]').forEach(function (s) { add(s.getAttribute('href')); });
    var m = /window\.__AFK_LAZY_SRC=(\{[^<]*?\});/.exec(html); if (m) (m[1].match(/"[^"]+"/g) || []).forEach(function (s) { add(s.slice(1, -1)); });   
    return out;
  };
  var prefetch = function (j) {
    if (busy || (ready && ready === j.code)) return;
    busy = true;
    var html = '';
    getText('index.html?u=' + Date.now()).then(function (t) {
      html = t;
      var list = codeOf(new DOMParser().parseFromString(html, 'text/html'), html), now = codeOf(document, document.documentElement.innerHTML);
      if (!list.length) throw Error('\u65b0\u7248\u7db2\u9801\u4e0d\u5b8c\u6574');
      list = list.filter(function (u) { return now.indexOf(u) < 0; });
      if (!list.length) throw Error('\u7db2\u9801\u9084\u6c92\u63db\u6210\u65b0\u7248');   
      var i = 0, work = function () {
        if (i >= list.length) return null;
        return fetch(list[i++], { cache: 'reload', priority: 'low' }).then(function (r) { if (!r.ok) throw Error('\u4e0b\u8f09\u5931\u6557 ' + r.status); return r.arrayBuffer(); }).then(work);
      };
      return Promise.all([work(), work()]);   
    }).then(function () { return getText('./', { cache: 'reload' }); })   
      .then(function (t) { if (t !== html) throw Error('\u7db2\u9801\u9084\u6c92\u63db\u6210\u65b0\u7248'); return read(); })
      .then(function (v) { if (!v || v.code !== j.code) throw Error('\u4e0b\u8f09\u9014\u4e2d\u53c8\u6709\u66f4\u65b0\u7684\u7248\u672c'); busy = false; ready = j.code; W.__afkUpdateDue = true; show(); })
      .catch(function (e) { busy = false; try { console.warn('[AFK-update] \u65b0\u7248\u9084\u6c92\u6e96\u5099\u597d\uff0c\u7a0d\u5f8c\u518d\u8a66\uff1a' + (e && e.message)); } catch (x) {} setTimeout(check, RETRY_MS); });
  };

  
  var inGame = function () {
    var gs = document.getElementById('game-screen');
    return !!(gs && !gs.classList.contains('hidden') && typeof player !== 'undefined' && player && player.cls);
  };
  var inTown = function () { try { return String(mapState.current || '').indexOf('town_') === 0; } catch (e) { return false; } };
  var reloadNow = function () {
    if (inGame()) {
      try { if (typeof saveGame !== 'function' || saveGame() === false) return false; } catch (e) { return false; }   
      try { sessionStorage.setItem(FLAG, JSON.stringify({ slot: currentSlot, at: Date.now(), hours: 0, update: true })); } catch (e) {}
    }
    location.reload();
    return true;
  };
  var clickGo = function () {
    var A = W.__afkAutoReload, why = inGame() && A && A.unsafe ? A.unsafe() : '';
    if (why || !reloadNow()) { try { if (typeof logSys === 'function') logSys('<span class="text-amber-300">\u73fe\u5728\u4e0d\u80fd\u66f4\u65b0' + (why ? '\uff08' + why + '\uff09' : '') + '\uff0c\u56de\u6751\u6642\u6703\u81ea\u52d5\u66f4\u65b0\u3002</span>'); } catch (e) {} }
  };
  var timer = null;
  var arrive = function () {   
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (!ready || !inGame() || !inTown()) return;
      try { var l = JSON.parse(sessionStorage.getItem(LAST) || 'null'); if (l && l.code === ready && Date.now() - l.at < 30 * 60 * 1000) return; } catch (e) {}   
      var A = W.__afkAutoReload, why = A && A.unsafe ? A.unsafe() : '';
      if (why) { arrive(); return; }
      try { sessionStorage.setItem(LAST, JSON.stringify({ code: ready, at: Date.now() })); } catch (e) {}
      if (!reloadNow()) { try { sessionStorage.removeItem(LAST); } catch (e) {} }
    }, SETTLE_MS);
  };
  if (typeof W.changeMap === 'function') {
    var oCM = W.changeMap;
    W.changeMap = function () { var was = inTown(), r = oCM.apply(this, arguments); if (ready && !was && inTown()) arrive(); return r; };
    try { (0, eval)('changeMap = window.changeMap'); } catch (e) {}
  }

  
  var bar = null;
  var css = function () {
    if (document.getElementById('afk-update-css')) return;
    var st = document.createElement('style'); st.id = 'afk-update-css';
    st.textContent = '#afk-update-bar{position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:99000;width:max-content;display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center;'
      + 'max-width:calc(100vw - 32px);padding:8px 12px;border:1px solid #a8823f;border-radius:4px;background:linear-gradient(#2a2118,#17120d);color:#e9cf98;'
      + 'font-size:14px;line-height:1.4;box-shadow:0 4px 14px rgba(0,0,0,.6);text-shadow:1px 1px 0 #000}'
      + '#afk-update-bar button{font:inherit;font-size:13px;font-weight:700;padding:3px 10px;border-radius:3px;cursor:pointer;border:1px solid #a8823f;background:#4a3820;color:#fde68a}'
      + '#afk-update-bar button.ghost{background:transparent;color:#a39a8e;border-color:#5b4a33}'
      + '#afk-update-bar button:focus-visible{outline:2px solid #fde68a;outline-offset:1px}'
      + '@media (max-width:600px){#afk-update-bar{top:4px;gap:6px;padding:5px 8px;font-size:12.5px;flex-wrap:nowrap;white-space:nowrap;max-width:calc(100vw - 12px)}#afk-update-bar button{font-size:12px;padding:4px 8px}}';
    (document.head || document.documentElement).appendChild(st);
  };
  var hide = function () { if (bar) { bar.remove(); bar = null; } };
  var show = function () {
    if (!on() || !document.body || !ready || dismissed === ready || bar) return;
    css();
    bar = document.createElement('div'); bar.id = 'afk-update-bar'; bar.setAttribute('role', 'status');
    bar.innerHTML = '<span>\ud83d\udd14 \u6709\u65b0\u7248\u672c\uff0c\u56de\u6751\u6642\u6703\u81ea\u52d5\u66f4\u65b0</span><button type="button" data-u="go">\u7acb\u5373\u66f4\u65b0</button><button type="button" class="ghost" data-u="later">\u7a0d\u5f8c</button>';
    document.body.appendChild(bar);
    bar.querySelector('[data-u="go"]').onclick = clickGo;
    bar.querySelector('[data-u="later"]').onclick = function () { dismissed = ready; hide(); };
  };

  var check = function () {
    return read().then(function (j) {
      if (!j || !j.code) return;
      if (mine == null) { mine = j.code; return; }
      if (j.code === mine) return;
      latest = j; prefetch(j);
    });
  };
  check();
  setInterval(check, POLL_MS);
  if (T && typeof T.set === 'function') { var oSet = T.set; T.set = function () { var r = oSet.apply(this, arguments); if (!on()) hide(); else show(); return r; }; }
  W.AFK_UPDATE = { check: check, status: function () { return { \u76ee\u524d\u7248\u672c: mine, \u6700\u65b0\u7248\u672c: latest && latest.code, \u8981\u66f4\u65b0: !!latest, \u5df2\u4e0b\u8f09\u597d: ready }; }, reloadNow: reloadNow };
})();
