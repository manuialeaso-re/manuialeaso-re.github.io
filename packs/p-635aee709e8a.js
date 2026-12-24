 
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items) return;
  var on = function () { return true; };
  var P = function () { return (typeof player !== 'undefined' && player) ? player : null; };
  var inv = function (id) { var p = P(); if (!p) return 0; return (p.inv || []).reduce(function (s, it) { return s + (it && (it.id === id || it.id === id + '_b') ? (Number(it.cnt) || 1) : 0); }, 0); };
  var num = function (v) { v = Number(v); return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0; };
  var obj = function (k) { var p = P(); return p && p[k] && typeof p[k] === 'object' ? p[k] : {}; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  
  var G = [
    ['\u57fa\u672c', [
      ['\u91d1\u5e63', function () { var p = P(); return p ? p.gold : 0; }, '\u6253\u602a\u3001\u8ce3\u6771\u897f', '\u5546\u5e97\u3001\u5f37\u5316\u3001\u88fd\u4f5c\u3001\u5404\u7a2e\u670d\u52d9\u8cbb'],
      ['\u9f8d\u4e4b\u947d\u77f3', function () { return W.pandoraGetSharedDiamonds ? W.pandoraGetSharedDiamonds() : 0; }, '\u982d\u76ee\u8207\u4e16\u754c\u4e8b\u4ef6\u7684\u6230\u5229\u54c1\u3001\u56de\u6536\u907a\u7269\uff08\u5168\u89d2\u8272\u5171\u7528\uff09', '\u6f58\u6735\u62c9\u9ed1\u5e02\u3001\u63db\u8840\u9f8d\u947d\u3001\u5404\u7a2e\u5f37\u5316\u8cbb'],
      ['\u8840\u9f8d\u947d', 'afk_blood_dia', '\u6f58\u6735\u62c9\u9ed1\u5e02\u7528\u9f8d\u4e4b\u947d\u77f3 50 \u63db 1\uff08\u5168\u89d2\u8272\u5171\u7528\uff09', '\u88c2\u7e2b\u4e4b\u9580\u5165\u5834\u3001\u9ed1\u5e02\u907a\u7269\u3001\u8840\u9f8d\u947d\u907a\u7269\u81ea\u9078']
    ]],
    ['\u6b21\u5143\u88c2\u7e2b\u8207\u9060\u5f81', [
      ['\u9060\u5f81\u9ede\u6578', function () { return obj('afkExped').pts; }, '\u56db\u9f8d\u526f\u672c\u3001\u54c8\u6c40\u7684\u6642\u7a7a\u3001\u95c7\u9f8d\u7684\u4f4e\u8a9e\u6700\u5f8c\u982d\u76ee\uff08\u6bcf\u5929\u7b2c\u4e00\u6b21\uff09', '\u9060\u5f81\u968a\u9577\u5347\u9060\u5f81\u4f4d\u968e\uff1b\u6b21\u5143\u63a2\u96aa\u8005 1,000 \u9ede'],
      ['\u88c2\u7e2b\u9ede\u6578', function () { return obj('afkDimRift').pts; }, '\u901a\u95dc\u88c2\u7e2b\u526f\u672c\uff08\u6bcf\u5929\u6700\u591a 60 \u9ede\uff09', '\u5347\u88c2\u7e2b\u968e\u7d1a\uff08\u9060\u5f81\u661f\u9014\u8005\u4ee5\u4e0a\uff09'],
      ['\u6b21\u5143\u7375\u6bba\u8b49\u660e', 'dimensional_hunt_proof', '\u6b21\u5143\u6a21\u5f0f\u6642\u5149\u5c4b\u64ca\u6bba 1%', '\u88c2\u7e2b\u4e4b\u9580\u52a0\u5834'],
      ['\u6b21\u5143\u7d50\u6676', 'afk_dim_crystal', '\u6b21\u5143\u88c2\u7e2b\u7684\u602a\u7269', '\u5b88\u8b77\u8005\u4e4b\u6212\u3001\u5e2d\u7433\u907a\u9ab8\u6dec\u934a\u3001\u6b21\u5143\u907a\u7269'],
      ['\u7570\u5316\u661f\u5875', 'afk_alien_dust', '\u6b21\u5143\u88c2\u7e2b', '\u5f37\u5316\u6b21\u5143\u907a\u7269\u8207\u6b21\u5143\u652f\u914d'],
      ['\u6b21\u5143\u7cbe\u83ef', 'afk_dim_essence', '\u85dd\u80fd\u7684\u5b88\u9580\u4eba\uff1a\u5730\u7344\u7cbe\u83ef 100 \u63db 1', '\u89e3\u653e\u3001\u5347\u661f\u6b21\u5143\u85dd\u80fd'],
      ['\u6b21\u5143\u81f3\u6697\u661f\u5875', 'afk_dim_stardust', '\u85dd\u80fd\u7684\u5b88\u9580\u4eba\uff1a\u81f3\u6697\u661f\u5875 50 \u63db 1', '\u89e3\u653e\u3001\u5347\u661f\u6b21\u5143\u85dd\u80fd'],
      ['\u7834\u788e\u8a5e\u7db4\u7684\u7cbe\u83ef', 'afk_affix_shard_ess', '\u76ee\u524d\u4e0d\u6389\u843d\uff08\u4f3a\u670d\u5668\u7248\u958b\u653e\uff09', '\u6b21\u5143\u7684\u935b\u9020\u5e2b\uff1a\u89e3\u653e\u6b21\u5143\u907a\u7269\u7b2c\u4e8c\u8a5e\u7db4'],
      ['\u8a5e\u7db4\u671f\u671b\u7cbe\u83ef', 'afk_affix_hope_ess', 'GD\u4e4b\u5b50\u7684\u671f\u5f85\u982d\u76ee 0.1%', '\u6b21\u5143\u7684\u935b\u9020\u5e2b\uff1a\u89e3\u653e\u6b21\u5143\u907a\u7269\u7b2c\u4e09\u8a5e\u7db4']
    ]],
    ['\u5e2d\u7433\u8207\u6607\u83ef\u652f\u914d', [
      ['\u5e2d\u7433\u7d50\u6676', 'sherine_crystal', '\u5e2d\u7433\u7684\u4e16\u754c', '\u4f0a\u5967\u514c\u63db\u5e2d\u7433\u907a\u9ab8'],
      ['\u5922\u8277\u7d50\u6676', 'afk_dream_crystal', '\u5e2d\u7433\u5922\u57df\u93e1\uff08\u982d\u76ee\u5fc5\u6389\uff09', '\u6607\u83ef\u652f\u914d'],
      ['\u5730\u7344\u7cbe\u83ef', 'afk_hell_essence', '\u5e2d\u7433\u5922\u57df\u93e1\u982d\u76ee\u5fc5\u6389', '\u6607\u83ef\u652f\u914d\uff1b20 \u500b\u5408\u6210\u81f3\u6697\u661f\u5875'],
      ['\u81f3\u6697\u661f\u5875', 'afk_dark_stardust', '\u54c8\u746a\u5927\u5e2b\u7528\u5730\u7344\u7cbe\u83ef\u5408\u6210', '\u6607\u83ef\u652f\u914d\u5347\u7d1a'],
      ['\u6607\u83ef\u652f\u914d\u788e\u7247', 'afk_asc_shard', '\u767d\u91d1\u5361\u6536\u96c6\u5168\u6eff\u5f8c\uff0c\u5e2d\u7433\u5922\u57df\u93e1 0.1%', '\u54c8\u746a\u5927\u5e2b 100 \u500b\u63db\u81ea\u9078\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3'],
      ['\u5b89\u5854\u745e\u65af\u7a4d\u5206', function () { return typeof W.antPointsGet === 'function' ? W.antPointsGet() : 0; }, '\u56db\u9f8d\u6750\u6599\u4ea4\u7d66\u840a\u5229\u7684\u8f14\u4f50\u5b98', '\u840a\u5229\u7684\u8f14\u4f50\u5b98\u63db\u907a\u7269\u3001\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3']
    ]],
    ['\u7b26\u6587\uff08\u54c0\u77f3\uff09', [
      ['\u54c0\u77f3\u5875\u57c3', 'afk_lament_dust', '\u6642\u7a7a\u88c2\u75d5\uff08\u5e2d\u7433\u6a21\u5f0f\uff09', '\u4f50\u723e\u9813 150 \u63db 1 \u54c0\u77f3\u6c34\u6676'],
      ['\u54c0\u77f3\u788e\u7247', 'afk_lament_shard', '\u6642\u7a7a\u88c2\u75d5\uff08\u760b\u72c2\u5e2d\u7433\u6a21\u5f0f\uff09', '\u4f50\u723e\u9813 150 \u63db 1 \u54c0\u77f3\u7cbe\u83ef'],
      ['\u54c0\u77f3', 'afk_lament_stone', '\u6642\u7a7a\u88c2\u75d5\uff08\u5922\u57df\u93e1\u5e2d\u7433\u6a21\u5f0f\uff09', '\u4f50\u723e\u9813 150 \u63db 1 \u54c0\u77f3\u7d50\u6676\uff1b500 \u500b\u62c6\u7b26\u6587'],
      ['\u54c0\u77f3\u6c34\u6676', 'afk_lament_crystal', '\u4f50\u723e\u9813\u514c\u63db', '\u9472\u5165\u7b2c\u4e00\u968e\u6bb5\u7b26\u6587'],
      ['\u54c0\u77f3\u7cbe\u83ef', 'afk_lament_essence', '\u4f50\u723e\u9813\u514c\u63db', '\u9472\u5165\u7b2c\u4e8c\u968e\u6bb5\u7b26\u6587'],
      ['\u54c0\u77f3\u7d50\u6676', 'afk_lament_gem', '\u4f50\u723e\u9813\u514c\u63db', '\u9472\u5165\u7b2c\u4e09\u968e\u6bb5\u7b26\u6587\u3001\u98fe\u54c1\u958b\u5b54']
    ]],
    ['\u6536\u85cf\u8207\u5361\u7247', [
      ['\u738b\u4e4b\u5fbd\u7ae0', 'afk_mb_badge', '\u6253\u5012\u5730\u5716\u738b\u3001\u526f\u672c\u738b', '\u738b\u8005\u5361\u518a\u63db\u5361\uff1b1,000 \u500b\u63db\u4e03\u968e\u5a03\u5a03'],
      ['\u5929\u4e0a\u81ea\u9078\u788e\u7247', 'afk_card_celestial_fragment', '\u5361\u7247\u5408\u6210', '10 \u679a\u63db 1 \u5f35\u5929\u4e0a\u5361\u81ea\u9078'],
      ['\u947d\u77f3\u5361\u788e\u7247', 'afk_card_diamond_shard', '\u5929\u4e0a\u5361\u5408\u6210\u5931\u6557', '5 \u679a\u5408\u6210 1 \u5f35\u672a\u6536\u85cf\u947d\u77f3\u5361'],
      ['\u6642\u7a7a\u8b8a\u8eab\u788e\u7247', 'afk_card_spacetime_shard', '\u6642\u7a7a\uff0f\u8056\u8863\u5361\u5408\u6210\u5931\u6557', '\u6307\u5b9a\u6216\u89e3\u5c01\u6642\u7a7a\u8b8a\u8eab'],
      ['\u8056\u8863\u5149\u8f1d\u788e\u7247', 'afk_cloth_shard', '\u591a\u9918\u7684\u602a\u7269\u947d\u77f3\u5361\u5408\u6210', '\u8056\u8863\u5347\u661f'],
      ['\u5bc6\u5967\u788e\u7247', 'afk_mio_shard', '\u5e2d\u7433\u5922\u57df\u93e1', '\u9ede\u4eae\u3001\u5347\u7d1a\u5bc6\u5967\u4e4b\u5361']
    ]],
    ['\u5176\u4ed6', [
      ['\u72e9\u7375\u5fbd\u7ae0', function () { return obj('afkHunter').badges; }, '\u5192\u96aa\u8005\u516c\u6703\u59d4\u8a17', '\u5192\u96aa\u8005\u5957\u88dd\u3001\u5f37\u5316\u3001S \u7d1a\u81ea\u9078\u907a\u7269'],
      ['\u5192\u96aa\u9ede\u6578', function () { return obj('afkHunter').pts; }, '\u5192\u96aa\u8005\u516c\u6703\u59d4\u8a17', '\u5192\u96aa\u8005\u7b49\u7d1a\u3001\u5f37\u5316\u5192\u96aa\u8005\u5957\u88dd'],
      ['\u5bf5\u7269\u9b42\u6676', 'afk_pet_soul', '\u5bf5\u7269\u76f8\u95dc\u73a9\u6cd5', '\u5bf5\u7269\u4fdd\u7ba1\u8655\u66ff\u5bf5\u7269\u5347\u661f'],
      ['\u610f\u5fd7\u62b5\u6297\u7cbe\u83ef', 'afk_will_essence', '\u9748\u9b42\u77f3\u8a13\u7df4\u6240\u7684\u738b 1%', '\u5347 3 \u968e\u624b\u74b0'],
      ['\u9748\u9b42\u77f3\u788e\u7247', 'mat_soulstone_shard', '\u602a\u7269\u6389\u843d', '\u624e\u723e 150 \u500b\u63db\u96a8\u6a5f\u9748\u9b42\u77f3'],
      ['\u9f8d\u5370\u788e\u7247', 'afk_dmark_shard', '\u9f8d\u7d0b\u5e2b\u827e\u683c\u5c3c\u7d72\u7528\u4e00\u5957\u9f8d\u6750\u6599\u63db', '20 \u500b\u58d3\u6210\u9f8d\u7684\u5370\u8a18\u77f3\uff1b\u81f3\u9ad8\u7684\u795d\u798f'],
      ['\u6642\u7a7a\u88c2\u75d5\u788e\u7247', 'mat_rift_shard', '\u6642\u7a7a\u88c2\u75d5\u7684\u602a\u7269', '\u9f9c\u88c2\u4e4b\u6838\u3001\u8077\u696d\u8a66\u7149']
    ]]
  ];
  
  G.forEach(function (g) { g[1] = g[1].filter(function (r) { return typeof r[1] !== 'string' || DB.items[r[1]]; }); });

  var showAll = false;
  var count = function (r) { try { return typeof r[1] === 'string' ? inv(r[1]) : num(r[1]()); } catch (e) { return 0; } };
  var css = function () {
    if (document.getElementById('afk-wallet-css')) return;
    var s = document.createElement('style'); s.id = 'afk-wallet-css';
    s.textContent = '#tab-wallet,.aw-box{}'
      + '.aw-box .aw-top{display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:14px;color:#cbd5e1}'
      + '.aw-box .aw-top button{margin-left:auto;padding:4px 10px;border:1px solid #a16207;border-radius:6px;background:#422006;color:#fde68a;font-size:14px}'
      + '.aw-box h4{margin:12px 0 4px;font-size:15px;color:#fcd34d;letter-spacing:.06em}.aw-box .aw-row{padding:7px 8px;border-bottom:1px solid rgba(148,163,184,.18)}.aw-box .aw-row.zero{opacity:.45}'
      + '.aw-box .aw-name{display:flex;justify-content:space-between;gap:8px;font-size:15px;color:#f1f5f9}.aw-box .aw-name b{color:#fde68a;font-variant-numeric:tabular-nums}'
      + '.aw-box .aw-sub{font-size:12.5px;line-height:1.5;color:#94a3b8;margin-top:2px}.aw-box .aw-sub i{font-style:normal;color:#86efac;margin-right:4px}.aw-box .aw-sub i.u{color:#7dd3fc}.aw-box .aw-empty{color:#64748b;font-size:13px;padding:4px 8px}'
      + '#tab-wallet .aw-top{display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:14px;color:#cbd5e1}'
      + '#tab-wallet .aw-top button{margin-left:auto;padding:4px 10px;border:1px solid #a16207;border-radius:6px;background:#422006;color:#fde68a;font-size:14px}'
      + '#tab-wallet h4{margin:12px 0 4px;font-size:15px;color:#fcd34d;letter-spacing:.06em}'
      + '#tab-wallet .aw-row{padding:7px 8px;border-bottom:1px solid rgba(148,163,184,.18)}'
      + '#tab-wallet .aw-row.zero{opacity:.45}'
      + '#tab-wallet .aw-name{display:flex;justify-content:space-between;gap:8px;font-size:15px;color:#f1f5f9}'
      + '#tab-wallet .aw-name b{color:#fde68a;font-variant-numeric:tabular-nums}'
      + '#tab-wallet .aw-sub{font-size:12.5px;line-height:1.5;color:#94a3b8;margin-top:2px}'
      + '#tab-wallet .aw-sub i{font-style:normal;color:#86efac;margin-right:4px}#tab-wallet .aw-sub i.u{color:#7dd3fc}'
      + '#tab-wallet .aw-empty{color:#64748b;font-size:13px;padding:4px 8px}';
    document.head.appendChild(s);
  };
  var render = function (box) {
    var el = box || document.getElementById('tab-wallet'); if (!el) return;
    var html = '<div class="aw-top"><span>' + (showAll ? '\u5168\u90e8\u8ca8\u5e63\uff08\u7070\u8272\uff1d\u76ee\u524d\u6c92\u6709\uff09' : '\u8eab\u4e0a\u6709\u7684\u8ca8\u5e63') + '</span><button type="button" data-aw-all>' + (showAll ? '\u53ea\u770b\u6709\u7684' : '\u986f\u793a\u5168\u90e8') + '</button></div>';
    G.forEach(function (g) {
      var rows = g[1].map(function (r) { return { r: r, n: count(r) }; }).filter(function (x) { return showAll || x.n > 0; });
      if (!rows.length) return;
      html += '<h4>' + esc(g[0]) + '</h4>' + rows.map(function (x) {
        return '<div class="aw-row' + (x.n ? '' : ' zero') + '"><div class="aw-name"><span>' + esc(x.r[0]) + '</span><b>' + x.n.toLocaleString() + '</b></div>'
          + '<div class="aw-sub"><i>\u62ff</i>' + esc(x.r[2]) + '</div><div class="aw-sub"><i class="u">\u7528</i>' + esc(x.r[3]) + '</div></div>';
      }).join('');
    });
    if (html.indexOf('<h4>') < 0) html += '<div class="aw-empty">\u76ee\u524d\u8eab\u4e0a\u6c92\u6709\u4efb\u4f55\u8ca8\u5e63\u3002\u6309\u300c\u986f\u793a\u5168\u90e8\u300d\u770b\u6709\u54ea\u4e9b\u3002</div>';
    el.innerHTML = html;
    var b = el.querySelector('[data-aw-all]'); if (b) b.onclick = function () { showAll = !showAll; if (box) W.renderPvpTab(); else render(); };
  };
  var mount = function () {
    if (!on()) return false;
    css();
    if (!document.getElementById('tab-wallet')) {
      var ref = document.getElementById('tab-armors'); if (!ref) return false;
      var d = document.createElement('div'); d.id = 'tab-wallet'; d.className = 'p-3 overflow-y-auto h-full hidden flex-col gap-2';
      ref.parentNode.insertBefore(d, ref.nextSibling);
    }
    var bar = document.querySelector('#col-right > .tab-bar');
    if (bar && !bar.querySelector('[data-afk-wallet]')) {
      var after = [].slice.call(bar.children).find(function (b) { return (b.getAttribute('onclick') || '').indexOf("switchTab('items'") >= 0; });
      var btn = document.createElement('button'); btn.className = 'btn text-base py-2 font-bold px-0'; btn.dataset.afkWallet = '1';
      btn.setAttribute('onclick', "switchTab('wallet', this)"); btn.textContent = '\u8ca8\u5e63';
      if (after) after.parentNode.insertBefore(btn, after.nextSibling); else bar.appendChild(btn);
    }
    
    var desk = !document.body.classList.contains('m-unified');
    var wb = bar && bar.querySelector('[data-afk-wallet]'); if (wb) wb.style.display = desk ? 'none' : '';
    var pvp = document.getElementById('btn-pvp'); if (pvp && desk && pvp.textContent !== '\u793e\u4ea4/\u8ca8\u5e63') pvp.textContent = '\u793e\u4ea4/\u8ca8\u5e63';
    hookPvp();
    return true;
  };
  var socialWallet = false, hooked = false;
  var hookPvp = function () {
    if (hooked || typeof W.renderPvpTab !== 'function') return; hooked = true;
    var o = W.renderPvpTab;
    W.renderPvpTab = function () {
      var desk = !document.body.classList.contains('m-unified');
      if (!on() || !desk) return o.apply(this, arguments);
      var div = document.getElementById('tab-pvp');
      if (socialWallet && div) {
        try { if (typeof updatePvpButtonTone === 'function') updatePvpButtonTone(); } catch (e) {}
        div.innerHTML = '<div class="grid grid-cols-3 gap-2 mb-3"><button class="btn py-2 font-bold bg-slate-900 border-slate-700 text-slate-400" data-aw-soc="pvp">PVP</button>'
          + '<button class="btn py-2 font-bold bg-slate-900 border-slate-700 text-slate-400" data-aw-soc="private">\u79c1\u8a0a</button>'
          + '<button class="btn py-2 font-bold bg-amber-950 border-amber-600 text-amber-100" data-aw-soc="wallet">\u8ca8\u5e63</button></div><div class="aw-box"></div>';
        render(div.querySelector('.aw-box'));
      } else {
        var r = o.apply(this, arguments);
        var nav = div && div.querySelector('.grid.grid-cols-2');
        if (nav && !nav.querySelector('[data-aw-soc]')) {
          nav.classList.remove('grid-cols-2'); nav.classList.add('grid-cols-3');
          var b = document.createElement('button'); b.className = 'btn py-2 font-bold bg-slate-900 border-slate-700 text-slate-400'; b.textContent = '\u8ca8\u5e63'; b.dataset.awSoc = 'wallet';
          nav.appendChild(b);
        }
      }
      if (div) div.querySelectorAll('[data-aw-soc]').forEach(function (b) {
        b.onclick = function () { var k = b.dataset.awSoc; socialWallet = k === 'wallet'; if (!socialWallet && typeof setSocialPanelMode === 'function') return setSocialPanelMode(k); W.renderPvpTab(); };
      });
      return r;
    };
  };
  W.__afkWallet = { on: on, render: render, mount: mount, groups: G };
  var tries = 0, t = setInterval(function () { if (mount() || ++tries > 60) clearInterval(t); }, 500);
})();

}catch(e){try{console.error("[pack] afk-wallet.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var on = function () { return true; };
  
  
  var TUNE = {
    v3_mage_fusion_illusion:   { out: 0.85 },   
    v3_knight_fusion_dark:     { out: 0.85 },   
    v3_dragon_fusion_illusion: { out: 0.85 },   
    v3_knight_fusion_illusion: { out: 0.85 },   
    v3_dark_fusion_illusion:   { out: 0.85 },   
    v3_royal_7:    { out: 1.15, in: 0.85 },     
    v3_dragon_24:  { out: 1.15, in: 0.85 },     
    v3_warrior_23: { out: 1.15, in: 0.9 },      
    
    v3_mage_14:     { out: 1.2, in: 0.8, team: true },   
    v3_illusion_30: { out: 1.15, team: true },           
    v3_elf_10:      { out: 1.15, team: true }            
  };
  Object.keys(TUNE).forEach(function (k) { Object.freeze(TUNE[k]); }); Object.freeze(TUNE);   
  var route = function () { try { return player && player.classPath && player.classPath.route; } catch (e) { return null; } };
  var isComp = function (x) { try { var K = W.LineageClassCombat && W.LineageClassCombat.__cores; return !!(K && K.comps && K.comps().indexOf(x) >= 0); } catch (e) { return false; } };
  var tune = function () { var r = route(); return r && TUNE[r] ? TUNE[r] : null; };
  
  
  function wrap() {
    var C = W.AFK_CARD_COMBAT, R = W.AFK_RELIC_RUNTIME, ok = true;
    if (C && typeof C.damage === 'function' && !C.damage.__afkTune) {
      var od = C.damage;
      C.damage = function (actor, target, amount, opt) {
        var r = od.apply(this, arguments);
        try { if (on() && Number(r) > 0 && actor) { var t = tune(); if (t && t.out && (actor === player || (t.team && isComp(actor)))) r = Math.max(1, Math.floor(r * t.out)); } } catch (e) {}
        return r;
      };
      C.damage.__afkTune = true;
    } else if (!C) ok = false;
    if (R && typeof R.incoming === 'function' && !R.incoming.__afkTune) {
      var oi = R.incoming;
      R.incoming = function (actor, amount) {
        var r = oi.apply(this, arguments);
        try { if (on() && actor === player && Number(r) > 0) { var t = tune(); if (t && t.in) r = Math.max(0, Math.floor(r * t.in)); } } catch (e) {}
        return r;
      };
      R.incoming.__afkTune = true;
    } else if (!R) ok = false;
    return ok;
  }
  W.__afkClassTune = { on: on, TUNE: TUNE, tune: tune };
  (function boot(n) { if (!wrap() && n < 120) setTimeout(function () { boot(n + 1); }, 500); })(0);
})();

}catch(e){try{console.error("[pack] afk-classtune.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var on = function () { return true; };
  var GROUPS = [
    ['\u65b0\u624b', ['mode', 'versionrules', 'stats', 'load', 'combat', 'quest', 'story', 'map', 'mapguide', 'npc', 'lore', 'adventurer']],
    ['\u6210\u9577', ['magic', 'mastery', 'skillupgrade', 'classevolution', 'classtransfer', 'awaken', 'goddess', 'reborn', 'rebirtharts', 'growthguide', 'charactersouls', 'titles',
      'equip', 'enhance', 'set', 'craft', 'weapon', 'doll', 'tagcard', 'cardforms', 'poly']],
    ['\u7d42\u5c40', ['worldboss', 'dimrift', 'rift', 'antharas', 'newzones', 'kingroom', 'tower', 'oblivion', 'sunrise', 'worldev', 'starroad', 'autoexped',
      'sherine', 'relicforge', 'relicstages', 'runes', 'guardring', 'miosigil', 'soulstone', 'engrave']],
    ['\u6536\u85cf', ['equipbook', 'miscbook', 'card', 'relicbook']],
    ['\u5176\u4ed6', ['ally', 'mercskill', 'pets', 'pledge', 'relicmarket', 'pvp', 'arena', 'gamehall']]
  ];
  var groupOf = function (k) { for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i][1].indexOf(k) >= 0) return i; return 4; };
  var cur = -1;

  var css = function () {
    if (document.getElementById('afk-wg-css')) return;
    var s = document.createElement('style'); s.id = 'afk-wg-css';
    s.textContent = '#afk-wg-row{display:flex;gap:6px;padding:6px 8px 2px;flex-wrap:nowrap}'
      + '#afk-wg-row button{flex:1;padding:7px 0;border:1px solid #57534e;border-radius:8px;background:#1c1917;color:#d6d3d1;font-size:15px;font-weight:700;letter-spacing:.08em}'
      + '#afk-wg-row button.on{background:#713f12;border-color:#f59e0b;color:#fde68a}'
      + '#m-wiki-tabs .m-wiki-tab.afk-wg-off{display:none!important}'
      + '.afk-wg-flow{margin:4px 0 12px;padding:10px;border:1px solid #a16207;border-radius:10px;background:rgba(66,32,6,.35)}'
      + '.afk-wg-flow h4{margin:0 0 8px;color:#fcd34d;font-size:15px}'
      + '.afk-wg-main{display:flex;flex-direction:column;align-items:stretch;gap:0}'
      + '.afk-wg-step{padding:8px 10px;border:1px solid #78716c;border-radius:8px;background:#1c1917;color:#f5f5f4;font-size:14px;line-height:1.45}'
      + '.afk-wg-step b{color:#fde68a}.afk-wg-step small{display:block;color:#a8a29e;font-size:12.5px}'
      + '.afk-wg-arrow{text-align:center;color:#f59e0b;font-size:16px;line-height:1.2}'
      + '.afk-wg-side{margin-top:10px;display:grid;grid-template-columns:1fr;gap:6px}'
      + '.afk-wg-side div{padding:7px 10px;border-left:3px solid #38bdf8;background:rgba(15,23,42,.6);color:#e2e8f0;font-size:13px;line-height:1.5}'
      + '.afk-wg-side div.wb{border-left-color:#e879f9}.afk-wg-side div.dim{border-left-color:#a78bfa}';
    document.head.appendChild(s);
  };

  var apply = function (g) {
    var tabs = document.getElementById('m-wiki-tabs'); if (!tabs) return;
    cur = g;
    tabs.querySelectorAll('.m-wiki-tab').forEach(function (b) { b.classList.toggle('afk-wg-off', groupOf(b.getAttribute('data-tab')) !== g); });
    var row = document.getElementById('afk-wg-row');
    if (row) row.querySelectorAll('button').forEach(function (b, i) { b.classList.toggle('on', i === g); });
  };
  var activeTab = function () { var a = document.querySelector('#m-wiki-tabs .m-wiki-tab.on'); return a ? a.getAttribute('data-tab') : ''; };

  var FLOW = '<div class="afk-wg-flow" id="afk-wg-flow"><h4>\u907a\u7269\u5347\u7d1a\u8def\u7dda</h4><div class="afk-wg-main">'
    + '<div class="afk-wg-step"><b>\u62ff\u5230\u907a\u7269</b><small>\u602a\u7269\u6389\u843d\u3001\u9ed1\u5e02\u3001\u81ea\u9078\u3001\u907a\u7269\u5e02\u5834</small></div><div class="afk-wg-arrow">\u25bc</div>'
    + '<div class="afk-wg-step"><b>\u2460 \u5408\u6210</b>\uff08\u71c3\u67f3\u6751 \u54c8\u746a\u5927\u5e2b\uff09<small>\u6b66\u5668\u3001\u9632\u5177 +1\uff5e+15\uff1b\u98fe\u54c1 +1\uff5e+10\u3002+10\uff08\u98fe\u54c1 +5\uff09\u6703\u62bd\u7b2c\u4e8c\u8a5e\u7db4</small></div><div class="afk-wg-arrow">\u25bc</div>'
    + '<div class="afk-wg-step"><b>\u2461 \u6607\u83ef\u652f\u914d</b> +0\uff5e+5<small>\u6750\u6599\u6709\u5922\u8277\u7d50\u6676\u3001\u5730\u7344\u7cbe\u83ef\u3001\u81f3\u6697\u661f\u5875\u7b49</small></div><div class="afk-wg-arrow">\u25bc</div>'
    + '<div class="afk-wg-step"><b>\u2462 \u81f3\u9ad8\u7684\u652f\u914d</b>\uff08\u9032\u5316\uff09</div><div class="afk-wg-arrow">\u25bc</div>'
    + '<div class="afk-wg-step"><b>\u2463 \u7b2c\u4e09\u8a5e\u7db4</b></div>'
    + '</div><div class="afk-wg-side">'
    + '<div>\u7b2c\u4e8c\u8a5e\u7db4\u62bd\u5230\u4e0d\u559c\u6b61\uff1a\u5230<b>\u9280\u9a0e\u58eb\u6751 \u827e\u5f7c\u8fea\u723e</b>\u91cd\u6d17\uff08\u4e0d\u7b97\u5347\u7d1a\uff09\u3002</div>'
    + '<div class="dim">\u6b21\u5143\u907a\u7269\uff1a\u4e00\u822c\u5f37\u5316\u5377\u8ef8\u4e0d\u9069\u7528\uff1b\u7528\u7570\u5316\u661f\u5875\u5f37\u5316\uff0c\u7b2c\u4e8c\u3001\u7b2c\u4e09\u8a5e\u7db4\u5728<b>\u6b21\u5143\u7684\u935b\u9020\u5e2b</b>\u89e3\u653e\u3002</div>'
    + '<div class="wb">\u4e16\u754c\u738b\u907a\u7269\uff1a\u4e0d\u80fd\u5408\u6210\u3001\u6607\u83ef\uff1b\u9019\u4e00\u7248\u6c92\u6709\u5347\u7d1a\u7684\u5730\u65b9\u3002</div>'
    + '</div></div>';

  var tick = function () {
    if (!on()) return;
    var tabs = document.getElementById('m-wiki-tabs'); if (!tabs) return;
    css();
    if (!document.getElementById('afk-wg-row')) {
      var row = document.createElement('div'); row.id = 'afk-wg-row';
      GROUPS.forEach(function (g, i) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = g[0];
        b.addEventListener('click', function () {
          apply(i);
          var at = activeTab();
          if (groupOf(at) !== i) { var first = tabs.querySelector('.m-wiki-tab:not(.afk-wg-off)'); if (first) first.click(); }
        });
        row.appendChild(b);
      });
      tabs.parentNode.insertBefore(row, tabs);
      cur = -1;
    }
    var at = activeTab(), g = at ? groupOf(at) : 0;
    if (g !== cur || tabs.querySelector('.m-wiki-tab:not(.afk-wg-off)') && [].some.call(tabs.querySelectorAll('.m-wiki-tab'), function (b) { return !b.classList.contains('afk-wg-off') !== (groupOf(b.getAttribute('data-tab')) === cur); })) apply(g);
    if (at === 'relicforge') {
      var body = document.getElementById('m-wiki-body');
      if (body && !document.getElementById('afk-wg-flow') && body.firstChild) body.insertAdjacentHTML('afterbegin', FLOW);
    }
  };
  W.__afkWikiGroups = { on: on, GROUPS: GROUPS, groupOf: groupOf, tick: tick };
  setInterval(function () { if (!document.hidden && document.getElementById('m-wiki-modal')) tick(); }, 300);
})();

}catch(e){try{console.error("[pack] afk-wikigroups.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'clothhub', name: '\u8056\u8863\u7cfb\u5217\u7e3d\u89bd', group: '\u904a\u6232\u4ecb\u9762', desc: '\u628a\u8056\u8863\u7684\u968e\u7d1a\u3001\u661f\u6578\u3001\u5149\u8f1d\uff0c\u548c\u300c\u795e\u8056\u8863\u300d\u300c\u5323\u4e4b\u300d\u5169\u68f5\u5929\u8ce6\u96c6\u4e2d\u5728\u540c\u4e00\u8655\u770b\uff1b\u5929\u8ce6\u8996\u7a97\u5408\u6210\u4e00\u500b\u300c\u8056\u8863\u300d\u5206\u9801' });
  if (T && !T.enabled('clothhub')) return;
  var A = W.AFK_CARD_ASCENSION, XT = W.LineageGrowthExtraTabs || {};
  if (!A || !A.catalog || !A.catalog.samsara) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var rows = function () { return A.catalog.samsara.filter(function (r) { return !r.unique; }); };
  var SC = function () { return W.__afkSaintCloth || null; };
  var CP = function () { return W.LineageClothProgression || null; };

  
  var T4 = XT.t4, T3 = XT.t3;
  var vis = function (X) { try { return !!(X && X.visible()); } catch (e) { return false; } };
  var o4 = T4 && T4.visible, o3 = T3 && T3.visible;
  var t4Open = function () { try { return !!(o4 && o4.call(T4)); } catch (e) { return false; } };
  var t3Open = function () { try { return !!(o3 && o3.call(T3)); } catch (e) { return false; } };
  if (T4) T4.visible = function () { return false; };
  if (T3) T3.visible = function () { return false; };
  var anyCloth = function (p) { return !!p && !p.classicMode && rows().some(function (r) { try { return A.owned(r.id, p); } catch (e) { return false; } }); };

  
  var stars = function (p, id) { var s = p && p.cardAscension && p.cardAscension.clothStars; return Math.max(0, Math.min(4, N(s && s[id]))); };
  var rec = function (p, id) { var s = p && p.cardAscension && p.cardAscension.cloth; return (s && s[id]) || {}; };
  var tierOf = function (p, id) {
    var cp = CP(), lb = '\u89e3\u9664\u5c01\u5370', st = 'gold';
    try { if (cp) { st = cp.stage(p, id); lb = cp.label(p, id); } } catch (e) {}
    if (rec(p, id).ex && t3Open()) lb = lb === '\u795e\u8056\u8863' ? '\u5323\u4e4b\u8056\u8863' : '\u5323\u4e4b\u8056\u8863\uff08' + lb.replace(/\u8056\u8863$/, '') + '\uff09';
    return { stage: st, label: lb };
  };
  var clothRow = function (p, r) {
    var own = false; try { own = A.owned(r.id, p); } catch (e) {}
    var sc = SC(), dm = own && sc && sc.dim ? sc.dim(r.id, p) : false, sealed = false;
    try { sealed = own && A.sealed(r.id, p) && !dm; } catch (e) {}
    var t = own ? tierOf(p, r.id) : { stage: '', label: '' }, ex = !!rec(p, r.id).ex, st = stars(p, r.id);
    var glow, next;
    if (!own) { glow = '\u2014'; next = '\u672a\u53d6\u5f97\uff08\u81f3\u5e7b\u8005\u5408\u6210\uff09'; }
    else if (sealed) { glow = '\u5c01\u5370'; next = '\u518d\u53d6\u5f97\u4e00\u6b21\u89e3\u9664\u5c01\u5370\uff08\u81f3\u5e7b\u8005\u5408\u6210\uff09'; }
    else if (t.stage === 'broken') { glow = '\u788e\u88c2'; next = '\u661f\u9444\u5e2b\u56de\u6536'; }
    else {
      glow = ex ? '\u4e0d\u8017\u5149\u8f1d' : dm ? '\u5931\u53bb\u5149\u8f1d' : '\u5149\u8f1d ' + Math.max(0, 5 - (sc && sc.usesOf ? sc.usesOf(r.id, p) : 0)) + '\uff0f5';
      if (!ex) next = '\u661f\u9444\u5e2b\u5347\u968e' + (st < 3 ? '\u30fb\u81f3\u5e7b\u8005\u5347\u661f' : '') + (dm ? '\u30fb\u96c5\u5178\u5a1c\u795d\u798f' : '');
      else if (st < 3) next = '\u81f3\u5e7b\u8005\u5347\u661f';
      else if (st < 4) next = '\u661f\u9444\u5e2b\u5347 \u26054';
      else next = '\u5df2\u6eff';
    }
    return { id: r.id, name: String(r.n || '').replace(/^[^\u30fb]+\u30fb/, '').replace(/\u8056\u8863$/, ''), own: own, sealed: sealed, dim: dm, ex: ex, stars: st, max: ex ? 4 : 3, tier: t, glow: glow, next: next };
  };
  
  var talSum = function (X, open) {
    if (!X || !open) return null;
    var h = ''; try { h = X.view() || ''; } catch (e) { return null; }
    var m = /<b>(\d+)<\/b><span>\u53ef\u7528[^<]*<small>\u5df2\u914d\u7f6e (\d+) \/ (\d+)/.exec(h), f = /<b>\u878d\u6703(\u30fb[^<\u2605\u2606]*)?\s*([\u2605\u2606]*)<\/b>/.exec(h);
    return { free: m ? +m[1] : 0, used: m ? +m[2] : 0, pts: m ? +m[3] : 0, fuse: f && f[1] ? f[1].slice(1).trim() : '', fstar: f ? f[2] : '', off: /\u6548\u679c\u4e0d\u751f\u6548/.test(h) };
  };
  var worn = function (p) { try { var r = A.active(p); return r && r.tier === 'samsara' ? r : null; } catch (e) { return null; } };

  
  var CSS_ID = 'afk-clothhub-css';
  var css = function () {
    if (document.getElementById(CSS_ID)) return;
    var s = document.createElement('style'); s.id = CSS_ID;
    s.textContent = '.ch-box{font-size:13px;line-height:1.45;color:#e8dcc0}'
      + '.ch-box h4{margin:10px 0 4px;font-size:14px;color:#f5d98a;font-weight:700}'
      + '.ch-sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px;margin:6px 0}'
      + '.ch-card{border:1px solid #6b5537;border-radius:6px;padding:6px 8px;background:rgba(40,32,24,.6)}'
      + '.ch-card b{display:block;color:#fde68a;font-size:14px}.ch-card small{display:block;color:#b9a888;font-size:12px}'
      + '.ch-card.off{opacity:.65}.ch-card .ch-go{margin-top:4px}'
      + '.ch-tbl{width:100%;border-collapse:collapse;font-size:12.5px}'
      + '.ch-tbl th{color:#b9a888;font-weight:600;text-align:left;padding:3px 4px;border-bottom:1px solid #6b5537}'
      + '.ch-tbl td{padding:3px 4px;border-bottom:1px solid #3a302255;vertical-align:top}'
      + '.ch-tbl td.s{color:#fbbf24;letter-spacing:1px;white-space:nowrap}.ch-tbl td.nx{color:#9fb6c8;font-size:12px}'
      + '.ch-tbl tr.off td{color:#7a7168}.ch-tbl .tg{white-space:nowrap}'
      + '.ch-where{margin:6px 0 0;padding-left:18px;color:#c9b998;font-size:12px}.ch-where li{margin:2px 0}'
      + '.ch-go{display:inline-block;padding:3px 10px;border:1px solid #a67c52;border-radius:5px;background:linear-gradient(180deg,#5a4028,#33241a);color:#fff1cf;font-size:12.5px;cursor:pointer}'
      + '.ch-go:hover{border-color:#e0ad62}'
      + '.ch-sub{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}'
      + '#growth-overlay .ch-sub button{padding:5px 12px!important;border:1px solid #5b4632!important;border-radius:6px!important;background:#1d1a1f!important;color:#a8936c!important;font-weight:700;cursor:pointer;box-shadow:none!important}'
      + '#growth-overlay .ch-sub button[aria-pressed="true"]{background:linear-gradient(180deg,#8a5f32,#4a3220)!important;border-color:#e0ad62!important;color:#fff4d6!important;box-shadow:0 0 0 1px #e0ad62 inset,0 0 10px rgba(224,173,98,.45)!important}'
      + '.ch-sub button:disabled{opacity:.45;cursor:default}'
      + '@media (max-width:640px){.ch-tbl{font-size:12px}.ch-tbl td.nx{display:none}.ch-tbl th.nx{display:none}}';
    document.head.appendChild(s);
  };
  var tierColor = function (r) { if (!r.own) return '#7a7168'; if (r.sealed) return '#fca5a5'; if (r.tier.stage === 'broken') return '#d89488'; if (r.ex) return '#e7d497'; return { bronze: '#c8a173', silver: '#bdcbd8' }[r.tier.stage] || '#d9bc7d'; };
  var starStr = function (r) { var t = ''; for (var i = 0; i < r.max; i++) t += i < r.stars ? '\u2605' : '\u2606'; return t; };
  
  var overview = function (p, where) {
    p = p || P(); if (!p) return '';
    css();
    var list = rows().map(function (r) { return clothRow(p, r); }), own = list.filter(function (r) { return r.own; });
    var ex = own.filter(function (r) { return r.ex; }).length, st = own.reduce(function (a, r) { return a + r.stars; }, 0), maxSt = list.reduce(function (a, r) { return a + r.max; }, 0);
    var t4 = talSum(T4, t4Open()), t3 = talSum(T3, t3Open()), w = worn(p);
    var h = '<div class="ch-box">';
    h += '<div class="ch-sum">';
    h += '<div class="ch-card"><b>\u8056\u8863 ' + own.length + '\uff0f' + list.length + '</b><small>\u795e\u8056\u8863\u4ee5\u4e0a ' + ex + ' \u4ef6\u30fb\u661f\u6578\u5408\u8a08 ' + st + '\uff0f' + maxSt + '</small><small>\u7a7f\u8457\uff1a' + (w ? esc(String(w.n || '').replace(/^[^\u30fb]+\u30fb/, '')) + '\uff08' + esc(tierOf(p, w.id).label) + '\uff09' : '\u6c92\u6709\u7a7f\u8056\u8863') + '</small></div>';
    var tc = function (nm, s, lock, key) {
      if (!s) return '<div class="ch-card off"><b>' + nm + '\u5929\u8ce6</b><small>' + lock + '</small></div>';
      return '<div class="ch-card"><b>' + nm + '\u5929\u8ce6 ' + s.used + '\uff0f' + s.pts + ' \u9ede</b><small>\u53ef\u7528 ' + s.free + ' \u9ede\u30fb\u878d\u6703' + (s.fuse ? '\u300c' + esc(s.fuse) + '\u300d' + (s.fstar || '') : '\uff1a\u672a\u9078\u6eff\u4e09\u7cfb') + '</small>'
        + (s.off ? '<small style="color:#fca5a5">' + (key === 't3' ? '\u6c92\u6709\u7a7f\u8056\u8863\uff0c\u73fe\u5728\u4e0d\u751f\u6548' : '\u6c92\u6709\u8b8a\u8eab\uff0c\u73fe\u5728\u4e0d\u751f\u6548') + '</small>' : '')
        + (where === 'growth' ? '<button type="button" class="ch-go" data-growth="ext:cloth|sub|' + key + '">\u53bb\u914d\u9ede</button>' : '') + '</div>';
    };
    h += tc('\u795e\u8056\u8863', t4, '\u5dd4\u5cf0 1000 \u7b49\u958b\u653e\uff08\u8b8a\u8eab\u4e2d\u751f\u6548\uff0c\u4efb\u4f55\u8b8a\u8eab\u5361\u90fd\u7b97\uff09', 't4');
    h += tc('\u5323\u4e4b', t3, '\u6975\u610f\u878d\u6703 \u26053\uff0b\u5dd4\u5cf0 1500 \u7b49\u958b\u653e\uff08\u7a7f\u8457\u8056\u8863\u6642\u751f\u6548\uff09', 't3');
    h += '</div>';
    h += '<table class="ch-tbl"><thead><tr><th>\u8056\u8863</th><th>\u968e\u7d1a</th><th>\u661f\u6578</th><th>\u5149\u8f1d</th><th class="nx">\u4e0b\u4e00\u6b65</th></tr></thead><tbody>';
    list.forEach(function (r) {
      h += '<tr' + (r.own ? '' : ' class="off"') + '><td>' + esc(r.name) + '</td><td class="tg" style="color:' + tierColor(r) + '">' + esc(r.own ? (r.sealed ? '\u5c01\u5370\u4e2d' : r.tier.label) : '\u672a\u53d6\u5f97') + '</td><td class="s">' + (r.own && !r.sealed ? starStr(r) : '') + '</td><td class="tg">' + esc(r.glow) + '</td><td class="nx">' + esc(r.next) + '</td></tr>';
    });
    h += '</tbody></table>';
    h += '<ul class="ch-where"><li>\u5408\u6210\u3001\u89e3\u9664\u5c01\u5370\u3001\u5149\u8f1d\u3001\u5347 \u26051\uff5e3\uff1a\u71c3\u67f3\u6751 \u81f3\u5e7b\u8005</li><li>\u56de\u6536\u788e\u88c2\u3001\u9752\u9285\u2192\u767d\u9280\u2192\u9ec3\u91d1\u2192\u795e\u8056\u8863\u3001\u5347 \u26054\u3001\u8840\u9b54\uff0f\u9435\u8056\u8863\uff1a\u5e2d\u7433\u795e\u6bbf \u661f\u9444\u5e2b \u827e\u7433\u5a1c\uff08\u6bcf\u65e5\u9ec3\u9053\u5341\u4e8c\u5bae\u6389\u6750\u6599\uff09</li><li>\u795e\u8056\u8863\u5929\u8ce6\u3001\u5323\u4e4b\u5929\u8ce6\uff1a\u300c\u5929\u8ce6\u30fb\u5dd4\u5cf0\u300d\u8996\u7a97\u7684\u300c\u8056\u8863\u300d\u5206\u9801</li></ul>';
    if (where === 'npc' && (t4 || t3) && W.LineageGrowthUI) h += '<div style="margin-top:6px"><button type="button" class="ch-go" data-clothhub-open="1">\u6253\u958b\u8056\u8863\u5929\u8ce6\uff08\u795e\u8056\u8863\uff0f\u5323\u4e4b\uff09</button></div>';
    h += '</div>';
    return h;
  };

  
  var view = { sub: 'ov' };
  var subOf = function () { if (view.sub === 't4' && !t4Open()) view.sub = 'ov'; if (view.sub === 't3' && !t3Open()) view.sub = 'ov'; return view.sub; };
  var tabView = function () {
    var p = P(); if (!p) return ''; css();
    var s = subOf(), b = function (k, n, ok) { return '<button type="button" data-growth="ext:cloth|sub|' + k + '" aria-pressed="' + (s === k) + '"' + (ok ? '' : ' disabled title="\u5c1a\u672a\u958b\u653e"') + '>' + n + '</button>'; };
    var h = '<div class="ch-sub">' + b('ov', '\u7e3d\u89bd', true) + b('t4', '\u795e\u8056\u8863\u5929\u8ce6', t4Open()) + b('t3', '\u5323\u4e4b\u5929\u8ce6', t3Open()) + '</div>';
    if (s === 't4') return h + T4.view();
    if (s === 't3') return h + T3.view();
    return h + '<div class="growth-heading"><div><span class="growth-eyebrow">SAINT CLOTH</span><h3>\u8056\u8863\u7e3d\u89bd</h3></div></div>' + overview(p, 'growth');
  };
  XT.cloth = {
    name: '\u8056\u8863', order: 3,
    visible: function () { var p = P(); return !!p && (t4Open() || t3Open() || anyCloth(p)); },
    view: tabView,
    click: function (cmd, arg) { if (cmd === 'sub') { view.sub = arg; return; } var X = view.sub === 't3' ? T3 : view.sub === 't4' ? T4 : null; if (X) return X.click(cmd, arg); },
    inspect: function (id) { var X = subOf() === 't3' ? T3 : subOf() === 't4' ? T4 : null; return X && X.inspect ? X.inspect(id) : ''; }
  };
  W.LineageGrowthExtraTabs = XT;
  var openGrowth = function () { try { if (typeof W.closeNpcInteraction === 'function') W.closeNpcInteraction(); } catch (e) {} view.sub = t4Open() ? 't4' : t3Open() ? 't3' : 'ov'; try { W.LineageGrowthUI.open('cloth'); } catch (e) {} };

  
  var decorate = function () {
    try {
      var pn = document.getElementById('afk-cloth-panel'); if (!pn) return;
      var old = pn.querySelector('.ch-npc'); if (old) old.remove();
      var d = document.createElement('div'); d.className = 'ch-npc'; d.style.margin = '4px 0 10px';
      d.innerHTML = '<h3 style="margin:0 0 2px">\u8056\u8863\u5f37\u5316\u9032\u5ea6</h3>' + overview(P(), 'npc');
      var h3 = pn.querySelector('h3'); if (h3) h3.insertAdjacentElement('beforebegin', d); else pn.prepend(d);
      
      var dup = pn.querySelector(':scope > div[style*="font-size:12px"]'); if (dup) dup.style.display = 'none';
    } catch (e) { console.warn('[AFK-clothhub] \u81f3\u5e7b\u8005', e); }
  };
  var oSynth = A.renderSynth;
  if (typeof oSynth === 'function') A.renderSynth = function () { var r = oSynth.apply(this, arguments); decorate(); return r; };
  var sc0 = SC();
  if (sc0) ['craftShard', 'lightStar', 'craftBless', 'bless'].forEach(function (k) { var f = sc0[k]; if (typeof f === 'function') sc0[k] = function () { var r = f.apply(this, arguments); decorate(); return r; }; });

  
  var cp0 = CP();
  if (cp0 && typeof cp0.renderNpc === 'function') {
    var oNpc = cp0.renderNpc;
    cp0.renderNpc = function (actor) { var h = oNpc.apply(this, arguments); try { return '<div class="ax-h">\u8056\u8863\u5f37\u5316\u9032\u5ea6</div>' + overview(actor || P(), 'npc') + h; } catch (e) { return h; } };
  }
  document.addEventListener('click', function (e) { var b = e.target && e.target.closest && e.target.closest('[data-clothhub-open]'); if (b) { e.preventDefault(); openGrowth(); } }, true);

  W.AFK_CLOTH_HUB = { overview: overview, rows: function () { var p = P(); return p ? rows().map(function (r) { return clothRow(p, r); }) : []; }, open: openGrowth };
  try { console.log('[AFK-clothhub] \u5df2\u8f09\u5165\uff1a\u8056\u8863\u7cfb\u5217\u7e3d\u89bd'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-clothhub.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'relicprog', name: '\u907a\u7269\u8aaa\u660e\u6846\uff1a\u5f37\u5316\u9032\u5ea6', group: '\u904a\u6232\u4ecb\u9762', desc: '\u907a\u7269\u8aaa\u660e\u6846\u591a\u4e00\u584a\u300c\u5f37\u5316\u9032\u5ea6\u300d\uff1a\u5f37\u5316\u3001\u6607\u83ef\u3001\u8a5e\u7db4\u3001\u7b26\u6587\u5b54\u3001\u523b\u5370\u3001\u6b21\u5143\u5f37\u5316\u3001\u9b42\u6676\u5347\u7d1a\u5404\u5230\u54ea\u88e1\uff0c\u4e0b\u4e00\u6b65\u627e\u8ab0' });
  if (T && !T.enabled('relicprog')) return;
  var N = function (x) { return Number(x) || 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var NPC = {
    hama: '\u71c3\u67f3\u6751 \u54c8\u746a\u5927\u5e2b', epi: '\u9280\u9a0e\u58eb\u6751 \u827e\u5f7c\u8fea\u723e', rune: '\u71c3\u67f3\u6751 \u4f50\u723e\u9813', carve: '\u6b50\u745e\u6751 \u90aa\u8fea\u514b\u723e',
    dim: '\u5e2d\u7433\u795e\u6bbf \u6b21\u5143\u7684\u935b\u9020\u5e2b', raid: ''
  };
  var USTAGE = ['\u672a\u89e3\u653e', '\u5df2\u89e3\u653e +0', '+5', '+10', '\u6607\u83ef\u652f\u914d', '\u6607\u83ef\u652f\u914d +5'];
  var CARVE_SLOT = { armor: 1, helm: 1, gloves: 1, boots: 1, cloak: 1 };

  var kindOf = function (id, d) {
    var base = String(id).split('~')[0];
    if (d.wbRelic) return 'wb';
    if (/^dimr_/.test(base)) return 'dim';
    if (d.relic || d.relicBase || /^relic_/.test(base)) return 'relic';
    return '';
  };
  var parse = function (id) { try { var R = W.__afkRelicData; return R && R.parseId ? R.parseId(id) : null; } catch (e) { return null; } };
  var maxOf = function (d) { var cap = 15; try { cap = typeof enhanceCap === 'function' ? enhanceCap(d) : (d.type === 'acc' ? 5 : 15); } catch (e) { cap = d.type === 'acc' ? 5 : 15; } return cap <= 5 ? 10 : 15; };

  
  var rowsOf = function (it, d) {
    var k = kindOf(it.id, d); if (!k || !(d.type === 'wpn' || d.type === 'arm' || d.type === 'acc')) return null;
    var base = String(it.id).split('~')[0], bd = (typeof DB !== 'undefined' && DB.items[base]) || d, out = [];
    var isDim = k === 'dim' || !!it.dimV;
    if (k === 'wb') {
      var lv = Math.max(0, Math.min(5, Math.floor(N(it.wbLv))));
      out.push(['\u9b42\u6676\u5347\u7d1a', '+' + lv + '\uff0f5', lv >= 5, NPC.raid]);
    } else if (isDim) {
      var en = Math.max(0, Math.min(5, N(it.dimEn)));
      out.push(['\u6b21\u5143\u5f37\u5316', '+' + en + '\uff0f5', en >= 5, NPC.dim]);
      var p0 = parse(it.id);
      if (p0 && p0.fx) out.push(['\u7b2c\u4e8c\u8a5e\u7db4', USTAGE[p0.u2 || 0], (p0.u2 || 0) >= 5, NPC.dim]);
      if (p0 && p0.fx3) out.push(['\u7b2c\u4e09\u8a5e\u7db4', USTAGE[p0.u3 || 0], (p0.u3 || 0) >= 5, NPC.dim]);
      if (d.type === 'wpn' && it.dimLib) { var le = Math.max(0, Math.min(5, N(it.dimLibEn))); out.push(['\u6b21\u5143\u652f\u914d', '+' + le + '\uff0f5', le >= 5, NPC.dim]); }
    } else {
      var p = parse(it.id) || { n: 0, fx: null, asc: null, evo: null, fx3: null }, mx = maxOf(bd), n = Math.min(mx, N(p.n));
      out.push(['\u5f37\u5316', '+' + n + '\uff0f' + mx, n >= mx, NPC.hama]);
      if (n >= mx) {
        out.push(['\u6607\u83ef\u652f\u914d', p.asc == null ? '\u9084\u6c92\u6607\u83ef' : '+' + p.asc + '\uff0f5', p.asc != null && p.asc >= 5, NPC.hama]);
        if (p.asc === 5) out.push(['\u81f3\u9ad8\u7684\u652f\u914d', p.evo != null ? '\u5df2\u9032\u5316' : '\u9084\u6c92\u9032\u5316', p.evo != null, NPC.hama]);
      }
      var fxAt = d.type === 'acc' ? 5 : 10;
      out.push(['\u7b2c\u4e8c\u8a5e\u7db4', p.fx ? '\u6709\uff08\u53ef\u91cd\u6d17\uff09' : '\u5f37\u5316\u5230 +' + fxAt + ' \u6642\u53d6\u5f97', p.fx ? null : false, p.fx ? NPC.epi : NPC.hama]);
      if (p.fx3) out.push(['\u7b2c\u4e09\u8a5e\u7db4', '\u6709', null, '']);
    }
    
    try {
      var RN = W.__afkRunes, kd = RN && RN.kindOf ? RN.kindOf(d) : null, K = kd && RN.KINDS && RN.KINDS[kd];
      if (K) { var open = Array.isArray(it.sockets) ? it.sockets.length : (kd === 'weapon' ? (it.etch ? 1 : 0) + (it.etchD ? 1 : 0) : 0), fill = Array.isArray(it.sockets) ? it.sockets.filter(Boolean).length : 0;
        out.push(['\u7b26\u6587\u5b54', '\u958b ' + Math.min(open, K.max) + '\uff0f' + K.max + (open ? '\u30fb\u9472 ' + fill : ''), open >= K.max, NPC.rune]); }
    } catch (e) {}
    
    if ((d.type === 'wpn' && !d.isArrow || d.type === 'arm' && CARVE_SLOT[d.slot])) {
      var c = it.afkCarve;
      out.push(['\u523b\u5370', c && c.k ? (c.s ? '\u5370\u8a18 Lv' + c.s + '\uff0f5' + (N(c.p) > 0 ? '\u30fb' + Math.min(5, Math.floor(N(c.p))) + ' \u968e' : '') : '\u523b\u5370 Lv' + N(c.lv) + '\uff0f5') : '\u9084\u6c92\u523b', !!(c && c.s >= 5), NPC.carve]);
    }
    return out;
  };
  var block = function (it, d) {
    var rows = rowsOf(it, d); if (!rows || !rows.length) return '';
    var nx = rows.filter(function (r) { return r[2] === false && r[3]; })[0];
    var h = '<div class="afk-rp"><div class="afk-rp-h">\u5f37\u5316\u9032\u5ea6</div>';
    rows.forEach(function (r) {
      h += '<div class="afk-rp-r' + (r[2] ? ' ok' : '') + '"><span>' + esc(r[0]) + '</span><b>' + (r[2] ? '\u2713 ' : '') + esc(r[1]) + '</b><i>' + esc(r[3]) + '</i></div>';
    });
    h += '<div class="afk-rp-n">' + (nx ? '\u4e0b\u4e00\u6b65\uff1a' + esc(nx[0]) + ' \u2192 ' + esc(nx[3]) : '\u9019\u4ef6\u7684\u5f37\u5316\u90fd\u505a\u6eff\u4e86') + '</div></div>';
    return h;
  };
  var insert = function (html, it) {
    var d = it && it.id != null && typeof DB !== 'undefined' && DB.items[it.id];
    if (!d || it.id === '__afk_fx_peek' || html.indexOf('afk-rp') >= 0) return html;
    var b = block(it, d); if (!b) return html;
    var m = /<div class="afk-if-kind">[\s\S]*?<\/div>/.exec(html);
    
    if (!m && W.__afkInfoFix && !(T && T.enabled && !T.enabled('infofix'))) return html;
    return m ? html.slice(0, m.index + m[0].length) + b + html.slice(m.index + m[0].length) : b + html;
  };
  
  var mine = null;
  function hook() {
    var o = W.buildItemDescHTML; if (typeof o !== 'function' || o === mine) return;
    var f = function (it) { var r = o.apply(this, arguments); if (typeof r !== 'string') return r; try { return insert(r, it); } catch (e) { return r; } };
    for (var k in o) { try { if (/^__afk/.test(k)) f[k] = o[k]; } catch (e) {} }
    f.__afkRelicProg = true; mine = f;
    W.buildItemDescHTML = f;
    try { (0, eval)('buildItemDescHTML = window.buildItemDescHTML'); } catch (e) {}
  }
  hook();
  W.addEventListener('load', function () { setTimeout(hook, 0); setTimeout(hook, 2000); });
  var s = document.createElement('style'); s.id = 'afk-relicprog-style';
  s.textContent = '.afk-rp{margin:4px 0 6px;padding:4px 8px;border:1px solid #4b5563;background:#151a20;border-radius:3px;font-size:12px;line-height:1.55}'
    + '.afk-rp-h{color:#93c5fd;font-weight:700;margin-bottom:1px}'
    + '.afk-rp-r{display:grid;grid-template-columns:5.2em 1fr auto;gap:6px;align-items:baseline}'
    + '.afk-rp-r span{color:#cbd5e1}.afk-rp-r b{color:#fde68a;font-weight:600}.afk-rp-r i{font-style:normal;color:#8b9bb0;font-size:11px;text-align:right}'
    + '.afk-rp-r.ok b{color:#86efac}.afk-rp-n{margin-top:2px;color:#fcd34d}';
  (document.head || document.documentElement).appendChild(s);
  W.__afkRelicProg = { rows: function (it) { var d = it && DB.items[it.id]; return d ? rowsOf(it, d) : null; }, hook: hook };
})();

}catch(e){try{console.error("[pack] afk-relicprog.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'itemrule', name: '\u7269\u54c1\u8996\u7a97\u8a2d\u6c38\u9060\u8ca9\u8ce3\uff0f\u4fdd\u7559', group: '\u904a\u6232\u4ecb\u9762', def: true,
    desc: '\u9ede\u958b\u80cc\u5305\u7269\u54c1\uff0c\u53ef\u4ee5\u76f4\u63a5\u628a\u9019\u7a2e\u7269\u54c1\uff08\u540c\u540d\u5168\u90e8\uff09\u8a2d\u6210\u81ea\u52d5\u8ca9\u8ce3\u7684\u300c\u6c38\u9060\u8ca9\u8ce3\u300d\u6216\u300c\u6c38\u9060\u4fdd\u7559\u300d' });
  var on = function () { try { return !T || !T.enabled || T.enabled('itemrule'); } catch (e) { return true; } };
  if (typeof W.openModal !== 'function' || typeof W.getAutoSellRules !== 'function' || typeof DB === 'undefined') { console.warn('[AFK-itemrule] \u7f3a\u6838\u5fc3\u51fd\u5f0f\uff0c\u505c\u7528'); return; }

  var P = function () { return (typeof player !== 'undefined' && player && Array.isArray(player.inv)) ? player : null; };
  var say = function (h) { try { logSys(h); } catch (e) {} };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var rules = function () { try { return getAutoSellRules(); } catch (e) { return null; } };
  var ov = function (id) { var r = rules(); return (r && r.overrides && r.overrides[id]) || ''; };

  
  var noSellWhy = function (item) {
    var d = item && DB.items[item.id]; if (!d) return '\u627e\u4e0d\u5230\u7269\u54c1';
    if (d.wbRelic) return '\u4e16\u754c\u738b\u907a\u7269\u4e0d\u80fd\u8ca9\u8ce3';
    if (d.noSell || d.noJunk || (W.__afkUnsellable && W.__afkUnsellable(item))) return '\u4e0d\u80fd\u8ca9\u8ce3\u7684\u7269\u54c1';
    if (d.doll || d.slot === 'doll') return '\u5a03\u5a03\u4e0d\u80fd\u8ca9\u8ce3';
    return '';
  };
  
  var census = function (id) {
    var p = P(), n = 0, good = 0, lock = 0;
    if (p) p.inv.forEach(function (i) {
      if (!i || i.id !== id) return;
      var c = Number(i.cnt) || 1; n += c;
      if (i.lock) { lock += c; return; }
      if ((Number(i.en) || 0) > 0 || i.bless || i.anc || i.attr || i.seteff) good += c;
    });
    return { n: n, good: good, lock: lock };
  };

  var persist = function () {
    var p = P(); if (!p) return;
    try { if (p.autoSellGlobal && typeof _saveGlobalAutoSellSettings === 'function') _saveGlobalAutoSellSettings(true); } catch (e) {}
    try { if (typeof applyAutoSellRules === 'function') applyAutoSellRules(); } catch (e) {}
    try { if (typeof _renderAutoSellBtn === 'function') _renderAutoSellBtn(); } catch (e) {}
    try { saveGame(); } catch (e) {}
    try { renderTabs(); } catch (e) {}
  };
  
  var clearJunkOf = function (id) {
    var p = P(); if (!p) return 0; var n = 0;
    if (p.junkPrefs) Object.keys(p.junkPrefs).forEach(function (k) { if (k.split('|')[0] === id) { delete p.junkPrefs[k]; n++; } });
    p.inv.forEach(function (i) { if (i && i.id === id && (i.junk || i._ruleJunk)) { i.junk = false; i._ruleJunk = false; delete i.junkSince; delete i._autoSellQty; n++; } });
    return n;
  };

  var setRule = function (id, v) {
    var p = P(), r = rules(); if (!p || !r || !DB.items[id]) return false;
    if (typeof _asBackup !== 'undefined' && _asBackup) { say('<span class="text-amber-300">\u81ea\u52d5\u8ca9\u8ce3\u898f\u5247\u8996\u7a97\u9084\u958b\u8457\uff0c\u8acb\u5148\u5132\u5b58\u6216\u95dc\u6389\u518d\u8a2d\u5b9a\u3002</span>'); return false; }
    if (!r.overrides) r.overrides = {};
    var name = esc(DB.items[id].n || id);
    if (!v) { delete r.overrides[id]; say('<span class="text-slate-300">\u5df2\u53d6\u6d88\u300c' + name + '\u300d\u7684\u81ea\u52d5\u8ca9\u8ce3\u4f8b\u5916\uff0c\u6539\u56de\u7167\u4e00\u822c\u898f\u5247\u3002</span>'); }
    else if (v === 'keep') { r.overrides[id] = 'keep'; clearJunkOf(id); say('<span class="text-emerald-300">\u300c' + name + '\u300d\u8a2d\u6210<b>\u6c38\u9060\u4fdd\u7559</b>\uff1a\u540c\u540d\u7684\u90fd\u4e0d\u6703\u88ab\u81ea\u52d5\u8ce3\u51fa\uff0c\u539f\u672c\u7684\u5ee2\u54c1\u6a19\u8a18\u4e5f\u53d6\u6d88\u4e86\u3002</span>'); }
    else { r.overrides[id] = 'sell'; say('<span class="text-amber-300">\u300c' + name + '\u300d\u8a2d\u6210<b>\u6c38\u9060\u8ca9\u8ce3</b>\uff1a\u540c\u540d\u7684\uff08\u4e0d\u8ad6\u5f37\u5316\u503c\u3001\u8a5e\u7db4\uff09\u90fd\u6703\u5728 ' + (Number(r.delaySec) || 60) + ' \u79d2\u5f8c\u81ea\u52d5\u8ce3\u51fa\uff0c\u4e0a\u9396\u7684\u4e0d\u8ce3\u3002</span>'); }
    persist();
    return true;
  };
  W.__afkItemRule = { set: setRule, get: ov, noSellWhy: noSellWhy, census: census };

  
  var BTN = 'flex:1;padding:7px 4px;border-radius:6px;font-weight:bold;font-size:14px;border:1px solid ';
  var draw = function (box, item) {
    var id = item.id, cur = ov(id), why = noSellWhy(item), p = P(), r = rules();
    var sellOn = cur === 'sell', keepOn = cur === 'keep';
    var h = '<div style="font-size:13px;color:#cbd5e1;margin-bottom:4px">\u81ea\u52d5\u8ca9\u8ce3\uff08\u540c\u540d\u5168\u90e8\uff09\uff1a'
      + (sellOn ? '<b style="color:#fca5a5">\u6c38\u9060\u8ca9\u8ce3</b>' : keepOn ? '<b style="color:#86efac">\u6c38\u9060\u4fdd\u7559</b>' : '<span style="color:#94a3b8">\u7167\u4e00\u822c\u898f\u5247</span>') + '</div>'
      + '<div style="display:flex;gap:6px">'
      + '<button type="button" data-ir="sell"' + (why && !sellOn ? ' disabled title="' + esc(why) + '"' : '') + ' style="' + BTN + (sellOn ? '#f87171;background:#7f1d1d;color:#fee2e2' : '#9a3412;background:#431407;color:#fed7aa') + (why && !sellOn ? ';opacity:.45;cursor:not-allowed' : '') + '">' + (sellOn ? '\u2713 \u6c38\u9060\u8ca9\u8ce3\uff08\u9ede\u53d6\u6d88\uff09' : '\u6c38\u9060\u8ca9\u8ce3') + '</button>'
      + '<button type="button" data-ir="keep" style="' + BTN + (keepOn ? '#4ade80;background:#14532d;color:#dcfce7' : '#166534;background:#052e16;color:#bbf7d0') + '">' + (keepOn ? '\u2713 \u6c38\u9060\u4fdd\u7559\uff08\u9ede\u53d6\u6d88\uff09' : '\u6c38\u9060\u4fdd\u7559') + '</button>'
      + '</div>';
    if (why && !sellOn) h += '<div style="font-size:12px;color:#94a3b8;margin-top:3px">' + esc(why) + '\u3002</div>';
    if (p && p.autoSellOn === false && sellOn) h += '<div style="font-size:12px;color:#fbbf24;margin-top:3px">\u81ea\u52d5\u8ca9\u8ce3\u76ee\u524d\u95dc\u8457\uff0c\u8981\u6253\u958b\u624d\u6703\u81ea\u52d5\u8ce3\u3002<button type="button" data-ir="open" style="text-decoration:underline;color:#fde68a">\u81ea\u52d5\u8ca9\u8ce3\u898f\u5247</button></div>';
    box.innerHTML = h;
    box._armed = 0;
    
    box.querySelectorAll('[data-ir=sell],[data-ir=keep]').forEach(function (b) {
      var k = b.getAttribute('data-ir'), sel = (k === 'sell' && sellOn) || (k === 'keep' && keepOn);
      var bg = k === 'sell' ? (sel ? '#7f1d1d' : '#431407') : (sel ? '#14532d' : '#052e16'), bd = k === 'sell' ? (sel ? '#f87171' : '#9a3412') : (sel ? '#4ade80' : '#166534');
      b.style.setProperty('background', bg, 'important'); b.style.setProperty('border-color', bd, 'important'); b.style.setProperty('color', k === 'sell' ? '#fee2e2' : '#dcfce7', 'important');
    });
  };
  var confirmSell = function (btn, item) {
    var c = census(item.id), r = rules(), sec = (r && Number(r.delaySec)) || 60;
    var dd = DB.items[item.id] || {}, kind = dd.relic ? '\u907a\u7269' : dd.legend ? '\u50b3\u8aaa\u88dd\u5099' : item.bnd ? '\u7d81\u5b9a\u7269\u54c1' : '';
    var t = (kind ? '\u9019\u662f' + kind + '\uff01' : '') + '\u518d\u6309\u4e00\u6b21\u78ba\u8a8d\uff1a\u80cc\u5305 ' + c.n + ' \u500b' + (c.good ? '\uff08\u5176\u4e2d ' + c.good + ' \u500b\u6709\u5f37\u5316\uff0f\u795d\u798f\uff0f\u5c6c\u6027\uff0f\u9060\u53e4\uff0f\u5957\u88dd\uff0c\u4e5f\u6703\u8ce3\uff09' : '') + (c.lock ? '\uff0c\u4e0a\u9396 ' + c.lock + ' \u500b\u4e0d\u8ce3' : '') + '\uff0c' + sec + ' \u79d2\u5f8c\u8ce3\u51fa';
    btn.textContent = t; btn.style.fontSize = '12px'; btn.style.setProperty('background', '#b91c1c', 'important'); btn.style.setProperty('color', '#fff', 'important');
  };

  var install = function () {
    var o = W.openModal; if (o.__afkItemRule) return;
    var f = function (item, isEq) {
      var res = o.apply(this, arguments);
      try {
        if (!on() || isEq || !item || !DB.items[item.id] || DB.items[item.id].xv) return res;
        var p = P(); if (!p || !p.inv.some(function (x) { return x && x.uid === item.uid; })) return res;
        var act = document.getElementById('modal-actions'); if (!act || act.querySelector('#afk-itemrule')) return res;
        var box = document.createElement('div'); box.id = 'afk-itemrule'; box.className = 'col-span-2 w-full mt-2';
        box.style.cssText = 'border:1px solid #475569;border-radius:8px;padding:6px 8px;background:#0f172acc';
        act.appendChild(box); draw(box, item);
        box.addEventListener('click', function (ev) {
          var b = ev.target.closest('[data-ir]'); if (!b || b.disabled) return;
          ev.stopPropagation();
          var k = b.getAttribute('data-ir'), cur = ov(item.id);
          if (k === 'open') { try { closeModal(); } catch (e) {} try { openAutoSellRules(); } catch (e) {} return; }
          if (k === 'keep') { setRule(item.id, cur === 'keep' ? '' : 'keep'); }
          else if (cur === 'sell') setRule(item.id, '');
          else if (box._armed && Date.now() - box._armed < 6000) setRule(item.id, 'sell');
          else { box._armed = Date.now(); confirmSell(b, item); return; }
          draw(box, item);
          
          try { var dsc = document.getElementById('modal-item-desc'), tg = dsc && dsc.querySelector('[data-afk-ir]'), v2 = ov(item.id);
            if (tg && !v2) tg.remove(); else if (tg) tg.innerHTML = TAGS[v2]; else if (dsc && v2) dsc.insertAdjacentHTML('afterbegin', '<div data-afk-ir style="margin-bottom:2px">' + TAGS[v2] + '</div>'); } catch (e) {}
          
          try { var cb = act.querySelector('input[type=checkbox][onchange^="toggleJunk"]'), it = P().inv.find(function (x) { return x.uid === item.uid; }); if (cb && it) cb.checked = !!(it.junk && !it.lock); } catch (e) {}
        });
      } catch (e) { console.warn('[AFK-itemrule] modal', e); }
      return res;
    };
    Object.keys(o).forEach(function (k) { if (!(k in f)) f[k] = o[k]; });
    f.__afkItemRule = true; W.openModal = f;
  };
  install();

  
  var keepClear = function () {
    var p = P(), r = rules(); if (!p || !r || !r.overrides || !on()) return;
    p.inv.forEach(function (i) { if (i && i.junk && r.overrides[i.id] === 'keep') { i.junk = false; i._ruleJunk = false; delete i.junkSince; delete i._autoSellQty; } });
  };
  if (typeof W.autoSellJunk === 'function') {
    var oASJ = W.autoSellJunk;
    W.autoSellJunk = function () { try { keepClear(); } catch (e) {} return oASJ.apply(this, arguments); };
  }
  if (typeof W.toggleJunk === 'function') {
    var oTJ = W.toggleJunk;
    W.toggleJunk = function (uid) {
      try {
        var p = P(), it = p && p.inv.find(function (x) { return x && x.uid === uid; });
        if (on() && it && !it.junk && ov(it.id) === 'keep') {
          say('<span class="text-emerald-300">\u300c' + esc(DB.items[it.id].n || it.id) + '\u300d\u8a2d\u4e86\u6c38\u9060\u4fdd\u7559\uff0c\u4e0d\u80fd\u6a19\u6210\u5ee2\u54c1\uff08\u8981\u8ce3\u8acb\u5148\u53d6\u6d88\u6c38\u9060\u4fdd\u7559\uff09\u3002</span>');
          var cb = document.querySelector('#modal-actions input[type=checkbox][onchange^="toggleJunk"]'); if (cb) cb.checked = false;
          return;
        }
      } catch (e) {}
      return oTJ.apply(this, arguments);
    };
  }

  
  var TAGS = { sell: '<span style="color:#fca5a5;border:1px solid #f87171;border-radius:4px;padding:0 5px;font-size:12px;font-weight:bold">\u6c38\u9060\u8ca9\u8ce3</span>',
    keep: '<span style="color:#86efac;border:1px solid #4ade80;border-radius:4px;padding:0 5px;font-size:12px;font-weight:bold">\u6c38\u9060\u4fdd\u7559</span>' };
  var tagHook = function () {
    var o = W.buildItemDescHTML; if (typeof o !== 'function' || o.__afkItemRuleTag) return;
    var f = function (item) {
      var s = o.apply(this, arguments);
      try { var v = on() && item && item.id && ov(item.id); if (v && TAGS[v] && typeof s === 'string' && s.indexOf('data-afk-ir') < 0) s = '<div data-afk-ir style="margin-bottom:2px">' + TAGS[v] + '</div>' + s; } catch (e) {}
      return s;
    };
    Object.keys(o).forEach(function (k) { if (!(k in f)) f[k] = o[k]; });
    f.__afkItemRuleTag = true; W.buildItemDescHTML = f; try { (0, eval)('buildItemDescHTML = window.buildItemDescHTML'); } catch (e) {}
  };
  tagHook();
  try { W.addEventListener('load', function () { setTimeout(function () { tagHook(); install(); }, 4500); }); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-itemrule.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, ID = 'noviceguide';
  if (T && T.register) T.register({ id: ID, name: '\u65b0\u624b\u6307\u5f15\uff08\u4e0b\u4e00\u6b65\uff0b\u5730\u5716\u7b49\u7d1a\uff09', group: '\u8cc7\u8a0a\u986f\u793a',
    desc: 'Lv60 \u4ee5\u4e0b\u6216\u9084\u6c92\u8f49\u751f\u6642\uff0c\u5192\u96aa\u9801\u986f\u793a\u300c\ud83d\udccd \u4e0b\u4e00\u6b65\u300d\uff08\u4efb\u52d9\u3001\u4e00\u8f49\u4e4b\u8def\u3001\u85e5\u6c34\uff09\uff1b\u5730\u5716\u9078\u55ae\u6a19\u51fa\u602a\u7269\u5e73\u5747\u7b49\u7d1a\uff0c\u592a\u96e3\u7684\u5716\u52a0 \u26a0' });
  var on = function () { return !T || !T.enabled || T.enabled(ID); };
  var LV_MAX = 60, HARD = 10;
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (v) { v = Number(v); return isFinite(v) ? v : 0; };
  var curMap = function () { try { return mapState.current; } catch (e) { return ''; } };

  
  var avgCache = {}, maxCache = {};
  var mapMax = function (v) {   
    if (v in maxCache) return maxCache[v];
    var r = 0;
    try { (DB.maps[v] || []).forEach(function (id) { var m = DB.mobs[id]; if (m && typeof m.lv === 'number' && !m.boss && !m.noAttack && !m.afkWe && m.lv > r) r = m.lv; }); } catch (e) {}
    return (maxCache[v] = r);
  };
  var mapAvg = function (v) {
    if (v in avgCache) return avgCache[v];
    var r = 0;
    try {
      var L = DB.maps[v];
      if (Array.isArray(L) && !/^town_/.test(v)) {
        var lv = L.map(function (id) { return DB.mobs[id]; }).filter(function (m) { return m && typeof m.lv === 'number' && !m.boss && !m.noAttack && !m.afkWe; }).map(function (m) { return m.lv; });
        if (lv.length) r = Math.round(lv.reduce(function (a, b) { return a + b; }, 0) / lv.length);
      }
    } catch (e) {}
    return (avgCache[v] = r);
  };
  var tooHard = function (p, a) { return p && a && N(p.lv) < LV_MAX && a - N(p.lv) >= HARD; };

  var labelOptions = function () {
    var sel = document.getElementById('map-select'); if (!sel) return;
    var p = P(), show = on();
    for (var i = 0; i < sel.options.length; i++) {
      var o = sel.options[i], a = show ? mapAvg(o.value) : 0;
      if (!a) { if (o.hasAttribute('label')) o.removeAttribute('label'); continue; }
      var t = (tooHard(p, a) ? '\u26a0 ' : '') + o.textContent.trim() + ' · Lv' + a;
      if (o.label !== t) o.label = t;
    }
  };
  if (typeof W.populateMapSelect === 'function' && !W.populateMapSelect.__afkNov) {
    var oPop = W.populateMapSelect;
    W.populateMapSelect = function () { var r = oPop.apply(this, arguments); try { labelOptions(); } catch (e) {} return r; };
    W.populateMapSelect.__afkNov = true;
    try { (0, eval)('populateMapSelect = window.populateMapSelect'); } catch (e) {}
  }

  
  var regionOf = function (v) { try { return mapRegionOf(v); } catch (e) { return ''; } };
  var suggestMap = function (p) {
    if (typeof MAP_REGIONS === 'undefined' || typeof regionMapList !== 'function') return null;
    
    var lim = Math.max(3, N(p.lv) - 8), here = regionOf(curMap()), best = null;
    MAP_REGIONS.forEach(function (reg) {
      var list; try { list = regionMapList(reg.key); } catch (e) { return; }
      (list || []).forEach(function (m) {
        if (!m || !m.v || /^town_/.test(m.v) || (m.classicHide && p.classicMode)) return;
        try { if (typeof mapOptDisabled === 'function' && mapOptDisabled(m)) return; } catch (e) { return; }
        var a = mapAvg(m.v); if (!a || a > lim || mapMax(m.v) > N(p.lv) + 8) return;
        var score = a * 10 + (reg.key === here ? 5 : 0);
        if (!best || score > best.score) best = { v: m.v, t: m.t || m.v, a: a, score: score, reg: reg.label };
      });
    });
    return best;
  };

  
  var findNpc = function (giver) {
    if (!giver) return null;
    var name = String(giver).split(/\s+/).pop(), hit = null;
    try {
      Object.keys(DB.towns || {}).forEach(function (t) {
        if (hit) return;
        (DB.towns[t].npcs || []).forEach(function (n) { if (!hit && n && n.n === name) hit = { id: n.id, town: t }; });
      });
    } catch (e) {}
    return hit;
  };
  
  var mapIdOf = function (txt) {
    if (!txt || typeof MAP_REGIONS === 'undefined') return null;
    var names = String(txt).split(/[\u3001\uff0c,\uff1b;\uff08\uff09()]/).map(function (x) { return x.trim(); }).filter(Boolean), hit = null;
    names.some(function (nm) {
      MAP_REGIONS.some(function (reg) {
        var list; try { list = regionMapList(reg.key); } catch (e) { list = reg.maps || []; }
        return (list || []).some(function (m) {
          if (!m || m.t !== nm || /^town_/.test(m.v)) return false;
          try { if (typeof mapOptDisabled === 'function' && mapOptDisabled(m)) return false; } catch (e) { return false; }
          hit = m.v; return true;
        });
      });
      return !!hit;
    });
    return hit;
  };
  
  var leftOf = function (c) {
    var pr = c.prog || [], per = c.per || [];
    if (per.length && per.length === pr.length) return per.filter(function (x, i) { return pr[i] && N(pr[i].h) < N(pr[i].need); });
    return null;
  };
  var targetOf = function (p, c) {
    if (c.s === 'active') {
      var lf = leftOf(c);
      var m = mapIdOf(lf ? lf.map(function (x) { return x.map; }).filter(Boolean).join('\u3001') : c.map || ((c.per || []).map(function (x) { return x.map; }).filter(Boolean)[0]));
      if (m) return { id: '', town: m };
      if (c.kind === 'nov') return null;   
    }
    if (c.kind === 'nov') return { id: 'npc_afk_novice', town: 'town_talking' };
    var g = findNpc(c.giver);
    if (g) return g;
    return p.classicMode ? null : { id: 'npc_afk_storyteller', town: 'town_sherine' };
  };
  var goTo = function (v, npc) {
    var p = P(); if (!p) return;
    if (p.dead) { try { if (typeof revive === 'function') revive(); } catch (e) {} if (p.dead) return; }   
    try {
      if (curMap() !== v) {
        if (typeof setMapSelectors === 'function') setMapSelectors(v);
        var sel = document.getElementById('map-select'); if (sel) sel.value = v;
        if (typeof changeMap === 'function') changeMap();
      }
      if (npc && curMap() === v && typeof interactNPC === 'function') setTimeout(function () { try { interactNPC(npc, v); } catch (e) {} }, 50);
    } catch (e) { console.warn('[AFK-novice-guide]', e); }
  };

  
  var CSS = '#afk-nov{margin:6px 10px 0;padding:6px 10px;border:1px solid #b08a4a;border-radius:8px;background:rgba(60,42,18,.55);color:#f4e3bf;font-size:13px;line-height:1.5}'
    + '#afk-nov .nv-r{display:flex;align-items:center;gap:8px}#afk-nov .nv-t{flex:1;min-width:0}'
    + '#afk-nov b{color:#ffd88a}#afk-nov .nv-w{color:#fca5a5}'
    + '#afk-nov button{flex:none;padding:2px 10px;border:1px solid #e0ad62;border-radius:6px;background:linear-gradient(180deg,#8a5f32,#4a3220);color:#fff4d6;font-weight:700;font-size:12px;cursor:pointer}'
    + '#afk-nov .nv-x{background:none;border:none;color:#a8936c;padding:0 2px;font-size:14px}';
  var hidden = false, lastKey = '';
  var stepText = function (p, c) {
    var w = c.kind === 'nov' ? '\u8aaa\u8a71\u4e4b\u5cf6 \u65b0\u624b\u6307\u5c0e\u54e1 \u8389\u5a1c' : (c.giver || '');
    if (c.s === 'ready') return '\u2705 \u4ea4\u4efb\u52d9\u300c<b>' + esc(c.title) + '</b>\u300d\uff1a' + esc(w);
    if (c.s === 'active' && leftOf(c)) {
      var lf = leftOf(c);
      return '\ud83d\udccd \u9032\u884c\u4e2d\u300c<b>' + esc(c.title) + '</b>\u300d\u9084\u7f3a\uff1a' + lf.map(function (x) { return esc(x.n) + (x.map ? '\uff08' + esc(x.map) + '\uff09' : ''); }).join('\u3001');
    }
    if (c.s === 'active') { var m = c.map || ((c.per || []).map(function (x) { return x.map; }).filter(Boolean)[0]) || ''; var pg = (c.prog || []).filter(function (x) { return x && x.need; }).map(function (x) { return Math.min(N(x.h), N(x.need)) + '/' + x.need; }).join('\u3001'); return '\ud83d\udccd \u9032\u884c\u4e2d\u300c<b>' + esc(c.title) + '</b>\u300d' + (pg ? ' ' + pg : '') + (m ? '\uff1a' + esc(m) : ''); }
    if (c.s === 'new') return '\ud83d\udccd \u63a5\u4efb\u52d9\u300c<b>' + esc(c.title) + '</b>\u300d\uff1a' + esc(w);
    return '\ud83d\udccd Lv' + c.lv + ' \u53ef\u4ee5\u63a5\u300c<b>' + esc(c.title) + '</b>\u300d\uff08' + esc(w) + '\uff09';
  };
  
  var TS = ['afk_ts_contempt_earth', 'afk_ts_contempt_water', 'afk_ts_contempt_wind', 'afk_ts_contempt_fire', 'afk_ts_dark_stardust', 'afk_ts_dream_dust'];
  var tipKey = function () { try { return 'afk_novtip_sw_' + (typeof currentSlot !== 'undefined' ? currentSlot : ''); } catch (e) { return 'afk_novtip_sw_'; } };
  var rebirthStep = function (p) {
    if (p.classicMode || N(p.rebirth) > 0) return null;
    if (N(p.lv) >= 40 && N(p.lv) < 80 && !p.sherineWorld && !p.sherineMad && !p.sherineDream) {
      var off = false; try { off = localStorage.getItem(tipKey()) === '1'; } catch (e) {}
      if (!off) return { t: '\ud83d\ude4f Lv40 \u53ef\u4ee5\u958b\u300c\u5e2d\u7433\u7684\u4e16\u754c\u300d\uff1a\u7d93\u9a57\u3001\u91d1\u5e63 ×5\uff0c\u602a\u7269\u4e5f\u8b8a\u5f37\uff08\u5e2d\u7433\u795e\u6bbf \u5e2d\u7433\u7948\u79b1\uff09', go: 'town_sherine', npc: 'npc_sherine', tip: 1 };
    }
    if (N(p.lv) < 80) return null;
    if (!(p.sherineDream && p.sherineMad)) return { t: '\ud83c\udf19 Lv80 \u53ef\u4ee5\u958b\u300c\u5e2d\u7433\u5922\u57df\u93e1\u300d\uff08\u4e00\u8f49\u8981\u5728\u9019\u88e1\u6311\u6230\u5e2d\u7433\uff09\uff1a\u5e2d\u7433\u795e\u6bbf \u5e2d\u7433\u7948\u79b1', go: 'town_sherine', npc: 'npc_sherine' };
    if (N(p.lv) < 100) return null;
    if (!(p.afkFinal && !p.afkFinal.pending)) return { t: '\u26b0\ufe0f \u4e00\u8f49\uff1a\u6311\u6230\u6b7b\u4ea1\u5973\u795e \u5e2d\u7433\uff08\u52dd\u8ca0\u90fd\u7b97\uff09\uff1a\u5e2d\u7433\u795e\u6bbf', go: 'town_sherine', npc: 'npc_afk_goddess' };
    var mw = W.__afkMatWh, got = TS.filter(function (id) {
      if ((p.inv || []).some(function (i) { return i && i.id === id; })) return true;
      try { return !!(mw && mw.on && mw.on() && mw.wh(id) > 0); } catch (e) { return false; }
    }).length;
    if (got < TS.length) return { t: '\u26b0\ufe0f \u4e00\u8f49\uff1a\u6642\u7a7a\u6750\u6599 ' + got + '/' + TS.length + '\uff0c\u6642\u7a7a\u88c2\u75d5\u5165\u53e3\u300c\u6697\u5922\u661f\u8ff4\u300d\u982d\u76ee\u5fc5\u6389\u4e00\u7a2e', go: 'town_rift' };
    return { t: '\u26b0\ufe0f \u4e00\u8f49\uff1a\u689d\u4ef6\u90fd\u9f4a\u4e86\uff0c\u53bb\u6642\u7a7a\u88c2\u75d5\u5165\u53e3\u9032\u300c\u51a5\u738b\u57df\u300d', go: 'town_rift' };
  };

  var render = function () {
    var bv = document.getElementById('battle-view'); if (!bv || !bv.parentNode) return;
    var el = document.getElementById('afk-nov'), p = P();
    var want = p && on() && !hidden && (N(p.lv) < LV_MAX || N(p.rebirth) === 0);
    var html = '', step = null, sug = null;
    if (want) {
      try { step = (W.__afkQuestHub && W.__afkQuestHub.nextSteps(p) || [])[0] || null; } catch (e) { step = null; }
      var a = mapAvg(curMap());
      var easy = a && !/^town_/.test(curMap()) && N(p.lv) - a >= HARD && N(p.lv) < LV_MAX;
      if (tooHard(p, a) || easy) sug = suggestMap(p);
      if (easy && sug && sug.a - a < 5) sug = null;   
      if (step) {
        var tg = step.s === 'lv' ? null : targetOf(p, step);
        html += '<div class="nv-r"><span class="nv-t">' + stepText(p, step) + '</span>'
          + (tg ? '<button type="button" data-go="' + esc(tg.town) + '" data-npc="' + esc(tg.id) + '">\u524d\u5f80</button>' : '')
          + '<button type="button" class="nv-x" data-x="1" title="\u9019\u6b21\u5148\u4e0d\u986f\u793a\uff08\ud83c\udf9a\ufe0f \u4ecb\u9762\u53ef\u6574\u500b\u95dc\u6389\uff09">\u2715</button></div>';
      }
      var rb = null; try { rb = rebirthStep(p); } catch (e) {}
      if (rb) html += '<div class="nv-r"><span class="nv-t">' + esc(rb.t) + '</span><button type="button" data-go="' + esc(rb.go) + '" data-npc="' + esc(rb.npc || '') + '">\u524d\u5f80</button>'
        + (rb.tip ? '<button type="button" class="nv-x" data-tip="1" title="\u4e0d\u518d\u63d0\u9192">\u2715</button>' : '') + '</div>';
      var dh = deathsHere();
      if (dh >= 2 && !tooHard(p, a)) {
        var sg2 = suggestMap(p); if (sg2 && sg2.v === curMap()) sg2 = null;
        html += '<div class="nv-r"><span class="nv-t nv-w">\u26a0 10 \u5206\u9418\u5167\u5728\u9019\u88e1\u5012\u4e0b ' + dh + ' \u6b21' + (sg2 ? '\uff0c\u5efa\u8b70\u5148\u53bb <b>' + esc(sg2.reg) + ' ' + esc(sg2.t) + '</b>\uff08Lv' + sg2.a + '\uff09' : '\uff0c\u5148\u63db\u4f4e\u4e00\u9ede\u7684\u5716\u6216\u88dc\u88dd\u5099') + '</span>'
          + (sg2 ? '<button type="button" data-go="' + esc(sg2.v) + '">\u524d\u5f80</button>' : '') + '</div>';
      }
      if (tooHard(p, a)) {
        html += '<div class="nv-r"><span class="nv-t nv-w">\u26a0 \u9019\u88e1\u602a\u7269\u5e73\u5747 Lv' + a + (sug ? '\uff0c\u5efa\u8b70\u5148\u53bb <b>' + esc(sug.reg) + ' ' + esc(sug.t) + '</b>\uff08Lv' + sug.a + '\uff09' : '') + '</span>'
          + (sug ? '<button type="button" data-go="' + esc(sug.v) + '">\u524d\u5f80</button>' : '') + '</div>';
      }
      
      var potId = (p.config && p.config.setPot) || 'potion_heal', potN = 0, autoBuy = false;
      try { (p.inv || []).forEach(function (i) { if (i && i.id === potId) potN += N(i.cnt || 1); }); } catch (e) {}
      try { var cb = document.getElementById('set-auto-buy-pot'); autoBuy = cb ? cb.checked : !!(p.config && p.config.setAutoBuyPot); } catch (e) {}
      if (!autoBuy && potN < 30 && DB.items[potId]) {
        html += '<div class="nv-r"><span class="nv-t nv-w">\u26a0 ' + esc(DB.items[potId].n) + '\u5269 ' + potN + ' \u74f6\uff0c\u7528\u5b8c\u6703\u4e00\u76f4\u5012\u4e0b</span>'
          + '<button type="button" data-pot="1" title="\u6280\u80fd\u8a2d\u5b9a\u88e1\u7684\u300c\u85e5\u6c34\u4e0d\u8db3\u81ea\u52d5\u8cb7\u81f3100\u300d">\u81ea\u52d5\u88dc\u5230 100</button></div>';
      }
      if (easy && sug) {
        html += '<div class="nv-r"><span class="nv-t">\ud83d\udca1 \u9019\u88e1\u602a\u7269\u5e73\u5747 Lv' + a + '\uff0c\u53bb <b>' + esc(sug.reg) + ' ' + esc(sug.t) + '</b>\uff08Lv' + sug.a + '\uff09\u5347\u5f97\u66f4\u5feb</span>'
          + '<button type="button" data-go="' + esc(sug.v) + '">\u524d\u5f80</button></div>';
      }
    }
    if (!html) { if (el) el.remove(); lastKey = ''; return; }
    if (!document.getElementById('afk-nov-css')) { var st = document.createElement('style'); st.id = 'afk-nov-css'; st.textContent = CSS; document.head.appendChild(st); }
    if (!el) {
      el = document.createElement('div'); el.id = 'afk-nov';
      el.addEventListener('click', function (ev) {
        var b = ev.target.closest('button'); if (!b) return;
        if (b.dataset.x) { hidden = true; render(); return; }
        if (b.dataset.tip) { try { localStorage.setItem(tipKey(), '1'); } catch (e) {} render(); return; }
        if (b.dataset.pot) {
          try {
            var cb = document.getElementById('set-auto-buy-pot'); if (cb) { cb.checked = true; cb.dispatchEvent(new Event('change', { bubbles: true })); }
            var pp = P(); if (pp && pp.config) pp.config.setAutoBuyPot = true;
            if (typeof logSys === 'function') logSys('<span class="text-amber-300">\u5df2\u958b\u555f\u300c\u85e5\u6c34\u4e0d\u8db3\u81ea\u52d5\u8cb7\u81f3100\u300d\uff08\u6280\u80fd\u8a2d\u5b9a\u53ef\u4ee5\u95dc\uff09\u3002</span>');
            if (typeof saveGame === 'function') saveGame();
          } catch (e) {}
          render(); return;
        }
        if (b.dataset.go) goTo(b.dataset.go, b.dataset.npc || null);
        setTimeout(render, 300);
      });
    }
    if (el.parentNode !== bv.parentNode || el.nextSibling !== bv) bv.parentNode.insertBefore(el, bv);
    if (html !== lastKey) { el.innerHTML = html; lastKey = html; }
  };

  
  
  var seenUid = { p: null, set: null };
  var autoEquip = function (p) {
    var inv = p.inv || [], cur = {};
    inv.forEach(function (i) { if (i && i.uid != null && (i.id === 'afk_scarab' || /^afk_qw(40|60)_/.test(i.id))) cur[i.uid] = i; });
    if (seenUid.p !== p) { seenUid.p = p; seenUid.set = cur; return; }
    var fresh = Object.keys(cur).filter(function (u) { return !seenUid.set[u]; });
    seenUid.set = cur;
    fresh.forEach(function (u) {
      var it = cur[u], d = DB.items[it.id]; if (!d || typeof equipItem !== 'function') return;
      var eq = p.eq || {}, ok = false;
      if (it.id === 'afk_scarab') ok = !eq.holy;
      else { var w = eq.wpn, cap = /^afk_qw60_/.test(it.id) ? 60 : 40; ok = N(p.lv) <= cap && (!w || (!/^afk_qw60_/.test(w.id) && N(w.en) < 7)); }
      if (!ok) return;
      try { equipItem(it); } catch (e) {}   
    });
  };

  
  var deaths = [], wasDead = false;
  var trackDeath = function (p) {
    var d = !!(p.dead || N(p.hp) <= 0);
    if (d && !wasDead) deaths.push({ t: Date.now(), m: curMap() });
    wasDead = d;
    var now = Date.now(); deaths = deaths.filter(function (x) { return now - x.t < 600000; });
  };
  var deathsHere = function () { var m = curMap(); return deaths.filter(function (x) { return x.m === m; }).length; };

  
  var lastP = null;
  setInterval(function () {
    try {
      var p = P();
      if (p !== lastP) { lastP = p; hidden = false; deaths = []; wasDead = false; }
      if (p) trackDeath(p);
      if (typeof state !== 'undefined' && state && state.ff) return;
      if (p && on() && N(p.lv) < LV_MAX) autoEquip(p);
      render(); labelOptions();
    } catch (e) {}
  }, 2000);

  
  if (typeof W.updateCreateUI === 'function' && !W.updateCreateUI.__afkNov) {
    var oUp = W.updateCreateUI;
    W.updateCreateUI = function () {
      var r = oUp.apply(this, arguments);
      try {
        var hint = document.getElementById('creation-name-hint'), pts = document.getElementById('creation-pts');
        var left = pts ? parseInt(pts.innerText, 10) : 0;
        if (pts) pts.title = '\u5269\u9918\u80fd\u529b\u9ede\u6578';
        if (hint && !hint.textContent && left > 0) hint.textContent = '\u9084\u6709 ' + left + ' \u9ede\u80fd\u529b\u503c\u6c92\u5206\u914d\uff08\u6bcf\u9805\u6700\u9ad8 20\uff09';
      } catch (e) {}
      return r;
    };
    W.updateCreateUI.__afkNov = true;
    try { (0, eval)('updateCreateUI = window.updateCreateUI'); } catch (e) {}
  }

  W.__afkNoviceGuide = { render: render, mapAvg: mapAvg, suggestMap: suggestMap, labelOptions: labelOptions };
  console.log('[AFK-novice-guide] \u5df2\u555f\u7528\uff1a\u65b0\u624b\u4e0b\u4e00\u6b65\uff0b\u5730\u5716\u7b49\u7d1a');
})();

}catch(e){try{console.error("[pack] afk-novice-guide.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, BAN = { '\u65c5\u4eba': 1 };
  var clean = function (v) { return typeof W.cleanRoleName === 'function' ? W.cleanRoleName(String(v || '')) : String(v || '').replace(/[<>&"']/g, '').trim(); };
  var bad = function (n) { n = clean(n).replace(/\s+/g, ''); return !n || !!BAN[n]; };
  var why = function (raw) { var n = clean(raw); if (!n) return '\u8acb\u8f38\u5165\u89d2\u8272\u540d\u7a31'; if (n.length > 12) return '\u89d2\u8272\u540d\u7a31\u6700\u591a 12 \u500b\u5b57'; if (bad(n)) return '\u4e0d\u80fd\u4f7f\u7528\u300c\u65c5\u4eba\u300d\u7576\u89d2\u8272\u540d\u7a31'; return ''; };

  
  var r0 = W.readCreationName;
  if (typeof r0 === 'function') W.readCreationName = function () {
    var out = r0.apply(this, arguments), input = document.getElementById('creation-name');
    if (out && bad(out)) { var m = '\u4e0d\u80fd\u4f7f\u7528\u300c\u65c5\u4eba\u300d\u7576\u89d2\u8272\u540d\u7a31'; if (input) input.setCustomValidity(m); var h = document.getElementById('creation-name-hint'); if (h) h.textContent = m; return ''; }
    return out;
  };
  
  var c0 = W.confirmEditName;
  if (typeof c0 === 'function') W.confirmEditName = function () {
    var input = document.getElementById('name-edit-input');
    if (input && bad(input.value) && clean(input.value)) { input.setCustomValidity('\u4e0d\u80fd\u4f7f\u7528\u300c\u65c5\u4eba\u300d\u7576\u89d2\u8272\u540d\u7a31'); input.reportValidity(); return false; }
    return c0.apply(this, arguments);
  };

  
  var box = null;
  var P = function () { try { return (typeof player !== 'undefined' && player && player.cls) ? player : null; } catch (e) { return null; } };
  var inGame = function () { var g = document.getElementById('game-screen'); return !!(g && !g.classList.contains('hidden')); };
  function open() {
    if (box) return;
    box = document.createElement('div');
    box.id = 'afk-namegate';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(6,4,10,.82);display:flex;align-items:center;justify-content:center;padding:16px';
    box.innerHTML = '<form style="background:#1c1824;border:1px solid #6b5a3a;border-radius:10px;padding:18px 20px;width:min(360px,100%);color:#e8e2d4;box-shadow:0 10px 40px rgba(0,0,0,.6)">'
      + '<div style="font-size:17px;font-weight:700;color:#fcd34d;margin-bottom:6px">\u8acb\u70ba\u89d2\u8272\u53d6\u540d</div>'
      + '<div style="font-size:13px;color:#a8a0b4;margin-bottom:12px">\u6392\u884c\u3001\u65c5\u4eba\u983b\u9053\u3001\u5bc4\u8ce3\u6524\u90fd\u6703\u986f\u793a\u9019\u500b\u540d\u5b57\u3002\u6700\u591a 12 \u500b\u5b57\uff0c\u4e0d\u80fd\u4f7f\u7528\u300c\u65c5\u4eba\u300d\u3002</div>'
      + '<input id="afk-namegate-in" maxlength="12" autocomplete="off" style="width:100%;box-sizing:border-box;padding:8px 10px;font-size:15px;background:#2c2836;color:#fff;border:1px solid #6b5a3a;border-radius:6px">'
      + '<div id="afk-namegate-msg" aria-live="polite" style="min-height:18px;font-size:12.5px;color:#fca5a5;margin-top:6px"></div>'
      + '<button type="submit" style="margin-top:8px;width:100%;padding:8px;font-size:15px;font-weight:700;background:#7c5a1e;color:#fff;border:0;border-radius:6px;cursor:pointer">\u78ba\u5b9a</button></form>';
    document.body.appendChild(box);
    var inp = box.querySelector('input'), msg = box.querySelector('#afk-namegate-msg');
    var cur = P(); if (cur && cur.name && !bad(cur.name)) inp.value = cur.name;
    inp.oninput = function () { msg.textContent = ''; };
    box.querySelector('form').onsubmit = function (e) {
      e.preventDefault();
      var p = P(), m = why(inp.value); if (m) { msg.textContent = m; inp.focus(); return; }
      if (!p) return;
      p.name = clean(inp.value);
      try { if (typeof W.updateUI === 'function') W.updateUI(); } catch (x) {}
      try { if (typeof W.saveGame === 'function') W.saveGame(); } catch (x) {}
      close();
    };
    setTimeout(function () { try { inp.focus(); } catch (x) {} }, 50);
  }
  function close() { if (box) { box.remove(); box = null; } }
  function check() {
    var p = P();
    if (p && inGame() && bad(p.name)) open();
    else if (box && (!p || !inGame() || !bad(p.name))) close();
  }
  setInterval(check, 1500);
  W.__afkNameGate = { bad: bad, check: check };
})();

}catch(e){try{console.error("[pack] afk-namegate.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var depth = 0, buf = null, blocked = null;
  var DROP = /\u6389|\u7372\u5f97|\u5f97\u5230|\u7559\u4e0b|\u62ff\u5230|\u64bf\u5230|\u7d66\u4f60/;
  var rebind = function (n) { try { (0, eval)(n + ' = window.' + n); } catch (e) {} };
  var wrapLog = function () {
    var o = W.logSys; if (typeof o !== 'function' || o.__dlg) return;
    var f = function () { if (depth > 0 && buf) { buf.push([this, arguments, o]); return; } return o.apply(this, arguments); };
    f.__dlg = 1; Object.keys(o).forEach(function (k) { if (!(k in f)) f[k] = o[k]; }); W.logSys = f; rebind('logSys');
  };
  var wrapGain = function () {
    var o = W.gainItem; if (typeof o !== 'function' || o.__dlg) return;
    var f = function (id) {
      var r = o.apply(this, arguments);
      try { if (depth > 0 && blocked && !r && typeof id === 'string' && DB.items[id] && DB.items[id].n) blocked[DB.items[id].n] = 1; } catch (e) {}
      return r;
    };
    f.__dlg = 1; Object.keys(o).forEach(function (k) { if (!(k in f)) f[k] = o[k]; }); W.gainItem = f; rebind('gainItem');
  };
  var flush = function (list, bl) {
    var names = Object.keys(bl).filter(function (n) { return n.length >= 2; });
    list.forEach(function (e) {
      try {
        if (names.length) { var t = String(e[1][0] == null ? '' : e[1][0]); if (DROP.test(t) && names.some(function (n) { return t.indexOf(n) >= 0; })) { if (W.__afkDropLogTap) try { W.__afkDropLogTap(t, false); } catch (x3) {} return; } }
        if (W.__afkDropLogTap) try { W.__afkDropLogTap(e[1][0], true); } catch (x2) {}   
        e[2].apply(e[0], e[1]);
      } catch (x) {}
    });
  };
  var wrapKill = function () {
    var o = W.killMob; if (typeof o !== 'function' || o.__dlg) return;
    var f = function () {
      if (depth > 0) return o.apply(this, arguments);
      depth = 1; buf = []; blocked = {};
      try { return o.apply(this, arguments); }
      finally { var l = buf, b = blocked; depth = 0; buf = null; blocked = null; flush(l, b); }
    };
    f.__dlg = 1; Object.keys(o).forEach(function (k) { if (!(k in f)) f[k] = o[k]; }); W.killMob = f; rebind('killMob');
  };
  var all = function () { wrapLog(); wrapGain(); wrapKill(); };
  var start = function () { setTimeout(all, 500); setInterval(all, 3000); };
  if (document.readyState === 'complete') start(); else W.addEventListener('load', start);
})();

}catch(e){try{console.error("[pack] afk-droplog-guard.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function (W) {
  'use strict';
  var T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'infofix', name: '\u907a\u7269\u8aaa\u660e\u6574\u7406', desc: '\u907a\u7269\u8aaa\u660e\u6700\u4e0a\u9762\u6a19\u51fa\u7a2e\u985e\u8207\u968e\u6bb5\uff1b\u4e16\u754c\u738b\u907a\u7269\u986f\u793a\u9b44\u9b42\u7b49\u7d1a\u8207\u96a8\u6a5f\u9644\u52a0\u6548\u679c\uff1b\u91cd\u8907\u7684\u7279\u6548\u53ea\u5217\u4e00\u6b21\u3002\u53ea\u6539\u6587\u5b57\uff0c\u4e0d\u6539\u6578\u503c\u3002', group: '\u904a\u6232\u4ecb\u9762' });
  var on = function () { return !T || !T.enabled || T.enabled('infofix'); };
  var N = function (v) { return Number(v) || 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var SLOT = { wpn: '\u6b66\u5668', arm: '\u9632\u5177', acc: '\u98fe\u54c1' };

  function kindOf(id, d) {
    var base = String(id).split('~')[0];
    if (d.wbRelic) return d.gxRelic || /^relic_wbx_/.test(base) ? '\u4e16\u754c\u738b\u907a\u7269\uff08\u7570\u754c\uff09' : '\u4e16\u754c\u738b\u907a\u7269';
    if (/^dimr_/.test(base)) return '\u6b21\u5143\u907a\u7269';
    if (/^relic_boss_/.test(base)) return '\u738b\u8005\u907a\u7269';
    if (/^relic_echo_/.test(base)) return '\u56de\u97ff\u907a\u7269';
    if (/^relic_fill_/.test(base)) return '\u88dc\u9f4a\u907a\u7269';
    if (d.relic || d.relicBase || /^relic_/.test(base)) return '\u907a\u7269';
    return '';
  }
  function badge(it, d) {
    var k = kindOf(it.id, d); if (!k) return '';
    var bits = [k];
    if (SLOT[d.type]) bits.push(SLOT[d.type]);
    var RD = W.__afkRelicData, p = null;
    try { p = RD && RD.parseId ? RD.parseId(it.id) : null; } catch (e) {}
    if (p && p.n > 0) bits.push('\u5408\u6210 +' + p.n);
    if (p && p.asc != null) bits.push('\u6607\u83ef\u652f\u914d +' + p.asc);
    if (p && p.evo != null && p.asc === 5) bits.push('\u81f3\u9ad8\u7684\u652f\u914d');
    if (d.wbRelic) bits.push('\u9b44\u9b42 +' + Math.max(0, Math.min(5, Math.floor(N(it.wbLv)))));
    var tags = [];
    if (it.bnd) tags.push('\u7d81\u5b9a');
    if (d.noTrade) tags.push('\u4e0d\u80fd\u4ea4\u6613');
    return '<div class="afk-if-kind"><b>' + esc(bits.join(' · ')) + '</b>' + (tags.length ? '<span>' + esc(tags.join('\u30fb')) + '</span>' : '') + '</div>';
  }
  function wbBlock(it) {
    var WB = W.__afkWbRelic; if (!WB) return '';
    var lv = Math.max(0, Math.min(5, Math.floor(N(it.wbLv))));
    var rows = [];
    rows.push(lv > 0 ? '\u76ee\u524d\u9b44\u9b42 +' + lv + '\uff1a\u6240\u6709\u50b7\u5bb3 +' + (lv * 6) + '%\uff0c\u5e36 \u2605 \u7684\u6578\u5b57 ×' + (1 + 0.08 * lv).toFixed(2) + (lv >= 5 ? '\uff1b\u3014+5\u3015\u6548\u679c\u5df2\u89e3\u958b' : '') : '\u76ee\u524d\u9b44\u9b42 +0\uff1a\u9084\u6c92\u5347\u7d1a');
    var rnd = (it.wbRand || []).map(function (i) { return WB.RAND && WB.RAND[i]; }).filter(Boolean);
    rows.push(rnd.length ? '\u96a8\u6a5f\u9644\u52a0\u6548\u679c\uff1a' + rnd.join('\u3001') : '\u96a8\u6a5f\u9644\u52a0\u6548\u679c\uff1a\u7b2c\u4e00\u6b21\u88dd\u5099\u6642\u62bd 3 \u500b');
    return '<div class="afk-if-wb">' + rows.map(function (r) { return '<div>' + esc(r) + '</div>'; }).join('') + '</div>';
  }
  var ROUTE = '\u8acb\u81f3\u71c3\u67f3\u6751\u627e\u54c8\u746a\u5927\u5e2b\u5f37\u5316\uff1b\u4e00\u822c\u5f37\u5316\u5377\u8ef8\u4e0d\u9069\u7528\u3002';
  function fix(html, it) {
    var d = it && it.id != null && typeof DB !== 'undefined' && DB.items[it.id];
    if (!d || it.id === '__afk_fx_peek' || html.indexOf('afk-if-') >= 0) return html;   
    var relicish = !!kindOf(it.id, d);
    
    html = html.replace(/<span class="text-blue-300">\u9632\u79a6\uff1a\s*-0<\/span>\s*\/\s*/g, '').replace(/<span class="text-blue-300">\u9632\u79a6\uff1a\s*-0<\/span>(<br>)?/g, '').replace(/\u9632\u79a6\uff1a\s*-0\s*\/\s*/g, '');
    
    html = html.replace(/(<span class="text-slate-400">\u9069\u7528\u8077\u696d\uff1a<\/span>)((?:<img [^>]*class="class-eq-icon"[^>]*>)+)/, function (all, lab, imgs) {
      var names = []; imgs.replace(/alt="([^"]+)"/g, function (_, n) { names.push(n); return _; });
      if (names.length >= 8) return lab + '<span class="afk-if-cls">\u5168\u8077\u696d</span>';
      return lab + '<span class="afk-if-cls">' + esc(names.join('\u3001')) + '</span>';   
    });
    if (!relicish) return html;
    
    html = html.replace(/^(<span class="text-slate-300">)?\u3010(?:\u4e16\u754c\u738b)?\u907a\u7269\u3011/, '$1');
    
    var red = /<span class="text-rose-300 font-bold">\u7279\u6548\uff1a([\s\S]*?)<\/span>/.exec(html);
    if (red && d.relicBase) {
      var redTxt = red[1].replace(/<[^>]+>/g, '');
      html = html.replace(/<span class="text-amber-200">\u30fb([^<]*)<\/span><br>/g, function (all, t) {
        var key = (/^[^\s0-9\uff08(\uff1a:%\u3014]{2,}/.exec(t) || [''])[0];
        return key && redTxt.indexOf(key) >= 0 ? '' : all;
      });
    }
    if (d.wbRelic) {
      
      html = html.replace(/[\u3000\s]*([\u2460\u2461\u2462\u2463\u2464\u2465\u2466\u2467])/g, '<br>$1').replace(/[\u3000\s]*(\u3014\+5\u3015)/g, '<br>$1').replace(/(\u7528(?:\u9b44\u9b42|[^\u3002\u3000]{1,12}\u7684\u9b42\u6676)\u5347\u7d1a)/, '<br>$1');
      var cut = html.indexOf('<span class="text-orange-300">');
      var block = wbBlock(it);
      html = cut > 0 ? html.slice(0, cut) + block + html.slice(cut) : html + block;
      html = html.split(ROUTE).join('\u4e16\u754c\u738b\u907a\u7269\u4e0d\u80fd\u5408\u6210\u3001\u6607\u83ef\uff0c\u4e5f\u4e0d\u80fd\u7528\u5f37\u5316\u5377\u8ef8\uff1b\u9019\u4e00\u7248\u6c92\u6709\u5347\u7d1a\u7684\u5730\u65b9\uff0c\u6703\u4fdd\u7559\u73fe\u5728\u7684\u968e\u7d1a\u3002');
    }
    if (/^dimr_/.test(String(it.id))) html = html.replace('<span class="text-rose-300 font-bold">\u7121\u6cd5\u5f37\u5316</span>', '<span class="text-amber-300">\u4e00\u822c\u5f37\u5316\u5377\u8ef8\u4e0d\u9069\u7528\uff08\u5f37\u5316\u65b9\u5f0f\u898b\u4e0b\u65b9\uff09\u3002</span>');
    return badge(it, d) + html;
  }
  function hook() {
    var o = W.buildItemDescHTML; if (typeof o !== 'function' || o.__afkInfoFix) return;
    var f = function (it) {
      var r = o.apply(this, arguments);
      if (typeof r !== 'string' || !on()) return r;
      try { return fix(r, it); } catch (e) { return r; }
    };
    for (var k in o) { try { if (/^__afk/.test(k)) f[k] = o[k]; } catch (e) {} }
    f.__afkInfoFix = true;
    W.buildItemDescHTML = f;
    try { (0, eval)('buildItemDescHTML = window.buildItemDescHTML'); } catch (e) {}
  }
  hook();
  
  W.addEventListener('load', function () { setTimeout(hook, 0); setTimeout(hook, 1500); });
  var s = document.createElement('style'); s.id = 'afk-infofix-style';
  s.textContent = '.afk-if-kind{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;margin:0 0 4px;padding:3px 8px;border-left:3px solid #c9a45c;background:#2a2217;border-radius:2px;font-size:12px;line-height:1.6}.afk-if-kind b{color:#f0d48f}.afk-if-kind span{color:#fca5a5;font-size:11px}'
    + '.afk-if-wb{margin:4px 0;padding:4px 8px;border:1px solid #5b4a2c;background:#1b160f;border-radius:3px;color:#fde68a;font-size:12px;line-height:1.6}'
    + '.afk-if-cls{margin-left:4px;color:#cbd5e1;font-size:12px}';
  (document.head || document.documentElement).appendChild(s);
  W.__afkInfoFix = { fix: fix, hook: hook };
})(window);

}catch(e){try{console.error("[pack] afk-infofix.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
