 
;try{ 


(function () {
  'use strict';
  var W = window, B = W.__afkBracelet, K = W.__afkNpcKit;
  if (!B || !K || typeof DB === 'undefined' || !B.TYPES || !B.statsOf) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = K.esc, DN = ['', '\u58f9', '\u8cb3', '\u53c3'], MULT = [1, 1.2, 1.4, 1.6];
  var idOf = function (type, lv) { return 'afk_brace_' + type + '_' + lv; };
  var COST = [null, { scale: 20, thread: 5, yin: 5 }, { scale: 40, thread: 10, yin: 10 }, { scale: 80, thread: 20, yin: 15 }];
  var THREAD = 'afk_rd_thread', YIN = B.YIN, WEAVE_DIM = idOf('weave', 4), WEAVE_THREAD = 30;
  var scaleId = function () { for (var k in DB.items) if (DB.items[k] && DB.items[k].n === '\u4fb5\u8755\u9f8d\u9c57') return k; return null; };
  var EXTRA = { pet: '\u5bf5\u7269\u8207\u53ec\u559a\u7269\u5c0d\u4e16\u754c\u738b\u7684\u50b7\u5bb3 +10%', resist: '\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\uff0c\u7570\u5e38\u72c0\u614b\u6301\u7e8c\u6642\u9593 \u221215%', element: '\u5730\u5716\u4fb5\u8755\u6642\uff0c\u5c6c\u6027\u6297\u6027\u6700\u4f4e\u4fdd\u7559\u591a 50', weight: '\u8ca0\u91cd\u4e0a\u9650\u518d +1,000', panel: '\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\uff0c\u6700\u5927 HP \u81f3\u5c11\u4fdd\u7559 60%', pet: '', combo: '\u62b5\u6297\u3001\u5143\u7d20\u3001\u8ca0\u91cd\u3001\u529b\u91cf\u624b\u74b0\u7684\u6b21\u5143\u6548\u679c\u5404\u62ff\u4e00\u534a' };
  var txt = function (o) {
    var t = [];
    if (o.abnormalResist) t.push('\u7570\u5e38\u72c0\u614b\u62b5\u6297 +' + o.abnormalResist + '%');
    if (o.resFire && o.resNone && o.resNone !== o.resFire) { t.push('\u706b\u6c34\u98a8\u5730\u5c6c\u6027\u6297\u6027\u5404 +' + o.resFire); t.push('\u7121\u5c6c\u6027\u6297\u6027 +' + o.resNone); } else if (o.resFire) t.push('\u706b\u6c34\u98a8\u5730\u7121\u5c6c\u6027\u6297\u6027\u5404 +' + o.resFire);
    if (o.weightCap) t.push('\u8ca0\u91cd\u4e0a\u9650 +' + o.weightCap.toLocaleString());
    if (o.mhp) t.push('\u6700\u5927 HP +' + o.mhp.toLocaleString()); if (o.mmp) t.push('\u6700\u5927 MP +' + o.mmp.toLocaleString()); if (o.dr) t.push('\u50b7\u5bb3\u6e1b\u514d +' + o.dr);
    if (o.petDmg) t.push('\u5bf5\u7269\u8207\u53ec\u559a\u7269\u50b7\u5bb3 +' + o.petDmg + '\u3001\u547d\u4e2d +' + o.petHit);
    return t.join('\u3001');
  };
  var scaled = function (st, m) { var o = {}; Object.keys(st).forEach(function (k) { o[k] = Math.round(st[k] * m); }); return o; };
  var put = function (id, def, st) {
    if (DB.items[id]) return;
    DB.items[id] = Object.assign(def, st);
    ['petDmg', 'petHit'].forEach(function (k) { if (DB.items[id][k] != null) { DB.items[id]['_afk' + k] = DB.items[id][k]; delete DB.items[id][k]; } });
  };
  B.TYPES.forEach(function (t) {
    var base = DB.items[idOf(t[0], 3)]; if (!base) return;
    for (var k = 1; k <= 3; k++) {
      var st = scaled(B.statsOf(t[0], 3), MULT[k]);
      if (k === 3 && t[0] === 'weight') st.weightCap = (st.weightCap || 0) + 1000;
      if (k === 3 && t[0] === 'combo') st.weightCap = (st.weightCap || 0) + 500;
      put(idOf(t[0], 3 + k), { n: t[1] + '\u30fb\u6b21\u5143' + DN[k], type: 'acc', slot: 'bracelet', req: 'all', safe: 0, p: 0, gachaWeight: 0, noEnhance: true, noTrade: true, c: t[2], img: base.img, afkBrace: { type: t[0], lv: 3 + k, dim: k },
        d: '\u88dd\u5728\u624b\u74b0\u6b04\u4f4d\uff08\u8f49\u751f\u5f8c\u624d\u958b\u653e\uff1b\u6700\u591a\u5169\u500b\uff0c\u540c\u4e00\u7a2e\u53ea\u80fd\u88dd\u4e00\u500b\uff09\u3002\u6b21\u5143' + DN[k] + '\uff1a' + txt(st) + '\u3002' + (k === 3 && EXTRA[t[0]] ? '\u6b21\u5143\u6548\u679c\uff1a' + EXTRA[t[0]] + '\u3002' : k < 3 && EXTRA[t[0]] ? '\u5347\u5230\u6b21\u5143\u53c3\u53e6\u6709\u6b21\u5143\u6548\u679c\u3002' : '') + '\u5e2d\u7433\u795e\u6bbf\u7684\u624b\u74b0\u5de5\u5320 \u8d6b\u83f2\u53ef\u4ee5\u5347\u968e\uff08\u6700\u9ad8\u6b21\u5143\u53c3\uff09\u3002' }, st);
    }
  });
  var wBase = DB.items[B.WEAVE_ID];
  if (wBase && B.weaveStats) {
    var wst = scaled(B.weaveStats(), 1.6); wst.weightCap = (wst.weightCap || 0) + 1000;
    put(WEAVE_DIM, { n: '\u6b21\u5143\u624b\u74b0', type: 'acc', slot: 'bracelet', req: 'all', safe: 0, p: 0, gachaWeight: 0, noEnhance: true, noTrade: true, c: wBase.c, img: wBase.img, afkBrace: { type: 'weavedim', lv: 4, dim: 3, weaveDim: true },    
      d: '\u628a\u516d\u7a2e\u6b21\u5143\u624b\u74b0\u7684\u529b\u91cf\u518d\u7e54\u4e00\u6b21\u3002\u88dd\u5728\u624b\u74b0\u6b04\u4f4d\uff0c\u53ef\u4ee5\u548c\u5176\u4ed6\u4efb\u4e00\u7a2e\u624b\u74b0\u4e00\u8d77\u88dd\uff08\u5305\u62ec\u7e54\u7fbd\u624b\u74b0\uff09\u3002\u6548\u679c\uff1a' + txt(wst) + '\u3002\u6b21\u5143\u6548\u679c\uff1a\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\u7570\u5e38\u72c0\u614b\u6301\u7e8c\u6642\u9593 \u221215%\u3001\u6700\u5927 HP \u81f3\u5c11\u4fdd\u7559 60%\u3001\u53d6\u56de\u529b\u91cf 10%\uff1b\u5730\u5716\u4fb5\u8755\u6642\u5c6c\u6027\u6297\u6027\u6700\u4f4e\u4fdd\u7559\u591a 50\uff1b\u5c0d\u4e16\u754c\u738b\u50b7\u5bb3 +5%\uff0c\u5bf5\u7269\u8207\u53ec\u559a\u7269\u5c0d\u4e16\u754c\u738b\u7684\u50b7\u5bb3\u518d +10%\u3002\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u64c1\u6709\u4e00\u500b\u3002' }, wst);
  }

  
  var worn = function (p) { var out = []; if (!p || !p.eq || p.classicMode) return out; (B.SLOTS || ['bracelet', 'bracelet2']).forEach(function (k) { var e = p.eq[k], d = e && DB.items[e.id]; if (d && d.afkBrace && d.afkBrace.dim === 3) out.push(d.afkBrace); }); return out; };
  var part = function (p, type) { var v = 0; worn(p).forEach(function (a) { if (a.weaveDim || a.type === type) v = Math.max(v, 1); else if (a.type === 'combo') v = Math.max(v, 0.5); }); return v; };
  var riftOn = function () { try { return !!(W.__afkDimRift && W.__afkDimRift.on()); } catch (e) { return false; } };
  var weaveDimOn = function (p) { return worn(p).some(function (a) { return a.weaveDim; }); };
  W.__afkBraceDim = {
    durCut: function (p) { return riftOn() ? 0.15 * part(p, 'resist') : 0; },                 
    hpFloor: function (p) { var v = part(p, 'panel'); return riftOn() && v ? (v >= 1 ? 0.6 : 0.55) : 0; },   
    petBoss: function (p) { var v = 0; worn(p).forEach(function (a) { if (a.weaveDim || a.type === 'pet') v = 0.10; }); return v; },   
    worldBoss: function (p) { return weaveDimOn(p) ? 0.05 : 0; },                             
    weaveDimOn: weaveDimOn, WEAVE_DIM: WEAVE_DIM, COST: COST
  };
  (function hookRift(n) {
    var D = W.__afkDimRift;
    if (!D || !D.FLOOR || !D.REDUCE || !D.RECOVER) { if ((n || 0) < 60) setTimeout(function () { hookRift((n || 0) + 1); }, 500); return; }
    if (D.__braceDim) return; D.__braceDim = 1;
    D.FLOOR.push(['\u5143\u7d20\u4e4b\u624b\u74b0\u30fb\u6b21\u5143\u53c3', 50, function (p) { return part(p, 'element') >= 1; }]);
    D.FLOOR.push(['\u5171\u9cf4\u4e4b\u624b\u74b0\u30fb\u6b21\u5143\u53c3', 25, function (p) { return part(p, 'element') > 0 && part(p, 'element') < 1; }]);
    D.REDUCE.push(['\u6b21\u5143\u624b\u74b0', 0.5, function (p) { return weaveDimOn(p); }]);
    D.RECOVER.push(['\u6b21\u5143\u624b\u74b0', function (p) { return weaveDimOn(p) ? 10 : 0; }]);
  })(0);

  
  var have = function (id) { return id ? K.have(id) : 0; };
  var list = function () { var p = P(), out = []; if (!p) return out; (p.inv || []).forEach(function (it) { var d = it && DB.items[it.id], a = d && d.afkBrace; if (a && !it.lock && a.type !== 'weave' && a.lv >= 3 && a.lv < 6) out.push(it); }); return out; };
  var upWhy = function (it) {
    var a = DB.items[it.id].afkBrace, c = COST[a.lv - 2], sc = scaleId();
    if (!sc) return '\u627e\u4e0d\u5230\u4fb5\u8755\u9f8d\u9c57';
    if (have(sc) < c.scale) return '\u4fb5\u8755\u9f8d\u9c57\u4e0d\u5920\uff08\u9700\u8981 ' + c.scale + '\uff09';
    if (have(THREAD) < c.thread) return '\u5929\u7a7a\u7684\u7e2b\u7dda\u4e0d\u5920\uff08\u9700\u8981 ' + c.thread + '\uff09';
    if (have(YIN) < c.yin) return '\u80e4\u9b42\u77f3\u4e0d\u5920\uff08\u9700\u8981 ' + c.yin + '\uff09';
    return '';
  };
  var upgrade = function (uid) {
    var p = P(), it = list().filter(function (x) { return x.uid === uid; })[0]; if (!it) return '\u627e\u4e0d\u5230\u9019\u500b\u624b\u74b0\uff08\u8981\u653e\u5728\u80cc\u5305\u88e1\u3001\u6c92\u4e0a\u9396\uff09';
    var w = upWhy(it); if (w) return w;
    var a = DB.items[it.id].afkBrace, c = COST[a.lv - 2], next = idOf(a.type, a.lv + 1); if (!DB.items[next]) return '\u9019\u500b\u624b\u74b0\u4e0d\u80fd\u518d\u5347\u4e86';
    K.take(scaleId(), c.scale); K.take(THREAD, c.thread); K.take(YIN, c.yin);
    if ((Number(it.cnt) || 1) > 1) it.cnt = Number(it.cnt) - 1; else p.inv.splice(p.inv.indexOf(it), 1);
    try { gainItem(next, 1, true, true); } catch (e) {}
    try { logSys('<span class="font-bold text-cyan-300">' + esc(DB.items[it.id].n) + ' \u5347\u6210\u4e86 ' + esc(DB.items[next].n) + '\u3002</span>'); calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    return '';
  };
  var ownWeaveDim = function () { var p = P(); if (!p) return false; return (p.inv || []).some(function (i) { return i && i.id === WEAVE_DIM; }) || (p.eq && Object.keys(p.eq).some(function (k) { return p.eq[k] && p.eq[k].id === WEAVE_DIM; })); };
  var weaveWhy = function () {
    if (ownWeaveDim()) return '\u4f60\u5df2\u7d93\u6709\u6b21\u5143\u624b\u74b0\u4e86';
    var miss = B.TYPES.filter(function (t) { return have(idOf(t[0], 6)) < 1; }).map(function (t) { return t[1] + '\u30fb\u6b21\u5143\u53c3'; });
    if (miss.length) return '\u9084\u7f3a\uff1a' + miss.join('\u3001') + '\uff08\u8981\u653e\u5728\u80cc\u5305\u88e1\u3001\u6c92\u4e0a\u9396\uff09';
    if (have(THREAD) < WEAVE_THREAD) return '\u5929\u7a7a\u7684\u7e2b\u7dda\u4e0d\u5920\uff08\u9700\u8981 ' + WEAVE_THREAD + '\uff09';
    return '';
  };
  var weave = function () {
    var w = weaveWhy(); if (w) return w;
    B.TYPES.forEach(function (t) { K.take(idOf(t[0], 6), 1); }); K.take(THREAD, WEAVE_THREAD);
    try { gainItem(WEAVE_DIM, 1, true, true); } catch (e) {}
    try { logSys('<span class="font-bold text-cyan-300">\u516d\u7a2e\u6b21\u5143\u624b\u74b0\u7e54\u6210\u4e86\u6b21\u5143\u624b\u74b0\u3002</span>'); calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    return '';
  };
  var paint = function (host) {
    if (!host) return; var old = host.querySelector('#afk-bracedim'); if (old) old.remove();
    var p = P(); if (!p || p.classicMode) return;
    var box = document.createElement('div'); box.id = 'afk-bracedim'; box.style.cssText = 'border:1px solid #155e75;border-radius:8px;padding:8px 10px;margin-top:10px;color:#e2e8f0;font-size:13.5px;line-height:1.55';
    var sc = scaleId(), l = list(), ww = weaveWhy();
    box.innerHTML = '<b style="color:#67e8f9">\u624b\u74b0\u30fb\u6b21\u5143\u968e</b>\u3000\u4fb5\u8755\u9f8d\u9c57 ' + have(sc).toLocaleString() + '\u3000\u5929\u7a7a\u7684\u7e2b\u7dda ' + have(THREAD).toLocaleString() + '\u3000\u80e4\u9b42\u77f3 ' + have(YIN).toLocaleString()
      + '<div style="color:#94a3b8;font-size:12.5px">3 \u968e\u7684\u624b\u74b0\u53ef\u4ee5\u518d\u5347\u4e09\u500b\u6b21\u5143\u968e\uff0c\u6578\u503c\u662f 3 \u968e\u7684 1.2\uff0f1.4\uff0f1.6 \u500d\uff1b\u6b21\u5143\u53c3\u53e6\u6709\u6b21\u5143\u6548\u679c\u3002\u6bcf\u968e\u8981\u4fb5\u8755\u9f8d\u9c57 20\uff0f40\uff0f80\u3001\u5929\u7a7a\u7684\u7e2b\u7dda 5\uff0f10\uff0f20\u3001\u80e4\u9b42\u77f3 5\uff0f10\uff0f15\u3002</div>'
      + (l.length ? l.map(function (it) { var a = DB.items[it.id].afkBrace, w = upWhy(it); return '<div style="display:flex;align-items:center;gap:8px;margin-top:6px">' + K.itemIco(it.id, true) + '<span style="flex:1">' + esc(DB.items[it.id].n) + (w ? '<br><span style="color:#fca5a5;font-size:12.5px">' + esc(w) + '</span>' : '') + '</span><button type="button" class="btn" data-bdup="' + esc(it.uid) + '"' + (w ? ' disabled style="opacity:.5"' : '') + '>\u5347\u6b21\u5143' + DN[a.lv - 2] + '</button></div>'; }).join('') : '<div style="color:#94a3b8;font-size:12.5px;margin-top:4px">\u80cc\u5305\u88e1\u6c92\u6709\u53ef\u4ee5\u5347\u6b21\u5143\u968e\u7684\u624b\u74b0\uff08\u8981 3 \u968e\u4ee5\u4e0a\u3001\u6c92\u4e0a\u9396\uff09\u3002</div>')
      + '<div style="display:flex;align-items:center;gap:8px;margin-top:8px;border-top:1px solid #1e293b;padding-top:8px">' + K.itemIco(WEAVE_DIM, true) + '<span style="flex:1">\u6b21\u5143\u624b\u74b0<br><span style="color:#94a3b8;font-size:12.5px">\u516d\u7a2e\u624b\u74b0\u7684\u6b21\u5143\u53c3\u5404\u4e00\u500b\uff0b\u5929\u7a7a\u7684\u7e2b\u7dda ' + WEAVE_THREAD + '\u3002' + (ww ? '<span style="color:#fca5a5">' + esc(ww) + '</span>' : '') + '</span></span><button type="button" class="btn" data-bdweave="1"' + (ww ? ' disabled style="opacity:.5"' : '') + '>\u5408\u6210</button></div>';
    box.onclick = function (e) {
      var t = e.target.closest && e.target.closest('[data-bdup],[data-bdweave]'); if (!t || t.disabled) return;
      var w = t.hasAttribute('data-bdweave') ? weave() : upgrade(t.getAttribute('data-bdup'));
      if (w) try { logSys('<span class="text-rose-300">' + esc(w) + '\u3002</span>'); } catch (er) {}
      paint(host);
    };
    host.appendChild(box);
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) { var r = oNpc.apply(this, arguments); try { if (npcId === 'npc_afk_brace') setTimeout(function () { paint(document.getElementById('interaction-content')); }, 0); } catch (e) {} return r; };
    Object.keys(oNpc).forEach(function (k) { if (!(k in W.interactNPC)) W.interactNPC[k] = oNpc[k]; });
  }
  Object.assign(W.__afkBraceDim, { upgrade: upgrade, weave: weave, upWhy: upWhy, weaveWhy: weaveWhy, list: list, paint: paint, idOf: idOf });
  try { console.log('[AFK-bracedim] \u5df2\u767b\u8a18\uff1a\u624b\u74b0\u30fb\u6b21\u5143\u968e\u3001\u6b21\u5143\u624b\u74b0'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-bracedim.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, K = W.__afkNpcKit;
  if (!K || typeof DB === 'undefined') return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = K.esc, SHARD = 'afk_soul_shard', WATER = 'afk_rd_water', SAND = 'afk_rd_sand', NPC = 'npc_io';
  var COST = [null, [30, 20, 10], [60, 40, 20], [100, 60, 30]];
  var TXT = ['', '\u6b21\u5143\u88c2\u7e2b\u88e1\u88c1\u6c7a\u4e4b\u5149\u7684\u9580\u6abb\u5f9e 10% \u964d\u5230 5%\uff1b\u5730\u5716\u4fb5\u8755\u6263\u8840\u6bcf\u79d2\u5c11 0.1%', '\u5e2d\u7433\u5957\u88dd\u7684\u4ef6\u6578\u9700\u6c42\u518d \u22121\uff08\u8ddf\u4e4b\u9b42\u3001\u9b42\u4e4b\u7b26\u6587\u5408\u8a08\u6700\u591a \u22123\uff09', '\u5c0d\u4e16\u754c\u738b\u50b7\u5bb3 +5%'];
  var refined = function (p) { try { var SD = W.__afkSherineDream; return !!(SD && SD.soulRefined && p && !p.classicMode && SD.soulRefined(p)); } catch (e) { return false; } };
  var raw = function (p) { return Math.max(0, Math.min(3, Math.floor(Number(p && p.afkSoulStage) || 0))); };
  var stage = function (p) { return refined(p) ? raw(p) : 0; };   
  
  (function hookRift(n) {
    var D = W.__afkDimRift, HK = W.__afkDimHooks;
    if (!D || !D.REDUCE || !HK || !HK.execPct) { if ((n || 0) < 60) setTimeout(function () { hookRift((n || 0) + 1); }, 500); return; }
    if (D.__soulStage) return; D.__soulStage = 1;
    D.REDUCE.push(['\u4e4b\u9b42\u30fb\u6eaf\u6e90 1 \u968e', 0.1, function (p) { return stage(p) >= 1; }]);
    HK.execPct.push(function (x) { var p = P(); return p && x === p && stage(p) >= 1 ? 5 : null; });
  })(0);
  
  (function hookSet(n) {
    if (typeof W.__afkRuneSetCut !== 'function') { if ((n || 0) < 60) { setTimeout(function () { hookSet((n || 0) + 1); }, 500); return; } W.__afkRuneSetCut = function () { return 0; }; }
    if (W.__afkRuneSetCut.__soul) return;
    var o = W.__afkRuneSetCut;
    W.__afkRuneSetCut = function (p) { var v = 0; try { v = Number(o.apply(this, arguments)) || 0; } catch (e) {} return v + (stage(p) >= 2 ? 1 : 0); };
    W.__afkRuneSetCut.__soul = 1;
  })(0);
  
  var why = function () {
    var p = P(); if (!p) return '\u6c92\u6709\u89d2\u8272';
    if (p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u4e4b\u9b42';
    var s = raw(p); if (s >= 3) return '\u5df2\u7d93\u5230 3 \u968e';
    if (!(Number(p.rebirth) >= 2)) return '\u8981\u4e8c\u8f49\u4ee5\u4e0a';
    if (!refined(p)) return '\u8981\u5148\u88dd\u8457\u7cb9\u7149\u904e\u7684\u4e4b\u9b42';
    var c = COST[s + 1];
    if (K.have(SHARD) < c[0]) return '\u4e4b\u9b42\u788e\u7247\u4e0d\u5920\uff08\u9700\u8981 ' + c[0] + '\uff09';
    if (K.have(WATER) < c[1]) return '\u5e2d\u7433\u7684\u6c34\u4e4b\u8a18\u61b6\u4e0d\u5920\uff08\u9700\u8981 ' + c[1] + '\uff09';
    if (K.have(SAND) < c[2]) return '\u51dd\u7d50\u7684\u6642\u4e4b\u6c99\u4e0d\u5920\uff08\u9700\u8981 ' + c[2] + '\uff09';
    return '';
  };
  var up = function () {
    var p = P(), w = why(); if (w) return w;
    var s = raw(p), c = COST[s + 1];
    K.take(SHARD, c[0]); K.take(WATER, c[1]); K.take(SAND, c[2]);
    p.afkSoulStage = s + 1;
    try { logSys('<span class="font-bold text-sky-300">\u4e4b\u9b42\u6eaf\u6e90\u5230\u4e86 ' + (s + 1) + ' \u968e\uff1a' + TXT[s + 1] + '\u3002</span>'); calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    return '';
  };
  var paint = function (host) {
    if (!host) return; var old = host.querySelector('#afk-soulstage'); if (old) old.remove();
    var p = P(); if (!p || p.classicMode) return;
    var box = document.createElement('div'); box.id = 'afk-soulstage'; box.style.cssText = 'border:1px solid #0369a1;border-radius:8px;padding:8px 10px;margin-top:10px;color:#e2e8f0;font-size:13.5px;line-height:1.55';
    var s = raw(p), w = why(), c = COST[Math.min(3, s + 1)];
    box.innerHTML = '<b style="color:#7dd3fc">\u4e4b\u9b42\u30fb\u6eaf\u6e90</b>\u3000\u76ee\u524d ' + s + '\uff0f3 \u968e' + (s && !refined(p) ? '<span style="color:#fca5a5">\uff08\u6c92\u6709\u88dd\u8457\u7cb9\u7149\u4e4b\u9b42\uff0c\u6548\u679c\u66ab\u505c\uff09</span>' : '')
      + '<div style="color:#94a3b8;font-size:12.5px">' + [1, 2, 3].map(function (i) { return '<span style="color:' + (s >= i ? '#86efac' : '#94a3b8') + '">' + i + ' \u968e\uff1a' + TXT[i] + '</span>'; }).join('<br>') + '</div>'
      + (s >= 3 ? '' : '<div style="margin-top:6px">\u5347 ' + (s + 1) + ' \u968e\uff1a\u4e4b\u9b42\u788e\u7247 ' + K.have(SHARD) + '\uff0f' + c[0] + '\u3001\u5e2d\u7433\u7684\u6c34\u4e4b\u8a18\u61b6 ' + K.have(WATER) + '\uff0f' + c[1] + '\u3001\u51dd\u7d50\u7684\u6642\u4e4b\u6c99 ' + K.have(SAND) + '\uff0f' + c[2]
        + '\u3000<button type="button" class="btn" data-soulup="1"' + (w ? ' disabled style="opacity:.5"' : '') + '>\u6eaf\u6e90</button>' + (w ? '<br><span style="color:#fca5a5;font-size:12.5px">' + esc(w) + '</span>' : '') + '</div>');
    box.onclick = function (e) { var t = e.target.closest && e.target.closest('[data-soulup]'); if (!t || t.disabled) return; var r = up(); if (r) try { logSys('<span class="text-rose-300">' + esc(r) + '\u3002</span>'); } catch (er) {} paint(host); };
    host.appendChild(box);
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) { var r = oNpc.apply(this, arguments); try { if (npcId === NPC) setTimeout(function () { paint(document.getElementById('interaction-content')); }, 0); } catch (e) {} return r; };
    Object.keys(oNpc).forEach(function (k) { if (!(k in W.interactNPC)) W.interactNPC[k] = oNpc[k]; });
  }
  W.__afkSoulStage = { stage: stage, raw: raw, why: why, up: up, paint: paint, worldBoss: function (p) { return stage(p) >= 3 ? 0.05 : 0; }, COST: COST };
  try { console.log('[AFK-soulstage] \u5df2\u767b\u8a18\uff1a\u4e4b\u9b42\u30fb\u6eaf\u6e90'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-soulstage.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var TAGS = {
    boss: { n: '\u982d\u76ee' }, god: { n: '\u795e\u65cf' }, human: { n: '\u4eba\u5f62' }, undead: { n: '\u4e0d\u6b7b' }, wolf: { n: '\u72fc\u4eba' },
    dragon: { n: '\u9f8d\u65cf' }, demon: { n: '\u60e1\u9b54' }, beast: { n: '\u52d5\u7269' }, insect: { n: '\u6606\u87f2' }, plant: { n: '\u690d\u7269' },
    element: { n: '\u5143\u7d20' }, construct: { n: '\u7121\u751f\u7269' }, large: { n: '\u5927\u578b' }, small: { n: '\u5c0f\u578b' }
  };
  var RACE = {
    god: ['\u795e\u65cf'],
    human: ['\u4eba\u985e', '\u4eba\u5f62', '\u4e9e\u4eba', '\u9ed1\u9a0e\u58eb', '\u5f37\u76dc', '\u6cd5\u5e2b', '\u73a9\u5bb6', '\u5996\u9b54', '\u98df\u4eba\u5996\u7cbe', '\u4f8f\u5112', '\u54e5\u5e03\u6797', '\u9ed1\u6697\u5996\u7cbe', '\u9ed1\u6697\u7cbe\u9748', '\u7cbe\u9748', '\u6b50\u5409', '\u62c9\u65af\u5854\u5df4\u5fb7', '\u9577\u8001', '\u9577\u8005',
      '\u8725\u8734\u4eba', '\u90aa\u60e1\u8725\u8734', '\u6b50\u59c6', '\u601d\u514b\u5df4', '\u86c7\u5973', '\u4eba\u9b5a', '\u725b\u4eba', '\u9f20\u4eba', '\u5de8\u4eba', '\u4e9e\u529b\u5b89', '\u5580\u746a', '\u63d0\u5361\u723e', '\u5e95\u6bd4\u65af', '\u9ed1\u6697\u68f2\u6797\u8005', '\u6885\u675c\u838e', '\u54c8\u7dad', '\u6f58', '\u5b89\u666e', '\u591a\u7f85'],
    undead: ['\u4e0d\u6b7b', '\u6bad\u5c4d', '\u5438\u8840\u9b3c', '\u5deb\u5996', '\u6b7b\u795e', '\u5e7b\u5f71', '\u9b3c\u706b', '\u9748\u9b42', '\u58b3\u5893\u5b88\u8b77\u8005'],
    wolf: ['\u72fc\u4eba'],
    dragon: ['\u9f8d', '\u98db\u9f8d', '\u9f8d\u9f9c'],
    demon: ['\u60e1\u9b54', '\u9b54\u65cf', '\u5730\u7344\u72ac', '\u7570\u754c\u751f\u7269', '\u773c\u9b54', '\u5996\u602a', '\u88c2\u7e2b'],
    beast: ['\u52d5\u7269', '\u91ce\u7378', '\u9b54\u72fc', '\u683c\u5229\u82ac', '\u5947\u7f8e\u62c9', '\u8783\u87f9', '\u9bca\u9b5a', '\u5bc4\u5c45\u87f9', '\u9b9f\u9c47', '\u7368\u89d2\u7378', '\u4e0d\u6b7b\u9ce5', '\u96ea\u602a', '\u6d77\u661f', '\u6c34\u751f\u7269', '\u5361\u53f8\u7279', '\u963f\u897f\u5854\u57fa\u5967', '\u8b8a\u5f62\u602a'],
    insect: ['\u6606\u87f2', '\u8718\u86db', '\u6bd2\u880d', '\u879e\u87fb', '\u8708\u86a3'],
    plant: ['\u690d\u7269', '\u8611\u83c7', '\u7206\u5f48\u82b1', '\u5b89\u7279'],
    element: ['\u5143\u7d20', '\u56db\u8272', '\u5730\u9748'],
    construct: ['\u9ad8\u5d19', '\u661f\u4e4b\u5b88\u885b', '\u5bf6\u7bb1', '\u9b54\u6cd5\u751f\u7269', '\u53f2\u840a\u59c6']
  };
  var BY = {}; Object.keys(RACE).forEach(function (k) { RACE[k].forEach(function (r) { (BY[r] = BY[r] || []).push(k); }); });
  var GOD_NAME = /\u5973\u795e|\u6bb7\u6d77\u85a9|\u746a\u666e\u52d2|\u5e15\u683c\u91cc\u5967|\u6c99\u54c8|\u845b\u862d\u80af|\u4f0a\u5a03|\u7d42\u7109\u7684\u5e2d\u7433|\u5e2d\u7433\u4f34\u8eab|\u5e2d\u7433\u5e7b\u5f71|\u6b7b\u4ea1\u5973\u795e/;
  var cache = typeof WeakMap === 'function' ? new WeakMap() : null;
  var of = function (m) {
    if (!m || typeof m !== 'object') return [];
    if (cache && cache.has(m)) return cache.get(m);
    var out = [], add = function (k) { if (out.indexOf(k) < 0) out.push(k); };
    var race = String(m.race || ''), n = String(m.n || '');
    if (m.boss) add('boss');
    (BY[race] || []).forEach(add);
    if (m.un) add('undead');
    if (m.isWolf || /\u72fc\u4eba/.test(n)) add('wolf');
    if (m._afkDragonStage) add('dragon');
    if (race === '\u795e\u65cf' || (m.boss && GOD_NAME.test(n))) add('god');
    if (m.s === 'L') add('large'); else if (m.s === 'S') add('small');
    if (cache) cache.set(m, out);
    return out;
  };
  var has = function (m, k) { return of(m).indexOf(k) >= 0; };
  var name = function (k) { return (TAGS[k] && TAGS[k].n) || k; };
  
  var bonus = [];
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var gearPct = function (actor, tags) {
    var s = 0, eq = actor && actor.eq; if (!eq || typeof DB === 'undefined') return 0;
    Object.keys(eq).forEach(function (k) { var it = eq[k], d = it && DB.items[it.id], v = d && d.vsTag; if (!v) return; tags.forEach(function (t) { s += Number(v[t]) || 0; }); });
    return s;
  };
  var hook = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.damage.__afkTags || C.__hkTags) return;   
    var o = C.damage;
    var f = function (actor, target, amount, opt) {
      var v = o.apply(this, arguments);
      try {
        if (!(v > 0) || !actor || !actor.cls || !target || target._isAlly) return v;
        var tags = of(target); if (!tags.length) return v;
        var pct = gearPct(actor, tags);
        for (var i = 0; i < bonus.length; i++) { try { pct += Number(bonus[i](actor, target, tags)) || 0; } catch (e) {} }
        if (pct) v = Math.max(0, Math.floor(v * (1 + pct / 100)));
      } catch (e) {}
      return v;
    };
    f.__afkTags = true; C.damage = f; C.__hkTags = true;
  };
  hook(); W.addEventListener('load', function () { hook(); setTimeout(hook, 3000); });
  W.LineageMobTags = { TAGS: TAGS, RACE: RACE, of: of, has: has, name: name, isGod: function (m) { return has(m, 'god'); }, bonus: bonus, names: function (m) { return of(m).map(name); } };
})();

}catch(e){try{console.error("[pack] afk-mobtags.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var ADD = {
    oren: ['snow_sanctum', 'snow_lava', 'snow_collapse', 'afk_hardin_time', 'afk_solo_ice'],
    kent: ['cd_kent_1', 'cd_kent_2', 'cd_kent_3', 'cd_kent_4'],
    burningwillow: ['cd_orc'],
    windwood: ['cd_windwood'],
    rastabad: ['afk_giltas_altar'],
    gludin: ['afk_flame_depth', 'afk_solo_soul'],
    talkingisland: ['afk_ghostship'],
    aden: ['afk_traitor_whisper', 'afk_solo_central'],
    witon: ['afk_solo_firedragon'],
    tower: ['afk_solo_belief1', 'afk_solo_belief2', 'afk_solo_belief3', 'afk_solo_belief4'],
    giran: ['afk_solo_ruin1', 'afk_solo_ruin2', 'afk_solo_ruin3', 'afk_solo_ruin4']
  };
  var NEW = [
    { key: 'petra', name: '\u4f69\u7279\u62c9', stat: 'dr', vals: [1, 2, 3, 4, 5], maps: ['petra_baobab', 'petra_oasis', 'petra_canyon', 'petra_dry', 'petra_bandit', 'petra_nemesis', 'petra_ruins', 'petra_sandhell'] }
  ];
  var NAMES = {
    snow_sanctum: '\u53e4\u9f8d\u7684\u8056\u5730', snow_lava: '\u51dd\u56fa\u7684\u7194\u5ca9\u5730\u5e36', snow_collapse: '\u5d29\u584c\u7684\u96ea\u58c1', afk_hardin_time: '\u54c8\u6c40\u7684\u6642\u7a7a', afk_solo_ice: '\u51b0\u4e4b\u5973\u738b\u7684\u5bae\u6bbf\uff08\u55ae\u4eba\uff09',
    cd_kent_1: '\u80af\u7279\u5730\u76e31\u6a13', cd_kent_2: '\u80af\u7279\u5730\u76e32\u6a13', cd_kent_3: '\u80af\u7279\u5730\u76e33\u6a13', cd_kent_4: '\u80af\u7279\u5730\u76e34\u6a13', cd_orc: '\u5996\u9b54\u57ce\u5821\u5730\u76e3\uff08\u6c61\u6fc1\u4e4b\u5730\uff09', cd_windwood: '\u98a8\u6728\u57ce\u5821\u5730\u76e3',
    afk_giltas_altar: '\u5409\u723e\u5854\u65af\u7684\u796d\u58c7', afk_flame_depth: '\u708e\u4e4b\u6df1\u6df5', afk_solo_soul: '\u5c4d\u9b42\u5854\uff08\u55ae\u4eba\uff09', afk_ghostship: '\u5e7d\u9748\u8239', afk_traitor_whisper: '\u8b00\u53db\u8005\u7684\u4f4e\u8a9e',
    afk_solo_central: '\u4e2d\u592e\u5bfa\u9662\uff08\u55ae\u4eba\uff09', afk_solo_firedragon: '\u706b\u9f8d\u5de2\u7a74\uff08\u55ae\u4eba\uff09',
    afk_solo_belief1: '\u4fe1\u5ff5\u4e4b\u58541\u6a13', afk_solo_belief2: '\u4fe1\u5ff5\u4e4b\u58542\u6a13', afk_solo_belief3: '\u4fe1\u5ff5\u4e4b\u58543\u6a13', afk_solo_belief4: '\u4fe1\u5ff5\u4e4b\u58544\u6a13',
    afk_solo_ruin1: '\u7834\u6ec5\u7684\u5947\u5ca9\u5730\u76e31\u6a13', afk_solo_ruin2: '\u7834\u6ec5\u7684\u5947\u5ca9\u5730\u76e32\u6a13', afk_solo_ruin3: '\u7834\u6ec5\u7684\u5947\u5ca9\u5730\u76e33\u6a13', afk_solo_ruin4: '\u7834\u6ec5\u7684\u5947\u5ca9\u5730\u76e34\u6a13',
    petra_baobab: '\u7334\u9eb5\u5305\u6a39\u68ee\u6797', petra_oasis: '\u4f69\u7279\u62c9\u7da0\u6d32', petra_canyon: '\u7802\u4e4b\u6c99\u6f20\u5cfd\u8c37', petra_dry: '\u4e7e\u67af\u7684\u6c99\u6f20\u5730\u5e36', petra_bandit: '\u76dc\u8cca\u5718\u71df\u5730',
    petra_nemesis: '\u53e4\u4ee3\u5175\u5668\u6d85\u9ed8\u897f\u65af\u99d0\u7d2e\u5730', petra_ruins: '\u5ee2\u589f\u90fd\u5e02\u5165\u53e3', petra_sandhell: '\u6c99\u5730\u7344', time_room: '\u6642\u5149\u5c4b'
  };
  var ok = function () { try { return typeof CARD_REGIONS !== 'undefined' && typeof CARD_REGION_MOBS !== 'undefined' && typeof DB !== 'undefined'; } catch (e) { return false; } };
  
  var OLD = null;
  var snapOld = function () { if (OLD || !ok()) return; OLD = {}; CARD_REGIONS.forEach(function (r) { OLD[r.key] = (CARD_REGION_MOBS[r.key] || []).slice(); }); };
  var done = {};
  var reg = function (rk, mk) {
    var tag = rk + '|' + mk; if (done[tag]) return false;
    var pool = DB.maps[mk]; if (!pool || !pool.length) return false;
    done[tag] = 1;
    var names = CARD_REGION_MOBS[rk] = CARD_REGION_MOBS[rk] || [], added = false;
    var one = function (mid, mob) {
      var nm = mob.n; if (!nm) return;
      if (names.indexOf(nm) < 0) { names.push(nm); added = true; }
      if (!CARD_MOB_INFO[nm]) {
        CARD_MOB_INFO[nm] = { id: mid, mob: mob };
        CARD_TIERS.forEach(function (ct) {
          DB.items[cardId(nm, ct.t)] = { n: nm + ' \u7684' + ct.sfx, type: 'misc', eff: 'card', cardTier: ct.t, cardMob: nm, c: ct.col, img: ct.img, p: ct.price, gachaWeight: ct.weight,
            d: '\u602a\u7269\u5361\u7247\u3002\u4f7f\u7528\u4ee5\u5728\u5361\u7247\u6536\u96c6\u518a\u4e2d\u767b\u9304\u300c' + nm + '\u300d\uff08' + ct.sfx + '\u6548\u679c\uff09\u3002' };
        });
      }
      (CARD_MOB_REGIONS[nm] = CARD_MOB_REGIONS[nm] || []); if (CARD_MOB_REGIONS[nm].indexOf(rk) < 0) CARD_MOB_REGIONS[nm].push(rk);
      (CARD_MOB_MAPS[nm] = CARD_MOB_MAPS[nm] || []); if (CARD_MOB_MAPS[nm].indexOf(mk) < 0) CARD_MOB_MAPS[nm].push(mk);
    };
    pool.forEach(function (mid) {
      var mob = DB.mobs[mid]; if (!mob || !mob.n || mob.race === '\u8840\u76df' || mob.race === '\u5efa\u7bc9') return;
      if (mob.boss) return;   
      one(mid, mob);
      var seen = {}; seen[mid] = 1; var t = mob.transformTo;
      while (t && DB.mobs[t] && DB.mobs[t].n && !seen[t]) { seen[t] = 1; one(t, DB.mobs[t]); t = DB.mobs[t].transformTo; }
    });
    if (NAMES[mk] && typeof _CARD_MAP_NAMES !== 'undefined' && !_CARD_MAP_NAMES[mk]) _CARD_MAP_NAMES[mk] = NAMES[mk];
    if (added) names.sort(function (a, b) { return ((CARD_MOB_INFO[a].mob.lv) || 0) - ((CARD_MOB_INFO[b].mob.lv) || 0); });
    return added;
  };
  var ensure = function () {
    if (!ok()) return;
    snapOld();
    NEW.forEach(function (r) { if (!CARD_REGIONS.some(function (x) { return x.key === r.key; })) { CARD_REGIONS.push({ key: r.key, name: r.name, stat: r.stat, vals: r.vals, maps: r.maps.slice() }); } });
    Object.keys(ADD).forEach(function (rk) { ADD[rk].forEach(function (mk) { if (reg(rk, mk)) { var R = CARD_REGIONS.find(function (x) { return x.key === rk; }); if (R && Array.isArray(R.maps) && R.maps.indexOf(mk) < 0) R.maps.push(mk); } }); });
    NEW.forEach(function (r) { r.maps.forEach(function (mk) { reg(r.key, mk); }); });
  };
  
  
  var keepFor = function (p, base) {
    if (!p || !OLD || !base) return null;
    var k = p.cardRegionKeep;
    if (!k || k.v !== 1 || k.who !== p) {
      if (!k || k.v !== 1) {
        k = { v: 1, t: {} };
        Object.keys(ADD).forEach(function (rk) {
          var cur = CARD_REGION_MOBS[rk]; if (!OLD[rk]) return;
          CARD_REGION_MOBS[rk] = OLD[rk];
          try { var t = Number(base(rk)) || 0; if (t > 0) k.t[rk] = t; } catch (e) {}
          CARD_REGION_MOBS[rk] = cur;
        });
        p.cardRegionKeep = k;
      }
      try { Object.defineProperty(k, 'who', { value: p, enumerable: false, configurable: true, writable: true }); } catch (e) {}
    }
    return k.t;
  };
  var wrapTier = function () {
    var o = W.cardRegionTier; if (typeof o !== 'function' || o.__afkCR) return;
    var f = function (key) {
      var v = o.apply(this, arguments);
      try { var p = typeof player !== 'undefined' ? player : null, t = keepFor(p, o); if (t && t[key] > v) v = t[key]; } catch (e) {}
      return v;
    };
    f.__afkCR = true; W.cardRegionTier = f;
    try { (0, eval)('cardRegionTier = window.cardRegionTier'); } catch (e) {}
  };
  ensure(); wrapTier();
  W.addEventListener('load', function () { ensure(); wrapTier(); setTimeout(ensure, 3000); });
  if (typeof W.loadGame === 'function') {
    var oLoad = W.loadGame;
    W.loadGame = function () { try { ensure(); } catch (e) {} var r = oLoad.apply(this, arguments); try { if (typeof cardRegionTier === 'function') cardRegionTier('oren'); } catch (e) {} return r; };
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  }
  W.__afkCardRegions = { ensure: ensure, ADD: ADD, NEW: NEW };
  try { console.log('[AFK-cardregions] \u5df2\u555f\u7528\uff1a\u602a\u7269\u5361\u518a\u88dc\u4e0a\u65b0\u5730\u5340\u8207\u526f\u672c'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-cardregions.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  var tk = function () { return (typeof state !== 'undefined' && state && state.ticks) || 0; };
  var rift = function () { try { return typeof W.__afkDimRiftOn === 'function' && !!W.__afkDimRiftOn(); } catch (e) { return false; } };
  var dream = function () { try { return !!(W.__afkDreamHell && W.__afkDreamHell.on && W.__afkDreamHell.on()); } catch (e) { return false; } };
  var CFG = {
    rift: { barrier: 0.15, death: 0.10, deathFast: 0.15, bossDr: 0.05, mobDeath: 0.05, mobShield: 0.10 },
    dream: { barrier: 0.10, death: 0.05, deathFast: 0.08, bossDr: 0.03, mobDeath: 0.03, mobShield: 0.05 }
  };
  
  var soloFb = function () { try { var F = W.__afkFinalBoss; return !!(F && F.mode && (F.mode() === 'solo' || F.mode() === 'practice') && typeof state !== 'undefined' && state._afkFinalSpawned); } catch (e) { return false; } };
  var mode = function () { var p = P(); if (!p || p.classicMode || soloFb()) return null; return rift() ? CFG.rift : dream() ? CFG.dream : null; };
  var enemy = function (m) { return !!(m && m.curHp != null && !m._isAlly && !m._allyName && m.race !== '\u5efa\u7bc9' && m.race !== '\u8840\u76df' && !m._dummy && !m.afkRaid); };   
  var inTown = function () { try { return typeof mapState !== 'undefined' && /^town_/.test(String(mapState.current || '')); } catch (e) { return true; } };
  var log = function (h) { try { if (typeof logCombat === 'function' && !(typeof state !== 'undefined' && state.ff)) logCombat(h, 'enemy'); } catch (e) {} };
  
  var LVC = {};
  var mapLv = function () {
    var k = String((typeof mapState !== 'undefined' && mapState.current) || ''); if (LVC[k] != null) return LVC[k];
    var pool = (typeof DB !== 'undefined' && DB.maps && DB.maps[k]) || [], mx = 0;
    pool.forEach(function (id) { var m = DB.mobs[id]; if (m && !m.boss) mx = Math.max(mx, N(m.lv)); });
    return (LVC[k] = mx);
  };
  var members = function () { var p = P(), out = []; if (!p) return out; if (!p.dead && p.hp > 0) out.push(p); GiranPartyView.combatAllies(p).forEach(function (a) { if (a && !a._downed && N(a.curHp) > 0) out.push(a); }); return out; };
  var hurtAll = function (pct) {
    var p = P(); members().forEach(function (x) {
      var mx = x === p ? N(p.mhp) : N(x.mhp), dmg = Math.floor(mx * pct * (typeof W.__afkRecoilMult === 'function' ? (N(W.__afkRecoilMult(x)) || 1) : 1));   
      if (!(dmg > 0)) return;
      if (x === p) p.hp = Math.max(1, N(p.hp) - dmg); else x.curHp = Math.max(1, N(x.curHp) - dmg);
    });
  };
  var shieldOf = function (m) { return N(m._rrShield); };
  
  
  
  
  var RCV = { v2: true, win: 20, dur: 50,
    rift: { first: 0.05, inc: 0.01, cap: 0.10, dps: 0.03 },
    dream: { first: 0.03, inc: 0.006, cap: 0.06, dps: 0.018 },
    n: 0, until: 0, cur: [], layers: 0, stat: { kills: 0, hits: 0, pct: 0 } };
  var rcvCfg = function () { return rift() ? RCV.rift : RCV.dream; };
  
  
  RCV.per = 1000; RCV.step = 0.1; RCV.maxMult = 5;
  var rcvMult = function () { return Math.min(RCV.maxMult, 1 + RCV.step * Math.floor(RCV.layers / RCV.per)); };
  var rcvKill = function () { if (!RCV.n) RCV.until = tk() + RCV.win; RCV.n++; RCV.layers++; RCV.stat.kills++; };
  
  (W.__afkStatusExtra = W.__afkStatusExtra || []).push(function () {
    if (!RCV.v2 || !RCV.layers || !mode()) return null;
    var t = tk(), c = rcvCfg(), sum = 0, last = 0;
    RCV.cur.forEach(function (e) { if (e.until > t) { sum += e.ps; last = Math.max(last, e.until); } });
    var mu = rcvMult(), ps = Math.min(c.dps * mu, sum), act = ps > 0;
    return { t: '\u81e8\u7d42\u8a5b\u5492 ×' + RCV.layers.toLocaleString(), c: act ? 'text-rose-400' : 'text-slate-400',
      ti: '\u9019\u4e00\u8d9f\u6253\u5012\u7684 70 \u7b49\u4ee5\u4e0a\u5c0f\u602a\u6703\u7559\u4e0b\u81e8\u7d42\u8a5b\u5492\uff08\u56de\u6751\u6e05\u9664\uff09\u3002\u6bcf 1000 \u5c64\uff0c\u5c0f\u602a\u5012\u4e0b\u7684\u53cd\u566c ×1.1\uff0c\u6700\u591a ×5' + (mu > 1 ? '\uff08\u76ee\u524d ×' + (Math.round(mu * 10) / 10) + '\uff09' : '') + '\u3002' + (act ? '\u73fe\u5728\u6bcf\u79d2\u6263\u5168\u968a\u6700\u5927 HP ' + (Math.round(ps * 1000) / 10) + '%\uff0c\u9084\u5269 ' + Math.ceil((last - t) / 10) + ' \u79d2\u3002' : '\u76ee\u524d\u6c92\u6709\u5728\u6263\u8840\u3002') };
  });
  var rcvTick = function () {
    if (!mode() || inTown()) { RCV.n = 0; RCV.cur.length = 0; RCV.layers = 0; return; }
    var t = tk(), c = rcvCfg();
    var mu = rcvMult();
    if (RCV.n && t >= RCV.until) { var pc = Math.min(c.cap, c.first + c.inc * (RCV.n - 1)) * mu; RCV.cur.push({ ps: pc * 10 / RCV.dur, until: t + RCV.dur }); RCV.n = 0; }
    if (!RCV.cur.length || t % 10) return;
    var sum = 0; RCV.cur = RCV.cur.filter(function (e) { if (e.until > t) { sum += e.ps; return true; } return false; });
    var d = Math.min(c.dps * mu, sum); if (d > 0) { hurtAll(d); RCV.stat.hits++; RCV.stat.pct += d; }
  };
  var bindRcv = function () { var X = W.__afkProc; if (X && X.on && !bindRcv.done) { X.on('tick', rcvTick); bindRcv.done = true; } };
  bindRcv(); W.addEventListener('load', function () { setTimeout(bindRcv, 200); });
  
  
  var ZW = { why: '', at: 0 };
  var zeroMark = W.__afkZeroMark = function (why) { ZW.why = String(why || ''); ZW.at = Date.now(); };
  var ZRX = /\u9020\u6210\s*((?:<[^>]*>)*)\s*0\s*((?:<\/[^>]*>)*)\s*\u9ede(\u9b54\u6cd5)?\u50b7\u5bb3/;
  if (typeof W.logCombat === 'function' && !W.logCombat.__afkZero) {
    var oLC = W.logCombat;
    var fLC = function (msg) {
      try {
        if (ZW.why && typeof msg === 'string' && Date.now() - ZW.at <= 30 && ZRX.test(msg)) {
          var a = Array.prototype.slice.call(arguments);
          a[0] = msg.replace(ZRX, function (all) { return all + '<span style="color:#93c5fd">\uff08\u88ab\u64cb\u4e0b\uff1a' + ZW.why.replace(/[<>&]/g, '') + '\uff09</span>'; });
          return oLC.apply(this, a);
        }
      } catch (e) {}
      return oLC.apply(this, arguments);
    };
    fLC.__afkZero = true; W.logCombat = fLC;
    try { (0, eval)('logCombat = window.logCombat'); } catch (e) {}
  }
  
  var scan = function () {
    var c = mode(); if (!c || inTown()) return;
    var t = tk(), L = (typeof mapState !== 'undefined' && mapState.mobs) || [], lv = null;
    for (var i = 0; i < L.length; i++) {
      var m = L[i]; if (!enemy(m) || m._dead || m.curHp <= 0) continue;
      if (!m._rrBorn) {
        m._rrBorn = t || 1;
        if (m.boss) { m._rrShield = m._rrShieldMax = Math.floor(N(m.hp) * c.barrier); m._rrBar = 1; log('<span class="font-bold" style="color:#93c5fd">\u3010\u9b54\u6cd5\u5c4f\u969c\u3011</span>' + (m.n || '\u738b') + ' \u5f35\u958b\u4e86\u5c4f\u969c\uff08' + Math.round(c.barrier * 100) + '% \u6700\u5927 HP\uff09\u3002'); }
        else { if (lv === null) lv = mapLv(); if (lv >= 70) m._rrShield = m._rrShieldMax = Math.floor(N(m.hp) * c.mobShield); }
      } else if (m.boss && m._rrBar === 1 && t - m._rrBorn >= 600) {
        m._rrBar = 2; m._rrShield = m._rrShieldMax = shieldOf(m) + Math.floor(N(m.hp) * c.barrier);
        log('<span class="font-bold" style="color:#93c5fd">\u3010\u9b54\u6cd5\u5c4f\u969c\u3011</span>' + (m.n || '\u738b') + ' \u518d\u6b21\u5f35\u958b\u5c4f\u969c\u3002');
      }
    }
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var t0 = tk(), r = oTick.apply(this, arguments); try { if (tk() !== t0) scan(); } catch (e) {} return r; };
  }
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function () { var r = oSpawn.apply(this, arguments); try { scan(); } catch (e) {} return r; };
    try { (0, eval)('spawnMob = window.spawnMob'); } catch (e) {}
  }
  
  var hookDmg = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.damage.__afkRR || C.__hkRR) return;   
    var o = C.damage;
    var f = function (actor, target, amount, opt) {
      var v = o.apply(this, arguments);
      try {
        var c = mode(); if (!c || !(v > 0) || !enemy(target)) return v;
        try { onHit(actor, target, opt); } catch (e) {}
        if (target.boss && !(opt && opt.kind === 'true')) v = Math.max(1, Math.floor(v * (1 - c.bossDr)));
        var s = shieldOf(target);
        if (s > 0) {
          
          var bk = SV.brk(target), pen = SV.pen(target), toS = pen ? v * 0.5 : v, hpPart = v - toS, mul = 1 + bk;
          var a = Math.min(s, toS * mul); target._rrShield = s - a;
          W.giranShieldImpact?.(target, a);
          v = Math.floor(hpPart + Math.max(0, toS - a / mul)); if (!(v > 0)) zeroMark('\u8b77\u76fe\u5438\u6536 ' + Math.floor(a).toLocaleString());
          if (target._rrShield <= 0) { if (target.boss) log('<span style="color:#93c5fd">' + (target.n || '\u738b') + ' \u7684\u5c4f\u969c\u7834\u4e86\u3002</span>'); }
          else if (tk() >= (target._rrAbsLog || 0)) { target._rrAbsLog = tk() + 50; log('<span style="color:#93c5fd">\u3010' + (target.boss ? '\u9b54\u6cd5\u5c4f\u969c' : '\u8b77\u76fe') + '\u3011' + (target.n || '\u602a\u7269') + ' \u7684\u8b77\u76fe\u5438\u6536\u4e86\u50b7\u5bb3\uff08\u9084\u5269 ' + Math.ceil(target._rrShield).toLocaleString() + '\uff09\u3002</span>'); }   
        }
      } catch (e) {}
      return v;
    };
    f.__afkRR = true; C.damage = f; C.__hkRR = true;
  };
  hookDmg(); W.addEventListener('load', function () { hookDmg(); setTimeout(hookDmg, 2000); });
  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = null; try { m = mapState.mobs[idx]; } catch (e) {}
      var r = oKill.apply(this, arguments);
      try {
        var c = mode();
        if (c && enemy(m) && (m._dead || N(m.curHp) <= 0) && !m._rrDeathDone && !inTown()) {
          m._rrDeathDone = 1;
          if (m.boss) {
            var fast = m._rrBorn && tk() - m._rrBorn <= 300, pct = fast ? c.deathFast : c.death;
            hurtAll(pct);
            log('<span class="font-bold" style="color:#fca5a5">\u3010\u81e8\u7d42\u7684\u53cd\u566c\u3011</span>' + (m.n || '\u738b') + ' \u5012\u4e0b\u6642\u53cd\u566c\u5168\u968a\uff1a\u6700\u5927 HP \u2212' + Math.round(pct * 100) + '%' + (fast ? '\uff0830 \u79d2\u5167\u64ca\u5012\uff09' : '') + '\u3002');
          } else if (mapLv() >= 70) { if (RCV.v2) rcvKill(); else { hurtAll(c.mobDeath); RCV.stat.kills++; RCV.stat.hits++; RCV.stat.pct += c.mobDeath; } }
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('killMob = window.killMob'); } catch (e) {}
  }
  
  
  
  
  
  var BRK_SK = { sk_cancel: 1, sk_dark_armorbreak: 1, sk_illu_crush: 1, sk_disintegrate: 1, sk_weaken: 1 };
  var PEN_SK = { sk_elf_triple: 1, sk_dragon_deathlightning: 1, sk_dark_crit: 1 };
  var SV = {
    brk: function (m) { var o = m && m._svBrk, t = tk(), n = 0; if (!o) return 0; for (var k in o) if (o[k] > t) n += 0.20; return Math.min(0.5, n); },
    pen: function (m) { return !!(m && (m._svPen || 0) > tk()); },
    addBrk: function (m, src) { if (!m || m._dead) return; (m._svBrk = m._svBrk || {})[src] = tk() + 80; },
    addPen: function (m) { if (!m || m._dead) return; m._svPen = tk() + 50; }
  };
  var skKey = function (sk) { if (typeof sk === 'string') return sk; if (!sk || typeof DB === 'undefined') return ''; if (sk.id && DB.skills[sk.id] === sk) return sk.id; for (var k in BRK_SK) if (DB.skills[k] === sk) return k; for (var j in PEN_SK) if (DB.skills[j] === sk) return j; return ''; };
  var curTarget = function () { try { var m = mapState.mobs[mapState.targetIdx]; return m && !m._dead && m.curHp > 0 ? m : null; } catch (e) { return null; } };
  var onCast = function (sk) { var k = skKey(sk); if (!k || !(BRK_SK[k] || PEN_SK[k])) return; var m = curTarget(); if (!m) return; if (BRK_SK[k]) SV.addBrk(m, k); if (PEN_SK[k]) SV.addPen(m); };
  var wrapCast = function (name, idx) {
    var o = W[name]; if (typeof o !== 'function' || o.__afkSV) return;
    var f = function () { var r = o.apply(this, arguments); try { if (r !== false && r != null && r !== 0) onCast(arguments[idx]); } catch (e) {} return r; };
    f.__afkSV = true; W[name] = f; try { (0, eval)(name + ' = window.' + name); } catch (e) {}
  };
  wrapCast('castSkill', 0); ['allyCastMagic', 'allyCastNonDamage', 'allyCastPhysicalSkill', 'allyCastCrush', 'allyCastFixedStatus'].forEach(function (n) { wrapCast(n, 1); });
  var party = function (a) { var p = P(); return !!(a && p && (a === p || (p.allies || []).indexOf(a) >= 0)); };
  var preciseOn = function () { var p = P(); if (!p) return false; if (p.buffs && (p.buffs.sk_royal_precise || 0) > 0) return true; return GiranPartyView.combatAllies(p).some(function (a) { return a && a.buffs && (a.buffs.sk_royal_precise || 0) > 0; }); };
  var wpnOf = function (a) { var w = a && a.eq && (a.eq.wpn || a.eq.weapon); return w && typeof DB !== 'undefined' ? DB.items[w.id] && { id: w.id, d: DB.items[w.id] } : null; };
  var bluntRelic = function (w) { if (!w || !w.d.relic) return false; try { return (getWeaponTags(w.id) || []).some(function (t) { return /\u920d\u5668/.test(t); }); } catch (e) { return false; } };
  var penRelic = function (w) { return !!(w && w.d.relic && (w.d.eff === 'pierce' || w.d.alsoPierce || w.d.ignHardSkin)); };
  var petSrc = function () { try { return typeof _combatSrc !== 'undefined' && _combatSrc === 'pet'; } catch (e) { return false; } };
  var petCasting = false;
  var onHit = function (actor, target, opt) {
    if (!enemy(target) || !party(actor)) return;
    if (preciseOn()) SV.addPen(target);
    if (petSrc()) { if (petCasting) SV.addPen(target); return; }   
    var k = opt && opt.kind; if (k !== 'melee' && k !== 'ranged') return;
    var w = wpnOf(actor); if (!w) return;
    if (penRelic(w)) SV.addPen(target);
    if (bluntRelic(w) && Math.random() < 0.20) SV.addBrk(target, 'blunt');
  };
  
  if (typeof W.petCastSkill === 'function' && !W.petCastSkill.__afkSV) {
    var oPet = W.petCastSkill;
    var fPet = function (p, d, target) {
      var st = target && target.st, w0 = st ? Number(st.weaken) || 0 : 0, d0 = st ? Number(st.disease) || 0 : 0, r;
      petCasting = true;
      try { r = oPet.apply(this, arguments); } finally { petCasting = false; }
      try { var s1 = target && target.st; if (s1 && enemy(target) && ((Number(s1.weaken) || 0) > w0 || (Number(s1.disease) || 0) > d0)) SV.addBrk(target, 'pet'); } catch (e) {}
      return r;
    };
    fPet.__afkSV = true; W.petCastSkill = fPet; try { (0, eval)('petCastSkill = window.petCastSkill'); } catch (e) {}
  }
  W.__afkShieldVuln = { SV: SV, BRK_SK: BRK_SK, PEN_SK: PEN_SK, onHit: onHit };

  
  var fmtK = function (n) { n = Math.ceil(n); return n >= 1e8 ? (Math.round(n / 1e7) / 10) + '\u5104' : n >= 1e4 ? (Math.round(n / 1e3) / 10) + '\u842c' : n.toLocaleString(); };
  var paintShields = function () {
    if (typeof state !== 'undefined' && state.ff) return;
    var L = (typeof mapState !== 'undefined' && mapState.mobs) || [];
    for (var i = 0; i < L.length; i++) {
      var m = L[i]; if (!m || !m.uid) continue;
      var el = document.querySelector('.mob-target[data-uid="' + m.uid + '"]'); if (!el) continue;
      var host = el.giranHead || el, box = host.querySelector('.afk-rr-sh'), s = shieldOf(m);
      if (!(s > 0) || m._dead || !_showMobHp) { if (box) box.remove(); continue; }
      var mx = Math.max(s, N(m._rrShieldMax) || s), w = Math.max(2, Math.round(s / mx * 100));
      if (!box) {
        var bar = el.querySelector('.mob-hp-bar'); if (!bar) continue;
        box = document.createElement('div'); box.className = 'afk-rr-sh';
        box.style.cssText = 'display:flex;flex-direction:column;align-items:center;margin:-2px 0 2px;pointer-events:none';
        box.innerHTML = '<div style="width:50px;height:3px;background:#1e293b;border-radius:2px;overflow:hidden"><div class="afk-rr-shf" style="height:100%;background:#60a5fa"></div></div><div class="afk-rr-sht" style="font-size:10px;line-height:12px;color:#93c5fd;font-weight:700;text-shadow:0 0 3px #000"></div>';
        if (host === el) bar.after(box); else host.append(box);
      }
      box.querySelector('.afk-rr-shf').style.width = w + '%';
      var bk = SV.brk(m), t = '\ud83d\udee1 ' + fmtK(s) + (bk > 0 ? ' \u788e\u76fe+' + Math.round(bk * 100) + '%' : '') + (SV.pen(m) ? ' \u7a7f\u900f' : ''), tx = box.querySelector('.afk-rr-sht');
      if (tx.textContent !== t) { tx.textContent = t; box.title = '\u8b77\u76fe\u9084\u5269 ' + Math.ceil(s).toLocaleString() + '\uff0f' + Math.ceil(mx).toLocaleString() + '\uff08\u6253\u6389\u8b77\u76fe\u524d\uff0c\u50b7\u5bb3\u90fd\u88ab\u5b83\u5438\u6536\uff09'; }
    }
  };
  if (typeof W._renderMobsImpl === 'function') {
    var oRM = W._renderMobsImpl;
    W._renderMobsImpl = function () { var r = oRM.apply(this, arguments); try { paintShields(); } catch (e) {} return r; };
    try { (0, eval)('_renderMobsImpl = window._renderMobsImpl'); } catch (e) {}
  }
  setInterval(function () { try { if (mode()) paintShields(); } catch (e) {} }, 500);   
  W.__afkRiftRules = { CFG: CFG, mode: mode, mapLv: mapLv, RCV: RCV };
  try { console.log('[AFK-riftrules] \u5df2\u555f\u7528\uff1a\u6b21\u5143\u88c2\u7e2b\uff0f\u5922\u57df\u93e1\u7684\u738b\u5c4f\u969c\u3001\u6b7b\u4ea1\u53cd\u566c\u3001\u738b\u6e1b\u50b7\u300170 \u7b49\u4ee5\u4e0a\u5c0f\u602a'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-riftrules.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (s) { return typeof clanEsc === 'function' ? clanEsc(s) : String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var after = function () {
    if (typeof SAVE_SLOT_MAX !== 'undefined' && typeof _clanScanCache !== 'undefined') try { _clanScanCache.at = 0; } catch (e) {}
    try { clanSyncCurrentPlayer(); } catch (e) {}
    if (typeof saveGame === 'function') saveGame();
    if (typeof updateUI === 'function') updateUI();
    try { renderClanTab(); } catch (e) {}
  };
  var heirs = function (p) {
    var me = clanRoleId(p);
    return clanScanRoles(clanModeKey(p)).filter(function (r) { return r.id !== me && r.player && r.player.cls === 'royal'; });
  };
  W.afkClanTransfer = function () {
    var p = P(); if (!p || !clanIsLeaderRole(p)) { alert('\u53ea\u6709\u76df\u4e3b\u53ef\u4ee5\u8b93\u4f4d\u3002'); return; }
    var sel = document.getElementById('afk-clan-heir'); var id = sel ? sel.value : '';
    var r = heirs(p).filter(function (x) { return x.id === id; })[0];
    if (!r) { alert('\u8acb\u9078\u64c7\u8981\u63a5\u4efb\u7684\u738b\u65cf\u89d2\u8272\u3002'); return; }
    if (!confirm('\u628a\u76df\u4e3b\u8b93\u7d66\u300c' + (r.player.name || '\u738b\u65cf') + '\u300d\uff1f\n\u8b93\u4f4d\u5f8c\u4f60\u4ecd\u662f\u8840\u76df\u6210\u54e1\u3002')) return;
    var mode = clanModeKey(p), me = clanRoleId(p);
    var res = _clanWithLock(function (st) {
      var info = st.modes[mode]; if (!info) return { commit: false, error: '\u4f60\u5c1a\u672a\u52a0\u5165\u8840\u76df\u3002' };
      if (info.leaderId !== me) return { commit: false, error: '\u4f60\u5df2\u7d93\u4e0d\u662f\u76df\u4e3b\u4e86\u3002' };
      info.leaderId = r.id;
      if (!st.members[r.id]) st.members[r.id] = { mode: mode, contribution: 0, buffOn: false, buffAt: 0 };
      return {};
    });
    if (!res.ok) { alert(res.error || '\u8b93\u4f4d\u5931\u6557\u3002'); return; }
    if (typeof logSys === 'function') logSys('<span class="text-amber-300 font-bold">\u76df\u4e3b\u5df2\u8b93\u7d66\u300c' + esc(r.player.name || '\u738b\u65cf') + '\u300d\u3002</span>');
    after();
  };
  W.afkClanDisband = function () {
    var p = P(); if (!p || !clanIsLeaderRole(p)) { alert('\u53ea\u6709\u76df\u4e3b\u53ef\u4ee5\u89e3\u6563\u8840\u76df\u3002'); return; }
    var info = clanGetModeInfo(p); if (!info) return;
    if (!confirm('\u78ba\u5b9a\u8981\u89e3\u6563\u8840\u76df\u300c' + info.name + '\u300d\uff1f\n\u8840\u76df\u540d\u5b57\u3001\u9663\u71df\u3001\u57ce\u5821\u3001\u6240\u6709\u6210\u54e1\u7684\u8ca2\u737b\u8207\u8840\u76df\u589e\u76ca\u90fd\u6703\u6e05\u9664\uff08\u8840\u76df\u7b49\u7d1a\u4fdd\u7559\uff09\u3002')) return;
    var typed = prompt('\u518d\u78ba\u8a8d\u4e00\u6b21\uff1a\u8acb\u8f38\u5165\u8840\u76df\u540d\u5b57\u300c' + info.name + '\u300d\u624d\u6703\u89e3\u6563\u3002');
    if (typed == null) return;
    if (String(typed).trim() !== info.name) { alert('\u540d\u5b57\u4e0d\u7b26\uff0c\u6c92\u6709\u89e3\u6563\u3002'); return; }
    var mode = clanModeKey(p), me = clanRoleId(p);
    var res = _clanWithLock(function (st) {
      var cur = st.modes[mode]; if (!cur) return { commit: false, error: '\u8840\u76df\u5df2\u4e0d\u5b58\u5728\u3002' };
      if (cur.leaderId !== me) return { commit: false, error: '\u4f60\u5df2\u7d93\u4e0d\u662f\u76df\u4e3b\u4e86\u3002' };
      st.modes[mode] = null;
      Object.keys(st.members).forEach(function (id) { if (st.members[id] && st.members[id].mode === mode) delete st.members[id]; });
      return {};
    });
    if (!res.ok) { alert(res.error || '\u89e3\u6563\u5931\u6557\u3002'); return; }
    p.bloodPledge = null; p.clanName = null;
    if (typeof logSys === 'function') logSys('<span class="text-red-300 font-bold">\u8840\u76df\u300c' + esc(info.name) + '\u300d\u5df2\u89e3\u6563\u3002</span>');
    after();
  };
  var paint = function () {
    var p = P(), div = document.getElementById('tab-clan'); if (!p || !div) return;
    try {
      var walker = document.createTreeWalker(div, NodeFilter.SHOW_TEXT), n;
      while ((n = walker.nextNode())) if (n.nodeValue.indexOf('\u30fb\u8840\u76df\u4e0d\u6703\u89e3\u6563') >= 0) n.nodeValue = n.nodeValue.replace('\u30fb\u8840\u76df\u4e0d\u6703\u89e3\u6563', '');
    } catch (e) {}
    if (div.querySelector('.afk-clan-admin') || !clanGetModeInfo(p) || !clanIsLeaderRole(p)) return;
    var hs = heirs(p);
    var box = document.createElement('div');
    box.className = 'afk-clan-admin border-t border-slate-700 pt-3';
    box.innerHTML = '<div class="text-slate-100 font-bold mb-2">\u76df\u4e3b\u7ba1\u7406</div>'
      + '<div class="flex gap-2 mb-2">'
      + (hs.length ? '<select id="afk-clan-heir" class="min-w-0 flex-1 bg-slate-900 border border-slate-600 text-white px-2 py-2 rounded">' + hs.map(function (r) { return '<option value="' + esc(r.id) + '">' + esc(r.player.name || '\u738b\u65cf') + '\uff08Lv' + (r.player.lv || 1) + '\uff09</option>'; }).join('') + '</select>'
        + '<button class="btn px-3 py-2 font-bold bg-amber-800 border-amber-500 text-amber-100" onclick="afkClanTransfer()">\u8b93\u4f4d</button>'
        : '<div class="flex-1 text-slate-400 text-sm py-2">\u540c\u6a21\u5f0f\u4e0b\u6c92\u6709\u5176\u4ed6\u738b\u65cf\u89d2\u8272\u53ef\u4ee5\u63a5\u4efb\u3002</div>')
      + '</div>'
      + '<button class="btn w-full py-2 font-bold bg-red-950 border-red-700 text-red-200" onclick="afkClanDisband()">\u89e3\u6563\u8840\u76df</button>'
      + '<div class="text-xs text-slate-400 mt-2">\u8b93\u4f4d\u514d\u8cbb\u3002\u89e3\u6563\u6703\u6e05\u9664\u8840\u76df\u540d\u5b57\u3001\u9663\u71df\u3001\u57ce\u5821\u3001\u6210\u54e1\u8ca2\u737b\u8207\u589e\u76ca\uff1b\u8840\u76df\u7b49\u7d1a\u4fdd\u7559\uff0c\u4e4b\u5f8c\u53ef\u4ee5\u91cd\u65b0\u5275\u76df\u3002</div>';
    var inp = document.getElementById('clan-rename-input');
    var anchor = inp && inp.closest('.border-t');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor.nextSibling); else (div.firstElementChild || div).appendChild(box);
  };
  var hook = function () {
    if (typeof W.renderClanTab !== 'function' || W.renderClanTab.__afkAdmin) return;
    var o = W.renderClanTab;
    var f = function () { var v = o.apply(this, arguments); try { paint(); } catch (e) {} return v; };
    f.__afkAdmin = true; W.renderClanTab = f;
  };
  hook(); W.addEventListener('load', hook);
})();

}catch(e){try{console.error("[pack] afk-clanadmin.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'dmglabel', name: '\u589e\u50b7\u7a2e\u985e\u6a19\u793a', group: '\u4ecb\u9762', desc: '\u7269\u54c1\u8aaa\u660e\u88e1\u63d0\u5347\u50b7\u5bb3\u7684\u5b57\u6a23\u524d\u9762\u6a19\u4e0a\u3014\u8fd1\u6230\u3015\u3014\u9060\u7a0b\u3015\u3014\u9b54\u6cd5\u3015\u3014\u5c6c\u6027\u3015\u3014\u901a\u7528\u3015' });
  if (T && !T.enabled('dmglabel')) return;

  var RX = /(\u8fd1\/\u9060\/\u9b54\u6cd5\u7206\u64ca\u50b7\u5bb3|\u8fd1\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3|\u8fd1\u8ddd\u96e2\u50b7\u5bb3|\u8fd1\u6230\u50b7\u5bb3|\u9060\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3|\u9060\u8ddd\u96e2\u50b7\u5bb3|\u9060\u7a0b\u50b7\u5bb3|\u653b\u64ca\u9b54\u6cd5\u9020\u6210\u7684\u50b7\u5bb3|\u9b54\u6cd5\u7206\u64ca\u50b7\u5bb3|\u9b54\u6cd5\u50b7\u5bb3|\u6cd5\u8853\u50b7\u5bb3|\u984d\u5916\u9b54\u6cd5\u9ede\u6578|[\u706b\u6c34\u98a8\u5730]\u5c6c\u6027(?:\u9b54\u6cd5)?\u50b7\u5bb3|\u5c6c\u6027\u50b7\u5bb3|\u984d\u5916\u50b7\u5bb3|\u6700\u7d42\u50b7\u5bb3|\u6240\u6709\u50b7\u5bb3|\u5c0d\u982d\u76ee(?:\u9020\u6210\u7684)?\u50b7\u5bb3|\u9020\u6210\u7684\u50b7\u5bb3|\u7206\u64ca\u50b7\u5bb3)(?!\u6e1b\u514d|\u6297\u6027|\u5438\u6536)/g;
  var NO = /\u53d7\u5230|\u6e1b\u514d|\u627f\u53d7|\u53cd\u5f48|\u5438\u6536|\u62b5\u92b7|\u514d\u75ab|\u6575\u4eba|\u602a\u7269|\u5c0d\u4f60|\u4e0d\u53d7|\u4e0d\u5403|\u4e0d\u7b97|\u7121\u8996/;
  var KIND = function (w) {
    if (/^\u8fd1\/\u9060/.test(w)) return 'all';
    if (/^\u8fd1/.test(w)) return 'melee';
    if (/^\u9060/.test(w)) return 'ranged';
    if (/^[\u706b\u6c34\u98a8\u5730]\u5c6c\u6027|^\u5c6c\u6027/.test(w)) return 'ele';
    if (/\u9b54\u6cd5|\u6cd5\u8853/.test(w)) return 'magic';
    return 'all';
  };
  var NAME = { melee: '\u8fd1\u6230', ranged: '\u9060\u7a0b', magic: '\u9b54\u6cd5', ele: '\u5c6c\u6027', all: '\u901a\u7528' };
  var tagText = function (s, html) {
    return s.replace(RX, function (w, _g, off, str) {
      var pre = str.slice(Math.max(0, off - 8), off);
      if (/\u3015\s*$/.test(pre) || NO.test(pre)) return w;
      if (/^\s*(?:[\u2212\-\uff0d]|\u6b78\u96f6|\u6e1b\u534a|\u9b54\u6cd5|\u5f71\u97ff|\u7684\u50b7\u5bb3)/.test(str.slice(off + w.length, off + w.length + 4))) return w;   
      var k = KIND(w);
      return (html ? '<span class="afk-dl afk-dl-' + k + '">\u3014' + NAME[k] + '\u3015</span>' : '\u3014' + NAME[k] + '\u3015') + w;
    });
  };
  
  var tagHtml = function (h) {
    if (!h || typeof h !== 'string' || h.indexOf('\u50b7\u5bb3') < 0 && h.indexOf('\u9b54\u6cd5\u9ede\u6578') < 0) return h;
    return h.replace(/(<[^>]*>)|([^<]+)/g, function (all, tag, txt, off, str) {
      if (tag) return tag;
      if (/\u3015<\/span>$/.test(str.slice(Math.max(0, off - 8), off))) return txt.charAt(0) + tagText(txt.slice(1), true);   
      return tagText(txt, true);
    });
  };
  var css = function () {
    if (document.getElementById('afk-dl-css')) return;
    var s = document.createElement('style'); s.id = 'afk-dl-css';
    s.textContent = '.afk-dl{font-size:.85em;font-weight:700;letter-spacing:0}.afk-dl-melee{color:#fb923c}.afk-dl-ranged{color:#4ade80}.afk-dl-magic{color:#a78bfa}.afk-dl-ele{color:#fbbf24}.afk-dl-all{color:#cbd5e1}';
    (document.head || document.documentElement).appendChild(s);
  };
  try { css(); } catch (e) {}
  var hook = function () {
    var o = W.buildItemDescHTML; if (typeof o !== 'function' || o.__afkDL || o.__afkDLin) return;
    var f = function () { var r = o.apply(this, arguments); try { return tagHtml(r); } catch (e) { return r; } };
    f.__afkDL = true; W.buildItemDescHTML = f;
    try { (0, eval)('buildItemDescHTML = window.buildItemDescHTML'); } catch (e) {}
  };
  hook(); try { W.addEventListener('load', function () { hook(); setTimeout(hook, 2000); }); } catch (e) {}
  
  var SEL = '.game-tooltip,#pandora-tooltip';
  var watched = typeof WeakSet === 'function' ? new WeakSet() : null;
  var fix = function (el) { try { var h = el.innerHTML, n = tagHtml(h); if (n !== h) el.innerHTML = n; } catch (e) {} };
  var watch = function () {
    if (!watched || typeof MutationObserver !== 'function') return;
    document.querySelectorAll(SEL).forEach(function (el) {
      if (watched.has(el)) return; watched.add(el);
      var busy = false, mo = new MutationObserver(function () { if (busy) return; busy = true; fix(el); busy = false; mo.takeRecords(); });
      mo.observe(el, { childList: true, subtree: true, characterData: true });
      fix(el);
    });
  };
  setInterval(watch, 1500);
  W.__afkDmgLabel = { text: function (s) { return tagText(String(s == null ? '' : s), false); }, html: tagHtml, NAME: NAME };
})();

}catch(e){try{console.error("[pack] afk-dmglabel.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'explog', name: '\u7d93\u9a57\u65e5\u8a8c\u5206\u9801', group: '\u4ecb\u9762', desc: '\u6230\u9b25\u65e5\u8a8c\u3001\u7cfb\u7d71\u65e5\u8a8c\u65c1\u908a\u591a\u4e00\u500b\u300c\u7d93\u9a57\u65e5\u8a8c\u300d\u5206\u9801\uff1a\u6bcf\u6b21\u6253\u5012\u602a\u7269\u986f\u793a\u5f97\u5230\u591a\u5c11\u7d93\u9a57\u3001\u96e2\u4e0b\u6b21\u5347\u7d1a\u9084\u5dee\u591a\u5c11' });
  if (T && !T.enabled('explog')) return;
  var MAX = 200;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (v) { v = Number(v); return isFinite(v) ? v : 0; };
  
  var fmt = function (n) { return String(Math.max(0, Math.floor(Number(n) || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var cap = function (p) { try { return typeof W.__afkLvCap === 'function' ? W.__afkLvCap(p) : 100; } catch (e) { return 100; } };
  var req = function (lv) { try { return typeof getExpReq === 'function' ? Number(getExpReq(lv)) || 0 : 0; } catch (e) { return 0; } };
  var on = false;   
  
  var pcost = function (p, lv) { try { var C = W.LineageGrowthCore; return C.xpCost(Number(p.rebirth) || 0, req(100), lv); } catch (e) { return 0; } };
  var par = function (p) {
    try {
      var G = W.LineageGrowth, C = W.LineageGrowthCore; if (!p || !G || !C) return null;
      var g = G.read(p); if (!g || !g.paragon) return null;
      var lv = Number(g.paragon.level) || 0, mx = lv >= C.PMAX;
      return { lv: lv, xp: Number(g.paragon.xp) || 0, cost: mx ? 0 : pcost(p, lv + 1), max: mx };
    } catch (e) { return null; }
  };

  
  var mount = function () {
    if (document.getElementById('logtab-btn-exp')) return true;
    var bs = document.getElementById('logtab-btn-sys'), sl = document.getElementById('sys-log');
    if (!bs || !sl) return false;
    var b = document.createElement('button');
    b.id = 'logtab-btn-exp'; b.type = 'button'; b.className = 'logtab-btn'; b.textContent = '\u7d93\u9a57\u65e5\u8a8c';
    b.addEventListener('click', function () { show(true); });
    bs.parentNode.insertBefore(b, bs.nextSibling);
    var box = document.createElement('div');
    box.id = 'exp-log'; box.className = 'hidden flex-1 p-4 overflow-y-auto log-bg rounded-b-xl shadow-inner text-base';
    sl.parentNode.insertBefore(box, sl.nextSibling);
    return true;
  };
  var show = function (yes) {
    if (!mount()) return;
    on = !!yes;
    var box = document.getElementById('exp-log'), b = document.getElementById('logtab-btn-exp');
    if (on) {
      try { W.switchLogTab('combat'); } catch (e) {}
      on = true;
      ['combat-log', 'sys-log', 'combat-log-unlock', 'sys-log-unlock'].forEach(function (id) { var e = document.getElementById(id); if (e) e.classList.add('hidden'); });
      var pills = document.getElementById('combat-filter-pills'); if (pills) pills.classList.add('hidden');
      ['logtab-btn-combat', 'logtab-btn-sys'].forEach(function (id) { var e = document.getElementById(id); if (e) e.classList.remove('logtab-on'); });
      box.classList.remove('hidden'); b.classList.add('logtab-on'); document.body.classList.add('afk-explog-on');
      box.scrollTop = box.scrollHeight;
    } else {
      box.classList.add('hidden'); b.classList.remove('logtab-on'); document.body.classList.remove('afk-explog-on');
    }
  };
  if (typeof W.switchLogTab === 'function') {
    var oSw = W.switchLogTab;
    W.switchLogTab = function () { if (on) { on = false; var box = document.getElementById('exp-log'), b = document.getElementById('logtab-btn-exp'); if (box) box.classList.add('hidden'); if (b) b.classList.remove('logtab-on'); document.body.classList.remove('afk-explog-on'); } return oSw.apply(this, arguments); };
    try { (0, eval)('switchLogTab = window.switchLogTab'); } catch (e) {}
  }
  
  var Q = [], flushT = 0;
  var flush = function () {
    flushT = 0;
    if (!Q.length || !mount()) { if (Q.length) flushT = setTimeout(flush, 1000); return; }
    var box = document.getElementById('exp-log');
    var atBottom = on && box.scrollHeight - box.scrollTop - box.clientHeight < 40;
    var list = Q.splice(0, Q.length);
    if (list.length > MAX) list = list.slice(-MAX);
    box.insertAdjacentHTML('beforeend', list.join(''));
    while (box.children.length > MAX) box.removeChild(box.firstChild);
    if (atBottom) box.scrollTop = box.scrollHeight;
  };
  var add = function (html) {
    var row = '<div class="log-entry text-slate-100">' + html + '</div>';
    Q.push(W.GiranJournal ? W.GiranJournal.markup('exp-log',row) : row);
    if (Q.length > MAX * 2) Q.splice(0, Q.length - MAX);
    if (!flushT) flushT = setTimeout(flush, 120);
  };

  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var p = P(), m = null, wasDead = false, lv0 = 0, ex0 = 0, pg0 = par(p);
      try { m = mapState.mobs[idx]; wasDead = m && m._dead; if (p) { lv0 = Number(p.lv) || 1; ex0 = Number(p.exp) || 0; } } catch (e) {}
      var r = oKill.apply(this, arguments);
      try {
        if (!p || p !== P() || !m || wasDead || !m._dead) return r;
        var lv1 = Number(p.lv) || 1, ex1 = Number(p.exp) || 0, gain;
        if (lv1 === lv0) gain = ex1 - ex0;
        else { gain = Math.max(0, req(lv0) - ex0); for (var l = lv0 + 1; l < lv1; l++) gain += req(l); gain += ex1; }
        var name = esc(m.n || '\u602a\u7269'), atCap = lv1 >= cap(p), need = req(lv1) - ex1, pg1 = par(p);
        var pgain = 0;
        if (pg0 && pg1) { if (pg1.lv === pg0.lv) pgain = pg1.xp - pg0.xp; else { pgain = Math.max(0, pg0.cost - pg0.xp) + pg1.xp; for (var q = pg0.lv + 1; q < pg1.lv; q++) pgain += pcost(p, q + 1); } }
        if (!(gain > 0) && !(pgain > 0)) {
          
          if (!atCap) return r;
          var ref = 0;
          try { ref = Math.floor(N(m.exp) * (1 + (typeof partyExpBonusPct === 'function' ? N(partyExpBonusPct()) : 0) / 100) * (1 + (typeof dollFieldVal === 'function' ? N(dollFieldVal('expBonus')) : 0) / 100)); } catch (e) {}
          if (!(ref > 0)) return r;
          add('\u64ca\u6bba <span class="text-amber-100">' + name + '</span>\u3000\u7d93\u9a57\u53c3\u8003\u503c <b class="text-amber-200">' + fmt(ref) + '</b>' + '<br><span class="text-slate-400">\u5df2\u6eff\u7b49\uff08Lv.' + lv1 + '\uff09' + (pg1 && pg1.max ? '\uff0c\u5dd4\u5cf0\u4e5f\u5df2\u6eff' : '') + '</span>');
          return r;
        }
        
        var line = '\u64ca\u6bba <span class="text-amber-100">' + name + '</span>';
        if (gain > 0) line += '\u3000\u7372\u5f97\u7d93\u9a57 <b class="text-amber-200">' + fmt(gain) + '</b>';
        if (pgain > 0) line += '\u3000' + (gain > 0 ? '\u5dd4\u5cf0\u7d93\u9a57' : '\u7372\u5f97\u5dd4\u5cf0\u7d93\u9a57') + ' <b class="text-fuchsia-200">' + fmt(pgain) + '</b>';
        if (gain > 0 && !atCap) line += '<br><span class="text-sky-300">\u4e0b\u6b21\u5347\u7d1a\u6240\u9700 ' + fmt(need) + '\uff01</span>';
        else if (pgain > 0) line += pg1.max ? '<br><span class="text-slate-400">\u5dd4\u5cf0\u5df2\u6eff</span>' : '<br><span class="text-fuchsia-300">\u4e0b\u6b21\u5dd4\u5cf0\u5347\u7d1a\uff08P' + (pg1.lv + 1) + '\uff09\u6240\u9700 ' + fmt(pg1.cost - pg1.xp) + '\uff01</span>';
        add(line);
        if (lv1 > lv0) add('<span class="text-yellow-300 font-bold">\u5347\u7d1a\u4e86\uff01\u76ee\u524d Lv.' + lv1 + '\u3002</span>');
        if (pg0 && pg1 && pg1.lv > pg0.lv) add('<span class="text-fuchsia-300 font-bold">\u5dd4\u5cf0\u5347\u7d1a\u4e86\uff01\u76ee\u524d P' + pg1.lv + '\u3002</span>');
      } catch (e) {}
      return r;
    };
    try { (0, eval)('killMob = window.killMob'); } catch (e) {}
  }
  try { var cs = document.createElement('style'); cs.textContent = 'body.afk-explog-on #lm-log-options,body.afk-explog-on #lm-log-empty{display:none!important}'; document.head.appendChild(cs); } catch (e) {}   
  var tryMount = function () { if (!mount()) setTimeout(tryMount, 1000); };
  tryMount();
  W.__afkExpLog = { show: show, add: add };
})();

}catch(e){try{console.error("[pack] afk-explog.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var LEGACY = {"\u9b54\u6cd5\u9a0e\u58eb": ["\u706b\u7130\u6b66\u5668", "\u70c8\u708e\u6b66\u5668", "\u2605\u6975\u9053\u843d\u96f7", "\u2605\u706b\u98a8\u66b4"], "\u5b88\u8b77\u9a0e\u58eb": ["\u8056\u7d50\u754c", "\u9748\u9b42\u6607\u83ef", "\u92fc\u9435\u9632\u8b77", "\u8b77\u7532\u8eab\u8ec0"], "\u8056\u9a0e\u58eb": ["\u5168\u90e8\u6cbb\u7652\u8853", "\u6cbb\u7652\u80fd\u91cf\u98a8\u66b4", "\u8056\u6f54\u4e4b\u5149", "\u751f\u547d\u7684\u795d\u798f", "\u751f\u547d\u4e4b\u6cc9"], "\u8840\u5492\u9a0e\u58eb": ["\u2605\u5438\u8840\u9b3c\u4e4b\u543b", "\u9b54\u529b\u596a\u53d6"], "\u738b\u5ead\u8fd1\u885b": ["\u8056\u7d50\u754c", "\u5927\u5730\u5c4f\u969c", "\u5f37\u529b\u52a0\u901f\u8853"], "\u98a8\u8a93\u528d\u885b": ["\u98a8\u4e4b\u75be\u8d70", "\u9ad4\u80fd\u6fc0\u767c", "\u2605\u9f8d\u6372\u98a8"], "\u79d8\u5178\u528d\u4f7f": ["\u9b54\u6cd5\u76f8\u6d88\u8853", "\u9b54\u6cd5\u5c01\u5370", "\u2605\u96f7\u9706\u98a8\u66b4"], "\u8755\u6bd2\u5f71\u885b": ["\u9644\u52a0\u5287\u6bd2", "\u6697\u5f71\u9583\u907f", "\u96d9\u91cd\u7834\u58de", "\u2605\u6697\u5f71\u885d\u64ca"], "\u8840\u6012\u72c2\u6230\u58eb": ["\u72c2\u66b4\u8853", "\u71c3\u71d2\u9b25\u5fd7", "\u96d9\u91cd\u7834\u58de"], "\u9f8d\u8a9e\u9023\u5203": ["\u96d9\u91cd\u7834\u58de", "\u2605\u6703\u5fc3\u4e00\u64ca", "\u5f37\u529b\u52a0\u901f\u8853"], "\u93e1\u5fc3\u9a0e\u58eb": ["\u93e1\u53cd\u5c04", "\u9b54\u6cd5\u5c4f\u969c", "\u93e1\u50cf", "\u6cf0\u5766\uff1a\u9b54\u6cd5", "\u6cf0\u5766\uff1a\u5ca9\u77f3", "\u75bc\u75db\u7684\u6b61\u6109"], "\u5f81\u670d\u541b\u4e3b": ["\u72c2\u66b4\u8853", "\u5f37\u529b\u52a0\u901f\u8853", "\u4ea1\u547d\u4e4b\u5f92", "\u2605\u70c8\u708e\u8853"], "\u5b88\u8a93\u541b\u4e3b": ["\u8056\u7d50\u754c", "\u9748\u9b42\u6607\u83ef", "\u5927\u5730\u5c4f\u969c", "\u8b77\u7532\u8eab\u8ec0"], "\u5149\u8f1d\u541b\u4e3b": ["\u5168\u90e8\u6cbb\u7652\u8853", "\u6cbb\u7652\u80fd\u91cf\u98a8\u66b4", "\u8056\u6f54\u4e4b\u5149", "\u751f\u547d\u7684\u795d\u798f", "\u751f\u547d\u4e4b\u6cc9"], "\u566c\u8840\u66b4\u541b": ["\u2605\u5438\u8840\u9b3c\u4e4b\u543b", "\u9b54\u529b\u596a\u53d6"], "\u738b\u76fe\u7d71\u5e25": ["\u8056\u7d50\u754c", "\u92fc\u9435\u9632\u8b77", "\u5805\u56fa\u9632\u8b77", "\u53cd\u64ca\u5c4f\u969c"], "\u68ee\u5ead\u9818\u4e3b": ["\u98a8\u4e4b\u795e\u5c04", "\u7cbe\u6e96\u5c04\u64ca", "\u751f\u547d\u4e4b\u6cc9", "\u2605\u4e09\u91cd\u77e2", "\u2605\u7cbe\u9748\u4e4b\u6688"], "\u738b\u5ead\u5492\u5e2b": ["\u9b54\u6cd5\u76f8\u6d88\u8853", "\u9b54\u6cd5\u5c01\u5370", "\u2605\u706b\u98a8\u66b4", "\u2605\u96f7\u9706\u98a8\u66b4"], "\u591c\u51a0\u541b\u4e3b": ["\u9644\u52a0\u5287\u6bd2", "\u6697\u96b1\u8853", "\u96d9\u91cd\u7834\u58de", "\u71c3\u71d2\u9b25\u5fd7", "\u2605\u6697\u5f71\u885d\u64ca"], "\u6230\u65d7\u66b4\u541b": ["\u72c2\u66b4\u8853", "\u5c16\u523a\u76d4\u7532", "\u9ad4\u9b44\u5f37\u5065\u8853", "\u6cf0\u5766\uff1a\u5ca9\u77f3"], "\u9f8d\u8a93\u738b": ["\u5f37\u529b\u52a0\u901f\u8853", "\u5c6c\u6027\u9632\u79a6", "\u9f8d\u4e4b\u8b77\u93a7", "\u2605\u6d41\u661f\u96e8"], "\u93e1\u5ef7\u4e4b\u4e3b": ["\u93e1\u53cd\u5c04", "\u93e1\u50cf", "\u9b54\u6cd5\u5c4f\u969c", "\u3014\u5e7b\u89ba\u4e09\u4ef6\u7d44\u3015"], "\u98a8\u77e2\u904a\u4fe0": ["\u5f37\u529b\u52a0\u901f\u8853", "\u8ff4\u907f\u63d0\u5347", "\u7cbe\u6e96\u76ee\u6a19", "\u2605\u9f8d\u6372\u98a8"], "\u56db\u5b63\u8a60\u8005": ["\u2605\u6d41\u661f\u96e8", "\u2605\u5bd2\u51b0\u5c16\u523a", "\u2605\u96f7\u9706\u98a8\u66b4", "\u2605\u9707\u88c2\u8853"], "\u9748\u5951\u4f7f": ["\u53ec\u559a\u8853", "\u9020\u5c4d\u8853", "\u9ad4\u529b\u56de\u5fa9\u8853", "\u9b54\u6cd5\u5c4f\u969c"], "\u8840\u6708\u8a60\u8005": ["\u2605\u5438\u8840\u9b3c\u4e4b\u543b", "\u9b54\u529b\u596a\u53d6"], "\u68ee\u6797\u76fe\u885b": ["\u8056\u7d50\u754c", "\u5805\u56fa\u9632\u8b77", "\u53cd\u64ca\u5c4f\u969c", "\u8b77\u7532\u8eab\u8ec0"], "\u738b\u5ead\u904a\u4fe0": ["\u72c2\u66b4\u8853", "\u5f37\u529b\u52a0\u901f\u8853", "\u5168\u90e8\u6cbb\u7652\u8853", "\u7cbe\u6e96\u76ee\u6a19"], "\u661f\u5f26\u8853\u5e2b": ["\u2605\u706b\u98a8\u66b4", "\u2605\u51b0\u96ea\u66b4", "\u2605\u96f7\u9706\u98a8\u66b4", "\u2605\u7a76\u6975\u5149\u88c2\u8853"], "\u6697\u6797\u7375\u624b": ["\u9644\u52a0\u5287\u6bd2", "\u6697\u96b1\u8853", "\u6697\u5f71\u9583\u907f", "\u8ff4\u907f\u63d0\u5347", "\u2605\u6697\u5f71\u885d\u64ca"], "\u8352\u91ce\u6230\u5f13": ["\u72c2\u66b4\u8853", "\u71c3\u71d2\u9b25\u5fd7", "\u9ad4\u9b44\u5f37\u5065\u8853", "\u6cf0\u5766\uff1a\u5b50\u5f48"], "\u9f8d\u9c57\u5c04\u624b": ["\u5f31\u5316\u8853", "\u96d9\u91cd\u7834\u58de", "\u2605\u7834\u58de\u76d4\u7532", "\u2605\u596a\u547d\u4e4b\u96f7"], "\u93e1\u7fbd\u5e7b\u5c04": ["\u93e1\u53cd\u5c04", "\u93e1\u50cf", "\u5c08\u6ce8", "\u9b54\u6cd5\u5c4f\u969c"], "\u5967\u8853\u8ce2\u8005": ["\u80fd\u91cf\u6fc0\u767c", "\u70c8\u7130\u4e4b\u9b42", "\u5c6c\u6027\u4e4b\u706b", "\u2605\u6c61\u6fc1\u4e4b\u6c34"], "\u661f\u8f1d\u5c0e\u5e2b": ["\u751f\u547d\u7684\u795d\u798f", "\u751f\u547d\u4e4b\u6cc9", "\u5927\u5730\u7684\u795d\u798f", "\u4e16\u754c\u6a39\u7684\u547c\u559a"], "\u4ea1\u9748\u53ec\u559a\u5e2b": ["\u53ec\u559a\u5f37\u529b\u5c6c\u6027\u7cbe\u9748", "\u9644\u52a0\u5287\u6bd2", "\u2605\u9a5a\u609a\u6b7b\u795e", "\u3014\u5e7b\u89ba\u4e09\u4ef6\u7d44\u3015"], "\u8840\u5492\u8853\u58eb": ["\u2605\u5438\u8840\u9b3c\u4e4b\u543b", "\u9b54\u529b\u596a\u53d6"], "\u7b26\u7532\u8ce2\u8005": ["\u92fc\u9435\u9632\u8b77", "\u5805\u56fa\u9632\u8b77", "\u53cd\u64ca\u5c4f\u969c", "\u8b77\u7532\u8eab\u8ec0", "\u6cf0\u5766\uff1a\u9b54\u6cd5"], "\u661f\u51a0\u5c0e\u5e2b": ["\u5c6c\u6027\u9632\u79a6", "\u5927\u5730\u7684\u795d\u798f", "\u7cbe\u6e96\u76ee\u6a19"], "\u5143\u7d20\u5171\u9cf4\u8005": ["\u53ec\u559a\u5f37\u529b\u5c6c\u6027\u7cbe\u9748", "\u70c8\u708e\u6b66\u5668", "\u5c6c\u6027\u4e4b\u706b", "\u2605\u6c61\u6fc1\u4e4b\u6c34"], "\u6697\u8755\u5492\u5e2b": ["\u9644\u52a0\u5287\u6bd2", "\u6697\u96b1\u8853", "\u6697\u5f71\u9583\u907f", "\u8ff4\u907f\u63d0\u5347", "\u2605\u6697\u5f71\u885d\u64ca"], "\u8840\u7130\u8853\u58eb": ["\u71c3\u71d2\u9b25\u5fd7", "\u70c8\u7130\u4e4b\u9b42", "\u529b\u91cf\u63d0\u5347"], "\u9f8d\u8a9e\u6cd5\u5e2b": ["\u5c6c\u6027\u9632\u79a6", "\u80fd\u91cf\u6fc0\u767c", "\u2605\u5ca9\u6f3f\u4e4b\u7bad", "\u2605\u596a\u547d\u4e4b\u96f7"], "\u5e7b\u5922\u7de8\u7e54\u8005": ["\u6697\u96b1\u8853", "\u5f71\u4e4b\u9632\u8b77", "\u93e1\u53cd\u5c04", "\u93e1\u50cf", "\u3014\u5e7b\u89ba\u4e09\u4ef6\u7d44\u3015"], "\u5f71\u5203\u523a\u5ba2": ["\u5f37\u529b\u52a0\u901f\u8853", "\u72c2\u66b4\u8853", "\u9ad4\u80fd\u6fc0\u767c"], "\u6bd2\u5f71\u884c\u8005": ["\u5f31\u5316\u8853", "\u2605\u75be\u75c5\u8853", "\u2605\u6bd2\u5492", "\u2605\u6728\u4e43\u4f0a\u7684\u8a5b\u5492"], "\u591c\u5e55\u5b88\u671b": ["\u96b1\u8eab\u8853", "\u8056\u7d50\u754c", "\u93e1\u53cd\u5c04"], "\u8840\u5f71\u796d\u5203": ["\u2605\u5438\u8840\u9b3c\u4e4b\u543b", "\u9b54\u529b\u596a\u53d6"], "\u6697\u8a93\u885b": ["\u8056\u7d50\u754c", "\u92fc\u9435\u9632\u8b77", "\u53cd\u64ca\u5c4f\u969c", "\u8b77\u7532\u8eab\u8ec0"], "\u591c\u5e55\u5bc6\u4f7f": ["\u5168\u90e8\u6cbb\u7652\u8853", "\u9b54\u6cd5\u5c4f\u969c", "\u5f37\u529b\u52a0\u901f\u8853"], "\u6708\u5f71\u7375\u5203": ["\u7cbe\u6e96\u5c04\u64ca", "\u98a8\u4e4b\u75be\u8d70", "\u5f37\u529b\u52a0\u901f\u8853", "\u2605\u4e09\u91cd\u77e2", "\u2605\u7cbe\u9748\u4e4b\u6688"], "\u79d8\u6bd2\u8853\u58eb": ["\u9b54\u6cd5\u76f8\u6d88\u8853", "\u2605\u75be\u75c5\u8853", "\u2605\u51b0\u9310", "\u2605\u6bd2\u5492"], "\u8840\u722a\u72c2\u5f92": ["\u72c2\u66b4\u8853", "\u9ad4\u529b\u56de\u5fa9\u8853", "\u5c16\u523a\u76d4\u7532", "\u72c2\u66b4"], "\u8755\u9f8d\u7375\u624b": ["\u5f31\u5316\u8853", "\u5f37\u529b\u52a0\u901f\u8853", "\u8840\u4e4b\u6e34\u671b", "\u2605\u5ca9\u7262"], "\u5f71\u93e1\u6bba\u624b": ["\u93e1\u53cd\u5c04", "\u93e1\u50cf", "\u2605\u5fc3\u9748\u7834\u58de", "\u2605\u6c89\u7761\u4e4b\u9727"], "\u6cf0\u5766\u9b25\u58eb": ["\u72c2\u66b4\u8853", "\u9ad4\u9b44\u5f37\u5065\u8853", "\u589e\u5e45\u9632\u79a6", "\u2605\u885d\u64ca\u4e4b\u6688"], "\u4e0d\u5c48\u6230\u885b": ["\u8056\u7d50\u754c", "\u9748\u9b42\u6607\u83ef", "\u92fc\u9435\u9632\u8b77", "\u9ad4\u529b\u56de\u5fa9\u8853"], "\u6230\u543c\u7d71\u9818": ["\u5f37\u529b\u52a0\u901f\u8853", "\u72c2\u66b4\u8853", "\u795d\u798f\u9b54\u6cd5\u6b66\u5668", "\u52c7\u731b\u610f\u5fd7"], "\u8840\u6012\u6230\u795e": ["\u2605\u5438\u8840\u9b3c\u4e4b\u543b", "\u9b54\u529b\u596a\u53d6"], "\u9435\u58c1\u7834\u9663\u8005": ["\u8056\u7d50\u754c", "\u5805\u56fa\u9632\u8b77", "\u53cd\u64ca\u5c4f\u969c", "\u5927\u5730\u5c4f\u969c"], "\u6230\u65d7\u7d71\u9818": ["\u5f37\u529b\u52a0\u901f\u8853", "\u9b54\u6cd5\u5c4f\u969c", "\u5168\u90e8\u6cbb\u7652\u8853", "\u9583\u4eae\u4e4b\u76fe"], "\u7378\u9748\u9b25\u58eb": ["\u53ec\u559a\u8853", "\u53ec\u559a\u5c6c\u6027\u7cbe\u9748", "\u98a8\u4e4b\u75be\u8d70"], "\u7b26\u6587\u6230\u72c2": ["\u706b\u7130\u6b66\u5668", "\u795d\u798f\u9b54\u6cd5\u6b66\u5668", "\u2605\u70c8\u708e\u8853", "\u2605\u51b0\u77db\u570d\u7c6c"], "\u5f71\u722a\u72c2\u5f92": ["\u6697\u5f71\u9583\u907f", "\u8ff4\u907f\u63d0\u5347", "\u9644\u52a0\u5287\u6bd2", "\u96d9\u91cd\u7834\u58de", "\u2605\u6697\u5f71\u885d\u64ca"], "\u9f8d\u8840\u7834\u8ecd": ["\u96d9\u91cd\u7834\u58de", "\u72c2\u66b4\u8853", "\u8840\u4e4b\u6e34\u671b", "\u2605\u7834\u58de\u76d4\u7532"], "\u5e7b\u7532\u5de8\u4eba": ["\u93e1\u53cd\u5c04", "\u9b54\u6cd5\u76f8\u6d88\u8853", "\u9b54\u6cd5\u5c4f\u969c", "\u75bc\u75db\u7684\u6b61\u6109", "\u3014\u5e7b\u89ba\u4e09\u4ef6\u7d44\u3015"], "\u9396\u93c8\u7375\u9f8d\u8005": ["\u96d9\u91cd\u7834\u58de", "\u7cbe\u6e96\u5c04\u64ca", "\u71c3\u71d2\u9b25\u5fd7", "\u2605\u7834\u58de\u76d4\u7532"], "\u9f8d\u9c57\u5b88\u8b77\u8005": ["\u8056\u7d50\u754c", "\u9748\u9b42\u6607\u83ef", "\u92fc\u9435\u9632\u8b77", "\u8b77\u7532\u8eab\u8ec0"], "\u9f8d\u8a9e\u796d\u53f8": ["\u5168\u90e8\u6cbb\u7652\u8853", "\u6cbb\u7652\u80fd\u91cf\u98a8\u66b4", "\u5c6c\u6027\u9632\u79a6", "\u751f\u547d\u7684\u795d\u798f"], "\u8840\u9c57\u5492\u9a0e": ["\u2605\u5438\u8840\u9b3c\u4e4b\u543b", "\u9b54\u529b\u596a\u53d6"], "\u9f8d\u76fe\u5b88\u671b": ["\u8056\u7d50\u754c", "\u5805\u56fa\u9632\u8b77", "\u5927\u5730\u5c4f\u969c", "\u53cd\u64ca\u5c4f\u969c"], "\u9f8d\u5ead\u65d7\u624b": ["\u5f37\u529b\u52a0\u901f\u8853", "\u72c2\u66b4\u8853", "\u795d\u798f\u9b54\u6cd5\u6b66\u5668", "\u52c7\u731b\u610f\u5fd7"], "\u7fe1\u7fe0\u9f8d\u4f7f": ["\u53ec\u559a\u5f37\u529b\u5c6c\u6027\u7cbe\u9748", "\u5c6c\u6027\u9632\u79a6", "\u751f\u547d\u4e4b\u6cc9", "\u5927\u5730\u7684\u795d\u798f"], "\u53e4\u8a9e\u9f8d\u5deb": ["\u9b54\u6cd5\u5c01\u5370", "\u2605\u6d41\u661f\u96e8", "\u2605\u96f7\u9706\u98a8\u66b4", "\u2605\u51b0\u96ea\u66b4"], "\u6697\u9c57\u7375\u6bba\u8005": ["\u9644\u52a0\u5287\u6bd2", "\u6697\u96b1\u8853", "\u6697\u5f71\u9583\u907f", "\u8ff4\u907f\u63d0\u5347", "\u2605\u6697\u5f71\u885d\u64ca"], "\u9f8d\u8840\u72c2\u6230": ["\u72c2\u66b4\u8853", "\u71c3\u71d2\u9b25\u5fd7", "\u9ad4\u529b\u56de\u5fa9\u8853", "\u72c2\u66b4"], "\u5922\u9c57\u884c\u8005": ["\u93e1\u53cd\u5c04", "\u93e1\u50cf", "\u9b54\u6cd5\u5c4f\u969c", "\u3014\u5e7b\u89ba\u4e09\u4ef6\u7d44\u3015"], "\u5e7b\u5203\u8853\u58eb": ["\u5f37\u529b\u52a0\u901f\u8853", "\u72c2\u66b4\u8853", "\u96d9\u91cd\u7834\u58de", "\u2605\u6975\u9053\u843d\u96f7"], "\u93e1\u57df\u7e54\u8005": ["\u8056\u7d50\u754c", "\u7d55\u5c0d\u5c4f\u969c", "\u9b54\u6cd5\u5c01\u5370", "\u93e1\u53cd\u5c04"], "\u5922\u9748\u5851\u5e2b": ["\u53ec\u559a\u8853", "\u53ec\u559a\u5f37\u529b\u5c6c\u6027\u7cbe\u9748", "\u751f\u547d\u4e4b\u6cc9"], "\u8840\u93e1\u5492\u5e2b": ["\u2605\u5438\u8840\u9b3c\u4e4b\u543b", "\u9b54\u529b\u596a\u53d6"], "\u93e1\u76fe\u9a0e\u58eb": ["\u8056\u7d50\u754c", "\u9748\u9b42\u6607\u83ef", "\u5805\u56fa\u9632\u8b77", "\u8b77\u7532\u8eab\u8ec0"], "\u5e7b\u5ef7\u6307\u63ee\u8005": ["\u5f37\u529b\u52a0\u901f\u8853", "\u72c2\u66b4\u8853", "\u5168\u90e8\u6cbb\u7652\u8853", "\u52c7\u731b\u610f\u5fd7"], "\u68ee\u5922\u4f7f": ["\u53ec\u559a\u5f37\u529b\u5c6c\u6027\u7cbe\u9748", "\u751f\u547d\u7684\u795d\u798f", "\u98a8\u4e4b\u795e\u5c04", "\u2605\u4e09\u91cd\u77e2", "\u2605\u7cbe\u9748\u4e4b\u6688"], "\u79d8\u5922\u8ce2\u8005": ["\u2605\u706b\u98a8\u66b4", "\u2605\u51b0\u96ea\u66b4", "\u2605\u96f7\u9706\u98a8\u66b4", "\u2605\u9707\u88c2\u8853"], "\u591c\u5922\u523a\u5ba2": ["\u9644\u52a0\u5287\u6bd2", "\u6697\u96b1\u8853", "\u96d9\u91cd\u7834\u58de", "\u2605\u6703\u5fc3\u4e00\u64ca", "\u2605\u6697\u5f71\u885d\u64ca"], "\u8840\u93e1\u9b25\u58eb": ["\u72c2\u66b4\u8853", "\u71c3\u71d2\u9b25\u5fd7", "\u9ad4\u529b\u56de\u5fa9\u8853", "\u8b77\u7532\u8eab\u8ec0"], "\u9f8d\u5922\u5851\u5f62\u5e2b": ["\u5c6c\u6027\u9632\u79a6", "\u5f37\u529b\u52a0\u901f\u8853", "\u2605\u6d41\u661f\u96e8", "\u2605\u5ca9\u6f3f\u4e4b\u7bad"]};
  var AWAKEN = {"berserker:iron": ["\u589e\u5e45\u9632\u79a6", "\u5c16\u523a\u76d4\u7532", "\u2605\u885d\u64ca\u4e4b\u6688"], "berserker:banner": ["\u52c7\u731b\u610f\u5fd7", "\u9583\u4eae\u4e4b\u76fe", "\u7cbe\u6e96\u76ee\u6a19"], "berserker:dragon": ["\u8840\u4e4b\u6e34\u671b", "\u9f8d\u4e4b\u8b77\u93a7", "\u2605\u5ca9\u6f3f\u4e4b\u7bad"], "thunder:wind": ["\u98a8\u4e4b\u75be\u8d70", "\u98a8\u4e4b\u795e\u5c04", "\u66b4\u98a8\u795e\u5c04"], "thunder:sage": ["\u5f37\u529b\u52a0\u901f\u8853", "\u9b54\u6cd5\u5c4f\u969c", "\u2605\u6975\u9053\u843d\u96f7", "\u2605\u96f7\u9706\u98a8\u66b4"], "thunder:phantom": ["\u93e1\u50cf", "\u5c08\u6ce8", "\u3014\u5e7b\u89ba\u4e09\u4ef6\u7d44\u3015"], "paladin:oath": ["\u52c7\u731b\u610f\u5fd7", "\u9583\u4eae\u4e4b\u76fe", "\u738b\u8005\u52a0\u8b77"], "paladin:spirit": ["\u706b\u7130\u6b66\u5668", "\u70c8\u708e\u6b66\u5668", "\u5c6c\u6027\u9632\u79a6", "\u5927\u5730\u5c4f\u969c"], "paladin:radiant": ["\u8056\u7d50\u754c", "\u9748\u9b42\u6607\u83ef", "\u5168\u90e8\u6cbb\u7652\u8853", "\u2605\u7a76\u6975\u5149\u88c2\u8853"], "darkknight:steel": ["\u53cd\u64ca\u5c4f\u969c", "\u5805\u56fa\u9632\u8b77", "\u2605\u885d\u64ca\u4e4b\u6688"], "darkknight:curse": ["\u5f31\u5316\u8853", "\u2605\u5438\u8840\u9b3c\u4e4b\u543b", "\u2605\u75be\u75c5\u8853"], "darkknight:drake": ["\u8840\u4e4b\u6e34\u671b", "\u2605\u596a\u547d\u4e4b\u96f7", "\u2605\u9a5a\u609a\u6b7b\u795e"], "runeblade:rune": ["\u795d\u798f\u9b54\u6cd5\u6b66\u5668", "\u2605\u706b\u98a8\u66b4", "\u2605\u51b0\u96ea\u66b4"], "runeblade:shadow": ["\u6697\u5f71\u9583\u907f", "\u8ff4\u907f\u63d0\u5347", "\u2605\u6697\u5f71\u885d\u64ca"], "runeblade:mirror": ["\u93e1\u50cf", "\u75bc\u75db\u7684\u6b61\u6109", "\u3014\u5e7b\u89ba\u4e09\u4ef6\u7d44\u3015"]};
  var TRIO = ['\u5e7b\u89ba\uff1a\u6b50\u5409', '\u5e7b\u89ba\uff1a\u5deb\u5996', '\u5e7b\u89ba\uff1a\u947d\u77f3\u9ad8\u5d19'];
  var N = function (v) { v = Number(v); return isFinite(v) ? v : 0; };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var now = function () { return (typeof state !== 'undefined' && state && N(state.ticks)) || 0; };
  
  var BYNAME = null;
  var byName = function () {
    if (BYNAME) return BYNAME; BYNAME = {};
    Object.keys(DB.skills || {}).forEach(function (id) { var s = DB.skills[id]; if (s && s.n && !BYNAME[s.n]) BYNAME[s.n] = id; });
    return BYNAME;
  };
  var expand = function (arr) {
    var out = [], m = byName();
    (arr || []).forEach(function (s) {
      var n = String(s).replace('\u2605', '').trim();
      (n === '\u3014\u5e7b\u89ba\u4e09\u4ef6\u7d44\u3015' ? TRIO : [n]).forEach(function (x) { if (m[x] && out.indexOf(m[x]) < 0) out.push(m[x]); });
    });
    return out;
  };
  
  var TREES = null;
  var tree = function (id) {
    if (!TREES) { TREES = {}; try { (W.LineageClassCatalog.trees || []).forEach(function (t) { TREES[t.id] = t; }); } catch (e) {} }
    return TREES[id] || null;
  };
  var routeKey = function (p) {
    if (!p) return '';
    var r = p.classPath && p.classPath.route; if (r) { var t = tree(r); return t ? 't:' + t.name : ''; }
    var a = p.awkTransfer; if (a && N(a.stage) > 0 && a.route) return 'a:' + p.cls + ':' + a.route;
    return '';
  };
  var CACHE = {};
  var legacy = function (p) {
    var k = routeKey(p); if (!k) return [];
    if (CACHE[k]) return CACHE[k];
    var arr = k.charAt(0) === 't' ? LEGACY[k.slice(2)] : AWAKEN[k.slice(2)];
    return (CACHE[k] = expand(arr));
  };
  var isHybrid = function (p) { return !!routeKey(p); };
  var isBlood = function (p) { var r = p && p.classPath && p.classPath.route, t = r && tree(r); return !!(t && t.category === '\u8840\u5492\u6d3e'); };
  var natLv = function (sk) { var ks = ['reqM', 'reqE', 'reqK', 'reqD', 'reqRoy', 'reqDk', 'reqW', 'reqI']; for (var i = 0; i < ks.length; i++) if (sk && sk[ks[i]] != null) return sk[ks[i]]; return 1; };
  
  var oReq = null;
  var isNative = function (p, id) { var sk = DB.skills[id]; if (!sk || !oReq) return true; var pp = P(); if (pp !== p) return true; try { return oReq(sk, id) != null; } catch (e) { return true; } };
  var hookReq = function () {
    if (typeof W.skillReqLv !== 'function' || W.skillReqLv.__afkHybrid || W.__hkHybridReq) return; W.__hkHybridReq = true;
    oReq = W.skillReqLv;
    var f = function (sk, id) {
      var r = oReq.apply(this, arguments);
      if (r != null || W.__afkHybridOff) return r;
      var p = P(); if (!p || !id) return r;
      return legacy(p).indexOf(id) >= 0 ? natLv(sk) : r;
    };
    f.__afkHybrid = true; W.skillReqLv = f;
  };
  
  var avg = function (sk) { if (!sk || !sk.dmgDice) return 1; return sk.dmgDice[0] * (sk.dmgDice[1] + 1) / 2 + N(sk.dmgBase); };
  var hookSpell = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.spellDamage !== 'function' || R.spellDamage.__afkHybrid || R.__hkHybridSp) return; R.__hkHybridSp = true;
    var o = R.spellDamage;
    var f = function (actor, target, amount, skill, extra) {
      var sid = (extra && extra.skillId) || (skill && skill.id) || '', vamp = false;
      if (!W.__afkHybridOff) try {
        if (actor && actor.cls && actor === P()) {
          var sd = DB.skills[sid];
          if (sd && sd.type === 'atk' && legacy(actor).indexOf(sid) >= 0 && !isNative(actor, sid)) amount = amount * 0.75;
          if (isBlood(actor) && (sid === 'sk_vampire' || (skill && skill.n === '\u5438\u8840\u9b3c\u4e4b\u543b'))) { amount = amount * 2; vamp = true; }
        }
      } catch (e) {}
      var v = o.call(this, actor, target, amount, skill, extra);
      if (vamp) {   
        var cs = Math.max(1, Math.floor(N(v) * avg(DB.skills.sk_cold_shiver) / avg(DB.skills.sk_vampire)));
        setTimeout(function () {
          try {
            if (!target || target._dead || !(N(target.curHp) > 0)) return;
            var C = W.AFK_CARD_COMBAT; var d = C ? C.damage(actor, target, cs, { kind: 'magic' }) : cs;
            d = Math.max(0, Math.floor(N(d))); if (!d) return;
            target.curHp -= d; actor.hp = Math.min(N(actor.mhp), N(actor.hp) + d);
            target.justHit = 'magic';
            if (target.curHp <= 0 && typeof killMob === 'function') { var i = mapState.mobs.indexOf(target); if (i >= 0) killMob(i); }
          } catch (e) {}
        }, 0);
      }
      return v;
    };
    f.__afkHybrid = true; R.spellDamage = f;
  };
  
  
  
  
  
  
  
  var VULN = typeof WeakMap === 'function' ? new WeakMap() : null;
  var DUR = 50, CAP = 0.5, PET = 0.05, NAT = 0.05;
  var vs = function (t) { if (!VULN || !t || typeof t !== 'object') return null; var s = VULN.get(t); if (!s) { s = { ph: {}, mg: {}, el: {}, pet: 0, petN: 0 }; VULN.set(t, s); } return s; };
  var put = function (box, src, v) { if (!box) return; var c = box[src], t = now(); if (!c || c[1] <= t || c[0] <= v) box[src] = [v, t + DUR]; else c[1] = t + DUR; };
  var capNow = function () { var p = P(); return CAP + Math.max(0, Math.min(0.2, N(p && p._afkVulnCapUp))); };   
  var sum = function (box) { var t = now(), n = 0; for (var k in box) if (box[k][1] > t) n += box[k][0]; return Math.min(capNow(), n); };
  var elBox = function (s, ele) { return s.el[ele] || (s.el[ele] = {}); };
  
  
  var petCap = function () { var p = P(); return 5 + Math.max(0, Math.floor(N(p && p._afkPetBiteCap))); };
  var petV = function (s) { return s.pet > now() ? Math.min(s.petN || 0, petCap()) * 0.01 : 0; };
  var V = {
    ph: function (t, s) { s = s || vs(t); return s ? sum(s.ph) + petV(s) : 0; },
    mg: function (t, s) { s = s || vs(t); return s ? sum(s.mg) + petV(s) : 0; },
    el: function (t, ele, s) { s = s || vs(t); return (s ? sum(elBox(s, ele)) : 0) + (t && t.e === ele ? NAT : 0); }
  };
  var RESK = { fire: 'resFire', water: 'resWater', wind: 'resWind', earth: 'resEarth' };
  var ELE4 = { fire: 1, water: 1, wind: 1, earth: 1 };
  var wpnEle = function (a) {
    var inst = a && a.eq && a.eq.wpn; if (!inst) return null;
    var base = DB.items[inst.id]; if (!base) return null;
    var ele = null, tier = 0;
    try { ele = typeof getWpnEle === 'function' ? getWpnEle(inst, base, a) : base.ele; } catch (e) { ele = base.ele; }
    if (!ELE4[ele]) return null;
    try { var af = typeof getAttrAffix === 'function' ? getAttrAffix(inst.attr) : null; tier = af && af.ele === ele ? N(af.tier) : 0; } catch (e) {}
    return { ele: ele, tier: Math.max(1, tier), scroll: tier };
  };
  var resOf = function (t, ele) { return Math.max(-50, (t.e === ele ? 100 : 0) + N(t[RESK[ele]]) + N(t.d && t.d[RESK[ele]])); };
  
  var EQK = ['wpn', 'shield', 'armor', 'helm', 'cloak', 'gloves', 'boots', 'shin', 'tshirt', 'ring1', 'ring2', 'ring3', 'ring4', 'ear1', 'ear2', 'amulet', 'belt'];
  var GEAR = typeof WeakMap === 'function' ? new WeakMap() : null;
  
  var RLC = null;
  var relicKind = function (bid) {
    if (!RLC) {
      RLC = {};
      Object.keys(DB.items).forEach(function (id) {
        var d = DB.items[id]; if (!d || !d.relic || !d.n || d.gmOnly || d.bossRelicKey || id.indexOf('~') >= 0 || !/^(wpn|arm|acc)$/.test(d.type)) return;
        var t = (d.d || '') + ' ' + (d.relicRole || ''), k = null, tags = [];
        try { tags = d.type === 'wpn' && typeof getWeaponTags === 'function' ? getWeaponTags(id) || [] : []; } catch (e) {}
        var de = ELE4[d.e] ? d.e : ELE4[d.ele] ? d.ele : null;
        var nameEle = /\u706b|\u7130|\u7194|\u707c|\u708e|\u7206/.test(d.n) ? 'fire' : /\u6c34|\u96ea|\u51b0|\u6d77|\u51dc/.test(d.n) ? 'water' : /\u98a8|\u9df9|\u96f7/.test(d.n) ? 'wind' : /\u5730|\u5ca9|\u77f3|\u87fb|\u571f/.test(d.n) ? 'earth' : null;
        if (tags.some(function (x) { return /\u920d\u5668/.test(x); })) k = 'ph';
        else if (/\u7834\u7532|AC\s*[+\uff0b]|\u9632\u79a6.{0,4}\u964d|\u76d4\u7532\u7834\u58de|\u7834\u58de\u76d4\u7532|\u7269\u7406.{0,4}\u6613\u50b7|\u8106\u5f31|\u788e\u7532/.test(t)) k = 'ph';
        else if (/\u9b54\u9632\s*[\u2212\-\uff0d]|\u9b54\u9632.{0,4}\u964d|\u9b54\u6cd5.{0,4}\u6613\u50b7|\u9b54\u6cd5.{0,4}\u5f31\u9ede|\u524a\u5f31\u9b54|\u5c01\u5370/.test(t)) k = 'mg';
        else if (d.type === 'wpn' && de) k = 'el:' + de;
        else if (/\u6297\u6027\s*[\u2212\-\uff0d]|\u6297\u6027.{0,4}\u964d|\u5c6c\u6027.{0,4}\u6613\u50b7|\u5f31\u9ede|\u707c\u71b1|\u51cd\u7d50|\u51b0\u51cd|\u96f7\u64ca|\u4fb5\u8755/.test(t)) k = (de || nameEle) ? 'el:' + (de || nameEle) : 'mg';
        if (k) RLC[id] = k;
      });
    }
    return RLC[bid] || null;
  };
  var baseId = function (id) { return String(id || '').split('~')[0]; };
  var gearOf = function (a) {
    if (!a || !a.eq) return null;
    var c = GEAR && GEAR.get(a), t = now(); if (c && c.t === t) return c;
    c = { t: t, fx2: false, fx3: false, rel: {} };
    EQK.forEach(function (k) {
      var it = a.eq[k]; if (!it || !it.id) return; var d = DB.items[it.id]; if (!d || !d.relic) return;
      if (d.relicFx) c.fx2 = true; if (d.relicFx3) c.fx3 = true;
      var rk = relicKind(baseId(it.id)); if (!rk) return;
      var v = 0.05 + Math.min(5, Math.floor(N(it.en) / 3)) / 100;
      if (!c.rel[rk] || c.rel[rk] < v) c.rel[rk] = v;
    });
    if (GEAR) GEAR.set(a, c);
    return c;
  };
  var hitVal = function (a) { var g = gearOf(a); return 0.05 + (g && g.fx2 ? 0.025 : 0) + (g && g.fx3 ? 0.025 : 0); };
  var skillVal = function (a) { var st = 0; try { st = W.__afkSkillUp && W.__afkSkillUp.stageOf ? N(W.__afkSkillUp.stageOf(a)) : N(a && a.afkSkillUp); } catch (e) {} return [0.05, 0.065, 0.08, 0.10][Math.max(0, Math.min(3, st))]; };
  var RUNE_PH = ['shatter', 'skyfall', 'kingsway'], RUNE_MG = ['thunder', 'judgment', 'zenith'], RUNE_EL = ['regicide', 'dragonslay', 'dreamhunt'];
  var runeVal = function (a, list) {
    var R = W.__afkRuneFx; if (!R || !R.Wd) return 0; var best = 0;
    list.forEach(function (id) { try { if (R.Wd(a, id) > 0) { var st = Math.round((N(R.WK(a, id)) - 1) / 0.1); best = Math.max(best, 0.05 + Math.max(0, Math.min(3, st)) * 0.05 / 3); } } catch (e) {} });
    return best;
  };
  
  var applyOnHit = function (a, t, s, pf, mf, we) {
    var hv = hitVal(a);
    if (pf > 0) put(s.mg, 'hit', hv);
    if (mf > 0) put(s.ph, 'hit', hv);
    if (we) {
      put(elBox(s, we.ele), 'hit', hv);
      if (we.scroll > 0) put(elBox(s, we.ele), 'scroll', 0.05 + (Math.min(5, we.scroll) - 1) * 0.0075);
    }
    var g = gearOf(a);
    if (g) for (var rk in g.rel) { if (rk === 'ph') put(s.ph, 'relic', g.rel[rk]); else if (rk === 'mg') put(s.mg, 'relic', g.rel[rk]); else put(elBox(s, rk.slice(3)), 'relic', g.rel[rk]); }
    var rp = runeVal(a, RUNE_PH), rm = runeVal(a, RUNE_MG), re = we ? runeVal(a, RUNE_EL) : 0;
    if (rp) put(s.ph, 'rune', rp); if (rm) put(s.mg, 'rune', rm); if (re) put(elBox(s, we.ele), 'rune', re);
    if (a.buffs && N(a.buffs.sk_dark_double) > 0) put(s.ph, 'skill', skillVal(a));   
  };
  
  var SK_MG = { sk_weaken: 1, sk_cancel: 1 }, SK_PH = { sk_dark_armorbreak: 1 };
  var skId = function (sk) { if (typeof sk === 'string') return sk; if (!sk) return ''; if (sk.id && DB.skills[sk.id] === sk) return sk.id; var m = byName(); return (sk.n && m[sk.n]) || ''; };
  var onSkill = function (a, sk) {
    if (W.__afkHybridOff || !a) return;
    var id = skId(sk), d = DB.skills[id]; if (!d) return;
    var el = d.type === 'atk' && ELE4[d.ele] ? d.ele : null;
    if (!SK_MG[id] && !SK_PH[id] && !el) return;
    var t = null; try { t = mapState.mobs[mapState.targetIdx]; } catch (e) {}
    if (!t || t._dead || !(N(t.curHp) > 0)) return;
    var s = vs(t); if (!s) return; var v = skillVal(a);
    if (SK_MG[id]) put(s.mg, 'skill', v); if (SK_PH[id]) put(s.ph, 'skill', v); if (el) put(elBox(s, el), 'skill', v);
  };
  var hookSkills = function () {
    var wrap = function (name, ai, si) {
      var o = W[name]; if (typeof o !== 'function' || o.__afkHyV) return;
      var f = function () { var r = o.apply(this, arguments); try { if (r !== false && r != null && r !== 0) onSkill(ai < 0 ? P() : arguments[ai], arguments[si]); } catch (e) {} return r; };
      f.__afkHyV = true; W[name] = f; try { (0, eval)(name + ' = window.' + name); } catch (e) {}
    };
    wrap('castSkill', -1, 0); ['allyCastMagic', 'allyCastNonDamage', 'allyCastPhysicalSkill', 'allyCastCrush', 'allyCastFixedStatus'].forEach(function (n) { wrap(n, 0, 1); });
  };
  
  var hookPet = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.companionDamage !== 'function' || R.__hkHybridPet) return; R.__hkHybridPet = true;
    var o = R.companionDamage;
    R.companionDamage = function (owner, pet, target, dmg, extra) {
      try { if (!W.__afkHybridOff && extra && extra.kind === 'pet' && target && !target._isAlly) { var s = vs(target); if (s) { if (!(s.pet > now())) s.petN = 0; s.petN = Math.min(petCap(), (s.petN || 0) + 1); s.pet = now() + DUR; } } } catch (e) {}
      return o.apply(this, arguments);
    };
  };
  var stat = { seg: 0, segN: 0 };
  var hookDmg = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.damage.__afkHybrid || C.__hkHybrid) return;   
    var o = C.damage;
    var f = function (actor, target, amount, opt) {
      if (!W.__afkHybridOff) try {
        if (amount > 0 && actor && target && !target._isAlly && target !== P() && !(target.cls && target.eq)) {
          var kind = opt && opt.kind, phys = kind === 'melee' || kind === 'ranged' || kind === 'phys', mag = kind === 'magic' || kind === 'mag';
          if (phys || mag) {
            var s = vs(target);
            var pf = phys ? 1 : 0, mf = mag ? 1 : 0;
            if (phys && kind === 'ranged' && actor.cls === 'elf') { pf = 0.7; mf = 0.3; }   
            var qg = mag && qiguHit && qiguHit === actor; if (qg) { qiguHit = null; pf = 0.5; mf = 0.5; }   
            var mult = pf * (1 + V.ph(target, s)) + mf * (1 + V.mg(target, s));
            var add = 0, we = (phys || qg) && actor.eq ? wpnEle(actor) : null;
            if (qg && we && we.scroll < 5) we = null;   
            if (we) {
              var red = Math.min(0.85, resOf(target, we.ele) / 200);
              var cm = typeof elementCounterMult === 'function' ? elementCounterMult(we.ele, target.e) : 1;
              add = amount * pf * we.tier * 0.03 * (1 - red) * cm * (1 + V.el(target, we.ele, s));
              if (add > 0) { stat.seg += add; stat.segN++; }
            }
            if (s && actor.eq) applyOnHit(actor, target, s, pf, mf, we);
            else if (s) { if (pf > 0) put(s.mg, 'hit', 0.05); if (mf > 0) put(s.ph, 'hit', 0.05); }
            amount = amount * mult + add;
          }
        }
      } catch (e) {}
      return o.call(this, actor, target, amount, opt);
    };
    f.__afkHybrid = true; C.damage = f; C.__hkHybrid = true;
  };
  
  var hookAura = function () {
    if (typeof W.teamIlluAura !== 'function' || W.teamIlluAura.__afkHybrid || W.__hkHybridAura) return; W.__hkHybridAura = true;
    var o = W.teamIlluAura;
    var f = function (forWho, forMinion) {
      var r = o.apply(this, arguments);
      if (!W.__afkHybridOff) try { if (r && !forMinion && forWho && isHybrid(forWho)) { var ed = N(r.ed), md = N(r.md); r = Object.assign({}, r, { ed: ed + md, md: md + ed }); } } catch (e) {}
      return r;
    };
    f.__afkHybrid = true; W.teamIlluAura = f;
  };
  
  var hookCast = function () {
    if (typeof W.castSkillInner !== 'function' || W.castSkillInner.__afkHybrid || W.__hkHybridCast) return; W.__hkHybridCast = true;
    var o = W.castSkillInner;
    var f = function (id) {
      var p = P(), sk = DB.skills[id];
      if (W.__afkHybridOff || !p || !sk || !(sk.reqEle || sk.reqEleAny) || p.cls === 'elf' || legacy(p).indexOf(id) < 0) return o.apply(this, arguments);
      var keep = p.elfEle; p.elfEle = sk.reqEle || keep || 'fire';
      try { return o.apply(this, arguments); } finally { p.elfEle = keep; }
    };
    f.__afkHybrid = true; W.castSkillInner = f;
  };
  
  
  var eleLegacy = function (p, id) { var sk = DB.skills[id]; return !!(p && sk && (sk.reqEle || sk.reqEleAny) && p.cls !== 'elf' && legacy(p).indexOf(id) >= 0); };
  var hookLearn = function () {
    if (typeof W.useItem !== 'function' || W.useItem.__afkHyLearn) return;
    var o = W.useItem;
    var f = function (u) {
      var p = P(), it = null, d = null;
      if (!W.__afkHybridOff && p) try { it = (p.inv || []).find(function (x) { return x && (x.uid === u || String(x.uid) === String(u)); }); d = it && DB.items[it.id]; } catch (e) {}
      if (!d || d.type !== 'skillbk' || !eleLegacy(p, d.sk)) return o.apply(this, arguments);
      var sk = DB.skills[d.sk], keep = p.elfEle; p.elfEle = sk.reqEle || keep || 'fire';
      try { return o.apply(this, arguments); } finally { p.elfEle = keep; }
    };
    f.__afkHyLearn = true; W.useItem = f; try { (0, eval)('useItem = window.useItem'); } catch (e) {}
  };
  var hookSelects = function () {
    if (typeof W.renderSkillSelects !== 'function' || W.renderSkillSelects.__afkHyEle) return;
    var o = W.renderSkillSelects;
    var f = function () {
      var r = o.apply(this, arguments);
      try {
        var p = P(); if (p && !W.__afkHybridOff) legacy(p).forEach(function (id) {
          if (!eleLegacy(p, id) || (p.skills || []).indexOf(id) < 0) return;
          var need = W.skillReqLv(DB.skills[id], id); if (need == null || N(p.lv) < need) return;
          document.querySelectorAll('option[value="' + id + '"]').forEach(function (op) { op.disabled = false; op.classList.remove('text-slate-500'); });
          var cb = document.getElementById('auto-sk-' + id); if (cb) { cb.disabled = false; if (cb.dataset && cb.dataset.unavail) cb.dataset.unavail = '0'; }
        });
      } catch (e) {}
      return r;
    };
    f.__afkHyEle = true; W.renderSkillSelects = f; try { (0, eval)('renderSkillSelects = window.renderSkillSelects'); } catch (e) {}
  };
  
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var hookBook = function () {
    if (W.LineageClassUI || typeof W.renderClassicSkillBook !== 'function' || W.renderClassicSkillBook.__afkHyBook) return;
    var o = W.renderClassicSkillBook;
    var f = function (sDiv) {
      if (W.LineageClassUI) return o.apply(this, arguments);
      var p = P(), st = typeof classicSkillBookState !== 'undefined' ? classicSkillBookState : null;
      var ids = (p && !W.__afkHybridOff) ? legacy(p) : [];
      if (!ids.length || !st) { if (st && st.mode === 'legacy') st.mode = 'general'; return o.apply(this, arguments); }
      var leg = st.mode === 'legacy';
      if (leg) st.mode = 'general';
      var r;
      try { r = o.apply(this, arguments); } finally { if (leg) st.mode = 'legacy'; }
      try {
        var win = sDiv && sDiv.querySelector('.classic-skill-window'); if (!win) return r;
        var bar = win.querySelector('.classic-skill-mode');
        if (bar) {
          if (leg) bar.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
          var b = document.createElement('button'); b.type = 'button'; b.textContent = '\u50b3\u627f'; if (leg) b.className = 'active';
          b.setAttribute('onclick', "classicSkillChooseMode('legacy')"); bar.appendChild(b);
        }
        if (!leg) return r;
        win.setAttribute('data-skill-mode', 'legacy');
        var hd = win.querySelector('.classic-skill-heading'); if (hd) hd.textContent = '\u50b3\u627f\u6cd5\u8853';
        var strip = win.querySelector('.classic-skill-tier-strip'); if (strip) strip.style.visibility = 'hidden';
        var cells = ids.map(function (id) {
          var sk = DB.skills[id], learned = (p.skills || []).indexOf(id) >= 0, need = W.skillReqLv(sk, id);
          var usable = learned && need != null && N(p.lv) >= need;
          var dim = learned ? (usable ? '' : ' classic-skill-unavailable') : ' classic-skill-unlearned';
          var status = !learned ? ('\u672a\u5b78\u7fd2\u30fbLv' + (need == null ? '?' : need)) : (usable ? '\u5df2\u5b78\u7fd2' : '\u9700\u8981 Lv' + need);
          var img = '<img src="' + (typeof getIconUrl === 'function' ? getIconUrl(sk, true) : '') + '" onerror="this.style.display=\'none\';" alt="' + esc(sk.n) + '">'
            + '<span class="classic-skill-name">' + esc(sk.n) + '</span><span class="classic-skill-status">' + status + '</span>';
          var tip = ' data-tip-skill="' + id + '" title="' + esc(sk.n) + (learned ? '' : '\uff08\u5230 Lv' + need + ' \u5c31\u80fd\u7528\uff09') + '"';
          if (usable && sk.type === 'manual') return '<button class="classic-skill-cell tip-host' + dim + '"' + tip + ' onclick="manualCast(\'' + id + '\')">' + img + '</button>';
          return '<div class="classic-skill-cell tip-host' + dim + '"' + tip + '>' + img + (!learned ? '<span class="classic-skill-lock">\u25c6</span>' : '') + '</div>';
        });
        var per = typeof CLASSIC_PAGE_CELLS === 'number' ? CLASSIC_PAGE_CELLS : 16;
        while (cells.length < per || cells.length % 4) cells.push('<div class="classic-skill-cell classic-skill-empty"></div>');
        var grid = win.querySelector('.classic-skill-grid'); if (grid) grid.innerHTML = cells.join('');
      } catch (e) {}
      return r;
    };
    f.__afkHyBook = true; W.renderClassicSkillBook = f; try { (0, eval)('renderClassicSkillBook = window.renderClassicSkillBook'); } catch (e) {}
  };
  
  var grantLegacy = function () {
    var p = P(); if (!p || W.__afkHybridOff || (typeof state !== 'undefined' && state && state.ff)) return;
    var ids = legacy(p); if (!ids.length) return;
    p.skills = p.skills || []; var add = [];
    ids.forEach(function (id) { if (DB.skills[id] && p.skills.indexOf(id) < 0) { p.skills.push(id); add.push(DB.skills[id].n); } });
    if (!add.length) return;
    try { if (typeof renderTabs === 'function') renderTabs(true); if (typeof renderSkillSelects === 'function') renderSkillSelects(); } catch (e) {}
    try { if (typeof logSys === 'function') logSys('<span class="text-cyan-300">\u6d41\u6d3e\u7684\u50b3\u627f\u6cd5\u8853\uff1a\u5b78\u6703\u4e86 ' + add.join('\u3001') + '\u3002</span>'); } catch (e) {}
  };
  W.__afkGrantLegacy = grantLegacy;
  setInterval(function () { try { grantLegacy(); } catch (e) {} }, 3000);
  
  
  var qiguHit = null, qiguNoEle = null;
  var isQiguRelic = function (wd) { return !!(wd && wd.qigu && (wd.relic || wd.relicBase || (typeof isRelic === 'function' && isRelic(wd)))); };
  var attrTier = function (a) { try { var inst = a && a.eq && a.eq.wpn, af = inst && typeof getAttrAffix === 'function' ? getAttrAffix(inst.attr) : null; return af ? N(af.tier) : 0; } catch (e) { return 0; } };
  var hookQigu = function () {
    if (typeof W.getAttrAffix === 'function' && !W.getAttrAffix.__afkQg) {
      var og = W.getAttrAffix;
      var g = function (attr) { if (qiguNoEle && qiguNoEle.attr === attr) { qiguNoEle = null; return null; } return og.apply(this, arguments); };   
      g.__afkQg = true; W.getAttrAffix = g; try { (0, eval)('getAttrAffix = window.getAttrAffix'); } catch (e) {}
    }
    var wrap = function (name, actorOf, wpnOf) {
      var o = W[name]; if (typeof o !== 'function' || o.__afkQg) return;
      var f = function () {
        var a = actorOf(arguments), wd = wpnOf(arguments);
        if (W.__afkHybridOff || !a || !isQiguRelic(wd)) return o.apply(this, arguments);
        var inst = a.eq && a.eq.wpn;
        qiguHit = a; qiguNoEle = (inst && inst.attr && attrTier(a) < 5) ? { attr: inst.attr } : null;
        try { return o.apply(this, arguments); } finally { qiguHit = null; qiguNoEle = null; }
      };
      f.__afkQg = true; W[name] = f; try { (0, eval)(name + ' = window.' + name); } catch (e) {}
    };
    wrap('qiguPlayerAttack', function () { return P(); }, function (a) { return a[1]; });
    wrap('allyQiguAttack', function (a) { return a[0]; }, function (a) { return a[2]; });
  };
  var hookAll = function () { hookQigu(); hookReq(); hookSpell(); hookDmg(); hookAura(); hookCast(); hookSkills(); hookPet(); hookLearn(); hookSelects(); hookBook(); };
  hookAll(); W.addEventListener('load', function () { hookAll(); setTimeout(hookAll, 3000); });
  W.LineageHybrid = { LEGACY: LEGACY, AWAKEN: AWAKEN, legacy: legacy, isHybrid: isHybrid, isBlood: isBlood, routeKey: routeKey, stat: stat,
    V: V, relicKind: relicKind, gearOf: gearOf,
    addVuln: function (t, k, src, v) { if (W.__afkHybridOff || !(v > 0)) return; var s = vs(t); if (!s) return; if (k === 'ph') put(s.ph, src, v); else if (k === 'mg') put(s.mg, src, v); else if (ELE4[k]) put(elBox(s, k), src, v); },
    cardVuln: function (t, k, v) { return this.addVuln(t, k, 'card', v); },   
    vuln: function (t) { var s = vs(t); return s ? { ph: V.ph(t, s), mg: V.mg(t, s), el: { fire: V.el(t, 'fire', s), water: V.el(t, 'water', s), wind: V.el(t, 'wind', s), earth: V.el(t, 'earth', s) } } : null; } };
})();

}catch(e){try{console.error("[pack] afk-hybrid.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined') return;
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var defOf = function (id) { return id && DB.items[id] ? DB.items[id] : null; };

  
  var hookRes = function () {
    var o = W.isResonanceWeapon; if (typeof o !== 'function' || W.__afkMixRes) return; W.__afkMixRes = true;
    var f = function (item) {
      if (o.apply(this, arguments)) return true;
      var id = typeof item === 'string' ? item : item && item.id, d = defOf(id);
      try { if (typeof W.__afkDimRes === 'function' && W.__afkDimRes(id)) return true; } catch (e) {}   
      if (!d || !d.fxResonance) return false;
      return S().inTick ? Math.random() < d.fxResonance : true;   
    };
    f.__afkMix = true; W.isResonanceWeapon = f; try { (0, eval)('isResonanceWeapon = window.isResonanceWeapon'); } catch (e) {}
  };
  
  var hookMs = function () {
    var o = W.magicStrikeProc;
    if (typeof o === 'function' && !W.__afkMixMs) {
      W.__afkMixMs = true;
      var f = function () {
        try { var w = player && player.eq && player.eq.wpn, d = w && defOf(w.id); if (d && d.fxMagicStrike && d.eff !== 'magicstrike' && Math.random() >= d.fxMagicStrike) return; } catch (e) {}
        return o.apply(this, arguments);
      };
      f.__afkMix = true; W.magicStrikeProc = f; try { (0, eval)('magicStrikeProc = window.magicStrikeProc'); } catch (e) {}
    }
    var B = W.AFK_RELIC_WEAPON_BRIDGE;
    if (B && typeof B.magicStrikeChance === 'function' && !B.magicStrikeChance.__afkMix) {
      var oc = B.magicStrikeChance;
      B.magicStrikeChance = function (a, d) { var v = oc.apply(this, arguments); try { if (d && d.fxMagicStrike && d.eff !== 'magicstrike') v = v * d.fxMagicStrike; } catch (e) {} return v; };
      B.magicStrikeChance.__afkMix = true;
    }
  };

  
  var inProc = false, chain = false;
  var PROCS = ['wandLightArrowProc', 'magicStrikeProc', 'weaponSpellProc'];
  var runChain = function (t) {
    chain = true;
    try {
      PROCS.forEach(function (n) {
        if (!t || !(t.curHp > 0) || (player && player.dead)) return;
        if (Math.random() >= 0.5) return;   
        try { W[n](t); } catch (e) {}
      });
    } finally { chain = false; }
  };
  var hookChain = function () {
    PROCS.forEach(function (n) {
      var o = W[n]; if (typeof o !== 'function' || (W.__afkMixCh = W.__afkMixCh || {})[n]) return; W.__afkMixCh[n] = true;
      var f = function (t) {
        if (inProc || chain || (player && player.classicMode)) return o.apply(this, arguments);
        var tg = t && typeof t === 'object' ? t : null, hp0 = tg ? Number(tg.curHp) : NaN, r;
        inProc = true;
        try { r = o.apply(this, arguments); } finally { inProc = false; }
        try { if (tg && isFinite(hp0) && Number(tg.curHp) < hp0 && tg.curHp > 0) runChain(tg); } catch (e) {}
        return r;
      };
      f.__afkChain = true; W[n] = f; try { (0, eval)(n + ' = window.' + n); } catch (e) {}
    });
  };
  
  var chaseOf = function (a) { var t = 0; try { Object.keys(a.eq || {}).forEach(function (k) { var it = a.eq[k], d = it && defOf(it.id); if (d && d.relicChase) t += Number(d.relicChase) || 0; }); } catch (e) {} return t; };
  var hookChase = function () {
    var o = W.playerAttack;
    if (typeof o === 'function' && !W.__afkMixChase) {
      W.__afkMixChase = true;
      var f = function () {
        var r = o.apply(this, arguments);
        try { var x; if (!W.__afkChasing && player && !player.dead && (x = chaseOf(player)) > 0 && Math.random() * 100 < x) { W.__afkChasing = true; try { o.apply(this, arguments); } finally { W.__afkChasing = false; } } } catch (e) { W.__afkChasing = false; }
        return r;
      };
      W.playerAttack = f; try { (0, eval)('playerAttack = window.playerAttack'); } catch (e) {}
    }
    var oa = W.allyAttackOnce;
    if (typeof oa === 'function' && !W.__afkMixChaseA) {
      W.__afkMixChaseA = true;
      var fa = function (ally) {
        var r = oa.apply(this, arguments);
        try { var x; if (ally && !ally.__afkChase && !ally._downed && (x = chaseOf(ally)) > 0 && Math.random() * 100 < x) { ally.__afkChase = true; try { oa.apply(this, arguments); } finally { ally.__afkChase = false; } } } catch (e) {}
        return r;
      };
      W.allyAttackOnce = fa; try { (0, eval)('allyAttackOnce = window.allyAttackOnce'); } catch (e) {}
    }
  };
  var hookAll = function () { hookRes(); hookMs(); hookChain(); hookChase(); };
  hookAll(); W.addEventListener('load', function () { hookAll(); setTimeout(hookAll, 3000); });
  W.__afkRelicMix = { inChain: function () { return chain; } };
})();

}catch(e){try{console.error("[pack] afk-relicmix.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'statsrc', name: '\u5c6c\u6027\u4f86\u6e90\u660e\u7d30', group: '\u4ecb\u9762', desc: '\u80fd\u529b\u5206\u9801\u9ede\u516d\u5927\u5c6c\u6027\u7684\u6578\u5b57\uff0c\u5217\u51fa\u9ede\u6578\u5f9e\u54ea\u88e1\u4f86' });
  if (T && !T.enabled('statsrc')) return;
  var K6 = ['str', 'dex', 'con', 'int', 'wis', 'cha'], NM = { str: '\u529b\u91cf', dex: '\u654f\u6377', con: '\u9ad4\u8cea', int: '\u667a\u529b', wis: '\u7cbe\u795e', cha: '\u9b45\u529b' };
  var N = function (v) { v = Number(v); return isFinite(v) ? v : 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var cp = function (d) { var o = {}; K6.forEach(function (k) { o[k] = N(d[k]); }); return o; };

  
  var hook = function () {
    var o = W.__afkAttrBoost;
    if (o && o.__afkSrc) return;
    var f = function (p, d) {
      var pre = d ? cp(d) : null, r;
      try { r = typeof o === 'function' ? o.apply(this, arguments) : undefined; }
      finally { try { if (p && d && pre) Object.defineProperty(p, '_afkStatSrc', { value: { pre: pre, post: cp(d) }, writable: true, configurable: true, enumerable: false });     } catch (e) {} }
      return r;
    };
    f.__afkSrc = true; W.__afkAttrBoost = f;
  };
  hook();
  W.addEventListener('load', function () { hook(); setTimeout(hook, 3000); setTimeout(hook, 8000); });

  var rows = function (p, k) {
    var out = [], b = N(p.base && p.base[k]), a = N(p.alloc && p.alloc[k]), pn = N(p.panacea && p.panacea[k]);
    var eq = 0, eqList = [];
    Object.keys(p.eq || {}).forEach(function (s) {
      var it = p.eq[s], dd = it && DB.items[it.id]; if (!dd) return;
      var v = N(dd[k]);
      if (k === 'str' && dd.swordStr && s !== 'wpn' && p.eq.wpn) { try { var tg = getWeaponTags(p.eq.wpn.id); if (tg.indexOf('\u55ae\u624b\u528d') >= 0 || tg.indexOf('\u96d9\u624b\u528d') >= 0) v += N(dd.swordStr); } catch (e) {} }
      if (v) { eq += v; eqList.push((dd.n || it.id) + ' ' + (v > 0 ? '+' : '') + v); }
    });
    var bf = 0, bfList = [];
    Object.keys(p.buffs || {}).forEach(function (s) { var sk = DB.skills && DB.skills[s]; if (N(p.buffs[s]) > 0 && sk && sk.d && N(sk.d[k])) { bf += N(sk.d[k]); bfList.push((sk.n || s) + ' +' + N(sk.d[k])); } });
    var tot = typeof W.__afkStatTotal === 'function' ? N(W.__afkStatTotal(k)) : N(p.d && p.d[k]);
    var src = p._afkStatSrc, pre = src ? src.pre[k] : null, post = src ? src.post[k] : null;
    out.push(['\u5275\u89d2\u57fa\u790e', b, '']);
    out.push(['\u914d\u9ede', a, '\u5347\u7d1a\u9ede\u6578\uff08Lv50 \u8d77\u6bcf\u7d1a 1 \u9ede\u3001\u661f\u8fb0\u85e5\u6c34\uff09\u5206\u914d\u7684\u9ede\u6578']);
    out.push(['\u842c\u80fd\u85e5', pn, '']);
    out.push(['\u88dd\u5099\u672c\u8eab', eq, eqList.join('\u3001')]);
    out.push(['\u9b54\u6cd5\u3001\u589e\u76ca', bf, bfList.join('\u3001')]);
    if (pre != null) {
      out.push(['\u5957\u88dd\u3001\u6536\u96c6\u3001\u9858\u671b\u3001\u907a\u7269\u8a5e\u7db4', pre - b - a - pn - eq - bf, '\u5957\u88dd\u6548\u679c\u3001\u9b54\u6cd5\u5a03\u5a03\u5168\u6536\u96c6\u3001\u5de8\u9748\u7684\u9858\u671b\u3001\u767e\u8b8a\u7684\u900f\u660e\u5167\u8863\u3001\u767e\u8b8a\u5316\u8eab\u7b49']);
      out.push(['\u5176\u4ed6\u7cfb\u7d71\u52a0\u6210', post - pre, '\u81f3\u9ad8\u7684\u652f\u914d\u5168\u80fd\u529b\u3001\u5929\u8ce6\u3001\u5dd4\u5cf0\u3001\u57ce\u5821\u3001\u6a19\u7c64\u5361\u63db\u7b97\u7b49']);
      if (tot !== post) out.push(['\u4e4b\u5f8c\u624d\u52a0\u7684', tot - post, '\u56db\u5927\u8ecd\u738b\u3001\u767d\u9ce5\u5957\u88dd\u7684\u9b45\u529b\u3001\u5e2d\u7433\u5922\u57df\u7684\u9b45\u529b\u7b49']);
    } else out.push(['\u5176\u4ed6', tot - b - a - pn - eq - bf, '']);
    return { rows: out, total: tot };
  };
  var html = function (k) {
    var p = (typeof player !== 'undefined' && player && player.cls) ? player : null; if (!p || !p.d || !NM[k]) return '';
    var r = rows(p, k);
    var h = '<div class="afk-ss"><b class="afk-ss-t">\u9ede\u6578\u5f9e\u54ea\u88e1\u4f86</b><table>';
    r.rows.forEach(function (x) {
      if (!x[1] && x[0] !== '\u5275\u89d2\u57fa\u790e' && x[0] !== '\u914d\u9ede') return;
      h += '<tr><td>' + esc(x[0]) + (x[2] ? '<small>' + esc(x[2]) + '</small>' : '') + '</td><td class="' + (x[1] < 0 ? 'neg' : '') + '">' + (x[1] > 0 ? '+' : '') + x[1] + '</td></tr>';
    });
    h += '<tr class="sum"><td>\u5408\u8a08</td><td>' + r.total + '</td></tr></table>';
    if (N(p.bonus) > 0) h += '<p class="afk-ss-n">\u9084\u6709 ' + N(p.bonus) + ' \u9ede\u5347\u7d1a\u9ede\u6578\u6c92\u5206\u914d\u3002</p>';
    return h + '</div>';
  };
  
  var lastStat = null;
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest && e.target.closest('#tab-stats .ability-primary-control');
    if (!el) return;
    lastStat = K6.filter(function (k) { return el.classList.contains('ability-primary-' + k); })[0] || null;
  }, true);
  document.addEventListener('keydown', function (e) { var el = e.target && e.target.closest && e.target.closest('#tab-stats .ability-primary-control'); if (el) lastStat = K6.filter(function (k) { return el.classList.contains('ability-primary-' + k); })[0] || null; }, true);
  var inject = function () {
    var m = document.getElementById('attribute-help'); if (!m || m.querySelector('.afk-ss')) return;
    var k = lastStat;
    if (!k) { var t = (m.querySelector('h2') || {}).textContent || ''; k = K6.filter(function (x) { return t.indexOf(NM[x]) === 0; })[0]; }
    var body = m.querySelector('.attribute-help-body'); if (!body || !k) return;
    var first = body.querySelector('p');
    var box = document.createElement('div'); box.innerHTML = html(k);
    if (first && first.nextSibling) body.insertBefore(box.firstChild, first.nextSibling); else body.appendChild(box.firstChild);
  };
  if (typeof MutationObserver === 'function') new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length) { inject(); break; } }).observe(document.body || document.documentElement, { childList: true });
  var css = document.createElement('style');
  css.textContent = '#attribute-help .afk-ss{border:1px solid #766846;background:#151b22;padding:8px 10px;margin:0 0 12px}'
    + '#attribute-help .afk-ss-t{color:#dcc58e;margin-bottom:4px}#attribute-help .afk-ss table{width:100%;border-collapse:collapse}'
    + '#attribute-help .afk-ss td{padding:3px 2px;border-top:1px solid #2a323c;vertical-align:top;font-size:13px}'
    + '#attribute-help .afk-ss td:last-child{text-align:right;font-weight:700;color:#e5d9b4;white-space:nowrap;padding-left:8px}#attribute-help .afk-ss td.neg{color:#fca5a5}'
    + '#attribute-help .afk-ss small{display:block;font-size:11px;color:#8f999e}#attribute-help .afk-ss tr.sum td{border-top:2px solid #766846;color:#fff}'
    + '#attribute-help .afk-ss-n{margin:6px 0 0;font-size:12px;color:#93c5fd}';
  (document.head || document.documentElement).appendChild(css);
  W.__afkStatSrc = { rows: rows, html: html };
})();

}catch(e){try{console.error("[pack] afk-statsrc.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
